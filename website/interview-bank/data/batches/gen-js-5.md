<a id="FB-01-CA-B-901"></a>
### FB-01-CA-B-901：下面代码的输出顺序是什么？（Promise.then 链与多个 setTimeout）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：事件循环、Promise、微任务、宏任务、setTimeout
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
setTimeout(() => console.log('A'), 0);
Promise.resolve().then(() => {
  console.log('B');
}).then(() => {
  console.log('C');
});
setTimeout(() => console.log('D'), 0);
console.log('E');
```

请说出输出顺序。

**参考答案**：

```
E
B
C
A
D
```

逐行执行分析：

1. `setTimeout(() => console.log('A'), 0)`：回调进入宏任务队列，记为宏任务 A（先注册）。
2. `Promise.resolve().then(...)`：第一个 `then` 回调（输出 B）进入微任务队列；第二个 `then` 要等第一个 `then` 执行完、链上的 Promise 兑现后才会入队。
3. `setTimeout(() => console.log('D'), 0)`：回调进入宏任务队列，排在 A 之后。
4. `console.log('E')`：同步执行，输出 `E`。
5. 同步代码执行完毕，清空微任务队列：先执行第一个 `then`，输出 `B`；它的返回使链上下一个 Promise 兑现，第二个 `then` 回调随即入队，仍在本轮微任务清空中执行，输出 `C`。
6. 微任务队列清空后才取宏任务：按注册顺序先 A 后 D，输出 `A`、`D`。

**评分维度**：
- 输出顺序正确（50%）：E B C A D 全对
- 微任务规则（30%）：说清"同步代码后清空整个微任务队列，且 then 链中新产生的微任务仍在本轮执行"
- 宏任务顺序（20%）：知道同延时的多个 setTimeout 按注册顺序执行

**常见错误**：
- 认为第二个 `then`（输出 C）要等到下一轮事件循环，把它排到 A 之后。
- 认为两个 `setTimeout` 会在 Promise 之前执行。
- 认为 `setTimeout(..., 0)` 是"立即执行"，把 A 排在 E 前面。

**延伸追问**：
- 如果候选人答对了，可追问：把第一个 `setTimeout` 的延时改成 10ms，输出顺序会变吗？（不会变 A/D 相对顺序，只会整体更晚）
- 如果候选人答错了，可引导：让候选人把每一行分别标注"同步 / 微任务 / 宏任务"，再按"同步 → 清微任务 → 取一个宏任务"的规则重排。

**相关题目**：
- [FB-01-CA-B-004 下面代码的输出是什么？（宏任务与微任务）](#FB-01-CA-B-004)
- [FB-01-CO-B-018 `Promise` 的三种状态与链式调用](#FB-01-CO-B-018)

**参考资源**：
- [MDN - Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [MDN - Promise.prototype.then](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then)

**口头回答版**：
> 先同步输出 E；两个 setTimeout 进宏任务队列，先 A 后 D；Promise 的第一个 then 进微任务队列。同步执行完先清微任务，输出 B，链上的第二个 then 随后也在本轮微任务中执行，输出 C；微任务清空后再依次执行宏任务 A、D。所以是 E、B、C、A、D。

---

<a id="FB-01-CA-B-902"></a>
### FB-01-CA-B-902：下面代码的输出顺序是什么？（async 函数与 await 普通值）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：async/await、事件循环、微任务、异步
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
async function foo() {
  console.log('foo start');
  await 1;
  console.log('foo end');
}

console.log('start');
foo();
console.log('end');
```

请说出输出顺序。

**参考答案**：

```
start
foo start
end
foo end
```

逐行执行分析：

1. `console.log('start')`：同步执行，输出 `start`。
2. 调用 `foo()`：async 函数**调用后函数体立即同步执行**，输出 `foo start`。
3. `await 1`：`await` 先求值右侧表达式（`1` 被包装成已兑现的 Promise），然后**让出主线程**，把 `await` 之后的代码（`console.log('foo end')`）挂入微任务队列，`foo()` 返回一个 pending 的 Promise。
4. 控制权交还外层，`console.log('end')` 同步执行，输出 `end`。
5. 同步代码执行完毕，清空微任务队列：恢复 `foo` 的执行，输出 `foo end`。

关键认知：`await` 不是阻塞，而是"把后续代码切成一个微任务"；`await` 普通值与 `await Promise.resolve(值)` 行为一致。

**评分维度**：
- 输出顺序正确（50%）
- await 机制（30%）：说出"await 之后的代码进入微任务队列"
- async 函数同步段（20%）：知道 async 函数调用后、第一个 await 之前是同步执行的

**常见错误**：
- 认为 `await 1` 后面不是 Promise 就不会异步，`foo end` 会紧跟 `foo start` 输出。
- 认为 async 函数整体都是异步执行，把 `foo start` 排到 `end` 之后。
- 认为 `await` 会阻塞主线程，导致 `end` 在 `foo end` 之后。

**延伸追问**：
- 如果候选人答对了，可追问：`await 1` 和 `await Promise.resolve(1)` 在事件循环语义上有区别吗？（没有，普通值会被 PromiseResolve 包装）
- 如果候选人答错了，可引导：先让候选人回答 `Promise.resolve().then(() => console.log('foo end'))` 的输出位置，再类比 await。

