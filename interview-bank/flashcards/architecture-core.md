# 架构设计核心

> 本文件是 **系统架构与微前端** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **24** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 架构基础概念

- **Q**：MVC、MVVM、MVP、MVI 的区别与前端映射？  
  **A**：MVC：Model-View-Controller，C 接收输入调度 M/V，视图与模型可直连（Backbone 时代）。MVP：Presenter 接管全部视图逻辑，View 被动、可测性强。MVVM：ViewModel 通过**数据绑定**自动同步 View 与 Model（Vue、Angular 模板、Knockout）。MVI：单向数据流 Intent → Model → View（Redux/MobX 思路的强化）。React 本质是 View 层 + 单向数据流，常配合 MVI 式状态库。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-001)
- **Q**：什么是 BFF？它解决了什么问题？  
  **A**：Backend for Frontend：为每类前端（Web/App/小程序）配备专属的后端聚合层，负责**聚合多个微服务、裁剪字段、适配多端差异**。解决的问题：前端直连微服务导致多请求瀑布、过度取数、多端逻辑分散、后端服务与前端需求耦合。代价：多一层维护与运维成本，注意 BFF 退化成功能堆砌的"烂泥层"。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-002)
- **Q**：什么是 ADR（架构决策记录）？为什么要写？  
  **A**：轻量文档，记录一次架构决策的**背景、备选方案、决策与理由、影响**（状态：提议/接受/废弃）。价值：让"为什么这么做"不随人员流动丢失，后来者能评估决策前提是否仍成立，避免重复争论已否决的方案。放仓库与代码同演进，模板化（如 MADR）降低书写成本。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-006)
- **Q**：分层架构是什么？前端常见分层方式？  
  **A**：按职责把系统分为职责单向依赖的层，上层可依赖下层、反之禁止。前端常见分法：视图层（组件）→ 状态/逻辑层（store、hooks/composable）→ 服务层（API 请求封装）→ 基础设施层（http client、存储、埋点）。收益：关注点分离、可测试、替换成本低；关键纪律是**依赖方向与层间契约**。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-009)
- **Q**：什么是防腐层（Anti-Corruption Layer）？前端为什么需要？  
  **A**：在外部系统与本系统模型之间设一个**翻译层**，把外部数据结构转换成本地领域模型，阻止外部设计的腐化蔓延进来。前端场景：对接 legacy 后端接口时，在 service 层把后端 DTO 转成前端友好结构（字段重命名、拍平嵌套、类型矫正、兜底默认值），组件只依赖稳定模型——后端改版只改防腐层。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-012)
- **Q**：什么是依赖注入（DI）与控制反转（IoC）？前端的应用？  
  **A**：IoC：对象不自己创建依赖，由外部容器/调用方注入，反转了依赖创建的控制权。DI 是实现 IoC 的常见方式。收益：解耦、可替换实现、易测试（注入 mock）。前端实例：Angular 的 DI 容器、Vue 的 provide/inject、React 的 Context、把 http client/logger 作为参数传入 service 而非内部 import。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-011)
- **Q**：什么是事件驱动架构？前端典型场景？  
  **A**：组件间通过**发布/订阅事件**通信而非直接调用：生产者发事件、消费者订阅，彼此解耦。前端场景：跨组件通信（EventBus/mitt）、微前端子应用间通信、埋点与监控数据流、实时协同（消息驱动 UI 更新）。代价：数据流隐式、调试链路长，需配合事件命名规范与追踪工具。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-008)
- **Q**：什么是康威定律？对前端架构的影响？  
  **A**："系统的架构会复制组织的沟通结构"。影响：想让前端按业务域拆分（微前端/模块化），前提是**团队也按业务域组织**；反之康威定律也可反向利用（逆康威策略）——先调整团队结构来引导想要的架构。跨团队共享组件天然难，因为沟通成本高于内部复用。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-A-019)
