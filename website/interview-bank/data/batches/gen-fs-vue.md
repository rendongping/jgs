# 批次：Vue 框架原理题（FS）基础级新题

> 目标域：16 Vue（`by-domain/16-vue.md`），占位序号 901-920。
> 合并方式：见 `interview-bank/data/batches/README.md`，由 `scripts/ib-merge-batches.js` 统一重编号合并。

<a id="FB-16-FS-B-901"></a>
### FB-16-FS-B-901：ref 的原理是什么？为什么 JS 里要写 .value，模板里却不用？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、ref、响应式、自动解包
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Vue 3 中 `ref` 的实现原理，并解释为什么在 JavaScript 中访问要写 `.value`，而在模板中可以直接使用变量名。

**参考答案**：

`ref` 本质上是一个**包装对象**。基本类型（number、string 等）在 JavaScript 中按值传递，Proxy 无法拦截对基本值的读写，所以 Vue 把它包进一个带有 `value` 属性的对象里，通过拦截这个对象的 `value` 的 getter/setter 来实现依赖收集和触发更新。

简化实现：

```js
function ref(raw) {
  return {
    _raw: raw,
    get value() {
      track(this, 'value'); // 读取时收集依赖
      return this._raw;
    },
    set value(newVal) {
      if (newVal !== this._raw) {
        this._raw = newVal;
        trigger(this, 'value'); // 修改时触发更新
      }
    }
  };
}
```

（真实源码中 ref 使用 `RefImpl` 类，并对对象类型的 value 再调用 `reactive` 做深响应。）

**为什么 JS 里要写 .value**：`ref` 返回的是包装对象而非原始值，原始值挂在 `.value` 属性上，必须显式读写 `.value` 才能触发 getter/setter 完成响应式追踪。

**为什么模板里不用写**：模板编译时，顶层 ref 会被**自动解包**。`&#123;&#123; count &#125;&#125;` 编译后的渲染代码实际访问的是 `count.value`（通过 `_ctx.count` 结合 unref 处理），因此模板中直接用变量名即可。

注意：自动解包只发生在**模板顶层**的 ref 上。如果 ref 是某个响应式对象的属性，模板中访问该属性也会自动解包；但如果 ref 嵌套在数组或原生 Map 里，则不会解包，仍需 `.value`。

**评分维度**：
- 能说出 Proxy 无法代理基本类型、ref 通过包装对象的 getter/setter 实现追踪（40%）
- 能说明模板中顶层 ref 自动解包的机制（35%）
- 能指出自动解包的例外情况（如嵌套在数组/Map 中）（25%）

**常见错误**：
- 认为 ref 对基本类型直接用了 Proxy（Proxy 只能代理对象）。
- 认为模板中所有位置的 ref 都会自动解包，忽略嵌套在数组、Map 中不解包的情况。
- 把 `.value` 说成"约定俗成的写法"，说不出它对应 getter/setter 拦截这一机制。

**延伸追问**：
- 如果候选人答对了，可追问：ref 传入一个对象会发生什么？（内部会转 reactive）
- 如果候选人答错了，可引导：Proxy 的拦截目标是什么类型的值？基本类型能被 new Proxy 包装吗？

