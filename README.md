# 生物學習網站｜總入口（共用帳號）

網址：https://batyunching.github.io/bio/

學生用「班級＋座號＋密碼」登入一次，就能進入每一章的學習網站，學習進度存在雲端，換平板也看得到。

| 檔案 | 用途 |
| --- | --- |
| `index.html` | 總入口：學生／老師登入、章節選單、學生改密碼 |
| `teacher.html` | 老師工具：批次建立學生帳號、列印 QR code 登入卡、還原學生密碼、學習進度總覽 |
| `js/account.js` | **各章共用的帳號程式**（登入檢查、雲端進度同步、右下角「總目錄／登出」） |
| `js/portal-common.js` | 總入口的設定；**以後新增章節，在 `CHAPTERS` 加一筆** |
| `js/qrcode.js` | 產生 QR code 的程式（qrcode-generator，MIT 授權） |
| `apps-script/` | 還原學生密碼的 Google Apps Script（部署後把網址填到 `js/portal-common.js` 的 `RESET_URL`） |
| `database.rules.json` | 要貼到 Firebase 的資料庫規則 |

---

## 第一次設定（只要做一次）

### A. Firebase 主控台（專案：bio-ch2-bingo）

1. **開啟帳號密碼登入**：Authentication →「Sign-in method／登入方式」→ 新增供應商 →「電子郵件/密碼」→ 啟用第一個開關 → 儲存。
   （「匿名」登入請保持開啟，第 2 章賓果的備用連線還會用到。）
2. **建立老師帳號**：Authentication →「Users／使用者」→「新增使用者」→ 輸入你的電子郵件和密碼。
3. **複製老師的 UID**：在使用者清單找到剛剛的帳號，複製「使用者 UID」。
4. **把自己設成老師**：Realtime Database →「資料」→ 在最上層按「＋」：
   - 名稱：`teachers` → 再在它底下按「＋」
   - 名稱：剛剛複製的 UID，值：`true`（布林值）
5. **更新資料庫規則**：Realtime Database →「規則」→ 先和目前的規則比對，再把 `database.rules.json` 的內容貼上 →「發布」。
   新規則包含：第 2 章原本的 `bingo`、第 3 章的 `bingo-ch3`、第 4 章的 `bingo-ch4`、第 4 章反應時間排行榜 `leaderboards`（學生只能寫自己的成績，同一班看得到前 10 名）、管理人 `admins`、老師 `teachers`、老師稱呼 `teacherInfo`、班級負責老師 `classes`、學生資料 `students`（學生只能讀寫自己的資料；老師只能看自己負責班級的學生；管理人看全部）。

### B. GitHub

6. **總入口**：新建 repo `bio`（Public）→ 上傳「生物總入口網頁」資料夾裡的全部檔案 → Settings → Pages → Branch 選 `main`、資料夾 `/(root)` → Save。
7. **第 3 章**：新建 repo `bio-ch3` → 上傳「生物第3章網頁」資料夾裡的全部檔案 → 同樣開啟 Pages。
8. **第 2 章**：到 repo `bio-ch2`，用「生物第2章網頁\共用帳號版\index.html」取代原本的 `index.html`。

### C. 建立學生帳號

9. 打開 https://batyunching.github.io/bio/ →「老師登入」→ 右上角「老師工具」。
10. ① 輸入班級、座號範圍 →「建立帳號」。
11. ② 勾選班級（可多選或整個年級）→「列印 QR code 登入卡」，剪下來發給學生。

---

## 學生怎麼用

1. 打開 https://batyunching.github.io/bio/ ，輸入班級、座號、密碼。
2. 選擇要進入的章節。
3. 右下角有「🏠 總目錄」和「登出」。**共用平板用完一定要登出。**

直接打開某一章的網址時，如果還沒登入，會自動先帶到登入頁，登入後再回到原本的頁面。

## 老師與管理人

