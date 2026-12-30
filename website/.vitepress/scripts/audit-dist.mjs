import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const websiteDir = fileURLToPath(new URL('../../', import.meta.url));
const dist = path.join(websiteDir, '.vitepress/dist');
const files = [];
function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) walk(file);
    else files.push(file);
  }
}
function relative(file) {
  return path.relative(dist, file).split(path.sep).join('/');
}
function report(file) {
  return { file: relative(file), bytes: fs.statSync(file).size };
}
walk(dist);

const privatePages = files.filter(file => /^interview-bank\/data\/(patches|batches)\//.test(relative(file)));
assert.deepEqual(privatePages.map(relative), [], '发布目录包含内部补丁文件');
assert.equal(files.some(file => relative(file) === 'interview-index.json'), false, '旧面试索引仍存在');
const questionFiles = fs.readdirSync(path.join(dist, 'interview-questions'))
  .filter(file => file.endsWith('.json') && file !== 'index.json');
assert.equal(questionFiles.length, 56, '面试题领域分片数量不正确');
assert.ok(files.filter(file => file.endsWith('.html')).length >= 250, '生成页面数量异常');

const home = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
assert.equal(/<link rel="modulepreload"[^>]*echarts/i.test(home), false, '首页预加载了 ECharts');
const searchIndexes = files.filter(file => /localSearchIndex/i.test(file)).map(report);
assert.equal(searchIndexes.length, 1, '站内搜索索引数量异常');
assert.ok(searchIndexes[0].bytes <= 8 * 1024 * 1024, '站内搜索索引超过 8 MiB');

const manifest = JSON.parse(fs.readFileSync(path.join(dist, 'manifest.json'), 'utf8'));
for (const size of [192, 512]) {
  const icon = manifest.icons.find(item => item.sizes === `${size}x${size}`);
  assert.ok(icon, `manifest 缺少 ${size}px 图标`);
  const data = fs.readFileSync(path.join(dist, icon.src));
  assert.equal(data.readUInt32BE(16), size, `${icon.src} 宽度不正确`);
  assert.equal(data.readUInt32BE(20), size, `${icon.src} 高度不正确`);
}

const scripts = files.filter(file => relative(file).startsWith('assets/') && file.endsWith('.js'));
console.log(JSON.stringify({
  htmlPages: files.filter(file => file.endsWith('.html')).length,
  jsChunks: scripts.length,
  interviewDomains: questionFiles.length,
  searchIndexMiB: (searchIndexes[0].bytes / 1024 / 1024).toFixed(2),
  largestScripts: scripts.map(report).sort((a, b) => b.bytes - a.bytes).slice(0, 10)
    .map(item => ({ ...item, kib: (item.bytes / 1024).toFixed(1) })),
}, null, 2));
console.log('✅ 发布白名单、按需加载、搜索索引和 PWA 图标检查通过');
