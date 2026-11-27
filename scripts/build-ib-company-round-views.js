#!/usr/bin/env node
/**
 * build-ib-company-round-views.js — 从 by-domain 主库策展生成 by-company/ 与 by-round/ 视图。
 *
 * 与 build-ib-views.js（by-type/by-level 全量筛选）不同，本脚本是"策展"：
 * 每个视图从主库 4652 题中按「领域 + 题型 + 难度配比」规则挑选 60-100 道最匹配的题目，
 * 同条件下优先「高频」题，并在各领域间轮换（round-robin）以保证覆盖面。
 *
 * 视图规划以 interview-bank/README.md 与 index.json 为准：
 *   by-company/（7 个，按公司类型/面试风格聚合）
 *     big-tech.md         互联网大厂：内含字节/阿里/腾讯/美团/百度/滴滴/京东 7 家公司
 *                         的风格说明（基于公开面经的公认特点），题目按难度分组、难度内按公司分组
 *     foreign-company.md  外企：算法白板 + 系统设计 + 行为面试 + 英文沟通
 *     startup.md          创业公司：全栈广度、快速交付、一人多岗
 *     bank-ops.md         银行/国企/运营商：稳定、合规、安全、技术栈保守
 *     ecommerce.md        电商：高并发大促、性能稳定性、活动搭建、监控应急
 *     fintech.md          金融科技：安全合规、数据精度、行情可视化与实时推送
 *     gaming.md           游戏：图形渲染、动画帧率、实时同步、音视频
 *   by-round/（6 个，按面试轮次聚合）
 *     01-screening.md     简历筛选/笔试：B 级高频 CO/CA/CD，题量大单题浅
 *     02-technical-1.md   一面（基础）：B 级 CO/CA/CD 为主
 *     03-technical-2.md   二面（项目与原理）：A 级 + FS/SC/PE/EN
 *     04-system-design.md 三面（架构设计）：P/R 级 SD/SC
 *     05-manager.md       经理/交叉面：P/R 级 CP/SC/SS + 业务/管理域
 *     06-hr.md            HR 面：SS/RI/IN（行为面试、简历深挖、行业认知）
 *
 * 链接格式 `../by-domain/{file}#{QID}`，依赖题目上方的 `<a id="{QID}">` 锚点
 *（由 scripts/ib-add-anchors.js 维护，新增题目后需重跑一次，幂等）。
 *
 * 构建后自动执行链接校验：提取视图中的每个链接，验证目标文件存在、QID 在主库中存在、
 * 且目标文件中确有对应 `<a id>` 锚点。也可独立运行 `--verify-only`。
 *
 * 同时更新 index.json 的 views.byCompany / views.byRound 的 files 与 counts，
 * 以及 README.md「七、统计概览」中的视图统计行。
 *
 * 用法：
 *   node scripts/build-ib-company-round-views.js              # 重建 by-company/ 与 by-round/ 并校验
 *   node scripts/build-ib-company-round-views.js --dry-run    # 只打印各视图题数，不写文件
 *   node scripts/build-ib-company-round-views.js --verify-only # 只校验现有视图链接
 */
const fs = require('fs');
const path = require('path');
const {
  IB_DIR, DOMAIN_DIR, INDEX_FILE, README_FILE,
  LEVEL_NAMES, LEVEL_ANCHORS, TYPE_NAMES,
  readFileLines, writeFileLines, scanAllQuestions, ANCHOR_RE,
} = require('./ib-lib');

const DRY_RUN = process.argv.includes('--dry-run');
const VERIFY_ONLY = process.argv.includes('--verify-only');
const EOL = '\r\n'; // 与仓库现有文件保持一致

const COMPANY_DIR = path.join(IB_DIR, 'by-company');
const ROUND_DIR = path.join(IB_DIR, 'by-round');

const FREQ_RANK = { 高频: 0, 中频: 1, 低频: 2 };
const LEVEL_ORDER = ['B', 'A', 'P', 'R'];

// ---------------------------------------------------------------------------
// 题目索引（QID → 标题/难度/域/题型/频率/文件）
// ---------------------------------------------------------------------------

