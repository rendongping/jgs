/**
 * 将 quizzes/ 下的旧格式题卷统一转换为新格式（QuizPlayer 契约）：
 *   - type: single -> single-choice, multi -> multiple-choice
 *   - answer: 选项下标（数字/数字数组）-> 选项文本字符串数组
 *   - 补齐 level（basic/intermediate/advanced）与 tags（1-3 个中文标签）
 *   - 顶层补 version: 1
 * 然后对全部题卷执行统一校验。
 *
 * 用法：
 *   node scripts/normalize-quizzes.js            # 转换旧格式文件并校验全部题卷
 *   node scripts/normalize-quizzes.js --check    # 只校验，不写文件
 */

const fs = require('fs');
const path = require('path');

const quizzesDir = path.resolve(__dirname, '..', 'quizzes');
const CHECK_ONLY = process.argv.includes('--check');

// 每题的 level / tags 元数据（按题目内容深度人工标注）
const METADATA = {
  'F08-data-structures-algorithms.json': {
    'F08-q01': { level: 'basic', tags: ['数组', '时间复杂度'] },
    'F08-q02': { level: 'basic', tags: ['二分查找', '数组'] },
    'F08-q03': { level: 'intermediate', tags: ['LRU', '缓存', '哈希表'] },
    'F08-q04': { level: 'basic', tags: ['排序', '时间复杂度'] },
    'F08-q05': { level: 'intermediate', tags: ['动态规划'] },
    'F08-q06': { level: 'basic', tags: ['数据结构', '前端应用'] },
    'F08-q07': { level: 'intermediate', tags: ['性能优化', '虚拟列表', '缓存'] },
    'F08-q08': { level: 'basic', tags: ['哈希表'] },
    'F08-q09': { level: 'basic', tags: ['栈'] },
    'F08-q10': { level: 'intermediate', tags: ['二叉搜索树', '遍历'] },
  },
  'F09-design-patterns.json': {
    'F09-q01': { level: 'basic', tags: ['SOLID'] },
    'F09-q02': { level: 'intermediate', tags: ['设计模式', 'Vue', '响应式'] },
    'F09-q03': { level: 'basic', tags: ['观察者模式', 'Redux'] },
    'F09-q04': { level: 'intermediate', tags: ['策略模式'] },
    'F09-q05': { level: 'intermediate', tags: ['React', '高阶组件', '装饰器模式'] },
    'F09-q06': { level: 'basic', tags: ['SOLID'] },
    'F09-q07': { level: 'basic', tags: ['设计模式'] },
    'F09-q08': { level: 'basic', tags: ['重构', '代码质量'] },
    'F09-q09': { level: 'intermediate', tags: ['创建型模式'] },
    'F09-q10': { level: 'intermediate', tags: ['组合', '继承'] },
  },
  'A10-visualization-graphics.json': {
    'A10-q01': { level: 'basic', tags: ['WebGL', '3D 渲染'] },
    'A10-q02': { level: 'basic', tags: ['SVG'] },
    'A10-q03': { level: 'intermediate', tags: ['Canvas', '性能优化'] },
    'A10-q04': { level: 'advanced', tags: ['大数据可视化', '性能优化'] },
    'A10-q05': { level: 'intermediate', tags: ['虚拟化', '性能优化'] },
    'A10-q06': { level: 'basic', tags: ['可视化库'] },
    'A10-q07': { level: 'intermediate', tags: ['可视化', '性能优化'] },
    'A10-q08': { level: 'intermediate', tags: ['WebGL'] },
    'A10-q09': { level: 'basic', tags: ['SVG', '图表'] },
    'A10-q10': { level: 'intermediate', tags: ['降采样', '大数据可视化'] },
  },
  'A11-serverless-edge.json': {
    'A11-q01': { level: 'basic', tags: ['Serverless'] },
    'A11-q02': { level: 'intermediate', tags: ['边缘计算', 'Serverless'] },
    'A11-q03': { level: 'intermediate', tags: ['边缘函数'] },
    'A11-q04': { level: 'intermediate', tags: ['边缘函数', '限制'] },
    'A11-q05': { level: 'advanced', tags: ['Serverless', '冷启动'] },
    'A11-q06': { level: 'basic', tags: ['Serverless', '触发器'] },
    'A11-q07': { level: 'intermediate', tags: ['边缘计算'] },
    'A11-q08': { level: 'advanced', tags: ['供应商锁定', '架构决策'] },
    'A11-q09': { level: 'basic', tags: ['Next.js', '边缘渲染'] },
    'A11-q10': { level: 'advanced', tags: ['边缘函数', '状态管理'] },
  },
  'A12-data-engineering.json': {
    'A12-q01': { level: 'basic', tags: ['埋点', '曝光'] },
    'A12-q02': { level: 'basic', tags: ['AB 实验'] },
    'A12-q03': { level: 'intermediate', tags: ['指标体系', '北极星指标'] },
    'A12-q04': { level: 'intermediate', tags: ['护栏指标', 'AB 实验'] },
    'A12-q05': { level: 'intermediate', tags: ['埋点', '数据质量'] },
    'A12-q06': { level: 'basic', tags: ['埋点'] },
    'A12-q07': { level: 'intermediate', tags: ['AB 实验', '实验设计'] },
    'A12-q08': { level: 'intermediate', tags: ['指标体系'] },
    'A12-q09': { level: 'intermediate', tags: ['埋点', '设计原则'] },
    'A12-q10': { level: 'advanced', tags: ['AB 实验', '样本污染'] },
  },
  'E13-deployment-sre.json': {
    'E13-q01': { level: 'basic', tags: ['缓存', 'CDN'] },
    'E13-q02': { level: 'intermediate', tags: ['发布策略', '金丝雀发布'] },
    'E13-q03': { level: 'basic', tags: ['可观测性'] },
    'E13-q04': { level: 'intermediate', tags: ['SRE', '容灾'] },
    'E13-q05': { level: 'intermediate', tags: ['发布策略', '稳定性'] },
    'E13-q06': { level: 'basic', tags: ['发布策略'] },
    'E13-q07': { level: 'intermediate', tags: ['前端监控'] },
    'E13-q08': { level: 'intermediate', tags: ['CDN'] },
    'E13-q09': { level: 'intermediate', tags: ['缓存', '部署'] },
    'E13-q10': { level: 'intermediate', tags: ['发布策略', '蓝绿发布'] },
  },
  'E14-package-supply-chain.json': {
    'E14-q01': { level: 'basic', tags: ['pnpm', '包管理'] },
    'E14-q02': { level: 'basic', tags: ['lockfile', '包管理'] },
    'E14-q03': { level: 'intermediate', tags: ['供应链安全'] },
    'E14-q04': { level: 'basic', tags: ['semver'] },
    'E14-q05': { level: 'intermediate', tags: ['SBOM', '供应链安全'] },
    'E14-q06': { level: 'intermediate', tags: ['供应链安全'] },
    'E14-q07': { level: 'basic', tags: ['依赖评估'] },
    'E14-q08': { level: 'basic', tags: ['pnpm'] },
    'E14-q09': { level: 'intermediate', tags: ['幽灵依赖', '包管理'] },
    'E14-q10': { level: 'basic', tags: ['semver'] },
  },
  'L04-communication.json': {
    'L04-q01': { level: 'basic', tags: ['向上管理', '汇报'] },
    'L04-q02': { level: 'basic', tags: ['RACI'] },
    'L04-q03': { level: 'intermediate', tags: ['跨部门沟通'] },
    'L04-q04': { level: 'intermediate', tags: ['冲突管理'] },
    'L04-q05': { level: 'basic', tags: ['技术写作'] },
    'L04-q06': { level: 'basic', tags: ['技术影响力'] },
    'L04-q07': { level: 'intermediate', tags: ['RFC', '会议效率'] },
    'L04-q08': { level: 'intermediate', tags: ['向上管理'] },
    'L04-q09': { level: 'intermediate', tags: ['跨部门沟通'] },
    'L04-q10': { level: 'basic', tags: ['技术演讲'] },
  },
  'L05-project-management.json': {
    'L05-q01': { level: 'basic', tags: ['Scrum'] },
    'L05-q02': { level: 'basic', tags: ['WBS'] },
    'L05-q03': { level: 'intermediate', tags: ['三点估算'] },
    'L05-q04': { level: 'intermediate', tags: ['风险管理'] },
    'L05-q05': { level: 'intermediate', tags: ['关键路径'] },
    'L05-q06': { level: 'basic', tags: ['项目管理', '过程组'] },
    'L05-q07': { level: 'basic', tags: ['Scrum', '角色'] },
    'L05-q08': { level: 'intermediate', tags: ['质量门禁'] },
    'L05-q09': { level: 'basic', tags: ['OKR'] },
    'L05-q10': { level: 'basic', tags: ['复盘'] },
  },
  'L06-hiring.json': {
    'L06-q01': { level: 'basic', tags: ['结构化面试'] },
    'L06-q02': { level: 'basic', tags: ['SBI', '反馈'] },
    'L06-q03': { level: 'intermediate', tags: ['面试', '代码作业'] },
    'L06-q04': { level: 'intermediate', tags: ['人才保留'] },
    'L06-q05': { level: 'intermediate', tags: ['团队文化'] },
    'L06-q06': { level: 'basic', tags: ['面试', '考察维度'] },
    'L06-q07': { level: 'intermediate', tags: ['绩效反馈'] },
    'L06-q08': { level: 'intermediate', tags: ['人才保留'] },
    'L06-q09': { level: 'basic', tags: ['IDP', '个人发展'] },
    'L06-q10': { level: 'basic', tags: ['离职面谈'] },
  },
  'L07-tech-branding.json': {
    'L07-q01': { level: 'basic', tags: ['技术品牌'] },
    'L07-q02': { level: 'intermediate', tags: ['开源'] },
    'L07-q03': { level: 'intermediate', tags: ['雇主品牌'] },
    'L07-q04': { level: 'basic', tags: ['技术演讲'] },
    'L07-q05': { level: 'intermediate', tags: ['开源', '健康度指标'] },
    'L07-q06': { level: 'basic', tags: ['技术品牌', '渠道'] },
    'L07-q07': { level: 'intermediate', tags: ['开源'] },
    'L07-q08': { level: 'intermediate', tags: ['技术输出', '激励'] },
    'L07-q09': { level: 'intermediate', tags: ['技术品牌'] },
    'L07-q10': { level: 'intermediate', tags: ['开源', '倦怠预防'] },
  },
  'L08-tech-governance.json': {
    'L08-q01': { level: 'basic', tags: ['技术治理'] },
    'L08-q02': { level: 'basic', tags: ['技术债'] },
    'L08-q03': { level: 'intermediate', tags: ['技术治理'] },
    'L08-q04': { level: 'intermediate', tags: ['变革管理'] },
    'L08-q05': { level: 'intermediate', tags: ['技术标准'] },
    'L08-q06': { level: 'basic', tags: ['技术治理'] },
    'L08-q07': { level: 'basic', tags: ['技术债'] },
    'L08-q08': { level: 'intermediate', tags: ['变革管理'] },
    'L08-q09': { level: 'intermediate', tags: ['技术债'] },
    'L08-q10': { level: 'intermediate', tags: ['变革管理'] },
  },
};

