<a id="FB-01-CO-B-901"></a>
### FB-01-CO-B-901：宏任务和微任务分别有哪些常见成员？`queueMicrotask` 是做什么的？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：事件循环、宏任务、微任务、queueMicrotask
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请列举 JavaScript 中常见的宏任务和微任务，并说明 `queueMicrotask` 的作用和使用场景。

**参考答案**：

- **宏任务（macrotask / task）**：整体 script 脚本、`setTimeout` / `setInterval`、`setImmediate`（Node）、I/O 回调、网络请求回调、`MessageChannel` 的 message 回调。
- **微任务（microtask）**：`Promise.prototype.then / catch / finally` 的回调、`queueMicrotask` 注册的回调、`MutationObserver` 回调、`process.nextTick`（Node，优先级高于 Promise 微任务）。

事件循环每一轮：取**一个**宏任务执行 → 执行完毕后**清空整个微任务队列**（期间新产生的微任务也会在本轮执行）→ 必要时进行 UI 渲染 → 进入下一轮宏任务。

`queueMicrotask(fn)` 用于手动把回调注册为微任务，语义上比 `Promise.resolve().then(fn)` 更直白，常用于库内部实现"异步执行但要早于下一个宏任务"的逻辑，例如先收集一批变更再统一处理。

```js
queueMicrotask(() => console.log('micro'));
setTimeout(() => console.log('macro'), 0);
// 输出：micro → macro
```

**评分维度**：
- 成员列举准确（40%）：宏微任务各能举出 3 个以上且归类正确
- 执行规则（35%）：说清"一个宏任务后清空全部微任务"的规则
- queueMicrotask 理解（25%）：知道它与 Promise.then 等价、能说出使用场景

**常见错误**：
- 把 `Promise` 构造函数本身当作微任务（只有 `then/catch/finally` 的回调才是微任务，executor 是同步执行）。
- 把 `requestAnimationFrame` 归为宏任务或微任务（它属于渲染步骤，在微任务清空后、绘制前执行）。
- 认为每轮事件循环只执行一个微任务（实际是清空整个队列）。

**延伸追问**：
- 如果候选人答对了，可追问：`process.nextTick` 和 `Promise.then` 在 Node 中谁先执行？
- 如果候选人答错了，可引导：写一段 `setTimeout` + `Promise.then` 的代码，让候选人按"宏任务→清微任务"的规则推一遍。

