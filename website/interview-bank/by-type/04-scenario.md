# 按题型：场景设计题

> **筛选逻辑**：仅收录题型代码为 **SC（场景设计题）** 的题目。
> 共收录 **549** 道题（基础 32 / 进阶 253 / 深入 179 / 架构 85），按难度分节、节内按面试知识域分组。
> 本文件由 `scripts/build-ib-views.js` 从 by-domain/ 主库自动生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 基础题（32 道）{#basic}

### JavaScript（9 道）

- [FB-01-SC-B-001 商品列表点击任意按钮都提示最后一个商品，如何定位和修复？](../by-domain/01-javascript.md#FB-01-SC-B-001)
- [FB-01-SC-B-002 类实例方法作为回调传入后 `this` 报 undefined，如何系统性修复？](../by-domain/01-javascript.md#FB-01-SC-B-002)
- [FB-01-SC-B-003 配置对象被下游函数悄悄修改引发串数据，如何防御？](../by-domain/01-javascript.md#FB-01-SC-B-003)
- [FB-01-SC-B-004 引入第三方脚本后 `for...in` 遍历数组莫名多出一项，如何排查和根治？](../by-domain/01-javascript.md#FB-01-SC-B-004)
- [FB-01-SC-B-005 页面初始化需要调用三个接口：先登录拿 token，再用 token 查用户信息，最后按用户 ID 拉订单列表。你会怎么组织这段异步代码？](../by-domain/01-javascript.md#FB-01-SC-B-005)
- [FB-01-SC-B-006 上传文件后后端异步转码，前端需要轮询任务状态直到完成。请设计这个轮询逻辑。](../by-domain/01-javascript.md#FB-01-SC-B-006)
- [FB-01-SC-B-007 如何给任意一个接口请求加上 5 秒超时控制？](../by-domain/01-javascript.md#FB-01-SC-B-007)
- [FB-01-SC-B-008 多语言电商页面：如何用 Intl API 统一处理价格、日期、数字的本地化展示？](../by-domain/01-javascript.md#FB-01-SC-B-008)
- [FB-01-SC-B-009 如何用正则对日志中的手机号/身份证做脱敏？给出方案与注意事项。](../by-domain/01-javascript.md#FB-01-SC-B-009)

### 计算机网络（1 道）

- [FB-04-SC-B-001 TCP 和 UDP 有什么区别？各适用于什么场景？](../by-domain/04-network.md#FB-04-SC-B-001)

### HTML / CSS（4 道）

- [FB-06-SC-B-001 设计一个可访问的登录表单，说明 HTML 结构与校验反馈方案。](../by-domain/06-html-css.md#FB-06-SC-B-001)
- [FB-06-SC-B-002 活动落地页要被搜索引擎收录并能生成社交分享卡片，head 里应该配置什么？](../by-domain/06-html-css.md#FB-06-SC-B-002)
- [FB-06-SC-B-003 设计一个响应式卡片列表：一行 1~4 列自适应，无需媒体查询。](../by-domain/06-html-css.md#FB-06-SC-B-003)
- [FB-06-SC-B-004 实现一个列表项交错入场（stagger）动画。](../by-domain/06-html-css.md#FB-06-SC-B-004)

### 设计模式（2 道）

- [FB-09-SC-B-001 用建造者模式设计一个链式调用的 HTTP 请求构造器。](../by-domain/09-design-patterns.md#FB-09-SC-B-001)
- [FB-09-SC-B-002 项目里全局事件总线（EventBus）被滥用，如何治理？](../by-domain/09-design-patterns.md#FB-09-SC-B-002)

### Vue（1 道）

- [FB-16-SC-B-001 如何封装一个可复用的 Vue Button 组件？](../by-domain/16-vue.md#FB-16-SC-B-001)

### AI 工程化（2 道）

- [FB-18-SC-B-036 如何为技术文档站点设计 AI 问答助手？](../by-domain/18-ai-engineering.md#FB-18-SC-B-036)
- [FB-18-SC-B-037 生产环境中，前端为什么不建议直接调用大模型 API？](../by-domain/18-ai-engineering.md#FB-18-SC-B-037)

### Node.js / BFF（1 道）

- [FB-19-SC-B-001 生产环境为什么不建议前端直接调用后端通用服务？](../by-domain/19-node-bff.md#FB-19-SC-B-001)

### Git 工作流（1 道）

- [FB-20-SC-B-001 解释 git merge 和 git rebase 的区别及适用场景。](../by-domain/20-git-workflow.md#FB-20-SC-B-001)

### 开发者体验（1 道）

- [FB-21-SC-B-001 如何为前端构建流水线设计可观测性方案以持续优化构建性能](../by-domain/21-dx.md#FB-21-SC-B-001)

### 部署与 SRE（1 道）

- [FB-22-SC-B-001 电商大促期间前端静态资源带宽突增，如何设计 CDN 带宽应急方案？](../by-domain/22-deployment-sre.md#FB-22-SC-B-001)

### 包管理与供应链安全（1 道）

- [FB-23-SC-B-001 如何为 pnpm 项目启用 npm provenance 并保证 lockfile 与构建来源可审计？](../by-domain/23-package-supply-chain.md#FB-23-SC-B-001)

### 实时与协同（1 道）

- [FB-32-SC-B-001 WebSocket 和 SSE 有什么区别？分别适用什么场景？](../by-domain/32-real-time.md#FB-32-SC-B-001)

### Serverless / Edge（1 道）

- [FB-35-SC-B-001 Edge 计算适合哪些前端场景？](../by-domain/35-serverless-edge.md#FB-35-SC-B-001)

### 团队领导力（4 道）

- [FB-38-SC-B-006 两位 senior 因技术方案争执不下，作为 TL 你怎么介入？](../by-domain/38-team.md#FB-38-SC-B-006)
- [FB-38-SC-B-007 你如何为前端团队设计合理的绩效考核体系？](../by-domain/38-team.md#FB-38-SC-B-007)
- [FB-38-SC-B-008 如何在团队中建立有效的 1:1 机制？](../by-domain/38-team.md#FB-38-SC-B-008)
- [FB-38-SC-B-009 作为 Tech Lead，你如何平衡编码与管理工作？](../by-domain/38-team.md#FB-38-SC-B-009)

### 招聘与组织（1 道）

- [FB-42-SC-B-007 面试官在面试中常犯的偏见有哪些？如何避免？](../by-domain/42-hiring.md#FB-42-SC-B-007)

### 低代码 / 搭建（1 道）

- [FB-52-SC-B-008 如何设计一个低代码表单设计器？](../by-domain/52-low-code.md#FB-52-SC-B-008)

## 进阶题（253 道）{#advanced}

### JavaScript（11 道）

- [FB-01-SC-A-001 设计一个带私有状态的购物车模块：闭包、`class #` 私有字段、WeakMap 三种方案如何取舍？](../by-domain/01-javascript.md#FB-01-SC-A-001)
- [FB-01-SC-A-002 前端需要对 10 万条数据做批量计算（如格式化、校验）后再渲染，直接 for 循环会卡死页面。如何利用事件循环解决这个问题？](../by-domain/01-javascript.md#FB-01-SC-A-002)
- [FB-01-SC-A-003 搜索联想框中用户快速输入，旧请求的响应比新请求晚返回，导致列表展示了过期结果。如何解决这个接口竞态问题？](../by-domain/01-javascript.md#FB-01-SC-A-003)
- [FB-01-SC-A-004 用 Proxy 设计一个表单状态追踪与校验库，如何拦截嵌套对象的变更？](../by-domain/01-javascript.md#FB-01-SC-A-004)
- [FB-01-SC-A-005 设计一个跨时区日程组件，Temporal 未普及时如何选型与降级？](../by-domain/01-javascript.md#FB-01-SC-A-005)
- [FB-01-SC-A-006 用户可自定义正则的搜索功能，如何防止 ReDoS 回溯爆炸？](../by-domain/01-javascript.md#FB-01-SC-A-006)
- [FB-01-SC-A-007 设计一个文件批量上传功能的错误处理与重试策略。](../by-domain/01-javascript.md#FB-01-SC-A-007)
- [FB-01-SC-A-008 设计一个"对象被回收后缓存自动失效"的缩略图缓存。](../by-domain/01-javascript.md#FB-01-SC-A-008)
- [FB-01-SC-A-009 如何采集"用户点击按钮到界面更新完成"的完整耗时并上报？](../by-domain/01-javascript.md#FB-01-SC-A-009)
- [FB-01-SC-A-010 用位掩码设计一个权限系统，并分析它的扩展性边界。](../by-domain/01-javascript.md#FB-01-SC-A-010)
- [FB-01-SC-A-011 主线程要把一个 200MB 的 ArrayBuffer 交给 Worker 处理，如何避免传输成为瓶颈？](../by-domain/01-javascript.md#FB-01-SC-A-011)

### TypeScript（1 道）

- [FB-02-SC-A-001 如何用 TypeScript 设计一个可辨识联合（Discriminated Union）处理业务状态？](../by-domain/02-typescript.md#FB-02-SC-A-001)

### 浏览器原理（2 道）

- [FB-03-SC-A-001 如何设计一个支持离线访问的 Web 应用缓存策略？](../by-domain/03-browser.md#FB-03-SC-A-001)
- [FB-03-SC-A-002 如何在前端实现图片懒加载？](../by-domain/03-browser.md#FB-03-SC-A-002)

### 计算机网络（1 道）

- [FB-04-SC-A-001 网络请求失败时，如何设计重试与降级策略？](../by-domain/04-network.md#FB-04-SC-A-001)

### Web 安全（1 道）

- [FB-05-SC-A-001 如何安全地实现一个富文本编辑器？](../by-domain/05-security.md#FB-05-SC-A-001)

### HTML / CSS（10 道）

- [FB-06-SC-A-001 设计一个响应式导航栏。](../by-domain/06-html-css.md#FB-06-SC-A-001)
- [FB-06-SC-A-002 解释一下容器查询（Container Query）及其使用场景。](../by-domain/06-html-css.md#FB-06-SC-A-002)
- [FB-06-SC-A-003 如何设计一个响应式图片组件？](../by-domain/06-html-css.md#FB-06-SC-A-003)
- [FB-06-SC-A-004 实现一个可拖拽排序列表的 HTML/CSS 思路](../by-domain/06-html-css.md#FB-06-SC-A-004)
- [FB-06-SC-A-005 设计一个自定义皮肤的视频播放器，需要哪些能力？](../by-domain/06-html-css.md#FB-06-SC-A-005)
- [FB-06-SC-A-006 设计一个多步骤注册表单，含分步校验与错误汇总。](../by-domain/06-html-css.md#FB-06-SC-A-006)
- [FB-06-SC-A-007 线上页面首屏白屏 3 秒，怀疑是 head 中资源阻塞，如何定位与优化？](../by-domain/06-html-css.md#FB-06-SC-A-007)
- [FB-06-SC-A-008 用 :has() 实现一个零 JS 的表单校验反馈样式方案。](../by-domain/06-html-css.md#FB-06-SC-A-008)
- [FB-06-SC-A-009 在 SPA 中实现"列表图 → 详情大图"的共享元素过渡。](../by-domain/06-html-css.md#FB-06-SC-A-009)
- [FB-06-SC-A-010 为组件库设计一个"卡片组件"：同一组件在侧边栏窄列与主区域宽列中自动切换布局，使用容器查询实现。](../by-domain/06-html-css.md#FB-06-SC-A-010)

### 可访问性（3 道）

- [FB-07-SC-A-001 设计一个带错误提示的可访问表单。](../by-domain/07-a11y.md#FB-07-SC-A-001)
- [FB-07-SC-A-002 设计一个无障碍文件上传组件](../by-domain/07-a11y.md#FB-07-SC-A-002)
- [FB-07-SC-A-003 设计一个可访问的日期选择器](../by-domain/07-a11y.md#FB-07-SC-A-003)

### 数据结构与算法（2 道）

- [FB-08-SC-A-001 设计一个前端请求合并/去重系统](../by-domain/08-algorithms.md#FB-08-SC-A-001)
- [FB-08-SC-A-002 设计一个前端任务调度器](../by-domain/08-algorithms.md#FB-08-SC-A-002)

### 设计模式（8 道）

- [FB-09-SC-A-001 用策略模式实现一个表单校验器](../by-domain/09-design-patterns.md#FB-09-SC-A-001)
- [FB-09-SC-A-002 用职责链模式实现一个审批流](../by-domain/09-design-patterns.md#FB-09-SC-A-002)
- [FB-09-SC-A-003 用对象池模式设计一个可复用的弹窗/播放器实例池。](../by-domain/09-design-patterns.md#FB-09-SC-A-003)
- [FB-09-SC-A-004 用代理模式为项目接口层加一个请求缓存。](../by-domain/09-design-patterns.md#FB-09-SC-A-004)
- [FB-09-SC-A-005 用状态模式管理视频播放器的状态流转。](../by-domain/09-design-patterns.md#FB-09-SC-A-005)
- [FB-09-SC-A-006 在 React 项目中如何落地 Container/Presentational 分层？](../by-domain/09-design-patterns.md#FB-09-SC-A-006)
- [FB-09-SC-A-007 用 Compound Components 模式设计一个 Tabs 组件。](../by-domain/09-design-patterns.md#FB-09-SC-A-007)
- [FB-09-SC-A-008 React/Vue 逻辑复用方案如何演进与选型？](../by-domain/09-design-patterns.md#FB-09-SC-A-008)

### 构建工具（1 道）

- [FB-10-SC-A-018 如何设计一个多入口 Webpack 配置？](../by-domain/10-build-tools.md#FB-10-SC-A-018)

### Monorepo（6 道）

- [FB-11-SC-A-001 设计一个 Monorepo 下组件库的发布流程。](../by-domain/11-monorepo.md#FB-11-SC-A-001)
- [FB-11-SC-A-002 设计一个 Monorepo 下共享 hooks 包的管理方案。](../by-domain/11-monorepo.md#FB-11-SC-A-002)
- [FB-11-SC-A-003 设计一个 Monorepo 中共享 types 包的演进方案。](../by-domain/11-monorepo.md#FB-11-SC-A-003)
- [FB-11-SC-A-016 设计一个 Monorepo 下共享 icons / assets 资源包的管理方案。](../by-domain/11-monorepo.md#FB-11-SC-A-016)
- [FB-11-SC-A-022 设计一个 Monorepo 下共享设计 tokens 和主题包的管理方案。](../by-domain/11-monorepo.md#FB-11-SC-A-022)
- [FB-11-SC-A-023 如何为 Monorepo 设计 CI/CD 流水线？](../by-domain/11-monorepo.md#FB-11-SC-A-023)

### CI/CD（2 道）

- [FB-12-SC-A-018 如何设计前端项目的多环境配置管理？](../by-domain/12-ci-cd.md#FB-12-SC-A-018)
- [FB-12-SC-A-023 如何为前端组件库设计发布流水线？](../by-domain/12-ci-cd.md#FB-12-SC-A-023)

### 代码质量与测试（4 道）

- [FB-13-SC-A-001 如何为一个包含 API 调用的表单组件设计集成测试？](../by-domain/13-code-quality.md#FB-13-SC-A-001)
- [FB-13-SC-A-002 如何测试一个上传文件组件？](../by-domain/13-code-quality.md#FB-13-SC-A-002)
- [FB-13-SC-A-003 如何为一个带防抖的搜索输入框设计测试？](../by-domain/13-code-quality.md#FB-13-SC-A-003)
- [FB-13-SC-A-004 如何为一个使用 localStorage 的自定义 Hook 设计测试？](../by-domain/13-code-quality.md#FB-13-SC-A-004)

### 设计体系与组件库（21 道）

- [FB-14-SC-A-001 如何基于 Design Token 实现多主题切换？](../by-domain/14-design-system.md#FB-14-SC-A-001)
- [FB-14-SC-A-002 设计一个组件库的深色模式（Dark Mode）方案时需要考虑哪些问题？](../by-domain/14-design-system.md#FB-14-SC-A-002)
- [FB-14-SC-A-003 如何提高组件库的可组合性（Composability）？](../by-domain/14-design-system.md#FB-14-SC-A-003)
- [FB-14-SC-A-004 设计一个通用 Modal 组件时，API 应该如何设计？](../by-domain/14-design-system.md#FB-14-SC-A-004)
- [FB-14-SC-A-005 如何为组件库设计一致且可访问的键盘导航？](../by-domain/14-design-system.md#FB-14-SC-A-005)
- [FB-14-SC-A-006 如何设计支持响应式的组件？](../by-domain/14-design-system.md#FB-14-SC-A-006)
- [FB-14-SC-A-007 如何建立高效的 design-dev handoff（设计-研发交付）流程？](../by-domain/14-design-system.md#FB-14-SC-A-007)
- [FB-14-SC-A-008 如何设计一个支持多尺寸变体的 Button 组件？](../by-domain/14-design-system.md#FB-14-SC-A-008)
- [FB-14-SC-A-009 设计一个通用 Form 组件时，如何统一校验与错误提示？](../by-domain/14-design-system.md#FB-14-SC-A-009)
- [FB-14-SC-A-010 如何为组件库设计一套图标按需加载方案？](../by-domain/14-design-system.md#FB-14-SC-A-010)
- [FB-14-SC-A-011 设计一个可复用的 Table 组件需要考虑哪些扩展点？](../by-domain/14-design-system.md#FB-14-SC-A-011)
- [FB-14-SC-A-012 如何在组件库中实现平滑的动画与过渡效果？](../by-domain/14-design-system.md#FB-14-SC-A-012)
- [FB-14-SC-A-013 如何设计一个通用 Notification/Toast 组件？](../by-domain/14-design-system.md#FB-14-SC-A-013)
- [FB-14-SC-A-014 如何为组件库设计一致的间距与布局系统？](../by-domain/14-design-system.md#FB-14-SC-A-014)
- [FB-14-SC-A-015 组件库如何与 TypeScript 类型系统深度结合？](../by-domain/14-design-system.md#FB-14-SC-A-015)
- [FB-14-SC-A-016 如何设计组件库的按需加载（Tree Shaking + 按需引入）？](../by-domain/14-design-system.md#FB-14-SC-A-016)
- [FB-14-SC-A-017 如何设计一个 DatePicker 组件？](../by-domain/14-design-system.md#FB-14-SC-A-017)
- [FB-14-SC-A-018 如何设计一个支持虚拟滚动的 Select？](../by-domain/14-design-system.md#FB-14-SC-A-018)
- [FB-14-SC-A-019 如何设计一个 Skeleton 加载组件？](../by-domain/14-design-system.md#FB-14-SC-A-019)
- [FB-14-SC-A-020 如何设计一个 Steps 步骤条组件？](../by-domain/14-design-system.md#FB-14-SC-A-020)
- [FB-14-SC-A-021 组件库中如何实现响应式断点？](../by-domain/14-design-system.md#FB-14-SC-A-021)

### Vue（1 道）

- [FB-16-SC-A-001 如何设计一个带搜索和筛选的商品列表组件？](../by-domain/16-vue.md#FB-16-SC-A-001)

### 跨端技术（2 道）

- [FB-17-SC-A-015 跨端技术选型时应该考虑哪些因素？](../by-domain/17-cross-platform.md#FB-17-SC-A-015)
- [FB-17-SC-A-042 跨端应用的登录态如何同步和保持一致？](../by-domain/17-cross-platform.md#FB-17-SC-A-042)

### AI 工程化（2 道）

- [FB-18-SC-A-001 如何为前端团队设计一个 AI 代码审查助手？](../by-domain/18-ai-engineering.md#FB-18-SC-A-001)
- [FB-18-SC-A-044 设计一个智能表单填充功能](../by-domain/18-ai-engineering.md#FB-18-SC-A-044)

### Git 工作流（4 道）

- [FB-20-SC-A-012 遇到 Git 冲突时，你的解决流程是什么？如何预防冲突？](../by-domain/20-git-workflow.md#FB-20-SC-A-012)
- [FB-20-SC-A-041 代码审查中发现敏感信息已提交到仓库，如何处理？](../by-domain/20-git-workflow.md#FB-20-SC-A-041)
- [FB-20-SC-A-044 线上发现缺陷，如何回滚已合并到 main 的提交？](../by-domain/20-git-workflow.md#FB-20-SC-A-044)
- [FB-20-SC-A-048 多人协作时，如何优雅地处理 rebase 后的冲突？](../by-domain/20-git-workflow.md#FB-20-SC-A-048)

### 开发者体验（7 道）

- [FB-21-SC-A-014 团队里不同成员使用 VS Code / WebStorm，如何保证编辑器配置和扩展一致？](../by-domain/21-dx.md#FB-21-SC-A-014)
- [FB-21-SC-A-040 新工具引入团队时，如何制定推广策略？](../by-domain/21-dx.md#FB-21-SC-A-040)
- [FB-21-SC-A-043 跨团队协作时，如何管理 API 文档以提升 DX？](../by-domain/21-dx.md#FB-21-SC-A-043)
- [FB-21-SC-A-047 如何设计一个有效的内部技术分享机制？](../by-domain/21-dx.md#FB-21-SC-A-047)
- [FB-21-SC-A-072 新成员入职第一周配不好环境，如何设计一键 onboarding 方案？](../by-domain/21-dx.md#FB-21-SC-A-072)
- [FB-21-SC-A-077 多个业务线共用组件库但需求冲突，如何设计治理机制？](../by-domain/21-dx.md#FB-21-SC-A-077)
- [FB-21-SC-A-078 在 Vite 项目中需要支持 Babel 插件时，如何设计集成方案而不显著牺牲构建速度](../by-domain/21-dx.md#FB-21-SC-A-078)

### 部署与 SRE（3 道）

- [FB-22-SC-A-010 蓝绿部署在前端如何实现？有哪些风险？](../by-domain/22-deployment-sre.md#FB-22-SC-A-010)
- [FB-22-SC-A-011 如何设计前端金丝雀发布方案？](../by-domain/22-deployment-sre.md#FB-22-SC-A-011)
- [FB-22-SC-A-012 基于 OSS 托管前端静态资源，如何设计多环境、多版本的发布架构？](../by-domain/22-deployment-sre.md#FB-22-SC-A-012)

### 包管理与供应链安全（1 道）

- [FB-23-SC-A-001 前端 CDN 资源如何引入 Subresource Integrity（SRI）并与 CI 构建流程集成？](../by-domain/23-package-supply-chain.md#FB-23-SC-A-001)

### 前端运维与监控（3 道）

- [FB-24-SC-A-001 如何在项目中接入 Sentry 并设置性能监控？](../by-domain/24-frontend-operations.md#FB-24-SC-A-001)
- [FB-24-SC-A-005 如何设计前端告警策略，避免告警疲劳？](../by-domain/24-frontend-operations.md#FB-24-SC-A-005)
- [FB-24-SC-A-007 前端服务降级有哪些常见策略？](../by-domain/24-frontend-operations.md#FB-24-SC-A-007)

### 系统架构设计（7 道）

- [FB-25-SC-A-001 你负责一个大型中后台系统，如何进行模块拆分和分层？](../by-domain/25-system-architecture.md#FB-25-SC-A-001)
- [FB-25-SC-A-009 设计一个前端配置中心（Feature Flag）系统](../by-domain/25-system-architecture.md#FB-25-SC-A-009)
- [FB-25-SC-A-010 设计一个前端埋点与监控 SDK 架构](../by-domain/25-system-architecture.md#FB-25-SC-A-010)
- [FB-25-SC-A-011 如何设计一个支持多租户的前端应用？](../by-domain/25-system-architecture.md#FB-25-SC-A-011)
- [FB-25-SC-A-012 大型中后台系统如何进行模块拆分](../by-domain/25-system-architecture.md#FB-25-SC-A-012)
- [FB-25-SC-A-013 前端应用灰度发布的技术方案](../by-domain/25-system-architecture.md#FB-25-SC-A-013)
- [FB-25-SC-A-014 如何设计一个可扩展的权限前端架构](../by-domain/25-system-architecture.md#FB-25-SC-A-014)

### 微前端（6 道）

- [FB-26-SC-A-013 设计一个子应用间通信方案，比较不同通信方式的适用场景。](../by-domain/26-micro-frontend.md#FB-26-SC-A-013)
- [FB-26-SC-A-014 微前端子应用间如何通信](../by-domain/26-micro-frontend.md#FB-26-SC-A-014)
- [FB-26-SC-A-015 微前端中如何共享登录态与权限](../by-domain/26-micro-frontend.md#FB-26-SC-A-015)
- [FB-26-SC-A-016 微前端子应用如何独立开发与联调](../by-domain/26-micro-frontend.md#FB-26-SC-A-016)
- [FB-26-SC-A-017 微前端与 Monorepo 如何结合](../by-domain/26-micro-frontend.md#FB-26-SC-A-017)
- [FB-26-SC-A-018 微前端中的异常边界如何设计](../by-domain/26-micro-frontend.md#FB-26-SC-A-018)

### 性能工程（5 道）

- [FB-27-SC-A-006 预加载（preload）、预取（prefetch）、预连接（preconnect）有什么区别？如何在一个电商详情页中使用它们？](../by-domain/27-performance.md#FB-27-SC-A-006)
- [FB-27-SC-A-007 节流和防抖有什么区别？分别适用什么场景？](../by-domain/27-performance.md#FB-27-SC-A-007)
- [FB-27-SC-A-008 如何排查页面卡顿](../by-domain/27-performance.md#FB-27-SC-A-008)
- [FB-27-SC-A-009 如何优化首屏白屏时间](../by-domain/27-performance.md#FB-27-SC-A-009)
- [FB-27-SC-A-010 如何优化电商大促活动页性能](../by-domain/27-performance.md#FB-27-SC-A-010)

### 质量保障（6 道）

- [FB-28-SC-A-001 如何保证前端代码评审质量](../by-domain/28-quality.md#FB-28-SC-A-001)
- [FB-28-SC-A-002 如何设计前端组件的测试策略](../by-domain/28-quality.md#FB-28-SC-A-002)
- [FB-28-SC-A-003 如何保障前端发布质量](../by-domain/28-quality.md#FB-28-SC-A-003)
- [FB-28-SC-A-004 前端如何保障兼容性质量](../by-domain/28-quality.md#FB-28-SC-A-004)
- [FB-28-SC-A-005 如何提升前端测试的可维护性](../by-domain/28-quality.md#FB-28-SC-A-005)
- [FB-28-SC-A-006 前端如何做回归测试策略](../by-domain/28-quality.md#FB-28-SC-A-006)

### 数据与状态管理（6 道）

- [FB-29-SC-A-001 如何设计前端数据缓存策略](../by-domain/29-data-state.md#FB-29-SC-A-001)
- [FB-29-SC-A-002 如何设计跨组件共享的数据源](../by-domain/29-data-state.md#FB-29-SC-A-002)
- [FB-29-SC-A-003 如何处理前端分页与无限滚动状态](../by-domain/29-data-state.md#FB-29-SC-A-003)
- [FB-29-SC-A-004 如何设计前端搜索筛选状态](../by-domain/29-data-state.md#FB-29-SC-A-004)
- [FB-29-SC-A-005 前端购物车状态如何设计](../by-domain/29-data-state.md#FB-29-SC-A-005)
- [FB-29-SC-A-006 如何设计前端搜索状态与历史记录](../by-domain/29-data-state.md#FB-29-SC-A-006)

### 可观测性（8 道）

- [FB-30-SC-A-009 如果一个页面白屏，如何利用可观测性数据定位根因？](../by-domain/30-observability.md#FB-30-SC-A-009)
- [FB-30-SC-A-014 如何处理前端高频埋点/性能数据上报不阻塞业务？](../by-domain/30-observability.md#FB-30-SC-A-014)
- [FB-30-SC-A-015 遇到线上故障，你的处理流程是什么？](../by-domain/30-observability.md#FB-30-SC-A-015)
- [FB-30-SC-A-016 页面白屏如何定位](../by-domain/30-observability.md#FB-30-SC-A-016)
- [FB-30-SC-A-017 如何监控微前端子应用健康度](../by-domain/30-observability.md#FB-30-SC-A-017)
- [FB-30-SC-A-018 如何利用监控数据驱动性能优化](../by-domain/30-observability.md#FB-30-SC-A-018)
- [FB-30-SC-A-019 如何利用监控快速定位线上问题](../by-domain/30-observability.md#FB-30-SC-A-019)
- [FB-30-SC-A-020 前端灰度发布监控](../by-domain/30-observability.md#FB-30-SC-A-020)

### 安全架构（1 道）

- [FB-31-SC-A-001 前端上传文件安全](../by-domain/31-security-architecture.md#FB-31-SC-A-001)

### 实时与协同（7 道）

- [FB-32-SC-A-001 设计一个实时消息推送系统](../by-domain/32-real-time.md#FB-32-SC-A-001)
- [FB-32-SC-A-002 实时系统中的心跳设计](../by-domain/32-real-time.md#FB-32-SC-A-002)
- [FB-32-SC-A-003 实时聊天前端架构设计](../by-domain/32-real-time.md#FB-32-SC-A-003)
- [FB-32-SC-A-004 实时系统中如何做限流与降级](../by-domain/32-real-time.md#FB-32-SC-A-004)
- [FB-32-SC-A-005 实时系统中的多端一致性](../by-domain/32-real-time.md#FB-32-SC-A-005)
- [FB-32-SC-A-006 实时消息队列前端处理](../by-domain/32-real-time.md#FB-32-SC-A-006)
- [FB-32-SC-A-007 实时白板冲突处理](../by-domain/32-real-time.md#FB-32-SC-A-007)

### 国际化（7 道）

- [FB-33-SC-A-001 如何设计前端多语言资源管理](../by-domain/33-internationalization.md#FB-33-SC-A-001)
- [FB-33-SC-A-002 国际化与路由/SEO 的结合](../by-domain/33-internationalization.md#FB-33-SC-A-002)
- [FB-33-SC-A-003 前端如何做语言切换体验](../by-domain/33-internationalization.md#FB-33-SC-A-003)
- [FB-33-SC-A-004 如何处理翻译中的占位符和 HTML](../by-domain/33-internationalization.md#FB-33-SC-A-004)
- [FB-33-SC-A-005 如何在前端做翻译质量检查](../by-domain/33-internationalization.md#FB-33-SC-A-005)
- [FB-33-SC-A-006 多语言下的日期格式化](../by-domain/33-internationalization.md#FB-33-SC-A-006)
- [FB-33-SC-A-007 RTL 测试要点](../by-domain/33-internationalization.md#FB-33-SC-A-007)

### 可视化与图形（8 道）

- [FB-34-SC-A-010 一个 10 万数据点的散点图在 SVG/Canvas 中卡顿，你会从哪些层面优化？](../by-domain/34-visualization-graphics.md#FB-34-SC-A-010)
- [FB-34-SC-A-011 如何设计一个可配置的图表组件](../by-domain/34-visualization-graphics.md#FB-34-SC-A-011)
- [FB-34-SC-A-012 如何实现图表的响应式布局](../by-domain/34-visualization-graphics.md#FB-34-SC-A-012)
- [FB-34-SC-A-013 如何导出图表为图片/PDF](../by-domain/34-visualization-graphics.md#FB-34-SC-A-013)
- [FB-34-SC-A-014 可视化项目中的数据格式设计](../by-domain/34-visualization-graphics.md#FB-34-SC-A-014)
- [FB-34-SC-A-015 如何设计实时数据可视化](../by-domain/34-visualization-graphics.md#FB-34-SC-A-015)
- [FB-34-SC-A-016 图表响应式适配方案](../by-domain/34-visualization-graphics.md#FB-34-SC-A-016)
- [FB-34-SC-A-017 图表导出图片方案](../by-domain/34-visualization-graphics.md#FB-34-SC-A-017)

### Serverless / Edge（7 道）

- [FB-35-SC-A-001 前端如何使用边缘函数做 A/B 测试](../by-domain/35-serverless-edge.md#FB-35-SC-A-001)
- [FB-35-SC-A-002 前端 BFF 放在 Serverless 的考量](../by-domain/35-serverless-edge.md#FB-35-SC-A-002)
- [FB-35-SC-A-003 边缘函数如何做地理位置定向](../by-domain/35-serverless-edge.md#FB-35-SC-A-003)
- [FB-35-SC-A-004 如何在 Serverless 中实现用户鉴权](../by-domain/35-serverless-edge.md#FB-35-SC-A-004)
- [FB-35-SC-A-005 Serverless 应用如何做本地开发](../by-domain/35-serverless-edge.md#FB-35-SC-A-005)
- [FB-35-SC-A-006 Serverless 下的 CI/CD 流程](../by-domain/35-serverless-edge.md#FB-35-SC-A-006)
- [FB-35-SC-A-007 Serverless 下前端部署流程](../by-domain/35-serverless-edge.md#FB-35-SC-A-007)

### 前端数据工程（7 道）

- [FB-36-SC-A-001 如何设计前端埋点数据模型](../by-domain/36-data-engineering.md#FB-36-SC-A-001)
- [FB-36-SC-A-002 如何设计前端实时数据看板](../by-domain/36-data-engineering.md#FB-36-SC-A-002)
- [FB-36-SC-A-003 如何设计埋点数据的质量校验](../by-domain/36-data-engineering.md#FB-36-SC-A-003)
- [FB-36-SC-A-004 如何设计前端数据采集 SDK](../by-domain/36-data-engineering.md#FB-36-SC-A-004)
- [FB-36-SC-A-005 如何保障报表数据的实时性](../by-domain/36-data-engineering.md#FB-36-SC-A-005)
- [FB-36-SC-A-006 如何做埋点事件的归因分析](../by-domain/36-data-engineering.md#FB-36-SC-A-006)
- [FB-36-SC-A-007 前端埋点数据采集设计](../by-domain/36-data-engineering.md#FB-36-SC-A-007)

### 业务洞察（9 道）

- [FB-37-SC-A-001 如何为 B2B SaaS 产品的“试用转付费”设计前端数据埋点与指标看板？](../by-domain/37-business.md#FB-37-SC-A-001)
- [FB-37-SC-A-003 需求优先级排序常见框架有哪些？如何应用于前端排期？](../by-domain/37-business.md#FB-37-SC-A-003)
- [FB-37-SC-A-005 如果电商大促页面转化率低于预期，前端应从哪些维度排查？](../by-domain/37-business.md#FB-37-SC-A-005)
- [FB-37-SC-A-008 成本效益分析中，如何量化前端性能优化带来的业务价值？](../by-domain/37-business.md#FB-37-SC-A-008)
- [FB-37-SC-A-009 你负责的电商大促页面在流量高峰时转化率异常下跌，如何定位并解决？](../by-domain/37-business.md#FB-37-SC-A-009)
- [FB-37-SC-A-010 新功能上线后核心指标没有变化，如何向业务方解释并建议下一步？](../by-domain/37-business.md#FB-37-SC-A-010)
- [FB-37-SC-A-011 业务方要求上线一个未经充分验证的“爆款”活动页面，你如何把控风险？](../by-domain/37-business.md#FB-37-SC-A-011)
- [FB-37-SC-A-012 如何帮助业务方识别“伪需求”并引导到正确方向？](../by-domain/37-business.md#FB-37-SC-A-012)
- [FB-37-SC-A-013 产品要进入下沉市场，前端策略需要哪些调整？](../by-domain/37-business.md#FB-37-SC-A-013)

### 团队领导力（9 道）

- [FB-38-SC-A-001 如何从 0 到 1 组建一支高效的前端团队？](../by-domain/38-team.md#FB-38-SC-A-001)
- [FB-38-SC-A-003 1on1 中下属只谈业务不谈个人，如何引导深入沟通？](../by-domain/38-team.md#FB-38-SC-A-003)
- [FB-38-SC-A-004 跨职能协作中前端团队与产品、后端、测试经常冲突，如何建立协作机制？](../by-domain/38-team.md#FB-38-SC-A-004)
- [FB-38-SC-A-006 团队士气低落时，有哪些可操作的提振动作？](../by-domain/38-team.md#FB-38-SC-A-006)
- [FB-38-SC-A-007 远程 / hybrid 团队中如何保证信息透明与沟通效率？](../by-domain/38-team.md#FB-38-SC-A-007)
- [FB-38-SC-A-008 两位 senior 工程师都想升职但名额有限，你如何沟通？](../by-domain/38-team.md#FB-38-SC-A-008)
- [FB-38-SC-A-009 团队关键成员提出离职，你如何挽留和交接？](../by-domain/38-team.md#FB-38-SC-A-009)
- [FB-38-SC-A-010 你如何让远程或混合办公的前端团队保持高效协作？](../by-domain/38-team.md#FB-38-SC-A-010)
- [FB-38-SC-A-011 公司要求前端团队降本增效，你会从哪些方面入手？](../by-domain/38-team.md#FB-38-SC-A-011)

### 技术战略（8 道）

- [FB-39-SC-A-001 如何为前端团队制定一份可落地的年度技术规划？](../by-domain/39-strategy.md#FB-39-SC-A-001)
- [FB-39-SC-A-003 面对一个创新型前端项目，如何设计孵化流程？](../by-domain/39-strategy.md#FB-39-SC-A-003)
- [FB-39-SC-A-005 如何判断一个业务领域是否值得做中台/平台化？](../by-domain/39-strategy.md#FB-39-SC-A-005)
- [FB-39-SC-A-006 技术战略与公司‘降本增效’目标冲突时，你如何取舍？](../by-domain/39-strategy.md#FB-39-SC-A-006)
- [FB-39-SC-A-007 如何评估一个技术项目是否应该继续、扩大还是停止？](../by-domain/39-strategy.md#FB-39-SC-A-007)
- [FB-39-SC-A-008 如何推动前端团队从“需求执行者”向“技术合伙人”转变？](../by-domain/39-strategy.md#FB-39-SC-A-008)
- [FB-39-SC-A-009 技术战略中，如何为“创新”分配资源？](../by-domain/39-strategy.md#FB-39-SC-A-009)
- [FB-39-SC-A-010 如何在技术战略中平衡“内部效率工具”与“面向用户产品”的投入？](../by-domain/39-strategy.md#FB-39-SC-A-010)

### 沟通表达（10 道）

- [FB-40-SC-A-001 产品提出不可能完成的 deadline，你如何沟通？](../by-domain/40-communication.md#FB-40-SC-A-001)
- [FB-40-SC-A-002 两位 senior 对技术方案意见冲突，你如何协调？](../by-domain/40-communication.md#FB-40-SC-A-002)
- [FB-40-SC-A-003 如何向非技术人员解释技术风险？](../by-domain/40-communication.md#FB-40-SC-A-003)
- [FB-40-SC-A-004 如何推动团队采纳一项有争议的技术决策？](../by-domain/40-communication.md#FB-40-SC-A-004)
- [FB-40-SC-A-005 前后端接口责任边界不清，怎么处理？](../by-domain/40-communication.md#FB-40-SC-A-005)
- [FB-40-SC-A-008 项目延期，如何同步业务和老板？](../by-domain/40-communication.md#FB-40-SC-A-008)
- [FB-40-SC-A-009 业务方在会上当众质疑前端交付质量，你如何回应？](../by-domain/40-communication.md#FB-40-SC-A-009)
- [FB-40-SC-A-010 如何让沉默寡言的团队成员在会议中发声？](../by-domain/40-communication.md#FB-40-SC-A-010)
- [FB-40-SC-A-011 如何用“讲故事”的方式汇报技术项目成果？](../by-domain/40-communication.md#FB-40-SC-A-011)
- [FB-40-SC-A-012 当团队成员在公开场合互相指责时，你如何介入？](../by-domain/40-communication.md#FB-40-SC-A-012)

### 项目管理（8 道）

- [FB-41-SC-A-001 需求方频繁变更需求，作为前端负责人你如何应对？](../by-domain/41-project-management.md#FB-41-SC-A-001)
- [FB-41-SC-A-002 项目进度落后两周，你将如何制定追赶计划？](../by-domain/41-project-management.md#FB-41-SC-A-002)
- [FB-41-SC-A-003 前端项目上线后出现严重线上 Bug，如何进行应急响应与根因分析？](../by-domain/41-project-management.md#FB-41-SC-A-003)
- [FB-41-SC-A-008 团队成员能力参差不齐，如何分配任务并保证交付质量？](../by-domain/41-project-management.md#FB-41-SC-A-008)
- [FB-41-SC-A-009 项目进度严重落后，你如何向业务和团队同步并调整？](../by-domain/41-project-management.md#FB-41-SC-A-009)
- [FB-41-SC-A-010 如何管理项目中的关键路径？](../by-domain/41-project-management.md#FB-41-SC-A-010)
- [FB-41-SC-A-011 项目上线前，你会做哪些检查和准备？](../by-domain/41-project-management.md#FB-41-SC-A-011)
- [FB-41-SC-A-012 项目上线后出现严重 Bug，你如何组织应急响应？](../by-domain/41-project-management.md#FB-41-SC-A-012)

### 招聘与组织（7 道）

- [FB-42-SC-A-009 如何为一个新业务设计完整的面试流程？](../by-domain/42-hiring.md#FB-42-SC-A-009)
- [FB-42-SC-A-012 如何识别简历中的“水分”和过度包装？](../by-domain/42-hiring.md#FB-42-SC-A-012)
- [FB-42-SC-A-016 如何设计多元包容的招聘策略？](../by-domain/42-hiring.md#FB-42-SC-A-016)
- [FB-42-SC-A-017 如何设计前端工程师的职级标准和晋升体系？](../by-domain/42-hiring.md#FB-42-SC-A-017)
- [FB-42-SC-A-018 如何在招聘中平衡“文化契合”与“多样性”？](../by-domain/42-hiring.md#FB-42-SC-A-018)
- [FB-42-SC-A-019 如何通过技术博客/开源贡献吸引优秀前端人才？](../by-domain/42-hiring.md#FB-42-SC-A-019)
- [FB-42-SC-A-020 面试中如何评估候选人的代码可维护性意识？](../by-domain/42-hiring.md#FB-42-SC-A-020)

### 技术品牌（8 道）

- [FB-43-SC-A-001 如何从 0 到 1 运营一个团队技术公众号或博客？](../by-domain/43-tech-branding.md#FB-43-SC-A-001)
- [FB-43-SC-A-002 如何在公司内部组织一场高质量的技术分享会？](../by-domain/43-tech-branding.md#FB-43-SC-A-002)
- [FB-43-SC-A-005 如何设计一套内部技术分享激励机制，让大家愿意分享？](../by-domain/43-tech-branding.md#FB-43-SC-A-005)
- [FB-43-SC-A-007 技术大会演讲的选题和提案（CFP）如何准备更容易被选中？](../by-domain/43-tech-branding.md#FB-43-SC-A-007)
- [FB-43-SC-A-008 公司内部如何建立技术分享的氛围？](../by-domain/43-tech-branding.md#FB-43-SC-A-008)
- [FB-43-SC-A-009 技术布道活动中，如何平衡“宣传公司”和“提供价值”？](../by-domain/43-tech-branding.md#FB-43-SC-A-009)
- [FB-43-SC-A-010 如何衡量一篇技术文章是否成功？](../by-domain/43-tech-branding.md#FB-43-SC-A-010)
- [FB-43-SC-A-011 如何帮助团队成员建立个人技术影响力？](../by-domain/43-tech-branding.md#FB-43-SC-A-011)

### 技术治理（10 道）

- [FB-44-SC-A-001 如何在前端团队落地一套代码规范并保证执行？](../by-domain/44-tech-governance.md#FB-44-SC-A-001)
- [FB-44-SC-A-002 如何识别和量化前端技术债？](../by-domain/44-tech-governance.md#FB-44-SC-A-002)
- [FB-44-SC-A-003 设计一个前端架构评审 checklist。](../by-domain/44-tech-governance.md#FB-44-SC-A-003)
- [FB-44-SC-A-004 前端如何应对安全合规审计？](../by-domain/44-tech-governance.md#FB-44-SC-A-004)
- [FB-44-SC-A-005 如何建立前端数据分类分级与访问控制机制？](../by-domain/44-tech-governance.md#FB-44-SC-A-005)
- [FB-44-SC-A-006 如何防止前端代码库出现“架构腐化”？](../by-domain/44-tech-governance.md#FB-44-SC-A-006)
- [FB-44-SC-A-007 如何管理前端项目的第三方依赖风险？](../by-domain/44-tech-governance.md#FB-44-SC-A-007)
- [FB-44-SC-A-008 如何建立前端的安全治理流程？](../by-domain/44-tech-governance.md#FB-44-SC-A-008)
- [FB-44-SC-A-009 如何确保前端项目符合 GDPR、CCPA 等隐私法规？](../by-domain/44-tech-governance.md#FB-44-SC-A-009)
- [FB-44-SC-A-010 如何治理前端项目中的“影子 IT”或未经审批的工具？](../by-domain/44-tech-governance.md#FB-44-SC-A-010)

### Electron（5 道）

- [FB-48-SC-A-004 如何实现 Electron 多窗口管理与状态同步？](../by-domain/48-electron.md#FB-48-SC-A-004)
- [FB-48-SC-A-005 Electron 中如何实现多窗口管理？](../by-domain/48-electron.md#FB-48-SC-A-005)
- [FB-48-SC-A-006 Electron 应用如何实现自定义标题栏？](../by-domain/48-electron.md#FB-48-SC-A-006)
- [FB-48-SC-A-007 Electron 中如何实现托盘图标和菜单？](../by-domain/48-electron.md#FB-48-SC-A-007)
- [FB-48-SC-A-008 Electron 如何与本地数据库交互？](../by-domain/48-electron.md#FB-48-SC-A-008)

### 音视频前端（1 道）

- [FB-51-SC-A-001 如何处理直播中的网络抖动和卡顿？](../by-domain/51-multimedia.md#FB-51-SC-A-001)

### 低代码 / 搭建（3 道）

- [FB-52-SC-A-005 如何实现低代码表单中的字段联动？](../by-domain/52-low-code.md#FB-52-SC-A-005)
- [FB-52-SC-A-006 低代码平台如何与现有代码仓库集成？](../by-domain/52-low-code.md#FB-52-SC-A-006)
- [FB-52-SC-A-007 低代码平台如何应对复杂业务逻辑？](../by-domain/52-low-code.md#FB-52-SC-A-007)

### 简历与面试技巧（1 道）

- [FB-55-SC-A-013 不同面试轮次（HR 面、技术面、交叉面、总监面）分别应如何准备？](../by-domain/55-resume-interview.md#FB-55-SC-A-013)

### 行业特化（3 道）

- [FB-56-SC-A-002 电商大促场景下前端稳定性保障要点有哪些？](../by-domain/56-industry.md#FB-56-SC-A-002)
- [FB-56-SC-A-003 金融行业前端如何应对监管与合规要求？](../by-domain/56-industry.md#FB-56-SC-A-003)
- [FB-56-SC-A-004 toB 产品如何做好权限设计与数据隔离？](../by-domain/56-industry.md#FB-56-SC-A-004)

## 深入题（179 道）{#proficient}

### JavaScript（2 道）

- [FB-01-SC-P-001 什么是 Error Cause？在实际项目中如何构建分层的错误处理体系？](../by-domain/01-javascript.md#FB-01-SC-P-001)
- [FB-01-SC-P-002 设计一个前端路由拦截与权限校验系统](../by-domain/01-javascript.md#FB-01-SC-P-002)

### TypeScript（2 道）

- [FB-02-SC-P-001 解释 `declare`、`namespace`、`module` 的区别与使用场景。](../by-domain/02-typescript.md#FB-02-SC-P-001)
- [FB-02-SC-P-002 TypeScript 编译配置 `strict: true` 会开启哪些检查？实际项目中如何取舍？](../by-domain/02-typescript.md#FB-02-SC-P-002)

### 浏览器原理（3 道）

- [FB-03-SC-P-001 设计一个浏览器端图片懒加载与占位方案。](../by-domain/03-browser.md#FB-03-SC-P-001)
- [FB-03-SC-P-002 浏览器的内存泄漏常见场景有哪些？如何排查？](../by-domain/03-browser.md#FB-03-SC-P-002)
- [FB-03-SC-P-003 如何设计浏览器端的安全架构防御 XSS、CSRF、点击劫持？](../by-domain/03-browser.md#FB-03-SC-P-003)

### 计算机网络（5 道）

- [FB-04-SC-P-001 如何设计一个支持高并发的 WebSocket 聊天室？](../by-domain/04-network.md#FB-04-SC-P-001)
- [FB-04-SC-P-002 如何设计 RESTful API 的幂等性、版本控制与分页？](../by-domain/04-network.md#FB-04-SC-P-002)
- [FB-04-SC-P-003 区分以下 HTTP 状态码的使用场景：200、201、204、301、302、400、401、403、404、429、500、502、503、504。](../by-domain/04-network.md#FB-04-SC-P-003)
- [FB-04-SC-P-004 设计一个高并发短链服务的前后端接口](../by-domain/04-network.md#FB-04-SC-P-004)
- [FB-04-SC-P-005 设计一个断点续传上传组件](../by-domain/04-network.md#FB-04-SC-P-005)

### Web 安全（1 道）

- [FB-05-SC-P-001 在 SPA 中实现 OAuth 2.0 + PKCE，请描述安全细节。](../by-domain/05-security.md#FB-05-SC-P-001)

### HTML / CSS（1 道）

- [FB-06-SC-P-001 设计一个企业级多主题切换系统。](../by-domain/06-html-css.md#FB-06-SC-P-001)

### 可访问性（1 道）

- [FB-07-SC-P-001 如何为一个复杂的自定义组件（如 Autocomplete）设计无障碍方案？](../by-domain/07-a11y.md#FB-07-SC-P-001)

### 数据结构与算法（2 道）

- [FB-08-SC-P-001 设计一个支持撤销重做的编辑器状态系统](../by-domain/08-algorithms.md#FB-08-SC-P-001)
- [FB-08-SC-P-002 实时协作编辑的 OT 或 CRDT 简版思路](../by-domain/08-algorithms.md#FB-08-SC-P-002)

### 设计模式（1 道）

- [FB-09-SC-P-001 如何设计一个可扩展的电商促销计算引擎？](../by-domain/09-design-patterns.md#FB-09-SC-P-001)

### 构建工具（5 道）

- [FB-10-SC-P-001 在微前端项目中，构建工具应该如何配合设计？](../by-domain/10-build-tools.md#FB-10-SC-P-001)
- [FB-10-SC-P-002 构建工具如何配合微前端实现独立部署与共享依赖？](../by-domain/10-build-tools.md#FB-10-SC-P-002)
- [FB-10-SC-P-003 如何在构建阶段实现国际化资源的分包和按需加载？](../by-domain/10-build-tools.md#FB-10-SC-P-003)
- [FB-10-SC-P-019 微前端多技术栈项目的构建隔离与共享依赖如何设计？](../by-domain/10-build-tools.md#FB-10-SC-P-019)
- [FB-10-SC-P-020 如何为大型项目设计渐进式构建迁移方案？](../by-domain/10-build-tools.md#FB-10-SC-P-020)

### Monorepo（5 道）

- [FB-11-SC-P-001 多包版本策略：fixed mode vs independent mode](../by-domain/11-monorepo.md#FB-11-SC-P-001)
- [FB-11-SC-P-002 多团队 Monorepo 中如何防止包依赖失控？](../by-domain/11-monorepo.md#FB-11-SC-P-002)
- [FB-11-SC-P-003 设计 Monorepo 下多包联合调试方案。](../by-domain/11-monorepo.md#FB-11-SC-P-003)
- [FB-11-SC-P-016 如何设计和执行 Monorepo 的包拆分或重构？](../by-domain/11-monorepo.md#FB-11-SC-P-016)
- [FB-11-SC-P-017 Monorepo 中如何设计子包的测试策略？](../by-domain/11-monorepo.md#FB-11-SC-P-017)

### 代码质量与测试（6 道）

- [FB-13-SC-P-001 测试不稳定（Flaky Test）有哪些常见原因？如何解决？](../by-domain/13-code-quality.md#FB-13-SC-P-001)
- [FB-13-SC-P-002 E2E 测试中如何设计可维护的页面对象（POM）？](../by-domain/13-code-quality.md#FB-13-SC-P-002)
- [FB-13-SC-P-003 如何设计一个前端 Mock 平台供多个团队使用？](../by-domain/13-code-quality.md#FB-13-SC-P-003)
- [FB-13-SC-P-004 如何为一个多步骤表单 Wizard 设计 E2E 测试？](../by-domain/13-code-quality.md#FB-13-SC-P-004)
- [FB-13-SC-P-005 如何为一个基于 WebSocket 的实时消息列表设计测试？](../by-domain/13-code-quality.md#FB-13-SC-P-005)
- [FB-13-SC-P-006 如何设计质量门禁（Quality Gate）？](../by-domain/13-code-quality.md#FB-13-SC-P-006)

### 设计体系与组件库（15 道）

- [FB-14-SC-P-001 组件库出现破坏性变更（Breaking Change）时应如何处理？](../by-domain/14-design-system.md#FB-14-SC-P-001)
- [FB-14-SC-P-002 如何设计可扩展的主题系统，支持业务线二次定制？](../by-domain/14-design-system.md#FB-14-SC-P-002)
- [FB-14-SC-P-003 组件库大版本升级时，如何制定迁移方案？](../by-domain/14-design-system.md#FB-14-SC-P-003)
- [FB-14-SC-P-004 组件库的性能优化有哪些手段？](../by-domain/14-design-system.md#FB-14-SC-P-004)
- [FB-14-SC-P-005 如何设计一个支持动态表单的 Form Engine？](../by-domain/14-design-system.md#FB-14-SC-P-005)
- [FB-14-SC-P-006 组件库如何做 API 兼容与废弃治理？](../by-domain/14-design-system.md#FB-14-SC-P-006)
- [FB-14-SC-P-007 如何设计支持国际化的组件库？](../by-domain/14-design-system.md#FB-14-SC-P-007)
- [FB-14-SC-P-008 组件库与低代码平台如何结合？](../by-domain/14-design-system.md#FB-14-SC-P-008)
- [FB-14-SC-P-009 如何设计组件库的插件与扩展机制？](../by-domain/14-design-system.md#FB-14-SC-P-009)
- [FB-14-SC-P-010 大型组件库如何做版本灰度与 AB 实验？](../by-domain/14-design-system.md#FB-14-SC-P-010)
- [FB-14-SC-P-011 如何设计一个可拖拽的组件？](../by-domain/14-design-system.md#FB-14-SC-P-011)
- [FB-14-SC-P-012 如何设计组件库的国际化文案管理？](../by-domain/14-design-system.md#FB-14-SC-P-012)
- [FB-14-SC-P-013 如何设计组件库的错误边界和降级策略？](../by-domain/14-design-system.md#FB-14-SC-P-013)
- [FB-14-SC-P-014 组件库如何支持微前端下的样式隔离？](../by-domain/14-design-system.md#FB-14-SC-P-014)
- [FB-14-SC-P-015 如何设计组件库的埋点与可观测性？](../by-domain/14-design-system.md#FB-14-SC-P-015)

### Vue（1 道）

- [FB-16-SC-P-001 如何设计一个可拖拽排序的 Vue 列表组件？](../by-domain/16-vue.md#FB-16-SC-P-001)

### 跨端技术（5 道）

- [FB-17-SC-P-021 跨端应用如何做好路由管理和深层链接（Deep Link）？](../by-domain/17-cross-platform.md#FB-17-SC-P-021)
- [FB-17-SC-P-022 如何为 React Native / Flutter / Electron 开发原生模块？](../by-domain/17-cross-platform.md#FB-17-SC-P-022)
- [FB-17-SC-P-023 跨端应用如何适配不同屏幕尺寸、安全区和暗黑模式？](../by-domain/17-cross-platform.md#FB-17-SC-P-023)
- [FB-17-SC-P-055 跨端应用中的音视频播放方案如何设计？](../by-domain/17-cross-platform.md#FB-17-SC-P-055)
- [FB-17-SC-P-056 跨端应用中的 JSBridge 设计](../by-domain/17-cross-platform.md#FB-17-SC-P-056)

### AI 工程化（1 道）

- [FB-18-SC-P-053 设计一个前端 AI Copilot 的意图识别模块](../by-domain/18-ai-engineering.md#FB-18-SC-P-053)

### Node.js / BFF（6 道）

- [FB-19-SC-P-051 BFF 层如何对下游微服务进行统一超时、重试、降级与缓存？](../by-domain/19-node-bff.md#FB-19-SC-P-051)
- [FB-19-SC-P-054 如何设计 BFF 层的统一错误码与响应结构？](../by-domain/19-node-bff.md#FB-19-SC-P-054)
- [FB-19-SC-P-055 Deno 和 Bun 与 Node.js 相比各有什么优缺点？什么场景下会选择它们？](../by-domain/19-node-bff.md#FB-19-SC-P-055)
- [FB-19-SC-P-056 tRPC 和 gRPC 各适用于什么场景？在 BFF 中如何选择？](../by-domain/19-node-bff.md#FB-19-SC-P-056)
- [FB-19-SC-P-057 在 BFF 中使用消息队列有哪些典型场景？如何保证消息不丢失？](../by-domain/19-node-bff.md#FB-19-SC-P-057)
- [FB-19-SC-P-058 BFF 层统一响应结构设计](../by-domain/19-node-bff.md#FB-19-SC-P-058)

### 开发者体验（1 道）

- [FB-21-SC-P-023 如何为新成员设计高效的 onboarding 流程？请给出 30-60-90 天计划框架。](../by-domain/21-dx.md#FB-21-SC-P-023)

### 部署与 SRE（3 道）

- [FB-22-SC-P-002 SSR 前端部署策略](../by-domain/22-deployment-sre.md#FB-22-SC-P-002)
- [FB-22-SC-P-019 Serverless 与边缘部署如何落地前端 SSR/SSG？](../by-domain/22-deployment-sre.md#FB-22-SC-P-019)
- [FB-22-SC-P-020 大规模前端缓存失效策略有哪些？](../by-domain/22-deployment-sre.md#FB-22-SC-P-020)

### 系统架构设计（8 道）

- [FB-25-SC-P-002 设计一个 SDUI（Server-Driven UI）系统](../by-domain/25-system-architecture.md#FB-25-SC-P-002)
- [FB-25-SC-P-005 设计一个插件化的前端应用，支持第三方扩展](../by-domain/25-system-architecture.md#FB-25-SC-P-005)
- [FB-25-SC-P-009 设计一个支持百万级数据的表格前端架构](../by-domain/25-system-architecture.md#FB-25-SC-P-009)
- [FB-25-SC-P-010 设计一个前端国际化架构](../by-domain/25-system-architecture.md#FB-25-SC-P-010)
- [FB-25-SC-P-011 设计一个前端权限架构（RBAC/ABAC）](../by-domain/25-system-architecture.md#FB-25-SC-P-011)
- [FB-25-SC-P-012 前端如何应对高并发秒杀活动的流量峰值](../by-domain/25-system-architecture.md#FB-25-SC-P-012)
- [FB-25-SC-P-013 微服务架构下前端的数据一致性策略](../by-domain/25-system-architecture.md#FB-25-SC-P-013)
- [FB-25-SC-P-014 设计一个支持离线使用的复杂表单系统](../by-domain/25-system-architecture.md#FB-25-SC-P-014)

### 微前端（3 道）

- [FB-26-SC-P-022 如何对微前端子应用做灰度发布？](../by-domain/26-micro-frontend.md#FB-26-SC-P-022)
- [FB-26-SC-P-023 微前端下如何保障全链路质量](../by-domain/26-micro-frontend.md#FB-26-SC-P-023)
- [FB-26-SC-P-024 微前端中如何处理第三方脚本与全局组件](../by-domain/26-micro-frontend.md#FB-26-SC-P-024)

### 性能工程（3 道）

- [FB-27-SC-P-001 如何优化大量 DOM 操作的动画](../by-domain/27-performance.md#FB-27-SC-P-001)
- [FB-27-SC-P-002 如何设计性能回归测试](../by-domain/27-performance.md#FB-27-SC-P-002)
- [FB-27-SC-P-003 如何优化可交互大屏的渲染性能](../by-domain/27-performance.md#FB-27-SC-P-003)

### 质量保障（9 道）

- [FB-28-SC-P-021 灰度发布中如何保障前端质量？](../by-domain/28-quality.md#FB-28-SC-P-021)
- [FB-28-SC-P-022 蓝绿部署与金丝雀部署有什么区别？前端如何选择？](../by-domain/28-quality.md#FB-28-SC-P-022)
- [FB-28-SC-P-023 故障演练与混沌工程在前端如何落地？](../by-domain/28-quality.md#FB-28-SC-P-023)
- [FB-28-SC-P-024 线上出现 Bug 后，除了修复，你还应该做什么？](../by-domain/28-quality.md#FB-28-SC-P-024)
- [FB-28-SC-P-025 前端 E2E 测试不稳定如何治理](../by-domain/28-quality.md#FB-28-SC-P-025)
- [FB-28-SC-P-026 前端如何做视觉回归测试](../by-domain/28-quality.md#FB-28-SC-P-026)
- [FB-28-SC-P-027 如何治理前端技术债](../by-domain/28-quality.md#FB-28-SC-P-027)
- [FB-28-SC-P-028 如何设计前端错误监控的质量闭环](../by-domain/28-quality.md#FB-28-SC-P-028)
- [FB-28-SC-P-029 如何建立前端 bug 预防机制](../by-domain/28-quality.md#FB-28-SC-P-029)

### 数据与状态管理（5 道）

- [FB-29-SC-P-001 Redux Toolkit、Zustand、Jotai、Recoil 的适用场景分别是什么？](../by-domain/29-data-state.md#FB-29-SC-P-001)
- [FB-29-SC-P-002 如何处理前端表单复杂状态](../by-domain/29-data-state.md#FB-29-SC-P-002)
- [FB-29-SC-P-003 如何设计前端权限状态与路由联动](../by-domain/29-data-state.md#FB-29-SC-P-003)
- [FB-29-SC-P-004 前端如何处理多标签页状态同步](../by-domain/29-data-state.md#FB-29-SC-P-004)
- [FB-29-SC-P-005 前端如何处理服务端推送状态](../by-domain/29-data-state.md#FB-29-SC-P-005)

### 可观测性（4 道）

- [FB-30-SC-P-020 告警策略如何设计？如何解决告警风暴与降噪？](../by-domain/30-observability.md#FB-30-SC-P-020)
- [FB-30-SC-P-022 如何在微前端/跨端场景下统一可观测性？](../by-domain/30-observability.md#FB-30-SC-P-022)
- [FB-30-SC-P-023 如何设计前端告警策略](../by-domain/30-observability.md#FB-30-SC-P-023)
- [FB-30-SC-P-024 如何设计监控采样策略](../by-domain/30-observability.md#FB-30-SC-P-024)

### 实时与协同（3 道）

- [FB-32-SC-P-001 网络分区对实时系统的影响](../by-domain/32-real-time.md#FB-32-SC-P-001)
- [FB-32-SC-P-002 实时系统中如何做消息去重](../by-domain/32-real-time.md#FB-32-SC-P-002)
- [FB-32-SC-P-003 实时系统中的断线补偿策略](../by-domain/32-real-time.md#FB-32-SC-P-003)

### 国际化（4 道）

- [FB-33-SC-P-001 如何处理 ICU 复数与插值](../by-domain/33-internationalization.md#FB-33-SC-P-001)
- [FB-33-SC-P-002 如何设计组件库的多语言支持](../by-domain/33-internationalization.md#FB-33-SC-P-002)
- [FB-33-SC-P-003 国际化项目的测试策略](../by-domain/33-internationalization.md#FB-33-SC-P-003)
- [FB-33-SC-P-004 如何处理多语言下的 SEO 与预渲染](../by-domain/33-internationalization.md#FB-33-SC-P-004)

### 可视化与图形（3 道）

- [FB-34-SC-P-021 实时数据流驱动的可视化大屏每秒新增数千点，如何保证不丢帧？](../by-domain/34-visualization-graphics.md#FB-34-SC-P-021)
- [FB-34-SC-P-022 如何设计交互式地图应用](../by-domain/34-visualization-graphics.md#FB-34-SC-P-022)
- [FB-34-SC-P-023 如何设计可视化组件的测试策略](../by-domain/34-visualization-graphics.md#FB-34-SC-P-023)

### Serverless / Edge（4 道）

- [FB-35-SC-P-001 设计一个基于边缘的 SSR 渲染方案](../by-domain/35-serverless-edge.md#FB-35-SC-P-001)
- [FB-35-SC-P-002 Serverless 下如何管理环境变量和密钥](../by-domain/35-serverless-edge.md#FB-35-SC-P-002)
- [FB-35-SC-P-003 Serverless 函数的测试策略](../by-domain/35-serverless-edge.md#FB-35-SC-P-003)
- [FB-35-SC-P-004 Serverless 下的数据库连接管理](../by-domain/35-serverless-edge.md#FB-35-SC-P-004)

### 前端数据工程（6 道）

- [FB-36-SC-P-001 前端如何做数据清洗与校验](../by-domain/36-data-engineering.md#FB-36-SC-P-001)
- [FB-36-SC-P-002 前端如何处理大数据表格](../by-domain/36-data-engineering.md#FB-36-SC-P-002)
- [FB-36-SC-P-003 前端如何做数据导出与下载](../by-domain/36-data-engineering.md#FB-36-SC-P-003)
- [FB-36-SC-P-004 前端如何支持多维分析（OLAP）](../by-domain/36-data-engineering.md#FB-36-SC-P-004)
- [FB-36-SC-P-005 如何设计数据权限在前端的体现](../by-domain/36-data-engineering.md#FB-36-SC-P-005)
- [FB-36-SC-P-006 前端数据异常如何自动发现](../by-domain/36-data-engineering.md#FB-36-SC-P-006)

### 业务洞察（8 道）

- [FB-37-SC-P-002 设计一个支持 A/B 实验的前端实验平台，需要哪些核心模块？](../by-domain/37-business.md#FB-37-SC-P-002)
- [FB-37-SC-P-005 如何构建面向业务指标的实时数据看板？前端在数据采集与展示上的关键设计是什么？](../by-domain/37-business.md#FB-37-SC-P-005)
- [FB-37-SC-P-006 作为前端负责人，你如何决定一个创新项目是“加大投入”还是“及时止损”？](../by-domain/37-business.md#FB-37-SC-P-006)
- [FB-37-SC-P-007 如何为一个内容平台设计创作者经济体系的前端支撑？](../by-domain/37-business.md#FB-37-SC-P-007)
- [FB-37-SC-P-008 如何利用前端数据帮助业务方识别高价值用户并优化运营策略？](../by-domain/37-business.md#FB-37-SC-P-008)
- [FB-37-SC-P-009 面对流量红利见顶，前端如何帮助业务实现“存量深耕”？](../by-domain/37-business.md#FB-37-SC-P-009)
- [FB-37-SC-P-010 如果业务方要求你同时支撑多个战略方向，但资源有限，你如何决策？](../by-domain/37-business.md#FB-37-SC-P-010)
- [FB-37-SC-P-011 如何设计一个面向销售团队的前端工具，提升成单效率？](../by-domain/37-business.md#FB-37-SC-P-011)

### 团队领导力（6 道）

- [FB-38-SC-P-001 设计一套可量化的前端团队绩效评估体系](../by-domain/38-team.md#FB-38-SC-P-001)
- [FB-38-SC-P-003 如何搭建人才梯队与继任计划，降低关键岗位单点风险？](../by-domain/38-team.md#FB-38-SC-P-003)
- [FB-38-SC-P-004 在裁员或低绩效淘汰场景下，如何合法合规并维护团队信任？](../by-domain/38-team.md#FB-38-SC-P-004)
- [FB-38-SC-P-007 团队内部出现“小团体”现象，影响协作，你怎么处理？](../by-domain/38-team.md#FB-38-SC-P-007)
- [FB-38-SC-P-008 如何在团队中推广“Ownership”文化？](../by-domain/38-team.md#FB-38-SC-P-008)
- [FB-38-SC-P-009 你如何管理一位比你资历更深、技术更强的下属？](../by-domain/38-team.md#FB-38-SC-P-009)

### 技术战略（4 道）

- [FB-39-SC-P-002 如何评估一个新技术是否值得引入生产环境？](../by-domain/39-strategy.md#FB-39-SC-P-002)
- [FB-39-SC-P-006 如何制定企业的开源战略并规避法律与供应链风险？](../by-domain/39-strategy.md#FB-39-SC-P-006)
- [FB-39-SC-P-007 当核心技术人员离职或关键供应商停止维护时，如何保障技术连续性？](../by-domain/39-strategy.md#FB-39-SC-P-007)
- [FB-39-SC-P-008 如何设计一个既有技术前瞻性又能落地的年度技术规划？](../by-domain/39-strategy.md#FB-39-SC-P-008)

### 沟通表达（5 道）

- [FB-40-SC-P-001 如何准备一场高质量的技术宣讲/分享？](../by-domain/40-communication.md#FB-40-SC-P-001)
- [FB-40-SC-P-002 跨文化团队出现沟通误解，你如何排查与修复？](../by-domain/40-communication.md#FB-40-SC-P-002)
- [FB-40-SC-P-003 如何在资源有限时说服管理层投入技术基建？](../by-domain/40-communication.md#FB-40-SC-P-003)
- [FB-40-SC-P-004 线上事故后，如何组织复盘并撰写事故报告？](../by-domain/40-communication.md#FB-40-SC-P-004)
- [FB-40-SC-P-006 团队内部出现“谁来做这个脏活”的推诿，你如何推动解决？](../by-domain/40-communication.md#FB-40-SC-P-006)

### 项目管理（6 道）

- [FB-41-SC-P-003 多项目并行时，如何识别资源冲突并制定优先级策略？](../by-domain/41-project-management.md#FB-41-SC-P-003)
- [FB-41-SC-P-005 前端项目如何制定并管理项目预算与 ROI？](../by-domain/41-project-management.md#FB-41-SC-P-005)
- [FB-41-SC-P-006 如何管理一个跨团队、跨地域的大型前端项目？](../by-domain/41-project-management.md#FB-41-SC-P-006)
- [FB-41-SC-P-007 项目范围不断蔓延（Scope Creep），你如何应对？](../by-domain/41-project-management.md#FB-41-SC-P-007)
- [FB-41-SC-P-008 如何在敏捷开发中做好版本规划和发布管理？](../by-domain/41-project-management.md#FB-41-SC-P-008)
- [FB-41-SC-P-009 项目资源不足时，你如何调整项目计划？](../by-domain/41-project-management.md#FB-41-SC-P-009)

### 招聘与组织（2 道）

- [FB-42-SC-P-020 背调与定薪的流程和关键注意点有哪些？](../by-domain/42-hiring.md#FB-42-SC-P-020)
- [FB-42-SC-P-024 如何在雇主品牌建设中落地技术招聘？](../by-domain/42-hiring.md#FB-42-SC-P-024)

### 技术品牌（3 道）

- [FB-43-SC-P-002 开源项目从“没人用”到“有人用、有人贡献”的冷启动策略有哪些？](../by-domain/43-tech-branding.md#FB-43-SC-P-002)
- [FB-43-SC-P-004 如何打造一支“技术明星团队”，既出业务结果又出行业影响力？](../by-domain/43-tech-branding.md#FB-43-SC-P-004)
- [FB-43-SC-P-005 技术布道的内容如何从“自嗨”变成“对用户/开发者真正有价值”？](../by-domain/43-tech-branding.md#FB-43-SC-P-005)

### 技术治理（9 道）

- [FB-44-SC-P-001 如何建立前端开源合规治理体系？](../by-domain/44-tech-governance.md#FB-44-SC-P-001)
- [FB-44-SC-P-002 如何设计和实施前端 IT 内控？](../by-domain/44-tech-governance.md#FB-44-SC-P-002)
- [FB-44-SC-P-003 如何处理历史遗留系统的数据治理与隐私合规？](../by-domain/44-tech-governance.md#FB-44-SC-P-003)
- [FB-44-SC-P-004 如何设计前端审计与风控日志体系？](../by-domain/44-tech-governance.md#FB-44-SC-P-004)
- [FB-44-SC-P-005 如何设计前端的技术债治理机制？](../by-domain/44-tech-governance.md#FB-44-SC-P-005)
- [FB-44-SC-P-006 如何建立前端性能的持续治理机制？](../by-domain/44-tech-governance.md#FB-44-SC-P-006)
- [FB-44-SC-P-007 前端如何实现可访问性（Accessibility）治理？](../by-domain/44-tech-governance.md#FB-44-SC-P-007)
- [FB-44-SC-P-008 如何建立前端的数据埋点治理机制？](../by-domain/44-tech-governance.md#FB-44-SC-P-008)
- [FB-44-SC-P-009 如何设计前端架构评审流程？](../by-domain/44-tech-governance.md#FB-44-SC-P-009)

### 小程序（5 道）

- [FB-45-SC-P-007 小程序全局状态管理有哪些方案？如何选择？](../by-domain/45-mini-program.md#FB-45-SC-P-007)
- [FB-45-SC-P-008 微信小程序如何实现一个复杂的表单页面？](../by-domain/45-mini-program.md#FB-45-SC-P-008)
- [FB-45-SC-P-009 微信小程序如何做状态管理？](../by-domain/45-mini-program.md#FB-45-SC-P-009)
- [FB-45-SC-P-010 微信小程序如何实现支付功能？](../by-domain/45-mini-program.md#FB-45-SC-P-010)
- [FB-45-SC-P-011 微信小程序如何做版本更新处理？](../by-domain/45-mini-program.md#FB-45-SC-P-011)

### Flutter（1 道）

- [FB-47-SC-P-003 在现有原生 App 中嵌入 Flutter（Add-to-App）有哪些技术方案和挑战？](../by-domain/47-flutter.md#FB-47-SC-P-003)

### Electron（5 道）

- [FB-48-SC-P-007 Electron 跨平台兼容性如何处理？](../by-domain/48-electron.md#FB-48-SC-P-007)
- [FB-48-SC-P-008 Electron 应用的性能优化有哪些方向？](../by-domain/48-electron.md#FB-48-SC-P-008)
- [FB-48-SC-P-009 Electron 应用如何做进程间状态共享？](../by-domain/48-electron.md#FB-48-SC-P-009)
- [FB-48-SC-P-010 Electron 如何集成 WebRTC 或音视频能力？](../by-domain/48-electron.md#FB-48-SC-P-010)
- [FB-48-SC-P-011 Electron 应用如何做国际化（i18n）？](../by-domain/48-electron.md#FB-48-SC-P-011)

### 音视频前端（2 道）

- [FB-51-SC-P-022 如何实现一个支持多音轨切换的视频播放器？](../by-domain/51-multimedia.md#FB-51-SC-P-022)
- [FB-51-SC-P-023 如何在 Web 端实现音视频剪辑功能？](../by-domain/51-multimedia.md#FB-51-SC-P-023)

### 低代码 / 搭建（3 道）

- [FB-52-SC-P-005 如何设计一个低代码流程设计器？](../by-domain/52-low-code.md#FB-52-SC-P-005)
- [FB-52-SC-P-006 如何保证低代码生成的代码质量和可维护性？](../by-domain/52-low-code.md#FB-52-SC-P-006)
- [FB-52-SC-P-007 低代码平台如何支持多端渲染？](../by-domain/52-low-code.md#FB-52-SC-P-007)

### 行业特化（2 道）

- [FB-56-SC-P-004 电商实时数据大屏的技术方案](../by-domain/56-industry.md#FB-56-SC-P-004)
- [FB-56-SC-P-006 toB 复杂业务表单配置化方案](../by-domain/56-industry.md#FB-56-SC-P-006)

## 架构题（85 道）{#architect}

### JavaScript（1 道）

- [FB-01-SC-R-001 在低代码平台中，如何安全执行用户自定义的 JavaScript 逻辑？](../by-domain/01-javascript.md#FB-01-SC-R-001)

### TypeScript（1 道）

- [FB-02-SC-R-001 如何制定一个从 JavaScript 迁移到 TypeScript 的方案？](../by-domain/02-typescript.md#FB-02-SC-R-001)

### 浏览器原理（1 道）

- [FB-03-SC-R-001 如何设计浏览器端的前端监控与可观测性体系？](../by-domain/03-browser.md#FB-03-SC-R-001)

### Web 安全（2 道）

- [FB-05-SC-R-001 如何设计"零信任"视角下的前端安全架构？](../by-domain/05-security.md#FB-05-SC-R-001)
- [FB-05-SC-R-002 如何安全地集成第三方脚本、iframe 和广告？](../by-domain/05-security.md#FB-05-SC-R-002)

### HTML / CSS（1 道）

- [FB-06-SC-R-001 如何设计一个支持 RTL、暗黑模式、多尺寸的主题系统？](../by-domain/06-html-css.md#FB-06-SC-R-001)

### 数据结构与算法（5 道）

- [FB-08-SC-R-001 设计一个前端 LRU 缓存。](../by-domain/08-algorithms.md#FB-08-SC-R-001)
- [FB-08-SC-R-002 设计一个前端请求去重/合并系统。](../by-domain/08-algorithms.md#FB-08-SC-R-002)
- [FB-08-SC-R-003 设计一个前端任务调度器。](../by-domain/08-algorithms.md#FB-08-SC-R-003)
- [FB-08-SC-R-004 设计一个虚拟列表的算法方案。](../by-domain/08-algorithms.md#FB-08-SC-R-004)
- [FB-08-SC-R-005 设计一个 Undo/Redo 系统。](../by-domain/08-algorithms.md#FB-08-SC-R-005)

### 设计模式（3 道）

- [FB-09-SC-R-001 在设计大型前端组件库时，你会如何运用设计模式？](../by-domain/09-design-patterns.md#FB-09-SC-R-001)
- [FB-09-SC-R-002 如何将一个继承过深的组件体系重构为组合式架构？](../by-domain/09-design-patterns.md#FB-09-SC-R-002)
- [FB-09-SC-R-003 如何在大型前端项目中选择与应用设计模式？](../by-domain/09-design-patterns.md#FB-09-SC-R-003)

### 构建工具（5 道）

- [FB-10-SC-R-001 设计一个支持多环境、多团队的前端构建平台。](../by-domain/10-build-tools.md#FB-10-SC-R-001)
- [FB-10-SC-R-002 设计一个支持 A/B 测试的前端构建与发布方案](../by-domain/10-build-tools.md#FB-10-SC-R-002)
- [FB-10-SC-R-003 设计一个前端依赖治理与构建安全审计流程](../by-domain/10-build-tools.md#FB-10-SC-R-003)
- [FB-10-SC-R-010 多仓库/多团队统一构建规范与治理机制如何设计？](../by-domain/10-build-tools.md#FB-10-SC-R-010)
- [FB-10-SC-R-011 如何设计支持微前端的构建方案？](../by-domain/10-build-tools.md#FB-10-SC-R-011)

### Monorepo（1 道）

- [FB-11-SC-R-001 如何设计 Monorepo 的文档和示例站点？](../by-domain/11-monorepo.md#FB-11-SC-R-001)

### CI/CD（1 道）

- [FB-12-SC-R-001 如何设计 CI/CD 的灾难恢复方案？](../by-domain/12-ci-cd.md#FB-12-SC-R-001)

### 代码质量与测试（1 道）

- [FB-13-SC-R-001 如何设计全链路质量度量体系？](../by-domain/13-code-quality.md#FB-13-SC-R-001)

### 设计体系与组件库（6 道）

- [FB-14-SC-R-001 从 0 到 1 建设组件库，如何进行技术选型？](../by-domain/14-design-system.md#FB-14-SC-R-001)
- [FB-14-SC-R-002 如何从业务组件沉淀到通用组件库？](../by-domain/14-design-system.md#FB-14-SC-R-002)
- [FB-14-SC-R-003 如何平衡组件库的一致性与业务灵活性？](../by-domain/14-design-system.md#FB-14-SC-R-003)
- [FB-14-SC-R-004 组件库团队如何与产品、设计、业务团队协作？](../by-domain/14-design-system.md#FB-14-SC-R-004)
- [FB-14-SC-R-005 如何从设计系统沉淀业务设计语言？](../by-domain/14-design-system.md#FB-14-SC-R-005)
- [FB-14-SC-R-006 如何评估组件库的商业价值？](../by-domain/14-design-system.md#FB-14-SC-R-006)

### AI 工程化（4 道）

- [FB-18-SC-R-029 如何设计一个 Agent 系统？对比 ReAct 和 Plan-and-Execute](../by-domain/18-ai-engineering.md#FB-18-SC-R-029)
- [FB-18-SC-R-030 如何设计一个面向复杂表单的 AI 自动填充 Agent？](../by-domain/18-ai-engineering.md#FB-18-SC-R-030)
- [FB-18-SC-R-031 如何设计一个支持多人协作的 AI 白板系统？](../by-domain/18-ai-engineering.md#FB-18-SC-R-031)
- [FB-18-SC-R-061 设计一个跨端 AI Agent 系统](../by-domain/18-ai-engineering.md#FB-18-SC-R-061)

### 开发者体验（1 道）

- [FB-21-SC-R-001 如何为前端团队设计基于 GitHub Actions 与 Docker 的云端开发/CI 一体化环境](../by-domain/21-dx.md#FB-21-SC-R-001)

### 部署与 SRE（2 道）

- [FB-22-SC-R-001 在 Kubernetes 容器化场景下，如何为前端服务设计 Error Budget 与发布节奏？](../by-domain/22-deployment-sre.md#FB-22-SC-R-001)
- [FB-22-SC-R-002 Kubernetes 前端 Error Budget 与发布节奏](../by-domain/22-deployment-sre.md#FB-22-SC-R-002)

### 包管理与供应链安全（3 道）

- [FB-23-SC-R-026 从 0 开始设计一个 Monorepo 包管理方案](../by-domain/23-package-supply-chain.md#FB-23-SC-R-026)
- [FB-23-SC-R-029 设计一个依赖漏洞应急响应流程](../by-domain/23-package-supply-chain.md#FB-23-SC-R-029)
- [FB-23-SC-R-030 如何设计前端构建产物供应链安全方案？](../by-domain/23-package-supply-chain.md#FB-23-SC-R-030)

### 系统架构设计（3 道）

- [FB-25-SC-R-003 设计一个大型电商活动搭建平台的前端架构](../by-domain/25-system-architecture.md#FB-25-SC-R-003)
- [FB-25-SC-R-011 设计一个跨团队协作的组件共建与治理体系](../by-domain/25-system-architecture.md#FB-25-SC-R-011)
- [FB-25-SC-R-012 如果你发现一个项目的架构严重影响了业务发展，但重写成本极高，你会怎么做？](../by-domain/25-system-architecture.md#FB-25-SC-R-012)

### 微前端（2 道）

- [FB-26-SC-R-001 微前端和 Monorepo 各适合什么场景？可以同时使用吗？](../by-domain/26-micro-frontend.md#FB-26-SC-R-001)
- [FB-26-SC-R-002 如果未来浏览器原生支持更强大的应用隔离机制，微前端框架会消失吗？](../by-domain/26-micro-frontend.md#FB-26-SC-R-002)

### 性能工程（1 道）

- [FB-27-SC-R-005 如何设计 CDN 缓存与边缘计算架构来优化前端性能？](../by-domain/27-performance.md#FB-27-SC-R-005)

### 质量保障（3 道）

- [FB-28-SC-R-002 如果团队完全没有测试，你会如何推动测试落地？](../by-domain/28-quality.md#FB-28-SC-R-002)
- [FB-28-SC-R-003 设计一个前端质量度量体系](../by-domain/28-quality.md#FB-28-SC-R-003)
- [FB-28-SC-R-004 设计一个前端交付质量保障平台](../by-domain/28-quality.md#FB-28-SC-R-004)

### 数据与状态管理（3 道）

- [FB-29-SC-R-027 设计一个高并发的购物车状态管理方案](../by-domain/29-data-state.md#FB-29-SC-R-027)
- [FB-29-SC-R-028 如何设计多端状态同步方案（Web、小程序、App）？](../by-domain/29-data-state.md#FB-29-SC-R-028)
- [FB-29-SC-R-029 设计一个前端实时协作的状态系统](../by-domain/29-data-state.md#FB-29-SC-R-029)

### 可观测性（2 道）

- [FB-30-SC-R-029 如何在大型前端工程中平衡监控覆盖度与性能开销？](../by-domain/30-observability.md#FB-30-SC-R-029)
- [FB-30-SC-R-030 设计前端监控数据平台架构](../by-domain/30-observability.md#FB-30-SC-R-030)

### Serverless / Edge（1 道）

- [FB-35-SC-R-001 设计一个 Serverless 实时数据处理前端展示](../by-domain/35-serverless-edge.md#FB-35-SC-R-001)

### 前端数据工程（1 道）

- [FB-36-SC-R-001 设计一个前端自助分析平台](../by-domain/36-data-engineering.md#FB-36-SC-R-001)

### 团队领导力（3 道）

- [FB-38-SC-R-003 业务扩张期，如何通过团队结构升级支撑多产品线并行？](../by-domain/38-team.md#FB-38-SC-R-003)
- [FB-38-SC-R-007 两个子团队各自为政、重复造轮子，如何打破壁垒建立共享平台？](../by-domain/38-team.md#FB-38-SC-R-007)
- [FB-38-SC-R-008 作为技术 VP / 前端负责人，你如何规划前端团队未来 1-3 年的技术战略？](../by-domain/38-team.md#FB-38-SC-R-008)

### 技术战略（2 道）

- [FB-39-SC-R-005 技术战略落地失败时，如何进行复盘与调整？](../by-domain/39-strategy.md#FB-39-SC-R-005)
- [FB-39-SC-R-006 全球化产品的前端技术战略应包含哪些关键要素？](../by-domain/39-strategy.md#FB-39-SC-R-006)

### 项目管理（1 道）

- [FB-41-SC-R-005 项目交付后，如何量化前端项目对业务的实际价值？](../by-domain/41-project-management.md#FB-41-SC-R-005)

### 技术品牌（1 道）

- [FB-43-SC-R-005 如果公司决定 All-in 开源，前端团队应该如何制定 3 年技术品牌路线图？](../by-domain/43-tech-branding.md#FB-43-SC-R-005)

### 技术治理（1 道）

- [FB-44-SC-R-001 发生安全合规事件时，前端团队应如何应急响应？](../by-domain/44-tech-governance.md#FB-44-SC-R-001)

### 小程序（2 道）

- [FB-45-SC-R-004 小程序 SEO / 搜索优化和内容索引方案如何设计？](../by-domain/45-mini-program.md#FB-45-SC-R-004)
- [FB-45-SC-R-005 如何设计小程序的用户留存、分享裂变和运营增长方案？](../by-domain/45-mini-program.md#FB-45-SC-R-005)

### Flutter（5 道）

- [FB-47-SC-R-004 Flutter Web 和桌面端（Windows/macOS/Linux）支持有哪些关键考虑？](../by-domain/47-flutter.md#FB-47-SC-R-004)
- [FB-47-SC-R-005 Flutter 大型项目如何组织代码架构？](../by-domain/47-flutter.md#FB-47-SC-R-005)
- [FB-47-SC-R-006 Flutter 跨平台开发中如何处理平台差异？](../by-domain/47-flutter.md#FB-47-SC-R-006)
- [FB-47-SC-R-007 Flutter 项目中如何做状态管理选型？](../by-domain/47-flutter.md#FB-47-SC-R-007)
- [FB-47-SC-R-008 Flutter 应用的测试策略如何设计？](../by-domain/47-flutter.md#FB-47-SC-R-008)

### Electron（1 道）

- [FB-48-SC-R-005 如何设计多窗口/多标签 Electron 应用的状态共享方案？](../by-domain/48-electron.md#FB-48-SC-R-005)

### WebAssembly（7 道）

- [FB-49-SC-R-001 如何设计一个前端图像处理系统，引入 WebAssembly 进行计算加速？](../by-domain/49-webassembly.md#FB-49-SC-R-001)
- [FB-49-SC-R-002 设计一个浏览器端视频编解码方案，WebAssembly 扮演什么角色？](../by-domain/49-webassembly.md#FB-49-SC-R-002)
- [FB-49-SC-R-003 如何在大型前端项目中组织 WASM 模块的构建、加载与版本管理？](../by-domain/49-webassembly.md#FB-49-SC-R-003)
- [FB-49-SC-R-004 WebAssembly 在游戏引擎/WebGL 渲染管线中如何落地？](../by-domain/49-webassembly.md#FB-49-SC-R-004)
- [FB-49-SC-R-005 AI/ML 模型前端推理方案中，WASM 与 WebGPU/WebGL 如何协作？](../by-domain/49-webassembly.md#FB-49-SC-R-005)
- [FB-49-SC-R-006 设计一个基于 WebAssembly 的浏览器端图片编辑器架构。](../by-domain/49-webassembly.md#FB-49-SC-R-006)
- [FB-49-SC-R-007 WebAssembly 未来可能如何改变前端开发？](../by-domain/49-webassembly.md#FB-49-SC-R-007)

### WebGPU / 图形学（4 道）

- [FB-50-SC-R-025 如何优化一个包含百万级对象的大型 3D 场景？](../by-domain/50-webgpu-graphics.md#FB-50-SC-R-025)
- [FB-50-SC-R-030 如何为一个跨平台 3D 可视化产品选择 WebGPU 与 Native 图形方案？](../by-domain/50-webgpu-graphics.md#FB-50-SC-R-030)
- [FB-50-SC-R-031 设计一个基于 WebGPU 的浏览器端 3D 数据可视化引擎。](../by-domain/50-webgpu-graphics.md#FB-50-SC-R-031)
- [FB-50-SC-R-032 WebGPU 的未来发展趋势是什么？](../by-domain/50-webgpu-graphics.md#FB-50-SC-R-032)

### 音视频前端（1 道）

- [FB-51-SC-R-028 如何实现跨浏览器的统一媒体录制方案？](../by-domain/51-multimedia.md#FB-51-SC-R-028)

### 低代码 / 搭建（3 道）

- [FB-52-SC-R-001 低代码平台与 ProCode 开发的边界在哪里？](../by-domain/52-low-code.md#FB-52-SC-R-001)
- [FB-52-SC-R-002 设计一个可扩展的低代码组件库体系。](../by-domain/52-low-code.md#FB-52-SC-R-002)
- [FB-52-SC-R-003 低代码平台的常见陷阱有哪些？如何避免？](../by-domain/52-low-code.md#FB-52-SC-R-003)
