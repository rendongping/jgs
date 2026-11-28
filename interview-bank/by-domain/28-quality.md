# 质量保障 面试题

> 本题库共收录 **87** 道面试题（基础 10 / 进阶 32 / 深入 28 / 架构 17）。
> 本文件收录质量保障相关面试题，目标题量 100 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、性能优化题、工程化题、软技能题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（8 道）{#basic}

<a id="FB-28-CO-B-001"></a>
### FB-28-CO-B-001：什么是测试金字塔？前端如何应用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：测试策略、测试金字塔、单元测试、集成测试、E2E
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释测试金字塔（Test Pyramid）的含义，并说明前端项目中单元测试、集成测试、E2E 测试的占比与职责。

**参考答案**：

**核心要点**：测试金字塔强调测试应分层，越靠近底层的测试数量越多、运行越快、成本越低，越靠近顶层的测试数量越少但业务信心越高。

**详细解释**：

| 层级 | 测试类型 | 关注点 | 运行速度 | 维护成本 | 推荐占比 |
|------|----------|--------|----------|----------|----------|
| 底层 | 单元测试 | 函数、组件、Hook、工具类 | 毫秒级 | 低 | 60%-70% |
| 中层 | 集成测试 | 模块协作、API + UI、数据流 | 秒级 | 中 | 20%-30% |
| 顶层 | E2E 测试 | 真实用户路径、关键业务流程 | 分钟级 | 高 | 5%-10% |

前端应用示例：

```js
// 单元测试：纯函数
export const calcTotal = (items) => items.reduce((s, i) => s + i.price * i.qty, 0);

test('calcTotal sums items', () => {
  expect(calcTotal([{ price: 10, qty: 2 }, { price: 5, qty: 1 }])).toBe(25);
});

// E2E：核心用户路径
test('user completes checkout', async ({ page }) => {
  await page.goto('/checkout');
  await page.fill('[name="card"]', '4111111111111111');
  await page.click('text=Pay');
  await expect(page.locator('text=Order confirmed')).toBeVisible();
});
```

**最佳实践**：
- 尽量把缺陷拦截在单元层，避免把简单逻辑留到 E2E 验证。
- E2E 优先覆盖登录、支付、核心工作流等不可逆路径。
- 各层之间职责清晰，避免用 E2E 代替单元测试。

**评分维度**：
- 概念准确性（40%）：能说明分层结构与成本/信心关系
- 前端占比建议（30%）：给出合理比例并解释原因
- 举例能力（30%）：能用代码或场景说明各层职责

**常见错误**：
- 把 E2E 比例放得过大，导致流水线缓慢、抖动严重。
- 认为测试金字塔只适用于后端。
- 混淆集成测试和 E2E 的边界。

**延伸追问**：
- 如果团队 E2E 占比已经超过 50%，你会怎么治理？
- 什么时候测试金字塔之外还需要契约测试、视觉回归测试？

**相关题目**：
- [FB-28-CO-B-002 单元测试、集成测试、E2E 的区别](#FB-28-CO-B-002)
- [FB-28-SD-R-025 设计前端质量保障体系](#FB-28-SD-R-025)

**参考资源**：
- [Martin Fowler - TestPyramid](https://martinfowler.com/bliki/TestPyramid.html)
- [Testing Library Guiding Principles](https://testing-library.com/docs/guiding-principles)

**口头回答版**：
> 测试金字塔就是测试要分层，底层单元测试写得最多、跑得最快、成本最低；中间集成测试看模块之间能不能配合；最上面 E2E 只覆盖最关键的用户流程，因为它最慢、最难维护。前端我一般建议单元测试占六七成，集成测试二三十，E2E 占个 5% 到 10%。这样能以最小成本获得最大业务信心。

---

<a id="FB-28-CO-B-002"></a>
### FB-28-CO-B-002：单元测试、集成测试、E2E 测试有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：测试策略、单元测试、集成测试、E2E、自动化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请对比单元测试、集成测试、E2E 测试的测试对象、依赖范围、运行速度和适用场景。

**参考答案**：

**核心要点**：三者的本质区别在于“隔离范围”——单元测试隔离外部依赖，集成测试验证协作，E2E 在真实环境中模拟用户。

**详细解释**：

| 维度 | 单元测试 | 集成测试 | E2E 测试 |
|------|----------|----------|----------|
| 测试对象 | 函数、类、组件、Hook | 多个模块 + 真实/模拟依赖 | 完整应用 + 真实浏览器/后端 |
| 依赖处理 | 全面 Mock | 部分 Mock（如数据库、API） | 尽量真实 |
| 运行速度 | 极快（毫秒） | 较快（秒级） | 较慢（分钟级） |
| 定位能力 | 精确到函数/行 | 定位到模块交互 | 定位到用户路径 |
| 维护成本 | 低 | 中 | 高 |
| 代表工具 | Jest、Vitest | React Testing Library + MSW | Cypress、Playwright |

示例：

```js
// 单元测试：只测排序逻辑
function sortByPrice(items) { return [...items].sort((a, b) => a.price - b.price); }

test('sortByPrice', () => {
  expect(sortByPrice([{ price: 3 }, { price: 1 }])).toEqual([{ price: 1 }, { price: 3 }]);
});

// 集成测试：组件 + API Mock
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import ProductList from './ProductList';

test('renders products from API', async () => {
  server.use(rest.get('/api/products', (req, res, ctx) => res(ctx.json([{ name: 'Book' }]))));
  render(<ProductList />);
  await waitFor(() => expect(screen.getByText('Book')).toBeInTheDocument());
});

// E2E：真实浏览器操作
test('add to cart', async ({ page }) => {
  await page.goto('/products');
  await page.click('[data-testid="add-1"]');
  await expect(page.locator('[data-testid="cart-count"]')).toHaveText('1');
});
```

**最佳实践**：
- 单元测试覆盖核心算法、状态转换、边界条件。
- 集成测试覆盖组件与 API/Store 的协作。
- E2E 覆盖主流程，避免测试所有分支。

**评分维度**：
- 隔离范围理解（40%）：能否从依赖、环境角度区分
- 工具与示例（30%）：能举出前端常用工具并给出示例
- 场景选择（30%）：能说明不同 bug 适合在哪一层捕获

**常见错误**：
- 认为单元测试必须 100% 无依赖（适度使用 Mock 工具是正常的）。
- 把组件测试当作 E2E，导致加载真实后端。
- 在 E2E 中验证大量边界条件。

**延伸追问**：
- 组件测试属于单元测试还是集成测试？
- 测试一个 Redux + React 组件，应该在哪一层做？

**相关题目**：
- [FB-28-CO-B-001 测试金字塔](#FB-28-CO-B-001)
- [FB-28-CD-A-016 手写测试数据工厂](#FB-28-CD-A-016)

**参考资源**：
- [Kent C. Dodds - Static vs Unit vs Integration vs E2E](https://kentcdodds.com/blog/static-vs-unit-vs-integration-vs-e2e-tests)
- [Google Testing Blog - Test Sizes](https://testing.googleblog.com/2010/12/test-sizes.html)

**口头回答版**：
> 单元测试只测最小单元，比如一个函数或组件，所有外部依赖都 Mock，跑得非常快；集成测试看多个模块能不能一起工作，比如组件调 API，但 API 可以用 MSW 这类工具 Mock；E2E 是在真实浏览器里模拟用户点击，覆盖最完整但也最慢、最难维护。选型看你要验证什么：算法逻辑放单元，模块协作放集成，用户流程放 E2E。

---

<a id="FB-28-CO-B-003"></a>
### FB-28-CO-B-003：Jest 与 Vitest 有什么核心区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：Jest、Vitest、测试框架、Vite、工程化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请对比 Jest 和 Vitest 的核心差异，并说明在什么场景下会优先选择 Vitest。

**参考答案**：

**核心要点**：Jest 是生态最成熟的测试框架；Vitest 是基于 Vite 的现代化替代方案，配置更简洁、运行更快、对 ESM/TypeScript 更友好。

**详细解释**：

| 维度 | Jest | Vitest |
|------|------|--------|
| 构建工具 | 自研 transformer，依赖 Babel | 复用 Vite 的 transform  pipeline |
| 配置复杂度 | 需单独配置 Babel/SWC/ts-jest | 与 Vite 共用配置，开箱即用 |
| ESM 支持 | 历史包袱，需 experimental 配置 | 原生 ESM 支持 |
| TypeScript | 通常需要 ts-jest 或 @swc/jest | 原生支持 |
| 运行速度 | 快，但启动和 transform 有开销 | 基于 Vite 的按需编译，热更新快 |
| 兼容性 | API 与 Vitest 高度兼容 | 兼容 Jest API，迁移成本低 |
| 生态 | 插件、Preset 丰富 | 快速追赶中 |

示例：Vitest 配置

```ts
// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      thresholds: { lines: 80, functions: 80 },
    },
  },
});
```

**最佳实践**：
- 项目已使用 Vite 时优先 Vitest，可减少一套 transform 配置。
- 已有大型 Jest 项目且无迁移收益时可保持 Jest。
- 需要 snapshot、mock 能力时两者差异不大。

**评分维度**：
- 架构差异理解（40%）：能说出 Vitest 复用 Vite transformer
- 场景判断（30%）：能根据项目技术栈给出选型建议
- 配置/示例（30%）：能写出基础配置或迁移要点

**常见错误**：
- 认为 Vitest 完全替代 Jest 的所有生态。
- 忽略 Jest 在大型存量项目中的稳定性优势。
- 在 CommonJS 项目中盲目选择 Vitest。

**延伸追问**：
- Vitest 的 `vi` 与 Jest 的 `jest` 全局对象有什么区别？
- 如果要把 Jest 迁移到 Vitest，主要改哪些文件？

**相关题目**：
- [FB-28-CO-A-009 前端测试框架选型](#FB-28-CO-A-009)
- [FB-28-CO-B-004 好的单元测试特征](#FB-28-CO-B-004)

**参考资源**：
- [Vitest 官方文档](https://vitest.dev/)
- [Jest 官方文档](https://jestjs.io/)

**口头回答版**：
> Jest 是老牌的测试框架，生态最成熟；Vitest 是后来基于 Vite 做的，最大的好处是和 Vite 共用 transform 配置，对 ESM 和 TypeScript 支持更自然，启动和热更新也更快。如果项目已经用 Vite，我一般会优先选 Vitest；如果是大型存量 Jest 项目，迁移收益不明显就可以继续用 Jest。两者 API 很接近，迁移成本不高。

---

<a id="FB-28-CO-B-004"></a>
### FB-28-CO-B-004：好的单元测试应具备哪些特征？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：单元测试、FIRST、AAA、可测试性、测试质量
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明高质量单元测试应具备的特征，常用 FIRST 原则和 AAA 模式分别指什么？

**参考答案**：

**核心要点**：好的单元测试应快速、独立、可重复、自验证、及时，并通过 Arrange-Act-Assert 结构保持可读性。

**详细解释**：

FIRST 原则：

- **F**ast（快速）：单元测试应在毫秒级完成，避免网络、文件、真实数据库。
- **I**ndependent（独立）：测试之间不共享状态，可任意顺序执行。
- **R**epeatable（可重复）：任何环境、任何时间运行结果一致。
- **S**elf-validating（自验证）：通过断言自动判定成功/失败，不需要人工查看日志。
- **T**imely（及时）：与生产代码同步编写，最好在功能开发时或之前完成。

AAA 模式：

```js
test('discount applies for VIP', () => {
  // Arrange
  const user = { level: 'vip' };
  const cart = { total: 100 };

  // Act
  const result = applyDiscount(cart, user);

  // Assert
  expect(result.finalTotal).toBe(90);
});
```

其他特征：
- 单一职责：一个测试只验证一个概念。
- 可读性强：命名能描述行为而非实现。
- 可维护：避免过度依赖内部实现细节。

**最佳实践**：
- 使用 `test('should...')` 或 `test('given...when...then...')` 命名。
- 避免一个测试里连续多个不相关的断言。
- Mock 稳定的外部边界，不 Mock 被测单元内部细节。

**评分维度**：
- FIRST 解释（40%）：能准确说出五项含义
- AAA 示例（30%）：能写出符合 AAA 的测试
- 命名与可维护性（30%）：能说明命名规范和避免过度 Mock

**常见错误**：
- 测试中依赖全局状态或测试执行顺序。
- 一个测试断言过多，失败时难以定位。
- 为了覆盖率写无意义的测试。

**延伸追问**：
- 什么是“测试异味”（test smell）？能举几个例子吗？
- 如何测试私有函数？

**相关题目**：
- [FB-28-CO-A-014 TDD 与 BDD](#FB-28-CO-A-014)
- [FB-28-CO-P-018 测试覆盖率的陷阱](#FB-28-CO-P-018)

**参考资源**：
- [FIRST Unit Tests](https://agileinaflash.blogspot.com/2009/02/first.html)
- [Arrange-Act-Assert](https://xp123.com/articles/3a-arrange-act-assert/)

**口头回答版**：
> 好单元测试我一般用 FIRST 原则来记：Fast 要快，Independent 互相独立，Repeatable 在哪跑结果都一样，Self-validating 自动断言通过还是失败，Timely 要及时写。另外结构上用 AAA：Arrange 准备数据，Act 执行动作，Assert 断言结果。命名要说清楚行为，比如 “VIP 用户应享受 9 折”，而不是 “test1”。还要注意不要测私有实现细节，避免测试一重构就挂。

---
<a id="FB-28-CO-B-005"></a>
### FB-28-CO-B-005：代码评审应该关注哪些方面？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：代码评审、静态分析、质量门禁、团队协作
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明一次有效的代码评审应关注哪些维度，除了代码正确性还应检查什么？

**参考答案**：

**核心要点**：代码评审不仅是找 bug，更是保障可维护性、一致性、安全性和知识传递的过程。

**详细解释**：

代码评审常见维度：

| 维度 | 检查点 |
|------|--------|
| 正确性 | 功能是否满足需求、边界条件是否处理、是否有明显逻辑错误 |
| 可测试性 | 函数是否可独立测试、依赖是否可注入、是否有隐藏状态 |
| 可读性 | 命名是否清晰、函数是否过长、注释是否必要且准确 |
| 可维护性 | 是否遵循单一职责、重复代码、圈复杂度、硬编码 |
| 性能 | 是否有明显低效算法、重复渲染、不必要请求 |
| 安全性 | 是否有 XSS、CSRF、敏感信息泄露、不安全的 DOM 操作 |
| 一致性 | 是否遵循项目规范、设计模式、编码风格 |
| 工程化 | 是否包含对应测试、是否更新文档、是否引入新的依赖风险 |

Checklist 示例：

```markdown
- [ ] 需求理解正确，边界条件覆盖
- [ ] 单元测试/集成测试已补充并通过
- [ ] 无 console.log、debugger 等调试代码
- [ ] 无敏感信息硬编码
- [ ] ESLint / TypeScript 无新增错误
- [ ] 命名和注释清晰
- [ ] 大变更已同步文档或 ADR
```

**最佳实践**：
- 小批量提交，单次 MR/PR 控制在 400 行以内。
- 使用自动化工具处理风格问题，评审聚焦设计与逻辑。
- 保持建设性语气，说明“为什么”而不是只给结论。

**评分维度**：
- 维度完整性（40%）：能列出 5 个以上评审维度
- 优先级判断（30%）：能区分自动化可解决与必须人工判断的部分
- 团队协作意识（30%）：能体现知识共享和建设性反馈

**常见错误**：
- 只关注代码风格，忽略设计和安全。
- 在评审中人身攻击或只写“改一下”。
- 对大型 MR 一次性通过，导致问题遗漏。

**延伸追问**：
- 如果作者坚持不改某个建议，你会怎么处理？
- 代码评审和静态分析工具如何分工？

**相关题目**：
- [FB-28-CO-B-006 ESLint 与 Prettier 的区别](#FB-28-CO-B-006)
- [FB-28-SS-P-017 处理代码评审分歧](#FB-28-SS-P-017)

**参考资源**：
- [Google Code Review Developer Guide](https://google.github.io/eng-practices/review/)
- [Mozilla Code Review Checklist](https://mozilla.github.io/firefox-browser-architecture/experiments/code-review-checklist.html)

**口头回答版**：
> 代码评审不只是看有没有 bug，我会从几个维度看：功能对不对、有没有边界条件、代码可不可读、是不是单一职责、有没有安全隐患、性能有没有明显问题、测试和文档有没有跟上。另外，风格问题交给 ESLint、Prettier 自动化，评审时重点看设计和逻辑。评审语气要建设性，说明为什么建议改，而不只是下命令。

---

<a id="FB-28-CO-B-006"></a>
### FB-28-CO-B-006：ESLint 与 Prettier 的定位有什么不同？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：ESLint、Prettier、静态分析、代码风格
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请对比 ESLint 和 Prettier 在前端项目中的定位，并说明如何避免它们冲突。

**参考答案**：

**核心要点**：ESLint 负责代码质量和潜在错误规则；Prettier 负责代码格式化。两者职责应分离，避免规则重叠。

**详细解释**：

| 维度 | ESLint | Prettier |
|------|--------|----------|
| 核心目标 | 发现错误、保证代码质量、统一规范 | 自动格式化代码风格 |
| 规则类型 | 可配置、可自定义、可写插件 | 配置项有限，强调“无争议” |
| 是否可修复 | 部分可自动修复（--fix） | 全部可自动格式化 |
| 典型规则 | no-unused-vars、eqeqeq、react-hooks/exhaustive-deps | printWidth、singleQuote、trailingComma |
| 运行时机 | CI 门禁、IDE 保存 | 保存/提交前格式化 |

避免冲突的方式：

```js
// eslint-config-prettier 关闭与 Prettier 冲突的 ESLint 规则
// .eslintrc.cjs
module.exports = {
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'prettier', // 放在最后，覆盖冲突规则
  ],
  rules: {
    // 项目自定义质量规则
    '@typescript-eslint/no-explicit-any': 'warn',
  },
};
```

```json
// .prettierrc
{
  "semi": true,
  "singleQuote": true,
  "trailingComma": "es5",
  "printWidth": 100
}
```

**最佳实践**：
- 不要靠 ESLint 做格式化，让 Prettier 专注于格式。
- 提交前使用 `lint-staged` 先跑 Prettier 再跑 ESLint。
- CI 中同时校验 ESLint 和 Prettier，防止格式化遗漏。

**评分维度**：
- 职责区分（50%）：能准确区分质量规则与格式化规则
- 冲突解决（30%）：能说出 eslint-config-prettier 或类似方案
- 工程化落地（20%）：能提到 lint-staged、CI 门禁

**常见错误**：
- 用 ESLint 规则控制换行、引号等格式细节。
- 同时开启 ESLint 格式规则和 Prettier 导致反复报错。
- 忽略 Prettier 在 CI 中的校验。

**延伸追问**：
- 如果团队有人关闭了 Prettier 自动格式化，CI 如何兜底？
- Stylelint 与 ESLint/Prettier 之间如何分工？

**相关题目**：
- [FB-28-CO-B-007 TypeScript 如何提升代码质量](#FB-28-CO-B-007)
- [FB-28-EN-P-024 质量门禁设计](#FB-28-EN-P-024)

**参考资源**：
- [Prettier - Integrating with Linters](https://prettier.io/docs/en/integrating-with-linters.html)
- [eslint-config-prettier](https://github.com/prettier/eslint-config-prettier)

**口头回答版**：
> ESLint 是查代码质量的，比如有没有未使用变量、是不是用了 ==、hooks 依赖对不对；Prettier 是专门格式化代码风格的，比如换行、引号、尾逗号。它们会冲突，所以一般让 eslint-config-prettier 关闭 ESLint 里和格式相关的规则，先跑 Prettier 再跑 ESLint，CI 两门都卡。

---

<a id="FB-28-CO-B-007"></a>
### FB-28-CO-B-007：TypeScript 如何提升前端代码质量？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障、02 TypeScript
**标签**：TypeScript、静态类型、可维护性、工程化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 TypeScript 在前端质量保障中的价值，以及如何通过配置增强项目质量。

**参考答案**：

**核心要点**：TypeScript 通过静态类型在编译期捕获错误、提升 IDE 体验、约束接口契约，是前端最重要的静态分析手段之一。

**详细解释**：

质量提升点：

1. **编译期发现错误**：空值、类型不匹配、属性拼写错误在运行前暴露。
2. **自描述接口**：函数签名、组件 Props 即文档，降低协作成本。
3. **重构安全**：重命名、改结构时编译器可提示所有影响点。
4. **约束外部契约**：API 返回类型与前端消费类型一致，配合契约测试效果更佳。
5. **IDE 体验**：自动补全、跳转定义、内联文档减少低级错误。

示例：

```ts
// 编译期即可捕获字段缺失
interface User {
  id: number;
  name: string;
  email: string;
}

function greet(user: User) {
  return `Hello, ${user.name}`;
}

greet({ id: 1, name: 'Tom' }); // Error: Property 'email' is missing
```

推荐配置：

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  }
}
```

**最佳实践**：
- 新项目直接开启 `strict`；老项目可逐步开启 strict flags。
- 关键 API 返回类型与后端共享或生成（OpenAPI → TypeScript）。
- 不要把 `any` 当作通用类型，建立禁用规则。

**评分维度**：
- 类型价值理解（40%）：能说明编译期发现错误、重构安全、接口契约
- 配置实践（30%）：能列出 strict 相关关键选项
- 工程化结合（30%）：能提到与 API 契约、ESLint any 规则结合

**常见错误**：
- 认为 TypeScript 只在 IDE 里有用，CI 不校验。
- 过度使用 `any` 导致类型系统失效。
- 类型定义与实际运行数据结构不一致。

**延伸追问**：
- strict 模式对团队接入成本有什么影响？
- 如何保证 TS 类型和运行时数据一致？

**相关题目**：
- [FB-28-CO-A-013 可测试性设计](#FB-28-CO-A-013)
- [FB-28-CA-P-020 ESLint 配置分析](#FB-28-CA-P-020)

**参考资源**：
- [TypeScript Strict Mode](https://www.typescriptlang.org/tsconfig#strict)
- [Total TypeScript - Zod for Runtime Validation](https://www.totaltypescript.com/tutorials/zod)

**口头回答版**：
> TypeScript 最大的价值是把很多运行时错误提前到编译期发现，比如空值、类型不匹配、字段拼错。它还能让函数签名和组件 Props 自己就是文档，重构的时候也安全。我一般新项目直接开 strict，老项目逐步加严格选项；关键 API 类型最好和后端共享或者用 OpenAPI 生成，避免手写类型和实际数据对不上。

---

<a id="FB-28-CO-B-008"></a>
### FB-28-CO-B-008：测试覆盖率有哪些指标？如何正确看待覆盖率？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：覆盖率、单元测试、质量度量、CI
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释行覆盖率、分支覆盖率、函数覆盖率、语句覆盖率的含义，并说明覆盖率是否越高越好。

**参考答案**：

**核心要点**：覆盖率衡量测试执行了多少代码，但不能衡量测试质量；应把它当作健康指标而非唯一目标。

**详细解释**：

| 指标 | 含义 | 适用场景 |
|------|------|----------|
| 语句覆盖率（Statement） | 被执行的语句占总语句比例 | 最基础，但可能遗漏未覆盖分支 |
| 分支覆盖率（Branch） | if/switch/三元等分支被覆盖比例 | 能发现逻辑分支遗漏，建议重点关注 |
| 函数覆盖率（Function） | 被调用的函数比例 | 防止新增函数未测试 |
| 行覆盖率（Line） | 被执行的代码行比例 | 最常用，但一行可能含多个分支 |
| 条件覆盖率（Condition） | 布尔子条件所有结果是否都被覆盖 | 更严格，成本更高 |

示例：

```js
function classify(num) {
  if (num > 0 && num < 10) return 'small'; // 两个子条件
  return 'other';
}

// 仅测试 classify(5) 时行/语句覆盖 100%，但条件覆盖不足
```

正确看待覆盖率：
- 覆盖率是“测试是否执行到代码”的指标，不是“代码是否正确”的指标。
- 高覆盖率 + 弱断言 = 虚假安全感。
- 建议设定合理阈值并重点关注分支覆盖率，而非追求 100%。

**最佳实践**：
- 新代码增量覆盖率阈值高于全量（如增量 80%，全量 60%）。
- 对核心模块提高阈值，对 UI 布局/配置类放宽。
- 把未覆盖代码作为风险清单，而不是数字游戏。

**评分维度**：
- 指标解释（40%）：能清晰区分行/分支/函数/语句覆盖
- 价值认知（30%）：能说明覆盖率不是质量本身
- 阈值设计（30%）：能给出合理阈值与增量覆盖策略

**常见错误**：
- 把 100% 覆盖率当作唯一目标。
- 为了凑覆盖率写无断言测试。
- 只关注行覆盖，忽略分支覆盖。

**延伸追问**：
- 如何防止“为了覆盖率而测试”？
- 增量覆盖率怎么在 CI 里实现？

**相关题目**：
- [FB-28-CO-P-018 测试覆盖率的陷阱](#FB-28-CO-P-018)
- [FB-28-EN-P-024 质量门禁设计](#FB-28-EN-P-024)

**参考资源**：
- [Istanbul - Coverage Reports](https://istanbul.js.org/)
- [Google Testing Blog - Measuring Coverage](https://testing.googleblog.com/2014/07/measuring-coverage-at-google.html)

**口头回答版**：
> 覆盖率常见有行覆盖、分支覆盖、函数覆盖、语句覆盖。分支覆盖比行覆盖更能发现逻辑遗漏，因为一行 if 可能包含多个条件。覆盖率不是越高越好，它是看测试有没有跑到这段代码，不等于代码就是对的。我见过为了 100% 覆盖写一堆没断言的测试，那叫自欺欺人。一般我会给核心模块设高一点的阈值，更看重新增代码的分支覆盖。

---

## 进阶题（8 道）{#advanced}

<a id="FB-28-CO-A-009"></a>
### FB-28-CO-A-009：前端测试框架如何选型？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：测试策略、Jest、Vitest、选型、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
假设你要为一个新的中后台前端项目选择测试框架，请说明单元测试和 E2E 测试的选型思路，并给出推荐理由。

**参考答案**：

**核心要点**：测试框架选型应基于团队技术栈、构建工具、测试目标、维护成本四个维度综合评估，而不是追求最新工具。

**详细解释**：

单元测试选型维度：

| 维度 | 考虑点 | 推荐倾向 |
|------|--------|----------|
| 构建工具 | Vite / Webpack / esbuild | Vite 项目优先 Vitest |
| 生态与迁移 | 存量用例、插件依赖 | 大量 Jest 用例可保留 Jest |
| ESM 支持 | 是否需要原生 ESM | Vitest/Node Test Runner 更友好 |
| TypeScript | 是否需要额外 transform | Vitest 原生，Jest 需 ts-jest/swc |
| 并行能力 | 大仓库需要 shard/worker | Vitest 内置多线程体验好 |

E2E 选型维度：

| 工具 | 优势 | 劣势 | 适用场景 |
|------|------|------|----------|
| Cypress | 实时调试、生态成熟、API 友好 | 单线程、跨浏览器需付费、iframe 支持弱 | 中后台、调试体验优先 |
| Playwright | 多浏览器原生、并行强、自动等待稳定、trace 诊断强 | 生态相对新 | 复杂场景、多端一致性 |
| Puppeteer | Chrome DevTools 协议、轻量 | 只支持 Chromium、维护成本上升 | Chrome 扩展、爬虫、PDF |

示例决策：

```markdown
项目背景：Vite + React + TypeScript 中后台
决策：
- 单元测试：Vitest + React Testing Library + jsdom
- E2E：Playwright（多浏览器 + 并行 + trace）
- Mock：MSW 统一处理 API
```

**最佳实践**：
- 先定测试策略，再选工具；避免为工具改流程。
- 保持团队技术栈统一，减少心智负担。
- 选型后制定一套最小可运行的测试模板和示例。

**评分维度**：
- 选型维度全面性（40%）：能从技术栈、目标、成本等维度分析
- 工具对比深度（30%）：能说出 Jest/Vitest、Cypress/Playwright 的核心差异
- 场景匹配（30%）：能根据项目背景给出合理方案

**常见错误**：
- 盲目追新，忽略团队学习成本和存量用例。
- 只选一个工具覆盖所有测试层级。
- 忽略 E2E 的调试、稳定性、并行能力差异。

**延伸追问**：
- 如果项目需要从 Jest 迁移到 Vitest，你会怎么评估 ROI？
- Playwright 的 auto-waiting 机制如何提升测试稳定性？

**相关题目**：
- [FB-28-CO-B-003 Jest 与 Vitest 的区别](#FB-28-CO-B-003)
- [FB-28-CO-A-010 Cypress 与 Playwright 的差异](#FB-28-CO-A-010)

**参考资源**：
- [Vitest 官方文档 - Why Vitest](https://vitest.dev/guide/why.html)
- [Playwright vs Cypress](https://playwright.dev/docs/why-playwright)

**口头回答版**：
> 选型我会先看技术栈和构建工具：Vite 项目我倾向 Vitest，因为配置少、对 ESM 和 TS 友好；如果是 Webpack 老项目且有很多 Jest 用例，就没必要硬迁。E2E 方面，Cypress 调试体验好、生态成熟，但单线程；Playwright 多浏览器原生支持、并行和 trace 很强。中后台 Vite 项目我通常选 Vitest + Playwright，API Mock 用 MSW 统一管。

---

<a id="FB-28-CO-A-010"></a>
### FB-28-CO-A-010：Cypress 与 Playwright 有什么核心差异？如何选型？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：Cypress、Playwright、E2E、自动化、测试框架
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比 Cypress 与 Playwright 在架构、运行方式、稳定性、生态等方面的差异，并给出选型建议。

**参考答案**：

**核心要点**：Cypress 采用在浏览器内运行测试的架构，调试体验优秀；Playwright 采用 out-of-process 多浏览器协议，并行和跨浏览器能力更强。

**详细解释**：

| 维度 | Cypress | Playwright |
|------|---------|------------|
| 架构 | 测试代码在浏览器内与 App 同域执行 | 测试代码在 Node 进程，通过协议驱动浏览器 |
| 浏览器支持 | Chromium/Firefox/WebKit（部分需商业版） | Chromium/Firefox/WebKit 原生支持 |
| 并发 | 单线程 inside browser，文件级并行 | 进程级并行，worker 数量可配 |
| 自动等待 | 有，但部分场景需显式等待 | 基于 actionability checks 的自动重试 |
| 跨域/多标签 | 历史上有较多限制 | 原生支持多标签、多 origin |
| iframe | 支持较弱 | 支持较好 |
| 调试 | 时间旅行、截图、视频、API 友好 | Trace viewer、network/UI log |
| 生态 | 插件、Dashboard 成熟 | 快速增长，官方工具链完整 |
| CI 性能 | 文件级并行，多机器需 Orchestration | 单机即可高并行 |

示例：Playwright 并行配置

```ts
// playwright.config.ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  workers: process.env.CI ? 4 : undefined,
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
});
```

**最佳实践**：
- 重视调试体验和团队熟悉度选 Cypress。
- 需要多浏览器、高并行、复杂流程选 Playwright。
- 新项目更推荐 Playwright，长期维护和 CI 成本更优。

**评分维度**：
- 架构差异（40%）：能说明 in-browser vs out-of-process 的区别
- 稳定性与并发（30%）：能对比自动等待、并行能力
- 选型建议（30%）：能根据场景给出明确选择

**常见错误**：
- 认为 Cypress 天然支持所有浏览器并行。
- 忽略 Cypress 跨域/iframe 的历史限制。
- 只根据 popularity 选型而不看场景。

**延伸追问**：
- Playwright 的 auto-waiting 具体是怎么实现的？
- Cypress 组件测试和 Playwright 组件测试有什么区别？

**相关题目**：
- [FB-28-CO-A-009 前端测试框架选型](#FB-28-CO-A-009)
- [FB-28-PE-P-019 提升 E2E 测试稳定性](#FB-28-PE-P-019)

**参考资源**：
- [Cypress Architecture](https://docs.cypress.io/guides/overview/why-cypress#Architecture)
- [Playwright - Actionability](https://playwright.dev/docs/actionability)

**口头回答版**：
> Cypress 的测试代码是跑在浏览器里的，调试体验很好，有时间旅行；但它主要是单线程，跨域和多标签 historically 麻烦一点。Playwright 是 Node 进程通过协议控制浏览器，天生支持 Chromium、Firefox、WebKit，单机并行能力强，自动等待也更稳。如果团队很熟 Cypress、调试体验优先可以选它；新项目或需要多端一致性我倾向 Playwright。

---

<a id="FB-28-CO-A-011"></a>
### FB-28-CO-A-011：什么是契约测试？前端为什么需要它？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：契约测试、Pact、API、前后端协作、测试策略
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释契约测试（Contract Testing）的概念，并说明它在前后端分离项目中的价值、典型流程和常用工具。

**参考答案**：

**核心要点**：契约测试通过验证消费者与提供者之间的契约（接口结构、字段、状态码）来提前发现集成问题，避免依赖真实后端或 E2E 测试。

**详细解释**：

为什么需要契约测试：

- 前后端并行开发时，字段变更经常导致联调失败。
- E2E 测试依赖真实环境，维护成本高、反馈慢。
- 集成测试可以 Mock 后端，但无法保证 Mock 与真实后端一致。
- 契约测试把接口约定固化为可执行的测试，任何一方破坏契约立即暴露。

典型流程（消费者驱动契约，CDC）：

```text
1. 前端（消费者）定义期望：请求/响应结构、字段类型、状态码
2. 使用 Pact 生成契约文件（JSON）
3. 契约提交到 Pact Broker 共享
4. 后端（提供者）拉取契约并验证是否满足
5. CI 中任何一方破坏契约即失败
```

示例：Pact 消费者测试

```js
import { Pact } from '@pact-foundation/pact';

const provider = new Pact({
  consumer: 'web-app',
  provider: 'user-service',
  port: 1234,
});

test('get user by id', async () => {
  await provider.addInteraction({
    state: 'user with id 1 exists',
    uponReceiving: 'a request for user 1',
    withRequest: { method: 'GET', path: '/users/1' },
    willRespondWith: {
      status: 200,
      body: {
        id: 1,
        name: like('Alice'),
        email: like('alice@example.com'),
      },
    },
  });

  const user = await fetchUser(1); // 调用本地 Mock Server
  expect(user.name).toBe('Alice');
});
```

**最佳实践**：
- 优先对核心、高频、易变的接口做契约测试。
- 把契约文件纳入版本控制或 Pact Broker。
- CI 中设置“能否部署”门禁，如 Pact 的 can-i-deploy。

**评分维度**：
- 概念理解（40%）：能说清契约测试的定义和 CDC 流程
- 价值阐述（30%）：能说明与 E2E、集成测试的区别与互补
- 工具/示例（30%）：能使用 Pact 等工具给出示例

**常见错误**：
- 把契约测试当成接口全量功能测试。
- 忽视提供者验证，只做消费者端生成契约。
- 试图用契约测试替代单元测试或 E2E。

**延伸追问**：
- 契约测试与 OpenAPI/Swagger 校验有什么关系？
- 如果后端需要删除一个字段，契约测试如何推动沟通？

**相关题目**：
- [FB-28-CO-B-002 单元/集成/E2E 区别](#FB-28-CO-B-002)
- [FB-28-SD-R-025 设计前端质量保障体系](#FB-28-SD-R-025)

**参考资源**：
- [Pact 官方文档](https://docs.pact.io/)
- [Martin Fowler - Consumer-Driven Contracts](https://martinfowler.com/articles/consumer-driven-contracts.html)

**口头回答版**：
> 契约测试就是前后端先把接口约定写下来，变成可执行的测试。前端作为消费者定义我期望的返回结构，后端去验证它能不能满足。这样字段一改就能在 CI 里发现，不用等到联调或 E2E 才报错。常用工具是 Pact，流程是前端写消费者测试生成契约文件，放到 Pact Broker，后端拉去验证。它不能替代单元测试，但能大幅减少前后端集成问题。

---

<a id="FB-28-CO-A-012"></a>
### FB-28-CO-A-012：视觉回归测试的原理与实践是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：视觉回归、Chromatic、Percy、UI 测试、Storybook
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释视觉回归测试（Visual Regression Testing）的原理、适用场景，并说明如何在前端组件库中落地。

**参考答案**：

**核心要点**：视觉回归测试通过对比页面/组件截图的像素差异，发现 UI 走样、样式回归、主题错误等常规测试难以捕捉的问题。

**详细解释**：

工作原理：

1. **基线截图**：在主干或指定分支生成标准截图。
2. **对比截图**：在 MR/PR 或发布前对同一组件/页面截图。
3. **差异检测**：像素级 diff，标记变化区域。
4. **人工确认**：评审差异，接受为新基线或标记为 bug。

适用场景：

- 组件库主题、Token 变更。
- CSS 改动可能影响多页面布局。
- 国际化、暗色模式、不同浏览器渲染差异。
- 复杂图表、Canvas、SVG 的可视化结果。

常用工具：

| 工具 | 特点 |
|------|------|
| Chromatic | 与 Storybook 深度集成，组件级截图 |
| Percy | 支持多浏览器/响应式，CI 集成方便 |
| Applitools | AI 辅助差异判断，支持复杂视觉场景 |
| Playwright | 内置 screenshot + pixelmatch，可自研 |

示例：Storybook + Chromatic

```ts
// Button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
  component: Button,
  parameters: {
    chromatic: { disableSnapshot: false },
  },
};
export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = { args: { variant: 'primary', children: 'Submit' } };
export const Disabled: Story = { args: { disabled: true, children: 'Submit' } };
```

**最佳实践**：
- 先覆盖核心组件和关键页面，避免全量截图导致成本爆炸。
- 配合设计 Token 和主题切换做矩阵截图。
- 对动态内容（时间、随机数）进行 mask 或 stub。
- 把视觉回归作为 MR 评审的一部分，而非仅依赖自动化判定。

**评分维度**：
- 原理理解（40%）：能说清基线、对比、diff、确认流程
- 场景与工具（30%）：能说明适用场景并列举工具
- 落地实践（30%）：能提到 Storybook、mask、阈值、人工确认

**常见错误**：
- 用视觉回归替代功能测试。
- 对大量动态内容直接截图导致误报。
- 忽略基线维护，导致差异累积。

**延伸追问**：
- 如何处理字体加载、动画导致的视觉抖动？
- 视觉回归测试的成本和收益如何平衡？

**相关题目**：
- [FB-28-CO-A-011 契约测试](#FB-28-CO-A-011)
- [FB-28-SD-R-026 微前端/Monorepo 测试策略](#FB-28-SD-R-026)

**参考资源**：
- [Chromatic 官方文档](https://www.chromatic.com/)
- [Percy 官方文档](https://percy.io/)

**口头回答版**：
> 视觉回归测试就是给页面或组件截图，和基线对比像素差异，发现样式走样。它特别适合组件库主题改动、CSS 大改、暗色模式这种普通断言测不到的场景。工具上 Storybook + Chromatic 很常见，Playwright 也能自研截图对比。要注意对动态内容做 mask，比如时间、随机图，不然全是误报。它不能替代功能测试，一般作为 MR 评审的辅助。

---

<a id="FB-28-CO-A-013"></a>
### FB-28-CO-A-013：如何设计可测试性良好的前端代码？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：可测试性、依赖注入、单一职责、设计模式、单元测试
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明什么是可测试性（Testability），并给出前端代码中提升可测试性的常见设计原则与代码示例。

**参考答案**：

**核心要点**：可测试性是指代码能够被方便、稳定、快速地验证的程度。好的可测试性通常来自清晰的职责边界、可控的依赖和可观察的输出。

**详细解释**：

提升可测试性的原则：

| 原则 | 说明 | 反例 |
|------|------|------|
| 单一职责 | 一个模块只负责一件事 | 一个组件既管 UI 又管数据请求又管埋点 |
| 依赖注入 | 依赖从外部传入，而非内部硬编码 | 函数内部直接 `fetch('/api/...')` |
| 避免全局状态 | 减少隐式依赖和时间耦合 | 测试顺序影响结果 |
| 纯函数优先 | 相同输入永远得到相同输出 | 结果依赖 `Date.now()` 或随机数 |
| 可观察输出 | 通过返回值、回调、DOM 暴露结果 | 副作用散落无断言 |

示例：依赖注入改造

```ts
// 可测试性差：依赖内部直接 fetch
export async function getUserName() {
  const res = await fetch('/api/user');
  const data = await res.json();
  return data.name;
}

// 可测试性好：注入请求函数
export async function getUserName(fetchUser: () => Promise<{ name: string }>) {
  const data = await fetchUser();
  return data.name;
}

// 测试
import { getUserName } from './user';

test('returns user name', async () => {
  const result = await getUserName(async () => ({ name: 'Alice' }));
  expect(result).toBe('Alice');
});
```

示例：使用 Port/Adapter 隔离副作用

```ts
// ports.ts
export interface Logger {
  log: (msg: string) => void;
}

// service.ts
export function createOrder(items: string[], logger: Logger) {
  logger.log(`creating order: ${items.join(',')}`);
  // ...
}

// test
test('logs order creation', () => {
  const logs: string[] = [];
  createOrder(['book'], { log: (m) => logs.push(m) });
  expect(logs).toContain('creating order: book');
});
```

**最佳实践**：
- 把业务逻辑从 UI 框架中剥离，优先写成纯函数。
- 用 MSW 统一管理网络依赖，而不是每个测试单独 Mock。
- 避免在组件内部直接引用全局单例。

**评分维度**：
- 原则理解（40%）：能说出单一职责、依赖注入、纯函数等
- 代码示例（30%）：能给出前后对比的可运行示例
- 测试收益（30%）：能说明可测试性对稳定性、速度的影响

**常见错误**：
- 认为可测试性只是“多写测试”。
- 用大量私有方法和复杂闭包隐藏状态。
- 测试中过度使用 `jest.spyOn` 修改被测对象内部。

**延伸追问**：
- 如何处理 React Hook 中的外部依赖？
- 可测试性与封装性是否冲突？

**相关题目**：
- [FB-28-CO-B-004 好的单元测试特征](#FB-28-CO-B-004)
- [FB-28-CD-A-016 手写测试数据工厂](#FB-28-CD-A-016)

**参考资源**：
- [Google Testing Blog - Testability](https://testing.googleblog.com/2014/02/testability-is-testability.html)
- [Growing Object-Oriented Software Guided by Tests](http://www.growing-object-oriented-software.com/)

**口头回答版**：
> 可测试性就是代码容不容易测。我一般会从几个原则入手：单一职责，一个模块别干太多事；依赖注入，把 fetch、logger 这类东西从外部传进来，不要内部硬编码；尽量写纯函数，同样输入同样输出；少用全局状态。这样单元测试写起来快，Mock 也少，重构的时候也安心。

---

<a id="FB-28-CO-A-014"></a>
### FB-28-CO-A-014：TDD 与 BDD 有什么区别？如何实践？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：TDD、BDD、测试驱动、行为驱动、敏捷
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 TDD（测试驱动开发）与 BDD（行为驱动开发）的核心理念、工作流程和适用场景，并说明它们在前端如何落地。

**参考答案**：

**核心要点**：TDD 关注“如何通过测试驱动正确实现”，BDD 关注“如何用业务语言描述行为并驱动协作”。

**详细解释**：

TDD 流程（Red-Green-Refactor）：

```text
1. Red：写一个会失败的测试，明确期望行为
2. Green：写最少代码让测试通过
3. Refactor：重构代码，保持测试通过
```

BDD 流程（Given-When-Then）：

```text
Given 初始上下文
When  用户执行某个动作
Then  系统应产生什么结果
```

对比：

| 维度 | TDD | BDD |
|------|-----|-----|
| 关注点 | 代码正确性 | 业务行为与协作 |
| 表达语言 | 技术术语 | 业务术语（Given/When/Then） |
| 参与者 | 开发者 | 产品、测试、开发 |
| 测试粒度 | 单元测试为主 | 可延伸至单元、集成、E2E |
| 典型工具 | Jest、Vitest、xUnit | Cucumber、Jest 的 describe/it |

前端落地示例：

```ts
// TDD：先写测试，再实现 discount
test('VIP 用户享受 9 折', () => {
  expect(calculateDiscount(100, 'vip')).toBe(90);
});

export function calculateDiscount(amount: number, level: string) {
  return level === 'vip' ? amount * 0.9 : amount;
}
```

```ts
// BDD：用业务语言表达
import { describe, it, expect } from 'vitest';
import { addToCart } from './cart';

describe('购物车', () => {
  it('当用户把商品加入购物车时，购物车数量应增加', () => {
    const cart = addToCart([], { id: 1, name: 'Book' });
    expect(cart).toHaveLength(1);
  });
});
```

**最佳实践**：
- TDD 适合算法、工具函数、状态机等确定性逻辑。
- BDD 适合需求澄清、跨职能协作、E2E 场景。
- 不要拘泥于形式，关键是测试先行和持续反馈。

**评分维度**：
- 理念区分（40%）：能准确区分 TDD 与 BDD 的关注点
- 流程掌握（30%）：能说明 Red-Green-Refactor 和 Given-When-Then
- 落地能力（30%）：能给出前端代码示例并说明适用场景

**常见错误**：
- 把 TDD 等同于“先写测试后写代码”而忽略重构阶段。
- 把 BDD 当成只写 E2E 测试。
- 在 UI 频繁变动的早期强行 TDD，导致测试大量返工。

**延伸追问**：
- TDD 是否适合所有前端场景？什么时候不适合？
- BDD 如何避免变成“用自然语言写代码”的形式主义？

**相关题目**：
- [FB-28-CO-B-004 好的单元测试特征](#FB-28-CO-B-004)
- [FB-28-CO-A-013 可测试性设计](#FB-28-CO-A-013)

**参考资源**：
- [Test Driven Development by Example](https://www.oreilly.com/library/view/test-driven-development/0321146530/)
- [BDD in Action](https://www.manning.com/books/bdd-in-action)

**口头回答版**：
> TDD 是测试驱动开发，流程是 Red-Green-Refactor：先写一个 failing test，再写最少代码让它过，最后重构。BDD 是行为驱动开发，用 Given-When-Then 这种业务语言描述系统行为，让产品、测试、开发都能看懂。TDD 更适合算法和工具函数，BDD 更适合需求澄清和 E2E。前端落地时我会结合：核心逻辑用 TDD，用户故事用 BDD 描述。

---

<a id="FB-28-EN-A-015"></a>
### FB-28-EN-A-015：如何设计一条 CI 中的质量流水线？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障、12 CI/CD
**标签**：CI、流水线、质量门禁、自动化、ESLint
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一条适合前端项目的 CI 质量流水线，说明阶段划分、质量门禁和失败处理策略。

**参考答案**：

**核心要点**：一条好的前端 CI 流水线应从快到慢、从静态到动态、从本地到集成，尽早发现问题，并设置明确的质量门禁。

**详细解释**：

推荐阶段：

```text
检出代码
  → 依赖安装（缓存 node_modules / pnpm-store）
  → 代码风格与静态检查（Prettier/ESLint/Stylelint/TypeScript）
  → 单元测试 + 覆盖率（Jest/Vitest）
  → 构建产物（Build）
  → 集成测试 / 组件测试（可选）
  → E2E 测试（可选，按变更范围）
  → 产物上传 / 部署预览
```

质量门禁示例：

| 阶段 | 门禁 | 失败策略 |
|------|------|----------|
| Lint | ESLint 0 error，warn 可设阈值 | 立即失败 |
| Type Check | `tsc --noEmit` 无错误 | 立即失败 |
| 单元测试 | 全量通过，增量分支覆盖 ≥ 80% | 立即失败 |
| 构建 | 构建成功、产物大小未暴涨 | 立即失败 |
| E2E | 核心流程通过 | 可重试后失败 |

示例：GitHub Actions 流水线片段

```yaml
name: Quality Gate
on: [pull_request]
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm type-check
      - run: pnpm test:unit --coverage
      - run: pnpm build
      - run: pnpm test:e2e
```

**最佳实践**：
- 静态检查放在最前面，失败成本低。
- 单元测试并行执行，利用 shard 加速大仓库。
- 使用 lint-staged + husky 在本地预检，减少 CI 失败。
- E2E 失败可自动重试，并保存 trace/video 便于诊断。

**评分维度**：
- 阶段设计（40%）：能从静态检查到测试到构建合理排序
- 质量门禁（30%）：能给出具体阈值和失败策略
- 工程化细节（30%）：能提到缓存、并行、本地预检、产物诊断

**常见错误**：
- 把 E2E 放在最前面，导致反馈极慢。
- 只跑测试不卡覆盖率，质量门禁形同虚设。
- 不缓存依赖，每次 CI 重新安装。

**延伸追问**：
- 大仓库如何加速单元测试？
- CI 中如何处理 flaky test？

**相关题目**：
- [FB-28-CO-B-006 ESLint 与 Prettier 的区别](#FB-28-CO-B-006)
- [FB-28-EN-P-024 质量门禁设计](#FB-28-EN-P-024)

**参考资源**：
- [GitHub Actions 文档](https://docs.github.com/en/actions)
- [Trunk-Based Development - CI](https://trunkbaseddevelopment.com/)

**口头回答版**：
> 我会把 CI 流水线从快到慢排：先装依赖并缓存，然后跑 Prettier、ESLint、TypeScript 这些静态检查，最快发现低级错误；接着跑单元测试并卡覆盖率；再构建；最后才是 E2E。每个阶段都设门禁，比如 ESLint 0 error、分支覆盖 80%、构建成功。E2E 不稳定可以重试并保留截图视频。本地再用 lint-staged 预检，减少 CI 排队失败。

---

<a id="FB-28-CD-A-016"></a>
### FB-28-CD-A-016：手写一个测试数据工厂与 API Mock 封装

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：测试数据、Mock、MSW、工厂模式、单元测试
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请手写一个可复用的测试数据工厂（Factory）和一个基于 MSW 的 API Mock 封装，使得测试代码不依赖真实后端且数据构建灵活。

**参考答案**：

**核心要点**：测试数据工厂通过默认值 + 覆盖机制快速构造合法对象；MSW 封装将 API Mock 集中管理，保证测试稳定可维护。

**详细解释**：

Factory 实现：

```ts
// factories/user.ts
import { faker } from '@faker-js/faker';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user';
}

export function createUser(overrides: Partial<User> = {}): User {
  return {
    id: faker.string.uuid(),
    name: faker.person.fullName(),
    email: faker.internet.email(),
    role: 'user',
    ...overrides,
  };
}

// 使用
const admin = createUser({ role: 'admin', name: 'Alice' });
const users = Array.from({ length: 10 }, () => createUser());
```

MSW 封装：

```ts
// mocks/handlers/users.ts
import { http, HttpResponse } from 'msw';
import { createUser } from '../../factories/user';

export const userHandlers = [
  http.get('/api/users', () => {
    return HttpResponse.json({ data: [createUser(), createUser()] });
  }),

  http.get('/api/users/:id', ({ params }) => {
    return HttpResponse.json({
      data: createUser({ id: params.id as string }),
    });
  }),

  http.post('/api/users', async ({ request }) => {
    const payload = await request.json();
    return HttpResponse.json({ data: createUser(payload as Partial<User>) }, { status: 201 });
  }),
];
```

测试中使用：

```ts
// test/setup.ts
import { setupServer } from 'msw/node';
import { userHandlers } from './mocks/handlers/users';

export const server = setupServer(...userHandlers);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());
```

覆盖特定场景：

```ts
test('shows empty state when no users', async () => {
  server.use(
    http.get('/api/users', () => HttpResponse.json({ data: [] }))
  );
  render(<UserList />);
  expect(await screen.findByText('No users')).toBeInTheDocument();
});
```

**最佳实践**：
- Factory 只负责数据构造，不负责业务状态。
- MSW 处理器按领域拆分，集中管理而非散落在测试里。
- 每个测试只覆盖自己需要的行为，用 `server.use` 局部覆盖。

**评分维度**：
- Factory 设计（40%）：能写出默认值 + 覆盖的灵活工厂
- MSW 封装（40%）：能正确设置 server、handlers、resetHandlers
- 可维护性（20%）：能按领域拆分处理器，避免测试内重复 Mock

**常见错误**：
- Factory 返回的数据与真实接口字段不一致。
- MSW handler 未重置，导致测试间互相污染。
- 每个测试都手写完整的 Mock 响应。

**延伸追问**：
- 如何保证 Factory 数据与后端 schema 同步？
- 测试数据工厂和 fixture 文件各有什么优劣？

**相关题目**：
- [FB-28-CO-A-013 可测试性设计](#FB-28-CO-A-013)
- [FB-28-SD-R-028 大规模 E2E 测试并行与稳定性](#FB-28-SD-R-028)

**参考资源**：
- [MSW 官方文档](https://mswjs.io/)
- [faker-js 官方文档](https://fakerjs.dev/)

**口头回答版**：
> 手写测试数据工厂就是给一个对象提供默认值，同时允许传入字段覆盖，比如 createUser 默认生成随机 id、name、email，但我可以传 { role: 'admin' } 得到管理员。API Mock 我用 MSW，把所有 handler 按领域拆到单独文件，测试 setup 里启动 server，每个测试后用 resetHandlers 清状态。这样测试不依赖真实后端，数据构造也灵活，还能局部覆盖某个接口返回空数组或错误。

---

## 深入题（8 道）{#proficient}

<a id="FB-28-SS-P-017"></a>
### FB-28-SS-P-017：如何处理代码评审中的分歧？

**题型**：软技能题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：代码评审、软技能、团队协作、沟通、技术决策
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
在代码评审中，如果评审者提出一条修改建议，但作者认为当前实现更优，双方僵持不下，你会如何处理？

**参考答案**：

**核心要点**：代码评审分歧应以代码质量和项目目标为导向，通过聚焦事实、引入标准、升级决策来化解，而不是演变为个人争论。

**详细解释**：

处理步骤：

1. **回到事实**：用具体代码、数据或规范说话，避免主观判断。
   - “这里的圈复杂度是 15，项目规范要求 ≤10。”
   - “这个实现没有处理空数组边界，测试用例 X 会失败。”

2. **明确影响**：讨论改动对用户、维护成本、性能、安全的影响。
   - 如果影响小且可后续优化，可记录 TODO。
   - 如果影响大，应坚持修改。

3. **寻找中间方案**：
   - 提取公共函数而非完全重写。
   - 加注释、补测试、改命名，保留核心思路。

4. **引入第三方**：
 - 在小型团队可直接语音/会议快速对齐。
   - 在大型团队可引入 tech lead 或架构师做最终决策。

5. **升级机制**：
   - 使用 MR 评论的 “Resolve” 标记达成共识。
   - 对重大争议形成 ADR（Architecture Decision Record），避免反复争论。

示例回复：

```markdown
@author 我理解你当前实现性能更好。不过从可维护性看，这段逻辑和 A 模块重复，
如果后续需求变化需要同时改两处，风险较高。建议先抽一个公共函数，
如果担心性能，我们可以在抽离后补一个基准测试对比，你看可以吗？
```

**最佳实践**：
- 评审意见要区分 “必须改”（阻塞）和 “建议改”（非阻塞）。
- 避免在评论中使用 “你错了”，改为 “这段代码可能会……”。
- 记录团队评审规范和常见决策，减少重复争议。

**评分维度**：
- 沟通策略（40%）：能否体现建设性、聚焦问题而非人
- 决策机制（30%）：能否提到规范、数据、升级路径
- 团队视角（30%）：能否平衡代码质量、进度和成员成长

**常见错误**：
- 坚持己见导致僵持，阻塞合并。
- 为了避免冲突直接通过，留下技术债。
- 把技术分歧升级为人际矛盾。

**延伸追问**：
- 如果 tech lead 也拿不准，你会怎么决策？
- 如何在团队中建立评审文化，减少分歧？

**相关题目**：
- [FB-28-CO-B-005 代码评审关注哪些方面](#FB-28-CO-B-005)
- [FB-28-SS-R-030 Bug 管理与复盘机制](#FB-28-SS-R-030)

**参考资源**：
- [Google Code Review - How to Handle Reviewer Comments](https://google.github.io/eng-practices/review/reviewer/comments.html)
- [The Art of Giving and Receiving Code Reviews](https://www.alexkras.com/the-art-of-giving-and-receiving-code-reviews/)

**口头回答版**：
> 遇到分歧我一般会先把讨论拉回事实：代码规范怎么说、有没有具体 bug、性能数据怎么样。然后评估影响，如果是小问题可以记 TODO，影响大就要改。再去找中间方案，比如抽公共函数而不是重写。如果还是僵持，就请 tech lead 或架构师拍板，并把结论形成 ADR。关键是就事论事，避免人身攻击，评审意见要分清楚阻塞和非阻塞。

---

<a id="FB-28-CO-P-018"></a>
### FB-28-CO-P-018：测试覆盖率有哪些常见陷阱？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：覆盖率、测试质量、单元测试、度量、质量门禁
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明把覆盖率当作质量目标时容易陷入的陷阱，并给出正确的使用方式。

**参考答案**：

**核心要点**：覆盖率只能证明代码被执行过，不能证明代码行为正确；追求数字容易导致无意义测试和虚假安全感。

**详细解释**：

常见陷阱：

| 陷阱 | 说明 | 示例 |
|------|------|------|
| 100% 崇拜 | 为未覆盖行补无断言测试 | `expect(fn()).toBeDefined()` |
| 只看行覆盖 | 忽略分支/条件覆盖 | `if (a && b)` 只测 a=true,b=true |
| 忽略断言质量 | 测试执行了但无有效断言 | 只调用函数，不验证结果 |
| 覆盖无价值代码 | 对简单 getter、常量、类型定义要求覆盖 | 大量时间花在低风险代码 |
| 数字攀比 | 团队之间比较覆盖率 | 不同模块风险不同，不能一刀切 |
| 静态分支不可达 | 为防御性分支硬凑测试 | `if (!env) throw` 在正常 CI 难触发 |

正确用法：

1. **分层阈值**：核心模块 > 业务模块 > UI/配置。
2. **增量覆盖优先**：MR 要求新增代码分支覆盖 ≥ 80%。
3. **关注未覆盖原因**：是真的不可达，还是遗漏？
4. **结合变异测试（Mutation Testing）**：验证测试是否能发现代码改动。
5. **把覆盖率作为风险雷达，而非目标本身**。

示例：无意义测试 vs 有意义测试

```ts
// 无意义：只执行，不断言
function add(a: number, b: number) { return a + b; }
test('add runs', () => { add(1, 2); });

// 有意义：验证行为
function add(a: number, b: number) { return a + b; }
test('add returns sum of two numbers', () => {
  expect(add(1, 2)).toBe(3);
  expect(add(-1, 1)).toBe(0);
  expect(add(0, 0)).toBe(0);
});
```

**最佳实践**：
- 在 CI 中同时展示行覆盖、分支覆盖、函数覆盖。
- 对核心模块设定分支覆盖目标，UI 展示层可放宽。
- 使用 Stryker 等变异测试工具定期校验测试有效性。

**评分维度**：
- 陷阱识别（40%）：能说出 4 个以上陷阱
- 正确度量（30%）：能提出分层阈值、增量覆盖、变异测试
- 代码示例（30%）：能用对比示例说明无意义与有意义测试

**常见错误**：
- 把覆盖率作为 KPI，导致测试质量下降。
- 只关注全量覆盖率，不关注新增代码。
- 认为覆盖率高就等于 bug 少。

**延伸追问**：
- 如何防止团队“刷覆盖率”？
- 变异测试的原理是什么？前端如何落地？

**相关题目**：
- [FB-28-CO-B-008 测试覆盖率指标](#FB-28-CO-B-008)
- [FB-28-EN-P-024 质量门禁设计](#FB-28-EN-P-024)

**参考资源**：
- [Test Coverage is a Useless Metric](https://blog.ploeh.dk/2019/03/18/test-coverage-is-a-useless-metric/)
- [Stryker Mutator](https://stryker-mutator.io/)

**口头回答版**：
> 覆盖率最大的陷阱是大家把它当质量目标。你写个测试调用函数但不断言，覆盖率也能上去，但测了个寂寞。还有人只看行覆盖，忽略分支覆盖；或者为了 100% 去给 getter、常量补测试。正确做法是覆盖率当风险雷达：核心模块分支覆盖要求高，新增代码优先卡增量覆盖，同时关注未覆盖的原因。还可以用变异测试看看你的测试能不能真的发现代码被改坏。

---

<a id="FB-28-PE-P-019"></a>
### FB-28-PE-P-019：如何提升 E2E 测试的稳定性？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：E2E、Playwright、稳定性、自动等待、Flaky Test
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请分析 E2E 测试不稳定（Flaky）的常见原因，并给出系统性的治理方案。

**参考答案**：

**核心要点**：E2E 测试不稳定主要源于非确定性等待、动态内容、资源竞争和环境差异；应通过自动等待、稳定选择器、隔离数据和重试机制综合治理。

**详细解释**：

常见不稳定原因：

| 原因 | 表现 | 对策 |
|------|------|------|
| 硬编码等待 | `sleep(1000)` 导致超时或提前 | 使用框架自动等待或显式条件 |
| 动态内容 | 列表、图表、广告位随机变化 | 用 data-testid、mock 数据、mask |
| 竞态条件 | 先点击后断言，元素尚未就绪 | 自动等待元素可交互 |
| 测试数据冲突 | 多个测试共用账号/订单 | 每个测试独立造数据、清理 |
| 环境差异 | 分辨率、时区、语言、浏览器 | 统一配置、矩阵覆盖 |
| 外部依赖 | 第三方服务、CDN 波动 | Mock 或 stub 外部依赖 |

Playwright 稳定性实践：

```ts
// 1. 优先使用 data-testid，避免依赖文案
await page.click('[data-testid="submit-button"]');

// 2. 使用 web-first 断言，自动重试
await expect(page.locator('[data-testid="success"]')).toBeVisible();

// 3. 用测试步骤隔离
import { test } from '@playwright/test';

test('checkout flow', async ({ page }) => {
  await test.step('login', async () => { /* ... */ });
  await test.step('add to cart', async () => { /* ... */ });
  await test.step('pay', async () => { /* ... */ });
});

// 4. 失败重试 + trace
// playwright.config.ts
export default defineConfig({
  retries: process.env.CI ? 2 : 0,
  use: { trace: 'on-first-retry' },
});
```

综合治理方案：

1. **选择器策略**：统一使用 `data-testid`，禁用易变属性。
2. **数据策略**：每个测试用唯一账号/数据，结束后清理。
3. **等待策略**：全部使用自动等待和 web-first 断言。
4. **诊断策略**：失败自动截图、录屏、保留 trace 和 console 日志。
5. **度量策略**：记录 flaky 率，定期清理 top flaky 测试。

**最佳实践**：
- 不稳定测试立即隔离或标记，避免污染整体结果。
- 不要在测试里写 `setTimeout`。
- 对关键页面做视觉/网络请求 Mock，减少外部波动。

**评分维度**：
- 原因分析（40%）：能列出 4 类以上不稳定原因
- 技术对策（30%）：能给出自动等待、data-testid、独立数据等具体方案
- 治理体系（30%）：能提到 flaky 率度量、重试、诊断、隔离

**常见错误**：
- 用 `sleep` 或固定等待解决时序问题。
- 通过选择文案定位元素，导致国际化后失败。
- 多个测试共用账号导致状态互相影响。

**延伸追问**：
- 如果某个测试反复不稳定，但查不出原因，你会怎么处理？
- Playwright 的 auto-waiting 与 Cypress 的 retry 有什么区别？

**相关题目**：
- [FB-28-CO-A-010 Cypress 与 Playwright 差异](#FB-28-CO-A-010)
- [FB-28-SD-R-028 大规模 E2E 测试并行与稳定性](#FB-28-SD-R-028)

**参考资源**：
- [Playwright - Auto-waiting](https://playwright.dev/docs/actionability)
- [Google Testing Blog - Flaky Tests at Google](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html)

**口头回答版**：
> E2E 不稳定常见原因有：硬编码 sleep、元素定位依赖会变文案、测试数据互相冲突、外部依赖波动。治理的话，选择器统一用 data-testid；等待全部改成自动等待或显式断言，别写 setTimeout；每个测试独立造数据并清理；失败时自动截图录屏留 trace。还要度量 flaky 率，定期清理最 unstable 的用例。遇到真搞不定的测试，宁可先隔离也别让它一直失败。

---

<a id="FB-28-CA-P-020"></a>
### FB-28-CA-P-020：分析下面这段 ESLint 配置，指出潜在问题

**题型**：代码分析题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：ESLint、静态分析、TypeScript、配置、代码质量
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
下面是一个前端项目的 ESLint 配置，请分析其中可能存在的问题，并给出改进建议。

```js
module.exports = {
  root: true,
  extends: ['eslint:recommended'],
  parser: '@typescript-eslint/parser',
  plugins: ['react-hooks'],
  rules: {
    'no-console': 'off',
    '@typescript-eslint/no-explicit-any': 'off',
    'react-hooks/exhaustive-deps': 'warn',
    'no-unused-vars': 'off',
  },
};
```

**参考答案**：

**核心要点**：该配置存在规则过度宽松、缺少关键推荐配置、未关闭冲突规则等问题，会降低静态分析对代码质量的保障能力。

**详细解释**：

潜在问题：

| 问题 | 说明 | 建议 |
|------|------|------|
| 未引入 TS 推荐规则 | 仅 extend `eslint:recommended`，缺少 `@typescript-eslint/recommended` | 增加 TS 推荐配置 |
| `no-console: off` | 生产代码可能残留调试日志 | 设为 `warn` 或 `error`，允许特定场景用 eslint-disable |
| `no-explicit-any: off` | any 会绕过类型系统 | 至少设为 `warn`，逐步收敛 |
| 缺少 Prettier 兼容 | 可能出现格式规则与 Prettier 冲突 | 添加 `prettier` 到 extends 末尾 |
| `no-unused-vars: off` | 不检测未使用变量，易留死代码 | 开启 `@typescript-eslint/no-unused-vars` |
| 未设置 env | 浏览器/Node 全局变量可能报错 | 配置 `env: { browser: true, es2022: true }` |
| 缺少 React 相关配置 | JSX/React 规则未启用 | 根据项目引入 `plugin:react/recommended` 或 `plugin:react-hooks/recommended` |

改进后配置：

```js
module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:react-hooks/recommended',
    'prettier', // 关闭与 Prettier 冲突的格式规则
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  plugins: ['@typescript-eslint', 'react-hooks'],
  rules: {
    'no-console': ['warn', { allow: ['error'] }],
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
    'react-hooks/exhaustive-deps': 'error',
  },
};
```

**最佳实践**：
- 规则要分阶段收紧：新项目直接 strict，老项目先 warn 再 error。
- 关键 hooks、TS、安全规则应设为 error。
- 使用 `eslint --max-warnings=0` 在 CI 中卡住 warn。

**评分维度**：
- 问题识别（50%）：能指出 4 个以上配置缺陷
- 改进方案（30%）：能给出合理的配置修正
- 治理思路（20%）：能说明分阶段收紧、CI 门禁

**常见错误**：
- 只指出 any 问题，忽略其他宽松规则。
- 建议把所有规则一次性设为 error，忽略老项目迁移成本。
- 未提到 Prettier 冲突。

**延伸追问**：
- 老项目有大量 any，如何逐步收敛？
- 如何为 Monorepo 设计分层 ESLint 配置？

**相关题目**：
- [FB-28-CO-B-006 ESLint 与 Prettier 的区别](#FB-28-CO-B-006)
- [FB-28-CO-B-007 TypeScript 如何提升代码质量](#FB-28-CO-B-007)

**参考资源**：
- [typescript-eslint Recommended Configs](https://typescript-eslint.io/linting/configs/)
- [ESLint Configuration Best Practices](https://eslint.org/docs/latest/use/configure/configuration-files)

**口头回答版**：
> 这段配置有几个明显问题：只 extend 了 eslint:recommended，没加 TS 推荐；no-console 关了容易留调试代码；no-explicit-any 关了类型系统就废了；no-unused-vars 关了会留死代码；还没配 env 和 Prettier 兼容。我会改成加 @typescript-eslint/recommended、prettier 放最后、any 和 console 设 warn、unused-vars 开起来、hooks 依赖设 error。老项目可以分阶段收紧，别一刀切。

---

<a id="FB-28-SC-P-021"></a>
### FB-28-SC-P-021：灰度发布中如何保障前端质量？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：灰度、发布、质量保障、监控、回滚
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一套前端灰度发布方案，说明如何控制灰度范围、验证质量、发现问题后快速回滚。

**参考答案**：

**核心要点**：前端灰度发布应结合流量控制、功能开关、埋点监控和自动告警，实现小范围验证、快速回滚、全量可控。

**详细解释**：

灰度控制维度：

| 维度 | 控制方式 | 说明 |
|------|----------|------|
| 用户比例 | 1% → 10% → 50% → 100% | 按流量逐步放开 |
| 用户属性 | 白名单、地域、设备、业务线 | 针对特定群体验证 |
| 功能开关 | Feature Flag | 同一版本内按用户灰度功能 |
| 资源灰度 | CDN 分路径、版本号 | 部分用户访问新资源 |

验证指标体系：

```text
功能指标：核心路径转化率、按钮点击率、表单完成率
技术指标：JS 错误率、API 失败率、资源加载失败率、白屏率、LCP/CLS
业务指标：订单量、支付成功率、客诉量
```

回滚策略：

1. **功能开关回滚**：关闭 Feature Flag，流量立即回到旧逻辑。
2. **CDN 回滚**：切换 CDN 路径或版本号，让用户加载旧资源。
3. **配置回滚**：通过 Nginx/Edge Config 切换默认版本。
4. **代码回滚**：重新部署上一个版本，作为最后手段。

示例：基于 LaunchDarkly 的 Feature Flag

```ts
import { useFlags } from 'launchdarkly-react-client-sdk';

function Checkout() {
  const { newPaymentFlow } = useFlags();
  return newPaymentFlow ? <NewPayment /> : <OldPayment />;
}
```

**最佳实践**：
- 灰度期间核心监控告警要实时，关键指标异常自动通知。
- 每个灰度阶段设定明确的通过标准（如错误率 < 0.1%）。
- 保留一键回滚能力，并在演练中验证。

**评分维度**：
- 灰度策略设计（40%）：能从比例、属性、开关、资源等维度设计
- 质量验证（30%）：能提出功能、技术、业务三类指标
- 回滚能力（30%）：能给出开关回滚、CDN 回滚、代码回滚等方案

**常见错误**：
- 只有百分比灰度，没有用户维度隔离。
- 灰度期间缺少实时监控，发现问题滞后。
- 回滚依赖重新发版，耗时过长。

**延伸追问**：
- 如何处理灰度用户访问到新 API 但后端还没灰度的情况？
- 前端灰度和后端灰度如何配合？

**相关题目**：
- [FB-28-SC-P-022 蓝绿与金丝雀部署](#FB-28-SC-P-022)
- [FB-28-SD-R-031 生产发布策略](#FB-28-SD-R-031)

**参考资源**：
- [LaunchDarkly - Feature Flagging Best Practices](https://docs.launchdarkly.com/home/getting-started/feature-flags)
- [AWS Blue/Green Deployments](https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/blue-green-deployments.html)

**口头回答版**：
> 前端灰度我一般从几个维度控制：流量比例、用户属性比如地域或白名单、功能开关 Feature Flag、CDN 资源路径。发布时先切 1%，看核心指标：JS 错误率、API 失败率、转化率、白屏率。每阶段设通过标准，比如错误率低于 0.1% 再放大。回滚优先用功能开关或切 CDN 版本，最快；实在不行再代码回滚。灰度期间必须有实时告警和一键回滚能力。

---

<a id="FB-28-SC-P-022"></a>
### FB-28-SC-P-022：蓝绿部署与金丝雀部署有什么区别？前端如何选择？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障、22 部署与 SRE
**标签**：蓝绿、金丝雀、发布策略、DevOps、灰度
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比蓝绿部署（Blue-Green Deployment）和金丝雀部署（Canary Deployment）的原理、优缺点，并说明前端发布时如何组合使用。

**参考答案**：

**核心要点**：蓝绿部署通过两套环境快速切换实现零停机回滚；金丝雀通过逐步切量暴露风险。前端常与 Feature Flag、CDN 缓存策略结合使用。

**详细解释**：

| 维度 | 蓝绿部署 | 金丝雀部署 |
|------|----------|------------|
| 资源占用 | 需维护两套环境 | 主要利用同一套环境逐步放量 |
| 切换速度 | 路由切换，瞬间完成 | 按流量比例渐进 |
| 风险暴露 | 全量切换，风险集中 | 小范围暴露，可控 |
| 回滚 | 切回旧环境即可 | 降低流量比例或关闭 Feature Flag |
| 适用场景 | 需要快速回滚、资源充足 | 需要观察用户真实反馈 |
| 前端实现 | CDN 双版本、Edge 路由 | 功能开关、AB Test、灰度网关 |

前端组合使用示例：

```text
日常迭代：
  1. 通过 Feature Flag 在现网小范围开启新功能（金丝雀）
  2. 观察指标，逐步放大到 100%
  3. 清理开关，代码中保留主逻辑

重大改版：
  1. 部署新版本到绿环境
  2. 切 5% 流量到绿环境（金丝雀 + 蓝绿）
  3. 验证通过全量切绿，旧环境保留观察期
  4. 观察期后回收旧环境
```

**最佳实践**：
- 前端静态资源使用版本化路径，避免缓存污染。
- API 变更遵循兼容性原则，避免新版本调用旧接口失败。
- 结合 SRE 的 SLO/SLI，设定明确的通过/回滚标准。

**评分维度**：
- 原理对比（40%）：能清晰区分两种部署方式
- 优缺点分析（30%）：能从资源、风险、回滚等角度分析
- 组合落地（30%）：能给出前端与 Feature Flag、CDN 结合的方案

**常见错误**：
- 认为蓝绿和金丝雀互斥，不能组合。
- 忽略前端静态资源缓存对回滚的影响。
- 只切换流量，不验证后端接口兼容性。

**延伸追问**：
- 蓝绿部署下前端版本切换如何实现零缓存问题？
- 如果新版本依赖新的后端接口，灰度时如何兼容？

**相关题目**：
- [FB-28-SC-P-021 灰度发布质量保障](#FB-28-SC-P-021)
- [FB-28-SD-R-031 生产发布策略](#FB-28-SD-R-031)

**参考资源**：
- [Martin Fowler - BlueGreenDeployment](https://martinfowler.com/bliki/BlueGreenDeployment.html)
- [Canary Release](https://martinfowler.com/bliki/CanaryRelease.html)

**口头回答版**：
> 蓝绿部署是准备两套环境，新版验证完一次性切换流量，旧环境保留方便秒回滚，但资源占用高。金丝雀是逐步放量，比如 1%、5%、20%，风险分散但需要时间观察。前端发布我常把它们和 Feature Flag、CDN 版本路径结合：小功能用 Feature Flag 金丝雀；大改版用蓝绿部署，先切小流量验证，再全量切新环境。一定要注意静态资源缓存和 API 兼容性，不然回滚也可能失效。

---

<a id="FB-28-SC-P-023"></a>
### FB-28-SC-P-023：故障演练与混沌工程在前端如何落地？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障、30 可观测性
**标签**：混沌工程、故障演练、韧性、可观测性、SRE
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明混沌工程（Chaos Engineering）的核心理念，并给出前端可以开展的故障演练类型和实施步骤。

**参考答案**：

**核心要点**：混沌工程通过在生产或准生产环境主动注入故障，验证系统在异常下的韧性，而不是等问题发生后再被动修复。

**详细解释**：

核心理念（Netflix Principles）：

1. 建立稳态假设（Define Steady State）。
2. 假设真实环境会失效。
3. 在生产环境引入真实但可控的故障。
4. 最小化爆炸半径（Blast Radius）。
5. 持续自动化运行。

前端可演练的故障类型：

| 故障类型 | 注入方式 | 观察指标 |
|----------|----------|----------|
| API 延迟/超时 | MSW、Chaos Mesh、Proxy | 降级 UI、超时提示、重试次数 |
| API 错误 | Mock 5xx/4xx | 错误边界、兜底页面、用户提示 |
| 网络中断 | Chrome DevTools、Throttling | 离线提示、缓存命中、队列行为 |
| CDN/资源失败 | 拦截或阻塞部分资源 | 白屏率、fallback 策略 |
| 浏览器异常 | 内存泄漏、长任务 | FPS、INP、崩溃率 |
| 第三方脚本故障 | 屏蔽或延迟加载 | 页面功能影响范围 |

实施步骤：

```text
1. 识别关键用户路径（登录、下单、支付）
2. 定义稳态指标（成功率、错误率、LCP）
3. 选择可控故障和最小爆炸半径
4. 在预发或生产小范围注入
5. 观察监控、日志、用户反馈
6. 修复薄弱环节并自动化回归
```

示例：MSW 模拟 API 超时

```ts
import { http, HttpResponse, delay } from 'msw';

export const chaosHandlers = [
  http.get('/api/orders', async () => {
    await delay('infinite'); // 模拟超时
    return HttpResponse.error();
  }),
];
```

**最佳实践**：
- 永远有终止开关（Abort Switch），一旦影响真实用户立即停止。
- 故障演练要有值班、回滚和公告机制。
- 与可观测性结合，确保能实时看到影响面。

**评分维度**：
- 理念理解（30%）：能说出稳态假设、爆炸半径、生产演练
- 前端场景（40%）：能列举 4 类以上前端可演练故障
- 实施步骤（30%）：能给出可落地的步骤和终止机制

**常见错误**：
- 把混沌工程等同于随机搞破坏。
- 在没有监控和回滚能力的情况下做生产演练。
- 只演练后端，忽略前端对网络、CDN、第三方依赖的脆弱点。

**延伸追问**：
- 如何评估一次故障演练是否成功？
- 前端错误边界（Error Boundary）在故障演练中起什么作用？

**相关题目**：
- [FB-28-SC-P-021 灰度发布质量保障](#FB-28-SC-P-021)
- [FB-28-SD-R-032 构建韧性工程质量体系](#FB-28-SD-R-032)

**参考资源**：
- [Principles of Chaos Engineering](https://principlesofchaos.org/)
- [Chaos Mesh](https://chaos-mesh.org/)

**口头回答版**：
> 混沌工程不是乱搞，而是主动往系统里注入可控故障，看系统能不能扛住。前端可以演练的故障包括 API 超时、5xx、网络断开、CDN 资源失败、第三方脚本挂掉等。实施时先定好关键用户路径和稳态指标，比如成功率、LCP，然后小范围注入，实时看监控，一有异常就停。一定要有终止开关和回滚方案，最好在预发先跑。

---

<a id="FB-28-EN-P-024"></a>
### FB-28-EN-P-024：如何设计质量门禁？

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障、12 CI/CD
**标签**：质量门禁、Sonar、覆盖率、CI/CD、静态分析
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一套前端质量门禁（Quality Gate），说明包含哪些检查项、阈值设定原则和失败处理策略。

**参考答案**：

**核心要点**：质量门禁是代码进入主干或发布前的自动检查集合，应在速度与质量之间平衡，并随项目成熟度动态演进。

**详细解释**：

质量门禁层级：

| 层级 | 检查项 | 工具示例 | 失败策略 |
|------|--------|----------|----------|
| 本地提交前 | Prettier、ESLint、类型检查、单测 | husky、lint-staged | 阻塞提交 |
| MR/PR | 全量静态检查、单测、覆盖率、构建 | GitHub Actions、GitLab CI | 禁止合并 |
| 预发环境 | 集成测试、E2E 核心路径、安全扫描 | SonarQube、Snyk、Trivy | 禁止部署 |
| 生产发布 | 灰度指标、监控告警、人工审批 | 发布平台、可观测系统 | 禁止全量 |

阈值设定原则：

- **分层**：核心模块 > 通用模块 > UI/配置。
- **增量优先**：新增代码覆盖率高于全量，避免老代码拖后腿。
- **渐进收紧**：新项目直接 strict，老项目分阶段提升。
- **可量化**：用 SonarQube 指标如 bugs、vulnerabilities、code smells、duplications。

示例：SonarQube Quality Gate

```yaml
# sonar-project.properties
sonar.qualitygate.wait=true
sonar.coverage.exclusions=**/*.stories.tsx,**/*.test.ts
sonar.javascript.lcov.reportPaths=coverage/lcov.info
```

```text
Quality Gate 条件：
- Coverage ≥ 70%
- Duplicated Lines ≤ 3%
- Maintainability Rating ≥ A
- Reliability Rating ≥ A
- Security Rating ≥ A
- 0 New Blocker/Critical Issues
```

失败处理：

- 立即阻断合并/发布。
- 生成报告，标注责任人和修复期限。
- 对老项目遗留问题建立豁免清单，限期清理。

**最佳实践**：
- 不要把所有规则一次性设死，避免团队抵触。
- 质量门禁要与奖励机制结合，鼓励提升而非惩罚。
- 定期 review 阈值，根据线上质量数据调整。

**评分维度**：
- 门禁层级（40%）：能设计本地/MR/预发/生产多层门禁
- 阈值设计（30%）：能给出分层、增量、渐进收紧原则
- 工具与治理（30%）：能结合 Sonar、ESLint、覆盖率、CI

**常见错误**：
- 只在 CI 卡 Lint，不卡测试和覆盖率。
- 阈值一刀切，导致无法落地。
- 门禁失败后没有修复责任人机制。

**延伸追问**：
- 老项目遗留大量 Sonar 告警，如何推动修复？
- 质量门禁会不会拖慢交付？如何平衡？

**相关题目**：
- [FB-28-CO-B-008 测试覆盖率指标](#FB-28-CO-B-008)
- [FB-28-EN-A-015 CI 质量流水线](#FB-28-EN-A-015)

**参考资源**：
- [SonarQube Quality Gates](https://docs.sonarqube.org/latest/user-guide/quality-gates/)
- [CI/CD Quality Gates](https://www.redhat.com/architect/ci-cd-quality-gates)

**口头回答版**：
> 质量门禁就是代码进主干或发布前必须过的自动检查。我一般会分四层：本地提交前用 husky 卡 Prettier、ESLint、类型和单测；MR 时 CI 卡全量静态检查、单元测试、增量覆盖率、构建；预发环境跑集成和 E2E、安全扫描；生产发布看灰度指标和监控。阈值要分层，新增代码比老代码严，核心模块比 UI 层严。老项目别一刀切，可以分阶段收紧，给豁免清单限期清理。

---

## 架构题（63 道）{#architect}

<a id="FB-28-SD-R-025"></a>
### FB-28-SD-R-025：如何为一家中型互联网公司设计前端质量保障体系？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：质量保障、测试策略、CI/CD、架构设计、质量文化
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
假设你负责一家中型互联网公司前端团队的质量保障体系建设，请从组织、流程、技术三个维度给出整体方案。

**参考答案**：

**核心要点**：前端质量保障体系应覆盖“防、测、控、治”四个环节：防是规范和工具，测是分层自动化，控是发布和门禁，治是度量和复盘。

**详细解释**：

一、组织维度

| 措施 | 说明 |
|------|------|
| 质量负责人 | 各业务线设 QA/TL 负责质量策略落地 |
| 代码所有者 | 核心模块明确 Owner，负责评审和事故复盘 |
| 质量文化 | 鼓励写测试、分享故障案例、设立质量改进奖 |
| 培训机制 | 定期举办测试工作坊、混沌演练 |

二、流程维度

```text
需求评审 → 技术方案评审（含测试方案） → 开发（TDD/单元测试）
  → 代码评审 → CI 质量门禁 → 预发集成/E2E → 灰度发布 → 线上监控 → 复盘
```

关键流程：
- 技术方案必须包含可测试性设计、测试范围和回滚方案。
- 代码合并前至少 1 人评审通过，关键模块 2 人。
- 线上事故 24h 内复盘，输出改进项。

三、技术维度

```text
静态检查层：ESLint、Prettier、Stylelint、TypeScript、SonarQube
单元/集成层：Vitest + React Testing Library + MSW
E2E 层：Playwright/Cypress 覆盖核心路径
契约层：Pact 保证前后端接口一致
视觉层：Chromatic/Percy 覆盖组件库关键状态
发布层：Feature Flag + 灰度/金丝雀 + 一键回滚
监控层：Sentry + 可观测平台 + 业务指标告警
```

度量指标：

- 交付类：构建成功率、MR 合并周期、发布频率。
- 质量类：线上故障数、MTTR、缺陷逃逸率、测试覆盖率。
- 效率类：CI 平均耗时、Flaky Test 率、自动化节省人天。

**最佳实践**：
- 从痛点出发，先解决最影响效率的问题，而不是一次性建全体系。
- 平台化：统一测试脚手架、Mock 平台、发布平台、监控平台。
- 把质量指标纳入团队 OKR，但避免唯指标论。

**评分维度**：
- 体系完整性（40%）：能从组织、流程、技术三维度展开
- 技术深度（30%）：能结合前端特点给出分层测试和发布策略
- 可落地性（30%）：能量化指标、分阶段建设、避免过度设计

**常见错误**：
- 只谈工具，不谈组织和流程。
- 一上来就追求 100% 覆盖和全量 E2E。
- 忽略度量与持续改进。

**延伸追问**：
- 如何说服业务方投入时间写测试？
- 质量体系和交付速度如何平衡？

**相关题目**：
- [FB-28-EN-P-024 质量门禁设计](#FB-28-EN-P-024)
- [FB-28-SD-R-032 构建韧性工程质量体系](#FB-28-SD-R-032)

**参考资源**：
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)
- [Accelerate - DORA Metrics](https://dora.dev/)

**口头回答版**：
> 我会从组织、流程、技术三个维度来建。组织上设质量负责人和模块 Owner，营造质量文化；流程上让测试方案进入技术评审，代码必须评审，CI 设门禁，上线后灰度并复盘；技术上分层：静态检查、单元/集成、E2E、契约、视觉回归，再结合 Feature Flag、灰度、监控和一键回滚。度量指标包括线上故障数、MTTR、缺陷逃逸率、CI 耗时。关键是先从最痛的点开始，逐步建，不要一上来就铺大全量。

---

<a id="FB-28-SD-R-026"></a>
### FB-28-SD-R-026：微前端或 Monorepo 场景下如何制定测试策略？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障、11 Monorepo、26 微前端
**标签**：微前端、Monorepo、测试策略、CI/CD、架构
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请为微前端或 Monorepo 架构设计一套测试策略，说明如何平衡全量测试与增量测试、如何处理子应用/包之间的集成。

**参考答案**：

**核心要点**：大粒度前端架构的测试策略核心是用“影响面分析”减少无效测试，用契约/集成测试保证模块协作，用统一工具链降低维护成本。

**详细解释**：

Monorepo 测试策略：

| 层级 | 策略 | 工具 |
|------|------|------|
| 单包测试 | 只测变更包及其依赖包 | Nx affected、Turborepo pipeline |
| 依赖图分析 | 基于依赖图确定测试范围 | `nx affected:test` |
| 集成测试 | 对共享包、公共 API 做集成 | Vitest workspace、Jest projects |
| 全量回归 |  nightly 或发布前全量跑 | CI schedule |
| 缓存 | 测试结果和构建产物缓存 | Turborepo Remote Cache、Nx Cache |

微前端测试策略：

| 层级 | 关注点 |
|------|--------|
| 子应用独立测试 | 每个微应用单独跑单元/集成/E2E |
| 基座测试 | 验证路由、生命周期、全局状态、通信机制 |
| 集成测试 | 组合多个子应用的关键用户路径 |
| 契约测试 | 子应用与基座、子应用之间的接口契约 |
| E2E | 在主应用内跑端到端，覆盖跨子应用流程 |

示例：Nx affected 命令

```json
{
  "scripts": {
    "test:affected": "nx affected -t test --base=origin/main --head=HEAD",
    "lint:affected": "nx affected -t lint --base=origin/main --head=HEAD",
    "build:affected": "nx affected -t build --base=origin/main --head=HEAD"
  }
}
```

微前端集成测试：

```ts
// 验证子应用挂载与卸载
test('micro-app lifecycle', async () => {
  const container = document.createElement('div');
  await mountMicroApp('order', container);
  expect(container.innerHTML).toContain('Order Module');
  await unmountMicroApp('order', container);
  expect(container.innerHTML).toBe('');
});
```

**最佳实践**：
- 变更时只测受影响包， nightly 跑全量。
- 共享库提高单元测试和分支覆盖要求。
- 子应用之间用契约测试约定通信协议和全局数据。
- E2E 在 Monorepo 中按项目拆分，避免一次性跑全量。

**评分维度**：
- 增量测试设计（40%）：能说清 affected、依赖图、缓存策略
- 集成策略（30%）：能说明子应用独立测试与组合测试
- 工具与治理（30%）：能结合 Nx/Turborepo、契约测试、CI 分层

**常见错误**：
- 任何改动都跑全量测试，导致 CI 极慢。
- 只测单个子应用，忽略基座和跨应用流程。
- 缺少共享包的契约约束，导致升级破坏下游。

**延伸追问**：
- 微前端子应用版本独立发布，E2E 如何选基线？
- Monorepo 中如何防止一个包的测试污染另一个包？

**相关题目**：
- [FB-28-CO-A-011 契约测试](#FB-28-CO-A-011)
- [FB-28-CD-A-016 手写测试数据工厂](#FB-28-CD-A-016)

**参考资源**：
- [Nx Affected Commands](https://nx.dev/features/run-tasks#run-tasks-affected-by-a-pr)
- [Micro Frontends Testing](https://martinfowler.com/articles/micro-frontends.html#Testing)

**口头回答版**：
> Monorepo 关键是增量测试，用 Nx 或 Turborepo 分析依赖图，只跑受影响的包和依赖它的包，结果缓存起来，nightly 再跑全量。微前端则每个子应用独立测，然后测基座生命周期、路由和全局通信，再用契约测试约定子应用之间接口，最后 E2E 跑跨应用主流程。这样能避免任何小改动都跑全量，同时保证模块协作不出问题。

---

<a id="FB-28-CP-R-027"></a>
### FB-28-CP-R-027：如何评估自动化测试的 ROI？有哪些常见反模式？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：自动化、ROI、测试反模式、工程化、质量文化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请说明如何评估前端自动化测试的投入产出比（ROI），并列举团队中常见的测试反模式及应对策略。

**参考答案**：

**核心要点**：自动化测试 ROI = 节省的人工成本 + 线上故障损失降低 + 发布信心提升 - 编写与维护成本。应持续度量并清理负收益测试。

**详细解释**：

ROI 评估维度：

| 维度 | 度量指标 |
|------|----------|
| 收益 | 回归节省人天、缺陷逃逸率下降、发布频率提升、MTTR 缩短 |
| 成本 | 写测试时间、维护时间、CI 运行时间、调试 flaky 时间 |
| 风险 | 测试覆盖不足导致的线上故障损失 |

评估方法：

```text
1. 选定核心用户路径作为基线
2. 统计上线前人工回归耗时 vs 自动化运行耗时
3. 统计自动化发现的历史 bug 数和线上逃逸数
4. 计算 CI 运行成本和人员维护成本
5. 定期 review：哪些测试长期稳定且发现过问题？哪些只消耗成本？
```

常见反模式：

| 反模式 | 表现 | 应对 |
|--------|------|------|
| 测试直升机 | 测试只验证 happy path，不触边界 | 补边界、错误分支、异常输入 |
| 脆弱的 E2E | 一改动页面就批量失败 | 用 data-testid、稳定选择器、减少 E2E 数量 |
| 测试重复 | 同一逻辑在单元/集成/E2E 重复验证 | 按金字塔分层，避免重复 |
|  Mock 过度 | 所有依赖都 Mock，测不到真实问题 | 关键路径保留集成/E2E |
| 测试僵尸 | 代码已删但测试还在，长期失败被忽略 | 定期清理与代码同步 |
| 覆盖迷信 | 只追数字，断言无意义 | 看分支覆盖 + 变异测试 |

**最佳实践**：
- 建立测试资产台账，标注价值、稳定性、维护成本。
- 对 ROI 低的测试进行重构、降级或删除。
- 把测试设计纳入技术方案评审，避免事后补测试。

**评分维度**：
- ROI 框架（40%）：能给出多维收益与成本评估方法
- 反模式识别（30%）：能列举 4 个以上反模式并给出应对
- 治理思路（30%）：能提出测试资产 review、持续清理机制

**常见错误**：
- 只计算写测试时间，忽略维护和 flaky 成本。
- 认为测试越多越好，不删除无价值测试。
- 用 ROI 为借口拒绝写测试。

**延伸追问**：
- 如何向管理层证明自动化测试值得投入？
- 一个测试运行稳定但从来没发现过 bug，是否该删除？

**相关题目**：
- [FB-28-CO-P-018 测试覆盖率陷阱](#FB-28-CO-P-018)
- [FB-28-SD-R-025 设计前端质量保障体系](#FB-28-SD-R-025)

**参考资源**：
- [The Practical Test Pyramid](https://martinfowler.com/articles/practical-test-pyramid.html)
- [Just Say No to More End-to-End Tests](https://testing.googleblog.com/2015/04/just-say-no-to-more-end-to-end-tests.html)

**口头回答版**：
> 自动化测试 ROI 要看收益和成本。收益包括省掉的人工回归时间、线上 bug 减少、发布更快；成本包括写测试、维护、CI 运行和修 flaky 的时间。我会定期 review 测试资产，看哪些测试稳定且发现过问题保留，哪些长期没价值就重构或删掉。常见反模式有：只测 happy path、E2E 太脆弱、同一逻辑重复测、Mock 过度、测试僵尸、只看覆盖率数字。关键是不要为了写测试而写测试。

---

<a id="FB-28-SD-R-028"></a>
### FB-28-SD-R-028：如何架构大规模 E2E 测试的并行与稳定性？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：E2E、并行、稳定性、架构、Playwright
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一套可支撑数百条 E2E 用例、每日多次运行的测试架构，重点解决并行执行、稳定性、失败诊断和资源成本问题。

**参考答案**：

**核心要点**：大规模 E2E 需要通过测试分层、并行调度、独立数据、失败隔离和诊断平台来平衡速度与稳定性。

**详细解释**：

整体架构：

```text
CI 触发
  → 用例集拆分（按标签/文件/时长）
  → 多个 Worker/容器并行执行
  → 独立测试数据与账号池
  → 结果聚合与 flaky 检测
  → 失败自动重试 + 诊断报告
  → 历史趋势分析与用例分级
```

关键设计：

| 问题 | 方案 |
|------|------|
| 并行慢 | 按文件或时长分片；Playwright sharding；Kubernetes Job |
| 数据冲突 | 每个 worker 分配独立账号/租户/测试数据 |
| 不稳定 | 自动重试、web-first 断言、统一选择器、禁用动画 |
| 诊断难 | 保存 trace、video、HAR、console、network log |
| 成本高 | 只对核心流程跑全量，其他按变更影响选跑 |
| 用例膨胀 | 按 P0/P1/P2 分级，P0 必须过，P1/P2 可异步 |

示例：Playwright 分片

```ts
// playwright.config.ts
export default defineConfig({
  workers: 4,
  shard: {
    total: parseInt(process.env.CI_SHARD_TOTAL || '1'),
    current: parseInt(process.env.CI_SHARD_INDEX || '0'),
  },
});
```

测试数据池：

```ts
// 从池中获取隔离账号
const account = await testAccountPool.acquire();
try {
  await runTest(account);
} finally {
  await testAccountPool.release(account);
}
```

失败诊断平台：

- 聚合失败用例、失败原因分类（选择器、网络、数据、环境）。
- 自动标记 flaky 率，触发修复任务。
- 支持按 commit/branch 回溯。

**最佳实践**：
- E2E 用例按业务域拆分到不同项目，避免全部串行。
- 关键路径每日跑全量，长尾流程每周跑或按需跑。
- 建立 E2E 稳定性 Owner，定期清理 top flaky 用例。

**评分维度**：
- 并行架构（40%）：能说出分片、worker、数据隔离方案
- 稳定性治理（30%）：能提到重试、选择器、数据池、分级
- 诊断与成本（30%）：能给出 trace 诊断、用例分级、成本优化

**常见错误**：
- 所有用例串行跑，CI 时间无法接受。
- 多个 worker 共用账号导致互相影响。
- 失败不保存诊断信息，无法定位。

**延伸追问**：
- 如何在多浏览器矩阵下进一步降低成本？
- E2E 用例分级的标准是什么？

**相关题目**：
- [FB-28-PE-P-019 提升 E2E 稳定性](#FB-28-PE-P-019)
- [FB-28-CP-R-027 自动化测试 ROI](#FB-28-CP-R-027)

**参考资源**：
- [Playwright Sharding](https://playwright.dev/docs/test-sharding)
- [Google Testing Blog - Test Flakiness](https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html)

**口头回答版**：
> 大规模 E2E 要先把用例拆片并行跑，比如 Playwright 的 sharding，多个容器同时跑。每个 worker 要有独立账号和数据池，避免互相污染。稳定性上统一用 data-testid、自动等待、禁用动画、失败自动重试。诊断要保留 trace、视频、HAR 和 console。成本方面按 P0/P1/P2 分级，核心流程每次跑，长尾每周跑，失败结果聚合分析，定期清理 flaky 用例。

---

<a id="FB-28-CP-R-029"></a>
### FB-28-CP-R-029：如何建立全链路质量度量体系？DORA 指标如何应用？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障、38 团队领导力
**标签**：DORA、质量度量、DevOps、工程效能、数据驱动
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请说明如何从前端视角建立全链路质量度量体系，并解释 DORA 四个核心指标在质量改进中的作用。

**参考答案**：

**核心要点**：质量度量应覆盖交付效率、交付质量、系统稳定性和团队能力四个象限，用数据驱动改进，而不是为了排名。

**详细解释**：

DORA 核心指标：

| 指标 | 含义 | 前端应用 |
|------|------|----------|
| 部署频率（Deployment Frequency） | 单位时间发布次数 | 前端独立部署能力、CDN 发布次数 |
| 变更前置时间（Lead Time for Changes） | 从代码提交到上线时间 | CI 耗时、构建速度、MR 合并周期 |
| 变更失败率（Change Failure Rate） | 导致故障的发布占比 | 发布后回滚/热修比例 |
| 服务恢复时间（MTTR） | 故障发生后恢复时间 | 一键回滚、CDN 刷新、Feature Flag 关闭速度 |

前端质量度量指标体系：

```text
交付效率：构建时长、CI 排队时间、MR 合并周期、自动化率
交付质量：线上缺陷数、缺陷逃逸率、测试覆盖率、E2E 通过率
系统稳定：JS 错误率、白屏率、资源加载失败率、LCP/CLS
工程能力：Flaky Test 率、代码重复率、技术债占比、单测占比
```

建立步骤：

1. **定义目标**：例如降低缺陷逃逸率 30%。
2. **选取指标**：目标导向，避免指标过多。
3. **数据采集**：CI 平台、APM、Sentry、发布系统、代码仓库。
4. **可视化**：Dashboard 展示趋势、同比、环比。
5. **复盘改进**：双周质量会议，针对异常指标制定行动项。

**最佳实践**：
- 指标要与团队目标对齐，避免“刷指标”。
- 核心指标公开透明，但不要用单一指标考核个人。
- 定期审视指标有效性，淘汰失去敏感度的指标。

**评分维度**：
- DORA 理解（30%）：能解释四个指标及前端映射
- 指标体系（40%）：能构建覆盖效率/质量/稳定的度量框架
- 数据驱动（30%）：能说明采集、可视化、复盘闭环

**常见错误**：
- 只度量覆盖率、bug 数等滞后指标，忽略效率指标。
- 指标过多导致团队无所适从。
- 用指标进行个人排名，破坏协作文化。

**延伸追问**：
- 如何防止团队为了指标而指标？
- 质量度量和研发效能度量有什么区别？

**相关题目**：
- [FB-28-EN-P-024 质量门禁设计](#FB-28-EN-P-024)
- [FB-28-SS-R-030 Bug 管理与复盘机制](#FB-28-SS-R-030)

**参考资源**：
- [DORA Metrics](https://dora.dev/guides/dora-metrics-four-keys/)
- [Accelerate Book](https://itrevolution.com/accelerate-book/)

**口头回答版**：
> 全链路质量度量我会从交付效率、交付质量、系统稳定、工程能力四个象限定指标。DORA 四个指标很经典：部署频率、变更前置时间、变更失败率、恢复时间。前端可以映射成发布次数、CI 和 MR 周期、发布后回滚比例、一键回滚速度。具体指标比如线上缺陷数、缺陷逃逸率、JS 错误率、E2E 通过率、Flaky Test 率。关键是数据要可视化、定期复盘，指标和目标对齐，别拿来 ranking 个人。

---

<a id="FB-28-SS-R-030"></a>
### FB-28-SS-R-030：如何设计 Bug 管理与复盘机制？

**题型**：软技能题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障、41 项目管理
**标签**：Bug 管理、复盘、团队、流程、质量文化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请设计一套适合前端团队的 Bug 管理与线上事故复盘机制，说明分级、流转、复盘模板和防止复发的措施。

**参考答案**：

**核心要点**：Bug 管理应以“快速止血、根因修复、知识沉淀、防止复发”为目标，把事故复盘当作改进系统的机会。

**详细解释**：

Bug 分级：

| 级别 | 定义 | 响应时间 | 示例 |
|------|------|----------|------|
| P0 | 核心功能不可用，大面积用户受影响 | 立即响应，1h 内修复 | 支付无法完成、白屏 |
| P1 | 重要功能受影响，有 workaround | 当天修复 | 部分表单提交失败 |
| P2 | 一般体验问题 | 排期内修复 | UI 错位、文案错误 |
| P3 | 建议优化 |  backlog | 性能优化、交互改进 |

流转状态：

```text
新建 → 确认 → 处理中 → 待验证 → 关闭
        ↓
      重复/非缺陷/挂起
```

复盘模板（5 Whys + 改进项）：

```markdown
1. 事故现象与影响面
2. 时间线：发现、定位、止血、修复、验证
3. 根因分析（至少问到第 5 个 Why）
4. 改进项：技术、流程、工具、培训
5. 责任人 + 完成时间
6. 经验沉淀：更新 checklist、测试用例、SOP
```

防止复发：

- **测试左移**：把事故场景补为单元/E2E 用例。
- **监控告警**：关键路径增加业务/技术指标告警。
- **发布策略**：增加灰度、Feature Flag、回滚能力。
- **知识库**：建立“故障案例库”，新人培训必学。

**最佳实践**：
- 线上事故 24h 内复盘，P0 事故 2h 内止血。
- 复盘不追责，聚焦系统和流程改进。
- 改进项要可验收，纳入迭代跟踪。

**评分维度**：
- 分级与流转（30%）：能给出合理分级和状态机
- 复盘方法（35%）：能使用时间线、5 Whys、改进项模板
- 防复发机制（35%）：能结合测试、监控、发布策略形成闭环

**常见错误**：
- 复盘变成追责大会，导致成员隐瞒问题。
- 只修 bug 不补测试，同样问题反复出现。
- 改进项没有责任人和 deadline，流于形式。

**延伸追问**：
- 如何平衡修复线上 bug 和交付新需求？
- 如果同一个根因反复出现，说明什么问题？

**相关题目**：
- [FB-28-SC-P-021 灰度发布质量保障](#FB-28-SC-P-021)
- [FB-28-CP-R-029 全链路质量度量](#FB-28-CP-R-029)

**参考资源**：
- [Google SRE - Postmortem Culture](https://sre.google/sre-book/postmortem-culture/)
- [Blameless Postmortems](https://www.etsy.com/codeascraft/blameless-postmortems/)

**口头回答版**：
> Bug 管理我会先分级：P0 是核心功能挂了必须立即修，P1 重要功能有 workaround 当天修，P2 一般问题排期修，P3 建议优化 backlog。复盘模板包括现象、时间线、根因用 5 Whys、改进项、责任人和 deadline。复盘不追责，重点是防止复发：把事故场景补成测试、加监控告警、发布加灰度和回滚、沉淀到故障案例库。P0 事故 2h 内止血，24h 内复盘。

---

<a id="FB-28-SD-R-031"></a>
### FB-28-SD-R-031：如何设计一套生产环境发布策略？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障、22 部署与 SRE
**标签**：发布策略、蓝绿、金丝雀、灰度、DevOps
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
请为一款日活百万级的 Web 应用设计生产环境发布策略，综合考虑回滚能力、灰度控制、成本、前端特性。

**参考答案**：

**核心要点**：生产发布策略应实现“可灰度、可监控、可回滚、可审计”，前端重点关注静态资源版本化、Feature Flag、CDN 缓存和浏览器兼容性。

**详细解释**：

发布策略分层：

```text
1. 开发环境：每次提交自动部署预览
2. 测试环境：每日自动集成，跑全量自动化测试
3. 预发环境：镜像生产配置，运行核心 E2E 和性能基线
4. 生产灰度：1% → 10% → 50% → 100%，按用户/地域/业务线
5. 全量发布：灰度通过后切换默认版本
6. 监控与回滚：关键指标异常触发自动/人工回滚
```

前端关键技术：

| 技术 | 作用 |
|------|------|
| 版本化资源路径 | `/static/v1.2.3/app.js`，避免缓存污染 |
| HTML 入口控制 | 通过网关/Edge 决定返回哪个版本的 HTML |
| Feature Flag | 同一版本内按用户灰度功能 |
| Service Worker | 控制缓存更新和离线回滚 |
| CDN 预热/刷新 | 新版本资源提前分发，回滚时切换路径 |

灰度通过标准示例：

```text
- 5 分钟内 JS 错误率增幅 < 0.05%
- API 失败率无异常跳升
- 核心转化率波动在 ±2% 以内
- 页面加载时间（LCP）劣化 < 10%
- 客诉量无显著上升
```

回滚方案：

1. **最快**：关闭 Feature Flag，秒级生效。
2. **较快**：切换网关/Edge 默认版本号，用户访问旧 HTML。
3. **兜底**：重新部署上一版本。

**最佳实践**：
- 发布窗口避开业务高峰，重要发布需双人复核。
- 所有发布操作留痕，便于审计和回溯。
- 发布后保留旧版本资源一段时间，确保回滚可用。

**评分维度**：
- 发布流程（40%）：能从开发到生产全链路设计
- 前端技术细节（30%）：能结合版本化、Feature Flag、CDN、Service Worker
- 回滚与监控（30%）：能给出分级回滚和灰度通过标准

**常见错误**：
- 新版本直接覆盖旧 CDN 资源，导致无法回滚。
- 灰度只按比例，不观察业务指标。
- 发布策略只关注后端，忽略前端缓存和浏览器特性。

**延伸追问**：
- 如何处理浏览器缓存导致的版本不一致？
- 如果发布到 50% 发现核心指标异常，如何快速定位是新版本还是旧版本问题？

**相关题目**：
- [FB-28-SC-P-021 灰度发布质量保障](#FB-28-SC-P-021)
- [FB-28-SC-P-022 蓝绿与金丝雀部署](#FB-28-SC-P-022)

**参考资源**：
- [AWS Blue/Green Deployments](https://docs.aws.amazon.com/whitepapers/latest/blue-green-deployments/blue-green-deployments.html)
- [Feature Flags Best Practices](https://docs.launchdarkly.com/home/getting-started/feature-flags)

**口头回答版**：
> 生产发布策略要做到可灰度、可监控、可回滚、可审计。前端关键是资源版本化，HTML 入口由网关控制，功能用 Feature Flag，CDN 做预热和切换。发布时从 1% 逐步放量，观察 JS 错误率、API 失败率、转化率、LCP 和客诉。回滚优先关 Feature Flag，其次切网关版本，最后重新部署。发布窗口避开高峰，操作留痕，旧版本资源保留一段时间。

---

<a id="FB-28-SD-R-032"></a>
### FB-28-SD-R-032：如何构建韧性工程质量体系？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障、30 可观测性
**标签**：韧性工程、混沌工程、SRE、质量文化、可观测性
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请从系统韧性角度设计一套前端工程质量体系，说明如何识别脆弱点、注入故障、验证恢复能力并形成持续改进闭环。

**参考答案**：

**核心要点**：韧性工程质量体系不仅关注“不出错”，更关注“出错后快速恢复”，通过可观测性、混沌演练、降级设计和组织文化实现。

**详细解释**：

体系架构：

```text
识别脆弱点
  → 设计防御与降级（错误边界、超时、重试、兜底）
  → 可观测性覆盖（日志、指标、链路、告警）
  → 故障演练验证（混沌工程、Game Day）
  → 复盘与改进（ADR、测试补齐、SLO 调整）
  → 文化落地（不追责、分享、持续学习）
```

脆弱点识别：

| 脆弱点 | 防御措施 |
|--------|----------|
| API 超时 | 设置合理 timeout、重试、超时降级 UI |
| 第三方脚本挂掉 | 异步加载、超时检测、功能降级 |
| CDN 故障 | 多 CDN、资源完整性校验、fallback 路径 |
| 浏览器崩溃 | 错误边界、状态恢复、崩溃上报 |
| 长任务阻塞 | 任务拆分、Scheduler、Web Worker |
| 单点发布 | 蓝绿/金丝雀、Feature Flag、一键回滚 |

可观测性设计：

```text
指标：LCP、INP、CLS、JS Error Rate、API Error Rate、资源失败率
日志：结构化日志，统一 traceId
链路：用户操作到 API 请求全链路追踪
告警：多维度阈值 + 异常检测 + 值班响应
```

混沌工程落地：

- 每月一次 Game Day，选择低风险时段。
- 从预发环境开始，逐步到生产小流量。
- 演练后必须输出改进项并跟踪。

组织文化：

- 奖励发现隐患和主动修复的行为。
- 复盘聚焦系统改进，不追责。
- 建立“韧性手册”，沉淀降级策略和应急预案。

**最佳实践**：
- 把韧性设计纳入技术方案评审，与功能同等重要。
- 关键路径必须有降级方案，避免单点失败导致全站不可用。
- 演练要真实，不要只在 PPT 上做。

**评分维度**：
- 韧性理念（30%）：能区分可靠性与韧性
- 技术设计（40%）：能给出防御、降级、可观测、演练方案
- 组织闭环（30%）：能说明文化、复盘、持续改进机制

**常见错误**：
- 只关注测试通过，不关注异常场景。
- 把混沌工程当成一次性的活动。
- 复盘时追责，导致团队隐瞒问题。

**延伸追问**：
- 韧性工程质量体系与传统 QA 体系有什么区别？
- 如何评估一个前端应用的韧性等级？

**相关题目**：
- [FB-28-SC-P-023 故障演练与混沌工程](#FB-28-SC-P-023)
- [FB-28-SD-R-025 设计前端质量保障体系](#FB-28-SD-R-025)

**参考资源**：
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)
- [Chaos Engineering Book](https://www.oreilly.com/library/view/chaos-engineering/9781491983850/)

**口头回答版**：
> 韧性工程不是保证不出错，而是出错后能快速恢复。我会先识别脆弱点：API 超时、第三方脚本、CDN、浏览器崩溃等，然后设计防御和降级，比如错误边界、超时重试、兜底 UI。接着铺可观测性：性能指标、错误率、链路、日志、告警。再用混沌工程和 Game Day 主动注入故障验证恢复能力。最后复盘形成改进项，沉淀到韧性手册。文化上要不追责、奖励发现隐患，让团队从怕出错变成主动找脆弱点。
<a id="FB-28-CO-A-015"></a>
### FB-28-CO-A-015：前端质量保障体系包括哪些方面？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
前端质量保障体系包括哪些方面。

**参考答案**：

**核心要点**：前端质量保障体系是覆盖"编码前 → 编码中 → 集成 → 发布 → 运行时 → 复盘改进"全生命周期的一组规范、工具与流程的集合，目标是低成本、持续地交付正确且体验达标的代码。

**详细解释**：

按交付生命周期分六层：

| 阶段 | 保障手段 | 典型工具 |
|------|----------|----------|
| 编码前（预防） | 技术方案评审（含测试与回滚方案）、编码规范、依赖准入 | RFC、ADR、依赖审计 |
| 编码中（内建） | TypeScript 严格模式、ESLint/Prettier、分层自动化测试 | tsc、ESLint、Vitest + Testing Library |
| 集成（拦截） | CI 质量门禁：lint、类型检查、单测 + 增量覆盖率、构建、安全扫描 | GitHub Actions、SonarQube、Snyk |
| 发布（控制） | 灰度发布、Feature Flag、一键回滚、发布审批 | 发布平台、LaunchDarkly |
| 运行时（发现） | 错误监控、性能监控（Web Vitals）、业务指标、告警 | Sentry、RUM 平台 |
| 事后（改进） | 质量度量、事故复盘、技术债治理 | DORA 指标、复盘模板 |

两个关键认知：

- 体系的价值在于"分层拦截"：缺陷越晚发现成本越高。静态检查拦截拼写和类型错误，测试拦截逻辑错误，灰度拦截集成与流量问题，监控负责最后兜底。
- 工具链必须配流程：只有工具没有门禁和复盘，体系会随时间腐化。

**最佳实践**：
- 先盘点现状，找出缺陷逃逸最严重的那一层优先补齐，而不是六层同时铺开。
- 每层设定可量化指标：增量分支覆盖率、CI 通过率、缺陷逃逸率、JS 错误率、MTTR。
- 质量职责内建到开发（quality is everyone's job），测试平台与 QA 提供工具和兜底，而非替开发背质量。



**评分维度**：
- 能系统覆盖多个方面（50%）
- 能说明各阶段重点（30%）
- 有整体性思维（20%）

---

**常见错误**：

- 把质量保障体系等同于"写自动化测试"，完全忽略静态检查、发布控制和线上监控这些环节。
- 按工具罗列答案（Jest、Cypress、Sentry……）却说不出每个工具拦截的是生命周期哪个阶段的什么风险。
- 认为质量是测试团队的职责，前端只负责开发，忽视"质量内建"原则。
- 只讲上线前环节，不提灰度、回滚与线上监控，漏掉质量体系的"最后一公里"。


**口头回答版**：
> 前端质量保障体系包括： 1. 代码质量：规范、审查、静态类型、架构约束。 2. 测试体系：单元测试、集成测试、E2E 测试、契约测试、视觉回归。 3. 发布与运维：灰度发布、监控告警、错误追踪、可观测性。 4. 持续改进：质量度量、复盘、流程优化。

---

<a id="FB-28-CO-A-016"></a>
### FB-28-CO-A-016：测试金字塔是什么？前端如何实践？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
测试金字塔是什么？前端如何实践。

**参考答案**：

**核心要点**：测试金字塔主张"大量快而便宜的底层测试 + 少量慢而真实的顶层测试"，前端实践的关键是按成本与信心比分配各层占比，并警惕占比倒挂的反模式。

**详细解释**：

前端落地建议：

| 层级 | 覆盖对象 | 前端工具 | 建议占比 |
|------|----------|----------|----------|
| 静态检查（塔基） | 拼写、类型、规范 | TS strict、ESLint | 全量 |
| 单元测试 | 纯函数、store/reducer、工具库 | Vitest/Jest | 60% 左右 |
| 集成/组件测试 | 组件 + 状态 + API 协作 | Testing Library + MSW | 25-30% |
| E2E | 登录、支付等核心链路 | Playwright/Cypress | 5-10% |

落地路径：

1. 存量项目先给核心计算逻辑、状态管理补单元测试，见效最快。
2. 页面级行为用集成测试（组件 + MSW mock 网络），性价比最高，是现代前端测试的"甜区"。
3. E2E 只保留能冒烟整个系统的 10-20 条核心用例，跑在发布前。
4. nightly 跑全量，PR 上只跑受影响范围。

常见反模式：

- **冰淇淋蛋筒**（Ice Cream Cone）：E2E 最多、单元测试几乎没有，CI 慢且抖，缺陷定位困难。
- **纸杯蛋糕**（Cupcake）：同一逻辑在单元、集成、E2E 三层重复验证，维护成本翻倍。

代码示例（集成层"甜区"）：

```tsx
// 不启动浏览器，就能验证"组件请求接口并渲染列表"的完整行为
server.use(
  http.get('/api/products', () =>
    HttpResponse.json([{ id: 1, name: '键盘', price: 99 }]),
  ),
);

render(<ProductList />);
expect(await screen.findByText('键盘')).toBeInTheDocument();
expect(screen.getByText('¥99')).toBeInTheDocument();
```

**最佳实践**：
- 占比是指导不是教条：算法库可以 90% 单测，纯展示型中后台可以集成测试为主。
- 新缺陷先问"该在哪一层补测试"，优先补在最底层能稳定复现的那层。
- 定期清理三层之间重复验证的用例。


**评分维度**：
- 理解金字塔结构（40%）
- 能对应前端测试类型（40%）
- 能说明比例建议（20%）

---

**常见错误**：

- 占比倒挂：E2E 数量远超单元测试，CI 动辄半小时且 flaky 频发，团队逐渐不敢动测试。
- 跳过集成层：单测把组件内部全部 mock 掉，E2E 又只测 happy path，组件与 API 协作的问题两层都漏。
- 用 E2E 验证表单校验、权限分支等边界条件，导致用例数量爆炸、维护崩溃。
- 用大量组件快照（snapshot）堆砌行覆盖率，快照内容无人 review，样式一改全量失败只能批量 update。


**口头回答版**：
> 测试金字塔强调测试分层：底层是大量快速廉价的单元测试，中层是集成测试，顶层是少量昂贵的 E2E 测试。 前端实践： - 单元测试：用 Jest/Vitest 测试工具函数、hooks、纯组件。 - 集成测试：用 React Testing Library 测试组件与状态、API 的组合。 - E2E 测试：用 Cypress/Playwright 测试登录、下单等核心流程。

---

<a id="FB-28-CO-A-017"></a>
### FB-28-CO-A-017：单元测试应该覆盖哪些内容？什么不应该测？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
单元测试应该覆盖哪些内容？什么不应该测。

**参考答案**：

**核心要点**：单元测试应聚焦"自己写的、有逻辑的代码"——核心业务规则、状态转换、边界与错误分支；不应测试第三方代码、框架机制和实现细节。

**详细解释**：

应该覆盖（按优先级）：

1. **纯函数与工具库**：金额计算、日期格式化、参数校验——输入输出明确，ROI 最高。
2. **状态逻辑**：reducer、store action、复杂 hooks 的状态转换，尤其是多步交互后的最终状态。
3. **组件的行为分支**：不同 props/状态下渲染什么、事件触发什么回调（测行为，不测内部方法）。
4. **边界与异常路径**：空数组、null、超长输入、接口报错时的降级渲染——线上 bug 高发区。
5. **回归用例**：每个修过的 bug 补一个能稳定复现它的测试。

不应该测：

1. **第三方库与框架机制**：React 会不会重新渲染、dayjs 格式化对不对——库自己有测试。
2. **实现细节**：私有方法、内部 state 名、某函数被调用了几次——重构即挂，测试成为重构阻力。
3. **无逻辑代码**：纯类型定义、常量、简单赋值、纯样式类名。
4. **跨页面完整流程**：交给 E2E，单元/集成环境测不出真实的跨系统集成问题。

示例：测行为 vs 测实现

```tsx
// 反例：测实现细节，重命名内部方法测试就挂
const wrapper = shallow(<Counter />);
wrapper.instance().incrementCount();
expect(wrapper.state('count')).toBe(1);

// 正例：测用户可观察的行为
render(<Counter />);
await user.click(screen.getByRole('button', { name: '+' }));
expect(screen.getByText('count: 1')).toBeInTheDocument();
```

**最佳实践**：
- 判断标准：这段代码的行为变化时，测试该不该失败？该失败就测，不该失败（纯重构）就不测。
- 不确定某条用例有没有价值时，用"删掉它会漏掉哪类 bug"来评估。



**评分维度**：
- 能清晰区分应测和不应测（50%）
- 有边界条件意识（30%）
- 能结合实际案例（20%）

---

**常见错误**：

- 用 shallow render + spyOn 测私有方法和内部 state，一次正常重构就红一片，团队开始畏惧重构。
- 为凑覆盖率给 trivial getter、常量文件补测试，覆盖率数字好看了但缺陷拦截能力没有变化。
- 只测 happy path，不测接口报错、空数据、权限不足等异常分支——而这些恰是线上问题的集中区。
- 在单元测试里 mock 掉所有协作模块（包括自己写的 service 层），测试全绿但模块拼起来就错。


**口头回答版**：
> 应该覆盖： - 核心业务逻辑和算法。 - 边界条件和异常分支。 - 公共工具函数和 hooks。 - 组件的关键交互和渲染结果。

---

<a id="FB-28-CP-A-001"></a>
### FB-28-CP-A-001：E2E 测试有哪些优缺点？如何选择测试范围？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
E2E 测试有哪些优缺点？如何选择测试范围。

**参考答案**：

**核心要点**：E2E 以最高的成本换取最高的业务信心，应严格限定在"失败代价高、其他层测不到"的核心链路上，而不是追求覆盖率。

**详细解释**：

优缺点对比：

| 维度 | 优点 | 缺点 |
|------|------|------|
| 真实性 | 真实浏览器 + 真实后端，最接近用户 | 环境变量多，天然不稳定（flaky） |
| 覆盖 | 能发现跨系统集成问题（登录态、网关、CDN） | 单条用例路径长，失败定位慢 |
| 成本 | 主链路回归价值大 | 分钟级执行、维护成本高、并行资源贵 |
| 反馈 | 发布信心强 | 反馈慢，不适合驱动开发 |

测试范围选择原则：

1. **选失败代价高的**：支付、下单、登录、核心数据提交——挂了直接影响收入的链路。
2. **选其他层测不到的**：跨系统跳转、OAuth 登录回流、真实文件上传、iframe 嵌入的第三方流程。
3. **选高频主路径**：覆盖 80% 用户行为的 20% 场景，不追求分支完备。
4. **能下沉就下沉**：表单校验规则、权限矩阵、列表分页边界——这些用集成测试几秒钟就能验证，放进 E2E 又慢又抖。

量化参考：一条 E2E 用例的执行成本约等于几十到上百条单元测试；业界普遍建议 E2E 控制在全部用例的 5-10%，只保留 P0 链路。

**最佳实践**：
- 给每条 E2E 用例标注业务价值和 owner，连续三个月没拦截过问题且维护频繁的用例，考虑下沉或删除。
- 范围评审放进测试方案：新需求先问"这条链路要不要进 E2E，还是集成测试就够"。



**评分维度**：
- 优缺点分析清晰（40%）
- 能给出选择原则（40%）
- 有成本控制意识（20%）

---

**常见错误**：

- 用 E2E 补单元测试的缺口：所有校验逻辑都开浏览器验证，套件膨胀到上千条、一次跑两小时，最后没人敢等 CI。
- 认为"E2E 越多质量越好"，忽视每条用例的数据准备、稳定性和定位成本，投入产出严重失衡。
- E2E 直接依赖测试环境的脏数据（固定账号、固定订单），环境一重建就批量失败。
- 出 bug 后不分析该在哪层拦截，一律"加条 E2E"，导致用例膨胀且同类型问题继续从底层逃逸。


**口头回答版**：
> 优点：最接近真实用户、覆盖完整流程、能发现集成问题。 缺点：执行慢、成本高、不稳定（受网络、环境、时序影响）。 选择范围：优先覆盖核心业务流程，如登录、注册、下单、支付、关键表单提交。 不要试图用 E2E 覆盖所有边界条件。

---

<a id="FB-28-CO-A-019"></a>
### FB-28-CO-A-019：什么是灰度发布？前端如何实现？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是灰度发布？前端如何实现。

**参考答案**：

**核心要点**：灰度发布是让新版本先服务一小部分用户、验证稳定后逐步放量的发布策略；前端实现的关键是"稳定的用户分桶 + 可控的版本/开关切换 + 可分组的监控"。

**详细解释**：

为什么需要灰度：前端发版直接全量，缺陷会同时击中全部用户；灰度把爆炸半径限制在小流量内，发现问题可秒级回退。

前端三种主流实现：

| 方案 | 机制 | 适用场景 |
|------|------|----------|
| Feature Flag | 代码内按开关走新旧逻辑，开关由配置中心按用户维度下发 | 功能级灰度，最常用 |
| 版本化资源 + 入口分流 | 网关/Edge 按分桶返回不同版本 HTML，静态资源带内容哈希 | 整站级版本灰度 |
| CDN 路径灰度 | 新版本发布到新路径，部分流量切过去 | 资源级灰度 |

用户分桶必须稳定——同一用户每次访问落在同一组：

```js
// 稳定分桶：用 hash 而非 Math.random
function bucketOf(userId) {
  let h = 0;
  for (let i = 0; i < userId.length; i++) {
    h = (h * 31 + userId.charCodeAt(i)) >>> 0;
  }
  return h % 100; // 0-99
}

const inGray = bucketOf(String(user.id)) < 5; // 5% 灰度
```

灰度维度：流量百分比、白名单（内部员工先行）、地域、设备/浏览器版本、业务线。

配套能力（没有这些不算完整灰度）：

- **分组对比监控**：灰度组与全量组分开统计 JS 错误率、接口失败率、转化率，而不是只看大盘。
- **放量标准**：例如"灰度组错误率增幅 < 5% 且观察 2 小时"才进入下一档。
- **回滚路径**：关闭 Feature Flag（秒级）> 切换入口版本（分钟级）> 重新部署（兜底）。

**最佳实践**：
- 静态资源用内容哈希 + 永久缓存，HTML 不缓存或短缓存，保证切版本时用户不会拿到"新 JS + 旧 HTML"的错配组合。
- 灰度期间保留旧版本资源，回滚不能依赖重新构建。


**评分维度**：
- 能解释灰度发布（30%）
- 能给出实现方式（40%）
- 能说明配套监控回滚（30%）

---

**常见错误**：

- 用 `Math.random() < 0.05` 做分桶：用户刷新一次就换组，新旧逻辑来回跳，数据不一致且问题无法复现。
- 前端只灰度 JS 资源，忽略 HTML 强缓存，导致部分用户拿到新旧错配的页面直接白屏。
- 灰度只看大盘错误率：1% 灰度组的问题被大盘稀释后完全看不出来，等于没有监控。
- 回滚方案是"重新打包发一版"，一次回滚要二十分钟，失去灰度"快速止损"的意义。


**口头回答版**：
> 灰度发布是先把新版本发布给少量用户验证，稳定后再逐步扩大范围的发布策略。 前端实现： - 按用户 ID hash 取模决定是否在灰度组。 - 按地域、设备、业务属性灰度。 - 通过配置中心或功能开关控制。

---

<a id="FB-28-CO-A-020"></a>
### FB-28-CO-A-020：前端错误监控应该覆盖哪些类型？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
前端错误监控应该覆盖哪些类型。

**参考答案**：

**核心要点**：前端错误监控要覆盖"代码错误、资源错误、接口错误、框架渲染错误、体验异常"五类，并为每类错误带上可定位的上下文（堆栈、面包屑、traceId、环境维度）。

**详细解释**：

| 类型 | 采集方式 | 注意点 |
|------|----------|--------|
| JS 运行时错误 | `window.addEventListener('error')` | 跨域脚本只报 "Script error"，需 `crossorigin` 属性 + CDN 配 CORS |
| Promise 未处理拒绝 | `unhandledrejection` 事件 | 现代代码大量 async/await，漏采会丢掉近半异常 |
| 资源加载失败 | error 事件的捕获阶段（资源错误不冒泡） | 可区分 CDN 故障与业务代码故障，重点监控静态资源域名 |
| 接口错误 | 封装 fetch/xhr 拦截器 | 区分 HTTP 状态错误与业务码错误，同时记录慢请求 |
| 框架渲染错误 | React ErrorBoundary / Vue `app.config.errorHandler` | 组件级崩溃与整页白屏分开统计 |
| 白屏/体验异常 | 根节点 DOM 采样、Web Vitals 劣化 | 用户"白屏但没有任何 JS 报错"只能靠采样发现 |

上报上下文决定能否定位：

- 压缩代码的堆栈必须配 sourcemap 还原，否则堆栈不可读。
- 面包屑（用户操作轨迹、最近 N 条请求）、traceId（串联后端日志）、版本号、用户分桶、UA/网络环境。
- 治理侧：按错误指纹去重聚合、按影响用户数排序、采样限流（错误风暴时降到 10% 采样）、告警分级。

采集示例：

```ts
window.addEventListener('error', (e) => {
  report({ type: 'js', message: e.message, stack: e.error?.stack });
});

window.addEventListener('unhandledrejection', (e) => {
  report({ type: 'promise', reason: String(e.reason) });
});

// 资源错误不冒泡，必须在捕获阶段监听
window.addEventListener('error', (e) => {
  const el = e.target;
  if (el instanceof HTMLScriptElement || el instanceof HTMLLinkElement || el instanceof HTMLImageElement) {
    report({ type: 'resource', url: el.src || el.href });
  }
}, true);
```

**最佳实践**：
- 核心指标是"影响用户数"和"错误率"，不是错误条数——一条高频报错刷屏会掩盖低频但致命的错误。
- 错误监控与版本绑定，发布后对比新旧版本错误率，直接支撑灰度与回滚决策。



**评分维度**：
- 类型全面（50%）
- 能说明上报信息（30%）
- 有经验（20%）

---

**常见错误**：

- 只接 `window.onerror`：Promise rejection、资源加载失败、框架渲染错误全部漏采，实际监控覆盖率可能不到一半。
- 不上传 sourcemap：线上堆栈全是压缩后的单行代码，根本无法定位到源码。
- 无采样、无聚合、全量上报：一次错误风暴打满上报配额并刷爆告警通道，真正的新错误被淹没。
- 把 HTTP 200 + 业务错误码当成功：接口监控全绿，但用户侧功能早已不可用。


**口头回答版**：
> 应覆盖： - JS 运行时错误。 - Promise 未捕获异常。 - 资源加载错误（JS/CSS/图片）。 - 自定义业务错误。

---

<a id="FB-28-CO-A-021"></a>
### FB-28-CO-A-021：可观测性是什么？前端如何实现？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
可观测性是什么？前端如何实现。

**参考答案**：

**核心要点**：可观测性是通过日志（Logs）、指标（Metrics）、链路追踪（Traces）三类信号推断系统内部状态的能力；前端落地以 RUM 真实用户监控为核心，并用 traceId 把用户操作与后端链路串起来。

**详细解释**：

三支柱在前端的映射：

| 支柱 | 前端形态 | 典型内容 |
|------|----------|----------|
| Metrics | RUM 性能与业务指标 | LCP/INP/CLS/FCP、JS 错误率、接口成功率与耗时、转化率 |
| Logs | 结构化行为与错误日志 | 用户操作面包屑、异常堆栈、关键业务事件 |
| Traces | 用户操作 → 接口 → 后端的链路 | 每个会话/操作生成 traceId，透传到 HTTP 头 |

落地要点：

1. **指标采集**：用 `PerformanceObserver` 采集 Web Vitals，关注 p75/p90 分位而不是均值——均值会掩盖慢用户。
2. **RUM 与合成监控互补**：RUM 反映真实用户分布（设备、网络、地域），合成监控（Lighthouse CI、定时拨测）提供稳定基线，两者缺一不可。
3. **链路打通**：前端在请求头注入 `x-trace-id`，后端日志和 APM 用同一 ID 关联；没有这一步，前端报错和后端日志永远是两张皮。

```ts
// 请求拦截器中透传 traceId，串联前后端日志
const traceId = crypto.randomUUID();
reportSpan({ name: 'click-checkout', traceId });

api.interceptors.request.use((config) => {
  config.headers['x-trace-id'] = traceId;
  return config;
});
```

4. **会话级聚合**：以 session 为单位组织数据，复盘一个用户投诉时能拉出他的完整操作序列和所有请求记录。

**最佳实践**：
- 埋点和指标定义要有 schema 规范、命名统一（如 `page_view`、`api_error`），否则数据量越大越不可信。
- 告警基于"用户影响"（错误率、慢请求占比）而非绝对条数。



**评分维度**：
- 理解可观测性三大支柱（40%）
- 能结合前端实现（40%）
- 有全链路意识（20%）

---

**常见错误**：

- 把可观测性窄化为"错误监控"：只接 Sentry 报异常，没有性能指标、行为日志和链路，慢白屏、接口慢这类问题完全不可见。
- 前端不发 traceId：排查"用户说下单失败"时，前端日志和后端日志无法关联，只能各自盲查。
- 只看平均耗时：p50 正常但 p95 已经 8 秒，慢用户群体的体验问题被均值掩盖。
- 埋点无规范随手加：字段名五花八门、同一事件多种写法，到分析阶段才发现数据不可用。


**口头回答版**：
> 可观测性是通过日志、指标、链路追踪理解系统运行状态的能力。 前端实现： - 日志：记录用户行为、错误、关键路径。 - 指标：Web Vitals、业务指标、错误率。 - 链路追踪：生成 trace ID，关联前后端请求。

---

<a id="FB-28-SD-P-001"></a>
### FB-28-SD-P-001：如何设计一个高效的 Code Review 流程？

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何设计一个高效的 Code Review 流程。

**参考答案**：

**核心要点**：高效的 Code Review 流程 = 小而快的 MR + 自动化先过滤 + 明确的责任与 SLA + 以学习为目标的反馈文化，让评审既不阻塞交付也不流于形式。

**详细解释**：

流程设计（以 MR 生命周期为主线）：

```text
作者自检（CI 预检通过、自查清单）→ 提交小批量 MR（≤400 行）
  → 系统分派 Reviewer（模块 Owner + 随机一名成员）
  → 自动化检查（lint / 类型 / 测试 / 覆盖率，机器先卡）
  → 人工评审（设计、逻辑、可读性，24h SLA）
  → 讨论收敛（区分阻塞/建议，resolve 机制）
  → 合并门禁（≥1 approve + CI 绿）→ 度量复盘
```

关键设计决策：

| 决策点 | 做法 | 理由 |
|--------|------|------|
| MR 粒度 | 单 MR ≤ 400 行，大需求拆成可独立合并的步骤 | 评审质量随行数断崖式下降 |
| 人机分工 | 风格、格式、简单规则全部交给 linter 和 CI | 人只讨论机器判不了的：设计、命名、边界、可测试性 |
| Reviewer 选择 | 模块 Owner 必审 + 一名非本模块成员 | 既保证上下文，又做知识扩散 |
| SLA | 评审请求 24h 内响应，紧急修复走快速通道 | 防止 MR 堆积阻塞交付 |
| 意见分级 | 阻塞（must fix）与建议（nit/TODO）明确标注 | 避免为风格偏好互相消耗 |
| 度量 | 评审响应时长、轮次、缺陷发现率、返工率 | 用数据发现流程瓶颈而非凭感觉 |

文化建设：

- 评审意见对事不对人，用提问代替命令（"这里如果用户重复提交会发生什么？"）。
- 定期把典型评审案例拿出来做内部分享，让评审同时承担新人培养职能。
- 反模式预警：LGTM 秒批、评审变成甩锅、评论区来回几十轮仍不拉会议。

**最佳实践**：
- 大改动强制先开设计评审（RFC），代码评审阶段不争论架构方向。
- 评论区超过 3 轮未收敛就转语音/会议，会后把结论同步回 MR。



**评分维度**：
- 流程具体可执行（40%）
- 有 checklist 意识（30%）
- 有文化建设和反馈机制（30%）

---

**常见错误**：

- 单次 MR 上千行：reviewer 只能走马观花，研究普遍表明超过约 400 行后缺陷发现率骤降，评审沦为形式。
- 自动化缺失：评审者在评论区争论分号和命名，真正的逻辑与边界问题反而没人看。
- 全员可批、无人负责：MR 挂三天没人看，作者私下找人点 approve，评审变成盖章。
- 意见不做分级：把"建议改名"和"这里有并发 bug"混在一起，作者在噪音中漏掉真正阻塞的问题。


**口头回答版**：
> 流程设计： 1. 小批量提交，单次 Review 不超过 400 行。 2. 使用 Review Checklist：正确性、可读性、可测试性、性能、安全。 3. 明确 Reviewer 责任，避免流于形式。 4. 区分阻塞性问题和建议性问题。

---

<a id="FB-28-CO-P-019"></a>
### FB-28-CO-P-019：你如何保证前端代码的可测试性？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
你如何保证前端代码的可测试性。

**参考答案**：

**核心要点**：可测试性不是靠写测试的人补出来的，而是在架构分层、依赖注入和评审机制中"设计进去"的——核心是让被测单元的依赖可控、输入输出可观察。

**详细解释**：

工程上从四个层面保证：

1. **架构分层**：业务逻辑（hooks/store/service）与 UI 组件分离，组件尽量"薄"。逻辑层可以脱离浏览器跑单测，UI 层只做渲染和事件转发。
2. **依赖显式化**：网络请求、时间、随机数、存储等副作用一律注入或通过接口抽象，禁止在业务函数里直接写死。

```ts
// 反例：时间依赖写死，测试无法覆盖"跨零点""月末"场景
export function isVipExpired(vipUntil: number) {
  return Date.now() > vipUntil;
}

// 正例：时钟作为参数注入，任何时间点都可测
export function isVipExpired(vipUntil: number, now: () => number = Date.now) {
  return now() > vipUntil;
}

test('到期边界：恰好超过到期时间 1ms 视为过期', () => {
  expect(isVipExpired(1700000000000, () => 1700000000001)).toBe(true);
});
```

3. **统一测试基建**：测试数据工厂、MSW 网络 Mock、自定义 render（带 router/store provider）由团队统一维护。写测试的边际成本足够低，可测试性问题才会被尽早暴露。
4. **流程卡口**：技术方案评审包含"怎么测"一节——新模块的测试分层、需要 mock 的边界；Code Review 把"组件里直接 fetch""核心逻辑塞在 useEffect 里无法独立验证"列为阻塞意见。

可测试性的可验证信号：

- 新逻辑写第一个测试所需的时间：如果超过半天都在搭 mock，说明耦合过高。
- 单测中 mock 对象的来源：mock 的全是自己写的模块，是分层失败的信号。
- 失败定位时间：测试红了能否一眼看出是哪个单元的哪种行为错了。

**最佳实践**：
- 优先使用 Testing Library 这类面向行为的测试方式，天然排斥对内部实现的依赖。
- 遗留代码不追求一次改造：新代码按标准执行，老代码在迭代触及处逐步做依赖抽取。



**评分维度**：
- 方法全面（50%）
- 能结合架构设计（30%）
- 有实际经验（20%）

---

**常见错误**：

- 在组件 `useEffect` 里直接 `fetch` 并 `setState`：测试时必须起 mock 服务器才能验证最简单的数据转换，纯逻辑无法脱离 UI 测试。
- 业务函数内部直接引用全局单例（`store.getState()`、window 上的全局配置）：测试间状态泄漏，用例顺序一换就挂。
- 时间、随机数不可注入：`Date.now()`、`Math.random()` 散落在逻辑里，到期、抽奖类功能的关键分支根本无法稳定覆盖。
- 把可测试性当成测试团队的事：开发只管"功能能跑"，写测试的人拿到代码发现每个函数都要 mock 五层依赖，最终只能放弃单测去堆 E2E。


**口头回答版**：
> 方法： 1. 业务逻辑与 UI 分离。 2. 依赖注入，避免硬编码依赖。 3. 减少全局状态和副作用。 4. 函数纯化，输入输出明确。

---

<a id="FB-28-CO-P-020"></a>
### FB-28-CO-P-020：代码覆盖率高是否等于代码质量高？为什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
代码覆盖率高是否等于代码质量高？为什么。

**参考答案**：

**核心要点**：不等于。覆盖率度量的是"代码有没有被测试执行到"，而不是"测试能不能发现缺陷"。覆盖率高只排除了"完全没测"这一种风险，断言质量、用例设计、核心路径是否被验证，覆盖率一概看不出来。

**详细解释**：

为什么高覆盖率不等于高质量：

1. **覆盖率没有断言意识**。`test('add runs', () => add(1, 2))` 这种只调用不断言的测试能把覆盖率刷上去，但对任何回归都无能为力。
2. **行覆盖掩盖分支遗漏**。`if (a && b)` 只测 `a=true,b=true` 一条路径，行覆盖率 100%，但 `a=false` 的分支从未执行。
3. **容易测的代码先被覆盖**。getter、常量定义、配置对象贡献了大部分覆盖率数字，而真正高风险的金额计算、状态机、并发逻辑可能没被测到。
4. **古德哈特定律**：指标一旦成为目标就会失效。覆盖率被当成 KPI 考核时，团队会用最低成本刷数字，测试质量反而下降。

更可靠的做法：

| 手段 | 作用 |
|------|------|
| 增量覆盖率门禁 | 只要求新增/修改代码的分支覆盖达标，避免被历史代码拖累 |
| 变异测试（Stryker） | 故意改坏源码看测试能否"杀死变异体"，直接度量测试有效性 |
| 缺陷逃逸率 | 统计上线后才发现的缺陷比例，从结果端验证测试体系 |
| 核心路径清单 | 对支付、登录等关键链路做用例级审查，而非只看数字 |

**最佳实践**：
- 覆盖率当"风险雷达"用：未覆盖的文件就是风险清单，而不是要消灭的数字。
- 核心模块看分支覆盖率 + 变异分数，UI 展示层可放宽。
- 评审测试代码时重点看断言是否验证了行为，而不是覆盖了多少行。


**评分维度**：
- 能明确区分（40%）
- 能举反例（30%）
- 能说明正确态度（30%）

---

**常见错误**：

- 用 `expect(wrapper).toBeTruthy()`、只调用不断言等方式刷覆盖率，把"执行过"当成"验证过"。
- 拿两个风险完全不同的模块横向比较覆盖率，得出"90% 的模块比 60% 的质量好"的错误结论。
- 只提"覆盖率不代表质量"却给不出替代度量手段（变异测试、缺陷逃逸率），答案停在批判没有建设性。


**口头回答版**：
> 高覆盖率只说明测试执行了代码，但不说明测试有效。 反例： - 测试没有断言，只是调用了一下函数。 - 测试覆盖了代码但忽略了边界条件。 - 测试大量覆盖简单 getter/setter，核心业务逻辑反而覆盖不足。

---

<a id="FB-28-SC-P-024"></a>
### FB-28-SC-P-024：线上出现 Bug 后，除了修复，你还应该做什么？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
线上出现 Bug 后，除了修复，你还应该做什么。

**参考答案**：

**核心要点**：修完 Bug 只是止血。完整闭环是"止损 → 定位 → 修复验证 → 回归防护 → 复盘改进 → 同步相关方"，后三步决定同类 Bug 会不会再犯。

**详细解释**：

按时间顺序分六步：

1. **止损优先**：先回滚、降级或关闭 Feature Flag 恢复服务，再在不受时间压力的状态下定位根因。修复和止损可以并行，但不要边查边改线上。
2. **定位根因**：用错误监控的堆栈 + Source Map、用户行为回放、接口日志还原复现路径；区分"触发点"和"引入点"（哪个 MR 引入的）。
3. **修复与验证**：修复后至少在本地、测试环境验证，高优 Bug 走灰度通道逐步放量，不要直接全量。
4. **补回归测试**：为这个 Bug 写一个能在修复前失败、修复后通过的自动化用例。这是"除修复外"最具体、最容易被遗漏的一步。
5. **复盘沉淀**：开不追责（blameless）复盘会，回答三个问题：为什么测试没拦住？为什么监控没发现/发现晚？流程上改什么？产出带 owner 和截止时间的 action items。
6. **同步与文档**：通知客服/业务方口径，更新应急预案和排查手册，共性问题形成 lint 规则或 CI 检查防止复发。

**最佳实践**：
- 给 Bug 分级（P0 白屏/资损、P1 核心流程、P2 一般体验），不同级别对应不同的响应时效和复盘深度。
- 复盘结论要能落到工具层：缺监控补监控、缺门禁补门禁，而不是"下次注意"。



**评分维度**：
- 流程完整（50%）
- 强调复盘和预防（30%）
- 有沟通意识（20%）

---

**常见错误**：

- 修复完直接合并上线，不写回归测试，同一问题几个月后换个形式复发。
- 把复盘会开成追责会，导致团队隐瞒问题、根因分析流于表面。
- 只修"触发点"不查"引入点"：比如接口返回异常字段导致白屏，只加了空值兜底，没查后端为什么改了字段、契约测试为什么没拦住。
- 线上热修复绕过正常 CI 和评审，事后又不回同步主干，导致下一个版本把热修代码覆盖丢失。


**口头回答版**：
> 1. 快速止损：回滚、降级、热修复。 2. 定位根因：日志、监控、复现路径。 3. 修复并验证：本地、测试环境、灰度环境。 4. 补充测试：增加回归测试，防止再次出错。

---

<a id="FB-28-CP-P-001"></a>
### FB-28-CP-P-001：如何选择前端测试框架和工具？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何选择前端测试框架和工具。

**参考答案**：

**核心要点**：先定测试策略（测什么、在哪一层测），再按"技术栈契合度、稳定性、执行速度、CI 集成成本、团队学习曲线"五个维度选工具，最后用一个小规模 POC 验证后再全量推广。

**详细解释**：

评估维度与决策方法：

1. **技术栈契合度**：构建工具决定单测框架——Vite 项目选 Vitest（共用 transform 配置、原生 ESM/TS）；存量 Webpack + Jest 项目没有痛点就不迁。
2. **分层组合而非单一工具**：没有框架能同时干好所有层，常见组合是：

| 层级 | 推荐 | 理由 |
|------|------|------|
| 单元/组件 | Vitest + Testing Library | 快、行为驱动、API 与 Jest 兼容 |
| 接口 Mock | MSW | 单测和 E2E 复用同一份 mock |
| E2E | Playwright | 多浏览器原生、自动等待稳、trace 诊断强 |
| 视觉回归 | Chromatic / Percy | 组件库场景接 Storybook |
| 契约测试 | Pact | 前后端并行开发防接口漂移 |

3. **稳定性优先于功能**：E2E 工具重点考察自动等待机制和失败诊断（截图/trace/视频），flaky 率高 10% 意味着团队会对测试失去信任。
4. **CI 成本**：单机并行能力、分片支持、资源消耗；Playwright 单机多 worker，Cypress 横向扩展需要额外的编排。
5. **落地方式**：选一个中等复杂度的业务模块做 POC，跑两周看 flaky 率和编写成本，用数据说服团队，而不是写 PPT 对比。

**最佳实践**：
- 选型结论写成 ADR，记录评估维度、被否方案和原因，避免半年后重蹈争论。
- 无论选什么，先沉淀一套"最小可运行模板"（配置 + 示例用例 + CI 接入），降低团队上手门槛。


**评分维度**：
- 选择维度合理（40%）
- 能给出工具组合（40%）
- 不盲目追新（20%）

---

**常见错误**：

- 按 GitHub star 或"社区都在用"选型，不评估存量用例迁移成本和团队学习曲线。
- 试图用一个框架覆盖所有测试层级，比如全部用 Cypress 连纯函数逻辑也走浏览器跑。
- 只看工具能力不看 CI 约束，选完才发现流水线资源撑不起并行，整套 E2E 被迫只在夜间跑。


**口头回答版**：
> 选择维度： 1. 团队技术栈（React/Vue/Angular）。 2. 测试类型需求（单元/集成/E2E）。 3. 执行速度和稳定性。 4. 生态与社区活跃度。

---

<a id="FB-28-CO-P-021"></a>
### FB-28-CO-P-021：什么是功能开关（Feature Toggle）？它和质量保障有什么关系？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是功能开关（Feature Toggle）？它和质量保障有什么关系。

**参考答案**：

**核心要点**：Feature Toggle（功能开关）是在不改代码、不重新部署的前提下，于运行时控制功能对谁可见的机制。它把"部署"和"发布"解耦，是灰度、快速止损、主干开发这些质量手段的基础设施。

**详细解释**：

常见开关类型：

| 类型 | 用途 | 生命周期 |
|------|------|----------|
| Release Toggle | 未完成功能先合主干，关闭状态上线 | 短，功能全量后即删 |
| Ops Toggle | 大促降级、关闭高负载功能 | 中长期 |
| Experiment Toggle | A/B 实验、灰度放量 | 实验周期内 |
| Permission Toggle | 按用户等级/租户开放 | 长期，演变成配置 |

与质量保障的关系：

1. **灰度发布**：1% → 10% → 100% 按用户放量，问题暴露在最小范围。
2. **秒级止损**：线上出问题关闭开关即回退，不用回滚部署，MTTR 从小时级降到分钟级。
3. **主干开发（Trunk-Based Development）**：半成品功能以关闭状态合入主干，避免长生命周期分支的合并地狱，CI 始终验证最新代码。
4. **测试左移**：QA 可以在生产环境用白名单提前验证新功能，测试环境和生产配置差异缩小。

实现与治理要点：

```ts
// 开关从配置中心读取，支持按用户属性定向
function Payment({ flags }: { flags: Flags }) {
  return flags.newPaymentFlow ? <NewPayment /> : <LegacyPayment />;
}
```

- 开关必须有生命周期管理：每个开关登记 owner 和预期删除时间，功能全量后连同旧分支代码一起删，否则开关堆积成技术债。
- 测试要覆盖开和关两条路径，CI 里至少各跑一遍核心用例。

**最佳实践**：
- 开关状态变更要有审计日志和审批，生产改开关视同一次发布。
- 开关判断集中在边界层（路由、模块入口），不要散落几十个 `if (flag)` 在业务细节里。



**评分维度**：
- 理解功能开关（30%）
- 能说明与质量的关系（50%）
- 有实际使用经验（20%）

---

**常见错误**：

- 功能全量上线后开关和旧代码分支一直不删，半年后没人敢动，开关本身变成系统里最危险的部分。
- 只测试开关开启的路径，关闭路径的布局错乱、接口报错直到回退时才暴露。
- 开关散落在各处 `if` 里且变更无审计，出问题查不到谁在什么时间打开了哪个开关。


**口头回答版**：
> 功能开关是在运行时控制功能开启或关闭的机制。 它和质量保障的关系： - 支持灰度发布，降低新功能风险。 - 支持 A/B 测试，验证功能效果。 - 出问题可快速关闭，无需重新发布。

---

<a id="FB-28-CO-P-022"></a>
### FB-28-CO-P-022：如何度量前端代码质量？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何度量前端代码质量。

**参考答案**：

**核心要点**：单一指标度量不了质量，要用"静态质量 + 测试有效性 + 流程健康 + 线上结果"四类指标组合度量，并且看趋势而非绝对值，避免指标异化为考核工具。

**详细解释**：

四层度量框架：

| 层 | 指标 | 工具/来源 |
|----|------|-----------|
| 静态质量 | Lint 违规数、TS 严格度（any 数量）、圈复杂度、重复代码率 | ESLint、tsc、SonarQube |
| 测试有效性 | 分支覆盖率、增量覆盖率、变异分数、flaky 率 | Istanbul/V8 coverage、Stryker |
| 流程健康 | CI 通过率、MR 平均大小、评审时长、部署频率 | CI 平台数据 |
| 线上结果 | JS 错误率、缺陷逃逸率、回滚率、MTTR | 监控平台、缺陷系统 |

三条使用原则：

1. **看趋势不看绝对值**：覆盖率从 40% 升到 60% 是有意义的信号；两个项目 80% 和 75% 的横向对比没有意义，因为风险分布不同。
2. **警惕古德哈特定律**：指标一旦与绩效挂钩就会被博弈。覆盖率挂 KPI 就出现无断言测试；缺陷数挂 KPI 就出现缺陷不报。度量用于发现改进点，不用于排名考核。
3. **指标要能指导动作**：每个指标都要回答"超标了我做什么"。圈复杂度超标→拆分函数；flaky 率超标→隔离治理。不能触发动作的指标是噪音。

落地建议：先用最痛的点选 2-3 个指标（比如缺陷逃逸率 + 增量覆盖率）跑起来，做成看板按迭代回顾，逐步扩展，而不是一次性建几十个指标。


**评分维度**：
- 维度全面（50%）
- 能量化指标（30%）
- 有正确态度（20%）

---

**常见错误**：

- 把代码覆盖率当成唯一的质量指标，忽略断言质量、线上缺陷这些结果端信号。
- 指标直接挂团队/个人绩效考核，引发刷数字行为，度量体系失去真实性。
- 一次上线几十个指标但没有基线和阈值定义，看板数据没人看、超标了也没人知道该做什么。


**口头回答版**：
> 度量维度： 1. 代码规范合规率（Lint 错误数）。 2. 测试覆盖率（行/分支/函数）。 3. 圈复杂度和重复代码率。 4. 线上 Bug 数和 Bug 密度。

---

<a id="FB-28-SD-R-033"></a>
### FB-28-SD-R-033：设计一个前端质量保障平台，你会包含哪些模块？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
设计一个前端质量保障平台，你会包含哪些模块。

**参考答案**：

**核心要点**：质量保障平台的核心不是堆功能，而是把"代码提交 → CI → 测试 → 发布 → 线上监控"各环节已有的数据打通，形成可追溯的质量链路，并在关键节点提供门禁能力。

**详细解释**：

按数据流划分模块：

1. **代码分析模块**：MR 触发静态检查（lint、类型、复杂度、重复率、依赖漏洞），产出增量质量报告，支持评论到 MR 上。
2. **测试执行与报告模块**：统一管理单元/集成/E2E 的执行调度、并行分片、失败重试；沉淀用例级历史（通过率、耗时、flaky 标记），支持失败归因（代码改动/环境/用例本身）。
3. **覆盖率与趋势模块**：文件级覆盖热力图、增量覆盖率、按迭代的趋势曲线；对核心模块支持变异测试任务。
4. **发布门禁模块**：把灰度策略、Feature Flag、发布审批、一键回滚做成平台能力，门禁规则（如"错误率 < 0.1% 才能放量到下一阶段"）配置化。
5. **线上监控关联模块**：错误监控、性能指标按版本/发布批次维度聚合，让"这次发布引入了什么问题"可查询。
6. **度量看板模块**：按团队/项目/时间维度展示缺陷逃逸率、部署频率、MTTR 等指标，服务复盘而不是考核排名。
7. **复盘与知识库模块**：事故时间线、根因、action item 跟踪闭环。

关键设计决策：

- **集成而非自造**：Sentry、CI、Pact 等能力优先集成，平台做数据汇聚和流程编排，不重复造轮子。
- **数据模型以"变更"为中心**：一次 MR 串联起静态检查、测试结果、发布批次、线上错误，这是平台相对分散工具的核心价值。
- **MVP 起步**：第一期只做"CI 数据 + 覆盖率 + 发布关联"三件事，验证团队真的用，再扩展。

**最佳实践**：
- 门禁规则平台配置化，但每个规则要有 owner 和豁免审批流程，防止门禁被随意绕过。
- 平台自身要有 SLA 和降级策略：平台挂了不能阻塞所有团队发版（门禁可临时降级为 CI 原生检查）。



**评分维度**：
- 模块设计全面（50%）
- 能说明模块间关系（30%）
- 有平台化思维（20%）

---

**常见错误**：

- 第一期就大而全，八个模块同时开发，半年后没有一个模块好用，团队继续用原始工具。
- 各模块数据各自存储、无法按 MR/版本关联，平台沦为"把分散的看板放同一个域名下"。
- 把平台指标用于团队排名考核，导致数据被刷、团队抵触接入，平台失去真实性基础。


**口头回答版**：
> 模块设计： 1. 代码质量模块：Lint、类型检查、重复代码、复杂度分析。 2. 测试模块：单元/集成/E2E 测试执行、覆盖率报告、测试趋势。 3. 发布模块：CI/CD 流水线、灰度开关、版本管理。 4. 监控模块：错误监控、性能监控、业务监控。

---

<a id="FB-28-CO-R-001"></a>
### FB-28-CO-R-001：你如何平衡“快速迭代”和“高质量”？

**题型**：概念题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
你如何平衡“快速迭代”和“高质量”。

**参考答案**：

**核心要点**：这不是一个二选一的天平。长期来看质量是速度的前提——返工、线上故障、敬畏式修改（不敢改的老代码）才是拖慢迭代的主因。真正的平衡手段是用工程方法把质量成本降下来，而不是在"快"和"好"之间做取舍。

**详细解释**：

具体策略：

1. **质量左移**：缺陷越晚发现越贵。用 TS 严格模式、lint、单测在编码阶段拦截，比上线后修复便宜一个数量级。左移做得越好，"保质量"对速度的占用越小。
2. **自动化替代人工**：重复检查（格式、回归测试、兼容性截图）全部交给 CI，人工只花在设计和判断上。机器做质量检查不占迭代时间。
3. **风险分层投入**：核心链路（支付、登录）高标准——评审 + 测试 + 灰度全套；实验性、可快速回滚的功能允许"先跑起来"。一刀切的高标准和一刀切的速度优先都是懒惰的决策。
4. **小批量交付**：大需求拆成可独立上线的增量，单次变更越小，风险越低、评审越快、回滚越容易，速度和质量同时受益。
5. **灰度与开关兜底**：接受"不可能零缺陷上线"的现实，用灰度控制和快速回滚把缺陷代价降到可接受，换取迭代速度。
6. **用数据校准**：当缺陷逃逸率、回滚率上升说明质量欠账过多；当交付周期拉长、CI 耗时膨胀说明质量流程过载。按数据调平衡，而不是按感觉。

**最佳实践**：
- 对"砍测试赶进度"明确底线：可以缩减的是范围，不是质量。功能少做一点可以，带着已知缺陷上线不行。
- 定期算"质量成本账"：线上故障处理工时 vs 预防投入工时，用事实回答"质量是不是拖慢了速度"。


**评分维度**：
- 不极端化（30%）
- 有具体策略（50%）
- 有度量意识（20%）

---

**常见错误**：

- 把两者当零和博弈，赶进度时第一反应是砍测试和评审，结果线上故障返工吃掉更多时间。
- 无差别高标准：一个三天后就要下线的活动页也要求 80% 覆盖率和双评审，把"质量"变成官僚流程。
- 只有口号没有机制：嘴上说"两手抓"，但团队没有灰度、没有自动化，最后质量靠加班人肉保证。


**口头回答版**：
> 平衡策略： 1. 质量左移：在开发阶段预防问题，减少后期修复成本。 2. 自动化：把重复检查交给 CI，减少人工负担。 3. 风险分层：核心功能严格把关，实验性功能灵活处理。 4. 灰度和开关：快速上线但控制风险。

---

<a id="FB-28-CO-R-002"></a>
### FB-28-CO-R-002：前端在 DevOps 中应该承担什么角色？

**题型**：概念题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
前端在 DevOps 中应该承担什么角色。

**参考答案**：

**核心要点**：在 DevOps 语境下前端要对"代码从提交到用户浏览器"的全链路负责，而不只是写页面。前端是自身交付流水线的建设者和运行时质量的第一责任人。

**详细解释**：

具体职责：

1. **流水线共建**：前端主导自己 CI/CD 的阶段设计——依赖缓存、lint/类型/测试门禁、构建产物管理、部署预览；而不是把 Jenkinsfile 丢给运维。
2. **发布策略**：灰度方案、CDN 缓存与版本切换、Feature Flag、秒级回滚能力由前端设计和演练。静态资源"发布即生效、无进程隔离"的特点决定了前端必须自建发布安全网。
3. **运行时观测**：JS 错误、Web Vitals、接口成功率、白屏率的采集与告警。后端看不到浏览器里的问题，前端不做就没人做。
4. **依赖供应链管理**：npm 依赖审计、lockfile 管理、第三方脚本的监控与降级策略，前端是供应链攻击进入公司的主要入口之一。
5. **跨角色协作**：与后端对齐接口契约和全链路追踪（trace id 贯通），与运维/SRE 对齐告警分级和 on-call 边界，与 QA 共建自动化测试基建。

认知转变：衡量前端工作的终点不是"代码合入主干"，而是"变更安全地到达用户且被观测"。DevOps 的"谁构建谁运行"（you build it, you run it）对前端同样成立。

**最佳实践**：
- 前端要有自己的 on-call 或值班响应机制，线上 JS 错误率飙升时能有人兜底，而不是等后端值班转告。
- 把发布回滚做成平台化按钮并定期演练，紧急时刻的第一次回滚不该是第一次用回滚功能。


**评分维度**：
- 角色认知清晰（40%）
- 能说明跨团队协作（30%）
- 有全链路意识（30%）

---

**常见错误**：

- 认为构建、部署、监控是"运维的事"，前端只交付 dist 目录，出问题两手一摊。
- 流水线设计甩给不熟悉前端的 CI 团队，导致没有依赖缓存、没有增量检查，前端 CI 又慢又不可靠。
- 前端不参与告警响应，线上 JS 大面积报错时后端值班看不懂前端堆栈，MTTR 被协作摩擦放大。


**口头回答版**：
> 前端在 DevOps 中的角色： 1. 把构建、测试、部署流程自动化。 2. 参与监控和可观测性建设。 3. 负责前端发布策略（灰度、回滚）。 4. 与后端、运维协作，打通全链路追踪。

---

<a id="FB-28-SS-R-031"></a>
### FB-28-SS-R-031：如何建立团队的工程质量文化？

**题型**：软技能题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
如何建立团队的工程质量文化。

**参考答案**：

**核心要点**：质量文化的本质是降低"做对的事"的成本、提高"做错的事"的成本，让质量行为成为默认路径而不是额外负担。文化靠机制和激励塑造，不靠宣贯。

**详细解释**：

落地路径（按优先级排序）：

1. **领导层以身作则**：管理者在排期冲突时是否愿意为质量兜底，决定文化真伪。如果 leader 每次都砍测试赶上线，墙上的质量标语就是反宣传。
2. **把规范变成工具**：规范写成文档没人看，固化成 ESLint 规则、CI 门禁、脚手架模板才是默认路径。目标是"想不守规矩比守规矩更麻烦"。
3. **质量可视化**：覆盖率趋势、缺陷逃逸率、flaky 率做成看板在团队例会上过一遍，让进步和问题都可见。
4. **正向激励**：公开认可补测试、做重构、主动报隐患的人；评审中高质量的意见被采纳也值得记录。激励对象应该是"预防问题"而不只是"救火英雄"。
5. **不追责的复盘**：事故复盘对事不对人，blameless postmortem。如果报问题会被追责，团队会学会隐藏问题，监控告警会被人为消音——这是质量文化崩溃的起点。
6. **质量人人有责**：质量内建到开发职责（你写的代码你负责测试和线上表现），测试/平台团队提供工具和兜底，不做"替罪羊部门"。
7. **留出容量**：迭代排期默认预留技术债偿还时间（如 10-20%），让做质量改进不需要特批。

衡量文化是否建成：新人入职是否需要被"提醒"才写测试？出问题后团队第一反应是定位还是甩锅？这两个问题的答案就是文化现状。

**最佳实践**：
- 从一个高可见度的痛点切入（比如每周都炸的发布流程），做出成功案例再推广，比全面铺开有效。
- 文化建设的周期以年计，用季度级别的指标趋势（缺陷逃逸率、部署频率）向管理层证明投入产出。


**评分维度**：
- 文化建设思路全面（50%）
- 强调工具和文化结合（30%）
- 有激励机制（20%）

---

**常见错误**：

- 靠发文件、开宣讲会"建设文化"，没有任何工具和流程变化，两个月后一切照旧。
- 复盘会追责到人，导致团队隐藏小事故、监控告警被人为屏蔽，文化反而恶化。
- 只奖励救火不奖励防火：深夜修故障的人被表彰，提前把隐患消掉的人无声无息，团队学会了"养蛊"。
- 质量活动全靠加班时间做，传递出"质量是正事之外的负担"的信号。


**口头回答版**：
> 1. 领导层重视，把质量纳入团队目标。 2. 建立规范和工具，降低遵循成本。 3. 把质量指标可视化，让团队看到进步。 4. 奖励写测试、做重构、发现问题的人。

---

<a id="FB-28-CO-R-003"></a>
### FB-28-CO-R-003：前端质量保障中，最容易被忽视但影响巨大的问题是什么？

**题型**：概念题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
前端质量保障中，最容易被忽视但影响巨大的问题是什么。

**参考答案**：

**核心要点**：最典型的是"异常路径与边界状态"——网络超时、接口报错、数据为空、慢网降级。开发 demo 和评审都走 happy path，而真实用户的大量体验发生在异常路径上；其次是第三方脚本治理、监控盲区和兼容性，这些不在常规测试视野内却直接影响线上质量。

**详细解释**：

按"被忽视程度 × 影响面"排序：

1. **异常路径与边界状态**：接口 500、超时、返回空数组、字段缺失时的页面表现。开发自测走通主流程就算完，测试用例集中覆盖正常路径，结果用户看到的"白屏"大多发生在异常分支。治理方法：接口 Mock 工具（MSW）常态化覆盖错误态，核心页面要求空态/加载态/错误态三态设计评审。
2. **第三方脚本失控**：统计、广告、客服 SDK 以同步方式阻塞主线程、携带未知错误、私自加载二级资源。治理方法：统一接入审批、async/defer 加载、性能预算约束、监控其报错并支持一键下线。
3. **监控盲区**：只接了 JS 错误监控，没有白屏检测（DOM 探针）、接口慢请求、资源加载失败、业务漏斗指标。线上问题靠用户投诉才发现，等于没有监控。
4. **兼容性与弱网**：只在最新 Chrome 千兆网络下开发，忽略老 WebView、低端机、弱网重试。真实用户环境差异远大于开发机。
5. **发布链路无灰度无回滚**：平时感知不到，第一次大故障才发现回滚要重新构建部署 20 分钟。

共性规律：这些问题都不在"功能需求"里，PRD 不会写"接口失败时要优雅降级"，所以需要工程质量体系（Checklist、测试规范、监控 SLO）来兜底，而不是指望每个开发者自发想到。

**最佳实践**：
- 把"异常路径"显式写进需求验收标准：每个接口调用点必须回答"失败了用户看到什么"。
- 用混沌工程思路主动制造异常（断网、慢接口）走查核心页面，比被动等线上暴露便宜得多。


**评分维度**：
- 能指出多个被忽视点（50%）
- 能说明影响（30%）
- 有改进建议（20%）

---

**常见错误**：

- 答案罗列一堆点但说不出"为什么被忽视"（需求不覆盖、测试默认 happy path）这一根因，也没有对应的体系化治理手段。
- 把"被忽视的问题"答成"测试覆盖率不够"，落回测试数量的老生常谈，没有覆盖监控盲区、第三方脚本这类测试之外的维度。
- 只指现象不给验证方法：说不清如何用白屏探针、慢接口监控等手段确认问题存在及改进有效。


**口头回答版**：
> 常见被忽视的问题： 1. 第三方脚本：广告、统计脚本导致性能和安全问题。 2. 异常路径：网络超时、接口报错、数据为空时的处理。 3. 浏览器兼容性：旧版本浏览器、低网速环境。 4. 可访问性（A11y）：视障用户无法使用。

---

<a id="FB-28-SC-R-002"></a>
### FB-28-SC-R-002：如果团队完全没有测试，你会如何推动测试落地？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：单元测试、测试策略、E2E、自动化、工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
如果团队完全没有测试，你会如何推动测试落地。

**参考答案**：

**核心要点**：不要一上来追求覆盖率指标，先用一个高价值试点证明"测试能省钱"，再把成功路径工具化、流程化推广。推动的顺序是：赢得信任 → 做出样板 → 降低门槛 → 纳入流程。

**详细解释**：

分四阶段推进：

1. **建立共识（第 1-2 周）**：用数据说话——统计近半年线上缺陷的修复工时、回滚次数，换算成成本，向管理层和团队说明测试的 ROI。反对声音通常是"没时间写测试"，要正面回应：试点阶段不增加业务排期压力。
2. **试点破冰（第 3-6 周）**：选一个逻辑重、改动频繁、出过线上事故的模块（如价格计算、表单校验），配好 Vitest + Testing Library + CI 接入，写出 20-30 个高质量用例。目标不是覆盖率，而是让测试在下次重构时真的拦住一个回归——一个真实的"测试救命"案例比十次宣讲有用。
3. **工具化降门槛（第 2-3 月）**：把试点沉淀为基建——测试模板、数据工厂、MSW mock 方案、VS Code 片段、文档和一次内部分享。让后来者写测试的边际成本接近零。
4. **纳入流程（第 4 月起）**：新代码 CI 卡增量覆盖率（而非全量），MR 模板加测试确认项，缺陷复盘必问"这个 bug 能不能用测试防住"。老代码不强求补测，随改动顺带补（ratchet 策略，覆盖率只许升不许降）。

关键避坑：

- **不设全量覆盖率 KPI**：从零开始的团队定 80% 目标只会逼出无断言测试，反而毁掉测试文化的信誉。
- **先补核心链路 E2E 再做全量单测**也是一种可行顺序：少数几个主流程 E2E 提供的业务信心，可能比几百个单测更高，按项目痛点选切入点。

**最佳实践**：
- 找到团队里 1-2 个愿意写测试的人组成种子小组，质量推动靠同伴影响而非行政命令。
- 每季度回顾试点数据（缺陷趋势、CI 反馈时长），向管理层持续证明价值。


**评分维度**：
- 有循序渐进策略（40%）
- 强调基础设施和流程（40%）
- 有度量反馈机制（20%）

---

> **领域编号**：A04 质量保障  
> **最后更新**：2026-06-18

**常见错误**：

- 一上来定"三个月覆盖率 80%"的 KPI，团队用无断言测试刷数字，测试体系刚建立就信誉破产。
- 要求暂停业务开发"集中补测试"，制造业务与质量的直接对立，管理层和业务方从此敌视测试。
- 只靠一个热心人单打独斗写测试，没有 CI 门禁和流程固化，这个人一离开测试体系立即荒废。


**口头回答版**：
> 推动步骤： 1. 获得支持：向团队和管理层说明测试的长期价值。 2. 选择试点：从核心、稳定、少依赖的模块开始。 3. 提供基础设施：测试环境、Mock 工具、CI 集成。 4. 编写示例：写几个高质量测试作为样板。

<a id="FB-28-CO-B-009"></a>
### FB-28-CO-B-009：前端质量保障的核心维度

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：质量保障、测试、代码质量、可维护性、监控
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明前端质量保障应覆盖哪些维度。

**参考答案**：

**核心要点**：前端质量保障覆盖"编码前预防 → 编码中内建 → 集成拦截 → 发布控制 → 线上观测"五个维度，核心理念是分层拦截——缺陷越晚发现修复成本越高。

**详细解释**：

| 维度 | 保障内容 | 典型手段 |
|------|----------|----------|
| 功能正确性 | 需求被正确实现，边界被处理 | 单元/集成/E2E 测试、契约测试 |
| 代码质量 | 可读、可维护、无低级错误 | TypeScript 严格模式、ESLint、代码评审 |
| 性能体验 | 加载快、交互流畅 | 性能预算、Web Vitals 监控、产物体积门禁 |
| 安全性 | 不被 XSS/CSRF/供应链攻击 | 依赖审计、CSP、安全编码规范 |
| 兼容性 | 目标浏览器/设备表现一致 | Browserslist、多浏览器 E2E、真机测试 |
| 可观测性 | 线上问题能被发现和定位 | 错误监控、埋点、白屏检测、告警 |

三个关键认知：

1. **质量是分层拦截而非单点保障**：静态检查拦拼写和类型错误，测试拦逻辑错误，灰度拦集成与流量问题，监控兜底。任何一层缺失都会导致缺陷穿透到下一层。
2. **线上观测是质量体系的一部分**：很多人把质量保障等同于"上线前的测试"，但灰度期间的指标监控和快速回滚才是控制爆炸半径的关键。
3. **流程与工具缺一不可**：只有工具没有门禁和复盘，体系会随时间腐化。

**最佳实践**：
- 落地时先盘点现状，找缺陷逃逸最严重的环节优先补齐，而不是六个维度同时铺开。
- 每个维度设可量化指标：增量覆盖率、CI 通过率、JS 错误率、LCP 达标率。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：功能质量、代码质量 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把质量保障等同于"写自动化测试"，完全忽略静态检查、发布控制和线上监控。
- 按工具罗列答案（Jest、Cypress、Sentry）却说不出每个工具拦截的是哪个阶段的什么风险。
- 只讲上线前环节，不提灰度、回滚与线上观测，漏掉质量闭环的"最后一公里"。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 功能质量；代码质量；性能质量；安全质量；可观测性；流程质量。同时要避免只依赖人工测试。

---

<a id="FB-28-CO-A-022"></a>
### FB-28-CO-A-022：单元测试、集成测试、E2E 测试的边界

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：测试金字塔、单元测试、集成测试、E2E
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释三种测试类型的职责、成本与覆盖建议。

**参考答案**：

**核心要点**：三者的边界由"隔离范围"划定——单元测试隔离一切外部依赖只验自身逻辑；集成测试验证模块间协作（允许真实依赖或部分 Mock）；E2E 在真实环境中模拟用户走完整个链路。边界判断标准是"这个用例失败时，能否精确定位到问题在哪一层"。

**详细解释**：

| 维度 | 单元测试 | 集成测试 | E2E 测试 |
|------|----------|----------|----------|
| 测试对象 | 纯函数、组件、Hook | 组件 + Store + API 的协作 | 完整应用 + 真实浏览器 + 后端 |
| 外部依赖 | 全部 Mock/Stub | Mock 网络层（MSW），其余尽量真实 | 尽量真实，可连测试环境后端 |
| 速度 | 毫秒级 | 百毫秒到秒级 | 秒到分钟级 |
| 失败定位 | 精确到函数 | 定位到模块交互 | 只知道"这条用户路径挂了" |
| 数量占比 | 最多（~70%） | 中等（~20%） | 最少（~10%） |

边界上最容易混淆的两个点：

1. **组件测试算单元还是集成？** 用 Testing Library 渲染一个组件并 Mock 掉 API，严格说是"组件级集成测试"——它验证了模板、状态、事件协作。业界更务实的分类是：凡是 jsdom 里跑的、MSW Mock 网络的都归集成层，享受单元测试的速度但提供集成信心。
2. **同一场景在哪层测？** 判断标准是缺陷类型：算法分支错误 → 单元层；模块间数据流/契约错误 → 集成层；只有真实环境才暴露的问题（路由跳转、鉴权跳转、跨页面状态）→ E2E 层。能用下层测的绝不放到上层。

**最佳实践**：
- E2E 只覆盖"挂了就有资损/阻塞"的核心链路，边界条件全部下沉到单元/集成层。
- 集成测试用 MSW 统一 Mock 网络而不是逐个 `jest.mock`，让 mock 与真实接口形态保持一致。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：单元测试、集成测试 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 在 E2E 里测表单的各种边界输入，导致用例慢且 flaky——这些本该在单元层用参数化测试覆盖。
- 单元测试把协作模块也 Mock 掉，结果"每个模块单测都绿，连起来就是不通"——集成层缺失的典型症状。
- 同一逻辑在单元、集成、E2E 三层重复覆盖，维护成本三倍而信心没有等比增加。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 单元测试；集成测试；E2E；比例遵循测试金字塔，单元最多，E2E 精而不多；选型。同时要避免E2E 占比过高导致 CI 慢。

---

<a id="FB-28-EN-A-016"></a>
### FB-28-EN-A-016：前端 CI 中的质量门禁设计

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：CI、质量门禁、lint、测试、覆盖率
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计 CI 中的前端质量门禁，确保劣质代码不进入主干。

**参考答案**：

**核心要点**：CI 质量门禁按"从快到慢、从静态到动态"排序，每一层设明确阈值，任一失败即阻断合并；配合增量检查与缓存把时长控制在团队可忍受范围内（一般 10 分钟内），否则门禁会被绕过。

**详细解释**：

推荐门禁分层：

| 顺序 | 门禁 | 典型阈值 | 失败成本 |
|------|------|----------|----------|
| 1 | 格式与静态检查 | ESLint 0 error、Prettier 无 diff、`tsc --noEmit` 通过 | 秒级，最先失败 |
| 2 | 单元/集成测试 | 全部通过 + 增量分支覆盖 ≥ 80% | 分钟级 |
| 3 | 构建 | 构建成功 + 产物体积增量 ≤ 预算（如 5%） | 分钟级 |
| 4 | 安全扫描 | 无高危 CVE、无密钥泄露 | 可并行 |
| 5 | E2E（可选） | 仅核心链路、按变更范围触发 | 最慢，放最后或夜间 |

关键工程决策：

1. **增量而非全量**：覆盖率卡"新增代码"而非全仓，老项目才可能落地；lint 也可只扫变更文件（lint-staged 思路延伸到 CI）。
2. **速度即生命**：门禁超过 15 分钟，开发者会合并堆积或想办法绕过。用依赖缓存、测试分片（shard）、受控并发压缩时长。
3. **失败可读性**：门禁失败必须给出直接可定位的日志（哪条规则、哪个文件、哪条用例），否则团队会养成"重试碰运气"的习惯。
4. **豁免机制**：紧急修复允许管理员跳过门禁，但必须有审批记录并事后补卡，防止豁免变成常态。

**最佳实践**：
- 本地用 husky + lint-staged 预检，把 80% 的门禁失败挡在提交前，减少 CI 排队。
- 阈值写入版本库（如 `coverage.thresholds.json`），阈值变更走 MR 评审，防止口头放宽。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：静态检查、测试 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 门禁无人维护：阈值三年没动、规则大面积 warn 没人管，门禁形同虚设但拖慢每次构建。
- 用 `--no-verify` 和管理员强推绕过门禁且无记录，一次破窗后人人效仿。
- 把所有检查（含全量 E2E）串行进 MR 流水线，每次提交等 40 分钟，团队被迫攒大 MR，反而降低质量。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 静态检查；测试；构建；安全；阻断；增量检查。同时要避免门禁过严导致频繁失败。

---

<a id="FB-28-SC-A-001"></a>
### FB-28-SC-A-001：如何保证前端代码评审质量

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：代码评审、质量、CR、 checklist
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端代码评审应关注哪些方面，以及如何提高评审效率。

**参考答案**：

**核心要点**：评审质量靠三件事保证——让机器先做掉能自动化的检查、让 MR 小到可以被认真阅读、让评审聚焦"设计和风险"而非风格。评审效率低、流于形式几乎都是这三个前提没满足。

**详细解释**：

具体做法：

1. **自动化前置**：格式、lint、类型、测试在 CI 全绿之前不进入人工评审。评审者不该花精力指出"这里少个分号"——这是对自己和作者时间的双重浪费。
2. **控制 MR 规模**：单 MR 控制在 400 行以内。研究表明评审缺陷发现率随 MR 行数急剧下降，1000 行的 MR 基本等于没评审。大需求拆成多个增量 MR，或用 stacked diff 工具管理。
3. **分级意见**：评论区分阻塞性（必须改：逻辑错误、安全风险、缺测试）与建议性（可以讨论：命名、写法偏好）。用前缀约定如 `[blocker]` / `[nit]`，避免为风格偏好阻塞合并。
4. **Checklist 引导**：MR 模板内置检查项——边界条件、错误态处理、测试补充、文档更新，作者自检后评审者只需要验证。
5. **评审者分配**：核心模块要求对应 owner 评审，避免"谁有空谁点同意"；同时安排非 owner 评审做知识备份，降低巴士因子。
6. **度量改进**：统计 MR 首次响应时长、评审轮次、评审后仍逃逸到线上的缺陷数。响应慢说明评审者资源不足；逃逸多说明评审深度不够。

**最佳实践**：
- 评审反馈给"为什么"不给"改一下"：说明风险场景（"这个空数组会走到 undefined 渲染"），作者才能举一反三。
- 评审是双向学习场： junior 的 MR 是 senior 传递标准的机会，senior 的 MR 也应接受质疑。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：关注、使用 Checklist 和自动化工具减少重复提醒 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 大 MR 秒批：1000+ 行的 MR 一分钟内被 approve，评审沦为形式，出问题时"反正有人看过"。
- 评审焦点错位：为变量命名来回拉扯三轮，却没注意到接口错误态没处理。
- 所有意见不分轻重全部要求改完才合并，评审变成作者与评审者的消耗战，大家开始回避认真评审。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 关注；使用 Checklist 和自动化工具减少重复提醒；控制 MR 大小，便于评审；区分阻塞性问题与建议性意见；建立评审文化；统计评审时长和缺陷发现率持续改进。同时要避免只关注代码风格。

---

<a id="FB-28-CO-P-023"></a>
### FB-28-CO-P-023：什么是测试驱动开发（TDD）

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：TDD、测试驱动、单元测试、重构
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 TDD 的流程、优势及在前端的适用场景。

**参考答案**：

**核心要点**：TDD 是"红（写一个失败的测试）→ 绿（写最少代码让它通过）→ 重构（在测试保护下改善设计）"的小步循环。它的核心价值不是测试覆盖率，而是迫使你在写实现前先想清楚接口和边界，并让重构始终有安全网。

**详细解释**：

单循环示例（金额计算）：

```ts
// 1. Red：先写失败的测试
test('VIP 用户满 100 打 9 折', () => {
  expect(calcFinalPrice(120, 'vip')).toBe(108);
}); // calcTotal 此时不存在，测试红

// 2. Green：最小实现
function calcTotal(amount: number, level: string) {
  return level === 'vip' && amount >= 100 ? amount * 0.9 : amount;
}

// 3. Refactor：测试保持绿的前提下重命名、抽常量、拆函数
```

TDD 的真正收益：

1. **接口先行**：先写测试意味着先从调用方视角设计 API，签名往往更合理。
2. **可测试性内建**：为让测试能写出来，依赖自然被设计成可注入的，避免后期为补测试做大手术。
3. **重构安全网**：每一步重构都有全绿测试兜底，这是 TDD 与"事后补测试"的本质区别——补测试只验证现状，TDD 驱动设计。

前端适用与不适用：

- **适用**：工具函数、状态机、reducer、数据转换、表单校验规则——输入输出确定、逻辑密集。
- **不适用**：UI 布局探索期（样式反复调整，测试重写成本高于收益）、一次性活动页、需求高度不确定的原型。这些场景先用 E2E 或冒烟测试保底，稳定后再对沉淀下来的逻辑补 TDD。

**最佳实践**：
- 严格守"绿才重构、红才写实现"的纪律；在红灯状态下改实现、绿灯状态下加新测试是 TDD 失效的开始。
- 循环粒度要小：一个测试一个行为，几分钟一轮，攒一小时写一堆测试再实现就退化成"测试先行"而非 TDD。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：流程、优势 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把 TDD 理解成"先写测试后写代码"，跳过重构阶段——没有重构的 TDD 只剩仪式，设计不会被改善。
- 一次写完 10 个测试再统一实现，失败后大段调试，失去小步反馈的意义。
- 在 UI 探索期强推 TDD，样式每改一次重写一批断言，团队因此认定"TDD 不适合前端"。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 流程；优势；适用；不适用；结合快照测试需谨慎，避免无意义更新。同时要避免为了 TDD 而写无价值测试。

---

<a id="FB-28-EN-P-025"></a>
### FB-28-EN-P-025：前端单元测试如何设计有效的断言

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：单元测试、断言、测试用例、边界条件
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何写出有价值的前端单元测试。

**参考答案**：

**核心要点**：有效断言验证的是"可观察的行为契约"而非实现细节——断言要具体、覆盖边界、失败时能直接告诉你业务规则哪里被违反了。

**详细解释**：

设计原则与示例：

1. **断言具体值，不断言存在性**：

```ts
// 无效：执行了代码但什么都没验证
test('calc works', () => {
  expect(calcDiscount(100, 'vip')).toBeDefined();
});

// 有效：验证业务规则
test('VIP 满 100 打 9 折', () => {
  expect(calcDiscount(100, 'vip')).toBe(90);
});
```

2. **覆盖三类输入**：正常值（vip, 100）、边界值（vip, 99.99 / 100 的边界）、异常值（负数、null、超精度小数）。金额类函数必须断言舍入规则，比如 `expect(calcDiscount(33.33, 'vip')).toBe(30)`。

3. **断言行为不断言实现**：

```ts
// 脆弱：绑定内部实现，重构必挂
expect(component.state.count).toBe(2);
expect(spyOnInternalFetch).toHaveBeenCalledWith('/api/list', { page: 1 });

// 稳健：断言用户可见的结果
expect(await screen.findByText('共 2 条')).toBeInTheDocument();
```

4. **参数化减少遗漏**：

```ts
test.each([
  [100, 'vip', 90],
  [99.99, 'vip', 99.99],
  [100, 'normal', 100],
  [-1, 'vip', 0],
])('calcDiscount(%f, %s) = %f', (amount, level, expected) => {
  expect(calcDiscount(amount, level)).toBe(expected);
});
```

5. **一个测试一个行为**：多个独立断言塞在一个用例里，第一个断言失败后后面的全部不执行，掩盖真实问题面。

**最佳实践**：
- 断言失败信息即文档：测试名 + 断言应让阅读者不看实现就明白业务规则。
- 定期用变异测试（Stryker）抽查核心模块：变异体存活说明断言不足。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：一个测试验证一个行为，而不是一个函数所有路径、覆盖正常路径、边界条件、异常输入 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 写 `expect(result).toBeTruthy()` 这类恒真断言，把"执行过"伪装成"验证过"，覆盖率虚高。
- 断言内部 state、私有方法调用次数等实现细节，正常重构导致大面积测试红，团队被迫用 `-u` 无脑更新，测试失去保护作用。
- 只断言 happy path，空数组、接口报错、超长输入这些最容易出线上问题的路径一个没测。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 一个测试验证一个行为，而不是一个函数所有路径；覆盖正常路径、边界条件、异常输入；断言要具体，避免 expect(true).toBe(true)；避免测试实现细节，关注输入输出；使用参数化测试覆盖多组数据。同时要避免测试覆盖率 100% 但无意义断言。

---

<a id="FB-28-SC-P-025"></a>
### FB-28-SC-P-025：前端 E2E 测试不稳定如何治理

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：E2E、测试稳定性、Flaky、Playwright、等待
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
E2E 测试经常出现随机失败，请给出治理方案。

**参考答案**：

**核心要点**：flaky 的治理路径是"先度量隔离止血，再归因修复，最后建立防新增机制"。绝大多数 flaky 源于等待策略和数据/状态污染，而不是框架本身。

**详细解释**：

第一步：度量与隔离

- 给每个用例统计近 30 天失败率，flaky 率超过阈值（如 1%）的用例移出阻塞性流水线，打 `quarantine` 标签单独跑，避免"狼来了"让整个测试结果被无视。
- 隔离不是删除：隔离区用例有修复 SLA 和 owner，长期不修的才下线。

第二步：归因与修复（按出现频率排序）

| 根因 | 特征 | 修复 |
|------|------|------|
| 等待策略错误 | 固定 sleep 时长在 CI 慢机器上不够 | 改为条件等待：`waitForResponse`、`expect(locator).toBeVisible()` |
| 数据污染 | 并行用例共用账号/单据 | 每用例独立造数，或按 worker 分配账号池 |
| 依赖真实后端 | 测试环境接口抖动、数据被改 | 网络层 Mock（Playwright route / MSW），E2E 只保留少量真实链路 |
| 动画与异步渲染 | 截图或点击落在过渡动画中间 | 关闭动画（`--force-prefers-reduced-motion`）、等待网络空闲 |
| 时间依赖 | 用例依赖当天日期/时区 | 冻结时钟（`page.clock`）或注入固定时间 |

第三步：防新增

- 新用例入库前在 CI 连跑 20 次（重复执行模式），全绿才允许合入。
- 代码规范层禁用 `page.waitForTimeout`，lint 规则或评审 checklist 拦截。
- 失败必留现场：trace、视频、HAR、console 日志自动归档，让"偶发"问题可以被事后分析。

**最佳实践**：
- 重试机制（retries: 2）只作为兜底，不能当作修复手段——靠重试变绿的用例要在报表里单独统计并持续压降。
- flaky 治理要有专人轮值，没有 owner 的 flaky 列表只会越来越长。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：避免固定等待，使用自动等待和断言重试、选择稳定的选择器，避免依赖易变文本 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 失败就加重试、加 sleep，flaky 率报表持续恶化但流水线"看起来是绿的"。
- 把不稳定用例直接删除而不是隔离修复，核心链路逐渐失去 E2E 保护。
- 并行跑测试却共用同一个测试账号和订单数据，失败呈现"只在 CI 上、只在晚上、重跑就好"的典型污染特征。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> E2E 测试经常出现随机失败，避免固定等待，使用自动等待和断言重试；选择稳定的选择器，避免依赖易变文本；测试数据隔离，避免并发用例互相影响；环境稳定；失败分类；对 flaky 用例进行隔离、标记、修复。同时要避免用 sleep 处理异步。

---

<a id="FB-28-CO-A-023"></a>
### FB-28-CO-A-023：什么是快照测试，何时使用

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：快照测试、Snapshot、回归、UI
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明快照测试的原理、优势和风险。

**参考答案**：

**核心要点**：快照测试把组件渲染输出或函数返回值序列化存为基线文件，下次运行与基线逐字对比，不一致即失败。它用最低的编写成本换取"任何变化都能被发现"，但发现的是"变化"而非"错误"——这是它最大的价值也是最大的陷阱。

**详细解释**：

工作原理：

```tsx
// 第一次运行生成 __snapshots__/UserCard.test.tsx.snap
// 后续运行与新序列化结果对比
test('UserCard 渲染结构', () => {
  const { container } = render(<UserCard name="Alice" role="admin" />);
  expect(container).toMatchSnapshot();
});
```

适用场景：

| 适合 | 不适合 |
|------|------|
| 结构稳定的展示组件（图标、错误页） | 频繁迭代的业务页面 |
| 序列化输出：配置文件、AST、错误信息格式 | 含时间戳、随机 id、动态数据的输出 |
| 锁定公共库对外契约（编译产物、CLI 输出） | 大 DOM 树（快照几百行没人 review） |

风险控制手段：

1. **序列化器收敛噪音**：自定义 serializer 把动态 class 哈希、生成 id 替换为稳定占位符，避免每次构建快照都变。
2. **小而专一**：用 `toMatchSnapshot` 对部分子树或关键属性快照，而不是整个页面；快照超过 50 行就失去人工 review 价值。
3. **更新走评审**：`-u` 更新快照必须像改代码一样被 review，diff 里每一处变化都要能解释。CI 上禁止 `--ci` 模式下自动更新。

**最佳实践**：
- 快照是"回归探测器"而不是断言替代品：关键业务文案、金额等仍应显式断言，快照只兜住结构变化。
- 与视觉回归区分定位：快照对比序列化结构（快、在 jsdom 跑），视觉回归对比像素（慢、需要真实浏览器），两者互补不替代。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：原理、优势 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- CI 红了随手 `jest -u`，快照 diff 从来不看——此时快照测试的实际价值为零，还制造"有测试覆盖"的假象。
- 对包含 `Date.now()`、`Math.random()`、自增 id 的组件直接快照，每次运行都失败，团队被迫习惯性更新。
- 整页大快照几百行，任何改动都产生巨量 diff，没人 review 得动，最终全部无脑接受。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 原理；优势；风险；适用；不适用。同时要避免所有组件都用快照。

---

<a id="FB-28-EN-A-017"></a>
### FB-28-EN-A-017：前端代码覆盖率目标与实践

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：覆盖率、测试、Sonar、阈值、质量
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何设定和达成前端代码覆盖率目标。

**参考答案**：

**核心要点**：可落地的覆盖率目标是"全量设底线、增量设标准、核心模块设高线"，用增量门禁驱动存量代码随改动逐步提升，而不是定一个全量高指标逼团队刷数字。

**详细解释**：

目标设定框架：

| 范围 | 建议目标 | 说明 |
|------|----------|------|
| 全仓行覆盖 | 60%（底线，只许升不许降） | 存量代码的现实起点 |
| 增量分支覆盖 | ≥ 80% | 新增/修改代码的硬门禁 |
| 核心模块（金额、鉴权、状态机） | 分支覆盖 ≥ 90% + 定期变异测试 | 风险最高的部分特殊对待 |
| 纯展示组件、配置文件 | 豁免或低要求 | 投入产出不成比例 |

实现要点：

1. **增量覆盖的技术实现**：CI 中 diff 出变更文件与行号，与 Istanbul/V8 覆盖率报告取交集计算增量覆盖率；Codecov、SonarQube 的 patch coverage 开箱即用，自研则用 `vitest --coverage` 产出 lcov 后自行过滤。
2. **ratchet 机制**：全仓覆盖率阈值配置化且只升不降——每个 MR 不允许把全仓覆盖率拉低。存量代码不运动式补测，随需求改动顺手补，半年能自然上升。
3. **看板透明化**：按团队/模块展示覆盖率趋势而非单次数值，上升势头比绝对数字更能反映质量投入。
4. **防刷机制**：覆盖率门禁必须配套评审约束（无断言测试在评审中拦截）或抽样变异测试，否则数字一定被刷。

**最佳实践**：
- 把 `/* istanbul ignore */` 的使用纳入评审：豁免要有注释说明原因，定期审计。
- 核心模块的覆盖率目标写成文档并指定 owner，避免"公共的没人管"。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：覆盖率是参考指标，不是唯一目标、优先覆盖核心业务逻辑、边界、异常 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 直接定全仓 90% 目标，存量 30% 的项目永远无法达标，门禁要么被绕过要么被豁免成摆设。
- 只卡行覆盖不卡分支覆盖，`if (a && b)` 只测一条路径也显示 100% 覆盖。
- 为凑数字对 getter、类型定义、常量文件写"测试"，覆盖率上升而测试体系信誉下降。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 覆盖率是参考指标，不是唯一目标；优先覆盖核心业务逻辑、边界、异常；设置门限；使用 Vitest/Jest + Istanbul 采集；结合变更覆盖率；避免为覆盖率写无意义测试。同时要避免追求 100% 覆盖率。

---

<a id="FB-28-SC-R-003"></a>
### FB-28-SC-R-003：设计一个前端质量度量体系

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：质量度量、指标、DORA、技术债、质量门禁
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请为公司前端团队设计质量度量体系，能反映交付质量和工程健康度。

**参考答案**：

**核心要点**：质量度量体系要回答三个问题——"交付出去的东西缺陷多不多（结果）"、"工程体系能不能拦住缺陷（过程）"、"发现缺陷后恢复有多快（响应）"。用 DORA 四键指标度量交付能力，辅以前端特有的线上质量指标，分层展示且明确反对与绩效挂钩。

**详细解释**：

指标分层设计：

| 层 | 指标 | 数据来源 |
|----|------|----------|
| 交付能力（DORA） | 部署频率、变更前置时间、变更失败率（回滚率）、MTTR | CI/CD 平台、发布系统 |
| 过程质量 | 增量覆盖率、评审缺陷发现数、CI 一次通过率、flaky 率 | CI、评审系统 |
| 线上结果（前端特有） | JS 错误率、白屏率、接口失败率、LCP/INP 达标率、缺陷逃逸率 | 监控平台、缺陷系统 |
| 健康度 | 技术债存量（圈复杂度、重复率趋势）、依赖过期度 | SonarQube、依赖扫描 |

设计原则：

1. **趋势优先于绝对值**：与上季度自己比，不与其他团队比。不同业务的风险结构不同，横向排名只会引发博弈。
2. **反古德哈特设计**：指标只用于发现改进点和资源投入依据，不进绩效考核。缺陷逃逸率一旦挂 KPI，团队会学会"不报缺陷"。
3. **每个指标绑定行动**：超标后有明确的处置 SOP——flaky 率 > 1% 触发隔离治理；变更失败率上升触发发布流程复盘。没有行动的指标从看板删掉。
4. **分层受众**：团队看板到用例级细节，管理层报表到趋势级，避免一个看板服务所有人。

落地节奏：先接 CI 和监控两个数据源，跑通 DORA + 错误率 6 个核心指标；一个季度后再加过程质量层；看板每周例会过一遍。

**最佳实践**：
- 数据采集全自动，任何需要人工填报的指标都会被编造或遗忘。
- 保留"指标不可用于考核"的书面约定，这是度量体系长期可信的基础。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：交付质量、工程健康 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 指标与绩效挂钩，三个月后数据全部"达标"但线上事故没减少——古德哈特定律的标准剧本。
- 一次上线 30 个指标，没有阈值、没有 owner、没有处置动作，看板沦为装饰品。
- 只度量工程过程（覆盖率、lint 数），不度量线上结果（错误率、逃逸率），体系无法自证价值，预算首先被砍。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 交付质量；工程健康；流程效率；用户感知；可视化看板，按团队/项目/时间维度展示；避免单一指标，防止数据造假。同时要避免只度量代码覆盖率。

---

<a id="FB-28-CO-A-024"></a>
### FB-28-CO-A-024：什么是契约测试

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：契约测试、Pact、前后端、API、Consumer
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释契约测试在前端中的应用。

**参考答案**：

**核心要点**：契约测试验证的是"消费方与提供方对 API 的约定是否仍然成立"——前端定义自己实际依赖的请求/响应结构，后端证明自己能满足这些约定，任何一方破坏契约都在 CI 即时暴露，不必等到联调或线上。

**详细解释**：

消费者驱动契约（CDC）流程：

1. 前端写测试声明期望："GET /users/1 返回 `{ id: number, name: string }`"。
2. Pact 在测试运行时拦截请求并生成契约文件（pact JSON）。
3. 契约发布到 Pact Broker（或随仓库版本管理）。
4. 后端 CI 拉取契约，用真实代码重放请求并验证响应匹配。
5. 部署前 `can-i-deploy` 检查当前版本是否与所有已注册契约兼容，不兼容则阻断。

```ts
const provider = new Pact({ consumer: 'web-app', provider: 'user-service' });

await provider.addInteraction({
  state: 'id 为 1 的用户存在',
  uponReceiving: '查询用户详情',
  withRequest: { method: 'GET', path: '/users/1' },
  willRespondWith: { status: 200, body: { id: 1, name: like('Alice') } },
});
// 前端真实调用代码打向 Pact Mock Server，响应结构被记录进契约
```

与其他手段的边界：

- **vs 集成测试**：集成测试的 Mock 是前端单方面想象的后端行为，后端改了没人知道；契约测试让后端 CI 替前端"背书"。
- **vs OpenAPI**：OpenAPI 是提供方视角的静态文档，契约测试是消费方视角的可执行验证。两者可结合（契约从 OpenAPI 生成或反向校验）。
- **不替代 E2E**：契约只验结构和类型，不验业务流程串联。

**最佳实践**：
- 只对核心、易变接口做契约，全量接口维护成本不成比例。
- 契约内容最小化：只断言前端实际消费的字段，后端加字段不算破坏契约（宽松匹配），删改字段才算。
- 契约版本与代码版本绑定，Broker 记录"哪个版本的前端需要哪个契约"。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：契约测试验证前后端对 API 字段、类型、行为的约定、前端作为 Consumer 定义期望，后端作为 Provider 验证 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只有前端生成契约、后端 CI 从不验证，契约沦为一份过期的 JSON，双方改接口照旧。
- 契约里断言后端响应的每一个字段包括前端不用的，后端任何 additive 变更都被判定违约，契约很快被人为绕过。
- 用契约测试替代 E2E，结果字段都对但登录跳转链路在生产环境仍然是断的。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 契约测试验证前后端对 API 字段、类型、行为的约定；前端作为 Consumer 定义期望，后端作为 Provider 验证；Pact 是常用工具，生成契约文件并在 CI 中验证；减少集成测试环境依赖，提前发现接口变更；适合前后端并行开发、微服务场景。同时要避免用契约测试替代 E2E。

---

<a id="FB-28-EN-P-026"></a>
### FB-28-EN-P-026：如何防止前端代码中的安全漏洞

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：安全、XSS、CSRF、CSP、审计
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明前端在代码层面如何防范常见安全漏洞。

**参考答案**：

**核心要点**：前端代码层的安全防线是"不信任任何输入（含 URL、存储、接口返回）+ 收窄渲染出口 + 管控第三方依赖"，并用自动化扫描把防线固化进 CI。

**详细解释**：

按威胁分类的代码层措施：

1. **XSS**：
   - 收窄出口：禁止 `innerHTML`/`dangerouslySetInnerHTML` 直拼外部数据，必须使用时先过 DOMPurify；`v-html`、URL 拼接的 `javascript:` 协议同理。
   - 注入上下文区分：HTML 转义、属性转义、URL 编码是不同规则，统一 `escape` 函数覆盖不了所有上下文。
   - CSP 兜底：`default-src 'self'`、禁 `unsafe-inline`，配合 Trusted Types 进一步收紧 DOM sink。
2. **CSRF**：Cookie 会话用 `SameSite=Lax/Strict`，敏感操作要求自定义头或 CSRF Token；前端不依赖 Referer 校验（可被剥离）。
3. **供应链**：
   - lockfile 锁版本 + CI 跑 `npm audit`/Snyk，高危漏洞阻断合并。
   - 新增依赖过评审：看维护状态、周下载量、安装脚本（preinstall 是高危信号）。
   - 第三方脚本 SRI 校验 + 统一入口管理，禁止页面直贴 `<script src>`。
4. **敏感信息**：仓库接入密钥扫描（gitleaks/ truffleHog）拦截 token 提交；前端代码默认公开，任何写进 bundle 的"密钥"都不是秘密。
5. **越权**：前端隐藏按钮不是权限控制——所有权限判断必须在后端复核，前端只做体验层裁剪。

CI 固化：`eslint-plugin-security` + `no-unsanitized` 类规则拦危险 API，依赖审计和密钥扫描作为门禁。

**最佳实践**：
- 建立"危险 API 清单"并配 lint 规则，让不安全写法在编码阶段就报错。
- 安全回归用例进测试库：已知 XSS payload 作为输入跑核心渲染链路。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：XSS、CSRF 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为"React 默认转义所以不会 XSS"，忽略 `dangerouslySetInnerHTML`、`href={userUrl}` 注入 `javascript:alert(1)`、富文本渲染这些转义覆盖不到的出口。
- 对"用户输入"只做输入时校验，存储后、接口返回后再渲染时直接信任——存储型 XSS 的标准入口。
- 依赖装完从不更新也不审计，lockfile 里的 transitive 依赖带着已知 CVE 上线。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> XSS；CSRF；依赖安全；敏感信息；CORS 与鉴权；安全扫描加入 CI 门禁。同时要避免只依赖后端防护。

---

<a id="FB-28-SC-A-002"></a>
### FB-28-SC-A-002：如何设计前端组件的测试策略

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：组件测试、Testing Library、Vitest、交互
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何为业务组件设计测试。

**参考答案**：

**核心要点**：组件测试测"用户能感知的行为"而非内部实现：渲染结果、交互响应、状态流转、异常与加载态。用 Testing Library 以角色/文本查询元素、以用户事件驱动交互，测试才能在重构中存活。

**详细解释**：

以搜索组件为例的覆盖矩阵：

| 场景 | 断言 |
|------|------|
| 初始渲染 | 输入框、按钮可见且按钮禁用 |
| 正常交互 | 输入关键词 → 点击 → 列表出现结果 |
| 加载态 | 请求 pending 时显示 loading，按钮防重复点击 |
| 空结果 | 返回空数组时展示空态文案 |
| 错误态 | 接口 500 时展示错误提示且可重试 |
| 边界 | 超长关键词被截断/防抖生效 |

实现示例（Vitest + Testing Library + MSW）：

```tsx
test('搜索成功展示结果列表', async () => {
  server.use(http.get('/api/search', () =>
    HttpResponse.json({ items: [{ id: 1, title: 'React 指南' }] })));

  const user = userEvent.setup();
  render(<SearchPage />);

  await user.type(screen.getByRole('searchbox'), 'react');
  await user.click(screen.getByRole('button', { name: '搜索' }));

  expect(await screen.findByText('React 指南')).toBeInTheDocument();
});
```

设计决策：

1. **查询优先级**：`getByRole` > `getByLabelText` > `getByText` > `getByTestId`。按角色查询同时验证了可访问性。
2. **交互用 userEvent 而非 fireEvent**：userEvent 模拟完整事件序列（hover/focus/click），更接近真实浏览器行为。
3. **网络层用 MSW Mock 而非 jest.mock 组件内的请求函数**：测试不因重构数据获取方式而失效。
4. **不做的测试**：不断言内部 state、不调用组件实例方法、不测纯样式（交给视觉回归）。

**最佳实践**：
- 复杂容器组件拆成"数据层 Hook + 展示组件"，展示组件用组件测试覆盖，数据层逻辑下沉到纯函数单测。
- 每个交互用例都过一遍"如果我把文案/结构改掉但行为不变，这个测试该过吗？该过"的自检。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：优先测交互行为而非实现细节、使用 Testing Library 查询真实 DOM，模拟用户操作 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 断言 `wrapper.state('loading') === true` 或调用内部方法，一次正常重构（state 改 reducer）导致全部用例变红，团队被迫放弃组件测试。
- 用 class 名或 DOM 层级（`div > div > span:nth-child(2)`）查询元素，样式调整就批量挂。
- 每个测试自己 `jest.mock` 请求模块，mock 的返回结构悄悄与真实接口漂移，测试全绿而线上报错。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 优先测交互行为而非实现细节；使用 Testing Library 查询真实 DOM，模拟用户操作；覆盖；对纯展示组件可用快照；复杂组件拆小，提高可测试性。同时要避免测组件内部 state。

---

<a id="FB-28-CO-P-024"></a>
### FB-28-CO-P-024：什么是 Mutation Testing

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：变异测试、Mutation、测试质量
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释变异测试的原理及其对评估测试质量的价值。

**参考答案**：

**核心要点**：变异测试（Mutation Testing）用机器自动给源代码制造小改动（变异体），再跑测试看能否被检出——变异体被测试杀死说明测试有效，存活则说明存在断言盲区。它度量的是"测试的有效性"，恰好补上了覆盖率"只证明执行过"的短板。

**详细解释**：

工作过程：

1. 变异算子对源码做语义级小改动：`>` 改成 `>=`、`&&` 改成 `||`、删除函数调用、返回值改 null 等。
2. 每个变异体跑一次相关测试集：
   - **Killed**：有测试失败 → 测试能发现这类错误。
   - **Survived**：全部测试通过 → 测试对该行为无断言或断言太弱。
   - **Equivalent（等价变异体）**：改动不改变行为（如把 `>=` 改成 `>` 但调用方从不用边界值），需要人工甄别。
3. 产出 Mutation Score = 杀死数 / 变异体总数。

```text
源码:    if (count > 10) return 'many';
变异体:  if (count >= 10) return 'many';   // 条件边界变异
若测试没有 count === 10 的用例 → 变异体存活 → 暴露断言缺口
```

价值与成本：

- **价值**：直接回答"我的测试有没有用"。100% 覆盖率 + 30% 变异分数的组合很常见——说明大量测试只有执行没有断言。
- **成本**：测试集要跑 N 次（N=变异体数），全量跑代价高昂。工程上只对核心模块（金额、鉴权、状态机）跑，或只对变更代码跑增量变异。
- **工具**：JavaScript 生态用 Stryker，支持 Jest/Vitest，可配置只变异指定目录。

**最佳实践**：
- 把变异测试当抽检工具：对核心模块定期跑（如每周夜间任务），看分数趋势而不是进 MR 门禁。
- 分析存活变异体的模式比追分数更有价值：集中暴露"缺边界值断言"还是"缺异常路径断言"，指导测试改进方向。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：变异测试通过自动修改源代码看测试是否能发现、变异体被杀死 = 测试有效；存活 = 测试可能不足 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把变异分数作为 CI 硬指标追求 100%，大量等价变异体根本杀不死，团队被迫写无意义断言或放弃。
- 对全仓跑变异测试，一次跑几小时烧光 CI 资源，没人再愿意跑第二次。
- 存活变异体一律当缺陷处理，不做等价变异体甄别，报告噪音淹没真实断言缺口。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 变异测试通过自动修改源代码看测试是否能发现；变异体被杀死 = 测试有效；存活 = 测试可能不足；指标；价值；工具。同时要避免用变异测试替代覆盖率。

---

<a id="FB-28-SC-P-026"></a>
### FB-28-SC-P-026：前端如何做视觉回归测试

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：视觉回归、Screenshot、Playwright、Chromatic、UI
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明视觉回归测试的方案与实践。

**参考答案**：

**核心要点**：视觉回归 = 基线截图与当前截图做像素级 diff，捕捉断言覆盖不到的样式回归。落地成败取决于两件事：环境一致性（决定误报率）和人工确认流程（决定差异是否被正确处置）。

**详细解释**：

实施流程：

1. **选范围**：组件库核心组件 + 关键页面（登录、收银台），不做全量。组件级用 Storybook  stories 作为截图单元，页面级用 E2E 跑到关键状态后截图。
2. **控制环境变量**（误报的主要来源）：

```ts
// playwright.config.ts
export default defineConfig({
  use: {
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    reducedMotion: 'reduce',        // 关闭动画
    timezoneId: 'Asia/Shanghai',    // 固定时区
  },
});

await expect(page.locator('.checkout')).toHaveScreenshot('checkout.png', {
  mask: [page.locator('.timestamp'), page.locator('.ad-slot')], // 遮盖动态内容
  maxDiffPixelRatio: 0.01,          // 抗锯齿容忍度
});
```

字体要等加载完成（`document.fonts.ready`）、图片要 Mock 或等加载、日期和随机数据要注入固定值。

3. **基线管理**：基线截图存仓库或云端（Chromatic/Percy 托管），只在主干更新；PR 截图与主干基线对比。
4. **人工确认**：diff 必须有人 review 后选择"接受为新基线"或"标记为缺陷"。纯自动化判定会把刻意改版误判为回归，或把回归误判为改版。

工具选型：Chromatic（Storybook 深度集成，组件级）；Percy（多浏览器矩阵、CI 友好）；Playwright 内置 `toHaveScreenshot`（自研零成本，但要自建基线管理与评审流程）。

**最佳实践**：
- 从组件库开始而不是页面开始：组件截图快、稳定、组合覆盖面大，单位成本收益最高。
- 动态内容治理是长期工作：维护一份"已知动态区域"清单，新增页面类型时同步更新 mask 规则。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：对关键页面和组件截图，与基线对比像素差异、工具 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 一上来对全站几百个页面截图，每次 CI 产生几十张误报 diff，评审疲劳后全部"接受"，视觉回归形同虚设。
- 不处理字体加载、动画、动态内容，同一份代码两次运行 diff 都不过，团队对告警麻木。
- 在开发机 macOS 上生成基线、在 Linux CI 上对比，字体抗锯齿差异导致全量误报——基线和对比必须在同一渲染环境产出。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 对关键页面和组件截图，与基线对比像素差异；工具；环境一致；基线审批流程；注意动态内容。同时要避免所有组件都做视觉回归。

---

<a id="FB-28-EN-A-018"></a>
### FB-28-EN-A-018：前端代码规范如何落地

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：代码规范、ESLint、Prettier、Stylelint、自动化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何制定并推行前端代码规范。

**参考答案**：

**核心要点**：规范落地的公式是"最小必要规则 + 全自动执行 + 低摩擦接入"。规范写进文档是第一步也是最容易的一步；真正的难点是让遵守规范不需要任何意志力。

**详细解释**：

落地五步法：

1. **收敛规则集**：只保留"防止真实 bug 和真实维护成本"的规则（如 `no-floating-promises`、hooks 依赖检查），砍掉纯粹口味之争。每条规则要能回答"违反它出过或会出什么问题"。
2. **全面工具化**：
   - 格式交给 Prettier，lint 只管质量——用 `eslint-config-prettier` 消除冲突，评审中不再出现格式争论。
   - 规则发布为共享配置包（`@company/eslint-config`），各项目一行 extends 接入，规则升级走配置包版本。
3. **嵌入工作流**：编辑器保存时自动 fix；`husky + lint-staged` 提交前只检查暂存文件（秒级）；CI 做全量兜底。三道防线保证漏网概率极低。
4. **存量代码策略**：老项目接入用 ratchet——存量错误 baseline 豁免（如按文件加 disable 注释记录），新增代码必须全绿；或按目录分批次 `eslint --fix` 清理。
5. **治理机制**：规则增删走 RFC 讨论并记录 ADR；每季度回顾规则命中率，长期零命中或高误报率的规则下线；`eslint-disable` 使用定期审计。

```jsonc
// package.json
{
  "lint-staged": {
    "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
    "*.{css,md}": ["prettier --write"]
  }
}
```

**最佳实践**：
- 规范文档只写"为什么"（设计原则、规则背后的坑），"是什么"全部由工具和配置表达，文档与实现永不脱节。
- 新成员 onboarding 的第一项交付是把开发环境配到 lint 全绿，环境即规范。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：规范应聚焦可读性、可维护性、常见 bug、工具化 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 规范以 Wiki 文档形式发布，无工具支撑，三个月后与代码现状脱节，没人再看。
- 一步到位开启几百条 error 级规则，存量代码数万条报错，团队整体跳过检查（`--no-verify` 成为肌肉记忆）。
- 规则由个别人随意增删且不发版不通知，团队每次拉代码都遇到新报错，对规范体系失去信任。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 规范应聚焦可读性、可维护性、常见 bug；工具化；固化到 CI，提交前 husky 拦截；共享配置包，统一团队规则；定期 review 规则，移除无效规则。同时要避免规范过细导致开发痛苦。

---

<a id="FB-28-SC-A-003"></a>
### FB-28-SC-A-003：如何保障前端发布质量

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：发布质量、灰度、回滚、监控、验证
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端发布前后的质量保障措施。

**参考答案**：

**核心要点**：发布质量靠三段控制——发布前验证准入、发布中灰度限爆、发布后观测兜底，且每一段的手段都要在故障发生前演练过。

**详细解释**：

**发布前（准入）**：
- CI 门禁全绿（lint/类型/测试/构建）是底线，不允许带病发布。
- 发布 checklist：涉及核心链路改动的要求 QA 走查单；检查 Feature Flag 状态与后端依赖版本兼容性。
- 发布窗口约定：避开业务高峰和无人值守时段，大改动安排在工作日上午以便全天观察。

**发布中（限爆）**：
- 灰度策略：1% → 10% → 50% → 100% 阶梯放量，每档设置硬性观察期和通过标准（如错误率不高于基线 +0.05%、核心转化率不下跌）。
- 静态资源灰度手段：按用户分桶下发不同版本资源清单（HTML 入口控制 JS/CSS 版本），CDN 层按 cookie/header 分流。
- 全程自动化：放量动作平台化，放量节奏和指标判定不依赖人盯。

**发布后（兜底）**：
- 观察期核心面板：JS 错误率、白屏率、接口成功率、LCP、业务转化漏斗，按版本维度对比新旧两版。
- 告警阈值前置配置，分级通知（P0 电话、P1 IM）。
- 回滚能力常备：上一版本产物保留可秒切（回 HTML 入口指向），回滚按钮定期演练。回滚决策标准事先写死——什么指标恶化到什么程度就回，故障中不做临时争论。

**最佳实践**：
- 每次发布生成发布单，记录版本、变更集、灰度计划、回滚方案，事后可追溯。
- 发布与复盘闭环：本次发布的告警/回滚数据进入下次发布的评审输入。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：发布前、灰度 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 全量直发无灰度，问题影响面瞬间 100%，且回滚还要重新走一遍 20 分钟的构建部署，MTTR 失控。
- 发布完即下班，无观察期无告警，第二天早上被客服电话叫醒。
- 回滚方案停留在"把上一个 tag 重新部署"，从未演练，真故障时发现 CDN 缓存、HTML 入口、本地存储兼容全是坑。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 发布前；灰度；发布后；回滚；验证。同时要避免直接全量发布。

---

<a id="FB-28-CO-P-025"></a>
### FB-28-CO-P-025：可访问性测试如何纳入质量保障

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：可访问性、a11y、axe、ARIA、测试
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何在测试流程中保障前端可访问性。

**参考答案**：

**核心要点**：a11y 保障 = 自动化扫描（能发现约 30-40% 的问题）+ 手动键盘/读屏测试（覆盖其余）+ CI 门禁防回退，三者缺一就会漏。

**详细解释**：

分层落地：

1. **自动化层**：
   - 单元/组件层：jest-axe 对渲染结果扫描，`expect(await axe(container)).toHaveNoViolations()`。
   - E2E 层：Playwright 集成 `@axe-core/playwright`，在关键流程页面注入扫描。
   - Lint 层：`eslint-plugin-jsx-a11y` 在编码期拦截（img 无 alt、onClick 无键盘事件、div 冒充按钮）。
   - 自动化能查出：缺 alt、对比度不足、缺 label、ARIA 属性拼写错误。
2. **手动层**（自动化查不出的才是重灾区）：
   - 键盘走查：Tab 顺序是否合理、焦点是否可见、弹窗打开后焦点是否被困住（focus trap）、Esc 是否可关闭。
   - 读屏走查：NVDA/VoiceOver 跑核心流程，验证语义化结构（标题层级、landmark、live region 播报）。
3. **CI 门禁**：axe 扫描结果按规则分级——critical/serious 阻断合并，minor 告警；存量问题建 baseline，只拦新增。
4. **设计与组件层根治**：设计系统组件内置 a11y（Button 自带焦点环、Modal 自带 focus trap），业务方用对组件就自动合规，比在业务代码里逐个修便宜得多。

一个关键认知：ARIA 不是越多越好——"No ARIA is better than bad ARIA"。能用原生语义标签（`<button>`、`<nav>`）就不要用 div + role，错误 ARIA 比没有更糟。

**最佳实践**：
- 把 a11y 检查项写进组件开发的 DoD（Definition of Done）：键盘可达、焦点可见、读屏语义正确。
- 用 eslint-plugin-jsx-a11y 的 recommended 起步，而非自己攒规则。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：自动化、检查清单 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只接 axe 自动化就宣称"支持无障碍"，焦点管理、Tab 顺序、读屏播报这些自动化盲区一个没测，键盘用户实际不可用。
- 给大量 div 堆砌 role 和 aria 属性替代语义标签，读屏行为怪异且维护成本高——违反"第一规则：优先用原生语义"。
- 存量系统一次性全量开门禁，几百条历史违规阻断所有发布，最终整个规则被关闭。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 自动化；检查清单；手动测试；纳入 CI 门禁，对新增 a11y 错误阻断；培训团队了解 a11y 基础知识。同时要避免只依赖自动化。

---

<a id="FB-28-EN-R-001"></a>
### FB-28-EN-R-001：设计前端工程化的质量门禁

**题型**：工程化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：质量门禁、CI、类型、测试、构建、安全
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请为一个大型前端 Monorepo 设计完整的质量门禁。

**参考答案**：

**核心要点**：Monorepo 质量门禁的核心矛盾是"全量检查保质量 vs 全量检查拖垮 CI"。解法是 affected 增量检查打底、分层门禁保证关键路径、缓存与并行控时长，同时守住跨包边界的架构纪律。

**详细解释**：

门禁分层设计：

| 层 | 内容 | 范围策略 |
|----|------|----------|
| 提交前（本地） | lint-staged + 类型快检 | 仅暂存文件 |
| MR 级（CI） | lint、类型、单测、构建 | affected 包及其依赖方 |
| 主干级（合并后） | 全量测试、跨包集成测试、E2E | 全量，可异步 |
| 定时（夜间） | 全量 E2E、依赖审计、变异测试 | 全量，慢任务 |

关键机制：

1. **affected 计算**：基于依赖图（Nx/Turborepo）从变更文件反推受影响包。改了 utils 包，所有依赖它的应用都要跑测试——漏算依赖方是 affected 策略的头号风险，所以主干层保留全量兜底。
2. **远程缓存**：构建/测试产物按输入哈希缓存（Nx Cloud/Turborepo Remote Cache），CI 命中率直接决定门禁时长。
3. **跨包边界规则**：`module-boundaries`（Nx eslint 规则）限制应用间互相深引用、强制经由公共入口导出，防止依赖图腐化成网状。这层检查是 Monorepo 特有且最易被忽略的。
4. **统一工具链**：lint/测试/构建配置由共享包下发，避免 30 个包 30 套 jest 配置；版本升级一处改全仓生效。
5. **失败可读性**：affected 跑挂了必须输出"哪个包、哪条用例、为什么被纳入本次检查"，否则开发者无法信任增量结果。

**最佳实践**：
- 门禁时长设 SLO（如 MR 流水线 P95 < 10 分钟），超标自动告警并优化——慢门禁必然被绕过。
- 保留"强制全量"手动开关：发版前、依赖大升级时人工触发全量门禁。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：变更检测、类型检查 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 无 affected 策略全量跑，仓库到几十个包时 MR 排队一小时起，团队开始拆分 MR 蹭缓存或直接绕过门禁。
- affected 依赖图不完整（动态 import、配置引用没建模），改了公共包却没触发下游测试，跨包缺陷直接漏到线上。
- 门禁失败日志只有 "exit code 1"，开发者无法定位是增量计算错了还是代码错了，只能全量重跑碰运气。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 变更检测；类型检查；静态检查；测试；构建与产物分析；安全。同时要避免门禁过慢导致绕过。

---

<a id="FB-28-SC-P-027"></a>
### FB-28-SC-P-027：如何治理前端技术债

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：技术债、重构、度量、优先级、治理
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明前端技术债的分类、度量与治理方法。

**参考答案**：

**核心要点**：技术债治理的核心不是"还债"而是"控制债务利率"——高利率的债（阻碍每次改动的）优先还，低利率的债（没人动的角落）可以合理持有。治理靠"量化登记 → 按利率排优先级 → 绑定业务节奏偿还 → 门禁防新增"的循环。

**详细解释**：

1. **分类与登记**：
   - 按来源分：战略债（为赶上线主动欠的，应有记录和预期偿还时间）、无意债（当时认知不足）、腐化债（依赖过期、规范漂移）。
   - 登记进技术债看板：位置、影响（拖慢什么）、估算成本、债主（谁受影响）。
2. **量化与排序**：用"利率"排序而不是"本金"——
   - 高利率：每次需求都要绕的公共组件、构建慢的原因、flaky 测试。
   - 低利率：边角页面的旧写法、无人维护但也不改的模块。
   - 数据支撑：改动频率 × 改动痛苦度（可用该模块的 MR 评审轮次、返工率代理）。
3. **偿还节奏**：
   - 绑定业务顺带还：改到哪个模块就清理哪个模块（童子军规则放大版），风险最低。
   - 专项偿还：高利率架构债（如状态库迁移）立项做，拆成可灰度的阶段。
   - 避免"偿还季"：停业务专门还债的项目几乎总是延期且交付后马上又欠债。
4. **防新增**：质量门禁（圈复杂度上限、依赖过期告警）、评审对明显欠债设计打回、重大取舍写 ADR 说明"我们主动欠了什么、为什么"。

**最佳实践**：
- 迭代容量显式留 10-20% 给技术债，写在排期规则里，让偿还不需要每次争取。
- 偿还效果要度量：构建时长、模块改动前置时间、相关缺陷数的前后对比，证明治理价值。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：分类、度量 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 按"代码最烂"排序而不是按"利率最高"排序，花三个月重构一个一年没人动的模块，核心业务区的债纹丝不动。
- 发起"技术债偿还月"停掉业务做重构，范围失控延期，交付后无度量无防护，一年后回到原点。
- 技术债只登记在看板里永不排期，看板越积越长，成为团队表达无力感的仪式。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 分类；度量；优先级；建立技术债看板和偿还计划；防止新增。同时要避免一次性重构所有技术债。

---

<a id="FB-28-CO-A-025"></a>
### FB-28-CO-A-025：什么是混沌工程在前端中的应用

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：混沌工程、故障注入、韧性、测试
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明混沌工程理念如何应用到前端。

**参考答案**：

**核心要点**：混沌工程在前端 = 主动在受控范围内注入故障（慢网、接口失败、资源 404、CPU 降速），验证页面的降级与恢复能力是否符合设计。它回答的是"测试环境全绿的系统，在真实世界的恶劣条件下会怎样"。

**详细解释**：

前端典型故障注入点与期望表现：

| 注入故障 | 验证什么 |
|----------|----------|
| 核心接口 500/超时 | 是否有错误态 UI、重试机制、不会白屏 |
| 接口响应 10s 慢 | loading 态、骨架屏、超时兜底文案 |
| CDN 静态资源 404 | 资源加载失败重试、降级到备用域 |
| 3G 弱网 + CPU 4x 降速 | 低端机真实体验、长任务是否卡死交互 |
| 第三方脚本挂掉（统计/客服 SDK） | 核心功能是否被连坐拖死 |
| localStorage 写满/被禁用 | 存储操作是否有 try-catch 兜底 |

实施工具与方式：

- **手动探索**：DevTools Network throttling + CPU throttling + 请求阻断，成本最低的入门方式。
- **测试内注入**：Playwright `page.route()` 对指定接口返回 500/延迟；MSW 加 chaos handler 随机失败。可固化为自动化用例进 CI。
- **生产混沌（谨慎）**：通过 Feature Flag 对小比例内部用户注入故障，必须有实时监控和一键关闭，爆炸半径可控。

正确姿势是"假设驱动"：先写假设（"接口 500 时页面显示错误态可重试"），注入故障，观察是否符合假设，不符合的部分就是改进项。发现问题不修闭环，混沌工程就变成表演。

**最佳实践**：
- 从预发环境开始，生产实验仅限内部流量，且每次实验有明确假设、范围和终止条件。
- 把混沌发现的问题转化为常规自动化用例（接口 500 的错误态测试进 CI），一次性探索沉淀为永久防线。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：主动注入故障验证系统恢复能力、前端场景 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 未经评估直接在生产对全量用户注入故障，没有监控和终止开关，混沌实验本身成为事故。
- 注入故障发现一堆问题后无人认领修复，实验报告归档吃灰，同样的薄弱点下次实验再次"被发现"。
- 把混沌工程等同于"随机打乱看会不会挂"，没有假设、没有稳态指标对比，结论无法沉淀。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 主动注入故障验证系统恢复能力；前端场景；工具；先在测试环境做，生产环境需控制范围和监控；目标。同时要避免直接在生产大规模注入。

---

<a id="FB-28-SC-A-004"></a>
### FB-28-SC-A-004：前端如何保障兼容性质量

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：兼容性、浏览器、Polyfill、测试、Babel
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何在持续交付中保障多浏览器兼容性。

**参考答案**：

**核心要点**：兼容性保障始于"用数据划定支持矩阵"，终于"矩阵进 CI 自动验证"。中间手段是按矩阵自动降级（转译 + polyfill 按需注入），并保留运行时探测兜底。

**详细解释**：

完整体系分四步：

1. **定矩阵**：从埋点数据取真实用户的浏览器/版本/WebView 分布，按覆盖率划线（如覆盖 95% 用户），写进 `.browserslistrc`。矩阵是业务决策而非技术情怀——支持 IE 还是 Safari 13 由用户数据决定。

```jsonc
// .browserslistrc
["> 0.5%", "last 2 versions", "not dead", "ios_saf >= 14"]
```

2. **构建期自动适配**：
   - JS 语法：Babel/SWC 按 browserslist 转译；`core-js` 用 `usage` 模式按需注入 polyfill，避免全量打包增重几百 KB。
   - CSS：Autoprefixer 加前缀；不支持的布局用 `@supports` 提供降级方案。
   - 新 API 用特性检测（`if ('ResizeObserver' in window)`）而非 UA 嗅探。
3. **CI 自动验证**：Playwright projects 跑 Chromium/Firefox/WebKit 矩阵的核心链路；低版本 WebView 用云真机平台定期回归。兼容性用例只跑核心链路，全量在矩阵上跑成本不可控。
4. **运行时兜底与观测**：版本探测埋点统计实际访问分布（验证矩阵假设）；对明确不支持的版本给出引导升级页而不是白屏。

**最佳实践**：
- polyfill 按需服务化：根据 UA 动态下发所需 polyfill 集合，现代浏览器零负担。
- 新语法/API 引入前过兼容性检查（eslint-plugin-compat 或构建期警告），把问题拦在编码期。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：明确目标浏览器矩阵，基于用户数据、使用 Browserslist + Babel 转译 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 支持矩阵拍脑袋（"支持所有主流浏览器"），没有用户数据支撑，要么过度兼容浪费性能，要么漏掉真实占比不低的老 WebView。
- core-js 全量引入，现代浏览器用户白背几百 KB 的 polyfill 体积，兼容目标达成了性能目标丢了。
- 只在开发者的高配 Mac + 最新 Chrome 上自测，上线后低端 Android WebView 大面积白屏才发现。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 明确目标浏览器矩阵，基于用户数据；使用 Browserslist + Babel 转译；CSS 兼容性；JS API；自动化；真机/云测补充。同时要避免支持所有浏览器包括 IE6。

---

<a id="FB-28-EN-A-019"></a>
### FB-28-EN-A-019：前端 Monorepo 中的质量保障

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：Monorepo、质量、affected、CI、测试
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Monorepo 下如何高效保障代码质量。

**参考答案**：

**核心要点**：Monorepo 质量保障的三个支柱是"affected 增量检查保证速度、统一工具链保证一致、依赖图边界保证架构不腐化"，再辅以跨包契约测试兜住包间集成风险。

**详细解释**：

1. **affected 增量检查**：基于依赖图（Nx/Turborepo）只 lint/测试/构建"变更包 + 依赖它的包"。核心风险是依赖图建模不全（动态 import、运行时配置引用），漏算导致下游缺陷逃逸——所以主干合并后保留全量检查兜底，MR 级跑增量。
2. **统一工具链**：lint 规则、tsconfig、测试配置由共享包统一下发（`@company/eslint-config`、base tsconfig 继承），包内只留差异项。30 个包各自演进配置必然腐化。
3. **依赖图边界**：用 eslint 的 module-boundaries 类规则强制：应用之间禁止互相 import、跨包必须走公共入口（index 导出）、基础库不得反向依赖业务包。边界不守，Monorepo 退化成"所有代码都能互相引用的大泥潭"，affected 计算也会失效。
4. **跨包质量**：
   - 公共包的公共 API 变更用契约式测试（类型导出快照、API 变更检测如 api-extractor）防止隐式破坏下游。
   - 版本与发布用 Changesets 管理：变更声明、影响包分析、changelog 生成自动化。
5. **缓存**：本地 + 远程构建缓存（按输入哈希），CI 大部分包命中缓存，速度问题的另一半答案。

**最佳实践**：
- 包的所有权明确（CODEOWNERS 到包级），公共包变更要求 owner 评审。
- 定期输出依赖图报告：循环依赖、超长依赖链、无人依赖的僵尸包，纳入技术债治理。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：变更检测、统一工具链 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 不做 affected 全量跑 CI，仓库规模上来后每次 MR 排队半小时以上，团队用拆分 MR、跳过检查来"自救"。
- 包间无边界约束，业务 A 直接深引用业务 B 的内部文件，改 B 的内部实现把 A 改挂——且 affected 检查因未走公共入口而漏算。
- 各包测试配置各自为政，升级一次 Vitest 要改 30 个配置文件，工具链升级因成本太高被无限搁置。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 变更检测；统一工具链；依赖图可视化，防止循环依赖；版本管理；跨包契约测试。同时要避免全量测试导致 CI 极慢。

---

<a id="FB-28-SC-P-028"></a>
### FB-28-SC-P-028：如何设计前端错误监控的质量闭环

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：错误监控、质量闭环、告警、修复、回归
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计从错误发现到修复验证的闭环。

**参考答案**：

**核心要点**：闭环 = 采集 → 聚合降噪 → 分级告警 → 派单修复 → 修复验证 → 防线沉淀。大多数团队的监控只做到前四步，缺了"验证修复生效"和"沉淀防复发"，闭环就没闭上。

**详细解释**：

六环设计：

1. **采集**：`window.onerror` + `unhandledrejection` + 框架错误边界 + 资源加载失败 + 白屏探针（关键 DOM 是否存在）。上报带上下文：版本号、用户行为轨迹（breadcrumb）、页面 URL、网络状态。Source Map 上传监控平台还原混淆堆栈。
2. **聚合降噪**：按堆栈指纹（fingerprint）聚合相同错误；按版本、页面、浏览器维度分组。同一错误一万次上报是一条 issue 而不是一万条告警。
3. **分级告警**：按"影响面 × 严重度"分级——新出现且影响核心流程的错误电话告警；存量低频错误进日报。阈值基于基线（如错误率突增 3 倍）而非固定值，避免大促流量放大导致告警风暴。
4. **派单修复**：issue 自动生成工单带 owner 和 SLA（P0 当天、P1 当周），关联引入版本，可追溯到具体 MR。
5. **修复验证**：修复版本发布后，在监控里确认该指纹错误量归零——这一步必须用数据确认，不能"应该修好了"。
6. **防线沉淀**：复盘该错误为什么没被测试拦住，补回归用例或 lint 规则；共性问题（如空值渲染）提取为团队规范。

**最佳实践**：
- 每周质量例会过一遍 top 错误趋势和新指纹，让监控数据进入团队节奏而不是躺在平台里。
- 告警量设预算：人均每天可处理告警数有限，超预算先优化聚合和阈值，而不是加人。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：采集、聚合 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只采集不治理：平台里躺着几千条未处理 issue，真出事时新错误淹没在噪音里，监控等于没有。
- 告警无聚合无阈值基线，一个第三方脚本抖动刷出上千条告警，值班人疲劳后全部静默——狼来了的标准结局。
- 修复上线后不验证错误量是否归零，"修了"和"修好了"混为一谈，同一指纹换个版本号再次出现。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 采集；聚合；分级；告警；修复；验证。同时要避免只采集不处理。

---

<a id="FB-28-CO-B-010"></a>
### FB-28-CO-B-010：前端代码评审中应关注的安全点

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：28 质量保障
**标签**：代码评审、安全、XSS、输入校验、依赖
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请列出前端 CR 时应特别留意的安全问题。

**参考答案**：

**核心要点**：前端 CR 的安全检查聚焦三类点——危险渲染出口（XSS）、敏感信息与密钥、权限与跳转逻辑。审查口诀是"任何外部数据到达渲染出口前，默认它不可信"。

**详细解释**：

Checklist：

1. **XSS 出口**：
   - `dangerouslySetInnerHTML` / `innerHTML` / `v-html` / `document.write` 出现即重点审：数据从哪来？有没有过 DOMPurify？
   - `href={userInput}`：用户可控 URL 必须校验协议白名单（http/https），否则 `javascript:alert(1)` 直达 XSS。
   - `target="_blank"` 必须配 `rel="noopener noreferrer"`，防反向标签劫持（tabnabbing）。
2. **敏感信息**：
   - 代码里搜密钥特征：token、secret、private key 写进前端代码等于公开（bundle 人人可下载）。
   - 日志和错误上报是否带了用户敏感数据（手机号、身份证）未脱敏。
3. **权限与数据**：
   - 隐藏按钮不是权限：检查敏感操作对应的后端接口是否真有鉴权，前端只做展示层裁剪。
   - 从 `localStorage` / URL 参数 / postMessage 读出的数据使用前是否校验——`postMessage` 必须校验 `event.origin`。
4. **依赖变更**：MR 引入新依赖时看维护状态、安装脚本；lockfile 大版本跳跃关注 changelog 中的 breaking 与安全修复。

**最佳实践**：
- 把这份 checklist 固化：危险 API 用 eslint 规则（`no-unsanitized`、`eslint-plugin-security`）自动拦，人工评审聚焦规则覆盖不到的业务逻辑漏洞。
- 安全 review 和业务 review 分开标注，安全意见默认阻塞合并。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：用户输入是否转义，避免 XSS、DOM 操作是否使用安全 API 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 评审只看业务逻辑对不对，看到 `dangerouslySetInnerHTML` 包着富文本也不追问数据来源和消毒手段。
- 认为"前端没有安全可言，安全都是后端的事"，放过前端可控的 XSS 出口、tabnabbing、postMessage 来源校验。
- 新增第三方依赖只看功能不看风险，带 `postinstall` 脚本或年久失修的包直接进生产 bundle。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 用户输入是否转义，避免 XSS；DOM 操作是否使用安全 API；敏感信息是否泄露；第三方依赖是否可靠；CORS/CSRF 相关代码；权限控制是否在前端绕过。同时要避免只关注业务逻辑。

---

<a id="FB-28-SC-A-005"></a>
### FB-28-SC-A-005：如何提升前端测试的可维护性

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：测试、可维护性、Page Object、 fixtures、数据工厂
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明减少测试维护成本的实践。

**参考答案**：

**核心要点**：测试可维护性的敌人是"测试与实现细节的耦合"和"重复的脚手架代码"。对策是把变化快的东西（选择器、数据、流程步骤）收敛到单一抽象层，让 UI 改动只改一处。

**详细解释**：

关键实践：

1. **Page Object / 组件驱动模式**：选择器和交互步骤封装成对象，用例只表达业务步骤：

```ts
class LoginPage {
  constructor(private page: Page) {}
  async loginAs(user: TestUser) {
    await this.page.getByLabel('邮箱').fill(user.email);
    await this.page.getByLabel('密码').fill(user.password);
    await this.page.getByRole('button', { name: '登录' }).click();
  }
}

test('登录后进入工作台', async ({ page }) => {
  await new LoginPage(page).loginAs(adminUser);
  await expect(page.getByText('工作台')).toBeVisible();
});
```

UI 结构变化只改 LoginPage，几十个用例不动。

2. **测试数据工厂**：`createUser({ role: 'admin' })` 默认值 + 覆盖，替代散落各处的硬编码对象字面量；接口字段变更只改工厂。
3. **共享前置收敛**：登录态用 storageState 复用（登录一次存 cookie/storage，用例直接加载），而不是每个用例走一遍登录 UI；setup/teardown 统一在 fixture 层。
4. **行为断言解耦**：不断言 class、DOM 层级、内部 state；选择器统一 `data-testid` 或 role，重构样式不伤测试。
5. **禁硬编码等待**：`sleep(2000)` 换成条件等待，否则 CI 变慢变脆，维护成本随用例数线性恶化。
6. **定期清理**：每季度清一次僵尸用例（长期 quarantine 的、覆盖已下线功能的）；测试代码和生产代码一样过评审。

**最佳实践**：
- 测试代码按生产代码标准要求：命名表达业务意图（"库存不足时禁止下单"）、一个用例一个行为、可读性优先。
- 衡量可维护性的信号：UI 改版后需要改动的测试文件数。收敛得好，一次改版只动 Page Object 层。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：使用 Page Object/Component Object 模式封装选择器和操作、测试数据工厂生成可控数据 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 用例间复制粘贴大段操作步骤，UI 改版时同样的修改要做几十遍，最后选择放弃测试。
- 每个用例都真实走一遍登录、创建数据 UI 流程，套件时长膨胀到没人愿意跑全量。
- 测试深度绑定 DOM 结构和 class 名，纯样式重构引发大规模测试红，团队得出"测试阻碍重构"的结论。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 使用 Page Object/Component Object 模式封装选择器和操作；测试数据工厂生成可控数据；避免硬编码等待时间；测试与实现解耦，关注行为；共享 setup/teardown；定期清理无用测试。同时要避免测试里硬编码大量 DOM 结构。

---

<a id="FB-28-CO-P-026"></a>
### FB-28-CO-P-026：什么是持续测试

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：持续测试、DevOps、自动化测试、CI/CD
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释持续测试的理念及其在前端的实践。

**参考答案**：

**核心要点**：持续测试（Continuous Testing）是在交付管道的每个阶段自动执行与风险匹配的测试，让质量反馈贯穿"编码 → 提交 → 构建 → 发布 → 运行"全程，而不是集中在发布前的测试阶段。它的目标是把缺陷发现时间压缩到引入时刻附近。

**详细解释**：

各阶段的测试形态：

| 阶段 | 测试活动 | 反馈时长 |
|------|----------|----------|
| 编码中 | IDE 内 lint、类型检查、单测 watch 模式 | 秒级 |
| 提交时 | lint-staged、受影响单测 | 秒级 |
| MR/CI | 增量单测 + 集成测试 + 静态分析 | 分钟级 |
| 构建后 | 核心链路 E2E、契约验证、安全扫描 | 十分钟级 |
| 发布中 | 灰度指标自动判定、金丝雀分析 | 小时级 |
| 发布后 | 线上监控、告警、定期混沌演练 | 持续 |

核心要求：

1. **反馈速度与阶段匹配**：MR 阶段只跑分钟级能完成的检查，慢测试后移——开发者等待超过 10 分钟就会开始攒大 MR，反馈价值反而下降。
2. **风险驱动选择**：每个阶段跑什么由变更风险决定（affected 分析、变更代码路径），而不是每次全量。
3. **右移也是测试**：灰度期间的指标对比、线上错误监控是"在生产环境持续验证"的部分，持续测试不止于 CI。
4. **结果是管道准入依据**：各阶段结果串联成质量门禁，任一阶段失败即阻止流转到下一阶段。

与"测试自动化"的区别：自动化只解决"不用手点"；持续测试还要求测试在正确的时机、以可接受的速度、产出能阻断流转的结论。

**最佳实践**：
- 度量每个阶段的反馈时长和缺陷拦截数，阶段设置按数据调整——某阶段长期零拦截就该瘦身。
- 管道失败信号必须可信：flaky 用例先治理再进管道，否则持续测试退化为持续噪音。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：在软件交付全周期持续执行自动化测试、左移 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把持续测试等同于"测试自动化 + CI"，所有测试堆在一个夜间任务里跑，反馈周期 24 小时，失去了"持续"的意义。
- 在 MR 管道里跑全量 E2E，反馈 40 分钟起，开发者绕过管道或攒大 MR，阶段设计形同虚设。
- 测试体系自身不稳定（flaky 率高、环境抖动），管道频繁误报，团队学会忽略红色信号。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 在软件交付全周期持续执行自动化测试；左移；右移；与 CI/CD 集成，快速反馈；测试数据与环境管理自动化。同时要避免只在发布前集中测试。

---

<a id="FB-28-EN-P-027"></a>
### FB-28-EN-P-027：前端测试数据管理策略

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：测试数据、fixtures、mock、隔离、E2E
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何管理前端测试中的数据。

**参考答案**：

**核心要点**：测试数据管理围绕三个目标——确定性（同样测试同样结果）、隔离性（用例间互不影响）、真实性（数据结构贴近生产）。手段按测试层级区分：单元/集成用工厂 + Mock 服务，E2E 用独立数据 + 可重置环境。

**详细解释**：

分层策略：

| 层级 | 数据策略 | 工具 |
|------|----------|------|
| 单元测试 | 工厂函数生成内存对象，默认值 + 覆盖 | faker + 自建 factory |
| 集成测试 | MSW 拦截网络，handler 返回工厂数据 | msw |
| E2E | 专用测试库 seed 脚本造数；用例级独立账号；跑完清理 | 后端 seed API / 数据库脚本 |

关键实践：

1. **确定性**：时间用假时钟固定，随机数据用固定 seed 的 faker（`faker.seed(42)`），避免"周一才挂"的用例。
2. **隔离性**：并行 E2E 按 worker 分配账号段或数据前缀，禁止用例间共享可写数据；每个用例自己造数自己清理，共享数据只允许只读基线（如商品字典）。
3. **与 schema 同步**：工厂的类型从 API 契约（OpenAPI / TS 类型）生成或手动对齐，后端字段变更时工厂编译报错——这是防止"测试数据与生产漂移"的机制，比约定可靠。
4. **敏感合规**：任何情况下不把生产数据拉进测试环境；确需参考的必须脱敏（手机号、姓名替换），且访问留痕。
5. **数据即代码**：工厂、fixture、seed 脚本进版本库随代码演进，测试数据变更走同样的评审。

**最佳实践**：
- fixture 用于静态、稳定、需要精确内容的场景（如一封格式固定的邮件）；工厂用于需要批量和变体的场景。两者按场景分工而非混用。
- E2E 数据清理失败的残留要有定期巡检，测试库垃圾数据积累会导致误判（列表翻页断言被干扰）。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：单元/集成、E2E 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 并行用例共用一个测试账号改同一份数据，失败呈"随机、重跑就好"的特征，排查成本极高。
- 测试数据硬编码在几百个用例里，后端加了一个必填字段后要改几百处，测试套件因此整体失修。
- 图省事把生产数据 dump 进测试环境，未脱敏的用户信息泄漏，测试环境权限管控又普遍偏弱——安全事故高发路径。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 单元/集成；E2E；避免共享数据导致测试互相影响；敏感数据脱敏；数据版本与代码版本同步。同时要避免多测试共用同一数据。

---

<a id="FB-28-SC-R-004"></a>
### FB-28-SC-R-004：设计一个前端交付质量保障平台

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：28 质量保障
**标签**：质量平台、CI、监控、测试、数据
**出现频率**：低频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个覆盖测试、构建、发布、监控的前端质量保障平台。

**参考答案**：

**核心要点**：交付质量平台的核心价值是"以变更为中心把交付链路的数据串起来"——一次 MR 从代码检查、测试、构建、发布到线上表现全程可追溯，并在流转节点上提供可配置的门禁。平台做编排与数据关联，具体能力优先集成成熟工具而非自造。

**详细解释**：

架构分层：

1. **接入层**：对接 Git 平台（MR webhook）、CI、制品库、发布系统、监控平台，统一认证与项目模型。接入成本必须低（声明式配置即可接入新项目），否则平台推广不动。
2. **流水线编排层**：标准化阶段模板（静态检查 → 测试 → 构建 → 预览环境 → 灰度发布），项目可裁剪；门禁规则配置化（阈值、豁免审批流）。
3. **质量数据层**：以变更（MR/版本）为主键关联：静态检查结果、覆盖率、测试用例级历史、构建产物信息、发布批次、线上错误与性能指标。这层是平台的护城河——分散工具各自有数据，只有关联起来才能回答"这次发布质量如何"。
4. **门禁与发布控制层**：灰度策略、放量节奏、指标自动判定（错误率超阈值自动暂停放量）、一键回滚。
5. **度量与洞察层**：DORA 指标、缺陷逃逸率、flaky 率趋势；按团队/项目维度；明确只用于改进不用于排名。
6. **闭环层**：线上问题自动关联发布批次 → 生成工单 → 修复后验证指标 → 复盘归档。

关键设计决策：

- **MVP 路径**：第一期只做"CI 数据汇聚 + 发布关联 + 核心指标看板"，验证团队真的用，再扩展门禁编排。
- **平台自身可靠性**：平台故障不能阻塞全公司发版——门禁要有降级模式（旁路为 CI 原生检查），这是平台被信任的前提。
- **不搞一刀切**：允许项目保留自有工具，平台通过标准数据接口吸纳，强推统一工具链会引发抵制。

**最佳实践**：
- 门禁规则每条有 owner、有豁免审批、有定期回顾，防止门禁腐化成"永远通过"或"永远绕过"。
- 平台自身也要被度量：门禁拦截次数、误拦率、平均流水线时长，用数据证明平台价值。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：统一流水线、质量数据汇总 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 首期就规划大而全的八个模块并行开发，半年没有可用交付，业务团队失去耐心继续用原有工具，平台烂尾。
- 数据按工具各自存储、缺少以变更为主键的关联模型，平台变成"把分散看板放进同一个域名"，没有增量价值。
- 强制所有项目一次性迁移到平台流水线，存量项目接入成本无人评估，引发集体抵制，平台尚未站稳就先失信。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 统一流水线；质量数据汇总；测试管理；发布门禁；问题追踪。同时要避免平台功能大而全无人用。

---

<a id="FB-28-CO-A-026"></a>
### FB-28-CO-A-026：什么是静态应用安全测试（SAST）

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：SAST、安全、静态扫描、依赖、代码
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 SAST 在前端中的应用。

**参考答案**：

核心思路如下：

1. SAST 不运行程序，通过分析代码发现安全漏洞
2. 前端应用：扫描 JS/TS 代码中的 eval、innerHTML、不安全的正则
3. 依赖扫描：npm audit、Snyk、Trivy
4. 集成到 CI，阻断高风险漏洞
5. 需结合 DAST 和人工审计

需要避免的典型误区：

- SAST 报告误报率高不处理
- 只扫描不修复
- 认为通过 SAST 就绝对安全

**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：SAST 不运行程序，通过分析代码发现安全漏洞、前端应用 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：
- SAST 报告误报率高不处理
- 只扫描不修复
- 认为通过 SAST 就绝对安全

**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> SAST 不运行程序，通过分析代码发现安全漏洞；前端应用；依赖扫描；集成到 CI，阻断高风险漏洞；需结合 DAST 和人工审计。同时要避免SAST 报告误报率高不处理。

---

<a id="FB-28-PE-A-001"></a>
### FB-28-PE-A-001：性能测试如何纳入质量保障

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：性能测试、质量、Lighthouse CI、预算
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何在 CI 和流程中保障性能不劣化。

**参考答案**：

核心思路是把性能从"事后优化"变成"流水线门禁"，分五层落地：

1. **定义性能预算（Performance Budget）**：把模糊目标变成可执行红线——LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1（P75），首屏 JS ≤ 200KB gzip、单页请求数上限等，写进团队规范并与业务方对齐。
2. **CI 门禁**：MR 阶段跑 Lighthouse CI（多次取中位数防抖动）与 bundle 大小检查（size-limit / bundlesize），对比主干基线，超预算即阻断合入并给出归因 diff（哪个包涨了多少）。
3. **线上 RUM 闭环**：CI 是合成监控，真实用户环境要用 RUM 采集 Web Vitals 分位数，按页面/版本/设备维度建立看板；发版后自动对比前后版本指标，劣化自动告警。
4. **劣化处理流程**：性能退化与功能 bug 同级进工单系统，明确 owner 与修复 SLA；重大劣化可触发自动回滚。
5. **文化与评审**：架构评审 checklist 包含性能项（图片策略、懒加载、长任务拆分），性能优化成果计入团队认可。

要避免的误区：只测一次就完事（性能随每次提交衰减）；预算设得太松形同虚设或太严导致狼来了；只看实验室数据忽略低端机与弱网的真实分位数——预算应同时覆盖 lab（CI）与 field（RUM）两类指标。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：定义性能预算、Lighthouse CI 在 MR 阶段跑分 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：
- 只测一次不持续
- 预算过松
- 忽略真实用户环境

**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 定义性能预算；Lighthouse CI 在 MR 阶段跑分；与基线对比，超预算阻断；RUM 线上监控发布后的真实指标；性能问题走单独工单修复。同时要避免只测一次不持续。

---

<a id="FB-28-SC-A-006"></a>
### FB-28-SC-A-006：前端如何做回归测试策略

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：回归测试、自动化、冒烟、全量、选择
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明不同发布场景下的回归测试策略。

**参考答案**：

回归策略的核心是**按发布风险分层投入**，而不是每次全量硬跑：

1. **分层策略**：
   - **冒烟测试**：每次发布前跑，覆盖登录、核心交易、主流程页面加载等"挂了就是事故"的路径，控制在分钟级；
   - **选择性回归**：按代码变更影响面圈定相关用例——可通过依赖分析（改了 utils 影响哪些页面）或历史"代码-缺陷"关联映射；
   - **全量回归**：大版本、底层重构、依赖大升级（React 大版本）时执行，包括边缘场景与兼容性矩阵。
2. **发布通道差异化**：hotfix 只跑冒烟 + 受影响模块用例；正常迭代跑冒烟 + 选择性回归；里程碑版本跑全量。
3. **自动化优先**：稳定用例自动化（E2E 关键路径 + 组件测试 + 单测），人工只做探索性测试与体验走查；回归用例按"业务重要性 × 历史故障率"排优先级。
4. **基线与 flaky 治理**：维护通过的基线集合，flaky 用例（时好时坏）必须限期修复或隔离——flaky 会摧毁团队对回归结果的信任，比没用例更糟。
5. **结果沉淀**：每次回归结果、逃逸缺陷（发布后才发现的 bug）归档，逃逸缺陷分析反哺用例库——哪类 bug 漏出最多，就在哪层补防线。

误区：每次发布全量人工回归（慢且必被砍）；用例无优先级一把梭；只在本机 Chrome 跑回归忽略目标用户真实浏览器分布。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：冒烟测试、全量回归 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：
- 每次发布都全量人工回归
- 回归用例无优先级
- 回归不覆盖关键浏览器

**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 冒烟测试；全量回归；选择性回归；自动化优先，人工补充探索性测试；记录回归结果，建立基线。同时要避免每次发布都全量人工回归。

---

<a id="FB-28-CO-P-027"></a>
### FB-28-CO-P-027：什么是左移测试

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：左移、Shift Left、测试、早期发现
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释测试左移的理念及前端实践。

**参考答案**：

左移测试（Shift Left）的出发点是一条成本曲线：缺陷发现得越晚，修复成本越高——需求阶段的一个误解到线上事故，代价可能放大百倍。左移就是把质量活动尽量提前到开发生命周期的左侧。

前端的具体实践：

1. **需求阶段**：参与需求评审时同步设计可测试性——验收标准可量化、边界 case 前置澄清（"金额为 0/负数/超大时怎么办"在写码前问清）；
2. **开发阶段**：类型系统（TS strict）、lint（禁用危险 API）、pre-commit 钩子跑格式与快测，让错误在提交前暴露；关键逻辑 TDD 或至少"测试与实现同 PR"；
3. **集成阶段**：API 契约测试（Pact）在前端开发期就锁定接口约定，不等到联调才发现字段对不上；组件级测试（Storybook/测试库）覆盖交互状态；
4. **PR 门禁**：单测 + 受影响 E2E 必须在 CI 通过才能合入，本地可快速运行核心测试（反馈 < 1 分钟，否则没人愿意跑）。

边界同样要讲清：左移**不是**把所有测试推给开发、取消 QA——右移（生产监控、灰度验证、线上巡检）依然必要，两端合起来才是完整质量网；左移需要工具链投入（慢测试、flaky 测试会让左移沦为口号）；只追速度不顾覆盖率，或只看覆盖率不看用例质量，都是形式化。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：左移、实践 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：
- 左移等于把所有测试推给开发
- 缺少工具和流程支持
- 只关注速度不顾覆盖率

**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 左移；实践；需求阶段参与可测试性设计；API 契约测试在开发阶段建立；本地可快速运行核心测试。同时要避免左移等于把所有测试推给开发。

---

<a id="FB-28-EN-A-020"></a>
### FB-28-EN-A-020：前端代码复杂度如何度量与治理

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：28 质量保障
**标签**：复杂度、圈复杂度、认知复杂度、Sonar、重构
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何度量和控制前端代码复杂度。

**参考答案**：

度量的目的是找到"难改、易错"的代码热点并驱动治理，而不是制造报表。

**常用度量**：

1. **圈复杂度（Cyclomatic）**：函数中独立路径数（if/for/case/&&/|| 各 +1），经验阈值单函数 ≤ 10，超过则测试用例数和维护风险同步上升；
2. **认知复杂度（Cognitive）**：惩罚嵌套、跳转、递归等人脑难追踪的结构，比圈复杂度更贴近"读不读得懂"；
3. **结构指标**：函数长度、文件行数、嵌套深度、依赖扇入/扇出、循环依赖数量。

**工具链**：ESLint（complexity、max-depth、max-lines-per-function 规则）、SonarQube/SonarCloud（趋势看板与技术债估算）、madge/dependency-cruiser（依赖结构与循环）。

**治理动作**：

- CI 设阈值：新增代码复杂度超限即警告/阻断（只卡增量，存量豁免并进 backlog，避免一次性红屏）；
- 趋势而非快照：按周跟踪复杂度总量与热点文件 Top N，恶化趋势在迭代中安排重构；
- 重构手法对应病因：分支多→策略表驱动；嵌套深→早返回/提取函数；扇入高→拆职责。

误区：用代码行数当复杂度（长而直白的代码并不可怕）；阈值定太死导致开发者写"绕过 linter 的烂代码"；发现超标只调高阈值不重构——指标服从古德哈特定律，一旦成为目标就会失真，复杂度数据应用于定位和对话，不应用于考核个人。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：圈复杂度、认知复杂度 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：
- 只看行数不看结构
- 阈值过严导致频繁失败
- 不重构只提高阈值

**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 圈复杂度；认知复杂度；工具；重构；CI 中设置复杂度阈值。同时要避免只看行数不看结构。

---

<a id="FB-28-SC-P-029"></a>
### FB-28-SC-P-029：如何建立前端 bug 预防机制

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：28 质量保障
**标签**：Bug 预防、类型、lint、CR、测试
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明从事后修复转向事前预防的机制。

**参考答案**：

从"事后修复"转向"事前预防"，关键是建立**缺陷归因 → 防线补强**的闭环：每类线上 bug 都要回答"哪一道防线本应拦住它"，然后加固那道防线。

防线体系（由早到晚）：

1. **类型系统**：TS strict 模式（strictNullChecks 消灭最大类运行时错误）、外部数据边界用 zod 运行时校验；
2. **静态检查**：lint 禁用危险 API（如禁直接 dangerouslySetInnerHTML）、自定义规则拦截团队专属坑（如"禁止在循环里 useState"）；
3. **代码评审**：checklist 聚焦边界与异常路径（空数据、超时、并发、权限），评审记录可追溯；
4. **自动化测试**：历史 bug 必须沉淀为回归用例——"修 bug 不补测试"等于同一颗雷留在原地；
5. **发布防线**：灰度 + 监控告警 + 快速回滚，限制万一逃逸后的爆炸半径。

机制设计：

- **复盘闭环**：线上 bug 做无追责复盘，行动项（补测试/加 lint 规则/改流程）进 backlog 并跟踪关闭率，复盘只产"下次如何避免"而非"谁的责任"；
- **知识库**：常见错误模式沉淀为团队 wiki 与 onboarding 材料，新人在第一周就知道本团队的雷区；
- **度量**：用缺陷逃逸率（线上发现的缺陷占比）衡量预防体系有效性，而不是用 bug 总数考核个人——后者只会让 bug 被瞒报。

误区：复盘流于形式（行动项无人跟进）；防线全靠自觉（lint/CI 不强制执行等于没有）；只补测试不找系统性根因（同类 bug 反复出现说明防线设计错了）。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：类型系统、静态检查 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：
- 只修 bug 不补测试
- 类型系统配置宽松
- 复盘流于形式

**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Testing JavaScript](https://testingjavascript.com)
- [Google Testing Blog](https://testing.googleblog.com)

**口头回答版**：
> 类型系统；静态检查；代码评审；自动化测试；复盘；知识库。同时要避免只修 bug 不补测试。

---
























