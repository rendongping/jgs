# 批次：gen-htmlcss-1（HTML/CSS 新增 25 题）

> 主题范围：HTML 语义化、表单与校验、媒体元素、SEO 与 meta 体系、无障碍属性（aria/role）、script/css 加载与阻塞。
> 配比：难度 B 15 + A 10；题型 CO 15 / SC 5 / CA 5。占位序号按题型+难度分组从 901 递增。

<a id="FB-06-CO-B-901"></a>
### FB-06-CO-B-901：`<section>`、`<article>`、`<div>` 有什么区别？各自的使用场景是什么？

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

<a id="FB-06-CO-B-902"></a>
### FB-06-CO-B-902：为什么应该用 `<button>` 而不是 `<div>` 模拟按钮？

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

<a id="FB-06-CO-B-903"></a>
### FB-06-CO-B-903：`<label>` 与表单控件有哪几种关联方式？为什么必须关联？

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
- [FB-06-CO-B-904 HTML5 原生表单校验有哪些属性？浏览器何时触发校验？](#FB-06-CO-B-904)
- [level-01-foundation/F07-a11y/03-面试题.md](../../level-01-foundation/F07-a11y/03-面试题.md)

**参考资源**：
- [MDN - label](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/label)

**口头回答版**：
> label 与控件有两种主要关联方式：显式关联用 for 指向控件的 id，隐式关联把控件包在 label 里面；没有可见文字的场景可以用 aria-label 或 aria-labelledby 兜底。必须关联的原因是：读屏软件靠 label 播报字段含义，而且关联后点击 label 文字就能聚焦控件，点击面积更大。placeholder 不能替代 label，因为输入后就消失了。

---

<a id="FB-06-CO-B-904"></a>
### FB-06-CO-B-904：HTML5 原生表单校验有哪些属性？浏览器何时触发校验？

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
- [FB-06-CO-B-903 `<label>` 与表单控件有哪几种关联方式？为什么必须关联？](#FB-06-CO-B-903)
- [level-01-foundation/F06-html-css/03-面试题.md](../../level-01-foundation/F06-html-css/03-面试题.md)

**参考资源**：
- [MDN - 表单数据校验](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Extensions/Forms/Form_validation)

**口头回答版**：
> HTML5 原生校验包括 required、type 等于 email 和 number 的内建格式、pattern 正则、minlength/maxlength、min/max/step。默认在表单提交时触发整表校验，发现无效字段会阻止提交、弹出气泡并聚焦到第一个错误字段。两个关键细节：pattern 是整体匹配不用加首尾锚点；空值且非 required 时格式校验直接放行。原生校验只是体验层，服务端必须二次校验。

---

<a id="FB-06-CO-B-905"></a>
### FB-06-CO-B-905：`<video>` 和 `<audio>` 有哪些常用属性？autoplay 有什么限制？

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
- [FB-06-CO-A-905 为什么 Chrome 中直接给 video.src 赋 m3u8 播不了？HLS 与 MSE 的原理是什么？](#FB-06-CO-A-905)
- [level-01-foundation/F06-html-css/03-面试题.md](../../level-01-foundation/F06-html-css/03-面试题.md)

**参考资源**：
- [MDN - video](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/video)
- [MDN - 自动播放指南](https://developer.mozilla.org/zh-CN/docs/Web/Media/Guides/Autoplay)

**口头回答版**：
> 常用属性有 src 或 source 子元素、controls、autoplay、muted、loop、preload、poster、playsinline。自动播放的限制是：带声音的自动播放默认被禁，只有静音、用户已交互或媒体参与度够高才允许，所以背景视频的标准写法是 autoplay 加 muted 加 playsinline。play 方法返回 Promise，被拒绝时会 reject，需要 catch 后降级为显示播放按钮。

---

<a id="FB-06-CO-B-906"></a>
### FB-06-CO-B-906：`<img>` 的 alt 属性有什么作用？怎么写才规范？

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

<a id="FB-06-CO-B-907"></a>
### FB-06-CO-B-907：`<title>` 和 `<meta name="description">` 对 SEO 有什么作用？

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
- [FB-06-CO-B-908 Open Graph 协议是什么？常用 og 标签有哪些？](#FB-06-CO-B-908)
- [level-01-foundation/F06-html-css/03-面试题.md](../../level-01-foundation/F06-html-css/03-面试题.md)

**参考资源**：
- [Google 搜索中心 - 标题链接与摘要](https://developers.google.com/search/docs/appearance/title-link)

**口头回答版**：
> title 是直接的排名因素，显示在搜索结果标题和浏览器标签页上，要求每页唯一、关键词靠前、控制在五六十个字符以内。description 不是直接排名因素，但作为搜索结果摘要直接影响点击率，长度一百六十字以内，包含目标关键词可以获得高亮。两者都只是提示，写得不好 Google 会自行改写或从正文截取。

---

<a id="FB-06-CO-B-908"></a>
### FB-06-CO-B-908：Open Graph 协议是什么？常用 og 标签有哪些？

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
- [FB-06-CO-B-907 `<title>` 和 `<meta name="description">` 对 SEO 有什么作用？](#FB-06-CO-B-907)
- [FB-06-SC-B-902 活动落地页要被搜索引擎收录并能生成社交分享卡片，head 里应该配置什么？](#FB-06-SC-B-902)

**参考资源**：
- [Open Graph 协议官网](https://ogp.me/)

**口头回答版**：
> Open Graph 是 Facebook 提出的协议，通过 og 系列 meta 标签告诉社交平台抓取链接时如何渲染分享卡片。常用标签有 og:title、og:type、og:url、og:image、og:description、og:site_name。三个关键注意事项：og:image 必须是绝对 URL，推荐 1200 乘 630；社交平台爬虫不执行 JavaScript，SPA 必须 SSR 或预渲染才能被抓到；平台有缓存，改完可能要用官方调试工具刷新。

---

<a id="FB-06-CO-B-909"></a>
### FB-06-CO-B-909：aria-label、aria-labelledby、aria-describedby 有什么区别？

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
- [FB-06-CO-A-902 ARIA 第一规则是什么？role 和 aria-* 属性是什么关系？](#FB-06-CO-A-902)
- [level-01-foundation/F07-a11y/03-面试题.md](../../level-01-foundation/F07-a11y/03-面试题.md)

**参考资源**：
- [MDN - aria-label](https://developer.mozilla.org/zh-CN/docs/Web/Accessibility/ARIA/Attributes/aria-label)
- [MDN - aria-labelledby](https://developer.mozilla.org/zh-CN/docs/Web/Accessibility/ARIA/Attributes/aria-labelledby)

**口头回答版**：
> aria-label 直接给一个字符串作为可访问名称，适合纯图标按钮。aria-labelledby 引用一个或多个元素的 id，用它们的可见文本拼成名称，好处是读屏和视觉一致、随翻译自动更新。aria-describedby 是补充描述不是名称，比如输入框的格式提示和错误信息。名称计算上 aria-labelledby 优先级最高，会覆盖 aria-label。原则是能用可见文本就用 labelledby，没有再退到 aria-label。

---

<a id="FB-06-CO-B-910"></a>
### FB-06-CO-B-910：`<script>` 的 defer 和 async 有什么区别？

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
- [FB-06-CA-A-901 分析下面 HTML 中各脚本的执行顺序](#FB-06-CA-A-901)
- [FB-06-CO-A-903 CSS 会阻塞渲染吗？会阻塞脚本执行吗？](#FB-06-CO-A-903)

**参考资源**：
- [MDN - script 的 defer 与 async](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/script)

**口头回答版**：
> 普通脚本会暂停 HTML 解析，下载执行完才继续。async 下载与解析并行，下载完立即执行，多个 async 之间顺序不保证，适合统计这类独立脚本。defer 同样并行下载，但等文档解析完成后按书写顺序执行，并且在 DOMContentLoaded 之前，适合有依赖关系的业务脚本。注意两者都只对外部脚本生效，内联脚本会被忽略。

---

<a id="FB-06-SC-B-901"></a>
### FB-06-SC-B-901：设计一个可访问的登录表单，说明 HTML 结构与校验反馈方案。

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
- [FB-06-CO-B-903 `<label>` 与表单控件有哪几种关联方式？为什么必须关联？](#FB-06-CO-B-903)
- [FB-06-SC-A-902 设计一个多步骤注册表单，含分步校验与错误汇总](#FB-06-SC-A-902)

**参考资源**：
- [MDN - autocomplete](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Attributes/autocomplete)
- [WAI - 表单教程](https://www.w3.org/WAI/tutorials/forms/)

**口头回答版**：
> 结构上每个字段用 label 显式关联，邮箱和密码分别配 autocomplete 为 username 和 current-password 让密码管理器识别；用 type 等于 email、required、minlength 获得原生校验；错误提示通过 aria-describedby 关联到输入框，错误容器加 role 等于 alert 让读屏自动播报，同时设置 aria-invalid；校验失败后把焦点移到第一个错误字段；提交用原生 button，保证回车可提交。整个表单键盘可以完整走通。

---

<a id="FB-06-SC-B-902"></a>
### FB-06-SC-B-902：活动落地页要被搜索引擎收录并能生成社交分享卡片，head 里应该配置什么？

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
- [FB-06-CO-B-907 `<title>` 和 `<meta name="description">` 对 SEO 有什么作用？](#FB-06-CO-B-907)
- [FB-06-CO-B-908 Open Graph 协议是什么？常用 og 标签有哪些？](#FB-06-CO-B-908)

**参考资源**：
- [Google 搜索中心 - 结构化数据](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)

**口头回答版**：
> head 里依次配置：charset 防乱码；viewport 保证移动端渲染；唯一的 title 和 description 作为收录标题摘要；canonical 指向干净地址，避免带追踪参数的链接稀释权重；og 系列加 twitter:card 生成分享卡片，og:image 必须绝对路径；再加 JSON-LD 的 Event 结构化数据争取富摘要。最关键的前提是爬虫不执行 JS，这些必须由 SSR 或预渲染输出到初始 HTML。

---

<a id="FB-06-CA-B-901"></a>
### FB-06-CA-B-901：分析下面代码的可访问性问题。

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
- [FB-06-CO-B-902 为什么应该用 `<button>` 而不是 `<div>` 模拟按钮？](#FB-06-CO-B-902)
- [FB-06-CA-A-902 分析下面代码中的 ARIA 误用](#FB-06-CA-A-902)

**参考资源**：
- [WAI-ARIA 实践 - Button](https://www.w3.org/WAI/ARIA/apg/patterns/button/)

**口头回答版**：
> 这段代码有四个问题：div 不能 Tab 聚焦、Enter 和 Space 不会触发点击、读屏不知道它是按钮、图标符号没有可访问名称。最佳修复是直接换成原生 button 并加 aria-label，聚焦、键盘激活、角色全部免费获得，注意显式写 type 等于 button。实在不能用 button 时，要补 role、tabindex 和 keydown 处理，还要 preventDefault 阻止 Space 滚屏，繁琐且易错，这正是优先用原生元素的原因。

---

<a id="FB-06-CA-B-902"></a>
### FB-06-CA-B-902：分析下面表单代码的校验行为。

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
- [FB-06-CO-B-904 HTML5 原生表单校验有哪些属性？浏览器何时触发校验？](#FB-06-CO-B-904)
- [FB-06-CO-A-901 Constraint Validation API 有哪些核心成员？如何自定义校验？](#FB-06-CO-A-901)

**参考资源**：
- [MDN - novalidate](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/form#novalidate)
- [MDN - checkValidity](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLFormElement/checkValidity)

**口头回答版**：
> 不填内容点注册，表单会直接提交并弹提交成功。原因是 form 上的 novalidate 关闭了浏览器原生校验，而 submit 监听里没有任何校验调用也没 preventDefault。两个隐藏问题：密码框没写 required，空值会跳过 minlength 约束；邮箱格式错了同样不会被拦。修复要么删掉 novalidate 用原生校验，要么在 submit 里用 checkValidity 判断、失败时 preventDefault 并调 reportValidity 显示提示。

---

<a id="FB-06-CA-B-903"></a>
### FB-06-CA-B-903：分析下面 head 中资源的加载与执行顺序。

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
- [FB-06-CO-B-910 `<script>` 的 defer 和 async 有什么区别？](#FB-06-CO-B-910)
- [FB-06-CO-A-903 CSS 会阻塞渲染吗？会阻塞脚本执行吗？](#FB-06-CO-A-903)

**参考资源**：
- [web.dev - 渲染阻塞资源](https://web.dev/articles/render-blocking-resources)

**口头回答版**：
> a.js 会暂停 HTML 解析，下载执行完才继续。b.css 的下载不阻塞解析，preload scanner 早就并行发起了三个请求。关键在于 c.js：它必须等 b.css 下载并构建完 CSSOM 才能执行，因为脚本可能读取计算样式，浏览器要保证它读到应用了前置样式表后的最新结果。同理首屏渲染也要等 CSSOM。所以结论是 CSS 不阻塞解析，但阻塞渲染和后续脚本执行。优化方向是脚本加 defer、非关键 CSS 异步加载。

---

<a id="FB-06-CO-A-901"></a>
### FB-06-CO-A-901：Constraint Validation API 有哪些核心成员？如何实现自定义校验？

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
- [FB-06-CO-B-904 HTML5 原生表单校验有哪些属性？浏览器何时触发校验？](#FB-06-CO-B-904)
- [FB-06-CA-B-902 分析下面表单代码的校验行为](#FB-06-CA-B-902)

**参考资源**：
- [MDN - 约束验证](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Constraint_validation)

**口头回答版**：
> 约束验证 API 的核心是 validity 对象，包含 valueMissing、typeMismatch、patternMismatch、tooLong、customError 等状态；checkValidity 只返回结果不显示 UI，reportValidity 会弹原生气泡并聚焦；setCustomValidity 设置自定义错误，通过时必须传空串清空，否则控件永远无效。invalid 事件不冒泡，要在表单上监听需用捕获阶段。自定义校验的典型场景是确认密码，在 input 事件里比较两次输入并设置或清空 customError。

---

<a id="FB-06-CO-A-902"></a>
### FB-06-CO-A-902：ARIA 第一规则是什么？role 和 aria-* 属性是什么关系？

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
- [FB-06-CO-B-909 aria-label、aria-labelledby、aria-describedby 有什么区别？](#FB-06-CO-B-909)
- [FB-06-CA-A-902 分析下面代码中的 ARIA 误用](#FB-06-CA-A-902)

**参考资源**：
- [MDN - WAI-ARIA 基础](https://developer.mozilla.org/zh-CN/docs/Learn_web_development/Core/Accessibility/WAI-ARIA_basics)
- [W3C - Using ARIA](https://www.w3.org/TR/using-aria/)

**口头回答版**：
> ARIA 第一规则是能用原生语义元素就不用 ARIA，配套原则是坏的 ARIA 不如没有。role 定义元素是什么，覆盖原生角色但只改语义不改行为，比如 role 等于 button 不会带来键盘聚焦和激活。aria 星号属性描述状态和性质，状态如 aria-expanded 会随交互变化，性质如 aria-label 相对稳定，角色决定哪些属性合法。landmark 角色如 banner、navigation、main、complementary、contentinfo 与 header、nav、main、aside、footer 一一对应，用原生元素就自动获得，不需要重复写 role。

---

<a id="FB-06-CO-A-903"></a>
### FB-06-CO-A-903：CSS 会阻塞渲染吗？会阻塞脚本执行吗？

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
- [FB-06-CO-B-910 `<script>` 的 defer 和 async 有什么区别？](#FB-06-CO-B-910)
- [FB-06-CA-B-903 分析下面 head 中资源的加载与执行顺序](#FB-06-CA-B-903)
- [FB-06-PE-P-001 什么是关键 CSS（Critical CSS）？如何提取和优化？](#FB-06-PE-P-001)

**参考资源**：
- [web.dev - 关键渲染路径](https://web.dev/articles/critical-rendering-path)

**口头回答版**：
> CSS 不阻塞 HTML 解析，DOM 构建与样式表下载并行。但 CSS 阻塞渲染，因为 Render Tree 由 DOM 和 CSSOM 共同构成，CSSOM 未就绪浏览器宁可白屏也不绘制，避免无样式内容闪烁。CSS 还阻塞其后的脚本执行，因为脚本可能读取计算样式，必须等前置样式表生效。优化方向是首屏 CSS 精简、关键 CSS 内联、非关键 CSS 用 preload 加 onload 异步加载、打印样式用 media 等于 print 解除渲染阻塞。

---

<a id="FB-06-CO-A-904"></a>
### FB-06-CO-A-904：canonical、robots meta 与 robots.txt 有什么区别与配合关系？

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
- [FB-06-CO-B-907 `<title>` 和 `<meta name="description">` 对 SEO 有什么作用？](#FB-06-CO-B-907)
- [FB-06-SC-B-902 活动落地页要被搜索引擎收录并能生成社交分享卡片，head 里应该配置什么？](#FB-06-SC-B-902)

**参考资源**：
- [Google 搜索中心 - robots.txt](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
- [Google 搜索中心 - 规范化](https://developers.google.com/search/docs/crawling-indexing/canonicalization)

**口头回答版**：
> 三者作用层面不同：robots.txt 控制抓取，决定爬虫能不能访问；robots meta 的 noindex 控制索引，决定页面能不能进搜索结果，但前提是爬虫能抓到页面才能读到它；canonical 解决重复内容归一，把权重集中到权威 URL，是提示不是指令。最大的坑是在 robots.txt 里 disallow 一个想 noindex 的页面，爬虫进不来永远看不到 noindex，页面还可能以纯 URL 形式被收录。敏感内容靠 robots.txt 也挡不住，要用认证。

---

<a id="FB-06-CO-A-905"></a>
### FB-06-CO-A-905：为什么 Chrome 中直接给 video.src 赋 m3u8 播不了？HLS 与 MSE 的原理是什么？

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
- [FB-06-CO-B-905 `<video>` 和 `<audio>` 有哪些常用属性？autoplay 有什么限制？](#FB-06-CO-B-905)
- [FB-06-SC-A-901 设计一个自定义皮肤的视频播放器，需要哪些能力？](#FB-06-SC-A-901)

**参考资源**：
- [MDN - Media Source Extensions](https://developer.mozilla.org/zh-CN/docs/Web/API/Media_Source_Extensions_API)
- [hls.js 仓库](https://github.com/video-dev/hls.js/)

**口头回答版**：
> HLS 是 Apple 的协议，只有 Safari 原生支持，Chrome 的 video 元素只认渐进式文件，解析不了 m3u8 播放列表。m3u8 本质是文本清单：主清单列码率，子清单列 ts 或 fMP4 分片。hls.js 基于 MSE：创建 MediaSource 挂到 video.src 上，通过 SourceBuffer 的 appendBuffer 把转封装后的分片喂给浏览器解码，同时按带宽做码率切换。工程上要分平台：支持 MSE 的走 hls.js，Safari 走原生 canPlayType 分支。DASH 同理，所有 Web 播放器 SDK 都建立在 MSE 之上。

---

<a id="FB-06-SC-A-901"></a>
### FB-06-SC-A-901：设计一个自定义皮肤的视频播放器，需要哪些能力？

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
- [FB-06-CO-B-905 `<video>` 和 `<audio>` 有哪些常用属性？autoplay 有什么限制？](#FB-06-CO-B-905)
- [FB-06-CO-A-905 为什么 Chrome 中直接给 video.src 赋 m3u8 播不了？HLS 与 MSE 的原理是什么？](#FB-06-CO-A-905)

**参考资源**：
- [MDN - HTMLMediaElement](https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMediaElement)
- [MDN - Fullscreen API](https://developer.mozilla.org/zh-CN/docs/Web/API/Fullscreen_API)

**口头回答版**：
> 思路是保留原生 video 作为播放内核，去掉 controls，在其上做自定义 UI 层。播放暂停用 play 和 pause，状态以 play 和 pause 事件为准；进度用 loadedmetadata 拿时长、timeupdate 刷新、buffered 显示缓冲，拖拽期间抑制刷新松手再设 currentTime；音量倍速对应 volume、muted、playbackRate；全屏用 Fullscreen API，iPhone 上要回退到 webkitEnterFullscreen；字幕用 track 元素加 WebVTT。可访问性上按钮用原生 button 加 aria-label，提供键盘快捷键，进度条用 range 或 role 等于 slider。还要处理 error、stalled、waiting 等异常状态。

---

<a id="FB-06-SC-A-902"></a>
### FB-06-SC-A-902：设计一个多步骤注册表单，含分步校验与错误汇总。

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
- [FB-06-SC-B-901 设计一个可访问的登录表单，说明 HTML 结构与校验反馈方案。](#FB-06-SC-B-901)
- [FB-06-CO-A-901 Constraint Validation API 有哪些核心成员？如何实现自定义校验？](#FB-06-CO-A-901)

**参考资源**：
- [WAI - 多页表单](https://www.w3.org/WAI/tutorials/forms/multi-page/)

**口头回答版**：
> 结构上每步一个 fieldset 加 legend，顶部有序列表做进度指示并用 aria-current 标记当前步。点下一步只对当前 fieldset 的控件校验，通过才切步并写入状态对象。错误处理分两层：字段级用 aria-describedby 加 aria-invalid，顶部放 role 等于 alert 的汇总区并管理焦点。数据实时暂存 localStorage 防刷新丢失，切步用 hidden 不销毁 DOM。最终提交做全量校验、按钮防重复点击，服务端必须二次校验。步骤可用 hash 同步支持浏览器前进后退。

---

<a id="FB-06-SC-A-903"></a>
### FB-06-SC-A-903：线上页面首屏白屏 3 秒，怀疑是 head 中资源阻塞，如何定位与优化？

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
- [FB-06-CA-B-903 分析下面 head 中资源的加载与执行顺序](#FB-06-CA-B-903)
- [FB-06-CO-A-903 CSS 会阻塞渲染吗？会阻塞脚本执行吗？](#FB-06-CO-A-903)
- [FB-06-PE-R-001 设计一个首屏渲染 CSS 优化方案。](#FB-06-PE-R-001)

**参考资源**：
- [web.dev - 渲染阻塞资源](https://web.dev/articles/render-blocking-resources)
- [web.dev - 提取关键 CSS](https://web.dev/articles/extract-critical-css)

**口头回答版**：
> 先测量再优化：Network 瀑布图配合 throttling 看同步脚本和 CSS 的加载时序，Performance 面板看 FCP 前主线程被什么占满，Lighthouse 的渲染阻塞审计直接列清单，再看 RUM 确认线上影响面。优化按收益排序：业务脚本全改 defer、第三方改 async 或延迟加载；首屏关键 CSS 内联控制在 14KB 以内，其余 preload 异步加载；去掉 at-import、按路由拆分并删除未使用样式；关键资源 preload、第三方域 preconnect、字体加 font-display 等于 swap。验证要同条件复测瀑布图，CI 接 Lighthouse 做回归门禁，上线后盯 FCP 和 LCP 的 p75。

---

<a id="FB-06-CA-A-901"></a>
### FB-06-CA-A-901：分析下面 HTML 中各脚本的执行顺序。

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
- [FB-06-CO-B-910 `<script>` 的 defer 和 async 有什么区别？](#FB-06-CO-B-910)
- [FB-06-CA-B-903 分析下面 head 中资源的加载与执行顺序](#FB-06-CA-B-903)

**参考资源**：
- [MDN - script 的 defer 与 async](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/script)

**口头回答版**：
> 确定顺序是 inline 最先，然后 b 再 c，最后 DCL。内联脚本解析到就执行；两个 defer 严格按文档顺序、在解析完成后执行；DOMContentLoaded 会等 defer 脚本跑完才触发。a.js 的位置不确定：async 下载完立即执行，快的时候可能在 inline 之前，慢的时候甚至可能晚于 DCL，因为 DCL 不等待 async。另外 a.js 执行瞬间会暂停解析，有依赖关系的脚本绝不能混用 async。

---

<a id="FB-06-CA-A-902"></a>
### FB-06-CA-A-902：分析下面代码中的 ARIA 误用。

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
- [FB-06-CO-A-902 ARIA 第一规则是什么？role 和 aria-* 属性是什么关系？](#FB-06-CO-A-902)
- [FB-06-CA-B-901 分析下面代码的可访问性问题](#FB-06-CA-B-901)

**参考资源**：
- [W3C - Using ARIA](https://www.w3.org/TR/using-aria/)
- [MDN - aria-hidden](https://developer.mozilla.org/zh-CN/docs/Web/Accessibility/ARIA/Attributes/aria-hidden)

**口头回答版**：
> 第一段用 role 等于 link 覆盖原生按钮，读屏报链接但行为还是按钮，用户预期落空，要导航就该用 a 标签。第二段 role 等于 button 只改语义不改行为，缺 tabindex 和键盘激活，而且 aria-pressed 是切换按钮的状态，动作按钮不该用，写死 true 也不对，应直接用原生 button。第三段 aria-hidden 把子树从无障碍树移除但按钮仍可聚焦可点击，键盘用户聚焦上去读屏失声，这是明确的违规，想禁用要用 disabled 或 inert，aria-hidden 只适合无交互的装饰内容。

---
