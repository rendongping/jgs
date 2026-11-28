# 性能优化核心

> 本文件是 **性能优化核心** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **22** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 指标体系（必背数字）

- **Q**：Core Web Vitals 三项指标与"良好"阈值？  
  **A**：**LCP**（最大内容绘制）≤ **2.5s**，衡量加载速度；**INP**（交互到下次绘制）≤ **200ms**，衡量交互响应（已取代 FID）；**CLS**（累积布局偏移）≤ **0.1**，衡量视觉稳定性。按页面访问量的 **P75** 分位评估，Google 将其纳入搜索排名因子。[详细解析](../by-domain/27-performance.md#FB-27-CO-B-002)
- **Q**：FCP、TTFB、LCP、TBT 分别衡量什么？  
  **A**：TTFB：发出请求到收到**首字节**的时间，反映网络与服务端速度（良好 ≤ 800ms）。FCP：首个内容（文本/图片）绘制。LCP：视口内**最大**内容绘制完成。TBT：总阻塞时间（长任务超过 50ms 的部分累加），实验室指标，近似反映 INP。性能漏斗：TTFB → FCP → LCP → 可交互。[详细解析](../by-domain/27-performance.md#FB-27-CO-B-003)
- **Q**：什么是 RAIL 模型？  
  **A**：以用户感知为中心的性能模型：**R**esponse（输入响应 < 100ms，现由 INP 取代）、**A**nimation（每帧 < 16ms，即 60fps；JS 预算约 10ms）、**I**dle（空闲任务分片 < 50ms，让出主线程）、**L**oad（首屏 1s 内可交互为目标）。指导优化按用户场景定预算而非盲目压缩。[详细解析](../by-domain/27-performance.md#FB-27-CO-B-001)
- **Q**：Lab 数据（实验室）与 Field 数据（RUM）的区别与适用场景？  
  **A**：Lab：受控环境采集（Lighthouse、WebPageTest），可复现、便于诊断定位，但不代表真实用户。Field/RUM：真实用户上报（PerformanceObserver + 埋点、CrUX），反映真实分布（P75），用于监控与定级。方法：Lab 做归因与回归验证，RUM 做监控告警与目标度量，二者结合闭环。[详细解析](../by-domain/27-performance.md#FB-27-CO-P-005)

## 指标优化套路

- **Q**：LCP 的优化套路？  
  **A**：LCP 慢按"四个子阶段"拆解：TTFB（CDN、缓存、SSR）、资源发现延迟（LCP 图 `<img>` 勿懒加载，用 `fetchpriority="high"` + preload）、资源加载时长（压缩、WebP/AVIF、CDN）、渲染阻塞（去阻塞 JS/CSS、内联关键 CSS）。LCP 元素多为首屏大图或标题文本。[详细解析](../by-domain/27-performance.md#FB-27-PE-A-001)
- **Q**：CLS 的优化套路？  
  **A**：口诀"占位、预留、少插嘴"：① 图片/视频显式 `width/height` 或 `aspect-ratio`；② 广告/嵌入内容预留固定容器；③ 字体用 `font-display: swap` 配合 size-adjust 减少换字体位移；④ 不在已有内容上方动态插入 DOM；⑤ 动画只用 transform 不改布局属性。[详细解析](../by-domain/27-performance.md#FB-27-PE-A-002)
- **Q**：INP 的优化套路？  
  **A**：INP = 输入延迟 + 处理耗时 + 渲染延迟。优化：① 拆分长任务（>50ms），用 `scheduler.yield`/setTimeout 让出主线程；② 事件回调里只做必要工作，非紧急更新延后（React 用 useTransition）；③ 减少 DOM 规模与重排；④ 用 PerformanceObserver（event 类型）定位慢交互。[详细解析](../by-domain/27-performance.md#FB-27-PE-A-003)

## 资源与加载优化

- **Q**：preload、prefetch、preconnect 的区别？  
  **A**：`preload`：高优先级预加载**当前页面**马上要用但发现晚的资源（字体、LCP 图、关键 JS），需 `as` 属性。`prefetch`：低优先级预取**下一页面**可能用的资源，闲时下载进缓存。`preconnect`：提前对目标域完成 DNS+TCP+TLS（省约 100-300ms），用于关键第三方域。还有 `dns-prefetch`（只做 DNS，更廉价）。[详细解析](../by-domain/27-performance.md#FB-27-SC-A-006)
- **Q**：图片优化的常用手段？  
  **A**：① 格式：WebP/AVIF 替代 PNG/JPEG（体积降 30-70%）；② 尺寸：响应式 `srcset/sizes`，不加载超尺寸图；③ 懒加载：原生 `loading="lazy"` 或 IntersectionObserver（**首屏 LCP 图除外**）；④ 占位：LQIP/骨架 + 显式宽高防 CLS；⑤ 雪碧图已基本被 SVG symbol/iconfont 与 HTTP/2 多路复用取代。[详细解析](../by-domain/27-performance.md#FB-27-CO-B-008)
- **Q**：代码分割（Code Splitting）的好处与实现方式？  
  **A**：把单一大 bundle 拆成按需加载的 chunk，降低首屏 JS 体积（JS 解析执行是主线程大敌）。实现：入口分割（多页）、动态 `import()`（路由级懒加载最常用）、splitChunks/cacheGroups 抽公共依赖与 vendor。配合 preload/prefetch 消除瀑布。注意过度分割会增加请求数与缓存碎片。[详细解析](../by-domain/27-performance.md#FB-27-CO-B-006)
- **Q**：懒加载与预加载的区别？  
  **A**：懒加载：资源**推迟**到需要时才加载（图片进视口、路由切换、交互触发），省首屏带宽；预加载：资源**提前**在空闲时准备好（preload/prefetch、路由 hover 预取），省后续等待。二者互补：首屏之外懒加载，下一步可能用的预加载；LCP 等关键资源既不懒加载也不过度预加载。[详细解析](../by-domain/27-performance.md#FB-27-CO-B-011)
- **Q**：HTTP 缓存策略怎么设计？强缓存与协商缓存的分工？  
  **A**：带内容 hash 的静态资源（JS/CSS/图片）：`Cache-Control: max-age=31536000, immutable` 长缓存，内容变 → 文件名变 → 自然失效。HTML 入口：`no-cache`（每次协商，命中返回 304），保证及时拿到新版本引用新 hash。接口数据：按需 `no-store` 或短 max-age。口诀"HTML 协商、静态强缓存、hash 做桥梁"。[详细解析](../by-domain/27-performance.md#FB-27-CO-B-007)
- **Q**：字体加载优化：FOUT、FOIT、FOF 分别是什么？  
  **A**：FOIT：字体加载完成前文字**不可见**（默认行为，最长约 3s 阻塞）；FOUT：先用后备字体显示、字体就绪后**替换**（有闪烁/位移）；FOF（`font-display: fallback`/`optional`）：折中。推荐 `font-display: swap` + 字体子集化 + woff2 + preload 关键字体，兼顾速度与位移。[详细解析](../by-domain/27-performance.md#FB-27-PE-P-007)

## 渲染与运行时

- **Q**：什么是虚拟列表？实现原理？  
  **A**：长列表只渲染视口内 + 缓冲区的几十项，用总高度撑出滚动条，滚动时按 scrollTop 计算起始索引、复用 DOM 更新内容。要点：固定行高最简（offset = index × height）；不定高需预估高度 + 实测回写缓存。配合 transform 定位、key 复用、IntersectionObserver 可做曝光。[详细解析](../by-domain/27-performance.md#FB-27-CO-A-011)
- **Q**：什么是长任务（Long Task）？如何检测与拆分？  
  **A**：主线程连续执行超过 **50ms** 的任务，期间无法响应输入与渲染。检测：DevTools Performance 红色角标、PerformanceObserver 监听 `longtask`、RUM 上报。拆分：`setTimeout(0)`/`scheduler.yield()` 切片让出、`requestIdleCallback` 处理低优先级任务、重计算移入 Web Worker、时间切片渲染大数据。[详细解析](../by-domain/27-performance.md#FB-27-PE-P-013)
- **Q**：防抖（debounce）与节流（throttle）的区别与场景？  
  **A**：防抖：事件停止触发 **n 毫秒后**才执行一次（输入联想、resize 结束、按钮防重复提交）；节流：固定间隔**最多执行一次**（scroll 监听、鼠标移动、上报埋点）。实现：防抖用定时器清空重排；节流用时间戳或定时器锁。注意 leading/trailing 触发时机与取消失效。[详细解析](../by-domain/27-performance.md#FB-27-SC-A-007)
- **Q**：前端内存泄漏的常见原因与排查方法？  
  **A**：常见原因：未清除的定时器与事件监听、闭包持有大对象、脱离 DOM 仍被引用（detached nodes）、全局缓存无淘汰、console.log 引用大对象。排查：DevTools Memory 拍**堆快照对比**（操作前后 diff）、Allocation Timeline 看增长曲线、Performance Monitor 观察节点数，确认泄漏后按 Retainers 链定位引用源。[详细解析](../by-domain/27-performance.md#FB-27-PE-P-003)

## 架构与工程

- **Q**：SSR、SSG、ISR 的区别与适用场景？  
  **A**：SSR：每次请求服务端渲染，内容实时但 TTFB 高、服务器有压力，适合个性化/实时页面。SSG：构建时生成静态 HTML，TTFB 极快、走 CDN，适合内容稳定的站点。ISR：SSG + 按秒级 revalidate 后台再生，兼顾新鲜度与性能（Next.js）。CSR 首屏慢但交互重应用可接受， Islands/Streaming SSR 是更细的折中。[详细解析](../by-domain/27-performance.md#FB-27-CO-A-008)
- **Q**：SPA、MPA、Islands 架构在性能上的优劣？  
  **A**：SPA：首屏重（大包 + 客户端渲染）、后续导航快，适合高交互应用。MPA：每页独立 HTML 首屏快、可缓存，但整页刷新体验割裂。Islands（孤岛）：静态 HTML 为主 + 局部组件"注水"（Astro/Qwik），JS 体积最小，适合内容为主、交互为辅的页面。选型看内容/交互比与团队成本。[详细解析](../by-domain/27-performance.md#FB-27-CP-R-007)
- **Q**：Service Worker 有哪些缓存策略？如何选择？  
  **A**：Cache First（静态 hash 资源，最快但可能旧）、Network First（接口/实时数据，离线兜底缓存）、Stale-While-Revalidate（先给缓存同时后台更新，体验与新鲜度兼顾，页面资源常用）、Network Only / Cache Only（特殊场景）。更新陷阱：SW 自身按字节比对更新，注意 skipWaiting 与版本号管理。[详细解析](../by-domain/27-performance.md#FB-27-EN-P-006)
- **Q**：什么是性能预算（Performance Budget）？如何落地？  
  **A**：为关键指标设定红线，如首屏 JS ≤ 200KB(gzip)、LCP ≤ 2.5s、单请求数 ≤ N。落地：预算写进 CI 门禁（bundlesize、Lighthouse CI 断言），超标即构建失败；配合性能大盘跟踪趋势；新需求评审时评估性能成本。预算要可度量、可执行、有 owner。[详细解析](../by-domain/27-performance.md#FB-27-PE-P-014)
- **Q**：如何用 Lighthouse 做性能诊断与优化闭环？  
  **A**：流程：Lighthouse（或 PSI）跑分 → 看 Opportunities/Diagnostics 定位（图片、阻塞资源、长任务）→ 优化后在 Lab 复测验证 → CI 接 Lighthouse CI 防回归 → RUM 观察真实用户指标变化。注意 Lab 分数波动大，要固定设备与网络节流连跑多次取中位数。[详细解析](../by-domain/27-performance.md#FB-27-EN-A-007)
