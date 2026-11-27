#!/usr/bin/env node
/**
 * ib-apply-patches.js — 应用"改写补丁"到 by-domain 主库。
 *
 * 补丁文件位于 interview-bank/data/patches/{QID}.md，格式：
 *   ---
 *   id: FB-01-CO-B-017
 *   ---
 *   ## 参考答案
 *   <新文本>
 *   ## 常见错误
 *   <新文本>
 *
 * 行为：在对应域文件中找到该 ID 的题目块，只替换补丁中出现的字段
 *（`**参考答案**：` / `**常见错误**：` 等，到下一个【已知题目字段】之间的内容），
 * 其余字段原样保留；题目块缺少该字段时按规范字段顺序插入。
 * 字段终点只认 FIELD_ORDER 中的已知字段名，答案内部的加粗子标题（如 **核心要点**：）不截断。
 *
 * 防护：
 *   - 找不到 ID → 报错，跳过该补丁；
 *   - 补丁含未知段落（非 参考答案/常见错误）→ 拒绝该补丁；
 *   - 替换后题目块必备字段（题型…预计回答时长、题目描述、参考答案、评分维度）缺失 → 拒绝并报告；
 *   - 每个补丁原子生效：同一补丁任一段落失败则该补丁全部不应用。
 *
 * 用法：
 *   node scripts/ib-apply-patches.js                 # 应用 patches/ 下全部补丁
 *   node scripts/ib-apply-patches.js --dry-run       # 只打印变更摘要，不写文件
 *   node scripts/ib-apply-patches.js FB-01-CO-B-017  # 只应用指定补丁（可多个，可带 .md）
 * 退出码：有任何补丁失败时为 1。
 */
const fs = require('fs');
const path = require('path');
const {
  IB_DIR, DOMAIN_DIR, FIELD_RE, FIELD_ORDER,
  readFileLines, writeFileLines, fenceMask, parseQuestionsInLines,
  blockContentEnd, extractSection, validateBlock, parseId, domainFileFor,
} = require('./ib-lib');

const PATCH_DIR = path.join(IB_DIR, 'data', 'patches');
const DRY_RUN = process.argv.includes('--dry-run');
// 允许补丁改写的段落（FIELD_ORDER 中的多行段落类字段）
const ALLOWED_SECTIONS = new Set(['参考答案', '常见错误', '评分维度', '延伸追问', '相关题目', '参考资源', '口头回答版']);
// 已知题目字段集合：判定字段内容终点时，只有遇到这些字段名才截断，
// 避免答案内部的「**核心要点**：」「**最佳实践**：」等子标题被误当作字段边界。
const KNOWN_FIELDS = new Set(FIELD_ORDER);

/** 校验评分维度段落：必须含权重百分比且合计 = 100%，返回错误信息或 null。 */
function validateScoringWeights(text) {
  const weights = [...text.matchAll(/[（(]\s*(\d+(?:\.\d+)?)\s*%[）)]/g)].map((m) => parseFloat(m[1]));
  if (!weights.length) return '评分维度段落不含任何权重百分比';
  const sum = weights.reduce((a, b) => a + b, 0);
  if (Math.abs(sum - 100) > 0.01) return `评分维度权重合计 ${sum}%，不等于 100%`;
  return null;
}

