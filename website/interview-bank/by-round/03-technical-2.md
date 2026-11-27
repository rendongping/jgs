# 按面试轮次：二面 · 项目与原理（Technical Round 2）

> **定位**：面向第二轮技术面试的刷题视图。
> 共收录 **80** 道题（基础 5 / 进阶 55 / 深入 20 / 架构 0），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = React、Vue、构建工具、系统架构设计、性能工程、数据与状态管理、微前端、代码质量与测试、Node.js / BFF、可观测性；题型 = FS（框架原理题）、SC（场景设计题）、PE（性能优化题）、EN（工程化题）、CO（概念题）；难度配比 ≈ 基础 5 / 进阶 55 / 深入 20 / 架构 0；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 本轮考察重点

二面公认进入**深入与原理层**：框架原理与源码（React/Vue）、**项目经历深挖**（为什么这么设计、遇到什么坑、如何衡量结果）、场景设计题增多；考察的是"用过"背后的"理解"与项目真实性。


## 基础题（5 道）{#basic}

### 构建工具（1 道）

- [FB-10-CO-B-001 常见前端构建工具 Webpack、Vite、Rollup 有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-B-001)

### 代码质量与测试（1 道）

- [FB-13-CO-B-001 ESLint 和 Prettier 有什么区别？能否只用一个？](../by-domain/13-code-quality.md#FB-13-CO-B-001)

### React（1 道）

- [FB-15-CO-B-001 什么是 JSX？它和 HTML 有什么区别？](../by-domain/15-react.md#FB-15-CO-B-001)

### Vue（1 道）

- [FB-16-CO-B-001 Vue 2 和 Vue 3 有哪些核心区别？](../by-domain/16-vue.md#FB-16-CO-B-001)

### Node.js / BFF（1 道）

- [FB-19-CO-B-001 Node.js 的事件循环是什么？它和浏览器事件循环有什么区别？](../by-domain/19-node-bff.md#FB-19-CO-B-001)


## 进阶题（55 道）{#advanced}

### 构建工具（6 道）

- [FB-10-CO-A-001 请描述 Webpack 的完整构建流程。](../by-domain/10-build-tools.md#FB-10-CO-A-001)
- [FB-10-CO-A-002 Vite 为什么快？开发环境和生产环境构建有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-A-002)
- [FB-10-CO-A-005 Bundle Splitting 和 Code Splitting 有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-A-005)
- [FB-10-CO-A-006 esbuild、SWC、Rspack 是什么？为什么比传统工具快？](../by-domain/10-build-tools.md#FB-10-CO-A-006)
- [FB-10-CO-A-007 Webpack optimization 中 usedExports、sideEffects、minimize 如何配合 Tree Shaking？](../by-domain/10-build-tools.md#FB-10-CO-A-007)
- [FB-10-CO-A-008 Vite 的插件机制与 Rollup 插件有什么关系？](../by-domain/10-build-tools.md#FB-10-CO-A-008)

### 代码质量与测试（6 道）

- [FB-13-CO-A-001 Vitest 和 Jest 有什么主要区别？](../by-domain/13-code-quality.md#FB-13-CO-A-001)
- [FB-13-CO-A-002 Playwright 和 Cypress 各有什么优劣？如何选择？](../by-domain/13-code-quality.md#FB-13-CO-A-002)
- [FB-13-CO-A-004 代码审查（Code Review）时你通常关注哪些方面？](../by-domain/13-code-quality.md#FB-13-CO-A-004)
- [FB-13-CO-A-015 为什么测试必须是 Deterministic（确定性的）？](../by-domain/13-code-quality.md#FB-13-CO-A-015)
- [FB-13-EN-A-001 如何配置 lint-staged + Husky 实现提交前只检查本次修改？](../by-domain/13-code-quality.md#FB-13-EN-A-001)
- [FB-13-EN-A-011 如何设计前端代码 review 流程？](../by-domain/13-code-quality.md#FB-13-EN-A-011)

### React（6 道）

- [FB-15-CO-A-009 useEffect 的依赖数组应该怎么写？清理函数什么时候执行？](../by-domain/15-react.md#FB-15-CO-A-009)
- [FB-15-CO-A-010 useMemo 和 useCallback 有什么区别？什么时候应该使用？](../by-domain/15-react.md#FB-15-CO-A-010)
- [FB-15-CO-A-011 React.memo 是什么？什么时候使用？](../by-domain/15-react.md#FB-15-CO-A-011)
- [FB-15-CO-A-012 Context API 解决了什么问题？有什么性能陷阱？](../by-domain/15-react.md#FB-15-CO-A-012)
- [FB-15-CO-A-013 Refs 在 React 中有什么作用？forwardRef 和 useImperativeHandle 怎么用？](../by-domain/15-react.md#FB-15-CO-A-013)
- [FB-15-CO-A-039 useReducer 和 useState 有什么区别？](../by-domain/15-react.md#FB-15-CO-A-039)

### Vue（6 道）

- [FB-16-CO-A-009 Vue 3 的响应式 API 有哪些？ref 和 reactive 有什么区别？](../by-domain/16-vue.md#FB-16-CO-A-009)
- [FB-16-CO-A-010 watch 和 watchEffect 有什么区别？](../by-domain/16-vue.md#FB-16-CO-A-010)
- [FB-16-CO-A-011 provide 和 inject 是什么？有什么注意事项？](../by-domain/16-vue.md#FB-16-CO-A-011)
- [FB-16-CO-A-012 Vue 3 的生命周期钩子有哪些？Composition API 中如何使用？](../by-domain/16-vue.md#FB-16-CO-A-012)
- [FB-16-CO-A-013 Vue 的 nextTick 是什么？什么时候需要使用？](../by-domain/16-vue.md#FB-16-CO-A-013)
- [FB-16-CO-A-016 Vuex 和 Pinia 有什么区别？新项目该选哪个？](../by-domain/16-vue.md#FB-16-CO-A-016)

### Node.js / BFF（6 道）

- [FB-19-CO-A-011 Node.js 中进程和线程有什么区别？cluster 模块的作用是什么？](../by-domain/19-node-bff.md#FB-19-CO-A-011)
- [FB-19-CO-A-012 RESTful、GraphQL 和 tRPC 各有什么优缺点？如何选择？](../by-domain/19-node-bff.md#FB-19-CO-A-012)
- [FB-19-CO-A-013 Redis 缓存有哪些使用策略？如何应对缓存穿透、击穿、雪崩？](../by-domain/19-node-bff.md#FB-19-CO-A-013)
- [FB-19-CO-A-039 如何为 BFF 下游接口设计超时与重试机制？](../by-domain/19-node-bff.md#FB-19-CO-A-039)
- [FB-19-CO-A-040 什么是熔断、限流、降级？在 BFF 中如何落地？](../by-domain/19-node-bff.md#FB-19-CO-A-040)
- [FB-19-CO-A-049 Node.js 中如何设计 RESTful API 的错误处理？](../by-domain/19-node-bff.md#FB-19-CO-A-049)

### 系统架构设计（5 道）

- [FB-25-CO-A-008 微前端有哪些实现方式？各自的优缺点是什么？](../by-domain/25-system-architecture.md#FB-25-CO-A-008)
- [FB-25-CO-A-013 模块化、组件化、服务化之间有什么区别与联系？](../by-domain/25-system-architecture.md#FB-25-CO-A-013)
- [FB-25-CO-A-021 MVC、MVVM、MVP、MVI 的取舍与前端映射](../by-domain/25-system-architecture.md#FB-25-CO-A-021)
- [FB-25-CO-A-026 什么是金丝雀发布，前端如何实现](../by-domain/25-system-architecture.md#FB-25-CO-A-026)
- [FB-25-EN-A-015 如何设计前端项目的 CI/CD 流水线](../by-domain/25-system-architecture.md#FB-25-EN-A-015)

### 微前端（5 道）

- [FB-26-CO-A-011 Module Federation 的共享依赖机制是如何工作的？](../by-domain/26-micro-frontend.md#FB-26-CO-A-011)
- [FB-26-CO-A-019 微前端与 iframe 的区别与取舍](../by-domain/26-micro-frontend.md#FB-26-CO-A-019)
- [FB-26-CO-A-020 微前端的样式隔离方案有哪些](../by-domain/26-micro-frontend.md#FB-26-CO-A-020)
- [FB-26-CO-A-021 Qiankun 与 Module Federation 的主要区别](../by-domain/26-micro-frontend.md#FB-26-CO-A-021)
- [FB-26-EN-A-014 微前端如何实现子应用独立部署？公共路径和资源加载要注意什么？](../by-domain/26-micro-frontend.md#FB-26-EN-A-014)

### 性能工程（5 道）

- [FB-27-CO-A-008 SSR、SSG、ISR 有什么区别？各自适合什么场景？](../by-domain/27-performance.md#FB-27-CO-A-008)
- [FB-27-CO-A-013 Core Web Vitals 指标含义与优化](../by-domain/27-performance.md#FB-27-CO-A-013)
- [FB-27-CO-A-014 HTTP 缓存策略在前端的使用](../by-domain/27-performance.md#FB-27-CO-A-014)
- [FB-27-CO-A-015 SSR 与 CSR 的性能权衡](../by-domain/27-performance.md#FB-27-CO-A-015)
- [FB-27-PE-A-001 如何优化 LCP（Largest Contentful Paint）？](../by-domain/27-performance.md#FB-27-PE-A-001)

### 数据与状态管理（5 道）

- [FB-29-CO-A-009 SWR 缓存策略是什么？stale-while-revalidate 如何在前端应用？](../by-domain/29-data-state.md#FB-29-CO-A-009)
- [FB-29-CO-A-010 前端缓存失效策略有哪些？如何选择？](../by-domain/29-data-state.md#FB-29-CO-A-010)
- [FB-29-CO-A-011 乐观更新是什么？适用场景和风险有哪些？](../by-domain/29-data-state.md#FB-29-CO-A-011)
- [FB-29-CO-A-015 数据一致性在前端有哪些常见问题？如何处理？](../by-domain/29-data-state.md#FB-29-CO-A-015)
- [FB-29-CO-A-018 Redux 与 MobX 的设计哲学差异](../by-domain/29-data-state.md#FB-29-CO-A-018)

### 可观测性（5 道）

- [FB-30-CO-A-010 Sentry 的 issue、event、release、source map 之间是什么关系？](../by-domain/30-observability.md#FB-30-CO-A-010)
- [FB-30-CO-A-013 什么是 OpenTelemetry？它在前端链路追踪中扮演什么角色？](../by-domain/30-observability.md#FB-30-CO-A-013)
- [FB-30-CO-A-015 SLI、SLO、SLA 有什么区别？请给前端示例。](../by-domain/30-observability.md#FB-30-CO-A-015)
- [FB-30-CO-A-017 RUM 与 Synthetic 监控的区别](../by-domain/30-observability.md#FB-30-CO-A-017)
- [FB-30-EN-A-012 如何设计一个前端日志采集 SDK？](../by-domain/30-observability.md#FB-30-EN-A-012)


## 深入题（20 道）{#proficient}

### 构建工具（2 道）

- [FB-10-CO-P-001 Webpack Module Federation 的原理是什么？解决了什么问题？](../by-domain/10-build-tools.md#FB-10-CO-P-001)
- [FB-10-CO-P-002 Tree Shaking 的底层原理是什么？为什么有时会失效？](../by-domain/10-build-tools.md#FB-10-CO-P-002)

### 代码质量与测试（2 道）

- [FB-13-CO-P-007 使用 React Testing Library 测试组件时应避免哪些反模式？](../by-domain/13-code-quality.md#FB-13-CO-P-007)
- [FB-13-EN-P-001 如何在 CI/CD 流程中设计前端测试流水线？](../by-domain/13-code-quality.md#FB-13-EN-P-001)

### React（2 道）

- [FB-15-FS-P-018 React Fiber 架构解决了什么问题？请简述它的两个阶段。](../by-domain/15-react.md#FB-15-FS-P-018)
- [FB-15-FS-P-019 setState 是异步还是同步的？React 18 的自动批量更新有什么变化？](../by-domain/15-react.md#FB-15-FS-P-019)

### Vue（2 道）

- [FB-16-CO-P-022 `script setup` 解决了什么问题？defineProps、defineEmits、defineExpose 怎么用？](../by-domain/16-vue.md#FB-16-CO-P-022)
- [FB-16-FS-P-018 Vue 3 的响应式原理是什么？为什么用 Proxy 替代 Object.defineProperty？](../by-domain/16-vue.md#FB-16-FS-P-018)

### Node.js / BFF（2 道）

- [FB-19-CO-P-019 Node.js 的内存管理是怎样的？如何排查内存泄漏？](../by-domain/19-node-bff.md#FB-19-CO-P-019)
- [FB-19-CO-P-022 微服务之间有哪些通信模式？分布式事务如何解决？](../by-domain/19-node-bff.md#FB-19-CO-P-022)

### 系统架构设计（2 道）

- [FB-25-CO-P-012 什么是数据一致性？前端如何保证最终一致性？](../by-domain/25-system-architecture.md#FB-25-CO-P-012)
- [FB-25-SC-P-011 设计一个前端权限架构（RBAC/ABAC）](../by-domain/25-system-architecture.md#FB-25-SC-P-011)

### 微前端（2 道）

- [FB-26-CO-P-001 微前端有哪些常见陷阱？如何避免？](../by-domain/26-micro-frontend.md#FB-26-CO-P-001)
- [FB-26-CO-P-003 Module Federation 的工作原理](../by-domain/26-micro-frontend.md#FB-26-CO-P-003)

### 性能工程（2 道）

- [FB-27-PE-P-015 如何优化大型列表渲染性能](../by-domain/27-performance.md#FB-27-PE-P-015)
- [FB-27-PE-P-016 如何减少 JavaScript 执行时间](../by-domain/27-performance.md#FB-27-PE-P-016)

### 数据与状态管理（2 道）

- [FB-29-CO-P-020 乐观更新和悲观更新如何选择？如何处理失败回滚？](../by-domain/29-data-state.md#FB-29-CO-P-020)
- [FB-29-CO-P-026 集中式状态与局部状态的边界](../by-domain/29-data-state.md#FB-29-CO-P-026)

### 可观测性（2 道）

- [FB-30-CO-P-018 分布式链路追踪的核心概念是什么？](../by-domain/30-observability.md#FB-30-CO-P-018)
- [FB-30-PE-P-019 如何基于 Web Vitals + Performance API 做首屏/交互性能监控？](../by-domain/30-observability.md#FB-30-PE-P-019)
