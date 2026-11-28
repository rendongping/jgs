# Browser 面试题

> 本题库共收录 **93** 道面试题（基础 26 / 进阶 34 / 深入 22 / 架构 11）。
> 本文件收录 Browser（浏览器原理）相关面试题，目标题量 50 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、性能优化题、安全题、系统设计题。
> 难度覆盖：基础、进阶、深入、架构。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（19 道）{#basic}

<a id="FB-03-CO-B-001"></a>
### FB-03-CO-B-001：从输入 URL 到页面首次渲染，浏览器经历了哪些主要阶段？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：URL、DNS、TCP、HTTP、渲染流水线
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说出从用户在地址栏输入 URL 到页面首次显示出内容，浏览器大致会经历哪些阶段。

**参考答案**：

主要阶段如下：

1. **URL 解析与导航**：浏览器解析协议、域名、路径，检查 HSTS、缓存等。
2. **DNS 解析**：将域名解析为 IP 地址，可能有 DNS 缓存、递归查询。
3. **建立连接**：TCP 三次握手，HTTPS 还需 TLS/SSL 握手。
4. **发送 HTTP 请求**：构建请求行、请求头，发送给服务器。
5. **服务器响应**：接收响应头和响应体，根据状态码处理。
6. **下载关键资源**：HTML 解析器开始接收并解析 HTML。
7. **构建 DOM 树**：将 HTML 标记转换为 DOM 节点。
8. **构建 CSSOM 树**：解析 CSS 文件和样式标签，生成 CSSOM。
9. **合成渲染树（Render Tree）**：结合 DOM 与 CSSOM，计算可见节点及样式。
10. **布局（Layout/Reflow）**：计算各元素的几何位置与大小。
11. **绘制（Paint）**：生成绘制记录，填充像素。
12. **合成（Composite）**：将图层合并为最终帧并显示到屏幕。

**评分维度**：
- 阶段完整性（40%）：是否覆盖网络、解析、渲染三大阶段
- 阶段作用解释（40%）：能否简明说明每个阶段的核心任务
- 提到关键渲染路径（20%）：是否意识到首屏性能由关键资源决定

**常见错误**：
- 漏掉 DNS 解析或 TLS 握手
- 将“绘制”与“合成”混为一谈
- 只讲渲染而忽略网络层

**延伸追问**：
- CSS 和 JavaScript 分别在哪些阶段会阻塞渲染？
- 哪些资源属于关键渲染路径资源？

**参考资源**：
- [MDN - 渲染网页：浏览器的工作原理](https://developer.mozilla.org/zh-CN/docs/Web/Performance/How_browsers_work)

**口头回答版**：
> URL 解析与导航：浏览器解析协议、域名、路径，检查 HSTS、缓存等。 DNS 解析：将域名解析为 IP 地址，可能有 DNS 缓存、递归查询。 建立连接：TCP 三次握手，HTTPS 还需 TLS/SSL 握手。 发送 HTTP 请求：构建请求行、请求头，发送给服务器。

---

<a id="FB-03-CO-B-002"></a>
### FB-03-CO-B-002：DOM 树和 CSSOM 树分别是什么？浏览器如何构建它们？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：DOM、CSSOM、解析、渲染树
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 DOM 树和 CSSOM 树的含义，并说明浏览器如何从无到有构建它们。

**参考答案**：

- **DOM 树（Document Object Model）**：将 HTML 文档解析成树形节点结构，每个标签、文本、注释都对应一个节点。浏览器通过 HTML 解析器的词法分析、语法分析，将字节流转换为 Token，再构建节点并挂载到树中。
- **CSSOM 树（CSS Object Model）**：将 CSS 规则解析成树形结构，包含选择器、属性、值及继承关系。CSSOM 与 DOM 是独立的，因为样式可以来自外部 CSS、`<style>` 标签或内联样式。

构建过程：

1. 下载 HTML 后，解析器边接收边解析，遇到普通标签就创建 DOM 节点。
2. 遇到 `<link rel="stylesheet">` 会请求 CSS，CSS 下载完成后解析为 CSSOM。
3. 遇到 `<script>` 默认会阻塞 HTML 解析，等待脚本下载并执行完成后再继续。
4. DOM 与 CSSOM 合并后形成渲染树，用于后续布局与绘制。

```html
<!-- DOM + CSSOM 示例 -->
<div class="box">Hello</div>
<style>.box { color: red; }</style>
```

**评分维度**：
- DOM/CSSOM 定义准确性（40%）
- 构建流程描述（40%）
- 阻塞关系说明（20%）

**常见错误**：
- 将 DOM 与渲染树混为一谈
- 认为 CSSOM 包含在 DOM 内部
- 不知道 CSS 也会阻塞渲染

**延伸追问**：
- `<script>` 为什么要放在 `</body>` 前，或者使用 `defer`/`async`？
- 浏览器遇到错误 HTML 时会如何处理？

**参考资源**：
- [MDN - DOM](https://developer.mozilla.org/zh-CN/docs/Web/API/Document_Object_Model)

**口头回答版**：
> - DOM 树（Document Object Model）：将 HTML 文档解析成树形节点结构，每个标签、文本、注释都对应一个节点。 浏览器通过 HTML 解析器的词法分析、语法分析，将字节流转换为 Token，再构建节点并挂载到树中。 - CSSOM 树（CSS Object Model）：将 CSS 规则解析成树形结构，包含选择器、属性、值及继承关系。 CSSOM 与 DOM 是独立的，因为样式可以来自外部 CSS、`<style>` 标签或内联样式。

---

<a id="FB-03-CO-B-003"></a>
### FB-03-CO-B-003：什么是重排（Reflow）、重绘（Repaint）和合成（Composite）？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：重排、重绘、合成、渲染流水线
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释浏览器渲染过程中的重排、重绘和合成三个阶段，并说明它们之间的关系。

**参考答案**：

- **重排（Reflow/Layout）**：当元素的几何信息（尺寸、位置）发生变化时，浏览器需要重新计算布局。重排成本最高，可能触发整棵渲染树的重新计算。
- **重绘（Repaint）**：当元素的视觉属性（颜色、背景、边框样式）改变但不影响几何布局时，浏览器会重新绘制可见像素。重绘通常比重排轻量，但仍需 CPU 参与。
- **合成（Composite）**：浏览器将已经绘制好的图层（Layer）按顺序叠加生成最终帧，交给 GPU 显示。合成可在不经过布局和绘制的情况下完成动画，性能最好。

关系：

- 重排一定会导致重绘（因为几何变了，像素需要重画）。
- 重绘不一定会触发重排。
- 仅触发合成的改动（如 `transform`、`opacity`）能跳过布局与绘制阶段。

**评分维度**：
- 三者定义与区别（60%）
- 触发示例（20%）
- 性能差异（20%）

**常见错误**：
- 认为重绘一定会导致重排
- 忽略合成的存在
- 把“合成”等同于“绘制”

**延伸追问**：
- 修改 `width` 和修改 `color` 分别会触发什么？
- `display: none` 与 `visibility: hidden` 在重排重绘上有何不同？

**参考资源**：
- [Google Web Fundamentals - Render-tree Construction, Layout, and Paint](https://developers.google.com/web/fundamentals/performance/critical-rendering-path/render-tree-construction)

**口头回答版**：
> - 重排（Reflow/Layout）：当元素的几何信息（尺寸、位置）发生变化时，浏览器需要重新计算布局。 重排成本最高，可能触发整棵渲染树的重新计算。 - 重绘（Repaint）：当元素的视觉属性（颜色、背景、边框样式）改变但不影响几何布局时，浏览器会重新绘制可见像素。 重绘通常比重排轻量，但仍需 CPU 参与。

---

<a id="FB-03-CO-B-004"></a>
### FB-03-CO-B-004：CSS 哪些属性的修改会触发重排、重绘或仅触发合成？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：CSS 属性、重排、重绘、合成、性能
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请举例说明哪些 CSS 属性会触发重排、重绘或合成，并解释原因。

**参考答案**：

| 触发阶段 | 典型属性 | 原因 |
|----------|----------|------|
| 重排 | `width`、`height`、`margin`、`padding`、`top`、`left`、`font-size`、`border-width` | 改变元素几何尺寸或位置，需要重新布局 |
| 重绘 | `color`、`background-color`、`border-color`、`box-shadow`、`outline` | 只改变视觉外观，不影响布局 |
| 合成 | `transform`、`opacity`、`filter`（在已提升为合成层时） | 浏览器可直接在 GPU 中对图层做矩阵变换或透明度调整 |

注意：

- `transform` 和 `opacity` 触发合成的前提是元素已经被提升为独立图层，或浏览器决定为其创建图层。
- 可通过 `will-change: transform` 提前提示浏览器创建合成层，但滥用会消耗显存。

**评分维度**：
- 能正确分类常见属性（60%）
- 解释触发原因（30%）
- 提到 `will-change` 的合理使用（10%）

**常见错误**：
- 认为 `transform` 会触发重排
- 认为 `opacity` 会触发重绘
- 滥用 `will-change` 导致层爆炸

**延伸追问**：
- 为什么 `left`/`top` 动画通常比 `transform` 动画更耗性能？
- 如何判断一个属性实际触发了哪些阶段？

**参考资源**：
- [CSS Triggers](https://csstriggers.com/)

**口头回答版**：
> | 触发阶段 | 典型属性 | 原因 | |----------|----------|------| | 重排 | width、height、margin、padding、top、left、font-size、border-width | 改变元素几何尺寸或位置，需要重新布局 | | 重绘 | color、background-color、border-color、box-shadow、outline | 只改变视觉外观，不影响布局 |

---

<a id="FB-03-CO-B-005"></a>
### FB-03-CO-B-005：事件传播的三个阶段是什么？它们的执行顺序如何？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：事件传播、捕获、冒泡、目标阶段
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 DOM 事件传播的三个阶段及其执行顺序。

**参考答案**：

DOM 事件传播分为三个阶段：

1. **捕获阶段（Capture Phase）**：事件从 `window` 向下传递到目标元素的父元素，直到目标元素的父级。
2. **目标阶段（Target Phase）**：事件到达实际触发事件的元素。
3. **冒泡阶段（Bubble Phase）**：事件从目标元素向上冒泡，依次经过父元素，直到 `window`。

执行顺序：**捕获 → 目标 → 冒泡**。

默认情况下，`addEventListener` 在冒泡阶段监听事件；传入第三个参数 `true` 或使用 `{ capture: true }` 可在捕获阶段监听。

```js
element.addEventListener('click', handler, true); // 捕获阶段
```

**评分维度**：
- 说出三阶段名称（50%）
- 正确描述顺序（30%）
- 知道如何控制监听阶段（20%）

**常见错误**：
- 认为捕获和冒泡只能二选一
- 将目标阶段误归为冒泡阶段
- 忘记 `addEventListener` 默认是冒泡

**延伸追问**：
- `stopPropagation()` 和 `stopImmediatePropagation()` 有什么区别？
- `event.target` 和 `event.currentTarget` 分别指向什么？

**参考资源**：
- [MDN - Event dispatch and DOM event flow](https://developer.mozilla.org/zh-CN/docs/Web/API/Event/eventPhase)

**口头回答版**：
> DOM 事件传播分为三个阶段： 捕获阶段（Capture Phase）：事件从 window 向下传递到目标元素的父元素，直到目标元素的父级。 目标阶段（Target Phase）：事件到达实际触发事件的元素。 冒泡阶段（Bubble Phase）：事件从目标元素向上冒泡，依次经过父元素，直到 window。

---

<a id="FB-03-CO-B-006"></a>
### FB-03-CO-B-006：什么是事件委托？它适合哪些场景？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：事件委托、事件冒泡、性能优化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释事件委托的原理、优点，并说明它适合与不适合的场景。

**参考答案**：

事件委托（Event Delegation）利用事件冒泡机制，将子元素的事件监听器绑定到共同的祖先元素上，通过 `event.target` 判断实际触发事件的子元素。

优点：

1. **减少内存占用**：不需要为大量子元素分别绑定监听器。
2. **支持动态元素**：后来新增的子元素也能响应事件，无需重新绑定。
3. **代码更简洁**：统一处理逻辑，便于维护。

适合场景：

- 长列表、表格中的行/单元格点击
- 动态生成的菜单或标签页

不适合场景：

- 不冒泡的事件，如 `focus`、`blur`、`mouseenter`、`mouseleave`（除非使用捕获阶段）
- 需要精确控制事件目标且目标层级极深的场景

```js
document.getElementById('list').addEventListener('click', function(e) {
  if (e.target.tagName === 'LI') {
    console.log('Clicked:', e.target.textContent);
  }
});
```

**评分维度**：
- 原理说明（40%）
- 优点列举（30%）
- 适用与不适用场景（30%）

**常见错误**：
- 与事件捕获混淆
- 不知道 `event.target` 和 `event.currentTarget` 的区别
- 对所有事件都使用委托

**延伸追问**：
- 如果列表项内部有子元素，`event.target` 可能不是 `LI`，如何解决？
- 事件委托如何获取列表项的索引？

**参考资源**：
- [MDN - Event Delegation](https://developer.mozilla.org/zh-CN/docs/Learn/JavaScript/Building_blocks/Events#event_delegation)

**口头回答版**：
> 事件委托（Event Delegation）利用事件冒泡机制，将子元素的事件监听器绑定到共同的祖先元素上，通过 event.target 判断实际触发事件的子元素。 减少内存占用：不需要为大量子元素分别绑定监听器。 支持动态元素：后来新增的子元素也能响应事件，无需重新绑定。 代码更简洁：统一处理逻辑，便于维护。

---

<a id="FB-03-CO-B-007"></a>
### FB-03-CO-B-007：浏览器事件循环中的宏任务和微任务有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：事件循环、宏任务、微任务、Promise
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释浏览器事件循环中宏任务与微任务的区别，并各举几个例子。

**参考答案**：

**宏任务（Macrotask）**：由浏览器在事件循环的每个循环中取出并执行一个的任务。常见来源：

- `setTimeout` / `setInterval`
- I/O 操作、UI 渲染事件
- `postMessage`、`MessageChannel`
- 用户交互事件（点击、键盘等）

**微任务（Microtask）**：在当前宏任务执行结束后、浏览器渲染之前立即清空执行的任务。常见来源：

- `Promise.then` / `catch` / `finally`
- `queueMicrotask`
- `MutationObserver`

执行顺序：

1. 执行一个宏任务。
2. 执行所有微任务，直到微任务队列为空。
3. 必要时进行渲染（样式计算、布局、绘制、合成）。
4. 进入下一轮循环。

因此微任务总是比后续宏任务先执行。

**评分维度**：
- 宏任务/微任务概念区分（50%）
- 能举例说明（30%）
- 理解执行顺序（20%）

**常见错误**：
- 认为 `setTimeout` 是微任务
- 认为微任务在渲染之后执行
- 忽略 `queueMicrotask` 的存在

**延伸追问**：
- `setTimeout(..., 0)` 和 `Promise.resolve().then(...)` 哪个先执行？
- `MutationObserver` 是什么场景下的微任务？

**参考资源**：
- [MDN - Event Loop](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/EventLoop)

**口头回答版**：
> 宏任务（Macrotask）：由浏览器在事件循环的每个循环中取出并执行一个的任务。 - setTimeout / setInterval - I/O 操作、UI 渲染事件 - postMessage、MessageChannel

---

<a id="FB-03-CO-B-008"></a>
### FB-03-CO-B-008：Cookie、localStorage、sessionStorage 有何区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：Cookie、localStorage、sessionStorage、浏览器存储
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 Cookie、localStorage 和 sessionStorage 的区别，包括容量、生命周期、作用域和使用场景。

**参考答案**：

| 特性 | Cookie | localStorage | sessionStorage |
|------|--------|--------------|----------------|
| 容量 | 约 4KB | 约 5-10MB | 约 5-10MB |
| 生命周期 | 可设置过期时间，默认会话级 | 持久化，除非手动清除 | 当前标签页会话级，关闭即清除 |
| 作用域 | 按域名+路径，可跨子域配置 | 同源策略限制 | 同源策略限制，且仅当前标签页 |
| 与服务端通信 | 每次请求自动携带 | 不自动发送 | 不自动发送 |
| 访问方式 | `document.cookie` | `localStorage` API | `sessionStorage` API |

安全相关：

- Cookie 可设置 `HttpOnly`（禁止 JS 读取）、`Secure`（仅 HTTPS）、`SameSite`（控制跨站携带）。
- localStorage/sessionStorage 中的数据可被同源的 JS 读取，不适合存放敏感信息。

**评分维度**：
- 区分容量与生命周期（40%）
- 作用域与通信方式（30%）
- 安全属性说明（30%）

**常见错误**：
- 认为 sessionStorage 关闭浏览器后仍保留
- 认为 localStorage 可以跨域共享
- 认为 Cookie 容量与 localStorage 相同

**延伸追问**：
- 什么情况下应该选择 Cookie 而不是 localStorage？
- IndexedDB 适合什么场景？

**参考资源**：
- [MDN - Web Storage API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Storage_API)

**口头回答版**：
> | 特性 | Cookie | localStorage | sessionStorage | |------|--------|--------------|----------------| | 容量 | 约 4KB | 约 5-10MB | 约 5-10MB | | 生命周期 | 可设置过期时间，默认会话级 | 持久化，除非手动清除 | 当前标签页会话级，关闭即清除 |

---

<a id="FB-03-CO-B-009"></a>
### FB-03-CO-B-009：什么是同源策略（Same-Origin Policy）？它限制了什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：同源策略、安全、跨域、Origin
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释浏览器的同源策略，并说明它限制了哪些行为。

**参考答案**：

同源策略是浏览器的一项安全机制，它要求两个 URL 的**协议、主机名和端口**都相同，才视为同源。

限制行为：

- 不同源的页面不能通过 JS 读取对方的 DOM（如 `iframe.contentDocument`）。
- 不同源不能共享 Cookie、localStorage、IndexedDB 等存储。
- 默认情况下，前端 JS 不能读取跨域 HTTP 响应的内容。

例外：

- `<img>`、`<script>`、`<link>` 等标签可以加载跨域资源，但 JS 读取其内容可能受限（如 Canvas 跨域图片）。
- CORS 机制允许服务器显式声明哪些源可以访问资源。

**评分维度**：
- 同源定义（40%）
- 限制内容（40%）
- 知道 CORS 等例外机制（20%）

**常见错误**：
- 认为不同子域默认同源
- 认为同源策略会阻止所有跨域请求的发送
- 将“发送请求”与“读取响应”混为一谈

**延伸追问**：
- 如何允许 `a.example.com` 与 `b.example.com` 共享 Cookie？
- CORS 和同源策略是什么关系？

**参考资源**：
- [MDN - Same-origin policy](https://developer.mozilla.org/zh-CN/docs/Web/Security/Same-origin_policy)

**口头回答版**：
> 同源策略是浏览器的一项安全机制，它要求两个 URL 的协议、主机名和端口都相同，才视为同源。 - 不同源的页面不能通过 JS 读取对方的 DOM（如 iframe.contentDocument）。 - 不同源不能共享 Cookie、localStorage、IndexedDB 等存储。 - 默认情况下，前端 JS 不能读取跨域 HTTP 响应的内容。

---

<a id="FB-03-CO-B-010"></a>
### FB-03-CO-B-010：简述 CORS 的工作原理，什么是简单请求和预检请求？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：CORS、跨域、预检请求、简单请求
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 CORS 是如何让浏览器实现安全跨域访问的，并解释简单请求与预检请求的区别。

**参考答案**：

CORS（Cross-Origin Resource Sharing，跨域资源共享）通过服务器返回的响应头告知浏览器是否允许跨域访问。

关键响应头：

- `Access-Control-Allow-Origin`：允许的源，如 `https://example.com` 或 `*`。
- `Access-Control-Allow-Methods`：允许的 HTTP 方法。
- `Access-Control-Allow-Headers`：允许的自定义请求头。
- `Access-Control-Allow-Credentials`：是否允许携带 Cookie。

**简单请求**：满足以下条件时，浏览器直接发送请求：

- 方法为 `GET`、`HEAD` 或 `POST`
- 请求头为安全头部（如 `Accept`、`Content-Type` 限于 `application/x-www-form-urlencoded`、`multipart/form-data`、`text/plain`）
- 无自定义头部

**预检请求（Preflight）**：不满足简单请求条件时，浏览器会先发送 `OPTIONS` 请求询问服务器是否允许。只有服务器返回允许后，浏览器才会发送实际请求。

**评分维度**：
- CORS 基本机制（30%）
- 简单请求与预检请求区别（50%）
- 关键响应头（20%）

**常见错误**：
- 认为 CORS 是前端配置
- 认为所有跨域请求都会发送预检
- 认为 `*` 可以与 `Access-Control-Allow-Credentials: true` 同时使用

**延伸追问**：
- 如何携带 Cookie 进行跨域请求？
- 预检请求可以缓存吗？如何配置？

**参考资源**：
- [MDN - CORS](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CORS)

**口头回答版**：
> CORS（Cross-Origin Resource Sharing，跨域资源共享）通过服务器返回的响应头告知浏览器是否允许跨域访问。 - Access-Control-Allow-Origin：允许的源，如 https://example.com 或 *。 - Access-Control-Allow-Methods：允许的 HTTP 方法。 - Access-Control-Allow-Headers：允许的自定义请求头。

---

<a id="FB-03-CO-B-011"></a>
### FB-03-CO-B-011：XSS 和 CSRF 是什么？浏览器端分别如何防御？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：XSS、CSRF、安全、防御
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 XSS 和 CSRF 攻击的原理，并说明浏览器端可以采取哪些防御措施。

**参考答案**：

**XSS（跨站脚本攻击）**：攻击者向页面注入恶意脚本，浏览器执行后窃取 Cookie、伪造请求或篡改页面。

防御：

- 对用户输入进行转义后再输出到 HTML/JS/CSS 中。
- 设置 `Content-Security-Policy`（CSP）限制脚本来源。
- 对 Cookie 设置 `HttpOnly`，防止 JS 读取敏感 Cookie。
- 使用框架内置的转义机制（如 React 的 `dangerouslySetInnerHTML` 需谨慎）。

**CSRF（跨站请求伪造）**：攻击者诱导已登录用户在第三方站点发起对目标站的请求，利用浏览器自动携带 Cookie 的特性完成非法操作。

防御：

- 设置 `SameSite` Cookie 属性（Strict/Lax）。
- 服务端校验 CSRF Token 或双重 Cookie。
- 校验请求来源头 `Origin` / `Referer`。
- 对敏感操作使用二次确认或验证码。

**评分维度**：
- XSS/CSRF 概念区分（40%）
- 防御措施列举（40%）
- 能举例说明（20%）

**常见错误**：
- 将 XSS 与 CSRF 混淆
- 认为 CORS 能防御 CSRF
- 只列防御手段但说不清原理

**延伸追问**：
- DOM 型 XSS 与反射型 XSS 有什么区别？
- `SameSite=None` 使用时必须配合什么属性？

**参考资源**：
- [OWASP - XSS](https://owasp.org/www-community/attacks/xss/)

**口头回答版**：
> XSS（跨站脚本攻击）：攻击者向页面注入恶意脚本，浏览器执行后窃取 Cookie、伪造请求或篡改页面。 - 对用户输入进行转义后再输出到 HTML/JS/CSS 中。 - 设置 Content-Security-Policy（CSP）限制脚本来源。 - 对 Cookie 设置 HttpOnly，防止 JS 读取敏感 Cookie。

---

<a id="FB-03-CO-B-012"></a>
### FB-03-CO-B-012：Web Worker 是什么？它适合做什么、不适合做什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：Web Worker、多线程、主线程、性能
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Web Worker 的作用，并说明它在前端适合与不适合处理的任务。

**参考答案**：

Web Worker 允许 JavaScript 在浏览器后台线程中运行，不阻塞主线程（UI 线程）。Worker 通过 `postMessage` 和 `onmessage` 与主线程通信，数据传递默认采用结构化克隆。

适合场景：

- 复杂计算（大数据排序、图像处理、压缩/解压）
- 长耗时解析（JSON、Protobuf 解码）
- 轮询、日志处理等非 UI 任务

不适合场景：

- 直接操作 DOM（Worker 中无法访问 `window`、`document`）
- 需要频繁与主线程同步通信的场景（消息传递有开销）
- 简单的同步任务（创建 Worker 本身也有成本）

```js
const worker = new Worker('worker.js');
worker.postMessage({ n: 40 });
worker.onmessage = e => console.log(e.data);
```

**评分维度**：
- Worker 基本作用（30%）
- 限制说明（40%）
- 通信方式与适用场景（30%）

**常见错误**：
- 认为 Worker 可以操作 DOM
- 认为 Worker 与主线程共享变量
- 忽略消息传递的开销

**延伸追问**：
- SharedWorker 和 Dedicated Worker 有什么区别？
- Worker 中如何使用 ES Module？

**参考资源**：
- [MDN - Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)

**口头回答版**：
> Web Worker 允许 JavaScript 在浏览器后台线程中运行，不阻塞主线程（UI 线程）。 Worker 通过 postMessage 和 onmessage 与主线程通信，数据传递默认采用结构化克隆。 - 复杂计算（大数据排序、图像处理、压缩/解压） - 长耗时解析（JSON、Protobuf 解码）

---

<a id="FB-03-CO-B-013"></a>
### FB-03-CO-B-013：requestAnimationFrame 和 setTimeout 做动画有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：requestAnimationFrame、setTimeout、动画、60fps
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较使用 `requestAnimationFrame` 和 `setTimeout` 实现动画的差异。

**参考答案**：

| 特性 | requestAnimationFrame | setTimeout |
|------|-----------------------|------------|
| 刷新同步 | 与显示器刷新率同步（通常 60Hz） | 由定时器触发，可能与刷新不同步 |
| 节能 | 页面不可见时自动暂停 | 后台仍可能运行 |
| 回调参数 | 提供高精度时间戳 | 不提供 |
| 性能 | 浏览器可在同一帧内批量处理样式与绘制 | 容易出现掉帧或布局抖动 |
| 取消方式 | `cancelAnimationFrame` | `clearTimeout` |

最佳实践：

- 视觉动画优先使用 `requestAnimationFrame`。
- 避免在 `setTimeout` 中频繁读取和写入 DOM，以免造成布局抖动。

**评分维度**：
- 刷新同步机制（40%）
- 节能与性能差异（40%）
- 使用建议（20%）

**常见错误**：
- 认为 `requestAnimationFrame` 一定比 `setTimeout` 慢
- 忽略后台标签页的暂停行为
- 在 `requestAnimationFrame` 中执行大量同步计算

**延伸追问**：
- `requestAnimationFrame` 回调在事件循环的哪个阶段执行？
- 为什么 `setTimeout(fn, 16)` 可能仍然不流畅？

**参考资源**：
- [MDN - requestAnimationFrame](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestAnimationFrame)

**口头回答版**：
> | 特性 | requestAnimationFrame | setTimeout | |------|-----------------------|------------| | 刷新同步 | 与显示器刷新率同步（通常 60Hz） | 由定时器触发，可能与刷新不同步 | | 节能 | 页面不可见时自动暂停 | 后台仍可能运行 |

---

<a id="FB-03-CO-B-014"></a>
### FB-03-CO-B-014：浏览器主要有哪些进程？各自职责是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：浏览器架构、进程、渲染进程、GPU 进程
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说出现代浏览器（如 Chrome）中主要有哪些进程，以及它们各自的职责。

**参考答案**：

现代浏览器采用多进程架构，主要进程包括：

1. **Browser 进程**：浏览器主进程，负责地址栏、书签、标签页管理、网络请求协调、本地存储等。
2. **Renderer 进程**：每个标签页或站点通常运行在独立的渲染进程中，负责解析 HTML/CSS、执行 JS、布局、绘制。
3. **GPU 进程**：负责处理 GPU 相关的绘制任务，如图层合成、3D 变换、视频解码。
4. **Network Service 进程**：负责网络请求（现代 Chromium 中独立出来）。
5. **Plugin 进程 / Utility 进程**：负责插件、PDF 渲染、音频等辅助任务。

多进程优势：

- 一个标签页崩溃不会影响其他标签页。
- 提供站点隔离（Site Isolation），降低安全沙箱被突破后的影响范围。

**评分维度**：
- 主要进程列举（40%）
- 职责说明（40%）
- 多进程优势（20%）

**常见错误**：
- 认为所有渲染都在 Browser 进程完成
- 认为一个标签页一定只有一个进程
- 忽略 GPU 进程的作用

**延伸追问**：
- 站点隔离（Site Isolation）解决了什么问题？
- 多进程架构有什么缺点？

**参考资源**：
- [Chromium 多进程架构](https://www.chromium.org/developers/design-documents/multi-process-architecture/)

**口头回答版**：
> 现代浏览器采用多进程架构，主要进程包括： Browser 进程：浏览器主进程，负责地址栏、书签、标签页管理、网络请求协调、本地存储等。 Renderer 进程：每个标签页或站点通常运行在独立的渲染进程中，负责解析 HTML/CSS、执行 JS、布局、绘制。 GPU 进程：负责处理 GPU 相关的绘制任务，如图层合成、3D 变换、视频解码。

---
<a id="FB-03-CO-B-018"></a>
### FB-03-CO-B-018：Intersection Observer 的原理与典型使用场景

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：Intersection Observer、懒加载、无限滚动、可见性
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Intersection Observer 相比 scroll 监听的优势，并给出懒加载示例。

**参考答案**：

Intersection Observer 是浏览器提供的异步交叉检测 API：注册观察者后，当目标元素与视口（或指定 root 祖先元素）的交叉比例越过 threshold 时，浏览器在**非主线程的关键路径之外**回调通知，回调在渲染流程之外异步触发，不会像 scroll + getBoundingClientRect 那样强制同步布局。

与 scroll 监听方案的对比：

| 维度 | scroll + getBoundingClientRect | IntersectionObserver |
|------|-------------------------------|----------------------|
| 触发方式 | 每次滚动同步执行，频率极高 | 交叉状态变化时异步批量回调 |
| 布局开销 | 每帧多次读取几何属性，可能强制同步布局 | 浏览器在合成阶段已知位置，零额外布局 |
| 代码复杂度 | 需自行节流、计算偏移 | 声明式配置 root/threshold/rootMargin |

懒加载示例：

```js
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const img = e.target;
      img.src = img.dataset.src;
      io.unobserve(img); // 加载后解除观察，避免重复回调
    }
  });
}, { rootMargin: '200px' }); // 提前 200px 预加载，避免用户看到空白

document.querySelectorAll('img[data-src]').forEach(img => io.observe(img));
```

关键参数：

- `root`：交叉参照元素，默认视口；可实现容器内滚动懒加载。
- `rootMargin`：扩大/收缩 root 边界，用于提前加载。
- `threshold`：交叉比例阈值数组（如 `[0, 0.5, 1]`），用于曝光埋点（如广告可见 50% 计一次曝光）。

典型场景：图片懒加载、无限滚动触底加载、广告/内容曝光统计、长列表中暂停视口外视频播放。

注意：IE 不支持，需要 polyfill 或降级为 scroll 方案。


**评分维度**：
- 异步检测（40%）：不阻塞主线程
- 场景（40%）：懒加载、无限滚动、广告可见性
- 性能（20%）：避免强制同步布局

**常见错误**：

- 用 `io.observe()` 观察后不调用 `unobserve`，图片加载完成后仍持续接收回调，长列表下观察者数量无限增长。
- 混淆 `threshold` 与 `rootMargin`：想"提前 200px 加载"却设置 `threshold: 0.2`，结果变成"露出 20% 才加载"，快速滚动时图片白屏。
- 忘记 IntersectionObserver 回调是异步且批量触发的，在回调里假设"每次只处理一个 entry"，漏掉 `entries` 数组遍历导致部分图片不加载。


**口头回答版**：
> Intersection Observer 异步检测元素进入视口，适合图片懒加载和无限滚动，避免 scroll 监听导致的强制同步布局。

<a id="FB-03-CO-B-019"></a>
### FB-03-CO-B-019：DOMContentLoaded 与 load 事件的区别

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：DOMContentLoaded、load、生命周期、事件
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明两个事件的触发时机和使用场景差异。

**参考答案**：

两个事件标记了页面加载生命周期的两个不同时间点：

- **DOMContentLoaded**：HTML 文档被完全解析、DOM 树构建完成时触发，**不等待**样式表、图片、子框架加载。触发于 `document` 上。
- **load**（window.onload）：页面所有依赖资源（CSS、图片、iframe、字体等）全部加载完成后触发，触发于 `window` 上。

与脚本的交互关系：

- 同步 `<script>` 会阻塞 HTML 解析，因此会推迟 DOMContentLoaded。
- `defer` 脚本在 DOM 解析完成后、DOMContentLoaded 触发**之前**按序执行。
- `async` 脚本下载完立即执行，与 DOMContentLoaded 的先后**不确定**。
- 阻塞渲染的样式表会推迟 DOMContentLoaded（因为脚本可能查询样式，浏览器需先构建 CSSOM）。

使用场景：

- 初始化交互绑定、读取 DOM 结构 → `DOMContentLoaded`（更早，提升可交互时间）。
- 需要图片真实宽高、统计完整加载耗时、操作依赖全部资源的功能 → `load`。

```js
document.addEventListener('DOMContentLoaded', initUI);
window.addEventListener('load', () => {
  console.log('全部资源就绪，图片宽度：', img.naturalWidth);
});
```

注意：如果注册监听时事件已触发（如脚本异步注入），回调不会执行，应检查 `document.readyState`（`interactive`/`complete`）做兜底。


**评分维度**：
- 触发时机（50%）：DOM 就绪 vs 全部资源加载
- 使用场景（30%）：初始化交互 vs 完整加载后操作
- 阻塞因素（20%）：defer 脚本在 DOMContentLoaded 前执行

**常见错误**：

- 在 DOMContentLoaded 回调里读取 `img.width` / `naturalWidth`，此时图片未加载完成，拿到的可能是 0 或布局前的占位值。
- 把所有初始化逻辑塞进 `window.onload`，等一张慢图加载完页面才可交互，白白拉长可交互时间。
- 认为 `async` 脚本一定在 DOMContentLoaded 之前执行——async 脚本下载完成的时机不确定，两者顺序不可依赖。


**口头回答版**：
> DOMContentLoaded 在 DOM 解析完成后触发，适合初始化交互；load 在所有资源加载完成后触发，适合完整加载后的操作。

<a id="FB-03-CO-B-020"></a>
### FB-03-CO-B-020：事件捕获、冒泡和事件委托的区别

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：事件捕获、事件冒泡、事件委托、DOM
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明事件传播三个阶段，以及事件委托的实现原理和优点。

**参考答案**：

**事件传播三阶段**（顺序固定）：

1. **捕获阶段**：事件从 `window` → `document` → 逐级向下，直到目标元素的父级。
2. **目标阶段**：事件到达真正触发的元素。目标元素上的监听器无论注册为捕获还是冒泡，都按**注册顺序**执行。
3. **冒泡阶段**：事件从目标元素逐级向上回到 `window`。`addEventListener` 默认在冒泡阶段监听，第三个参数传 `true`（或 `{ capture: true }`）改为捕获阶段。

**事件委托**：利用冒泡机制，把监听器绑定在共同祖先上，通过 `event.target` 判断实际触发元素：

```js
list.addEventListener('click', e => {
  const li = e.target.closest('li'); // 用 closest 处理目标内部嵌套
  if (li && list.contains(li)) handle(li);
});
```

优点：监听器数量从 N 个降到 1 个，省内存；动态增删的子元素天然可响应，无需重新绑定。

不适用委托的情况：

- 不冒泡的事件：`focus`/`blur`（可用捕获或 `focusin`/`focusout` 替代）、`mouseenter`/`mouseleave`、`load`、`scroll`（元素级）。
- 需要在传播中途精确拦截的场景，委托会放大影响面。

相关 API 辨析：`event.target` 是实际触发元素；`event.currentTarget` 是当前执行监听器的元素；`stopPropagation()` 阻止继续传播，`stopImmediatePropagation()` 还会阻止同元素上后续监听器。


**评分维度**：
- 三阶段（40%）：捕获、目标、冒泡顺序
- 委托原理（40%）：父元素代理判断 target
- 优点（20%）：减少内存、动态元素支持

**常见错误**：

- 委托回调里直接用 `e.target.tagName === 'LI'` 判断，子元素内嵌套了 `<span>` 时 target 是 span，点击失效——应使用 `closest('li')`。
- 对 `focus`/`blur` 做冒泡委托，事件根本不冒泡导致回调不触发，不知道应改用捕获阶段或 `focusin`/`focusout`。
- 混淆 `e.target` 与 `e.currentTarget`，在委托场景把 `currentTarget`（父元素）当作被点击的子元素使用。


**口头回答版**：
> 事件传播分捕获、目标、冒泡三阶段。事件委托通过父元素代理子元素事件，减少监听器并支持动态元素。

<a id="FB-03-CO-B-021"></a>
### FB-03-CO-B-021：同源策略是什么？跨域有哪些解决方案？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：同源策略、跨域、CORS、JSONP
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释同源策略限制的内容，并列举常见跨域解决方案。

**参考答案**：

**同源策略**：浏览器安全基石，协议、域名、端口三者完全一致才算同源。它限制的是**跨源读取**而非加载：跨源页面不能互读 DOM、Cookie、localStorage、IndexedDB，也不能读取跨源 AJAX 响应（请求本身会发出）。

常见跨域解决方案：

1. **CORS（首选）**：服务端返回 `Access-Control-Allow-Origin` 等响应头，浏览器校验通过后放行响应。非简单请求先发 OPTIONS 预检。
2. **反向代理**：开发环境用 webpack/vite devServer proxy，生产用 Nginx 把 `/api` 转发到后端，前端看到的是同源请求。前后端分离项目最常用的落地方式。
3. **JSONP**：利用 `<script>` 不受同源限制，通过回调函数取数据。只支持 GET、无法处理错误、有 XSS 风险，仅限老系统兼容。
4. **postMessage**：跨源窗口/iframe 间通信的标准方式，接收方必须校验 `event.origin`。
5. **WebSocket**：协议层不受同源策略限制（但服务端应校验 Origin 头防 CSWSH）。
6. **document.domain**：仅适用于同主域不同子域（如 a.x.com 与 b.x.com 都设为 x.com），且已被 Chrome 标记废弃，不建议新代码使用。

选型建议：新项目一律 CORS（服务端可控、权限粒度细）；开发期接口不通用代理；iframe 嵌套用 postMessage；JSONP 只用于维护 legacy。


**评分维度**：
- 同源定义（30%）：协议/域名/端口
- 限制范围（30%）：DOM、存储、请求
- 方案（40%）：CORS、代理、JSONP、postMessage

**常见错误**：

- 认为同源策略会"阻止跨域请求发送"——实际请求已发出、服务端也执行了，只是浏览器拦截了**响应的读取**，因此 CSRF 攻击依然成立，CORS 防不了 CSRF。
- CORS 配置成 `Access-Control-Allow-Origin: *` 同时又允许携带 Cookie，浏览器直接报错：credentials 模式下 Allow-Origin 必须是具体源。
- 用 JSONP 处理包含敏感数据的接口，忽视它只支持 GET、回调名可被劫持、无错误处理机制的缺陷。


**口头回答版**：
> 同源策略限制协议、域名、端口不一致的资源访问。跨域推荐 CORS 或代理，JSONP 用于兼容但安全性差。
---
<a id="FB-03-CO-B-022"></a>
### FB-03-CO-B-022：什么是 Paint Holding 与 First Paint？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：03 Browser
**标签**：First Paint、Paint Holding、FCP、渲染
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 First Paint、First Contentful Paint 和 Paint Holding 的关系。

**参考答案**：

三个概念的关系：

- **First Paint（FP，首次绘制）**：浏览器把第一个像素画到屏幕上的时间点，哪怕只是背景色变化也算。它标记"渲染管线开始产出"，但用户可能还没看到任何内容。
- **First Contentful Paint（FCP，首次内容绘制）**：首次渲染出来自 DOM 的内容（文本、图片、非白色 canvas、SVG）的时间点。FCP ≥ FP，是更贴近用户感知的指标，属于 Web Vitals 体系，目标 ≤ 1.8s（良好）。
- **Paint Holding（绘制保持）**：Chrome 针对**同站导航**的优化——用户点击站内链接跳转时，浏览器继续显示旧页面最后一帧，直到新页面完成了首次有意义的绘制再切换，避免中间闪白屏。它减少的是**视觉闪烁**，不改变真实加载耗时。

三者关系：FP/FCP 是度量首次渲染的指标；Paint Holding 是导航切换时的呈现策略，会让"新页面的 FP/FCP 对应的真实内容准备时间"显得更长，但用户体验更好（白屏闪烁换为旧页保持）。

排查建议：FCP 差先看 TTFB 和渲染阻塞资源；站内跳转白屏明显时，检查是否因页面使用了 `beforeunload` 等破坏了 Paint Holding / bfcache 的行为。


**评分维度**：
- FP（30%）：首次像素绘制
- FCP（30%）：首次内容绘制
- Paint Holding（40%）：同站导航减少白屏

**常见错误**：

- 把 FP 当成"内容出现时间"向面试官汇报——FP 可能只是背景色上屏，真正衡量内容的是 FCP。
- 认为 Paint Holding 拖慢了页面加载——它不增加网络或解析耗时，只是延迟了**画面切换**时机，用旧页面最后一帧盖住白屏间隙。
- 在同站导航场景盲目优化"白屏时间"，却没意识到 Chrome 已有 Paint Holding，真正该查的是新页面 FCP 为何迟迟不能完成。


**口头回答版**：
> FP 是首次像素绘制，FCP 是首次内容绘制，Paint Holding 用于同站导航减少白屏。
---

## 进阶题（27 道）{#advanced}

<a id="FB-03-PE-A-001"></a>
### FB-03-PE-A-001：如何识别并避免布局抖动（Layout Thrashing）？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：布局抖动、重排、批量读写、性能
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是布局抖动？在编写 DOM 操作代码时如何避免它？

**参考答案**：

布局抖动（Layout Thrashing）是指反复交替读取布局属性（如 `offsetWidth`）和写入样式（如 `width`），导致浏览器不断强制同步计算布局，造成性能开销。

示例（糟糕）：

```js
for (let i = 0; i < 100; i++) {
  const h = el.offsetHeight; // 读取（强制同步布局）
  el.style.height = h + 10 + 'px'; // 写入
}
```

优化方式：

1. **批量读取，批量写入**：先读取所有需要的布局值，再统一修改样式。
2. **使用 `requestAnimationFrame`**：把写操作集中在下一帧执行。
3. **使用工具库**：如 FastDOM，自动帮你分离读写。
4. **避免在循环中读取布局属性**。

```js
const h = el.offsetHeight; // 先读
for (let i = 0; i < 100; i++) {
  items[i].style.height = h + 10 + 'px'; // 后写
}
```

**评分维度**：
- 布局抖动原因说明（40%）
- 读写分离示例（30%）
- 优化方案完整性（30%）

**常见错误**：
- 只谈“减少重排”，不提读写交错
- 在 rAF 中仍然读写交替
- 认为所有重排都不可接受

**延伸追问**：
- 哪些属性读取会触发强制同步布局？
- 如何用 Chrome DevTools 定位布局抖动？

**参考资源**：
- [Google Web Fundamentals - Avoid Large, Complex Layouts and Layout Thrashing](https://developers.google.com/web/fundamentals/performance/rendering/avoid-large-complex-layouts-and-layout-thrashing)

**口头回答版**：
> 布局抖动（Layout Thrashing）是指反复交替读取布局属性（如 offsetWidth）和写入样式（如 width），导致浏览器不断强制同步计算布局，造成性能开销。 批量读取，批量写入：先读取所有需要的布局值，再统一修改样式。 使用 requestAnimationFrame：把写操作集中在下一帧执行。 使用工具库：如 FastDOM，自动帮你分离读写。

---

<a id="FB-03-PE-A-002"></a>
### FB-03-PE-A-002：什么是关键渲染路径（CRP）？如何优化首屏加载？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：关键渲染路径、首屏、FCP、LCP、性能优化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释关键渲染路径，并给出优化首屏加载的常用手段。

**参考答案**：

关键渲染路径（Critical Rendering Path）是浏览器将 HTML、CSS、JS 转换为屏幕上像素所必须经过的最小资源与步骤序列。路径越短、资源越少，首屏渲染越快。

优化方向：

1. **减少关键资源数量**：
   - 将非关键 JS 标记为 `async` 或 `defer`。
   - 延迟加载非首屏 CSS（如通过 `media` 查询或 `rel="preload"` + `onload`）。
2. **减少关键资源体积**：
   - 压缩、Tree Shaking、代码分割。
   - 内联关键 CSS（权衡缓存）。
3. **缩短关键路径长度**：
   - 尽早返回首字节（TTFB）。
   - 使用 HTTP/2、CDN、预连接（`preconnect`）。
4. **优化字体加载**：
   - `font-display: swap` 避免 invisible text。
5. **预加载关键资源**：
   - `<link rel="preload" as="script/style/image">`。

**评分维度**：
- CRP 概念理解（30%）
- 识别关键资源能力（30%）
- 优化手段完整性（40%）

**常见错误**：
- 认为所有 CSS 都必须阻塞渲染
- 过度内联 CSS 导致缓存失效
- 忽略 TTFB 和服务器端优化

**延伸追问**：
- 如何衡量首屏性能？FCP 和 LCP 有什么区别？
- `preload` 和 `prefetch` 有什么区别？

**参考资源**：
- [Google Web Fundamentals - Critical Rendering Path](https://developers.google.com/web/fundamentals/performance/critical-rendering-path)

**口头回答版**：
> 关键渲染路径（Critical Rendering Path）是浏览器将 HTML、CSS、JS 转换为屏幕上像素所必须经过的最小资源与步骤序列。 路径越短、资源越少，首屏渲染越快。 - 将非关键 JS 标记为 async 或 defer。 - 延迟加载非首屏 CSS（如通过 media 查询或 rel="preload" + onload）。

---

<a id="FB-03-CO-A-001"></a>
### FB-03-CO-A-001：浏览器的合成层（Compositing Layer）是什么？如何触发？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：合成层、Compositing、will-change、GPU
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释浏览器渲染中的合成层概念，并说明哪些情况会触发元素被提升为独立合成层。

**参考答案**：

合成层是浏览器渲染管线中的一个独立图层，拥有自己的位图（bitmap），可以单独绘制并交给 GPU 进行合成。多个合成层最终叠加成完整画面。

常见触发条件：

- 3D 变换：`translate3d`、`scale3d`、`rotate3d`、`perspective`
- `opacity` 动画或过渡
- `will-change: transform / opacity`
- `video`、`canvas`、`iframe` 等媒体元素
- `position: fixed` 或 `position: sticky`
- `filter`、`mask` 等效果
- 层叠上下文导致与其他合成层重叠（overlap）

注意事项：

- 合成层能提升动画性能，但每个图层都占用显存。
- 滥用 `will-change` 会导致“层爆炸”，反而降低性能。

**评分维度**：
- 合成层概念准确性（40%）
- 触发条件列举（40%）
- 性能权衡（20%）

**常见错误**：
- 认为所有元素默认都是合成层
- 滥用 `will-change` 而不移除
- 忽略合成层占用的内存

**延伸追问**：
- 如何在 DevTools 中查看页面的合成层？
- 合成层过多会导致什么问题？

**参考资源**：
- [MDN - will-change](https://developer.mozilla.org/zh-CN/docs/Web/CSS/will-change)

**口头回答版**：
> 合成层是浏览器渲染管线中的一个独立图层，拥有自己的位图（bitmap），可以单独绘制并交给 GPU 进行合成。 多个合成层最终叠加成完整画面。 - 3D 变换：translate3d、scale3d、rotate3d、perspective - opacity 动画或过渡

---

<a id="FB-03-CA-A-001"></a>
### FB-03-CA-A-001：分析下面代码的打印顺序，并说明原因。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：事件循环、requestAnimationFrame、微任务、宏任务
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
console.log('start');

setTimeout(() => console.log('timeout'), 0);

Promise.resolve().then(() => console.log('promise1'));

requestAnimationFrame(() => console.log('rAF'));

Promise.resolve().then(() => console.log('promise2'));

console.log('end');
```

请说出上述代码在浏览器中的典型输出顺序。

**参考答案**：

典型输出顺序为：

```
start
end
promise1
promise2
rAF
timeout
```

解释：

1. `console.log('start')` 和 `console.log('end')` 是同步代码，最先执行。
2. 两个 `Promise.then` 进入微任务队列，在当前宏任务结束后、渲染前依次执行，输出 `promise1`、`promise2`。
3. `requestAnimationFrame` 回调在渲染阶段执行，位于微任务之后、下一次宏任务之前。
4. `setTimeout` 属于宏任务，进入下一次事件循环才执行。

> 注意：实际 `rAF` 是否触发取决于浏览器是否需要渲染该帧；如果页面不可见或无需更新，可能会延迟。

**评分维度**：
- 正确输出顺序（50%）
- `rAF` 所处阶段说明（30%）
- 宏任务与微任务区分（20%）

**常见错误**：
- 将 `requestAnimationFrame` 当成宏任务
- 忽略微任务优先级高于渲染阶段
- 认为 `setTimeout(..., 0)` 一定在 `rAF` 之前

**延伸追问**：
- 如果再加入 `MutationObserver`，打印顺序会如何变化？
- 在 Node.js 中这段代码的输出会有什么不同？

**参考资源**：
- [MDN - 事件循环](https://developer.mozilla.org/zh-CN/docs/Web/API/HTML_DOM_API/Microtask_guide)

**口头回答版**：
> console.log('start') 和 console.log('end') 是同步代码，最先执行。 两个 Promise.then 进入微任务队列，在当前宏任务结束后、渲染前依次执行，输出 promise1、promise2。 requestAnimationFrame 回调在渲染阶段执行，位于微任务之后、下一次宏任务之前。 setTimeout 属于宏任务，进入下一次事件循环才执行。

---

<a id="FB-03-CO-A-002"></a>
### FB-03-CO-A-002：Service Worker 的生命周期是怎样的？如何注册和激活？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：Service Worker、生命周期、缓存、PWA
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述 Service Worker 的生命周期，并说明注册后为什么新版本的 SW 不会立即生效。

**参考答案**：

Service Worker 的生命周期包括：

1. **注册（Register）**：通过 `navigator.serviceWorker.register('/sw.js')` 注册。
2. **安装（Install）**：浏览器下载 SW 脚本，触发 `install` 事件，常用于预缓存核心资源。
3. **等待（Waiting）**：安装成功后，如果当前仍有页面被旧版 SW 控制，新版 SW 会进入 waiting 状态。
4. **激活（Activate）**：当所有旧版 SW 控制的页面关闭后，新版 SW 激活，触发 `activate` 事件，常用于清理旧缓存。
5. **控制（Controlled）**：激活后，SW 开始拦截 `fetch` 事件，控制页面资源请求。

为什么不会立即生效：

- 浏览器为了确保当前页面逻辑一致性，要求旧页面关闭后才让新版 SW 接管。
- 可通过 `self.skipWaiting()` 让新 SW 立即激活，再用 `clients.claim()` 立即控制页面。

**评分维度**：
- 生命周期阶段完整（40%）
- waiting 原因解释（30%）
- skipWaiting / claim 用法（30%）

**常见错误**：
- 认为注册后 SW 立刻控制所有页面
- 忽略 `activate` 阶段清理旧缓存
- 不知道 SW 必须在 HTTPS 下运行（localhost 例外）

**延伸追问**：
- 如何实现“检测到新版本时提示用户刷新”？
- Service Worker 更新失败如何回滚？

**参考资源**：
- [MDN - Service Worker 生命周期](https://developer.mozilla.org/zh-CN/docs/Web/API/Service_Worker_API/Using_Service_Workers)

**口头回答版**：
> Service Worker 的生命周期包括： 注册（Register）：通过 navigator.serviceWorker.register('/sw.js') 注册。 安装（Install）：浏览器下载 SW 脚本，触发 install 事件，常用于预缓存核心资源。 等待（Waiting）：安装成功后，如果当前仍有页面被旧版 SW 控制，新版 SW 会进入 waiting 状态。

---

<a id="FB-03-SC-A-001"></a>
### FB-03-SC-A-001：如何设计一个支持离线访问的 Web 应用缓存策略？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：离线、Service Worker、缓存策略、PWA
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
假设你需要为一个内容型 Web 应用设计离线访问能力，请给出缓存策略方案。

**参考答案**：

可按资源类型分层设计缓存策略：

1. **App Shell（应用外壳）**：
   - 资源：HTML 骨架、核心 CSS/JS、Logo。
   - 策略：**Cache First / 预缓存**。安装 SW 时写入缓存，保证离线可加载基础结构。
2. **动态内容/API 数据**：
   - 资源：接口 JSON 数据。
   - 策略：**Network First + Cache Fallback**。优先联网获取最新数据，离线时使用缓存，并提示用户。
3. **图片等媒体资源**：
   - 资源：文章图片、头像。
   - 策略：**Stale-While-Revalidate**。先返回缓存保证速度，同时后台更新缓存。
4. **离线回退页面**：
   - 当所有策略都失败时返回一个离线提示页。

更新机制：

- 每次构建生成缓存版本号，激活 SW 时清理旧版本缓存。
- 使用 Workbox 等库简化策略实现。

**评分维度**：
- 按资源类型划分策略（40%）
- 缓存更新与清理方案（30%）
- 离线用户体验（20%）
- 工具选型（10%）

**常见错误**：
- 所有资源都使用 cache-first
- 没有缓存版本管理，导致旧资源长期不更新
- 忽略缓存容量限制

**延伸追问**：
- 如何处理用户离线时提交的数据？
- 缓存容量超出后如何优雅降级？

**参考资源**：
- [Workbox - Caching Strategies](https://developer.chrome.com/docs/workbox/caching-strategies-overview/)

**口头回答版**：
> 可按资源类型分层设计缓存策略： App Shell（应用外壳）： - 资源：HTML 骨架、核心 CSS/JS、Logo。 - 策略：Cache First / 预缓存。

---

<a id="FB-03-CO-A-003"></a>
### FB-03-CO-A-003：HTTP 强缓存和协商缓存的判断流程是怎样的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：HTTP 缓存、强缓存、协商缓存、Cache-Control
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明浏览器在发起请求时，如何判断使用强缓存还是协商缓存，以及各自的响应头。

**参考答案**：

浏览器缓存判断流程：

1. **检查强缓存**：
   - 查看 `Cache-Control: max-age=xxx`（HTTP/1.1）或 `Expires`（HTTP/1.0）。
   - 如果在有效期内，直接返回磁盘/内存缓存，状态码可能显示 `200 (from disk cache)` 或 `200 (from memory cache)`。
2. **强缓存失效后进入协商缓存**：
   - 浏览器向服务器发送条件请求，携带 `If-None-Match`（对应 `ETag`）或 `If-Modified-Since`（对应 `Last-Modified`）。
   - 服务器判断资源未变化则返回 `304 Not Modified`，浏览器继续使用缓存。
   - 若资源变化则返回 `200` 和新资源。

优先级：`Cache-Control` > `Expires`；`ETag` > `Last-Modified`。

**评分维度**：
- 强缓存条件与头部（40%）
- 协商缓存条件与头部（40%）
- 优先级与状态码（20%）

**常见错误**：
- 认为协商缓存一定会返回 304
- 混淆 `no-cache` 与 `no-store`
- 认为 `Expires` 优先级高于 `Cache-Control`

**延伸追问**：
- `no-cache`、`no-store`、`must-revalidate` 有什么区别？
- 为什么 `ETag` 比 `Last-Modified` 更精确？

**参考资源**：
- [MDN - HTTP 缓存](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Caching)

**口头回答版**：
> 浏览器缓存判断流程： - 查看 Cache-Control: max-age=xxx（HTTP/1.1）或 Expires（HTTP/1.0）。 - 如果在有效期内，直接返回磁盘/内存缓存，状态码可能显示 200 (from disk cache) 或 200 (from memory cache)。 强缓存失效后进入协商缓存：

---

<a id="FB-03-CO-A-004"></a>
### FB-03-CO-A-004：浏览器如何处理跨域图片、脚本和 iframe 的访问限制？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：跨域、CORS、iframe、CORP、COEP
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明浏览器对跨域图片、脚本和 iframe 的加载与读取限制。

**参考答案**：

- **图片（`<img>`）**：可以加载跨域图片并在页面上显示，但默认不能通过 Canvas 读取像素（会污染 Canvas）。若图片服务器允许，可设置 `crossorigin="anonymous"` 配合 CORS 头来读取像素。
- **脚本（`<script>`）**：可以加载跨域脚本并执行，但 JS 不能读取脚本源码（除非服务器返回 CORS 头）。JSONP 正是利用了这一特性。
- **iframe**：受同源策略严格限制。不同源的父页面不能读取子页面的 DOM、Cookie、localStorage。可通过 `postMessage` 进行跨域通信。

跨域隔离：

- `Cross-Origin-Resource-Policy`（CORP）：声明资源可被哪些站点加载。
- `Cross-Origin-Embedder-Policy`（COEP）：要求嵌入资源必须明确允许跨域嵌入。

**评分维度**：
- 加载与读取的区别（40%）
- 图片、脚本、iframe 各自限制（30%）
- CORS/CORP/COEP 理解（30%）

**常见错误**：
- 认为 CORS 会阻止图片加载
- 认为跨域 iframe 完全无法交互
- 忽略 Canvas 污染问题

**延伸追问**：
- 跨域字体加载有什么特殊限制？
- 什么是跨域隔离（Cross-Origin Isolation）？

**参考资源**：
- [MDN - CORS](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CORS)

**口头回答版**：
> - 图片（`<img>`）：可以加载跨域图片并在页面上显示，但默认不能通过 Canvas 读取像素（会污染 Canvas）。 若图片服务器允许，可设置 crossorigin="anonymous" 配合 CORS 头来读取像素。 - 脚本（`<script>`）：可以加载跨域脚本并执行，但 JS 不能读取脚本源码（除非服务器返回 CORS 头）。 JSONP 正是利用了这一特性。

---

<a id="FB-03-SE-A-001"></a>
### FB-03-SE-A-001：SameSite Cookie 的三种取值对跨站请求有什么影响？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：SameSite、Cookie、CSRF、安全
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `SameSite` Cookie 的三个取值及其对跨站请求的影响。

**参考答案**：

| 取值 | 行为 | 典型用途 |
|------|------|----------|
| `Strict` | 完全不允许在跨站请求中发送 Cookie | 高安全场景，如银行后台 |
| `Lax` | 允许在顶层导航的安全 GET 请求中发送（如 `<a href>`），但不允许 iframe、POST、AJAX 等 | 现代浏览器默认值，兼顾安全与体验 |
| `None` | 允许在所有跨站请求中发送 Cookie，但必须同时设置 `Secure` | 需要跨站登录或嵌入的场景 |

对 CSRF 的影响：

- `Strict` 和 `Lax` 都能有效防御 CSRF，因为 CSRF 通常依赖跨站自动携带 Cookie。
- `None` 会恢复跨站携带能力，需要配合 CSRF Token 等其他防御手段。

**评分维度**：
- 三种取值解释（50%）
- 对 CSRF 防御的影响（30%）
- 默认值与 `Secure` 配合（20%）

**常见错误**：
- 认为 `SameSite=Strict` 会阻止所有跨域请求
- 忽略 `None` 必须配合 `Secure`
- 不清楚现代浏览器默认是 `Lax`

**延伸追问**：
- `SameSite` 与 CORS 有什么关系？
- 前后端分离且跨域时，如何正确设置 Cookie？

**参考资源**：
- [MDN - SameSite](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Set-Cookie/SameSite)

**口头回答版**：
> | 取值 | 行为 | 典型用途 | |------|------|----------| | Strict | 完全不允许在跨站请求中发送 Cookie | 高安全场景，如银行后台 | | Lax | 允许在顶层导航的安全 GET 请求中发送（如 `<a href>`），但不允许 iframe、POST、AJAX 等 | 现代浏览器默认值，兼顾安全与体验 |

---

<a id="FB-03-PE-A-003"></a>
### FB-03-PE-A-003：Performance API 中 LCP、FID、CLS 分别衡量什么？如何优化？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：Core Web Vitals、LCP、FID、CLS、性能指标
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 Core Web Vitals 中的 LCP、FID、CLS 指标含义，并给出优化方向。

**参考答案**：

- **LCP（Largest Contentful Paint）**：视口中最大内容元素（图片、视频封面、大块文本）完成渲染的时间点，反映首屏加载体验。良好阈值为 ≤ 2.5s（按页面加载的 75 分位统计）。注意 LCP 会持续上报直到用户首次交互（滚动、点击），以最后一次条目为准。
- **FID（First Input Delay）**：用户首次交互到浏览器主线程开始处理该事件之间的延迟，只统计第一次交互。建议 ≤ 100ms。**自 2024 年 3 月起 INP（Interaction to Next Paint）已正式取代 FID 成为 Core Web Vitals 指标**，INP 统计页面整个生命周期内所有交互的响应延迟（取接近最差的 98 分位），良好阈值 ≤ 200ms。
- **CLS（Cumulative Layout Shift）**：累计布局偏移分数，反映视觉稳定性。按"会话窗口"（间隔小于 1s、总长不超过 5s 的窗口）累计，取最大窗口分数，且用户输入后 500ms 内的偏移（`hadRecentInput`）不计入。良好阈值 ≤ 0.1。

优化方向：

- **LCP**：拆分四个子阶段逐一优化——TTFB（CDN、缓存、SSR）、资源发现延迟（`<link rel="preload">` 预加载 LCP 图片、`fetchpriority="high"`，不要对 LCP 图用 `loading="lazy"`）、资源下载时长（压缩、WebP/AVIF、合理尺寸）、渲染延迟（内联关键 CSS、移除阻塞 JS）。
- **FID/INP**：拆分长任务（>50ms）、减少主线程 JS 体积与执行量、把非关键计算移入 Web Worker、对输入处理做 `scheduler.yield()` 让出主线程、避免第三方脚本霸占主线程。
- **CLS**：为图片/视频/iframe 显式设置 `width`/`height` 或 `aspect-ratio`、广告与嵌入内容预留固定占位、避免在现有内容上方动态插入内容、用 `font-display: swap` 并预加载字体配合 `size-adjust` 减少字体替换偏移、优先用 `transform` 动画代替改变布局属性的动画。


**评分维度**：
- 指标含义（40%）
- 阈值知识（20%）
- 优化手段（40%）

**常见错误**：

- 把 FCP（首次内容绘制）当成 LCP：FCP 只表示"第一个"内容出现，LCP 是"最大"内容渲染完成，两者衡量的元素和时机都不同
- 优化 CLS 时只给图片加 `width`/`height`，忽略字体替换（FOUT）和广告/嵌入位动态撑开导致的偏移
- 给首屏 LCP 图片加 `loading="lazy"`，反而延迟了 LCP 元素的发现和加载
- 只报实验室数据（Lighthouse）的指标，忽略 RUM 真实用户 75 分位数据才是 Google 评估 Core Web Vitals 的依据


**延伸追问**：
- 如何用 `PerformanceObserver` 采集 LCP？
- 什么是 TTFB 和 FCP？

**参考资源**：
- [web.dev - Core Web Vitals](https://web.dev/vitals/)

**口头回答版**：
> - LCP（Largest Contentful Paint）：衡量视口中最大内容元素（如首图、大段文本）的渲染时间，反映首屏加载体验。 建议 ≤ 2.5s。 - FID（First Input Delay）：衡量用户首次交互（点击、按键）到浏览器实际响应的时间，反映交互响应性。 建议 ≤ 100ms。

---

<a id="FB-03-CO-A-005"></a>
### FB-03-CO-A-005：浏览器资源加载的优先级是如何确定的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：资源优先级、preload、fetchpriority、关键资源
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明浏览器如何决定 HTML、CSS、JS、图片、字体等资源的加载优先级。

**参考答案**：

浏览器根据以下因素综合确定资源优先级（以 Chrome 为例，内部分为 Highest / High / Medium / Low / Lowest 五档）：

1. **资源类型**：
   - 高优先级：`<head>` 中阻塞渲染的 CSS、首屏同步脚本、字体（字体通常是异步高优先级，因为文本渲染依赖它）。
   - 中优先级：视口内图片（Chrome 对首屏可见图片会提升优先级）。
   - 低优先级：`async`/`defer` 脚本、视口外图片、`loading="lazy"` 的图片、预取（prefetch）资源。
2. **文档位置**：`<head>` 中发现的资源早于 `<body>` 被发现，天然先进入加载队列；图片在进入视口附近时优先级会被提升。
3. **加载属性**：`async`/`defer`/`type="module"` 的脚本以较低优先级下载；`loading="lazy"` 延后图片请求。
4. **开发者提示**：
   - `<link rel="preload" as="...">` 强制提前以高优先级加载关键资源（必须指定 `as`，否则会二次请求）。
   - `fetchpriority="high" | "low" | "auto"` 可在同类型资源间微调（如提升 LCP 图片）。
   - `<link rel="prefetch">` 以最低优先级为下一次导航预取。
5. **预加载扫描器（Preload Scanner）**：HTML 解析器被同步脚本阻塞时，第二个轻量解析器继续扫描后续标记，提前发出 CSS/JS/图片请求，是现代浏览器加载性能的关键机制。

验证方式：Chrome DevTools Network 面板的 Priority 列可查看每个请求的实际优先级。


**评分维度**：
- 影响因素（50%）
- 各类资源默认优先级（30%）
- 优化手段（20%）

**常见错误**：

- 使用 `preload` 时不写 `as` 属性或 `as` 与实际资源类型不符，导致浏览器发起两次请求（预加载一次、正常使用一次）
- 对大量资源同时 `preload`：preload 会抢占带宽，把真正关键的 CSS/字体挤到后面，首屏反而更慢
- 混淆 `preload`（当前页面立即需要，高优先级）与 `prefetch`（下次导航可能需要，空闲时低优先级预取）
- 认为 `defer` 脚本不下载：defer 只是延迟执行到 DOM 解析完成后，下载仍在解析期间以低优先级并行进行


**延伸追问**：
- `async` 和 `defer` 对加载和执行顺序分别有什么影响？
- Chrome DevTools Network 面板如何查看资源优先级？

**参考资源**：
- [Chrome Resource Prioritization](https://web.dev/resource-prioritization/)

**口头回答版**：
> 浏览器根据以下因素综合确定资源优先级： - 高优先级：阻塞渲染的 CSS、`<head>` 中的同步 JS、字体。 - 中优先级：首屏图片。 - 低优先级：async/defer JS、非首屏图片、视频等。

---

<a id="FB-03-CO-A-006"></a>
### FB-03-CO-A-006：渲染进程内部有哪些主要线程？它们如何协作？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：渲染进程、主线程、合成器线程、光栅线程
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述 Chromium 渲染进程内部的主要线程及其职责，并说明它们如何协作完成一帧的渲染。

**参考答案**：

Chromium 渲染进程（Renderer）内的主要线程：

1. **主线程（Main Thread）**：运行 Blink 的核心逻辑——解析 HTML/CSS、构建 DOM/CSSOM、执行 JavaScript、样式计算（Style）、布局（Layout）、生成绘制记录（Paint Records）、构建图层树。事件循环也运行在主线程上。
2. **合成器线程（Compositor Thread，又称 Impl 线程）**：接收主线程提交（commit）的图层树副本，处理输入事件的分发判断、将图层切分为图块（tile）、调度光栅任务、执行合成器动画（transform/opacity），最终生成合成帧（Compositor Frame）交给 GPU 进程显示。
3. **光栅线程池（Raster Threads）**：通常有多个，把绘制记录转换为位图（栅格化），现代 Chrome 通过 GPU 进程中的 GPU 光栅化（GPU Raster）完成，光栅线程负责提交指令。
4. **Worker/Worklet 线程**：Web Worker、Service Worker、AudioWorklet、AnimationWorklet 等运行在独立线程；此外还有图片解码、IndexedDB 等辅助任务线程。

一帧的协作流程：

1. 主线程执行 JS → Style → Layout → Paint，把图层树和绘制记录 commit 给合成器线程；此后主线程即可处理下一任务，与后续光栅化并行。
2. 合成器线程将图层切成图块，按视口距离排序后分发给光栅线程池栅格化。
3. 图块位图就绪后，合成器线程用 Draw Quad 组装成合成帧，经 Viz 进程（GPU 进程）上屏。
4. 滚动、捏合缩放等输入事件先到合成器线程做命中测试：若命中区域没有非 passive 的事件监听器，合成器直接平移图层出帧，不等主线程——这就是被动监听器（`passive: true`）能让滚动流畅的原因。


**评分维度**：
- 线程职责完整（50%）
- 协作流程描述（30%）
- 输入事件处理路径（20%）

**常见错误**：

- 认为"渲染 = 主线程一个线程从头做到尾"，忽略绘制记录 commit 后光栅化与合成是并行流水
- 把合成器线程和 GPU 进程混为一谈：合成器线程在渲染进程内，GPU 进程是独立进程负责最终上屏
- 以为加了 `will-change` 或合成层后主线程就不参与任何工作：图层内容的首次绘制和图层树构建仍在主线程完成
- 不知道"非快速滚动区域"（non-fast scrollable region）：目标区域注册了非 passive 的 wheel/touch 监听器时，滚动仍要等主线程


**延伸追问**：
- 为什么滚动操作通常不会阻塞主线程？
- 主线程繁忙时，点击事件会有哪些延迟表现？

**参考资源**：
- [Chromium - How Chromium Displays Web Pages](https://www.chromium.org/developers/design-documents/displaying-a-web-page-chrome/)

**口头回答版**：
> 主线程（Main Thread）：解析 HTML/CSS、构建 DOM/CSSOM、执行 JS、计算布局、生成绘制记录。 合成器线程（Compositor Thread）：接收输入事件、管理图层树、决定哪些区域需要重绘、将绘制任务分发给光栅线程。 光栅线程（Raster Thread）：将绘制记录转换为位图（栅格化），可运行在 GPU 进程或 Worker 线程中。 Worker 线程：处理图片解码、网络请求回调等辅助任务。

---

<a id="FB-03-CD-A-001"></a>
### FB-03-CD-A-001：手写一个防抖（debounce）函数，并说明在浏览器输入场景中的应用。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：防抖、debounce、输入优化、性能
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请手写一个 `debounce(fn, delay, options)` 函数，支持 `leading` 和 `trailing` 参数，并说明在搜索框输入中的应用。

**参考答案**：

一个支持 `leading` / `trailing` / `cancel` 且避免单次触发执行两遍的 debounce 实现：

```js
function debounce(fn, delay, options = {}) {
  const { leading = false, trailing = true } = options;
  let timer = null;
  let lastArgs = null;
  let lastThis = null;
  let leadingCalled = false; // 本次等待窗口内是否已执行过 leading 调用

  function invoke() {
    const args = lastArgs;
    const ctx = lastThis;
    timer = null;
    lastArgs = lastThis = null;
    leadingCalled = false;
    if (trailing && args) fn.apply(ctx, args);
  }

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    if (timer) {
      clearTimeout(timer);
    } else if (leading) {
      leadingCalled = true;
      fn.apply(this, args);
      lastArgs = lastThis = null; // leading 已用掉这批参数，trailing 不再重复
    }

    timer = setTimeout(invoke, delay);
  }

  debounced.cancel = function () {
    clearTimeout(timer);
    timer = null;
    lastArgs = lastThis = null;
    leadingCalled = false;
  };

  return debounced;
}

// 搜索框应用：停止输入 300ms 后才发请求
const input = document.getElementById('search');
const onSearch = debounce(async (e) => {
  const q = e.target.value.trim();
  if (!q) return;
  const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
  renderResults(await res.json());
}, 300, { trailing: true });

input.addEventListener('input', onSearch);
// 组件卸载时：input.removeEventListener('input', onSearch); onSearch.cancel();
```

应用价值与注意点：

- 连续输入只在停顿 300ms 后请求一次，显著减少无效请求与服务器压力；搜索建议场景常配合 `AbortController` 取消过期请求、按序渲染，避免旧响应覆盖新结果。
- 与节流（throttle）的区别：debounce 是"停下来才执行"，适合搜索联想；throttle 是"固定频率执行"，适合滚动/resize。
- 生产环境还应处理：卸载时 `cancel()` 防止对已卸载组件 setState；请求本身失败的重试与竞态。


**评分维度**：
- 实现正确性（50%）
- `this` 绑定与参数传递（20%）
- leading/trailing 边界处理（20%）
- 实际应用场景（10%）

**常见错误**：

- leading 调用后没有清空参数，导致单次输入同时触发 leading 和 trailing 两次请求（`leading: true, trailing: true` 且只输入一次时重复执行）
- 在 `setTimeout` 回调里丢失 `this` 或事件对象：React 合成事件已被回收，直接闭包引用 `e` 会拿到 null，应提前取 `e.target.value`
- 与 throttle 混淆：在滚动加载场景用 debounce，用户匀速滚动时回调永远不触发，页面看起来"卡死"
- 组件卸载或路由跳转后未 `cancel()`，延迟回调在已销毁的上下文中执行


**延伸追问**：
- 手写一个 `throttle` 函数，并说明适用场景。
- 如何取消一个 debounce 函数内部待执行的调用？

**参考资源**：
- [Lodash - debounce](https://lodash.com/docs/4.17.15#debounce)

**口头回答版**：
> - 用户在搜索框连续输入时，只在停止输入 300ms 后发起请求，减少无效请求和服务器压力。

---

<a id="FB-03-PE-A-004"></a>
### FB-03-PE-A-004：如何通过 PerformanceObserver 采集性能指标？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：03 Browser
**标签**：PerformanceObserver、性能指标、采集、Web Vitals
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请用 `PerformanceObserver` 编写代码采集 LCP、FID 和 CLS，并说明 `buffered: true` 的作用。

**参考答案**：

```js
function observeMetrics(report) {
  // LCP：持续产生条目，直到用户首次交互，取最后一条
  new PerformanceObserver((list) => {
    const entries = list.getEntries();
    const last = entries[entries.length - 1];
    report('LCP', last.startTime, last.element);
  }).observe({ type: 'largest-contentful-paint', buffered: true });

  // FID：首个输入事件的延迟 = processingStart - startTime
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      report('FID', entry.processingStart - entry.startTime);
    }
  }).observe({ type: 'first-input', buffered: true });

  // CLS：过滤用户输入后 500ms 内的预期偏移
  let cls = 0;
  new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) cls += entry.value;
    }
    report('CLS', cls);
  }).observe({ type: 'layout-shift', buffered: true });
}

observeMetrics((name, value) => {
  console.log(name, value);
});
```

`buffered: true` 的作用：

- 让 Observer 注册后立即收到**已经发生**的同类性能条目。性能条目从页面加载开始就写入缓冲区，脚本注册 Observer 往往晚于 LCP 等早期事件，不加 `buffered` 会丢掉首屏数据。
- 限制：`buffered` 只能与 `type`（单类型）搭配，不能与 `entryTypes`（数组）同时使用。

生产环境补充：

- 上报时机应选 `visibilitychange`（页面切后台）或 `pagehide`，用 `navigator.sendBeacon` 发送，避免丢失；不要在回调里同步 `fetch` 上报。
- INP 需要订阅 `event` 类型并设置 `durationThreshold: 16`，统计 `Event Timing` 条目。
- 真实项目可直接用官方 `web-vitals` 库，它已处理好 LCP 取最后条目、CLS 会话窗口、页面隐藏时上报等边界。


**评分维度**：
- API 使用正确性（50%）
- 指标计算逻辑（30%）
- `buffered` 理解（20%）

**常见错误**：

- CLS 累加时不判断 `hadRecentInput`，把用户点击后正常的界面反馈（如展开面板）也算成布局偏移，指标虚高
- LCP 回调里只打印第一条 entry：LCP 会持续上报（更大的元素可能后渲染），正确做法是取最后一条直到首次交互
- 忘记 `buffered: true`，异步加载的监控脚本注册时 LCP/FID 早已发生，首屏指标整体丢失
- 把 `buffered` 和 `entryTypes: [...]` 数组混用，浏览器直接抛 TypeError


**延伸追问**：
- 如何采集 Long Tasks？
- 采集到的性能数据如何上报？

**参考资源**：
- [MDN - PerformanceObserver](https://developer.mozilla.org/zh-CN/docs/Web/API/PerformanceObserver)

**口头回答版**：
> buffered: true 的作用： - 允许 Observer 注册时获取已经发生的、符合条件的性能条目，避免因为注册时机较晚而遗漏首屏数据。 - 注意：buffered 需配合 type 单类型使用，不能与 entryTypes 数组一起使用。

---
<a id="FB-03-CO-A-011"></a>
### FB-03-CO-A-011：什么是 Back-Forward Cache（bfcache）？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：bfcache、往返缓存、页面生命周期、性能
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释浏览器 bfcache 的作用，以及哪些行为会导致页面无法进入 bfcache。

**参考答案**：

bfcache（Back-Forward Cache，往返缓存）是浏览器为**前进/后退导航**准备的内存中页面快照：离开页面时不是销毁，而是把整个页面（JS 堆、DOM 状态、滚动位置）冻结保留；用户按返回键时瞬间恢复，不重新请求、不重新解析、不重跑脚本，体验接近 0ms 切换。

它与 HTTP 缓存的区别：HTTP 缓存缓存的是**资源响应**，页面仍需重新解析和执行 JS；bfcache 缓存的是**整个活页面**。

常见阻止进入 bfcache 的行为：

- 注册了 `unload` 监听器（Chrome/Firefox 中直接影响）。
- 页面有未完成的 `fetch`/`XMLHttpRequest`，或持有 IndexedDB 事务/连接。
- 使用 `Cache-Control: no-store` 的页面（部分浏览器）。
- 打开中的 WebSocket（老版本浏览器影响，新版 Chrome 已放宽）。
- 页面由带有 `X-Frame-Options` 等特殊情况的主框架加载。

恢复时的正确处理：

```js
window.addEventListener('pageshow', (e) => {
  if (e.persisted) {
    // 从 bfcache 恢复：刷新时效性数据（如未读数、登录态），
    // 重启被冻结时失效的定时器/连接
  }
});
window.addEventListener('pagehide', (e) => {
  // 替代 unload 做清理；e.persisted 为 true 表示页面进入了 bfcache
});
```

工程建议：用 `pagehide` 替代 `unload` 做埋点收尾（配合 `sendBeacon`）；从 bfcache 恢复后注意数据时效性——页面上的倒计时、库存数可能是离开时的旧值。


**评分维度**：
- 概念解释（40%）：页面快照而非普通缓存
- 阻塞原因（40%）：unload 事件、WebSocket、同步请求
- 恢复处理（20%）：pageshow.persisted 判断

**常见错误**：

- 在 `unload` 里做清理和埋点上报，既阻止页面进入 bfcache，又可能因浏览器不等异步请求导致埋点丢失——应用 `pagehide` + `sendBeacon`。
- 把 bfcache 当 HTTP 缓存来调优，去改 `Cache-Control` 试图"让后退更快"，方向完全错误。
- 从 bfcache 恢复后未处理数据过期：页面显示离开时的旧库存、旧登录态，没利用 `pageshow` 的 `persisted` 属性做刷新。


**口头回答版**：
> bfcache 让浏览器快速恢复前进后退的页面快照。应避免 unload 事件和持久连接，改用 pagehide/pageshow 处理状态恢复。

<a id="FB-03-CO-A-012"></a>
### FB-03-CO-A-012：CSS 的 content-visibility 属性有什么作用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：content-visibility、渲染优化、CSS、contain
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 content-visibility 如何影响浏览器渲染，并说明 auto 值的使用场景。

**参考答案**：

`content-visibility` 让浏览器**跳过元素子树的渲染工作**（样式计算、布局、绘制），直到该元素接近或进入视口，是 CSS 层面的"渲染懒加载"。

三个取值：

- `visible`：默认值，正常渲染。
- `hidden`：完全跳过子树渲染且**不保留尺寸**（与 `display: none` 不同的是，其渲染状态被保留，恢复显示时代价低，且内容仍可被 `find-in-page` 搜索到）。
- `auto`：视口外跳过渲染，进入视口附近时恢复；**元素仍占据布局空间**。

`auto` 必须配合 `contain-intrinsic-size` 使用：

```css
.feed-card {
  content-visibility: auto;
  contain-intrinsic-size: auto 300px; /* 视口外用 300px 占位 */
}
```

原因：`auto` 隐含 `contain: layout style paint size`，size 隔离让视口外元素高度坍缩为 0，`contain-intrinsic-size` 提供一个预估自然尺寸，防止滚动条长度跳动。`auto 300px` 语法表示：渲染过后记住真实高度，未渲染时用 300px 估算。

适用场景与收益：长 feed 流、评论区、长文档，Chrome 官方案例中页面渲染时间可下降数倍。注意点：

- 对单个小组件逐个使用收益不大，还有 contain 开销，应以**较大的区块**为单位。
- 元素频繁进出视口时会反复触发布局，快速滚动的列表需评估。
- 不支持 Safari 老版本，但它是渐进增强：不支持的浏览器正常全量渲染，功能不受影响。


**评分维度**：
- 作用解释（40%）：跳过视口外元素的布局/绘制
- 尺寸处理（30%）：contain-intrinsic-size 防止布局偏移
- 适用场景（30%）：长列表/feed 流

**常见错误**：

- 用了 `content-visibility: auto` 却不设 `contain-intrinsic-size`，视口外元素高度坍缩为 0，滚动条总长随滚动不停跳变。
- 与 `display: none` 混为一谈：`content-visibility: auto` 的元素仍占位、仍可被页内搜索命中，只是跳过渲染。
- 给列表里几百个小项逐个加 `content-visibility`，contain 隔离本身的开销超过了省下的渲染成本，反而更慢。


**口头回答版**：
> content-visibility: auto 让浏览器延迟渲染视口外元素，适合长列表。需要配合 contain-intrinsic-size 预留空间，避免布局偏移。

<a id="FB-03-SC-A-002"></a>
### FB-03-SC-A-002：如何在前端实现图片懒加载？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：图片懒加载、Intersection Observer、loading、性能
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个图片懒加载方案，要求兼容现代浏览器和旧浏览器。

**参考答案**：

分三层设计：原生优先、特性检测降级、边界兜底。

**1. 触发机制（按能力降级）**：

```html
<!-- 现代浏览器：原生懒加载，零 JS -->
<img src="real.jpg" loading="lazy" width="800" height="450" alt="文章配图" />
```

```js
// 需要兼容或不支持 loading=lazy 时，用 IntersectionObserver
if (!('loading' in HTMLImageElement.prototype)) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const img = e.target;
      img.src = img.dataset.src;
      img.srcset = img.dataset.srcset || '';
      io.unobserve(img);
    });
  }, { rootMargin: '200px' }); // 提前 200px 触发，避免滚动到才加载
  document.querySelectorAll('img[data-src]').forEach(i => io.observe(i));
}
```

更老的浏览器（无 IntersectionObserver）兜底策略：直接加载全部图片，保证可用性优先。

**2. 防布局偏移（CLS）**：

- 始终写 `width`/`height` 属性或 CSS `aspect-ratio`，浏览器据此预留空间。
- 可用纯色/LQIP（低质量占位图）做视觉过渡。

**3. 边界与兜底**：

- **无 JS 场景**：`<noscript>` 内放正常 `<img src>`；因此懒加载图片的真实地址放 `data-src` 而非直接留空 `src`，避免搜索引擎和无 JS 用户拿不到图。
- **首屏图片不懒加载**：LCP 元素应 `loading="eager"` + `fetchpriority="high"`，懒加载首屏大图会直接拖垮 LCP。
- **加载失败**：监听 `error` 替换默认失败图并记录上报。
- **打印场景**：打印前把未加载图片的 `src` 补全（`beforeprint` 事件）。



**评分维度**：
- 方案完整（40%）：loading=lazy、Intersection Observer、降级
- 性能优化（30%）：占位图、避免布局偏移、unobserve
- 边界处理（30%）：错误处理、SEO、noscript 回退

**常见错误**：

- 把所有 `<img>`（含首屏 LCP 大图）都加 `loading="lazy"`，最大内容元素的加载被人为推迟，LCP 指标显著变差。
- 懒加载图不写 `width`/`height`，图片加载完成瞬间页面内容下移，CLS 超标。
- 为省流量把 `src` 直接留空只放 `data-src`，无 JS 环境和部分爬虫完全拿不到图片，SEO 与可访问性受损。


**口头回答版**：
> 现代浏览器优先用 img loading="lazy"，旧浏览器用 Intersection Observer。要预留占位尺寸、处理加载失败和 SEO 回退。

<a id="FB-03-CO-A-013"></a>
### FB-03-CO-A-013：requestIdleCallback 与 requestAnimationFrame 的区别

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：requestIdleCallback、requestAnimationFrame、调度、性能
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较两者的触发时机、用途和兼容性。

**参考答案**：

| 维度 | requestAnimationFrame (rAF) | requestIdleCallback (rIC) |
|------|------------------------------|----------------------------|
| 触发时机 | 每帧渲染前，与屏幕刷新率同步（通常 16.7ms 一次） | 浏览器帧与帧之间的空闲期，无空闲则**可能一直不执行** |
| 保证性 | 页面可见时基本保证每帧触发 | 不保证触发；可传 `{ timeout: 2000 }` 强制兜底执行 |
| 回调参数 | 高精度时间戳 | `IdleDeadline` 对象，`timeRemaining()` 告知本帧还剩多少空闲 |
| 典型用途 | 视觉更新：动画、滚动驱动效果、canvas 绘制 | 低优先级任务：日志上报、数据预取、非紧急计算分片 |
| 兼容性 | 全量支持 | Safari 长期不支持，需降级为 `setTimeout` |

rIC 的正确用法是**按剩余时间切片**：

```js
function workLoop(deadline) {
  while (deadline.timeRemaining() > 0 && tasks.length) {
    doUnitOfWork(tasks.shift());
  }
  if (tasks.length) requestIdleCallback(workLoop, { timeout: 1000 });
}
requestIdleCallback(workLoop);
```

关键认知：

- rIC 回调里**不要做 DOM 写操作**：回调发生在帧提交之后，此时修改样式会触发额外的样式/布局计算，直接吃掉下一帧预算；DOM 修改应记录下来放到 rAF 里做。
- rIC 空闲期通常很短（几毫秒到 50ms 上限），单位任务必须足够小。
- 页面持续繁忙时 rIC 可能长期不触发，重要任务必须配 `timeout` 参数。


**评分维度**：
- 触发时机（40%）：刷新同步 vs 空闲时段
- 适用场景（40%）：动画 vs 后台任务
- 兼容性（20%）：requestIdleCallback 缺失处理

**常见错误**：

- 在 rIC 回调里直接写 DOM/改样式，回调位于帧提交之后，触发的布局计算会顺延到下一帧预算里，造成掉帧。
- 把关键任务（如首屏数据上报）放进 rIC 且不设 `timeout`，页面繁忙时回调迟迟不执行，数据大量丢失。
- 没做兼容性处理直接在 Safari 使用 rIC，代码静默不执行——需降级为 `setTimeout(fn, 1)` 形式的分片。


**口头回答版**：
> rAF 用于与刷新同步的动画；requestIdleCallback 用于浏览器空闲时的低优先级任务。不要把耗时任务放进 rAF。

<a id="FB-03-CO-A-014"></a>
### FB-03-CO-A-014：浏览器标签页之间有哪些通信方式？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：跨标签通信、BroadcastChannel、Storage、SharedWorker
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举浏览器标签页间通信的方案，并说明各自的优缺点和限制。

**参考答案**：

同源标签页通信的主流方案对比：

| 方案 | 优点 | 缺点/限制 |
|------|------|-----------|
| **BroadcastChannel** | API 极简、双向实时、支持结构化克隆对象 | 仅限同源；IE 不支持；发消息的页面收不到自己的消息 |
| **localStorage + storage 事件** | 兼容性最好，天然持久化 | 只能传字符串（需 JSON 序列化）；`storage` 事件**只在其他标签页触发**，本页修改不触发；高频写入有同步 IO 开销 |
| **SharedWorker** | 多标签共享一个后台线程，可集中维护状态、做单例 WebSocket | Safari 支持反复（曾移除后恢复有限支持）；调试困难；需额外文件 |
| **Service Worker 中转** | 可离线、可做更复杂协调（如 SW 内维护状态广播给所有 clients） | 需 HTTPS；生命周期复杂，实现成本最高 |
| **postMessage + window.open 引用** | 跨源也能通信（需校验 origin） | 必须持有目标窗口引用，仅适合 opener/opened 关系 |

选型经验：

- 同源、现代浏览器、实时性要求高（登录态同步、主题切换、跨页通知）→ **BroadcastChannel**，配 storage 事件做旧浏览器降级。
- 需要"多标签只保留一个 WebSocket 连接"这类资源单例 → SharedWorker 或基于 localStorage 的选主（leader election）。
- 注意 BroadcastChannel/storage 都**只覆盖同源**，跨子域（a.x.com / b.x.com）不生效。

```js
const bc = new BroadcastChannel('app-sync');
bc.postMessage({ type: 'logout' });
bc.onmessage = (e) => { if (e.data.type === 'logout') doLogout(); };
```


**评分维度**：
- 方案覆盖（40%）：至少 3 种通信方式
- 优缺点（40%）：兼容性、性能、数据类型限制
- 场景选择（20%）：根据需求选择合适方案

**常见错误**：

- 以为 `localStorage` 的 `storage` 事件在写入的当前页面也会触发，把状态同步逻辑写成自发自收——该事件只在**其他**同源标签页触发。
- 跨子域场景直接用 BroadcastChannel，发现不通后排查不到原因：它要求完全同源（协议+域名+端口），不共享主域。
- 用 setInterval 轮询 localStorage 实现"实时"同步，引入秒级延迟和持续 IO，而 storage 事件本身就是推送式的。


**口头回答版**：
> 标签页通信可用 BroadcastChannel、localStorage storage 事件、SharedWorker 或 Service Worker。选择时需考虑兼容性、数据大小和实时性。

<a id="FB-03-PE-A-007"></a>
### FB-03-PE-A-007：什么是渲染阻塞资源？如何减少阻塞？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：渲染阻塞、关键渲染路径、CSS、JS
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释哪些资源会阻塞首次渲染，并给出减少阻塞的常用手段。

**参考答案**：

**渲染阻塞资源**指浏览器在拿到它们之前无法完成首次渲染（构建渲染树）的资源，主要有两类：

1. **CSS（阻塞渲染）**：渲染树的构建同时依赖 DOM 和 CSSOM，CSSOM 没构建完就不能进入布局/绘制。`<link rel="stylesheet">` 默认阻塞渲染（不带条件的、media 匹配的都算）。
2. **同步 JS（阻塞解析）**：HTML 解析器遇到普通 `<script>` 会暂停解析，先下载并执行脚本——因为脚本可能 `document.write` 或读取 DOM/CSSOM。它还**间接依赖 CSSOM**：脚本若在样式表之后，要等 CSS 加载完才能执行。

另外字体虽不阻塞渲染流程，但默认阻塞**文本绘制**（FOIT），也算广义首屏阻塞。

减少阻塞的手段：

- **JS**：`defer`（保序、DOMContentLoaded 前执行）、`async`（不保序、下载完即执行）、ES Module（默认 defer 行为）、非关键脚本动态 `import()`。
- **CSS**：内联首屏关键 CSS（Critical CSS，注意控制在 ~14KB 量级权衡缓存）、非关键 CSS 用 `media="print"` + onload 切换或 `rel="preload"` 异步化。
- **字体**：`font-display: swap` + `preload` 关键字体子集。
- **资源提示**：`<link rel="preconnect">` 提前建连，`preload` 提升关键资源优先级。
- **服务端**：缩短 TTFB、HTTP/2 多路复用、尽早 flush 首屏 HTML。

识别工具：Lighthouse 的 "Eliminate render-blocking resources" 审计、DevTools Performance 面板的渲染前长任务、Coverage 面板找未使用的 CSS/JS。



**评分维度**：
- 阻塞原因（40%）：CSSOM 与 JS 解析阻塞
- 优化手段（40%）：async/defer、关键 CSS、preload
- 优先级判断（20%）：如何识别关键资源

**常见错误**：

- 只把 JS 当阻塞资源，不知道 CSS 同样阻塞渲染——CSSOM 不完工，渲染树无法构建，首屏一直白屏。
- 给有依赖顺序的脚本都加 `async`，先下载完的先执行，依赖库还没加载业务代码就跑，直接报错；保序应用 `defer`。
- 为了消除阻塞把整站 CSS 全部内联进 HTML，HTML 体积膨胀且 CSS 失去缓存能力，后续每次导航都重复下载。


**口头回答版**：
> CSS 和同步 JS 是常见的渲染阻塞资源。优化方式包括 defer/async、内联关键 CSS、按需加载非关键资源。

<a id="FB-03-PE-A-008"></a>
### FB-03-PE-A-008：DNS 预解析和预连接对首屏有什么帮助？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：DNS 预解析、preconnect、prefetch、首屏优化
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 dns-prefetch、preconnect、prefetch、preload 的区别和适用场景。

**参考答案**：

四种资源提示（Resource Hints）的区别：

| 提示 | 做的事 | 优先级 | 适用场景 |
|------|--------|--------|----------|
| `dns-prefetch` | 只做 DNS 预解析（省 20-120ms） | 最低 | 确定要用但不关键的第三方域名，成本极低可放多个 |
| `preconnect` | DNS + TCP + TLS 全链路预建连（省 100-500ms，移动端更多） | 低 | 确定且**即将**使用的关键第三方源（CDN、字体、API 域） |
| `preload` | **高优先级**下载当前页面马上需要的资源 | 高 | 晚发现的关键资源：CSS 引用的字体/背景图、异步 chunk、LCP 图 |
| `prefetch` | **空闲时低优先级**预取下一导航可能要的资源 | 最低 | 预测用户下一步访问的页面/路由 chunk |

```html
<link rel="dns-prefetch" href="//analytics.example.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="font" type="font/woff2" href="/fonts/main.woff2" crossorigin>
<link rel="prefetch" href="/next-page.chunk.js">
```

首屏收益原理：把 DNS/TCP/TLS 这三个串行 RTT 从"资源被发现时"提前到"HTML 解析初期"，关键资源请求发出时连接已就绪，相当于砍掉连接建立的 1-3 个 RTT。

注意事项：

- `preconnect` 有真实成本（占用 socket、CPU 做 TLS），**只给 1-2 个确定会用的关键源**，闲置 10 秒左右浏览器会主动关闭，白忙一场。
- `preload` 必须带 `as` 属性；字体 preload 必须带 `crossorigin`（字体请求总是 CORS 模式），否则重复下载。
- `preload` 的是"浏览器自己发现太晚"的资源；`<head>` 里普通 script/css 再 preload 一遍属于浪费。


**评分维度**：
- 概念区分（50%）：四种 link rel 的触发时机和优先级
- 首屏收益（30%）：减少的耗时环节
- 滥用风险（20%）：preconnect 过多占用连接池

**常见错误**：

- 对所有第三方域名都写 `preconnect`，连接池被占满、TLS 握手浪费 CPU，闲置后连接被浏览器关闭，纯负优化。
- preload 字体时漏掉 `crossorigin` 属性，导致字体被下载两次（一次无 CORS 模式、一次 CORS 模式）。
- 把 prefetch 和 preload 混用：给"下一页才可能用"的资源用 preload，高优先级抢占了当前页关键资源的带宽。


**口头回答版**：
> dns-prefetch 提前解析域名，preconnect 提前建立连接，preload 预加载当前关键资源，prefetch 预取后续资源。合理配置能显著降低首屏关键路径耗时。

<a id="FB-03-CO-A-015"></a>
### FB-03-CO-A-015：浏览器存储方案对比：Cookie、localStorage、sessionStorage、IndexedDB

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：Cookie、localStorage、sessionStorage、IndexedDB、存储
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请从容量、生命周期、作用域、服务端携带等维度比较四种存储。

**参考答案**：

| 维度 | Cookie | localStorage | sessionStorage | IndexedDB |
|------|--------|--------------|----------------|-----------|
| 容量 | ~4KB | 5-10MB | 5-10MB | 数百 MB 级（受配额管理） |
| 生命周期 | 可设 Expires/Max-Age，默认会话级 | 持久，手动清除才失效 | 标签页会话级，**关闭标签页即清**（恢复会话除外） | 持久 |
| 作用域 | 按 domain+path，可共享给子域 | 同源共享 | 同源**且仅当前标签页**，复制的标签页会拷贝一份后各自独立 | 同源共享 |
| 随请求发送 | 每次同源请求自动携带（受 SameSite 约束） | 否 | 否 | 否 |
| 数据结构 | 字符串 | 字符串（需 JSON 序列化） | 字符串 | 结构化对象、Blob、索引、事务 |
| API 特性 | 同步、需自行解析 | 同步、阻塞主线程 | 同步 | **异步**、支持事务与索引查询 |
| 典型场景 | 身份凭证（配 HttpOnly）、跨子域共享小数据 | 用户偏好设置、草稿缓存 | 单标签页表单暂存、一次性流程状态 | 离线应用数据、大文件缓存、结构化查询 |

安全要点：

- 敏感凭证放 **HttpOnly + Secure + SameSite** 的 Cookie，让 JS 读不到，XSS 打不穿。
- **不要把 JWT/Token 放 localStorage**：任何同源脚本（含被注入的 XSS、恶意第三方 SDK）都能读取；若必须放，需评估 XSS 防线并配合 CSP、Trusted Types。
- localStorage 是同步 API，大数据量读写阻塞主线程；超过几百 KB 的缓存应考虑 IndexedDB。
- 隐私模式下各存储容量和可用性差异大（Safari 曾禁用），关键流程要写 try/catch 降级。


**评分维度**：
- 容量（25%）：各存储容量差异
- 生命周期（25%）：过期/会话/持久
- 作用域（25%）：同源/单标签
- 安全（25%）：服务端携带与 XSS 风险

**常见错误**：

- 把登录 JWT 存进 localStorage 图省事，一次 XSS 注入即可窃取凭证并长期有效，而 HttpOnly Cookie 天然免疫 JS 读取。
- 认为 sessionStorage "刷新就没了"或"同站标签页共享"——实际刷新保留、关闭标签页才清除，且其他标签页即使同源也读不到。
- 在 localStorage 里存数百 KB 的列表缓存并在启动时同步读取，主线程被 JSON.parse 阻塞，首屏白屏时间反而变长——这种规模该用 IndexedDB。


**口头回答版**：
> Cookie 小且自动携带，localStorage 持久大容量，sessionStorage 会话级，IndexedDB 适合结构化大数据。敏感数据应避免 localStorage。

<a id="FB-03-CO-A-016"></a>
### FB-03-CO-A-016：什么是关键渲染路径（CRP）？如何优化？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：CRP、关键渲染路径、首屏优化、性能
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述从 HTML/CSS/JS 到首帧的关键路径及优化手段。

**参考答案**：

**关键渲染路径（CRP）**是浏览器从收到 HTML 到把首个像素渲染上屏所必须经过的步骤序列：

1. 解析 HTML → 构建 DOM
2. 解析 CSS → 构建 CSSOM（CSS 是渲染阻塞资源）
3. 遇到同步 JS → 暂停解析、下载执行（JS 是解析阻塞资源，且可能等待 CSSOM）
4. DOM + CSSOM → 合成渲染树（不含 `display:none` 节点）
5. 布局（Layout）→ 绘制（Paint）→ 合成（Composite）上屏

CRP 的三个量化维度：**关键资源数量、关键资源总字节数、关键路径长度（往返次数）**，优化全部围绕这三者：

- **减数量**：非关键 JS 加 `defer`/`async`；非首屏 CSS 用 media 查询或异步加载；删除未使用的 CSS/JS（Coverage 面板）。
- **减体积**：minify、Gzip/Brotli、Tree Shaking、图片用 WebP/AVIF。
- **减往返**：内联关键 CSS（权衡缓存，控制在首包 14KB 思路内）、`preload` 晚发现的关键资源、`preconnect` 提前建连、HTTP/2 多路复用、SSR/SSG 直出首屏 HTML 砍掉客户端二次请求。
- **字体**：`font-display: swap` 防止 FOIT 拖住文本渲染。

度量闭环：用 Lighthouse / WebPageTest 看关键请求链（Critical Request Chains），用 FCP/LCP 验证优化收益，而不是凭感觉堆技巧。



**评分维度**：
- 路径阶段（40%）：DOM/CSSOM/渲染树/布局/绘制/合成
- 阻塞资源（30%）：CSS 和同步 JS
- 优化手段（30%）：内联关键 CSS、defer、preload

**常见错误**：

- 把首屏用到的所有资源都加 `preload`，优先级全被抬成高，带宽互相争抢，真正的关键资源反而更慢。
- 不知道 JS 会等待 CSSOM——样式表后面的同步脚本必须等 CSS 下载完才能执行，CSS 加载慢会连带阻塞 JS 与整个解析。
- 只说"JS 放底部、CSS 放头部"的口诀，遇到追问 `defer` 与底部放置的差异（下载时机更早、不阻塞解析）答不上来。


**口头回答版**：
> 关键渲染路径是浏览器生成首帧的步骤。优化重点是减少阻塞资源、内联关键 CSS、异步加载 JS 和预加载关键资源。

<a id="FB-03-CO-A-017"></a>
### FB-03-CO-A-017：浏览器资源加载优先级是如何确定的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：资源优先级、加载顺序、preload、浏览器
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明浏览器如何根据资源类型、位置和属性确定加载优先级。

**参考答案**：

浏览器（以 Chrome 为例）按**资源类型 + 文档位置 + 属性提示**计算五级优先级（Highest / High / Medium / Low / Lowest）：

默认规则（典型值）：

- **Highest**：`<head>` 中的 CSS、`<link rel="preload">`、首屏前的主体 HTML。
- **High**：`<head>` 中的同步脚本、字体（font-display 触发时）、首屏视口内图片。
- **Medium/Low**：`defer`/`async`/module 脚本（低优先级下载）、body 中后期的普通脚本。
- **Low/Lowest**：视口外图片、`prefetch` 的资源、媒体文件。

影响因素：

1. **文档位置**：解析器越早发现的资源越早请求；预加载扫描器（preload scanner）会在主解析器被脚本阻塞时提前扫描后续标签发起请求。
2. **脚本属性**：`defer`/`async`/`type="module"` 都会把脚本降到 Low。
3. **开发者提示**：
   - `<link rel="preload" as="...">`：把"晚发现"的关键资源提升到 Highest（典型：CSS 里引用的字体、背景图）。
   - `fetchpriority="high|low|auto"`：直接微调 `<img>`/`<script>`/`<link>` 的优先级，例如给 LCP 图加 `fetchpriority="high"`，给首屏轮播的后续图加 `low`。
   - `loading="lazy"`：视口外图片降为最低优先级并延迟请求。
4. **验证方式**：DevTools Network 面板的 Priority 列（需右键表头开启），可看初始优先级与最终优先级。

实践原则：优先级的核心是"**让关键资源先抢带宽**"——preload/fetchpriority 是稀缺手段，用多了等于没用。


**评分维度**：
- 类型（30%）：不同资源默认优先级
- 位置与属性（30%）：head、async、defer
- 优化提示（40%）：preload、preconnect、fetchpriority

**常见错误**：

- 给首屏 LCP 大图加 `loading="lazy"`，图片优先级降到最低且等布局后才请求，LCP 显著变差；应 `fetchpriority="high"` 且立即加载。
- 以为 `preload` 多多益善，把七八个资源都 preload，全部抬成 Highest 后互相抢带宽，首屏 CSS 反而变慢。
- 不知道 `fetchpriority` 的存在，需要提升图片优先级时只会 hack（如 preload 图片却不匹配 srcset），产生重复下载。


**口头回答版**：
> 浏览器根据资源类型、位置、async/defer、preload 等确定加载优先级。关键资源应优先加载，非关键资源延后。

<a id="FB-03-PE-A-009"></a>
### FB-03-PE-A-009：如何用 PerformanceObserver 采集性能指标？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：PerformanceObserver、Web Vitals、性能指标、RUM
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请写出用 PerformanceObserver 监听 LCP、CLS、INP 的代码片段。

**参考答案**：

`PerformanceObserver` 以**推送**方式订阅性能条目，替代轮询 `performance.getEntries()`。注意：不存在 `type: 'web-vitals'` 这种写法，每种指标要用规范定义的 entry type 分别订阅。

```js
// LCP：持续上报，取最后一条为准
new PerformanceObserver((list) => {
  const entries = list.getEntries();
  const last = entries[entries.length - 1];
  report('LCP', last.startTime);
}).observe({ type: 'largest-contentful-paint', buffered: true });

