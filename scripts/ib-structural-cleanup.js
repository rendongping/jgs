#!/usr/bin/env node
/**
 * ib-structural-cleanup.js — 清理 by-domain 域文件中的三类结构垃圾：
 *
 *   a. 题目块内的「**补充说明**：」模板套话段（"在实际落地 … 时，建议结合 … 可维护、可扩展"
 *      万能话术，与题目无关）——整个字段删除。非模板内容的补充说明保留并列入报告。
 *   b. 嵌在题目块中间的游离标题「## 二、进阶题」「## 三、高级题」「## 三、架构级题」
 *      「## 面试准备建议」等——删除标题行；「## 面试准备建议」连同其下的建议列表
 *      （该标题的节正文，到下一个 --- 为止）一并删除。
 *   c. 紧随游离标题之后的孤儿字段文本（常见错误/口头回答版）——仅当前题块内已存在
 *      同名字段（确认是重复残留）时删除；否则保留并列入报告（删除标题后自动并入前题块）。
 *
 * 保守原则：宁可保留也不要误删正文。所有删除逐条列入报告供人工抽查。
 *
 * 用法：
 *   node scripts/ib-structural-cleanup.js --dry-run   # 只打印删除清单，不写文件
 *   node scripts/ib-structural-cleanup.js             # 执行清理
 */
const fs = require('fs');
const path = require('path');
const {
  DOMAIN_DIR, FIELD_RE, readFileLines, writeFileLines, fenceMask, listDomainFiles,
} = require('./ib-lib');

const DRY_RUN = process.argv.includes('--dry-run');

const STRAY_RE = /^## (?:[一二三四五六七八九十]+、\S*题|面试准备建议)\s*$/;
// 补充说明模板套话特征（标题/标签部分为插值，故用首尾特征匹配）
const BUCHONG_TEMPLATE_RE = /在实际落地[\s\S]*时，建议结合[\s\S]*的真实场景做验证。重点关注可观测性埋点、异常降级路径和性能基线回归；同时通过灰度发布、指标看板和复盘机制持续迭代，确保方案从“能跑”演进为“可维护、可扩展”。?/;

/** 行是否为块/字段边界（字段标记、题目标题、节标题、锚点、--- 分隔线）。 */
function isBoundary(line) {
  return FIELD_RE.test(line) || /^### FB-/.test(line) || /^## /.test(line)
    || /^<a id="/.test(line) || line.trim() === '---';
}

/**
 * 收集一个字段（从 marker 行开始）的内容范围 [start, end)。
 * end 为下一个边界行；末尾空行不含在范围内。
 */
function fieldRange(lines, mask, start) {
  let end = lines.length;
  for (let j = start + 1; j < lines.length; j++) {
    if (mask[j]) continue;
    if (isBoundary(lines[j])) { end = j; break; }
  }
  let e = end;
  while (e > start + 1 && lines[e - 1].trim() === '') e--;
  return { start, end: e };
}

function fieldText(lines, range) {
  return lines.slice(range.start + 1, range.end).join('\n').trim();
}

