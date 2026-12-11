#!/usr/bin/env node
// 將兩個 HTML 入口檔與後端題目資料檔複製到 public/，Render 只發布 public/。
// HTML 不含題目資料；程式會在執行時 fetch quiz-data.json。
const fs = require('fs');
const path = require('path');

const root = __dirname;
const outDir = path.join(root, 'public');
const files = ['index.html', '台中一中電研社.html', 'quiz-data.json'];

fs.mkdirSync(outDir, { recursive: true });
for (const file of files) {
  fs.copyFileSync(path.join(root, file), path.join(outDir, file));
}

console.log('[build] 完成：已輸出 ' + files.join('、') + ' 到 public/');