function buildIndex() {
  const questions = scanAllQuestions();
  const fileLines = new Map();
  const anchorIds = new Map(); // file -> Set<QID>
  for (const q of questions) {
    if (!fileLines.has(q.file)) {
      const { lines } = readFileLines(path.join(DOMAIN_DIR, q.file));
      fileLines.set(q.file, lines);
      const anchors = new Set();
      for (const line of lines) {
        const m = line.match(ANCHOR_RE);
        if (m) anchors.add(m[1]);
      }
      anchorIds.set(q.file, anchors);
    }
    const lines = fileLines.get(q.file);
    const block = lines.slice(q.start, q.end).join('\n');
    const fm = block.match(/\*\*出现频率\*\*[：:]\s*([^\s*]+)/);
    q.frequency = fm ? fm[1].trim() : null;
    q.freqRank = FREQ_RANK[q.frequency] !== undefined ? FREQ_RANK[q.frequency] : 3;
  }
  const byId = new Map(questions.map((q) => [q.id, q]));
  return { questions, byId, anchorIds, domainFiles: new Set(fileLines.keys()) };
}

// ---------------------------------------------------------------------------
// 策展选择
// ---------------------------------------------------------------------------

function matches(q, spec) {
  return spec.domains.includes(q.domain) && (!spec.types || spec.types.includes(q.type));
}