const VALID_TYPES = new Set(['single-choice', 'multiple-choice', 'true-false']);
const VALID_LEVELS = new Set(['basic', 'intermediate', 'advanced']);

function isOldFormat(data) {
  return (data.questions || []).some(q => q.type === 'single' || q.type === 'multi');
}

function convertFile(fileName, data) {
  const meta = METADATA[fileName];
  if (!meta) {
    throw new Error(`旧格式文件缺少元数据表：${fileName}`);
  }

  const questions = data.questions.map(q => {
    const m = meta[q.id];
    if (!m) {
      throw new Error(`${fileName} 中题目 ${q.id} 缺少 level/tags 元数据`);
    }

    let type;
    let answer;
    if (q.type === 'single') {
      type = 'single-choice';
      if (typeof q.answer !== 'number') {
        throw new Error(`${fileName} ${q.id}: single 题的 answer 应为数字，实际为 ${JSON.stringify(q.answer)}`);
      }
      if (q.answer < 0 || q.answer >= q.options.length) {
        throw new Error(`${fileName} ${q.id}: answer 下标 ${q.answer} 超出 options 范围`);
      }
      answer = [q.options[q.answer]];
    } else if (q.type === 'multi') {
      type = 'multiple-choice';
      if (!Array.isArray(q.answer) || !q.answer.length) {
        throw new Error(`${fileName} ${q.id}: multi 题的 answer 应为非空数字数组`);
      }
      answer = q.answer.map(idx => {
        if (typeof idx !== 'number' || idx < 0 || idx >= q.options.length) {
          throw new Error(`${fileName} ${q.id}: answer 下标 ${idx} 超出 options 范围`);
        }
        return q.options[idx];
      });
    } else {
      throw new Error(`${fileName} ${q.id}: 未知旧格式 type ${q.type}`);
    }

    // 字段顺序对齐新格式：id/type/level/question/answer/explanation/tags/options
    return {
      id: q.id,
      type,
      level: m.level,
      question: q.question,
      answer,
      explanation: q.explanation,
      tags: m.tags,
      options: q.options,
    };
  });

  return {
    domainId: data.domainId,
    domainName: data.domainName,
    version: data.version || 1,
    questions,
  };
}

