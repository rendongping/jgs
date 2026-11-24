# 批次：React 框架原理题（FS）基础级新题

> 目标域：15 React（`by-domain/15-react.md`），占位序号 901-920。
> 合并方式：见 `interview-bank/data/batches/README.md`，由 `scripts/ib-merge-batches.js` 统一重编号合并。

<a id="FB-15-FS-B-901"></a>
### FB-15-FS-B-901：JSX 最终会被编译成什么？React.createElement 返回的是什么？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、JSX、createElement、编译、React 元素
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 JSX 代码经过编译后变成了什么，`React.createElement` 执行后返回的到底是什么？它和真实 DOM 是什么关系？

**参考答案**：

JSX 只是语法糖，浏览器并不能直接执行。以 Babel 的经典编译模式为例：

```jsx
const element = <button className="btn" onClick={handleClick}>提交</button>;

// 编译后大致等价于：
const element = React.createElement(
  'button',
  { className: 'btn', onClick: handleClick },
  '提交'
);
```

`React.createElement` 的签名为 `createElement(type, props, ...children)`，它执行后**不会创建任何真实 DOM**，返回的是一个普通 JavaScript 对象，即"React 元素（React Element）"，结构大致如下：

```js
{
  $$typeof: Symbol.for('react.element'), // 标识这是一个合法的 React 元素
  type: 'button',        // 标签名（字符串）或组件（函数/类引用）
  key: null,
  ref: null,
  props: { className: 'btn', onClick: handleClick, children: '提交' }
}
```

要点：

1. **React 元素是对 UI 的"描述"**，告诉 React"这里应该渲染一个什么样的东西"，真正操作 DOM 的是 ReactDOM（渲染器）在提交阶段完成的。
2. **`type` 决定渲染什么**：字符串（`'div'`）表示原生标签，函数/类引用表示自定义组件。
3. **`$$typeof` 是一个 Symbol**，用于校验元素身份，防止用伪造的 JSON 对象冒充 React 元素（一种安全设计）。
4. 元素是**不可变的**：创建后不能修改，界面更新靠的是每次渲染生成新的元素对象。

**评分维度**：
- 能写出 `createElement(type, props, ...children)` 的编译产物（30%）
- 能说明返回的是普通 JS 对象（React 元素）而非 DOM，并说出 type/props 等字段（40%）
- 能区分"描述 UI"与"操作 DOM"分别由谁完成（30%）

**常见错误**：
- 认为 JSX 会被编译成 HTML 字符串，或 `createElement` 会直接创建真实 DOM 节点。
- 说不出返回对象的结构，把 React 元素和组件实例混为一谈。
- 认为元素创建后可以原地修改属性来更新界面。

**延伸追问**：
- 如果候选人答对了，可追问：`$$typeof` 为什么用 Symbol 而不用字符串？（防止通过 JSON 伪造元素注入）
- 如果候选人答错了，可引导：如果 `createElement` 真的创建了 DOM，那服务端没有 DOM 环境时 React 为什么还能跑？