/** 在候选中按域轮换挑选（域内按 频率→ID 排序），最多 quota 道，跳过 used。 */
function roundRobinPick(cands, quota, used) {
  const groups = new Map();
  for (const q of cands) {
    if (used.has(q.id)) continue;
    if (!groups.has(q.domain)) groups.set(q.domain, []);
    groups.get(q.domain).push(q);
  }
  for (const arr of groups.values()) {
    arr.sort((a, b) => (a.freqRank - b.freqRank) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  }
  const doms = [...groups.keys()].sort();
  const picked = [];
  let progress = true;
  while (picked.length < quota && progress) {
    progress = false;
    for (const d of doms) {
      const arr = groups.get(d);
      while (arr.length && used.has(arr[0].id)) arr.shift();
      if (arr.length) {
        const q = arr.shift();
        used.add(q.id);
        picked.push(q);
        progress = true;
        if (picked.length >= quota) break;
      }
    }
  }
  return picked;
}

/**
 * 按 spec 策展：levelQuotas = { B: n, A: n, ... } 为各难度软配额，
 * 未填满的缺口最后从剩余候选（不限难度，按 levelOrder 优先）补足到 total。
 */
function curate(questions, spec, used) {
  const total = spec.total;
  const picked = [];
  const levelOrder = spec.levelOrder || LEVEL_ORDER;
  for (const lvl of levelOrder) {
    const cap = spec.levelQuotas[lvl] || 0;
    if (!cap) continue;
    const cands = questions.filter((q) => matches(q, spec) && q.level === lvl);
    const got = roundRobinPick(cands, cap, used);
    picked.push(...got);
  }
  if (picked.length < total) {
    const rest = questions
      .filter((q) => matches(q, spec) && !used.has(q.id))
      .sort((a, b) => {
        const li = levelOrder.indexOf(a.level) - levelOrder.indexOf(b.level);
        if (li) return li;
        return (a.freqRank - b.freqRank) || (a.id < b.id ? -1 : 1);
      });
    for (const q of rest) {
      if (picked.length >= total) break;
      if (used.has(q.id)) continue;
      used.add(q.id);
      picked.push(q);
    }
  }
  return picked;
}

// ---------------------------------------------------------------------------
// 渲染
// ---------------------------------------------------------------------------

function link(q) {
  return `- [${q.id} ${q.title}](../by-domain/${q.file}#${q.id})`;
}

function levelSummary(qs) {
  const c = { B: 0, A: 0, P: 0, R: 0 };
  for (const q of qs) if (c[q.level] !== undefined) c[q.level]++;
  return `基础 ${c.B} / 进阶 ${c.A} / 深入 ${c.P} / 架构 ${c.R}`;
}

const AUTO_NOTE = '> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。';
const ANCHOR_NOTE = '> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。';

function describeSpec(spec) {
  const domNames = spec.domains.map((d) => spec.domainNameOf[d] || d).join('、');
  const typeNames = spec.types ? spec.types.map((t) => `${t}（${TYPE_NAMES[t]}）`).join('、') : '不限';
  return `领域 = ${domNames}；题型 = ${typeNames}；难度配比 ≈ 基础 ${spec.levelQuotas.B || 0} / 进阶 ${spec.levelQuotas.A || 0} / 深入 ${spec.levelQuotas.P || 0} / 架构 ${spec.levelQuotas.R || 0}；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。`;
}

/** 平铺视图渲染：按难度分节，节内按域分组。 */
function renderFlatView(title, headerLines, picked) {
  const lines = [`# ${title}`, '', ...headerLines, ''];
  for (const lvl of LEVEL_ORDER) {
    const qs = picked.filter((q) => q.level === lvl);
    if (!qs.length) continue;
    lines.push('', `## ${LEVEL_NAMES[lvl]}题（${qs.length} 道）{#${LEVEL_ANCHORS[lvl]}}`, '');
    const groups = new Map();
    for (const q of qs) {
      if (!groups.has(q.domain)) groups.set(q.domain, { name: q.domainName, qs: [] });
      groups.get(q.domain).qs.push(q);
    }
    for (const g of [...groups.values()].sort((a, b) => a.qs[0].domain.localeCompare(b.qs[0].domain))) {
      g.qs.sort((a, b) => (a.id < b.id ? -1 : 1));
      lines.push(`### ${g.name}（${g.qs.length} 道）`, '');
      for (const q of g.qs) lines.push(link(q));
      lines.push('');
    }
  }
  return lines;
}

// ---------------------------------------------------------------------------
// by-company 视图定义
// ---------------------------------------------------------------------------

const BIG_TECH_COMPANIES = [
  {
    key: 'bytedance',
    name: '字节跳动',
    style: '公开面经中公认的特点：重**算法与手写代码**（常要求现场编码并能跑通，代码风格和边界处理也会被观察），JavaScript、浏览器、网络等**基础追问深入**，面试节奏快、技术轮次多（常见 3-4 轮技术面），整体看重候选人的思维过程与沟通表达。',
    spec: { domains: ['08', '01', '03', '04', '06'], types: ['CD', 'CA', 'CO'], levelQuotas: { B: 4, A: 4, P: 3, R: 2 }, total: 13 },
  },
  {
    key: 'alibaba',
    name: '阿里巴巴',
    style: '公开面经中公认的特点：重**项目经历深挖**（为什么这么做、技术选型的权衡、结果如何量化），**场景设计与系统设计题**占比高，关注工程化能力与业务价值；除技术外，文化价值观与软性素质也是公认的考察点。',
    spec: { domains: ['25', '10', '13', '19', '29', '14'], types: ['SC', 'SD', 'CO', 'EN'], levelQuotas: { B: 4, A: 4, P: 3, R: 2 }, total: 13 },
  },
  {
    key: 'tencent',
    name: '腾讯',
    style: '公开面经中公认的特点：重**基础扎实与知识广度**（网络、安全、操作系统都会涉及），各事业群（BG）之间面试风格差异较大，微信生态相关岗位常考**小程序**；整体氛围相对温和，但对细节的追问很细致。',
    spec: { domains: ['03', '04', '05', '53', '45'], types: ['CO', 'CA', 'SC', 'SE'], levelQuotas: { B: 4, A: 4, P: 3, R: 2 }, total: 13 },
  },
  {
    key: 'meituan',
    name: '美团',
    style: '公开面经中公认的特点：重**基础与编码**（手写代码题占比高，常要求在白板/共享编辑器中完成），注重用技术**解决实际业务问题**的能力；移动端与跨端岗位会深入考察 RN、小程序等；流程相对标准化，技术轮次通常为 2-3 轮。',
    spec: { domains: ['01', '06', '08', '17', '45'], types: ['CD', 'CO', 'CA', 'SC'], levelQuotas: { B: 4, A: 4, P: 3, R: 2 }, total: 13 },
  },
  {
    key: 'baidu',
    name: '百度',
    style: '公开面经中公认的特点：重**算法与计算机基础**（操作系统、网络、数据库问得较细），风格偏"学院派"；随着业务重心调整，AI 相关岗位会考察**大模型应用与 AI 工程化**能力。',
    spec: { domains: ['08', '53', '18', '34'], types: ['CD', 'CO', 'SC', 'CP'], levelQuotas: { B: 4, A: 4, P: 3, R: 2 }, total: 13 },
  },
  {
    key: 'didi',
    name: '滴滴出行',
    style: '公开面经中公认的特点：重**工程化与跨端**（内部有大量跨端与 Node.js 实践），关注**性能优化与线上稳定性**，业务中的**实时场景**（派单、地图、供需匹配）常作为场景题背景；对项目落地能力考察较多。',
    spec: { domains: ['17', '27', '19', '32', '22'], types: ['SC', 'EN', 'PE', 'SD', 'CO'], levelQuotas: { B: 4, A: 4, P: 3, R: 2 }, total: 13 },
  },
  {
    key: 'jd',
    name: '京东',
    style: '公开面经中公认的特点：技术栈中 **Vue 占比高**，重视**电商业务场景**（大促、秒杀、库存、下单链路）下的**性能与稳定性**；部分岗位会考察监控运维与质量保障等保障类能力。',
    spec: { domains: ['16', '27', '56', '24', '13'], types: ['CO', 'PE', 'SC', 'EN', 'FS'], levelQuotas: { B: 4, A: 4, P: 3, R: 2 }, total: 13 },
  },
];

const COMPANY_VIEWS = [
  {
    file: 'foreign-company.md',
    title: '按公司类型：外企（Foreign Company）',
    positioning: '面向微软、亚马逊、Google 等外企前端岗位的备考视图。',
    style: '公开面经中公认的外企面试特点：**算法白板题 + 系统设计 + 行为面试**三段式结构（亚马逊等公司尤其强调 Leadership Principles，行为面试要求用 STAR 法则作答）；流程规范、多轮"背靠背"；重视计算机基础、编码规范与**英文技术沟通**能力。',
    spec: { domains: ['08', '25', '53', '54', '01'], types: ['CD', 'SD', 'SS', 'CO'], levelQuotas: { B: 20, A: 25, P: 20, R: 10 }, total: 75 },
  },
  {
    file: 'startup.md',
    title: '按公司类型：创业公司（Startup）',
    positioning: '面向创业公司/中小团队前端岗位的备考视图。',
    style: '公开面经中公认的创业公司面试特点：重**全栈广度与快速上手**，常见"一人多岗"（前端兼 Node、兼部署运维）；爱考**从 0 到 1 的搭建能力**（脚手架、CI/CD、跨端、低代码）；看重实际产出与学习速度，算法权重普遍低于大厂。',
    spec: { domains: ['01', '10', '17', '19', '22', '45', '52', '21'], types: ['CD', 'CO', 'EN', 'SC', 'PE'], levelQuotas: { B: 30, A: 30, P: 12, R: 3 }, total: 75 },
  },
  {
    file: 'bank-ops.md',
    title: '按公司类型：银行/国企/运营商（Bank & SOE）',
    positioning: '面向银行科技岗、国企信息化、运营商前端岗位的备考视图。',
    style: '公开面经中公认的银行/国企/运营商面试特点：重**稳定、合规与安全**；技术栈偏保守，需兼顾**老系统与浏览器兼容性**；计算机基础、网络、数据库考察比例高；常有机试与综合素质（行测类）环节，对学历与稳定性也有要求。',
    spec: { domains: ['05', '31', '04', '53', '03', '06', '20'], types: ['CO', 'SE', 'CA', 'SC'], levelQuotas: { B: 30, A: 28, P: 10, R: 2 }, total: 70 },
  },
  {
    file: 'ecommerce.md',
    title: '按公司类型：电商（E-commerce）',
    positioning: '面向电商平台类公司前端岗位的备考视图。',
    style: '公开面经中公认的电商公司面试特点：重**高并发大促场景**（秒杀、库存、下单链路）下的**性能优化与稳定性**；活动页快速交付常涉及**低代码/搭建**；关注监控告警与应急预案；大促值班、压测保障等业务话题常作为场景题背景。',
    spec: { domains: ['27', '56', '24', '30', '52', '32', '14'], types: ['PE', 'SC', 'SD', 'CO', 'IN', 'EN'], levelQuotas: { B: 15, A: 30, P: 20, R: 10 }, total: 75 },
  },
  {
    file: 'fintech.md',
    title: '按公司类型：金融科技（Fintech）',
    positioning: '面向证券、支付、互金等金融科技公司前端岗位的备考视图。',
    style: '公开面经中公认的金融科技面试特点：**安全与合规优先**（数据加密、权限、审计）；对**数据精度**敏感（金额计算、浮点陷阱）；业务涉及**行情图表可视化与实时推送**；对代码质量与测试的要求普遍严苛。',
    spec: { domains: ['05', '31', '34', '32', '01', '28'], types: ['SE', 'SC', 'CO', 'SD', 'CA'], levelQuotas: { B: 15, A: 28, P: 20, R: 7 }, total: 70 },
  },
  {
    file: 'gaming.md',
    title: '按公司类型：游戏（Gaming）',
    positioning: '面向游戏公司（含小游戏、游戏平台、互动娱乐）前端岗位的备考视图。',
    style: '公开面经中公认的游戏公司面试特点：重**图形渲染**（Canvas/WebGL/WebGPU）、**动画与帧率性能**、**实时同步**（对战、房间状态）与音视频互动；对数学（向量、矩阵）与算法功底的要求高于一般业务前端。',
    spec: { domains: ['50', '34', '51', '27', '08', '32', '49'], types: ['CO', 'CD', 'PE', 'SC', 'SD', 'CA'], levelQuotas: { B: 15, A: 28, P: 20, R: 7 }, total: 70 },
  },
];

// ---------------------------------------------------------------------------
// by-round 视图定义
// ---------------------------------------------------------------------------

const ROUND_VIEWS = [
  {
    file: '01-screening.md',
    title: '按面试轮次：简历筛选 / 笔试（Screening）',
    positioning: '面向简历初筛、线上笔试、电话/视频初筛环节的刷题视图。',
    intro: '本环节的公认特点是**题量大、单题浅**：以高频基础概念与代码阅读为主，考察知识广度与基本功是否扎实，通常是"快速判断值不值得约面"的一关。',
    spec: { domains: ['01', '02', '03', '04', '05', '06', '08', '09', '15', '16', '53'], types: ['CO', 'CA', 'CD'], levelQuotas: { B: 65, A: 10 }, total: 75 },
  },
  {
    file: '02-technical-1.md',
    title: '按面试轮次：一面 · 基础技术（Technical Round 1）',
    positioning: '面向第一轮技术面试的刷题视图。',
    intro: '一面公认以**基础为主**：JS/TS、浏览器、网络、CSS 的核心概念，配合**代码分析**（说输出、找 bug）与**简单手写题**（防抖节流、深拷贝、常见算法）；面试官据此判断基础是否扎实、编码是否熟练。',
    spec: { domains: ['01', '02', '03', '04', '05', '06', '08', '09', '15', '16', '20'], types: ['CO', 'CA', 'CD'], levelQuotas: { B: 60, A: 20 }, total: 80 },
  },
  {
    file: '03-technical-2.md',
    title: '按面试轮次：二面 · 项目与原理（Technical Round 2）',
    positioning: '面向第二轮技术面试的刷题视图。',
    intro: '二面公认进入**深入与原理层**：框架原理与源码（React/Vue）、**项目经历深挖**（为什么这么设计、遇到什么坑、如何衡量结果）、场景设计题增多；考察的是"用过"背后的"理解"与项目真实性。',
    spec: { domains: ['15', '16', '10', '25', '27', '29', '26', '13', '19', '30'], types: ['FS', 'SC', 'PE', 'EN', 'CO'], levelQuotas: { B: 5, A: 55, P: 20 }, total: 80 },
  },
  {
    file: '04-system-design.md',
    title: '按面试轮次：三面 · 系统设计 / 架构（System Design）',
    positioning: '面向系统设计轮（常为三/四面或架构面）的刷题视图。',
    intro: '系统设计轮公认以**开放式设计题**为主：给定一个业务目标（如埋点平台、组件库、监控体系），考察需求澄清、方案权衡（trade-off）、可扩展性与落地经验；通常面向高级及以上岗位。',
    spec: { domains: ['25', '26', '27', '32', '29', '19', '35', '18', '52', '36', '30'], types: ['SD', 'SC'], levelQuotas: { A: 15, P: 30, R: 30 }, total: 75, levelOrder: ['P', 'R', 'A'] },
  },
  {
    file: '05-manager.md',
    title: '按面试轮次：经理面 / 交叉面（Manager & Cross）',
    positioning: '面向用人经理面、总监面、跨团队交叉面的刷题视图。',
    intro: '经理面/交叉面公认关注**项目复盘、业务理解、协作与推动、技术判断力**：常由部门负责人或其他团队面试官交叉验证候选人的真实水平与团队匹配度；技术问题偏宏观（架构决策、质量与治理），软性问题增多。',
    spec: { domains: ['37', '38', '39', '40', '41', '42', '43', '44'], types: ['CP', 'SC', 'SS', 'CO'], levelQuotas: { A: 15, P: 30, R: 25 }, total: 70, levelOrder: ['P', 'R', 'A'] },
  },
  {
    file: '06-hr.md',
    title: '按面试轮次：HR 面（HR Round）',
    positioning: '面向 HR 面 / 终面软性考察环节的刷题视图。',
    intro: 'HR 面公认以**行为面试**为主：求职动机、职业规划、优缺点、离职原因、薪资期望与稳定性；建议用 STAR 法则准备项目亮点与冲突处理案例；本视图也收录简历深挖与行业认知类题目，便于连贯准备。',
    spec: { domains: ['54', '55', '56'], types: ['SS', 'RI', 'IN'], levelQuotas: { B: 25, A: 20, P: 15, R: 10 }, total: 70 },
  },
];

// ---------------------------------------------------------------------------
// 构建
// ---------------------------------------------------------------------------

function fillDomainNames(spec, domainNameOf) {
  spec.domainNameOf = {};
  for (const d of spec.domains) spec.domainNameOf[d] = domainNameOf[d] || d;
}

function buildBigTech(questions, domainNameOf) {
  const used = new Set();
  const perCompany = [];
  for (const c of BIG_TECH_COMPANIES) {
    fillDomainNames(c.spec, domainNameOf);
    const picked = curate(questions, c.spec, used);
    perCompany.push({ ...c, picked });
  }
  const all = perCompany.flatMap((c) => c.picked);
  const lines = [
    '# 按公司类型：互联网大厂（Big Tech）',
    '',
    '> **定位**：面向字节跳动、阿里巴巴、腾讯、美团、百度、滴滴、京东等互联网大厂前端岗位的备考视图。',
    '> 各公司的"风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重；',
    '> 并非各公司官方题库，实际面试以当次面试官为准。',
    `> 共收录 **${all.length}** 道题（${levelSummary(all)}），按难度分节、节内按公司分组；每家公司约 13 道，横跨各难度。`,
    `> **筛选逻辑**：每家公司按其公认考察侧重圈定领域与题型（见各公司小节），难度配比 ≈ 基础 4 / 进阶 4 / 深入 3 / 架构 2；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面；公司之间不重复选题。`,
    AUTO_NOTE,
    ANCHOR_NOTE,
    '',
    '## 公司风格说明（基于公开面经的公认特点）',
  ];
  for (const c of perCompany) {
    const domNames = c.spec.domains.map((d) => c.spec.domainNameOf[d]).join('、');
    lines.push('', `### ${c.name}`, '', c.style, '', `> 本题单侧重：${domNames}；题型侧重 ${c.spec.types.map((t) => TYPE_NAMES[t]).join('、')}。`);
  }
  for (const lvl of LEVEL_ORDER) {
    const qs = all.filter((q) => q.level === lvl);
    if (!qs.length) continue;
    lines.push('', `## ${LEVEL_NAMES[lvl]}题（${qs.length} 道）{#${LEVEL_ANCHORS[lvl]}}`, '');
    for (const c of perCompany) {
      const mine = c.picked.filter((q) => q.level === lvl);
      if (!mine.length) continue;
      mine.sort((a, b) => (a.id < b.id ? -1 : 1));
      lines.push(`### ${c.name}（${mine.length} 道）`, '');
      for (const q of mine) lines.push(link(q));
      lines.push('');
    }
  }
  return { lines, count: all.length };
}

function buildFlatCompany(view, questions, domainNameOf) {
  const used = new Set();
  fillDomainNames(view.spec, domainNameOf);
  const picked = curate(questions, view.spec, used);
  const header = [
    `> **定位**：${view.positioning}`,
    '> "风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重，非官方题库。',
    `> 共收录 **${picked.length}** 道题（${levelSummary(picked)}），按难度分节、节内按面试知识域分组。`,
    `> **筛选逻辑**：${describeSpec(view.spec)}`,
    AUTO_NOTE,
    ANCHOR_NOTE,
    '',
    '## 风格说明',
    '',
    view.style,
  ];
  return { lines: renderFlatView(view.title, header, picked), count: picked.length };
}

function buildRound(view, questions, domainNameOf) {
  const used = new Set();
  fillDomainNames(view.spec, domainNameOf);
  const picked = curate(questions, view.spec, used);
  const header = [
    `> **定位**：${view.positioning}`,
    `> 共收录 **${picked.length}** 道题（${levelSummary(picked)}），按难度分节、节内按面试知识域分组。`,
    `> **筛选逻辑**：${describeSpec(view.spec)}`,
    AUTO_NOTE,
    ANCHOR_NOTE,
    '',
    '## 本轮考察重点',
    '',
    view.intro,
  ];
  return { lines: renderFlatView(view.title, header, picked), count: picked.length };
}

// ---------------------------------------------------------------------------
// 链接校验
// ---------------------------------------------------------------------------

const LINK_RE = /\]\(\.\.\/by-domain\/([\w.-]+)#(FB-[A-Z0-9-]+)\)/g;

function verifyViews(index) {
  let totalLinks = 0;
  const errors = [];
  const perFile = [];
  for (const dir of [COMPANY_DIR, ROUND_DIR]) {
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
      const text = fs.readFileSync(path.join(dir, file), 'utf8');
      const seen = new Set();
      let links = 0;
      for (const m of text.matchAll(LINK_RE)) {
        links++;
        totalLinks++;
        const [, targetFile, qid] = m;
        if (!index.domainFiles.has(targetFile)) {
          errors.push(`${path.basename(dir)}/${file}: 目标文件不存在 by-domain/${targetFile}（${qid}）`);
        } else if (!index.byId.has(qid)) {
          errors.push(`${path.basename(dir)}/${file}: QID 不存在 ${qid}`);
        } else if (index.byId.get(qid).file !== targetFile) {
          errors.push(`${path.basename(dir)}/${file}: QID ${qid} 实际位于 ${index.byId.get(qid).file}，链接写的是 ${targetFile}`);
        } else if (!index.anchorIds.get(targetFile).has(qid)) {
          errors.push(`${path.basename(dir)}/${file}: ${targetFile} 中缺少锚点 <a id="${qid}">`);
        }
        if (seen.has(qid)) errors.push(`${path.basename(dir)}/${file}: 重复链接 ${qid}`);
        seen.add(qid);
      }
      perFile.push({ file: `${path.basename(dir)}/${file}`, links });
    }
  }
  return { totalLinks, errors, perFile };
}