**相关题目**：
- [FB-16-CO-A-009 ref 和 reactive 的区别](#FB-16-CO-A-009)
- [FB-16-FS-P-018 Vue 3 响应式原理](#FB-16-FS-P-018)

**参考资源**：
- [Vue 官方文档 - Reactivity in Depth](https://vuejs.org/guide/extras/reactivity-in-depth.html)
- [Vue 3 源码 - ref.ts](https://github.com/vuejs/core/blob/main/packages/reactivity/src/ref.ts)

**口头回答版**：
> ref 是个包装对象。因为 Proxy 拦截不了基本类型的读写，Vue 就把值包在对象的 value 属性里，靠 getter 收集依赖、setter 触发更新。所以 JS 里必须写 .value 才能走到这层拦截。模板里不用写，是因为编译器会对顶层 ref 自动解包，帮我们补上 .value。但要注意 ref 嵌在数组或 Map 里时不会解包，还得手动 .value。

---

<a id="FB-16-FS-B-902"></a>
### FB-16-FS-B-902：reactive 为什么只能接收对象？解构 reactive 对象为什么会丢失响应性？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、reactive、响应式丢失、解构
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从实现原理上解释：为什么 `reactive()` 只能接收对象类型参数？为什么对 reactive 对象做解构或整体替换后会丢失响应性？

**参考答案**：

**1. 为什么只能接收对象**：

`reactive` 的底层是 `new Proxy(target, handler)`。ES 规范中 Proxy 的 target 必须是对象（Object/Array/Function），基本类型无法被代理——`new Proxy(1, {})` 会直接抛 `TypeError`。所以 `reactive(0)`、`reactive('a')` 没有意义，基本类型的响应式只能交给 `ref` 的包装对象方案。

**2. 为什么解构会丢失响应性**：

`reactive` 返回的是原对象的代理。响应性建立在"通过代理读写属性"这个路径上：读走 `get` 陷阱收集依赖，写走 `set` 陷阱触发更新。

```js
const state = reactive({ count: 0, name: 'a' });

const { count } = state;
// 等价于 const count = state.count
// 这是一次 get 取值，count 得到的是数字 0 本身，
// 之后 count 与 state.count 再无任何联系
```

解构把属性值**复制**到了一个新变量里。之后对 `count` 重新赋值只是改普通局部变量，不经过 Proxy 的 `set` 陷阱，自然不会触发更新；反过来 state.count 变了，`count` 也不会跟着变。

同理，直接整体替换也丢失响应性：

```js
let state = reactive({ count: 0 });
state = reactive({ count: 1 }); // state 指向了一个全新的代理，旧代理上的依赖全部作废
```

**3. 正确做法**：

- 需要解构时用 `toRefs` 把每个属性转成 ref，保持与源对象的连接：

```js
const state = reactive({ count: 0, name: 'a' });
const { count, name } = toRefs(state);
count.value++; // 仍会写回 state.count
```

- 替换整个对象时，改用 ref（`state.value = {...}`），或保持引用不变、逐个修改属性。

**评分维度**：
- 能从 Proxy target 必须是对象这一约束解释 reactive 的类型限制（30%）
- 能说明解构本质是属性值的复制、脱离了 Proxy 拦截路径（40%）
- 能给出 toRefs 或 ref 的正确替代方案（30%）

**常见错误**：
- 认为解构丢响应是因为"浅拷贝没拷贝全"，而说不出是脱离 Proxy get/set 拦截路径导致的。
- 认为 `let state = reactive(...)` 整体重新赋值后视图还会更新，混淆了"变量重新指向"与"修改代理属性"。
- 用展开运算符 `{ ...state }` 生成新对象后以为新对象仍是响应式的。

**延伸追问**：
- 如果候选人答对了，可追问：toRefs 为什么能保持响应连接？（返回的 ref 的 get/set 转发到源对象属性）
- 如果候选人答错了，可引导：`const { count } = state` 这行代码执行时，count 拿到的是值还是一个"引用"？

**相关题目**：
- [FB-16-FS-B-901 ref 的原理与 .value](#FB-16-FS-B-901)
- [FB-16-CO-P-023 toRef、toRefs、isRef、unref 的区别](#FB-16-CO-P-023)

**参考资源**：
- [Vue 官方文档 - reactive() 的局限性](https://vuejs.org/guide/essentials/reactivity-fundamentals.html#limitations-of-reactive)
- [Vue 3 源码 - reactive.ts](https://github.com/vuejs/core/blob/main/packages/reactivity/src/reactive.ts)

**口头回答版**：
> 两个原因都指向 Proxy。第一，Proxy 只能代理对象，基本类型传进去直接报错，所以 reactive 只收对象，基本类型得用 ref。第二，解构相当于把属性值复制了一份到新变量，之后改新变量不经过 Proxy 的 set，自然不触发更新。解决办法是用 toRefs 把属性转成 ref 再解构，或者干脆用 ref 管理整个对象。

---

<a id="FB-16-FS-B-903"></a>
### FB-16-FS-B-903：数据变化后，Vue 是怎么知道该更新哪个组件的？请描述完整链路

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、响应式、依赖收集、触发更新、渲染 effect
**出现频率**：高频
**预计回答时长**：4-6 分钟

**题目描述**：
请用一条完整的链路说明：在 Vue 3 中修改一个响应式数据后，框架如何定位到需要更新的组件并刷新视图？（只要求讲清主流程，不要求深入 WeakMap 结构和 Proxy 细节。）

**参考答案**：

完整链路可以概括为五步：

**1. 组件渲染即"副作用"**：每个组件挂载时，Vue 会把它的渲染函数包进一个 `effect`（渲染副作用）中执行。

```js
// 简化理解
effect(() => {
  vnode = component.render(); // 执行渲染函数
  patch(oldVnode, vnode);     // 挂载/更新 DOM
});
```

**2. 渲染时读取数据 → 依赖收集（track）**：渲染函数执行过程中会读取响应式数据（如 `state.count`），触发代理的 `get` 拦截。此时 Vue 记下"这个属性被当前正在执行的渲染 effect 用到了"——即建立 数据 → 组件 的映射关系。

**3. 修改数据 → 触发更新（trigger）**：当执行 `state.count++` 时，`set` 拦截被触发，Vue 查出 `count` 这个属性上登记过的所有 effect。

**4. 重新执行渲染 effect**：找到的渲染 effect 不会立刻同步执行，而是先被推进调度队列，在微任务中批量执行（避免一次修改多次重复渲染）。

**5. 新旧虚拟 DOM 对比（patch）**：渲染函数重新执行产出新 vnode，与旧 vnode 做 diff，只把变化的节点更新到真实 DOM。

一句话总结：**谁读了我就记住谁（track），我变了就通知谁（trigger），通知不是直接改 DOM，而是重跑渲染函数再 diff（patch）**。

正因为依赖是属性级的，只有真正读取过 `count` 的组件才会更新，没用到这个数据的组件完全不受影响——这就是"精确更新"。

**评分维度**：
- 能说出"渲染函数被包成 effect，读取时收集依赖"这一核心机制（35%）
- 能说出修改数据后通过 trigger 找到并重新执行对应渲染 effect（30%）
- 能说明更新先进入调度队列批量执行、再经 diff 更新 DOM（20%）
- 能点明依赖收集是属性级、所以更新是精确的（15%）

**常见错误**：
- 认为 Vue 是"数据一变就全页面重新渲染"，说不出渲染 effect 与属性级依赖的对应关系。
- 认为修改数据后同步立即更新 DOM，忽略更新被放入微任务队列批量执行。
- 把依赖收集说成"框架轮询/脏检查数据是否变化"，混淆 Vue 与早期 AngularJS 的机制。

**延伸追问**：
- 如果候选人答对了，可追问：同一个属性被多个组件用到，依赖是如何组织的？（每个属性对应一个 effect 集合）
- 如果候选人答错了，可引导：Vue 怎么知道某个组件的渲染函数里用到了 count？（渲染时读 count 会触发 get 拦截，此时正在执行的 effect 就被记录了）

**相关题目**：
- [FB-16-FS-P-018 Vue 3 响应式原理（深入版）](#FB-16-FS-P-018)
- [FB-16-FS-A-001 Vue 3 的 Scheduler 调度器](#FB-16-FS-A-001)

**参考资源**：
- [Vue 官方文档 - Reactivity in Depth](https://vuejs.org/guide/extras/reactivity-in-depth.html)
- [Vue 3 源码 - renderer.ts](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/renderer.ts)

**口头回答版**：
> 链路是五步：组件挂载时渲染函数被包进一个 effect 里执行；执行中读到响应式属性就触发 get，把"这个属性被这个组件用了"记下来，这叫依赖收集；之后改数据触发 set，框架查出这个属性上登记的所有 effect；这些渲染 effect 先进微任务队列批量执行，重跑渲染函数得到新虚拟 DOM；最后新旧 vnode diff，只改真实变化的节点。因为依赖是属性级的，所以只有真正用到这份数据的组件会更新。

---

<a id="FB-16-FS-B-904"></a>
### FB-16-FS-B-904：Vue 模板从字符串到渲染函数，编译器经历了哪几个阶段？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、模板编译、AST、渲染函数
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Vue 3 模板编译器把模板字符串编译成渲染函数的主要阶段，每个阶段的输入输出分别是什么？

**参考答案**：

模板编译的核心入口是 `baseCompile`，主要经历三个阶段：

**1. 解析（parse）：模板字符串 → AST**

词法、语法分析，把 `<div>&#123;&#123; msg &#125;&#125;</div>` 这样的字符串解析成抽象语法树。AST 节点带有类型标记（元素、文本、插值、指令等），并记录位置信息（用于报错和 sourcemap）。

**2. 转换（transform）：模板 AST → 转换后的 AST**

遍历 AST 施加各类转换插件，这是编译器做"聪明事"的阶段：
- 处理指令：`v-if`、`v-for`、`v-bind`、`v-on` 等被转换为对应的 AST 结构
- 静态分析：标记静态节点（用于静态提升）、识别动态绑定的部分（生成 PatchFlag 信息）
- 表达式转换：把插值表达式转为可执行的 JS 表达式

**3. 代码生成（generate）：AST → 渲染函数代码字符串**

把转换后的 AST 拼成 `render` 函数的源码字符串，例如：

```js
// 模板：<p>&#123;&#123; msg &#125;&#125;</p>
// 生成（简化）：
function render(_ctx) {
  return createElementVNode('p', null, toDisplayString(_ctx.msg), 1 /* TEXT */);
}
```

之后用 `new Function(code)` 把字符串变成真正可执行的渲染函数。

**运行时分工**：渲染函数每次执行产出一棵**虚拟 DOM 树（vnode）**，再由 renderer 的 `patch` 流程把 vnode 映射为真实 DOM。即"编译器负责把模板变成渲染函数，运行时负责把渲染结果变成 DOM"。

**评分维度**：
- 能按顺序说出 parse → transform → generate 三个阶段（35%）
- 能说明每个阶段的输入输出（字符串 → AST → 代码字符串）（30%）
- 能提到 transform 阶段处理指令和静态分析（20%）
- 能区分编译时（产出渲染函数）与运行时（vnode → patch → DOM）的职责（15%）

**常见错误**：
- 认为编译产物直接是真实 DOM，说不出中间还有"渲染函数 → 虚拟 DOM → patch"这层。
- 把三个阶段顺序说反（先 generate 再 transform），或把指令处理归到 parse 阶段。
- 认为每次组件渲染都会重新编译模板（编译只做一次，之后反复执行的是渲染函数）。

**延伸追问**：
- 如果候选人答对了，可追问：transform 阶段做的静态分析对运行时有什么帮助？（PatchFlag、静态提升让 diff 更快）
- 如果候选人答错了，可引导：render 函数的代码是从哪来的？（generate 阶段把 AST 拼成代码字符串，再 new Function）

**相关题目**：
- [FB-16-FS-P-019 PatchFlag 与静态提升](#FB-16-FS-P-019)
- [FB-16-FS-P-027 Vue 3 的 Compiler 优化细节](#FB-16-FS-P-027)

**参考资源**：
- [Vue 官方文档 - Rendering Mechanism](https://vuejs.org/guide/extras/rendering-mechanism.html)
- [Vue 3 源码 - compiler-core](https://github.com/vuejs/core/tree/main/packages/compiler-core)

**口头回答版**：
> 三个阶段：parse 把模板字符串解析成 AST；transform 遍历 AST 处理各种指令、做静态分析标记动静节点；generate 把 AST 拼成渲染函数的代码字符串，再 new Function 变成可执行函数。要注意编译只做一次，之后组件每次渲染都是执行这个渲染函数产出虚拟 DOM，再由运行时 patch 成真实 DOM，不是每次都重新编译模板。

---

<a id="FB-16-FS-B-905"></a>
### FB-16-FS-B-905：运行时编译和预编译（SFC）有什么区别？为什么生产环境通常不包含编译器？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue、01 JavaScript
**标签**：Vue 3、运行时编译、预编译、SFC、构建
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Vue 的"运行时编译"与"预编译"两种模式的区别，并说明为什么生产环境打包产物通常不包含模板编译器。

**参考答案**：

**运行时编译**：浏览器拿到的是模板字符串（如 `template: '<div>&#123;&#123; msg &#125;&#125;</div>'` 或直接挂载到含 HTML 的 DOM 上），由随包发布的 `compiler` 在浏览器里执行 parse → transform → generate，现场生成渲染函数。使用"完整版"构建（`vue/dist/vue.esm-bundler.js` 带 compiler 的版本）时才是这种模式。

**预编译**：使用单文件组件（SFC）+ Vite/webpack 构建时，`@vitejs/plugin-vue` / `vue-loader` 在**构建时**就把 `<template>` 编译成渲染函数，打包产物里只有 render 函数，没有模板字符串，也不需要编译器。

两者对比：

| 维度 | 运行时编译 | 预编译（SFC） |
|------|-----------|--------------|
| 编译时机 | 浏览器运行时 | 构建时 |
| 产物体积 | 需带 compiler（约 +16KB gzip） | 不含 compiler，更小 |
| 首屏开销 | 启动时现场编译，多一步耗时 | 直接执行 render，更快 |
| 模板来源 | template 字符串 / DOM 内模板 | .vue 文件的 `<template>` |
| 典型场景 | 无构建步骤的旧项目、动态模板 | 现代工程化项目（默认） |

**生产环境不含编译器的原因**：
1. **体积**：编译器代码白占 bundle，预编译后模板已变成 JS，编译器毫无用处。
2. **性能**：免去运行时编译耗时，启动更快。
3. **安全**：减少在客户端动态编译不可信模板（潜在注入面）的可能。

**例外**：确实需要运行时拼接模板的场景（如低代码平台由服务端下发模板字符串），必须显式引入带 compiler 的完整版构建。

**评分维度**：
- 能说明两种模式的编译时机差异（30%）
- 能说出 SFC 在构建时由插件编译为渲染函数（30%）
- 能从体积、性能（必要时加安全）解释生产环境不含编译器（40%）

**常见错误**：
- 认为使用 SFC 的项目浏览器端仍会做一次模板编译，混淆构建时与运行时。
- 把"runtime-only 构建"与"带 compiler 的完整构建"说成性能完全等价，忽略体积与启动编译耗时差异。
- 认为生产环境去掉编译器纯粹是"安全考虑"，说不出体积和性能这两个主要原因。

**延伸追问**：
- 如果候选人答对了，可追问：什么业务场景必须保留运行时编译？（服务端下发模板的低代码/CMS 场景）
- 如果候选人答错了，可引导：SFC 项目打包后的 .js 里还找得到 `<template>` 字符串吗？（找不到，已经是 render 函数）

**相关题目**：
- [FB-16-FS-B-904 模板编译的三个阶段](#FB-16-FS-B-904)
- [FB-16-EN-B-001 Vue CLI 和 Vite 创建项目的区别](#FB-16-EN-B-001)

**参考资源**：
- [Vue 官方文档 - 构建版本说明（dist 文件）](https://vuejs.org/api/compile-time-flags.html)
- [Vue 官方文档 - SFC 规范](https://vuejs.org/api/sfc-spec.html)

**口头回答版**：
> 运行时编译是把模板字符串带到浏览器里，由随包的 compiler 现场编译成渲染函数；预编译是用 SFC 加 Vite 或 webpack，构建时插件就把 template 编译好了，产物里只有 render 函数。生产环境不带编译器主要因为两点：一是体积，编译器白占十几 KB；二是性能，省掉启动时的现场编译。只有服务端下发模板这种场景才需要保留运行时编译。

---

<a id="FB-16-FS-B-906"></a>
### FB-16-FS-B-906：模板中的 {{ }} 插值最终编译成了什么？文本是如何更新的？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、模板编译、插值、文本节点、PatchFlag
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请以 `<p>&#123;&#123; msg &#125;&#125;</p>` 为例，说明插值表达式经模板编译后变成什么代码，以及 msg 变化后文本节点是如何被更新的。

**参考答案**：

**1. 编译产物**：

`&#123;&#123; msg &#125;&#125;` 不会被保留到运行时，编译器在 transform 阶段把插值节点转成表达式，generate 阶段生成调用 `toDisplayString` 的代码：

```js
// 模板：<p>&#123;&#123; msg &#125;&#125;</p>
// 编译结果（简化）：
import { createElementVNode, toDisplayString } from 'vue';

function render(_ctx) {
  return createElementVNode('p', null, toDisplayString(_ctx.msg), 1 /* TEXT */);
}
```

要点有三个：
- `_ctx.msg`：从组件渲染上下文读取数据（顶层 ref 在此自动解包）。
- `toDisplayString`：把值转成字符串（处理 null/undefined、对象转 JSON 等）。
- 末尾的 `1 /* TEXT */`：**PatchFlag**，告诉运行时"这个节点只有文本是动态的"。

**2. 更新流程**：

msg 变化 → 触发该组件的渲染 effect 重跑 → 产出新 vnode → `patch` 对比新旧两个 `<p>` 节点。由于 PatchFlag 是 `TEXT`，运行时**跳过属性对比**，直接对比两个节点的文本内容：

```js
// patchElement 中的简化逻辑
if (patchFlag & PatchFlags.TEXT) {
  if (oldVnode.children !== newVnode.children) {
    hostSetElementText(el, newVnode.children); // 即 el.textContent = ...
  }
}
```

最终落到一次原生的 `el.textContent = ...` 赋值。

**3. 对比 Vue 2**：Vue 2 没有 PatchFlag，更新时要对比节点的全部属性；Vue 3 靠编译期标记，把更新范围精确到"只改文本"。

**评分维度**：
- 能给出或描述编译产物（createElementVNode + toDisplayString + TEXT 标记）（40%）
- 能说明更新时凭 PatchFlag 跳过属性对比、直接更新文本（35%）
- 能说出最终落到原生 textContent 赋值（25%）

**常见错误**：
- 认为运行时仍保留 `&#123;&#123; &#125;&#125;` 占位符、靠正则替换更新文本（编译后插值已不复存在）。
- 认为每次更新都要重建整个 `<p>` 元素，说不出 textContent 原地更新和 PatchFlag 的跳过机制。
- 把 toDisplayString 说成"就是 toString"，不知道它还处理 null/undefined 与对象的序列化。

**延伸追问**：
- 如果候选人答对了，可追问：如果 `<p>` 上还有一个动态 class，编译产物会有什么变化？（PatchFlag 变为 TEXT|CLASS 组合）
- 如果候选人答错了，可引导：打包后的代码里搜得到 `&#123;&#123; msg &#125;&#125;` 这串字符吗？（搜不到，已被编译成函数调用）

**相关题目**：
- [FB-16-FS-B-904 模板编译的三个阶段](#FB-16-FS-B-904)
- [FB-16-FS-P-019 PatchFlag 与静态提升](#FB-16-FS-P-019)

**参考资源**：
- [Vue 官方文档 - Rendering Mechanism](https://vuejs.org/guide/extras/rendering-mechanism.html)
- [Vue Template Explorer（在线看编译产物）](https://template-explorer.vuejs.org/)

**口头回答版**：
> 插值不会留到运行时。`<p>&#123;&#123; msg &#125;&#125;</p>` 会被编译成 createElementVNode 调用，文本部分是 toDisplayString(_ctx.msg)，节点上打一个 TEXT 的 PatchFlag。msg 变了以后组件重跑渲染函数得到新 vnode，diff 时看到 TEXT 标记就跳过属性对比，直接对比文本，最后用一次 el.textContent 赋值完成更新。toDisplayString 还顺便处理了 null 和对象的序列化。

---

<a id="FB-16-FS-B-907"></a>
### FB-16-FS-B-907：@click 这样的指令在编译后去了哪里？事件最终如何绑定到 DOM？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue、03 Browser
**标签**：Vue 3、v-on、事件绑定、指令编译、事件缓存
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `@click="onClick"` 在模板编译后的产物形态，以及 Vue 最终是如何把事件监听器挂到真实 DOM 上的。

**参考答案**：

**1. 指令被"消化"成 props**：

`v-on:click`（`@click`）在 transform 阶段被转换为 vnode props 中一个 `onClick` 属性——**编译产物里已经没有"指令"这个概念了**：

```js
// 模板：<button @click="onClick">OK</button>
// 编译结果（简化）：
createElementVNode('button', {
  onClick: _cache[0] || (_cache[0] = $event => _ctx.onClick($event))
}, 'OK');
```

两个细节：
- 事件名映射规则：`@click` → `onClick`，`@mouse-enter` → `onMouseEnter`，即 `on` + 大写事件名。
- `_cache` 缓存：内联箭头函数每次渲染都会新建，编译器把它缓存下来，保证多次渲染传入**同一个函数引用**，避免子组件因 props 引用变化而误判需要更新。

**2. 挂载时绑定到 DOM**：

patch 阶段处理 props 时，发现 key 以 `on` 开头就识别为事件，调用 `patchEvent`，最终走到原生 API：

```js
// 简化理解
el.addEventListener('click', invoker);
```

Vue 并不是直接把用户函数传给 addEventListener，而是包了一层 `invoker` 函数：invoker 内部再调用真正的 handler。这样做的好处是**更新事件时只需替换 invoker 上挂的 handler 引用，不用 removeEventListener 再 addEventListener**，减少 DOM 操作。

**3. 更新与卸载**：
- 事件 handler 变化：只换 invoker.value，DOM 上的监听不动。
- 元素卸载：统一 removeEventListener，并清理 invoker。

**评分维度**：
- 能说明 v-on 编译后变成 vnode props 上的 onXxx 属性（35%）
- 能说出最终通过 addEventListener 绑定、且包了 invoker 层（35%）
- 能提到内联事件缓存及其目的（20%）
- 能说明事件名到 onXxx 的映射规则（10%）

**常见错误**：
- 认为运行时还存在"v-on 指令对象"在逐次解析指令，不了解指令在编译期已被转换掉。
- 认为每次更新事件都要 removeEventListener 再重新 addEventListener，不知道 invoker 包装层的存在。
- 认为 `@click` 在组件上等同于原生 click 事件监听，忽略组件上是自定义事件/透传属性的语义。

**延伸追问**：
- 如果候选人答对了，可追问：为什么缓存内联事件能避免子组件多余的重渲染？（函数引用不变，props 浅比较通过）
- 如果候选人答错了，可引导：编译产物中 button 的第二个参数（props 对象）里的 onClick 是什么类型？（函数，作为 prop 传递）

**相关题目**：
- [FB-16-FS-B-904 模板编译的三个阶段](#FB-16-FS-B-904)
- [FB-16-CO-B-010 v-bind 和 v-on 的简写](#FB-16-CO-B-010)

**参考资源**：
- [Vue 3 源码 - patchEvent](https://github.com/vuejs/core/blob/main/packages/runtime-dom/src/modules/events.ts)
- [Vue 官方文档 - 事件处理](https://vuejs.org/guide/essentials/event-handling.html)

**口头回答版**：
> @click 在编译期就被消化掉了，变成 vnode props 里的一个 onClick 函数属性，运行时根本没有指令这回事。patch 时发现 key 以 on 开头就当事件处理，最终调原生 addEventListener，但不直接传用户函数，而是包一层 invoker，这样换 handler 时只换引用、不用解绑再绑定。另外内联箭头函数会被编译器缓存，保证每次渲染函数引用不变，避免子组件被误判需要更新。

---

<a id="FB-16-FS-B-908"></a>
### FB-16-FS-B-908：v-bind 动态属性是如何工作的？class 和 style 绑定为什么可以传对象和数组？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、v-bind、动态属性、class 绑定、style 绑定
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `:id="uid"`、`:class="{ active: isActive }"` 这类 v-bind 绑定的编译产物，以及更新时属性是如何被同步到 DOM 的；并解释 class/style 绑定的对象、数组语法为什么能工作。

**参考答案**：

**1. 编译产物**：

v-bind 同样被消化为 vnode props 上的普通属性，但会带 PatchFlag 标记动态性：

```js
// 模板：<div :id="uid" :class="cls">x</div>
// 编译结果（简化）：
createElementVNode('div', { id: _ctx.uid, class: normalizeClass(_ctx.cls) }, 'x', 8 /* PROPS */, ['id']);
```

注意末尾多了 `"id"`——这是 **dynamicProps 列表**：因为 `:id` 是动态键值对，编译器无法静态确定 id 一定存在（v-bind 对象语法时键都是动态的），运行时 diff 只对比列表里列出的动态属性。静态已知的动态绑定（如固定的 `:id="uid"`）则用 CLASS/STYLE/PROPS 等 PatchFlag 精确标记。

**2. 更新流程**：

渲染 effect 重跑 → 新 vnode 与旧 vnode 对比 props 中标记为动态的属性 → 变化的属性通过 `patchProp` 分发处理：
- 普通属性：`el.setAttribute(key, value)`
- DOM property（如 value、checked）：直接赋值 `el.value = ...`
- class：`el.className = normalizeClass(value)`
- style：合并后逐个写 `el.style.xxx`

**3. class/style 为什么支持对象和数组语法**：

因为 vnode props 进入 DOM 前会经过 `normalizeClass` / `normalizeStyle` 归一化：

```js
// 简化逻辑
function normalizeClass(value) {
  if (typeof value === 'string') return value;
  if (Array.isArray(value)) return value.map(normalizeClass).filter(Boolean).join(' ');
  if (typeof value === 'object')
    return Object.keys(value).filter(k => value[k]).join(' ');
  return '';
}

normalizeClass(['a', { b: true, c: false }]); // => 'a b'
```

也就是说"对象/数组语法"不是模板引擎的黑魔法，只是编译产物里包了一层归一化函数，运行时把各种形态统一转成字符串再赋给 className / style。

**评分维度**：
- 能说明 v-bind 编译为 vnode props 属性并带动态标记（30%）
- 能说出 patchProp 对普通属性 / DOM property / class / style 的分发处理（30%）
- 能用 normalizeClass/normalizeStyle 解释对象、数组语法的归一化过程（40%）

**常见错误**：
- 认为 `:class="{ active: x }"` 的对象语法是模板编译期展开的，说不出运行时 normalizeClass 归一化这一层。
- 混淆 attribute 与 property，认为所有绑定都走 setAttribute（如 value、checked 实际是直接赋 DOM property）。
- 认为动态属性更新时会全量对比所有 props，忽略 PatchFlag / dynamicProps 只对比动态部分的机制。

**延伸追问**：
- 如果候选人答对了，可追问：为什么动态绑定太多时优化效果会退化？（动态键需 FULL_PROPS 全量 diff）
- 如果候选人答错了，可引导：`:class="['a', { b: ok }]"` 最终赋给 DOM 的是什么类型？（拼好的字符串）

**相关题目**：
- [FB-16-FS-B-906 插值的编译产物](#FB-16-FS-B-906)
- [FB-16-CO-B-010 v-bind 和 v-on 的简写](#FB-16-CO-B-010)

**参考资源**：
- [Vue 官方文档 - Class 与 Style 绑定](https://vuejs.org/guide/essentials/class-and-style.html)
- [Vue 3 源码 - normalizeProps](https://github.com/vuejs/core/blob/main/packages/shared/src/normalizeProp.ts)

**口头回答版**：
> v-bind 编译后就是 vnode props 上的属性，动态的部分用 PatchFlag 或 dynamicProps 列表标出来，diff 时只对比这些动态项。更新时 patchProp 按类型分发：普通属性走 setAttribute，value 这类 DOM property 直接赋值，class 和 style 则先经 normalizeClass、normalizeStyle 归一化。对象和数组语法能工作，就是因为这两个函数会把各种形态统一转成字符串再写到 className 或 style 上。

---

<a id="FB-16-FS-B-909"></a>
### FB-16-FS-B-909：v-if / v-else 在编译后变成了什么？条件切换时 DOM 经历了什么？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、v-if、条件渲染、编译产物、Block
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `v-if / v-else-if / v-else` 编译后的代码形态，以及条件变化时框架对 DOM 做了什么操作。

**参考答案**：

**1. 编译产物：三元表达式嵌套**：

```js
// 模板：
// <p v-if="ok">A</p>
// <p v-else-if="loading">B</p>
// <p v-else>C</p>
//
// 编译结果（简化）：
(_ctx.ok)
  ? createElementVNode('p', null, 'A')
  : (_ctx.loading)
    ? createElementVNode('p', null, 'B')
    : createElementVNode('p', null, 'C')
```

v-if 链被编译成嵌套三元表达式，整个结构包在一个 **Block** 里（带 `STABLE_FRAGMENT` 类标记），保证 diff 时把它当作一个动态分支整体处理。

**2. 条件切换时的 DOM 操作**：

假设 `ok` 从 true 变 false 且 loading 为 false：
1. 渲染 effect 重跑，三元表达式求值结果从"A 分支 vnode"变成"C 分支 vnode"。
2. diff 发现分支换了（vnode 的 key/shape 不同），**卸载旧分支**：移除旧 `<p>` 元素，同时走完整的卸载流程（指令 unmounted 钩子、组件的话走 unmount 生命周期）。
3. **挂载新分支**：创建新 `<p>` 插入 DOM。

关键认知：**v-if 的切换是真实的销毁与重建**，不是 display 控制。旧 DOM 节点被移除，新节点重新创建——所以 v-if 适合低频切换；高频显隐应用 v-show（编译为 style 绑定，只切 `display`）。

**3. 与 template 包裹符**：`<template v-if>` 不产生真实元素，编译为 Fragment 分支，只包裹子节点。

**评分维度**：
- 能给出或描述"嵌套三元表达式"这一编译形态（35%）
- 能说明切换时旧分支卸载、新分支挂载的完整过程（35%）
- 能点明 v-if 是真实销毁重建、与 v-show 仅切 display 的本质区别（30%）

**常见错误**：
- 认为 v-if 切换只是控制 CSS 显示隐藏，与 v-show 实现混为一谈。
- 认为 v-else 分支在运行时是独立的指令判断，说不出三元嵌套的编译形态。
- 忽略分支切换会触发组件完整的卸载/挂载生命周期，认为组件状态会保留。

**延伸追问**：
- 如果候选人答对了，可追问：为什么 v-if 和 v-for 不建议写在同一元素上？（引出优先级问题）
- 如果候选人答错了，可引导：ok 变 false 后，原来那个 `<p>` 元素还在 DOM 里吗？（不在，被移除并重建新分支）

**相关题目**：
- [FB-16-CO-B-004 v-if 和 v-show 的区别](#FB-16-CO-B-004)
- [FB-16-FS-B-910 v-if 与 v-for 的优先级](#FB-16-FS-B-910)

**参考资源**：
- [Vue 官方文档 - 条件渲染](https://vuejs.org/guide/essentials/conditional.html)
- [Vue Template Explorer](https://template-explorer.vuejs.org/)

**口头回答版**：
> v-if 链编译后就是嵌套三元表达式，每个分支对应一段创建 vnode 的代码。条件变了，渲染函数重跑后三元求值结果换成另一个分支的 vnode，diff 发现分支不同就把旧分支卸载——真实地从 DOM 移除元素、走完卸载流程，再创建新分支插进去。所以 v-if 是销毁重建，不是 display 控制，高频显隐该用 v-show。

---

<a id="FB-16-FS-B-910"></a>
### FB-16-FS-B-910：v-if 和 v-for 写在同一个元素上会发生什么？优先级如何？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、v-if、v-for、指令优先级、模板编译
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从编译层面解释：当 v-if 和 v-for 写在同一元素上时，Vue 3 中哪个先生效？为什么官方不推荐这种写法？

**参考答案**：

**1. Vue 3 的优先级：v-if 先于 v-for**：

编译器处理同一元素上的多个指令时有固定顺序，Vue 3 中 **v-if 的优先级高于 v-for**（与 Vue 2 相反，Vue 2 中 v-for 优先）。编译产物相当于：

```js
// 模板：<li v-if="ok" v-for="item in list">&#123;&#123; item.name &#125;&#125;</li>
// 编译结果（伪代码）：
_ctx.ok
  ? renderList(_ctx.list, (item) => createElementVNode('li', null, toDisplayString(item.name)))
  : createCommentVNode() // v-if 为假时的占位注释节点
```

即外层是 if 判断，内层才是 list 循环。

**2. 由此产生的经典坑**：

v-if 先求值时，**v-for 的循环变量还不存在**。上面例子若写成 `v-if="item.active"`（想用循环变量做条件），编译后 `item` 在 if 求值作用域里是 undefined，直接报错或得到意外结果。

**3. 官方不推荐的原因**：
- **优先级反直觉**：Vue 2 和 Vue 3 优先级相反，代码可读性差、迁移易出 bug。
- **作用域陷阱**：v-if 拿不到 v-for 的循环变量。
- **性能浪费**：即便条件只依赖外层数据，每次渲染仍要同时建立两层结构。

**4. 推荐写法**：
- 想"按条件过滤列表"：先用 computed 过滤，再 v-for 渲染过滤结果：

```vue
<template>
  <li v-for="item in activeList" :key="item.id">&#123;&#123; item.name &#125;&#125;</li>
</template>
<script setup>
import { computed, ref } from 'vue';
const list = ref([{ id: 1, name: 'a', active: true }, { id: 2, name: 'b', active: false }]);
const activeList = computed(() => list.value.filter(i => i.active));
</script>
```

- 想"整个列表按条件显隐"：把 v-if 挪到外层 `<template>` 包裹符上，与 v-for 分层。

**评分维度**：
- 能明确说出 Vue 3 中 v-if 优先于 v-for（30%）
- 能从编译产物（if 包 for）解释"v-if 拿不到循环变量"的报错原因（35%）
- 能给出 computed 过滤或 template 分层的正确替代写法（35%）

**常见错误**：
- 按 Vue 2 的经验回答"v-for 优先"，不知道 Vue 3 中优先级已经反转。
- 认为 `v-if="item.active"` 与 v-for 同元素能正常工作，不知道 if 求值时 item 尚不存在。
- 给出的"解决方案"是再加一层 div 包 v-if，没有意识到 computed 过滤才是过滤场景的正解。

**延伸追问**：
- 如果候选人答对了，可追问：Vue 2 中两者优先级相反，这会导致什么迁移问题？（依赖 v-for 优先的代码在 Vue 3 中直接报错）
- 如果候选人答错了，可引导：编译产物里 if 和 renderList 谁在外层？外层的表达式能访问内层回调的参数吗？

**相关题目**：
- [FB-16-FS-B-909 v-if 的编译产物](#FB-16-FS-B-909)
- [FB-16-CO-B-005 v-for 中 key 的作用](#FB-16-CO-B-005)

**参考资源**：
- [Vue 官方文档 - v-if 与 v-for](https://vuejs.org/guide/essentials/list.html#v-for-with-v-if)
- [Vue 官方文档 - 列表渲染](https://vuejs.org/guide/essentials/list.html)

**口头回答版**：
> Vue 3 里 v-if 优先于 v-for，跟 Vue 2 正好反过来。编译产物是外层 if、内层 renderList，所以 v-if 的表达式里根本拿不到 item 这个循环变量，写了就报错。官方不推荐同写，一是优先级反直觉且两版相反，二是性能浪费。想过滤列表就用 computed 先过滤再循环；想整体显隐就把 v-if 挪到外层 template 上。

---

<a id="FB-16-FS-B-911"></a>
### FB-16-FS-B-911：props 单向数据流在框架层面是如何保证的？子组件直接改 props 会发生什么？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、props、单向数据流、组件通信、响应式
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从实现层面说明 Vue 3 的 props 是如何传给子组件的，框架用什么机制约束"单向数据流"，子组件直接修改 props 会发生什么？

**参考答案**：

**1. props 的传递与响应式**：

父组件渲染时把绑定值放进子组件 vnode 的 props；子组件实例上有一个 `props` 对象，它是**浅层响应式（shallowReactive）的代理**——父组件更新绑定值时，子组件 props 随之更新并触发子组件重渲染。这就是"父 → 子"方向的流动。

**2. 单向约束的实现：props 是只读的**：

子组件拿到的 props 代理被设置为**只读**。开发环境下直接赋值会触发警告且不生效：

```js
// 子组件中
props.title = 'new'; // ⚠️ 开发环境警告：Set operation on key "title" failed: target is readonly
```

生产环境为了性能去掉了警告，但赋值依然不会回传给父组件——修改被静默吞掉，父子数据就此脱节。

**3. 为什么这样设计**：

- 数据流向可预测：状态归属父组件，子组件只是"消费者"，出问题时只需沿一个方向排查。
- 避免循环更新：子改父、父又推子，容易形成难以调试的更新环路。

**4. 需要"子改父"时的正确姿势**：
- **emit 事件**：子组件 `emit('update:title', val)`，父组件监听后自己改数据（v-model 就是这套的语法糖）。
- **v-model / defineModel**：双向绑定的显式约定。
- **父传回调函数**：把修改逻辑作为 prop 传下去。

```vue
<!-- 子组件 -->
<script setup>
const props = defineProps(['title']);
const emit = defineEmits(['update:title']);
function onInput(e) {
  emit('update:title', e.target.value); // 通知父组件，由父组件改
}
</script>
```

**评分维度**：
- 能说明 props 是浅响应式代理、父更新会驱动子更新（30%）
- 能说明子组件侧 props 只读、开发环境赋值告警（35%）
- 能解释单向数据流的设计动机（可预测、避免环路）（15%）
- 能给出 emit / v-model 等正确的反向通信方式（20%）

**常见错误**：
- 认为直接改 props 能同步回父组件，实测生产环境静默失败。
- 用"改 props 里嵌套对象的属性"来绕过，并说这"符合单向数据流"——这只是 readonly 浅层拦截的漏洞，深层对象引用共享，改了依然污染父组件数据。
- 认为需要子改父时应该给子组件传整个父组件实例或 this，破坏组件封装。

**延伸追问**：
- 如果候选人答对了，可追问：为什么修改 props 深层对象的属性不会报警但仍然危险？（readonly 是浅层的，引用共享导致父组件数据被污染）
- 如果候选人答错了，可引导：子组件里执行 `props.x = 1` 后，父组件的数据会变吗？开发控制台有什么提示？

**相关题目**：
- [FB-16-CO-B-007 组件间通信方式](#FB-16-CO-B-007)
- [FB-16-CO-P-024 defineModel](#FB-16-CO-P-024)

**参考资源**：
- [Vue 官方文档 - Props](https://vuejs.org/guide/components/props.html)
- [Vue 官方文档 - One-Way Data Flow](https://vuejs.org/guide/components/props.html#one-way-data-flow)

**口头回答版**：
> 父组件把值放进子组件 vnode 的 props，子组件拿到的是一个浅响应式、且只读的代理。父改值，子自动更新；子直接赋值，开发环境报 readonly 警告且不生效，生产环境则静默吞掉。这样设计是让数据流向可预测、避免循环更新。真要子改父，就走 emit 事件或 v-model，由父组件自己改数据。注意改 props 深层对象的属性虽然浅层 readonly 拦不住，但会污染父组件数据，属于反模式。

---

<a id="FB-16-FS-B-912"></a>
### FB-16-FS-B-912：emit 自定义事件的底层实现是什么？和原生 DOM 事件有什么区别？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue、03 Browser
**标签**：Vue 3、emit、自定义事件、组件通信
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明子组件 `emit('change', val)` 调用后，框架内部发生了什么？组件自定义事件与原生 DOM 事件（addEventListener/dispatchEvent）是同一套机制吗？

**参考答案**：

**1. emit 的本质：调用 props 里的回调函数**：

父组件模板写 `<Child @change="onChange" />`，编译后 `@change` 变成子组件 vnode props 上的 `onChange` 函数属性。子组件的 `emit('change', val)` 实现非常直白——**从 props 里找出 `onChange` 并调用它**：

```js
// emit 的简化实现
function emit(instance, event, ...args) {
  const handlerName = `on${event[0].toUpperCase()}${event.slice(1)}`; // change -> onChange
  const handler = instance.props[handlerName];
  handler && handler(...args); // 直接调用父组件传入的函数
}
```

所以自定义事件**没有事件对象、没有冒泡、没有 dispatchEvent**——它只是一次"约定好名字的函数调用"，属于发布订阅的极简形态。

**2. 与原生 DOM 事件的区别**：

| 维度 | 组件自定义事件 | 原生 DOM 事件 |
|------|--------------|--------------|
| 机制 | 调用 props 上的 onXxx 函数 | addEventListener / dispatchEvent |
| 事件对象 | 没有 Event 对象，参数原样传递 | 有 Event 对象（target、bubbles 等） |
| 冒泡 | 不冒泡，只在父子组件间 | 沿 DOM 树冒泡/捕获 |
| 注册位置 | 编译期转为 props | 运行时挂在元素上 |

**3. 容易混淆的一点**：`@click` 写在**原生元素**上时是真正的 DOM 事件（走 addEventListener）；写在**组件标签**上时默认是自定义事件（走 props 回调）。组件透传（fallthrough）时未声明的事件会落到组件根元素上变回原生监听，这是两套语义交汇的地方。

**4. 额外机制**：`emits` 选项声明后，emit 时会先校验事件是否声明过，未声明的事件会被当作透传属性处理。

**评分维度**：
- 能说明 emit 是查找并调用 props 中 onXxx 函数（40%）
- 能对比自定义事件与原生事件在无冒泡、无 Event 对象上的差异（30%）
- 能区分 @click 在原生元素与组件标签上的两种语义（30%）

**常见错误**：
- 认为组件事件基于 EventTarget/dispatchEvent 实现，能冒泡到祖父组件。
- 认为 emit 的第一个参数会变成事件对象的 type，期待处理函数收到 Event 实例（实际收到的是 emit 透传的原始参数）。
- 混淆"组件上未声明的 @click 透传到根元素"与"已声明为 emits 的自定义事件"，导致同一个 @click 在不同声明下行为不同却毫无察觉。

**延伸追问**：
- 如果候选人答对了，可追问：为什么 emits 声明后 @click 就不再透传到根元素了？（声明后该事件从 fallthrough attrs 中排除）
- 如果候选人答错了，可引导：emit('change', 1) 时父组件的 onChange 收到的参数是什么？是一个事件对象吗？（收到数字 1，原样透传）

**相关题目**：
- [FB-16-CO-B-014 $emit 和 defineEmits 的区别](#FB-16-CO-B-014)
- [FB-16-FS-B-907 v-on 事件绑定原理](#FB-16-FS-B-907)

**参考资源**：
- [Vue 官方文档 - 组件事件](https://vuejs.org/guide/components/events.html)
- [Vue 3 源码 - componentEmits.ts](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/componentEmits.ts)

**口头回答版**：
> emit 的实现很直白：父组件写的 @change 编译后就是子组件 props 上的 onChange 函数，子组件 emit('change', val) 就是把这个函数找出来调用。所以它没有事件对象、不冒泡，跟原生 DOM 事件完全是两套机制。要注意的是 @click 写在原生标签上是真 DOM 事件，写在组件上默认是自定义事件；组件没声明 emits 时事件还会透传到根元素变回原生监听。

---

<a id="FB-16-FS-B-913"></a>
### FB-16-FS-B-913：生命周期钩子在框架内部是如何被注册和调用的？setup 为什么比 beforeCreate 还早？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、生命周期、setup、组件实例
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Vue 3 组件从创建到挂载过程中，各生命周期钩子的注册与触发机制，并解释为什么 `setup()` 的执行早于 `beforeCreate`。

**参考答案**：

**1. 钩子的注册机制**：

Composition API 的 `onMounted` 等函数，本质是把回调登记到**当前组件实例**的对应钩子数组上：

```js
// 简化理解
function onMounted(hook) {
  currentInstance.mounted.push(hook); // 登记到实例的钩子数组
}
```

这解释了为什么这些函数**只能在 setup 或渲染期间同步调用**——它们依赖"当前正在初始化的实例"这个全局上下文，异步回调里调用就找不到实例了（会报警告）。

Options API 的 `mounted() {}` 则是在创建实例时从组件选项上收集，最终也归并进同一套实例钩子数组，两边混用时按顺序一起触发。

**2. 触发机制**：

渲染器在组件生命周期的关键节点统一调用 `invokeArrayHooks(instance.xxx)`：挂载前调 beforeMount 数组、挂载后调 mounted 数组、卸载前后同理。

**3. setup 为什么早于 beforeCreate**：

Vue 3 组件初始化顺序是：**创建实例 → 初始化 props/slots → 执行 setup() → 应用 Options API（此时才调 beforeCreate、created）**。

setup 被设计为 Composition API 的入口，它在组件选项被处理**之前**执行——此时 data、methods、computed 都还没初始化，所以：
- setup 里没有 `this`（实例的选项还没装配完，this 无意义）。
- 对 Composition API 用户来说，setup 本身就覆盖了 beforeCreate/created 的职责，**这两个钩子在 Composition API 中没有对应的 onXxx 函数**（onBeforeMount 直接从挂载前开始）。

**4. 完整顺序（Composition API 视角）**：

setup → onBeforeMount → onMounted → （更新时）onBeforeUpdate → onUpdated → （卸载时）onBeforeUnmount → onUnmounted。

**评分维度**：
- 能说明 onXxx 是把回调注册到当前实例的钩子数组（30%）
- 能解释为什么钩子函数必须在 setup 同步期间调用（依赖当前实例上下文）（25%）
- 能说明 setup 在 Options 处理之前执行、故无 this（30%）
- 能说出 beforeCreate/created 在 Composition API 中由 setup 本身覆盖（15%）

**常见错误**：
- 在 setTimeout 等异步回调里调 onMounted，疑惑为什么钩子没注册上或控制台报警告。
- 在 setup 里用 this 访问 data，得到 undefined 后认为"this 指向 window"。
- 认为 Composition API 也有 onBeforeCreate / onCreated 两个钩子，不知道 setup 本身就替代了它们。

**延伸追问**：
- 如果候选人答对了，可追问：异步操作完成后想注册卸载清理逻辑怎么办？（在 setup 同步阶段先注册 onUnmounted，异步回调里只改状态）
- 如果候选人答错了，可引导：onMounted 内部需要知道"给哪个组件注册"，这个组件信息从哪来？（当前正在 setup 的实例，故必须同步调用）

**相关题目**：
- [FB-16-CO-A-012 生命周期钩子在 Composition API 中的使用](#FB-16-CO-A-012)
- [FB-16-CO-A-024 组件卸载时的副作用处理](#FB-16-CO-A-024)

**参考资源**：
- [Vue 官方文档 - 生命周期钩子](https://vuejs.org/guide/essentials/lifecycle.html)
- [Vue 3 源码 - apiLifecycle.ts](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/apiLifecycle.ts)

**口头回答版**：
> onMounted 这类函数就是把回调 push 到当前组件实例的钩子数组上，渲染器到对应节点统一遍历调用。因为靠"当前实例"这个上下文，所以必须在 setup 同步阶段调用，异步回调里调会丢上下文。setup 比 beforeCreate 早，是因为初始化顺序是先 setup、后处理 Options，此时 data 还没装配，所以 setup 里没有 this；对 Composition API 用户，setup 本身就顶掉了 beforeCreate 和 created。

---

<a id="FB-16-FS-B-914"></a>
### FB-16-FS-B-914：父子组件挂载、更新、卸载时，生命周期钩子的执行顺序是什么？为什么是这个顺序？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：16 Vue
**标签**：Vue 3、生命周期、父子组件、执行顺序
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请写出父子组件在挂载、更新、卸载三个阶段各自的生命周期执行顺序，并从渲染器的工作方式解释为什么是这个顺序。

**参考答案**：

**1. 挂载阶段**：

```
父 beforeCreate → 父 created → 父 beforeMount
  → 子 beforeCreate → 子 created → 子 beforeMount → 子 mounted
→ 父 mounted
```

口诀：**父"前"子"后"**——父组件的 beforeXxx 先于子组件，子组件的 mounted 先于父组件的 mounted。

原因：渲染器是深度优先的递归过程。父组件 setup 执行完、开始挂载时，遇到子组件 vnode 就**先递归挂载子组件**，子组件 DOM 全部就绪返回后，父组件的挂载才算完成——所以父 mounted 时能保证子组件已经挂载完毕、可以安全访问子组件 DOM。

**2. 更新阶段**：

```
父 beforeUpdate → 子 beforeUpdate → 子 updated → 父 updated
```

同样是父组件的更新包裹子组件的更新。

**3. 卸载阶段**：

```
父 beforeUnmount → 子 beforeUnmount → 子 unmounted → 父 unmounted
```

**4. 实践意义**：
- 父组件 mounted 里可以安全地通过 template ref 拿到子组件实例/DOM。
- 子组件 mounted 里**不要假设父组件已挂载完**（父 mounted 还没执行），如果子组件逻辑依赖父组件 mounted 后的状态，需要重新设计（一般用 props 或 nextTick）。
- 卸载顺序保证了子组件清理副作用（定时器、监听器）先于父组件销毁。

**评分维度**：
- 能正确写出挂载阶段的完整顺序（40%）
- 能从渲染器递归挂载解释"父 before 先、父 mounted 后"（30%）
- 能说出更新、卸载阶段遵循同样规律（15%）
- 能给出实践推论（父 mounted 可访问子 DOM 等）（15%）

**常见错误**：
- 把顺序记成"父组件全部生命周期走完再轮到子组件"，实际父组件在 beforeMount 后会暂停、等子组件挂载完才执行自己的 mounted。
- 在子组件 mounted 里读取父组件 mounted 才初始化的数据，出现 undefined 却不知原因。
- 认为兄弟组件间的 mounted 顺序有框架保证，实际只取决于模板中的渲染顺序，不应依赖。

**延伸追问**：
- 如果候选人答对了，可追问：如果子组件是异步组件（defineAsyncComponent），父组件 mounted 时子组件一定挂载完了吗？（不一定，异步组件可能还没加载完）
- 如果候选人答错了，可引导：渲染器挂载父组件时遇到子组件 vnode，是先插父的 DOM 还是先处理子的？（先递归处理子）

**相关题目**：
- [FB-16-FS-B-913 生命周期钩子的注册与调用机制](#FB-16-FS-B-913)
- [FB-16-CO-A-012 生命周期钩子概览](#FB-16-CO-A-012)

**参考资源**：
- [Vue 官方文档 - 生命周期图示](https://vuejs.org/guide/essentials/lifecycle.html#lifecycle-diagram)
- [Vue 3 源码 - renderer.ts](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/renderer.ts)

**口头回答版**：
> 规律是"父前子后"：挂载时父 beforeCreate、created、beforeMount 先走，然后递归挂子组件，子的全套走完，最后才是父 mounted。因为渲染器是深度优先的，父组件挂到一半遇到子组件就先挂子组件，所以父 mounted 时子组件肯定挂好了，可以安全拿子组件的 ref。更新和卸载阶段也遵循同样的包裹规律。反过来注意：子组件 mounted 里不能假设父组件已 mounted。

---

<a id="FB-16-FS-B-915"></a>
### FB-16-FS-B-915：computed 的缓存是怎么实现的？为什么依赖不变时不会重新计算？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、computed、缓存、惰性求值、响应式
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从实现原理上解释 Vue 3 中 computed 的缓存机制：它何时计算、何时直接返回缓存值、依赖变化后如何失效重算？

**参考答案**：

computed 的内部是一个**带调度器的惰性 effect + dirty 标记**，核心是三个状态切换：

**1. 创建时不计算（惰性）**：

`computed(getter)` 返回一个 ref 对象，但 getter 此时**不会执行**。只有第一次访问 `.value` 时才真正求值。

**2. 首次访问：计算 + 缓存 + 依赖收集**：

第一次读 `.value` 时执行 getter。执行过程中读到的响应式数据（如 `count.value`）会把这个 computed 的 effect 收集为依赖。结果存入内部缓存，`dirty` 置为 false。

```js
// 简化实现
function computed(getter) {
  let value;
  let dirty = true; // 脏标记：true 表示需要重算
  const runner = effect(getter, {
    lazy: true,
    scheduler() { dirty = true; } // 依赖变化时不立刻重算，只标脏
  });
  return {
    get value() {
      if (dirty) {
        value = runner(); // 重新计算
        dirty = false;
      }
      return value; // 不脏直接返回缓存
    }
  };
}
```

**3. 依赖变化：标脏，而非立即重算**：

`count.value++` 触发依赖通知，computed 的 scheduler 只把 `dirty` 设回 true——**不立刻重算 getter**。等下次有人读 `.value` 时发现 dirty 为 true，才重新执行 getter 并缓存新结果。

**所以"缓存"的完整含义**：
- 依赖没变：无论读多少次 `.value`，都只返回缓存，getter 一次不多跑——这就是与 methods 的本质区别（methods 每次调用都执行）。
- 依赖变了：也只是标脏，真正的重算推迟到下次读取，避免"改了但没人看"的无效计算。

**补充**：computed 自身也是响应式的——它标脏后会通知依赖它的组件渲染 effect，所以视图能跟着更新。

**评分维度**：
- 能说明 computed 是惰性 effect、创建时不计算（25%）
- 能讲清 dirty 标记机制：依赖变化只标脏、读取时才按需重算（45%）
- 能借此解释 computed 与 methods 的差异（缓存 vs 每次执行）（30%）

**常见错误**：
- 认为依赖一变 computed 就立即重新计算（实际是标脏，等读取时才重算）。
- 认为 computed 的缓存靠"缓存模板渲染结果"，说不出 dirty 标记这层机制。
- 在 computed getter 里写副作用（发请求、改其他状态），违背纯函数约定，导致缓存语义失效、行为不可预测。

**延伸追问**：
- 如果候选人答对了，可追问：如果组件渲染时根本没用到某个 computed，它的 getter 会执行吗？（不会，惰性求值，没人读 .value 就不算）
- 如果候选人答错了，可引导：count 变了之后、下次读 double 之前，getter 执行了吗？（没有，只是标了 dirty）

**相关题目**：
- [FB-16-CO-B-006 computed、methods 和 watch 的区别](#FB-16-CO-B-006)
- [FB-16-CO-B-011 computed 的 setter](#FB-16-CO-B-011)

**参考资源**：
- [Vue 官方文档 - 计算属性缓存 vs 方法](https://vuejs.org/guide/essentials/computed.html#computed-caching-vs-methods)
- [Vue 3 源码 - computed.ts](https://github.com/vuejs/core/blob/main/packages/reactivity/src/computed.ts)

**口头回答版**：
> computed 是个惰性 effect 加 dirty 标记。创建时不算，第一次读 .value 才执行 getter，结果缓存起来、dirty 置 false。之后依赖变了，调度器只是把 dirty 标回 true，不立刻重算；等下次有人读 .value，发现脏才重算并缓存。所以依赖不变时读多少次都是直接返回缓存，这跟 methods 每次调用都执行是本质区别。getter 里别写副作用，不然缓存语义就乱了。

---

<a id="FB-16-FS-B-916"></a>
### FB-16-FS-B-916：watch 的实现依赖什么？回调为什么能拿到新值和旧值？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、watch、副作用、新旧值、响应式
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Vue 3 中 `watch(source, cb)` 的实现原理：source 是如何被"监听"的？回调参数中的 newValue / oldValue 分别从哪里来？

**参考答案**：

**1. watch 建立在 effect 之上**：

watch 内部创建一个 effect，把"读取 source"这件事包进去执行，从而完成依赖收集：

```js
// watch(() => state.count, (n, o) => {...}) 的简化实现
function watch(getter, cb) {
  let oldValue;
  const runner = effect(getter, {
    scheduler() {
      const newValue = runner(); // 依赖变了，重新求值
      cb(newValue, oldValue);    // 用新值和保存的旧值调回调
      oldValue = newValue;       // 滚动更新旧值
    }
  });
  oldValue = runner(); // 首次执行：收集依赖 + 记录初始值
}
```

要点：
- **依赖收集**：effect 执行 getter（如 `() => state.count`）时读取了 `state.count`，于是被登记为该属性的依赖。这就是为什么 source 写成 getter 函数才能精确指定监听目标。
- **触发**：source 变化 → effect 被调度 → 重新执行 getter 得到**新值**，与上次保存的**旧值**一起传给回调。
- **新旧值的来源**：没有任何黑魔法，oldValue 就是上一轮 effect 执行结果的**闭包缓存**，每次回调后滚动更新。

**2. 默认是"变化后异步触发"**：

watch 的回调默认在组件更新**之前**、微任务时机执行（flush: 'pre'），不是同步的——同步连续改三次 count，回调只执行一次，拿到的是最终值。需要同步触发可传 `flush: 'sync'`。

**3. 监听 reactive 对象的特殊性**：直接 watch 一个 reactive 对象会隐式强制 deep（遍历所有属性建立依赖），且新旧值指向同一个对象引用（对象内部被原地修改，新旧值相等），需要区分新旧时应改用 getter 返回快照或拷贝。

**评分维度**：
- 能说明 watch 基于 effect 收集依赖、getter 形式指定监听源（35%）
- 能讲清新值来自重跑 getter、旧值来自上轮结果的闭包缓存（40%）
- 能提到默认 flush 时机（pre，微任务，合并触发）（25%）

**常见错误**：
- 认为 watch 是靠"轮询对比"发现变化的，说不出 effect 依赖收集机制。
- watch 一个 reactive 对象后疑惑为什么 newVal 和 oldVal 完全相等，不知道是同一对象引用被原地修改。
- 以为回调同步触发，在回调里读到"中间态"，实际多次修改只触发一次回调。

**延伸追问**：
- 如果候选人答对了，可追问：watch 的 getter 里访问多个属性，其中任何一个变化都会触发回调吗？（会，依赖收集是 getter 内所有被读取的响应式属性）
- 如果候选人答错了，可引导：回调收到的 oldValue 是框架每次快照整个状态树得来的吗？（不是，只是上一轮 getter 的返回值被闭包存了下来）

**相关题目**：
- [FB-16-CO-A-010 watch 和 watchEffect 的区别](#FB-16-CO-A-010)
- [FB-16-CO-B-012 watch 的 deep 和 immediate 选项](#FB-16-CO-B-012)

**参考资源**：
- [Vue 官方文档 - 侦听器](https://vuejs.org/guide/essentials/watchers.html)
- [Vue 3 源码 - apiWatch.ts](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/apiWatch.ts)

**口头回答版**：
> watch 底层就是个 effect：把 source 的 getter 包进去执行，读到的响应式属性就完成依赖收集，同时记下初始值。之后依赖一变，重新跑 getter 得到新值，把新值和上次保存的旧值一起传给回调，再把旧值滚动更新。所以新旧值没有黑魔法，就是每轮结果的闭包缓存。注意回调默认在微任务里批量触发，连续改三次只回调一次；另外 watch 整个 reactive 对象时新旧值是同一个引用，会相等。

---

<a id="FB-16-FS-B-917"></a>
### FB-16-FS-B-917：插槽在编译后是什么？为什么说插槽内容是在父组件作用域编译的？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、插槽、slot、编译、作用域
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明父组件模板中 `<Child><p>&#123;&#123; msg &#125;&#125;</p></Child>` 的插槽内容，在编译后以什么形式传给子组件？为什么插槽里能访问父组件的 msg、却访问不到子组件的数据？

**参考答案**：

**1. 插槽编译为"函数"**：

插槽内容不是一段渲染好的结果，而是编译成**挂在子组件上的函数集合**（slots 对象）：

```js
// 父组件模板：<Child><p>&#123;&#123; msg &#125;&#125;</p></Child>
// 编译结果（简化）：
createVNode(Child, null, {
  default: () => [createElementVNode('p', null, toDisplayString(_ctx.msg))]
  //          ↑ 注意：箭头函数，尚未执行
});
```

子组件模板中的 `<slot />` 编译为 `renderSlot(slots, 'default')`——**子组件渲染到这里时才调用这个函数**，拿到父组件准备好的 vnode 数组并插入对应位置。

**2. 为什么是函数而不是直接传 vnode**：

函数形式带来两个好处：
- **惰性**：子组件没渲染 `<slot>`（比如被 v-if 挡住）时，插槽内容根本不执行，零开销。
- **作用域正确**：函数在**父组件的渲染上下文中定义**，闭包捕获的是父组件的 `_ctx`，所以 `&#123;&#123; msg &#125;&#125;` 读到的是父组件的 msg。

**3. 编译作用域规则**：

模板编译遵循"**内容写在哪，就在哪个组件的作用域编译**"。插槽内容写在父组件模板里，编译成的函数访问的就是父组件上下文；子组件的 setup 数据对这段内容不可见。想让插槽内容拿到子组件的数据，必须用**作用域插槽**——由子组件调用插槽函数时把数据作为参数传进去。

**评分维度**：
- 能说明插槽内容编译为 slots 对象上的函数、子组件 renderSlot 时调用（40%）
- 能说明函数闭包捕获父组件上下文，所以读到的是父组件数据（35%）
- 能提到函数形式的惰性好处（未渲染的插槽不执行）（25%）

**常见错误**：
- 认为插槽内容是"父组件渲染好的 HTML 字符串塞给子组件"，说不出函数传递与惰性执行。
- 在插槽内容里直接引用子组件数据（非作用域插槽），报错后归咎于"子组件没暴露"，不理解编译作用域规则。
- 认为 `<slot>` 只是"占位注释"，运行时做字符串替换，与实际 vnode 函数调用机制不符。

**延伸追问**：
- 如果候选人答对了，可追问：具名插槽在 slots 对象上是什么形态？（对象 key 即插槽名，如 slots.footer）
- 如果候选人答错了，可引导：父组件传给子组件的第二个参数是 props，第三个参数（children）里的 default 是什么类型？（函数）

**相关题目**：
- [FB-16-CO-A-017 插槽的类型与作用域插槽](#FB-16-CO-A-017)
- [FB-16-FS-B-918 作用域插槽的数据回传机制](#FB-16-FS-B-918)

**参考资源**：
- [Vue 官方文档 - 插槽](https://vuejs.org/guide/components/slots.html)
- [Vue 官方文档 - Render Functions & Slots](https://vuejs.org/guide/extras/render-function.html)

**口头回答版**：
> 插槽内容编译后是函数：父组件传给子组件一个 slots 对象，default 是个箭头函数，里面才是创建插槽 vnode 的代码。子组件渲染到 `<slot>` 时调 renderSlot 执行这个函数、把结果插进去。因为函数定义在父组件的渲染上下文里，闭包拿到的是父组件的数据，所以插槽里能访问父组件的 msg，访问不到子组件的数据——想拿子组件数据得用作用域插槽。函数形式还有个好处：插槽没被渲染时根本不执行，零开销。

---

<a id="FB-16-FS-B-918"></a>
### FB-16-FS-B-918：作用域插槽的数据是怎么从子组件"传回"父组件的？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：16 Vue
**标签**：Vue 3、作用域插槽、slot props、数据流
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请从编译产物角度说明作用域插槽的工作原理：子组件的数据如何出现在父组件编写的插槽内容中？这是否违背"单向数据流"？

**参考答案**：

**1. 机制：子组件调用插槽函数时传参**：

上一题已知插槽是函数。作用域插槽只是**给这个函数加了参数**——子组件渲染 `<slot>` 时把自己的数据作为参数传进去：

```js
// 子组件模板：<slot :row="item" :index="i" />
// 子组件编译产物（简化）：
renderSlot(slots, 'default', { row: item, index: i });
//                           ↑ 子组件把自己的数据作为参数对象传给插槽函数
```

父组件侧用 `v-slot="slotProps"` 接收的，正是这个参数对象：

```js
// 父组件模板：<Child v-slot="{ row }">&#123;&#123; row.name &#125;&#125;</Child>
// 父组件编译产物（简化）：
createVNode(Child, null, {
  default: (slotProps) => [toDisplayString(slotProps.row.name)]
  //          ↑ 插槽函数声明参数，子组件调用时注入
});
```

**2. 数据流向的真相**：

- 插槽**函数的定义**在父组件（拿到父的作用域）。
- 插槽**函数的调用**在子组件（注入子的数据作参数）。

所以作用域插槽里，"模板长什么样"由父决定，"填进去的数据"由子提供——本质是**函数参数传递**，一次调用时的数据交接。

**3. 是否违背单向数据流**：

不违背。这不是子组件"回写"父组件状态，而是子组件在**自己渲染过程中**把数据交给父组件定义的渲染函数使用，数据仍随渲染自上而下流动（父模板 → 渲染出包含子数据的视图）。它更接近 React 的 render props 模式。

**4. 典型用途**：列表/表格组件把"每行渲染成什么样"交给使用者，同时把每行数据回传——Element Plus 的 Table、Ant Design Vue 的 Table 都靠它。

**评分维度**：
- 能说明子组件通过 renderSlot 第三参把数据传给插槽函数（40%）
- 能说明父组件插槽函数通过参数接收、v-slot 解构的就是该参数对象（30%）
- 能解释这不违背单向数据流（函数参数传递，非状态回写）（30%）

**常见错误**：
- 认为作用域插槽是"子组件把数据挂到父组件作用域上"，说不出函数参数传递这一本质。
- 认为 v-slot 接收的数据可以在父组件 setup 里直接访问，不知道它只在插槽模板片段内有效。
- 把它归为"子改父"的反模式，混淆渲染期数据交接与状态修改。

**延伸追问**：
- 如果候选人答对了，可追问：列表场景下每一行调用一次插槽函数，参数是同一个对象吗？（每行独立传参，互不影响）
- 如果候选人答错了，可引导：父组件写的插槽内容编译成函数，这个函数是谁在什么时候调用的？（子组件渲染 slot 时调用，顺便传入数据）

**相关题目**：
- [FB-16-FS-B-917 插槽的编译本质](#FB-16-FS-B-917)
- [FB-16-CO-A-017 插槽的类型与作用域插槽](#FB-16-CO-A-017)

**参考资源**：
- [Vue 官方文档 - 作用域插槽](https://vuejs.org/guide/components/slots.html#scoped-slots)
- [Vue Template Explorer](https://template-explorer.vuejs.org/)

**口头回答版**：
> 作用域插槽就是给插槽函数加参数。子组件渲染 `<slot>` 时，编译产物是 renderSlot(slots, 'default', { row: item })——把自己的数据作为参数对象传给插槽函数；父组件那边 v-slot="{ row }" 解构的就是这个参数。所以"数据回传"本质是函数调用时传参：函数定义在父组件（拿父的作用域），调用在子组件（注入子的数据）。这不违背单向数据流，因为不是回写状态，只是渲染期的数据交接，类似 React 的 render props。

---

<a id="FB-16-FS-B-919"></a>
### FB-16-FS-B-919：为什么连续修改多次响应式数据，组件只更新一次？DOM 为什么不是同步更新的？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue、01 JavaScript
**标签**：Vue 3、异步更新、批量更新、微任务、调度队列
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释：在同一个事件处理函数里连续修改五次 `state.count`，为什么组件不会重渲染五次？修改后立即读取 DOM 为什么拿到的还是旧内容？

**参考答案**：

**1. 核心机制：更新任务进入队列 + 微任务批量执行**：

每次修改触发 trigger 时，组件的渲染 effect 不会同步执行，而是被**推入一个调度队列**，并用一个基于 Promise 的微任务统一冲刷：

```js
// 调度器核心逻辑的极简版
const queue = new Set();
let flushing = false;

function queueJob(job) {
  queue.add(job);              // Set 天然去重：同一组件入队多次只保留一个
  if (!flushing) {
    flushing = true;
    Promise.resolve().then(() => {
      queue.forEach(job => job()); // 微任务中批量执行
      queue.clear();
      flushing = false;
    });
  }
}
```

改五次 count → 渲染 job 入队五次，但 **Set 去重后只剩一个**；当前同步代码执行完，微任务统一执行一次渲染。所以组件只更新一次。

**2. 为什么 DOM 读取是旧的**：

```js
state.count = 1;
console.log(el.textContent); // 还是旧值！
await nextTick();
console.log(el.textContent); // 新值
```

修改数据的那行代码执行完时，渲染任务还躺在微任务队列里，**DOM 更新发生在微任务阶段**。同步代码里立刻读 DOM，自然读到更新前的内容。`nextTick()` 返回的正是冲刷队列的那个 Promise，await 它就能等到 DOM 更新完成。

**3. 为什么这样设计**：
- **性能**：一次事件循环内的多次修改合并为一次渲染，避免无意义的重复 diff 与 DOM 操作。
- **一致性**：保证 DOM 更新时所有相关数据都已处于最终状态，不会出现"中间态渲染"。

**评分维度**：
- 能说明渲染任务被推入队列、微任务中批量执行（35%）
- 能说明同一组件的更新任务被去重（30%）
- 能解释同步读 DOM 是旧值、nextTick 等待队列冲刷（35%）

**常见错误**：
- 认为"Vue 检测到五次修改只变了同一个属性所以合并"，说不出队列去重与微任务时序这层机制。
- 在修改数据后立即操作 DOM（如读 offsetHeight、聚焦新元素），因 DOM 未更新而拿到旧值，却归咎于"响应式失效"。
- 认为 nextTick 是"延迟一个固定时间执行"，把它等同于 setTimeout，说不出它等待的是更新队列的 Promise。

**延伸追问**：
- 如果候选人答对了，可追问：nextTick 和 setTimeout(0) 都能等到 DOM 更新吗？执行顺序谁靠前？（微任务先于宏任务，nextTick 更早）
- 如果候选人答错了，可引导：把五次修改放进五个 await 之间，组件会渲染几次？（每次微任务冲刷后各渲染一次）

**相关题目**：
- [FB-16-CO-A-013 nextTick 的使用时机](#FB-16-CO-A-013)
- [FB-16-FS-A-001 Vue 3 的 Scheduler 调度器](#FB-16-FS-A-001)

**参考资源**：
- [Vue 官方文档 - nextTick](https://vuejs.org/api/general.html#nexttick)
- [Vue 3 源码 - scheduler.ts](https://github.com/vuejs/core/blob/main/packages/runtime-core/src/scheduler.ts)

**口头回答版**：
> 改数据触发的渲染任务不会同步执行，而是推进一个 Set 队列，同一个组件入队多次会被去重；然后框架在 Promise 微任务里统一冲刷队列，所以五次修改只渲染一次。也正因为 DOM 更新发生在微任务阶段，同步代码里立刻读 DOM 拿到的还是旧值，要 await nextTick——它等的就是冲刷队列那个 Promise。这么设计是为了把多次修改合并成一次渲染，既省性能又避免中间态。

---

<a id="FB-16-FS-B-920"></a>
### FB-16-FS-B-920：Vue 3 为什么支持组件多根节点？Fragment 在虚拟 DOM 层是如何实现的？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：16 Vue
**标签**：Vue 3、Fragment、多根节点、虚拟 DOM
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Vue 2 为什么强制单根节点、Vue 3 为什么能支持多根节点，Fragment 在 vnode 和 patch 层面是如何表示和处理的？

**参考答案**：

**1. Vue 2 的限制来源**：

Vue 2 的组件 vnode 结构与"单个元素"强绑定：组件实例上只保存一个根元素引用（`$el`），patch 流程假设每个组件产出**一个**节点，模板编译也直接报错拦截多根。这是实现假设，不是模板语法本身的限制。

**2. Vue 3 的解法：Fragment 类型的 vnode**：

Vue 3 把 vnode 的 shape 泛化了——vnode 不再只代表"一个元素"，还可以代表"一组节点"。模板有多个根节点时，编译器自动包一层 **Fragment**：

```js
// 模板：
// <header>...</header>
// <main>...</main>
//
// 编译产物（简化）：
(openBlock(), createBlock(Fragment, null, [
  createElementVNode('header', ...),
  createElementVNode('main', ...)
]));
```

Fragment 是一个特殊 vnode 类型（`Symbol(Fragment)`），**不产生真实 DOM 元素**，patch 时遇到 Fragment 就直接遍历挂载/更新它的 children 数组。

**3. 组件实例如何跟踪多根**：

组件的 subTree 是 Fragment vnode，更新时对 children 做 diff；`$el` 取第一个节点、配合锚点（anchor）标记结束位置，从而支持插入、移动整组节点。

**4. 代价与注意点**：
- **属性透传歧义**：多根组件上使用未声明的 attrs（如 class、@click）时，框架不知道落到哪个根，开发环境会警告，需显式 `v-bind="$attrs"` 指定目标。
- CSS 布局上少了一层包裹，可能影响依赖 `.parent > div` 这类选择器的样式。

**评分维度**：
- 能说明 Vue 2 单根是实现假设（vnode 绑定单元素、$el 唯一）（25%）
- 能说明 Vue 3 用 Fragment 类型 vnode 包裹多根、不产生真实元素（40%）
- 能提到属性透传歧义这一多根节点的代价（35%）

**常见错误**：
- 认为 Fragment 会在 DOM 中生成一个包裹元素（如 `<fragment>` 标签），实际它只是 vnode 层的逻辑分组。
- 在多根组件上写 class 或 @click 后没生效，不知道存在透传歧义、需要 v-bind="$attrs" 显式指定。
- 认为 Vue 3 是"自动把多根包进一个 div"，混淆了 Fragment 与手动加包裹元素的方案。

**延伸追问**：
- 如果候选人答对了，可追问：Teleport 和 Fragment 在 vnode 层面有什么相似之处？（都是不产生真实包裹元素的特殊 vnode 类型）
- 如果候选人答错了，可引导：打开浏览器 DevTools 检查多根组件的输出，能看到什么包裹元素吗？（看不到，Fragment 不落 DOM）

**相关题目**：
- [FB-16-FS-P-024 Teleport、Suspense、Fragment](#FB-16-FS-P-024)
- [FB-16-CO-B-001 Vue 2 和 Vue 3 的核心区别](#FB-16-CO-B-001)

**参考资源**：
- [Vue 官方文档 - 组件 attrs 透传](https://vuejs.org/guide/components/attrs.html)
- [Vue 3 迁移指南 - Fragment](https://v3-migration.vuejs.org/new/fragments.html)

**口头回答版**：
> Vue 2 强制单根是实现上的假设：组件 vnode 就绑定一个元素，$el 只有一个。Vue 3 把 vnode 泛化了，多根模板编译时自动包一层 Fragment 类型的 vnode，它不产生真实 DOM，patch 时直接遍历 children；组件用第一个节点加锚点来跟踪整组位置。代价是属性透传有歧义：多根组件上写 class、@click 框架不知道落到哪，开发环境会警告，得用 v-bind="$attrs" 显式指定。

---
