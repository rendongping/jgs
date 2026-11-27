# 按公司类型：金融科技（Fintech）

> **定位**：面向证券、支付、互金等金融科技公司前端岗位的备考视图。
> "风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重，非官方题库。
> 共收录 **70** 道题（基础 15 / 进阶 28 / 深入 20 / 架构 7），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = Web 安全、安全架构、可视化与图形、实时与协同、JavaScript、质量保障；题型 = SE（安全题）、SC（场景设计题）、CO（概念题）、SD（系统设计题）、CA（代码分析题）；难度配比 ≈ 基础 15 / 进阶 28 / 深入 20 / 架构 7；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 风格说明

公开面经中公认的金融科技面试特点：**安全与合规优先**（数据加密、权限、审计）；对**数据精度**敏感（金额计算、浮点陷阱）；业务涉及**行情图表可视化与实时推送**；对代码质量与测试的要求普遍严苛。


## 基础题（15 道）{#basic}

### JavaScript（3 道）

- [FB-01-CA-B-001 `==` 和 `===` 的区别？什么情况下推荐使用 `==`？](../by-domain/01-javascript.md#FB-01-CA-B-001)
- [FB-01-CA-B-002 下面代码的输出是什么？（变量提升与函数声明覆盖）](../by-domain/01-javascript.md#FB-01-CA-B-002)
- [FB-01-CA-B-004 下面代码的输出是什么？（宏任务与微任务）](../by-domain/01-javascript.md#FB-01-CA-B-004)

### Web 安全（3 道）

- [FB-05-CO-B-001 什么是 XSS？它有哪些常见类型？](../by-domain/05-security.md#FB-05-CO-B-001)
- [FB-05-CO-B-002 什么是 CSRF？如何防御？](../by-domain/05-security.md#FB-05-CO-B-002)
- [FB-05-CO-B-003 Cookie 的 HttpOnly、Secure、SameSite 属性分别有什么作用？](../by-domain/05-security.md#FB-05-CO-B-003)

### 质量保障（3 道）

- [FB-28-CO-B-001 什么是测试金字塔？前端如何应用？](../by-domain/28-quality.md#FB-28-CO-B-001)
- [FB-28-CO-B-002 单元测试、集成测试、E2E 测试有什么区别？](../by-domain/28-quality.md#FB-28-CO-B-002)
- [FB-28-CO-B-003 Jest 与 Vitest 有什么核心区别？](../by-domain/28-quality.md#FB-28-CO-B-003)

### 安全架构（2 道）

- [FB-31-CO-B-001 XSS 有哪几种类型？前端分别如何防御？](../by-domain/31-security-architecture.md#FB-31-CO-B-001)
- [FB-31-CO-B-002 CSRF 的攻击原理是什么？前端如何配合防御？](../by-domain/31-security-architecture.md#FB-31-CO-B-002)

### 实时与协同（2 道）

- [FB-32-CO-B-001 WebSocket、SSE、长轮询分别适用于什么场景？](../by-domain/32-real-time.md#FB-32-CO-B-001)
- [FB-32-CO-B-002 WebRTC 的核心概念是什么？](../by-domain/32-real-time.md#FB-32-CO-B-002)

### 可视化与图形（2 道）

- [FB-34-CO-B-001 Canvas、SVG、WebGL、WebGPU 有什么区别？如何选择？](../by-domain/34-visualization-graphics.md#FB-34-CO-B-001)
- [FB-34-CO-B-002 矢量图形与栅格图形有何区别？SVG 和 Canvas 分别适合什么场景？](../by-domain/34-visualization-graphics.md#FB-34-CO-B-002)


## 进阶题（28 道）{#advanced}

### JavaScript（5 道）

- [FB-01-CA-A-001 下面代码的输出是什么？（事件循环嵌套进阶）](../by-domain/01-javascript.md#FB-01-CA-A-001)
- [FB-01-CA-A-003 下面代码的输出顺序是什么？](../by-domain/01-javascript.md#FB-01-CA-A-003)
- [FB-01-CA-A-005 下面代码的输出是什么？（this 四种绑定的优先级综合）](../by-domain/01-javascript.md#FB-01-CA-A-005)
- [FB-01-CA-A-006 下面代码的输出是什么？（ES5 寄生组合继承与原型链查找）](../by-domain/01-javascript.md#FB-01-CA-A-006)
- [FB-01-CA-A-007 下面代码的输出是什么？（提升 + 作用域链 + 闭包综合）](../by-domain/01-javascript.md#FB-01-CA-A-007)

### Web 安全（5 道）

- [FB-05-CA-A-001 下面代码存在什么安全问题？如何修复？](../by-domain/05-security.md#FB-05-CA-A-001)
- [FB-05-CO-A-001 什么是会话固定攻击？如何防御？](../by-domain/05-security.md#FB-05-CO-A-001)
- [FB-05-CO-A-002 X-Frame-Options 与 CSP frame-ancestors 如何防御点击劫持？](../by-domain/05-security.md#FB-05-CO-A-002)
- [FB-05-SE-A-001 如何系统性地防御 XSS？](../by-domain/05-security.md#FB-05-SE-A-001)
- [FB-05-SE-A-004 JWT 在前端应该如何安全存储和传输？](../by-domain/05-security.md#FB-05-SE-A-004)

### 质量保障（5 道）

- [FB-28-CO-A-010 Cypress 与 Playwright 有什么核心差异？如何选型？](../by-domain/28-quality.md#FB-28-CO-A-010)
- [FB-28-CO-A-013 如何设计可测试性良好的前端代码？](../by-domain/28-quality.md#FB-28-CO-A-013)
- [FB-28-CO-A-022 单元测试、集成测试、E2E 测试的边界](../by-domain/28-quality.md#FB-28-CO-A-022)
- [FB-28-SC-A-001 如何保证前端代码评审质量](../by-domain/28-quality.md#FB-28-SC-A-001)
- [FB-28-SC-A-002 如何设计前端组件的测试策略](../by-domain/28-quality.md#FB-28-SC-A-002)

### 安全架构（5 道）

- [FB-31-CO-A-001 OAuth 2.0 授权码流程中，前端扮演什么角色？](../by-domain/31-security-architecture.md#FB-31-CO-A-001)
- [FB-31-CO-A-002 JWT 在前端有哪些安全使用方式与常见风险？](../by-domain/31-security-architecture.md#FB-31-CO-A-002)
- [FB-31-CO-A-004 前端供应链安全如何保障？](../by-domain/31-security-architecture.md#FB-31-CO-A-004)
- [FB-31-CO-A-009 XSS 的类型与防护措施](../by-domain/31-security-architecture.md#FB-31-CO-A-009)
- [FB-31-CO-A-010 CSRF 的原理与防御](../by-domain/31-security-architecture.md#FB-31-CO-A-010)

### 实时与协同（4 道）

- [FB-32-CO-A-001 WebSocket 心跳与重连机制如何设计？](../by-domain/32-real-time.md#FB-32-CO-A-001)
- [FB-32-CO-A-002 OT 与 CRDT 有什么区别？协同编辑如何选型？](../by-domain/32-real-time.md#FB-32-CO-A-002)
- [FB-32-CO-A-010 WebSocket 连接管理要点](../by-domain/32-real-time.md#FB-32-CO-A-010)
- [FB-32-CO-A-014 WebSocket 心跳机制](../by-domain/32-real-time.md#FB-32-CO-A-014)

### 可视化与图形（4 道）

- [FB-34-CO-A-009 Canvas 2D 渲染管线、像素操作与离屏缓存分别是什么？](../by-domain/34-visualization-graphics.md#FB-34-CO-A-009)
- [FB-34-CO-A-013 可视化中的缩放、平移、刷选、Tooltip 有哪些实现要点？](../by-domain/34-visualization-graphics.md#FB-34-CO-A-013)
- [FB-34-CO-A-016 图表库选型要考虑哪些因素](../by-domain/34-visualization-graphics.md#FB-34-CO-A-016)
- [FB-34-SC-A-010 一个 10 万数据点的散点图在 SVG/Canvas 中卡顿，你会从哪些层面优化？](../by-domain/34-visualization-graphics.md#FB-34-SC-A-010)


## 深入题（20 道）{#proficient}

### JavaScript（4 道）

- [FB-01-CA-P-001 下面代码的输出是什么？（async/await 执行顺序）](../by-domain/01-javascript.md#FB-01-CA-P-001)
- [FB-01-CO-P-001 解释 V8 的垃圾回收机制。](../by-domain/01-javascript.md#FB-01-CO-P-001)
- [FB-01-CO-P-002 解释 JavaScript 的事件循环（Event Loop）完整机制。](../by-domain/01-javascript.md#FB-01-CO-P-002)
- [FB-01-CO-P-005 JavaScript 中常见的内存泄漏场景有哪些？如何排查？](../by-domain/01-javascript.md#FB-01-CO-P-005)

### Web 安全（4 道）

- [FB-05-CA-P-001 分析下面代码是否存在原型污染漏洞，并修复。](../by-domain/05-security.md#FB-05-CA-P-001)
- [FB-05-CO-P-001 什么是 Prototype Pollution？如何防御？](../by-domain/05-security.md#FB-05-CO-P-001)
- [FB-05-CO-P-002 WebAuthn / Passkeys 的基本原理和优势是什么？](../by-domain/05-security.md#FB-05-CO-P-002)
- [FB-05-SE-P-007 什么是供应链攻击？前端项目中有哪些典型风险点？](../by-domain/05-security.md#FB-05-SE-P-007)

### 质量保障（3 道）

- [FB-28-CO-P-018 测试覆盖率有哪些常见陷阱？](../by-domain/28-quality.md#FB-28-CO-P-018)
- [FB-28-SC-P-021 灰度发布中如何保障前端质量？](../by-domain/28-quality.md#FB-28-SC-P-021)
- [FB-28-SC-P-025 前端 E2E 测试不稳定如何治理](../by-domain/28-quality.md#FB-28-SC-P-025)

### 安全架构（3 道）

- [FB-31-CO-P-001 什么是安全左移（Shift Left Security）？前端如何落地？](../by-domain/31-security-architecture.md#FB-31-CO-P-001)
- [FB-31-SE-P-005 前端供应链安全治理](../by-domain/31-security-architecture.md#FB-31-SE-P-005)
- [FB-31-SE-P-007 前端如何防止敏感信息泄露](../by-domain/31-security-architecture.md#FB-31-SE-P-007)

### 实时与协同（3 道）

- [FB-32-CO-P-001 CRDT 的原理与分类是什么？](../by-domain/32-real-time.md#FB-32-CO-P-001)
- [FB-32-CO-P-002 协同编辑中的光标/选区同步有什么难点？](../by-domain/32-real-time.md#FB-32-CO-P-002)
- [FB-32-CO-P-003 消息去重与幂等如何保证？](../by-domain/32-real-time.md#FB-32-CO-P-003)

### 可视化与图形（3 道）

- [FB-34-CO-P-020 GPU 加速原理是什么？WebGL 中顶点着色器与片元着色器如何协同工作？](../by-domain/34-visualization-graphics.md#FB-34-CO-P-020)
- [FB-34-CO-P-024 D3 与 ECharts 的取舍](../by-domain/34-visualization-graphics.md#FB-34-CO-P-024)
- [FB-34-SC-P-021 实时数据流驱动的可视化大屏每秒新增数千点，如何保证不丢帧？](../by-domain/34-visualization-graphics.md#FB-34-SC-P-021)


## 架构题（7 道）{#architect}

### JavaScript（2 道）

- [FB-01-SC-R-001 在低代码平台中，如何安全执行用户自定义的 JavaScript 逻辑？](../by-domain/01-javascript.md#FB-01-SC-R-001)
- [FB-01-SD-R-001 如何设计一个前端代码执行沙箱？](../by-domain/01-javascript.md#FB-01-SD-R-001)

### Web 安全（1 道）

- [FB-05-SD-R-001 如何为大型企业级前端应用设计一套完整的安全体系？](../by-domain/05-security.md#FB-05-SD-R-001)

### 质量保障（1 道）

- [FB-28-SD-R-025 如何为一家中型互联网公司设计前端质量保障体系？](../by-domain/28-quality.md#FB-28-SD-R-025)

### 安全架构（1 道）

- [FB-31-SD-R-001 如何为大型企业设计前端安全架构？](../by-domain/31-security-architecture.md#FB-31-SD-R-001)

### 实时与协同（1 道）

- [FB-32-SD-R-001 如何设计一个实时协同文档系统？](../by-domain/32-real-time.md#FB-32-SD-R-001)

### 可视化与图形（1 道）

- [FB-34-SD-R-024 设计一个 BI 可视化平台的前端架构](../by-domain/34-visualization-graphics.md#FB-34-SD-R-024)