function validateQuiz(fileName, data) {
  const errors = [];
  const prefix = `${fileName}`;

  if (typeof data.domainId !== 'string' || !data.domainId) errors.push(`${prefix}: 缺少 domainId`);
  if (typeof data.domainName !== 'string' || !data.domainName) errors.push(`${prefix}: 缺少 domainName`);
  if (typeof data.version !== 'number') errors.push(`${prefix}: 缺少 version`);
  if (!Array.isArray(data.questions) || !data.questions.length) {
    errors.push(`${prefix}: questions 为空`);
    return errors;
  }

  const ids = new Set();
  data.questions.forEach((q, i) => {
    const p = `${prefix} #${i + 1} (${q.id || '无 id'})`;

    if (typeof q.id !== 'string' || !q.id) errors.push(`${p}: 缺少 id`);
    else if (ids.has(q.id)) errors.push(`${p}: id 重复`);
    else ids.add(q.id);

    if (!VALID_TYPES.has(q.type)) errors.push(`${p}: 非法 type "${q.type}"`);
    if (!VALID_LEVELS.has(q.level)) errors.push(`${p}: 非法 level "${q.level}"`);
    if (typeof q.question !== 'string' || !q.question) errors.push(`${p}: 缺少 question`);
    if (typeof q.explanation !== 'string' || !q.explanation) errors.push(`${p}: 缺少 explanation`);
    if (!Array.isArray(q.tags) || q.tags.length < 1 || q.tags.length > 3 || q.tags.some(t => typeof t !== 'string' || !t)) {
      errors.push(`${p}: tags 应为 1-3 个非空字符串`);
    }

    if (!Array.isArray(q.answer) || !q.answer.length) {
      errors.push(`${p}: answer 应为非空数组`);
    } else {
      if (q.answer.some(a => typeof a !== 'string')) {
        errors.push(`${p}: answer 必须全部为字符串`);
      }
      if (q.type === 'true-false') {
        if (q.answer.length !== 1 || !['true', 'false'].includes(q.answer[0])) {
          errors.push(`${p}: true-false 的 answer 必须是 ["true"] 或 ["false"]`);
        }
      } else {
        if (!Array.isArray(q.options) || q.options.length < 2) {
          errors.push(`${p}: options 应至少有 2 项`);
        } else {
          const dup = q.options.find((o, idx) => q.options.indexOf(o) !== idx);
          if (dup !== undefined) errors.push(`${p}: options 存在重复项 "${dup}"`);
          q.answer.forEach(a => {
            if (!q.options.includes(a)) {
              errors.push(`${p}: answer "${a}" 不在 options 中（精确匹配失败）`);
            }
          });
        }
        if (q.type === 'single-choice' && q.answer.length !== 1) {
          errors.push(`${p}: single-choice 的 answer 长度必须为 1`);
        }
        if (q.type === 'multiple-choice' && q.answer.length < 1) {
          errors.push(`${p}: multiple-choice 的 answer 不能为空`);
        }
        const dupAns = q.answer.find((a, idx) => q.answer.indexOf(a) !== idx);
        if (dupAns !== undefined) errors.push(`${p}: answer 存在重复项 "${dupAns}"`);
      }
    }
  });

  return errors;
}

