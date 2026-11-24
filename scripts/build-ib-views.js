#!/usr/bin/env node
/**
 * build-ib-views.js — 从 by-domain 主库重建视图体系（by-domain 是单一事实来源）。
 *
 * 1. by-level/ 真筛选（原为伪视图：四个文件内容几乎相同、各列全部题目）：
 *      junior.md    = 仅 B（基础，初级 0-3 年）
 *      senior.md    = 仅 A（进阶，高级 3-5 年）
 *      expert.md    = 仅 P（深入，专家 5-8 年）
 *      architect.md = 仅 R（架构，架构师 8 年+）
 *    （难度代码↔岗位层级映射以 SCHEMA.md 为准。）
 *    按域分组列出 题目链接+标题，头部写清筛选逻辑和题数。
 *
 * 2. by-type/ 重建：13 个题型视图（CO/CA/CD/SC/SD/FS/PE/SE/EN/SS/CP/RI/IN），
 *    含补建的 12-resume-interview.md（RI）与 13-industry.md（IN）。
 *
 * 链接格式 `../by-domain/{file}#{QID}`，依赖题目上方的 `<a id="{QID}">` 锚点
 *（由 scripts/ib-add-anchors.js 维护，新增题目后需重跑一次，幂等）。
 *
 * 同时把 index.json 的 views.byType.files 同步为实际视图清单。
 *
 * 用法：
 *   node scripts/build-ib-views.js            # 重建 by-level/ 与 by-type/
 *   node scripts/build-ib-views.js --dry-run  # 只打印各视图题数，不写文件
 */
const fs = require('fs');
const path = require('path');
const {
  IB_DIR, INDEX_FILE, LEVEL_NAMES, LEVEL_ROLES, LEVEL_YEARS, LEVEL_ANCHORS, TYPE_NAMES,
  scanAllQuestions,
} = require('./ib-lib');

const DRY_RUN = process.argv.includes('--dry-run');
const EOL = '\r\n'; // 与仓库现有文件保持一致

const LEVEL_VIEWS = [
  { file: 'junior.md', name: 'Junior（初级）', level: 'B' },
  { file: 'senior.md', name: 'Senior（高级）', level: 'A' },
  { file: 'expert.md', name: 'Expert（专家）', level: 'P' },
  { file: 'architect.md', name: 'Architect（架构师）', level: 'R' },
];

const TYPE_VIEWS = [
  { file: '01-concept.md', type: 'CO' },
  { file: '02-code-analysis.md', type: 'CA' },
  { file: '03-coding.md', type: 'CD' },
  { file: '04-scenario.md', type: 'SC' },
  { file: '05-system-design.md', type: 'SD' },
  { file: '06-framework-source.md', type: 'FS' },
  { file: '07-performance.md', type: 'PE' },
  { file: '08-security.md', type: 'SE' },
  { file: '09-engineering.md', type: 'EN' },
  { file: '10-soft-skill.md', type: 'SS' },
  { file: '11-comprehensive.md', type: 'CP' },
  { file: '12-resume-interview.md', type: 'RI' },
  { file: '13-industry.md', type: 'IN' },
];

const AUTO_NOTE = '> 本文件由 `scripts/build-ib-views.js` 从 by-domain/ 主库自动生成，请勿手工编辑。';
const ANCHOR_NOTE = '> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。';

function link(q) {
  return `- [${q.id} ${q.title}](../by-domain/${q.file}#${q.id})`;
}

function byId(a, b) {
  return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
}

/** 按域分组渲染链接列表，返回行数组。headingLevel 如 '##'。 */
function renderByDomain(questions, headingLevel) {
  const groups = new Map();
  for (const q of questions) {
    if (!groups.has(q.domain)) groups.set(q.domain, { name: q.domainName, qs: [] });
    groups.get(q.domain).qs.push(q);
  }
  const lines = [];
  for (const g of [...groups.values()].sort((a, b) => a.qs[0].domain.localeCompare(b.qs[0].domain))) {
    g.qs.sort(byId);
    lines.push('', `${headingLevel} ${g.name}（${g.qs.length} 道）`, '');
    for (const q of g.qs) lines.push(link(q));
  }
  return lines;
}