**相关题目**：
- [FB-01-CA-A-003 下面代码的输出顺序是什么？（async/await 混合）](#FB-01-CA-A-003)
- [FB-01-CA-P-001 下面代码的输出是什么？（async/await 执行顺序）](#FB-01-CA-P-001)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)

**口头回答版**：
> 输出 start、foo start、end、foo end。foo() 调用后函数体先同步执行到第一个 await，打印 foo start；await 把后面的代码挂为微任务并让出主线程，外层继续打印 end；同步代码结束后清微任务，恢复 foo，打印 foo end。

---

<a id="FB-01-CA-A-903"></a>
### FB-01-CA-A-903：下面代码的输出顺序是什么？（then 中返回 Promise 的微任务交错）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、微任务、事件循环、thenable
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
Promise.resolve()
  .then(() => {
    console.log('p1-1');
    return Promise.resolve();
  })
  .then(() => console.log('p1-2'));

Promise.resolve()
  .then(() => console.log('p2-1'))
  .then(() => console.log('p2-2'))
  .then(() => console.log('p2-3'));
```

请说出输出顺序，并解释 p1-2 为什么排最后。

**参考答案**：

```
p1-1
p2-1
p2-2
p2-3
p1-2
```

逐行执行分析：

1. 注册阶段：p1 链的第一个 `then`（p1-1）与 p2 链的第一个 `then`（p2-1）依次进入微任务队列，队列为 `[p1-1, p2-1]`。
2. 执行 p1-1：输出 `p1-1`。回调 `return Promise.resolve()`——在 `then` 回调中返回一个 Promise 时，链上的下一个 Promise 要**采纳（adopt）这个 Promise 的状态**，按规范需要额外约 2 个微任务 tick（先对 thenable 执行 `then`，再等待其兑现后 resolve 链上 Promise）。所以 `p1-2` 此刻不会入队。
3. 执行 p2-1：输出 `p2-1`，返回 `undefined`，链上下一个 Promise 立即兑现，`p2-2` 入队。
4. 执行 p2-2：输出 `p2-2`，`p2-3` 入队。
5. 执行 p2-3：输出 `p2-3`。
6. 此时 p1 链返回的那个 Promise 的采纳流程走完，`p1-2` 才入队执行，输出 `p1-2`。

关键认知：`then` 回调返回普通值，链上下一步**下一个 tick** 就能执行；返回一个 Promise，则要多等约 2 个微任务 tick（"解包 thenable"的开销）。

**评分维度**：
- 输出顺序正确（40%）：特别是 p1-2 落在 p2-3 之后
- 返回 Promise 的开销（40%）：能解释 then 返回 thenable 需要额外的微任务 tick 来采纳状态
- 微任务队列动态性（20%）：知道每个 then 执行完才把下一个回调入队，而非一次性排好

**常见错误**：
- 按书写顺序认为两条链交替输出 p1-1、p2-1、p1-2、p2-2、p2-3。
- 认为 `return Promise.resolve()` 与 `return undefined` 没有区别，把 p1-2 排在 p2-2 之前。
- 认为所有 then 回调在 Promise.resolve() 时一次性全部入队。

**延伸追问**：
- 如果候选人答对了，可追问：把 `return Promise.resolve()` 改成 `return 42`，输出顺序变成什么？（p1-1、p2-1、p1-2、p2-2、p2-3）
- 如果候选人答错了，可引导：让候选人先回答"then 回调返回普通值时，下一个 then 何时执行"，再引入 thenable 采纳流程。

**相关题目**：
- [FB-01-CA-A-001 下面代码的输出是什么？（事件循环嵌套进阶）](#FB-01-CA-A-001)
- [FB-01-CO-A-001 解释 Promise 的链式调用原理](#FB-01-CO-A-001)

**参考资源**：
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)
- [Promises/A+ 规范](https://promisesaplus.com/)

**口头回答版**：
> 输出 p1-1、p2-1、p2-2、p2-3、p1-2。p1 的第一个 then 返回了一个 Promise，链上的下一个 Promise 需要采纳这个 Promise 的状态，规范上要多花约两个微任务 tick 来解包 thenable；而 p2 链每个 then 都返回普通值，下一个 tick 就能继续，所以 p2 链一口气跑完三步，p1-2 反而最后执行。

---

<a id="FB-01-CP-A-904"></a>
### FB-01-CP-A-904：Promise.race 与 Promise.all 混合 setTimeout 时输出什么？为什么？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、Promise.race、Promise.all、setTimeout、事件循环
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
const p1 = new Promise(resolve => setTimeout(() => resolve('p1'), 10));
const p2 = new Promise(resolve => setTimeout(() => resolve('p2'), 0));

Promise.race([p1, p2]).then(v => console.log('race:', v));
Promise.all([p1, p2]).then(v => console.log('all:', v));

setTimeout(() => console.log('outer timeout'), 0);
```

请说出完整输出，并解释每一行的触发时机。进一步谈谈：`race` 在 p2 胜出后，p1 的定时器还会继续吗？

**参考答案**：

```
race: p2
outer timeout
all: [ 'p1', 'p2' ]
```

逐行执行分析：

1. 同步阶段：p1 注册 10ms 定时器；p2 注册 0ms 定时器（先注册）；`race` 和 `all` 只是订阅，不输出；外层 `setTimeout` 注册 0ms 定时器（后注册）。
2. 第一 tick（0ms 到期，按注册顺序）：p2 的定时器回调先执行，`resolve('p2')` 使 p2 兑现 → `race` 立即采纳首个兑现结果，其 `then` 回调进入微任务队列，输出 `race: p2`。此时 `all` 还在等 p1。
3. 同一 tick 的下一个宏任务：外层 `setTimeout` 回调执行，输出 `outer timeout`。
4. 10ms 后：p1 的定时器回调执行，`resolve('p1')` → `all` 的两个输入全部兑现，输出 `all: [ 'p1', 'p2' ]`。注意 `all` 的结果数组顺序**与输入数组顺序一致**，与兑现先后无关。

关于追问：`race` 只是"以第一个 settle 的 Promise 定结果"，它**不会取消** p1——p1 的定时器照样触发、Promise 照样兑现，只是结果被忽略。要真正取消需要 AbortController 等额外机制。

**评分维度**：
- 输出顺序正确（35%）：race 在 outer timeout 之前（p2 定时器先注册）
- race/all 语义（35%）：race 取首个 settle、all 等全部且结果按输入顺序
- 取消语义（30%）：答出 race 不取消输掉的 Promise，定时器仍会执行

**常见错误**：
- 认为 `all` 的结果按兑现顺序排列，期待输出 `[ 'p2', 'p1' ]`。
- 认为 race 分出胜负后 p1 的定时器被取消，`all` 永远不会输出。
- 把 `outer timeout` 排在 `race: p2` 之前，忽略 p2 的定时器注册得更早。

**延伸追问**：
- 如果候选人答对了，可追问：如何把这段代码改造成"race 胜出后真正取消 p1"？（用 AbortController 控制 p1 的 setTimeout）
- 如果候选人答错了，可引导：先让候选人画出三个宏任务（p2 定时器、outer 定时器、p1 定时器）的时间轴，再标出两个 then 各自在哪个时刻入队。

**相关题目**：
- [FB-01-CD-A-003 手写 Promise.all](#FB-01-CD-A-003)
- [FB-01-CA-B-901 Promise.then 链与多个 setTimeout](#FB-01-CA-B-901)

**参考资源**：
- [MDN - Promise.race](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)
- [MDN - Promise.all](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)

**口头回答版**：
> 输出 race: p2、outer timeout、all: [ 'p1', 'p2' ]。p2 的 0ms 定时器先注册先触发，race 立即以 p2 胜出；外层 setTimeout 注册更晚所以排第二；10ms 后 p1 兑现，all 凑齐两个结果输出，且结果数组按输入顺序 p1、p2 排列。race 不会取消输家，p1 的定时器照常执行，只是结果被忽略。

---

<a id="FB-01-CA-A-905"></a>
### FB-01-CA-A-905：下面代码的输出顺序是什么？（async 函数多层嵌套 await）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：async/await、事件循环、微任务、Promise
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
async function a1() {
  console.log('a1 start');
  const r = await a2();
  console.log('a1 end', r);
}

async function a2() {
  console.log('a2 start');
  await null;
  console.log('a2 end');
  return 'a2 result';
}

console.log('script start');
setTimeout(() => console.log('timeout'), 0);
a1();
console.log('script end');
```

请说出输出顺序。

**参考答案**：

```
script start
a1 start
a2 start
script end
a2 end
a1 end a2 result
timeout
```

逐行执行分析：

1. `console.log('script start')` 同步执行。
2. `setTimeout` 回调进入宏任务队列。
3. 调用 `a1()`：同步输出 `a1 start`；执行到 `await a2()`——先**同步调用** `a2()`。
4. 进入 `a2`：同步输出 `a2 start`；`await null` 让出主线程，`a2` 的剩余部分（`a2 end` 与 `return`）挂入微任务队列，`a2` 返回一个 pending 的 Promise P2。
5. 回到 `a1`：`a1` `await` 这个 pending 的 P2，`a1` 挂起（此时 P2 未兑现，`a1` 的恢复回调只注册为 P2 的反应，尚不入队）。
6. 回到外层，`console.log('script end')` 同步输出。
7. 同步完毕，清微任务：恢复 `a2`，输出 `a2 end`，`return 'a2 result'` 使 P2 兑现 → `a1` 的恢复回调入队。
8. 恢复 `a1`：输出 `a1 end a2 result`。
9. 微任务清空，执行宏任务，输出 `timeout`。

关键认知：每遇到一次 `await`，当前 async 函数就把"剩余部分"切成微任务让出；内层 await 没完成前，外层 await 的恢复回调连入队资格都没有。

**评分维度**：
- 输出顺序正确（45%）：尤其 `a2 end` 在 `a1 end` 之前
- await 让出机制（35%）：能说明每次 await 把剩余代码切为微任务
- 嵌套依赖（20%）：说明 a1 的恢复依赖 a2 返回的 Promise 兑现

**常见错误**：
- 认为 `a2` 会一口气执行完再回 `a1`，把 `a2 end` 排到 `script end` 之前。
- 认为 `a1 end` 与 `a2 end` 在同一个微任务 tick 输出。
- 把 `timeout` 排在 `a2 end` 之前，忽略微任务优先于宏任务。

**延伸追问**：
- 如果候选人答对了，可追问：把 `await null` 删掉，`a2` 直接 return，输出顺序怎么变？（a2 end 移到 a2 start 之后同步输出）
- 如果候选人答错了，可引导：让候选人在每个 await 处画"切点"，按切点把两个函数各分成两段，再排微任务队列。

**相关题目**：
- [FB-01-CA-A-003 下面代码的输出顺序是什么？（async/await 混合）](#FB-01-CA-A-003)
- [FB-01-CA-A-004 解释 async/await 的执行过程](#FB-01-CA-A-004)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)

**口头回答版**：
> 输出 script start、a1 start、a2 start、script end、a2 end、a1 end a2 result、timeout。a1 先同步跑到 await a2()，a2 同步输出 a2 start 后在 await null 处让出；外层继续输出 script end；清微任务时先恢复 a2 输出 a2 end 并兑现它的 Promise，再恢复 a1 输出 a1 end；最后才轮到宏任务 timeout。

---

<a id="FB-01-CP-A-906"></a>
### FB-01-CP-A-906：微任务里再注册微任务会怎样？这段代码输出什么、如果改成无限递归会发生什么？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：事件循环、微任务、宏任务、Promise、队列饥饿
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
setTimeout(() => console.log('timeout'), 0);

function loop(n) {
  Promise.resolve().then(() => {
    console.log('micro', n);
    if (n < 3) loop(n + 1);
  });
}

loop(1);
console.log('sync end');
```

第一问：说出输出顺序。第二问：如果把 `if (n < 3)` 去掉变成无限递归注册微任务，页面会怎样？改成 `setTimeout` 递归呢？

**参考答案**：

第一问输出：

```
sync end
micro 1
micro 2
micro 3
timeout
```

逐行执行分析：

1. `setTimeout` 回调进入宏任务队列。
2. `loop(1)` 注册第一个微任务（输出 micro 1）。
3. `console.log('sync end')` 同步输出。
4. 清微任务队列：执行 micro 1 的回调，输出 `micro 1`，回调内又调用 `loop(2)` 注册新微任务；**事件循环会把微任务队列"清空到底"，执行期间新入队的微任务也在本轮继续执行**，所以依次输出 `micro 2`、`micro 3`。
5. 队列真正清空后，才取宏任务输出 `timeout`。

第二问：去掉 `if` 后，微任务无限自我注册，队列永远清不空，宏任务 `timeout` **永远得不到执行**，页面/进程卡死（渲染、I/O 回调全部饿死，浏览器标签页失去响应）。这就是"微任务饥饿"。改成 `setTimeout` 递归则不同：每次递归都是一个新的宏任务，事件循环每轮之间有机会处理渲染和其他任务，`timeout` 能正常执行，页面不会卡死（只是递归回调持续占用每轮的一小段时间）。

**评分维度**：
- 第一问输出正确（30%）
- 清空规则（35%）：说清"微任务队列清到空为止，期间新微任务也在本轮执行"
- 饥饿分析（35%）：答出无限微任务导致宏任务饿死、页面卡死，而 setTimeout 递归每轮都让出主线程

**常见错误**：
- 认为每轮事件循环只执行一个微任务，把 micro 2/3 排到 timeout 之后。
- 认为无限微任务递归只是"timeout 输出得更晚"，意识不到宏任务永远执行不到。
- 认为 setTimeout 递归和 Promise 递归效果一样，都会卡死页面。

**延伸追问**：
- 如果候选人答对了，可追问：这个特性在工程上有何正面用途？（如 Vue2 的 nextTick 批量刷新：同一 tick 内的微任务集中处理完再渲染）
- 如果候选人答错了，可引导：先让候选人写"一个宏任务 → 清全部微任务"的规则公式，再用规则逐轮推演。

**相关题目**：
- [FB-01-CO-B-901 宏任务和微任务的常见成员与 queueMicrotask](#FB-01-CO-B-901)
- [FB-01-CA-B-901 Promise.then 链与多个 setTimeout](#FB-01-CA-B-901)

**参考资源**：
- [HTML 规范 - Event Loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

**口头回答版**：
> 输出 sync end、micro 1、micro 2、micro 3、timeout。事件循环在一个宏任务后会把微任务队列清空到底，执行期间新注册的微任务也在本轮继续执行。所以如果无限递归注册微任务，队列永远清不空，宏任务被饿死，页面直接卡死；改成 setTimeout 递归则每轮都是新宏任务，轮与轮之间能处理渲染和其他任务，不会卡死。

---

<a id="FB-01-CA-B-907"></a>
### FB-01-CA-B-907：下面代码的输出顺序是什么？（Promise executor 同步性与 finally）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、事件循环、finally、微任务
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log('1');

new Promise((resolve) => {
  console.log('2');
  resolve('ok');
  console.log('3');
}).then((v) => console.log('4', v))
  .finally(() => console.log('5'));

console.log('6');
```

请说出输出顺序。

**参考答案**：

```
1
2
3
6
4 ok
5
```

逐行执行分析：

1. `console.log('1')` 同步输出。
2. `new Promise(executor)`：**executor 是同步执行的**，立即输出 `2`。
3. `resolve('ok')` 将 Promise 置为 fulfilled，但**不会中断 executor**，`console.log('3')` 继续同步输出。
4. `.then(...)` 的回调进入微任务队列；`.finally(...)` 的回调要等 then 的链上 Promise settle 后才入队。
5. `console.log('6')` 同步输出。
6. 同步完毕清微任务：先执行 then 回调，输出 `4 ok`；链上 Promise 兑现后 finally 回调入队并执行，输出 `5`。

关键认知：Promise 的 executor 同步、then/finally 回调异步；`resolve` 之后的代码照常执行。

**评分维度**：
- 输出顺序正确（50%）
- executor 同步性（30%）：知道 new Promise 的回调立即同步执行、resolve 不中断后续代码
- finally 时机（20%）：知道 finally 回调也是微任务、在 then 之后

**常见错误**：
- 认为 `new Promise` 的回调是异步的，把 `2`、`3` 排到 `6` 之后。
- 认为 `resolve('ok')` 之后 executor 立即停止，漏掉 `3`。
- 认为 `finally` 是同步收尾，把 `5` 排到 `6` 之前。

**延伸追问**：
- 如果候选人答对了，可追问：`resolve('ok')` 之后再 `resolve('ignored')` 会怎样？（第二次调用被忽略，Promise 状态不可逆）
- 如果候选人答错了，可引导：先让候选人判断 executor 里三行的执行时机，再单独讨论 then/finally 何时入队。

**相关题目**：
- [FB-01-CA-B-004 下面代码的输出是什么？（宏任务与微任务）](#FB-01-CA-B-004)
- [FB-01-CO-B-902 Promise 状态为什么不可逆](#FB-01-CO-B-902)

**参考资源**：
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [MDN - Promise.prototype.finally](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)

**口头回答版**：
> 输出 1、2、3、6、4 ok、5。new Promise 的 executor 同步执行，先打 2，resolve 不会中断它，接着打 3；then 回调进微任务；外层继续打 6；清微任务时 then 输出 4 ok，链上 Promise 兑现后 finally 再输出 5。

---

<a id="FB-01-CP-B-908"></a>
### FB-01-CP-B-908：宏任务里再注册宏任务和微任务，输出顺序是什么？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：事件循环、宏任务、微任务、setTimeout、Promise
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
setTimeout(() => {
  console.log('t1');
  Promise.resolve().then(() => console.log('p1'));
  setTimeout(() => console.log('t2'), 0);
}, 0);

setTimeout(() => console.log('t3'), 0);

console.log('sync');
```

请说出输出顺序，并总结"一个宏任务执行完后，接下来执行什么"的规则。

**参考答案**：

```
sync
t1
p1
t3
t2
```

逐行执行分析：

1. 同步阶段：注册宏任务 t1（先）、宏任务 t3（后）；输出 `sync`。
2. 取第一个宏任务 t1：输出 `t1`；执行期间注册微任务 p1、宏任务 t2（排在宏任务队列尾部，位于 t3 之后）。
3. t1 执行完，**先清空微任务队列**：输出 `p1`。
4. 取下一个宏任务 t3：输出 `t3`。
5. 再取宏任务 t2：输出 `t2`。

规则总结：每执行完**一个**宏任务，就清空整个微任务队列，然后才可能渲染、再取下一个宏任务；宏任务按注册先后排队，宏任务里新注册的宏任务只能排到队尾。

**评分维度**：
- 输出顺序正确（45%）：尤其 p1 在 t3 前、t2 在 t3 后
- 单宏任务规则（35%）：说清"一个宏任务 → 清全部微任务 → 下一个宏任务"
- 嵌套注册（20%）：知道宏任务内注册的宏任务排到队尾

**常见错误**：
- 认为 t2 在 t1 的回调里注册所以"紧跟 t1 执行"，把 t2 排到 t3 之前。
- 认为 p1 要等所有 setTimeout 执行完才输出。
- 认为 sync 在 t1 之后输出。

**延伸追问**：
- 如果候选人答对了，可追问：如果 t1 里注册的微任务 p1 的回调里再注册一个微任务，它在 t3 前还是后？（前，仍在同一轮清空内）
- 如果候选人答错了，可引导：让候选人把代码按"第几轮事件循环"分组，逐轮列出每轮干的事。

**相关题目**：
- [FB-01-CA-B-004 下面代码的输出是什么？（宏任务与微任务）](#FB-01-CA-B-004)
- [FB-01-CP-A-906 微任务里再注册微任务](#FB-01-CP-A-906)

**参考资源**：
- [MDN - Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

**口头回答版**：
> 输出 sync、t1、p1、t3、t2。t1 先注册先执行，执行时注册的 p1 是微任务，t1 一结束立刻清微任务输出 p1；t1 里注册的 t2 是宏任务，只能排到队尾，晚于先注册的 t3。规则就是：每跑完一个宏任务，清空全部微任务，再取下一个宏任务。

---

<a id="FB-01-CA-B-909"></a>
### FB-01-CA-B-909：下面代码的输出是什么？（方法赋值给变量后 this 丢失）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：this、隐式绑定、显式绑定、call
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const obj = {
  count: 42,
  getCount() {
    return this.count;
  }
};

const fn = obj.getCount;

console.log(obj.getCount());
console.log(fn());
console.log(fn.call({ count: 100 }));
```

请说出每行输出（非严格模式、全局环境无 count 变量）。

**参考答案**：

```
42
undefined
100
```

逐行执行分析：

1. `obj.getCount()`：通过对象调用，**隐式绑定**，`this` 指向 `obj`，返回 `obj.count`，即 `42`。
2. `const fn = obj.getCount`：赋值的只是**函数引用**，不带任何 this 信息。
3. `fn()`：独立调用，没有任何绑定规则生效，`this` 指向全局对象（非严格模式）；全局上没有 `count`，所以是 `undefined`（严格模式下 `this` 为 `undefined`，会直接抛 TypeError）。
4. `fn.call({ count: 100 })`：**显式绑定**，`this` 指向传入的对象，返回 `100`。

关键认知：`this` 在**调用时**由调用方式决定，与函数在哪里定义、赋值给谁无关。

**评分维度**：
- 输出正确（50%）
- 绑定规则（35%）：能说出隐式绑定 / 默认绑定 / 显式绑定各自何时生效
- 赋值语义（15%）：知道 `const fn = obj.getCount` 只复制函数引用

**常见错误**：
- 认为函数"来自 obj"，`fn()` 的 this 仍然指向 obj，输出 42。
- 认为 `fn()` 在非严格模式下会报错（实际只有严格模式才报 TypeError）。
- 混淆 call 的第一个参数，以为 `fn.call({ count: 100 })` 里的对象是参数而非 this。

**延伸追问**：
- 如果候选人答对了，可追问：如何改造让 `fn()` 也输出 42？（`const fn = obj.getCount.bind(obj)` 或箭头函数包装）
- 如果候选人答错了，可引导：让候选人说出 this 的四条绑定规则（默认、隐式、显式、new），再逐行套用。

**相关题目**：
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)
- [FB-01-CO-A-009 this 绑定规则的优先级](#FB-01-CO-A-009)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)
- [MDN - Function.prototype.call](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/call)

**口头回答版**：
> 输出 42、undefined、100。obj.getCount() 是隐式绑定，this 是 obj；把方法赋给 fn 只复制了函数引用，fn() 独立调用走默认绑定，this 指向全局对象，全局没有 count 所以是 undefined；fn.call({count:100}) 显式指定 this，返回 100。this 看调用方式，不看函数从哪来。

---

<a id="FB-01-CA-B-910"></a>
### FB-01-CA-B-910：下面代码的输出是什么？（解构出来的两个函数共享同一个闭包）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：闭包、作用域、解构赋值、函数引用
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function createCounters() {
  let count = 0;
  function inc() {
    count++;
    return count;
  }
  return [inc, inc];
}

const [a, b] = createCounters();
console.log(a());
console.log(b());
console.log(a());
```

请说出每行输出。

**参考答案**：

```
1
2
3
```

逐行执行分析：

1. `createCounters()` 执行一次，产生一个词法环境，其中 `count = 0`；`inc` 函数被创建，闭包引用这个环境。
2. 返回的数组里两个元素是**同一个 `inc` 函数引用**，不是两份拷贝。
3. 解构 `const [a, b] = ...`：`a` 和 `b` 指向同一个函数，共享同一个 `count`。
4. `a()`：`count` 0 → 1，返回 `1`。
5. `b()`：与 `a` 是同一函数、同一闭包，`count` 1 → 2，返回 `2`。
6. `a()`：`count` 2 → 3，返回 `3`。

关键认知：闭包共享与否取决于"是否同一个函数对象/同一个词法环境"，解构、赋值都不会复制闭包。若改为 `return [() => ++count, () => ++count]`，两个箭头函数虽不是同一函数对象，但仍在同一词法环境中，结果一样；只有再调一次 `createCounters()` 才会得到独立的 `count`。

**评分维度**：
- 输出正确（50%）
- 闭包共享判断（35%）：说出 a、b 是同一函数引用、共享同一词法环境
- 对比分析（15%）：能说明再调一次 createCounters 会得到独立环境

**常见错误**：
- 认为数组里放两次 `inc` 会生成两个独立闭包，输出 1、1、2。
- 认为解构 `const [a, b]` 会克隆函数。
- 认为 `count` 每次调用 `inc` 都会重置。

**延伸追问**：
- 如果候选人答对了，可追问：把返回改成 `return [function () { return ++count; }, function () { return ++count; }]`，输出变吗？（不变，两个函数对象共享同一词法环境）
- 如果候选人答错了，可引导：让候选人先回答"调两次 createCounters 得到的两个数组之间 count 是否共享"，再收拢到本题。

**相关题目**：
- [FB-01-CO-B-003 解释一下闭包及应用场景](#FB-01-CO-B-003)
- [FB-01-CA-B-005 下面代码的输出是什么？如何正确输出 0、1、2](#FB-01-CA-B-005)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)

**口头回答版**：
> 输出 1、2、3。数组里两个元素是同一个 inc 函数引用，解构出来的 a、b 共享同一个闭包环境，count 只有一份：a() 变 1，b() 变 2，a() 再变 3。想拿到独立计数，得再调一次 createCounters 生成新的词法环境。

---

<a id="FB-01-CA-B-931"></a>
### FB-01-CA-B-931：下面代码的输出是什么？（对象字面量里的箭头函数方法）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：this、箭头函数、对象方法、词法作用域
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const obj = {
  value: 10,
  getValue: () => this.value,
  getValue2() {
    return this.value;
  }
};

console.log(obj.getValue());
console.log(obj.getValue2());
```

请说出每行输出（脚本顶层未定义 value）。

**参考答案**：

```
undefined
10
```

逐行执行分析：

1. 对象字面量**不会创建 this 作用域**。`getValue` 是箭头函数，它的 `this` 在**定义时**词法捕获外层作用域的 this——这里是模块/脚本顶层的 this（浏览器非模块脚本中是 `window`，ES 模块或 CommonJS 模块中是 `undefined`/`module.exports`），总之不是 `obj`。
2. `obj.getValue()`：箭头函数无视调用方式，`this.value` 在顶层 this 上取值，顶层没有 `value`，输出 `undefined`（严格模式 + ESM 下顶层 this 为 undefined，会抛 TypeError，需注意环境差异）。
3. `getValue2` 是普通方法简写，`this` 由调用方式决定。
4. `obj.getValue2()`：隐式绑定，`this` 指向 `obj`，输出 `10`。

关键认知：箭头函数没有自己的 this，也不能被 call/apply/bind 改绑；对象的方法要用普通函数（或方法简写）定义。

**评分维度**：
- 输出正确（50%）
- 箭头函数 this（30%）：说出 this 词法捕获外层、对象字面量不产生 this 作用域
- 环境差异（20%）：知道浏览器脚本与 ES 模块下顶层 this 不同

**常见错误**：
- 认为箭头函数写在 obj 里 this 就是 obj，期待输出 10。
- 认为 `obj.getValue()` 的调用方式能改变箭头函数的 this。
- 认为可以通过 `getValue.bind(obj)` 修正箭头函数的 this（bind 对箭头函数无效）。

**延伸追问**：
- 如果候选人答对了，可追问：class 的实例属性写成箭头函数（`getValue = () => this.value`）为什么又可以？（class 字段在构造时初始化，外层 this 是实例）
- 如果候选人答错了，可引导：让候选人说出箭头函数 this 的来源规则，再回答"对象字面量是不是一个 this 作用域"。

**相关题目**：
- [FB-01-CO-B-004 箭头函数和普通函数的区别](#FB-01-CO-B-004)
- [FB-01-CA-B-909 方法赋值给变量后 this 丢失](#FB-01-CA-B-909)

**参考资源**：
- [MDN - 箭头函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

**口头回答版**：
> 输出 undefined、10。对象字面量不产生 this 作用域，getValue 是箭头函数，this 在定义时词法捕获的是顶层 this，不是 obj，顶层没有 value 所以是 undefined；getValue2 是普通方法，obj 调用走隐式绑定，输出 10。箭头函数的 this 不能被调用方式或 bind 改变。

---

<a id="FB-01-CA-A-912"></a>
### FB-01-CA-A-912：下面代码的输出是什么？（setTimeout 回调里的三种 this 写法）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：this、setTimeout、箭头函数、bind、回调
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const counter = {
  seconds: 100,
  start() {
    setTimeout(function () {
      console.log(this.seconds);
    }, 0);
    setTimeout(() => {
      console.log(this.seconds);
    }, 0);
    setTimeout(function () {
      console.log(this.seconds);
    }.bind(this), 0);
  }
};

counter.start();
```

请说出三个回调各自的输出（非严格模式、全局环境无 seconds 变量）。

**参考答案**：

```
undefined
100
100
```

逐行执行分析：

1. `counter.start()`：`start` 是普通方法，隐式绑定，`start` 内的 `this` 是 `counter`。
2. 第一个回调是**普通函数**：定时器触发时由宿主环境独立调用，走默认绑定，this 指向全局对象（Node 中指向 Timeout 对象），上面都没有 `seconds`，输出 `undefined`。
3. 第二个回调是**箭头函数**：this 在定义时词法捕获 `start` 的 this，即 `counter`，输出 `100`。
4. 第三个回调是普通函数但 `.bind(this)`：bind 在 `start` 执行时把 this 固定为 `counter`（bind 返回新函数，定时器调用时无法覆盖），输出 `100`。

关键认知：回调丢失 this 是"函数被当作值传递后由别人调用"的必然结果；三种修复/踩坑方式（普通函数、箭头函数、bind）对应默认绑定失效、词法 this、显式绑定。

**评分维度**：
- 输出正确（45%）
- 三种写法机制（40%）：分别说清默认绑定、词法 this 捕获、bind 硬绑定
- 绑定优先级（15%）：知道 bind 过的函数无法再被调用方改绑

**常见错误**：
- 认为三个回调都在 start 里定义，this 都是 counter，输出三个 100。
- 认为箭头函数的 this 在定时器触发时决定。
- 不知道 Node 中定时器回调的 this 指向 Timeout 对象，浏览器指向 window，以为一定报错。

**延伸追问**：
- 如果候选人答对了，可追问：如果这段代码在 class 的方法里，第一个回调会怎样？（class 体是严格模式，this 为 undefined，读取 .seconds 抛 TypeError，但不影响后两个定时器）
- 如果候选人答错了，可引导：让候选人先回答"start 里的 this 是谁"，再逐个分析回调被谁、以什么方式调用。

**相关题目**：
- [FB-01-CA-B-909 方法赋值给变量后 this 丢失](#FB-01-CA-B-909)
- [FB-01-CD-A-001 手写 call、apply、bind](#FB-01-CD-A-001)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> 输出 undefined、100、100。start 由 counter 调用，this 是 counter。第一个回调是普通函数，被定时器独立调用走默认绑定，全局没有 seconds 输出 undefined；第二个是箭头函数，定义时捕获 start 的 this，输出 100；第三个用 bind 硬绑定了 counter，也输出 100。

---

<a id="FB-01-CP-A-913"></a>
### FB-01-CP-A-913：链式调用为什么能连起来？链中途把方法摘出来调用会发生什么？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：this、链式调用、闭包、隐式绑定
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
const calc = {
  value: 0,
  add(n) { this.value += n; return this; },
  sub(n) { this.value -= n; return this; },
  print() { console.log(this.value); return this; }
};

calc.add(5).sub(2).print();

const sub = calc.sub;
calc.add(10);
sub(3);
calc.print();
```

请说出两次 `print` 的输出，并解释 `sub(3)` 那一步到底改了谁的 value。

**参考答案**：

两次 print 输出：

```
3
13
```

逐行执行分析：

1. `calc.add(5)`：this 是 calc，`value` 变 5，`return this` 返回 calc 本身；`.sub(2)` 继续在 calc 上执行，`value` 变 3；`.print()` 输出 `3`。链式调用的本质就是**每个方法返回 this，让下一次隐式绑定继续落在同一个对象上**。
2. `const sub = calc.sub`：只复制函数引用。
3. `calc.add(10)`：`calc.value` 变 13。
4. `sub(3)`：独立调用，默认绑定，this 指向全局对象（非严格模式）。`this.value -= n` 即 `window.value = undefined - 3 = NaN`——**改的是全局对象上凭空造出的 value，与 calc 无关**（严格模式下会抛 TypeError）。这行本身不输出。
5. `calc.print()`：calc.value 未被 sub(3) 影响，输出 `13`。

延伸讨论：这也是 jQuery 式链式 API 的脆弱点——方法一旦脱离对象独立调用就会静默写全局或抛错；类库常用箭头函数字段、构造器内 bind 或 Proxy 来防御。

**评分维度**：
- 两次输出正确（35%）：3 和 13
- 链式原理（30%）：说出 return this 维持隐式绑定
- sub(3) 分析（35%）：指出 this 落到全局对象、calc.value 不受影响、严格模式下抛错

**常见错误**：
- 认为 sub(3) 作用于 calc，第二次 print 输出 10。
- 认为 sub(3) 必然报错，第二次 print 不会执行。
- 说不出链式调用能连起来的原因，只当成"语法特性"。

**延伸追问**：
- 如果候选人答对了，可追问：如何让 `sub(3)` 独立调用也能作用于 calc？改造成本最小的方式是什么？（构造/初始化时 `this.sub = this.sub.bind(this)`，或定义为箭头函数字段）
- 如果候选人答错了，可引导：让候选人写出 `sub(3)` 等价于 `window.sub(3)`，再推 `this.value -= 3` 实际执行了什么。

**相关题目**：
- [FB-01-CA-B-909 方法赋值给变量后 this 丢失](#FB-01-CA-B-909)
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> 两次 print 输出 3 和 13。链式能连起来是因为每个方法 return this，下一次调用仍然是对象方法调用。sub 被摘出来后 sub(3) 是独立调用，this 落到全局对象，执行的是给全局造一个 value 并赋成 NaN，calc 完全没被碰，所以后面 calc.print() 还是 13。严格模式下这行会直接抛 TypeError。

---

<a id="FB-01-CA-A-914"></a>
### FB-01-CA-A-914：下面代码的输出是什么？（闭包内变量持久化且可变）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：闭包、函数工厂、作用域、词法环境
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function makeAdder(x) {
  return function (y) {
    x = x + y;
    return x;
  };
}

const add5 = makeAdder(5);
console.log(add5(2));
console.log(add5(3));

const add10 = makeAdder(10);
console.log(add10(1));
console.log(add5(1));
```

请说出每行输出。

**参考答案**：

```
7
10
11
11
```

逐行执行分析：

1. `makeAdder(5)` 产生词法环境 E1：`x = 5`；返回的内层函数闭包引用 E1。
2. `add5(2)`：E1 中 `x = 5 + 2 = 7`，返回 `7`。注意这里是**赋值**——闭包里的自由变量可写，修改会持久留在 E1 中。
3. `add5(3)`：E1 中 `x = 7 + 3 = 10`，返回 `10`。
4. `makeAdder(10)` 产生**全新的**词法环境 E2：`x = 10`，与 E1 互不干扰。
5. `add10(1)`：E2 中 `x = 10 + 1 = 11`，返回 `11`。
6. `add5(1)`：回到 E1，`x = 10 + 1 = 11`，返回 `11`。

关键认知：每次调用外层函数都会创建新的词法环境；闭包捕获的是**变量本身（引用）而非值的快照**，所以状态跨调用累积。

**评分维度**：
- 输出正确（50%）：尤其最后一行是 11 而非 6
- 环境独立性（30%）：说出 add5 与 add10 各有独立的 x
- 闭包可写性（20%）：知道闭包捕获的是变量引用、修改会持久化

**常见错误**：
- 认为 x 是调用 add5 时按 5 重新初始化，输出 7、8、11、6。
- 认为 add5 和 add10 共享 makeAdder 的某个全局 x。
- 认为闭包只能读外层变量、不能写。

**延伸追问**：
- 如果候选人答对了，可追问：这种"可写闭包"有什么工程风险，如何封装成安全的计数器？（不暴露累加参数，只暴露 inc/get，或用 # 私有字段）
- 如果候选人答错了，可引导：让候选人画出 E1、E2 两个环境盒子，标注每次调用改了哪个盒子里的 x。

**相关题目**：
- [FB-01-CO-B-003 解释一下闭包及应用场景](#FB-01-CO-B-003)
- [FB-01-CA-B-910 解构出来的两个函数共享同一个闭包](#FB-01-CA-B-910)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)

**口头回答版**：
> 输出 7、10、11、11。makeAdder(5) 生成一个独立环境，x 从 5 开始，add5(2) 变 7、add5(3) 累加到 10；makeAdder(10) 是另一个全新环境，add10(1) 得到 11；再回到 add5，x 在旧环境的 10 基础上加 1，还是 11。闭包抓的是变量引用不是快照，修改会持久化。

---

<a id="FB-01-CP-A-915"></a>
### FB-01-CP-A-915：闭包变量与 this 无关——下面代码输出什么，偷走的方法为什么还能工作？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：闭包、this、构造函数、私有变量
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
function Counter() {
  let count = 0;
  this.inc = function () { count++; };
  this.get = function () { return count; };
}

const c1 = new Counter();
const c2 = new Counter();
c1.inc();
c1.inc();
c2.inc();

console.log(c1.get(), c2.get());

const stolen = c1.get;
console.log(stolen());
```

请说出两行输出，并解释：为什么 `stolen()` 脱离 c1 调用仍然正常？这种写法和把方法挂到 prototype 上相比，代价是什么？

**参考答案**：

```
2 1
2
```

逐行执行分析：

1. `new Counter()` 每次执行构造函数体，创建**各自的**词法环境：c1 的环境有 `count₁`，c2 的环境有 `count₂`。每个实例的 `inc`/`get` 都是新函数，闭包引用自己那次构造的环境。
2. `c1.inc()` 两次：`count₁` 变 2；`c2.inc()` 一次：`count₂` 变 1。
3. `console.log(c1.get(), c2.get())`：输出 `2 1`。
4. `const stolen = c1.get; stolen()`：`get` 函数体里**根本没有用到 this**，它读的是闭包里的 `count₁`。this 丢失对它毫无影响，输出 `2`。

延伸讨论（与 prototype 写法的对比）：

- 这种"特权方法"写法实现了真正的**私有变量**（外部无法访问 count），且方法不怕 this 丢失，适合做回调直接传递。
- 代价：每个实例都新建两个函数对象，**无法共享**，内存开销随实例数线性增长；方法不在原型上，`instanceof` 层面的"方法一致性"检查、子类继承复用都做不到；也不容易被打补丁/ mock。
- 现代替代：class + `#count` 私有字段，既私有又能把方法留在原型上共享。

**评分维度**：
- 输出正确（30%）
- 闭包与 this 正交（35%）：说清 get 不依赖 this，所以独立调用不失效
- 方案权衡（35%）：说出每实例新建函数的内存代价、对比 prototype 共享与 # 私有字段方案

**常见错误**：
- 认为 stolen() 因 this 丢失而输出 undefined 或报错。
- 认为 c1 和 c2 共享同一个 count（构造函数里的 let 只执行一次），输出 3 3。
- 认为挂闭包写法和挂原型写法只是风格差异，说不出内存与继承上的代价。

**延伸追问**：
- 如果候选人答对了，可追问：如果把 get 改成 `this.get = function () { return this.count; }` 且 count 挂在 this 上，stolen() 会怎样？（this 丢失，输出 undefined 或抛错）
- 如果候选人答错了，可引导：让候选人检查 get 函数体里有没有出现 this，再回答 this 丢失是否重要。

**相关题目**：
- [FB-01-CA-B-909 方法赋值给变量后 this 丢失](#FB-01-CA-B-909)
- [FB-01-CO-A-007 new 操作符在执行时具体做了哪些事](#FB-01-CO-A-007)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)
- [MDN - Private class fields](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_class_fields)

**口头回答版**：
> 输出 2 1 和 2。每次 new Counter 都生成独立的词法环境，c1 的 count 被加两次是 2，c2 是 1。get 函数体里只用闭包变量 count、根本不用 this，所以被偷出来独立调用照样返回 2。代价是每个实例都新建函数对象、不能共享，也没法走原型继承；现在更推荐 class 加 # 私有字段，既私有又能把方法留在原型上。

---

<a id="FB-01-CP-B-916"></a>
### FB-01-CP-B-916：四种 this 绑定方式混用，逐行判断输出

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：this、绑定规则、call、bind、隐式绑定
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function show() {
  console.log(this.label);
}

const a = { label: 'A', show };
const b = { label: 'B' };

show();
a.show();
show.call(b);
const bound = show.bind(b);
bound.call(a);
```

请说出每行输出（非严格模式、全局环境无 label 变量），并给四条绑定规则排一个优先级。

**参考答案**：

```
undefined
A
B
B
```

逐行执行分析：

1. `show()`：独立调用，**默认绑定**，this 指向全局对象，全局没有 `label`，输出 `undefined`。
2. `a.show()`：对象方法调用，**隐式绑定**，this 是 a，输出 `A`。
3. `show.call(b)`：**显式绑定**，this 被 call 指定为 b，输出 `B`。
4. `show.bind(b)` 生成硬绑定函数 `bound`，this 永久锁定为 b；`bound.call(a)` 试图再用 call 改成 a——**bind 的硬绑定优先**，call 无法改变，输出 `B`。

优先级（从高到低）：`new` 绑定 > 显式绑定（call/apply/bind，其中 bind 硬绑定一旦完成不可再改）> 隐式绑定（obj.fn()）> 默认绑定（独立调用）。箭头函数不参与这套规则，它的 this 词法继承自外层。

**评分维度**：
- 输出正确（45%）：尤其最后一行是 B 不是 A
- 规则排序（35%）：给出 new > 显式 > 隐式 > 默认的顺序
- bind 特性（20%）：知道 bind 返回新函数、硬绑定不可被 call/apply 覆盖

**常见错误**：
- 认为 `bound.call(a)` 中 call 后写先生效，输出 A。
- 认为 `show()` 里 this 是 undefined 一定报错（非严格模式下是全局对象）。
- 把隐式绑定排在显式绑定之上，认为 `a.show.call(b)` 之类写法 this 仍是 a。

**延伸追问**：
- 如果候选人答对了，可追问：`new bound()` 时 this 是谁？（new 绑定优先于 bind 硬绑定，this 是新实例）
- 如果候选人答错了，可引导：让候选人对每行先判断"调用位置长什么样"（独立/点调用/call/bind），再套规则。

**相关题目**：
- [FB-01-CO-A-009 this 绑定规则的优先级](#FB-01-CO-A-009)
- [FB-01-CO-B-016 严格模式下 this 的指向](#FB-01-CO-B-016)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> 输出 undefined、A、B、B。show() 独立调用走默认绑定，全局没有 label；a.show() 隐式绑定到 a；show.call(b) 显式绑定到 b；bind(b) 生成硬绑定函数，之后再用 call(a) 也改不动，所以还是 B。优先级是 new 大于显式绑定，显式大于隐式，隐式大于默认。

---

<a id="FB-01-CA-B-917"></a>
### FB-01-CA-B-917：下面代码的输出是什么？（`+` 运算符的字符串拼接陷阱）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：类型转换、运算符、字符串拼接、隐式转换
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(1 + 2 + '3');
console.log('1' + 2 + 3);
console.log(1 + '2' + 3);
console.log(1 + 2 + 3 + '4');
console.log(true + 1);
```

请说出每行输出。

**参考答案**：

```
33
123
123
64
2
```

逐行执行分析：

1. `1 + 2 + '3'`：`+` **从左到右**结合，先算 `1 + 2 = 3`（两个数字，算术加法），再 `3 + '3'`——一侧是字符串，`+` 转为字符串拼接，得 `'33'`。
2. `'1' + 2 + 3`：先 `'1' + 2 = '12'`，再 `'12' + 3 = '123'`。
3. `1 + '2' + 3`：先 `1 + '2' = '12'`，再 `'12' + 3 = '123'`。
4. `1 + 2 + 3 + '4'`：`1 + 2 + 3 = 6` 全是数字加法，最后 `6 + '4' = '64'`。
5. `true + 1`：没有字符串参与，`+` 是算术加法，`true` 转数字 `1`，结果 `2`。

关键认知：`+` 是 JS 里唯一的"双料"运算符——只要有一侧（ToPrimitive 后）是字符串就做拼接，否则做数字加法；结合方向决定每一步的类型。

**评分维度**：
- 输出正确（55%）：尤其 `'33'` 与 `'123'` 的区别
- 结合顺序（25%）：说出 + 从左到右、每步独立判断类型
- ToPrimitive 规则（20%）：知道布尔值转数字、字符串触发拼接

**常见错误**：
- 认为 `1 + 2 + '3'` 会先把所有数字加完再拼接，或反过来认为得到 `'123'`。
- 认为 `true + 1` 是 `'true1'`。
- 认为字符串拼接会把后续数字全部"跳过"，如期待 `'1' + 2 + 3` 得 `'123'` 但说不出机制，碰到 `3 + 3 + '3' + 3` 就答错。

**延伸追问**：
- 如果候选人答对了，可追问：`3 + 3 + '3' + 3` 输出什么？（`'633'`）
- 如果候选人答错了，可引导：让候选人把每个表达式按左结合拆成两步，逐步标注每一步的类型。

**相关题目**：
- [FB-01-CA-A-921 算术运算符的隐式转换](#FB-01-CA-A-921)
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)

**参考资源**：
- [MDN - Addition (+)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition)

**口头回答版**：
> 输出 '33'、'123'、'123'、'64'、2。加号从左到右算，每一步单独判断：两侧都是数字就做加法，出现字符串就改成拼接。1+2+'3' 先加成 3 再拼成 '33'；'1'+2+3 从头到尾都在拼接；true+1 没有字符串，true 转 1，结果是数字 2。

---

<a id="FB-01-CA-B-918"></a>
### FB-01-CA-B-918：下面代码的输出是什么？（`==` 的 falsy 值与引用比较陷阱）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：类型转换、==、比较运算、隐式转换
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log('0' == false);
console.log(0 == ' ');
console.log('' == '0');
console.log(0 == '');
console.log(false == 'false');
console.log(1 == '01');
console.log('abc' == new String('abc'));
console.log({} == {});
```

请说出每行输出。

**参考答案**：

```
true
true
false
true
false
true
true
false
```

逐行执行分析（`==` 核心规则：两侧类型不同就转数字再比；对象先 ToPrimitive；两个都是对象则比引用）：

1. `'0' == false`：`false → 0`，`'0' → 0`，`0 == 0`，`true`。
2. `0 == ' '`：空白字符串转数字是 `0`，`true`。
3. `'' == '0'`：同为字符串，直接比内容，不等，`false`。注意它与第 4 行对比——`''` 只有在和数字/布尔比时才被转成 0。
4. `0 == ''`：`'' → 0`，`true`。
5. `false == 'false'`：`false → 0`，`'false' → NaN`，NaN 不等于任何值，`false`。
6. `1 == '01'`：`'01' → 1`，`true`。
7. `'abc' == new String('abc')`：右侧是 String 包装对象，ToPrimitive 得 `'abc'`，字符串内容相等，`true`（`===` 则为 false）。
8. `{} == {}`：两侧都是对象，`==` 此时**不做值比较**，比的是引用，两个字面量是两个对象，`false`。

关键认知："falsy"只描述布尔上下文的表现，不等于"彼此相等"；`==` 里两个对象比引用，不比内容。

**评分维度**：
- 输出正确（55%）：8 行至少对 6 行，且第 3/4 行这对能区分
- 转换规则（30%）：能说出字符串/布尔→数字、对象→ToPrimitive、对象与对象比引用
- falsy 辨析（15%）：知道 falsy 集合内部互不相等（如 `'' != '0'`）

**常见错误**：
- 认为 falsy 值互相 `==` 都成立，把 `'' == '0'` 答成 true。
- 认为 `false == 'false'` 是 true（把非空字符串的布尔真值误套到 `==` 上）。
- 认为 `{} == {}` 或 `[] == []` 因"内容相同"为 true。

**延伸追问**：
- 如果候选人答对了，可追问：`new String('abc') === new String('abc')` 呢？（false，比引用）
- 如果候选人答错了，可引导：让候选人背出 `==` 的转换优先级：有数字/布尔就全转数字；对象先转原始值；两侧皆对象比引用。

**相关题目**：
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)
- [FB-01-CA-B-001 `==` 和 `===` 的区别](#FB-01-CA-B-001)

**参考资源**：
- [MDN - Equality (==)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Equality)
- [ECMAScript 规范 - IsLooselyEqual](https://tc39.es/ecma262/#sec-islooselyequal)

**口头回答版**：
> 依次是 true、true、false、true、false、true、true、false。要点三条：和数字或布尔比较时字符串一律转数字，所以 '0'==false、0==' '、0=='' 都成立；两侧都是字符串就直接比内容，'' 不等于 '0'；'false' 转数字是 NaN，所以 false=='false' 不成立；两个对象用 == 比的是引用，{}=={} 是 false。

---

<a id="FB-01-CA-A-932"></a>
### FB-01-CA-A-932：下面代码的输出是什么？（Number、parseInt、一元加号的差异）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：类型转换、Number、parseInt、一元加号、NaN
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(Number(''));
console.log(Number('  '));
console.log(Number(null));
console.log(Number(undefined));
console.log(parseInt('08'));
console.log(parseInt('12px'));
console.log(+'12px');
console.log(parseFloat('.5px'));
```

请说出每行输出。

**参考答案**：

```
0
0
0
NaN
8
12
NaN
0.5
```

逐行执行分析：

1. `Number('')`：空字符串转数字是 `0`（不是 NaN）。
2. `Number('  ')`：纯空白字符串先 trim，等价空串，`0`。
3. `Number(null)`：规范规定 `null → 0`。
4. `Number(undefined)`：`undefined → NaN`。这是 null 与 undefined 的经典差异。
5. `parseInt('08')`：ES5 起前导零不再触发八进制推断，十进制解析得 `8`。
6. `parseInt('12px')`：parseInt **从头解析、遇到非法字符就停**，取到 `12`。
7. `+'12px'`：一元加号等价 `Number('12px')`，整串必须合法，否则 `NaN`。
8. `parseFloat('.5px')`：从头解析，`.5` 是合法浮点开头，得 `0.5`。

关键认知：`Number`/一元加号是"整串转换，失败即 NaN"；`parseInt`/`parseFloat` 是"前缀解析，能解析多少算多少，开头就不合法才 NaN"。

**评分维度**：
- 输出正确（50%）：尤其 `Number('')` 为 0、`+'12px'` 为 NaN
- 整串 vs 前缀（30%）：说清 Number 与 parseInt 的解析策略差异
- null/undefined 差异（20%）：Number(null)=0、Number(undefined)=NaN

**常见错误**：
- 认为 `Number('')` 或 `Number('  ')` 是 NaN。
- 认为 `+'12px'` 能像 parseInt 一样得到 12。
- 认为 `parseInt('08')` 按八进制得到 0 或报错（这是 ES3 老黄历）。
- 认为 `Number(null)` 是 NaN。

**延伸追问**：
- 如果候选人答对了，可追问：`parseInt('px12')` 和 `parseInt('0x10')` 各是多少？（NaN；16，0x 前缀触发十六进制）
- 如果候选人答错了，可引导：给候选人 `'12px'` 这一个输入，分别用 Number、一元加号、parseInt 三个函数试，归纳策略差异。

**相关题目**：
- [FB-01-CA-B-917 `+` 运算符的字符串拼接陷阱](#FB-01-CA-B-917)
- [FB-01-CA-B-920 typeof 判断系列](#FB-01-CA-B-920)

**参考资源**：
- [MDN - Number](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [MDN - parseInt](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/parseInt)

**口头回答版**：
> 输出 0、0、0、NaN、8、12、NaN、0.5。Number 和一元加号是整串转换：空串和空白串变 0，null 变 0，undefined 变 NaN，'12px' 整串不合法就是 NaN；parseInt/parseFloat 是前缀解析，从头上能解多少算多少，所以 '12px' 得 12、'.5px' 得 0.5。前导零在 ES5 之后不再按八进制，parseInt('08') 就是 8。

---

<a id="FB-01-CA-B-920"></a>
### FB-01-CA-B-920：下面代码的输出是什么？（typeof 判断系列）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：typeof、数据类型、null、NaN
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(typeof null);
console.log(typeof undefined);
console.log(typeof NaN);
console.log(typeof []);
console.log(typeof (() => {}));
console.log(typeof typeof 123);
```

请说出每行输出，并解释为什么 `typeof null` 是 `object`。

**参考答案**：

```
object
undefined
number
object
function
string
```

逐行执行分析：

1. `typeof null` → `'object'`：这是 JS 第一版遗留 bug——早期值用类型标签存储，对象的标签是 000，而 null 的机器码表示恰好是 0x00（全零），被误判为对象；为兼容性保留至今。
2. `typeof undefined` → `'undefined'`：这是唯一与值同名的类型字符串。
3. `typeof NaN` → `'number'`：NaN 是"不是数字的数字"，类型仍属 number。
4. `typeof []` → `'object'`：数组是对象，typeof 不细分，区分数组要用 `Array.isArray`。
5. `typeof (() => {})` → `'function'`：函数（含箭头函数）是 typeof 能识别出的唯一对象子类型；规范上"可调用对象"返回 function。
6. `typeof typeof 123`：从里向外算，`typeof 123` 得字符串 `'number'`，再对外层这个**字符串**取 typeof，得 `'string'`。任何 `typeof typeof x` 都是 `'string'`。

**评分维度**：
- 输出正确（55%）
- null 历史原因（25%）：能讲类型标签的历史 bug 或至少明确"是语言缺陷不是设计"
- 连锁 typeof（20%）：解释 `typeof typeof x` 恒为 string

**常见错误**：
- 认为 `typeof null` 是 `'null'`（语言里并不存在这个类型字符串）。
- 认为 `typeof NaN` 是 `'NaN'` 或 `'undefined'`。
- 认为 `typeof typeof 123` 是 `'number'`，忽略 typeof 的返回值本身是字符串。

**延伸追问**：
- 如果候选人答对了，可追问：如何可靠地区分 null、数组、普通对象？（`x === null`、`Array.isArray`、或 `Object.prototype.toString.call`）
- 如果候选人答错了，可引导：让候选人先列出 typeof 全部可能的返回值（8 种：undefined/boolean/number/string/bigint/symbol/object/function），再逐行归类。

**相关题目**：
- [FB-01-CO-B-001 JavaScript 有哪些数据类型](#FB-01-CO-B-001)
- [FB-01-CO-B-007 null 和 undefined 的区别](#FB-01-CO-B-007)

**参考资源**：
- [MDN - typeof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof)
- [2ality - The history of typeof null](https://2ality.com/2013/10/typeof-null.html)

**口头回答版**：
> 输出 object、undefined、number、object、function、string。typeof null 是 object 属于历史 bug：最早的引擎用类型标签判断，null 的表示碰巧和对象标签撞车，为了兼容一直保留。NaN 仍是 number；数组 typeof 不细分，得用 Array.isArray；typeof typeof 123 里层得到字符串 'number'，外层对字符串再 typeof，恒为 string。

---

<a id="FB-01-CA-A-921"></a>
### FB-01-CA-A-921：下面代码的输出是什么？（算术运算符的隐式转换）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：类型转换、隐式转换、运算符、ToPrimitive
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log('5' - 3);
console.log('5' + 3);
console.log('5' - '3');
console.log('5' * '2');
console.log('abc' - 1);
console.log([1] - 1);
console.log([1, 2] + 1);
console.log({} + []);
```

请说出每行输出（第 8 行在表达式位置求值）。

**参考答案**：

```
2
53
2
10
NaN
0
1,21
[object Object]
```

逐行执行分析：

1. `'5' - 3`：`-` 只有数字含义，两侧一律 ToNumber，`5 - 3 = 2`。
2. `'5' + 3`：`+` 遇字符串转拼接，得 `'53'`。与第 1 行对照是本题核心陷阱。
3. `'5' - '3'`：两侧都 ToNumber，`2`。
4. `'5' * '2'`：`*` 同样强制数字，`10`。
5. `'abc' - 1`：`'abc' → NaN`，NaN 参与任何算术都是 `NaN`。
6. `[1] - 1`：数组先 ToPrimitive（`valueOf` 返回自身不是原始值，再走 `toString`）得 `'1'`，再 ToNumber 得 1，`1 - 1 = 0`。
7. `[1, 2] + 1`：`[1,2].toString()` 是 `'1,2'`，遇 `+` 拼接成 `'1,21'`。
8. `console.log({} + [])`：在**表达式位置**，`{}` 是对象字面量，ToPrimitive 得 `'[object Object]'`，`[]` 得 `''`，拼接为 `'[object Object]'`。注意：如果 `{} + []` 出现在**语句开头**，`{}` 会被解析为空代码块，整体等价于 `+[]`，结果是 `0`——这是经典的解析位置陷阱。

关键认知：除 `+` 之外的算术运算符一律 ToNumber；`+` 的行为取决于 ToPrimitive 结果里有没有字符串；对象/数组转原始值默认走 `valueOf → toString`。

**评分维度**：
- 输出正确（50%）：8 行至少对 6 行
- 加号特殊性（25%）：对比说清 `-`/`*` 一律转数字、`+` 看字符串
- 解析位置（25%）：知道语句开头的 `{} + []` 是代码块 + 一元加号，与表达式位置不同

**常见错误**：
- 认为 `'5' - 3` 也会拼接或得 NaN，答成 `'53'` 之类。
- 认为 `[1, 2] + 1` 是数组追加元素或报类型错误。
- 不知道语句开头 `{} + []` 被解析成代码块，把两种位置混为一谈。

**延伸追问**：
- 如果候选人答对了，可追问：`[] + []` 和 `[] + {}` 在表达式位置各输出什么？（`''` 和 `'[object Object]'`）
- 如果候选人答错了，可引导：让候选人背出"只有 + 会拼接，其他算术运算符全部 ToNumber"这条规则，再逐行套用。

**相关题目**：
- [FB-01-CA-B-917 `+` 运算符的字符串拼接陷阱](#FB-01-CA-B-917)
- [FB-01-CP-A-922 valueOf 与 toString 的转换顺序](#FB-01-CP-A-922)

**参考资源**：
- [MDN - Addition (+)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition)
- [MDN - Subtraction (-)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Subtraction)

**口头回答版**：
> 输出 2、'53'、2、10、NaN、0、'1,21'、'[object Object]'。规则是：减乘除一律把两边转数字，只有加号在一侧是字符串时才拼接；数组转原始值走 toString，[1] 变 '1'、[1,2] 变 '1,2'。最后 {}+[] 在表达式位置是 '[object Object]'，但在语句开头 {} 会被当成代码块，等价于 +[]，结果是 0。

---

<a id="FB-01-CP-A-922"></a>
### FB-01-CP-A-922：valueOf 和 toString 谁先被调用？追踪这段代码的每一次转换

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：类型转换、ToPrimitive、valueOf、toString、Symbol.toPrimitive
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
const obj = {
  valueOf() {
    console.log('valueOf called');
    return 10;
  },
  toString() {
    console.log('toString called');
    return 'obj';
  }
};

console.log(obj + 1);
console.log(`${obj}`);
console.log(obj == 10);
console.log(String(obj));
```

请写出完整输出（包括两处的内部调用日志），并解释 ToPrimitive 的 hint 机制。最后说说如何用 `Symbol.toPrimitive` 一统两个方法。

**参考答案**：

```
valueOf called
11
toString called
obj
valueOf called
true
toString called
obj
```

逐行执行分析：

1. `obj + 1`：`+` 对 obj 做 ToPrimitive，hint 为 **default**（默认等同 number 偏好），先试 `valueOf` → 打印 `valueOf called`，返回原始值 `10`；`10 + 1 = 11`。
2. `` `${obj}` ``：模板字符串要求字符串，hint 为 **string**，先试 `toString` → 打印 `toString called`，得 `'obj'`。
3. `obj == 10`：`==` 对对象转原始值，hint 为 **default**，先试 `valueOf` → 打印 `valueOf called`，得 `10`，`10 == 10` 为 `true`。
4. `String(obj)`：显式字符串转换，hint 为 **string**，先试 `toString` → 打印 `toString called`，得 `'obj'`。

hint 机制总结：

- hint `string`（模板字符串、`String()`）：先 `toString` 后 `valueOf`。
- hint `number`（一元加号、算术运算、`Number()`）：先 `valueOf` 后 `toString`。
- hint `default`（`+`、`==`）：行为同 number，先 `valueOf` 后 `toString`。
- 无论哪个 hint，先调的方法返回**原始值**就停止；返回对象才继续试下一个；都返回对象则抛 TypeError。

`Symbol.toPrimitive` 统一写法：

```js
const obj2 = {
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return 10;
    if (hint === 'string') return 'obj';
    return 10; // default
  }
};
```

定义了 `Symbol.toPrimitive` 后，`valueOf`/`toString` 不再被自动调用，三种 hint 都由这一个方法分流。

**评分维度**：
- 输出完整正确（35%）：含四条内部日志的顺序
- hint 机制（35%）：说清 default/string/number 三种 hint 的调用顺序
- Symbol.toPrimitive（30%）：给出可用实现并说明其优先级高于 valueOf/toString

**常见错误**：
- 认为模板字符串和 `+` 都先调 valueOf。
- 认为 `obj == 10` 走 toString（实际 default hint 先试 valueOf）。
- 不知道先调的方法返回原始值就会短路，以为两个方法每次都会被调用。

**延伸追问**：
- 如果候选人答对了，可追问：Date 对象在 `+` 下为什么得到的是字符串拼接而不是毫秒数相加？（Date 重写了 `Symbol.toPrimitive`，default hint 走 toString）
- 如果候选人答错了，可引导：让候选人先背"string 场景只有模板字符串和 String()，其余数字场景都先试 valueOf"，再逐行标注 hint。

**相关题目**：
- [FB-01-CA-A-921 算术运算符的隐式转换](#FB-01-CA-A-921)
- [FB-01-CA-B-918 `==` 的 falsy 值与引用比较陷阱](#FB-01-CA-B-918)

**参考资源**：
- [MDN - Symbol.toPrimitive](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)
- [MDN - Object.prototype.valueOf](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/valueOf)

**口头回答版**：
> 输出依次是 valueOf called、11、toString called、obj、valueOf called、true、toString called、obj。ToPrimitive 看 hint：加号和双等号是 default，先试 valueOf；模板字符串和 String() 是 string，先试 toString；先调的方法返回原始值就短路。定义 Symbol.toPrimitive 后一个方法接收 hint 参数统一分流，valueOf 和 toString 都不再被自动调用。

---

<a id="FB-01-CA-B-923"></a>
### FB-01-CA-B-923：下面代码的输出是什么？（var 提升遮蔽外层变量）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：变量提升、var、作用域、函数作用域
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(a);
var a = 10;

function f() {
  console.log(a);
  if (false) {
    var a = 20;
  }
  console.log(a);
}

f();
console.log(a);
```

请说出每行输出。

**参考答案**：

```
undefined
undefined
undefined
10
```

逐行执行分析：

1. 全局执行前，`var a` 的**声明**提升到全局顶部并初始化为 `undefined`；第一行输出 `undefined`。
2. `var a = 10`：赋值，全局 `a` 变 10。
3. 调用 `f()`：进入函数前，`f` 内部的 `var a`（即使在 `if (false)` 块里，var 没有块级作用域）**声明提升到函数顶部**。这就在函数内造出一个局部 `a`，**遮蔽**了全局的 `a`。
4. `f` 内第一行：局部 `a` 已声明未赋值，输出 `undefined`（不是全局的 10！）。
5. `if (false)` 不执行，但声明早已提升。
6. `f` 内第二行：局部 `a` 仍是 `undefined`，输出 `undefined`。
7. `f` 返回后，最后一行访问全局 `a`，输出 `10`——函数内的局部 `a` 从未碰过全局变量。

关键认知：var 提升以**函数**为边界，不看块；局部声明会遮蔽同名外层变量，哪怕声明语句永远不会执行。

**评分维度**：
- 输出正确（55%）：尤其 f 内两行是 undefined 而非 10
- 遮蔽机制（30%）：说出函数内 var 提升产生局部变量、遮蔽全局
- var 无块级作用域（15%）：知道 if 块里的 var 仍提升到函数顶部

**常见错误**：
- 认为 f 内第一行能读到全局 a，输出 10。
- 认为 `if (false)` 里的声明"不存在"，f 内第二行输出全局的 10。
- 认为 f 内的赋值会影响全局 a，最后一行输出 20 或 undefined。

**延伸追问**：
- 如果候选人答对了，可追问：把函数内的 `var` 改成 `let`，f 内第一行会怎样？（TDZ，抛 ReferenceError）
- 如果候选人答错了，可引导：让候选人写出 f 函数"提升后等价代码"（var a; 提到函数体第一行），再逐行读。

**相关题目**：
- [FB-01-CA-B-002 下面代码的输出是什么？（变量提升与函数声明覆盖）](#FB-01-CA-B-002)
- [FB-01-CO-B-002 什么是变量提升？let、const、var 的区别](#FB-01-CO-B-002)

**参考资源**：
- [MDN - var](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/var)
- [MDN - 变量提升（Hoisting）](https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting)

**口头回答版**：
> 输出 undefined、undefined、undefined、10。全局的 var a 提升但先未赋值，第一行是 undefined。函数 f 里的 var a 即使写在 if(false) 里，也提升到函数顶部，造出一个局部 a 遮蔽全局，所以 f 里两行都是局部 a 的 undefined；if 不执行，局部 a 从未赋值，全局 a 始终是 10。

---

<a id="FB-01-CA-A-924"></a>
### FB-01-CA-A-924：下面代码的输出是什么？（typeof 与暂时性死区）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：TDZ、typeof、let、变量提升
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(typeof notDeclared);

function demo() {
  try {
    console.log(v);
  } catch (e) {
    console.log('caught:', e.name);
  }
  let v = 42;
}

demo();

// 思考题：把 demo 里的 console.log(v) 换成 console.log(typeof v)，结果会变吗？
```

请说出输出，并回答思考题。

**参考答案**：

```
undefined
caught: ReferenceError
```

逐行执行分析：

1. `typeof notDeclared`：`notDeclared` 从未声明过。`typeof` 对**完全未声明**的标识符是唯一安全的操作符，返回字符串 `'undefined'` 而不抛错（这正是它最初的设计用途：特性检测）。
2. 进入 `demo`：函数内的 `let v` 被提升到块顶部，但进入**暂时性死区（TDZ）**——从块开始（对函数体即从函数入口）到 `let` 声明执行之间，任何对 `v` 的访问都抛 `ReferenceError`。
3. `console.log(v)`：命中 TDZ，抛 `ReferenceError`，被 try/catch 捕获，输出 `caught: ReferenceError`。
4. `let v = 42` 正常执行（catch 之后继续），函数结束。

思考题答案：**会变，照样抛错**。很多人以为 typeof 总是安全的，但 typeof 的"安全"只针对未声明的变量；对**已声明但处于 TDZ** 的变量，`typeof v` 同样抛 `ReferenceError`。所以 ES6 之后 typeof 不再是绝对安全的探测手段。

**评分维度**：
- 输出正确（40%）
- TDZ 边界（30%）：说清 TDZ 从块/函数入口开始而非从声明行往前一行
- typeof 双重行为（30%）：区分"未声明安全"与"TDZ 中照样抛错"，并答对思考题

**常见错误**：
- 认为 `console.log(v)` 输出 undefined（把 let 当成 var 的提升行为）。
- 认为 `typeof v` 在 TDZ 里也安全返回 'undefined'，思考题答错。
- 认为 `typeof notDeclared` 会抛 ReferenceError。

**延伸追问**：
- 如果候选人答对了，可追问：如何安全地检测一个可能处于 TDZ 的变量？（没有完美的直接手段；工程上用"先声明再使用"的 lint 规则根治，如 ESLint no-use-before-define）
- 如果候选人答错了，可引导：让候选人区分"变量从未出现在任何声明里"和"变量有 let 声明但还没到那一行"两种情形。

**相关题目**：
- [FB-01-CA-B-002 下面代码的输出是什么？（变量提升与函数声明覆盖）](#FB-01-CA-B-002)
- [FB-01-CA-B-923 var 提升遮蔽外层变量](#FB-01-CA-B-923)

**参考资源**：
- [MDN - let](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let)
- [MDN - typeof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof)

**口头回答版**：
> 输出 undefined 和 caught: ReferenceError。typeof 对从未声明的变量安全，返回 'undefined'；但 let 声明的 v 在函数入口就进入暂时性死区，console.log(v) 直接抛 ReferenceError 被 catch。思考题里换成 typeof v 一样抛错——typeof 的安全只对未声明变量成立，对 TDZ 变量无效。

---

<a id="FB-01-CA-A-925"></a>
### FB-01-CA-A-925：下面代码的输出是什么？（函数声明与函数表达式的提升差异）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：变量提升、函数声明、函数表达式、typeof
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(typeof foo);
console.log(typeof bar);

function foo() {
  return 1;
}

var bar = function () {
  return 2;
};

console.log(foo());
console.log(bar());

var foo = function () {
  return 3;
};

console.log(foo());
```

请说出每行输出。

**参考答案**：

```
function
undefined
1
2
3
```

逐行执行分析：

1. 提升阶段：**函数声明 `foo` 整体提升**（名字+函数体），而 `var bar` 和 `var foo`（函数表达式）只有**变量名**提升，初始化为 `undefined`。注意：同名的函数声明与 var 声明合并时，函数声明优先占住这个名字，随后可被赋值覆盖。
2. `typeof foo`：foo 已是函数，输出 `'function'`。
3. `typeof bar`：bar 只有名字提升，值是 undefined，输出 `'undefined'`。此时若调用 `bar()` 会抛 `TypeError: bar is not a function`。
4. `foo()`：执行函数声明版本，返回 `1`。
5. `bar()`：此时 bar 已被赋值为函数表达式，返回 `2`。
6. `var foo = function () { return 3; }`：**赋值覆盖**，foo 现在指向新函数。
7. 最后一行 `foo()`：执行的是新赋值的版本，返回 `3`。

关键认知：函数声明提升是"连定义一起"，函数表达式提升只是 var 级别的"名字提升"；提升解决的是声明，运行时赋值照样覆盖。

**评分维度**：
- 输出正确（50%）
- 两种提升差异（30%）：说清函数声明整体提升、函数表达式只提升变量名
- 覆盖时机（20%）：知道最后的 var foo 赋值在运行时覆盖函数声明

**常见错误**：
- 认为 `typeof bar` 是 `'function'`（误以为函数表达式也整体提升）。
- 认为提升后 foo 永远是函数声明版本，最后一行输出 1。
- 认为 var foo 与函数声明 foo 冲突会报错。

**延伸追问**：
- 如果候选人答对了，可追问：把 `var bar` 换成 `let bar`，第二行会怎样？（TDZ，typeof bar 抛 ReferenceError）
- 如果候选人答错了，可引导：让候选人把代码改写成"提升后的等价顺序"（声明全部置顶、赋值留在原地），再逐行读。

**相关题目**：
- [FB-01-CA-B-002 下面代码的输出是什么？（变量提升与函数声明覆盖）](#FB-01-CA-B-002)
- [FB-01-CA-A-924 typeof 与暂时性死区](#FB-01-CA-A-924)

**参考资源**：
- [MDN - 函数声明](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function)
- [MDN - 变量提升（Hoisting）](https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting)

**口头回答版**：
> 输出 function、undefined、1、2、3。函数声明 foo 连定义一起提升，所以开头 typeof 就是 function；bar 是函数表达式，只有 var 的名字提升，值还是 undefined。之后 foo() 走声明版本得 1，bar 赋值后调用得 2，最后 var foo 赋值覆盖了函数声明，末次调用得 3。

---

<a id="FB-01-CP-B-926"></a>
### FB-01-CP-B-926：默认参数里也有暂时性死区——找出这段代码里的两处错误并解释

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：TDZ、默认参数、let、作用域
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function f(a = b, b = 2) {
  return a + b;
}
try { console.log(f()); } catch (e) { console.log(e.name); }

function g(a = 1, b = a + 1) {
  return a + b;
}
console.log(g());

try {
  let x = x ?? 1;
  console.log(x);
} catch (e) {
  console.log(e.name);
}
```

请说出三行输出，并总结默认参数的求值规则。

**参考答案**：

```
ReferenceError
3
ReferenceError
```

逐行执行分析：

1. `f()`：默认参数**从左到右**求值，且参数有自己的作用域，后声明的参数对先求值的默认表达式而言处于 TDZ。求 `a = b` 时，`b` 已绑定但未初始化，访问抛 `ReferenceError`（不是 undefined！）。被 catch，输出 `ReferenceError`。
2. `g()`：`a` 先得 1，再求 `b = a + 1` 时 `a` 已就绪，`b = 2`，返回 `3`。默认参数可以引用**左边**的参数。
3. `let x = x ?? 1`：let 的初始化表达式里引用自己，`x` 处于 TDZ，`??` 救不了它（`??` 只处理 null/undefined，不处理 ReferenceError），抛 `ReferenceError`，被 catch，输出 `ReferenceError`。对比：`var x = x ?? 1` 则因 var 提升为 undefined，`?? 1` 兜底得到 1。

默认参数求值规则总结：

- 参数默认值按声明顺序（从左到右）惰性求值（调用时才算，不是定义时）。
- 参数作用域类似一个 let 块：右边的参数对左边的默认表达式处于 TDZ；左边的参数可以被右边引用。
- 参数作用域与函数体作用域是两层：函数体内的 let/const 与参数同名还会产生新的遮蔽与 TDZ 问题。

**评分维度**：
- 三行输出正确（40%）
- 参数求值顺序（30%）：说出从左到右、左侧可被右侧引用、右侧对左侧处于 TDZ
- let 自引用（30%）：解释 `let x = x ?? 1` 为何是 ReferenceError 而非 1，能对比 var 的情形

**常见错误**：
- 认为 `a = b` 中 b 是 undefined，`a + b` 得 NaN。
- 认为 `let x = x ?? 1` 得到 1（把 var 的提升行为套到 let 上）。
- 认为默认值在函数定义时求值一次并缓存。

**延伸追问**：
- 如果候选人答对了，可追问：`function h(a, b = a) { let a = 5; return b; }` 调用 `h(1)` 会怎样？（函数体的 let a 与参数作用域冲突，直接抛 SyntaxError: Identifier 'a' has already been declared）
- 如果候选人答错了，可引导：让候选人把参数列表想象成从左到右依次执行的 let 声明，再判断每个名字的可用时点。

**相关题目**：
- [FB-01-CA-A-924 typeof 与暂时性死区](#FB-01-CA-A-924)
- [FB-01-CO-B-013 默认参数、剩余参数与展开运算符](#FB-01-CO-B-013)

**参考资源**：
- [MDN - 默认参数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [MDN - let](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let)

**口头回答版**：
> 输出 ReferenceError、3、ReferenceError。默认参数从左到右求值，f 里 a 的默认值引用右边还没初始化的 b，命中参数作用域的 TDZ；g 里 b 引用左边的 a 是合法的，得 3。let x = x ?? 1 是在初始化表达式里引用自己，照样 TDZ 抛错，?? 只能兜底 null 和 undefined，兜不住 ReferenceError；换成 var 才是 1。

---

<a id="FB-01-CA-B-927"></a>
### FB-01-CA-B-927：下面代码的输出是什么？（原型属性与自有属性的区分）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：原型、原型链、hasOwnProperty、instanceof
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function Animal() {}
Animal.prototype.species = 'animal';

const dog = new Animal();
dog.name = 'dog';

console.log(dog.name);
console.log(dog.species);
console.log(dog.hasOwnProperty('name'));
console.log(dog.hasOwnProperty('species'));
console.log(dog instanceof Animal);
console.log(dog instanceof Object);
```

请说出每行输出。

**参考答案**：

```
dog
animal
true
false
true
true
```

逐行执行分析：

1. `dog.name`：`name` 是直接挂在实例上的**自有属性**，输出 `'dog'`。
2. `dog.species`：实例本身没有，沿原型链找到 `Animal.prototype.species`，输出 `'animal'`。**读取时原型链透明**，访问者感知不到属性在哪一层。
3. `hasOwnProperty('name')`：只查自有属性，`true`。
4. `hasOwnProperty('species')`：`species` 在原型上，不是自有属性，`false`。这是区分自有/继承属性的标准方法。
5. `dog instanceof Animal`：检查 `Animal.prototype` 是否在 dog 的原型链上，`true`。
6. `dog instanceof Object`：原型链顶端是 `Object.prototype`，也在链上，`true`。

关键认知：读属性沿链查找；`hasOwnProperty` 只看自己；`instanceof` 本质是"构造函数的 prototype 在不在实例的原型链上"。

**评分维度**：
- 输出正确（55%）
- 自有 vs 继承（25%）：能用 hasOwnProperty 区分并解释 dog.species 的来源
- instanceof 语义（20%）：说出检查的是 prototype 在链上，而非"由谁直接创建"

**常见错误**：
- 认为 `dog.hasOwnProperty('species')` 是 true（把"能读到"当成"自己拥有"）。
- 认为 `dog instanceof Object` 是 false。
- 认为 instanceof 检查的是构造函数本身在链上（实际检查的是构造函数的 .prototype）。

**延伸追问**：
- 如果候选人答对了，可追问：`Animal.prototype = {}` 之后再造的实例，原来的 dog 会受影响吗？（不会，dog 的原型引用指向旧 prototype 对象）
- 如果候选人答错了，可引导：让候选人画出 dog → Animal.prototype → Object.prototype 的链，把 name、species 标在正确的层上。

**相关题目**：
- [FB-01-CO-B-010 什么是原型和原型链](#FB-01-CO-B-010)
- [FB-01-CO-A-010 原型链、__proto__、prototype、constructor 的关系](#FB-01-CO-A-010)

**参考资源**：
- [MDN - Object.prototype.hasOwnProperty](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty)
- [MDN - instanceof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof)

**口头回答版**：
> 输出 dog、animal、true、false、true、true。name 是实例自有属性；species 挂在 Animal.prototype 上，读取沿原型链能找到，但 hasOwnProperty 只认自有，所以是 false。instanceof 检查的是构造函数的 prototype 在不在实例的原型链上，Animal 和 Object 都在，两个都是 true。

---

<a id="FB-01-CA-B-928"></a>
### FB-01-CA-B-928：下面代码的输出是什么？（Object.create 与原型指向判断）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：原型、Object.create、__proto__、isPrototypeOf
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const parent = {
  greet() {
    return 'hello ' + this.name;
  }
};

const child = Object.create(parent);
child.name = 'child';

console.log(child.greet());
console.log(parent.isPrototypeOf(child));
console.log(Object.getPrototypeOf(child) === parent);
console.log(child.__proto__ === parent);
```

请说出每行输出。

**参考答案**：

```
hello child
true
true
true
```

逐行执行分析：

1. `Object.create(parent)`：创建一个新对象，其 `[[Prototype]]` **直接指向 parent**——不需要构造函数，`Object.create` 是"以某对象为原型"创建对象的直接方式。
2. `child.name = 'child'`：name 是 child 的自有属性。
3. `child.greet()`：child 没有 greet，沿原型链在 parent 上找到；调用时 `this` 仍是**发起调用的 child**（原型方法里的 this 跟随调用者，不是方法所在的对象），所以拼出 `'hello child'`。
4. `parent.isPrototypeOf(child)`：parent 在 child 的原型链上，`true`。
5. `Object.getPrototypeOf(child) === parent`：标准 API 取原型，`true`。
6. `child.__proto__ === parent`：`__proto__` 是访问 `[[Prototype]]` 的历史遗留 getter/setter，结果一致，`true`。规范代码应使用 `Object.getPrototypeOf` / `Object.setPrototypeOf`。

关键认知：原型方法中的 this 是**调用者**而非原型对象本身——这是"方法复用 + 数据在实例"组合能工作的原因。

**评分维度**：
- 输出正确（55%）
- greet 中的 this（25%）：说清原型方法的 this 指向调用者 child
- API 辨析（20%）：区分 isPrototypeOf / getPrototypeOf / __proto__ 的语义与规范性

**常见错误**：
- 认为 greet 里的 this 是 parent，输出 'hello undefined'。
- 认为 Object.create 是拷贝 parent 的属性到 child（实际是建立原型链接，属性不复制）。
- 不知道 `__proto__` 是遗留 API，在回答中把它当作标准写法推荐。

**延伸追问**：
- 如果候选人答对了，可追问：`Object.create(null)` 造出的对象有什么特点？（无原型，连 hasOwnProperty 都没有，适合做纯字典）
- 如果候选人答错了，可引导：让候选人先回答"child 上有哪些自有属性"，再回答 greet 是从哪一层找到的、被谁调用。

**相关题目**：
- [FB-01-CO-B-010 什么是原型和原型链](#FB-01-CO-B-010)
- [FB-01-CA-B-927 原型属性与自有属性的区分](#FB-01-CA-B-927)

**参考资源**：
- [MDN - Object.create](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create)
- [MDN - Object.prototype.__proto__](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/proto)

**口头回答版**：
> 输出 hello child、true、true、true。Object.create(parent) 让 child 的原型直接指向 parent，不复制属性；greet 是从原型上借来的方法，但 this 跟着调用者走，所以拼的是 child 的 name。后三行分别是 isPrototypeOf、getPrototypeOf、__proto__ 三种方式确认同一条原型链接，都是 true，其中 __proto__ 是遗留写法，正式代码用 getPrototypeOf。

---

<a id="FB-01-CP-A-929"></a>
### FB-01-CP-A-929：改原型、加自有方法、再 delete——追踪五次 sayHi 调用的结果

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：原型链、属性遮蔽、delete、prototype
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
function Person(name) {
  this.name = name;
}
Person.prototype.sayHi = function () {
  return 'Hi, ' + this.name;
};

const p1 = new Person('Alice');
const p2 = new Person('Bob');

console.log(p1.sayHi());

Person.prototype.sayHi = function () {
  return 'Hello, ' + this.name;
};
console.log(p1.sayHi());

p1.sayHi = function () {
  return 'Hey, ' + this.name;
};
console.log(p1.sayHi());
console.log(p2.sayHi());

delete p1.sayHi;
console.log(p1.sayHi());
```

请写出五行输出，并解释为什么改原型能影响已创建的实例、为什么 delete 之后 p1 又"恢复"了。

**参考答案**：

```
Hi, Alice
Hello, Alice
Hey, Alice
Hello, Bob
Hello, Alice
```

逐行执行分析：

1. `p1.sayHi()`：p1 无自有 sayHi，沿原型链找到 `Person.prototype.sayHi`（第一版），输出 `Hi, Alice`。
2. `Person.prototype.sayHi = ...`（第二版）：**实例的 `[[Prototype]]` 指向的是同一个 prototype 对象**，改写它上面的属性，所有已存在的实例立即可见。`p1.sayHi()` 输出 `Hello, Alice`。
3. `p1.sayHi = ...`：给 p1 加**自有属性**，赋值不会沿链上溯修改原型——原型查找只发生在**读取**时。此后 p1 上的自有方法**遮蔽**原型方法。`p1.sayHi()` 输出 `Hey, Alice`。
4. `p2.sayHi()`：p2 没有自有 sayHi，仍走原型的第二版，输出 `Hello, Bob`。说明实例间互不影响。
5. `delete p1.sayHi`：delete 只删**自有属性**；删掉后读取重新沿原型链查找，命中原型第二版，`p1.sayHi()` 输出 `Hello, Alice`——看似"恢复"，实际是遮蔽物被移除。

关键认知：实例与原型之间是**活引用**；读取沿链、写入落在自身（对普通数据属性/方法赋值而言）；delete 只作用于自有属性，够不到原型。

**评分维度**：
- 五行输出正确（40%）
- 活原型引用（25%）：解释改 prototype 为何影响既有实例
- 遮蔽与 delete（35%）：说清赋值产生自有属性遮蔽原型、delete 后重新沿链查找

**常见错误**：
- 认为 p1 创建时"快照"了原型方法，改原型后 p1 仍输出 Hi 版。
- 认为 `p1.sayHi = ...` 会修改原型，导致 p2 也输出 Hey。
- 认为 delete 会把原型上的方法也删掉，最后一行抛 TypeError。

**延伸追问**：
- 如果候选人答对了，可追问：如果想给 p1 设置一个"删不掉的"自有 sayHi，怎么做？（`Object.defineProperty(p1, 'sayHi', { configurable: false, ... })`）
- 如果候选人答错了，可引导：让候选人画出 p1/p2/原型三个方块，把五个时间点的 sayHi 归属标出来。

**相关题目**：
- [FB-01-CO-A-010 原型链、__proto__、prototype、constructor 的关系](#FB-01-CO-A-010)
- [FB-01-CA-B-927 原型属性与自有属性的区分](#FB-01-CA-B-927)

**参考资源**：
- [MDN - delete 运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/delete)
- [MDN - 继承与原型链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

**口头回答版**：
> 输出 Hi, Alice、Hello, Alice、Hey, Alice、Hello, Bob、Hello, Alice。实例持有的是原型对象的活引用，改 Person.prototype 上已存在的方法，所有实例立刻用新版；p1.sayHi 赋值是在 p1 上造自有属性，遮蔽原型方法但不影响 p2；delete 只删自有属性，删掉遮蔽后查找重新回到原型，所以 p1 又输出 Hello 版。

---

<a id="FB-01-CP-A-930"></a>
### FB-01-CP-A-930：构造函数 return 一个对象会发生什么？new 的返回值规则综合判断

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：new、构造函数、原型链、instanceof
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
function Foo() {
  this.a = 1;
  return { b: 2 };
}

function Bar() {
  this.a = 1;
  return 100;
}

const f = new Foo();
const b = new Bar();

console.log(f.a, f.b);
console.log(b.a, b.b);
console.log(f instanceof Foo);
console.log(b instanceof Bar);
```

请说出每行输出，并完整复述 new 的四步流程及返回值规则。进一步讨论：利用这个特性能实现什么模式，又有什么坑？

**参考答案**：

```
undefined 2
1 undefined
false
true
```

逐行执行分析（new 的四步）：

1. 创建一个全新对象，其 `[[Prototype]]` 指向 `构造函数的 prototype`。
2. 以该对象为 this 执行构造函数体。
3. 若构造函数**返回一个对象（含函数）**，则 new 表达式的结果是**这个返回的对象**，步骤 1 创建的对象被丢弃；若返回原始值或不返回，则结果是步骤 1 创建的对象。
4. `new Foo()`：构造函数返回 `{ b: 2 }` 是对象 → `f` 就是这个字面量对象。`this.a = 1` 写在了被丢弃的临时对象上。所以 `f.a` 是 `undefined`，`f.b` 是 `2`。f 的原型是 `Object.prototype` 而非 `Foo.prototype`，`f instanceof Foo` 为 `false`。
5. `new Bar()`：返回 `100` 是原始值，被忽略 → `b` 是步骤 1 创建的实例，`b.a` 为 `1`，`b.b` 为 `undefined`，`b instanceof Bar` 为 `true`。

延伸讨论：

- 可利用点：返回对象实现**可复用 this 的工厂**（调用者用不用 new 都能得到正常对象，防御性构造器）、返回已存在的对象实现**单例**、返回 Proxy 包装实例做拦截。
- 坑：返回对象后 `instanceof` 失效（如本题 f），`constructor` 属性也对不上，类型判断、继承体系全断；this 上挂的属性静默丢失，是极难排查的 bug 来源。团队规范一般禁止构造函数显式 return 对象。

**评分维度**：
- 输出正确（35%）：尤其 `f instanceof Foo` 为 false
- new 流程（30%）：完整复述四步与"返回对象则覆盖"规则
- 模式与坑（35%）：举出防御性构造器/单例等用途，并指出 instanceof 失效、this 属性丢失的代价

**常见错误**：
- 认为 return 在构造函数里无效，f 仍是带 a 的实例。
- 认为 `f instanceof Foo` 是 true（f 确实是"new Foo 出来的"，但结果对象没挂上 Foo.prototype）。
- 认为 `return 100` 会让 b 变成 100。

**延伸追问**：
- 如果候选人答对了，可追问：`class` 的 constructor 里 return 一个普通对象会怎样？（class 构造函数若 return 对象同样覆盖，但若 return 原始值则抛 TypeError——与 function 构造器行为不同）
- 如果候选人答错了，可引导：让候选人先写出 new 的四步伪代码，再把两个函数分别代入。

**相关题目**：
- [FB-01-CO-A-007 new 操作符在执行时具体做了哪些事](#FB-01-CO-A-007)
- [FB-01-CP-A-929 改原型、遮蔽与 delete](#FB-01-CP-A-929)

**参考资源**：
- [MDN - new 运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new)

**口头回答版**：
> 输出 undefined 2、1 undefined、false、true。new 的流程是：建对象、链原型、以它为 this 执行构造器、最后看返回值——返回对象就用返回的对象，返回原始值就忽略。Foo 返回了 {b:2}，所以 f 就是那个字面量，this.a 丢在被废弃的临时对象上，f 的原型也不是 Foo.prototype，instanceof 是 false；Bar 返回原始值 100 被忽略，b 是正常实例。这个特性能做防御性构造器和单例，但会让 instanceof 失效，工程规范里一般禁止这么写。

---