- **Q**：模块化、组件化、服务化的区别与联系？  
  **A**：模块化：代码组织维度，按功能拆成可导入的模块（ESM/包）。组件化：UI 维度，把界面拆成自治可复用的组件（props/事件契约）。服务化：部署与运行维度，把能力拆成独立部署的服务（微服务/BFF）。粒度与关注点不同但思想一致：高内聚低耦合 + 明确契约；可视为同一原则在代码、界面、系统三个层面的映射。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-A-013)
- **Q**：技术选型的一般流程与关键维度？  
  **A**：流程：明确约束与目标 → 列候选 → 建评估矩阵 → POC 验证关键风险 → 决策（写 ADR）→ 试点 → 推广。维度：社区生态与维护健康度（下载量、发版频率、issue 响应）、团队学习成本、与现有栈兼容性、性能/体积、长期维护风险、招聘难度、License。原则：**没有最好只有最适合当前约束**。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-B-005)
- **Q**：整洁架构 / 六边形架构如何在前端落地？  
  **A**：核心思想：业务核心（领域模型、用例）不依赖框架、UI、HTTP 等外部细节；通过**端口与适配器**（接口 + 注入实现）让外层依赖内层。前端落地：domain 层（纯 TS 业务规则）→ usecase 层（编排）→ adapter 层（API、存储）→ framework 层（React/Vue 组件）。收益：业务逻辑脱离框架可测可迁移；成本：小项目会过度设计。[详细解析](../by-domain/25-system-architecture.md#FB-25-CO-P-003)
- **Q**：如何处理遗留系统的渐进式重构？  
  **A**：原则：**不重写、绞杀者模式（Strangler Fig）**——新功能用新架构实现，旧功能按边界逐步迁移替换，新旧共存直到旧模块被"绞杀"。手段：路由级分流新旧页面、微前端共存、防腐层隔离旧接口、特性开关控制灰度。全程保持可发布状态，用测试与监控兜底，避免大爆炸重写（历史上多数失败）。[详细解析](../by-domain/25-system-architecture.md#FB-25-CP-A-015)

## 微前端

- **Q**：什么是微前端？解决什么问题？  
  **A**：把单体前端拆成**独立开发、独立构建、独立部署、独立运行**的子应用，运行时由基座（或浏览器）组合成整体。解决：巨石应用协作冲突、技术栈升级困难、发布互相阻塞、团队边界不清。代价：运行时性能开销、依赖治理、一致性与工程复杂度——**小团队/小项目不要为微而微**。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-B-001)
- **Q**：常见微前端实现方案有哪些？  
  **A**：① iframe：天然隔离（JS/CSS/全局变量），但通信麻烦、路由/弹层/体验差；② single-spa/qiankun：JS 沙箱 + 生命周期编排（qiankun 基于 single-spa 增强）；③ **Module Federation**：构建时模块级共享，运行时按需加载远程模块，无基座耦合；④ Web Components：浏览器原生封装（Custom Elements + Shadow DOM）；⑤ 服务端集成（SSI/ESI）。选型看隔离要求与共享粒度。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-B-003)
- **Q**：qiankun 中子应用要暴露哪些生命周期？  
  **A**：子应用导出三个钩子：`bootstrap`（首次挂载前初始化一次）、`mount`（每次激活渲染，拿到 props 与容器）、`unmount`（卸载时清理 DOM/定时器/监听）。基座 `registerMicroApps` 注册子应用（名称、entry、容器、激活规则 activeRule），`start()` 启动路由劫持与调度。unmount 里不做清理是微前端内存泄漏的常见源头。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-B-004)
- **Q**：single-spa 与 qiankun 的关系？  
  **A**：single-spa 是底层**生命周期编排框架**：按路由激活规则加载/挂载/卸载子应用，但不含沙箱与资源加载方案。qiankun = single-spa + **JS 沙箱**（Proxy 快照）+ HTML Entry 资源加载 + 样式隔离 + 预加载，开箱即用。理解：single-spa 管"何时加载谁"，qiankun 解决"如何安全地跑在一起"。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-B-005)
