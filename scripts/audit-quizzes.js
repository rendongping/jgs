#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { validateQuiz } = require('./normalize-quizzes.js');

const quizzesDir = path.resolve(__dirname, '..', 'quizzes');
const errors = [];
const ids = new Map();
const positions = new Map();
let total = 0;
let singleTotal = 0;

for (const file of fs.readdirSync(quizzesDir).filter(file => file.endsWith('.json')).sort()) {
  const data = JSON.parse(fs.readFileSync(path.join(quizzesDir, file), 'utf8'));
  errors.push(...validateQuiz(file, data));
  for (const question of data.questions) {
    total++;
    if (ids.has(question.id)) errors.push(`${file} ${question.id}: 与 ${ids.get(question.id)} 的 ID 重复`);
    ids.set(question.id, file);
    if (question.type === 'single-choice') {
      singleTotal++;
      const index = question.options.indexOf(question.answer[0]);
      if (index < 0) errors.push(`${file} ${question.id}: 找不到正确选项`);
      else positions.set(index, (positions.get(index) || 0) + 1);
    }
  }
}

for (const [position, count] of [...positions].sort((a, b) => a[0] - b[0])) {
  const ratio = count / singleTotal;
  console.log(`第 ${position + 1} 个选项：${count}/${singleTotal}（${(ratio * 100).toFixed(1)}%）`);
  if (ratio > 0.4) errors.push(`第 ${position + 1} 个选项的正确答案占比 ${(ratio * 100).toFixed(1)}%，超过 40%`);
}

console.log(`共检查 ${total} 道题，单选题 ${singleTotal} 道`);
if (errors.length) {
  console.error(`发现 ${errors.length} 个问题：`);
  errors.forEach(error => console.error(`  ${error}`));
  process.exitCode = 1;
} else {
  console.log('客观题结构、ID、答案及选项分布检查通过');
}
