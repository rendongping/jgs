#!/usr/bin/env node
/**
 * ib-add-anchors.js — 为 by-domain 下每道 `### FB-...` 题目在标题行正上方插入
 * `<a id="FB-XX-XX-X-XXX"></a>` 锚点，使视图文件中的 `../by-domain/{file}#{QID}` 链接可命中
 *（GitHub/VitePress 自动锚点会带上中文标题全文，无法直接用 QID 命中）。
 *
 * 用法：
 *   node scripts/ib-add-anchors.js            # 处理全部 by-domain 文件
 *   node scripts/ib-add-anchors.js --dry-run  # 只打印将插入的数量，不写文件
 *
 * 幂等：标题行上一行已是同 ID 锚点的跳过；文件中已存在该 ID 锚点的也跳过。
 */
const path = require('path');
const {
  DOMAIN_DIR, QUESTION_RE, ANCHOR_RE,
  readFileLines, writeFileLines, fenceMask, listDomainFiles,
} = require('./ib-lib');

const DRY_RUN = process.argv.includes('--dry-run');

function main() {
  let totalInserted = 0;
  let totalSkipped = 0;
  let filesChanged = 0;
  for (const file of listDomainFiles()) {
    const fp = path.join(DOMAIN_DIR, file);
    const { eol, lines } = readFileLines(fp);
    const mask = fenceMask(lines);
    const existingAnchors = new Set();
    for (const line of lines) {
      const m = line.match(ANCHOR_RE);
      if (m) existingAnchors.add(m[1]);
    }
    let inserted = 0;
    let skipped = 0;
    for (let i = 0; i < lines.length; i++) {
      if (mask[i]) continue;
      const m = lines[i].match(QUESTION_RE);
      if (!m) continue;
      const id = m[1];
      const anchor = `<a id="${id}"></a>`;
      if (i > 0 && lines[i - 1] === anchor) { skipped++; continue; }
      if (existingAnchors.has(id)) { skipped++; continue; } // 锚点存在于别处，避免重复 id
      lines.splice(i, 0, anchor);
      mask.splice(i, 0, false);
      existingAnchors.add(id);
      i++;
      inserted++;
    }
    if (inserted > 0) {
      filesChanged++;
      if (!DRY_RUN) writeFileLines(fp, lines, eol);
    }
    totalInserted += inserted;
    totalSkipped += skipped;
    if (inserted > 0) console.log(`${file}: +${inserted} 锚点（跳过 ${skipped}）`);
  }
  console.log(`\n合计：${DRY_RUN ? '[dry-run] 将插入' : '插入'} ${totalInserted} 个锚点，跳过 ${totalSkipped} 个，涉及 ${filesChanged} 个文件`);
}

main();