function main() {
  const files = fs.readdirSync(quizzesDir).filter(f => f.endsWith('.json')).sort();
  const converted = [];
  let convertedQuestions = 0;

  for (const fileName of files) {
    const filePath = path.join(quizzesDir, fileName);
    const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    if (isOldFormat(data)) {
      if (!CHECK_ONLY) {
        const next = convertFile(fileName, data);
        fs.writeFileSync(filePath, JSON.stringify(next, null, 2) + '\n', 'utf-8');
        console.log(`✅ 已转换 ${fileName}（${data.questions.length} 题）`);
      } else {
        console.log(`ℹ️  ${fileName} 仍为旧格式（--check 模式不写文件）`);
      }
      converted.push(fileName);
      convertedQuestions += data.questions.length;
    }
  }

  console.log(`\n转换汇总：${converted.length} 个文件，${convertedQuestions} 题\n`);

  // 全量校验
  const allErrors = [];
  let totalQuestions = 0;
  for (const fileName of files) {
    const filePath = path.join(quizzesDir, fileName);
    let data;
    try {
      data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (e) {
      allErrors.push(`${fileName}: JSON 解析失败 - ${e.message}`);
      continue;
    }
    totalQuestions += (data.questions || []).length;
    allErrors.push(...validateQuiz(fileName, data));
  }

  console.log(`校验范围：${files.length} 个题卷，共 ${totalQuestions} 题`);
  if (allErrors.length) {
    console.log(`\n❌ 发现 ${allErrors.length} 个问题：`);
    allErrors.forEach(e => console.log(`  - ${e}`));
    process.exit(1);
  } else {
    console.log('✅ 校验通过，0 错误');
  }
}

if (require.main === module) main();

module.exports = { validateQuiz };
