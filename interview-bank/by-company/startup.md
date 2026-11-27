# 按公司类型：创业公司（Startup）

> **定位**：面向创业公司/中小团队前端岗位的备考视图。
> "风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重，非官方题库。
> 共收录 **75** 道题（基础 30 / 进阶 30 / 深入 12 / 架构 3），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = JavaScript、构建工具、跨端技术、Node.js / BFF、部署与 SRE、小程序、低代码 / 搭建、开发者体验；题型 = CD（手写代码题）、CO（概念题）、EN（工程化题）、SC（场景设计题）、PE（性能优化题）；难度配比 ≈ 基础 30 / 进阶 30 / 深入 12 / 架构 3；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 风格说明

公开面经中公认的创业公司面试特点：重**全栈广度与快速上手**，常见"一人多岗"（前端兼 Node、兼部署运维）；爱考**从 0 到 1 的搭建能力**（脚手架、CI/CD、跨端、低代码）；看重实际产出与学习速度，算法权重普遍低于大厂。


## 基础题（30 道）{#basic}

### JavaScript（4 道）

- [FB-01-CD-B-002 用 ES6+ 实现对象/数组的浅拷贝与合并，并比较 `Object.assign` 与展开运算符的区别。](../by-domain/01-javascript.md#FB-01-CD-B-002)
- [FB-01-CD-B-005 手写一个 promisify 函数，把回调风格（error-first）的函数转换成返回 Promise 的函数。](../by-domain/01-javascript.md#FB-01-CD-B-005)
- [FB-01-CO-B-001 JavaScript 有哪些数据类型？如何区分原始类型和引用类型？](../by-domain/01-javascript.md#FB-01-CO-B-001)
- [FB-01-CO-B-002 什么是变量提升？`let`、`const`、`var` 的区别？](../by-domain/01-javascript.md#FB-01-CO-B-002)

### 构建工具（4 道）

- [FB-10-CO-B-001 常见前端构建工具 Webpack、Vite、Rollup 有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-B-001)
- [FB-10-CO-B-002 什么是 Loader 和 Plugin？它们有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-B-002)
- [FB-10-CO-B-003 什么是 Tree Shaking？什么条件下能生效？](../by-domain/10-build-tools.md#FB-10-CO-B-003)
- [FB-10-CO-B-004 什么是 HMR？在开发环境中有什么好处？](../by-domain/10-build-tools.md#FB-10-CO-B-004)

### 跨端技术（4 道）

- [FB-17-CO-B-001 什么是跨端开发？与原生开发相比有哪些优缺点？](../by-domain/17-cross-platform.md#FB-17-CO-B-001)
- [FB-17-CO-B-002 常见的跨端方案可以分为哪几类？各有什么代表技术？](../by-domain/17-cross-platform.md#FB-17-CO-B-002)
- [FB-17-CO-B-003 小程序的运行机制是什么？为什么会有逻辑层和渲染层分离？](../by-domain/17-cross-platform.md#FB-17-CO-B-003)
- [FB-17-CO-B-004 小程序的页面生命周期有哪些？App 生命周期呢？](../by-domain/17-cross-platform.md#FB-17-CO-B-004)

### Node.js / BFF（4 道）

- [FB-19-CO-B-001 Node.js 的事件循环是什么？它和浏览器事件循环有什么区别？](../by-domain/19-node-bff.md#FB-19-CO-B-001)
- [FB-19-CO-B-002 CommonJS 和 ES Module 有什么区别？Node.js 中如何混用？](../by-domain/19-node-bff.md#FB-19-CO-B-002)
- [FB-19-CO-B-004 Node.js 的 Stream 有哪些类型？各适用于什么场景？](../by-domain/19-node-bff.md#FB-19-CO-B-004)
- [FB-19-CO-B-005 Promise、async/await 和回调函数有什么区别？Node.js 中如何处理异步错误？](../by-domain/19-node-bff.md#FB-19-CO-B-005)

### 开发者体验（4 道）

- [FB-21-CO-B-001 什么是开发者体验（DX），它和用户体验（UX）有什么关系？](../by-domain/21-dx.md#FB-21-CO-B-001)
- [FB-21-CO-B-003 Monorepo 和 Multirepo 在开发者体验上有什么差异？](../by-domain/21-dx.md#FB-21-CO-B-003)
- [FB-21-CO-B-004 ESLint 和 Prettier 的分工是什么？为什么要在项目里同时配置？](../by-domain/21-dx.md#FB-21-CO-B-004)
- [FB-21-CO-B-070 什么是技术债？它与开发者体验有什么关系？](../by-domain/21-dx.md#FB-21-CO-B-070)

### 部署与 SRE（4 道）

- [FB-22-CO-B-001 什么是 CI/CD？前端 CI/CD 流水线通常包含哪些阶段？](../by-domain/22-deployment-sre.md#FB-22-CO-B-001)
- [FB-22-CO-B-002 滚动部署、蓝绿部署、金丝雀部署、红黑部署有什么区别？](../by-domain/22-deployment-sre.md#FB-22-CO-B-002)
- [FB-22-CO-B-003 CDN 是什么？在前端部署中起什么作用？](../by-domain/22-deployment-sre.md#FB-22-CO-B-003)
- [FB-22-CO-B-004 HTTP 缓存与 CDN 缓存有什么区别？如何刷新缓存？](../by-domain/22-deployment-sre.md#FB-22-CO-B-004)

### 小程序（3 道）

- [FB-45-CO-B-001 什么是小程序？它与 H5 / WebView 应用有什么区别？](../by-domain/45-mini-program.md#FB-45-CO-B-001)
- [FB-45-CO-B-002 微信小程序的项目结构和主要文件类型有哪些？](../by-domain/45-mini-program.md#FB-45-CO-B-002)
- [FB-45-CO-B-003 小程序的 MVVM 数据绑定原理是什么？](../by-domain/45-mini-program.md#FB-45-CO-B-003)

### 低代码 / 搭建（3 道）

- [FB-52-CO-B-001 低代码（Low-Code）和无代码（No-Code）有什么区别？](../by-domain/52-low-code.md#FB-52-CO-B-001)
- [FB-52-CO-B-002 什么是搭建协议（Schema）？它在低代码平台中起什么作用？](../by-domain/52-low-code.md#FB-52-CO-B-002)
- [FB-52-CO-B-003 低代码平台的组件物料一般由哪些部分组成？](../by-domain/52-low-code.md#FB-52-CO-B-003)


## 进阶题（30 道）{#advanced}

### JavaScript（4 道）

- [FB-01-CD-A-001 手写 `call`、`apply`、`bind`。](../by-domain/01-javascript.md#FB-01-CD-A-001)
- [FB-01-CD-A-002 手写一个深拷贝函数。](../by-domain/01-javascript.md#FB-01-CD-A-002)
- [FB-01-CD-A-003 手写 Promise.all。](../by-domain/01-javascript.md#FB-01-CD-A-003)
- [FB-01-CD-A-004 手写一个防抖（debounce）函数。](../by-domain/01-javascript.md#FB-01-CD-A-004)

### 构建工具（4 道）

- [FB-10-CO-A-001 请描述 Webpack 的完整构建流程。](../by-domain/10-build-tools.md#FB-10-CO-A-001)
- [FB-10-CO-A-002 Vite 为什么快？开发环境和生产环境构建有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-A-002)
- [FB-10-CO-A-005 Bundle Splitting 和 Code Splitting 有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-A-005)
- [FB-10-CO-A-006 esbuild、SWC、Rspack 是什么？为什么比传统工具快？](../by-domain/10-build-tools.md#FB-10-CO-A-006)

### 跨端技术（4 道）

- [FB-17-CO-A-008 Taro 和 UniApp 有什么异同？各自适合什么场景？](../by-domain/17-cross-platform.md#FB-17-CO-A-008)
- [FB-17-PE-A-009 小程序有哪些常见的性能优化手段？](../by-domain/17-cross-platform.md#FB-17-PE-A-009)
- [FB-17-PE-A-039 跨端应用的首屏加载可以从哪些方面优化？](../by-domain/17-cross-platform.md#FB-17-PE-A-039)
- [FB-17-PE-A-047 React Native 长列表如何优化性能？](../by-domain/17-cross-platform.md#FB-17-PE-A-047)

### Node.js / BFF（4 道）

- [FB-19-CO-A-011 Node.js 中进程和线程有什么区别？cluster 模块的作用是什么？](../by-domain/19-node-bff.md#FB-19-CO-A-011)
- [FB-19-CO-A-012 RESTful、GraphQL 和 tRPC 各有什么优缺点？如何选择？](../by-domain/19-node-bff.md#FB-19-CO-A-012)
- [FB-19-CO-A-013 Redis 缓存有哪些使用策略？如何应对缓存穿透、击穿、雪崩？](../by-domain/19-node-bff.md#FB-19-CO-A-013)
- [FB-19-CO-A-039 如何为 BFF 下游接口设计超时与重试机制？](../by-domain/19-node-bff.md#FB-19-CO-A-039)

### 开发者体验（4 道）

- [FB-21-CO-A-017 Cypress 与 Playwright 在端到端测试架构与 DX 上有哪些核心区别](../by-domain/21-dx.md#FB-21-CO-A-017)
- [FB-21-EN-A-010 如何利用 pnpm workspace + Turborepo 提升 Monorepo 的构建和安装速度？](../by-domain/21-dx.md#FB-21-EN-A-010)
- [FB-21-EN-A-012 如何配置 Git Hooks 自动化代码检查？请给出 .lintstagedrc 和 Husky 的示例。](../by-domain/21-dx.md#FB-21-EN-A-012)
- [FB-21-EN-A-015 如何度量 CI pipeline 的反馈速度？有哪些常见瓶颈和优化手段？](../by-domain/21-dx.md#FB-21-EN-A-015)

### 部署与 SRE（4 道）

- [FB-22-CO-A-014 SLI、SLO、SLA 分别是什么？请结合前端场景举例](../by-domain/22-deployment-sre.md#FB-22-CO-A-014)
- [FB-22-CO-A-015 可观测性三大支柱（日志/指标/链路）在前端如何落地？](../by-domain/22-deployment-sre.md#FB-22-CO-A-015)
- [FB-22-CO-A-018 如何设计前端灰度放量策略？](../by-domain/22-deployment-sre.md#FB-22-CO-A-018)
- [FB-22-CO-A-019 如何设计前端回滚策略？](../by-domain/22-deployment-sre.md#FB-22-CO-A-019)

### 小程序（3 道）

- [FB-45-CO-A-001 小程序的双线程模型是什么？为什么采用这种架构？](../by-domain/45-mini-program.md#FB-45-CO-A-001)
- [FB-45-CO-A-002 JSBridge 在小程序中如何工作？有哪些通信方式？](../by-domain/45-mini-program.md#FB-45-CO-A-002)
- [FB-45-CO-A-006 小程序自定义组件间的数据传递和事件通信方式有哪些？](../by-domain/45-mini-program.md#FB-45-CO-A-006)

### 低代码 / 搭建（3 道）

- [FB-52-CO-A-001 低代码平台中的事件与动作编排机制是如何工作的？](../by-domain/52-low-code.md#FB-52-CO-A-001)
- [FB-52-CO-A-002 低代码表单设计器中的关键技术点有哪些？](../by-domain/52-low-code.md#FB-52-CO-A-002)
- [FB-52-CO-A-004 什么是低代码/无代码平台？它们的主要价值是什么？](../by-domain/52-low-code.md#FB-52-CO-A-004)


## 深入题（12 道）{#proficient}

### JavaScript（2 道）

- [FB-01-CD-P-002 手写一个 LRU Cache。](../by-domain/01-javascript.md#FB-01-CD-P-002)
- [FB-01-CO-P-001 解释 V8 的垃圾回收机制。](../by-domain/01-javascript.md#FB-01-CO-P-001)

### 构建工具（2 道）

- [FB-10-CO-P-001 Webpack Module Federation 的原理是什么？解决了什么问题？](../by-domain/10-build-tools.md#FB-10-CO-P-001)
- [FB-10-CO-P-002 Tree Shaking 的底层原理是什么？为什么有时会失效？](../by-domain/10-build-tools.md#FB-10-CO-P-002)

### 跨端技术（2 道）

- [FB-17-PE-P-056 跨端应用的包体积优化有哪些深入手段？](../by-domain/17-cross-platform.md#FB-17-PE-P-056)
- [FB-17-PE-P-057 跨端应用包体积优化有哪些深入手段？](../by-domain/17-cross-platform.md#FB-17-PE-P-057)

### Node.js / BFF（2 道）

- [FB-19-CD-P-018 请手写一个简版 Koa 洋葱圈中间件模型](../by-domain/19-node-bff.md#FB-19-CD-P-018)
- [FB-19-CO-P-019 Node.js 的内存管理是怎样的？如何排查内存泄漏？](../by-domain/19-node-bff.md#FB-19-CO-P-019)

### 开发者体验（1 道）

- [FB-21-CO-P-001 Webpack 构建过程的可观测性指标有哪些？如何通过 stats 与 telemetry 实现](../by-domain/21-dx.md#FB-21-CO-P-001)

### 部署与 SRE（1 道）

- [FB-22-CO-P-022 如何设计前端监控告警体系？](../by-domain/22-deployment-sre.md#FB-22-CO-P-022)

### 小程序（1 道）

- [FB-45-PE-P-002 小程序启动性能优化和白屏优化有哪些方案？](../by-domain/45-mini-program.md#FB-45-PE-P-002)

### 低代码 / 搭建（1 道）

- [FB-52-CO-P-003 低代码平台的出码（Code Generation）和二次开发如何设计？](../by-domain/52-low-code.md#FB-52-CO-P-003)


## 架构题（3 道）{#architect}

### JavaScript（1 道）

- [FB-01-SC-R-001 在低代码平台中，如何安全执行用户自定义的 JavaScript 逻辑？](../by-domain/01-javascript.md#FB-01-SC-R-001)

### 构建工具（1 道）

- [FB-10-CO-R-006 前端构建体系的演进路线应如何规划？](../by-domain/10-build-tools.md#FB-10-CO-R-006)

### Node.js / BFF（1 道）

- [FB-19-EN-R-030 Node.js 服务如何做容器化部署与 CI/CD？](../by-domain/19-node-bff.md#FB-19-EN-R-030)
