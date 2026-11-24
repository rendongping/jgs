#!/usr/bin/env node
/**
 * interview-bank 共享解析库（供 ib-apply-patches / ib-merge-batches / build-ib-views / ib-add-anchors 复用）。
 * 解析逻辑与 scripts/audit-interview-bank.js 保持一致：
 *   - 题目块 = `### FB-...：` 标题行到下一个 `### FB-` 或 `## ` 标题之间（代码围栏内的标题忽略）
 *   - 字段标记 = `**字段名**：` 或 `**字段名**:`（全角/半角冒号均兼容）
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const IB_DIR = path.join(ROOT, 'interview-bank');
const DOMAIN_DIR = path.join(IB_DIR, 'by-domain');
const INDEX_FILE = path.join(IB_DIR, 'index.json');
const README_FILE = path.join(IB_DIR, 'README.md');
const DOMAINS_JSON = path.join(IB_DIR, 'data', 'domains.json');

const ID_RE = /^FB-(\d{2})-([A-Z]{2})-([A-Z])-(\d{3})$/;
const QUESTION_RE = /^### (FB-\S+?)[：:](.*?)\s*$/;
const FIELD_RE = /^\*\*([^*]+)\*\*[：:]/;
const ANCHOR_RE = /^<a id="(FB-[^"]+)"><\/a>\s*$/;

const VALID_TYPES = new Set(['CO', 'CA', 'CD', 'SC', 'SD', 'FS', 'PE', 'SE', 'EN', 'SS', 'CP', 'RI', 'IN']);
const VALID_LEVELS = new Set(['B', 'A', 'P', 'R']);

// 难度代码 → 中文名（以 SCHEMA.md 与 by-domain 实际数据为准：A=进阶、P=深入）
const LEVEL_NAMES = { B: '基础', A: '进阶', P: '深入', R: '架构' };
const LEVEL_SECTIONS = { B: '基础题', A: '进阶题', P: '深入题', R: '架构题' };
const LEVEL_ANCHORS = { B: 'basic', A: 'advanced', P: 'proficient', R: 'architect' };
// 难度代码 → 岗位层级（SCHEMA.md：B=初级 / A=高级 / P=专家 / R=架构师）
const LEVEL_ROLES = { B: '初级', A: '高级', P: '专家', R: '架构师' };
const LEVEL_YEARS = { B: '0-3 年', A: '3-5 年', P: '5-8 年', R: '8 年+' };

const TYPE_NAMES = {
  CO: '概念题', CA: '代码分析题', CD: '手写代码题', SC: '场景设计题', SD: '系统设计题',
  FS: '框架原理题', PE: '性能优化题', SE: '安全题', EN: '工程化题', SS: '软技能题',
  CP: '综合开放题', RI: '简历深挖题', IN: '行业认知题',
};

const REQUIRED_META = ['题型', '难度', '岗位层级', '面试知识域', '标签', '出现频率', '预计回答时长'];
const REQUIRED_SECTIONS = ['题目描述', '参考答案', '评分维度'];
// 字段在题目块中的规范顺序（用于插入缺失字段时定位）
const FIELD_ORDER = [
  '题型', '难度', '岗位层级', '面试知识域', '标签', '出现频率', '预计回答时长',
  '题目描述', '参考答案', '评分维度', '常见错误', '延伸追问', '相关题目', '参考资源', '口头回答版', '补充说明',
];

/** 读取文件为 LF 行数组，并记录原始换行符（写回时保持）。 */
function readFileLines(filePath) {
  const raw = fs.readFileSync(filePath, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const text = raw.replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  return { eol, lines: text.split('\n') };
}

function writeFileLines(filePath, lines, eol) {
  fs.writeFileSync(filePath, lines.join(eol));
}

/** 标记代码围栏内的行（含围栏定界行本身），这些行不参与标题/字段识别。 */
function fenceMask(lines) {
  const mask = new Array(lines.length).fill(false);
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*```/.test(lines[i])) {
      mask[i] = true; // 定界行本身也排除（``` 后可能跟文字）
      fence = !fence;
    } else if (fence) {
      mask[i] = true;
    }
  }
  return mask;
}

/**
 * 解析行数组中的题目块。
 * 返回 [{ id, title, start, end }]，start 为 `### FB-` 标题行号，end 为块结束（不含，即下一个 `### FB-`/`## ` 行或 EOF）。
 */
