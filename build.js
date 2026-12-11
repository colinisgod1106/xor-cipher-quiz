#!/usr/bin/env node
// 將兩個 HTML 入口檔複製到 public/，Render 只發布 public/。
// 題目資料已直接寫在 HTML 裡，不需要任何環境變數或前端資料檔。
const fs = require('fs');
const path = require('path');

const root = __dirname;
const outDir = path.join(root, 'public');
const pages = ['index.html', '台中一中電研社.html'];

fs.mkdirSync(outDir, { recursive: true });
for (const page of pages) {
  fs.copyFileSync(path.join(root, page), path.join(outDir, page));
}

console.log('[build] 完成：已輸出 ' + pages.join('、') + ' 到 public/');
