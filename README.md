# 台中一中電研社｜XOR 題目

靜態網頁，題目資料（題目編號、密文、XOR key）直接寫在 HTML 裡，不依赖環境變數或外部資料檔。

## 檔案結構

```
xor-cipher-quiz/
├── index.html              # 網頁與題目資料
├── 台中一中電研社.html      # 同上，保留原本的檔名入口
├── build.js                # 把兩個 HTML 複製到 public/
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

不需要設定任何環境變數。repo 根目錄的 `render.yaml` 已移除 `QUIZ_DATA`，可直接用 Blueprint 部署或沿用現有 Static Site 設定。
