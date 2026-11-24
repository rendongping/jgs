# 前端架构师术语表

> 统一汇总本知识库中出现的关键术语，按领域分类，方便快速查阅。

---

## 通用术语

| 术语 | 英文 | 解释 |
|------|------|------|
| 架构师 | Architect | 负责系统设计、技术选型、技术战略的技术负责人 |
| 技术债 | Technical Debt | 为短期目标采取非最优方案而积累的长期成本 |
| 可观测性 | Observability | 通过外部输出理解系统内部状态的能力 |
| SLO | Service Level Objective | 服务等级目标 |
| SLA | Service Level Agreement | 服务等级协议 |
| ADR | Architecture Decision Record | 架构决策记录 |
| POC | Proof of Concept | 概念验证 |
| Trade-off | Trade-off | 权衡，技术选型中不可避免的取舍 |

---

## Level 01 基础层

### F01 JavaScript

| 术语 | 解释 |
|------|------|
| 事件循环 | Event Loop，JavaScript 异步任务的调度机制 |
| 闭包 | Closure，函数记住其词法作用域的能力 |
| 原型链 | Prototype Chain，对象属性查找的链式机制 |
| this 绑定 | this 在函数调用时的指向规则 |
| 微任务 | Microtask，Promise.then 等优先级高于宏任务的任务 |
| 宏任务 | Macrotask，setTimeout、I/O 等任务 |
| V8 | Google 开发的 JavaScript 引擎 |

### F02 TypeScript

| 术语 | 解释 |
|------|------|
| 泛型 | Generic，支持类型参数化的类型系统特性 |
| 类型体操 | 用 TypeScript 类型系统编写复杂类型逻辑 |
| 类型收窄 | Type Narrowing，缩小变量类型的过程 |
| 结构类型 | Structural Typing，基于结构而非名义的类型兼容 |
| 逆变/协变 | Variance，类型参数在复合类型中的传递方向 |

### F03 Browser

| 术语 | 解释 |
|------|------|
| DOM | Document Object Model，文档对象模型 |
| CSSOM | CSS Object Model，CSS 对象模型 |
| Render Tree | 渲染树，DOM 和 CSSOM 合成后的结果 |
| 重排 | Reflow，元素几何属性变化导致的重新计算布局 |
| 重绘 | Repaint，元素外观变化但不影响布局 |
| 合成层 | Composite Layer，GPU 独立渲染的图层 |
| 事件冒泡/捕获 | 事件在 DOM 中传播的两种方式 |

### F04 Network

| 术语 | 解释 |
|------|------|
| HTTP | 超文本传输协议 |
| TCP | 传输控制协议，面向连接的可靠传输 |
| UDP | 用户数据报协议，无连接的快速传输 |
| DNS | 域名系统，域名到 IP 的解析服务 |
| CDN | 内容分发网络 |
| WebSocket | 全双工通信协议 |
| RESTful | 基于 HTTP 的 API 设计风格 |
| GraphQL | Facebook 提出的查询语言 |

### F05 Security

| 术语 | 解释 |
|------|------|
| XSS | 跨站脚本攻击 |
| CSRF | 跨站请求伪造 |
| CSP | Content Security Policy，内容安全策略 |
| MITM | 中间人攻击 |
| OAuth 2.0 | 授权框架 |
| CORS | 跨域资源共享 |

### F06 HTML/CSS

| 术语 | 解释 |
|------|------|
| 语义化 HTML | Semantic HTML，用恰当标签表达内容结构，利于 SEO 与无障碍 |
| BEM | Block-Element-Modifier，CSS 类名命名方法论 |
| 盒模型 | Box Model，content/padding/border/margin 的尺寸计算模型 |
| 层叠与优先级 | Cascade & Specificity，CSS 规则冲突时的裁决机制 |
| Flexbox | 弹性盒子，一维布局模型 |
| Grid | 网格布局，二维布局模型 |
| 容器查询 | Container Queries，基于容器尺寸而非视口的响应式样式 |
| CSS 自定义属性 | CSS Custom Properties，运行时可变的样式变量 |

### F07 Accessibility (A11y)

| 术语 | 解释 |
|------|------|
| WCAG | Web Content Accessibility Guidelines，Web 内容无障碍指南 |
| WAI-ARIA | 为动态组件补充角色/状态/属性的无障碍规范 |
| 屏幕阅读器 | Screen Reader，将界面内容转为语音或盲文的辅助技术 |
| 无障碍树 | Accessibility Tree，浏览器暴露给辅助技术的结构树 |
| 焦点管理 | Focus Management，键盘导航中焦点顺序与可见性的控制 |
| 颜色对比度 | Color Contrast，文本与背景明度比，WCAG 要求至少 4.5:1 |

