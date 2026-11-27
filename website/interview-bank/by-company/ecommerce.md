# 按公司类型：电商（E-commerce）

> **定位**：面向电商平台类公司前端岗位的备考视图。
> "风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重，非官方题库。
> 共收录 **75** 道题（基础 15 / 进阶 30 / 深入 20 / 架构 10），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = 性能工程、行业特化、前端运维与监控、可观测性、低代码 / 搭建、实时与协同、设计体系与组件库；题型 = PE（性能优化题）、SC（场景设计题）、SD（系统设计题）、CO（概念题）、IN（行业认知题）、EN（工程化题）；难度配比 ≈ 基础 15 / 进阶 30 / 深入 20 / 架构 10；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 风格说明

公开面经中公认的电商公司面试特点：重**高并发大促场景**（秒杀、库存、下单链路）下的**性能优化与稳定性**；活动页快速交付常涉及**低代码/搭建**；关注监控告警与应急预案；大促值班、压测保障等业务话题常作为场景题背景。


## 基础题（15 道）{#basic}

### 设计体系与组件库（3 道）

- [FB-14-CO-B-001 什么是 Design Token？它解决了什么问题？](../by-domain/14-design-system.md#FB-14-CO-B-001)
- [FB-14-CO-B-002 原子设计（Atomic Design）的五个层级是什么？](../by-domain/14-design-system.md#FB-14-CO-B-002)
- [FB-14-CO-B-003 什么是受控组件（Controlled）和非受控组件（Uncontrolled）？](../by-domain/14-design-system.md#FB-14-CO-B-003)

### 前端运维与监控（2 道）

- [FB-24-CO-B-001 什么是前端可观测性？它与传统“看日志”有什么区别？](../by-domain/24-frontend-operations.md#FB-24-CO-B-001)
- [FB-24-CO-B-002 Core Web Vitals 包含哪些指标？各自的目标阈值是多少？](../by-domain/24-frontend-operations.md#FB-24-CO-B-002)

### 性能工程（2 道）

- [FB-27-CO-B-001 什么是 RAIL 模型？它如何指导前端性能优化？](../by-domain/27-performance.md#FB-27-CO-B-001)
- [FB-27-CO-B-002 什么是 Core Web Vitals？LCP、INP、CLS 分别衡量什么？](../by-domain/27-performance.md#FB-27-CO-B-002)

### 可观测性（2 道）

- [FB-30-CO-B-001 可观测性的三大支柱是什么？它们之间有什么关系？](../by-domain/30-observability.md#FB-30-CO-B-001)
- [FB-30-CO-B-002 日志、指标、链路分别适合解决什么问题？](../by-domain/30-observability.md#FB-30-CO-B-002)

### 实时与协同（2 道）

- [FB-32-CO-B-001 WebSocket、SSE、长轮询分别适用于什么场景？](../by-domain/32-real-time.md#FB-32-CO-B-001)
- [FB-32-CO-B-002 WebRTC 的核心概念是什么？](../by-domain/32-real-time.md#FB-32-CO-B-002)

### 低代码 / 搭建（2 道）

- [FB-52-CO-B-001 低代码（Low-Code）和无代码（No-Code）有什么区别？](../by-domain/52-low-code.md#FB-52-CO-B-001)
- [FB-52-CO-B-002 什么是搭建协议（Schema）？它在低代码平台中起什么作用？](../by-domain/52-low-code.md#FB-52-CO-B-002)

### 行业特化（2 道）

- [FB-56-CO-B-002 toB 与 toC 产品在前端层面的核心差异是什么？](../by-domain/56-industry.md#FB-56-CO-B-002)
- [FB-56-CO-B-003 电商行业前端需要重点关注哪些技术场景？](../by-domain/56-industry.md#FB-56-CO-B-003)


## 进阶题（30 道）{#advanced}

### 设计体系与组件库（5 道）

- [FB-14-CO-A-001 什么是 Headless UI？它解决了什么问题？](../by-domain/14-design-system.md#FB-14-CO-A-001)
- [FB-14-CO-A-002 CSS-in-JS、CSS Modules、BEM 三种方案如何选型？](../by-domain/14-design-system.md#FB-14-CO-A-002)
- [FB-14-SC-A-001 如何基于 Design Token 实现多主题切换？](../by-domain/14-design-system.md#FB-14-SC-A-001)
- [FB-14-SC-A-002 设计一个组件库的深色模式（Dark Mode）方案时需要考虑哪些问题？](../by-domain/14-design-system.md#FB-14-SC-A-002)
- [FB-14-SC-A-004 设计一个通用 Modal 组件时，API 应该如何设计？](../by-domain/14-design-system.md#FB-14-SC-A-004)

### 前端运维与监控（5 道）

- [FB-24-EN-A-003 如何设计前端日志采集方案？](../by-domain/24-frontend-operations.md#FB-24-EN-A-003)
- [FB-24-EN-A-006 前端灰度发布与回滚的监控要点有哪些？](../by-domain/24-frontend-operations.md#FB-24-EN-A-006)
- [FB-24-PE-A-004 如何检测和分析前端长任务与页面卡顿？](../by-domain/24-frontend-operations.md#FB-24-PE-A-004)
- [FB-24-SC-A-001 如何在项目中接入 Sentry 并设置性能监控？](../by-domain/24-frontend-operations.md#FB-24-SC-A-001)
- [FB-24-SC-A-005 如何设计前端告警策略，避免告警疲劳？](../by-domain/24-frontend-operations.md#FB-24-SC-A-005)

### 性能工程（4 道）

- [FB-27-CO-A-008 SSR、SSG、ISR 有什么区别？各自适合什么场景？](../by-domain/27-performance.md#FB-27-CO-A-008)
- [FB-27-CO-A-013 Core Web Vitals 指标含义与优化](../by-domain/27-performance.md#FB-27-CO-A-013)
- [FB-27-CO-A-014 HTTP 缓存策略在前端的使用](../by-domain/27-performance.md#FB-27-CO-A-014)
- [FB-27-CO-A-015 SSR 与 CSR 的性能权衡](../by-domain/27-performance.md#FB-27-CO-A-015)

### 可观测性（4 道）

- [FB-30-CO-A-010 Sentry 的 issue、event、release、source map 之间是什么关系？](../by-domain/30-observability.md#FB-30-CO-A-010)
- [FB-30-CO-A-013 什么是 OpenTelemetry？它在前端链路追踪中扮演什么角色？](../by-domain/30-observability.md#FB-30-CO-A-013)
- [FB-30-CO-A-015 SLI、SLO、SLA 有什么区别？请给前端示例。](../by-domain/30-observability.md#FB-30-CO-A-015)
- [FB-30-CO-A-017 RUM 与 Synthetic 监控的区别](../by-domain/30-observability.md#FB-30-CO-A-017)

### 实时与协同（4 道）

- [FB-32-CO-A-001 WebSocket 心跳与重连机制如何设计？](../by-domain/32-real-time.md#FB-32-CO-A-001)
- [FB-32-CO-A-002 OT 与 CRDT 有什么区别？协同编辑如何选型？](../by-domain/32-real-time.md#FB-32-CO-A-002)
- [FB-32-CO-A-010 WebSocket 连接管理要点](../by-domain/32-real-time.md#FB-32-CO-A-010)
- [FB-32-CO-A-014 WebSocket 心跳机制](../by-domain/32-real-time.md#FB-32-CO-A-014)

### 低代码 / 搭建（4 道）

- [FB-52-CO-A-001 低代码平台中的事件与动作编排机制是如何工作的？](../by-domain/52-low-code.md#FB-52-CO-A-001)
- [FB-52-CO-A-002 低代码表单设计器中的关键技术点有哪些？](../by-domain/52-low-code.md#FB-52-CO-A-002)
- [FB-52-CO-A-004 什么是低代码/无代码平台？它们的主要价值是什么？](../by-domain/52-low-code.md#FB-52-CO-A-004)
- [FB-52-CO-A-005 低代码平台的核心架构通常包含哪些部分？](../by-domain/52-low-code.md#FB-52-CO-A-005)

### 行业特化（4 道）

- [FB-56-IN-A-001 你如何看待当前前端行业的发展趋势？](../by-domain/56-industry.md#FB-56-IN-A-001)
- [FB-56-IN-A-002 你对我们公司所在的行业有什么了解？](../by-domain/56-industry.md#FB-56-IN-A-002)
- [FB-56-IN-A-003 你认为前端工程师在数字化转型中扮演什么角色？](../by-domain/56-industry.md#FB-56-IN-A-003)
- [FB-56-IN-A-004 你怎么看待低代码/无代码对前端岗位的影响？](../by-domain/56-industry.md#FB-56-IN-A-004)


## 深入题（20 道）{#proficient}

### 设计体系与组件库（3 道）

- [FB-14-CO-P-002 受控组件与非受控组件同时支持时，内部状态如何设计？](../by-domain/14-design-system.md#FB-14-CO-P-002)
- [FB-14-SC-P-001 组件库出现破坏性变更（Breaking Change）时应如何处理？](../by-domain/14-design-system.md#FB-14-SC-P-001)
- [FB-14-SC-P-002 如何设计可扩展的主题系统，支持业务线二次定制？](../by-domain/14-design-system.md#FB-14-SC-P-002)

### 前端运维与监控（3 道）

- [FB-24-CO-P-002 如何制定前端 SLI/SLO？](../by-domain/24-frontend-operations.md#FB-24-CO-P-002)
- [FB-24-PE-P-004 如何通过监控优化资源加载与 LCP？](../by-domain/24-frontend-operations.md#FB-24-PE-P-004)
- [FB-24-SD-P-001 如何设计一个前端可观测性平台？](../by-domain/24-frontend-operations.md#FB-24-SD-P-001)

### 性能工程（3 道）

- [FB-27-CO-P-005 实验室数据（Lab Data）和真实用户数据（Field Data / RUM）有什么区别？分别适用于什么场景？](../by-domain/27-performance.md#FB-27-CO-P-005)
- [FB-27-PE-P-015 如何优化大型列表渲染性能](../by-domain/27-performance.md#FB-27-PE-P-015)
- [FB-27-PE-P-016 如何减少 JavaScript 执行时间](../by-domain/27-performance.md#FB-27-PE-P-016)

### 可观测性（3 道）

- [FB-30-CO-P-018 分布式链路追踪的核心概念是什么？](../by-domain/30-observability.md#FB-30-CO-P-018)
- [FB-30-PE-P-019 如何基于 Web Vitals + Performance API 做首屏/交互性能监控？](../by-domain/30-observability.md#FB-30-PE-P-019)
- [FB-30-SC-P-020 告警策略如何设计？如何解决告警风暴与降噪？](../by-domain/30-observability.md#FB-30-SC-P-020)

### 实时与协同（3 道）

- [FB-32-CO-P-001 CRDT 的原理与分类是什么？](../by-domain/32-real-time.md#FB-32-CO-P-001)
- [FB-32-CO-P-002 协同编辑中的光标/选区同步有什么难点？](../by-domain/32-real-time.md#FB-32-CO-P-002)
- [FB-32-CO-P-003 消息去重与幂等如何保证？](../by-domain/32-real-time.md#FB-32-CO-P-003)

### 低代码 / 搭建（3 道）

- [FB-52-CO-P-003 低代码平台的出码（Code Generation）和二次开发如何设计？](../by-domain/52-low-code.md#FB-52-CO-P-003)
- [FB-52-PE-P-006 如何优化低代码平台中大数据量表格的性能？](../by-domain/52-low-code.md#FB-52-PE-P-006)
- [FB-52-SC-P-006 如何保证低代码生成的代码质量和可维护性？](../by-domain/52-low-code.md#FB-52-SC-P-006)

### 行业特化（2 道）

- [FB-56-IN-P-001 你怎么看待前端安全在行业中的重要性？](../by-domain/56-industry.md#FB-56-IN-P-001)
- [FB-56-IN-P-002 你认为云原生和 Serverless 对前端有什么影响？](../by-domain/56-industry.md#FB-56-IN-P-002)


## 架构题（10 道）{#architect}

### 设计体系与组件库（2 道）

- [FB-14-SC-R-001 从 0 到 1 建设组件库，如何进行技术选型？](../by-domain/14-design-system.md#FB-14-SC-R-001)
- [FB-14-SC-R-003 如何平衡组件库的一致性与业务灵活性？](../by-domain/14-design-system.md#FB-14-SC-R-003)

### 前端运维与监控（2 道）

- [FB-24-SD-R-001 如何设计前端 on-call 与告警升级系统？](../by-domain/24-frontend-operations.md#FB-24-SD-R-001)
- [FB-24-SD-R-004 如何设计多 CDN 监控与自动切换？](../by-domain/24-frontend-operations.md#FB-24-SD-R-004)

### 性能工程（2 道）

- [FB-27-PE-R-001 性能优化中，Lab 数据和 RUM 数据有什么区别？应该如何结合使用？](../by-domain/27-performance.md#FB-27-PE-R-001)
- [FB-27-PE-R-008 如何优化前端包体积](../by-domain/27-performance.md#FB-27-PE-R-008)

### 可观测性（1 道）

- [FB-30-SC-R-029 如何在大型前端工程中平衡监控覆盖度与性能开销？](../by-domain/30-observability.md#FB-30-SC-R-029)

### 实时与协同（1 道）

- [FB-32-SD-R-001 如何设计一个实时协同文档系统？](../by-domain/32-real-time.md#FB-32-SD-R-001)

### 低代码 / 搭建（1 道）

- [FB-52-SC-R-001 低代码平台与 ProCode 开发的边界在哪里？](../by-domain/52-low-code.md#FB-52-SC-R-001)

### 行业特化（1 道）

- [FB-56-SD-R-001 设计一个全球化多行业适配的前端中台](../by-domain/56-industry.md#FB-56-SD-R-001)
