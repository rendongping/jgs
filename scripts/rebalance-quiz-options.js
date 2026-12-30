#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const quizzesDir = path.resolve(__dirname, '..', 'quizzes');
const CHECK_ONLY = process.argv.includes('--check');
let singleIndex = 0;
let changedFiles = 0;

function hash(value) {
  let result = 2166136261;
  for (const char of value) {
    result ^= char.charCodeAt(0);
    result = Math.imul(result, 16777619);
  }
  return result >>> 0;
}

for (const file of fs.readdirSync(quizzesDir).filter(file => file.endsWith('.json')).sort()) {
  const filePath = path.join(quizzesDir, file);
  const original = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(original);
  for (const question of data.questions) {
    if (question.type === 'single-choice') {
      const correct = question.answer[0];
      const distractors = question.options.filter(option => option !== correct);
      const target = singleIndex++ % question.options.length;
      question.options = [...distractors];
      question.options.splice(target, 0, correct);
    } else if (question.type === 'multiple-choice') {
      const offset = hash(question.id) % question.options.length;
      question.options = question.options.map((_, index) => question.options[(index + offset) % question.options.length]);
    }
  }
  const updated = JSON.stringify(data, null, 2) + '\n';
  if (updated !== original) {
    changedFiles++;
    if (!CHECK_ONLY) fs.writeFileSync(filePath, updated, 'utf8');
  }
}
console.log(`${CHECK_ONLY ? '需要调整' : '已调整'} ${changedFiles} 个题卷的选项顺序`);
if (CHECK_ONLY && changedFiles) process.exitCode = 1;