- **Q**：qiankun 的 JS 沙箱实现原理？  
  **A**：核心是**用 Proxy 代理 window**：子应用对全局变量的读写落在代理对象上而非真实 window。单实例用快照沙箱（激活时恢复快照、卸载时记录 diff）；多实例用 Proxy 沙箱（每个子应用一个 fakeWindow，读写隔离）。局限：无法 100% 隔离——`document` 副作用、定时器、原生事件监听、对真实 window 的逃逸引用仍需框架打补丁。[详细解析](../by-domain/26-micro-frontend.md#FB-26-FS-A-009)
- **Q**：微前端样式隔离有哪些方案？  
  **A**：① **Shadow DOM**：浏览器原生强隔离（内外样式互不影响），但弹窗组件挂载点、全局主题注入有坑；② CSS 命名空间/前缀（postcss 插件统一加前缀，约定成本低）；③ CSS Modules / scoped（编译期 hash 化类名，框架原生支持）；④ qiankun experimentalStyleIsolation（自动加属性选择器）。实战常组合：工程规范 + 编译期 hash + 运行时沙箱兜底。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-B-007)
- **Q**：微前端公共依赖共享有哪些思路？  
  **A**：① **externals + CDN/基座注入**：React 等大包不打包，运行时从基座 window 取；② Module Federation 的 **shared** 配置（构建时声明共享单例与版本协商）；③ import map（浏览器原生模块映射）。注意点：共享依赖需约定版本策略（单例要求）、semver 兼容范围，版本冲突会导致"两个 React"类诡异 bug。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-B-008)
- **Q**：Module Federation 的共享依赖机制如何工作？  
  **A**：构建时各应用声明 exposes（对外提供模块）、remotes（消费的远程入口）、**shared**（共享依赖及版本/单例策略）。运行时 host 加载 remote 的 manifest（remoteEntry.js）按需取模块；shared 依赖由运行时协商：多个应用声明同包时按 semver 选**满足条件的最高版本单例**复用，不满足则各自加载（可能多实例）。singleton: true 强制单例，冲突时报错。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-A-011)
- **Q**：微前端子应用间如何通信？应该避免什么？  
  **A**：方式：① 基座下发 props（初始化数据、用户信息）；② **自定义事件 / 事件总线**（qiankun initGlobalState、mitt）；③ URL/路由携带状态；④ 共享存储（localStorage + storage 事件）；⑤ 直接 import 共享模块（同构建体系内）。避免：子应用直接读写彼此的内部状态与 DOM、循环依赖式通信、把基座做成"上帝应用"。原则：数据自上而下、事件自下而上。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-A-016)
- **Q**：微前端场景下基座与子应用的路由如何协调？  
  **A**：基座按 **activeRule**（如 `/app-vue` 前缀）把路由分发给子应用，子应用内部路由以 `base` 前缀接管剩余部分。要点：① 路由模式统一（都 history 或都 hash，混用需额外处理）；② 子应用独立运行时 base 为 `/`，嵌入基座时为约定前缀（通过注入的 `__INJECTED_PUBLIC_PATH_BY_QIANKUN__` 等区分）；③ 子应用内部跳其他子应用要经基座导航 API 而非直接改 location。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CO-B-006)
- **Q**：什么时候应该选择微前端，什么时候不应该？  
  **A**：应该：多团队并行开发同一站点且需要**独立部署**、巨石应用渐进重构、技术栈迁移过渡期、系统收购整合。不应该：团队规模小（< 10 人）、应用不复杂、核心诉求只是代码复用（用组件库/npm 包）、对首屏性能极致要求（运行时成本）。判断标准：**组织与发布独立性诉求 > 技术诉求**时才值得。[详细解析](../by-domain/26-micro-frontend.md#FB-26-CP-P-025)
- **Q**：微前端和 Monorepo 各适合什么场景？能同时使用吗？  
  **A**：解决不同维度问题：Monorepo 管**代码组织**（同仓库多包、共享源码、统一工具链），微前端管**运行时与交付**（独立部署、运行时组合）。可以且常同时用：同一 Monorepo 里放基座与各子应用，共享 lint 配置、组件库、工具函数；构建部署仍各自独立。注意 Monorepo 里的子应用若强绑版本一起发布，就削弱了微前端的独立交付价值。[详细解析](../by-domain/26-micro-frontend.md#FB-26-SC-R-001)
