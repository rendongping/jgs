# 按公司类型：互联网大厂（Big Tech）

> **定位**：面向字节跳动、阿里巴巴、腾讯、美团、百度、滴滴、京东等互联网大厂前端岗位的备考视图。
> 各公司的"风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重；
> 并非各公司官方题库，实际面试以当次面试官为准。
> 共收录 **91** 道题（基础 30 / 进阶 28 / 深入 21 / 架构 12），按难度分节、节内按公司分组；每家公司约 13 道，横跨各难度。
> **筛选逻辑**：每家公司按其公认考察侧重圈定领域与题型（见各公司小节），难度配比 ≈ 基础 4 / 进阶 4 / 深入 3 / 架构 2；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面；公司之间不重复选题。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 公司风格说明（基于公开面经的公认特点）

### 字节跳动

公开面经中公认的特点：重**算法与手写代码**（常要求现场编码并能跑通，代码风格和边界处理也会被观察），JavaScript、浏览器、网络等**基础追问深入**，面试节奏快、技术轮次多（常见 3-4 轮技术面），整体看重候选人的思维过程与沟通表达。

> 本题单侧重：数据结构与算法、JavaScript、浏览器原理、计算机网络、HTML / CSS；题型侧重 手写代码题、代码分析题、概念题。

### 阿里巴巴

公开面经中公认的特点：重**项目经历深挖**（为什么这么做、技术选型的权衡、结果如何量化），**场景设计与系统设计题**占比高，关注工程化能力与业务价值；除技术外，文化价值观与软性素质也是公认的考察点。

> 本题单侧重：系统架构设计、构建工具、代码质量与测试、Node.js / BFF、数据与状态管理、设计体系与组件库；题型侧重 场景设计题、系统设计题、概念题、工程化题。

### 腾讯

公开面经中公认的特点：重**基础扎实与知识广度**（网络、安全、操作系统都会涉及），各事业群（BG）之间面试风格差异较大，微信生态相关岗位常考**小程序**；整体氛围相对温和，但对细节的追问很细致。

> 本题单侧重：浏览器原理、计算机网络、Web 安全、计算机基础、小程序；题型侧重 概念题、代码分析题、场景设计题、安全题。

### 美团

公开面经中公认的特点：重**基础与编码**（手写代码题占比高，常要求在白板/共享编辑器中完成），注重用技术**解决实际业务问题**的能力；移动端与跨端岗位会深入考察 RN、小程序等；流程相对标准化，技术轮次通常为 2-3 轮。

> 本题单侧重：JavaScript、HTML / CSS、数据结构与算法、跨端技术、小程序；题型侧重 手写代码题、概念题、代码分析题、场景设计题。

### 百度

公开面经中公认的特点：重**算法与计算机基础**（操作系统、网络、数据库问得较细），风格偏"学院派"；随着业务重心调整，AI 相关岗位会考察**大模型应用与 AI 工程化**能力。

> 本题单侧重：数据结构与算法、计算机基础、AI 工程化、可视化与图形；题型侧重 手写代码题、概念题、场景设计题、综合开放题。

### 滴滴出行

公开面经中公认的特点：重**工程化与跨端**（内部有大量跨端与 Node.js 实践），关注**性能优化与线上稳定性**，业务中的**实时场景**（派单、地图、供需匹配）常作为场景题背景；对项目落地能力考察较多。

> 本题单侧重：跨端技术、性能工程、Node.js / BFF、实时与协同、部署与 SRE；题型侧重 场景设计题、工程化题、性能优化题、系统设计题、概念题。

### 京东

公开面经中公认的特点：技术栈中 **Vue 占比高**，重视**电商业务场景**（大促、秒杀、库存、下单链路）下的**性能与稳定性**；部分岗位会考察监控运维与质量保障等保障类能力。

> 本题单侧重：Vue、性能工程、行业特化、前端运维与监控、代码质量与测试；题型侧重 概念题、性能优化题、场景设计题、工程化题、框架原理题。

