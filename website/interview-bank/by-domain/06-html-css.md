# HTML/CSS 面试题

> 本题库共收录 **118** 道面试题（基础 51 / 进阶 47 / 深入 13 / 架构 7）。
> 本文件收录 HTML/CSS 相关面试题，目标题量 40 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、性能优化题、工程化题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（46 道）{#basic}

<a id="FB-06-CO-B-001"></a>
### FB-06-CO-B-001：什么是语义化 HTML？为什么要使用语义化标签？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：语义化 HTML、可访问性、SEO、标签语义
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释什么是语义化 HTML，并说明使用语义化标签的好处。

**参考答案**：

语义化 HTML 是指使用恰当的 HTML 标签来表达内容的结构和含义，而不仅仅是为了展示效果。例如用 `<header>`、`<nav>`、`<main>`、`<article>`、`<section>`、`<footer>` 等标签明确页面结构，而不是全部使用 `<div>` 和 `<span>`。

好处：

1. **可访问性**：屏幕阅读器可以更好地解析页面结构，帮助视障用户理解内容。
2. **SEO**：搜索引擎通过语义标签理解页面内容的重要性和层次，有助于排名。
3. **可维护性**：代码结构清晰，开发者和设计师更容易理解和维护。
4. **默认样式与行为**：语义标签通常带有合理的默认样式和浏览器行为（如 `<button>` 支持键盘聚焦和表单提交）。

```html
<!-- 不推荐 -->
<div class="header">
  <div class="nav">...</div>
</div>
<div class="content">...</div>
<div class="footer">...</div>

<!-- 推荐 -->
<header>
  <nav>...</nav>
</header>
<main>
  <article>...</article>
</main>
<footer>...</footer>
```

**评分维度**：
- 语义化定义准确（30%）
- 能举出至少 4 个语义标签（20%）
- 说出可访问性、SEO、可维护性三大好处（40%）
- 能给出前后对比示例（10%）

**常见错误**：
- 认为语义化只是为了 SEO
- 用 `<div>` 模拟按钮但忽略键盘可访问性

**延伸追问**：
- `<section>` 和 `<article>` 有什么区别？
- 如何评估一个页面的语义化程度？

**参考资源**：
- [MDN - HTML 语义化](https://developer.mozilla.org/zh-CN/docs/Glossary/Semantics)

**口头回答版**：
> 语义化 HTML 是指使用恰当的 HTML 标签来表达内容的结构和含义，而不仅仅是为了展示效果。 例如用 `<header>`、`<nav>`、`<main>`、`<article>`、`<section>`、`<footer>` 等标签明确页面结构，而不是全部使用 `<div>` 和 `<span>`。 可访问性：屏幕阅读器可以更好地解析页面结构，帮助视障用户理解内容。 SEO：搜索引擎通过语义标签理解页面内容的重要性和层次，有助于排名。

---

<a id="FB-06-CO-B-002"></a>
### FB-06-CO-B-002：标准盒模型和 IE 盒模型有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：盒模型、box-sizing、content-box、border-box
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CSS 盒模型的组成，并比较标准盒模型（content-box）和 IE 盒模型（border-box）的区别。

**参考答案**：

CSS 盒模型由四部分组成：

1. **Content**：内容区域，显示文本和图像。
2. **Padding**：内边距，内容与边框之间的空间。
3. **Border**：边框。
4. **Margin**：外边距，元素与其他元素之间的空间。

两种盒模型的区别：

- `box-sizing: content-box`（标准盒模型）：`width` / `height` 只包含 content，padding 和 border 会额外增加元素的总尺寸。
- `box-sizing: border-box`（IE 盒模型）：`width` / `height` 包含 content + padding + border，更直观，便于布局计算。

```css
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid #000;
}

.content-box {
  box-sizing: content-box; /* 实际宽度 = 200 + 20*2 + 5*2 = 250px */
}

.border-box {
  box-sizing: border-box;  /* 实际宽度 = 200px，content 宽度 = 150px */
}
```

**评分维度**：
- 说清盒模型四部分（30%）
- 解释 content-box 与 border-box 差异（40%）
- 能举例计算实际尺寸（20%）
- 提到 border-box 更适合布局（10%）

**常见错误**：
- 把 margin 算入元素实际占用尺寸（margin 是外边距，不计入盒模型尺寸）
- 认为 IE 盒模型是“错误”的

**延伸追问**：
- 为什么很多项目会在全局设置 `* { box-sizing: border-box; }`？
- 行内元素的盒模型表现有什么不同？

**参考资源**：
- [MDN - box-sizing](https://developer.mozilla.org/zh-CN/docs/Web/CSS/box-sizing)

**口头回答版**：
> CSS 盒模型由四部分组成： Content：内容区域，显示文本和图像。 Padding：内边距，内容与边框之间的空间。 Border：边框。

---

<a id="FB-06-CO-B-003"></a>
### FB-06-CO-B-003：CSS 选择器有哪些类型？优先级如何计算？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 选择器、优先级、specificity、层叠
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举常见的 CSS 选择器类型，并说明优先级（specificity）的计算规则。

**参考答案**：

常见选择器类型：

- 通配符选择器：`*`
- 类型（元素）选择器：`div`、`p`
- 类选择器：`.class`
- ID 选择器：`#id`
- 属性选择器：`[type="text"]`、`[class^="btn"]`
- 伪类：`:hover`、`:nth-child()`、`:not()`
- 伪元素：`::before`、`::after`、`::first-line`
- 组合选择器：后代 ` `、子代 `>`、相邻兄弟 `+`、通用兄弟 `~`、分组 `,`

优先级计算（按权重从高到低）：

1. **内联样式**：`style="..."`，权重 `(1, 0, 0, 0)`
2. **ID 选择器**：`#id`，权重 `(0, 1, 0, 0)`
3. **类 / 属性 / 伪类**：`.class`、`:hover`、`:not()`，权重 `(0, 0, 1, 0)`
4. **类型 / 伪元素**：`div`、`::before`，权重 `(0, 0, 0, 1)`
5. **通配符 / 继承**：`*`、继承样式，权重 `(0, 0, 0, 0)`

`!important` 会覆盖以上所有规则（除另一个 `!important` 和更高优先级外）。

```css
#nav .item a { color: red; }      /* (0,1,1,1) */
.menu li a { color: blue; }        /* (0,0,1,2) */
```

**评分维度**：
- 列举常见选择器类型（30%）
- 正确说明优先级层级（40%）
- 能举例比较两个选择器权重（20%）
- 提到 `!important` 和继承（10%）

**常见错误**：
- 认为 10 个类选择器能超过 1 个 ID 选择器（specificity 不是十进制相加）
- `:not()` 内部的参数不计入 specificity，但 `:not()` 本身按伪类计算

**延伸追问**：
- 如何避免优先级战争？
- `:is()` 和 `:where()` 对优先级有什么影响？

**参考资源**：
- [MDN - Specificity](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Specificity)

**口头回答版**：
> - 类型（元素）选择器：div、p - 类选择器：.class - ID 选择器：#id - 属性选择器：[type="text"]、[class^="btn"]

---

<a id="FB-06-CO-B-004"></a>
### FB-06-CO-B-004：display 的常见属性值有哪些？block/inline/inline-block 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：display、块级、行内、视觉格式化模型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `display` 的常见取值，并比较 `block`、`inline`、`inline-block` 三种值的区别。

**参考答案**：

`display` 控制元素的盒类型和布局行为。常见取值：

- `block`：块级元素，独占一行，可设置宽高，默认宽度填满父容器。
- `inline`：行内元素，不独占一行，宽高由内容决定，设置 width/height 无效，margin-top/bottom 多数情况下不生效。
- `inline-block`：行内块元素，对外表现为行内（可并排），对内可设置宽高和 margin/padding。
- `none`：不渲染，不占用空间。
- `flex`、`grid`、`table`、`list-item` 等：现代布局模式。

| 特性 | block | inline | inline-block |
|------|-------|--------|--------------|
| 是否独占一行 | 是 | 否 | 否 |
| 可设置宽高 | 是 | 否 | 是 |
| 垂直 margin 生效 | 是 | 否（通常） | 是 |
| 典型元素 | div、p、h1 | span、a | img、input、button |

```css
span.inline-block {
  display: inline-block;
  width: 100px;
  height: 40px;
  line-height: 40px;
  text-align: center;
}
```

**评分维度**：
- 说清三种 display 值的核心差异（50%）
- 能举出典型元素（20%）
- 提到可设置宽高和 margin 的差异（20%）
- 提到其他常见 display 值（10%）

**常见错误**：
- 认为 `inline` 元素设置 margin 上下会撑开父元素
- 混淆 `display: none` 和 `visibility: hidden`

**延伸追问**：
- `display: none` 与 `visibility: hidden`、 `opacity: 0` 有什么区别？
- 行内元素有哪些盒模型属性不生效？

**参考资源**：
- [MDN - display](https://developer.mozilla.org/zh-CN/docs/Web/CSS/display)

**口头回答版**：
> display 控制元素的盒类型和布局行为。 - block：块级元素，独占一行，可设置宽高，默认宽度填满父容器。 - inline：行内元素，不独占一行，宽高由内容决定，设置 width/height 无效，margin-top/bottom 多数情况下不生效。 - inline-block：行内块元素，对外表现为行内（可并排），对内可设置宽高和 margin/padding。

---

<a id="FB-06-CO-B-005"></a>
### FB-06-CO-B-005：什么是 CSS 继承？哪些属性会继承？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：CSS 继承、层叠、属性继承、inherit
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 CSS 中的继承机制，并举例说明哪些属性会继承、哪些不会继承。

**参考答案**：

CSS 继承是指某些属性值会自动从父元素传递给子元素，无需显式设置。继承是层叠（cascade）的一部分。

**会继承的属性**（通常与文本相关）：

- 字体：`font-family`、`font-size`、`font-weight`、`line-height`
- 颜色：`color`
- 文本：`text-align`、`text-indent`、`letter-spacing`、`white-space`
- 可见性：`visibility`
- 光标：`cursor`

**不会继承的属性**（通常与盒模型/布局相关）：

- 盒模型：`width`、`height`、`margin`、`padding`、`border`
- 背景：`background`、`background-color`
- 定位：`position`、`top`、`left`、`z-index`
- 显示：`display`、`float`、`overflow`

可以使用 `inherit`、`initial`、`unset`、`revert` 控制继承行为：

```css
.child {
  color: inherit;   /* 显式继承父元素颜色 */
  margin: initial;  /* 恢复属性默认值 */
  all: unset;       /* 除 direction 和 unicode-bidi 外全部取消设置 */
}
```

**评分维度**：
- 解释继承概念（30%）
- 正确分类会继承与不会继承的属性（40%）
- 能举例说明（20%）
- 提到 inherit/initial/unset（10%）

**常见错误**：
- 认为所有属性都会继承
- 把 `inherit` 和 `initial` 混淆

**延伸追问**：
- `unset` 和 `revert` 有什么区别？
- 如何利用继承减少 CSS 代码量？

**参考资源**：
- [MDN - 继承](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Inheritance)

**口头回答版**：
> CSS 继承是指某些属性值会自动从父元素传递给子元素，无需显式设置。 继承是层叠（cascade）的一部分。 会继承的属性（通常与文本相关）： - 字体：font-family、font-size、font-weight、line-height

---

<a id="FB-06-CO-B-006"></a>
### FB-06-CO-B-006：position 有哪些值？它们之间有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：position、定位、relative、absolute、fixed、sticky
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `position` 的各个取值，以及它们在文档流中的表现差异。

**参考答案**：

`position` 用于指定元素的定位方式：

- `static`：默认值，元素处于正常文档流，不受 `top/right/bottom/left` 和 `z-index` 影响。
- `relative`：相对定位，元素仍在文档流中占据原位置，根据原位置偏移，不脱离文档流。
- `absolute`：绝对定位，元素脱离文档流，相对于最近的已定位祖先元素（非 static）定位；若无则相对于初始包含块（通常是 viewport）。
- `fixed`：固定定位，元素脱离文档流，相对于视口定位，不随页面滚动而移动。
- `sticky`：粘性定位，元素在阈值内表现为 relative，滚动超过阈值后表现为 fixed，相对于最近的滚动祖先定位。

```css
.modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

**评分维度**：
- 说清五种 position 值（40%）
- 解释是否脱离文档流（30%）
- 说明定位参考系（20%）
- 能举例说明 sticky 或 fixed 场景（10%）

**常见错误**：
- 认为 `relative` 会脱离文档流
- 认为 `absolute` 总是相对于 body 定位
- 认为 `fixed` 一定相对于 viewport（在特定 transform 父元素下会创建包含块）

**延伸追问**：
- `transform` 会对 fixed 定位产生什么影响？
- `sticky` 不生效通常有哪些原因？

**参考资源**：
- [MDN - position](https://developer.mozilla.org/zh-CN/docs/Web/CSS/position)

**口头回答版**：
> position 用于指定元素的定位方式： - static：默认值，元素处于正常文档流，不受 top/right/bottom/left 和 z-index 影响。 - relative：相对定位，元素仍在文档流中占据原位置，根据原位置偏移，不脱离文档流。 - absolute：绝对定位，元素脱离文档流，相对于最近的已定位祖先元素（非 static）定位；若无则相对于初始包含块（通常是 viewport）。

---

<a id="FB-06-CO-B-007"></a>
### FB-06-CO-B-007：什么是 Flexbox？常用属性有哪些？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：Flexbox、弹性布局、主轴、交叉轴、对齐
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 Flexbox 布局模型，并列举容器和项目上的常用属性。

**参考答案**：

Flexbox（弹性盒布局）是一种一维布局模型，用于在容器内高效地分配、对齐空间，适合处理沿单一方向（水平或垂直）排列的项目。

容器属性（flex container）：

- `display: flex`：启用 flex 布局。
- `flex-direction`：主轴方向，如 `row`（默认）、`row-reverse`、`column`、`column-reverse`。
- `flex-wrap`：是否换行，如 `nowrap`（默认）、`wrap`、`wrap-reverse`。
- `justify-content`：主轴对齐方式，如 `flex-start`、`center`、`space-between`、`space-around`、`space-evenly`。
- `align-items`：交叉轴对齐方式，如 `stretch`（默认）、`flex-start`、`center`、`baseline`。
- `align-content`：多行时行与行之间的交叉轴对齐。
- `gap`：项目之间的间隙。

项目属性（flex item）：

- `flex-grow`：放大比例，分配剩余空间。
- `flex-shrink`：缩小比例，处理空间不足时的收缩。
- `flex-basis`：项目在主轴上的初始大小。
- `flex`：`flex-grow flex-shrink flex-basis` 的简写，常见如 `flex: 1` 表示 `1 1 0%`。
- `align-self`：覆盖容器的 `align-items`，单独设置项目交叉轴对齐。
- `order`：排列顺序。

```css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
}

.item {
  flex: 1;
}
```

**评分维度**：
- 解释 flex 是一维布局模型（20%）
- 说出至少 5 个容器属性（30%）
- 说出至少 3 个项目属性（30%）
- 能举例说明常用组合（20%）

**常见错误**：
- 混淆 `justify-content` 和 `align-items` 的方向
- 认为 `flex: 1` 等价于 `flex-grow: 1`

**延伸追问**：
- `flex: 0 1 auto` 是什么意思？
- `min-width: 0` 在 flex 布局中为什么重要？

**参考资源**：
- [MDN - Flexbox](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_Flexible_Box_Layout)

**口头回答版**：
> Flexbox（弹性盒布局）是一种一维布局模型，用于在容器内高效地分配、对齐空间，适合处理沿单一方向（水平或垂直）排列的项目。 容器属性（flex container）： - display: flex：启用 flex 布局。 - flex-direction：主轴方向，如 row（默认）、row-reverse、column、column-reverse。

---

<a id="FB-06-CO-B-008"></a>
### FB-06-CO-B-008：什么是 CSS Grid？和 Flexbox 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：CSS Grid、网格布局、二维布局、Flexbox
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 CSS Grid 布局，并说明它与 Flexbox 的主要区别和适用场景。

**参考答案**：

CSS Grid 是一种二维布局模型，可以同时处理行和列，适合复杂的网页整体布局。Flexbox 是一维布局模型，主要处理单行或单列的项目排列。

主要区别：

| 特性 | Flexbox | CSS Grid |
|------|---------|----------|
| 维度 | 一维（行或列） | 二维（行和列同时） |
| 内容驱动还是布局驱动 | 内容驱动（项目大小决定布局） | 布局驱动（网格轨道定义容器结构） |
| 适用场景 | 组件内部对齐、导航栏、卡片列表 | 页面整体布局、复杂表单、仪表盘 |
| 对齐单位 | 基于项目 | 基于网格轨道/单元格 |

Grid 常用属性：

- 容器：`display: grid`、`grid-template-columns`、`grid-template-rows`、`grid-gap` / `gap`、`grid-template-areas`、`justify-items`、`align-items`
- 项目：`grid-column`、`grid-row`、`grid-area`、`justify-self`、`align-self`

```css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.item:first-child {
  grid-column: span 2;
}
```

**评分维度**：
- 说清 Grid 是二维布局（30%）
- 能与 Flexbox 作准确对比（30%）
- 列举常用 Grid 属性（20%）
- 能举例说明适用场景（20%）

**常见错误**：
- 认为 Grid 可以完全替代 Flexbox
- 混淆 `grid-template-columns` 和 `grid-auto-columns`

**延伸追问**：
- `fr` 单位是如何计算尺寸的？
- `auto-fit` 和 `auto-fill` 有什么区别？

**参考资源**：
- [MDN - Grid](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_Grid_Layout)

**口头回答版**：
> CSS Grid 是一种二维布局模型，可以同时处理行和列，适合复杂的网页整体布局。 Flexbox 是一维布局模型，主要处理单行或单列的项目排列。 | 特性 | Flexbox | CSS Grid | |------|---------|----------|

---

<a id="FB-06-CO-B-009"></a>
### FB-06-CO-B-009：什么是媒体查询？请写一个响应式断点示例。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：媒体查询、响应式设计、断点、mobile-first
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 CSS 媒体查询的作用，并给出一段移动优先（mobile-first）的响应式断点示例代码。

**参考答案**：

媒体查询（Media Query）允许根据设备特性（如视口宽度、屏幕分辨率、方向等）应用不同的 CSS 样式，是实现响应式设计的核心技术。

移动优先示例：

```css
/* 默认样式：小屏幕 */
.container {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* 平板 */
@media (min-width: 768px) {
  .container {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* 桌面 */
@media (min-width: 1024px) {
  .container {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

常用断点（参考）：

- 手机：< 768px
- 平板：768px - 1023px
- 桌面：1024px - 1279px
- 大屏：≥ 1280px

**评分维度**：
- 解释媒体查询作用（30%）
- 写出正确语法（30%）
- 体现移动优先思路（20%）
- 提到常用断点或 `min-width`/`max-width` 区别（20%）

**常见错误**：
- 媒体查询语法错误（如漏写 `@media`）
- 同时混用 `min-width` 和 `max-width` 导致样式冲突却未管理好

**延伸追问**：
- 移动优先和桌面优先在媒体查询写法上有什么不同？
- 如何实现根据用户 prefers-color-scheme 切换主题？

**参考资源**：
- [MDN - Media queries](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_media_queries)

**口头回答版**：
> 媒体查询（Media Query）允许根据设备特性（如视口宽度、屏幕分辨率、方向等）应用不同的 CSS 样式，是实现响应式设计的核心技术。 - 手机：< 768px - 平板：768px - 1023px - 桌面：1024px - 1279px

---

<a id="FB-06-CO-B-010"></a>
### FB-06-CO-B-010：什么是外边距折叠（margin collapse）？常见场景有哪些？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：margin collapse、外边距折叠、BFC、盒模型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CSS 中的外边距折叠（margin collapse）现象，并列举常见发生场景和解决方法。

**参考答案**：

外边距折叠是指两个或多个垂直相邻的块级元素的外边距（margin）合并为一个外边距，最终取值取其中最大的那个，而不是相加。

常见发生场景：

1. **相邻兄弟元素**：上方元素的 `margin-bottom` 与下方元素的 `margin-top` 折叠。
2. **父子元素**：子元素的 `margin-top` / `margin-bottom` 与父元素的对应外边距折叠（父元素无 border/padding/inline content/BFC 分隔时）。
3. **空块元素**：自身 `margin-top` 和 `margin-bottom` 折叠。

不会发生折叠的情况：

- 水平方向 margin 不折叠。
- 浮动元素、绝对定位元素、inline-block 元素、BFC 容器内部不折叠。
- flex/grid 容器的子元素之间不折叠。

解决方法：

- 给父元素添加 `padding` 或 `border`。
- 触发父元素 BFC（如 `overflow: hidden`、`display: flow-root`）。
- 使用 flex/grid 布局替代块级布局。

```css
.parent {
  overflow: hidden; /* 触发 BFC，防止子元素 margin 折叠到父元素外 */
}
```

**评分维度**：
- 解释 margin collapse 概念（30%）
- 列举至少 3 种发生场景（40%）
- 提到不会折叠的情况（15%）
- 能给出解决方案（15%）

**常见错误**：
- 认为所有 margin 都会折叠
- 不知道 flex/grid 容器内不会发生折叠

**延伸追问**：
- 负 margin 折叠时如何计算？
- 为什么 BFC 可以解决 margin collapse？

**参考资源**：
- [MDN - 外边距折叠](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing)

**口头回答版**：
> 外边距折叠是指两个或多个垂直相邻的块级元素的外边距（margin）合并为一个外边距，最终取值取其中最大的那个，而不是相加。 相邻兄弟元素：上方元素的 margin-bottom 与下方元素的 margin-top 折叠。 父子元素：子元素的 margin-top / margin-bottom 与父元素的对应外边距折叠（父元素无 border/padding/inline content/BFC 分隔时）。 空块元素：自身 margin-top 和 margin-bottom 折叠。

---

<a id="FB-06-CO-B-011"></a>
### FB-06-CO-B-011：什么是 BFC？如何创建 BFC？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：BFC、块级格式化上下文、清除浮动、margin collapse
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 BFC（Block Formatting Context，块级格式化上下文）的概念，并说明如何创建 BFC 及其应用场景。

**参考答案**：

BFC 是 CSS 视觉格式化模型中的一个独立渲染区域，区域内的元素按照特定规则布局，且与外部元素相互隔离。

BFC 的特性：

1. 内部块级盒子在垂直方向一个接一个放置。
2. 垂直方向 margin 会在同一个 BFC 内发生折叠。
3. BFC 区域不会与浮动元素重叠。
4. BFC 可以包含浮动元素（清除浮动）。
5. BFC 在页面上是一个独立的容器，内外元素互不影响。

创建 BFC 的方式：

- `float: left` / `right`
- `position: absolute` / `fixed`
- `display: inline-block`、`display: table-cell`、`display: flow-root`（推荐，无副作用）
- `overflow: hidden`、`overflow: auto`、`overflow: scroll`（不为 visible）
- `contain: layout`、`content-visibility: auto`

应用场景：

- 清除浮动（替代 clearfix）。
- 防止 margin collapse。
- 实现自适应两栏布局（左侧浮动，右侧 BFC）。

```css
.clearfix-bfc {
  display: flow-root; /* 现代推荐写法 */
}
```

**评分维度**：
- 解释 BFC 概念（30%）
- 列举至少 4 种创建方式（30%）
- 说清 BFC 的主要特性（25%）
- 能举例应用场景（15%）

**常见错误**：
- 只知道 `overflow: hidden` 能清除浮动，但不知道为什么
- 把 BFC 和 IFC（行内格式化上下文）混淆

**延伸追问**：
- `display: flow-root` 和 `overflow: hidden` 创建 BFC 有什么副作用差异？
- IFC 是什么？和 BFC 有什么区别？

**参考资源**：
- [MDN - Block formatting context](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_display/Block_formatting_context)

**口头回答版**：
> BFC 是 CSS 视觉格式化模型中的一个独立渲染区域，区域内的元素按照特定规则布局，且与外部元素相互隔离。 内部块级盒子在垂直方向一个接一个放置。 垂直方向 margin 会在同一个 BFC 内发生折叠。 BFC 区域不会与浮动元素重叠。

---

<a id="FB-06-CO-B-012"></a>
### FB-06-CO-B-012：什么是 CSS 变量（自定义属性）？如何使用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 变量、自定义属性、var、主题、响应式
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请介绍 CSS 自定义属性（CSS Variables），并说明其基本用法和优势。

**参考答案**：

CSS 自定义属性（又称 CSS 变量）允许开发者定义可在样式表中复用的值，以 `--` 开头，通过 `var()` 函数引用。

基本用法：

```css
:root {
  --primary-color: #1890ff;
  --spacing-unit: 8px;
  --font-stack: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

.button {
  background-color: var(--primary-color);
  padding: calc(var(--spacing-unit) * 2);
  font-family: var(--font-stack);
}
```

优势：

1. **可维护性**：一处修改，全局生效。
2. **作用域**：可在 `:root`、组件级或媒体查询中定义，支持级联覆盖。
3. **动态性**：可通过 JavaScript 读写，适合主题切换。
4. **减少重复**：统一管理颜色、间距、字体等设计 token。

```js
// JavaScript 读取和修改
const root = document.documentElement;
getComputedStyle(root).getPropertyValue('--primary-color');
root.style.setProperty('--primary-color', '#ff4d4f');
```

**评分维度**：
- 说清定义和引用语法（30%）
- 说明作用域和级联特性（25%）
- 列举至少 3 个优势（25%）
- 能写出 JS 动态修改示例（20%）

**常见错误**：
- 变量名不以 `--` 开头
- 在 `var()` 中忘记第二个回退值参数

**延伸追问**：
- CSS 变量和 Sass/Less 变量有什么区别？
- 如何实现基于 CSS 变量的暗黑模式？

**参考资源**：
- [MDN - 使用 CSS 自定义属性](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Using_CSS_custom_properties)

**口头回答版**：
> CSS 自定义属性（又称 CSS 变量）允许开发者定义可在样式表中复用的值，以 -- 开头，通过 var() 函数引用。 可维护性：一处修改，全局生效。 作用域：可在 :root、组件级或媒体查询中定义，支持级联覆盖。 动态性：可通过 JavaScript 读写，适合主题切换。

---

<a id="FB-06-CO-B-013"></a>
### FB-06-CO-B-013：transition 和 animation 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：transition、animation、关键帧、CSS 动画
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 CSS 中的 `transition` 和 `animation`，并说明各自的适用场景。

**参考答案**：

| 特性 | transition | animation |
|------|------------|-----------|
| 触发方式 | 需要状态变化触发（如 hover、class 切换） | 自动播放，可通过关键帧控制 |
| 复杂度 | 两个状态之间的过渡 | 可定义多个关键帧，控制复杂动画 |
| 循环播放 | 不能直接循环 | 可通过 `animation-iteration-count: infinite` 循环 |
| 方向控制 | 无 | 可通过 `animation-direction` 控制 |
| 暂停控制 | 无原生暂停（可通过 transition-play-state） | 可通过 `animation-play-state: paused` 暂停 |

`transition` 适合简单的状态变化，如按钮 hover 效果：

```css
.button {
  background-color: blue;
  transition: background-color 0.3s ease;
}
.button:hover {
  background-color: red;
}
```

`animation` 适合复杂动画：

```css
@keyframes slideIn {
  from { transform: translateX(-100%); opacity: 0; }
  to   { transform: translateX(0); opacity: 1; }
}
.box {
  animation: slideIn 0.5s ease-out forwards;
}
```

**评分维度**：
- 说清两者触发方式差异（30%）
- 能列举至少 3 个区别（30%）
- 各给出一个代码示例（30%）
- 提到性能注意事项（10%）

**常见错误**：
- 用 `transition` 做复杂多步骤动画
- 在 `animation` 中不使用 `will-change` 或 transform 导致性能问题

**延伸追问**：
- 如何让 transition 在页面加载时自动播放？
- `animation-fill-mode` 有哪些取值，分别是什么意思？

**参考资源**：
- [MDN - transition](https://developer.mozilla.org/zh-CN/docs/Web/CSS/transition)
- [MDN - animation](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation)

**口头回答版**：
> | 特性 | transition | animation | |------|------------|-----------| | 触发方式 | 需要状态变化触发（如 hover、class 切换） | 自动播放，可通过关键帧控制 | | 复杂度 | 两个状态之间的过渡 | 可定义多个关键帧，控制复杂动画 |

---
<a id="FB-06-CO-B-017"></a>
### FB-06-CO-B-017：DOCTYPE 的作用是什么？省略它会发生什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：DOCTYPE、渲染模式、HTML、怪异模式
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 DOCTYPE 如何影响浏览器渲染模式。

**参考答案**：

`<!DOCTYPE>` 是文档类型声明，必须是 HTML 文档的第一行内容，作用是告诉浏览器按哪种模式解析和渲染文档。现代 HTML5 只需写：

```html
<!DOCTYPE html>
```

浏览器的三种渲染模式：

1. **标准模式（Standards Mode）**：声明完整 HTML5 DOCTYPE 时触发，浏览器严格按 W3C/WHATWG 规范解析盒模型、表格布局等。
2. **怪异模式（Quirks Mode）**：省略 DOCTYPE 或使用过时/错误的 DOCTYPE 时触发，浏览器模拟 IE5 时代的旧行为——最典型的差异是盒模型按 IE 盒模型（`width` 含 padding 和 border）计算，行内元素垂直对齐、表格内字体继承等也不同。
3. **准标准模式（Almost Standards Mode）**：HTML4/XHTML 过渡型 DOCTYPE 触发，与标准模式几乎一致，仅表格单元格内图片的垂直间隙处理不同。

省略 DOCTYPE 的实际后果：

- 现代浏览器（Chrome/Firefox/Edge/Safari）同样会进入怪异模式，并非只有旧 IE 受影响。
- 怪异模式下布局与现代 CSS 预期不符，表现异常且难以排查。
- DOCTYPE 不是 HTML 标签，不区分大小写，也不能被自闭合标签替代；它之前不能有注释以外的内容，否则部分浏览器仍触发怪异模式。



**评分维度**：
- 声明作用（50%）：指定渲染模式
- 标准模式（25%）：按规范解析
- 怪异模式（25%）：旧布局兼容性表现

**常见错误**：
- 认为 DOCTYPE 是 HTML 标签的一部分
- 省略 DOCTYPE 后只在旧 IE 出问题
- 使用 HTML4 过渡 DOCTYPE 导致怪异模式

**口头回答版**：
> DOCTYPE 声明决定浏览器使用标准模式还是怪异模式，HTML5 使用 <!DOCTYPE html>。

<a id="FB-06-CO-B-018"></a>
### FB-06-CO-B-018：HTML5 新增了哪些结构化标签？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：HTML5、语义化、header、main、article
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举并说明 header、nav、main、article、section、aside、footer 的语义。

**参考答案**：

HTML5 引入的结构化语义标签及各自语义：

- `<header>`：页面或某区块的头部，通常放 logo、标题、主导航；一个页面可有多个（如每个 `<article>` 的头部）。
- `<nav>`：主要导航链接组，并非页面所有链接列表都要用 nav。
- `<main>`：文档主体内容，**每页只能有一个且不隐藏**，不能是 header/footer/nav/aside 的后代。
- `<article>`：独立完整、可脱离上下文分发的内容，如博客文章、新闻条目、商品卡片。
- `<section>`：带主题分组的文档节，通常应有标题（h1-h6）；纯样式容器不要用 section。
- `<aside>`：与主内容相关但可剥离的辅助内容，如侧边栏、广告、相关链接。
- `<footer>`：页面或区块的底部，放版权、联系方式、相关链接等。

```html
<body>
  <header>
    <nav>主导航</nav>
  </header>
  <main>
    <article>
      <h1>文章标题</h1>
      <section>章节一</section>
    </article>
    <aside>相关推荐</aside>
  </main>
  <footer>© 2024</footer>
</body>
```

价值：屏幕阅读器把这些标签识别为 landmark 区域，视障用户可按区域跳转；搜索引擎据此判断内容权重；代码可读性与可维护性也随之提升。


**评分维度**：
- 标签语义（60%）：各标签用途
- main 唯一性（20%）：每页一个 main
- 可访问性（20%）：屏幕阅读器地标

**常见错误**：
- 把所有内容都用 div
- 一个页面出现多个 main
- 用 section 代替 div 做纯样式容器

**口头回答版**：
> HTML5 语义化标签如 header、nav、main、article、section、aside、footer 提升结构、可访问性和 SEO。

<a id="FB-06-CO-B-019"></a>
### FB-06-CO-B-019：meta viewport 有哪些常见属性及作用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：viewport、移动端、响应式、meta
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请写出标准 viewport 设置并解释 width、initial-scale、maximum-scale、user-scalable。

**参考答案**：

标准设置：

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

各属性作用：

- `width`：布局视口宽度。不设置时移动端浏览器默认按约 980px 的"桌面视口"排版再整体缩小，导致文字极小；`device-width` 让布局视口等于设备屏幕宽度（CSS 像素），是响应式的前提。
- `initial-scale`：页面初始缩放比例，`1.0` 表示不缩放，与 `width=device-width` 配合锁定 1:1 映射。
- `maximum-scale` / `minimum-scale`：允许用户缩放的范围。
- `user-scalable`：是否允许双指缩放。

可访问性与实践警示：

- 不要写 `maximum-scale=1.0, user-scalable=no`：这会剥夺低视力用户放大页面的能力；iOS Safari 10+ 已主动忽略这两个限制，但部分 Android 浏览器仍会生效。
- `width` 不要写固定像素值（如 `width=640`），否则不同尺寸设备上会出现缩放错乱或横向滚动。
- viewport meta 只对移动端浏览器生效；它与 CSS 媒体查询的 `min-width`/`max-width` 判定共用同一个布局视口——缺了它，媒体查询断点会按 980px 视口计算而全部失真。


**评分维度**：
- width（30%）：视口宽度
- initial-scale（30%）：初始缩放
- 缩放限制（20%）：max/min scale
- 可访问性（20%）：user-scalable=no 的问题

**常见错误**：
- 缺少 viewport 导致移动端页面被缩放
- user-scalable=no 导致视力障碍用户无法缩放
- width 写成固定像素值导致不同设备显示异常

**口头回答版**：
> meta viewport 控制移动端视口和缩放，推荐 width=device-width, initial-scale=1，避免禁用缩放。
---

<a id="FB-06-CO-B-020"></a>
### FB-06-CO-B-020：`<section>`、`<article>`、`<div>` 有什么区别？各自的使用场景是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：语义化 HTML、section、article、div、文档结构
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请比较 `<section>`、`<article>`、`<div>` 三个标签的语义差异，并说明各自的典型使用场景。

**参考答案**：

三者的核心差异在于"是否携带语义"：

- **`<article>`**：表示一段**独立、完整、可脱离上下文单独分发**的内容。判断标准是：把这段内容抽出来放到 RSS 订阅或另一个页面里，它是否仍然有意义。典型场景：博客文章、新闻条目、商品卡片、评论。
- **`<section>`**：表示文档中**围绕同一主题的分组**，通常自带一个标题（`<h2>` 等），会参与文档大纲。典型场景：文章的章节、首页的"最新动态"区块、设置页的选项分组。
- **`<div>`**：**没有任何语义**，纯用于样式布局或脚本操作的容器。只有当没有更合适的语义标签时才使用。

实践判断口诀：

1. 内容能独立存在/被订阅吗？→ 能，用 `<article>`。
2. 不能，但它是一个有主题的内容组且天然带标题吗？→ 是，用 `<section>`。
3. 只是为了布局或样式分组？→ 用 `<div>`。

注意事项：

- `<article>` 可以嵌套 `<section>`（一篇文章分章节），反之亦然（一个栏目下多篇文章）。
- 如果 `<section>` 里没有标题，往往说明用 `<div>` 更合适。
- 屏幕阅读器会利用这些语义帮助用户按"文章/区块"导航，全 `<div>` 页面会丧失这一能力。

**评分维度**：
- 准确说出 article 的"独立可分发"判据（30%）
- 准确说出 section 的"主题分组+带标题"特征（30%）
- 说明 div 无语义、仅作布局钩子（20%）
- 能给出三者嵌套或误用的实际场景（20%）

**常见错误**：
- 认为 `<section>` 就是"带样式的 div"，用它做纯布局容器
- 认为 `<article>` 只能用于"文章"，不知道商品卡片、评论也适用
- 用 `<section>` 包裹整个页面替代 `<main>`

**延伸追问**：
- 如果候选人答对了，可追问：`<article>` 里嵌套 `<article>` 表达什么关系？（如文章嵌套评论）
- 如果候选人答错了，可引导：把这段内容放进 RSS 阅读器里还能独立看懂吗？

**相关题目**：
- [FB-06-CO-B-001 什么是语义化 HTML？为什么要使用语义化标签？](#FB-06-CO-B-001)
- [level-01-foundation/F06-html-css/03-面试题.md](../../level-01-foundation/F06-html-css/03-面试题.md)

**参考资源**：
- [MDN - article](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/article)
- [MDN - section](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/section)

**口头回答版**：
> article 表示独立完整、可脱离页面单独分发的内容，比如博客文章、商品卡片，判断标准是抽出来单独看是否还有意义。section 是围绕一个主题的内容分组，通常自带标题并参与文档大纲。div 没有任何语义，只用于布局或脚本钩子。实际判断时先问能否独立分发，能就用 article；再看是否是有标题的主题分组，是就用 section；纯粹为了样式才用 div。

---

---

<a id="FB-06-CO-B-021"></a>
### FB-06-CO-B-021：为什么应该用 `<button>` 而不是 `<div>` 模拟按钮？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：button、语义化 HTML、可访问性、键盘交互
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
很多项目里能看到 `<div class="btn" onclick="...">` 这样的"按钮"。请说明原生 `<button>` 相比 `<div>` 模拟按钮的优势。

**参考答案**：

原生 `<button>` 免费提供了以下能力，用 `<div>` 模拟则每一项都要手写补齐，且极易遗漏：

1. **键盘可聚焦**：`<button>` 默认可通过 Tab 键聚焦；`<div>` 不在 Tab 序中，必须手动加 `tabindex="0"`。
2. **键盘激活**：`<button>` 上按 Enter 在 keydown 时触发 click，按 Space 在 keyup 时触发 click；`<div>` 需要手动监听 keydown/keyup 并处理按键差异，还要处理 Space 默认滚动页面的问题（`preventDefault`）。
3. **屏幕阅读器语义**：读屏软件会把 `<button>` 播报为"按钮"，用户知道它可以被激活；`<div>` 只会被当作普通文本，需要手动加 `role="button"`。
4. **表单集成**：`<button type="submit">` 位于 `<form>` 内时，回车提交、表单校验等机制天然生效。
5. **disabled 状态**：`disabled` 属性会自动禁用点击、聚焦和默认样式；`<div>` 需要自行拦截事件并维护状态。
6. **聚焦样式**：浏览器提供默认 focus 样式（虽然常被重置，但 `:focus-visible` 体系完整）。

结论：与其给 `<div>` 补上 `tabindex`、`role`、键盘事件、disabled 处理，不如直接用 `<button>`，再按需重置样式：

```css
button {
  appearance: none;
  background: none;
  border: none;
  padding: 0;
  font: inherit;
  cursor: pointer;
}
```

**评分维度**：
- 说出键盘聚焦与激活差异（30%）
- 说出屏幕阅读器语义差异（25%）
- 提到表单集成与 disabled（25%）
- 给出"重置 button 样式"的工程结论（20%）

**常见错误**：
- 只知道 `<div>` 不能 Tab 聚焦，不知道 Enter/Space 的触发时机差异
- 给 `<div>` 加了 `tabindex` 和 `role="button"` 就以为等价于原生按钮（仍缺键盘激活逻辑）
- 认为"反正都要写 JS，用什么都一样"

**延伸追问**：
- 如果候选人答对了，可追问：Enter 和 Space 在按钮上的触发时机分别是什么？
- 如果候选人答错了，可引导：一个只用键盘的用户如何在 `<div class="btn">` 上完成点击？

**相关题目**：
- [FB-06-CO-B-001 什么是语义化 HTML？为什么要使用语义化标签？](#FB-06-CO-B-001)
- [level-01-foundation/F07-a11y/03-面试题.md](../../level-01-foundation/F07-a11y/03-面试题.md)

**参考资源**：
- [MDN - button](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/button)

**口头回答版**：
> 原生 button 默认可 Tab 聚焦、支持 Enter 和 Space 激活、读屏软件会播报为按钮、能参与表单提交和校验、自带 disabled 能力。div 模拟按钮这些全都没有，需要手动补 tabindex、role、键盘事件，而且 Enter 是 keydown 触发、Space 是 keyup 触发，很容易做不完整。正确做法是直接用 button，再按需重置默认样式。

---

---

<a id="FB-06-CO-B-022"></a>
### FB-06-CO-B-022：`<label>` 与表单控件有哪几种关联方式？为什么必须关联？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：label、表单、可访问性、aria-label
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 `<label>` 与表单控件建立关联的几种方式，以及不关联 label 会造成什么问题。

**参考答案**：

关联方式：

1. **显式关联（推荐）**：`for` 属性指向控件的 `id`。
   ```html
   <label for="email">邮箱</label>
   <input id="email" type="email" name="email">
   ```
2. **隐式关联**：把控件包在 `<label>` 内部。
   ```html
   <label>邮箱 <input type="email" name="email"></label>
   ```
3. **无法使用可见文本时**：用 `aria-label`（提供不可见的标签文本）或 `aria-labelledby`（引用页面上已有元素的文本），典型场景是纯图标按钮、搜索框。

不关联 label 的问题：

- **屏幕阅读器无法播报字段含义**：视障用户聚焦输入框时只听到"编辑框"，不知道要填什么。
- **点击目标变小**：关联后点击 label 文本即可聚焦/勾选控件（对 checkbox、radio 尤其重要），不关联则必须精确点击控件本身。
- **校验提示缺少上下文**：浏览器原生校验、错误提示依赖 label 提供字段名。

注意：`placeholder` **不能替代** label——输入内容后 placeholder 消失，用户失去字段提示，且部分读屏软件不播报 placeholder。

**评分维度**：
- 说出显式 for/id 关联（30%）
- 说出隐式嵌套关联（20%）
- 提到 aria-label / aria-labelledby 兜底（20%）
- 说明读屏与点击面积两大收益（20%）
- 指出 placeholder 不能替代 label（10%）

**常见错误**：
- 用 placeholder 代替 label，输入后用户忘记该填什么
- label 的 for 值与控件 id 拼写不一致导致关联失效
- 一个 id 被多个控件复用，label 全部关联到第一个控件

**延伸追问**：
- 如果候选人答对了，可追问：纯图标的"删除"按钮没有可见文字，如何提供可访问名称？
- 如果候选人答错了，可引导：点击"邮箱"两个字时输入框为什么能自动聚焦？

**相关题目**：
- [FB-06-CO-B-023 HTML5 原生表单校验有哪些属性？浏览器何时触发校验？](#FB-06-CO-B-023)
- [level-01-foundation/F07-a11y/03-面试题.md](../../level-01-foundation/F07-a11y/03-面试题.md)

**参考资源**：
- [MDN - label](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/label)

**口头回答版**：
> label 与控件有两种主要关联方式：显式关联用 for 指向控件的 id，隐式关联把控件包在 label 里面；没有可见文字的场景可以用 aria-label 或 aria-labelledby 兜底。必须关联的原因是：读屏软件靠 label 播报字段含义，而且关联后点击 label 文字就能聚焦控件，点击面积更大。placeholder 不能替代 label，因为输入后就消失了。

---

---

<a id="FB-06-CO-B-023"></a>
### FB-06-CO-B-023：HTML5 原生表单校验有哪些属性？浏览器何时触发校验？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：表单校验、required、pattern、type、约束验证
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举 HTML5 提供的原生表单校验能力，并说明浏览器在什么时机触发校验、表现是什么。

**参考答案**：

常用校验手段：

- `required`：必填。
- `type="email" / "url" / "number" / "tel"`：内建格式校验（注意 tel 本身不校验格式，只是调起数字键盘）。
- `pattern`：正则校验，正则是**整体匹配**（等价于隐式包裹 `^(?:...)$`），只需写片段模式即可。
- `minlength` / `maxlength`：文本长度；`maxlength` 还会在输入时直接阻止超长输入。
- `min` / `max` / `step`：数值、日期范围与步长。

触发时机与表现：

- 默认在**点击提交按钮（表单提交）时**触发整表校验；发现第一个无效字段时**阻止提交**、弹出浏览器原生气泡提示，并把焦点移到该字段。
- 输入过程中不校验（`:valid` / `:invalid` 伪类状态会实时变化，可用于样式反馈，但需配合 `:user-invalid` 或 JS 避免一打开页面就红框）。
- 校验通过与否可从 JS 读取：`input.validity.valid`、`form.checkValidity()`。

关键细节：

- **空值 + 非 required 的 `type="email"` 是合法的**——格式校验只作用于非空值。
- `<form novalidate>` 会关闭原生校验，转为由 JS 接管。
- 原生校验不能替代服务端校验，只是提升体验的即时反馈层。

**评分维度**：
- 列举至少 5 种校验手段（35%）
- 说清提交时触发、阻止提交、聚焦首个无效字段（30%）
- 知道 pattern 整体匹配、空值跳过格式校验（20%）
- 提到原生校验不替代服务端校验（15%）

**常见错误**：
- 以为 `type="email"` 会拒绝空值（空值合法，需配合 `required`）
- 在 `pattern` 里手动加 `^` `$`，遇到特殊字符时写出错误的双重转义正则
- 只靠前端校验就信任提交数据，服务端不做二次校验

**延伸追问**：
- 如果候选人答对了，可追问：如何在不弹浏览器气泡的情况下拿到校验结果？（`checkValidity` / `novalidate` + `invalid` 事件）
- 如果候选人答错了，可引导：用户没填邮箱直接点提交，type="email" 会拦住吗？

**相关题目**：
- [FB-06-CO-B-022 `<label>` 与表单控件有哪几种关联方式？为什么必须关联？](#FB-06-CO-B-022)
- [level-01-foundation/F06-html-css/03-面试题.md](../../level-01-foundation/F06-html-css/03-面试题.md)

**参考资源**：
- [MDN - 表单数据校验](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Forms/Form_validation)

**口头回答版**：
> HTML5 原生校验包括 required、type 等于 email 和 number 的内建格式、pattern 正则、minlength/maxlength、min/max/step。默认在表单提交时触发整表校验，发现无效字段会阻止提交、弹出气泡并聚焦到第一个错误字段。两个关键细节：pattern 是整体匹配不用加首尾锚点；空值且非 required 时格式校验直接放行。原生校验只是体验层，服务端必须二次校验。

---

---

<a id="FB-06-CO-B-024"></a>
### FB-06-CO-B-024：`<video>` 和 `<audio>` 有哪些常用属性？autoplay 有什么限制？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：video、audio、媒体元素、autoplay、preload
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举 `<video>` / `<audio>` 的常用属性，并说明浏览器对自动播放的限制策略。

**参考答案**：

常用属性：

- `src`：媒体地址；也可用多个 `<source>` 子元素提供不同格式，浏览器按顺序选择第一个支持的。
- `controls`：显示浏览器原生控制条。
- `autoplay`：自动播放（受策略限制，见下）。
- `muted`：静音。
- `loop`：循环播放。
- `preload`：预加载策略，`none`（不预载）、`metadata`（只载元数据，拿到时长/尺寸）、`auto`（尽量预载）；只是提示，浏览器可自行决定。
- `poster`：视频封面图，播放前显示。
- `playsinline`：禁止 iOS Safari 强制全屏播放，内联播放必备。

```html
<video controls preload="metadata" poster="cover.jpg" playsinline muted>
  <source src="movie.webm" type="video/webm">
  <source src="movie.mp4" type="video/mp4">
</video>
```

自动播放限制（Chrome 等现代浏览器）：

- **带声音的自动播放默认被禁止**。允许自动播放的条件：`muted` 静音自动播放、用户已与页面发生过交互、或站点媒体参与度指数（MEI）足够高。
- 因此"进入页面自动播放背景视频"的标准写法是 `autoplay muted playsinline`。
- `video.play()` 返回 Promise，自动播放被拒绝时会 reject（`NotAllowedError`），代码里应 catch 并降级为显示播放按钮。

**评分维度**：
- 列举至少 5 个常用属性并说明作用（40%）
- 说清 autoplay 需 muted 或用户交互（30%）
- 提到 playsinline 与 iOS 全屏问题（15%）
- 知道 play() 返回 Promise、可能被 reject（15%）

**常见错误**：
- 只写 `autoplay` 不加 `muted`，导致多数浏览器中视频不播放且无任何报错提示
- 在移动端忘记 `playsinline`，iOS 上一点播放就强制全屏
- 对 `preload="none"` 的页面仍在加载时读 `duration`，拿到 `NaN`

**延伸追问**：
- 如果候选人答对了，可追问：如何实现"静音自动播放，用户点击后取消静音"？
- 如果候选人答错了，可引导：为什么本地打开页面视频能自动播放，部署到线上就不行了？

**相关题目**：
- [FB-06-CO-A-021 为什么 Chrome 中直接给 video.src 赋 m3u8 播不了？HLS 与 MSE 的原理是什么？](#FB-06-CO-A-021)
- [level-01-foundation/F06-html-css/03-面试题.md](../../level-01-foundation/F06-html-css/03-面试题.md)

**参考资源**：
- [MDN - video](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/video)
- [MDN - 自动播放指南](https://developer.mozilla.org/zh-CN/docs/Web/Media/Guides/Autoplay)

**口头回答版**：
> 常用属性有 src 或 source 子元素、controls、autoplay、muted、loop、preload、poster、playsinline。自动播放的限制是：带声音的自动播放默认被禁，只有静音、用户已交互或媒体参与度够高才允许，所以背景视频的标准写法是 autoplay 加 muted 加 playsinline。play 方法返回 Promise，被拒绝时会 reject，需要 catch 后降级为显示播放按钮。

---

---

<a id="FB-06-CO-B-025"></a>
### FB-06-CO-B-025：`<img>` 的 alt 属性有什么作用？怎么写才规范？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：img、alt、可访问性、SEO、图片
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 `<img>` 的 alt 属性的作用，并给出编写规范，包括什么情况下可以留空。

**参考答案**：

alt（替代文本）的作用：

1. **屏幕阅读器播报**：视障用户听到的就是 alt 文本，它是图片内容的等价替代。
2. **加载失败兜底**：图片 404 或加载失败时，浏览器显示 alt 文本。
3. **SEO**：搜索引擎通过 alt 理解图片内容，影响图片搜索排名。

编写规范：

- 描述图片**传达的信息和功能**，而不是罗列画面细节。同一张图在不同语境下 alt 不同：商品页的图写商品名，新闻配图写新闻要点。
- **不要以"图片/照片/图像"开头**——读屏软件本就会播报"图像"角色，写了会重复。
- 简洁，一般不超过一两句话；复杂图表（数据图）应在正文或 `<figcaption>` 中提供长描述。
- **装饰性图片**（纯美化、不传递信息，如分隔花纹）应写空 alt：`alt=""`。读屏软件遇到空 alt 会**跳过**这张图；而**不写 alt 属性**会让读屏软件转而播报文件名（如 "IMG underscore 4032"），体验极差。空 alt 和没有 alt 是两种完全不同的行为。
- 功能性图片（如 logo 链接、放大镜图标按钮）的 alt 应描述**功能**而非外观，如 `alt="返回首页"`。

**评分维度**：
- 说出读屏、加载失败、SEO 三大作用（40%）
- 知道装饰图用空 alt、且空 alt 与缺省 alt 行为不同（25%）
- 知道不写"图片"开头、描述信息而非外观（20%）
- 提到功能性图片描述功能（15%）

**常见错误**：
- 装饰性图片干脆不写 alt，导致读屏软件播报文件名
- 所有图片统一写 `alt="图片"` 或复制粘贴同一段文本
- 用 title 属性替代 alt（title 只在 hover 时提示，读屏支持不一致）

**延伸追问**：
- 如果候选人答对了，可追问：图表类复杂图片仅靠一句话 alt 不够，怎么做？
- 如果候选人答错了，可引导：`alt=""` 和省略 alt 属性，读屏软件分别怎么处理？

**相关题目**：
- [FB-06-CO-B-001 什么是语义化 HTML？为什么要使用语义化标签？](#FB-06-CO-B-001)
- [level-01-foundation/F07-a11y/03-面试题.md](../../level-01-foundation/F07-a11y/03-面试题.md)

**参考资源**：
- [MDN - img 的 alt](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/img)

**口头回答版**：
> alt 有三大作用：读屏软件播报给视障用户、图片加载失败时的兜底文本、帮助搜索引擎理解图片内容。写法上描述图片传达的信息和功能，不要用图片照片开头；装饰性图片写空 alt，读屏会跳过它，注意空 alt 和完全不写 alt 行为不同，不写会导致读屏播报文件名；功能性图片比如 logo 链接，alt 要描述功能，比如返回首页。

---

---

<a id="FB-06-CO-B-026"></a>
### FB-06-CO-B-026：`<title>` 和 `<meta name="description">` 对 SEO 有什么作用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：SEO、title、meta description、搜索摘要
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 `<title>` 和 `<meta name="description">` 各自对 SEO 的作用，以及编写时的注意事项。

**参考答案**：

`<title>`：

- 是**直接的排名因素**之一，搜索引擎用它来理解页面主题。
- 显示在搜索结果标题、浏览器标签页、收藏夹默认名称中。
- 注意事项：每个页面**唯一**；核心关键词靠前；长度控制在约 50-60 个字符（约 25-30 个汉字），超出会被截断或被 Google 重写。

`<meta name="description">`：

- **不是直接排名因素**，但会作为搜索结果摘要展示，直接影响**点击率（CTR）**，CTR 又间接影响排名。
- 应准确概括页面内容并包含目标关键词（搜索词会在摘要中高亮），长度约 70-160 个字符。
- 不写或写得太差时，Google 会从正文中自动截取片段作为摘要，结果不可控。

```html
<title>无线降噪耳机 WH-1000XM5 - 品牌官网</title>
<meta name="description" content="WH-1000XM5 无线降噪耳机，搭载双芯片降噪，30 小时续航，支持 LDAC。立即查看参数与价格。">
```

注意：两者都是"提示"而非"指令"，Google 认为不合适时会自行改写标题和摘要；写得好、与内容匹配才能最大程度被采用。

**评分维度**：
- 说清 title 是排名因素、出现在 SERP 标题（30%）
- 说清 description 影响 CTR 而非直接排名（30%）
- 给出唯一性、长度等编写要点（25%）
- 知道搜索引擎可能自行改写（15%）

**常见错误**：
- 全站所有页面共用同一个 title
- 在 description 里堆砌关键词，结果被判定为垃圾摘要并被 Google 弃用
- SPA 所有路由共用一个 title 和 description，收录结果千篇一律

**延伸追问**：
- 如果候选人答对了，可追问：SPA 项目里如何让每个路由有独立的 title 和 description？
- 如果候选人答错了，可引导：description 写得再好能直接提升排名吗？它影响的是什么？

**相关题目**：
- [FB-06-CO-B-027 Open Graph 协议是什么？常用 og 标签有哪些？](#FB-06-CO-B-027)
- [level-01-foundation/F06-html-css/03-面试题.md](../../level-01-foundation/F06-html-css/03-面试题.md)

**参考资源**：
- [Google 搜索中心 - 标题链接与摘要](https://developers.google.com/search/docs/appearance/title-link)

**口头回答版**：
> title 是直接的排名因素，显示在搜索结果标题和浏览器标签页上，要求每页唯一、关键词靠前、控制在五六十个字符以内。description 不是直接排名因素，但作为搜索结果摘要直接影响点击率，长度一百六十字以内，包含目标关键词可以获得高亮。两者都只是提示，写得不好 Google 会自行改写或从正文截取。

---

---

<a id="FB-06-CO-B-027"></a>
### FB-06-CO-B-027：Open Graph 协议是什么？常用 og 标签有哪些？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：Open Graph、og 标签、社交分享、meta、SEO
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请介绍 Open Graph 协议的作用，列举常用的 og 标签，并说明配置时的注意事项。

**参考答案**：

Open Graph（OGP）是 Facebook 提出的协议，通过一组 `<meta property="og:*">` 标签告诉社交平台（微信、微博、Twitter/X、Slack 等）抓取链接时**如何渲染分享卡片**——标题、摘要、缩略图。没有 og 标签时，平台只能自行猜测，卡片效果不可控。

常用标签：

```html
<meta property="og:title" content="页面标题">
<meta property="og:type" content="website">
<meta property="og:url" content="https://example.com/page">
<meta property="og:image" content="https://example.com/cover.png">
<meta property="og:description" content="分享卡片上的摘要">
<meta property="og:site_name" content="站点名">
```

Twitter/X 使用自己的 `twitter:card` 系列标签（如 `summary_large_image`），未提供时多数情况下会回退读取 og 标签。

注意事项：

1. **`og:image` 必须是绝对 URL**（含协议和域名），相对路径会导致抓不到图。
2. 推荐图片尺寸 1200×630，文件不宜过大，部分平台对大小和比例有限制。
3. **社交平台的爬虫不执行 JavaScript**，og 标签必须出现在初始 HTML 中——SPA 需要 SSR、预渲染或动态渲染，否则分享出去没有卡片。
4. 平台会缓存抓取结果，修改 og 后可能需要平台的调试工具（如 Facebook Sharing Debugger）刷新缓存。

**评分维度**：
- 说清 og 用于社交分享卡片（25%）
- 列举至少 4 个 og 标签（25%）
- 提到 og:image 绝对路径与尺寸（20%）
- 知道爬虫不执行 JS、SPA 需 SSR/预渲染（20%）
- 提到平台缓存问题（10%）

**常见错误**：
- og:image 用相对路径，线上分享卡片无图
- SPA 页面在客户端 JS 里动态写 og 标签，爬虫完全抓不到
- 改了 og:image 后认为"不生效"，实际是平台缓存未刷新

**延伸追问**：
- 如果候选人答对了，可追问：一个纯 CSR 的 React 站点要支持微信分享卡片，有哪些方案？
- 如果候选人答错了，可引导：把链接粘到微信里，标题和图片是从哪里来的？

**相关题目**：
- [FB-06-CO-B-026 `<title>` 和 `<meta name="description">` 对 SEO 有什么作用？](#FB-06-CO-B-026)
- [FB-06-SC-B-002 活动落地页要被搜索引擎收录并能生成社交分享卡片，head 里应该配置什么？](#FB-06-SC-B-002)

**参考资源**：
- [Open Graph 协议官网](https://ogp.me/)

**口头回答版**：
> Open Graph 是 Facebook 提出的协议，通过 og 系列 meta 标签告诉社交平台抓取链接时如何渲染分享卡片。常用标签有 og:title、og:type、og:url、og:image、og:description、og:site_name。三个关键注意事项：og:image 必须是绝对 URL，推荐 1200 乘 630；社交平台爬虫不执行 JavaScript，SPA 必须 SSR 或预渲染才能被抓到；平台有缓存，改完可能要用官方调试工具刷新。

---

---

<a id="FB-06-CO-B-028"></a>
### FB-06-CO-B-028：aria-label、aria-labelledby、aria-describedby 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：aria-label、aria-labelledby、aria-describedby、可访问名称、无障碍
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 `aria-label`、`aria-labelledby`、`aria-describedby` 三个属性的用途、取值方式和使用优先级。

**参考答案**：

三者都服务于可访问性，但职责不同：

- **`aria-label`**：直接提供一个**字符串**作为元素的可访问名称（accessible name），不依赖可见文本。典型场景：纯图标按钮 `<button aria-label="关闭">×</button>`。
- **`aria-labelledby`**：值是一个或多个**元素 id**（空格分隔），用这些元素的**可见文本**拼接成可访问名称。优先复用页面上已有的可见文字，保证读屏内容与视觉内容一致、且随多语言翻译自动更新。
- **`aria-describedby`**：提供**补充描述**而非名称，如输入框的格式提示、错误信息。读屏软件先报名称和角色，再播报描述。

可访问名称的计算优先级（简化）：`aria-labelledby` > `aria-label` > 原生 label / 元素内容。同时设置时，`aria-labelledby` 会胜出并覆盖其他来源。

```html
<h2 id="dlg-title">删除确认</h2>
<p id="dlg-desc">删除后不可恢复。</p>
<div role="dialog" aria-labelledby="dlg-title" aria-describedby="dlg-desc">
  ...
</div>
```

选择建议：能用可见文本就用 `aria-labelledby` 引用它；没有可见文本才用 `aria-label`；附加说明、错误提示用 `aria-describedby`。

**评分维度**：
- 说清 aria-label 提供字符串名称（25%）
- 说清 aria-labelledby 引用可见元素 id（25%）
- 说清 aria-describedby 是补充描述而非名称（25%）
- 知道名称计算优先级及一致性/翻译收益（25%）

**常见错误**：
- 用 aria-describedby 给图标按钮提供名称（描述不是名称，按钮仍无 accessible name）
- 同时写 aria-label 和 aria-labelledby，却不知道后者会覆盖前者
- aria-labelledby 指向的 id 不存在或拼错，导致名称丢失

**延伸追问**：
- 如果候选人答对了，可追问：一个对话框 role="dialog" 如何同时关联标题和说明文字？
- 如果候选人答错了，可引导：纯图标按钮上 aria-label 和 aria-describedby 哪个能让读屏报出按钮名字？

**相关题目**：
- [FB-06-CO-A-018 ARIA 第一规则是什么？role 和 aria-* 属性是什么关系？](#FB-06-CO-A-018)
- [level-01-foundation/F07-a11y/03-面试题.md](../../level-01-foundation/F07-a11y/03-面试题.md)

**参考资源**：
- [MDN - aria-label](https://developer.mozilla.org/zh-CN/docs/Web/Accessibility/ARIA/Attributes/aria-label)
- [MDN - aria-labelledby](https://developer.mozilla.org/zh-CN/docs/Web/Accessibility/ARIA/Attributes/aria-labelledby)

**口头回答版**：
> aria-label 直接给一个字符串作为可访问名称，适合纯图标按钮。aria-labelledby 引用一个或多个元素的 id，用它们的可见文本拼成名称，好处是读屏和视觉一致、随翻译自动更新。aria-describedby 是补充描述不是名称，比如输入框的格式提示和错误信息。名称计算上 aria-labelledby 优先级最高，会覆盖 aria-label。原则是能用可见文本就用 labelledby，没有再退到 aria-label。

---

---

<a id="FB-06-CO-B-029"></a>
### FB-06-CO-B-029：`<script>` 的 defer 和 async 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：script、defer、async、加载阻塞、DOMContentLoaded
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较普通 `<script>`、`<script async>`、`<script defer>` 三种方式的下载与执行时机差异。

**参考答案**：

- **普通脚本**：HTML 解析遇到 `<script src>` 时**暂停解析**，下载并执行完脚本后才继续解析——这就是"阻塞渲染/阻塞解析"的来源。
- **`async`**：下载与 HTML 解析**并行**；下载完成后**立即执行**（执行时会暂停解析）。多个 async 脚本**执行顺序不确定**，谁先下载完谁先执行。适合独立的第三方脚本（统计、广告），不依赖其他脚本、也不被其他脚本依赖。
- **`defer`**：下载与解析并行；**等整个文档解析完成后**才执行，且在 `DOMContentLoaded` 事件**之前**；多个 defer 脚本**严格按文档顺序执行**。适合有依赖关系、需要操作完整 DOM 的业务脚本。

补充细节：

- `async` 和 `defer` **只对外部脚本（有 src）生效**，内联脚本会被忽略。
- `DOMContentLoaded` 会等待 defer 脚本执行完才触发，但不会等 async 脚本。
- 现代实践中，把脚本放 `</body>` 前与 `defer` 效果接近，但 defer 让下载更早开始（解析到 head 时即发起），且不阻塞解析过程。

```html
<script src="analytics.js" async></script>
<script src="vendor.js" defer></script>
<script src="app.js" defer></script>
```

**评分维度**：
- 说清普通脚本阻塞解析（20%）
- 说清 async 并行下载、下载完立即执行、无序（30%）
- 说清 defer 并行下载、解析完按序执行、先于 DOMContentLoaded（30%）
- 知道仅对外部脚本生效及适用场景（20%）

**常见错误**：
- 认为 async 脚本按书写顺序执行（实际按下载完成顺序）
- 给内联脚本加 defer 并期待生效
- 有依赖关系的脚本用 async，导致偶发的"xxx is not defined"

**延伸追问**：
- 如果候选人答对了，可追问：async 脚本执行时 HTML 解析处于什么状态？脚本里能安全操作 body 末尾的 DOM 吗？
- 如果候选人答错了，可引导：两个有依赖关系的脚本 a.js、b.js 都用 async，会出现什么问题？

**相关题目**：
- [FB-06-CA-A-004 分析下面 HTML 中各脚本的执行顺序](#FB-06-CA-A-004)
- [FB-06-CO-A-019 CSS 会阻塞渲染吗？会阻塞脚本执行吗？](#FB-06-CO-A-019)

**参考资源**：
- [MDN - script 的 defer 与 async](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/script)

**口头回答版**：
> 普通脚本会暂停 HTML 解析，下载执行完才继续。async 下载与解析并行，下载完立即执行，多个 async 之间顺序不保证，适合统计这类独立脚本。defer 同样并行下载，但等文档解析完成后按书写顺序执行，并且在 DOMContentLoaded 之前，适合有依赖关系的业务脚本。注意两者都只对外部脚本生效，内联脚本会被忽略。

---

---

<a id="FB-06-SC-B-001"></a>
### FB-06-SC-B-001：设计一个可访问的登录表单，说明 HTML 结构与校验反馈方案。

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：登录表单、可访问性、autocomplete、aria-invalid、错误提示
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请实现一个包含邮箱、密码字段的登录表单，要求：键盘可完整操作、屏幕阅读器可用、密码管理器可识别、校验失败时有清晰的错误提示。给出 HTML 结构并说明设计决策。

**参考答案**：

```html
<form id="login-form" novalidate>
  <div class="field">
    <label for="email">邮箱</label>
    <input id="email" name="email" type="email" required
           autocomplete="username"
           aria-describedby="email-error">
    <p class="error" id="email-error" role="alert" hidden></p>
  </div>

  <div class="field">
    <label for="pwd">密码</label>
    <input id="pwd" name="password" type="password" required minlength="8"
           autocomplete="current-password"
           aria-describedby="pwd-error">
    <p class="error" id="pwd-error" role="alert" hidden></p>
  </div>

  <button type="submit">登录</button>
</form>
```

设计决策：

1. **每个字段都有显式 label 关联**，不靠 placeholder 充当标签。
2. **`autocomplete="username"` / `"current-password"`**：让浏览器和密码管理器正确识别并自动填充，这是可访问性规范（WCAG 1.3.5）的一部分。
3. **`type="email"` + `required` + `minlength`**：获得原生约束校验；同时移动端自动调起带 `@` 的键盘。
4. **错误提示**：错误文本通过 `aria-describedby` 与输入框关联，加上 `role="alert"`（或所在容器 `aria-live="polite"`）让读屏软件在错误出现时自动播报；校验失败时给输入框设置 `aria-invalid="true"`。
5. **焦点管理**：提交校验失败后，把焦点移动到第一个错误字段，键盘用户无需重新 Tab 寻找。
6. 使用 `novalidate` 接管校验只是为了统一自定义错误样式；若不写 JS，应去掉 `novalidate` 保留浏览器原生气泡。
7. 提交按钮使用原生 `<button type="submit">`，回车即可提交。

**评分维度**：
- label 显式关联 + autocomplete 正确（25%）
- 使用原生 type/required 约束（20%）
- 错误提示的 aria-invalid / aria-describedby / role=alert 方案（30%）
- 焦点管理（15%）
- 提交按钮与回车提交（10%）

**常见错误**：
- 用 placeholder 当标签，密码管理器和读屏软件都无法识别字段含义
- 错误信息只改变输入框边框颜色，读屏用户完全感知不到
- 校验失败后焦点仍停留在提交按钮上，键盘用户要重新遍历整个表单

**延伸追问**：
- 如果候选人答对了，可追问：服务端返回"账号或密码错误"时，这个错误应该怎么呈现给读屏用户？
- 如果候选人答错了，可引导：一个读屏用户 Tab 到密码框时，你的页面会播报什么？

**相关题目**：
- [FB-06-CO-B-022 `<label>` 与表单控件有哪几种关联方式？为什么必须关联？](#FB-06-CO-B-022)
- [FB-06-SC-A-006 设计一个多步骤注册表单，含分步校验与错误汇总](#FB-06-SC-A-006)

**参考资源**：
- [MDN - autocomplete](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Attributes/autocomplete)
- [WAI - 表单教程](https://www.w3.org/WAI/tutorials/forms/)

**口头回答版**：
> 结构上每个字段用 label 显式关联，邮箱和密码分别配 autocomplete 为 username 和 current-password 让密码管理器识别；用 type 等于 email、required、minlength 获得原生校验；错误提示通过 aria-describedby 关联到输入框，错误容器加 role 等于 alert 让读屏自动播报，同时设置 aria-invalid；校验失败后把焦点移到第一个错误字段；提交用原生 button，保证回车可提交。整个表单键盘可以完整走通。

---

---

<a id="FB-06-SC-B-002"></a>
### FB-06-SC-B-002：活动落地页要被搜索引擎收录并能生成社交分享卡片，head 里应该配置什么？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：SEO、meta、Open Graph、结构化数据、canonical
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
你负责一个新品发布会活动落地页，运营要求：百度/Google 能收录且摘要友好、分享到微信和微博时有标题图片卡片、页面在移动端正常缩放。请给出 `<head>` 中需要配置的完整 meta 方案并说明理由。

**参考答案**：

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>2025 春季新品发布会 - 品牌名</title>
  <meta name="description" content="3 月 20 日线上直播，发布全新一代降噪耳机，预约直播抽好礼。">
  <link rel="canonical" href="https://example.com/event/2025-spring">

  <!-- 社交分享卡片 -->
  <meta property="og:type" content="website">
  <meta property="og:title" content="2025 春季新品发布会">
  <meta property="og:description" content="3 月 20 日线上直播，预约抽好礼。">
  <meta property="og:image" content="https://example.com/event/share-cover.png">
  <meta property="og:url" content="https://example.com/event/2025-spring">
  <meta name="twitter:card" content="summary_large_image">

  <!-- 结构化数据：让搜索结果展示活动时间等富摘要 -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Event",
    "name": "2025 春季新品发布会",
    "startDate": "2025-03-20T20:00:00+08:00",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OnlineEventAttendanceMode",
    "location": { "@type": "VirtualLocation", "url": "https://example.com/event/2025-spring" },
    "organizer": { "@type": "Organization", "name": "品牌名", "url": "https://example.com" }
  }
  </script>
</head>
```

理由说明：

1. **charset 最先声明**：避免中文乱码影响解析与收录。
2. **viewport**：移动端正常渲染，移动友好性是 Google 排名因素之一。
3. **title + description**：收录的标题与摘要来源，每页唯一、包含关键词。
4. **canonical**：活动页常有带追踪参数（utm_*）的分享链接，canonical 指向干净地址，避免重复内容稀释权重。
5. **og 系列 + twitter:card**：社交分享卡片；og:image 必须绝对 URL。
6. **JSON-LD 结构化数据**：让搜索引擎理解这是"活动"，有机会展示时间地点等富摘要。
7. **前提**：爬虫不执行 JS，以上内容必须来自 SSR/预渲染的初始 HTML；纯 CSR 页面等于没有这些配置。

**评分维度**：
- title/description/canonical 完整且说明理由（25%）
- og 系列完整、og:image 绝对路径（25%）
- JSON-LD 结构化数据（20%）
- viewport 与 charset（15%）
- 提到爬虫不执行 JS、需 SSR/预渲染（15%）

**常见错误**：
- 用 React 客户端渲染，这些标签在初始 HTML 里根本不存在
- og:image 用相对路径或超过平台大小限制
- 带 utm 参数的分享链接未配 canonical，产生大量重复收录

**延伸追问**：
- 如果候选人答对了，可追问：活动结束后这个页面怎么处理对 SEO 最友好？（301 到新品页 / 保留并更新内容，而非 404）
- 如果候选人答错了，可引导：微信里分享这个链接，卡片图是怎么取到的？

**相关题目**：
- [FB-06-CO-B-026 `<title>` 和 `<meta name="description">` 对 SEO 有什么作用？](#FB-06-CO-B-026)
- [FB-06-CO-B-027 Open Graph 协议是什么？常用 og 标签有哪些？](#FB-06-CO-B-027)

**参考资源**：
- [Google 搜索中心 - 结构化数据](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)

**口头回答版**：
> head 里依次配置：charset 防乱码；viewport 保证移动端渲染；唯一的 title 和 description 作为收录标题摘要；canonical 指向干净地址，避免带追踪参数的链接稀释权重；og 系列加 twitter:card 生成分享卡片，og:image 必须绝对路径；再加 JSON-LD 的 Event 结构化数据争取富摘要。最关键的前提是爬虫不执行 JS，这些必须由 SSR 或预渲染输出到初始 HTML。

---

---

<a id="FB-06-CA-B-001"></a>
### FB-06-CA-B-001：分析下面代码的可访问性问题。

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：div 按钮、可访问性、键盘操作、role、tabindex
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<div class="toolbar">
  <div class="icon-btn" onclick="undo()">↩</div>
  <div class="icon-btn" onclick="redo()">↪</div>
  <div class="icon-btn" onclick="save()">💾</div>
</div>
```

这是一个工具栏中的三个图标"按钮"。请指出这段代码存在的可访问性问题，并给出修复方案。

**参考答案**：

存在的问题：

1. **无法键盘聚焦**：`<div>` 不在 Tab 序中，键盘用户完全到达不了这些"按钮"。
2. **无键盘激活**：即使手动聚焦，Enter/Space 也不会触发 onclick——`onclick` 只响应指针点击。
3. **无角色语义**：读屏软件把它们当普通文本播报"↩"，用户不知道这是可点击的按钮。
4. **无可访问名称**：图标的含义只有视觉用户能理解，读屏只能念出符号本身（有的符号甚至不播报）。

修复方案一（推荐，用原生元素）：

```html
<div class="toolbar">
  <button type="button" class="icon-btn" onclick="undo()" aria-label="撤销">↩</button>
  <button type="button" class="icon-btn" onclick="redo()" aria-label="重做">↪</button>
  <button type="button" class="icon-btn" onclick="save()" aria-label="保存">💾</button>
</div>
```

原生 `<button>` 自动获得聚焦、Enter/Space 激活、按钮角色；`aria-label` 提供可访问名称。注意显式 `type="button"`，避免在表单内时默认成为提交按钮。

修复方案二（确实不能用 button 时的兜底）：

```html
<div class="icon-btn" role="button" tabindex="0"
     aria-label="撤销"
     onclick="undo()"
     onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();undo();}">↩</div>
```

需要自己补齐 role、tabindex、键盘事件（还要处理 Space 默认滚动），明显比方案一繁琐且易错——这正是 ARIA 第一规则"优先使用原生语义元素"的原因。

**评分维度**：
- 指出不可聚焦、不可键盘激活（30%）
- 指出无角色与无可访问名称（30%）
- 给出 button + aria-label 修复方案（25%）
- 知道兜底方案的完整补丁及繁琐性（15%）

**常见错误**：
- 只补 `tabindex="0"` 就认为解决了键盘可访问性（仍缺 Enter/Space 激活逻辑）
- 用 emoji 符号当名称而不加 aria-label，读屏播报"软盘"等不可控结果
- 给 div 加了 role="button" 但忘记 `tabindex`，仍然无法聚焦

**延伸追问**：
- 如果候选人答对了，可追问：Space 键在 button 上是 keydown 触发还是 keyup 触发？为什么自定义实现要关心这个？
- 如果候选人答错了，可引导：把鼠标拔掉，只用键盘，能完成"保存"操作吗？

**相关题目**：
- [FB-06-CO-B-021 为什么应该用 `<button>` 而不是 `<div>` 模拟按钮？](#FB-06-CO-B-021)
- [FB-06-CA-A-005 分析下面代码中的 ARIA 误用](#FB-06-CA-A-005)

**参考资源**：
- [WAI-ARIA 实践 - Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

**口头回答版**：
> 这段代码有四个问题：div 不能 Tab 聚焦、Enter 和 Space 不会触发点击、读屏不知道它是按钮、图标符号没有可访问名称。最佳修复是直接换成原生 button 并加 aria-label，聚焦、键盘激活、角色全部免费获得，注意显式写 type 等于 button。实在不能用 button 时，要补 role、tabindex 和 keydown 处理，还要 preventDefault 阻止 Space 滚屏，繁琐且易错，这正是优先用原生元素的原因。

---

---

<a id="FB-06-CA-B-002"></a>
### FB-06-CA-B-002：分析下面表单代码的校验行为。

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：表单校验、novalidate、checkValidity、invalid 事件、required
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<form id="reg" action="/register" method="post" novalidate>
  <input type="email" name="email" required>
  <input type="password" name="pwd" minlength="8">
  <button type="submit">注册</button>
</form>
<script>
  document.getElementById('reg').addEventListener('submit', () => {
    alert('提交成功');
  });
</script>
```

用户不填任何内容直接点击"注册"，会发生什么？为什么浏览器没有弹出校验提示？如何修复？

**参考答案**：

实际行为：表单**直接提交**到 `/register`，弹出"提交成功"。浏览器没有任何校验提示。

原因分析：

1. `<form>` 上的 **`novalidate`** 关闭了浏览器的原生约束校验，提交时不再检查 `required` / `type="email"` / `minlength`，也不会弹气泡。
2. submit 监听器中没有调用任何校验 API，也没有 `event.preventDefault()`，所以直接弹 alert 并提交。
3. 另外两个隐藏细节：
   - 密码框**没有 required**，空密码是合法的——`minlength` 只约束非空值。
   - 邮箱框即使填了非法格式，也因 novalidate 不会被拦截。

修复方案（自定义校验接管时）：

```html
<script>
  document.getElementById('reg').addEventListener('submit', (e) => {
    const form = e.target;
    if (!form.checkValidity()) {
      e.preventDefault();          // 阻止提交
      form.reportValidity();       // 显示浏览器原生提示气泡
      // 或：自定义渲染错误信息，并把焦点移到第一个无效字段
    }
  });
</script>
```

- `checkValidity()`：返回布尔值，校验失败时在各无效控件上派发 `invalid` 事件，但不显示 UI。
- `reportValidity()`：在 checkValidity 基础上额外显示浏览器原生提示气泡并聚焦第一个无效字段。
- 如果不需要自定义错误 UI，最简单的修复就是**删掉 `novalidate`**，让浏览器原生校验生效。

**评分维度**：
- 判断表单会直接提交、无校验提示（25%）
- 指出 novalidate 的作用（25%）
- 发现密码框缺 required、minlength 不约束空值（20%）
- 给出 checkValidity/reportValidity 或删除 novalidate 的修复（30%）

**常见错误**：
- 以为 novalidate 只是"换个校验样式"，不知道它完全关闭了校验拦截
- 认为 `minlength="8"` 能拦住空密码（空值跳过该约束，必须配 required）
- 在 submit 里调用 `checkValidity()` 后忘记 `preventDefault()`，校验失败仍然提交

**延伸追问**：
- 如果候选人答对了，可追问：`invalid` 事件冒泡吗？想在表单上统一监听所有字段的 invalid 事件怎么写？（不冒泡，需用捕获阶段 `addEventListener('invalid', fn, true)`）
- 如果候选人答错了，可引导：novalidate 这个属性字面上是什么意思？

**相关题目**：
- [FB-06-CO-B-023 HTML5 原生表单校验有哪些属性？浏览器何时触发校验？](#FB-06-CO-B-023)
- [FB-06-CO-A-017 Constraint Validation API 有哪些核心成员？如何自定义校验？](#FB-06-CO-A-017)

**参考资源**：
- [MDN - novalidate](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/form#novalidate)
- [MDN - checkValidity](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLFormElement/checkValidity)

**口头回答版**：
> 不填内容点注册，表单会直接提交并弹提交成功。原因是 form 上的 novalidate 关闭了浏览器原生校验，而 submit 监听里没有任何校验调用也没 preventDefault。两个隐藏问题：密码框没写 required，空值会跳过 minlength 约束；邮箱格式错了同样不会被拦。修复要么删掉 novalidate 用原生校验，要么在 submit 里用 checkValidity 判断、失败时 preventDefault 并调 reportValidity 显示提示。

---

---

<a id="FB-06-CA-B-003"></a>
### FB-06-CA-B-003：分析下面 head 中资源的加载与执行顺序。

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：加载阻塞、CSSOM、脚本执行、预加载扫描器
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<head>
  <script src="a.js"></script>
  <link rel="stylesheet" href="b.css">
  <script src="c.js"></script>
</head>
<body>
  <h1>Hello</h1>
</body>
```

假设三个资源体积相近、网络正常。请描述：页面解析与渲染的整个过程？c.js 什么时候执行？为什么？

**参考答案**：

过程拆解：

1. 解析器遇到 `a.js`：**暂停 HTML 解析**，等待 a.js 下载并执行完毕，才继续向下解析。这是同步脚本的阻塞行为。
2. a.js 执行完后遇到 `b.css`：CSS 下载**不阻塞 HTML 解析**，解析器继续向下走（同时 preload scanner 早已发现 a/b/c 三个资源并并行发起下载）。
3. 遇到 `c.js`：同步脚本需要立即执行，但浏览器必须**先等 b.css 下载并构建完 CSSOM**，才执行 c.js。
4. c.js 执行完，解析 body，`<h1>` 进入 DOM。渲染（首屏绘制）还要等 CSSOM 就绪——即 b.css 到位之后才会开始。

关键结论：**c.js 的执行被 b.css 阻塞了**。原因是脚本可能读取样式信息（如 `getComputedStyle`、元素的 offsetWidth），浏览器必须保证脚本执行时拿到的是应用了所有前置样式表之后的最新样式，所以"脚本执行"与"前置 CSS"之间存在隐式依赖。同理，**渲染也被 CSS 阻塞**——没有 CSSOM 就无法合成 Render Tree，浏览器宁可白屏也不渲染未样式化的内容（避免 FOUC）。

反直觉点：CSS 不阻塞 HTML **解析**，但会阻塞**渲染**和其后的**脚本执行**。

优化方向：a.js、c.js 加 `defer`；非关键 CSS 异步加载。

**评分维度**：
- 说清 a.js 阻塞解析（20%）
- 说清 CSS 不阻塞解析但阻塞渲染（25%）
- 说清 c.js 等待 CSSOM 才能执行及原因（35%）
- 提到 preload scanner 并行下载（10%）
- 给出 defer / 异步 CSS 优化方向（10%）

**常见错误**：
- 认为"CSS 会阻塞 HTML 解析"（解析不停，停的是渲染和脚本执行）
- 认为 c.js 不受 b.css 影响（忽略了脚本对样式的隐式依赖）
- 认为三个资源串行下载（preload scanner 会提前并行发起请求）

**延伸追问**：
- 如果候选人答对了，可追问：把 a.js 改成 async，b.css 和 c.js 的行为会变化吗？（c.js 仍等 b.css；a.js 下载完立即执行且不再等 a 之前的 CSS——head 中它之前没有 CSS）
- 如果候选人答错了，可引导：脚本里如果有一行 `getComputedStyle(h1)`，浏览器如何保证读到正确的颜色？

**相关题目**：
- [FB-06-CO-B-029 `<script>` 的 defer 和 async 有什么区别？](#FB-06-CO-B-029)
- [FB-06-CO-A-019 CSS 会阻塞渲染吗？会阻塞脚本执行吗？](#FB-06-CO-A-019)

**参考资源**：
- [web.dev - 渲染阻塞资源](https://web.dev/articles/render-blocking-resources)

**口头回答版**：
> a.js 会暂停 HTML 解析，下载执行完才继续。b.css 的下载不阻塞解析，preload scanner 早就并行发起了三个请求。关键在于 c.js：它必须等 b.css 下载并构建完 CSSOM 才能执行，因为脚本可能读取计算样式，浏览器要保证它读到应用了前置样式表后的最新结果。同理首屏渲染也要等 CSSOM。所以结论是 CSS 不阻塞解析，但阻塞渲染和后续脚本执行。优化方向是脚本加 defer、非关键 CSS 异步加载。

---

---

<a id="FB-06-CO-B-030"></a>
### FB-06-CO-B-030：Flex 布局中 flex: 1、flex: auto、flex: 0 0 auto 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：Flexbox、flex 简写、flex-grow、flex-shrink、flex-basis
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
`flex` 是 `flex-grow`、`flex-shrink`、`flex-basis` 三个属性的简写。请说明 `flex: 1`、`flex: auto`、`flex: 0 0 auto`（即不写 flex 时的默认值）三者展开后分别是什么，以及在等分布局、自适应填充场景下应该选哪个。

**参考答案**：

`flex` 简写的三个分量默认值是 `0 1 auto`，但**只写一个值时其余分量走简写的特殊默认规则**，这是最容易混淆的点：

- `flex: 1` → `flex: 1 1 0%`。注意 `flex-basis` 被重置为 `0%` 而不是 `auto`，即项目"内容宽度"不参与计算，所有项目从 0 开始按比例瓜分主轴空间。
- `flex: auto` → `flex: 1 1 auto`。`flex-basis: auto` 表示先按内容（或 width）确定基础尺寸，再把剩余空间按比例分配。
- `flex: 0 0 auto` → 不放大、不缩小、按内容定宽，等价于"固定尺寸项目"。

```css
/* 三个项目严格等分（无论内容长短） */
.item { flex: 1; }

/* 项目按内容定宽，多余空间仍按比例摊给各项目 */
.item { flex: auto; }

/* 项目固定为内容宽度，不参与空间分配 */
.item { flex: 0 0 auto; }
```

实际差异举例：两个项目内容分别是"短"和"一段很长很长的文本"，`flex: 1` 下两者等宽；`flex: auto` 下长文本项目更宽，剩余空间再均分。

常见搭配：等分卡片用 `flex: 1`（配合 `min-width: 0` 防溢出）；"内容自适应 + 占满剩余"的左文右按钮布局用 `flex: 1` 给文本区、`flex: 0 0 auto` 给按钮。

**评分维度**：
- 正确展开三个简写值（40%）：尤其说清 `flex: 1` 的 basis 是 `0%` 而非 `auto`
- 说清 flex-basis 0% 与 auto 的布局差异（30%）：内容是否参与基础尺寸计算
- 能举出对应使用场景（20%）：等分、自适应、固定
- 提到简写默认值陷阱（10%）：单值/双值写法的隐式重置

**常见错误**：
- 认为 `flex: 1` 等价于 `flex-grow: 1`，忽略了 basis 被隐式重置为 `0%`
- 用 `flex: auto` 做等分布局，结果内容多的列更宽，与预期不符
- 不知道 `flex` 默认值是 `0 1 auto`（可缩不可放），在内容溢出时排查方向错误

**延伸追问**：
- `flex: 1` 的项目里放了很长的无空格英文单词，为什么会撑破容器？怎么解决？（引出 `min-width: 0`）
- `flex: none` 展开是什么？

**相关题目**：
- [FB-06-CO-B-007 什么是 Flexbox？常用属性有哪些？](#FB-06-CO-B-007)
- [FB-06-CA-A-006 flex 子项文本溢出分析](#FB-06-CA-A-006)

**参考资源**：
- [MDN - flex](https://developer.mozilla.org/zh-CN/docs/Web/CSS/flex)
- [CSS 规范 - flex 简写](https://www.w3.org/TR/css-flexbox-1/#flex-property)

**口头回答版**：
> flex 是 grow、shrink、basis 三属性简写。flex: 1 等价 1 1 0%，basis 为 0%，项目从 0 开始按比例分空间，适合严格等分；flex: auto 等价 1 1 auto，先按内容定基础尺寸再分剩余空间；默认 0 0 auto 表示不放不缩按内容定宽。关键陷阱是单值简写会把 basis 重置为 0% 而不是 auto。

---

---

<a id="FB-06-CO-B-031"></a>
### FB-06-CO-B-031：Grid 布局中 auto-fill 和 auto-fit 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：CSS Grid、auto-fill、auto-fit、repeat、响应式网格
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
在使用 `repeat(auto-fill, ...)` 和 `repeat(auto-fit, ...)` 实现自适应网格时，两者的行为有什么区别？分别适用于什么场景？

**参考答案**：

两者都让浏览器根据容器宽度自动计算能放下多少列，区别在于**"放得下但没有项目填充的空轨道如何处理"**：

- `auto-fill`：保留空轨道。即使只有 2 个项目，容器能放 5 列时就创建 5 个轨道，后 3 个是空的，已有项目仍按 `minmax` 的最小值宽度排列。
- `auto-fit`：折叠空轨道。空轨道宽度被压为 0，已有项目会扩展（受 `minmax` 最大值约束）占满整行。

```css
.grid {
  display: grid;
  gap: 16px;
  /* 经典响应式卡片网格：每列最小 200px，最大均分 */
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}
```

用 5 个项目放进可容纳 8 列的容器观察：

- `auto-fill`：5 个项目各占 200px 左右，右侧留出约 3 列空白。
- `auto-fit`：5 个项目被拉伸均分整行宽度。

场景选择：

- 希望项目"占满整行、宽度弹性"（卡片墙、商品列表）→ `auto-fit` + `minmax(最小值, 1fr)`。
- 希望项目保持固定尺寸、左对齐排列（图标列表、头像墙）→ `auto-fill` + 固定轨道宽度。

**评分维度**：
- 说清空轨道的保留/折叠差异（40%）
- 能配合 minmax 写出经典响应式写法（25%）
- 各给出适用场景（25%）
- 提到两者在"项目恰好填满"时表现一致（10%）

**常见错误**：
- 认为两者完全等价，在 auto-fill 下期待项目自动拉伸占满整行
- 用 `auto-fit` 搭配 `minmax(200px, 200px)`（最大值写死），发现项目不拉伸后误以为 auto-fit 失效
- 混淆 `auto-fill`/`auto-fit` 只能用于显式网格的 repeat() 中，不能单独使用

**延伸追问**：
- 如果想让最后一行不足整行的项目不与上面行等宽（保持最小宽度），该怎么做？（提示：`auto-fill` 或改用 Flex + `flex-basis`）
- `minmax(200px, 1fr)` 中 fr 作为最大值时的计算时机是什么？

**相关题目**：
- [FB-06-CO-B-008 什么是 CSS Grid？和 Flexbox 有什么区别？](#FB-06-CO-B-008)
- [FB-06-SC-B-003 设计响应式卡片列表](#FB-06-SC-B-003)

**参考资源**：
- [MDN - repeat()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/repeat)
- [CSS Tricks - auto-fill vs auto-fit](https://css-tricks.com/auto-sizing-columns-css-grid-auto-fill-vs-auto-fit/)

**口头回答版**：
> auto-fill 和 auto-fit 都让浏览器按容器宽度自动算列数，区别在空轨道：auto-fill 保留空轨道，项目不拉伸，右侧留白；auto-fit 折叠空轨道，已有项目被拉伸占满整行。卡片墙要占满用 auto-fit 加 minmax(200px, 1fr)，固定尺寸左对齐列表用 auto-fill。

---

---

<a id="FB-06-CO-B-032"></a>
### FB-06-CO-B-032：什么是 IFC（行内格式化上下文）？为什么 vertical-align 经常"不生效"？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：IFC、行内格式化上下文、vertical-align、line-height、行盒
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 IFC（Inline Formatting Context）的概念与布局规则，并分析为什么对块级元素设置 `vertical-align: middle` 没有垂直居中效果，以及行内元素底部出现的"神秘空隙"是什么原因。

**参考答案**：

IFC 是行内级盒子的布局环境。当块容器内只包含行内级内容时（文本、`span`、`img`、`inline-block` 等），就建立 IFC。其核心规则：

1. 行内盒子在水平方向依次排列，放不下则折行。
2. 每一行被包裹在一个**行盒（line box）**中，行盒高度由该行内最高的盒子（含 `line-height`、`vertical-align` 的影响）决定。
3. 行内盒在垂直方向按基线（baseline）对齐，除非被 `vertical-align` 改变。

`vertical-align` 不生效的常见原因：

- `vertical-align` **只对行内级盒子（inline、inline-block）和表格单元格生效**，对块级元素无效。给块级 `div` 设 `vertical-align: middle` 属性和普通流无关，自然无效。
- 它控制的是**该盒子在行盒内**相对于基线的对齐，而不是"在父容器中垂直居中"。想居中应使用 flex/grid 的 `align-items` 或表格布局。

行内元素底部的"神秘空隙"：

```html
<div class="box">
  <img src="a.png">
</div>
```

`img` 是行内级替换元素，默认 `vertical-align: baseline`，基线下方要为字母降部（如 g、y 的下半截）预留空间（descender），所以图片底部与父容器之间会出现几像素空隙。解决方式任选其一：

```css
.box img { display: block; }            /* 脱离 IFC */
.box img { vertical-align: middle; }    /* 改为中线对齐 */
.box { font-size: 0; }                  /* 消除降部空间（不推荐，影响继承文本） */
.box { line-height: 0; }                /* 同上，慎用 */
```

**评分维度**：
- 说清 IFC 的行盒与基线对齐机制（30%）
- 指出 vertical-align 的作用对象是行内级盒而非块级盒（30%）
- 解释 descender 空隙成因（25%）
- 给出至少两种消除空隙的方案（15%）

**常见错误**：
- 给块级元素设置 `vertical-align: middle` 期待垂直居中
- 用 `line-height: 0` 消除图片空隙后，容器内文字全部重叠，又定位不到原因
- 认为空隙来自 margin 或 padding，在盒模型属性上反复排查

**延伸追问**：
- 为什么行内元素设置 `height` 无效但 `line-height` 能撑高行盒？
- BFC 和 IFC 的边界在哪里？一个 `inline-block` 元素内部是什么格式化上下文？（对内是 BFC/流式布局，对外是行内级盒）

**相关题目**：
- [FB-06-CO-B-011 什么是 BFC？如何创建 BFC？](#FB-06-CO-B-011)
- [FB-06-CO-P-001 深入解析 CSS 视觉格式化模型](#FB-06-CO-P-001)

**参考资源**：
- [MDN - vertical-align](https://developer.mozilla.org/zh-CN/docs/Web/CSS/vertical-align)
- [MDN - 视觉格式化模型](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Visual_formatting_model)

**口头回答版**：
> IFC 是行内级盒子的布局环境：行内盒水平排列、折行，每行形成行盒，行内盒默认按基线对齐。vertical-align 只对行内级盒和表格单元格生效，作用是盒在行盒内的对齐，所以给块级元素设置无效。图片底部空隙是因为 img 默认基线对齐，基线下要为字母降部预留空间，可用 display: block 或 vertical-align: middle 消除。

---

---

<a id="FB-06-CO-B-033"></a>
### FB-06-CO-B-033：伪类和伪元素有什么区别？请各举三个例子。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：伪类、伪元素、选择器进阶、::before、:hover
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 CSS 伪类（pseudo-class）与伪元素（pseudo-element）的本质区别、写法差异，并各举至少三个例子说明其用途。

**参考答案**：

本质区别：

- **伪类**：选中"处于某种状态/位置"的**已存在元素**，不创造新元素。写法是单冒号 `:`。
- **伪元素**：创建一个**文档树中不存在的虚拟元素**（或选中元素的一部分），可以对其单独设置样式。规范写法是双冒号 `::`，用于和伪类区分（`::before` 等少数伪元素为兼容也接受单冒号写法）。

伪类举例：

| 伪类 | 用途 |
|------|------|
| `:hover` / `:focus-visible` | 鼠标悬停 / 键盘聚焦态 |
| `:nth-child(2n)` / `:first-child` | 按结构位置选择 |
| `:not(.disabled)` | 取反 |
| `:checked`、`:disabled` | 表单状态 |

伪元素举例：

| 伪元素 | 用途 |
|--------|------|
| `::before` / `::after` | 在元素内容前/后插入装饰内容（配合 `content`） |
| `::first-line` / `::first-letter` | 首行/首字母样式（首字下沉） |
| `::placeholder` | 输入框占位文本样式 |
| `::selection` | 用户选中文本的高亮样式 |

```css
.tooltip::after {
  content: attr(data-tip);   /* 伪元素必须有 content 才渲染 */
  position: absolute;
}

p::first-letter {
  font-size: 2em;
  float: left;               /* 首字下沉 */
}

input:focus-visible {        /* 伪类：仅键盘聚焦时显示焦点环 */
  outline: 2px solid #1890ff;
}
```

记忆法：伪类是"给元素贴状态标签"，伪元素是"无中生有造盒子"。

**评分维度**：
- 说清"状态选择 vs 创建虚拟元素"的本质差异（40%）
- 各举出至少 3 个正确例子（30%）
- 写法差异（单冒号 vs 双冒号）（15%）
- 提到 `::before`/`::after` 必须设置 content（15%）

**常见错误**：
- 写了 `div::after` 却忘记 `content` 属性，排查"伪元素为什么不渲染"
- 把 `:first-child`（伪类）写成 `::first-child`
- 试图给伪元素绑定 JS 事件——伪元素不在 DOM 树中，无法作为事件目标

**延伸追问**：
- 为什么伪元素不能用 JS 直接获取？如何间接修改伪元素样式？（CSS 变量、切换 class）
- `::marker` 和 `::backdrop` 分别是什么场景用的？

**相关题目**：
- [FB-06-CO-B-003 CSS 选择器有哪些类型？优先级如何计算？](#FB-06-CO-B-003)
- [FB-06-CO-B-037 :has() 伪类的基本用法](#FB-06-CO-B-037)

**参考资源**：
- [MDN - 伪类](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Pseudo-classes)
- [MDN - 伪元素](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Pseudo-elements)

**口头回答版**：
> 伪类选中处于某种状态的已存在元素，单冒号，如 :hover、:nth-child、:checked；伪元素创建文档树中不存在的虚拟部分，双冒号，如 ::before、::first-letter、::placeholder。一句话记忆：伪类贴状态标签，伪元素无中生有造盒子。注意 ::before/::after 必须有 content 才渲染，且伪元素不在 DOM 树中无法绑事件。

---

---

<a id="FB-06-CO-B-034"></a>
### FB-06-CO-B-034：animation 的常用子属性有哪些？animation-fill-mode 各取值分别解决什么问题？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：animation、关键帧、animation-fill-mode、CSS 动画
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举 `animation` 简写包含的子属性，并重点解释 `animation-fill-mode` 的四个取值（none/forwards/backwards/both）分别控制什么，解决什么实际问题。

**参考答案**：

`animation` 简写子属性：

- `animation-name`：关键帧名称
- `animation-duration`：时长
- `animation-timing-function`：缓动曲线（`ease`、`linear`、`cubic-bezier()`、`steps()`）
- `animation-delay`：延迟
- `animation-iteration-count`：次数（数字或 `infinite`）
- `animation-direction`：方向（`normal`、`reverse`、`alternate`、`alternate-reverse`）
- `animation-fill-mode`：动画执行前后元素应用哪一帧的样式
- `animation-play-state`：`running` / `paused`

`animation-fill-mode` 详解——它解决的是"**动画没播放的那段时间，元素长什么样**"：

- `none`（默认）：动画开始前和结束后，元素立即回到自己原本的样式。常见问题：入场动画 `from { opacity: 0 }` 播放完，元素"闪回"到原始样式；延迟期间元素先以原样出现，动画开始时又突然跳到 `from` 帧。
- `forwards`：动画结束后**保持最后一帧**样式。用于入场后定格，避免闪回。
- `backwards`：动画开始前（延迟期间）就应用**第一帧**（`from` 或 `0%`，视 direction 而定）样式。用于延迟入场元素先隐藏。
- `both`：forwards + backwards，延迟期间应用第一帧，结束后保持最后一帧。入场动画的稳妥默认值。

```css
@keyframes fadeSlideIn {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

.card {
  animation: fadeSlideIn 0.6s ease-out 0.2s both;
  /* 延迟 0.2s 期间先按 from 帧隐藏，播放完停在 to 帧 */
}
```

注意：`fill-mode` 保持的是关键帧里写的值；若 `to` 帧只写了 `opacity`，`transform` 会回弹——所以首尾帧要把涉及的属性写全。

**评分维度**：
- 列举至少 6 个子属性（25%）
- 准确解释四个 fill-mode 取值（40%）
- 能说出"闪回"和"延迟期间闪现"两个实际问题（25%）
- 提到首尾帧属性要写全的注意事项（10%）

**常见错误**：
- 入场动画不写 `fill-mode: both`，延迟期间元素先完整出现再跳回 from 帧，形成闪烁
- 只写 `forwards` 且带 delay，延迟期间元素依然可见
- 在 `to` 帧漏写属性，结束后部分属性回弹，误以为是 fill-mode 失效

**延伸追问**：
- `animation-direction: alternate` 配合 `iteration-count: 2` 时，forwards 保持的是哪一帧？（提示：保持"最后一次迭代的结束帧"）
- 如何用 `animation-play-state` 配合 IntersectionObserver 做进入视口才播放？

**相关题目**：
- [FB-06-CO-B-013 transition 和 animation 有什么区别？](#FB-06-CO-B-013)
- [FB-06-SC-B-004 实现列表项交错入场动画](#FB-06-SC-B-004)

**参考资源**：
- [MDN - animation-fill-mode](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation-fill-mode)
- [MDN - animation](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation)

**口头回答版**：
> animation 简写含 name、duration、timing-function、delay、iteration-count、direction、fill-mode、play-state。fill-mode 控制动画未播放时段的样式：none 前后都用原样式导致闪回；forwards 结束后定格末帧；backwards 延迟期间先应用首帧；both 两者兼有，是入场动画的稳妥默认值。注意关键帧首尾要把涉及的属性写全，否则没写的属性会回弹。

---

---

<a id="FB-06-CO-B-035"></a>
### FB-06-CO-B-035：clamp()、min()、max() 有什么作用？如何用 clamp() 实现流体排版？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：clamp、min、max、流体排版、响应式、视口单位
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CSS 数学函数 `clamp()`、`min()`、`max()` 的语义，并用 `clamp()` 写一个随视口宽度平滑缩放、且有上下限的标题字号方案，说明为什么它比纯 `vw` 或媒体查询阶梯更优。

**参考答案**：

三个函数语义（可嵌套、可与 `calc()` 混用）：

- `min(a, b)`：取较小值。`width: min(600px, 90%)` 等价于 `max-width: 600px; width: 90%`。
- `max(a, b)`：取较大值。`width: max(200px, 50%)` 保证不小于 200px，等价于 `min-width` 的效果。
- `clamp(MIN, PREFERRED, MAX)`：取首选值，但钳制在 `[MIN, MAX]` 区间，等价于 `max(MIN, min(PREFERRED, MAX))`。

流体排版示例：

```css
h1 {
  /* 最小 24px，理想值随视口缩放，最大 48px */
  font-size: clamp(1.5rem, 1rem + 2vw, 3rem);
}

.container {
  /* 经典居中容器：窄屏留边距，宽屏限宽 */
  width: min(100% - 2rem, 1200px);
  margin-inline: auto;
}
```

其中 `1rem + 2vw` 的写法比纯 `2vw` 更好：纯 vw 在根字号变化（用户调大浏览器字体）时不跟随，加上 rem 基准能保留一定的用户缩放响应性。

优势对比：

- 对比纯 `vw`：`vw` 无上下限，超宽屏字体巨大、窄屏字体过小；`clamp()` 钳制区间。
- 对比媒体查询阶梯：媒体查询是离散的"台阶"，断点间尺寸跳变；`clamp()` 是连续平滑的，一行代码替代多段 `@media`。

注意兼容性：现代浏览器全支持；极老环境可用媒体查询作为兜底（先写固定值，再写 clamp 覆盖）。

**评分维度**：
- 准确解释三个函数语义（30%）
- 写出正确的 clamp 流体字号并解释三个参数（30%）
- 说清与纯 vw、媒体查询阶梯的对比优势（25%）
- 提到 rem + vw 混合基准的可访问性考量（15%）

**常见错误**：
- 把 `clamp(min, preferred, max)` 参数顺序记反，写成 `clamp(max, preferred, min)`
- 首选值只用纯 `vw`，用户放大浏览器字体时文字不跟随缩放
- 认为 `min()`/`max()` 只能用于宽度，不知道任何数值属性（font-size、padding、border-radius）都能用

**延伸追问**：
- `width: min(50%, 300px)` 和 `width: 50%; max-width: 300px` 完全等价吗？（提示：在简写优先级与继承场景下行为一致，但 min() 可以出现在 calc 嵌套里）
- 如何用 clamp() 实现"卡片间距随容器宽度在 12px~24px 间平滑变化"？

**相关题目**：
- [FB-06-CP-B-001 CSS 中 em、rem、px、vw 有什么区别？](#FB-06-CP-B-001)
- [FB-06-CO-B-036 移动端 100vh 问题与 dvh/svh/lvh](#FB-06-CO-B-036)

**参考资源**：
- [MDN - clamp()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/clamp)
- [web.dev - min/max/clamp](https://web.dev/articles/min-max-clamp)

**口头回答版**：
> min 取小、max 取大、clamp 把首选值钳制在上下限之间，等价 max(MIN, min(首选, MAX))。流体排版写法：font-size: clamp(1.5rem, 1rem + 2vw, 3rem)。相比纯 vw 它有上下限不会失控，相比媒体查询阶梯它连续平滑；首选值用 rem + vw 混合基准，还能响应用户放大浏览器字体。

---

---

<a id="FB-06-CO-B-036"></a>
### FB-06-CO-B-036：移动端 100vh 有什么问题？dvh/svh/lvh 分别是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：视口单位、100vh 问题、dvh、svh、lvh、移动端适配
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
在移动端浏览器中，使用 `height: 100vh` 做全屏页面时经常出现底部内容被工具栏遮挡的问题。请解释原因，并说明 `svh`、`lvh`、`dvh` 三种新视口单位的区别与选型。

**参考答案**：

问题原因：传统 `vh` 基于"大视口"定义——即**假设浏览器工具栏（地址栏、底部工具条）完全收起**时的高度。移动端 Safari/Chrome 在工具栏展开时，`100vh` 的实际值大于当前可见区域高度，于是全屏容器底部会被工具栏遮挡；滚动时工具栏收起，容器又不会自动变高，出现跳动或空白。

新的动态视口单位（CSS Values 4，现代浏览器已支持）：

| 单位 | 含义 | 特点 |
|------|------|------|
| `svh`（small viewport height） | 工具栏**全部展开**时的可见高度（最小值） | 保守，保证内容永远可见，但可能浪费空间 |
| `lvh`（large viewport height） | 工具栏**全部收起**时的可见高度（最大值） | 等价于传统 `vh` 的行为 |
| `dvh`（dynamic viewport height） | **当前**实际可见高度，随工具栏展开/收起动态变化 | 最贴合"可见区域"，但滚动时元素尺寸变化可能引起重排抖动 |

选型建议：

```css
.hero {
  height: 100vh;   /* 兜底，老浏览器 */
  height: 100dvh;  /* 现代浏览器覆盖 */
}

/* 底部固定操作栏 + 安全区 */
.footer-bar {
  position: fixed;
  bottom: 0;
  padding-bottom: env(safe-area-inset-bottom);
}
```

- 全屏落地页/Hero 区：优先 `dvh`（带 `vh` 兜底）。
- 不希望滚动时高度抖动（如聊天列表）：用 `svh`，牺牲一点空间换稳定。
- iOS 刘海屏/底部横条另需配合 `env(safe-area-inset-*)`。

**评分维度**：
- 解释 100vh 基于大视口、工具栏展开时被遮挡的原因（35%）
- 准确区分 svh/lvh/dvh 三者（35%）
- 给出带兜底的实际写法和选型建议（20%）
- 提到 safe-area-inset 或 dvh 重排抖动（10%）

**常见错误**：
- 用 JS 监听 resize 手动计算 `window.innerHeight` 修 100vh，工具栏收起/展开时频繁触发重排
- 直接用 `100dvh` 不做 `100vh` 兜底，老浏览器高度塌陷
- 全屏容器用了 `dvh` 后又在内部用 `position: fixed; bottom: 0`，滚动时固定元素跟随工具栏跳动，视觉抖动明显

**延伸追问**：
- `vw` 方向上有对应的 svw/lvw/dvw 吗？（有，横屏或分屏场景同样适用）
- 如果不兼容新单位，还有哪两种传统方案？（`window.innerHeight` 写 CSS 变量；`height: 100%` 沿 html/body 链路传递）

**相关题目**：
- [FB-06-CO-B-019 meta viewport 有哪些常见属性及作用？](#FB-06-CO-B-019)
- [FB-06-CO-B-035 clamp()、min()、max() 与流体排版](#FB-06-CO-B-035)

**参考资源**：
- [web.dev - The large, small, and dynamic viewport units](https://web.dev/articles/viewport-units)
- [MDN - CSS length units（视口单位）](https://developer.mozilla.org/zh-CN/docs/Web/CSS/length)

**口头回答版**：
> 100vh 按工具栏收起后的大视口计算，移动端工具栏展开时容器底部被遮挡。新单位里 svh 是工具栏全开的最小可见高度，lvh 是全收起的最大高度（等于旧 vh），dvh 是当前实际可见高度会动态变化。全屏页推荐 height: 100vh 兜底加 100dvh 覆盖；怕滚动抖动用 svh；刘海屏另配 env(safe-area-inset-bottom)。

---

---

<a id="FB-06-CO-B-037"></a>
### FB-06-CO-B-037：:has() 伪类的基本用法和语法限制有哪些？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：:has()、选择器进阶、父选择器、关系选择器
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
`:has()` 常被称为"父选择器"。请给出它的基本语法、三个典型的无 JS 实现案例，并说明其语法限制（哪些选择器不能放进 `:has()` 里）。

**参考答案**：

基本语法：`A:has(B)` 选中"其后代（或按组合器指定的关系）中存在匹配 B 的元素"的 A。

```css
/* 1. 含图片的卡片换布局：有图横向，无图纵向 */
.card:has(img) {
  display: flex;
  flex-direction: row;
}

/* 2. 表单校验高亮：包含非法输入的表单项标红 */
.field:has(input:invalid) {
  border-color: red;
}
.field:has(input:invalid) .error-msg {
  display: block;
}

/* 3. 子导航展开态：包含 :checked 复选框的菜单项展开子列表 */
li:has(> input:checked) ul {
  display: block;
}

/* 4. 相邻关系：悬停项的前一个兄弟也变色 */
li:has(+ li:hover) {
  background: #eee;
}
```

要点：

- `:has()` 的参数是**相对选择器**：默认以 `:scope` 后代关系开始，也支持 `>`、`+`、`~` 组合器，如 `:has(> img)`、`:has(+ .active)`。
- **优先级**：`:has()` 本身不贡献特异性，但取其参数列表中**特异性最高者**作为整体特异性（与 `:is()` 相同，与 `:where()` 不同）。

语法限制：

- `:has()` 内**不能嵌套另一个 `:has()`**（`:has(:has(...))` 非法）。
- `:has()` 内**不能使用伪元素**（`:has(::before)` 非法）——因为伪元素不在 DOM 树中。
- `:has()` 内部的选择器不能用于会泄露元素外部信息的写法，参数只能是相对选择器。
- 性能：复杂 `:has()`（如 `div:has(> * > *:hover)`）匹配开销大，避免大范围通用选择器嵌套。

兼容性：2023 年起主流浏览器（Chrome 105+、Safari 15.4+、Firefox 121+）均支持；需要兜底时可用 `@supports selector(:has(a))` 或 JS 特性检测。

```css
@supports selector(:has(img)) {
  .card:has(img) { display: flex; }
}
```

**评分维度**：
- 正确写出 :has() 基本语法并说明"父选择器"语义（25%）
- 给出至少 3 个合理的无 JS 案例（30%）
- 说明相对选择器与组合器用法（20%）
- 说清语法限制（禁嵌套 :has、禁伪元素）（15%）
- 提到特异性规则或 @supports 兜底（10%）

**常见错误**：
- 写成 `.card img:has(.title)` 想表达"卡片里有图"——方向搞反，`:has()` 要挂在**祖先**上
- 在 `:has()` 里写 `:has(::after)` 判断伪元素是否存在，选择器直接整条失效
- 用 `body:has(.modal-open)` 控制滚动锁定后，在低端机用超深嵌套参数导致滚动卡顿

**延伸追问**：
- `:has()` 与 `:is()` 在特异性计算上有何异同？和 `:where()` 呢？
- 如何用 `:has()` 实现"当列表为空（只剩一个占位元素）时显示空状态"？（`ul:not(:has(li))` 或 `ul:has(> :only-child.placeholder)`）

**相关题目**：
- [FB-06-CO-A-012 CSS 的 :is()、:where()、:has() 伪类有什么作用？](#FB-06-CO-A-012)
- [FB-06-SC-A-008 用 :has() 实现纯 CSS 表单校验反馈](#FB-06-SC-A-008)

**参考资源**：
- [MDN - :has()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:has)
- [web.dev - :has() the family selector](https://web.dev/articles/has)

**口头回答版**：
> :has() 是关系型伪类，A:has(B) 选中后代或指定关系中存在 B 的 A，参数是支持 >、+、~ 的相对选择器。典型无 JS 案例：卡片有图换横向布局、表单项含 :invalid 输入时高亮、含 checked 复选框的菜单展开。限制：不能嵌套 :has()、不能包含伪元素；特异性取参数中最高者；旧浏览器用 @supports selector() 兜底。

---

---

<a id="FB-06-CO-B-038"></a>
### FB-06-CO-B-038：什么是视图过渡（View Transitions）？document.startViewTransition 的基本用法是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：View Transitions、视图过渡、startViewTransition、页面过渡动画
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 View Transitions API 解决什么问题、`document.startViewTransition()` 的基本调用方式，以及 CSS 侧 `view-transition-name` 和 `::view-transition-*` 伪元素的作用。

**参考答案**：

解决的问题：SPA 路由切换、DOM 状态切换时，旧做法要自己克隆节点、计算位置、写 FLIP 动画，非常复杂。View Transitions API 让浏览器**自动对前后两个状态截图并交叉淡入淡出**，开发者只需关心 DOM 更新本身。

基本用法——**把 DOM 更新包进回调**，而不是直接改：

```js
// 错误：直接改 DOM，没有过渡
// list.innerHTML = newHTML;

// 正确
document.startViewTransition(() => {
  list.innerHTML = newHTML;   // 或 router.push / 框架状态更新
});
```

工作流程：浏览器先对旧状态截屏 → 执行回调更新 DOM → 对新状态截屏 → 在新旧截图间播放过渡动画（默认交叉淡化）。

CSS 侧定制：

```css
/* 给元素命名，使其脱离默认的整体截图、作为独立图层参与过渡 */
.card-hero {
  view-transition-name: hero-image;
}

/* 伪元素树：浏览器生成的截图层，可自定义动画 */
::view-transition-old(hero-image),
::view-transition-new(hero-image) {
  animation-duration: 0.4s;
}

::view-transition-old(root) {
  animation: fade-out 0.3s ease;
}
::view-transition-new(root) {
  animation: slide-in 0.3s ease;
}

@keyframes slide-in {
  from { transform: translateX(30px); opacity: 0; }
}
```

伪元素层级：`::view-transition`（容器）→ `::view-transition-group(name)` → `::view-transition-image-pair(name)` → `::view-transition-old/new(name)`。

注意事项：

- `view-transition-name` 在同一时刻必须**全局唯一**，重复会导致该元素过渡被跳过。
- 两个页面上同名的 `view-transition-name` 元素会自动做位置/尺寸的平滑变形（共享元素过渡），适合做"列表图 → 详情大图"。
- 兼容性：Chrome/Edge 111+ 支持；不支持的浏览器 `document.startViewTransition` 为 undefined，需做特性检测降级为直接更新 DOM：

```js
if (document.startViewTransition) {
  document.startViewTransition(updateDOM);
} else {
  updateDOM();
}
```

**评分维度**：
- 说明 API 解决的问题与"截图 + 回调更新"机制（30%）
- 正确写出 startViewTransition 调用与降级写法（25%）
- 解释 view-transition-name 的独立图层作用与唯一性约束（25%）
- 知道 ::view-transition-old/new 伪元素可自定义动画（20%）

**常见错误**：
- 在 `startViewTransition` 回调里只发起异步请求、回调同步返回，DOM 更新发生在过渡结束之后——回调应返回 Promise 或在框架 nextTick 中完成更新
- 给列表里所有卡片写同一个 `view-transition-name: card`，违反唯一性导致过渡失效
- 以为不写任何 CSS 就没有动画——默认 root 交叉淡化始终存在

**延伸追问**：
- 如何让"只有某个区域"参与过渡而页面其余部分不动？（只给该区域命名 view-transition-name，root 设 `animation: none`）
- 跨页面（MPA）的视图过渡用什么声明？（`@view-transition { navigation: auto; }`）

**相关题目**：
- [FB-06-CA-A-008 View Transitions 代码分析](#FB-06-CA-A-008)
- [FB-06-SC-A-009 SPA 共享元素过渡方案](#FB-06-SC-A-009)

**参考资源**：
- [MDN - View Transitions API](https://developer.mozilla.org/zh-CN/docs/Web/API/View_Transitions_API)
- [Chrome 开发者博客 - View Transitions](https://developer.chrome.com/docs/web-platform/view-transitions)

**口头回答版**：
> View Transitions 让浏览器自动对 DOM 状态切换前后截图并播放过渡，省去手写 FLIP。用法是把 DOM 更新包进 document.startViewTransition 的回调；CSS 用 view-transition-name 把元素提升为独立过渡图层，两个状态同名的元素自动做位置尺寸变形；::view-transition-old/new 伪元素可自定义动画。name 必须唯一，不支持的浏览器要特性检测降级。

---

---

<a id="FB-06-CA-B-004"></a>
### FB-06-CA-B-004：计算下面 flex 布局中各项目的最终宽度。

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：Flexbox、flex-shrink、收缩计算、flex-basis
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<div class="container">
  <div class="item a">A</div>
  <div class="item b">B</div>
</div>
```

```css
.container {
  display: flex;
  width: 500px;
}
.a {
  flex: 0 1 300px;   /* grow=0, shrink=1, basis=300px */
}
.b {
  flex: 0 3 400px;   /* grow=0, shrink=3, basis=400px */
}
```

请问 A、B 两个项目的最终宽度各是多少？（忽略边框、内边距与内容影响）

**参考答案**：

第一步：计算溢出量。

- 基础尺寸之和：300 + 400 = 700px
- 容器宽度 500px，溢出：700 - 500 = **200px**

第二步：按"加权收缩比例"分摊溢出。收缩权重 = `flex-shrink × flex-basis`（不是只看 shrink 系数）：

- A 权重：1 × 300 = 300
- B 权重：3 × 400 = 1200
- 总权重：300 + 1200 = 1500

第三步：各自承担的收缩量：

- A 收缩：200 × (300 / 1500) = 40px → A 最终宽 300 - 40 = **260px**
- B 收缩：200 × (1200 / 1500) = 160px → B 最终宽 400 - 160 = **240px**

验算：260 + 240 = 500 ✓

关键结论：虽然 B 的 `flex-shrink` 是 A 的 3 倍，但 B 的**实际收缩量（160px）是 A（40px）的 4 倍**，因为权重还要乘 basis。基础尺寸大的项目绝对收缩量更大。

注意边界：如果某项目收缩后会小于其 `min-width`（默认 auto，即内容最小宽度），它会"冻结"在该值，剩余溢出由其他项目继续分摊。

**评分维度**：
- 正确算出溢出量 200px（20%）
- 知道收缩权重 = shrink × basis（40%）：这是本题核心考点
- 最终宽度 260/240 计算正确（30%）
- 提到 min-width 冻结边界情况（10%）

**常见错误**：
- 只按 shrink 系数 1:3 分摊，得出 A 收缩 50、B 收缩 150，忘记乘 basis
- 误以为 `flex: 0 1 300px` 中 1 是 grow，把简写分量顺序记错
- 算出负数或小于 0 的宽度，不知道收缩有 min-width 下限

**延伸追问**：
- 如果 A 加上 `min-width: 280px`，最终宽度是多少？（A 冻结在 280px，B 独自承担 200px 中剩余的 180px？——实际 A 最多收缩 20px，B 收缩 180px，最终 280 + 220）
- 空间富余时 grow 的分摊是否也乘 basis？（不乘，grow 只按系数比例分剩余空间）

**相关题目**：
- [FB-06-CO-B-030 flex: 1、flex: auto、flex: 0 0 auto 的区别](#FB-06-CO-B-030)
- [FB-06-CO-B-007 什么是 Flexbox？常用属性有哪些？](#FB-06-CO-B-007)

**参考资源**：
- [MDN - 控制弹性子元素在主轴上的比例](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_flexible_box_layout/Controlling_ratios_of_flex_items_along_the_main_axis)

**口头回答版**：
> 溢出 200px。收缩权重是 shrink 乘 basis：A 权重 300，B 权重 1200，总 1500。A 收缩 200 乘 300/1500 等于 40，最终 260px；B 收缩 160，最终 240px。核心考点是权重必须乘 basis，不能只看 shrink 系数；另外收缩到 min-width 会冻结，剩余溢出转嫁给其他项目。

---

---

<a id="FB-06-CA-B-005"></a>
### FB-06-CA-B-005：计算下面选择器的优先级，并判断最终颜色。

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：选择器优先级、specificity、:is、:where、:not、:has
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<body>
  <nav class="nav">
    <a class="link active">链接</a>
  </nav>
</body>
```

```css
/* 1 */ .nav a { color: red; }
/* 2 */ :where(#header .nav) a.active { color: blue; }
/* 3 */ a:is(.link.active, #home) { color: green; }
/* 4 */ body :not(.sidebar) a.link { color: purple; }
```

按 1→4 的源码顺序，最终 `<a>` 的颜色是什么？请写出每条规则的 specificity（按 (ID, 类, 类型) 三元组）。

**参考答案**：

逐条计算（三元组顺序：ID 数， 类/属性/伪类数， 类型/伪元素数）：

1. `.nav a`：1 个类 + 1 个类型 → **(0, 1, 1)**
2. `:where(#header .nav) a.active`：`:where()` 的特异性**恒为 0**，其参数不计入 → 只剩 `a` + `.active` → **(0, 1, 1)**
3. `a:is(.link.active, #home)`：`:is()` 取参数中**特异性最高者**，`#home` 是 (1,0,0) → 整体 = `a` (0,0,1) + `#home` (1,0,0) → **(1, 0, 1)**
4. `body :not(.sidebar) a.link`：`:not()` 的参数计入特异性 → `body` (0,0,1) + `:not(.sidebar)` (0,1,0) + `a` (0,0,1) + `.link` (0,1,0) → **(0, 2, 2)**

比较：规则 3 的 (1, 0, 1) 含 1 个 ID 级权重，压倒其余所有规则。

最终颜色：**green（规则 3）**。注意规则 3 的 `:is()` 参数列表中 `.link.active` 能匹配该元素、`#home` 不能，但 `:is()` 只要有一个参数匹配即命中，且特异性按最高的 `#home` 算——"匹配谁"和"按谁算特异性"是两回事。

补充：`:has()` 与 `:is()` 一样取参数最高特异性；`:where()` 永远是 0。这也是 `:where()` 常用于"可被轻松覆盖的基础样式"的原因。

**评分维度**：
- 四条 specificity 全部计算正确（40%）：尤其 :where 恒为 0、:is 取最高参数
- 最终颜色判断正确（20%）
- 说清 :is() "匹配"与"特异性"分离的机制（25%）
- 提到 :has() 与 :is() 同规则、:where() 的用途（15%）

**常见错误**：
- 把 `:where(#header .nav)` 里的 `#header` 算进去，得出规则 2 最高
- 认为 `:is()` 的特异性按"实际匹配到的那个参数"算（按 .link.active 得 (0,2,1)），而非参数列表最高者
- 认为 `:not()` 整体不计入特异性，漏算 `.sidebar`

**延伸追问**：
- 把规则 2 改成 `:is(#header, .nav-wrap) .nav a.active`，特异性变成多少？颜色变吗？（(1,0,0)+(0,1,1)=(1,1,1)，仍不敌 (1,0,1)？——(1,1,1) > (1,0,1)，变为 blue）
- 为什么 UI 库的基础样式喜欢用 `:where()` 包裹？

**相关题目**：
- [FB-06-CA-A-002 分析下面选择器的优先级](#FB-06-CA-A-002)
- [FB-06-CO-B-003 CSS 选择器有哪些类型？优先级如何计算？](#FB-06-CO-B-003)

**参考资源**：
- [MDN - Specificity（伪类特异性规则）](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Specificity)
- [MDN - :where()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:where)

**口头回答版**：
> 规则1是 0,1,1；规则2里 :where() 特异性恒为 0，也是 0,1,1；规则3的 :is() 取参数中最高的 #home，加 a 得 1,0,1；规则4的 :not() 参数计入，body 加 :not(.sidebar) 加 a.link 得 0,2,2。规则3有一个 ID 级权重胜出，最终绿色。考点是 :is/:has 取参数最高特异性、:where 恒为零，且 :is() 的匹配和特异性计算是分离的。

---

---

<a id="FB-06-CA-B-006"></a>
### FB-06-CA-B-006：分析下面手风琴展开动画为什么不生效，并给出修复方案。

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：transition、height auto、手风琴、动画与过渡
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```css
.accordion-content {
  height: 0;
  overflow: hidden;
  transition: height 0.3s ease;
}
.accordion.open .accordion-content {
  height: auto;
}
```

点击标题给 `.accordion` 切换 `open` 类后，内容区域瞬间出现/消失，没有任何过渡动画。为什么？请给出至少两种修复方案。

**参考答案**：

原因：**`height` 无法在具体长度值与关键字 `auto` 之间插值**。`transition` 只作用于"可动画属性在两个**可计算的数值**之间"的变化；`auto` 是关键字，浏览器不知道中间帧该是什么高度，于是放弃过渡，直接跳变。

修复方案：

方案一：`max-height` 近似法（兼容最好，简单场景可用）

```css
.accordion-content {
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.3s ease;
}
.accordion.open .accordion-content {
  max-height: 500px;   /* 大于实际内容高度的上限 */
}
```

缺点：上限设大了动画节奏失真（实际动画只占前一小段时间），设小了内容被裁掉。

方案二：现代方案 `interpolate-size: allow-keywords`（Chrome 129+）

```css
:root {
  interpolate-size: allow-keywords;   /* 允许 length ↔ auto 等关键字插值 */
}
```

开启后原代码直接可以过渡，无需改动。不支持的浏览器自动回退为跳变，属于渐进增强。

方案三：Grid 行过渡 hack（兼容性好且无高度上限失真）

```css
.accordion-content {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}
.accordion-content > .inner {
  overflow: hidden;
  min-height: 0;
}
.accordion.open .accordion-content {
  grid-template-rows: 1fr;   /* 0fr ↔ 1fr 可插值 */
}
```

方案四：JS 测量实际高度后再过渡（`scrollHeight` 写入内联 height），配合 `transitionend` 清理——可控但最重。

选型：新项目可组合方案二（渐进增强）+ 方案三（兜底）。

**评分维度**：
- 准确指出 auto 关键字不可插值是根因（35%）
- 给出 max-height 方案并指出其节奏失真缺点（25%）
- 给出 grid-template-rows 0fr↔1fr 或 interpolate-size 方案（30%）
- 提到降级/兼容性考量（10%）

**常见错误**：
- 把 `height: 0` 改成 `min-height: 0`，以为换个属性就能过渡 auto
- 用 `max-height: 9999px`，动画 0.3s 里内容前 30ms 就展完了，看起来像没动画
- 给 `display: none ↔ block` 加 transition，同样不可过渡——离散属性默认不动画

**延伸追问**：
- `display: none` 的元素如何做出淡入过渡？（引出 `transition-behavior: allow-discrete` 与 `@starting-style`，见 FB-06-CO-A-023）
- `grid-template-rows: 0fr → 1fr` 方案为什么需要内层包一个 `min-height: 0` 的容器？

**相关题目**：
- [FB-06-CO-B-013 transition 和 animation 有什么区别？](#FB-06-CO-B-013)
- [FB-06-CO-A-023 可动画属性与离散属性动画](#FB-06-CO-A-023)

**参考资源**：
- [MDN - interpolate-size](https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size)
- [CSS Tricks - Using CSS Transitions on Auto Dimensions](https://css-tricks.com/using-css-transitions-auto-dimensions/)

**口头回答版**：
> 根因是 transition 只能在可计算数值间插值，height 从 0 到 auto 的 auto 是关键字没有中间帧，于是直接跳变。修复：一、max-height 上限法，但上限虚高会导致动画节奏失真；二、现代方案 interpolate-size: allow-keywords，开了原代码直接能过渡；三、grid-template-rows 从 0fr 到 1fr 加内层 overflow hidden，兼容好且无失真；四、JS 量 scrollHeight 再过渡。

---

---

<a id="FB-06-CA-B-007"></a>
### FB-06-CA-B-007：分析下面容器查询为什么始终不生效。

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：容器查询、container-type、@container、响应式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<main class="page">
  <div class="card-wrapper">
    <div class="card">卡片内容</div>
  </div>
</main>
```

```css
.card {
  container-type: inline-size;
}

@container (min-width: 400px) {
  .card {
    background: lightblue;
  }
}
```

无论 `.card` 多宽，背景都不会变成浅蓝色。请指出代码中的问题并修复。

**参考答案**：

问题有两层：

1. **查询方向错误**：`container-type: inline-size` 声明在 `.card` 上，意味着 `.card` 自己是**容器**；而 `@container` 规则匹配的容器是"被查询元素的**祖先链上最近的容器**"。`.card` 不能查询自己——它查询的是 `.card-wrapper` 或更上层，但这些祖先都不是容器，所以查询条件落空，样式不生效。
2. 附带概念问题：容器查询的语义是"**子元素根据祖先容器的尺寸改变样式**"，容器与目标必须分开。

修复：把 `container-type` 移到父级（或专门的包裹元素）上：

```css
.card-wrapper {
  container-type: inline-size;   /* wrapper 成为查询容器 */
  /* 可选：命名容器，便于多容器场景精确查询 */
  container-name: card-box;
}

@container card-box (min-width: 400px) {
  .card {                        /* 目标是容器内的后代 */
    background: lightblue;
  }
}
```

补充注意点：

- `container-type: inline-size` 会让容器**失去固有的 inline-size 尺寸**（宽度塌陷为 auto 行为，类似 float），需确保容器宽度由外部布局（块级默认 100%、flex、grid 轨道）提供，否则容器宽度坍缩为 0，查询永远落入最小区间。
- `container-type: size` 同时约束两个方向，容器高度也必须由外部确定，否则高度坍缩——多数场景用 `inline-size` 就够。
- 还可以用容器查询单位 `cqi`/`cqw`（容器内联尺寸/宽度的 1%）：

```css
@container card-box (min-width: 400px) {
  .card { font-size: 5cqi; }
}
```

**评分维度**：
- 指出"容器不能查询自己、查询沿祖先链找最近容器"这一根因（40%）
- 正确修复：container-type 移到 wrapper（25%）
- 提到容器尺寸坍缩陷阱（20%）
- 提到命名容器或 cqi/cqw 单位（15%）

**常见错误**：
- 认为 `container-type` 和 `@container` 写在同一元素上就能工作
- 把 `container-type: size` 用在高度依赖内容撑开的容器上，容器高度坍缩为 0，排查半天
- `@container` 里写的选择器是容器自身而非其后代，规则永远不匹配

**延伸追问**：
- 页面上有侧边栏容器和主区域容器两层嵌套时，`@container` 查询哪一个？如何指定？（最近的祖先容器；用 `container-name` 指定）
- 容器查询单位 `cqi` 和媒体查询下的 `vw` 有什么对应关系？

**相关题目**：
- [FB-06-SC-A-002 解释一下容器查询（Container Query）及其使用场景](#FB-06-SC-A-002)
- [FB-06-SC-A-010 组件库卡片的容器查询自适应方案](#FB-06-SC-A-010)

**参考资源**：
- [MDN - CSS container queries](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_containment/Container_queries)
- [web.dev - Container queries](https://web.dev/articles/cq-stable)

**口头回答版**：
> 根因是 container-type 声明在 card 上让它自己成为容器，但 @container 查询的是目标元素祖先链上最近的容器，元素不能查询自己。修复是把 container-type: inline-size 移到 card-wrapper 上，@container 里选中容器内的 .card。另外两个坑：inline-size 容器宽度要靠外部布局提供否则会坍缩；@container 里的选择器必须选容器的后代。

---

---

<a id="FB-06-SC-B-003"></a>
### FB-06-SC-B-003：设计一个响应式卡片列表：一行 1~4 列自适应，无需媒体查询。

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：CSS Grid、auto-fit、minmax、响应式、卡片布局
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
某后台系统的卡片列表要求：宽屏一行 4 张、窄屏依次减少为 3、2、1 张，每张卡片最小宽度 240px，间距 16px，且**不允许使用媒体查询**。请给出 HTML 结构与 CSS 实现，并说明最后一行不满 4 张时的表现及处理方式。

**参考答案**：

核心方案：`repeat(auto-fit, minmax(240px, 1fr))` 一行代码实现断点无关的自适应列数。

```html
<ul class="card-grid">
  <li class="card">卡片 1</li>
  <li class="card">卡片 2</li>
  <li class="card">卡片 3</li>
</ul>
```

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.card {
  background: #fff;
  border: 1px solid #e5e6eb;
  border-radius: 8px;
  padding: 16px;
}
```

工作原理：浏览器按"容器宽度 ÷ (240px + gap)"算出最多能放几列，`auto-fit` 折叠空轨道后，已有卡片被 `1fr` 拉伸均分整行。容器宽度变化时列数在 1~N 之间自然增减，无任何媒体查询。

最后一行不满时的两种取舍：

1. **接受拉伸**（默认）：最后一行卡片与上面的行等宽——因为 `auto-fit` 折叠空轨道后所有轨道仍由同一个 `1fr` 均分，每行宽度天然一致。这正是选 `auto-fit` 而非 `auto-fill` 的原因。
2. **希望最后一行卡片保持与最小宽度接近、左对齐不拉伸**：改用 `auto-fill`，空轨道保留，卡片保持 minmax 最小值附近宽度，代价是右侧留白。

补充优化——卡片过宽时限制单卡最大宽度（超宽屏避免卡片扁长）：

```css
.card-grid {
  grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr));
  /* min(240px, 100%) 防止容器本身不足 240px 时卡片溢出 */
}
```

容器比 240px 还窄（如小侧栏）时，`min(240px, 100%)` 让最小值回退为 100%，卡片收缩为单列且不横向溢出——这是常见的健壮性细节。

**评分维度**：
- 写出 auto-fit + minmax 核心写法（35%）
- 解释列数自适应的原理（20%）
- 说清 auto-fit 与 auto-fill 在末行的表现差异（25%）
- 提到 min(240px, 100%) 防溢出或卡片最大宽度限制（20%）

**常见错误**：
- 用 `repeat(auto-fit, minmax(240px, 240px))`，最大值写死导致卡片不拉伸、右侧留白失控
- 容器宽度不足 240px 时未处理，卡片横向溢出产生滚动条
- 用 Flex `flex: 1 1 240px` 实现后，最后一行 1 张卡片被拉成整行宽，又找不到办法让它与其他行等宽

**延伸追问**：
- 如果要求"最多 4 列，超宽屏不再增加"，怎么改？（包一层 `max-width` 容器，或改用 `repeat(4, 1fr)` + 少量媒体查询，或用容器查询）
- 用 Flexbox 能否做到"最后一行与上面行严格等宽"？为什么难？（Flex 是逐行独立分配空间，行与行之间无轨道概念）

**相关题目**：
- [FB-06-CO-B-031 Grid 中 auto-fill 和 auto-fit 的区别](#FB-06-CO-B-031)
- [FB-06-CO-B-008 什么是 CSS Grid？和 Flexbox 有什么区别？](#FB-06-CO-B-008)

**参考资源**：
- [MDN - auto-fit 与 auto-fill](https://developer.mozilla.org/zh-CN/docs/Web/CSS/repeat)
- [web.dev - Responsive grid without media queries](https://web.dev/patterns/layout/card-grid)

**口头回答版**：
> 用 grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))，浏览器按容器宽度自动算列数，auto-fit 折叠空轨道让卡片拉伸均分，列数 1 到 N 自然变化，无需媒体查询。auto-fit 保证最后一行与上面行等宽；想左对齐不拉伸就换 auto-fill。健壮性细节：最小值写 min(240px, 100%)，防止容器比 240px 窄时卡片溢出。

---

---

<a id="FB-06-SC-B-004"></a>
### FB-06-SC-B-004：实现一个列表项交错入场（stagger）动画。

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：06 HTML/CSS
**标签**：CSS 动画、stagger、animation-delay、入场动画、可访问性
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
一个商品列表（约 10 项）需要在页面加载时依次淡入上移，每项间隔 60ms，形成"交错入场"效果。请给出纯 CSS 实现方案，并说明如何兼顾可访问性（用户开启"减少动态效果"偏好时）。

**参考答案**：

核心思路：所有项用同一个关键帧动画，通过**递增的 `animation-delay`** 制造交错；用 CSS 变量按序号注入 delay，避免写 N 条 `:nth-child` 规则。

```css
@keyframes rise-in {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

.item {
  /* --i 为序号，由 HTML 内联 style 或 CSS :nth-child 提供 */
  animation: rise-in 0.4s ease-out both;
  animation-delay: calc(var(--i, 0) * 60ms);
}
```

提供 `--i` 的两种方式：

```html
<!-- 方式一：模板渲染时内联序号（推荐，条目数不限） -->
<li class="item" style="--i: 0">商品 A</li>
<li class="item" style="--i: 1">商品 B</li>
```

```css
/* 方式二：纯 CSS :nth-child，无需改 HTML，但要枚举 */
.item:nth-child(1) { --i: 0; }
.item:nth-child(2) { --i: 1; }
.item:nth-child(3) { --i: 2; }
/* ... */
```

为什么必须 `both`（或至少 `backwards`）：delay 期间元素若不加 fill-mode，会先以原始样式完整显示，延迟结束瞬间跳到 `from` 帧——产生"先出现再闪回"的鬼影。`both` 让延迟期间就保持 `from` 帧的隐藏状态。

可访问性兜底——尊重减少动态偏好：

```css
@media (prefers-reduced-motion: reduce) {
  .item {
    animation: none;   /* 直接呈现，或换为极短的纯透明度过渡 */
  }
}
```

性能注意：`translateY` + `opacity` 是合成层友好属性，不触发重排；避免在关键帧里动 `top`/`height`。

**评分维度**：
- 用 CSS 变量 + calc 实现递增 delay 的方案（35%）
- 说明 fill-mode: both 的必要性（25%）：延迟期防闪回
- 写出 prefers-reduced-motion 兜底（25%）
- 提到使用 transform/opacity 保证合成层动画（15%）

**常见错误**：
- 忘记 `animation-fill-mode: both`，延迟期间列表项先全部闪现再逐个跳回隐藏态
- 给每项手写 `animation-delay: 60ms/120ms/...` 多条规则，列表长度变化时维护成本爆炸
- 关键帧里用 `top: 16px → 0` 实现上移，每一项动画都触发整列表重排

**延伸追问**：
- 列表是滚动加载的，希望"进入视口才播动画"，怎么做？（IntersectionObserver 加类，或 CSS `animation-timeline: view()` 滚动驱动动画）
- 如果最后一屏只有 2 项，如何限制最大 delay 不让末尾等太久？（`min(calc(var(--i) * 60ms), 400ms)`）

**相关题目**：
- [FB-06-CO-B-034 animation 子属性与 animation-fill-mode](#FB-06-CO-B-034)
- [FB-06-CO-A-024 prefers-reduced-motion 等用户偏好媒体特性](#FB-06-CO-A-024)

**参考资源**：
- [MDN - animation-delay](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation-delay)
- [MDN - prefers-reduced-motion](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-reduced-motion)

**口头回答版**：
> 所有列表项共用 rise-in 关键帧，用 animation-delay: calc(var(--i) * 60ms) 按序号递增延迟实现交错，序号由内联 style 或 :nth-child 提供。必须加 fill-mode: both，否则延迟期间元素先闪现再跳回。可访问性上用 @media (prefers-reduced-motion: reduce) 关掉动画。关键帧只用 transform 和 opacity，避免重排。

---

---

## 进阶题（43 道）{#advanced}

<a id="FB-06-CA-A-001"></a>
### FB-06-CA-A-001：分析下面代码中 z-index 为什么不生效？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：z-index、层叠上下文、position、stacking context
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<div class="parent">
  <div class="child child-a">A</div>
</div>
<div class="parent">
  <div class="child child-b">B</div>
</div>
```

```css
.parent {
  position: relative;
  z-index: 1;
}
.child-a {
  position: absolute;
  z-index: 999;
  background: red;
}
.child-b {
  position: absolute;
  z-index: 2;
  background: blue;
}
```

两个 `.parent` 部分重叠，请问最终哪个子元素显示在上层？为什么？

**参考答案**：

最终 B（蓝色）可能显示在 A（红色）上层。

原因：

1. `z-index` 只对**已定位元素**（`position` 不为 `static`）和 flex/grid 子元素生效。
2. 更重要的是，`.parent` 设置了 `position: relative` 和 `z-index: 1`，会各自创建独立的层叠上下文。
3. `.child-a` 的 `z-index: 999` 和 `.child-b` 的 `z-index: 2` 只在各自的父层叠上下文中比较。
4. 由于两个父元素的层叠上下文在根上下文中 `z-index` 相同（都是 1），它们的子元素无法跨父层叠上下文比较。后出现在 HTML 中的层叠上下文通常位于上层，因此 B 会覆盖 A。

修改方案：

- 去掉父元素的 `z-index`，让子元素在同一层叠上下文中比较。
- 或调整父元素的 `z-index`。

```css
.parent {
  position: relative;
  /* 不设置 z-index，不创建层叠上下文 */
}
```

**评分维度**：
- 正确判断显示层级（30%）
- 解释 z-index 生效条件（20%）
- 解释层叠上下文的隔离作用（40%）
- 给出修改方案（10%）

**常见错误**：
- 认为 `z-index: 999` 一定能覆盖 `z-index: 2`
- 忽略父元素创建层叠上下文的影响

**延伸追问**：
- 除了 `position + z-index`，还有哪些属性会创建层叠上下文？
- `opacity: 0.99` 为什么会创建层叠上下文？

**参考资源**：
- [MDN - 层叠上下文](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context)

**口头回答版**：
> 最终 B（蓝色）可能显示在 A（红色）上层。 z-index 只对已定位元素（position 不为 static）和 flex/grid 子元素生效。 更重要的是，.parent 设置了 position: relative 和 z-index: 1，会各自创建独立的层叠上下文。 .child-a 的 z-index: 999 和 .child-b 的 z-index: 2 只在各自的父层叠上下文中比较。

---

<a id="FB-06-CO-A-001"></a>
### FB-06-CO-A-001：什么是层叠上下文（stacking context）？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：层叠上下文、z-index、position、opacity、transform
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CSS 层叠上下文（stacking context）的概念，并列举创建层叠上下文的常见条件。

**参考答案**：

层叠上下文是 HTML 元素在三维空间（z 轴）上的渲染顺序概念。同一个层叠上下文内的元素按一定规则（如 `z-index`、出现顺序）堆叠；不同层叠上下文之间，父元素的层叠顺序决定整体层级，子元素无法跨越父层叠上下文比较。

创建层叠上下文的常见条件：

- `position` 为 `absolute` / `relative` / `fixed` / `sticky` 且 `z-index` 不为 `auto`
- `position: fixed`（部分浏览器中无需 z-index）
- `opacity` 小于 1
- `transform` / `filter` / `perspective` / `clip-path` / `mask` 不为 `none`
- `will-change` 指定 `opacity`、`transform` 等属性
- `isolation: isolate`
- `display: flex` / `grid` 且子元素 `z-index` 不为 `auto`
- `mix-blend-mode` 不为 `normal`

层叠顺序（从后到前，同一层叠上下文内）：

1. 背景和边框
2. 负 z-index 子元素
3. 块级元素
4. 浮动元素
5. 行内/行内块元素
6. `z-index: 0` / `auto` 的定位元素
7. 正 z-index 子元素

```css
.modal {
  position: fixed;
  z-index: 1000;
  isolation: isolate; /* 显式创建独立层叠上下文 */
}
```

**评分维度**：
- 解释层叠上下文概念（30%）
- 列举至少 5 种创建条件（40%）
- 说明层叠顺序规则（20%）
- 提到层叠上下文的隔离性（10%）

**常见错误**：
- 认为所有 `position: relative` 都会创建层叠上下文
- 把 z-index 的数值大小直接等同于全局层级

**延伸追问**：
- 如何安全地管理弹窗、下拉菜单等组件的 z-index？
- `z-index: auto` 和 `z-index: 0` 在创建层叠上下文上有什么不同？

**参考资源**：
- [MDN - 层叠上下文](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_positioned_layout/Understanding_z-index/Stacking_context)

**口头回答版**：
> 层叠上下文是 HTML 元素在三维空间（z 轴）上的渲染顺序概念。 同一个层叠上下文内的元素按一定规则（如 z-index、出现顺序）堆叠；不同层叠上下文之间，父元素的层叠顺序决定整体层级，子元素无法跨越父层叠上下文比较。 创建层叠上下文的常见条件： - position 为 absolute / relative / fixed / sticky 且 z-index 不为 auto

---

<a id="FB-06-CD-A-001"></a>
### FB-06-CD-A-001：实现元素水平垂直居中的至少三种方案。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：水平垂直居中、Flexbox、Grid、position、transform
**出现频率**：高频
**预计回答时长**：5-10 分钟

**题目描述**：
请写出至少三种将未知宽高的元素在其父元素中水平垂直居中的 CSS 方案，并比较各自的优缺点。

**参考答案**：

方案一：Flexbox（推荐）

```css
.parent {
  display: flex;
  justify-content: center;
  align-items: center;
}
```

优点：代码简洁，兼容性好，支持多元素居中。
缺点：父元素会成为 flex 容器，可能影响子元素默认行为。

方案二：Grid

```css
.parent {
  display: grid;
  place-items: center;
}
```

优点：代码最简洁，二维布局能力强。
缺点：IE 不支持，较老的浏览器兼容性不如 flex。

方案三：绝对定位 + transform

```css
.parent {
  position: relative;
}
.child {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

优点：不依赖父元素尺寸，兼容性好。
缺点：子元素脱离文档流，可能需要处理后续布局。

方案四：绝对定位 + margin: auto

```css
.parent {
  position: relative;
}
.child {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  margin: auto;
}
```

优点：无需 transform。
缺点：子元素需要有明确尺寸或 max-size 才能正确居中。

**评分维度**：
- 写出至少 3 种方案（50%）
- 方案代码正确（30%）
- 能比较优缺点（20%）

**常见错误**：
- `top: 50%; left: 50%` 后忘记用 transform 修正自身宽高的一半
- 父元素未设置 `position: relative` 导致 absolute 定位参考错误

**延伸追问**：
- 如果子元素宽高已知，还有哪些居中方案？
- 多行文本在固定高度容器中如何垂直居中？

**参考资源**：
- [MDN - 居中一个元素](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Layout_cookbook/Center_an_element)

**口头回答版**：
> 方案一：Flexbox（推荐） 优点：代码简洁，兼容性好，支持多元素居中。 缺点：父元素会成为 flex 容器，可能影响子元素默认行为。 优点：代码最简洁，二维布局能力强。

---

<a id="FB-06-CO-A-002"></a>
### FB-06-CO-A-002：响应式设计的实现方式有哪些？移动优先和桌面优先有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：响应式设计、媒体查询、移动优先、断点、viewport
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍实现响应式设计的常见方式，并比较移动优先（Mobile First）和桌面优先（Desktop First）的设计思路。

**参考答案**：

响应式设计是指一套代码适配不同屏幕尺寸和设备的能力。常见实现方式：

1. **媒体查询**：根据视口宽度、设备特性应用不同样式。
2. **流式布局**：使用百分比、`fr`、vw/vh、max-width/min-width 等相对单位。
3. **弹性图片/媒体**：`img { max-width: 100%; height: auto; }`。
4. **Flexbox / Grid**：自适应布局模型。
5. **Viewport 设置**：`<meta name="viewport" content="width=device-width, initial-scale=1">`。
6. **响应式字体**：`clamp()`、vw 单位。
7. **容器查询（Container Queries）**：基于容器尺寸而非视口尺寸响应。

移动优先 vs 桌面优先：

| 特性 | Mobile First | Desktop First |
|------|--------------|---------------|
| 默认样式 | 小屏幕 | 大屏幕 |
| 媒体查询方向 | `min-width` 向上扩展 | `max-width` 向下收缩 |
| 设计思路 | 内容优先，逐步增强 | 功能完整，逐步裁剪 |
| CSS 复杂度 | 通常更小，覆盖更少 | 可能需要覆盖更多样式 |

```css
/* Mobile First */
.card { width: 100%; }
@media (min-width: 768px) { .card { width: 50%; } }

/* Desktop First */
.card { width: 25%; }
@media (max-width: 768px) { .card { width: 100%; } }
```

**评分维度**：
- 列举至少 4 种响应式实现方式（40%）
- 说清移动优先和桌面优先的区别（30%）
- 能写出媒体查询示例（20%）
- 提到 viewport meta 标签（10%）

**常见错误**：
- 忘记设置 viewport meta 标签导致媒体查询不生效
- 混用 min-width 和 max-width 导致优先级混乱

**延伸追问**：
- 什么是容器查询？它和媒体查询有什么区别？
- 响应式图片如何实现？

**参考资源**：
- [MDN - 响应式设计](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/CSS_layout/Responsive_Design)

**口头回答版**：
> 响应式设计是指一套代码适配不同屏幕尺寸和设备的能力。 媒体查询：根据视口宽度、设备特性应用不同样式。 流式布局：使用百分比、fr、vw/vh、max-width/min-width 等相对单位。 弹性图片/媒体：img { max-width: 100%; height: auto; }。

---

<a id="FB-06-CA-A-002"></a>
### FB-06-CA-A-002：分析下面选择器的优先级。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 优先级、specificity、!important、选择器权重
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```css
/* A */
#app .list .item a { color: red; }

/* B */
.list .item a.active { color: blue; }

/* C */
#app #nav a.active { color: green; }

/* D */
a { color: yellow !important; }
```

请问对于一个 `<a class="active">` 元素，最终 `color` 是什么？请计算每个选择器的 specificity。

**参考答案**：

Specificity 计算（内联, ID, 类/伪类/属性, 类型/伪元素）：

- A：`#app .list .item a` → `(0, 1, 2, 1)`
- B：`.list .item a.active` → `(0, 0, 3, 1)`
- C：`#app #nav a.active` → `(0, 2, 1, 1)`
- D：`a` → `(0, 0, 0, 1)`，但带有 `!important`

比较：

1. D 有 `!important`，优先级最高（在 `!important` 层级中 specificity 仍参与比较，但这里只有一个 `!important`）。
2. 若去掉 D，C 的 `(0,2,1,1)` 最大，其次是 A `(0,1,2,1)`，最后是 B `(0,0,3,1)`。

因此最终颜色为 **yellow**（来自 D 的 `!important`）。

**评分维度**：
- 正确计算每个选择器 specificity（40%）
- 正确比较大小（30%）
- 解释 `!important` 的影响（20%）
- 提到同优先级时后覆盖前（10%）

**常见错误**：
- 把 specificity 当十进制相加（如认为 3 个类 = 30 > 1 个 ID）
- 忽略 `!important` 的层级

**延伸追问**：
- 如果 D 改成 `.active { color: yellow !important; }`，结果会变吗？
- 如何避免在项目中滥用 `!important`？

**参考资源**：
- [MDN - Specificity](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Specificity)

**口头回答版**：
> Specificity 计算（内联, ID, 类/伪类/属性, 类型/伪元素）： - A：#app .list .item a → (0, 1, 2, 1) - B：.list .item a.active → (0, 0, 3, 1) - C：#app #nav a.active → (0, 2, 1, 1)

---

<a id="FB-06-CO-A-003"></a>
### FB-06-CO-A-003：什么是 BEM 命名规范？它的优势是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：BEM、CSS 命名规范、CSS 架构、可维护性
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 BEM 命名规范，并说明它解决的问题和优势。

**参考答案**：

BEM 是一种 CSS 类名命名方法论，代表：

- **B**lock（块）：独立的可复用组件，如 `.button`、`.card`。
- **E**lement（元素）：块的组成部分，用 `__` 连接，如 `.button__icon`、`.card__title`。
- **M**odifier（修饰符）：块或元素的状态/变体，用 `--` 连接，如 `.button--primary`、`.button--disabled`。

```html
<button class="button button--primary button--large">
  <span class="button__icon">★</span>
  <span class="button__text">Submit</span>
</button>
```

优势：

1. **低特异性**：类选择器权重一致，避免优先级战争。
2. **清晰的结构**：从类名即可看出元素关系和状态。
3. **可维护性**：模块边界明确，修改影响范围可控。
4. **可复用性**：块之间解耦，便于跨项目复用。

**评分维度**：
- 说清 B/E/M 三部分含义（40%）
- 能写出正确示例（30%）
- 列举至少 3 个优势（20%）
- 提到低 specificity 设计（10%）

**常见错误**：
- 嵌套过深，如 `.block__element__sub-element`
- 把 modifier 用于不相关的状态，破坏语义

**延伸追问**：
- BEM 和原子化 CSS（如 Tailwind）如何取舍？
- 如何处理 BEM 中 deeply nested 的元素命名？

**参考资源**：
- [BEM 官方文档](https://en.bem.info/methodology/)

**口头回答版**：
> BEM 是一种 CSS 类名命名方法论，代表： - Block（块）：独立的可复用组件，如 .button、.card。 - Element（元素）：块的组成部分，用 __ 连接，如 .button__icon、.card__title。 - Modifier（修饰符）：块或元素的状态/变体，用 -- 连接，如 .button--primary、.button--disabled。

---

<a id="FB-06-CO-A-004"></a>
### FB-06-CO-A-004：Sass/Less 等 CSS 预处理器解决了 CSS 的哪些问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：Sass、Less、预处理器、变量、嵌套、Mixin
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 CSS 预处理器（如 Sass、Less）的主要特性，并说明它们解决了原生 CSS 的哪些问题。

**参考答案**：

CSS 预处理器在编译阶段扩展了 CSS 语法，主要特性包括：

1. **变量**：定义可复用的颜色、字体、间距等值。
2. **嵌套**：按 HTML 结构嵌套选择器，减少重复书写。
3. **Mixin / 函数**：复用代码片段，支持参数化。
4. **继承（@extend）**：共享选择器样式。
5. **模块/导入（@use / @import）**：拆分和组织样式文件。
6. **运算**：支持数学运算和颜色函数。

解决的问题：

- 原生 CSS 缺乏变量和逻辑复用机制。
- 大型项目中样式代码冗余、难以维护。
- 缺乏模块化和命名空间隔离。

Sass 示例：

```scss
$primary: #1890ff;
$spacing: 8px;

@mixin flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
}

.card {
  @include flex-center;
  padding: $spacing * 2;
  border: 1px solid $primary;

  &__title {
    color: $primary;
  }
}
```

**评分维度**：
- 列举至少 4 个预处理器特性（40%）
- 说明解决的核心问题（30%）
- 能写出示例代码（20%）
- 提到编译产物是 CSS（10%）

**常见错误**：
- 混淆 Sass 的 SCSS 和缩进语法
- 过度嵌套导致生成高特异性选择器

**延伸追问**：
- Sass 的 `@use` 和 `@import` 有什么区别？
- 预处理器变量和 CSS 自定义属性有什么区别？

**参考资源**：
- [Sass 官方文档](https://sass-lang.com/documentation/)

**口头回答版**：
> CSS 预处理器在编译阶段扩展了 CSS 语法，主要特性包括： 变量：定义可复用的颜色、字体、间距等值。 嵌套：按 HTML 结构嵌套选择器，减少重复书写。 Mixin / 函数：复用代码片段，支持参数化。

---

<a id="FB-06-CO-A-005"></a>
### FB-06-CO-A-005：什么是 CSS-in-JS？它有哪些优缺点？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：CSS-in-JS、styled-components、Emotion、组件化
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CSS-in-JS 的概念，并说明它的主要优缺点和适用场景。

**参考答案**：

CSS-in-JS 是一种在 JavaScript 代码中编写 CSS 的技术，通常以组件作用域样式为目标，常见库有 styled-components、Emotion、Linaria、vanilla-extract。

主要优点：

1. **组件作用域样式**：自动生成唯一类名，避免全局命名冲突。
2. **动态样式**：可直接使用 JS 变量、props、state 生成样式。
3. **代码组织**：样式与组件同处一处，便于维护。
4. **Tree-shaking**：未使用的组件样式不会被打包。
5. **类型安全**：TypeScript 可提供样式属性和主题类型检查。

主要缺点：

1. **运行时开销**：部分方案在运行时生成样式，可能影响性能。
2. **包体积增加**：引入运行时库。
3. **SSR 复杂度**：需要处理样式抽取和 hydration。
4. **调试困难**：生成的类名通常是哈希值。
5. **生态锁定**：学习成本和迁移成本。

示例（styled-components）：

```jsx
import styled from 'styled-components';

const Button = styled.button`
  background: ${props => props.primary ? '#1890ff' : '#fff'};
  color: ${props => props.primary ? '#fff' : '#1890ff'};
`;
```

**评分维度**：
- 解释 CSS-in-JS 概念（20%）
- 列举至少 3 个优点（30%）
- 列举至少 3 个缺点（30%）
- 能举例说明使用方式（20%）

**常见错误**：
- 认为 CSS-in-JS 一定比传统 CSS 好
- 忽略运行时开销和 SSR 复杂度

**延伸追问**：
- CSS Modules 和 CSS-in-JS 有什么异同？
- 如何降低 CSS-in-JS 的运行时开销？

**参考资源**：
- [styled-components 文档](https://styled-components.com/docs)

**口头回答版**：
> CSS-in-JS 是一种在 JavaScript 代码中编写 CSS 的技术，通常以组件作用域样式为目标，常见库有 styled-components、Emotion、Linaria、vanilla-extract。 组件作用域样式：自动生成唯一类名，避免全局命名冲突。 动态样式：可直接使用 JS 变量、props、state 生成样式。 代码组织：样式与组件同处一处，便于维护。

---

<a id="FB-06-CO-A-006"></a>
### FB-06-CO-A-006：什么是原子化 CSS（Atomic CSS）？Tailwind 的优缺点是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：Atomic CSS、Tailwind、原子化、Utility-first
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释原子化 CSS（Atomic CSS）的概念，并以 Tailwind CSS 为例说明其优缺点。

**参考答案**：

原子化 CSS 是指每个类只负责一个单一、不可再分的样式职责，如 `.m-4` 只设置 `margin: 1rem`，`.text-center` 只设置 `text-align: center`。通过组合大量原子类来构建界面。

Tailwind CSS 是最流行的 Utility-first CSS 框架，提供大量预定义工具类，并支持 JIT（Just-In-Time）编译按需生成样式。

优点：

1. **开发速度快**：无需写自定义 CSS，直接在 HTML/JSX 中组合类名。
2. **避免命名困难**：不需要为每个组件发明类名。
3. **样式一致**：基于设计 token，保持设计系统统一。
4. **包体积小**：JIT 模式下只生成使用到的样式。
5. **响应式和状态变体**：如 `md:flex`、`hover:bg-blue-500`。

缺点：

1. **类名冗长**：HTML 中可能出现大量类名，可读性下降。
2. **语义性差**：类名不表达业务含义。
3. **学习成本**：需要记忆大量工具类。
4. **复用困难**：相同组合需要重复写或抽象为组件。
5. **与设计师协作**：设计稿到代码的映射需要适应。

```html
<button class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
  Submit
</button>
```

**评分维度**：
- 解释原子化 CSS 概念（30%）
- 列举至少 3 个优点（25%）
- 列举至少 3 个缺点（25%）
- 能写出 Tailwind 示例（20%）

**常见错误**：
- 把原子化 CSS 和行内样式划等号
- 认为 Tailwind 不能做自定义样式

**延伸追问**：
- 如何在 Tailwind 中处理复杂组件的样式复用？
- 原子化 CSS 和 BEM 方法论如何共存？

**参考资源**：
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

**口头回答版**：
> 原子化 CSS 是指每个类只负责一个单一、不可再分的样式职责，如 .m-4 只设置 margin: 1rem，.text-center 只设置 text-align: center。 通过组合大量原子类来构建界面。 Tailwind CSS 是最流行的 Utility-first CSS 框架，提供大量预定义工具类，并支持 JIT（Just-In-Time）编译按需生成样式。 开发速度快：无需写自定义 CSS，直接在 HTML/JSX 中组合类名。

---

<a id="FB-06-PE-A-001"></a>
### FB-06-PE-A-001：CSS 性能优化有哪些常见手段？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 性能、重排、重绘、渲染性能、选择器优化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请列举常见的 CSS 性能优化手段，并说明每种手段的原理。

**参考答案**：

常见 CSS 性能优化手段：

1. **减少重排（Reflow）和重绘（Repaint）**
   - 避免频繁修改影响布局的属性（如 width、height、top、left）。
   - 优先使用 transform 和 opacity 做动画，它们通常可由 GPU 合成。

2. **优化选择器匹配**
   - 避免过深和过于复杂的选择器。
   - 避免使用通配符选择器 `*` 设置全局样式。
   - CSS 选择器从右向左匹配，右侧应尽可能具体。

3. **合理使用 will-change**
   - 对即将动画的元素提前声明 `will-change: transform`，提示浏览器创建图层。
   - 动画结束后移除，避免占用过多 GPU 内存。

4. **提取关键 CSS（Critical CSS）**
   - 将首屏必需的内联到 `<head>`，异步加载剩余 CSS。

5. **压缩和合并 CSS**
   - 使用构建工具压缩、去重、合并文件。

6. **使用 CSS 硬件加速**
   - `transform: translate3d(0,0,0)` 或 `will-change` 可提升合成层性能。

7. **避免 @import 阻塞**
   - `<link>` 加载 CSS 不会阻塞并行下载，但 `@import` 会串行加载。

8. **字体加载优化**
   - 使用 `font-display: swap` 避免文本不可见。

```css
.animated {
  will-change: transform;
  transform: translateZ(0); /* 创建合成层 */
}
```

**评分维度**：
- 列举至少 5 种优化手段（40%）
- 说明重排/重绘/合成层原理（30%）
- 提到 will-change 和 transform 的正确使用（20%）
- 提到关键 CSS（10%）

**常见错误**：
- 滥用 `will-change` 导致 GPU 内存占用过高
- 对静态元素也使用 `transform: translate3d`

**延伸追问**：
- 哪些 CSS 属性会触发重排？哪些只触发重绘？
- 如何测量 CSS 渲染性能？

**参考资源**：
- [MDN - will-change](https://developer.mozilla.org/zh-CN/docs/Web/CSS/will-change)

**口头回答版**：
> 常见 CSS 性能优化手段： 减少重排（Reflow）和重绘（Repaint） - 避免频繁修改影响布局的属性（如 width、height、top、left）。 - 优先使用 transform 和 opacity 做动画，它们通常可由 GPU 合成。

---

<a id="FB-06-CA-A-003"></a>
### FB-06-CA-A-003：分析下面布局问题的原因。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：浮动、清除浮动、BFC、margin collapse
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<div class="container">
  <div class="left">Left</div>
  <div class="right">Right</div>
</div>
```

```css
.container {
  border: 2px solid #000;
}
.left, .right {
  float: left;
  width: 50%;
  height: 100px;
}
```

请问 `.container` 的边框会发生什么现象？为什么？如何解决？

**参考答案**：

现象：`.container` 的边框会坍塌，高度变为 0（或只剩边框本身），因为子元素都设置了 `float: left`，脱离了正常文档流，父元素无法感知它们的高度。

原因：浮动元素脱离文档流，父元素在计算高度时不会包含浮动子元素。

解决方案：

1. **触发 BFC**：给父元素添加 `overflow: hidden` 或 `display: flow-root`。
2. **clearfix 伪元素**：
   ```css
   .container::after {
     content: '';
     display: block;
     clear: both;
   }
   ```
3. **使用 flex/grid 替代浮动布局**（现代推荐）。

```css
.container {
  display: flow-root; /* 现代推荐，无副作用 */
}
```

**评分维度**：
- 正确判断父元素高度坍塌（30%）
- 解释浮动脱离文档流原理（30%）
- 给出至少 2 种解决方案（30%）
- 提到现代替代方案（10%）

**常见错误**：
- 给浮动子元素加 `clear: both`
- 使用空的 `<div style="clear: both">` 作为清除浮动元素（不符合语义化）

**延伸追问**：
- `clear` 属性是什么含义？
- 为什么 `overflow: hidden` 能清除浮动？

**参考资源**：
- [MDN - 浮动](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/CSS_layout/Floats)

**口头回答版**：
> 现象：.container 的边框会坍塌，高度变为 0（或只剩边框本身），因为子元素都设置了 float: left，脱离了正常文档流，父元素无法感知它们的高度。 原因：浮动元素脱离文档流，父元素在计算高度时不会包含浮动子元素。 触发 BFC：给父元素添加 overflow: hidden 或 display: flow-root。 clearfix 伪元素：

---

<a id="FB-06-SC-A-001"></a>
### FB-06-SC-A-001：设计一个响应式导航栏。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：响应式、导航栏、Flexbox、媒体查询、汉堡菜单
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请设计一个响应式导航栏：桌面端水平展示所有菜单项，平板和手机端收起为汉堡菜单。请给出 HTML/CSS 结构思路和关键代码。

**参考答案**：

结构思路：

1. 使用语义化标签 `<nav>` 包裹菜单。
2. 桌面端使用 Flexbox 水平排列菜单项。
3. 小屏幕下通过复选框 hack 或 JS 控制菜单显示/隐藏。
4. 使用媒体查询切换布局。

```html
<nav class="navbar">
  <div class="brand">Logo</div>
  <input type="checkbox" id="menu-toggle" class="menu-toggle" />
  <label for="menu-toggle" class="menu-icon">☰</label>
  <ul class="menu">
    <li><a href="#">Home</a></li>
    <li><a href="#">Products</a></li>
    <li><a href="#">About</a></li>
    <li><a href="#">Contact</a></li>
  </ul>
</nav>
```

```css
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu {
  display: flex;
  list-style: none;
  gap: 24px;
}

.menu-toggle,
.menu-icon {
  display: none;
}

@media (max-width: 768px) {
  .menu-icon {
    display: block;
    cursor: pointer;
  }
  .menu {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background: #fff;
  }
  .menu-toggle:checked ~ .menu {
    display: flex;
  }
}
```

**评分维度**：
- 结构语义化（20%）
- 桌面端布局正确（25%）
- 移动端切换逻辑正确（25%）
- 考虑可访问性（如 focus、ARIA）（20%）
- 代码简洁可维护（10%）

**常见错误**：
- 仅使用 div 模拟按钮，忽略键盘可访问性
- 汉堡菜单没有 aria-label 或 role

**延伸追问**：
- 如何为汉堡菜单添加键盘和屏幕阅读器支持？
- 如果使用 JS 控制菜单，如何处理动画和 focus trap？

**参考资源**：
- [MDN - 导航栏](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/nav)

**口头回答版**：
> 使用语义化标签 &lt;nav&gt; 包裹菜单。 桌面端使用 Flexbox 水平排列菜单项。 小屏幕下通过复选框 hack 或 JS 控制菜单显示/隐藏。 使用媒体查询切换布局。

---
<a id="FB-06-CO-A-010"></a>
### FB-06-CO-A-010：如何减少重排和重绘？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：重排、重绘、性能优化、CSS
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请给出具体的前端优化手段。

**参考答案**：

核心思路：重排（reflow/layout）重新计算几何信息，重绘（repaint）重新栅格化，二者都在主线程执行且代价高；优化目标是减少触发次数、缩小影响范围、把动画转移到合成线程。

1. **批量修改样式**：用 `classList` 切换类名或 `style.cssText` 一次性应用多处变更，避免逐条设置 `style.width`、`style.height`。
2. **读写分离，避免强制同步布局**：先集中读取 `offsetHeight`、`getBoundingClientRect()` 等布局值并缓存，再统一写入；交替读写会让浏览器每轮都立即重排。
3. **离线操作 DOM**：大面积修改前先 `display: none`、用 `DocumentFragment` 或克隆节点处理，完成后一次性挂回，把 N 次重排压成 1-2 次。
4. **动画只用合成属性**：位移/缩放/淡入淡出走 `transform` 和 `opacity`，在合成线程完成，不触发重排重绘；避免动画 `top/left/width/height`。
5. **临时提升合成层**：对即将动画的元素加 `will-change: transform`，结束后移除，防止 GPU 内存浪费。
6. **缩小重排影响面**：用 `position: absolute/fixed` 或 `contain: layout` 把变化隔离在局部子树，避免整页重排。
7. **滚动/resize 回调合帧**：不要在回调里直接读写布局，用 `requestAnimationFrame` 或节流函数统一处理。
8. **复杂列表虚拟化**：减少 DOM 节点总数，从源头降低每次重排成本。


**评分维度**：
- 批量修改（25%）：className/cssText
- 读写分离（25%）：避免强制同步布局
- 动画优化（25%）：transform/opacity
- DOM 批量操作（25%）：DocumentFragment

**常见错误**：
- 逐个修改元素样式
- 在循环中交替读取 offsetHeight 和设置样式
- 对所有元素滥用 will-change，占用 GPU 内存

**口头回答版**：
> 减少重排重绘的方法包括批量修改样式、读写分离、使用 transform/opacity 动画、批量 DOM 操作。

<a id="FB-06-CO-A-011"></a>
### FB-06-CO-A-011：CSS 层叠与继承如何工作？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：层叠、继承、优先级、CSS
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释层叠顺序、继承属性和 initial/inherit/unset/revert 关键字。

**参考答案**：

**层叠（Cascade）**决定多条规则命中同一元素时谁生效，比较顺序：

1. **来源与重要性**：浏览器默认样式 < 用户样式 < 作者样式；`!important` 反转该顺序（作者 `!important` < 用户 `!important`）。`@layer` 层叠层在来源之后参与比较，未分层样式优先于分层样式。
2. **特异性（specificity）**：按 (内联, ID, 类/属性/伪类, 元素/伪元素) 四元组逐段比较，永不进位。
3. **源码顺序**：同来源同特异性时，后声明的覆盖先声明的。

**继承（Inheritance）**：未声明的属性值从父元素取计算值。会继承的多为文本类属性（`color`、`font-*`、`line-height`、`text-align`、`visibility`、`cursor`）；盒模型、定位、背景类属性不继承。

四个全局关键字（适用于所有属性）：

```css
.card {
  color: inherit;    /* 强制继承父元素计算值 */
  margin: initial;   /* 恢复规范初始值（margin 为 0） */
  padding: unset;    /* 继承属性表现为 inherit，非继承属性表现为 initial */
  border: revert;    /* 回滚到上一层级（用户代理/用户样式）的值 */
  all: revert-layer; /* 回滚到上一个 @layer 层的值 */
}
```

`all: unset` 是常用重置技巧；`revert` 与 `unset` 的区别在于 `revert` 保留浏览器默认样式（如 div 的 `display: block`），而 `unset` 对 `display` 会落到初始值 `inline`。


**评分维度**：
- 层叠来源（30%）：浏览器/用户/作者
- 特殊性（30%）：选择器权重
- 继承（20%）：继承属性列表
- 关键字（20%）：initial/inherit/unset/revert

**常见错误**：
- 认为所有 CSS 属性都继承
- 用 !important 解决所有优先级问题
- 混淆 unset 和 revert 的行为

**口头回答版**：
> CSS 层叠由来源、选择器权重和源码顺序决定；继承属性自动继承，关键字 initial/inherit/unset/revert 用于重置。

<a id="FB-06-CO-A-012"></a>
### FB-06-CO-A-012：CSS 的 :is()、:where()、:has() 伪类有什么作用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 选择器、is、where、has
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明三个伪类的语法、优先级差异和典型场景。

**参考答案**：

三者都是 CSS Selectors Level 4 引入的函数式伪类：

```css
:is(h1, h2, h3) a { color: red; }         /* 匹配 h1/h2/h3 内的 a */
:where(.nav, .sidebar) a { color: blue; }
article:has(> img) { display: flex; }      /* 含直接 img 子元素的 article */
form:has(input:invalid) { border-color: red; } /* 表单校验联动 */
```

差异与要点：

1. **`:is()`**：接受 forgiving selector list，列表中个别选择器无效不影响其余生效；**特异性取列表中最高的那个**，如 `:is(#a, .b)` 按 ID 级计算。
2. **`:where()`**：语法同 `:is()`，但**特异性恒为 0**，适合做可被轻松覆盖的默认样式（reset、组件库基础样式）。
3. **`:has()`**：关系型伪类，根据后代/后继是否存在来选中元素，第一次让 CSS 有了"父选择器"；注意其参数不能嵌套另一个 `:has()`，也不能是伪元素。
4. **优先级速查**：`:where()` = 0；`:is()` / `:has()` / `:not()` = 参数列表中的最高特异性。

典型场景：用 `:where()` 写零权重基础主题，业务层无需堆特异性即可覆盖；用 `:has()` 替代"监听子项状态再给父级加 class"的 JS 胶水代码；用 `:is()` 收敛重复的后代选择器列表。兼容性上 `:is()` / `:where()` 已全面可用，`:has()` 自 2023 年起主流浏览器均已支持，旧环境需 `@supports selector(:has(a))` 检测回退。


**评分维度**：
- is（30%）：匹配任一与优先级
- where（30%）：零优先级
- has（30%）：父元素选择
- 兼容性（10%）：has 较新

**常见错误**：
- :where 和 :is 优先级混淆
- :has 内写入复杂选择器导致性能问题
- 在需要父元素选择时仍用 JS 监听

**口头回答版**：
> :is 匹配任一选择器并保留高优先级，:where 零优先级，:has 选择包含特定子元素的父元素。

<a id="FB-06-CO-A-013"></a>
### FB-06-CO-A-013：CSS 隔离方案有哪些？如何选型？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 隔离、BEM、CSS Modules、Shadow DOM、Scoped
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 BEM、CSS Modules、Shadow DOM、Scoped CSS、CSS-in-JS 的隔离方式。

**参考答案**：

五种主流方案的隔离机制与代价：

| 方案 | 隔离机制 | 优点 | 局限 |
|------|---------|------|------|
| BEM | 命名约定（`.block__el--mod`） | 零工具成本、可读性好 | 靠人自觉，可被全局样式穿透 |
| CSS Modules | 构建期把类名编译为哈希局部名（`.Button_root__a1b2c`） | 真正局部作用域、语法就是 CSS | 动态覆盖需 `:global`；跨包共享要规划 |
| Scoped CSS（Vue SFC） | 编译期给选择器加 `data-v-xxx` 属性选择器 | 零心智负担、单文件内聚 | 特异性被抬高一级；覆盖子组件需 `:deep()` |
| CSS-in-JS | 运行/编译期生成唯一类名，样式随组件 | 动态样式、TS 类型安全、天然按需 | 运行时方案有性能与 SSR 成本 |
| Shadow DOM | 浏览器原生封装：内部样式不外泄、外部样式不进入 | 最强隔离，微前端/Web Components 首选 | 主题穿透难（需 CSS 变量/`::part`）、SSR 与 SEO 复杂 |

选型建议：

- 中后台业务（React/Vue 工程）：CSS Modules 或 Scoped CSS，性价比最高。
- 对外发布的组件库：BEM 命名空间 + CSS 变量开放定制面，让消费者可预测地覆盖。
- 微前端跨技术栈：Shadow DOM 或运行时前缀隔离（如 qiankun 的 experimentalStyleIsolation），并在全局层禁用 `*` reset。
- 强动态主题：CSS-in-JS，或"CSS 变量 + 任意隔离方案"组合。


**评分维度**：
- BEM（20%）：命名约定
- CSS Modules（20%）：构建时局部类名
- Shadow DOM（20%）：原生隔离
- CSS-in-JS（20%）：运行时唯一类名
- 选型（20%）：根据项目规模

**常见错误**：
- 所有项目都强制使用 Shadow DOM，忽略可访问性和样式继承问题
- BEM 命名不规范导致冲突
- CSS Modules 和全局样式混用未处理

**口头回答版**：
> CSS 隔离可通过 BEM、CSS Modules、Scoped CSS、Shadow DOM、CSS-in-JS 实现，按封装需求和项目规模选型。

<a id="FB-06-CO-A-014"></a>
### FB-06-CO-A-014：CSS 的 contain 属性有什么作用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：contain、布局边界、渲染优化、CSS
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 layout/paint/size/style 各值的含义和性能影响。

**参考答案**：

`contain` 声明元素子树与页面其余部分的独立程度，让浏览器可以跳过对互不影响子树的布局、绘制与样式计算。

各取值含义：

- `layout`：元素内部布局不影响外部（内部变化不触发外部重排）；副作用是元素成为绝对/固定定位后代的包含块，并创建层叠上下文与独立格式化上下文。
- `paint`：后代不绘制到元素边界外（等价于裁剪），同样创建包含块与层叠上下文。
- `size`：元素尺寸不依赖后代内容——布局时视为无内容，没有显式尺寸会塌陷为 0。
- `style`：`counter`、`quote` 等计数器作用域限制在子树内。
- 简写：`strict` = `size layout paint`；`content` = `layout paint style`。

典型应用——长列表优化：

```css
.feed-item {
  content-visibility: auto;      /* 隐含 layout+style+paint containment，离屏跳过渲染 */
  contain-intrinsic-size: 300px; /* 离屏占位尺寸，防止滚动条跳动 */
}
```

风险与边界：

- `size` containment 下元素必须有显式宽高或 `contain-intrinsic-size`，否则塌为 0。
- `layout`/`paint` 会创建新的包含块，`position: fixed` 后代将相对该元素而非视口定位——弹窗、抽屉类组件不要加。
- `contain` 会创建层叠上下文，可能改变既有 `z-index` 表现，引入前需验证弹层叠放关系。


**评分维度**：
- 各值含义（50%）：layout/paint/size/style
- 优化效果（30%）：减少重排重绘范围
- 副作用（20%）：可能产生包含块

**常见错误**：
- 对所有元素使用 contain: strict
- 使用 contain: size 但元素尺寸依赖子元素
- 不理解 contain 会改变包含块和定位上下文

**口头回答版**：
> CSS contain 限制子树影响范围，取值 layout/paint/size/style，可减少重排重绘范围，但要注意副作用。

<a id="FB-06-CO-A-015"></a>
### FB-06-CO-A-015：如何实现单行文本溢出省略与多行溢出省略？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：文本溢出、ellipsis、CSS
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请给出单行和多行文本溢出省略的 CSS 方案。

**参考答案**：

单行省略（经典三件套，缺一不可）：

```css
.single {
  overflow: hidden;
  white-space: nowrap;       /* 禁止换行 */
  text-overflow: ellipsis;   /* 溢出显示省略号 */
}
```

多行省略：

```css
.multi {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;     /* 最多 3 行 */
  overflow: hidden;
}
```

注意事项：

1. `-webkit-line-clamp` 虽带前缀，但已纳入 CSS Overflow 4 草案，Chrome/Firefox/Safari 均支持，可放心使用；未来标准写法是 `line-clamp: 3`。
2. 单行省略要求元素或其 flex/grid 祖先有确定宽度约束——flex 子项常需 `min-width: 0`，否则被内容撑开而永不溢出。
3. `text-overflow` 只对 block 容器生效，行内元素需先改 `display`。
4. 可访问性与可用性：省略后应提供完整文本获取途径（`title` 属性、tooltip 或点击展开）；屏幕阅读器读取的是完整 DOM 文本，不受视觉省略影响。
5. 多行省略若要"展开全文"交互，可用 `line-clamp` 配合 `max-height` 过渡，不必退回 JS 截断——JS 截断在不同字号、不同语言下很难算准，还会破坏无障碍。


**评分维度**：
- 单行方案（40%）：white-space/overflow/text-overflow
- 多行方案（40%）：-webkit-line-clamp
- 可访问性（20%）：title 属性或完整文本

**常见错误**：
- 多行省略使用 JavaScript 计算导致性能差
- 忽略容器需要固定宽度或 max-width
- 省略后没有提供查看完整文本的方式

**口头回答版**：
> 单行省略用 white-space/overflow/text-overflow；多行用 -webkit-line-clamp。注意提供完整文本访问。

<a id="FB-06-PE-A-002"></a>
### FB-06-PE-A-002：CSS 加载与渲染性能有哪些优化手段？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 性能、关键 CSS、加载优化、渲染
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请从加载、解析、渲染三个阶段说明优化方法。

**参考答案**：

按加载、解析、渲染三阶段拆解。

**加载阶段**

1. 内联关键 CSS（Critical CSS），让首屏不等待外部样式表，控制在 ~14KB gzip 内。
2. 非关键 CSS 异步加载：

```html
<link rel="preload" href="non-critical.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="non-critical.css"></noscript>
```

3. 用 `<link>` 而非 `@import`——`@import` 串行阻塞，且无法被预加载扫描器提前发现。
4. 压缩去重（PurgeCSS / Lightning CSS）、按路由拆包、长缓存 + hash 指纹。
5. 字体：`font-display: swap`、子集化、`<link rel="preload" as="font" crossorigin>` 预载首屏字体。

**解析阶段**

1. 减少 CSSOM 体积：删除未使用规则，避免巨型框架全量引入。
2. 选择器扁平化：避免 5 层以上嵌套与通配符；现代浏览器选择器匹配虽快，但巨型 DOM × 复杂选择器在低端机仍有可观开销。
3. 合并 `@media`/`@supports` 中重复的大块规则，收敛断点。

**渲染阶段**

1. 动画只动 `transform`/`opacity`，走合成线程。
2. 读写分离 + `requestAnimationFrame` 合帧，避免强制同步布局。
3. `content-visibility: auto` + `contain-intrinsic-size` 跳过离屏区块渲染。
4. 长列表虚拟化降低节点总量，直接缩小每次 Style/Layout 的成本。
5. 用 DevTools Performance / Rendering 面板的 Layout Shift、Recalculate Style 事件定位热点，数据驱动优化。



**评分维度**：
- 加载（30%）：关键 CSS、异步、preload
- 解析（30%）：选择器复杂度
- 渲染（40%）：重排、合成、content-visibility

**常见错误**：
- 把所有 CSS 都内联
- 选择器过度嵌套导致解析慢
- 用 @import 同步加载样式阻塞渲染

**口头回答版**：
> CSS 性能优化包括内联关键 CSS、异步非关键 CSS、降低选择器复杂度、避免重排、使用合成属性动画。

<a id="FB-06-SC-A-003"></a>
### FB-06-SC-A-003：如何设计一个响应式图片组件？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：响应式图片、picture、srcset、sizes
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请使用 srcset、sizes 和 picture 实现不同场景的图片适配。

**参考答案**：

两类需求对应两种机制。

**分辨率切换（同一构图，不同尺寸/像素密度）——用 `srcset` + `sizes`：**

```html
<img
  src="hero-800.jpg"
  srcset="hero-400.jpg 400w, hero-800.jpg 800w, hero-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 800px"
  alt="产品主图"
  loading="lazy"
  decoding="async"
  width="800" height="450"
>
```

- `srcset` 的 `w` 描述符告诉浏览器各资源的实际宽度；`sizes` 告诉浏览器图片在各视口下的展示宽度，浏览器据此乘以设备 DPR 选出最省流量的资源。
- 不写 `sizes` 时默认按 `100vw` 计算，常导致加载过大的图。
- `width`/`height` 属性让浏览器提前算出宽高比占位，避免 CLS。

**艺术形式/格式切换（不同裁切或编码格式）——用 `<picture>`：**

```html
<picture>
  <source srcset="hero.avif" type="image/avif">
  <source srcset="hero.webp" type="image/webp">
  <source media="(max-width: 600px)" srcset="hero-mobile.jpg">
  <img src="hero.jpg" alt="产品主图" width="800" height="450">
</picture>
```

- `type` 按格式渐进增强（AVIF → WebP → JPEG），浏览器选第一个支持的。
- `media` 做艺术方向切换：移动端竖裁图、桌面横版图。
- `<img>` 必须存在，它是兜底和语义载体，`alt` 写在 `<img>` 上。

组件化封装要点：props 暴露多分辨率清单、`sizes`、焦点裁切参数；默认 `loading="lazy"`，但首屏 LCP 大图应 `loading="eager"` 并加 `fetchpriority="high"`；CDN 场景可拼接宽度参数动态生成 `srcset`。


**评分维度**：
- srcset/sizes（40%）：分辨率切换
- picture（30%）：艺术形式与格式切换
- alt（30%）：可访问性

**常见错误**：
- srcset 没有 sizes 导致浏览器无法选择
- 用 picture 做分辨率切换而非艺术形式切换
- 缺少 alt 和懒加载处理

**口头回答版**：
> 响应式图片组件用 srcset/sizes 做分辨率切换，picture 做格式/艺术形式切换，注意 alt 和懒加载。

<a id="FB-06-SC-A-004"></a>
### FB-06-SC-A-004：实现一个可拖拽排序列表的 HTML/CSS 思路

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：拖拽排序、HTML5 Drag、CSS、交互
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述拖拽排序的实现要点和视觉反馈方案。

**参考答案**：

**事件模型（HTML5 Drag & Drop）：**

1. 列表项设 `draggable="true"`。
2. `dragstart`：记录被拖项索引，`event.dataTransfer.setData()` 携带 id，`effectAllowed = 'move'`。
3. `dragover`：必须 `preventDefault()` 才允许放置；根据指针在目标项的上半/下半判断插入其前/后，实时移动占位符。
4. `drop`：计算新索引，**先更新数据模型**，再由状态驱动重渲染（React/Vue 中绝不直接手改 DOM 顺序后就不管数据）。
5. `dragend`：清理拖拽样式和占位符。

**视觉反馈：**

```css
.item.dragging { opacity: 0.4; transform: scale(0.98); }
.item.drop-target-top { box-shadow: inset 0 2px 0 #1890ff; } /* 插入指示线 */
.placeholder { background: #f0f5ff; border: 1px dashed #91caff; }
```

其余项的让位用 `transform: translateY()` 做 FLIP 平滑动画，而不是生硬地直接重排。

**工程要点：**

- 移动端无 HTML5 DnD，需用 Pointer Events（`pointerdown/move/up`）自实现，或选 SortableJS / dnd-kit 这类已封装兼容的库。
- 可访问性：提供键盘排序路径（聚焦项 + 方向键 + ARIA live 播报当前位置）。
- 性能：拖拽中只动 `transform`，不触发整列重排；虚拟列表场景要处理拖出可视区时的自动滚动（auto-scroll）。
- 框架选型：dnd-kit（React，支持触摸/键盘）、SortableJS（框架无关）、vuedraggable（Vue）。



**评分维度**：
- 事件（30%）：dragstart/dragover/drop
- 位置计算（30%）：鼠标位置与元素边界
- 视觉反馈（40%）：拖拽样式、占位符

**常见错误**：
- 拖拽结束后未更新数据模型导致 UI 与数据不一致
- 未处理 touch 事件导致移动端无法拖拽
- 缺少键盘可访问的排序方式

**口头回答版**：
> 可拖拽排序列表通过 drag 事件计算插入位置并更新 DOM，提供拖拽样式和占位符反馈。

<a id="FB-06-EN-A-002"></a>
### FB-06-EN-A-002：CSS 预处理器与 PostCSS 在现代工程中的角色

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：CSS 预处理器、PostCSS、工程化、CSS
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Sass/Less/Stylus 和 PostCSS 的分工与选型。

**参考答案**：

二者处在样式流水线的不同阶段，职责互补。

**预处理器（Sass/Less/Stylus）——"写"的阶段：**

- 提供变量、嵌套、mixin、函数、条件/循环、`@use` 模块系统，提升源码编写效率。
- 编译产物是普通 CSS，变量在**编译期**求值，无法运行时改变。
- Sass（dart-sass）是当前事实标准，`@use`/`@forward` 取代已废弃的全局 `@import`。

**PostCSS——"发"的阶段：**

- 一个 CSS AST 转换平台，本身不做任何事，能力全在插件：`autoprefixer`（按 browserslist 补前缀）、`postcss-preset-env`（CSS Nesting、容器查询等新语法降级）、`postcss-pxtorem`、cssnano 压缩；Tailwind、CSS Modules 也构建于其上。
- 处理的是最终产物，能做预处理器做不到的"面向浏览器兼容性"的事。

**分工与选型：**

```text
源码 (.scss) ──sass──> CSS ──postcss──> 产物 CSS
              编写效率              兼容性/优化
```

1. 习惯变量/嵌套/mixin 的团队：Sass 写源码 + PostCSS 后处理，Vite/webpack 中天然串成链。
2. 新项目可直接 `postcss-preset-env` 使用原生 CSS Nesting + CSS 变量，逐步摆脱预处理器——原生 CSS 变量还能运行时改主题，这是 Sass 变量做不到的。
3. 组件库双轨：Sass 变量供编译期深度定制，CSS 变量供运行时换肤。
4. 常见坑：Sass 的 `@import` 已官方废弃，需迁移到 `@use`；PostCSS 插件顺序敏感（如 Tailwind 需在 autoprefixer 之前）。



**评分维度**：
- 预处理器（40%）：变量、嵌套、混合
- PostCSS（40%）：插件化后处理
- 选型（20%）：项目需求与团队熟悉度

**常见错误**：
- 用预处理器替代所有 PostCSS 功能
- 过度使用嵌套导致选择器复杂
- PostCSS 配置缺失 autoprefixer 导致兼容性问题

**口头回答版**：
> CSS 预处理器提升编写效率，PostCSS 负责后处理与插件化转换，现代工程常结合使用。

<a id="FB-06-CO-A-016"></a>
### FB-06-CO-A-016：什么是渐进增强与优雅降级？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：渐进增强、优雅降级、兼容性、前端策略
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明两种策略的区别及适用场景。

**参考答案**：

两种兼容性策略的起点相反。

**渐进增强（Progressive Enhancement）——从地基向上盖：**

1. 先保证核心内容与功能在任何浏览器可用：语义化 HTML + 原生表单提交。
2. 再叠加现代 CSS/JS 增强体验，用特性检测而非 UA 嗅探：

```css
.grid { display: block; }                 /* 基础：块级堆叠 */
@supports (display: grid) {
  .grid { display: grid; grid-template-columns: repeat(3, 1fr); }
}
```

```js
if ('clipboard' in navigator) { /* 增强：一键复制 */ }
```

**优雅降级（Graceful Degradation）——从完整向下裁剪：**

先按现代浏览器做完整体验，再为旧环境打补丁：polyfill、回退样式、功能开关。适合内部系统、目标浏览器可控的场景。

**对比与落地：**

| 维度 | 渐进增强 | 优雅降级 |
|------|---------|---------|
| 起点 | 最低可用 | 完整体验 |
| 心态 | "新特性是奖励" | "旧浏览器是负担" |
| 成本结构 | 增强按需加载，低端机更省 | 补丁越积越多，易失控 |
| 适用 | 公共互联网、可访问性要求高 | 企业内网、浏览器白名单 |

工程化建议：

- 用 browserslist 明确支持矩阵，让 autoprefixer/babel 按矩阵产出，避免"无限兼容"。
- 特性检测（`@supports`、`in` 操作符）优于 UA 判断——UA 可被伪造，且无法覆盖新浏览器。
- 现代项目多走混合路线：源码写现代语法，babel/PostCSS 按目标降级；`<script type="module">` 与 `nomodule` 区分现代/旧浏览器加载不同 bundle。



**评分维度**：
- 渐进增强（40%）：由基础到增强
- 优雅降级（40%）：由完整到兼容
- 场景（20%）：目标用户与浏览器分布

**常见错误**：
- 把渐进增强等同于不支持任何新特性
- 优雅降级只针对 IE 而不考虑可访问性
- 完全放弃旧浏览器支持

**口头回答版**：
> 渐进增强从基础功能出发逐步增强，优雅降级从完整体验出发做旧浏览器兼容，实际常结合。
---

<a id="FB-06-CO-A-017"></a>
### FB-06-CO-A-017：Constraint Validation API 有哪些核心成员？如何实现自定义校验？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：约束验证、setCustomValidity、validity、checkValidity、reportValidity
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍浏览器约束验证（Constraint Validation）API 的核心成员，并说明如何用它实现"两次密码输入一致"这类自定义校验。

**参考答案**：

核心成员：

- **`validity` 对象**（`input.validity`）：一组布尔状态，包括 `valueMissing`（required 未填）、`typeMismatch`（格式不符，如 email）、`patternMismatch`、`tooLong` / `tooShort`、`rangeOverflow` / `rangeUnderflow`、`stepMismatch`、`customError`、`valid`。
- **`validationMessage`**：浏览器根据第一个失败约束生成的本地化提示文案。
- **`checkValidity()`**：返回布尔值，校验失败时在每个无效控件上派发 `invalid` 事件，但**不显示 UI**；表单和控件都有此方法。
- **`reportValidity()`**：在 `checkValidity` 基础上额外显示浏览器原生气泡并聚焦第一个无效字段。
- **`setCustomValidity(msg)`**：设置自定义错误，非空字符串使控件进入 `customError` 状态；**校验通过时必须调 `setCustomValidity('')` 清空**，否则控件永远无效。
- **`willValidate`**：该控件是否参与校验（disabled、readonly 等不参与）。
- **`invalid` 事件**：校验失败时在每个无效控件上触发，**不冒泡**（需用捕获阶段在表单上统一监听）。

自定义校验示例——确认密码一致：

```js
const pwd = document.querySelector('#pwd');
const confirm = document.querySelector('#confirm');

confirm.addEventListener('input', () => {
  confirm.setCustomValidity(
    confirm.value === pwd.value ? '' : '两次输入的密码不一致'
  );
});

form.addEventListener('submit', (e) => {
  if (!form.checkValidity()) {
    e.preventDefault();
    form.reportValidity();
  }
});
```

样式上可用 `:invalid` / `:user-invalid`（仅当用户交互过才匹配，避免初始红框）做视觉反馈。

**评分维度**：
- 列举 validity 主要状态（25%）
- 区分 checkValidity 与 reportValidity（25%）
- 说清 setCustomValidity 的用法与必须清空（25%）
- 知道 invalid 事件不冒泡（15%）
- 提到 :user-invalid 或 validationMessage（10%）

**常见错误**：
- 调了 `setCustomValidity('错误')` 后在值变正确时忘记清空，导致表单永远无法提交
- 在表单上用普通冒泡监听 `invalid` 事件，永远收不到
- 在每次 input 事件里直接调 `reportValidity()`，用户还在打字就被气泡轰炸

**延伸追问**：
- 如果候选人答对了，可追问：如何在表单级别统一监听所有控件的 invalid 事件？（`form.addEventListener('invalid', fn, true)`，捕获阶段）
- 如果候选人答错了，可引导：`setCustomValidity('')` 传空字符串意味着什么？

**相关题目**：
- [FB-06-CO-B-023 HTML5 原生表单校验有哪些属性？浏览器何时触发校验？](#FB-06-CO-B-023)
- [FB-06-CA-B-002 分析下面表单代码的校验行为](#FB-06-CA-B-002)

**参考资源**：
- [MDN - 约束验证](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Constraint_validation)

**口头回答版**：
> 约束验证 API 的核心是 validity 对象，包含 valueMissing、typeMismatch、patternMismatch、tooLong、customError 等状态；checkValidity 只返回结果不显示 UI，reportValidity 会弹原生气泡并聚焦；setCustomValidity 设置自定义错误，通过时必须传空串清空，否则控件永远无效。invalid 事件不冒泡，要在表单上监听需用捕获阶段。自定义校验的典型场景是确认密码，在 input 事件里比较两次输入并设置或清空 customError。

---

---

<a id="FB-06-CO-A-018"></a>
### FB-06-CO-A-018：ARIA 第一规则是什么？role 和 aria-* 属性是什么关系？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：ARIA 第一规则、role、aria 属性、landmark、无障碍
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 WAI-ARIA 使用的第一规则，说明 `role` 与 `aria-*` 属性的区别与关系，并列举常见的 landmark 角色。

**参考答案**：

**ARIA 第一规则**：如果可以使用具有正确语义的原生 HTML 元素，就不要使用 ARIA。即优先 `<button>` 而非 `<div role="button">`。配套原则是 "**No ARIA is better than bad ARIA**"——错误的 ARIA 比没有 ARIA 更有害，因为它会向辅助技术传递错误语义。

**role 与 aria-* 的关系**：

- `role` 定义元素"**是什么**"（角色），如 `role="dialog"`、`role="tab"`。它会**覆盖元素的原生角色**暴露给辅助技术，但**只改语义，不改行为**：`role="button"` 不会让 div 获得键盘聚焦和激活能力，这些必须自己实现。
- `aria-*` 属性描述元素的"**状态（state）和性质（property）**"：状态如 `aria-expanded`、`aria-checked`、`aria-disabled`、`aria-hidden`（会随交互动态变化）；性质如 `aria-label`、`aria-labelledby`、`aria-describedby`、`aria-controls`（相对稳定）。
- 角色通常决定**允许使用哪些 aria-* 属性**，例如 `aria-checked` 只在 `checkbox`/`radio` 等角色上有意义。

常见 landmark 角色与原生元素对应：

| landmark role | 原生元素 |
|---|---|
| banner | `<header>`（页面级） |
| navigation | `<nav>` |
| main | `<main>` |
| complementary | `<aside>` |
| contentinfo | `<footer>`（页面级） |
| search | `<search>` 或 role="search" |
| form | `<form>`（有 accessible name 时） |

使用原生元素即自动获得 landmark 角色，读屏用户可按 landmark 跳转页面区块。注意冗余写法 `<nav role="navigation">` 没有必要。

**评分维度**：
- 准确说出第一规则与 No ARIA is better than bad ARIA（30%）
- 说清 role 只改语义不改行为（30%）
- 区分状态与性质两类 aria 属性（20%）
- 列举至少 4 个 landmark 及原生对应（20%）

**常见错误**：
- 给 `<button>` 再写 `role="button"`，冗余且暴露对 ARIA 的误解
- 写了 `role="checkbox"` 却不实现 Space 切换和 `aria-checked` 维护
- 用 `aria-label` 改写已有可见文本按钮的名称，导致读屏与视觉不一致（语音控制用户说"点击保存"无法命中）

**延伸追问**：
- 如果候选人答对了，可追问：`aria-hidden="true"` 用在什么场景？能用在可聚焦元素上吗？
- 如果候选人答错了，可引导：`<div role="button">` 和 `<button>` 在读屏和键盘行为上差在哪？

**相关题目**：
- [FB-06-CO-B-028 aria-label、aria-labelledby、aria-describedby 有什么区别？](#FB-06-CO-B-028)
- [FB-06-CA-A-005 分析下面代码中的 ARIA 误用](#FB-06-CA-A-005)

**参考资源**：
- [MDN - WAI-ARIA 基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Accessibility/WAI-ARIA_basics)
- [W3C - Using ARIA](https://www.w3.org/TR/using-aria/)

**口头回答版**：
> ARIA 第一规则是能用原生语义元素就不用 ARIA，配套原则是坏的 ARIA 不如没有。role 定义元素是什么，覆盖原生角色但只改语义不改行为，比如 role 等于 button 不会带来键盘聚焦和激活。aria 星号属性描述状态和性质，状态如 aria-expanded 会随交互变化，性质如 aria-label 相对稳定，角色决定哪些属性合法。landmark 角色如 banner、navigation、main、complementary、contentinfo 与 header、nav、main、aside、footer 一一对应，用原生元素就自动获得，不需要重复写 role。

---

---

<a id="FB-06-CO-A-019"></a>
### FB-06-CO-A-019：CSS 会阻塞渲染吗？会阻塞脚本执行吗？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：渲染阻塞、CSSOM、FOUC、异步 CSS、关键渲染路径
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从关键渲染路径的角度回答：CSS 是否阻塞 HTML 解析？是否阻塞渲染？是否阻塞脚本执行？为什么？

**参考答案**：

三个问题的答案不同：

1. **CSS 不阻塞 HTML 解析**。DOM 构建与 CSS 下载可以并行（preload scanner 会提前发现 `<link>` 并发起请求），解析器遇到样式表不会停下来。
2. **CSS 阻塞渲染**。Render Tree = DOM + CSSOM，缺一不可。在 CSSOM 构建完成前，浏览器不会进行任何绘制——否则用户会看到一段无样式内容再跳变（FOUC），浏览器宁可短暂白屏。
3. **CSS 阻塞其后的脚本执行**。脚本可能查询样式（`getComputedStyle`、`offsetWidth`），浏览器必须保证脚本执行时，它之前的样式表已全部加载并构建为 CSSOM，因此脚本会排队等待前置 CSS。这意味着"一个慢 CSS + 一个快 JS"时，JS 也要等 CSS。

推论与优化手段：

- 首屏 CSS 应尽量小、尽量少请求数——它同时卡住渲染和脚本。
- **关键 CSS 内联**到 `<head>`，其余异步加载：
  ```html
  <link rel="preload" href="non-critical.css" as="style" onload="this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="non-critical.css"></noscript>
  ```
- `media` 属性可让不匹配当前环境的样式表**不阻塞渲染**（仍会下载，但低优先级）：
  ```html
  <link rel="stylesheet" href="print.css" media="print">
  ```
- 脚本侧配合 `defer`，避免脚本执行被 CSSOM 进一步拖慢首屏。

**评分维度**：
- 正确回答三个"是否阻塞"（40%）
- 解释 Render Tree 依赖 CSSOM（20%）
- 解释脚本对样式的隐式依赖（25%）
- 给出 media 属性或关键 CSS 异步加载方案（15%）

**常见错误**：
- 笼统回答"CSS 阻塞解析"，分不清解析、渲染、脚本执行三件事
- 认为 `media="print"` 的样式表不会下载（会下载，只是不阻塞渲染）
- 在 `<body>` 底部放 `<link rel="stylesheet">`，导致样式表发现晚且可能造成 FOUC/重绘

**延伸追问**：
- 如果候选人答对了，可追问：CSS 阻塞脚本执行的这条规则，对 `<script async>` 同样成立吗？（成立，async 脚本执行前同样要等它之前的 CSSOM）
- 如果候选人答错了，可引导：把 CSS 全删了，页面是立刻渲染无样式内容，还是白屏？

**相关题目**：
- [FB-06-CO-B-029 `<script>` 的 defer 和 async 有什么区别？](#FB-06-CO-B-029)
- [FB-06-CA-B-003 分析下面 head 中资源的加载与执行顺序](#FB-06-CA-B-003)
- [FB-06-PE-P-001 什么是关键 CSS（Critical CSS）？如何提取和优化？](#FB-06-PE-P-001)

**参考资源**：
- [web.dev - 关键渲染路径](https://web.dev/articles/critical-rendering-path)

**口头回答版**：
> CSS 不阻塞 HTML 解析，DOM 构建与样式表下载并行。但 CSS 阻塞渲染，因为 Render Tree 由 DOM 和 CSSOM 共同构成，CSSOM 未就绪浏览器宁可白屏也不绘制，避免无样式内容闪烁。CSS 还阻塞其后的脚本执行，因为脚本可能读取计算样式，必须等前置样式表生效。优化方向是首屏 CSS 精简、关键 CSS 内联、非关键 CSS 用 preload 加 onload 异步加载、打印样式用 media 等于 print 解除渲染阻塞。

---

---

<a id="FB-06-CO-A-020"></a>
### FB-06-CO-A-020：canonical、robots meta 与 robots.txt 有什么区别与配合关系？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：canonical、robots meta、noindex、robots.txt、SEO
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请分别说明 `<link rel="canonical">`、`<meta name="robots">` 和 `robots.txt` 的作用，以及三者配合使用时的常见误区。

**参考答案**：

三者作用于 SEO 的不同环节：

1. **`robots.txt`**（站点根目录）：控制**抓取（crawling）**，告诉爬虫哪些路径**不许访问**。它只是约定，不具强制力。关键认知：**被 disallow 的页面仍可能被收录**——如果外部有链接指向它，Google 可以只收录 URL（无内容摘要），因为爬虫根本没机会看到页面内容，也就看不到页面里的 noindex。
2. **`<meta name="robots" content="noindex, nofollow">`**（页面级）：控制**索引（indexing）**。`noindex` 要求不收录本页，`nofollow` 要求不跟踪本页链接。前提：爬虫**必须能抓取到页面**才能读到这个指令——所以**不要在 robots.txt 里 disallow 一个你想 noindex 的页面**，这是最常见的矛盾配置。
3. **`<link rel="canonical" href="...">`**（页面级）：解决**重复内容归一**。当多个 URL 内容相同或高度相似（带 utm 参数、http/https、分页、打印版）时，指定权威 URL，把权重集中到一个地址。它是**提示而非指令**，搜索引擎可忽略；跨域也可使用（如内容被转载时指向原文）。

配合策略示例：

- 带追踪参数的分享链接 → canonical 指向干净 URL。
- 后台、搜索结果页、筛选组合页 → `noindex, follow`（不收录但允许权重沿链接传递）。
- 整站未上线的预发环境 → robots.txt 全站 disallow + 基础认证（单靠 robots.txt 防不住"只收录 URL"的情况，更可靠的是 HTTP 认证或 noindex）。
- 已删除的页面 → 返回 404/410，而不是靠 robots.txt 屏蔽。

**评分维度**：
- 区分抓取、索引、归一三个层面（30%）
- 说清 disallow 的页面仍可能以纯 URL 形式被收录（25%）
- 说清 noindex 必须先允许抓取、两者矛盾配置的坑（25%）
- 说清 canonical 是提示、用于权重归一（20%）

**常见错误**：
- 在 robots.txt 里 disallow 某页面，同时期待页面里的 noindex 生效（爬虫看不到 noindex）
- 用 robots.txt 当"保密手段"屏蔽敏感路径（文件公开可访问，反而暴露路径）
- 每个分页都 canonical 到第一页（分页内容不同，应各自自引用 canonical）

**延伸追问**：
- 如果候选人答对了，可追问：已经上线多年的旧页面要下线，用 301、404 还是 noindex？分别影响什么？
- 如果候选人答错了，可引导：robots.txt 里 disallow 了 /admin，Google 搜索结果里还会出现它吗？

**相关题目**：
- [FB-06-CO-B-026 `<title>` 和 `<meta name="description">` 对 SEO 有什么作用？](#FB-06-CO-B-026)
- [FB-06-SC-B-002 活动落地页要被搜索引擎收录并能生成社交分享卡片，head 里应该配置什么？](#FB-06-SC-B-002)

**参考资源**：
- [Google 搜索中心 - robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google 搜索中心 - 规范化](https://developers.google.com/search/docs/crawling-indexing/canonicalization)

**口头回答版**：
> 三者作用层面不同：robots.txt 控制抓取，决定爬虫能不能访问；robots meta 的 noindex 控制索引，决定页面能不能进搜索结果，但前提是爬虫能抓到页面才能读到它；canonical 解决重复内容归一，把权重集中到权威 URL，是提示不是指令。最大的坑是在 robots.txt 里 disallow 一个想 noindex 的页面，爬虫进不来永远看不到 noindex，页面还可能以纯 URL 形式被收录。敏感内容靠 robots.txt 也挡不住，要用认证。

---

---

<a id="FB-06-CO-A-021"></a>
### FB-06-CO-A-021：为什么 Chrome 中直接给 video.src 赋 m3u8 播不了？HLS 与 MSE 的原理是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：HLS、MSE、m3u8、自适应码率、流媒体
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
直播/点播场景常用 m3u8 地址。为什么在 Safari 里 `<video src="x.m3u8">` 能播，Chrome 里却不行？hls.js 这类库是如何让 Chrome 播放 HLS 的？

**参考答案**：

播不了的原因：HLS（HTTP Live Streaming）是 Apple 的协议，**只有 Safari（尤其 iOS）原生支持**。`<video>` 元素本身只认渐进式媒体文件（如 MP4/WebM），Chrome 的 video 元素无法直接解析 m3u8 播放列表。

HLS 的工作方式：

- `.m3u8` 是一个**文本播放列表**：主 playlist 列出多个码率的子 playlist；子 playlist 列出按时间切片的媒体分片（`.ts` 或 fMP4）。
- 播放器不断下载分片、按序拼接播放；直播场景则周期性重新拉取 playlist 获取新分片。
- **自适应码率（ABR）**：播放器根据实时带宽和缓冲区水位，在不同码率的子流之间切换。

hls.js 的原理——基于 **MSE（Media Source Extensions）**：

1. JS 通过 fetch 拉取 m3u8，解析出分片地址。
2. 创建 `MediaSource` 对象，用 `URL.createObjectURL(mediaSource)` 作为 `video.src`，把视频元素变成一个"可编程数据入口"。
3. 在 MediaSource 上创建 `SourceBuffer`（如 `video/mp4; codecs="avc1.42E01E"`）。
4. 下载 `.ts` 分片后**转封装（transmux）**为 fMP4，通过 `sourceBuffer.appendBuffer()` 喂给浏览器解码渲染。
5. 循环监测缓冲区和带宽，做分片调度与码率切换；遇到缓冲耗尽、分片错误时做恢复。

```js
if (Hls.isSupported()) {          // Chrome/Firefox/Edge：走 MSE
  const hls = new Hls();
  hls.loadSource('live.m3u8');
  hls.attachMedia(video);
} else if (video.canPlayType('application/vnd.apple.mpegurl')) {
  video.src = 'live.m3u8';        // Safari：原生支持
}
```

DASH 协议（MPEG-DASH）思路相同，dash.js 同样基于 MSE。MSE 的意义：把"流媒体协议处理"从浏览器内核解耦出来，交给 JS 实现，这是所有 Web 播放器 SDK 的地基。

**评分维度**：
- 说清 Safari 原生、Chrome 不原生支持 HLS（20%）
- 说清 m3u8 是播放列表 + 分片结构（20%）
- 说清 MSE 的 MediaSource/SourceBuffer/appendBuffer 流程（35%）
- 提到 ABR 自适应码率（15%）
- 给出兼容性分支代码（10%）

**常见错误**：
- 认为给 video.src 赋 m3u8 播不了是"跨域问题"，盲目去配 CORS
- 以为 hls.js 是自己实现了解码器（解码仍是浏览器做的，JS 只做拉流、转封装和喂数据）
- 不分平台直接用 hls.js，Safari 上反而绕过了更省电的原生播放

**延伸追问**：
- 如果候选人答对了，可追问：直播延迟高，从 HLS 分片机制上分析延迟主要来自哪里？（分片时长 × 缓冲分片数、playlist 刷新周期；低延迟方案 LL-HLS、WebRTC）
- 如果候选人答错了，可引导：m3u8 文件打开看是什么？视频数据存在里面吗？

**相关题目**：
- [FB-06-CO-B-024 `<video>` 和 `<audio>` 有哪些常用属性？autoplay 有什么限制？](#FB-06-CO-B-024)
- [FB-06-SC-A-005 设计一个自定义皮肤的视频播放器，需要哪些能力？](#FB-06-SC-A-005)

**参考资源**：
- [MDN - Media Source Extensions](https://developer.mozilla.org/zh-CN/docs/Web/API/Media_Source_Extensions_API)
- [hls.js 仓库](https://github.com/video-dev/hls.js/)

**口头回答版**：
> HLS 是 Apple 的协议，只有 Safari 原生支持，Chrome 的 video 元素只认渐进式文件，解析不了 m3u8 播放列表。m3u8 本质是文本清单：主清单列码率，子清单列 ts 或 fMP4 分片。hls.js 基于 MSE：创建 MediaSource 挂到 video.src 上，通过 SourceBuffer 的 appendBuffer 把转封装后的分片喂给浏览器解码，同时按带宽做码率切换。工程上要分平台：支持 MSE 的走 hls.js，Safari 走原生 canPlayType 分支。DASH 同理，所有 Web 播放器 SDK 都建立在 MSE 之上。

---

---

<a id="FB-06-SC-A-005"></a>
### FB-06-SC-A-005：设计一个自定义皮肤的视频播放器，需要哪些能力？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：自定义播放器、video API、全屏、字幕、可访问性
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
产品要求视频播放器使用统一品牌皮肤（不用浏览器原生控制条），支持播放/暂停、进度拖拽、音量、倍速、全屏和字幕。请说明实现思路，覆盖关键 API、事件和可访问性。

**参考答案**：

整体思路：**不自己实现媒体逻辑，只在 `<video>` 元素之上做一层自定义 UI**——去掉 `controls` 属性，用 JS 调用 video 元素的 API、监听其事件驱动 UI。

核心能力与对应 API：

1. **播放/暂停**：`video.play()`（注意返回 Promise，自动播放被拒会 reject）/ `video.pause()`；监听 `play` / `pause` 事件同步按钮状态，而不是只看点击（媒体可能因其他原因暂停，如另一个媒体开始播放）。
2. **进度条**：`loadedmetadata` 后拿到 `duration`；`timeupdate` 事件驱动播放进度；`video.buffered`（TimeRanges）显示已缓冲部分；拖拽时用 `seeking` / `seeked` 事件做"拖拽中暂停刷新、松手跳转 `currentTime`"。
3. **音量/静音**：`video.volume`（0-1）、`video.muted`；监听 `volumechange`。
4. **倍速**：`video.playbackRate`，提供 0.5x-2x 档位。
5. **全屏**：Fullscreen API——`container.requestFullscreen()` / `document.exitFullscreen()`，监听 `fullscreenchange` 切换图标与布局。注意 iPhone Safari 的 video 元素不支持容器全屏，只能用 `video.webkitEnterFullscreen()` 回退到原生全屏。
6. **字幕**：`<track kind="subtitles" src="zh.vtt" srclang="zh" label="中文">`（WebVTT 格式），通过 `video.textTracks` 控制显隐。
7. **可访问性**：每个控制按钮用原生 `<button>` + `aria-label`；支持键盘快捷键（Space 播放暂停、←/→ 快退快进、↑/↓ 音量、F 全屏、M 静音）；焦点样式可见；进度条用 `role="slider"` + `aria-valuenow` 或原生 `<input type="range">`。
8. **异常与状态**：监听 `error`、`stalled`、`waiting`（缓冲中显示 loading）、`ended`；`networkState` / `readyState` 辅助诊断。

分层结构：视频层（`<video>`）→ 字幕/弹幕层 → 控制条层（渐隐渐现，hover/触摸/键盘聚焦时显示，播放中数秒无操作隐藏）。

**评分维度**：
- 明确"自定义 UI 壳 + 原生 video 内核"的架构（20%）
- 播放/进度/音量/倍速/全屏 API 覆盖完整（30%）
- 知道 iOS 全屏回退与 play() 的 Promise（15%）
- 字幕 track 与 WebVTT（10%）
- 可访问性：按钮语义、快捷键、aria（15%）
- 异常状态处理（10%）

**常见错误**：
- 只监听按钮 click 更新播放状态图标，媒体因缓冲或代码 pause 时 UI 与真实状态脱节
- 进度拖拽时不抑制 timeupdate 刷新，拖拽中被播放进度"抢回"
- 忘记隐藏原生 controls 又没完全禁用默认右键菜单/快捷键，出现两套控制逻辑打架

**延伸追问**：
- 如果候选人答对了，可追问：如何实现"画中画"？（`video.requestPictureInPicture()`，注意 Safari 是 webkitSetPresentationMode）
- 如果候选人答错了，可引导：不用 controls 属性，浏览器还会帮你处理键盘操作吗？

**相关题目**：
- [FB-06-CO-B-024 `<video>` 和 `<audio>` 有哪些常用属性？autoplay 有什么限制？](#FB-06-CO-B-024)
- [FB-06-CO-A-021 为什么 Chrome 中直接给 video.src 赋 m3u8 播不了？HLS 与 MSE 的原理是什么？](#FB-06-CO-A-021)

**参考资源**：
- [MDN - HTMLMediaElement](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement)
- [MDN - Fullscreen API](https://developer.mozilla.org/zh-CN/docs/Web/API/Fullscreen_API)

**口头回答版**：
> 思路是保留原生 video 作为播放内核，去掉 controls，在其上做自定义 UI 层。播放暂停用 play 和 pause，状态以 play 和 pause 事件为准；进度用 loadedmetadata 拿时长、timeupdate 刷新、buffered 显示缓冲，拖拽期间抑制刷新松手再设 currentTime；音量倍速对应 volume、muted、playbackRate；全屏用 Fullscreen API，iPhone 上要回退到 webkitEnterFullscreen；字幕用 track 元素加 WebVTT。可访问性上按钮用原生 button 加 aria-label，提供键盘快捷键，进度条用 range 或 role 等于 slider。还要处理 error、stalled、waiting 等异常状态。

---

---

<a id="FB-06-SC-A-006"></a>
### FB-06-SC-A-006：设计一个多步骤注册表单，含分步校验与错误汇总。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：多步表单、分步校验、焦点管理、aria-live、状态持久化
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
设计一个三步注册表单（账号信息 → 个人资料 → 确认提交）。要求：每步独立校验、错误有汇总提示、键盘与读屏用户可用、刷新不丢已填数据。说明结构与关键实现。

**参考答案**：

结构设计：

```html
<form id="reg" novalidate>
  <ol class="steps" aria-label="注册进度">
    <li aria-current="step">1. 账号信息</li>
    <li>2. 个人资料</li>
    <li>3. 确认提交</li>
  </ol>

  <div class="error-summary" role="alert" tabindex="-1" hidden></div>

  <fieldset data-step="1">
    <legend>账号信息</legend>
    <label for="email">邮箱</label>
    <input id="email" type="email" required autocomplete="username">
    <label for="pwd">密码</label>
    <input id="pwd" type="password" required minlength="8" autocomplete="new-password">
    <button type="button" data-action="next">下一步</button>
  </fieldset>

  <fieldset data-step="2" hidden> ... </fieldset>
  <fieldset data-step="3" hidden> ... <button type="submit">提交注册</button> </fieldset>
</form>
```

关键实现：

1. **分步校验**：点击"下一步"时，只对当前 `fieldset` 内的控件跑校验——`[...fs.querySelectorAll('input')].every(i => i.reportValidity())`（或 `checkValidity` + 自定义渲染）。通过才切步，当前步数据写入状态对象。
2. **错误汇总**：顶部放 `role="alert"` 的汇总区，列出所有错误并锚点链接到对应字段；提交失败时把焦点移到汇总区（`tabindex="-1"` + `.focus()`），读屏用户立即听到完整错误列表；字段级错误同时用 `aria-describedby` + `aria-invalid` 标记。
3. **进度指示**：有序列表表达步骤，`aria-current="step"` 标记当前步；切步后把焦点移到新步的 `legend`/标题上（`tabindex="-1"`），否则焦点还停留在已隐藏的元素上。
4. **状态与持久化**：所有步骤的输入实时写入一个 state 对象并 `localStorage` 暂存；刷新后恢复。切步用 `hidden` 切换而非销毁 DOM，天然保留输入。
5. **防重复提交与最终校验**：提交按钮在请求期间 disabled + loading；最终提交时再做一次全量校验；**服务端必须二次校验**，前端校验只是体验层。
6. 浏览器历史：可用 hash（`#/step/2`）同步步骤，支持前进后退。

**评分维度**：
- 分步校验只作用于当前 fieldset（25%）
- 错误汇总区 + 焦点管理（25%）
- 进度指示与 aria-current（15%）
- 状态持久化与防刷新丢失（15%）
- 防重复提交 + 服务端二次校验（10%）
- fieldset/legend 语义结构（10%）

**常见错误**：
- 点"下一步"时调 `form.reportValidity()`，把后面还没到的步骤的错误也报出来
- 切步用 v-if/innerHTML 重建 DOM，已填数据丢失且焦点掉到 body
- 只有字段级红框，没有汇总区，读屏用户提交失败后不知道哪里错了

**延伸追问**：
- 如果候选人答对了，可追问：第二步依赖第一步的邮箱去重校验（异步请求），如何设计校验时序与防抖？
- 如果候选人答错了，可引导：视障用户点提交后页面没变，他怎么知道发生了什么？

**相关题目**：
- [FB-06-SC-B-001 设计一个可访问的登录表单，说明 HTML 结构与校验反馈方案。](#FB-06-SC-B-001)
- [FB-06-CO-A-017 Constraint Validation API 有哪些核心成员？如何实现自定义校验？](#FB-06-CO-A-017)

**参考资源**：
- [WAI - 多页表单](https://www.w3.org/WAI/tutorials/forms/multi-page/)

**口头回答版**：
> 结构上每步一个 fieldset 加 legend，顶部有序列表做进度指示并用 aria-current 标记当前步。点下一步只对当前 fieldset 的控件校验，通过才切步并写入状态对象。错误处理分两层：字段级用 aria-describedby 加 aria-invalid，顶部放 role 等于 alert 的汇总区并管理焦点。数据实时暂存 localStorage 防刷新丢失，切步用 hidden 不销毁 DOM。最终提交做全量校验、按钮防重复点击，服务端必须二次校验。步骤可用 hash 同步支持浏览器前进后退。

---

---

<a id="FB-06-SC-A-007"></a>
### FB-06-SC-A-007：线上页面首屏白屏 3 秒，怀疑是 head 中资源阻塞，如何定位与优化？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：白屏、渲染阻塞、瀑布图、defer、关键 CSS、性能定位
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
某内容页上线后首屏白屏约 3 秒才渲染。已知 head 中有多个同步脚本和两份全量样式表。请给出完整的定位流程和优化方案，并说明如何验证收益。

**参考答案**：

**第一步：定位（先测量，不猜）**

1. **Network 瀑布图**：开 DevTools Network，模拟 Fast 3G/低端机（throttling），看瀑布：
   - 同步脚本是否串行地"下载→执行→再下载下一个"，解析器被卡住；
   - CSS 是否体积过大、请求数过多、被拆成多级 `@import` 串行加载；
   - 是否存在重定向链、慢接口阻塞了 SSR 首屏 HTML 本身。
2. **Performance 面板**：录一次加载，看 Main 线程在 FCP 之前被什么占满——长任务若是 `Parse HTML` 间隙中的 `Evaluate Script`，即为同步脚本阻塞。
3. **Lighthouse / WebPageTest**：Render-blocking resources 审计项会直接列出阻塞资源及其预估节省时长。
4. 线上数据：看 RUM 的 FCP/LCP 分位数，确认不是个例。

**第二步：优化（按收益排序）**

1. **脚本治理**：
   - 业务脚本全部加 `defer`；独立第三方脚本（统计、客服）加 `async` 或延后到 `requestIdleCallback`/用户交互后加载；
   - 检查同步脚本是否真有必要在 head（如 AB 实验、反跳砖，必要时内联精简版）。
2. **CSS 治理**：
   - 提取首屏**关键 CSS 内联**（控制在 ~14KB gzip 内）；
   - 其余 CSS 用 `rel="preload" as="style" onload` 技巧异步加载，配 `<noscript>` 兜底；
   - 移除 `@import`，改用并行 `<link>`；按需拆分路由级 CSS，删除未使用样式（Coverage 面板）。
3. **资源提示**：对关键 CSS/字体加 `<link rel="preload">`，对第三方域加 `preconnect`/`dns-prefetch`。
4. **字体**：`font-display: swap`，避免字体加载阻塞文本渲染。

**第三步：验证**

- 本地同条件（throttling）复测瀑布：确认无同步脚本阻塞、关键 CSS 已内联、FCP/LCP 提前。
- CI 接入 Lighthouse CI 做性能回归门禁；上线后观察 RUM 的 FCP/LCP p75 变化。

**评分维度**：
- 定位流程完整：瀑布图 + Performance + Lighthouse + RUM（30%）
- 脚本治理方案正确（20%）
- CSS 治理方案正确：关键 CSS + 异步 + 去 @import（25%）
- 资源提示与字体处理（10%）
- 验证与回归机制（15%）

**常见错误**：
- 不看瀑布图直接"优化"，把所有脚本无脑加 async（有依赖的业务脚本直接报错）
- 关键 CSS 内联过多（几十 KB），HTML 文档本身变大反而拖慢 TTFB
- 只在本地快网络下验证，线上弱网用户白屏依旧

**延伸追问**：
- 如果候选人答对了，可追问：如果白屏发生在 SSR HTML 到达之前（TTFB 就 3 秒），排查方向有什么不同？
- 如果候选人答错了，可引导：Network 瀑布里，渲染阻塞资源之前那段时间浏览器在干什么？

**相关题目**：
- [FB-06-CA-B-003 分析下面 head 中资源的加载与执行顺序](#FB-06-CA-B-003)
- [FB-06-CO-A-019 CSS 会阻塞渲染吗？会阻塞脚本执行吗？](#FB-06-CO-A-019)
- [FB-06-PE-R-001 设计一个首屏渲染 CSS 优化方案。](#FB-06-PE-R-001)

**参考资源**：
- [web.dev - 渲染阻塞资源](https://web.dev/articles/render-blocking-resources)
- [web.dev - 提取关键 CSS](https://web.dev/articles/extract-critical-css)

**口头回答版**：
> 先测量再优化：Network 瀑布图配合 throttling 看同步脚本和 CSS 的加载时序，Performance 面板看 FCP 前主线程被什么占满，Lighthouse 的渲染阻塞审计直接列清单，再看 RUM 确认线上影响面。优化按收益排序：业务脚本全改 defer、第三方改 async 或延迟加载；首屏关键 CSS 内联控制在 14KB 以内，其余 preload 异步加载；去掉 at-import、按路由拆分并删除未使用样式；关键资源 preload、第三方域 preconnect、字体加 font-display 等于 swap。验证要同条件复测瀑布图，CI 接 Lighthouse 做回归门禁，上线后盯 FCP 和 LCP 的 p75。

---

---

<a id="FB-06-CA-A-004"></a>
### FB-06-CA-A-004：分析下面 HTML 中各脚本的执行顺序。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：async、defer、执行顺序、DOMContentLoaded、缓存
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<head>
  <script src="a.js" async></script>
  <script src="b.js" defer></script>
  <script src="c.js" defer></script>
  <script>console.log('inline');</script>
</head>
<body>
  <h1>Hi</h1>
  <script>
    document.addEventListener('DOMContentLoaded', () => console.log('DCL'));
  </script>
</body>
```

假设 a.js、b.js、c.js 都需网络下载且体积相近。`inline`、`a.js`、`b.js`、`c.js`、`DCL` 的输出顺序是什么？哪些顺序是确定的、哪些不确定？

**参考答案**：

**确定的部分**：

1. `inline` 一定最先输出——内联脚本在解析到它时立即执行，此时外部脚本还在下载。
2. `b.js` 先于 `c.js`：defer 脚本保证**按文档顺序**执行。
3. `b.js`、`c.js` 都先于 `DCL`：defer 脚本在文档解析完成后、`DOMContentLoaded` 触发**之前**执行；`DOMContentLoaded` 会等待所有 defer 脚本。

即确定序为：`inline` → （a.js 位置不定）→ `b.js` → `c.js` → `DCL`。

**不确定的部分**：

`a.js` 的输出位置。async 脚本**下载完立即执行**：

- 若 a.js 下载很快（或命中缓存），它可能在 `inline` **之前**执行（下载完成于解析到内联脚本之前）；
- 若下载慢，它可能落在 `inline` 之后，甚至 b.js/c.js 之后、DCL 之后（DOMContentLoaded 不等待 async 脚本）。

其他推论：

- a.js 执行的瞬间会**暂停 HTML 解析**（若当时还在解析中），且若 a.js 前面存在未加载完的样式表，a.js 还要等 CSSOM。
- async/defer 对内联脚本无效，本例两个内联脚本都是同步执行。

**评分维度**：
- 给出确定序 inline → b → c → DCL（40%）
- 指出 a.js 位置不确定及缓存影响（30%）
- 说明 DCL 等待 defer 不等待 async（20%）
- 提到 async 执行时会暂停解析（10%）

**常见错误**：
- 认为输出严格按标签顺序 a → b → c → inline（async 不按顺序、inline 立即执行）
- 认为 DOMContentLoaded 会等 async 脚本
- 忽略缓存场景：断言 a.js 一定在 inline 之后（命中缓存的 async 可能最先执行）

**延伸追问**：
- 如果候选人答对了，可追问：如果 b.js 里依赖 a.js 定义的全局变量，这个页面有什么隐患？（a 是 async 无序，b 执行时 a 可能还没跑）
- 如果候选人答错了，可引导：async 脚本的执行时机由什么决定？（下载完成时刻，而非文档顺序）

**相关题目**：
- [FB-06-CO-B-029 `<script>` 的 defer 和 async 有什么区别？](#FB-06-CO-B-029)
- [FB-06-CA-B-003 分析下面 head 中资源的加载与执行顺序](#FB-06-CA-B-003)

**参考资源**：
- [MDN - script 的 defer 与 async](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/script)

**口头回答版**：
> 确定顺序是 inline 最先，然后 b 再 c，最后 DCL。内联脚本解析到就执行；两个 defer 严格按文档顺序、在解析完成后执行；DOMContentLoaded 会等 defer 脚本跑完才触发。a.js 的位置不确定：async 下载完立即执行，快的时候可能在 inline 之前，慢的时候甚至可能晚于 DCL，因为 DCL 不等待 async。另外 a.js 执行瞬间会暂停解析，有依赖关系的脚本绝不能混用 async。

---

---

<a id="FB-06-CA-A-005"></a>
### FB-06-CA-A-005：分析下面代码中的 ARIA 误用。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：ARIA 误用、role 覆盖、aria-hidden、焦点、无障碍
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<button role="link" onclick="go('/detail')">前往详情</button>

<div role="button" aria-pressed="true" onclick="save()">保存</div>

<div aria-hidden="true">
  <button onclick="del()">删除</button>
</div>
```

请逐条指出这三段代码的可访问性问题，并说明正确做法。

**参考答案**：

**第 1 段：`<button role="link">`**

- 问题：用 `role="link"` **覆盖了原生按钮角色**，读屏把它播报为"链接"，但行为上它仍是按钮——链接支持 Enter 激活、右键"新标签页打开"、有 href 语义，用户预期全落空；Space 激活也变成了非预期行为。
- 正确做法：要导航就用 `<a href="/detail">`；要按钮就保留 `<button>` 不写 role。视觉上像什么和语义是什么可以分离，行为必须跟随语义。

**第 2 段：`<div role="button" aria-pressed="true">`**

- 问题：`role="button"` 只改了语义，**没补行为**：没有 `tabindex="0"`（不能 Tab 聚焦）、没有 Enter/Space 键盘激活逻辑；另外 `aria-pressed` 是**切换按钮**的状态，这里"保存"是动作按钮，不该用；即使真是切换按钮，`aria-pressed` 写死为 true、不随交互更新，也是错误状态。
- 正确做法：直接用 `<button type="button">`；若确实是开关类按钮，用 `<button aria-pressed="false">` 并在点击时切换该值。

**第 3 段：`aria-hidden="true"` 包裹可聚焦的 `<button>`**

- 问题：`aria-hidden` 把子树从无障碍树中移除，但里面的按钮**仍可 Tab 聚焦、可点击**——键盘/读屏用户聚焦上去时读屏"失声"（无障碍树里不存在该元素），这是 axe 等审计工具明确报错的违规项（aria-hidden-focus）。
- 正确做法：想禁用就同时移除交互能力——给按钮加 `disabled`（推荐）、`tabindex="-1"`，或干脆不渲染；`aria-hidden` 只用于对辅助技术隐藏**纯装饰、无交互**的内容（如图标字体）。

**评分维度**：
- 指出 role 覆盖原生语义导致行为与播报不符（30%）
- 指出 role=button 缺 tabindex/键盘激活、aria-pressed 误用且未维护（30%）
- 指出 aria-hidden 内存在可聚焦元素的冲突（30%）
- 给出各自的正确替代写法（10%）

**常见错误**：
- 认为加了 role 浏览器就会自动补齐对应行为
- 把 aria-pressed 当"已点击"标记用在普通动作按钮上
- 用 aria-hidden 隐藏弹窗背后的页面时，忘了处理背景中可聚焦元素（应配合 inert 属性）

**延伸追问**：
- 如果候选人答对了，可追问：隐藏背景页面除了 aria-hidden，现代更推荐什么属性？（`inert`，同时禁用焦点和交互）
- 如果候选人答错了，可引导：Tab 键走到第 3 段的"删除"按钮上，读屏用户会听到什么？

**相关题目**：
- [FB-06-CO-A-018 ARIA 第一规则是什么？role 和 aria-* 属性是什么关系？](#FB-06-CO-A-018)
- [FB-06-CA-B-001 分析下面代码的可访问性问题](#FB-06-CA-B-001)

**参考资源**：
- [W3C - Using ARIA](https://www.w3.org/TR/using-aria/)
- [MDN - aria-hidden](https://developer.mozilla.org/zh-CN/docs/Web/Accessibility/ARIA/Attributes/aria-hidden)

**口头回答版**：
> 第一段用 role 等于 link 覆盖原生按钮，读屏报链接但行为还是按钮，用户预期落空，要导航就该用 a 标签。第二段 role 等于 button 只改语义不改行为，缺 tabindex 和键盘激活，而且 aria-pressed 是切换按钮的状态，动作按钮不该用，写死 true 也不对，应直接用原生 button。第三段 aria-hidden 把子树从无障碍树移除但按钮仍可聚焦可点击，键盘用户聚焦上去读屏失声，这是明确的违规，想禁用要用 disabled 或 inert，aria-hidden 只适合无交互的装饰内容。
---

<a id="FB-06-CO-A-022"></a>
### FB-06-CO-A-022：Grid 的隐式网格是什么？grid-auto-flow 与 grid-auto-columns/rows 如何控制溢出项目？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：CSS Grid、隐式网格、grid-auto-flow、dense、grid-auto-rows
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
当 Grid 项目数量超过 `grid-template` 定义的显式轨道时，多余项目去了哪里？请解释隐式网格（implicit grid）的生成规则，以及 `grid-auto-flow`、`grid-auto-rows`、`grid-auto-columns` 的作用。

**参考答案**：

显式网格：由 `grid-template-columns/rows/areas` 明确声明的轨道。隐式网格：项目放不下（或显式 `grid-column: 5` 超出范围）时，浏览器**自动创建的额外轨道**，默认方向是增加行。

`grid-auto-flow` 控制自动放置的方向与策略：

- `row`（默认）：一行行往下排，放不下就新增**隐式行**。
- `column`：一列列往右排，放不下就新增**隐式列**（常见于横向滚动时间轴）。
- `dense`（修饰符，与 row/column 组合）：回填前面的空洞。默认算法遇到放不下当前轨道的大项目会留下空白，`dense` 允许后续小项目回填这些空白——视觉更紧凑，但 DOM 顺序与视觉顺序错位，有损可访问性（屏幕阅读器/Tab 顺序仍是 DOM 序）。

隐式轨道尺寸默认是 `auto`（按内容），用这两个属性控制：

```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);   /* 显式 3 列 */
  grid-auto-rows: 120px;                    /* 隐式行固定高 120px */
  /* grid-auto-rows: minmax(120px, auto);   至少 120px，内容多可撑高 */
}

/* 横向滚动场景 */
.timeline {
  display: grid;
  grid-auto-flow: column;                   /* 往右生成隐式列 */
  grid-auto-columns: 200px;                 /* 隐式列宽 200px */
  overflow-x: auto;
}
```

典型坑：

- 只写了 `grid-template-columns`，忘了隐式行默认 `auto`，内容为空的项目高度坍缩，看起来"行高不一致"——用 `grid-auto-rows` 统一。
- 项目显式指定 `grid-row: 10` 会瞬间生成 10 行隐式轨道，大量空行把页面撑高。
- `dense` 回填导致视觉顺序与 DOM 顺序不一致，键盘用户困惑。

**评分维度**：
- 说清显式/隐式网格的生成机制（30%）
- 解释 grid-auto-flow 三个值及 dense 的回填行为（30%）
- 说明 grid-auto-rows/columns 控制隐式轨道尺寸（25%）
- 提到 dense 的可访问性代价或常见坑（15%）

**常见错误**：
- 以为隐式行会继承 `grid-template-rows` 的尺寸——隐式轨道尺寸由 `grid-auto-rows` 决定，默认 `auto`
- 开 `dense` 后反馈"布局乱跳"，没意识到是回填策略改变了放置顺序
- 横向列表用 `grid-template-columns: repeat(999, 200px)` 模拟，轨道数写死，内容增减都要改

**延伸追问**：
- `grid-auto-flow: column` 时，"行数"由什么决定？（由 `grid-template-rows` 显式行数决定；未设置时按单行处理，全部项目排成一行向右溢出）
- `dense` 和 `order` 属性在可访问性上的共同问题是什么？

**相关题目**：
- [FB-06-CO-B-008 什么是 CSS Grid？和 Flexbox 有什么区别？](#FB-06-CO-B-008)
- [FB-06-CO-B-031 Grid 中 auto-fill 和 auto-fit 的区别](#FB-06-CO-B-031)

**参考资源**：
- [MDN - grid-auto-flow](https://developer.mozilla.org/zh-CN/docs/Web/CSS/grid-auto-flow)
- [MDN - 网格布局中的自动放置](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_grid_layout/Auto-placement_in_grid_layout)

**口头回答版**：
> 超出显式轨道的项目由浏览器自动生成隐式轨道安置，grid-auto-flow 控制方向：row 默认往下加行，column 往右加列，dense 修饰符回填空洞但会导致视觉顺序与 DOM 顺序错位、有损可访问性。隐式轨道尺寸默认 auto，用 grid-auto-rows/columns 控制，比如 grid-auto-rows: minmax(120px, auto)。常见坑是忘了隐式行是 auto 导致行高不一致。

---

---

<a id="FB-06-CO-A-023"></a>
### FB-06-CO-A-023：什么是离散属性动画？如何用 transition-behavior 与 @starting-style 实现 display: none 的淡入淡出？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：离散属性动画、transition-behavior、@starting-style、display 过渡、CSS 动画
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
传统认知里 `display: none ↔ block` 无法过渡。请解释"可动画属性"的分类（可插值/离散/不可动画），并说明 Chrome 117+ 引入的 `transition-behavior: allow-discrete` 和 `@starting-style` 如何让 `display` 也能参与过渡。

**参考答案**：

CSS 属性的动画行为分三类：

1. **可插值（interpolable）**：如 `opacity`、`width`、`transform`，中间帧可计算，平滑过渡。
2. **离散（discrete）**：如 `display`、`visibility`、`align-content`，只有"是/否"状态。传统上动画一碰它们就直接跳变。
3. **不可动画**：如 `animation-*` 自身。

`transition-behavior: allow-discrete`（配合 `transition-property` 简写中的 `allow-discrete` 关键字）改变了离散属性的行为：离散属性不再阻止整个过渡，而是**在过渡进度的 50% 处翻转**（可用 `transition-timing-function` 控制方向），让搭配的可插值属性（如 opacity）有机会播完。

`@starting-style` 解决的是"**入场第一帧从哪来**"：元素从 `display: none` 变为可见时，浏览器没有"上一帧"可过渡，`@starting-style` 显式声明过渡的起始样式。

完整示例——弹层淡入淡出：

```css
.overlay {
  display: none;
  opacity: 0;
  transition:
    opacity 0.3s ease,
    display 0.3s allow-discrete;   /* 关键：让 display 参与过渡 */
}

.overlay.open {
  display: block;
  opacity: 1;
}

/* 入场起始帧：从 none 变为 block 的当帧，opacity 从这里起算 */
@starting-style {
  .overlay.open {
    opacity: 0;
  }
}
```

行为分解：

- **入场**：`.open` 加上 → display 立即变为 block（过渡起点），同时 `@starting-style` 给定 opacity: 0 起始帧 → opacity 0→1 淡入。
- **出场**：移除 `.open` → opacity 1→0 淡出，display 在过渡 50%（0.15s）后翻转，淡出播完前元素仍占据布局——视觉效果是淡出完成后才消失。
- 不用 `@starting-style` 的替代：加一个帧的延迟或 JS 双 rAF 触发，但原生方案更干净。

兼容性：Chrome/Edge 117+、Safari 18+、Firefox 129+；不支持的环境退化为瞬间显隐，功能不受影响，属渐进增强。

**评分维度**：
- 说清属性动画行为三分类（25%）
- 解释 allow-discrete 的"50% 翻转"机制（25%）
- 解释 @starting-style 解决入场起始帧问题（25%）
- 写出完整可跑的淡入淡出示例（25%）

**常见错误**：
- 只加 `transition-behavior: allow-discrete` 却忘记在 transition 属性列表里包含 `display`，display 依然瞬间切换
- 入场不写 `@starting-style`，元素从 display:none 出来时 opacity 没有起始帧，淡入不播、直接显示
- 出场时抱怨"元素淡出期间还挡着点击"——没意识到 display 要等过渡结束才翻转，需要同时处理 pointer-events

**延伸追问**：
- 出场动画期间如何避免半透明遮罩拦截鼠标事件？（`pointer-events: none` 随 .open 移除，或将 pointer-events 也列入过渡）
- `@starting-style` 和 `animation` 的 from 帧在入场场景有什么取舍？（animation 不需类切换时的状态维持，但出场无能为力）

**相关题目**：
- [FB-06-CA-B-006 height auto 过渡为什么不生效](#FB-06-CA-B-006)
- [FB-06-CO-B-013 transition 和 animation 有什么区别？](#FB-06-CO-B-013)

**参考资源**：
- [MDN - transition-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-behavior)
- [MDN - @starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style)

**口头回答版**：
> CSS 属性分可插值、离散、不可动画三类，display 是离散属性，传统上直接跳变。transition 里写 display 0.3s allow-discrete 后，display 在过渡进度 50% 处翻转，opacity 有机会播完；@starting-style 补进入场从 none 变可见时缺失的起始帧。组合起来一行不用 JS 就能做 display 元素的淡入淡出，老浏览器退化为瞬间显隐，是渐进增强。

---

---

<a id="FB-06-CO-A-024"></a>
### FB-06-CO-A-024：prefers-reduced-motion、prefers-color-scheme 等用户偏好媒体特性有哪些？动画场景如何正确响应？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：prefers-reduced-motion、prefers-color-scheme、媒体查询、可访问性、动画
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举常用的用户偏好类媒体特性（`prefers-*`），并重点说明在包含大量动画的页面中，如何正确响应 `prefers-reduced-motion`——是"一刀切关掉所有动画"吗？

**参考答案**：

常用用户偏好媒体特性：

| 媒体特性 | 取值 | 含义 |
|----------|------|------|
| `prefers-reduced-motion` | `reduce` / `no-preference` | 用户要求减少动态效果（前庭功能障碍者可因此眩晕、恶心） |
| `prefers-color-scheme` | `dark` / `light` | 系统级深浅色偏好 |
| `prefers-contrast` | `more` / `less` / `custom` | 对比度偏好 |
| `prefers-reduced-transparency` | `reduce` | 减少透明/毛玻璃效果 |
| `prefers-reduced-data` | `reduce` | 省流量模式（支持度有限） |
| `forced-colors` | `active` | Windows 高对比度模式 |

对 `prefers-reduced-motion` 的正确响应——**不是一刀切关掉所有动画**，而是"减弱而非剥夺"：

1. **保留状态反馈，去掉大位移/视差/自动播放**。透明度渐变这类"原地"反馈对前庭敏感者通常是安全的，该保留；页面级滚动联动、大幅 translate、自动轮播才是要关的。
2. 分级处理示例：

```css
/* 默认：完整动画 */
.hero-bg { animation: parallax-pan 20s linear infinite; }
.item    { animation: rise-in 0.4s ease-out both; }

@media (prefers-reduced-motion: reduce) {
  /* 大位移/循环动画直接停 */
  .hero-bg { animation: none; }
  /* 入场动画改为极短的纯透明度渐变，保留"出现了"的反馈 */
  .item {
    animation: fade-only 0.1s linear both;
  }
  /* 平滑滚动改为瞬时跳转 */
  html { scroll-behavior: auto; }
}
```

3. JS 侧同步响应（轮播、Lottie、canvas 动画）：

```js
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
reduceMotion.addEventListener('change', e => {
  e.matches ? carousel.stopAutoPlay() : carousel.startAutoPlay();
});
```

4. 配套项：`scroll-behavior: smooth`、视频 `autoplay`、View Transitions（也应在 reduce 时禁用或缩短）都要一并考虑。

**评分维度**：
- 列举至少 4 个 prefers-* 媒体特性（25%）
- 说明"减弱而非剥夺"的原则并给出分级处理示例（35%）
- 提到 JS 侧 matchMedia 监听与 change 事件（20%）
- 覆盖 scroll-behavior/自动播放等关联点（20%）

**常见错误**：
- 全局 `* { animation: none !important; transition: none !important; }`，把 loading 指示、hover 反馈也一并杀死，用户以为页面卡死
- 只在 CSS 里处理，JS 驱动的轮播/视差库照样自动播放
- 从系统设置里关掉动画测试了一次就算完事，没监听 change 事件，用户中途切换偏好后页面行为不更新

**延伸追问**：
- View Transitions 在 reduce 偏好下如何处理？（`document.startViewTransition` 前检测，或给 `::view-transition-*` 设 `animation: none`）
- `prefers-color-scheme: dark` 和用户手动切换主题的优先级如何设计？（手动 > 系统偏好，手动选择持久化）

**相关题目**：
- [FB-06-SC-B-004 实现列表项交错入场动画](#FB-06-SC-B-004)
- [FB-06-CO-B-009 什么是媒体查询？](#FB-06-CO-B-009)

**参考资源**：
- [MDN - prefers-reduced-motion](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-reduced-motion)
- [web.dev - prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion)

**口头回答版**：
> 常用偏好特性有 prefers-reduced-motion、prefers-color-scheme、prefers-contrast、prefers-reduced-transparency、forced-colors 等。响应 reduced-motion 的原则是减弱而非剥夺：大位移、视差、自动轮播停掉，但保留透明度这类原地状态反馈；CSS 里分级覆盖动画，JS 侧用 matchMedia 监听 change 同步控制轮播和 Lottie；scroll-behavior、autoplay、View Transitions 也要一并处理。

---

---

<a id="FB-06-CA-A-006"></a>
### FB-06-CA-A-006：分析下面 flex 子项为什么溢出容器，并给出修复方案。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：Flexbox、min-width auto、文本溢出、flex 收缩
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<div class="row">
  <span class="label">标题：</span>
  <span class="text">averyveryverylongunbreakablewordthathasnospaces</span>
</div>
```

```css
.row {
  display: flex;
  width: 300px;
  border: 1px solid #000;
}
.label { flex: 0 0 auto; }
.text  { flex: 1; }
```

预期 `.text` 占满剩余空间并在放不下时截断，实际它却把容器撑出了横向滚动条。为什么？如何修复？

**参考答案**：

根因：**flex 项目的 `min-width` 默认值是 `auto`**（在主轴方向上，即 `min-inline-size: auto`），含义是"项目收缩下限为其**内容最小尺寸（min-content）**"。对一段无空格的长单词，min-content 就是整个单词的宽度——不可断行。因此即使 `flex-shrink: 1`，`.text` 也"拒绝"收缩到小于该单词宽度，于是撑破 300px 容器。

修复——显式允许项目收缩到内容最小尺寸以下：

```css
.text {
  flex: 1;
  min-width: 0;                 /* 关键：解除 min-width: auto 限制 */
  overflow: hidden;
  text-overflow: ellipsis;      /* 截断并显示省略号 */
  white-space: nowrap;
}
```

三点说明：

1. `min-width: 0` 只是放行收缩，**截断省略还需 `overflow: hidden` + `text-overflow` 三件套**，缺一不可。
2. 同理场景：flex 项目内嵌 `<pre>` 代码块、长 URL、`white-space: nowrap` 文本都会触发；Grid 项目对应的是 `minmax()` 轨道或项目的 `min-width: auto`，修复同样是 `min-width: 0`。
3. 不要给整个 `.row` 设 `overflow: hidden` 来掩盖——那会把 `.label` 也可能裁掉，且滚动容器内绝对定位弹层会被裁剪。

历史背景：旧规范中 flex 项目 min-width 默认 0，后来改为 auto 以防内容意外消失，但也带来了这个"flex 不收缩"的经典面试坑。

**评分维度**：
- 指出 min-width: auto 与 min-content 的根因（40%）
- 给出 min-width: 0 + 文本截断三件套的完整修复（30%）
- 说明三件套缺一不可或 Grid 同类问题（20%）
- 指出用父级 overflow 掩盖的副作用（10%）

**常见错误**：
- 只加 `text-overflow: ellipsis`，不加 `overflow: hidden` 和 `white-space: nowrap`，省略号不出现
- 给 `.text` 加 `width: 0` 或 `flex-basis: 0` 想压宽度，依然被 min-width: auto 顶回去
- 用 `word-break: break-all` 强行断词替代截断，URL/代码场景尚可，普通文本可读性极差且非题目要求

**延伸追问**：
- 如果 `.text` 内部是一个横向滚动的代码块 `<pre>`，除了 `min-width: 0` 还需要什么？（`pre { overflow-x: auto; }`，且项目仍要 min-width: 0）
- Grid 布局 `grid-template-columns: 1fr 200px` 遇到同样的长内容会溢出吗？怎么改？（会，改用 `minmax(0, 1fr)`）

**相关题目**：
- [FB-06-CO-B-030 flex: 1、flex: auto、flex: 0 0 auto 的区别](#FB-06-CO-B-030)
- [FB-06-CO-A-015 如何实现单行文本溢出省略与多行溢出省略？](#FB-06-CO-A-015)

**参考资源**：
- [MDN - flex 项目的 min-width](https://developer.mozilla.org/zh-CN/docs/Web/CSS/min-width#flex_项目)
- [CSS 规范 - flex items 自动最小尺寸](https://www.w3.org/TR/css-flexbox-1/#min-size-auto)

**口头回答版**：
> 根因是 flex 项目主轴方向 min-width 默认 auto，收缩下限是内容最小尺寸，无空格长单词的 min-content 就是整个单词，项目拒绝继续收缩于是撑破容器。修复是 min-width: 0 解除限制，再配 overflow: hidden、text-overflow: ellipsis、white-space: nowrap 三件套做截断省略。Grid 里同类问题用 minmax(0, 1fr)。

---

---

<a id="FB-06-CA-A-007"></a>
### FB-06-CA-A-007：分析下面 position: sticky 为什么不生效。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：position sticky、滚动容器、overflow、布局分析
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<div class="page">
  <div class="scroll-area">
    <section class="group">
      <h3 class="group-title">分组标题</h3>
      <p>内容……</p>
      <p>内容……</p>
    </section>
  </div>
</div>
```

```css
.page {
  overflow: hidden;
}
.scroll-area {
  max-height: 100vh;
  overflow-y: auto;
}
.group-title {
  position: sticky;
  top: 0;
  background: #fff;
}
```

开发者的意图是分组标题在 `.scroll-area` 滚动时吸顶，但实际标题随内容一起滚走。请分析可能的原因并给出修复。

**参考答案**：

`position: sticky` 生效需要同时满足多个条件，本题有两个典型破坏点：

1. **祖先链上的 `overflow: hidden`（含 auto/scroll/clip）会改变滚动上下文**。规范上 sticky 的"最近滚动祖先"是允许滚动的祖先；`.page { overflow: hidden }` 本身不产生滚动条却仍是潜在滚动容器，在多数浏览器实现中它会成为 sticky 的约束滚动上下文——而 `.page` 本身不滚动，于是阈值永远达不到，标题不吸顶。修复：移除非必要的 `overflow: hidden`；若为清除浮动/防 margin 折叠，改用 `display: flow-root`。

2. **sticky 的粘性范围被限制在其父元素盒内**。`.group-title` 的父级是 `.group`，标题最多只能在 `.group` 的内容区域内吸顶，`.group` 滚出视口后标题随之离开（这是分组吸顶的正确语义，本题中是期望行为）；但若误以为标题应该在整个 `.scroll-area` 吸顶，则结构错误。

修复后代码：

```css
.page {
  display: flow-root;   /* 替代 overflow: hidden 的 BFC 需求 */
}
.scroll-area {
  max-height: 100vh;
  overflow-y: auto;     /* 唯一的滚动容器 */
}
.group-title {
  position: sticky;
  top: 0;               /* 阈值必须设置，缺了 top/bottom sticky 等价 relative */
  background: #fff;
  z-index: 1;           /* 防止被后续内容盖住 */
}
```

排查 sticky 失效的清单（按命中率排序）：

- 未设置 `top`/`bottom` 等阈值 → sticky 退化为 relative。
- 祖先有 `overflow: hidden/auto/scroll/clip` 且它不是预期的滚动容器。
- 父元素高度与子元素一样高（如 flex 行内 `align-items: stretch` 之外的情形、或父级被 `display: contents`/内容撑高刚好等于 sticky 元素），没有可粘滞的行程。
- sticky 元素是 `display: table-*` 等不支持的盒类型（旧浏览器）。

**评分维度**：
- 指出 overflow: hidden 祖先会劫持滚动上下文这一根因（35%）
- 修复正确并说明 flow-root 替代（20%）
- 说清 sticky 粘性范围受父元素盒限制（20%）
- 给出系统的失效排查清单（25%）

**常见错误**：
- 忘记设置 `top: 0`，以为写了 `position: sticky` 就会自动吸顶
- 在 `.scroll-area` 上同时设 `overflow-x: hidden`，把 sticky 的垂直吸顶一并废掉（overflow 任一方向非 visible 都会建立滚动容器语义）
- 给 sticky 元素的父级设了 `height: 100%`，粘性行程为 0，标题"看起来失效"

**延伸追问**：
- 想实现"多个分组标题依次吸顶并互相顶开"的效果，结构与 CSS 要点是什么？（每组独立 section 包裹标题+内容，标题 sticky top: 0，后一组标题自然顶走前一组）
- sticky 和 fixed 在打印样式、可访问性上有什么差异？

**相关题目**：
- [FB-06-CO-B-006 position 有哪些值？它们之间有什么区别？](#FB-06-CO-B-006)
- [FB-06-CO-B-011 什么是 BFC？如何创建 BFC？](#FB-06-CO-B-011)

**参考资源**：
- [MDN - position: sticky](https://developer.mozilla.org/zh-CN/docs/Web/CSS/position#粘性定位)
- [web.dev - position: sticky](https://web.dev/articles/sticky-headers)

**口头回答版**：
> 本题根因是 .page 的 overflow: hidden 劫持了 sticky 的滚动上下文，标题相对一个不滚动的祖先判定阈值，永不吸顶；修复是改用 display: flow-root，让 .scroll-area 成为唯一滚动容器。另外 sticky 必须设 top 等阈值否则退化为 relative，粘性范围也被限制在父元素盒内。排查清单：没设阈值、祖先 overflow 非 visible、父元素无粘性行程。

---

---

<a id="FB-06-CA-A-008"></a>
### FB-06-CA-A-008：分析下面 View Transitions 代码为什么没有过渡效果。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：View Transitions、startViewTransition、view-transition-name、代码分析
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<div class="gallery">
  <img class="photo" src="cat.jpg" alt="猫">
</div>
```

```js
async function swapPhoto() {
  const res = await fetch('/api/next-photo');
  const { url } = await res.json();
  document.startViewTransition(() => {
    document.querySelector('.photo').src = url;
  });
}
```

```css
.photo {
  view-transition-name: hero-photo;
}
```

点击切换按钮后图片瞬间替换，没有任何过渡动画。请找出至少三个问题并修复。

**参考答案**：

问题分析：

1. **过渡回调里只改了 `src`，但图片数据尚未加载**。`startViewTransition` 在回调返回后立即对新状态截图——此时新 `src` 的图片还没下载/解码，截到的可能是空白或旧图渲染残留，过渡自然失败或闪烁。修复：先预加载新图（`new Image()` + `decode()`）再启动过渡。

2. **view-transition-name 在同一元素前后状态间复用，但该场景是"同一元素换图"**。同名 name 会让浏览器把它当作"同一个元素变形"处理，新旧截图是同一元素的两个状态——这其实可行，但如果新图加载失败/尺寸未确定，第二帧截图无法正确对齐。更稳妥的做法是换图也保持 name 一致（题目写法本身没错），但必须保证截图时新图已就绪（回到问题 1）。

3. **未处理 API 不存在的浏览器**。`document.startViewTransition` 在不支持的浏览器是 `undefined`，直接调用抛 TypeError，连基本的换图功能都会挂掉。需特性检测降级。

4. **没有提供 `ready` Promise 的错误处理**——过渡 ready 失败（如 name 冲突）时静默失败难排查。

修复：

```js
async function swapPhoto() {
  const { url } = await (await fetch('/api/next-photo')).json();

  // 1. 预加载并解码新图，确保截图时图像就绪
  const img = new Image();
  img.src = url;
  await img.decode();

  const doSwap = () => {
    document.querySelector('.photo').src = url;
  };

  // 2. 特性检测，不支持则直接更新
  if (!document.startViewTransition) {
    doSwap();
    return;
  }

  const transition = document.startViewTransition(doSwap);

  // 3. 监听过渡失败，便于排查
  transition.ready.catch(err => console.warn('过渡被跳过:', err));
}
```

```css
.photo {
  view-transition-name: hero-photo;
}
/* 可选：旧图淡出、新图淡入的交叉效果 */
::view-transition-old(hero-photo),
::view-transition-new(hero-photo) {
  animation-duration: 0.35s;
}
```

补充：若整个页面同时还有其他元素带有重复的 `view-transition-name`（例如列表渲染了多张 `.photo`），name 冲突同样导致过渡被跳过——name 必须唯一。

**评分维度**：
- 指出图片未加载完成导致截图失败（30%）：核心考点
- 给出预加载 + decode 的修复（20%）
- 指出缺少特性检测降级（20%）
- 提到 ready/skipTransition 错误处理或 name 唯一性（20%）
- CSS 侧交叉淡化定制（10%）

**常见错误**：
- 把 `await fetch` 放进 `startViewTransition` 回调里——回调同步返回后浏览器立即截图，异步数据回来时过渡早已结束
- 只检测了 API 存在性，没检测失败回调，过渡被跳过（如用户快速连点）时 UI 状态错乱
- 给多张同结构卡片都用同一个 `view-transition-name`，name 冲突导致全部过渡失效

**延伸追问**：
- 用户连点切换按钮时，如何中断上一个过渡？（保存 transition 引用，调用 `transition.skipTransition()` 再启动新的）
- `transition.updateCallbackDone`、`ready`、`finished` 三个 Promise 分别代表什么时机？

**相关题目**：
- [FB-06-CO-B-038 什么是视图过渡（View Transitions）？](#FB-06-CO-B-038)
- [FB-06-SC-A-009 SPA 共享元素过渡方案](#FB-06-SC-A-009)

**参考资源**：
- [MDN - ViewTransition](https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition)
- [Chrome 开发者博客 - View Transitions for SPA](https://developer.chrome.com/docs/web-platform/view-transitions)

**口头回答版**：
> 三个问题：一、回调里只改 src，新图未加载完成时浏览器就截图，过渡失败，要先 new Image 加 await decode 预加载；二、没做特性检测，不支持的浏览器直接报错连换图都挂掉；三、没监听 transition.ready，过渡被跳过时无法排查。修复后配合 ::view-transition-old/new 自定义交叉淡化。另外 name 必须全局唯一，冲突会被静默跳过。

---

---

<a id="FB-06-CA-A-009"></a>
### FB-06-CA-A-009：分析下面 :has() 选择器的匹配结果。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：:has()、选择器进阶、相对选择器、组合器
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```html
<ul class="list">
  <li class="item">甲</li>
  <li class="item featured">乙</li>
  <li class="item">丙</li>
  <li class="item">丁</li>
</ul>
```

```css
/* A */ .item:has(+ .featured) { color: red; }
/* B */ .list:has(> .featured) .item { font-weight: bold; }
/* C */ .item:has(~ .item) { border-left: 2px solid gray; }
/* D */ .list:has(.item:nth-child(3)) { background: #f5f5f5; }
```

请逐条说明每条规则实际命中了哪些元素及视觉效果，并指出其中哪一条很可能是开发者写错了、本意是什么。

**参考答案**：

逐条分析：

**A `.item:has(+ .featured)`**：选中"**紧邻的后一个兄弟**是 .featured 的 .item"。`.featured` 是"乙"，其前一个兄弟是"甲" → **命中"甲"**，甲的文字变红。`:has()` 参数是相对选择器，`+` 表示"存在这样一个相邻后继"。

**B `.list:has(> .featured) .item`**：先选中"直接子元素中有 .featured 的 .list"（成立，乙是直接子元素），然后命中该 list 内**所有** `.item` → **甲乙丙丁全部加粗**。注意冒号两段的分工：`:has()` 负责"条件判断"，后面的后代选择器负责"作用目标"。

**C `.item:has(~ .item)`**：`~` 是通用兄弟（其后**任意**后续兄弟）。甲、乙、丙后面都还有 .item 兄弟，丁后面没有 → **命中甲乙丙**，这三项出现左侧边框，丁没有。若开发者本意是"除最后一项外加分隔线"，这条碰巧是对的；但视觉上 border-left 出现在项的左侧，配合间距才像分隔线。

**D `.list:has(.item:nth-child(3))`**：选中"后代中存在'是其父级第 3 个子元素'的 .item 的 .list"。丙是第 3 个子元素且是 .item → 条件成立 → **命中 .list 本身**，整个列表背景变灰。

疑似写错的是 **C**：开发者的本意大概率是"**除最后一项之外**每项加底部分隔线"，惯用写法是 `.item:not(:last-child) { border-bottom: ... }`。用 `:has(~ .item)` 虽然命中集合恰好相同（除了最后一项），但语义绕弯、性能更差（每个元素都要向后扫描兄弟链），而且 border-left 的方向也很可能是笔误。这是一个"结果碰巧对、实现不可取"的典型。

**评分维度**：
- 四条规则命中元素全部判断正确（45%）：尤其 A 的相邻兄弟方向、C 的丁不命中
- 说明 :has() 参数是相对选择器、支持 +/~ 组合器（20%）
- 指出 B 中条件段与目标段分离的结构（15%）
- 指出 C 是可疑写法并给出更优替代（20%）

**常见错误**：
- 把 `:has(+ .featured)` 读成"选中 .featured 自己"或"选中 .featured 后面的项"——方向读反，实际命中的是 featured **前面**的兄弟
- 认为 `~` 包含相邻兄弟之外还能向前匹配——通用兄弟只向后
- 判断 D 时以为 `:nth-child(3)` 是相对 .list 计数，忽略它是相对各自父元素计数（本例中相同，嵌套列表时会踩坑）

**延伸追问**：
- 如何用 :has() 实现"悬停某一项时，它前面所有兄弟变淡"？（`.list:has(.item:hover) .item:not(:hover) { opacity: .5 }` 或 `li:has(~ li:hover)` 配合 `li:hover ~ li`）
- `:has()` 与 JS `closest()`/`matches()` 组合做事件委托时，各适合什么场景？

**相关题目**：
- [FB-06-CO-B-037 :has() 伪类的基本用法和语法限制](#FB-06-CO-B-037)
- [FB-06-SC-A-008 用 :has() 实现纯 CSS 表单校验反馈](#FB-06-SC-A-008)

**参考资源**：
- [MDN - :has()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:has)
- [MDN - 后续兄弟组合器](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Subsequent-sibling_combinator)

**口头回答版**：
> A 命中 featured 的前一个兄弟"甲"；B 条件成立后命中列表内全部四个 item 加粗；C 的 ~ 只向后匹配，甲乙丙命中、丁没有；D 条件成立命中 list 本身变灰底。四条里 C 最可疑：开发者本意应是"除最后一项外加分隔线"，用 .item:not(:last-child) 加 border-bottom 更直接，:has(~ .item) 语义绕、性能差，属于结果碰巧对但实现不可取。

---

---

<a id="FB-06-SC-A-008"></a>
### FB-06-SC-A-008：用 :has() 实现一个零 JS 的表单校验反馈样式方案。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：:has()、表单校验、:invalid、:user-invalid、纯 CSS 交互
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
某注册表单要求：输入不合法时对应表单项整组（label + input + 错误提示）标红并显示错误文案；提交按钮在所有必填项合法时才高亮可点。要求**不使用 JavaScript** 实现样式联动（校验本身仍由 HTML5 约束承担）。请给出 HTML 结构与 CSS 方案，并指出纯 `:invalid` 方案的交互缺陷及改进。

**参考答案**：

HTML 结构——用 HTML5 约束属性承担校验逻辑：

```html
<form class="form">
  <div class="field">
    <label for="email">邮箱</label>
    <input id="email" type="email" required placeholder="you@example.com">
    <p class="error">请输入合法的邮箱地址</p>
  </div>
  <div class="field">
    <label for="pwd">密码</label>
    <input id="pwd" type="password" required minlength="8">
    <p class="error">密码至少 8 位</p>
  </div>
  <button class="submit" type="submit">注册</button>
</form>
```

CSS 方案——`:has()` 把"子元素状态"提升为"父容器样式"：

```css
/* 错误提示默认隐藏 */
.error { display: none; color: #d4380d; font-size: 12px; }

/* 1. 表单项级联标红：包含非法输入的 field 整组处理 */
.field:has(input:user-invalid) input {
  border-color: #d4380d;
}
.field:has(input:user-invalid) label {
  color: #d4380d;
}
.field:has(input:user-invalid) .error {
  display: block;
}

/* 2. 合法输入的绿色反馈 */
.field:has(input:user-valid) input {
  border-color: #52c41a;
}

/* 3. 整表校验通过才高亮提交按钮 */
.form:has(:invalid) .submit {
  opacity: 0.5;
  cursor: not-allowed;
}
.form:not(:has(:invalid)) .submit {
  background: #1890ff;
  color: #fff;
}
```

关键决策——用 `:user-invalid` 而不是 `:invalid`：

- `:invalid` 从页面加载起就对空的 required 输入成立，用户**还没输入就看到满屏报错**，体验极差。
- `:user-invalid` 只在用户**与之交互过**（输入后失焦/尝试提交）且仍非法时成立，避免"未输入先报错"。
- 兼容性兜底（`:user-invalid` 旧名 `:user-error`，Firefox 较早支持）：可用 `@supports selector(:user-invalid)` 分层，或退化为 `:invalid` + `input:not(:placeholder-shown)` 组合近似"交互过才校验"。

纯 CSS 方案的边界（面试加分项）：

- 无法阻止提交（按钮只是"看起来不可点"），仍需 `novalidate` 之外的默认 HTML5 提交拦截或 JS。
- 跨字段校验（两次密码一致）无法表达，必须 JS。
- `:has()` 不支持的旧浏览器需要 `@supports` 兜底或干脆 JS 方案。

**评分维度**：
- :has() 表单项级联与整表状态提升的实现（30%）
- 使用 :user-invalid 而非 :invalid 并说明交互差异（25%）：核心考点
- HTML5 约束属性与 CSS 职责划分清晰（20%）
- 给出 @supports 或 placeholder-shown 兜底（15%）
- 说清纯 CSS 方案的能力边界（10%）

**常见错误**：
- 用裸 `:invalid` 实现，页面一打开所有必填项全部标红报错
- 给 `.form:has(:invalid) .submit` 设 `pointer-events: none` 又 `disabled` 样式，但忘了 HTML5 原生提交校验已能拦截，反而与自定义提示冲突
- 错误提示 `.error` 的显示用 `:invalid ~ .error` 兄弟选择器实现，HTML 结构调整（提示挪到 input 前面）后整条规则静默失效，`:has()` 方案则无此问题

**延伸追问**：
- 如何只在"尝试提交过一次之后"才展示所有错误？（提交按钮点击给 form 加类用 JS，或 `:has(input:user-invalid)` 天然满足）
- `placeholder-shown` 近似方案为什么在 placeholder 为空时失效？

**相关题目**：
- [FB-06-CO-B-037 :has() 伪类的基本用法和语法限制](#FB-06-CO-B-037)
- [FB-06-CA-A-009 :has() 选择器匹配结果分析](#FB-06-CA-A-009)

**参考资源**：
- [MDN - :user-invalid](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:user-invalid)
- [web.dev - :has() 表单用例](https://web.dev/articles/has)

**口头回答版**：
> 结构上用 HTML5 约束属性承担校验；样式上用 .field:has(input:user-invalid) 把非法状态级联到整组标红并显示错误提示，.form:has(:invalid) 控制提交按钮置灰。核心考点是用 :user-invalid 而不是 :invalid——后者页面加载就对空必填项成立，用户没输入就满屏报错；旧浏览器用 @supports 或 :not(:placeholder-shown) 兜底。边界：跨字段校验和阻止提交仍需 JS。

---

---

<a id="FB-06-SC-A-009"></a>
### FB-06-SC-A-009：在 SPA 中实现"列表图 → 详情大图"的共享元素过渡。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：View Transitions、共享元素过渡、view-transition-name、SPA、路由动画
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
一个图片列表页，点击某张缩略图进入详情页，要求缩略图平滑放大移动为详情页的大图（类似原生 App 的共享元素转场）。请基于 View Transitions API 给出实现方案，包括 view-transition-name 的动态分配策略、路由集成的位置，以及需要注意的坑。

**参考答案**：

核心机制：两个页面状态中**同名 `view-transition-name` 的元素**，浏览器自动对它们的位置和尺寸做补间（旧截图从新位置淡出、新截图淡入），实现共享元素变形。

方案：

1. **点击时给"被点击的缩略图"动态命名**，不要给所有缩略图静态命名（name 必须唯一）：

```js
async function goDetail(photo, thumbEl) {
  // 只给当前这一张命名，其余缩略图保持无名（随 root 整体淡化）
  thumbEl.style.viewTransitionName = 'active-photo';

  const transition = document.startViewTransition(async () => {
    await router.push(`/photos/${photo.id}`);
    // 详情页渲染完成后，给详情大图命同一个名
    document.querySelector('.detail-photo').style.viewTransitionName = 'active-photo';
  });

  transition.finished.finally(() => {
    // 返回列表前/过渡结束后清理，避免 name 残留冲突
    thumbEl.style.viewTransitionName = '';
  });
}
```

2. **详情页 CSS**：

```css
::view-transition-old(active-photo),
::view-transition-new(active-photo) {
  animation: none;          /* 位置尺寸补间交给默认 group 动画，去掉交叉淡化 */
  height: 100%;
}
::view-transition-group(active-photo) {
  animation-duration: 0.4s;
  animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
}
```

3. **路由集成位置**：过渡回调必须**包裹"DOM 完成切换"的那一次提交**。React 中把 `router.push` 放进回调，并配合 `flushSync` 或框架的 `startViewTransition` 封装（React 18 的 `flushSync`、Vue 的 `nextTick`）确保回调返回时 DOM 已更新；否则浏览器截到的是旧页面。

4. **返回列表的反向过渡**：返回前给详情大图命名 `active-photo`，路由回列表后给目标缩略图命同名——对称实现。

需要注意的坑：

- **name 唯一性**：列表渲染时绝不能给所有 `.thumb` 统一命名；点击瞬间只命名一张。
- **回调内异步**：回调里 `await router.push` 时浏览器会等待 updateCallback Promise（这是允许的），但**截图前 DOM 必须真的更新完**——框架未 flush 就 resolve 是常见失败原因。
- **图片未就绪**：详情大图未加载完成时截图会变形/空白，提前预加载。
- **降级**：`document.startViewTransition` 不存在时直接 `router.push`。
- **可访问性**：`prefers-reduced-motion` 下应跳过过渡（检测后直接走普通路由）。
- **过渡期间页面不可交互**：长列表渲染慢会拉长"冻结"时间，必要时给过渡设超时并 `skipTransition()`。

**评分维度**：
- 同名 name 自动补间的机制理解（25%）
- 动态命名/清理策略正确（20%）：避免静态命名冲突
- 路由集成与框架 flush 时序（25%）：回调必须包住真实 DOM 提交
- 降级、reduce-motion、图片预加载等健壮性（20%）
- 反向过渡对称实现（10%）

**常见错误**：
- 在模板里给每张缩略图都写 `style="view-transition-name: photo"`，name 冲突导致过渡整体失效且无报错
- 把 `startViewTransition` 放在路由跳转完成之后调用——此时 DOM 已切换，浏览器无旧状态可截，过渡不播
- 过渡结束后不清理动态 name，下一次点击时页面上同时存在两个同名元素，过渡被跳过

**延伸追问**：
- 列表里图片很多时，如何避免每次点击都要 querySelector 找详情大图？（详情组件挂载钩子内自行命名）
- MPA（多页应用）下如何实现同样的效果？（`@view-transition { navigation: auto }` + 两页同名 name，无需 JS）

**相关题目**：
- [FB-06-CO-B-038 什么是视图过渡（View Transitions）？](#FB-06-CO-B-038)
- [FB-06-CA-A-008 View Transitions 代码分析](#FB-06-CA-A-008)

**参考资源**：
- [Chrome 开发者博客 - View Transitions for SPA](https://developer.chrome.com/docs/web-platform/view-transitions)
- [MDN - View Transitions API](https://developer.mozilla.org/zh-CN/docs/Web/API/View_Transitions_API)

**口头回答版**：
> 利用两个状态间同名 view-transition-name 的元素自动做位置尺寸补间。要点：点击时只给被点缩略图动态命名 active-photo，startViewTransition 回调里完成路由跳转并给详情大图命同名，框架侧要确保回调返回时 DOM 已 flush；过渡结束清理 name。坑：name 静态批量命名会冲突失效、回调必须包住真实 DOM 提交、详情图要预加载、不支持 API 或 reduce-motion 时降级为普通跳转。

---

---

<a id="FB-06-SC-A-010"></a>
### FB-06-SC-A-010：为组件库设计一个"卡片组件"：同一组件在侧边栏窄列与主区域宽列中自动切换布局，使用容器查询实现。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：06 HTML/CSS
**标签**：容器查询、container-type、组件库、响应式组件、CSS 架构
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
某组件库的 `ArticleCard` 组件会被业务方放在不同位置：窄侧边栏（约 280px）、双列主区域（约 400px）、通栏（约 800px）。要求组件在窄容器竖排、宽容器横排（左图右文），且**组件样式不能依赖视口媒体查询**（因为同一视口下不同位置宽度不同）。请给出实现方案，并说明组件库场景下容器声明该由谁负责、如何避免与业务方的容器冲突。

**参考答案**：

方案核心：容器查询判断的是**组件所在容器**的宽度，而非视口——这正是"同一视口、不同位置不同布局"的正确工具。

```html
<!-- 业务方页面：容器声明在使用侧 -->
<aside class="sidebar">
  <div class="card-slot"><!-- 容器 -->
    <article class="article-card">
      <img class="article-card__cover" src="a.jpg" alt="">
      <div class="article-card__body">
        <h3 class="article-card__title">标题</h3>
        <p class="article-card__desc">摘要……</p>
      </div>
    </article>
  </div>
</aside>
```

```css
/* —— 组件库提供的样式 —— */

/* 默认（窄）竖排：容器查询的"移动优先"写法 */
.article-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.article-card__cover {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}

/* 宽容器横排：以命名容器查询，避免命中外层无关容器 */
@container article-card (min-width: 480px) {
  .article-card {
    flex-direction: row;
    align-items: center;
  }
  .article-card__cover {
    width: 180px;
    flex: 0 0 180px;
  }
}
```

```css
/* —— 容器声明：组件库通过"自带包裹元素"交付，而非要求业务方手写 —— */
/* 方案：组件模板内部自带容器层，业务方无感知 */
.card-slot {
  container-type: inline-size;
  container-name: article-card;
}
```

关键设计决策：

1. **容器声明归谁**：最佳实践是**组件自带容器包裹层**（如 React 中 `<div className="card-slot">` 包在组件模板里），业务方只管用。若要求业务方在页面上手写 `container-type`，接入成本与出错率都会上升。
2. **必须命名容器**（`container-name`）：业务方页面可能已存在别的匿名容器（如布局层的 `container-type: inline-size`），不命名时 `@container` 会命中**最近的祖先容器**——可能查询到错误的容器，断点全乱。命名后 `@container article-card (...)` 精确绑定。
3. **移动优先写法**：默认样式即最窄布局，`min-width` 逐层增强，与媒体查询的移动优先同理。
4. **容器尺寸坍缩**：`inline-size` 容器的宽度必须由外部布局提供（块级 100%、grid 轨道、flex 项）。组件文档需注明"容器层自身不撑宽"。
5. **降级**：不支持容器查询的旧浏览器，组件库可在构建产物里附加一个 `@supports not (container-type: inline-size)` 的 fallback（如始终竖排），或要求业务方最低浏览器版本。

**评分维度**：
- 正确区分"容器查询 vs 媒体查询"的适用前提（20%）：同一视口不同位置
- 组件自带容器层的交付设计（25%）
- 命名容器避免命中外层容器（25%）
- 移动优先断点写法与横排实现（15%）
- 提到容器坍缩、降级策略（15%）

**常见错误**：
- 用 `@media (min-width: 480px)` 实现，同一页面宽屏下侧边栏里的卡片也被拉成横排
- `@container` 不写容器名，业务方页面外层已有匿名容器时查询命中错误容器，断点全部偏移
- 把 `container-type: inline-size` 直接加在 `.article-card` 自己身上并查询自身——元素不能查询自己（同 FB-06-CA-B-007 的坑）

**延伸追问**：
- 如果组件还要根据容器**宽度档位**切换字体大小，除了断点还有什么更平滑的方式？（容器查询单位 `cqi`：`font-size: clamp(14px, 4cqi, 18px)`）
- 容器查询与 CSS 样式查询（`@container style(--variant: compact)`）结合，能给组件库带来什么 API 设计空间？

**相关题目**：
- [FB-06-CA-B-007 容器查询不生效分析](#FB-06-CA-B-007)
- [FB-06-SC-A-002 解释一下容器查询（Container Query）及其使用场景](#FB-06-SC-A-002)

**参考资源**：
- [MDN - CSS container queries](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_containment/Container_queries)
- [web.dev - Container queries 落地指南](https://web.dev/articles/cq-stable)

**口头回答版**：
> 用容器查询：组件自带一个 container-type: inline-size 且命名 article-card 的包裹层，默认样式是窄竖排，@container article-card (min-width: 480px) 时切横排。三个关键决策：容器层由组件库交付而非业务方手写；必须命名容器，否则业务页面外层的匿名容器会被最近祖先规则误命中；容器宽度要靠外部布局提供防止坍缩。旧浏览器用 @supports 降级为固定竖排。
---

## 深入题（13 道）{#proficient}

<a id="FB-06-CO-P-001"></a>
### FB-06-CO-P-001：深入解析 CSS 视觉格式化模型。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：06 HTML/CSS
**标签**：视觉格式化模型、包含块、IFC、BFC、匿名盒
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请深入解释 CSS 视觉格式化模型（Visual Formatting Model）的核心概念，包括包含块（Containing Block）、格式化上下文（Formatting Context）、盒类型等。

**参考答案**：

CSS 视觉格式化模型定义了浏览器如何将文档树转换为可视化布局。核心概念包括：

1. **视口（Viewport）与初始包含块**：根元素的包含块通常是 viewport 的矩形区域。

2. **包含块（Containing Block）**：每个元素的位置和尺寸计算都相对于其包含块。通常：
   - 静态/相对定位元素的包含块是最近的块级祖先的内容框。
   - 绝对定位元素的包含块是最近的已定位祖先的 padding 框。
   - 固定定位元素的包含块是 viewport（除非祖先有 transform/perspective/filter 等）。

3. **盒类型**：
   - 块级盒（Block-level box）：生成块级盒，参与 BFC。
   - 行内级盒（Inline-level box）：生成 IFC，在行内排列。
   - 行内块（Inline-block）：对外行内，对内块级。

4. **格式化上下文（Formatting Context）**：
   - **BFC（Block Formatting Context）**：块级盒布局环境。
   - **IFC（Inline Formatting Context）**：行内盒布局环境，受 `line-height`、`vertical-align` 影响。
   - **FFC（Flex Formatting Context）**：Flex 容器创建的格式化上下文。
   - **GFC（Grid Formatting Context）**：Grid 容器创建的格式化上下文。

5. **匿名盒（Anonymous Box）**：浏览器为不完整结构自动生成的盒，如匿名块盒、匿名行内盒。

```css
/* 包含块示例 */
.parent {
  position: relative;
  width: 500px;
  padding: 20px;
}
.child {
  position: absolute;
  width: 50%; /* 参考 parent 的 padding-box，即 500px */
  left: 10px;
}
```

**评分维度**：
- 解释包含块概念及不同定位下的差异（30%）
- 区分块级盒、行内级盒、行内块（25%）
- 说明 BFC/IFC/FFC/GFC 差异（30%）
- 提到匿名盒（15%）

**常见错误**：
- 认为包含块总是父元素的内容框
- 把 IFC 和 BFC 混为一谈

**延伸追问**：
- `width: 100%` 和 `width: auto` 在包含块计算上有什么区别？
- 为什么绝对定位元素在 transform 父元素下会改变包含块？

**参考资源**：
- [MDN - 视觉格式化模型](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Visual_formatting_model)

**口头回答版**：
> CSS 视觉格式化模型定义了浏览器如何将文档树转换为可视化布局。 视口（Viewport）与初始包含块：根元素的包含块通常是 viewport 的矩形区域。 包含块（Containing Block）：每个元素的位置和尺寸计算都相对于其包含块。 - 静态/相对定位元素的包含块是最近的块级祖先的内容框。

---

<a id="FB-06-CD-P-001"></a>
### FB-06-CD-P-001：使用 CSS Grid 实现一个圣杯布局（Holy Grail Layout）。

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：CSS Grid、圣杯布局、响应式、布局技术
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请使用 CSS Grid 实现一个经典的圣杯布局：包含 header、footer、左侧 sidebar、右侧 sidebar 和中间 main 内容区，且中间内容区优先渲染（DOM 顺序上 main 在最前）。

**参考答案**：

```html
<div class="layout">
  <header class="header">Header</header>
  <main class="main">Main Content</main>
  <aside class="sidebar-left">Left Sidebar</aside>
  <aside class="sidebar-right">Right Sidebar</aside>
  <footer class="footer">Footer</footer>
</div>
```

```css
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "left main right"
    "footer footer footer";
  grid-template-columns: 200px 1fr 200px;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
  gap: 16px;
}

.header  { grid-area: header; }
.main    { grid-area: main; }
.sidebar-left  { grid-area: left; }
.sidebar-right { grid-area: right; }
.footer  { grid-area: footer; }

@media (max-width: 768px) {
  .layout {
    grid-template-areas:
      "header"
      "main"
      "left"
      "right"
      "footer";
    grid-template-columns: 1fr;
  }
}
```

优点：

- DOM 顺序自然（main 在 left/right 之前），有利于 SEO 和可访问性。
- 无需负 margin 或复杂 calc。
- 响应式改造简单。

**评分维度**：
- 正确设置 grid-template-areas（30%）
- DOM 顺序体现内容优先（20%）
- 响应式断点正确（20%）
- 解释 Grid 相比传统 float/flex 圣杯布局的优势（30%）

**常见错误**：
- grid-area 名称拼写不一致
- 忘记设置 min-height: 100vh 导致 footer 不贴底

**延伸追问**：
- 传统 float 圣杯布局为什么要用负 margin？
- 如何用 Flexbox 实现同样的布局？相比 Grid 有什么局限？

**参考资源**：
- [MDN - Grid Template Areas](https://developer.mozilla.org/zh-CN/docs/Web/CSS/grid-template-areas)

**口头回答版**：
> - DOM 顺序自然（main 在 left/right 之前），有利于 SEO 和可访问性。 - 无需负 margin 或复杂 calc。 - 响应式改造简单。

---

<a id="FB-06-PE-P-001"></a>
### FB-06-PE-P-001：什么是关键 CSS（Critical CSS）？如何提取和优化？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：06 HTML/CSS
**标签**：Critical CSS、首屏渲染、性能优化、内联样式、FP/FCP
**出现频率**：高频
**预计回答时长**：5-10 分钟

**题目描述**：
请解释关键 CSS（Critical CSS）的概念，并说明如何在项目中提取和优化关键 CSS 以提升首屏性能。

**参考答案**：

关键 CSS 是指渲染首屏（above-the-fold）内容所必需的最小 CSS 集合。将其内联到 `<head>` 中，可以让浏览器在下载外部 CSS 文件之前就开始渲染首屏，减少首次绘制（FP）和首次内容绘制（FCP）时间。

提取和优化方法：

1. **工具提取**：
   - 使用 Critical、Penthouse、CriticalCSS 等工具分析页面并提取首屏 CSS。
   - 结合 Puppeteer/Playwright 模拟不同视口尺寸。

2. **构建流程集成**：
   - 在构建时（SSG/SSR）为每个路由生成对应的关键 CSS。
   - 将关键 CSS 内联到 HTML 的 `<style>` 中。

3. **异步加载非关键 CSS**：
   ```html
   <link rel="preload" href="non-critical.css" as="style" onload="this.rel='stylesheet'">
   <noscript><link rel="stylesheet" href="non-critical.css"></noscript>
   ```

4. **优化策略**：
   - 控制关键 CSS 大小（通常 < 14KB gzip）。
   - 按路由/页面拆分关键 CSS。
   - 缓存已加载的完整 CSS，避免重复内联。

注意事项：

- 关键 CSS 过大反而阻塞渲染。
- 需要权衡维护成本和性能收益。

**评分维度**：
- 解释 Critical CSS 概念（25%）
- 说明提取方法（30%）
- 说明异步加载非关键 CSS 方式（25%）
- 提到大小控制和路由拆分（20%）

**常见错误**：
- 把所有 CSS 都内联到 HTML
- 忽略 noscript 降级

**延伸追问**：
- 如何衡量 Critical CSS 策略的效果？
- SSR 项目中 Critical CSS 和内联样式有什么区别？

**参考资源**：
- [web.dev - Extract critical CSS](https://web.dev/articles/extract-critical-css)

**口头回答版**：
> 关键 CSS 是指渲染首屏（above-the-fold）内容所必需的最小 CSS 集合。 将其内联到 `<head>` 中，可以让浏览器在下载外部 CSS 文件之前就开始渲染首屏，减少首次绘制（FP）和首次内容绘制（FCP）时间。 - 使用 Critical、Penthouse、CriticalCSS 等工具分析页面并提取首屏 CSS。 - 结合 Puppeteer/Playwright 模拟不同视口尺寸。

---

<a id="FB-06-CO-P-002"></a>
### FB-06-CO-P-002：`will-change` 的原理是什么？滥用有什么风险？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：will-change、合成层、GPU、性能、内存
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 `will-change` 属性的工作原理，并说明滥用它会带来哪些风险。

**参考答案**：

`will-change` 提示浏览器某个元素即将发生变化，让浏览器提前进行优化。例如声明 `will-change: transform` 会让浏览器将该元素提升为独立的合成层（compositor layer），动画可以在 GPU 上直接合成，避免主线程重排和重绘。

工作原理：

1. 浏览器接收到 `will-change` 后，会为元素创建独立的图层。
2. 属性变化时，浏览器只需重新合成图层，而无需重新计算布局或绘制。
3. 动画结束后应移除 `will-change`，释放资源。

滥用风险：

1. **GPU 内存占用**：每个合成层都占用显存，过多图层会导致内存压力。
2. **启动开销**：创建图层本身需要时间和内存。
3. **布局抖动**：错误使用 `will-change: width` 等布局属性不会创建合成层，反而可能误导优化。
4. **移动端耗电**：GPU 频繁合成增加能耗。

最佳实践：

```css
.animated {
  will-change: transform, opacity;
}
/* 动画结束后通过 JS 移除 will-change */
```

```js
element.addEventListener('transitionend', () => {
  element.style.willChange = 'auto';
});
```

**评分维度**：
- 解释 will-change 与合成层的关系（35%）
- 列举至少 3 种滥用风险（35%）
- 给出正确使用示例（20%）
- 提到应在动画结束后移除（10%）

**常见错误**：
- 对所有元素添加 `will-change`
- 对布局属性使用 `will-change`

**延伸追问**：
- `transform: translateZ(0)` 和 `will-change: transform` 有什么异同？
- 如何利用 DevTools 查看合成层？

**参考资源**：
- [MDN - will-change](https://developer.mozilla.org/zh-CN/docs/Web/CSS/will-change)

**口头回答版**：
> will-change 提示浏览器某个元素即将发生变化，让浏览器提前进行优化。 例如声明 will-change: transform 会让浏览器将该元素提升为独立的合成层（compositor layer），动画可以在 GPU 上直接合成，避免主线程重排和重绘。 浏览器接收到 will-change 后，会为元素创建独立的图层。 属性变化时，浏览器只需重新合成图层，而无需重新计算布局或绘制。

---

<a id="FB-06-CO-P-003"></a>
### FB-06-CO-P-003：比较 OOCSS、SMACSS、BEM、ITCSS 等 CSS 架构方法论。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：06 HTML/CSS
**标签**：OOCSS、SMACSS、BEM、ITCSS、CSS 架构、方法论
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请比较 OOCSS、SMACSS、BEM、ITCSS 这四种 CSS 架构方法论的核心思想和适用场景。

**参考答案**：

| 方法论 | 核心思想 | 特点 | 适用场景 |
|--------|----------|------|----------|
| **OOCSS** | 结构与皮肤分离、容器与内容分离 | 高度抽象可复用对象，如 `.btn`、`.skin` | 快速构建、组件复用 |
| **SMACSS** | 按功能分类：Base、Layout、Module、State、Theme | 分类清晰，规则轻量化 | 中大型项目 |
| **BEM** | Block-Element-Modifier 命名规范 | 低 specificity、语义明确 | 组件库、团队协作 |
| **ITCSS** | 倒三角分层：Settings、Tools、Generic、Elements、Objects、Components、Utilities | 从上到下 specificity 递增，避免冲突 | 大型项目、设计系统 |

详细说明：

- **OOCSS**：由 Nicole Sullivan 提出，强调不要为特定上下文写样式，而是提取可复用对象。
- **SMACSS**：Jonathan Snook 提出，通过分类降低样式耦合，强调状态类（如 `.is-active`）。
- **BEM**：严格命名规范，使类名自解释，天然适合组件化。
- **ITCSS**：通过分层控制样式加载顺序和 specificity，底层通用、上层具体。

实践中常组合使用，如 BEM + ITCSS + SMACSS 分类。

**评分维度**：
- 准确描述四种方法论核心思想（40%）
- 能比较它们的侧重点（25%）
- 说明适用场景（20%）
- 提到实践中可组合使用（15%）

**常见错误**：
- 只背定义，不理解如何落地
- 认为必须只选一种方法论

**延伸追问**：
- 在你的项目中，如何选择和组合这些方法论？
- 原子化 CSS（Tailwind）是否可以与这些方法论语共存？

**参考资源**：
- [SMACSS 官方](http://smacss.com/)
- [ITCSS 介绍](https://www.creativebloq.com/web-design/manage-large-css-projects-itcss-101517528)

**口头回答版**：
> | 方法论 | 核心思想 | 特点 | 适用场景 | |--------|----------|------|----------| | OOCSS | 结构与皮肤分离、容器与内容分离 | 高度抽象可复用对象，如 .btn、.skin | 快速构建、组件复用 | | SMACSS | 按功能分类：Base、Layout、Module、State、Theme | 分类清晰，规则轻量化 | 中大型项目 |

---

<a id="FB-06-CA-P-001"></a>
### FB-06-CA-P-001：分析下面复杂选择器的性能问题。

**题型**：代码分析题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：06 HTML/CSS
**标签**：选择器性能、渲染引擎、从右向左匹配、CSSOM
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```css
.header .nav ul li a span { color: red; }
body div#content > .sidebar + article p:first-child::first-line { font-size: 20px; }
* { margin: 0; padding: 0; }
```

请分析上述 CSS 选择器可能存在的性能问题，并给出优化建议。

**参考答案**：

CSS 选择器匹配是从右向左进行的（Right-to-Left），以便快速排除不匹配的元素。

问题分析：

1. `.header .nav ul li a span`：
   - 层级过深，浏览器需要从所有 `span` 开始，逐级向上验证祖先。
   - 建议直接使用类名，如 `.nav-link-text { color: red; }`。

2. `body div#content > .sidebar + article p:first-child::first-line`：
   - 过于复杂，包含相邻兄弟选择器、伪类、伪元素。
   - 复杂伪元素匹配成本高。
   - 建议简化，为目标元素直接添加类名。

3. `* { margin: 0; padding: 0; }`：
   - 通配符选择器会匹配所有元素，性能开销大。
   - 建议使用 CSS reset 或 normalize.css，针对具体元素重置。

优化建议：

- 使用扁平、具体的类名选择器。
- 避免深层嵌套和通配符。
- 减少使用昂贵伪类（如 `:nth-child()`、`:not()` 嵌套）。
- 实际性能影响在现代浏览器中通常很小，但简洁选择器仍是最佳实践。

**评分维度**：
- 解释从右向左匹配原理（30%）
- 指出每个选择器的性能问题（30%）
- 给出优化方案（25%）
- 提到现代浏览器已优化，避免过度焦虑（15%）

**常见错误**：
- 认为选择器优化是性能瓶颈的首要关注点
- 完全禁止使用伪类

**延伸追问**：
- CSSOM 构建和选择器匹配发生在渲染流程的哪个阶段？
- 动态添加 class 与直接修改 style 哪个性能更好？

**参考资源**：
- [MDN - CSS 选择器性能](https://developer.mozilla.org/en-US/docs/Web/Guide/CSS/Writing_efficient_CSS)

**口头回答版**：
> CSS 选择器匹配是从右向左进行的（Right-to-Left），以便快速排除不匹配的元素。 .header .nav ul li a span： - 层级过深，浏览器需要从所有 span 开始，逐级向上验证祖先。 - 建议直接使用类名，如 .nav-link-text { color: red; }。

---

<a id="FB-06-SC-P-001"></a>
### FB-06-SC-P-001：设计一个企业级多主题切换系统。

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：06 HTML/CSS
**标签**：主题切换、设计 Token、CSS 变量、暗黑模式、Design System
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个企业级前端项目的多主题切换系统，要求支持亮色/暗色主题、品牌色定制，并能与组件库（如 Ant Design、Element Plus）协同。请说明设计思路、技术选型和关键实现。

**参考答案**：

设计思路：

1. **设计 Token 层**：
   - 将颜色、间距、字体、圆角、阴影等抽象为 token。
   - 分为基础 token（如 `--color-blue-500`）和语义化 token（如 `--color-primary`、`--bg-surface`）。

2. **CSS 变量驱动主题**：
   - 使用 CSS 自定义属性作为运行时主题切换的载体。
   - 通过切换 `data-theme` 属性或 `:root` 变量实现主题切换。

3. **主题配置管理**：
   - 提供主题配置文件（JSON/TS），支持编译时和运行时扩展。
   - 使用 postcss、style-dictionary 等工具将 token 同步到设计工具和代码。

4. **组件库协同**：
   - 覆盖组件库 CSS 变量，或通过打包时替换主题变量。
   - 使用 CSS-in-JS 或 CSS Modules 时，将主题 token 注入到主题上下文。

5. **持久化与切换策略**：
   - 监听 `prefers-color-scheme`。
   - 用户手动切换后持久化到 localStorage。
   - 在 `<html>` 上设置 `data-theme`，避免闪烁（FOUC）。

```css
:root {
  --color-primary: #1890ff;
  --bg-surface: #ffffff;
  --text-primary: #000000;
}

[data-theme="dark"] {
  --color-primary: #177ddc;
  --bg-surface: #141414;
  --text-primary: #ffffff;
}
```

```js
function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
}
```

**评分维度**：
- 设计 Token 分层合理（25%）
- 使用 CSS 变量实现运行时切换（25%）
- 考虑组件库协同（20%）
- 处理 FOUC 和持久化（15%）
- 提到品牌色定制和扩展性（15%）

**常见错误**：
- 把主题色写死在组件里
- 切换主题时没有考虑 SSR  hydration 一致性

**延伸追问**：
- 如何在不支持 CSS 变量的旧浏览器中降级？
- 如何为不同业务线提供不同的品牌主题？

**参考资源**：
- [MDN - prefers-color-scheme](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-color-scheme)

**口头回答版**：
> 设计 Token 层： - 将颜色、间距、字体、圆角、阴影等抽象为 token。 - 分为基础 token（如 --color-blue-500）和语义化 token（如 --color-primary、--bg-surface）。 CSS 变量驱动主题：

---

<a id="FB-06-CP-P-001"></a>
### FB-06-CP-P-001：CSS 作用域和模块化的演进路线是怎样的？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：06 HTML/CSS
**标签**：CSS 作用域、CSS Modules、Shadow DOM、CSS-in-JS、Scoped CSS
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请梳理 CSS 作用域和模块化技术的演进路线，从早期的全局 CSS 到现代的各类方案，并比较它们的优缺点。

**参考答案**：

演进路线：

1. **全局 CSS（早期）**
   - 所有样式在一个或多个大文件中，通过命名约定避免冲突。
   - 问题：命名冲突、特异性战争、难以维护。

2. **命名方法论（BEM/OOCSS/SMACSS/ITCSS）**
   - 通过命名规范和组织分层降低冲突。
   - 优点：无需工具支持，团队可快速落地。
   - 缺点：依赖人工约束，无法真正隔离。

3. **CSS 预处理器（Sass/Less/Stylus）**
   - 提供变量、嵌套、Mixin、模块化导入。
   - 编译后仍是全局 CSS，需要配合 BEM 等方法论。

4. **CSS Modules**
   - 构建时将类名哈希化，实现局部作用域。
   - 优点：真正的类名隔离，保留 CSS 编写习惯。
   - 缺点：全局样式和 `:global` 需要额外处理。

5. **CSS-in-JS（styled-components/Emotion）**
   - 在 JS 中写样式，运行时生成唯一类名。
   - 优点：动态样式、类型安全、组件作用域。
   - 缺点：运行时开销、包体积、SSR 复杂度。

6. **Shadow DOM / Web Components**
   - 浏览器原生提供的样式隔离机制。
   - 优点：真正的 DOM 和样式隔离。
   - 缺点：跨组件共享样式困难，可访问性和 SEO 需要考虑。

7. **原子化 CSS（Tailwind/UnoCSS）**
   - 通过工具类实现样式复用和隔离。
   - 优点：开发快、包小、一致性好。
   - 缺点：类名冗长、语义弱。

现代项目常组合使用：CSS Modules + CSS 变量 + 原子化工具类。

**评分维度**：
- 梳理演进路线完整（30%）
- 比较各方案优缺点（35%）
- 能结合实际项目说明选型（20%）
- 提到 Shadow DOM 原生隔离（15%）

**常见错误**：
- 认为某种方案绝对优于其他方案
- 忽略 Shadow DOM 的样式隔离特点

**延伸追问**：
- 在微前端架构中，如何处理不同子应用的 CSS 隔离？
- 原生 CSS Scope（`:scope`）和 CSS Nesting 未来会如何改变现状？

**参考资源**：
- [MDN - CSS Scoping](https://developer.mozilla.org/en-US/docs/Web/CSS/:scope)

**口头回答版**：
> 全局 CSS（早期） - 所有样式在一个或多个大文件中，通过命名约定避免冲突。 - 问题：命名冲突、特异性战争、难以维护。 命名方法论（BEM/OOCSS/SMACSS/ITCSS）

---
<a id="FB-06-CO-P-004"></a>
### FB-06-CO-P-004：CSS Houdini 是什么？Paint API 能做什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：CSS Houdini、Paint API、CSS 扩展、Typed OM
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍 CSS Houdini 的组成和 Paint API 的使用方式。

**参考答案**：

CSS Houdini 是一组底层 API 的总称，目标是开放浏览器渲染引擎的"魔法"，让开发者能扩展 CSS 本身，而不必等待浏览器厂商实现新特性。主要组成：

| API | 作用 | 状态 |
|-----|------|------|
| Paint API | 用 Canvas 2D 上下文自定义 `background-image`、`border-image` 等的绘制 | Chromium/Safari 支持较好 |
| Typed OM | 以类型化对象（`CSS.px(10)`）替代字符串读写样式值，更快且不易错 | 主流支持 |
| Properties & Values API | `CSS.registerProperty()` 注册带语法/初始值/继承性的自定义属性 | 主流支持 |
| Layout API | 自定义布局算法（如瀑布流 `layout(masonry)`） | 仅 Chromium 实验 |
| Animation Worklet | 在独立线程跑动画 | 仅 Chromium 实验 |

Paint API 示例：

```js
// checkerboard.js —— 在 PaintWorklet 全局环境中运行，无 DOM 访问能力
registerPaint('checkerboard', class {
  static get inputProperties() { return ['--cell-size']; }
  paint(ctx, size, props) {
    const cell = parseInt(props.get('--cell-size').toString()) || 32;
    for (let y = 0; y < size.height; y += cell)
      for (let x = 0; x < size.width; x += cell)
        if ((x / cell + y / cell) % 2 === 0)
          ctx.fillRect(x, y, cell, cell);
  }
});
```

```js
// 主线程注册
CSS.paintWorklet.addModule('checkerboard.js');
```

```css
.banner {
  --cell-size: 32;
  background-image: paint(checkerboard);
}
```

要点与边界：

- Paint worklet 运行在隔离环境，**不能访问 DOM、不能发请求**，且每次重绘都可能重新执行，绘制逻辑必须纯函数化，否则造成性能灾难。
- `CSS.registerProperty()` 的杀手级用途：注册 `--angle` 为 `'<angle>'` 类型后，该 CSS 变量就能参与 `transition` 过渡（未注册的自定义属性默认不可动画）。
- 兼容策略：`@supports (background: paint(x))` 检测，不支持时回退静态背景图。


**评分维度**：
- 组成（40%）：Paint/Layout/Animation/Typed OM
- Paint API（40%）：自定义绘制
- 应用（20%）：复杂背景、边框效果

**常见错误**：
- 把 Houdini 当作普通 CSS 特性在所有浏览器使用
- Paint API 中访问 DOM 导致性能问题
- 混淆 Paint API 和 Canvas 元素

**口头回答版**：
> CSS Houdini 是扩展 CSS 渲染引擎的 API 集合，Paint API 可自定义背景/边框绘制。

<a id="FB-06-CO-P-005"></a>
### FB-06-CO-P-005：CSS 的 @layer 层叠层有什么作用？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：@layer、层叠层、优先级、CSS
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 @layer 如何解决 CSS 优先级战争。

**参考答案**：

`@layer` 引入"层叠层"，在层叠规则中插入一个位于**来源/重要性之后、特异性之前**的新层级：层的先后声明顺序决定优先级，层内仍按特异性排序。

```css
@layer reset, base, components, utilities;  /* 声明层顺序：越后优先级越高 */

@layer reset {
  * { margin: 0; }
}

@layer components {
  #app .btn { padding: 8px; }   /* 特异性 (0,1,1,0) */
}

@layer utilities {
  .p-0 { padding: 0; }          /* 特异性仅 (0,0,1,0)，但因层更靠后而胜出 */
}
```

关键规则：

1. **后声明的层优先级更高**，与层内选择器特异性无关——这是 `@layer` 解决优先级战争的核心机制。
2. **未放入任何层的样式优先于所有分层样式**（普通声明层级中），迁移期未分层的老样式不会被意外压掉。
3. `!important` 在层间反转：越靠前的层，其 `!important` 越优先。
4. 支持嵌套层（`@layer framework.components {}`）和匿名层（按出现顺序排序）。
5. `@import url(x.css) layer(framework)` 可把整份外部样式导入某层。

解决的问题：

- 第三方框架样式整体放入 `@layer framework`，业务方无需 `!important` 和堆特异性即可覆盖。
- utilities 工具类放最后一层，保证"原子类必胜"的直觉语义（Tailwind v4 已默认这么做）。
- 主题/皮肤样式放入独立层，覆盖关系可预测。

边界：IE 不支持；国内主流浏览器（2022 年后版本）均已支持。


**评分维度**：
- 层顺序（40%）：层声明顺序决定优先级
- 内部排序（30%）：同层内仍按特殊性
- 组织方式（30%）：框架/主题/工具类分层

**常见错误**：
- 认为 @layer 会完全忽略选择器特殊性
- 层顺序声明错误导致覆盖失效
- 对未放入层的样式优先级理解错误

**口头回答版**：
> @layer 通过层顺序控制优先级，可将 reset、base、components、utilities 分层管理，减少 !important。

<a id="FB-06-CO-P-006"></a>
### FB-06-CO-P-006：什么是 CSS Subgrid？它解决了什么问题？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：Subgrid、CSS Grid、布局、CSS
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Subgrid 的使用场景和与 Grid 嵌套的区别。

**参考答案**：

普通 Grid 嵌套时，子网格的轨道完全独立，内外网格的行列线无法对齐——卡片列表里各卡片的标题行、正文行高低不齐就是典型症状。Subgrid 让子网格**继承父网格的轨道**，把嵌套内容拉回同一套网格坐标系。

```css
.cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-rows: auto 1fr auto;  /* 标题行 / 内容行 / 底部行 */
  gap: 16px;
}

.card {
  display: grid;
  grid-row: span 3;                   /* 占满父网格的三行 */
  grid-template-rows: subgrid;        /* 行轨道继承父网格，三张卡片的各行严格对齐 */
  gap: 0;
}
```

效果：无论某张卡片标题多长，所有卡片的标题行、正文行、按钮行都严格对齐——这在嵌套 Grid 里做不到。

要点与边界：

1. `subgrid` 只作用于指定轴：`grid-template-rows: subgrid` 继承行，列仍可自定义；也可以两轴都继承。
2. 继承的是**轨道尺寸和网格线编号**，`gap` 不继承（子网格默认 gap 为 0，需自行处理）。
3. 子网格项目仍可用 `grid-row: 1 / 3` 定位，但参照的是父网格线。
4. 典型场景：卡片等高布局、表单"标签列对齐"（form 开 grid，每行用 subgrid 共享列宽）。
5. 兼容性：Firefox 最早支持，Chrome 117+、Safari 16+ 已支持；不支持的浏览器可用 `@supports (grid-template-rows: subgrid)` 提供普通嵌套回退。


**评分维度**：
- 子网格继承（40%）：继承父轨道
- 使用场景（30%）：跨层级对齐
- 兼容性（30%）：较新浏览器支持

**常见错误**：
- 用普通 grid 模拟 subgrid 导致轨道不统一
- 在不需要对齐的场景使用 subgrid 增加复杂度
- 忽略 subgrid 只能继承一行或一列轨道

**口头回答版**：
> CSS Subgrid 让子网格继承父网格轨道，实现跨层级对齐，适合表单和复杂列表布局。

<a id="FB-06-CO-P-007"></a>
### FB-06-CO-P-007：什么是 CSS 逻辑属性（Logical Properties）？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：逻辑属性、inline、block、国际化
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 margin-inline-start 与 margin-left 的区别。

**参考答案**：

逻辑属性按**书写方向**而非物理方向描述盒模型，由两个轴组成：

- **inline 轴**：文本行内排列方向（横排语言即水平，竖排日文即垂直）。
- **block 轴**：块级堆叠方向（横排语言即垂直向下）。

映射示例（以横排语言为例）：

| 逻辑属性 | LTR（中英） | RTL（阿拉伯/希伯来） |
|---------|------------|---------------------|
| `margin-inline-start` | `margin-left` | `margin-right` |
| `padding-inline-end` | `padding-right` | `padding-left` |
| `border-block-start` | `border-top` | `border-top` |
| `inset-inline-start` | `left` | `right` |

```css
.message {
  padding-inline: 12px;            /* 左右内边距 */
  padding-block: 8px;              /* 上下内边距 */
  margin-inline-start: 40px;       /* LTR 下左缩进，RTL 下自动变右缩进 */
  border-inline-start: 3px solid #1890ff;
  text-align: start;               /* 同理，不写 left/right */
}
```

为什么重要：

1. **国际化**：同一套样式在 `<html dir="rtl">` 下自动镜像，不再需要 `[dir="rtl"] .x { ... }` 的大量覆盖，也不依赖 rtlcss 之类的构建期转换。
2. **竖排支持**：`writing-mode: vertical-rl` 下逻辑属性依然语义正确，物理属性会错位。
3. 尺寸对应：`inline-size`/`block-size` 替代 `width`/`height`，`min-inline-size` 等同理。

误用场景：

- 与物理方向强绑定的视觉（如"屏幕左上角的关闭按钮"、进度条从左往右）应继续用物理属性，否则 RTL 下会错误镜像。
- 水平居中 `margin: 0 auto` 应写作 `margin-inline: auto`；垂直场景注意区分轴向。
- 现代浏览器已全面支持简写形式；极老环境可用 PostCSS 插件降级。


**评分维度**：
- 文本流向（40%）：inline/block 与书写模式
- RTL 支持（30%）：自动适配左右
- 映射关系（30%）：margin-inline-start 对应 left/right

**常见错误**：
- 把逻辑属性当成普通属性的别名简单替换
- 在需要固定物理方向的场景误用逻辑属性
- 忽略书写模式对 block/inline 方向的影响

**口头回答版**：
> CSS 逻辑属性基于文本流向，inline-start/end 自动适配 LTR/RTL，便于国际化布局。

<a id="FB-06-CO-P-008"></a>
### FB-06-CO-P-008：渲染合成层（Compositing Layer）与 will-change 的关系？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：合成层、will-change、GPU、性能
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器如何创建合成层以及 will-change 的正确用法。

**参考答案**：

**浏览器渲染管线的分层与合成：**

1. 主线程完成 Style → Layout → Paint，Paint 的输出按**合成层（Compositing Layer）**分别栅格化为位图。
2. 合成线程（Compositor）把这些位图交给 GPU 做最终合成；只改变图层的 `transform`/`opacity` 时**无需回主线程**，因此这类动画天然流畅（60fps 且不阻塞 JS）。

**什么会创建合成层：**

- `transform`/`opacity` 的动画或过渡、显式 `will-change`；
- `position: fixed`、`<canvas>`/`<video>`、滤镜动画等；
- 层叠关系复杂时被压住的元素也可能被迫提升（layer squashing 失败时），即"层爆炸"。

**`will-change` 的正确用法：**

```css
.menu { transition: transform .3s; }
.menu.will-animate { will-change: transform; }  /* 动画前临时加 */
```

```js
menu.classList.add('will-animate');
requestAnimationFrame(() => menu.classList.add('open'));
menu.addEventListener('transitionend', () => {
  menu.classList.remove('will-animate');        /* 用完即删，释放 GPU 内存 */
}, { once: true });
```

原则：

1. 只给**确实即将动画**的元素声明，用完移除；全局 `* { will-change: transform }` 会让每个元素都占一份显存，低端 Android 直接掉帧甚至崩溃。
2. `will-change: transform` 会同时创建层叠上下文与包含块——`position: fixed` 后代的定位基准会改变，这是"加了 will-change 后弹窗错位"的常见坑。
3. 只对合成属性（`transform`/`opacity`/`filter`）有意义；`will-change: width` 不会避免重排，属于无效优化。
4. 旧写法 `transform: translateZ(0)` 强行提层是 hack，语义不如 `will-change`，且图层同样常驻。
5. 调优工具：DevTools → Layers 面板查看图层树与内存占用，Performance 面板确认动画是否只在合成线程执行。


**评分维度**：
- 合成层（40%）：分层光栅化与合成
- will-change（40%）：提前创建层与移除时机
- 滥用风险（20%）：GPU 内存与层爆炸

**常见错误**：
- 对所有元素设置 will-change: transform
- 动画结束后不清理 will-change
- 认为 will-change 能提升所有属性的性能

**口头回答版**：
> 合成层使 transform/opacity 动画高效，will-change 用于提前创建层，动画结束后应移除以避免 GPU 内存浪费。
---

## 架构题（16 道）{#architect}

<a id="FB-06-SD-R-001"></a>
### FB-06-SD-R-001：设计一个企业级组件库的 CSS 架构。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：06 HTML/CSS
**标签**：组件库、CSS 架构、Design Token、CSS 变量、BEM、可扩展性
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个企业级前端组件库（如 Ant Design、Element Plus 级别）的 CSS 架构。需要考虑：样式隔离、主题定制、按需加载、多框架支持、文档和构建。请给出整体架构图和关键技术决策。

**参考答案**：

整体架构分层：

```
┌─────────────────────────────────────┐
│  Theme / Design Token Layer         │  设计 token、品牌定制
├─────────────────────────────────────┤
│  Core Styles / CSS Variables        │  核心变量、全局 reset、工具类
├─────────────────────────────────────┤
│  Component Styles                   │  各组件样式（BEM / CSS Modules）
├─────────────────────────────────────┤
│  Build / Distribution Layer         │  按需加载、less/sass 编译、CSS 变量注入
└─────────────────────────────────────┘
```

关键技术决策：

1. **命名规范**：采用 BEM 或 CSS Modules，确保类名不冲突，保持低 specificity。
2. **设计 Token**：
   - 基础 token（颜色阶梯、间距阶梯）和语义 token（primary、background、text）。
   - 使用 CSS 自定义属性 + Less/Sass 变量双轨，既支持运行时切换又支持编译时覆盖。
3. **主题系统**：
   - 默认提供亮色/暗色主题。
   - 通过构建插件（如 webpack/vite）支持自定义主题变量替换。
4. **样式隔离**：
   - 组件内部使用 BEM 命名空间。
   - 可选 CSS Modules 或 Shadow DOM（Web Components 场景）。
5. **按需加载**：
   - 组件样式与 JS 组件同目录，构建工具自动引入。
   - 提供 unplugin 插件实现自动导入。
6. **多框架支持**：
   - CSS 层与框架无关，仅通过 CSS 变量和 class 接口暴露。
   - React/Vue 组件分别封装，样式复用。
7. **构建与分发**：
   - 输出 es、cjs、umd 及独立 css 文件。
   - 提供全量 CSS 和按需 CSS 两种产物。
8. **文档与一致性**：
   - 使用 Storybook/dumi 展示组件和主题切换。
   - 通过 stylelint、设计 token 校验保障一致性。

示例变量结构：

```css
:root {
  --color-primary: #1890ff;
  --color-primary-hover: #40a9ff;
  --border-radius-base: 4px;
  --spacing-unit: 4px;
}
```

**评分维度**：
- 架构分层清晰（25%）
- 命名规范和隔离方案合理（20%）
- 主题/token 设计可扩展（25%）
- 按需加载和多框架支持考虑周全（15%）
- 构建、文档、质量保障提到（15%）

**常见错误**：
- 只关注组件样式，忽略 token 层和构建层
- 过度设计，未考虑实际维护成本

**延伸追问**：
- 如何平衡组件样式的可定制性与一致性？
- 组件库升级时如何保证样式不破坏业务方？

**参考资源**：
- [Ant Design 设计](https://ant.design/docs/spec/introduce)

**口头回答版**：
> 命名规范：采用 BEM 或 CSS Modules，确保类名不冲突，保持低 specificity。 - 基础 token（颜色阶梯、间距阶梯）和语义 token（primary、background、text）。 - 使用 CSS 自定义属性 + Less/Sass 变量双轨，既支持运行时切换又支持编译时覆盖。 - 默认提供亮色/暗色主题。

---

<a id="FB-06-EN-R-001"></a>
### FB-06-EN-R-001：如何在大型前端项目中管理 CSS？

**题型**：工程化题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：06 HTML/CSS
**标签**：CSS 工程化、Monorepo、样式管理、Stylelint、构建工具
**出现频率**：高频
**预计回答时长**：10-20 分钟

**题目描述**：
在大型前端项目中，CSS 往往面临命名冲突、文件膨胀、主题不一致、性能下降等问题。请从工程化角度给出 CSS 管理方案。

**参考答案**：

大型项目 CSS 管理方案：

1. **规范与方法论**
   - 统一采用 BEM / ITCSS / CUBE CSS 等方法论。
   - 制定团队 CSS 编写规范，纳入 Code Review  checklist。

2. **样式隔离**
   - 业务组件使用 CSS Modules 或 Scoped CSS。
   - 公共组件库使用 BEM 命名空间。
   - 微前端场景使用 Shadow DOM 或 CSS Module 前缀隔离。

3. **设计 Token**
   - 统一管理颜色、间距、字体、阴影等 token。
   - 使用 style-dictionary 同步到设计工具、代码、文档。

4. **构建工具链**
   - 使用 PostCSS 处理嵌套、变量、autoprefixer。
   - 配置 stylelint 校验命名、属性顺序、禁用属性。
   - 使用 unplugin 实现组件和样式按需加载。

5. **性能优化**
   - 提取 Critical CSS。
   - 构建时分析未使用样式（PurgeCSS / UnoCSS JIT）。
   - 按路由/页面拆分 CSS。

6. **主题与国际化**
   - CSS 变量驱动主题，避免多套样式文件。
   - RTL 通过 `dir="rtl"` 和逻辑属性（logical properties）支持。

7. **监控与治理**
   - 统计 CSS 体积增长。
   - 定期清理 dead code 和重复样式。
   - 建立样式变更影响面评估流程。

```json
// stylelint.config.json 示例
{
  "extends": ["stylelint-config-standard", "stylelint-config-recess-order"],
  "rules": {
    "selector-class-pattern": "^[a-z][a-zA-Z0-9_-]+$",
    "no-descending-specificity": true
  }
}
```

**评分维度**：
- 方法论和规范（20%）
- 样式隔离方案（20%）
- 设计 Token 和工具链（20%）
- 性能与主题国际化（20%）
- 监控与治理（20%）

**常见错误**：
- 只关注代码层面，忽略团队协作和治理
- 引入过多工具导致团队学习成本过高

**延伸追问**：
- 微前端场景下如何防止样式污染？
- 如何量化 CSS 债务并制定偿还计划？

**参考资源**：
- [stylelint 文档](https://stylelint.io/)

**口头回答版**：
> 大型项目 CSS 管理方案： - 统一采用 BEM / ITCSS / CUBE CSS 等方法论。 - 制定团队 CSS 编写规范，纳入 Code Review  checklist。 - 业务组件使用 CSS Modules 或 Scoped CSS。

---

<a id="FB-06-PE-R-001"></a>
### FB-06-PE-R-001：设计一个首屏渲染 CSS 优化方案。

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：06 HTML/CSS
**标签**：首屏优化、Critical CSS、FOUC、渲染阻塞、性能预算
**出现频率**：高频
**预计回答时长**：10-20 分钟

**题目描述**：
某电商首页首屏加载速度慢，LCP 和 FCP 不达标。请设计一个针对 CSS 的首屏渲染优化方案。

**参考答案**：

优化方案：

1. **识别首屏内容**
   - 确定首屏包含的组件：导航、Banner、商品卡片首行、搜索框等。
   - 使用 Chrome DevTools 的 Coverage 工具找出未使用 CSS。

2. **提取 Critical CSS**
   - 使用 Critical/Penthouse 按视口尺寸（如 375x667、1440x900）提取首屏 CSS。
   - 将 Critical CSS 内联到 `<head>` 的 `<style>` 中。
   - 控制大小在 14KB gzip 以内，避免超过一个 TCP 慢启动窗口。

3. **异步加载非关键 CSS**
   ```html
   <link rel="preload" href="non-critical.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
   <noscript><link rel="stylesheet" href="non-critical.css"></noscript>
   ```

4. **避免 CSS 阻塞**
   - 移除未使用的 CSS。
   - 合并和压缩 CSS 文件。
   - 避免 `@import`，使用 `<link>` 并行加载。

5. **字体加载优化**
   - 使用 `font-display: swap`。
   - 仅预加载首屏必需字体子集。

6. **防止 FOUC**
   - 内联 Critical CSS 保证首屏样式立即可用。
   - 异步 CSS 加载完成前避免内容可见性突变。

7. **建立性能预算**
   - CSS 总大小预算、Critical CSS 大小预算、首屏请求数预算。
   - CI 中集成 Lighthouse 和性能回归检测。

8. **SSR/SSG 配合**
   - 服务端渲染时直接输出内联样式。
   - 客户端 hydration 后切换为完整样式表。

**评分维度**：
- Critical CSS 提取和内联（25%）
- 异步加载策略（20%）
- 字体和 FOUC 处理（15%）
- 性能预算和监控（20%）
- SSR/SSG 协同（20%）

**常见错误**：
- 只压缩不内联，仍然阻塞首次渲染
- Critical CSS 过大，反而阻塞渲染

**延伸追问**：
- 如何在持续迭代中保证 Critical CSS 不膨胀？
- 如何衡量优化后的 LCP 和 FCP 收益？

**参考资源**：
- [web.dev - Optimize LCP](https://web.dev/articles/optimize-lcp)

**口头回答版**：
> - 确定首屏包含的组件：导航、Banner、商品卡片首行、搜索框等。 - 使用 Chrome DevTools 的 Coverage 工具找出未使用 CSS。 提取 Critical CSS - 使用 Critical/Penthouse 按视口尺寸（如 375x667、1440x900）提取首屏 CSS。

---

<a id="FB-06-SD-R-002"></a>
### FB-06-SD-R-002：设计一个跨团队的 Design Token 体系。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：06 HTML/CSS
**标签**：Design Token、设计系统、跨团队、style-dictionary、主题
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
某公司多个前端团队、设计团队共用一套设计系统，但各自维护颜色和样式，导致不一致。请设计一个跨团队的 Design Token 体系，保证设计到开发的一致性。

**参考答案**：

Design Token 体系设计：

1. **Token 分层**
   - **基础 Token（Primitive）**：品牌色板、灰阶、字体族、间距阶梯等，如 `color-blue-500`。
   - **语义 Token（Semantic）**：与用途绑定，如 `color-primary`、`bg-surface`、`text-error`。
   - **组件 Token（Component）**：具体组件使用的 token，如 `button-primary-bg`、`input-border-color`。

2. **统一管理平台**
   - 使用 Figma Tokens Studio、Zeroheight 或自研平台管理 token。
   - 版本化发布，支持主题和品牌定制。

3. **代码同步工具**
   - 使用 style-dictionary 将 JSON/YAML token 转换为：
     - CSS 自定义属性
     - Sass/Less 变量
     - iOS/Android/小程序变量
     - TypeScript 类型定义

4. **命名与结构**
   - 采用分类前缀：`color-`、`space-`、`radius-`、`shadow-`。
   - 支持平台和主题维度：`color-primary-light`、`color-primary-dark`。

5. **消费方式**
   - Web：CSS 变量 + Sass 变量双轨。
   - 设计工具：Figma Variables / Tokens Studio 同步。
   - 文档站点：自动展示 token 值和使用示例。

6. **治理与变更流程**
   - Token 变更需走设计委员会评审。
   - 发布前进行影响面分析。
   - CI 校验代码中是否使用了未注册 token。

```json
{
  "color": {
    "primary": {
      "light": { "value": "#1890ff" },
      "dark": { "value": "#177ddc" }
    }
  }
}
```

**评分维度**：
- Token 分层清晰（25%）
- 跨平台同步方案（20%）
- 工具链选型合理（20%）
- 治理和变更流程（20%）
- 主题和品牌扩展性（15%）

**常见错误**：
- Token 层级混乱，基础与语义 token 混用
- 忽略设计工具到代码的同步

**延伸追问**：
- 如何处理不同业务线对同一 token 的定制需求？
- Token 更新后，如何通知所有消费方升级？

**参考资源**：
- [Style Dictionary 文档](https://amzn.github.io/style-dictionary/)

**口头回答版**：
> Design Token 体系设计： - 基础 Token（Primitive）：品牌色板、灰阶、字体族、间距阶梯等，如 color-blue-500。 - 语义 Token（Semantic）：与用途绑定，如 color-primary、bg-surface、text-error。 - 组件 Token（Component）：具体组件使用的 token，如 button-primary-bg、input-border-color。

---

<a id="FB-06-CP-R-001"></a>
### FB-06-CP-R-001：原子化 CSS 与语义化类名如何权衡与选型？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：06 HTML/CSS
**标签**：原子化 CSS、语义化类名、Tailwind、BEM、架构决策
**出现频率**：中频
**预计回答时长**：10-20 分钟

**题目描述**：
原子化 CSS（如 Tailwind）和语义化类名（如 BEM）各有优劣。请结合实际项目场景，说明如何权衡和选型，并给出组合使用策略。

**参考答案**：

选型维度对比：

| 维度 | 原子化 CSS | 语义化类名（BEM） |
|------|------------|-------------------|
| 开发速度 | 快，无需写 CSS | 中等，需要命名和编写 |
| 一致性 | 高，基于设计 token | 依赖团队规范 |
| 可维护性 | 组件复用度高，但类名冗长 | 语义清晰，长期维护好 |
| 包体积 | JIT 模式下很小 | 依赖项目治理 |
| 学习成本 | 高（记忆工具类） | 低（理解命名规范） |
| 适用场景 | 快速迭代、设计系统成熟 | 复杂组件库、长期维护 |

选型建议：

1. **toC 快速迭代业务**：原子化 CSS 更合适，开发效率高，视觉一致性好。
2. **企业级组件库 / 设计系统**：语义化类名 + BEM，便于外部理解和覆盖。
3. **混合策略**：
   - 基础布局和通用样式使用原子化工具类。
   - 复杂组件和需要被覆盖的样式使用 BEM / CSS Modules。
   - 主题和 token 通过 CSS 变量统一管理。

组合使用示例：

```html
<!-- 原子化 + 语义化 -->
<div class="card card--featured">
  <h2 class="text-lg font-bold text-gray-900 card__title">Title</h2>
  <p class="mt-2 text-sm text-gray-600 card__desc">Description</p>
</div>
```

其中 `.card` 是语义化组件类，`.text-lg`、`.mt-2` 是原子化工具类。

**评分维度**：
- 客观对比两者优劣（30%）
- 给出不同场景选型建议（25%）
- 提出组合使用策略（25%）
- 考虑团队接受度和迁移成本（20%）

**常见错误**：
- 非黑即白，认为只能二选一
- 忽略原子化 CSS 对设计系统成熟度的要求

**延伸追问**：
- 如果团队已使用 BEM，如何渐进式引入 Tailwind？
- 原子化 CSS 如何支持复杂的交互状态（如 hover/focus）？

**参考资源**：
- [Tailwind CSS - Utility-first](https://tailwindcss.com/docs/utility-first)

**口头回答版**：
> | 维度 | 原子化 CSS | 语义化类名（BEM） | |------|------------|-------------------| | 开发速度 | 快，无需写 CSS | 中等，需要命名和编写 | | 一致性 | 高，基于设计 token | 依赖团队规范 |

---

<a id="FB-06-SC-R-001"></a>
### FB-06-SC-R-001：如何设计一个支持 RTL、暗黑模式、多尺寸的主题系统？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：06 HTML/CSS
**标签**：RTL、暗黑模式、主题系统、CSS 变量、逻辑属性、多尺寸
**出现频率**：中频
**预计回答时长**：10-20 分钟

**题目描述**：
请设计一个国际化产品的主题系统，要求同时支持：
1. 亮色/暗色模式；
2. RTL（从右到左）语言布局；
3. 紧凑/舒适/默认三种密度尺寸。
请说明关键实现思路和技术选型。

**参考答案**：

设计思路：

1. **CSS 变量驱动主题**
   - 使用 `:root`、`[data-theme="dark"]`、`[data-theme="light"]` 定义颜色变量。
   - 使用 `[data-density="compact"]` 等定义间距/字体尺寸变量。

2. **颜色 token 设计**
   - 语义化 token：`--bg-surface`、`--text-primary`、`--border-default`。
   - 每个主题下重新赋值这些语义 token。

3. **RTL 支持**
   - 使用 CSS 逻辑属性：`inline-start`、`inline-end`、`margin-inline-start`。
   - 或通过 PostCSS RTLCSS 插件自动转换物理属性为 RTL 版本。
   - 在 `<html dir="rtl">` 下切换，配合 `[dir="rtl"] &` 覆盖。

4. **密度尺寸**
   - 定义基础间距单位 `--space-unit`。
   - compact 模式下 `--space-unit: 4px`，default 为 `8px`，comfortable 为 `12px`。
   - 组件间距使用 `calc(var(--space-unit) * n)`。

5. **JS 状态管理**
   - 监听 `prefers-color-scheme`。
   - 用户偏好持久化到 localStorage/cookie。
   - SSR 时在服务端注入初始主题属性，避免 hydration 不匹配。

```css
:root {
  --bg-surface: #ffffff;
  --text-primary: #000000;
  --space-unit: 8px;
}

[data-theme="dark"] {
  --bg-surface: #141414;
  --text-primary: #ffffff;
}

[data-density="compact"] {
  --space-unit: 4px;
}

.card {
  background: var(--bg-surface);
  color: var(--text-primary);
  padding: calc(var(--space-unit) * 2);
  margin-inline-start: calc(var(--space-unit) * 3);
}
```

**评分维度**：
- 颜色主题方案（25%）
- RTL 实现思路（25%）
- 密度尺寸方案（20%）
- SSR/hydration 一致性（15%）
- 可维护性和扩展性（15%）

**常见错误**：
- 只支持颜色主题，忽略 RTL 和密度
- 使用物理属性（left/right）导致 RTL 适配困难

**延伸追问**：
- 如何处理图标在 RTL 布局中的翻转？
- 复杂组件（如时间轴、步骤条）在 RTL 下如何适配？

**参考资源**：
- [MDN - CSS Logical Properties](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_logical_properties_and_values)

**口头回答版**：
> CSS 变量驱动主题 - 使用 :root、[data-theme="dark"]、[data-theme="light"] 定义颜色变量。 - 使用 [data-density="compact"] 等定义间距/字体尺寸变量。 颜色 token 设计

---

<a id="FB-06-EN-R-002"></a>
### FB-06-EN-R-002：在 Monorepo 中如何组织样式代码和防止样式污染？

**题型**：工程化题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：06 HTML/CSS
**标签**：Monorepo、样式组织、样式隔离、共享样式、构建工具
**出现频率**：中频
**预计回答时长**：10-20 分钟

**题目描述**：
在一个 Monorepo 中，包含多个应用（apps）和多个共享 UI 包（packages）。请设计样式代码的组织方式，并说明如何防止跨包样式污染。

**参考答案**：

Monorepo 样式组织方案：

1. **目录结构**
   ```
   packages/
     ui-core/          # 基础样式、CSS 变量、reset
     ui-components/    # 组件样式
     ui-icons/         # 图标样式
   apps/
     admin/            # 业务应用样式
     mobile/
   ```

2. **共享样式包**
   - `ui-core` 提供全局变量、mixins、工具类、reset。
   - 各组件包导入 `ui-core` 的变量，保持 token 一致。

3. **样式隔离策略**
   - **BEM 命名空间**：每个包使用包前缀，如 `.uc-button`、`.admin-header`。
   - **CSS Modules**：业务组件使用局部作用域样式。
   - **Shadow DOM**：Web Components 场景使用原生隔离。
   - **构建时前缀**：通过 PostCSS 为每个包自动添加 scope 前缀。

4. **构建与消费**
   - 组件库同时输出 JS 和 CSS，支持按需导入。
   - 使用 pnpm workspace 和 changeset 管理版本。
   - 构建工具（Vite/rollup）处理 Sass/Less/PostCSS。

5. **防止污染机制**
   - 禁止使用 `* { ... }` 全局 reset，改用具体选择器或 normalize。
   - 业务样式不得覆盖组件库内部类名。
   - 建立 stylelint 规则，禁止跨包选择器覆盖。
   - 运行时可通过 CSS 变量和组件暴露的 CSS 自定义属性进行安全覆盖。

6. **主题与定制**
   - 设计 token 放在 `ui-core`，各包消费。
   - 应用层通过 `:root` 或 `data-theme` 覆盖 token。

```css
/* ui-core/variables.css */
:root {
  --uc-color-primary: #1890ff;
}

/* ui-components/button.css */
.uc-button {
  background: var(--uc-color-primary);
}
```

**评分维度**：
- Monorepo 目录结构合理（20%）
- 共享样式和 token 设计（20%）
- 样式隔离策略多样（25%）
- 构建与消费方式（15%）
- 防污染治理机制（20%）

**常见错误**：
- 各包独立维护 token，导致不一致
- 业务样式直接覆盖组件库内部类名

**延伸追问**：
- 微前端与 Monorepo 样式隔离有什么不同？
- 如何监控跨包样式冲突？

**参考资源**：
- [Turborepo 样式管理最佳实践](https://turbo.build/repo/docs/handbook/tools/eslint)

**口头回答版**：
> Monorepo 样式组织方案： - ui-core 提供全局变量、mixins、工具类、reset。 - 各组件包导入 ui-core 的变量，保持 token 一致。 - BEM 命名空间：每个包使用包前缀，如 .uc-button、.admin-header。

---
<a id="FB-06-CO-B-014"></a>
### FB-06-CO-B-014：什么是语义化 HTML？为什么要语义化？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是语义化 HTML？为什么要语义化。

**参考答案**：

语义化 HTML 是用"表达内容含义"的标签代替清一色的 `<div>/<span>`：页眉用 `<header>`、导航用 `<nav>`、主体用 `<main>`、独立内容块用 `<article>`、侧栏用 `<aside>`、按钮用 `<button>`、链接用 `<a>`。

为什么要语义化：

1. **可访问性（最硬的理由）**：屏幕阅读器依赖 landmark（main/nav/header）和语义标签做页面导航与播报；`<button>` 自带键盘聚焦、Enter/Space 触发，用 `<div onclick>` 模拟按钮需要自己补齐 tabindex、keydown、role、焦点样式一整链。
2. **SEO**：搜索引擎依赖标题层级、article、alt 等语义理解页面结构与重要内容。
3. **可维护性**：语义结构本身就是文档，读代码不用靠 class 名猜结构；无 CSS/打印/阅读模式下页面依然有可读结构。
4. **默认行为免费获得**：表单标签关联（`<label for>`）、`<details>` 折叠等无需 JS。

常见反模式：`<div class="btn">` 当按钮、用 `<b>` 代替 `<strong>` 表达视觉而非强调、表格布局非表格数据。语义化的判断标准是"去掉 CSS 后内容是否仍表达正确结构"，而不是"标签看起来新不新"。


**评分维度**：
- 说出语义化的定义（40%）
- 列举至少 3 个收益（40%）
- 能举例说明（20%）

---

**常见错误**：

- 把 `<section>` 当纯样式容器使用：没有标题（heading）的内容分区应该用 `<div>`，`<section>` 语义上代表带主题的文档节
- 用 `<div>` + `onclick` 模拟按钮，丢失键盘聚焦、Enter/Space 触发和屏幕阅读器的按钮角色播报，必须改用原生 `<button>`
- 认为语义化只对 SEO 有益，忽略屏幕阅读器依赖 landmark 地标标签（header/nav/main）进行页面区域跳转
- 在 `<a>` 里嵌套 `<button>` 等交互元素，造成嵌套交互冲突和可访问性树混乱



**口头回答版**：
> 语义化 HTML 是指使用恰当的 HTML 标签表达内容的含义，而不仅仅是呈现效果。 主要收益： - 可访问性：屏幕阅读器依赖语义标签进行导航。 - SEO：搜索引擎更容易理解页面结构。 - 可维护性：代码更易读，结构更清晰。

---

<a id="FB-06-CO-B-015"></a>
### FB-06-CO-B-015：解释 BEM 命名规范，并说明其优缺点。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
解释 BEM 命名规范，并说明其优缺点。。

**参考答案**：

BEM 是 Block-Element-Modifier 的缩写，通过命名约定组织 CSS 类名：
- Block：独立模块，如 `.card`
- Element：块的组成部分，如 `.card__title`
- Modifier：状态或变体，如 `.card--featured`

优点：
- 命名即作用域，降低冲突。
- 无需工具即可实现模块化。

缺点：
- 类名较长。
- 深层嵌套组件表达力有限。

**评分维度**：
- 解释 BEM 三部分（40%）
- 说出优点（30%）
- 说出缺点并给出替代方案（30%）

---

**常见错误**：

- 写出 `.block__element__sub-element` 式的多级嵌套：BEM 规定 Element 只属一层，应平铺为 `.block__sub-element`
- 用 Modifier 表达位置或层级（如 `.card--first`），Modifier 只应表达外观、状态、行为变体
- 同一节点需要复用两个块的关系时乱套 `__` 类，正确做法是 mix：同一节点同时挂 `.block` 与 `.other-block__el`
- 挂着 BEM 类名却仍写后代选择器 `.card .title` 控制样式，失去低特异性和组件边界收益



**口头回答版**：
> BEM 是 Block-Element-Modifier 的缩写，通过命名约定组织 CSS 类名： - Block：独立模块，如 .card - Element：块的组成部分，如 .card__title - Modifier：状态或变体，如 .card--featured 优点： - 命名即作用域，降低冲突。 - 无需工具即可实现模块化。 缺点： - 类名较长。 - 深层嵌套组件表达力有限。

---

<a id="FB-06-CP-B-001"></a>
### FB-06-CP-B-001：CSS 中 `em`、`rem`、`px`、`vw` 有什么区别？如何选择？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
CSS 中 `em`、`rem`、`px`、`vw` 有什么区别？如何选择。

**参考答案**：

| 单位 | 参考基准 | 特点 | 适用场景 |
|------|---------|------|---------|
| `px` | CSS 像素（高 DPR 屏映射为多个物理像素） | 固定不缩放 | 边框、1px 发丝线、阴影 |
| `em` | `font-size` 上相对父元素字号；其他属性上相对自身 `font-size` | 嵌套会累积 | 组件内随上下文等比缩放的间距、内边距 |
| `rem` | 始终相对根元素（`<html>`）字号 | 不受嵌套影响，尊重用户字体偏好 | 字号、间距的主体单位 |
| `vw`/`vh` | 视口宽高的 1% | 随视口实时变化 | 流体排版、全屏区块 |

```css
html { font-size: 16px; }

.title {
  font-size: clamp(1.25rem, 1rem + 1vw, 2rem); /* 流式字号，上下限保护 */
  padding: 1rem;              /* 16px，随根字体缩放 */
  border: 1px solid #ddd;     /* 边框用 px，避免缩放出现亚像素 */
}

.badge {
  font-size: 0.75em;          /* 相对父级字号 */
  padding: 0.2em 0.6em;       /* 内边距随自身字号缩放，比例恒定 */
}
```

选择建议：

1. 字号和间距优先 `rem`：用户调大浏览器默认字号时页面等比放大，可访问性更好。
2. 组件内部希望随父级字号等比缩放的部分（图标按钮内边距、徽章）用 `em`。
3. 边框、分割线用 `px`。
4. 流体排版用 `clamp()` 结合 `vw`，避免纯 `vw` 字号在极端宽度下失控；移动端全屏高度用 `100dvh` 代替 `100vh`，规避 Safari 地址栏收展导致的抖动。



**评分维度**：
- 区分四个单位（50%）
- 给出选择建议（30%）
- 提到 `clamp()` 等现代方案（20%）

---

**常见错误**：

- 用 `px` 写死正文 `font-size`，覆盖用户在浏览器设置中调大的默认字号，损害可访问性
- 误以为 `em` 永远相对父元素：用于 `padding`/`margin` 等属性时 `em` 相对元素自身的 `font-size`
- 多层嵌套使用 `em` 字号导致尺寸层层累积（0.8em × 0.8em 后远小于预期）
- 移动端直接用 `100vh` 做全屏容器，未考虑地址栏收起/展开遮挡内容，应改用 `100dvh`


**口头回答版**：
> | 单位 | 参考基准 | 适用场景 | |------|---------|---------| | px | 物理像素 | 边框、阴影等不需要缩放的场景 | | em | 父元素字体大小 | 需要相对父级缩放的场景 | | rem | 根元素字体大小 | 字体大小、间距，便于整体缩放 | | vw/vh | 视口宽高 | 全屏布局、流体排版 | 选择建议： - 字体和间距优先使用 rem。 - 边框使用 px。 - 响应式布局可结合 clamp() 使用 vw。

---

<a id="FB-06-CO-B-016"></a>
### FB-06-CO-B-016：什么是 CSS 优先级？如何计算？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是 CSS 优先级？如何计算。

**参考答案**：

CSS 优先级（specificity）按**四元组 (a, b, c, d) 逐级比较**：a=内联样式，b=ID 选择器数量，c=类/属性选择器/伪类数量，d=元素/伪元素数量。比较是逐级进行的，不是加权相加——10 个 class（0,10,0）也敌不过 1 个 ID（0,1,0,0 在 b 级胜出）。

完整规则链：

1. **来源与重要度**：作者 `!important` > 作者普通样式 > 用户代理默认样式（`!important` 在读者/用户代理层另有反转规则）；
2. **层叠层 `@layer`**：后声明的 layer 优先级高，且 layer 内普通样式永远赢不了 layer 外的普通样式（无 layer 样式优先于有 layer 的）；
3. **优先级四元组**；
4. **源码顺序**：以上都相同，后声明的覆盖先声明的。

两个现代细节：`:where()` 的优先级恒为 0（适合做可覆盖的基础样式），`:is()` 取其参数列表中最高优先级。继承来的样式优先级最低，直接被选择器命中的规则永远覆盖继承。

工程实践：避免用 ID 写样式、避免 `!important`（它会迫使下一个覆盖者继续加 `!important`，陷入军备竞赛）；用 BEM/utility/scope 化方案把优先级压平，覆盖靠层叠层与顺序而非堆选择器。


**评分维度**：
- 说出优先级计算规则（50%）
- 解释 `!important` 的影响（25%）
- 提到层叠顺序（25%）

---

**常见错误**：

- 把特异性当十进制数相加：认为 11 个类选择器 (0,0,11,0) 能超过 1 个 ID (0,1,0,0)，实际各段位独立比较、永不进位
- 用 `!important` 覆盖第三方样式后，后续维护者只能用更长的 `!important` 链继续覆盖，演变成优先级战争
- 忽略 `:where()` 的零特异性：`:where(#app)` 的权重是 0 而不是 ID 级，按 ID 预期去覆盖会发现不生效
- 忘记内联样式只输给 `!important`，试图用高特异性选择器覆盖 `style` 属性



**口头回答版**：
> CSS 优先级由选择器的特殊性决定，从高到低： 1. 内联样式（1000） 2. ID 选择器（100） 3. 类选择器、属性选择器、伪类（10） 4. 元素选择器、伪元素（1） !important 可以覆盖优先级，但应尽量避免。 当优先级相同时，后声明的规则生效。

---

<a id="FB-06-CD-B-001"></a>
### FB-06-CD-B-001：如何实现一个三栏布局，中间自适应？

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
如何实现一个三栏布局，中间自适应。

**参考答案**：

**方案一：Flexbox**

```css
.layout {
  display: flex;
}
.layout__side {
  width: 200px;
}
.layout__main {
  flex: 1;
}
```

**方案二：Grid**

```css
.layout {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
}
```

Grid 更适合二维布局，Flexbox 更适合一维布局。

**评分维度**：
- 写出 Flexbox 实现（40%）
- 写出 Grid 实现（30%）
- 说明两种方案适用场景（30%）
**常见错误**：

- Flex 方案只写 `flex: 1` 却不给中间栏 `min-width: 0`，当中间内容（长文本、表格、代码块）过宽时会撑破布局而不是收缩
- Grid 方案写成 `grid-template-columns: 200px auto 200px`，`auto` 会被内容撑开，应该用 `1fr` 保证中间栏吃满剩余空间
- 两侧栏在 Flex 方案中忘记设 `flex-shrink: 0`，空间不足时侧栏被压缩变形
- 只会 float + 负 margin 的圣杯/双飞翼写法，提不出 Flex/Grid 现代方案，暴露知识体系停留在 IE 兼容时代


**口头回答版**：
> 方案一：Flexbox （代码示例） 方案二：Grid （代码示例） Grid 更适合二维布局，Flexbox 更适合一维布局。

---

<a id="FB-06-EN-A-001"></a>
### FB-06-EN-A-001：什么是 CSS 工程化？前端项目中为什么需要 CSS 工程化？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是 CSS 工程化？前端项目中为什么需要 CSS 工程化。

**参考答案**：

CSS 工程化是指把样式当作"代码资产"来管理：通过规范、工具链和流程，让 CSS 在多人协作、长期演进的大型项目中保持可预测、可复用、可度量。

大型项目中 CSS 的典型失控点：

1. **全局命名冲突**：CSS 默认全局作用域，多人命名互相覆盖。
2. **特异性战争**：为了覆盖旧样式不断堆叠更长选择器和 `!important`，旧样式越来越不敢删。
3. **死代码膨胀**：页面下线后样式残留，CSS 体积只增不减，无人敢清理。
4. **主题/品牌不一致**：颜色、间距散落各文件硬编码，换肤成本极高。
5. **回归无保障**：改一处样式影响面不可见，缺少 lint、视觉回归测试等质量门禁。

工程化手段全景：

- **规范层**：BEM / ITCSS 命名与分层方法论、团队 CSS 编码规范、Code Review 清单。
- **隔离层**：CSS Modules、Scoped CSS（Vue）、CSS-in-JS、Shadow DOM，从机制上消灭冲突。
- **设计 Token 层**：颜色/间距/字体统一为 token，经 style-dictionary 同步到代码与设计工具。
- **工具链层**：Sass/Less 预处理，PostCSS（autoprefixer、px-to-rem、新语法降级），Tailwind/UnoCSS 原子化。
- **质量层**：stylelint 静态检查、PurgeCSS / Lightning CSS 体积治理、CI 中的 CSS 体积预算与 Lighthouse 回归。
- **度量层**：CSS 体积趋势、未使用样式比例、特异性分布的可观测看板。

```jsonc
// stylelint.config.json —— 质量门禁示例
{
  "extends": ["stylelint-config-standard"],
  "rules": {
    "selector-max-specificity": "0,2,0",
    "declaration-no-important": true,
    "selector-class-pattern": "^[a-z][a-z0-9]*(-[a-z0-9]+)*$"
  }
}
```



**评分维度**：
- 定义 CSS 工程化（30%）
- 列举痛点（40%）
- 列举工程化手段（30%）

---

**常见错误**：

- 把 CSS 工程化等同于"上 Sass/Less"：预处理器只解决编写效率，不解决命名冲突、死代码和优先级治理
- 引入 CSS Modules 后仍保留大量全局样式且不做边界划分，局部/全局混用导致覆盖关系失控
- 只靠口头规范不配 stylelint 等自动检查，规范在赶工期时首先被放弃
- 没有死代码清理机制，CSS 体积随业务迭代单调增长


**口头回答版**：
> CSS 工程化是指建立一套可预测、可复用、可度量的样式生产体系，解决大型项目中的样式管理问题。 需要工程化的原因： - 全局命名冲突 - 选择器优先级战争 - 样式冗余与包体积膨胀 - 主题切换困难 - 响应式逻辑分散 - 可访问性合规要求 工程化手段包括：BEM、ITCSS、CSS Modules、CSS-in-JS、Atomic CSS、Design Token、Stylelint 等。

---

<a id="FB-06-SC-A-002"></a>
### FB-06-SC-A-002：解释一下容器查询（Container Query）及其使用场景。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释一下容器查询（Container Query）及其使用场景。。

**参考答案**：

容器查询（Container Query）让组件根据自身**所在容器**的尺寸而非整个视口调整样式，解决了媒体查询"组件在不同位置需要不同布局，但断点只能按页面宽度一刀切"的问题。

核心用法分两步：先在容器上声明 containment context，再用 `@container` 写查询规则：

```css
.card-wrapper {
  container-type: inline-size;  /* 建立以 inline 尺寸为查询基准的容器 */
  container-name: card;         /* 可选：命名容器，多层嵌套时指定查询对象 */
}

.card {
  display: flex;
  flex-direction: column;
}

@container card (min-width: 400px) {
  .card {
    flex-direction: row;        /* 容器够宽时横向排列 */
  }
}
```

注意点：

- `container-type: inline-size` 只按 inline 轴（通常即宽度）查询；`size` 可同时查宽高，但会施加尺寸 containment，要求容器尺寸不依赖内容。
- 容器查询的样式作用于容器的**后代**，不能改变容器自身。
- 还有容器查询单位 `cqw`/`cqi` 等，可让字号、间距随容器宽度缩放。
- 与媒体查询的分工：媒体查询回答"页面多宽"，容器查询回答"这块地方多宽"；组件库、仪表盘卡片、侧边栏优先容器查询，整页级布局（导航栏、页脚）仍用媒体查询。2023 年起主流浏览器均已支持，旧环境可用 `@supports` 渐进增强。



**评分维度**：
- 解释容器查询原理（40%）
- 写出基本语法（30%）
- 给出使用场景（30%）

---

**常见错误**：

- 在容器自身上写 `@container` 规则试图改变容器本身——命中后样式只能作用于容器的后代元素
- 忘记声明 `container-type`，`@container` 规则找不到 containment context 而静默失效
- 用 `container-type: size` 后容器没有显式高度，尺寸 containment 使容器塌陷为 0 高
- 把本应跟随视口的页面级布局（如整页导航）也用容器查询实现，丢失与视口联动的语义


**口头回答版**：
> 容器查询允许组件根据其所在容器的大小调整样式，而不是基于整个视口。 （代码示例） 使用场景： - 同一个组件在不同布局中表现不同。 - 侧边栏、网格项等局部容器需要响应式。 - 组件库中需要组件级响应式能力。

---

<a id="FB-06-CO-A-007"></a>
### FB-06-CO-A-007：如何减少 CSS 引起的重排和重绘？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
如何减少 CSS 引起的重排和重绘。

**参考答案**：

减少重排：
- 避免频繁读写会触发布局的属性（width、height、top、margin）。
- 批量修改样式时，先读取再写入，或使用 `requestAnimationFrame`。
- 使用 `transform` 和 `opacity` 做动画。

减少重绘：
- 避免频繁修改颜色、背景等外观属性。
- 使用 `will-change` 提示浏览器优化（慎用）。
- 提升独立渲染层，减少整体重绘范围。

**评分维度**：
- 区分重排和重绘（30%）
- 说出减少重排的方法（40%）
- 说出减少重绘的方法（30%）

---

**常见错误**：

- 在循环里交替读写：每轮先读 `offsetHeight` 再改 `style`，每次都触发强制同步布局（layout thrashing），应把读和写拆成两个阶段
- 误以为切换 `visibility: hidden` 零成本：它不触发重排但仍触发重绘，真正只走合成线程的是 `transform` 和 `opacity`
- 给页面上大量元素常驻 `will-change: transform`，造成合成层爆炸、GPU 内存飙升，低端机反而更卡
- 用 `display: none` ↔ `block` 做显隐动画，每次切换都触发完整重排，应改用 `transform`/`opacity` 过渡



**口头回答版**：
> 减少重排： - 避免频繁读写会触发布局的属性（width、height、top、margin）。 - 批量修改样式时，先读取再写入，或使用 requestAnimationFrame。 - 使用 transform 和 opacity 做动画。 减少重绘： - 避免频繁修改颜色、背景等外观属性。

---

<a id="FB-06-CO-A-008"></a>
### FB-06-CO-A-008：Design Token 是什么？为什么现代设计系统需要它？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：06 HTML/CSS
**标签**：position、Flexbox、BFC、CSS 变量、BEM
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
Design Token 是什么？为什么现代设计系统需要它。

**参考答案**：

Design Token 是设计系统中的最小原子，如颜色、字体、间距、圆角等，以代码可消费的形式存在。

为什么需要：
- 统一设计与开发之间的语言。
- 支持主题切换（浅色/深色/多品牌）。
- 避免硬编码，减少样式冗余。
- 便于工具链集成（Figma、Storybook、代码）。

Token 通常分层：
- 原始 Token：`--color-blue-500`
- 语义 Token：`--color-brand-primary`
- 组件 Token：`--button-bg-primary`

**评分维度**：
- 解释 Design Token 概念（30%）
- 说明其价值（40%）
- 说明 Token 分层（30%）
**常见错误**：

- 组件代码里直接写死 `#1890ff` 等基础色值而不引用语义 token，换肤或暗黑模式时只能全局搜替
- 只有一层扁平 token（直接定义 `--button-bg`，没有"基础色板 → 语义色"分层），新增主题时要逐个组件 token 重定义，无法批量派生
- Token 只停留在设计稿 JSON 里，缺少 style-dictionary 之类的构建同步，设计与代码很快漂移
- 把组件内部实现细节（如某处阴影偏移量）也提为全局 token，token 数量爆炸，失去抽象价值


**口头回答版**：
> Design Token 是设计系统中的最小原子，如颜色、字体、间距、圆角等，以代码可消费的形式存在。 为什么需要： - 统一设计与开发之间的语言。 - 支持主题切换（浅色/深色/多品牌）。 - 避免硬编码，减少样式冗余。












