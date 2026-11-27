# 可视化与图形 面试题

> 本题库共收录 **65** 道面试题（基础 14 / 进阶 28 / 深入 14 / 架构 9）。
> 本文件收录 可视化与图形 相关面试题，目标题量 100 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、框架原理题、性能优化题、工程化题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（8 道）{#basic}

<a id="FB-34-CO-B-001"></a>
### FB-34-CO-B-001：Canvas、SVG、WebGL、WebGPU 有什么区别？如何选择？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：Canvas、SVG、WebGL、WebGPU、技术选型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从渲染对象、接口层级、性能特征、适用场景等维度，对比 `canvas`、`svg`、`webgl`、`webgpu`，并给出选型建议。

**参考答案**：

核心区别：

| 维度 | Canvas 2D | SVG | WebGL | WebGPU |
|------|-----------|-----|-------|--------|
| 渲染模型 | 位图（立即模式） | 矢量 DOM | GPU 光栅化 | 现代 GPU 计算/图形 |
| API 层级 | 较高，命令式绘图 | 声明式 DOM | 较低，接近 GPU | 更低，显式管线 |
| 元素数量 | 适合大量简单图形 | 元素过多 DOM 重 | 可处理百万级顶点 | 可处理更大量计算 |
| 交互实现 | 手动命中检测 | DOM 事件天然支持 | 手动射线检测 | 手动射线检测 |
| 缩放清晰度 | 依赖分辨率 | 无损矢量 | 依赖分辨率/抗锯齿 | 依赖分辨率/抗锯齿 |
| 浏览器支持 | 广泛 | 广泛 | 较广，IE 需 polyfill | 较新，现代浏览器 |

选型建议：

- **SVG**：静态图标、简单图表、需要 CSS/ARIA 与 DOM 事件、元素数量 < 几千。
- **Canvas 2D**：动态 2D 游戏、复杂自定义图表、需要频繁重绘、对 DOM 节点数量敏感。
- **WebGL**：3D 场景、大规模 2D/3D 散点、热力图、粒子系统、需要 GPU 并行加速。
- **WebGPU**：下一代计算密集型可视化（大规模体渲染、GPU 聚类、AI 推理可视化），适合长期演进项目。

最佳实践：

- 先用高层图表库（ECharts、AntV）评估，不满足性能/定制需求再下沉到 Canvas/WebGL。
- 同屏元素超过 1-2 万时，优先考虑 Canvas/WebGL；超过 10 万时，考虑 WebGL 或数据聚合。

**评分维度**：
- 能准确区分四种技术的渲染模型与 API 层级（40%）
- 能结合元素数量、交互方式、缩放需求给出选型（35%）
- 能提到“先高层库再下沉”的工程思路（25%）

**常见错误**：
- 认为 Canvas 一定比 SVG 快（SVG 在少量元素+DOM 事件时开发效率更高）。
- 把 WebGL 当作“更快的 Canvas 2D”，忽略显存、着色器、管线等复杂度。
- 忽略 WebGPU 目前生态与浏览器兼容性成本。

**延伸追问**：
- 如果要在 Canvas 中支持 10 万个点的鼠标悬停，你会怎么做命中检测？
- 移动端对 WebGL/WebGPU 的支持和功耗有什么影响？

**相关题目**：
- [FB-34-CO-B-002 矢量与栅格](#FB-34-CO-B-002)
- [FB-34-CP-P-017 底层渲染技术权衡](#FB-34-CP-P-017)

**参考资源**：
- [MDN - Canvas API](https://developer.mozilla.org/zh-CN/docs/Web/API/Canvas_API)
- [MDN - SVG](https://developer.mozilla.org/zh-CN/docs/Web/SVG)
- [MDN - WebGL](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API)
- [MDN - WebGPU](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGPU_API)

**口头回答版**：
> Canvas 是位图命令式绘图，适合频繁重绘的自定义图形；SVG 是矢量 DOM，适合静态图标、可缩放、需要 DOM 事件的场景；WebGL 调用 GPU，适合 3D 和超大规模数据点；WebGPU 是下一代更底层的 GPU API，适合计算密集型可视化但兼容性还在成熟。选型时先看元素数量和交互复杂度，少量元素用 SVG，多了用 Canvas，海量用 WebGL/WebGPU，业务优先从高层库开始。

---

<a id="FB-34-CO-B-002"></a>
### FB-34-CO-B-002：矢量图形与栅格图形有何区别？SVG 和 Canvas 分别适合什么场景？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：34 可视化与图形
**标签**：SVG、Canvas、矢量、栅格、响应式
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释矢量图形与栅格图形的本质区别，并说明 SVG 和 Canvas 2D 在可视化项目中的典型适用场景。

**参考答案**：

- **矢量图形**：由几何描述（点、线、曲线、填充规则）定义，缩放时不会失真，文件通常较小，适合图标、图表、地图。
- **栅格图形**：由像素矩阵定义，缩放会模糊或锯齿，适合照片、复杂纹理、实时渲染输出。

SVG 与 Canvas 场景对比：

| 场景 | SVG | Canvas 2D |
|------|-----|-----------|
| 元素数量 | 少量到几千 | 几千到几十万 |
| 交互 | DOM 事件直接绑定 | 手动坐标命中检测 |
| 样式控制 | CSS / 属性 | 绘图 API 或程序化生成 |
| 可访问性 | 原生支持 `title`、`aria-*` | 需额外实现 |
| 动态重绘 | DOM 局部更新 | 全屏位图重绘 |
| 导出 | 矢量文件（.svg） | 位图（.png/.jpg） |

最佳实践：

- 业务图表、仪表板、可缩放插图优先 SVG 或基于 SVG 的库。
- 游戏、图像处理、大规模数据渲染、需要每帧重绘的动画优先 Canvas。

**评分维度**：
- 能解释矢量/栅格的本质差异（40%）
- 能从元素数量、交互、可访问性对比 SVG/Canvas（35%）
- 能给出典型场景举例（25%）

**常见错误**：
- 认为 SVG 性能永远优于 Canvas（SVG DOM 节点多时重排很重）。
- 忽略 Canvas 在可访问性上的短板。
- 把“矢量”等同于“小文件”，复杂 SVG 滤镜和路径也可能很大。

**延伸追问**：
- 在 Retina/高 DPR 屏幕上，Canvas 如何避免模糊？
- SVG 的 `viewBox` 和 `preserveAspectRatio` 如何配合实现响应式？

**相关题目**：
- [FB-34-CO-B-001 Canvas vs SVG vs WebGL vs WebGPU](#FB-34-CO-B-001)
- [FB-34-CO-B-006 响应式图表设计](#FB-34-CO-B-006)

**参考资源**：
- [MDN - SVG 教程](https://developer.mozilla.org/zh-CN/docs/Web/SVG/Tutorial)
- [MDN - Canvas 教程](https://developer.mozilla.org/zh-CN/docs/Web/API/Canvas_API/Tutorial)

**口头回答版**：
> 矢量图是用几何公式描述的，放大不会失真；栅格图是像素点阵，放大会模糊。SVG 是矢量，适合元素不多、需要交互和可访问性的图表；Canvas 是位图，适合元素很多、需要频繁重绘的动画和游戏场景。

---

<a id="FB-34-CO-B-003"></a>
### FB-34-CO-B-003：D3.js 的核心思想是什么？为什么它被称为“数据驱动文档”？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：D3.js、数据驱动、数据绑定、DOM
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 D3.js 的核心理念“数据驱动文档（Data-Driven Documents）”，并说明它与其他高层图表库的本质区别。

**参考答案**：

D3.js 不是“图表模板库”，而是一套将数据映射到 DOM（或 Canvas/SVG）的工具集。它的核心思想：

1. **数据绑定（Data Binding）**：把数组中的每个数据项与 DOM 元素一一对应。
2. **数据驱动更新（Data-Driven Update）**：数据变化时，通过 enter/update/exit 模式增删改 DOM。
3. **声明式转换（Transformations, not Representations）**：提供比例尺、布局、插值、选择器等原语，由开发者组合出任意图表。

与其他图表库的区别：

| 维度 | D3.js | ECharts / AntV / Highcharts |
|------|-------|-----------------------------|
| 抽象层级 | 底层工具集 | 高层封装 |
| 灵活性 | 可绘制任意可视化 | 受限于内置图表类型 |
| 学习成本 | 高 | 低 |
| 适用场景 | 定制可视化、探索性项目 | 标准业务图表 |

最佳实践：

- 当业务需要非标准、高度定制的可视化时用 D3；标准线图/柱状图/饼图用高层库更快。
- D3 可以与 React/Vue 结合，但需注意 DOM 所有权冲突，常用“D3 计算 + React 渲染”模式。

**评分维度**：
- 能说明“数据驱动文档”的含义（40%）
- 能解释数据绑定与 enter/update/exit 模式（35%）
- 能对比 D3 与高层图表库（25%）

**常见错误**：
- 把 D3 当作“另一种 ECharts”，只会调用封装好的组件。
- 在 React 中直接用 D3 操作 DOM 而不做生命周期隔离。
- 忽略 D3 的模块化和版本差异（v4+ 模块化、v6/v7 API 变化）。

**延伸追问**：
- D3 的 `selection.join()` 做了什么？
- 在 React 里使用 D3，应该如何避免冲突？

**相关题目**：
- [FB-34-CD-A-014 D3 比例尺与选择器](#FB-34-CD-A-014)
- [FB-34-FS-P-018 D3 join 模式演进](#FB-34-FS-P-018)

**参考资源**：
- [D3 官方文档](https://d3js.org/)
- [D3 数据绑定与 join](https://observablehq.com/@d3/selection-join)

**口头回答版**：
> D3.js 的核心是“数据驱动文档”，就是把数据绑定到 DOM 元素上，数据变了，DOM 就按 enter、update、exit 模式更新。它不是固定图表库，而是一套工具集，比例尺、布局、选择器可以自由组合。和 ECharts 比，D3 更灵活但学习成本高，适合定制化可视化。

---

<a id="FB-34-CO-B-004"></a>
### FB-34-CO-B-004：ECharts、AntV、Highcharts 等高层图表库与 D3.js 的本质区别是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：ECharts、AntV、图表库、技术选型
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请对比 ECharts、AntV、Highcharts 等高层图表库与 D3.js，说明它们的抽象层级、使用方式与适用场景差异。

**参考答案**：

高层图表库提供“图表类型”抽象，开发者通过配置 `option` 或 `spec` 即可生成图表；D3.js 提供“图形原语”，开发者自己组合生成图表。

常见高层库特点：

| 库 | 渲染后端 | 特色 | 典型场景 |
|----|----------|------|----------|
| ECharts | Canvas/SVG 可选 | 配置驱动、生态丰富、中文文档 | 业务仪表板、大屏 |
| AntV（G2/G2Plot/L7） | Canvas/SVG/WebGL | 图形语法、地理、关系图 | 阿里系业务、复杂关系/地理 |
| Highcharts | SVG | 商业支持、兼容性好 | 企业报表、付费项目 |

与 D3 的区别：

- **开发效率**：高层库快，D3 慢。
- **可定制性**：D3 高，高层库受 schema 限制。
- **性能上限**：D3 可优化到接近底层，高层库受框架约束。
- **维护成本**：高层库社区维护，D3 自定义代码需自行维护。

最佳实践：

- 80% 的标准图表用高层库；20% 的特殊需求再用 D3 或自定义渲染。
- 选型时考虑团队熟悉度、国际化、商业授权、扩展机制。

**评分维度**：
- 能区分“配置型图表库”与“底层工具集”（40%）
- 能简述 ECharts/AntV/Highcharts 的特点（30%）
- 能给出选型建议（30%）

**常见错误**：
- 认为高层库性能一定差（ECharts Canvas 模式可处理大量数据）。
- 在简单场景硬上 D3，增加不必要成本。
- 忽略商业授权（Highcharts、FusionCharts 等）。

**延伸追问**：
- ECharts 的 `option` 和 AntV G2 的 `spec` 在理念上有什么不同？
- 高层图表库的扩展机制（如 ECharts 自定义 series、AntV 自定义 shape）如何实现？

**相关题目**：
- [FB-34-CO-B-003 D3 核心思想](#FB-34-CO-B-003)
- [FB-34-FS-A-011 ECharts 更新机制](#FB-34-FS-A-011)

**参考资源**：
- [ECharts 文档](https://echarts.apache.org/zh/option.html)
- [AntV 文档](https://antv.antgroup.com/)

**口头回答版**：
> ECharts、AntV、Highcharts 属于高层图表库，开发者传一个配置对象就能出图；D3 是底层工具集，需要自己绑定数据、画图形。高层库开发快、适合标准业务图表；D3 灵活、适合高度定制。选型看团队熟悉度和定制需求，大部分业务优先用高层库。

---

<a id="FB-34-CA-B-005"></a>
### FB-34-CA-B-005：下面两段代码分别用 Canvas 和 SVG 绘制一个矩形，二者在事件处理、缩放和样式修改上有何不同？

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：34 可视化与图形
**标签**：Canvas、SVG、代码分析、交互
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<!-- SVG -->
<svg width="200" height="200">
  <rect id="svgRect" x="10" y="10" width="100" height="80" fill="blue" />
</svg>
```

```js
// Canvas
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');
ctx.fillStyle = 'blue';
ctx.fillRect(10, 10, 100, 80);
```

请分析两种方式在事件处理、缩放清晰度、动态修改样式三个方面的差异。

**参考答案**：

- **事件处理**：
  - SVG：`rect` 是独立 DOM 节点，可直接绑定 `click`、`mouseenter` 等事件。
  - Canvas：矩形只是像素颜色，没有对象，需要手动做命中检测（如判断鼠标坐标是否在 `10,10,100,80` 内）。

- **缩放清晰度**：
  - SVG：矢量，放大不失真。
  - Canvas：位图，放大后边缘锯齿，高 DPR 屏需手动缩放 `canvas` 尺寸和 `ctx.scale`。

- **样式修改**：
  - SVG：直接修改属性或 CSS 类，浏览器局部重绘。
  - Canvas：需要清空画布并重绘，无法单独修改一个已绘制图形的属性。

示例：Canvas 命中检测

```js
canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const hit = x >= 10 && x <= 110 && y >= 10 && y <= 90;
  console.log('hover rect?', hit);
});
```

**评分维度**：
- 正确指出 SVG 可事件绑定、Canvas 需命中检测（40%）
- 正确说明矢量/位图缩放差异（30%）
- 正确说明 Canvas 需重绘、SVG 可局部更新（30%）

**常见错误**：
- 认为 Canvas 也能直接给矩形绑定事件。
- 忽略 Canvas 的坐标系与 CSS 尺寸差异导致命中检测偏移。
- 认为 SVG 动画一定比 Canvas 快。

**延伸追问**：
- 如果 Canvas 里有 1000 个矩形需要分别绑定事件，怎样优化命中检测？
- 高 DPR 屏幕下 Canvas 如何保持清晰？

**相关题目**：
- [FB-34-CO-B-001 Canvas vs SVG](#FB-34-CO-B-001)
- [FB-34-CD-B-008 Canvas 柱状图 Tooltip](#FB-34-CD-B-008)

**参考资源**：
- [MDN - getBoundingClientRect](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/getBoundingClientRect)

**口头回答版**：
> SVG 的矩形是 DOM 节点，可以直接绑定事件，改属性或 CSS 就行；Canvas 画完就是像素，要自己做命中检测，改样式必须清空重绘。放大时 SVG 是矢量不会失真，Canvas 是位图会锯齿。

---

<a id="FB-34-CO-B-006"></a>
### FB-34-CO-B-006：响应式图表设计的基本原则有哪些？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：响应式、图表、SVG、Canvas
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明在设计响应式图表时应遵循的基本原则，以及 SVG 与 Canvas 在响应式实现上的差异。

**参考答案**：

响应式图表设计原则：

1. **容器感知**：图表组件应监听容器尺寸变化（`ResizeObserver` 或窗口 resize），而非仅监听窗口事件。
2. **比例尺/布局自适应**：坐标轴、边距、字体大小、图例位置随宽度变化动态调整。
3. **密度降级**：小屏幕时减少标签、隐藏次要元素、简化图例。
4. **矢量 vs 位图重绘**：SVG 通过 `viewBox` 可自动缩放；Canvas 需要重新设置宽高并 redraw。
5. **性能边界**：频繁 resize 时防抖/节流，避免每帧重算布局。

SVG 响应式示例：

```html
<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid meet" width="100%" height="100%">
  <!-- shapes -->
</svg>
```

Canvas 响应式示例：

```js
function resize() {
  const dpr = window.devicePixelRatio || 1;
  const { width, height } = canvas.getBoundingClientRect();
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw(); // 重绘
}
```

最佳实践：

- 在 React/Vue 中封装图表容器组件，统一处理 resize、DPR、主题。
- 对移动端做手指缩放/平移适配，事件坐标需做 DPR 校正。

**评分维度**：
- 能列出 3 条以上响应式原则（40%）
- 能区分 SVG viewBox 与 Canvas 重绘机制（35%）
- 能提到 ResizeObserver 与防抖（25%）

**常见错误**：
- 只在 `window.resize` 中处理，忽略容器自身变化。
- Canvas 不处理 DPR，导致高清屏模糊。
- 小屏直接等比压缩，导致文字和标签重叠。

**延伸追问**：
- 如何在 SVG 中实现小屏幕自动隐藏坐标轴标签？
- Canvas 在 resize 时如何保存用户当前的缩放/平移状态？

**相关题目**：
- [FB-34-CO-B-002 SVG vs Canvas](#FB-34-CO-B-002)
- [FB-34-SC-A-010 大数据散点图优化](#FB-34-SC-A-010)

**参考资源**：
- [MDN - ResizeObserver](https://developer.mozilla.org/zh-CN/docs/Web/API/ResizeObserver)

**口头回答版**：
> 响应式图表首先要监听容器尺寸变化，用 ResizeObserver 最好；然后比例尺、边距、标签要自适应，小屏要降级简化。SVG 靠 viewBox 自动缩放，Canvas 得重新设置宽高并按 DPR 缩放后重绘。

---

<a id="FB-34-CO-B-007"></a>
### FB-34-CO-B-007：图表可访问性需要关注哪些方面？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形、07 可访问性
**标签**：可访问性、a11y、图表、交互
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明在数据可视化中，应如何保障视障用户、色盲用户和键盘用户的需求。

**参考答案**：

可视化可访问性要点：

1. **语义化数据**：提供可聚焦的数据表格或 ARIA 描述，使屏幕阅读器能朗读数据。
2. **键盘导航**：所有交互元素（图例开关、数据点、Tooltip 触发区）支持 `Tab` / `Enter` / 方向键。
3. **颜色安全**：避免仅用颜色传递信息；使用图案、标签、形状辅助；选择色盲友好配色（如避免红绿对比）。
4. **对比度**：文字、轴线、关键数据满足 WCAG 4.5:1 对比度。
5. **动态内容提示**：Tooltip、筛选结果通过 `aria-live` 区域通知屏幕阅读器。
6. **可缩放**：支持浏览器缩放 200% 不丢失信息。

示例：SVG 条形图 ARIA

```html
<svg role="img" aria-label="2024 年各季度销售额">
  <rect role="graphics-symbol" aria-label="Q1 销售额 120 万" tabindex="0" ... />
</svg>
```

最佳实践：

- Canvas 需额外提供屏幕阅读器可访问的隐藏数据表格或 `aria-label`。
- 提供“下载数据”入口，让用户可用自己的工具分析。

**评分维度**：
- 能覆盖语义化、键盘、颜色、对比度至少 3 个方面（50%）
- 能给出 SVG/Canvas 的具体做法（30%）
- 能提到 WCAG 与色盲友好配色（20%）

**常见错误**：
- 认为可视化天然是“看的”，忽略无障碍。
- 用颜色作为唯一信息通道。
- Canvas 未做任何 ARIA 或替代文本。

**延伸追问**：
- 如何为 Canvas 热力图提供屏幕阅读器支持？
- 动态图表数据更新时，如何通知读屏软件？

**相关题目**：
- [FB-34-CO-P-023 颜色与视觉编码](#FB-34-CO-P-023)
- [FB-34-SD-R-026 可视化组件库设计](#FB-34-SD-R-026)

**参考资源**：
- [WCAG 2.2 可视化指南](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content)
- [ECharts ARIA](https://echarts.apache.org/zh/tutorial.html#%E6%97%A0%E9%9A%9C%E7%A2%8D%E6%B5%8B%E8%AF%95)

**口头回答版**：
> 图表可访问性要关注三点：给屏幕阅读器提供数据语义或表格，让键盘能操作图例和数据点，不要只用颜色表达信息，要配合图案和标签，还要注意对比度和色盲友好。Canvas 因为没有 DOM，需要额外做 aria-label 或隐藏数据表。

---

<a id="FB-34-CD-B-008"></a>
### FB-34-CD-B-008：用 Canvas 手写一个简易柱状图，支持鼠标悬停显示当前柱数值。

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：Canvas、手写代码、图表、交互
**出现频率**：高频
**预计回答时长**：5-10 分钟

**题目描述**：
给定如下数据，请用 Canvas 2D API 绘制一个柱状图，并实现鼠标悬停时在控制台打印当前柱子对应的数据。

```js
const data = [
  { label: 'A', value: 30 },
  { label: 'B', value: 80 },
  { label: 'C', value: 45 },
  { label: 'D', value: 60 },
];
```

**参考答案**：

```html
<canvas id="chart" width="400" height="300"></canvas>
```

```js
const canvas = document.getElementById('chart');
const ctx = canvas.getContext('2d');
const data = [
  { label: 'A', value: 30 },
  { label: 'B', value: 80 },
  { label: 'C', value: 45 },
  { label: 'D', value: 60 },
];

const padding = 40;
const chartW = canvas.width - padding * 2;
const chartH = canvas.height - padding * 2;
const maxValue = Math.max(...data.map(d => d.value));
const barWidth = chartW / data.length * 0.6;
const gap = chartW / data.length * 0.4;

const bars = [];

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#333';
  data.forEach((d, i) => {
    const x = padding + i * (barWidth + gap) + gap / 2;
    const h = (d.value / maxValue) * chartH;
    const y = canvas.height - padding - h;
    ctx.fillRect(x, y, barWidth, h);
    bars[i] = { x, y, w: barWidth, h, data: d };
  });
}

draw();

canvas.addEventListener('mousemove', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const hit = bars.find(b => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
  if (hit) {
    console.log(hit.data.label, hit.data.value);
  }
});
```

要点：

- 计算每根柱子的坐标和尺寸，保存在 `bars` 数组中用于命中检测。
- 鼠标事件坐标需用 `getBoundingClientRect` 转换到 canvas 内部坐标。
- 生产环境应补 Tooltip 渲染、DPR 缩放、resize 重绘等。

**评分维度**：
- 能正确绘制柱状图并计算坐标（40%）
- 能实现鼠标命中检测（35%）
- 能处理坐标转换与 redraw 边界（25%）

**常见错误**：
- 事件坐标未做 `getBoundingClientRect` 校正。
- 每次 `mousemove` 都重绘（未做优化或无需重绘时仍重绘）。
- 不保存柱子位置，导致无法命中检测。

**延伸追问**：
- 如果柱子数量达到 1 万，这种命中检测会有什么问题？
- 如何实现一个跟随鼠标的 Tooltip 而不闪烁？

**相关题目**：
- [FB-34-CA-B-005 Canvas vs SVG 矩形](#FB-34-CA-B-005)
- [FB-34-PE-A-012 Canvas 性能优化](#FB-34-PE-A-012)

**参考资源**：
- [MDN - CanvasRenderingContext2D](https://developer.mozilla.org/zh-CN/docs/Web/API/CanvasRenderingContext2D)

**口头回答版**：
> 先用 Canvas 画好柱子的坐标和高度，同时把每根柱子的位置信息存到一个数组里。然后在 mousemove 里把鼠标坐标换算到 canvas 内，去数组里找落在哪个柱子区域，找到了就输出对应数据。要注意坐标转换，不然 CSS 尺寸和 canvas 分辨率不一致会偏移。

---
## 进阶题（8 道）{#advanced}

<a id="FB-34-CO-A-009"></a>
### FB-34-CO-A-009：Canvas 2D 渲染管线、像素操作与离屏缓存分别是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形
**标签**：Canvas、渲染管线、离屏渲染、像素操作
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 Canvas 2D 的渲染管线、像素操作能力（`getImageData` / `putImageData`）以及离屏缓存（Offscreen Canvas）的作用与使用场景。

**参考答案**：

Canvas 2D 渲染管线可简化为：

1. **构建绘制指令队列**：`fillRect`、`strokePath` 等调用不会立即绘制，而是进入 2D 上下文的内部状态机。
2. **光栅化**：浏览器将矢量指令转换为像素，写入 backing store（位图缓冲区）。
3. **合成**：Canvas 作为单一图层与页面其他 DOM 合成。

像素操作：

- `ctx.getImageData(x, y, w, h)`：读取像素 RGBA 数组。
- `ctx.putImageData(imageData, x, y)`：写回像素。
- 典型用途：滤镜、颜色拾取、碰撞检测、图像处理。

注意：`getImageData` 会触发 CPU 回读（readback），在频繁调用时性能差。

离屏缓存：

- 使用 `new OffscreenCanvas(w, h)` 或 `document.createElement('canvas')` 创建不挂载到 DOM 的 canvas。
- 将静态背景、复杂图形预先绘制到离屏 canvas，主 canvas 用 `drawImage` 快速拷贝。
- 适用：地图底图、网格、坐标轴、图例等更新频率低的元素。

示例：

```js
const off = document.createElement('canvas');
off.width = 800;
off.height = 600;
const offCtx = off.getContext('2d');
// 绘制复杂但静态的背景
offCtx.fillStyle = '#f5f5f5';
offCtx.fillRect(0, 0, 800, 600);

// 主循环
function draw() {
  ctx.clearRect(0, 0, 800, 600);
  ctx.drawImage(off, 0, 0); // 拷贝静态层
  drawDynamicData(ctx);      // 只重绘动态数据
}
```

最佳实践：

- 分层渲染：静态层、动态层、交互层分离，减少每帧重绘面积。
- 避免频繁 `getImageData`，可改用空间索引做命中检测。

**评分维度**：
- 能说明 Canvas 2D 渲染管线（30%）
- 能解释 getImageData/putImageData 及 readback 代价（35%）
- 能给出离屏缓存与分层渲染方案（35%）

**常见错误**：
- 认为 `getImageData` 是零成本操作。
- 离屏 canvas 绘制完成后仍每次都重绘静态内容。
- 忽略 `OffscreenCanvas` 可在 Web Worker 中使用以解耦主线程。

**延伸追问**：
- `OffscreenCanvas` 和 `document.createElement('canvas')` 在 Worker 中的区别是什么？
- 如何利用 `putImageData` 实现一个像素级热力图？

**相关题目**：
- [FB-34-PE-A-012 Canvas 性能调优](#FB-34-PE-A-012)
- [FB-34-SC-A-010 10 万散点图优化](#FB-34-SC-A-010)

**参考资源**：
- [MDN - OffscreenCanvas](https://developer.mozilla.org/zh-CN/docs/Web/API/OffscreenCanvas)
- [MDN - ImageData](https://developer.mozilla.org/zh-CN/docs/Web/API/ImageData)

**口头回答版**：
> Canvas 2D 的渲染管线是把绘图指令转成位图像素，再和页面合成。像素操作可以用 getImageData 读、putImageData 写，但会触发 CPU 回读，比较贵。离屏缓存就是另外创建一个不显示的 canvas，把静态背景提前画好，主 canvas 每帧 drawImage 贴过来，这样动态部分只需重绘一次。

---

<a id="FB-34-SC-A-010"></a>
### FB-34-SC-A-010：一个 10 万数据点的散点图在 SVG/Canvas 中卡顿，你会从哪些层面优化？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形
**标签**：性能优化、大数据、Canvas、WebGL
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
某 BI 系统需要展示 10 万个数据点的散点图，用户在 SVG 实现中遇到缩放、平移严重卡顿。请给出系统性的优化方案。

**参考答案**：

优化分层：

1. **数据层**：
   - **聚合/降采样**：按像素网格合并点（如 1px×1px 一个桶），避免 oversampling。
   - **LOD**：不同缩放级别加载不同粒度数据；放大后才展示完整数据。
   - **数据分片**：只加载视口内数据，结合服务端裁剪。

2. **渲染层**：
   - **换 Canvas/WebGL**：SVG 1 万个节点已是瓶颈，10 万必须 GPU 渲染。
   - **WebGL 点精灵**：每个点用一个 sprite，利用 GPU instancing 绘制百万点。
   - **分层渲染**：背景网格、坐标轴用离屏缓存；动态数据单独一层。

3. **交互层**：
   - **空间索引**：用 R-tree、KD-tree 或网格索引加速命中检测。
   - **节流/防抖**：缩放平移事件 16ms 一帧，避免每鼠标事件都重算。
   - **延迟 Tooltip**：鼠标停稳 100ms 后再查询最近点。

4. **视觉层**：
   - **半透明混合**：大量重叠点时使用半透明，展示密度。
   - **热力图替代**：过密区域用核密度估计转热力图。

示例：简单网格聚合

```js
function aggregate(points, cellSize, width, height) {
  const grid = new Map();
  for (const p of points) {
    const gx = Math.floor(p.x / cellSize);
    const gy = Math.floor(p.y / cellSize);
    const key = `${gx},${gy}`;
    grid.set(key, (grid.get(key) || 0) + 1);
  }
  // 每个网格只画一个代表点或颜色深浅
  return Array.from(grid.entries()).map(([k, count]) => {
    const [gx, gy] = k.split(',').map(Number);
    return { x: gx * cellSize, y: gy * cellSize, count };
  });
}
```

最佳实践：

- 先用 Chrome Performance 面板定位瓶颈（是 CPU 数据处理还是 GPU 绘制）。
- 优化前先定义可接受延迟：首次渲染 < 1s，交互帧率 > 30fps。

**评分维度**：
- 能从数据、渲染、交互、视觉四个层面给出方案（40%）
- 能提出聚合、LOD、空间索引等关键技术（35%）
- 能给出从 SVG 迁移到 Canvas/WebGL 的理由（25%）

**常见错误**：
- 只关注渲染，忽略数据聚合。
- 用 SVG group 装 10 万个 circle，期待通过 CSS 优化解决。
- 命中检测时遍历全部点，O(n) 查找。

**延伸追问**：
- 如果 10 万点需要支持框选，怎样快速得到选中集合？
- WebGL 点精灵做 hover 高亮的难点是什么？

**相关题目**：
- [FB-34-PE-A-012 Canvas 性能调优](#FB-34-PE-A-012)
- [FB-34-PE-P-019 地图瓦片化与 LOD](#FB-34-PE-P-019)

**参考资源**：
- [ECharts 大数据散点图](https://echarts.apache.org/examples/zh/editor.html?c=scatter-large)
- [deck.gl 大数据可视化](https://deck.gl/)

**口头回答版**：
> 10 万点 SVG 基本跑不动，首先从数据层做聚合和 LOD，按像素网格合并点；然后渲染层切到 Canvas 或 WebGL，用点精灵批量绘制；交互层用 R-tree 或网格索引做命中检测，缩放平移事件要节流。视觉上太密可以换成热力图或半透明点。

---

<a id="FB-34-FS-A-011"></a>
### FB-34-FS-A-011：ECharts 的 series、data、option 更新机制是怎样的？如何避免“全量更新”？

**题型**：框架原理题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形
**标签**：ECharts、框架原理、性能优化、数据驱动
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 ECharts 中 `option`、`series`、`data` 的更新机制，并解释为什么“每次 setOption 传全新对象”会导致性能问题，如何避免。

**参考答案**：

ECharts 更新机制：

1. **option diff**：调用 `setOption(option, { notMerge: false })` 时，ECharts 会对比新旧 option，尽可能复用 series、组件实例。
2. **series 映射**：默认按 `series.id` 或数组索引识别 series，命中则更新，未命中则创建/销毁。
3. **data 更新**：在 series 内部，数据变化会触发图表重算布局、分片、绘制。

全量更新的问题：

- 每次传入全新 option 对象，即使内容相同，diff 也可能误判为变化，导致 series、graphic、坐标轴重建。
- 大数据 series 重建会重新计算 `points`、`layout`，造成主线程卡顿。
- 动画状态丢失、交互选中状态重置。

避免策略：

- **保持 option 引用稳定**：只修改需要变化的字段，不要深拷贝整个 option。
- **使用 `series.id`**：给 series 固定 `id`，避免按索引匹配错位。
- **增量更新数据**：使用 `chart.appendData`（部分系列支持）或只修改 `series.data` 引用。
- **关闭不必要的动画/合并**：高频更新时设置 `animation: false`，必要时 `notMerge: true` 明确控制。

示例：

```js
// 不推荐：每次生成新 option
chart.setOption({
  series: [{ data: newData }]
});

// 推荐：指定 id，局部更新
chart.setOption({
  series: [{ id: 'sales', data: newData }]
});
```

最佳实践：

- 将 ECharts option 的“静态配置”与“动态数据”分离，避免无关字段参与 diff。
- 对实时流数据，使用 `appendData` 或手动维护数据窗口（滑动窗口）。

**评分维度**：
- 能说明 setOption 的 diff 与 series 匹配机制（35%）
- 能指出全量更新的性能与状态问题（30%）
- 能给出 id、增量更新、引用稳定等解决方案（35%）

**常见错误**：
- 每次 `setOption` 都设置 `notMerge: true`。
- 用 `JSON.parse(JSON.stringify(option))` 生成全新配置。
- 实时更新时同时开启动画和频繁 setOption。

**延伸追问**：
- ECharts 的 `setOption` 第二个参数有哪些选项？
- 在 React 中把 ECharts option 放在 state 里，如何避免不必要重渲染？

**相关题目**：
- [FB-34-CO-B-004 高层图表库对比](#FB-34-CO-B-004)
- [FB-34-SC-P-021 实时数据流可视化](#FB-34-SC-P-021)

**参考资源**：
- [ECharts setOption API](https://echarts.apache.org/zh/api.html#echartsInstance.setOption)
- [ECharts 动态数据](https://echarts.apache.org/zh/tutorial.html#%E5%BC%82%E6%AD%A5%E6%95%B0%E6%8D%AE%E5%8A%A0%E8%BD%BD%E5%92%8C%E6%9B%B4%E6%96%B0)

**口头回答版**：
> ECharts 的 setOption 会对比新旧 option 做 diff，默认按 series 索引或 id 匹配，命中就更新，没命中就重建。如果每次都传全新的 option，会导致 series 重建、动画和选中状态丢失。优化办法是给 series 加固定 id、保持 option 引用稳定、用 appendData 增量更新数据，高频更新时关掉动画。

---

<a id="FB-34-PE-A-012"></a>
### FB-34-PE-A-012：Canvas 大数据量渲染性能调优：离屏渲染、分层、脏矩形、requestAnimationFrame

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形
**标签**：性能优化、Canvas、大数据、离屏渲染
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Canvas 渲染大数据量图形时，离屏渲染、分层、脏矩形和 `requestAnimationFrame` 各自的作用，并给出一个组合优化思路。

**参考答案**：

四项技术：

| 技术 | 作用 | 典型场景 |
|------|------|----------|
| 离屏渲染 | 预渲染静态内容，主 canvas 只拷贝 | 背景、网格、坐标轴 |
| 分层 | 多个 canvas/上下文按更新频率分离 | 背景层、数据层、交互层 |
| 脏矩形 | 只重绘变化区域 | 局部高亮、选中框、Tooltip |
| requestAnimationFrame | 与显示器刷新同步，避免过度绘制 | 动画、连续交互 |

组合思路：

1. **背景层（低频）**：用离屏 canvas 绘制网格、坐标轴、图例，只在 resize/主题变化时重绘。
2. **数据层（中频）**：主 canvas 绘制数据点/线；缩放平移时通过 `setTransform` 或重采样避免全量重绘。
3. **交互层（高频）**：单独一个透明 canvas 或 SVG 叠加层，只绘制 hover、选区、brush 等局部元素，配合脏矩形重绘。
4. **调度**：所有动画和连续事件统一放进 `requestAnimationFrame` 队列，避免一事件一帧。

示例：双 canvas 分层

```html
<div style="position:relative; width:800px; height:600px;">
  <canvas id="bg" width="800" height="600" style="position:absolute;"></canvas>
  <canvas id="data" width="800" height="600" style="position:absolute;"></canvas>
</div>
```

```js
function renderLoop() {
  // 背景层只在需要时重绘
  // dataCtx 绘制动态数据
  requestAnimationFrame(renderLoop);
}
```

最佳实践：

- 用 `transform` 实现缩放平移时，先确认是否只需重绘视口内的数据。
- 脏矩形需要维护每个图元的最小包围盒，复杂形状可近似为矩形。

**评分维度**：
- 能解释四项技术各自含义（40%）
- 能给出分层架构设计（30%）
- 能结合 requestAnimationFrame 说明绘制调度（30%）

**常见错误**：
- 把所有元素都画在一个 canvas，每次交互全量 clearRect。
- 脏矩形实现不完善，留下残影或漏绘。
- 在 `mousemove` 中直接 draw，未使用 rAF 合并。

**延伸追问**：
- 脏矩形重叠时如何合并重绘区域？
- 离屏 canvas 占用显存/内存过大时怎么办？

**相关题目**：
- [FB-34-CO-A-009 渲染管线与离屏缓存](#FB-34-CO-A-009)
- [FB-34-SC-A-010 10 万散点图优化](#FB-34-SC-A-010)

**参考资源**：
- [MDN - requestAnimationFrame](https://developer.mozilla.org/zh-CN/docs/Web/API/window/requestAnimationFrame)
- [HTML5 Canvas 性能优化](https://developer.mozilla.org/zh-CN/docs/Web/API/Canvas_API/Tutorial/Optimizing_canvas)

**口头回答版**：
> Canvas 大数据优化通常用四层：离屏 canvas 预画静态背景，分层把背景和数据分开，脏矩形只重绘变化的小块，requestAnimationFrame 统一调度避免一事件一帧。这样每一帧只画最少的内容，保持流畅。

---

<a id="FB-34-CO-A-013"></a>
### FB-34-CO-A-013：可视化中的缩放、平移、刷选、Tooltip 有哪些实现要点？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形
**标签**：交互、Canvas、SVG、图表
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请分别说明数据可视化中缩放（Zoom）、平移（Pan）、刷选（Brush）、提示框（Tooltip）的实现要点与常见陷阱。

**参考答案**：

- **缩放/平移**：
  - 维护一个视图变换矩阵（或 scale/translate），把屏幕坐标映射到数据坐标。
  - 在 Canvas 中可用 `ctx.save/restore` + `ctx.scale/translate`，或用 shader 变换。
  - 对大数据需做 LOD / 数据裁剪，避免全量重绘。
  - 鼠标滚轮缩放要以光标位置为中心，需先转换坐标再调整 transform。

- **刷选（Brush）**：
  - 记录鼠标按下和抬起时的屏幕坐标，转换为数据域范围。
  - 提供矩形、套索、时间范围等多种刷选模式。
  - 刷选结果通过事件通知其他视图联动（cross-filtering）。

- **Tooltip**：
  - 命中检测：对 SVG 直接事件委托；对 Canvas 用空间索引或最近邻搜索。
  - 定位：避免超出视口，可自动调整上下左右。
  - 内容：支持格式化、异步加载、数据钻取。

坐标变换示例：

```js
function screenToData(x, y, transform, xScale, yScale) {
  const dataX = xScale.invert((x - transform.x) / transform.k);
  const dataY = yScale.invert((y - transform.y) / transform.k);
  return { x: dataX, y: dataY };
}
```

最佳实践：

- 把交互状态（transform、brush range、hover index）独立成状态机，便于联动和回退。
- 缩放/平移事件节流到 rAF；Tooltip 查询防抖 50-100ms。

**评分维度**：
- 能分别说明四种交互的实现要点（40%）
- 能正确处理屏幕坐标与数据坐标转换（30%）
- 能提到大数据下的 LOD、空间索引等优化（30%）

**常见错误**：
- 缩放中心点计算错误，导致“跳变”。
- 刷选时未处理坐标系方向（如 SVG y 轴向下）。
- Tooltip 每次鼠标移动都重查全量数据。

**延伸追问**：
- 如何实现双指触摸缩放？
- 多个图表联动刷选时，如何防止循环更新？

**相关题目**：
- [FB-34-CD-B-008 Canvas 柱状图 Tooltip](#FB-34-CD-B-008)
- [FB-34-SC-P-021 实时数据流交互](#FB-34-SC-P-021)

**参考资源**：
- [D3 Zoom 行为](https://github.com/d3/d3-zoom)
- [D3 Brush 行为](https://github.com/d3/d3-brush)

**口头回答版**：
> 缩放平移要维护一个变换矩阵，把屏幕坐标映射回数据坐标，大数据时要结合 LOD。刷选就是记录鼠标框选范围转成数据区间，用来联动过滤。Tooltip 要做命中检测，SVG 直接事件委托，Canvas 要用空间索引或最近邻。注意缩放中心不要跳变，Tooltip 查询要防抖。

---

<a id="FB-34-CD-A-014"></a>
### FB-34-CD-A-014：用 D3.js 的 scale 和 selection 将一组数据绑定到一组矩形上，并实现 enter/update/exit 更新。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形
**标签**：D3.js、手写代码、数据绑定、数据驱动
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
给定数据数组，请用 D3.js v7 的 `scaleLinear`、`selectAll`、`data`、`join` 绘制一组随数据变化的矩形。

```js
const data = [
  { id: 'a', value: 30 },
  { id: 'b', value: 80 },
  { id: 'c', value: 45 },
];
```

**参考答案**：

```html
<svg id="chart" width="400" height="200"></svg>
```

```js
import * as d3 from 'd3';

const svg = d3.select('#chart');
const width = 400;
const height = 200;
const margin = { top: 10, right: 10, bottom: 20, left: 30 };

const xScale = d3.scaleBand()
  .domain(data.map(d => d.id))
  .range([margin.left, width - margin.right])
  .padding(0.2);

const yScale = d3.scaleLinear()
  .domain([0, 100])
  .range([height - margin.bottom, margin.top]);

function update(newData) {
  svg.selectAll('rect')
    .data(newData, d => d.id)
    .join(
      enter => enter.append('rect')
        .attr('x', d => xScale(d.id))
        .attr('y', height - margin.bottom)
        .attr('width', xScale.bandwidth())
        .attr('height', 0)
        .attr('fill', 'steelblue')
        .call(enter => enter.transition().duration(500)
          .attr('y', d => yScale(d.value))
          .attr('height', d => yScale(0) - yScale(d.value))),
      update => update.call(update => update.transition().duration(500)
        .attr('x', d => xScale(d.id))
        .attr('y', d => yScale(d.value))
        .attr('width', xScale.bandwidth())
        .attr('height', d => yScale(0) - yScale(d.value))),
      exit => exit.call(exit => exit.transition().duration(500)
        .attr('y', height - margin.bottom)
        .attr('height', 0)
        .remove())
    );
}

update(data);
```

要点：

- `data(newData, d => d.id)` 用 `id` 做 key，确保数据项与 DOM 元素稳定对应。
- `join` 同时处理 enter/update/exit，避免手动调用 `enter/exit`。
- 比例尺将数据域映射为屏幕像素，`range` 方向需注意 SVG y 轴向下。

**评分维度**：
- 能正确使用 scaleBand/scaleLinear（30%）
- 能用 join 处理 enter/update/exit（40%）
- 能用 key function 稳定数据绑定（30%）

**常见错误**：
- 不写 key function，导致数据顺序变化时 DOM 被错误复用。
- 未处理 exit，旧矩形残留。
- y 轴方向搞反，柱子从顶部向下长。

**延伸追问**：
- D3 v6/v7 的 `selection.join` 与 v5 的 enter/merge 写法有何不同？
- 在 React 中如何封装这段逻辑以避免 DOM 冲突？

**相关题目**：
- [FB-34-CO-B-003 D3 核心思想](#FB-34-CO-B-003)
- [FB-34-FS-P-018 D3 join 模式演进](#FB-34-FS-P-018)

**参考资源**：
- [D3 Scales](https://d3js.org/d3-scale)
- [D3 Selection Join](https://d3js.org/d3-selection/joining)

**口头回答版**：
> 用 D3 先定义 band 和 linear 比例尺，把 id 映射到 x，value 映射到 y。然后用 selectAll('rect').data(data, d => d.id).join() 做数据绑定，enter 时 append 矩形并动画进入，update 时更新位置和高度，exit 时动画移除。记得用 id 做 key，否则数据顺序一变 DOM 会错位。

---

<a id="FB-34-CO-A-015"></a>
### FB-34-CO-A-015：WebGL 与 Canvas 2D 的本质区别是什么？请简述顶点着色器、片元着色器和缓冲区的角色。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形、50 WebGPU / 图形学
**标签**：WebGL、GPU、渲染管线、着色器
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 WebGL 与 Canvas 2D 在渲染模型上的本质区别，并说明顶点着色器、片元着色器和缓冲区在 WebGL 管线中的作用。

**参考答案**：

本质区别：

- **Canvas 2D**：CPU 端命令式 2D API，浏览器在 CPU 上做路径、填充、光栅化，结果写入位图。
- **WebGL**：基于 OpenGL ES 的浏览器 3D/2D GPU API，开发者显式定义顶点、着色器、缓冲区，由 GPU 并行光栅化。

WebGL 管线角色：

- **顶点着色器（Vertex Shader）**：
  - 输入：顶点位置、颜色、纹理坐标等属性。
  - 输出：裁剪空间坐标 `gl_Position`，以及传给片元着色器的 varyings。
  - 典型工作：模型-视图-投影变换、顶点颜色插值。

- **片元着色器（Fragment Shader）**：
  - 输入：由顶点着色器插值后的 varyings。
  - 输出：像素颜色 `gl_FragColor`（或颜色附件）。
  - 典型工作：纹理采样、光照计算、颜色映射。

- **缓冲区（Buffer）**：
  - GPU 显存中的数据块，用于存储顶点属性（位置、颜色、UV）。
  - 通过 `gl.bufferData` 上传，绘制时按 `gl.drawArrays` / `gl.drawElements` 读取。

示例：最简单的顶点着色器

```glsl
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  gl_PointSize = 10.0;
}
```

最佳实践：

- WebGL 适合大量重复图元（点、线、三角形），用 instancing 可减少 draw call。
- 学习曲线陡峭，复杂业务可先用 Three.js、deck.gl、luma.gl 等库封装。

**评分维度**：
- 能说明 WebGL 与 Canvas 2D 的 CPU/GPU 渲染差异（35%）
- 能解释顶点着色器、片元着色器、缓冲区的作用（40%）
- 能提到 instancing 或高层封装库（25%）

**常见错误**：
- 认为 WebGL 只能做 3D（2D 点精灵、线图同样高效）。
- 把顶点着色器和片元着色器职责混淆。
- 忽略 buffer 创建/上传/释放对显存的影响。

**延伸追问**：
- WebGL 的绘制调用 draw call 过多会有什么性能问题？
- 如何在 WebGL 中实现 2D 点的高亮 hover？

**相关题目**：
- [FB-34-CO-P-020 GPU 加速与着色器](#FB-34-CO-P-020)
- [FB-34-CP-P-017 底层渲染技术权衡](#FB-34-CP-P-017)

**参考资源**：
- [MDN - WebGL 基础](https://developer.mozilla.org/zh-CN/docs/Web/API/WebGL_API/Tutorial/Getting_started_with_WebGL)
- [WebGL Fundamentals](https://webglfundamentals.org/)

**口头回答版**：
> Canvas 2D 是 CPU 画图的 2D API，WebGL 是调用 GPU 的底层 API。顶点着色器把模型坐标转成裁剪空间坐标，片元着色器决定每个像素的颜色，缓冲区是存在显存里的顶点数据。WebGL 适合大量重复图元，做 2D 散点、3D 场景都很高效。

---

<a id="FB-34-EN-A-016"></a>
### FB-34-EN-A-016：可视化工程架构中，如何分离组件、数据、样式与渲染器？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：34 可视化与图形
**标签**：工程化、组件化、架构设计、分层
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
在构建一个中大型可视化应用时，应该如何拆分“组件层、数据层、样式层、渲染器层”？请给出目录结构与关键接口设计思路。

**参考答案**：

分层职责：

| 层级 | 职责 | 示例模块 |
|------|------|----------|
| 组件层 | 容器、生命周期、事件转发、主题注入 | `ChartContainer`、`Legend`、`Tooltip` |
| 数据层 | 数据解析、转换、聚合、比例尺 | `DataModel`、`Scales`、`Aggregator` |
| 样式层 | 主题、token、尺寸、颜色映射 | `ThemeProvider`、`StyleSheet`、`ColorPalette` |
| 渲染器层 | 抽象绘制接口，屏蔽 SVG/Canvas/WebGL | `SvgRenderer`、`CanvasRenderer`、`WebGLRenderer` |

关键接口设计：

```ts
interface Renderer {
  render(scene: SceneGraph, viewport: Viewport): void;
  destroy(): void;
  pick(x: number, y: number): Element[];
}

interface SceneGraph {
  nodes: Node[];
  scales: { x: Scale; y: Scale };
  styles: StyleSheet;
}
```

目录示例：

```text
src/
  components/        # React/Vue 组件
  data/              # 数据模型、转换、聚合
  renderer/          # SVG/Canvas/WebGL 渲染器
  theme/             # 主题与样式 token
  interaction/       # 缩放、平移、刷选、Tooltip
  utils/             # 坐标转换、空间索引
```

最佳实践：

- 渲染器层通过统一接口支持切换后端，便于根据数据规模降级或升级。
- 样式层使用 design token，保证主题、暗色模式、可访问性颜色一致。
- 数据层与渲染层解耦，便于单元测试和 server-side 预处理。

**评分维度**：
- 能清晰划分四个层级的职责（40%）
- 能给出渲染器抽象接口（30%）
- 能说明解耦带来的测试与可维护性收益（30%）

**常见错误**：
- 把所有逻辑塞进一个巨型 Chart 组件。
- 渲染器与 DOM 框架深度耦合，无法迁移到 Canvas/WebGL。
- 样式硬编码，无法换肤。

**延伸追问**：
- 如果未来要支持 WebGPU，渲染器接口需要怎样演进？
- 如何设计主题 token 才能让 SVG 和 Canvas 共享同一份颜色配置？

**相关题目**：
- [FB-34-SD-R-026 可视化组件库设计](#FB-34-SD-R-026)
- [FB-34-SD-R-024 BI 可视化平台架构](#FB-34-SD-R-024)

**参考资源**：
- [AntV 架构设计](https://antv.antgroup.com/)
- [Observable Plot 架构](https://observablehq.com/plot/)

**口头回答版**：
> 可视化工程应该分四层：组件层负责容器和生命周期，数据层负责解析、聚合和比例尺，样式层负责主题和颜色 token，渲染器层负责真正画图。渲染器要抽象统一接口，让 SVG、Canvas、WebGL 可以互换。这样数据层好测试，渲染层好升级，样式好换肤。

---
## 深入题（7 道）{#proficient}

<a id="FB-34-CP-P-017"></a>
### FB-34-CP-P-017：为一款 BI 数据产品选择底层渲染技术，如何权衡 Canvas/SVG/WebGL/WebGPU？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：34 可视化与图形
**标签**：技术选型、BI、Canvas、WebGL、WebGPU
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
你正在设计一款 BI 数据产品的可视化引擎，需要支持常见统计图表、地理热力图、关系网络和实时大屏。请说明如何在 Canvas、SVG、WebGL、WebGPU 之间做权衡，并给出迁移路径。

**参考答案**：

权衡维度：

| 维度 | SVG | Canvas 2D | WebGL | WebGPU |
|------|-----|-----------|-------|--------|
| 标准图表 | 极佳 | 好 | 中（过度） | 差（过度） |
| 大数据 | 差 | 中 | 极佳 | 极佳 |
| 3D/地理 | 差 | 中 | 极佳 | 极佳 |
| 可访问性 | 极佳 | 差 | 差 | 差 |
| 浏览器兼容 | 极佳 | 极佳 | 好 | 新 |
| 团队成本 | 低 | 中 | 高 | 高 |

BI 产品分层策略：

1. **默认 SVG**：柱状图、折线图、饼图等标准图表，优先保证可访问性、导出、主题、交互。
2. **Canvas 兜底**：当同屏元素 > 1 万、或需要复杂自定义绘制时切换 Canvas。
3. **WebGL 专项**：地理热力图、关系网络、百万级散点、3D 大屏。
4. **WebGPU 前瞻**：在实验性功能（实时体渲染、GPU 聚合、AI 可视化）中预研。

迁移路径：

- 通过统一的 **Renderer 抽象层**屏蔽后端差异，数据模型和比例尺不变。
- 先实现 SVG 和 Canvas 双后端，覆盖 90% 业务；再引入 WebGL 处理极端场景。
- WebGPU 待生态成熟后替换部分 WebGL 计算管线。

最佳实践：

- 不要让用户选择渲染技术，而是根据数据量、图表类型自动降级/升级。
- 提供“导出为 SVG/图片/PDF”的统一 API，不同后端各自实现。

**评分维度**：
- 能从 BI 场景出发给出分层策略（35%）
- 能说明四者在可访问性、兼容性、团队成本上的权衡（35%）
- 能给出迁移路径和 Renderer 抽象思路（30%）

**常见错误**：
- 一开始就全量上 WebGL，导致开发效率低、bug 多。
- 忽略 BI 对导出、打印、可访问性的强需求。
- 没有抽象层，迁移时需要重写业务代码。

**延伸追问**：
- 同一图表在 SVG 和 Canvas 下如何保证像素级一致？
- 自动切换渲染后端时，如何保持用户交互状态？

**相关题目**：
- [FB-34-CO-B-001 Canvas vs SVG vs WebGL vs WebGPU](#FB-34-CO-B-001)
- [FB-34-SD-R-024 BI 可视化平台架构](#FB-34-SD-R-024)

**参考资源**：
- [Observable Plot - Renderers](https://observablehq.com/plot/)
- [deck.gl 大数据渲染](https://deck.gl/)

**口头回答版**：
> BI 产品建议分层：普通统计图用 SVG，保证可访问和导出；数据量大或自定义绘制用 Canvas；地理热力图、关系图、百万点用 WebGL；WebGPU 先预研。关键是做一个渲染器抽象层，数据模型不变，后端可切换，用户无感知。

---

<a id="FB-34-FS-P-018"></a>
### FB-34-FS-P-018：D3.js 的 join 模式、数据绑定与 enter/update/exit 在 v5/v6/v7 中有何演进？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：34 可视化与图形
**标签**：D3.js、框架原理、数据绑定、数据驱动
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请深入说明 D3.js 中数据绑定、enter/update/exit 模式的设计思想，以及 v5、v6、v7 在 API 上的演进。

**参考答案**：

数据绑定核心：

- `selection.data(data, key)` 将数据数组与已有 DOM 元素集合做“连接（join）”。
- 连接结果分为三类：
  - **enter**：有数据无 DOM，需要创建。
  - **update**：数据与 DOM 一一对应，需要更新。
  - **exit**：有 DOM 无数据，需要移除。

v5 写法：

```js
const u = svg.selectAll('circle').data(data, d => d.id);
u.enter().append('circle')
  .merge(u)
  .attr('cx', d => x(d.x))
  .attr('cy', d => y(d.y));
u.exit().remove();
```

v6/v7 演进：

- **v6**：引入 `selection.join(enter, update, exit)`，一次性处理三种状态，语义更清晰。
- **v7**：在 v6 基础上继续模块化，支持更细粒度的 d3-* 包引入，性能微调。
- 默认事件监听从 `d3.event` 改为原生事件对象 `event`（v6）。

v7 join 示例：

```js
svg.selectAll('circle')
  .data(data, d => d.id)
  .join(
    enter => enter.append('circle').attr('r', 0)
      .call(enter => enter.transition().attr('r', 5)),
    update => update.call(update => update.transition().attr('cx', d => x(d.x))),
    exit => exit.call(exit => exit.transition().attr('r', 0).remove())
  );
```

最佳实践：

- 必须提供稳定的 key function，否则数据顺序变化会导致 DOM 重建。
- 动画尽量在 enter/update/exit 各自阶段内处理，避免状态错乱。
- 在 React/Vue 中，可用 `useRef` 保存容器，让 D3 仅负责计算，DOM 由框架渲染。

**评分维度**：
- 能解释 enter/update/exit 的设计思想（35%）
- 能写出 v5 与 v6/v7 的 join 差异（35%）
- 能指出 key function 和事件对象变化的重要性（30%）

**常见错误**：
- 不写 key function，导致 enter/update/exit 行为不可预测。
- 在 React 中直接用 D3 append，造成虚拟 DOM 与真实 DOM 冲突。
- 混淆 v5 的 `d3.event` 与 v6+ 的原生事件。

**延伸追问**：
- `selection.join()` 返回的是哪个选择集？
- 如何用 D3 数据绑定实现一个排序动画？

**相关题目**：
- [FB-34-CO-B-003 D3 核心思想](#FB-34-CO-B-003)
- [FB-34-CD-A-014 D3 比例尺与选择器](#FB-34-CD-A-014)

**参考资源**：
- [D3 v6 Release Notes](https://github.com/d3/d3/releases/tag/v6.0.0)
- [D3 Selection Join](https://d3js.org/d3-selection/joining)

**口头回答版**：
> D3 的数据绑定是把数据数组和 DOM 元素做连接，分成 enter（有数据没 DOM）、update（对应上）、exit（有 DOM 没数据）三种状态。v5 要分别写 enter().append、merge、exit.remove；v6/v7 提供了 join 一次性处理，语义更清晰。一定要给数据配稳定的 key，否则顺序一变 DOM 会重建。

---

<a id="FB-34-PE-P-019"></a>
### FB-34-PE-P-019：地理/地图可视化中，如何处理大规模 GeoJSON、投影变换与瓦片化？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：34 可视化与图形
**标签**：地理、地图、性能优化、瓦片化、LOD
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
在地图可视化中，面临 GeoJSON 文件过大、投影计算慢、绘制卡顿等问题。请给出数据预处理、投影变换和瓦片化的优化方案。

**参考答案**：

1. **数据预处理**：
   - **简化（Simplification）**：使用 TopoJSON、mapshaper 降低几何精度。
   - **拓扑合并**：相邻多边形共享边，减少冗余顶点。
   - **分层分块**：按行政级别（国家/省/市/区县）分文件，按需加载。

2. **投影变换**：
   - 在服务端或 Web Worker 中预投影，前端直接使用屏幕坐标。
   - 使用 D3 `geoPath` + `geoProjection`，缓存投影后的 path 数据。
   - 对于大规模点数据，使用 GPU 投影（deck.gl GeoJsonLayer）。

3. **瓦片化（Tiling）**：
   - 将地图切分为固定大小的瓦片（如 256×256），按视口和缩放级别加载。
   - 矢量瓦片（MVT/Mapbox Vector Tile）在客户端根据缩放级别动态简化。
   - 栅格瓦片适合底图，矢量瓦片适合数据叠加与交互。

4. **LOD 与裁剪**：
   - 只绘制视口内的要素（viewport culling）。
   - 不同缩放级别使用不同精度数据：小比例尺看轮廓，大比例尺看细节。

示例：mapshaper 简化命令

```bash
mapshaper china.geojson -simplify 5% -o china-light.geojson
```

最佳实践：

- 不要把全国精细 GeoJSON 一次性加载，按需按级别加载。
- 地理数据和业务数据分离，业务数据可通过 ID 关联，避免重复携带几何信息。

**评分维度**：
- 能给出 GeoJSON 简化、分层、预投影方案（35%）
- 能解释瓦片化原理与矢量瓦片优势（35%）
- 能结合视口裁剪与 LOD 说明渲染优化（30%）

**常见错误**：
- 前端直接加载完整精细 GeoJSON 并实时投影。
- 把栅格底图和业务数据混在同一层处理。
- 忽略地图坐标系与业务数据坐标系的统一（WGS84、GCJ-02、BD-09）。

**延伸追问**：
- 如何处理地图坐标系偏移问题？
- 矢量瓦片的前端解析和样式化有哪些常用工具？

**相关题目**：
- [FB-34-SC-A-010 10 万散点图优化](#FB-34-SC-A-010)
- [FB-34-SD-R-025 3D 数字孪生大屏](#FB-34-SD-R-025)

**参考资源**：
- [D3 Geo Projections](https://d3js.org/d3-geo)
- [Mapbox Vector Tile Specification](https://github.com/mapbox/vector-tile-spec)
- [mapshaper](https://mapshaper.org/)

**口头回答版**：
> 大规模 GeoJSON 要先简化、分层、按需加载，投影最好在服务端或 Worker 里预算好。地图瓦片化是把地图切成 256 像素的小块，按视口和缩放级别加载；矢量瓦片能在客户端动态简化，交互性更好。绘制时只画视口内的要素，小比例尺用粗轮廓，大比例尺再加载细节。

---

<a id="FB-34-CO-P-020"></a>
### FB-34-CO-P-020：GPU 加速原理是什么？WebGL 中顶点着色器与片元着色器如何协同工作？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：34 可视化与图形、50 WebGPU / 图形学
**标签**：GPU、WebGL、着色器、渲染管线
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释为什么 GPU 适合大规模图形并行渲染，并说明 WebGL 顶点着色器与片元着色器的输入输出、执行顺序与协同方式。

**参考答案**：

GPU 加速原理：

- **大规模并行**：GPU 拥有成百上千个核心，可同时处理大量顶点和像素。
- **SIMD/SIMT**：同一指令作用于多个数据，适合顶点变换、像素填充等重复计算。
- **专用管线**：顶点处理、光栅化、片元处理在硬件中高度流水线化。

WebGL 管线与着色器协同：

1. **顶点着色器**执行阶段：
   - 每个顶点并行执行一次。
   - 输入：attribute（顶点属性）、uniform（全局常量）。
   - 输出：`gl_Position`（裁剪空间位置），以及 varying 变量。

2. **图元装配与光栅化**：
   - GPU 根据顶点组装成点/线/三角形。
   - 光栅化生成片元（候选像素），并插值 varying。

3. **片元着色器**执行阶段：
   - 每个片元并行执行一次。
   - 输入：插值后的 varying、uniform、纹理采样器。
   - 输出：像素颜色（`gl_FragColor`），经深度/模板测试后写入帧缓冲。

示例：颜色渐变三角形

```glsl
// vertex
attribute vec2 a_position;
varying vec2 v_uv;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
  v_uv = a_position * 0.5 + 0.5;
}
```

```glsl
// fragment
precision mediump float;
varying vec2 v_uv;
void main() {
  gl_FragColor = vec4(v_uv, 0.5, 1.0);
}
```

最佳实践：

- 减少 draw call、合并顶点缓冲、使用 instancing 提升 GPU 利用率。
- 避免在片元着色器做复杂分支和循环，保持 ALU 高效。

**评分维度**：
- 能解释 GPU 并行与 SIMD 优势（30%）
- 能描述顶点着色器、片元着色器的输入输出（40%）
- 能说明光栅化插值与写入帧缓冲过程（30%）

**常见错误**：
- 认为顶点着色器直接输出像素颜色。
- 忽略 varying 的插值过程。
- 把 uniform 和 attribute 混淆。

**延伸追问**：
- 什么是 fragment shader 中的 overdraw，如何减少？
- WebGL 中的深度测试和透明渲染有什么矛盾？

**相关题目**：
- [FB-34-CO-A-015 WebGL 基础](#FB-34-CO-A-015)
- [FB-34-SD-R-028 游戏图形架构启发](#FB-34-SD-R-028)

**参考资源**：
- [WebGL 渲染管线](https://webglfundamentals.org/webgl/lessons/webgl-how-it-works.html)
- [GPU 加速原理 - Google's Fundamentals](https://www.html5rocks.com/zh/tutorials/speed/layers/)

**口头回答版**：
> GPU 强在并行，成百上千个核心可以同时处理顶点和像素。WebGL 管线里，顶点着色器先跑，把顶点坐标转成裁剪空间并输出 varying；然后 GPU 组装图元、光栅化，插值 varying；最后片元着色器每个像素跑一遍，决定颜色。顶点着色器管位置，片元着色器管颜色，协同完成渲染。

---

<a id="FB-34-SC-P-021"></a>
### FB-34-SC-P-021：实时数据流驱动的可视化大屏每秒新增数千点，如何保证不丢帧？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：34 可视化与图形
**标签**：实时、性能优化、Canvas、WebGL、大数据
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
某工业大屏通过 WebSocket 每秒收到 5000 个数据点，需要在折线图/散点图上实时更新。请设计一套不丢帧的渲染与数据管理方案。

**参考答案**：

数据层：

- **滑动窗口**：只保留最近 N 秒/ N 个点（如最近 60 秒），旧数据归档或丢弃。
- **批处理**：WebSocket 消息按 50-100ms 批量合并，避免每来一条消息都触发渲染。
- **增量存储**：维护环形缓冲区，新数据 push、旧数据 shift，O(1) 更新。

渲染层：

- **Canvas/WebGL**：避免 SVG DOM 暴增；WebGL 点精灵可承载百万级点。
- **增量绘制**：折线图在离屏 canvas 上先画好历史线段，主 canvas 只追加新段。
- **双缓冲**：准备下一帧时写在离屏 buffer，渲染时整体 swap。
- **rAF 调度**：数据更新只更新状态，绘制统一在 `requestAnimationFrame` 中进行。

交互与状态：

- **暂停/回放**：提供数据缓存与播放条，允许用户暂停实时流查看历史。
- **降采样**：实时模式下对高密度区域做 LTTB 或聚合，保证视觉稳定。

示例：环形缓冲区

```js
class RingBuffer {
  constructor(capacity) {
    this.capacity = capacity;
    this.data = new Array(capacity);
    this.head = 0;
    this.size = 0;
  }
  push(item) {
    this.data[this.head] = item;
    this.head = (this.head + 1) % this.capacity;
    if (this.size < this.capacity) this.size++;
  }
  toArray() {
    const out = [];
    for (let i = 0; i < this.size; i++) {
      out.push(this.data[(this.head - this.size + i + this.capacity) % this.capacity]);
    }
    return out;
  }
}
```

最佳实践：

- 设置预算：主线程 JS 执行 + 渲染 < 16ms；超标时降级为聚合/抽稀。
- 用 Chrome Performance 分析长任务，必要时把数据解析放到 Web Worker。

**评分维度**：
- 能给出滑动窗口、批处理、环形缓冲区方案（35%）
- 能结合 Canvas/WebGL 与 rAF 设计渲染层（35%）
- 能提到降级、暂停、性能预算（30%）

**常见错误**：
- 每次收到消息都 setState 并全量 setOption。
- 不限制数据总量，导致内存和渲染双双爆炸。
- 在 React 中把实时数据直接放到 state，引发大量重渲染。

**延伸追问**：
- 如果数据是乱序到达的，如何排序并绘制？
- 实时流中如何做异常点闪烁告警而不影响主性能？

**相关题目**：
- [FB-34-FS-A-011 ECharts 更新机制](#FB-34-FS-A-011)
- [FB-34-PE-A-012 Canvas 性能调优](#FB-34-PE-A-012)

**参考资源**：
- [ECharts 实时数据](https://echarts.apache.org/zh/tutorial.html#%E5%AE%9E%E6%97%B6%E6%95%B0%E6%8D%AE)
- [LTTB 降采样算法](https://skemman.is/bitstream/1946/15343/3/SS_MSc_Thesis.pdf)

**口头回答版**：
> 实时大屏关键是控总量和降频率：用滑动窗口只保留最近的数据，WebSocket 消息批量合并，状态更新放进 requestAnimationFrame。渲染用 Canvas 或 WebGL，折线图可以增量追加，历史线画到离屏 canvas。再设一个 16ms 性能预算，超了就降级聚合。

---

<a id="FB-34-PE-P-022"></a>
### FB-34-PE-P-022：可视化动画与性能：requestAnimationFrame、补间、时间轴与 Web Animations API 如何选型？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：34 可视化与图形
**标签**：动画、性能优化、Canvas、WebGL
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
在数据可视化动画中，常用 `requestAnimationFrame`、补间库（Tween.js / d3-transition）、时间轴和 Web Animations API。请说明它们的特点、适用场景与性能差异。

**参考答案**：

| 方案 | 特点 | 适用场景 | 性能 |
|------|------|----------|------|
| requestAnimationFrame | 浏览器刷新同步，手动插值 | 自定义动画、游戏循环、Canvas/WebGL | 高，可控 |
| d3-transition | 与 D3 数据绑定深度集成 | D3 enter/update/exit 动画 | 中，依赖 DOM |
| Tween.js / GSAP | 丰富缓动、时间轴、交错 | 复杂 UI 动画、叙事式可视化 | 高（GSAP 优化好） |
| Web Animations API | 浏览器原生，接近 CSS 动画 | DOM/SVG 元素的属性/变换动画 | 高，可 off-main-thread |

选型建议：

- **Canvas/WebGL 自定义动画**：直接用 rAF + 手工插值，最灵活。
- **D3 数据更新动画**：用 `d3-transition` 或 `join` 里的 transition。
- **复杂编排**：GSAP Timeline 或 WAAPI 的 `Animation` 序列。
- **简单 SVG 属性动画**：WAAPI 可享受合成器优化。

性能注意：

- 避免在 rAF 中做大量 DOM 操作或重计算；只做绘制。
- SVG/CSS 动画尽量只动 `transform` 和 `opacity`，触发合成层。
- 同时运行过多补间时，使用对象池或统一时间轴管理。

最佳实践：

- 为动画设置时长上限和打断机制，防止数据快速变化时动画堆积。
- 大数据图表中，优先减少动画数量，使用 opacity/scale 过渡代替 path 重绘。

**评分维度**：
- 能对比四种动画方案的特点（40%）
- 能给出具体选型建议（30%）
- 能指出性能陷阱（30%）

**常见错误**：
- 在 rAF 里做 setState 导致 React 重渲染链。
- 对大量 SVG 节点同时做 CSS transition，导致布局抖动。
- 动画未做打断，数据频繁更新时动画排队。

**延伸追问**：
- 如何实现一个可暂停、可拖拽进度的时间轴？
- WAAPI 和 CSS animation 在合成线程上有什么区别？

**相关题目**：
- [FB-34-CO-A-013 交互实现要点](#FB-34-CO-A-013)
- [FB-34-SC-P-021 实时数据流](#FB-34-SC-P-021)

**参考资源**：
- [MDN - Web Animations API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Animations_API)
- [GSAP](https://greensock.com/gsap/)

**口头回答版**：
> 自定义 Canvas/WebGL 动画用 requestAnimationFrame 最灵活；D3 数据更新用 d3-transition；复杂编排用 GSAP 或 WAAPI；简单 SVG 动画用 Web Animations API 可以享受硬件加速。要注意只在 rAF 里做绘制，不要在里面 setState，大数据动画优先做 opacity、scale 过渡。

---

<a id="FB-34-CO-P-023"></a>
### FB-34-CO-P-023：颜色映射、视觉编码与感知均匀性在数据可视化中有何影响？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：34 可视化与图形
**标签**：颜色、视觉编码、可访问性、数据可视化
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明数据可视化中颜色映射的基本原则、视觉编码的选择顺序，以及“感知均匀性（perceptually uniform）”为何重要。

**参考答案**：

颜色映射原则：

1. **语义匹配**：顺序数据用连续色阶，分类数据用离散色板，发散数据用双色阶。
2. **感知均匀**：相同数值差在视觉上应产生相似的色相差。例如 CIELAB、OKLab、viridis 比彩虹色（rainbow）更均匀。
3. **色盲友好**：避免红-绿、蓝-黄等常见色盲难以区分的组合；提供图案/标签辅助。
4. **文化与品牌**：正红负绿在中文语境表示涨跌，但可能对色盲不友好。

视觉编码选择顺序（Cleveland & McGill）：

位置 > 长度 > 角度/斜率 > 面积 > 体积 > 颜色亮度/饱和度 > 颜色色相

感知均匀性重要性：

- 人眼对亮度的感知是非线性的；感知均匀色空间能让数值差异在视觉上保持一致。
- 使用 `viridis`、`plasma`、`cividis` 等 Matplotlib 色板，或 D3 的 `interpolateViridis`。

最佳实践：

- 不要对连续数据使用彩虹色阶，会产生虚假边界。
- 对关键阈值使用明确的分段色阶，并提供图例说明。

**评分维度**：
- 能说明连续/分类/发散数据的颜色选择（35%）
- 能解释感知均匀性（35%）
- 能提到色盲友好与视觉编码层级（30%）

**常见错误**：
- 用彩虹色表示连续变量。
- 仅用颜色 hue 表示顺序数据。
- 忽略背景色对对比度的影响。

**延伸追问**：
- 如何在可视化中同时服务色盲用户和普通用户？
- OKLab 与 HSL 在插值时有什么不同？

**相关题目**：
- [FB-34-CO-B-007 图表可访问性](#FB-34-CO-B-007)
- [FB-34-SD-R-026 可视化组件库设计](#FB-34-SD-R-026)

**参考资源**：
- [Color Brewer](https://colorbrewer2.org/)
- [viridis 色板](https://bids.github.io/colormap/)
- [OKLab color space](https://bottosson.github.io/posts/oklab/)

**口头回答版**：
> 颜色映射要匹配数据类型：顺序数据用连续色阶，分类用离散色板，发散用双色阶。感知均匀性是指数值差一样时，颜色看起来变化也差不多，这样不会误导人。viridis、OKLab 都比彩虹色好。还要注意色盲友好，别只依赖红绿对比。

---
## 架构题（42 道）{#architect}

<a id="FB-34-SD-R-024"></a>
### FB-34-SD-R-024：设计一个 BI 可视化平台的前端架构

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：34 可视化与图形
**标签**：BI、架构设计、系统架构、数据驱动
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个 BI 可视化平台的前端架构，覆盖数据源接入、图表选型、拖拽搭建、图表联动、导出与权限控制等核心模块。

**参考答案**：

整体架构：

```text
┌──────────────────────────────────────────────────────────┐
│  应用层：Dashboard / 报表 / 大屏 / 移动端                │
├──────────────────────────────────────────────────────────┤
│  搭建层：拖拽画布、组件物料、属性面板、数据源绑定        │
├──────────────────────────────────────────────────────────┤
│  渲染层：Chart Engine（SVG/Canvas/WebGL）                │
├──────────────────────────────────────────────────────────┤
│  数据层：Data Model、Query Builder、缓存、聚合           │
├──────────────────────────────────────────────────────────┤
│  服务层：数据集 API、权限、导出、元数据                  │
└──────────────────────────────────────────────────────────┘
```

核心模块设计：

1. **数据源接入**：
   - 支持 SQL、Excel、API、OLAP 等多种数据源。
   - 通过 Query Builder 把用户拖拽字段转为查询语句或请求参数。
   - 数据模型抽象为维度/度量，统一字段类型、聚合方式。

2. **图表选型**：
   - 提供图表推荐引擎：根据字段类型和数量推荐最佳图表。
   - 内置标准图表库 + 自定义图表注册机制。

3. **拖拽搭建**：
   - 画布使用绝对/网格布局；组件 JSON Schema 描述位置、尺寸、配置。
   - 组件树与渲染树分离，支持撤销重做、版本快照。

4. **图表联动**：
   - 全局事件总线或状态管理维护筛选器、刷选范围、下钻路径。
   - 每个图表订阅相关筛选条件，通过依赖图避免循环更新。

5. **导出与权限**：
   - 导出支持 PNG/PDF/Excel/嵌入式 iframe。
   - 权限控制到数据集、字段、图表、操作（查看/编辑/导出）。

关键技术选型：

- 渲染引擎：ECharts/AntV 满足 80% 图表；自定义 D3/WebGL 满足极端场景。
- 状态管理：Redux / Zustand 管理全局筛选；局部图表状态自治。
- 数据缓存：TanStack Query / SWR 缓存查询结果；Web Worker 做聚合。

最佳实践：

- Schema 驱动：页面、组件、数据查询都 JSON 化，便于序列化、迁移、低代码。
- 性能预算：设定图表最大数据量、刷新频率，超限自动提示或切换渲染后端。

**评分维度**：
- 能划分清晰的分层与模块（35%）
- 能说明数据接入、联动、权限的关键设计（35%）
- 能结合性能、可扩展性给出技术选型（30%）

**常见错误**：
- 把 BI 平台做成纯图表展示，忽略数据建模和查询构建。
- 图表联动没有依赖管理，导致循环刷新。
- 所有图表共享同一数据源，缺少字段级权限。

**延伸追问**：
- 如何实现跨数据集的图表联动？
- 当用户保存一个复杂报表时，Schema 应该如何设计以支持版本回退？

**相关题目**：
- [FB-34-CP-P-017 底层渲染技术权衡](#FB-34-CP-P-017)
- [FB-34-SD-R-026 可视化组件库设计](#FB-34-SD-R-026)

**参考资源**：
- [Apache Superset 架构](https://superset.apache.org/)
- [Metabase 设计文档](https://www.metabase.com/learn/)

**口头回答版**：
> BI 平台前端可以分成五层：应用层、搭建层、渲染层、数据层、服务层。数据源接入要做字段抽象和 Query Builder；图表选型可以内置推荐；拖拽搭建用 JSON Schema 描述组件；联动通过全局事件总线或状态管理维护筛选器；导出和权限要细化到字段。渲染引擎先用 ECharts/AntV，特殊场景下沉到 WebGL。

---

<a id="FB-34-SD-R-025"></a>
### FB-34-SD-R-025：设计一个 3D 数字孪生大屏的渲染架构

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：34 可视化与图形
**标签**：3D、WebGL、Three.js、架构设计、实时
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个 3D 数字孪生大屏的前端渲染架构，需要支持工厂/楼宇模型展示、实时 IoT 数据叠加、摄像机漫游、性能监控与热更新。

**参考答案**：

系统分层：

```text
┌─────────────────────────────────────────────┐
│  交互层：摄像机控制、漫游路径、热点标注      │
├─────────────────────────────────────────────┤
│  业务层：IoT 数据绑定、告警、时间轴          │
├─────────────────────────────────────────────┤
│  渲染层：Three.js / WebGL / PBR 材质         │
├─────────────────────────────────────────────┤
│  资源层：模型加载（glTF/Draco）、纹理、LOD   │
├─────────────────────────────────────────────┤
│  数据层：WebSocket、数据缓存、空间索引       │
└─────────────────────────────────────────────┘
```

核心设计点：

1. **模型与资源管理**：
   - 使用 glTF + Draco 压缩，减少模型体积。
   - LOD（Level of Detail）：远距离低模、近距离高模。
   - 模型分块按需加载，视锥体裁剪（frustum culling）。

2. **实时数据叠加**：
   - IoT 数据通过 WebSocket 推送，使用空间索引（如八叉树）快速定位设备。
   - 动态纹理/材质更新（如温度云图、设备状态色）。
   - 热更新：模型数据分离，业务数据变化时不重新加载模型。

3. **渲染循环与性能**：
   - 统一 rAF 循环，分离逻辑更新（固定步长）与渲染帧。
   - 阴影、反射、后期效果按需开启，提供画质档位。
   - GPU 性能监控：帧时间、draw call、显存占用。

4. **交互与摄像机**：
   - 支持轨道控制、第一人称漫游、预设路径动画。
   - 热点标注使用 HTML overlay + 3D 投影坐标，避免所有标注都进 3D 管线。

最佳实践：

- 对静态场景烘焙光照贴图（lightmap），减少实时光照计算。
- 使用 instance mesh 渲染大量重复设备（如管道、传感器）。
- 将非关键 IoT 数据聚合后再驱动视觉变化，避免每帧更新材质。

**评分维度**：
- 能划分渲染/资源/数据/交互层（30%）
- 能说明模型压缩、LOD、视锥体裁剪等性能手段（35%）
- 能设计实时数据绑定与热更新机制（35%）

**常见错误**：
- 一次性加载完整高模场景，导致首屏巨慢。
- 每个 IoT 点都创建独立 mesh，draw call 爆炸。
- 在 rAF 中处理所有 WebSocket 消息，阻塞渲染。

**延伸追问**：
- 如何实现 3D 标注跟随模型移动且不被遮挡？
- 如果要在 VR 中展示同一场景，渲染架构需要哪些调整？

**相关题目**：
- [FB-34-CO-P-020 GPU 加速与着色器](#FB-34-CO-P-020)
- [FB-34-SD-R-028 游戏图形架构启发](#FB-34-SD-R-028)

**参考资源**：
- [Three.js 官方文档](https://threejs.org/)
- [glTF 2.0 规范](https://www.khronos.org/gltf/)

**口头回答版**：
> 3D 数字孪生大屏分成交互、业务、渲染、资源、数据五层。模型用 glTF+Draco 压缩、LOD 和视锥体裁剪；实时数据用 WebSocket 推过来，通过空间索引定位设备；渲染循环用 rAF，逻辑更新和渲染帧分离。静态场景可以烘焙光照，重复设备用 instance mesh，标注用 HTML overlay 减少 3D 绘制压力。

---

<a id="FB-34-SD-R-026"></a>
### FB-34-SD-R-026：如何设计一个可扩展的可视化组件库？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：34 可视化与图形
**标签**：组件库、架构设计、插件化、工程化
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个可扩展的可视化组件库，要求支持多种图表类型、主题换肤、自定义渲染器、插件机制，并能在 React/Vue/Angular 中复用。

**参考答案**：

架构分层：

```text
┌──────────────────────────────────────────────┐
│  框架适配层：React/Vue/Angular wrapper        │
├──────────────────────────────────────────────┤
│  组件层：Line/Bar/Pie/Scatter/Geo/Custom      │
├──────────────────────────────────────────────┤
│  图形语法层：Grammar of Graphics（mark/scale）│
├──────────────────────────────────────────────┤
│  渲染器层：SVG / Canvas / WebGL / WebGPU      │
├──────────────────────────────────────────────┤
│  主题/样式层：Design Tokens                   │
├──────────────────────────────────────────────┤
│  插件层：Tooltip/Legend/Zoom/Brush/Export     │
└──────────────────────────────────────────────┘
```

关键设计：

1. **核心与框架解耦**：
   - 核心库使用原生 TS，只依赖渲染器和数据抽象。
   - 框架适配层负责生命周期绑定、props 映射、事件转发。

2. **图形语法抽象**：
   - 用 `mark` + `encoding` + `scale` 描述图表，便于扩展新图表类型。
   - 示例：`mark: 'bar', encoding: { x: 'category', y: 'value', color: 'type' }`。

3. **渲染器抽象**：
   - 定义统一 `Renderer` 接口，不同后端实现绘制、命中检测、导出。
   - 组件不感知后端，只操作抽象 scene graph。

4. **主题与样式**：
   - 使用 design token（颜色、字号、间距、圆角）。
   - 支持 CSS variables 或运行时主题切换。

5. **插件机制**：
   - 插件实现 `install(chart)` 接口，可注册交互、组件、渲染 hook。
   - 核心插件：Tooltip、Legend、Zoom、Brush、Export、ARIA。

6. **跨框架复用**：
   - 核心不依赖框架；React/Vue 分别提供包装组件。
   - 事件与 ref 暴露统一 API。

最佳实践：

- 新图表类型尽量通过配置组合，而非继承类。
- 提供单元测试、视觉回归测试、性能基准测试。
- 文档与 playground 一体化，降低接入成本。

**评分维度**：
- 能划分清晰分层并说明职责（30%）
- 能设计渲染器与图形语法抽象（35%）
- 能说明主题、插件、跨框架复用（35%）

**常见错误**：
- 组件库强耦合 React，Vue 用户无法复用。
- 每个图表独立实现，缺少抽象，重复代码多。
- 插件直接修改内部状态，导致不可维护。

**延伸追问**：
- 如何设计 mark 的自定义 shape 扩展点？
- 如果要在 SSR 场景下使用，渲染器层需要做哪些改动？

**相关题目**：
- [FB-34-EN-A-016 可视化工程分层](#FB-34-EN-A-016)
- [FB-34-SD-R-024 BI 可视化平台架构](#FB-34-SD-R-024)

**参考资源**：
- [AntV 组件库设计](https://antv.antgroup.com/)
- [Observable Plot](https://observablehq.com/plot/)
- [The Grammar of Graphics](https://www.springer.com/gp/book/9780387245447)

**口头回答版**：
> 可视化组件库要分层：框架适配层、组件层、图形语法层、渲染器层、主题层、插件层。核心用原生 TS，不绑定框架；渲染器抽象出统一接口，支持 SVG/Canvas/WebGL；图形语法用 mark+encoding 描述图表。主题用 design token，插件通过 install 钩子扩展。这样 React/Vue/Angular 都能复用。

---

<a id="FB-34-CP-R-027"></a>
### FB-34-CP-R-027：在大型可视化项目中，如何制定可测试、可维护、可协同的工程规范？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：34 可视化与图形、28 质量保障
**标签**：工程化、可测试性、代码质量、团队协作
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请从代码组织、测试策略、文档规范、CI/CD、代码评审等方面，说明如何保障大型可视化项目的工程质量与团队协作效率。

**参考答案**：

1. **代码组织**：
   - 按领域分层：`data/`、`renderer/`、`components/`、`interaction/`、`theme/`。
   - 禁止跨层直接引用，通过统一接口通信。
   - 数据转换函数纯函数化，便于单元测试。

2. **测试策略**：
   - **单元测试**：比例尺、数据聚合、坐标转换、工具函数。
   - **组件测试**：图表组件渲染、事件响应、props 变化。
   - **视觉回归**：使用 Chromatic/Storybook 捕获图表渲染差异。
   - **性能基准**：用 Playwright/Benchmark.js 监控关键场景 FPS 和内存。

3. **文档规范**：
   - API 文档自动化（TypeDoc / VitePress）。
   - 每个图表提供示例、配置说明、数据格式、可访问性要求。
   - ADR（架构决策记录）记录重大技术选型。

4. **CI/CD**：
   - 提交前 lint、type-check、单元测试。
   - PR 必须附带视觉回归报告和性能基准对比。
   - 发布时自动生成 changelog、tag、npm 包。

5. **代码评审**：
   - 评审清单：是否正确处理 resize/DPR、是否污染全局状态、是否有内存泄漏、是否可访问。
   - 强制至少一名可视化领域专家 approve。

最佳实践：

- 建立“可视化模式库”和“反模式清单”，沉淀团队知识。
- 对核心渲染路径保持性能预算，超标自动告警。

**评分维度**：
- 能覆盖代码、测试、文档、CI/CD、评审至少 4 个方面（40%）
- 能给出视觉回归、性能基准等可视化特有测试方案（30%）
- 能说明可访问性和内存泄漏等评审要点（30%）

**常见错误**：
- 只测业务逻辑，不测渲染结果。
- 缺少统一的坐标/比例尺规范，各组件各写一套。
- 没有性能预算，项目越写越卡。

**延伸追问**：
- 如何对 Canvas/WebGL 渲染结果做视觉回归？
- 如果团队成员不熟悉图形学，如何降低代码评审门槛？

**相关题目**：
- [FB-34-EN-R-029 大型可视化应用构建与 CI/CD](#FB-34-EN-R-029)
- [FB-34-SD-R-026 可视化组件库设计](#FB-34-SD-R-026)

**参考资源**：
- [Storybook for visual testing](https://storybook.js.org/docs/react/writing-tests/visual-testing)
- [Chromatic](https://www.chromatic.com/)

**口头回答版**：
> 大型可视化项目要分层组织代码，数据转换写纯函数方便单测；测试要有单元测试、组件测试、视觉回归和性能基准；文档用自动化工具加 ADR；CI 里跑 lint、类型检查、测试和视觉回归；代码评审要检查 resize/DPR、内存泄漏、可访问性。核心渲染路径设性能预算，超标告警。

---

<a id="FB-34-SD-R-028"></a>
### FB-34-SD-R-028：游戏图形中的场景图、ECS、渲染循环、LOD 对前端可视化架构有何启发？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：34 可视化与图形
**标签**：游戏图形、架构设计、3D、性能优化
**出现频率**：低频
**预计回答时长**：8-15 分钟

**题目描述**：
游戏引擎中的场景图（Scene Graph）、ECS（Entity-Component-System）、渲染循环和 LOD 等技术，对前端数据可视化架构设计有哪些可借鉴之处？

**参考答案**：

借鉴点：

1. **场景图（Scene Graph）**：
   - 用树形结构组织图形对象，父节点变换自动作用于子节点。
   - 可视化中可用于组合图表：坐标轴组、数据系列组、标注组。
   - 便于做层级变换、批量隐藏、按层导出。

2. **ECS（Entity-Component-System）**：
   - 实体只是 ID，数据存在组件中，系统按组件类型批量处理。
   - 适合大规模可视化：每个数据点是一个 entity，位置、颜色、大小是 component，渲染系统批量处理。
   - 提升缓存友好性和并行度，便于扩展新系统（如选择系统、动画系统）。

3. **渲染循环**：
   - 游戏典型的 update → render → present 循环。
   - 可视化中可分离“数据更新”与“绘制”，固定时间步长处理数据，rAF 处理绘制。
   - 避免一帧内既做重计算又做大量绘制。

4. **LOD（Level of Detail）**：
   - 根据视图距离/缩放使用不同精度模型。
   - 可视化中对应数据聚合、抽样、简化几何：远看聚合，近看细节。

架构启发：

- 将可视化对象抽象为 Entity + Component，Renderer 作为 System 批量绘制。
- 维护场景图处理分组变换，LOD 控制数据精度，渲染循环保证稳定帧率。

最佳实践：

- 不要过度设计：简单图表用组件树即可，ECS 在超大规模场景下才显优势。
- 场景图深度不宜过深，避免遍历开销。

**评分维度**：
- 能解释场景图、ECS、渲染循环、LOD 的含义（40%）
- 能映射到可视化架构设计（35%）
- 能指出适用边界，避免过度设计（25%）

**常见错误**：
- 对简单 BI 图表强行上 ECS，增加复杂度。
- 场景图层级过深导致遍历和事件冒泡低效。
- 把游戏引擎所有概念照搬，忽略可视化的数据驱动特性。

**延伸追问**：
- 如何在一个 ECS 架构里实现图表联动？
- 渲染循环中“固定时间步长”对实时可视化有什么好处？

**相关题目**：
- [FB-34-CO-P-020 GPU 加速与着色器](#FB-34-CO-P-020)
- [FB-34-SD-R-025 3D 数字孪生大屏](#FB-34-SD-R-025)

**参考资源**：
- [Game Programming Patterns - Game Loop](https://gameprogrammingpatterns.com/game-loop.html)
- [ECS FAQ](https://github.com/SanderMertens/ecs-faq)

**口头回答版**：
> 游戏里的场景图可以用来组织图表的层级变换；ECS 把数据和逻辑分离，适合大规模数据点批量渲染；渲染循环把数据更新和绘制分开，保证帧率稳定；LOD 就是根据缩放用不同精度数据。可视化架构可以借鉴这些思想，但不要过度设计，简单图表用普通组件树就够了。

---

<a id="FB-34-EN-R-029"></a>
### FB-34-EN-R-029：大型可视化应用的构建、CI/CD、产物优化与多版本兼容策略如何设计？

**题型**：工程化题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：34 可视化与图形
**标签**：工程化、CI/CD、构建、性能优化
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明大型可视化应用在工程化方面的关注点，包括构建配置、CI/CD 流程、产物优化、多版本兼容与回滚策略。

**参考答案**：

1. **构建配置**：
   - 使用 Vite / Rollup / Webpack 按需加载图表包和渲染器。
   - 多入口：core、react、vue、echarts-renderer、webgl-renderer，减少未使用代码。
   - 开启 tree-shaking、压缩、拆包（vendor、renderer、locale）。

2. **CI/CD 流程**：
   - 提交前：lint、type-check、单元测试、视觉回归基线对比。
   - PR 阶段：构建产物体积报告、性能基准、依赖扫描。
   - 发布阶段：自动化 changelog、语义化版本、npm publish、CDN 推送。

3. **产物优化**：
   - 压缩 glTF/纹理、代码分割、懒加载 heavy renderer。
   - 对 WebGL/WebGPU shader 做预编译或字符串压缩。
   - 使用 CDN + 缓存策略，主包控制在合理大小。

4. **多版本兼容**：
   - 对外 API 遵循语义化版本，breaking change 提供迁移脚本。
   - 内部 monorepo 中通过 changeset 管理包间依赖版本。
   - 提供 LTS 版本支持，关键客户可锁定大版本。

5. **回滚策略**：
   - CDN 保留多个版本，异常时切换资源路径。
   - 平台端配置“渲染器降级开关”，如 WebGL 异常时自动切 Canvas。
   - 关键指标监控：错误率、白屏率、FPS，触发自动告警。

最佳实践：

- 产物体积可视化（bundle analyzer），定期清理无用依赖。
- 对核心图表库做兼容性测试矩阵（Chrome/Firefox/Safari/Edge/移动端）。

**评分维度**：
- 能说明构建拆分与产物优化（30%）
- 能设计 CI/CD 与版本管理（30%）
- 能给出降级与回滚策略（40%）

**常见错误**：
- 把所有图表和渲染器打包成一个巨大 bundle。
- 没有版本兼容计划，升级导致业务方大量改动。
- 忽略异常降级，WebGL 不支持时直接白屏。

**延伸追问**：
- 如何评估新增一个 WebGL renderer 对包体积的影响？
- 在 monorepo 中，多个图表包版本如何统一发布？

**相关题目**：
- [FB-34-CP-R-027 工程规范](#FB-34-CP-R-027)
- [FB-34-SD-R-026 可视化组件库设计](#FB-34-SD-R-026)

**参考资源**：
- [Vite Library Mode](https://vitejs.dev/guide/build.html#library-mode)
- [Changesets](https://github.com/changesets/changesets)

**口头回答版**：
> 大型可视化工程要按渲染器和框架拆包，做 tree-shaking 和懒加载；CI 里跑 lint、单测、视觉回归和体积报告；发布用语义化版本和 changeset。产物要压缩、CDN 多版本缓存、加异常降级开关，WebGL 不行就切 Canvas。版本升级要提供迁移脚本，关键客户可锁大版本。

---

<a id="FB-34-CP-R-030"></a>
### FB-34-CP-R-030：从 0 到 1 落地一个数据可视化产品，如何在业务价值、性能、团队成本、可维护性之间做权衡？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：34 可视化与图形
**标签**：技术选型、架构权衡、产品、数据可视化
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
假设你要从 0 到 1 负责一个数据可视化产品，请说明你会如何在业务价值、渲染性能、团队学习成本和长期可维护性之间做取舍，并给出分阶段演进路线。

**参考答案**：

核心权衡原则：

1. **先验证业务价值，再优化技术**：
   - 用最快的方式做出可演示的 MVP，确认用户需求和数据故事。
   - 优先高层图表库（ECharts/AntV），避免过早底层优化。

2. **性能是约束而非目标**：
   - 定义可接受指标：首屏 < 2s、交互 > 30fps、内存不泄漏。
   - 只在数据量或交互复杂度突破阈值时下沉到 Canvas/WebGL。

3. **控制团队成本**：
   - 选择团队熟悉的栈，WebGL/WebGPU 需要专门人才储备。
   - 通过培训、Code Review、模板工程逐步提升团队图形能力。

4. **可维护性优先于炫技**：
   - 统一数据模型、渲染抽象、主题体系，避免每个项目各自为政。
   - 文档、测试、ADR 同步建立，降低人员流动风险。

分阶段演进：

- **MVP（0-3 个月）**：高层图表库 + 标准组件 + 基础主题。
- **成长期（3-12 个月）**：抽象渲染器、引入 Canvas 优化大数据、建立组件库和测试体系。
- **成熟期（1-2 年）**：WebGL 专项优化、地理/3D 能力、BI 搭建平台、性能监控体系。
- **前沿期（2 年+）**：WebGPU 预研、AI 辅助可视化、低代码搭建。

风险与回退：

- 每个阶段都保留“降级路径”：WebGL 异常回 Canvas，复杂定制回高层库。
- 建立技术债登记册，定期评估底层重构 ROI。

**评分维度**：
- 能从四个维度给出明确取舍原则（35%）
- 能给出分阶段演进路线（35%）
- 能提到风险回退和技术债管理（30%）

**常见错误**：
- 一开始就自研底层渲染引擎，导致交付慢、bug 多。
- 只追求效果炫酷，忽略业务真实需求。
- 团队能力不足时硬上 WebGL，维护成本失控。

**延伸追问**：
- 如果 CEO 要求三个月内上线一个 3D 大屏，你会怎么排期？
- 如何向非技术负责人解释“为什么不能用 ECharts 直接做 3D”？

**相关题目**：
- [FB-34-CP-P-017 底层渲染技术权衡](#FB-34-CP-P-017)
- [FB-34-SD-R-024 BI 可视化平台架构](#FB-34-SD-R-024)

**参考资源**：
- [The MVP Pattern](https://www.amazon.com/Lean-Startup-Eric-Ries/dp/0307887898)
- [技术选型决策框架](https://martinfowler.com/articles/frontend-architecture.html)

**口头回答版**：
> 从 0 到 1 要先验证业务价值，先用 ECharts/AntV 做 MVP；性能是约束，定义好 FPS 和内存指标，超了再下沉到 Canvas/WebGL；团队成本要考虑，WebGL 需要专人；可维护性靠统一数据模型、渲染抽象和文档测试。分阶段走：先做标准图表，再抽象渲染器和组件库，再做 WebGL 和 3D，最后预研 WebGPU。每个阶段留降级路径。

---
# 可视化与图形面试题

> 本文件收录可视化与图形相关面试题，目标题量 150 道。
> 题型覆盖：概念题、场景设计题、系统设计题、工程化题、性能优化题、安全题、软技能题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)
<a id="FB-34-CP-B-001"></a>
### FB-34-CP-B-001：SVG 和 Canvas 的主要区别是什么？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：Canvas、WebGL、性能优化、SVG、数据驱动
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
SVG 和 Canvas 的主要区别是什么。

**参考答案**：

核心区别：

| 维度 | SVG | Canvas 2D |
|------|-----|-----------|
| 渲染模型 | 矢量，图形保留在 DOM 树中 | 位图，立即模式，画完即忘 |
| 交互 | 每个图形是 DOM 节点，可直接绑定事件 | 只有像素，需手动做命中检测 |
| 样式更新 | 改属性或 CSS，浏览器局部重绘 | 必须清空重绘（或按脏矩形局部重绘） |
| 缩放清晰度 | 矢量无损缩放 | 位图放大失真，高 DPR 屏需按 devicePixelRatio 放大画布 |
| 节点上限 | 几千个节点后重排与样式重算成瓶颈 | 轻松绘制上万简单图元 |
| 可访问性 | 天然支持 title、aria-* | 需额外提供替代文本或隐藏数据表 |
| 导出 | 序列化即得矢量文件 | toDataURL/toBlob 得位图 |

选型经验：

- 元素少（千级以内）、需要 DOM 事件、CSS 样式、可访问性和无损缩放：选 SVG。
- 元素多、每帧重绘、需要像素级处理（图像滤镜、游戏、热力图）：选 Canvas。
- 两者可叠加使用：SVG 做坐标轴和交互层、Canvas 画数据主体，是高性能图表的常见结构。




**评分维度**：
- 渲染方式（40%）
- 性能差异（30%）
- 交互差异（20%）
- 适用场景（10%）

---

**常见错误**：

- 认为 Canvas 一定比 SVG 快：节点少时 SVG 由浏览器做局部更新且省去手动命中检测，综合体验和开发效率更好；Canvas 的性能优势要到同屏数千图元以上才体现。
- 只设置 canvas 的 CSS 尺寸而不放大 width/height 属性：位图缓冲区仍是默认 300×150，高 DPR 屏上被拉伸显示，文字和线条全部发虚。
- 用 SVG 无节制堆节点：单个 SVG 内上万个带事件监听的节点会让样式重算和回流成为瓶颈，此时应迁移到 Canvas 或对图形做聚合。


**口头回答版**：
> SVG 是矢量图形，基于 DOM，适合交互和样式控制；Canvas 是位图渲染，通过脚本绘制像素，适合大量图形和动画。

---

<a id="FB-34-CO-B-008"></a>
### FB-34-CO-B-008：什么是 WebGL？前端什么时候需要它？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：Canvas、WebGL、性能优化、SVG、数据驱动
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是 WebGL？前端什么时候需要它。

**参考答案**：

一句话：WebGL 是浏览器对 OpenGL ES（WebGL1 约等于 ES 2.0，WebGL2 约等于 ES 3.0）的 JavaScript 绑定，让页面直接调用 GPU 做 2D/3D 光栅化渲染。

核心特征：

- 基于 GPU 渲染管线：顶点着色器做坐标变换，片元着色器决定像素颜色，中间由 GPU 并行光栅化。
- 数据放在显存缓冲区（VBO）中，一次 draw call 可绘制几十万到上百万个图元。
- API 非常底层：没有"画一个圆"这种概念，一切都要拆成点/线/三角形加着色器程序。

什么时候需要它：

- 数据量超过 Canvas 2D 的舒适区：同屏数万以上动态图元、百万级散点或轨迹。
- 3D 场景：数字孪生、3D 大屏、模型展示。
- GPU 并行计算场景：大规模图像滤镜、粒子系统、核密度热力图。

什么时候不需要：

- 标准业务图表：ECharts/AntV 的 Canvas 模式已足够，且自带交互、可访问性和主题。
- 以文本排版、DOM 交互为主的场景：在 WebGL 里排文字、做表单是自找麻烦。

工程上通常不裸写 WebGL，而是用 Three.js（3D）、deck.gl（地理/大数据）、PixiJS（2D）等封装库，并为不支持的环境准备 Canvas 降级路径。



**评分维度**：
- 原理（40%）
- 适用场景（40%）
- 复杂度（20%）

---

**常见错误**：

- 把 WebGL 当成"更快的 Canvas 2D"：API 完全不同，需要手写着色器、管理缓冲区和显存生命周期，几千个点的图表上 WebGL 是纯过度设计。
- 不处理上下文丢失：GPU 资源紧张或驱动重置时浏览器会回收 WebGL 上下文（webglcontextlost 事件），不监听并重建资源就会永久黑屏。
- 不做能力探测和降级：未检测 getContext('webgl2')/getContext('webgl') 的返回值与硬件黑名单，低端设备或被禁用 GPU 的环境直接白屏。


**口头回答版**：
> WebGL 是在浏览器中使用 GPU 进行 2D/3D 渲染的 API。 需要处理大规模数据点、3D 场景、实时渲染时使用。

---

<a id="FB-34-PE-B-001"></a>
### FB-34-PE-B-001：如何解决大数据量可视化性能问题？

**题型**：性能优化题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：Canvas、WebGL、性能优化、SVG、数据驱动
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
如何解决大数据量可视化性能问题。

**参考答案**：

先定位，再优化。用 Chrome Performance 面板确认瓶颈在数据计算、DOM/布局还是绘制，不同瓶颈对应完全不同的方案。

1. 数据层（最常见瓶颈）：
   - 聚合/抽稀：把数据降到"像素级密度"，一个像素桶只保留一个代表点；时序数据用 LTTB 等保形算法，避免等间隔采样丢掉尖峰。
   - 视口裁剪：只取可视范围内的数据，缩放平移时按范围重新请求或切片。
   - Web Worker：把解析、聚合、投影等 CPU 重计算移出主线程。

2. 渲染层：
   - SVG 换 Canvas：节点上千后 SVG 的重排和样式重算成为瓶颈，Canvas 2D 可承载数万图元。
   - Canvas 换 WebGL：十万级以上动态图元用点精灵/instancing 交给 GPU。
   - 分层加离屏：网格、坐标轴等静态内容画进离屏 canvas 复用，动态数据单独一层，避免每帧全量重绘。

3. 调度与交互：
   - 所有绘制收拢到 requestAnimationFrame，高频事件（resize、mousemove、WebSocket 消息）先合并再渲染。
   - 命中检测用网格索引或 R-tree 代替全量遍历。

数量级参考：SVG 舒适区在千级节点，Canvas 2D 在万级，超过十万或需要 3D/GPU 计算时上 WebGL。




**评分维度**：
- 方案覆盖（50%）
- 具体实现（30%）
- 取舍分析（20%）

---

**常见错误**：

- 没定位瓶颈就换技术栈：卡顿可能只是某次 O(n²) 的数据转换或高频 setOption 引起的，不换思路只换 WebGL 也救不回来。
- 用 SVG 硬扛十万级节点：DOM 数量暴涨导致样式重算和布局抖动，应先聚合数据并切换到 Canvas/WebGL。
- 每帧 clearRect 后连静态背景一起重画：网格、坐标轴、图例应预渲染到离屏画布，主循环只 drawImage 复用。


**口头回答版**：
> - Canvas/WebGL 替代 SVG。 - 虚拟化/瓦片化。 - 分层渲染和离屏渲染。 - 减少绘制调用和状态切换。

---

<a id="FB-34-SD-A-001"></a>
### FB-34-SD-A-001：设计一个实时数据可视化大屏，需要关注哪些方面？

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：Canvas、WebGL、性能优化、SVG、数据驱动
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
设计一个实时数据可视化大屏，需要关注哪些方面。

**参考答案**：

按模块拆解：

1. 数据接入：
   - 通道选型：双向控制用 WebSocket，纯推送可用 SSE，弱网环境准备轮询兜底。
   - 协议尽量增量推送并携带序号/时间戳，支持断线重连后按最后位点补齐缺口。
   - 消息按 50-100ms 批量合并进入渲染队列，避免一条消息触发一次渲染。

2. 数据管理：
   - 滑动窗口/环形缓冲区限制数据总量（如最近 60 秒），杜绝内存随运行时间无限增长。
   - 高密度区域实时聚合或抽稀，保证绘制点数与屏幕像素量级匹配。

3. 渲染层：
   - 图表用 Canvas 渲染，超大规模或 3D 用 WebGL；多个图表的渲染收拢到统一 rAF 循环并错峰更新。
   - 折线类可增量绘制：历史段画在离屏画布，新数据只追加新段。
   - 大屏分辨率（拼接屏、8K）单独适配，画质分档位（阴影、模糊、动画数量可调）。

4. 交互与容错：
   - 缩放、刷选、下钻通过统一状态管理联动；提供暂停/回放查看历史。
   - 断线重连、数据补偿、异常值高亮告警；图表实例、定时器、监听器在页面销毁时全部释放。

5. 可观测性：
   - 上报 FPS、帧时、内存、WebSocket 延迟；长时间无人值守运行的大屏必须有内存泄漏防线和自动降级策略。




**评分维度**：
- 数据流（25%）
- 渲染性能（25%）
- 内存管理（20%）
- 交互（15%）
- 容错（15%）

---

**常见错误**：

- 每条 WebSocket 消息直接 setState/setOption：高频小更新让渲染排队、动画和交互状态反复重置，应按帧批量合并。
- 不设数据上限：不维护滑动窗口，内存和绘制耗时随运行时长线性恶化，无人值守大屏挂一夜就卡死。
- 忽略拼接屏与低端硬件：大屏常是非常规分辨率配弱 GPU 一体机，不做分辨率适配和画质档位会出现模糊、错位或个位数帧率。


**口头回答版**：
> - 数据源和推送方式（WebSocket/SSE）。 - 渲染性能：Canvas/WebGL、增量更新。 - 内存管理：避免数据无限增长。 - 交互：缩放、刷选、下钻。

---

<a id="FB-34-SD-A-002"></a>
### FB-34-SD-A-002：如何设计一个可扩展的图表库？

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：Canvas、WebGL、性能优化、SVG、数据驱动
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
如何设计一个可扩展的图表库。

**参考答案**：

核心思路是分层加组合式描述，而不是为每种图表写一个类。

1. 数据层：统一的 Dataset 抽象（维度/度量、类型标注），数据解析、转换、聚合、比例尺全部纯函数化，可独立测试。
2. 图形语法层：用 mark（bar/line/point/area）+ encoding（x/y/color/size 到字段的映射）+ scale + coordinate 描述任意图表，新图表类型等于新配置组合，而非新类。
3. 渲染器层：定义统一 Renderer 接口（render/pick/resize/export/destroy），SVG、Canvas、WebGL 各自实现；图表组件不感知后端，可按数据规模自动切换。
4. 组件与插件层：坐标轴、图例、Tooltip、刷选、缩放都是插件，通过 install(chart) 和生命周期钩子（beforeRender/afterRender/onEvent）挂载，插件不直接改内部状态。
5. 主题层：design token（色板、字号、间距、线宽）驱动全部默认样式，支持运行时切换与暗色模式。
6. 工程配套：完整的 TypeScript 类型、文档加 playground、单测/视觉回归/性能基准，语义化版本管理。

扩展点设计：自定义 shape、自定义坐标系、自定义插件、自定义渲染器，全部通过注册表（registry）注册，而不是修改核心代码。




**评分维度**：
- 架构抽象（30%）
- 扩展性（25%）
- 数据流（20%）
- 主题/布局（15%）
- 工程化（10%）

---

**常见错误**：

- 用类继承扩展图表类型：每加一种图就继承基类，几十种图后类层级无法维护，应改为"数据 + mark + encoding"的组合式描述。
- 绘制逻辑写死在组件里：组件直接调 SVG/Canvas 具体 API，后续无法切换渲染后端，也无法做 SSR 或静态导出。
- 插件直接读写内部状态：没有 install 钩子和事件契约，插件互相覆盖配置，核心库一升级插件全失效。


**口头回答版**：
> - 抽象渲染层，支持多后端。 - 数据 → 比例尺 → 图形属性的管道。 - 插件化扩展：坐标系、组件、交互。 - 主题系统和响应式布局。

<a id="FB-34-CO-B-009"></a>
### FB-34-CO-B-009：SVG、Canvas、WebGL 的适用场景

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：SVG、Canvas、WebGL、渲染、可视化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较三种图形技术的特点和适用场景。

**参考答案**：

三者的渲染模型决定适用场景：

| 技术 | 渲染模型 | 舒适区 | 典型场景 |
|------|----------|--------|----------|
| SVG | 矢量 DOM | 千级以内元素 | 图标、业务图表、需要 CSS/事件/可访问性/无损缩放 |
| Canvas 2D | 位图，CPU 绘制 | 万级简单图元 | 动态图表、游戏、图像处理、频繁重绘动画 |
| WebGL | GPU 管线 | 十万级以上图元、3D | 海量散点/轨迹、热力图、3D 场景、粒子系统 |

选型判断路径：

1. 先看元素数量和更新频率：少量静态元素用 SVG 开发最快；频繁重绘或元素上万换 Canvas；十万级以上或 3D 上 WebGL。
2. 再看交互形态：需要逐元素 DOM 事件、CSS hover、屏幕阅读器支持时 SVG 有天然优势；Canvas/WebGL 的交互要自己做命中检测。
3. 最后看工程成本：WebGL 需要着色器、显存管理和降级方案，团队没有图形学储备时优先用 Three.js、deck.gl、ECharts GL 等封装库。

常见组合策略：坐标轴和交互层用 SVG、数据主体用 Canvas、海量叠加层用 WebGL，三种技术在同一张图里共存是高性能图表库的常规做法。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：SVG、Canvas 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 用 SVG 渲染上万节点：DOM 重排和样式重算把主线程打满，缩放平移卡到不可用。
- 简单图表硬上 WebGL：为几十个柱子写着色器和管理缓冲区，开发成本翻倍却没有性能收益。
- 忽略高 DPR 适配：Canvas 不放大位图缓冲区、WebGL 不处理 devicePixelRatio，Retina 屏上全线发虚。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> SVG；Canvas；WebGL；SVG 元素多会卡顿，Canvas 元素多可优化；选型依据。同时要避免海量数据用 SVG。

---

<a id="FB-34-CO-A-016"></a>
### FB-34-CO-A-016：图表库选型要考虑哪些因素

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：图表库、ECharts、D3、AntV、选型
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明选择图表库时的关键考量。

**参考答案**：

按优先级梳理：

1. 功能覆盖：必需图表类型是否内置（K 线、桑基图、地图、关系图往往是分水岭），是否支持组合图、双轴、自定义系列。
2. 性能上限：渲染后端是 SVG 还是 Canvas/WebGL；用真实数据量级做压测，不要只看官网 demo——十万点散点是最常见的照妖镜。
3. 定制能力：主题机制、自定义 series/shape、扩展插件的成本；定制需求占比高时考虑 D3 这类底层工具。
4. 生态与维护：GitHub 活跃度、issue 响应速度、发版频率、文档质量、社区插件；长期无人维护的库就是技术债。
5. 工程因素：包体积与 tree-shaking（ECharts 全量超 1MB，需按需注册）、TS 类型质量、React/Vue 封装、SSR 兼容性。
6. 合规与成本：Highcharts 等商业库的授权费用；开源协议（Apache/MIT/BSD）是否满足商用。
7. 非功能性：可访问性支持（ARIA、键盘）、国际化、导出能力。

决策建议：标准业务图表优先 ECharts/AntV；高度定制的叙事可视化用 D3；移动端轻量场景看 uPlot/Chart.js；任何选型先用真实数据和真实设备做 POC 再拍板。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：功能覆盖、性能 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只看官网示例图选型：没有用自己的数据量级和设备做压测，接入后才发现十万点卡顿，返工成本极高。
- 忽略许可证：把 Highcharts 用于商业项目没买授权，或没审查依赖树里的传染性协议，留下法务风险。
- 全量引入不做按需加载：ECharts 整包打进首屏 bundle，首屏 JS 体积直接翻倍，应按需 register 用到的图表和组件。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 功能覆盖；性能；可定制性；生态与文档；框架兼容性；包体积和许可证。同时要避免为了炫酷选择过度复杂的库。

---

<a id="FB-34-PE-A-013"></a>
### FB-34-PE-A-013：大数据量图表如何优化

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：大数据、图表、抽稀、聚合、Canvas、WebGL
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明当数据量超过十万点时图表的优化手段。

**参考答案**：

优化顺序：先减数据，再升渲染，最后抠细节。

1. 数据层（收益最大）：
   - 时序数据用 LTTB（Largest-Triangle-Three-Buckets）抽稀，在保留波峰波谷形态的前提下把点数降到像素量级。
   - 散点/地理数据按网格或四叉树聚合，一个像素桶一个代表点。
   - 服务端预聚合，按视口和缩放级别返回不同精度数据（LOD）。
   - 数据解析、投影、聚合放进 Web Worker。

LTTB 参考实现：

```js
function lttb(data, threshold) {
  const n = data.length;
  if (threshold >= n) return data;
  const sampled = [data[0]];
  const bucketSize = (n - 2) / (threshold - 2);
  let a = 0;
  for (let i = 0; i < threshold - 2; i++) {
    const start = Math.floor((i + 1) * bucketSize) + 1;
    const end = Math.min(Math.floor((i + 2) * bucketSize) + 1, n - 1);
    const nextEnd = Math.min(Math.floor((i + 3) * bucketSize) + 1, n);
    let avgX = 0, avgY = 0;
    const range = Math.max(nextEnd - end, 1);
    for (let j = end; j < nextEnd; j++) { avgX += data[j].x; avgY += data[j].y; }
    avgX /= range; avgY /= range;
    let maxArea = -1, nextA = start;
    for (let j = start; j < end; j++) {
      const area = Math.abs(
        (data[a].x - avgX) * (data[j].y - data[a].y) -
        (data[a].x - data[j].x) * (avgY - data[a].y)
      ) * 0.5;
      if (area > maxArea) { maxArea = area; nextA = j; }
    }
    sampled.push(data[nextA]);
    a = nextA;
  }
  sampled.push(data[n - 1]);
  return sampled;
}
```

2. 渲染层：SVG 换 Canvas（万级），Canvas 换 WebGL（十万级以上）；静态层离屏缓存；缩放平移用 transform 而不是重算所有坐标。
3. 交互层：缩放/平移事件合帧到 rAF；hover 命中用网格索引或 KD-tree；Tooltip 延迟查询。
4. 验证：优化前后记录首帧耗时、交互帧率、内存基线，防止回归。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：数据抽稀、分层渲染 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 全量数据直接进渲染管道：百万点不经抽稀就交给图表库，任何渲染后端都救不了，必须先在数据层降到像素级密度。
- 用等间隔抽样代替保形抽稀：间隔抽样把尖峰、告警点抽没了，监控类时序图因此漏掉最关键的异常。
- 优化不留基线：没有记录优化前后的帧率和首帧耗时，既无法量化收益，后续迭代也无从发现性能回退。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 数据抽稀；分层渲染；使用 Canvas/WebGL 替代 SVG；视口裁剪；虚拟滚动或缩放时动态加载；Web Worker 预处理数据。同时要避免直接绘制所有点。

---

<a id="FB-34-SC-A-011"></a>
### FB-34-SC-A-011：如何设计一个可配置的图表组件

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：图表组件、配置化、Schema、ECharts、封装
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个通过配置驱动的图表组件。

**参考答案**：

设计要点：

1. Schema 定义：用一份 JSON Schema 描述组件配置——chartType、dataset（维度/度量）、encoding（字段映射）、axis/legend/tooltip 配置、theme、events。配置即文档，可被校验、被存储、被低代码平台复用。
2. 适配层：组件内部只做"业务 Schema 到底层库 option"的转换，转换函数写成纯函数（如 toEChartsOption(schema)），方便单测，也方便以后替换底层库。
3. 默认值策略：内置每类图表的合理默认配置，用户配置按"对象深度合并、数组整体替换"的规则合并——ECharts 的 series 数组按索引深合并会残留旧配置，这是最容易踩的坑。
4. 事件与交互透传：统一 on(eventName, handler) 接口，把底层库事件包装成带业务语义的事件（如 onDataPointClick 携带原始数据行）。
5. 逃逸舱口：保留 rawOption 合并入口或暴露底层实例 ref，避免定制需求被封装挡死。
6. 健壮性：入口用 zod/JSON Schema 校验配置并给出可读错误；空数据、单点、NaN 有明确的空态渲染。
7. 生命周期：容器尺寸监听（ResizeObserver）、主题切换、实例 dispose 防内存泄漏，全部内建而不是留给使用者。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：统一配置规范、基于底层库（ECharts/AntV）封装 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把底层库彻底封死：所有定制都要提需求改组件，应保留 raw option 合并或实例 ref 的逃逸舱口。
- 数组合并语义错误：series 按索引深合并，删掉一个系列后旧系列残留在图上，数组类配置必须明确"整体替换"语义。
- 配置不校验直接透传：非法 option 在底层库深处才报错且信息晦涩，应在组件边界校验并输出可读提示。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 统一配置规范；基于底层库（ECharts/AntV）封装；支持事件回调和自定义 tooltip；主题与样式可配置；提供默认配置和可覆盖项；校验配置合法性。同时要避免封装过度导致灵活性差。

---

<a id="FB-34-CO-P-024"></a>
### FB-34-CO-P-024：D3 与 ECharts 的取舍

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：D3、ECharts、可视化、定制、开发效率
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 D3 和 ECharts 在可视化项目中的适用场景。

**参考答案**：

本质差异是抽象层级：ECharts 是配置驱动的高层图表库，D3 是数据驱动文档的底层工具集。

| 维度 | ECharts | D3 |
|------|---------|-----|
| 使用方式 | 声明 option 出图 | 自己绑定数据、算比例尺、操作图形 |
| 开发效率 | 标准图表小时级 | 同样的图表可能天级 |
| 定制上限 | 受 schema 约束（custom series 可扩展） | 几乎无上限，任意视觉形式 |
| 内置能力 | 交互、动画、导出、无障碍开箱即用 | 交互和动画要自己拼 d3-zoom/d3-transition |
| 学习成本 | 低 | 高（数据绑定、比例尺、join 模式） |
| 维护成本 | 社区维护 | 自定义代码自己扛 |

取舍建议：

- 常规 BI 报表、大屏、管理后台：ECharts，没有理由用 D3。
- 叙事可视化、新颖图形（弦图、定制力导图、定制地理投影）、精细动画编排：D3。
- 中间地带先试 ECharts 的 custom series 和 graphic 组件，覆盖不了的再下沉 D3。
- 混合模式：D3 负责计算（比例尺、布局、路径生成），React/Vue 负责渲染 DOM，避免 D3 直接操作框架管理的 DOM 引发冲突。
- 决策时把团队能力和后续维护人考虑进去：D3 写的图表换个人很难接手。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：ECharts、D3 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 用 D3 实现标准柱状图/折线图：把 ECharts 两小时的工作做成两周，后续改需求还要继续付 D3 的学习税。
- 在 React 中让 D3 直接 append/remove DOM：与虚拟 DOM 冲突，状态一更新两边互相覆盖，应让 D3 只做计算或在 ref 隔离区内独占渲染。
- 低估 ECharts 的扩展能力：很多"以为只能 D3 做"的需求用 custom series 加 graphic 就能实现，换库前先验证扩展机制。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> ECharts；D3；ECharts 开发效率高，D3 可控性强；复杂交互和自定义布局用 D3；常规 BI 报表用 ECharts。同时要避免简单图表用 D3 过度开发。

---

<a id="FB-34-PE-P-023"></a>
### FB-34-PE-P-023：可视化大屏的渲染性能优化

**题型**：性能优化题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：大屏、可视化、性能、Canvas、WebGL、动画
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明数据可视化大屏的性能优化方案。

**参考答案**：

大屏的特殊性：固定超高分辨率（常见 3×3 拼接）、7×24 无人值守运行、同屏十几个图表、硬件往往是弱 GPU 一体机。优化围绕这四个约束展开：

1. 帧调度统一：
   - 所有图表的动画和数据刷新收拢到同一个 rAF 循环，按优先级错峰更新，避免十几个 setInterval 各自触发造成帧尖峰叠加。
   - 给每个图表设更新频率预算：实时曲线 1-4Hz 足够，没必要按 60fps 刷数据。

2. 渲染层：
   - 图表主体用 Canvas/WebGL 渲染器（ECharts 默认 Canvas，3D/海量点用 ECharts GL 或 deck.gl）。
   - 静态底图、装饰边框、标题栏一次性渲染或直接用 DOM/CSS 实现，不参与每帧重绘。
   - WebGL 场景合并 draw call、用 instancing；Canvas 场景分层加离屏缓存。

3. 画质档位：
   - 定义高/中/低三档：阴影、模糊、发光、3D 特效、动画数量逐级裁剪；启动时按设备 GPU 能力自动选档，并支持远程下发开关。

4. 长时间运行的稳定性：
   - 图表实例、定时器、WebSocket 监听随页面销毁全部 dispose；数据用滑动窗口封顶。
   - 定时上报 FPS、JS 堆内存、WebGL 上下文状态；内存持续上涨时自动刷新页面兜底。

5. 数据链路：服务端预聚合、增量推送；单图表更新失败不影响整屏（错误边界加图表级重试）。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：使用 Canvas/WebGL 渲染大量元素、数据采样和聚合 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每个图表各自跑定时器刷新：十几个图表调度相位叠加，周期性全员掉帧，应收拢到统一渲染循环并错峰。
- 不做内存防线：setInterval、图表实例、事件监听不随页面销毁释放，无人值守大屏跑一夜内存翻倍、帧率腰斩。
- 画质不做档位：在展厅 4K 工作站上调的特效全开，部署到工控一体机上直接个位数帧率，没有档位和远程降级开关只能现场改代码。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 使用 Canvas/WebGL 渲染大量元素；数据采样和聚合；动画使用 requestAnimationFrame；静态区域使用缓存位图；WebSocket 数据批量更新；分层渲染与脏矩形优化。同时要避免大量 DOM 图表。

---

<a id="FB-34-SC-A-012"></a>
### FB-34-SC-A-012：如何实现图表的响应式布局

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：响应式、图表、ResizeObserver、重绘、自适应
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明图表组件如何适应容器尺寸变化。

**参考答案**：

核心是"容器驱动加有节制的重绘"：

1. 监听容器而非窗口：用 ResizeObserver 监听图表容器，侧边栏折叠、栅格变化、弹窗拉伸都能感知；window.resize 只能兜住整窗变化。

```js
const ro = new ResizeObserver(debounce((entries) => {
  const { width, height } = entries[0].contentRect;
  if (width === 0 || height === 0) return; // 容器隐藏时跳过
  chart.resize();
}, 100));
ro.observe(container);
```

2. 节流合帧：拖动窗口时 resize 事件密集触发，必须防抖或节流到帧级，避免一帧内多次重算布局。
3. 委托给图表库：ECharts 调 chart.resize()，它会重算布局并按 DPR 重建画布；自研 Canvas 图表要重置 canvas.width/height、重新 setTransform(dpr) 后再重绘；SVG 图表优先用 viewBox 加 preserveAspectRatio 让浏览器自动缩放。
4. 尺寸为 0 保护：容器 display:none 时拿到 0×0，直接 resize 会把图表缩没，再次显示就是空白。
5. 断点降级：宽度小于阈值时隐藏次要轴标签、图例换行或收起、数据标签抽样显示——小屏要"少画"而不是"等比缩小"。
6. 纵横比策略：地图、散点图类保持 aspect-ratio 防止变形；表格型图表允许自由拉伸。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：监听容器 resize、防抖/节流触发图表 resize 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只监听 window.resize：布局内任何非窗口的尺寸变化（折叠面板、栅格调整）都感知不到，图表错位或留白。
- resize 回调不做防抖：拖拽窗口边缘时每秒触发几十次全量重绘，主线程被占满，页面越拖越卡。
- 不处理容器隐藏场景：display:none 下按 0×0 完成 resize，容器重新显示后图表空白，必须对 0 尺寸短路并在显示时补一次 resize。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 监听容器 resize；防抖/节流触发图表 resize；图表库提供 resize API；移动端适配；保持比例或重新计算布局。同时要避免只监听 window resize。

---

<a id="FB-34-CO-A-017"></a>
### FB-34-CO-A-017：什么是数据可视化中的视觉编码

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：视觉编码、位置、颜色、大小、形状、通道
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释视觉编码的概念及常用视觉通道。

**参考答案**：

视觉编码（Visual Encoding）是把数据字段映射到图形元素视觉通道的过程：mark（点/线/面）决定"用什么图形"，channel（位置/长度/颜色/大小/形状）决定"数据写在哪里"。

常用通道及感知精度排序（Cleveland & McGill 实验结论）：

位置（共同基线上）> 长度 > 角度/斜率 > 面积 > 颜色深浅 > 颜色色相 > 形状

设计原则：

- 定量数据优先用位置和长度（柱状图、散点图），避免用面积和颜色表达精确数值。
- 分类数据用色相和形状；顺序数据用同一色相的明度渐变；发散数据用双色阶。
- 单图有效通道控制在 3-4 个：x、y 之外再加颜色和大小，要确认读者真能解码；气泡图就是 x/y/size/color 四通道的典型，且气泡面积必须随数值线性增长（半径取平方根），否则二次方夸大差异。
- 通道语义要与数据类型匹配：无序分类不能用大小或位置编码，会强加不存在的次序。
- 颜色不是唯一通道：叠加线型、形状或直接标注，兼顾色盲用户。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：视觉编码、常用通道 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 用色相表达数值大小：人眼无法从红橙黄绿看出顺序，顺序数据应使用明度/饱和度渐变。
- 面积按半径线性映射：数值 4 倍的圆画成半径 4 倍，视觉面积差了 16 倍，半径必须开平方。
- 通道堆叠过多：x/y/大小/颜色/形状/纹理同时上，读者无法解码，信息密度反而下降，应拆成多视图联动。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 视觉编码；常用通道；选择原则；避免同时用过多通道导致混乱；颜色注意色盲友好。同时要避免用颜色表示数量大小。

---

<a id="FB-34-SC-P-022"></a>
### FB-34-SC-P-022：如何设计交互式地图应用

**题型**：场景设计题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：地图、GIS、Marker、聚合、性能
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个支持大量 marker 和交互的地图应用。

**参考答案**：

按层设计：

1. 底图选型：
   - 轻量交互地图用 Leaflet；需要矢量瓦片、样式定制、3D 楼块用 MapLibre GL/Mapbox GL；国内业务用高德/百度（注意坐标系与审图合规）。
   - 底图与业务数据分层：栅格瓦片做底图，矢量瓦片或 WebGL 图层承载业务要素。

2. 坐标系统一（国内项目头号坑）：
   - GPS 原始数据是 WGS84，高德/腾讯用 GCJ-02，百度用 BD-09；入库和渲染前必须统一纠偏，否则点位整体偏移数百米。

3. 海量 Marker：
   - 聚合：supercluster 按缩放级别聚合点簇，点击展开。
   - 视口裁剪：只请求和渲染当前 bbox 内的要素。
   - 十万级以上放弃 DOM marker，换 Canvas 图层或 deck.gl 的 ScatterplotLayer/IconLayer。
   - 按 zoom 分级切换表达：小级别用热力图/聚合，大级别显示单个 marker（LOD）。

4. 交互：
   - 点击拾取用图层自带的 queryRenderedFeatures（矢量瓦片）或空间索引（自研图层）；info window 单例复用，避免每次新建 DOM。
   - hover 高亮用要素状态（feature-state）而不是重新渲染图层。

5. 性能与可用性：瓦片本地缓存、GeoJSON 转 TopoJSON/MVT 减体积、按需分片加载、弱网降级为简化几何。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：地图库选择、Marker 聚合 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 上万个 DOM marker 直接上图：每个 marker 一个绝对定位 div，拖动缩放时集体重排，页面卡死；必须聚合或换 Canvas/WebGL 图层。
- 坐标系不纠偏：WGS84 的 GPS 轨迹直接画到高德底图上，整体偏移几百米，被当成"数据错误"排查半天。
- 一次性加载全国精细数据：几十 MB 的 GeoJSON 首屏全量加载解析，内存和首帧直接爆炸，应按视口和 zoom 分片加载不同精度的数据。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 地图库选择；Marker 聚合；视口裁剪；数据分层；事件处理；离线缓存地图瓦片。同时要避免直接渲染上万 DOM marker。

---

<a id="FB-34-PE-A-014"></a>
### FB-34-PE-A-014：动画性能优化在可视化中的实践

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：动画、可视化、requestAnimationFrame、GPU、性能
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明可视化动画的性能优化方法。

**参考答案**：

1. 调度：动画一律用 requestAnimationFrame 驱动，与显示器刷新对齐；setInterval/setTimeout 不同步刷新率且后台标签页不暂停，既掉帧又耗电。可视化库内部的补间（d3-transition、ECharts 动画）本质也是 rAF。

2. 让动画走合成线程：
   - DOM/SVG 动画只动 transform 和 opacity，这两个属性不触发 layout/paint，可由合成器线程处理。
   - 对 width/height/left/top 做补间会每帧触发重排重绘，是 DOM 动画卡顿的第一来源。
   - 适量使用 will-change 提升合成层，但层过多反而增加显存和合成成本。

3. 避免强制同步布局：动画回调里交替写样式和读布局（改完 width 立刻 getBoundingClientRect）会强制浏览器每帧同步重排（layout thrashing），应先集中读、再集中写。

4. 大规模元素动画：数百个以上元素同时动，DOM/SVG 天然劣势，迁移到 Canvas/WebGL，用统一 rAF 循环驱动补间，绘制只发生在 rAF 内。

5. 动画治理：
   - 数据高频变化时打断或合并补间，防止动画队列堆积（ECharts 高频更新应关动画）。
   - 遵循 prefers-reduced-motion，为前庭敏感用户提供关闭动画的选项。
   - 用 Performance 面板的 FPS 与帧时验证，掉帧先查长任务再查绘制。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：使用 requestAnimationFrame 对齐刷新率、优先用 transform/opacity 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 用 setInterval(fn, 16) 驱动动画：与刷新率不同步产生周期性掉帧，切后台还空转耗电，应用 requestAnimationFrame。
- 动画里交替读写布局属性：每帧触发强制同步布局，帧时从 2ms 飙到 20ms，典型反例是先改 style 再立刻 getBoundingClientRect。
- 对 width/height/left/top 做补间：每帧重排重绘，同屏几十个元素动画就把主线程打满，应改成 transform/opacity 走合成线程。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 使用 requestAnimationFrame 对齐刷新率；优先用 transform/opacity；避免布局属性动画；减少同时动画元素；使用 FLIP 技术；复杂动画用 Canvas/WebGL。同时要避免用 setInterval 驱动动画。

---

<a id="FB-34-CO-P-025"></a>
### FB-34-CO-P-025：颜色与主题系统在可视化中的设计

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：颜色、主题、可视化、色板、暗色模式
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明可视化组件库的颜色与主题系统设计。

**参考答案**：

1. Token 分层：
   - 基础层：原始色板（如 blue-1 到 blue-10）。
   - 语义层：主色、成功/警告/错误、文本层级、背景层级、边框，全部引用基础层。
   - 组件层：图表轴、网格线、图例、tooltip 引用语义层。
   三层通过 CSS variables 加同名 JS 主题对象双份输出，让 DOM 组件和 Canvas/WebGL 渲染共用同一份 token。

2. 三类数据色板分别设计：
   - 分类色板：8-10 个高区分度色相（参考 Okabe-Ito），超出用分组或"其他"合并，不要无限循环取色。
   - 顺序色板：单色相明度渐变或 viridis 类感知均匀色阶。
   - 发散色板：双色相向中性色收敛，中点要语义明确（如 0、平均值）。

3. 暗色模式不是反色：背景、网格线、文本对比度要按暗色重新标定；图表颜色在暗底下要提高明度、降低饱和；invert 会把品牌色和状态色语义全部打乱。

4. 无障碍内建：分类色板过色盲模拟器验证；图形元素与背景对比度不低于 3:1；颜色不单独承载信息。

5. 运行时切换：token 挂在 :root 或 [data-theme] 上，切换时 DOM 部分靠 CSS 变量自动更新，Canvas 图表监听主题事件重建样式并重绘。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：定义语义化颜色、提供分类色板和连续色板 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 颜色值散落在图表代码里硬编码：换肤靠全局搜索替换，必然漏改，且无法支持运行时切换主题。
- 暗色模式直接 invert 或简单加深背景：图表配色在暗底下对比度不达标、状态色语义混乱，必须单独标定暗色 token。
- 分类色板超量循环：十几个分类循环复用 10 色色板，相邻类别颜色不可区分，应合并小类或改用分组/图案辅助。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 定义语义化颜色；提供分类色板和连续色板；支持暗色/亮色主题切换；色盲友好；主题通过 token 或 CSS 变量实现。同时要避免颜色硬编码。

---

<a id="FB-34-SC-A-013"></a>
### FB-34-SC-A-013：如何导出图表为图片/PDF

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：图表、导出、Canvas、SVG、图片、PDF
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计前端图表导出功能。

**参考答案**：

前端导出三条路：

1. Canvas 图表：优先 toBlob（异步、内存友好），toDataURL 仅用于小图；导出前新建离屏画布，先铺背景色再 drawImage 合成，否则透明底 PNG 贴到深色文档里文字"消失"；按 scale 2-3 倍放大画布保证打印清晰度。ECharts 直接用 chart.getDataURL({ pixelRatio: 2, backgroundColor: '#fff' })。

2. SVG 图表：XMLSerializer 序列化，先内联所有计算样式和外部资源，再直接下载 .svg，或经 Image 加 canvas 栅格化为 PNG。样式表、webfont、外部图片不内联就会导出残图。

3. 服务端导出（批量、定时报表、PDF）：
   - Puppeteer/Playwright 无头浏览器复用前端同一套渲染代码截图，保证像素级一致。
   - 等待网络空闲加图表渲染完成事件（ECharts 的 finished）再截图，否则截到空白或动画中间帧。
   - PDF：截图进 jsPDF，或服务端用 Puppeteer printToPDF；多页报表建议服务端队列异步生成后推送下载链接。

跨域注意：画布内 drawImage 过未授权跨域图片后画布被污染，toBlob 直接抛 SecurityError——图片要加 crossOrigin 且服务端返回 CORS 头，或走同源代理。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Canvas 用 toDataURL/toBlob、SVG 序列化为 data URL 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 导出图透明底：Canvas 默认透明背景，PNG 嵌进深色 PPT/PDF 后深色文字全看不见，导出前必须先铺底。
- SVG 序列化前不内联样式和资源：外部 CSS、字体、图片在导出文件里全部失效，得到一张残图。
- 服务端截图不等渲染完成：页面 load 即截图，截到白屏或动画中间帧，应等 networkidle 加图表 finished 事件。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> Canvas 用 toDataURL/toBlob；SVG 序列化为 data URL；服务端渲染；PDF；处理高清屏；注意跨域图片资源。同时要避免导出模糊。

---

<a id="FB-34-CO-A-018"></a>
### FB-34-CO-A-018：可视化中的数据更新策略

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：数据更新、图表、增量、动画、性能
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明图表数据更新时的优化策略。

**参考答案**：

按更新频率分三档策略：

1. 低频全量（分钟级以上）：直接整体替换数据即可，走库的合并更新（ECharts setOption 默认 merge 模式），代价可忽略。

2. 中频增量（秒级）：
   - 只传变化字段，保持 option 引用稳定；series 配固定 id，避免按索引匹配错位导致重建。
   - 数据 diff 在数据层算好（增删改的 key 集合），渲染层走最小更新；D3 场景用带 key 的 join 做 enter/update/exit。
   - 保留交互状态：图例选中、缩放区间、tooltip 钉住在更新后应有明确的恢复策略。

3. 高频流式（每秒多次）：
   - 消息缓冲合帧：WebSocket 数据先进缓冲区，rAF 里批量提交；ECharts 流数据用 appendData 避免全量重算。
   - 关闭或缩短动画：动画时长超过更新间隔会无限堆积。
   - 滑动窗口封顶数据量；聚合/抽稀在 Worker 里做。

通用原则：数据到渲染之间加一层更新调度器，所有来源（接口返回、推送、用户交互）都汇入调度器按帧结算，避免一个数据源一条渲染路径的混乱状态。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：增量更新、避免每次都 setOption 全量更新 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 数据一变就 dispose 重建图表实例：动画中断、交互状态全丢，还制造内存抖动，应走库的增量更新机制。
- 高频更新还开着默认动画：更新间隔 200ms、动画时长 300ms，补间队列越堆越长，图表越来越卡，高频场景必须关动画或缩短时长。
- 每次 setOption 传深拷贝的全新 option：引用全变导致 diff 失效、series 重建，应只修改变化字段并保持引用稳定。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 增量更新；避免每次都 setOption 全量更新；使用 diff 算法最小化 DOM/Canvas 重绘；动画过渡；大数据更新用 Web Worker。同时要避免每次数据变化都销毁重绘。

---

<a id="FB-34-SD-R-029"></a>
### FB-34-SD-R-029：设计一个可视化搭建平台

**题型**：系统设计题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：34 可视化与图形
**标签**：可视化、搭建、低代码、DSL、组件
**出现频率**：低频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个支持拖拽配置生成看板的可视化搭建平台。

**参考答案**：

核心架构决策：

1. DSL 设计（平台的根基）：
   - 页面即组件树 JSON：{ type, props, style, dataSource, events, children }，纯数据可序列化、可 diff、可版本化。
   - DSL 只描述"是什么"，不引用任何组件实现；渲染时由渲染器按 type 从物料注册表查实现实例化。
   - Schema 版本号内嵌，升级时配迁移函数，保证历史看板可打开。

2. 编辑器：
   - 画布支持自由布局加栅格两种模式、吸附对齐、多选编组；操作全部走 command 模式（do/undo/redo），单一状态树，天然支持撤销重做与协同。
   - 属性面板由物料声明的 setter Schema 驱动，新增物料不用改编辑器。

3. 物料体系：
   - 物料协议：统一的 props、数据输入、事件输出契约，加远程加载规范（UMD/ESM 包与 manifest）。
   - 图表物料基于同一渲染引擎封装；业务方可按协议开发自定义物料、独立发版，平台不感知。

4. 数据绑定：数据源抽象（API/静态 JSON/SQL 数据集）加字段映射加过滤器/联动参数；图表订阅数据源，联动通过全局筛选上下文传播，依赖图防循环。

5. 渲染与发布：渲染器与编辑器画布同构（预览即运行）；发布链路含版本管理、灰度、页面/字段级权限、埋点与性能监控。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：画布与组件树、组件库 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- DSL 里塞组件实现或函数：无法序列化和跨端渲染，存储、diff、版本管理全部做不了，DSL 必须是纯数据。
- 画布状态散落在 DOM 和闭包：撤销重做、保存草稿实现不了，应用单一状态树加 command 模式管理所有编辑操作。
- 物料和平台同仓库强耦合：业务方加一个图表要等平台发版，应定义物料协议支持独立包远程加载。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 画布与组件树；组件库；数据绑定；主题与样式；渲染引擎；预览与发布。同时要避免DSL 与组件实现强耦合。

---

<a id="FB-34-PE-P-024"></a>
### FB-34-PE-P-024：Canvas 高清屏渲染优化

**题型**：性能优化题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：Canvas、DPR、高清屏、模糊、Retina
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Canvas 在 Retina 屏上模糊的原因和解决方案。

**参考答案**：

模糊的原因：canvas 有两个尺寸——位图缓冲区尺寸（width/height 属性，默认 300×150）和 CSS 显示尺寸。devicePixelRatio 为 2 的屏幕上 1 个 CSS 像素对应 2×2 个物理像素，若缓冲区仍按 CSS 尺寸创建，浏览器只能把位图拉伸放大，线条文字全部发虚。

标准修复：

```js
function setupHiDPICanvas(canvas, cssWidth, cssHeight) {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.round(cssWidth * dpr);   // 缓冲区按物理像素
  canvas.height = Math.round(cssHeight * dpr);
  canvas.style.width = cssWidth + 'px';        // 显示尺寸仍是 CSS 像素
  canvas.style.height = cssHeight + 'px';
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);      // 之后绘制仍用 CSS 坐标系
  return ctx;
}
```

进阶注意：

- 重设 canvas.width 会清空整个上下文状态（包括 transform），resize 后必须重新 setTransform，否则图形整体缩小 dpr 倍。
- DPR 会变：跨屏拖动、系统缩放、浏览器 zoom 都会改变 devicePixelRatio，可用 matchMedia(`(resolution: ${dpr}dppx)`) 监听并重建。
- 性能封顶：DPR 为 3 时像素量是 9 倍，大画布可能爆显存、帧率下降，可按 Math.min(dpr, 2) 封顶，或按设备性能动态降档。
- 离屏 canvas、命中检测坐标、getBoundingClientRect 换算都要在同一坐标系约定下处理，否则高清修好了、交互偏了。
- 细线发虚还可用 0.5 像素对齐修正，或按需关闭 imageSmoothingEnabled。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：原因、设置 canvas width/height 为 DPR 倍 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只设置 canvas.style 宽高：缓冲区仍是默认 300×150，浏览器拉伸显示，所有内容发虚，这是最高频的错误。
- resize 后忘记重设 transform：canvas.width 赋值会重置上下文，之前 scale 的 dpr 丢失，图形缩成原来的几分之一。
- 无脑按设备 DPR 放大：DPR 为 3 的移动端配大画布，像素量 9 倍直接拖垮 GPU，应按场景封顶或动态降档。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 原因；设置 canvas width/height 为 DPR 倍；CSS 设置为原始尺寸；context.scale(dpr, dpr)；使用 devicePixelRatio 动态计算。同时要避免只设置 CSS 尺寸。

---

<a id="FB-34-CO-B-010"></a>
### FB-34-CO-B-010：什么是图表的可访问性

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：可视化、a11y、可访问性、ARIA、键盘
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明如何让图表对屏幕阅读器和键盘用户友好。

**参考答案**：

图表可访问性，是让"看不见、看不清、用不了鼠标"的用户都能获取图表信息。四类手段：

1. 语义化替代：
   - 图表容器给 role="img" 加 aria-label，概述图表主题与结论（不是只写"柱状图"，而是"2024 年各季度销售额，Q3 最高"）。
   - 提供 visually-hidden 的数据表格或"查看数据"入口，屏幕阅读器可逐行朗读。
   - Canvas 图表没有 DOM 结构，这一层必须人工补齐。

2. 键盘可达：图例开关、数据点、下钻、tooltip 触发全部支持 Tab 聚焦和 Enter/方向键操作，焦点样式可见。

3. 不依赖单一颜色通道：系列区分叠加线型/形状/图案/直接标注；涨跌除红绿外给 +/- 符号；图形与背景对比度不低于 3:1，文本不低于 4.5:1。

4. 动态内容通报：数据刷新、筛选结果通过 aria-live 区域通知读屏；动画遵循 prefers-reduced-motion。

落地建议：ECharts 开启内置 aria 选项可自动生成描述；自研图表把"数据表、aria-label、键盘交互"作为验收清单的固定三项。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：提供文本摘要和数据表格替代、ARIA 标签描述图表类型和关键数据 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- Canvas 图表零替代内容：屏幕阅读器读到的只是空白画布，至少要给 aria-label 摘要和隐藏数据表。
- 只用颜色区分系列：红绿色盲用户无法分辨，应叠加线型、形状或直接标注。
- 交互只绑 hover：tooltip、下钻只能鼠标触发，键盘和触屏用户拿不到任何数据细节。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 提供文本摘要和数据表格替代；ARIA 标签描述图表类型和关键数据；键盘可操作；颜色不是唯一信息通道；高对比度主题。同时要避免图表纯视觉无文本。

---

<a id="FB-34-SC-A-014"></a>
### FB-34-SC-A-014：可视化项目中的数据格式设计

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：数据格式、图表、标准、维度、指标
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一种通用的图表数据接口格式。

**参考答案**：

目标是"一份数据，任意图表可消费"：

1. 维度/度量模型：字段分维度（日期、类目、地区，决定分组与轴）和度量（数值，决定长度/高度/颜色），并标注类型（time/category/number/geo），比例尺类型靠它自动推导。

2. 标准结构（列式 dataset，参考 ECharts dataset）：

```json
{
  "dimensions": [
    { "name": "date", "type": "time" },
    { "name": "channel", "type": "category" },
    { "name": "sales", "type": "number", "unit": "万元", "precision": 1 }
  ],
  "source": [
    ["2024-01", "线上", 120.5],
    ["2024-01", "线下", 80.0]
  ]
}
```

列式比对象数组节省体积（字段名不重复），也便于 Worker 间结构化传输。

3. 元数据随数据走：单位、小数位、千分位、枚举映射、空值约定（null 断开/补 0/跳过）都写在 schema 里，格式化逻辑收拢到一处。

4. 转换层：业务接口数据到标准 dataset 的 adapter 写成纯函数，单测覆盖；图表组件只认标准格式，不直接消费业务 DTO。

5. 演进：schema 带版本号，破坏性变更走迁移函数；派生指标（同比/环比）在数据层声明计算规则，不让每个图表各算一遍。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：区分维度与指标、标准格式 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每种图表一套数据格式：接新图表就写一遍胶水转换，数据层无法复用，应统一到 dataset 抽象。
- 维度度量不区分类型：把"月份"字符串丢给数值轴、把度量当类目分组，比例尺推导全错，图表静默渲染出错误结果。
- 元数据缺失：单位、小数位、空值约定没有统一定义，千分位/百分比格式化散落在各组件里互相打架。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 区分维度与指标；标准格式；支持行/列两种组织方式；元数据；转换层。同时要避免每个图表自定义格式。

---

<a id="FB-34-PE-A-015"></a>
### FB-34-PE-A-015：WebGL 在可视化中的使用时机

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：WebGL、GPU、海量数据、Three.js、Deck.gl
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明何时应该引入 WebGL 做可视化。

**参考答案**：

引入 WebGL 的明确信号：

- 同屏动态图元超过 Canvas 2D 舒适区（数万以上）：十万级散点、轨迹、粒子。
- 真正的 3D 需求：模型展示、数字孪生、3D 柱状/曲面。
- 需要 GPU 并行的视觉计算：核密度热力、图像滤镜、体渲染。
- 每帧都要更新大量顶点，如实时流数据的全量重绘。

不该引入的场景：标准业务图表、以文本/DOM 交互为主的界面、可访问性要求高的报表——这些 Canvas/SVG 做得更好且更便宜。

落地方式（不要裸写 WebGL）：

- 3D 场景：Three.js（生态最全）、Babylon.js。
- 地理/大数据图层：deck.gl、luma.gl。
- 2D 高性能：PixiJS、regl。
- ECharts 体系内：ECharts GL、large 模式散点。

引入前的 checklist：

- 用真实数据在目标最低配设备上做 POC 压测，确认 Canvas 确实不够。
- 评估包体积增量（Three.js 压缩后约 600KB）和团队维护能力。
- 设计降级路径：webgl 上下文创建失败、webglcontextlost 重建、低端设备自动切 Canvas。
- 确认交互方案：WebGL 没有 DOM 事件，拾取要用 GPU picking 或空间索引。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：数据量巨大、复杂 3D 场景 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 几千个点的图表就上 WebGL：Canvas 2D 完全胜任，引入后白添着色器调试、拾取实现和显存管理成本。
- 不处理上下文丢失：GPU 资源紧张时浏览器回收 WebGL 上下文，不监听 webglcontextlost/webglcontextrestored 重建资源，用户看到的就是永久黑屏。
- 只在高端开发机验证：桌面独显跑 60fps 不代表移动端集显能跑，必须在目标最低配真机上做性能基准并准备降级开关。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 数据量巨大；复杂 3D 场景；需要高级渲染效果；库选择；代价。同时要避免小数据量也上 WebGL。

---

<a id="FB-34-CO-P-026"></a>
### FB-34-CO-P-026：可视化中的坐标系与投影

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：坐标系、投影、地理、极坐标、笛卡尔
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释常见坐标系及在可视化中的应用。

**参考答案**：

1. 笛卡尔坐标系：折线、柱状、散点的主力。注意 y 轴基线（柱状图必须从 0 起）、对数轴要显著标注、双轴要说明两个量纲的关系。

2. 极坐标系：饼图、雷达图、玫瑰图、极坐标柱状。角度是低精度通道，饼图分类超过 5-7 个就该换条形图；雷达图适合多指标轮廓对比，不适合精确读数。

3. 地理投影（把球面展平到平面必然有变形，选投影就是选牺牲什么）：
   - 墨卡托：保角、方向正确，是航海与瓦片地图标准（Web Mercator 是互联网地图事实标准），但高纬度面积严重夸大——格陵兰看着和非洲一样大，实际只有约 1/14。
   - 等积投影（Albers、Equal Earth 等）：面积真实，适合按区域统计着色的分级统计图（choropleth）；中国全图常用 Albers。
   - 选择原则：导航/瓦片用墨卡托，面积对比用等积。

4. 其他坐标系：平行坐标（多维数据）、树图/桑基的层级布局也算广义坐标映射。

5. 防误导：坐标变换（截断、对数、投影）都要在轴、图例或注释中显式声明，读者默认按线性、等距、等面积理解。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：笛卡尔坐标系、极坐标系 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 分级统计地图默认用墨卡托：高纬度国家面积被夸大数倍，按面积解读数据直接失真，应换等积投影。
- 饼图塞十几个分类：角度通道辨识精度最低，超过 5-7 类后读者无法比较，应改条形图。
- 对数轴/截断轴不标注：读者按线性轴理解，对数值差异产生数量级误判，轴变换必须显著声明。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 笛卡尔坐标系；极坐标系；地理投影；选择合适的坐标系减少误导；注意投影带来的面积/距离变形。同时要避免误导性坐标轴。

---

<a id="FB-34-SC-P-023"></a>
### FB-34-SC-P-023：如何设计可视化组件的测试策略

**题型**：场景设计题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：34 可视化与图形
**标签**：可视化、测试、截图、回归、交互
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明图表组件如何测试。

**参考答案**：

按测试金字塔组织，可视化特有的重点是"渲染结果"与"性能"两层：

1. 单元测试（量最大）：
   - 纯函数全部可测：比例尺映射、数据聚合/抽稀、坐标转换、格式化、颜色插值。
   - 边界输入固定覆盖：空数组、单点、全相同值、极值、NaN/Infinity、重复时间戳、乱序数据。

2. 组件测试：Testing Library 模拟 props 变化、图例点击、tooltip 触发、resize；断言事件回调与容器状态而非内部实现。

3. 视觉回归（可视化特有、不可替代）：
   - Storybook 沉淀每个图表的 story（含边界数据），Playwright/Chromatic 截图对比。
   - 环境必须钉死：固定字体、时区、语言、DPR 为 1、固定随机种子、动画冻结（跳过 transition 直出终帧），在容器内跑，否则基线天天误报。
   - 像素对比允许小阈值（抗锯齿差异），结构差异必须人工确认。

4. 性能基准：大数据场景固定脚本测首帧耗时、交互帧率、内存峰值，CI 设阈值（如首帧回归超 20% 报警），Playwright trace 留档。

5. 端到端：关键链路（筛选联动、导出、下钻）跑真实浏览器。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：单元测试、视觉回归 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只测数据函数不测渲染：比例尺单测全绿，但颜色映射配错、坐标轴方向画反照样上线，必须有像素级视觉回归兜底。
- 截图环境不固定：不同机器的字体渲染、抗锯齿、DPR 差异让基线天天红，团队进而无视所有视觉告警，等于没测。
- 不测退化数据：null、单点、全零数据在生产环境抛错白屏，这些恰恰是单测成本最低、收益最高的用例。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 单元测试；视觉回归；交互测试；数据边界；性能测试。同时要避免只测数据不测渲染。

---

<a id="FB-34-CP-R-031"></a>
### FB-34-CP-R-031：可视化系统的性能与体验平衡

**题型**：综合开放题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：34 可视化与图形
**标签**：可视化、性能、体验、精度、交互
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明如何在海量数据可视化中平衡性能和交互体验。

**参考答案**：

核心原则：交互流畅是硬约束，数据精度是可伸缩变量。用户无法容忍卡顿，但通常分不清"10 万个点"和"聚合后的 1 万个点"。

1. 概览优先，按需下钻（Shneiderman 咒语：Overview first, zoom and filter, then details-on-demand）：
   - 默认视图只加载聚合数据，缩放/刷选到局部后再请求明细。
   - 数据按精度建金字塔（LOD），zoom 级别决定用哪一层。

2. 渐进式渲染（progressive rendering）：
   - 分块渲染，先出整体轮廓再补细节（ECharts 的 progressive/progressiveThreshold 就是按每帧预算分批绘制）。
   - 首帧预算内只画聚合层，空闲帧再增强细节。

3. 交互期间主动降级：
   - 缩放/平移手势进行中用低精度数据加简化的图形（去阴影、去标签），手势结束静止后再渲染高精度版，类似地图拖动时的简化渲染。
   - 保证手势期间帧率高于 30fps，宁可糊不可卡。

4. 聚合必须保关键特征：监控、告警场景聚合要保留 max/min/异常点，均值聚合会把尖峰抹平——精度可以让，信号不能丢。

5. 感知性能管理：骨架屏、局部 loading、渐进动画过渡掩盖加载；任何降级都要有可见标识（"当前为聚合视图，共聚合 120 万条"），避免用户基于失真数据决策。

6. 制度保障：给每类图表定性能预算（数据量上限、帧率下限、内存上限），CI 性能基准加线上 FPS 监控，超预算自动降级而不是硬扛。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：数据聚合降低精度换取性能、缩放时动态加载细节 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 坚持"所见即全量"：一次渲染完整精度数据，首屏 10 秒起步、交互全卡，应默认聚合概览、下钻取明细。
- 聚合策略一刀切：监控数据用均值聚合把告警尖峰抹平，精度可以牺牲，关键统计量（max/min/异常）必须保留。
- 静默降级无标识：自动抽稀后不告诉用户当前是聚合视图，用户拿着失真的图做决策，必须显式标注精度状态。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 数据聚合降低精度换取性能；缩放时动态加载细节；交互响应优先于全精度；分层展示；使用 progressive rendering。同时要避免追求全精度导致卡顿。

---

<a id="FB-34-CO-A-019"></a>
### FB-34-CO-A-019：什么是图表中的视觉欺骗

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：视觉欺骗、坐标轴、比例、数据伦理
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请举例说明常见图表视觉欺骗及如何避免。

**参考答案**：

常见视觉欺骗手法及原理：

1. 截断 Y 轴：柱状图 y 轴从 80 起，1% 的差距被放大成几倍的视觉长度差。柱状图依赖长度编码，基线必须为 0；折线图看趋势可不从 0 起，但应标注。
2. 双 Y 轴滥用：两条没有量纲关系的曲线，调整各自轴范围可任意制造"相关"或"背离"的假象。
3. 3D 图表：透视使前排柱/扇区显大，比例失真；3D 只应服务于真正的三维数据。
4. 面积/半径错配：气泡按半径线性映射数值，面积差变成数值差的平方。
5. 选择性时间窗与样本：只展示有利区间，或调整坐标范围隐藏波动。
6. 彩虹色阶与虚假边界：连续数据用彩虹色会在色相跳变处制造不存在的"分组边界"。
7. 饼图误导：3D 饼图、爆炸式扇区、过多分类都在干扰角度比较。

防御手段（团队可落成 checklist）：

- 长度类图表强制零基线；轴变换（对数、截断）必须标注。
- 双轴必须说明两个指标的关联与轴范围选择理由。
- 面积编码半径开平方；连续数据用感知均匀色阶。
- 图表评审时问一句："坐标轴、颜色、投影换种选择，结论会不会变？"会变的设计就是高风险设计。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：截断 Y 轴夸大差异、饼图角度和面积误导 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 为"突出增长"把柱状图截断到非零基线：长度编码的图表基线不为 0 就是欺骗，汇报材料里这是重灾区。
- 双 Y 轴随意组合：没有因果关系的两条曲线通过调轴范围制造强相关的视觉效果，必须说明轴选择的理由。
- 用 3D 饼图/柱图做商务汇报：透视让前排元素显大，数据比例失真，3D 只应服务真正的三维数据。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 截断 Y 轴夸大差异；饼图角度和面积误导；双 Y 轴随意组合；颜色饱和误导重要性；避免。同时要避免为突出效果截断坐标轴。

---

<a id="FB-34-PE-A-016"></a>
### FB-34-PE-A-016：3D 可视化性能优化

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：3D、WebGL、LOD、纹理、性能
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 WebGL 3D 场景的优化手段。

**参考答案**：

按"少画、少算、少传"三类组织：

1. 少画（降低绘制压力）：
   - 视锥体裁剪（three.js 默认做，自研引擎要自己实现 frustum culling）加遮挡裁剪。
   - LOD：按相机距离切换模型精度，远处低模近处高模（THREE.LOD）。
   - 合并 draw call：静态几何用 BufferGeometryUtils.mergeGeometries 合批；大量重复物体（管道、传感器、树木）用 InstancedMesh，一次 draw call 画完。
   - renderer.setPixelRatio(Math.min(devicePixelRatio, 2))：3D 像素量是平方级增长，高分屏必须封顶。

2. 少算（降低 GPU/CPU 计算）：
   - 光照烘焙：静态场景用 lightmap/AO 贴图替代实时光照；阴影只保留一盏主光，控制 shadow map 分辨率与更新频率。
   - 后处理节制：bloom、SSAO、景深每个都是全屏 pass，叠三四个帧时翻倍，按画质档位开关。
   - 动画用对象池复用对象，避免每帧 new 触发 GC 尖峰；逻辑更新与渲染帧分离（固定步长 update 加 rAF render）。

3. 少传（降低加载与带宽）：
   - 几何压缩：Draco 或 meshopt；纹理压缩：KTX2/Basis（GPU 直接解压，省显存）；mipmap 保证远处采样效率。
   - 模型分块按需加载，先低模占位再高清流式替换。

4. 监控兜底：stats.js 或自研面板盯 FPS、draw call、三角形数、纹理显存；超预算自动降档（关阴影、降 pixelRatio）。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：LOD、纹理压缩和 mipmap 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每个设备一个独立 Mesh：几千个传感器就是几千个 draw call，CPU 提交成为瓶颈，重复模型必须用 InstancedMesh。
- setPixelRatio 直接用 devicePixelRatio：DPR 为 3 的屏幕上渲染像素量是 9 倍，3D 场景必须封顶并实测帧率。
- 后处理特效全开不测量：bloom、SSAO、阴影叠加后帧时翻倍，应按画质档位裁剪，低端档全关。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> LOD；纹理压缩和 mipmap；视锥体裁剪；实例化渲染减少 draw call；烘焙光照减少实时计算；使用对象池复用对象。同时要避免高模 everywhere。

---

<a id="FB-34-SC-A-015"></a>
### FB-34-SC-A-015：如何设计实时数据可视化

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：实时、可视化、WebSocket、更新、动画
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个展示实时数据的可视化方案。

**参考答案**：

1. 数据通道：
   - 纯推送用 SSE（自动重连、基于 HTTP 简单），需要双向控制（订阅/取消订阅、参数下发）用 WebSocket，弱网准备轮询兜底。
   - 协议设计：增量推送加每条消息带时间戳/序号，断线重连后按最后位点拉取缺口，杜绝静默丢数。

2. 数据管理：
   - 消息先进缓冲区，按帧（rAF）批量提交给图表，杜绝"一条消息一次渲染"。
   - 滑动窗口封顶（如最近 5 分钟或 10 万点），环形缓冲区 O(1) 读写；超高频场景在 Worker 里预聚合。

3. 渲染：
   - 渲染器用 Canvas；折线图增量绘制（历史段进离屏画布，新数据只追加）；高频更新关闭补间动画。
   - 多个实时图表统一渲染循环，错峰结算。

4. 时间轴与回放：
   - 实时模式即窗口跟随最新数据；暂停模式即窗口冻结，可拖回任意历史区间，恢复后追平到最新。
   - 缓冲区即历史，暂停/回放不依赖重新请求。

5. 异常与告警：阈值规则在数据层判定，视觉层用颜色/闪烁提示（闪烁频率克制，遵循无障碍）；告警点位在抽稀聚合时必须保留，不能被平均掉。

6. 时钟与乱序：以数据自带时间戳排序落位，容忍一定乱序窗口，避免用到达顺序当时间顺序。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：数据通道、数据缓冲与批量更新 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每条消息立即 setState 驱动 React 渲染：高频小消息把 reconciliation 打满，应缓冲到帧级批量提交，图表数据更新绕开 React 状态。
- 没有暂停/回放：用户看到异常想细看时数据已被冲走，实时视图必须支持窗口冻结与历史回拖。
- 断线后不重连不补数：网络抖动后图表出现静默缺口，应指数退避重连并按最后时间戳拉取缺失区间。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 数据通道；数据缓冲与批量更新；时间轴/滚动窗口展示最近 N 条；异常高亮与告警；暂停/回放历史；性能优化。同时要避免每帧更新都重绘。

---

<a id="FB-34-EN-A-017"></a>
### FB-34-EN-A-017：可视化组件库的工程化实践

**题型**：工程化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：可视化、组件库、Monorepo、文档、主题
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明可视化组件库的工程化要点。

**参考答案**：

1. 仓库与分包（Monorepo，pnpm workspace 加 changesets）：
   - core（数据模型、比例尺、事件总线）、renderers（svg/canvas/webgl 各自独立包）、charts（按图表族分包）、framework adapters（react/vue wrapper）、docs。
   - 使用者只装用到的渲染器和图表族，配合 sideEffects: false 保证 tree-shaking。

2. 构建产物：多入口 ESM 为主、CJS 兼容，类型声明随包发布（vite/rollup library mode）；shader、样式资源单独处理；每包限制体积预算，CI 里跑 size-limit。

3. 统一契约：所有图表共享数据接口（dataset）、事件命名（如 datapoint:click）、主题 token、错误码；新图表接入有脚手架模板和 checklist。

4. 测试体系：纯函数单测加组件测试加 Storybook 视觉回归（固定字体/时区/DPR）加大数据性能基准，全部进 CI。

5. 文档：VitePress/Dumi 文档站，API 从 TS 类型自动生成，示例代码可被测试引用（示例即测试，杜绝文档腐化），提供在线 playground。

6. 版本与发布：changesets 驱动语义化版本与 changelog；breaking change 提供 codemod 或迁移指南；内部业务锁定大版本，LTS 分支维护关键修复。

7. 质量门禁：PR 必过 lint、type-check、单测、视觉回归、体积报告，可视化核心路径要求领域 reviewer。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Monorepo 管理核心、图表、主题、文档、统一数据接口和事件规范 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 所有图表打成一个包：业务只用折线图却背上整库 1MB 以上，应按渲染器和图表族拆包并保证 tree-shaking 生效。
- 文档与实现脱节：API 改了示例没改，用户照抄报错，应让示例代码被测试直接引用，文档随代码同构发布。
- 手工管理 monorepo 版本：包间依赖版本错乱、漏发错发，应用 changesets 统一驱动版本号、changelog 与发布顺序。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> Monorepo 管理核心、图表、主题、文档；统一数据接口和事件规范；按需引入减少包体积；文档；主题与样式变量化；版本管理与兼容性。同时要避免图表各自为政。

---

<a id="FB-34-CO-B-011"></a>
### FB-34-CO-B-011：可视化图表的基本元素

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：34 可视化与图形
**标签**：图表、坐标轴、图例、刻度、可视化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明构成一个标准图表的主要元素。

**参考答案**：

一个信息完整的标准图表包含：

1. 标题与副标题：说明"这是什么数据、结论是什么"；复杂图表副标题写口径（时间范围、数据来源）。
2. 坐标轴：轴线、刻度、刻度标签、轴标题与单位；网格线辅助读数，但视觉层级要比数据弱一档。
3. 数据系列（mark）：柱、线、点、面等图形主体，是 data-ink 的核心。
4. 图例：系列名与颜色/线型的映射，支持点击开关系列；多系列必须保证图例与系列一一对应。
5. Tooltip：悬浮/点按展示精确数值，解决"图形看趋势、读数靠提示"的分工。
6. 数据标签与标注：关键点位直接标数值（最后一个点、极值点）；参考线（markLine 均值/阈值）、参考区间（markArea 告警区）承载业务语义。
7. 留白与边距：给轴标签、图例、标题留位，响应式时边距参与重算。
8. 来源与更新时间：数据来源、统计口径、最后更新时间，建立信任。

设计原则：data-ink ratio（数据墨水比）最大化——每一份视觉元素都应承载信息，装饰性阴影、渐变、3D 都在稀释它；所有元素服务于"读对数、读懂数"。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：坐标轴、图例 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 轴有刻度没单位："100" 是万元还是元、是量还是率全靠猜，轴标题与单位必须明确。
- 图例与系列错位：换主题或动态更新后图例颜色、顺序与系列对不上，点图例关错系列，图例必须与系列共享同一配置源。
- 装饰淹没数据：阴影、渐变、立体效果堆砌把数据墨水比稀释到极低，关键数据反而看不清。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 坐标轴；图例；标题和副标题；数据系列与图形标记；提示框 tooltip；网格线辅助阅读。同时要避免缺少坐标轴标签。

---

<a id="FB-34-SC-A-016"></a>
### FB-34-SC-A-016：图表响应式适配方案

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：响应式、图表、ResizeObserver、移动端
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明如何让图表在不同尺寸容器中正确显示。

**参考答案**：

响应式不是"等比缩小"，而是"按容器约束重新组织信息"：

1. 尺寸监听与重绘（机制层）：ResizeObserver 监听容器、防抖合帧、调用图表库 resize()、0 尺寸保护、自研 Canvas 处理 DPR 重建——这是底线。

2. 断点降级（策略层，比机制更重要）：
   - 宽度小于 480px：隐藏次要刻度标签（间隔抽样）、图例收进下拉或翻页、数据标签只留首末/极值点、网格线减半。
   - 宽度小于 360px：考虑换图表类型——竖向柱状图换横向条形图、折线换迷你趋势卡（sparkline）加大数字。
   - 高度受限时优先压缩图例和标题区，保住绘图区。

3. 纵横比策略：散点、地图类保持 aspect-ratio 防止变形；趋势类允许横向拉伸；用 CSS aspect-ratio 或 ResizeObserver 计算保证。

4. 触屏适配：hover 改点按切换；触控热区不小于 44px；tooltip 定位防超出屏幕；双指缩放与页面滚动的手势冲突要处理（touch-action）。

5. 嵌入场景：iframe 嵌入、邮件/报表导出、打印样式（media print 下换静态高对比配色）都要纳入适配矩阵。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：监听容器尺寸变化、图表库 resize 方法 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 小屏只做等比缩放：图表缩到手机宽度后标签全部叠压，正确做法是内容降级（少画、换图表类型）而非纯缩放。
- 触屏沿用 hover 交互：移动端没有 hover，tooltip 永远不出现，应改点按切换并放大触控热区。
- 图表写死像素宽高：固定 800×600 嵌进不同布局不是溢出就是留白，应容器尺寸驱动并配合纵横比约束。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 监听容器尺寸变化；图表库 resize 方法；移动端简化图表元素；调整 legend 和 label 位置；保持宽高比或重算布局。同时要避免只监听 window resize。

---

<a id="FB-34-PE-A-017"></a>
### FB-34-PE-A-017：Canvas 离屏渲染优化

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：Canvas、离屏渲染、性能、缓存、Worker
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Canvas 离屏渲染的应用场景。

**参考答案**：

离屏渲染是把绘制结果预先画到一块不直接显示的位图缓冲，需要时整块贴到主画布，用一次 drawImage 换掉成百上千次绘制调用。

两种实现：

- 内存 canvas（document.createElement('canvas')）：最常用，不挂载 DOM，充当静态层缓存。
- OffscreenCanvas：可把渲染转移到 Web Worker（canvas.transferControlToOffscreen()），重型绘制不占主线程；也可 transferToImageBitmap() 零拷贝换帧。

典型应用场景：

1. 静态层缓存：网格、坐标轴、图例、地图底图只在数据范围或尺寸变化时重画一次，主循环 drawImage 复用——大数据图表每帧省下的就是这几千次 draw 调用。
2. 增量绘制：实时折线把历史线段画进离屏画布，每帧只贴历史加画最新一小段，避免重绘全部历史路径。
3. Worker 渲染：数据解析加绘制全放 Worker，主线程只接收 ImageBitmap，适合大屏和实时流。

注意事项：

- 离屏画布尺寸和 DPR 必须与主画布一致，否则 drawImage 时隐式缩放导致模糊或错位。
- 离屏缓冲占内存（宽乘高乘 4 字节），数量要有上限，不用时置空释放。
- 小面积、低频率的内容建离屏画布是负优化——drawImage 本身有拷贝成本。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：在 OffscreenCanvas 预渲染静态内容、主 Canvas 只需合成 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 静态内容每帧跟着重画：网格坐标轴从不变却在主循环里重绘，大数据图表的帧预算就是这样被吃掉的。
- 离屏与主画布 DPR 不一致：贴上去的背景被隐式缩放，模糊或错位且很难排查，尺寸换算必须统一封装。
- 任何内容都建离屏层：小块低频图形的 drawImage 拷贝成本高于直接重绘，还白白占用内存。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 在 OffscreenCanvas 预渲染静态内容；主 Canvas 只需合成；可在 Worker 中执行；适合复杂背景、频繁重绘；注意内存占用。同时要避免所有绘制都离屏。

---

<a id="FB-34-CO-A-020"></a>
### FB-34-CO-A-020：数据可视化颜色无障碍

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：可视化、颜色、色盲、无障碍、对比度
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明如何让图表颜色对色盲用户友好。

**参考答案**：

约束先量化：红绿色盲/色弱约占男性人口 8%，完全无法忽略；WCAG 对图形元素要求非文本对比度不低于 3:1，文本不低于 4.5:1。

设计手段（按优先级）：

1. 双编码（最有效）：颜色永远不做唯一信息通道——折线叠加线型（实线/虚线/点线）、散点叠加形状、柱状图叠加纹理或直接标注数值；涨跌除红绿外给 +/- 符号或方向箭头。
2. 选用色盲友好色板：Okabe-Ito 色板是业界标准（蓝、橙、天蓝、绿、黄、朱红、紫等 8 色），避免红-绿、蓝-紫、绿-棕等易混组合。
3. 顺序/发散数据用明度主导：viridis、cividis 这类色板即使转成灰度仍保持单调明度，色盲用户和黑白打印都能读。
4. 直接标注替代图例对照：系列标签直接标在线端/柱顶，免去"看图例找颜色再对回图形"的过程，对所有用户都更友好，对色盲用户是刚需。
5. 流程保障：设计走查时过一遍色盲模拟器（Chrome DevTools 渲染面板可直接模拟 protanopia/deuteranopia）；色板定稿前做灰度转换检查。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：不仅用颜色区分，还加形状/纹理/标签、避免红绿组合 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 涨跌只用红绿表达：约 8% 的男性用户分不清，金融图表必须同时给 +/- 号或方向箭头。
- 图形与背景对比不足：浅灰网格上的浅黄系列在投影仪上直接消失，图形对比度不低于 3:1，且要在真实投影环境验证。
- 色板定稿不做色盲模拟：设计稿看着分明，模拟器一跑两组颜色糊成一团，色盲检查应成为设计走查的固定项。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> 不仅用颜色区分，还加形状/纹理/标签；避免红绿组合；使用色盲友好调色板；确保对比度；提供数据表格替代。同时要避免只用颜色区分类别。

---

<a id="FB-34-SC-A-017"></a>
### FB-34-SC-A-017：图表导出图片方案

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：34 可视化与图形
**标签**：图表、导出、图片、Canvas、SVG
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明如何将图表导出为图片。

**参考答案**：

前端导出 PNG 的标准路径与细节：

```js
async function exportChartPNG(canvas, { scale = 2, background = '#fff', name = 'chart' } = {}) {
  const out = document.createElement('canvas');
  out.width = canvas.width * scale;
  out.height = canvas.height * scale;
  const ctx = out.getContext('2d');
  ctx.fillStyle = background;              // 1. 先铺底，防透明
  ctx.fillRect(0, 0, out.width, out.height);
  ctx.scale(scale, scale);                 // 2. 放大输出，保证清晰度
  ctx.drawImage(canvas, 0, 0);
  const blob = await new Promise((r) => out.toBlob(r, 'image/png')); // 3. toBlob 优于 toDataURL
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name}-${Date.now()}.png`;
  a.click();
  URL.revokeObjectURL(url);
}
```

关键决策点：

- toBlob 与 toDataURL：toDataURL 同步生成 base64 字符串（体积比二进制大约 1/3），大画布会卡顿且占内存；一律优先 toBlob。
- 清晰度：导出时按 scale 2-3 倍放大合成，比直接导原尺寸清晰；ECharts 直接用 getDataURL({ pixelRatio: 2 })。
- 背景：Canvas 导出默认透明底，贴进深色 PPT 文字消失，必须铺底。
- SVG 图表：先内联计算样式和外部资源再 XMLSerializer 序列化，可直接存 .svg 或经 canvas 栅格化。
- 跨域污染：画布 drawImage 过无 CORS 授权的跨域图片后被污染，toBlob 抛 SecurityError——图片加 crossOrigin="anonymous" 且服务端返回 CORS 头，或走同源代理转 base64。
- 多图合成：多个 canvas 图表导出一张图时，按布局顺序 drawImage 到同一离屏画布。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Canvas 用 toDataURL/toBlob、SVG 序列化为 data URL 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 用 toDataURL 导出大画布：base64 同步生成、体积膨胀约 1/3，4K 大屏导出直接卡死主线程，应改用异步的 toBlob。
- 导出忘铺背景：透明底 PNG 贴到深色文档里图表"消失"，导出前必须按使用场景铺底色。
- 不处理跨域图片：画布里的跨域图导致画布污染、导出直接抛 SecurityError，需 crossOrigin 加 CORS 头或同源代理。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [ECharts Docs](https://echarts.apache.org/en/option.html)
- [D3.js](https://d3js.org)

**口头回答版**：
> Canvas 用 toDataURL/toBlob；SVG 序列化为 data URL；处理高清屏 DPR；跨域资源需转 base64；服务端 Puppeteer 做复杂导出。同时要避免导出模糊。

---
























