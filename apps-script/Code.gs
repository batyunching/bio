/* 生物學習網站｜還原學生密碼（Google Apps Script）
   老師工具按「還原密碼」時，會把老師的登入憑證和學生帳號送到這裡。
   這支程式先確認「真的是老師、而且是這一班的負責老師（或管理人）」，才會改密碼。
   必須用 Firebase 專案擁有者的 Google 帳號部署。這裡沒有任何密碼或金鑰。 */
var PROJECT = 'bio-ch2-bingo';
var DB = 'https://bio-ch2-bingo-default-rtdb.asia-southeast1.firebasedatabase.app/';
var API_KEY = 'AIzaSyDJqzPBj9Byeda1GOj79sHWXZiDpqQnygs'; // 網站公開設定，不是密碼
var DOMAIN = '@student.bio';
var AUTH_API = 'https://identitytoolkit.googleapis.com/v1/';

/* 部署前先執行一次：會跳出授權畫面，並檢查權限是否足夠（不會更改任何資料） */
function 檢查設定() {
  admin_('accounts:query', { returnUserInfo: false });
  db_('get', 'teachers', null, '&shallow=true');
  console.log('✅ 設定正確，可以部署了。');
}

function doPost(e) {
  var out;
  try { out = reset_(JSON.parse(e.postData.contents)); }
  catch (err) {
    if (!err.userMsg) console.error(err);
    out = { ok: false, error: err.userMsg || '還原失敗，請稍後再試；一直失敗請洽管理人。' };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function reset_(req) {
  var sid = String(req.sid || '');
  if (!/^[a-z0-9]{1,12}-\d{2}$/.test(sid)) fail_('學生帳號格式不正確。');
  var uid = callerUid_(String(req.idToken || ''));
  var isAdmin = db_('get', 'admins/' + uid) === true;
  if (!isAdmin) {
    var isTeacher = db_('get', 'teachers/' + uid) === true;
    if (!isTeacher || db_('get', 'classes/' + sid.split('-')[0] + '/owner') !== uid) fail_('只有這一班的負責老師或管理人可以還原密碼。');
  }
  var found = admin_('accounts:lookup', { email: [sid + DOMAIN] });
  if (!found.users || !found.users.length) fail_('找不到這個學生的登入帳號，請用 ① 重新建立。');
  var profile = db_('get', 'students/' + sid + '/profile') || {};
  var pw = String(profile.initPw || '');
  if (pw.length < 6) pw = randomPw_();
  admin_('accounts:update', { localId: found.users[0].localId, password: pw });
  var saved = true;
  try { db_('patch', 'students/' + sid + '/profile', { initPw: pw, pwChanged: false }); }
  catch (err) { console.error(err); saved = false; }
  return { ok: true, pw: pw, saved: saved };
}

/* 向 Firebase 驗證登入憑證，回傳這個人的 UID */
function callerUid_(idToken) {
  if (!idToken) fail_('請重新登入老師帳號。');
  var r = UrlFetchApp.fetch(AUTH_API + 'accounts:lookup?key=' + API_KEY, {
    method: 'post', contentType: 'application/json', payload: JSON.stringify({ idToken: idToken }), muteHttpExceptions: true
  });
  var u = r.getResponseCode() === 200 && (JSON.parse(r.getContentText()).users || [])[0];
  if (!u || u.disabled || !/^[A-Za-z0-9_-]+$/.test(u.localId)) fail_('登入已過期，請重新登入老師帳號。');
  return u.localId;
}

function admin_(method, body) {
  return call_(AUTH_API + 'projects/' + PROJECT + '/' + method, 'post', body);
}
function db_(method, path, body, query) {
  return call_(DB + path + '.json?print=pretty' + (query || ''), method, body);
}
function call_(url, method, body) {
  var opt = {
    method: method, muteHttpExceptions: true,
    headers: { Authorization: 'Bearer ' + ScriptApp.getOAuthToken(), 'x-goog-user-project': PROJECT }
  };
  if (body) { opt.contentType = 'application/json'; opt.payload = JSON.stringify(body); }
  var r = UrlFetchApp.fetch(url, opt);
  if (r.getResponseCode() !== 200) throw new Error('Firebase 回應 ' + r.getResponseCode() + '：' + r.getContentText().slice(0, 500));
  return JSON.parse(r.getContentText());
}
function randomPw_() {
  return String(100000 + parseInt(Utilities.getUuid().replace(/-/g, '').slice(0, 8), 16) % 900000);
}
function fail_(msg) { var e = new Error(msg); e.userMsg = msg; throw e; }
