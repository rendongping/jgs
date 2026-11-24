# 按题型：代码分析题

> **筛选逻辑**：仅收录题型代码为 **CA（代码分析题）** 的题目。
> 共收录 **78** 道题（基础 27 / 进阶 34 / 深入 14 / 架构 3），按难度分节、节内按面试知识域分组。
> 本文件由 `scripts/build-ib-views.js` 从 by-domain/ 主库自动生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 基础题（27 道）{#basic}

### JavaScript（5 道）

- [FB-01-CA-B-001 `==` 和 `===` 的区别？什么情况下推荐使用 `==`？](../by-domain/01-javascript.md#FB-01-CA-B-001)
- [FB-01-CA-B-002 下面代码的输出是什么？（变量提升与函数声明覆盖）](../by-domain/01-javascript.md#FB-01-CA-B-002)
- [FB-01-CA-B-003 下面代码的输出是什么？（`==` 隐式类型转换）](../by-domain/01-javascript.md#FB-01-CA-B-003)
- [FB-01-CA-B-004 下面代码的输出是什么？（宏任务与微任务）](../by-domain/01-javascript.md#FB-01-CA-B-004)
- [FB-01-CA-B-005 下面代码的输出是什么？如何正确输出 0、1、2？](../by-domain/01-javascript.md#FB-01-CA-B-005)

### TypeScript（3 道）

- [FB-02-CA-B-001 分析以下代码的类型行为](../by-domain/02-typescript.md#FB-02-CA-B-001)
- [FB-02-CA-B-002 分析可选属性与默认值的类型行为](../by-domain/02-typescript.md#FB-02-CA-B-002)
- [FB-02-CA-B-003 分析联合类型的类型收窄行为](../by-domain/02-typescript.md#FB-02-CA-B-003)

### 可访问性（1 道）

- [FB-07-CA-B-001 下面这段代码存在哪些可访问性问题？](../by-domain/07-a11y.md#FB-07-CA-B-001)

### 构建工具（3 道）

- [FB-10-CA-B-001 分析下面 Webpack 配置中 noParse 和 alias 的作用](../by-domain/10-build-tools.md#FB-10-CA-B-001)
- [FB-10-CA-B-018 分析下面 Webpack 配置中 `chunkFilename` 和 `publicPath` 的作用。](../by-domain/10-build-tools.md#FB-10-CA-B-018)
- [FB-10-CA-B-019 分析下面 Webpack 配置中 output.library 的作用](../by-domain/10-build-tools.md#FB-10-CA-B-019)

### 代码质量与测试（3 道）

- [FB-13-CA-B-001 下面 Jest 测试的输出和结果是什么？（toBe 与 toEqual 断言）](../by-domain/13-code-quality.md#FB-13-CA-B-001)
- [FB-13-CA-B-002 下面 Jest 测试的输出和结果是什么？（beforeEach/afterEach 生命周期）](../by-domain/13-code-quality.md#FB-13-CA-B-002)
- [FB-13-CA-B-003 下面这段 Jest 代码中的断言会成功吗？](../by-domain/13-code-quality.md#FB-13-CA-B-003)

### React（2 道）

- [FB-15-CA-B-005 下面代码点击按钮后 count 的值是多少？为什么？（React setState 批量更新）](../by-domain/15-react.md#FB-15-CA-B-005)
- [FB-15-CA-B-036 下面 useEffect 的代码输出什么？为什么？](../by-domain/15-react.md#FB-15-CA-B-036)

### Vue（1 道）

- [FB-16-CA-B-001 分析以下代码的输出](../by-domain/16-vue.md#FB-16-CA-B-001)

### AI 工程化（2 道）

- [FB-18-CA-B-001 分析以下调用 OpenAI API 的代码是否存在安全隐患](../by-domain/18-ai-engineering.md#FB-18-CA-B-001)
- [FB-18-CA-B-035 下面这段前端调用大模型的代码存在什么问题？](../by-domain/18-ai-engineering.md#FB-18-CA-B-035)

### 开发者体验（1 道）

- [FB-21-CA-B-001 分析下面这段 barrel export 导致构建性能与产物体积问题的代码，并说明原因](../by-domain/21-dx.md#FB-21-CA-B-001)

### 部署与 SRE（1 道）

- [FB-22-CA-B-001 下面一段 Nginx 缓存配置存在什么风险？请分析原因。](../by-domain/22-deployment-sre.md#FB-22-CA-B-001)

### 包管理与供应链安全（1 道）

- [FB-23-CA-B-001 分析以下 workspace 引用代码的输出与原因](../by-domain/23-package-supply-chain.md#FB-23-CA-B-001)

### 可视化与图形（1 道）

- [FB-34-CA-B-005 下面两段代码分别用 Canvas 和 SVG 绘制一个矩形，二者在事件处理、缩放和样式修改上有何不同？](../by-domain/34-visualization-graphics.md#FB-34-CA-B-005)

### Flutter（1 道）

- [FB-47-CA-B-006 下面代码点击按钮后 count 的值是多少？为什么？（Flutter setState 异步更新）](../by-domain/47-flutter.md#FB-47-CA-B-006)

### WebAssembly（1 道）

- [FB-49-CA-B-007 下面代码的输出是什么？为什么？](../by-domain/49-webassembly.md#FB-49-CA-B-007)

### 低代码 / 搭建（1 道）

- [FB-52-CA-B-006 下面 Schema 渲染后的结果是什么？](../by-domain/52-low-code.md#FB-52-CA-B-006)

## 进阶题（34 道）{#advanced}

### JavaScript（4 道）

- [FB-01-CA-A-001 下面代码的输出是什么？（事件循环嵌套进阶）](../by-domain/01-javascript.md#FB-01-CA-A-001)
- [FB-01-CA-A-002 `setTimeout` 一定准时执行吗？](../by-domain/01-javascript.md#FB-01-CA-A-002)
- [FB-01-CA-A-003 下面代码的输出顺序是什么？](../by-domain/01-javascript.md#FB-01-CA-A-003)
- [FB-01-CA-A-004 解释 `async/await` 的执行过程，下面代码输出什么？](../by-domain/01-javascript.md#FB-01-CA-A-004)

### TypeScript（1 道）

- [FB-02-CA-A-001 分析以下泛型代码的推断结果](../by-domain/02-typescript.md#FB-02-CA-A-001)

### 浏览器原理（1 道）

- [FB-03-CA-A-001 分析下面代码的打印顺序，并说明原因。](../by-domain/03-browser.md#FB-03-CA-A-001)

### 计算机网络（1 道）

- [FB-04-CA-A-001 分析以下跨域请求场景，哪些会成功，哪些会触发预检？](../by-domain/04-network.md#FB-04-CA-A-001)

### Web 安全（1 道）

- [FB-05-CA-A-001 下面代码存在什么安全问题？如何修复？](../by-domain/05-security.md#FB-05-CA-A-001)

### HTML / CSS（3 道）

- [FB-06-CA-A-001 分析下面代码中 z-index 为什么不生效？](../by-domain/06-html-css.md#FB-06-CA-A-001)
- [FB-06-CA-A-002 分析下面选择器的优先级。](../by-domain/06-html-css.md#FB-06-CA-A-002)
- [FB-06-CA-A-003 分析下面布局问题的原因。](../by-domain/06-html-css.md#FB-06-CA-A-003)

### 可访问性（1 道）

- [FB-07-CA-A-001 分析下面自定义弹窗代码的可访问性问题。](../by-domain/07-a11y.md#FB-07-CA-A-001)

### 构建工具（4 道）

- [FB-10-CA-A-001 分析下面 Webpack 配置的作用与产物结构。](../by-domain/10-build-tools.md#FB-10-CA-A-001)
- [FB-10-CA-A-002 分析以下 splitChunks 配置可能产生的问题及优化方向](../by-domain/10-build-tools.md#FB-10-CA-A-002)
- [FB-10-CA-A-013 分析下面代码中 Tree Shaking 为什么会失效。](../by-domain/10-build-tools.md#FB-10-CA-A-013)
- [FB-10-CA-A-014 分析下面 Rollup 配置中 external 和 globals 的作用](../by-domain/10-build-tools.md#FB-10-CA-A-014)

### 代码质量与测试（4 道）

- [FB-13-CA-A-001 Jest 中如何使用 fake timers 测试下面的代码？](../by-domain/13-code-quality.md#FB-13-CA-A-001)
- [FB-13-CA-A-002 下面 React 测试为什么会报 “not wrapped in act(...)” 警告？如何修复？](../by-domain/13-code-quality.md#FB-13-CA-A-002)
- [FB-13-CA-A-003 下面 React Testing Library 的测试为什么没有触发 onChange？](../by-domain/13-code-quality.md#FB-13-CA-A-003)
- [FB-13-CA-A-004 下面这段 Jest 异步测试为什么会出问题？](../by-domain/13-code-quality.md#FB-13-CA-A-004)

### React（2 道）

- [FB-15-CA-A-042 下面代码在输入框快速输入时会出现什么问题？如何修复？](../by-domain/15-react.md#FB-15-CA-A-042)
- [FB-15-CA-A-043 分析一个 useEffect 依赖问题](../by-domain/15-react.md#FB-15-CA-A-043)

### Vue（1 道）

- [FB-16-CA-A-001 分析以下响应式代码的执行结果](../by-domain/16-vue.md#FB-16-CA-A-001)

### 跨端技术（1 道）

- [FB-17-CA-A-041 分析以下小程序 setData 代码的执行结果和性能影响](../by-domain/17-cross-platform.md#FB-17-CA-A-041)

### AI 工程化（1 道）

- [FB-18-CA-A-043 分析一段 SSE 流式处理代码的潜在 Bug](../by-domain/18-ai-engineering.md#FB-18-CA-A-043)

### Node.js / BFF（2 道）

- [FB-19-CA-A-009 下面代码的输出顺序是什么？为什么？](../by-domain/19-node-bff.md#FB-19-CA-A-009)
- [FB-19-CA-A-043 分析以下 Express 异步路由的错误处理问题](../by-domain/19-node-bff.md#FB-19-CA-A-043)

### 开发者体验（1 道）

- [FB-21-CA-A-001 分析一段 Turborepo pipeline 配置，指出缓存命中失败的原因](../by-domain/21-dx.md#FB-21-CA-A-001)

### 部署与 SRE（1 道）

- [FB-22-CA-A-001 下面一段金丝雀放量逻辑代码存在什么问题？从 Incident Response 角度分析。](../by-domain/22-deployment-sre.md#FB-22-CA-A-001)

### 包管理与供应链安全（1 道）

- [FB-23-CA-A-001 分析以下 tree-shaking / sideEffects 相关代码的输出与原因](../by-domain/23-package-supply-chain.md#FB-23-CA-A-001)

### 性能工程（1 道）

- [FB-27-CA-A-004 分析下面代码为什么会阻塞主线程，如何优化？](../by-domain/27-performance.md#FB-27-CA-A-004)

### 鸿蒙 ArkTS / HarmonyOS（1 道）

- [FB-46-CA-A-013 下面代码中，点击按钮后父组件的 counter 会变化吗？为什么？](../by-domain/46-harmonyos.md#FB-46-CA-A-013)

### WebAssembly（1 道）

- [FB-49-CA-A-008 下面 WASM 内存操作代码会发生什么？如何排查？](../by-domain/49-webassembly.md#FB-49-CA-A-008)

### WebGPU / 图形学（1 道）

- [FB-50-CA-A-013 分析下面 WGSL 代码的输出与潜在问题。](../by-domain/50-webgpu-graphics.md#FB-50-CA-A-013)

## 深入题（14 道）{#proficient}

### JavaScript（2 道）

- [FB-01-CA-P-001 下面代码的输出是什么？（async/await 执行顺序）](../by-domain/01-javascript.md#FB-01-CA-P-001)
- [FB-01-CA-P-002 下面代码的输出顺序是什么？`catch` 能否捕获到错误？](../by-domain/01-javascript.md#FB-01-CA-P-002)

### Web 安全（1 道）

- [FB-05-CA-P-001 分析下面代码是否存在原型污染漏洞，并修复。](../by-domain/05-security.md#FB-05-CA-P-001)

### HTML / CSS（1 道）

- [FB-06-CA-P-001 分析下面复杂选择器的性能问题。](../by-domain/06-html-css.md#FB-06-CA-P-001)

### 代码质量与测试（3 道）

- [FB-13-CA-P-001 下面异步测试代码存在什么问题？如何修复？](../by-domain/13-code-quality.md#FB-13-CA-P-001)
- [FB-13-CA-P-002 下面的测试代码存在什么时序问题？如何修复？](../by-domain/13-code-quality.md#FB-13-CA-P-002)
- [FB-13-CA-P-003 下面这段异步测试代码存在竞态条件吗？](../by-domain/13-code-quality.md#FB-13-CA-P-003)

### Vue（1 道）

- [FB-16-CA-P-001 分析异步组件与 Suspense 的错误处理行为](../by-domain/16-vue.md#FB-16-CA-P-001)

### AI 工程化（1 道）

- [FB-18-CA-P-052 分析以下 RAG 索引代码的召回率问题](../by-domain/18-ai-engineering.md#FB-18-CA-P-052)

### 开发者体验（1 道）

- [FB-21-CA-P-001 分析一段 GitHub Actions 工作流，找出影响 CI 反馈时间和一致性的问题](../by-domain/21-dx.md#FB-21-CA-P-001)

### 部署与 SRE（1 道）

- [FB-22-CA-P-001 下面一段 SSG/边缘渲染配置与缓存策略代码输出什么？请分析其对性能的影响。](../by-domain/22-deployment-sre.md#FB-22-CA-P-001)

### 包管理与供应链安全（2 道）

- [FB-23-CA-P-022 分析一个依赖版本冲突场景](../by-domain/23-package-supply-chain.md#FB-23-CA-P-022)
- [FB-23-CA-P-023 分析以下插件依赖声明代码的输出与原因](../by-domain/23-package-supply-chain.md#FB-23-CA-P-023)

### 质量保障（1 道）

- [FB-28-CA-P-020 分析下面这段 ESLint 配置，指出潜在问题](../by-domain/28-quality.md#FB-28-CA-P-020)

## 架构题（3 道）{#architect}

### 开发者体验（1 道）

- [FB-21-CA-R-001 分析一段 GitHub Actions + Turborepo 的 CI 配置，指出远程缓存失效和任务并行化问题](../by-domain/21-dx.md#FB-21-CA-R-001)

### 部署与 SRE（1 道）

- [FB-22-CA-R-001 下面一段基于版本化策略的资源路由代码输出什么？请从 SRE 角度分析风险。](../by-domain/22-deployment-sre.md#FB-22-CA-R-001)

### 包管理与供应链安全（1 道）

- [FB-23-CA-R-001 分析以下 semver 范围解析代码的输出与原因](../by-domain/23-package-supply-chain.md#FB-23-CA-R-001)
