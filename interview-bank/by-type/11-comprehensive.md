# 按题型：综合开放题

> **筛选逻辑**：仅收录题型代码为 **CP（综合开放题）** 的题目。
> 共收录 **335** 道题（基础 25 / 进阶 53 / 深入 99 / 架构 158），按难度分节、节内按面试知识域分组。
> 本文件由 `scripts/build-ib-views.js` 从 by-domain/ 主库自动生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 基础题（25 道）{#basic}

### JavaScript（4 道）

- [FB-01-CP-B-004 简述事件循环，宏任务和微任务有什么区别？](../by-domain/01-javascript.md#FB-01-CP-B-004)
- [FB-01-CP-B-005 宏任务里再注册宏任务和微任务，输出顺序是什么？](../by-domain/01-javascript.md#FB-01-CP-B-005)
- [FB-01-CP-B-006 四种 this 绑定方式混用，逐行判断输出](../by-domain/01-javascript.md#FB-01-CP-B-006)
- [FB-01-CP-B-007 默认参数里也有暂时性死区——找出这段代码里的两处错误并解释](../by-domain/01-javascript.md#FB-01-CP-B-007)

### TypeScript（4 道）

- [FB-02-CP-B-001 `interface` 和 `type` 有什么区别？](../by-domain/02-typescript.md#FB-02-CP-B-001)
- [FB-02-CP-B-002 `any`、`unknown`、`never` 的区别？](../by-domain/02-typescript.md#FB-02-CP-B-002)
- [FB-02-CP-B-003 `readonly` 和 `const` 有什么区别？](../by-domain/02-typescript.md#FB-02-CP-B-003)
- [FB-02-CP-B-004 如何实现可选属性？`?` 和 `undefined` 有什么区别？](../by-domain/02-typescript.md#FB-02-CP-B-004)

### 浏览器原理（2 道）

- [FB-03-CP-B-001 cookie、localStorage、sessionStorage、IndexedDB 的区别？](../by-domain/03-browser.md#FB-03-CP-B-001)
- [FB-03-CP-B-002 `<script>` 标签的 `defer` 和 `async` 有什么区别？](../by-domain/03-browser.md#FB-03-CP-B-002)

### 计算机网络（1 道）

- [FB-04-CP-B-001 OSI 七层模型和 TCP/IP 四层模型有什么区别？](../by-domain/04-network.md#FB-04-CP-B-001)

### HTML / CSS（1 道）

- [FB-06-CP-B-001 CSS 中 `em`、`rem`、`px`、`vw` 有什么区别？如何选择？](../by-domain/06-html-css.md#FB-06-CP-B-001)

### 设计模式（1 道）

- [FB-09-CP-B-001 观察者模式和发布订阅模式有什么区别？](../by-domain/09-design-patterns.md#FB-09-CP-B-001)

### Vue（1 道）

- [FB-16-CP-B-001 Vue 开发与原生 HTML/JS 开发相比有哪些优缺点？](../by-domain/16-vue.md#FB-16-CP-B-001)

### AI 工程化（1 道）

- [FB-18-CP-B-040 如何向非技术人员解释 RAG？](../by-domain/18-ai-engineering.md#FB-18-CP-B-040)

### Node.js / BFF（2 道）

- [FB-19-CP-B-001 Node.js 的事件循环和浏览器有什么区别？](../by-domain/19-node-bff.md#FB-19-CP-B-001)
- [FB-19-CP-B-002 SSR、SSG、ISR 应该怎么选择？](../by-domain/19-node-bff.md#FB-19-CP-B-002)

### 开发者体验（1 道）

- [FB-21-CP-B-001 在 Docker 化前端工作流中如何落地 ESLint 并保证本地与 CI 一致性](../by-domain/21-dx.md#FB-21-CP-B-001)

### 部署与 SRE（1 道）

- [FB-22-CP-B-001 结合 RPO 与前端 HTTP 缓存机制，谈谈潜在风险与防御实践。](../by-domain/22-deployment-sre.md#FB-22-CP-B-001)

### 包管理与供应链安全（1 道）

- [FB-23-CP-B-001 结合 package.json 规范与 lockfile 管理，谈谈依赖标准化的实践经验](../by-domain/23-package-supply-chain.md#FB-23-CP-B-001)

### 数据与状态管理（1 道）

- [FB-29-CP-B-001 React Query 的 staleTime 和 cacheTime 有什么区别？](../by-domain/29-data-state.md#FB-29-CP-B-001)

### 可观测性（1 道）

- [FB-30-CP-B-001 什么是可观测性？它和监控有什么区别？](../by-domain/30-observability.md#FB-30-CP-B-001)

### 实时与协同（1 道）

- [FB-32-CP-B-001 什么是 CRDT？与 OT 有什么区别？](../by-domain/32-real-time.md#FB-32-CP-B-001)

### 国际化（1 道）

- [FB-33-CP-B-001 什么是 i18n 和 l10n？有什么区别？](../by-domain/33-internationalization.md#FB-33-CP-B-001)

### 可视化与图形（1 道）

- [FB-34-CP-B-001 SVG 和 Canvas 的主要区别是什么？](../by-domain/34-visualization-graphics.md#FB-34-CP-B-001)

## 进阶题（53 道）{#advanced}

### JavaScript（8 道）

- [FB-01-CP-A-001 ES6 模块与 CommonJS 模块有什么区别？](../by-domain/01-javascript.md#FB-01-CP-A-001)
- [FB-01-CP-A-002 Promise.race 与 Promise.all 混合 setTimeout 时输出什么？为什么？](../by-domain/01-javascript.md#FB-01-CP-A-002)
- [FB-01-CP-A-003 微任务里再注册微任务会怎样？这段代码输出什么、如果改成无限递归会发生什么？](../by-domain/01-javascript.md#FB-01-CP-A-003)
- [FB-01-CP-A-004 链式调用为什么能连起来？链中途把方法摘出来调用会发生什么？](../by-domain/01-javascript.md#FB-01-CP-A-004)
- [FB-01-CP-A-005 闭包变量与 this 无关——下面代码输出什么，偷走的方法为什么还能工作？](../by-domain/01-javascript.md#FB-01-CP-A-005)
- [FB-01-CP-A-006 valueOf 和 toString 谁先被调用？追踪这段代码的每一次转换](../by-domain/01-javascript.md#FB-01-CP-A-006)
- [FB-01-CP-A-007 改原型、加自有方法、再 delete——追踪五次 sayHi 调用的结果](../by-domain/01-javascript.md#FB-01-CP-A-007)
- [FB-01-CP-A-008 构造函数 return 一个对象会发生什么？new 的返回值规则综合判断](../by-domain/01-javascript.md#FB-01-CP-A-008)

### 浏览器原理（1 道）

- [FB-03-CP-A-001 解释 requestAnimationFrame 和 setTimeout/setInterval 做动画的区别。](../by-domain/03-browser.md#FB-03-CP-A-001)

### 计算机网络（1 道）

- [FB-04-CP-A-001 WebSocket 和 HTTP 长轮询有什么区别？](../by-domain/04-network.md#FB-04-CP-A-001)

### Monorepo（2 道）

- [FB-11-CP-A-020 如何看待 Monorepo 中工具链日益碎片化的问题？](../by-domain/11-monorepo.md#FB-11-CP-A-020)
- [FB-11-CP-A-021 比较 Turborepo、Nx、Rush 的适用场景](../by-domain/11-monorepo.md#FB-11-CP-A-021)

### CI/CD（1 道）

- [FB-12-CP-A-021 如何选择 self-hosted runner 和 cloud runner？](../by-domain/12-ci-cd.md#FB-12-CP-A-021)

### 代码质量与测试（1 道）

- [FB-13-CP-A-019 如何选择 Jest 还是 Vitest？](../by-domain/13-code-quality.md#FB-13-CP-A-019)

### Vue（1 道）

- [FB-16-CP-A-001 Vue 单页应用的 SEO 优化有哪些思路？](../by-domain/16-vue.md#FB-16-CP-A-001)

### AI 工程化（1 道）

- [FB-18-CP-A-049 如何评估一个 AI 功能对产品指标的影响？](../by-domain/18-ai-engineering.md#FB-18-CP-A-049)

### 开发者体验（3 道）

- [FB-21-CP-A-045 如何在代码规范严格度与开发效率之间取得平衡？](../by-domain/21-dx.md#FB-21-CP-A-045)
- [FB-21-CP-A-075 如何在不牺牲质量的前提下缩短 PR 合并周期？](../by-domain/21-dx.md#FB-21-CP-A-075)
- [FB-21-CP-A-076 如何平衡开发者体验的灵活性与环境一致性](../by-domain/21-dx.md#FB-21-CP-A-076)

### 部署与 SRE（1 道）

- [FB-22-CP-A-001 结合蓝绿部署与 CI/CD，谈谈前端零停机发布的实践经验与关键权衡。](../by-domain/22-deployment-sre.md#FB-22-CP-A-001)

### 包管理与供应链安全（1 道）

- [FB-23-CP-A-001 前端多团队如何建立依赖治理体系？](../by-domain/23-package-supply-chain.md#FB-23-CP-A-001)

### 系统架构设计（3 道）

- [FB-25-CP-A-005 如何评估一个前端架构的可扩展性？](../by-domain/25-system-architecture.md#FB-25-CP-A-005)
- [FB-25-CP-A-015 如何处理遗留系统的渐进式重构？](../by-domain/25-system-architecture.md#FB-25-CP-A-015)
- [FB-25-CP-A-016 简述 MVC、MVVM、MVP 的区别，并举例前端中的应用。](../by-domain/25-system-architecture.md#FB-25-CP-A-016)

### 微前端（4 道）

- [FB-26-CP-A-001 微前端和组件化有什么区别？](../by-domain/26-micro-frontend.md#FB-26-CP-A-001)
- [FB-26-CP-A-002 请比较 qiankun、single-spa、Module Federation 三种方案。](../by-domain/26-micro-frontend.md#FB-26-CP-A-002)
- [FB-26-CP-A-003 微前端落地中最大的风险是什么](../by-domain/26-micro-frontend.md#FB-26-CP-A-003)
- [FB-26-CP-A-004 微前端落地后的持续治理措施](../by-domain/26-micro-frontend.md#FB-26-CP-A-004)

### 性能工程（2 道）

- [FB-27-CP-A-001 重排和重绘有什么区别？如何减少重排？](../by-domain/27-performance.md#FB-27-CP-A-001)
- [FB-27-CP-A-002 preload 和 prefetch 有什么区别？](../by-domain/27-performance.md#FB-27-CP-A-002)

### 质量保障（1 道）

- [FB-28-CP-A-001 E2E 测试有哪些优缺点？如何选择测试范围？](../by-domain/28-quality.md#FB-28-CP-A-001)

### 业务洞察（1 道）

- [FB-37-CP-A-006 平台型业务中，如何平衡“用户体验”与“平台变现”？](../by-domain/37-business.md#FB-37-CP-A-006)

### 技术战略（5 道）

- [FB-39-CP-A-008 如何构建竞争技术壁垒？](../by-domain/39-strategy.md#FB-39-CP-A-008)
- [FB-39-CP-A-009 如何制定前端团队的技术雷达更新机制？](../by-domain/39-strategy.md#FB-39-CP-A-009)
- [FB-39-CP-A-010 如何评估一项新技术是否值得引入生产环境？](../by-domain/39-strategy.md#FB-39-CP-A-010)
- [FB-39-CP-A-011 如何设计前端团队的长期技术能力建设路线图？](../by-domain/39-strategy.md#FB-39-CP-A-011)
- [FB-39-CP-A-012 在技术战略中，如何平衡“标准化”与“业务灵活性”？](../by-domain/39-strategy.md#FB-39-CP-A-012)

### 招聘与组织（5 道）

- [FB-42-CP-A-015 如何平衡招聘速度与招聘质量？](../by-domain/42-hiring.md#FB-42-CP-A-015)
- [FB-42-CP-A-016 如何设计一个有效的前端社招面试流程？](../by-domain/42-hiring.md#FB-42-CP-A-016)
- [FB-42-CP-A-017 如何评估候选人的前端工程化能力？](../by-domain/42-hiring.md#FB-42-CP-A-017)
- [FB-42-CP-A-018 如何识别候选人的真实项目贡献，而不是简历包装？](../by-domain/42-hiring.md#FB-42-CP-A-018)
- [FB-42-CP-A-019 面试中如何评估候选人的学习能力和成长潜力？](../by-domain/42-hiring.md#FB-42-CP-A-019)

### 技术品牌（5 道）

- [FB-43-CP-A-006 技术博客/公众号的内容策略应该怎么做？请给出一个内容矩阵示例。](../by-domain/43-tech-branding.md#FB-43-CP-A-006)
- [FB-43-CP-A-007 如何选择技术内容发布的平台和渠道？](../by-domain/43-tech-branding.md#FB-43-CP-A-007)
- [FB-43-CP-A-008 如何设计一个吸引开发者的开源项目？](../by-domain/43-tech-branding.md#FB-43-CP-A-008)
- [FB-43-CP-A-009 如何利用技术大会提升团队品牌？](../by-domain/43-tech-branding.md#FB-43-CP-A-009)
- [FB-43-CP-A-010 如何通过技术品牌建设支撑业务增长？](../by-domain/43-tech-branding.md#FB-43-CP-A-010)

### 技术治理（1 道）

- [FB-44-CP-A-001 如何平衡业务交付与技术债偿还？](../by-domain/44-tech-governance.md#FB-44-CP-A-001)

### WebGPU / 图形学（1 道）

- [FB-50-CP-A-001 如何处理 3D 场景中的大量相同对象（Instancing）？](../by-domain/50-webgpu-graphics.md#FB-50-CP-A-001)

### 低代码 / 搭建（1 道）

- [FB-52-CP-A-001 低代码平台的 undo/redo 如何实现？](../by-domain/52-low-code.md#FB-52-CP-A-001)

### 计算机基础（1 道）

- [FB-53-CP-A-001 前端如何实现一个 Trie 树（前缀树）？](../by-domain/53-computer-science.md#FB-53-CP-A-001)

### 简历与面试技巧（1 道）

- [FB-55-CP-A-012 如何准备作品集与技术博客？](../by-domain/55-resume-interview.md#FB-55-CP-A-012)

### 行业特化（1 道）

- [FB-56-CP-A-007 行业特点如何影响前端技术选型？](../by-domain/56-industry.md#FB-56-CP-A-007)

## 深入题（99 道）{#proficient}

### JavaScript（1 道）

- [FB-01-CP-P-001 解释一下 Proxy 和 Reflect，为什么 Vue3 选择 Proxy 而不是 Object.defineProperty？](../by-domain/01-javascript.md#FB-01-CP-P-001)

### TypeScript（1 道）

- [FB-02-CP-P-001 `satisfies` 与类型注解 `:T`、类型断言 `as T` 有什么区别？](../by-domain/02-typescript.md#FB-02-CP-P-001)

### 计算机网络（3 道）

- [FB-04-CP-P-001 TCP 的滑动窗口、流量控制和拥塞控制有什么区别？](../by-domain/04-network.md#FB-04-CP-P-001)
- [FB-04-CP-P-002 TLS 1.2 和 TLS 1.3 握手过程有什么区别？为什么 TLS 1.3 更快？](../by-domain/04-network.md#FB-04-CP-P-002)
- [FB-04-CP-P-003 DNS 劫持和 HTTP 劫持有什么区别？如何防御？](../by-domain/04-network.md#FB-04-CP-P-003)

### HTML / CSS（1 道）

- [FB-06-CP-P-001 CSS 作用域和模块化的演进路线是怎样的？](../by-domain/06-html-css.md#FB-06-CP-P-001)

### Monorepo（2 道）

- [FB-11-CP-P-022 如何评估和降低 Monorepo 中的“单点失败”风险？](../by-domain/11-monorepo.md#FB-11-CP-P-022)
- [FB-11-CP-P-023 Monorepo 中如何处理 Breaking Change？](../by-domain/11-monorepo.md#FB-11-CP-P-023)

### CI/CD（1 道）

- [FB-12-CP-P-024 如何设计蓝绿部署的 CI/CD 流水线？](../by-domain/12-ci-cd.md#FB-12-CP-P-024)

### 代码质量与测试（1 道）

- [FB-13-CP-P-021 如何制定代码规范落地策略？](../by-domain/13-code-quality.md#FB-13-CP-P-021)

### Vue（1 道）

- [FB-16-CP-P-001 Vue 与 React 生态选型时应考虑哪些因素？](../by-domain/16-vue.md#FB-16-CP-P-001)

### AI 工程化（7 道）

- [FB-18-CP-P-021 如何评估 LLM 应用的效果？](../by-domain/18-ai-engineering.md#FB-18-CP-P-021)
- [FB-18-CP-P-024 LLM 应用如何做 A/B 测试？](../by-domain/18-ai-engineering.md#FB-18-CP-P-024)
- [FB-18-CP-P-025 如何为大厂前端文档系统设计 RAG 搜索？](../by-domain/18-ai-engineering.md#FB-18-CP-P-025)
- [FB-18-CP-P-026 如何设计 LLM 应用的离线评估与在线监控闭环？](../by-domain/18-ai-engineering.md#FB-18-CP-P-026)
- [FB-18-CP-P-058 如何看待 LLM 幻觉问题在产品设计中的兜底方案？](../by-domain/18-ai-engineering.md#FB-18-CP-P-058)
- [FB-18-CP-P-059 什么是 MCP？它与 Function Calling 有什么区别？](../by-domain/18-ai-engineering.md#FB-18-CP-P-059)
- [FB-18-CP-P-060 AI 应用如何做用户反馈闭环？](../by-domain/18-ai-engineering.md#FB-18-CP-P-060)

### Git 工作流（3 道）

- [FB-20-CP-P-024 在团队协作中，如何约定 rebase 和 merge 的使用策略？](../by-domain/20-git-workflow.md#FB-20-CP-P-024)
- [FB-20-CP-P-052 跨团队协作时，如何约定分支命名、权限和合并策略？](../by-domain/20-git-workflow.md#FB-20-CP-P-052)
- [FB-20-CP-P-053 跨团队协作时如何约定分支命名、权限和合并策略？](../by-domain/20-git-workflow.md#FB-20-CP-P-053)

### 开发者体验（5 道）

- [FB-21-CP-P-021 DORA 指标和 SPACE 框架分别衡量什么？如何把它们用于前端工程效能改进？](../by-domain/21-dx.md#FB-21-CP-P-021)
- [FB-21-CP-P-050 如何评估一项新技术是否值得引入团队？](../by-domain/21-dx.md#FB-21-CP-P-050)
- [FB-21-CP-P-055 如何度量前端团队的整体工程效能？](../by-domain/21-dx.md#FB-21-CP-P-055)
- [FB-21-CP-P-081 如何构建数据驱动的 DX 改进闭环？](../by-domain/21-dx.md#FB-21-CP-P-081)
- [FB-21-CP-P-082 如何结合 Babel 代码转换与 Playwright 测试实现自动化兼容性验证](../by-domain/21-dx.md#FB-21-CP-P-082)

### 部署与 SRE（3 道）

- [FB-22-CP-P-021 Incident Response 流程与 Runbook 如何落地？](../by-domain/22-deployment-sre.md#FB-22-CP-P-021)
- [FB-22-CP-P-022 结合高可用架构与告警体系，谈谈前端服务的故障发现与止损实践。](../by-domain/22-deployment-sre.md#FB-22-CP-P-022)
- [FB-22-CP-P-023 前端故障发现与止损](../by-domain/22-deployment-sre.md#FB-22-CP-P-023)

### 包管理与供应链安全（3 道）

- [FB-23-CP-P-023 如何为一个团队选择包管理器？请给出决策矩阵。](../by-domain/23-package-supply-chain.md#FB-23-CP-P-023)
- [FB-23-CP-P-024 lockfile 如何与前端工具链（CI、Docker、Renovate）协同管理？](../by-domain/23-package-supply-chain.md#FB-23-CP-P-024)
- [FB-23-CP-P-025 包管理器标准化实践经验](../by-domain/23-package-supply-chain.md#FB-23-CP-P-025)

### 前端运维与监控（1 道）

- [FB-24-CP-P-007 如何通过用户终端分布分析驱动运维决策？](../by-domain/24-frontend-operations.md#FB-24-CP-P-007)

### 系统架构设计（3 道）

- [FB-25-CP-P-004 你所在团队要引入一个新的前端框架或工具链，请描述完整的决策过程](../by-domain/25-system-architecture.md#FB-25-CP-P-004)
- [FB-25-CP-P-014 如何做技术债管理与架构演进路线图？](../by-domain/25-system-architecture.md#FB-25-CP-P-014)
- [FB-25-CP-P-015 前端架构中的延迟决策原则如何实践](../by-domain/25-system-architecture.md#FB-25-CP-P-015)

### 微前端（3 道）

- [FB-26-CP-P-023 微前端下的监控和异常隔离应该怎么做？](../by-domain/26-micro-frontend.md#FB-26-CP-P-023)
- [FB-26-CP-P-024 Module Federation 中，host 和 remote 有什么区别？shared 配置有什么用？](../by-domain/26-micro-frontend.md#FB-26-CP-P-024)
- [FB-26-CP-P-025 何时应该选择微前端，何时不应该](../by-domain/26-micro-frontend.md#FB-26-CP-P-025)

### 质量保障（1 道）

- [FB-28-CP-P-001 如何选择前端测试框架和工具？](../by-domain/28-quality.md#FB-28-CP-P-001)

### 可观测性（1 道）

- [FB-30-CP-P-024 发生线上 P0 故障时，如何利用可观测性数据快速定位根因？](../by-domain/30-observability.md#FB-30-CP-P-024)

### 国际化（1 道）

- [FB-33-CP-P-001 多语言 A/B 测试如何设计？](../by-domain/33-internationalization.md#FB-33-CP-P-001)

### 可视化与图形（1 道）

- [FB-34-CP-P-017 为一款 BI 数据产品选择底层渲染技术，如何权衡 Canvas/SVG/WebGL/WebGPU？](../by-domain/34-visualization-graphics.md#FB-34-CP-P-017)

### 业务洞察（9 道）

- [FB-37-CP-P-001 结合一个你熟悉的业务，阐述如何用价值链分析找到前端技术的发力点。](../by-domain/37-business.md#FB-37-CP-P-001)
- [FB-37-CP-P-003 当业务要求“短期变现”与“长期用户体验”冲突时，前端架构师如何决策？](../by-domain/37-business.md#FB-37-CP-P-003)
- [FB-37-CP-P-006 在 B2B 与 B2C 业务中，前端架构的差异主要体现在哪些方面？](../by-domain/37-business.md#FB-37-CP-P-006)
- [FB-37-CP-P-007 如何用“技术驱动业务创新”？请举例说明前端技术如何创造新的商业模式或收入增长点。](../by-domain/37-business.md#FB-37-CP-P-007)
- [FB-37-CP-P-008 如何设计一套面向业务方的自助式 A/B 实验平台前端？](../by-domain/37-business.md#FB-37-CP-P-008)
- [FB-37-CP-P-009 如何评估并优化一个多边平台（Two-Sided Marketplace）的匹配效率？](../by-domain/37-business.md#FB-37-CP-P-009)
- [FB-37-CP-P-010 SaaS 产品的 PLG（产品驱动增长）模式下，前端应重点优化哪些体验？](../by-domain/37-business.md#FB-37-CP-P-010)
- [FB-37-CP-P-011 如何为一个跨境电商平台设计本地化的前端策略？](../by-domain/37-business.md#FB-37-CP-P-011)
- [FB-37-CP-P-012 如何向 CFO/CEO 汇报一次前端性能优化的业务价值？](../by-domain/37-business.md#FB-37-CP-P-012)

### 团队领导力（3 道）

- [FB-38-CP-P-002 团队中资深成员不愿接受新流程，作为 leader 你如何推动变革？](../by-domain/38-team.md#FB-38-CP-P-002)
- [FB-38-CP-P-005 远程团队跨时区协作，如何平衡异步沟通与同步会议？](../by-domain/38-team.md#FB-38-CP-P-005)
- [FB-38-CP-P-007 如何在业务高压下保持技术文化不滑坡？](../by-domain/38-team.md#FB-38-CP-P-007)

### 技术战略（6 道）

- [FB-39-CP-P-005 如何量化技术投入对业务的价值？](../by-domain/39-strategy.md#FB-39-CP-P-005)
- [FB-39-CP-P-006 当公司战略发生重大变化时，你如何快速调整前端技术战略？](../by-domain/39-strategy.md#FB-39-CP-P-006)
- [FB-39-CP-P-007 如何评估一次大型前端架构升级的必要性和时机？](../by-domain/39-strategy.md#FB-39-CP-P-007)
- [FB-39-CP-P-008 如何在技术战略中考虑 AI 对前端工作的影响？](../by-domain/39-strategy.md#FB-39-CP-P-008)
- [FB-39-CP-P-009 如何为前端团队制定有效的技术风险应对策略？](../by-domain/39-strategy.md#FB-39-CP-P-009)
- [FB-39-CP-P-010 技术战略规划中，如何处理“遗留系统”？](../by-domain/39-strategy.md#FB-39-CP-P-010)

### 项目管理（3 道）

- [FB-41-CP-P-001 如何在业务交付压力与技术重构之间取得平衡？](../by-domain/41-project-management.md#FB-41-CP-P-001)
- [FB-41-CP-P-004 项目复盘会议怎么开？如何确保复盘结论真正落地？](../by-domain/41-project-management.md#FB-41-CP-P-004)
- [FB-41-CP-P-008 从 0 到 1 启动一个中台组件库项目，你的立项与推进计划是什么？](../by-domain/41-project-management.md#FB-41-CP-P-008)

### 招聘与组织（6 道）

- [FB-42-CP-P-018 如何构建数据驱动的招聘仪表盘？](../by-domain/42-hiring.md#FB-42-CP-P-018)
- [FB-42-CP-P-022 校园招聘与社会招聘的策略差异是什么？](../by-domain/42-hiring.md#FB-42-CP-P-022)
- [FB-42-CP-P-023 如何减少面试中的偏见，提高招聘公平性？](../by-domain/42-hiring.md#FB-42-CP-P-023)
- [FB-42-CP-P-024 如何设计有效的校招前端人才培养和面试体系？](../by-domain/42-hiring.md#FB-42-CP-P-024)
- [FB-42-CP-P-025 如何在面试中识别候选人的“Owner 意识”？](../by-domain/42-hiring.md#FB-42-CP-P-025)
- [FB-42-CP-P-026 如何面试一位比你更资深的前端工程师？](../by-domain/42-hiring.md#FB-42-CP-P-026)

### 技术品牌（2 道）

- [FB-43-CP-P-003 一次技术公关危机（如线上故障被外部放大）中，技术品牌团队应如何响应？](../by-domain/43-tech-branding.md#FB-43-CP-P-003)
- [FB-43-CP-P-006 如何为前端框架/工具设计开发者体验（DX）以提升技术品牌？](../by-domain/43-tech-branding.md#FB-43-CP-P-006)

### 技术治理（1 道）

- [FB-44-CP-P-001 技术规范如何从制定到失效进行全生命周期管理？](../by-domain/44-tech-governance.md#FB-44-CP-P-001)

### Flutter（1 道）

- [FB-47-CP-P-002 Flutter 状态管理方案众多，Provider、Riverpod、BLoC、GetX 各适合什么场景？如何选型？](../by-domain/47-flutter.md#FB-47-CP-P-002)

### Electron（1 道）

- [FB-48-CP-P-006 如何设计 Electron 的崩溃报告与错误监控方案？](../by-domain/48-electron.md#FB-48-CP-P-006)

### WebAssembly（5 道）

- [FB-49-CP-P-007 WASI 是什么？它和 WebAssembly 有什么关系？](../by-domain/49-webassembly.md#FB-49-CP-P-007)
- [FB-49-CP-P-008 WebAssembly 如何实现多线程？](../by-domain/49-webassembly.md#FB-49-CP-P-008)
- [FB-49-CP-P-009 WebAssembly 如何实现异常处理？](../by-domain/49-webassembly.md#FB-49-CP-P-009)
- [FB-49-CP-P-010 WebAssembly 的 SIMD 是什么？有什么应用？](../by-domain/49-webassembly.md#FB-49-CP-P-010)
- [FB-49-CP-P-011 WebAssembly 与 WASI 有什么关系？](../by-domain/49-webassembly.md#FB-49-CP-P-011)

### 音视频前端（8 道）

- [FB-51-CP-P-024 MSE（Media Source Extensions）在流媒体播放器中的作用是什么？](../by-domain/51-multimedia.md#FB-51-CP-P-024)
- [FB-51-CP-P-025 如何实现音频可视化效果？](../by-domain/51-multimedia.md#FB-51-CP-P-025)
- [FB-51-CP-P-026 如何实现浏览器端录音并导出音频文件？](../by-domain/51-multimedia.md#FB-51-CP-P-026)
- [FB-51-CP-P-027 如何实现视频转码或格式转换？](../by-domain/51-multimedia.md#FB-51-CP-P-027)
- [FB-51-CP-P-028 如何实现视频直播的低延迟播放？](../by-domain/51-multimedia.md#FB-51-CP-P-028)
- [FB-51-CP-P-029 浏览器端如何实现视频剪辑功能？](../by-domain/51-multimedia.md#FB-51-CP-P-029)
- [FB-51-CP-P-030 如何实现 360 度全景视频播放？](../by-domain/51-multimedia.md#FB-51-CP-P-030)
- [FB-51-CP-P-031 多媒体前端开发中如何处理不同浏览器的格式兼容性？](../by-domain/51-multimedia.md#FB-51-CP-P-031)

### 低代码 / 搭建（6 道）

- [FB-52-CP-P-008 低代码开发和传统 ProCode 开发的边界在哪里？](../by-domain/52-low-code.md#FB-52-CP-P-008)
- [FB-52-CP-P-009 低代码平台如何支持逻辑编排？](../by-domain/52-low-code.md#FB-52-CP-P-009)
- [FB-52-CP-P-010 低代码平台如何保证生成应用的性能？](../by-domain/52-low-code.md#FB-52-CP-P-010)
- [FB-52-CP-P-011 低代码平台如何版本管理和回滚？](../by-domain/52-low-code.md#FB-52-CP-P-011)
- [FB-52-CP-P-012 低代码平台如何与现有业务系统集成？](../by-domain/52-low-code.md#FB-52-CP-P-012)
- [FB-52-CP-P-013 低代码平台中的表达式引擎如何设计？](../by-domain/52-low-code.md#FB-52-CP-P-013)

### 简历与面试技巧（3 道）

- [FB-55-CP-P-017 如何在简历和面试中呈现复杂项目的全局贡献？](../by-domain/55-resume-interview.md#FB-55-CP-P-017)
- [FB-55-CP-P-018 面试中如何展示技术深度而不陷入炫技？](../by-domain/55-resume-interview.md#FB-55-CP-P-018)
- [FB-55-CP-P-020 如何向面试官解释职业空窗期或频繁跳槽？](../by-domain/55-resume-interview.md#FB-55-CP-P-020)

### 行业特化（2 道）

- [FB-56-CP-P-002 如何拆解一个行业标杆产品的技术架构？](../by-domain/56-industry.md#FB-56-CP-P-002)
- [FB-56-CP-P-007 行业技术生态竞争分析方法](../by-domain/56-industry.md#FB-56-CP-P-007)

## 架构题（158 道）{#architect}

### JavaScript（1 道）

- [FB-01-CP-R-001 从架构师角度，如何为大型前端团队制定 JavaScript 代码规范？](../by-domain/01-javascript.md#FB-01-CP-R-001)

### TypeScript（1 道）

- [FB-02-CP-R-001 如何在类型安全与开发效率（DX）之间取得平衡？](../by-domain/02-typescript.md#FB-02-CP-R-001)

### 计算机网络（1 道）

- [FB-04-CP-R-001 从架构师视角，如何构建零信任前端安全架构？](../by-domain/04-network.md#FB-04-CP-R-001)

### HTML / CSS（1 道）

- [FB-06-CP-R-001 原子化 CSS 与语义化类名如何权衡与选型？](../by-domain/06-html-css.md#FB-06-CP-R-001)

### 可访问性（3 道）

- [FB-07-CP-R-001 如何将无障碍测试集成到前端工程化与 CI/CD 中？](../by-domain/07-a11y.md#FB-07-CP-R-001)
- [FB-07-CP-R-002 如果线上出现无障碍合规诉讼或用户投诉，你会如何处理与修复？](../by-domain/07-a11y.md#FB-07-CP-R-002)
- [FB-07-CP-R-004 如何度量前端产品的可访问性成熟度？](../by-domain/07-a11y.md#FB-07-CP-R-004)

### 数据结构与算法（3 道）

- [FB-08-CP-R-001 如何为大型前端应用设计一套数据结构来管理状态？](../by-domain/08-algorithms.md#FB-08-CP-R-001)
- [FB-08-CP-R-002 如何在前端实现一个高效的搜索/过滤系统？](../by-domain/08-algorithms.md#FB-08-CP-R-002)
- [FB-08-CP-R-003 前端算法选型的权衡：时间、空间、可维护性。](../by-domain/08-algorithms.md#FB-08-CP-R-003)

### 设计模式（3 道）

- [FB-09-CP-R-001 React 和 Vue 中体现了哪些设计模式？](../by-domain/09-design-patterns.md#FB-09-CP-R-001)
- [FB-09-CP-R-002 如何根据业务场景选择合适的设计模式？](../by-domain/09-design-patterns.md#FB-09-CP-R-002)
- [FB-09-CP-R-003 微前端架构中常用哪些设计模式？](../by-domain/09-design-patterns.md#FB-09-CP-R-003)

### 构建工具（4 道）

- [FB-10-CP-R-001 如何评估和迁移前端构建工具？](../by-domain/10-build-tools.md#FB-10-CP-R-001)
- [FB-10-CP-R-002 前端构建工具选型时需要做哪些 POC 和迁移风险评估？](../by-domain/10-build-tools.md#FB-10-CP-R-002)
- [FB-10-CP-R-011 如何建立前端构建工具选型的决策框架与 ROI 评估？](../by-domain/10-build-tools.md#FB-10-CP-R-011)
- [FB-10-CP-R-012 如何评估是否值得将 Webpack 迁移到 Rspack？](../by-domain/10-build-tools.md#FB-10-CP-R-012)

### Monorepo（8 道）

- [FB-11-CP-R-001 比较各家 Monorepo 工具（Turborepo / Nx / Rush / Lerna / Bazel）的适用场景。](../by-domain/11-monorepo.md#FB-11-CP-R-001)
- [FB-11-CP-R-002 Monorepo 的优劣及何时不应该使用 Monorepo？](../by-domain/11-monorepo.md#FB-11-CP-R-002)
- [FB-11-CP-R-003 讨论 Monorepo 中"一个仓库"与"多个仓库"的决策框架。](../by-domain/11-monorepo.md#FB-11-CP-R-003)
- [FB-11-CP-R-004 如何向管理层论证 Monorepo 的 ROI？](../by-domain/11-monorepo.md#FB-11-CP-R-004)
- [FB-11-CP-R-013 Monorepo 与平台工程（Platform Engineering）有什么关系？](../by-domain/11-monorepo.md#FB-11-CP-R-013)
- [FB-11-CP-R-015 如何评估 Monorepo 是否应该拆分为多个仓库？](../by-domain/11-monorepo.md#FB-11-CP-R-015)
- [FB-11-CP-R-018 Monorepo 中如何平衡技术民主与技术治理？](../by-domain/11-monorepo.md#FB-11-CP-R-018)
- [FB-11-CP-R-019 大型 Monorepo 中的权限和代码所有权如何设计？](../by-domain/11-monorepo.md#FB-11-CP-R-019)

### CI/CD（7 道）

- [FB-12-CP-R-004 如何在持续交付中平衡发布速度与稳定性？](../by-domain/12-ci-cd.md#FB-12-CP-R-004)
- [FB-12-CP-R-006 如何度量并提升 CI/CD 成熟度？](../by-domain/12-ci-cd.md#FB-12-CP-R-006)
- [FB-12-CP-R-015 如何看待 AI 在 CI/CD 中的应用？设计智能化流水线需要考虑什么？](../by-domain/12-ci-cd.md#FB-12-CP-R-015)
- [FB-12-CP-R-017 如何在组织中推动 CI/CD 文化转型？](../by-domain/12-ci-cd.md#FB-12-CP-R-017)
- [FB-12-CP-R-020 如何评估和选择 CI/CD 工具链？](../by-domain/12-ci-cd.md#FB-12-CP-R-020)
- [FB-12-CP-R-023 如何在 CI/CD 中落地 FinOps 成本优化？](../by-domain/12-ci-cd.md#FB-12-CP-R-023)
- [FB-12-CP-R-024 如何实现 CI/CD 中的安全左移？](../by-domain/12-ci-cd.md#FB-12-CP-R-024)

### 代码质量与测试（6 道）

- [FB-13-CP-R-001 如何在团队中推动质量左移（Shift-Left）文化？](../by-domain/13-code-quality.md#FB-13-CP-R-001)
- [FB-13-CP-R-002 作为架构师，如何在业务压力下守住质量底线？](../by-domain/13-code-quality.md#FB-13-CP-R-002)
- [FB-13-CP-R-003 如何在团队中推动“测试优先”的工程文化？](../by-domain/13-code-quality.md#FB-13-CP-R-003)
- [FB-13-CP-R-004 历史项目测试覆盖率极低，如何制定分阶段治理方案？](../by-domain/13-code-quality.md#FB-13-CP-R-004)
- [FB-13-CP-R-005 如何向非技术决策者证明质量投入的价值？](../by-domain/13-code-quality.md#FB-13-CP-R-005)
- [FB-13-CP-R-006 如何在大型组织中推行代码质量文化？](../by-domain/13-code-quality.md#FB-13-CP-R-006)

### 设计体系与组件库（1 道）

- [FB-14-CP-R-001 展望未来 3-5 年，设计系统与组件库会如何演进？](../by-domain/14-design-system.md#FB-14-CP-R-001)

### AI 工程化（6 道）

- [FB-18-CP-R-027 如何设计多模型路由与 Fallback 策略？](../by-domain/18-ai-engineering.md#FB-18-CP-R-027)
- [FB-18-CP-R-030 AI 工程化的技术选型与落地路线如何规划？](../by-domain/18-ai-engineering.md#FB-18-CP-R-030)
- [FB-18-CP-R-031 如何规划企业级 AI 知识平台的演进路线？](../by-domain/18-ai-engineering.md#FB-18-CP-R-031)
- [FB-18-CP-R-032 如何设计 AI 应用的定价与商业化策略？](../by-domain/18-ai-engineering.md#FB-18-CP-R-032)
- [FB-18-CP-R-033 AI 应用的商业化策略](../by-domain/18-ai-engineering.md#FB-18-CP-R-033)
- [FB-18-CP-R-065 规划传统 Web 应用向 AI 原生应用演进](../by-domain/18-ai-engineering.md#FB-18-CP-R-065)

### Git 工作流（3 道）

- [FB-20-CP-R-031 Git 工作流如何与合规审计要求结合？](../by-domain/20-git-workflow.md#FB-20-CP-R-031)
- [FB-20-CP-R-064 公司并购后，如何整合多代码平台的 Git 工作流？](../by-domain/20-git-workflow.md#FB-20-CP-R-064)
- [FB-20-CP-R-065 AI 辅助代码生成场景下如何治理 Git 提交和审查？](../by-domain/20-git-workflow.md#FB-20-CP-R-065)

### 开发者体验（8 道）

- [FB-21-CP-R-026 如何在保证质量的前提下将 CI 反馈时间从 30 分钟降到 5 分钟？给出分层优化方案。](../by-domain/21-dx.md#FB-21-CP-R-026)
- [FB-21-CP-R-028 如何从 DX 角度度量并改进自动化测试的投资回报率（ROI）？](../by-domain/21-dx.md#FB-21-CP-R-028)
- [FB-21-CP-R-058 如何从 0 到 1 搭建前端平台工程（Platform Engineering）团队？](../by-domain/21-dx.md#FB-21-CP-R-058)
- [FB-21-CP-R-060 大型企业前端工具链标准化应如何推进？](../by-domain/21-dx.md#FB-21-CP-R-060)
- [FB-21-CP-R-064 前端工程化体系应如何持续演进？](../by-domain/21-dx.md#FB-21-CP-R-064)
- [FB-21-CP-R-086 如何制定前端技术栈的长期演进和退役策略？](../by-domain/21-dx.md#FB-21-CP-R-086)
- [FB-21-CP-R-090 如何在企业并购或技术整合中保障开发者体验不降级？](../by-domain/21-dx.md#FB-21-CP-R-090)
- [FB-21-CP-R-091 引入 Turborepo 改造 Monorepo 时，如何设计迁移路径、治理策略和度量体系](../by-domain/21-dx.md#FB-21-CP-R-091)

### 部署与 SRE（4 道）

- [FB-22-CP-R-028 SRE 文化如何在前端团队落地？](../by-domain/22-deployment-sre.md#FB-22-CP-R-028)
- [FB-22-CP-R-030 从研发效率到稳定性，前端工程化体系如何建设？](../by-domain/22-deployment-sre.md#FB-22-CP-R-030)
- [FB-22-CP-R-031 结合质量门禁与金丝雀发布，谈谈如何构建前端自动化发布风险控制体系。](../by-domain/22-deployment-sre.md#FB-22-CP-R-031)
- [FB-22-CP-R-032 前端自动化发布风险控制](../by-domain/22-deployment-sre.md#FB-22-CP-R-032)

### 包管理与供应链安全（3 道）

- [FB-23-CP-R-028 大前端团队如何进行包管理标准化与工具链建设？](../by-domain/23-package-supply-chain.md#FB-23-CP-R-028)
- [FB-23-CP-R-029 结合 node_modules 结构与包管理器选型，谈谈实践经验](../by-domain/23-package-supply-chain.md#FB-23-CP-R-029)
- [FB-23-CP-R-030 包管理器选型实践经验](../by-domain/23-package-supply-chain.md#FB-23-CP-R-030)

### 前端运维与监控（2 道）

- [FB-24-CP-R-002 如何在前端开展混沌工程？](../by-domain/24-frontend-operations.md#FB-24-CP-R-002)
- [FB-24-CP-R-007 大规模前端团队如何建立故障治理机制？](../by-domain/24-frontend-operations.md#FB-24-CP-R-007)

### 系统架构设计（9 道）

- [FB-25-CP-R-002 如何在大型组织中平衡前端技术栈的统一与团队的差异化需求？](../by-domain/25-system-architecture.md#FB-25-CP-R-002)
- [FB-25-CP-R-006 在复杂系统架构设计中，如何做权衡与取舍？](../by-domain/25-system-architecture.md#FB-25-CP-R-006)
- [FB-25-CP-R-012 如何在业务快速迭代中保持架构质量？](../by-domain/25-system-architecture.md#FB-25-CP-R-012)
- [FB-25-CP-R-013 如何评估与引入新兴技术（如 AI 编码、WebAssembly）到生产？](../by-domain/25-system-architecture.md#FB-25-CP-R-013)
- [FB-25-CP-R-014 什么时候应该选择 Server-Driven UI？它和低代码平台有什么区别？](../by-domain/25-system-architecture.md#FB-25-CP-R-014)
- [FB-25-CP-R-015 微内核架构和微前端有什么区别？](../by-domain/25-system-architecture.md#FB-25-CP-R-015)
- [FB-25-CP-R-016 面对一个复杂业务系统，你会如何选择前端架构模式？](../by-domain/25-system-architecture.md#FB-25-CP-R-016)
- [FB-25-CP-R-017 如何在组织中推进前端架构升级](../by-domain/25-system-architecture.md#FB-25-CP-R-017)
- [FB-25-CP-R-018 前端架构如何应对业务高速变化和不确定性](../by-domain/25-system-architecture.md#FB-25-CP-R-018)

### 微前端（2 道）

- [FB-26-CP-R-026 面对不同业务场景，如何为团队选型 qiankun / Module Federation / Web Components / iframe？](../by-domain/26-micro-frontend.md#FB-26-CP-R-026)
- [FB-26-CP-R-027 微前端拆分粒度如何把握](../by-domain/26-micro-frontend.md#FB-26-CP-R-027)

### 性能工程（2 道）

- [FB-27-CP-R-004 假设你负责一个大型电商首页的性能优化，请给出整体优化策略。](../by-domain/27-performance.md#FB-27-CP-R-004)
- [FB-27-CP-R-007 SPA、MPA、Islands 架构在性能上各有什么优劣？如何选择？](../by-domain/27-performance.md#FB-27-CP-R-007)

### 质量保障（2 道）

- [FB-28-CP-R-027 如何评估自动化测试的 ROI？有哪些常见反模式？](../by-domain/28-quality.md#FB-28-CP-R-027)
- [FB-28-CP-R-029 如何建立全链路质量度量体系？DORA 指标如何应用？](../by-domain/28-quality.md#FB-28-CP-R-029)

### 数据与状态管理（1 道）

- [FB-29-CP-R-029 如何评估和选择状态管理库？请给出决策矩阵](../by-domain/29-data-state.md#FB-29-CP-R-029)

### 可观测性（2 道）

- [FB-30-CP-R-027 如何评估并控制可观测性数据的生命周期与成本？](../by-domain/30-observability.md#FB-30-CP-R-027)
- [FB-30-CP-R-030 请给出从“指标异常”到“根因定位”的完整可观测性工作流](../by-domain/30-observability.md#FB-30-CP-R-030)

### 安全架构（3 道）

- [FB-31-CP-R-002 如何构建组织级前端安全能力平台？](../by-domain/31-security-architecture.md#FB-31-CP-R-002)
- [FB-31-CP-R-003 安全事件应急响应流程应该如何设计？](../by-domain/31-security-architecture.md#FB-31-CP-R-003)
- [FB-31-CP-R-004 安全架构评审清单与 ADR 应该怎么写？](../by-domain/31-security-architecture.md#FB-31-CP-R-004)

### 实时与协同（2 道）

- [FB-32-CP-R-001 多端实时状态一致性如何保证？](../by-domain/32-real-time.md#FB-32-CP-R-001)
- [FB-32-CP-R-002 实时系统的架构演进路径](../by-domain/32-real-time.md#FB-32-CP-R-002)

### 国际化（3 道）

- [FB-33-CP-R-001 国际化度量与监控应该关注哪些指标？](../by-domain/33-internationalization.md#FB-33-CP-R-001)
- [FB-33-CP-R-002 跨团队国际化治理如何推进？](../by-domain/33-internationalization.md#FB-33-CP-R-002)
- [FB-33-CP-R-003 合规与本地化法律要求如何影响前端架构？](../by-domain/33-internationalization.md#FB-33-CP-R-003)

### 可视化与图形（3 道）

- [FB-34-CP-R-027 在大型可视化项目中，如何制定可测试、可维护、可协同的工程规范？](../by-domain/34-visualization-graphics.md#FB-34-CP-R-027)
- [FB-34-CP-R-030 从 0 到 1 落地一个数据可视化产品，如何在业务价值、性能、团队成本、可维护性之间做权衡？](../by-domain/34-visualization-graphics.md#FB-34-CP-R-030)
- [FB-34-CP-R-031 可视化系统的性能与体验平衡](../by-domain/34-visualization-graphics.md#FB-34-CP-R-031)

### Serverless / Edge（3 道）

- [FB-35-CP-R-001 组织级 Serverless 治理如何推进？](../by-domain/35-serverless-edge.md#FB-35-CP-R-001)
- [FB-35-CP-R-002 Serverless 成本控制策略有哪些？](../by-domain/35-serverless-edge.md#FB-35-CP-R-002)
- [FB-35-CP-R-003 全球化边缘渲染平台如何设计？](../by-domain/35-serverless-edge.md#FB-35-CP-R-003)

### 前端数据工程（2 道）

- [FB-36-CP-R-001 跨团队数据治理如何推进？](../by-domain/36-data-engineering.md#FB-36-CP-R-001)
- [FB-36-CP-R-002 如何评估前端数据工程的 ROI？](../by-domain/36-data-engineering.md#FB-36-CP-R-002)

### 业务洞察（3 道）

- [FB-37-CP-R-003 作为前端架构师，你如何推动“业务需求优先级治理”落地？](../by-domain/37-business.md#FB-37-CP-R-003)
- [FB-37-CP-R-005 如何建立技术与业务的双向反馈机制，实现技术投入与业务结果的可量化对齐？](../by-domain/37-business.md#FB-37-CP-R-005)
- [FB-37-CP-R-007 请你从业务视角规划一个前端团队未来一年的技术路线图，并说明如何与业务战略对齐。](../by-domain/37-business.md#FB-37-CP-R-007)

### 团队领导力（3 道）

- [FB-38-CP-R-002 设计一套组织效能度量体系，用于评估前端团队的健康度与产出](../by-domain/38-team.md#FB-38-CP-R-002)
- [FB-38-CP-R-004 高管要求三个月内人效翻倍，作为前端负责人你如何回应与规划？](../by-domain/38-team.md#FB-38-CP-R-004)
- [FB-38-CP-R-006 技术骨干晋升管理岗后表现不佳，如何建立管理与专业双通道？](../by-domain/38-team.md#FB-38-CP-R-006)

### 技术战略（5 道）

- [FB-39-CP-R-002 作为前端架构负责人，你如何在降本增效的大背景下制定技术战略？](../by-domain/39-strategy.md#FB-39-CP-R-002)
- [FB-39-CP-R-004 如何制定云原生前端架构演进战略？](../by-domain/39-strategy.md#FB-39-CP-R-004)
- [FB-39-CP-R-006 如何通过技术战略形成可持续的竞争壁垒？](../by-domain/39-strategy.md#FB-39-CP-R-006)
- [FB-39-CP-R-007 请设计一个跨国/多 BU 前端组织的技术治理与协同战略。](../by-domain/39-strategy.md#FB-39-CP-R-007)
- [FB-39-CP-R-008 作为前端技术负责人，你如何决定未来 3 年技术栈演进方向？](../by-domain/39-strategy.md#FB-39-CP-R-008)

### 沟通表达（5 道）

- [FB-40-CP-R-001 如何制定组织级的技术沟通标准？](../by-domain/40-communication.md#FB-40-CP-R-001)
- [FB-40-CP-R-003 如何在大型组织里建立技术影响力网络？](../by-domain/40-communication.md#FB-40-CP-R-003)
- [FB-40-CP-R-005 如何评估并提升整个工程组织的沟通效能？](../by-domain/40-communication.md#FB-40-CP-R-005)
- [FB-40-CP-R-006 技术宣讲/布道体系如何支撑组织的技术战略落地？](../by-domain/40-communication.md#FB-40-CP-R-006)
- [FB-40-CP-R-007 面对媒体或外部演讲，你如何代表团队/公司传递技术品牌？](../by-domain/40-communication.md#FB-40-CP-R-007)

### 项目管理（3 道）

- [FB-41-CP-R-002 作为前端架构师，你如何推动组织级的敏捷转型？](../by-domain/41-project-management.md#FB-41-CP-R-002)
- [FB-41-CP-R-004 多项目共用同一前端团队时，如何设计资源池与调度机制？](../by-domain/41-project-management.md#FB-41-CP-R-004)
- [FB-41-CP-R-006 如何从项目治理角度防止“前端技术债雪球”越滚越大？](../by-domain/41-project-management.md#FB-41-CP-R-006)

### 招聘与组织（4 道）

- [FB-42-CP-R-026 如何从组织战略出发制定年度招聘规划？](../by-domain/42-hiring.md#FB-42-CP-R-026)
- [FB-42-CP-R-028 如何设计招聘质量的事后评估与反馈闭环？](../by-domain/42-hiring.md#FB-42-CP-R-028)
- [FB-42-CP-R-030 技术 leader 如何从事务型招聘转向人才运营？](../by-domain/42-hiring.md#FB-42-CP-R-030)
- [FB-42-CP-R-032 如何在招聘中落地 DEI（多元化、公平与包容）战略？](../by-domain/42-hiring.md#FB-42-CP-R-032)

### 技术品牌（4 道）

- [FB-43-CP-R-002 从战略层面看，技术品牌如何与业务增长、人才招聘、开源生态形成飞轮？](../by-domain/43-tech-branding.md#FB-43-CP-R-002)
- [FB-43-CP-R-004 全球化背景下，如何运营跨国技术品牌（multi-region tech branding）？](../by-domain/43-tech-branding.md#FB-43-CP-R-004)
- [FB-43-CP-R-006 面对竞对在技术品牌上的强势投入，如何制定差异化技术品牌策略？](../by-domain/43-tech-branding.md#FB-43-CP-R-006)
- [FB-43-CP-R-007 技术品牌建设的长期投入与短期业务压力冲突时，架构师/CTO 如何做出决策？](../by-domain/43-tech-branding.md#FB-43-CP-R-007)

### 技术治理（3 道）

- [FB-44-CP-R-001 如何从 0 到 1 建立技术债治理长效机制？](../by-domain/44-tech-governance.md#FB-44-CP-R-001)
- [FB-44-CP-R-002 如何在大型前端组织推行架构治理？](../by-domain/44-tech-governance.md#FB-44-CP-R-002)
- [FB-44-CP-R-003 技术治理如何与公司战略、业务目标对齐？](../by-domain/44-tech-governance.md#FB-44-CP-R-003)

### 鸿蒙 ArkTS / HarmonyOS（2 道）

- [FB-46-CP-R-029 如何看待鸿蒙生态的发展？作为前端架构师应如何布局？](../by-domain/46-harmonyos.md#FB-46-CP-R-029)
- [FB-46-CP-R-030 设计一个鸿蒙多端协同的阅读应用架构。](../by-domain/46-harmonyos.md#FB-46-CP-R-030)

### Electron（1 道）

- [FB-48-CP-R-004 electron-builder 与 electron-forge 如何选型？](../by-domain/48-electron.md#FB-48-CP-R-004)

### WebAssembly（1 道）

- [FB-49-CP-R-007 WebAssembly 在前端架构中的取舍：什么时候该用，什么时候不该用？](../by-domain/49-webassembly.md#FB-49-CP-R-007)

### WebGPU / 图形学（6 道）

- [FB-50-CP-R-026 在新建一个 3D 项目时，如何选择 WebGPU、WebGL、Three.js、Babylon.js 或自研引擎？](../by-domain/50-webgpu-graphics.md#FB-50-CP-R-026)
- [FB-50-CP-R-029 你怎么看 WebGPU 未来的发展趋势和主要挑战？](../by-domain/50-webgpu-graphics.md#FB-50-CP-R-029)
- [FB-50-CP-R-030 WebGPU 与 Three.js、Babylon.js 等引擎的关系是什么？](../by-domain/50-webgpu-graphics.md#FB-50-CP-R-030)
- [FB-50-CP-R-031 设计一个基于 WebGPU 的浏览器端粒子系统。](../by-domain/50-webgpu-graphics.md#FB-50-CP-R-031)
- [FB-50-CP-R-032 WebGPU 在 AI/机器学习推理中的应用有哪些？](../by-domain/50-webgpu-graphics.md#FB-50-CP-R-032)
- [FB-50-CP-R-033 WebGPU 的安全性设计有哪些特点？](../by-domain/50-webgpu-graphics.md#FB-50-CP-R-033)

### 音视频前端（1 道）

- [FB-51-CP-R-031 多媒体前端技术未来 3-5 年的演进趋势是什么？](../by-domain/51-multimedia.md#FB-51-CP-R-031)

### 低代码 / 搭建（1 道）

- [FB-52-CP-R-006 企业应该自研低代码平台还是采购商业化产品？](../by-domain/52-low-code.md#FB-52-CP-R-006)

### 计算机基础（7 道）

- [FB-53-CP-R-001 技术选型中如何权衡算法与数据结构？](../by-domain/53-computer-science.md#FB-53-CP-R-001)
- [FB-53-CP-R-002 如何评估一个系统的可扩展性？](../by-domain/53-computer-science.md#FB-53-CP-R-002)
- [FB-53-CP-R-003 前端如何实现 LRU Cache？](../by-domain/53-computer-science.md#FB-53-CP-R-003)
- [FB-53-CP-R-004 什么是虚拟 DOM？它的优缺点是什么？](../by-domain/53-computer-science.md#FB-53-CP-R-004)
- [FB-53-CP-R-005 前端如何实现大文件分片上传？](../by-domain/53-computer-science.md#FB-53-CP-R-005)
- [FB-53-CP-R-006 如何设计一个前端路由系统？](../by-domain/53-computer-science.md#FB-53-CP-R-006)
- [FB-53-CP-R-007 如何实现一个 Promise.all？](../by-domain/53-computer-science.md#FB-53-CP-R-007)

### 简历与面试技巧（7 道）

- [FB-55-CP-R-024 作为前端架构师，你如何在面试中展示自己的技术判断力？](../by-domain/55-resume-interview.md#FB-55-CP-R-024)
- [FB-55-CP-R-025 如何在面试中讲述一次失败的架构决策？](../by-domain/55-resume-interview.md#FB-55-CP-R-025)
- [FB-55-CP-R-026 面试中如何讲述自己对团队或组织的长期价值？](../by-domain/55-resume-interview.md#FB-55-CP-R-026)
- [FB-55-CP-R-027 人脉与内推在面试求职中如何发挥作用？](../by-domain/55-resume-interview.md#FB-55-CP-R-027)
- [FB-55-CP-R-028 如何判断一个 Offer 是否值得接？](../by-domain/55-resume-interview.md#FB-55-CP-R-028)
- [FB-55-CP-R-029 薪资谈判中，如何处理“给不了你期望”的情况？](../by-domain/55-resume-interview.md#FB-55-CP-R-029)
- [FB-55-CP-R-030 架构师面试中，如何展示自己的领导力？](../by-domain/55-resume-interview.md#FB-55-CP-R-030)

### 行业特化（3 道）

- [FB-56-CP-R-002 如何带领前端团队进入新行业？](../by-domain/56-industry.md#FB-56-CP-R-002)
- [FB-56-CP-R-004 前沿技术（AI/Web3/云原生）行业落地判断框架](../by-domain/56-industry.md#FB-56-CP-R-004)
- [FB-56-CP-R-007 行业下行周期的技术战略调整](../by-domain/56-industry.md#FB-56-CP-R-007)