### F08 Data Structures & Algorithms

| 术语 | 解释 |
|------|------|
| 大 O 表示法 | Big O，算法随输入规模增长的时间/空间开销度量 |
| 哈希表 | Hash Table，基于散列函数实现平均 O(1) 查找的键值结构 |
| LRU | Least Recently Used，最近最少使用缓存淘汰策略 |
| 双指针 | Two Pointers，用两个指针遍历数组/链表的常用技巧 |
| 单调栈 | Monotonic Stack，维护单调性以解决"下一个更大元素"类问题 |
| 动态规划 | Dynamic Programming，利用重叠子问题与最优子结构求解的范式 |
| 二叉搜索树 | Binary Search Tree，左小右大的有序树结构 |

### F09 Design Patterns

| 术语 | 解释 |
|------|------|
| SOLID | 面向对象设计五原则（单一职责、开闭、里氏替换、接口隔离、依赖倒置） |
| 观察者模式 | Observer，发布-订阅式的事件解耦模式 |
| 策略模式 | Strategy，将可互换算法封装为统一接口 |
| 工厂模式 | Factory，将对象创建逻辑与使用逻辑分离 |
| 依赖注入 | Dependency Injection，由外部注入依赖而非内部创建 |
| 组合优于继承 | Composition over Inheritance，优先用组合复用行为 |
| 重构 | Refactoring，不改变外部行为前提下改善代码内部结构 |

---

## Level 02 工程化层

### E01 Build Tools

| 术语 | 解释 |
|------|------|
| Webpack | 模块打包工具 |
| Vite | 基于 ES Module 的快速构建工具 |
| Rollup | 适合库打包的构建工具 |
| esbuild | 基于 Go 的高速打包器 |
| Rspack | 基于 Rust 的 Webpack 兼容打包器 |
| Tree Shaking | 移除未使用代码的优化技术 |
| Code Splitting | 代码分割，按需加载 |

### E02 Monorepo

| 术语 | 解释 |
|------|------|
| Monorepo | 单个仓库管理多个项目 |
| Workspace | 工作区，Monorepo 中的子包管理 |
| pnpm workspace | pnpm 的 Monorepo 方案 |
| Nx | 企业级 Monorepo 工具 |
| Turborepo | Vercel 提供的 Monorepo 构建缓存工具 |
| Affected | 只构建受代码变更影响的项目 |

### E03 CI/CD

| 术语 | 解释 |
|------|------|
| CI | Continuous Integration，持续集成 |
| CD | Continuous Delivery/Deployment，持续交付/部署 |
| Pipeline | 流水线，自动化的构建发布流程 |
| GitHub Actions | GitHub 的 CI/CD 服务 |
| Docker | 容器化平台 |
| Artifact | 构建产物 |

### E04 Code Quality

| 术语 | 解释 |
|------|------|
| ESLint | JavaScript/TypeScript 静态分析工具 |
| Prettier | 代码格式化工具 |
| Husky | Git hooks 工具 |
| lint-staged | 只对暂存区文件运行 lint |
| Unit Test | 单元测试 |
| E2E Test | 端到端测试 |
| Mutation Testing | 变异测试 |

### E05 Design System

| 术语 | 解释 |
|------|------|
| Design Token | 设计令牌，如颜色、字体、间距等原子化设计变量 |
| Storybook | UI 组件开发和文档工具 |
| Atomic CSS | 原子化 CSS |
| CSS in JS | 在 JS 中写 CSS 的方案 |
| A11y | Accessibility，可访问性 |

### E06 React / E07 Vue

| 术语 | 解释 |
|------|------|
| 虚拟 DOM | Virtual DOM，内存中的 DOM 表示 |
| Diff 算法 | 比较新旧虚拟 DOM 差异的算法 |
| 响应式系统 | 数据变化自动驱动 UI 更新的机制 |
| Hooks | React 的函数组件状态逻辑复用机制 |
| Composition API | Vue 3 的组合式 API |
| 调度机制 | Scheduler，协调任务优先级的机制 |

### E08 Cross Platform

| 术语 | 解释 |
|------|------|
| React Native | 用 React 开发原生应用的框架 |
| Flutter | Google 的跨端 UI 框架 |
| Taro | 京东的跨端开发框架 |
| UniApp | DCloud 的跨端开发框架 |
| Electron | 桌面应用开发框架 |
| 小程序 | 微信/支付宝等超级 App 内的轻应用 |

### E09 AI Engineering

