#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const CHECK_ONLY = process.argv.includes('--check');
const changedFiles = [];

function readJson(relativePath) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, relativePath), 'utf8'));
}

function updateFile(relativePath, transform) {
  const filePath = path.join(ROOT, relativePath);
  const original = fs.readFileSync(filePath, 'utf8');
  const updated = transform(original);
  if (updated !== original) {
    changedFiles.push(relativePath);
    if (!CHECK_ONLY) fs.writeFileSync(filePath, updated, 'utf8');
  }
}

function replaceRequired(text, pattern, replacement, label) {
  if (!pattern.test(text)) throw new Error(`未找到统计位置：${label}`);
  return text.replace(pattern, replacement);
}

const manifest = readJson('website/public/interview-questions/index.json');
const quizFiles = fs.readdirSync(path.join(ROOT, 'quizzes')).filter(file => file.endsWith('.json'));
const quizTotal = quizFiles.reduce((sum, file) => sum + readJson(`quizzes/${file}`).questions.length, 0);
const domainCount = quizFiles.length;
const interviewTotal = manifest.total;
const tagTotal = readJson('interview-bank/data/tags.json').tags.length;
const levelCounts = [
  fs.readdirSync(path.join(ROOT, 'level-01-foundation')).length,
  fs.readdirSync(path.join(ROOT, 'level-02-engineering')).length,
  fs.readdirSync(path.join(ROOT, 'level-03-architecture')).length,
  fs.readdirSync(path.join(ROOT, 'level-04-leadership')).length,
];
const learningFiles = levelCounts.reduce((sum, count) => sum + count, 0) * 3;
const coreKnowledgeNodes = fs.readdirSync(path.join(ROOT, 'docs/core-knowledge-graph'))
  .filter(file => file.endsWith('.json') && file !== 'index.json')
  .reduce((sum, file) => sum + readJson(`docs/core-knowledge-graph/${file}`).nodes.length, 0);
const categoryLabels = {
  foundation: '基础层', engineering: '工程化层', architecture: '架构层',
  leadership: '领导力层', specialized: '前端细分领域', general: '通用基础与职业',
};
const categoryTargets = {
  foundation: '1200-1500', engineering: '1000-1200', architecture: '800-1000',
  leadership: '300-400', specialized: '400-600', general: '200-300',
};

function uniqueQuestionIds(directory) {
  const ids = new Set();
  for (const file of fs.readdirSync(path.join(ROOT, directory)).filter(file => file.endsWith('.md'))) {
    const text = fs.readFileSync(path.join(ROOT, directory, file), 'utf8');
    for (const match of text.matchAll(/FB-\d{2}-[A-Z]{2}-[BAPR]-\d{3}/g)) ids.add(match[0]);
  }
  return ids.size;
}
const companyCount = uniqueQuestionIds('interview-bank/by-company');
const roundCount = uniqueQuestionIds('interview-bank/by-round');

updateFile('README.md', text => {
  text = replaceRequired(text, /quizzes\/[^\n]*（43 领域，\d+ 题）/, `quizzes/（${domainCount} 领域，${quizTotal} 题）`, 'README quizzes 目录');
  text = replaceRequired(text, /interview-bank\/[^\n]*（56 个领域，\d+ 题）/, `interview-bank/（56 个领域，${interviewTotal} 题）`, 'README interview 目录');
  text = replaceRequired(text, /\*\*知识领域数\*\*：\d+ 个（基础层 \d+ \+ 工程化层 \d+ \+ 架构层 \d+ \+ 领导力层 \d+）/, `**知识领域数**：${domainCount} 个（基础层 ${levelCounts[0]} + 工程化层 ${levelCounts[1]} + 架构层 ${levelCounts[2]} + 领导力层 ${levelCounts[3]}）`, 'README 领域统计');
  text = replaceRequired(text, /\*\*学习文档\*\*：\d+ 份/, `**学习文档**：${domainCount} 份`, 'README 学习文档');
  text = replaceRequired(text, /\*\*练习册\*\*：\d+ 份/, `**练习册**：${domainCount} 份`, 'README 练习册');
  text = replaceRequired(text, /\*\*面试题文档\*\*：\d+ 份/, `**面试题文档**：${domainCount} 份`, 'README 面试文档');
  text = replaceRequired(text, /\*\*客观题测验\*\*：43 卷，共 \d+ 题/, `**客观题测验**：${domainCount} 卷，共 ${quizTotal} 题`, 'README 客观题');
  text = replaceRequired(text, /\*\*面试题库\*\*：56 个领域，共 \d+ 题/, `**面试题库**：56 个领域，共 ${interviewTotal} 题`, 'README 面试题');
  return replaceRequired(text, /\*\*总文件数\*\*：\d+ 份学习资料/, `**总文件数**：${learningFiles} 份学习资料`, 'README 总文件数');
});

updateFile('website/index.md', text => {
  text = text.replaceAll('24 个知识领域', `${domainCount} 个知识领域`);
  return text.replaceAll('98 份学习资料', `${learningFiles} 份学习资料`);
});

updateFile('website/guide/getting-started.md', text => text.replace(/\d+ 个知识点/, `${coreKnowledgeNodes} 个知识点`));

updateFile('interview-bank/README.md', text => {
  text = replaceRequired(text, /\| 题目总数 \| \d+ \|/, `| 题目总数 | ${interviewTotal} |`, '题库总题数');
  text = replaceRequired(text, /\| 标签总数 \| \d+ \|/, `| 标签总数 | ${tagTotal} |`, '题库标签数');
  text = replaceRequired(text, /\| 公司视图（by-company） \| 7 个（共 \d+ 题）/, `| 公司视图（by-company） | 7 个（共 ${companyCount} 题）`, '公司视图统计');
  return replaceRequired(text, /\| 轮次视图（by-round） \| 6 个（共 \d+ 题）/, `| 轮次视图（by-round） | 6 个（共 ${roundCount} 题）`, '轮次视图统计');
});

updateFile('website/interview-bank/index.md', text => {
  const rows = Object.entries(categoryLabels).map(([category, label]) => {
    const count = manifest.domains.filter(domain => domain.category === category).reduce((sum, domain) => sum + domain.total, 0);
    return `| ${label} | ${count} | ${categoryTargets[category]} |`;
  }).join('\n');
  const section = `## 题库统计\n\n| 区域 | 当前题量 | 目标题量 |\n|------|---------|---------|\n${rows}\n| **总计** | **${interviewTotal}** | **3000-5000** |`;
  return text.replace(/## 题库统计[\s\S]*?\n---/, `${section}\n\n---`);
});

console.log(`${CHECK_ONLY ? '需要更新' : '已更新'} ${changedFiles.length} 个统计文件`);
changedFiles.forEach(file => console.log(`  ${file}`));
if (CHECK_ONLY && changedFiles.length) process.exitCode = 1;
