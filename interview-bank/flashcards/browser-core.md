# 浏览器核心

> 本文件是 **浏览器核心** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **23** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 渲染管线

- **Q**：从输入 URL 到页面首次渲染，经历哪些主要阶段？  
  **A**：口诀"解析—连接—请求—渲染"：① URL 解析与缓存查找（强缓存命中直接用）；② DNS 解析 → TCP 三次握手 → TLS 握手；③ 发送 HTTP 请求、接收响应；④ HTML 解析成 DOM、CSS 解析成 CSSOM，合并成 Render Tree；⑤ Layout（布局）→ Paint（绘制）→ Composite（合成）上屏。JS 会阻塞 DOM 解析，CSS 阻塞渲染但不阻塞 DOM 解析。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-001)
- **Q**：DOM、CSSOM、Render Tree 三者的关系？  
  **A**：HTML 字节流经解码、分词构建 DOM 树；CSS 构建 CSSOM 树（记录选择器与计算样式）。两者合并成 Render Tree——**只包含可见节点**（`display:none` 不进入，`visibility:hidden` 进入）。Render Tree 再经布局、绘制、合成完成渲染。[详细解析](../by-domain/03-browser.md#FB-03-PE-A-005)
- **Q**：重排（Reflow）、重绘（Repaint）、合成（Composite）的区别？  
  **A**：重排：几何属性（宽高、位置、增删节点）变化，重新计算布局，**代价最大**，必然引发后续重绘与合成。重绘：外观属性（颜色、背景、阴影）变化，跳过布局直接绘制。合成：仅合成层位移/透明度变化（transform、opacity），跳过布局与绘制，由合成器线程完成，**代价最小**。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-003)
- **Q**：哪些 CSS 属性修改只触发合成、哪些触发重排？  
  **A**：仅触发合成：`transform`、`opacity`（配合合成层时）。触发重绘不触发重排：`color`、`background`、`box-shadow`、`visibility`。触发重排：`width/height/margin/padding/top/left`、`font-size`、增删 DOM、`offsetWidth` 等读取布局信息的 API（强制同步布局）。优化动画首选 transform + opacity。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-004)
- **Q**：什么是关键渲染路径（CRP）？如何优化？  
  **A**：CRP = DOM + CSSOM → Render Tree → Layout → Paint 的最短路径。优化方向：减少关键资源数量与体积（内联关键 CSS、压缩）、缩短关键路径长度（`<script defer/async>` 解除 JS 阻塞、`media` 拆分非关键 CSS）、尽早开始请求（preload/preconnect）、减少 DOM 节点深度。[详细解析](../by-domain/03-browser.md#FB-03-CO-A-016)
- **Q**：`<script>` 的 `defer` 和 `async` 有什么区别？  
  **A**：普通 script 阻塞 HTML 解析。`async`：下载不阻塞、下载完**立即执行**（执行时阻塞），顺序不保证，适合独立脚本（统计）。`defer`：下载不阻塞，等 **HTML 解析完成后、DOMContentLoaded 之前**按顺序执行，适合有依赖关系的业务脚本。两者都只对外链脚本有效。[详细解析](../by-domain/03-browser.md#FB-03-CP-B-002)
- **Q**：DOMContentLoaded 与 load 事件的区别？  
  **A**：DOMContentLoaded：HTML 解析完成、DOM 树构建好即触发，**不等**图片、样式表（同步脚本前的 CSS 除外）、iframe。load：页面所有资源（图片、CSS、JS）加载完毕才触发。首屏可交互看 DOMContentLoaded，完整加载看 load。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-019)

## 事件机制

- **Q**：事件传播的三个阶段？执行顺序如何？  
  **A**：捕获（window → 目标）→ 目标 → 冒泡（目标 → window）。`addEventListener(fn, true)` 注册捕获阶段，默认（false）注册冒泡阶段。`event.stopPropagation()` 阻止继续传播；`event.target` 是真实触发源，`event.currentTarget` 是当前绑定监听的节点。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-005)