// CLS：累加非用户输入引起的布局偏移
let cls = 0;
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    if (!e.hadRecentInput) cls += e.value;
  }
  report('CLS', cls);
}).observe({ type: 'layout-shift', buffered: true });

// INP：event 类型条目，duration 即交互延迟
new PerformanceObserver((list) => {
  for (const e of list.getEntries()) {
    report('INP-candidate', e.duration); // 取分位数近似 INP
  }
}).observe({ type: 'event', durationThreshold: 16, buffered: true });
```

要点：

- `buffered: true`：注册时补发已经产生的历史条目。性能 SDK 往往异步加载，不加就丢首屏数据；`buffered` 只能配 `type`（单类型），不能与 `entryTypes` 数组混用。
- LCP 在用户交互后停止更新，取最后一条；CLS 要过滤 `hadRecentInput`（用户主动操作引起的偏移不算）；INP 需设 `durationThreshold` 降低噪音，最终值通常取 P98。
- 上报用 `navigator.sendBeacon` 并在 `visibilitychange`（hidden）时触发，避免页面关闭丢数据；生产环境直接用 `web-vitals` 库更稳。


**评分维度**：
- API 使用（40%）：PerformanceObserver 订阅 entry
- 指标类型（30%）：LCP/CLS/INP/FID
- RUM 上报（30%）：数据收集与发送

**常见错误**：

- 写出 `observer.observe({ type: 'web-vitals' })`——没有这个 entry type，浏览器直接抛 TypeError；LCP/CLS/event 必须分别订阅。
- 采集 CLS 时不过滤 `hadRecentInput`，用户点击展开折叠面板造成的正常位移也被计入，CLS 虚高误报。
- SDK 异步加载却不加 `buffered: true`，注册时刻之前的 LCP/FCP 条目全部丢失，首屏数据系统性偏小。


**口头回答版**：
> PerformanceObserver 异步订阅性能条目，适合采集 LCP、CLS、INP 等 Web Vitals 指标。

<a id="FB-03-CO-A-018"></a>
### FB-03-CO-A-018：浏览器的主要进程与线程模型是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：浏览器进程、渲染进程、GPU 进程、多进程
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Chrome 多进程架构中各进程的职责及渲染进程内的主要线程。

**参考答案**：

**进程层（Chrome 多进程架构）**：

- **Browser 进程**：浏览器外壳——地址栏、标签管理、导航决策、权限授予、协调其他进程。
- **Renderer 进程（渲染进程）**：跑页面——解析 HTML/CSS、执行 JS、布局、绘制记录。默认按标签页/站点分配，站点隔离（Site Isolation）下跨站 iframe 也会独立成进程；运行在沙箱中，无系统级权限。
- **GPU 进程**：接收各进程的绘制指令做硬件加速合成、光栅化输出到屏幕，独立于渲染进程以隔离 GPU 崩溃。
- **Network Service 进程**：网络栈独立成进程，负责请求收发、缓存、Cookie。
- **Utility/Plugin/Storage 等进程**：音视频解码、扩展、数据服务等按需创建。

**渲染进程内的线程**：

- **主线程**：JS 执行、样式计算、布局、生成绘制记录——JS 与渲染互斥，长 JS 直接卡帧。
- **合成器线程（Compositor）**：接主线程提交的图层树，切分 tile、调度光栅、合成帧；滚动/缩放等输入事件优先在这里处理。
- **光栅线程（Raster workers）**：把绘制记录转成位图。
- **Worker 线程**：Dedicated/Shared/Service Worker 各自独立线程。

协作一帧：主线程产出图层树与绘制记录 → commit 给合成器线程 → 分 tile 光栅化 → 合成器生成 compositor frame → GPU 进程上屏。主线程卡顿时，纯滚动仍可流畅（合成器线程自理），但需要主线程产新内容时就会卡。

收益与代价：崩溃隔离、安全沙箱、Spectre 类攻击缓解；代价是内存开销更大（每进程一份渲染基础设施）。


**评分维度**：
- 进程职责（50%）：Browser/Renderer/GPU/Network
- 渲染线程（30%）：主线程、合成器、光栅
- 优势（20%）：稳定性与安全隔离

**常见错误**：

- 认为"一个标签页 = 一个渲染进程"：同站多标签可共享进程，而站点隔离下一个标签页内的跨站 iframe 反而是独立进程。
- 把 GPU 进程说成"渲染进程的一部分"——它是独立进程，多个渲染进程共享同一个 GPU 进程。
- 认为输入事件都先过主线程：滚动/缩放在合成器线程命中测试后直接处理，只有注册了非 passive 监听器的区域才必须等主线程。


**口头回答版**：
> Chrome 采用多进程架构：Browser 管理 UI，Renderer 渲染网页，GPU 合成图形，Network 处理请求。渲染进程内有主线程、合成器线程等。
---
<a id="FB-03-CO-A-019"></a>
### FB-03-CO-A-019：Chrome Lighthouse 性能评分机制是怎样的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：Lighthouse、性能评分、指标权重、审计
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Lighthouse Performance Score 的计算方式和核心指标权重。

**参考答案**：

Lighthouse 性能分（Performance Score）是若干**实验室指标按权重合成的加权平均**（官方表述为对数正态分布映射后加权，不是简单算术平均），各指标先映射为 0-100 子分再加权汇总。以 Lighthouse 10+ 为例：

| 指标 | 权重 | 含义 |
|------|------|------|
| LCP | 25% | 最大内容绘制，加载体验 |
| TBT | 30% | 总阻塞时间，交互性（实验室环境下代替 INP/FID） |
| CLS | 25% | 累积布局偏移，视觉稳定性 |
| FCP | 10% | 首次内容绘制 |
| SI（Speed Index） | 10% | 可视内容填充速度 |

权重随版本调整（早期 TTI 占比较高，后移除；INP 取代 FID 成为现场数据核心），**引用权重必须说明版本**。

分数档位：90-100 绿（好）、50-89 橙（待改进）、0-49 红（差）。

关键认知：

- Lighthouse 是**实验室数据**：模拟节流（默认 4x CPU 降速 + Slow 4G），可复现、适合回归对比，但**不等于真实用户体验**。真实用户用 RUM（web-vitals 库上报的 p75 数据）衡量，Chrome UX Report (CrUX) 是 Google 搜索排名引用的口径。
- 实验室里没有真实输入，所以交互性用 **TBT** 近似；INP 只能在现场数据中获得。
- 单次跑分波动大，应跑多次取中位数，并保持环境一致。

落地建议：CI 里接 Lighthouse CI 做性能预算（budgets）回归；线上用 RUM 看 p75；两者结合，不拿实验室分数直接对外承诺体验。


**评分维度**：
- 指标（40%）：FCP/SI/LCP/TTI/TBT/CLS
- 加权几何平均（30%）：计算方式
- 应用（30%）：实验室数据与 RUM 结合

**常见错误**：

- 只报一个总分"我们 Lighthouse 95 分"，说不出 LCP/TBT/CLS 各是多少，也不知道权重随版本变化。
- 把实验室分数当真实用户体验：本地跑 Lighthouse 无节流满分，线上慢网用户 LCP 4 秒；CrUX/RUM 的 p75 才是体验真相。
- 以为 Lighthouse 能测 INP——实验室环境没有用户交互，交互性只能由 TBT 近似，INP 必须从现场数据获得。


**口头回答版**：
> Lighthouse 通过加权几何平均计算性能分，核心指标包括 FCP、LCP、CLS 等，应结合 RUM 数据评估。
---

## 深入题（13 道）{#proficient}

<a id="FB-03-CO-P-001"></a>
### FB-03-CO-P-001：详细描述浏览器渲染流水线中的分层（Layer）和光栅化（Raster）阶段。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：分层、光栅化、渲染流水线、GPU、Tiling
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请深入说明浏览器渲染流水线中“分层”与“光栅化”两个阶段的细节，包括它们的目的和输出。

**参考答案**：

**分层（Layerization）**：

绘制阶段之后，浏览器把渲染树按规则拆成多个**合成层（Compositing Layer）**，每层有自己的位图，可独立光栅化与变换。分层的目的：修改一个元素时只更新它所在的层，避免全页重排重绘。

被提升为独立合成层的典型条件：

- `transform`/`opacity`/`filter` 动画或过渡中；
- `will-change: transform/opacity` 显式提示；
- `position: fixed`（在滚动容器复杂时）；
- `<video>`、`<canvas>`、WebGL 内容；
- CSS `filter`、`backdrop-filter`、`mix-blend-mode`；
- 与已合成层发生重叠且无法安全合并时（层压缩失败的连锁提升）。

**光栅化（Rasterization）**：

把每个合成层的绘制记录（Display List / Paint Records）转换为位图的过程：

- 图层被切分为 **图块（Tile，通常 256×256）**，只光栅化可见区域及附近的图块，滚动时按需增量光栅化。
- 现代 Chrome 的光栅化在 **GPU 进程**通过 GPU Raster 完成（Skia 提交绘制指令到 GPU），早期或受限环境退回 CPU 软件光栅（光栅线程池）。
- 光栅完成的图块存入 GPU 内存的图块缓存，合成器线程拿图块组装 Draw Quad → 生成合成帧上屏。

**两者的关系与代价**：

- 分层决定"更新粒度"：层内任何像素变化都要整个层重新光栅化；分层决定"哪些变化只需合成"：合成器只重排已有位图，零光栅零绘制。
- **层不是免费的**：每层有内存开销（位图 + GPU 纹理），滥用 `will-change` 或无条件 `translateZ(0)` 会造成"层爆炸"（Layer Explosion），移动端尤其致命。
- 图块机制是滚动流畅的关键：合成器线程可先行合成已光栅化的图块，新进入视口的图块异步补齐（这就是快速滚动时偶现白块/棋盘格的原因）。


**评分维度**：
- 分层原因与规则（40%）
- 光栅化流程与图块机制（30%）
- CPU/GPU 分工与内存影响（20%）
- 两者关系（10%）

**常见错误**：

- 认为"Paint 完就直接上屏"：Paint 只生成绘制记录（Display List），光栅化是独立阶段，位图由 GPU 进程产出后经合成器组装才显示
- 认为图层越多越好：每层都占 GPU 纹理内存，几百个小层在低端机上直接爆显存，合成时间反而变长
- 滥用 `will-change` 或给所有元素加 `translateZ(0)` 强制提升：动画结束后不释放，持续占用显存，还可能导致文字渲染模糊（位图缩放）
- 不知道图块（Tile）机制：无法解释"快速滚动时出现白块再补上"的现象——那正是图块还没光栅化完成的可见证据


**延伸追问**：
- 什么是层爆炸（Layer Explosion）？如何避免？
- 为什么固定定位元素通常会被提升为独立图层？

**参考资源**：
- [Chromium - Compositing in Blink/WebCore](https://www.chromium.org/developers/design-documents/compositor-thread-architecture/)

**口头回答版**：
> 分层（Layerization）： - 在绘制之前，浏览器会根据一定规则将渲染树拆分为多个独立的合成层（Compositing Layers）。 - 每个图层可以独立绘制、独立更新，避免修改一个元素时重绘整个页面。 - 分层依据包括：transform、opacity、will-change、position: fixed、`<video>`/`<canvas>`、层叠重叠等。

---

<a id="FB-03-CO-P-002"></a>
### FB-03-CO-P-002：合成器线程（Compositor Thread）如何接收并处理输入事件？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：合成器线程、输入事件、命中测试、事件路由
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器合成器线程在输入事件处理中的角色，以及它如何将事件路由到主线程。

**参考答案**：

输入事件的处理路径：

```
OS → Browser 进程（统一接收） → 按命中坐标路由到对应 Renderer 进程 → 合成器线程
```

合成器线程拿到事件后的处理流程：

**1. 命中测试（Hit Test）**：

- 合成器线程先用自己持有的图层树副本做快速命中测试，判断事件落在哪个区域——这一步**不需要主线程**。
- 关键是判断命中区域属于哪类：
  - **快速滚动区域（Fast Scrollable Region）**：该区域没有会 `preventDefault` 的非 passive 监听器，合成器线程直接平移图层出帧，滚动丝般顺滑。
  - **非快速滚动区域（Non-fast Scrollable Region）**：注册了非 passive 的 `wheel`/`touchstart`/`touchmove` 监听器的区域，事件必须发给主线程执行 JS 后才能决定滚动。

**2. 事件路由到主线程**：

- 需要 JS 处理的事件（点击、输入、非 passive 触摸）进入主线程任务队列，等主线程空闲时执行。
- 主线程做一次精确命中测试（考虑 CSS 变换、`pointer-events`、重叠层级），然后按捕获→目标→冒泡派发到 DOM。

**3. 高频事件的合并（Event Coalescing）**：

- `mousemove`/`pointermove`/`wheel` 等高频事件，浏览器会把多次位移合并成一个事件，在下一帧渲染前派发一次，避免一帧内跑多次监听器。
- 需要逐点轨迹的场景（如画板）可用 `event.getCoalescedEvents()` 取回被合并的点。

**优化启示**：

- 滚动容器上的触摸/滚轮监听一律加 `{ passive: true }`（Chrome 对 `touchstart`/`touchmove` 在 window/document 上已默认 passive），让滚动留在合成器线程。
- `passive: true` 的监听器里调用 `preventDefault()` 会被忽略并报警告。
- 长任务阻塞主线程时，点击事件排队等待——这正是 INP 变差的机制：输入延迟 = 事件等待主线程的时间。


**评分维度**：
- 命中测试理解（30%）
- 合成器与主线程分工（40%）
- 被动监听器与事件合并（30%）

**常见错误**：

- 认为所有输入事件都先过主线程：滚动/缩放在快速滚动区域完全由合成器线程处理，主线程卡住时页面依然能滚
- 在 `touchmove` 里 `preventDefault()` 想禁掉页面滚动，但监听是 passive 的（Chrome 对 window 级触摸监听默认 passive），调用被忽略，滚动照发
- 不知道非快速滚动区域的存在：给一个全屏遮罩 `div` 绑了普通 `wheel` 监听，整个页面的滚动都被迫等主线程，滚动掉帧却找不到原因
- 在 `mousemove` 里直接更新 UI 而不做节流/合并感知：一帧内浏览器本可合并成一次派发，自行用 `getCoalescedEvents()` 之外的方式取点还会丢轨迹精度


**延伸追问**：
- `passive: true` 对 `preventDefault()` 有什么影响？
- 什么是输入延迟（Input Delay）？它与主线程繁忙程度有什么关系？

**参考资源**：
- [web.dev - Compositor-Only Properties](https://web.dev/animations-guide/)

**口头回答版**：
> 输入事件从操作系统传递给浏览器进程，再转发给对应的渲染进程。 合成器线程首先接收输入事件。 命中测试（Hit Test）：合成器线程根据图层树（Layer Tree）和可见区域，判断事件命中的目标元素。 判断是否可独立处理：

---

<a id="FB-03-PE-P-001"></a>
### FB-03-PE-P-001：为什么 transform 和 opacity 动画通常比 top/left 动画性能更好？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：transform、opacity、动画性能、合成、布局
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从浏览器渲染机制角度解释，为什么使用 `transform` 和 `opacity` 做动画通常比 `top`/`left` 性能更好。

**参考答案**：

核心原因：`transform`/`opacity` 是**合成器属性（Compositor-only）**，满足条件时动画的每一帧只在合成阶段更新，完全跳过布局（Layout）与绘制（Paint）。

逐帧对比两种动画在渲染流水线上的路径：

**`top`/`left` 动画（每帧走全流水线）**：

```
JS 改 top → Style → Layout（几何变了，重排）→ Paint（像素重绘）
→ 光栅化 → Composite → 上屏
```

- 每帧都在主线程做 Layout + Paint + 光栅化，CPU 密集；
- 主线程一忙（有其他 JS），帧节奏就被拖垮，掉帧卡顿。

**`transform`/`opacity` 动画（前提：元素已被提升为合成层）**：

```
JS/WAA 改 transform → 合成器线程调整该层的变换矩阵/透明度 → Composite → 上屏
```

- 布局和绘制在动画开始时只跑一次，之后每帧合成器线程只需对已光栅化的位图做矩阵运算（GPU 擅长的仿射变换/混合）；
- 更进一步：`transform`/`opacity` 动画可声明为**合成器动画**（CSS transition/animation 或 WAAPI），完全跑在合成器线程，主线程被长任务占满时动画依然 60fps。

关键前提与陷阱：

- 元素必须先被提升为合成层（动画本身、`will-change: transform`、`translateZ(0)` 等可触发）；**若未提升，transform 动画同样每帧触发绘制**，只是跳过了布局，收益打折。
- 层提升有代价：每层占 GPU 纹理内存，动画结束应及时移除 `will-change`，移动端尤其要防"层爆炸"。
- 只适用于纯视觉变换：宽度、高度、位置布局语义变化（影响文档流）无法用 transform 替代——虽然可以用 `scale` 模拟缩放，但会导致内容模糊或交互区域错位。
- 经验法则：**位移用 `translate`，缩放用 `scale`，淡入淡出用 `opacity`，几何布局类变化尽量在动画开始/结束时一次性完成**。

验证方式：DevTools → Rendering → 勾选 "Frame Rendering Stats" 看掉帧，Layers 面板确认元素是否已提升，Performance 面板看动画帧是否还有紫色 Layout/绿色 Paint 块。


**评分维度**：
- 触发渲染阶段差异（60%）
- 合成层作用（20%）
- 实践注意事项（20%）

**常见错误**：

- 认为 `transform` 动画"绝对"不触发绘制：元素未被提升为合成层时，每帧仍会 Paint；提升与否要用 Layers 面板实测，不能想当然
- 给全列表几百个元素都加 `will-change: transform` 预备动画：每层都是一份 GPU 纹理，低端机显存爆掉，页面比不优化还卡
- 用 `transform: scale()` 模拟宽度动画后忽略副作用：文字随位图缩放变模糊，子元素的 hover 热区与视觉不一致
- 不知道合成器动画的存在：在主线程用 JS 逐帧改 transform（rAF 驱动），主线程一忙动画照样卡；应改用 CSS transition 或 WAAPI 让动画跑在合成器线程


**延伸追问**：
- 如何验证一个动画实际触发了哪些渲染阶段？
- 使用 `translate3d(0,0,0)` 为什么能开启硬件加速？

**参考资源**：
- [Google Web Fundamentals - Animations](https://developers.google.com/web/fundamentals/design-and-ux/animations)

**口头回答版**：
> transform 和 opacity 动画性能更高的核心原因是它们可以在合成阶段由 GPU 直接处理，跳过布局与绘制。 - top/left 动画：每一帧都会改变元素几何位置，触发重排（Reflow），随后触发重绘（Repaint），最后合成。 CPU 密集型，容易掉帧。 - transform/opacity 动画：如果元素已提升为独立合成层，浏览器只需在每帧调整图层的变换矩阵或透明度，直接由 GPU 合成。

---

<a id="FB-03-CO-P-003"></a>
### FB-03-CO-P-003：浏览器如何处理 JavaScript 执行对渲染和输入响应的影响？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：主线程、长任务、输入延迟、调度
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 JavaScript 执行为什么会阻塞渲染和输入响应，并给出缓解方案。

**参考答案**：

**为什么 JS 会阻塞渲染与输入**：

渲染进程的主线程是**单线程事件循环**，同一时刻只做一件事，它要串行处理：

- JavaScript 执行（包括事件回调、Promise 微任务）
- 样式计算（Style / Recalc）
- 布局（Layout）
- 绘制记录生成（Paint）
- 输入事件派发、滚动帧更新（渲染帧也是主线程上的任务）

由于 JS 可以读写 DOM 和样式，浏览器无法与 JS 并行做样式/布局——必须等当前 JS 任务执行完，才能进入渲染帧；同理，JS 执行期间到达的点击、键盘事件只能在任务队列里排队。**一个 500ms 的同步 JS 任务 = 500ms 内页面完全冻结：不渲染、不响应输入**（这就是 INP/FID 恶化的直接原因）。

**缓解方案（按优先级）**：

1. **拆分长任务**：超过 50ms 的任务切成小片，片间主动让出主线程：

```js
// scheduler.yield()（Chrome 129+）让出后保持任务优先级，优于 setTimeout(0)
async function processAll(items) {
  for (const item of items) {
    doWork(item);
    if (navigator.scheduling?.isInputPending?.() ) {
      await scheduler.yield(); // 有输入等待时立刻让出
    }
  }
}
// 降级：await new Promise(r => setTimeout(r, 0));
```

2. **移出主线程**：计算密集型任务（解析、加解密、大数据处理）放 Web Worker，结果经 `postMessage` 回传。
3. **视觉更新收拢到 rAF**：DOM 读写分离，避免在循环中交替读写布局属性（强制同步布局 / Layout Thrashing）。
4. **减少首屏 JS 量**：代码分割、动态 `import()`、移除未用代码（Coverage 面板审计）、延迟第三方脚本。
5. **调度优先级**：`scheduler.postTask(cb, { priority: 'user-blocking' | 'user-visible' | 'background' })` 显式声明任务优先级（Chrome 94+）。
6. **输入响应优先**：交互回调里只做最小必要更新（如立刻给视觉反馈），重活 `setTimeout` 推后。

**检测**：PerformanceObserver 订阅 `longtask`；DevTools Performance 面板找红色三角的长任务块；RUM 上报 INP。


**评分维度**：
- 主线程竞争模型（40%）
- 长任务对渲染/输入的影响（30%）
- 缓解方案完整性（30%）

**常见错误**：

- 认为 JS 和渲染是并行线程：两者同处主线程事件循环，JS 跑的时候渲染必然暂停，这是机制不是"优化没做好"
- 只会背"放 Web Worker"：Worker 无法操作 DOM，且 `postMessage` 有序列化成本；DOM 密集的长任务（如一次性渲染十万行）要靠虚拟列表/分片渲染，不是 Worker
- 以为把代码塞进 rAF 就"不阻塞了"：rAF 回调本身跑在主线程渲染帧内，回调超过帧预算照样掉帧；rAF 解决的是时机对齐，不是耗时
- 拆分任务用递归 `setTimeout(0)` 却不判断是否有输入等待：该让出时没让出，输入响应依然慢；`isInputPending()` / `scheduler.yield()` 才是按需让出


**延伸追问**：
- 什么是 INP（Interaction to Next Paint）？
- 如何检测页面中的长任务？

**参考资源**：
- [web.dev - Optimize Long Tasks](https://web.dev/optimize-long-tasks/)

**口头回答版**：
> 浏览器的主线程需要同时处理： - JavaScript 执行 - DOM/CSSOM 构建 - 样式计算（Style）

---

<a id="FB-03-SE-P-001"></a>
### FB-03-SE-P-001：Content Security Policy（CSP）如何限制 XSS 攻击？有哪些常用指令？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：CSP、XSS、安全头、script-src、nonce
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 CSP 的防御 XSS 的原理，并列举常用指令。

**参考答案**：

**防御原理**：CSP 通过响应头 `Content-Security-Policy` 声明一份白名单，浏览器据此**在执行层**拦截资源——即使攻击者成功把 `<script>` 注进 HTML，只要该脚本的来源（或内联脚本本身）不在白名单中，浏览器就拒绝执行。它把 XSS 从"注入即执行"变成"注入了也跑不起来"，是纵深防御的第二道闸门（第一道是输出转义）。

**常用指令**：

```
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'nonce-r4nd0m' 'strict-dynamic';
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  connect-src 'self' https://api.example.com;
  frame-ancestors 'none';
  base-uri 'self';
  object-src 'none';
  report-uri /csp-report
