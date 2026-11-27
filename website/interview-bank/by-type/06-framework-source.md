# 按题型：框架原理题

> **筛选逻辑**：仅收录题型代码为 **FS（框架原理题）** 的题目。
> 共收录 **143** 道题（基础 40 / 进阶 13 / 深入 87 / 架构 3），按难度分节、节内按面试知识域分组。
> 本文件由 `scripts/build-ib-views.js` 从 by-domain/ 主库自动生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 基础题（40 道）{#basic}

### React（20 道）

- [FB-15-FS-B-001 JSX 最终会被编译成什么？React.createElement 返回的是什么？](../by-domain/15-react.md#FB-15-FS-B-001)
- [FB-15-FS-B-002 为什么老项目每个 JSX 文件都要 import React，React 17 之后却可以不写？](../by-domain/15-react.md#FB-15-FS-B-002)
- [FB-15-FS-B-003 React 元素（Element）和组件（Component）有什么区别？为什么说元素是不可变的？](../by-domain/15-react.md#FB-15-FS-B-003)
- [FB-15-FS-B-004 从一次状态变更到页面更新，React 大致经历了哪几个阶段？](../by-domain/15-react.md#FB-15-FS-B-004)
- [FB-15-FS-B-005 函数组件重新渲染时到底发生了什么？为什么说"每次渲染都有自己的 props 和 state"？](../by-domain/15-react.md#FB-15-FS-B-005)
- [FB-15-FS-B-006 为什么说 props 是只读的？子组件强行修改 props 会发生什么？](../by-domain/15-react.md#FB-15-FS-B-006)
- [FB-15-FS-B-007 为什么 React 的 state 必须不可变更新？直接修改 state 对象的属性为什么不触发重新渲染？](../by-domain/15-react.md#FB-15-FS-B-007)
- [FB-15-FS-B-008 调用 setState / setXxx 之后，React 是如何决定要不要重新渲染的？](../by-domain/15-react.md#FB-15-FS-B-008)
- [FB-15-FS-B-009 `setCount(c => c + 1)` 这种函数式更新解决了什么问题？](../by-domain/15-react.md#FB-15-FS-B-009)
- [FB-15-FS-B-010 类组件挂载阶段的生命周期执行顺序是什么？为什么网络请求推荐放在 componentDidMount？](../by-domain/15-react.md#FB-15-FS-B-010)
- [FB-15-FS-B-011 为什么 React 要求 render（组件函数）必须是纯函数？在 render 里发请求会发生什么？](../by-domain/15-react.md#FB-15-FS-B-011)
- [FB-15-FS-B-012 componentWillMount、componentWillReceiveProps 为什么被标记为 UNSAFE？](../by-domain/15-react.md#FB-15-FS-B-012)
- [FB-15-FS-B-013 React 是如何判断 useEffect 的依赖"变了没有"的？为什么依赖里放对象总是导致 effect 重复执行？](../by-domain/15-react.md#FB-15-FS-B-013)
- [FB-15-FS-B-014 useState 的初始值为什么只在首次渲染生效？"惰性初始化"是什么？](../by-domain/15-react.md#FB-15-FS-B-014)
- [FB-15-FS-B-015 为什么修改一个组件的 key 可以重置它的内部状态？](../by-domain/15-react.md#FB-15-FS-B-015)
- [FB-15-FS-B-016 为什么同一位置的元素 type 变了，React 会直接销毁整个子树而不是逐项对比？](../by-domain/15-react.md#FB-15-FS-B-016)
- [FB-15-FS-B-017 Context 的工作流程是什么？Provider 的 value 变化时，哪些组件会重新渲染？](../by-domain/15-react.md#FB-15-FS-B-017)
- [FB-15-FS-B-018 createContext 的默认值什么时候才会生效？](../by-domain/15-react.md#FB-15-FS-B-018)
- [FB-15-FS-B-019 虚拟 DOM 到底是什么？它一定比直接操作真实 DOM 快吗？](../by-domain/15-react.md#FB-15-FS-B-019)
- [FB-15-FS-B-020 React 18 为什么用 createRoot 替代了 ReactDOM.render？](../by-domain/15-react.md#FB-15-FS-B-020)

### Vue（20 道）

- [FB-16-FS-B-001 ref 的原理是什么？为什么 JS 里要写 .value，模板里却不用？](../by-domain/16-vue.md#FB-16-FS-B-001)
- [FB-16-FS-B-002 reactive 为什么只能接收对象？解构 reactive 对象为什么会丢失响应性？](../by-domain/16-vue.md#FB-16-FS-B-002)
- [FB-16-FS-B-003 数据变化后，Vue 是怎么知道该更新哪个组件的？请描述完整链路](../by-domain/16-vue.md#FB-16-FS-B-003)
- [FB-16-FS-B-004 Vue 模板从字符串到渲染函数，编译器经历了哪几个阶段？](../by-domain/16-vue.md#FB-16-FS-B-004)
- [FB-16-FS-B-005 运行时编译和预编译（SFC）有什么区别？为什么生产环境通常不包含编译器？](../by-domain/16-vue.md#FB-16-FS-B-005)
- [FB-16-FS-B-006 模板中的 {{ }} 插值最终编译成了什么？文本是如何更新的？](../by-domain/16-vue.md#FB-16-FS-B-006)
- [FB-16-FS-B-007 @click 这样的指令在编译后去了哪里？事件最终如何绑定到 DOM？](../by-domain/16-vue.md#FB-16-FS-B-007)
- [FB-16-FS-B-008 v-bind 动态属性是如何工作的？class 和 style 绑定为什么可以传对象和数组？](../by-domain/16-vue.md#FB-16-FS-B-008)
- [FB-16-FS-B-009 v-if / v-else 在编译后变成了什么？条件切换时 DOM 经历了什么？](../by-domain/16-vue.md#FB-16-FS-B-009)
- [FB-16-FS-B-010 v-if 和 v-for 写在同一个元素上会发生什么？优先级如何？](../by-domain/16-vue.md#FB-16-FS-B-010)
- [FB-16-FS-B-011 props 单向数据流在框架层面是如何保证的？子组件直接改 props 会发生什么？](../by-domain/16-vue.md#FB-16-FS-B-011)
- [FB-16-FS-B-012 emit 自定义事件的底层实现是什么？和原生 DOM 事件有什么区别？](../by-domain/16-vue.md#FB-16-FS-B-012)
- [FB-16-FS-B-013 生命周期钩子在框架内部是如何被注册和调用的？setup 为什么比 beforeCreate 还早？](../by-domain/16-vue.md#FB-16-FS-B-013)
- [FB-16-FS-B-014 父子组件挂载、更新、卸载时，生命周期钩子的执行顺序是什么？为什么是这个顺序？](../by-domain/16-vue.md#FB-16-FS-B-014)
- [FB-16-FS-B-015 computed 的缓存是怎么实现的？为什么依赖不变时不会重新计算？](../by-domain/16-vue.md#FB-16-FS-B-015)
- [FB-16-FS-B-016 watch 的实现依赖什么？回调为什么能拿到新值和旧值？](../by-domain/16-vue.md#FB-16-FS-B-016)
- [FB-16-FS-B-017 插槽在编译后是什么？为什么说插槽内容是在父组件作用域编译的？](../by-domain/16-vue.md#FB-16-FS-B-017)
- [FB-16-FS-B-018 作用域插槽的数据是怎么从子组件"传回"父组件的？](../by-domain/16-vue.md#FB-16-FS-B-018)
- [FB-16-FS-B-019 为什么连续修改多次响应式数据，组件只更新一次？DOM 为什么不是同步更新的？](../by-domain/16-vue.md#FB-16-FS-B-019)
- [FB-16-FS-B-020 Vue 3 为什么支持组件多根节点？Fragment 在虚拟 DOM 层是如何实现的？](../by-domain/16-vue.md#FB-16-FS-B-020)

## 进阶题（13 道）{#advanced}

### Vue（1 道）

- [FB-16-FS-A-001 Vue 3 的 Scheduler 调度器是如何工作的？](../by-domain/16-vue.md#FB-16-FS-A-001)

### 微前端（4 道）

- [FB-26-FS-A-009 请解释 qiankun 的 JS 沙箱实现原理。](../by-domain/26-micro-frontend.md#FB-26-FS-A-009)
- [FB-26-FS-A-010 single-spa 如何劫持路由并决定加载/卸载哪个子应用？](../by-domain/26-micro-frontend.md#FB-26-FS-A-010)
- [FB-26-FS-A-011 微前端子应用加载失败如何排查](../by-domain/26-micro-frontend.md#FB-26-FS-A-011)
- [FB-26-FS-A-012 微前端子应用样式突然错乱如何定位](../by-domain/26-micro-frontend.md#FB-26-FS-A-012)

### 数据与状态管理（1 道）

- [FB-29-FS-A-001 状态更新后 UI 未更新如何排查](../by-domain/29-data-state.md#FB-29-FS-A-001)

### 可观测性（2 道）

- [FB-30-FS-A-001 线上 JS 错误率突增如何排查](../by-domain/30-observability.md#FB-30-FS-A-001)
- [FB-30-FS-A-002 前端错误归因方法](../by-domain/30-observability.md#FB-30-FS-A-002)

### 实时与协同（1 道）

- [FB-32-FS-A-001 实时消息延迟高如何排查](../by-domain/32-real-time.md#FB-32-FS-A-001)

### 可视化与图形（1 道）

- [FB-34-FS-A-011 ECharts 的 series、data、option 更新机制是怎样的？如何避免“全量更新”？](../by-domain/34-visualization-graphics.md#FB-34-FS-A-011)

### Flutter（3 道）

- [FB-47-FS-A-001 请详细描述 Flutter 的渲染流程：从 Widget 到屏幕像素经历了哪些阶段？](../by-domain/47-flutter.md#FB-47-FS-A-001)
- [FB-47-FS-A-002 Skia 和 Impeller 有什么区别？Impeller 解决了什么问题？](../by-domain/47-flutter.md#FB-47-FS-A-002)
- [FB-47-FS-A-004 Provider 是如何基于 InheritedWidget 工作的？](../by-domain/47-flutter.md#FB-47-FS-A-004)

## 深入题（87 道）{#proficient}

### React（18 道）

- [FB-15-FS-P-018 React Fiber 架构解决了什么问题？请简述它的两个阶段。](../by-domain/15-react.md#FB-15-FS-P-018)
- [FB-15-FS-P-019 setState 是异步还是同步的？React 18 的自动批量更新有什么变化？](../by-domain/15-react.md#FB-15-FS-P-019)
- [FB-15-FS-P-020 React 的 Diff 算法是如何工作的？key 在其中起什么作用？](../by-domain/15-react.md#FB-15-FS-P-020)
- [FB-15-FS-P-021 React 18 的 Concurrent 特性有哪些？useTransition 和 useDeferredValue 怎么用？](../by-domain/15-react.md#FB-15-FS-P-021)
- [FB-15-FS-P-023 什么是 React Server Components（RSC）？它和 Client Components 有什么区别？](../by-domain/15-react.md#FB-15-FS-P-023)
- [FB-15-FS-P-024 Suspense 是什么？如何与数据获取、Error Boundary 配合使用？](../by-domain/15-react.md#FB-15-FS-P-024)
- [FB-15-FS-P-025 React 19 的 Server Actions 和 useOptimistic 解决了什么问题？](../by-domain/15-react.md#FB-15-FS-P-025)
- [FB-15-FS-P-026 什么是 Hydration？Hydration Mismatch 有哪些常见原因和解决办法？](../by-domain/15-react.md#FB-15-FS-P-026)
- [FB-15-FS-P-048 React 的 Reconciliation 是什么？和 Diff 有什么关系？](../by-domain/15-react.md#FB-15-FS-P-048)
- [FB-15-FS-P-049 React Scheduler 是如何调度任务的？](../by-domain/15-react.md#FB-15-FS-P-049)
- [FB-15-FS-P-050 为什么 Hooks 必须在顶层调用？](../by-domain/15-react.md#FB-15-FS-P-050)
- [FB-15-FS-P-051 React 的双缓冲机制是什么？](../by-domain/15-react.md#FB-15-FS-P-051)
- [FB-15-FS-P-053 React Compiler 是什么？它能解决什么问题？](../by-domain/15-react.md#FB-15-FS-P-053)
- [FB-15-FS-P-054 React 19 的 use 特性有什么作用？](../by-domain/15-react.md#FB-15-FS-P-054)
- [FB-15-FS-P-056 React 19 还有哪些值得关注的新特性？](../by-domain/15-react.md#FB-15-FS-P-056)
- [FB-15-FS-P-057 React 18 的 automatic batching 原理是什么？](../by-domain/15-react.md#FB-15-FS-P-057)
- [FB-15-FS-P-058 React 的 useDeferredValue 使用场景是什么？](../by-domain/15-react.md#FB-15-FS-P-058)
- [FB-15-FS-P-059 React 的 SuspenseList 是什么？](../by-domain/15-react.md#FB-15-FS-P-059)

### Vue（10 道）

- [FB-16-FS-P-018 Vue 3 的响应式原理是什么？为什么用 Proxy 替代 Object.defineProperty？](../by-domain/16-vue.md#FB-16-FS-P-018)
- [FB-16-FS-P-019 Vue 3 的编译器做了哪些优化？PatchFlag 和静态提升是什么？](../by-domain/16-vue.md#FB-16-FS-P-019)
- [FB-16-FS-P-020 Vue 中常见的响应式“坑”有哪些？如何避免？](../by-domain/16-vue.md#FB-16-FS-P-020)
- [FB-16-FS-P-021 Vue 的 Diff 算法是怎么工作的？](../by-domain/16-vue.md#FB-16-FS-P-021)
- [FB-16-FS-P-024 Vue 3 的 Teleport、Suspense、Fragment 分别是什么？](../by-domain/16-vue.md#FB-16-FS-P-024)
- [FB-16-FS-P-025 Vue SSR / Nuxt 3 中有哪些需要注意的问题？](../by-domain/16-vue.md#FB-16-FS-P-025)
- [FB-16-FS-P-026 Vue 3 的 effectScope 是什么？有什么作用？](../by-domain/16-vue.md#FB-16-FS-P-026)
- [FB-16-FS-P-027 Vue 3 的 Compiler 优化细节有哪些？](../by-domain/16-vue.md#FB-16-FS-P-027)
- [FB-16-FS-P-028 Vue 的响应式系统如何处理数组和集合？](../by-domain/16-vue.md#FB-16-FS-P-028)
- [FB-16-FS-P-029 Vue 3 的 scheduler 和 flush 模式是什么？](../by-domain/16-vue.md#FB-16-FS-P-029)

### 跨端技术（10 道）

- [FB-17-FS-P-016 小程序的底层渲染原理是什么？Skyline 和 WebView 渲染有什么区别？](../by-domain/17-cross-platform.md#FB-17-FS-P-016)
- [FB-17-FS-P-017 React Native 新架构（New Architecture）解决了什么问题？](../by-domain/17-cross-platform.md#FB-17-FS-P-017)
- [FB-17-FS-P-018 Flutter 的渲染管线是怎样的？三棵树分别负责什么？](../by-domain/17-cross-platform.md#FB-17-FS-P-018)
- [FB-17-FS-P-048 小程序 Skyline 渲染引擎相比 WebView 有哪些改进？](../by-domain/17-cross-platform.md#FB-17-FS-P-048)
- [FB-17-FS-P-049 React Native 的 JSI 和 TurboModules 解决了什么问题？](../by-domain/17-cross-platform.md#FB-17-FS-P-049)
- [FB-17-FS-P-050 Flutter 的渲染管线是怎样的？Impeller 替代 Skia 有什么意义？](../by-domain/17-cross-platform.md#FB-17-FS-P-050)
- [FB-17-FS-P-054 Electron 的进程模型和上下文隔离机制是怎样的？](../by-domain/17-cross-platform.md#FB-17-FS-P-054)
- [FB-17-FS-P-055 小程序 Skyline 的架构演进是怎样的？](../by-domain/17-cross-platform.md#FB-17-FS-P-055)
- [FB-17-FS-P-056 React Native 的 Fabric 和 TurboModules 解决了什么问题？](../by-domain/17-cross-platform.md#FB-17-FS-P-056)
- [FB-17-FS-P-057 Flutter Impeller 渲染引擎是什么？](../by-domain/17-cross-platform.md#FB-17-FS-P-057)

### AI 工程化（2 道）

- [FB-18-FS-P-018 LangChain / LlamaIndex 的核心抽象是什么？前端如何选择？](../by-domain/18-ai-engineering.md#FB-18-FS-P-018)
- [FB-18-FS-P-019 浅析 Vercel AI SDK 的 streamText / generateObject 实现原理](../by-domain/18-ai-engineering.md#FB-18-FS-P-019)

### Node.js / BFF（3 道）

- [FB-19-FS-P-017 NestJS 的装饰器（Decorator）原理是什么？如何手写一个装饰器？](../by-domain/19-node-bff.md#FB-19-FS-P-017)
- [FB-19-FS-P-048 NestJS 中 Guard、Interceptor、Pipe、ExceptionFilter 的执行顺序是什么？](../by-domain/19-node-bff.md#FB-19-FS-P-048)
- [FB-19-FS-P-049 NestJS 依赖注入原理是什么？](../by-domain/19-node-bff.md#FB-19-FS-P-049)

### 开发者体验（1 道）

- [FB-21-FS-P-001 Prettier 的 AST 打印流程是什么？如何为文档站点定制代码格式化插件](../by-domain/21-dx.md#FB-21-FS-P-001)

### 部署与 SRE（1 道）

- [FB-22-FS-P-001 Lighthouse CI 如何集成到部署流水线中实现性能门禁与零停机发布？](../by-domain/22-deployment-sre.md#FB-22-FS-P-001)

### 包管理与供应链安全（3 道）

- [FB-23-FS-P-017 pnpm 的 content-addressable store 与 hard link 机制是如何工作的？](../by-domain/23-package-supply-chain.md#FB-23-FS-P-017)
- [FB-23-FS-P-018 license-checker 等工具如何扫描 node_modules 并识别许可证冲突？](../by-domain/23-package-supply-chain.md#FB-23-FS-P-018)
- [FB-23-FS-P-019 pnpm 的 workspace 协议是什么？](../by-domain/23-package-supply-chain.md#FB-23-FS-P-019)

### 微前端（2 道）

- [FB-26-FS-P-017 qiankun 沙箱存在哪些逃逸风险？多实例场景下如何处理副作用？](../by-domain/26-micro-frontend.md#FB-26-FS-P-017)
- [FB-26-FS-P-018 微前端子应用内存泄漏如何定位与治理](../by-domain/26-micro-frontend.md#FB-26-FS-P-018)

### 数据与状态管理（2 道）

- [FB-29-FS-P-017 Redux 中间件原理是什么？请手写一个 logger 中间件](../by-domain/29-data-state.md#FB-29-FS-P-017)
- [FB-29-FS-P-018 React Query 的缓存和失效机制底层是怎么工作的？](../by-domain/29-data-state.md#FB-29-FS-P-018)

### 可视化与图形（1 道）

- [FB-34-FS-P-018 D3.js 的 join 模式、数据绑定与 enter/update/exit 在 v5/v6/v7 中有何演进？](../by-domain/34-visualization-graphics.md#FB-34-FS-P-018)

### 小程序（8 道）

- [FB-45-FS-P-001 小程序 Exparser 组件框架和虚拟 DOM 渲染原理是什么？](../by-domain/45-mini-program.md#FB-45-FS-P-001)
- [FB-45-FS-P-004 小程序自定义组件的 behaviors、relations 和 slot 实现机制是什么？](../by-domain/45-mini-program.md#FB-45-FS-P-004)
- [FB-45-FS-P-005 小程序的同层渲染原理是什么？解决了什么问题？](../by-domain/45-mini-program.md#FB-45-FS-P-005)
- [FB-45-FS-P-006 微信小程序的双线程模型是什么？有什么影响？](../by-domain/45-mini-program.md#FB-45-FS-P-006)
- [FB-45-FS-P-007 微信小程序的自定义组件渲染机制是什么？](../by-domain/45-mini-program.md#FB-45-FS-P-007)
- [FB-45-FS-P-008 微信小程序的启动性能优化有哪些手段？](../by-domain/45-mini-program.md#FB-45-FS-P-008)
- [FB-45-FS-P-009 微信小程序的长列表优化方案有哪些？](../by-domain/45-mini-program.md#FB-45-FS-P-009)
- [FB-45-FS-P-010 微信小程序的跨平台框架（如 Taro、uni-app）有哪些优缺点？](../by-domain/45-mini-program.md#FB-45-FS-P-010)

### 鸿蒙 ArkTS / HarmonyOS（4 道）

- [FB-46-FS-P-017 ArkUI 的渲染原理是什么？状态变化后如何触发 UI 更新？](../by-domain/46-harmonyos.md#FB-46-FS-P-017)
- [FB-46-FS-P-024 鸿蒙与 Android / iOS / 小程序 / Flutter 在技术范式上有哪些本质差异？](../by-domain/46-harmonyos.md#FB-46-FS-P-024)
- [FB-46-FS-P-025 鸿蒙 ArkUI 的声明式 UI 与传统命令式 UI 有什么区别？](../by-domain/46-harmonyos.md#FB-46-FS-P-025)
- [FB-46-FS-P-026 鸿蒙的服务卡片（Widget）如何开发？](../by-domain/46-harmonyos.md#FB-46-FS-P-026)

### Flutter（8 道）

- [FB-47-FS-P-001 Impeller 的渲染管线是怎样的？相比 Skia 在哪些环节做了优化？](../by-domain/47-flutter.md#FB-47-FS-P-001)
- [FB-47-FS-P-005 Platform Channel 的编解码机制是怎样的？如何实现自定义 Codec？](../by-domain/47-flutter.md#FB-47-FS-P-005)
- [FB-47-FS-P-006 StatefulWidget 的生命周期与 Element 的复用机制是怎样的？](../by-domain/47-flutter.md#FB-47-FS-P-006)
- [FB-47-FS-P-007 Flutter 的渲染原理是什么？为什么性能高？](../by-domain/47-flutter.md#FB-47-FS-P-007)
- [FB-47-FS-P-008 Flutter 的 Key 有什么作用？什么时候需要使用 Key？](../by-domain/47-flutter.md#FB-47-FS-P-008)
- [FB-47-FS-P-009 Flutter 中的 InheritedWidget 是什么？与 Provider 有什么关系？](../by-domain/47-flutter.md#FB-47-FS-P-009)
- [FB-47-FS-P-010 Flutter 中如何与平台原生代码交互？](../by-domain/47-flutter.md#FB-47-FS-P-010)
- [FB-47-FS-P-011 Flutter 的热重载（Hot Reload）和热重启（Hot Restart）有什么区别？](../by-domain/47-flutter.md#FB-47-FS-P-011)

### Electron（1 道）

- [FB-48-FS-P-001 Electron 的进程模型与 Chromium 有什么关系？](../by-domain/48-electron.md#FB-48-FS-P-001)

### WebAssembly（8 道）

- [FB-49-FS-P-001 WebAssembly 模块的二进制格式结构是怎样的？](../by-domain/49-webassembly.md#FB-49-FS-P-001)
- [FB-49-FS-P-002 WebAssembly 的验证（Validation）和实例化（Instantiation）过程是怎样的？](../by-domain/49-webassembly.md#FB-49-FS-P-002)
- [FB-49-FS-P-003 WebAssembly 如何实现动态链接和模块间调用？](../by-domain/49-webassembly.md#FB-49-FS-P-003)
- [FB-49-FS-P-005 WebAssembly 的内存管理与垃圾回收机制是怎样的？](../by-domain/49-webassembly.md#FB-49-FS-P-005)
- [FB-49-FS-P-006 WebAssembly 的运行时生命周期是怎样的？](../by-domain/49-webassembly.md#FB-49-FS-P-006)
- [FB-49-FS-P-007 WebAssembly 的 GC 提案是什么？有什么意义？](../by-domain/49-webassembly.md#FB-49-FS-P-007)
- [FB-49-FS-P-008 WebAssembly 的 Component Model 是什么？](../by-domain/49-webassembly.md#FB-49-FS-P-008)
- [FB-49-FS-P-009 WebAssembly 在边缘计算中的应用有哪些？](../by-domain/49-webassembly.md#FB-49-FS-P-009)

### 音视频前端（4 道）

- [FB-51-FS-P-017 HLS 直播低延迟优化方案（LL-HLS）的原理是什么？](../by-domain/51-multimedia.md#FB-51-FS-P-017)
- [FB-51-FS-P-023 Web Audio 中的 AudioWorklet 和 ScriptProcessorNode 有什么区别？](../by-domain/51-multimedia.md#FB-51-FS-P-023)
- [FB-51-FS-P-024 如何实现图片/视频的懒加载和预加载策略？](../by-domain/51-multimedia.md#FB-51-FS-P-024)
- [FB-51-FS-P-025 浏览器端如何处理大文件上传？](../by-domain/51-multimedia.md#FB-51-FS-P-025)

### 低代码 / 搭建（1 道）

- [FB-52-FS-P-001 低代码渲染引擎的核心原理是什么？](../by-domain/52-low-code.md#FB-52-FS-P-001)

## 架构题（3 道）{#architect}

### 开发者体验（1 道）

- [FB-21-FS-R-001 Design Token 的多平台转换原理是什么？如何设计可扩展的 Token 编译管线](../by-domain/21-dx.md#FB-21-FS-R-001)

### 部署与 SRE（1 道）

- [FB-22-FS-R-001 请解释 DNS 域名解析的核心原理，及其与前端部署安全（如 RPO、DNS 劫持）的关系。](../by-domain/22-deployment-sre.md#FB-22-FS-R-001)

### 包管理与供应链安全（1 道）

- [FB-23-FS-R-001 前端构建工具链如何处理 node_modules 的 bundle size 优化？](../by-domain/23-package-supply-chain.md#FB-23-FS-R-001)