## 基础题（30 道）{#basic}

### 字节跳动（6 道）

- [FB-01-CA-B-001 `==` 和 `===` 的区别？什么情况下推荐使用 `==`？](../by-domain/01-javascript.md#FB-01-CA-B-001)
- [FB-01-CA-B-002 下面代码的输出是什么？（变量提升与函数声明覆盖）](../by-domain/01-javascript.md#FB-01-CA-B-002)
- [FB-01-CA-B-004 下面代码的输出是什么？（宏任务与微任务）](../by-domain/01-javascript.md#FB-01-CA-B-004)
- [FB-03-CO-B-001 从输入 URL 到页面首次渲染，浏览器经历了哪些主要阶段？](../by-domain/03-browser.md#FB-03-CO-B-001)
- [FB-04-CO-B-001 OSI 七层模型与 TCP/IP 四层模型分别是什么？它们之间如何对应？](../by-domain/04-network.md#FB-04-CO-B-001)
- [FB-06-CA-B-001 分析下面代码的可访问性问题。](../by-domain/06-html-css.md#FB-06-CA-B-001)

### 阿里巴巴（4 道）

- [FB-10-CO-B-001 常见前端构建工具 Webpack、Vite、Rollup 有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-B-001)
- [FB-13-CO-B-001 ESLint 和 Prettier 有什么区别？能否只用一个？](../by-domain/13-code-quality.md#FB-13-CO-B-001)
- [FB-14-CO-B-001 什么是 Design Token？它解决了什么问题？](../by-domain/14-design-system.md#FB-14-CO-B-001)
- [FB-19-CO-B-001 Node.js 的事件循环是什么？它和浏览器事件循环有什么区别？](../by-domain/19-node-bff.md#FB-19-CO-B-001)

### 腾讯（4 道）

- [FB-03-CO-B-002 DOM 树和 CSSOM 树分别是什么？浏览器如何构建它们？](../by-domain/03-browser.md#FB-03-CO-B-002)
- [FB-04-CO-B-002 HTTP 与 HTTPS 有什么区别？为什么现在主流网站都使用 HTTPS？](../by-domain/04-network.md#FB-04-CO-B-002)
- [FB-05-CO-B-001 什么是 XSS？它有哪些常见类型？](../by-domain/05-security.md#FB-05-CO-B-001)
- [FB-45-CO-B-001 什么是小程序？它与 H5 / WebView 应用有什么区别？](../by-domain/45-mini-program.md#FB-45-CO-B-001)

### 美团（4 道）

- [FB-01-CA-B-005 下面代码的输出是什么？如何正确输出 0、1、2？](../by-domain/01-javascript.md#FB-01-CA-B-005)
- [FB-06-CA-B-003 分析下面 head 中资源的加载与执行顺序。](../by-domain/06-html-css.md#FB-06-CA-B-003)
- [FB-08-CD-B-002 反转一个字符串或数组。](../by-domain/08-algorithms.md#FB-08-CD-B-002)
- [FB-17-CO-B-001 什么是跨端开发？与原生开发相比有哪些优缺点？](../by-domain/17-cross-platform.md#FB-17-CO-B-001)

### 百度（4 道）

- [FB-08-CD-B-005 有效的括号。](../by-domain/08-algorithms.md#FB-08-CD-B-005)
- [FB-18-CO-B-001 什么是 LLM？前端为什么需要 AI 工程化？](../by-domain/18-ai-engineering.md#FB-18-CO-B-001)
- [FB-34-CD-B-008 用 Canvas 手写一个简易柱状图，支持鼠标悬停显示当前柱数值。](../by-domain/34-visualization-graphics.md#FB-34-CD-B-008)
- [FB-53-CO-B-001 什么是时间复杂度和空间复杂度？如何分析？](../by-domain/53-computer-science.md#FB-53-CO-B-001)

### 滴滴出行（4 道）

- [FB-17-CO-B-002 常见的跨端方案可以分为哪几类？各有什么代表技术？](../by-domain/17-cross-platform.md#FB-17-CO-B-002)
- [FB-19-CO-B-002 CommonJS 和 ES Module 有什么区别？Node.js 中如何混用？](../by-domain/19-node-bff.md#FB-19-CO-B-002)
- [FB-22-CO-B-001 什么是 CI/CD？前端 CI/CD 流水线通常包含哪些阶段？](../by-domain/22-deployment-sre.md#FB-22-CO-B-001)
- [FB-27-CO-B-001 什么是 RAIL 模型？它如何指导前端性能优化？](../by-domain/27-performance.md#FB-27-CO-B-001)

### 京东（4 道）

- [FB-13-CO-B-002 Husky 和 lint-staged 在代码提交前分别做了什么？](../by-domain/13-code-quality.md#FB-13-CO-B-002)
- [FB-16-CO-B-001 Vue 2 和 Vue 3 有哪些核心区别？](../by-domain/16-vue.md#FB-16-CO-B-001)
- [FB-24-CO-B-001 什么是前端可观测性？它与传统“看日志”有什么区别？](../by-domain/24-frontend-operations.md#FB-24-CO-B-001)
- [FB-27-CO-B-002 什么是 Core Web Vitals？LCP、INP、CLS 分别衡量什么？](../by-domain/27-performance.md#FB-27-CO-B-002)


## 进阶题（28 道）{#advanced}

### 字节跳动（4 道）

- [FB-01-CA-A-001 下面代码的输出是什么？（事件循环嵌套进阶）](../by-domain/01-javascript.md#FB-01-CA-A-001)
- [FB-03-CA-A-001 分析下面代码的打印顺序，并说明原因。](../by-domain/03-browser.md#FB-03-CA-A-001)
- [FB-04-CO-A-001 HTTP/1.1 与 HTTP/2 的核心区别是什么？HTTP/2 的多路复用如何解决队头阻塞？](../by-domain/04-network.md#FB-04-CO-A-001)
- [FB-06-CA-A-001 分析下面代码中 z-index 为什么不生效？](../by-domain/06-html-css.md#FB-06-CA-A-001)

### 阿里巴巴（4 道）

- [FB-10-CO-A-001 请描述 Webpack 的完整构建流程。](../by-domain/10-build-tools.md#FB-10-CO-A-001)
- [FB-13-CO-A-001 Vitest 和 Jest 有什么主要区别？](../by-domain/13-code-quality.md#FB-13-CO-A-001)
- [FB-14-CO-A-001 什么是 Headless UI？它解决了什么问题？](../by-domain/14-design-system.md#FB-14-CO-A-001)
- [FB-19-CO-A-011 Node.js 中进程和线程有什么区别？cluster 模块的作用是什么？](../by-domain/19-node-bff.md#FB-19-CO-A-011)

### 腾讯（4 道）

- [FB-03-CO-A-001 浏览器的合成层（Compositing Layer）是什么？如何触发？](../by-domain/03-browser.md#FB-03-CO-A-001)
- [FB-04-CO-A-002 HTTPS 的 TLS 握手过程是什么？](../by-domain/04-network.md#FB-04-CO-A-002)
- [FB-05-CA-A-001 下面代码存在什么安全问题？如何修复？](../by-domain/05-security.md#FB-05-CA-A-001)
- [FB-45-CO-A-001 小程序的双线程模型是什么？为什么采用这种架构？](../by-domain/45-mini-program.md#FB-45-CO-A-001)

### 美团（4 道）

- [FB-01-CA-A-003 下面代码的输出顺序是什么？](../by-domain/01-javascript.md#FB-01-CA-A-003)
- [FB-06-CA-A-004 分析下面 HTML 中各脚本的执行顺序。](../by-domain/06-html-css.md#FB-06-CA-A-004)
- [FB-08-CD-A-001 实现二分查找。](../by-domain/08-algorithms.md#FB-08-CD-A-001)
- [FB-17-CA-A-041 分析以下小程序 setData 代码的执行结果和性能影响](../by-domain/17-cross-platform.md#FB-17-CA-A-041)

### 百度（4 道）

- [FB-08-CD-A-003 实现快速排序和归并排序。](../by-domain/08-algorithms.md#FB-08-CD-A-003)
- [FB-18-CO-A-009 RAG 的完整流程是什么？每个环节有哪些优化点？](../by-domain/18-ai-engineering.md#FB-18-CO-A-009)
- [FB-34-CO-A-016 图表库选型要考虑哪些因素](../by-domain/34-visualization-graphics.md#FB-34-CO-A-016)
- [FB-53-CO-A-001 快速排序、归并排序、堆排序各有什么特点和适用场景？](../by-domain/53-computer-science.md#FB-53-CO-A-001)

### 滴滴出行（4 道）

- [FB-17-CO-A-008 Taro 和 UniApp 有什么异同？各自适合什么场景？](../by-domain/17-cross-platform.md#FB-17-CO-A-008)
- [FB-19-CO-A-012 RESTful、GraphQL 和 tRPC 各有什么优缺点？如何选择？](../by-domain/19-node-bff.md#FB-19-CO-A-012)
- [FB-22-CO-A-014 SLI、SLO、SLA 分别是什么？请结合前端场景举例](../by-domain/22-deployment-sre.md#FB-22-CO-A-014)
- [FB-27-CO-A-008 SSR、SSG、ISR 有什么区别？各自适合什么场景？](../by-domain/27-performance.md#FB-27-CO-A-008)

### 京东（4 道）

- [FB-13-CO-A-002 Playwright 和 Cypress 各有什么优劣？如何选择？](../by-domain/13-code-quality.md#FB-13-CO-A-002)
- [FB-16-CO-A-009 Vue 3 的响应式 API 有哪些？ref 和 reactive 有什么区别？](../by-domain/16-vue.md#FB-16-CO-A-009)
- [FB-24-EN-A-003 如何设计前端日志采集方案？](../by-domain/24-frontend-operations.md#FB-24-EN-A-003)
- [FB-27-CO-A-013 Core Web Vitals 指标含义与优化](../by-domain/27-performance.md#FB-27-CO-A-013)


## 深入题（21 道）{#proficient}

### 字节跳动（3 道）

- [FB-01-CA-P-001 下面代码的输出是什么？（async/await 执行顺序）](../by-domain/01-javascript.md#FB-01-CA-P-001)
- [FB-03-CO-P-003 浏览器如何处理 JavaScript 执行对渲染和输入响应的影响？](../by-domain/03-browser.md#FB-03-CO-P-003)
- [FB-04-CO-P-001 HTTP/2 的 HPACK、Server Push 以及实际使用中有哪些关键问题？](../by-domain/04-network.md#FB-04-CO-P-001)

### 阿里巴巴（3 道）

- [FB-10-CO-P-001 Webpack Module Federation 的原理是什么？解决了什么问题？](../by-domain/10-build-tools.md#FB-10-CO-P-001)
- [FB-13-CO-P-007 使用 React Testing Library 测试组件时应避免哪些反模式？](../by-domain/13-code-quality.md#FB-13-CO-P-007)
- [FB-14-CO-P-002 受控组件与非受控组件同时支持时，内部状态如何设计？](../by-domain/14-design-system.md#FB-14-CO-P-002)

### 腾讯（3 道）

- [FB-03-CO-P-004 浏览器的内存管理机制是怎样的？前端常见的内存泄漏有哪些？](../by-domain/03-browser.md#FB-03-CO-P-004)
- [FB-04-CO-P-003 TLS 1.3 相比 TLS 1.2 有哪些改进？](../by-domain/04-network.md#FB-04-CO-P-003)
- [FB-05-SE-P-007 什么是供应链攻击？前端项目中有哪些典型风险点？](../by-domain/05-security.md#FB-05-SE-P-007)

### 美团（3 道）

- [FB-01-CD-P-002 手写一个 LRU Cache。](../by-domain/01-javascript.md#FB-01-CD-P-002)
- [FB-06-SC-P-001 设计一个企业级多主题切换系统。](../by-domain/06-html-css.md#FB-06-SC-P-001)
- [FB-08-CD-P-001 最长递增子序列。](../by-domain/08-algorithms.md#FB-08-CD-P-001)

### 百度（3 道）

- [FB-08-CD-P-003 编辑距离。](../by-domain/08-algorithms.md#FB-08-CD-P-003)
- [FB-18-CO-P-019 什么是 MCP（Model Context Protocol）？它解决了什么问题？](../by-domain/18-ai-engineering.md#FB-18-CO-P-019)
- [FB-34-CO-P-024 D3 与 ECharts 的取舍](../by-domain/34-visualization-graphics.md#FB-34-CO-P-024)

### 滴滴出行（3 道）

- [FB-17-PE-P-056 跨端应用的包体积优化有哪些深入手段？](../by-domain/17-cross-platform.md#FB-17-PE-P-056)
- [FB-19-CO-P-019 Node.js 的内存管理是怎样的？如何排查内存泄漏？](../by-domain/19-node-bff.md#FB-19-CO-P-019)
- [FB-22-CO-P-022 如何设计前端监控告警体系？](../by-domain/22-deployment-sre.md#FB-22-CO-P-022)

### 京东（3 道）

- [FB-13-EN-P-001 如何在 CI/CD 流程中设计前端测试流水线？](../by-domain/13-code-quality.md#FB-13-EN-P-001)
- [FB-16-CO-P-022 `script setup` 解决了什么问题？defineProps、defineEmits、defineExpose 怎么用？](../by-domain/16-vue.md#FB-16-CO-P-022)
- [FB-24-CO-P-002 如何制定前端 SLI/SLO？](../by-domain/24-frontend-operations.md#FB-24-CO-P-002)


## 架构题（12 道）{#architect}

### 阿里巴巴（2 道）

- [FB-10-CO-R-006 前端构建体系的演进路线应如何规划？](../by-domain/10-build-tools.md#FB-10-CO-R-006)
- [FB-13-SD-R-001 如何为大型前端项目设计一套完整的测试策略？](../by-domain/13-code-quality.md#FB-13-SD-R-001)

### 腾讯（2 道）

- [FB-03-SC-R-001 如何设计浏览器端的前端监控与可观测性体系？](../by-domain/03-browser.md#FB-03-SC-R-001)
- [FB-05-SE-R-002 如何治理前端供应链安全风险？](../by-domain/05-security.md#FB-05-SE-R-002)

### 美团（2 道）

- [FB-01-SC-R-001 在低代码平台中，如何安全执行用户自定义的 JavaScript 逻辑？](../by-domain/01-javascript.md#FB-01-SC-R-001)
- [FB-06-SC-R-001 如何设计一个支持 RTL、暗黑模式、多尺寸的主题系统？](../by-domain/06-html-css.md#FB-06-SC-R-001)

### 百度（2 道）

- [FB-08-SC-R-001 设计一个前端 LRU 缓存。](../by-domain/08-algorithms.md#FB-08-SC-R-001)
- [FB-18-SC-R-029 如何设计一个 Agent 系统？对比 ReAct 和 Plan-and-Execute](../by-domain/18-ai-engineering.md#FB-18-SC-R-029)

### 滴滴出行（2 道）

- [FB-17-SD-R-024 如何设计一个大型跨端应用的架构？](../by-domain/17-cross-platform.md#FB-17-SD-R-024)
- [FB-19-EN-R-030 Node.js 服务如何做容器化部署与 CI/CD？](../by-domain/19-node-bff.md#FB-19-EN-R-030)

### 京东（2 道）

- [FB-13-CO-R-001 代码质量与交付速度如何平衡？](../by-domain/13-code-quality.md#FB-13-CO-R-001)
- [FB-27-PE-R-008 如何优化前端包体积](../by-domain/27-performance.md#FB-27-PE-R-008)