function parseQuestionsInLines(lines, mask) {
  const fenced = mask || fenceMask(lines);
  const questions = [];
  for (let i = 0; i < lines.length; i++) {
    if (fenced[i]) continue;
    const m = lines[i].match(QUESTION_RE);
    if (!m) continue;
    let end = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
      if (!fenced[j] && (/^### FB-/.test(lines[j]) || /^## /.test(lines[j]))) { end = j; break; }
    }
    questions.push({ id: m[1], title: m[2].trim().replace(/\s+/g, ' '), start: i, end });
  }
  return questions;
}

/** 题目块内容结束位置：去掉块尾空行与结尾的 `---` 分隔线（这些属于块间分隔，不属于题目内容）。 */
function blockContentEnd(lines, q) {
  let e = q.end;
  while (e > q.start && lines[e - 1].trim() === '') e--;
  if (e > q.start && lines[e - 1].trim() === '---') {
    e--;
    while (e > q.start && lines[e - 1].trim() === '') e--;
  }
  return e;
}

/** 从块文本中抽取字段内容（`**name**：` 到下一个 `**xxx**：` 字段之间），不存在返回 null。 */
const SECTION_NAMES = FIELD_ORDER.slice(7); // 多行段落类字段
const SECTION_RE = new RegExp('\\n\\*\\*(?:' + SECTION_NAMES.join('|') + ')\\*\\*[：:]');
function extractSection(blockText, name) {
  const idx = blockText.indexOf('**' + name + '**');
  if (idx === -1) return null;
  const rest = blockText.slice(idx + name.length + 2).replace(/^[：:]/, '');
  const next = rest.slice(1).search(SECTION_RE);
  return (next === -1 ? rest : rest.slice(0, next + 1)).trim();
}

/** 校验题目块必备字段/段落，返回错误信息数组（空数组 = 合格）。 */
function validateBlock(blockText, id) {
  const errors = [];
  for (const name of REQUIRED_META) {
    if (!new RegExp('\\*\\*' + name + '\\*\\*[：:]').test(blockText)) {
      errors.push(`${id}：缺少必填字段「${name}」`);
    }
  }
  for (const name of REQUIRED_SECTIONS) {
    const sec = extractSection(blockText, name);
    if (sec === null || !sec) errors.push(`${id}：缺少必备段落「${name}」或内容为空`);
  }
  return errors;
}

/** 解析 ID，非法返回 null。 */
function parseId(id) {
  const m = id.match(ID_RE);
  if (!m) return null;
  return { domain: m[1], type: m[2], level: m[3], seq: parseInt(m[4], 10) };
}

function listDomainFiles() {
  return fs.readdirSync(DOMAIN_DIR).filter((f) => /^\d{2}-.+\.md$/.test(f)).sort();
}

function domainFileFor(domain) {
  const f = listDomainFiles().find((f) => f.startsWith(domain + '-'));
  return f || null;
}

/** 加载 domains.json 的 域编号 → { name, file } 映射。 */
function loadDomainMeta() {
  const d = JSON.parse(fs.readFileSync(DOMAINS_JSON, 'utf8'));
  const map = new Map();
  for (const dom of d.domains) map.set(dom.id, dom);
  return map;
}

/** 扫描全部 by-domain 文件，返回题目数组（含文件、域、题型、难度、序号）。 */
function scanAllQuestions() {
  const domainMeta = loadDomainMeta();
  const all = [];
  for (const file of listDomainFiles()) {
    const { lines } = readFileLines(path.join(DOMAIN_DIR, file));
    const fileDomain = file.slice(0, 2);
    const meta = domainMeta.get(fileDomain);
    for (const q of parseQuestionsInLines(lines)) {
      const p = parseId(q.id);
      all.push({
        ...q,
        file,
        domain: p ? p.domain : fileDomain,
        type: p ? p.type : null,
        level: p ? p.level : null,
        seq: p ? p.seq : null,
        domainName: meta ? meta.name : fileDomain,
      });
    }
  }
  return all;
}

/** 更新域文件头部的总题数/难度计数与各难度小节标题中的计数。直接修改 lines，返回是否有变化。 */
function updateDomainFileCounts(lines) {
  const mask = fenceMask(lines);
  const questions = parseQuestionsInLines(lines, mask);
  const counts = { B: 0, A: 0, P: 0, R: 0 };
  for (const q of questions) {
    const p = parseId(q.id);
    if (p && VALID_LEVELS.has(p.level)) counts[p.level]++;
  }
  const total = questions.length;
  let changed = false;

  // 文件头部：> 本题库共收录 **N** 道面试题（基础 x / 进阶 y / 深入 z / 架构 w）。
  const headRe = /(本题库共收录 \*\*)\d+(\*\* 道面试题（基础 )\d+( \/ 进阶 )\d+( \/ 深入 )\d+( \/ 架构 )\d+(）)/;
  for (let i = 0; i < Math.min(lines.length, 30); i++) {
    if (headRe.test(lines[i])) {
      const nl = lines[i].replace(headRe, `$1${total}$2${counts.B}$3${counts.A}$4${counts.P}$5${counts.R}$6`);
      if (nl !== lines[i]) { lines[i] = nl; changed = true; }
      break;
    }
  }

  // 难度小节标题：## 基础题（N 道）{#basic}（含 {#basic-2} / （续） 等变体；无计数的（续）节不动）
  const secRe = /^## (基础|进阶|深入|架构)题（(\d+) 道）/;
  const nameToLevel = { 基础: 'B', 进阶: 'A', 深入: 'P', 架构: 'R' };
  for (let i = 0; i < lines.length; i++) {
    if (mask[i]) continue;
    const m = lines[i].match(secRe);
    if (!m) continue;
    // 统计本小节范围内的题目数
    let end = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
      if (!mask[j] && /^## /.test(lines[j])) { end = j; break; }
    }
    let n = 0;
    for (const q of questions) if (q.start > i && q.start < end) n++;
    const nl = lines[i].replace(secRe, `## ${m[1]}题（${n} 道）`);
    if (nl !== lines[i]) { lines[i] = nl; changed = true; }
  }
  return { changed, total, counts };
}

module.exports = {
  ROOT, IB_DIR, DOMAIN_DIR, INDEX_FILE, README_FILE,
  ID_RE, QUESTION_RE, FIELD_RE, ANCHOR_RE,
  VALID_TYPES, VALID_LEVELS, LEVEL_NAMES, LEVEL_SECTIONS, LEVEL_ANCHORS, LEVEL_ROLES, LEVEL_YEARS,
  TYPE_NAMES, REQUIRED_META, REQUIRED_SECTIONS, FIELD_ORDER,
  readFileLines, writeFileLines, fenceMask, parseQuestionsInLines, blockContentEnd,
  extractSection, validateBlock, parseId, listDomainFiles, domainFileFor, loadDomainMeta,
  scanAllQuestions, updateDomainFileCounts,
};
