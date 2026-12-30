import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../../');
const bankDir = path.join(rootDir, 'interview-bank');
const domainDir = path.join(bankDir, 'by-domain');
const publicDir = path.join(rootDir, 'website', 'public', 'interview-questions');

const SECTION_NAMES = ['题目描述', '参考答案', '评分维度', '常见错误', '延伸追问', '相关题目', '参考资源', '口头回答版', '补充说明'];
const SECTION_RE = new RegExp('\\n\\*\\*(?:' + SECTION_NAMES.join('|') + ')\\*\\*[：:]');
const QUESTION_RE = /^### (FB-\S+?)[：:](.*?)\s*$/;
const ID_RE = /^FB-(\d{2})-([A-Z]{2})-([A-Z])-(\d{3})$/;
const LEVELS = { B: '基础', A: '进阶', P: '深入', R: '架构' };
const FREQUENCIES = { 高频: 'high', 中频: 'medium', 低频: 'low' };

function extractSection(block, name) {
  const marker = `**${name}**`;
  const index = block.indexOf(marker);
  if (index === -1) return '';
  const rest = block.slice(index + marker.length).replace(/^[：:]/, '');
  const next = rest.slice(1).search(SECTION_RE);
  return (next === -1 ? rest : rest.slice(0, next + 1)).trim();
}

function extractMeta(block, name) {
  const match = block.match(new RegExp(`^\\*\\*${name}\\*\\*[：:]\\s*(.+)$`, 'm'));
  return match ? match[1].trim() : '';
}

function splitValues(value, separator = '、') {
  return value.split(separator).map(item => item.trim()).filter(Boolean);
}

function parseFile(file, domainMeta) {
  const fileDomain = file.slice(0, 2);
  const lines = fs.readFileSync(path.join(domainDir, file), 'utf8').replace(/\r\n?/g, '\n').split('\n');
  const fenced = new Array(lines.length).fill(false);
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*```/.test(lines[i])) {
      fenced[i] = true;
      fence = !fence;
    } else if (fence) {
      fenced[i] = true;
    }
  }

  const questions = [];
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i]) continue;
    const match = lines[i].match(QUESTION_RE);
    if (!match) continue;
    const idMatch = match[1].match(ID_RE);
    if (!idMatch) continue;
    let end = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
      if (!fenced[j] && (/^### FB-/.test(lines[j]) || /^## /.test(lines[j]))) {
        end = j;
        break;
      }
    }
    const block = lines.slice(i, end).join('\n');
    const meta = domainMeta.get(fileDomain);
    const slug = file.replace(/\.md$/, '');
    const type = idMatch[2];
    const level = idMatch[3];
    const domainIds = [...new Set([fileDomain, ...extractMeta(block, '面试知识域').match(/\b\d{2}\b/g) || []])];
    const roles = extractMeta(block, '岗位层级').split('/').map(item => item.trim()).filter(Boolean);
    const question = {
      id: match[1],
      title: match[2].trim().replace(/\s+/g, ' '),
      type,
      level,
      levelName: LEVELS[level] || level,
      domain: fileDomain,
      domainName: meta?.name || fileDomain,
      domainIds,
      roles,
      tags: splitValues(extractMeta(block, '标签')),
      frequency: FREQUENCIES[extractMeta(block, '出现频率')] || 'unknown',
      duration: extractMeta(block, '预计回答时长'),
      description: extractSection(block, '题目描述'),
      answer: extractSection(block, '参考答案'),
      scoring: extractSection(block, '评分维度'),
      mistakes: extractSection(block, '常见错误'),
      followUps: extractSection(block, '延伸追问'),
      related: extractSection(block, '相关题目'),
      resources: extractSection(block, '参考资源'),
      oralAnswer: extractSection(block, '口头回答版'),
      sourceFile: `by-domain/${file}`,
      url: `/interview-bank/by-domain/${slug}#${match[1]}`,
    };
    questions.push(question);
  }
  return questions;
}

export function buildInterviewQuestions() {
  const domainData = JSON.parse(fs.readFileSync(path.join(bankDir, 'data', 'domains.json'), 'utf8'));
  const domainMeta = new Map(domainData.domains.map(domain => [domain.id, domain]));
  const files = fs.readdirSync(domainDir).filter(file => /^\d{2}-.+\.md$/.test(file)).sort();
  const allQuestions = [];
  const manifestDomains = [];

  fs.mkdirSync(publicDir, { recursive: true });
  for (const file of fs.readdirSync(publicDir)) {
    if (file.endsWith('.json')) fs.rmSync(path.join(publicDir, file));
  }

  for (const file of files) {
    const questions = parseFile(file, domainMeta);
    allQuestions.push(...questions);
    const domain = domainMeta.get(file.slice(0, 2));
    const slug = file.replace(/\.md$/, '');
    fs.writeFileSync(path.join(publicDir, `${slug}.json`), JSON.stringify({
      domain: file.slice(0, 2),
      domainName: domain?.name || slug,
      total: questions.length,
      questions,
    }, null, 2));
    manifestDomains.push({
      id: file.slice(0, 2),
      name: domain?.name || slug,
      category: domain?.category || 'general',
      file: `interview-questions/${slug}.json`,
      sourceFile: `by-domain/${file}`,
      total: questions.length,
      targetCount: domain?.targetCount || 0,
    });
  }

  const summaries = allQuestions.map(question => ({
    id: question.id,
    title: question.title,
    type: question.type,
    level: question.level,
    domain: question.domain,
    domainName: question.domainName,
    domainIds: question.domainIds,
    tags: question.tags,
    frequency: question.frequency,
    sourceFile: question.sourceFile,
    url: question.url,
  }));
  const generatedAt = new Date().toISOString();
  const canonical = { version: 1, generatedAt, total: summaries.length, questions: summaries };
  fs.writeFileSync(path.join(bankDir, 'data', 'questions.json'), JSON.stringify(canonical, null, 2) + '\n');
  fs.writeFileSync(path.join(publicDir, 'index.json'), JSON.stringify({
    version: 1,
    generatedAt,
    total: summaries.length,
    domains: manifestDomains,
    questions: summaries,
  }, null, 2));
  console.log(`✅ 已生成结构化面试题索引：${manifestDomains.length} 个领域，${summaries.length} 道题`);
  return canonical;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) buildInterviewQuestions();