| 术语 | 解释 |
|------|------|
| LLM | Large Language Model，大语言模型 |
| Prompt | 给模型的输入指令 |
| RAG | Retrieval-Augmented Generation，检索增强生成 |
| Agent | 能感知、决策、执行任务的智能体 |
| Embedding | 将文本转化为向量的技术 |
| Function Calling | 模型调用外部函数的能力 |
| Token | 大模型处理文本的最小单位 |

### E10 Node.js / BFF

| 术语 | 解释 |
|------|------|
| Node.js | JavaScript 服务端运行时 |
| BFF | Backend for Frontend，面向前端的后端 |
| SSR | Server-Side Rendering，服务端渲染 |
| SSG | Static Site Generation，静态站点生成 |
| ISR | Incremental Static Regeneration，增量静态再生 |
| Serverless | 无服务器计算 |
| Edge Function | 运行在边缘节点的函数 |

### E11 Git Workflow

| 术语 | 解释 |
|------|------|
| Git Flow | 经典分支模型，feature / develop / release / hotfix 分支 |
| Trunk Based Development | 主干开发，短生命周期分支 + 频繁合入主干 |
| Conventional Commits | 约定式提交规范，如 `feat:` / `fix:` 前缀 |
| SemVer | Semantic Versioning，语义化版本号（主版本.次版本.修订号） |
| Changesets | Monorepo 中管理版本号与变更日志的工具 |
| Rebase | 变基，将分支提交重放到新的基点上 |
| CODEOWNERS | 声明目录与代码负责人的文件，用于自动指派评审 |

### E12 Developer Experience

| 术语 | 解释 |
|------|------|
| DX | Developer Experience，开发者体验 |
| 内循环 | Inner Loop，编码-运行-调试的本地快速反馈环 |
| 脚手架 | Scaffold / CLI，项目与模块的初始化生成工具 |
| 开发者门户 | Developer Portal，统一的服务/文档/工具入口，如 Backstage |
| 文档工程 | Docs as Code，文档随代码同库管理、评审与发布 |
| 研发效能 | Developer Productivity，常以 DORA 指标度量 |

### E13 Deployment & SRE

| 术语 | 解释 |
|------|------|
| SRE | Site Reliability Engineering，站点可靠性工程 |
| 蓝绿发布 | Blue-Green Deployment，两套环境切换流量的发布方式 |
| 金丝雀发布 | Canary Release，先向小部分用户放量的发布方式 |
| 回滚 | Rollback，发布异常时恢复到上一稳定版本 |
| RTO | Recovery Time Objective，故障恢复时间目标 |
| RPO | Recovery Point Objective，数据可丢失的时间点目标 |
| 可用性 | Availability，常用"几个 9"衡量，如 99.95% |
| 不可变基础设施 | Immutable Infrastructure，以替换代替原地修改的运维范式 |

### E14 Package & Supply Chain

| 术语 | 解释 |
|------|------|
| Lockfile | 锁定依赖精确版本与完整依赖树的文件 |
| SBOM | Software Bill of Materials，软件物料清单 |
| 依赖审计 | Dependency Audit，检查依赖已知漏洞，如 npm audit |
| SLSA | Supply-chain Levels for Software Artifacts，供应链安全成熟度框架 |
| 私有 Registry | Private Registry，企业自建包仓库，如 Verdaccio / Nexus |
| 幽灵依赖 | Phantom Dependency，未在 package.json 声明却可引用的依赖 |
| 依赖混淆 | Dependency Confusion，利用公私有包同名实施的投毒攻击 |

---

## Level 03 架构层

### A01 System Architecture

| 术语 | 解释 |
|------|------|
| MVC | Model-View-Controller，模型-视图-控制器 |
| MVVM | Model-View-ViewModel，模型-视图-视图模型 |
| BFF | Backend for Frontend |
| DDD | Domain-Driven Design，领域驱动设计 |
| 防腐层 | Anti-Corruption Layer，隔离外部模型变化的层 |
| 限界上下文 | Bounded Context，DDD 中的业务边界 |

### A02 Micro Frontend

| 术语 | 解释 |
|------|------|
| 微前端 | 将前端应用拆分为可独立部署的子应用 |
| qiankun | 阿里开源的微前端框架 |
| single-spa | 微前端框架 |
| Module Federation | Webpack 5 的模块共享能力 |
| Web Components | 浏览器原生组件标准 |

### A03 Performance

| 术语 | 解释 |
|------|------|
| LCP | Largest Contentful Paint |
| INP | Interaction to Next Paint |
| CLS | Cumulative Layout Shift |
| FCP | First Contentful Paint |
| TTFB | Time to First Byte |
| 懒加载 | Lazy Loading |
| 预加载 | Preload/Prefetch |

