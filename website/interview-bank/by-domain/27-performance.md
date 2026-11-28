# 性能工程 面试题

> 本题库共收录 **92** 道面试题（基础 14 / 进阶 36 / 深入 26 / 架构 16）。
> 本文件收录前端性能工程相关面试题，目标题量 30 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、性能优化题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（11 道）{#basic}

<a id="FB-27-CO-B-001"></a>
### FB-27-CO-B-001：什么是 RAIL 模型？它如何指导前端性能优化？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：performance、performance-optimization
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 RAIL 模型的四个维度，并说明它在前端性能优化中的指导意义。

**参考答案**：

RAIL 是 Google 提出的以用户为中心的性能模型，四个字母分别代表：

| 维度 | 英文 | 目标 | 说明 |
|------|------|------|------|
| R | Response | 用户输入后 100ms 内得到响应 | 按钮点击、菜单展开等交互应在 100ms 内完成，给用户“即时”感 |
| A | Animation | 每帧在 16ms 内完成 | 保证 60fps，每帧留给 JavaScript 约 10-12ms |
| I | Idle | 最大化利用空闲时间 | 将非关键工作拆分为 50ms 以内的任务块，避免阻塞主线程 |
| L | Load | 首屏内容在 1s 内呈现 | 关键渲染路径优先，非关键资源延后加载 |

指导意义：
- **以用户感知为核心**，不只是追求某个绝对数值。
- **Response** 约束交互延迟，要求事件处理轻量、避免长任务。
- **Animation** 要求避免布局抖动和强制同步布局，优先使用 `transform` / `opacity`。
- **Idle** 鼓励拆分任务、使用 `requestIdleCallback` 或 Scheduler 调度低优先级工作。
- **Load** 关注关键资源优先级、首字节时间（TTFB）和最大内容绘制（LCP）。

最佳实践：
- 把用户输入响应控制在 100ms 内，复杂操作可先做乐观 UI 更新。
- 动画使用 `requestAnimationFrame`，避免在滚动时读取 `offsetHeight` 等会触发重排的属性。
- 长任务拆分为多个小于 50ms 的微任务或 `setTimeout`/`postMessage` 切片。

**评分维度**：
- 能准确说出 RAIL 四个字母含义（40%）
- 能说明每个维度对应的时间目标与场景（30%）
- 能结合优化实践举例（30%）

**常见错误**：
- 把 RAIL 和 Core Web Vitals 混为一谈。
- 只背出四个单词，无法联系实际优化手段。
- 认为 100ms/16ms/1s 是独立指标，忽略它们之间的权衡。

**延伸追问**：
- RAIL 与 Core Web Vitals 有什么关系和区别？
- 如果一个动画必须读取布局，如何降低对 60fps 的影响？

**相关题目**：
- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)

**参考资源**：
- [web.dev - Measure performance with the RAIL model](https://web.dev/articles/rail)
- [Google Chrome Developers - RAIL](https://developers.google.com/web/fundamentals/performance/rail)

**口头回答版**：
> RAIL 是 Google 提出的性能模型，四个字母分别代表 Response、Animation、Idle、Load。Response 是用户操作后 100 毫秒内要有反馈；Animation 要求每帧 16 毫秒以内，保证 60 帧；Idle 是把不重要的事情拆成 50 毫秒以内的小任务，在空闲时做；Load 是首屏内容尽量在 1 秒内出来。它的核心是以用户感知为中心，指导我们把优化精力放在真正影响体验的地方，比如交互响应、动画流畅度、主线程别阻塞、首屏加载快。

---

<a id="FB-27-CO-B-002"></a>
### FB-27-CO-B-002：什么是 Core Web Vitals？LCP、INP、CLS 分别衡量什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：core-web-vitals、performance
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Core Web Vitals 的组成，分别说明 LCP、INP、CLS 的含义、阈值以及优化方向。

**参考答案**：

Core Web Vitals 是 Google 提出的一组衡量真实用户体验的核心指标，包含三个维度：

| 指标 | 含义 | 目标阈值（75 分位） | 优化方向 |
|------|------|---------------------|---------|
| **LCP**（Largest Contentful Paint） | 最大内容绘制时间 | ≤2.5s 良好，>4s 差 | 优化首屏关键资源加载速度 |
| **INP**（Interaction to Next Paint） | 交互到下一次绘制的时间 | ≤200ms 良好，>500ms 差 | 减少交互处理时长，避免长任务阻塞主线程 |
| **CLS**（Cumulative Layout Shift） | 累计布局偏移 | ≤0.1 良好，>0.25 差 | 避免内容跳动，为图片/字体/广告预留空间 |

补充说明：
- LCP 元素通常是首屏最大的图片、视频海报或块级文本节点。
- INP 在 2024 年 3 月正式取代 FID（First Input Delay），关注整个页面生命周期内的最差交互。
- CLS 只计算视口内可见元素的意外位移，用户滚动导致的正常位置变化不计入。

三者关系：
- LCP 衡量**加载性能**；INP 衡量**交互响应性**；CLS 衡量**视觉稳定性**。
- 它们共同描述用户在页面加载和使用过程中的“快、顺、稳”体验。

**评分维度**：
- 能准确说出三个指标名称和含义（40%）
- 能说出良好/差的阈值（30%）
- 能给出对应的优化方向（30%）

**常见错误**：
- 把 FID 和 INP 混淆，或不知道 INP 已取代 FID。
- 认为 CLS 数值越大越好（实际是越小越好）。
- 忽略指标的 75 分位统计方式。

**延伸追问**：
- LCP 元素可能是哪些 DOM 节点？如何确定当前页面的 LCP 元素？
- INP 和 TTI、TBT 有什么区别？

**相关题目**：
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)
- [FB-27-PE-A-002 如何优化 CLS](#FB-27-PE-A-002)
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)

**参考资源**：
- [web.dev - Core Web Vitals](https://web.dev/articles/vitals)
- [web.dev - LCP](https://web.dev/articles/lcp)
- [web.dev - INP](https://web.dev/articles/inp)
- [web.dev - CLS](https://web.dev/articles/cls)

**口头回答版**：
> Core Web Vitals 是 Google 用来衡量真实用户体验的三个核心指标。第一个是 LCP，最大内容绘制时间，看首屏最大元素多久能渲染出来，目标 2.5 秒以内；第二个是 INP，交互到下一次绘制的时间，看用户点击后多久页面有反应，目标 200 毫秒以内，它已经取代了原来的 FID；第三个是 CLS，累计布局偏移，看页面元素有没有乱跳，目标 0.1 以内。它们分别对应加载快、交互顺、视觉稳。

---

<a id="FB-27-CO-B-003"></a>
### FB-27-CO-B-003：FCP、TTFB、LCP、TBT 有什么区别？它们分别在性能漏斗的哪个阶段？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：core-web-vitals、performance、network-request
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 FCP、TTFB、LCP、TBT 四个指标的含义，并说明它们在页面加载过程中的先后顺序和诊断价值。

**参考答案**：

四个指标分别衡量加载漏斗的不同阶段：

| 指标 | 含义 | 典型目标 | 所处阶段 |
|------|------|---------|---------|
| **TTFB**（Time to First Byte） | 浏览器收到第一个字节的时间 | ≤600ms | 网络 + 服务端响应 |
| **FCP**（First Contentful Paint） | 第一个文本或图像渲染到屏幕 | ≤1.8s | 首次内容绘制 |
| **LCP**（Largest Contentful Paint） | 最大内容元素渲染完成 | ≤2.5s | 主要内容可见 |
| **TBT**（Total Blocking Time） | FCP 到 TTI 之间主线程被阻塞超过 50ms 的任务累计时间 | ≤200ms | 交互就绪前 |

加载顺序：

```text
TTFB → FCP → LCP → TTI (包含 TBT 评估区间)
```

诊断价值：
- **TTFB 高**：通常是 DNS、TLS、重定向、服务端处理或 CDN 边缘缓存问题。
- **FCP 高**：HTML、关键 CSS/JS 阻塞渲染，或关键资源下载慢。
- **LCP 高**：首屏大图、字体、视频海报未优化，或资源请求链过长。
- **TBT 高**：JavaScript 执行占用主线程，需要拆分长任务、延迟非关键脚本。

**评分维度**：
- 能区分四个指标的含义（40%）
- 能说明它们在加载漏斗中的先后顺序（30%）
- 能根据指标异常定位问题阶段（30%）

**常见错误**：
- 把 FCP 和 LCP 当成同一个指标。
- 认为 TTFB 只和服务器有关，忽略网络链路。
- 忽略 TBT 与 INP 的关联：TBT 是实验室指标，INP 是真实用户交互指标。

**延伸追问**：
- 如果 TTFB 正常但 LCP 差，可能是什么原因？
- TBT 和 INP 的关系是什么？

**相关题目**：
- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)

**参考资源**：
- [web.dev - FCP](https://web.dev/articles/fcp)
- [web.dev - TTFB](https://web.dev/articles/ttfb)
- [web.dev - TBT](https://web.dev/articles/tbt)

**口头回答版**：
> 这四个指标是页面加载不同阶段的时间。TTFB 是浏览器收到第一个字节的时间，反映网络和服务端；FCP 是第一个内容画出来；LCP 是最大内容画出来；TBT 是首次绘制到可交互期间，主线程被长任务阻塞的总时间。顺序是 TTFB 最早，然后 FCP，然后 LCP，最后看 TTI 和 TBT。它们能帮我们定位问题：TTFB 高看网络和服务器，LCP 高看首屏大图，TBT 高看 JS 执行。

---

<a id="FB-27-CO-B-004"></a>
### FB-27-CO-B-004：重排（Reflow）和重绘（Repaint）有什么区别？如何减少它们？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：reflow-repaint、rendering、performance-optimization
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释浏览器渲染过程中的重排和重绘，说明它们的触发原因、性能差异以及优化手段。

**参考答案**：

浏览器渲染流程大致为：

```text
JavaScript → Style → Layout → Paint → Composite
```

- **重排（Reflow / Layout）**：当元素的几何属性（尺寸、位置）发生变化时，浏览器需要重新计算布局。它会影响后续元素的布局，代价高。
- **重绘（Repaint）**：当元素外观属性（颜色、背景、阴影）变化但不影响布局时，浏览器只需重新绘制该元素。代价低于重排，但仍需避免大面积重绘。

触发重排的常见属性：

```text
width、height、top、left、margin、padding、border、font-size、display、offsetWidth/Height（读取强制同步布局）
```

触发重绘的常见属性：

```text
color、background-color、box-shadow、border-radius、visibility
```

优化手段：
1. **批量读写**：先统一读取布局属性，再统一修改，避免强制同步布局（forced synchronous layout）。
2. **使用 transform / opacity**：它们只触发合成层（Composite），不触发重排重绘。
3. **离线修改**：使用 `documentFragment`、克隆节点修改后替换、或 `display: none` 修改再显示。
4. **CSS 选择器优化**：避免过深层级和复杂选择器，减少样式计算时间。
5. **使用 will-change / contain**：提示浏览器创建合成层或限制布局影响范围。

**评分维度**：
- 能清楚区分重排和重绘（40%）
- 能列举触发两者的典型 CSS 属性（30%）
- 能给出 3 种以上优化手段（30%）

**常见错误**：
- 认为所有 CSS 属性变化都会触发重排。
- 忽略“强制同步布局”的危害，在循环中反复读写布局属性。
- 滥用 `will-change`，导致 GPU 内存暴涨。

**延伸追问**：
- 什么是强制同步布局（Forced Reflow）？举一个循环中的例子。
- `transform: translateZ(0)` 为什么能提升性能？

**相关题目**：
- [FB-27-PE-P-001 浏览器渲染管线与合成层优化](#FB-27-PE-P-001)
- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)

**参考资源**：
- [web.dev - Avoid large, complex layouts and layout thrashing](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing)
- [MDN - Contain](https://developer.mozilla.org/en-US/docs/Web/CSS/contain)

**口头回答版**：
> 重排是元素的几何信息变了，浏览器要重新算布局，比如改 width、height、margin；重绘是外观变了但布局没变，比如改颜色、背景。重排比重绘更耗性能。优化的话，批量读写布局属性，不要在循环里读一次写一次；动画尽量用 transform 和 opacity，它们只走合成层；复杂修改可以先 display:none 改完再显示；还可以用 will-change 或者 contain 做限制。

---

<a id="FB-27-CO-B-005"></a>
### FB-27-CO-B-005：什么是懒加载（Lazy Loading）？图片懒加载有哪些实现方式？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：lazy-loading、performance-optimization、static-assets
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释懒加载的概念，并说明图片懒加载的几种实现方式及其优缺点。

**参考答案**：

懒加载是指**延迟加载非关键资源**，直到它们即将进入视口或用户需要时才加载。它能减少首屏请求量、节省带宽、提升 LCP 和整体加载速度。

实现方式：

1. **原生 `loading="lazy"`**（最推荐，现代浏览器支持）：

```html
<img src="hero.jpg" alt="首屏图" />
<img src="below-fold.jpg" loading="lazy" alt="非首屏图" />
```

优点：零 JS、浏览器自动管理、与 fetchpriority 配合良好。
缺点：旧浏览器不支持，需要 polyfill 或降级。

2. **Intersection Observer API**：

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      observer.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
```

优点：性能优于滚动监听，支持 root margin 可提前加载。
缺点：需要 JavaScript，首屏内的图片应直接加载。

3. **滚动事件 + 节流（旧方案）**：

```javascript
function lazyLoad() {
  const images = document.querySelectorAll('img[data-src]');
  images.forEach(img => {
    const rect = img.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      img.src = img.dataset.src;
    }
  });
}
window.addEventListener('scroll', throttle(lazyLoad, 200));
```

缺点：scroll 事件在主线程运行，频繁触发会阻塞，已不推荐。

最佳实践：
- 首屏关键图片不要使用懒加载，避免影响 LCP。
- 为图片设置 `width`/`height` 或 `aspect-ratio`，减少 CLS。
- 可结合 `loading="lazy"` 与 `decoding="async"` 进一步降低解码开销。

**评分维度**：
- 能解释懒加载的概念和价值（30%）
- 能说清原生 lazy 和 Intersection Observer 两种方案（40%）
- 能指出首屏图片不应懒加载等最佳实践（30%）

**常见错误**：
- 所有图片都加 `loading="lazy"`，包括首屏大图。
- 懒加载时未预留尺寸，导致 CLS 飙升。
- 在滚动事件中不做节流，造成卡顿。

**延伸追问**：
- 如何为懒加载图片预留空间以避免 CLS？
- 除了图片，还有哪些资源适合懒加载？

**相关题目**：
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)
- [FB-27-PE-A-002 如何优化 CLS](#FB-27-PE-A-002)

**参考资源**：
- [web.dev - Lazy loading images](https://web.dev/articles/lazy-loading-images)
- [MDN - Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API)

**口头回答版**：
> 懒加载就是等资源快要进到视口才加载，不是一开始就把所有资源都请求下来。图片懒加载最常用的方式是原生 loading="lazy"，现代浏览器都支持，最简单；另一种是 Intersection Observer API，用 JS 监听图片是否进入视口再换 src。不要用 scroll 事件去算，性能不好。要注意首屏大图不要懒加载，否则会影响 LCP；还要给图片预留宽高，不然加载后页面会跳，影响 CLS。

---

<a id="FB-27-CO-B-006"></a>
### FB-27-CO-B-006：什么是代码分割（Code Splitting）？前端有哪些实现方式？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：lazy-loading、webpack、performance-optimization、frontend-engineering
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释代码分割的概念，说明它解决什么问题，以及在前端工程中的常见实现方式。

**参考答案**：

代码分割是指将一个大的 JavaScript bundle 拆分成多个小文件，按需加载或并行加载，从而减少首屏需要下载和执行的代码量。

解决的问题：
- 首屏 JS 体积过大，导致下载和执行时间变长。
- 用户访问某些页面时，却加载了永远不会用到的代码。
- 缓存命中率低，任何代码改动都导致整个 bundle 缓存失效。

常见实现方式：

1. **按路由分割（Route-based Splitting）**：

```javascript
// React 示例
const Dashboard = React.lazy(() => import('./Dashboard'));

function App() {
  return (
    <Suspense fallback={<Spinner />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Suspense>
  );
}
```

2. **按组件/功能分割（Component-based Splitting）**：

```javascript
const HeavyChart = React.lazy(() => import('./HeavyChart'));
```

3. **构建工具自动分割**：

```javascript
// Vite/Webpack 配置 splitChunks
// Webpack
optimization: {
  splitChunks: {
    chunks: 'all',
    cacheGroups: {
      vendor: { test: /[\\/]node_modules[\\/]/, name: 'vendors', chunks: 'all' }
    }
  }
}
```

4. **预加载关键分片**：

```html
<link rel="prefetch" href="/chunk-about.js" />
<link rel="preload" as="script" href="/chunk-home.js" />
```

最佳实践：
- 路由级分割是最安全的起点，收益明显。
- 不要过度拆分，过多的 HTTP/2 请求和小文件也会增加开销。
- 结合 `webpackPreload` / `webpackPrefetch` 注释控制资源优先级。

**评分维度**：
- 能说明代码分割解决的问题（30%）
- 能列举 3 种以上实现方式（40%）
- 能提到预加载、缓存、避免过度拆分等最佳实践（30%）

**常见错误**：
- 认为代码分割只适用于路由。
- 拆分过细，导致请求数量爆炸。
- 忘记处理异步加载的 loading 和错误边界。

**延伸追问**：
- 代码分割后如何优化 Webpack/Vite 的 chunk 策略？
- 异步组件加载失败如何处理？

**相关题目**：
- [FB-27-SC-A-006 预加载、预取、预连接](#FB-27-SC-A-006)
- [FB-27-CO-A-008 SSR、SSG、ISR 对比](#FB-27-CO-A-008)

**参考资源**：
- [web.dev - Reduce JavaScript payloads with code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting)
- [React 官方文档 - Code Splitting](https://react.dev/reference/react/lazy)

**口头回答版**：
> 代码分割就是把一个大 JS 文件拆成多个小文件，按需加载。主要解决首屏 JS 太大、下载执行慢的问题。常见做法有按路由分割，比如 React.lazy 配合 Suspense；按组件分割，把很重的组件单独拆出去；构建工具里配 splitChunks，把 node_modules 单独打包。还可以用 preload 或 prefetch 控制加载时机。要注意别拆太碎，不然请求太多也慢。

---

<a id="FB-27-CO-B-007"></a>
### FB-27-CO-B-007：HTTP 缓存策略有哪些？强缓存和协商缓存的区别是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：cache-strategy、strong-cache、negotiated-cache、performance-optimization
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 HTTP 缓存中的强缓存和协商缓存机制，包括相关头部字段、判断流程和适用场景。

**参考答案**：

HTTP 缓存分为强缓存和协商缓存两类：

| 类型 | 触发条件 | 状态码 | 特点 |
|------|---------|--------|------|
| 强缓存 | `Cache-Control` 或 `Expires` 未过期 | 200（from memory/disk cache） | 不发请求到服务器，速度最快 |
| 协商缓存 | 强缓存过期后，带上验证信息询问服务器 | 304 Not Modified | 发请求但只返回头部，不重复下载资源 |

相关头部：

- **强缓存**：
  - `Cache-Control: max-age=31536000`（HTTP/1.1）
  - `Expires: Wed, 21 Oct 2026 07:28:00 GMT`（HTTP/1.0，已不推荐单独使用）

- **协商缓存**：
  - `Last-Modified` + `If-Modified-Since`（时间精度秒级，可能不准确）
  - `ETag` + `If-None-Match`（文件内容哈希，优先级高于 Last-Modified）

浏览器缓存判断流程：

```text
请求资源
  → 是否有 Cache-Control/Expires？
    → 未过期 → 直接使用强缓存（200 from cache）
    → 已过期 → 带上 If-None-Match / If-Modified-Since 发请求
      → 服务器返回 304 → 使用本地缓存
      → 服务器返回 200 + 新资源 → 更新缓存
```

最佳实践：
- 静态资源使用 `Cache-Control: public, max-age=31536000, immutable`，并通过文件名 hash 控制更新。
- HTML 入口文件使用 `no-cache` 或短 max-age，保证更新及时。
- 接口根据业务需要设置合适的 max-age，敏感数据使用 `private, no-store`。

**评分维度**：
- 能区分强缓存和协商缓存（40%）
- 能说出 Cache-Control、ETag、Last-Modified 等头部（30%）
- 能描述浏览器缓存判断流程（30%）

**常见错误**：
- 把 `no-cache` 当成不缓存（实际是需要协商缓存）。
- 把 `no-store` 和 `no-cache` 混淆。
- 静态资源不设置长期缓存，导致重复下载。

**延伸追问**：
- `Cache-Control: no-cache` 和 `no-store` 有什么区别？
- 静态资源文件名加 hash 后，为什么可以设一年强缓存？

**相关题目**：
- [FB-27-EN-P-006 Service Worker 缓存策略](#FB-27-EN-P-006)
- [FB-27-SC-R-005 CDN 与边缘缓存架构](#FB-27-SC-R-005)

**参考资源**：
- [MDN - HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching)
- [web.dev - HTTP cache](https://web.dev/articles/http-cache)

**口头回答版**：
> HTTP 缓存分强缓存和协商缓存。强缓存是浏览器直接看 Cache-Control 或 Expires，没过期就直接用本地缓存，状态码是 200 from cache，不发请求。协商缓存是强缓存过期了，浏览器带上 If-None-Match 或 If-Modified-Since 去问服务器，如果资源没变就返回 304，继续用本地缓存；变了就返回 200 和新资源。Cache-Control 控制强缓存，ETag 和 Last-Modified 控制协商缓存。静态资源一般可以设一年缓存，靠文件名 hash 来更新。

---

<a id="FB-27-CO-B-008"></a>
### FB-27-CO-B-008：图片资源优化有哪些常用手段？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 Performance
**标签**：lazy-loading、core-web-vitals、static-assets、performance-optimization
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举前端图片资源优化的常用手段，并说明它们分别解决什么问题。

**参考答案**：

图片通常占据页面传输体积的最大部分，是 LCP 优化的重点。常用优化手段：

| 手段 | 解决的问题 | 示例 |
|------|-----------|------|
| **选择现代格式** | 减少文件体积 | WebP、AVIF、JPEG XL 替代 JPEG/PNG |
| **响应式图片** | 避免移动端加载过大图片 | `<img srcset="..." sizes="...">` |
| **压缩** | 降低画质可接受范围内的体积 | TinyPNG、Squoosh、构建时自动压缩 |
| **懒加载** | 非首屏图片延迟加载 | `loading="lazy"` |
| **CDN 图片处理** | 动态裁切、格式转换 | `?x-oss-process=image/resize,w_800` |
| **占位图 / 渐进加载** | 提升感知性能 | LQIP、SVG 占位、模糊渐进 |
| **预加载首屏大图** | 加速 LCP | `<link rel="preload" as="image" href="hero.webp">` |

现代格式兼容性处理：

```html
<picture>
  <source srcset="hero.avif" type="image/avif" />
  <source srcset="hero.webp" type="image/webp" />
  <img src="hero.jpg" alt="描述" width="800" height="600" />
</picture>
```

响应式图片：

```html
<img
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1200.jpg 1200w"
  sizes="(max-width: 600px) 400px, (max-width: 1000px) 800px, 1200px"
  src="hero-800.jpg"
  alt="描述"
/>
```

最佳实践：
- 优先使用 WebP，支持 AVIF 的浏览器可再降级。
- 为所有图片设置明确的 width/height，避免 CLS。
- 首屏大图使用 `fetchpriority="high"` 提升优先级。

**评分维度**：
- 能列举 4 种以上图片优化手段（40%）
- 能说明现代格式和响应式图片的实现（30%）
- 能结合 LCP、CLS 说明最佳实践（30%）

**常见错误**：
- 只压缩不转换格式，错失 WebP/AVIF 的体积优势。
- 响应式图片的 `sizes` 写错，导致浏览器选择错误的分辨率。
- 所有图片都预加载，浪费带宽。

**延伸追问**：
- AVIF、WebP、JPEG 在压缩率和解码速度上有什么区别？
- 如何为不同 DPR 设备提供合适的图片？

**相关题目**：
- [FB-27-CO-B-005 懒加载实现](#FB-27-CO-B-005)
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)

**参考资源**：
- [web.dev - Choose the right image format](https://web.dev/articles/choose-the-right-image-format)
- [web.dev - Serve responsive images](https://web.dev/articles/serve-responsive-images)

**口头回答版**：
> 图片优化是前端性能里很重要的一块。常用手段有：用 WebP 或 AVIF 替代 JPEG/PNG；用 srcset 和 sizes 做响应式图片，不同屏幕加载不同尺寸；压缩图片；非首屏图片懒加载；用 CDN 动态裁切和转格式；首屏大图可以 preload。还要给图片设好宽高，避免 CLS。现代格式兼容性可以用 picture 标签做降级。

---

<a id="FB-27-SD-B-001"></a>
### FB-27-SD-B-001：设计一个图片密集型 feed 流的图片加载方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化
**标签**：性能优化、图片懒加载、IntersectionObserver、响应式图片、CDN
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
一个内容社区 App 的信息流页面，一屏有十几张图，用户平均下滑 50 屏。现在页面加载慢、流量消耗大。请设计一套完整的图片加载方案，覆盖懒加载、占位、尺寸与格式优化。

**参考答案**：

1. **需求澄清**
   - 图片尺寸是否已知（服务端能否下发宽高）？决定占位方案。
   - 目标用户的网络与机型分布？决定降级策略。
   - 首屏需要几张图立即可见？首屏图与懒加载图策略不同。

2. **方案设计**
   - **懒加载**：首屏外的图用 IntersectionObserver（或原生 `loading="lazy"`）进入视口前 1-2 屏（rootMargin 预取边距）再加载；不用 scroll 事件轮询。
   - **占位防 CLS**：服务端下发图片宽高，前端用 `aspect-ratio` 或 padding-top 占位盒，图片未加载时布局已稳定；失败时占位盒降级为灰色底 + 重试按钮。
   - **尺寸适配**：CDN 图片服务按容器逻辑尺寸 × devicePixelRatio 动态出图（如 `?w=360`），手机端绝不加载原图。
   - **格式优化**：`<picture>` 或 CDN 自动协商（Accept 头）出 WebP/AVIF，JPEG 兜底。
   - **加载优先级**：首屏前几张图用 `fetchpriority="high"` 或 preload；非首屏图低优先级。
   - **渐进式体验**：先加载模糊小图（LQIP，~1KB）占位，高清图就绪后替换。

3. **取舍**
   - 原生 `loading="lazy"` 零成本但预取边距不可控、低端机滚动快时仍有白屏窗口；IntersectionObserver 可控但要维护观察器生命周期。
   - LQIP 体验好但多一次小图请求；纯色/骨架占位零成本但视觉跳跃大。feed 流图片是主角，选 LQIP。

4. **衡量指标**
   - 首屏 LCP、单会话图片流量消耗、滚动中图片白屏率、CLS。

**评分维度**：
- 懒加载机制（30%）：IO 用法、预取边距、首屏与非首屏差异化
- 占位与稳定性（25%）：宽高下发、防 CLS、失败兜底
- 尺寸与格式优化（25%）：CDN 动态尺寸、WebP/AVIF 协商
- 指标意识（20%）：LCP、流量、白屏率可度量

**常见错误**：
- 监听 scroll 事件里对每张图 `getBoundingClientRect` 且不节流，滚动时主线程被布局计算打满，越优化越卡。
- 图片不写宽高也不占位，图片加载完成后把下方内容顶下去，CLS 爆表，用户点错位置。
- 所有图统一 `loading="lazy"`，首屏主图也被延迟，LCP 反而变差。
- 手机 2 倍屏直接加载服务端 2000px 原图，单图几 MB，流量消耗巨大。

**延伸追问**：
- 如果候选人答对了，可追问：IntersectionObserver 观察几百个图元素时，元素滚出视口后你会做什么？（取消观察、释放资源）
- 如果候选人答错了，可引导：图片还没加载时，浏览器怎么知道给它留多大的位置？

**相关题目**：
- [FB-27-CO-B-005 什么是懒加载（Lazy Loading）？图片懒加载有哪些实现方式？](#FB-27-CO-B-005)
- [FB-27-PE-A-002 如何优化 CLS（Cumulative Layout Shift）？](#FB-27-PE-A-002)

**参考资源**：
- [Intersection Observer API — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Intersection_Observer_API)
- [web.dev — 图片优化](https://web.dev/fast/#optimize-your-images)

**口头回答版**：
> 分四块：懒加载用 IntersectionObserver 加一两屏的 rootMargin 预取，首屏图不用 lazy 反而要 fetchpriority high；占位靠服务端下发宽高加 aspect-ratio 占位盒防 CLS；尺寸用 CDN 按容器宽乘 DPR 动态出图，格式走 picture 或 Accept 协商 WebP/AVIF；体验上加 LQIP 模糊占位。取舍点是原生 lazy 和 IO 的可控性。指标看 LCP、单会话流量和滚动白屏率。
---

<a id="FB-27-SD-B-002"></a>
### FB-27-SD-B-002：设计一个内容站点的静态资源缓存与更新方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化、04 计算机网络
**标签**：性能优化、HTTP 缓存、强缓存、协商缓存、缓存更新、CDN
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
一个内容型网站（新闻/文档类），静态资源（JS/CSS/图片）部署在 CDN。目前每次发版后总有用户看到旧页面或样式错乱。请设计一套缓存策略，既要让静态资源最大化命中缓存，又要保证发版后用户能及时拿到新版本。

**参考答案**：

1. **需求澄清**
   - 发版频率与容忍度：能否接受发版后几分钟内部分用户旧版？
   - 资源是否带内容 hash？构建工具默认支持（webpack/Vite 都带）。
   - 是否有灰度需求？灰度期新旧版本资源要共存。

2. **方案设计（核心原则：HTML 协商缓存 + 静态资源强缓存）**
   - **HTML**：`Cache-Control: no-cache`（每次都协商，配合 ETag）或 `max-age=0`。HTML 是入口，它拿到新版，引用的 hash 资源自然就是新版——这是"先更新入口，再更新资源"的关键。
   - **带 hash 的静态资源**（app.a3f2.js）：`Cache-Control: max-age=31536000, immutable`，内容变 hash 变，天然永久缓存。
   - **不带 hash 的资源**（如 favicon、第三方上传图）：短 max-age + ETag 协商缓存。
   - **CDN 配置**：静态资源长缓存 + 发版时只刷新 HTML 的 CDN 缓存；图片等大资源用 CDN 回源缓存。
   - **发版流程**：先传静态资源（新旧并存，互不覆盖），再切 HTML。顺序反了会出现"新 HTML 引用了还没上传的 hash 资源"的 404 窗口。

3. **取舍**
   - HTML 用 `no-cache` 每次都有协商请求（304 快但有 RTT）；强缓存 HTML 几秒（`max-age=60`）可减少请求但发版生效有延迟。高频发版选 no-cache。
   - Service Worker 可做更强的离线/预缓存，但引入更新复杂度（SW 自身的更新陷阱），内容站非必须不上。

4. **衡量指标**
   - 静态资源缓存命中率、发版后版本一致性错误数（旧 HTML + 新资源的 404）、重复访问的 TTFB。

**评分维度**：
- 缓存策略正确性（40%）：HTML 协商 + hash 资源强缓存的核心组合
- 发版流程（25%）：先资源后 HTML、新旧共存
- 边界场景（20%）：无 hash 资源、CDN 刷新、灰度
- 指标意识（15%）：命中率、版本一致性

**常见错误**：
- HTML 也配了长 max-age 强缓存，发版后用户迟迟拿到旧 HTML，引用旧 hash 资源，白屏且难以自愈。
- 发版时先切 HTML 再传静态资源，新 HTML 引用的新 hash 文件 CDN 上还没有，用户打开 404。
- 静态资源文件名不带 hash，发版靠改 CDN 缓存头，旧缓存不受控，样式错乱随机出现。
- 对所有资源一刀切 `no-cache`，每次访问全量回源，缓存形同虚设，TTFB 居高不下。

**延伸追问**：
- 如果候选人答对了，可追问：灰度发布时 10% 用户走新版本，CDN 层面怎么保证灰度用户的 HTML 和静态资源版本配对？
- 如果候选人答错了，可引导：为什么静态资源可以缓存一年，而 HTML 不行？

**相关题目**：
- [FB-27-CO-B-007 HTTP 缓存策略有哪些？强缓存和协商缓存的区别是什么？](#FB-27-CO-B-007)
- [FB-27-EN-P-006 Service Worker 有哪些缓存策略？如何选择？](#FB-27-EN-P-006)

**参考资源**：
- [MDN — HTTP 缓存](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Caching)
- [web.dev — HTTP 缓存最佳实践](https://web.dev/http-cache/)

**口头回答版**：
> 核心组合是 HTML 协商缓存加 hash 资源强缓存：HTML 配 no-cache 每次协商保证拿到新入口；JS/CSS 带内容 hash 配一年强缓存加 immutable。发版顺序必须先传静态资源再切 HTML，否则新 HTML 引用未上传的资源会 404。不带 hash 的资源用短缓存加 ETag。CDN 上发版只刷 HTML。Service Worker 对内容站非必须，引入要当心 SW 自身的更新陷阱。指标看缓存命中率和发版版本一致性错误数。
---

<a id="FB-27-SD-B-003"></a>
### FB-27-SD-B-003：设计一个中后台系统的代码分割与按需加载方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化、10 构建工具
**标签**：性能优化、代码分割、懒加载、路由分包、构建优化
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
一个 200+ 页面的中后台 React 系统，首屏 bundle 已经到 4MB。请设计代码分割与按需加载方案，说明分包策略、懒加载边界、公共依赖处理。

**参考答案**：

1. **需求澄清**
   - 用户角色分布：普通用户常用哪些菜单？决定首屏必须包含什么。
   - 构建工具与版本：webpack4 的 SplitChunks 与 webpack5/Vite 的配置能力不同。
   - 大依赖清单：echarts、moment、xlsx 这类"巨头"分别被哪些页面用？

2. **方案设计**
   - **路由级分包（第一刀，收益最大）**：每个一级菜单/路由一个 chunk，`React.lazy` + `Suspense` 动态引入，配 loading 骨架与加载失败重试（动态 import 失败自动刷新页面重取）。
   - **公共依赖拆包**：框架运行时（react/react-dom/router）+ UI 库单独打 vendor chunk，长期缓存；echarts、xlsx 等"页面级大依赖"不全局引入，在用到的页面内动态 import。
   - **组件级懒加载（第二刀）**：页面内的低频重组件（弹窗里的图表、高级筛选面板）延迟到交互时加载。
   - **预取策略**：登录后按角色权限预取该角色最可能访问的 2-3 个路由 chunk（`webpackPrefetch` 或手动 link prefetch），空闲时加载。
   - **分析与验证**：`webpack-bundle-analyzer` 出图，给每个 chunk 设体积预算，CI 超预算报警。

3. **取舍**
   - 分包越细缓存命中越高但请求数变多、小 chunk 开销（HTTP/2 下缓解）；按"路由 + 大依赖"粒度分是甜点。
   - 路由懒加载会导致首次切页有 loading 延迟，用预取和骨架屏缓解——预取要按角色收敛，全员预取全部等于没分。

4. **衡量指标**
   - 首屏 JS 体积（目标降到 1MB 内）、首屏 LCP、路由切换加载耗时 P95、chunk 缓存命中率。

**评分维度**：
- 分包策略（35%）：路由分包 + vendor 拆分 + 大依赖按需的三层结构
- 懒加载工程质量（25%）：loading、失败重试、预取收敛
- 数据驱动（25%）：bundle 分析、体积预算、按角色预取
- 取舍能力（15%）：分包粒度与请求数的权衡

**常见错误**：
- 只在路由层做了 lazy，但所有页面都 import 了 echarts/xlsx，它们被打进入口或公共 chunk，首屏体积几乎没降。
- 动态 import 失败（发版后旧页面引用的 chunk 已不存在）没有兜底，用户点击菜单白屏。
- 给所有路由都加 `webpackPrefetch`，浏览器空闲时把全站代码都拉下来，分包失去意义还浪费带宽。
- 分包后不做 bundle 分析验证，自以为分了包，实际 vendor chunk 里混进了业务代码，缓存频繁失效。

**延伸追问**：
- 如果候选人答对了，可追问：发版导致旧页面持有的 chunk hash 失效，除了刷新页面还有更优雅的方案吗？
- 如果候选人答错了，可引导：用户登录后到他点击第一个菜单之间，浏览器在干什么？这段时间能利用吗？

**相关题目**：
- [FB-27-CO-B-006 什么是代码分割（Code Splitting）？前端有哪些实现方式？](#FB-27-CO-B-006)
- [FB-27-PE-A-010 如何减少首屏 JavaScript 体积](#FB-27-PE-A-010)

**参考资源**：
- [webpack Code Splitting](https://webpack.js.org/guides/code-splitting/)
- [React.lazy 文档](https://react.dev/reference/react/lazy)

**口头回答版**：
> 三层结构：第一刀路由级分包，React.lazy 加 Suspense，每个一级菜单一个 chunk；第二刀公共依赖拆分，框架和 UI 库打 vendor 长缓存，echarts、xlsx 这类页面级大依赖在用到的页面里动态 import；第三刀页面内低频重组件交互时再加载。配套按角色预取常用路由，动态 import 失败要兜底刷新，构建出 bundle 分析图并设体积预算进 CI。指标看首屏 JS 体积和路由切换 P95。
---

## 进阶题（11 道）{#advanced}

<a id="FB-27-PE-A-001"></a>
### FB-27-PE-A-001：如何优化 LCP（Largest Contentful Paint）？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：core-web-vitals、lazy-loading、static-assets、performance-optimization
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请结合实际场景，说明优化 LCP 的完整思路和具体手段。

**参考答案**：

LCP 衡量首屏最大可见元素的渲染时间，优化目标是让关键资源尽快加载并渲染。

优化方向可分为四个阶段：

1. **降低服务器响应时间（TTFB）**：
   - 启用 CDN，缩短用户到源站的物理距离。
   - 使用边缘缓存、SSR/SSG 减少服务端处理时间。
   - 优化数据库查询、接口聚合，减少阻塞。

2. **优化资源加载优先级**：
   - 对 LCP 图片使用 `<link rel="preload" as="image" href="hero.webp">`。
   - 使用 `fetchpriority="high"` 提升关键图片优先级。
   - 避免首屏关键 CSS/JS 被非关键资源阻塞。

```html
<link rel="preload" as="image" href="/hero.avif" type="image/avif" fetchpriority="high" />
<img src="/hero.avif" fetchpriority="high" width="1200" height="600" alt="首屏图" />
```

3. **减少渲染阻塞**：
   - 关键 CSS 内联，非关键 CSS 异步加载。
   - 延迟非关键 JavaScript，使用 `defer` / `async` / `type="module"`。

```html
<link rel="stylesheet" href="non-critical.css" media="print" onload="this.media='all'" />
<script src="analytics.js" defer></script>
```

4. **优化资源体积和格式**：
   - 首屏大图使用 WebP/AVIF，压缩到合理质量。
   - 使用响应式图片，避免移动端加载桌面大图。

测量与验证：
- 在 Chrome DevTools Performance 中查看 LCP 元素。
- 使用 `web-vitals` 库上报真实用户 LCP。
- 通过 Lighthouse 诊断 Opportunities 获取建议。

**评分维度**：
- 能从 TTFB、资源优先级、渲染阻塞、资源体积四个维度展开（40%）
- 能给出 preload/fetchpriority 等具体代码示例（30%）
- 能说明如何测量和验证 LCP（30%）

**常见错误**：
- 只关注图片压缩，忽略服务器响应和优先级。
- 对所有图片都 preload，导致带宽竞争。
- 用 CSS background-image 做 LCP 元素，无法被 preload 有效加速。

**延伸追问**：
- LCP 元素是 background-image 时如何优化？
- 为什么 SSR 不一定能改善 LCP？

**相关题目**：
- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-CO-B-008 图片资源优化](#FB-27-CO-B-008)
- [FB-27-SC-A-006 预加载、预取、预连接](#FB-27-SC-A-006)

**参考资源**：
- [web.dev - Optimize LCP](https://web.dev/articles/optimize-lcp)
- [web.dev - Preload critical assets](https://web.dev/articles/preload-critical-assets)

**口头回答版**：
> 优化 LCP 主要分四步。第一，降低服务器响应时间，用 CDN、缓存、SSR/SSG；第二，提升关键资源优先级，对首屏大图用 preload 和 fetchpriority="high"；第三，减少渲染阻塞，关键 CSS 内联，非关键 JS 用 defer；第四，优化资源体积，首屏图用 WebP/AVIF、响应式图片。测量可以用 Chrome DevTools 看 LCP 元素，或者用 web-vitals 库收集真实数据。

---

<a id="FB-27-PE-A-002"></a>
### FB-27-PE-A-002：如何优化 CLS（Cumulative Layout Shift）？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：core-web-vitals、reflow-repaint、performance-optimization
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明导致 CLS 的常见原因，并给出系统性的优化方案。

**参考答案**：

CLS 衡量页面生命周期内**意外布局偏移**的累计分数。常见触发原因：

1. **图片/视频/iframe 未设置尺寸**：
   - 图片加载完成后撑开容器，导致下方内容下移。

2. **Web 字体加载导致文字闪动（FOUT/FOIT）**：
   - 字体文件加载前后，文字尺寸或行高变化。

3. **广告、嵌入内容、动态插入内容**：
   - 占位区域高度为 0，内容加载后突然撑开。

4. **异步加载内容无预留空间**：
   - 接口返回后插入列表、弹窗、横幅等。

优化方案：

1. **为媒体元素设置 width/height 或 aspect-ratio**：

```html
<img src="photo.jpg" width="800" height="600" alt="" />
```

或 CSS：

```css
.aspect-box {
  aspect-ratio: 16 / 9;
}
```

2. **字体优化**：
   - 使用 `font-display: optional` 或 `swap`，并指定 fallback 字体尺寸。
   - 使用 `size-adjust`、`ascent-override` 等 `@font-face` 描述符减少字体切换差异。

```css
@font-face {
  font-family: 'Custom';
  src: url('custom.woff2') format('woff2');
  font-display: swap;
  size-adjust: 100%;
}
```

3. **为动态内容预留占位**：
   - 骨架屏、min-height、占位 div。
   - 广告位使用固定的 container，避免内容加载后撑开。

```html
<div class="ad-slot" style="min-height: 250px;">
  <!-- 广告异步填充 -->
</div>
```

4. **避免在已有内容上方插入新内容**：
   - 新内容应附加到末尾，或替换同尺寸占位。
   - 避免使用 `top: 0` 的 banner 突然插入到视口顶部。

5. **动画使用 transform/opacity**：
   - 不会触发布局偏移，属于合成层动画。

测量与验证：
- Chrome DevTools Performance 中查看 Experience 轨道。
- Layout Shift Region 可视化高亮偏移元素。
- 使用 `web-vitals` 库上报真实 CLS。

**评分维度**：
- 能列举 3 种以上 CLS 触发原因（30%）
- 能给出图片尺寸、字体、占位等具体优化方案（40%）
- 能说明如何测量和验证 CLS（30%）

**常见错误**：
- 认为 CLS 只在加载时出现，忽略用户交互后的异步内容插入。
- 只给图片加 width/height，但忽略 iframe、广告位。
- 用 `font-display: block` 导致 FOIT 时间过长。

**延伸追问**：
- 如何为响应式图片设置宽高以避免 CLS？
-  skeleton 骨架屏能降低 CLS 吗？原理是什么？

**相关题目**：
- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-PE-P-007 字体优化与 FOUT/FOIT](#FB-27-PE-P-007)

**参考资源**：
- [web.dev - Optimize CLS](https://web.dev/articles/optimize-cls)
- [web.dev - Avoid layout shifts](https://web.dev/articles/optimize-cls#avoid-inserting-content-above-existing-content)

**口头回答版**：
> CLS 是页面内容的意外偏移。常见原因有图片没设宽高、字体加载导致文字闪动、广告或异步内容没预留空间。优化方法：给 img、video、iframe 都设好宽高或 aspect-ratio；字体用 font-display: swap 并调整好 fallback；异步内容用骨架屏或 min-height 预留空间；新内容不要插到已有内容上方；动画用 transform 和 opacity。可以在 DevTools 的 Experience 轨道里看到具体是哪些元素在偏移。

---

<a id="FB-27-PE-A-003"></a>
### FB-27-PE-A-003：如何优化 INP（Interaction to Next Paint）？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：core-web-vitals、performance、performance-optimization
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 INP 的计算方式，并说明如何识别和优化导致 INP 变差的交互延迟。

**参考答案**：

INP（Interaction to Next Paint）衡量用户交互到下一次视觉反馈之间的最长时间，包括三个阶段：

```text
输入延迟（Input Delay）→ 事件处理（Event Processing）→ 渲染延迟（Rendering Delay）
```

- **输入延迟**：用户事件到达主线程前被长任务阻塞的时间。
- **事件处理**：事件回调函数执行时间。
- **渲染延迟**：事件处理完成后，浏览器完成样式计算、布局、绘制到下一帧的时间。

优化手段：

1. **拆分长任务，让出主线程**：

```javascript
// 差：一次性处理 10 万条数据
function handleClick() {
  const result = heavyComputation(100000);
  updateUI(result);
}

// 好：拆分为多个任务
async function handleClick() {
  const chunks = splitIntoChunks(data, 1000);
  for (const chunk of chunks) {
    await yieldToMain();
    processChunk(chunk);
  }
  updateUI();
}

function yieldToMain() {
  return new Promise(resolve => setTimeout(resolve, 0));
}
```

2. **减少事件处理函数工作量**：
   -  debounce/throttle 滚动、输入事件。
   -  复杂计算移到 Web Worker。

3. **避免强制同步布局（Layout Thrashing）**：

```javascript
// 差：读写交错触发多次重排
for (let i = 0; i < elements.length; i++) {
  const h = elements[i].offsetHeight; // 读
  elements[i].style.height = h * 2 + 'px'; // 写
}

// 好：先批量读，再批量写
const heights = elements.map(el => el.offsetHeight);
elements.forEach((el, i) => {
  el.style.height = heights[i] * 2 + 'px';
});
```

4. **优化 DOM 更新**：
   - 使用 `requestAnimationFrame` 合并 DOM 操作。
   - 减少大型列表重渲染，使用虚拟滚动。

5. **第三方脚本隔离**：
   - 延迟加载非关键第三方脚本，避免它们阻塞主线程。

测量与验证：
- Chrome DevTools Performance 中查看Interactions 轨道和 Long Tasks。
- 使用 `web-vitals` 库获取具体交互的 `eventEntry` 详情。
- WebPageTest 的 Chrome Trace 可看到交互分解。

**评分维度**：
- 能解释 INP 三个阶段（30%）
- 能给出拆分长任务、减少布局抖动等优化方案（40%）
- 能说明如何测量 INP 并定位问题交互（30%）

**常见错误**：
- 只关注事件回调执行时间，忽略输入延迟和渲染延迟。
- 用 `setState` 等同步批量更新导致大量 DOM 操作。
- 在滚动事件中直接读取 `scrollTop`、`offsetHeight`。

**延伸追问**：
- 如何在不阻塞 UI 的情况下处理大量数据？
- Web Worker 能直接操作 DOM 吗？不能的话如何与主线程协作？

**相关题目**：
- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-PE-P-002 JavaScript 执行优化](#FB-27-PE-P-002)
- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)

**参考资源**：
- [web.dev - Optimize INP](https://web.dev/articles/optimize-inp)
- [web.dev - Long JavaScript tasks](https://web.dev/articles/optimize-long-tasks)

**口头回答版**：
> INP 是用户交互到下一次页面绘制的时间，分输入延迟、事件处理、渲染延迟三段。优化 INP 最关键的是别让主线程被长任务占满，要把大任务拆成小块，让出主线程；事件回调里不要做太重的事，复杂计算放 Web Worker；还要注意批量读写布局属性，避免强制同步布局；DOM 更新用 requestAnimationFrame 合并。测量可以用 DevTools 的 Interactions 轨道和 Long Tasks，或者 web-vitals 库看真实用户数据。

---

<a id="FB-27-CA-A-004"></a>
### FB-27-CA-A-004：分析下面代码为什么会阻塞主线程，如何优化？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：core-web-vitals、event-loop、performance-optimization
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```javascript
function processItems(items) {
  const result = [];
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    // 模拟复杂计算
    const computed = heavyCompute(item);
    result.push(computed);
  }
  render(result);
}

button.addEventListener('click', () => {
  processItems(largeArray);
});
```

上述代码在用户点击按钮时执行，当 `largeArray` 很大时会导致页面卡顿。请分析原因并给出优化方案。

**参考答案**：

问题分析：
1. `processItems` 是**同步长任务**，整个循环占用主线程，阻塞用户输入、动画和渲染。
2. 即使单次 `heavyCompute` 很快，大量累积也会超过 50ms，形成 Long Task，影响 INP 和 TBT。
3. `render(result)` 在所有计算完成后一次性执行，进一步加重主线程负担。

优化方案：

1. **任务切片，让出主线程**：

```javascript
async function processItemsInChunks(items, chunkSize = 100) {
  const result = [];
  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);
    result.push(...chunk.map(heavyCompute));
    if (i + chunkSize < items.length) {
      await yieldToMain();
    }
  }
  render(result);
}

function yieldToMain() {
  return new Promise(resolve => {
    if ('scheduler' in window && scheduler.yield) {
      scheduler.yield().then(resolve);
    } else {
      setTimeout(resolve, 0);
    }
  });
}
```

2. **使用 Web Worker 处理计算**：

```javascript
// worker.js
self.onmessage = (e) => {
  const result = e.data.map(heavyCompute);
  self.postMessage(result);
};

// main.js
const worker = new Worker('worker.js');
button.addEventListener('click', () => {
  worker.postMessage(largeArray);
  worker.onmessage = (e) => render(e.data);
});
```

3. **增量渲染**：
   - 不必等全部数据处理完再渲染，每处理完一个 chunk 就更新一部分 UI，并配合 `requestAnimationFrame`。

4. **虚拟化 / 分页**：
   - 如果结果要渲染大量 DOM，使用虚拟滚动或分页，避免一次性创建过多节点。

方案对比：

| 方案 | 适用场景 | 优点 | 缺点 |
|------|---------|------|------|
| 任务切片 | 计算不能脱离主线程 | 实现简单，兼容性好 | 总时间可能略长 |
| Web Worker | 纯计算任务 | 不阻塞主线程 | 不能操作 DOM，通信有开销 |
| 增量渲染 | 需要及时反馈进度 | 体验好 | 实现复杂 |

**评分维度**：
- 能指出同步长任务阻塞主线程（30%）
- 能给出任务切片或 Web Worker 方案（40%）
- 能提到增量渲染、虚拟化等辅助优化（30%）

**常见错误**：
- 只说要加 loading，不解决阻塞问题。
- 使用 `setInterval` 切片但不控制 chunk 大小。
- 把 Worker 结果直接在 Worker 里操作 DOM。

**延伸追问**：
- `scheduler.yield()` 和 `setTimeout(..., 0)` 有什么区别？
- 如果 `render` 本身很慢，该怎么办？

**相关题目**：
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)
- [FB-27-PE-P-002 JavaScript 执行优化](#FB-27-PE-P-002)
- [FB-27-CD-P-004 实现一个任务调度器](#FB-27-CD-P-004)

**参考资源**：
- [web.dev - Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
- [web.dev - Use web workers](https://web.dev/articles/use-workers)

**口头回答版**：
> 这段代码的问题是 for 循环一次性处理大量数据，主线程被占满，用户点击后页面会卡死。优化思路是把大任务切片，每处理一段就让出主线程，可以用 setTimeout 或 scheduler.yield；如果是纯计算，可以放到 Web Worker 里；还可以边处理边渲染，不用等全部算完。如果结果要渲染很多 DOM，最好配合虚拟滚动或分页。

---

<a id="FB-27-CD-A-005"></a>
### FB-27-CD-A-005：实现一个固定高度的虚拟列表（Virtual List）

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：rendering、performance-optimization、frontend-engineering
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请手写一个固定高度项的虚拟列表，支持滚动时动态渲染可视区内的元素，并说明关键计算逻辑。

**参考答案**：

核心思想：
- 只渲染可视区及其上下缓冲区的元素，而非全部数据。
- 通过绝对定位或 `transform` 让可视元素在正确的滚动位置。
- 总高度由 `itemCount * itemHeight` 计算，撑开滚动条。

实现示例（React）：

```jsx
import { useState, useRef, useMemo } from 'react';

function VirtualList({ items, itemHeight = 50, height = 400, overscan = 5 }) {
  const containerRef = useRef(null);
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = items.length * itemHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const visibleCount = Math.ceil(height / itemHeight);
  const endIndex = Math.min(items.length, startIndex + visibleCount + overscan * 2);

  const visibleItems = useMemo(() => {
    return items.slice(startIndex, endIndex).map((item, index) => ({
      ...item,
      index: startIndex + index,
    }));
  }, [items, startIndex, endIndex]);

  const handleScroll = (e) => {
    setScrollTop(e.currentTarget.scrollTop);
  };

  return (
    <div
      ref={containerRef}
      style=&#123;&#123; height, overflow: 'auto', position: 'relative' &#125;&#125;
      onScroll={handleScroll}
    >
      <div style=&#123;&#123; height: totalHeight, position: 'relative' &#125;&#125;>
        {visibleItems.map((item) => (
          <div
            key={item.id}
            style=&#123;&#123;
              position: 'absolute',
              top: item.index * itemHeight,
              height: itemHeight,
              left: 0,
              right: 0,
            &#125;&#125;
          >
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
```

关键计算：
1. `startIndex = floor(scrollTop / itemHeight)`：当前滚动位置对应的数据索引。
2. `visibleCount = ceil(height / itemHeight)`：可视区能容纳的元素个数。
3. `overscan`：上下缓冲区，减少快速滚动时的白屏。
4. `top = index * itemHeight`：每个可见项的绝对定位偏移。

优化点：
- 滚动事件使用 `requestAnimationFrame` 节流，或改用 `Intersection Observer` 自动感知。
- 列表项高度不固定时，需要缓存已渲染项高度并动态计算（complex）。
- 大数据量下，总高度容器可用一个占位 div，不需要创建所有空节点。

**评分维度**：
- 能说出虚拟列表只渲染可视区的核心思想（30%）
- 能正确写出 startIndex、visibleCount、offset 计算（40%）
- 能提到 overscan、节流、高度不固定等扩展问题（30%）

**常见错误**：
- 没有撑开总高度，导致滚动条异常。
- 使用 `index` 作为 key，导致列表项状态错位。
- 滚动时不节流，频繁 setState 导致卡顿。

**延伸追问**：
- 如果列表项高度不固定，虚拟列表要怎么实现？
- 双向无限滚动虚拟列表如何实现？

**相关题目**：
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)
- [FB-27-PE-P-001 浏览器渲染管线与合成层优化](#FB-27-PE-P-001)

**参考资源**：
- [web.dev - Virtualize long lists](https://web.dev/articles/virtualize-long-lists)
- [react-window 源码](https://github.com/bvaughn/react-window)

**口头回答版**：
> 虚拟列表就是只渲染视口内和上下缓冲区的元素，不渲染全部数据。关键计算：用 scrollTop 除以每项高度得到 startIndex，用容器高度除以每项高度得到可视数量，再加上 overscan 缓冲区。每个可见项用绝对定位，top 是 index 乘 itemHeight。外层要有一个总高度的 div 撑开滚动条。要注意滚动事件节流，key 要用数据 id 而不是 index；如果高度不固定，实现会复杂很多，需要缓存已渲染项的高度。

---

<a id="FB-27-SC-A-006"></a>
### FB-27-SC-A-006：预加载（preload）、预取（prefetch）、预连接（preconnect）有什么区别？如何在一个电商详情页中使用它们？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：static-assets、performance-optimization、network-request
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 `preload`、`prefetch`、`preconnect` 的区别，并为一个电商商品详情页设计资源优先级策略。

**参考答案**：

| 指令 | 作用 | 优先级 | 典型场景 |
|------|------|--------|---------|
| `preconnect` | 提前建立 DNS、TCP、TLS 连接 | 高 | 字体、CDN、第三方 API 域名 |
| `dns-prefetch` | 提前解析 DNS | 中 | 后续可能访问的域名 |
| `preload` | 提前加载当前页面关键资源 | 高 | LCP 图片、关键字体、异步 chunk |
| `prefetch` | 空闲时预取下一页资源 | 低 | 用户可能访问的下一页 |
| `prerender` | 后台预渲染整个页面 | 很低 | 极高概率跳转的页面 |

电商详情页策略示例：

```html
<!-- 1. 预连接关键域名 -->
<link rel="preconnect" href="https://cdn.example.com" />
<link rel="dns-prefetch" href="https://api.example.com" />

<!-- 2. 预加载首屏大图（LCP） -->
<link rel="preload" as="image" href="/products/123-main.avif" type="image/avif" fetchpriority="high" />

<!-- 3. 预加载关键字体 -->
<link rel="preload" as="font" href="/fonts/brand.woff2" type="font/woff2" crossorigin />

<!-- 4. 预取用户可能去的下一页 -->
<link rel="prefetch" href="/products/123/reviews" />

<!-- 5. 预加载可能异步使用的组件 chunk -->
<link rel="preload" as="script" href="/chunks/product-gallery.js" />
```

设计原则：
- **preconnect** 用于当前页一定会用到的外部域名。
- **preload** 只预加载当前页关键路径上的资源，避免带宽竞争。
- **prefetch** 用于概率较高的下一页，不阻塞当前页。
- 不要滥用 `preload`，每个预加载都会消耗带宽和 CPU。

**评分维度**：
- 能区分 preconnect、preload、prefetch 的语义和优先级（40%）
- 能为电商详情页给出合理的资源优先级方案（40%）
- 能指出滥用预加载的风险（20%）

**常见错误**：
- 用 `prefetch` 加载当前页关键资源（它优先级太低）。
- 对不需要 CORS 的资源加 `crossorigin` 导致重复加载。
- 预加载了图片但没用 `as="image"` 或 `type`。

**延伸追问**：
- `preload` 和 HTTP/2 Server Push 有什么关系？为什么 Server Push 被弃用？
- 如何在单页应用路由切换时动态 prefetch 下一页 chunk？

**相关题目**：
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)
- [FB-27-CO-B-006 代码分割](#FB-27-CO-B-006)

**参考资源**：
- [web.dev - Preload critical assets](https://web.dev/articles/preload-critical-assets)
- [web.dev - Prefetch resources](https://web.dev/articles/link-prefetch)
- [web.dev - Establish network connections early](https://web.dev/articles/preconnect-and-dns-prefetch)

**口头回答版**：
> preconnect 是提前建立 TCP 和 TLS 连接，适合字体、CDN 域名；preload 是提前加载当前页关键资源，比如 LCP 大图、关键字体；prefetch 是空闲时预取下一页资源，优先级低。电商详情页可以这样做：preconnect CDN 和接口域名；preload 首屏商品主图和关键字体；prefetch 用户可能点的评价页或下一页。不要滥用 preload，因为它会抢当前页的带宽。

---

<a id="FB-27-EN-A-007"></a>
### FB-27-EN-A-007：如何使用 Lighthouse 进行性能诊断和优化闭环？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：performance、performance-optimization、github-actions
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Lighthouse 的工作原理、评分维度，以及如何在团队中建立基于 Lighthouse 的性能优化闭环。

**参考答案**：

Lighthouse 是一个开源的自动化网站质量审计工具，可审计性能（Performance）、可访问性（Accessibility）、最佳实践（Best Practices）、SEO、PWA 等维度。

性能评分维度（v10+）：

| 指标 | 权重 |
|------|------|
| Performance Score | 由多个指标加权计算 |
| LCP | 25% |
| INP | 25%（v12 起） |
| CLS | 25% |
| TBT | 15% |
| FCP | 10% |
| SI（Speed Index） | 10% |

> 注：权重会随版本更新，面试时应说明以最新版本为准。

工作原理：
1. 使用 Chrome DevTools Protocol 控制浏览器加载页面。
2. 在实验室环境（固定网络、CPU 降速）下采集性能 trace。
3. 根据各指标得分和权重计算总分，并给出 Opportunities 和 Diagnostics 建议。

建立优化闭环：

```text
1. 设定基线 → 2. 本地 Lighthouse 诊断 → 3. 定位 Top 问题
   ↑                                            ↓
4. 持续监控 ← 3. 修复后 CI 回归验证 ← 2. 提交修复
```

具体措施：
- **设定基线**：定义 Performance Score ≥ 90，LCP ≤ 2.5s，CLS ≤ 0.1 等目标。
- **本地诊断**：使用 Chrome DevTools Lighthouse 面板或 CLI。
- **CI 集成**：使用 `lighthouse-ci` 在每次 MR/PR 时跑 Lighthouse，阻止性能回退。

```json
// lighthouserc.json
{
  "ci": {
    "collect": { "url": ["http://localhost:3000/"] },
    "assert": {
      "assertions": {
        "categories:performance": ["warn", { "minScore": 0.9 }],
        "first-contentful-paint": ["error", { "maxNumericValue": 1800 }]
      }
    }
  }
}
```

- **持续监控**：结合真实用户 RUM 数据，因为 Lighthouse 是实验室数据，可能与真实环境有偏差。

**评分维度**：
- 能说清 Lighthouse 的评分指标和权重（30%）
- 能说明实验室测量与真实用户测量的区别（30%）
- 能设计 CI 集成和基线回归流程（40%）

**常见错误**：
- 只看总分，不分析 Opportunities。
- 在本地高配机器上跑 Lighthouse，忽略 CPU/网络节流。
- 把 Lighthouse 分数当成唯一标准，忽略 RUM。

**延伸追问**：
- Lighthouse 的 Performance Score 和 Core Web Vitals 的通过标准有什么关系？
- 如何处理 Lighthouse 在 CI 中结果波动的问题？

**相关题目**：
- [FB-27-CO-P-005 实验室数据与真实用户数据](#FB-27-CO-P-005)
- [FB-27-SD-R-002 性能预算与 CI 门禁](#FB-27-SD-R-002)

**参考资源**：
- [Lighthouse 官方文档](https://developer.chrome.com/docs/lighthouse/)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

**口头回答版**：
> Lighthouse 是一个自动化网站审计工具，主要评性能、可访问性、SEO 等。性能分数由 LCP、INP、CLS、TBT、FCP、Speed Index 加权算出来。它是实验室数据，会模拟慢网络和降速 CPU。团队里用 Lighthouse 做优化闭环：先定基线，比如 Performance Score 90 以上；本地用 DevTools 或 CLI 诊断，根据 Opportunities 改；再集成到 CI，每次 PR 跑 lighthouse-ci，防止回退；最后还要结合真实用户 RUM 数据一起看，因为实验室数据不一定代表真实用户。

---

<a id="FB-27-CO-A-008"></a>
### FB-27-CO-A-008：SSR、SSG、ISR 有什么区别？各自适合什么场景？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 Performance
**标签**：ssr、rendering、performance-optimization
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比 SSR（服务端渲染）、SSG（静态站点生成）、ISR（增量静态再生成）三种渲染策略，说明它们的优缺点和适用场景。

**参考答案**：

| 维度 | SSR | SSG | ISR |
|------|-----|-----|-----|
| 渲染时机 | 每次请求在服务端渲染 | 构建时预渲染 | 首次请求生成静态页，后台定时/按需更新 |
| 首屏时间 | 取决于服务端响应 | 最快，直接返回 CDN | 首次略慢于 SSG，后续接近 SSG |
| 数据实时性 | 实时 | 构建时快照 | 可配置重新验证时间 |
| 服务器成本 | 高 | 低 | 低 |
| 适用场景 | 强动态内容、SEO 要求高 | 内容型站点、博客、文档 | 电商列表、新闻、中等动态内容 |

工作流程：

```text
SSR:  用户请求 → 服务端实时取数 → 渲染 HTML → 返回 → 客户端 hydrate
SSG:  构建时取数渲染 → 静态 HTML 部署到 CDN → 用户直接获取
ISR:  首次请求生成静态页 → 返回并缓存 → 后台按 revalidate 周期重新生成
```

代码示例（Next.js）：

```javascript
// SSR
export async function getServerSideProps() {
  const data = await fetchData();
  return { props: { data } };
}

// SSG
export async function getStaticProps() {
  const data = await fetchData();
  return { props: { data } };
}

// ISR
export async function getStaticProps() {
  const data = await fetchData();
  return { props: { data }, revalidate: 60 }; // 60 秒后后台重新生成
}
```

性能权衡：
- **SSR** 改善 FCP/LCP 和 SEO，但 TTFB 可能增加，且服务器压力大。
- **SSG** 首屏最快，但数据更新需要重新构建全站。
- **ISR** 在 SSG 和 SSR 之间取平衡，适合数据变化不频繁但量大的页面。

最佳实践：
- 首页、落地页优先考虑 SSG + CDN。
- 用户个性化数据用 CSR 或 SSR。
- 电商商品列表/详情页适合 ISR。

**评分维度**：
- 能从渲染时机、首屏、实时性、成本等维度对比三者（40%）
- 能给出具体适用场景（30%）
- 能说明性能权衡和选型思路（30%）

**常见错误**：
- 认为 SSR 一定比 CSR 快（忽略 TTFB 和 hydrate 成本）。
- 把 ISR 和 SSG 混为一谈，忽略重新验证机制。
- 对所有页面都用 SSR，导致服务器压力过大。

**延伸追问**：
- SSR 的 hydrate 过程如何影响 INP？
- 如何降低 SSG 大型站点的构建时间？

**相关题目**：
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)
- [FB-27-SD-R-005 CDN 与边缘缓存架构](#FB-27-SC-R-005)

**参考资源**：
- [Next.js - Rendering](https://nextjs.org/docs/app/building-your-application/rendering)
- [web.dev - Rendering on the Web](https://web.dev/articles/rendering-on-the-web)

**口头回答版**：
> SSR 是每次请求都在服务端渲染，数据实时但服务器压力大；SSG 是构建时就生成静态 HTML，放到 CDN，首屏最快但数据更新要重新构建；ISR 是第一次访问时生成静态页并缓存，之后按设定的周期后台更新，结合了 SSG 的速度和一定的实时性。博客、文档适合 SSG；电商商品详情、新闻列表适合 ISR；强个性化、实时数据用 SSR。

---

<a id="FB-27-SD-A-001"></a>
### FB-27-SD-A-001：设计一个 10 万行日志查看器的前端方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：性能优化、虚拟列表、分片加载、Web Worker、日志系统
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
运维平台需要一个 Web 日志查看器，要求：单文件 10 万行日志流畅滚动、支持关键字搜索与高亮、支持"跟随最新日志"（tail -f）、支持按时间段加载历史。请设计前端方案。

**参考答案**：

1. **需求澄清**
   - 日志行高是否固定（等宽字体纯文本基本固定）？有无长行折行需求？决定虚拟列表实现方式。
   - 10 万行是一次性下发还是分页拉取？单条日志平均长度决定内存上限。
   - 搜索是前端全量搜还是服务端搜？10 万行前端搜可行但要在 Worker 里。

2. **方案设计**
   - **渲染：虚拟列表**。等宽字体行高固定，用定高虚拟列表（自研或 react-window），只渲染可视区上下各 20 行缓冲；行内高亮用分段 `<span>`，避免 innerHTML。
   - **数据：分片 + 滑动窗口**。按时间段分片拉取（每片 5000 行），内存只保留当前视窗前后各 2 片，远处的分片释放（LRU），滚动接近边界时按需加载/预取——10 万行不全驻内存。
   - **搜索：Web Worker**。全量日志的纯文本放在 Worker 里建索引（行号数组），搜索在 Worker 执行返回匹配行号列表，主线程只负责跳转和高亮；搜索过程主线程不卡。
   - **跟随模式（tail）**：滚动条在底部时新日志增量追加并自动滚到底；用户向上滚动立即退出跟随模式（显示"回到底部"悬浮按钮），新日志计数提示。
   - **大文件传输**：行数据压缩（gzip/br），增量用 WebSocket/SSE 推送，历史用普通分页接口。

3. **取舍**
   - 定高虚拟列表实现简单可靠，但开启"自动折行"后行高不定，需切换为预估高度 + 动态测量修正（react-virtual 模式），滚动位置会有跳动——默认不折行，提供横向滚动。
   - 数据全驻内存查找最快但 10 万行 × 平均 200B ≈ 20MB+ 渲染数据结构开销，低端机吃紧；滑动窗口省内存但快速跳转（如直接跳第 8 万行）要先拉分片，需 loading 态。

4. **衡量指标**
   - 滚动帧率（目标稳定 55fps+）、内存占用、搜索响应时间、跟随模式推送延迟。

**评分维度**：
- 渲染方案（25%）：虚拟列表定高/不定高的取舍与缓冲策略
- 数据管理（30%）：分片、滑动窗口、LRU 释放、增量推送
- 搜索设计（25%）：Worker 索引、匹配行号跳转、高亮实现
- 交互完整性（20%）：跟随模式的进入/退出、大跳转 loading

**常见错误**：
- 10 万行一次性塞给前端并全部渲染或全部保留 DOM，内存爆炸、滚动卡死；以为虚拟列表就够了，忘了数据层也要滑动窗口。
- 搜索在主线程对 10 万行做正则遍历，输入一个字符卡 2 秒，没有放 Web Worker。
- 跟随模式下用户向上翻日志时被新日志强行拉回底部，没有"滚动即退出跟随"的状态机。
- 行内关键字高亮用字符串拼接 innerHTML，日志内容含 HTML 字符时布局错乱甚至 XSS。

**延伸追问**：
- 如果候选人答对了，可追问：用户要求支持正则搜索，Worker 里回溯灾难（ReDoS）怎么防？
- 如果候选人答错了，可引导：用户直接拖动滚动条到 80% 位置，对应的分片还没加载，UI 应该呈现什么？

**相关题目**：
- [FB-27-CD-A-005 实现一个固定高度的虚拟列表（Virtual List）](#FB-27-CD-A-005)
- [FB-27-PE-P-021 Web Worker 在性能优化中的应用](#FB-27-PE-P-021)

**参考资源**：
- [react-window](https://github.com/bvaughn/react-window)
- [Web Workers API — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)

**口头回答版**：
> 渲染用定高虚拟列表，可视区上下各 20 行缓冲，默认不折行避免不定高跳动。数据层分片拉取加滑动窗口，内存只留视窗前后各两片，远处 LRU 释放，10 万行不全驻内存。搜索放 Web Worker 建行号索引，主线程只跳转和高亮，高亮用 span 分段不用 innerHTML。跟随模式是个状态机：滚条在底自动追新，用户上滚立即退出并显示回到底部按钮。指标看滚动帧率、内存和搜索响应。
---

<a id="FB-27-SD-A-002"></a>
### FB-27-SD-A-002：设计弱网环境下移动端 H5 的性能保障方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化、17 跨端技术
**标签**：性能优化、弱网、移动端、离线缓存、降级策略
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
一款面向下沉市场的电商 H5，大量用户处于弱网环境（2G/3G、高丢包）。请设计一套性能保障方案，覆盖网络检测、资源策略、请求策略和体验降级。

**参考答案**：

1. **需求澄清**
   - 核心业务链路：浏览商品 → 下单支付，哪些环节弱网下必须可用？
   - 有无离线诉求（如已购清单离线可看）？
   - 数据：当前弱网用户的占比与转化漏斗损失点在哪？先量化再优化。

2. **方案设计**
   - **网络检测**：`navigator.connection.effectiveType` 作粗判 + 实测 RTT/下行速度（小资源测速）作校准，分"良好/一般/弱"三档，检测到弱网进入降级模式；`navigator.onLine` 与 `online/offline` 事件做断网感知。
   - **资源策略**：
     - 图片：弱网档切低清档位（CDN 动态质量/尺寸），非首屏图懒加载基础上再加"仅 Wi-Fi 预加载"；
     - JS/CSS：关键链路页面做 SSR 或预渲染直出，减少白屏等待；非核心模块（推荐、评价）延迟或按需；
     - 静态资源走长缓存 + Service Worker 缓存壳，二次访问近离线可用。
   - **请求策略**：接口收敛合并（BFF 聚合减少往返）；超时设短（3-5s）+ 有限重试（指数退避、最多 2 次）；请求优先级——下单支付请求优先于埋点、推荐；失败请求本地队列，网络恢复后重放（仅幂等操作）。
   - **体验降级**：弱网档关闭动画/轮播自动播放/视频自动播放；骨架屏保证感知性能；表单提交防重复（弱网下用户连点）；关键操作给明确的成功/失败反馈，失败给重试入口。

3. **取舍**
   - SSR 直出对弱网收益大但服务端成本上升，只对核心落地页做，内页仍 CSR。
   - 短超时 + 重试提升感知速度，但弱网下重试会加剧拥塞——限制重试次数并退避。
   - SW 缓存壳二次访问快，但有版本更新复杂度，配合版本号 + 更新提示。

4. **衡量指标**
   - 弱网档用户的 LCP、下单成功率、接口超时率、页面可交互时间（分网络档统计）。

**评分维度**：
- 网络检测（20%）：effectiveType + 实测校准的分档设计
- 资源与请求策略（35%）：图片降档、接口聚合、超时重试、优先级
- 体验降级（25%）：动画/自动播放降级、防重复提交、反馈闭环
- 数据驱动（20%）：分档指标统计、漏斗定位

**常见错误**：
- 只用 `navigator.connection.effectiveType` 判断弱网，不知道它是网络类型粗估（用户满格 Wi-Fi 但实际拥塞时仍是 4g），不做实测校准。
- 弱网下重试无上限且无退避，用户一个操作打出十几条请求，本来拥塞的网络更堵。
- 降级只做"关动画"表面功夫，核心链路的图片原图、聚合接口一个没动，弱网 LCP 没变化。
- 弱网下用户重复点击下单按钮不做防重，网络恢复后重放队列，产生重复订单。

**延伸追问**：
- 如果候选人答对了，可追问：弱网检测的"实测"具体怎么设计，测速资源本身会不会浪费弱网带宽？
- 如果候选人答错了，可引导：用户在弱网提交了订单但响应超时，页面该显示成功还是失败？

**相关题目**：
- [FB-27-EN-P-006 Service Worker 有哪些缓存策略？如何选择？](#FB-27-EN-P-006)
- [FB-27-SC-A-009 如何优化首屏白屏时间](#FB-27-SC-A-009)

**参考资源**：
- [Network Information API — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Network_Information_API)
- [web.dev — 弱网优化](https://web.dev/performance-optimizing-content-efficiency-save-data/)

**口头回答版**：
> 先做检测分档：effectiveType 粗判加小资源实测 RTT 校准，分良好/一般/弱三档。弱网档下：图片切低清档、非 Wi-Fi 不预加载；核心落地页 SSR 直出；接口走 BFF 聚合减少往返，超时设短加指数退避重试，下单类请求优先；体验上关动画和自动播放，骨架屏保底，表单防重复提交，失败给明确重试。SW 缓存壳让二次访问近离线可用。所有指标按网络档分开统计，重点看弱网档下单成功率。
---

<a id="FB-27-SD-A-003"></a>
### FB-27-SD-A-003：设计一个前端导出 50 万行 Excel 不卡页面的方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化、03 浏览器原理
**标签**：性能优化、Web Worker、流式处理、大数据量、文件导出
**出现频率**：低频
**预计回答时长**：15-20 分钟

**题目描述**：
数据平台要求支持前端导出最多 50 万行数据的 Excel 文件。目前直接前端组装 xlsx 的实现在 5 万行时页面就卡死。请设计方案，让导出过程页面保持可交互，并控制内存。

**参考答案**：

1. **需求澄清（第一个要问的：这个任务真该在前端做吗）**
   - 50 万行 Excel 的实际使用场景？xlsx 单 sheet 上限约 104 万行，接近格式极限，且用户用 Excel 打开 50 万行同样卡——**优先方案是评估改为后端异步导出 + 下载中心**。这是架构层面最重要的判断。
   - 若必须前端做（如数据已在本地、内网安全要求），再谈技术方案。

2. **方案设计（前端实现路径）**
   - **数据获取：分页/游标拉取**。不一次性拉 50 万行（接口超时 + 内存峰值），按游标分批拉，每批 5000-10000 行。
   - **生成：放进 Web Worker**。xlsx 组装（如 SheetJS）在 Worker 中执行，主线程完全不被阻塞；Worker 与主线程间用 Transferable（ArrayBuffer 转移）避免结构化克隆大对象的开销。
   - **内存控制：流式/分块写出**。SheetJS 全量 workbook 在内存仍是峰值，改用支持流式的方案（如 ExcelJS 的 `workbook.xlsx.writeBuffer` 仍是一次性，真正流式用 `exceljs` 的 stream writer 或直接生成 CSV——50 万行场景 CSV 是更现实的格式）；分批拉取 + 逐批写入 + 释放已写批次数据。
   - **进度与取消**：Worker 定期 postMessage 进度百分比，UI 显示进度条 + 取消按钮（terminate Worker）。
   - **落盘**：生成 Blob 后 `URL.createObjectURL` 触发下载；超大文件考虑 StreamSaver.js 直接写磁盘绕开内存 Blob。

3. **取舍**
   - CSV vs xlsx：CSV 可真正流式、体积小、生成快，但丢格式（多 sheet、样式、公式）；50 万行导出本质是数据交换，CSV 通常是正确选择，用格式协商（≤5 万行给 xlsx 带样式，更大给 CSV）。
   - 前端 vs 后端：前端导出省了服务端资源，但受标签页内存（约 2-4GB）和用户机器限制，后端异步导出可靠性高一个量级——大导出任务应推动到后端，前端方案是中小数据量（10 万行内）的甜点。

4. **衡量指标**
   - 导出期间主线程长任务数（目标 0）、内存峰值、50 万行导出总耗时、取消响应时间。

**评分维度**：
- 方案边界判断（30%）：是否首先质疑"前端导出 50 万行"的合理性并给出后端异步替代
- Worker 与流式（30%）：Worker 隔离、Transferable、分批流式写出
- 内存控制（20%）：游标分批、批次释放、StreamSaver
- 交互完整性（20%）：进度、取消、失败重试

**常见错误**：
- 一次性接口拉 50 万行 JSON（体积数百 MB），还没到生成阶段浏览器标签页就 OOM 崩溃。
- SheetJS 组装放主线程，页面冻结几分钟，用户以为死机直接关页面，导出前功尽弃。
- 全程把 50 万行的 workbook 对象留在内存，导出完成后不释放，同一会话连续导出几次内存翻倍。
- 只考虑"生成成功"，没有进度反馈和取消能力，大导出时用户无法判断是卡住还是在跑。

**延伸追问**：
- 如果候选人答对了，可追问：如果改成后端异步导出，前端这个"下载中心"页面怎么设计（任务状态、轮询/推送、过期清理）？
- 如果候选人答错了，可引导：Worker 和主线程之间传 50 万行数据，直接 postMessage 会发生什么？（结构化克隆复制一份，内存翻倍）

**相关题目**：
- [FB-27-PE-P-021 Web Worker 在性能优化中的应用](#FB-27-PE-P-021)
- [FB-27-PE-P-002 如何优化 JavaScript 执行性能？](#FB-27-PE-P-002)

**参考资源**：
- [ExcelJS Streaming I/O](https://github.com/exceljs/exceljs#streaming-xlsx)
- [StreamSaver.js](https://github.com/jimmywarting/StreamSaver.js)

**口头回答版**：
> 我第一反应是质疑需求本身：50 万行该优先评估后端异步导出加下载中心。如果必须前端做：数据按游标分批拉，每批五千到一万行；生成放 Web Worker，主线程零阻塞，传输用 Transferable 避免克隆；写出用流式 writer 逐批写逐批释放，50 万行场景更现实的格式是 CSV，可以按量级协商格式；Worker 报进度，UI 给进度条和取消；超大文件用 StreamSaver 直接写盘。指标看导出期间长任务数、内存峰值和总耗时。
---

## 深入题（7 道）{#proficient}

<a id="FB-27-PE-P-001"></a>
### FB-27-PE-P-001：浏览器渲染管线是怎样的？如何利用合成层（Compositor Layer）优化渲染性能？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：27 Performance
**标签**：rendering、reflow-repaint、performance-optimization
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请详细说明浏览器渲染管线各阶段，并解释合成层的作用、创建条件及优化注意事项。

**参考答案**：

浏览器渲染管线（关键路径）：

```text
JavaScript → Style → Layout → Paint → Composite
```

各阶段说明：

| 阶段 | 作用 |
|------|------|
| JavaScript | 执行 JS，修改样式或 DOM |
| Style | 计算匹配选择器，得到每个元素的 computed style |
| Layout | 计算元素几何位置和尺寸（重排） |
| Paint | 将元素绘制为光栅化图层（重绘） |
| Composite | 将多个图层合并为最终屏幕图像 |

合成层（Compositor Layer）：
- 浏览器将页面分成多个图层，每个图层可以独立光栅化和合成。
- GPU 负责合成层的最终绘制，适合动画和复杂页面。

会触发创建独立合成层的常见条件：
- `transform: translate3d()` / `scale3d()` / `rotate3d()`
- `opacity` 动画
- `will-change: transform, opacity`
- `position: fixed` / `position: sticky`
- 3D transform、video、canvas、iframe
- 覆盖在其他合成层之上的元素（overlap）

优化手段：

1. **动画优先使用 transform / opacity**：

```css
.ball {
  will-change: transform;
  transform: translate3d(0, 0, 0); /* 强制创建合成层 */
}
```

2. **避免大面积重绘**：
   - 将频繁动画的元素提升到独立合成层，减少对其他元素的影响。

3. **谨慎使用 will-change**：
   - 提前告知浏览器准备动画，但动画结束后应移除，避免占用过多 GPU 内存。

```css
.animated {
  will-change: transform;
}
.animation-done {
  will-change: auto;
}
```

4. **避免层爆炸（Layer Explosion）**：
   - 大量使用 `translateZ(0)` 会创建过多合成层，消耗 GPU 内存。
   - 使用 Chrome DevTools Layers 面板检查层数量和原因。

合成层的代价：
- 每个合成层都需要 GPU 内存来存储纹理。
- 层过多时，合成阶段本身也会成为瓶颈。
- 移动端 GPU 内存有限，更容易出现性能问题。

**评分维度**：
- 能完整描述渲染管线五个阶段（30%）
- 能说明合成层创建条件和 GPU 合成机制（30%）
- 能给出 transform/opacity/will-change 等优化方案并指出层爆炸风险（40%）

**常见错误**：
- 认为 `will-change` 可以随便加，越多越好。
- 动画使用 `top`/`left` 而非 `transform`，导致每帧重排。
- 忽略合成层内存开销，移动端层爆炸。

**延伸追问**：
- 什么是隐式合成层（implicit compositing）？如何避免它导致的层爆炸？
- 如何查看当前页面有哪些合成层？

**相关题目**：
- [FB-27-CO-B-004 重排和重绘的区别](#FB-27-CO-B-004)
- [FB-27-PE-P-002 JavaScript 执行优化](#FB-27-PE-P-002)

**参考资源**：
- [web.dev - How browsers work](https://web.dev/articles/how-browsers-work)
- [web.dev - Stick to compositor-only properties](https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count)

**口头回答版**：
> 浏览器渲染管线分 JavaScript、Style、Layout、Paint、Composite 五个阶段。Layout 是重排，Paint 是重绘，Composite 是合成。合成层是浏览器把页面元素分层，让 GPU 来合成。像 transform、opacity、will-change、fixed 定位都会创建合成层。优化动画时尽量用 transform 和 opacity，这样只走合成阶段；可以用 will-change 提示浏览器，但动画结束要去掉，避免层爆炸和 GPU 内存爆掉。不要滥用 translateZ(0)。

---

<a id="FB-27-PE-P-002"></a>
### FB-27-PE-P-002：如何优化 JavaScript 执行性能？请从任务调度、长任务拆分、主线程释放等角度说明。

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：27 Performance
**标签**：core-web-vitals、performance-optimization、frontend-engineering
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请系统性地说明 JavaScript 执行性能优化的方法，重点包括长任务识别、任务拆分、调度策略和主线程释放。

**参考答案**：

JavaScript 是单线程的，长时间占用主线程会阻塞用户输入、动画和渲染，直接影响 INP 和 TBT。

优化策略：

1. **识别长任务**：
   - Chrome DevTools Performance 面板中超过 50ms 的任务标记为 Long Task。
   - `PerformanceObserver` 可监控长任务：

```javascript
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log('Long Task:', entry.duration, entry.attribution);
  }
});
observer.observe({ entryTypes: ['longtask'] });
```

2. **任务拆分与让出主线程**：

```javascript
async function runInChunks(tasks, chunkSize = 50) {
  for (let i = 0; i < tasks.length; i += chunkSize) {
    const chunk = tasks.slice(i, i + chunkSize);
    chunk.forEach(t => t());
    if (i + chunkSize < tasks.length) {
      await yieldToMain();
    }
  }
}

function yieldToMain() {
  if ('scheduler' in window && scheduler.yield) {
    return scheduler.yield();
  }
  return new Promise(resolve => setTimeout(resolve, 0));
}
```

3. **使用 Web Worker 卸载计算**：

```javascript
// main.js
const worker = new Worker('worker.js');
worker.postMessage({ data: largeArray });
worker.onmessage = (e) => updateUI(e.data);

// worker.js
self.onmessage = (e) => {
  const result = e.data.data.map(heavyCompute);
  self.postMessage(result);
};
```

4. **使用 requestIdleCallback / Scheduler**：
   - `requestIdleCallback` 在浏览器空闲时执行低优先级任务。
   - React Scheduler 提供优先级调度，可在用户交互时暂停低优先级工作。

```javascript
requestIdleCallback((deadline) => {
  while (deadline.timeRemaining() > 0 && tasks.length > 0) {
    runNextTask();
  }
});
```

5. **减少重渲染和 DOM 操作**：
   - 使用虚拟 DOM diff、批量更新、虚拟滚动、DocumentFragment。
   - 避免在循环中频繁读取布局属性（forced synchronous layout）。

6. **代码层面优化**：
   - 减少嵌套循环、使用 Map/Set 替代数组查找。
   - 避免创建大量临时对象，减少 GC 压力。
   - 使用 `requestAnimationFrame` 合并 DOM 更新。

策略选择：

| 场景 | 推荐方案 |
|------|---------|
| 大量同步计算 | 任务切片 / Web Worker |
| 用户交互响应 | 事件防抖节流、优先处理输入 |
| 后台数据处理 | requestIdleCallback / Scheduler |
| 动画 | requestAnimationFrame + transform |

**评分维度**：
- 能从识别、拆分、调度、卸载四个层面展开（40%）
- 能给出 PerformanceObserver、scheduler.yield、Web Worker 等代码示例（30%）
- 能根据场景选择合适策略（30%）

**常见错误**：
- 把所有任务都放 Web Worker，忽略通信成本。
- 使用 `setTimeout(..., 0)` 但不控制 chunk 粒度。
- 忽略主线程释放后可能导致的执行顺序和状态一致性问题。

**延伸追问**：
- `scheduler.yield()` 和 `requestIdleCallback` 的优先级和兼容性如何？
- 如何保证任务拆分后数据的一致性？

**相关题目**：
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)
- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)
- [FB-27-CD-P-004 实现一个任务调度器](#FB-27-CD-P-004)

**参考资源**：
- [web.dev - Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
- [web.dev - Scheduler API](https://web.dev/articles/scheduler)

**口头回答版**：
> JS 执行优化的核心是不让主线程被长任务占满。首先要识别长任务，用 PerformanceObserver 监控超过 50 毫秒的任务；然后把大任务拆成小块，每块执行完让出主线程，可以用 scheduler.yield 或 setTimeout；纯计算可以放到 Web Worker；不紧急的后台任务用 requestIdleCallback；动画用 requestAnimationFrame。还要避免循环里频繁读写布局属性，减少 GC 压力。关键是根据场景选方案：计算多用 Worker 或切片，交互要立刻响应，后台任务放低优先级。

---

<a id="FB-27-PE-P-003"></a>
### FB-27-PE-P-003：如何排查和优化前端内存泄漏？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：27 Performance
**标签**：memory-leak、garbage-collection、weakmap-weakset
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请说明常见的前端内存泄漏场景，以及如何使用 Chrome DevTools 排查和优化。

**参考答案**：

常见内存泄漏场景：

1. **全局变量意外挂载**：

```javascript
function leak() {
  leakedData = new Array(10_000_000).fill('x'); // 未声明，挂在 window 上
}
```

2. **闭包引用未释放**：

```javascript
function createLeak() {
  const bigData = new Array(10_000_000).fill('x');
  return function() {
    console.log(bigData.length); // 即使外部不再需要，bigData 仍被闭包持有
  };
}
const handlers = [];
handlers.push(createLeak());
```

3. **DOM 引用未清理**：

```javascript
const elements = [];
function removeElement(el) {
  el.parentNode.removeChild(el);
  elements.push(el); // 仍然引用已移除的 DOM 节点
}
```

4. **事件监听器未移除**：

```javascript
class Component {
  constructor() {
    this.handleResize = () => { /* ... */ };
    window.addEventListener('resize', this.handleResize);
  }
  destroy() {
    // 忘记 removeEventListener
  }
}
```

5. **定时器/回调未清理**：

```javascript
const timer = setInterval(() => { /* ... */ }, 1000);
// 组件卸载时未 clearInterval
```

6. **第三方库 / 单例持有引用**：
   - 如全局 store、缓存未设置上限。

排查方法（Chrome DevTools）：

1. **Performance 面板**：
   - 录制一段时间，观察 JS Heap 是否持续上升且不下降。

2. **Memory 面板**：
   - 拍摄 Heap Snapshot，比较操作前后的对象数量。
   - 使用 Comparison 视图定位增长最多的对象类型。

3. **Allocation instrumentation on timeline**：
   - 记录分配时间线，查看哪些函数在持续分配内存。

优化手段：

```javascript
// 1. 组件卸载时清理
useEffect(() => {
  const handler = () => {};
  window.addEventListener('resize', handler);
  const timer = setInterval(() => {}, 1000);
  return () => {
    window.removeEventListener('resize', handler);
    clearInterval(timer);
  };
}, []);

// 2. 使用 WeakMap/WeakSet 避免强引用
const cache = new WeakMap();
cache.set(element, data); // element 被回收后，cache 中对应项自动释放

// 3. 限制缓存大小
class LRUCache {
  constructor(max = 100) { this.max = max; this.map = new Map(); }
  get(key) { /* ... */ }
  set(key, value) {
    if (this.map.size >= this.max) {
      const firstKey = this.map.keys().next().value;
      this.map.delete(firstKey);
    }
    this.map.set(key, value);
  }
}
```

**评分维度**：
- 能列举 4 种以上内存泄漏场景（30%）
- 能使用 DevTools Performance/Memory 描述排查流程（30%）
- 能给出清理、WeakMap、LRU 等优化代码（40%）

**常见错误**：
- 认为现代框架会自动处理所有内存泄漏，忽略手动监听和定时器。
- 使用 `WeakMap` 时传入原始值作为 key（必须是对象）。
- 只看 Heap Snapshot 某一刻，不做对比分析。

**延伸追问**：
- WeakMap 和 Map 在垃圾回收上有什么区别？
- SPA 路由切换时常见的内存泄漏有哪些？

**相关题目**：
- [FB-27-PE-P-002 JavaScript 执行优化](#FB-27-PE-P-002)
- [FB-27-PE-P-001 浏览器渲染管线](#FB-27-PE-P-001)

**参考资源**：
- [web.dev - Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems/)
- [MDN - Memory Management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 常见内存泄漏有：全局变量没声明挂在 window 上；闭包引用了大对象没释放；DOM 节点删了但还保存在数组里；事件监听没移除；定时器没清；第三方缓存没上限。排查用 Chrome DevTools：Performance 面板看 JS Heap 是不是一直涨；Memory 面板拍 Heap Snapshot 做对比，看哪种对象增长最多。优化要养成清理习惯，组件卸载时 removeEventListener、clearInterval；可以用 WeakMap 避免强引用；大缓存要做 LRU 限制大小。

---

<a id="FB-27-CD-P-004"></a>
### FB-27-CD-P-004：实现一个基于 `requestIdleCallback` 的任务调度器

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：27 Performance
**标签**：performance-optimization、frontend-engineering
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请手写一个任务调度器，能够将多个低优先级任务拆分到浏览器空闲时间执行，并支持任务取消和优先级控制。

**参考答案**：

核心思路：
- 使用 `requestIdleCallback` 在浏览器空闲时执行任务。
- 每个任务执行前检查剩余空闲时间 `deadline.timeRemaining()`。
- 如果当前帧时间不够，将剩余任务推迟到下一次空闲回调。
- 支持任务取消：用 id 标记任务，取消时从队列移除。

实现：

```javascript
class IdleScheduler {
  constructor() {
    this.tasks = new Map(); // id -> { fn, priority }
    this.nextId = 1;
    this.isScheduled = false;
  }

  addTask(fn, priority = 0) {
    const id = this.nextId++;
    this.tasks.set(id, { fn, priority });
    this.schedule();
    return id;
  }

  cancelTask(id) {
    return this.tasks.delete(id);
  }

  schedule() {
    if (this.isScheduled || this.tasks.size === 0) return;
    this.isScheduled = true;
    requestIdleCallback(this.runTasks.bind(this));
  }

  runTasks(deadline) {
    this.isScheduled = false;

    // 按优先级排序
    const sorted = Array.from(this.tasks.entries())
      .sort((a, b) => b[1].priority - a[1].priority);

    while (
      (deadline.timeRemaining() > 0 || deadline.didTimeout) &&
      sorted.length > 0
    ) {
      const [id, task] = sorted.shift();
      if (!this.tasks.has(id)) continue; // 可能已被取消

      try {
        task.fn();
      } catch (e) {
        console.error('Idle task error:', e);
      }
      this.tasks.delete(id);
    }

    // 未执行完的任务继续调度
    if (this.tasks.size > 0) {
      this.schedule();
    }
  }
}

// 使用示例
const scheduler = new IdleScheduler();

const ids = [];
for (let i = 0; i < 1000; i++) {
  ids.push(
    scheduler.addTask(() => {
      console.log('task', i);
    }, i % 10)
  );
}

// 取消部分任务
scheduler.cancelTask(ids[5]);
```

增强版：支持可中断任务（任务返回是否完成）：

```javascript
class IdleScheduler {
  // ...
  runTasks(deadline) {
    this.isScheduled = false;
    const sorted = Array.from(this.tasks.entries())
      .sort((a, b) => b[1].priority - a[1].priority);

    while (
      (deadline.timeRemaining() > 0 || deadline.didTimeout) &&
      sorted.length > 0
    ) {
      const [id, task] = sorted.shift();
      if (!this.tasks.has(id)) continue;

      const done = task.fn();
      if (done !== false) {
        this.tasks.delete(id);
      }
    }

    if (this.tasks.size > 0) this.schedule();
  }
}

// 任务返回 false 表示未完成，下次继续
scheduler.addTask(() => {
  const chunk = getNextChunk();
  processChunk(chunk);
  return isFinished();
});
```

兼容性处理：

```javascript
const requestIdleCallback =
  window.requestIdleCallback ||
  function (cb) {
    const start = performance.now();
    return setTimeout(() => {
      cb({
        didTimeout: false,
        timeRemaining() {
          return Math.max(0, 50 - (performance.now() - start));
        },
      });
    }, 1);
  };
```

注意事项：
- `requestIdleCallback` 不保证立即执行，紧急任务不应依赖它。
- 每个任务应足够小，避免单次任务本身成为长任务。
- 支持 `didTimeout` 处理，即使超时也要执行部分任务。

**评分维度**：
- 能正确使用 requestIdleCallback 和 timeRemaining（30%）
- 能实现任务队列、优先级排序、取消功能（40%）
- 能提到兼容性和任务粒度假设备（30%）

**常见错误**：
- 一次性执行所有任务，不检查 deadline。
- 任务执行完没有从队列移除，导致重复执行。
- 忽略 `didTimeout`，在浏览器繁忙时完全不执行。

**延伸追问**：
- React Scheduler 和 requestIdleCallback 有什么关系？
- 如果浏览器不支持 requestIdleCallback，如何 polyfill？

**相关题目**：
- [FB-27-PE-P-002 JavaScript 执行优化](#FB-27-PE-P-002)
- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)

**参考资源**：
- [MDN - requestIdleCallback](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestIdleCallback)
- [React Scheduler 源码](https://github.com/facebook/react/tree/main/packages/scheduler)

**口头回答版**：
> 实现一个基于 requestIdleCallback 的调度器，核心是把任务存在一个队列里，等浏览器空闲时按优先级执行。每次执行前看 deadline.timeRemaining() 还剩多少时间，时间不够就把剩下的任务留到下一次空闲回调。任务用 Map 存，返回 id 可以取消。要考虑兼容性，不支持 requestIdleCallback 时可以用 setTimeout 模拟一个 deadline。任务要拆得足够小，避免自己变成长任务；紧急任务不要放这里。

---

<a id="FB-27-CO-P-005"></a>
### FB-27-CO-P-005：实验室数据（Lab Data）和真实用户数据（Field Data / RUM）有什么区别？分别适用于什么场景？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：27 Performance
**标签**：core-web-vitals、observability
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比实验室数据和真实用户数据（RUM）的区别，并说明在实际项目中如何结合使用它们。

**参考答案**：

| 维度 | Lab Data（实验室数据） | Field Data / RUM（真实用户数据） |
|------|----------------------|--------------------------------|
| 来源 | Lighthouse、WebPageTest、本地 DevTools | 真实用户浏览器采集 |
| 环境 | 可控、模拟网络/CPU | 真实网络、设备、缓存状态 |
| 指标 | FCP、LCP、CLS、TBT、Speed Index 等 | LCP、INP、CLS、FCP、TTFB 等 |
| 稳定性 | 高，可复现 | 波动大，受用户群体影响 |
| 适用场景 | 开发调试、CI 门禁、回归测试 | 真实体验评估、业务决策、告警 |
| 缺点 | 无法覆盖所有用户环境 | 噪声大，需足够样本量 |

典型工具：
- **Lab Data**：Lighthouse、WebPageTest、Chrome DevTools Performance。
- **Field Data**：Chrome User Experience Report（CrUX）、`web-vitals` 库自采集、自建 RUM 平台。

如何结合使用：

```text
1. 开发阶段：Lighthouse 本地诊断，快速定位问题。
2. 预发/CI 阶段：Lighthouse CI 设置分数和指标门禁。
3. 上线后：web-vitals 采集真实用户数据，按百分位（p75/p90/p99）分析。
4. 告警：RUM 指标劣化时触发告警，再用 Lab Data 复现和修复。
```

示例：使用 `web-vitals` 库采集 RUM：

```javascript
import { onLCP, onINP, onCLS } from 'web-vitals';

function sendToAnalytics(metric) {
  fetch('/analytics', {
    method: 'POST',
    body: JSON.stringify({
      name: metric.name,
      value: metric.value,
      id: metric.id,
      rating: metric.rating, // 'good' | 'needs-improvement' | 'poor'
      page: location.pathname,
    }),
    keepalive: true,
  });
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
```

CrUX 与自建 RUM 的区别：
- CrUX 是 Google 官方大数据，覆盖广但粒度粗，只能到页面级或源站级。
- 自建 RUM 可携带业务维度（用户类型、AB 实验、设备、网络类型），定位更精准。

**评分维度**：
- 能清楚对比 Lab Data 和 Field Data 的优劣（40%）
- 能说明各自典型工具和适用场景（30%）
- 能给出 web-vitals 采集代码和结合使用流程（30%）

**常见错误**：
- 只看 Lighthouse 分数，忽略真实用户数据。
- 用少量 RUM 样本得出统计结论。
- 把 TBT（Lab）和 INP（Field）混为一谈。

**延伸追问**：
- CrUX 的数据为什么和你的 RUM 数据有差异？
- RUM 数据应该按哪些维度下钻分析？

**相关题目**：
- [FB-27-EN-A-007 Lighthouse 性能诊断](#FB-27-EN-A-007)
- [FB-27-SD-R-001 性能监控与告警系统设计](#FB-27-SD-R-001)

**参考资源**：
- [web.dev - Lab and field data](https://web.dev/articles/lab-and-field-data)
- [web-vitals 库](https://github.com/GoogleChrome/web-vitals)

**口头回答版**：
> Lab Data 是在实验室环境里测的，比如 Lighthouse、WebPageTest，环境可控、可复现，适合开发和 CI 门禁。Field Data 是真实用户数据，通过 web-vitals 库在浏览器里采集，能反映真实网络、设备、缓存情况，适合上线后监控和告警。实际项目要结合用：开发用 Lighthouse 快速定位，CI 设门禁，上线后用 RUM 看真实指标，异常时再用 Lab Data 复现。RUM 要按 p75 或 p90 看，不能只看平均值。

---

<a id="FB-27-EN-P-006"></a>
### FB-27-EN-P-006：Service Worker 有哪些缓存策略？如何选择？

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：27 Performance
**标签**：cache-strategy、performance-optimization、frontend-engineering
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请说明 Service Worker 常见的缓存策略，并说明在不同资源类型下应如何选择。

**参考答案**：

Service Worker 是浏览器后台运行的脚本，可拦截网络请求、管理缓存，实现离线访问和加速资源加载。

常见缓存策略：

| 策略 | 流程 | 适用资源 |
|------|------|---------|
| **Cache First** | 先读缓存，命中直接返回；未命中再请求并缓存 | 静态资源、图片、字体 |
| **Network First** | 先请求网络，成功返回并更新缓存；失败用缓存 | HTML、API 数据 |
| **Stale-While-Revalidate** | 先返回缓存，同时后台请求更新缓存 | 更新不敏感的静态资源 |
| **Network Only** | 只走网络 | 敏感 API、实时数据 |
| **Cache Only** | 只读缓存 | 预缓存的离线资源 |
| **Race / Cache then Network** | 缓存和网络同时发起，先用快的 | 对实时性有一定要求的资源 |

Stale-While-Revalidate 示例：

```javascript
self.addEventListener('fetch', (event) => {
  if (event.request.destination === 'image') {
    event.respondWith(
      caches.open('images-v1').then(async (cache) => {
        const cached = await cache.match(event.request);
        const fetchPromise = fetch(event.request).then((response) => {
          cache.put(event.request, response.clone());
          return response;
        });
        return cached || fetchPromise;
      })
    );
  }
});
```

Workbox 配置示例：

```javascript
import { registerRoute } from 'workbox-routing';
import { StaleWhileRevalidate, CacheFirst, NetworkFirst } from 'workbox-strategies';
import { CacheableResponsePlugin } from 'workbox-cacheable-response';

// 静态资源：Cache First
registerRoute(
  ({ request }) =>
    request.destination === 'style' ||
    request.destination === 'script' ||
    request.destination === 'font',
  new CacheFirst({
    cacheName: 'static-assets',
    plugins: [new CacheableResponsePlugin({ statuses: [0, 200] })],
  })
);

// API：Network First
registerRoute(
  ({ url }) => url.pathname.startsWith('/api/'),
  new NetworkFirst({
    cacheName: 'api-cache',
    networkTimeoutSeconds: 3,
  })
);
```

策略选择原则：
- **静态资源**：Cache First + 长期缓存，配合文件名 hash。
- **HTML 入口**：Network First 或 Stale-While-Revalidate，保证内容新鲜。
- **API 数据**：Network First + 短缓存，或根据业务定制。
- **用户个性化数据**：Network Only 或私有缓存。

注意事项：
- 缓存清理：SW 更新时清理旧缓存，避免存储无限增长。
- 缓存版本：通过 cacheName 版本号管理，如 `static-v2`。
- HTTPS 要求：Service Worker 必须在 HTTPS 下运行。
- 不要缓存跨域请求的 opaque 响应，除非明确需要。

**评分维度**：
- 能说出 4 种以上缓存策略及流程（40%）
- 能根据资源类型选择合适策略（30%）
- 能给出 Service Worker 或 Workbox 代码示例（30%）

**常见错误**：
- 所有资源都用 Cache First，导致内容更新不及时。
- Service Worker 缓存不清理，存储持续增长。
- 忽略 HTTPS 要求，本地开发正常但线上无法注册。

**延伸追问**：
- 如何保证 Service Worker 更新后用户能尽快使用新版本？
- Service Worker 缓存和 HTTP 缓存是什么关系？

**相关题目**：
- [FB-27-CO-B-007 HTTP 缓存策略](#FB-27-CO-B-007)
- [FB-27-SC-R-005 CDN 与边缘缓存架构](#FB-27-SC-R-005)

**参考资源**：
- [web.dev - Service Workers](https://web.dev/articles/service-workers-cache-storage)
- [Workbox 文档](https://developer.chrome.com/docs/workbox/)

**口头回答版**：
> Service Worker 常见的缓存策略有 Cache First、Network First、Stale-While-Revalidate、Network Only、Cache Only。静态资源用 Cache First，命中缓存最快；HTML 和 API 用 Network First，保证最新；不常变的资源用 Stale-While-Revalidate，先返回缓存再后台更新。实现可以直接写 fetch 事件，也可以用 Workbox。要注意缓存版本管理和清理，SW 更新后要删掉旧缓存。Service Worker 必须在 HTTPS 下运行。

---

<a id="FB-27-PE-P-007"></a>
### FB-27-PE-P-007：字体加载优化有哪些策略？FOUT、FOIT、FOF 分别是什么？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：27 Performance
**标签**：core-web-vitals、reflow-repaint、performance-optimization
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释字体加载过程中 FOUT、FOIT、FOF 的含义，并说明如何通过 `font-display` 和其他手段优化字体加载。

**参考答案**：

字体加载三阶段现象：

| 现象 | 全称 | 描述 |
|------|------|------|
| **FOIT** | Flash of Invisible Text | 自定义字体加载前，文字不可见 |
| **FOUT** | Flash of Unstyled Text | 先用 fallback 字体显示，加载完成后再切换 |
| **FOF** | Flash of Faux Text | 浏览器用合成方式模拟字重/斜体，显示不正确 |

`font-display` 取值：

| 值 | 行为 | 适用场景 |
|----|------|---------|
| `auto` | 浏览器默认行为 | 一般不建议 |
| `block` | 短 FOIT（约 3s），然后 FOUT | 品牌字体必须显示 |
| `swap` | 立即 FOUT | 可读性优先，推荐 |
| `fallback` | 短暂 FOIT（约 100ms），然后 swap | 平衡 |
| `optional` | 在缓存期内 FOIT，否则用 fallback | 性能优先，不切换 |

推荐配置：

```css
@font-face {
  font-family: 'Brand';
  src: url('/fonts/brand.woff2') format('woff2');
  font-display: swap;
  font-weight: 400 700;
  unicode-range: U+4E00-9FFF; /* 中文字体按需加载 */
}
```

优化手段：

1. **预加载关键字体**：

```html
<link rel="preload" as="font" href="/fonts/brand.woff2" type="font/woff2" crossorigin />
```

2. **使用现代字体格式**：
   - WOFF2 体积最小，优先使用。
   - 可变字体（Variable Fonts）用一个文件覆盖多个字重，减少请求。

3. **减少字体子集**：
   - 使用 `unicode-range` 只加载需要的字符。
   - 中文字体通过子集化工具拆分常用字。

4. **Font Face Observer / Font Loading API**：

```javascript
const font = new FontFace('Brand', 'url(/fonts/brand.woff2)');
font.load().then(() => {
  document.fonts.add(font);
  document.documentElement.classList.add('fonts-loaded');
});
```

5. **调整 fallback 字体尺寸（size-adjust / ascent-override）**：

```css
@font-face {
  font-family: 'Brand Fallback';
  src: local('Arial');
  size-adjust: 107%;
  ascent-override: 90%;
}
```

通过让 fallback 字体和自定义字体的尺寸更接近，减少切换时的 CLS。

**评分维度**：
- 能区分 FOUT、FOIT、FOF（30%）
- 能说明 font-display 各值的行为和适用场景（30%）
- 能给出预加载、子集化、fallback 调整等优化手段（40%）

**常见错误**：
- 所有字体都用 `font-display: block`，导致 FOIT 过长。
- 预加载字体但不加 `crossorigin`，导致重复请求。
- 忽略字体切换对 CLS 的影响。

**延伸追问**：
- 可变字体如何减少请求和体积？
- 中文字体子集化有哪些方案？

**相关题目**：
- [FB-27-PE-A-002 如何优化 CLS](#FB-27-PE-A-002)
- [FB-27-SC-A-006 预加载、预取、预连接](#FB-27-SC-A-006)

**参考资源**：
- [web.dev - Optimize WebFont loading](https://web.dev/articles/optimize-webfont-loading)
- [web.dev - Avoid invisible text during font loading](https://web.dev/articles/avoid-invisible-text)

**口头回答版**：
> 字体加载时会有 FOIT，就是自定义字体没加载好前文字看不见；FOUT 是先显示 fallback 字体，加载好了再切换；FOF 是浏览器用伪字重显示。font-display 控制这个行为：swap 是立刻用 fallback 再切换，可读性好；optional 是如果缓存里有就用，没有就不切换，性能最好；block 是等几秒再切换。优化方法：用 preload 预加载关键字体；用 WOFF2 和可变字体；用 unicode-range 做子集化；调整 fallback 字体尺寸让切换时少跳，降低 CLS。

---

## 架构题（63 道）{#architect}

<a id="FB-27-SD-R-001"></a>
### FB-27-SD-R-001：如何设计一个前端性能监控与告警系统？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：27 Performance
**标签**：observability、performance、performance-optimization
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个前端性能监控与告警系统，能够采集真实用户性能指标、存储、分析、可视化，并在指标劣化时触发告警。要求说明数据采集、传输、存储、计算、告警和可视化各环节。

**参考答案**：

系统目标：
- 采集 Core Web Vitals、资源加载、错误、业务自定义指标。
- 支持按页面、设备、网络、版本、AB 实验等多维度下钻。
- 提供实时告警和趋势分析能力。

整体架构：

```text
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Web/App    │────▶│  SDK / Beacon │────▶│  Gateway    │
│  客户端      │     │  数据采集     │     │  接收/鉴权  │
└─────────────┘     └─────────────┘     └──────┬──────┘
                                               │
                          ┌────────────────────┼────────────────────┐
                          ▼                    ▼                    ▼
                   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                   │  实时流处理  │    │  离线数仓    │    │  告警引擎    │
                   │  Kafka/Flink│    │  ClickHouse │    │  Rule Engine│
                   └──────┬──────┘    └──────┬──────┘    └──────┬──────┘
                          │                  │                  │
                          ▼                  ▼                  ▼
                   ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
                   │  实时看板    │    │  离线报表    │    │  告警通知    │
                   │  Grafana    │    │  BI / 自研  │    │  企微/邮件   │
                   └─────────────┘    └─────────────┘    └─────────────┘
```

各环节设计：

1. **数据采集（SDK）**：

```javascript
import { onLCP, onINP, onCLS, onTTFB, onFCP } from 'web-vitals';

class PerfMonitor {
  constructor(config) {
    this.endpoint = config.endpoint;
    this.init();
  }

  init() {
    onLCP(this.report.bind(this));
    onINP(this.report.bind(this));
    onCLS(this.report.bind(this));
    onTTFB(this.report.bind(this));
    onFCP(this.report.bind(this));

    // 资源加载监控
    new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        this.report({ name: 'resource', value: entry.responseEnd, ...entry });
      }
    }).observe({ type: 'resource', buffered: true });
  }

  report(metric) {
    const payload = {
      ...metric,
      url: location.href,
      pathname: location.pathname,
      ua: navigator.userAgent,
      deviceType: this.getDeviceType(),
      timestamp: Date.now(),
      sessionId: this.getSessionId(),
    };
    navigator.sendBeacon(this.endpoint, JSON.stringify(payload));
  }
}
```

2. **数据传输**：
   - 使用 `sendBeacon` 保证页面卸载时也能上报。
   - 批量压缩后上报，减少请求数。
   - 采样率控制：全量采集成本高，可按用户/页面采样（如 10%）。

3. **数据存储**：
   - 实时数据：Kafka + Flink / ClickHouse，适合高并发写入和聚合查询。
   - 离线数据：Hive / S3，用于长期趋势分析和成本控制。
   - 元数据：MySQL / Redis，存储页面映射、版本、告警规则。

4. **指标计算**：
   - 按 p50/p75/p90/p99 分位计算。
   - 按页面、设备、网络、版本、地域等维度下钻。
   - 计算 PASS 率：如 LCP ≤ 2.5s 的占比。

5. **告警设计**：

```yaml
rules:
  - name: LCP 劣化
    metric: lcp_p75
    condition: > 2500
    duration: 10m
    window: 5m
    channels: [wecom, email]
  - name: INP 劣化
    metric: inp_p75
    condition: > 200
    duration: 5m
    channels: [wecom]
```

告警策略：
- 避免毛刺误报，使用滑动窗口和多条件组合。
- 按业务线/页面分级，核心页面告警阈值更严格。
- 告警升级机制：持续劣化时升级通知级别。

6. **可视化**：
   - 实时看板：Grafana 或自研，展示关键指标趋势。
   - 分布图：瀑布图、热力图、散点图分析长尾问题。
   - 关联分析：把性能指标与发布版本、错误率、业务转化率关联。

**评分维度**：
- 能完整设计采集、传输、存储、计算、告警、可视化六层架构（40%）
- 能说明 web-vitals 采集、sendBeacon、采样、分位计算等关键点（30%）
- 能考虑成本、误报、多维度下钻等架构权衡（30%）

**常见错误**：
- 全量采集导致存储和计算成本失控。
- 告警只看平均值，忽略 p75/p90 长尾。
- 只采集不分析，缺少与业务指标的关联。

**延伸追问**：
- 如何保证页面 unload 时数据不丢失？
- 性能监控 SDK 本身如何不拖慢页面性能？

**相关题目**：
- [FB-27-CO-P-005 实验室数据与真实用户数据](#FB-27-CO-P-005)
- [FB-27-EN-A-007 Lighthouse 性能诊断](#FB-27-EN-A-007)

**参考资源**：
- [web.dev - Measure performance in the field](https://web.dev/articles/field-data)
- [Google Chrome UX Report](https://developer.chrome.com/docs/crux/)

**口头回答版**：
> 设计前端性能监控系统，分六层。采集层用 web-vitals SDK 在浏览器里收集 LCP、INP、CLS 等指标，用 sendBeacon 上报，支持采样。传输层做批量压缩和鉴权。存储层用 Kafka 接实时流，ClickHouse 做聚合查询，S3 存长期数据。计算层按 p75、p90 分位，按页面、设备、版本下钻。告警层设滑动窗口规则，比如 LCP p75 超过 2.5 秒持续 10 分钟就发企微。可视化用 Grafana 做看板，还要把性能指标和发布、业务转化率关联起来分析。

---

<a id="FB-27-SD-R-002"></a>
### FB-27-SD-R-002：如何设计性能预算（Performance Budget）和 CI 门禁系统？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：27 Performance
**标签**：performance、github-actions、performance-optimization、frontend-engineering
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一套性能预算和 CI 门禁机制，防止前端应用在迭代过程中性能回退。要求说明预算指标、工具链、门禁流程和失败处理策略。

**参考答案**：

性能预算是为关键指标和资源体积设定上限，作为工程纪律阻止性能劣化进入主干。

预算指标分类：

| 类型 | 指标示例 | 典型阈值 |
|------|---------|---------|
| 时间类 | LCP、INP、CLS、FCP、TBT | LCP ≤ 2.5s，INP ≤ 200ms |
| 体积类 | JS Bundle、CSS、图片 | 首页 JS ≤ 200KB（gzip） |
| 请求类 | 请求数、第三方脚本数 | 首屏请求 ≤ 50 |
| 分数类 | Lighthouse Performance Score | ≥ 90 |
| 自定义 | 路由切换时间、TTI | 依业务定义 |

工具链：

```text
本地开发 ──▶ Lighthouse CLI / webpack-bundle-analyzer
   │
   ▼
PR/MR ──▶ Lighthouse CI / bundlesize / size-limit
   │
   ▼
预发环境 ──▶ 全链路压测 / 真实环境 RUM 基线
   │
   ▼
线上 ──▶ RUM 监控 + 告警
```

Lighthouse CI 配置示例：

```json
{
  "ci": {
    "collect": {
      "url": ["http://localhost:3000/", "http://localhost:3000/product/123"],
      "numberOfRuns": 3
    },
    "assert": {
      "assertions": {
        "categories:performance": ["error", { "minScore": 0.9 }],
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "cumulative-layout-shift": ["error", { "maxNumericValue": 0.1 }],
        "total-byte-weight": ["warn", { "maxNumericValue": 500000 }]
      }
    },
    "upload": {
      "target": "temporary-public-storage"
    }
  }
}
```

Bundle 体积门禁（size-limit）：

```json
[
  {
    "path": "dist/index.js",
    "limit": "150 KB",
    "running": false
  },
  {
    "path": "dist/index.js",
    "limit": "3 s",
    "running": true
  }
]
```

CI 门禁流程：

```text
1. 开发者提交 PR
2. CI 构建产物
3. 跑 Lighthouse / size-limit / 构建分析
4. 与基线（base branch）对比
5. 任一指标超过预算 → PR 阻塞，必须修复或申请豁免
6. 通过后在 dashboard 中记录趋势
```

失败处理策略：
- **硬门禁（Hard Gate）**：关键指标（LCP、INP、CLS、JS 体积）失败即阻塞合并。
- **软门禁（Soft Gate）**：次要指标失败只警告，由 reviewer 决策。
- **豁免机制**：业务紧急时可申请临时提升预算，但需记录技术债并限期恢复。
- **基线漂移**：定期 review 预算，根据业务增长和用户环境调整。

最佳实践：
- 预算要具体、可量化，避免“越快越好”的模糊目标。
- 与业务目标对齐，如转化率和性能指标的相关性。
- 可视化趋势，让团队感知每次迭代的影响。

**评分维度**：
- 能设计多维度性能预算指标体系（30%）
- 能说明 Lighthouse CI、size-limit 等工具链集成（30%）
- 能设计软硬门禁、豁免、基线调整等流程（40%）

**常见错误**：
- 预算指标过于宽松，失去约束意义。
- 只看总体积，不拆分首屏/非首屏。
- 没有基线对比，只看绝对值。

**延伸追问**：
- 如何处理第三方脚本体积不可控的问题？
- 性能预算和代码审查如何结合？

**相关题目**：
- [FB-27-EN-A-007 Lighthouse 性能诊断](#FB-27-EN-A-007)
- [FB-27-SD-R-003 性能基线设计](#FB-27-SD-R-003)

**参考资源**：
- [web.dev - Performance budgets](https://web.dev/articles/performance-budgets-101)
- [Lighthouse CI 文档](https://github.com/GoogleChrome/lighthouse-ci)
- [size-limit](https://github.com/ai/size-limit)

**口头回答版**：
> 性能预算是给关键指标和资源体积设上限，防止迭代中性能回退。指标分时间类、体积类、请求类、分数类，比如 LCP 2.5 秒、首页 JS 200KB、Lighthouse 90 分。工具链可以用 Lighthouse CI 跑时间指标，size-limit 或 bundlesize 控制包体积。CI 流程是每次 PR 构建后跑这些检查，和主干基线对比，超预算就阻塞合并，重要指标硬门禁，次要指标软警告。还要支持豁免机制，业务紧急可以申请临时提高，但要记技术债。预算要定期 review，根据业务和环境调整。

---

<a id="FB-27-SD-R-003"></a>
### FB-27-SD-R-003：如何为大型前端项目建立性能基线（Performance Baseline）？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：27 Performance
**标签**：performance、observability、frontend-engineering
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请说明性能基线的概念、建立方法和维护策略。如何确保基线既能反映真实用户体验，又能在持续迭代中保持有效？

**参考答案**：

性能基线是指在某一时点、某一环境下，前端应用关键性能指标的标准参考值。它是性能优化、回归防护和团队沟通的基准。

基线指标体系：

| 层级 | 指标 | 采集方式 |
|------|------|---------|
| 页面级 | LCP、INP、CLS、FCP、TTFB | RUM + Lab |
| 资源级 | JS/CSS/图片体积、请求数、缓存命中率 | 构建分析 + 网络监控 |
| 交互级 | 路由切换时间、首交互时间、长任务数 | RUM |
| 业务级 | 转化率、跳出率与性能指标相关性 | 业务数据 |

建立步骤：

1. **定义关键页面**：
   - 首页、商品详情页、结算页、搜索结果页等核心流程页面。

2. **选择环境和设备**：
   - 实验室：Moto G4 模拟、慢 4G、CPU 4x 降速。
   - 真实用户：按设备等级（高/中/低端）、网络类型（4G/5G/WiFi）分组。

3. **采集数据**：
   - Lab：Lighthouse、WebPageTest 固定脚本，每天至少跑一次。
   - RUM：web-vitals SDK 采集真实用户 p75/p90。

4. **确定基线值**：
   - 取稳定运行 2-4 周后的 p75 值作为基线。
   - 基线 = 当前可接受水平，不一定是目标水平。

5. **建立 dashboard**：
   - 展示每个页面、每个指标的当前值、基线、目标值。
   - 标记异常波动和版本关联。

维护策略：

```text
基线 = 稳定期 p75 值
预算 = 基线 + 容差（如 +10% 或 +200ms）
目标 = 行业推荐值（如 LCP ≤ 2.5s）
```

- **定期校准**：每季度 review 一次，考虑业务增长、新设备、网络升级。
- **版本锚定**：基线与代码版本关联，便于追溯是哪次发布引入变化。
- **容差机制**：允许短期波动，但持续超过容差需排查。
- **分层基线**：核心页面更严格，长尾页面可放宽。

基线应用：
- **CI 对比**：PR 性能与基线对比，偏差超过阈值则告警。
- **发布评估**：发布前后对比基线，决定是否回滚。
- **技术规划**：根据与目标的差距制定季度优化 OKR。

**评分维度**：
- 能说明基线的定义和分层指标体系（30%）
- 能描述从采集到确定基线的完整步骤（30%）
- 能设计维护、校准、容差、应用策略（40%）

**常见错误**：
- 把基线设为目标值，导致一上来就全线飘红。
- 基线只取一次，不随业务和环境变化更新。
- 只看平均值，不看分位数和分布。

**延伸追问**：
- 基线和性能预算有什么区别和联系？
- 如何处理发布新版本后基线自然上升的情况？

**相关题目**：
- [FB-27-SD-R-002 性能预算与 CI 门禁](#FB-27-SD-R-002)
- [FB-27-SD-R-001 性能监控与告警系统](#FB-27-SD-R-001)

**参考资源**：
- [web.dev - Establish performance baselines](https://web.dev/articles/performance-baseline)
- [web.dev - Performance budgets](https://web.dev/articles/performance-budgets-101)

**口头回答版**：
> 性能基线就是我们在稳定状态下，关键性能指标的标准参考值。建立基线要先定义核心页面，选好测试环境，比如 Moto G4、慢 4G；然后用 Lighthouse 和 web-vitals 采集数据，取运行稳定后 p75 的值作为基线。基线不等于目标，基线加上容差就是性能预算。维护上要定期校准，每季度 review，因为业务和网络环境会变；核心页面严格，长尾页面宽松。基线用来在 CI 里做对比、发布时评估、做技术规划。

---

<a id="FB-27-CP-R-004"></a>
### FB-27-CP-R-004：假设你负责一个大型电商首页的性能优化，请给出整体优化策略。

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：27 Performance
**标签**：core-web-vitals、performance-optimization、frontend-engineering
**出现频率**：高频
**预计回答时长**：20-30 分钟

**题目描述**：
请针对大型电商首页的加载和交互性能，给出从网络、渲染、资源、架构到监控的系统性优化方案。

**参考答案**：

电商首页特点：
- 模块多、图片多、第三方脚本多、动态内容多。
- 首屏直接影响转化率和跳出率。
- 大促时流量激增，对稳定性和性能要求极高。

优化策略分层：

1. **网络层**：
   - CDN 加速静态资源，边缘缓存 HTML（如 Cloudflare / Akamai / 阿里云 CDN）。
   - 启用 HTTP/2 或 HTTP/3，减少连接开销。
   - 开启 Brotli/Gzip 压缩。
   - DNS 预解析和预连接关键域名。

2. **服务端与渲染策略**：
   - 首页使用 SSG + CDN，TTFB 降到最低。
   - 动态模块（如个性化推荐）使用 ISR 或 Edge SSR，静态骨架优先返回。
   - 接口聚合，减少前端请求数。

3. **资源优化**：
   - 首屏图片使用 WebP/AVIF + 响应式图片 + preload/fetchpriority。
   - 非首屏图片懒加载，广告位预留尺寸避免 CLS。
   - JS/CSS 按路由和模块拆分，关键 CSS 内联。
   - 第三方脚本（埋点、广告、客服）延迟加载或异步加载。

4. **渲染优化**：
   - 避免首屏大量同步 JS 执行，使用任务切片。
   - 轮播、tab 切换等交互用 transform/opacity，走合成层。
   - 长列表使用虚拟滚动或分页。
   - Hydration 优化：React 18 Selective Hydration、Vue 的异步组件 hydration。

5. **缓存策略**：
   - 静态资源文件名加 hash，设一年强缓存。
   - HTML 用 SWR / 短缓存，保证更新及时。
   - Service Worker 缓存静态资源，支持离线兜底。

6. **大促保障**：
   - 降级预案：非核心模块可开关、图片降质、关闭部分动画。
   - 预热 CDN，提前推送关键资源到边缘节点。
   - 限流和熔断，防止后端拖垮前端体验。

7. **监控与闭环**：
   - RUM 监控 LCP/INP/CLS，按页面、模块、AB 实验下钻。
   - Lab 监控 Lighthouse 分数和体积预算。
   - 大促期间实时大盘，异常自动告警。

优先级矩阵：

| 优化项 | 收益 | 成本 | 优先级 |
|--------|------|------|--------|
| 图片格式/响应式/懒加载 | 高 | 低 | P0 |
| 关键 CSS 内联 + JS 延迟 | 高 | 中 | P0 |
| SSG + CDN | 高 | 中 | P0 |
| 第三方脚本治理 | 高 | 中 | P1 |
| Hydration 优化 | 中 | 高 | P1 |
| 虚拟滚动 | 中 | 中 | P1 |

**评分维度**：
- 能从网络、服务端、资源、渲染、缓存、监控多维度展开（40%）
- 能结合电商首页特点给出针对性方案（30%）
- 能考虑大促、降级、优先级等技术管理因素（30%）

**常见错误**：
- 只谈前端优化，忽略服务端和 CDN。
- 所有模块都预加载，导致带宽竞争。
- 忽略第三方脚本对 INP 和 CLS 的影响。

**延伸追问**：
- 大促时如果 CDN 边缘节点命中率下降，如何快速定位？
- 电商首页个性化推荐模块如何兼顾性能和实时性？

**相关题目**：
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)
- [FB-27-SC-R-005 CDN 与边缘缓存架构](#FB-27-SC-R-005)

**参考资源**：
- [web.dev - Fast load times](https://web.dev/articles/fast)
- [web.dev - Optimize e-commerce sites](https://web.dev/articles/e-commerce)

**口头回答版**：
> 电商首页优化要分层做。网络层用 CDN、HTTP/2、Brotli、DNS 预解析；服务端用 SSG 加 CDN，让 TTFB 最低，动态模块用 ISR 或 Edge SSR；资源层首屏图片用 WebP/AVIF、响应式、preload，非首屏懒加载，JS/CSS 拆分、关键 CSS 内联；渲染层避免同步长任务，动画用 transform，长列表虚拟滚动；缓存层静态资源一年强缓存，HTML 短缓存，Service Worker 兜底；监控层用 RUM 看 LCP、INP、CLS，Lighthouse 做 Lab 监控。大促还要准备降级预案，比如图片降质、关动画、模块开关，提前预热 CDN。

---

<a id="FB-27-SC-R-005"></a>
### FB-27-SC-R-005：如何设计 CDN 缓存与边缘计算架构来优化前端性能？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：27 Performance
**标签**：cdn、cache-strategy、edge、global-delivery、performance-optimization
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一套基于 CDN 的前端性能优化架构，包括静态资源缓存、HTML 缓存、边缘计算能力，并说明如何应对缓存失效和动态内容。

**参考答案**：

CDN 在前端性能中的价值：
- 缩短用户到服务器的物理距离，降低 TTFB。
- 分担源站压力，提高可用性和并发能力。
- 边缘计算可在靠近用户的位置执行部分逻辑。

架构分层：

```text
用户 ──▶ 边缘节点（CDN PoP）
          ├── 静态资源缓存（JS/CSS/图片/字体）
          ├── HTML 缓存 / SSG 页面
          └── 边缘计算（Edge Worker）
                    └── 回源到 源站 / API / 对象存储
```

1. **静态资源缓存**：
   - 文件名加 content hash，设置 `Cache-Control: public, max-age=31536000, immutable`。
   - 按文件类型配置不同的缓存 TTL。
   - 启用 Brotli/Gzip 压缩和 HTTP/2 Server Push（如仍支持）。

2. **HTML 缓存策略**：
   - 纯静态页面：长期缓存 + 通过版本号或路径刷新。
   - 半动态页面（如电商首页）：使用 `s-maxage=60, stale-while-revalidate=86400`，边缘可快速返回并后台更新。
   - 强动态页面：不缓存或极短缓存，由 Edge Worker 注入公共部分。

3. **边缘计算（Edge Worker / Cloudflare Workers）**：

```javascript
// Cloudflare Worker 示例：A/B 分流 + 边缘缓存
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const ab = request.headers.get('cookie')?.includes('experiment=A') ? 'A' : 'B';
    
    const cacheKey = new Request(url.toString() + '?ab=' + ab, request);
    const cache = caches.default;
    let response = await cache.match(cacheKey);
    
    if (!response) {
      response = await fetch(request, { cf: { cacheTtl: 300 } });
      response = new Response(response.body, response);
      response.headers.append('Cache-Control', 'public, max-age=300');
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
    }
    
    return response;
  }
};
```

边缘计算适用场景：
- A/B 测试分流（避免回源）。
- 地理/设备相关的页面变体。
- 轻量级 SSR/ISR（如 Next.js on Vercel Edge）。
- 鉴权、限流、灰度发布。

4. **缓存失效策略**：
   - 静态资源通过文件名 hash 自然失效，不需要主动 purge。
   - HTML 和 API 使用版本号、ETag、Last-Modified 或 CDN purge API。
   - 设计灰度发布时，按版本路径（如 `/v2/index.html`）部署，避免全站刷新。

5. **动态内容处理**：
   - 边缘侧包含（ESI）：将页面分为可缓存和不可缓存片段。
   - 骨架屏 + 客户端 hydrate：先返回静态骨架，再由 JS 拉取动态数据。
   - GraphQL/CDN 缓存：对查询结果做片段缓存。

6. **监控与调优**：
   - 监控 CDN 命中率、回源率、TTFB、边缘节点分布。
   - 命中率低于预期时检查缓存 key 配置、Vary 头、Cookie 透传。

**评分维度**：
- 能设计静态资源、HTML、API 的分层缓存策略（40%）
- 能说明边缘计算的适用场景和代码示例（30%）
- 能处理缓存失效、动态内容、命中率监控等问题（30%）

**常见错误**：
- 所有 HTML 都长期缓存，导致内容更新不及时。
- Cookie 未正确剥离，导致每个用户命中不同缓存。
- 忽略回源带宽成本，命中率低时不优化。

**延伸追问**：
- CDN 缓存 key 通常包含哪些字段？如何配置 Vary？
- 边缘 SSR 和源站 SSR 相比有什么优势和限制？

**相关题目**：
- [FB-27-CO-B-007 HTTP 缓存策略](#FB-27-CO-B-007)
- [FB-27-EN-P-006 Service Worker 缓存策略](#FB-27-EN-P-006)
- [FB-27-CO-A-008 SSR、SSG、ISR 对比](#FB-27-CO-A-008)

**参考资源**：
- [web.dev - Content delivery networks](https://web.dev/articles/content-delivery-networks)
- [Cloudflare Workers 文档](https://developers.cloudflare.com/workers/)
- [Vercel Edge Functions](https://vercel.com/docs/functions/edge-functions)

**口头回答版**：
> CDN 优化前端性能的核心是把资源放到离用户近的节点。静态资源文件名加 hash，设一年缓存；HTML 看情况，静态页长期缓存，半动态用 stale-while-revalidate，动态页短缓存或不缓存。边缘计算可以做 A/B 分流、轻量 SSR、灰度发布，减少回源。缓存失效方面，静态资源靠 hash，HTML 用 purge 或版本路径。要注意 Cookie 和 Vary 头，否则每个用户都命不中缓存。还要监控命中率和回源率，命中率低要排查配置。

---

<a id="FB-27-SD-R-006"></a>
### FB-27-SD-R-006：如何设计一个前端性能可视化大盘（Performance Dashboard）？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：27 Performance
**标签**：observability、performance-optimization
**出现频率**：低频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个前端性能可视化大盘，面向不同角色（开发、产品、管理层）展示性能数据。说明数据源、指标设计、可视化方案和权限管理。

**参考答案**：

大盘目标：
- 开发：快速定位性能瓶颈和回归点。
- 产品：理解性能对用户体验和业务指标的影响。
- 管理层：掌握核心页面健康度和优化 ROI。

数据架构：

```text
RUM SDK ──▶ 数据网关 ──▶ Kafka ──▶ Flink 实时聚合
                                  ──▶ ClickHouse 明细查询
                                  ──▶ 离线数仓（趋势/归因）
```

指标设计：

| 角色 | 关注指标 | 可视化 |
|------|---------|--------|
| 管理层 | LCP/INP/CLS PASS 率、性能分数趋势、业务转化率关联 | 仪表盘、周/月趋势 |
| 产品 | 页面级加载时间、用户分布、劣化页面 Top10 | 漏斗、表格 |
| 开发 | 长任务、资源瀑布、错误堆栈、版本对比 | 瀑布图、火焰图、散点图 |

可视化方案：

1. **核心指标看板**：
   - 展示 LCP/INP/CLS 的 p75/p90/p99 趋势。
   - 用红黄绿标示是否通过 Google 推荐阈值。

2. **页面矩阵**：
   - 表格展示各页面 LCP/INP/CLS，支持排序和下钻。

3. **分布图**：
   - 直方图展示 LCP 分布，识别长尾用户。
   - 散点图展示 LCP 与转化率关系。

4. **瀑布图 / 火焰图**：
   - 单个会话的资源加载时序。
   - Lab 数据可集成 WebPageTest 瀑布图。

5. **告警事件叠加**：
   - 在趋势图上标记发布、告警、优化事件，便于归因。

权限管理：
- 管理层：只看汇总和趋势。
- 产品经理：看自己负责业务的页面。
- 开发：可看原始 trace 和明细。
- SRE：可看告警配置和系统健康度。

交互设计：
- 支持时间范围、页面、设备、网络、版本、地域筛选。
- 支持下钻：从页面 → 会话 → 单个资源加载详情。
- 支持对比：本周 vs 上周、当前版本 vs 上一版本。

技术选型：
- 实时查询：ClickHouse + Grafana / 自研图表库（ECharts/AntV）。
- 存储：短期热数据 ClickHouse，长期冷数据 S3 + Presto。
- 后端：Node.js / Go 提供聚合 API。

**评分维度**：
- 能按角色设计分层指标和视图（30%）
- 能设计数据源、存储、聚合架构（30%）
- 能考虑下钻、对比、告警叠加、权限等交互需求（40%）

**常见错误**：
- 大盘只展示平均值，忽略分位数和分布。
- 指标过多过杂，不同角色找不到重点。
- 缺乏与业务指标的关联，无法体现性能价值。

**延伸追问**：
- 如何保证大盘本身的性能，避免查询过慢？
- 性能数据涉及用户隐私，如何做好脱敏和合规？

**相关题目**：
- [FB-27-SD-R-001 性能监控与告警系统](#FB-27-SD-R-001)
- [FB-27-SD-R-003 性能基线设计](#FB-27-SD-R-003)

**参考资源**：
- [web.dev - Performance dashboards](https://web.dev/articles/performance-budgets-101)
- [ECharts 官方文档](https://echarts.apache.org/)

**口头回答版**：
> 性能可视化大盘要面向不同角色设计。管理层看 PASS 率、趋势和与转化的关系；产品看各页面加载时间和劣化排名；开发看长任务、资源瀑布、错误明细。数据源来自 RUM SDK 和 Lighthouse Lab 数据，经过 Kafka 实时聚合到 ClickHouse，长期数据放 S3。可视化用仪表盘、趋势图、分布直方图、瀑布图。要支持按页面、设备、版本、地域筛选，支持下钻到单个会话，还要能在趋势上叠加发布和告警事件。权限上分管理层看汇总、开发看明细。

---

<a id="FB-27-CP-R-007"></a>
### FB-27-CP-R-007：SPA、MPA、Islands 架构在性能上各有什么优劣？如何选择？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：27 Performance
**标签**：ssr、rendering、performance-optimization、micro-frontend
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请对比 SPA（单页应用）、MPA（多页应用）、Islands 架构在性能上的表现，并说明在不同业务场景下如何选型。

**参考答案**：

三种架构对比：

| 维度 | SPA | MPA | Islands |
|------|-----|-----|---------|
| 首屏加载 | 需下载完整框架 + 路由代码 | 每页独立加载，首屏只加载当前页所需 | 静态 HTML 优先，局部交互组件按需 hydrate |
| 路由切换 | 快，无整页刷新 | 慢，整页重新加载 | 介于两者之间 |
| JS 体积 | 总体积大，但首次后复用 | 每页体积小，但重复依赖多 | 静态部分无 JS，交互组件按需加载 |
| 交互响应 | 框架内部处理，复杂状态管理 | 页面级刷新，状态难保持 | 局部 hydration，响应快 |
| SEO | 依赖 SSR/SSG | 天然友好 | 天然友好 |
| 复杂度 | 中（路由、状态管理） | 低 | 高（需要识别 islands 边界） |

性能特点分析：

**SPA**：
- 优点：路由切换快，用户体验接近原生应用。
- 缺点：首屏需要加载和解析大量 JS，hydration 可能阻塞主线程，影响 INP。
- 优化：代码分割、懒加载路由、 SSR/SSG + selective hydration。

**MPA**：
- 优点：每页独立，首屏只加载当前页面资源；无 hydration 开销。
- 缺点：页面切换需重新加载，公共依赖重复下载；状态共享复杂。
- 优化：公共依赖提取、预加载下一页、Service Worker 缓存公共资源。

**Islands 架构**：
- 代表框架：Astro、Fresh（Deno）、Marko。
- 页面大部分为静态 HTML，只有交互组件（islands）才加载 JS 并 hydrate。
- 优点：首屏 JS 极小，SEO 友好，交互组件隔离加载。
- 缺点：架构复杂度高，组件间通信和状态共享需要额外设计。

代码示例（Astro Islands）：

```astro
---
import Carousel from '../components/Carousel.astro';
import SearchBox from '../components/SearchBox.jsx';
---
<html>
  <body>
    <Carousel /> <!-- 静态，无 JS -->
    <SearchBox client:visible /> <!-- 进入视口时才 hydrate -->
  </body>
</html>
```

选型建议：

| 场景 | 推荐架构 |
|------|---------|
| 内容型站点、博客、文档 | MPA / Islands |
| 强交互后台系统、复杂状态 | SPA |
| 营销页、落地页、内容电商 | Islands |
| 大型平台，既有内容又有复杂交互 | 混合：核心页面 Islands/MPA，后台 SPA |

未来趋势：
- Islands 和 React Server Components 都在推动“按需交互”的方向。
- 没有银弹，架构选型应基于页面类型、团队能力、SEO 要求和性能目标。

**评分维度**：
- 能从首屏、路由切换、JS 体积、SEO、复杂度多维度对比三者（40%）
- 能给出具体框架示例和代码（20%）
- 能根据业务场景给出选型建议（40%）

**常见错误**：
- 认为 SPA 一定比 MPA 快（忽略首屏和 hydration 成本）。
- 认为 Islands 架构适合所有场景（复杂交互开发成本高）。
- 忽略团队技术栈和可维护性，只看性能。

**延伸追问**：
- React Server Components 和 Islands 架构有什么异同？
- 如果一个大型平台要迁移到 Islands 架构，你会怎么规划？

**相关题目**：
- [FB-27-CO-A-008 SSR、SSG、ISR 对比](#FB-27-CO-A-008)
- [FB-27-CP-R-004 电商首页性能优化](#FB-27-CP-R-004)

**参考资源**：
- [Astro Islands 架构](https://docs.astro.build/en/concepts/islands/)
- [web.dev - Rendering on the Web](https://web.dev/articles/rendering-on-the-web)
- [Fresh 架构](https://fresh.deno.dev/docs/concepts/architecture)

**口头回答版**：
> SPA 首屏需要加载整个框架，路由切换快但 hydration 可能阻塞主线程；MPA 每页独立加载，没有 hydration 开销，但页面切换慢、公共依赖重复；Islands 是大部分静态 HTML，只有交互组件才加载 JS，首屏 JS 很小。内容型站点适合 MPA 或 Islands，复杂后台系统适合 SPA，营销页落地页适合 Islands。选型要看业务特点，没有绝对好坏。像 Astro 的 Islands 可以让组件按 client:visible 进入视口才 hydrate，显著减少首屏 JS。
<a id="FB-27-CO-A-009"></a>
### FB-27-CO-A-009：请解释 FCP、LCP、CLS、INP、TTFB 的含义。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 FCP、LCP、CLS、INP、TTFB 的含义。。

**参考答案**：

五个指标覆盖加载与交互漏斗的不同阶段：

| 指标 | 含义 | 良好阈值（p75） | 所处阶段 |
|------|------|----------------|---------|
| TTFB | 从发起请求到收到响应第一个字节的时间 | ≤ 800ms | 网络 + 服务端响应 |
| FCP | 首次有文本、图片或 canvas 内容绘制到屏幕的时间 | ≤ 1.8s | 首次绘制 |
| LCP | 视口内最大内容元素渲染完成的时间 | ≤ 2.5s | 主要内容可见 |
| INP | 页面生命周期内交互到下一次绘制的延迟（近似最差交互） | ≤ 200ms | 交互响应 |
| CLS | 页面生命周期内意外布局偏移的累计分数 | ≤ 0.1 | 视觉稳定性 |

要点补充：

- 只有 LCP、INP、CLS 属于 Core Web Vitals 三项核心指标；TTFB、FCP 是辅助诊断指标，用于定位问题发生在网络层还是渲染层。
- INP 于 2024 年 3 月正式取代 FID：FID 只统计首次输入的延迟部分，INP 覆盖整个页面生命周期内所有交互的完整耗时（输入延迟 + 事件处理 + 渲染延迟）。
- 所有指标按真实用户数据 75 分位判定：p75 达到"良好"线即视为通过。


**评分维度**：
- 五个指标含义准确（60%）
- 能说明哪些是 Core Web Vitals（20%）
- 能说明优化方向（20%）

---

**常见错误**：

- 把 FID 当作现行交互指标，不知道它已被 INP 取代：FID 只看首次输入延迟，INP 覆盖所有交互的完整耗时，两者不可混用。
- 把 TTFB 说成 Core Web Vitals 之一：核心指标只有 LCP、INP、CLS，TTFB 和 FCP 是辅助诊断指标。
- 阈值记混：把 LCP 的"差"线 4s 当成"良好"线，良好线实际是 2.5s。
- 认为 CLS 反映加载快慢：它衡量视觉稳定性，与速度无关。


**延伸追问**：

- INP 取代 FID 之后，排查交互卡顿时的分析思路有什么变化？
- 如何用 PerformanceObserver 采集 LCP，并拿到具体的 LCP 元素？

**相关题目**：

- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-CO-B-003 FCP、TTFB、LCP、TBT 的区别](#FB-27-CO-B-003)

**参考资源**：

- [web.dev - Web Vitals](https://web.dev/articles/vitals)
- [web.dev - INP](https://web.dev/articles/inp)

**口头回答版**：

> 这五个指标对应页面加载和交互的不同阶段。TTFB 是收到服务器第一个字节的时间，反映网络和服务端；FCP 是第一次有内容画出来；LCP 是首屏最大元素画完的时间，2.5 秒以内算好；INP 是用户交互到下一次绘制的延迟，200 毫秒以内算好，它已经取代了旧的 FID；CLS 是页面内容意外偏移的累计分数，0.1 以内算好。其中 LCP、INP、CLS 是 Core Web Vitals 三项核心指标，TTFB 和 FCP 是辅助定位问题用的。
<a id="FB-27-CO-A-010"></a>
### FB-27-CO-A-010：什么是 Core Web Vitals？Google 为什么重视它们？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是 Core Web Vitals？Google 为什么重视它们。

**参考答案**：

Core Web Vitals 是 Google 提出的一组衡量真实用户体验的核心指标，共三项：

- **LCP**（Largest Contentful Paint，最大内容绘制）：衡量**加载性能**，良好线为 ≤ 2.5s（p75）。
- **INP**（Interaction to Next Paint，交互到下一次绘制）：衡量**交互响应性**，良好线为 ≤ 200ms。
- **CLS**（Cumulative Layout Shift，累计布局偏移）：衡量**视觉稳定性**，良好线为 ≤ 0.1。

Google 重视它的原因：

1. **可量化的用户体验**：这三项分别对应用户最直接感知的"快、顺、稳"，Google 内部研究显示页面达到良好阈值可显著降低跳出率。
2. **搜索排名信号**：自 2021 年 Page Experience 更新起，Core Web Vitals 被纳入 Google 搜索排名因素。它是弱信号——内容相关性仍占主导，但在内容质量相近时体验更好的页面有排名优势。
3. **统一工程语言**：CrUX、Search Console、Lighthouse、PageSpeed Insights 全部围绕这组指标对齐，让 SEO、产品和前端团队有了共同的度量口径。

实际落地时的注意点：

- 指标基于真实用户数据（CrUX / RUM）的 75 分位评估，实验室分数好不代表线上通过。
- 达标要按页面类型（模板）分组看，单页达标不代表整站达标。



**评分维度**：
- 能列出三个指标（40%）
- 能解释各自代表的体验维度（40%）
- 能联系业务价值（20%）

---

**常见错误**：

- 仍把 FID 列为三项之一：FID 已于 2024 年 3 月被 INP 取代。
- 夸大其排名权重：Core Web Vitals 是弱排名信号，内容质量和相关性仍是主导因素，把它说成"决定排名的关键"是不准确的。
- 只报指标名，说不出三项分别对应加载、交互、视觉稳定三个体验维度。
- 以为 Lighthouse 实验室分数高就等于线上 Core Web Vitals 通过：评估依据是真实用户 p75 数据。


**延伸追问**：

- Core Web Vitals 与 Lighthouse Performance Score 是什么关系？为什么两者可能不一致？
- 为什么 Google 选择 75 分位而不是平均值作为评估口径？

**相关题目**：

- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)

**参考资源**：

- [web.dev - Web Vitals](https://web.dev/articles/vitals)
- [Google Search Central - Understanding page experience](https://developers.google.com/search/docs/appearance/page-experience)

**口头回答版**：

> Core Web Vitals 是 Google 定的三个用户体验核心指标：LCP 看加载快不快，2.5 秒以内算好；INP 看交互顺不顺，200 毫秒以内算好；CLS 看页面稳不稳，0.1 以内算好。Google 重视它，一是这三项确实对应用户最直接的感受，数据证明达标能降低跳出；二是它从 2021 年起就是搜索排名信号之一，虽然权重不高，但内容质量相近时体验好的页面会占优。要注意它是按真实用户 75 分位评估的，实验室跑分高不代表线上就算通过。
<a id="FB-27-CP-A-001"></a>
### FB-27-CP-A-001：重排和重绘有什么区别？如何减少重排？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
重排和重绘有什么区别？如何减少重排。

**参考答案**：

**核心区别**：

- **重排（Reflow / Layout）**：元素的几何属性（尺寸、位置、盒模型）发生变化，浏览器必须重新计算布局。它可能影响后续兄弟元素乃至整棵渲染树，代价高。
- **重绘（Repaint）**：元素外观属性（颜色、背景、阴影）变化但不影响几何信息，浏览器只需重新光栅化该元素，代价低于重排。

触发重排的常见操作：

```text
修改 width/height/margin/padding/top/left/font-size/display
读取 offsetWidth/offsetHeight/clientTop/scrollTop/getBoundingClientRect()（强制同步布局）
窗口 resize、内容增删、字体加载完成
```

减少重排的手段：

1. **批量读写分离**：先集中读取布局信息，再集中写入，避免强制同步布局：

```javascript
// 差：循环内读写交错，每次写入后读取都会触发同步重排
for (const el of items) {
  el.style.width = el.offsetWidth + 10 + 'px';
}

// 好：先读后写
const widths = items.map(el => el.offsetWidth);
items.forEach((el, i) => {
  el.style.width = widths[i] + 10 + 'px';
});
```

2. **动画只用 `transform` 和 `opacity`**：它们不经过 Layout/Paint，直接走合成（Composite）阶段。
3. **离线批量修改 DOM**：用 `DocumentFragment`、克隆节点替换，或先 `display: none` 改完再恢复（两次重排代替 N 次）。
4. **用 class 切换代替逐条写 style**：一次 class 变更合并多个样式修改。
5. **缩小影响范围**：对独立模块使用 CSS `contain: layout paint`，或把动画元素提升为独立合成层。



**评分维度**：
- 能区分重排重绘（40%）
- 能给出至少 3 个优化方法（40%）
- 能举代码示例（20%）

---

**常见错误**：

- 认为 `visibility: hidden` 或颜色变化也会触发重排：它们只触发重绘，不影响布局。
- 在循环中反复读取 `offsetHeight` 后立即写入，造成强制同步布局（layout thrashing），一帧内触发多次完整重排。
- 认为 `display: none` 的元素也参与重排：它不在渲染树中，不计算布局。
- 动画用 `top/left` 逐帧修改，每帧都触发重排，应改用 `transform: translate()`。


**延伸追问**：

- 什么是强制同步布局（Forced Synchronous Layout）？在 Chrome DevTools 里怎么发现它？
- 为什么 `transform` 和 `opacity` 动画不触发重排？它们在渲染管线的哪个阶段处理？

**相关题目**：

- [FB-27-CO-B-004 重排和重绘的区别](#FB-27-CO-B-004)
- [FB-27-PE-P-001 浏览器渲染管线与合成层优化](#FB-27-PE-P-001)

**参考资源**：

- [web.dev - Avoid large, complex layouts and layout thrashing](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing)
- [CSS Triggers](https://csstriggers.com/)

**口头回答版**：

> 重排是元素的几何信息变了，浏览器要重新算布局，比如改宽高、margin、位置；重绘只是外观变了，比如颜色、背景，布局不用重算，所以重排代价大得多。减少重排的关键：一是读写分离，不要在循环里读一次 offsetHeight 写一次样式，那会造成强制同步布局；二是动画只用 transform 和 opacity，它们直接走合成阶段不碰布局；三是批量改 DOM，用 DocumentFragment 或者 class 切换一次性改完；四是给独立模块加 contain，缩小重排影响面。
<a id="FB-27-CO-A-011"></a>
### FB-27-CO-A-011：什么是虚拟列表？它的实现原理是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是虚拟列表？它的实现原理是什么。

**参考答案**：

虚拟列表（Virtual List）是长列表性能优化的经典方案：**只渲染可视区及上下少量缓冲区的列表项**，DOM 节点数从 O(N) 降到 O(可视条数)，十万级数据也能流畅滚动。

固定高度场景的核心计算：

1. 总高度 `totalHeight = items.length * itemHeight`，用一个占位元素撑开，保证滚动条比例正确。
2. 起始索引 `startIndex = Math.floor(scrollTop / itemHeight)`。
3. 可视数量 `visibleCount = Math.ceil(viewportHeight / itemHeight)`。
4. 结束索引 `endIndex = min(startIndex + visibleCount + overscan, length)`，`overscan` 是上下缓冲区（一般 3-5 条），防止快速滚动时白屏。
5. 可见项用绝对定位 `top = index * itemHeight`，或用 `transform: translateY(startIndex * itemHeight)` 整体偏移（性能更好，少改 N 个 top）。

```jsx
function VirtualList({ items, itemHeight = 50, height = 400, overscan = 5 }) {
  const [scrollTop, setScrollTop] = useState(0);
  const start = Math.max(0, Math.floor(scrollTop / itemHeight) - overscan);
  const end = Math.min(
    items.length,
    Math.ceil((scrollTop + height) / itemHeight) + overscan
  );
  return (
    <div style=&#123;&#123; height, overflow: 'auto' &#125;&#125;
         onScroll={e => setScrollTop(e.currentTarget.scrollTop)}>
      <div style=&#123;&#123; height: items.length * itemHeight, position: 'relative' &#125;&#125;>
        {items.slice(start, end).map((item, i) => (
          <div key={item.id}
               style=&#123;&#123; position: 'absolute', top: (start + i) * itemHeight, height: itemHeight &#125;&#125;>
            {item.content}
          </div>
        ))}
      </div>
    </div>
  );
}
```

不定高场景的扩展思路：

- 用已测量高度的缓存数组 + 未测量项的预估高度，渲染后回填真实高度并修正偏移（react-virtuoso、@tanstack/virtual 的做法）。
- 滚动位置修正：插入/删除上方项时要调整 scrollTop，否则视觉跳动。

其他注意点：key 必须用数据唯一 id 而不是数组 index；滚动回调可用 rAF 节流；超大 totalHeight 在部分浏览器有约 3350 万像素的元素高度上限，需要分段处理。


**评分维度**：
- 理解虚拟列表概念（25%）
- 能解释实现原理（35%）
- 能说明适用场景（15%）
- 有代码示例（15%）
- 了解动态高度处理（10%）

---

**常见错误**：

- 用数组 index 作为列表项 key，滚动复用时输入框、勾选状态串行到别的行。
- 忘记撑开总高度容器，滚动条长度和滚动位置完全失真。
- overscan 设为 0，快速滚动时可视区边缘出现白屏闪烁。
- 列表项实际高度不固定，却直接套固定高度公式，导致定位错乱、内容遮挡。


**延伸追问**：

- 列表项高度不固定时，虚拟列表如何定位和修正滚动位置？
- 无限加载 + 虚拟列表结合时，向上翻页要处理哪些问题？

**相关题目**：

- [FB-27-CD-A-005 实现一个固定高度的虚拟列表](#FB-27-CD-A-005)
- [FB-27-PE-P-015 如何优化大型列表渲染性能](#FB-27-PE-P-015)

**参考资源**：

- [react-window 源码](https://github.com/bvaughn/react-window)
- [web.dev - Virtualize long lists](https://web.dev/articles/virtualize-long-lists)

**口头回答版**：

> 虚拟列表就是无论数据有多少条，DOM 里只渲染可视区加上下缓冲区的十几条。核心计算：总高度等于条数乘单项高度，用来撑开滚动条；startIndex 用 scrollTop 除以单项高度；再算可视条数，加几条例缓冲防止快滚白屏；每一项用绝对定位放在 index 乘高度的位置。要注意三点：key 用数据 id 不要用数组下标，否则状态会串；高度不固定时要缓存已测高度、其余用预估值再回填修正；滚动回调最好做 rAF 节流。
<a id="FB-27-SC-A-007"></a>
### FB-27-SC-A-007：节流和防抖有什么区别？分别适用什么场景？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
节流和防抖有什么区别？分别适用什么场景。

**参考答案**：

两者都是限制高频事件触发频率的手段，区别在于执行时机：

- **防抖（Debounce）**：事件停止触发后等待 N 毫秒才执行一次。在等待期内再次触发则重新计时。适合"只关心最终结果"的场景：搜索联想输入、窗口 resize 后的重新布局、表单自动保存。
- **节流（Throttle）**：固定时间窗口内最多执行一次，触发即执行（leading）或在窗口末尾执行（trailing）。适合"过程中也要持续响应"的场景：滚动监听、mousemove 拖拽、滚动加载更多。

参考实现：

```javascript
function debounce(fn, wait = 300) {
  let timer = null;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}

function throttle(fn, wait = 200) {
  let last = 0, timer = null;
  return function (...args) {
    const now = Date.now();
    const remaining = wait - (now - last);
    if (remaining <= 0) {
      clearTimeout(timer); timer = null;
      last = now;
      fn.apply(this, args);            // leading：窗口开始即执行
    } else if (!timer) {
      timer = setTimeout(() => {       // trailing：保证最后一次也执行
        last = Date.now(); timer = null;
        fn.apply(this, args);
      }, remaining);
    }
  };
}
```

选型要点：

- 搜索框联想用防抖（等用户停笔再请求，省请求且避免返回乱序）；但如果要求输入过程中也刷新结果，用节流 + 请求序号或 AbortController 丢弃过期响应。
- 滚动、resize 用节流，且 DOM 读操作多的场景优先改用 `requestAnimationFrame` 节流（与渲染帧对齐，避免帧内多次执行）或 IntersectionObserver（能不用事件就不用）。
- 拖拽场景一般用节流而不是防抖，否则拖动手松开后元素才跳过去，体感断裂。



**评分维度**：
- 能准确区分两者（50%）
- 能给出适用场景（30%）
- 能写出简单实现（20%）

---

**常见错误**：

- 给滚动事件加防抖：滚动过程中回调一直不触发，滚动加载、吸顶等逻辑"卡住不动"，直到用户停止滚动才执行。
- 节流只有 leading 没有 trailing：最后一次输入/滚动结束时的状态被丢弃，例如拖拽终点位置丢失。
- 两者概念说反：把"停止后才执行"说成节流。
- 搜索联想用防抖但不处理响应乱序：先发后至的旧响应覆盖新结果，需要丢弃过期响应或取消旧请求。


**延伸追问**：

- 搜索联想场景下，防抖解决了请求数量问题，响应乱序问题怎么解决？
- `requestAnimationFrame` 节流和 `setTimeout` 节流有什么本质区别？

**相关题目**：

- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)
- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)

**参考资源**：

- [MDN - Debounce](https://developer.mozilla.org/en-US/docs/Glossary/Debounce)
- [web.dev - Optimize INP](https://web.dev/articles/optimize-inp)

**口头回答版**：

> 防抖是事件停下来之后等一段时间才执行一次，期间再触发就重新计时，适合搜索联想、resize 完成后重算布局这种只看最终结果的场景；节流是固定时间窗口里最多执行一次，适合滚动、拖拽这种过程中也要持续响应的场景。实现上防抖就是 clearTimeout 加 setTimeout，节流要处理 leading 和 trailing 两端，trailing 漏了会丢最后一次状态。选型上，滚动别用防抖，不然过程中完全不触发；搜索用防抖但还要处理旧响应覆盖新结果的乱序问题。
<a id="FB-27-CO-A-012"></a>
### FB-27-CO-A-012：代码分割是什么？React 中如何实现？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
代码分割是什么？React 中如何实现。

**参考答案**：

代码分割是把单个大的 JS bundle 拆成多个小 chunk，按需加载，解决的核心问题是：首屏下载和执行了太多当前页面根本用不到的代码，拖慢 LCP 和 INP。

React 中的实现方式：

1. **组件级分割：`React.lazy` + `Suspense`**：

```jsx
import { lazy, Suspense } from 'react';

// 注意：lazy 只支持默认导出的组件
const Dashboard = lazy(() => import('./Dashboard'));

function App() {
  return (
    <ErrorBoundary fallback={<LoadFailed onRetry={() => location.reload()} />}>
      <Suspense fallback={<Skeleton />}>
        <Dashboard />
      </Suspense>
    </ErrorBoundary>
  );
}
```

2. **路由级分割（收益最大、最推荐）**：配合 React Router，把每个页面组件 lazy 化，首屏只下载当前路由的 chunk。

3. **构建层配合**：
   - Webpack/Vite 对动态 `import()` 自动产出独立 chunk；
   - `webpackPrefetch` / `webpackPrefetch` 魔法注释控制预取时机：父 chunk 加载完成后空闲时预取子 chunk；
   - `splitChunks` 把 react、lodash 等公共依赖单独打成 vendor chunk，提高长期缓存命中率。

注意事项：

- `React.lazy` 只支持默认导出，具名导出需要包装一层 `module.then(m => ({ default: m.X }))`。
- 懒加载会引入异步边界：必须有 loading 兜底（避免布局跳动，影响 CLS）和错误兜底（chunk 加载失败常见于发版后旧页面引用已下线的 chunk，需要捕获后引导刷新重试）。
- 不要过度拆分：几十个小 chunk 的请求调度开销和缓存碎片会抵消收益，一般按路由 + 重型组件（图表、编辑器、地图）两级拆分。


**评分维度**：
- 理解代码分割价值（30%）
- 能写出 React 实现（50%）
- 能说明路由分割（20%）

---

**常见错误**：

- `React.lazy` 组件外层忘记包 `Suspense`，运行时直接报错。
- 对具名导出的组件直接 `lazy(() => import('./X'))`，拿到的 module 对象不是组件，渲染报错。
- 每个小组件都 lazy，导致瀑布式串行请求，首屏反而更慢。
- 异步 chunk 加载失败（发版后旧 HTML 引用不存在的 chunk）没有错误边界兜底，页面直接白屏。


**延伸追问**：

- 异步 chunk 加载失败时如何优雅降级？发版导致的 chunk 404 有什么通用解法？
- `Suspense` 和 `React.lazy` 在 SSR 流式渲染下行为有什么不同？

**相关题目**：

- [FB-27-CO-B-006 什么是代码分割](#FB-27-CO-B-006)
- [FB-27-PE-A-010 如何减少首屏 JavaScript 体积](#FB-27-PE-A-010)

**参考资源**：

- [React 官方文档 - lazy](https://react.dev/reference/react/lazy)
- [web.dev - Reduce JavaScript payloads with code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting)

**口头回答版**：

> 代码分割就是把大 bundle 拆成小 chunk 按需加载，解决首屏下载执行了太多用不到的代码的问题。React 里最常用 React.lazy 加 Suspense，lazy 包裹动态 import，Suspense 提供 loading 兜底；路由级分割收益最大，每个页面一个 chunk。构建上 Webpack 和 Vite 对动态 import 自动分包，公共依赖用 splitChunks 打成 vendor chunk 提高缓存命中。要注意 lazy 只支持默认导出，loading 和加载失败的兜底都要有，也别拆得太碎，不然请求太多反而慢。
<a id="FB-27-CP-A-002"></a>
### FB-27-CP-A-002：preload 和 prefetch 有什么区别？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
preload 和 prefetch 有什么区别。

**参考答案**：

两者都是 Resource Hints，区别在于**加载时机和优先级**：

| 指令 | 含义 | 优先级 | 适用资源 |
|------|------|--------|---------|
| `preload` | 提前加载**当前页面**必定用到的资源，浏览器以高优先级立即下载 | 高 | LCP 大图、关键字体、首屏必需的异步 chunk |
| `prefetch` | 浏览器**空闲时**以低优先级下载**下一次导航**可能用到的资源，存入 HTTP 缓存 | 低 | 用户下一步大概率访问的页面/chunk |

```html
<!-- 当前页关键字体：必须带 crossorigin，否则与字体请求构成两次下载 -->
<link rel="preload" href="/fonts/main.woff2" as="font" type="font/woff2" crossorigin>

<!-- 用户大概率要去的下一页 -->
<link rel="prefetch" href="/next-page.html">
```

关键细节：

- `preload` 必须写 `as` 属性（image/font/script/style/fetch…），浏览器据此确定优先级和请求头；不写或写错会导致重复下载或优先级错乱。
- `prefetch` 不保证执行，只是缓存预热，且优先级最低，基本不影响首屏。
- 配套的另外两个 hint：`dns-prefetch` 只提前解析 DNS；`preconnect` 提前完成 DNS + TCP + TLS 握手，适合当前页一定会连的第三方域名（CDN、API），但不要超过几个，握手本身有成本。
- `img` 标签上的 `fetchpriority="high"` 是更细粒度的方案：不需要 preload 也能提升单张图的优先级。

风险：preload 的资源会与首屏其他资源竞争带宽，只对"晚于 CSS/JS 触发但确实关键"的资源使用（典型是 CSS 引用的字体、background-image 大图），滥用反而拖慢 LCP。


**评分维度**：
- 能区分两者（40%）
- 能给出使用示例（30%）
- 能说明优先级差异（20%）
- 了解 dns-prefetch/preconnect（10%）

---

**常见错误**：

- preload 不写 `as` 或写错类型：浏览器无法去重，同一资源被下载两次。
- 用 prefetch 加载当前页关键资源：它优先级最低，起不到加速当前页的作用，关键资源应该用 preload 或 fetchpriority。
- preload 字体时漏掉 `crossorigin`：字体请求始终带 CORS 模式，preload 与实际请求不匹配，重复下载。
- 对所有路由 chunk 都 prefetch：占满带宽和磁盘缓存，用户根本没访问的页面也下载了。


**延伸追问**：

- `preload` 和 `<img fetchpriority="high">` 分别在什么情况下使用？
- HTTP/2 Server Push 和 preload 都想解决"提前下发资源"，为什么 Server Push 被浏览器废弃了？

**相关题目**：

- [FB-27-SC-A-006 preload、prefetch、preconnect 的区别与使用](#FB-27-SC-A-006)
- [FB-27-CO-P-006 Resource Hints 的使用场景](#FB-27-CO-P-006)

**参考资源**：

- [web.dev - Preload critical assets](https://web.dev/articles/preload-critical-assets)
- [MDN - Link types: preload / prefetch](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/rel)

**口头回答版**：

> preload 是提前加载当前页面马上要用的关键资源，高优先级，比如 LCP 大图、关键字体；prefetch 是浏览器空闲时低优先级下载下一页可能用的资源，只是缓存预热。用 preload 必须写 as 属性，字体还要加 crossorigin，否则会重复下载。prefetch 优先级最低，不能指望它加速当前页。另外还有 dns-prefetch 和 preconnect，分别提前做 DNS 解析和建连。原则是 preload 要少而精，滥用会抢首屏带宽，反而拖慢 LCP。
<a id="FB-27-PE-A-004"></a>
### FB-27-PE-A-004：HTTP 缓存中的强缓存和协商缓存有什么区别？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
HTTP 缓存中的强缓存和协商缓存有什么区别。

**参考答案**：

两者是 HTTP 缓存的两个阶段，区别在于**是否发请求到服务器**：

| 类型 | 判断依据 | 命中表现 | 网络请求 |
|------|---------|---------|---------|
| 强缓存 | `Cache-Control: max-age=N`（优先）或 `Expires` | 200（from memory/disk cache） | 不发 |
| 协商缓存 | 强缓存过期后，浏览器携带 `If-None-Match`（对应 ETag）或 `If-Modified-Since`（对应 Last-Modified）询问服务器 | 304 Not Modified（继续用本地副本）或 200 + 新资源 | 发，但 304 只传头部 |

决策流程：

```text
请求资源 → 本地缓存存在且未过期？──是──▶ 直接用强缓存（不发请求）
                │否
                ▼
        带 ETag/Last-Modified 发请求 → 服务器比对
                ├── 未变 → 304，复用本地缓存（只花一次 RTT）
                └── 已变 → 200，下载新资源并更新缓存
```

前端配合方式（工程实践）：

- **带内容 hash 的静态资源**（`app.a1b2c3.js`）：`Cache-Control: public, max-age=31536000, immutable`，内容变 hash 变，天然失效，可以放心长缓存。
- **HTML 入口**：`no-cache`（每次协商）或很短的 max-age，保证发版后用户能拿到新 HTML——它是所有 hash 资源的引用入口，HTML 拿不到新版，静态资源长缓存就白搭。
- `no-cache` ≠ 不缓存，而是"每次都走协商"；`no-store` 才是完全不缓存，用于敏感数据。
- ETag 基于内容（或弱 ETag 基于部分特征），比秒级精度的 Last-Modified 可靠；注意 CDN 开启 gzip 时会修改实体，强 ETag 可能被改写为弱 ETag。



**评分维度**：
- 能区分两种缓存（50%）
- 能说明触发条件和状态码（30%）
- 能说明实际应用（20%）

---

**常见错误**：

- 把 `no-cache` 理解成"不缓存"：它实际是每次都要向服务器协商验证，协商后仍可能 304 复用缓存；真想禁用要用 `no-store`。
- 静态资源文件名不带 hash 却设了一年 max-age：发版后用户继续用旧文件，且只能等缓存自然过期。
- HTML 设置长 max-age：用户迟迟拿不到新入口，新静态资源无法被引用，出现"发了版但没生效"。
- 认为协商缓存"没省流量"：304 节省了响应体传输，只是仍有一次 RTT，这是为新鲜度付出的必要成本。


**延伸追问**：

- `Cache-Control: immutable` 解决了什么问题？为什么配合 hash 文件名才有意义？
- Service Worker 的 CacheStorage 和 HTTP 缓存同时存在时，命中顺序是怎样的？

**相关题目**：

- [FB-27-CO-B-007 HTTP 缓存策略与强缓存、协商缓存](#FB-27-CO-B-007)
- [FB-27-EN-P-006 Service Worker 缓存策略](#FB-27-EN-P-006)

**参考资源**：

- [MDN - HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching)
- [web.dev - HTTP caching](https://web.dev/articles/http-cache)

**口头回答版**：

> 强缓存是浏览器看 Cache-Control 的 max-age，没过期就直接用本地缓存，完全不发请求，状态码是 200 from cache；协商缓存是过期之后带上 ETag 或 Last-Modified 去问服务器，没变就返回 304 继续用本地副本，变了就返回 200 和新资源。工程上的标准做法是：带 hash 的静态资源设一年强缓存加 immutable，HTML 用 no-cache 或短缓存保证发版及时。两个高频误区：no-cache 不是不缓存而是每次协商；没 hash 的资源千万别设长缓存，不然发版不生效。
<a id="FB-27-PE-P-008"></a>
### FB-27-PE-P-008：你如何分析一个页面的性能瓶颈？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
你如何分析一个页面的性能瓶颈。

**参考答案**：

**核心要点**：性能分析是"先建立度量，再形成假设，最后验证修复"的闭环，而不是打开 DevTools 随便看看。推荐按以下顺序进行：

1. **明确问题口径**：先确认是真实用户反馈慢（看 RUM 数据：LCP/INP/CLS 的 p75，按页面、设备、网络分组）还是实验室复现慢。RUM 差但 Lab 好，往往是用户设备/网络/缓存差异；Lab 也差则可以直接在本地深挖。
2. **Lighthouse 跑一遍**：拿到 Performance Score 和 Opportunities 列表，快速定位"资源体积大、未压缩、渲染阻塞"这类确定性问题。
3. **Performance 面板录制交互过程**，重点看：
   - **Main 轨道**：超过 50ms 的 Long Task 及其调用栈（attribution 可定位到具体脚本）；
   - **Experience 轨道**：Layout Shift 发生的时刻和偏移元素；
   - **Frames**：掉帧点对应的任务；
   - 网络瀑布与主线程的交叠：长任务是否在等关键资源。
4. **Network 面板**：瀑布图看关键请求链是否过长（HTML → CSS → 字体 → 图片串行依赖）、体积、TTFB、缓存命中率。
5. **Memory 面板**（如怀疑泄漏）：操作前后拍 Heap Snapshot 对比，看 Detached DOM 和持续增长的对象类型。
6. **归因 → 实验 → 验证**：每次只改一个变量，保留优化前后的 trace 对比，用相同节流条件（Slow 4G + 4x CPU slowdown）复测；上线后看 RUM 同口径数据确认收益。

常见瓶颈与工具的映射：TTFB 高看 Network/服务端日志；LCP 差看 LCP 元素的请求链；INP 差看 Long Task 和 Interactions 轨道；CLS 差看 Experience 轨道和 layout shift 归因。



**评分维度**：
- 工具使用全面（40%）
- 能区分 Lab 和 RUM 数据（30%）
- 有优先级判断（30%）

---

**常见错误**：

- 不做测量直接按经验"优化"（上 SSR、加懒加载），改完无法证明收益，甚至引入回归。
- 只在自己高配 MacBook 上看性能，不开 CPU/网络节流，得出的结论对中低端机不成立。
- 只盯 Network 面板看加载慢，忽略主线程长任务——INP 类卡顿在 Network 上完全看不出来。
- 优化前后不保留 trace 和 RUM 对比数据，被质疑"优化有没有用"时拿不出证据。


**延伸追问**：

- TTFB 正常但 LCP 依然很差，你会按什么顺序排查 LCP 的请求链？
- 用户反馈"滚动卡"，但本地复现不出来，你会怎么通过线上数据定位？

**相关题目**：

- [FB-27-SC-A-008 如何排查页面卡顿](#FB-27-SC-A-008)
- [FB-27-CO-P-005 实验室数据与真实用户数据](#FB-27-CO-P-005)
- [FB-27-EN-A-007 使用 Lighthouse 进行性能诊断](#FB-27-EN-A-007)

**参考资源**：

- [Chrome DevTools - Performance features reference](https://developer.chrome.com/docs/devtools/performance/reference)
- [web.dev - Measure performance in the field](https://web.dev/articles/field-data)

**口头回答版**：

> 分析性能瓶颈我按"先度量、再假设、后验证"来做。第一步看真实用户数据，LCP、INP、CLS 按页面和设备分组，确认问题是线上普遍现象还是个例；第二步用 Lighthouse 快速扫一遍确定性问题；第三步用 Performance 面板录制，重点看长任务、Layout Shift 和掉帧点，Network 看关键请求链和 TTFB；怀疑内存问题再用 Memory 面板拍快照对比。定位后一次只改一个变量，用同样的节流条件复测，保留前后 trace 对比，上线后再看 RUM 确认收益。核心原则是不测量就不动手，优化必须能拿数据证明。
<a id="FB-27-PE-P-009"></a>
### FB-27-PE-P-009：Service Worker 如何提升性能？有哪些注意事项？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
Service Worker 如何提升性能？有哪些注意事项。

**参考答案**：

Service Worker 是运行在独立线程、可拦截页面网络请求的浏览器代理，它对性能的提升主要来自三点：

1. **运行时缓存**：命中 CacheStorage 直接返回，不走网络，二次访问资源加载接近零延迟；配合 Stale-While-Revalidate，用户先拿到缓存内容，后台同时更新缓存。
2. **预缓存（Precache）**：安装阶段把应用外壳（App Shell：HTML 骨架、关键 CSS/JS）写入缓存，弱网/离线也能秒开外壳。
3. **离线兜底与容错**：网络失败时返回缓存副本或降级页面，避免白屏；还能做请求排队、后台同步。

**注意事项（这是面试真正的考察点）**：

1. **生命周期与更新**：新 SW 安装后默认进入 waiting，要等旧页面全部关闭才激活，用户可能长期停留在旧版本。需要在 SW 里 `skipWaiting()` + 页面端提示用户刷新，或监听 `controllerchange` 自动 reload。
2. **缓存什么**：静态资源用 Cache First；HTML 用 Network First 或 SWR，否则发版后用户拿不到新入口；**不要缓存带 Cookie/鉴权的个性化响应**，否则 A 用户的数据会发给 B 用户。
3. **缓存治理**：activate 阶段删除旧版本缓存，给运行时缓存设上限（Workbox 的 ExpirationPlugin），否则存储无限膨胀触发 QuotaExceededError。
4. **HTTPS 要求**：SW 只能在 HTTPS（或 localhost）下注册。
5. **opque 响应**：跨域无 CORS 的响应（status 0）也能被缓存，但无法判断成败，容易把错误页缓存下来，需要显式过滤或配合 CacheableResponsePlugin。
6. **首注册不生效**：SW 注册后首次加载不拦截请求（除非 `clients.claim()`），首次访问的性能收益为零，别用首访数据评估 SW 效果。



**评分维度**：
- 能说明性能提升方式（40%）
- 能列出注意事项（40%）
- 有缓存策略意识（20%）

---

**常见错误**：

- 注册了 SW 但不处理更新流程，新版本发布后用户长时间跑旧代码，线上 bug 修了但用户端不生效。
- HTML 用 Cache First 策略，入口文件被长期缓存，发版失效。
- 缓存携带鉴权信息的 API 响应，导致用户之间数据串号。
- 从不清理旧缓存，存储持续增长，最终写入失败、缓存功能整体失效。


**延伸追问**：

- 新 SW 安装后，如何在"尽快生效"和"不打断用户"之间做更新策略设计？
- SW 的 CacheStorage 和浏览器 HTTP 缓存同时命中时，响应顺序是怎样的？

**相关题目**：

- [FB-27-EN-P-006 Service Worker 缓存策略与选择](#FB-27-EN-P-006)
- [FB-27-CO-B-007 HTTP 缓存策略](#FB-27-CO-B-007)

**参考资源**：

- [web.dev - Service workers and the Cache Storage API](https://web.dev/articles/service-workers-cache-storage)
- [Workbox 文档](https://developer.chrome.com/docs/workbox)

**口头回答版**：

> Service Worker 提升性能主要靠三点：运行时缓存让二次访问接近零网络延迟；预缓存 App Shell 让弱网离线也能秒开；网络失败时缓存兜底防白屏。但坑也都在注意事项里：一是生命周期，新 SW 默认要等旧页面全关才激活，不处理用户会一直用旧版本，需要 skipWaiting 加刷新提示；二是缓存策略，静态资源 Cache First，HTML 要 Network First 或 SWR，不然发版不生效，带鉴权的响应绝对不能缓存，会串数据；三是缓存要设上限并清理旧版本，不然撑爆配额；最后它必须在 HTTPS 下用，而且首次注册当次访问是不拦截的。
<a id="FB-27-PE-P-010"></a>
### FB-27-PE-P-010：什么是关键渲染路径？如何优化？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是关键渲染路径？如何优化。

**参考答案**：

关键渲染路径（Critical Rendering Path）是浏览器把 HTML/CSS/JS 变成首屏像素所必经的步骤：

```text
HTML ──▶ DOM
                 ├──▶ Render Tree ──▶ Layout ──▶ Paint ──▶ Composite
CSS  ──▶ CSSOM
```

两个关键阻塞特性：

- **CSS 阻塞渲染**：CSSOM 构建完成前浏览器不渲染任何内容（避免 FOUC），所以外链 CSS 会卡住首屏；CSS 也会阻塞其后同步 JS 的执行。
- **JS 阻塞解析**：同步 `<script>` 会暂停 HTML 解析（JS 可能 document.write），进而推迟 DOM/CSSOM 构建。

优化手段（围绕"减少关键资源数量、减小关键资源体积、缩短关键路径长度"）：

1. **关键 CSS 内联**：首屏所需样式直接写进 `<head>`，消除渲染阻塞请求；剩余 CSS 用 `media="print"` 交换或 JS 异步加载。
2. **JS 延迟执行**：`defer`（按顺序、解析完执行，适合有依赖的业务脚本）或 `async`（下载完即执行，适合独立脚本如统计）；现代项目用 `type="module"` 天然 defer。
3. **减少关键资源数量和体积**：压缩、Brotli、tree shaking、代码分割，首屏 JS 只留必需的。
4. **预加载晚发现的关键资源**：CSS 引用的字体、background-image 大图用 `<link rel="preload">` 提前到关键路径上。
5. **缩短服务端阶段**：CDN、边缘缓存 HTML、SSR/SSG 直接吐出可渲染 HTML。
6. **预连接**：`preconnect` 关键第三方域名，把 DNS/TCP/TLS 移出关键路径。

度量：用 Lighthouse 的 "Reduce render-blocking resources" 和 DevTools Coverage 验证关键资源是否真正精简。



**评分维度**：
- 能解释渲染路径（40%）
- 能给出优化方法（40%）
- 能说明对 LCP/FCP 的影响（20%）

---

**常见错误**：

- 认为"CSS 只阻塞 JS 不阻塞渲染"：CSSOM 未完成前浏览器一帧都不画，外链 CSS 是典型首屏阻塞源。
- 所有脚本一律加 `async`：有执行顺序依赖的脚本会随机失败，有依赖关系要用 `defer`。
- 内联整个 CSS 文件进 HTML：HTML 体积膨胀且无法被 CDN 有效缓存，内联应只含首屏关键样式。
- 把 LCP 大图做成 CSS background-image：它要等 CSSOM 完成后才被发现，天然排在关键路径末端，改用 `<img>` + preload。


**延伸追问**：

- `defer`、`async`、`type="module"` 三者的下载和执行时机有什么差异？
- 为什么字体也被视为关键资源？它对 FCP 和 CLS 分别有什么影响？

**相关题目**：

- [FB-27-CO-B-009 浏览器渲染管线的关键阶段](#FB-27-CO-B-009)
- [FB-27-PE-A-012 关键 CSS 提取与内联策略](#FB-27-PE-A-012)

**参考资源**：

- [web.dev - Critical rendering path](https://web.dev/articles/critical-rendering-path)
- [web.dev - Eliminate render-blocking resources](https://web.dev/articles/render-blocking-resources)

**口头回答版**：

> 关键渲染路径是 HTML 解析成 DOM、CSS 解析成 CSSOM，合成渲染树，再布局、绘制、合成的过程。两个核心阻塞点：CSS 会阻塞渲染，CSSOM 没好之前一帧都不画；同步 JS 会阻塞 HTML 解析。优化就是三件事：减少关键资源数量、减小体积、缩短路径。具体做法：首屏关键 CSS 内联，其余异步；JS 用 defer 或 async，有依赖用 defer；代码分割让首屏只加载必需 JS；字体、首屏大图这些晚发现的资源用 preload 提前；服务端用 CDN 和 SSR/SSG 缩短首字节时间。
<a id="FB-27-PE-P-011"></a>
### FB-27-PE-P-011：图片优化有哪些常用手段？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
图片优化有哪些常用手段。

**参考答案**：

图片通常占页面传输体积的一半以上，是 LCP 优化的主战场，手段按"格式、尺寸、时机、优先级、感知"五层展开：

1. **现代格式**：AVIF 比 JPEG 平均小 50% 以上，WebP 小 25-35%；用 `<picture>` 做格式降级：

```html
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <img src="hero.jpg" width="1200" height="600" alt="首屏图" fetchpriority="high">
</picture>
```

注意 AVIF 解码比 WebP/JPEG 更耗 CPU，低端机大量 AVIF 反而拖慢绘制，要实测。

2. **响应式尺寸**：`srcset`（w 描述符）+ `sizes` 告诉浏览器各断点下的显示宽度，避免手机加载 2400px 桌面大图；艺术方向（移动端裁切不同构图）用 `<picture>` 的 media 条件。
3. **懒加载**：非首屏图 `loading="lazy"` + `decoding="async"`；**首屏 LCP 图禁止懒加载**。
4. **防 CLS**：所有 `<img>` 必须写 `width`/`height` 属性（浏览器据此算出 aspect-ratio 预留空间），或用 CSS `aspect-ratio`。
5. **压缩与 CDN**：Squoosh/TinyPNG 构建期压缩；线上用 CDN 图片服务按请求参数动态裁剪、转格式（WebP/AVIF 自动协商）。
6. **感知优化**：LQIP（低质量占位图）或纯色/模糊占位，先给视觉反馈再渐进清晰。
7. **小图标**：用 SVG 或 icon font 替代雪碧图，矢量且可缓存。

验证：DevTools Network 按 Img 过滤看体积瀑布，Lighthouse 的 "Serve images in next-gen formats" 和 "Properly size images" 两条审计直接列出浪费。



**评分维度**：
- 手段全面（50%）
- 能结合现代浏览器特性（30%）
- 有经验案例（20%）

---

**常见错误**：

- 给 LCP 首屏大图加 `loading="lazy"`：延迟了最关键资源的发现，LCP 反而变差。
- `srcset` 只给 w 列表但不写 `sizes`：浏览器默认按 100vw 选图，侧边栏小图也会下载超大版本。
- 图片不写 width/height：加载完成后撑开布局，CLS 飙升。
- 全站 AVIF 一刀切：低端设备解码开销大，大图列表滚动掉帧，需要按设备实测权衡。


**延伸追问**：

- `sizes` 属性的取值逻辑是什么？写错会导致什么后果？
- 2x/3x 高分屏应该下发多大的图？为什么 w 描述符方案比 x 描述符更实用？

**相关题目**：

- [FB-27-CO-B-008 图片资源优化常用手段](#FB-27-CO-B-008)
- [FB-27-PE-A-006 图片性能优化手段](#FB-27-PE-A-006)

**参考资源**：

- [web.dev - Serve responsive images](https://web.dev/articles/serve-responsive-images)
- [web.dev - Choose the right image format](https://web.dev/articles/choose-the-right-image-format)

**口头回答版**：

> 图片优化我一般分五层：格式上 AVIF 最优、WebP 兜底、picture 标签做降级，但 AVIF 解码耗 CPU，低端机要实测；尺寸上用 srcset 加 sizes 做响应式，别让手机下载桌面大图；时机上非首屏 lazy，首屏 LCP 图绝对不能懒加载，还要 fetchpriority="high"；稳定性上所有图片写死宽高或用 aspect-ratio，防止 CLS；感知上用 LQIP 占位渐进加载。工程上再配合 CDN 动态裁剪和构建期压缩，小图标直接用 SVG。最后用 Lighthouse 的两条图片审计验证有没有浪费。
<a id="FB-27-PE-P-012"></a>
### FB-27-PE-P-012：如何优化首屏加载时间？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何优化首屏加载时间。

**参考答案**：

首屏时间由"TTFB → 资源下载 → 解析执行 → 渲染"四段构成，优化要按段拆解、用数据驱动优先级，而不是把手段清单背一遍：

1. **缩短 TTFB**：CDN 分发、边缘缓存 HTML、SSR/SSG 提前生成、接口聚合与缓存。TTFB 是后续一切的前提，TTFB 差则 LCP 必然差。
2. **减少渲染阻塞**：
   - 关键 CSS 内联，非关键 CSS 异步（`media="print"` 技巧或 JS 加载）；
   - JS 全部 `defer`/`type="module"`，第三方脚本一律异步、能延后到交互后就延后；
   - 代码分割 + 路由懒加载，首屏 JS gzip 后控制在 200KB 量级。
3. **优化 LCP 资源**：
   - LCP 大图：`<img>` 而非 background-image，`fetchpriority="high"`，必要时 preload；
   - 图片用 WebP/AVIF + 响应式 srcset；
   - 字体 `font-display: swap` + 关键字体 preload，避免 FOIT 阻塞文字渲染。
4. **感知优化**：骨架屏/SSR 直出 HTML，让用户尽早看到内容框架；非首屏模块懒加载。
5. **缓存与协议**：静态资源 hash + 一年强缓存，HTTP/2 或 HTTP/3，Brotli 压缩。

验证闭环：Lab 用 Lighthouse（Slow 4G + 4x CPU 节流）看 FCP/LCP，Field 用 web-vitals 采集 RUM p75；优化项按"预期收益 × 实施成本"排序，优先做图片、渲染阻塞、缓存这三类高收益低成本项。



**评分维度**：
- 优化方向全面（50%）
- 能区分关键与非关键资源（30%）
- 能结合业务场景（20%）

---

**常见错误**：

- 盲目上 SSR 但不做任何缓存：每次请求都服务端实时渲染，TTFB 反而比 CSR 的静态 HTML 更差。
- LCP 图用 CSS background-image：无法被 preload 和 fetchpriority 加速，天然晚于 CSSOM 完成才请求。
- 所有第三方脚本（埋点、客服、AB 实验）同步放在 head：任何一个慢都直接卡住首屏。
- 只优化加载不看执行：首屏 JS 体积降了但同步执行 1 秒，INP 和白屏后的可交互时间依然差。


**延伸追问**：

- 你的优化项是如何排序的？用什么数据证明某项优化值得先做？
- 首屏优化到什么程度算"够"？如何防止后续迭代把成果吃回去？

**相关题目**：

- [FB-27-PE-A-005 首屏加载性能优化清单](#FB-27-PE-A-005)
- [FB-27-SC-A-009 如何优化首屏白屏时间](#FB-27-SC-A-009)
- [FB-27-CP-R-004 大型电商首页性能优化策略](#FB-27-CP-R-004)

**参考资源**：

- [web.dev - Fast load times](https://web.dev/articles/fast)
- [web.dev - Optimize LCP](https://web.dev/articles/optimize-lcp)

**口头回答版**：

> 我把首屏拆成四段来优化：TTFB 段用 CDN、边缘缓存和 SSR/SSG 缩短；下载段控制体积，首屏 JS 压到 200KB 以内、图片用 WebP/AVIF、开 Brotli；解析执行段消除渲染阻塞，关键 CSS 内联、JS 全 defer、第三方脚本一律异步；渲染段优化 LCP，首屏大图用 img 标签加 fetchpriority="high"，字体 swap 加 preload。感知上用骨架屏让用户早点看到东西。验证不能少：实验室用 Lighthouse 加节流复测，线上用 web-vitals 看 p75，优化项按收益和成本排序，先做图片、渲染阻塞、缓存这三个性价比最高的。
<a id="FB-27-PE-P-013"></a>
### FB-27-PE-P-013：什么是长任务（Long Task）？如何优化？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是长任务（Long Task）？如何优化。

**参考答案**：

长任务（Long Task）指**占用主线程超过 50ms 的 JS 执行任务**。50ms 来自 RAIL 模型：用户输入需要在 100ms 内响应，预留事件处理和渲染时间后，单个任务最多占 50ms。长任务直接推高 TBT（实验室指标）和 INP（真实用户指标），表现为点击没反应、滚动掉帧、输入卡顿。

识别方式：

- DevTools Performance 面板中红色三角标记的任务，attribution 可定位到具体脚本；
- `PerformanceObserver` 线上监控：

```javascript
new PerformanceObserver(list => {
  for (const entry of list.getEntries()) {
    report({ duration: entry.duration, name: entry.name });
  }
}).observe({ entryTypes: ['longtask'] });
```

优化手段：

1. **任务切片，主动让出主线程**：

```javascript
const yieldToMain = () =>
  'scheduler' in window && scheduler.yield
    ? scheduler.yield()
    : new Promise(r => setTimeout(r, 0));

async function processAll(items) {
  for (let i = 0; i < items.length; i += 200) {
    items.slice(i, i + 200).forEach(handle);
    await yieldToMain(); // 每批之后让出，浏览器有机会响应输入和渲染
  }
}
```

注意：**Promise 微任务不会让出主线程**，`await Promise.resolve()` 之后仍在本轮任务内，必须用宏任务（setTimeout / scheduler.yield / postMessage）。

2. **计算卸载到 Web Worker**：大数据处理、编解码、复杂序列化，用 Transferable 转移大数据避免拷贝。
3. **按优先级调度**：用户输入优先，`scheduler.postTask` 或 React 的并发特性（startTransition）把非紧急更新标记为低优先级；`navigator.scheduling.isInputPending()` 可在循环中检测是否有输入等待，有就立即让出。
4. **从源头减负**：虚拟列表减少 DOM 量、避免循环内强制同步布局、大数据结构转换前置到构建期或服务端。



**评分维度**：
- 理解长任务概念（30%）
- 能给出优化方法（50%）
- 能说明对 INP 的影响（20%）

---

**常见错误**：

- 以为 `await Promise.resolve()` 就能把长任务"切片"：微任务在当前宏任务结束后立即执行，期间浏览器仍无法渲染和响应输入，必须用宏任务让出。
- 切片后不控制批次粒度：每批只做几条数据，让出开销反而超过收益，要按实测调整 chunk 大小（每批控制在 10-30ms）。
- 切片中途不检查取消条件：页面已卸载或数据已过期，剩余批次还在执行，浪费主线程甚至写脏状态。
- 把所有计算都塞 Web Worker：小任务通信成本（序列化 + 拷贝）超过收益，Worker 只用于真正的计算密集任务。


**延伸追问**：

- `scheduler.yield()` 和 `setTimeout(0)` 在任务调度顺序上有什么区别？
- `isInputPending()` 适合解决什么问题？它有什么浏览器兼容限制？

**相关题目**：

- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)
- [FB-27-PE-P-002 JavaScript 执行性能优化](#FB-27-PE-P-002)
- [FB-27-CD-P-004 实现基于 requestIdleCallback 的任务调度器](#FB-27-CD-P-004)

**参考资源**：

- [web.dev - Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
- [web.dev - Scheduler API](https://web.dev/articles/scheduler)

**口头回答版**：

> 长任务就是占用主线程超过 50 毫秒的 JS 任务，50 毫秒来自 RAIL 模型——用户输入要在 100 毫秒内响应。它会直接推高 INP，表现为点击没反应、滚动卡。识别用 DevTools 的红三角或 PerformanceObserver 的 longtask。优化三板斧：一是任务切片，每执行一小批就用 scheduler.yield 或 setTimeout 让出主线程，注意微任务不算让出，必须是宏任务；二是计算密集任务放 Web Worker，大数据用 Transferable 转移；三是按优先级调度，输入优先，可以用 scheduler.postTask 或者循环里查 isInputPending。切片还要注意批次粒度和中途取消条件，别在页面卸载后还继续跑。
<a id="FB-27-PE-P-014"></a>
### FB-27-PE-P-014：你如何制定性能预算（Performance Budget）？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
你如何制定性能预算（Performance Budget）。

**参考答案**：

性能预算是给关键指标和资源体积设定的**可执行上限**，目的是把性能从"靠自觉"变成"有门禁"。制定分四步：

1. **采基线**：取线上稳定运行 2-4 周的 RUM 数据（p75）和 Lighthouse 实验室数据，得到当前水平。基线 ≠ 目标，是预算的起点。
2. **定指标分层**：预算要覆盖四类，单一维度容易顾此失彼：

| 类型 | 示例 | 典型值 |
|------|------|--------|
| 时间类 | LCP、INP、FCP、TTFB | LCP ≤ 2.5s、INP ≤ 200ms |
| 体积类 | 首屏 JS/CSS/图片 gzip 后体积 | 首屏 JS ≤ 200KB |
| 数量类 | 请求数、第三方脚本数、字体数 | 首屏请求 ≤ 50 |
| 分数类 | Lighthouse Performance | ≥ 90 |

预算 = 基线 + 容差（如 +10%），目标 = 行业推荐值（Core Web Vitals 良好线），两者分开管理：预算防回退，目标做规划。

3. **落地 CI 门禁**：Lighthouse CI 跑时间指标，size-limit / bundlesize 卡体积，PR 超标即阻塞；配置示例：

```json
{
  "ci": {
    "assert": {
      "assertions": {
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "total-byte-weight": ["warn", { "maxNumericValue": 500000 }]
      }
    }
  }
}
```

4. **治理机制**：硬门禁（核心指标阻塞合并）+ 软门禁（次要指标警告）+ 豁免流程（紧急业务可申请临时放宽，登记技术债限期恢复）；每季度随业务增长 review 调整，防止预算被无限放松或长期红灯被无视。



**评分维度**：
- 能解释性能预算概念（30%）
- 能说明制定步骤（40%）
- 能给出具体指标（30%）

---

**常见错误**：

- 预算直接照抄 Google 推荐阈值，与现状差距太大，CI 长期红灯，团队索性忽略门禁，预算形同虚设——正确做法是从基线起步逐步收紧。
- 只设 Lighthouse 分数预算：实验室分数受环境影响波动大，也容易被"针对性优化"刷高，必须配合体积和 RUM 指标。
- 预算写进文档但 CI 不卡点，超标照样合并，半年后性能全面回退。
- 从不 review 预算：业务增长、新设备占比变化后，旧预算要么过松要么过紧。


**延伸追问**：

- 性能预算超标，但业务方要求必须按期上线，你会怎么处理？
- 如何防止团队在长期迭代中把预算一点点放松到失去约束力？

**相关题目**：

- [FB-27-SD-R-002 性能预算与 CI 门禁系统设计](#FB-27-SD-R-002)
- [FB-27-SD-R-003 性能基线的建立与维护](#FB-27-SD-R-003)

**参考资源**：

- [web.dev - Performance budgets 101](https://web.dev/articles/performance-budgets-101)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)

**口头回答版**：

> 制定性能预算分四步：先采基线，取线上稳定期的 RUM p75 数据；再分层定指标，时间类像 LCP 2.5 秒、INP 200 毫秒，体积类像首屏 JS 200KB，还有请求数和 Lighthouse 分数，预算值取基线加容差；然后落地到 CI，Lighthouse CI 卡时间指标，size-limit 卡体积，PR 超标就阻塞；最后要有治理，核心指标硬门禁、次要指标软警告，紧急情况走豁免流程记技术债，每季度 review 一次。最容易踩的坑是一上来就照抄 Google 阈值，CI 天天红灯，最后没人理，预算就废了——要从基线起步逐步收紧。
<a id="FB-27-SD-R-007"></a>
### FB-27-SD-R-007：设计一个面向百万级 DAU 的内容平台的性能优化体系。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
设计一个面向百万级 DAU 的内容平台的性能优化体系。。

**参考答案**：

**设计思路**：百万 DAU 内容平台的主要矛盾是"分发规模"和"内容时效性"的平衡，性能体系要覆盖接入、渲染、资源、缓存、监控、组织六层：

1. **接入层**：全站 CDN，静态资源 hash + 一年强缓存 + immutable；HTML 按页面类型分级——首页/频道页 `s-maxage=60, stale-while-revalidate`，详情页 ISR；HTTP/3 + Brotli。
2. **渲染层**：内容页 SSG/ISR 为主，配合流式 SSR 让首屏先到；骨架屏 + 关键 CSS 内联；个性化模块（推荐流、用户状态）客户端二次拉取或边缘注入，避免个性化内容穿透缓存打爆源站。
3. **资源层**：路由级代码分割；图片走 CDN 图片服务（WebP/AVIF 自动协商、按容器宽度动态裁剪）；字体子集化 + swap；第三方脚本（广告、统计）统一容器管理、异步加载、超时下线。
4. **缓存层**：浏览器 HTTP 缓存 → CDN 边缘缓存 → Service Worker 兜底 → 源站对象存储多级递进；热点内容预热推送；缓存 key 剔除无关 Cookie/参数，保证命中率。
5. **突发与大促**：容量按峰值 × 安全系数评估 CDN 带宽和源站回源能力；降级预案——接口超时返回缓存旧数据、非核心楼层开关、图片降质；限流保护源站。
6. **监控与治理**：RUM 采集 LCP/INP/CLS 按页面模板、地域、设备分组（采样率可控）；性能预算进 CI；告警用滑动窗口防毛刺；性能纳入迭代验收项。

关键取舍：内容平台缓存命中率是生命线，一切个性化设计都要回答"这部分还能不能缓存"；监控全量采集成本不可接受，必须采样 + 核心页面全量。



**评分维度**：
- 覆盖多个层次（50%）
- 能说明关键决策理由（30%）
- 有组织保障意识（20%）

---

**常见错误**：

- 只谈前端手段（压缩、懒加载），不谈 CDN 和边缘缓存——百万 DAU 下主要瓶颈在分发，不在单个页面。
- 个性化内容全量 SSR：每个请求都回源渲染，流量高峰直接打爆源站，个性化应下沉到客户端或边缘。
- RUM 全量采集不做采样：带宽、存储、计算成本失控，且没有按页面模板分组，数据无法指导优化。
- 没有降级预案：大促期间接口抖动直接导致全站白屏。


**延伸追问**：

- 推荐流这类强个性化区域，如何设计才能既实时又不牺牲整页缓存命中率？
- 热点事件导致某篇内容流量瞬间放大 100 倍，体系里哪些环节会先承压，如何应对？

**相关题目**：

- [FB-27-SC-R-005 CDN 缓存与边缘计算架构设计](#FB-27-SC-R-005)
- [FB-27-CP-R-004 大型电商首页性能优化策略](#FB-27-CP-R-004)
- [FB-27-SD-R-001 前端性能监控与告警系统设计](#FB-27-SD-R-001)

**参考资源**：

- [web.dev - Content delivery networks](https://web.dev/articles/content-delivery-networks)
- [web.dev - Rendering on the Web](https://web.dev/articles/rendering-on-the-web)

**口头回答版**：

> 百万 DAU 内容平台的性能体系，核心矛盾是分发规模和内容时效性的平衡，我分六层讲。接入层全 CDN，静态资源长缓存，HTML 按页面类型分级缓存；渲染层内容页用 SSG 和 ISR，个性化模块不下钻到 SSR，放客户端或边缘做，保护缓存命中率；资源层路由分包、图片走 CDN 动态处理、字体子集化、第三方脚本统一治理；缓存层浏览器、CDN、Service Worker、源站多级递进，热点预热；突发场景要有容量评估和降级预案，接口超时回旧数据、非核心楼层可开关；监控层 RUM 按页面模板分组采集、采样控成本，预算进 CI，告警防毛刺。所有设计里最关键的一条原则是：每加一个个性化功能，都要先回答它还能不能缓存。
<a id="FB-27-PE-R-001"></a>
### FB-27-PE-R-001：性能优化中，Lab 数据和 RUM 数据有什么区别？应该如何结合使用？

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
性能优化中，Lab 数据和 RUM 数据有什么区别？应该如何结合使用。

**参考答案**：

| 维度 | Lab 数据（实验室） | RUM 数据（真实用户监控） |
|------|-------------------|------------------------|
| 来源 | Lighthouse、WebPageTest，受控环境 | 真实用户浏览器（web-vitals、CrUX） |
| 环境 | 固定网络/CPU 节流，可复现 | 真实设备、网络、缓存状态 |
| 优势 | 可调试、可对比、适合 CI 门禁 | 反映真实分布，含长尾用户 |
| 局限 | 覆盖不了用户环境差异 | 噪声大、需要样本量、不能精细调试 |
| 典型指标 | LCP、TBT、CLS、Speed Index | LCP、INP、CLS、TTFB、自定义业务指标 |

架构层面的结合方式（不是简单的"都用"）：

1. **RUM 定方向和基线**：用 p75/p90 按页面、设备、网络分组，决定优化优先级和资源投入；优化目标也用 RUM 口径定义（如"LCP p75 从 3.2s 降到 2.5s"）。
2. **Lab 做门禁和回归**：CI 里跑 Lighthouse，与基线对比防回退；调试时用 Lab 复现 RUM 发现的问题。
3. **口径对齐**：Lab 的 TBT 是 RUM 的 INP 的代理指标，两者不能互换对比绝对值；Lab 环境（设备、网络、地理位置）要尽量贴近主流用户画像，否则门禁失去代表性。
4. **异常闭环**：RUM 告警 → Lab 复现定位 → 修复 → CI 门禁防止复发 → RUM 验证收益。
5. **注意采样与统计**：RUM 小样本不看高分位；AB 实验分桶时保证组间用户结构一致，否则把人群差异误读为性能变化。



**评分维度**：
- 能区分两种数据（40%）
- 能说明各自优缺点（30%）
- 能说明结合方式（30%）

---

**常见错误**：

- 用 Lighthouse 单次跑分（还是本地高配机）给优化验收盖章：Lab 分数波动大，且与线上用户环境无关。
- RUM 样本量不足就分析 p99：极端值全是噪声，应先保证分桶样本量再谈分位数。
- 把 TBT（Lab）和 INP（Field）当成同一指标直接对比：TBT 是静态加载期的阻塞总量，INP 是全生命周期真实交互延迟。
- Lab 测试环境与主流用户画像脱节：用户主要是东南亚低端安卓 + 3G，测试却用美国桌面 + 光纤，优化方向完全跑偏。


**延伸追问**：

- RUM 显示 LCP 差，但 Lab 环境怎么都复现不出来，你会怎么排查？
- 如何让 CI 里的 Lab 数据与 RUM 数据建立可追踪的映射关系？

**相关题目**：

- [FB-27-CO-P-005 实验室数据与真实用户数据的区别](#FB-27-CO-P-005)
- [FB-27-SD-R-001 前端性能监控与告警系统设计](#FB-27-SD-R-001)

**参考资源**：

- [web.dev - Lab and field data](https://web.dev/articles/lab-and-field-data)
- [web.dev - Measure performance in the field](https://web.dev/articles/field-data)

**口头回答版**：

> Lab 数据是在受控环境里测的，像 Lighthouse、WebPageTest，优点是可复现、可调试，适合 CI 门禁；RUM 是真实用户数据，反映真实分布和长尾，适合定基线、定优先级和验收。结合方式：用 RUM 的 p75、p90 定优化方向和目标；用 Lab 在 CI 里防回退、在本地复现问题；RUM 告警了用 Lab 定位修复，再用 RUM 验证收益。两个坑要注意：TBT 和 INP 不是一回事，不能拿 Lab 的绝对值和线上比；Lab 的测试环境要贴近真实用户画像，不然优化方向会跑偏。
<a id="FB-27-PE-R-002"></a>
### FB-27-PE-R-002：你如何处理第三方脚本对性能的影响？

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
你如何处理第三方脚本对性能的影响。

**参考答案**：

第三方脚本（统计、广告、AB 实验、客服、支付）是性能劣化和稳定性事故的高发源，治理分五步：

1. **盘点与归因**：列出全部第三方脚本，用 DevTools Network 的第三方过滤、Performance 的 Long Task attribution、Lighthouse 的 "Reduce the impact of third-party code" 审计，量化每个脚本的下载体积、主线程耗时、Cookie/请求数。
2. **收益评估与下线**：和业务确认每个脚本的实际用途与数据价值，停用无人认领的；营销期临时加的脚本建立到期自动下线机制。
3. **加载策略**：
   - 一律 `async`/`defer`，禁止同步阻塞 head；
   - 非关键脚本延迟到 load 后或首次交互后加载；
   - 非立即需要的用 Facade 模式：先渲染静态占位（如客服按钮图片），点击后才加载真实脚本；
   - `preconnect` 其域名，把建连成本移出关键路径。
4. **隔离与容错**：
   - 对主线程消耗大的脚本用 Partytown 移入 Web Worker；
   - 加载加超时和 try/catch 降级，第三方挂了不能拖垮首屏；
   - iframe 沙箱隔离不可信脚本。
5. **持续监控**：监控第三方域名的请求耗时和错误率，纳入性能预算（如"第三方脚本总计 ≤ 100KB、长任务 ≤ 200ms"），续约或新增脚本需过评审。



**评分维度**：
- 方法全面（50%）
- 有删除不必要脚本的意识（20%）
- 有监控意识（30%）

---

**常见错误**：

- 营销活动期临时加的追踪脚本，活动结束后无人下线，一年后页面上挂着十几个僵尸脚本。
- 有执行顺序依赖的脚本也加 `async`：功能随机失败且难以复现，有依赖必须用 `defer` 或自编排加载顺序。
- 第三方脚本无超时无降级：对方域名故障时自家页面白屏，把单点故障引入了自己的可用性模型。
- 只看脚本的下载体积，不看它加载后动态拉取的二级资源和长任务：一个 10KB 的 loader 可能拖入 500KB 二级脚本。


**延伸追问**：

- 如何量化某个第三方脚本（如客服 widget）的业务收益，以判断它值不值得其性能成本？
- GTM 这类标签容器让业务方可以绕过前端直接上线脚本，如何做治理？

**相关题目**：

- [FB-27-PE-A-008 如何优化第三方脚本性能](#FB-27-PE-A-008)
- [FB-27-CP-R-004 大型电商首页性能优化策略](#FB-27-CP-R-004)

**参考资源**：

- [web.dev - Third-party JavaScript performance](https://web.dev/articles/third-party-javascript)
- [Partytown](https://partytown.builder.io/)

**口头回答版**：

> 第三方脚本治理我分五步。第一步盘点归因，用 Lighthouse 的第三方审计和 Performance 的 attribution，把每个脚本的体积和主线程耗时量化出来；第二步收益评估，没人认领的、营销残留的统一下线，临时脚本建到期机制；第三步加载策略，全部 async 或 defer，非关键的延迟到交互后，客服这类用 Facade 先渲染占位图、点击才加载真脚本；第四步隔离容错，重的用 Partytown 放 Web Worker，加载加超时降级，第三方挂了不能拖垮首屏；第五步持续监控，把第三方体积和耗时写进性能预算，新增要评审。最容易忽略的是 loader 型脚本，本体很小但会动态拉一堆二级资源。
<a id="FB-27-PE-R-003"></a>
### FB-27-PE-R-003：在团队中如何推动性能优化落地？

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
在团队中如何推动性能优化落地。

**参考答案**：

性能优化的最大难点不是技术，而是**让优化成果可持续**。推动落地分四个层面：

1. **数据化（让问题可见）**：
   - 先建 RUM 监控和性能大盘，让 LCP/INP/CLS、包体积、请求数对全员可见；
   - 把指标换算成业务语言：WPO Stats 类案例（加载每快 100ms 转化提升 X%），用"跳出率、转化率、人均浏览深度"向管理层证明 ROI，争取资源。

2. **制度化（让回退有代价）**：
   - 性能预算进 CI：Lighthouse CI + size-limit，PR 超标阻塞合并；
   - Code Review checklist 加入性能项：新图片是否压缩和设宽高、新依赖是否评估体积、长列表是否虚拟化；
   - 发布流程加入性能回归对比，劣化可回滚。

3. **目标化（让优化排上日程）**：
   - 性能目标进迭代 OKR，和业务收入指标挂钩，而不是"有空再优化"；
   - 设立性能 owner（虚线角色）：负责预算维护、门禁豁免审批、季度 review；
   - 每个迭代预留固定配额（如 10-20%）偿还性能技术债。

4. **文化（让优秀实践复制）**：
   - 把优化手段沉淀进脚手架和组件库（图片组件默认懒加载+宽高、字体策略内置），让"正确的路是最省事的路"；
   - 定期分享优化案例和翻车复盘，让团队理解"为什么"而不只是"怎么做"；
   - 对性能改善显著的团队公开认可，形成正反馈。



**评分维度**：
- 有体系化推动思路（50%）
- 强调数据和工具（30%）
- 有跨团队协作意识（20%）

---

**常见错误**：

- 靠一两次"性能专项冲刺"优化，没有 CI 门禁，三个月后指标全面回退——性能是持续治理，不是一次性项目。
- 只向管理层汇报"LCP 从 3.2s 降到 2.4s"，不换算成业务收益，拿不到后续资源。
- 目标定成"Lighthouse 100 分"：团队为刷分做有损可维护性的 hack，指标达成了体验没改善。
- 优化方案要求业务代码大规模改造，落地成本太高，最终束之高阁——优先沉淀到框架和组件层，让业务无感受益。


**延伸追问**：

- 性能预算超标时，谁有权批准豁免？豁免机制如何防止被滥用？
- 如何把性能目标写进 OKR 又不导致团队刷指标？

**相关题目**：

- [FB-27-PE-R-009 前端性能优化的顶层方法论](#FB-27-PE-R-009)
- [FB-27-SD-R-002 性能预算与 CI 门禁系统设计](#FB-27-SD-R-002)

**参考资源**：

- [web.dev - Performance budgets 101](https://web.dev/articles/performance-budgets-101)
- [WPO Stats - 性能优化业务案例](https://wpostats.com/)

**口头回答版**：

> 推动性能落地，技术只占一半，另一半是让成果可持续。我一般从四层做：数据化，先建监控大盘让问题可见，再把指标换算成业务语言跟管理层要资源；制度化，性能预算进 CI，PR 超标阻塞合并，Code Review 加性能检查项，发布前后做回归对比；目标化，性能进迭代 OKR 并设性能 owner，每个迭代留固定配额还技术债；文化上，把最佳实践沉淀进脚手架和组件库，比如图片组件默认懒加载加宽高，让业务同学无感受益，再配案例分享形成正反馈。最忌讳的是搞一次性性能冲刺，没有门禁兜底，三个月就回退。
<a id="FB-27-PE-R-005"></a>
### FB-27-PE-R-005：现代前端框架（如 React 18）提供了哪些性能优化特性？

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
现代前端框架（如 React 18）提供了哪些性能优化特性。

**参考答案**：

React 18 的性能特性主线是**并发渲染（Concurrent Rendering）**：渲染变成可中断、可恢复的，高优先级更新（用户输入）可以打断低优先级渲染，直接改善交互响应。

1. **Automatic Batching**：18 之前只有 React 事件里的 setState 会批处理；18 起 setTimeout、Promise、原生事件里的多次 setState 也自动合并为一次渲染，减少无效重渲染。
2. **Transitions**：用 `startTransition` / `useTransition` 把非紧急更新（搜索结果列表重渲染）标记为低优先级，输入框回显这类紧急更新保持即时：

```jsx
const [isPending, startTransition] = useTransition();
function onChange(e) {
  setQuery(e.target.value);            // 紧急：输入框立刻更新
  startTransition(() => {
    setFilteredList(heavyFilter(e.target.value)); // 非紧急：可被打断
  });
}
```

3. **useDeferredValue**：把某个值延迟到空闲时再更新，适合"输入驱动昂贵子树"但子树自己拿不到输入源的场景。
4. **Suspense 增强与流式 SSR**：服务端按 Suspense 边界分块流式输出 HTML，客户端 **Selective Hydration**——已到达的块先 hydrate，用户点击某块时该块优先水合，显著改善大页面的 FCP 和 INP。
5. **React Server Components**（后续落地）：组件在服务端执行，产物不发客户端 JS，直接减小 bundle 和 hydration 成本。

注意点：并发不是多线程，仍是单线程调度；transition 滥用会让本该即时的反馈变迟钝；并发特性只在 `createRoot` 下生效。


**评分维度**：
- 能列举特性（50%）
- 能说明对性能的影响（30%）
- 有经验案例（20%）

---

**常见错误**：

- 把 Concurrent Rendering 理解成多线程并行渲染：它仍是单线程，本质是"可中断、可优先排序"的调度。
- 所有 setState 都包 `startTransition`：输入框回显等紧急更新也被降级，用户感觉打字卡顿，应只包裹真正昂贵的派生更新。
- 在受控输入框本体上用 `useDeferredValue`，导致输入回显延迟，体感变差；它应用在被延迟值驱动的昂贵子树上。
- 仍用 `ReactDOM.render` 挂载，并发特性全部不生效，误以为"升级了 React 18 就有并发能力"。


**延伸追问**：

- Selective Hydration 是如何改善 INP 的？它解决了传统 SSR hydrate 的什么问题？
- `useDeferredValue` 和 `startTransition` 的适用场景如何区分？

**相关题目**：

- [FB-27-CD-A-006 React.memo、useMemo、useCallback 的使用边界](#FB-27-CD-A-006)
- [FB-27-CO-A-015 SSR 与 CSR 的性能权衡](#FB-27-CO-A-015)

**参考资源**：

- [React 官方博客 - React 18](https://react.dev/blog/2022/03/29/react-v18)
- [react.dev - useTransition](https://react.dev/reference/react/useTransition)

**口头回答版**：

> React 18 的性能主线是并发渲染：渲染可中断可恢复，紧急更新能插队。具体特性：一是自动批处理，setTimeout、Promise 里的多次 setState 也合并成一次渲染；二是 Transitions，用 startTransition 把列表筛选这种昂贵更新降级，输入框保持即时响应；三是 useDeferredValue，把驱动昂贵子树的值延迟更新；四是 Suspense 增强和流式 SSR，HTML 分块输出，客户端选择性水合，用户点哪块先水合哪块，对大页面 INP 改善明显；再往后是 Server Components，直接减少客户端 JS。要注意并发不是多线程，transition 别滥用，输入框回显必须保持紧急，而且这些特性只在 createRoot 下生效。
<a id="FB-27-PE-R-006"></a>
### FB-27-PE-R-006：如何平衡性能优化和开发效率？

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能工程
**标签**：performance-optimization、core-web-vitals、performance、frontend-engineering、rendering
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
如何平衡性能优化和开发效率。

**参考答案**：

平衡的本质是：**性能是约束条件，不是无止境的追求目标**。方法论是"底线自动化 + 关键路径人工优化 + 拒绝过度设计"：

1. **用预算代替追求完美**：
   - 定好底线（如 LCP ≤ 2.5s、首屏 JS ≤ 200KB）并固化进 CI，达标即停手，把剩余精力还给业务交付；
   - 不过度优化：为 Lighthouse 最后 5 分投入两周，ROI 几乎为零。

2. **把优化工具化、默认化，降低业务方成本**：
   - 构建层默认开启：Brotli、tree shaking、图片压缩、Critical CSS 提取；
   - 组件层内置最佳实践：图片组件默认 lazy + 宽高 + WebP，虚拟列表作为长列表唯一推荐组件，字体策略脚手架内置；
   - 业务同学"什么都不做就是对的"，这才是平衡的最高境界。

3. **80/20 分配人工优化**：
   - 只对高流量、高价值页面（首页、详情、结算）做深度优化（性能审计、定制方案）；
   - 长尾页面靠工具链兜底，不投入人工。

4. **技术债显性化**：
   - 深度优化难免引入复杂度（如手写虚拟列表、SW 缓存层），登记技术债、写清适用边界和回退开关；
   - 每个迭代预留固定配额（10-20%）偿还债务，避免债务累积到必须停工重构。

5. **度量指导深度**：优化的深度由数据决定——INP 已经 150ms 的页面不再投入交互优化，转去修下一个不达标的页面。



**评分维度**：
- 不盲目追求极致（30%）
- 工具化和自动化思路（40%）
- 优先级意识（30%）

---

> **领域编号**：A03 性能架构  
> **最后更新**：2026-06-18

**常见错误**：

- 立"性能专项"做一次性大扫除，不建门禁和工具链，半年后回退到原点，投入全部沉没。
- 追求 Lighthouse 100 分，为最后几分做有损可维护性的 hack（内联一切、删除必要功能），开发效率反而受损。
- 所有优化都要求业务代码改造（换写法、换组件），落地阻力大，最终不了了之——优先沉淀到框架和构建层。
- 性能优化不计入排期也不占容量，全靠开发者"自觉加班"，长期不可持续且质量不稳。


**延伸追问**：

- 如何说服管理者在每个迭代中给性能预留固定容量？
- 深度优化引入的复杂度（自定义缓存层、自研虚拟列表）如何管理，避免成为新的技术债？

**相关题目**：

- [FB-27-PE-R-003 在团队中如何推动性能优化落地](#FB-27-PE-R-003)
- [FB-27-PE-R-009 前端性能优化的顶层方法论](#FB-27-PE-R-009)

**参考资源**：

- [web.dev - Performance budgets 101](https://web.dev/articles/performance-budgets-101)
- [web.dev - The business case for web performance](https://web.dev/tags/business-case/)

**口头回答版**：

> 平衡的关键是把性能当成约束条件而不是目标。我的做法是：先用性能预算定底线，固化到 CI，达标就停手不追求完美；然后把优化工具化默认化，Brotli、图片压缩、Critical CSS 在构建层默认开，图片组件、虚拟列表把最佳实践内置，让业务同学什么都不做就是对的；人工优化只投给首页、详情、结算这些高价值页面，长尾页面靠工具链兜底；深度优化引入的复杂度登记成技术债，每个迭代留一两成容量偿还；最后用数据决定优化深度，达标页面不再投入。核心一句话：正确的路要设计成最省事的路，性能才能和效率兼得。
<a id="FB-27-CO-B-009"></a>
### FB-27-CO-B-009：浏览器渲染管线的关键阶段

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化
**标签**：渲染管线、CRP、重排、重绘、合成
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请描述从输入 URL 到页面显示的主要步骤，以及优化关键渲染路径的方法。

**参考答案**：

核心思路如下：

1. DNS/TCP/TLS、请求 HTML、解析 DOM/CSSOM、执行 JS、构建渲染树、布局、绘制、合成
2. 优化：减少关键资源数量、压缩体积、使用 preload/prefetch
3. 避免阻塞渲染的 JS：defer/async、代码分割
4. CSS 放头部，JS 放底部或异步
5. 减少重排重绘：使用 transform/opacity 触发合成层

需要避免的典型误区：

- 把重绘和重排混为一谈
- 认为所有 CSS 都会阻塞渲染
- 滥用 will-change 导致内存暴涨

**评分维度**：

- 能按顺序说出 DNS/TCP/TLS → HTML 解析（DOM/CSSOM）→ 渲染树 → 布局 → 绘制 → 合成各阶段（40%）
- 能说明两个阻塞特性：CSS 阻塞渲染、同步 JS 阻塞解析（30%）
- 能给出 3 种以上关键路径优化手段（30%）


**常见错误**：
- 把重绘和重排混为一谈
- 认为所有 CSS 都会阻塞渲染
- 滥用 will-change 导致内存暴涨

**延伸追问**：

- `defer`、`async`、`type="module"` 的下载和执行时机有什么差异？
- 为什么说字体也是关键资源？它可能阻塞什么？


**相关题目**：

- [FB-27-PE-P-010 什么是关键渲染路径及优化](#FB-27-PE-P-010)
- [FB-27-PE-P-001 浏览器渲染管线与合成层](#FB-27-PE-P-001)


**参考资源**：

- [web.dev - Critical rendering path](https://web.dev/articles/critical-rendering-path)
- [web.dev - How browsers work](https://web.dev/articles/how-browsers-work)


**口头回答版**：

> 从输入 URL 到页面显示，先经过 DNS 解析、TCP 和 TLS 握手拿到 HTML，然后解析 HTML 成 DOM、解析 CSS 成 CSSOM，合成渲染树，再布局、绘制、合成上屏。有两个关键阻塞点要记住：CSS 会阻塞渲染，CSSOM 没构建完一帧都不画；同步 JS 会阻塞 HTML 解析。优化就是围绕关键路径：减少关键资源数量和体积，关键 CSS 内联，JS 用 defer 或 async，重要资源用 preload 提前，服务端用 CDN 缩短首字节时间，动画属性用 transform 和 opacity 避免重排重绘。
<a id="FB-27-CO-A-013"></a>
### FB-27-CO-A-013：Core Web Vitals 指标含义与优化

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：Web Vitals、LCP、INP、CLS、性能指标
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 LCP、INP、CLS 的含义、目标阈值及优化手段。

**参考答案**：

核心思路如下：

1. LCP：最大内容绘制，反映加载体验，目标 ≤2.5s
2. INP：交互到下一次绘制，反映交互响应，目标 ≤200ms
3. CLS：累积布局偏移，反映视觉稳定性，目标 ≤0.1
4. LCP 优化：预加载关键资源、图片压缩、SSR、CDN、字体优化
5. INP 优化：长任务拆分、事件处理轻量化、使用 requestIdleCallback
6. CLS 优化：图片/视频设置尺寸、避免插入无尺寸内容、字体预留空间

需要避免的典型误区：

- 只看 FP/FCP 忽略 LCP
- 把 CLS 仅归咎于图片
- 忽略 INP 对交互体验的影响

**评分维度**：

- 三项指标的含义、对应体验维度和阈值准确（40%）
- 每项能给出至少两个具体优化手段（40%）
- 知道 INP 已取代 FID、指标按真实用户 p75 评估（20%）


**常见错误**：
- 只看 FP/FCP 忽略 LCP
- 把 CLS 仅归咎于图片
- 忽略 INP 对交互体验的影响

**延伸追问**：

- 为什么 INP 要取代 FID？两者统计口径差在哪？
- 为什么 CLS 只统计"意外"偏移？用户主动操作引起的变化算吗？


**相关题目**：

- [FB-27-CO-B-002 什么是 Core Web Vitals](#FB-27-CO-B-002)
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)
- [FB-27-PE-A-002 如何优化 CLS](#FB-27-PE-A-002)


**参考资源**：

- [web.dev - Web Vitals](https://web.dev/articles/vitals)
- [web.dev - Optimize LCP](https://web.dev/articles/optimize-lcp)


**口头回答版**：

> Core Web Vitals 三项：LCP 看加载，首屏最大元素 2.5 秒内画完算好，优化靠 CDN、图片压缩和 preload；INP 看交互，200 毫秒以内算好，优化靠拆长任务、事件回调减重、必要时 Web Worker；CLS 看视觉稳定，0.1 以内算好，优化靠图片视频设宽高、字体留 fallback、广告位预留空间。注意 INP 已经在 2024 年取代了 FID，而且所有指标都是按真实用户 75 分位评估的，不是实验室跑分。
<a id="FB-27-PE-A-005"></a>
### FB-27-PE-A-005：首屏加载性能优化清单

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：首屏、性能优化、代码分割、SSR、预加载
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请系统性地列出提升首屏加载速度的手段。

**参考答案**：

核心思路如下：

1. 减少请求体积：tree shaking、压缩、图片 WebP/AVIF、CDN
2. 代码分割：按路由/组件动态 import，首屏只加载必要代码
3. SSR/SSG：减少客户端渲染时间，直接输出 HTML
4. 资源优先级：preload 关键 CSS/字体，prefetch 下一页
5. 缓存策略：长缓存静态资源、Service Worker 离线缓存
6. 服务端优化：Brotli、HTTP/2、边缘缓存

需要避免的典型误区：

- 只优化 JS 忽略字体和图片
- 过度分割导致请求过多
- SSR 不做缓存反而拖慢

**评分维度**：

- 能覆盖体积、渲染阻塞、渲染策略、缓存四类优化方向（40%）
- 每类能说出代表性手段及适用边界（30%）
- 能说明如何用 Lab + RUM 验证收益（30%）


**常见错误**：
- 只优化 JS 忽略字体和图片
- 过度分割导致请求过多
- SSR 不做缓存反而拖慢

**延伸追问**：

- 这些手段中你会按什么顺序落地？依据是什么？
- 为什么说 SSR 不一定让首屏更快？什么情况下反而更慢？


**相关题目**：

- [FB-27-PE-P-012 如何优化首屏加载时间](#FB-27-PE-P-012)
- [FB-27-SC-A-009 如何优化首屏白屏时间](#FB-27-SC-A-009)
- [FB-27-PE-A-001 如何优化 LCP](#FB-27-PE-A-001)


**参考资源**：

- [web.dev - Fast load times](https://web.dev/articles/fast)
- [web.dev - Optimize LCP](https://web.dev/articles/optimize-lcp)


**口头回答版**：

> 首屏优化我按四类讲：一是减体积，tree shaking、压缩、图片 WebP/AVIF、上 CDN；二是消阻塞，关键 CSS 内联、JS 用 defer、第三方脚本异步；三是渲染策略，路由级代码分割让首屏只加载必要代码，内容型页面用 SSR 或 SSG 直接出 HTML；四是缓存，静态资源长缓存，Service Worker 兜底离线。另外资源优先级要用好，关键资源 preload、下一页 prefetch。落地顺序按收益成本排，先做图片和渲染阻塞这种高收益低成本的，最后用 Lighthouse 加 RUM 验证。
<a id="FB-27-PE-P-015"></a>
### FB-27-PE-P-015：如何优化大型列表渲染性能

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：虚拟列表、长列表、渲染优化、DOM、性能
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明长列表渲染的性能瓶颈及解决方案。

**参考答案**：

核心思路如下：

1. 瓶颈：DOM 节点过多导致布局、绘制、内存开销大
2. 虚拟滚动：只渲染可视区 + 缓冲区的节点，如 react-window
3. 分页/无限滚动：减少一次性数据量
4. 避免在滚动时执行复杂计算和 setState
5. 使用 CSS contain、will-change 优化渲染层
6. 大数据量时考虑 Canvas/WebGL 渲染

需要避免的典型误区：

- 一次性渲染全部数据
- 虚拟列表项高度不固定未处理
- 滚动事件中频繁 setState

**评分维度**：

- 能说明 DOM 节点过多带来的布局、绘制、内存三重开销（30%）
- 能讲清虚拟滚动的定位计算与 overscan 机制（40%）
- 能覆盖不定高处理、滚动事件优化、contain/分页等扩展手段（30%）


**常见错误**：
- 一次性渲染全部数据
- 虚拟列表项高度不固定未处理
- 滚动事件中频繁 setState

**延伸追问**：

- 列表项高度不固定时虚拟滚动如何实现？滚动位置如何修正？
- 什么场景下应该放弃 DOM 列表，改用 Canvas 渲染？代价是什么？


**相关题目**：

- [FB-27-CD-A-005 实现一个固定高度的虚拟列表](#FB-27-CD-A-005)
- [FB-27-CO-A-011 虚拟列表的实现原理](#FB-27-CO-A-011)


**参考资源**：

- [web.dev - Virtualize long lists](https://web.dev/articles/virtualize-long-lists)
- [react-window 源码](https://github.com/bvaughn/react-window)


**口头回答版**：

> 长列表的瓶颈是 DOM 节点太多：布局计算量大、绘制慢、内存高。首选方案是虚拟滚动，只渲染可视区加缓冲区的项，用 scrollTop 算起始索引，总高度撑开滚动条，react-window 就是这个思路。辅助手段有：分页或无限滚动减少一次性数据量；滚动回调里不做复杂计算，setState 用 rAF 节流；列表容器加 CSS contain 限制重排范围；极端场景比如几十万点，就上 Canvas 或 WebGL。不定高是难点，要缓存已测高度、未测的用预估值，渲染后回填修正，否则滚动会跳。
<a id="FB-27-CD-A-006"></a>
### FB-27-CD-A-006：React.memo/useMemo/useCallback 的使用边界

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：React、memo、useMemo、useCallback、渲染优化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请辨析 React 中三种缓存手段的作用、适用场景与误用风险。

**参考答案**：

核心思路如下：

1. React.memo：缓存组件渲染结果，props 浅比较
2. useMemo：缓存计算结果，避免重复复杂计算
3. useCallback：缓存函数引用，配合 memo 使用
4. 适用：高开销计算、子组件依赖稳定 callback、大数据处理
5. 误用：缓存简单计算增加开销、依赖数组错误导致 bug

需要避免的典型误区：

- 所有组件都包 React.memo
- useCallback 不加依赖或依赖过多
- 把 useMemo 当万能缓存

**评分维度**：

- 三个 API 的作用与比较机制准确（memo 浅比较 props、useMemo 缓存值、useCallback 缓存函数引用）（40%）
- 能说明各自的适用场景和依赖数组的正确写法（30%）
- 能说出误用代价：比较成本、内存占用、依赖错误导致的 bug（30%）


**常见错误**：
- 所有组件都包 React.memo
- useCallback 不加依赖或依赖过多
- 把 useMemo 当万能缓存

**延伸追问**：

- 给 memo 组件传内联对象或箭头函数 props 会发生什么？怎么解决？
- React Compiler（React Forget）落地后，手写这三个 API 的场景还剩哪些？


**相关题目**：

- [FB-27-PE-R-005 React 18 的性能优化特性](#FB-27-PE-R-005)
- [FB-27-PE-P-016 如何减少 JavaScript 执行时间](#FB-27-PE-P-016)


**参考资源**：

- [react.dev - memo](https://react.dev/reference/react/memo)
- [react.dev - useMemo](https://react.dev/reference/react/useMemo)


**口头回答版**：

> 三个 API 分工不同：React.memo 缓存组件，props 浅比较没变就跳过重渲染；useMemo 缓存计算结果，适合昂贵的派生计算；useCallback 缓存函数引用，主要配合 memo 子组件防止函数每次都新建导致 memo 失效。适用边界是：计算确实昂贵、子树确实大才用，小组件包 memo 反而多了比较成本。最常见的误用是把它们当默认配置——所有组件都 memo、所有函数都 useCallback，收益为零还增加心智负担；依赖数组写错更危险，少了依赖拿到旧闭包数据。另外传 props 时注意别在父组件里写内联对象和箭头函数，那会让 memo 每次都失效。
<a id="FB-27-PE-P-016"></a>
### FB-27-PE-P-016：如何减少 JavaScript 执行时间

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：JS 执行、长任务、性能、Web Worker、代码拆分
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明减少主线程 JS 执行时间的策略。

**参考答案**：

核心思路如下：

1. 代码分割与懒加载，减少首屏 JS 体积
2. 长任务拆分为多个小任务，使用 setTimeout/requestIdleCallback/yieldToMain
3. Web Worker 处理计算密集型任务
4. 避免在循环中触发重排
5. 使用 requestAnimationFrame 做动画
6. 减少第三方脚本和 polyfill

需要避免的典型误区：

- 所有逻辑放主线程
- 频繁操作 DOM 在循环中
- 忽略第三方 SDK 的性能影响

**评分维度**：

- 能从"少执行（减体积）—分段执行（拆长任务）—换地方执行（Worker）"三层展开（40%）
- 能给出 scheduler.yield、requestIdleCallback、Transferable 等具体 API（30%）
- 能覆盖渲染侧配合：rAF 对齐、避免循环内强制同步布局、第三方脚本治理（30%）


**常见错误**：
- 所有逻辑放主线程
- 频繁操作 DOM 在循环中
- 忽略第三方 SDK 的性能影响

**延伸追问**：

- `await Promise.resolve()` 能让出主线程吗？为什么必须用宏任务？
- Web Worker 的通信成本如何评估和控制？什么数据量才值得放进 Worker？


**相关题目**：

- [FB-27-PE-P-002 JavaScript 执行性能优化](#FB-27-PE-P-002)
- [FB-27-PE-P-021 Web Worker 在性能优化中的应用](#FB-27-PE-P-021)
- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)


**参考资源**：

- [web.dev - Optimize long tasks](https://web.dev/articles/optimize-long-tasks)
- [web.dev - Use web workers](https://web.dev/articles/use-workers)


**口头回答版**：

> 减少 JS 执行时间我从三层做：第一层少执行，代码分割加懒加载减少首屏要跑的 JS，第三方脚本和没用的 polyfill 砍掉；第二层分段执行，长任务拆成小批，每批之后用 scheduler.yield 或 setTimeout 让出主线程，注意微任务不算让出；第三层换地方执行，计算密集任务放 Web Worker，大数据用 Transferable 转移避免拷贝。渲染侧也要配合：DOM 更新合并到 requestAnimationFrame 里，循环里别读写交错触发强制同步布局。最后用 Performance 面板的长任务和 INP 数据验证效果。
<a id="FB-27-PE-R-007"></a>
### FB-27-PE-R-007：设计一个前端性能治理体系

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能优化
**标签**：性能治理、性能预算、监控、CI、度量
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请为公司级前端产品设计性能治理体系，覆盖指标、工具、流程和组织。

**参考答案**：

性能治理体系要把"度量—门禁—流程—组织"串成闭环，四层缺一不可：

1. **指标层**：核心用 Core Web Vitals（LCP/INP/CLS）+ 自定义业务指标（首屏可用时间、关键流程耗时），全部按 p75/p95 看长尾，不看均值；按页面模板、设备、网络、版本分维度。
2. **工具层**：Lab 侧 Lighthouse CI + bundle 分析（size-limit、webpack-bundle-analyzer）；Field 侧 web-vitals 采集 RUM，存储聚合后出大盘。
3. **流程层**：MR 阶段性能门禁（体积超标、指标劣化阻塞合并）；发布前后自动回归对比；线上告警（滑动窗口防毛刺）；劣化可回滚。
4. **组织层**：设性能 owner 负责预算维护和豁免审批；预算 = 基线 + 容差，每季度 review；性能纳入 Code Review checklist 和迭代验收；定期案例分享，把手段沉淀进脚手架和组件库。

关键原则：预算从现状基线起步逐步收紧，而不是一步到位抄 Google 阈值，否则门禁长期红灯被团队无视。



**评分维度**：

- 四层结构完整且能讲清各层关键产物（40%）
- 门禁、预算、豁免等流程机制可落地（30%）
- 有 p75 长尾意识和业务指标关联（30%）


**常见错误**：
- 只看平均值
- 预算只在文档中，CI 不卡点
- 没有业务指标只看技术数据

**延伸追问**：

- 预算豁免机制如何设计，才能既不放任劣化又不阻塞紧急业务？
- 如何防止团队为了过门禁而"刷指标"（如延迟上报、针对性优化测试页）？


**相关题目**：

- [FB-27-SD-R-002 性能预算与 CI 门禁系统设计](#FB-27-SD-R-002)
- [FB-27-SD-R-001 前端性能监控与告警系统设计](#FB-27-SD-R-001)
- [FB-27-PE-R-003 在团队中如何推动性能优化落地](#FB-27-PE-R-003)


**参考资源**：

- [web.dev - Performance budgets 101](https://web.dev/articles/performance-budgets-101)
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci)


**口头回答版**：

> 性能治理体系我分四层建。指标层，核心用 Core Web Vitals 加业务自定义指标，全部看 p75、p95 长尾，不看均值；工具层，实验室用 Lighthouse CI 和包体积分析，线上用 web-vitals 采 RUM 出大盘；流程层，MR 阶段设性能门禁，超标阻塞合并，发布前后自动回归，线上滑动窗口告警，劣化可回滚；组织层，设性能 owner 管预算和豁免，预算从现状基线起步逐步收紧，性能进 Code Review 和迭代验收，最佳实践沉淀到脚手架。整个体系的要害是闭环：度量发现问题，门禁防止回退，流程保证落地，组织保证持续。
<a id="FB-27-CO-A-014"></a>
### FB-27-CO-A-014：HTTP 缓存策略在前端的使用

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：HTTP 缓存、Cache-Control、ETag、强缓存、协商缓存
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明强缓存与协商缓存的原理及前端如何配合。

**参考答案**：

核心思路如下：

1. 强缓存：Cache-Control/Expires，命中不请求服务器
2. 协商缓存：Last-Modified/ETag，询问服务器是否变化
3. HTML 使用协商缓存或短缓存，带 hash 资源使用强缓存长期缓存
4. 版本更新：文件名 hash 变化强制失效
5. CDN 与源站缓存策略一致

需要避免的典型误区：

- HTML 强缓存导致发版不生效
- 不带 hash 的资源长期缓存
- ETag 与 CDN 压缩冲突

**评分维度**：

- 两类缓存的判断依据、头部字段、状态码准确（40%）
- 能说明前端配合策略：hash 资源长缓存、HTML 短缓存或协商（40%）
- 了解 no-cache/no-store、ETag 与 Last-Modified 的取舍（20%）


**常见错误**：
- HTML 强缓存导致发版不生效
- 不带 hash 的资源长期缓存
- ETag 与 CDN 压缩冲突

**延伸追问**：

- `no-cache` 和 `no-store` 的区别是什么？各自适合什么资源？
- 协商缓存仍有一次 RTT，为什么不用 Service Worker 完全替代它？


**相关题目**：

- [FB-27-CO-B-007 HTTP 缓存策略与强缓存、协商缓存](#FB-27-CO-B-007)
- [FB-27-PE-A-004 强缓存和协商缓存的区别](#FB-27-PE-A-004)
- [FB-27-EN-P-006 Service Worker 缓存策略](#FB-27-EN-P-006)


**参考资源**：

- [MDN - HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching)
- [web.dev - HTTP caching](https://web.dev/articles/http-cache)


**口头回答版**：

> 强缓存看 Cache-Control 的 max-age，没过期直接用本地缓存不发请求；协商缓存是过期后带 ETag 或 Last-Modified 问服务器，没变返回 304 复用本地副本。前端的配合策略是：带 hash 的静态资源设一年强缓存加 immutable，内容变 hash 变自然失效；HTML 入口用 no-cache 或短缓存，保证发版后用户拿到新引用。细节上要分清 no-cache 是每次协商不是不缓存，no-store 才是彻底不缓存；ETag 比 Last-Modified 精确，优先级也更高。
<a id="FB-27-PE-A-006"></a>
### FB-27-PE-A-006：图片性能优化手段

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：图片优化、WebP、懒加载、响应式、压缩
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请系统说明图片优化的方法。

**参考答案**：

核心思路如下：

1. 格式选择：WebP/AVIF 替代 JPEG/PNG，SVG 适合图标
2. 响应式图片：srcset/sizes、picture 元素
3. 懒加载：loading="lazy" 或 Intersection Observer
4. 压缩：有损/无损压缩、动态生成多尺寸
5. 占位：低质量占位图或模糊背景，减少 CLS
6. CDN 图片处理：按需裁剪、格式转换

需要避免的典型误区：

- 所有图片用 PNG
- 不设置宽高导致布局偏移
- 懒加载首屏关键图片

**评分维度**：

- 能覆盖格式、响应式、懒加载、压缩、占位、CDN 六类手段中的至少五类（40%）
- 能讲清 srcset/sizes 的配合逻辑和 picture 的格式降级（30%）
- 能关联 LCP（首屏图不懒加载、fetchpriority）和 CLS（预留宽高）（30%）


**常见错误**：
- 所有图片用 PNG
- 不设置宽高导致布局偏移
- 懒加载首屏关键图片

**延伸追问**：

- AVIF 体积更小，为什么不全站一刀切用 AVIF？
- `sizes` 属性写错会导致什么后果？浏览器如何选择 srcset 候选？


**相关题目**：

- [FB-27-CO-B-008 图片资源优化常用手段](#FB-27-CO-B-008)
- [FB-27-PE-P-011 图片优化的进阶手段](#FB-27-PE-P-011)


**参考资源**：

- [web.dev - Serve responsive images](https://web.dev/articles/serve-responsive-images)
- [web.dev - Choose the right image format](https://web.dev/articles/choose-the-right-image-format)


**口头回答版**：

> 图片优化六个手段：格式上 WebP、AVIF 替代 JPEG/PNG，用 picture 做降级；响应式用 srcset 加 sizes，让手机不下载桌面大图；非首屏图片 loading="lazy"，但首屏 LCP 图绝对不能懒加载，还要 fetchpriority="high"；压缩用 Squoosh 或构建期插件；占位用 LQIP 低质量图减少感知等待；最后上 CDN 图片服务，动态裁剪、按 UA 转格式。两个容易踩的坑：所有图片必须设宽高，不然加载完撑开布局 CLS 就炸了；srcset 给了宽度列表但 sizes 不写，浏览器会按整屏宽选图，白下大文件。
<a id="FB-27-SC-A-008"></a>
### FB-27-SC-A-008：如何排查页面卡顿

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：性能排查、卡顿、Performance、Long Task、内存
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
用户反馈页面操作卡顿，请给出排查步骤。

**参考答案**：

页面卡顿（交互延迟、滚动掉帧）的排查按"复现 → 录制 → 定位 → 验证"四步：

1. **稳定复现**：确认操作路径、设备、浏览器版本、网络条件。低端机复现不了时，用 DevTools 的 CPU 4x 降速模拟。线上偶发的，先从 RUM 数据（INP 按页面/交互类型分组）圈定高发场景。
2. **Performance 面板录制**，重点看：
   - **Main 轨道**：长任务（>50ms 红三角）及其调用栈，定位是哪个函数、哪个脚本（含第三方 attribution）；
   - **Interactions 轨道**：具体是哪次点击/输入延迟高，拆解输入延迟、事件处理、渲染延迟三段；
   - **Frames/Experience**：掉帧点和 Layout Shift；
   - 火焰图自下而上看耗时大头（Bottom-Up / Call Tree）。
3. **按归因处理**：长任务拆分或移 Web Worker；循环内强制同步布局改批量读写；大数据渲染上虚拟列表；第三方脚本延迟或隔离；事件回调减重（防抖节流）。
4. **验证**：相同节流条件复测对比 trace；上线后看同场景 INP 是否回落。



**评分维度**：

- 排查流程完整：复现、录制、定位、验证闭环（40%）
- 工具与指标对应正确：长任务、Interactions、掉帧、INP（30%）
- 有低端设备模拟和修复后回归意识（30%）


**常见错误**：
- 只看网络不看主线程
- 没有复现就凭猜测优化
- 只在高端设备测试

**延伸追问**：

- 用户反馈卡顿只在低端安卓机上出现，本地复现不了，怎么办？
- INP 高但 Performance 里找不到明显长任务，可能是什么原因？


**相关题目**：

- [FB-27-PE-P-008 如何分析一个页面的性能瓶颈](#FB-27-PE-P-008)
- [FB-27-PE-A-003 如何优化 INP](#FB-27-PE-A-003)


**参考资源**：

- [Chrome DevTools - Performance reference](https://developer.chrome.com/docs/devtools/performance/reference)
- [web.dev - Optimize INP](https://web.dev/articles/optimize-inp)


**口头回答版**：

> 排查卡顿我按四步走。第一步稳定复现，确认操作路径和设备，低端机问题用 DevTools 的 CPU 降速模拟，线上偶发的先看 RUM 的 INP 分组圈场景；第二步用 Performance 面板录制，重点看长任务的调用栈、Interactions 轨道里具体哪次交互慢、掉帧点在哪，火焰图从 Bottom-Up 找耗时大头；第三步按归因处理，长任务拆分或放 Worker，循环读写 DOM 改批量，大列表上虚拟滚动，第三方脚本延迟加载；第四步验证，同样的节流条件复测对比，上线后看 INP 有没有真的回落。最忌讳没复现就凭猜测改代码，改完也不知道有没有用。
<a id="FB-27-PE-P-017"></a>
### FB-27-PE-P-017：CSS 性能优化与渲染层管理

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：CSS、渲染层、重排、重绘、合成、contain
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 CSS 如何影响渲染性能，以及如何管理渲染层。

**参考答案**：

核心思路如下：

1. 重排属性：width/height/top/left 会触发布局
2. 重绘属性：color/background 触发绘制
3. 合成属性：transform/opacity 触发 GPU 合成，性能最好
4. 避免布局抖动：批量读写样式，使用 FLIP 动画
5. contain 属性隔离渲染范围，减少影响面
6. 谨慎使用 will-change，用完移除

需要避免的典型误区：

- 动画使用 top/left 而非 transform
- 滥用 will-change
- 频繁读写 DOM 导致强制同步布局

**评分维度**：

- 能按重排、重绘、合成三类划分 CSS 属性并举例（30%）
- 能讲清合成层机制、创建条件及层爆炸风险（40%）
- 能给出 contain、will-change、批量读写、FLIP 等具体实践（30%）


**常见错误**：
- 动画使用 top/left 而非 transform
- 滥用 will-change
- 频繁读写 DOM 导致强制同步布局

**延伸追问**：

- 什么是隐式合成层（implicit compositing）？它为什么可能导致层爆炸？
- CSS `contain` 的 layout/paint/size 三个值分别限制什么？


**相关题目**：

- [FB-27-PE-P-001 浏览器渲染管线与合成层优化](#FB-27-PE-P-001)
- [FB-27-CO-B-004 重排和重绘的区别](#FB-27-CO-B-004)


**参考资源**：

- [web.dev - Stick to compositor-only properties](https://web.dev/articles/stick-to-compositor-only-properties-and-manage-layer-count)
- [MDN - CSS contain](https://developer.mozilla.org/en-US/docs/Web/CSS/contain)


**口头回答版**：

> CSS 属性按渲染代价分三类：width、height、top、left 这类几何属性触发重排，最贵；color、background 触发重绘，中等；transform 和 opacity 只走 GPU 合成，最便宜，动画只用它们。渲染层管理上，频繁动画的元素可以用 will-change 提示提升合成层，但动画结束要移除，不然每个层都占 GPU 内存，移动端容易层爆炸；独立模块加 contain: layout paint，把重排重绘限制在局部；布局抖动用批量读写或 FLIP 技术消除——先算好最终状态做 transform 动画，再一次性应用真实布局。最后用 DevTools 的 Layers 面板检查层数量和原因。
<a id="FB-27-PE-A-007"></a>
### FB-27-PE-A-007：字体加载优化策略

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：字体、FOIT、FOUT、预加载、font-display
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 web 字体加载的性能问题及优化方案。

**参考答案**：

Web 字体的性能问题有两个：**FOIT**（字体下载期间文字不可见）和 **FOUT**（先用 fallback 字体渲染、下载完成后切换，伴随布局跳动和 CLS）。优化从五条线展开：

1. **font-display 选型**：正文用 `swap`（立即显示 fallback，字体到了再换）；品牌 logo 类可用 `block`（短阻塞）；性能敏感场景用 `optional`（字体没及时到就一直用 fallback，不切换，CLS 为零）。
2. **preload 关键字体**：字体通常被 CSSOM 完成后才发现，preload 把它提前到关键路径：

```html
<link rel="preload" href="/fonts/brand.woff2" as="font" type="font/woff2" crossorigin>
```

注意 `crossorigin` 必须带，否则 preload 与字体请求不匹配导致双重下载。
3. **减体积**：只用 WOFF2；按需加载字重（`font-weight` 描述符）；西文用 `unicode-range` 切分子集；中文字体用子集化工具（如 fontmin）或按页面动态分包。
4. **减少切换跳动**：`size-adjust`、`ascent-override`、`descent-override`、`line-gap-override` 调整 fallback 字体度量，让它和自定义字体尺寸接近，切换时几乎无 CLS。
5. **兜底策略**：系统字体栈兜底保证感知速度；用 Font Loading API（`document.fonts.ready` / `FontFace.load()`）在字体就绪后统一加 class，避免逐字渐变闪烁。



**评分维度**：

- 能区分 FOIT/FOUT 及 font-display 各取值的行为（30%）
- 能给出 preload、子集化、字重裁剪等减体积手段（40%）
- 能关联字体切换与 CLS，说出 fallback 度量调整（30%）


**常见错误**：
- 加载整个字体文件
- 不设置 font-display 导致白屏
- 自定义字体无 fallback 导致布局偏移

**延伸追问**：

- preload 字体为什么必须带 `crossorigin`？不带会发生什么？
- 中文字体动辄几 MB，工程上有哪些子集化方案？


**相关题目**：

- [FB-27-PE-P-007 字体加载优化与 FOUT/FOIT/FOF](#FB-27-PE-P-007)
- [FB-27-PE-A-002 如何优化 CLS](#FB-27-PE-A-002)


**参考资源**：

- [web.dev - Optimize WebFont loading](https://web.dev/articles/optimize-webfont-loading)
- [web.dev - Font fallback](https://web.dev/articles/font-fallbacks)


**口头回答版**：

> 字体问题主要是 FOIT 和 FOUT：FOIT 是字体没下载完文字看不见，FOUT 是先显示 fallback 再切换、伴随布局跳动。优化五条线：font-display 正文用 swap，性能敏感用 optional 干脆不切换；关键字体用 preload 提前下载，记住必须带 crossorigin 否则会重复请求；体积上只用 WOFF2、裁剪字重、unicode-range 或子集化，中文字体必须做子集；用 size-adjust 这些描述符把 fallback 字体度量调得和自定义字体接近，切换时 CLS 几乎为零；最后系统字体栈兜底，配合 Font Loading API 统一切换，避免逐字闪烁。
<a id="FB-27-CO-P-006"></a>
### FB-27-CO-P-006：Resource Hints 的使用场景

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：Resource Hints、preload、prefetch、preconnect、dns-prefetch
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 preload、prefetch、preconnect、dns-prefetch 的区别与使用时机。

**参考答案**：

核心思路如下：

1. preload：当前页面必定需要的资源，提升优先级
2. prefetch：下一页可能需要的资源，低优先级空闲加载
3. preconnect：提前建立连接，减少 DNS/TCP/TLS 耗时
4. dns-prefetch：仅提前解析 DNS
5. 不要滥用 preload，避免带宽竞争

需要避免的典型误区：

- 对所有资源都 preload
- prefetch 阻塞首屏
- preconnect 到未使用的域名

**评分维度**：

- 四个 hint 的语义、优先级、适用资源准确（40%）
- 能给出具体使用时机：关键字体/大图 preload、下一页 prefetch、CDN 域名 preconnect（30%）
- 能指出滥用风险：带宽竞争、重复下载、preconnect 过多（30%）


**常见错误**：
- 对所有资源都 preload
- prefetch 阻塞首屏
- preconnect 到未使用的域名

**延伸追问**：

- `preload` 和 `<img fetchpriority="high">` 分别在什么情况下使用？
- preconnect 开多少个合适？为什么不是越多越好？


**相关题目**：

- [FB-27-SC-A-006 preload、prefetch、preconnect 的区别与使用](#FB-27-SC-A-006)
- [FB-27-CP-A-002 preload 和 prefetch 的区别](#FB-27-CP-A-002)
- [FB-27-PE-A-013 如何优化前端资源加载优先级](#FB-27-PE-A-013)


**参考资源**：

- [web.dev - Preload critical assets](https://web.dev/articles/preload-critical-assets)
- [web.dev - Establish network connections early](https://web.dev/articles/preconnect-and-dns-prefetch)


**口头回答版**：

> 四个 hint 的区别：preload 是提前下载当前页马上要用的高优先级资源，比如 CSS 里引用的字体、首屏大图，必须写 as 属性，字体还要加 crossorigin；prefetch 是空闲时低优先级下载下一页可能用的资源，只是缓存预热；preconnect 是提前完成 DNS、TCP、TLS 握手，给当前页一定会连的 CDN、API 域名用，但别开太多，握手本身有成本，两三个够了；dns-prefetch 只做 DNS 解析，成本最低，作为 preconnect 的降级。最大的坑是滥用 preload，它会和首屏关键资源抢带宽，只对晚发现但关键的资源用。
<a id="FB-27-PE-R-008"></a>
### FB-27-PE-R-008：如何优化前端包体积

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能优化
**标签**：包体积、Tree Shaking、代码分割、依赖治理、构建
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请系统说明减少前端产物体积的方法。

**参考答案**：

核心思路如下：

1. Tree Shaking：ESM、sideEffects 配置
2. 代码分割：路由/组件动态加载
3. 依赖治理：移除无用依赖、替换大库、按需加载组件库
4. 压缩：Terser、CSS 压缩、Gzip/Brotli
5. 图片/字体/多语言资源懒加载
6. 构建分析：webpack-bundle-analyzer、rollup-plugin-visualizer

需要避免的典型误区：

- 引入全量组件库
- 动态导入但父包仍打包全部
- 忽略 Brotli 压缩

**评分维度**：

- 先分析后治理：能用 bundle analyzer 定位大头并量化收益（25%）
- 核心手段完整：代码分割、tree shaking、依赖治理、压缩（45%）
- 能讲清 sideEffects、ESM/CJS、differential serving 等机制细节（30%）


**常见错误**：
- 引入全量组件库
- 动态导入但父包仍打包全部
- 忽略 Brotli 压缩

**延伸追问**：

- `sideEffects` 配置错误会导致什么问题？为什么 lodash 全量引入时 tree shaking 无效？
- modern/legacy 双 bundle（differential serving）的原理是什么？现代浏览器能省多少体积？


**相关题目**：

- [FB-27-PE-A-010 如何减少首屏 JavaScript 体积](#FB-27-PE-A-010)
- [FB-27-CO-B-006 什么是代码分割](#FB-27-CO-B-006)
- [FB-27-PE-A-011 如何优化 Webpack/Vite 构建速度](#FB-27-PE-A-011)


**参考资源**：

- [web.dev - Reduce JavaScript payloads with code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting)
- [webpack - Tree Shaking](https://webpack.js.org/guides/tree-shaking/)


**口头回答版**：

> 包体积优化第一步永远是分析：用 bundle analyzer 或 rollup-plugin-visualizer 看大头是谁，别凭感觉砍。然后五板斧：代码分割按路由和重型组件拆，首屏只加载必需的；tree shaking 要生效必须用 ESM 并配好 sideEffects，lodash 要换 lodash-es 或按方法引入；依赖治理，定期审计，重复的大库只留一个，moment 换 dayjs，组件库按需加载；压缩上 Terser 加 Brotli，Brotli 比 gzip 再小 15% 左右；最后 differential serving，给现代浏览器发不带 polyfill 的 module 包，老浏览器发 legacy 包，主流用户能省几十 KB。整个过程要用 size-limit 进 CI 卡住，防止体积悄悄涨回去。
<a id="FB-27-PE-P-018"></a>
### FB-27-PE-P-018：内存泄漏的常见原因与排查

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：内存泄漏、Performance、DevTools、闭包、事件监听
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明前端内存泄漏的典型场景和排查方法。

**参考答案**：

前端内存泄漏的典型场景可归为五类：

1. **监听器未移除**：`window`/`document` 上的事件监听、IntersectionObserver、MutationObserver、WebSocket，组件卸载后仍持有回调闭包。
2. **定时器/异步未清理**：`setInterval`、未完成的 Promise 回调引用组件状态，卸载后仍执行并持有引用。
3. **闭包持有大对象**：回调闭包意外捕获大数据（如整份列表数据），即使外部只用到其中一小部分。
4. **DOM 引用残留**：JS 变量/缓存数组保存了已从文档移除的节点，形成 Detached DOM。
5. **缓存无上限**：全局 Map、单例 store 无限增长。

排查方法（Chrome DevTools）：

- **Performance 面板**：录制期间多次强制 GC，JS Heap 只涨不回落即疑似泄漏；
- **Memory 面板 Heap Snapshot**：执行泄漏操作前后各拍一张，用 **Comparison 视图**看增长最多的对象类型；
- **Detached DOM**：快照中筛选 Detached，沿 **Retainers** 链路找到谁还引用它（某个数组、某个监听器）；
- **Allocation instrumentation on timeline**：看内存分配的时间线，定位持续分配的函数。

治理手段：组件卸载统一清理（React 的 effect cleanup、Vue 的 onUnmounted）；缓存用 LRU 限长或 WeakMap（key 为对象，对象回收后条目自动释放）；SPA 路由切换时检查上一个页面是否释放完全。



**评分维度**：

- 能列举 4 类以上泄漏场景并说清持有链（30%）
- 能完整描述快照对比、Detached DOM、Retainers 的排查流程（40%）
- 能给出 cleanup、WeakMap、LRU 等防护手段（30%）


**常见错误**：
- 只看 Performance 不看 Memory
- 组件卸载后仍保留订阅
- 缓存无淘汰策略

**延伸追问**：

- SPA 路由切换后 JS Heap 持续增长，但快照里看不到明显 Detached DOM，还可能是什么原因？
- WeakMap 能防所有缓存泄漏吗？什么场景下它帮不上忙？


**相关题目**：

- [FB-27-PE-P-003 如何排查和优化前端内存泄漏](#FB-27-PE-P-003)
- [FB-27-PE-A-009 SPA 路由切换性能优化](#FB-27-PE-A-009)


**参考资源**：

- [Chrome DevTools - Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems/)
- [MDN - Memory management](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Memory_management)


**口头回答版**：

> 内存泄漏常见五类：事件监听和 observer 没移除；定时器和异步回调没清理；闭包意外持有大对象；DOM 节点删了但 JS 还引用着，形成 Detached DOM；全局缓存无限增长。排查流程：先用 Performance 面板强制 GC 几次，看 JS Heap 是不是只涨不回落；然后泄漏操作前后各拍一张 Heap Snapshot，用 Comparison 视图看哪类对象增长最多；Detached DOM 直接在快照里筛选，沿 Retainers 链找谁还引用它；分配时间线能定位是哪个函数在持续分配。防护上，组件卸载统一清理监听和定时器，缓存用 LRU 限长或 WeakMap，SPA 路由切换要检查上个页面释放干净没有。
<a id="FB-27-SC-P-001"></a>
### FB-27-SC-P-001：如何优化大量 DOM 操作的动画

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：动画、DOM、requestAnimationFrame、Web Animations、Canvas
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
页面需要同时驱动大量元素动画，请给出性能优化方案。

**参考答案**：

核心思路如下：

1. 优先使用 transform 和 opacity，触发 GPU 合成
2. 使用 requestAnimationFrame，与渲染帧对齐
3. 批量更新：FLIP 技术先计算最终状态再动画
4. 复杂场景用 Canvas/WebGL 替代 DOM
5. 减少同时动画元素数量，使用虚拟化或层级裁剪
6. 避免在动画中读取布局属性

需要避免的典型误区：

- 使用 top/left 做动画
- setInterval 驱动动画
- 动画中频繁读取 offsetWidth

**评分维度**：

- 能坚持 transform/opacity 合成属性原则并说明原因（30%）
- 能用 rAF 对齐、FLIP、批量读写解决布局抖动（30%）
- 能给出减少动画元素数量（虚拟化、分层、裁剪）和 Canvas/WebGL 的升级路径（40%）


**常见错误**：
- 使用 top/left 做动画
- setInterval 驱动动画
- 动画中频繁读取 offsetWidth

**延伸追问**：

- FLIP 技术的四个步骤是什么？它为什么能把重排动画变成合成动画？
- 什么时候应该放弃 DOM 动画改用 Canvas？会失去什么（可访问性、事件、文本渲染）？


**相关题目**：

- [FB-27-PE-P-017 CSS 性能优化与渲染层管理](#FB-27-PE-P-017)
- [FB-27-PE-P-001 浏览器渲染管线与合成层](#FB-27-PE-P-001)


**参考资源**：

- [web.dev - Animations and performance](https://web.dev/articles/animations-guide)
- [web.dev - FLIP your animations](https://web.dev/articles/flip-your-animations)


**口头回答版**：

> 大量元素动画的优化分三层。第一层属性选择：只用 transform 和 opacity，它们走 GPU 合成不触发布局绘制；千万别用 top、left 或 setInterval 驱动。第二层更新方式：用 requestAnimationFrame 和渲染帧对齐，一帧内的 DOM 读写先批量读再批量写，复杂位移动画用 FLIP——先记录初始位置，直接应用最终状态，再反向 transform 回去播放动画，这样布局只算一次。第三层降数量：屏幕外的元素不渲染，分层或按区域裁剪，粒子、图表这类成千上万的元素直接上 Canvas 或 WebGL，DOM 撑不住这个量级。另外动画过程中不要读 offsetWidth 这类布局属性，会强制同步布局。
<a id="FB-27-CO-A-015"></a>
### FB-27-CO-A-015：SSR 与 CSR 的性能权衡

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：SSR、CSR、首屏、交互、TTFB、hydration
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 SSR 和 CSR 在首屏、交互、复杂度、成本上的差异。

**参考答案**：

核心思路如下：

1. SSR：首屏 HTML 直接可渲染，TTFB 略高，适合 SEO 和首屏敏感
2. CSR：TTFB 低但需下载执行 JS，首屏慢，交互后体验好
3. SSR 需要服务器资源，hydration 可能有额外开销
4. 混合：关键页面 SSR，后台页面 CSR； Islands Architecture
5. 选择：内容型站点偏 SSR，交互型应用偏 CSR

需要避免的典型误区：

- 所有页面 SSR 不考虑成本
- SSR 不做缓存导致服务器压力过大
- hydration 失败导致页面无法交互

**评分维度**：

- 能从首屏、TTFB、交互、SEO、服务器成本五个维度对比（40%）
- 能说明 hydration 的成本：JS 下载执行阻塞、事件绑定延迟（30%）
- 能给出混合方案选型：内容页 SSR/SSG、后台 CSR、Islands（30%）


**常见错误**：
- 所有页面 SSR 不考虑成本
- SSR 不做缓存导致服务器压力过大
- hydration 失败导致页面无法交互

**延伸追问**：

- SSR 页面 hydrate 期间用户点击没反应，怎么量化并缓解这个问题？
- 为什么 SSG + CDN 的首屏通常比 SSR 更快？什么场景下 SSG 不适用？


**相关题目**：

- [FB-27-CO-A-008 SSR、SSG、ISR 的区别与选型](#FB-27-CO-A-008)
- [FB-27-CP-R-007 SPA、MPA、Islands 架构的性能对比](#FB-27-CP-R-007)


**参考资源**：

- [web.dev - Rendering on the Web](https://web.dev/articles/rendering-on-the-web)
- [web.dev - Optimize INP](https://web.dev/articles/optimize-inp)


**口头回答版**：

> SSR 和 CSR 的核心差异：SSR 服务端直接吐 HTML，首屏快、SEO 好，但 TTFB 略高、服务器有成本，而且页面到达后还要 hydrate——下载执行 JS 绑定事件，这期间用户点了可能没反应，INP 会受影响；CSR 是 TTFB 低，但首屏要等 JS 下载执行完才渲染，弱网低端机白屏长。选型上：内容型、SEO 敏感的页面用 SSR 或更好的 SSG；强交互的后台系统用 CSR 就够；大型站点混合用，营销页 SSG、详情页 ISR、后台 CSR，更激进的可以用 Islands 架构，静态部分不发 JS。一个常见误区是觉得 SSR 一定快，不做缓存的 SSR 每次请求都实时渲染，TTFB 反而拖垮首屏。
<a id="FB-27-PE-A-008"></a>
### FB-27-PE-A-008：如何优化第三方脚本性能

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：第三方脚本、性能、async、defer、预连接
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明第三方 SDK/分析脚本对性能的影响及优化方法。

**参考答案**：

第三方脚本（统计、广告、客服、AB 实验）的性能影响有四个方面：**阻塞解析**（同步脚本卡住 HTML 解析）、**主线程长任务**（脚本执行和持续监听拖高 INP）、**级联请求**（小 loader 动态拉取更大的二级资源）、**稳定性风险**（第三方故障拖垮自家页面）。

优化方法：

1. **加载时机**：一律 `async`/`defer`；非关键脚本延迟到 `load` 事件后或首次交互后；客服、反馈组件用 **Facade 模式**——先渲染轻量占位 UI，用户点击时才加载真实脚本。
2. **连接优化**：对必须的第三方域名用 `preconnect`，把 DNS/TCP/TLS 移出关键路径；高频使用的库可自托管到自己 CDN，减少一个源。
3. **执行隔离**：主线程消耗大的脚本（大量计算、持续监听）用 Partytown 移入 Web Worker；不可信脚本放 iframe 沙箱。
4. **容错**：加载加超时和降级路径，第三方挂了不影响首屏；错误上报区分第三方域名。
5. **定期审计**：用 Lighthouse 的 "Reduce the impact of third-party code"、Performance 的 Long Task attribution 量化每个脚本成本，和业务确认收益后下线低价值脚本。



**评分维度**：

- 能说出第三方脚本的四类影响（25%）
- 加载策略完整：async/defer、延迟加载、Facade、preconnect（45%）
- 有审计、监控、容错意识（30%）


**常见错误**：
- 头部加载所有第三方脚本
- 同步脚本阻塞首屏
- 不监控第三方脚本错误

**延伸追问**：

- Facade 模式适合哪些第三方组件？它牺牲了什么？
- GTM 让运营可以绕过前端直接上线脚本，如何治理这种"影子 IT"？


**相关题目**：

- [FB-27-PE-R-002 如何处理第三方脚本对性能的影响](#FB-27-PE-R-002)
- [FB-27-CP-R-004 大型电商首页性能优化策略](#FB-27-CP-R-004)


**参考资源**：

- [web.dev - Third-party JavaScript performance](https://web.dev/articles/third-party-javascript)
- [web.dev - Lazy load third-party resources with facades](https://web.dev/articles/third-party-facades)


**口头回答版**：

> 第三方脚本的危害有四种：同步加载阻塞解析、执行和长监听拖高 INP、小 loader 级联拉大资源、对方故障拖垮自家页面。优化手段：加载上全部 async 或 defer，非关键的延迟到 load 后甚至交互后，客服这类用 Facade 模式先渲染占位、点击才加载真脚本；连接上对必须用的域名 preconnect，高频库自托管；执行上重的脚本用 Partytown 放 Web Worker；容错上加超时降级，第三方挂了首屏不受影响；最后定期审计，用 Lighthouse 和长任务归因量化每个脚本的成本，跟业务确认后把低价值的砍掉。
<a id="FB-27-PE-P-019"></a>
### FB-27-PE-P-019：前端性能监控指标体系设计

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：性能监控、RUM、指标、P75、归因
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个前端性能监控指标体系，能反映真实用户体验。

**参考答案**：

核心思路如下：

1. 加载类：LCP、FCP、TTFB、页面完全加载时间
2. 交互类：INP、FID、点击响应时间
3. 稳定性：CLS、JS 错误率、资源加载失败率
4. 业务：白屏时间、可交互时间、关键流程耗时
5. 分位数：关注 P75/P95 长尾而非均值
6. 归因：按页面、版本、网络、设备、地域拆分

需要避免的典型误区：

- 只看均值
- 指标过多无重点
- 没有与业务结果关联


**评分维度**：

- 指标分层合理：加载（LCP/FCP/TTFB）、交互（INP）、稳定（CLS/错误率）、业务（关键流程）（40%）
- 分位数与归因维度设计正确：p75/p90，按页面/设备/网络/版本下钻（30%）
- 有告警、基线、与业务结果关联的闭环设计（30%）


**常见错误**：
- 只看均值
- 指标过多无重点
- 没有与业务结果关联

**延伸追问**：

- 为什么性能指标必须看 p75 而不能看平均值？平均值会掩盖什么？
- 如何设计一个"首屏可用时间"这类自定义业务指标，并保证埋点可信？


**相关题目**：

- [FB-27-SD-R-001 前端性能监控与告警系统设计](#FB-27-SD-R-001)
- [FB-27-CO-P-005 实验室数据与真实用户数据](#FB-27-CO-P-005)


**参考资源**：

- [web.dev - Measure performance in the field](https://web.dev/articles/field-data)
- [web-vitals 库](https://github.com/GoogleChrome/web-vitals)


**口头回答版**：

> 性能监控指标体系我按四层设计：加载层是 LCP、FCP、TTFB；交互层是 INP 和关键操作的响应耗时；稳定层是 CLS、JS 错误率、资源加载失败率；业务层是白屏时间、首屏可用时间、下单等关键流程的耗时。分析口径三个原则：一看分位数，p75 起步、长尾看 p90，均值会把慢用户藏掉；二要能下钻，按页面、设备档次、网络类型、版本、地域拆，不然定位不到问题；三要有关联，把性能指标和转化率、跳出率放一起，才能说清优化的业务价值。采集用 web-vitals 加自定义 PerformanceObserver，上报用 sendBeacon 防丢失，核心页面全量、长尾采样。
<a id="FB-27-SC-A-009"></a>
### FB-27-SC-A-009：如何优化首屏白屏时间

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：白屏、首屏、SSR、骨架屏、预渲染
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请给出降低首屏白屏时间的具体手段。

**参考答案**：

白屏时间（从开始加载到首次绘制，即 FP/FCP）长，根因通常在三处：**TTFB 慢**、**渲染被阻塞**、**首屏依赖 JS 执行**。针对性手段：

1. **缩短 TTFB**：CDN + 边缘缓存 HTML；内容型页面 SSG/预渲染直接返回可渲染 HTML；SSR 必须配合缓存，否则 TTFB 反而更差。
2. **消除渲染阻塞**：
   - 首屏关键 CSS 内联，其余 CSS 异步加载（`media="print"` 交换或 loadCSS）；
   - JS 全部 `defer`/`type="module"`，第三方脚本异步，杜绝 head 里的同步脚本；
   - 字体 `font-display: swap`，避免 FOIT 造成"有内容但看不见"。
3. **减少首屏对 JS 的依赖**：CSR 应用白屏本质是"等 JS 下载执行完才有内容"，骨架屏只是缓解感知，根治靠 SSR/SSG/预渲染，或至少让静态 HTML 里带首屏框架。
4. **感知优化兜底**：骨架屏/启动图——它不改变真实 FCP，但把"白屏焦虑"变成"加载中"的确定感；注意骨架屏本身要内联轻量，别为骨架屏再发请求。
5. **度量**：用 FCP 衡量真实白屏结束，Lighthouse + web-vitals 验证；若 FCP 好但 LCP 差，说明问题在最大内容元素而非白屏。



**评分维度**：

- 能正确定位白屏的三类根因（30%）
- 手段与根因对应：阻塞资源、JS 依赖、感知兜底（40%）
- 有 FCP/LCP 分层度量意识（30%）


**常见错误**：
- 骨架屏时间过长
- CSS 全部外链阻塞渲染
- JS 执行阻塞首屏 paint

**延伸追问**：

- 骨架屏能缩短真实白屏时间吗？它的价值和局限是什么？
- 已经是 SSR 了但白屏仍然长，最可能的原因是什么？


**相关题目**：

- [FB-27-PE-P-012 如何优化首屏加载时间](#FB-27-PE-P-012)
- [FB-27-PE-A-005 首屏加载性能优化清单](#FB-27-PE-A-005)
- [FB-27-CO-A-015 SSR 与 CSR 的性能权衡](#FB-27-CO-A-015)


**参考资源**：

- [web.dev - Eliminate render-blocking resources](https://web.dev/articles/render-blocking-resources)
- [web.dev - FCP](https://web.dev/articles/fcp)


**口头回答版**：

> 白屏时间长，根因一般是三个：TTFB 慢、渲染被 CSS/JS 阻塞、首屏内容完全依赖 JS 执行。对应手段：TTFB 用 CDN 加边缘缓存，内容页直接 SSG 或预渲染；阻塞方面，关键 CSS 内联、其余异步，JS 全 defer，head 里不放同步脚本，字体 swap 防 FOIT；最根本的是减少对 JS 的依赖，CSR 应用用 SSR 或预渲染让 HTML 自带首屏内容。骨架屏是兜底手段，它不缩短真实白屏，但能把焦虑变成确定感，注意骨架本身要内联轻量。度量上看 FCP 判断白屏，FCP 好但 LCP 差就是另一个问题了。
<a id="FB-27-CO-B-010"></a>
### FB-27-CO-B-010：什么是重排与重绘

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化
**标签**：重排、重绘、布局、绘制、性能
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释重排和重绘的区别，以及如何减少它们。

**参考答案**：

核心思路如下：

1. 重排：几何属性变化导致重新计算布局
2. 重绘：外观属性变化导致重新绘制像素
3. 重排代价通常大于重绘
4. 减少：批量修改样式、使用 transform/opacity、避免布局抖动
5. 用 Chrome DevTools 的 Rendering 面板可视化

需要避免的典型误区：

- 认为重绘比重排更耗性能
- 频繁读取 offsetWidth 触发强制同步布局
- 在循环中逐个修改样式

**评分维度**：

- 能准确区分重排（几何变化、重算布局）与重绘（外观变化、只重画像素）（40%）
- 能列举触发两类操作的典型属性（30%）
- 能给出批量修改、transform/opacity、离线 DOM 等 3 种以上优化手段（30%）


**常见错误**：
- 认为重绘比重排更耗性能
- 频繁读取 offsetWidth 触发强制同步布局
- 在循环中逐个修改样式

**延伸追问**：

- 什么是强制同步布局？为什么在循环里读 `offsetWidth` 再写样式代价特别大？
- 用 Chrome DevTools 怎么验证一次操作触发了重排还是重绘？


**相关题目**：

- [FB-27-CO-B-004 重排和重绘的区别及减少方法](#FB-27-CO-B-004)
- [FB-27-CP-A-001 重排重绘与减少重排的手段](#FB-27-CP-A-001)


**参考资源**：

- [web.dev - Avoid layout thrashing](https://web.dev/articles/avoid-large-complex-layouts-and-layout-thrashing)
- [CSS Triggers](https://csstriggers.com/)


**口头回答版**：

> 重排是元素的几何属性变了，宽高、位置、边距这类，浏览器要重新计算布局，可能牵连后面一串元素，代价大；重绘只是颜色、背景这类外观变了，布局不用重算，只重画像素，代价小。所以优化的核心是少触发重排：样式修改用 class 一次性切换，别逐条写 style；DOM 批量改，用 DocumentFragment 或者先 display none 改完再显示；动画只用 transform 和 opacity，它们走 GPU 合成不碰布局；循环里千万别读一次 offsetWidth 写一次样式，那是强制同步布局，一帧能触发好几次完整重排。
<a id="FB-27-PE-A-009"></a>
### FB-27-PE-A-009：SPA 路由切换性能优化

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：SPA、路由、懒加载、预加载、keep-alive
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明单页应用路由切换时的性能优化手段。

**参考答案**：

SPA 路由切换的耗时由三部分构成：**下载新页面 chunk → 执行初始化 → 渲染**。优化围绕这三段加"状态管理"：

1. **路由级代码分割**：每个页面一个 chunk，切换时只下载当前页面代码；重型子组件（图表、编辑器）再二级分割。
2. **意图预取（intent-based prefetch）**：用户 hover/触摸开始某个链接时（比点击早 100-300ms）就 `import()` 预取下一页 chunk；列表页空闲时 prefetch 详情页。构建工具可用 `webpackPrefetch` 注释，路由库（React Router 的 `lazy` + prefetch、Vue Router 的滚动预取）也有支持。
3. **状态与请求管理**：
   - 离开页面时取消未完成的请求（AbortController）、清理定时器和监听，防止旧页面回调写新页面状态；
   - 高频往返的页面缓存数据或组件状态（Vue 的 keep-alive、React 手动缓存），返回时秒开——但要控制缓存数量防止内存膨胀。
4. **切换体验**：chunk 加载期间保留当前页面或显示骨架，不要闪白屏；切换动画用 transform，避免阻塞交互。
5. **新页面渲染减负**：新页面的首屏数据请求与 chunk 下载并行（路由 loader 模式），避免"下载完 JS 才发请求"的瀑布。



**评分维度**：

- 能拆解切换耗时并给出分割、预取两段方案（40%）
- 能处理请求取消、副作用清理、状态缓存与内存的平衡（30%）
- 能覆盖切换体验（骨架、动画、数据并行加载）（30%）


**常见错误**：
- 首屏加载所有路由代码
- keep-alive 过多导致内存增长
- 路由切换动画阻塞交互

**延伸追问**：

- 路由切换时上一个页面未完成的接口返回了，可能造成什么问题？如何处理？
- hover 预取的命中率怎么做高？预取错误的代价是什么？


**相关题目**：

- [FB-27-CO-A-012 代码分割及 React 实现](#FB-27-CO-A-012)
- [FB-27-CP-R-007 SPA、MPA、Islands 架构的性能对比](#FB-27-CP-R-007)


**参考资源**：

- [web.dev - Reduce JavaScript payloads with code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting)
- [web.dev - Instant navigation with prefetching](https://web.dev/articles/link-prefetch)


**口头回答版**：

> SPA 路由切换慢主要是三段：下载新 chunk、执行初始化、渲染。优化：首先是路由级代码分割，每页一个 chunk；然后意图预取，用户 hover 链接时就开始下载下一页，点击时基本就绪，比点击早两三百毫秒；状态管理上要仔细，离开时取消未完成的请求、清定时器，常往返的页面缓存数据或组件实例，但缓存数量要限制防内存膨胀；体验上加载期间别闪白屏，保留当前页或给骨架；最后新页面的数据请求要和 chunk 下载并行发起，别等 JS 下载完才请求，那是瀑布。返回上页想秒开，就把上页的数据和滚动位置留住。
<a id="FB-27-PE-P-020"></a>
### FB-27-PE-P-020：如何优化大量 marker 的地图性能

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：地图、Marker、Canvas、聚合、性能
**出现频率**：低频
**预计回答时长**：8-15 分钟

**题目描述**：
地图需要展示上万 marker，请给出前端性能优化方案。

**参考答案**：

上万 marker 的瓶颈在 **DOM 节点数量**：每个 marker 一个或多个 DOM 节点，布局、绘制、内存全线崩溃。方案按"减数量、换渲染、控数据"三层：

1. **点聚合（Cluster）**：
   - 按缩放级别把相邻 marker 聚合成一个"数量气泡"，放大后再展开；
   - 算法上用网格聚合或四叉树/R-tree 空间索引（supercluster 库，毫秒级处理十万点）；
   - 聚合结果按当前视野计算，拖动缩放时增量更新。
2. **视口裁剪与分层**：只渲染当前视野（bbox）内的点，视野外不创建；按优先级分层——重要 POI 全程显示，普通点只在高缩放级别显示。
3. **换渲染技术**：DOM marker 上限大约几千个，超过就用 Canvas/WebGL 渲染（Mapbox GL、deck.gl 都是 WebGL 路线），一个图层绘制全部点，交互通过拾取（picking）实现。
4. **数据侧**：
   - 按视野 + 缩放级别从服务端分页/瓦片加载（vector tile），不要一次拉全量；
   - 数据抽稀：低缩放级别服务端直接返回聚合后的统计点，减少传输。
5. **交互优化**：拖拽缩放期间的聚合重算做节流；大数组处理放 Web Worker。

工程选型：leaflet + supercluster 适合万级以内；十万级以上直接用 Mapbox GL / deck.gl，不要自研 DOM 方案。



**评分维度**：

- 能正确定位瓶颈：DOM 数量与布局绘制开销（25%）
- 聚合、视口裁剪、渲染替换三大手段完整（45%）
- 数据加载策略与工程选型合理（30%）


**常见错误**：
- 上万 DOM marker 直接渲染
- 不根据缩放级别聚合
- 一次性加载全部数据

**延伸追问**：

- supercluster 这类空间索引的数据结构是什么？为什么能做到毫秒级聚合十万点？
- 改用 WebGL 渲染后，marker 的点击交互如何实现？代价是什么？


**相关题目**：

- [FB-27-SC-P-003 如何优化可交互大屏的渲染性能](#FB-27-SC-P-003)
- [FB-27-PE-P-015 如何优化大型列表渲染性能](#FB-27-PE-P-015)


**参考资源**：

- [supercluster](https://github.com/mapbox/supercluster)
- [deck.gl](https://deck.gl/)


**口头回答版**：

> 上万 marker 的核心问题是 DOM 节点太多，布局绘制内存全崩。方案三层：第一减数量，做点聚合，按缩放级别把相邻点合成数量气泡，用 supercluster 这种四叉树索引，十万点也能毫秒级算完，再叠加视口裁剪，只渲染当前视野内的点；第二换渲染，DOM 上限几千个，超过就用 Canvas 或 WebGL，Mapbox GL、deck.gl 一个图层画全部点，点击交互靠拾取；第三控数据，按视野和缩放级别从服务端分页或瓦片加载，低缩放级别服务端直接给聚合统计，别一次拉全量。工程上，万级以内 leaflet 加 supercluster，十万级以上直接 Mapbox GL 或 deck.gl，别自研 DOM 方案。
<a id="FB-27-CO-P-007"></a>
### FB-27-CO-P-007：浏览器合成器线程与主线程的关系

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：合成器线程、主线程、渲染、滚动、事件
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器合成器线程的作用，以及它如何影响滚动和输入响应。

**参考答案**：

现代浏览器渲染是多进程多线程协作：渲染进程的**主线程**负责 JS 执行、样式计算、布局（layout）、绘制记录（paint）；生成的图层信息交给**合成器线程（compositor）**，由它指挥光栅化（通常在光栅线程/GPU）并把图层合成为最终帧。

关键推论：

1. **可合成属性**：只改变 `transform`/`opacity` 的动画不需要主线程参与布局和重绘，合成器线程可以直接逐帧合成——所以即使主线程被长任务卡住，transform 动画依然流畅；
2. **滚动**：默认滚动由合成器线程处理（快速路径）；但一旦注册了非 passive 的 wheel/touchmove 监听器，浏览器必须等待主线程执行回调确认没有 preventDefault，滚动就被迫同步到主线程——这是滚动卡顿的常见根源，对策是 `{ passive: true }`；
3. **输入响应（INP）**：用户输入事件先到合成器线程，再转发主线程处理；主线程被长任务占住时点击无响应，INP 指标恶化。减少长任务（拆分计算、Web Worker、scheduler.yield）直接改善交互响应。

代价与误区：`will-change` 和过多合成层会消耗显存（每层都要光栅化存储），盲目给所有元素开 GPU 层反而劣化性能；left/top/width 动画必然走主线程 layout/paint，不能用"加 GPU"绕过。


**评分维度**：

- 能准确划分主线程（JS、样式、布局、绘制）与合成器线程（光栅调度、合成上屏）的职责（35%）
- 能说明 transform/opacity 动画和滚动为何可以不经过主线程（35%）
- 能指出 scroll 监听同步到主线程、合成层过多耗内存等边界（30%）


**常见错误**：
- 认为所有动画都走 GPU
- 滚动事件不做节流导致主线程阻塞
- 合成层过多导致内存开销

**延伸追问**：

- 给 scroll 事件加 `{ passive: true }` 有什么作用？它和页面滚动的线程模型有什么关系？
- 既然合成器线程独立于主线程，为什么主线程长任务时滚动仍然会卡？


**相关题目**：

- [FB-27-PE-P-001 浏览器渲染管线与合成层优化](#FB-27-PE-P-001)
- [FB-27-CO-B-009 浏览器渲染管线的关键阶段](#FB-27-CO-B-009)


**参考资源**：

- [web.dev - How browsers work](https://web.dev/articles/how-browsers-work)
- [Chrome for Developers - Accelerated Rendering in Chrome](https://www.chromium.org/developers/design-documents/gpu-accelerated-compositing-in-chrome/)


**口头回答版**：

> 浏览器渲染相关有两个关键线程：主线程跑 JS、样式计算、布局、绘制；合成器线程负责把光栅化的图层合成上屏。这个分工的性能意义在于：transform 和 opacity 动画只需要改合成参数，合成器线程自己就能完成，主线程被长任务占着动画也不卡——这就是为什么动画要用这两个属性。滚动一般也是合成器线程处理的，所以页面 JS 忙的时候滚动还能动；但如果你监听了 scroll 事件且没声明 passive，浏览器要等主线程的事件回调跑完确认没有 preventDefault，滚动就被拖回主线程节奏了。另外合成层不是免费的，每层占 GPU 内存，滥用 translateZ(0) 会层爆炸，移动端尤其明显。
<a id="FB-27-SC-P-002"></a>
### FB-27-SC-P-002：如何设计性能回归测试

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：性能测试、Lighthouse、CI、基准、回归
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计前端性能回归测试方案，防止发布导致性能劣化。

**参考答案**：

性能回归测试的目标是"让性能劣化在合并前暴露"，方案分五部分：

1. **定基线指标**：时间类（LCP、FCP、TBT）、体积类（首屏 JS/CSS gzip 体积）、数量类（请求数）、分数类（Lighthouse Performance）。基线取主干分支的稳定值，测试与基线同环境对比。
2. **CI 集成**：
   - MR 流水线中构建产物后用 Lighthouse CI 跑核心页面（首页 + 1-2 个关键业务页），size-limit 卡体积；
   - 结果与基线对比，超标即失败。

```json
{
  "ci": {
    "collect": { "url": ["http://localhost:3000/"], "numberOfRuns": 5 },
    "assert": {
      "assertions": {
        "largest-contentful-paint": ["error", { "maxNumericValue": 2500 }],
        "total-byte-weight": ["error", { "maxNumericValue": 500000 }]
      }
    }
  }
}
```

3. **控制环境波动**（CI 性能测试最大的坑）：
   - 固定节流参数（CPU 4x、Slow 4G），用 Lighthouse 的 `throttlingMethod: 'simulate'` 保证可复现；
   - 每个页面跑 3-5 次取中位数，丢弃首次冷启动；
   - CI 容器规格固定，避免邻居任务干扰。
4. **门禁策略**：核心指标硬门禁（阻塞合并），次要指标软警告；紧急业务走豁免流程并登记技术债；基线随主干定期更新，防止"永远追不上的旧基线"。
5. **发布后验证**：CI 是实验室防线，上线后 24-48 小时看 RUM 同页面指标，劣化则回滚——实验室测不到真实用户的缓存命中和长尾。



**评分维度**：

- 方案完整：基线、CI 集成、环境控制、门禁、发布后验证（40%）
- 能处理 CI 性能测试的波动问题：多次取中位、模拟节流、环境固定（30%）
- 门禁分级与豁免机制合理（30%）


**常见错误**：
- 测试环境不稳定导致结果波动大
- 只测桌面端忽略移动端
- 阈值过松无法发现问题

**延伸追问**：

- CI 里 Lighthouse 结果波动大导致误报，有哪些工程手段可以收敛？
- 性能回归测试要不要覆盖移动端？怎么覆盖？


**相关题目**：

- [FB-27-SD-R-002 性能预算与 CI 门禁系统设计](#FB-27-SD-R-002)
- [FB-27-EN-A-007 使用 Lighthouse 进行性能诊断](#FB-27-EN-A-007)


**参考资源**：

- [Lighthouse CI 文档](https://github.com/GoogleChrome/lighthouse-ci)
- [web.dev - Performance budgets 101](https://web.dev/articles/performance-budgets-101)


**口头回答版**：

> 性能回归测试我按五部分设计：定基线，时间、体积、请求数、分数四类指标，以主干稳定值为准；CI 集成，MR 构建后用 Lighthouse CI 跑核心页面，size-limit 卡体积，和基线对比超标就失败；控制波动，这是最大的坑，要用模拟节流、每页跑三到五次取中位数、CI 容器规格固定，不然天天误报；门禁策略，核心指标硬阻塞、次要指标软警告，紧急情况走豁免记技术债；发布后验证，实验室测不到真实缓存和长尾，上线后还要看一两天 RUM 数据，劣化就回滚。整套的关键是让基线跟着主干走，别让团队追一个永远追不上的旧基线。
<a id="FB-27-PE-A-010"></a>
### FB-27-PE-A-010：如何减少首屏 JavaScript 体积

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：JS 体积、Tree Shaking、代码分割、Polyfill
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明降低首屏 JS 体积的具体做法。

**参考答案**：

首屏 JS 体积优化遵循"先分析、再治理"：

1. **分析定位**：用 webpack-bundle-analyzer / rollup-plugin-visualizer 看体积构成，找出大依赖（组件库、moment、lodash、重复打包的同一库的不同版本）。
2. **代码分割**：路由级懒加载，首屏只加载当前页 chunk；重型组件（图表、编辑器）二次分割。
3. **Tree Shaking 生效的前提**：
   - 依赖必须是 ESM（lodash 要换 lodash-es，CJS 模块无法静态分析）；
   - 包的 `sideEffects: false`（或精确声明有副作用的文件）配好，否则打包器不敢摇；
   - 自己的库也别用桶文件（barrel file）全量 re-export，会显著降低摇树效率。
4. **按需引入**：组件库用 babel-plugin-import 或选原生 ESM 的库；工具函数只 import 用到的方法。
5. **Polyfill 瘦身**：用 browserslist 声明目标浏览器 + core-js 的 `useBuiltIns: 'usage'` 按实际用到的 API 注入；更进一步用 differential serving——`type="module"` 发现代包（几乎无 polyfill），`nomodule` 发 legacy 包。
6. **传输压缩**：Terser 压缩混淆 + 服务端 Brotli（比 gzip 再小约 15%）；静态资源 hash + 长缓存，二次访问零下载。

目标参考：首屏 JS gzip 后 ≤ 200KB；用 size-limit 进 CI 防回退。



**评分维度**：

- 能体现"先分析后治理"的方法论（25%）
- 分割、摇树、按需引入三大手段完整且知道生效条件（45%）
- 能覆盖 polyfill 策略、Brotli、缓存的配合（30%）


**常见错误**：
- 整个应用打包成一个 JS
- 引入全量 lodash
- polyfill 全部打包

**延伸追问**：

- 为什么 CJS 模块无法被 tree shaking？`sideEffects: false` 配错会有什么后果？
- differential serving 的原理是什么？`<script type="module">` 和 `nomodule` 如何配合？


**相关题目**：

- [FB-27-CO-B-006 什么是代码分割](#FB-27-CO-B-006)
- [FB-27-PE-R-008 如何优化前端包体积](#FB-27-PE-R-008)


**参考资源**：

- [web.dev - Reduce JavaScript payloads with code splitting](https://web.dev/articles/reduce-javascript-payloads-with-code-splitting)
- [web.dev - Publish modern JavaScript](https://web.dev/articles/publish-modern-javascript)


**口头回答版**：

> 减首屏 JS 体积，第一步用 bundle analyzer 分析，看大头是哪个依赖。然后：路由级代码分割，首屏只加载当前页；tree shaking 要生效得满足三个条件——依赖是 ESM、sideEffects 配好、少用桶文件，lodash 记得换 lodash-es；组件库和工具库按需引入；polyfill 用 browserslist 加 core-js 的 usage 模式按需注入，或者做 differential serving，现代浏览器发不带 polyfill 的 module 包；最后 Terser 压缩加 Brotli，静态资源长缓存让二次访问零成本。目标一般定首屏 gzip 后 200KB 以内，用 size-limit 在 CI 里卡住。
<a id="FB-27-CO-A-016"></a>
### FB-27-CO-A-016：什么是 Time to Interactive

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：TTI、TBT、可交互、长任务、性能
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TTI、TBT 的含义及优化思路。

**参考答案**：

核心思路如下：

1. TTI：页面可稳定交互的时间
2. TBT：FCP 到 TTI 之间主线程被长任务阻塞的总时间
3. 优化：减少长任务、拆分 JS、延迟非关键脚本、Web Worker
4. TTI 与 INP 关联，长任务多则交互差
5. 使用 Performance 长任务 API 监控

需要避免的典型误区：

- 只看加载时间不看可交互时间
- TTI 低但交互卡顿
- 不监控主线程阻塞

**评分维度**：

- TTI、TBT 的定义准确，能说明 TBT 统计区间（FCP 到 TTI 之间超 50ms 任务的超出部分累计）（40%）
- 能说明 TBT 与 INP 的关系：Lab 代理指标 vs Field 指标（30%）
- 能给出拆长任务、延迟非关键脚本、Web Worker 等优化手段（30%）


**常见错误**：
- 只看加载时间不看可交互时间
- TTI 低但交互卡顿
- 不监控主线程阻塞

**延伸追问**：

- TTI 和 TBT 都不是 Core Web Vitals，为什么优化时仍要关注 TBT？
- 如何用 Long Tasks API 在线上监控主线程阻塞？


**相关题目**：

- [FB-27-CO-B-003 FCP、TTFB、LCP、TBT 的区别](#FB-27-CO-B-003)
- [FB-27-PE-P-013 什么是长任务及优化方法](#FB-27-PE-P-013)


**参考资源**：

- [web.dev - TBT](https://web.dev/articles/tbt)
- [web.dev - Optimize long tasks](https://web.dev/articles/optimize-long-tasks)


**口头回答版**：

> TTI 是页面达到稳定可交互的时间点，TBT 是从 FCP 到 TTI 之间，所有超过 50 毫秒的长任务超出部分的累计时间，它衡量的是"页面画出来了但还点不动"的那段阻塞。两个都不是 Core Web Vitals，但 TBT 很有价值：它是实验室指标，和线上 INP 高度相关，TBT 高的页面 INP 基本好不了，所以本地优化时可以用 TBT 快速验证。优化手段就围绕消灭长任务：首屏 JS 拆分减量、非关键脚本延迟、长任务切片让出主线程、重计算放 Web Worker。线上则可以用 PerformanceObserver 监听 longtask 做真实监控。
<a id="FB-27-PE-R-009"></a>
### FB-27-PE-R-009：前端性能优化的顶层方法论

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：27 性能优化
**标签**：性能优化、方法论、监控、预算、治理
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请总结一个系统化的前端性能优化方法论。

**参考答案**：

系统化的性能优化方法论是六步闭环，每一步都有明确产出：

1. **度量（Measure）**：建 RUM（web-vitals 采集 LCP/INP/CLS/自定义指标）+ Lab（Lighthouse CI）双轨数据，定北极星指标（如"核心页面 LCP p75"）和分层指标（页面级/资源级/交互级/业务级）。
2. **目标（Target）**：从现状基线出发设 SLO 和性能预算（基线 + 容差），目标对齐行业良好线（LCP ≤2.5s、INP ≤200ms、CLS ≤0.1），拆成季度里程碑，而不是一步到位的口号。
3. **分析（Analyze）**：按页面模板、设备、网络分组找最差的分位（p75/p95 长尾），用"指标异常 → 工具定位"映射：LCP 差看请求链、INP 差看长任务、CLS 差看布局偏移归因；按"预期收益 × 成本"排序优化项。
4. **优化（Optimize）**：分层治理——网络（CDN、缓存、协议）、资源（图片、JS 体积、字体）、渲染（阻塞、长任务、合成层）、架构（SSR/Islands、代码分割）；高收益手段沉淀为组件和脚手架默认行为。
5. **验证（Verify）**：优化前后同口径 Lab 对比，上线后 RUM 验证，必要时 AB 实验确认业务收益；CI 门禁防回退。
6. **文化（Sustain）**：性能 owner 制、预算季度 review、案例分享、最佳实践组件化，让优化从"项目"变"日常"。



**评分维度**：

- 六步闭环完整且每步有具体产出（40%）
- 体现数据驱动：分位数、收益成本排序、同口径验证（30%）
- 有可持续机制：门禁、预算、组织保障（30%）


**常见错误**：
- 凭感觉优化
- 只关注首屏忽略交互
- 优化后不复盘

**延伸追问**：

- 北极星指标怎么选？为什么不能选"Lighthouse 分数"？
- 如何计算一次性能优化的 ROI，决定做到什么深度为止？


**相关题目**：

- [FB-27-PE-R-003 在团队中如何推动性能优化落地](#FB-27-PE-R-003)
- [FB-27-PE-R-007 前端性能治理体系设计](#FB-27-PE-R-007)


**参考资源**：

- [web.dev - Performance budgets 101](https://web.dev/articles/performance-budgets-101)
- [web.dev - Fast load times](https://web.dev/articles/fast)


**口头回答版**：

> 我的性能方法论是六步闭环。第一步度量，RUM 和 Lab 双轨，定北极星指标和分层指标；第二步定目标，从现状基线出发设预算和 SLO，对齐 LCP 2.5 秒、INP 200 毫秒、CLS 0.1 的行业线，拆成季度里程碑；第三步分析，按页面、设备、网络分组找 p75、p95 的长尾问题，用指标到工具的映射定位，按收益成本排序；第四步优化，网络、资源、渲染、架构四层治理，高收益手段沉淀成组件默认行为；第五步验证，优化前后同口径对比，上线看 RUM，必要时 AB 确认业务收益，CI 门禁防回退；第六步文化，性能 owner、季度 review、案例分享，让性能变成日常而不是运动式冲刺。
<a id="FB-27-SC-A-010"></a>
### FB-27-SC-A-010：如何优化电商大促活动页性能

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：大促、活动页、性能、预加载、降级
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
电商大促 H5 活动页需要承载高并发和复杂交互，请给出性能优化方案。

**参考答案**：

大促 H5 的特点是：流量洪峰、弱网占比高、交互复杂（倒计时、秒杀、楼层动效）、接口压力大。方案围绕"静态化、减体积、保可用"：

1. **页面静态化**：活动页预渲染为静态 HTML，CDN 全站缓存 + 预热推送，大促期间源站零压力；个性化数据（库存、价格、用户态）由客户端异步拉取并局部更新。
2. **资源治理**：图片压缩 + WebP，多张小图合并为雪碧图或 icon font；JS 按楼层分割，首屏只加载主会场逻辑；倒计时、规则弹层等非首屏模块懒加载。
3. **预热与预加载**：活动开始前预热 CDN 边缘节点；倒计时阶段 preload 秒杀开始瞬间必需的接口和 chunk；预连接 API 域名。
4. **降级与容错（大促生命线）**：
   - 接口超时/失败返回本地或 CDN 缓存的上一次成功数据，绝不白屏；
   - 非核心楼层配置化开关，出问题一键隐藏；
   - 秒杀按钮做防连点和排队提示，保护后端也保护体验；
   - 图片 CDN 支持降质兜底。
5. **监控与预案**：RUM 实时采集 LCP/INP/错误率，大促作战室盯大盘；阈值告警 + 快速回滚通道；提前做全链路压测和混沌演练。



**评分维度**：

- 静态化与 CDN 缓存/预热策略完整（35%）
- 降级容错设计：缓存兜底、楼层开关、防白屏（35%）
- 监控告警与压测预案（30%）


**常见错误**：
- 活动页完全 CSR
- 所有楼层一次性加载
- 接口失败无兜底

**延伸追问**：

- 秒杀开始的瞬间流量峰值最高，前端层面有哪些削峰手段？
- 活动页的"静态化"和"实时价格库存"矛盾怎么解？


**相关题目**：

- [FB-27-CP-R-004 大型电商首页性能优化策略](#FB-27-CP-R-004)
- [FB-27-SD-R-007 百万级 DAU 内容平台性能体系](#FB-27-SD-R-007)


**参考资源**：

- [web.dev - Fast load times](https://web.dev/articles/fast)
- [web.dev - Content delivery networks](https://web.dev/articles/content-delivery-networks)


**口头回答版**：

> 大促 H5 的核心思路是把能静态的都静态、能缓存的都缓存、能降级的都留后路。页面预渲染成静态 HTML 推到 CDN 边缘并提前预热，个性化数据客户端异步拉；资源上图片压缩合并、JS 按楼层分割懒加载，秒杀瞬间要用的接口和 chunk 提前 preload；最关键是降级容错，接口挂了返回缓存的旧数据不白屏，非核心楼层有一键开关，秒杀按钮防连点；监控上 RUM 实时大盘加告警，提前全链路压测，留好回滚通道。大促不出事比快 100 毫秒重要，所有优化都要给稳定性让路。
<a id="FB-27-PE-P-021"></a>
### FB-27-PE-P-021：Web Worker 在性能优化中的应用

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：Web Worker、主线程、计算、性能、Transferable
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Web Worker 适合做什么，以及前端如何安全高效地使用。

**参考答案**：

Web Worker 让 JS 可以在主线程之外真正并行执行，它解决的是"计算密集型任务阻塞主线程"的问题。

**适合放进 Worker 的任务**：

- 大数据处理：百万级数据的排序、过滤、聚合；
- 编解码与序列化：图片处理、加解密、大型 JSON 的 parse/stringify；
- 持续计算：实时数据聚合、音视频帧处理、物理模拟。

**不适合的**：

- 需要操作 DOM 或访问 window 的任务（Worker 里没有 DOM API）；
- 小任务：Worker 通信要序列化 + 拷贝，几毫秒的任务通信成本就超过收益；
- 高频双向通信的场景：每次 postMessage 都有开销，要攒批。

**高效使用的关键点**：

1. **Transferable Objects**：传 ArrayBuffer 时用转移而非拷贝，零成本移交所有权：

```javascript
const buffer = new ArrayBuffer(1024 * 1024 * 100);
worker.postMessage({ buffer }, [buffer]); // 转移，主线程侧 buffer 随即 detach
```

2. **Comlink 封装**：把 postMessage 包装成 RPC 调用，像调普通异步函数一样调 Worker，降低使用门槛。
3. **生命周期**：Worker 要复用（池化）而不是每任务新建——启动 Worker 有数毫秒成本；页面卸载时 `terminate()`。
4. **错误与降级**：Worker 内错误要 `onerror` 捕获并降级到主线程执行，低端设备 Worker 数量也要控制（参考 `navigator.hardwareConcurrency`）。



**评分维度**：

- 能准确划出适用边界：计算密集适合、DOM/小任务不适合（40%）
- 能给出 Transferable、Comlink、攒批通信等优化手段（30%）
- 能覆盖池化、错误降级、设备核数等工程细节（30%）


**常见错误**：
- 所有任务都放 Worker
- 主 Worker 频繁通信
- Worker 中操作 DOM

**延伸追问**：

- Transferable 和 structured clone 的性能差异有多大？传 SharedArrayBuffer 有什么不同？
- Worker 里能发网络请求、用 IndexedDB 吗？哪些 API 在 Worker 里不可用？


**相关题目**：

- [FB-27-PE-P-002 JavaScript 执行性能优化](#FB-27-PE-P-002)
- [FB-27-CA-A-004 长任务与主线程阻塞分析](#FB-27-CA-A-004)


**参考资源**：

- [web.dev - Use web workers](https://web.dev/articles/use-workers)
- [MDN - Transferable objects](https://developer.mozilla.org/en-US/docs/Web/API/Web_Workers_API/Transferable_objects)


**口头回答版**：

> Web Worker 的价值是把计算从主线程挪走，INP 和掉帧问题就不药而愈。适合放的是大数据处理、编解码、持续计算这类纯计算任务；不适合的是要碰 DOM 的任务和小任务，因为通信要序列化拷贝，小任务通信比计算还贵。高效使用四个要点：大数据用 Transferable 转移而不是拷贝，零成本；用 Comlink 把 postMessage 封装成 RPC，代码可读性好很多；Worker 要池化复用，别每个任务新建，启动有成本；错误要捕获并降级到主线程执行，Worker 数量参考设备核数。最后记住 Worker 里没有 DOM，结果要回传主线程渲染。
<a id="FB-27-CO-B-011"></a>
### FB-27-CO-B-011：懒加载与预加载的区别

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化
**标签**：懒加载、预加载、性能、资源优先级
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较懒加载和预加载的使用场景。

**参考答案**：

两者方向相反：**懒加载推迟非关键资源**到真正需要时再加载，**预加载提前获取将来需要的资源**。

懒加载手段与场景：

- 图片/iframe：原生 `loading="lazy"` 或 IntersectionObserver 监听进入视口再加载，用于长列表、非首屏图片；
- 代码：动态 `import()` + React.lazy 按路由/交互拆分 bundle，首屏只下载必需代码。

预加载手段与场景：

- `<link rel="preload">`：强制提高**当前页面关键资源**（LCP 图、关键字体、首屏接口数据）的加载优先级；
- `<link rel="prefetch">`：利用浏览器空闲时间低优先级预取**下一次导航**可能用的资源（如下一页路由 chunk）；
- 数据预取：hover 菜单时预取详情接口、分页组件空闲时拉下一页。

选择依据是"资源在关键路径上的位置"：首屏必需→preload 或直接内联；将来可能需要→prefetch/懒加载+触发式预取。

典型反模式：对 LCP 首屏大图用懒加载（直接拖慢最重要指标）；preload 一堆"可能用到"的资源挤占首屏带宽（preload 是高优先级，滥用比不优化更糟）；预测不准的激进预取浪费用户流量（移动端可用 Save-Data/网络类型判断降级）。成熟方案是两者结合：首屏懒加载非关键资源腾带宽，空闲时 prefetch 下一步资源提速度。


**评分维度**：

- 概念区分准确：懒加载延迟非关键资源、预加载提前取后续资源（40%）
- 场景匹配正确：非首屏图片/组件懒加载、下一步流程资源预加载（40%）
- 风险意识：首屏图不懒加载、预加载不过量（20%）


**常见错误**：
- 对首屏关键资源懒加载
- 预加载过多导致带宽竞争
- 忽略资源优先级

**延伸追问**：

- 图片懒加载为什么可能对 LCP 产生负面影响？哪些图片绝对不该懒加载？
- 空闲时预取资源除了 `<link rel="prefetch">`，还可以用什么 API（如 Speculation Rules）？


**相关题目**：

- [FB-27-CO-B-005 懒加载的实现方式](#FB-27-CO-B-005)
- [FB-27-SC-A-006 preload、prefetch、preconnect 的区别](#FB-27-SC-A-006)


**参考资源**：

- [web.dev - Lazy loading images](https://web.dev/articles/lazy-loading-images)
- [web.dev - Prefetch resources](https://web.dev/articles/link-prefetch)


**口头回答版**：

> 懒加载和预加载方向正好相反：懒加载是把非关键资源往后推，等快要用到再加载，减少首屏负担，典型场景是非首屏图片、折叠面板里的重组件、长列表；预加载是把后面要用的资源提前拿下来，提升下一步的速度，典型场景是用户大概率要点的下一页、结算流程的下一步。两者可以组合用：首屏懒加载非关键内容，浏览器空闲时再 prefetch 后续页面。两个坑：首屏的 LCP 大图千万别懒加载，会拖慢最重要的指标；预加载要克制，prefetch 太多会占带宽占缓存，用户没去的页面也白下载了。
<a id="FB-27-PE-A-011"></a>
### FB-27-PE-A-011：如何优化 Webpack/Vite 构建速度

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：构建速度、Webpack、Vite、缓存、并行
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明提升前端构建速度的方法。

**参考答案**：

构建速度优化先分清两个场景：**dev 启动/HMR 慢**和**生产构建慢**，手段不同。

**Dev 场景**：

- 升级到基于原生 ESM 的工具（Vite）：dev 不打包，按需编译，启动基本与项目规模无关；HMR 只更新变更模块。
- 老 Webpack 项目：开启 filesystem cache，懒编译（experiments.lazyCompilation），减少 dev 入口。

**生产构建场景**：

1. **缓存**：Webpack `cache: { type: 'filesystem' }`；CI 上保存 node_modules/.cache；Monorepo 用 Turborepo/Nx 的远程缓存，未变更的包直接复用上次产物。
2. **换更快的编译器**：babel-loader 换 swc-loader 或 esbuild-loader（Rust/Go 实现，快 10-20 倍）；压缩用 esbuild minify 或 swc minify 替代 Terser。
3. **缩小处理范围**：loader 精确配置 include/exclude（node_modules 绝大多数不需要过 loader）；关闭开发期不需要的 plugin；source-map 生产环境用 cheap 变体或独立上传。
4. **并行**：thread-loader（注意 Worker 启动成本，只给最重的 loader 用）；Rspack/Turbopack 这类原生并行工具是更彻底的方案。
5. **按需构建**：Monorepo 只构建 affected 的包（Nx affected / Turborepo 依赖图剪枝）。

**度量先行**：用 speed-measure-webpack-plugin 或构建 profile 定位耗时在 loader、plugin 还是压缩阶段，再针对性优化。



**评分维度**：

- 能区分 dev 与生产构建的不同优化路径（30%）
- 缓存、编译器替换、范围裁剪三大手段完整（45%）
- 有 Monorepo 远程缓存/按需构建的体系化意识（25%）


**常见错误**：
- 没有任何缓存
- 所有文件都过 babel
- 构建工具版本过老

**延伸追问**：

- Vite 的 dev 为什么快？它的生产构建（Rollup）还快吗？
- thread-loader 为什么不建议给所有 loader 用？


**相关题目**：

- [FB-27-PE-R-008 如何优化前端包体积](#FB-27-PE-R-008)
- [FB-27-SD-R-002 性能预算与 CI 门禁系统设计](#FB-27-SD-R-002)


**参考资源**：

- [webpack - Build Performance](https://webpack.js.org/guides/build-performance/)
- [Vite - Why Vite](https://vite.dev/guide/why.html)


**口头回答版**：

> 构建速度先分 dev 和生产两条线。Dev 慢就换 Vite，原生 ESM 不打包、按需编译，启动和项目规模基本无关；老 Webpack 就开文件缓存和懒编译。生产构建五招：开持久化缓存，CI 里保住缓存目录，Monorepo 上 Turborepo 远程缓存；babel 换 swc 或 esbuild，快一个数量级，压缩也换掉 Terser；loader 的 include/exclude 收紧，node_modules 别过 loader；并行用 thread-loader，但只给最重的环节，或者直接上 Rspack 这种原生并行工具；Monorepo 按需构建，只编译受影响的包。动手前先用 speed-measure-webpack-plugin 定位耗时在哪一段，别盲目优化。
<a id="FB-27-SC-P-003"></a>
### FB-27-SC-P-003：如何优化可交互大屏的渲染性能

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：27 性能优化
**标签**：大屏、可视化、渲染、Canvas、WebGL、性能
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
数据可视化大屏需要展示大量图表和实时数据，请给出性能优化方案。

**参考答案**：

可视化大屏的性能矛盾是"图表数量 × 数据量 × 刷新频率"三者叠加，方案分渲染、数据、实时流三层：

1. **渲染层**：
   - 图表用 Canvas/WebGL 渲染（ECharts 默认 Canvas，大数据系列开 `large: true` + `sampling` 抽样；更重的场景用 deck.gl），避免 SVG/DOM——SVG 每个数据点一个节点，上万点必然卡；
   - 动画统一走 requestAnimationFrame，图表库自带的动画在数据量大时直接关掉或减帧；
   - 不变区域用离屏 Canvas 缓存位图，重绘时直接 drawImage。
2. **数据层**：
   - **抽稀**：曲线图按屏幕像素做降采样（ECharts sampling、LTTB 算法），一万点抽成几百点视觉无损；
   - 表格/列表虚拟化；地图点位聚合；
   - 原始数据预处理放 Web Worker，大数组用 Transferable 传递。
3. **实时流层**：
   - WebSocket 推送做聚合节流：服务端或前端攒批（如 200ms 一批）再更新，别每条消息触发一次渲染；
   - 多图表共享一份数据时统一调度刷新，避免各自 setInterval 错帧；
   - 断线重连 + 全量/增量数据协议，长时间运行注意数据集增长导致的内存膨胀（滑动窗口只保留最近 N 点）。



**评分维度**：

- 渲染技术选型正确：Canvas/WebGL、离屏缓存、动画节流（35%）
- 数据侧优化：抽稀、虚拟化、Worker 预处理（35%）
- 实时数据治理：攒批节流、统一调度、内存控制（30%）


**常见错误**：
- 大量图表用 SVG/DOM
- 每帧都全量重绘
- 实时数据无节流

**延伸追问**：

- ECharts 的 `large` 模式和 `sampling` 分别做了什么？开启后有什么功能损失？
- WebSocket 高频推送下，如何设计"攒批更新"的缓冲策略，既不丢数据又不掉帧？


**相关题目**：

- [FB-27-PE-P-020 如何优化大量 marker 的地图性能](#FB-27-PE-P-020)
- [FB-27-SC-P-001 如何优化大量 DOM 操作的动画](#FB-27-SC-P-001)


**参考资源**：

- [ECharts - 大数据量优化](https://echarts.apache.org/handbook/en/best-practices/aria/)(参见官方 FAQ 中 large/sampling 说明)
- [deck.gl](https://deck.gl/)


**口头回答版**：

> 大屏的性能问题来自图表多、数据大、刷新快三件事叠加。渲染层：图表一律 Canvas 或 WebGL，ECharts 大数据系列开 large 加 sampling，上万点别用 SVG；动画走 rAF，数据量大时直接关动画；静态区域离屏 Canvas 缓存位图。数据层：曲线按屏幕像素抽稀，LTTB 或 ECharts sampling，一万点抽几百点视觉无损；表格虚拟化；预处理放 Web Worker。实时层：WebSocket 攒批更新，200 毫秒一批，别来一条渲一次；多图表统一调度刷新；数据集做滑动窗口防内存膨胀。核心思路一句话：让每帧只画必要的东西，让每次推送只触发一次渲染。
<a id="FB-27-PE-A-012"></a>
### FB-27-PE-A-012：关键 CSS 提取与内联策略

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：Critical CSS、内联、渲染阻塞、性能
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明关键 CSS 的作用和实现方式。

**参考答案**：

**为什么需要关键 CSS**：CSSOM 构建完成前浏览器不渲染任何内容，外链 CSS 是渲染阻塞资源。关键 CSS（Critical CSS）是把**首屏视口内渲染所需的样式**提取出来直接内联到 `<head>`，让首屏不用等 CSS 文件下载；其余 CSS 异步加载，消除阻塞。

**实现方式**：

1. **自动提取**：用 Critical、Penthouse、critical-css 等工具，以目标视口尺寸跑无头浏览器，收集首屏实际命中的选择器，构建期产出 critical.css。
2. **内联 + 异步加载剩余**：

```html
<head>
  <style>/* 提取出的首屏关键样式 */</style>
  <link rel="preload" href="/full.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="/full.css"></noscript>
</head>
```

3. **体积红线**：内联 CSS 控制在 ~14KB 以内（TCP 首个往返大约能传输 14KB，超了就要第二个 RTT）；这也是"只内联关键样式"的量化原因。
4. **按页面模板维护**：多页面/多模板站点要按模板分别提取，不能全站共用一份；样式变更后重新生成，纳入构建流水线而非手工维护。
5. **注意与缓存的折中**：内联部分随 HTML 走，无法被浏览器单独缓存，且会让 HTML 变大，所以只放真正影响首屏的样式；全量 CSS 文件仍然外链并长缓存。

验证：Lighthouse 的 "Reduce render-blocking resources" 审计应不再报 CSS 阻塞；DevTools Coverage 可对比内联样式的命中率。



**评分维度**：

- 能讲清 CSS 阻塞渲染的原理和关键 CSS 的定位（30%）
- 提取工具、内联 + 异步加载的实现完整（40%）
- 能把握 14KB 红线、按模板维护、与缓存折中的边界（30%）


**常见错误**：
- 内联整个 CSS 文件
- 关键 CSS 提取不准确缺样式
- 忽略内联体积对 HTML 缓存的影响

**延伸追问**：

- 为什么内联 CSS 通常建议控制在 14KB 左右？这个数字从哪来？
- 用户访问的第二个页面没有首屏关键 CSS 内联（HTML 是缓存的模板），样式会闪吗？如何处理？


**相关题目**：

- [FB-27-PE-P-010 什么是关键渲染路径及优化](#FB-27-PE-P-010)
- [FB-27-PE-A-005 首屏加载性能优化清单](#FB-27-PE-A-005)


**参考资源**：

- [web.dev - Extract critical CSS](https://web.dev/articles/extract-critical-css)
- [addyosmani/critical](https://github.com/addyosmani/critical)


**口头回答版**：

> 关键 CSS 的原理是：CSSOM 没构建完浏览器不渲染，外链 CSS 会阻塞首屏，所以把首屏视口需要的样式提取出来直接内联到 head，首屏就不用等 CSS 下载，剩余 CSS 用 preload 加 onload 切换的方式异步加载。提取用 Critical 或 Penthouse，跑无头浏览器按视口收集首屏命中的选择器，构建期自动生成。三个边界要记住：内联体积控制在 14KB 以内，这是 TCP 首个往返的传输量级，超了反而慢；多模板站点要按模板分别提取；内联样式随 HTML 走不能单独缓存，所以只放首屏必需的，全量 CSS 还是外链长缓存。
<a id="FB-27-PE-A-013"></a>
### FB-27-PE-A-013：如何优化前端资源加载优先级

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：优先级、preload、预加载、关键资源、性能
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何通过控制资源优先级提升关键路径性能。

**参考答案**：

浏览器本身有优先级调度（CSS/字体 > 脚本 > 图片 > 预取），但默认优先级常与实际重要性不符（比如 LCP 图在 CSS 完成后才被发现，默认只拿到 Low/Medium）。优化就是用资源提示**把关键资源提前、把非关键资源押后**：

1. **提升关键资源**：
   - `<link rel="preload" as="image|font|style|script">`：把晚发现的资源提前到高优先级队列；
   - `<img fetchpriority="high">`：直接提升 LCP 图的优先级，比 preload 更轻量，适合首屏 hero 图；
   - 关键字体 preload（带 crossorigin）。
2. **压低非关键资源**：
   - `<img fetchpriority="low">` 压低首屏内但不重要的图；
   - 脚本 `defer`/`type="module"` 不阻塞解析，独立统计脚本 `async`；
   - 非首屏图 `loading="lazy"`，下一页资源 `prefetch`（最低优先级）。
3. **减少连接成本**：`preconnect` 当前页必连的 CDN/API 域名，`dns-prefetch` 作为降级。
4. **验证**：DevTools Network 面板的 Priority 列看实际优先级（Initial 和 Current 可能不同，浏览器会动态调整），瀑布图确认关键资源是否排在前、是否并行而非串行。

原则：优先级是稀缺资源，preload/fetchpriority="high" 只给真正影响 LCP/FCP 的少数资源，全都提升等于都没提升——带宽竞争会拖慢真正的关键路径。



**评分维度**：

- 理解浏览器默认优先级机制及其局限（30%）
- 提升（preload/fetchpriority）与压低（defer/lazy/prefetch）手段选型正确（40%）
- 有验证方法和"全提升等于没提升"的带宽竞争意识（30%）


**常见错误**：
- 所有资源都 preload
- preload 未使用的资源
- 忽略 fetchpriority

**延伸追问**：

- `fetchpriority` 与 preload 在机制上有什么不同？什么场景只能选其一？
- 浏览器对 viewport 内外的图片会动态调整优先级，这对懒加载策略有什么影响？


**相关题目**：

- [FB-27-SC-A-006 preload、prefetch、preconnect 的区别与使用](#FB-27-SC-A-006)
- [FB-27-CP-A-002 preload 和 prefetch 的区别](#FB-27-CP-A-002)


**参考资源**：

- [web.dev - Fetch Priority API](https://web.dev/articles/fetch-priority)
- [web.dev - Preload critical assets](https://web.dev/articles/preload-critical-assets)


**口头回答版**：

> 浏览器默认有自己的优先级，但经常和实际重要性对不上，比如 LCP 图藏在 CSS 里被发现得晚。优化就是两手动：一手提升关键的，LCP 图用 fetchpriority="high"，CSS 里引用的字体、大图用 preload；一手压低非关键的，脚本 defer，统计脚本 async，非首屏图 lazy，下一页 prefetch，不重要的首屏图甚至可以 fetchpriority="low"。再加上 preconnect 给 CDN 和 API 域名提前建连。验证看 DevTools Network 的 Priority 列和瀑布图，确认关键资源在前面且并行。最重要的原则是优先级是稀缺的，全都 preload 等于全都没提，反而抢带宽拖慢真正的关键资源。


---



