```

- `default-src`：未单独声明的资源类型的兜底策略。
- `script-src`：JS 来源白名单；`'nonce-xxx'` 允许带匹配 nonce 的内联脚本，`'sha256-...'` 按哈希放行特定内联块。
- `strict-dynamic`（CSP3）：信任由已授权脚本动态加载的脚本（如 webpack 的 chunk），同时**忽略主机白名单**——解决现代构建产物下维护白名单的难题。
- `connect-src`：限制 `fetch`/`XHR`/`WebSocket`，堵住数据外发通道。
- `frame-ancestors`：谁可以 iframe 嵌我（替代 `X-Frame-Options`，防点击劫持）。
- `object-src 'none'`：禁掉 Flash 等插件；`base-uri 'self'` 防 `<base>` 劫持相对路径。
- `report-uri` / `report-to`：违规上报地址，用于灰度与监控。

**部署实践**：

1. 先上 `Content-Security-Policy-Report-Only` 只上报不拦截，收集真实违规，调优后再切换为强制模式。
2. **杜绝 `'unsafe-inline'` / `'unsafe-eval'`**：前者让注入的内联脚本直接可执行，CSP 形同虚设；必须内联的脚本用 nonce 或 hash 精确放行。
3. nonce 必须每次响应随机生成、不可预测；硬编码 nonce 等于没设。
4. 第三方 CDN 脚本配合 SRI（`integrity="sha384-..."`）校验内容完整性。
5. CSP 不能替代输出转义、HttpOnly Cookie 等基础防护，也不防 SQL 注入（那是服务端问题）。


**评分维度**：
- CSP 防御原理（40%）
- 常用指令掌握（40%）
- 部署实践（20%）

**常见错误**：

- 配了 `script-src 'unsafe-inline'` 就以为"开了 CSP 就安全了"：注入的 `<script>alert(1)</script>` 照样执行，这是最普遍的自欺欺人式配置
- nonce 写死或在客户端生成：攻击者读出 nonce 后给自己的注入脚本也加上，白名单被穿透；nonce 必须服务端每次响应随机生成
- 直接全量强制启用而不走 Report-Only 灰度：线上大量正常资源被拦，页面白屏、功能瘫痪
- 以为 CSP 能防所有 XSS：它防不了 DOM 型 XSS 中"合法脚本读脏数据"的情况（如已白名单的 JS 库把用户输入 `innerHTML`），输出转义和数据消毒仍是第一道防线


**延伸追问**：
- `nonce` 和 `hash` 有什么区别？如何生成安全的 nonce？
- CSP 与 Trusted Types 如何配合使用？

**参考资源**：
- [MDN - Content Security Policy](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CSP)

**口头回答版**：
> CSP 通过响应头 Content-Security-Policy 告诉浏览器哪些来源的资源可以加载和执行，从而限制攻击者注入的恶意脚本运行。 - default-src：所有资源的默认策略。 - script-src：允许加载 JS 的来源，可配合 'nonce-xxx' 或 'sha256-xxx' 允许特定内联脚本。 - style-src：允许加载 CSS 的来源。

---

<a id="FB-03-CO-P-004"></a>
### FB-03-CO-P-004：浏览器的内存管理机制是怎样的？前端常见的内存泄漏有哪些？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：内存管理、V8、垃圾回收、内存泄漏
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请简述浏览器中 JavaScript 的内存管理机制，并列举前端常见的内存泄漏场景。

**参考答案**：

**V8 内存管理机制（分代垃圾回收）**：

- **新生代（New Space）**：存活时间短的对象，容量小（几 MB ~ 几十 MB），用 **Scavenge（半空间复制）** 算法：From/To 两空间对换复制存活对象，速度快、频率高。
- **老生代（Old Space）**：新生代中熬过两次 GC 的对象晋升到这里，用 **Mark-Sweep（标记清除）+ Mark-Compact（标记整理）**：从 GC Roots（全局对象、当前调用栈）出发标记可达对象，清除不可达的，必要时整理碎片。
- 现代 V8 采用**增量标记 + 惰性清理 + 并发/并行 GC**，把 GC 停顿切片，减少对主线程的卡顿影响。
- 关键认知：GC 基于**可达性**而非"是否还在用"——只要存在从根出发的引用链，对象就永不回收。内存泄漏的本质就是"意外的长引用链"。

**前端常见泄漏场景**：

1. **分离的 DOM 节点（Detached DOM）**：JS 变量持有已从文档树移除的节点引用，整棵子树无法回收（常见于缓存了列表项元素的组件）。
2. **未解绑的事件监听**：`addEventListener` 后未 `removeEventListener`，DOM 删了监听器还挂着闭包引用。
3. **定时器未清除**：`setInterval` 回调闭包持有外部变量，路由切换后定时器还在跑。
4. **闭包意外持有大对象**：函数返回的闭包引用了外层大对象（经典案例：`theThing` 循环引用数组）。
5. **无界缓存**：`Map`/`{}` 当缓存用但不设淘汰策略，只增不减（应用 `WeakMap` 或 LRU）。
6. **console.log 大对象**：DevTools 打开时会保留打印对象的引用供展开查看。
7. **SPA 路由切换**：旧页面的全局订阅（EventBus、WebSocket、RxJS Subscription）未释放。

**排查方法**：

- Chrome DevTools Memory 面板：拍 **Heap Snapshot**，对比操作前后两份快照，按 Retained Size 排序找 Detached DOM 和异常增长的对象；**Allocation Timeline** 看分配来源。
- Performance 面板勾选 Memory：观察 JS Heap 曲线是否"只涨不降"（锯齿底部持续抬升 = 泄漏）。
- 用 `WeakRef`/`FinalizationRegistry` 可观测对象是否被回收（调试场景）。

**预防**：组件卸载统一清理（React `useEffect` 返回清理函数）；缓存用 `WeakMap`（键回收时值自动释放）；定时器/订阅/监听器纳入统一的生命周期管理。


**评分维度**：
- GC 基本原理（30%）
- 泄漏场景列举（40%）
- 排查工具与方法（30%）

**常见错误**：

- 认为"JS 有 GC 就不会内存泄漏"：GC 只回收不可达对象，泄漏恰恰来自代码自己维持的可达引用（闭包、定时器、全局缓存），GC 帮不上忙
- 把"内存占用高"等同于泄漏：堆高可能是正常的缓存或大列表；判定泄漏要看**操作-回收循环后内存是否阶梯式抬升且不回落**
- 排查时只拍一份 Heap Snapshot 瞪眼看：正确姿势是"操作前快照 → 反复执行可疑操作 → 强制 GC → 再拍快照"做 diff，单份快照无法区分正常对象和泄漏对象
- 用 `Map` 存以 DOM 节点为键的元数据：节点删除后 Map 仍持有键，永远泄漏；这个场景正是 `WeakMap` 的设计目的


**延伸追问**：
- `WeakMap` 和 `WeakSet` 为什么能帮助避免内存泄漏？
- 单页应用路由切换时容易出现哪些泄漏？

**参考资源**：
- [MDN - Memory Management](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 浏览器中的 JS 主要由 V8 引擎执行，采用分代垃圾回收机制： - 新生代（New Space）：存放生命周期短的对象，使用 Scavenge 算法（复制式回收）。 - 老生代（Old Space）：存放生命周期长的对象，使用 Mark-Sweep-Compact 算法。 - 垃圾回收器会标记不可达对象并回收其内存，但回收不是实时的。

---

<a id="FB-03-CO-P-005"></a>
### FB-03-CO-P-005：Service Worker 的缓存更新策略与“activate”陷阱如何解决？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：Service Worker、缓存更新、skipWaiting、activate
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Service Worker 安装新版本时的缓存更新流程，并解释如何规避“activate”陷阱。

**参考答案**：

**SW 更新流程**：

1. 页面加载时浏览器每 24h 或导航时重新请求 SW 脚本（受 `updateViaCache` 控制），与现有 SW **逐字节对比**，有差异即判定为新版。
2. 新版 SW 下载并触发 `install` 事件——通常在此预缓存新静态资源：

```js
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open('v2').then(c => c.addAll(NEW_ASSETS)));
});
```

3. `install` 成功后新版进入 **waiting** 状态：默认要等**所有被旧 SW 控制的页面关闭**后才激活——这就是"activate 陷阱"的根源。
4. `activate` 事件中清理旧缓存、迁移 IndexedDB：

```js
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== 'v2').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
```

**为什么 waiting 是陷阱**：

- 用户长时间不关标签（桌面用户几天不关页很常见），新 SW 永远等不到激活，用户一直跑旧代码；
- 多标签页场景下，只要还有一个旧标签开着，新 SW 就卡住；
- 更隐蔽的坑：SW 脚本自身被 HTTP 强缓存缓存住，浏览器拿到的永远是旧脚本，连"发现新版"这步都发生不了——**SW 脚本必须 `Cache-Control: no-cache` 或配 `updateViaCache: 'none'`**。

**解决方案**：

1. **`skipWaiting()` + `clients.claim()`**：`install` 中调 `self.skipWaiting()` 跳过等待，`activate` 中 `clients.claim()` 立即接管所有页面。
   - 代价：同一页面生命周期内，前半段资源来自旧 SW/旧缓存，后半段被新 SW 接管，**前后版本不一致可能拿到不配套的 HTML/JS/CSS**。
2. **配合版本化资源消除不一致**：构建时静态资源文件名带内容 hash，新旧资源并存于 CDN，`activate` 只清旧 Cache Storage 中不再需要的条目——这是 skipWaiting 能安全使用的前提。
3. **提示用户刷新（推荐的企业级方案）**：页面监听 `registration.onupdatefound` / `controllerchange`，发现新版就绪后弹"发现新版本，点击刷新"，用户确认后 `location.reload()`；可配合 `postMessage` 通知 waiting 中的 SW 执行 `skipWaiting()`。
4. **多标签协调**：`controllerchange` 触发后自动 reload 第一个标签，其余标签监听 `storage`/BroadcastChannel 同步刷新。


**评分维度**：
- 更新流程完整性（40%）
- waiting 原因与风险（30%）
- 解决方案合理性（30%）

**常见错误**：

- 以为部署新 SW 后用户刷新就生效：不 `skipWaiting` 时，已打开页面的用户要**关掉所有标签再重开**才激活新版，"刷新两次才看到新功能"就是这个机制
- SW 脚本文件被 CDN/Nginx 配了长缓存：浏览器永远拿到旧 SW 脚本，更新检测形同虚设；SW 脚本自身必须可频繁校验
- 无脑 `skipWaiting()` 而资源不带 hash：页面 HTML 是旧的、新 SW 却给它注入了新版 chunk，版本错配直接白屏
- `activate` 里不清旧缓存：Cache Storage 按版本越积越多，移动端撑满配额后新缓存写入失败，SW 反而成了故障源


**延伸追问**：
- 如何设计 SW 更新失败的回滚策略？
- 多个标签页如何同步 SW 更新状态？

**参考资源**：
- [Google - The Service Worker Lifecycle](https://developers.google.com/web/fundamentals/primers/service-workers/lifecycle)

**口头回答版**：
> Service Worker 更新流程： 浏览器检测到 SW 脚本字节变化，开始下载新版 SW。 新版 SW 触发 install 事件，可预缓存新资源。 install 成功后，新版 SW 进入 waiting 状态，等待旧版 SW 控制的所有页面关闭。

---

<a id="FB-03-CO-P-006"></a>
### FB-03-CO-P-006：跨域资源共享中，Credentials 与 CORS 响应头如何配合？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：CORS、Credentials、Cookie、跨域安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明在 CORS 请求中携带 Cookie 时，前端与后端需要如何配合配置。

**参考答案**：

跨域请求携带 Cookie 需要**前端、后端、Cookie 属性三方同时满足**，缺一即失败：

**1. 前端显式声明携带凭证**：

```js
// fetch（默认 credentials: 'same-origin'，跨域必须显式 'include'）
fetch('https://api.example.com/user', { credentials: 'include' });