### A04 Quality

| 术语 | 解释 |
|------|------|
| 单元测试 | Unit Test |
| 集成测试 | Integration Test |
| E2E 测试 | End-to-End Test |
| Code Review | 代码审查 |
| 灰度发布 | 逐步放量发布 |
| 回归测试 | Regression Test |

### A05 Data & State

| 术语 | 解释 |
|------|------|
| 服务端状态 | 来自服务端的数据状态 |
| 客户端状态 | 前端本地管理的状态 |
| 乐观更新 | Optimistic Update |
| 缓存失效 | Cache Invalidation |
| 最终一致性 | Eventual Consistency |
| CRDT | Conflict-free Replicated Data Type |

### A06 Observability

| 术语 | 解释 |
|------|------|
| Logs | 日志 |
| Metrics | 指标 |
| Traces | 追踪 |
| SLO/SLA | 服务等级目标/协议 |
| Error Budget | 错误预算 |
| MTTD | Mean Time To Detect |
| MTTR | Mean Time To Repair |

### A07 Security Architecture

| 术语 | 解释 |
|------|------|
| 威胁建模 | Threat Modeling，系统化识别、评估系统安全威胁的方法 |
| STRIDE | 微软提出的威胁分类模型（仿冒/篡改/抵赖/信息泄露/拒绝服务/提权） |
| SDL | Security Development Lifecycle，安全开发生命周期 |
| 零信任 | Zero Trust，默认不信任任何内外部请求的安全架构 |
| 最小权限 | Principle of Least Privilege，仅授予完成任务所需的最小权限 |
| 纵深防御 | Defense in Depth，多层防御而非依赖单点防护 |
| 隐私设计 | Privacy by Design，在系统设计阶段内嵌隐私保护 |
| GDPR | 欧盟《通用数据保护条例》 |

### A08 Real-time

| 术语 | 解释 |
|------|------|
| SSE | Server-Sent Events，服务端到客户端的单向推送协议 |
| 长轮询 | Long Polling，客户端挂起等待服务端数据的准实时方案 |
| OT | Operational Transformation，协同编辑的操作转换算法 |
| 心跳保活 | Heartbeat，长连接中定期探测对端存活的机制 |
| 断线重连 | Reconnection，连接中断后按指数退避等策略重连 |
| 在线状态 | Presence，展示协作者在线/离线状态的能力 |
| 房间/频道 | Room / Channel，实时消息分发的逻辑分组 |

### A09 Internationalization

| 术语 | 解释 |
|------|------|
| i18n | Internationalization，国际化（i 与 n 之间共 18 个字母） |
| l10n | Localization，本地化，将产品适配特定语言与地区 |
| Locale | 语言与地区的组合标识，如 zh-CN / en-US |
| ICU Message Format | 支持复数、性别、变量插值的消息格式标准 |
| CLDR | Unicode 通用 Locale 数据仓库，提供日期/数字/货币格式数据 |
| RTL | Right-to-Left，阿拉伯语/希伯来语等从右向左的书写方向 |
| 伪本地化 | Pseudo-localization，用伪造译文提前暴露 i18n 问题 |

### A10 Visualization & Graphics

| 术语 | 解释 |
|------|------|
| SVG | Scalable Vector Graphics，可缩放矢量图形 |
| Canvas | 基于像素的 2D 位图画布 API |
| WebGL | 在浏览器中调用 GPU 的 3D 图形 API |
| WebGPU | 下一代浏览器图形与通用计算 API |
| D3.js | 数据驱动文档（Data-Driven Documents）的可视化库 |
| 脏矩形 | Dirty Rectangle，只重绘变化区域的渲染优化 |
| 数据抽稀 | Data Sampling/Decimation，大数据量下的降采样渲染策略 |
| OffscreenCanvas | 可在 Worker 中渲染的离屏画布 |

### A11 Serverless / Edge

| 术语 | 解释 |
|------|------|
| FaaS | Function as a Service，函数即服务 |
| 边缘计算 | Edge Computing，在靠近用户的边缘节点执行计算 |
| 冷启动 | Cold Start，函数实例首次调用的初始化延迟 |
| V8 Isolate | Cloudflare Workers 采用的轻量级隔离运行时 |
| ESR | Edge Side Rendering，在边缘节点进行页面渲染 |
| 边缘 KV | 分布在边缘节点的键值存储，如 Workers KV |
| 回源 | Origin Pull，边缘节点缓存未命中时回源站取数据 |

### A12 Data Engineering

