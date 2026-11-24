#!/usr/bin/env node
/**
 * ib-merge-batches.js — 把"新题批次"合并进 by-domain 主库并同步计数。
 *
 * 批次文件位于 interview-bank/data/batches/{批次名}.md，每批含多道完整题目块，
 * ID 使用 900 起的占位序号（如 `### FB-01-CO-B-901：...`）。
 *
 * 对每批处理：
 *   1. 解析批次中的题目块，按 ID 得到目标域/题型/难度；
 *   2. 在该域文件内找同题型同难度的最大现有序号，顺次重编号（901→max+1 …），
 *      块内所有对占位 ID 的引用一并改写；
 *   3. 把题目块（连同 `<a id>` 锚点行）追加到对应难度小节的末尾
 *     （同一难度有多个小节——如「## 基础题（续）」「{#basic-2}」——时追加到最后一个小节）；
 *   4. 更新域文件头部「本题库共收录 N 道（基础/进阶/深入/架构）」和各难度小节标题中的计数；
 *   5. 全部批次完成后更新 index.json（currentTotal、各分类 currentCount、domainCounts）
 *      和 README.md 的题目总数。
 *
 * 防护（不合格的题拒绝并报告，不影响同批其他题）：
 *   - ID 格式非法 / 题型、难度代码未注册；
 *   - 序号 < 900（不是占位序号，可能撞库）；
 *   - 占位 ID 与库中现有 ID 冲突，或批次间重复；
 *   - 题目块必备字段/段落缺失（题型…预计回答时长、题目描述、参考答案、评分维度）；
 *   - 目标域文件不存在。
 *
 * 用法：
 *   node scripts/ib-merge-batches.js               # 合并 batches/ 下全部批次
 *   node scripts/ib-merge-batches.js --dry-run     # 打印重编号映射和计数变化，不写文件
 *   node scripts/ib-merge-batches.js batch-js-01   # 只合并指定批次（可多个，可不带 .md）
 * 退出码：有任何题目被拒绝时为 1。
 */
const fs = require('fs');
const path = require('path');
const {
  IB_DIR, DOMAIN_DIR, INDEX_FILE, README_FILE,
  QUESTION_RE, VALID_TYPES, VALID_LEVELS, LEVEL_NAMES, LEVEL_SECTIONS,
  readFileLines, writeFileLines, fenceMask, parseQuestionsInLines,
  validateBlock, parseId, listDomainFiles, domainFileFor, updateDomainFileCounts,
} = require('./ib-lib');

const BATCH_DIR = path.join(IB_DIR, 'data', 'batches');
const DRY_RUN = process.argv.includes('--dry-run');
const PLACEHOLDER_MIN = 900;
const SECTION_HEAD_RE = /^## (基础|进阶|深入|架构)题/;

function parseBatch(filePath) {
  const { lines } = readFileLines(filePath);
  const mask = fenceMask(lines);
  const questions = [];
  for (let i = 0; i < lines.length; i++) {
    if (mask[i]) continue;
    const m = lines[i].match(QUESTION_RE);
    if (!m) continue;
    let end = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
      if (!mask[j] && /^### FB-/.test(lines[j])) { end = j; break; }
    }
    let blockLines = lines.slice(i, end);
    while (blockLines.length && blockLines[blockLines.length - 1].trim() === '') blockLines.pop();
    if (blockLines.length && blockLines[blockLines.length - 1].trim() === '---') blockLines.pop();
    while (blockLines.length && blockLines[blockLines.length - 1].trim() === '') blockLines.pop();
    questions.push({ id: m[1], title: m[2].trim(), blockLines });
    i = end - 1;
  }
  return questions;
}

