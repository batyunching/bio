/* 總入口共用：Firebase 初始化、帳號格式、小工具 */
var PORTAL_CFG = {
  DOMAIN: '@student.bio',
  CONFIG: {
    apiKey: "AIzaSyDJqzPBj9Byeda1GOj79sHWXZiDpqQnygs",
    authDomain: "bio-ch2-bingo.firebaseapp.com",
    databaseURL: "https://bio-ch2-bingo-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "bio-ch2-bingo",
    storageBucket: "bio-ch2-bingo.firebasestorage.app",
    messagingSenderId: "180821849719",
    appId: "1:180821849719:web:3d4cbd0e5aea36aa617872"
  },
  /* 章節清單：以後新增章節，在這裡加一筆就好 */
  CHAPTERS: [
    { id:'ch1', term:'上', no:'第 1 章', title:'生命的發現', units:'1-1 探究自然的方法・1-2 生命現象與細胞的發現・1-3 細胞的形態與構造・1-4 細胞的組成與物質進出方式・1-5 生物體的組成層次・跨科 尺度', url:'https://batyunching.github.io/bio-ch1/', color:'#6CC07A', icon:'🧫', clay:true,
      iconHtml:'<svg viewBox="0 0 120 120" width="64" height="64" aria-hidden="true"><defs><radialGradient id="pao-sh" cx="32%" cy="26%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></radialGradient></defs><ellipse cx="60" cy="112" rx="40" ry="7" fill="#4A3426" opacity=".16"/><path d="M60 26 C92 24 108 46 106 72 C104 98 84 110 60 110 C34 110 14 98 14 72 C14 44 30 28 60 26Z" fill="#6CC07A"/><path d="M60 26 C92 24 108 46 106 72 C104 98 84 110 60 110 C34 110 14 98 14 72 C14 44 30 28 60 26Z" fill="url(#pao-sh)"/><circle cx="84" cy="88" r="9" fill="#8A5BC4"/><ellipse cx="46" cy="60" rx="6" ry="7.5" fill="#2B1D14"/><ellipse cx="74" cy="60" rx="6" ry="7.5" fill="#2B1D14"/><circle cx="48" cy="57" r="2.3" fill="#fff"/><circle cx="76" cy="57" r="2.3" fill="#fff"/><path d="M50 70 q10 10 20 0" stroke="#2B1D14" stroke-width="3" fill="#C2413A" stroke-linecap="round"/><path d="M34 34 L60 4 L84 32 Z" fill="#F7C548"/><path d="M34 34 L60 4 L60 31 Z" fill="#F29A4A"/><path d="M28 34 q32 -10 62 -2" stroke="#E86A5C" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="60" cy="5" r="5" fill="#E86A5C"/></svg>' },
    { id:'ch2', term:'上', no:'第 2 章', title:'生物體的營養', units:'2-2 酵素・2-3 植物如何製造養分・2-4 人體如何獲得養分', url:'https://batyunching.github.io/bio-ch2/#/', color:'#43A047', icon:'🍃' },
    { id:'ch3', term:'上', no:'第 3 章', title:'生物體內的運輸', units:'3-1 植物的運輸構造・3-2 人體的循環・3-3 人體的防禦', url:'https://batyunching.github.io/bio-ch3/', color:'#E53935', icon:'🩸' },
    { id:'ch4', term:'上', no:'第 4 章', title:'生物體的協調作用', units:'4-1 神經系統・4-2 內分泌系統・4-3 植物的感應', url:'https://batyunching.github.io/bio-ch4/', color:'#0891B2', icon:'⚡' },
    { id:'ch5', term:'上', no:'第 5 章', title:'生物體內的恆定', units:'5-1 呼吸與氣體的恆定・5-2 血糖的恆定・5-3 排泄與水分的恆定・5-4 體溫的恆定', url:'https://batyunching.github.io/bio-ch5/', color:'#F8D030', icon:'⚔', pixel:true,
      iconHtml:'<svg class="px" viewBox="0 0 16 16" width="56" height="56" aria-hidden="true" shape-rendering="crispEdges"><rect x="6" y="0" width="4" height="1" fill="#000000"/><rect x="4" y="1" width="2" height="1" fill="#000000"/><rect x="6" y="1" width="4" height="1" fill="#30A030"/><rect x="10" y="1" width="2" height="1" fill="#000000"/><rect x="3" y="2" width="1" height="1" fill="#000000"/><rect x="4" y="2" width="8" height="1" fill="#30A030"/><rect x="12" y="2" width="1" height="1" fill="#000000"/><rect x="3" y="3" width="1" height="1" fill="#000000"/><rect x="4" y="3" width="8" height="1" fill="#186818"/><rect x="12" y="3" width="1" height="1" fill="#000000"/><rect x="3" y="4" width="1" height="1" fill="#000000"/><rect x="4" y="4" width="2" height="1" fill="#885020"/><rect x="6" y="4" width="4" height="1" fill="#F8C898"/><rect x="10" y="4" width="2" height="1" fill="#885020"/><rect x="12" y="4" width="1" height="1" fill="#000000"/><rect x="3" y="5" width="1" height="1" fill="#000000"/><rect x="4" y="5" width="1" height="1" fill="#885020"/><rect x="5" y="5" width="1" height="1" fill="#F8C898"/><rect x="6" y="5" width="1" height="1" fill="#000000"/><rect x="7" y="5" width="2" height="1" fill="#F8C898"/><rect x="9" y="5" width="1" height="1" fill="#000000"/><rect x="10" y="5" width="1" height="1" fill="#F8C898"/><rect x="11" y="5" width="1" height="1" fill="#885020"/><rect x="12" y="5" width="1" height="1" fill="#000000"/><rect x="3" y="6" width="1" height="1" fill="#000000"/><rect x="4" y="6" width="8" height="1" fill="#F8C898"/><rect x="12" y="6" width="1" height="1" fill="#000000"/><rect x="4" y="7" width="1" height="1" fill="#000000"/><rect x="5" y="7" width="2" height="1" fill="#F8C898"/><rect x="7" y="7" width="2" height="1" fill="#D83818"/><rect x="9" y="7" width="2" height="1" fill="#F8C898"/><rect x="11" y="7" width="1" height="1" fill="#000000"/><rect x="5" y="8" width="6" height="1" fill="#000000"/><rect x="3" y="9" width="2" height="1" fill="#000000"/><rect x="5" y="9" width="6" height="1" fill="#3060C8"/><rect x="11" y="9" width="2" height="1" fill="#000000"/><rect x="2" y="10" width="1" height="1" fill="#000000"/><rect x="3" y="10" width="2" height="1" fill="#F8C898"/><rect x="5" y="10" width="2" height="1" fill="#3060C8"/><rect x="7" y="10" width="2" height="1" fill="#F8F8F8"/><rect x="9" y="10" width="2" height="1" fill="#3060C8"/><rect x="11" y="10" width="2" height="1" fill="#F8C898"/><rect x="13" y="10" width="1" height="1" fill="#000000"/><rect x="2" y="11" width="1" height="1" fill="#000000"/><rect x="3" y="11" width="2" height="1" fill="#F8C898"/><rect x="5" y="11" width="2" height="1" fill="#3060C8"/><rect x="7" y="11" width="2" height="1" fill="#F8D030"/><rect x="9" y="11" width="2" height="1" fill="#3060C8"/><rect x="11" y="11" width="2" height="1" fill="#F8C898"/><rect x="13" y="11" width="1" height="1" fill="#000000"/><rect x="3" y="12" width="2" height="1" fill="#000000"/><rect x="5" y="12" width="6" height="1" fill="#3060C8"/><rect x="11" y="12" width="2" height="1" fill="#000000"/><rect x="4" y="13" width="1" height="1" fill="#000000"/><rect x="5" y="13" width="2" height="1" fill="#3060C8"/><rect x="7" y="13" width="2" height="1" fill="#000000"/><rect x="9" y="13" width="2" height="1" fill="#3060C8"/><rect x="11" y="13" width="1" height="1" fill="#000000"/><rect x="4" y="14" width="1" height="1" fill="#000000"/><rect x="5" y="14" width="2" height="1" fill="#885020"/><rect x="7" y="14" width="1" height="1" fill="#000000"/><rect x="9" y="14" width="1" height="1" fill="#000000"/><rect x="10" y="14" width="2" height="1" fill="#885020"/><rect x="12" y="14" width="1" height="1" fill="#000000"/><rect x="4" y="15" width="4" height="1" fill="#000000"/><rect x="9" y="15" width="4" height="1" fill="#000000"/></svg>' },
    { id:'b2ch1', term:'下', no:'下冊 第 1 章', title:'新生命的誕生', units:'1-1 細胞的分裂・1-2 無性生殖・1-3 有性生殖', url:'https://batyunching.github.io/bio2-ch1/', color:'#F28CA8', icon:'🌱', clay:true, tagline:'SEEDLING VILLAGE', go:'進入手工育苗村 ▶',
      iconHtml:'<svg viewBox="0 0 120 120" width="64" height="64" aria-hidden="true"><defs><radialGradient id="b2-sh" cx="32%" cy="26%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/></radialGradient></defs><ellipse cx="60" cy="112" rx="38" ry="7" fill="#4A3426" opacity=".16"/><path d="M30 70 H90 L82 108 H38 Z" fill="#E07A4F"/><path d="M30 70 H90 L82 108 H38 Z" fill="url(#b2-sh)"/><rect x="26" y="64" width="68" height="12" rx="6" fill="#C9653D"/><path d="M60 64 C60 50 60 42 60 34" stroke="#3F9A55" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 44 C44 46 32 36 30 20 C46 20 58 28 60 44Z" fill="#6CC07A"/><path d="M60 38 C74 40 88 30 90 14 C74 14 62 22 60 38Z" fill="#8BD27A"/><circle cx="50" cy="88" r="4" fill="#2B1D14"/><circle cx="70" cy="88" r="4" fill="#2B1D14"/><circle cx="51" cy="87" r="1.4" fill="#fff"/><circle cx="71" cy="87" r="1.4" fill="#fff"/><path d="M54 96 q6 6 12 0" stroke="#2B1D14" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="42" cy="94" r="4" fill="#F28CA8" opacity=".7"/><circle cx="78" cy="94" r="4" fill="#F28CA8" opacity=".7"/></svg>' }
  ]
};
if(!firebase.apps.length) firebase.initializeApp(PORTAL_CFG.CONFIG);
var auth = firebase.auth(), db = firebase.database();
try{ auth.languageCode = 'zh-TW'; }catch(e){} // 設定密碼信與設定密碼頁面改用繁體中文

