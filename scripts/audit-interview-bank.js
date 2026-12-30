#!/usr/bin/env node
/**
 * interview-bank 质量审计脚本（持久）。
 *
 * 用法：
 *   node scripts/audit-interview-bank.js            # 终端打印摘要
 *   node scripts/audit-interview-bank.js --write    # 同时写入 interview-bank/data/quality-audit.json
 *
 * 检查项（严重度）：
 *   id-format          ID 格式合法性（对照 SCHEMA.md 题型/难度代码表，含 RI/IN）  [error]
 *   id-duplicate       ID 全局唯一性                                             [error]
 *   id-domain-mismatch ID 域编号与所在文件不一致                                  [error]
 *   missing-required   必备段落/字段缺失（题型…预计回答时长、题目描述、参考答案、评分维度）[error]
 *   missing-optional   推荐段落缺失（常见错误、延伸追问、相关题目、参考资源）        [warning]
 *   weight-sum         评分维度权重合计 ≠ 100%                                   [error]
 *   duplicate-title    标题完全重复且题目描述相似（真重复）                        [error]
 *   title-collision    标题相同但内容不同（锚点/检索不友好，建议改标题）            [warning]
 *   template-mistakes  "常见错误"为与题目无关的模板化文字（多题共用同一段文字）      [warning]
 *   short-answer       参考答案不足 200 字符                                      [warning]
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOMAIN_DIR = path.join(ROOT, 'interview-bank', 'by-domain');
const OUT_FILE = path.join(ROOT, 'interview-bank', 'data', 'quality-audit.json');
const WRITE = process.argv.includes('--write');

const VALID_TYPES = new Set(['CO', 'CA', 'CD', 'SC', 'SD', 'FS', 'PE', 'SE', 'EN', 'SS', 'CP', 'RI', 'IN']);
const VALID_LEVELS = new Set(['B', 'A', 'P', 'R']);
const ID_RE = /^FB-(\d{2})-([A-Z]{2})-([A-Z])-(\d{3})$/;
const QUESTION_RE = /^### (FB-\S+?)[：:](.*?)\s*$/;

const SECTION_NAMES = ['题目描述', '参考答案', '评分维度', '常见错误', '延伸追问', '相关题目', '参考资源', '口头回答版', '补充说明'];
const SECTION_RE = new RegExp('\\n\\*\\*(?:' + SECTION_NAMES.join('|') + ')\\*\\*[：:]');
const REQUIRED_META = ['题型', '难度', '岗位层级', '面试知识域', '标签', '出现频率', '预计回答时长'];
const REQUIRED_SECTIONS = ['题目描述', '参考答案', '评分维度'];
const OPTIONAL_SECTIONS = ['常见错误', '延伸追问', '相关题目', '参考资源'];
const SHORT_ANSWER_MIN = 200;
const TEMPLATE_MIN_OCCURRENCES = 10;

function extractSection(block, name) {
  const idx = block.indexOf('**' + name + '**');
  if (idx === -1) return null;
  const rest = block.slice(idx + name.length + 2).replace(/^[：:]/, '');
  const next = rest.slice(1).search(SECTION_RE);
  return (next === -1 ? rest : rest.slice(0, next + 1)).trim();
}

function normalize(s) {
  return s.replace(/[\s\p{P}\p{S}]+/gu, '').toLowerCase();
}

function diceSimilarity(a, b) {
  const na = normalize(a);
  const nb = normalize(b);
  if (!na.length || !nb.length) return na === nb ? 1 : 0;
  if (na === nb) return 1;
  const grams = new Map();
  for (let i = 0; i < na.length - 1; i++) {
    const g = na.slice(i, i + 2);
    grams.set(g, (grams.get(g) || 0) + 1);
  }
  let overlap = 0;
  for (let i = 0; i < nb.length - 1; i++) {
    const g = nb.slice(i, i + 2);
    const c = grams.get(g);
    if (c) { overlap++; grams.set(g, c - 1); }
  }
  return (2 * overlap) / (na.length + nb.length - 2);
}

function parseQuestions() {
  const questions = [];
  const files = fs.readdirSync(DOMAIN_DIR).filter((f) => /^\d{2}-.+\.md$/.test(f)).sort();
  for (const f of files) {
    const fileDomain = f.slice(0, 2);
    const lines = fs.readFileSync(path.join(DOMAIN_DIR, f), 'utf8').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
    const inFence = new Array(lines.length).fill(false);
    let fence = false;
    for (let i = 0; i < lines.length; i++) {
      if (/^\s*```/.test(lines[i])) fence = !fence;
      else inFence[i] = fence;
    }
    for (let i = 0; i < lines.length; i++) {
      if (inFence[i]) continue;
      const m = lines[i].match(QUESTION_RE);
      if (!m) continue;
      let end = lines.length;
      for (let j = i + 1; j < lines.length; j++) {
        if (!inFence[j] && (/^### FB-/.test(lines[j]) || /^## /.test(lines[j]))) { end = j; break; }
      }
      const block = lines.slice(i, end).join('\n');
      questions.push({
        id: m[1],
        title: m[2].trim().replace(/\s+/g, ' '),
        file: f,
        fileDomain,
        line: i + 1,
        block,
        description: extractSection(block, '题目描述') || '',
        answer: extractSection(block, '参考答案') || '',
        mistakes: extractSection(block, '常见错误'),
      });
    }
  }
  return questions;
}

function parseWeightSum(block) {
  const sec = extractSection(block, '评分维度');
  if (sec === null) return null;
  const pcts = [];
  for (const line of sec.split('\n')) {
    const im = line.match(/^\s*[-*]\s*(.+)$/);
    if (!im) continue;
    const pm = im[1].match(/[（(]\s*(\d+(?:\.\d+)?)\s*%\s*[)）]/) || im[1].match(/(\d+(?:\.\d+)?)\s*%/);
    if (pm) pcts.push(parseFloat(pm[1]));
  }
  return pcts.length ? pcts.reduce((a, b) => a + b, 0) : null;
}

function main() {
  const questions = parseQuestions();
  const issues = [];
  const add = (q, severity, check, message) =>
    issues.push({ id: q.id, title: q.title, file: q.file, line: q.line, severity, check, message });

  // 1. ID 格式 / 域一致 / 唯一
  const idCount = new Map();
  for (const q of questions) {
    idCount.set(q.id, (idCount.get(q.id) || 0) + 1);
    const m = q.id.match(ID_RE);
    if (!m) {
      add(q, 'error', 'id-format', `ID「${q.id}」不符合 FB-{domain}-{type}-{level}-{seq} 格式`);
      continue;
    }
    if (!VALID_TYPES.has(m[2]))
      add(q, 'error', 'id-format', `ID「${q.id}」题型代码 ${m[2]} 未在 SCHEMA.md 题型代码表中注册`);
    if (!VALID_LEVELS.has(m[3]))
      add(q, 'error', 'id-format', `ID「${q.id}」难度代码 ${m[3]} 非法（应为 B/A/P/R）`);
    if (m[1] !== q.fileDomain)
      add(q, 'error', 'id-domain-mismatch', `ID 域编号 ${m[1]} 与所在文件 ${q.file}（域 ${q.fileDomain}）不一致`);
  }
  for (const q of questions) {
    if (idCount.get(q.id) > 1)
      add(q, 'error', 'id-duplicate', `ID「${q.id}」出现 ${idCount.get(q.id)} 次`);
  }

  // 2. 段落完整性
  for (const q of questions) {
    for (const name of REQUIRED_META) {
      if (!new RegExp('\\*\\*' + name + '\\*\\*[：:]').test(q.block))
        add(q, 'error', 'missing-required', `缺少必填字段「${name}」`);
    }
    for (const name of REQUIRED_SECTIONS) {
      const sec = extractSection(q.block, name);
      if (sec === null || !sec)
        add(q, 'error', 'missing-required', `缺少必备段落「${name}」或内容为空`);
    }
    for (const name of OPTIONAL_SECTIONS) {
      if (extractSection(q.block, name) === null)
        add(q, 'warning', 'missing-optional', `缺少推荐段落「${name}」`);
    }
  }

  // 3. 评分权重合计
  for (const q of questions) {
    const sum = parseWeightSum(q.block);
    if (sum !== null && Math.abs(sum - 100) > 0.01)
      add(q, 'error', 'weight-sum', `评分维度权重合计 ${sum}%，应为 100%`);
  }

  // 4. 重复标题
  const byTitle = new Map();
  for (const q of questions) {
    if (!byTitle.has(q.title)) byTitle.set(q.title, []);
    byTitle.get(q.title).push(q);
  }
  for (const [title, qs] of byTitle) {
    if (qs.length < 2) continue;
    let anySimilar = false;
    for (let i = 0; i < qs.length; i++)
      for (let j = i + 1; j < qs.length; j++)
        if (diceSimilarity(qs[i].description, qs[j].description) >= 0.5) anySimilar = true;
    for (const q of qs) {
      if (anySimilar)
        add(q, 'error', 'duplicate-title', `标题「${title.slice(0, 50)}」重复 ${qs.length} 次且题目描述相似（${qs.map((x) => x.id).join(', ')}）`);
      else
        add(q, 'warning', 'title-collision', `标题「${title.slice(0, 50)}」与 ${qs.filter((x) => x !== q).map((x) => x.id).join(', ')} 撞车（内容不同，建议改标题区分）`);
    }
  }

  // 5. 模板化"常见错误"（同一段文字被大量题目共用）
  const mistakeCount = new Map();
  for (const q of questions) {
    if (!q.mistakes) continue;
    const key = normalize(q.mistakes);
    if (!key) continue;
    if (!mistakeCount.has(key)) mistakeCount.set(key, { count: 0, sample: q.mistakes });
    mistakeCount.get(key).count++;
  }
  const templates = new Set();
  for (const [key, v] of mistakeCount) {
    if (v.count >= TEMPLATE_MIN_OCCURRENCES) templates.add(key);
  }
  for (const q of questions) {
    if (!q.mistakes) continue;
    const key = normalize(q.mistakes);
    if (templates.has(key))
      add(q, 'warning', 'template-mistakes', `「常见错误」为模板化文字（全库 ${mistakeCount.get(key).count} 题共用同一段），与题目无关`);
  }

  // 6. 短答案
  for (const q of questions) {
    if (q.answer && q.answer.length < SHORT_ANSWER_MIN)
      add(q, 'warning', 'short-answer', `参考答案仅 ${q.answer.length} 字符（不足 ${SHORT_ANSWER_MIN}）`);
  }

  const tagsPath = path.join(ROOT, 'interview-bank', 'data', 'tags.json');
  if (fs.existsSync(tagsPath)) {
    const tagData = JSON.parse(fs.readFileSync(tagsPath, 'utf8'));
    const tagIds = new Set();
    const tagNames = new Set();
    for (const tag of tagData.tags || []) {
      const normalizedName = tag.name.trim().toLowerCase();
      if (tag.id !== tag.id.trim()) {
        issues.push({ id: tag.id, title: tag.name, file: 'data/tags.json', line: 1, severity: 'error', check: 'tag-registry', message: `标签 ID「${tag.id}」包含首尾空格` });
      }
      if (tagIds.has(tag.id)) {
        issues.push({ id: tag.id, title: tag.name, file: 'data/tags.json', line: 1, severity: 'error', check: 'tag-registry', message: `标签 ID「${tag.id}」重复` });
      }
      if (tagNames.has(normalizedName)) {
        issues.push({ id: tag.id, title: tag.name, file: 'data/tags.json', line: 1, severity: 'error', check: 'tag-registry', message: `标签名称「${tag.name}」重复` });
      }
      tagIds.add(tag.id);
      tagNames.add(normalizedName);
    }
  }

  // 汇总
  const perQuestion = new Map();
  for (const q of questions) perQuestion.set(q.id + '@' + q.line, { q, issues: [] });
  for (const is of issues) {
    const rec = perQuestion.get(is.id + '@' + is.line);
    if (rec) rec.issues.push({ severity: is.severity, check: is.check, message: is.message });
  }
  const audits = questions.map((q) => {
    const rec = perQuestion.get(q.id + '@' + q.line);
    const grade = rec.issues.some((i) => i.severity === 'error') ? 'error' : rec.issues.length ? 'warning' : 'ok';
    const m = q.id.match(ID_RE);
    return {
      id: q.id,
      title: q.title,
      type: m ? m[2] : null,
      level: m ? m[3] : null,
      line: q.line,
      grade,
      issues: rec.issues,
      refLen: q.answer.length,
      file: q.file,
    };
  });

  const checks = {};
  for (const is of issues) {
    if (!checks[is.check]) checks[is.check] = { severity: is.severity, count: 0 };
    checks[is.check].count++;
  }
  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const warningCount = issues.filter((i) => i.severity === 'warning').length;
  const report = {
    auditedAt: new Date().toISOString(),
    summary: {
      total: questions.length,
      errors: errorCount,
      warnings: warningCount,
      ok: audits.filter((a) => a.grade === 'ok').length,
      checks,
    },
    issues,
    audits,
  };

  console.log(`总题数: ${questions.length}`);
  console.log(`error: ${errorCount}  warning: ${warningCount}  ok: ${audits.filter((a) => a.grade === 'ok').length}`);
  console.log('\n各检查项:');
  for (const [name, c] of Object.entries(checks).sort()) {
    console.log(`  [${c.severity}] ${name}: ${c.count}`);
  }
  const errs = issues.filter((i) => i.severity === 'error');
  if (errs.length) {
    console.log('\nerror 明细（前 50 条）:');
    for (const e of errs.slice(0, 50)) console.log(`  ${e.id} (${e.file}:${e.line}) [${e.check}] ${e.message}`);
  }

  if (WRITE) {
    fs.writeFileSync(OUT_FILE, JSON.stringify(report, null, 2) + '\n');
    console.log(`\n已写入 ${path.relative(ROOT, OUT_FILE)}`);
  }
  if (errorCount) process.exitCode = 1;
}

main();
