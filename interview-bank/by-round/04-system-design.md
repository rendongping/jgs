# 按面试轮次：三面 · 系统设计 / 架构（System Design）

> **定位**：面向系统设计轮（常为三/四面或架构面）的刷题视图。
> 共收录 **75** 道题（基础 0 / 进阶 15 / 深入 30 / 架构 30），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = 系统架构设计、微前端、性能工程、实时与协同、数据与状态管理、Node.js / BFF、Serverless / Edge、AI 工程化、低代码 / 搭建、前端数据工程、可观测性；题型 = SD（系统设计题）、SC（场景设计题）；难度配比 ≈ 基础 0 / 进阶 15 / 深入 30 / 架构 30；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 本轮考察重点

系统设计轮公认以**开放式设计题**为主：给定一个业务目标（如埋点平台、组件库、监控体系），考察需求澄清、方案权衡（trade-off）、可扩展性与落地经验；通常面向高级及以上岗位。


## 进阶题（15 道）{#advanced}

### AI 工程化（2 道）

- [FB-18-SC-A-001 如何为前端团队设计一个 AI 代码审查助手？](../by-domain/18-ai-engineering.md#FB-18-SC-A-001)
- [FB-18-SC-A-044 设计一个智能表单填充功能](../by-domain/18-ai-engineering.md#FB-18-SC-A-044)

### Node.js / BFF（2 道）

- [FB-19-SD-A-001 如何设计一个支持高并发的 BFF 服务？](../by-domain/19-node-bff.md#FB-19-SD-A-001)
- [FB-19-SD-A-002 如何设计一个前后端共享类型的 Monorepo 方案？](../by-domain/19-node-bff.md#FB-19-SD-A-002)

### 系统架构设计（2 道）

- [FB-25-SC-A-001 你负责一个大型中后台系统，如何进行模块拆分和分层？](../by-domain/25-system-architecture.md#FB-25-SC-A-001)
- [FB-25-SC-A-010 设计一个前端埋点与监控 SDK 架构](../by-domain/25-system-architecture.md#FB-25-SC-A-010)

### 微前端（2 道）

- [FB-26-SC-A-013 设计一个子应用间通信方案，比较不同通信方式的适用场景。](../by-domain/26-micro-frontend.md#FB-26-SC-A-013)
- [FB-26-SC-A-014 微前端子应用间如何通信](../by-domain/26-micro-frontend.md#FB-26-SC-A-014)

### 性能工程（1 道）

- [FB-27-SC-A-008 如何排查页面卡顿](../by-domain/27-performance.md#FB-27-SC-A-008)

### 数据与状态管理（1 道）

- [FB-29-SC-A-001 如何设计前端数据缓存策略](../by-domain/29-data-state.md#FB-29-SC-A-001)

### 可观测性（1 道）

- [FB-30-SC-A-009 如果一个页面白屏，如何利用可观测性数据定位根因？](../by-domain/30-observability.md#FB-30-SC-A-009)

### 实时与协同（1 道）

- [FB-32-SC-A-001 设计一个实时消息推送系统](../by-domain/32-real-time.md#FB-32-SC-A-001)

### Serverless / Edge（1 道）

- [FB-35-SC-A-001 前端如何使用边缘函数做 A/B 测试](../by-domain/35-serverless-edge.md#FB-35-SC-A-001)

### 前端数据工程（1 道）

- [FB-36-SC-A-001 如何设计前端埋点数据模型](../by-domain/36-data-engineering.md#FB-36-SC-A-001)

### 低代码 / 搭建（1 道）

- [FB-52-SC-A-005 如何实现低代码表单中的字段联动？](../by-domain/52-low-code.md#FB-52-SC-A-005)


## 深入题（30 道）{#proficient}

### AI 工程化（3 道）

- [FB-18-SC-P-053 设计一个前端 AI Copilot 的意图识别模块](../by-domain/18-ai-engineering.md#FB-18-SC-P-053)
- [FB-18-SD-P-017 如何设计一个前端 RAG 客服系统？](../by-domain/18-ai-engineering.md#FB-18-SD-P-017)
- [FB-18-SD-P-018 如何设计一个支持多模态输入的 AI 创作工作台？](../by-domain/18-ai-engineering.md#FB-18-SD-P-018)

### Node.js / BFF（3 道）

- [FB-19-SC-P-051 BFF 层如何对下游微服务进行统一超时、重试、降级与缓存？](../by-domain/19-node-bff.md#FB-19-SC-P-051)
- [FB-19-SC-P-054 如何设计 BFF 层的统一错误码与响应结构？](../by-domain/19-node-bff.md#FB-19-SC-P-054)
- [FB-19-SC-P-055 Deno 和 Bun 与 Node.js 相比各有什么优缺点？什么场景下会选择它们？](../by-domain/19-node-bff.md#FB-19-SC-P-055)

### 系统架构设计（3 道）

- [FB-25-SC-P-002 设计一个 SDUI（Server-Driven UI）系统](../by-domain/25-system-architecture.md#FB-25-SC-P-002)
- [FB-25-SC-P-009 设计一个支持百万级数据的表格前端架构](../by-domain/25-system-architecture.md#FB-25-SC-P-009)
- [FB-25-SC-P-011 设计一个前端权限架构（RBAC/ABAC）](../by-domain/25-system-architecture.md#FB-25-SC-P-011)

### 微前端（3 道）

- [FB-26-SC-P-022 如何对微前端子应用做灰度发布？](../by-domain/26-micro-frontend.md#FB-26-SC-P-022)
- [FB-26-SD-P-018 微前端下全局状态应该如何设计？单一 Store 还是各自 Store + 事件同步？](../by-domain/26-micro-frontend.md#FB-26-SD-P-018)
- [FB-26-SD-P-019 微前端路由协调的深入问题有哪些？如何解决？](../by-domain/26-micro-frontend.md#FB-26-SD-P-019)

### 性能工程（3 道）

- [FB-27-SC-P-001 如何优化大量 DOM 操作的动画](../by-domain/27-performance.md#FB-27-SC-P-001)
- [FB-27-SC-P-002 如何设计性能回归测试](../by-domain/27-performance.md#FB-27-SC-P-002)
- [FB-27-SC-P-003 如何优化可交互大屏的渲染性能](../by-domain/27-performance.md#FB-27-SC-P-003)

### 数据与状态管理（3 道）

- [FB-29-SC-P-001 Redux Toolkit、Zustand、Jotai、Recoil 的适用场景分别是什么？](../by-domain/29-data-state.md#FB-29-SC-P-001)
- [FB-29-SC-P-002 如何处理前端表单复杂状态](../by-domain/29-data-state.md#FB-29-SC-P-002)
- [FB-29-SC-P-003 如何设计前端权限状态与路由联动](../by-domain/29-data-state.md#FB-29-SC-P-003)

### 可观测性（3 道）

- [FB-30-SC-P-020 告警策略如何设计？如何解决告警风暴与降噪？](../by-domain/30-observability.md#FB-30-SC-P-020)
- [FB-30-SC-P-022 如何在微前端/跨端场景下统一可观测性？](../by-domain/30-observability.md#FB-30-SC-P-022)
- [FB-30-SC-P-023 如何设计前端告警策略](../by-domain/30-observability.md#FB-30-SC-P-023)

### 实时与协同（3 道）

- [FB-32-SC-P-001 网络分区对实时系统的影响](../by-domain/32-real-time.md#FB-32-SC-P-001)
- [FB-32-SC-P-002 实时系统中如何做消息去重](../by-domain/32-real-time.md#FB-32-SC-P-002)
- [FB-32-SC-P-003 实时系统中的断线补偿策略](../by-domain/32-real-time.md#FB-32-SC-P-003)

### Serverless / Edge（2 道）

- [FB-35-SC-P-001 设计一个基于边缘的 SSR 渲染方案](../by-domain/35-serverless-edge.md#FB-35-SC-P-001)
- [FB-35-SC-P-002 Serverless 下如何管理环境变量和密钥](../by-domain/35-serverless-edge.md#FB-35-SC-P-002)

### 前端数据工程（2 道）

- [FB-36-SC-P-001 前端如何做数据清洗与校验](../by-domain/36-data-engineering.md#FB-36-SC-P-001)
- [FB-36-SC-P-002 前端如何处理大数据表格](../by-domain/36-data-engineering.md#FB-36-SC-P-002)

### 低代码 / 搭建（2 道）

- [FB-52-SC-P-006 如何保证低代码生成的代码质量和可维护性？](../by-domain/52-low-code.md#FB-52-SC-P-006)
- [FB-52-SC-P-007 低代码平台如何支持多端渲染？](../by-domain/52-low-code.md#FB-52-SC-P-007)


## 架构题（30 道）{#architect}

### AI 工程化（3 道）

- [FB-18-SC-R-029 如何设计一个 Agent 系统？对比 ReAct 和 Plan-and-Execute](../by-domain/18-ai-engineering.md#FB-18-SC-R-029)
- [FB-18-SD-R-025 如何设计一个前端 AI Copilot 的架构？](../by-domain/18-ai-engineering.md#FB-18-SD-R-025)
- [FB-18-SD-R-026 如何设计一个企业级 AI 中台？](../by-domain/18-ai-engineering.md#FB-18-SD-R-026)

### Node.js / BFF（3 道）

- [FB-19-SD-R-024 如何设计一个高并发、高可用的 BFF 网关？](../by-domain/19-node-bff.md#FB-19-SD-R-024)
- [FB-19-SD-R-025 如何设计一个基于 Node.js 的微服务架构？](../by-domain/19-node-bff.md#FB-19-SD-R-025)
- [FB-19-SD-R-027 如何为 Node.js 服务设计一套完整的可观测性体系？](../by-domain/19-node-bff.md#FB-19-SD-R-027)

### 系统架构设计（3 道）

- [FB-25-SC-R-003 设计一个大型电商活动搭建平台的前端架构](../by-domain/25-system-architecture.md#FB-25-SC-R-003)
- [FB-25-SD-R-010 设计一个高可用的大促前端保障体系](../by-domain/25-system-architecture.md#FB-25-SD-R-010)
- [FB-25-SD-R-013 设计一个支持多终端的 BFF 层](../by-domain/25-system-architecture.md#FB-25-SD-R-013)

### 微前端（3 道）

- [FB-26-SD-R-024 从巨石应用迁移到微前端的策略和步骤是什么？](../by-domain/26-micro-frontend.md#FB-26-SD-R-024)
- [FB-26-SD-R-025 设计一个企业级微前端平台，需要包含哪些核心模块？](../by-domain/26-micro-frontend.md#FB-26-SD-R-025)
- [FB-26-SD-R-027 设计一个企业级微前端基座](../by-domain/26-micro-frontend.md#FB-26-SD-R-027)

### 性能工程（3 道）

- [FB-27-SC-R-005 如何设计 CDN 缓存与边缘计算架构来优化前端性能？](../by-domain/27-performance.md#FB-27-SC-R-005)
- [FB-27-SD-R-001 如何设计一个前端性能监控与告警系统？](../by-domain/27-performance.md#FB-27-SD-R-001)
- [FB-27-SD-R-002 如何设计性能预算（Performance Budget）和 CI 门禁系统？](../by-domain/27-performance.md#FB-27-SD-R-002)

### 数据与状态管理（3 道）

- [FB-29-SC-R-027 设计一个高并发的购物车状态管理方案](../by-domain/29-data-state.md#FB-29-SC-R-027)
- [FB-29-SC-R-028 如何设计多端状态同步方案（Web、小程序、App）？](../by-domain/29-data-state.md#FB-29-SC-R-028)
- [FB-29-SD-R-026 如何为大型 SPA 设计状态管理架构？](../by-domain/29-data-state.md#FB-29-SD-R-026)

### 可观测性（3 道）

- [FB-30-SC-R-029 如何在大型前端工程中平衡监控覆盖度与性能开销？](../by-domain/30-observability.md#FB-30-SC-R-029)
- [FB-30-SD-R-025 设计一个前端 RUM 指标体系与 Dashboard](../by-domain/30-observability.md#FB-30-SD-R-025)
- [FB-30-SD-R-032 设计前端全链路可观测平台](../by-domain/30-observability.md#FB-30-SD-R-032)

### 实时与协同（3 道）

- [FB-32-SD-R-001 如何设计一个实时协同文档系统？](../by-domain/32-real-time.md#FB-32-SD-R-001)
- [FB-32-SD-R-002 如何设计一个实时聊天系统？](../by-domain/32-real-time.md#FB-32-SD-R-002)
- [FB-32-SD-R-003 如何设计一个实时视频会议系统？](../by-domain/32-real-time.md#FB-32-SD-R-003)

### Serverless / Edge（2 道）

- [FB-35-SD-R-001 如何设计一个 Serverless 前端架构？](../by-domain/35-serverless-edge.md#FB-35-SD-R-001)
- [FB-35-SD-R-002 如何设计一个 Edge 网关？](../by-domain/35-serverless-edge.md#FB-35-SD-R-002)

### 前端数据工程（2 道）

- [FB-36-SD-R-001 如何设计一个前端数据平台？](../by-domain/36-data-engineering.md#FB-36-SD-R-001)
- [FB-36-SD-R-002 如何设计一个埋点与采集系统？](../by-domain/36-data-engineering.md#FB-36-SD-R-002)

### 低代码 / 搭建（2 道）

- [FB-52-SC-R-001 低代码平台与 ProCode 开发的边界在哪里？](../by-domain/52-low-code.md#FB-52-SC-R-001)
- [FB-52-SC-R-002 设计一个可扩展的低代码组件库体系。](../by-domain/52-low-code.md#FB-52-SC-R-002)