function parsePatch(filePath) {
  const { lines } = readFileLines(filePath);
  const errors = [];
  // front matter
  let i = 0;
  let id = null;
  if (lines[0] && lines[0].trim() === '---') {
    for (i = 1; i < lines.length; i++) {
      if (lines[i].trim() === '---') { i++; break; }
      const m = lines[i].match(/^id:\s*(\S+)\s*$/);
      if (m) id = m[1];
    }
  }
  if (!id) errors.push('补丁缺少 front matter 中的 id 字段');
  // 段落
  const sections = new Map();
  let cur = null;
  let buf = [];
  const flush = () => {
    if (cur !== null) sections.set(cur, buf.join('\n').replace(/^\n+|\n+$/g, ''));
  };
  for (; i < lines.length; i++) {
    const m = lines[i].match(/^## (.+?)\s*$/);
    if (m) {
      flush();
      cur = m[1];
      buf = [];
      if (!ALLOWED_SECTIONS.has(cur)) errors.push(`补丁含未知段落「${cur}」（仅允许：${[...ALLOWED_SECTIONS].join(' / ')}）`);
    } else if (cur !== null) {
      buf.push(lines[i]);
    } else if (lines[i].trim() !== '') {
      errors.push(`front matter 之后、第一个 ## 段落之前存在非空内容：「${lines[i].slice(0, 40)}」`);
    }
  }
  flush();
  for (const [name, text] of sections) {
    if (!text.trim()) errors.push(`段落「${name}」内容为空`);
    if (name === '评分维度' && text.trim()) {
      const wErr = validateScoringWeights(text);
      if (wErr) errors.push(`段落「评分维度」校验未通过：${wErr}`);
    }
  }
  return { id, sections, errors };
}

/**
 * 在题目块（lines[start..end)）中替换/插入一个字段，返回新 lines 或抛出 Error。
 * 不修改原数组。
 */
function replaceField(lines, mask, q, name, content) {
  const out = lines.slice();
  const contentEnd = blockContentEnd(out, q);
  const contentLines = content.replace(/\r\n/g, '\n').split('\n');
  // 去掉内容首尾空行
  while (contentLines.length && contentLines[0].trim() === '') contentLines.shift();
  while (contentLines.length && contentLines[contentLines.length - 1].trim() === '') contentLines.pop();
  const fieldLines = [`**${name}**：`, '', ...contentLines];

  // 在块内找字段标记行（跳过代码围栏）
  let markerIdx = -1;
  for (let j = q.start + 1; j < contentEnd; j++) {
    if (mask[j]) continue;
    const m = out[j].match(FIELD_RE);
    if (m && m[1] === name) { markerIdx = j; break; }
  }

  if (markerIdx !== -1) {
    // 字段结束：下一个【已知题目字段】标记行 / 块内容结束（含 --- 分隔线前的空行裁剪）。
    // 非已知字段名的加粗子标题（如 **核心要点**：）不算字段边界，避免内容被截断。
    let e = contentEnd;
    for (let j = markerIdx + 1; j < contentEnd; j++) {
      if (mask[j]) continue;
      const m = out[j].match(FIELD_RE);
      if (m && KNOWN_FIELDS.has(m[1].trim())) { e = j; break; }
    }
    while (e > markerIdx + 1 && out[e - 1].trim() === '') e--;
    const hasNext = e < contentEnd || contentEnd < q.end;
    const replacement = hasNext ? [...fieldLines, ''] : fieldLines;
    out.splice(markerIdx, e - markerIdx, ...replacement);
  } else {
    // 字段缺失：按 FIELD_ORDER 插入到第一个顺序更靠后的字段之前；否则插到块内容末尾
    const myOrder = FIELD_ORDER.indexOf(name);
    let insertAt = contentEnd;
    for (let j = q.start + 1; j < contentEnd; j++) {
      if (mask[j]) continue;
      const m = out[j].match(FIELD_RE);
      if (m && FIELD_ORDER.indexOf(m[1]) > myOrder) { insertAt = j; break; }
    }
    const insertion = insertAt === contentEnd ? [...fieldLines, ''] : [...fieldLines, ''];
    out.splice(insertAt, 0, ...insertion);
  }
  return out;
}

function main() {
  if (!fs.existsSync(PATCH_DIR)) {
    console.log(`补丁目录不存在：${path.relative(process.cwd(), PATCH_DIR)}，无事可做`);
    return;
  }
  let names = process.argv.slice(2).filter((a) => !a.startsWith('--'));
  if (names.length === 0) {
    names = fs.readdirSync(PATCH_DIR).filter((f) => f.endsWith('.md') && f.toLowerCase() !== 'readme.md');
  } else {
    names = names.map((n) => (n.endsWith('.md') ? n : n + '.md'));
  }
  if (names.length === 0) {
    console.log('patches/ 下没有补丁文件，无事可做');
    return;
  }

  const fileCache = new Map(); // 域文件 -> { eol, lines, dirty }
  const getFile = (domain) => {
    const fname = domainFileFor(domain);
    if (!fname) return null;
    if (!fileCache.has(fname)) {
      const { eol, lines } = readFileLines(path.join(DOMAIN_DIR, fname));
      fileCache.set(fname, { eol, lines, dirty: false });
    }
    return { fname, rec: fileCache.get(fname) };
  };

  let okCount = 0;
  const failures = [];
  for (const name of names) {
    const fp = path.join(PATCH_DIR, name);
    if (!fs.existsSync(fp)) { failures.push(`${name}: 补丁文件不存在`); continue; }
    const patch = parsePatch(fp);
    if (patch.errors.length) { failures.push(`${name}: ${patch.errors.join('；')}`); continue; }
    const p = parseId(patch.id);
    if (!p) { failures.push(`${name}: ID「${patch.id}」格式非法`); continue; }
    const f = getFile(p.domain);
    if (!f) { failures.push(`${name}: 找不到域 ${p.domain} 对应的 by-domain 文件`); continue; }

    // 在副本上原子应用全部段落
    let work = f.rec.lines.slice();
    let mask = fenceMask(work);
    let questions = parseQuestionsInLines(work, mask);
    const q = questions.find((x) => x.id === patch.id);
    if (!q) { failures.push(`${name}: ${f.fname} 中找不到题目「${patch.id}」`); continue; }

    const summary = [];
    let failed = null;
    for (const [secName, secText] of patch.sections) {
      const oldSec = extractSection(work.slice(q.start, q.end).join('\n'), secName);
      try {
        work = replaceField(work, mask, q, secName, secText);
      } catch (e) {
        failed = `${name}: 替换「${secName}」失败：${e.message}`;
        break;
      }
      mask = fenceMask(work);
      questions = parseQuestionsInLines(work, mask);
      const q2 = questions.find((x) => x.id === patch.id);
      if (!q2) { failed = `${name}: 替换「${secName}」后题目块丢失`; break; }
      // 校验：替换后题目块必备字段必须完整
      const blockText = work.slice(q2.start, q2.end).join('\n');
      const vErrs = validateBlock(blockText, patch.id);
      if (vErrs.length) { failed = `${name}: 替换「${secName}」后校验未通过 — ${vErrs.join('；')}`; break; }
      summary.push(`${secName} ${oldSec === null ? '(新增)' : `${oldSec.length}→${secText.trim().length} 字符`}`);
      Object.assign(q, q2);
    }
    if (failed) { failures.push(failed); continue; }

    f.rec.lines = work;
    f.rec.dirty = true;
    okCount++;
    console.log(`${DRY_RUN ? '[dry-run] ' : ''}✓ ${patch.id} (${f.fname}): ${summary.join('，')}`);
  }

  if (!DRY_RUN) {
    for (const [fname, rec] of fileCache) {
      if (!rec.dirty) continue;
      writeFileLines(path.join(DOMAIN_DIR, fname), rec.lines, rec.eol);
      console.log(`已写回 by-domain/${fname}`);
    }
  }

  console.log(`\n${DRY_RUN ? '[dry-run] ' : ''}补丁应用完成：成功 ${okCount}，失败 ${failures.length}`);
  for (const f of failures) console.log(`  ✗ ${f}`);
  if (failures.length) process.exitCode = 1;
}

main();