| 术语 | 解释 |
|------|------|
| 埋点 | Tracking，采集用户行为与业务事件的数据上报代码 |
| A/B 测试 | 通过随机对照实验评估改动效果的实验方法 |
| 北极星指标 | North Star Metric，指引团队方向的核心单一指标 |
| 漏斗分析 | Funnel Analysis，分析用户在多步流程中的逐级转化 |
| 留存率 | Retention Rate，用户在首次使用后持续回访的比例 |
| 归因分析 | Attribution，将转化结果归因到流量来源或触点 |
| 事件模型 | Event Model，"事件-属性-用户"的行为数据抽象 |

---

## Level 04 领导力层

### L01 Business

| 术语 | 解释 |
|------|------|
| 业务价值 | Business Value，技术对业务的贡献 |
| ROI | Return on Investment，投资回报率 |
| 用户旅程 | User Journey |
| 转化率 | Conversion Rate |

### L02 Team

| 术语 | 解释 |
|------|------|
| Code Review | 代码评审 |
| 技术分享 | Tech Talk |
| 导师制 | Mentorship |
| 梯队建设 | Team Ladder |

### L03 Strategy

| 术语 | 解释 |
|------|------|
| 技术路线图 | Technology Roadmap |
| 技术雷达 | Technology Radar |
| 创新技术评估 | Innovation Assessment |
| 组织级体系 | Organization-level System |

### L04 Communication

| 术语 | 解释 |
|------|------|
| 向上管理 | Managing Up，主动管理与上级预期和信息的沟通方式 |
| 技术写作 | Technical Writing，面向读者的结构化技术表达 |
| 金字塔原理 | Minto Pyramid Principle，结论先行、以上统下的表达结构 |
| 电梯演讲 | Elevator Pitch，在极短时间内讲清核心价值 |
| 利益相关者 | Stakeholder，受决策影响或能影响决策的相关方 |
| 冲突管理 | Conflict Resolution，识别并化解分歧的沟通方法 |
| 非暴力沟通 | Nonviolent Communication，观察-感受-需要-请求的沟通框架 |

### L05 Project Management

| 术语 | 解释 |
|------|------|
| 敏捷开发 | Agile，以迭代和反馈应对不确定性的开发方式 |
| Scrum | 以固定迭代（Sprint）为核心的敏捷框架 |
| OKR | Objectives & Key Results，目标与关键结果管理方法 |
| 里程碑 | Milestone，项目关键阶段的标志性节点 |
| 风险管理 | Risk Management，识别、评估、应对项目风险 |
| 关键路径 | Critical Path，决定项目最短工期的任务链 |
| 燃尽图 | Burndown Chart，迭代剩余工作量随时间变化图 |

### L06 Hiring

| 术语 | 解释 |
|------|------|
| 结构化面试 | Structured Interview，统一题库与评分标准的面试方法 |
| STAR 法则 | Situation-Task-Action-Result，行为面试的提问框架 |
| 绩效评估 | Performance Review，周期性的绩效反馈与评定 |
| 职级体系 | Career Ladder，岗位能力等级与晋升通道设计 |
| 心理安全感 | Psychological Safety，敢于表达而不惧惩罚的团队氛围 |
| 胜任力模型 | Competency Model，岗位所需能力的结构化描述 |
| 接班人计划 | Succession Planning，关键岗位的继任者培养机制 |

### L07 Tech Branding

| 术语 | 解释 |
|------|------|
| 技术品牌 | Tech Branding，团队/个人在技术社区的认知与口碑 |
| 雇主品牌 | Employer Branding，组织作为雇主的市场形象 |
| 开源治理 | Open Source Governance，开源项目的许可、合规与运营 |
| 技术布道 | Developer Advocacy，向社区传播技术理念与实践 |
| CFP | Call for Papers/Proposals，技术会议的议题征集 |
| 个人 IP | Personal Brand，个人在专业领域的辨识度与影响力 |
| 社区运营 | Community Building，技术社群的组织与活跃运营 |

### L08 Tech Governance

| 术语 | 解释 |
|------|------|
| 技术治理 | Tech Governance，对技术标准、架构与资产的组织级管控 |
| 架构评审委员会 | Architecture Review Board，重大架构决策的评审机制 |
| 变革管理 | Change Management，系统性推动组织变革落地的方法 |
| Kotter 八步法 | John Kotter 提出的领导变革八个步骤 |
| 康威定律 | Conway's Law，系统结构会映射组织的沟通结构 |
| 破窗效应 | Broken Windows Theory，纵容小问题会导致质量持续滑坡 |
| 技术标准 | Technical Standards，团队/组织统一遵循的技术规范 |

---

> **最后更新**：2026-10-10