function main() {
  const files = listDomainFiles();
  const report = []; // { file, deletions: [{lines:[a,b), reason, preview}], kept: [...] }
  let totalBuchong = 0, totalHeadings = 0, totalAdvice = 0, totalOrphan = 0, totalKeptOrphan = 0, totalKeptBuchong = 0;

  for (const fname of files) {
    const { eol, lines } = readFileLines(path.join(DOMAIN_DIR, fname));
    const mask = fenceMask(lines);
    const deletions = []; // { a, b, reason, preview }
    const kept = [];

    // ---- a. 补充说明模板字段 ----
    for (let i = 0; i < lines.length; i++) {
      if (mask[i]) continue;
      const m = lines[i].match(FIELD_RE);
      if (!m || m[1].trim() !== '补充说明') continue;
      const range = fieldRange(lines, mask, i);
      const text = fieldText(lines, range);
      if (BUCHONG_TEMPLATE_RE.test(text.replace(/\s+/g, ''))) {
        deletions.push({ a: range.start, b: range.end, reason: '补充说明模板套话', preview: text.slice(0, 60) });
        totalBuchong++;
      } else {
        kept.push(`保留非模板补充说明 ${fname}:${i + 1} — ${text.slice(0, 60)}`);
        totalKeptBuchong++;
      }
    }

    // ---- b/c. 游离标题 + 孤儿字段 ----
    for (let i = 0; i < lines.length; i++) {
      if (mask[i] || !STRAY_RE.test(lines[i])) continue;
      const isAdvice = /^## 面试准备建议/.test(lines[i]);
      deletions.push({ a: i, b: i + 1, reason: `游离标题「${lines[i]}」`, preview: lines[i] });
      totalHeadings++;

      // 面试准备建议：删除节正文（建议列表）到下一个边界（通常是 ---）为止
      let bodyEnd = i + 1;
      if (isAdvice) {
        for (let j = i + 1; j < lines.length; j++) {
          if (mask[j]) continue;
          if (isBoundary(lines[j])) break;
          bodyEnd = j + 1;
        }
        if (bodyEnd > i + 1) {
          deletions.push({ a: i + 1, b: bodyEnd, reason: '面试准备建议节正文（随标题删除）', preview: lines.slice(i + 1, Math.min(bodyEnd, i + 3)).join(' / ').slice(0, 60) });
          totalAdvice++;
        }
      }

      // 孤儿字段：标题（及节正文）之后到下一个 <a id=/### FB-/## 之间的字段
      let prevQStart = -1;
      for (let j = i - 1; j >= 0; j--) {
        if (!mask[j] && /^### (FB-\S+?)[：:]/.test(lines[j])) { prevQStart = j; break; }
      }
      const prevQId = prevQStart >= 0 ? lines[prevQStart].match(/^### (FB-\S+?)[：:]/)[1] : null;
      const prevFields = new Set();
      if (prevQStart >= 0) {
        for (let j = prevQStart + 1; j < i; j++) {
          if (mask[j]) continue;
          const fm = lines[j].match(FIELD_RE);
          if (fm) prevFields.add(fm[1].trim());
        }
      }
      for (let j = bodyEnd; j < lines.length; j++) {
        if (mask[j]) continue;
        if (/^### FB-/.test(lines[j]) || /^## /.test(lines[j]) || /^<a id="/.test(lines[j])) break;
        const fm = lines[j].match(FIELD_RE);
        if (!fm) continue;
        const name = fm[1].trim();
        const range = fieldRange(lines, mask, j);
        if (prevFields.has(name)) {
          deletions.push({ a: range.start, b: range.end, reason: `孤儿字段「${name}」（前题 ${prevQId} 块内已有同名字段，重复残留）`, preview: fieldText(lines, range).slice(0, 60) });
          totalOrphan++;
        } else {
          kept.push(`保留孤儿字段「${name}」${fname}:${j + 1}（前题 ${prevQId} 块内无此字段，删除标题后并入前题块）`);
          totalKeptOrphan++;
        }
        j = range.end - 1;
      }
    }

    if (!deletions.length && !kept.length) continue;

    // ---- 应用删除（按行号倒序 splice），接缝处折叠多余空行（代码围栏外） ----
    let out = lines.slice();
    const sorted = deletions.slice().sort((x, y) => y.a - x.a);
    for (const d of sorted) {
      out.splice(d.a, d.b - d.a);
      // 折叠接缝处连续空行（保留一个）
      let k = d.a;
      while (k < out.length && k > 0 && out[k].trim() === '' && out[k - 1].trim() === '') {
        out.splice(k, 1);
      }
    }

    report.push({ fname, deletions, kept, before: lines.length, after: out.length });
    if (!DRY_RUN && out.length !== lines.length) {
      writeFileLines(path.join(DOMAIN_DIR, fname), out, eol);
    }
  }

  // ---- 输出报告 ----
  for (const r of report) {
    console.log(`\n=== ${r.fname}（${r.before} → ${r.after} 行，删除 ${r.deletions.length} 段）===`);
    for (const d of r.deletions.slice().sort((x, y) => x.a - y.a)) {
      console.log(`  删 L${d.a + 1}-${d.b} [${d.reason}] ${d.preview}`);
    }
    for (const k of r.kept) console.log(`  留 ${k}`);
  }
  console.log(`\n${DRY_RUN ? '[dry-run] ' : ''}清理汇总：`);
  console.log(`  补充说明模板字段删除：${totalBuchong}（非模板保留：${totalKeptBuchong}）`);
  console.log(`  游离标题删除：${totalHeadings}（其中面试准备建议节正文 ${totalAdvice} 段）`);
  console.log(`  孤儿字段删除（确认重复）：${totalOrphan}；保留（非重复，并入前题块）：${totalKeptOrphan}`);

  // ---- 清理后扫描：仍落在题目块之外的字段标记（仅报告，不删除） ----
  console.log(`\n${DRY_RUN ? '[dry-run] ' : ''}块外字段扫描（仅供参考，未处理）：`);
  const { parseQuestionsInLines } = require('./ib-lib');
  let outside = 0;
  for (const fname of files) {
    const { lines } = readFileLines(path.join(DOMAIN_DIR, fname));
    // dry-run 时基于内存中的清理结果扫描，正式运行时文件已写回，直接重读即可
    const rec = report.find((r) => r.fname === fname);
    const scanLines = DRY_RUN && rec ? applyDeletions(lines, rec.deletions) : lines;
    const mask = fenceMask(scanLines);
    const qs = parseQuestionsInLines(scanLines, mask);
    const inBlock = new Array(scanLines.length).fill(false);
    for (const q of qs) for (let j = q.start; j < q.end; j++) inBlock[j] = true;
    for (let i = 0; i < scanLines.length; i++) {
      if (mask[i] || inBlock[i]) continue;
      const m = scanLines[i].match(FIELD_RE);
      if (m) { outside++; console.log(`  ${fname}:${i + 1} 块外字段「${m[1].trim()}」`); }
    }
  }
  if (!outside) console.log('  无');
}

function applyDeletions(lines, deletions) {
  const out = lines.slice();
  for (const d of deletions.slice().sort((x, y) => y.a - x.a)) {
    out.splice(d.a, d.b - d.a);
    let k = d.a;
    while (k < out.length && k > 0 && out[k].trim() === '' && out[k - 1].trim() === '') out.splice(k, 1);
  }
  return out;
}

main();
