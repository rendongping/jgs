# HTML/CSS 生成批次 gen-htmlcss-2（占位序号 901-925）

> 本文件为生成批次碎片，汇合进 `by-domain/06-html-css.md` 由统一脚本完成。
> 配比：难度 B 15 + A 10；题型 CO 12 / CA 8 / SC 5。
> 主题范围：CSS 布局（Flex/Grid）、BFC 与 IFC、层叠与优先级、选择器进阶、动画与过渡、响应式方案、容器查询、:has()、视图过渡 View Transitions。

---

<a id="FB-06-CO-B-901"></a>
### FB-06-CO-B-901：Flex 布局中 flex: 1、flex: auto、flex: 0 0 auto 有什么区别？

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
- [FB-06-CO-B-007 什么是 Flexbox？常用属性有哪些？](../../by-domain/06-html-css.md#FB-06-CO-B-007)
- [FB-06-CA-A-919 flex 子项文本溢出分析](#FB-06-CA-A-919)

**参考资源**：
- [MDN - flex](https://developer.mozilla.org/zh-CN/docs/Web/CSS/flex)
- [CSS 规范 - flex 简写](https://www.w3.org/TR/css-flexbox-1/#flex-property)

**口头回答版**：
> flex 是 grow、shrink、basis 三属性简写。flex: 1 等价 1 1 0%，basis 为 0%，项目从 0 开始按比例分空间，适合严格等分；flex: auto 等价 1 1 auto，先按内容定基础尺寸再分剩余空间；默认 0 0 auto 表示不放不缩按内容定宽。关键陷阱是单值简写会把 basis 重置为 0% 而不是 auto。

---

<a id="FB-06-CO-B-902"></a>
### FB-06-CO-B-902：Grid 布局中 auto-fill 和 auto-fit 有什么区别？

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
- [FB-06-CO-B-008 什么是 CSS Grid？和 Flexbox 有什么区别？](../../by-domain/06-html-css.md#FB-06-CO-B-008)
- [FB-06-SC-B-914 设计响应式卡片列表](#FB-06-SC-B-914)

**参考资源**：
- [MDN - repeat()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/repeat)
- [CSS Tricks - auto-fill vs auto-fit](https://css-tricks.com/auto-sizing-columns-css-grid-auto-fill-vs-auto-fit/)

**口头回答版**：
> auto-fill 和 auto-fit 都让浏览器按容器宽度自动算列数，区别在空轨道：auto-fill 保留空轨道，项目不拉伸，右侧留白；auto-fit 折叠空轨道，已有项目被拉伸占满整行。卡片墙要占满用 auto-fit 加 minmax(200px, 1fr)，固定尺寸左对齐列表用 auto-fill。

---

<a id="FB-06-CO-B-903"></a>
### FB-06-CO-B-903：什么是 IFC（行内格式化上下文）？为什么 vertical-align 经常"不生效"？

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
- [FB-06-CO-B-011 什么是 BFC？如何创建 BFC？](../../by-domain/06-html-css.md#FB-06-CO-B-011)
- [FB-06-CO-P-001 深入解析 CSS 视觉格式化模型](../../by-domain/06-html-css.md#FB-06-CO-P-001)

**参考资源**：
- [MDN - vertical-align](https://developer.mozilla.org/zh-CN/docs/Web/CSS/vertical-align)
- [MDN - 视觉格式化模型](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Visual_formatting_model)

**口头回答版**：
> IFC 是行内级盒子的布局环境：行内盒水平排列、折行，每行形成行盒，行内盒默认按基线对齐。vertical-align 只对行内级盒和表格单元格生效，作用是盒在行盒内的对齐，所以给块级元素设置无效。图片底部空隙是因为 img 默认基线对齐，基线下要为字母降部预留空间，可用 display: block 或 vertical-align: middle 消除。

---

<a id="FB-06-CO-B-904"></a>
### FB-06-CO-B-904：伪类和伪元素有什么区别？请各举三个例子。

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
- [FB-06-CO-B-003 CSS 选择器有哪些类型？优先级如何计算？](../../by-domain/06-html-css.md#FB-06-CO-B-003)
- [FB-06-CO-B-908 :has() 伪类的基本用法](#FB-06-CO-B-908)

**参考资源**：
- [MDN - 伪类](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Pseudo-classes)
- [MDN - 伪元素](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Pseudo-elements)

**口头回答版**：
> 伪类选中处于某种状态的已存在元素，单冒号，如 :hover、:nth-child、:checked；伪元素创建文档树中不存在的虚拟部分，双冒号，如 ::before、::first-letter、::placeholder。一句话记忆：伪类贴状态标签，伪元素无中生有造盒子。注意 ::before/::after 必须有 content 才渲染，且伪元素不在 DOM 树中无法绑事件。

---

<a id="FB-06-CO-B-905"></a>
### FB-06-CO-B-905：animation 的常用子属性有哪些？animation-fill-mode 各取值分别解决什么问题？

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
- [FB-06-CO-B-013 transition 和 animation 有什么区别？](../../by-domain/06-html-css.md#FB-06-CO-B-013)
- [FB-06-SC-B-915 实现列表项交错入场动画](#FB-06-SC-B-915)

**参考资源**：
- [MDN - animation-fill-mode](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation-fill-mode)
- [MDN - animation](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation)

**口头回答版**：
> animation 简写含 name、duration、timing-function、delay、iteration-count、direction、fill-mode、play-state。fill-mode 控制动画未播放时段的样式：none 前后都用原样式导致闪回；forwards 结束后定格末帧；backwards 延迟期间先应用首帧；both 两者兼有，是入场动画的稳妥默认值。注意关键帧首尾要把涉及的属性写全，否则没写的属性会回弹。

---

<a id="FB-06-CO-B-906"></a>
### FB-06-CO-B-906：clamp()、min()、max() 有什么作用？如何用 clamp() 实现流体排版？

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
- [FB-06-CP-B-001 CSS 中 em、rem、px、vw 有什么区别？](../../by-domain/06-html-css.md#FB-06-CP-B-001)
- [FB-06-CO-B-907 移动端 100vh 问题与 dvh/svh/lvh](#FB-06-CO-B-907)

**参考资源**：
- [MDN - clamp()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/clamp)
- [web.dev - min/max/clamp](https://web.dev/articles/min-max-clamp)

**口头回答版**：
> min 取小、max 取大、clamp 把首选值钳制在上下限之间，等价 max(MIN, min(首选, MAX))。流体排版写法：font-size: clamp(1.5rem, 1rem + 2vw, 3rem)。相比纯 vw 它有上下限不会失控，相比媒体查询阶梯它连续平滑；首选值用 rem + vw 混合基准，还能响应用户放大浏览器字体。

---

<a id="FB-06-CO-B-907"></a>
### FB-06-CO-B-907：移动端 100vh 有什么问题？dvh/svh/lvh 分别是什么？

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
- [FB-06-CO-B-019 meta viewport 有哪些常见属性及作用？](../../by-domain/06-html-css.md#FB-06-CO-B-019)
- [FB-06-CO-B-906 clamp()、min()、max() 与流体排版](#FB-06-CO-B-906)

**参考资源**：
- [web.dev - The large, small, and dynamic viewport units](https://web.dev/articles/viewport-units)
- [MDN - CSS length units（视口单位）](https://developer.mozilla.org/zh-CN/docs/Web/CSS/length)

**口头回答版**：
> 100vh 按工具栏收起后的大视口计算，移动端工具栏展开时容器底部被遮挡。新单位里 svh 是工具栏全开的最小可见高度，lvh 是全收起的最大高度（等于旧 vh），dvh 是当前实际可见高度会动态变化。全屏页推荐 height: 100vh 兜底加 100dvh 覆盖；怕滚动抖动用 svh；刘海屏另配 env(safe-area-inset-bottom)。

---

<a id="FB-06-CO-B-908"></a>
### FB-06-CO-B-908：:has() 伪类的基本用法和语法限制有哪些？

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
- [FB-06-CO-A-012 CSS 的 :is()、:where()、:has() 伪类有什么作用？](../../by-domain/06-html-css.md#FB-06-CO-A-012)
- [FB-06-SC-A-923 用 :has() 实现纯 CSS 表单校验反馈](#FB-06-SC-A-923)

**参考资源**：
- [MDN - :has()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:has)
- [web.dev - :has() the family selector](https://web.dev/articles/has)

**口头回答版**：
> :has() 是关系型伪类，A:has(B) 选中后代或指定关系中存在 B 的 A，参数是支持 >、+、~ 的相对选择器。典型无 JS 案例：卡片有图换横向布局、表单项含 :invalid 输入时高亮、含 checked 复选框的菜单展开。限制：不能嵌套 :has()、不能包含伪元素；特异性取参数中最高者；旧浏览器用 @supports selector() 兜底。

---

<a id="FB-06-CO-B-909"></a>
### FB-06-CO-B-909：什么是视图过渡（View Transitions）？document.startViewTransition 的基本用法是什么？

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
- [FB-06-CA-A-921 View Transitions 代码分析](#FB-06-CA-A-921)
- [FB-06-SC-A-924 SPA 共享元素过渡方案](#FB-06-SC-A-924)

**参考资源**：
- [MDN - View Transitions API](https://developer.mozilla.org/zh-CN/docs/Web/API/View_Transitions_API)
- [Chrome 开发者博客 - View Transitions](https://developer.chrome.com/docs/web-platform/view-transitions)

**口头回答版**：
> View Transitions 让浏览器自动对 DOM 状态切换前后截图并播放过渡，省去手写 FLIP。用法是把 DOM 更新包进 document.startViewTransition 的回调；CSS 用 view-transition-name 把元素提升为独立过渡图层，两个状态同名的元素自动做位置尺寸变形；::view-transition-old/new 伪元素可自定义动画。name 必须唯一，不支持的浏览器要特性检测降级。

---

<a id="FB-06-CA-B-910"></a>
### FB-06-CA-B-910：计算下面 flex 布局中各项目的最终宽度。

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
- [FB-06-CO-B-901 flex: 1、flex: auto、flex: 0 0 auto 的区别](#FB-06-CO-B-901)
- [FB-06-CO-B-007 什么是 Flexbox？常用属性有哪些？](../../by-domain/06-html-css.md#FB-06-CO-B-007)

**参考资源**：
- [MDN - 控制弹性子元素在主轴上的比例](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_flexible_box_layout/Controlling_ratios_of_flex_items_along_the_main_axis)

**口头回答版**：
> 溢出 200px。收缩权重是 shrink 乘 basis：A 权重 300，B 权重 1200，总 1500。A 收缩 200 乘 300/1500 等于 40，最终 260px；B 收缩 160，最终 240px。核心考点是权重必须乘 basis，不能只看 shrink 系数；另外收缩到 min-width 会冻结，剩余溢出转嫁给其他项目。

---

<a id="FB-06-CA-B-911"></a>
### FB-06-CA-B-911：计算下面选择器的优先级，并判断最终颜色。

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
- [FB-06-CA-A-002 分析下面选择器的优先级](../../by-domain/06-html-css.md#FB-06-CA-A-002)
- [FB-06-CO-B-003 CSS 选择器有哪些类型？优先级如何计算？](../../by-domain/06-html-css.md#FB-06-CO-B-003)

**参考资源**：
- [MDN - Specificity（伪类特异性规则）](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Specificity)
- [MDN - :where()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:where)

**口头回答版**：
> 规则1是 0,1,1；规则2里 :where() 特异性恒为 0，也是 0,1,1；规则3的 :is() 取参数中最高的 #home，加 a 得 1,0,1；规则4的 :not() 参数计入，body 加 :not(.sidebar) 加 a.link 得 0,2,2。规则3有一个 ID 级权重胜出，最终绿色。考点是 :is/:has 取参数最高特异性、:where 恒为零，且 :is() 的匹配和特异性计算是分离的。

---

<a id="FB-06-CA-B-912"></a>
### FB-06-CA-B-912：分析下面手风琴展开动画为什么不生效，并给出修复方案。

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
- `display: none` 的元素如何做出淡入过渡？（引出 `transition-behavior: allow-discrete` 与 `@starting-style`，见 FB-06-CO-A-917）
- `grid-template-rows: 0fr → 1fr` 方案为什么需要内层包一个 `min-height: 0` 的容器？

**相关题目**：
- [FB-06-CO-B-013 transition 和 animation 有什么区别？](../../by-domain/06-html-css.md#FB-06-CO-B-013)
- [FB-06-CO-A-917 可动画属性与离散属性动画](#FB-06-CO-A-917)

**参考资源**：
- [MDN - interpolate-size](https://developer.mozilla.org/en-US/docs/Web/CSS/interpolate-size)
- [CSS Tricks - Using CSS Transitions on Auto Dimensions](https://css-tricks.com/using-css-transitions-auto-dimensions/)

**口头回答版**：
> 根因是 transition 只能在可计算数值间插值，height 从 0 到 auto 的 auto 是关键字没有中间帧，于是直接跳变。修复：一、max-height 上限法，但上限虚高会导致动画节奏失真；二、现代方案 interpolate-size: allow-keywords，开了原代码直接能过渡；三、grid-template-rows 从 0fr 到 1fr 加内层 overflow hidden，兼容好且无失真；四、JS 量 scrollHeight 再过渡。

---

<a id="FB-06-CA-B-913"></a>
### FB-06-CA-B-913：分析下面容器查询为什么始终不生效。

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
- [FB-06-SC-A-002 解释一下容器查询（Container Query）及其使用场景](../../by-domain/06-html-css.md#FB-06-SC-A-002)
- [FB-06-SC-A-925 组件库卡片的容器查询自适应方案](#FB-06-SC-A-925)

**参考资源**：
- [MDN - CSS container queries](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_containment/Container_queries)
- [web.dev - Container queries](https://web.dev/articles/cq-stable)

**口头回答版**：
> 根因是 container-type 声明在 card 上让它自己成为容器，但 @container 查询的是目标元素祖先链上最近的容器，元素不能查询自己。修复是把 container-type: inline-size 移到 card-wrapper 上，@container 里选中容器内的 .card。另外两个坑：inline-size 容器宽度要靠外部布局提供否则会坍缩；@container 里的选择器必须选容器的后代。

---

<a id="FB-06-SC-B-914"></a>
### FB-06-SC-B-914：设计一个响应式卡片列表：一行 1~4 列自适应，无需媒体查询。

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
- [FB-06-CO-B-902 Grid 中 auto-fill 和 auto-fit 的区别](#FB-06-CO-B-902)
- [FB-06-CO-B-008 什么是 CSS Grid？和 Flexbox 有什么区别？](../../by-domain/06-html-css.md#FB-06-CO-B-008)

**参考资源**：
- [MDN - auto-fit 与 auto-fill](https://developer.mozilla.org/zh-CN/docs/Web/CSS/repeat)
- [web.dev - Responsive grid without media queries](https://web.dev/patterns/layout/card-grid)

**口头回答版**：
> 用 grid-template-columns: repeat(auto-fit, minmax(240px, 1fr))，浏览器按容器宽度自动算列数，auto-fit 折叠空轨道让卡片拉伸均分，列数 1 到 N 自然变化，无需媒体查询。auto-fit 保证最后一行与上面行等宽；想左对齐不拉伸就换 auto-fill。健壮性细节：最小值写 min(240px, 100%)，防止容器比 240px 窄时卡片溢出。

---

<a id="FB-06-SC-B-915"></a>
### FB-06-SC-B-915：实现一个列表项交错入场（stagger）动画。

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
- [FB-06-CO-B-905 animation 子属性与 animation-fill-mode](#FB-06-CO-B-905)
- [FB-06-CO-A-918 prefers-reduced-motion 等用户偏好媒体特性](#FB-06-CO-A-918)

**参考资源**：
- [MDN - animation-delay](https://developer.mozilla.org/zh-CN/docs/Web/CSS/animation-delay)
- [MDN - prefers-reduced-motion](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-reduced-motion)

**口头回答版**：
> 所有列表项共用 rise-in 关键帧，用 animation-delay: calc(var(--i) * 60ms) 按序号递增延迟实现交错，序号由内联 style 或 :nth-child 提供。必须加 fill-mode: both，否则延迟期间元素先闪现再跳回。可访问性上用 @media (prefers-reduced-motion: reduce) 关掉动画。关键帧只用 transform 和 opacity，避免重排。

---

<a id="FB-06-CO-A-916"></a>
### FB-06-CO-A-916：Grid 的隐式网格是什么？grid-auto-flow 与 grid-auto-columns/rows 如何控制溢出项目？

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
- [FB-06-CO-B-008 什么是 CSS Grid？和 Flexbox 有什么区别？](../../by-domain/06-html-css.md#FB-06-CO-B-008)
- [FB-06-CO-B-902 Grid 中 auto-fill 和 auto-fit 的区别](#FB-06-CO-B-902)

**参考资源**：
- [MDN - grid-auto-flow](https://developer.mozilla.org/zh-CN/docs/Web/CSS/grid-auto-flow)
- [MDN - 网格布局中的自动放置](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_grid_layout/Auto-placement_in_grid_layout)

**口头回答版**：
> 超出显式轨道的项目由浏览器自动生成隐式轨道安置，grid-auto-flow 控制方向：row 默认往下加行，column 往右加列，dense 修饰符回填空洞但会导致视觉顺序与 DOM 顺序错位、有损可访问性。隐式轨道尺寸默认 auto，用 grid-auto-rows/columns 控制，比如 grid-auto-rows: minmax(120px, auto)。常见坑是忘了隐式行是 auto 导致行高不一致。

---

<a id="FB-06-CO-A-917"></a>
### FB-06-CO-A-917：什么是离散属性动画？如何用 transition-behavior 与 @starting-style 实现 display: none 的淡入淡出？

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
- [FB-06-CA-B-912 height auto 过渡为什么不生效](#FB-06-CA-B-912)
- [FB-06-CO-B-013 transition 和 animation 有什么区别？](../../by-domain/06-html-css.md#FB-06-CO-B-013)

**参考资源**：
- [MDN - transition-behavior](https://developer.mozilla.org/en-US/docs/Web/CSS/transition-behavior)
- [MDN - @starting-style](https://developer.mozilla.org/en-US/docs/Web/CSS/@starting-style)

**口头回答版**：
> CSS 属性分可插值、离散、不可动画三类，display 是离散属性，传统上直接跳变。transition 里写 display 0.3s allow-discrete 后，display 在过渡进度 50% 处翻转，opacity 有机会播完；@starting-style 补进入场从 none 变可见时缺失的起始帧。组合起来一行不用 JS 就能做 display 元素的淡入淡出，老浏览器退化为瞬间显隐，是渐进增强。

---

<a id="FB-06-CO-A-918"></a>
### FB-06-CO-A-918：prefers-reduced-motion、prefers-color-scheme 等用户偏好媒体特性有哪些？动画场景如何正确响应？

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
- [FB-06-SC-B-915 实现列表项交错入场动画](#FB-06-SC-B-915)
- [FB-06-CO-B-009 什么是媒体查询？](../../by-domain/06-html-css.md#FB-06-CO-B-009)

**参考资源**：
- [MDN - prefers-reduced-motion](https://developer.mozilla.org/zh-CN/docs/Web/CSS/@media/prefers-reduced-motion)
- [web.dev - prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion)

**口头回答版**：
> 常用偏好特性有 prefers-reduced-motion、prefers-color-scheme、prefers-contrast、prefers-reduced-transparency、forced-colors 等。响应 reduced-motion 的原则是减弱而非剥夺：大位移、视差、自动轮播停掉，但保留透明度这类原地状态反馈；CSS 里分级覆盖动画，JS 侧用 matchMedia 监听 change 同步控制轮播和 Lottie；scroll-behavior、autoplay、View Transitions 也要一并处理。

---

<a id="FB-06-CA-A-919"></a>
### FB-06-CA-A-919：分析下面 flex 子项为什么溢出容器，并给出修复方案。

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
- [FB-06-CO-B-901 flex: 1、flex: auto、flex: 0 0 auto 的区别](#FB-06-CO-B-901)
- [FB-06-CO-A-015 如何实现单行文本溢出省略与多行溢出省略？](../../by-domain/06-html-css.md#FB-06-CO-A-015)

**参考资源**：
- [MDN - flex 项目的 min-width](https://developer.mozilla.org/zh-CN/docs/Web/CSS/min-width#flex_项目)
- [CSS 规范 - flex items 自动最小尺寸](https://www.w3.org/TR/css-flexbox-1/#min-size-auto)

**口头回答版**：
> 根因是 flex 项目主轴方向 min-width 默认 auto，收缩下限是内容最小尺寸，无空格长单词的 min-content 就是整个单词，项目拒绝继续收缩于是撑破容器。修复是 min-width: 0 解除限制，再配 overflow: hidden、text-overflow: ellipsis、white-space: nowrap 三件套做截断省略。Grid 里同类问题用 minmax(0, 1fr)。

---

<a id="FB-06-CA-A-920"></a>
### FB-06-CA-A-920：分析下面 position: sticky 为什么不生效。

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
- [FB-06-CO-B-006 position 有哪些值？它们之间有什么区别？](../../by-domain/06-html-css.md#FB-06-CO-B-006)
- [FB-06-CO-B-011 什么是 BFC？如何创建 BFC？](../../by-domain/06-html-css.md#FB-06-CO-B-011)

**参考资源**：
- [MDN - position: sticky](https://developer.mozilla.org/zh-CN/docs/Web/CSS/position#粘性定位)
- [web.dev - position: sticky](https://web.dev/articles/sticky-headers)

**口头回答版**：
> 本题根因是 .page 的 overflow: hidden 劫持了 sticky 的滚动上下文，标题相对一个不滚动的祖先判定阈值，永不吸顶；修复是改用 display: flow-root，让 .scroll-area 成为唯一滚动容器。另外 sticky 必须设 top 等阈值否则退化为 relative，粘性范围也被限制在父元素盒内。排查清单：没设阈值、祖先 overflow 非 visible、父元素无粘性行程。

---

<a id="FB-06-CA-A-921"></a>
### FB-06-CA-A-921：分析下面 View Transitions 代码为什么没有过渡效果。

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
- [FB-06-CO-B-909 什么是视图过渡（View Transitions）？](#FB-06-CO-B-909)
- [FB-06-SC-A-924 SPA 共享元素过渡方案](#FB-06-SC-A-924)

**参考资源**：
- [MDN - ViewTransition](https://developer.mozilla.org/en-US/docs/Web/API/ViewTransition)
- [Chrome 开发者博客 - View Transitions for SPA](https://developer.chrome.com/docs/web-platform/view-transitions)

**口头回答版**：
> 三个问题：一、回调里只改 src，新图未加载完成时浏览器就截图，过渡失败，要先 new Image 加 await decode 预加载；二、没做特性检测，不支持的浏览器直接报错连换图都挂掉；三、没监听 transition.ready，过渡被跳过时无法排查。修复后配合 ::view-transition-old/new 自定义交叉淡化。另外 name 必须全局唯一，冲突会被静默跳过。

---

<a id="FB-06-CA-A-922"></a>
### FB-06-CA-A-922：分析下面 :has() 选择器的匹配结果。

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
- [FB-06-CO-B-908 :has() 伪类的基本用法和语法限制](#FB-06-CO-B-908)
- [FB-06-SC-A-923 用 :has() 实现纯 CSS 表单校验反馈](#FB-06-SC-A-923)

**参考资源**：
- [MDN - :has()](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:has)
- [MDN - 后续兄弟组合器](https://developer.mozilla.org/zh-CN/docs/Web/CSS/Subsequent-sibling_combinator)

**口头回答版**：
> A 命中 featured 的前一个兄弟"甲"；B 条件成立后命中列表内全部四个 item 加粗；C 的 ~ 只向后匹配，甲乙丙命中、丁没有；D 条件成立命中 list 本身变灰底。四条里 C 最可疑：开发者本意应是"除最后一项外加分隔线"，用 .item:not(:last-child) 加 border-bottom 更直接，:has(~ .item) 语义绕、性能差，属于结果碰巧对但实现不可取。

---

<a id="FB-06-SC-A-923"></a>
### FB-06-SC-A-923：用 :has() 实现一个零 JS 的表单校验反馈样式方案。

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
- [FB-06-CO-B-908 :has() 伪类的基本用法和语法限制](#FB-06-CO-B-908)
- [FB-06-CA-A-922 :has() 选择器匹配结果分析](#FB-06-CA-A-922)

**参考资源**：
- [MDN - :user-invalid](https://developer.mozilla.org/zh-CN/docs/Web/CSS/:user-invalid)
- [web.dev - :has() 表单用例](https://web.dev/articles/has)

**口头回答版**：
> 结构上用 HTML5 约束属性承担校验；样式上用 .field:has(input:user-invalid) 把非法状态级联到整组标红并显示错误提示，.form:has(:invalid) 控制提交按钮置灰。核心考点是用 :user-invalid 而不是 :invalid——后者页面加载就对空必填项成立，用户没输入就满屏报错；旧浏览器用 @supports 或 :not(:placeholder-shown) 兜底。边界：跨字段校验和阻止提交仍需 JS。

---

<a id="FB-06-SC-A-924"></a>
### FB-06-SC-A-924：在 SPA 中实现"列表图 → 详情大图"的共享元素过渡。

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
- [FB-06-CO-B-909 什么是视图过渡（View Transitions）？](#FB-06-CO-B-909)
- [FB-06-CA-A-921 View Transitions 代码分析](#FB-06-CA-A-921)

**参考资源**：
- [Chrome 开发者博客 - View Transitions for SPA](https://developer.chrome.com/docs/web-platform/view-transitions)
- [MDN - View Transitions API](https://developer.mozilla.org/zh-CN/docs/Web/API/View_Transitions_API)

**口头回答版**：
> 利用两个状态间同名 view-transition-name 的元素自动做位置尺寸补间。要点：点击时只给被点缩略图动态命名 active-photo，startViewTransition 回调里完成路由跳转并给详情大图命同名，框架侧要确保回调返回时 DOM 已 flush；过渡结束清理 name。坑：name 静态批量命名会冲突失效、回调必须包住真实 DOM 提交、详情图要预加载、不支持 API 或 reduce-motion 时降级为普通跳转。

---

<a id="FB-06-SC-A-925"></a>
### FB-06-SC-A-925：为组件库设计一个"卡片组件"：同一组件在侧边栏窄列与主区域宽列中自动切换布局，使用容器查询实现。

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
- 把 `container-type: inline-size` 直接加在 `.article-card` 自己身上并查询自身——元素不能查询自己（同 FB-06-CA-B-913 的坑）

**延伸追问**：
- 如果组件还要根据容器**宽度档位**切换字体大小，除了断点还有什么更平滑的方式？（容器查询单位 `cqi`：`font-size: clamp(14px, 4cqi, 18px)`）
- 容器查询与 CSS 样式查询（`@container style(--variant: compact)`）结合，能给组件库带来什么 API 设计空间？

**相关题目**：
- [FB-06-CA-B-913 容器查询不生效分析](#FB-06-CA-B-913)
- [FB-06-SC-A-002 解释一下容器查询（Container Query）及其使用场景](../../by-domain/06-html-css.md#FB-06-SC-A-002)

**参考资源**：
- [MDN - CSS container queries](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_containment/Container_queries)
- [web.dev - Container queries 落地指南](https://web.dev/articles/cq-stable)

**口头回答版**：
> 用容器查询：组件自带一个 container-type: inline-size 且命名 article-card 的包裹层，默认样式是窄竖排，@container article-card (min-width: 480px) 时切横排。三个关键决策：容器层由组件库交付而非业务方手写；必须命名容器，否则业务页面外层的匿名容器会被最近祖先规则误命中；容器宽度要靠外部布局提供防止坍缩。旧浏览器用 @supports 降级为固定竖排。
