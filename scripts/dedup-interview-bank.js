#!/usr/bin/env node
/**
 * 扫描 interview-bank/by-domain/*.md，按"去掉 ID 前缀后的标题"分组找出重复题。
 *
 * 用法：
 *   node scripts/dedup-interview-bank.js           # 只扫描并打印重复组（dry-run）
 *   node scripts/dedup-interview-bank.js --apply   # 删除重复题段落（保留内容更完整的一题）
 *
 * 保留策略：参考答案更长者优先；并列时字段更全者优先；再并列保留先出现的一题。
 * 不做重新编号，序号允许留空洞。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const dirArg = process.argv.find((a) => a.startsWith('--dir='));
const DOMAIN_DIR = dirArg ? path.resolve(ROOT, dirArg.slice(6)) : path.join(ROOT, 'interview-bank', 'by-domain');
const APPLY = process.argv.includes('--apply');

const QUESTION_RE = /^### (FB-\d{2}-[A-Z]{2}-[BAPR]-\d{3})[：:](.*?)\s*$/;
const SECTION_NAMES = ['题目描述', '参考答案', '评分维度', '常见错误', '延伸追问', '相关题目', '参考资源', '口头回答版', '补充说明'];
const SECTION_RE = new RegExp(`\\n\\*\\*(?:${SECTION_NAMES.join('|')})\\*\\*[：:]`);

function extractSection(block, name) {
  const marker = `**${name}**`;
  const idx = block.indexOf(marker);
  if (idx === -1) return '';
  const rest = block.slice(idx + marker.length).replace(/^[：:]/, '');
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

function splitLines(text) {
  // 统一去掉 \r，写回时按原文件的行尾风格拼接
  return text.replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
}

function detectEol(text) {
  return text.includes('\r\n') ? '\r\n' : '\n';
}

function parseFile(file) {
  const lines = splitLines(fs.readFileSync(file, 'utf8'));
  // 预计算围栏代码块范围，避免代码里的 ``` 内 ### / ## 行被当成标题
  const inFence = new Array(lines.length).fill(false);
  let fence = false;
  for (let i = 0; i < lines.length; i++) {
    if (/^\s*```/.test(lines[i])) fence = !fence;
    else inFence[i] = fence;
  }
  const isHeading = (i) =>
    !inFence[i] && (/^### FB-/.test(lines[i]) || /^## /.test(lines[i]));
  const questions = [];
  for (let i = 0; i < lines.length; i++) {
    const m = inFence[i] ? null : lines[i].match(QUESTION_RE);
    if (!m) continue;
    // 段落结束：下一个题目/小节标题或文件结尾（答案内部的 ### 子标题不算）
    let end = lines.length;
    for (let j = i + 1; j < lines.length; j++) {
      if (isHeading(j)) { end = j; break; }
    }
    const block = lines.slice(i, end).join('\n');
    const answer = extractSection(block, '参考答案');
    const description = extractSection(block, '题目描述');
    const sections = ['题目描述', '参考答案', '评分维度', '常见错误', '延伸追问', '相关题目', '参考资源'];
    const fieldCount = sections.filter((s) => block.includes(`**${s}**`)).length;
    questions.push({
      id: m[1],
      title: m[2].trim().replace(/\s+/g, ' '),
      file: path.basename(file),
      filePath: file,
      startLine: i, // 0-based inclusive
      endLine: end, // 0-based exclusive
      refLen: answer.length,
      description,
      fieldCount,
      blockLen: block.length,
    });
  }
  return { lines, questions };
}

function main() {
  const files = fs.readdirSync(DOMAIN_DIR).filter((f) => f.endsWith('.md')).sort();
  const all = [];
  const fileCache = new Map();
  for (const f of files) {
    const fp = path.join(DOMAIN_DIR, f);
    const parsed = parseFile(fp);
    fileCache.set(fp, { lines: parsed.lines, eol: detectEol(fs.readFileSync(fp, 'utf8')) });
    all.push(...parsed.questions);
  }
  console.log(`总题数（扫描）: ${all.length}`);

  const groups = new Map();
  for (const q of all) {
    if (!groups.has(q.title)) groups.set(q.title, []);
    groups.get(q.title).push(q);
  }
  const dupGroups = [...groups.entries()].filter(([, qs]) => qs.length > 1);
  console.log(`重复标题组数: ${dupGroups.length}`);
  console.log(`涉及题目数: ${dupGroups.reduce((n, [, qs]) => n + qs.length, 0)}\n`);

  // 同标题但题目描述差异大的，视为"标题撞车"的不同题，不删除
  const SIM_THRESHOLD = 0.5;

  // ---- 人工核对后的最终决策（逐组审查过题目描述/代码内容）----
  // 标题相同但实为不同题（代码片段不同或不同框架），整组保留：
  const SKIP_TITLES = new Set([
    '下面代码的输出是什么？', // 5 题代码各不相同
    '下面 Jest 测试的输出和结果是什么？', // 两个不同的 Jest 测试
    '下面代码点击按钮后 count 的值是多少？为什么？', // 一为 Flutter 一为 React
  ]);
  // 描述相似度低于阈值、但人工确认为同一题，强制删除的 ID：
  const FORCE_DEL = new Set([
    'FB-01-CP-B-001', // 与 FB-01-CA-B-001 同题（== vs ===）
    'FB-02-PE-P-001', // 与 FB-02-PE-R-001 同题（TS 编译性能）
    'FB-06-CO-A-009', // 与 FB-03-CO-B-003 同题（重排/重绘/合成），内容残缺
    'FB-13-CO-P-008', // 与 FB-13-CO-P-015 同题（评估测试套件有效性）
    'FB-17-SD-P-052', // 与 FB-17-SD-R-026 同题（跨端组件库）
    'FB-17-CO-A-044', // 与 FB-47-FS-P-011 同题（Flutter 热重载/热重启）
    'FB-20-EN-P-058', // 与 FB-20-EN-P-053 同题；难度字段非法（🟠 高级）且缺字段
    'FB-20-SD-R-058', // 与 FB-20-SD-R-067 同题（全球多地域 Git 工作流）
    'FB-20-SD-R-068', // 与 FB-20-SD-R-060 同题（多产品线统一代码仓治理）
    'FB-20-SS-R-061', // 与 FB-20-SS-R-067 同题（推动迁移 Git 工作流）
    'FB-20-EN-R-062', // 与 FB-20-EN-R-066 同题（GitOps 与 Git 工作流）
    'FB-22-CP-B-002', // 与 FB-22-CO-B-008 同题（灰度发布 vs A/B 测试），46 字注水
    'FB-23-SD-R-032', // 与 FB-23-SD-R-031 同题；R-031 答案更完整（1199字/6字段 vs 596字/4字段）
    'FB-23-SC-R-031', // 与 FB-23-SC-R-030 同题；R-030 答案更完整（918字/6字段 vs 567字/4字段）
    'FB-28-CO-A-018', // 与 FB-28-CO-A-011 同题（契约测试），128 字注水版
    'FB-36-SD-R-006', // 与 FB-32-CD-A-001 同题（实时数据看板）
  ]);

  const deletions = [];
  const skipped = [];
  let gIdx = 0;
  for (const [title, qs] of dupGroups) {
    gIdx++;
    // 完整性排序：refLen desc -> fieldCount desc -> blockLen desc
    const sorted = [...qs].sort(
      (a, b) => b.refLen - a.refLen || b.fieldCount - a.fieldCount || b.blockLen - a.blockLen
    );
    if (SKIP_TITLES.has(title)) {
      console.log(`#${gIdx} 「${title}」—— 人工判定：同标题不同内容，全部保留`);
      for (const q of sorted) console.log(`  [KEEP] ${q.id} (${q.file}:${q.startLine + 1})`);
      console.log('');
      continue;
    }
    // 若有 FORCE_DEL，保留题 = 非 FORCE_DEL 中排序最前者
    const forced = sorted.filter((q) => FORCE_DEL.has(q.id));
    const candidates = sorted.filter((q) => !FORCE_DEL.has(q.id));
    const kept = candidates.length ? [candidates[0]] : [sorted[0]];
    const dels = [];
    for (const q of (candidates.length ? candidates.slice(1) : [])) {
      const sim = Math.max(...kept.map((k) => diceSimilarity(k.description, q.description)));
      if (sim >= SIM_THRESHOLD) {
        dels.push({ q, sim });
      } else {
        kept.push(q);
        skipped.push({ title, keep: kept[0], other: q, sim });
      }
    }
    for (const q of forced) {
      dels.push({ q, sim: diceSimilarity(kept[0].description, q.description), forced: true });
    }
    console.log(`#${gIdx} 「${title.length > 60 ? title.slice(0, 60) + '…' : title}」`);
    for (const k of kept) {
      console.log(
        `  [KEEP] ${k.id} (${k.file}:${k.startLine + 1}) 答案=${k.refLen}字 字段=${k.fieldCount}/7 段落=${k.blockLen}字`
      );
    }
    for (const { q, sim, forced: fd } of dels) {
      console.log(
        `  [DEL ] ${q.id} (${q.file}:${q.startLine + 1}) 答案=${q.refLen}字 字段=${q.fieldCount}/7 段落=${q.blockLen}字 描述相似度=${sim.toFixed(2)}${fd ? ' [人工确认]' : ''}`
      );
      deletions.push(q);
    }
    console.log('');
  }

  if (skipped.length) {
    console.log('--- 同标题但内容不同，全部保留（需人工判断是否改标题） ---');
    for (const s of skipped) {
      console.log(`  ${s.keep.id} vs ${s.other.id} 「${s.title.slice(0, 40)}」 相似度=${s.sim.toFixed(2)}`);
    }
    console.log('');
  }

  console.log(`将删除 ${deletions.length} 题，保留后总题数 = ${all.length - deletions.length}`);

  if (!APPLY) {
    console.log('\n(dry-run，未修改任何文件。确认后加 --apply 执行删除)');
    return;
  }

  // 按文件分组，从后往前删除
  const byFile = new Map();
  for (const d of deletions) {
    if (!byFile.has(d.filePath)) byFile.set(d.filePath, []);
    byFile.get(d.filePath).push(d);
  }
  for (const [fp, ds] of byFile) {
    const raw = fs.readFileSync(fp, 'utf8');
    const eol = detectEol(raw);
    const lines = splitLines(raw);
    ds.sort((a, b) => b.startLine - a.startLine);
    for (const d of ds) {
      let start = d.startLine;
      let end = d.endLine;
      // 只连带删除块后紧跟的 --- 分隔线（及其后空行），不前溯，保证多个删除区间互不重叠
      let k = end;
      while (k < lines.length && lines[k].trim() === '') k++;
      if (k < lines.length && lines[k].trim() === '---') {
        end = k + 1;
        while (end < lines.length && lines[end].trim() === '') end++;
      }
      // 安全校验：删除区间内只允许出现本题一个标题，防止误删相邻题
      const swallowed = [];
      let fence = false;
      for (let x = 0; x < end; x++) {
        if (/^\s*```/.test(lines[x])) fence = !fence;
        if (x < start || fence) continue;
        const m = lines[x] && lines[x].match(QUESTION_RE);
        if (m) swallowed.push(m[1]);
      }
      if (swallowed.length !== 1 || swallowed[0] !== d.id) {
        console.error(
          `!! 中止：删除 ${d.id} 的区间 [${start},${end}) 包含标题 [${swallowed.join(', ')}]，与预期不符，未写回任何文件`
        );
        process.exit(1);
      }
      lines.splice(start, end - start);
    }
    fs.writeFileSync(fp, lines.join(eol));
    console.log(`已更新 ${path.basename(fp)}（删除 ${ds.length} 题）`);
  }

  // 重新统计
  let total = 0;
  for (const f of files) {
    const content = fs.readFileSync(path.join(DOMAIN_DIR, f), 'utf8');
    total += (content.match(/^### FB-/gm) || []).length;
  }
  console.log(`\n删除后实际总题数: ${total}`);
}

main();