// XHR
const xhr = new XMLHttpRequest();
xhr.withCredentials = true;
xhr.open('GET', 'https://api.example.com/user');
```

`credentials` 三档：`'omit'`（从不携带）、`'same-origin'`（默认，仅同源）、`'include'`（跨域也携带）。

**2. 后端响应头精确配合**：

```
Access-Control-Allow-Credentials: true
Access-Control-Allow-Origin: https://app.example.com   ← 必须是具体源，不能是 *
```

- 带凭证的请求中 `Access-Control-Allow-Origin: *` 会被浏览器**直接拒绝**（安全规范强制：通配符不允许与凭证共用）。
- 同理，`Access-Control-Allow-Headers` / `Access-Control-Allow-Methods` 在带凭证时也不能用 `*`（旧规范），需显式列出。

**3. Cookie 自身属性允许跨站发送**：

- `SameSite=Lax`（现代浏览器默认）：只在顶级导航 GET 时携带，**跨域 AJAX 一律不带**；
- `SameSite=Strict`：任何跨站场景都不带；
- `SameSite=None`：允许跨站携带，但**必须同时设置 `Secure`**（仅 HTTPS），否则浏览器拒绝写入该 Cookie。

**4. 预检请求（Preflight）**：带凭证的非简单请求（如自定义头、JSON POST）会先发 `OPTIONS` 预检；预检本身**不携带 Cookie**，但响应必须包含 `Access-Control-Allow-Credentials: true`，否则实际请求不会发出。

安全视角：这套设计的目的是防止恶意站点借用户浏览器"借用"其登录态；配合 CSRF Token 才能完整防 CSRF——CORS 只挡跨域读响应，不挡表单类跨站写请求。


**评分维度**：
- credentials 模式（40%）
- 响应头配置（40%）
- Cookie 属性影响（20%）

**常见错误**：

- 带凭证时后端图省事返回 `Access-Control-Allow-Origin: *`：浏览器直接报错拦截，这是规范硬性规定，不是浏览器 bug
- 前端设了 `credentials: 'include'`，后端漏了 `Access-Control-Allow-Credentials: true`：Cookie 发出去了但响应被浏览器拦截，前端拿到的是网络错误而非业务数据
- Cookie 设了 `SameSite=None` 却忘了 `Secure`：Chrome 直接拒绝存储该 Cookie，表现为"登录态莫名其妙写不进去"
- 不知道 `SameSite=Lax` 默认值的影响：Chrome 80+ 未显式声明 SameSite 的 Cookie 按 Lax 处理，跨域 AJAX 不带 Cookie，升级浏览器后"登录态突然丢了"


**延伸追问**：
- `credentials: 'same-origin'` 和 `'include'` 有什么区别？
- 跨域请求默认是否携带 Cookie？

**参考资源**：
- [MDN - CORS with credentials](https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch#%E5%8F%91%E9%80%81%E5%B8%A6%E5%87%AD%E8%AF%81%E7%9A%84%E8%AF%B7%E6%B1%82)

**口头回答版**：
> 要在跨域请求中携带 Cookie，需要同时满足以下条件： 前端设置 credentials： - fetch：fetch(url, { credentials: 'include' }) - XMLHttpRequest：xhr.withCredentials = true

---

<a id="FB-03-PE-P-002"></a>
### FB-03-PE-P-002：长任务（Long Tasks）如何影响性能？如何检测和拆分？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：长任务、主线程、PerformanceObserver、yield
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是长任务？它如何影响用户体验？如何检测并拆分长任务？

**参考答案**：

**定义**：长任务（Long Task）是占用主线程**超过 50ms** 的连续任务。50ms 的依据：60fps 下帧预算 16.7ms，加上输入响应的感知阈值（RAIL 模型中响应要在 100ms 内），任务超过 50ms 就可能让用户察觉卡顿。

**影响**：长任务期间主线程无法处理渲染帧和输入事件——

- **输入延迟**：用户点击后要等长任务结束回调才执行，INP/FID 恶化；
- **掉帧**：动画帧被挤掉，滚动、过渡卡顿；
- **页面假死**：极端长任务（秒级）让页面完全无响应。

**检测**：

```js
new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    // attribution 可定位到具体的脚本/容器（跨域 iframe 内任务归因有限）
    console.warn('Long Task:', entry.duration.toFixed(1) + 'ms',
      entry.attribution?.[0]?.containerSrc);
  }
}).observe({ type: 'longtask', buffered: true });
```

实验室环境用 DevTools Performance 面板：火焰图中标红三角的块就是长任务；TBT（Total Blocking Time）= 所有长任务超过 50ms 部分的总和。

**拆分方案**：

1. **任务切片 + 让出主线程**：

```js
async function processChunk(items, chunkFn) {
  for (let i = 0; i < items.length; i++) {
    chunkFn(items[i]);
    // 有输入等待时优先让出；否则每处理一批也让出一次
    if (navigator.scheduling?.isInputPending?.() || i % 50 === 0) {
      await scheduler.yield(); // Chrome 129+，保持任务队列位置
      // 降级：await new Promise(r => setTimeout(r, 0));
    }
  }
}
```

2. **Web Worker**：计算密集任务整体移出主线程（解析、加解密、图像处理）。
3. **`scheduler.postTask()` 分级调度**：`priority: 'user-blocking' | 'user-visible' | 'background'`，让浏览器按优先级排队。
4. **`requestIdleCallback`**：低优先级任务利用空闲时段，需 `timeout` 兜底 + Safari 兼容性处理。
5. **源头减量**：虚拟列表减少一次性 DOM 量；代码分割减少首屏 JS 解析编译耗时（脚本解析编译本身就是长任务大户）。

**注意**：`setTimeout(fn, 0)` 让出后任务进宏任务队列尾部，可能被其他任务插队；`scheduler.yield()` 让出后回到队首前部，连续性更好。


**评分维度**：
- 长任务定义与影响（40%）
- 检测方法（20%）
- 拆分与优化方案（40%）

**常见错误**：

- 拆任务只在循环末尾让出一次：一个 800ms 的循环只在最后 `setTimeout`，等于没拆；必须在循环内定期让出
- 用 `Promise.resolve().then()` 当让出手段：微任务不会让出主线程，渲染和输入都要等整串微任务清空；让出必须用宏任务（setTimeout/yield）
- 只看总 CPU 时间不看单次任务时长：10 个 40ms 任务对交互无害，1 个 400ms 任务直接卡死输入——长任务看的是**单段连续时长**是否破 50ms
- 把长任务全甩给 Web Worker 后才发现要操作 DOM：Worker 无 DOM 访问权，DOM 密集的长任务（如十万行列表渲染）要靠虚拟列表/分片渲染解决


**延伸追问**：
- Total Blocking Time（TBT）与长任务有什么关系？
- 主线程让出后，微任务会在什么时候执行？

**参考资源**：
- [web.dev - Long Tasks](https://web.dev/long-tasks-devtools/)

**口头回答版**：
> 长任务（Long Task）是指占用主线程超过 50ms 的任务。 由于主线程还需要处理用户输入、样式计算、布局和绘制，长任务会导致： - 输入响应延迟（FID/INP 变差） 任务切片：将大循环拆分为多个小任务，每次处理固定数量后让出主线程。

---

<a id="FB-03-CO-P-007"></a>
### FB-03-CO-P-007：浏览器 DNS 解析、TCP 连接和 TLS 握手过程如何优化？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：DNS、TCP、TLS、连接优化、资源提示
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器建立网络连接的过程，并给出前端可做的优化手段。

**参考答案**：

**建立连接的完整过程与耗时构成**：

1. **DNS 解析**：浏览器缓存 → 系统缓存 → hosts → 递归 DNS 服务器，典型 20-120ms，跨地域更久。
2. **TCP 三次握手**：SYN → SYN-ACK → ACK，耗时 = 1 个 RTT。
3. **TLS 握手**（HTTPS）：
   - **TLS 1.2 完整握手 = 2 个 RTT**（ClientHello/ServerHello+证书 一轮，密钥交换+Finished 一轮）；
   - **TLS 1.3 完整握手 = 1 个 RTT**，会话复用时支持 **0-RTT**（用上次协商的密钥直接加密首包数据）。
4. 之后才开始发 HTTP 请求。一个全新 HTTPS 连接在 TLS 1.2 下仅建连就要 **3 个 RTT**，跨国网络下轻松超过 300ms。

**前端可做的优化**：

1. **`dns-prefetch`**：`<link rel="dns-prefetch" href="//cdn.example.com">`，廉价预热第三方域名。
2. **`preconnect`**：`<link rel="preconnect" href="https://api.example.com">`，提前完成 DNS+TCP+TLS 全链路，把 3 个 RTT 移出关键路径；只对 2-3 个关键源使用（每个连接有 TLS 计算与连接池成本）。
3. **连接复用**：HTTP/2 多路复用单连接并行多个请求，免除重复握手；开启 Keep-Alive 避免短连接。
4. **升级 TLS 1.3**：减少 1 个 RTT；配合会话票证实现 0-RTT（注意 0-RTT 有重放攻击风险，仅用于幂等请求）。
5. **HTTP/3（QUIC）**：基于 UDP，握手与加密合一（1-RTT，复用时 0-RTT），且解决 TCP 队头阻塞，弱网收益显著。
6. **CDN 就近接入**：缩短物理 RTT，是建连优化中收益最大的一项。
7. **减少重定向**：每次 301/302 跳转到新域名都要重走 DNS+TCP+TLS 全流程，链路审计时优先消除。
8. **103 Early Hints**：服务器在主响应前先回提示头，浏览器利用等待时间预连接/预加载。


**评分维度**：
- 建立连接过程理解（40%）
- 优化手段完整性（40%）
- 权衡与副作用（20%）

**常见错误**：

- 认为 TLS 1.2 握手只需 1 个 RTT：完整握手是 2 个 RTT（TLS 1.3 才压到 1 个），算首屏预算时差出一个往返
- 对一堆域名无脑 preconnect：连接池有上限（每源通常 6 条），闲置 10 秒左右就被浏览器关闭，纯属浪费 TLS 握手 CPU
- 以为 dns-prefetch 能替代 preconnect：前者只解析 DNS，TCP+TLS 的 2-3 个 RTT 仍在关键路径上；确定要用的源应直接 preconnect
- 忽略重定向的建连成本：短链/营销跳转链上每多一次跨域 302，就多付一次完整 DNS+TCP+TLS，移动端尤为致命


**延伸追问**：
- HTTP/3 如何进一步优化连接建立？
- `prefetch` 和 `preconnect` 有什么区别？

**参考资源**：
- [web.dev - Establish Network Connections](https://web.dev/efficiently-load-third-party-javascript/#preconnect-to-required-origins)

**口头回答版**：
> DNS 解析：将域名解析为 IP，可能经过本地缓存、HOSTS、递归 DNS 查询。 TCP 三次握手：建立可靠连接。 TLS 握手（HTTPS）：协商加密算法、交换密钥，TLS 1.2 通常需要 1-RTT，TLS 1.3 可降至 0-RTT（需配合早期数据）。 发送 HTTP 请求。

---

<a id="FB-03-CO-P-008"></a>
### FB-03-CO-P-008：浏览器 DevTools 的 Performance 面板如何分析页面性能瓶颈？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：DevTools、Performance、火焰图、性能分析
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何使用 Chrome DevTools Performance 面板定位页面性能瓶颈。

**参考答案**：

**标准分析流程**：

**1. 录制**：
- 打开无痕窗口（排除插件干扰），必要时开 CPU 4x slowdown 模拟中端机；
- 先点 Record → 执行目标操作（如滚动、交互、页面加载）→ 停止。操作要单一聚焦，录制时间控制在几秒内。

**2. 总览（Overview 时间轴）**：
- **FPS 条**：红色长条 = 掉帧区间，双击定位；
- **CPU 色块**：黄=Scripting、紫=Rendering（Style/Layout）、绿=Painting、灰=System/Other、蓝=Loading。哪种颜色占主导，瓶颈就在哪个阶段；
- **NET**：网络瀑布与主线程的对齐关系。

**3. 主线程火焰图（Main）**：
- 找**长任务**（右上角红色三角，>50ms）；
- 展开调用栈，配合底部 **Bottom-up**（按自身耗时聚合函数）和 **Call Tree**（按调用路径）定位到具体函数；
- 关注紫色块里的 **Forced Synchronous Layout（强制同步布局）警告**——典型是循环里"读布局属性→写样式→再读"；
- 黄色长块若是 `Parse HTML`/`Evaluate Script`，说明 JS 体积或解析执行是瓶颈。

**4. 帧分析**：点选单帧看该帧的 Rendering 耗时分解；Animations 面板逐帧检查动画。

**5. 联动其他面板**：
- Network：看是否有长 TTFB、瀑布串行、大体积资源；
- Layers：检查层爆炸（层数/内存异常）；
- Memory：JS Heap 锯齿底持续抬升 = 泄漏；
- Coverage：统计首屏未执行的 JS/CSS 比例。

**6. 验证优化效果**：改动后用**相同节流设置**重录对比，量化收益（优化前后长任务总时长、掉帧数）。

**常见瓶颈 → 对策速查**：

| 现象 | 对策 |
|------|------|
| 黄色 Scripting 长任务 | 拆分任务、Web Worker、代码分割 |
| 紫色 Recalc/Layout 频繁 + Forced Reflow 警告 | 读写分离批量 DOM 操作 |
| 绿色 Paint 大块 | 减少重绘区域、合成层隔离动画 |
| 灰色 System 高 | 层过多、图片解码压力大 |


**评分维度**：
- 录制与面板操作（30%）
- 火焰图与主线程分析（40%）
- 优化方向推导（30%）

**常见错误**：

- 只盯 Summary 饼图"Rendering 占 60%"就下结论：聚合视图不告诉你是哪段代码导致的，必须下钻火焰图 + Bottom-up 定位到函数级
- 在本机无节流下录制然后推广结论：开发机性能远超用户中端机，不开 CPU throttling 录出来的"流畅"在用户设备上根本不存在
- 在普通窗口录制被浏览器插件污染数据：插件注入的脚本会出现在火焰图里，干扰归因；标准做法是无痕窗口
- 看到 Forced Synchronous Layout 警告不知道是啥：那是"读-写-读"循环导致的布局抖动，每次读取都强制浏览器立即重算布局，是滚动卡顿的头号元凶之一


**延伸追问**：
- 如何用 DevTools 定位内存泄漏？
- Layers 面板能看到哪些信息？

**参考资源**：
- [Chrome DevTools - Performance](https://developer.chrome.com/docs/devtools/performance/)

**口头回答版**：
> Performance 面板分析步骤： 录制性能数据：在目标操作前点击 Record，执行操作后停止。 - FPS：绿色条表示帧率，红色表示掉帧。 - CPU：颜色区域表示各阶段占用：黄色=JS，紫色=样式/布局，绿色=绘制，蓝色=加载。

---

<a id="FB-03-SC-P-001"></a>
### FB-03-SC-P-001：设计一个浏览器端图片懒加载与占位方案。

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：03 Browser
**标签**：懒加载、Intersection Observer、占位、CLS
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个图片懒加载方案，要求：1）只在图片进入视口时加载；2）提供占位避免布局偏移；3）尽量保证性能和无障碍。

**参考答案**：

方案要点：

1. **触发机制**：
   - 原生：`<img loading="lazy" />`（现代浏览器支持）。
   - 自定义：使用 `IntersectionObserver` 监听目标元素进入视口。
2. **占位与防止 CLS**：
   - 提前设置图片 `width` 和 `height` 属性，或使用 `aspect-ratio` 预留空间。
   - 使用低质量占位图（LQIP）或模糊占位（如 BlurHash）。
3. **加载优化**：
   - 使用 `decode()` 异步解码图片，避免阻塞主线程。
   - 首屏图片不使用懒加载，直接加载。
   - 对弱网环境可降级为更低质量图片。
4. **降级与无障碍**：
   - 无 JS 环境：使用 `<noscript>` 提供直接 `<img>`。
   - 始终保留有意义的 `alt` 文本。

```js
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      img.src = img.dataset.src;
      img.srcset = img.dataset.srcset || '';
      img.decode?.().then(() => img.classList.add('loaded'));
      observer.unobserve(img);
    }
  });
});

