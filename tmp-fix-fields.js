#!/usr/bin/env node
/**
 * 临时工具：按 ID 替换 by-domain 题块中的指定字段内容。
 * 用法: node tmp-fix-fields.js <data.json>
 * data.json: { "FB-03-PE-A-006": { "常见错误": "...", "参考答案": "..." }, ... }
 */
const fs = require('fs');
const path = require('path');
const { DOMAIN_DIR, FIELD_RE, readFileLines, writeFileLines, fenceMask, parseQuestionsInLines } = require('./scripts/ib-lib');

const data = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const byFile = new Map();
for (const id of Object.keys(data)) {
  const f = id.slice(3, 5);
  if (!byFile.has(f)) byFile.set(f, []);
  byFile.get(f).push(id);
}

let applied = 0;
const misses = [];
for (const [dom, ids] of byFile) {
  const fname = fs.readdirSync(DOMAIN_DIR).find((f) => f.startsWith(dom + '-'));
  if (!fname) { ids.forEach((id) => misses.push(id + ' (no file)')); continue; }
  const fp = path.join(DOMAIN_DIR, fname);
  const { eol, lines } = readFileLines(fp);
  let mask = fenceMask(lines);
  for (const id of ids) {
    for (const [field, content] of Object.entries(data[id])) {
      const q = parseQuestionsInLines(lines, mask).find((x) => x.id === id);
      if (!q) { misses.push(id + ' (no block)'); break; }
      // 找字段标记行
      let fi = -1;
      for (let j = q.start + 1; j < q.end; j++) {
        if (mask[j]) continue;
        const m = lines[j].match(FIELD_RE);
        if (m && m[1].trim() === field) { fi = j; break; }
      }
      if (fi === -1) { misses.push(`${id} field ${field} not found`); continue; }
      // 字段内容结束: 下一个字段标记/标题/锚点/---/EOF(块内)
      let fe = q.end;
      for (let j = fi + 1; j < q.end; j++) {
        if (mask[j]) continue;
        if (FIELD_RE.test(lines[j]) || /^### FB-/.test(lines[j]) || /^## /.test(lines[j])
          || /^<a id="/.test(lines[j]) || lines[j].trim() === '---') { fe = j; break; }
      }
      // 去掉内容区尾部空行
      let e = fe;
      while (e > fi + 1 && lines[e - 1].trim() === '') e--;
      const newLines = content.split('\n');
      lines.splice(fi + 1, e - (fi + 1), ...newLines, '');
      applied++;
      // 行数已变化：重算围栏掩码
      mask = fenceMask(lines);
    }
  }
  writeFileLines(fp, lines, eol);
}
console.log('applied fields:', applied);
if (misses.length) { console.log('MISSES:'); misses.forEach((m) => console.log(' ', m)); process.exit(1); }
