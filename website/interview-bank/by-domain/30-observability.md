# 可观测性面试题

> 本题库共收录 **83** 道面试题（基础 18 / 进阶 36 / 深入 18 / 架构 11）。
> 本文件收录可观测性（Observability）相关面试题，目标题量 32 道。  
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、性能优化题、工程化题、软技能题、综合开放题。  
> 难度覆盖：基础、进阶、深入、架构。  
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（11 道）{#basic}

<a id="FB-30-CO-B-001"></a>
### FB-30-CO-B-001：可观测性的三大支柱是什么？它们之间有什么关系？

**题型**：概念题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、performance-optimization、sdk、core-web-vitals、error-monitoring  
**出现频率**：高频  
**预计回答时长**：3-5 分钟

**题目描述**：
请解释可观测性的三大支柱（Three Pillars of Observability），并说明它们之间如何协同工作。

**参考答案**：

可观测性的三大支柱是 **日志（Logs）、指标（Metrics）、链路（Traces）**。

| 支柱 | 关注点 | 典型数据 | 解决的问题 |
|------|--------|----------|------------|
| 日志 Logs | 离散事件 | 时间戳、级别、消息、上下文 | “发生了什么？” |
| 指标 Metrics | 聚合数值 | 计数、耗时、百分比、分位数 | “影响多大？趋势如何？” |
| 链路 Traces | 请求路径 | Trace ID、Span、依赖关系 | “问题出在哪一段？” |

三者关系：

1. **指标发现问题**：异常曲线（如错误率突增、P95 响应时间变长）告诉我们“可能出事了”。
2. **链路定位范围**：通过代表性 Trace 可以看到请求经过哪些服务/组件，哪一段耗时或报错。
3. **日志还原细节**：进入具体 Span 后，用日志查看当时的入参、返回值、异常栈、业务上下文。

关联方式：

- 在日志中注入 `trace_id` / `span_id`，实现从日志跳转到链路。
- 在指标标签（label）中统一 `env`、`version`、`page`、`app` 等维度，便于下钻。
- 保证时间戳对齐，三者使用同一 NTP 时间源。

最佳实践：

- 不要只采集一种数据；三种数据互为补充。
- 统一维度标签，方便在 Metrics → Trace → Log 之间切换。
- 在入口处生成 `trace_id`，并随请求上下文透传到日志和后续服务。

**评分维度**：
- 能说出三大支柱名称与核心差异（40%）
- 能说明 Logs / Metrics / Traces 的协同关系（30%）
- 能举例说明如何关联三种数据（30%）

**常见错误**：
- 把可观测性等同于“日志收集”。
- 认为三大支柱彼此独立，不需要关联。
- 忽略时间戳、版本号等统一维度。

**延伸追问**：
- 如果只能三选二，你会怎么选？为什么？
- 三大支柱之外，还有哪些可观测性数据（Profiling、RUM、事件）？

**相关题目**：
- [FB-30-CO-B-002 日志、指标、链路分别适合解决什么问题](#FB-30-CO-B-002)
- [FB-30-SD-P-017 设计一个前端全链路可观测平台](#FB-30-SD-P-017)

**参考资源**：
- [OpenTelemetry - What is Observability?](https://opentelemetry.io/docs/concepts/observability-primer/)
- [Google SRE Book - Monitoring Distributed Systems](https://sre.google/sre-book/monitoring-distributed-systems/)

**口头回答版**：
> 可观测性的三大支柱是日志、指标和链路。指标用来发现“有没有问题、影响多大”，比如错误率、响应时间曲线；链路用来定位“问题出在哪一段”，看请求经过了哪些服务；日志用来还原“当时发生了什么”，看参数、异常栈、业务上下文。三者要关联起来，比如日志里带上 trace_id，指标标签统一环境和版本号，这样排查时才能从指标下钻到链路，再看到日志。

---

<a id="FB-30-CO-B-002"></a>
### FB-30-CO-B-002：日志、指标、链路分别适合解决什么问题？

**题型**：概念题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、performance、error-monitoring、sdk、core-web-vitals  
**出现频率**：高频  
**预计回答时长**：3-5 分钟

**题目描述**：
请分别说明日志、指标、链路在排查线上问题时的适用场景，并各举一个前端案例。

**参考答案**：

**日志 Logs**

- 适合记录离散事件、业务行为和异常详情。
- 典型内容：用户点击、接口请求参数、错误堆栈、状态机变迁。
- 前端案例：用户在结算页点击“提交订单”后，记录 `{ event: 'submit_order', orderId, amount, userId, result }`，用于核对客诉。

**指标 Metrics**

- 适合聚合统计、趋势分析和告警。
- 典型内容：PV/UV、JS 错误率、API 成功率、FCP/LCP 分位数。
- 前端案例：统计首页 `LCP > 2.5s` 的占比，按 `country` 和 `deviceType` 分组，发现某地区 4G 用户性能明显变差。

**链路 Traces**

- 适合追踪一次完整请求或用户操作的端到端路径和各段耗时。
- 典型内容：Trace ID、Span 名称、父级关系、开始/结束时间、属性。
- 前端案例：用户打开详情页，Trace 显示前端 `init` → `GET /api/detail`（120 ms）→ `CDN 资源加载`（800 ms），定位到图片缩略图阻塞渲染。

选择原则：

- 先通过**指标**发现异常；
- 再通过**链路**缩小范围；
- 最后通过**日志**确认根因。

**评分维度**：
- 能区分三类数据的适用场景（50%）
- 能给出前端具体案例（30%）
- 能说出排障时的一般顺序（20%）

**常见错误**：
- 用日志做聚合告警，导致存储和查询成本过高。
- 用指标记录细粒度业务事件，导致基数爆炸。
- 链路采样率过低，导致抓不到异常样本。

**延伸追问**：
- 如果某个 Bug 只在单个用户身上出现，你优先用哪种数据排查？
- 指标和日志在存储模型上有什么区别？

**相关题目**：
- [FB-30-CO-B-001 可观测性的三大支柱](#FB-30-CO-B-001)
- [FB-30-SC-A-009 页面白屏如何定位](#FB-30-SC-A-009)

**参考资源**：
- [OpenTelemetry - Logs vs Metrics vs Traces](https://opentelemetry.io/docs/concepts/signals/)

**口头回答版**：
> 日志适合记录离散事件，比如用户点了什么、接口返回什么、错误堆栈是什么；指标适合做聚合和告警，比如错误率、LCP 占比；链路适合看一次完整请求经过哪些环节、每段花多久。排查时通常是先看指标发现异常，再用链路定位范围，最后用日志确认根因。比如首页加载慢，先看 LCP 指标，再用链路发现 CDN 图片慢，最后日志里确认具体图片 URL。

---

<a id="FB-30-CO-B-003"></a>
### FB-30-CO-B-003：前端常见的错误类型有哪些？分别如何捕获？

**题型**：概念题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、error-monitoring、error-handling、exception-handling、promise  
**出现频率**：高频  
**预计回答时长**：3-5 分钟

**题目描述**：
请列举前端常见的错误类型，并说明各自的捕获方式与上报字段。

**参考答案**：

前端常见错误类型：

| 错误类型 | 示例 | 捕获方式 | 关键字段 |
|----------|------|----------|----------|
| 语法错误 | 构建阶段即可发现 | ESLint / TypeScript / 构建失败 | 文件、行号、规则 |
| 运行时错误 | `ReferenceError`、`TypeError` | `window.onerror`、`window.addEventListener('error')` | message、source、lineno、colno、error.stack |
| 资源加载错误 | `<script>` / `<img>` / CSS 加载失败 | `addEventListener('error', ..., true)`（捕获阶段） | target.src / href、tagName |
| Promise 未捕获异常 | `unhandledrejection` | `window.addEventListener('unhandledrejection')` | reason、stack |
| 网络请求错误 | fetch/XHR 失败、超时 | 拦截 `fetch` / `XMLHttpRequest` | url、status、method、duration |
| 框架级错误 | React Error Boundary、Vue `errorHandler` | 框架提供的错误处理钩子 | componentStack、info |
| 跨域脚本错误 | `Script error.` | 设置 `crossorigin="anonymous"` + CORS | 完整堆栈 |

捕获示例：

```js
// 运行时错误
window.addEventListener('error', (event) => {
  report({
    type: 'error',
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    stack: event.error?.stack,
  });
}, true);

// Promise 未捕获
window.addEventListener('unhandledrejection', (event) => {
  report({
    type: 'unhandledrejection',
    reason: event.reason?.message || String(event.reason),
    stack: event.reason?.stack,
  });
});
```

上报字段通常包括：错误类型、消息、堆栈、页面 URL、UA、时间戳、用户 ID、Release、Session ID、Trace ID。

**评分维度**：
- 能列举至少 5 类前端错误（40%）
- 能说明对应的捕获方式（40%）
- 能说明上报字段设计（20%）

**常见错误**：
- 只用 `window.onerror` 而遗漏资源错误与 Promise 异常。
- 对跨域脚本错误没有配置 `crossorigin`。
- 错误对象被 `JSON.stringify` 后丢失 stack。

**延伸追问**：
- 如何避免同一错误被 `onerror` 和 Error Boundary 重复上报？
- `error.cause` 应该怎么处理？

**相关题目**：
- [FB-30-CD-B-007 手写异常捕获与上报函数](#FB-30-CD-B-007)
- [FB-30-CD-A-016 实现前端错误边界](#FB-30-CD-A-016)

**参考资源**：
- [MDN - window.onerror](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/error_event)
- [MDN - unhandledrejection](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/unhandledrejection_event)

**口头回答版**：
> 前端常见错误分几类：语法错误靠构建和 ESLint 提前发现；运行时错误用 window.onerror 或 addEventListener('error') 捕获；资源加载错误要在捕获阶段监听；Promise 未捕获异常用 unhandledrejection；网络请求错误要拦截 fetch 和 XHR；框架错误用 React Error Boundary 或 Vue 的 errorHandler。上报时要带错误消息、堆栈、页面 URL、用户、版本等上下文，方便聚合和定位。

---

<a id="FB-30-CO-B-004"></a>
### FB-30-CO-B-004：Sentry 在前端错误监控中的基本工作原理是什么？

**题型**：概念题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、sentry、error-monitoring、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：3-5 分钟

**题目描述**：
请简述 Sentry 在前端项目中的工作原理，包括数据如何采集、分组、展示，以及 Source Map 的作用。

**参考答案**：

Sentry 前端监控流程：

1. **SDK 接入**：安装 `@sentry/browser`（或框架专用包），初始化后自动挂载全局错误、Promise、资源、性能等 Hook。
2. **事件采集**：捕获异常后生成 Event，包含 stack trace、breadcrumbs、上下文、标签、用户信息、release 等。
3. **事件发送**：默认通过 `fetch` / `sendBeacon` 发到 Sentry Relay / SaaS 服务端。
4. **Source Map 还原**：构建时上传 Source Map（或让 Sentry 从 Release Artifact 下载），服务端用其将压缩后的堆栈还原为原始文件位置。
5. **问题分组**：根据 stack trace fingerprint、异常类型、文件名等将相似 Event 聚合为 Issue。
6. **告警与展示**：Issue 列表、趋势图、Release 健康度、受影响用户数、关联 Commits。

初始化示例：

```js
import * as Sentry from '@sentry/react';

Sentry.init({
  dsn: 'https://xxx@yyy.ingest.sentry.io/zzz',
  environment: process.env.NODE_ENV,
  release: 'my-app@1.2.3',
  integrations: [
    Sentry.browserTracingIntegration(),
    Sentry.replayIntegration({ maskAllText: false }),
  ],
  tracesSampleRate: 0.1,
  replaysSessionSampleRate: 0.01,
});
```

Source Map 作用：

- 生产代码经过压缩、混淆后，堆栈行号列号无意义。
- Source Map 把 `bundle.js:1:12345` 映射回 `src/components/Order.tsx:42:10`。
- 构建时通过 `sentry-cli sourcemaps upload` 上传，或在 Sentry 中配置 artifact bundle。

**评分维度**：
- 能说明 Sentry SDK 采集和上报流程（40%）
- 能解释 Issue/Event/Release/Source Map 的关系（40%）
- 能提到采样、环境、Release 等配置（20%）

**常见错误**：
- 认为 Source Map 在浏览器端直接解析。
- 没有配置 `release`，导致无法按版本回溯。
- 本地上传 Source Map 但生产环境禁止访问，导致匹配失败。

**延伸追问**：
- Sentry 如何对重复错误进行限流？
- 为什么有时候 Sentry 里看到的异常堆栈只有一行？

**相关题目**：
- [FB-30-CO-A-010 Sentry 的 issue、event、release、source map](#FB-30-CO-A-010)
- [FB-30-CD-B-007 手写异常捕获与上报函数](#FB-30-CD-B-007)

**参考资源**：
- [Sentry - Source Maps](https://docs.sentry.io/platforms/javascript/sourcemaps/)
- [Sentry - Releases](https://docs.sentry.io/product/releases/)

**口头回答版**：
> Sentry 通过 SDK 自动挂全局的错误和 Promise 钩子，捕获异常后生成事件，带上堆栈、面包屑、用户上下文和版本号，发到 Sentry 服务端。服务端用 Source Map 把压缩代码的堆栈还原成原始代码位置，再按异常类型和堆栈指纹聚合成 Issue。开发者在后台看 Issue 列表、影响人数、版本趋势，并配置告警。用的时候一定要配 release 和 source map 上传，不然定位很麻烦。

---

<a id="FB-30-PE-B-005"></a>
### FB-30-PE-B-005：什么是 RUM？它通常采集哪些性能指标？

**题型**：性能优化题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、performance、core-web-vitals、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 RUM（Real User Monitoring）的概念，并列举前端 RUM 通常会采集的核心性能指标。

**参考答案**：

RUM 即**真实用户监控**，指在真实用户的浏览器中采集性能与体验数据，反映不同网络、设备、地区下的实际表现。

与 Synthetic 监控（主动拨测）不同，RUM 数据来自真实访问，覆盖样本更全面，但受用户环境噪声影响。

核心性能指标：

| 指标 | 含义 | 理想阈值 |
|------|------|----------|
| TTFB | 首字节时间 | < 800 ms |
| FCP | 首次内容绘制 | < 1.8 s |
| LCP | 最大内容绘制 | < 2.5 s |
| FID / INP | 首次输入延迟 / 下次绘制交互 | INP < 200 ms |
| CLS | 累积布局偏移 | < 0.1 |
| TTI | 可交互时间 | 视场景而定 |
| Long Tasks | 长任务（>50 ms） | 尽量少 |
| Resource Timing | 资源加载耗时 | 按资源类型设定 |
| Navigation Timing | DNS/TCP/SSL/Response 等阶段 | 按阶段分析 |

业务/自定义指标：

- 路由切换耗时（SPA）
- 关键 API 耗时
- 页面白屏时间、首屏时间
- 用户可操作时间

采集方式：

```js
import { onLCP, onINP, onCLS, onTTFB, onFCP } from 'web-vitals';

onLCP(console.log, { reportAllChanges: true });
onCLS(console.log);
```

**评分维度**：
- 能解释 RUM 与 Synthetic 的核心区别（30%）
- 能列出 Web Vitals 等核心指标（40%）
- 能说明采集方式与业务自定义指标（30%）

**常见错误**：
- 把 RUM 等同于实验室性能测试（Lighthouse）。
- 只看平均值，忽略 p75/p95 分位数。
- 采集指标过多，影响用户端性能。

**延伸追问**：
- RUM 数据应该如何采样？
- 如何在 SPA 路由切换时采集性能？

**相关题目**：
- [FB-30-PE-A-011 Synthetic 监控与 RUM 的区别](#FB-30-PE-A-011)
- [FB-30-PE-P-019 基于 Web Vitals 做性能监控](#FB-30-PE-P-019)

**参考资源**：
- [web-vitals 库](https://github.com/GoogleChrome/web-vitals)
- [Chrome - Core Web Vitals](https://web.dev/articles/vitals)

**口头回答版**：
> RUM 就是真实用户监控，数据来自真实用户的浏览器，而不是实验室测试。它主要采集 TTFB、FCP、LCP、INP、CLS 这些 Core Web Vitals，还有 Resource Timing、Long Tasks、自定义业务指标。RUM 的好处是覆盖真实环境，坏处是噪声大，所以分析时要看分位数，不要只看平均值。可以用 web-vitals 库方便地采集。

---

<a id="FB-30-CO-B-006"></a>
### FB-30-CO-B-006：日志级别通常有哪些？前端如何选择？

**题型**：概念题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、sdk、testing-strategy、error-monitoring、frontend-engineering  
**出现频率**：中频  
**预计回答时长**：2-3 分钟

**题目描述**：
请说明常见的日志级别，并阐述前端生产环境、测试环境和开发环境应该如何选择默认级别。

**参考答案**：

常见日志级别（由低到高）：

```text
TRACE < DEBUG < INFO < WARN < ERROR < FATAL
```

| 级别 | 用途 | 示例 |
|------|------|------|
| TRACE | 最详细的调用链 | 函数进入/退出、变量快照 |
| DEBUG | 调试信息 | 内部状态、缓存命中 |
| INFO | 正常业务事件 | 用户登录、订单提交 |
| WARN | 潜在问题 | 接口超时但已重试、降级 |
| ERROR | 需要处理的异常 | API 500、JS 报错 |
| FATAL | 系统级崩溃 | 页面白屏、核心依赖加载失败 |

前端环境选择：

- **开发环境**：开启 `DEBUG` 及以上，甚至 `TRACE`。
- **测试环境**：开启 `INFO` 及以上，便于验证业务流程。
- **生产环境**：默认 `WARN` 及以上，只上报 ERROR/FATAL；必要时通过 URL 参数或动态开关临时降低到 INFO/DEBUG。

代码示例：

```js
class Logger {
  constructor(level = 'INFO') {
    this.levels = { TRACE: 0, DEBUG: 1, INFO: 2, WARN: 3, ERROR: 4, FATAL: 5 };
    this.level = this.levels[level] ?? 2;
  }
  log(lvl, ...args) {
    if (this.levels[lvl] >= this.level) {
      console[lvl.toLowerCase()]?.(...args);
      if (this.levels[lvl] >= 4) sendToServer({ level: lvl, message: args });
    }
  }
}
```

**评分维度**：
- 能说清各级别含义与顺序（40%）
- 能区分不同环境的默认级别（30%）
- 能提到动态开关与采样（30%）

**常见错误**：
- 生产环境打印大量 DEBUG 日志，影响性能与成本。
- 所有异常都用 ERROR，缺少 FATAL 区分。
- 日志级别管理分散，各端不统一。

**延伸追问**：
- 如果用户反馈问题但生产日志不足，如何安全地提升级别？
- 日志采样和日志级别有什么区别？

**相关题目**：
- [FB-30-EN-A-012 设计前端日志采集 SDK](#FB-30-EN-A-012)
- [FB-30-EN-P-023 日志脱敏与合规](#FB-30-EN-P-023)

**参考资源**：
- [SLF4J - Log Level](https://www.slf4j.org/manual.html#typical_usage)

**口头回答版**：
> 常见日志级别从低到高是 TRACE、DEBUG、INFO、WARN、ERROR、FATAL。开发环境可以开到 DEBUG，测试环境 INFO，生产环境一般只开 WARN 及以上，避免日志太多影响性能和成本。必要的时候可以通过 URL 参数或远程开关临时降低级别排查问题。前端还要考虑别把 DEBUG 日志打到生产。

---

<a id="FB-30-CD-B-007"></a>
### FB-30-CD-B-007：手写一个前端异常捕获与上报函数

**题型**：手写代码题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、error-monitoring、sdk、frontend-engineering、promise  
**出现频率**：中频  
**预计回答时长**：5-10 分钟

**题目描述**：
请使用原生 JavaScript 实现一个 `initErrorReporter` 函数，能够捕获运行时错误、Promise 未捕获异常和资源加载错误，并具备基础去重与限流能力。

**参考答案**：

```js
function initErrorReporter({ endpoint, sampleRate = 1, maxPerMinute = 30 }) {
  const seen = new Set();
  let count = 0;
  let resetTimer = setInterval(() => { count = 0; }, 60_000);

  function getFingerprint(err) {
    const stack = err?.stack || err?.message || String(err);
    return stack.split('\n').slice(0, 3).join('|');
  }

  function shouldReport(fingerprint) {
    if (Math.random() > sampleRate) return false;
    if (seen.has(fingerprint)) return false;
    if (count >= maxPerMinute) return false;
    seen.add(fingerprint);
    count++;
    return true;
  }

  function report(payload) {
    const body = JSON.stringify({
      ...payload,
      url: location.href,
      ua: navigator.userAgent,
      ts: Date.now(),
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon(endpoint, body);
    } else {
      fetch(endpoint, { method: 'POST', body, keepalive: true });
    }
  }

  window.addEventListener('error', (event) => {
    const err = event.error;
    const fp = getFingerprint(err);
    if (!shouldReport(fp)) return;
    report({
      type: 'error',
      message: event.message,
      filename: event.filename,
      lineno: event.lineno,
      colno: event.colno,
      stack: err?.stack,
      tagName: event.target?.tagName,
      src: event.target?.src || event.target?.href,
    });
  }, true);

  window.addEventListener('unhandledrejection', (event) => {
    const reason = event.reason;
    const fp = getFingerprint(reason);
    if (!shouldReport(fp)) return;
    report({
      type: 'unhandledrejection',
      message: reason?.message || String(reason),
      stack: reason?.stack,
    });
  });

  return () => clearInterval(resetTimer);
}

initErrorReporter({ endpoint: '/api/log/error', sampleRate: 0.5, maxPerMinute: 20 });
```

关键设计点：

- 在捕获阶段监听 `error`，才能拿到资源加载错误。
- 用堆栈前三行生成指纹，避免同一错误重复上报。
- `sampleRate` 控制采样，`maxPerMinute` 防止报错风暴拖垮上报通道。
- 优先使用 `sendBeacon`，页面关闭也能保证发送。
- 返回卸载函数，避免内存泄漏。

**评分维度**：
- 能捕获 error / unhandledrejection / 资源错误（40%）
- 能实现去重或限流（30%）
- 能正确选择 sendBeacon / fetch 上报（20%）
- 代码健壮性（10%）

**常见错误**：
- 只在冒泡阶段监听，漏掉资源错误。
- 没有处理 `sendBeacon` 失败或 URL 长度限制。
- 用 `JSON.stringify(Error)` 导致 stack 丢失。

**延伸追问**：
- 如何防止上报接口本身出错导致死循环？
- 如果错误发生在 Web Worker 中怎么办？

**相关题目**：
- [FB-30-CO-B-003 前端常见错误类型](#FB-30-CO-B-003)
- [FB-30-CD-A-016 实现前端错误边界](#FB-30-CD-A-016)

**参考资源**：
- [MDN - sendBeacon](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon)

**口头回答版**：
> 我写一个 initErrorReporter，在捕获阶段监听 error 事件，这样资源加载错误也能抓到；再监听 unhandledrejection 抓 Promise 异常。用堆栈前几行算一个指纹，避免同一个错误重复上报。再加 sampleRate 采样和每分钟最大上报数限流，防止报错风暴。上报优先用 sendBeacon，页面关了也能发出去。最后返回一个清理函数。

---

<a id="FB-30-CO-B-008"></a>
### FB-30-CO-B-008：什么是健康检查（Health Check）？前端可以怎么做？

**题型**：概念题  
**难度**：🟢 基础  
**岗位层级**：初级 / 高级  
**面试知识域**：30 可观测性  
**标签**：observability、performance、sdk、frontend-engineering、leadership  
**出现频率**：中频  
**预计回答时长**：3-5 分钟

**题目描述**：
请解释健康检查的作用，并给出前端应用可实施的健康检查方案。

**参考答案**：

健康检查是用于判断系统、服务或应用是否“活着且能正常服务”的探测机制。目的是在故障早期发现异常，触发告警或自动切换。

服务端健康检查常见形式：

- `/health/live`：进程是否存活（liveness）。
- `/health/ready`：是否准备好接收流量（readiness），如依赖服务可达。

前端健康检查方案：

1. **页面加载健康探针**
   在 HTML 中内联一段极简脚本，检测核心 JS 是否加载、DOM 是否正常：

   ```html
   <script>
     window.__appHealth = { loadedAt: Date.now(), jsOk: true };
   </script>
   ```

2. **关键 API 探测**
   定期访问 `/api/health` 或一个轻量接口：

   ```js
   setInterval(async () => {
     const ok = await fetch('/api/health', { cache: 'no-store' })
       .then(r => r.ok)
       .catch(() => false);
     report({ metric: 'api_health', value: ok ? 1 : 0 });
   }, 30_000);
   ```

3. **白屏 / 关键节点检测**
   在 `window.load` 后检查 `#root` 是否有子节点，或关键区域是否渲染。

4. **Service Worker 健康**
   检测 SW 是否注册、是否最新，避免缓存导致旧版本长期运行。

5. **CDN / 静态资源探测**
   对关键 JS/CSS 文件发起 `HEAD` 请求，确认 200 且响应时间可接受。

6. **综合评分**
   将多项指标汇总为一个 `health_score`，低于阈值触发告警。

**评分维度**：
- 能解释健康检查的目的（30%）
- 能区分 liveness / readiness（20%）
- 能给出前端可落地的健康检查手段（50%）

**常见错误**：
- 只检查页面能否打开，忽略关键 API 和静态资源。
- 健康检查本身太耗时，反而影响性能。
- 没有区分“存活”和“可用”。

**延伸追问**：
- 健康检查失败时，前端如何优雅降级？
- 如何避免健康检查接口本身被缓存导致误判？

**相关题目**：
- [FB-30-SC-A-009 页面白屏如何定位](#FB-30-SC-A-009)
- [FB-30-SD-R-026 设计前端 on-call 与事故响应机制](#FB-30-SD-R-026)

**参考资源**：
- [Kubernetes - Liveness and Readiness Probes](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/)

**口头回答版**：
> 健康检查就是判断系统是不是还活着、能不能正常服务。服务端常用 liveness 和 readiness 两个端点。前端可以做页面加载探针、定期探测关键 API、检查根节点有没有内容、探测 CDN 静态资源、看 Service Worker 是否正常。最后可以把这些指标综合成一个 health score，低于阈值就告警。


---

<a id="FB-30-SD-B-001"></a>
### FB-30-SD-B-001：设计一个前端埋点 SDK（PV、点击、曝光、停留时长）

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：埋点、SDK 设计、IntersectionObserver、sendBeacon、事件委托
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
设计一个前端埋点 SDK，支持 PV、点击、元素曝光、页面停留时长四类事件。要求：对业务代码侵入小、不阻塞页面渲染、页面关闭时数据不丢失。

**参考答案**：

整体分层：采集层 → 处理层（补充公共字段）→ 缓冲队列 → 批量上报。

1. **公共字段**：每条事件由处理层统一补齐 `appId`、`uid`、`sessionId`、`url`、`referrer`、`ts`、事件唯一 ID，业务侧只传事件名和自定义参数。

2. **PV 采集**：SPA 下重写 `history.pushState` / `history.replaceState` 并监听 `popstate`，覆盖编程式跳转与前进后退；hash 路由应用监听 `hashchange`。

3. **点击采集**：在 `document` 上用**事件委托**监听 click，读取元素上的 `data-track` 属性决定是否上报，动态渲染的元素无需逐个绑定：

```ts
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest('[data-track]');
  if (el) track('click', { id: el.getAttribute('data-track') });
}, true);
```

4. **曝光采集**：用 IntersectionObserver，元素可见比例 ≥ 50% 且持续 500ms 才记一次曝光，滑出视口计时作废；同元素同一会话只报一次（上报后 unobserve）。

5. **停留时长**：记录 `visibilitychange` 的 hidden/visible 时间戳对，页面隐藏即结算一段时长；最终离开时用 `navigator.sendBeacon` 上报兜底（beforeunload 里的同步/异步 fetch 会被浏览器取消）。

6. **可靠性与性能**：事件先进内存队列，满 N 条或间隔 T 秒批量 flush；上报失败写 localStorage 待恢复后补发；SDK 异步加载（`async` 脚本），任何异常 try-catch 静默，绝不影响业务。

**评分维度**：
- 四类事件的正确采集方式（35%）
- 事件委托、IntersectionObserver 等低侵入低消耗手段（25%）
- 批量队列、sendBeacon 的可靠性设计（25%）
- 公共字段与 SDK 异常隔离（15%）

**常见错误**：
- 曝光统计用 scroll 事件 + `getBoundingClientRect` 逐元素计算，长列表滚动时每帧触发强制同步布局，主线程明显掉帧。
- 点击埋点给每个按钮单独 `addEventListener`，列表项动态渲染后新元素全部漏埋。
- 停留时长只在 `beforeunload` 里发一个普通 `fetch`，页面关闭时请求被浏览器直接取消，时长数据大量丢失。

**延伸追问**：
- 如果候选人答对了，可追问：曝光事件量太大（长列表几百个元素）怎么降成本？
- 如果候选人答错了，可引导：为什么 `sendBeacon` 在页面关闭场景比 fetch 可靠？它有什么限制（体积、无法读响应）？

**相关题目**：
- [FB-30-CO-B-013 什么是前端埋点](#FB-30-CO-B-013)
- [FB-30-EN-A-014 前端埋点方案对比](#FB-30-EN-A-014)

**参考资源**：
- [MDN - Intersection Observer API](https://developer.mozilla.org/zh-CN/docs/Web/API/Intersection_Observer_API)
- [MDN - Navigator.sendBeacon()](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon)

**口头回答版**：
> SDK 分采集、处理、缓冲、上报四层。PV 靠重写 pushState/replaceState 加监听 popstate 覆盖 SPA 跳转；点击用 document 上的事件委托读 data-track 属性，动态元素不用单独绑定；曝光用 IntersectionObserver，可见 50% 且持续 500ms 才算，一次会话只报一次；停留时长用 visibilitychange 结算，页面关闭时用 sendBeacon 兜底发送。事件先进内存队列批量上报，失败落 localStorage 补发，SDK 异步加载、全程 try-catch，绝不能拖垮业务。
---

<a id="FB-30-SD-B-002"></a>
### FB-30-SD-B-002：设计前端 PV/UV 统计方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：埋点、PV、UV、session、SPA 路由
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
为一个 SPA 站点设计 PV/UV 统计方案。要求回答：SPA 下如何准确统计 PV、UV 用什么标识用户、session 如何划分、如何避免重复计数，以及与第三方统计（如 GA）数据对不上时如何解释。

**参考答案**：

1. **PV 采集**：SPA 只在入口 HTML 加载时产生一次"真实"页面请求，路由跳转必须补埋——重写 `history.pushState` / `replaceState` 并监听 `popstate`；纯 hash 路由的页面注意 `hashchange` 与 `popstate` 会**同时触发**，要只选其一统计，否则一次跳转记两条 PV。仅 query 变化的跳转是否记新 PV，需与业务约定统一口径。

2. **UV 标识**：
   - 匿名访客：首次访问下发 `deviceId`（cookie 或 localStorage，有效期一年），作为设备 UV。
   - 登录用户：关联 `userId`，同时保留 deviceId，统计口径区分"设备 UV"和"账号 UV"，口径必须在埋点文档里写死。

3. **session 划分**：30 分钟无操作切新 `sessionId`，用于计算跳出率、访问深度；sessionId 随每次 PV 上报，由前端生成、服务端校准。

4. **防重复与防刷**：服务端按 `(uvId, url, 分钟级窗口)` 对异常高频请求去重；刷新页面记新 PV（这是 PV 的定义）但 UV 不变。

5. **与第三方统计差异**：自建统计与 GA 差 5-15% 属正常，原因包括埋点 SDK 被广告拦截插件拦截、session 划分口径不同（GA4 默认 30 分钟但事件模型不同）、SPA 路由补埋覆盖不全。排查时先对齐口径，再抽样对比单页面数据。

**评分维度**：
- SPA 下 PV 补埋的完整性与去重（30%）
- UV 标识体系与口径定义（25%）
- session 划分规则（20%）
- 能解释统计差异的归因思路（15%）
- 防刷与服务端去重意识（10%）

**常见错误**：
- 只在 `index.html` 加载时计一次 PV，SPA 内部所有路由跳转全部漏记，报表 PV 只有真实量的零头。
- 拿 `userId` 当 UV 唯一标识，未登录访客完全无法统计，登录前访问也丢失归因。
- hash 路由页面同时监听 `hashchange` 和 `popstate`，两者都会被触发，一次跳转记成两次 PV。

**延伸追问**：
- 如果候选人答对了，可追问：无痕模式下 cookie/localStorage 受限，UV 会虚高，如何量化这个误差？
- 如果候选人答错了，可引导：为什么同一个用户换浏览器、清 cookie 后会被算成两个 UV？这属于口径问题还是 bug？

**相关题目**：
- [FB-30-CO-B-013 什么是前端埋点](#FB-30-CO-B-013)
- [FB-30-SC-A-014 如何处理前端高频埋点/性能数据上报不阻塞业务](#FB-30-SC-A-014)

**参考资源**：
- [MDN - History API](https://developer.mozilla.org/zh-CN/docs/Web/API/History_API)
- [Google Analytics - 会话定义](https://support.google.com/analytics/answer/9191807)

**口头回答版**：
> PV 在 SPA 下要补埋路由：重写 pushState/replaceState、监听 popstate；hash 路由注意 hashchange 和 popstate 会同时触发，只能选一个，否则重复计数。UV 分两层：匿名访客下发 deviceId 算设备 UV，登录后关联 userId 算账号 UV，口径写进文档。session 按 30 分钟无操作切分，用于算跳出率。服务端再按 uvId + url + 时间窗口去重防刷。和 GA 对不上很正常，先对齐 session 口径和路由补埋覆盖，再考虑广告拦截插件的损耗。
---

<a id="FB-30-SD-B-003"></a>
### FB-30-SD-B-003：设计前端接口耗时与慢请求监控方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：监控、接口耗时、慢请求、聚合上报、性能
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
设计一个前端接口监控方案：统计每个接口的耗时分布、成功率、状态码分布，能回答"哪个接口在哪个页面变慢了"。要求控制上报流量，不给监控服务端造成基数爆炸。

**参考答案**：

1. **统一打点**：在 fetch/axios 拦截器中记录：`url`（**模板化**，`/order/123456` → `/order/:id`）、`method`、HTTP 状态码、业务错误码、耗时（`performance.now()` 起止）、所在页面路由、traceId（与后端链路串联）。

2. **耗时口径**：拦截器统计的是"发起到响应体接收完"的完整耗时；需要拆解排队、DNS、TTFB 时，用 `PerformanceResourceTiming` 对慢请求补充细粒度瀑布数据。

3. **客户端轻聚合**：不逐条裸报——客户端按 1 分钟窗口对 `(url模板, status)` 聚合出 `count / sum / max / p90 近似值`，窗口结束批量上报聚合结果，流量降一到两个数量级。

4. **慢请求单独全量上报**：耗时超阈值（如 3s）的请求不走聚合，单独全量上报并附带 resource timing、页面、用户网络类型（`navigator.connection.effectiveType`），保证慢样本可下钻分析。

5. **告警与看板**：服务端按接口维度出 p50/p95/p99 与错误率，按页面维度下钻；p95 突增或错误率超阈值触发告警。区分 4xx（多为前端参数问题）、5xx（后端故障）、网络超时（客户端环境）三类，告警路由给不同负责人。

**评分维度**：
- URL 模板化与字段设计（30%）
- 客户端聚合降流量的思路（25%）
- 慢请求全量上报 + resource timing 下钻（25%）
- 错误分类与告警设计（20%）

**常见错误**：
- 直接上报带业务 ID 的原始 URL（`/order/123456`），每个 URL 都成独立时间序列，监控存储的 cardinality 爆炸，聚合查询直接超时。
- 只统计业务封装的 request 发出的请求，漏掉图片、静态资源、第三方 SDK 发起的请求，CDN 故障时监控一片空白。
- 把 4xx、5xx、网络超时统一算"失败"，前端参数 bug 和后端宕机混在一起，告警无法路由给对的人。

**延伸追问**：
- 如果候选人答对了，可追问：如何在客户端低成本地近似计算 p95，而不是把全部样本传回服务端？
- 如果候选人答错了，可引导：拦截器里统计的耗时，包含了 TCP 建连和 SSL 握手吗？如果业务说"接口慢"，怎么区分是网络慢还是服务端处理慢？

**相关题目**：
- [FB-30-CO-B-003 前端常见的错误类型有哪些？分别如何捕获](#FB-30-CO-B-003)
- [FB-30-SD-A-001 设计一个前端监控体系](#FB-30-SD-A-001)

**参考资源**：
- [MDN - PerformanceResourceTiming](https://developer.mozilla.org/zh-CN/docs/Web/API/PerformanceResourceTiming)
- [MDN - NetworkInformation.effectiveType](https://developer.mozilla.org/zh-CN/docs/Web/API/NetworkInformation/effectiveType)

**口头回答版**：
> 在 fetch/axios 拦截器统一打点，记 URL 模板、状态码、耗时、页面路由和 traceId——URL 必须模板化，把 /order/123 归一成 /order/:id，不然 cardinality 爆炸。上报不逐条裸发，客户端按一分钟窗口聚合 count、sum、max，批量上报；超过 3 秒的慢请求单独全量上报，附 resource timing 和网络类型，方便下钻。服务端按接口出 p95/p99 和错误率告警，并且把 4xx、5xx、超时分开归类，因为它们的负责人完全不同。
---

## 进阶题（10 道）{#advanced}

<a id="FB-30-SC-A-009"></a>
### FB-30-SC-A-009：如果一个页面白屏，如何利用可观测性数据定位根因？

**题型**：场景设计题  
**难度**：🟡 进阶  
**岗位层级**：高级  
**面试知识域**：30 可观测性  
**标签**：observability、error-monitoring、performance、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：5-8 分钟

**题目描述**：
用户反馈某页面白屏，请描述你会如何利用日志、指标、链路、错误监控等数据逐步定位根因。

**参考答案**：

排查步骤：

1. **确认影响面（指标）**
   - 查看该页面白屏率、错误率、PV 是否在特定版本/地区/设备上升。
   - 关注 `LCP` 是否为空或极大、`load` 事件是否触发。

2. **查看错误监控（Sentry / 日志）**
   - 按页面 URL 过滤最近报错，看是否有大量 `Script error`、资源加载失败、框架 Error Boundary 捕获异常。
   - 检查 `unhandledrejection` 是否有阻塞渲染的 Promise 异常。

3. **分析页面加载链路（Trace / Performance）**
   - 查看代表性的 Navigation Timing 瀑布流：DNS、TCP、HTML、JS、CSS、图片。
   - 识别是否有 JS 文件长时间 pending、关键 CSS 阻塞或同步脚本阻塞解析。

4. **检查资源可用性**
   - 用 Resource Timing 看关键 JS/CSS 是否 404/5xx、跨域、超时。
   - 查看 CDN 边缘节点状态、版本发布时间点。

5. **回放或复现**
   - 若有 Session Replay，回放用户操作路径。
   - 在相同浏览器版本、网络条件下复现。

6. **关联发布与配置变更**
   - 对比白屏开始时间与最近发布、配置变更、A/B 实验、灰度开关。

常见根因：

- 关键 JS 打包失败或被 AdBlock 拦截。
- 服务端渲染失败，返回空 HTML。
- 旧浏览器不支持新语法且 polyfill 缺失。
- 第三方脚本阻塞或失败。
- 后端接口返回异常导致前端渲染中断。

**评分维度**：
- 排查步骤清晰、从宏观到微观（40%）
- 能结合指标、日志、链路、错误监控四种数据（30%）
- 能列举常见白屏根因并给出验证方法（30%）

**常见错误**：
- 一上来就抓用户日志，没有先确认影响范围。
- 忽略版本、发布时间、A/B 实验的关联。
- 只看错误数，不看报错是否命中白屏用户。

**延伸追问**：
- 如果错误监控里没有任何报错，你会怎么继续排查？
- 如何量化“白屏”？用什么指标？

**相关题目**：
- [FB-30-CO-B-003 前端常见错误类型](#FB-30-CO-B-003)
- [FB-30-CO-B-008 健康检查](#FB-30-CO-B-008)

**参考资源**：
- [Chrome - Performance API](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance)

**口头回答版**：
> 遇到白屏，我先看指标：这个页面白屏率、错误率最近有没有涨，影响哪些版本和地区。然后到 Sentry 或日志里按 URL 过滤，看有没有资源加载失败、脚本错误或 Promise 异常。接着看 Performance Timing 瀑布流，找有没有 JS/CSS 阻塞或加载失败。再关联最近发布时间和配置变更。如果都没报错，就怀疑是 SSR 返回空、AdBlock 拦截或旧浏览器不兼容。必要时用 Session Replay 回放复现。

---

<a id="FB-30-CO-A-010"></a>
### FB-30-CO-A-010：Sentry 的 issue、event、release、source map 之间是什么关系？

**题型**：概念题  
**难度**：🟡 进阶  
**岗位层级**：高级  
**面试知识域**：30 可观测性  
**标签**：observability、sentry、error-monitoring、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：3-5 分钟

**题目描述**：
请详细说明 Sentry 中 issue、event、release、source map 的概念及相互关系。

**参考答案**：

概念关系：

```text
Project
 └─ Release（一次部署版本）
     ├─ Source Map / Debug File（构建产物映射）
     └─ Issue（一组相似异常）
         └─ Event（一次具体异常上报）
```

| 概念 | 说明 | 作用 |
|------|------|------|
| Event | SDK 上报的一次异常或消息 | 包含时间、环境、用户、堆栈、面包屑 |
| Issue | 按指纹聚合后的异常组 | 统计影响用户数、趋势、状态 |
| Release | 应用版本标识 | 关联 Source Map、Commits、问题引入版本 |
| Source Map | 压缩代码到源码的映射文件 | 还原原始文件名、行号、列号 |

关系细节：

- 每次异常产生一个 **Event**；Sentry 根据 stack trace fingerprint 把相似 Event 聚合为 **Issue**。
- **Release** 用于标记 Event 发生在哪个版本，帮助判断问题是否随某次发布引入。
- 构建时把 **Source Map** 上传到 Sentry 并与 Release 绑定；服务端收到 Event 后，用对应 Release 的 Source Map 还原堆栈。
- 通过 Release 的 commits 列表，可以定位哪次代码变更可能引入了 Issue。

配置示例：

```js
Sentry.init({
  dsn: '...',
  release: process.env.RELEASE, // e.g. my-app@1.2.3
  environment: process.env.NODE_ENV,
});
```

构建上传 Source Map：

```bash
sentry-cli sourcemaps upload --release=my-app@1.2.3 ./dist
```

**评分维度**：
- 能准确区分 Event 与 Issue（30%）
- 能说清 Release 与 Source Map 的绑定关系（30%）
- 能解释它们在排障中的实际作用（40%）

**常见错误**：
- 把 Event 和 Issue 混为一谈。
- Source Map 没有按 Release 分开上传，导致版本错乱。
- Release 名称不一致，导致无法关联。

**延伸追问**：
- Sentry 如何生成 fingerprint？什么情况下需要自定义 fingerprint？
- Release Health 里的 Session、User、Crash Free Rate 是怎么计算的？

**相关题目**：
- [FB-30-CO-B-004 Sentry 基本工作原理](#FB-30-CO-B-004)
- [FB-30-CD-B-007 手写异常捕获与上报函数](#FB-30-CD-B-007)

**参考资源**：
- [Sentry - Issue Grouping](https://docs.sentry.io/product/data-management/event-grouping/)
- [Sentry - Uploading Source Maps](https://docs.sentry.io/platforms/javascript/sourcemaps/uploading/)

**口头回答版**：
> Sentry 里 Event 是单次异常上报，Issue 是把相似 Event 按指纹聚合后的异常组。Release 是应用版本，Source Map 是构建时上传的源码映射。Event 发生时会带上 release 字段，Sentry 用这个 release 找到对应的 Source Map 还原堆栈，再把 Event 聚合成 Issue。这样我们能知道问题从哪个版本开始出现、影响了多少用户、对应哪次代码提交。

---

<a id="FB-30-PE-A-011"></a>
### FB-30-PE-A-011：Synthetic 监控与 RUM 有什么区别？

**题型**：性能优化题  
**难度**：🟡 进阶  
**岗位层级**：高级  
**面试知识域**：30 可观测性  
**标签**：observability、performance、core-web-vitals、sdk、frontend-engineering  
**出现频率**：中频  
**预计回答时长**：3-5 分钟

**题目描述**：
请对比 Synthetic 监控和 RUM（Real User Monitoring），说明各自的原理、优缺点和适用场景。

**参考答案**：

| 维度 | Synthetic 监控 | RUM |
|------|----------------|-----|
| 数据来源 | 主动探针 / 模拟浏览器 | 真实用户浏览器 |
| 环境 | 机房、云节点、Headless 浏览器 | 真实网络、设备、地理位置 |
| 可控性 | 高（固定脚本、网络、设备） | 低（用户环境复杂） |
| 覆盖度 | 固定采样点 | 覆盖全部真实流量 |
| 典型指标 | 可用性、页面加载耗时、API 响应 | Web Vitals、用户路径、业务指标 |
| 告警能力 | 强，适合 SLA 告警 | 强，适合趋势与用户体验分析 |
| 成本 | 按探针数和频率计费 | 按数据量计费 |

Synthetic 监控原理：

- 通过 Puppeteer/Playwright/Headless Chrome 按固定脚本访问页面。
- 在可控节点上测量 TTFB、FCP、LCP、可交互路径、关键 API。
- 常用于 CDN 可用性、关键链路巡检、竞争对手对比。

RUM 原理：

- 在真实用户页面注入 SDK，采集 Performance API、Web Vitals、资源加载、错误、用户行为。
- 数据按用户环境分布，能发现 Synthetic 探针覆盖不到的地区或设备问题。

最佳实践：

- **Synthetic**：作为 SLA 基线、7×24 告警、发布前验证。
- **RUM**：作为用户体验真实画像、慢速用户分析、业务影响评估。
- 两者结合：Synthetic 发现问题，RUM 确认影响范围。

**评分维度**：
- 能说明两者数据来源与环境的差异（40%）
- 能对比优缺点和适用场景（30%）
- 能举例说明如何配合使用（30%）

**常见错误**：
- 认为 Synthetic 可以完全替代 RUM。
- 忽略 Synthetic 探针网络环境与真实用户的差异。
- RUM 采样不足导致无法代表整体用户。

**延伸追问**：
- 发布前 Synthetic 校验应该覆盖哪些核心路径？
- RUM 数据如何用于设定 Synthetic 的告警阈值？

**相关题目**：
- [FB-30-PE-B-005 什么是 RUM](#FB-30-PE-B-005)
- [FB-30-SD-R-025 设计前端 RUM 指标体系与 Dashboard](#FB-30-SD-R-025)

**参考资源**：
- [Google - RUM vs Synthetic](https://web.dev/articles/rum-vs-synthetic)

**口头回答版**：
> Synthetic 是主动监控，用机房里的无头浏览器按固定脚本访问页面，环境可控，适合做 SLA 告警和发布前验证。RUM 是真实用户监控，数据来自用户真实浏览器，能覆盖真实网络和设备，但噪声大。两者要结合：Synthetic 发现问题，RUM 看影响范围和用户体验。不能只靠 Synthetic，因为它的网络和真实用户可能差很多。

---

<a id="FB-30-EN-A-012"></a>
### FB-30-EN-A-012：如何设计一个前端日志采集 SDK？

**题型**：工程化题  
**难度**：🟡 进阶  
**岗位层级**：高级 / 专家  
**面试知识域**：30 可观测性  
**标签**：observability、sdk、frontend-engineering、error-monitoring、performance-optimization  
**出现频率**：高频  
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个前端日志采集 SDK，覆盖采集范围、日志分级、采样、批量上报、降级与隐私处理。

**参考答案**：

整体架构：

```text
业务代码 / 框架 Hook
        │
   ┌────┴────┐
采集层（console/error/network/performance/user-action）
        │
  处理层（level filter、formatter、sample、privacy）
        │
  缓冲层（memory queue、持久化）
        │
  发送层（sendBeacon / fetch / img ping）
        │
  服务端网关（鉴权、限流、转发）
```

核心模块：

1. **采集范围**
   - 自动采集：console、error、unhandledrejection、资源错误、fetch/XHR、路由切换、Web Vitals。
   - 手动采集：`logger.info('submit_order', {...})`。

2. **日志分级**
   - TRACE / DEBUG / INFO / WARN / ERROR / FATAL。
   - 支持全局阈值与按模块/namespace 单独阈值。

3. **采样策略**
   - 错误日志全采；性能/行为日志按用户 ID hash 采样（保证同一用户稳定性）。
   - 支持动态采样率下发。

4. **批量与限流**
   - 内存队列，满 N 条或 T 秒触发一次上报。
   - 网络异常时本地缓存（IndexedDB / localStorage），恢复后补发。
   - 最大并发、最大体积限制。

5. **降级策略**
   - 上报失败次数过多时自动降采样或暂停上报。
   - 低端设备/弱网环境降低采集频率。

6. **隐私合规**
   - 字段白名单 + 正则脱敏（手机号、身份证、Token）。
   - 支持 GDPR/CCPA 的“不追踪”模式。

伪代码：

```ts
class LogSDK {
  private queue: LogEntry[] = [];
  private config = { level: 'INFO', sampleRate: 1, batchSize: 10, flushInterval: 5000 };

  log(level: Level, message: string, context?: object) {
    if (!this.shouldLog(level)) return;
    const entry = formatEntry(level, message, context);
    this.queue.push(entry);
    if (this.queue.length >= this.config.batchSize) this.flush();
  }

  private flush() {
    if (!this.queue.length) return;
    const payload = this.queue.splice(0);
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon) navigator.sendBeacon('/api/log', body);
    else fetch('/api/log', { method: 'POST', body, keepalive: true });
  }
}
```

**评分维度**：
- 架构分层清晰（30%）
- 能覆盖采集、分级、采样、批量、降级（40%）
- 能说明隐私合规与成本控制（30%）

**常见错误**：
- 所有日志实时单条上报，导致网络拥塞。
- 采样随机性太强，无法保持用户维度一致性。
- 忽略日志中敏感信息脱敏。

**延伸追问**：
- 如何确保页面关闭时不丢失未发送日志？
- 采样策略在 DEBUG 场景下如何动态调整？

**相关题目**：
- [FB-30-CO-B-006 日志级别选择](#FB-30-CO-B-006)
- [FB-30-EN-P-023 日志脱敏与合规](#FB-30-EN-P-023)

**参考资源**：
- [OpenTelemetry - SDK Configuration](https://opentelemetry.io/docs/concepts/sdk-configuration/)

**口头回答版**：
> 前端日志 SDK 我分成采集层、处理层、缓冲层、发送层。采集层自动抓 console、error、网络、路由和性能事件，也支持手动打日志。处理层做日志分级、格式化、采样和脱敏。缓冲层把日志先放内存队列，满一批或定时上报，网络不好时存本地。发送层优先 sendBeacon，失败再 fetch。采样按用户 hash，保证同一个人要么采要么不采，错误日志尽量全采。还要注意隐私合规，对手机号、Token 脱敏。

---

<a id="FB-30-CO-A-013"></a>
### FB-30-CO-A-013：什么是 OpenTelemetry？它在前端链路追踪中扮演什么角色？

**题型**：概念题  
**难度**：🟡 进阶  
**岗位层级**：高级 / 专家  
**面试知识域**：30 可观测性  
**标签**：observability、sdk、frontend-engineering、micro-frontend、performance-optimization  
**出现频率**：高频  
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 OpenTelemetry 的核心定位，并说明它如何帮助前端实现分布式链路追踪。

**参考答案**：

OpenTelemetry（OTel）是 CNCF 主导的可观测性标准与框架，提供统一的 API、SDK、数据模型和传输协议（OTLP），用于采集**链路（Traces）、指标（Metrics）、日志（Logs）**。

核心组件：

| 组件 | 作用 |
|------|------|
| API | 定义 instrument 接口，业务代码无侵入或低侵入 |
| SDK | 实现采样、批处理、资源属性、导出器 |
| Collector | 接收、处理、转发可观测数据到后端 |
| OTLP | 基于 gRPC/HTTP 的二进制传输协议 |
| Semantic Conventions | 统一属性命名规范 |

前端链路追踪中的角色：

1. **起点生成 Trace Context**
   用户打开页面或点击按钮时，前端创建 Root Span 与 `traceparent`。

2. **上下文透传**
   在请求头中携带 `traceparent` 和 `tracestate`，后端服务继续接力：

   ```js
   fetch('/api/order', {
     headers: { traceparent: span.spanContext().traceparent },
   });
   ```

3. **自动埋点**
   OTel 提供 `DocumentLoadInstrumentation`、`FetchInstrumentation`、`UserInteractionInstrumentation` 等自动埋点包。

4. **统一导出**
   前端 Span 通过 OTLP/HTTP 或 WebSocket 发到 OTel Collector，再转到 Jaeger/Zipkin/Grafana Tempo。

示例：

```js
import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';

const provider = new WebTracerProvider();
provider.addSpanProcessor(new BatchSpanProcessor(new OTLPTraceExporter({ url: '/v1/traces' })));
provider.register();
```

**评分维度**：
- 能说明 OpenTelemetry 的定位与三大信号（30%）
- 能解释 Trace Context 在前端的生成与透传（40%）
- 能提到自动埋点、Collector、语义规范（30%）

**常见错误**：
- 认为 OpenTelemetry 只能做后端链路追踪。
- 把 OpenTracing/OpenCensus 与 OpenTelemetry 混为一谈。
- 忽略 W3C trace context 标准，导致前后端 trace 断裂。

**延伸追问**：
- 前端 Trace 如何与后端 Trace 关联？
- 如何解决浏览器跨域请求携带 trace header 的问题？

**相关题目**：
- [FB-30-CO-P-018 分布式链路追踪核心概念](#FB-30-CO-P-018)
- [FB-30-SC-P-022 微前端/跨端统一可观测性](#FB-30-SC-P-022)

**参考资源**：
- [OpenTelemetry - JS SDK](https://opentelemetry.io/docs/languages/js/)
- [W3C Trace Context](https://www.w3.org/TR/trace-context/)

**口头回答版**：
> OpenTelemetry 是 CNCF 出的可观测性标准，统一了 traces、metrics、logs 的采集和传输。前端用它做链路追踪，可以在用户打开页面或点击按钮时生成 trace，然后通过请求头把 traceparent 传给后端，后端接着这个 trace 继续生成 span。OTel 还提供自动埋点、SDK、Collector，数据可以统一发到 Jaeger 或 Tempo。它让前后端链路能串起来。

---

<a id="FB-30-SC-A-014"></a>
### FB-30-SC-A-014：如何处理前端高频埋点/性能数据上报不阻塞业务？

**题型**：场景设计题  
**难度**：🟡 进阶  
**岗位层级**：高级  
**面试知识域**：30 可观测性  
**标签**：observability、sdk、performance、frontend-engineering、performance-optimization  
**出现频率**：高频  
**预计回答时长**：5-8 分钟

**题目描述**：
前端需要采集大量点击、曝光、性能数据，如何保证采集与上报过程对业务体验和主线程影响最小？

**参考答案**：

优化策略分层：

1. **采集阶段**
   - 使用事件委托，避免每个元素单独绑定监听器。
   - 使用 `PerformanceObserver` 的 `buffered: true`，避免轮询。
   - 仅采集关键路径和采样用户，非全量。

2. **缓冲阶段**
   - 内存队列批量聚合，按条数/时间窗口触发上报。
   - 大量数据时本地压缩（如 MessagePack、gzip）。

3. **发送阶段**
   - 优先 `navigator.sendBeacon`：异步、不阻塞页面关闭。
   - 次选 `fetch(..., { keepalive: true })`。
   - 避免同步 `XMLHttpRequest` 和图片 `src` 上报造成的阻塞。
   - 使用 `requestIdleCallback` 将上报放到空闲时段。

4. **主线程卸载**
   - 复杂格式化/序列化放到 Web Worker。
   - 使用 IndexedDB 持久化，网络恢复后台补发。

5. **降级与熔断**
   - 上报耗时/失败率超过阈值时降低采样率或暂停非关键埋点。
   - 低端设备（内存、CPU）进一步降级。

6. **体积控制**
   - 字段裁剪，只保留必要维度。
   - 公共上下文只发一次。
   - 对重复事件计数聚合（如曝光次数聚合为 `count`）。

示例：

```js
let queue = [];
const BATCH_SIZE = 20;
const FLUSH_INTERVAL = 5000;

function enqueue(event) {
  queue.push(event);
  if (queue.length >= BATCH_SIZE) flush();
}

function flush() {
  if (!queue.length) return;
  const payload = queue.splice(0);
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => send(payload));
  } else {
    send(payload);
  }
}

function send(payload) {
  navigator.sendBeacon('/api/beacon', JSON.stringify(payload));
}

setInterval(flush, FLUSH_INTERVAL);
```

**评分维度**：
- 能提出批量、采样、压缩等降低频率手段（40%）
- 能说明 sendBeacon / requestIdleCallback / Worker 等降低阻塞手段（30%）
- 能提到降级、熔断、低端设备适配（30%）

**常见错误**：
- 每条事件都同步发送，阻塞 UI。
- 用 `new Image()` 上报大量数据，导致 URL 超长。
- 忽略页面关闭时未发送数据丢失。

**延伸追问**：
- 如果埋点数据实时性要求很高（如风控），如何权衡？
- 批量上报失败时，重试策略怎么设计？

**相关题目**：
- [FB-30-EN-A-012 设计前端日志采集 SDK](#FB-30-EN-A-012)
- [FB-30-PE-B-005 什么是 RUM](#FB-30-PE-B-005)

**参考资源**：
- [MDN - requestIdleCallback](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestIdleCallback)

**口头回答版**：
> 高频埋点不能实时一条条发。我一般用内存队列批量聚合，到一定数量或时间窗口再发；发送用 sendBeacon，不阻塞页面；复杂序列化可以放 Web Worker；还可以用 requestIdleCallback 等浏览器空闲时上报。另外采样很重要，性能数据按用户 hash 采样，点击埋点也做采样。网络不好或低端设备要降级，甚至暂停非关键埋点。页面关闭时 sendBeacon 能保证未发送数据不丢。

---

<a id="FB-30-CO-A-015"></a>
### FB-30-CO-A-015：SLI、SLO、SLA 有什么区别？请给前端示例。

**题型**：概念题  
**难度**：🟡 进阶  
**岗位层级**：高级 / 专家  
**面试知识域**：30 可观测性  
**标签**：observability、leadership、performance、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 SLI、SLO、SLA 的含义与区别，并给出至少两个前端可观测性相关的例子。

**参考答案**：

| 概念 | 全称 | 含义 | 特点 |
|------|------|------|------|
| SLI | Service Level Indicator | 服务水平指标，量化服务质量的指标 | 可测量、可客观 |
| SLO | Service Level Objective | 服务水平目标，SLI 要达成的目标值 | 内部目标，可调整 |
| SLA | Service Level Agreement | 服务等级协议，对用户的承诺 | 涉及赔偿或违约 |

关系：`SLA ≥ SLO > SLI` 的严格程度通常如此。

前端示例 1 —— 页面加载性能：

- SLI：首页 LCP ≤ 2.5s 的会话比例。
- SLO：过去 28 天，首页 LCP ≤ 2.5s 的比例 ≥ 90%。
- SLA：向企业客户承诺首页可用时间 ≥ 99.9%，否则按合同赔付。

前端示例 2 —— 错误率：

- SLI：每千次页面浏览中的 JS 错误次数。
- SLO：JS 错误率 < 1%。
- SLA：核心下单流程 JS 错误率 < 0.5%，否则触发服务补偿。

制定 SLO 的原则：

- 从用户视角出发，选择能反映体验的指标。
- 不要追求 100%，否则成本过高且抑制创新。
- 区分关键路径（如支付）和非关键路径（如帮助页）。
- 预留错误预算（Error Budget），用于灰度发布和实验。

**评分维度**：
- 能清晰区分 SLI/SLO/SLA（40%）
- 能给出前端具体示例（30%）
- 能提到错误预算与用户视角（30%）

**常见错误**：
- 把 SLO 和 SLA 混用。
- SLI 选择不能反映用户体验（如服务器 CPU 使用率）。
- SLO 设定过严，导致团队疲于救火。

**延伸追问**：
- 错误预算燃尽时应该怎么做？
- 前端 SLO 应该用会话维度还是页面维度？

**相关题目**：
- [FB-30-SD-R-025 设计前端 RUM 指标体系与 Dashboard](#FB-30-SD-R-025)
- [FB-30-CP-R-027 评估可观测性数据生命周期与成本](#FB-30-CP-R-027)

**参考资源**：
- [Google SRE Book - SLI/SLO/SLA](https://sre.google/workbook/slo-document/)

**口头回答版**：
> SLI 是指标，比如首页 LCP 小于 2.5 秒的会话比例；SLO 是目标，比如这个比例要达到 90%；SLA 是对外承诺，比如可用性 99.9%，达不到要赔偿。SLO 比 SLI 严格，SLA 又比 SLO 严格。前端定 SLO 要从用户视角选指标，比如 LCP、CLS、JS 错误率，还要留错误预算，不能定 100%，不然没法做灰度和实验。

---

<a id="FB-30-CD-A-016"></a>
### FB-30-CD-A-016：实现一个前端错误边界并接入监控

**题型**：手写代码题  
**难度**：🟡 进阶  
**岗位层级**：高级  
**面试知识域**：30 可观测性  
**标签**：observability、error-monitoring、sentry、sdk、frontend-engineering  
**出现频率**：中频  
**预计回答时长**：5-10 分钟

**题目描述**：
请用 React 实现一个 Error Boundary，捕获子组件渲染错误后展示降级 UI，并将错误上报到监控服务。同时说明 Vue 中类似机制。

**参考答案**：

React Error Boundary 示例：

```jsx
import React from 'react';
import * as Sentry from '@sentry/react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // 上报到监控
    Sentry.captureException(error, {
      contexts: { react: { componentStack: info.componentStack } },
      tags: { page: window.location.pathname },
    });

    // 兜底：发送到自建日志服务
    fetch('/api/log/error', {
      method: 'POST',
      body: JSON.stringify({
        message: error.message,
        stack: error.stack,
        componentStack: info.componentStack,
        url: window.location.href,
      }),
      keepalive: true,
    });
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <h2>页面出现错误，请刷新重试</h2>;
    }
    return this.props.children;
  }
}

// 使用
<ErrorBoundary fallback={<FallbackPage />}>
  <App />
</ErrorBoundary>
```

Vue 类似机制：

```js
import { createApp } from 'vue';

const app = createApp(App);

app.config.errorHandler = (err, instance, info) => {
  Sentry.captureException(err, {
    contexts: { vue: { info, props: instance?.$props } },
  });
};

window.addEventListener('error', () => { /* 全局兜底 */ });
window.addEventListener('unhandledrejection', () => { /* Promise 兜底 */ });
```

设计要点：

- Error Boundary 只能捕获子组件渲染、生命周期和构造函数中的错误，不能捕获事件处理器、异步代码、SSR 错误。
- 需要配合全局 `error` / `unhandledrejection` 形成多层防护。
- 上报时带上组件栈、页面路径、用户信息，便于定位。
- 降级 UI 应提供刷新、返回首页、上报反馈等操作。

**评分维度**：
- 能正确实现 React Error Boundary（40%）
- 能集成监控上报（30%）
- 能说明 Vue 等效机制与 Error Boundary 的覆盖范围（30%）

**常见错误**：
- 在函数组件中直接写 Error Boundary（React 16+ 仅支持类组件）。
- 忽略 Error Boundary 无法捕获异步错误。
- 降级 UI 只显示“出错”，没有引导操作。

**延伸追问**：
- 如果错误边界本身抛错怎么办？
- 微前端场景下错误边界如何设计？

**相关题目**：
- [FB-30-CO-B-003 前端常见错误类型](#FB-30-CO-B-003)
- [FB-30-CD-B-007 手写异常捕获与上报函数](#FB-30-CD-B-007)

**参考资源**：
- [React - Error Boundaries](https://react.dev/reference/react/Component#catching-rendering-errors-with-an-error-boundary)
- [Vue - errorHandler](https://vuejs.org/api/application.html#app-config-errorhandler)

**口头回答版**：
> React 里 Error Boundary 是一个类组件，在 getDerivedStateFromError 里返回降级状态，在 componentDidCatch 里拿到错误和组件栈，上报到 Sentry 或自建服务，再展示 fallback UI。它只能捕获渲染、生命周期和构造函数的错误，事件和异步错误要另外用全局 error 和 unhandledrejection。Vue 里没有 Error Boundary，用 app.config.errorHandler 做全局捕获。上报时要带组件栈、页面路径、用户信息，降级 UI 最好给刷新或返回按钮。


---

<a id="FB-30-SD-A-003"></a>
### FB-30-SD-A-003：设计前端用户行为轨迹（面包屑）回放方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：30 可观测性
**标签**：监控、行为轨迹、breadcrumb、错误定位、隐私合规
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
设计前端"用户行为面包屑"系统：JS 报错发生时，能还原用户报错前的操作序列（页面跳转、点击、输入行为、接口调用），帮助复现问题。要求常态下零上报开销、不泄露用户隐私。

**参考答案**：

1. **环形缓冲区常驻内存**：只记录不上报——内存中维护一个固定容量（如 100 条）的环形队列，每条事件含类型、时间戳、摘要，写满覆盖最旧记录。常态零网络开销。

2. **采集源**：
   - 路由变化（页面级轨迹）。
   - 点击：事件委托，记录元素的**语义化描述**（`data-track` 值 > 文本截断 > 短 CSS 选择器路径），节流 300ms。
   - console 输出与 warn/error。
   - fetch/XHR 请求：URL 模板、状态码、耗时——**只记元信息，不记 body**。
   - 页面可见性切换。

3. **触发上报**：错误捕获（onerror / unhandledrejection / ErrorBoundary）时把缓冲区快照随错误事件一起上报；用户主动点击"反馈问题"时也附带。Sentry 的 Breadcrumbs 即此模式。

4. **隐私合规**：输入框只记录"在 X 字段发生了输入"，绝不记录输入值；URL 与元素文本按白名单脱敏（手机号、身份证、token 正则过滤）；提供全局开关支持"不追踪"模式。

5. **健壮性**：SDK 自身所有采集逻辑包 try-catch，初始化失败静默降级；序列化时防循环引用；单条事件体积裁剪（如摘要最长 200 字符）。

**评分维度**：
- 环形缓冲、错误触发才上报的零开销设计（30%）
- 采集源覆盖度与元素语义化描述质量（25%）
- 隐私脱敏与合规设计（25%）
- SDK 异常隔离与体积控制（20%）

**常见错误**：
- 面包屑事件实时逐条上报，流量成本翻几倍，而它在不出错时毫无价值——正确做法是内存缓冲、出错才随错误快照上报。
- 记录输入框的完整输入值，把密码、身份证号写进日志平台，直接造成合规事故。
- 点击事件只记 `tagName`，轨迹里全是"点击了 DIV、点击了 SPAN"，无法定位是哪个按钮，等于白记。

**延伸追问**：
- 如果候选人答对了，可追问：跨页面的轨迹如何串联（页面跳转后缓冲区怎么保留）？
- 如果候选人答错了，可引导：如果缓冲区只有 100 条，一个疯狂滚动触发了大量事件的页面会把关键点击冲掉，怎么办（分类配额、按类型限流）？

**相关题目**：
- [FB-30-EN-A-012 如何设计一个前端日志采集 SDK](#FB-30-EN-A-012)
- [FB-30-CD-B-007 手写一个前端异常捕获与上报函数](#FB-30-CD-B-007)

**参考资源**：
- [Sentry - Breadcrumbs](https://docs.sentry.io/platforms/javascript/enriching-events/breadcrumbs/)
- [MDN - Element.closest()](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/closest)

**口头回答版**：
> 核心是环形缓冲区：内存里留最近 100 条行为事件，常态只记录不上报，零网络开销。采集路由、点击、console、接口元信息四类。点击用事件委托，记 data-track 或短选择器这种语义化描述，不能只记 tagName。出错时把缓冲区快照随错误一起上报，Sentry 的 Breadcrumbs 就是这个模式。隐私是红线：输入框只记"发生了输入"不记值，手机号身份证正则脱敏。SDK 自身全部 try-catch，挂了也不能影响业务。
---

<a id="FB-30-SD-A-004"></a>
### FB-30-SD-A-004：设计电商转化漏斗的埋点与看板方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：30 可观测性
**标签**：埋点、转化漏斗、事件模型、数据治理、对账
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
为电商"浏览商品 → 加入购物车 → 提交订单 → 支付成功"的转化漏斗设计埋点方案。要求回答：事件模型如何设计、参数规范如何治理、漏斗各步骤如何串联归因、如何保证数据准确能与后端订单对账。

**参考答案**：

1. **统一事件模型**：每条事件 `{ event, ts, uid, sessionId, page, properties }`；命名规范"对象_动作"：`product_view / cart_add / order_submit / pay_success`；属性蛇形命名（`order_id`），类型与枚举值在埋点平台注册字典。

2. **漏斗串联**：每个会话的漏斗步骤带同一 `sessionId`，进入漏斗时生成 `funnelId` 贯穿全程，服务端按 `(funnelId, 步骤顺序)` 串联归因；关键步骤携带业务 ID（`order_id`、`sku_id`），可下钻到具体单据。

3. **前后端埋点分工**：浏览、加购、点击是**行为**用前端埋点；支付成功这类**事实**以后端事件为准（支付回调落库后由服务端上报），前端回调页埋点只作参考——用户支付后直接杀进程，前端事件必然漏报。

4. **参数治理**：埋点平台维护事件字典（名称、属性、类型、负责人、上线版本），新增/变更走审批；SDK 启动时拉取 schema，开发环境对未注册事件报错、生产环境降级为告警；schema 演进带 `schemaVersion`。

5. **准确性与对账**：
   - 防重复：提交按钮点击后置灰 + 事件级 `eventId` 服务端去重。
   - 失败与成功分开埋：`order_submit` 与 `order_submit_success` 是两个事件，库存不足不计入转化。
   - 每日跑前端漏斗数据与后端订单流水对账，差异超阈值告警；灰度期新旧埋点双写对比。

**评分维度**：
- 事件模型与命名规范（25%）
- funnelId/sessionId 的串联归因设计（25%）
- 关键事实节点以后端为准的意识（25%）
- 字典治理、防重、对账机制（25%）

**常见错误**：
- 支付成功靠前端回调页面埋点，用户支付完直接杀进程或网络中断，漏斗末端数据永远系统性偏低，且无法与财务对账。
- 事件属性没有字典约束，同一个字段有人传 `order_id` 有人传 `orderId` 还有人传 `orderID`，看板聚合永远对不上。
- 按钮一点击就记"下单成功"，库存不足、校验失败的也计入转化，转化率虚高，误导业务决策。

**延伸追问**：
- 如果候选人答对了，可追问：跨端（H5 跳进小程序完成支付）漏斗怎么串联？
- 如果候选人答错了，可引导：加购到下单的转化率突然跌了一半，如何用这套埋点体系区分是埋点丢了还是业务真的跌了？

**相关题目**：
- [FB-30-CO-P-024 前端可观测与业务埋点的关系](#FB-30-CO-P-024)
- [FB-30-EN-A-014 前端埋点方案对比](#FB-30-EN-A-014)

**参考资源**：
- [GrowingIO - 埋点事件设计规范](https://docs.growingio.com/)
- [Segment - Tracking Plan](https://segment.com/docs/protocols/tracking-plan/)

**口头回答版**：
> 事件模型统一为 event、ts、uid、sessionId、page、properties，命名"对象_动作"，属性蛇形，全部注册到埋点平台的字典里。漏斗靠 funnelId 加 sessionId 串联，关键步骤带 order_id 能下钻到单据。最重要的原则是分工：浏览加购是行为，前端埋；支付成功是事实，以后端事件为准，不然用户杀进程漏斗末端永远偏低。准确性上，按钮防重复点击加 eventId 去重，成功失败分开埋，每天和后端订单流水对账。属性没有字典约束的话，order_id 和 orderId 混用，看板肯定对不上。
---

## 深入题（8 道）{#proficient}

<a id="FB-30-SD-P-017"></a>
### FB-30-SD-P-017：设计一个前端全链路可观测平台

**题型**：系统设计题  
**难度**：🔴 深入  
**岗位层级**：专家  
**面试知识域**：30 可观测性  
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring  
**出现频率**：中频  
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个面向大型前端应用的全链路可观测平台，覆盖错误监控、性能监控、日志、链路追踪和告警，要求说明数据采集、传输、存储、查询与展示的关键设计。

**参考答案**：

系统架构：

```text
┌─────────────────────────────────────────────────────────────┐
│                        前端应用层                            │
│  业务代码  +  SDK（Error / RUM / Logger / Tracer）           │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTP / Beacon / WebSocket / OTLP
┌───────────────────────▼─────────────────────────────────────┐
│                       接入网关                               │
│  鉴权 / 限流 / 压缩解压 / 协议转换 / 敏感字段清洗             │
└───────┬───────────────┬───────────────┬─────────────────────┘
        │               │               │
┌───────▼───────┐ ┌─────▼─────┐ ┌───────▼────────┐
│   指标存储     │ │  日志存储  │ │    链路存储     │
│  Prometheus/   │ │ ClickHouse│ │  Jaeger/Tempo  │
│  VictoriaMetrics│ │ / ES     │ │                │
└───────┬───────┘ └─────┬─────┘ └───────┬────────┘
        │               │               │
└───────┴───────▼───────┴───────▼───────┴────────┘
              │      查询与可视化层       │
              │   Grafana / 自建 Dashboard│
              │   告警引擎 / 值班系统      │
              └───────────────────────────┘
```

关键设计：

1. **数据采集**
   - 错误：全局 `error` / `unhandledrejection` + 框架 Error Boundary。
   - 性能：Web Vitals、PerformanceObserver、Resource Timing、Long Tasks。
   - 日志：Console 拦截 + 业务手动日志。
   - 链路：OpenTelemetry Web SDK，生成 Trace，注入 `traceparent`。

2. **传输协议**
   - 错误/日志：`sendBeacon` / `fetch keepalive` / WebSocket。
   - 链路：OTLP/HTTP 或 OTLP/WebSocket。
   - 采集端压缩：gzip、MessagePack，降低上行带宽。

3. **数据关联**
   - 统一维度：`trace_id`、`session_id`、`user_id`、`release`、`env`、`page`。
   - 在日志和错误事件中注入 `trace_id`。
   - 在指标 Label 中保留 `page`、`release`、`env`。

4. **存储选型**
   - 指标：时序数据库（VictoriaMetrics、M3DB），按标签索引。
   - 日志：列式存储（ClickHouse）或日志专用系统（Loki），按时间分区。
   - 链路：分布式追踪存储（Jaeger、Tempo、SkyWalking），按 Trace ID 索引。

5. **查询与展示**
   - Dashboard：错误率趋势、Web Vitals 分位、API 成功率、资源加载耗时。
   - 下钻：从指标 → Trace 列表 → Span 详情 → 关联日志。
   - 告警：基于 SLO 的 burn rate、异常检测、阈值告警。

6. **成本与隐私**
   - 采样：链路头部采样 + 尾部采样；日志分级；指标降精度。
   - 脱敏：网关侧正则清洗 PII；前端 SDK 预过滤。
   - 保留策略：热数据 7 天、温数据 30 天、冷数据归档。

**评分维度**：
- 架构分层合理、覆盖采集/传输/存储/展示（30%）
- 能说明数据关联与下钻设计（25%）
- 能给出合理的存储选型与理由（25%）
- 能考虑采样、成本、隐私、告警（20%）

**常见错误**：
- 所有数据存在同一个数据库，导致查询性能差。
- 没有统一维度，日志、链路、指标无法关联。
- 忽略前端上行带宽和隐私合规。

**延伸追问**：
- 如果日活 1 亿，链路数据如何采样？
- 如何在查询时实现 Trace → Log 的跳转？

**相关题目**：
- [FB-30-CO-B-001 可观测性的三大支柱](#FB-30-CO-B-001)
- [FB-30-SD-R-028 多租户可观测中台](#FB-30-SD-R-028)

**参考资源**：
- [OpenTelemetry - Reference Architecture](https://opentelemetry.io/docs/concepts/observability-primer/)
- [Grafana - LGTM Stack](https://grafana.com/go/stack/)

**口头回答版**：
> 前端全链路可观测平台我分成采集层、接入网关、存储层、查询展示层。采集层用 SDK 抓错误、性能、日志、链路；接入网关做鉴权限流脱敏；存储按数据类型分开：指标用时序库，日志用 ClickHouse 或 Loki，链路用 Jaeger/Tempo。关键是统一 trace_id、session_id、release、page 这些维度，让用户能从指标下钻到 Trace，再看到日志。还要做采样、分级、脱敏和保留策略来控制成本。

---

<a id="FB-30-CO-P-018"></a>
### FB-30-CO-P-018：分布式链路追踪的核心概念是什么？

**题型**：概念题  
**难度**：🔴 深入  
**岗位层级**：专家  
**面试知识域**：30 可观测性  
**标签**：observability、sdk、frontend-engineering、performance-optimization、micro-frontend  
**出现频率**：高频  
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 Trace、Span、Context Propagation、Baggage 等分布式链路追踪核心概念，并说明它们如何协同工作。

**参考答案**：

核心概念：

| 概念 | 含义 | 示例 |
|------|------|------|
| Trace | 一次完整的分布式事务或用户请求 | 用户下单全流程 |
| Span | Trace 中的一个工作单元 | `GET /api/order`、DB 查询、函数调用 |
| SpanContext | 当前 Span 的标识信息 | `trace_id`、`span_id`、`trace_flags` |
| Context Propagation | 在进程/服务间传递 Trace 上下文 | HTTP 请求头 `traceparent` |
| Baggage | 随 Trace 透传的业务键值对 | `user_id`、`tenant_id` |

Span 关键字段：

- `trace_id`：全局唯一，标识一次完整请求。
- `span_id`：当前 Span 唯一标识。
- `parent_span_id`：父 Span 标识。
- `start_time` / `end_time`：起止时间。
- `name`：操作名称，如 `fetch /api/user`。
- `kind`：Span 类型（client / server / internal / producer / consumer）。
- `attributes`：自定义属性。
- `events`：时间线事件，如 SQL 开始、缓存命中。
- `status`：OK / ERROR。

Trace 示例结构：

```text
Trace: abc123
 ├─ Span A: documentLoad (frontend) [0-1200ms]
 │   ├─ Span B: fetch /api/config [100-300ms]
 │   └─ Span C: fetch /api/user [400-900ms]
 │       └─ Span D: DB query users [450-700ms] (backend)
```

Context Propagation：

- W3C `traceparent`：`00-<trace_id>-<span_id>-<flags>`。
- W3C `tracestate`：携带厂商扩展信息。
- 前端发起请求时把当前 SpanContext 写入 Header，后端继续生成子 Span。

Baggage：

- 与 Trace Context 一起透传，用于把业务字段沿请求链传递。
- 注意 Baggage 会随每个请求传播，避免塞入过大或敏感数据。

**评分维度**：
- 能准确解释 Trace/Span/SpanContext（40%）
- 能说清 Context Propagation 机制（30%）
- 能区分 Baggage 与 Trace Context 的用途（30%）

**常见错误**：
- 把 Trace 和 Span 混为一谈。
- 忽略 parent_span_id，画不出调用树。
- 在 Baggage 中传递敏感信息或未控制大小。

**延伸追问**：
- 前端如何在没有后端配合的情况下实现链路？
- Span 采样策略中头部采样和尾部采样有什么区别？

**相关题目**：
- [FB-30-CO-A-013 OpenTelemetry 与前端链路追踪](#FB-30-CO-A-013)
- [FB-30-SC-P-022 微前端/跨端统一可观测性](#FB-30-SC-P-022)

**参考资源**：
- [OpenTelemetry - Traces](https://opentelemetry.io/docs/concepts/signals/traces/)
- [W3C Trace Context](https://www.w3.org/TR/trace-context/)

**口头回答版**：
> 分布式链路追踪里，Trace 是一次完整请求，Span 是请求里的一个工作单元。每个 Span 有 trace_id、span_id、parent_span_id、起止时间、名称、属性。Context Propagation 是把 trace_id 和当前 span_id 通过 HTTP 头的 traceparent 传给下游服务，下游再继续生成子 Span。Baggage 是顺带传的业务字段，比如 user_id，但要注意别传敏感和太大的数据。这样整个调用链就能串起来。

---

<a id="FB-30-PE-P-019"></a>
### FB-30-PE-P-019：如何基于 Web Vitals + Performance API 做首屏/交互性能监控？

**题型**：性能优化题  
**难度**：🔴 深入  
**岗位层级**：专家  
**面试知识域**：30 可观测性  
**标签**：observability、performance、core-web-vitals、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一套基于 Web Vitals 和 Performance API 的前端性能监控方案，覆盖首屏、交互、资源加载，并说明如何上报、聚合与告警。

**参考答案**：

采集指标：

| 指标 | 含义 | 目标 |
|------|------|------|
| TTFB | 首字节时间 | < 800 ms |
| FCP | 首次内容绘制 | < 1.8 s |
| LCP | 最大内容绘制 | < 2.5 s |
| INP | 下次绘制交互延迟 | < 200 ms |
| CLS | 累积布局偏移 | < 0.1 |
| TBT/FID | 阻塞/输入延迟 | 视场景 |
| 自定义 SPA 导航耗时 | 路由切换到可交互 | 视业务 |

采集实现：

```js
import { onLCP, onINP, onCLS, onFCP, onTTFB } from 'web-vitals';

function sendToRUM(metric) {
  // metric: { name, value, rating, delta, entries, navigationType }
  fetch('/api/rum', {
    method: 'POST',
    body: JSON.stringify({
      name: metric.name,
      value: metric.value,
      rating: metric.rating, // good / needs-improvement / poor
      page: location.pathname,
      ua: navigator.userAgent,
      ts: Date.now(),
    }),
    keepalive: true,
  });
}

onLCP(sendToRUM, { reportAllChanges: true });
onINP(sendToRUM);
onCLS(sendToRUM);
onFCP(sendToRUM);
onTTFB(sendToRUM);
```

自定义 SPA 导航：

```js
let startTime = performance.now();

window.addEventListener('popstate', () => { startTime = performance.now(); });

export function onRouteComplete(name) {
  const duration = performance.now() - startTime;
  sendToRUM({ name: 'spa_navigation', value: duration, page: name });
}
```

PerformanceObserver 补充：

```js
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    if (entry.duration > 50) {
      sendToRUM({ name: 'long_task', value: entry.duration, startTime: entry.startTime });
    }
  }
});
observer.observe({ type: 'longtask', buffered: true });
```

聚合与展示：

- 按 `page`、`country`、`deviceType`、`connection` 分组。
- 计算 p50/p75/p95/p99，避免只看平均值。
- Dashboard：时间趋势、分布直方图、异常样本列表。

告警：

- 基于 SLO：过去 1 小时 LCP poor 比例 > 5% 触发告警。
- 基于异常检测：某地区 INP 突增 3 sigma。

**评分维度**：
- 能列出关键 Web Vitals 及目标（30%）
- 能给出采集代码示例（30%）
- 能说明自定义 SPA 指标与 Long Tasks（20%）
- 能说明聚合维度与告警策略（20%）

**常见错误**：
- 只采集 FCP 忽略 LCP/INP/CLS。
- 用平均值掩盖尾部用户问题。
- 所有指标全量上报，导致 RUM 数据过大。

**延伸追问**：
- Web Vitals 在 SSR/SSG 页面上的表现有什么不同？
- 如何减少 web-vitals 库本身的体积开销？

**相关题目**：
- [FB-30-PE-B-005 什么是 RUM](#FB-30-PE-B-005)
- [FB-30-SD-R-025 设计前端 RUM 指标体系与 Dashboard](#FB-30-SD-R-025)

**参考资源**：
- [web-vitals](https://github.com/GoogleChrome/web-vitals)
- [web.dev - Optimize Web Vitals](https://web.dev/articles/optimize-web-vitals)

**口头回答版**：
> 我会用 web-vitals 库采集 TTFB、FCP、LCP、INP、CLS，这些都是 Core Web Vitals。上报时带指标名、值、评级、页面路径、UA、时间戳。SPA 还要自定义路由切换耗时。再用 PerformanceObserver 监听 Long Tasks，超过 50ms 的也上报。后端按页面、国家、设备分组，看 p75、p95，不要只看平均值。告警可以基于 SLO，比如 LCP poor 比例超过 5% 就告警。

---

<a id="FB-30-SC-P-020"></a>
### FB-30-SC-P-020：告警策略如何设计？如何解决告警风暴与降噪？

**题型**：场景设计题  
**难度**：🔴 深入  
**岗位层级**：专家  
**面试知识域**：30 可观测性  
**标签**：observability、leadership、performance、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一套前端可观测性告警策略，说明告警分级、触发条件、通知渠道，并重点阐述如何抑制告警风暴和降低噪音。

**参考答案**：

告警设计原则：

1. **基于 SLO / SLI，而非原始阈值**
   - 例：过去 1 小时，首页 LCP > 2.5s 的会话占比 > 5%。
   - 例：JS 错误率连续 5 分钟 > 1%。

2. **分级（Severity）**

   | 级别 | 触发条件 | 响应要求 | 通知渠道 |
   |------|----------|----------|----------|
   | P0 | 核心流程不可用 / 大量用户受影响 | 立即响应 | 电话 + 短信 + IM |
   | P1 | 核心指标显著劣化 | 30 分钟内 | IM + 邮件 |
   | P2 | 非核心问题或趋势告警 | 工作时间内 | 邮件 / 工单 |
   | P3 | 优化建议、容量预警 | 定期 Review | Dashboard |

3. **通知与升级**
   - 首轮通知 on-call 人员；未响应则升级给主管。
   - 使用 PagerDuty / Opsgenie / 内部值班系统。
   - 每条告警附带 Runbook 链接和 Dashboard 下钻链接。

告警降噪策略：

- **相关性聚合**：同一服务/页面/异常的告警合并为一条。
- **抑制（Inhibit）**：根因告警触发时，抑制下游衍生告警。
- **静默（Silence）**：发布窗口、计划维护期间静默预期内告警。
- **动态阈值 / 异常检测**：用基线或机器学习替代固定阈值，减少节假日、活动期误报。
- **SLO Burn Rate**：按错误预算燃尽速度告警，避免轻微抖动打扰。
- **告警质量度量**：统计 MTTD、MTTR、误报率、重复告警率，持续优化。

示例：

```yaml
alerts:
  - name: homepage_lcp_poor_high
    expr: |
      (
        sum(rate(rum_lcp_count{rating="poor"}[1h]))
        /
        sum(rate(rum_lcp_count[1h]))
      ) > 0.05
    severity: P1
    for: 5m
    annotations:
      runbook_url: "https://wiki/runbooks/homepage-lcp"
      dashboard_url: "https://grafana/d/homepage"
```

**评分维度**：
- 能基于 SLO/SLI 设计触发条件（30%）
- 能说明告警分级与通知升级（25%）
- 能提出至少 4 种降噪手段（30%）
- 能提到 Runbook、质量度量（15%）

**常见错误**：
- 所有指标都配告警，导致告警疲劳。
- 阈值固定，不考虑业务周期性波动。
- 只有告警没有 Runbook，处理人不知道看什么。

**延伸追问**：
- 发布期间如何设置自动静默？
- 如何衡量一条告警是否“好”？

**相关题目**：
- [FB-30-CO-A-015 SLI/SLO/SLA](#FB-30-CO-A-015)
- [FB-30-SD-R-026 设计前端 on-call 与事故响应机制](#FB-30-SD-R-026)

**参考资源**：
- [Google SRE - Alerting on SLOs](https://sre.google/workbook/alerting-on-slos/)
- [Prometheus Alertmanager](https://prometheus.io/docs/alerting/latest/alertmanager/)

**口头回答版**：
> 告警要基于 SLO 设计，比如 LCP poor 比例连续 5 分钟超过 5% 才报。分级 P0 到 P3，P0 打电话，P1 发 IM，P2 邮件。每条告警要附带 Runbook 和 Dashboard 链接。降噪方面，同一类告警要聚合，根因告警抑制下游告警，发布和维护期间静默，用动态阈值或 SLO burn rate 减少抖动误报。还要统计误报率和 MTTR，持续优化。

---

<a id="FB-30-CO-P-021"></a>
### FB-30-CO-P-021：可观测性数据成本通常有哪些？如何优化？

**题型**：概念题  
**难度**：🔴 深入  
**岗位层级**：专家  
**面试知识域**：30 可观测性  
**标签**：observability、tech-debt、performance、sdk、frontend-engineering  
**出现频率**：中频  
**预计回答时长**：5-8 分钟

**题目描述**：
请分析可观测性数据的主要成本构成，并给出针对性的优化方案。

**参考答案**：

成本构成：

| 成本项 | 说明 | 主要影响因素 |
|--------|------|--------------|
| 采集成本 | SDK 运行开销、带宽、CPU | 采样率、埋点数量 |
| 传输成本 | 网络流量、跨区域传输 | 压缩、批大小、协议 |
| 存储成本 | 磁盘/对象存储 | 数据量、保留周期、索引 |
| 计算成本 | 查询聚合、告警计算 | 基数、查询频率 |
| 接入成本 | 网关、Collector 资源 | QPS、解压、路由 |

优化方案：

1. **采样**
   - 链路：头部采样 + 尾部采样，异常 Trace 全采。
   - 日志：ERROR/FATAL 全采，INFO/DEBUG 低采样。
   - 指标：保持全量聚合，但不存储原始事件。

2. **聚合与降精度**
   - 原始指标保留 7 天，降精度为 1 小时或 1 天长期保留。
   - 高频 Counter 做预聚合。

3. **索引与标签优化**
   - 控制 Label 基数，避免用户 ID、订单 ID 作为标签。
   - 日志字段选择性索引，冷热分离。

4. **数据裁剪**
   - 前端 SDK 只上报必要字段，删除调试字段。
   - 网关侧清洗、去重、截断过长日志。

5. **压缩与批处理**
   - 客户端 gzip / zstd 压缩。
   - 批量上报减少请求数。

6. **存储分层**
   - 热数据 SSD/高频查询；温数据普通磁盘；冷数据归档到对象存储。

7. **成本分摊与预算**
   - 按团队/应用拆分账单，设定可观测性预算。
   - 关键业务多投入，边缘业务降级。

**评分维度**：
- 能识别采集、传输、存储、计算成本（40%）
- 能提出采样、聚合、索引优化方案（40%）
- 能提到存储分层与成本预算（20%）

**常见错误**：
- 为了省钱而过度采样，导致丢失关键异常。
- 把高基数 ID 作为指标 Label。
- 所有数据永久保留，不做归档。

**延伸追问**：
- 如何在不影响排障的前提下把日志成本降 50%？
- 前端 SDK 采样率动态调整需要考虑哪些因素？

**相关题目**：
- [FB-30-EN-A-012 设计前端日志采集 SDK](#FB-30-EN-A-012)
- [FB-30-CP-R-027 评估可观测性数据生命周期与成本](#FB-30-CP-R-027)

**参考资源**：
- [Honeycomb - Observability Data Retention](https://www.honeycomb.io/blog/observability-data-retention)

**口头回答版**：
> 可观测性数据成本主要在采集、传输、存储、计算四块。采集和传输看采样率和埋点数量；存储看数据量和保留周期；计算看标签基数和查询频率。优化方法包括：链路用头部加尾部采样，异常 Trace 全采；日志分级采样；指标控制 Label 基数，别拿用户 ID 当标签；原始数据降精度保存；客户端压缩和批量上报；存储热温冷分层；还要给可观测性设预算，按业务重要性分配。

---

<a id="FB-30-SC-P-022"></a>
### FB-30-SC-P-022：如何在微前端/跨端场景下统一可观测性？

**题型**：场景设计题  
**难度**：🔴 深入  
**岗位层级**：专家  
**面试知识域**：30 可观测性  
**标签**：observability、micro-frontend、sdk、frontend-engineering、performance-optimization  
**出现频率**：中频  
**预计回答时长**：8-15 分钟

**题目描述**：
在微前端（如 qiankun / Module Federation）或跨端（Web / 小程序 / RN）架构下，如何统一采集错误、性能、埋点和链路数据？

**参考答案**：

统一可观测性设计：

1. **共享 SDK 与上下文**
   - 在基座/宿主应用中初始化一次监控 SDK，子应用复用同一实例。
   - 通过全局命名空间或依赖注入传递 `logger`、`tracer`、`reporter`。
   - 统一 `app_id`、`micro_app_name`、`platform`、`version` 维度。

2. **统一 Trace Context**
   - 基座生成 Root Trace，子应用通过 `traceparent` 继续当前 Span。
   - 跨应用路由切换时保持 `trace_id` / `session_id`。

3. **错误归属**
   - 错误上报时携带 `app_name` 和 `micro_app_version`。
   - 对加载失败的微应用单独统计，便于区分基座问题与子应用问题。

4. **性能聚合**
   - 基座监听整体加载，子应用上报自身 mount / unmount / 渲染耗时。
   - 自定义微前端专用指标：`micro_app_load_duration`、`micro_app_switch_duration`。

5. **跨端适配**
   - Web：使用 `window`、Performance API、`fetch`。
   - 小程序：使用 `wx.onError`、`wx.getNetworkType`、自定义路由拦截。
   - React Native：使用 `ErrorUtils`、`Performance.now()`、Native 桥接。
   - 抽象平台层，统一接口。

6. **数据隔离与聚合**
   - 多租户/多应用在网关按 `app_id` 路由到不同索引。
   - Dashboard 既支持全局视图，也支持按应用下钻。

示例：微前端全局错误处理：

```js
import { init } from '@company/obs-sdk';

const sdk = init({ appId: 'portal', env: 'prod' });

// 子应用注册时注入 SDK
registerMicroApps([
  {
    name: 'order-app',
    entry: '//order.example.com',
    props: { $obs: sdk.child({ appName: 'order-app' }) },
  },
]);
```

**评分维度**：
- 能说明基座统一初始化与子应用复用（25%）
- 能说明跨应用 Trace Context 透传（25%）
- 能区分错误归属与微前端专用指标（25%）
- 能提到跨端抽象与数据隔离（25%）

**常见错误**：
- 每个子应用独立引入不同版本 SDK，数据格式不统一。
- 子应用切换后 Trace 断裂。
- 错误全部算到基座，无法定位具体微应用。

**延伸追问**：
- 微应用使用不同技术栈（Vue/React/纯 JS），SDK 如何兼容？
- 跨端场景下 WebView 与 Native 的链路如何串联？

**相关题目**：
- [FB-30-CO-A-013 OpenTelemetry 与前端链路追踪](#FB-30-CO-A-013)
- [FB-30-CO-P-018 分布式链路追踪核心概念](#FB-30-CO-P-018)

**参考资源**：
- [qiankun - 运行时沙箱](https://qiankun.umijs.org/zh/guide)
- [OpenTelemetry - Cross-service Tracing](https://opentelemetry.io/docs/concepts/signals/traces/)

**口头回答版**：
> 微前端和跨端统一可观测，关键是在基座只初始化一次 SDK，子应用复用同一个实例，带上 app_name 和版本维度。Trace 要在基座生成，子应用通过 traceparent 接力，路由切换时保持 trace_id。错误上报要区分是基座还是子应用的。跨端的话抽象平台层，Web 用 Performance API，小程序用 wx.onError，RN 用 ErrorUtils，底层接口统一。数据在网关按 app_id 路由，Dashboard 既能看全局也能下钻到具体应用。

---

<a id="FB-30-EN-P-023"></a>
### FB-30-EN-P-023：日志脱敏与合规（PII/敏感信息）在前端如何处理？

**题型**：工程化题  
**难度**：🔴 深入  
**岗位层级**：专家  
**面试知识域**：30 可观测性  
**标签**：observability、web-security、sdk、frontend-engineering、error-monitoring  
**出现频率**：中频  
**预计回答时长**：5-8 分钟

**题目描述**：
前端日志与埋点中可能包含手机号、身份证、Token 等敏感信息，请说明如何在采集、传输、存储阶段进行脱敏与合规处理。

**参考答案**：

敏感信息类型：

- 个人身份信息（PII）：手机号、身份证、邮箱、银行卡、地址。
- 认证信息：Token、Cookie、密码、API Key。
- 业务敏感：订单金额、用户行为轨迹。

处理原则：

- **最小必要**：只采集排障必需字段，避免完整用户输入。
- **默认脱敏**：除非显式放行，否则敏感字段脱敏。
- **端侧优先**：尽量在客户端输出前脱敏，减少服务端暴露面。
- **可审计**：保留脱敏规则版本与操作日志。

技术手段：

1. **字段白名单**
   明确定义允许输出的字段，其余字段默认不采集或哈希化。

2. **正则脱敏**

   ```js
   const MASK_RULES = [
     { key: /phone|mobile/i, pattern: /(\d{3})\d{4}(\d{4})/, replacer: '$1****$2' },
     { key: /idCard|id_card/i, pattern: /(\d{6})\d{8}(\d{4})/, replacer: '$1********$2' },
     { key: /token|password|cookie/i, pattern: /.*/, replacer: '***' },
   ];
   ```

3. **结构化日志预脱敏**

   ```js
   function sanitize(obj) {
     return deepMap(obj, (key, value) => {
       const rule = MASK_RULES.find(r => r.key.test(key));
       return rule ? value.toString().replace(rule.pattern, rule.replacer) : value;
     });
   }
   ```

4. **网关二次清洗**
   服务端再次扫描，发现 PII 模式则拦截或告警。

5. **合规能力**
   - 支持 GDPR “被遗忘权”：按用户 ID 删除相关日志。
   - 数据保留期限：PII 日志保留期更短或单独加密存储。
   - 用户同意管理：未同意追踪时不上报行为日志。

6. **安全传输**
   - 使用 HTTPS；上报接口鉴权；敏感字段额外加密。

**评分维度**：
- 能识别常见敏感信息类型（25%）
- 能提出端侧脱敏与正则规则（30%）
- 能说明网关二次清洗与保留策略（25%）
- 能提到 GDPR/CCPA/用户同意（20%）

**常见错误**：
- 只在服务端脱敏，客户端日志已泄露到网络。
- 用简单字符串替换导致误伤正常数据。
- 没有保留脱敏规则版本，排查时无法还原。

**延伸追问**：
- 如果日志里必须保留手机号用于客诉追踪，怎么办？
- 脱敏规则如何热更新而不影响线上 SDK？

**相关题目**：
- [FB-30-EN-A-012 设计前端日志采集 SDK](#FB-30-EN-A-012)
- [FB-30-SC-P-022 微前端/跨端统一可观测性](#FB-30-SC-P-022)

**参考资源**：
- [GDPR - Right to erasure](https://gdpr-info.eu/art-17-gdpr/)
- [OWASP - Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

**口头回答版**：
> 前端日志脱敏要最小采集、默认脱敏、端侧优先。常见敏感信息像手机号、身份证、Token、密码都要处理。方法有字段白名单、正则脱敏、结构化日志遍历脱敏。服务端网关还要二次清洗。合规上要考虑 GDPR 的被遗忘权、数据保留期限、用户同意。传输必须用 HTTPS，敏感字段还可以额外加密。不能只在服务端脱敏，因为请求过程已经泄露了。

---

<a id="FB-30-CP-P-024"></a>
### FB-30-CP-P-024：发生线上 P0 故障时，如何利用可观测性数据快速定位根因？

**题型**：综合开放题  
**难度**：🔴 深入  
**岗位层级**：专家 / 架构师  
**面试知识域**：30 可观测性  
**标签**：observability、leadership、error-monitoring、performance、sdk  
**出现频率**：高频  
**预计回答时长**：8-15 分钟

**题目描述**：
假设你是 on-call 工程师，凌晨收到 P0 告警“核心支付流程成功率骤降”，请描述你会如何利用可观测性数据进行排查和止损。

**参考答案**：

事故响应流程：

1. **确认与召集（5 分钟内）**
   - 查看告警详情、影响范围、开始时间。
   - 在值班群创建事故频道，通知相关团队。

2. **止损优先**
   - 若怀疑发布引入，立即回滚或关闭灰度开关。
   - 若怀疑第三方服务，切换降级开关或熔断。
   - 记录变更时间，便于后续评估。

3. **数据下钻**
   - **指标**：支付成功率按 `page`、`version`、`region`、`platform` 分组，定位哪部分用户受影响。
   - **错误监控**：查看 Sentry 中支付相关 Issue，按版本聚合，找新增异常。
   - **链路**：抽样失败支付请求，看失败发生在前端、网关还是后端服务。
   - **日志**：查看失败请求的参数、响应码、错误消息。
   - **发布/配置变更**：比对故障开始时间与最近发布、配置中心变更、A/B 实验。

4. **根因假设与验证**
   - 列出可能根因：新代码 Bug、依赖服务故障、配置错误、CDN 异常、证书过期、限流。
   - 用数据逐一排除：若后端返回 503，则非前端问题；若 JS 报错在支付按钮点击后，则定位前端逻辑。

5. **修复与验证**
   - 修复后观察成功率、错误率、用户反馈恢复。
   - 保持低级别监控，防止回弹。

6. **复盘与改进**
   - 召开 blameless postmortem。
   - 记录根因、修复动作、检测延迟、改进项。
   - 补充监控与告警，防止同类故障再次发生。

**评分维度**：
- 响应流程清晰、止损优先（30%）
- 能综合指标、错误、链路、日志定位（30%）
- 能关联发布/配置变更（20%）
- 能提到复盘与改进（20%）

**常见错误**：
- 先排查根因再止损，导致故障扩大。
- 只看自己团队的指标，忽略上下游。
- 修复后不复盘，重复踩坑。

**延伸追问**：
- 如果监控数据本身缺失，你如何排查？
- 如何判断是前端 Bug 还是后端服务导致的成功率下降？

**相关题目**：
- [FB-30-SC-P-020 告警策略与降噪](#FB-30-SC-P-020)
- [FB-30-SD-R-026 设计前端 on-call 与事故响应机制](#FB-30-SD-R-026)

**参考资源**：
- [Google SRE - Incident Management](https://sre.google/workbook/incident-response/)

**口头回答版**：
> 收到 P0 我先确认影响范围和开始时间，拉群召集人。然后优先止损：怀疑发布就回滚，怀疑第三方就开降级。接着下钻数据：成功率按版本和地区拆分，Sentry 看新增异常，链路看失败发生在哪里，日志看具体报错和参数，再对最近发布和配置变更时间。定位根因修复后观察指标恢复，最后开复盘会，写 postmortem，补充监控避免再犯。


---

## 架构题（54 道）{#architect}

<a id="FB-30-SD-R-025"></a>
### FB-30-SD-R-025：设计一个前端 RUM 指标体系与 Dashboard

**题型**：系统设计题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、performance、core-web-vitals、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：15-30 分钟

**题目描述**：
请为一款大型电商 SPA 设计一套 RUM 指标体系与 Dashboard，覆盖页面加载、交互、业务关键路径，并说明指标定义、维度、聚合方式与告警策略。

**参考答案**：

指标体系分层：

| 层级 | 指标 | 说明 |
|------|------|------|
| 体验层 | LCP、INP、CLS、FCP、TTFB | Core Web Vitals |
| 加载层 | HTML 解析、JS 执行、首屏 API、关键资源 | 瀑布细分 |
| 交互层 | 路由切换耗时、按钮响应、长任务 | SPA 自定义 |
| 业务层 | 加购成功率、支付成功率、下单漏斗 | 业务黄金指标 |
| 稳定性 | JS 错误率、API 失败率、资源失败率 | 可用性 |

指标定义示例：

```text
rum_lcp_seconds{page,env,country,device_type,connection}
  -> 直方图 / summary，计算 p50/p75/p95/p99

rum_js_error_rate{page,version}
  -> 1m / 5m / 1h 滚动窗口

rum_api_success_rate{api_name,page}
  -> 成功请求 / 总请求
```

维度设计：

- 页面：`page`、`route`
- 版本：`release`、`build_id`
- 环境：`env`、`country`、`region`
- 设备：`device_type`、`os`、`browser`、`viewport`
- 网络：`connection`（4G/WiFi/慢 3G）
- 用户：`user_type`（新/老）、`experiment_id`

Dashboard 布局：

1. **全局概览**：核心 Web Vitals 健康度、JS 错误率、API 成功率、业务成功率。
2. **页面矩阵**：各页面 LCP/INP/CLS 热力图。
3. **趋势图**：按时间展示 p75 分位、错误率、失败请求数。
4. **地理/设备分布**：地图展示各国家/地区性能。
5. **异常下钻**：错误 Top 10、慢 Trace 列表、代表性用户会话回放链接。
6. **发布对比**：当前版本 vs 上一版本核心指标。

告警策略：

- P0：核心业务成功率下降 > 5%，持续 3 分钟。
- P1：LCP p75 > 2.5s 持续 10 分钟；JS 错误率 > 1% 持续 5 分钟。
- P2：某地区/某版本指标劣化 > 20%。

**评分维度**：
- 指标体系分层合理、覆盖体验/加载/交互/业务/稳定性（30%）
- 维度设计全面且避免高基数（20%）
- Dashboard 布局清晰、支持下钻（25%）
- 告警策略基于分位数与业务影响（25%）

**常见错误**：
- 维度过多导致指标基数爆炸。
- 只看平均值，忽略分位数。
- Dashboard 信息过载，缺少关键视图。

**延伸追问**：
- 如何衡量 Dashboard 本身对排障效率的提升？
- 指标维度中出现高基数标签时如何处理？

**相关题目**：
- [FB-30-PE-P-019 基于 Web Vitals 做性能监控](#FB-30-PE-P-019)
- [FB-30-CO-A-015 SLI/SLO/SLA](#FB-30-CO-A-015)

**参考资源**：
- [Google - CrUX Dashboard](https://developer.chrome.com/docs/crux/dashboard)
- [Grafana - Frontend Observability](https://grafana.com/solutions/frontend-observability/)

**口头回答版**：
> 我会把 RUM 指标分成体验层、加载层、交互层、业务层、稳定性五层。体验层是 LCP、INP、CLS 这些 Core Web Vitals；加载层看 HTML、JS、API 各阶段；交互层看 SPA 路由切换和按钮响应；业务层看加购、支付成功率；稳定性看 JS 错误率和 API 失败率。Dashboard 先放全局概览，再按页面矩阵、趋势、地理设备分布、异常下钻来组织。维度包括页面、版本、环境、国家、设备、网络。告警基于 p75 分位数和业务影响，比如支付成功率降 5% 就 P0。

---

<a id="FB-30-SD-R-026"></a>
### FB-30-SD-R-026：如何从零构建前端 SRE 值班（on-call）与事故响应机制？

**题型**：系统设计题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、leadership、error-monitoring、sdk、performance  
**出现频率**：中频  
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一套适合前端团队的 SRE 值班与事故响应机制，包括值班轮换、告警升级、事故流程、工具链与复盘文化。

**参考答案**：

机制设计：

1. **值班轮换**
   - 按周/双周轮换，初级+高级搭配，避免单人长期值班。
   - 明确主 on-call（响应）与次 on-call（backup）。
   - 节假日安排专项值班表，提前通知。

2. **告警分级与响应时限**

   | 级别 | 响应时间 | 处理目标 | 升级路径 |
   |------|----------|----------|----------|
   | P0 | 5 分钟 | 30 分钟止损 | 15 分钟未响应升级主管 |
   | P1 | 15 分钟 | 2 小时恢复 | 30 分钟升级 |
   | P2 | 1 小时 | 当天处理 | 工单 |
   | P3 | 1 工作日 | 排期优化 | 周会跟踪 |

3. **工具链**
   - 监控告警：Prometheus + Alertmanager / Datadog / New Relic。
   - 事件管理：PagerDuty / Opsgenie。
   - 沟通：Slack/钉钉/飞书机器人 + 专用事故频道。
   - 文档：Runbook 仓库、Dashboard、Postmortem 模板。

4. **事故响应流程**
   - 检测 → 确认 → 召集 → 止损 → 定位 → 修复 → 验证 → 复盘。
   - 每个阶段指定负责人（Incident Commander）。
   - 保持沟通：定期更新事故状态页，减少信息噪音。

5. **Runbook 与 Playbook**
   - 针对每种高频告警编写操作手册：
     - 页面白屏排查清单。
     - JS 错误率突增排查清单。
     - API 失败排查清单。
   - 包含关键 Dashboard、日志查询语句、常用命令、回滚步骤。

6. **复盘文化**
   - Blameless Postmortem：关注流程与系统，不指责个人。
   - 记录：时间线、根因、影响、修复、检测延迟、改进项。
   - 跟踪：改进项进入迭代 backlog，设定 owner 与 deadline。

7. **度量指标**
   - MTTD（平均检测时间）、MTTR（平均恢复时间）、MTBF（平均故障间隔）。
   - 告警量、误报率、重复告警率。

**评分维度**：
- 值班轮换与升级机制合理（25%）
- 事故响应流程完整（25%）
- Runbook 与工具链设计落地（25%）
- 复盘文化与度量指标（25%）

**常见错误**：
- 只有告警没有值班，问题无人处理。
- 告警全部 P0，导致值班人员疲劳。
- 复盘变成追责会，团队隐瞒问题。

**延伸追问**：
- 如何说服业务团队投入时间做 Runbook？
- 前端 on-call 与后端 on-call 如何协作？

**相关题目**：
- [FB-30-SC-P-020 告警策略与降噪](#FB-30-SC-P-020)
- [FB-30-CP-P-024 P0 故障根因定位](#FB-30-CP-P-024)

**参考资源**：
- [Google SRE - Being On-Call](https://sre.google/workbook/being-on-call/)
- [PagerDuty - Incident Response](https://www.pagerduty.com/resources/learn/incident-response/)

**口头回答版**：
> 前端 SRE 值班我设计成按周轮换，主 on-call 加 backup。告警分 P0 到 P3，P0 五分钟响应、十五分钟升级主管。工具链用 Alertmanager 或 PagerDuty 发告警，IM 建事故频道，Dashboard 和 Runbook 提前准备好。事故响应流程是检测、确认、召集、止损、定位、修复、验证、复盘。每个高频故障都要有 Runbook，写清怎么看 Dashboard、怎么回滚、联系谁。复盘要 blameless，关注系统改进，记录 MTTD、MTTR，跟踪改进项。

---

<a id="FB-30-CP-R-027"></a>
### FB-30-CP-R-027：如何评估并控制可观测性数据的生命周期与成本？

**题型**：综合开放题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、tech-debt、sdk、performance、frontend-engineering  
**出现频率**：中频  
**预计回答时长**：15-30 分钟

**题目描述**：
作为架构师，请从数据生命周期、存储分层、成本控制、治理机制等角度，阐述如何管理前端可观测性数据，避免数据膨胀导致成本失控。

**参考答案**：

数据生命周期管理：

```text
产生 -> 采集 -> 传输 -> 处理 -> 存储 -> 查询 -> 归档/删除
```

每个阶段成本优化：

1. **产生与采集**
   - 只采集与业务目标相关的信号。
   - 使用分级采样：错误全采、行为采样、性能采样。
   - 避免在循环、高频事件（scroll/mousemove）中无节制埋点。

2. **传输**
   - 客户端压缩、批量上报。
   - 使用边缘节点接入，减少跨区域流量。

3. **处理**
   - 网关侧清洗、去重、脱敏、丢弃调试日志。
   - 预聚合高频指标，避免存储原始事件。

4. **存储分层**

   | 层级 | 保留期 | 存储介质 | 用途 |
   |------|--------|----------|------|
   | 热数据 | 1-7 天 | SSD / 内存 | 实时排障 |
   | 温数据 | 7-30 天 | 普通磁盘 | 趋势分析 |
   | 冷数据 | 30-90 天 | 对象存储 | 合规与审计 |
   | 归档 | 1-3 年 | 廉价归档 | 法律要求 |

5. **查询与计算**
   - 限制高基数查询；预计算常用 Dashboard。
   - 对历史数据降精度（1 分钟 → 5 分钟 → 1 小时 → 1 天）。

6. **治理机制**
   - 成本归因：按应用/团队拆分账单。
   - 预算制度：设定月度可观测性预算，超限触发审查。
   - 数据 SLA：定义每种信号的保留期、采样率、查询 SLA。
   - 定期审计：清理无用 Dashboard、过期告警、僵尸指标。

成本评估模型：

```text
月度成本 ≈ 采集事件数 × 平均事件体积 × 保留天数 × 单位存储价格
         + 查询扫描数据量 × 单位计算价格
         + 网络出口流量 × 单位流量价格
```

**评分维度**：
- 数据生命周期阶段完整（25%）
- 存储分层与降精度策略合理（25%）
- 成本模型与预算治理清晰（25%）
- 能平衡成本与可观测性（25%）

**常见错误**：
- 只关注存储，忽略采集和计算成本。
- 为了省钱过度采样，导致关键故障无法复现。
- 没有按团队拆分账单，成本责任不清。

**延伸追问**：
- 如何向业务方证明可观测性投入的 ROI？
- 如果预算砍掉一半，你会优先保留哪些数据？

**相关题目**：
- [FB-30-CO-P-021 可观测性数据成本](#FB-30-CO-P-021)
- [FB-30-SD-R-028 多租户可观测中台](#FB-30-SD-R-028)

**参考资源**：
- [FinOps - Cloud Cost Management](https://www.finops.org/)
- [OpenTelemetry - Sampling](https://opentelemetry.io/docs/concepts/sampling/)

**口头回答版**：
> 可观测性数据成本要从生命周期每一阶段控制。采集阶段只采相关信号，错误全采、行为和性能采样。传输用压缩和批量。处理时网关清洗去重脱敏，预聚合高频指标。存储分热温冷归档四层，热数据放 SSD 保七天，冷数据归档。查询限制高基数，历史数据降精度。治理上按团队拆分账单，设月度预算，定期审计僵尸指标和过期告警。成本模型要考虑事件数、体积、保留天数、查询量和网络流量。

---

<a id="FB-30-SD-R-028"></a>
### FB-30-SD-R-028：设计一个支持多租户、多环境的前端埋点与可观测中台

**题型**：系统设计题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、sdk、frontend-engineering、api-design、performance-optimization  
**出现频率**：中频  
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个面向公司多个前端应用、多个环境（开发/测试/生产）、多个租户的前端埋点与可观测中台，要求支持数据隔离、权限控制、成本分摊与灵活扩展。

**参考答案**：

总体架构：

```text
┌──────────────────────────────────────────────┐
│              前端应用 / SDK                   │
│   埋点、错误、性能、日志、链路统一上报        │
└──────────────┬───────────────────────────────┘
               │ HTTPS / Beacon / OTLP
┌──────────────▼───────────────────────────────┐
│              接入网关                         │
│  鉴权、限流、租户路由、数据脱敏、协议转换     │
└──────┬────────────┬────────────┬─────────────┘
       │            │            │
   指标存储      日志存储       链路存储
  (TSDB)      (ClickHouse)   (Tempo/Jaeger)
       │            │            │
   元数据与权限   查询引擎       可视化层
  (租户/应用/用户) (统一查询 DSL) (Grafana/自建)
```

关键设计：

1. **租户与应用模型**
   - 每个租户有独立 `tenant_id`，每个应用有 `app_id`、`env`。
   - 元数据服务管理租户 → 应用 → 环境 → 数据集的映射。

2. **数据隔离**
   - 物理隔离：核心租户独立集群。
   - 逻辑隔离：同一集群内按 `tenant_id` 分库/分表/索引前缀。
   - 网关层校验 JWT/AK/SK，确保租户只能访问自己的数据。

3. **权限控制**
   - RBAC：管理员、开发者、只读用户。
   - 数据权限：按应用、环境、敏感字段控制。
   - API 权限：限制查询时间范围、并发、导出。

4. **SDK 与插件化**
   - 核心 SDK 提供统一 API：`track`, `log`, `reportError`, `startSpan`。
   - 插件体系：Web 插件、小程序插件、RN 插件、私有化插件。
   - 配置中心：支持按租户/应用动态下发采样率、埋点开关、黑名单。

5. **成本分摊**
   - 在每条数据中注入 `tenant_id`、`app_id`、`env`。
   - 计费系统按数据量、查询量、存储量生成账单。
   - 超额租户触发限流或升配。

6. **扩展性**
   - Collector 水平扩展，Kafka/Pulsar 做缓冲。
   - 存储层支持按租户/时间分片。
   - 查询层统一 DSL，后端路由到不同存储。

7. **数据质量**
   - Schema 校验、去重、补全缺失字段。
   - 血缘追踪：埋点定义 → SDK → 存储 → Dashboard。

**评分维度**：
- 多租户隔离与权限设计合理（30%）
- SDK 与中台架构清晰（25%）
- 成本分摊与扩展性考虑（25%）
- 数据质量与 Schema 治理（20%）

**常见错误**：
- 所有租户共享同一索引，导致查询越权或性能互相影响。
- SDK 功能大而全，无法按需裁剪。
- 缺少数据血缘，埋点废弃后存储仍保留。

**延伸追问**：
- SaaS 多租户与私有化部署如何共用同一套中台？
- 如何处理租户间查询热点不均导致的资源争抢？

**相关题目**：
- [FB-30-EN-A-012 设计前端日志采集 SDK](#FB-30-EN-A-012)
- [FB-30-SC-P-022 微前端/跨端统一可观测性](#FB-30-SC-P-022)

**参考资源**：
- [OpenTelemetry - Collector](https://opentelemetry.io/docs/collector/)
- [ClickHouse - Multi-tenant Design](https://clickhouse.com/docs/en/cloud/bestpractices/multi-tenant-design)

**口头回答版**：
> 多租户可观测中台前端用统一 SDK 上报埋点、错误、性能、链路，接入网关做鉴权、限流、租户路由和脱敏。数据按租户和应用隔离，可以物理独立集群或逻辑分索引。权限用 RBAC，按应用和环境控制。SDK 做成插件化，支持 Web、小程序、RN，配置中心动态下发采样率和开关。成本按 tenant_id、app_id 分摊，超额的限流或升配。存储层按时间和租户分片，查询层统一 DSL，后面对接 TSDB、ClickHouse、Tempo。还要做 Schema 校验和数据血缘，防止垃圾数据长期留存。

---

<a id="FB-30-SC-R-029"></a>
### FB-30-SC-R-029：如何在大型前端工程中平衡监控覆盖度与性能开销？

**题型**：场景设计题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、performance、sdk、frontend-engineering、tech-debt  
**出现频率**：高频  
**预计回答时长**：8-15 分钟

**题目描述**：
在大型前端工程中，全面的监控可能带来 SDK 体积、运行时开销、网络请求增加等问题。请说明如何在监控覆盖度和性能开销之间取得平衡。

**参考答案**：

平衡策略：

1. **按需加载 SDK**
   - 核心 SDK 极简，功能模块懒加载：
     - 错误监控默认加载。
     - RUM、链路追踪按页面或用户比例动态加载。
   - 使用 tree-shaking，剔除未使用功能。

2. **关键路径优先**
   - 重点监控核心用户旅程：首页、登录、商品详情、加购、支付。
   - 非关键页面降低采样率或不采集链路。

3. **采样策略精细化**
   - 错误和异常全采或高采样。
   - 性能数据按会话采样，保持稳定用户一致性。
   - 交互埋点按事件重要性分级采样。

4. **运行时开销控制**
   - 避免在 scroll、mousemove 等高频事件中实时计算/上报。
   - 批量上报、requestIdleCallback、Web Worker 处理序列化。
   - 限制单次上报体积和并发数。

5. **性能预算（Performance Budget）**
   - 设定 SDK 体积预算：如核心包 < 5KB gzipped。
   - 设定运行时开销预算：监控任务 CPU 占用 < 3%、额外网络流量 < 1%。
   - 在 CI 中跑基准测试，超标阻断发布。

6. **效果度量与持续裁剪**
   - 定期 review 埋点使用率，下线无人问津的指标。
   - 使用 RUM 监控监控 SDK 自身的性能：初始化耗时、上报耗时、失败率。

示例预算：

```text
监控 SDK 体积预算：
- 核心包：5 KB gzipped
- 错误 + RUM：12 KB gzipped
- 全功能（含链路）：20 KB gzipped

运行时预算：
- 初始化耗时 < 50 ms
- 主线程长任务增加 < 1%
- 页面关闭前未发送数据丢失率 < 0.1%
```

**评分维度**：
- 能提出按需加载、采样、批量等具体手段（35%）
- 能设定性能预算与 CI 检查（25%）
- 能区分关键路径与非关键路径（20%）
- 能持续度量监控自身开销（20%）

**常见错误**：
- 全量全功能监控，导致首屏变差。
- 只看覆盖率，不看真实使用率。
- 没有性能预算，无法量化权衡。

**延伸追问**：
- 如果业务方坚持要全量采集，你如何说服？
- 监控 SDK 自身的性能问题如何被监控？

**相关题目**：
- [FB-30-SC-A-014 高频埋点不阻塞业务](#FB-30-SC-A-014)
- [FB-30-CP-R-027 可观测性数据生命周期与成本](#FB-30-CP-R-027)

**参考资源**：
- [web.dev - Performance Budgets](https://web.dev/articles/performance-budgets-101)

**口头回答版**：
> 大型工程里不能全量全开监控。我按关键路径优先，核心用户旅程重点监控，其他页面降低采样。SDK 核心包要极简，RUM、trace 这些功能可以懒加载或按用户比例加载。运行时高频事件不能实时上报，要批量、用 requestIdleCallback、放 Worker。还要设性能预算，比如核心 SDK 小于 5KB、初始化小于 50ms、CPU 占用小于 3%，CI 里跑基准测试。定期 review 哪些埋点没人用就下线，用 RUM 监控监控 SDK 自己。

---

<a id="FB-30-CP-R-030"></a>
### FB-30-CP-R-030：请给出从“指标异常”到“根因定位”的完整可观测性工作流

**题型**：综合开放题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、error-monitoring、performance、sdk、frontend-engineering  
**出现频率**：高频  
**预计回答时长**：15-30 分钟

**题目描述**：
请以一个具体的线上指标异常为例，描述从发现异常到定位根因的完整可观测性工作流，包括使用的数据、工具和决策点。

**参考答案**：

以“首页 LCP p75 从 1.8s 上升到 3.5s”为例：

**1. 发现异常**
- Dashboard 告警：LCP p75 > 2.5s 持续 10 分钟。
- 关联信息：告警开始时间 14:05，对应 release `v2.3.1` 灰度 30%。

**2. 确认影响面**
- 按维度切片：
  - 按 `country`：仅美国用户上升，其他地区正常。
  - 按 `device_type`：移动端明显，桌面端正常。
  - 按 `connection`：WiFi 也慢，排除弱网。
- 结论：v2.3.1 在美国移动端用户上影响首页 LCP。

**3. 查看相关指标**
- FCP 正常，TTFB 正常，资源加载耗时上升。
- JS 错误率未上升，API 成功率未下降。
- CDN 命中率在美国节点下降。

**4. 下钻到链路/资源**
- 抽样美国移动端慢请求，查看 Navigation Timing 和 Resource Timing。
- 发现 `hero-banner.jpg` 从美国东部节点加载耗时 2.8s，且未被压缩。
- Trace 显示图片加载阻塞 LCP。

**5. 查看日志与发布**
- 代码变更记录：v2.3.1 把首页 Banner 替换为 4K 原图，未走图片压缩服务。
- Sentry 无新增错误，确认非 JS 异常。

**6. 根因与修复**
- 根因：新 Banner 图片过大 + CDN 节点未命中，导致移动端 LCP 恶化。
- 修复：回滚到压缩图，启用 WebP/AVIF 自适应，CDN 预热。

**7. 验证与复盘**
- 观察 30 分钟后 LCP p75 回到 1.7s。
- Postmortem：图片资源缺少大小校验和监控，CI 增加图片体积门禁。

决策点总结：

| 决策点 | 判断依据 |
|--------|----------|
| 是否回滚 | 影响面大、修复时间长则先回滚 |
| 是否前端问题 | FCP/TTFB/API 指标排除后端 |
| 是否 CDN 问题 | Resource Timing + CDN 命中率 |
| 是否代码引入 | Release 时间与变更内容 |

**评分维度**：
- 工作流完整、有具体案例（30%）
- 能结合指标切片、链路、日志、发布（30%）
- 决策点清晰、有止损意识（20%）
- 能闭环验证与复盘（20%）

**常见错误**：
- 只看单一指标，不做维度切片。
- 没有关联发布变更，盲目优化。
- 修复后不复盘，重复犯错。

**延伸追问**：
- 如果异常只在单个用户出现，这套工作流如何调整？
- 如何自动化部分根因定位步骤？

**相关题目**：
- [FB-30-CP-P-024 P0 故障根因定位](#FB-30-CP-P-024)
- [FB-30-SD-R-025 设计 RUM 指标体系与 Dashboard](#FB-30-SD-R-025)

**参考资源**：
- [Google SRE - Monitoring](https://sre.google/sre-book/monitoring-distributed-systems/)

**口头回答版**：
> 比如首页 LCP p75 从 1.8 升到 3.5。先看告警时间和对应发布，发现 v2.3.1 灰度。然后按国家、设备、网络切片，发现只有美国移动端慢。再看 FCP、TTFB、资源加载，资源加载慢，CDN 命中率低。抽样链路看 Resource Timing，发现 hero banner 图片从美国节点加载慢，而且很大。查代码变更，发现新版本用了 4K 原图没压缩。根因确认后回滚或替换图片，半小时后指标恢复。复盘补图片体积门禁。关键是每一步都有决策依据：影响大就先回滚，排除后端再看资源，最后关联代码变更。

---

<a id="FB-30-SD-R-031"></a>
### FB-30-SD-R-031：设计一个前端灰度发布/回滚的可观测性方案

**题型**：系统设计题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、performance、sdk、frontend-engineering、leadership  
**出现频率**：中频  
**预计回答时长**：15-30 分钟

**题目描述**：
请为前端灰度发布设计一套可观测性方案，使团队能够在灰度过程中及时发现异常并自动或半自动回滚。

**参考答案**：

方案目标：

- 实时监控灰度用户的核心指标。
- 快速对比灰度组 vs 基准组。
- 异常时自动触发回滚或告警通知人工介入。

架构组成：

```text
发布平台
   │
   ├── 标记灰度用户（cookie / header / CDN 边缘规则）
   │
灰度组用户  <--->  新版本资源  <--->  RUM/错误/链路 SDK
   │
   └── 指标对比服务：灰度组 vs 基准组
            │
            ├── 自动回滚触发器（P0 异常）
            └── 人工确认告警（P1/P2 异常）
```

核心指标：

| 类别 | 指标 | 灰度目标 |
|------|------|----------|
| 稳定性 | JS 错误率、API 失败率、资源失败率 | 不高于基准组 120% |
| 性能 | LCP、INP、CLS、FCP | 不劣于基准组 10% |
| 业务 | 转化率、支付成功率、关键漏斗 | 无显著下降 |
| 可用性 | 白屏率、页面崩溃率 | 不高于基准组 |

实现步骤：

1. **灰度标记注入**
   - 在 HTML/JS 中通过 `window.__release__` 或响应头暴露 `release`、`bucket`。
   - SDK 上报时自动带上 `release` 和 `is_canary` 标签。

2. **实时对比看板**
   - 同一 Dashboard 展示灰度组与基准组的指标曲线。
   - 显示 diff 百分比与统计显著性（如 p-value）。

3. **自动告警规则**
   - P0：JS 错误率 / 白屏率 / 支付成功率异常，立即触发回滚。
   - P1：性能指标劣化超过阈值，通知负责人决策。

4. **回滚触发器**
   - 与发布平台集成：调用回滚 API 切换流量到稳定版本。
   - 半自动：先告警，人工一键回滚。
   - 自动：仅针对明确且影响大的 P0 指标。

5. **发布标记（Release Markers）**
   - 在指标时间轴上标注发布、回滚、配置变更事件，便于复盘。

6. **采样与人群均衡**
   - 灰度组与基准组用户属性尽量一致（地域、设备、网络）。
   - 关键业务用户先小流量灰度，再逐步扩大。

示例告警：

```yaml
- alert: CanaryJSErrorRateHigh
  expr: |
    (
      sum(rate(rum_js_errors{release="v2.3.1"}[5m]))
      /
      sum(rate(rum_page_views{release="v2.3.1"}[5m]))
    )
    >
    1.2 * (
      sum(rate(rum_js_errors{release="v2.3.0"}[5m]))
      /
      sum(rate(rum_page_views{release="v2.3.0"}[5m]))
    )
  severity: P0
  action: auto_rollback
```

**评分维度**：
- 灰度标记与指标对比设计合理（30%）
- 能覆盖稳定性、性能、业务三类指标（25%）
- 自动/半自动回滚机制清晰（25%）
- 能考虑人群均衡与发布标记（20%）

**常见错误**：
- 灰度组与基准组用户差异大，导致对比无意义。
- 只看错误率，忽略性能和业务指标。
- 自动回滚阈值过松或过严。

**延伸追问**：
- 灰度过程中如何区分是版本问题还是第三方服务波动？
- 自动回滚触发后，如何确保缓存和 CDN 也同步回滚？

**相关题目**：
- [FB-30-SD-R-025 设计 RUM 指标体系与 Dashboard](#FB-30-SD-R-025)
- [FB-30-CP-R-030 指标异常到根因工作流](#FB-30-CP-R-030)

**参考资源**：
- [Google SRE - Release Engineering](https://sre.google/workbook/release/)
- [Flagger - Canary Deployments](https://flagger.app/)

**口头回答版**：
> 灰度发布可观测性关键是对比灰度组和基准组。首先在资源或响应头里打 release 和 canary 标记，SDK 上报自动带上。Dashboard 同时展示两组指标，看 diff。指标分三类：稳定性看 JS 错误率、白屏率；性能看 LCP、INP、CLS；业务看转化率、支付成功率。P0 异常自动触发回滚，P1 通知人工。还要在时间轴上标记发布和回滚事件。灰度人群要和基准组尽量均衡，避免地域设备差异影响判断。

---

<a id="FB-30-SS-R-032"></a>
### FB-30-SS-R-032：作为前端架构师，你如何推动团队建立可观测性文化？

**题型**：软技能题  
**难度**：⚫ 架构  
**岗位层级**：架构师  
**面试知识域**：30 可观测性  
**标签**：observability、leadership、sdk、frontend-engineering、tech-debt  
**出现频率**：中频  
**预计回答时长**：8-15 分钟

**题目描述**：
可观测性不仅是工具和平台，更需要团队文化。请说明作为前端架构师，你会如何从流程、规范、激励等方面推动团队建立可观测性文化。

**参考答案**：

推动策略：

1. **建立标准与规范**
   - 制定《前端可观测性规范》：哪些场景必须埋点、错误如何分类、日志级别怎么用。
   - 提供统一的 SDK 与脚手架模板，降低接入成本。
   - Code Review Checklist 中加入可观测性项：是否有错误边界、关键路径是否有指标、是否泄露敏感信息。

2. **融入开发流程**
   - 设计阶段：识别关键用户旅程，定义 SLI/SLO。
   - 开发阶段：按规范接入监控、埋点、链路。
   - 发布阶段：灰度必须有 Dashboard 对比，发布失败自动回滚。
   - 复盘阶段：每个 P1+ 事故必须有 Postmortem，并补充监控缺口。

3. **平台化与自助化**
   - 搭建一站式可观测平台，让业务团队能自助查看指标、Trace、日志。
   - 提供预置 Dashboard 模板，减少重复搭建。
   - 建立指标市场 / 埋点字典，方便查询已有指标含义。

4. **培训与赋能**
   - 定期分享真实排障案例，展示可观测性的价值。
   - 组织 on-call 轮值，让工程师直面问题。
   - 编写 Runbook，沉淀排查经验。

5. **激励与度量**
   - 将监控覆盖率、错误修复时效纳入团队 OKR 或绩效。
   - 设立“最佳排障案例奖”，鼓励主动优化可观测性。
   - 度量指标：关键路径监控覆盖率、MTTR、误报率、Postmortem 完成率。

6. **以身作则**
   - 架构师亲自参与 on-call、写 Runbook、做 Postmortem。
   - 在事故复盘时强调系统改进而非个人追责。

**评分维度**：
- 能从规范、流程、平台、培训多维度推动（40%）
- 能提出可量化的激励与度量（25%）
- 能强调 blameless 文化与以身作则（20%）
- 能结合前端特点（如关键路径、灰度发布）（15%）

**常见错误**：
- 只推工具，不推流程和文化。
- 监控规范太复杂，团队抵触。
- 把可观测性当成运维团队的事，前端不参与。

**延伸追问**：
- 如果业务团队以“赶工期”为由拒绝接入监控，你怎么应对？
- 如何向管理层证明可观测性投入的价值？

**相关题目**：
- [FB-30-SD-R-026 设计前端 on-call 与事故响应机制](#FB-30-SD-R-026)
- [FB-30-CP-P-024 P0 故障根因定位](#FB-30-CP-P-024)

**参考资源**：
- [Google SRE - Organizational Culture](https://sre.google/workbook/overloaded/)
- [Accelerate - DevOps Culture](https://itrevolution.com/accelerate-book/)

**口头回答版**：
> 推动可观测性文化不能光靠工具。首先定规范和 SDK，Code Review 里加可观测性检查项。然后把它嵌入全流程：设计时定 SLI/SLO，开发时接入监控，发布时看灰度 Dashboard，复盘时补监控缺口。平台要自助化，提供模板和埋点字典。还要培训、分享真实案例、轮值 on-call。激励上可以把监控覆盖率和 MTTR 进 OKR，设最佳排障案例奖。最重要的是以身作则，架构师自己参与值班和复盘，强调 blameless，让团队觉得可观测性是大家的事。
<a id="FB-30-CP-B-001"></a>
### FB-30-CP-B-001：什么是可观测性？它和监控有什么区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是可观测性？它和监控有什么区别。

**参考答案**：

**核心要点**：监控是基于预设指标回答"已知问题是否发生"，可观测性是通过系统的外部输出推断内部状态、回答"为什么会这样"的能力；监控是可观测性的一个消费场景，二者不是并列替代关系。

**详细解释**：

| 维度 | 监控（Monitoring） | 可观测性（Observability） |
|------|-------------------|--------------------------|
| 回答的问题 | known-unknowns：预先想到的问题（错误率 > 1% 吗？） | unknown-unknowns：事先没想到的问题（为什么只有 iOS 14 用户在弱网下支付失败？） |
| 数据形态 | 预聚合的指标 + 阈值告警 | 高维度、高基数的原始事件（日志/指标/链路），支持任意切片下钻 |
| 建设方式 | 先定义看板和告警规则 | 先保证数据足够丰富且带上下文，查询是事后任意的 |
| 典型动作 | 盯着 Dashboard 等告警 | 沿着 trace_id → 日志 → 用户会话逐层定位 |

前端场景举例：监控能告诉你"首页 JS 错误率从 0.3% 涨到 2%"，但回答"为什么涨"需要可观测性——把错误按 release、浏览器、运营商切片，再沿 trace_id 找到具体失败请求和当时的上下文参数。

三大支柱（Logs / Metrics / Traces）是实现可观测性的数据基础，但只有数据没有关联和查询能力仍不算可观测。落地要点：

- 统一 `trace_id`、`session_id`、`release` 等关联维度，让三类数据能互相跳转。
- 保留高基数原始事件（如按 user_id、页面路径下钻），不要在采集端就过度聚合。
- 告警（监控）应建立在 SLO 之上，排障路径（可观测性）要能从事故一路下钻到代码行。


**评分维度**：
- 概念准确（30%）
- 能区分监控和可观测性（30%）
- 能说出三大支柱（20%）
- 表达清晰（20%）

---

**常见错误**：

- 把"接了 Sentry + Grafana 一堆工具"当成有可观测性，工具堆叠但数据无关联维度，遇到新问题仍然无法下钻。
- 把监控和可观测性说成对立或替代关系（"我们用可观测性取代监控"），实际上告警、看板依然需要，只是底层依赖可观测数据。
- 只强调三大支柱名词，说不出"高基数、高维度、任意切片"这个可观测性区别于传统监控的本质特征。


**口头回答版**：
> 可观测性（Observability）是通过系统的外部输出（日志、指标、追踪）理解系统内部状态的能力。 它帮助我们回答“为什么会这样”的未知问题。 监控（Monitoring）是预定义指标和告警，告诉你“已知的问题是否发生”。 区别： - 监控是“我问你答”，问题是预设的，如“接口错误率是否超过 1%”。

---

<a id="FB-30-PE-B-006"></a>
### FB-30-PE-B-006：Core Web Vitals 包含哪些指标？如何优化？

**题型**：性能优化题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
Core Web Vitals 包含哪些指标？如何优化。

**参考答案**：

**核心要点**：现行 Core Web Vitals 是 LCP（加载）、INP（交互）、CLS（视觉稳定性）三项，Google 按真实用户数据的 p75 分位判定"良好"。

| 指标 | 含义 | 良好阈值（p75） | 衡量什么 |
|------|------|----------------|----------|
| LCP（Largest Contentful Paint） | 视口内最大内容元素完成渲染的时间 | ≤ 2.5s | 加载速度 |
| INP（Interaction to Next Paint） | 交互到下一帧绘制的延迟，取页面生命周期内接近最差的值 | ≤ 200ms | 交互响应性 |
| CLS（Cumulative Layout Shift） | 生命周期内非预期布局偏移的累计分数 | ≤ 0.1 | 视觉稳定性 |

注意：FID 已于 2024 年 3 月被 INP 正式取代，不再是 Core Web Vital；TTFB、FCP 是重要的辅助诊断指标但不属于三项核心。

**优化手段（按指标对应）**：

- LCP：LCP 图片加 `fetchpriority="high"` 且不要懒加载；CDN + 图片压缩/WebP/AVIF；缩短 TTFB（SSR/边缘渲染）；消除阻塞渲染的同步 JS/CSS。
- INP：拆分长任务（`scheduler.yield()`、`setTimeout` 切片）、事件处理器减重、第三方脚本延后、避免强制同步布局。
- CLS：图片/视频/广告位显式写宽高或 `aspect-ratio`；字体用 `font-display: swap` 并预加载；不在已有内容上方动态插入元素。

**采集示例**：

```js
import { onLCP, onINP, onCLS } from 'web-vitals';

onLCP(({ value, attribution }) => {
  report({ name: 'LCP', value, element: attribution?.element, url: attribution?.url });
}, { reportAllChanges: true });
onINP(({ value }) => report({ name: 'INP', value }));
onCLS(({ value }) => report({ name: 'CLS', value }));
```

最佳实践：优化结论要以 RUM 的 p75 为准，Lighthouse 实验室分数只能做回归参考；优化后用灰度对比验证，并设性能预算防止回退。


**评分维度**：
- 指标解释准确（30%）
- 优化方案具体（35%）
- 有代码示例（15%）
- 有实际优化经验（20%）

---

**常见错误**：

- 还在把 FID 列为现行 Core Web Vitals 之一，不知道它已被 INP 取代。
- 阈值记错（如 LCP ≤ 4s、CLS ≤ 0.25），那是"较差"与"待改进"的分界，不是良好线。
- 优化手段与指标张冠李戴：用代码分割去"优化 CLS"、给 LCP 主图加 `loading="lazy"` 反而拖慢 LCP。
- 拿 Lighthouse 单次跑分当线上用户体验结论，忽略真实用户 p75 分位。


**口头回答版**：
> Core Web Vitals 是 Google 提出的核心性能指标，直接影响搜索排名和用户体验： - LCP（Largest Contentful Paint）：最大内容渲染时间，目标 ≤ 2.5s。 - INP（Interaction to Next Paint）：交互响应时间，目标 ≤ 200ms。 - CLS（Cumulative Layout Shift）：累积布局偏移，目标 ≤ 0.1。 优化方向： - LCP：优化图片/视频加载、使用 CDN、预加载关键资源、SSR/SSG、服务端响应优化。

---

<a id="FB-30-CO-B-009"></a>
### FB-30-CO-B-009：前端错误监控应该怎么做？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
前端错误监控应该怎么做。

**参考答案**：

**核心要点**：错误监控要覆盖"全类型采集 → 丰富上下文 → 还原定位 → 聚合告警"四个环节，且资源错误、Promise 异常、跨域脚本这三类最容易漏。

**采集层**：

```js
// 运行时错误 + 资源加载错误（必须捕获阶段）
window.addEventListener('error', (e) => {
  if (e.target !== window) {
    report({ type: 'resource', src: e.target.src || e.target.href, tag: e.target.tagName });
  } else {
    report({ type: 'js', message: e.message, stack: e.error?.stack, file: e.filename, line: e.lineno });
  }
}, true);

// Promise 未捕获异常
window.addEventListener('unhandledrejection', (e) => {
  report({ type: 'promise', message: e.reason?.message, stack: e.reason?.stack });
});
```

- 跨域脚本错误只看到 `Script error.`：需给 script 加 `crossorigin="anonymous"` 且 CDN 响应头带 `Access-Control-Allow-Origin`。
- React 用 Error Boundary 的 `componentDidCatch`，Vue 用 `app.config.errorHandler`，捕获组件树内渲染错误；事件回调、异步代码仍需全局兜底。
- 接口错误：统一封装 fetch/XHR 拦截，记录 url、status、耗时、trace_id。

**上下文与还原**：每条错误携带 `release`、`env`、页面 URL、UA、用户 ID、breadcrumbs（最近 N 次点击/路由/请求）；构建时把 Source Map 与 release 绑定上传，服务端把压缩堆栈还原成源码行列号。

**聚合与告警**：按指纹（错误类型 + 堆栈前若干帧）聚合分组，统计影响用户数与版本分布；告警基于错误率和影响面分级，而不是每条错误都推送。同时做去重和限流，防止报错风暴打爆上报通道。


**评分维度**：
- 采集全面（30%）
- 上下文完整（20%）
- 展示和告警设计合理（20%）
- 有代码示例（10%）
- 有实战经验（20%）

---

**常见错误**：

- `addEventListener('error')` 不传第三个参数 `true`，资源加载错误（img/script 404）在冒泡阶段根本到不了 window，导致白屏类故障漏报。
- 上报时 `JSON.stringify(error)`，Error 对象的 message/stack 是不可枚举属性，序列化后是 `{}`。
- 跨域脚本没配 `crossorigin`，线上错误清一色 `Script error. 0:0`，无法聚合定位。
- 事件回调和 setTimeout 里的异常以为 Error Boundary 能兜住，实际 React 错误边界只覆盖渲染和生命周期。


**口头回答版**：
> 前端错误监控需要覆盖采集、上报、展示、告警四个环节。 1. 采集：    - 监听 window.onerror 捕获 JS 运行时错误。 - 监听 window.onunhandledrejection 捕获 Promise 未处理拒绝。 - 框架错误边界捕获组件错误（React Error Boundary、Vue errorHandler）。

---

<a id="FB-30-CO-B-010"></a>
### FB-30-CO-B-010：什么是 SLO、SLA、Error Budget？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是 SLO、SLA、Error Budget。

**参考答案**：

**核心要点**：SLI 是度量、SLO 是内部目标、SLA 是对外承诺，Error Budget 是 SLO 反推出的"允许失败的额度"，用于平衡稳定性与迭代速度。

| 概念 | 定义 | 前端示例 |
|------|------|----------|
| SLI（Indicator） | 可客观测量的服务质量指标 | 首页 LCP ≤ 2.5s 的会话占比；每千次 PV 的 JS 错误次数 |
| SLO（Objective） | SLI 要达成的内部目标，含时间窗口 | 过去 28 天首页 LCP 达标率 ≥ 90%；JS 错误率 < 1% |
| SLA（Agreement） | 对用户的合同承诺，达不到有赔偿，通常比 SLO 宽松 | 承诺核心流程可用性 99.9%，否则按合同赔付 |
| Error Budget | 100% − SLO 得到的可失败额度 | 可用性 SLO 99.9% → 每月约 43.8 分钟的"故障额度" |

**Error Budget 的用法**——它不是"允许摆烂"的借口，而是发布节奏的阀门：

- 预算充足时：可以正常灰度、做实验、上新功能。
- 预算燃尽（burn down）或燃尽速率（burn rate）过快时：冻结非必要发布，团队优先做稳定性修复，直到预算恢复。
- 告警可以基于 burn rate 而不是裸阈值：例如"按当前速率 2 小时内会烧完月度预算"才电话告警，避免小抖动打扰。

**制定 SLO 的原则**：从用户视角选 SLI（用户能感知的，而不是服务器 CPU）；基于历史数据设目标并留出余量；不要追求 100%——边际成本极高且抑制发布；区分核心路径（支付）和非核心路径（帮助页）设不同 SLO。


**评分维度**：
- 概念准确（35%）
- 能区分四者关系（30%）
- 能举例说明（20%）
- 理解 Error Budget 意义（15%）

---

**常见错误**：

- 把 SLO 定成 100%：错误预算为零，任何一次发布都有负罪感，团队要么停摆要么无视 SLO。
- SLA 比 SLO 还严格：正确关系是 SLA ≤ SLO（SLA 更宽松），否则内部还没预警就已经违约了。
- SLI 选了用户无感的指标（如构建成功率、服务器负载），SLO 全绿但用户在骂。
- 把错误预算理解成"还剩多少故障可以出"，不知道它真正的作用是驱动"何时冻结发布、何时可以大胆迭代"的决策。


**口头回答版**：
> - SLI（Service Level Indicator）：服务等级指标，是可量化的指标，如页面加载成功率、接口 P99 延迟。 - SLO（Service Level Objective）：服务等级目标，是基于 SLI 设定的内部目标，如加载成功率 ≥ 99.9%。 - SLA（Service Level Agreement）：服务等级协议，是对用户的正式承诺，通常包含赔偿条款，一般比 SLO 更宽松。 - Error Budget：错误预算，是 SLO 允许失败的额度。

---

<a id="FB-30-SD-A-001"></a>
### FB-30-SD-A-001：设计一个前端监控体系。

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
设计一个前端监控体系。。

**参考答案**：

**核心要点**：监控体系按"采集 → 传输 → 处理存储 → 展示告警"四层设计，覆盖错误、性能、业务、日志四类信号，并以统一维度打通。

**1. 采集层（前端 SDK）**

| 信号 | 内容 | 手段 |
|------|------|------|
| 错误 | JS 运行时、资源加载、Promise、框架渲染、接口错误 | `error`（捕获阶段）/`unhandledrejection`/Error Boundary/fetch 拦截 |
| 性能 | LCP/INP/CLS/FCP/TTFB、Long Tasks、资源瀑布、SPA 路由耗时 | web-vitals + PerformanceObserver |
| 业务 | PV/UV、点击曝光、转化漏斗 | 埋点 SDK（代码埋点为主） |
| 日志 | 结构化分级日志，带 trace_id | 统一 logger，替代散落 console |
| 白屏 | 根节点为空、关键采样点无内容 | DOM 采样 + LCP 缺失判定 |

**2. 传输层**：内存队列批量聚合，优先 `sendBeacon`（页面关闭不丢），失败降级 `fetch keepalive`；按用户 hash 采样（错误全采、性能/行为采样）；`visibilitychange` 时 flush。

**3. 处理与存储层**：接入网关做鉴权、限流、脱敏、Source Map 还原；错误/日志进 ClickHouse 或 ES，指标进时序库，链路进 Jaeger/Tempo；统一 `trace_id`、`session_id`、`release`、`page` 维度让数据可互跳。

**4. 展示与告警**：Dashboard 按"全局健康度 → 页面矩阵 → 单点下钻"组织；告警基于 SLO 分级（P0 电话、P1 IM、P2 工单），附 Runbook 链接。

**设计原则**：

- 低侵入：SDK 异步加载、设体积与运行时预算（如核心包 < 5KB、init < 50ms）。
- 成本可控：采样 + 数据保留分级（热 7 天/温 30 天/冷归档）。
- 合规：PII 字段白名单 + 正则脱敏，支持用户拒绝追踪。
- 闭环：监控指标必须能驱动行动（告警 → Runbook → 复盘 → 补监控），否则就是数据垃圾场。


**评分维度**：
- 体系完整（30%）
- 工具选型合理（20%）
- 考虑数据隐私（15%）
- 考虑采样和侵入性（15%）
- 有实际搭建经验（20%）

---

**常见错误**：

- 罗列工具名词（Sentry、Grafana、ELK……）代替体系设计，没有分层，也说不清数据怎么从浏览器流到看板。
- 只监控"有报错的故障"，漏掉白屏、接口返回 200 但数据为空这类无异常静默故障。
- 全量采集不谈采样和保留策略，日活一涨存储成本先失控。
- 四类信号各自独立建设，没有统一 trace_id/release 维度，排障时错误、性能、日志对不上同一次请求。


**口头回答版**：
> 前端监控体系应包含以下模块： 1. 错误监控：JS 错误、资源错误、接口错误、框架异常、白屏检测。 2. 性能监控：Core Web Vitals、自定义性能指标、资源加载时间、接口耗时。 3. 业务埋点：用户行为、转化漏斗、功能使用、AB 实验数据。 4. 日志：结构化日志，支持检索和分析。

---

<a id="FB-30-SD-A-002"></a>
### FB-30-SD-A-002：如何设计一个高可用的前端发布流程？

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
如何设计一个高可用的前端发布流程。

**参考答案**：

**核心要点**：高可用发布的关键是"静态资源与 HTML 分离发布 + 灰度放量 + 监控对比 + 秒级回滚"，回滚能力必须在发布前就验证过。

**发布流水线**：

1. CI 门禁：Lint、类型检查、单测/E2E、bundle 体积预算检查。
2. 产物发布：JS/CSS 带 contenthash 上传 CDN（`Cache-Control: max-age=31536000, immutable`），HTML 单独发布且 `no-cache`——这是回滚能秒级生效的前提：回滚只需把 HTML 指回旧版本，浏览器下次请求就拿到旧资源引用。
3. 灰度放量：按用户 ID 稳定哈希分桶，1% → 10% → 50% → 全量，每档设置观察期。

```js
// 稳定的灰度分桶：同一用户始终落在同一组
function grayBucket(userId, seed) {
  let h = 0;
  const s = `${seed}:${userId}`;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 100;
}
```

4. 灰度监控：SDK 上报携带 `release` 与灰度桶标记，Dashboard 同屏对比灰度组 vs 基准组的错误率、Web Vitals、业务转化率；超阈值自动或一键回滚。
5. 兜底预案：核心页面准备静态降级页；发布避开业务高峰；发布前自动巡检核心链路（Synthetic 拨测）。

**常见配套机制**：feature flag 与发布解耦（代码可以全量、功能按需开）；发布事件打点叠加在指标时间轴上，便于归因；每次回滚后复盘并补监控缺口。


**评分维度**：
- 流程完整（30%）
- 灰度和回滚机制合理（25%）
- 监控和兜底考虑周全（20%）
- 有代码示例（10%）
- 有实际发布经验（15%）

---

**常见错误**：

- HTML 和静态资源用同一套长缓存策略，回滚了 HTML 但用户浏览器里 HTML 被缓存，回滚不生效。
- 灰度分桶用 `Math.random()` 现算，用户每次刷新换组，灰度指标对比失去意义。
- 灰度只盯 JS 错误率，不看性能劣化和业务转化——新版把支付按钮改慢 300ms 不会有任何报错。
- 回滚路径从未演练过，真出事时发现回滚要重新构建发版，MTTR 从分钟级变小时级。


**口头回答版**：
> 高可用发布流程需要在每个环节设置质量门禁和回滚能力。 发布流程： 1. 代码审查 + 自动化测试通过。 2. 构建产物 + 静态资源上传到 CDN。 3. 灰度发布（按用户/地域/设备逐步放量）。

---

<a id="FB-30-SC-A-015"></a>
### FB-30-SC-A-015：遇到线上故障，你的处理流程是什么？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
遇到线上故障，你的处理流程是什么。

**参考答案**：

**核心要点**：遵循"先止损、后定位"的铁律，故障期间时间花在恢复服务上，根因分析可以等服务稳了再做。

**标准流程**：

1. **发现与确认**：告警或舆情进来后，先花 2-3 分钟确认影响面——成功率指标按页面/版本/地区/设备切片，判断是全量故障还是局部故障，并据此定级（P0/P1/P2）。
2. **止损（最高优先级）**：怀疑发布引入就立刻回滚或关灰度；怀疑第三方依赖就切降级开关；接口异常就切备用域名或熔断。止损动作要可逆、要快，不追求完美。
3. **保留现场**：止损的同时保存证据——错误堆栈、失败请求的 trace_id、当时的配置快照，避免回滚后现场消失导致根因永远成谜。
4. **定位根因**：用保留的样本下钻（指标 → 链路 → 日志 → 代码变更），明确区分"触发因素"和"根因"。
5. **修复与验证**：修复先在预发验证；上线后盯核心指标至少 30 分钟确认恢复，防止回弹或修复引入新问题。
6. **复盘**：blameless postmortem，记录时间线、根因、检测延迟（MTTD）、恢复时长（MTTR）、改进项并指定 owner 和 deadline。

**沟通纪律**：故障期间指定一名 Incident Commander，定时同步进展（每 15-30 分钟），让其他人专注处理；不要多人同时在生产上做互不知情的操作。


**评分维度**：
- 流程清晰（30%）
- 先止损后定位意识（25%）
- 沟通和复盘意识（20%）
- 有实际处理经验（25%）

---

**常见错误**：

- 一收到告警就扎进日志里找根因，两小时后发现只要回滚就能 5 分钟恢复——止损和定位的顺序搞反了。
- 直接在线上改代码 debug 或反复刷新试探，扩大爆炸半径。
- 回滚后不看指标确认就宣布"已恢复"，实际缓存未刷新、用户端还在故障中。
- 多人同时操作（一个人回滚、另一个人清缓存），现场互相干扰，事后无法还原时间线。


**口头回答版**：
> 线上故障处理应遵循“先止损，后定位”的原则： 1. 发现：通过监控告警或用户反馈发现异常。 2. 确认：快速确认影响范围、严重程度和受影响用户。 3. 止损：优先恢复服务，如回滚、降级、扩容、关闭功能开关。 4. 定位：通过日志、追踪、指标找到根因。

---

<a id="FB-30-CO-A-016"></a>
### FB-30-CO-A-016：什么是混沌工程？前端可以做吗？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是混沌工程？前端可以做吗。

**参考答案**：

**核心要点**：混沌工程是"主动注入受控故障来验证系统韧性"的工程方法，前端不仅可以做，而且因为运行环境（网络、设备、浏览器）不可控，反而更需要。

**方法论的四个要点**（比"乱搞破坏"重要）：

1. **稳态假设**：先定义"系统正常"的可观测指标，如支付成功率 ≥ 99%、LCP p75 ≤ 2.5s——没有稳态指标，注入故障后无法判断系统是否"扛住了"。
2. **最小爆炸半径**：先在预发/灰度环境、小流量、短时长注入，逐步扩大。
3. **生产环境实验**：预发环境再像也不是生产，最终要在生产做受控实验。
4. **持续自动化**：把实验沉淀为流水线中的例行演练，而不是一次性表演。

**前端可注入的故障场景**：

| 故障类型 | 模拟方式 | 验证什么 |
|----------|----------|----------|
| 弱网/断网 | DevTools Network Throttling、Service Worker 拦截 | 骨架屏、超时提示、离线兜底 |
| 接口 500/超时/脏数据 | whistle/Charles 代理、Mock 层 | 重试、熔断、降级文案 |
| CDN 静态资源失败 | 拦截特定域名请求 | 资源重试、备用域名切换 |
| 低端设备 | CPU 4x 降速、内存限制 | 降级渲染、懒加载策略 |
| 存储不可用 | localStorage 满/禁用、Safari 隐私模式 | try-catch 兜底、内存降级 |
| 第三方脚本挂掉 | 阻塞统计/客服 SDK 域名 | 异步加载隔离，不阻塞主流程 |

**落地建议**：把每次线上真实事故的故障模式转化为混沌实验用例，形成"事故 → 实验 → 防御"的闭环。


**评分维度**：
- 理解混沌工程概念（25%）
- 能提出前端场景（30%）
- 理解目的和价值（20%）
- 有实施安全意识（10%）
- 有实践经验（15%）

---

**常见错误**：

- 认为混沌工程只是后端/基础设施的事，前端"没有系统可以注入故障"——忽略了网络、存储、第三方依赖都是前端的故障域。
- 没有稳态指标就开始注入故障，实验做完只能说"好像没挂"，无法量化结论。
- 直接在生产全量注入故障且无一键终止手段，演练变成真事故。
- 只做一次性演练，不把故障场景固化成可重复执行的实验用例。


**口头回答版**：
> 混沌工程是通过主动注入故障来验证系统韧性的方法。 传统上更多用于后端，但前端同样可以应用。 前端混沌工程实践： - 模拟网络断开或慢网（Chrome DevTools Network Throttling）。 - 模拟接口 500/超时。

---

<a id="FB-30-SD-P-018"></a>
### FB-30-SD-P-018：如何设计前端全链路追踪方案？

**题型**：系统设计题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何设计前端全链路追踪方案。

**参考答案**：

**核心要点**：前端全链路追踪的关键是"前端生成 Root Span + W3C traceparent 透传 + 统一采样决策"，让浏览器的一次用户操作和后端一串服务调用拼成一棵完整的 Trace 树。

**方案设计**：

1. **Trace 起点**：页面加载（documentLoad）或关键用户操作（点击下单）时生成 Root Span，按 W3C 标准生成 trace_id（32 位十六进制）与 span_id：

```js
function genId(len) {
  const bytes = new Uint8Array(len / 2);
  crypto.getRandomValues(bytes);
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const traceId = genId(32), spanId = genId(16);
```

2. **上下文透传**：拦截 fetch/XHR，向同源及白名单跨域接口注入请求头：

```js
headers: { traceparent: `00-${traceId}-${spanId}-01` }
```

后端中间件解析 traceparent 并以其中的 span_id 作为父 Span 继续接力。跨域接口必须在 CORS 配置中放行 `traceparent` 头，否则预检失败。

3. **Span 埋点**：自动采集 documentLoad、资源加载、fetch/XHR、路由切换、长任务；手动埋点覆盖关键业务步骤（加购 → 结算 → 支付）。SPA 路由切换要结束旧 Span、开启新 Span。

4. **异步上下文**：`setTimeout`/Promise 回调中保持当前 Span 上下文（OTel 用 Zone.js context manager，自研方案需在回调注册时捕获快照）。

5. **关联与采样**：错误事件、RUM 指标、日志全部注入同一 trace_id；采用一致性采样（按 trace_id 哈希决定整条链采或不采），避免前后端采样决策不一致导致链路断裂。

6. **展示**：上报到 OTel Collector → Jaeger/Tempo，支持从 Sentry 错误一键跳转到对应 Trace。


**评分维度**：
- Trace ID 传递机制（25%）
- Span 埋点设计（25%）
- 错误与性能关联（20%）
- 有代码示例（10%）
- 有实际搭建经验（20%）

---

**常见错误**：

- 自定义私有 header（如 `x-trace-id`）且前后端格式不统一，与后端 OpenTelemetry 体系接不上，链路在服务边界断裂。
- 跨域请求带了 traceparent 但服务端 CORS 未放行该头，预检 403，业务请求直接失败——监控把业务搞挂了。
- 每个请求独立生成新 trace_id，一次用户操作被拆成几十条孤立 Trace，画不出调用树。
- 采样只在前端做随机丢弃，后端全采或反之，同一条链上 Span 残缺，无法定位瓶颈在哪一跳。


**口头回答版**：
> 前端全链路追踪需要把用户请求从浏览器到后端服务的各个环节关联起来。 设计要点： 1. Trace ID 生成：在应用入口（如页面加载或用户点击）生成全局 traceId。 2. 上下文传递：    - 前端请求时通过 HTTP Header（如 x-trace-id）传递给后端。 - 异步操作（如 setTimeout、Promise）通过 AsyncLocalStorage 或手动传递保持上下文。

---

<a id="FB-30-SD-P-019"></a>
### FB-30-SD-P-019：如何设计前端性能预算和告警体系？

**题型**：系统设计题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何设计前端性能预算和告警体系。

**参考答案**：

**核心要点**：性能预算要同时管住"交付物"（CI 阶段的体积/请求数）和"体验"（线上 RUM 指标），两条线各有门禁和告警，缺一不可。

**1. 指标体系与预算设定**

- 先采集 2-4 周基线数据，再结合业务目标定预算，不照搬别人家数字。
- 资源预算：首屏 JS ≤ 200KB（gzip）、图片总量 ≤ 1MB、第三方脚本 ≤ 3 个、总请求数 ≤ 50。
- 体验预算：LCP p75 ≤ 2.5s、INP p75 ≤ 200ms、CLS p75 ≤ 0.1、长任务占比 < 1%。
- 预算分级：超 10% 警告（通知负责人），超 20% 阻断合并/发布。

**2. CI 门禁（交付物侧）**：

```json
{
  "ci": {
    "assert": {
      "assertions": {
        "resource-summary:script:size": ["error", { "maxNumericValue": 204800 }],
        "resource-summary:total:size": ["warn", { "maxNumericValue": 1048576 }],
        "categories:performance": ["warn", { "minScore": 0.9 }]
      }
    }
  }
}
```

配合 bundlesize 对单个 chunk 设限，防止某个 PR 偷偷引入大依赖。

**3. 运行时告警（体验侧）**：

- 基于 RUM 的 p75（不用均值）按页面 × 版本 × 地区分组。
- P0：核心页面 LCP p75 超阈值 50% 且持续 10 分钟，或 JS 错误率翻倍——电话告警。
- P1：指标缓慢劣化（周环比 > 20%）——IM 通知。
- 告警叠加发布标记，快速判断是否新版本引入。

**4. 治理闭环**：预算写进团队 OKR；每个季度按业务变化（新上视频模块等）review 调整；超预算需求必须走豁免评审，防止预算形同虚设。


**评分维度**：
- 指标选择合理（25%）
- 预算设定和 CI 集成（25%）
- 告警分级（20%）
- 有配置示例（10%）
- 有实际经验（20%）

---

**常见错误**：

- 预算只进 CI 不进线上：bundle 体积合规但线上 CDN 抖动、接口变慢导致的 LCP 劣化完全无感知。
- 用 Lighthouse 实验室分数设预算门槛，实验室环境固定，用户真实网络一差全破防。
- 预算值拍脑袋（"别人 200KB 我们也 200KB"），没有基线数据支撑，要么形同虚设要么天天误报。
- 只定预算不设豁免和调整机制，业务正常膨胀时被预算卡死，最后团队绕过门禁了事。


**口头回答版**：
> 性能预算是把性能指标转化为可约束的开发规则，并在 CI 和运行中持续监控。 设计步骤： 1. 选择指标：首屏 JS 大小、图片总大小、请求数、LCP、INP、CLS 等。 2. 设定基线：采集当前性能数据作为基准。 3. 设定预算：    - 首屏 JS ≤ 200KB（gzip）。

---

<a id="FB-30-EN-P-024"></a>
### FB-30-EN-P-024：如何构建前端稳定性保障体系？

**题型**：工程化题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：30 可观测性
**标签**：observability、sdk、frontend-engineering、performance、error-monitoring
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何构建前端稳定性保障体系。

**参考答案**：

**核心要点**：稳定性体系 = 事前预防 + 事中快速止损 + 事后闭环改进，监控只是其中"发现"一环，只堆监控的体系是漏的。

**1. 预防（把故障挡在发布前）**

- 质量门禁：TS 严格模式、ESLint、单测/E2E 覆盖率底线、Code Review checklist（含错误处理、降级路径检查项）。
- 架构层防御：Error Boundary 分层兜底、接口超时与重试策略、关键资源多 CDN 备用域名。
- 变更控制：灰度发布、feature flag、配置变更评审、发布窗口避开高峰。

**2. 发现（分钟级感知）**

- 监控矩阵：错误率、白屏率、Web Vitals、API 成功率、业务黄金指标（转化率）。
- 告警基于 SLO 分级（P0 电话 / P1 IM / P2 工单），每条告警挂 Runbook。
- 补充手段：核心链路 Synthetic 拨测 7×24 巡检、舆情/客诉渠道接入。

**3. 响应与恢复（止损优先）**

- on-call 值班表 + 升级机制（15 分钟未响应升一级）。
- 预案库：每类高频故障有写好的回滚/降级/切流步骤，故障时照做而不是现场想。
- 恢复能力前置：HTML 无缓存 + 资源版本化保证秒级回滚；核心页面静态兜底版；非核心功能可一键关闭。

**4. 闭环改进**

- P1 及以上必须 blameless 复盘，改进项进 backlog 带 owner 和 deadline。
- 度量体系健康度：MTTD、MTTR、告警误报率、重复故障率，季度 review。

**落地顺序建议**：先建错误监控和回滚能力（保命），再补性能和业务监控（体验），最后做 SLO 和混沌演练（体系化），不要追求一步到位。


**评分维度**：
- 四个维度覆盖全面（35%）
- 能说明具体措施（30%）
- 有回滚和降级意识（20%）
- 有体系建设经验（15%）

---

**常见错误**：

- 把"稳定性体系"等同于"买/搭一个监控平台"，预防、预案、复盘全缺位，故障照样发生照样手忙脚乱。
- 预案只存在于某高级工程师的脑子里，他休假时故障没人会处理。
- 回滚能力从未演练，真故障时发现静态资源有长缓存、HTML 回滚不生效。
- 复盘会变成追责大会，团队开始隐瞒故障，监控数据被人为掩盖，体系名存实亡。


**口头回答版**：
> 前端稳定性保障体系需要从预防、发现、响应、恢复四个维度构建。 1. 预防：    - 代码规范、类型检查、单元测试、E2E 测试。 - Code Review 和架构评审。 - 灰度发布和功能开关。

<a id="FB-30-CO-B-011"></a>
### FB-30-CO-B-011：可观测性的三大支柱

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：可观测、Metrics、Logs、Traces、监控
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Metrics、Logs、Traces 的区别与联系。

**参考答案**：

**核心要点**：Logs、Metrics、Traces 分别回答"发生了什么、影响有多大、问题在哪一段"，三者通过统一关联键（trace_id 等）互相跳转才构成完整的可观测性。

**三者分工**：

| 支柱 | 数据形态 | 前端典型内容 | 回答的问题 |
|------|----------|--------------|------------|
| Logs 日志 | 离散事件，内容最丰富 | 业务操作日志、错误堆栈、接口出入参 | "当时具体发生了什么" |
| Metrics 指标 | 按时间聚合的数值 | JS 错误率、LCP p75、API 成功率 | "有没有问题、趋势如何、影响多大" |
| Traces 链路 | 一次请求/操作的调用树 | documentLoad → fetch → 后端 Span | "慢/错在哪一个环节" |

**协同方式（排障动线）**：指标异常触发告警 → 用维度切片缩小范围（哪个版本/地区）→ 抽一条代表性 Trace 看瓶颈在哪段 → 跳进该 Span 关联的日志看参数和堆栈。

**关联的技术手段**：

- 日志和错误事件中注入 `trace_id`、`span_id`，实现 Log ↔ Trace 双向跳转。
- Metrics 的 label 统一保留 `release`、`page`、`env` 等低基数维度；Prometheus 体系可用 exemplar 在指标点上挂 trace_id。
- 三者时间戳对齐（同一 NTP 源），否则按时间关联会错位。

**前端侧的注意点**：浏览器端 Trace 需要透传 W3C `traceparent` 才能接上后端链路；Metrics 不要把 user_id 这类高基数字段做成 label，会撑爆时序库。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Metrics、Logs 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把三大支柱当成三个独立系统分别建设，日志里不埋 trace_id，排障时拿着错误日志找不到对应链路。
- 用日志系统做聚合告警（每分钟统计 ERROR 关键字条数），查询慢、成本高，该用 Metrics 的场景用错了支柱。
- Metrics 的 label 里塞进 user_id、订单号，时序库基数爆炸，查询全面变慢。
- Trace 全量采集不采样，浏览器端每个用户操作都上报，上行流量和存储成本失控。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> Metrics；Logs；Traces；三者关联；可观测性目标是快速定位未知问题。同时要避免只采集一种数据。

---

<a id="FB-30-CO-A-017"></a>
### FB-30-CO-A-017：RUM 与 Synthetic 监控的区别

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：RUM、Synthetic、真实用户、模拟、监控
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较真实用户监控和合成监控。

**参考答案**：

**核心要点**：Synthetic 是"主动拨测"——在受控环境跑固定脚本；RUM 是"真实用户监控"——在真实用户浏览器里被动采集。前者回答"系统此时可用吗"，后者回答"真实用户体验如何"。

| 维度 | Synthetic（合成监控） | RUM（真实用户监控） |
|------|----------------------|---------------------|
| 数据来源 | 机房/云节点上的 Headless 浏览器，定时跑脚本 | 用户页面注入的 SDK 被动上报 |
| 环境 | 可控、稳定、可复现 | 真实但嘈杂：弱网、低端机、各种浏览器 |
| 覆盖面 | 只覆盖预设的探针点和路径 | 覆盖全部真实流量，含长尾地区/设备 |
| 优势场景 | 可用性 SLA 告警、发布前回归、竞品对比、7×24 巡检 | 体验画像、按地区/设备/网络下钻、业务影响评估 |
| 短板 | 探针网络质量太好，发现不了弱网问题；路径外的问题看不到 | 噪声大；依赖流量（无人访问时无数据）；受采样影响 |

**配合方式**（关键得分点）：

- Synthetic 做"守门员"：核心链路（首页、登录、下单）每分钟拨测，挂了就告警，不依赖有用户访问才能发现。
- RUM 做"裁判"：Synthetic 发现异常后，用 RUM 确认真实用户受影响的比例和分布；优化效果也以 RUM p75 为准。
- 用 RUM 数据反推 Synthetic 配置：按真实用户的地区、网络、设备分布设置探针节点和网络节流参数，避免探针环境过于理想化。

**前端落地**：Synthetic 可用 Playwright/Puppeteer 脚本 + 定时任务或商业拨测服务；RUM 用 web-vitals + PerformanceObserver 采集上报。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：RUM、Synthetic 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只用 Synthetic 监控就宣称"用户体验良好"——机房千兆网络下 LCP 1.2s，真实 4G 用户可能 4s。
- 用 RUM 做可用性告警的唯一来源，凌晨低峰期没有流量就没有数据，故障发现不了。
- Synthetic 探针不做网络节流和移动端模拟，测出来全是桌面宽带的"温室数据"。
- RUM 分析只看平均值不看分位数，1% 极慢用户被均值掩盖，而投诉恰恰来自这批人。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> RUM；Synthetic；RUM 适合发现长尾问题和业务关联；Synthetic 适合基线对比、发布前验证、告警；两者结合。同时要避免只看 RUM 忽略 Synthetic。

---

<a id="FB-30-PE-A-012"></a>
### FB-30-PE-A-012：前端 RUM 指标体系设计

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：RUM、Web Vitals、指标、P75、归因
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一套前端真实用户性能监控指标体系。

**参考答案**：

**核心要点**：RUM 指标体系按"体验 → 加载 → 交互 → 稳定性 → 业务"五层建模，所有指标以 p75 分位度量，并按低基数维度切片归因。

**指标分层**：

| 层 | 指标 | 说明 |
|----|------|------|
| 体验层 | LCP、INP、CLS（p75） | Core Web Vitals，体验北极星 |
| 加载层 | TTFB、FCP、HTML/JS/CSS 各阶段耗时、资源瀑布 | 用于 LCP 归因 |
| 交互层 | SPA 路由切换耗时、关键按钮响应、Long Task 次数与总时长 | SPA 场景必补 |
| 稳定性 | JS 错误率、资源加载失败率、API 成功率、白屏率 | 与性能联动分析 |
| 业务层 | 关键漏斗各步转化率、核心流程耗时 | 衡量性能优化的业务价值 |

**维度设计**（能归因才是好指标）：

- 低基数维度进指标 label：`page`、`release`、`device_type`、`network`（4G/WiFi）、`country`。
- 高基数值（user_id、url 全路径）只做日志/trace 的属性，不进指标 label，防止时序库基数爆炸。

**聚合与看板**：

- 统一用 p50/p75/p95，告警线设在 p75（与 Google "良好"判定口径一致）。
- Dashboard 三层：全局健康度 → 页面 × 维度矩阵热力图 → 异常样本下钻到单次会话。
- 时间轴上叠加发布事件标记，一眼看出性能拐点对应哪次发版。

**归因示例**：LCP p75 劣化 → 按 network 切片发现仅 4G 用户变差 → 按 page 定位到详情页 → 看资源瀑布发现新上的 Banner 图未压缩 → 关联 release 确认版本。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：加载、交互 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 指标平均主义：只报平均值，p95 用户的灾难性体验被淹没在均值里。
- 把 user_id、session_id、完整 URL 做成指标维度，时序库 label 基数爆炸，查询超时。
- SPA 应用只采集首跳性能，路由切换（实际占用户停留时间大头）完全没有指标。
- 指标与业务脱节：性能看板做得漂亮，但回答不了"LCP 快 500ms 对转化率意味着什么"。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 加载；交互；稳定性；业务；分位数；归因。同时要避免只看均值。

---

<a id="FB-30-EN-A-013"></a>
### FB-30-EN-A-013：前端错误监控 SDK 设计

**题型**：工程化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：错误监控、SDK、Source Map、上报、聚合
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个前端错误监控 SDK。

**参考答案**：

**核心要点**：错误 SDK 的核心难点不在"捕获"而在"上报可靠性、去重聚合和不干扰业务"，设计按"采集 → 过滤 → 队列 → 上报"四段式。

**1. 采集层**：`error`（捕获阶段，兼顾资源错误）、`unhandledrejection`、框架钩子（React Error Boundary / Vue errorHandler）、fetch/XHR 拦截、console.error 劫持。所有 hook 必须 try-catch 包裹，SDK 自身绝不能把业务搞挂。

**2. 过滤层**：

- 去重指纹：错误类型 + message 归一化（剔除数字/ID 等动态片段）+ 堆栈前 2-3 帧，同指纹窗口期内只报一次（附 count）。
- 限流：每分钟全局上限 + 单错误上限，防报错风暴。
- 采样：错误默认全采，可按 release/页面配置降采样。

**3. 队列层**：内存队列批量聚合；`visibilitychange`/`pagehide` 时 flush；上报失败写入 localStorage/IndexedDB，下次启动补发。

**4. 上报层**：优先 `navigator.sendBeacon`（注意 64KB 体积上限，超出时拆分或降级 fetch）；`fetch(..., { keepalive: true })` 兜底；禁止同步 XHR。

```js
function fingerprint(err) {
  const frames = (err.stack || '').split('\n').slice(1, 4).join('|');
  const msg = (err.message || '').replace(/\d+/g, 'N'); // 归一化动态数字
  return `${err.name}:${msg}:${frames}`;
}
```

**5. 服务端配合**：Source Map 与 release 绑定上传，服务端还原堆栈后按指纹聚合成 Issue，统计影响用户数、版本分布，触发分级告警。

**6. 防自伤**：上报接口自身的错误不再进入采集管道（按 URL 排除）；SDK 初始化失败静默降级，业务无感知。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：全局捕获、上下文 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 指纹直接用原始 message 计算，message 里带订单号/用户 ID 等动态内容，同一错误被拆成上万个 Issue，聚合失效。
- 上报接口报错又被 SDK 捕获再次上报，形成无限循环打爆服务端——没有排除自家上报 URL。
- 捕获阶段参数写错或只挂 `window.onerror`，资源加载错误（script 404 导致白屏）完全漏采。
- SDK 的 hook 回调里直接操作业务数据且不做 try-catch，监控代码自身的 bug 把页面搞崩。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 全局捕获；上下文；Source Map 还原堆栈；采样与去重；聚合；告警。同时要避免只捕获同步错误。

---

<a id="FB-30-SC-A-016"></a>
### FB-30-SC-A-016：页面白屏如何定位

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：白屏、排查、监控、错误、资源
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请给出线上页面白屏的排查思路。

**参考答案**：

**核心要点**：白屏排查的关键认知是"白屏 ≠ 有报错"——SSR 返回空 HTML、容器 id 不匹配、CSP 拦截都不产生 JS 异常，所以排查必须先量化、再分"有报错"和"无报错"两条路径。

**Step 0 — 量化影响面**：

- 白屏率（根节点 DOM 采样为空的比例）按 release、浏览器、地区、运营商切片，确认是个案还是版本级故障。
- 关联时间线：白屏率拐点是否吻合某次发布、配置变更或 CDN 切换。

**路径 A — 错误监控里有新增异常**：

- 按指纹看 Top 新增 Issue，Source Map 还原堆栈定位到模块。
- 区分源头：自家代码、第三方 SDK（按堆栈域名过滤）、浏览器扩展注入。
- 检查资源加载错误：关键 chunk 404（常见于"HTML 是新的、旧 chunk 已从 CDN 淘汰"的版本不一致）、跨域脚本被拦。

**路径 B — 完全没有报错**：

- SSR/CSR 容器检查：HTML 是否为空壳、根节点 id 是否与 `createRoot('#app')` 匹配、SSR 是否返回了错误兜底页。
- CSP 策略是否误拦了内联脚本或新域名资源（看 CSP violation 报告）。
- 兼容性：新语法（`?.`、顶层 await）在旧浏览器直接解析失败——这类语法错误 `error` 事件能捕获但表现为整包不执行。
- 劫持与拦截：运营商劫持插广告、广告拦截插件误杀带 "track/ad" 字样的 chunk 文件名。

**Step 3 — 复现与验证**：用同浏览器版本 + 同网络环境复现；有 Session Replay 则回放用户路径。修复后观察白屏率曲线回落，并补"根节点非空"自动化巡检。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：确认范围、查看错误监控 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只在 Sentry 里搜报错，搜不到就结论"无法复现"——忽略了无异常白屏（SSR 空壳、CSP、容器 id 不匹配）这一大类。
- 不先切片量化就扎个案：花两小时排查某个用户的浏览器插件问题，其实新版本白屏率已全量飙升。
- 忽略"HTML 新 + chunk 旧"的版本错配：发布瞬间用户手里的旧 HTML 引用已被覆盖删除的新 chunk，典型白屏根因。
- 忘记检查 CSP 上报和广告拦截规则，把插件/劫持问题当成自家代码 bug 排查半天。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 确认范围；查看错误监控；查看网络；Source Map 还原错误堆栈；检查 CDN、发布回滚、第三方脚本；用户端复现。同时要避免只看网络不看 JS 错误。

---

<a id="FB-30-CO-P-022"></a>
### FB-30-CO-P-022：Trace 在前端如何与后端关联

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：Trace、OpenTelemetry、trace_id、链路、关联
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端如何实现分布式链路追踪并与后端串联。

**参考答案**：

**核心要点**：前后端串联的本质是传递同一份 W3C Trace Context：前端生成 Root Span，通过 `traceparent` 请求头把 `trace_id + parent_span_id + 采样标记`交给后端，后端以此为父节点续写 Span。

**traceparent 格式**（W3C Trace Context 标准）：

```text
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
             版本-trace_id(32 hex)---------parent span_id(16 hex)-flags(01=采样)
```

配套 `tracestate` 头携带厂商扩展信息（如具体的采样决策），`baggage` 头透传业务键值对。

**前端侧实现**：

```js
const origFetch = window.fetch;
window.fetch = (url, opts = {}) => {
  if (isTraceable(url)) { // 同源或白名单域名
    const ctx = currentSpanContext(); // 当前活跃 Span
    opts.headers = { ...opts.headers, traceparent: `00-${ctx.traceId}-${ctx.spanId}-01` };
  }
  return origFetch(url, opts);
};
```

**后端侧**：网关/中间件解析 traceparent，提取 trace_id 与 parent span_id，创建 SERVER kind 的子 Span 继续向下游透传；日志框架把 trace_id 注入每条日志的 MDC/上下文字段。

**必须处理的坑**：

- **CORS**：跨域接口的 `Access-Control-Allow-Headers` 必须包含 `traceparent`、`tracestate`，否则预检直接失败，业务请求挂掉。接入前务必与后端确认白名单。
- **采样一致性**：flags 里的采样位由链路起点决定，后端遵循该决策（或网关统一做头部采样），避免前端采样后端丢弃导致链路残缺。
- **同源限制**：不要向任意第三方域名注入 traceparent（泄露内部拓扑），只放行白名单。
- **无后端配合时**：前端也能自建"伪链路"——以页面会话为 trace、以请求为 span 自建树，但定位到服务边界为止。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：生成 trace_id 和 span_id，注入请求头、使用 OpenTelemetry 或自研 SDK 采集 span 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 前端自定义 `x-request-id` 私有头，后端 OTel 中间件只认 W3C `traceparent`，链路在网关处断成两截。
- 给跨域 API 加 traceparent 但没改 CORS 白名单，预检 403，监控需求把业务接口打挂。
- 前端每个 fetch 都生成新 trace_id，一次页面加载产生几十条互不相干的 Trace，无法还原完整调用树。
- 前端按用户随机采样、后端按服务随机采样，决策互相独立，采样率相乘后几乎抓不到完整链路。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 生成 trace_id 和 span_id，注入请求头；使用 OpenTelemetry 或自研 SDK 采集 span；关联；后端服务透传 trace_id；前端 trace 与 RUM 数据关联。同时要避免trace_id 只在后端生成。

---

<a id="FB-30-SD-R-032"></a>
### FB-30-SD-R-032：设计前端全链路可观测平台

**题型**：系统设计题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：30 可观测性
**标签**：可观测、平台、Metrics、Logs、Traces、RUM
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请为大型前端应用设计全链路可观测平台。

**参考答案**：

**核心要点**：平台的核心不是"堆存储"，而是"统一采集协议 + 统一关联模型 + 按数据类型选存储 + 下钻式查询体验"，并以成本治理贯穿始终。

**分层架构**：

```text
前端 SDK（错误/RUM/日志/埋点/Trace，统一协议）
   │  sendBeacon / fetch keepalive / OTLP over HTTP
接入网关（鉴权、限流、租户路由、PII 脱敏、Source Map 还原）
   │  Kafka/Pulsar 削峰
流式处理（Flink/自研：预聚合、异常检测、指纹分组）
   ├─ 指标 → 时序库（VictoriaMetrics/M3）
   ├─ 日志/错误 → ClickHouse（列存，按时间分区）
   └─ 链路 → Tempo/Jaeger（按 trace_id 索引）
查询层（统一 DSL / Grafana，三类数据互跳）
告警与值班（SLO burn rate、Alertmanager、PagerDuty）
```

**关键设计决策**：

1. **统一数据模型**：所有信号强制携带 `app_id`、`release`、`env`、`session_id`、`trace_id`、`page` 六元组，这是"从指标点一下钻到日志"的前提。
2. **关联体验**：指标图上挂 exemplar（trace_id）；错误详情页内嵌该会话的 Trace 瀑布和相关日志；设计"一次排障不切换系统"的路径。
3. **存储选型理由**：指标写多读少、按 label 过滤 → 时序库；日志全文检索+大字段 → 列存/倒排索引；Trace 按 ID 点查为主 → KV 友好的追踪存储。三类混存一库必死。
4. **成本治理**：链路头部+尾部采样（异常 Trace 全采）；指标热数据 7 天高精度、之后降精度 rollup；日志按级别差异化保留；按应用分摊账单设预算。
5. **平台工程**：提供自助接入（申请 app_id 即得 SDK key + 预置 Dashboard）、埋点/指标字典、数据血缘，避免平台沦为只有平台组会用的黑盒。

**演进路径**：第一期错误监控 + 核心指标（保命）；第二期 Trace 打通 + SLO 告警（提效）；第三期多租户中台化 + 智能异常检测（规模化）。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：采集层、关联层 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 三类数据都塞 Elasticsearch，指标聚合查询把 ES 打满，日志检索跟着超时——存储不分类选型。
- 各团队 SDK 各自为政，字段命名、release 格式、trace 头全不统一，平台层永远在做数据清洗。
- 平台只建设不运营：接入靠关系、无自助化，半年后新业务仍然裸奔，老应用埋点没人维护。
- 无成本归因：所有应用共用一个写入管道和账单，某个应用日志量暴涨十倍没人发现，直到存储告警。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 采集层；关联层；存储层；展示层；治理；应用。同时要避免数据孤岛无关联。

---

<a id="FB-30-CO-A-018"></a>
### FB-30-CO-A-018：前端日志采集的最佳实践

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：日志、采集、日志级别、采样、脱敏
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端日志采集的原则。

**参考答案**：

**核心要点**：前端日志的最佳实践可以浓缩为四句话：结构化、分级、批量异步上报、脱敏前置。

**1. 结构化而非字符串拼接**

```js
// 差：console.log('用户下单失败：' + orderId)
// 好：字段化，机器可检索
logger.error('order_submit_failed', {
  orderId, reason: err.code, page: 'checkout',
  release: __RELEASE__, trace_id: currentTraceId(),
});
```

固定字段规范：`ts`、`level`、`event`、`page`、`release`、`session_id`、`trace_id`、`uid`（哈希后）。字段命名全库统一（蛇形或驼峰只选一种）。

**2. 分级与动态开关**

- DEBUG/INFO/WARN/ERROR/FATAL 五级；线上默认只采集 WARN 及以上。
- 排障时通过远程配置对特定用户/会话临时下调到 DEBUG，而不是发版改代码。

**3. 批量与可靠上报**

- 内存队列攒批（满 N 条或 T 秒），`sendBeacon` 发送；`pagehide` 时强制 flush。
- 失败写 localStorage 下次补发；限制单批体积（sendBeacon 上限 64KB）。
- 错误日志全采，高频行为日志按用户 hash 采样，保证同一用户要么全采要么不采。

**4. 隐私与合规**

- 字段白名单制：默认不采集，显式声明才上报。
- 手机号/身份证/Token 在客户端输出前正则脱敏，服务端网关二次清洗兜底。
- 支持"拒绝追踪"开关，尊重用户选择与合规要求（个保法/GDPR）。

**5. 防噪**：同一日志窗口期内去重计数（`msg x 127`），循环里的日志做节流，避免一个死循环 bug 产生百万条相同日志。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：分级、关键字段 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每条日志立即单独发请求，页面滚动一圈发出几百个上报请求，上行流量把弱网用户的业务请求都挤死了。
- 用 `console.log` 字符串拼接业务数据，日志里混着明文手机号和 token，事后无法检索也无法审计。
- 页面跳转/关闭时内存队列直接丢弃，恰好丢失最关键的"崩溃前最后几条日志"（没用 sendBeacon + pagehide flush）。
- 调整日志级别需要发版上线，线上出事时只能干着急等发布窗口。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 分级；关键字段；批量上报，减少请求数；采样；脱敏；本地队列与失败重试。同时要避免所有日志实时全量上报。

---

<a id="FB-30-PE-A-013"></a>
### FB-30-PE-A-013：前端性能监控如何影响性能

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：性能监控、开销、采样、异步、影响
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请分析前端监控 SDK 自身对性能的影响及优化。

**参考答案**：

**核心要点**：监控 SDK 的开销来自四处——包体积、初始化执行、运行时监听、上报流量；优化原则是"晚加载、少做事、批量发、有预算"。

**开销来源与对策**：

| 开销 | 具体表现 | 对策 |
|------|----------|------|
| 包体积 | SDK 打进首屏 bundle，拖慢 LCP | 独立 chunk 异步加载；核心采集器极简（< 5KB），RUM/Replay 等模块按需懒加载；tree-shaking |
| 初始化 | 同步初始化阻塞首屏渲染 | 先注入微型 loader（只缓冲早期事件），`load` 或 idle 后再加载完整 SDK |
| 运行时监听 | error/performance 监听本身便宜，但 scroll/mousemove 高频回调、大对象序列化贵 | 高频事件节流去抖；大对象序列化放 Web Worker；PerformanceObserver 替代轮询 |
| 上报流量 | 实时单条上报挤占业务请求并发 | 队列批量 + sendBeacon + requestIdleCallback 调度；采样降量 |

**代码层面的关键细节**：

- SDK 所有回调必须 try-catch 包裹，任何内部异常静默吞掉并自监控上报，绝不影响业务。
- 避免在采集回调里做同步 DOM 遍历（如 `document.querySelectorAll('*')` 做白屏检测）造成强制重排。
- 设置 SDK 性能预算并纳入 CI：初始化耗时 < 50ms、长任务增量 < 1%、每会话上报流量 < 100KB。

**元监控（监控监控本身）**：把 SDK 的初始化耗时、上报成功率、队列积压长度作为指标上报到另一通道（或同一通道打特殊标记），SDK 挂了业务监控不能跟着瞎。灰度发布 SDK 新版本时对比两版的开销指标。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：影响、优化 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 监控 SDK 以同步 `<script>` 放在 head 里，SDK CDN 抖动时首屏白屏——监控反而成了故障源。
- 为了"不错过页面加载早期的错误"把几十 KB 完整 SDK 内联进 HTML，早期错误抓到了，LCP 慢了 300ms；正确做法是内联 1KB 事件缓冲 loader + 异步加载主体。
- 采集回调不 try-catch，SDK 升级引入的 bug 直接在业务页面抛异常，线上事故由监控系统自己制造。
- 无差别全量采集 PerformanceObserver 所有 entry（含每个小图标资源），单页面上报体积上 MB，弱网用户雪上加霜。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 影响；优化；采样；批量上报、使用 sendBeacon；避免在关键路径执行复杂计算；监控监控 SDK 自身的性能开销。同时要避免监控脚本阻塞首屏。

---

<a id="FB-30-SC-P-023"></a>
### FB-30-SC-P-023：如何设计前端告警策略

**题型**：场景设计题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：告警、阈值、P75、异常检测、降噪
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计前端监控告警策略，避免告警疲劳。

**参考答案**：

**核心要点**：告警系统的设计目标不是"能告警"，而是"每条告警都值得人工响应"——围绕 SLO 而非裸指标设阈值，用聚合、抑制、静默三件套压制噪音。

**1. 告警分级（按业务影响定级，不按技术组件定级）**

| 级别 | 定义（前端示例） | 通知渠道 | 响应要求 |
|------|------------------|----------|----------|
| P0 | 核心流程不可用：支付成功率骤降、全站白屏率 > 5% | 电话 + 短信 | 5 分钟 |
| P1 | 核心指标显著劣化：JS 错误率超 SLO、LCP p75 超阈值 50% | IM 强提醒 | 30 分钟 |
| P2 | 局部/趋势性问题：某版本某浏览器错误率上升 | IM 普通消息 | 当天 |
| P3 | 优化建议类 | Dashboard 展示 | 周会 review |

**2. 触发条件设计**

- 基于 SLO 错误预算的 burn rate 告警：按"照此速度多久烧完月度预算"分级，快燃尽才电话，慢消耗走工单——天然过滤小抖动。
- 阈值用分位数（p75/p95）+ 持续时间（for 5m），避免毛刺触发。
- 叠加同比/环比基线，应对业务周期性（早晚高峰、大促）。

**3. 降噪三件套**

- **聚合（Grouping）**：同一根因的 N 条告警合并为一条事故通知（如同一 release 引发的 50 个错误类型告警）。
- **抑制（Inhibition）**：P0"全站不可用"触发时，抑制其下游的所有页面级告警。
- **静默（Silence）**：发布窗口、计划内压测期间对已知影响告警打静默，静默必须带过期时间。

**4. 可执行性**：每条告警附 Dashboard 下钻链接 + Runbook 链接 + 最近发布事件，让值班人 30 秒内知道去哪看。

**5. 持续运营**：每月统计告警量、误报率、认领率；连续两次被标记"无需处理"的告警必须改阈值或下线——告警 hygiene 是制度不是配置。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：按业务影响分级、基于 P75/P95 而非均值 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 给每个错误类型、每个接口都配阈值告警，值班人一天收 300 条，真正的 P0 淹没其中被忽略（告警疲劳）。
- 用固定阈值应对有强周期性的业务：每天早高峰必然"超阈值"，久而久之告警群被全员免打扰。
- 告警文案只有"error_rate > 1%"，没有页面、版本、Dashboard 链接，值班人收到后从零开始排查。
- 发布期间告警轰炸无人处理，因为没有发布联动的自动静默机制。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 按业务影响分级；基于 P75/P95 而非均值；动态阈值；告警收敛； on-call 响应与升级策略；定期 review 告警有效性。同时要避免阈值过严导致告警疲劳。

---

<a id="FB-30-CO-A-019"></a>
### FB-30-CO-A-019：Source Map 在安全与监控中的权衡

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：Source Map、安全、监控、堆栈、构建
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Source Map 的使用场景及安全考虑。

**参考答案**：

**核心要点**：Source Map 的矛盾在于"排障需要它还原堆栈，但它本质上是源码的完整逆向钥匙"——标准解法是"生成但不公开"：产物不带 map 引用，map 只上传内网监控平台。

**风险量化**：`.map` 文件包含 `sourcesContent`（原始源码全文）和原始路径结构。任何人拿到 map + 压缩产物即可完整还原源码，注释、内部接口路径、被 tree-shake 前的模块结构全部暴露。混淆 ≠ 加密，配上 map 后混淆形同虚设。

**推荐方案（按安全等级递增）**：

1. **hidden-source-map**（Webpack `devtool: 'hidden-source-map'`）：生成 map 但产物末尾不输出 `//# sourceMappingURL` 注释，浏览器开发者工具不会自动加载；构建 CI 里把 map 上传 Sentry/内部平台后立即删除，不进 CDN 产物目录。
2. **nosources-source-map**：map 可公开但不含 `sourcesContent`，只暴露行列映射和文件路径，泄露面小得多。
3. **内网可访问**：map 部署在内网静态服务，Sentry 服务端配置从内网拉取（Symbol Server 模式）。

**与 release 绑定的纪律**：

- map 必须按 release（版本号/commit hash）归档，错误事件携带 release，平台用对应版本的 map 还原——版本错位会还原出错误的行号，比没有 map 更误导人。
- 上传动作放在 CI 发布流水线中，与产物发布原子化，避免"代码已上线、map 还没传"的窗口期。

```bash
sentry-cli releases new my-app@1.2.3
sentry-cli sourcemaps upload --release=my-app@1.2.3 ./dist
# 上传完成后从产物中移除
rm -rf ./dist/**/*.map
```

**取舍说明**：完全不上传 map 换来绝对安全，代价是线上堆栈永远停留在 `a.b.c:1:12345` 无法定位；对绝大多数公司，"map 进内网监控平台 + 公网产物无引用"是安全与可排障性的正确平衡点。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：价值、风险 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 构建产物连 `.map` 一起部署到公网 CDN，任何人下载即可还原全部源码，还自认为"代码压缩过了很安全"。
- 为了保密干脆不生成 map，线上所有错误堆栈都是压缩后的单行乱码，排障靠猜。
- map 上传与代码发布不同步，新版本错误用旧版本 map 还原，行号全部错位，把团队带到错误的代码位置。
- 只靠删 `sourceMappingURL` 注释隐藏 map，但 map 文件仍在可猜测路径（`main.js.map`）公网可达——隐藏不等于鉴权。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 价值；风险；方案；使用 hidden source map；构建时生成并关联版本号。同时要避免Source Map 公开可访问。

---

<a id="FB-30-EN-A-014"></a>
### FB-30-EN-A-014：前端埋点方案对比

**题型**：工程化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：埋点、代码埋点、无埋点、可视化埋点、数据
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较代码埋点、无埋点、可视化埋点。

**参考答案**：

**核心要点**：三种埋点是"数据质量、接入成本、灵活性"的不可能三角，实战答案几乎都是混合方案，关键在边界怎么划。

| 维度 | 代码埋点 | 可视化埋点 | 无埋点（全埋点） |
|------|----------|------------|------------------|
| 原理 | 业务代码里显式调用 `track('pay_click', {...})` | 运营在工具里圈选页面元素配置事件 | SDK 自动拦截所有点击/曝光/路由 |
| 数据精确性 | 高（业务语义明确，参数自定义） | 中（只有元素级事件，无业务参数） | 低（事件语义靠事后标注） |
| 维护成本 | 高（随需求开发、随改版回归） | 低（不改代码） | 极低 |
| 发版依赖 | 必须发版 | 不需要 | 不需要 |
| 数据量/性能 | 可控 | 可控 | 大，全量事件上报，存储成本高 |
| 致命弱点 | 迭代慢，产品临时要数据接不了 | DOM 结构一变（改版/类名变更）配置即失效 | 事后归因困难，"圈不到当初没存的数据" |

**混合方案的边界划分**：

- **核心转化漏斗、涉及钱的功能**（注册、下单、支付）：代码埋点——要求精确、带业务参数、可审计。
- **运营活动页、临时性分析**：可视化埋点——快速上线，活动结束后废弃。
- **探索性分析、路径回放、热力图**：无埋点——作为补充数据源，保留原始事件供事后圈选。
- 无埋点通常配合"采样 + 服务端按需开启"，而不是全量常开。

**工程配套（比选型更重要）**：

- 埋点管理平台：事件注册、参数 schema 校验、负责人、下线流程，杜绝"幽灵埋点"。
- 埋点验收自动化：上线前校验必传字段、类型、枚举值合法性。
- 事件模型统一：`event_id + 公共参数（uid/page/release/ts）+ 业务参数`，客户端与服务端共用一份 schema。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：代码埋点、无埋点 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 全站只上无埋点图省事，半年后业务问"上季度新客从哪个 banner 来的"，发现关键上下文根本没存，无法回溯。
- 可视化埋点长期用在核心链路上，一次 UI 改版类名变化，核心漏斗数据静默断流两周没人发现。
- 代码埋点散落各处无统一封装，同一个"提交订单"事件三个页面三个名字、参数格式还不一样。
- 埋点上线不做验收和回归，分析侧用了一个月才发现 iOS 端参数序列化是错的，数据污染无法清洗。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 代码埋点；无埋点；可视化埋点；混合方案；数据质量。同时要避免所有埋点都用无埋点导致噪音。

---

<a id="FB-30-SC-A-017"></a>
### FB-30-SC-A-017：如何监控微前端子应用健康度

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：微前端、监控、子应用、加载、错误
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计微前端架构下的子应用监控方案。

**参考答案**：

**核心要点**：微前端监控的核心矛盾是"沙箱隔离与统一观测的天然冲突"——正确解法是基座统一初始化 SDK 实例、子应用复用并携带归属标识，而不是每个子应用各装一套。

**1. 统一 SDK 实例**

```js
// 基座初始化一次，通过 props 下发给子应用
import { initMicroApp } from 'qiankun';

const obs = createObservabilitySDK({ appId: 'portal', release: PORTAL_VERSION });

initMicroApp([
  {
    name: 'order-app',
    entry: '//order.example.com',
    props: { $obs: obs.forChild({ appName: 'order-app', release: ORDER_VERSION }) },
  },
]);
```

子应用内部禁止再 `new SDK()`，否则全局 error 监听被挂多次，同一条错误重复上报 N 份。

**2. 错误归属判定**（最容易踩坑的点）：

- 上报时携带 `app_name` + 子应用版本，聚合按应用拆分。
- 结合堆栈中的脚本域名/路径反推来源应用（子应用通常有独立资源域名或路径前缀）。
- qiankun 的 JS 沙箱通过 Proxy 代理 window，`addEventListener('error')` 的挂载位置随沙箱实现而异——要实测确认基座的监听能否收到子应用错误，必要时在子应用 mount 钩子里显式补挂。

**3. 生命周期健康指标**：

- 子应用专用指标：`micro_app_load_duration`（entry 拉取 + eval）、`mount_duration`、`unmount` 次数、加载失败率（entry 404/超时）。
- 区分"基座路由到子应用失败"与"子应用内部渲染失败"——前者是基座/网络问题，后者是子应用代码问题。

**4. 资源与性能**：

- 子应用资源加载失败单独监控（按需加载的子应用资源是白屏高发区）。
- 整体页面性能由基座统一采集 Web Vitals，避免各子应用重复上报 LCP/CLS。

**5. 告警归属**：告警按 `app_name` 路由到对应团队的值班群，基座问题与子应用问题分开定级。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：基座统一采集各子应用加载耗时、错误、资源、子应用上报时带上应用名和版本 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每个子应用独立引入监控 SDK 并各自 init，全局 error/unhandledrejection 被重复监听，一条错误按子应用数量重复上报，告警量翻 N 倍。
- 不了解沙箱的 Proxy 机制，基座的 error 监听实际挂在代理 window 上，子应用卸载后监听失效，错误静默丢失。
- 子应用 entry 资源加载失败时基座只显示空白容器，没有任何"子应用加载失败"的专门上报，排查时连失败事实都不知道。
- 错误不携带子应用版本，多个子应用各自独立发版后，无法判断错误属于哪个应用的哪个版本，跨团队互相甩锅。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 基座统一采集各子应用加载耗时、错误、资源；子应用上报时带上应用名和版本；区分基座错误与子应用错误；注册表与版本维度展示；子应用独立监控也保留。同时要避免所有错误混在一起。

---

<a id="FB-30-CO-P-023"></a>
### FB-30-CO-P-023：什么是 SLO、SLI、SLA

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：SLO、SLI、SLA、可靠性、目标
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 SLO、SLI、SLA 的含义及在前端的应用。

**参考答案**：

**核心要点**：SLI 度量现状、SLO 定义目标、SLA 是对外合同；前端的特殊性在于 SLI 必须取自真实用户数据（RUM），而不是服务端指标。

**概念与关系**：

- **SLI（Indicator）**：可测量的指标。前端合格 SLI 举例：会话中 LCP ≤ 2.5s 的比例、每千次 PV 的 JS 错误数、核心 API 成功率。不合格的 SLI：服务器 CPU、构建成功率——用户感知不到。
- **SLO（Objective）**：SLI + 目标值 + 时间窗口，如"28 天滚动窗口内首页 LCP 达标率 ≥ 90%"。
- **SLA（Agreement）**：对外合同承诺，违约有赔偿；数值上必须比 SLO 宽松（如 SLA 99.9% 对应内部 SLO 99.95%），否则内部刚发现异常就已经违约。

**前端制定 SLO 的方法论**：

1. **从用户旅程选点**：识别关键路径（首页、搜索、下单、支付），非关键页面设宽松 SLO 或不设。
2. **用历史数据定基线**：先看过去 3 个月 SLI 的实际水位，目标设在"跳一跳够得着"的位置，而不是直接抄 Google 建议值。
3. **明确测量口径**：数据源（RUM 还是 Synthetic）、分位数（p75）、窗口（28 天滚动）、过滤条件（是否排除爬虫和内部流量）——口径不同数字天差地别。
4. **绑定错误预算**：SLO 反推出 Error Budget，预算燃尽时冻结发布；用 burn rate 驱动告警分级。
5. **定期 review**：业务变化（新上直播模块）后 SLO 要重新评估。

**常见误区澄清**：SLO 不是 KPI 考核工具，而是工程决策工具——它回答的是"现在能不能发版/做实验"，而不是"谁该背锅"。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：SLI、SLO 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- SLI 选了服务端探活成功率，前端静态资源 CDN 大面积故障时 SLI 全绿——测量点不在用户侧等于没测。
- SLO 直接拍 100% 或 99.99%，错误预算几乎为零，团队无法做任何有风险但有价值的变更。
- 只有目标没有测量：SLO 写在 Wiki 里，RUM 数据从来没按这个口径算过，年底才发现口径对不上无法评估。
- 把 SLO 达成率纳入个人绩效考核，团队开始调宽口径、过滤"异常样本"，指标游戏化失去意义。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> SLI；SLO；SLA；前端 SLI；设定 SLO 要基于用户影响和数据基础。同时要避免SLO 过高无法实现。

---

<a id="FB-30-PE-P-020"></a>
### FB-30-PE-P-020：前端异常如何归因到具体发布

**题型**：性能优化题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：异常归因、发布、版本、监控、回归
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何将线上异常与代码发布关联起来。

**参考答案**：

**核心要点**：异常归因到发布的前提是"每条数据都带版本指纹"——构建期注入 release 标识，错误/性能/日志全链路携带，再叠加发布时间线做拐点对齐。

**1. 版本标识的生产与注入**

```js
// 构建时注入（Vite 示例）
define: {
  __RELEASE__: JSON.stringify(`${pkg.version}+${process.env.GIT_SHA?.slice(0, 7)}`),
}
```

- SDK 初始化时把 `__RELEASE__` 写入每条错误、性能、日志事件的公共字段。
- Source Map 按同一 release 命名上传监控平台，保证堆栈还原与代码版本一一对应。

**2. 归因的分析动作**

- **拐点对齐**：在错误率/性能指标时间轴上叠加发布事件标记（发布平台向监控系统打 annotation），看异常起点是否与某次发布吻合。
- **版本切片**：按 release 分组对比错误率——`v1.2.3` 错误率 2% 而 `v1.2.2` 是 0.3%，即可锁定版本；灰度期这个对比最敏锐。
- **堆栈还原**：新增 Issue 用对应 release 的 Source Map 还原到源码行，结合 `git blame`/提交记录定位到具体 MR。
- **排除干扰**：按堆栈域名过滤第三方脚本错误；区分"新版本引入的异常"与"新版本暴露的旧异常"（如老代码在新数据下才触发）。

**3. 灰度期的强化归因**：灰度组与基准组用户属性需均衡（同地域/设备分布），灰度期监控粒度加密到分钟级，异常超阈值直接自动回滚，用回滚本身做归因验证（回滚后指标回落 = 确认版本引入）。

**4. 组织配套**：发布平台与监控系统数据互通（release 注册表）；feature flag 变更、配置中心变更同样打时间轴标记——很多"代码没问题"的故障实际是配置变更引入的。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：构建产物带版本号或 commit hash、错误上报携带版本信息 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 构建产物有版本号，但错误上报不带 release 字段，监控系统只能按时间猜版本，遇到多版本并存（用户缓存旧 HTML）完全无法归因。
- Source Map 没按 release 归档，新旧版本共用一份 map，堆栈还原到错误的代码行，方向性误导排查。
- 只看全量发布后的监控，灰度期数据不单独看——1% 灰度的异常被 99% 旧版本流量稀释到看不见，放量后才爆发。
- 归因只盯代码发布，忽略配置变更、feature flag 开关、CDN 规则调整这些"非代码发布"，漏掉一半根因。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 构建产物带版本号或 commit hash；错误上报携带版本信息；监控按版本聚合错误率；发布时间与异常上升时间对比；灰度阶段加大监控粒度；快速回滚验证。同时要避免版本信息缺失。

---

<a id="FB-30-SC-R-030"></a>
### FB-30-SC-R-030：设计前端监控数据平台架构

**题型**：场景设计题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：30 可观测性
**标签**：监控平台、数据、采集、存储、查询
**出现频率**：低频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个前端监控数据平台，支持高性能查询和可视化。

**参考答案**：

**核心要点**：高性能查询的关键在写入侧——原始事件先过流式预聚合再分库落盘，查询层永远查预聚合结果而不是扫原始日志。

**分层架构**：

```text
SDK 上报（Beacon/fetch，gzip 压缩，批量）
   │
接入层（鉴权、限流、schema 校验、PII 清洗、字段裁剪）
   │
消息队列（Kafka/Pulsar 削峰，按 app_id 分区）
   │
流式计算（Flink：指纹分组、窗口聚合、异常检测、exemplar 抽取）
   ├─ 预聚合指标 → 时序库（VictoriaMetrics）
   ├─ 明细日志/错误 → ClickHouse（列存 + 时间分区 + TTL）
   └─ 原始事件采样归档 → 对象存储（S3/OSS，Parquet）
查询层（统一查询 DSL → 路由到不同存储；Dashboard/告警共用）
```

**支撑高性能查询的具体手段**：

1. **预聚合**：Dashboard 高频查询（如"每分钟错误率按页面分组"）在流式计算中预聚合成 1 分钟粒度结果表，查询只扫聚合表；明细数据只在下钻时按需查。
2. **ClickHouse 表设计**：按 `toDate(ts)` 分区 + `(app_id, event_type, ts)` 排序键；高频筛选字段进主键，长文本字段（堆栈）不进索引；TTL 自动转冷（7 天热 SSD → 30 天冷盘 → 90 天归档）。
3. **基数控制**：维度字典化管理，user_id 等高基数字段只允许出现在明细表，禁止进预聚合维度。
4. **查询治理**：单查询限制时间范围与扫描行数；Dashboard 查询带缓存（同参数 1 分钟内命中缓存）；慢查询日志定期 review。
5. **削峰与降级**：上报高峰时 Kafka 缓冲 + 消费端限速；存储写入压力下优先保错误数据，行为日志可降级丢弃。

**容量估算示例**：DAU 500 万、人均 20 事件、平均事件 1KB → 日增约 100GB 原始数据，预聚合后指标数据不到 1GB——这个数量级对比就是架构设计的出发点。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：采集端、传输层 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 原始事件直接写 MySQL/ES，Dashboard 每次查询全表扫描，日活过百万后看板打开要转圈 30 秒。
- 没有消息队列削峰，晚高峰上报洪峰直接打满数据库连接，丢数据且影响查询。
- 预聚合维度里混入高基数字段（完整 URL、用户 ID），聚合表行数失控，预聚合失去意义。
- 明细数据永久保留且无 TTL 转冷，一年后磁盘成本超过整个前端团队的人力预算。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 采集端；传输层；存储层；计算层；查询层；可视化。同时要避免存储所有原始数据导致成本爆炸。

---

<a id="FB-30-CO-A-020"></a>
### FB-30-CO-A-020：前端性能预算如何制定

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：性能预算、LCP、包体积、指标、阈值
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何为前端项目制定合理的性能预算。

**参考答案**：

**核心要点**：性能预算 = 基线数据 + 业务目标推导出的可执行阈值 + CI/线上双重 enforcement，没有 enforcement 机制的预算只是一张纸。

**制定五步法**：

1. **采集基线**：先跑 2-4 周 RUM 数据和 CI 构建数据，了解现状水位（当前首屏 JS 180KB、LCP p75 3.1s）。
2. **结合业务目标定目标值**：参考行业标准（LCP ≤ 2.5s）和业务容忍度（B 端管理后台可比 C 端电商宽松），设一个"需要努力但可达成"的目标。
3. **拆成两类预算**：
   - **资源预算**（CI 可挡）：首屏 JS/CSS gzip 体积、图片总量、请求数、第三方脚本数、单 chunk 上限。
   - **体验预算**（线上监控）：LCP/INP/CLS 的 p75、长任务占比、白屏率。
4. **分级 enforcement**：
   - 超预算 ≤10%：CI 警告 + 通知 owner；
   - >10%：阻断合并，需架构组豁免审批；
   - 线上体验预算超标：告警 + 纳入迭代修复。
5. **定期 review**：每季度按业务变化调整（新上视频功能必然推高体积基线），防止预算脱离实际后被集体无视。

**CI 工具组合**：bundlesize/size-limit 盯单文件体积；Lighthouse CI 盯实验室性能分；自定义脚本校验资源数量和第三方域名白名单。

**防失效机制**：豁免流程必须显式审批且有期限；预算执行情况（超支次数、豁免次数）作为团队工程健康度指标公开透明；性能回退要能归因到具体 PR（CI 里记录每次合并的体积 diff）。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：基于当前基线和用户数据设定、指标 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 预算值直接照抄业界数字或竞对数据，不看自己基线——现状 500KB 定 200KB 预算，永远超支，三个月后团队对警告完全免疫。
- 预算只写在 Wiki 里，CI 没有任何卡点，体积膨胀靠 reviewer 肉眼发现。
- 只管构建体积不管线上体验：bundle 合规但接口慢、CDN 抖动导致 LCP 超标，无人负责。
- 豁免无审批无期限，"先合并下周优化"的 PR 永远等不到优化，预算制度形同虚设。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 基于当前基线和用户数据设定；指标；预算分级；纳入 CI 门禁；定期 review 和调整。同时要避免预算随意设定。

---

<a id="FB-30-EN-A-015"></a>
### FB-30-EN-A-015：前端 SDK 版本管理与灰度

**题型**：工程化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：监控 SDK、版本、灰度、回滚、采样
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端监控 SDK 自身如何灰度和版本管理。

**参考答案**：

**核心要点**：监控 SDK 自身的发布必须当成独立产品对待——独立于业务发版、走自己的灰度、有自监控，否则"修监控"要等业务排期，"监控出 bug"无人能发现。

**1. 版本与发布解耦**

- SDK 独立构建产物按版本发布到 CDN（`sdk@2.3.1.min.js`），业务页面只内联一个微型 loader，loader 按远程配置拉取指定版本——SDK 升级不再需要业务发版。
- loader 永远保持向后兼容：早期事件先入本地缓冲队列，SDK 加载完成后回放。

**2. 远程配置与灰度**

```text
配置中心下发：{ sdkVersion: '2.3.1', sampleRate: 0.1, grayPercent: 5, features: { replay: false } }
```

- 用户按 ID 哈希稳定分桶，5% 灰度 → 观察 → 全量；配置本地缓存 + 默认值兜底，配置服务故障时 SDK 用缓存配置照常工作。
- 功能开关粒度到模块：可以只对 1% 用户开 Session Replay。

**3. SDK 自监控**

- SDK 把自身指标上报到独立通道（或打特殊标记）：init 耗时、上报成功率、内部异常数、队列积压。
- 灰度期间对比新旧版本的自监控指标和业务指标（确保新 SDK 不引起业务错误率波动）。

**4. 回滚能力**

- 一键把配置中心的版本指回上一稳定版，客户端下次拉取配置即回滚（分钟级）。
- 上报协议版本化：SDK v2 上报的数据格式变化必须在服务端兼容期内双写或转换，回滚后旧格式仍可用。

**5. 多应用治理**：版本注册表记录哪些应用跑哪个 SDK 版本；老版本设 EOL 时间，到期提醒升级；安全漏洞版本强制下线。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：SDK 版本化，构建产物带版本、通过配置中心控制采样率和功能开关 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- SDK 直接打进业务 bundle，修一个监控 bug 要走业务方的排期、测试、发布全流程，监控迭代速度被业务节奏锁死。
- 远程配置没有缓存和默认值兜底，配置服务故障时所有客户端 SDK 初始化失败——监控系统把自己变成单点。
- SDK 灰度只看自身报错，不对比业务指标：新版 SDK 的 PerformanceObserver 用法导致业务页面 INP 劣化 100ms，没人发现。
- 上报协议不兼容升级后强制全量切换，回滚 SDK 版本后服务端解析不了旧格式，灰度期的数据全部丢失。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> SDK 版本化，构建产物带版本；通过配置中心控制采样率和功能开关；灰度；错误回滚；自监控。同时要避免所有用户同版本上线。

---

<a id="FB-30-SC-A-018"></a>
### FB-30-SC-A-018：如何利用监控数据驱动性能优化

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：监控、数据驱动、性能优化、P75、归因
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何通过监控数据找到并验证性能优化方向。

**参考答案**：

**核心要点**：数据驱动优化的闭环是"分位数找目标 → 维度切片定位 → 假设与验证 → 灰度放量 → 预算防回退"，每一步都要有数据依据，杜绝"我觉得这里慢"。

**1. 找优化对象（从数据来）**

- 按 p75/p95（不是均值）排出最差页面 × 最差指标的组合：详情页 LCP p75 = 4.2s，是全站最差点。
- 结合业务权重排序：页面流量 × 转化价值 × 指标劣化程度，算出"优化 ROI 排行榜"，优先做高流量高价值的页面。

**2. 维度切片归因**

- 按网络（4G/WiFi）、设备（高低端机）、地区切片：如果只有低端 Android 差，方向是减 JS 执行；如果所有环境都差，是资源或架构问题。
- 拆 LCP 四个子阶段（TTFB → 资源发现延迟 → 资源下载 → 渲染延迟）确定瓶颈段，再选优化手段。
- 叠加发布时间轴：指标拐点吻合某次发布 → 回归问题，优先回滚或 diff 排查，而不是当新优化做。

**3. 假设、验证、放量**

- 形成可证伪的假设："详情页 LCP 劣化由首图未压缩引起，WebP + 预加载后预计 p75 降 1.5s"。
- 灰度/A-B 发布优化，对照组数据验证实际收益——预期 1.5s 实际只有 0.3s 时，说明假设不完整，继续挖而不是草草收工。
- 同时盯护栏指标：性能优化不能把错误率、转化率搞坏。

**4. 防回退**：优化成果固化为性能预算（CI 卡体积、线上卡 p75），下次有人引入大图直接阻断。

**反模式对照**：实验室优化（Lighthouse 从 60 分提到 90 分但 RUM 纹丝不动）说明优化点不在真实用户瓶颈上——field data 与 lab data 的差异本身就是重要的分析信号。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：从 P75/P95 找出最差页面和指标、按网络、设备、地域拆分定位问题 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 凭经验直接开干："首屏慢那就上 SSR"，两周做完发现瓶颈在接口 TTFB，SSR 收益为零。
- 只看均值定优化目标，优化后均值确实降了，但 p95 用户（往往是低端机忠实用户）毫无改善。
- 优化全量上线无对照组，恰逢大促流量结构变化，性能变好还是变坏永远说不清。
- 优化完不做预算固化，半年后三个"小需求"各加 100KB，性能回到解放前。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 从 P75/P95 找出最差页面和指标；按网络、设备、地域拆分定位问题；关联发布版本找回归；设立优化目标并 A/B 验证；优化后继续监控确认效果。同时要避免凭感觉优化。

---

<a id="FB-30-CO-P-024"></a>
### FB-30-CO-P-024：前端可观测与业务埋点的关系

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：可观测、业务埋点、技术指标、业务指标
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明技术可观测与业务埋点的关系与差异。

**参考答案**：

**核心要点**：两者数据性质、受众、质量要求都不同，但共享采集通道与身份标识后，能产生 1+1>2 的归因价值——"技术故障损失了多少业务"只有打通后才能回答。

**差异对比**：

| 维度 | 技术可观测数据 | 业务埋点数据 |
|------|----------------|--------------|
| 受众 | 工程团队（排障、优化） | 产品/运营/分析师（决策） |
| 数据性质 | 系统健康：错误、性能、链路 | 用户行为：点击、曝光、转化 |
| 质量要求 | 时效性优先（分钟级告警） | 准确性优先（口径一致、可审计） |
| 生命周期 | 短保留（热数据 7-30 天） | 长保留（留存分析要按年） |
| 故障影响 | 丢了影响排障 | 丢了影响财报级决策 |

**联系与打通点**：

1. **共享身份标识**：`session_id`、`user_id`（脱敏后）、`trace_id` 两边一致，才能把"接口失败率上升"和"支付转化率下跌 3%"关联到同一批会话。
2. **共享上报通道**：同一 SDK 内核 + 双轨 schema（技术事件与业务事件分流到不同 topic/表），避免页面上跑两套 SDK 重复劫持 fetch、重复监听点击。
3. **双向赋能的分析场景**：
   - 技术 → 业务：本次故障的影响面用业务语言量化（"错误率 2% = 约 8000 单流失"），是争取稳定性投入的最有力论据。
   - 业务 → 技术：转化率漏斗某一步异常下跌，往往是技术问题的最早信号（比告警还快），业务漏斗应该纳入技术监控视野。

**边界纪律**：业务埋点不要走错误告警通道（一个埋点丢失不该半夜打电话）；技术指标不要混进业务数仓口径（统计口径不同会污染 BI 报表）。通道共享、存储分流、各按各的 SLA。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：技术可观测、业务埋点 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 两套 SDK 各自劫持 fetch、各自监听点击，重复采集不说，性能开销翻倍，还经常互相干扰出 bug。
- 技术故障和业务数据完全隔离，复盘时说不清故障的业务损失，稳定性投入永远排在业务需求后面。
- 业务埋点复用错误监控的告警通道，埋点格式变更导致的数据下跌触发了 P0 电话告警。
- 两边各自定义 user_id（一边用设备指纹一边用登录 ID），想做关联分析时发现 join 不上。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 技术可观测；业务埋点；两者可共享采集通道和 ID 体系；技术问题可通过业务指标发现，如转化率下降；统一平台展示关联。同时要避免技术监控和业务数据完全隔离。

---

<a id="FB-30-FS-A-001"></a>
### FB-30-FS-A-001：线上 JS 错误率突增如何排查

**题型**：故障排查题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：错误率、排查、发布、第三方、回归
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请给出线上 JS 错误率突然上升的排查步骤。

**参考答案**：

**核心要点**：排查主线是"先定性和定量 → 再对齐变更时间线 → 按维度切片 → 用 Source Map 落到代码"，并区分"新增错误"和"存量错误量变多"两种完全不同的性质。

**Step 1 — 定性定量（2 分钟）**：

- 错误率还是错误量上涨？PV 腰斩时错误量不变但错误率翻倍，性质完全不同。
- 影响面切片：按 release / 浏览器 / 地区 / 页面拆分——全版本全浏览器上涨更像依赖故障（CDN、后端接口），单版本上涨指向发布。

**Step 2 — 对齐变更时间线**：

- 叠加发布标记：错误率拐点是否吻合前端发版、后端发版、配置中心变更、feature flag 开关。
- **别漏第三方**：统计 SDK、客服组件、广告脚本也在"发版"，按错误堆栈的脚本域名筛一遍——很多"突增"其实是第三方脚本升级引入的。

**Step 3 — 看错误内容**：

- 按指纹聚合，看 Top 新增 Issue（以前没有的指纹）vs 存量 Issue 量级上涨，前者指向代码变更，后者指向数据/流量变化。
- Source Map 还原堆栈到源码行；`Script error.` 类无信息错误检查 crossorigin 配置是否被 CDN 变更破坏。

**Step 4 — 止损与验证**：

- 锁定版本 → 回滚或关 flag；锁定第三方 → 摘除或降级该脚本；锁定后端 → 转发后端 on-call 并降级前端依赖。
- 止损后盯错误率回落曲线确认，而不是"操作完就算完"。

**Step 5 — 固化**：复盘该错误为什么没在灰度期被发现（灰度比例？监控粒度？），补监控或调整灰度策略。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：确认时间点和影响范围、关联发布、配置变更、第三方脚本更新 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只看错误总量曲线就动手排查，没拆"错误率 vs PV"——实际是 PV 暴跌导致正常错误占比被动上升，业务入口故障被当成代码 bug 查。
- 忽略第三方脚本变更，花两小时 diff 自家代码，实际是客服 SDK 凌晨自动升级引入的空指针。
- 不区分新增指纹与存量指纹：存量错误从每分钟 10 个涨到 100 个是流量/数据问题，当成新 bug 去翻提交记录注定徒劳。
- 止损动作做完就关事故群，没确认错误率回落——回滚因 CDN 缓存没生效，故障实际还在持续。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 确认时间点和影响范围；关联发布、配置变更、第三方脚本更新；查看错误聚合和堆栈；按版本、浏览器、页面拆分；使用 Source Map 还原；回滚或热修复验证。同时要避免不关联发布。

---

<a id="FB-30-PE-A-014"></a>
### FB-30-PE-A-014：如何监控和优化 LCP

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：LCP、最大内容绘制、优化、监控
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 LCP 的构成、监控和优化方法。

**参考答案**：

**核心要点**：LCP 优化前必须先拆四个子阶段定位瓶颈段，否则优化靠猜；监控侧必须采集 attribution（LCP 元素是什么），否则无法归因。

**LCP 的四个子阶段**（这是优化的地图）：

| 子阶段 | 含义 | 典型优化手段 |
|--------|------|--------------|
| TTFB | 首字节时间 | CDN/边缘渲染、服务端缓存、SSR 流式输出 |
| 资源发现延迟 | LCP 资源开始加载的时刻 | `<link rel="preload">` + `fetchpriority="high"`；别懒加载 LCP 图；避免靠 JS 才插入主图 |
| 资源下载时长 | 图片本身下载耗时 | 压缩、WebP/AVIF、按 DPR 和视口下发合适尺寸、CDN 就近 |
| 渲染延迟 | 下载完到实际绘制 | 消除阻塞渲染的同步 JS/CSS、减少主线程长任务 |

**监控采集（带归因信息）**：

```js
import { onLCP } from 'web-vitals/attribution';

onLCP((metric) => {
  const a = metric.attribution; // element, url, timeToFirstByte, resourceLoadDelay...
  report({
    value: metric.value,
    element: a.element,           // LCP 元素选择器
    url: a.url,                   // LCP 资源 URL
    ttfb: a.timeToFirstByte,
    loadDelay: a.resourceLoadDelay,
    loadTime: a.resourceLoadDuration,
    renderDelay: a.elementRenderDelay,
  });
}, { reportAllChanges: true });
```

按页面 × 设备 × 网络聚合 p75，并统计"LCP 元素 Top 类型"（Banner 图？标题文本？视频封面？）。

**高频踩坑点**：

- LCP 元素是文本块时，瓶颈通常在字体加载和渲染阻塞，而非图片优化。
- 轮播图场景 LCP 元素会随轮播切换变化，`reportAllChanges: true` 才能拿到最终值。
- SPA 路由切换后 LCP 不再更新（LCP 只在首次加载度量），路由性能要另建自定义指标。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：LCP 元素通常是最大图片或文本块、优化 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 给首屏主图加 `loading="lazy"`，懒加载把 LCP 图片的发现延迟直接拉满——LCP 元素永远不该懒加载。
- 不采 attribution，只知道"LCP 慢"，不知道 LCP 元素到底是哪张图哪个标题，优化无从下手。
- 骨架屏兜底思维：骨架屏 div 成了 LCP 元素，指标变绿了但用户看到内容的时间没变——指标好看 ≠ 体验变好。
- 只看整体 LCP p75 不拆子阶段，TTFB 3 秒的页面拼命压图片体积，南辕北辙。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> LCP 元素通常是最大图片或文本块；优化；监控；归因；避免布局偏移导致 LCP 元素变化。同时要避免只优化 FCP 忽略 LCP。

---

<a id="FB-30-CO-B-012"></a>
### FB-30-CO-B-012：什么是 FID 与 INP

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：FID、INP、交互响应、长任务
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 FID 和 INP 指标的区别。

**参考答案**：

**核心要点**：FID 只测"第一次交互的输入延迟"，INP 测"页面整个生命周期内所有交互的完整响应时长"；INP 已于 2024 年 3 月正式取代 FID 成为 Core Web Vitals 的交互指标。

**关键差异**：

| 维度 | FID | INP |
|------|-----|-----|
| 覆盖范围 | 仅第一次交互 | 所有点击、 tap、键盘交互 |
| 测量区间 | 仅输入延迟（input delay）：用户操作到事件处理器开始执行 | 输入延迟 + 事件处理耗时 + 渲染呈现延迟，到下一帧绘制完成 |
| 取值方式 | 单次值 | 接近最差的一次交互（约 p98，过滤极端异常） |
| 良好阈值 | ≤ 100ms | ≤ 200ms |
| 盲区 | 用户首次点击流畅、后续交互卡死完全测不出 | 全生命周期卡顿都能暴露 |

**为什么 FID 不够用**：FID 高通过率的页面照样可能"越用越卡"——长列表渲染后每次点击都掉帧，但 FID 只在第一次交互时度量一次，且不含渲染时间。INP 把事件处理和绘制延迟都算进来，才是用户真实感受到的"响应性"。

**优化 INP 的手段**：

- 拆长任务：超过 50ms 的任务用 `scheduler.yield()` 或 `setTimeout` 切片，让出主线程。
- 事件处理器减重：回调里只做最小状态更新，重计算延后或放 Web Worker。
- 先给视觉反馈再做重活：点击后立即更新 loading 态（一次廉价绘制），耗时操作放下一帧。
- 避免强制同步布局（读 offsetWidth 后又写样式）；控制 DOM 规模。

**测量注意**：INP 是 field-only 指标，Lighthouse 实验室测不出来，实验室里用 TBT（Total Blocking Time）作代理指标；线上用 web-vitals 的 `onINP` 采集，attribution 版本还能拿到是哪次交互、哪个元素、哪个长任务。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：FID、INP 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 简历和方案里还把 FID 当现行核心指标，不知道 2024 年 3 月已被 INP 取代。
- 以为 INP 也只是"第一次交互"的指标，只优化首屏可交互时间，页面后期的交互卡顿完全不管。
- 拿 Lighthouse 跑分评估交互响应性——实验室没有真实交互行为，INP 根本测不出来，只能用 TBT 近似。
- 优化只盯着减 bundle 体积，不拆长任务：JS 小了但单个事件处理仍跑 300ms，INP 毫无改善。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> FID；INP；INP 取代 FID 成为 Core Web Vital；优化；目标是 INP ≤200ms。同时要避免只看 FID 忽略 INP。

---

<a id="FB-30-SC-P-024"></a>
### FB-30-SC-P-024：如何设计监控采样策略

**题型**：场景设计题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：采样、监控、成本、代表性、数据
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计前端监控的采样策略，平衡成本与数据价值。

**参考答案**：

**核心要点**：采样策略的本质是"按数据价值和成本分级定价"——错误最贵要全采，性能按会话采，行为可狠采；且必须保证同一用户采样决策一致、采样率可动态调整、统计结果可加权还原。

**1. 分信号分层采样**：

| 信号 | 采样策略 | 理由 |
|------|----------|------|
| JS 错误/白屏 | 全采或 ≥50% | 低频高价值，漏一个可能就漏掉一个线上 bug |
| 性能 RUM | 按会话采 1-10% | 统计意义上有代表性即可，全量浪费 |
| 链路 Trace | 头部采样 1-5% + 尾部规则（错误/慢请求全采） | 正常请求价值低，异常链路必须留住 |
| 行为埋点 | 按事件分级：核心漏斗全采，曝光类狠采 | 成本大头，按分析需求定 |

**2. 一致性采样（关键正确性细节）**：

```js
function shouldSample(userId, rate) {
  let h = 0;
  for (const c of userId) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % 1000 < rate * 1000; // 同一用户永远同一决策
}
```

同一用户/会话要么全采要么不采，否则单个用户的会话数据支离破碎，漏斗分析和会话回放直接废掉。链路采样按 trace_id 哈希，保证一条链路前后端决策一致。

**3. 动态调整**：采样率放配置中心远程下发——大促期间临时降采样保命，追疑难问题时对特定用户群提到 100%。采样率变更要打点记录，否则前后两天的指标趋势不可比（量变了不是系统变了）。

**4. 统计补偿**：分析侧按 `1/采样率` 加权还原总量估计；Dashboard 上标注采样率，避免"错误数下降"其实是采样率调低的乌龙。

**5. 代表性验证**：定期对比采样组与全量基准（如用错误全采数据校验）在设备、地区分布上的偏差，采样率过低或哈希不均会造成系统性偏差。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：错误全量或高采样，性能 RUM 按用户/会话采样、高流量页面可降低采样率 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 错误日志也按 5% 随机采样，低频致命错误（只在某浏览器出现）直接漏光——采样分级完全错误。
- 每次上报都用 `Math.random()` 现决定，同一用户这条采那条不采，会话级分析全是碎片。
- 调整采样率后不做加权还原，周报里"性能样本量下跌 90%"被当成流量事故排查半天。
- 采样率硬编码在 SDK 里，大促想降采样要发版，发完版大促结束了。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 错误全量或高采样，性能 RUM 按用户/会话采样；高流量页面可降低采样率；保留关键用户/核心路径高采样；支持动态调整采样率；采样后数据需能代表总体分布。同时要避免所有数据全量采集。

---

<a id="FB-30-EN-R-001"></a>
### FB-30-EN-R-001：前端可观测工程的落地路径

**题型**：工程化题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：30 可观测性
**标签**：可观测、工程化、落地、组织、平台
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明如何在组织中落地前端可观测工程。

**参考答案**：

**核心要点**：可观测工程落地是"组织工程"而非"工具工程"——失败案例几乎都死在"平台建成了但没人用、没流程、没度量"，而不是技术选型错误。

**分阶段路径（每一步都可独立交付价值）**：

**阶段一：统一与保命（1-2 个月）**
- 统一 SDK：一套采集内核覆盖错误/性能/日志/埋点，脚手架模板内置，新应用零成本接入。
- 先上错误监控 + 秒级回滚能力——这是投入产出比最高的底线。
- 制定规范：错误分类、日志级别、必传字段（release/session_id/trace_id）、PII 脱敏规则。

**阶段二：关键路径覆盖（2-3 个月）**
- 识别各业务关键用户旅程（登录、下单、支付），逐条补全技术指标 + 业务漏斗。
- 核心指标定义 SLI/SLO，告警接入值班体系，每条告警配 Runbook。
- 发布流程强制卡点：灰度必须挂对比 Dashboard，异常自动回滚。

**阶段三：平台化与文化（持续）**
- 自助化：业务方自助建 Dashboard、配告警、查埋点字典，平台组只做标准和底座。
- 流程融合：设计评审要回答"怎么观测它"；事故复盘必须输出监控改进项。
- 度量运营：关键路径监控覆盖率、MTTD/MTTR、告警误报率、复盘完成率纳入工程效能看板，季度 review。

**推动技巧**：

- 用一次真实故障的复盘做教材（"如果有 trace 打通，这次排查能从 4 小时缩到 20 分钟"），比讲十遍方法论有效。
- 先做标杆团队再全量推广，用标杆的收益数据说服观望者。
- 接入成本必须低到"不加就没有"（脚手架默认开启），靠自觉的规范等于没有规范。

**ROI 证明**：记录落地前后 MTTD/MTTR、故障数、排障人时的变化；把故障影响折算成业务损失，给管理层看得懂的账。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：统一 SDK 和埋点规范、建立北极星指标和 SLO 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 先采购/自研大平台再定标准，平台功能俱全但没有统一字段和 SDK 规范，各业务数据格式五花八门，平台沦为摆设。
- 一步到位全量铺开，试点都没有就发全员规范，遇到阻力没有成功案例背书，最后不了了之。
- 只建不用：Dashboard 很炫酷但发布流程、值班流程、复盘流程里没有任何环节强制使用它，半年后没人再打开。
- 不度量落地效果，年底被问"这套东西到底带来了什么"时拿不出 MTTR 或故障数的变化，预算被砍。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 统一 SDK 和埋点规范；建立北极星指标和 SLO；建设可视化平台和告警机制；培训团队使用数据定位问题；将可观测纳入发布流程；持续优化成本和数据质量。同时要避免工具分散无统一规范。

---

<a id="FB-30-CO-B-013"></a>
### FB-30-CO-B-013：什么是前端埋点

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：埋点、事件、监控、数据采集
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释前端埋点的作用和常见类型。

**参考答案**：

**核心要点**：埋点是在代码中预置的数据采集点，用于记录用户行为和业务事件，是产品分析、增长实验和业务决策的数据来源。

**常见埋点类型**：

| 类型 | 说明 | 技术实现要点 |
|------|----------|--------------|
| 页面埋点（PV/UV） | 页面访问与停留 | SPA 需监听路由变化补发 PV；停留时长用 `visibilitychange`/`pagehide` 结算，不能用计时器硬算 |
| 点击埋点 | 按钮/链接交互 | 事件委托统一监听，元素用稳定的 `data-track-id` 标识而非类名/文案 |
| 曝光埋点 | 内容进入视口 | `IntersectionObserver` 判定，通常要求可见面积 ≥50% 且持续一定时长（如 500ms）才算有效曝光 |
| 自定义事件 | 业务动作（加购、分享） | 代码埋点显式调用，携带业务参数 |

**事件数据模型**：`event_id + 公共参数（uid/session_id/page/release/ts）+ 业务参数`，全端统一 schema。

**作用**：

- 转化漏斗分析：发现用户在哪一步流失。
- A/B 实验：用埋点数据判定实验组收益。
- 产品迭代依据：功能使用率决定保留或下线。
- 反向赋能技术：业务漏斗异常常常是技术故障的最早信号。

**工程纪律**：埋点需在统一平台登记（事件名、参数、owner、状态）；上线前校验数据准确性；废弃埋点及时下线；涉及个人信息遵守合规要求（同意管理、脱敏）。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：埋点用于记录用户行为和业务事件、类型 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 曝光埋点用"元素渲染了就上报"，用户快速划过根本没看见也计入曝光，数据虚高误导运营决策。
- SPA 应用只在首次加载发 PV，路由切换后页面浏览全部漏记，漏斗分析完全失真。
- 埋点标识绑定在 class 名或按钮文案上，一次样式改版或文案调整，埋点静默失效。
- 页面关闭瞬间用普通 `fetch` 发埋点，请求被浏览器取消，退出和停留时长数据系统性丢失（应用 sendBeacon）。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 埋点用于记录用户行为和业务事件；类型；数据用于分析转化、优化产品；需与业务目标对齐；保证数据准确和合规。同时要避免埋点无规范。

---

<a id="FB-30-CO-A-021"></a>
### FB-30-CO-A-021：前端监控采样策略

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：采样、监控、RUM、成本、数据
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何制定前端监控采样策略。

**参考答案**：

**核心要点**：采样策略是一个按"信号价值 × 数据量"分级定价的决策框架：什么必须全采、什么可以采、采多少、如何保证采样后数据仍可信。

**决策框架（按信号类型）**：

1. **错误/崩溃类**：默认全采。理由：单个错误样本就可能包含唯一的堆栈证据，低频错误恰恰是最重要的错误。量大时先去做重（同指纹聚合计数）而不是采样丢弃。
2. **性能 RUM 类**：按会话采样 1-10%。性能指标是统计量，样本有代表性即可；但要保证能算出可信的 p75——长尾小流量页面可能需要局部提高采样率。
3. **链路 Trace 类**：头部采样（入口处按 trace_id 哈希决定）+ 尾部补偿（含错误或超时的链路强制保留）。
4. **行为/曝光类**：成本大头，可采到千分之一级，但核心转化漏斗事件除外。

**四条工程纪律**：

- **一致性**：按 user_id/session_id 哈希采样，同一用户决策稳定，会话分析才成立；禁止每次上报 `Math.random()`。
- **可还原**：每条数据带采样率标记，统计侧按权重还原总量；Dashboard 标注采样率。
- **可动态调整**：采样率远程下发，应对大促降级与疑难问题排查提样两种极端场景。
- **可验证**：定期用全采信号（如错误）校验采样数据在设备/地区分布上无系统性偏差。

**反例警示**：某团队把采样率从 10% 调到 1% 省成本，但 Dashboard 没标采样率，"性能样本量暴跌"引发了一场假事故排查——采样率本身也是必须监控的元数据。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：错误事件高采样或全量、性能事件按用户/会话采样 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 所有信号一刀切同一采样率：错误被采到 5% 漏掉关键堆栈，曝光埋点却按 5% 白白烧钱。
- 采样不做用户级一致性，同一用户的行为数据支离破碎，漏斗和留存分析全部失效。
- 采样率调整后指标趋势突变，团队把"采样量下降"误判为"流量下跌"，引发乌龙排查。
- 高并发大促时才发现采样率写死在客户端，想降采样只能发版，监控流量把服务端先打垮。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 错误事件高采样或全量；性能事件按用户/会话采样；高流量页面降低采样；保留核心路径高采样；采样后仍能反映分布。同时要避免全量采集成本爆炸。

---

<a id="FB-30-EN-A-016"></a>
### FB-30-EN-A-016：前端监控 SDK 的加载方式

**题型**：工程化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：监控、SDK、异步、性能、加载
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明如何加载前端监控 SDK 以减少对业务的影响。

**参考答案**：

**核心要点**：SDK 加载的黄金模式是"内联微型 loader 缓冲早期事件 + 异步加载完整 SDK"，兼顾"不阻塞首屏"和"不错过加载期错误"两个互相矛盾的需求。

**推荐加载模式**：

```html
<script>
  // 内联 ~1KB 的 loader：挂全局队列，先接住早期错误和事件
  window.__obs = window.__obs || { q: [] };
  window.__obs.push = window.__obs.q.push.bind(window.__obs.q);
  window.addEventListener('error', (e) => window.__obs.q.push(['error', e]), true);
  window.addEventListener('unhandledrejection', (e) => window.__obs.q.push(['reject', e]));
  // 异步加载完整 SDK，不阻塞解析
  (function () {
    const s = document.createElement('script');
    s.src = 'https://cdn.example.com/obs-sdk@2.3.1.min.js';
    s.async = true;
    s.onerror = () => { /* 降级：loader 队列保留，稍后重试或放弃 */ };
    document.head.appendChild(s);
  })();
</script>
```

完整 SDK 加载完成后回放 `__obs.q` 中的缓冲事件并接管监听。

**关键设计点**：

1. **异步且不阻塞**：动态 script `async`，绝不使用同步 `<script src>` 或 `document.write`；SDK CDN 域名与业务静态资源域名分离，避免相互影响。
2. **延迟初始化**：重量级模块（Session Replay、全量 RUM）在 `load` 事件后或 `requestIdleCallback` 中初始化；首屏只激活错误采集。
3. **失败降级**：SDK 加载失败/初始化异常必须静默，业务代码调用 `track()` 前先判空（`window.__obs?.track?.(...)`），业务永远不依赖监控存活。
4. **CDN 兜底**：主 CDN 域名失败时降级备用域名重试一次，超过重试次数放弃——监控不值得阻塞业务。
5. **按版本灰度**：loader 按远程配置决定加载哪个 SDK 版本，支撑 SDK 自身的灰度发布。

**体积预算**：loader ≤ 1KB（内联），核心 SDK ≤ 10KB gzip，全量模块按需分包懒加载。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：异步加载，不阻塞首屏、延迟到关键资源加载后初始化 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 同步 script 标签引入监控 SDK 放在 head，CDN 抖动时阻塞整个页面渲染——监控系统成了单点故障源。
- 为了抓早期错误把几十 KB 完整 SDK 内联进 HTML，LCP 明显变慢；正确解是"微型 loader + 异步主体"。
- 业务代码直接调用 `sdk.track()` 不做防御，SDK 加载失败时业务页面抛 `undefined is not a function`。
- SDK 单 CDN 域名无备用，域名被封或证书过期后监控全量失联且无感知，出故障时才发现监控瞎了。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 异步加载，不阻塞首屏；延迟到关键资源加载后初始化；使用 CDN 分发；失败时降级或重试；配置采样和功能开关。同时要避免同步加载阻塞。

---

<a id="FB-30-SC-A-019"></a>
### FB-30-SC-A-019：如何利用监控快速定位线上问题

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：监控、排查、定位、trace、错误
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明通过监控数据定位线上问题的流程。

**参考答案**：

**核心要点**：监控定位的标准动线是"告警 → 影响面切片 → 错误聚合 → 链路下钻 → 日志细节 → 变更关联"，每一步都要缩小范围，并且贯穿"止损优先"的意识。

**定位动线（以一个 API 成功率告警为例）**：

```text
告警触发（支付接口成功率 < 95%，持续 5 分钟）
  │ ① 影响面切片：按页面/版本/地区/设备/浏览器分组
  ▼ 定位到：v2.1.0 + iOS Safari，其他组合正常
  │ ② 错误聚合：看该组合下 Top Issue 和新增指纹
  ▼ 发现：TypeError: null is not an object，集中在支付确认页
  │ ③ 链路下钻：抽一条失败会话的 Trace，看失败发生在哪一跳
  ▼ 前端 fetch 正常发出，后端返回 200 但 data 字段为 null
  │ ④ 日志细节：该 trace_id 下的前端日志显示用户从分享链接进入，缺了必需的 query 参数
  │ ⑤ 变更关联：v1.2.0 重构了参数解析逻辑，未兼容分享链接场景
  ▼
止损（回滚/热修兼容逻辑）→ 验证指标回落 → 复盘补监控
```

**每个环节的注意点**：

- 影响面切片优先看"新增 vs 存量"：新出现的指纹才指向变更，存量错误放量是流量问题。
- 链路下钻要有代表性样本：别拿一条偶发 Trace 当普遍结论，先看 10 条确认模式一致。
- 变更关联不止代码发布：配置中心、feature flag、CDN 规则、第三方脚本升级都要对时间线。
- 止损动作与根因分析并行：影响面大时先回滚/降级，再从容定位。

**工具前提**：这套动线跑得通的前提是数据已打通——错误带 trace_id、指标带 release、时间轴有发布标记；平时不建设，故障时每一步都是手工考古。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：从告警中确认影响范围和时间、查看错误聚合和堆栈 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 跳过影响面切片直接扎进日志大海捞针，两小时后发现影响面只有某个浏览器的 0.1% 流量，投入产出严重失衡。
- 只看前端监控不查后端链路（或反过来），在错误的栈里翻半天，问题其实在另一侧。
- 不对齐变更时间线，把"故障开始时间"默认为"我发现告警的时间"，实际故障已持续两天，错过最佳回滚窗口。
- 拿单条异常样本直接下结论，不看样本量——那一个用户的怪错误只是他浏览器装了魔改插件。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 从告警中确认影响范围和时间；查看错误聚合和堆栈；按版本、页面、浏览器拆分；通过 trace_id 串联前后端；关联发布和配置变更；验证修复后指标回落。同时要避免不关联发布。

---

<a id="FB-30-PE-A-015"></a>
### FB-30-PE-A-015：如何监控前端资源加载

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：资源、Performance、监控、RUM、失败
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计前端资源加载监控方案。

**参考答案**：

**核心要点**：资源监控 = PerformanceObserver 采集 Resource Timing + 捕获阶段监听加载失败，重点字段是耗时、体积、缓存命中，并且要处理好跨域资源的 Timing-Allow-Origin 限制。

**采集实现**：

```js
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntriesByType('resource')) {
    report({
      name: entry.name,
      type: entry.initiatorType,        // script / link / img / fetch
      duration: entry.duration,
      ttfb: entry.responseStart - entry.startTime,
      transferSize: entry.transferSize, // 0 = 缓存命中
      encodedSize: entry.encodedBodySize,
      protocol: entry.nextHopProtocol,  // h2 / h3
    });
  }
});
observer.observe({ type: 'resource', buffered: true });

// 缓冲区溢出保护（默认 250 条）
performance.addEventListener?.('resourcetimingbufferfull', () => {
  performance.clearResourceTimings(); // 已上报后清空
});

// 失败资源：Resource Timing 里 duration 正常但可能无响应信息，失败监听兜底
window.addEventListener('error', (e) => {
  if (e.target !== window) {
    report({ type: 'resource_error', src: e.target.src || e.target.href, tag: e.target.tagName });
  }
}, true);
```

**聚合分析维度**：

- 按资源类型 + CDN 域名聚合耗时 p75/p95 与失败率，定位"哪个 CDN 节点慢"。
- 缓存命中率 = `transferSize === 0` 的占比，缓存策略是否生效一目了然。
- 关键资源（入口 JS、LCP 图片）单独设 SLO 与告警。

**必须处理的坑**：

- **跨域资源只返回 0 值**：跨域资源的 `duration` 可见，但 `transferSize`、各阶段耗时被浏览器置零，需要 CDN/第三方在响应头加 `Timing-Allow-Origin: https://your-site.com` 才能拿到完整数据。
- **buffer 溢出**：默认缓冲 250 条资源记录，资源多的页面会溢出丢数据，必须监听 `resourcetimingbufferfull` 或调大 `setResourceTimingBufferSize`。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：使用 PerformanceObserver 监听 resource timing、采集 JS/CSS/图片加载耗时和失败率 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 跨域 CDN 资源没配 `Timing-Allow-Origin`，采集到的体积和分阶段耗时全是 0，团队对着一堆 0 值分析"为什么资源加载是 0ms"。
- 把 `transferSize: 0` 当作加载失败或异常，实际那是缓存命中（协商缓存/内存缓存），缓存命中率被误算成失败率。
- 没处理 resource timing buffer 溢出，资源多的页面后半段资源数据静默丢失，慢资源恰恰漏在丢失部分。
- 只监控失败率不监控耗时分布，CDN 节点劣化导致资源从 50ms 涨到 2s——没失败但页面已经慢了。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 使用 PerformanceObserver 监听 resource timing；采集 JS/CSS/图片加载耗时和失败率；按 CDN、域名、资源类型聚合；识别慢资源和 404；结合 RUM 关联用户影响。同时要避免只监控 API 不监控静态资源。

---

<a id="FB-30-CO-A-022"></a>
### FB-30-CO-A-022：日志级别与使用场景

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：日志、级别、DEBUG、INFO、ERROR
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明前端日志级别的划分和使用建议。

**参考答案**：

**核心要点**：日志级别的价值在于"分级处置"——不同级别对应不同的采集、存储、告警策略；级别混乱的日志系统等于没有级别。

**各级定义与前端使用场景**：

| 级别 | 语义 | 前端场景示例 | 线上处置 |
|------|------|--------------|----------|
| DEBUG | 调试细节，仅开发用 | 状态快照、缓存命中情况 | 不采集，构建时可剥离 |
| INFO | 正常业务节点 | 登录成功、路由切换、订单提交 | 采样采集或不采集 |
| WARN | 可自愈的异常 | 接口超时后重试成功、降级到备用方案、deprecated API 被调用 | 采集，进趋势看板不告警 |
| ERROR | 功能失败需介入 | API 500、JS 运行时异常、资源加载失败 | 全采，按规则告警 |
| FATAL | 核心流程崩溃 | 白屏、入口 chunk 加载失败、支付不可用 | 全采 + P0/P1 告警 |

**前端落地的三个要点**：

1. **默认级别随环境**：开发 DEBUG、测试 INFO、生产 WARN；生产排障通过远程配置对特定用户/会话临时下调到 DEBUG，而不是发版改代码。
2. **级别与告警绑定**：只有 ERROR/FATAL 允许触发告警，且要按错误率/影响面聚合后告警；WARN 进看板做趋势观察——这是防止告警疲劳的第一道闸。
3. **结构化携带上下文**：任何级别都带 `ts/page/release/trace_id/session_id`，ERROR 以上必须带堆栈或错误对象，"报错了"三个字的日志没有任何价值。

**级别与采样的区别（常被混淆）**：级别决定"这条日志重不重要"，采样决定"这类日志采多少"。组合使用：ERROR 全采 + WARN 全采 + INFO 按会话采 1%——级别是分类轴，采样是成本阀。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：DEBUG、INFO 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 全局只有 `console.log` 一个级别，线上出问题时 INFO 海洋里捞一条关键 ERROR，排障时间翻倍。
- 线上生产环境全量输出 DEBUG 日志：性能开销、上报成本、敏感信息泄露三重风险。
- WARN 和 ERROR 混用（"接口失败但重试成功了"也记 ERROR），告警噪音爆表，真正的 ERROR 被值班人习惯性忽略。
- 调整日志级别需要发版，线上突发疑难问题时无法临时打开 DEBUG，只能盲猜。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> DEBUG；INFO；WARN；ERROR；FATAL；线上一般采集 WARN 及以上。同时要避免所有日志用 console.log。

---

<a id="FB-30-SC-A-020"></a>
### FB-30-SC-A-020：前端灰度发布监控

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：灰度、监控、发布、指标、回滚
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明灰度发布时应重点监控哪些指标。

**参考答案**：

**核心要点**：灰度监控的本质是"受控对照实验"——灰度组与基准组指标同屏对比，差异显著即回滚；前提是灰度标记准确注入、两组人群结构可比。

**1. 灰度标记注入（一切的前提）**：

- HTML/接口响应头暴露 `release` 与灰度桶标识，SDK 所有事件（错误/性能/业务）自动携带。
- 分桶用用户 ID 稳定哈希，保证同一用户始终同组，指标对比才有意义。

**2. 监控指标分层对比**：

| 层 | 对比指标 | 回滚阈值示例 |
|----|----------|--------------|
| 稳定性 | JS 错误率、白屏率、API 失败率 | 灰度组 > 基准组 × 1.5，立即回滚 |
| 性能 | LCP/INP/CLS 的 p75 | 劣化 > 10%，人工确认后回滚 |
| 业务 | 核心转化率、支付成功率 | 显著性检验确认下降即回滚 |
| 资源 | chunk 加载失败率、CDN 命中率 | 失败率 > 0.5% 告警 |

**3. 对照的有效性（最易忽略）**：

- 灰度组与基准组的用户结构要可比：按地域、设备、新老用户分层抽样；1% 灰度如果全是内部员工/特定渠道用户，对比无意义。
- 观察期要覆盖流量高峰：低峰期灰度 2 小时不代表高峰表现，核心发布至少跨一个完整流量周期。
- 小样本不决策：1% 灰度下错误率的绝对数很小，用统计显著性（如卡方/z 检验）判断，别被 3 个错误吓到也别无视 3 个错误。

**4. 自动化分级**：

- P0 类（错误率翻倍、白屏率飙升）：自动回滚，不等人工。
- P1 类（性能劣化）：通知负责人一键回滚。
- 回滚后 CDN/HTML 缓存同步失效，确认基准组指标恢复、灰度组消失。

**5. 发布标记**：灰度开始、扩量、回滚事件全部打到指标时间轴，复盘时一目了然。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：错误率对比、核心性能指标 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 灰度事件不带版本标记，灰度组和全量数据混在一起统计，1% 的异常被 99% 的正常流量稀释到完全看不见。
- 灰度分桶每次随机，用户上午在灰度组下午在基准组，两组指标互相污染，对比结论不可信。
- 灰度只盯错误率不看业务转化——新版支付按钮位置变了导致转化跌 5%，全程无任何报错。
- 低峰期灰度 30 分钟就直接全量，没覆盖晚高峰，流量一上来连接池/CDN 容量问题集中爆发。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 错误率对比；核心性能指标；业务转化率；资源加载失败率；按灰度组细分；设置自动回滚阈值。同时要避免只放量不看指标。

---

<a id="FB-30-CO-P-025"></a>
### FB-30-CO-P-025：什么是 OpenTelemetry

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：30 可观测性
**标签**：OpenTelemetry、可观测、Trace、Metrics、标准化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 OpenTelemetry 及其对前端可观测的意义。

**参考答案**：

**核心要点**：OpenTelemetry（OTel）是 CNCF 的可观测性开源标准与工具集，统一了 Trace/Metrics/Logs 三种信号的 API、SDK、数据模型和传输协议（OTLP）；对前端最大的价值是"用与后端同一套标准打通端到端链路"。

**组件模型**：

| 组件 | 作用 |
|------|------|
| API | 埋点接口定义，业务代码只依赖 API，可换实现 |
| SDK | 采样、批处理、资源属性（service.name 等）、Exporter |
| Instrumentation | 自动埋点库（前端有 document-load、fetch、XHR、user-interaction 等） |
| OTLP | 统一传输协议（gRPC/HTTP），信号无关 |
| Collector | 独立进程接收/处理/转发数据到任意后端（Jaeger、Tempo、Prometheus、商业 APM） |
| Semantic Conventions | 属性命名规范（`http.method`、`browser.platform`），跨团队数据可互操作 |

**前端接入示例**：

```js
import { WebTracerProvider } from '@opentelemetry/sdk-trace-web';
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-base';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import { FetchInstrumentation } from '@opentelemetry/instrumentation-fetch';
import { registerInstrumentations } from '@opentelemetry/instrumentation';

const provider = new WebTracerProvider();
provider.addSpanProcessor(
  new BatchSpanProcessor(new OTLPTraceExporter({ url: 'https://otel-gateway.example.com/v1/traces' }))
);
provider.register();
registerInstrumentations({ instrumentations: [new FetchInstrumentation()] });
```

**前端落地的特殊性（区别于后端）**：

- 浏览器无法直接发 OTLP/gRPC，走 OTLP/HTTP（protobuf 或 JSON），且 Collector 端点要解决 **CORS**（允许 `traceparent` 头和 OTLP 路径的跨域）。
- 前后端串联靠 W3C `traceparent` 头（OTel 默认传播格式），后端中间件识别后自动续链。
- 浏览器端必须控制 Span 量和采样率，批处理间隔不能太长（页面随时关闭），关闭时用 `sendBeacon` flush。
- 厂商中立是核心卖点：数据先发给自建 Collector，换 APM 供应商只改 Collector 配置，不改前端代码。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：OpenTelemetry 是开源的可观测标准、统一 Trace、Metrics、Logs 数据采集 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把 OTel 当成一个具体产品（"我们部署了 OpenTelemetry 平台"），实际它是标准 + SDK + Collector，存储和展示仍需 Jaeger/Grafana 等后端。
- 浏览器直连 Collector 却没配 CORS，OTLP 上报全被浏览器拦截，链路数据一条都到不了。
- 前端用 OTel 的 `traceparent`，后端自研体系只认私有 header，两套上下文格式在网关断链。
- 前端不设采样全量上报所有 Span（每个 click、每次 fetch），Collector 和存储成本爆炸，还拖慢用户网络。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> OpenTelemetry 是开源的可观测标准；统一 Trace、Metrics、Logs 数据采集；提供跨语言、跨平台的 SDK；前端可用 OTel Web SDK 采集；便于与后端链路打通。同时要避免认为 OTel 只是后端工具。

---

<a id="FB-30-FS-A-002"></a>
### FB-30-FS-A-002：前端错误归因方法

**题型**：故障排查题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：错误、归因、版本、Source Map、trace
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何将线上错误归因到具体代码和发布。

**参考答案**：

**核心要点**：错误归因是一条"事件携带版本指纹 → 指纹分组 → Source Map 还原 → 变更时间线对齐"的链，链上任何一环缺失（没版本、没 map、没时间线）归因就断。

**1. 归因链的四个环节**：

**① 事件携带版本标识**：构建时把 `version + commit hash` 注入代码，SDK 上报的每条错误携带 `release`。还要考虑多版本并存：用户缓存的旧 HTML 加载旧 chunk，同一时刻线上可能有 2-3 个版本，没有 release 字段的错误无法区分新旧。

**② 指纹分组（fingerprinting）**：用"错误类型 + 归一化 message + 堆栈前若干帧"聚合，把上万条 Event 收敛成几十个 Issue。归一化是关键——message 里的订单号、用户 ID、时间戳必须抹掉，否则同一错误被拆成无数组。

**③ Source Map 还原到源码**：map 按 release 归档，服务端用对应版本还原堆栈到 `src/xxx.ts:行:列`，再关联 git blame/提交记录定位到 MR 和作者。

**④ 变更时间线对齐**：发布、配置变更、feature flag 开关、第三方脚本升级全部打点在同一时间轴上，与"该指纹首次出现时间"对齐——新增指纹的首次出现时间就是最强的归因线索。

**2. 干扰项隔离（前端特有）**：

- 按堆栈脚本域名过滤第三方错误（统计/客服/广告 SDK），单独统计不计入自家错误率。
- 浏览器扩展注入的错误（堆栈含 `chrome-extension://`）直接过滤。
- 跨域 `Script error.` 先修 crossorigin 配置，否则这类错误永远归因不了。

**3. 灰度期强化**：灰度组 vs 基准组同指纹错误率对比，是发布归因最敏锐的雷达。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：错误上报携带版本和 commit hash、Source Map 还原堆栈到源码 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- message 不归一化直接做指纹："订单 123456 支付失败"和"订单 789012 失败"被分成两个 Issue，同一根因分散成几百个组，Top 榜完全失真。
- Source Map 不按 release 归档，多版本共存时新错误被旧 map 还原到错误代码行，按错误位置改了半天的代码其实没问题。
- 不过滤浏览器扩展和第三方脚本错误，错误率看板被 `chrome-extension://` 的报错污染，自家发布是否引入问题根本看不出来。
- 只看"错误什么时候变多"不看"指纹什么时候首次出现"——新发布引入的错误被存量错误的基线噪音淹没。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 错误上报携带版本和 commit hash；Source Map 还原堆栈到源码；按 fingerprint 聚合；关联发布时间和变更；区分第三方脚本错误。同时要避免无版本信息。

---

<a id="FB-30-EN-A-017"></a>
### FB-30-EN-A-017：监控数据存储与成本控制

**题型**：工程化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：30 可观测性
**标签**：监控、存储、成本、采样、保留
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何控制前端监控数据的存储成本。

**参考答案**：

**核心要点**：存储成本控制的主线是"少采、早聚合、分层存、到期删"，而最容易被低估的成本往往是高基数索引和无保留期限的原始日志。

**1. 源头减量（最便宜的优化）**

- 采样分级：错误全采、性能按会话采、行为埋点狠采；同一指纹的错误聚合计数（存 1 条 + count=5000，而不是 5000 条）。
- 客户端字段裁剪：只上报白名单字段，调试字段、大对象快照默认丢弃；堆栈截断到合理深度。

**2. 聚合替代明细**

- 趋势类需求（"最近 30 天错误率曲线"）用预聚合指标回答，不要扫描原始日志现算。
- 明细数据只为下钻排障保留，且只保留热窗口。

**3. 存储分层 + TTL**

| 层级 | 保留期 | 介质 | 查询延迟容忍 |
|------|--------|------|--------------|
| 热 | 3-7 天 | SSD/内存 | 秒级，排障用 |
| 温 | 30 天 | 普通磁盘 | 分钟级，趋势分析 |
| 冷 | 90 天-1 年 | 对象存储（Parquet） | 小时级，合规审计 |
| 归档/删除 | 超期即删 | — | — |

- 指标降精度 rollup：7 天后 1 分钟粒度聚合到 1 小时粒度，体积缩小 60 倍。
- TTL 自动化：用 ClickHouse TTL、时序库 retention 等原生机制，别靠人工清理脚本。

**4. 基数治理（隐形成本杀手）**

- label/索引维度禁用 user_id、订单号、完整 URL；一个高基数字段就能让时序库索引体积翻几十倍。
- 维度字典化管理，新增维度要评审。

**5. 成本归因与预算**

- 数据带 `app_id`，按应用/团队拆分存储账单；设月度预算，超限告警并触发采样率下调评审。
- 定期审计"僵尸数据"：半年没人查的日志类型、没人看的 Dashboard 对应的明细流，直接降档或下线。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：采样减少数据量、分级存储 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 原始日志永久保留"以防万一"，一年后存储账单翻十倍，而 99% 的历史日志从未被查询过。
- 把 user_id 放进时序指标的 label，基数爆炸导致整个监控系统查询超时，被迫紧急删数据。
- 为了省钱把错误日志也采样丢弃，关键低频错误的堆栈证据永久丢失——省钱省在了最不该省的数据上。
- 成本无归因：所有应用共账，某个团队日志量暴涨没人感知，直到财务来问才知道。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [OpenTelemetry](https://opentelemetry.io)
- [Google SRE Book](https://sre.google/sre-book/table-of-contents/)

**口头回答版**：
> 采样减少数据量；分级存储；聚合指标替代原始日志；设置数据保留期限；按业务重要性差异化。同时要避免永久保存所有原始日志。

---
