- **Q**：什么是事件委托？适合哪些场景？  
  **A**：利用冒泡，把子元素监听挂到共同祖先上，用 `event.target`（配合 `closest()`）识别来源。优点：减少监听器内存开销、天然支持动态增删的子元素。注意：`focus/blur/mouseenter` 等不冒泡（focus 可用捕获阶段委托）；`stopPropagation` 会破坏委托。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-006)
- **Q**：浏览器事件循环中宏任务和微任务的区别？  
  **A**：宏任务：script 整体、setTimeout/setInterval、I/O、setImmediate（Node）；微任务：Promise.then/catch/finally、queueMicrotask、MutationObserver。规则：每执行完**一个**宏任务，清空**全部**微任务，然后（浏览器）进行一次渲染，再取下一个宏任务。微任务递归注册会饿死渲染。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-007)
- **Q**：requestAnimationFrame 和 setTimeout 做动画的区别？  
  **A**：rAF 由浏览器在**每帧渲染前**调用，与屏幕刷新率（通常 60Hz，约 16.7ms）对齐，帧率稳定不丢帧，页面不可见时自动暂停省电；回调内可拿到高精度时间戳。setTimeout 依赖事件循环，最小延迟约 4ms（嵌套超过 5 层后），容易与渲染错位造成掉帧，后台标签页被节流。动画一律用 rAF。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-013)

## 存储与跨域

- **Q**：Cookie、localStorage、sessionStorage 有何区别？  
  **A**：Cookie：约 4KB，每次请求**自动携带**（影响性能），可设过期时间、HttpOnly/Secure/SameSite，用于会话凭证。localStorage：约 5MB，持久保存、同源共享、不随请求发送，适合长期缓存。sessionStorage：约 5MB，仅当前标签页会话有效，关闭即清。三者都受同源策略限制；local/sessionStorage 可被 JS 读取，存敏感信息有 XSS 风险。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-008)
- **Q**：什么是同源策略？它限制了什么？  
  **A**：同源 = 协议 + 域名 + 端口三者完全一致。限制：跨源的 XHR/fetch 响应读取、DOM 访问（iframe.contentWindow）、存储读取（Cookie/localStorage/IndexedDB）。**不限制**：`<script>`、`<img>`、`<link>` 等标签的跨源加载（CSRF 与 JSONP 的根源之一）。跨域方案：CORS、JSONP、postMessage、代理、document.domain（已废弃）。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-009)
- **Q**：CORS 的工作原理？什么是简单请求和预检请求？  
  **A**：浏览器对跨域请求加 `Origin` 头，服务器用 `Access-Control-Allow-Origin` 等响应头授权。简单请求（GET/POST/HEAD + 限定头部与 Content-Type）直接发送；非简单请求（PUT/DELETE、自定义头、application/json）先发 **OPTIONS 预检**，预检通过（204 + CORS 头）才发真实请求。带 Cookie 需 `Access-Control-Allow-Credentials: true` 且 Allow-Origin 不能为 `*`。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-010)
