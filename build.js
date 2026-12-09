#!/usr/bin/env node
// 把環境變數 QUIZ_DATA（JSON 字串）寫成 public/quiz-data.js，
// 並把兩個 HTML 入口檔複製到 public/。Render 只發布 public/。
const fs = require('fs');
const path = require('path');

const root = __dirname;
const outDir = path.join(root, 'public');
const pages = ['index.html', '台中一中電研社.html'];

function fail(msg) {
  console.error('[build] 錯誤：' + msg);
  process.exit(1);
}

const raw = process.env.QUIZ_DATA;
if (!raw || !raw.trim()) {
  fail('缺少環境變數 QUIZ_DATA。請在 Render 後台新增 QUIZ_DATA，或本地執行 QUIZ_DATA="$(cat QUIZ_DATA.json)" npm run build。');
}

let data;
try {
  data = JSON.parse(raw);
} catch (e) {
  fail('QUIZ_DATA 不是有效的 JSON：' + e.message);
}
if (!data || typeof data !== 'object' || Array.isArray(data)) {
  fail('QUIZ_DATA 必須是物件，格式：{"578411":{"key":"0100","cipher":"3C2B..."}}');
}

const entries = Object.entries(data);
if (!entries.length) fail('QUIZ_DATA 是空的，至少要有一題。');

const hexRe = /^[0-9A-Fa-f]+$/;
const keyRe = /^[01]+$/;
for (const [num, item] of entries) {
  if (!/^\d{6}$/.test(num)) fail(`題目編號必須是 6 位數字：${num}`);
  if (!item || typeof item !== 'object' || Array.isArray(item)) fail(`${num} 的資料格式錯誤`);
  if (typeof item.key !== 'string' || !keyRe.test(item.key)) fail(`${num} 的 key 必須是 0/1 字串`);
  if (typeof item.cipher !== 'string' || item.cipher.length % 2 !== 0 || !hexRe.test(item.cipher)) {
    fail(`${num} 的 cipher 必須是偶數長度的十六進位字串`);
  }
}

fs.mkdirSync(outDir, { recursive: true });
for (const page of pages) {
  const src = path.join(root, page);
  if (!fs.existsSync(src)) fail(`找不到 ${page}`);
  fs.copyFileSync(src, path.join(outDir, page));
}
fs.writeFileSync(
  path.join(outDir, 'quiz-data.js'),
  '// 由 build.js 從環境變數 QUIZ_DATA 自動產生，請勿手動編輯。\n' +
    'window.QUIZ_DATA = ' + JSON.stringify(data, null, 2) + ';\n',
  'utf8'
);

console.log(`[build] 完成：${entries.length} 題，已輸出 public/（index.html、台中一中電研社.html、quiz-data.js）`);