function levelSummary(qs) {
  const c = { B: 0, A: 0, P: 0, R: 0 };
  for (const q of qs) if (c[q.level] !== undefined) c[q.level]++;
  return `基础 ${c.B} / 进阶 ${c.A} / 深入 ${c.P} / 架构 ${c.R}`;
}

function buildLevelView(view, questions) {
  const mine = questions.filter((q) => q.level === view.level);
  const lv = view.level;
  return [
    `# 按岗位层级：${view.name}`,
    '',
    `> **筛选逻辑**：仅收录难度代码为 **${lv}（${LEVEL_NAMES[lv]}）** 的题目，对应 **${LEVEL_ROLES[lv]}** 岗位（${LEVEL_YEARS[lv]}）。`,
    `> 共收录 **${mine.length}** 道题，按面试知识域分组。`,
    '> 其他难度请见：junior=基础(B) / senior=进阶(A) / expert=深入(P) / architect=架构(R)。',
    AUTO_NOTE,
    ANCHOR_NOTE,
    ...renderByDomain(mine, '##'),
    '',
  ].join(EOL);
}

function buildTypeView(view, questions) {
  const mine = questions.filter((q) => q.type === view.type);
  const lines = [
    `# 按题型：${TYPE_NAMES[view.type]}`,
    '',
    `> **筛选逻辑**：仅收录题型代码为 **${view.type}（${TYPE_NAMES[view.type]}）** 的题目。`,
    `> 共收录 **${mine.length}** 道题（${levelSummary(mine)}），按难度分节、节内按面试知识域分组。`,
    AUTO_NOTE,
    ANCHOR_NOTE,
  ];
  for (const lv of ['B', 'A', 'P', 'R']) {
    const group = mine.filter((q) => q.level === lv);
    if (group.length === 0) continue;
    lines.push('', `## ${LEVEL_NAMES[lv]}题（${group.length} 道）{#${LEVEL_ANCHORS[lv]}}`);
    lines.push(...renderByDomain(group, '###'));
  }
  lines.push('');
  return lines.join(EOL);
}

function main() {
  const questions = scanAllQuestions();
  console.log(`by-domain 主库共解析 ${questions.length} 道题`);

  const written = [];
  // by-level
  for (const view of LEVEL_VIEWS) {
    const content = buildLevelView(view, questions);
    const n = questions.filter((q) => q.level === view.level).length;
    console.log(`by-level/${view.file}: ${n} 题（仅 ${view.level}=${LEVEL_NAMES[view.level]}）`);
    written.push({ rel: `by-level/${view.file}`, content });
  }
  // by-type
  for (const view of TYPE_VIEWS) {
    const content = buildTypeView(view, questions);
    const n = questions.filter((q) => q.type === view.type).length;
    console.log(`by-type/${view.file}: ${n} 题（${view.type} ${TYPE_NAMES[view.type]}）`);
    written.push({ rel: `by-type/${view.file}`, content });
  }

  // 校验：各视图题数合计 = 主库题数
  const levelTotal = LEVEL_VIEWS.reduce((a, v) => a + questions.filter((q) => q.level === v.level).length, 0);
  const typeTotal = TYPE_VIEWS.reduce((a, v) => a + questions.filter((q) => q.type === v.type).length, 0);
  console.log(`\n校验：by-level 合计 ${levelTotal}，by-type 合计 ${typeTotal}，主库 ${questions.length}`);
  if (levelTotal !== questions.length || typeTotal !== questions.length) {
    console.error('✗ 视图题数合计与主库不一致，存在未识别难度/题型代码，终止');
    process.exitCode = 1;
    return;
  }

  if (!DRY_RUN) {
    for (const w of written) fs.writeFileSync(path.join(IB_DIR, w.rel), w.content);
    // 同步 index.json 的视图清单
    const index = JSON.parse(fs.readFileSync(INDEX_FILE, 'utf8'));
    index.views.byType.files = TYPE_VIEWS.map((v) => v.file);
    index.views.byLevel.files = LEVEL_VIEWS.map((v) => v.file);
    fs.writeFileSync(INDEX_FILE, JSON.stringify(index, null, 2) + '\n');
    console.log(`\n已写回 ${written.length} 个视图文件，并同步 index.json 视图清单`);
  } else {
    console.log('\n[dry-run] 未写文件');
  }
}

main();