- **Q**：浏览器标签页之间有哪些通信方式？  
  **A**：① `localStorage` + `storage` 事件（同源、最常用）；② `BroadcastChannel`（同源、双向、API 简洁）；③ `SharedWorker`（共享线程）；④ `postMessage`（跨源窗口/iframe）；⑤ Service Worker 中转；⑥ IndexedDB/Cookie 轮询（兜底）。选型：同首选 BroadcastChannel，跨源用 postMessage 并校验 origin。[详细解析](../by-domain/03-browser.md#FB-03-CO-A-014)

## 缓存与加载

- **Q**：强缓存和协商缓存分别由哪些 HTTP 头控制？  
  **A**：强缓存（不发请求，200 from cache）：`Cache-Control: max-age=秒`（优先级高，no-cache 跳过强缓存、no-store 完全禁缓存）、`Expires`（绝对时间，已过时）。协商缓存（发请求验证，命中返回 304）：`ETag`（内容指纹，优先）+ 请求头 `If-None-Match`；`Last-Modified` + `If-Modified-Since`（秒级精度）。HTML 用 no-cache + 协商，静态资源用 max-age 长缓存 + 文件名 hash。[详细解析](../by-domain/03-browser.md#FB-03-PE-B-001)
- **Q**：Service Worker 的生命周期是怎样的？  
  **A**：注册（`navigator.serviceWorker.register`）→ 安装（install，通常在此预缓存静态资源）→ 激活（activate，清理旧缓存）；若已有旧 SW 在控制页面，新 SW 进入 **waiting** 状态，等所有页面关闭后激活（可用 `skipWaiting` + `clients.claim` 强制接管）。SW 运行在独立线程，可拦截 fetch 实现离线缓存与自定义缓存策略。[详细解析](../by-domain/03-browser.md#FB-03-CO-A-002)

## 进程、线程与合成

- **Q**：浏览器主要有哪些进程？各自职责？  
  **A**：浏览器主进程（UI、导航、存储、网络协调）、渲染进程（每个站点/标签一个，执行 HTML/CSS/JS 与渲染，沙箱隔离）、GPU 进程（合成与光栅加速）、网络进程、插件进程。多进程架构保证单页崩溃不影响全局、配合站点隔离提升安全。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-014)
- **Q**：渲染进程内部有哪些主要线程？  
  **A**：主线程（JS 执行、DOM/CSSOM 构建、布局、绘制——JS 与渲染互斥）、合成器线程（Compositor，处理滚动与合成层）、光栅线程池（Raster，生成位图）、Worker 线程（Web Worker/Service Worker）。长任务阻塞主线程会同时卡住渲染与输入响应。[详细解析](../by-domain/03-browser.md#FB-03-CO-A-006)
- **Q**：什么是合成层（Compositing Layer）？如何触发？  
  **A**：满足条件的元素被提升为独立图层，交给 GPU 单独光栅与合成，变化时无需重排重绘。常见触发：`transform: translateZ(0)`/`will-change: transform`、`opacity` 动画、`<video>`、3D transform、`position: fixed`（部分场景）。收益是动画流畅，代价是显存占用——不要无脑给所有元素加 `will-change`。[详细解析](../by-domain/03-browser.md#FB-03-CO-A-001)
- **Q**：为什么 transform 和 opacity 动画比 top/left 性能好？  
  **A**：top/left 改变几何属性 → 触发 Layout → Paint → Composite 全流程，每帧都在主线程重算布局。transform/opacity 只影响合成阶段，已提升为合成层后由合成器线程/GPU 直接处理，**跳过主线程**的布局与绘制，即使主线程繁忙动画也不卡。[详细解析](../by-domain/03-browser.md#FB-03-PE-P-001)
- **Q**：什么是布局抖动（Layout Thrashing）？如何避免？  
  **A**：在循环中交替"读布局信息（offsetWidth/getBoundingClientRect）→ 写样式"，每次读后写都迫使浏览器丢弃缓存布局、强制同步重排，性能雪崩。避免：读写分离（先批量读、再批量写）、用 transform 替代位置属性、把读写放入 rAF、批量 DOM 操作用 DocumentFragment。[详细解析](../by-domain/03-browser.md#FB-03-CO-A-007)
- **Q**：Intersection Observer 的原理与典型场景？  
  **A**：浏览器原生异步观察目标元素与视口（或指定祖先）的交叉比例，回调在阈值跨越时触发，替代 scroll 事件 + getBoundingClientRect 的高频同步计算（不阻塞主线程）。典型场景：图片懒加载、无限滚动、曝光埋点、吸顶导航。[详细解析](../by-domain/03-browser.md#FB-03-CO-B-018)