function main() {
  if (!fs.existsSync(BATCH_DIR)) {
    console.log(`批次目录不存在：${path.relative(process.cwd(), BATCH_DIR)}，无事可做`);
    return;
  }
  let names = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  if (names.length === 0) {
    names = fs.readdirSync(BATCH_DIR).filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md');
  } else {
    names = names.map((n) => (n.endsWith('.md') ? n : n + '.md'));
  }
  if (names.length === 0) {
    console.log('batches/ 下没有批次文件，无事可做');
    return;
  }

  // 预载全部域文件：建立现有 ID 全集（占位冲突检查必须先于任何合并）
  const existingIds = new Set();
  const fileCache = new Map(); // 域文件 -> { eol, lines, dirty }
  for (const fname of listDomainFiles()) {
    const { eol, lines } = readFileLines(path.join(DOMAIN_DIR, fname));
    fileCache.set(fname, { eol, lines, dirty: false });
    for (const q of parseQuestionsInLines(lines)) existingIds.add(q.id);
  }
  const loadDomain = (domain) => {
    const fname = domainFileFor(domain);
    if (!fname) return null;
    return { fname, rec: fileCache.get(fname) };
  };

  const rejected = [];
  const accepted = []; // { id, title, blockLines, batch, parsed }
  const seenNew = new Set();
  for (const name of names) {
    const fp = path.join(BATCH_DIR, name);
    if (!fs.existsSync(fp)) { rejected.push(`${name}: 批次文件不存在`); continue; }
    const qs = parseBatch(fp);
    if (qs.length === 0) rejected.push(`${name}: 未解析到任何题目块`);
    for (const q of qs) {
      const p = parseId(q.id);
      if (!p) { rejected.push(`${name}: ID「${q.id}」格式非法`); continue; }
      if (!VALID_TYPES.has(p.type)) { rejected.push(`${q.id}: 题型代码 ${p.type} 未注册`); continue; }
      if (!VALID_LEVELS.has(p.level)) { rejected.push(`${q.id}: 难度代码 ${p.level} 非法`); continue; }
      if (p.seq < PLACEHOLDER_MIN) { rejected.push(`${q.id}: 序号 ${p.seq} < ${PLACEHOLDER_MIN}，不是占位序号，可能撞库，拒绝`); continue; }
      if (existingIds.has(q.id)) { rejected.push(`${q.id}: 占位 ID 与库中现有 ID 冲突，拒绝`); continue; }
      if (seenNew.has(q.id)) { rejected.push(`${q.id}: 占位 ID 在批次间重复，拒绝`); continue; }
      const vErrs = validateBlock(q.blockLines.join('\n'), q.id);
      if (vErrs.length) { rejected.push(...vErrs.map((e) => `${name} ${e}`)); continue; }
      seenNew.add(q.id);
      accepted.push({ ...q, batch: name, parsed: p });
    }
  }

  // 按域分组（保持批次内顺序）
  const byDomain = new Map();
  for (const q of accepted) {
    if (!byDomain.has(q.parsed.domain)) byDomain.set(q.parsed.domain, []);
    byDomain.get(q.parsed.domain).push(q);
  }

  const renumberMap = []; // { oldId, newId, file }
  const addedPerDomain = new Map();
  for (const [domain, qs] of [...byDomain.entries()].sort()) {
    const f = loadDomain(domain);
    if (!f) {
      for (const q of qs) rejected.push(`${q.id}: 找不到域 ${domain} 对应的 by-domain 文件，拒绝`);
      continue;
    }
    const { rec } = f;
    // 同题型同难度最大现有序号
    const maxSeq = new Map();
    for (const q of parseQuestionsInLines(rec.lines)) {
      const p = parseId(q.id);
      if (!p) continue;
      const key = `${p.type}-${p.level}`;
      maxSeq.set(key, Math.max(maxSeq.get(key) || 0, p.seq));
    }
    for (const q of qs) {
      const key = `${q.parsed.type}-${q.parsed.level}`;
      const newSeq = (maxSeq.get(key) || 0) + 1;
      maxSeq.set(key, newSeq);
      const newId = `FB-${domain}-${q.parsed.type}-${q.parsed.level}-${String(newSeq).padStart(3, '0')}`;
      // 块内占位 ID 引用一并改写（含标题行）
      const newBlock = q.blockLines.map((l) => l.split(q.id).join(newId));
      // 追加到对应难度小节末尾（同一难度取最后一个小节）
      const mask = fenceMask(rec.lines);
      const secName = LEVEL_SECTIONS[q.parsed.level];
      let secIdx = -1;
      for (let i = 0; i < rec.lines.length; i++) {
        if (!mask[i] && SECTION_HEAD_RE.test(rec.lines[i]) && rec.lines[i].includes(secName)) secIdx = i;
      }
      if (secIdx === -1) {
        rejected.push(`${q.id}: ${f.fname} 中找不到「## ${secName}」小节，拒绝`);
        continue;
      }
      let secEnd = rec.lines.length;
      for (let j = secIdx + 1; j < rec.lines.length; j++) {
        if (!mask[j] && /^## /.test(rec.lines[j])) { secEnd = j; break; }
      }
      let insertAt = secEnd;
      while (insertAt > secIdx + 1 && rec.lines[insertAt - 1].trim() === '') insertAt--;
      // 小节内已有题目时，上一非空行应为 `---` 分隔线；在其后插入 新块+---
      const insertion = ['', `<a id="${newId}"></a>`, ...newBlock, '---'];
      rec.lines.splice(insertAt, 0, ...insertion);
      existingIds.add(newId);
      rec.dirty = true;
      renumberMap.push({ oldId: q.id, newId, file: f.fname, title: q.title });
      addedPerDomain.set(domain, (addedPerDomain.get(domain) || 0) + 1);
    }
  }

  // 更新域文件计数并写回
  console.log('\n重编号映射：');
  for (const r of renumberMap) console.log(`  ${r.oldId} → ${r.newId}  (${r.file})`);
  console.log('\n域文件计数变化：');
  for (const [fname, rec] of fileCache) {
    if (!rec.dirty) continue;
    const { total, counts } = updateDomainFileCounts(rec.lines);
    console.log(`  ${fname}: +${addedPerDomain.get(fname.slice(0, 2)) || 0} 题 → 共 ${total}（基础 ${counts.B} / 进阶 ${counts.A} / 深入 ${counts.P} / 架构 ${counts.R}）`);
    if (!DRY_RUN) writeFileLines(path.join(DOMAIN_DIR, fname), rec.lines, rec.eol);
  }

  // 更新 index.json 与 README.md
  const totalAdded = renumberMap.length;
  if (totalAdded > 0) {
    const index = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
    const oldTotal = index.currentTotal;
    for (const [domain, n] of addedPerDomain) {
      index.domainCounts[domain] = (index.domainCounts[domain] || 0) + n;
    }
    for (const cat of Object.values(index.categories)) {
      cat.currentCount = cat.domains.reduce((a, d) => a + (index.domainCounts[d] || 0), 0);
    }
    index.currentTotal = Object.values(index.domainCounts).reduce((a, b) => a + b, 0);
    console.log(`\nindex.json: currentTotal ${oldTotal} → ${index.currentTotal}`);
    for (const [k, cat] of Object.entries(index.categories)) {
      console.log(`  ${k} (${cat.name}): currentCount = ${cat.currentCount}`);
    }
    const readme = fs.readFileSync(README_FILE, 'utf8');
    const newReadme = readme.replace(/(\| 题目总数 \| )\d+( \|)/, `$1${index.currentTotal}$2`);
    if (newReadme === readme) console.log('  警告：README.md 中未找到「| 题目总数 | N |」行，未更新');
    else console.log(`README.md: 题目总数 → ${index.currentTotal}`);
    if (!DRY_RUN) {
      fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2) + '\n');
      if (newReadme !== readme) fs.writeFileSync(README_FILE, newReadme);
    }
  }

  console.log(`\n${DRY_RUN ? '[dry-run] ' : ''}合并完成：入库 ${totalAdded} 题，拒绝 ${rejected.length} 题/项`);
  for (const r of rejected) console.log(`  ✗ ${r}`);
  if (rejected.length) process.exitCode = 1;
}

main();
