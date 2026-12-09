# 台中一中電研社｜XOR 題目（Render 部署版）

原本寫死在 HTML 裡的題目資料（題目編號、密文、XOR key）已移出原始碼，改由 **環境變數 `QUIZ_DATA`** 提供。`build.js` 在部署時把它寫成 `public/quiz-data.js`，頁面再讀取它。

## 檔案結構

```
xor-cipher-quiz/
├── index.html              # 網頁原始碼（不含任何題目資料）
├── 台中一中電研社.html      # 同上，保留原本的檔名入口
├── build.js                # 讀 QUIZ_DATA → 產生 public/
├── package.json
├── render.yaml             # Render Blueprint（可選）
├── .env.example            # 環境變數格式範例
├── QUIZ_DATA.json          # 目前 14 題的完整值，方便貼到 Render 後台
└── public/                 # 建置輸出，部署時自動產生
    ├── index.html
    ├── 台中一中電研社.html
    └── quiz-data.js
```

> `QUIZ_DATA.json` 只是為了讓你複製貼上，已加入 `.gitignore`。若不想讓資料留在 repo，可在使用後刪除本機檔案。
> 舊的 commit 裡仍有含資料的 HTML；若需要把資料也從 git 歷史移除，要另外做歷史改寫（force push）。

## 本機測試

```bash
QUIZ_DATA="$(cat QUIZ_DATA.json)" npm run build
python3 -m http.server 8000 -d public
```

打開 http://localhost:8000 ，切到「題目」，輸入 `578411` 送出，應該會出現編號、密文與 key `0100`。

`npm run build` 在缺少 `QUIZ_DATA`、JSON 格式錯誤或欄位檢查失敗時會直接退出並顯示原因，避免部署出一個空白題目的網站。

## 部署到 Render（Static Site）

### 方法 A：直接用後台新增

1. Render Dashboard → **New +** → **Static Site**，連到 `colinisgod1106/xor-cipher-quiz`。
2. 設定：
   - **Build Command**：`npm run build`
   - **Publish Directory**：`public`
3. **Environment** → Add Environment Variable：
   - Key：`QUIZ_DATA`
   - Value：貼上 `QUIZ_DATA.json` 的**全部內容**（含大括號，可換行）。
4. Deploy。每次修改 env var 後需要 **Manual Deploy → Clear build cache & deploy**，才會重新注入資料。

### 方法 B：用 render.yaml（Blueprint）

repo 根目錄已有 `render.yaml`。New → **Blueprint** 連到 repo，`QUIZ_DATA` 設為 `sync: false`，Render 會在建立時提示你輸入值（貼 `QUIZ_DATA.json` 內容）。

## 重要提醒

- **靜態網站的環境變數只在 build 期可用**。資料在建置時被寫進 `public/quiz-data.js`，上傳到 CDN 後，使用者仍可在瀏覽器看到密文與 key。env var 的效果是「資料不進原始碼／可在 Render 後台集中管理」，**不是加密或隱藏給使用者**。
- 題目範圍提示（原本寫死的 `578411 到 578424`）現在會依照 `QUIZ_DATA` 的 key 自動產生，改題目編號不用再改 HTML。