document.querySelectorAll('img[data-src]').forEach(img => observer.observe(img));
```

**评分维度**：
- 触发机制选择（30%）
- 占位与 CLS 处理（30%）
- 性能与解码优化（20%）
- 降级与无障碍（20%）

**常见错误**：
- 使用 `scroll` 事件 + `getBoundingClientRect` 监听滚动
- 不设置图片尺寸导致 CLS
- 懒加载首屏关键图片

**延伸追问**：
- 如何实现图片的渐进式加载？
- 如果图片加载失败，如何优雅降级？

**参考资源**：
- [web.dev - Lazy Loading](https://web.dev/browser-level-image-lazy-loading/)

**口头回答版**：
> - 原生：<img loading="lazy" />（现代浏览器支持）。 - 自定义：使用 IntersectionObserver 监听目标元素进入视口。 占位与防止 CLS： - 提前设置图片 width 和 height 属性，或使用 aspect-ratio 预留空间。

---
<a id="FB-03-SC-P-003"></a>
### FB-03-SC-P-003：如何设计浏览器端的安全架构防御 XSS、CSRF、点击劫持？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：安全架构、XSS、CSRF、点击劫持、CSP
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请从输入、输出、传输、运行时四个层面设计前端安全方案。

**参考答案**：

按纵深防御分四层设计，每层针对的攻击面不同：

**1. 输入层**：

- 富文本输入走白名单消毒库（DOMPurify），不允许的标签/属性一律剥离；纯文本输入做类型与长度校验。
- 所有来自用户/URL 参数/第三方接口的数据一律标记为不可信，进入渲染前必须过转义函数。

**2. 输出层（XSS 主战场）**：

- HTML 上下文用 `textContent` 而非 `innerHTML`；必须插 HTML 时先 DOMPurify。
- 属性上下文注意 `javascript:` 伪协议（href/src 做协议白名单）；JS 上下文不拼字符串进 `eval`/`new Function`。
- 启用 **Trusted Types**，从浏览器层面禁止危险 sink（innerHTML 等）接收未消毒字符串。

**3. 传输与会话层（CSRF、会话安全）**：

- 全站 HTTPS + HSTS；敏感 Cookie 设 `HttpOnly; Secure; SameSite=Lax/Strict`。
- 状态变更请求校验 CSRF Token（或双重 Cookie），并辅以 `Origin`/`Referer` 校验——SameSite 是补充不是替代。

**4. 运行时层**：

- **CSP**：`script-src` 用 nonce/hash 收敛到可信源，禁用 `unsafe-inline`/`unsafe-eval`；先 `Report-Only` 灰度收集违规再强制。
- **点击劫持**：`frame-ancestors`（CSP）+ `X-Frame-Options` 双保险，嵌入需求用白名单域名而非放开。
- 第三方脚本用 SRI 校验完整性，iframe 沙箱化（`sandbox` 属性按需授权）。
- 依赖治理：SCA 扫描（npm audit/Snyk）+ lockfile 固化 + CSP report 告警闭环。

度量：CSP 违规上报量、扫描高危漏洞数、XSS 工单数作为安全水位指标。



**评分维度**：
- 输入输出（30%）：校验与转义
- 传输（30%）：HTTPS、Cookie 属性
- 运行时（30%）：CSP、Trusted Types、X-Frame-Options
- 治理（10%）：依赖安全与报告

**常见错误**：

- 只在前端做输入过滤就宣布防住了 XSS——攻击者可绕过前端直接构造请求，服务端输出到页面时仍要转义，前端过滤只是体验层。
- CSP 里留 `script-src 'unsafe-inline'` 图省事，XSS 注入的内联脚本照样执行，CSP 形同虚设。
- 防点击劫持只靠 JS 的 `frame-busting` 脚本，攻击者用 `sandbox="allow-scripts"`（不带 allow-same-origin）即可禁用——必须由 `frame-ancestors`/`X-Frame-Options` 响应头兜底。


**口头回答版**：
> 浏览器端安全架构应分层：输入校验、输出转义、HTTPS/Cookie 安全、运行时 CSP/Trusted Types/iframe 防护，并治理依赖。
---

## 架构题（34 道）{#architect}

<a id="FB-03-SD-R-001"></a>
### FB-03-SD-R-001：设计一个大型 SPA 的首屏性能优化体系。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：SPA、首屏优化、CRP、SSR、Code Splitting
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
请为一个大型单页应用设计一套完整的首屏性能优化体系，包括构建、网络、运行时和监控四个层面。

**参考答案**：

**1. 构建层面**：

- 代码分割：按路由、按组件、按依赖自动分割。
- Tree Shaking 与 Dead Code Elimination。
- 压缩、Gzip/Brotli、图片/WebP/AVIF、字体子集化。
- 构建时生成资源 hash，便于长期缓存。

**2. 网络层面**：

- CDN 部署静态资源。
- HTTP/2 或 HTTP/3，启用 Keep-Alive 和多路复用。
- 关键资源预加载：`<link rel="preload">`、`<link rel="preconnect">`。
- Service Worker 缓存 App Shell 与常用资源。

**3. 运行时层面**：

- 路由懒加载，首屏只加载必要代码。
- SSR / SSG / Islands Architecture：首屏 HTML 直出，减少客户端 JS 执行。
- 关键 CSS 内联，非关键 CSS 异步加载。
- 减少主线程长任务：Web Worker、任务切片、虚拟化长列表。
- 图片/字体懒加载与占位。

**4. 监控与持续优化**：

- 采集 FCP、LCP、INP、CLS、TTFB 等 Web Vitals。
- 建立性能基线，设置告警阈值。
- 定期进行 Lighthouse / WebPageTest 评估。

**评分维度**：
- 体系完整性（40%）
- 关键技术选型与理由（30%）
- 可度量与可持续优化（30%）

**常见错误**：
- 只堆技术而没有性能目标
- 忽略构建产物体积对首屏的影响
- 缺乏监控闭环

**延伸追问**：
- SSR 和 SSG 各有什么取舍？
- 如何平衡首屏速度与交互可响应性？

**参考资源**：
- [web.dev - Fast Load Times](https://web.dev/fast/)

**口头回答版**：
> - 代码分割：按路由、按组件、按依赖自动分割。 - Tree Shaking 与 Dead Code Elimination。 - 压缩、Gzip/Brotli、图片/WebP/AVIF、字体子集化。 - 构建时生成资源 hash，便于长期缓存。

---

<a id="FB-03-SD-R-002"></a>
### FB-03-SD-R-002：如何设计浏览器端的安全架构以防御 XSS、CSRF、点击劫持和数据窃取？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：安全架构、XSS、CSRF、点击劫持、CSP
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一套浏览器端安全架构，系统性防御 XSS、CSRF、点击劫持和敏感数据窃取。

**参考答案**：

安全架构应遵循**纵深防御**原则，在多个层面设防：

**1. 输入与输出层**：

- 所有用户输入在入库和渲染前做校验与转义。
- 使用框架默认转义机制，避免直接拼接 HTML。

**2. 内容安全策略（CSP）**：

- 限制脚本、样式、图片、连接来源。
- 使用 nonce/hash 管理内联脚本，禁止 `'unsafe-inline'`。
- 配置 `frame-ancestors` 防止点击劫持。

**3. Cookie 与身份安全**：

- 敏感 Cookie 设置 `HttpOnly`、`Secure`、`SameSite=Lax/Strict`。
- 使用短期 Access Token + Refresh Token，敏感操作二次验证。

**4. 资源完整性**：

- 第三方脚本使用 SRI（Subresource Integrity）。
- 对外部 iframe 使用 `sandbox` 属性。

**5. 传输与隔离**：

- 全站 HTTPS，启用 HSTS。
- 对敏感页面启用 COOP/COEP 实现跨域隔离。

**6. 监控与响应**：

- 部署 CSP 违规上报、错误监控、异常行为检测。
- 建立漏洞响应流程与依赖安全扫描。

**评分维度**：
- 分层防御设计（40%）
- 具体措施覆盖度（40%）
- 运维与响应机制（20%）

**常见错误**：
- 认为单一措施即可解决所有安全问题
- 忽略第三方脚本带来的供应链风险
- 前端做权限判断但后端不校验

**延伸追问**：
- 如何防御 DOM 型 XSS？
- 第三方 SDK 注入脚本如何隔离？

**参考资源**：
- [OWASP - Front-end Security](https://owasp.org/www-project-web-security-testing-guide/)

**口头回答版**：
> 安全架构应遵循纵深防御原则，在多个层面设防： - 所有用户输入在入库和渲染前做校验与转义。 - 使用框架默认转义机制，避免直接拼接 HTML。 内容安全策略（CSP）：

---

<a id="FB-03-SD-R-003"></a>
### FB-03-SD-R-003：设计一个基于 Service Worker 的前端缓存与离线可用架构。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：Service Worker、缓存架构、离线、PWA
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个基于 Service Worker 的前端缓存架构，使 Web 应用在网络不稳定或离线时仍能基本可用。

**参考答案**：

**1. 缓存分层**：

- **预缓存（Precache）**：构建时将 App Shell、核心 JS/CSS、离线fallback 页面写入缓存（Cache First）。
- **运行时缓存**：
  - API 数据：Network First + Cache Fallback，保证数据新鲜度，离线可读。
  - 图片/字体：Stale-While-Revalidate，优先速度，后台更新。
  - 第三方资源：Cache First with max-age。

**2. 更新机制**：

- 构建时生成缓存版本号（如 `static-v{hash}`）。
- 新版 SW `activate` 时清理旧版本缓存。
- 提供“发现新版本，请刷新”的提示。

**3. 离线体验**：

- 离线时返回本地缓存或离线提示页。
- 对写操作使用 Background Sync，待网络恢复后重试。
- 设置合理的缓存配额监控与 LRU 清理策略。

**4. 安全与回退**：

- SW 仅缓存 HTTPS 或 localhost。
- 核心 API 失败时返回降级数据，避免白屏。

**评分维度**：
- 缓存分层合理性（40%）
- 更新与一致性方案（30%）
- 离线体验与降级（20%）
- 容量与安全（10%）

**常见错误**：
- 所有资源使用 Cache First
- 没有缓存版本管理
- 忽略 Safari 对 Background Sync 的限制

**延伸追问**：
- 多个标签页同时打开时，如何保证缓存更新一致？
- 缓存数据如何与后端版本对齐？

**参考资源**：
- [Google - Service Workers](https://developers.google.com/web/fundamentals/primers/service-workers)

**口头回答版**：
> - 预缓存（Precache）：构建时将 App Shell、核心 JS/CSS、离线fallback 页面写入缓存（Cache First）。 - API 数据：Network First + Cache Fallback，保证数据新鲜度，离线可读。 - 图片/字体：Stale-While-Revalidate，优先速度，后台更新。 - 第三方资源：Cache First with max-age。

---

<a id="FB-03-SD-R-004"></a>
### FB-03-SD-R-004：针对高交互 Web 应用，如何设计 60fps 动画与输入响应保障方案？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：60fps、动画、输入响应、INP、RAIL
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请为一个高交互 Web 应用设计一套保障动画 60fps 和输入快速响应的技术方案。

**参考答案**：

**1. 动画渲染层优化**：

- 只动画化合成器属性：`transform` 和 `opacity`。
- 使用 FLIP 技术（First, Last, Invert, Play）实现高性能布局动画。
- 对复杂动画提前使用 `will-change`，动画结束后移除。
- 使用 CSS 动画优先，复杂逻辑使用 `requestAnimationFrame`。

**2. 输入响应优化**：

- 对滚动/触摸监听使用 `{ passive: true }`。
- 将非必要输入处理节流或防抖。
- 避免在输入回调中同步执行重排重绘。

**3. 主线程调度**：

- 拆分长任务，使用 `scheduler.yield()`、`scheduler.postTask()` 或 `setTimeout` 让出主线程。
- 计算密集型任务移入 Web Worker。
- 长列表使用虚拟滚动减少 DOM 数量。

**4. 度量与监控**：

- 监控 FPS、INP、Long Tasks、Dropped Frames。
- 使用 RAIL 模型设定目标：响应 <100ms，动画 <16ms。

**评分维度**：
- 渲染管线利用（40%）
- 调度与拆分方案（30%）
- 度量体系（20%）
- 无障碍与降级（10%）

**常见错误**：
- 滥用 `will-change` 导致显存浪费
- 在主线程做大量动画计算
- 只关注 FPS 而忽略 INP

**延伸追问**：
- FLIP 动画的具体实现步骤是什么？
- 如何在动画中兼顾减少运动偏好（prefers-reduced-motion）？

**参考资源**：
- [web.dev - RAIL](https://web.dev/rail/)

**口头回答版**：
> - 只动画化合成器属性：transform 和 opacity。 - 使用 FLIP 技术（First, Last, Invert, Play）实现高性能布局动画。 - 对复杂动画提前使用 will-change，动画结束后移除。 - 使用 CSS 动画优先，复杂逻辑使用 requestAnimationFrame。

---

<a id="FB-03-SD-R-005"></a>
### FB-03-SD-R-005：如何设计跨窗口/跨 Tab 的前端状态同步方案？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：跨 Tab、BroadcastChannel、SharedWorker、状态同步
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个方案，实现同一浏览器中多个标签页之间的状态同步，例如登录态、购物车数量等。

**参考答案**：

可选方案对比：

| 方案 | 能力 | 限制 |
|------|------|------|
| `localStorage` + `storage` 事件 | 同域跨 Tab 同步 | 只能同步字符串，部分隐私模式下不可用 |
| `BroadcastChannel` | 同源跨 Tab/窗口/iframe 高效通信 | Safari 历史版本支持较晚 |
| `SharedWorker` | 多个 Tab 共享后台线程 | Safari 已移除支持，调试复杂 |
| `Service Worker` + `clients` | 通过 SW 中转消息 | 需要 HTTPS，生命周期管理复杂 |
| 服务端推送（WebSocket/SSE） | 跨设备同步 | 依赖网络和后端 |

推荐架构：

1. **本地优先**：使用 `BroadcastChannel` 作为同域 Tab 间实时同步通道。
2. **降级兜底**：对不支持的浏览器降级为 `storage` 事件轮询。
3. **服务端同步**：通过 WebSocket/SSE 在跨设备或多浏览器间同步。
4. **冲突解决**：采用 last-write-wins 或更复杂的 CRDT/OT，根据业务选择。
5. **安全与隐私**：敏感状态不通过本地通道传播，或通过加密/签名校验。

**评分维度**：
- 方案选型与理由（40%）
- 一致性保障（30%）
- 降级与兼容性（20%）
- 安全与隐私（10%）

**常见错误**：
- 不考虑 Safari 兼容性
- 频繁轮询造成性能浪费
- 忽略冲突处理

**延伸追问**：
- 如何实现跨浏览器的同步？
- 登录态在多个 Tab 中如何安全地同步登出？

**参考资源**：
- [MDN - BroadcastChannel](https://developer.mozilla.org/zh-CN/docs/Web/API/BroadcastChannel)

**口头回答版**：
> | 方案 | 能力 | 限制 | |------|------|------| | localStorage + storage 事件 | 同域跨 Tab 同步 | 只能同步字符串，部分隐私模式下不可用 | | BroadcastChannel | 同源跨 Tab/窗口/iframe 高效通信 | Safari 历史版本支持较晚 |

---

<a id="FB-03-SD-R-006"></a>
### FB-03-SD-R-006：设计一个浏览器端前端监控与可观测性体系。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：可观测性、监控、RUM、Performance、错误追踪
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个浏览器端可观测性体系，覆盖性能、错误、用户行为和业务指标。

**参考答案**：

**1. 指标采集（Metrics）**：

- Web Vitals：LCP、INP、CLS、FCP、TTFB。
- 自定义性能指标：API 耗时、首屏时间、白屏时间、长任务数量。
- 资源加载指标：通过 PerformanceObserver 采集 `navigation` 和 `resource` 条目。

**2. 日志采集（Logs）**：

- JS 错误：`window.onerror`、`unhandledrejection`。
- 资源加载失败：`addEventListener('error', ...)`。
- 自定义业务日志和上下文（用户 ID、页面路径、环境信息）。

**3. 链路追踪（Traces）**：

- 对关键用户操作（点击、提交）生成 trace ID。
- 关联前端调用、后端接口、数据库查询。
- 使用 OpenTelemetry 或 Sentry 等工具。

**4. 数据治理**：

- 采样策略：全量错误 + 采样性能数据。
- 聚合与下钻：按页面、浏览器、版本、地区分组。
- 告警阈值：P95/P99 延迟、错误率、CLS 超标。

**5. 隐私与性能**：

- 避免采集敏感字段（密码、Token、PII）。
- 监控 SDK 本身不应显著影响页面性能。

**评分维度**：
- 三大支柱覆盖（30%）
- 采集方案完整度（30%）
- 数据治理与告警（20%）
- 隐私与性能控制（20%）

**常见错误**：
- 无采样导致数据量过大
- 只采集错误不采集性能
- 忽略监控 SDK 自身的性能开销

**延伸追问**：
- 如何保证错误堆栈可读？Source Map 如何管理？
- 如何关联前端错误与后端日志？

**参考资源**：
- [web.dev - User-centric Performance Metrics](https://web.dev/user-centric-performance-metrics/)

**口头回答版**：
> 指标采集（Metrics）： - Web Vitals：LCP、INP、CLS、FCP、TTFB。 - 自定义性能指标：API 耗时、首屏时间、白屏时间、长任务数量。 - 资源加载指标：通过 PerformanceObserver 采集 navigation 和 resource 条目。

---

<a id="FB-03-SD-R-007"></a>
### FB-03-SD-R-007：如何设计浏览器端资源加载策略以平衡性能与实时性？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：资源加载、优先级、预加载、实时性、自适应
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一套浏览器端资源加载策略，既要保证首屏和交互性能，又要满足实时数据展示的需求。

**参考答案**：

**1. 优先级分层**：

- **关键路径资源**：HTML、阻塞渲染的 CSS、首屏 JS，使用 `preload`/`preconnect`。
- **重要但不阻塞**：首屏字体、首屏图片，使用 `fetchpriority="high"`。
- **延迟加载**：非首屏图片、视频、辅助模块，使用懒加载或 `import()`。
- **预取**：预测用户下一步可能访问的页面资源，使用 `prefetch`。

**2. 实时数据加载**：

- 首屏关键数据可 SSR/SSG 直出，减少首次请求。
- 非关键实时数据使用 `fetch` + 缓存策略，配合 Stale-While-Revalidate。
- 高实时性数据使用 WebSocket/SSE，避免轮询。

**3. 自适应加载**：

- 根据网络状况（`navigator.connection`）选择资源质量。
- 根据设备内存和 CPU 核心数决定是否加载高级功能。
- 支持 Save-Data 模式。

**4. 运行时调度**：

- 在空闲时段预加载和同步数据。
- 对实时数据更新使用 requestAnimationFrame 批量更新 DOM，避免频繁重排。

**评分维度**：
- 资源优先级分层（40%）
- 实时性与性能平衡（30%）
- 自适应与降级（20%）
- 运行时调度（10%）

**常见错误**：
- 所有资源都预加载，导致带宽争抢
- 实时数据频繁更新导致主线程阻塞
- 忽略低带宽用户

**延伸追问**：
- HTTP/2 Server Push 为什么逐渐被弃用？
- 如何根据用户行为预测下一步资源？

**参考资源**：
- [web.dev - Resource Prioritization](https://web.dev/resource-prioritization/)

**口头回答版**：
> - 关键路径资源：HTML、阻塞渲染的 CSS、首屏 JS，使用 preload/preconnect。 - 重要但不阻塞：首屏字体、首屏图片，使用 fetchpriority="high"。 - 延迟加载：非首屏图片、视频、辅助模块，使用懒加载或 import()。 - 预取：预测用户下一步可能访问的页面资源，使用 prefetch。

---

<a id="FB-03-SD-R-008"></a>
### FB-03-SD-R-008：针对微前端架构，浏览器端隔离方案如何设计？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：微前端、隔离、Shadow DOM、CSS Scope、运行时
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
在浏览器端实现微前端架构时，如何保证不同子应用之间的 JS、CSS、DOM、存储隔离？

**参考答案**：

**1. JS 隔离**：

- 使用 qiankun/single-spa 的 JS Sandbox，通过 Proxy 隔离 `window`。
- 快照沙箱：保存和恢复全局变量。
- 实验性方案：Web Component + ES Module 作用域，或 iframe 天然隔离。

**2. CSS 隔离**：

- CSS Modules / BEM：命名约定隔离。
- Shadow DOM：样式仅作用于内部，不影响外部。
- 运行时样式作用域：给子应用根节点加唯一类名前缀，卸载时移除样式标签。

**3. DOM 隔离**：

- 每个子应用挂载到独立容器节点。
- 使用 Shadow DOM 进一步隔离。
- 卸载子应用时清理其 DOM 节点和事件监听器。

**4. 路由与通信**：

- 基座应用统一路由调度，子应用监听自身路由变化。
- 跨应用通信使用 CustomEvent、全局状态管理或发布订阅，避免直接修改全局变量。

**5. 存储隔离**：

- 各子应用使用带前缀的 localStorage key，或通过基座提供存储 API。
- 敏感数据不保存在子应用可直接访问的存储中。

**评分维度**：
- JS 隔离方案（40%）
- CSS/DOM 隔离方案（30%）
- 通信与存储隔离（20%）
- 性能与兼容性（10%）

**常见错误**：
- 认为 Shadow DOM 能解决所有隔离问题
- 忽略全局事件和定时器污染
- 共享依赖版本冲突未处理

**延伸追问**：
- 微前端下如何保证公共依赖只加载一份？
- iframe 微前端与 SPA 微前端的取舍是什么？

**参考资源**：
- [qiankun - Sandbox](https://qiankun.umijs.org/zh/guide/concepts#%E6%B2%99%E7%AE%B1)

**口头回答版**：
> - 使用 qiankun/single-spa 的 JS Sandbox，通过 Proxy 隔离 window。 - 快照沙箱：保存和恢复全局变量。 - 实验性方案：Web Component + ES Module 作用域，或 iframe 天然隔离。 - CSS Modules / BEM：命名约定隔离。

---

<a id="FB-03-SD-R-009"></a>
### FB-03-SD-R-009：设计一个浏览器端内存优化与防泄漏方案。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：内存优化、泄漏预防、生命周期、WeakMap
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请为一个大型的浏览器端应用设计内存优化与防泄漏方案，确保长期运行不会显著增长内存占用。

**参考答案**：

**1. 编码规范**：

- 组件/页面卸载时清理事件监听器、定时器、网络请求、IntersectionObserver。
- 避免在闭包中无意识地持有 DOM 引用。
- 全局状态/缓存设置容量上限和过期策略。

**2. 数据结构与缓存**：

- 使用 `WeakMap` / `WeakSet` 存储与 DOM 节点相关的元数据。
- 对 LRU 缓存限定大小，定期清理过期项。
- 对图片、音视频等大型对象及时释放引用。

**3. 框架与运行时**：

- 利用框架卸载生命周期（如 React `useEffect` cleanup、Vue `onUnmounted`）。
- 路由切换时执行资源释放钩子。
- 对长列表使用虚拟滚动，减少 DOM 数量。

**4. 监控与治理**：

- 在 DevTools 中定期 Heap Snapshot 对比。
- 线上采集 JS Heap 趋势，超过阈值告警。
- 将内存检查纳入 Code Review 和 CI 检测（如检测全局变量新增）。

**评分维度**：
- 生命周期管理（40%）
- 数据结构/缓存设计（30%）
- 框架集成（10%）
- 监控治理（20%）

**常见错误**：
- 完全依赖 GC，不主动清理
- 使用普通 Map 缓存无限增长
- 路由切换不复位状态

**延伸追问**：
- 如何检测线上用户的内存泄漏？
- `WeakRef` 和 `FinalizationRegistry` 适合什么场景？

**参考资源**：
- [web.dev - JavaScript Memory Management](https://web.dev/monitor-total-page-memory/)

**口头回答版**：
> - 组件/页面卸载时清理事件监听器、定时器、网络请求、IntersectionObserver。 - 避免在闭包中无意识地持有 DOM 引用。 - 全局状态/缓存设置容量上限和过期策略。 - 使用 WeakMap / WeakSet 存储与 DOM 节点相关的元数据。

---

<a id="FB-03-SD-R-010"></a>
### FB-03-SD-R-010：如何设计一个多环境、多角色的前端权限与安全模型？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：03 Browser
**标签**：权限模型、RBAC、浏览器安全、路由守卫
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个浏览器端权限与安全模型，支持多环境（开发、测试、生产）和多角色（管理员、普通用户、访客）的访问控制。

**参考答案**：

**1. 权限原则**：

- **后端为权威**：所有敏感操作必须由后端鉴权，前端只做 UI 层控制。
- **最小权限**：只下发当前角色所需的最小权限集合。

**2. 权限数据模型**：

- RBAC：用户 -> 角色 -> 权限（菜单、按钮、数据范围、API）。
- 前端从登录接口获取角色和权限码列表，避免在前端硬编码角色。

**3. 前端控制层**：

- 路由守卫：根据权限决定能否访问某路由。
- 菜单/按钮级渲染：通过 `v-permission` / `Permission` 组件控制。
- API 请求：Token 自动附加，后端校验；前端对 403 统一处理。

**4. 多环境安全**：

- 不同环境使用不同的 API 域名、Cookie 域、CSP 策略。
- 生产环境禁用 Source Map、调试工具、测试账号入口。
- 使用环境变量隔离配置，避免提交密钥到仓库。

**5. 浏览器安全机制**：

- 敏感 Cookie HttpOnly + Secure + SameSite。
- 使用 CSP 限制脚本来源，防止 XSS 窃取权限。
- 对 iframe 嵌入使用 `X-Frame-Options` / `frame-ancestors`。

**评分维度**：
- 权限分层设计（40%）
- 前后端边界（30%）
- 多环境与传输安全（20%）
- 审计与异常处理（10%）

**常见错误**：
- 前端权限决定后端安全
- 将 Token 存储在 localStorage 中无额外保护
- 角色写死在前端代码中

**延伸追问**：
- 如何实现数据级权限（如只能看自己部门的数据）？
- 权限变更后如何实时同步到已登录用户？

**参考资源**：
- [OWASP - Access Control](https://owasp.org/Top10/A01_2021-Broken_Access_Control/)

**口头回答版**：
> - 后端为权威：所有敏感操作必须由后端鉴权，前端只做 UI 层控制。 - 最小权限：只下发当前角色所需的最小权限集合。 - RBAC：用户 -> 角色 -> 权限（菜单、按钮、数据范围、API）。 - 前端从登录接口获取角色和权限码列表，避免在前端硬编码角色。

---
<a id="FB-03-CO-B-015"></a>
### FB-03-CO-B-015：浏览器有哪些主要进程？各自负责什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
浏览器有哪些主要进程？各自负责什么。

**参考答案**：

现代浏览器（以 Chrome 为代表）采用多进程架构，主要包括：

1. **Browser 进程**：浏览器主进程，负责地址栏、书签、前进后退等 UI，管理标签页生命周期，协调其他进程，处理权限与本地存储。
2. **Renderer 渲染进程**：负责页面解析与渲染——HTML/CSS 解析、JS 执行、布局、绘制。默认每个标签页一个渲染进程，站点隔离（Site Isolation）下同一标签页内的跨站 iframe 也会独立进程；运行在沙箱内。
3. **GPU 进程**：统一处理所有进程的 GPU 调用——图层合成、光栅化加速、视频解码，独立成进程避免 GPU 崩溃拖垮页面。
4. **Network 网络进程**：从主进程独立出来的网络栈，负责请求收发、HTTP 缓存、Cookie。
5. **Utility / Plugin / Storage 等辅助进程**：音视频解码、PDF 渲染、扩展、数据存储等按需创建。

多进程的收益：单标签页崩溃不影响整体；沙箱隔离限制攻击面（配合站点隔离缓解 Spectre 类侧信道攻击）；代价是内存占用更高。



**评分维度**：
- 至少列出 4 个进程（50%）。
- 每个进程职责说明清楚（50%）。

---

**常见错误**：

- 认为"所有页面都跑在浏览器主进程里"，不知道渲染进程的存在，更答不出崩溃隔离的意义。
- 认为一个标签页严格对应一个渲染进程——同站页面可共享进程，而站点隔离下跨站 iframe 会拆出独立进程。
- 只列进程名称讲不出职责，被追问"GPU 进程和渲染进程里的合成器线程什么关系"时混淆：合成器线程在渲染进程内，GPU 进程是独立进程执行最终合成与上屏。


**口头回答版**：
> - 浏览器进程：负责用户界面、地址栏、书签、进程协调。 - 渲染进程：负责解析 HTML/CSS/JS，渲染页面。 - GPU 进程：负责图形渲染和合成。 - 网络进程：负责网络请求和数据传输。

---

<a id="FB-03-SS-B-001"></a>
### FB-03-SS-B-001：从输入 URL 到页面显示，浏览器经历了哪些步骤？

**题型**：软技能题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
从输入 URL 到页面显示，浏览器经历了哪些步骤。

**参考答案**：

可分两大阶段描述——**导航与网络**（Browser 进程主导）和**渲染**（Renderer 进程主导）：

**导航与网络阶段**：

1. **输入处理**：地址栏判断输入是 URL 还是搜索关键词；查 HSTS 列表决定是否强制 HTTPS。
2. **DNS 解析**：域名 → IP，依次查浏览器缓存、系统缓存、递归 DNS。
3. **建立连接**：TCP 三次握手；HTTPS 再加 TLS 握手（TLS 1.3 可 1-RTT）。
4. **发送请求、接收响应**：浏览器按响应头决定后续行为（下载、渲染、重定向）。
5. **提交文档**：Browser 进程确认响应可渲染后，创建/复用渲染进程，把 HTML 数据流提交过去。

**渲染阶段**：

6. 解析 HTML 构建 DOM，同时预加载扫描器提前发现 CSS/JS/图片资源并发起请求。
7. 解析 CSS 构建 CSSOM；同步 JS 会阻塞解析且需等待 CSSOM。
8. DOM + CSSOM 合成渲染树 → 布局（Layout）→ 分层 → 绘制记录 → 合成器线程光栅化 → GPU 合成上屏。
9. 首帧之后继续加载异步资源，直到所有资源完成触发 `load`。

加分项：提到 preconnect/preload 可压缩 2-3 步的耗时；提到 Service Worker 命中缓存时可跳过网络阶段。



**评分维度**：
- 流程完整（62%）。
- 提到渲染进程创建（25%）。
- 提到 TLS 握手（13%）。

---

**常见错误**：

- 从"解析 HTML"直接开讲，完全没有 DNS/TCP/TLS/HTTP 网络阶段，说明只在背渲染流水线。
- 把"渲染"说成一步到位，分不清布局、绘制、合成的顺序与分工，也答不出 CSS 阻塞渲染、JS 阻塞解析这两个关键阻塞点。
- 不知道响应到达后还有"提交文档给渲染进程"这一步——以为 Browser 进程自己解析 HTML。


**口头回答版**：
> 1. 解析 URL 或搜索关键词。 2. DNS 解析获取 IP。 3. TCP 连接（HTTPS 还需 TLS 握手）。 4. 发送 HTTP 请求。

---

<a id="FB-03-CO-B-016"></a>
### FB-03-CO-B-016：什么是重排（Reflow）和重绘（Repaint）？如何减少？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是重排（Reflow）和重绘（Repaint）？如何减少。

**参考答案**：

- **重排（Reflow/Layout）**：元素几何属性（宽高、位置、边距）变化或 DOM 结构变化时，浏览器重新计算渲染树中各元素的几何信息。重排必然引发后续重绘与合成，开销大。
- **重绘（Repaint）**：元素外观（颜色、背景、阴影）变化但几何不变时，重新绘制像素。不触发布局，开销小于重排。

触发重排的常见操作：修改 `width/height/margin`、增删可见节点、`display:none` 切换、**读取** `offsetWidth/getBoundingClientRect()`（会强制同步布局）等。

减少手段：

1. **读写分离**：批量读完布局值再批量写样式，避免"读-写-读-写"交替造成布局抖动（Layout Thrashing）。
2. **合成属性做动画**：位移缩放用 `transform`、透明度用 `opacity`，跳过布局与绘制直接走合成。
3. **DOM 批处理**：用 `DocumentFragment` 或先 `display:none` 集中修改再恢复，把 N 次重排合并为 1 次。
4. **离线/分层处理**：动画元素提升为合成层（`will-change`，用完移除）；复杂列表用虚拟滚动减少参与布局的节点数。
5. **时序控制**：视觉更新放进 `requestAnimationFrame`，让浏览器在同一帧内合并处理。


**评分维度**：
- 概念区分清楚（50%）。
- 至少给出 3 个优化方法（50%）。

---

**常见错误**：

- 认为"重绘必定触发重排"——因果关系反了：重排必带重绘，重绘不一定重排。
- 不知道**读取** `offsetTop/offsetWidth` 也会触发强制同步布局，循环里"读一次改一次"直接造成布局抖动。
- 把所有优化都归为"少操作 DOM"，答不出 transform/opacity 走合成阶段这一现代浏览器的关键路径。


**口头回答版**：
> - 重排：元素几何属性变化，浏览器重新计算布局。 - 重绘：元素外观变化但不影响几何位置，浏览器重新绘制。 - 减少方法：   - 用 transform/opacity 做动画。 - 批量修改样式，避免读写交替。

---

<a id="FB-03-CO-B-017"></a>
### FB-03-CO-B-017：解释事件捕获、冒泡和事件委托。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
解释事件捕获、冒泡和事件委托。。

**参考答案**：

**事件传播三阶段**：

1. **捕获阶段**：事件从 `window` 沿 DOM 树向下传播到目标元素的父级。
2. **目标阶段**：事件到达目标元素本身，其上捕获与冒泡监听器按注册顺序触发。
3. **冒泡阶段**：事件从目标元素逐级向上回到 `window`。

`addEventListener(fn, options)` 第三个参数传 `true`（或 `{ capture: true }`）在捕获阶段监听，默认 `false` 在冒泡阶段监听。

**事件委托**：利用冒泡，把子元素的监听统一挂到共同祖先上，用 `event.target`（配合 `closest()`）识别实际触发者：

```js
ul.addEventListener('click', e => {
  const li = e.target.closest('li');
  if (li && ul.contains(li)) console.log(li.dataset.id);
});
```

优点：监听器从 N 个降为 1 个，省内存；动态增删的子元素无需重新绑定。

局限：`focus`/`blur`、`mouseenter`/`mouseleave` 等不冒泡的事件不能直接委托（可改用 `focusin`/`focusout` 或捕获阶段）；委托回调里要过滤目标，且深层嵌套时 `target` 未必是期望元素，需 `closest()` 向上找。

相关辨析：`e.target` 是真实触发元素，`e.currentTarget` 是绑定监听器的元素；`stopPropagation()` 可中断后续传播。



**评分维度**：
- 三阶段说明（37%）。
- addEventListener 第三个参数作用（25%）。
- 事件委托原理和优点（38%）。

---

**常见错误**：

- 认为捕获与冒泡"互斥只能选一种"——同一事件两者都会完整走完，只是监听器注册在哪个阶段的问题。
- 委托回调里直接拿 `e.target` 当列表项，子元素内部有嵌套标签时识别错误，不会用 `closest()` 向上定位。
- 对 `focus` 事件做冒泡委托发现不触发，不知道它不冒泡，也不知道改用捕获或 `focusin`。


**口头回答版**：
> - 捕获阶段：事件从 window 向下传播到目标元素。 - 目标阶段：事件到达目标元素。 - 冒泡阶段：事件从目标元素向上传播到 window。 - 事件委托：利用冒泡，把事件监听绑定到父元素，通过判断 e.target 处理子元素事件。

---

<a id="FB-03-CP-B-001"></a>
### FB-03-CP-B-001：cookie、localStorage、sessionStorage、IndexedDB 的区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
cookie、localStorage、sessionStorage、IndexedDB 的区别。

**参考答案**：

| 特性 | Cookie | localStorage | sessionStorage | IndexedDB |
|------|--------|--------------|----------------|-----------|
| 容量 | ~4KB | 5-10MB | 5-10MB | 数百 MB，受配额管理 |
| 生命周期 | 可设过期时间，默认会话级 | 持久，手动清除 | 标签页关闭即清除 | 持久 |
| 作用域 | 按 domain+path，可共享子域 | 同源共享 | 同源且仅当前标签页 | 同源共享 |
| 随请求携带 | 每次同源请求自动带（受 SameSite 约束） | 否 | 否 | 否 |
| 数据类型 | 字符串 | 字符串 | 字符串 | 结构化对象/Blob，支持索引与事务 |
| API | 同步 | 同步（阻塞主线程） | 同步 | 异步 |

选型建议：

- **身份凭证**：HttpOnly + Secure + SameSite 的 Cookie，让 XSS 读不到；不要把 Token 放 localStorage。
- **小量持久偏好**（主题、语言）：localStorage。
- **单标签页临时状态**（多步表单、防重复提交标记）：sessionStorage。
- **离线数据、大体积结构化缓存、需要按字段查询**：IndexedDB（可配 Dexie 简化 API）。

注意：三者在隐私模式下容量/可用性差异大，写入要 try/catch；localStorage 同步读写大对象会阻塞主线程。



**评分维度**：
- 容量对比（25%）。
- 生命周期对比（25%）。
- 是否随请求发送（25%）。
- 使用场景（25%）。

---

**常见错误**：

- 认为 sessionStorage "刷新就清空"或"同源标签页共享"——实际是刷新保留、关标签页才清、标签页之间互不可见。
- 把 JWT 存 localStorage 还认为比 Cookie 安全：localStorage 可被任意同源 JS（含 XSS 注入）读取，HttpOnly Cookie 反而免疫。
- 用 Cookie 存几 KB 的业务数据，每次请求都白白携带上行，还挤占请求头体积。


**口头回答版**：
> | 特性 | cookie | localStorage | sessionStorage | IndexedDB | |------|--------|--------------|----------------|-----------| | 容量 | ~4KB | ~5-10MB | ~5-10MB | 较大 | | 生命周期 | 可设置 | 永久 | 会话级 | 永久 | | 请求携带 | 是 | 否 | 否 | 否 | | 数据类型 | 字符串 | 字符串 | 字符串 | 结构化 |

---

<a id="FB-03-PE-B-001"></a>
### FB-03-PE-B-001：什么是强缓存和协商缓存？分别由哪些 HTTP 头控制？

**题型**：性能优化题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是强缓存和协商缓存？分别由哪些 HTTP 头控制。

**参考答案**：

**强缓存**：资源未过期时浏览器直接使用本地缓存，**不发任何请求**。

- 控制头：`Cache-Control: max-age=秒数`（HTTP/1.1，相对时间）和 `Expires`（HTTP/1.0，绝对时间）；两者并存时 `Cache-Control` 优先。
- 命中时 DevTools 显示 `200 (from disk cache)` 或 `200 (from memory cache)`。

**协商缓存**：强缓存过期后，浏览器带验证器向服务器确认，资源没变则返回 **304 Not Modified**（只传头不传体），变了返回 200 新资源。

- `ETag` / `If-None-Match`：内容指纹，精确，优先级高。
- `Last-Modified` / `If-Modified-Since`：秒级时间戳，文件内容没变但 mtime 变了会误判失效。

完整决策链：请求发出前查强缓存 → 命中直接用 → 过期则带 `If-None-Match`/`If-Modified-Since` 发条件请求 → 304 复用缓存 / 200 更新缓存。

易混指令：`no-cache` **不是不缓存**，而是每次都要向服务器验证（跳过强缓存、走协商）；`no-store` 才是完全不缓存。

工程实践：带 hash 指纹的静态资源配 `max-age=31536000, immutable`；HTML 入口配 `no-cache`，保证发版后用户拿到新 HTML 再引新 hash 资源。



**评分维度**：
- 强缓存概念和头（37%）。
- 协商缓存概念和头（38%）。
- 优先级说明（25%）。

---

**常见错误**：

- 认为 `no-cache` 是"禁止缓存"，实际它是"每次都协商"；真正禁止缓存的是 `no-store`。
- 认为协商缓存命中就是"没发请求"——协商缓存依然有一次网络往返，只是响应体为空（304）。
- 给 HTML 入口也配长 `max-age`，发版后用户仍读旧 HTML 引用已被覆盖的旧资源，造成版本错配白屏。


**口头回答版**：
> - 强缓存：浏览器直接使用本地缓存，不发请求。 由 Cache-Control（max-age）、Expires 控制。 - 协商缓存：缓存过期后向服务器确认是否可用。 由 Last-Modified/If-Modified-Since、ETag/If-None-Match 控制。

---

<a id="FB-03-CP-B-002"></a>
### FB-03-CP-B-002：`<script>` 标签的 `defer` 和 `async` 有什么区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
`<script>` 标签的 `defer` 和 `async` 有什么区别。

**参考答案**：

三种脚本加载方式的差异：

| 方式 | 下载 | 执行时机 | 执行顺序 | 阻塞解析 |
|------|------|----------|----------|----------|
| 默认 `<script>` | 遇到即下载 | 下载完**立即执行** | 文档顺序 | 下载和执行都阻塞 |
| `async` | 异步并行下载 | 下载完立即执行（可能插在解析中间） | **不保证**，先下载完先执行 | 执行时阻塞 |
| `defer` | 异步并行下载 | HTML 解析完成后、`DOMContentLoaded` 之前 | **保证**按文档顺序 | 不阻塞 |

补充：

- `type="module"` 的脚本默认就是 defer 行为，也可加 `async` 改为异步执行。
- `async`/`defer` 对内联脚本无效（只作用于外部脚本）。
- 动态插入的脚本默认是 async 行为，可设 `script.async = false` 恢复按插入顺序执行。

选型：

- 有依赖关系的脚本（如先 SDK 后业务）→ `defer`。
- 完全独立的第三方脚本（统计、广告）→ `async`。
- 现代项目 `type="module"` 天然 defer，是最省心的默认。



**评分维度**：
- async 特点（37%）。
- defer 特点（38%）。
- 执行顺序差异（25%）。

---

**常见错误**：

- 认为 async 脚本"按书写顺序执行"——实际是下载竞速，先下完先跑，依赖型脚本用 async 会随机报错。
- 认为 defer 脚本在 DOMContentLoaded 之后执行——实际是之前，DOMContentLoaded 会等所有 defer 脚本跑完。
- 给内联脚本写 `defer` 指望延迟执行——这两个属性对内联脚本无效，内联脚本永远同步阻塞执行。


**口头回答版**：
> - 默认 script：阻塞 HTML 解析，下载并执行完才继续。 - async：异步下载，下载完立即执行，不保证执行顺序，可能阻塞解析。 - defer：异步下载，DOM 解析完成后按脚本出现顺序执行，不阻塞解析。 - ES Module 默认行为类似 defer，可添加 async 改变。

<a id="FB-03-SC-R-001"></a>
### FB-03-SC-R-001：如何设计浏览器端的前端监控与可观测性体系？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：可观测性、监控、性能、错误采集
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请从错误、性能、业务、日志四个维度设计监控体系。

**参考答案**：

按"采集 → 传输 → 治理 → 应用"四层设计：

**1. 采集层**：

- **错误监控**：`window.onerror`（同步错误）、`unhandledrejection`（Promise 异常）、`addEventListener('error', ..., true)`（资源加载失败）、框架层 Error Boundary / `app.config.errorHandler`；SourceMap 上传私有服务还原堆栈，**绝不放公网**。
- **性能监控**：`PerformanceObserver` 采集 Web Vitals（LCP/INP/CLS）+ 导航/资源计时；RUM 按会话采样（如 10%），关键页面全量。
- **业务埋点**：PV/UV、点击/曝光事件、关键漏斗（注册→下单→支付）转化；曝光用 IntersectionObserver 而非 scroll。
- **日志**：分级（debug/info/warn/error）、带 traceId 关联前后端链路。

**2. 传输层**：

- 上报通道用 `navigator.sendBeacon`（页面关闭不丢），不支持时降级 `fetch keepalive` 或同步图片像素。
- 批量聚合 + 空闲时（rIC）发送；`visibilitychange` 到 hidden 时强制 flush。

**3. 治理层**：

- 采样与限流：性能数据采样、错误去重聚合（同源错误指纹）、单会话上报条数上限。
- 脱敏合规：URL 参数、表单值、请求体中的手机号/身份证/Token 一律打码，采集清单过隐私评审。
- 防自伤：监控 SDK 本身异步加载、加 try/catch 熔断，上报失败不阻塞业务。

**4. 应用层**：

- 看板分维度下钻（页面/浏览器/版本/地域）；告警基于 p75/p95 与错误率阈值而非单次值。
- 版本灰度期间对比新旧版本指标，支撑回滚决策。



**评分维度**：
- 错误监控（30%）：全局错误与 SourceMap
- 性能监控（30%）：Web Vitals、RUM
- 业务埋点（20%）：漏斗与事件
- 上报策略（20%）：采样、限流、脱敏

**常见错误**：

- SourceMap 文件直接部署在公网 CDN，等于把源码拱手让人；应上传私有符号服务，线上产物不配 `sourceMappingURL`。
- 全量无采样上报所有性能条目，弱网用户的上报请求反而拖慢页面，服务端成本也失控——要采样 + 批量 + 空闲发送。
- 用 `window.onerror` 采集后就以为覆盖了所有错误：跨域脚本错误只有 "Script error."（需 `crossorigin` + CORS 头），Promise 异常和资源加载失败它都捕获不到。


**口头回答版**：
> 浏览器端监控体系覆盖错误、性能、业务、日志四方面，通过采样、限流、脱敏和 sendBeacon 保证可靠与合规。
---

---

<a id="FB-03-PE-A-005"></a>
### FB-03-PE-A-005：浏览器渲染主流程是什么？DOM、CSSOM、Render Tree 的关系？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
浏览器渲染主流程是什么？DOM、CSSOM、Render Tree 的关系。

**参考答案**：

渲染主流程（像素管线）：

1. **解析 HTML → DOM**：字节流 → Token → 节点树；同步脚本会阻塞此过程。
2. **解析 CSS → CSSOM**：外部样式表、`<style>`、内联样式合并成带继承关系的样式树；CSSOM 不完工不能进入下一步（渲染阻塞）。
3. **DOM + CSSOM → 渲染树（Render Tree）**：只包含**可见**节点——`display:none` 不进入渲染树，`visibility:hidden` 进入（仍占布局空间）；每个节点带上最终计算样式。
4. **布局（Layout/Reflow）**：自顶向下计算每个节点的几何位置与尺寸。
5. **分层（Layerize）+ 绘制（Paint）**：按规则拆成合成层，为每层生成绘制指令（display list），再光栅化为位图。
6. **合成（Composite）**：合成器线程把各图层位图按序合成最终帧，交 GPU 上屏。

三者关系：DOM 是**结构**（文档内容），CSSOM 是**样式规则**（如何呈现），渲染树是两者的**交集产物**（可见内容 + 计算样式），是布局与绘制的直接输入。

性能推论：

- JS 在 CSSOM 之后执行时会等 CSSOM——所以 CSS 既阻塞渲染也间接阻塞 JS。
- 改几何属性从布局重走（重排），改颜色从绘制重走（重绘），改 `transform`/`opacity` 可直接从合成阶段走——这是动画优化的理论依据。



**评分维度**：
- 流程完整（50%）。
- DOM/CSSOM/Render Tree 关系（37%）。
- 提到分层和合成（13%）。

---

**常见错误**：

- 把渲染树等同于 DOM 树，不知道 `display:none` 的节点不进入渲染树，也不知道 `visibility:hidden` 的区别。
- 不知道 CSS 阻塞渲染的原因：渲染树需要 CSSOM，且 CSSOM 之后出现的脚本必须等 CSSOM 构建完才能执行。
- 流程中漏掉分层与合成阶段，把"绘制"当成终点——现代浏览器绘制产出的是绘制指令，像素上屏靠光栅化 + 合成。


**口头回答版**：
> 1. 解析 HTML 生成 DOM。 2. 解析 CSS 生成 CSSOM。 3. DOM + CSSOM → 计算样式 → 布局树（Layout Tree）。 4. 布局树分层 → 生成图层树（Layer Tree）。

---

<a id="FB-03-PE-A-006"></a>
### FB-03-PE-A-006：什么是 CRP（Critical Rendering Path）？如何优化？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是 CRP（Critical Rendering Path）？如何优化。

**参考答案**：

关键渲染路径（CRP）是浏览器把 HTML、CSS、JS 变成屏幕像素所经历的关键步骤：解析 HTML 构建 DOM、解析 CSS 构建 CSSOM、两者合成渲染树（Render Tree），再经布局（Layout）、绘制（Paint）、合成（Composite）输出到屏幕。其中 CSS 是渲染阻塞资源（CSSOM 不就绪渲染树无法构建），同步 JS 是解析阻塞资源（遇到 `<script>` 暂停 DOM 构建，且 JS 执行前必须等前面的 CSSOM 就绪），三者共同决定首屏时间。

优化围绕三个方向：
- 减少关键资源数量：非关键 JS 加 `defer`/`async`，非关键 CSS 用 media 属性或动态加载，能用 CSS 实现的效果就不引入 JS。
- 减小关键资源体积：压缩、Tree Shaking、按需加载、图片用 WebP/AVIF。
- 缩短关键路径长度：首屏关键 CSS 内联进 HTML，用 `<link rel="preload">` 提前拉起 LCP 图、字体等晚发现资源，配合 CDN 与 HTTP/2 缩短传输。

落地时应先用 Lighthouse、DevTools Performance 面板和 CrUX/RUM 真实用户数据定位瓶颈在哪一段（TTFB、资源、主线程长任务），再针对性优化，而不是盲目套用全部手段。




**评分维度**：
- CRP 概念（37%）。
- 至少 3 个优化方向（63%）。

---

**常见错误**：

- 认为 CSS 不阻塞渲染——CSSOM 未就绪会卡住渲染树构建，也会阻塞后续同步 JS 的执行。
- 混淆 `defer` 与 `async`：前者保持文档顺序、在 DOMContentLoaded 前执行，后者下载完立即执行且顺序不定，乱用会让有依赖关系的脚本报错。
- 只会罗列优化清单，说不清当前页面的关键请求链（Critical Request Chains），也不会用 Lighthouse / CrUX 先定位瓶颈。
- 把 LCP 元素（首屏大图）也加上懒加载，反而拖慢最大内容绘制时间。



**口头回答版**：
> 关键渲染路径是浏览器将 HTML/CSS/JS 转换为屏幕上像素所经历的步骤。 优化： - 减少关键资源数量：延迟加载非关键 JS/CSS。 - 减少关键资源大小：压缩、移除未使用 CSS。 - 缩短关键路径长度：CSS 放头部，JS 放底部或 defer。

---

<a id="FB-03-CO-A-007"></a>
### FB-03-CO-A-007：什么是布局抖动（Layout Thrashing）？如何避免？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是布局抖动（Layout Thrashing）？如何避免。

**参考答案**：

布局抖动（Layout Thrashing）指在 JS 中交替进行「会修改样式的写操作」和「需要读取布局信息的读操作」，迫使浏览器在一帧内反复执行强制同步布局（Forced Synchronous Layout）。正常情况下浏览器会把样式修改攒到帧末统一计算；但一旦读取 `offsetWidth`、`offsetHeight`、`getBoundingClientRect()`、`scrollTop` 等属性，就必须立刻拿到最新结果，浏览器只能马上 flush 样式和布局队列。若在循环里 `el.style.width = box.offsetWidth + 1 + 'px'` 这样写一次读一次，N 个元素就触发 N 次完整布局，帧耗时暴涨。

避免方法：
- 读写分离：先把所有需要的布局值一次性读完缓存起来，再统一做写操作。
- 把写操作放进 `requestAnimationFrame` 回调，与浏览器渲染节奏对齐。
- 批量 DOM 修改用 DocumentFragment，或先脱离文档流操作后再挂回。
- 动画只改 `transform` / `opacity` 这类不触发布局的属性；复杂场景可用 FastDOM 等库自动调度读写。

排查时在 DevTools Performance 面板能看到紫色的 Layout 条反复出现，并伴随「Forced reflow」警告。




**评分维度**：
- 概念解释清楚（37%）。
- 能写出触发场景示例（25%）。
- 给出优化方案（38%）。

---

**常见错误**：

- 在循环里交替「读 `offsetWidth` → 写 `style`」，每个元素都触发一次强制同步布局，N 个元素就是 N 次重排。
- 以为所有样式修改都会立即重排，不知道浏览器本来会批量合并——是「读取布局值」强制 flush 了队列。
- 用防抖/节流来「解决」布局抖动：只是降低频率，没有消除读写交替这个根因。
- 不知道 `getBoundingClientRect()`、`scrollTop`、`clientHeight` 等读取同样会强制同步布局。



**口头回答版**：
> 布局抖动是指反复交替读取和写入会触发重排的属性，导致浏览器强制同步布局，性能急剧下降。 避免： - 批量读取，批量写入。 - 使用 requestAnimationFrame 延迟写操作。 - 使用 FastDOM 等库协调读写。

---

<a id="FB-03-CO-A-008"></a>
### FB-03-CO-A-008：解释合成层（Compositing Layer）和硬件加速。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释合成层（Compositing Layer）和硬件加速。。

**参考答案**：

合成层（Compositing Layer）是浏览器把页面中某些元素提升为独立图层（GraphicsLayer），各自单独栅格化后由合成器线程交给 GPU 合成为最终画面。有了独立图层，`transform`、`opacity` 这类动画可以只在合成阶段完成，跳过主线程的重排与重绘，因此才流畅。

常见提升条件：3D 变换（`translateZ(0)`、`translate3d`）、`will-change: transform/opacity`、`<video>`/`<canvas>`、有合成层后代且发生重叠的元素（隐式合成）等。硬件加速指的就是把图层合成与变换计算 offload 到 GPU，让主线程解脱出来。

但合成层不是免费的：每个层都要占一份位图内存（约 宽×高×4 字节），层过多会「层爆炸」，内存飙升、纹理上传 GPU 的开销反而拖慢低端设备；隐式合成还会让被覆盖的普通元素被意外提升，实际层数远超预期。实践原则：只给真正需要动画的元素提升，`will-change` 在动画结束后移除，并用 DevTools 的 Layers 面板观察层的数量和体积来验证效果。



**评分维度**：
- 合成层概念（37%）。
- 触发条件（25%）。
- 优缺点（38%）。

---

**常见错误**：

- 给大量元素无差别加 `will-change` 或 `translateZ(0)` 造成层爆炸：每个合成层按「宽×高×4 字节」占内存，低端机直接内存告警。
- 以为所有 CSS 动画都走 GPU 合成，不知道 `width`、`top`、`margin` 动画仍会触发重排重绘。
- 忽略隐式合成：被合成层覆盖的普通元素也会被意外提升，实际层数远超预期。
- 提升之后从不验证：不用 DevTools Layers 面板看层数与内存，优化效果全凭感觉。



**口头回答版**：
> - 合成层：浏览器将页面某些部分提升为独立图层，由 GPU 单独合成。 - 触发条件：transform、opacity、will-change、3D transform、video/canvas 等。 - 硬件加速：利用 GPU 处理图形合成，减轻 CPU 负担，动画更流畅。 - 代价：每个合成层都消耗内存，过多会导致内存压力。

---

<a id="FB-03-CO-A-009"></a>
### FB-03-CO-A-009：浏览器的同源策略是什么？跨域有哪些解决方案？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
浏览器的同源策略是什么？跨域有哪些解决方案。

**参考答案**：

同源策略限制不同源的文档或脚本相互访问，同源要求协议、域名、端口都相同。

解决方案：
- CORS（最标准，服务端配置响应头）。
- JSONP（只支持 GET，依赖回调函数，有安全风险，已逐渐淘汰）。
- 代理服务器（开发环境 webpack devServer.proxy，生产环境 Nginx/Node 反向代理）。
- postMessage（跨窗口/iframe 通信）。
- WebSocket（协议本身不限制跨域，但握手阶段受同源策略影响）。
- Nginx/服务端反向代理（把跨域转为同域）。

**评分维度**：
- 同源定义准确（30%）。
- 至少 4 种跨域方案（50%）。
- 能说明 CORS 是最推荐方案（20%）。

---

**常见错误**：

- 以为「跨域请求根本没发出去」——简单请求实际已到达服务器，是浏览器拦截了响应不让 JS 读取；预检（OPTIONS）失败的请求才是真正没发出。
- 用 `postMessage` 时不校验 `event.origin`、目标写死 `'*'`，等于把跨窗口通信敞开给恶意页面。
- 把 JSONP 当常规方案推荐，忽略它只支持 GET、回调注入有 XSS 风险，只应作为历史方案说明。
- 说不清预检请求的触发条件：自定义请求头、GET/POST 以外的方法、`Content-Type: application/json` 等。



**口头回答版**：
> 同源策略限制不同源的文档或脚本相互访问，同源要求协议、域名、端口都相同。 解决方案： - CORS（最标准，服务端配置响应头）。 - JSONP（只支持 GET，依赖回调函数，有安全风险，已逐渐淘汰）。 - 代理服务器（开发环境 webpack devServer.proxy，生产环境 Nginx/Node 反向代理）。

---

<a id="FB-03-CO-A-010"></a>
### FB-03-CO-A-010：什么是 Web Worker？它的作用和使用限制？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是 Web Worker？它的作用和使用限制。

**参考答案**：

Web Worker 让 JS 代码跑在浏览器主线程之外的后台线程，适合把大数据计算、图像处理、编解码、解析大型文件等 CPU 密集型任务移出主线程，避免阻塞 UI 渲染与交互响应。

要点：
- 通过 `new Worker('worker.js')` 创建，主线程与 Worker 用 `postMessage` 发消息、`onmessage` 接收；数据默认走结构化克隆（拷贝），传大对象有序列化开销，可用 Transferable（如 `ArrayBuffer`）零拷贝转移所有权，或在开启跨源隔离（COOP/COEP）后用 `SharedArrayBuffer` 共享内存。
- 限制：Worker 内没有 `window`、`document`，不能直接操作 DOM；访问不到主线程的变量和函数；加载受同源策略约束（跨域脚本需 CORS）。
- 成本：每个 Worker 是独立线程，创建与驻留有内存开销，通信有序列化成本，毫秒级小任务搬过去反而更慢，应按任务粒度权衡。
- 相关概念区分：`SharedWorker` 供多页面共享；`Service Worker` 是网络代理（拦截请求、离线缓存），不是拿来干计算的。打包器中常用 `new Worker(new URL('./w.ts', import.meta.url))` 的写法。




**评分维度**：
- 作用（37%）。
- 限制（38%）。
- 通信方式（25%）。

---

**常见错误**：

- 试图在 Worker 里操作 DOM 或访问 `window`/`document`，概念不清。
- 以为 `postMessage` 传对象是共享引用——默认是结构化克隆的拷贝，传大对象开销大，该用 Transferable 或 SharedArrayBuffer。
- 忽略 Worker 的创建与通信成本：毫秒级小任务搬进 Worker 反而更慢。
- 把 Service Worker 和 Web Worker 混为一谈：前者是网络代理，后者才是通用计算线程。



**口头回答版**：
> Web Worker 允许在后台线程运行 JS，不阻塞主线程。 作用： - 执行复杂计算、大数据处理、图像处理等耗时任务。 限制： - 无法直接访问 DOM。 - 与主线程通过 postMessage 通信。

---

<a id="FB-03-CP-A-001"></a>
### FB-03-CP-A-001：解释 requestAnimationFrame 和 setTimeout/setInterval 做动画的区别。

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释 requestAnimationFrame 和 setTimeout/setInterval 做动画的区别。。

**参考答案**：

`requestAnimationFrame`（rAF）和 `setTimeout`/`setInterval` 做动画的核心区别在于是否与浏览器渲染节奏对齐：

- rAF 由浏览器在每次重绘前调用，与屏幕刷新率同步（60Hz 屏幕约 16.7ms 一帧，120Hz 约 8.3ms），回调里做的 DOM/样式修改恰好赶上当前帧，不丢帧也不重复绘制。而 `setTimeout(fn, 16)` 只是「约 16ms 后入队」，精度受事件循环、主线程阻塞和嵌套钳制影响（HTML 规范规定定时器嵌套超过 5 层后最小间隔 4ms），回调可能落在帧中间导致掉帧。
- 页面不可见（切后台 Tab）时 rAF 自动暂停，省电省 CPU；`setInterval` 在后台只会被节流（Chrome 中最小约 1s）而非暂停，回前台时动画位置跳变。
- rAF 回调在一帧内批量执行，天然适合读写分离；定时器回调可能穿插在多帧之间，读写交替容易引发布局抖动。

实践经验：视觉动画用 rAF，或直接用 CSS 动画 / Web Animations API；定时器留给轮询、倒计时等与渲染无关的定时任务。另外 rAF 不是银弹：回调里做重计算或读写交替照样掉帧，需要把耗时任务拆小或移入 Worker。




**评分维度**：
- 与刷新率同步（37%）。
- 自动节流/暂停（38%）。
- setTimeout 的精度问题（25%）。

---

**常见错误**：

- 认为 `setTimeout(fn, 16)` 等价于 rAF，忽略定时器精度受事件循环和嵌套钳制（超过 5 层最小 4ms）影响，回调落点与帧边界无关。
- 不知道切后台 Tab 时 rAF 自动暂停而 `setInterval` 只被节流到约 1s——动画跳变、后台空耗 CPU。
- 用 rAF 做与渲染无关的定时逻辑（轮询、倒计时），页面一隐藏逻辑就停摆。
- 以为用了 rAF 就不会掉帧：回调内做重计算、读写交替照样造成长帧。



**口头回答版**：
> - requestAnimationFrame 与显示器刷新率同步（通常 60fps），自动节流，节省电量。 - setTimeout/setInterval 时间精度低，可能丢帧、造成卡顿，后台运行时仍执行。 - requestAnimationFrame 在页面不可见时自动暂停，性能更好。

---

<a id="FB-03-PE-P-003"></a>
### FB-03-PE-P-003：浏览器是如何保证渲染进程安全的？什么是站点隔离（Site Isolation）？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
浏览器是如何保证渲染进程安全的？什么是站点隔离（Site Isolation）。

**参考答案**：

现代浏览器用多进程架构隔离风险：每个标签页（或其中的站点）运行在独立渲染进程，进程内是 Blink/V8，整体运行在沙箱（Sandbox）中，不能直接访问文件系统和其他进程内存，跨进程只能走 IPC。一个页面崩溃只影响自己的进程。

站点隔离（Site Isolation）是 Chrome 在 Spectre/Meltdown 侧信道攻击后强化的策略：以「站点」（eTLD+1，如 a.example.com 与 b.example.com 算同站，example.com 与 other.com 算跨站）为单位分配进程，即使跨站 iframe 嵌在同一页面里，也会被拆到不同渲染进程（out-of-process iframe）。这样恶意站点无法利用 Spectre 这类基于 CPU 缓存时序的攻击读取同进程内其他站点的内存（密码、私密数据等）。

配套机制还有跨源隔离（`Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy`，开启后才解锁 `SharedArrayBuffer`、高精度计时器）、CSP 与同源策略。代价是进程数变多、内存占用上升（Chrome 官方口径约增加一成），浏览器会按设备内存动态调整进程数量。




**评分维度**：
- 多进程隔离（37%）。
- 站点隔离概念和目的（38%）。
- 提到 Spectre 等侧信道攻击防护（25%）。

---

**常见错误**：

- 把「进程隔离」和「同源策略」混为一谈：前者是进程级内存隔离，后者是脚本访问规则，层次不同。
- 以为同一标签页内的 iframe 都跑在同一渲染进程，不知道站点隔离会把跨站 iframe 拆成独立进程（OOPIF）。
- 说不出站点隔离是 Spectre/Meltdown 侧信道攻击催生的，不理解它防的是「跨站读取同进程内存」。
- 忽略代价与配套：进程变多内存上涨，且跨源隔离（COOP/COEP）才解锁 SharedArrayBuffer。



**口头回答版**：
> - 每个标签页运行在独立渲染进程，一个页面崩溃不影响其他页面。 - 站点隔离：不同站点（不同 eTLD+1）即使在一个标签页内，也运行在不同进程中，防止恶意站点通过 Spectre 等漏洞读取其他站点内存。 - 同源策略、CSP、沙箱机制共同保障安全。

---

<a id="FB-03-CO-P-009"></a>
### FB-03-CO-P-009：详细描述 Chrome 的合成器线程（Compositor Thread）和主线程的关系。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
详细描述 Chrome 的合成器线程（Compositor Thread）和主线程的关系。。

**参考答案**：

Chrome 渲染进程内，主线程负责解析 HTML/CSS、执行 JS、样式计算、布局（Layout）、分层并生成绘制记录（Paint / display list）；栅格化线程把图块栅格化成位图；合成器线程（Compositor Thread）把各图层的栅格结果按变换、裁剪、透明度合成为最终帧，经 Viz 进程交给 GPU 显示。

两者关系的关键在于分工带来的流畅度红利：滚动、捏合缩放、`transform`/`opacity` 动画这类只影响合成的操作，合成器线程可以独立完成，完全不等主线程——这就是「主线程被长任务卡住时页面仍能滚动」的原因。但有两类例外：一是输入事件，如果元素注册了非 passive 的 `wheel`/`touchmove` 监听器，合成器必须先等主线程执行完回调才知道是否 `preventDefault`，这块区域称为非快速滚动区域（non-fast scrollable region）；二是动画修改了触发布局或绘制的属性（`width`、`top`、`background` 等），每帧都得回主线程跑完整渲染流水线，合成器帮不上忙。

实践结论：动画只改 `transform`/`opacity`，滚动监听加 `{ passive: true }`，长任务拆小，才能把更多工作留在合成器线程，保证 60fps。



**评分维度**：
- 主线程职责（37%）。
- 合成器线程职责（38%）。
- 独立处理输入事件的能力（25%）。

---

**常见错误**：

- 以为所有滚动都天然流畅——元素注册了非 passive 的 `wheel`/`touchmove` 监听时，合成器必须等主线程跑完回调，滚动照样卡。
- 认为所有动画都能甩给合成器，不知道改 `width`/`top`/`left` 每帧都要回主线程走完整渲染流水线。
- 分不清职责边界：主线程管 JS、样式、布局、绘制记录，合成器线程管栅格结果的合成与滚动缩放。
- 不知道输入事件先到合成器线程做命中测试，能否快速响应滚动取决于非快速滚动区域的判定。



**口头回答版**：
> - 主线程：解析 HTML、执行 JS、样式计算、布局、绘制指令生成。 - 合成器线程：接收主线程生成的图层和绘制信息，进行图层合成，生成最终帧交给 GPU。 - 滚动、缩放等操作可由合成器线程独立处理，不必等待主线程，因此流畅。 - 如果主线程被 JS 阻塞，合成器线程仍可处理滚动等操作（除非需要主线程重新生成内容）。

---

<a id="FB-03-PE-P-004"></a>
### FB-03-PE-P-004：如何分析并优化首屏加载时间（FCP/LCP）？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何分析并优化首屏加载时间（FCP/LCP）。

**参考答案**：

- 减少关键资源体积和数量：压缩、Tree Shaking、按需加载。
- 优化 CSS：提取关键 CSS 内联，非关键 CSS 延迟加载。
- 优化图片：WebP/AVIF、懒加载、响应式图片。
- 使用 CDN 和 HTTP/2/HTTP/3。
- 服务端渲染（SSR）或静态生成（SSG）。
- 预加载关键资源：`<link rel="preload">`。
- 减少主线程长任务，避免阻塞渲染。


**评分维度**：
- FCP/LCP 概念（20%）。
- 至少 5 个优化手段（60%）。
- 提到性能指标测量（20%）。

---

**常见错误**：

- 不测量直接套优化清单——应先用 Lighthouse、DevTools Performance、CrUX/RUM 定位瓶颈在 TTFB、资源体积还是主线程长任务。
- 给 LCP 元素（首屏大图）加 `loading="lazy"` 或包一层懒加载组件，反而拖慢最大内容绘制。
- 只盯前端资源忽略服务端 TTFB：SSR 慢、接口慢时前端再怎么优化也救不了 FCP。
- 把 preload 当万能药：预加载过多资源会与关键请求抢带宽，真正关键的资源优先级反而被稀释。



**口头回答版**：
> - 减少关键资源体积和数量：压缩、Tree Shaking、按需加载。 - 优化 CSS：提取关键 CSS 内联，非关键 CSS 延迟加载。 - 优化图片：WebP/AVIF、懒加载、响应式图片。 - 使用 CDN 和 HTTP/2/HTTP/3。

---

<a id="FB-03-CO-P-010"></a>
### FB-03-CO-P-010：Service Worker 是什么？它能做什么？生命周期是怎样的？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
Service Worker 是什么？它能做什么？生命周期是怎样的。

**参考答案**：

Service Worker 是浏览器在后台独立线程运行的可编程网络代理：页面发出的请求会先经过它的 `fetch` 事件，因此可以拦截请求、读写 Cache Storage 实现离线缓存，还支持 Push 推送与后台同步（Background Sync）。它不能访问 DOM，必须 HTTPS（localhost 除外），作用域由注册路径决定。

生命周期：
1. 注册：`navigator.serviceWorker.register('/sw.js')`，浏览器下载脚本并与已注册版本做字节对比，有变化才进入安装。
2. 安装（install）：在 `install` 事件里用 `event.waitUntil` 预缓存 App Shell 核心资源，任何一个资源失败则整个安装作废。
3. 等待（waiting）：旧 SW 仍在控制页面时新 SW 默认等待，直到所有受控页面关闭；可用 `skipWaiting()` 跳过。
4. 激活（activate）：适合清理旧版本缓存（遍历 `caches.keys()` 删除过期项），可配合 `clients.claim()` 立即接管页面。
5. 空闲/终止：无事件时被浏览器回收，事件到来再唤醒，因此不能依赖内存中的全局状态。

更新策略上要注意「用户开着页面时缓存被换掉」的版本一致性，常见做法是提示用户刷新，或监听 `controllerchange` 自动刷新页面。



**评分维度**：
- 作用和特点（37%）。
- 生命周期阶段（50%）。
- 提到 HTTPS 要求（13%）。

---

**常见错误**：

- 生命周期顺序说错（注册→安装→（等待）→激活），不知道新 SW 默认要等旧 SW 控制的所有页面关闭才激活。
- 不知道 `skipWaiting()` 与 `clients.claim()` 的作用，线上更新了 SW 却让用户看到旧缓存。
- 在 SW 全局作用域存状态，忽略它空闲即被终止、事件到来才唤醒，内存状态不可靠。
- 忘记 HTTPS 强制要求（localhost 除外），或把 Service Worker 当 Web Worker 拿去做 CPU 密集计算。



**口头回答版**：
> Service Worker 是运行在浏览器后台的独立线程脚本，可拦截网络请求、管理缓存、推送通知、后台同步。 生命周期： 1. 注册（register）。 2. 安装（install）：适合预缓存核心资源。 3. 激活（activate）：清理旧缓存。

---

<a id="FB-03-SD-P-001"></a>
### FB-03-SD-P-001：如何设计一个高性能的虚拟列表（Virtual List）？

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何设计一个高性能的虚拟列表（Virtual List）。

**参考答案**：

核心思路：只渲染可视区域及其缓冲区的 DOM 节点，滚动时动态更新。

实现要点：
- 计算总高度：itemCount × itemHeight（固定高度）或累计高度（动态高度）。
- 根据 scrollTop 计算起始索引和结束索引。
- 用 transform/absolute 定位可见节点，保持滚动位置。
- 对动态高度项，缓存已测量高度，预估未测量项。
- 使用 requestAnimationFrame 优化滚动更新。


**评分维度**：
- 核心思路（37%）。
- 固定/动态高度处理（38%）。
- 缓冲区和性能优化（25%）。

---

**常见错误**：

- 不定高场景直接套「scrollTop ÷ 固定行高」公式，实际高度与预估值的偏差累积导致滚动条乱跳、定位错位；应先预估再实测修正。
- 缓冲区（overscan）开太小，快速滚动白屏；开太大又失去虚拟化意义，不会按帧预算调优。
- 忘记给容器撑出总高度（占位元素或 padding），导致没有滚动条或可滚动范围错误。
- 只解决 DOM 数量问题不管数据本身：十万条数据一次性拉进前端内存，接口和内存先崩。



**口头回答版**：
> 核心思路：只渲染可视区域及其缓冲区的 DOM 节点，滚动时动态更新。 实现要点： - 计算总高度：itemCount × itemHeight（固定高度）或累计高度（动态高度）。 - 根据 scrollTop 计算起始索引和结束索引。 - 用 transform/absolute 定位可见节点，保持滚动位置。

---

<a id="FB-03-SC-P-002"></a>
### FB-03-SC-P-002：浏览器的内存泄漏常见场景有哪些？如何排查？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
浏览器的内存泄漏常见场景有哪些？如何排查。

**参考答案**：

常见场景：
- 意外全局变量。
- 未清除的定时器、事件监听器。
- 闭包持有大量不再使用的数据。
- DOM 引用未释放。
- console.log 的对象被 DevTools 持有。
- 脱离 DOM 树的节点仍被 JS 引用。

排查：
- Chrome DevTools Memory 面板：Heap Snapshot、Allocation Timeline。
- Performance 面板观察内存曲线。
- 使用 PerformanceMonitor API 或 `performance.memory`（有限支持）。

**评分维度**：
- 至少 4 个泄漏场景（50%）。
- 排查工具和方法（50%）。

---

**常见错误**：

- SPA 路由切换后忘记清理定时器、全局事件监听和 store/event bus 订阅，组件卸载了回调还在跑——这是业务里最常见的泄漏源。
- 把「闭包」笼统当成泄漏：只有闭包意外持有了本该释放的大对象才构成泄漏。
- 排查时只盯 Performance 面板的内存曲线，不会拍两份 Heap Snapshot 做对比、按 Retained Size 排序找支配者（Dominator）。
- 忘记 detached DOM：节点已从文档移除但仍被 JS 变量或缓存引用，整棵子树无法回收。



**口头回答版**：
> 常见场景： - 意外全局变量。 - 未清除的定时器、事件监听器。 - 闭包持有大量不再使用的数据。 - DOM 引用未释放。

---

<a id="FB-03-CO-P-011"></a>
### FB-03-CO-P-011：什么是 Web Vitals？LCP、INP、CLS 分别衡量什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是 Web Vitals？LCP、INP、CLS 分别衡量什么。

**参考答案**：

Web Vitals 是 Google 提出的核心网页体验指标，用于衡量真实用户体验：

- **LCP（Largest Contentful Paint）**：最大内容绘制时间，衡量首屏加载速度。目标 ≤ 2.5s。
- **INP（Interaction to Next Paint）**：交互到下一次绘制的时间，衡量交互响应速度。目标 ≤ 200ms。
- **CLS（Cumulative Layout Shift）**：累积布局偏移，衡量视觉稳定性。目标 ≤ 0.1。

INP 比 FID 更全面，因为它测量整个页面生命周期内多次交互的延迟，而不是只测首次交互。

测量示例：

```js
new PerformanceObserver((list) => {
  const entries = list.getEntries();
  console.log("LCP:", entries[entries.length - 1].startTime);
}).observe({ type: "largest-contentful-paint", buffered: true });
```

**评分维度**：
- 三个指标含义正确（40%）。
- 能说出目标值（20%）。
- 能解释 INP 与 FID 区别（20%）。
- 能写出简单测量代码（20%）。

---

**常见错误**：

- 还把 FID 当核心交互指标——它已于 2024 年 3 月被 INP 取代，INP 覆盖页面整个生命周期的交互而非仅首次。
- 混淆实验室数据（Lighthouse 本地跑分）与字段数据（CrUX/RUM 真实用户），优化决策应以 75 分位的字段数据为准。
- 把 LCP 理解成「页面加载完成时间」——它是视口内最大内容元素的渲染时间，图片懒加载、纯客户端渲染都会拖累它。
- 背不出目标阈值：LCP ≤ 2.5s、INP ≤ 200ms、CLS ≤ 0.1。



**口头回答版**：
> Web Vitals 是 Google 提出的核心网页体验指标，用于衡量真实用户体验： - LCP（Largest Contentful Paint）：最大内容绘制时间，衡量首屏加载速度。 目标 ≤ 2.5s。 - INP（Interaction to Next Paint）：交互到下一次绘制的时间，衡量交互响应速度。 目标 ≤ 200ms。

---

<a id="FB-03-CO-P-012"></a>
### FB-03-CO-P-012：什么是 Passkeys？相比传统密码有什么优势？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是 Passkeys？相比传统密码有什么优势。

**参考答案**：

Passkeys 是基于 FIDO2 / WebAuthn 的无密码认证技术，使用设备上的公钥密码学和生物识别/PIN 完成登录。

优势：
- 无需记忆密码。
- 抵抗钓鱼攻击：私钥绑定域名，无法跨站使用。
- 私钥只保存在用户设备，服务器只存公钥，降低数据泄露风险。
- 天然抵抗重放攻击。

前端关键 API：
- `navigator.credentials.create({ publicKey: ... })` 注册 Passkey。
- `navigator.credentials.get({ publicKey: ... })` 使用 Passkey 登录。

注意事项：需要 HTTPS；不同平台同步机制不同；生产环境应保留降级认证方案。

**评分维度**：
- 能解释 Passkeys 基本原理（30%）。
- 能说出 3 个以上优势（30%）。
- 能提到 WebAuthn API（20%）。
- 能说明兼容性和降级（20%）。

---

**常见错误**：

- 以为私钥或生物特征会上传服务器——服务器只存公钥，私钥不出设备（或仅经端到端加密在云端同步）。
- 认为换手机 Passkey 就丢：iCloud 钥匙串、Google 密码管理器等支持跨设备同步，也可用扫码跨设备认证。
- 忽略账号恢复与降级链路：用户丢设备、平台不支持时必须有备用认证方式，不能一刀切砍掉密码。
- 混淆 Passkeys 与浏览器「记住密码」自动填充：前者是公私钥挑战-应答、天然抗钓鱼，后者仍是共享密钥。



**口头回答版**：
> Passkeys 是基于 FIDO2 / WebAuthn 的无密码认证技术，使用设备上的公钥密码学和生物识别/PIN 完成登录。 优势： - 无需记忆密码。 - 抵抗钓鱼攻击：私钥绑定域名，无法跨站使用。 - 私钥只保存在用户设备，服务器只存公钥，降低数据泄露风险。

---

<a id="FB-03-CO-P-013"></a>
### FB-03-CO-P-013：什么是 RenderingNG？它对前端开发者有什么意义？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：03 Browser
**标签**：性能、主线程、Service Worker、渲染流水线、重排
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是 RenderingNG？它对前端开发者有什么意义。

**参考答案**：

RenderingNG 是 Chromium 的现代化渲染架构升级，包括 Viz 合成服务、LayoutNG、CompositeAfterPaint、BlinkNG 等模块。

目标：
- 把渲染流程模块化、并行化、可预测化。
- 解决旧布局引擎复杂性和跨平台不一致问题。
- 支持新 CSS 特性和 API（如 container queries、View Transitions）。

对前端开发者的意义：
- 更稳定的跨浏览器渲染行为。
- 更流畅的动画和滚动体验。
- 更强的硬件加速能力。
- 新 Web 平台特性能更快落地。

**评分维度**：
- 能解释 RenderingNG 是什么（30%）。
- 能说明核心模块或目标（30%）。
- 能阐述对前端开发的影响（40%）。

---
---

> **领域编号**：F03 浏览器  
> **最后更新**：2026-06-24

**常见错误**：

- 把 RenderingNG 当成某个具体的新 API 或 CSS 属性，不知道它是 Chromium 渲染架构的整体重构（LayoutNG、CompositeAfterPaint、BlinkNG、Viz 等）。
- 认为渲染引擎升级对开发者完全透明，忽略它解锁了 container queries、View Transitions 等新能力，并修复了大量历史布局 bug。
- 说不出任何子模块或设计目标（模块化、并行化、可预测），只停留在「渲染更快了」的泛泛而谈。



**口头回答版**：
> RenderingNG 是 Chromium 的现代化渲染架构升级，包括 Viz 合成服务、LayoutNG、CompositeAfterPaint、BlinkNG 等模块。 目标： - 把渲染流程模块化、并行化、可预测化。 - 解决旧布局引擎复杂性和跨平台不一致问题。 - 支持新 CSS 特性和 API（如 container queries、View Transitions）。























