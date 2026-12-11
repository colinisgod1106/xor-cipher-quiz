# 台中一中電研社｜XOR 題目

靜態網頁。題目資料（題目編號、密文、XOR key）放在後端資料檔 `quiz-data.json`，HTML 原始碼不含密文與 key；頁面在用者的瀏覽器執行時才用 `fetch()` 讀取該檔。

## 檔案結構

```
xor-cipher-quiz/
├── index.html              # 網頁原始碼（不含題目資料）
├── 台中一中電研社.html      # 同上，保留原本的檔名入口
├── quiz-data.json          # 題目資料（14 題，後端資料檔）
├── build.js                # 把三個檔案複製到 public/
├── package.json
├── render.yaml             # Render Blueprint
└── public/                 # 建置輸出（不進版本控制）
```

## 本機測試

```bash
npm run build
python3 -m http.server 8000 -d public
```

打開 http://localhost:8000 ，切到「題目」，輸入 `578411` 送出，應該會出現編號、密文與 key `0100`。

## 部署到 Render（Static Site）

- **Build Command**：`npm run build`
- **Publish Directory**：`public`

不需要設定任何環境變數。Render 設定與先前相同。

## 提醒

`quiz-data.json` 會被发布到 CDN，所以資料仍可從瀏覽器的網路請求看到。若你要讓資料完全只留在伺服器、不进入瀏覽器，需要改成 Render Web Service 並提供 API endpoint（例如 `/api/quiz?id=...`），而不是靜態網站；告訴我我可以接著改。