// ---------------------------------------------------------------------------
// index.json 与 README 更新
// ---------------------------------------------------------------------------

function updateIndexJson(companyCounts, roundCounts) {
  const raw = fs.readFileSync(INDEX_FILE, 'utf8');
  const eol = raw.includes('\r\n') ? '\r\n' : '\n';
  const idx = JSON.parse(raw);
  idx.views.byCompany.files = Object.keys(companyCounts);
  idx.views.byCompany.counts = companyCounts;
  idx.views.byRound.files = Object.keys(roundCounts);
  idx.views.byRound.counts = roundCounts;
  fs.writeFileSync(INDEX_FILE, (JSON.stringify(idx, null, 2) + '\n').replace(/\r?\n/g, eol));
}

function updateReadme(companyCounts, roundCounts) {
  const { eol, lines } = readFileLines(README_FILE);
  const cTotal = Object.values(companyCounts).reduce((a, b) => a + b, 0);
  const rTotal = Object.values(roundCounts).reduce((a, b) => a + b, 0);
  const cRow = `| 公司视图（by-company） | ${Object.keys(companyCounts).length} 个（共 ${cTotal} 题） | 7 |`;
  const rRow = `| 轮次视图（by-round） | ${Object.keys(roundCounts).length} 个（共 ${rTotal} 题） | 6 |`;
  const out = [];
  let inserted = false;
  for (const line of lines) {
    if (/^\| (公司|轮次)视图（by-(company|round)）/.test(line)) continue; // 替换旧行
    if (!inserted && line.startsWith('| 覆盖岗位层级 |')) {
      out.push(cRow, rRow);
      inserted = true;
    }
    out.push(line);
  }
  writeFileLines(README_FILE, out, eol);
}