function normClass(s){ return String(s || '').trim().toLowerCase().replace(/\s+/g, ''); }
function pad2(n){ n = String(parseInt(n, 10)); return n.length < 2 ? '0' + n : n; }
function sidOf(cls, seat){ return normClass(cls) + '-' + pad2(seat); }
function emailOf(sid){ return sid + PORTAL_CFG.DOMAIN; }
function sidFromEmail(email){ email = (email || '').toLowerCase(); return email.slice(-PORTAL_CFG.DOMAIN.length) === PORTAL_CFG.DOMAIN ? email.slice(0, -PORTAL_CFG.DOMAIN.length) : null; }
function validClass(c){ return /^[a-z0-9]{1,12}$/.test(normClass(c)); }
function authMsg(e){
  var c = (e && e.code) || '';
  if(/invalid-credential|wrong-password|user-not-found|invalid-login/.test(c)) return '班級、座號或密碼不對，請再確認一次。';
  if(/too-many-requests/.test(c)) return '嘗試太多次了，請等幾分鐘再試。';
  if(/network/.test(c)) return '網路連線有問題，請確認平板有連上網路。';
  if(/email-already-in-use/.test(c)) return '這個帳號已經存在。';
  if(/weak-password/.test(c)) return '密碼至少要 6 個字元。';
  if(/operation-not-allowed/.test(c)) return 'Firebase 還沒開啟「電子郵件/密碼」登入（請看設定說明第 1 步）。';
  if(/requires-recent-login/.test(c)) return '請先登出再重新登入，然後再修改密碼。';
  if(/PERMISSION_DENIED|permission/i.test(c + (e && e.message))) return '資料庫規則不允許這個動作（請確認已貼上新的規則）。';
  return (e && e.message) || '發生錯誤';
}
function readFlag(path){ return db.ref(path).get().then(function(s){ return s.val() === true; }, function(){ return false; }); }
/* 角色：teacher＝生物老師（只看自己的班）；admin＝管理人（看全部、可指派班級） */
function getRoles(uid){ return Promise.all([readFlag('teachers/' + uid), readFlag('admins/' + uid)]).then(function(r){ return { teacher:r[0] || r[1], admin:r[1] }; }); }
function isTeacher(uid){ return getRoles(uid).then(function(r){ return r.teacher; }); }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
