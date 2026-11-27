#!/usr/bin/env node
/**
 * 一次性修复：ib-merge-batches.js 合并后遗留的占位 ID 残留。
 *  1. 批次文件中题目标题上方的 <a id="FB-..-9xx"> 锚点被上一题块吞入，成为孤儿锚点 → 删除；
 *  2. 块内"相关题目/延伸追问"等处引用同批兄弟占位 ID 未随重编号改写 → 改写为新 ID。
 *
 * 解析优先级（占位 ID 跨批次冲突，不能全局直查）：
 *  a. 链接带标题文本时（[文本](#FB-..-9xx)），以标题文本在全库题目中定位真实目标；
 *  b. 否则用该题所属批次的重编号映射；
 *  c. 再否则要求全库候选唯一。
 * 所有解析结果都会用目标题实际标题校验（a 除外，a 即由标题定位）。
 * 映射来源：合并日志目录（IB_MERGE_LOG_DIR，默认 %TEMP%/ibmerge 或 /tmp/ibmerge）。
 */
const fs = require('fs');
const path = require('path');
const { DOMAIN_DIR, QUESTION_RE, readFileLines, writeFileLines, fenceMask, listDomainFiles } = require('./ib-lib');

const LOG_DIR = process.env.IB_MERGE_LOG_DIR
  || (process.env.TEMP ? path.join(process.env.TEMP, 'ibmerge') : '/tmp/ibmerge');
const FILES = [
  '01-javascript.md', '06-html-css.md', '08-algorithms.md',
  '09-design-patterns.md', '15-react.md', '16-vue.md',
];
const DRY_RUN = process.argv.includes('--dry-run');

// ---- 加载批次映射 ----
const batchMaps = new Map();
const newIdToBatch = new Map();
for (const f of fs.readdirSync(LOG_DIR).filter((f) => f.endsWith('.log'))) {
  const batch = f.replace(/\.log$/, '');
  const m = new Map();
  const text = fs.readFileSync(path.join(LOG_DIR, f), 'utf8');
  for (const mm of text.matchAll(/(FB-\d{2}-[A-Z]{2}-[A-Z]-9\d{2}) → (FB-\d{2}-[A-Z]{2}-[A-Z]-\d{3})/g)) {
    m.set(mm[1], mm[2]);
    newIdToBatch.set(mm[2], batch);
  }
  batchMaps.set(batch, m);
}
console.log(`加载 ${batchMaps.size} 个批次映射，共 ${newIdToBatch.size} 条`);

// ---- 全库题目 id → title ----
const titleOf = new Map();
for (const file of listDomainFiles()) {
  const { lines } = readFileLines(path.join(DOMAIN_DIR, file));
  const mask = fenceMask(lines);
  for (let i = 0; i < lines.length; i++) {
    if (mask[i]) continue;
    const m = lines[i].match(QUESTION_RE);
    if (m) titleOf.set(m[1], m[2].trim());
  }
}