// ---------------------------------------------------------------------------
// main
// ---------------------------------------------------------------------------

function main() {
  const index = buildIndex();
  console.log(`主库题目：${index.questions.length} 道，域文件 ${index.domainFiles.size} 个`);

  if (VERIFY_ONLY) {
    const { totalLinks, errors, perFile } = verifyViews(index);
    for (const p of perFile) console.log(`  ${p.file}: ${p.links} 个链接`);
    console.log(`链接总数：${totalLinks}，问题：${errors.length}`);
    for (const e of errors.slice(0, 50)) console.log('  ✗ ' + e);
    process.exit(errors.length ? 1 : 0);
  }

  const domainNameOf = {};
  for (const q of index.questions) if (!domainNameOf[q.domain]) domainNameOf[q.domain] = q.domainName;

  // 构建
  const bigTech = buildBigTech(index.questions, domainNameOf);
  const companyCounts = { 'big-tech.md': bigTech.count };
  const companyFiles = { 'big-tech.md': bigTech.lines };
  for (const v of COMPANY_VIEWS) {
    const { lines, count } = buildFlatCompany(v, index.questions, domainNameOf);
    companyCounts[v.file] = count;
    companyFiles[v.file] = lines;
  }
  const roundCounts = {};
  const roundFiles = {};
  for (const v of ROUND_VIEWS) {
    const { lines, count } = buildRound(v, index.questions, domainNameOf);
    roundCounts[v.file] = count;
    roundFiles[v.file] = lines;
  }

  console.log('\n各视图题数：');
  for (const [f, n] of Object.entries(companyCounts)) console.log(`  by-company/${f}: ${n}`);
  for (const [f, n] of Object.entries(roundCounts)) console.log(`  by-round/${f}: ${n}`);

  if (DRY_RUN) {
    console.log('\n--dry-run：不写文件。');
    return;
  }

  for (const [f, lines] of Object.entries(companyFiles)) writeFileLines(path.join(COMPANY_DIR, f), lines, EOL);
  for (const [f, lines] of Object.entries(roundFiles)) writeFileLines(path.join(ROUND_DIR, f), lines, EOL);
  updateIndexJson(companyCounts, roundCounts);
  updateReadme(companyCounts, roundCounts);
  console.log('\n已写入 13 个视图文件，并更新 index.json 与 README.md。');

  // 校验
  const freshIndex = buildIndex();
  const { totalLinks, errors, perFile } = verifyViews(freshIndex);
  console.log('\n链接校验：');
  for (const p of perFile) console.log(`  ${p.file}: ${p.links} 个链接`);
  console.log(`链接总数：${totalLinks}，问题：${errors.length}`);
  for (const e of errors.slice(0, 50)) console.log('  ✗ ' + e);
  if (errors.length) process.exit(1);
  console.log('全部链接可解析（QID 存在且锚点存在），无重复链接。');
}

main();