**相关题目**：
- [FB-01-CA-B-004 宏任务与微任务输出题](#FB-01-CA-B-004)
- [FB-01-CP-B-004 简述事件循环](#FB-01-CP-B-004)

**参考资源**：
- [MDN - queueMicrotask](https://developer.mozilla.org/zh-CN/docs/Web/API/queueMicrotask)
- [HTML 规范 - Event Loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)

**口头回答版**：
> 宏任务有 setTimeout、setInterval、I/O、script 整体；微任务有 Promise.then 回调、queueMicrotask、MutationObserver，Node 里还有 process.nextTick。事件循环每轮执行一个宏任务，然后清空整个微任务队列。queueMicrotask 就是手动注册一个微任务，等价于 Promise.resolve().then，但更语义化。

---

<a id="FB-01-CO-B-902"></a>
### FB-01-CO-B-902：为什么说 Promise 的状态是不可逆的？executor 中多次调用 resolve 会怎样？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、状态机、异步
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 Promise 的状态流转规则，说明为什么"已 settled"的 Promise 不能再改变状态，以及 executor 中多次调用 `resolve` / `reject` 会发生什么。

**参考答案**：

Promise 有三个状态：`pending`（进行中）、`fulfilled`（已成功）、`rejected`（已失败）。状态只允许两种流转：

- `pending → fulfilled`
- `pending → rejected`

一旦发生流转（settled），状态就**永久锁定**，再调用 `resolve` / `reject` 会被静默忽略：

```js
const p = new Promise((resolve, reject) => {
  resolve('first');
  reject(new Error('second'));   // 被忽略
  resolve('third');              // 被忽略
});
p.then(
  (v) => console.log('ok:', v),   // ok: first
  (e) => console.log('fail:', e)  // 不会执行
);
```

这样设计的原因：

1. Promise/A+ 规范要求一个 Promise 只能 settle 一次，保证 `then` 注册的回调**最多被调度一次**，避免回调式编程中"回调被调用多次"的混乱。
2. 状态不可逆让 Promise 结果可以安全地被多处 `then` 订阅、被缓存复用，调用方无需担心结果中途变化。
3. 对应到语义上：一个异步操作的结果（成功值或失败原因）本来就是确定后不再改变的。

注意区分：`resolve(value)` 后 executor 中后续代码**仍会同步执行**，只是再次改变状态的调用无效。

**评分维度**：
- 状态流转规则（35%）：准确说出三个状态与两种合法流转
- 多次 settle 行为（35%）：知道只有第一次生效且后续被静默忽略
- 设计动机（30%）：能说出"回调最多一次""结果可安全复用"等理由

**常见错误**：
- 认为 `resolve` 之后再 `reject` 会覆盖为失败状态。
- 认为 `resolve` 会立即中断 executor 执行（实际后续同步代码照常执行）。
- 把"状态不可逆"理解成"then 回调立即同步执行"。

**延伸追问**：
- 如果候选人答对了，可追问：`resolve` 一个 pending 状态的 Promise 会发生什么（跟随其状态）？
- 如果候选人答错了，可引导：让候选人现场写多次 resolve 的代码并预测 then 回调执行几次。

**相关题目**：
- [FB-01-CO-B-018 Promise 的三种状态](#FB-01-CO-B-018)
- [FB-01-CO-A-907 Promise.resolve 的细节](#FB-01-CO-A-907)

**参考资源**：
- [Promises/A+ 规范](https://promisesaplus.com/)
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)

**口头回答版**：
> Promise 只有 pending、fulfilled、rejected 三个状态，且只能从 pending 单向流转到 fulfilled 或 rejected。一旦 settled 就锁定，executor 里多次调用 resolve 或 reject 只有第一次生效，其余被静默忽略。这样保证 then 回调最多执行一次，结果可以被安全地多处订阅和缓存。

---

<a id="FB-01-CO-B-903"></a>
### FB-01-CO-B-903：async 函数的返回值是什么？`return` 一个普通值会发生什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：async/await、Promise、返回值
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
async 函数调用后返回什么？`return 1`、`return Promise`、`throw`、不写 `return` 分别会得到什么结果？

**参考答案**：

**async 函数无论函数体里写什么，调用后都返回一个 Promise**。具体规则：

1. `return 1`（普通值）→ 返回 `fulfilled` 状态、值为 `1` 的 Promise。
2. `return somePromise`（或 thenable）→ 返回的 Promise **跟随**该 Promise 的状态（不是简单包一层），它 settle 后外层才 settle。
3. `throw err`（或内部 `await` 的 Promise reject 且未捕获）→ 返回 `rejected` 状态的 Promise。
4. 不写 `return` → 返回 `fulfilled`、值为 `undefined` 的 Promise。

```js
async function f1() { return 1; }
async function f2() { return Promise.reject(new Error('x')); }
async function f3() { throw new Error('y'); }
async function f4() {}

f1().then(v => console.log(v));            // 1
f2().catch(e => console.log(e.message));   // x（跟随内部 Promise 的失败）
f3().catch(e => console.log(e.message));   // y
f4().then(v => console.log(v));            // undefined
```

实战意义：

- async 函数的调用方**永远可以用 `.then` / `await` 统一处理**，无需区分返回值类型。
- 因为返回值总是 Promise，忘记加 `await` 就直接使用结果是常见 bug 来源（拿到的是 Promise 而不是值）。

**评分维度**：
- 核心结论（40%）：明确说出"总是返回 Promise"
- 分支行为（35%）：return 普通值 / return Promise / throw / 无 return 四种情况说对至少三种
- 实践意识（25%）：能指出"忘记 await 拿到的是 Promise"这类实际问题

**常见错误**：
- 认为 `return 1` 时调用方同步拿到 `1`。
- 认为 `return promise` 会包两层（`Promise<Promise<T>>`），实际是状态跟随、自动展开。
- 把 async 函数内未捕获的 throw 当作同步异常，期望外层 `try/catch` 直接捕获（必须 catch 返回的 Promise 或 await）。

**延伸追问**：
- 如果候选人答对了，可追问：return 一个 thenable 对象时，它的 `then` 方法什么时候被调用？
- 如果候选人答错了，可引导：写 `async function f(){ return 1 }`，让候选人用 `instanceof Promise` 验证返回值。

**相关题目**：
- [FB-01-CO-B-906 await 后面可以跟非 Promise 值吗](#FB-01-CO-B-906)
- [FB-01-CA-B-911 async/await 基础执行顺序](#FB-01-CA-B-911)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)

**口头回答版**：
> async 函数永远返回 Promise。return 普通值得到 fulfilled 的 Promise；return 一个 Promise 时外层跟随它的状态而不是包两层；throw 得到 rejected；不写 return 得到值为 undefined 的 fulfilled Promise。所以调用 async 函数必须 await 或 then，否则拿到的是 Promise 本身。

---

<a id="FB-01-CO-B-904"></a>
### FB-01-CO-B-904：`Promise.prototype.finally` 有什么作用？它的回调返回值会影响链式结果吗？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、finally、链式调用
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 `finally` 在 Promise 链中的执行时机、回调的参数与返回值规则，以及它对链上结果传递的影响。

**参考答案**：

`finally(callback)` 在 Promise **无论 fulfilled 还是 rejected 都会执行**回调，执行时机在链走到它这里时（settle 之后）。

三条核心规则：

1. **回调不接收参数**：拿不到成功值或失败原因，只表示"结束了"。
2. **回调返回值被忽略，原结果透传**：`finally` 不会改变链上传递的值或状态。

```js
Promise.resolve('ok')
  .finally(() => {
    console.log('finally');
    return 'ignored';          // 返回值被忽略
  })
  .then((v) => console.log(v)); // 先输出 finally，再输出 ok（原值透传）

Promise.reject(new Error('bad'))
  .finally(() => console.log('cleanup'))
  .catch((e) => console.log(e.message)); // cleanup → bad（原错误透传）
```

3. **例外**：如果 `finally` 回调内部 `throw` 或返回一个 rejected Promise，整条链会以**这个新错误** reject，覆盖原结果。

```js
Promise.resolve('ok')
  .finally(() => { throw new Error('cleanup failed'); })
  .catch((e) => console.log(e.message)); // cleanup failed
```

典型用途：关闭 loading、释放资源、埋点上报等"无论成败都要做"的清理工作，等价于 `.then(cb, cb)` 但更语义化且不碰结果。

**评分维度**：
- 执行时机（30%）：知道成败都会执行
- 参数与透传规则（40%）：说出"无参数、返回值忽略、原结果透传"
- 例外情况（30%）：知道 finally 里抛错会以新错误 reject

**常见错误**：
- 以为 `finally` 回调能接收到结果值，在里面做依赖结果的处理。
- 以为 `finally` 里 `return` 一个值能改写链上的结果。
- 不知道 `finally` 里抛错会覆盖原来的 fulfilled 值，导致排查"结果莫名变成错误"时无从下手。

**延伸追问**：
- 如果候选人答对了，可追问：如果 finally 里返回一个 pending 永不 settle 的 Promise，链会怎样？（一直挂起，等待它 settle）
- 如果候选人答错了，可引导：让候选人用 `.then(cb, cb)` 手工模拟 finally，再对比语义差异。

**相关题目**：
- [FB-01-CA-B-912 finally 透传输出题](#FB-01-CA-B-912)
- [FB-01-CO-A-001 Promise 的链式调用原理](#FB-01-CO-A-001)

**参考资源**：
- [MDN - Promise.prototype.finally](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)

**口头回答版**：
> finally 无论成功失败都会执行，回调不接收参数，返回值被忽略，原来的结果或错误会原样透传给后面的 then 或 catch。唯一的例外是 finally 回调里自己抛错或返回 rejected Promise，链会以这个新错误失败。常用来做关闭 loading 这类清理工作。

---

<a id="FB-01-CO-B-905"></a>
### FB-01-CO-B-905：Generator 函数的基本用法是什么？`next()` 的返回值结构是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Generator、迭代器、yield
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请介绍 `function*` 声明的生成器函数：调用后会发生什么、`yield` 的行为、`next()` 返回值结构，以及一个常见用途。

**参考答案**：

```js
function* gen() {
  console.log('body start');
  yield 1;
  yield 2;
  return 3;
}

const it = gen();        // 函数体不执行，返回一个生成器对象（迭代器 + 可迭代对象）
console.log(it.next());  // body start  { value: 1, done: false }
console.log(it.next());  // { value: 2, done: false }
console.log(it.next());  // { value: 3, done: true }
console.log(it.next());  // { value: undefined, done: true }
```

核心要点：

1. **调用不执行**：调用生成器函数只返回生成器对象，函数体一行都不会跑。
2. **`yield` 暂停**：每次 `next()` 让函数体执行到下一个 `yield` 并暂停，`yield` 后面的表达式就是 `value`。
3. **`next()` 返回 `{ value, done }`**：`done: false` 表示还有后续；函数 `return` 或执行到底时 `done: true`，此时 `value` 是 `return` 的值（无 return 则为 `undefined`）。
4. **生成器对象同时是迭代器和可迭代对象**（有 `Symbol.iterator`），可以直接 `for...of`（注意：`for...of` 拿不到 `return` 的值，因为它只消费 `done: false` 的项）。

常见用途：惰性生成无限序列（如 ID 生成器、斐波那契）、手动控制遍历节奏、作为 async/await 的底层前身（co 库）。

**评分维度**：
- 执行模型（35%）：说出"调用不执行、next 驱动、yield 暂停"
- 返回值结构（35%）：准确给出 `{ value, done }` 及 done 两种状态的含义
- 用途认知（30%）：能举出至少一个合理用途

**常见错误**：
- 认为调用 `gen()` 就执行了函数体。
- 以为 `for...of` 能拿到 `return` 的最终值。
- 把 `yield` 写在生成器内部的普通回调函数里（如 `arr.forEach(() => yield x)`），这在语法上不允许——yield 不能跨函数边界。

**延伸追问**：
- 如果候选人答对了，可追问：`next(value)` 传进去的参数去哪里了？（作为上一个 yield 表达式的值）
- 如果候选人答错了，可引导：让候选人写出 `it.next()` 三次的完整输出对象。

**相关题目**：
- [FB-01-CA-A-916 Generator 执行顺序输出题](#FB-01-CA-A-916)
- [FB-01-CO-P-004 Generator 和 Iterator 的关系](#FB-01-CO-P-004)

**参考资源**：
- [MDN - function*](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*)

**口头回答版**：
> function* 声明的函数调用后不执行，返回一个生成器对象。每次调 next()，函数体执行到下一个 yield 暂停，返回 { value, done }；done 为 true 时表示函数 return 或执行完毕。生成器对象可直接 for...of，但拿不到 return 的值。常用于惰性序列和手动控制迭代。

---

<a id="FB-01-CO-B-906"></a>
### FB-01-CO-B-906：`await` 后面可以跟非 Promise 值吗？会发生什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：async/await、Promise、thenable
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
`await` 后面跟普通值（如 `await 42`）、Promise、thenable 对象分别会发生什么？`await 42` 是同步继续还是异步继续？

**参考答案**：

`await` 后面可以跟**任意值**，规则是：先对表达式求值，再按 `Promise.resolve(value)` 的语义处理：

1. **普通值**（`await 42`）：包装成 fulfilled Promise，await 结果就是 `42`。
2. **Promise**：跟随其状态，fulfilled 取值，rejected 则向上抛。
3. **thenable**（有 `then` 方法的对象）：调用它的 `then` 方法，按回调结果决定 await 的值。

```js
async function demo() {
  const a = await 42;                    // 42
  const b = await Promise.resolve('p');  // 'p'
  const c = await { then(res) { res('t'); } }; // 't'
  console.log(a, b, c);                  // 42 p t
}
demo();
```

关键点：**即使 `await 42` 是普通值，后面的代码也不会同步继续**，而是让出一个微任务后再恢复执行：

```js
async function f() {
  console.log('A');
  await 42;
  console.log('B');   // 在微任务中执行
}
f();
console.log('C');
// 输出：A → C → B
```

这是因为规范上 await 总是异步恢复执行（现代引擎中一次 await 至少产生一次微任务跳转）。理解这一点对分析 async 代码的执行顺序至关重要。

**评分维度**：
- 三类值的处理（40%）：普通值包装、Promise 跟随、thenable 调用 then
- 异步语义（40%）：明确指出 await 普通值也会让出微任务、后续代码异步执行
- 代码验证（20%）：能写出顺序验证的小例子

**常见错误**：
- 认为 `await 42` 会同步继续执行后面的代码。
- 不知道 thenable 会被 `then` 方法"解开"，面试中被自定义 thenable 的输出题卡住。
- 认为 `await` 非 Promise 值会报错。

**延伸追问**：
- 如果候选人答对了，可追问：一个 thenable 的 `then` 里同时调用 `resolve` 和 `reject`，await 结果是什么？（同 Promise，第一次生效）
- 如果候选人答错了，可引导：让候选人先回答 `Promise.resolve(42)` 是什么，再迁移到 await 的语义。

**相关题目**：
- [FB-01-CO-B-903 async 函数的返回值](#FB-01-CO-B-903)
- [FB-01-CA-B-911 async/await 基础执行顺序](#FB-01-CA-B-911)

**参考资源**：
- [MDN - await](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await)
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)

**口头回答版**：
> await 可以跟任意值：普通值会被 Promise.resolve 包装，Promise 会跟随状态，thenable 会被调用 then 方法解开。重点是即使 await 一个普通值，后面的代码也不会同步执行，而是进入微任务队列异步恢复，所以 await 42 后面的 log 会晚于同步代码执行。

---
<a id="FB-01-CO-A-907"></a>
### FB-01-CO-A-907：`Promise.resolve(x)` 对不同参数的行为分别是什么？它和 `new Promise(resolve => resolve(x))` 有区别吗？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、thenable、Promise.resolve
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请分别说明 `Promise.resolve` 接收普通值、Promise 实例、thenable 对象时的行为差异，并比较它与 `new Promise(resolve => resolve(x))` 的区别。

**参考答案**：

`Promise.resolve(x)` 按参数类型分三种行为：

1. **`x` 是普通值**：返回一个新的 fulfilled Promise，值为 `x`。
2. **`x` 是该构造函数的 Promise 实例**：**原样返回同一个对象**，不创建新 Promise。
3. **`x` 是 thenable**（有 `then` 方法的对象，包括其他实现的 Promise）：创建新 Promise，并**异步**调用 `x.then` 来"解开"它，跟随其最终状态。

```js
const p = Promise.resolve(1);
console.log(Promise.resolve(p) === p); // true，原样返回

Promise.resolve({ then(res) { setTimeout(() => res('t'), 0); } })
  .then(v => console.log(v)); // 1 秒后输出 t（跟随 thenable）
```

与 `new Promise(resolve => resolve(x))` 的区别：

- 后者**永远创建一个新 Promise 对象**，即使 `x` 本身就是 Promise（行为上是跟随，但对象引用不同）。
- `Promise.resolve` 对已是 Promise 的输入直接复用，是一次性能优化，也是判断"某对象是否为原生 Promise"的副作用之一。

实践意义：写库函数接收"可能是值也可能是 Promise"的参数时，`Promise.resolve(input).then(...)` 是标准化的归一写法，对三种输入都安全。

**评分维度**：
- 三种参数行为（40%）：普通值包装、Promise 原样返回、thenable 异步解开，说对至少两点
- 与构造函数写法区别（35%）：指出"原样返回 vs 永远新建"这一引用差异
- 实践应用（25%）：能说出归一化输入的使用场景

**常见错误**：
- 认为 `Promise.resolve(promise)` 会包一层新 Promise（实际返回同一引用）。
- 认为 thenable 会被同步调用 `then`（规范要求异步调用，通过微任务）。
- 把 `Promise.resolve` 与 `Promise.reject` 的对称性搞混（reject 不会解开，永远包一层 rejected Promise）。

**延伸追问**：
- 如果候选人答对了，可追问：`Promise.resolve` 接收一个永远 pending 的 Promise，后续 then 会怎样？（永远不执行）
- 如果候选人答错了，可引导：让候选人用 `===` 验证 `Promise.resolve(p) === p` 的结果。

**相关题目**：
- [FB-01-CO-B-902 Promise 状态不可逆](#FB-01-CO-B-902)
- [FB-01-CO-B-906 await 与非 Promise 值](#FB-01-CO-B-906)

**参考资源**：
- [MDN - Promise.resolve](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve)
- [ECMA-262 - Promise Resolve Functions](https://tc39.es/ecma262/#sec-promise-resolve-functions)

**口头回答版**：
> Promise.resolve 对普通值返回新的 fulfilled Promise；对原生 Promise 实例直接原样返回同一对象；对 thenable 则创建新 Promise 并异步解开它。而 new Promise(resolve => resolve(x)) 永远创建新对象，即使 x 是 Promise。实践中常用 Promise.resolve 归一化"值或 Promise"的输入。

---

<a id="FB-01-CO-A-908"></a>
### FB-01-CO-A-908：`await` 的底层机制是什么？为什么说它是 Generator + Promise 的语法糖？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：async/await、Generator、微任务、语法糖
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请从语言机制层面解释 `async/await` 的实现原理：`await` 做了什么、暂停与恢复如何实现、每次 `await` 产生多少次微任务跳转。

**参考答案**：

`async/await` 本质上是 **Generator 的暂停/恢复能力 + Promise 的异步协调 + 一个自动执行器** 三者的语法封装：

1. **async 函数 ≈ 生成器函数**：`await expr` 可以粗略理解为 `yield Promise.resolve(expr)`——遇到 await 时函数在断点处挂起（保存执行上下文，包括局部变量和指令位置），把控制权交还调用方。
2. **自动执行器**：引擎内置了类似 `co` 库的逻辑——await 的值 settle 后，把结果通过 `next(value)` 送回函数体内继续执行；若 reject 则等价于 `throw(reason)` 注入断点，这就是 `try/catch` 能捕获 await 失败的原因。
3. **返回值包装**：函数最终 return 的值被包装为 Promise 返回给调用方。

关于微任务跳转次数：早期实现中 `await promise` 需要 **3 次**微任务跳转；V8 自 7.2（2019 年，对应 ES2019 规范修订）优化后，对原生 Promise 只需 **1 次**——规范层面移除了两次多余的 `PromiseResolveThenableJob`。这也是一些老面试题里"await 相当于两个 then"的说法在今天已经不准确的原因。

```js
// 等价伪代码
async function f() {
  const v = await expr;
  console.log(v);
}
// ≈ 生成器 + spawn：
function* fGen() {
  const v = yield Promise.resolve(expr);
  console.log(v);
}
```

**评分维度**：
- 机制解释（40%）：说出"挂起 + next 恢复 + 自动执行器"的整体模型
- 错误注入（30%）：知道 reject 时等价于向断点 throw，因此 try/catch 可捕获
- 微任务细节（30%）：了解 V8 优化后一次 await 约等于一次微任务跳转（不苛求具体数字，但要知道"不是同步恢复"）

**常见错误**：
- 认为 await 是"阻塞线程等待结果"（实际是非阻塞挂起，主线程可继续执行其他任务）。
- 死记"await 等于两个/三个 then"的旧结论，不了解 ES2019 后已优化。
- 不知道 async 函数内未捕获的异常会变成返回 Promise 的 reject。

**延伸追问**：
- 如果候选人答对了，可追问：让你用 Generator 手写一个简易版 `spawn`（自动执行器）来模拟 async/await，你会怎么写？
- 如果候选人答错了，可引导：先让候选人解释 Generator 的 `next(value)` 传参机制，再映射到 await 的恢复过程。

**相关题目**：
- [FB-01-CD-P-003 手写 Generator 自动执行器](#FB-01-CD-P-003)
- [FB-01-CO-B-906 await 与非 Promise 值](#FB-01-CO-B-906)

**参考资源**：
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)
- [ECMA-262 - AsyncFunctionStart](https://tc39.es/ecma262/#sec-async-functions-abstract-operations-async-function-start)

**口头回答版**：
> async/await 是 Generator 加 Promise 的语法糖：await 相当于把表达式包成 Promise 后 yield，函数挂起；引擎内置自动执行器，等 Promise settle 后用 next 把值送回，reject 时则用 throw 注入，所以 try/catch 能捕获。执行上每次 await 至少产生一次微任务跳转，ES2019 后 V8 把原来的三次跳转优化成了一次。

---

<a id="FB-01-CO-A-909"></a>
### FB-01-CO-A-909：为什么 tree-shaking 只对 ES Module 有效，对 CommonJS 无能为力？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、10 构建工具
**标签**：模块化、ESM、CommonJS、tree-shaking
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
打包器的 tree-shaking 依赖 ESM 的什么特性？为什么同样的逻辑用 CommonJS 写就无法被安全地摇掉？

**参考答案**：

核心原因是 **ESM 的导入导出是静态结构，编译期即可确定；CJS 是运行时动态求值，无法静态分析**。

ESM 侧的静态保证：

1. `import` / `export` 只能写在模块顶层，不能出现在条件分支、函数内部；
2. 导入的模块名、导出的绑定名都是**字面量语法**，不能用变量拼接；
3. 因此打包器在不执行任何代码的前提下，就能构建出完整的依赖图，并标记哪些导出被引用、哪些是"死代码"，交给压缩器（Terser/esbuild）删除。

CJS 侧的反例：

```js
// 以下写法全部合法，但彻底破坏静态分析
const name = condition ? 'a' : 'b';
const mod = require('./' + name);   // 动态路径，依赖图无法确定

if (process.env.FEATURE) {
  module.exports.extra = require('./heavy'); // 条件导出
}

const utils = require('./utils');
utils[someRuntimeKey]();             // 动态访问成员，无法确定用了哪些导出
```

补充要点：

- 打包器（webpack）对 CJS 也能做**有限的** tree-shaking（如直接 `require` 字面量 + 简单使用），但没有规范保证，优化是启发式的、不可依赖。
- ESM 也不是天然全量可摇：有副作用的模块（如 polyfill、注册全局样式）需要用 `package.json` 的 `sideEffects: false` 或数组显式声明，帮助打包器安全删除未被引用的模块。
- `import()` 动态导入介于两者之间：路径是字面量时可做 chunk 分割，但返回值结构不参与静态摇树。

**评分维度**：
- 静态结构本质（40%）：准确说出"顶层限定 + 字面量 + 编译期依赖图"
- CJS 反例（30%）：能举出动态 require / 条件导出等至少一个破坏静态分析的例子
- 工程延伸（30%）：提到 sideEffects 字段或动态 import 的边界

**常见错误**：
- 笼统回答"因为 ESM 是静态的、CJS 是动态的"但说不出任何具体破坏分析的例子。
- 认为只要文件用 `import` 语法写就一定能被 tree-shake（忽略了 sideEffects 的影响）。
- 认为 tree-shaking 发生在运行时（实际是构建期的静态分析 + 死代码删除）。

**延伸追问**：
- 如果候选人答对了，可追问：你的组件库 package.json 里 `sideEffects` 应该怎么配？css 文件引入怎么处理？（css 有副作用，需列入 sideEffects 数组）
- 如果候选人答错了，可引导：让候选人思考 `require('./' + name)` 这种写法，打包器如何知道要包含哪个文件。

**相关题目**：
- [FB-01-CP-A-001 ES6 模块与 CommonJS 模块的区别](#FB-01-CP-A-001)
- [FB-01-CO-A-017 import.meta 和动态 import](#FB-01-CO-A-017)

**参考资源**：
- [webpack 官方文档 - Tree Shaking](https://webpack.js.org/guides/tree-shaking/)
- [MDN - JavaScript modules](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules)

**口头回答版**：
> tree-shaking 依赖编译期的静态依赖分析。ESM 的 import/export 只能写在顶层且绑定名是字面量，打包器不执行代码就能算出哪些导出没被用到并删除。CJS 的 require 是普通函数调用，可以拼路径、写进条件分支，exports 也能运行时动态赋值，静态分析无从下手。另外要用 sideEffects 字段告诉打包器哪些模块有副作用，否则 ESM 也不敢随便删。

---

<a id="FB-01-CO-A-910"></a>
### FB-01-CO-A-910：`for await...of` 是什么？异步迭代器和普通迭代器有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：异步迭代器、for await、Symbol.asyncIterator
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释异步迭代器协议（`Symbol.asyncIterator`）与 `for await...of` 的工作机制，它和普通 `for...of` 有什么区别，并举一个实际应用场景。

**参考答案**：

**异步迭代器协议**：对象实现 `[Symbol.asyncIterator]()` 方法，返回一个异步迭代器——其 `next()` 返回 `Promise<{ value, done }>`（普通迭代器的 `next()` 直接返回 `{ value, done }`）。

```js
const asyncIterable = {
  [Symbol.asyncIterator]() {
    let i = 0;
    return {
      next() {
        return i < 3
          ? Promise.resolve({ value: i++, done: false })
          : Promise.resolve({ value: undefined, done: true });
      },
    };
  },
};

for await (const v of asyncIterable) {
  console.log(v); // 依次输出 0、1、2（每次迭代串行 await）
}
```

与 `for...of` 的区别：

1. `for...of` 消费同步迭代器（`Symbol.iterator`），值立即可得；`for await...of` 每次迭代会 **await** 一次 `next()` 的结果，天然串行。
2. `for await...of` 也**兼容同步可迭代对象**：会把每个值用 `Promise.resolve` 包装，因此可以 await 一个 Promise 数组（`for await (const r of promiseArray)`），按顺序取出 settle 后的值。
3. 反向不成立：`for...of` 不能消费异步可迭代对象。

典型应用：

- **分页接口拉取**：封装"每次 yield 一页"的异步生成器，调用方用 for await 无感遍历所有页。
- **流式数据**：Node.js 的 Readable 流、fetch 响应的 `response.body`（Web Streams）都是异步可迭代的，for await 可逐 chunk 处理。
- **异步生成器**（`async function*`）：`yield` 的值可以 await 后再产出，与 for await 配套使用。

**评分维度**：
- 协议定义（35%）：说出 `Symbol.asyncIterator` 与 `next()` 返回 Promise 的差异
- 工作机制（35%）：知道每次迭代串行 await，且兼容同步可迭代对象
- 应用场景（30%）：举出分页 / 流式数据等至少一个真实场景

**常见错误**：
- 以为 `for await` 能并行消费所有值（实际是严格串行，下一个 next 等上一个 settle）。
- 混淆 `Symbol.iterator` 与 `Symbol.asyncIterator`，给对象只实现同步版本却用 for await 消费含异步逻辑的数据源。
- 认为 for await 只能用于异步生成器，不知道它能消费 Promise 数组。

**延伸追问**：
- 如果候选人答对了，可追问：如果想并行拉取分页数据又要按顺序处理，for await 合适吗？（不合适，需要预取或并发控制）
- 如果候选人答错了，可引导：让候选人先写出普通迭代器的 next 返回结构，再加一层 Promise 改成异步版本。

**相关题目**：
- [FB-01-CO-P-008 Iterator / Iterable 协议](#FB-01-CO-P-008)
- [FB-01-CO-B-905 Generator 基本用法](#FB-01-CO-B-905)

**参考资源**：
- [MDN - for await...of](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of)
- [MDN - 迭代协议](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols)

**口头回答版**：
> 异步迭代器实现 Symbol.asyncIterator，next() 返回 Promise 版的 { value, done }。for await...of 每次迭代都串行 await 一次结果，也能兼容普通可迭代对象和 Promise 数组。典型场景是分页拉取和流式数据，比如 Node 流和 fetch 的流式响应都可以直接 for await 逐块处理。

---
<a id="FB-01-CA-B-911"></a>
### FB-01-CA-B-911：下面代码的输出顺序是什么？（await 让出微任务）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：async/await、事件循环、微任务
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
async function foo() {
  console.log('foo start');
  await Promise.resolve();
  console.log('foo end');
}

console.log('script start');
foo();
console.log('script end');
```

请说出输出顺序。

**参考答案**：

```
script start
foo start
script end
foo end
```

逐步分析：

1. `console.log('script start')` 同步执行，输出第 1 行。
2. 调用 `foo()`：async 函数在**第一个 await 之前**的部分是同步执行的，输出 `foo start`。
3. 遇到 `await Promise.resolve()`：函数在此处挂起，**await 之后的剩余代码（`console.log('foo end')`）被放入微任务队列**，控制权交还调用方。
4. `console.log('script end')` 同步执行，输出第 3 行。
5. 同步代码执行完毕，清空微任务队列，恢复 foo 的执行，输出 `foo end`。

一句话规律：**await 会把 async 函数切成两段——await 前同步执行，await 后进入微任务**。

**评分维度**：
- 输出正确（50%）：四行顺序完全正确
- 机制解释（30%）：说出"await 前同步、await 后入微任务队列"
- 规则迁移（20%）：能把该规律迁移到 await 任意表达式的情况

**常见错误**：
- 认为 async 函数整体都是异步执行，`foo start` 也会晚于 `script end` 输出。
- 认为 `foo end` 会紧跟 `foo start` 输出（把 await 当成同步等待）。
- 把 await 后的代码当成宏任务，认为它晚于 setTimeout(0) 执行。

**延伸追问**：
- 如果候选人答对了，可追问：如果有两个连续的 `await Promise.resolve()`，顺序会怎样变化？
- 如果候选人答错了，可引导：让候选人先把 `await x` 翻译成 `Promise.resolve(x).then(v => ...)` 的形式再推顺序。

**相关题目**：
- [FB-01-CA-B-004 宏任务与微任务输出题](#FB-01-CA-B-004)
- [FB-01-CA-A-917 async/await 混合进阶输出题](#FB-01-CA-A-917)

**参考资源**：
- [MDN - await](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await)

**口头回答版**：
> 输出是 script start、foo start、script end、foo end。关键是 async 函数在第一个 await 之前的代码同步执行，await 之后的部分被放进微任务队列，等同步代码跑完才恢复。一句话：await 把函数切成两段，前段同步、后段微任务。

---

<a id="FB-01-CA-B-912"></a>
### FB-01-CA-B-912：下面代码的输出是什么？（Promise 链上 finally 的透传行为）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、finally、链式调用
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
Promise.resolve('ok')
  .finally(() => {
    console.log('finally-1');
    return 'replaced';
  })
  .then((v) => console.log('then:', v));

Promise.reject(new Error('bad'))
  .finally(() => console.log('finally-2'))
  .then((v) => console.log('never'))
  .catch((e) => console.log('catch:', e.message));
```

请说出输出内容。

**参考答案**：

```
finally-1
finally-2
then: ok
catch: bad
```

分析：

1. 两条链的 `finally` 回调分别注册为微任务，先注册先执行，所以先输出 `finally-1`、`finally-2`。
2. 第一条链：`finally` 回调里的 `return 'replaced'` **被忽略**，原值 `'ok'` 透传给后面的 `then`，输出 `then: ok`。
3. 第二条链：`finally` 不改变 rejected 状态，错误继续向后传递，`then` 被跳过，`catch` 捕获后输出 `catch: bad`。

三条规则总结：`finally` 回调**不接收参数**、**返回值被忽略**、**原结果（值或错误）原样透传**。

**评分维度**：
- 输出正确（50%）：四行内容与顺序全部正确
- 透传规则（30%）：明确说出返回值被忽略、原结果透传
- 状态保持（20%）：知道 finally 不改变 rejected 状态、错误继续向后传递

**常见错误**：
- 认为 `then:` 会输出 `replaced`（误以为 finally 的返回值能改写链上的值）。
- 认为第二条链的 `then` 会执行，输出 `never`。
- 只注意到单条链内部顺序，忽略两条链之间按注册顺序交错（先两个 finally，再 then/catch）。

**延伸追问**：
- 如果候选人答对了，可追问：如果 `finally` 回调里 `throw new Error('x')`，后续输出会变成什么？（链以新错误 reject，then 不执行）
- 如果候选人答错了，可引导：让候选人把 finally 改写成 `.then(cb, cb)` 的等价形式，再比较差异（等价形式会把 cb 的返回值带进链上）。

**相关题目**：
- [FB-01-CO-B-904 Promise.prototype.finally 的作用](#FB-01-CO-B-904)
- [FB-01-CO-A-001 Promise 的链式调用原理](#FB-01-CO-A-001)

**参考资源**：
- [MDN - Promise.prototype.finally](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)

**口头回答版**：
> 输出依次是 finally-1、finally-2、then: ok、catch: bad。finally 的回调不接收参数、返回值被忽略，链上的值或错误原样透传，所以第一条链 then 拿到 ok，第二条链错误穿过 finally 被 catch 捕获。两条链之间按微任务注册顺序交错执行。

---

<a id="FB-01-CA-B-913"></a>
### FB-01-CA-B-913：下面代码的输出是什么？（Promise 的 executor 是同步执行的）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、executor、同步执行、微任务
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log('start');

const p = new Promise((resolve) => {
  console.log('executor');
  resolve('done');
  console.log('after resolve');
});

p.then((v) => console.log('then:', v));

console.log('end');
```

请说出输出顺序。

**参考答案**：

```
start
executor
after resolve
end
then: done
```

逐步分析：

1. `new Promise(executor)` 的 **executor 回调是同步执行的**，所以 `executor` 和 `after resolve` 在构造时立即输出——`resolve()` 并不会中断函数执行。
2. `p.then(...)` 只是**注册**回调；此时 p 已是 fulfilled 状态，回调被放入微任务队列，不会立即执行。
3. `console.log('end')` 同步执行。
4. 同步代码结束，清空微任务队列，输出 `then: done`。

两个核心考点：**Promise 构造函数是同步的，then 回调是异步（微任务）的；resolve 之后 executor 内剩余代码照常执行**。

**评分维度**：
- 输出正确（50%）：五行顺序完全正确
- executor 同步性（30%）：明确指出 new Promise 的回调同步执行
- resolve 后行为（20%）：知道 resolve 后代码继续执行、then 回调进入微任务

**常见错误**：
- 认为 `executor` 会在微任务或宏任务中才执行。
- 认为 `resolve('done')` 会立即触发 then 回调输出 `then: done`。
- 认为 `resolve` 后 `after resolve` 不会执行（把它当成 return）。

**延伸追问**：
- 如果候选人答对了，可追问：如果 executor 里在 resolve 之前 throw 一个错误，会怎样？（Promise 变为 rejected，且该 throw 被 Promise 捕获不向外抛）
- 如果候选人答错了，可引导：让候选人说明 `new Promise` 与 `p.then` 两个回调各自的执行时机。

**相关题目**：
- [FB-01-CO-B-902 Promise 状态不可逆](#FB-01-CO-B-902)
- [FB-01-CA-B-004 宏任务与微任务输出题](#FB-01-CA-B-004)

**参考资源**：
- [MDN - Promise 构造函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise)

**口头回答版**：
> 输出 start、executor、after resolve、end、then: done。new Promise 的 executor 是同步执行的，resolve 也不会中断它，所以前两行在构造时就输出；then 只是注册回调，回调进微任务队列，等同步代码 end 输出后才执行。

---

<a id="FB-01-CA-B-914"></a>
### FB-01-CA-B-914：下面代码的输出是什么？（then 链上的值传递与穿透）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、链式调用、值穿透
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
Promise.resolve(1)
  .then((v) => { console.log('A:', v); })
  .then((v) => { console.log('B:', v); return 10; })
  .then((v) => console.log('C:', v));

Promise.resolve(7)
  .then()
  .then((v) => console.log('D:', v));
```

请说出输出内容。

**参考答案**：

```
A: 1
B: undefined
D: 7
C: 10
```

分析（注意两条链在微任务队列中是**交错**执行的）：

1. 同步阶段结束后，队列里已有两个回调：链一的第一个 then（A）、链二的空 then（透传）。
2. 执行 A：输出 `A: 1`，回调里只打印、**没有 return**，等价于 `return undefined`，其后续 then（B）入队。队列：`[透传, B]`。
3. 执行空 then：**值穿透**，`7` 原样传给下一个 then（D），D 入队。队列：`[B, D]`。
4. 执行 B：拿到 `undefined`，输出 `B: undefined`；返回 `10`，其后续 then（C）入队。队列：`[D, C]`。
5. 依次输出 `D: 7`、`C: 10`。

两条核心规则：

- **每个 then 的返回值（或抛出的错误）决定下一个 then 的输入**；不显式 return 就是 `undefined`。
- **then 不传回调（或传的不是函数）时值/错误会穿透到下一个 then/catch**。

**评分维度**：
- 输出正确（50%）：四行全部正确
- 返回值规则（30%）：说出"不 return 则下个 then 拿到 undefined"
- 穿透规则（20%）：说出空 then 的透传行为

**常见错误**：
- 认为 `B:` 输出 `1`（误以为值会默认传递，忽略回调不显式 return 时是 undefined）。
- 认为 `then()` 不传参数会报错或中断链条。
- 按链书写顺序输出 `C: 10` 在 `D: 7` 之前（忽略两条链的回调在同一微任务队列中交错排队，B 执行后 C 排在已入队的 D 之后）。

**延伸追问**：
- 如果候选人答对了，可追问：如果第一个 then 里 `return Promise.resolve(100)`，后面链条会怎样？（链会等待并跟随这个 Promise，C 的输出会更靠后）
- 如果候选人答错了，可引导：让候选人在纸上画出每个 then 的"输入值 → 返回值"表格，并标注每次回调入队的时刻。

**相关题目**：
- [FB-01-CA-B-912 finally 透传输出题](#FB-01-CA-B-912)
- [FB-01-CO-A-001 Promise 的链式调用原理](#FB-01-CO-A-001)

**参考资源**：
- [MDN - Promise.prototype.then](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then)

**口头回答版**：
> 输出 A: 1、B: undefined、D: 7、C: 10。规则有两条：每个 then 的返回值决定下一个 then 的输入，不显式 return 就是 undefined，所以 B 拿到 undefined；then 不传回调时值会原样穿透，所以第二条链拿到 7。另外两条链的回调在同一微任务队列交错执行，B 返回 10 后 C 排在已入队的 D 后面，所以 D 先于 C 输出。

---

<a id="FB-01-CA-B-915"></a>
### FB-01-CA-B-915：下面的 `try/catch` 能捕获到错误吗？输出是什么？（异步错误的捕获边界）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、错误处理、try/catch、异步
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
// 片段 1
try {
  Promise.resolve().then(() => {
    throw new Error('inside then');
  });
  console.log('sync done');
} catch (e) {
  console.log('caught:', e.message);
}

// 片段 2
async function main() {
  try {
    await Promise.reject(new Error('rejected'));
  } catch (e) {
    console.log('caught:', e.message);
  }
}
main();
```

两个片段分别会输出什么？错误能被捕获吗？

**参考答案**：

片段 1：输出 `sync done`，**catch 捕获不到** `inside then`，该 Promise 成为 unhandled rejection（浏览器控制台报 `Uncaught (in promise)` 错误）。

原因：`try/catch` 只能捕获**同一调用栈内同步抛出**的异常。`then` 的回调在未来某个微任务中执行，此时外层 `try` 所在的同步栈早已退出；回调里的 throw 被 Promise 机制捕获并转化为该 Promise 的 rejected 状态，不会向外冒泡到 try/catch。

片段 2：输出 `caught: rejected`。**await 会"重新抛出" rejected Promise 的错误**，相当于把异步错误带回到 async 函数的当前断点同步抛出，因此能被 try/catch 捕获。

正确姿势总结：

- Promise 链：用 `.catch()` 收尾，或全局监听 `unhandledrejection`。
- async/await：用 `try { await ... } catch {}` 捕获。

**评分维度**：
- 片段 1 结论（35%）：知道捕获不到且变成 unhandled rejection，并解释调用栈原因
- 片段 2 结论（35%）：知道 await 会把 rejection 转化为可捕获的异常
- 方案掌握（30%）：能说出 .catch / try-await / unhandledrejection 监听等正确处理方式

**常见错误**：
- 认为片段 1 会输出 `caught: inside then`（以为 try/catch 能跨异步边界捕获）。
- 认为 Promise 中的 throw 会像同步代码一样让进程直接崩溃，不知道它被转化为 rejection。
- 写 async 代码时只 try/catch 却忘记 await（`try { asyncFn() } catch {}` 同样捕获不到）。

**延伸追问**：
- 如果候选人答对了，可追问：如何兜底捕获全站未被处理的 Promise rejection？（`window.addEventListener('unhandledrejection', ...)`）
- 如果候选人答错了，可引导：让候选人比较 `throw` 在同步函数、setTimeout 回调、then 回调三种位置的不同命运。

**相关题目**：
- [FB-01-CA-P-002 catch 能否捕获到错误](#FB-01-CA-P-002)
- [FB-01-CO-B-015 异常的捕获与处理](#FB-01-CO-B-015)

**参考资源**：
- [MDN - Promise 错误处理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Using_promises#错误处理)
- [MDN - unhandledrejection 事件](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/unhandledrejection_event)

**口头回答版**：
> 片段 1 捕获不到：then 回调在未来的微任务里执行，外层 try 的调用栈早已退出，throw 被 Promise 转化为 rejected 状态，最终变成 unhandled rejection。片段 2 能捕获：await 会把 rejected 的错误在当前断点重新抛出，等价于同步异常。所以 Promise 链要用 .catch 收尾，async 代码用 try/catch 包住 await。

---
<a id="FB-01-CA-A-916"></a>
### FB-01-CA-A-916：下面代码的输出是什么？（Generator 的 next 传参与执行顺序）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Generator、yield、迭代器
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function* gen() {
  const a = yield 1;
  console.log('a =', a);
  const b = yield 2;
  console.log('b =', b);
  return a + b;
}

const it = gen();
console.log('R1:', it.next(100).value);
console.log('R2:', it.next(10).value);
console.log('R3:', it.next(20));
```

请说出输出内容。

**参考答案**：

```
R1: 1
a = 10
R2: 2
b = 20
R3: { value: 30, done: true }
```

逐步分析：

1. `it.next(100)`：启动生成器，执行到第一个 `yield 1` 暂停，返回 `{ value: 1, done: false }`。**注意第一次 next 的传参 `100` 被丢弃**——因为此时还没有任何 yield 表达式在等待接收值。
2. `it.next(10)`：`10` 成为上一个 `yield 1` 表达式的求值结果，即 `a = 10`，输出 `a = 10`；继续执行到 `yield 2` 暂停，返回 value 为 `2`。
3. `it.next(20)`：`b = 20`，输出 `b = 20`；函数 return `a + b = 30` 结束，返回 `{ value: 30, done: true }`。

核心机制：**`next(v)` 传入的值会成为"上一个暂停的 yield 表达式"的值**，这是生成器双向通信的基础。

**评分维度**：
- 输出正确（50%）：五行内容与顺序全部正确
- 传参机制（30%）：准确说出"next 的值注入上一个 yield 表达式"
- 边界认知（20%）：知道第一次 next 传参无效

**常见错误**：
- 认为 `a` 的值是 `100`（不知道第一次 next 传参被丢弃）。
- 认为 `next(10)` 传入的值是下一个 yield 的产出（方向搞反：传入值是 yield 表达式的"接收值"，产出值是 yield 后面表达式的值）。
- 漏看 return，认为 R3 是 `{ value: undefined, done: true }`。

**延伸追问**：
- 如果候选人答对了，可追问：如何向生成器内部注入一个错误并让它自己处理？（`it.throw(err)`，内部用 try/catch 包住 yield 即可捕获）
- 如果候选人答错了，可引导：让候选人把每个 yield 想象成"先吐出右边、后接收左边"的两个阶段，分步推演。

**相关题目**：
- [FB-01-CO-B-905 Generator 基本用法](#FB-01-CO-B-905)
- [FB-01-CO-P-004 Generator 和 Iterator 的关系](#FB-01-CO-P-004)

**参考资源**：
- [MDN - Generator.prototype.next](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next)

**口头回答版**：
> 输出依次是 R1: 1、a = 10、R2: 2、b = 20、R3: { value: 30, done: true }。关键是 next(v) 传入的值会成为上一个 yield 表达式的值：a 拿到 10，b 拿到 20。第一次 next 的传参 100 被丢弃，因为还没有 yield 在等它。最后 return 30，done 为 true。

---

<a id="FB-01-CA-A-917"></a>
### FB-01-CA-A-917：下面代码的输出顺序是什么？（async/await + Promise 链 + setTimeout 混合进阶）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：async/await、事件循环、微任务、宏任务
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log('1');

setTimeout(() => {
  console.log('2');
  Promise.resolve().then(() => console.log('3'));
}, 0);

async function run() {
  console.log('4');
  await Promise.resolve();
  console.log('5');
  await Promise.resolve();
  console.log('6');
}

run();

Promise.resolve()
  .then(() => { console.log('7'); })
  .then(() => { console.log('8'); });

console.log('9');
```

请说出输出顺序。

**参考答案**：

```
1 4 9 5 7 6 8 2 3
```

逐步推演：

**同步阶段**：输出 `1`；调用 `run()` 同步执行到第一个 await 前，输出 `4`；`run()` 在第一个 await 处挂起，其恢复（输出 `5`）排入微任务队列，记为 M1。随后 `Promise.resolve().then(...)` 的第一个回调（输出 `7`）排入微任务队列，记为 M2。最后输出 `9`。此时微任务队列：`[M1, M2]`。

**微任务清空阶段**：

- 执行 M1：输出 `5`，遇到第二个 await，其恢复（输出 `6`）排入队尾，队列变为 `[M2, M3]`。
- 执行 M2：输出 `7`，其后续 then（输出 `8`）排入队尾，队列变为 `[M3, M4]`。
- 执行 M3：输出 `6`。
- 执行 M4：输出 `8`。

**宏任务阶段**：执行 setTimeout 回调，输出 `2`，其内部的 Promise.then 输出 `3`（宏任务内产生的微任务立即清空，所以 3 紧跟 2）。

关键理解：每次 `await`（ES2019 之后的引擎）产生一次微任务跳转；then 链的每一环都重新排队，因此两个 await 的恢复与 then 链的各环节是**交错**执行的。

**评分维度**：
- 输出正确（50%）：九个数顺序完全正确
- 交错机制（30%）：能解释 M1/M2 排队以及 M3/M4 的队尾追加规则
- 宏任务内微任务（20%）：知道 setTimeout 回调里的 Promise.then 会在该宏任务后立即执行

**常见错误**：
- 输出 `1 4 9 5 6 7 8 2 3`：误以为 async 函数的两个 await 恢复会连续执行，忽略 then 链也在同一队列排队。
- 输出 `... 2 3` 顺序搞反，或认为 `3` 要等下一轮宏任务。
- 认为 `run()` 整体是异步的，`4` 出现在 `9` 之后。

**延伸追问**：
- 如果候选人答对了，可追问：把第二个 await 换成 `await new Promise(r => setTimeout(r, 0))`，输出会怎样变化？（`6` 落入宏任务阶段，排在 `2` 之后）
- 如果候选人答错了，可引导：让候选人在纸上维护一个"微任务队列"数组，每步写出入队/出队。

**相关题目**：
- [FB-01-CA-B-911 await 让出微任务](#FB-01-CA-B-911)
- [FB-01-CA-A-001 事件循环嵌套进阶](#FB-01-CA-A-001)

**参考资源**：
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

**口头回答版**：
> 输出 1、4、9、5、7、6、8、2、3。同步阶段输出 1、4、9，微任务队列里排着 run 的恢复和 then 链第一环；之后每次 await 恢复和 then 链的每一环都重新排到队尾，所以 5、7、6、8 交错输出；最后宏任务 setTimeout 输出 2，其内部微任务立即输出 3。

---

<a id="FB-01-CA-A-918"></a>
### FB-01-CA-A-918：下面代码的输出是什么？（Promise.all 中一个 reject 后，其余任务还会继续吗）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise.all、错误处理、异步并发
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const p1 = new Promise((res) => setTimeout(() => { console.log('p1 done'); res(1); }, 100));
const p2 = new Promise((_, rej) => setTimeout(() => { console.log('p2 reject'); rej(new Error('fail')); }, 50));
const p3 = new Promise((res) => setTimeout(() => { console.log('p3 done'); res(3); }, 150));

Promise.all([p1, p2, p3])
  .then((v) => console.log('all ok:', v))
  .catch((e) => console.log('all fail:', e.message));
```

请按时间顺序说出输出内容，并解释原因。

**参考答案**：

```
p2 reject        (约 50ms)
all fail: fail   (紧接着 p2 reject，同一宏任务后的微任务)
p1 done          (约 100ms)
p3 done          (约 150ms)
```

分析：

1. `Promise.all` 是**快速失败（fail-fast）**语义：任一成员 reject，`all` 返回的 Promise 立即以该原因 reject，不再等待其余成员——所以 `all fail` 在 50ms 处就输出。
2. **但其余 Promise 不会被取消**：p1、p3 在 all 创建前就已在运行，JavaScript 的 Promise 本身没有取消机制，它们的回调照常执行，所以 `p1 done`、`p3 done` 依然输出。
3. `then` 的成功分支不会执行。

工程启示：

- 需要"等全部 settle、收集成败明细"时用 `Promise.allSettled`。
- 需要真正中止进行中的操作时，要自己配合 `AbortController` 取消底层请求，Promise.all 不负责这个。
- 成员 reject 后若没有 catch，其 rejection 已被 all 消费；但 p1/p3 若后续 reject 且无人处理，会产生 unhandled rejection。

**评分维度**：
- 输出正确（40%）：四行内容与时间顺序正确
- fail-fast 理解（30%）：说出 all 立即 reject、不等其余成员
- 无取消语义（30%）：明确其余 Promise 继续执行，并能引申到 allSettled / AbortController

**常见错误**：
- 认为 p2 reject 后 p1、p3 会被"取消"或停止执行。
- 认为 `all fail` 要等 150ms 所有任务结束后才输出。
- 认为失败原因是按数组顺序而非按 settle 时间（all 取**最先** reject 的那个）。

**延伸追问**：
- 如果候选人答对了，可追问：如果要求"全部完成后，失败的降级为 null 返回"，怎么改？（每个任务自行 catch 返回兜底值，或改用 allSettled 后映射）
- 如果候选人答错了，可引导：让候选人先回答"Promise 有没有 cancel 方法"，再推导 p1/p3 的命运。

**相关题目**：
- [FB-01-CD-A-003 手写 Promise.all](#FB-01-CD-A-003)
- [FB-01-CD-A-927 手写 Promise.allSettled](#FB-01-CD-A-927)

**参考资源**：
- [MDN - Promise.all](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

**口头回答版**：
> 输出顺序是 p2 reject、all fail: fail、p1 done、p3 done。Promise.all 是 fail-fast：p2 在 50ms 失败时 all 立即 reject；但 Promise 没有取消机制，p1、p3 已经在跑，它们的回调会照常执行。想等全部结束收集明细用 allSettled，想真正中止操作要配合 AbortController。

---

<a id="FB-01-CA-A-919"></a>
### FB-01-CA-A-919：下面两个模块的输出顺序是什么？（ESM 的静态提升与求值顺序）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：ESM、模块化、提升、加载顺序
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
// mod.mjs
console.log('mod loaded');
export const value = 42;

// main.mjs
console.log('main start');
import { value } from './mod.mjs';
console.log('main end:', value);
```

执行 `main.mjs` 的输出顺序是什么？为什么 `import` 写在 `console.log` 之后却先执行了依赖模块？

**参考答案**：

```
mod loaded
main start
main end: 42
```

分析：

1. ESM 的 `import` 声明是**静态的且会被提升**：引擎在解析 main.mjs 时（执行任何语句之前）先完成**模块图构建**——扫描所有 import 声明、加载并解析依赖模块，然后按依赖关系**深度优先**求值。
2. 因此依赖模块 mod.mjs 的顶层代码**先于** main.mjs 的任何语句执行，`mod loaded` 第一个输出。
3. 回到 main.mjs 顶层：`main start`、`main end: 42`。`value` 能拿到 42 是因为 ESM 的 import 是**活绑定（live binding）**——导入的是对导出绑定的只读引用，此时它已完成初始化。

对比 CommonJS：`require` 是运行时的普通函数调用，写在哪行就在哪行执行；ESM 的 import 写在文件任何位置（必须顶层）都会在模块代码执行前完成链接与依赖求值。

**评分维度**：
- 输出正确（40%）：三行顺序完全正确
- 提升机制（35%）：说出"解析期构建模块图、依赖先求值、import 位置无关"
- 活绑定认知（25%）：提到 import 是活绑定/只读引用，而非值的快照拷贝

**常见错误**：
- 按代码书写顺序推断 `main start` 先输出（把 import 当成运行时的 require）。
- 认为 import 写在中间会报语法错误（顶层任意位置均合法，只是风格上通常放开头）。
- 认为导入的 `value` 是一份拷贝，mod 后续修改不会反映（实际是活绑定，会反映更新）。

**延伸追问**：
- 如果候选人答对了，可追问：如果 mod.mjs 也 import 了 main.mjs（循环依赖），main 里的 `value` 会是什么状态？（涉及 TDZ：在 mod 求值阶段访问 main 的未初始化导出会抛 ReferenceError）
- 如果候选人答错了，可引导：让候选人对比 CJS 中把 `require` 写在两行 console.log 之间的输出。

**相关题目**：
- [FB-01-CP-A-001 ES6 模块与 CommonJS 模块的区别](#FB-01-CP-A-001)
- [FB-01-CO-A-008 ESM 与 CJS 循环依赖的行为差异](#FB-01-CO-A-008)

**参考资源**：
- [MDN - import](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/import)
- [V8 博客 - JavaScript modules](https://v8.dev/features/modules)

**口头回答版**：
> 输出 mod loaded、main start、main end: 42。ESM 的 import 是静态声明并会被提升：引擎在解析阶段先构建模块图、按依赖关系深度优先求值，所以依赖模块的顶层代码先于本模块任何语句执行，import 写在哪一行都一样。导入的 value 是活绑定而不是拷贝。

---

<a id="FB-01-CA-A-920"></a>
### FB-01-CA-A-920：下面代码会发生什么？为什么 `timeout` 永远不输出？（微任务递归饥饿）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：事件循环、微任务、饥饿、阻塞
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
setTimeout(() => console.log('timeout'), 0);

function loop() {
  Promise.resolve().then(() => {
    console.log('tick');
    loop();
  });
}
loop();
```

页面最终的表现是什么？如果把 `Promise.resolve().then` 换成 `setTimeout(..., 0)` 又会怎样？

**参考答案**：

**现象**：控制台不停输出 `tick`，`timeout` **永远不会输出**；在浏览器中页面会失去响应（无法渲染、无法响应点击），相当于主线程被"活锁"。

原因：事件循环每轮的规则是"执行一个宏任务 → **清空微任务队列** → 渲染"。微任务清空期间**新入队的微任务也在本轮继续执行**。`loop` 每次在微任务中又注册一个新的微任务，队列永远清不空，事件循环永远走不到下一个宏任务——`setTimeout` 回调没有机会执行，渲染也没有机会发生。这就是**微任务饥饿（starvation）**。

换成 `setTimeout` 递归：

```js
function loop() {
  setTimeout(() => {
    console.log('tick');
    loop();
  }, 0);
}
```

此时每次回调是一个**新宏任务**，每轮事件循环只执行一个，两轮之间微任务队列可以清空、浏览器可以渲染，`timeout` 会正常输出，页面也不会卡死（只是 tick 以每轮一个的速率执行）。

工程意义：需要"分片执行大量任务"时必须用宏任务（setTimeout / MessageChannel / scheduler.postTask）或 rAF 让出主线程，绝不能用微任务递归——React 早期的同步调和卡顿、后来转向时间切片，本质就是同一个问题。

**评分维度**：
- 现象判断（35%）：明确指出 timeout 不执行、页面卡死
- 机制解释（40%）：说出"微任务清空包含新入队的任务，队列永不为空，事件循环无法推进"
- 对比方案（25%）：知道换成 setTimeout 递归后行为正常，并能联系到时间切片实践

**常见错误**：
- 认为微任务每轮只执行一个，tick 和 timeout 会交替输出。
- 认为会立刻栈溢出（递归是通过队列间接调用的，调用栈已退出，不会爆栈）。
- 知道卡死但归因错误，说成"死循环阻塞同步执行"（实际每轮 tick 之间调用栈是空的）。

**延伸追问**：
- 如果候选人答对了，可追问：`process.nextTick` 递归在 Node 里会怎样？（同样饥饿，且 Node 老版本有 maxTickDepth 保护，新版直接饿死事件循环）
- 如果候选人答错了，可引导：让候选人写出事件循环一轮的步骤，再在"清空微任务"步骤上追问"新进来的微任务算哪一轮"。

**相关题目**：
- [FB-01-CO-B-901 宏任务与微任务的常见成员](#FB-01-CO-B-901)
- [FB-01-SC-A-924 大数据量处理的时间切片方案](#FB-01-SC-A-924)

**参考资源**：
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- [HTML 规范 - Event Loop Processing Model](https://html.spec.whatwg.org/multipage/webappapis.html#event-loop-processing-model)

**口头回答版**：
> timeout 永远不输出，页面卡死。因为事件循环每轮要清空微任务队列，而清空期间新入队的微任务也在本轮执行，loop 不断自我注册导致队列永远清不空，事件循环推进不到下一个宏任务。换成 setTimeout 递归就正常：每次回调是独立宏任务，轮与轮之间可以渲染和处理其他任务。所以时间切片必须用宏任务，不能用微任务。

---
<a id="FB-01-SC-B-921"></a>
### FB-01-SC-B-921：页面初始化需要调用三个接口：先登录拿 token，再用 token 查用户信息，最后按用户 ID 拉订单列表。你会怎么组织这段异步代码？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：async/await、Promise、串行、并行
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
三个接口存在严格的数据依赖：`login() → token → getUserInfo(token) → userId → getOrders(userId)`。请给出代码组织方案，并说明：如果其中两个接口其实没有依赖关系，你会怎么优化？如果希望"订单失败不影响页面其余部分渲染"又该怎么改？

**参考答案**：

**串行依赖：async/await 顺序书写**

```js
async function initPage() {
  try {
    const { token } = await login();
    const user = await getUserInfo(token);
    const orders = await getOrders(user.id);
    render(user, orders);
  } catch (err) {
    showError('初始化失败，请重试');
  }
}
```

相比 `.then` 嵌套或回调，async/await 让依赖关系读起来就是自上而下的同步流程，且一个 try/catch 统一兜底。

**无依赖的部分改并行**：假设用户信息和"推荐位配置"互不依赖，用 `Promise.all` 并行，总耗时从"之和"降为"最大值"：

```js
const [user, banners] = await Promise.all([
  getUserInfo(token),
  getBanners(),
]);
```

**局部失败不拖垮整体**：用 `Promise.allSettled` 或给单个请求加 catch 兜底：

```js
const orders = await getOrders(user.id).catch((err) => {
  reportError(err);
  return [];   // 降级为空列表，页面其余部分正常渲染
});
```

回答时应主动提到：串行场景注意错误处理粒度（一个 try 包全部 vs 每步单独捕获）、loading 状态的开启与关闭（finally 里关闭）、以及避免"回调地狱"。

**评分维度**：
- 方案正确性（40%）：串行/并行/降级三种场景的代码组织均正确可运行
- 优化意识（30%）：主动识别无依赖接口可并行，说出耗时从求和变为取最大
- 健壮性（30%）：错误兜底、loading 处理、降级策略至少覆盖两项

**常见错误**：
- 全部接口无差别串行 await，无依赖的接口也排队，首屏时间白白叠加。
- 用 `Promise.all` 后任何一个失败就整页报错，没有局部降级。
- 忘记在 finally 中关闭 loading，请求失败后页面一直转圈。

**延伸追问**：
- 如果候选人答对了，可追问：三个接口都有超时要求，怎么统一加 5 秒超时？
- 如果候选人答错了，可引导：画出三个接口的依赖图，让候选人标出哪些边可以并行。

**相关题目**：
- [FB-01-SC-B-923 给接口请求加超时控制](#FB-01-SC-B-923)
- [FB-01-CA-A-918 Promise.all 的 fail-fast 行为](#FB-01-CA-A-918)

**参考资源**：
- [MDN - Promise.all](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

**口头回答版**：
> 有依赖的就用 async/await 顺序写，try/catch 统一兜底；发现无依赖的接口改成 Promise.all 并行，总耗时从求和变取最大；某个模块允许失败时用 allSettled 或单请求 catch 降级，保证局部失败不拖垮整页。loading 统一在 finally 里关闭。

---

<a id="FB-01-SC-B-922"></a>
### FB-01-SC-B-922：上传文件后后端异步转码，前端需要轮询任务状态直到完成。请设计这个轮询逻辑。

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：轮询、Promise、async/await、setTimeout
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
后端接口 `GET /task/:id` 返回 `{ status: 'pending' | 'success' | 'failed', data? }`。要求：每 2 秒查询一次，任务成功则返回数据，失败则抛错，最长轮询 60 秒超时。请给出实现，并说明为什么不用 `setInterval`。

**参考答案**：

```js
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function pollTask(taskId, { interval = 2000, timeout = 60000 } = {}) {
  const deadline = Date.now() + timeout;

  while (Date.now() < deadline) {
    const res = await fetch(`/task/${taskId}`).then((r) => r.json());

    if (res.status === 'success') return res.data;
    if (res.status === 'failed') throw new Error('任务失败: ' + (res.message || ''));
    await sleep(interval);
  }
  throw new Error('轮询超时');
}
```

为什么不用 `setInterval`：

1. **请求会重叠**：一次查询超过 2 秒时，setInterval 会再发一个新请求，造成并发堆积、响应乱序。while + await 的写法保证"上一次完全结束才等下一个间隔"，节奏严格串行。
2. **无法优雅地返回值/抛错**：轮询是一个"有最终结果的异步流程"，Promise/async 天然匹配；setInterval 需要在外面包一层 Promise 并手动 clearInterval，容易漏清导致内存泄漏。
3. **页面切换/组件卸载时的取消**：await 链可以配合 AbortController 或标志位统一终止；setInterval 的清理点分散。

可加分项：指数退避（失败后 interval ×2 封顶 10 秒）减轻服务端压力；页面隐藏时暂停轮询（`document.visibilitychange`）；轮询中展示进度。

**评分维度**：
- 实现正确（40%）：串行等待、成功/失败/超时三分支完整可运行
- 对比认知（30%）：清楚说出 setInterval 的请求重叠与清理问题
- 工程考量（30%）：提到退避、取消、页面可见性等至少一项加分项

**常见错误**：
- 用 setInterval 轮询且不判断上一次请求是否完成，弱网下请求并发堆积。
- 只有 interval 没有 timeout，任务卡 pending 时无限轮询。
- 组件卸载后轮询仍在继续，泄漏请求并对已卸载组件 setState。

**延伸追问**：
- 如果候选人答对了，可追问：如果用 WebSocket/SSE 推送代替轮询，架构上有什么取舍？（实时性好但引入连接管理复杂度，轮询实现简单、天然兼容负载均衡）
- 如果候选人答错了，可引导：让候选人推演"接口响应耗时 3 秒、interval 2 秒"时 setInterval 方案的请求时间线。

**相关题目**：
- [FB-01-SC-B-923 给接口请求加超时控制](#FB-01-SC-B-923)
- [FB-01-CD-A-928 手写带重试的请求函数](#FB-01-CD-A-928)

**参考资源**：
- [MDN - setInterval](https://developer.mozilla.org/zh-CN/docs/Web/API/setInterval)
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)

**口头回答版**：
> 用 async 函数加 while 循环：每次 await 查询，成功 return、失败 throw，否则 sleep 两秒再下一轮，超过 deadline 抛超时。不用 setInterval 是因为它不管上一次请求是否结束，弱网下请求会重叠乱序，而且清理点分散容易泄漏。可以再加指数退避和页面隐藏时暂停。

---

<a id="FB-01-SC-B-923"></a>
### FB-01-SC-B-923：如何给任意一个接口请求加上 5 秒超时控制？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：Promise、超时、Promise.race、AbortController
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
项目中要求所有接口请求超过 5 秒未响应就判定失败并提示用户。请设计一个通用的超时包装函数，并讨论：超时之后原请求真的停止了吗？如何真正取消它？

**参考答案**：

**方案一：Promise.race / 手动包装**

```js
function withTimeout(promise, ms = 5000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('请求超时')), ms);
    Promise.resolve(promise).then(
      (v) => { clearTimeout(timer); resolve(v); },
      (e) => { clearTimeout(timer); reject(e); }
    );
  });
}

// 等价简写
const withTimeout2 = (promise, ms = 5000) =>
  Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('请求超时')), ms)),
  ]);
```

**关键认知：超时 ≠ 取消**。上面方案只是"不再等待"，底层 fetch 仍在继续，响应到达时被丢弃。要真正中止网络请求，需要 `AbortController`：

```js
async function fetchWithTimeout(url, ms = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    const res = await fetch(url, { signal: controller.signal });
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}
```

abort 后 fetch 会以 `AbortError` reject，浏览器会真正断开连接、停止接收数据；现代浏览器也可以直接用 `AbortSignal.timeout(5000)`。

工程延伸：把超时、取消、重试封装进统一的请求库层（如 axios 的 `timeout` 与 cancel token）；超时时间按接口重要程度分级；超时错误与业务错误区分提示。

**评分维度**：
- 包装函数实现（35%）：withTimeout 逻辑正确、清理定时器
- 超时与取消的辨析（35%）：明确说出"超时只是放弃等待，AbortController 才是真正取消"
- 工程化视野（30%）：提到请求库封装、AbortSignal.timeout 或错误分级提示

**常见错误**：
- 以为 Promise.race 超时后原请求被取消了（实际只是结果被忽略）。
- 成功/失败分支里忘记 clearTimeout，定时器残留。
- 把超时 reject 的错误和业务 reject 混为一谈，用户看到"请求超时"其实是后端 500。

**延伸追问**：
- 如果候选人答对了，可追问：Promise.withResolvers 或 AbortSignal.timeout 这类新 API 能怎么简化这段代码？
- 如果候选人答错了，可引导：让候选人回答"race 输掉的那个 Promise 后来会怎样"，引出取消语义。

**相关题目**：
- [FB-01-SD-P-001 设计一个支持取消的 Promise](#FB-01-SD-P-001)
- [FB-01-CD-A-928 手写带重试的请求函数](#FB-01-CD-A-928)

**参考资源**：
- [MDN - Promise.race](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)
- [MDN - AbortSignal.timeout](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static)

**口头回答版**：
> 用 Promise.race 或手动包装一个 setTimeout reject 即可实现 5 秒超时。但要明确：超时只是放弃等待，原请求还在跑；真正取消要用 AbortController，abort 后 fetch 以 AbortError reject 并断开连接，新项目可以直接用 AbortSignal.timeout。工程上应把超时和取消封装进统一请求层。

---
<a id="FB-01-SC-A-924"></a>
### FB-01-SC-A-924：前端需要对 10 万条数据做批量计算（如格式化、校验）后再渲染，直接 for 循环会卡死页面。如何利用事件循环解决这个问题？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、27 性能优化
**标签**：事件循环、时间切片、宏任务、性能优化
**出现频率**：高频
**预计回答时长**：8-10 分钟

**题目描述**：
一个同步 for 循环处理 10 万条数据耗时约 3 秒，期间页面无法交互、动画掉帧。请给出基于事件循环的改造方案，说明为什么这样能让页面保持响应，并对比 requestIdleCallback、requestAnimationFrame 等替代手段。

**参考答案**：

**核心思路：时间切片——把一个大宏任务拆成多个小宏任务，每片之间让出主线程。**

```js
function processInChunks(items, handler, chunkSize = 500) {
  return new Promise((resolve) => {
    let i = 0;
    function step() {
      const end = Math.min(i + chunkSize, items.length);
      for (; i < end; i++) handler(items[i], i);
      if (i < items.length) {
        setTimeout(step, 0);   // 让出主线程：渲染、事件回调得以执行
      } else {
        resolve();
      }
    }
    step();
  });
}
```

为什么有效：事件循环每轮是"一个宏任务 → 清微任务 → 渲染"。每个 `step` 是一个独立宏任务，两片之间浏览器可以插入渲染帧和用户事件回调，页面保持 60fps 响应。**关键是必须用宏任务让出**——若用 Promise.then 链（微任务）分片，微任务清空规则会把所有片在同一轮执行完，等于没拆。

替代手段对比：

- **requestIdleCallback**：在浏览器空闲期执行，不挤占渲染，但 Safari 不支持，且空闲时机不可控（可能很久不触发），适合低优先级任务。
- **requestAnimationFrame**：每帧渲染前执行一片，保证不丢帧，适合"每帧推进一点"的渐进渲染场景。
- **Web Worker**：计算量真正大时应把纯计算移出主线程，配合 transferable 传递数据，主线程完全无感。
- **scheduler.postTask**（新 API）：带优先级的任务调度，Chrome 已支持。

chunkSize 的取舍：每片建议控制在 8–16ms 内（一帧预算），太小则调度开销占比上升，太大仍会掉帧；也可以按时间预算动态切片（记录片首时间戳，超过 10ms 就让出）。

**评分维度**：
- 方案正确（40%）：分片实现正确，且明确使用宏任务让出
- 机制解释（30%）：能说明微任务分片为什么无效（饥饿问题）
- 手段对比（30%）：rIC / rAF / Worker 至少对比两项，说清适用场景

**常见错误**：
- 用 `Promise.resolve().then` 链或 async/await 循环分片，微任务饥饿导致页面照样卡死。
- 每片处理一条数据就 setTimeout 一次，10 万次宏任务调度开销远超计算本身。
- 只知道"上 Web Worker"但说不出数据结构化克隆的成本，对小计算量场景过度设计。

**延伸追问**：
- 如果候选人答对了，可追问：如何做成"按时间预算"的动态切片而不是固定条数？（每片内检查 performance.now() 是否超过 10ms 预算）
- 如果候选人答错了，可引导：先让候选人回答"微任务和宏任务在渲染时机上的差别"，再推导分片该用哪种。

**相关题目**：
- [FB-01-CA-A-920 微任务递归饥饿](#FB-01-CA-A-920)
- [FB-01-CO-B-901 宏任务与微任务的常见成员](#FB-01-CO-B-901)

**参考资源**：
- [MDN - requestIdleCallback](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestIdleCallback)
- [web.dev - Optimize long tasks](https://web.dev/articles/optimize-long-tasks)

**口头回答版**：
> 用时间切片：把循环按 chunkSize 拆成多段，每段结束后 setTimeout 让出主线程，浏览器在片间插入渲染和事件处理，页面就不卡了。关键是必须用宏任务分片，微任务分片会因饥饿规则在同一轮全部执行完。chunk 控制在 10 毫秒左右，或者按时间预算动态切片。计算量再大就考虑 rAF 逐帧推进、requestIdleCallback 或 Web Worker。

---

<a id="FB-01-SC-A-925"></a>
### FB-01-SC-A-925：搜索联想框中用户快速输入，旧请求的响应比新请求晚返回，导致列表展示了过期结果。如何解决这个接口竞态问题？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：竞态、AbortController、防抖、异步
**出现频率**：高频
**预计回答时长**：8-10 分钟

**题目描述**：
输入框每输入一个字符就发一次联想请求。网络抖动时，先发出的请求可能后返回，把新关键字的结果覆盖成旧关键字的。请给出至少两种解决方案，分析各自优劣。

**参考答案**：

**方案一：序号校验（最后一次为准）**

```js
let lastSeq = 0;

async function onInput(keyword) {
  const seq = ++lastSeq;
  const list = await fetchSuggest(keyword);
  if (seq !== lastSeq) return; // 已有更新的请求发出，丢弃过期响应
  renderSuggest(list);
}
```

实现最简单、不发额外请求也能兼容任意请求库；缺点是旧请求仍然占带宽、占服务端资源，只是结果被丢弃。

**方案二：AbortController 取消旧请求**

```js
let controller = null;

async function onInput(keyword) {
  controller?.abort();          // 取消上一次未完成的请求
  controller = new AbortController();
  try {
    const list = await fetchSuggest(keyword, { signal: controller.signal });
    renderSuggest(list);
  } catch (e) {
    if (e.name === 'AbortError') return; // 被自己取消，静默忽略
    throw e;
  }
}
```

真正断开旧连接，省资源；注意 AbortError 不能当失败提示用户，且服务端收到断开时可能已完成处理（取消只是客户端层面）。

**方案三（组合拳）：防抖 + 上述任一方案**

输入场景先加 200–300ms 防抖减少请求总量，再用序号或取消兜底——防抖解决不了"已发出请求"的乱序，三者是正交手段。

对比总结：序号法通用性最强（也适用于 WebSocket 回调等不可取消的异步源）；取消法节省资源但依赖请求库支持 AbortSignal；生产上推荐"防抖 + AbortController"。

**评分维度**：
- 方案覆盖（40%）：至少给出序号法与取消法两种，代码可运行
- 优劣分析（30%）：说出序号法通用但浪费资源、取消法省资源但依赖支持
- 系统性（30%）：能补充防抖是正交手段、AbortError 需特殊处理

**常见错误**：
- 只做防抖就宣称解决了竞态（防抖只减少请求频率，已发出的请求仍可能乱序返回）。
- catch 里把 AbortError 当普通错误弹提示，用户每次输入都看到报错。
- 比较"响应时间戳"来判断新旧（响应无此字段，应以"发起序号"为准）。

**延伸追问**：
- 如果候选人答对了，可追问：如果旧响应已返回且列表已渲染，新请求才发出，序号法还够用吗？（够用，序号在发起时递增；真正的难题是渲染侧也需要以最新关键字为准）
- 如果候选人答错了，可引导：画出两次请求的时间线，让候选人标出覆盖发生的点。

**相关题目**：
- [FB-01-CD-A-004 手写防抖函数](#FB-01-CD-A-004)
- [FB-01-SC-B-923 接口超时控制](#FB-01-SC-B-923)

**参考资源**：
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)
- [MDN - fetch](https://developer.mozilla.org/zh-CN/docs/Web/API/fetch)

**口头回答版**：
> 两种方案：一是序号校验，每次发起请求递增一个序号，响应回来时序号不是最新就丢弃，通用但旧请求仍占资源；二是 AbortController，发新请求前 abort 掉旧的，真正断开连接，但要注意 AbortError 不能当错误提示。再叠加 200ms 防抖减少请求量。生产上推荐防抖加 AbortController 的组合。

---
<a id="FB-01-CD-B-926"></a>
### FB-01-CD-B-926：手写一个 promisify 函数，把回调风格（error-first）的函数转换成返回 Promise 的函数。

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：Promise、回调、promisify、异步
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
Node 风格的异步函数约定最后一个参数是 `(err, data) => {}` 形式的回调。请实现 `promisify(fn)`，使其返回一个新函数：接收原函数除回调外的参数，返回 Promise；回调收到 err 时 reject，否则 resolve。要求保留原函数的 `this` 指向。

**参考答案**：

```js
function promisify(fn) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      fn.call(this, ...args, (err, data) => {
        if (err) reject(err);
        else resolve(data);
      });
    });
  };
}

// 验证
function readConfig(path, callback) {
  setTimeout(() => {
    if (!path) return callback(new Error('path required'));
    callback(null, { path, loaded: true });
  }, 10);
}

const readConfigAsync = promisify(readConfig);
readConfigAsync('/etc/app.json').then(console.log); // { path: '/etc/app.json', loaded: true }
readConfigAsync('').catch((e) => console.log(e.message)); // path required
```

实现要点：

1. 返回的函数用**普通函数**声明（不是箭头函数），这样才能用 `fn.call(this, ...)` 把调用方的 this 透传给原函数——原函数若是对象方法，丢 this 会直接出错。
2. 回调参数追加在 args 之后，符合 error-first 约定。
3. 进阶处理：有些回调返回多个值（`callback(null, a, b)`），Node 的 `util.promisify` 只取第一个，可扩展为收集成数组；`util.promisify` 还支持自定义 `fn[util.promisify.custom]`。

**评分维度**：
- 核心转换正确（40%）：err 分支 reject、data 分支 resolve，回调位置正确
- this 保留（30%）：使用普通函数 + call 透传 this
- 验证与边界（30%）：给出可运行的验证用例，能提到多回调值等边界

**常见错误**：
- 用箭头函数作为返回的包装函数，`this` 被词法绑定，原函数作为对象方法调用时 this 丢失。
- 把回调插在参数列表最前面，不符合 error-first 回调在末尾的约定。
- 只 resolve 不 reject（忘记 err 分支），错误被静默吞掉。

**延伸追问**：
- 如果候选人答对了，可追问：回调是 `(err, data1, data2)` 三个参数时怎么扩展？（收集后续参数为数组 resolve）
- 如果候选人答错了，可引导：先让候选人手写"把 setTimeout 包成 sleep"，再推广到任意 error-first 函数。

**相关题目**：
- [FB-01-CD-A-011 手写 sleep 函数](#FB-01-CD-A-011)
- [FB-01-CD-A-928 手写带重试的请求函数](#FB-01-CD-A-928)

**参考资源**：
- [Node.js 文档 - util.promisify](https://nodejs.org/api/util.html#utilpromisifyoriginal)
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)

**口头回答版**：
> 返回一个普通函数，内部 new Promise，把原函数用 call 绑定 this 调用，参数末尾追加 error-first 回调：有 err 就 reject，否则 resolve data。两个易错点：包装函数不能是箭头函数否则 this 丢失；err 分支不能漏。Node 里的 util.promisify 就是这个思路，还支持多回调值和 custom 自定义。

---

<a id="FB-01-CD-A-927"></a>
### FB-01-CD-A-927：手写 `Promise.allSettled`，要求返回结果与原生行为一致。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、allSettled、手写、并发
**出现频率**：高频
**预计回答时长**：8-10 分钟

**题目描述**：
请实现 `myAllSettled(iterable)`：接收可迭代对象，等所有成员 settle 后 resolve 一个数组，每项为 `{ status: 'fulfilled', value }` 或 `{ status: 'rejected', reason }`，顺序与输入一致。要求：成员可以是普通值或 Promise；空数组输入返回 `[]`；本身永不 reject。

**参考答案**：

```js
function myAllSettled(iterable) {
  const arr = Array.from(iterable);
  return new Promise((resolve) => {
    if (arr.length === 0) return resolve([]);

    const results = new Array(arr.length);
    let settledCount = 0;

    arr.forEach((item, index) => {
      Promise.resolve(item).then(
        (value) => {
          results[index] = { status: 'fulfilled', value };
        },
        (reason) => {
          results[index] = { status: 'rejected', reason };
        }
      ).finally(() => {
        settledCount++;
        if (settledCount === arr.length) resolve(results);
      });
    });
  });
}

// 验证
myAllSettled([
  Promise.resolve(1),
  Promise.reject(new Error('boom')),
  42,
]).then(console.log);
// [
//   { status: 'fulfilled', value: 1 },
//   { status: 'rejected', reason: Error('boom') },
//   { status: 'fulfilled', value: 42 },
// ]
```

实现要点：

1. **结果按下标写入**：成员完成顺序不定，必须按原下标存放才能保证输出顺序与输入一致。
2. **`Promise.resolve(item)` 归一化**：让普通值、thenable、Promise 三种输入走同一逻辑。
3. **永不 reject**：两个分支都只是记录结果，用计数器判断是否全部 settle；这是它与 `Promise.all` 的本质区别——all 是 fail-fast，allSettled 是 wait-for-all。
4. 边界：空数组直接 resolve `[]`；用 `Array.from` 支持任意可迭代对象（Set、Generator 等）。

**评分维度**：
- 结果结构与顺序（35%）：status/value/reason 结构正确，顺序按输入下标
- 输入归一化（25%）：用 Promise.resolve 兼容普通值与 thenable
- 计数与边界（25%）：计数器正确、空数组处理、永不 reject
- 对比理解（15%）：能说出与 Promise.all 的 fail-fast 差异

**常见错误**：
- 用 `results.push(...)` 按完成顺序收集，导致输出顺序乱掉。
- 忘记处理空数组，计数器永远到不了目标值，Promise 永远 pending。
- 只对 Promise 输入有效，传入普通值时报错或行为异常。
- 在失败分支里 `reject(reason)`，把 allSettled 写成了 fail-fast。

**延伸追问**：
- 如果候选人答对了，可追问：在这个实现基础上改成 `Promise.all` 要动哪几处？（失败分支直接 reject；成功分支存 value；计数满后 resolve）
- 如果候选人答错了，可引导：先让候选人复述原生 allSettled 对"两成一败"输入的输出结构，再照结构写代码。

**相关题目**：
- [FB-01-CD-A-003 手写 Promise.all](#FB-01-CD-A-003)
- [FB-01-CA-A-918 Promise.all 的 fail-fast 行为](#FB-01-CA-A-918)

**参考资源**：
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)
- [ECMA-262 - Promise.allSettled](https://tc39.es/ecma262/#sec-promise.allsettled)

**口头回答版**：
> 核心三点：结果按下标写入保证顺序；用 Promise.resolve 归一化普通值和 thenable；成功失败两个分支都只记录结果，靠计数器判断是否全部 settle，所以永不 reject。空数组直接 resolve 空数组。它和 Promise.all 的本质区别就是 wait-for-all 对 fail-fast。

---

<a id="FB-01-CD-A-928"></a>
### FB-01-CD-A-928：手写一个带重试机制的异步函数 `retry`，支持重试次数、间隔和指数退避。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、重试、指数退避、异步
**出现频率**：高频
**预计回答时长**：8-10 分钟

**题目描述**：
实现 `retry(fn, options)`：`fn` 是返回 Promise 的函数；失败后最多重试 `times` 次（默认 3 次），每次间隔 `delay` 毫秒（默认 0），支持 `backoff` 退避系数（每次间隔乘以该系数，默认 1 即固定间隔）。全部失败则以最后一次的错误 reject。

**参考答案**：

```js
function retry(fn, { times = 3, delay = 0, backoff = 1 } = {}) {
  return new Promise((resolve, reject) => {
    let currentDelay = delay;

    const attempt = (left) => {
      Promise.resolve()
        .then(fn)
        .then(resolve)
        .catch((err) => {
          if (left <= 1) return reject(err);   // 最后一次也失败，以该错误 reject
          setTimeout(() => attempt(left - 1), currentDelay);
          currentDelay *= backoff;
        });
    };

    attempt(times);
  });
}

// 验证：前两次失败、第三次成功
let n = 0;
const flaky = () => new Promise((res, rej) => {
  n++;
  n < 3 ? rej(new Error('fail ' + n)) : res('ok on ' + n);
});
retry(flaky, { times: 3, delay: 100 }).then(console.log); // ok on 3
```

实现要点：

1. **递归尝试 + 剩余次数**：`left` 递减，归零时把最后一次错误抛给外层，保证错误信息是"最近一次失败"而非第一次。
2. **`Promise.resolve().then(fn)`**：兼容 fn 同步抛错或返回普通值的情况，统一纳入 Promise 流程。
3. **退避放在调度后更新**：`currentDelay *= backoff` 在 setTimeout 之后执行，保证第 N 次重试用的是第 N-1 个间隔。
4. 工程加分项：只对可重试错误重试（网络错误重试、4xx 业务错误直接抛）；加随机抖动（jitter）避免惊群；总耗时可叠加整体超时。

**评分维度**：
- 重试逻辑正确（40%）：次数控制、成功即返回、全部失败以最后错误 reject
- 退避实现（25%）：backoff 系数生效且间隔更新时机正确
- 健壮性（20%）：兼容 fn 同步抛错/返回普通值
- 工程考量（15%）：提到错误分类重试或 jitter 等实践

**常见错误**：
- 用 for 循环包裹 await 写重试，但 catch 后没有 break/continue 语义控制，失败后直接 reject 不再重试。
- 所有失败都 reject 第一次的错误，排查时看不到最新的失败原因。
- 退避乘算放在 setTimeout 之前，导致第一次重试的间隔就被放大。
- 不区分错误类型，401 鉴权失败也在无意义重试。

**延伸追问**：
- 如果候选人答对了，可追问：如何给整个重试过程加"最长总耗时"限制？（记录起始时间，每次 catch 检查是否超过总预算；或与外层 withTimeout 组合）
- 如果候选人答错了，可引导：先让候选人实现"固定重试 3 次、无间隔"的简化版，再叠加 delay 和 backoff。

**相关题目**：
- [FB-01-SC-B-923 接口超时控制](#FB-01-SC-B-923)
- [FB-01-CD-B-926 手写 promisify](#FB-01-CD-B-926)

**参考资源**：
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [AWS 架构博客 - Exponential Backoff And Jitter](https://aws.amazon.com/cn/blogs/architecture/exponential-backoff-and-jitter/)

**口头回答版**：
> 用递归 attempt 加剩余次数实现：Promise.resolve().then(fn) 兼容同步抛错，成功直接 resolve，失败时次数用完就以最后一次错误 reject，否则 setTimeout 延迟后递归，随后把间隔乘以 backoff 实现退避。工程上还要区分可重试错误，并加 jitter 防止惊群。

---

<a id="FB-01-CD-A-929"></a>
### FB-01-CD-A-929：用 async/await 实现一个红绿灯循环：红灯亮 3 秒、绿灯亮 2 秒、黄灯亮 1 秒，无限循环切换。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：async/await、Promise、定时器、循环
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请实现红绿灯循环打印：`红灯亮`（3 秒后切换）→ `绿灯亮`（2 秒）→ `黄灯亮`（1 秒）→ 回到红灯，无限循环。要求用 async/await 风格书写，并说明如何让它可以被外部停止。

**参考答案**：

```js
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function trafficLight() {
  const lights = [
    ['红', 3000],
    ['绿', 2000],
    ['黄', 1000],
  ];
  while (true) {
    for (const [name, duration] of lights) {
      console.log(`${name}灯亮`);
      await sleep(duration);
    }
  }
}

trafficLight();
```

可停止版本——用状态标志（最简单可靠）：

```js
async function trafficLight2(shouldStop) {
  const lights = [['红', 3000], ['绿', 2000], ['黄', 1000]];
  while (!shouldStop()) {
    for (const [name, duration] of lights) {
      if (shouldStop()) return;
      console.log(`${name}灯亮`);
      await sleep(duration);
    }
  }
}

let stopped = false;
trafficLight2(() => stopped);
setTimeout(() => { stopped = true; }, 10000); // 10 秒后优雅停止
```

实现要点：

1. **`await sleep(duration)` 把"亮灯时长"表达为异步等待**，循环体读起来就是时序本身；若用 setTimeout 回调嵌套，三轮切换要写成三层回调或递归，可读性差。
2. **无限循环的退出**：async 函数没有外部"掐断"机制，惯用做法是每轮检查标志位优雅退出；进一步可封装支持 AbortSignal 的 sleep（abort 时 reject 一个 AbortError，外层 catch 后退出），同时清除未触发的定时器避免空转。
3. 易错点：forEach 里写 await 无效（回调不是 async 上下文的串行链），必须用 `for...of`。

**评分维度**：
- 主逻辑正确（40%）：时序、时长、循环结构正确，代码可运行
- async 用法规范（25%）：使用 for...of 串行 await，未误用 forEach
- 可停止设计（25%）：给出标志位或 AbortSignal 方案
- 对比认知（10%）：能说出相比 setTimeout 嵌套的可读性优势

**常见错误**：
- 用 `lights.forEach(async ...)` 写循环，三盏灯几乎同时亮（forEach 不等待异步回调）。
- 把 sleep 写成 `setTimeout(...)` 直接调用而不包 Promise，await 立即返回，灯瞬间切换完。
- 被问"如何停止"时回答"直接 return"或"clearTimeout"，没有意识到需要每轮检查外部状态。

**延伸追问**：
- 如果候选人答对了，可追问：如何把 sleep 改造成支持 AbortSignal、abort 时立即退出并清除定时器？
- 如果候选人答错了，可引导：先让候选人写出"红灯 3 秒后变绿"两步的版本，再推广到循环。

**相关题目**：
- [FB-01-CD-A-011 手写 sleep 函数](#FB-01-CD-A-011)
- [FB-01-CO-A-908 await 的底层机制](#FB-01-CO-A-908)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)

**口头回答版**：
> 把 sleep 包成返回 Promise 的函数，然后 while 循环套 for...of：每轮打印灯名、await sleep 对应时长。停止方案是每轮检查外部标志位优雅退出，或者封装支持 AbortSignal 的 sleep。两个易错点：不能用 forEach 写异步循环，它不等待；sleep 必须包成 Promise，否则 await 立即返回。

---

<a id="FB-01-CD-A-930"></a>
### FB-01-CD-A-930：用 Generator 实现惰性求值的 `range`、`map`、`filter`、`take`，并组合出"前 5 个偶数的平方"。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、08 数据结构与算法
**标签**：Generator、迭代器、惰性求值、函数式
**出现频率**：中频
**预计回答时长**：8-10 分钟

**题目描述**：
请用生成器实现四个工具：`range(start, end, step)` 惰性产生整数序列（end 可省略表示无限）、`map(iterable, fn)`、`filter(iterable, fn)`、`take(iterable, n)`。要求全程惰性——不构建中间数组，并演示组合求出"从 1 开始的前 5 个偶数的平方"：`[4, 16, 36, 64, 100]`。

**参考答案**：

```js
function* range(start = 0, end = Infinity, step = 1) {
  for (let i = start; i < end; i += step) yield i;
}

function* map(iterable, fn) {
  for (const item of iterable) yield fn(item);
}

function* filter(iterable, fn) {
  for (const item of iterable) {
    if (fn(item)) yield item;
  }
}

function take(iterable, n) {
  const result = [];
  for (const item of iterable) {
    result.push(item);
    if (result.length >= n) break;   // 提前终止，上游不再继续取值
  }
  return result;
}

// 组合：前 5 个偶数的平方
const result = take(
  map(
    filter(range(1), (x) => x % 2 === 0),
    (x) => x * x
  ),
  5
);
console.log(result); // [4, 16, 36, 64, 100]
```

实现要点：

1. **惰性链路**：`range(1)` 是无限序列，但每个环节都是"被取一个才产一个"——take 取满 5 个就 break，整条链立即停止，总共只消费了 range 的前 10 项（1–10），绝不会真去遍历无限序列。
2. **零中间数组**：对比 `Array` 的 `.filter().map().slice(0,5)`——数组方法会在每一步物化整个中间结果，对无限序列直接死循环/爆内存；生成器管道只在最后 take 处物化 5 个元素。
3. **提前终止的资源语义**：`for...of` 中 break 会调用迭代器的 `return()` 方法，生成器中的 `try...finally` 清理逻辑得以执行——这是迭代协议常被忽略的优雅关闭机制。

**评分维度**：
- 四个工具实现（40%）：签名与行为正确、均为惰性（take 除外，它是终止消费端）
- 组合正确（25%）：管道顺序正确，输出 `[4, 16, 36, 64, 100]`
- 惰性理解（20%）：能解释无限序列为何安全、与数组方法的本质差异
- 协议细节（15%）：知道 break 触发迭代器的 return() 清理

**常见错误**：
- 在 map/filter 内部先 `const arr = [...iterable]` 再处理，把惰性变成物化，无限序列直接卡死。
- 管道顺序写反（先 map 平方再 filter 偶数），结果变成 `[16, 36, ...]` 漏掉 4。
- take 用 `yield` 逐个产出却忘了它也是惰性终止点，或忘记 break 导致无限取值。

**延伸追问**：
- 如果候选人答对了，可追问：如何给这个管道加一个 `flatMap`？（内层再 for...of 展开子可迭代对象逐个 yield）
- 如果候选人答错了，可引导：先让候选人实现"take(range(1), 5)"这一最小组合，验证惰性终止，再插入 filter 和 map。

**相关题目**：
- [FB-01-CO-B-905 Generator 基本用法](#FB-01-CO-B-905)
- [FB-01-CO-P-008 Iterator / Iterable 协议](#FB-01-CO-P-008)

**参考资源**：
- [MDN - 迭代协议](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols)
- [MDN - Generator](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator)

**口头回答版**：
> range、map、filter 都用生成器写成"被取一个才产一个"的惰性管道，take 是消费端，取满 n 个就 break 终止整条链。组合 filter 偶数、map 平方、take 5，得到 [4, 16, 36, 64, 100]。对比数组方法每步物化中间数组，生成器管道零中间数组、可安全处理无限序列；for...of 里 break 还会触发迭代器的 return() 做资源清理。