| 角色 | 設定方式（Realtime Database → 資料） | 可以做什麼 |
| --- | --- | --- |
| 生物老師 | `teachers` → 老師的 UID ＝ `true` | 建立自己班級的帳號；只看得到自己負責的班 |
| 管理人 | `teachers` **和** `admins` 底下都加上 UID ＝ `true` | 看得到所有班級；在老師工具 ⑤ 改指派班級的負責老師 |

- 老師第一次幫某一班建立帳號時，這個班就登記在他名下（`classes/班級/owner`），其他老師不能再建、也看不到。
- 老師忘記密碼：總入口「老師登入」→「忘記密碼？」，重設信寄到老師的信箱。登入後也可以按「🔑 改密碼」。
- 新增老師：Authentication 新增使用者 → `teachers` 加 UID → 請老師登入老師工具一次並填「您的稱呼」，管理人就能在 ⑤ 看到他。

## 常見問題

- **學生忘記密碼**：老師工具 ② →「顯示清單」→ 該生的「🔑 還原密碼」（要先部署 `apps-script/`）。還沒部署時：Firebase 主控台 → Authentication → 搜尋 `班級-座號@student.bio` → 刪除帳戶 → 到老師工具 ① 只重建這一位。學習進度存在「班級-座號」底下，會保留。
- **一次建立很多帳號出現「嘗試太多次」**：Firebase 限制同一個網路短時間內建立的帳號數量，等 1 小時後再建立剩下的座號。
- **在自己電腦直接雙擊開檔案**：不會要求登入，方便備課；只有放在 batyunching.github.io 上才會啟用帳號系統。
- **新增章節**：新章節網站的 `<head>` 加上
  `<script src="https://batyunching.github.io/bio/js/account.js" data-chapter="ch4" data-prefix="該章 localStorage 名稱開頭"></script>`，
  再到 `js/portal-common.js` 的 `CHAPTERS` 加一筆。
- **安全性**：前端看得到 `apiKey` 是正常的，它不是密碼；資料安全靠資料庫規則保護。帳號只用「班級-座號」，不存學生真實姓名。

## 老師註冊（審核制）

1. 老師在總入口 → 老師登入 →「📝 老師註冊」填稱呼和電子郵件，送出申請。
2. 管理人在老師工具 ⑤「老師註冊申請」按「✔ 通過」，系統自動寄「設定密碼」信給對方。
3. 對方點信中連結設定密碼後，用「老師登入」即可使用老師工具。
4. 忘記密碼：老師登入頁按「忘記密碼？」，一樣會收到設定密碼的信。

信件內容可在 Firebase 主控台 → Authentication → 範本（Templates）→ 密碼重設，把語言改成「中文（台灣）」並修改文字。


## 啟用「🔑 還原密碼」（只要做一次，免費、不用綁信用卡）

瀏覽器不能直接改別人的密碼，所以需要一支放在 Google Apps Script 的小程式。請用 **Firebase 專案擁有者**的 Google 帳號操作：

1. 打開 https://script.google.com/ →「新專案」（New project）。
2. 左側齒輪「專案設定」（Project Settings）→ 勾選「在編輯器中顯示 appsscript.json 資訊清單檔案」（Show "appsscript.json" manifest file in editor）。
3. 左側「編輯器」（Editor）：把 `程式碼.gs`（Code.gs）的內容全部換成 `apps-script/Code.gs`；把 `appsscript.json` 的內容全部換成 `apps-script/appsscript.json`；存檔。
4. 上方函式選「檢查設定」→「執行」（Run）→ 依畫面授權。下方記錄出現「✅ 設定正確」才繼續。
5. 右上「部署」（Deploy）→「新增部署作業」（New deployment）→ 類型選「網頁應用程式」（Web app）→ 執行身分「我」（Me）、存取權「所有人」（Anyone）→「部署」。
6. 複製結尾是 `/exec` 的網址，填到 `js/portal-common.js` 的 `RESET_URL`。

安全：網址公開沒有關係。程式每次都會向 Firebase 確認登入者身分，只有該班負責老師或管理人能還原，學生不行。
