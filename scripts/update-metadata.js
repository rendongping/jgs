#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const IB_DIR = path.resolve(__dirname, '..', 'interview-bank', 'by-domain');
const CHECK_ONLY = process.argv.includes('--check');
const LEVEL_MAP = { B: '基础题', A: '进阶题', P: '深入题', R: '架构题' };
let changedFiles = 0;

function updateFile(fileName) {
  const filePath = path.join(IB_DIR, fileName);
  const original = fs.readFileSync(filePath, 'utf8');
  let text = original.replace(/\r\n?/g, '\n');
  const counts = { B: 0, A: 0, P: 0, R: 0 };
  const questionRe = /^### FB-\d{2}-[A-Z]{2}-([BAPR])-\d{3}/gm;
  let match;
  while ((match = questionRe.exec(text)) !== null) counts[match[1]]++;
  const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
  text = text.replace(
    /^> 本题库共收录 \*\*\d+\*\* 道面试题（基础 \d+ \/ 进阶 \d+ \/ 深入 \d+ \/ 架构 \d+）。$/m,
    `> 本题库共收录 **${total}** 道面试题（基础 ${counts.B} / 进阶 ${counts.A} / 深入 ${counts.P} / 架构 ${counts.R}）。`
  );

  for (const [level, name] of Object.entries(LEVEL_MAP)) {
    const sectionRe = new RegExp(`^## ${name}（\\d+ 道）`, 'm');
    const sectionMatch = text.match(sectionRe);
    if (!sectionMatch) continue;
    const start = sectionMatch.index;
    const nextSection = text.slice(start + sectionMatch[0].length).search(/^## /m);
    const end = nextSection === -1 ? text.length : start + sectionMatch[0].length + nextSection;
    const section = text.slice(start, end);
    const count = (section.match(/^### FB-/gm) || []).length;
    text = text.slice(0, start) + section.replace(sectionMatch[0], `## ${name}（${count} 道）`) + text.slice(end);
  }

  if (text !== original) {
    changedFiles++;
    if (!CHECK_ONLY) fs.writeFileSync(filePath, text, 'utf8');
    console.log(`${fileName}: ${total} 题（基础 ${counts.B} / 进阶 ${counts.A} / 深入 ${counts.P} / 架构 ${counts.R}）`);
  }
}

const files = fs.readdirSync(IB_DIR).filter(file => /^\d{2}-.+\.md$/.test(file)).sort();
files.forEach(updateFile);
console.log(`${CHECK_ONLY ? '需要更新' : '已更新'} ${changedFiles} 个领域文件`);
if (CHECK_ONLY && changedFiles) process.exitCode = 1;