**相关题目**：
- [FB-15-CO-B-001 什么是 JSX？它和 HTML 有什么区别？](#FB-15-CO-B-001)
- [FB-15-FS-B-902 React 17 的新 JSX Transform](#FB-15-FS-B-902)

**参考资源**：
- [React 官方文档 - 编写 Markup（JSX）](https://react.dev/learn/writing-markup-with-jsx)
- [React 源码 - ReactElement.js](https://github.com/facebook/react/blob/main/packages/react/src/jsx/ReactJSXElement.js)

**口头回答版**：
> JSX 会被 Babel 编译成 `React.createElement(type, props, ...children)` 的调用。这个函数不操作 DOM，只返回一个普通 JS 对象，也就是 React 元素，里面有 type、props、key 这些字段，还有 `$$typeof` 这个 Symbol 用来验明正身。它只是对界面的描述，真正创建和更新 DOM 是 ReactDOM 在提交阶段做的。元素本身是不可变的，更新界面就是下次渲染生成一个新的元素对象。

---

<a id="FB-15-FS-B-902"></a>
### FB-15-FS-B-902：为什么老项目每个 JSX 文件都要 import React，React 17 之后却可以不写？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、JSX Transform、Babel、React 17、编译
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
在 React 16 及更早的项目中，凡是写 JSX 的文件都必须 `import React from 'react'`，否则运行报错；React 17 之后却可以省略。请解释背后的原因。

**参考答案**：

关键在于 JSX 编译产物的变化。React 17 之前，Babel 使用"经典运行时（Classic Runtime）"把 JSX 编译为：

```js
React.createElement('div', null);
```

编译产物里**直接引用了 `React` 这个标识符**，所以 `React` 必须在当前文件作用域内可见——不写 `import React` 就会报 `React is not defined`。这造成一个困惑：明明代码里"没用到" React，却必须引入。

React 17 引入了**新的 JSX Transform（自动运行时，Automatic Runtime）**，编译产物改为：

```js
// 编译器自动注入这行导入，开发者不用手写
import { jsx as _jsx } from 'react/jsx-runtime';

const element = _jsx('div', {});
```

即编译器自己负责引入 `react/jsx-runtime` 里的 `jsx` 函数，源文件不再需要手动 `import React`。

开启方式（以 Babel 为例）：

```json
{
  "presets": [
    ["@babel/preset-react", { "runtime": "automatic" }]
  ]
}
```

注意两点：

1. 不写 `import React` 的前提是**只用 JSX**；如果文件里用到了 `React.useState`、`React.Fragment`（完整写法）、`React.memo` 等 API，仍然需要引入 React 或按需 `import { memo } from 'react'`。
2. 新 Transform 只是编译层面的改变，`createElement` 的运行逻辑没有本质变化，两者返回的 React 元素结构一致。

**评分维度**：
- 能说明经典运行时编译产物引用 `React.createElement`，因此必须 import（40%）
- 能说明新 Transform 自动注入 `react/jsx-runtime` 的 jsx 函数（40%）
- 能指出使用 React 其他 API 时仍需显式引入的例外（20%）

**常见错误**：
- 认为"React 17 把 createElement 删掉了"，说不清只是编译入口换了。
- 认为升级 React 17 后所有 `import React` 都会报错，不知道只是变成可选。
- 把 JSX Transform 和 React 17 的其他变化（如事件委托挂载到根容器）混为一谈。

**延伸追问**：
- 如果候选人答对了，可追问：新 Transform 除了少写 import，对打包体积有什么潜在好处？（不再需要为每个文件引入整个 React 命名空间，利于 tree-shaking）
- 如果候选人答错了，可引导：编译后的代码里如果没有 `React` 这个变量，那 JSX 是靠什么函数执行的？

**相关题目**：
- [FB-15-FS-B-901 JSX 编译成什么](#FB-15-FS-B-901)
- [FB-15-FS-P-019 setState 与 React 18 自动批量更新](#FB-15-FS-P-019)

**参考资源**：
- [React 官方博客 - Introducing the New JSX Transform](https://legacy.reactjs.org/blog/2020/09/22/introducing-the-new-jsx-transform.html)
- [Babel 文档 - @babel/preset-react](https://babeljs.io/docs/babel-preset-react)

**口头回答版**：
> 老版编译是把 JSX 翻成 `React.createElement(...)`，代码里直接用到了 `React` 这个变量，所以必须 import，不然就报 undefined。React 17 出了新的 JSX Transform，编译器改成自动从 `react/jsx-runtime` 引入 `jsx` 函数来执行，源码里不再出现 `React` 标识符，自然就不用写了。但如果文件里用到了 memo、Fragment 这些 React API，还是得显式引入。

---

<a id="FB-15-FS-B-903"></a>
### FB-15-FS-B-903：React 元素（Element）和组件（Component）有什么区别？为什么说元素是不可变的？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、React 元素、组件、不可变、渲染
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请区分 React 中的"元素"和"组件"两个概念，并解释"React 元素是不可变的"这句话的含义及意义。

**参考答案**：

**组件（Component）是蓝图，元素（Element）是描述一次渲染结果的快照对象。**

- **组件**：一个函数（或类），接收 props，返回元素。它定义了 UI 的生成逻辑，可复用、可被多次调用。
- **元素**：调用 JSX / `createElement` 得到的普通对象，描述"某一刻界面上应该出现什么"。

用一个比喻：组件是函数，元素是函数某次执行的返回值。

```jsx
function Button({ text }) {          // 组件：生成逻辑
  return <button>{text}</button>;    // 返回一个元素
}

const el = <Button text="确定" />;
// el 是一个元素对象：{ type: Button, props: { text: '确定' }, ... }
// 注意此时 Button 并没有执行，只是被"描述"了
```

**元素不可变的含义**：元素对象一旦创建就不能修改（开发环境下 React 会对它 `Object.freeze`）。想改变界面，只能在下一次渲染中创建新的元素对象交给 React 比较。

不可变的意义：

1. **可预测**：元素是纯粹的描述数据，任何地方拿到它都不会被偷偷改掉。
2. **比较成本低**：React 更新时对比新旧两棵元素树，因为元素不会被原地修改，引用不同就一定代表内容不同，可以安全地按引用快速判断。
3. **支撑时间切片**：并发渲染中同一份元素树可能被多个渲染任务引用，不可变性保证它不会在中途被污染。

一个常见推论：组件的返回值每次渲染都是**新对象**，所以"子组件重新渲染"的默认行为就是重新执行函数生成新元素，这也是后面理解 memo / 依赖数组比较的基础。

**评分维度**：
- 能准确定义组件（逻辑/蓝图）与元素（描述对象/快照）（40%）
- 能说明元素不可变的含义（不能修改，更新靠新建）（30%）
- 能说出不可变性带来的至少一个好处（可预测/便宜比较/并发安全）（30%）

**常见错误**：
- 把元素当成"组件的实例"，认为 `<Button />` 执行时 Button 函数已经运行了（实际执行发生在渲染阶段，不是创建元素时）。
- 认为可以通过修改元素的 props 来更新界面。
- 分不清元素（element）和 DOM 节点（node），说"元素就是虚拟 DOM 节点，改它会触发页面更新"。

**延伸追问**：
- 如果候选人答对了，可追问：把组件定义在另一个组件的函数体里，为什么会导致每次渲染都重新挂载？（每次生成新函数，type 不同）
- 如果候选人答错了，可引导：`const a = <div/>; const b = <div/>;` 这两个元素是同一个对象吗？React 怎么判断它们"长得一样"？

**相关题目**：
- [FB-15-FS-B-901 JSX 编译成什么](#FB-15-FS-B-901)
- [FB-15-FS-B-916 元素 type 变化导致子树重建](#FB-15-FS-B-916)

**参考资源**：
- [React 官方博客 - React Elements vs React Components](https://legacy.reactjs.org/blog/2015/12/18/react-components-elements-and-instances.html)
- [React 官方文档 - Your UI as a Tree](https://react.dev/understanding-your-ui-as-a-tree)

**口头回答版**：
> 组件是函数，是生成 UI 的逻辑；元素是 JSX 创建出来的普通对象，是对某一帧界面的描述。组件每次渲染都会返回新的元素对象。元素创建后就不能改——想更新界面只能生成新元素让 React 去对比。这样做的好处是数据可预测、对比便宜，引用变了就代表内容变了，而且并发渲染时同一棵树被多个任务引用也不会被改坏。

---

<a id="FB-15-FS-B-904"></a>
### FB-15-FS-B-904：从一次状态变更到页面更新，React 大致经历了哪几个阶段？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、渲染流程、Render 阶段、Commit 阶段、Diff
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
以一次 `setState` 为例，请描述 React 从收到更新到浏览器画面变化经历的主要阶段（基础层面即可，不需要深入到 Fiber 源码）。

**参考答案**：

可以概括为三个步骤：**触发（Trigger）→ 渲染（Render）→ 提交（Commit）**。

1. **触发更新**：调用 `setState` / `setCount` 等更新函数。React 不会立刻重渲染，而是把更新记录到组件的更新队列中，**调度**一次渲染。同一事件循环内的多次更新会被批量合并。

2. **Render 阶段（渲染/协调）**：
   - React 调用组件函数（或类组件的 `render`），得到新的元素树。
   - 将新元素树与上一次的树做 **Diff（协调）**，找出哪些节点需要增、删、改。
   - 这个阶段**只计算，不碰真实 DOM**。正因如此，Render 阶段可以被中断、重试，也要求组件函数保持纯净。

3. **Commit 阶段（提交）**：
   - 把计算出的最小变更一次性应用到真实 DOM（增删节点、改属性）。
   - DOM 更新后，执行 `useLayoutEffect`（同步）和调度 `useEffect`（异步），类组件则执行 `componentDidMount` / `componentDidUpdate`。
   - 这个阶段必须一次完成，用户不会看到半成品 DOM。

最后浏览器进行样式计算、布局和绘制，画面更新。

可以用餐厅比喻：点单（触发）→ 后厨备菜（Render）→ 上菜（Commit）。

初级层面需要建立的关键认知是：**"渲染"在 React 里指的是调用组件算出新 UI 的过程，不等于操作 DOM**；DOM 操作只发生在 Commit 阶段，而且是按需最小化进行的。

**评分维度**：
- 能按顺序说出触发、Render、Commit 三个阶段（40%）
- 能说明 Render 阶段只计算不操作 DOM、Commit 阶段应用变更（35%）
- 能指出更新会被批量合并、DOM 变更最小化（25%）

**常见错误**：
- 认为 `setState` 一调用就立即同步修改 DOM。
- 把"渲染"理解成浏览器绘制，说不清 React 的 render 是计算新元素树。
- 认为每次状态变化都会全量重建整棵 DOM 树，不知道有 Diff 最小化更新。

**延伸追问**：
- 如果候选人答对了，可追问：为什么 Render 阶段要求组件是纯函数，Commit 阶段却允许操作 DOM？
- 如果候选人答错了，可引导：如果每次 setState 都同步操作 DOM，连续调用 10 次会发生什么性能问题？React 是怎么避免的？

**相关题目**：
- [FB-15-FS-P-018 React Fiber 架构的两个阶段](#FB-15-FS-P-018)
- [FB-15-CO-B-040 什么是 React 的 Batch Update](#FB-15-CO-B-040)

**参考资源**：
- [React 官方文档 - Render and Commit](https://react.dev/learn/render-and-commit)
- [React 官方文档 - 状态作为快照](https://react.dev/learn/state-as-a-snapshot)

**口头回答版**：
> 大致三步：触发、渲染、提交。setState 只是把更新登记起来并调度一次渲染，同批的更新会合并。然后进入 Render 阶段，React 调用组件得到新的元素树，和旧树做 Diff 算出最小改动，这个阶段不碰真实 DOM。最后 Commit 阶段把改动一次性应用到 DOM，再执行 effect 和生命周期。关键认知是：React 说的"渲染"是计算过程，DOM 操作只在提交阶段最小化地进行。

---

<a id="FB-15-FS-B-905"></a>
### FB-15-FS-B-905：函数组件重新渲染时到底发生了什么？为什么说"每次渲染都有自己的 props 和 state"？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、函数组件、渲染、闭包、快照
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
函数组件没有实例，那它"重新渲染"时发生了什么？请结合下面代码解释输出结果：

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setTimeout(() => {
      console.log(count); // 3 秒后输出什么？
    }, 3000);
  }

  return <button onClick={handleClick}>{count}</button>;
}
```

假设点击前 count 为 0，点击后 3 秒内又点了多次按钮。

**参考答案**：

**重新渲染 = React 用最新的 props 和 state 再调用一次组件函数。** 函数组件没有实例，每次渲染都是一次独立的函数调用，这次调用里的 `props`、`state`、普通局部变量、事件处理函数都是**本次调用私有的**，通过闭包定格。

所以"组件的每次渲染都有自己的一切"：state 不是挂在某个实例上的可变字段，而是本次函数执行时 React 返回给它的一个**常量**。

题目代码的输出：**3 秒后打印的是点击那一刻的 count（0）**，而不是最新值。因为：

1. `handleClick` 是 count 为 0 的那次渲染创建的函数。
2. 函数体里的 `count` 通过闭包捕获的就是当次渲染的常量 `0`。
3. 后续点击触发了新的渲染，产生了新的 `count` 和新的 `handleClick`，但已经交给 `setTimeout` 的旧回调不受影响。

```jsx
// 想拿到最新值的两种思路：
// 1. 用 ref，ref.current 是可变容器，跨渲染共享
const latest = useRef(count);
latest.current = count;
// 2. 在 setTimeout 回调里改用函数式更新读取最新 state（仅更新场景）
```

这个模型能解释大量"诡异"现象：effect 里读到旧值、定时器里 props 过期、依赖数组为什么必须写全——**因为它们都只能看到自己那次渲染的变量**。

**评分维度**：
- 能说出重新渲染即重新调用组件函数、每次调用的变量互相独立（35%）
- 能正确判断输出为点击时的旧值并用闭包/快照解释（40%）
- 能举出一个实际后果（如 effect/定时器读到旧值）或修复思路（25%）

**常见错误**：
- 认为 state 存在组件实例上、函数里读到的是"引用"，断言输出最新值。
- 知道会输出旧值，但解释成"setState 是异步的"，说不清闭包捕获当次渲染值这一机制。
- 认为每次渲染只有 return 的 JSX 部分重新执行，函数体内的其他代码不执行。

**延伸追问**：
- 如果候选人答对了，可追问：类组件里 `this.state` 为什么能在 setTimeout 里读到相对新的值？（this 指向同一实例，state 被原地替换）
- 如果候选人答错了，可引导：`count` 是 `const` 声明的，它的值在这次函数调用结束后还能被 React 改写吗？

**相关题目**：
- [FB-15-FS-B-909 函数式更新解决了什么问题](#FB-15-FS-B-909)
- [FB-15-FS-B-913 useEffect 依赖如何比较](#FB-15-FS-B-913)

**参考资源**：
- [React 官方文档 - 状态作为快照](https://react.dev/learn/state-as-a-snapshot)
- [Overreacted - A Complete Guide to useEffect](https://overreacted.io/a-complete-guide-to-useeffect/)

**口头回答版**：
> 函数组件重新渲染就是 React 把函数再调一遍，每次调用的 props、state、事件函数都是那一次私有的，靠闭包定格。所以代码里的 setTimeout 回调拿到的 count 是点击那次渲染的常量，三秒后打印的是旧值 0，不是最新值。想要最新值可以用 ref 存。理解"每次渲染都是一张快照"，很多 effect 读到旧值的问题就都想得通了。

---

<a id="FB-15-FS-B-906"></a>
### FB-15-FS-B-906：为什么说 props 是只读的？子组件强行修改 props 会发生什么？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、props、单向数据流、只读、不可变
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
React 文档强调"组件不能修改自己的 props"。请从框架设计的角度解释为什么这样规定，以及子组件强行修改 props 会发生什么后果。

**参考答案**：

**直接结论**：props 是父组件传给子组件的输入，所有权在父组件，子组件只读。这是 React 单向数据流的基石。

为什么这样设计：

1. **单向数据流保证可预测性**：数据只从父流向子。如果子组件能改 props，那么数据变化方向就变成了网状，一个界面的状态来源无法追溯，调试时无法回答"这个值是谁改的"。
2. **props 对象不属于子组件**：同一个 props 对象可能被 React 内部复用或缓存（开发模式下 React 会对 props 做 `Object.freeze`，修改会直接抛错）。即使生产环境没冻结，修改的也是一份"渲染快照"，不会回传给父组件。
3. **修改 props 不会触发更新**：React 靠"父组件重新渲染并传入新 props"来驱动更新。子组件原地改 props，React 不知道，不会重新渲染，界面和数据立即脱节。
4. **破坏纯函数假设**：组件渲染应是 `UI = f(props, state)` 的纯函数，修改入参就破坏了可缓存、可中断的前提。

强行修改的实际后果：

- 开发环境（严格模式）：`props.xxx = 1` 直接抛 `TypeError`（props 被冻结）。
- 即使改的是 props 里某个对象属性的深层字段（如 `props.user.name = 'x'`），也会污染父组件持有的那份数据，造成"父组件没 setState 数据却变了"的诡异 bug，且不会触发任何重新渲染。

正确做法：

- 想改变这个值 → 通知父组件（回调函数），由父组件改 state，新 props 再流下来。
- 只想在 props 基础上派生本地可编辑的值 → 拷贝进自己的 state（如表单的初始值）。

**评分维度**：
- 能从单向数据流和所有权角度解释"为什么只读"（35%）
- 能说明修改 props 不触发更新、界面与数据脱节的机制（35%）
- 能给出至少一种正确替代方案（回调通知父组件 / 拷贝到本地 state）（30%）

**常见错误**：
- 认为修改 props 会触发父组件重新渲染或同步回父组件。
- 只在浅层理解"props 是 const 不能重新赋值"，不知道开发环境会冻结 props 对象、修改会抛错。
- 把"不能改 props"扩大成"props 里的对象属性也不能读取出新对象"，分不清"原地修改"与"基于旧值创建新对象"。

**延伸追问**：
- 如果候选人答对了，可追问：子组件想"修改"父组件传来的列表，标准的做法是什么？（父组件把 setter/回调传下来）
- 如果候选人答错了，可引导：如果 props 可以随便改，两个兄弟组件同时改同一份数据，React 该听谁的？

**相关题目**：
- [FB-15-CO-B-003 props 和 state 有什么区别？](#FB-15-CO-B-003)
- [FB-15-CO-B-004 什么是 React 的单向数据流？](#FB-15-CO-B-004)

**参考资源**：
- [React 官方文档 - 组件必须是纯函数](https://react.dev/learn/keeping-components-pure)
- [React 官方文档 - 在组件间共享状态](https://react.dev/learn/sharing-state-between-components)

**口头回答版**：
> props 的所有权在父组件，子组件只是"借来读"，这是单向数据流的核心约定。开发模式下 React 会冻结 props，直接改会报错；就算改深层对象没报错，React 也不知道，不会触发重渲染，界面和数据就脱节了。正确做法是子组件通过回调通知父组件，父组件改 state，新 props 再流下来；要本地编辑就先拷一份到自己的 state。

---

<a id="FB-15-FS-B-907"></a>
### FB-15-FS-B-907：为什么 React 的 state 必须不可变更新？直接修改 state 对象的属性为什么不触发重新渲染？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、state、不可变更新、Object.is、浅比较
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释为什么更新 React 的 state 时必须创建新对象，而不是直接修改原对象：

```jsx
const [user, setUser] = useState({ name: '张三', age: 20 });

// 写法 A
user.age = 21;
setUser(user);

// 写法 B
setUser({ ...user, age: 21 });
```

为什么写法 A 界面上 age 不会变成 21？

**参考答案**：

**核心原因：React 用 `Object.is` 对比新旧 state 的引用，引用没变就认为"没变化"，跳过本次渲染。**

写法 A 中 `user.age = 21` 是原地修改，`user` 这个对象的引用没变；`setUser(user)` 传进去的还是同一个引用。React 拿到新 state 后和当前 state 一比较：`Object.is(oldUser, newUser) === true`，于是触发 bailout，不重新渲染，界面自然不变。

写法 B 通过展开运算符创建了一个**新对象**，引用变了，React 检测到变化，安排重新渲染。

正确的不可变更新套路：

```jsx
// 对象：展开拷贝
setUser({ ...user, age: 21 });

// 数组：用返回新数组的方法，不要用 push/splice 等原地修改方法
setList([...list, newItem]);              // 添加
setList(list.filter(item => item.id !== id)); // 删除
setList(list.map(item => item.id === id ? { ...item, done: true } : item)); // 更新某项

// 嵌套对象：只拷贝变化路径上的层级
setUser({ ...user, address: { ...user.address, city: '上海' } });
```

不可变更新的深层价值：

1. **变化检测足够便宜**：只比引用就能判断"可能变了"，不用深比较整棵树。
2. **支撑性能优化**：`React.memo`、`PureComponent`、`useMemo` 的浅比较都依赖这一约定。
3. **保证渲染快照语义**：每次渲染的 state 是一张不被篡改的快照，配合并发渲染才安全。

常见误区：嵌套层级只拷最外层——`{ ...user }` 里 `address` 仍是旧引用，修改 `newUser.address.city` 依然会污染旧 state。

**评分维度**：
- 能指出 React 用 `Object.is` 比较引用、引用不变则跳过渲染（40%）
- 能正确写出对象/数组/嵌套对象的不可变更新写法（30%）
- 能说出不可变数据对浅比较优化（memo 等）的支撑作用（30%）

**常见错误**：
- 用 `push`、`splice`、`sort`（原地修改）后再 set 同一个数组，发现界面不更新。
- 只展开第一层就改嵌套属性，造成隐蔽的原地修改。
- 认为"setUser 传了对象进去，React 就会深比较每个字段"。

**延伸追问**：
- 如果候选人答对了，可追问：嵌套层级很深时手写展开很麻烦，社区有什么方案？（Immer 的 produce，内部基于 Proxy 生成不可变副本）
- 如果候选人答错了，可引导：如果 React 每次都要深比较整个 state 树来判断变化，性能上会有什么代价？

**相关题目**：
- [FB-15-FS-B-908 setState 如何判断要不要重新渲染](#FB-15-FS-B-908)
- [FB-15-FS-B-905 每次渲染都有自己的 props 和 state](#FB-15-FS-B-905)

**参考资源**：
- [React 官方文档 - 更新 state 中的对象](https://react.dev/learn/updating-objects-in-state)
- [React 官方文档 - 更新 state 中的数组](https://react.dev/learn/updating-arrays-in-state)

**口头回答版**：
> React 判断 state 变没变，用的是 Object.is 比引用。写法 A 原地改了属性，但对象引用没变，setUser 传进去 React 一比——还是同一个对象，直接跳过渲染，界面就不动。正确做法是展开创建新对象。数组也一样，用 map、filter、展开这些返回新数组的方法，别用 push、splice。这个约定还支撑了 memo、PureComponent 的浅比较优化，嵌套对象要记得只拷贝变化路径上的层级。

---

<a id="FB-15-FS-B-908"></a>
### FB-15-FS-B-908：调用 setState / setXxx 之后，React 是如何决定要不要重新渲染的？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、setState、useState、Object.is、bailout
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
调用 `useState` 的 setter 时，React 一定会重新渲染组件吗？请解释 React 的判断逻辑，以及类组件 `setState` 与函数组件 setter 在这方面的差异。

**参考答案**：

**不一定。函数组件的 setter 有一个"提前退出（bailout）"机制。**

函数组件的更新判断：

```jsx
const [count, setCount] = useState(0);

setCount(0); // 新值与当前值 Object.is 相等 → React 跳过这次更新，不重新渲染
setCount(1); // 值变了 → 调度一次重新渲染
```

React 在执行渲染前会先用 `Object.is` 比较新 state 与当前 state：

- 相等 → 放弃这次更新（bailout），组件及其子树都不会重渲染。
- 不等 → 调度渲染。

`Object.is` 对基本类型比较值，对对象类型比较**引用**——这就是为什么上一条说的不可变更新如此重要：原地修改对象再 set，引用相等，直接被 bailout 掉。

类组件的差异：

```jsx
this.setState({ count: 0 }); // 即使值没变，默认也会走一遍 render
```

- 类组件 `setState` 是**浅合并**到 state 对象，**默认不做等值 bailout**，每次调用都会触发 render（除非这个组件是 `PureComponent`，或自己实现了 `shouldComponentUpdate` 返回 false）。
- `PureComponent` 对 props 和 state 做浅比较，相等则跳过渲染，思路和 `React.memo` 一致。

两个注意点：

1. bailout 是"值没变就跳过"，但 React 不承诺永远跳过——并发场景下个别情况可能仍渲染一次，React 保证的是**不会让用户看到不一致的中间结果**。
2. 连续多次 set 同一个最终相等的值，更新队列会被合并，不会渲染多次（批量更新）。

**评分维度**：
- 能说出 setter 前会用 `Object.is` 比较、相等则 bailout（40%）
- 能说明 `Object.is` 对对象比较引用这一关键细节（25%）
- 能对比类组件 setState 默认不 bailout、PureComponent 浅比较的差异（35%）

**常见错误**：
- 认为只要调用了 setter 就一定重新渲染，不知道等值 bailout。
- 认为类组件 setState 值没变也会自动跳过（普通 Component 不会）。
- 把 bailout 理解成"React 保证绝不渲染"，在并发特性下被反例问住。

**延伸追问**：
- 如果候选人答对了，可追问：父组件重渲染时，子组件 props 没变也会重渲染吗？（默认会，需要 React.memo 浅比较拦截）
- 如果候选人答错了，可引导：`Object.is({a:1}, {a:1})` 的结果是什么？这对"每次 set 一个新建对象"意味着什么？

**相关题目**：
- [FB-15-FS-B-907 state 为什么必须不可变更新](#FB-15-FS-B-907)
- [FB-15-CA-B-005 setState 批量更新](#FB-15-CA-B-005)

**参考资源**：
- [React 官方文档 - useState（bailout 说明）](https://react.dev/reference/react/useState#setstate-caveats)
- [React 官方文档 - React.PureComponent](https://react.dev/reference/react/PureComponent)

**口头回答版**：
> 不一定。函数组件的 setter 会先用 Object.is 比较新旧 state，相等就直接 bailout，不渲染；不等才调度渲染。注意 Object.is 对对象比的是引用，所以原地改对象再 set 会被当成没变。类组件不一样，setState 默认是浅合并、不做等值判断，每次都会走 render，想要跳过得用 PureComponent 或自己写 shouldComponentUpdate。这就是"为什么 state 必须不可变更新"在框架层面的原因。

---

<a id="FB-15-FS-B-909"></a>
### FB-15-FS-B-909：`setCount(c => c + 1)` 这种函数式更新解决了什么问题？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、useState、函数式更新、更新队列、批量更新
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
下面的代码点击一次按钮，count 增加了多少？改成函数式更新后又增加多少？请解释原因：

```jsx
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}
```

**参考答案**：

**答案：直接写法只加 1（结果 1）；函数式写法加 3（结果 3）。**

原因要从"每次渲染都是快照"和"更新队列"两方面理解。

直接写法中，`handleClick` 是 count 为 0 的那次渲染创建的，函数体里的 `count` 是当次渲染的常量 `0`。三次调用都等于 `setCount(0 + 1)`，即三次都把新 state 设为 `1`——**同一批更新中基于同一个旧快照计算，后者覆盖前者**，批量合并后只渲染一次，结果为 1。

函数式写法：

```jsx
setCount(c => c + 1);
setCount(c => c + 1);
setCount(c => c + 1);
```

这里传入的不是值，而是**更新函数（updater）**。React 会把三个 updater 依次放进该组件的更新队列，渲染前逐个执行，且**每个 updater 拿到的是上一个 updater 算出的最新 pending state**：

- 第 1 个：`0 → 1`
- 第 2 个：`1 → 2`
- 第 3 个：`2 → 3`

最终渲染一次，count 为 3。

使用原则：

- **新 state 依赖旧 state 时，优先用函数式更新**。它不依赖当次渲染的闭包变量，在批量更新、异步回调（setTimeout、订阅）中都更可靠。
- updater 必须是纯函数：只根据入参返回新值，不能在里面做副作用——StrictMode 下 React 会故意调用两次 updater 来暴露不纯问题。
- 新 state 与旧值无关时（如 `setOpen(true)`），直接传值即可。

**评分维度**：
- 能正确说出两种写法的各自结果（30%）
- 能用"闭包快照"解释直接写法为何只加 1（35%）
- 能说明 updater 从更新队列中取最新 pending state 的机制（35%）

**常见错误**：
- 认为直接写法会加 3，以为 setCount 立即生效、后一次能读到前一次的值。
- 在 updater 里写副作用（如发请求、打日志），忽略 StrictMode 双调用带来的问题。
- 不分场景一律写 `c => c + 1`，连 `setFlag(true)` 这种与旧值无关的也套函数式。

**延伸追问**：
- 如果候选人答对了，可追问：在 `setTimeout` 里想基于最新 count 更新，用哪种写法最安全？为什么？
- 如果候选人答错了，可引导：三次 `setCount(count + 1)` 里的 `count` 分别是什么值？它在这次函数执行期间会变吗？

**相关题目**：
- [FB-15-FS-B-905 每次渲染都有自己的 props 和 state](#FB-15-FS-B-905)
- [FB-15-CA-B-005 setState 批量更新](#FB-15-CA-B-005)

**参考资源**：
- [React 官方文档 - 对一系列 state 更新进行排队](https://react.dev/learn/queueing-a-series-of-state-updates)
- [React 官方文档 - useState](https://react.dev/reference/react/useState)

**口头回答版**：
> 直接写法只加 1，因为三次调用里的 count 都是当次渲染的常量 0，相当于三次都 set 成 1，批量合并后就是 1。函数式写法加 3，因为传的是更新函数，React 把它们排进更新队列，渲染前依次执行，每个函数拿到的是前一个算出的最新值，0 到 1 到 2 到 3。所以新 state 依赖旧 state 时要用函数式更新，尤其在异步回调里最稳；注意 updater 必须是纯函数，StrictMode 会调用它两次。

---

<a id="FB-15-FS-B-910"></a>
### FB-15-FS-B-910：类组件挂载阶段的生命周期执行顺序是什么？为什么网络请求推荐放在 componentDidMount？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、类组件、生命周期、componentDidMount、挂载
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请按顺序写出类组件挂载阶段各生命周期方法的执行顺序，并说明为什么异步请求、订阅等副作用推荐放在 `componentDidMount` 而不是 `constructor` 或 `render` 中。

**参考答案**：

挂载阶段的执行顺序：

```
constructor → static getDerivedStateFromProps → render → （React 更新真实 DOM）→ componentDidMount
```

各方法职责：

- **constructor**：初始化 state、绑定事件方法。这里**不能做副作用**（请求、订阅、操作 DOM），此时组件实例刚创建，DOM 还不存在。
- **getDerivedStateFromProps**：静态方法，在每次渲染前根据 props 派生 state 的机会，很少用。
- **render**：根据 props 和 state 返回元素描述，必须是纯函数，不能操作 DOM、不能 setState。
- **componentDidMount**：此时组件的 DOM 已经插入页面。这是做**副作用**的正确位置：发请求、建立订阅、启动定时器、操作需要测量的 DOM。

为什么请求放在 componentDidMount：

1. **DOM 已就绪**：可以安全地测量节点、初始化依赖 DOM 的第三方库。
2. **render 保持纯净**：请求写在 render 里会导致每次渲染都发请求，且 render 可能被中断或执行多次（StrictMode 下故意双调用），产生重复请求。
3. **constructor 太早且语义不符**：constructor 里发请求会拖慢实例创建；更重要的是它属于"准备阶段"，不保证对应一次真实挂载（并发模式下 render 阶段的工作可能被丢弃）。

在 componentDidMount 里 `setState` 是合法的：React 会在浏览器绘制前额外执行一次 render，用户看不到中间闪烁，但应谨慎使用避免双重渲染开销。

**评分维度**：
- 能按正确顺序写出挂载阶段四个方法（35%）
- 能说明 componentDidMount 时 DOM 已就绪、适合副作用（35%）
- 能指出在 render / constructor 做副作用的具体危害（30%）

**常见错误**：
- 把 `getDerivedStateFromProps` 写在 render 之后，或认为 constructor 里可以 `this.setState`（会报错，应直接赋值 `this.state`）。
- 在 render 里发请求，造成每次渲染重复请求。
- 认为 componentDidMount 执行时浏览器已经绘制完成（实际是 DOM 已插入、绘制前）。

**延伸追问**：
- 如果候选人答对了，可追问：componentDidMount 里发的请求，组件卸载后回调才返回怎么办？（设置取消标记 / AbortController，在 componentWillUnmount 清理）
- 如果候选人答错了，可引导：render 可能在一次挂载中被调用多次吗？如果在 render 里发请求会发生什么？

**相关题目**：
- [FB-15-CO-B-006 React 组件的生命周期有哪些？](#FB-15-CO-B-006)
- [FB-15-FS-B-911 为什么 render 必须是纯函数](#FB-15-FS-B-911)

**参考资源**：
- [React 官方文档 - Component 生命周期](https://react.dev/reference/react/Component)
- [React 生命周期图示](https://projects.wojtekmaj.pl/react-lifecycle-methods-diagram/)

**口头回答版**：
> 挂载顺序是 constructor、getDerivedStateFromProps、render，然后 React 把 DOM 插进页面，最后 componentDidMount。请求和订阅放 componentDidMount，是因为这时 DOM 已经就绪，而且 render 可能被中断或重复调用，副作用放里面会重复执行；constructor 又太早，语义上只是初始化。在 componentDidMount 里 setState 是合法的，React 会在浏览器绘制前多 render 一次，用户看不到中间态。

---

<a id="FB-15-FS-B-911"></a>
### FB-15-FS-B-911：为什么 React 要求 render（组件函数）必须是纯函数？在 render 里发请求会发生什么？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、纯函数、render、副作用、StrictMode
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
React 官方文档要求组件（包括类组件的 render）必须是"纯函数"。请解释纯函数的含义、React 为什么强制这一约定，以及违反它（如在 render 中发请求）会造成什么后果。

**参考答案**：

**纯函数的两个条件**：相同输入（props、state）总是返回相同输出（元素描述）；执行过程不产生副作用（不修改外部变量、不发请求、不改 DOM、不操作本地存储）。

React 强制这一约定的原因：

1. **渲染可中断、可重试、可丢弃**：并发模式下，Render 阶段可能被高优先级任务打断，之后重新执行，甚至算到一半被整个丢弃。如果 render 里有副作用，就会重复执行或产生"幽灵"副作用（请求发了，但对应渲染被丢弃）。
2. **渲染结果可缓存**：相同输入必得相同输出，React 才能安全地复用计算结果、跳过子树渲染。
3. **StrictMode 的双重渲染检测**：React 18 开发环境下，StrictMode 会**故意把组件函数调用两次**，让不纯的代码立刻现形（比如请求发了两次、计数器加了两次）。这是框架在帮你强制遵守约定。

在 render 里发请求的典型灾难：

```jsx
function UserList() {
  const [users, setUsers] = useState([]);
  // 错误示范：渲染期副作用
  fetch('/api/users').then(r => r.json()).then(setUsers);
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

- 每次渲染都会发一次请求；
- `setUsers` 又触发渲染 → 又发请求 → **无限循环**；
- 即使值没变被 bailout，重复请求本身已经浪费了网络资源。

正确位置：副作用放进 `useEffect`（函数组件）或 `componentDidMount`（类组件），它们在 Commit 阶段之后执行，每次提交只执行一次（依赖不变时）。

可以接受的"渲染期计算"：根据 props/state 做的**无副作用**计算（如过滤列表）可以直接写在函数体里，或用 `useMemo` 缓存。

**评分维度**：
- 能准确说出纯函数的两个条件（25%）
- 能从可中断渲染/可缓存/StrictMode 双调用角度解释为什么必须纯（40%）
- 能说明 render 中发请求的具体后果（重复请求、死循环）及正确位置（35%）

**常见错误**：
- 把"渲染期计算"和"渲染期副作用"混为一谈，连 `const total = a + b` 都要塞进 useMemo。
- 认为只要请求只发一次（如用 if 包住）就可以放在函数体里，忽略并发模式下渲染可能被多次调用。
- 不知道 StrictMode 双调用是开发环境的故意行为，以为是自己的 bug。

**延伸追问**：
- 如果候选人答对了，可追问：哪些"看起来无害"的操作其实也是副作用？（修改模块级变量、操作 localStorage、往数组 push 日志）
- 如果候选人答错了，可引导：如果 render 可能被 React 执行两次，函数体里 `id++` 生成 key 会出什么问题？

**相关题目**：
- [FB-15-FS-B-910 类组件挂载生命周期顺序](#FB-15-FS-B-910)
- [FB-15-CO-B-031 什么是 React 的 Strict Mode](#FB-15-CO-B-031)

**参考资源**：
- [React 官方文档 - 保持组件纯粹](https://react.dev/learn/keeping-components-pure)
- [React 官方文档 - 你可能不需要 Effect](https://react.dev/learn/you-might-not-need-an-effect)

**口头回答版**：
> 纯函数就是同输入同输出、无副作用。React 必须这么要求，因为渲染是可以被中断、重试甚至丢弃的，副作用放 render 里就会重复执行或出现幽灵副作用。开发模式下 StrictMode 还会故意把组件函数调两次来帮你暴露不纯代码。在 render 里发请求，轻则每次渲染重复请求，重则 setState 触发渲染再发请求，直接死循环。副作用要放 useEffect 或 componentDidMount；纯计算留在函数体或 useMemo 里就好。

---

<a id="FB-15-FS-B-912"></a>
### FB-15-FS-B-912：componentWillMount、componentWillReceiveProps 为什么被标记为 UNSAFE？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、生命周期、UNSAFE、Fiber、副作用
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
React 16.3 起，`componentWillMount`、`componentWillReceiveProps`、`componentWillUpdate` 被加上 `UNSAFE_` 前缀，官方建议迁移。请解释这些方法被"劝退"的根本原因。

**参考答案**：

**根本原因：这三个生命周期运行在 Render 阶段，而 Fiber 架构下 Render 阶段是可中断、可重试、可丢弃的，它们不再保证"执行一次且对应一次真实提交"。**

具体问题：

1. **可能执行多次**：一次更新的 Render 阶段被高优先级任务打断后，React 会从头重新执行，`componentWillMount` / `componentWillUpdate` 可能被调用多次。
2. **可能执行后没有下文**：渲染算到一半被丢弃，Will 系列执行了，但对应的 Mount/Update 永远不会发生。如果在这里面做了副作用（发请求、建订阅、操作全局变量），就产生了"幽灵副作用"，且没有对应的清理时机。
3. **误导性的命名**：很多开发者把"即将渲染"理解成"马上要上屏"，在 `componentWillReceiveProps` 里根据 props 变化 setState 或发请求，造成级联渲染和重复请求。

React 的迁移方案：

| 旧方法 | 推荐替代 |
|--------|---------|
| `componentWillMount` 里初始化 | 移到 `constructor` |
| `componentWillMount` 里副作用 | 移到 `componentDidMount` |
| `componentWillReceiveProps` 里派生 state | `static getDerivedStateFromProps`（纯函数，不能访问实例、不能做副作用） |
| `componentWillUpdate` 里读 DOM | `getSnapshotBeforeUpdate`（在 Commit 阶段前调用，结果传给 componentDidUpdate） |

注意新引入的两个静态/只读方法都是**被设计为无法做副作用**的：`getDerivedStateFromProps` 是静态方法拿不到 `this`；`getSnapshotBeforeUpdate` 只允许返回一个值。React 是在用 API 设计强制副作用只能出现在 Commit 阶段（Did 系列）。

**评分维度**：
- 能指出这三个方法运行在可中断的 Render 阶段、可能执行多次或执行后无提交（40%）
- 能说明在 Will 系列中做副作用的具体危害（30%）
- 能给出至少两个迁移替代方案（30%）

**常见错误**：
- 认为只是"命名不规范"或"鼓励用 Hooks"，说不出 Fiber 可中断渲染这个根因。
- 认为 `getDerivedStateFromProps` 可以完全等价替代 `componentWillReceiveProps`，忽略前者拿不到 this、不能比较前后 props 的设计约束。
- 迁移时把副作用从 `componentWillMount` 原样搬到 `getDerivedStateFromProps`（静态方法里根本做不了，也更不该做）。

**延伸追问**：
- 如果候选人答对了，可追问：`getSnapshotBeforeUpdate` 解决什么场景？（如聊天列表在 DOM 更新前记录滚动位置，更新后恢复）
- 如果候选人答错了，可引导：如果 `componentWillMount` 在一次挂载中被调用了两次，里面创建的订阅会怎样？去哪清理？

**相关题目**：
- [FB-15-FS-B-911 为什么 render 必须是纯函数](#FB-15-FS-B-911)
- [FB-15-FS-P-018 React Fiber 架构的两个阶段](#FB-15-FS-P-018)

**参考资源**：
- [React 官方博客 - Update on Async Rendering](https://legacy.reactjs.org/blog/2018/03/27/update-on-async-rendering.html)
- [React 官方文档 - 旧版生命周期](https://legacy.reactjs.org/docs/react-component.html#unsafe_componentwillmount)

**口头回答版**：
> 根因是 Fiber 架构让 Render 阶段变得可中断、可重试、可丢弃。Will 系列方法跑在 Render 阶段，就可能被调用多次，或者调用了但那次渲染被丢弃、永远不会有对应的提交——里面发的请求、建的订阅就成了没人清理的幽灵副作用。所以 React 给了迁移路径：初始化去 constructor，副作用去 componentDidMount，派生 state 用静态的 getDerivedStateFromProps，读 DOM 用 getSnapshotBeforeUpdate。新方法要么拿不到 this、要么只能返回一个值，从 API 设计上就堵死了副作用。

---

<a id="FB-15-FS-B-913"></a>
### FB-15-FS-B-913：React 是如何判断 useEffect 的依赖"变了没有"的？为什么依赖里放对象总是导致 effect 重复执行？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、useEffect、依赖数组、Object.is、浅比较
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 React 判断 `useEffect` 依赖数组是否变化的机制，并分析下面代码的问题：

```jsx
function Profile({ userId }) {
  const [detail, setDetail] = useState(null);

  useEffect(() => {
    fetchUser(userId).then(setDetail);
  }, [{ id: userId }]); // 问题在哪？

  return <div>{detail?.name}</div>;
}
```

**参考答案**：

**判断机制**：每次渲染完成后，React 会把本次的依赖数组与上一次的**逐项**用 `Object.is` 比较。只要有一项不等，就执行新的 effect（先执行上一次的清理函数）；全部相等则跳过。

三种写法的语义：

```jsx
useEffect(fn);        // 没有依赖数组：每次渲染后都执行
useEffect(fn, []);    // 空数组：只在挂载后执行一次（卸载时执行清理）
useEffect(fn, [a, b]);// a 或 b 按 Object.is 比较发生变化时执行
```

题目代码的问题：`{ id: userId }` 是**每次渲染都新建的对象字面量**。即使 `userId` 没变，新对象与旧对象的引用也不同，`Object.is` 判定"变了"，于是 effect 每次渲染都执行，请求被反复发送（如果 `setDetail` 又引起渲染，还可能形成循环）。

修复思路：

```jsx
// 方案一：依赖原始值，对象在 effect 内部构造
useEffect(() => {
  fetchUser(userId).then(setDetail);
}, [userId]);

// 方案二：对象确实需要作为依赖时，用 useMemo 固定引用
const query = useMemo(() => ({ id: userId }), [userId]);
useEffect(() => {
  fetchUser(query.id).then(setDetail);
}, [query]);
```

要点总结：

- 依赖比较是**浅比较**：基本类型比值，对象/数组/函数比引用。
- 函数组件每次渲染都会重建函数体内的对象、数组、函数字面量，它们直接进依赖数组会永远"变化"。
- 反过来，漏写依赖（如 effect 里用了 `userId` 但数组里没写）会让 effect 闭包里的值停留在旧渲染，这也是 React 官方 eslint-plugin-react-hooks 的 `exhaustive-deps` 规则存在的意义。

**评分维度**：
- 能说出逐项 `Object.is` 浅比较的机制及三种依赖写法的语义（40%）
- 能诊断出对象字面量引用每次变化导致 effect 反复执行（35%）
- 能给出依赖原始值或 useMemo 固定引用的修复方案（25%）

**常见错误**：
- 认为依赖数组是"深比较"，放对象进去内容相同就不执行。
- 为消除重复执行把依赖数组改成 `[]`，结果 effect 里用到的是挂载时的旧值（闭包陷阱）。
- 认为 eslint 报的 exhaustive-deps 警告是"误报"，随手注释掉。

**延伸追问**：
- 如果候选人答对了，可追问：依赖里放一个每次渲染新建的函数会怎样？怎么解决？（同样重复执行；用 useCallback 固定引用）
- 如果候选人答错了，可引导： `{} === {}` 的结果是什么？React 比较依赖时比的是值还是引用？

**相关题目**：
- [FB-15-CO-A-009 useEffect 的依赖数组应该怎么写？](#FB-15-CO-A-009)
- [FB-15-FS-B-905 每次渲染都有自己的 props 和 state](#FB-15-FS-B-905)

**参考资源**：
- [React 官方文档 - useEffect](https://react.dev/reference/react/useEffect)
- [Overreacted - A Complete Guide to useEffect](https://overreacted.io/a-complete-guide-to-useeffect/)

**口头回答版**：
> React 是逐项用 Object.is 浅比较依赖数组的：基本类型比值，对象、数组、函数比引用。题目里 `{ id: userId }` 每次渲染都是新对象，引用必然不同，所以 effect 每次都跑，请求反复发。修法是依赖基本值 userId，或者用 useMemo 把对象引用固定住。反过来漏写依赖也不行，effect 闭包里会一直用旧值。eslint 的 exhaustive-deps 规则就是帮你抓这类问题的。

---

<a id="FB-15-FS-B-914"></a>
### FB-15-FS-B-914：useState 的初始值为什么只在首次渲染生效？"惰性初始化"是什么？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、useState、惰性初始化、Hooks、渲染
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
下面两种写法有什么区别？为什么说写法 B 更合理？

```jsx
// 写法 A
const [data, setData] = useState(loadExpensiveData());

// 写法 B
const [data, setData] = useState(() => loadExpensiveData());
```

**参考答案**：

**useState 的实参只在组件首次渲染（挂载）时被读取，之后每次渲染这个参数都会被忽略**——React 从它内部为该 Hook 保存的状态槽里取出已存在的 state 返回。

两种写法的区别就在这个"忽略"上：

- 写法 A：`loadExpensiveData()` 是一个**函数调用表达式**，每次渲染组件函数执行时都会真的调用它，即使算出来的结果只有第一次被用到。**每次渲染都白付一次昂贵计算的开销**。
- 写法 B：传入一个函数。React 约定：如果初始值是函数，就当作**惰性初始化器（lazy initializer）**，只在首次渲染时调用一次，用返回值作为初始 state；后续渲染完全不会调用它。

这个机制可以从原理上理解：函数组件每次渲染都是完整执行一遍函数体，`useState(...)` 这行代码每次都会运行，所以参数表达式每次都会被求值。React 无法阻止"求值"这个动作，只能通过"传函数而非传值"的方式把昂贵计算延迟到真正需要的那一刻。

使用建议：

- 初始值是常量或廉价计算（如 `0`、`''`）：直接传值即可，不需要惰性初始化。
- 初始值需要昂贵计算（大数组构建、读 localStorage 并解析 JSON、深拷贝）：用惰性初始化。
- 惰性初始化器必须是纯函数，不接收参数。

一个关联认知：**首次渲染后再修改初始值来源不会影响 state**。比如 `useState(props.id)`，之后 props.id 变了，state 不会跟着变——初始值只被消费一次。

**评分维度**：
- 能说明初始值只在挂载时被消费、之后参数被忽略（35%）
- 能指出写法 A 每次渲染都执行昂贵计算的浪费（35%）
- 能解释惰性初始化的触发时机和"传函数不传值"的原理（30%）

**常见错误**：
- 认为 `useState(props.xxx)` 会随 props 变化自动同步 state。
- 以为写法 A 的表达式只在第一次求值，忽略了函数体每次渲染都完整执行。
- 在惰性初始化函数里做副作用（如直接发请求），而不是只做计算。

**延伸追问**：
- 如果候选人答对了，可追问：如果确实需要 props 变化后重置 state，有什么做法？（给组件加 key，或在渲染期比较后 setState，或用派生值替代 state）
- 如果候选人答错了，可引导：组件第 100 次渲染时，`useState(loadExpensiveData())` 这一行还执不执行？括号里的函数调用呢？

**相关题目**：
- [FB-15-FS-B-905 每次渲染都有自己的 props 和 state](#FB-15-FS-B-905)
- [FB-15-FS-B-915 key 为什么能重置组件状态](#FB-15-FS-B-915)

**参考资源**：
- [React 官方文档 - useState（惰性初始化）](https://react.dev/reference/react/useState#avoiding-recreating-the-initial-state)
- [React 官方文档 - 你可能不需要 Effect](https://react.dev/learn/you-might-not-need-an-effect)

**口头回答版**：
> useState 的参数只有挂载那次会被读取，之后 React 都从内部状态槽里取旧值，参数直接被忽略。写法 A 的问题是 `loadExpensiveData()` 这个调用表达式每次渲染都会真的执行，结果却被丢掉，纯浪费。写法 B 传的是函数，React 把它当初始化器，只在首次渲染调用一次。所以初始值昂贵时就传函数；常量直接传值。另外记住 `useState(props.x)` 不会随 props 同步，要重置状态可以用 key。

---

<a id="FB-15-FS-B-915"></a>
### FB-15-FS-B-915：为什么修改一个组件的 key 可以重置它的内部状态？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、key、状态重置、组件复用、Diff
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
React 社区有一个常用技巧：给组件换一个 key 就能强制重置它的所有内部 state。请解释这个技巧为什么有效，并举一个适用场景。

**参考答案**：

**原理：React 在对比同一位置的新旧元素时，用 `type + key` 判断"是不是同一个东西"。key 变了，React 就认为这是一个全新的元素——卸载旧组件（销毁其 state 和 DOM），挂载新组件（一切从零初始化）。**

React 的状态是挂在"元素在树中的位置"上的，而不是挂在组件函数上。同一个位置、同一个 type、同一个 key → 复用组件并保留 state；其中 key 不同 → 视为完全不同的组件，旧状态全部丢弃。

典型场景——编辑不同用户时重置表单：

```jsx
function UserEditor({ userId }) {
  // 错误：切换 userId 时，表单里还是上一个用户输入的内容
  return <UserForm userId={userId} />;
}

// 正确：key 变化 → 旧 UserForm 卸载，新 UserForm 重新挂载
// useState(props.xxx) 的初始值会重新生效
function UserEditor({ userId }) {
  return <UserForm key={userId} userId={userId} />;
}
```

这个技巧解决的正是"useState 初始值只在挂载时生效"带来的问题（见 FB-15-FS-B-914）：与其在组件内部监听 props 变化手动重置，不如用 key 告诉 React"这是另一个组件实例"，让框架帮你完成彻底的卸载重建。

注意事项：

- key 是在**父组件**里指定的，子组件自己拿不到 key（它不会出现在 props 里）。
- key 改变会导致整个子树卸载重建，包括 DOM 和所有后代组件的 state，开销比保留式更新大，不要在每次渲染都生成变化的 key（如 `key={Math.random()}`，那会让组件每帧都重建）。
- 同一位置 key 不变、type 不变 → 复用；key 变化 → 重建。这就是 key 参与身份判定的全部语义。

**评分维度**：
- 能说明 React 用 type + key 判定同一位置的元素身份（40%）
- 能说明 key 变化导致卸载重建、state 从头初始化的过程（30%）
- 能举出合理的使用场景并指出不要滥用（随机 key 的危害）（30%）

**常见错误**：
- 认为 key 只是"列表优化的提示"，不知道它决定组件身份、能重置状态。
- 在子组件里试图通过 `props.key` 读取 key（读不到，key 被 React 拦截了）。
- 用 `key={Math.random()}` 或每次渲染生成新 key，导致组件反复卸载重建、输入框失焦、动画中断。

**延伸追问**：
- 如果候选人答对了，可追问：除了重置表单，key 重置技巧还能解决什么问题？（如 Tab 切换时重置滚动位置、重置定时器类组件）
- 如果候选人答错了，可引导：React 怎么判断两次渲染中同一个位置的 `<UserForm />` 是不是"同一个"组件？只看 type 够吗？

**相关题目**：
- [FB-15-CO-B-007 React 中的 key 有什么作用？](#FB-15-CO-B-007)
- [FB-15-FS-B-914 useState 的惰性初始化](#FB-15-FS-B-914)

**参考资源**：
- [React 官方文档 - 保留和重置状态](https://react.dev/learn/preserving-and-resetting-state)
- [React 官方文档 - 使用 key 重置表单](https://react.dev/learn/preserving-and-resetting-state#resetting-a-form-with-a-key)

**口头回答版**：
> React 判断同一位置的元素是不是"同一个"，看的是 type 加 key。key 一变，React 就认为这是新东西：旧组件卸载、state 销毁，新组件从零挂载。所以给组件换 key 是最干净的状态重置手段，典型场景是编辑不同用户时重置表单——比自己在组件里监听 props 变化手动清空优雅得多。但别滥用，比如 key 用随机数会让组件每帧都重建。另外 key 是父组件指定的，子组件通过 props 读不到它。

---

<a id="FB-15-FS-B-916"></a>
### FB-15-FS-B-916：为什么同一位置的元素 type 变了，React 会直接销毁整个子树而不是逐项对比？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、Diff、元素 type、子树重建、组件复用
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
React 的 Diff 有一个重要约定：同一位置的新旧元素如果 type 不同，就直接销毁旧子树、重建新子树，不会继续向下逐项对比。请解释这样设计的原因，以及它对日常写代码的指导意义。

**参考答案**：

**这是 React Diff 算法的第一条启发式假设：不同类型的元素会产生完全不同的子树。**

```jsx
// 旧树                    新树
<div>                     <section>
  <Title />        →        <Title />
</div>                    </section>
```

虽然两棵树里都有 `<Title />`，但 React 发现根元素从 `div` 变成了 `section`，type 不同，于是**整个旧子树（包括 Title 及其 state）直接销毁，全新挂载**，不会去发现"里面其实有一样的组件"。

这样设计的原因：

1. **复杂度从 O(n³) 降到 O(n)**：通用的树 diff 算法（任意移动、匹配节点）复杂度是 O(n³)，一万个节点就要十亿次比较，不可接受。React 用两条假设（type 不同直接重建；列表用 key 标识身份）把比较限制在同层同位置，变成线性复杂度。
2. **实践中 type 不同往往意味着语义彻底改变**：`div` 换成 `section`、`<List>` 换成 `<Table>`，内部结构大概率面目全非，逐项对比的复用收益极低，不如直接重建。

对日常编码的指导意义（这才是面试的落点）：

- **不要在渲染函数里定义组件**：

```jsx
function Parent() {
  // 每次 Parent 渲染都创建一个全新的函数，type 每次都不同
  const Inner = () => <input />;
  return <Inner />; // Inner 每次都被当作"新组件"卸载重建，输入框失焦
}
```

把 `Inner` 提到 `Parent` 外面定义，type 才能保持稳定。

- 同一个位置的条件渲染，尽量保持 type 稳定；想让两棵子树互不保留状态，反而可以利用 type/key 变化主动触发重建。

**评分维度**：
- 能说出"type 不同直接重建子树"这条 Diff 假设（30%）
- 能解释 O(n³) 到 O(n) 的复杂度权衡（35%）
- 能举出"渲染函数内定义组件导致反复重建"这一实践推论（35%）

**常见错误**：
- 认为 React 会深入子树把相同的孙组件挑出来复用。
- 在组件函数体内定义子组件，导致其每次渲染都卸载重建，出现输入框失焦、动画重置，却找不到原因。
- 把"销毁重建"理解成"先 diff 发现全不同再重建"，说不出复杂度层面的设计动机。

**延伸追问**：
- 如果候选人答对了，可追问：type 相同但 props 不同呢？（复用实例，只更新 props，递归 diff 子元素）
- 如果候选人答错了，可引导：如果 React 对每个节点都尝试在旧树里全局找可复用的，一万个节点的列表更新一次要比较多少次？

**相关题目**：
- [FB-15-FS-P-020 React 的 Diff 算法与 key](#FB-15-FS-P-020)
- [FB-15-FS-B-903 React 元素和组件的区别](#FB-15-FS-B-903)

**参考资源**：
- [React 官方文档 - 保留和重置状态](https://react.dev/learn/preserving-and-resetting-state)
- [React 旧版文档 - Reconciliation](https://legacy.reactjs.org/docs/reconciliation.html)

**口头回答版**：
> React diff 的第一条假设就是：type 不同，子树必然不同，直接销毁重建，不往下比。原因是通用树 diff 是 O(n³) 的复杂度，页面上万节点根本跑不动；靠这条假设加 key，就能压到 O(n)。对写代码最大的启示是：别在渲染函数里定义组件，那样每次渲染 type 都是新函数，组件会被反复卸载重建，输入框失焦、动画重置都是这么来的。

---

<a id="FB-15-FS-B-917"></a>
### FB-15-FS-B-917：Context 的工作流程是什么？Provider 的 value 变化时，哪些组件会重新渲染？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、Context、Provider、useContext、重渲染
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请描述 `createContext` / `Provider` / `useContext` 三者如何配合工作，并说明当 Provider 的 value 发生变化时，组件树中哪些组件会重新渲染。

**参考答案**：

**工作流程**：

```jsx
// 1. 创建 Context 对象（模块级，只创建一次）
const ThemeContext = createContext('light');

// 2. 上层用 Provider 提供值
function App() {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={theme}>
      <Page />
    </ThemeContext.Provider>
  );
}

// 3. 任意深的后代用 useContext 订阅取值
function DeepChild() {
  const theme = useContext(ThemeContext);
  return <div className={theme}>内容</div>;
}
```

本质上，Provider 在渲染树上"广播"一个值，`useContext` 让组件直接订阅**离自己最近的上层 Provider**，中间层组件完全不需要经手传递——这就是它解决"prop drilling（逐层透传）"的方式。

**value 变化时谁重新渲染**：

- React 用 `Object.is` 比较 Provider 新旧 value，变了就通知**所有订阅了该 Context 的组件**重新渲染。
- 关键点：这个通知**绕过中间的 memo**。即使中间某层组件被 `React.memo` 包裹、props 没变而被跳过，它下面订阅了该 Context 的后代依然会收到通知并更新。memo 拦的是"父组件渲染导致的向下传递"，拦不住 Context 的直接订阅。
- 不订阅该 Context 的组件不受影响。

**基础层面要建立的性能意识**：每次渲染时如果 Provider 的 value 是新建的对象字面量（`value=&#123;&#123; theme, setTheme &#125;&#125;`），引用每次都变，所有消费者每次都会重渲染。常用做法是用 `useMemo` 固定 value 的引用：

```jsx
const value = useMemo(() => ({ theme, setTheme }), [theme]);
<ThemeContext.Provider value={value}>
```

**评分维度**：
- 能正确描述创建、提供、订阅三步流程及"就近 Provider"规则（35%）
- 能说明 value 用 Object.is 比较、所有订阅者都会重渲染（35%）
- 能指出 Context 通知绕过 memo、以及 value 需 memo 化的实践（30%）

**常见错误**：
- 认为中间层被 `React.memo` 包裹后，下面的消费者就收不到 Context 更新。
- 每次渲染都往 value 里传新对象字面量，导致所有消费者无条件重渲染。
- 认为 `useContext` 会"自动选择需要的字段"，不知道 value 里任何字段变化都会重渲染所有消费者。

**延伸追问**：
- 如果候选人答对了，可追问：一个 Context 的 value 是大对象，但不同组件只关心不同字段，有什么优化思路？（拆分 Context、memo 化、或用选择器类方案如 useSyncExternalStore / zustand）
- 如果候选人答错了，可引导：Context 的值是怎么"穿过"中间组件到达深层消费者的？中间组件 rerender 是必要条件吗？

**相关题目**：
- [FB-15-CO-A-012 Context API 解决了什么问题？有什么性能陷阱？](#FB-15-CO-A-012)
- [FB-15-FS-B-918 createContext 的默认值什么时候生效](#FB-15-FS-B-918)

**参考资源**：
- [React 官方文档 - 使用 Context 深入传递数据](https://react.dev/learn/passing-data-deeply-with-context)
- [React 官方文档 - useContext](https://react.dev/reference/react/useContext)

**口头回答版**：
> 三步：createContext 创建上下文对象，Provider 在树上广播 value，useContext 让任意深的后代订阅最近的那个 Provider。value 用 Object.is 比较，变了就通知所有订阅者重渲染，而且这个通知能绕过中间层的 React.memo——memo 拦不住 Context。所以 value 别传每次渲染新建的对象字面量，用 useMemo 固定引用，否则所有消费者每次都跟着渲染。

---

<a id="FB-15-FS-B-918"></a>
### FB-15-FS-B-918：createContext 的默认值什么时候才会生效？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、Context、默认值、Provider
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
`createContext(defaultValue)` 传入的默认值在什么情况下会被消费者读到？下面代码中 `DeepChild` 读到的值是什么？

```jsx
const ThemeContext = createContext('light');

function App() {
  return (
    <ThemeContext.Provider value={undefined}>
      <DeepChild />
    </ThemeContext.Provider>
  );
}

function DeepChild() {
  const theme = useContext(ThemeContext);
  return <div>{String(theme)}</div>;
}
```

**参考答案**：

**默认值只在消费者的上层"找不到任何匹配的 Provider"时生效。一旦存在 Provider，消费者读到的永远是 Provider 的 value，哪怕 value 是 `undefined`。**

所以题目代码中 `DeepChild` 读到的是 **`undefined`**，不是 `'light'`。

可以把机制理解成：`useContext(Context)` 是从组件位置**向上查找最近的 Provider**，找到就用它的 value；一路找到根都没有，才退回 `createContext` 时的默认值。默认值是"没有 Provider 时的兜底"，不是"value 为 undefined 时的兜底"——React 不会帮你做这层判空。

这个设计的实际用途：

1. **测试/独立渲染组件**：不包 Provider 时组件也能拿到一个合理默认值跑起来。
2. **类型占位**：TypeScript 项目里常用 `createContext<ThemeContextType | null>(null)`，默认值 `null` 用来显式表达"未提供"，消费端判空报错，比静默拿到错误默认值更安全。

常见误解是把它当成"Provider 没传 value 时的后备值"。如果希望 `undefined` 时回退，应该自己处理：

```jsx
const theme = useContext(ThemeContext) ?? 'light';
```

或者干脆不渲染 Provider 时再用默认值兜底。另外注意：默认值本身在 `createContext` 调用时就固定了，它不会因为外部状态变化而更新。

**评分维度**：
- 能说明默认值仅在无匹配 Provider 时生效（40%）
- 能正确判断题目输出为 undefined 并解释"找到 Provider 就用其 value"（35%）
- 能给出默认值的真实用途（测试兜底、TS 类型占位）或自行回退的写法（25%）

**常见错误**：
- 认为 `value={undefined}` 时消费者会拿到 createContext 的默认值。
- 认为默认值是动态计算的，每次渲染都会重新求值（实际是创建时固定的一份）。
- 在有多层 Provider 嵌套时，以为消费者拿到的是最外层或默认值（实际是最近的一层）。

**延伸追问**：
- 如果候选人答对了，可追问：多层同名 Provider 嵌套时，消费者读到哪一层的值？（最近的祖先 Provider）
- 如果候选人答错了，可引导：如果默认值会在 undefined 时兜底，那 Provider 想显式传递 undefined 这个值该怎么办？

**相关题目**：
- [FB-15-FS-B-917 Context 的工作流程](#FB-15-FS-B-917)
- [FB-15-CO-A-012 Context API 解决了什么问题？](#FB-15-CO-A-012)

**参考资源**：
- [React 官方文档 - createContext](https://react.dev/reference/react/createContext)
- [React 官方文档 - useContext](https://react.dev/reference/react/useContext)

**口头回答版**：
> 默认值只在消费者上层完全没有 Provider 时才用。只要树上有 Provider，读到的就是它的 value，哪怕是 undefined。所以题里 DeepChild 拿到的是 undefined 而不是 light。这个默认值的真实用途是测试时不包 Provider 也能跑，或者 TS 项目里传 null 做类型占位。想要 undefined 回退得自己写 `?? 'light'`。

---

<a id="FB-15-FS-B-919"></a>
### FB-15-FS-B-919：虚拟 DOM 到底是什么？它一定比直接操作真实 DOM 快吗？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、虚拟 DOM、Diff、声明式、性能
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释虚拟 DOM 的概念和它解决的问题。有一种说法是"虚拟 DOM 让操作 DOM 变快了"，这个说法准确吗？

**参考答案**：

**虚拟 DOM（Virtual DOM）是用普通 JavaScript 对象对 UI 结构的一份轻量描述**——就是前面说的 React 元素树。它不是浏览器里的真实节点，创建和修改它只涉及内存中的对象操作，成本远低于 DOM 操作。

它解决的问题：

1. **声明式编程模型**：开发者只需描述"这个状态应该长什么样"（`UI = f(state)`），由框架对比新旧两份描述（Diff），算出最小 DOM 变更并批量执行。开发者从繁琐易错的手工 DOM 增删改中解放出来。
2. **跨平台**：描述与渲染分离，同一套组件模型可以由不同渲染器渲染到浏览器 DOM（ReactDOM）、原生移动端（React Native）甚至终端。

**"虚拟 DOM 更快"是不准确的**，更准确的说法是：

- 虚拟 DOM 的上限永远**追不上**极致优化的手工 DOM 操作——它无论如何都多了一层"构建对象 + Diff 比较"的 CPU 和内存开销。
- 它的价值是**用可接受的开销换来了开发效率和可维护性**，并保证"大多数情况下不会慢"：Diff 找出最小变更、批量提交，避免了开发者手动操作时常见的过度更新。
- 极端场景（每帧高频更新、超大表格）仍可能需要绕过它（虚拟列表、Canvas、直接 DOM 操作）。

一句话总结（尤雨溪对 Vue 的表述同样适用于 React）：**虚拟 DOM 的价值不在于"快"，而在于它是声明式渲染的合理代价，保证性能下限的同时大幅提升开发体验。**

**评分维度**：
- 能说明虚拟 DOM 是 JS 对象形式的 UI 描述、操作成本远低于 DOM（30%）
- 能说明它带来声明式编程和 Diff 最小化更新的价值（35%）
- 能辩证评价"更快"的说法：多了 Diff 开销，胜在开发体验和性能下限（35%）

**常见错误**：
- 一口咬定"虚拟 DOM 比原生 DOM 快"，说不出 Diff 本身也有成本。
- 认为每次渲染都会重建整棵真实 DOM 树，不知道 Diff 后是按需最小更新。
- 把虚拟 DOM 当成 React 独有概念，不知道它是通用思想（Vue、Snabbdom 等同样使用）。

**延伸追问**：
- 如果候选人答对了，可追问：什么场景下应该绕过虚拟 DOM？（高频动画、超大列表、富文本/编辑器等，配合 ref、虚拟列表或 Canvas）
- 如果候选人答错了，可引导：如果虚拟 DOM 真的"更快"，那它内部的 Diff 计算是不是零成本的？

**相关题目**：
- [FB-15-FS-B-904 从状态变更到页面更新的流程](#FB-15-FS-B-904)
- [FB-15-FS-P-020 React 的 Diff 算法](#FB-15-FS-P-020)

**参考资源**：
- [React 官方文档 - Render and Commit](https://react.dev/learn/render-and-commit)
- [知乎 - 尤雨溪：虚拟 DOM 的价值](https://www.zhihu.com/question/31809713/answer/53544875)

**口头回答版**：
> 虚拟 DOM 就是用 JS 对象描述界面，改它只动内存，比操作真实 DOM 便宜。它真正解决的是让开发者声明式地写"状态对应什么 UI"，框架负责 Diff 出最小变更再批量提交，还能跨平台。说它"更快"不准确——它永远跑不过极致优化的手工 DOM 操作，毕竟多了一层 Diff 开销；它的意义是用可接受的代价换开发效率，并保证性能下限。极端高频场景还是要绕过它。

---

<a id="FB-15-FS-B-920"></a>
### FB-15-FS-B-920：React 18 为什么用 createRoot 替代了 ReactDOM.render？

**题型**：框架原理题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：15 React
**标签**：React、createRoot、React 18、并发渲染、入口 API
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
React 18 把应用的挂载入口从 `ReactDOM.render` 换成了 `createRoot`。请写出两种写法的差异，并解释 React 为什么要做这个改动。

**参考答案**：

两种写法的对比：

```jsx
// React 17 及之前：Legacy 模式
import ReactDOM from 'react-dom';
ReactDOM.render(<App />, document.getElementById('root'));

// React 18+：并发模式入口
import { createRoot } from 'react-dom/client';
const root = createRoot(document.getElementById('root'));
root.render(<App />);
```

改动的原因：

1. **新旧两套渲染模式的开关**：React 18 引入了并发渲染（可中断渲染、自动批量更新、Suspense 完整能力等），但这些行为与旧版不完全兼容。如果直接升级 `ReactDOM.render` 的行为，会破坏存量应用。于是官方约定：**用哪个入口，就走哪套模式**——`createRoot` 开启并发特性的"Root API"，`ReactDOM.render` 保持 Legacy 行为（在 React 18 中调用会有警告，React 19 已移除）。
2. **API 语义更清晰**：旧 API 把"创建挂载点"和"渲染"揉在一次调用里，卸载还要调 `ReactDOM.unmountComponentAtNode`。新 API 返回一个 `root` 对象，`render` / `unmount` 都是它的方法，职责分明，也支持同一个容器反复渲染。
3. **配套 API 齐全**：SSR 注水对应 `hydrateRoot(container, <App />)`，与服务端的 `renderToPipeableStream` 搭配，取代了旧的 `ReactDOM.hydrate`。

注意点：

- `createRoot` 只需调用一次，后续更新调用 `root.render(<App />)` 或依靠 state 更新驱动，不要每次渲染都新建 root。
- React 18 中若继续用 `ReactDOM.render`，应用能跑但**享受不到自动批量更新、useTransition 等并发特性**，控制台会有弃用警告。

**评分维度**：
- 能正确写出新旧两种入口写法（25%）
- 能说明 createRoot 是并发渲染模式的"开关"，旧 API 保持 Legacy 行为（40%）
- 能提到 root 对象语义（render/unmount）或 hydrateRoot 等配套变化（35%）

**常见错误**：
- 认为只是"换了个名字"，说不出并发模式开关这个本质原因。
- 每次更新都调用一次 `createRoot`，造成重复创建挂载点。
- 认为 React 18 里 `ReactDOM.render` 会直接报错不能用（实际是降级为 Legacy 行为加警告，React 19 才移除）。

**延伸追问**：
- 如果候选人答对了，可追问：SSR 场景下对应的入口 API 是什么？（hydrateRoot）
- 如果候选人答错了，可引导：React 18 的新特性（如 useTransition）在旧入口渲染的应用里能用吗？为什么？

**相关题目**：
- [FB-15-FS-P-019 setState 与 React 18 自动批量更新](#FB-15-FS-P-019)
- [FB-15-FS-P-021 React 18 的 Concurrent 特性](#FB-15-FS-P-021)

**参考资源**：
- [React 官方文档 - createRoot](https://react.dev/reference/react-dom/client/createRoot)
- [React 官方博客 - How to Upgrade to React 18](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)

**口头回答版**：
> React 18 引入了并发渲染，行为和旧版不完全兼容，不能直接把旧入口的行为改掉，否则存量项目全炸。所以官方用入口做开关：createRoot 创建 root 对象再 render，走并发模式，自动批量更新、useTransition 这些新能力才有；老的 ReactDOM.render 保留 Legacy 行为，18 里只是警告，19 才移除。顺带 root 对象的 render、unmount 语义也更清晰，SSR 对应的是 hydrateRoot。注意 createRoot 一个容器只调一次，别每次更新都新建。