const norm = (s) => s.replace(/[\s\p{P}\p{S}]+/gu, '').toLowerCase();
function dice(a, b) {
  const na = norm(a), nb = norm(b);
  if (!na.length || !nb.length) return 0;
  if (na === nb) return 1;
  if (na.includes(nb) || nb.includes(na)) return 1;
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

/** 用标题文本在全库定位题目 id（去掉文本前可能重复的 ID 前缀）；要求最佳相似度 ≥0.5 且唯一 */
function resolveByTitle(text) {
  const t = text.replace(/^FB-\d{2}-[A-Z]{2}-[A-Z]-\d{3}\s*/, '');
  let best = null, bestScore = 0.5, second = 0;
  for (const [id, title] of titleOf) {
    const sc = dice(t, title);
    if (sc > bestScore) { second = bestScore; bestScore = sc; best = id; }
    else if (sc > second) second = sc;
  }
  return best && bestScore - second >= 0.01 ? best : null;
}

function resolveGlobal(oldId) {
  const cands = new Set();
  for (const m of batchMaps.values()) if (m.has(oldId)) cands.add(m.get(oldId));
  return cands.size === 1 ? [...cands][0] : null;
}

const PLACEHOLDER_RE = /FB-\d{2}-[A-Z]{2}-[A-Z]-9\d{2}/g;
// 人工核定（标题相似度低于自动阈值但语义明确）：`${batch}:${oldId}` → newId
const MANUAL = new Map([
  ['gen-js-5:FB-01-CO-B-902', 'FB-01-CO-B-030'], // “Promise 状态为什么不可逆” ≈ CO-B-030「为什么说 Promise 的状态是不可逆的？」
]);
const ORPHAN_ANCHOR_RE = /^<a id="(FB-\d{2}-[A-Z]{2}-[A-Z]-9\d{2})"><\/a>$/;
const TITLE_RE = /^### (FB-\d{2}-[A-Z]{2}-[A-Z]-\d{3})[：:]/;
const LINK_RE = /\[([^\]]+)\]\(#(FB-\d{2}-[A-Z]{2}-[A-Z]-9\d{2})\)/g;

const problems = [];
let totalOrphan = 0;
let totalRewritten = 0;
for (const file of FILES) {
  const fp = path.join(DOMAIN_DIR, file);
  const { eol, lines } = readFileLines(fp);
  const mask = fenceMask(lines);
  const starts = [];
  for (let i = 0; i < lines.length; i++) if (!mask[i] && TITLE_RE.test(lines[i])) starts.push(i);
  let orphanRemoved = 0, refsRewritten = 0;
  const toDelete = new Set();
  const replaceInLine = new Map();
  for (let s = 0; s < starts.length; s++) {
    const start = starts[s];
    const end = s + 1 < starts.length ? starts[s + 1] : lines.length;
    const qid = lines[start].match(TITLE_RE)[1];
    const batch = newIdToBatch.get(qid);
    if (!batch) continue;
    const map = batchMaps.get(batch);
    for (let i = start; i < end; i++) {
      const line = lines[i];
      if (ORPHAN_ANCHOR_RE.test(line)) { orphanRemoved++; toDelete.add(i); continue; }
      PLACEHOLDER_RE.lastIndex = 0;
      if (!PLACEHOLDER_RE.test(line)) continue;
      // 先按链接标题定位，得到"标题权威"解析表
      const byTitle = new Map();
      LINK_RE.lastIndex = 0;
      let lm;
      while ((lm = LINK_RE.exec(line))) {
        const r = resolveByTitle(lm[1]);
        if (r) byTitle.set(lm[2], r);
      }
      PLACEHOLDER_RE.lastIndex = 0;
      const newLine = line.replace(PLACEHOLDER_RE, (old) => {
        // 优先本批映射（占位 ID 指代同批兄弟题）；本批没有该占位时按链接标题定位（跨批引用）
        let nw = map.get(old) || byTitle.get(old) || MANUAL.get(`${batch}:${old}`) || resolveGlobal(old);
        if (!nw) { problems.push(`${file}:${i + 1} 无法解析 ${old}（所在题 ${qid}，批次 ${batch}）`); return old; }
        if (!map.has(old) && byTitle.has(old)) {
          problems.push(`${file}:${i + 1} 跨批引用按标题定位：${old} → ${byTitle.get(old)}（所在题 ${qid}，批次 ${batch}）`);
        }
        // 校验目标存在
        if (!titleOf.has(nw)) { problems.push(`${file}:${i + 1} ${old} 解析到不存在的 ${nw}`); return old; }
        refsRewritten++;
        return nw;
      });
      replaceInLine.set(i, newLine);
    }
  }
  console.log(`${file}: 删孤儿锚点 ${orphanRemoved}，改写引用 ${refsRewritten}`);
  totalOrphan += orphanRemoved;
  totalRewritten += refsRewritten;
  if (!DRY_RUN && (toDelete.size || replaceInLine.size)) {
    const out = [];
    for (let i = 0; i < lines.length; i++) {
      if (toDelete.has(i)) continue;
      out.push(replaceInLine.has(i) ? replaceInLine.get(i) : lines[i]);
    }
    writeFileLines(fp, out, eol);
  }
}
console.log(`\n合计：孤儿锚点 ${totalOrphan}，引用改写 ${totalRewritten}`);
if (problems.length) {
  console.log('\n需人工核查/注意：');
  for (const p of problems) console.log(`  ${p}`);
}
