<a id="FB-01-CO-B-901"></a>
### FB-01-CO-B-901：什么是纯函数？引用透明性是什么意思？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：函数式编程、纯函数、副作用、引用透明
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释纯函数的定义，说明什么是副作用和引用透明性，并举一个纯函数与非纯函数的对比例子。

**参考答案**：

纯函数满足两个条件：

1. **相同的输入永远得到相同的输出**（确定性）。
2. **不产生副作用**（Side Effect）：不修改外部变量、不修改参数、不发请求、不操作 DOM、不读写随机数或当前时间。

引用透明性（Referential Transparency）：表达式可以在不改变程序行为的前提下，被它的求值结果直接替换。纯函数的调用满足引用透明，因此编译器/引擎可以安全地做缓存、重排、并行化。

```js
// 纯函数
const add = (a, b) => a + b;

// 非纯函数 1：依赖外部状态
let tax = 0.1;
const price = n => n * (1 + tax); // tax 改变，结果改变

// 非纯函数 2：修改参数（副作用）
const append = (arr, v) => { arr.push(v); return arr; };

// 非纯函数 3：隐含输入
const nextId = () => Math.random();
```

纯函数的好处：可预测、易测试（无需 mock 环境）、可缓存（memoize）、组合安全。

**评分维度**：
- 定义准确（40%）：能同时说出"确定性"和"无副作用"两个条件
- 引用透明理解（30%）：能用"表达式可被结果替换"解释
- 反例识别（30%）：能指出修改参数、依赖外部变量也是非纯

**常见错误**：
- 只背"输入相同输出相同"，忽略无副作用这一半定义。
- 认为 `arr.map` 回调里 `push` 到外部数组仍算纯函数（修改了外部状态）。
- 认为函数返回新对象就一定是纯函数（如内部调用了 `Date.now()`）。

**延伸追问**：
- `Math.random` 包一层 `const f = seed => ...` 后能变成纯函数吗？（伪随机数发生器思想）
- React 的函数组件为什么要求 render 是纯函数？

**相关题目**：
- [FB-01-CD-A-006 实现函数柯里化和函数组合](#FB-01-CD-A-006)

**参考资源**：
- [MDN - JavaScript 指南：函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions)

**口头回答版**：
> 纯函数有两个条件：相同输入永远得到相同输出，并且没有副作用——不改外部变量、不改参数、不发请求。引用透明指的是函数调用可以直接被它的结果替换而不影响程序行为，所以纯函数可以被安全地缓存、测试和组合。像修改入参数组、依赖外部变量、用 Math.random，这些都不是纯函数。

---

<a id="FB-01-CO-A-902"></a>
### FB-01-CO-A-902：为什么函数式编程强调不可变数据？JavaScript 中有哪些实现不可变的方式？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：函数式编程、不可变数据、Object.freeze、Immer、结构共享
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释不可变数据（Immutability）的价值，并比较 `Object.freeze`、展开运算符浅拷贝、Immer 三种实现方式的原理与局限。

**参考答案**：

不可变数据的价值：

1. **可预测**：数据创建后不会被改，排查 bug 时不需要追踪"谁在哪里改了它"。
2. **廉价的变更检测**：引用不等即内容可能变化，React/Redux 靠浅比较（`===`）做渲染优化，前提是数据不可变。
3. **安全共享与并发**：多处持有同一引用无需担心被改写。
4. **支持时间旅行 / 撤销重做**：保留历史版本只需保留引用。

实现方式对比：

| 方式 | 原理 | 局限 |
|------|------|------|
| `{ ...obj }` / `arr.slice()` | 浅拷贝后修改副本 | 只保护第一层，嵌套对象仍共享引用 |
| `Object.freeze(obj)` | 禁止对对象本身的增删改 | **浅冻结**，嵌套对象仍可改；静默失败（严格模式才抛错） |
| Immer | 基于 Proxy 拦截草稿（draft）的修改，产出新对象并做**结构共享** | 引入库；冻结产出对象后调试需注意 |

结构共享（Structural Sharing）：Immer 等库只复制被修改路径上的节点，未修改的子树继续共享引用，兼顾不可变与内存/性能成本。

```js
import { produce } from 'immer';
const next = produce(state, draft => {
  draft.list[0].done = true; // 看似可变写法，产出全新 state
});
// state.list[1] 与 next.list[1] 是同一引用（结构共享）
```

**评分维度**：
- 价值阐述（35%）：至少说出浅比较优化和可预测性
- 三种方式差异（40%）：能指出 freeze 是浅冻结、浅拷贝只保护第一层、Immer 用 Proxy + 结构共享
- 结构共享理解（25%）：能解释为什么 Immer 不用全量深拷贝

**常见错误**：
- 认为 `Object.freeze` 是深冻结（实际只冻结第一层，需要递归 freeze 才深冻结）。
- 用 `{ ...state, list: state.list }` 更新后声称"状态变了"，但嵌套数组引用没变，导致 React 浅比较漏掉更新。
- 认为不可变数据等于每次全量深拷贝，忽略了结构共享的存在。

**延伸追问**：
- 如何手写一个深冻结 `deepFreeze`？
- Redux 的 reducer 为什么必须返回新引用而不是原地修改？

**相关题目**：
- [FB-01-CO-B-008 什么是深拷贝和浅拷贝](#FB-01-CO-B-008)
- [FB-01-CD-A-002 手写一个深拷贝函数](#FB-01-CD-A-002)

**参考资源**：
- [Immer 官方文档](https://immerjs.github.io/immer/)
- [MDN - Object.freeze](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)

**口头回答版**：
> 不可变数据让变化可预测，还能用引用比较做廉价变更检测，这是 React 浅比较优化的前提。实现上：展开运算符是浅拷贝只保护第一层；Object.freeze 是浅冻结，嵌套对象照样能改；Immer 用 Proxy 拦截草稿修改，产出新对象并做结构共享，只复制被修改的路径，其余子树共享引用。

---

<a id="FB-01-CA-A-903"></a>
### FB-01-CA-A-903：下面代码的输出是什么？这段代码在函数式编程视角下有什么问题？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：函数式编程、副作用、map、纯函数
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const counters = { total: 0 };
const nums = [1, 2, 3, 4];

const doubled = nums.map(n => {
  counters.total += n;
  return n * 2;
});

console.log(doubled);
console.log(counters.total);

const again = nums.map(n => n * 2);
console.log(again === doubled);
console.log(counters.total);
```

请说出四行输出，并从纯函数角度分析这段代码的隐患。

**参考答案**：

输出：

```
[2, 4, 6, 8]
10
false
10
```

逐行解释：

1. `doubled` 是 `[2, 4, 6, 8]`；同时回调里的 `counters.total += n` 是副作用，执行后 `total` 为 `1+2+3+4 = 10`。
2. `again === doubled` 为 `false`：`map` 每次返回**新数组**，引用不同。
3. 第二次 `map` 的回调是纯净的，不再修改 `counters`，所以 `total` 仍是 `10`。

函数式视角的隐患：

- 第一个回调不是纯函数：它在映射过程中偷偷累加外部状态，**返回值不再是行为的完整描述**。如果同一个回调被执行两次（例如 React StrictMode 的双调用、并发重试），`total` 会变成 `20`，结果取决于"被执行了几次"这种不可控因素。
- 正确做法：累加用 `reduce` 显式表达——`nums.reduce((s, n) => s + n, 0)`，让"求和"成为返回值而不是副作用。
- 延伸规则：`map` 的回调应保持纯净，只做"元素 → 新元素"的转换；需要汇总用 `reduce`，需要遍历副作用用 `forEach`（并明确接受其不纯）。

**评分维度**：
- 输出全部正确（40%）：尤其是 `false`（map 返回新数组）
- 副作用识别（35%）：能指出回调不纯、重复执行会导致 total 翻倍
- 改进方案（25%）：能给出 reduce 替代写法

**常见错误**：
- 认为 `again === doubled` 为 true（内容相同但引用不同）。
- 知道有副作用但说不清危害场景（StrictMode 双调用、重试、并发）。
- 把"修复"写成在 map 里先 `counters.total = 0` 重置，治标不治本。

**延伸追问**：
- `forEach` 和 `map` 在语义上的区别是什么？什么时候允许副作用？
- 如果这段代码在 React 组件渲染函数里执行，会发生什么？

**相关题目**：
- [FB-01-CO-B-006 `map`、`filter`、`reduce` 的区别](#FB-01-CO-B-006)

**参考资源**：
- [MDN - Array.prototype.map](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/map)

**口头回答版**：
> 输出是 [2,4,6,8]、10、false、10。false 是因为 map 每次返回新数组。问题在于第一个回调有副作用，偷偷改了外部 counters，结果依赖执行次数——比如 React StrictMode 双调用就会让 total 翻倍。求和应该用 reduce 显式表达成返回值，map 的回调保持纯净。

---

<a id="FB-01-CO-A-904"></a>
### FB-01-CO-A-904：高阶函数、柯里化和部分应用（Partial Application）有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：函数式编程、高阶函数、柯里化、部分应用
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请分别解释高阶函数（Higher-Order Function）、柯里化（Currying）和部分应用（Partial Application）的概念，并用代码说明柯里化与部分应用的差异。

**参考答案**：

- **高阶函数**：满足以下任一条件的函数——接收函数作为参数（如 `map`、`addEventListener` 的回调参数），或返回一个函数（如 `debounce`、中间件工厂）。柯里化和部分应用都是高阶函数的具体形态。
- **柯里化**：把一个 n 元函数转换成**一串固定的一元函数调用链**，每次只收一个参数，收齐 n 个才执行原函数。
- **部分应用**：固定函数的**前几个参数**，返回一个接收剩余参数的新函数；一次可以固定多个，参数个数不限定为 1。

```js
const add = (a, b, c) => a + b + c;

// 柯里化：add(1)(2)(3)，每次恰好一个参数
const curryAdd = a => b => c => a + b + c;
curryAdd(1)(2)(3); // 6

// 部分应用：bind 固定第一个参数，一次可以固定多个
const add5 = add.bind(null, 5);   // 固定 a=5，剩余 (b, c)
add5(2, 3);                       // 10
add.bind(null, 1, 2)(3);          // 6，一次固定两个也行
```

关键区别：柯里化强制 `f(a)(b)(c)` 的调用形态，链长等于参数个数；部分应用只产生**一次**参数预填充，返回的函数仍可收多个参数。`Function.prototype.bind` 就是原生的部分应用工具。

**评分维度**：
- 高阶函数定义（25%）：接收函数或返回函数
- 柯里化 vs 部分应用区分（50%）：一元调用链 vs 一次性固定部分参数
- 能写出正确示例（25%）：尤其 bind 即部分应用

**常见错误**：
- 把柯里化和部分应用混为一谈，认为"预先传几个参数"就叫柯里化。
- 认为 `add.bind(null, 1)(2, 3)` 这种链式调用就是柯里化的定义形态。
- 把高阶函数理解成"嵌套函数"，漏掉"接收函数参数"这一支。

**延伸追问**：
- 手写 `curry` 时如何根据 `fn.length` 判断参数收齐？`fn.length` 对剩余参数和默认参数的行为是什么？
- 柯里化在 Redux 中间件（`store => next => action => ...`）里起到了什么作用？

**相关题目**：
- [FB-01-CD-A-006 实现函数柯里化（curry）和函数组合（compose）](#FB-01-CD-A-006)
- [FB-01-CD-A-008 什么是函数柯里化？手写实现](#FB-01-CD-A-008)

**参考资源**：
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> 高阶函数是接收函数作参数或返回函数的函数，柯里化和部分应用都是它的具体形态。柯里化把 n 元函数拆成一串一元调用链，add(1)(2)(3)；部分应用是一次性固定前几个参数、返回收剩余参数的新函数，bind 就是原生实现。区别是柯里化强制一元链式调用，部分应用只做一次参数预填充。

---

<a id="FB-01-PE-A-905"></a>
### FB-01-PE-A-905：函数记忆化（Memoize）在什么场景能提升性能？什么场景反而更慢？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：函数式编程、memoize、缓存、性能优化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请分析 memoize 的适用前提与性能陷阱，并实现一个支持缓存容量上限的 `memoize` 函数。

**参考答案**：

memoize 有效的前提：

1. 函数是**纯函数**（否则缓存结果会过期甚至错误）。
2. 计算成本明显高于缓存查找成本（如递归斐波那契、复杂格式化、深对象 diff）。
3. 调用具有**重复性**（命中率足够高），参数空间不会无限膨胀。

反而更慢或更糟的场景：

- **计算本身很便宜**：如 `a + b`，缓存 key 的序列化（尤其对象参数要 `JSON.stringify`）比计算还贵。
- **命中率极低**：每次参数都不同，纯浪费内存和 key 计算。
- **缓存无淘汰**：参数空间无界时缓存无限增长，造成内存泄漏。
- **缓存结果可被调用方修改**：缓存的是引用类型，调用方改了返回值会污染后续所有命中。

带容量上限（LRU 语义，利用 Map 有序性）的实现：

```js
function memoize(fn, { maxSize = 100, keyFn = (...args) => JSON.stringify(args) } = {}) {
  const cache = new Map();
  return function (...args) {
    const key = keyFn(...args);
    if (cache.has(key)) {
      const value = cache.get(key);
      cache.delete(key);      // 提到最新位置
      cache.set(key, value);
      return value;
    }
    const value = fn.apply(this, args);
    if (cache.size >= maxSize) {
      cache.delete(cache.keys().next().value); // 淘汰最久未用
    }
    cache.set(key, value);
    return value;
  };
}
```

注意 `keyFn` 默认用 `JSON.stringify`，对含 `undefined`、函数、循环引用的参数不可靠，复杂参数应传入自定义 keyFn。

**评分维度**：
- 适用前提（35%）：纯函数 + 计算昂贵 + 有重复调用
- 陷阱分析（35%）：至少说出 key 序列化开销、无淘汰导致内存膨胀中的两个
- 实现质量（30%）：容量淘汰正确、key 策略可配置

**常见错误**：
- 默认 `args[0]` 当 key，多参数函数互相覆盖缓存。
- 缓存只增不删，长会话页面内存持续上涨。
- 把返回值是 Promise 的函数直接 memoize，不缓存 rejected 状态也不区分 pending，导致重复请求或错误被永久缓存。

**延伸追问**：
- 如何给缓存项加 TTL？
- React 的 `useMemo` / `memo` 和这里的 memoize 有什么异同？

**相关题目**：
- [FB-01-CD-P-002 手写一个 LRU Cache](#FB-01-CD-P-002)
- [FB-01-CO-A-902 为什么强调不可变数据](#FB-01-CO-A-902)

**参考资源**：
- [MDN - Map](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map)

**口头回答版**：
> memoize 只对纯函数、计算昂贵、调用有重复的场景有效。反例：计算比 key 序列化还便宜、命中率低、缓存无上限导致内存膨胀。实现上我用 Map 做带 LRU 淘汰的缓存，超容量删掉最久未用的键，key 默认 JSON.stringify 但要允许自定义，因为对象参数 stringify 有很多坑。

---

<a id="FB-01-CA-A-906"></a>
### FB-01-CA-A-906：下面 Promise 链的输出是什么？`catch` 的位置如何影响链的行为？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：错误处理、Promise、catch、链式调用
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
Promise.resolve('start')
  .then(v => {
    console.log('then1', v);
    throw new Error('boom');
  })
  .then(v => console.log('then2', v))
  .catch(err => {
    console.log('catch1', err.message);
    return 'recovered';
  })
  .then(v => console.log('then3', v))
  .catch(() => console.log('catch2'));
```

请说出完整输出顺序，并解释错误是如何在链中传播和被"恢复"的。

**参考答案**：

输出：

```
then1 start
catch1 boom
then3 recovered
```

传播机制：

1. `then1` 打印 `start` 后 `throw`，当前 Promise 变为 rejected。
2. 错误**沿链向下跳过所有只带 onFulfilled 的 `then`**（`then2` 被跳过），直到遇到最近的 `catch`。
3. `catch1` 打印 `boom`，并 `return 'recovered'`。catch 回调的返回值会让链**恢复为 fulfilled**，后续 `then3` 拿到 `'recovered'` 继续执行。
4. 链已成功恢复，`catch2` 不会执行。

关键规则：

- `.then(f, r)` 第二个参数只处理**当前这一步之前**的拒绝，不会捕获 `f` 自身抛出的错误；而 `.catch()` 挂在链尾可以捕获整条链上游的任何错误。
- `catch` 里再 `throw`（或返回 rejected Promise）会重新把链置为 rejected，交给更下游的 catch。
- 若整条链没有任何 catch，最终产生 `unhandledrejection`。

**评分维度**：
- 输出顺序正确（40%）：特别是 `then2` 被跳过、`then3` 收到 recovered
- 传播机制解释（35%）：跳过无 onRejected 的 then、catch 返回值恢复链
- 边界规则（25%）：能说出 then 第二参数与链尾 catch 的差异

**常见错误**：
- 认为 `then2` 会收到 `undefined` 并打印（实际被直接跳过）。
- 认为 `catch1` 执行后链就终止了（实际 return 普通值会恢复链）。
- 认为 `.then(f, r)` 里的 `r` 能捕获 `f` 抛的错误（不能，只能捕获上游的拒绝）。

**延伸追问**：
- 如果想让错误既被记录又继续向下传播，应该怎么写？
- `finally` 在链中的位置会影响返回值吗？

**相关题目**：
- [FB-01-CO-A-001 解释 Promise 的链式调用原理](#FB-01-CO-A-001)
- [FB-01-CA-P-002 `catch` 能否捕获到错误](#FB-01-CA-P-002)

**参考资源**：
- [MDN - Promise.prototype.catch](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch)

**口头回答版**：
> 输出是 then1 start、catch1 boom、then3 recovered。throw 之后链变成 rejected，错误跳过所有没有 onRejected 的 then，被最近的 catch 接住；catch 里 return 一个普通值会让链恢复成 fulfilled，所以 then3 继续执行，catch2 不触发。注意 then 的第二个参数只处理上游拒绝，捕获不了它自己回调里抛的错。

---

<a id="FB-01-CA-A-907"></a>
### FB-01-CA-A-907：下面自定义错误类的代码输出是什么？`instanceof` 判断链如何工作？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：错误处理、自定义错误、instanceof、原型链
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.name = 'HttpError';
    this.status = status;
  }
}

class NotFoundError extends HttpError {
  constructor(message) {
    super(404, message);
    this.name = 'NotFoundError';
  }
}

const err = new NotFoundError('user missing');

console.log(err instanceof NotFoundError);
console.log(err instanceof HttpError);
console.log(err instanceof Error);
console.log(err.name, err.status, err.message);
console.log(typeof err.stack);
```

请说出每行输出，并说明这样设计错误类层级的好处。

**参考答案**：

输出：

```
true
true
true
NotFoundError 404 user missing
string
```

解释：

- `extends` 建立的原型链为 `err → NotFoundError.prototype → HttpError.prototype → Error.prototype`，所以三级 `instanceof` 全部为 `true`。
- `name` 在构造函数里显式覆盖为 `'NotFoundError'`；`status` 由 `HttpError` 的构造函数写入；`message` 由 `super(message)` 传给 `Error`。
- `Error` 构造时会捕获当前调用栈，`stack` 是字符串。

这样分层的好处：上层 `catch` 可以按层级做不同处理——`instanceof NotFoundError` 走 404 提示，`instanceof HttpError` 走通用网络错误兜底，其余未知错误上报。这比用字符串比较 `err.message` 健壮得多。

注意一个工程坑：TypeScript/Babel 把 `class X extends Error` 转译到 ES5 时，原型链会被打断（`instanceof` 失效），需要在构造函数里加 `Object.setPrototypeOf(this, new.target.prototype)` 修复，或把编译目标设为 ES2015+。

**评分维度**：
- 输出正确（40%）：三级 instanceof 全 true、name 被覆盖
- 原型链解释（30%）：能说清 extends 建立的链式关系
- 工程认知（30%）：能说出分层 catch 的用法或 ES5 转译坑

**常见错误**：
- 忘记设置 `this.name`，导致 `err.name` 输出 `'Error'` 而非子类名。
- 认为 `err instanceof Error` 是 false（子类实例沿原型链属于所有父类）。
- 在 ES5 转译环境里断言 `instanceof` 永远可靠，掉进补偿缺失的坑。

**延伸追问**：
- `Error.captureStackTrace` 是什么？在什么环境可用？
- 如何把 HTTP 状态码、业务错误码、原始错误（cause）统一塞进一个错误对象？

**相关题目**：
- [FB-01-SC-P-001 什么是 Error Cause？如何构建分层的错误处理体系](#FB-01-SC-P-001)
- [FB-01-CO-A-006 ES6 `class` 继承的原理](#FB-01-CO-A-006)

**参考资源**：
- [MDN - Error](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error)

**口头回答版**：
> 输出是三个 true，然后 name 是 NotFoundError、status 404、message user missing，stack 是字符串。extends 建立的原型链让 instanceof 三级都成立，这样上层 catch 可以按错误层级分类处理。工程上有个坑：class extends Error 转译到 ES5 会断原型链，需要 Object.setPrototypeOf 修复。

---

<a id="FB-01-SC-A-908"></a>
### FB-01-SC-A-908：设计一个文件批量上传功能的错误处理与重试策略。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：错误处理、重试、指数退避、并发控制、AggregateError
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
实现一个批量上传 50 张图片的功能。要求：网络错误自动重试、参数错误不重试、单张失败不影响其他、全部结束后给出成功/失败汇总、同时上传不超过 3 个。请给出设计思路和关键代码骨架。

**参考答案**：

设计要点：

1. **错误分类先行**：把错误分成"可重试"（网络中断、超时、5xx、429 限流）和"不可重试"（4xx 参数错误、文件过大、鉴权失败）。可重试错误才进入重试逻辑，否则立即标记失败，避免无效重试打满配额。
2. **重试策略**：指数退避 + 随机抖动（`delay = base * 2^attempt + random jitter`），设置最大次数（如 3 次），防止惊群效应同时重试。
3. **独立任务、独立结果**：每个文件是独立任务，用 `Promise.allSettled` 语义收集，单任务失败不中断整体。
4. **并发控制**：限制同时 3 个（复用并发控制器模式）。
5. **汇总**：结束后返回 `{ succeeded: [...], failed: [{ file, reason, retried }] }`，失败列表里保留每个文件的错误原因和重试次数，供 UI 展示"重试失败项"。

代码骨架：

```js
async function uploadWithRetry(file, maxRetry = 3) {
  let retried = 0;
  while (true) {
    try {
      return await upload(file);
    } catch (err) {
      const retryable = err.name === 'NetworkError' || err.status >= 500 || err.status === 429;
      if (!retryable || retried >= maxRetry) {
        throw Object.assign(err, { retried });
      }
      const delay = 300 * 2 ** retried++ + Math.random() * 200; // 指数退避 + 抖动
      await new Promise(r => setTimeout(r, delay));
    }
  }
}

async function uploadAll(files, limit = 3) {
  const queue = [...files];
  const settled = new Array(files.length);

  async function worker() {
    while (queue.length) {
      const file = queue.shift();
      const i = files.indexOf(file);
      try {
        settled[i] = { status: 'fulfilled', value: await uploadWithRetry(file) };
      } catch (reason) {
        settled[i] = { status: 'rejected', reason }; // 单个失败不影响整体
      }
    }
  }

  await Promise.all(Array.from({ length: limit }, worker)); // 并发上限 3
  return {
    succeeded: settled.filter(r => r.status === 'fulfilled').map(r => r.value),
    failed: settled.filter(r => r.status === 'rejected')
      .map(r => ({ reason: r.reason.message, retried: r.reason.retried })),
  };
}
```

**评分维度**：
- 错误分类（30%）：能区分可重试与不可重试错误
- 退避策略（25%）：指数退避 + 抖动 + 最大次数
- 整体编排（25%）：单失败不影响整体、allSettled 汇总、并发受限
- 结果可观测（20%）：失败项携带原因与重试次数，支持"仅重传失败项"

**常见错误**：
- 用 `Promise.all` 编排，第一张失败整个批量直接 reject，丢失其余结果。
- 所有错误无差别重试，把 413（文件过大）这种必败请求也重试 3 次。
- 固定间隔重试且无抖动，服务端恢复瞬间被全部客户端同时打满。
- 重试时没有保留原始错误上下文，汇总时只剩最后一次的 timeout，定位不到根因。

**延伸追问**：
- 如果用户在上传中途切走页面，如何支持断点续传或任务恢复？
- 重试期间如何让用户感知进度与失败原因？

**相关题目**：
- [FB-01-CD-A-005 手写一个异步任务并发控制器](#FB-01-CD-A-005)
- [FB-01-CD-A-010 手写 Promise.any（AggregateError 用法）](#FB-01-CD-A-010)

**参考资源**：
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

**口头回答版**：
> 核心是先把错误分类：网络错误、5xx、429 可重试，4xx 直接失败。重试用指数退避加随机抖动，最多 3 次。每个文件是独立任务，用并发限制 3 个的控制器加 allSettled 语义执行，单张失败不影响整体。最后汇总出成功列表和带原因、重试次数的失败列表，方便 UI 做"仅重传失败项"。

---
<a id="FB-01-CA-B-909"></a>
### FB-01-CA-B-909：下面代码的输出是什么？为什么 `try/catch` 捕获不到这两个错误？

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：错误处理、try/catch、异步异常、Promise
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
try {
  setTimeout(() => {
    throw new Error('async boom');
  }, 0);
} catch (e) {
  console.log('caught1:', e.message);
}

try {
  Promise.reject(new Error('promise boom'));
} catch (e) {
  console.log('caught2:', e.message);
}

console.log('done');
```

请说出输出，并解释原因。

**参考答案**：

输出：

```
done
Uncaught Error: async boom
Uncaught (in promise) Error: promise boom
```

两个 `catch` 都**不会**执行，原因相同：`try/catch` 只能捕获**同一个执行栈（同一次同步执行）内**抛出的异常。

- `setTimeout` 的回调在将来的宏任务里由事件循环重新入栈执行，抛出时外层的 `try` 栈帧早已销毁，错误直接冒泡到全局，触发 `window.onerror`。
- `Promise.reject` 只是把 Promise 置为 rejected，并没有同步抛出；拒绝需要通过 `.catch()` 或 `await` + `try/catch` 来消费，否则触发 `unhandledrejection`。

修复方式：

```js
// 方式 1：把 try/catch 放进回调内部
setTimeout(() => {
  try {
    throw new Error('async boom');
  } catch (e) {
    console.log('caught1:', e.message);
  }
}, 0);

// 方式 2：Promise 链尾挂 catch，或 async 函数中 await + try/catch
Promise.reject(new Error('promise boom')).catch(e => console.log('caught2:', e.message));
```

全局兜底：浏览器用 `window.addEventListener('error')` 和 `window.addEventListener('unhandledrejection')`，这也是错误监控 SDK 的采集入口。

**评分维度**：
- 输出正确（40%）：知道两个 catch 都不执行、done 先打印
- 原因解释（40%）：能说清"try/catch 只捕获同步栈"这一核心
- 修复方案（20%）：至少给出一种正确写法

**常见错误**：
- 认为 `Promise.reject` 会被外层 `try/catch` 捕获（它根本没有同步抛出）。
- 认为 `setTimeout` 的报错能被捕获，因为它"写在 try 里面"（词法位置不等于执行栈）。
- 修复时把 `setTimeout` 整个去掉换成同步调用，改变了业务语义。

**延伸追问**：
- `async` 函数里 `await` 一个 rejected Promise，外层 `try/catch` 能捕获吗？为什么这次可以？
- `unhandledrejection` 事件能拿到什么信息？生产环境如何利用它？

**相关题目**：
- [FB-01-CO-B-015 JavaScript 中如何捕获和处理异常](#FB-01-CO-B-015)
- [FB-01-SD-R-003 如何设计一个前端错误监控 SDK](#FB-01-SD-R-003)

**参考资源**：
- [MDN - try...catch](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch)
- [MDN - unhandledrejection](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/unhandledrejection_event)

**口头回答版**：
> 输出是先打 done，然后两个错误都变成未捕获异常，catch 都不执行。因为 try/catch 只能捕获同一次同步执行栈里的异常：setTimeout 回调在下一轮宏任务重新入栈，外层 try 早没了；Promise.reject 只是标记拒绝，要 catch 或 await 消费。修复就是把 try 放进回调内部，或给 Promise 挂 .catch，全局兜底用 error 和 unhandledrejection 事件。

---

<a id="FB-01-CO-B-910"></a>
### FB-01-CO-B-910：`throw` 可以抛出任意值吗？为什么应该抛 `Error` 对象而不是字符串？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：错误处理、throw、Error、最佳实践
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
JavaScript 中 `throw` 能抛什么值？为什么业界约定应该抛 `Error` 实例而不是 `'error msg'` 这样的字符串？

**参考答案**：

`throw` 可以抛出**任意值**：字符串、数字、对象、`null` 甚至 `undefined` 都是合法的。

```js
throw 'oops';          // 合法
throw { code: 500 };   // 合法
throw null;            // 合法
```

但应该始终抛 `Error`（或其子类）实例，原因：

1. **调用栈信息**：`Error` 在构造时自动捕获 `stack`，包含文件名、行号、调用链；字符串没有任何定位信息，线上排查基本无从下手。
2. **可分类**：`instanceof` 可以区分错误类型（`TypeError`、自定义业务错误），字符串只能靠脆弱的 `message` 字符串比较。
3. **统一的消费约定**：`catch` 处期望 `err.message` / `err.name` / `err.stack`，抛字符串的代码会让下游 `e.message` 变成 `undefined`，错误监控 SDK 也无法正常聚合。
4. **框架与工具链的默契**：Sentry、浏览器 DevTools、Node 的 `--trace-uncaught` 都围绕 `Error` 设计。

```js
// 推荐
throw new TypeError('id must be a number');

// catch 处
} catch (err) {
  if (err instanceof TypeError) { /* 参数问题 */ }
  console.error(err.stack); // 有完整调用栈
}
```

**评分维度**：
- 语法认知（25%）：知道 throw 可抛任意值
- stack 价值（40%）：能说出 Error 自带调用栈、字符串没有
- 工程约定（35%）：提到 instanceof 分类或监控聚合的一致性

**常见错误**：
- 认为 `throw` 只能抛 `Error`（语法上任意值都行）。
- 在 catch 里用 `typeof err === 'string'` 做分支，把类型判断变成了字符串约定。
- 捕获后重新抛时 `throw err.message`，把 Error 降级成字符串，丢掉 stack。

**延伸追问**：
- 如何给 Error 附加业务错误码而不破坏 `instanceof` 判断？
- `Promise.reject('msg')` 和 `Promise.reject(new Error('msg'))` 在监控平台上表现有何差异？

**相关题目**：
- [FB-01-CA-A-907 自定义错误类与 instanceof 判断链](#FB-01-CA-A-907)
- [FB-01-CO-B-015 JavaScript 中如何捕获和处理异常](#FB-01-CO-B-015)

**参考资源**：
- [MDN - throw](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/throw)
- [MDN - Error](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error)

**口头回答版**：
> throw 语法上可以抛任意值，包括字符串和 null，但应该始终抛 Error 实例：Error 构造时自动记录 stack 调用栈，字符串没有定位信息；Error 支持 instanceof 分类；下游和监控 SDK 都按 err.message、err.name、err.stack 的统一约定消费，抛字符串会让这些全部失效。

---

<a id="FB-01-CO-B-911"></a>
### FB-01-CO-B-911：JavaScript 中的栈内存和堆内存分别存什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：内存管理、栈、堆、垃圾回收
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请从内存布局角度解释 JavaScript 中栈（Stack）和堆（Heap）的分工，以及函数调用、闭包与它们的关系。

**参考答案**：

概念分工：

- **栈**：函数调用栈（Call Stack），每个栈帧保存函数的局部变量、参数、返回地址。原始值（number、string、boolean 等）和**引用（指向堆对象的指针）**通常放在栈帧里。栈分配/释放极快（只移动栈指针），空间小（约 1MB 量级，超出即 `RangeError: Maximum call stack size exceeded`）。
- **堆**：一大片非结构化内存，存放对象、数组、函数、闭包环境等。分配慢、空间大，回收完全交给 GC（标记清除等可达性分析）。

```js
function greet(name) {        // name（原始值）在栈帧
  const user = { name };      // user 的引用在栈帧，对象本体在堆
  return user.name;
}
```

与闭包的关系：普通函数的局部变量随栈帧销毁即消失；但如果变量被闭包捕获，引擎会把它**提升到堆上的上下文对象（context）**中，栈帧销毁后闭包仍能访问。这也是闭包可能延长内存生命周期的原因。

纠偏一个流行说法：「原始类型一定在栈上」只是常见实现的直觉描述，并非规范要求——被闭包捕获的数字同样会进堆。面试中更准确的说法是：**栈管执行上下文和调用，堆管动态分配的对象，由 GC 按可达性回收**。

**评分维度**：
- 分工准确（40%）：栈存调用帧与引用、堆存对象本体
- 调用与回收（30%）：栈自动伸缩、堆靠 GC 可达性回收
- 闭包与堆（30%）：能说出闭包变量被提升到堆上

**常见错误**：
- 把「原始类型在栈、引用类型在堆」当成规范铁律，解释不了闭包捕获原始值的情况。
- 认为栈溢出是内存泄漏导致的（实际是调用深度超过栈容量）。
- 认为堆内存会随函数返回自动释放（堆对象要等 GC 判定不可达才回收）。

**延伸追问**：
- 为什么递归太深会栈溢出？有什么改写手段？
- V8 的新生代/老生代都属于堆吗？

**相关题目**：
- [FB-01-CO-P-001 解释 V8 的垃圾回收机制](#FB-01-CO-P-001)
- [FB-01-CO-A-014 什么是尾调用优化](#FB-01-CO-A-014)

**参考资源**：
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 栈是函数调用栈，存局部变量、参数和指向堆对象的引用，分配释放就是移动栈指针，很快但容量小，递归太深就栈溢出。堆存对象本体，由 GC 按可达性回收。关键细节是：被闭包捕获的变量会被提升到堆上的 context 对象，所以"原始值一定在栈"只是直觉说法，不是规范。

---

<a id="FB-01-CO-A-912"></a>
### FB-01-CO-A-912：标记清除和引用计数两种 GC 算法有什么区别？为什么循环引用是引用计数的死穴？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：内存管理、垃圾回收、标记清除、引用计数、循环引用
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比标记清除（Mark-Sweep）和引用计数（Reference Counting）的工作原理，解释为什么引用计数处理不了循环引用，以及现代引擎的选择。

**参考答案**：

**引用计数**：每个对象维护"被引用次数"，引用增加 +1、断开 -1，归零立即回收。优点是**回收即时**（对象一死立刻释放）、停顿时间短；缺点：

1. 无法处理循环引用——
   ```js
   function cycle() {
     const a = {};
     const b = {};
     a.ref = b;
     b.ref = a;
   }
   cycle(); // 函数返回后 a、b 互相持有，计数都是 1，永远回不了零
   ```
   两个对象彼此引用，外部已无法访问，但计数均不为 0，内存泄漏。早期 IE 的 DOM/COM 对象用引用计数，`dom.a = obj; obj.b = dom;` 这种 JS 与 DOM 交叉循环引用会泄漏整个 DOM 树。

2. 每次赋值都要维护计数，有额外运行时开销。

**标记清除**：周期性从**根**（全局对象、当前调用栈）出发遍历，标记所有可达对象，未标记的即垃圾，统一清除。它判定的是**可达性**而非引用次数，循环引用的小团体只要从根不可达就整体回收，天然免疫上述问题。缺点是有 STW（Stop-The-World）停顿，需要增量标记、并发标记等优化摊薄。

现代引擎的选择：V8、SpiderMonkey、JavaScriptCore 全部以标记清除系算法为主体（V8 用分代 + 增量 + 并发标记）。引用计数在 JS 引擎中基本只作为特定子系统（如早期 COM 互操作）存在。

**评分维度**：
- 两算法原理（35%）：计数 vs 可达性遍历
- 循环引用分析（35%）：能用代码说明计数不归零、标记清除为何免疫
- 工程权衡（30%）：即时回收 vs STW 停顿、现代引擎的实际选择

**常见错误**：
- 认为「JS 的垃圾回收就是引用计数」（主流引擎以标记清除为主体）。
- 认为循环引用在现代浏览器里依然会泄漏（纯 JS 对象不会，能被标记清除回收）。
- 解释 IE 泄漏时归因于「闭包」而说不清是 JS 对象与 COM 对象的交叉引用 + 引用计数组合导致。

**延伸追问**：
- 标记清除会产生内存碎片，V8 如何应对？（Mark-Compact 整理）
- WeakMap 的弱引用在这两种算法视角下分别意味着什么？

**相关题目**：
- [FB-01-CO-P-001 解释 V8 的垃圾回收机制](#FB-01-CO-P-001)
- [FB-01-CO-B-019 Set、Map、WeakMap、WeakSet 在垃圾回收上的差异](#FB-01-CO-B-019)

**参考资源**：
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)
- [V8 博客 - Trash talk: the Orinoco garbage collector](https://v8.dev/blog/trash-talk)

**口头回答版**：
> 引用计数按被引用次数归零即回收，即时但处理不了循环引用——两个对象互相引用，外部已经访问不到，计数却不为零。早期 IE 的 DOM 交叉引用就这么泄漏的。标记清除从根出发做可达性遍历，循环引用的小团体只要从根不可达就整体回收，代价是有 STW 停顿，所以现代引擎都基于标记清除，再做分代、增量、并发优化。

---

<a id="FB-01-CA-A-913"></a>
### FB-01-CA-A-913：找出下面代码中的内存泄漏点，并给出修复方案。

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：内存管理、内存泄漏、闭包、定时器
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
const history = [];

function createTracker(el) {
  const bigSnapshot = new Array(100000).fill(el.innerHTML);

  const timer = setInterval(() => {
    history.push({
      time: Date.now(),
      html: bigSnapshot[0],
    });
  }, 1000);

  el.addEventListener('click', () => {
    console.log('snapshot size:', bigSnapshot.length);
  });

  return {
    stop() {
      clearInterval(timer);
    },
  };
}
```

这段代码被反复调用后内存持续上涨。请指出所有泄漏点并修复。

**参考答案**：

泄漏点共 3 处：

1. **`history` 数组无界增长**：每秒 push 一条记录且从不清理，是模块级强引用，GC 永远不会回收。
2. **`bigSnapshot` 被闭包长期持有**：10 万元素的数组被 `setInterval` 回调和 `click` 回调两个闭包捕获。即使 `el` 从 DOM 树移除，只要 timer 还在跑、事件监听还在，这 10 万元素就一直活着。
3. **`click` 监听器与 timer 的生命周期不对称**：如果只调用了 `stop()`（清了 timer），`addEventListener` 依然挂在 `el` 上；反过来如果 `el` 被移除但忘了 `stop()`，timer 会永远运行。两边都要清理。

修复：

```js
const history = [];
const MAX_HISTORY = 100;

function createTracker(el) {
  const snapshotSize = el.innerHTML.length; // 只存需要的标量，别囤整个快照

  const onClick = () => console.log('snapshot size:', snapshotSize);

  const timer = setInterval(() => {
    history.push({ time: Date.now(), size: snapshotSize });
    if (history.length > MAX_HISTORY) history.shift(); // 有界
  }, 1000);

  el.addEventListener('click', onClick);

  return {
    dispose() {
      clearInterval(timer);
      el.removeEventListener('click', onClick); // 对称清理
      history.length = 0;
    },
  };
}
```

原则：**只捕获真正需要的数据**（标量而非大对象）、**缓存必须有界**、**资源申请与释放成对出现**（add 必有 remove，set 必有 clear），并把清理收口到一个 `dispose` 方法里供组件卸载时调用。

**评分维度**：
- 泄漏点识别（40%）：三个点至少找出两个
- 闭包理解（30%）：能说清 bigSnapshot 为何因闭包常驻
- 修复完整性（30%）：有界缓存、监听器与 timer 对称清理、收口到 dispose

**常见错误**：
- 只看出 `history` 无限 push，漏掉闭包持有大数组这个更隐蔽的点。
- 修复时把 `bigSnapshot` 换成局部变量后仍在闭包里引用整个数组（没理解"捕获即持有"）。
- 清理时只 `clearInterval` 忘记 `removeEventListener`（或反之），生命周期不对称。

**延伸追问**：
- 用 Chrome DevTools 的 Heap Snapshot 如何验证修复前后 `bigSnapshot` 是否被回收？
- 如果改用 `WeakRef` 持有 `el`，能解决哪部分问题？又有什么风险？

**相关题目**：
- [FB-01-CO-P-005 JavaScript 中常见的内存泄漏场景有哪些](#FB-01-CO-P-005)
- [FB-01-CO-B-003 解释一下闭包](#FB-01-CO-B-003)

**参考资源**：
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 三个泄漏点：history 无界增长；bigSnapshot 十万级数组被定时器和 click 两个闭包长期持有；监听器和定时器生命周期不对称，只清一边另一边还挂着。修复就是只捕获需要的标量、缓存加上限、add 配 remove 收口到一个 dispose 方法，组件卸载时统一调用。

---

<a id="FB-01-PE-A-914"></a>
### FB-01-PE-A-914：用 Chrome DevTools 定位内存泄漏的完整操作流程是什么？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：内存管理、DevTools、Heap Snapshot、内存泄漏、性能分析
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
线上页面运行几小时后越来越卡，怀疑内存泄漏。请给出用 Chrome DevTools 确认并定位泄漏对象的完整操作流程。

**参考答案**：

完整流程分四步：

1. **确认泄漏存在（Memory 趋势）**
   - 打开 Performance 面板，勾选 Memory，录制一段「反复执行可疑操作 → 回到初始状态」的过程。
   - 健康的内存曲线应呈锯齿状（上升后 GC 回落）；如果**每次 GC 后的谷底持续抬高**，即确认泄漏。
   - 快速验证也可手动点 Memory 面板的「Collect garbage」按钮，对比强制 GC 前后的 JS heap 数值。

2. **堆快照对比（Heap Snapshot）**
   - 操作前拍快照 A → 反复执行可疑操作 N 次 → 强制 GC → 拍快照 B。
   - 切到 **Comparison** 视图与 A 对比，按 **Size Delta** 排序：数量随操作次数等比增长的对象类型就是泄漏源头（如执行 10 次操作，某类对象恰好多 10 个）。
   - 重点排查 `Detached HTMLElement`（已从 DOM 树移除但仍被 JS 引用的节点，是前端最常见的泄漏类型）。

3. **沿引用链找持有者（Retainers）**
   - 点开可疑实例，看底部 **Retainers** 面板：它展示"谁在引用这个对象"，沿链向上找，通常能定位到具体的闭包、事件监听器、Map/数组缓存或定时器。
   - 关注 `Distance` 列：距离根越近的持有者越可能是元凶。

4. **分配时间线定位代码（Allocation instrumentation on timeline）**
   - 录制分配时间线，蓝色柱条表示新分配，柱条**不回落为灰色**的分配点就是没被回收的对象。
   - 点击柱条可直接跳到分配时的调用栈，把泄漏对象和源码行号对上。

修复后验证：重复第 2 步，确认 Size Delta 归零。

**评分维度**：
- 趋势确认（25%）：知道看 GC 谷底是否抬升
- 快照对比法（35%）：Comparison + Size Delta + Detached DOM
- 引用链分析（25%）：会用 Retainers 找持有者
- 修复后验证（15%）：有闭环意识

**常见错误**：
- 只拍一个快照就看对象列表，没有对比基线，面对几十万个正常对象无从下手。
- 对比前不强制 GC，把尚未回收的临时对象误判为泄漏。
- 看到 Detached DOM 就断言是泄漏（有些是框架合理的缓存引用，要结合 Retainers 判断）。
- 在开了多个扩展的浏览器里分析，扩展注入的对象污染快照，应使用无痕窗口。

**延伸追问**：
- `performance.memory` 的三个字段（usedJSHeapSize / totalJSHeapSize / jsHeapSizeLimit）分别是什么？
- 如何在 CI 里自动化做内存回归检测？

**相关题目**：
- [FB-01-CO-P-005 JavaScript 中常见的内存泄漏场景有哪些](#FB-01-CO-P-005)
- [FB-01-CA-A-913 找出代码中的内存泄漏点](#FB-01-CA-A-913)

**参考资源**：
- [Chrome 开发者文档 - Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems)
- [Chrome 开发者文档 - Record heap snapshots](https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots)

**口头回答版**：
> 先用 Performance 面板勾 Memory 录一段操作，看 GC 后谷底是否持续抬升来确认泄漏；然后操作前后各拍一个堆快照，用 Comparison 按 Size Delta 排序，随操作次数等比增长的对象就是泄漏源，重点看 Detached HTMLElement；接着用 Retainers 沿引用链找到持有者，必要时用分配时间线直接跳到分配代码行。修复后重拍快照验证 Delta 归零，注意用无痕窗口避免扩展污染。

---

<a id="FB-01-SC-A-915"></a>
### FB-01-SC-A-915：设计一个"对象被回收后缓存自动失效"的缩略图缓存。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：内存管理、WeakRef、FinalizationRegistry、WeakMap、缓存设计
**出现频率**：低频
**预计回答时长**：8-15 分钟

**题目描述**：
一个在线白板应用为每个图形元素（对象）缓存渲染好的缩略图。要求：元素对象在其他地方被删除并被 GC 后，缓存条目自动失效；同时元素回收时要释放对应的 GPU 纹理资源。请设计这个缓存，说明用什么 API、为什么，以及注意事项。

**参考答案**：

设计组合：**`WeakMap` 存缓存 + `FinalizationRegistry` 做回收回调**。

```js
const thumbnails = new WeakMap(); // key: 元素对象（弱引用），value: { bitmap, textureId }

const cleanupRegistry = new FinalizationRegistry((textureId) => {
  releaseGLTexture(textureId); // 元素被 GC 后释放 GPU 纹理
});

function getThumbnail(element) {
  let entry = thumbnails.get(element);
  if (!entry) {
    const bitmap = renderToBitmap(element);
    const textureId = uploadGLTexture(bitmap);
    entry = { bitmap, textureId };
    thumbnails.set(element, entry);
    cleanupRegistry.register(element, textureId); // 注册回收回调，注意传的是 textureId 而非 entry
  }
  return entry;
}

function removeThumbnail(element) {
  cleanupRegistry.unregister(element); // 主动删除时注销回调
  thumbnails.delete(element);
}
```

设计要点：

1. **为什么用 WeakMap**：键是弱引用，元素对象一旦失去其他强引用，GC 即可回收，WeakMap 条目随之消失，天然满足"自动失效"，避免手动维护缓存失效时机。
2. **为什么需要 FinalizationRegistry**：WeakMap 的条目消失是被动的，**不会通知你**；但 GPU 纹理是 JS 堆外资源，必须在元素回收时主动释放，注册回调拿到 `textureId` 后执行释放。
3. **注册时的关键陷阱**：`register(target, heldValue)` 的 `heldValue` 不能直接或间保持有 `target` 本身（比如把 `element` 或引用它的 `entry` 传进去），否则形成强引用，元素永远无法回收，缓存和回调双双失效。所以只传 `textureId` 这种标量。
4. **回调时机不确定**：FinalizationRegistry 的回调在 GC 之后的某个微任务执行，时机不可依赖，不适合做实时性强的清理；关键资源（如 WebGL 上下文）仍建议提供显式 `removeThumbnail` 路径，registry 只做兜底。

**评分维度**：
- API 选型（35%）：WeakMap 存缓存 + FinalizationRegistry 兜底清理
- heldValue 陷阱（30%）：能指出 heldValue 不得持有 target
- 时机认知（20%）：知道回收回调时机不确定，不能当实时机制用
- 工程完备性（15%）：提供显式删除路径、考虑堆外资源

**常见错误**：
- `cleanupRegistry.register(element, entry)`，`entry` 里的闭包反过来持有 `element`，导致永远收不到回调。
- 用普通 `Map` 存缓存，指望 GC 自动清理（强引用下元素永远不会被回收）。
- 把业务正确性建立在 FinalizationRegistry 回调上（规范不保证回调一定会执行，程序退出前可能不跑）。

**延伸追问**：
- 为什么 WeakMap 不允许原始值做键、也不提供遍历？
- 如果元素对象可能被反复复用（对象池），这个缓存还成立吗？

**相关题目**：
- [FB-01-CO-B-019 Set、Map、WeakMap、WeakSet 在垃圾回收上的差异](#FB-01-CO-B-019)
- [FB-01-CO-P-005 JavaScript 中常见的内存泄漏场景有哪些](#FB-01-CO-P-005)

**参考资源**：
- [MDN - WeakRef](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakRef)
- [MDN - FinalizationRegistry](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/FinalizationRegistry)

**口头回答版**：
> 用 WeakMap 做缓存，键是元素对象的弱引用，元素被 GC 后条目自动消失；再用 FinalizationRegistry 注册回收回调，释放 GPU 纹理这种堆外资源。最大的坑是 register 的 heldValue 不能直接或间接持有元素本身，否则形成强引用永远收不到回调，所以只传 textureId 标量。回调时机不确定，只当兜底，正常删除还是要走显式路径。

---

<a id="FB-01-CO-B-916"></a>
### FB-01-CO-B-916：`performance.now()` 和 `Date.now()` 有什么区别？测性能应该用哪个？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript、03 Browser
**标签**：性能测量、performance.now、Date.now、单调时钟
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请比较 `performance.now()` 和 `Date.now()` 的返回值、精度和时钟来源，并说明测量代码耗时应该用哪个、为什么。

**参考答案**：

| 维度 | `Date.now()` | `performance.now()` |
|------|--------------|---------------------|
| 返回值 | Unix 时间戳（自 1970-01-01 的毫秒数） | 自页面加载起点（timeOrigin）的毫秒数 |
| 精度 | 整数毫秒 | 浮点亚毫秒（微秒级，受安全策略限制会有取整） |
| 时钟 | 系统时钟 | **单调时钟**（monotonic clock） |

测性能必须用 `performance.now()`，核心原因是**单调性**：`Date.now()` 走的是系统时钟，会被 NTP 校时、用户手动改时间、闰秒影响，可能出现**回拨或跳变**——测量期间系统时间被校准，算出来的耗时可能变成负数或巨大值。`performance.now()` 保证只增不减，专门用于测量时间间隔。

另外亚毫秒精度对测量快速操作（如一次排序、一次渲染函数调用）很关键，`Date.now()` 的 1ms 粒度下这些操作全是 0。

```js
const t0 = performance.now();
doSomething();
console.log((performance.now() - t0).toFixed(3), 'ms');
```

`Date.now()` 的正确用途是记录"事件发生的绝对时刻"（日志时间戳、数据落库时间），而不是测量间隔。

**评分维度**：
- 单调性理解（40%）：能说出系统时钟可被校时回拨、单调时钟只增不减
- 精度差异（30%）：整数毫秒 vs 亚毫秒浮点
- 场景匹配（30%）：测间隔用 performance.now，记绝对时刻用 Date.now

**常见错误**：
- 用 `Date.now()` 做耗时差值，没想过系统时钟可能回拨。
- 认为 `performance.now()` 返回的是当前真实时间（它是相对值，不能当时间戳存库）。
- 做减法时混用两个 API：`performance.now() - Date.now()`，结果毫无意义。

**延伸追问**：
- 如果需要"绝对时间 + 高精度"，怎么把 `performance.now()` 换算成 Unix 时间戳？（`performance.timeOrigin + performance.now()`）
- `event.timeStamp` 用的是哪个时钟？和 `Date.now()` 直接比较会有什么问题？

**相关题目**：
- [FB-01-PE-B-920 为什么单次测量代码耗时不靠谱](#FB-01-PE-B-920)

**参考资源**：
- [MDN - performance.now](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/now)
- [MDN - Date.now](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Date/now)

**口头回答版**：
> Date.now 返回系统时钟的 Unix 毫秒时间戳，会被 NTP 校时和用户改时间影响而回拨；performance.now 是单调时钟，只增不减，还是亚毫秒精度的浮点数。所以测耗时一律用 performance.now，避免校时导致负耗时或精度不够；Date.now 适合记录事件发生的绝对时刻，两者不能混着做减法。

---
<a id="FB-01-CA-A-917"></a>
### FB-01-CA-A-917：下面 `performance.mark` / `measure` 代码的输出是什么？各字段含义是什么？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：性能测量、User Timing、performance.mark、performance.measure
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
performance.mark('fetch-start');
await fetch('/api/user');
performance.mark('fetch-end');

performance.measure('fetch-cost', 'fetch-start', 'fetch-end');

const [m] = performance.getEntriesByName('fetch-cost');
console.log(m.entryType);
console.log(typeof m.duration);
console.log(typeof m.startTime);

const [mark] = performance.getEntriesByName('fetch-start');
console.log(mark.entryType);
console.log(mark.duration);
```

请说出每行输出（值或类型），并解释 `mark` 与 `measure` 条目的区别。

**参考答案**：

输出：

```
'measure'
'number'
'number'
'mark'
0
```

解释：

- `performance.mark(name)` 在时间线上打一个点，生成 `entryType === 'mark'` 的条目，它只记录时刻，所以 `duration` 恒为 `0`，`startTime` 是该时刻相对 `timeOrigin` 的毫秒浮点数。
- `performance.measure(name, startMark, endMark)` 计算两个 mark 之间的间隔，生成 `entryType === 'measure'` 的条目：`duration` 是间隔毫秒数（浮点），`startTime` 等于起始 mark 的时刻。
- `getEntriesByName` 返回数组（同名可以打多个），所以解构取第一个。

配套 API：`performance.clearMarks(name?)` / `clearMeasures(name?)` 清理条目，长期运行的页面测量完应清理，否则条目在缓冲区累积；`getEntriesByType('measure')` 可按类型批量取数，常用于随日志一起上报。

**评分维度**：
- 输出正确（40%）：entryType 区分、mark 的 duration 为 0
- 字段语义（30%）：duration 单位毫秒浮点、startTime 相对 timeOrigin
- API 全貌（30%）：知道 getEntriesByName 返回数组、需要 clearMarks 清理

**常见错误**：
- 认为 mark 的 `duration` 是"从页面加载到打点时刻"（那是 startTime，duration 恒为 0）。
- 把 `m.duration` 当整数处理或当秒用（实际是毫秒浮点数）。
- 测量完不清理，SPA 长跑后 mark 重名，取到的第一条是历史残留数据。

**延伸追问**：
- `measure` 不传 endMark 时会以什么为终点？（当前时刻）
- User Timing 打点在 Chrome DevTools 的 Performance 面板里如何呈现？

**相关题目**：
- [FB-01-CO-B-916 performance.now 和 Date.now 的区别](#FB-01-CO-B-916)
- [FB-01-SC-A-919 采集核心交互耗时的方案设计](#FB-01-SC-A-919)

**参考资源**：
- [MDN - performance.mark](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/mark)
- [MDN - performance.measure](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/measure)

**口头回答版**：
> 输出是 measure、number、number、mark、0。mark 只记录时刻，duration 恒为 0；measure 算两个 mark 的间隔，duration 是毫秒浮点，startTime 等于起点 mark 的时刻。getEntriesByName 返回数组，同名 mark 会累积，所以长期页面测量完要 clearMarks 清理，否则取到历史残留。

---

<a id="FB-01-PE-A-918"></a>
### FB-01-PE-A-918：`PerformanceObserver` 相比 `performance.getEntries()` 轮询有什么优势？如何用它采集长任务？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：性能测量、PerformanceObserver、Long Tasks、RUM
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 `PerformanceObserver` 与主动调用 `performance.getEntries()` 的区别，并写出用 `PerformanceObserver` 采集长任务（Long Tasks）的代码。

**参考答案**：

区别：

- `getEntries()` 是**拉取（pull）**：你需要自己定时轮询，既漏不掉也拿不准时机——轮询太勤浪费性能，太疏可能错过缓冲区窗口；且每次拿到全量，要自己 diff 增量。
- `PerformanceObserver` 是**推送（push）**：新条目产生时浏览器主动回调，回调里只含**增量**条目，低开销、不丢数据；还支持 `buffered: true` 一次性补发注册之前已产生的条目，解决"SDK 初始化晚于指标产生"的问题。

采集长任务（主线程连续占用超过 50ms 的任务）：

```js
const longTasks = [];

const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    longTasks.push({
      startTime: entry.startTime,
      duration: entry.duration,
    });
    // 随日志上报，用于定位卡顿
  }
});

observer.observe({ type: 'longtask', buffered: true });

// 页面卸载前断开
window.addEventListener('pagehide', () => observer.disconnect());
```

长任务的价值：用户感知卡顿的根源就是主线程被长任务阻塞（无法响应输入、掉帧）。50ms 来自 RAIL 模型——100ms 内响应输入才不觉得卡，留一半预算给后续处理，单任务不应超 50ms。

注意：`longtask` 条目能告诉你"何时卡了多久"，但归因能力有限（部分浏览器提供 `attribution` 指向容器，定位到具体脚本还需配合 Performance 面板录制）。

**评分维度**：
- push vs pull 差异（35%）：增量回调、无轮询开销
- buffered 选项（20%）：能说出它解决注册时机晚的问题
- 代码正确（25%）：type 'longtask'、遍历 getEntries、disconnect
- 指标理解（20%）：50ms 阈值与 RAIL 模型的关系

**常见错误**：
- 回调里用 `performance.getEntriesByType('longtask')` 取全量，把增量 API 用回轮询模式，数据重复上报。
- 忘记 `observer.disconnect()`，SPA 路由切换后 observer 越挂越多。
- 认为长任务条目能直接给出是哪个函数卡了（归因有限，需配合录制分析）。
- 在不支持 `longtask` 的浏览器（如 Safari）里不判断 `PerformanceObserver.supportedEntryTypes` 直接 observe，抛错。

**延伸追问**：
- 除了 longtask，PerformanceObserver 还能观察哪些 entryType？（paint、largest-contentful-paint、layout-shift、first-input 等）
- 如何把长任务数据与页面路由关联，定位是哪个页面卡？

**相关题目**：
- [FB-01-SC-A-919 采集核心交互耗时的方案设计](#FB-01-SC-A-919)
- [FB-01-SD-P-002 如何设计一个高可靠的前端埋点 SDK](#FB-01-SD-P-002)

**参考资源**：
- [MDN - PerformanceObserver](https://developer.mozilla.org/zh-CN/docs/Web/API/PerformanceObserver)
- [web.dev - Long tasks](https://web.dev/articles/long-tasks-devtools)

**口头回答版**：
> getEntries 是拉取，要自己轮询取全量再 diff，时机难把握；PerformanceObserver 是推送，浏览器按增量回调，还支持 buffered 补发注册前的历史条目。采集长任务就是 observe({ type: 'longtask', buffered: true })，回调里记录 startTime 和 duration 上报。50ms 阈值来自 RAIL 模型，主线程被占超过它就会卡顿。注意 Safari 不支持 longtask，要先查 supportedEntryTypes，卸载时 disconnect。

---

<a id="FB-01-SC-A-919"></a>
### FB-01-SC-A-919：如何采集"用户点击按钮到界面更新完成"的完整耗时并上报？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：性能测量、User Timing、RUM、交互耗时、上报
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
产品要求监控核心交互（如"点击保存按钮到列表刷新完成"）的真实用户耗时，按 P95 统计。请设计从打点到上报的完整方案，说明各环节的选型理由和坑。

**参考答案**：

方案分四段：

1. **起点打点（交互发生）**
   - 在 click 回调里记录起点：`performance.mark('save-click')`。
   - 优先用事件对象的 `event.timeStamp`（与 performance.now 同一时基，更贴近真实点击时刻，排除事件排队延迟）；混用 `Date.now()` 会因时基不同产生误差。

2. **终点判定（渲染完成）**——这是最容易做错的一环。状态更新后界面并非立即绘制，需要等浏览器真正出帧：
   ```js
   performance.mark('save-click');
   setState(newList); // 触发框架更新
   requestAnimationFrame(() => {
     requestAnimationFrame(() => {
       // 双重 rAF：第一帧是框架提交更新，第二帧后才接近真正绘制完成
       performance.mark('save-painted');
       performance.measure('save-cost', 'save-click', 'save-painted');
       report('save-cost', performance.getEntriesByName('save-cost')[0].duration);
     });
   });
   ```
   注意这只能近似"绘制提交"，做不到逐像素精确；框架如有调度器回调（如 Vue 的 `nextTick` + rAF 组合）优先复用。

3. **上下文与辅助数据**
   - 同一次交互里挂 `PerformanceObserver` 收集 longtask，耗时超标时把长任务明细一并带上，否则只有"慢了"没有"为什么慢"。
   - 携带页面路由、设备档位、网络类型（`navigator.connection.effectiveType`）维度，便于分桶。

4. **聚合与上报**
   - 单值无意义，必须聚合：客户端按 1%-5% 采样率采样，服务端算 **P50 / P95 / P99**（P95 才是体验瓶颈的敏感指标，平均值会被大量快请求掩盖）。
   - 上报用 `navigator.sendBeacon`（页面卸载时不丢数据、不阻塞主线程），降级 `fetch keepalive`；在 `visibilitychange` 到 hidden 或 `pagehide` 时冲刷缓冲队列。

**评分维度**：
- 终点判定（35%）：知道状态更新 ≠ 绘制完成，会用 rAF 链等待出帧
- 时基一致性（15%）：event.timeStamp 与 performance.now 同时基
- 统计方法（25%）：P95 分位数 + 采样，而非平均值
- 上报可靠性（25%）：sendBeacon、卸载冲刷、longtask 辅助归因

**常见错误**：
- `setState` 之后立刻 `performance.now()` 算终点，测到的只是 JS 执行耗时，没包含布局绘制。
- 用 `Date.now()` 和 `event.timeStamp` 做减法，时基不一致，数据有固定偏移。
- 上报平均值，P95 卡顿用户被淹没在均值里，问题永远暴露不出来。
- 页面关闭瞬间用普通 `fetch` 上报，请求被浏览器取消导致丢数。

**延伸追问**：
- INP（Interaction to Next Paint）指标与本方案的关系是什么？为什么不直接手写而是考虑 web-vitals 库？
- 采样率怎么定？高流量页面和低流量页面策略有何不同？

**相关题目**：
- [FB-01-PE-A-918 用 PerformanceObserver 采集长任务](#FB-01-PE-A-918)
- [FB-01-CA-A-917 performance.mark / measure 代码分析](#FB-01-CA-A-917)

**参考资源**：
- [web.dev - User Timing API](https://web.dev/articles/usertiming)
- [MDN - navigator.sendBeacon](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon)
- [web.dev - INP](https://web.dev/articles/inp)

**口头回答版**：
> 起点用 click 回调里的 event.timeStamp 打 mark，它和 performance.now 同一时基；终点是最大坑，状态更新不等于绘制完成，要等双重 requestAnimationFrame 后再 measure。上报时附带同窗口的长任务数据做归因，按 1%-5% 采样，服务端算 P95——平均值会掩盖卡顿用户。传输用 sendBeacon，在 pagehide 时冲刷队列防丢数。

---

<a id="FB-01-PE-B-920"></a>
### FB-01-PE-B-920：为什么"测一次耗时"的结果不靠谱？正确的微基准测量姿势是什么？

**题型**：性能优化题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：性能测量、基准测试、JIT、采样
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
有候选人这样比较两个函数的性能：各调用一次，用 `performance.now()` 取差值比大小。请指出这种测量的问题，并给出正确的做法。

**参考答案**：

单次测量的四大干扰源：

1. **JIT 预热**：V8 先用解释器（Ignition）执行，函数跑热了才会被 TurboFan 优化编译。第一次调用往往是最慢的一次，拿它代表真实性能会严重高估耗时。
2. **GC 与调度抖动**：测量窗口内撞上垃圾回收、定时器回调、浏览器渲染、CPU 被其他进程抢占，单次结果全是噪声。
3. **死代码消除**：如果被测函数的返回值没有被使用，TurboFan 可能把调用整个优化掉，测出来是 0ms——你测的是"什么都没做"。
4. **分辨率与计时开销**：极快操作（纳秒级）单次耗时低于计时器有效精度，差值在噪声里。

正确姿势：

```js
function bench(fn, iterations = 10000) {
  // 1. 预热，让 JIT 完成优化编译
  for (let i = 0; i < 1000; i++) fn(i);

  // 2. 多轮采样，每轮跑一批，取整轮耗时
  const samples = [];
  let sink; // 消费结果，防止死代码消除
  for (let round = 0; round < 20; round++) {
    const t0 = performance.now();
    for (let i = 0; i < iterations; i++) sink = fn(i);
    samples.push(performance.now() - t0);
  }

  // 3. 用中位数而非平均值（抗离群值）
  samples.sort((a, b) => a - b);
  return samples[Math.floor(samples.length / 2)] / iterations;
}
```

补充规则：两个对比实验要在**同一会话、交替执行**（A-B-A-B），避免环境漂移让先跑的一方吃亏；数据量大时关注分布（P95）而不只看点估计。

**评分维度**：
- 干扰源识别（40%）：JIT 预热、GC 抖动、死代码消除至少说出两个
- 正确方法（40%）：预热 + 多轮采样 + 中位数
- 工程细节（20%）：交替对比、消费返回值防优化

**常见错误**：
- 把第一次调用的耗时当作函数性能（JIT 未预热，解释执行最慢）。
- 循环里不用返回值，被引擎死代码消除后得出"0ms 超快"的结论。
- 用平均值汇总采样，一次 GC 尖峰就把结果带偏（应取中位数）。

**延伸追问**：
- 为什么交替执行 A/B 比先测完 A 再测 B 更公平？
- Node 环境里 `console.time` 和 `performance.now` 有何异同？

**相关题目**：
- [FB-01-CO-B-916 performance.now 和 Date.now 的区别](#FB-01-CO-B-916)
- [FB-01-PE-A-905 memoize 在什么场景能提升性能](#FB-01-PE-A-905)

**参考资源**：
- [V8 博客 - TurboFan JIT](https://v8.dev/docs/turbofan)

**口头回答版**：
> 单次测量有四个坑：JIT 没预热时第一次最慢；GC 和系统调度造成抖动；返回值没消费会被死代码消除，测出 0ms；太快操作低于计时精度。正确做法是先跑一千次预热，再多轮批量采样取中位数，循环里把返回值赋给外部变量防止被优化掉，两个方案要交替执行保证环境一致。

---

<a id="FB-01-CA-B-921"></a>
### FB-01-CA-B-921：下面位运算代码的输出是什么？

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：位运算、二进制、移位
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(5 & 3);
console.log(5 | 3);
console.log(5 ^ 3);
console.log(~5);
console.log(1 << 3);
console.log(-8 >> 2);
console.log(-8 >>> 2);
```

请写出每行输出，并说明 `>>` 和 `>>>` 的区别。

**参考答案**：

输出：

```
1
7
6
-6
8
-2
1073741822
```

逐行推导（以 32 位二进制，`5 = 0101`，`3 = 0011`）：

- `5 & 3`：按位与，`0101 & 0011 = 0001` → `1`。
- `5 | 3`：按位或，`0101 | 0011 = 0111` → `7`。
- `5 ^ 3`：按位异或（不同为 1），`0101 ^ 0011 = 0110` → `6`。
- `~5`：按位取反。规律是 `~x === -(x + 1)`，所以 `~5 = -6`。
- `1 << 3`：左移 3 位，`1 * 2³ = 8`。
- `-8 >> 2`：**带符号右移**，左边补符号位（1），`-8 / 4 = -2`，符号保留。
- `-8 >>> 2`：**无符号右移**，先把 -8 当成 32 位无符号数 `4294967288`，左边补 0，右移 2 位得 `1073741822`。

`>>` vs `>>>`：`>>` 保留符号（算术右移），负数右移还是负数；`>>>` 不保留符号（逻辑右移），任何数右移后都是非负数。对正数两者结果相同。

**评分维度**：
- 基础运算正确（40%）：& | ^ ~ 四行全对
- 移位理解（30%）：左移等价乘 2 的幂
- 符号右移 vs 无符号右移（30%）：能解释最后两行差异

**常见错误**：
- 认为 `~5` 是 `-5`（实际是 `-(5+1) = -6`）。
- 认为 `-8 >>> 2` 也是 `-2`（无符号右移后变成巨大正数）。
- 把 `^` 当成乘方运算符（JS 的乘方是 `**`，`^` 是异或）。

**延伸追问**：
- 为什么 `~x` 等于 `-(x+1)`？（补码表示推导）
- 用 `n & 1` 判断奇偶和 `n % 2` 有什么差别？负数时行为一致吗？

**相关题目**：
- [FB-01-CA-B-923 位运算应用代码的输出](#FB-01-CA-B-923)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)

**口头回答版**：
> 输出依次是 1、7、6、-6、8、-2、1073741822。~5 是 -6 因为取反等于 -(x+1)；1 左移 3 位是乘 2 的 3 次方得 8。>> 是算术右移保留符号，-8 右移还是负数；>>> 是逻辑右移，先把 -8 当 32 位无符号数再补零，所以变成 1073741822 这样的大正数。

---

<a id="FB-01-CO-B-922"></a>
### FB-01-CO-B-922：为什么 JavaScript 的位运算会先把操作数转换成 32 位有符号整数？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：位运算、Int32、类型转换、BigInt
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 JavaScript 位运算的操作数转换规则（ToInt32 / ToUint32），以及由此带来的数值边界问题。

**参考答案**：

JavaScript 的 `number` 是 IEEE 754 双精度浮点，但 ECMAScript 规范规定：**所有位运算符在执行前先把操作数通过 ToInt32（`>>>` 用 ToUint32）转换为 32 位整数**，运算结果也是 32 位整数（再以 number 表示）。

转换规则：

1. 先 `ToNumber`，再取整（截断小数，向零取整）。
2. 对 2³² 取模，映射到 -2³¹ ~ 2³¹-1（ToInt32）或 0 ~ 2³²-1（ToUint32）。

由此产生的经典边界现象：

```js
(2 ** 32) | 0;        // 0：2³² 对 2³² 取模为 0
(2 ** 31) | 0;        // -2147483648：超出正数范围，绕回负数
3.99 | 0;             // 3：截断小数
'12' | 0;             // 12：字符串先 ToNumber
NaN | 0;              // 0：NaN 转 Int32 为 0
```

这解释了三个常见"技巧"的原理：`x | 0`、`~~x`、`x << 0` 都是利用 ToInt32 做快速取整（但仅对 32 位范围内有效，且与 `Math.trunc` 不同——大数会溢出）。

**大数怎么办**：`BigInt` 支持任意精度整数且有自己的位运算符，不会被截断为 32 位；但 `BigInt` 与 `number` 不能混合运算（`1n & 1` 抛 TypeError），需要显式转换。

**评分维度**：
- 转换规则（40%）：ToInt32/ToUint32、取整 + 对 2³² 取模
- 边界现象（35%）：能举出 2³¹ 溢出、2³² 归零的例子
- BigInt 认知（25%）：知道 BigInt 位运算不受 32 位限制、不可与 number 混算

**常见错误**：
- 用 `x | 0` 给大数取整，超 32 位后结果溢出错乱却以为是 bug。
- 认为位运算在 64 位浮点上直接进行（实际是降到 32 位再算）。
- 混写 `1n << 1` 与 number 操作数，抛出 TypeError 后不知原因。

**延伸追问**：
- `Math.trunc`、`~~x`、`x | 0` 三种取整在负数和超大数上行为有何差异？
- 为什么 `2 ** 53` 以上整数不再安全？这和 32 位位运算限制是两回事吗？

**相关题目**：
- [FB-01-CA-B-921 位运算代码的输出](#FB-01-CA-B-921)
- [FB-01-SC-A-924 用位掩码设计权限系统](#FB-01-SC-A-924)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)
- [MDN - BigInt](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt)

**口头回答版**：
> 规范规定位运算前操作数先经 ToInt32 转成 32 位整数：先 ToNumber 再截断小数，然后对 2 的 32 次方取模。所以 2³² 按位或 0 变成 0，2³¹ 变成 -2147483648，x|0 和 ~~x 取整只对 32 位范围有效。超出范围的大数要用 BigInt，它有自己的位运算符且不截断，但不能和 number 混算。

---

<a id="FB-01-CA-B-923"></a>
### FB-01-CA-B-923：下面位运算应用代码的输出是什么？

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：位运算、位掩码、取整、权限
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const READ = 1, WRITE = 2, DELETE = 4;
const user = READ | WRITE;

console.log(Boolean(user & READ));
console.log(Boolean(user & DELETE));
console.log(user | DELETE);
console.log(user & ~WRITE);
console.log(~~3.9, ~~(-3.9));
console.log((2 ** 31) | 0);
```

请写出每行输出，并解释权限掩码的"加、查、删"操作。

**参考答案**：

输出：

```
true
false
7
1
3 -3
-2147483648
```

逐行解释：

- `user = READ | WRITE = 1 | 2 = 3`（二进制 `011`）。
- `user & READ = 3 & 1 = 1` → 真：**查询权限**用按位与，结果非 0 即拥有。
- `user & DELETE = 3 & 4 = 0` → 假：没有删除权限。
- `user | DELETE = 3 | 4 = 7`：**添加权限**用按位或，把对应位打开。
- `user & ~WRITE = 3 & ~2 = 3 & (-3) = 1`：**移除权限**用"与上取反掩码"，`~WRITE` 把 WRITE 位清零、其余位保持。
- `~~3.9 = 3`、`~~(-3.9) = -3`：双重取反等价于**向零截断**取整（正数同 floor，负数同 ceil）。
- `(2 ** 31) | 0 = -2147483648`：ToInt32 取模后 2³¹ 绕回最小负数，提醒位运算技巧只在 32 位范围安全。

权限掩码三操作口诀：**加用 `|`、查用 `&`、删用 `& ~`**。

**评分维度**：
- 输出正确（40%）：特别是 `user & ~WRITE = 1` 和最后一行的溢出
- 掩码三操作（40%）：加/查/删各自对应的运算符
- 取整理解（20%）：~~ 是向零截断而非四舍五入、不是 floor

**常见错误**：
- 认为 `~~(-3.9)` 是 `-4`（~~ 是向零截断为 -3；`Math.floor(-3.9)` 才是 -4）。
- 删权限写成 `user - WRITE`（位运算不是算术，权限组合不是数值加减，`3 - 2` 碰巧是 1 但 `7 - 2` 语义错误——若本来就没有 WRITE 位还会越界）。
- 对 `(2 ** 31) | 0` 的输出感到意外，不知道 ToInt32 的环绕行为。

**延伸追问**：
- 位掩码最多能表达多少种独立权限？超过怎么办？
- 如果权限位定义成 `1 << 31`，会遇到什么问题？

**相关题目**：
- [FB-01-CO-B-922 为什么位运算会转成 32 位整数](#FB-01-CO-B-922)
- [FB-01-SC-A-924 用位掩码设计权限系统](#FB-01-SC-A-924)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)

**口头回答版**：
> 输出是 true、false、7、1、3 -3、-2147483648。权限掩码口诀：加用按位或，查用按位与，删用与上取反掩码。~~ 是向零截断取整，负数是 -3 不是 -4。最后一行 2 的 31 次方经 ToInt32 环绕成最小负数，说明位运算技巧只在 32 位范围内安全。

---

<a id="FB-01-SC-A-924"></a>
### FB-01-SC-A-924：用位掩码设计一个权限系统，并分析它的扩展性边界。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：位运算、位掩码、权限设计、RBAC
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
后台管理系统需要表示"增删改查"等操作权限。请用位掩码设计权限模型（定义、组合、判断、序列化传输），并分析该方案的扩展性边界：什么时候它不再适用，该升级成什么模型？

**参考答案**：

位掩码模型：

```js
const Perm = {
  CREATE: 1 << 0,  // 1
  READ:   1 << 1,  // 2
  UPDATE: 1 << 2,  // 4
  DELETE: 1 << 3,  // 8
  EXPORT: 1 << 4,  // 16
};

// 组合：角色 = 若干权限位的或
const ROLE_EDITOR = Perm.CREATE | Perm.READ | Perm.UPDATE; // 7

// 判断
const can = (userPerm, need) => (userPerm & need) === need; // 支持一次查多位
can(ROLE_EDITOR, Perm.DELETE);              // false
can(ROLE_EDITOR, Perm.READ | Perm.UPDATE);  // true，一次校验多个权限

// 授予 / 回收
const grant  = (p, bit) => p | bit;
const revoke = (p, bit) => p & ~bit;
```

序列化传输：权限集合就是一个整数，接口和数据库直接存数字（`perms: 7`），比字符串数组省空间、比较是 O(1)；JWT payload 里也常用这种方式压缩权限声明。

扩展性边界——位掩码在以下情况失效：

1. **权限种类超上限**：JS 位运算基于 32 位有符号整数，`1 << 31` 会得到负数、比较逻辑开始诡异，实际安全使用约 30-31 位。权限点超过这个数量就必须换方案（升级到字符串权限码数组，如 `['user:create', 'user:delete']`，或 BigInt 掩码）。
2. **无法表达"带参数的权限"**：位掩码只能说"能不能删"，说不出"只能删自己创建的"（数据级权限）。这需要 ABAC（基于属性）或在 RBAC 上叠加资源归属判断。
3. **语义不自解释**：日志里的 `perms: 7` 对排查不友好，需要配套位定义文档或映射表。
4. **层级/通配需求**：如"管理某部门全部资源"，位掩码没有通配表达能力，需要资源-动作二维的 ACL 或 RBAC 角色继承。

结论：位掩码适合**权限点少而固定、追求存储与比较效率**的系统（如操作系统文件权限 rwx）；业务后台权限点多且带数据维度时，应该用 `资源:动作` 字符串权限码 + RBAC 角色表。

**评分维度**：
- 模型实现（35%）：定义/组合/判断/撤销的位运算写法正确，`can` 支持多权限一次校验
- 传输优势（20%）：整数序列化、O(1) 比较
- 边界分析（35%）：至少说出 31 位上限和数据级权限两点
- 替代方案（10%）：能给出权限码数组或 ABAC 的升级方向

**常见错误**：
- 权限位用 `1, 2, 3, 4` 连续整数而非 2 的幂（3 = 1|2 会产生组合歧义，位掩码失效）。
- 用 `1 << 31` 定义权限，得到负值后 `can` 判断逻辑出错还找不到原因。
- 试图用位掩码表达"只能编辑自己的文章"这种数据级权限，模型先天不支持。
- 判断多权限时用 `(userPerm & need) > 0`（这是"拥有任一"，"拥有全部"必须等于 need）。

**延伸追问**：
- 如果权限点有 40 个，用 BigInt 掩码怎么改造？代价是什么？
- 前端拿到权限掩码后如何做按钮级渲染控制？与服务端校验的关系是什么？

**相关题目**：
- [FB-01-CA-B-923 位运算应用代码的输出](#FB-01-CA-B-923)
- [FB-01-SC-P-002 设计一个前端路由拦截与权限校验系统](#FB-01-SC-P-002)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)
- [维基百科 - 文件系统权限（rwx 位掩码）](https://zh.wikipedia.org/wiki/%E6%96%87%E4%BB%B6%E7%B3%BB%E7%BB%9F%E6%9D%83%E9%99%90)

**口头回答版**：
> 权限位定义成 1 左移 n，角色就是若干位的或；判断用 (userPerm & need) === need，还能一次查多位；授予用或、回收用与上取反。优势是存一个整数、比较 O(1)，JWT 里很省空间。边界有三：JS 位运算只有 31 位左右可用；表达不了"只能删自己的"这种数据级权限；数字不自解释。权限点多或带数据维度时升级到 资源:动作 字符串权限码加 RBAC。

---
<a id="FB-01-CO-A-925"></a>
### FB-01-CO-A-925：`structuredClone` 相比 `JSON.parse(JSON.stringify())` 解决了什么？哪些值仍然不能克隆？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：结构化克隆、深拷贝、structuredClone、序列化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍 HTML 规范中的结构化克隆算法（Structured Clone）与 `structuredClone()` API，列出它相比 JSON 深拷贝的优势，以及仍然无法克隆的值类型。

**参考答案**：

结构化克隆是 HTML 规范定义的序列化算法，`postMessage`、IndexedDB 存取都在用它；`structuredClone(value)` 把它暴露为全局 API，用于深拷贝。

相比 `JSON.parse(JSON.stringify())` 的优势：

| 能力 | structuredClone | JSON 方案 |
|------|-----------------|-----------|
| 循环引用 | ✅ 正确处理，保持引用关系 | ❌ 直接抛 TypeError |
| Date / RegExp | ✅ 类型保留 | ❌ Date 变字符串、RegExp 变 `{}` |
| Map / Set | ✅ 原生支持 | ❌ 变成 `{}` |
| ArrayBuffer / TypedArray | ✅ 支持 | ❌ 不支持 |
| undefined / NaN / Infinity | ✅ 保留 | ❌ undefined 丢属性、NaN/Infinity 变 null |
| Blob / File / ImageData | ✅ 支持 | ❌ 不支持 |

仍然**不能**克隆的值（抛 `DataCloneError`）：

- **函数**：没有可移植的序列化语义。
- **Symbol 作为值**（作为对象键可以）。
- **DOM 节点**。
- 原型链会被丢弃：克隆出的永远是普通对象/数组，**类实例丢方法**，`clone instanceof MyClass` 为 false。
- getter/setter、属性描述符（enumerable 等元数据）不保留。

典型用法：状态快照（保留 Map/Date 的场景）、Worker 通信前后的本地副本、需要"纯数据化"类实例时——但要清楚克隆结果是 plain object。

**评分维度**：
- 优势列举（40%）：循环引用 + 至少三种 JSON 不支持的类型
- 限制认知（35%）：函数抛 DataCloneError、原型链丢失
- 场景理解（25%）：能说出 postMessage / IndexedDB 同用此算法

**常见错误**：
- 用 structuredClone 拷贝类实例后期望方法还在（原型链丢失，方法全没了）。
- 认为它能克隆任意对象，遇到函数/DOM 节点时报错不知所措。
- 以为 Symbol 键也会丢（Symbol 键可以克隆，Symbol 值不行）。

**延伸追问**：
- 克隆一个带循环引用的对象后，克隆体内部的循环关系还保持吗？
- 传第二个参数 `{ transfer: [...] }` 是做什么的？

**相关题目**：
- [FB-01-CA-A-926 structuredClone 边界行为代码分析](#FB-01-CA-A-926)
- [FB-01-CD-A-002 手写一个深拷贝函数](#FB-01-CD-A-002)

**参考资源**：
- [MDN - structuredClone](https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone)
- [MDN - 结构化克隆算法](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)

**口头回答版**：
> structuredClone 是 HTML 规范结构化克隆算法的 API，postMessage 和 IndexedDB 用的也是它。相比 JSON 方案，它支持循环引用、Date、RegExp、Map、Set、ArrayBuffer、undefined 和 NaN。限制是不能克隆函数、Symbol 值和 DOM 节点，会抛 DataCloneError；而且原型链会丢，类实例克隆出来是普通对象，方法全没了。

---

<a id="FB-01-CA-A-926"></a>
### FB-01-CA-A-926：下面 `structuredClone` 代码的输出或行为分别是什么？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：结构化克隆、DataCloneError、循环引用
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
// 片段 1
const a = { name: 'a' };
a.self = a;
const b = structuredClone(a);
console.log(b === a);
console.log(b.self === b);

// 片段 2
const cloned = structuredClone({
  map: new Map([[1, 'one']]),
  err: new TypeError('invalid'),
  date: new Date(0),
});
console.log(cloned.map instanceof Map);
console.log(cloned.err instanceof TypeError);
console.log(cloned.date.getTime());

// 片段 3
const obj = { fn: () => 1, date: new Date() };
console.log(structuredClone(obj));
```

请分别说明三个片段的输出或行为。

**参考答案**：

片段 1：

```
false
true
```

克隆体是全新对象（`b !== a`），但**克隆体内部的循环引用关系被完整保留**：`b.self` 指向 `b` 自身而非 `a`。这是 JSON 方案做不到的（直接抛错）。

片段 2：

```
true
true
0
```

`Map`、`TypeError`、`Date` 都被按类型克隆：`instanceof` 均成立，`Date(0)` 时间戳为 0。结构化克隆支持内置 Error 类型（Error、TypeError、RangeError 等），`message`、`name`、`stack`（实现相关）会保留。

片段 3：**抛出 `DataCloneError`**。对象里只要含有函数，`structuredClone` 整体失败——它是"全有或全无"的原子操作，不会跳过不可克隆的属性返回部分结果。若需要容错，得先自行剔除函数值：

```js
const { fn, ...rest } = obj;
structuredClone(rest); // OK
```

**评分维度**：
- 循环引用行为（30%）：知道克隆体内循环关系保持
- 类型保留（30%）：Map/Error/Date 的 instanceof 全 true
- DataCloneError（40%）：知道含函数即整体抛错、原子性语义

**常见错误**：
- 认为片段 3 会跳过 `fn` 只克隆 `date`（实际是整体抛 DataCloneError）。
- 认为 `b.self` 会指向原对象 `a`（结构化克隆维护的是克隆图内部的引用同一性）。
- 认为 Error 对象不能被克隆会抛错（内置 Error 类型在规范支持列表里）。

**延伸追问**：
- 如果对象里嵌了自定义 class 实例，克隆结果是什么形态？
- 想克隆"对象 +  transferable 的 ArrayBuffer"，参数该怎么传？

**相关题目**：
- [FB-01-CO-A-925 structuredClone 相比 JSON 方案解决了什么](#FB-01-CO-A-925)
- [FB-01-CA-A-927 ArrayBuffer transfer 之后的行为](#FB-01-CA-A-927)

**参考资源**：
- [MDN - structuredClone](https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone)

**口头回答版**：
> 片段一输出 false、true：克隆体是新对象，但内部循环引用指向克隆体自己。片段二 Map、TypeError、Date 全部按类型保留，instanceof 都是 true。片段三直接抛 DataCloneError，因为含有函数，而且结构化克隆是原子的，不会跳过坏属性返回部分结果，要容错得先自己剔除函数。

---

<a id="FB-01-CA-A-927"></a>
### FB-01-CA-A-927：ArrayBuffer 被 transfer（转移）之后，原侧的行为是什么？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：结构化克隆、Transferable、ArrayBuffer、postMessage
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const src = new ArrayBuffer(8);
const view = new Uint8Array(src);
view[0] = 42;

const moved = src.transfer();

console.log(src.byteLength);
console.log(src.detached);
console.log(moved.byteLength);
console.log(moved === src);

let writeThrew = false;
try {
  view[0] = 1;
} catch (e) {
  writeThrew = true;
}
console.log(writeThrew);
console.log(view[0]);

try {
  view.set([1]);
} catch (e) {
  console.log(e.constructor.name);
}
```

请说出每行输出，并解释 transfer 与结构化克隆（拷贝）的本质区别。

**参考答案**：

输出：

```
0
true
8
false
false
undefined
TypeError
```

解释：

- `src.transfer()` 把底层内存的**所有权**移交给新 ArrayBuffer：原 buffer 立即进入 **detached（分离）**状态，`byteLength` 变 0，`detached` 为 true。
- `moved` 是一个新 ArrayBuffer 对象（`moved === src` 为 false），但接管了**同一块内存**，没有发生拷贝。
- 基于已分离 buffer 的视图同步失效，但失效方式有层次：**按索引读取返回 `undefined`、按索引写入被静默忽略（不抛错）**；而 `view.set()` 这类方法调用会抛 `TypeError`。这也是面试中最容易答错的一点。

transfer vs 克隆的本质区别：

- **克隆（copy）**：把数据完整复制一份到接收方，发送方保留原数据，成本是 O(n) 的时间和双倍内存峰值。
- **转移（transfer）**：只移交内存所有权，零拷贝 O(1)，代价是发送方的 buffer 立刻失效。`postMessage(data, [transferList])` 和 `structuredClone(data, { transfer })` 都用这个机制，是主线程与 Worker 之间传递大数据（如图像、音频 buffer）的标准优化手段。

**评分维度**：
- 输出正确（40%）：byteLength 0、detached true、视图读写行为
- 所有权语义（35%）：能说出"零拷贝、移交所有权、原 buffer 失效"
- 应用认知（25%）：知道 postMessage 的 transferList 用途

**常见错误**：
- 认为 transfer 后原 buffer 数据还能正常读（detached 后按索引读是 `undefined`）。
- 认为对 detached 视图按索引写入会抛错（实际静默忽略，只有 `set()` 这类方法才抛 TypeError）。
- 认为 `moved === src`（是新对象，只是接管同一块内存）。
- 对已分离的 buffer 再次 transfer，没意识到会抛 TypeError。

**延伸追问**：
- `ArrayBuffer.prototype.transfer(newLength)` 传参数时可以改变长度吗？和可伸缩（resizable）buffer 有什么关系？
- transfer 列表里传一个普通对象会发生什么？（TypeError，只有 Transferable 类型可转移）

**相关题目**：
- [FB-01-CO-A-925 structuredClone 相比 JSON 方案解决了什么](#FB-01-CO-A-925)
- [FB-01-SC-A-928 主线程向 Worker 传 200MB 数据的方案](#FB-01-SC-A-928)

**参考资源**：
- [MDN - ArrayBuffer.prototype.transfer](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/transfer)
- [MDN - Transferable objects](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Transferable_objects)

**口头回答版**：
> 输出是 0、true、8、false、false、undefined、TypeError。transfer 是零拷贝移交内存所有权：原 buffer 立刻 detached、长度归零；基于它的视图按索引读是 undefined、写被静默忽略，只有 set 这类方法才抛 TypeError。新 buffer 是另一个对象但接管同一块内存。postMessage 的 transfer 列表就是这个机制，用来避免主线程和 Worker 之间传大数据时的 O(n) 拷贝和双倍内存峰值。

---

<a id="FB-01-SC-A-928"></a>
### FB-01-SC-A-928：主线程要把一个 200MB 的 ArrayBuffer 交给 Worker 处理，如何避免传输成为瓶颈？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：Web Worker、Transferable、SharedArrayBuffer、性能优化
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
一个视频编辑网页需要把 200MB 的解码帧数据（ArrayBuffer）发送给 Worker 做滤镜处理，再把结果取回。默认 `postMessage` 的拷贝开销无法接受。请给出传输方案设计，比较 transfer 与 SharedArrayBuffer 两条路线的适用性。

**参考答案**：

默认行为的问题：`postMessage(data)` 走结构化克隆，200MB 会完整复制一份——数百毫秒的序列化时间 + 双倍内存峰值（主线程和 Worker 各持一份），帧处理流水线直接卡死。

**路线一：Transferable 转移（首选，单向流水线）**

```js
// 主线程
worker.postMessage({ frame: buffer }, [buffer]);
// buffer 已 detached，主线程不能再访问；Worker 拿到原内存

// Worker 处理完后把结果转移回来
postMessage({ result: output }, [output]);
```

零拷贝 O(1)，适合"生产者 → 消费者"的单向所有权流转。注意点：转移后原侧 buffer 立即失效，UI 若还需要展示原帧，必须提前保留另一份或改从 Worker 回传；双向传输意味着每帧转移两次，要评估流水线节奏。

**路线二：SharedArrayBuffer 共享内存（适合多 Worker 或反复读写）**

```js
const shared = new SharedArrayBuffer(frameSize);
const view = new Uint8Array(shared);
view.set(frameData);
workerA.postMessage({ shared });
workerB.postMessage({ shared }); // 多个 Worker 同时读同一块内存
```

主线程和多个 Worker 访问**同一块物理内存**，零拷贝且可双向、多次读写。代价：

- 部署门槛：页面必须跨域隔离（响应头 `Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: require-corp`），否则 API 不可用。
- 并发安全：多线程同时写必须用 `Atomics` 做同步（`Atomics.store` / `wait` / `notify`），否则数据竞争导致结果错乱。

选型结论：本场景是典型单向流水线，**优先 transfer**——无部署门槛、无并发问题；只有当数据要被多个 Worker 并行消费、或主线程需要反复增量读写同一块数据时，才上 SharedArrayBuffer + Atomics。

**评分维度**：
- 问题定位（20%）：知道默认 postMessage 是 O(n) 拷贝 + 双倍内存
- transfer 方案（30%）：写法正确、知道原侧失效的约束
- SAB 方案（30%）：共享语义、COOP/COEP 门槛、Atomics 同步
- 选型论证（20%）：能按"单向流水线 vs 多方共享"给出取舍

**常见错误**：
- 用 transfer 传完后主线程继续读原 buffer，发现数据"丢了"。
- 直接用 SharedArrayBuffer 却不配置 COOP/COEP，线上 API 不可用。
- 多 Worker 共享写入时不用 Atomics，出现数据竞争却怪"Worker 有 bug"。
- 在 transfer 列表里传 TypedArray 视图（应传底层 `view.buffer`）。

**延伸追问**：
- 帧率 30fps 下每帧都要新建 200MB buffer 吗？如何设计 buffer 池复用？
- 跨域隔离（COEP）对页面里第三方脚本和 iframe 有什么影响？

**相关题目**：
- [FB-01-CA-A-927 ArrayBuffer transfer 之后的行为](#FB-01-CA-A-927)
- [FB-01-CO-A-013 ArrayBuffer、SharedArrayBuffer 和 Atomics 各是什么](#FB-01-CO-A-013)

**参考资源**：
- [MDN - Transferable objects](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Transferable_objects)
- [MDN - SharedArrayBuffer](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer)

**口头回答版**：
> 默认 postMessage 是结构化克隆，200MB 要完整拷贝一次，时间和内存都不可接受。首选 transfer 零拷贝移交所有权，适合单向流水线，代价是原侧 buffer 立刻失效。如果多个 Worker 要并行消费或反复读写，才用 SharedArrayBuffer 共享同一块内存，但需要 COOP/COEP 跨域隔离，多线程写入必须配 Atomics 同步。本场景是单向流水线，选 transfer。

---

<a id="FB-01-CO-B-929"></a>
### FB-01-CO-B-929：Web Worker 是什么？它和主线程之间有哪些通信方式？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript、03 Browser
**标签**：Web Worker、postMessage、多线程、MessageChannel
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 Web Worker 的定位、能力边界（能做什么、不能做什么），以及它与主线程之间的通信方式。

**参考答案**：

Web Worker 让 JS 在**独立于主线程的后台线程**中运行，用于把 CPU 密集型计算（大数据处理、加解密、图像处理）移出主线程，避免阻塞 UI 渲染和交互。

能力边界：

- **不能**访问 DOM、`window`、`document`、alert 等 UI 相关 API（Worker 全局是 `DedicatedWorkerGlobalScope`，通过 `self` 访问）。
- **可以**用 `fetch` / `XMLHttpRequest`、WebSocket、IndexedDB、`importScripts()` 加载脚本、定时器、`crypto` 等。
- 与主线程**不共享 JS 对象和内存**（SharedArrayBuffer 除外），数据靠消息传递。

通信方式：

1. **`postMessage` + `onmessage`（最常用）**：双向异步消息。数据默认走结构化克隆（拷贝），可传 Transferable 零拷贝。
   ```js
   // 主线程
   const worker = new Worker('./calc.js');
   worker.postMessage({ nums });
   worker.onmessage = e => console.log(e.data);
   // calc.js 内部
   onmessage = e => postMessage(e.data.nums.reduce((a, b) => a + b));
   ```
2. **MessageChannel / MessagePort**：建立独立管道，适合多个上下文（页面、iframe、Worker）间分组通信。
3. **BroadcastChannel**：同源下多个上下文（标签页、Worker）广播订阅。
4. **SharedArrayBuffer + Atomics**：真正的共享内存，需要跨域隔离，用于高频数据交换。

补充：还有 `ServiceWorker`（网络代理，生命周期独立于页面）和 `SharedWorker`（多标签页共享一个 Worker），定位与 Dedicated Worker 不同。

**评分维度**：
- 定位与价值（30%）：后台线程、卸载 CPU 密集任务
- 能力边界（35%）：无 DOM/window、有 fetch/IDB、全局是 self
- 通信方式（35%）：至少说出 postMessage 和 SharedArrayBuffer 两种

**常见错误**：
- 在 Worker 里写 `document.querySelector`，报错后不知道 Worker 没有 DOM。
- 认为 postMessage 传对象传的是引用（默认是结构化克隆的拷贝，改一边不影响另一边）。
- 混淆 Web Worker 与 Service Worker：前者为计算卸载而生，后者为网络拦截/离线缓存而生。

**延伸追问**：
- Worker 里抛出的未捕获错误，主线程如何感知？（`worker.onerror`）
- 不用构建工具时，如何在单文件里内联一个 Worker？（Blob URL）

**相关题目**：
- [FB-01-PE-A-930 迁移计算到 Web Worker 的收益与成本评估](#FB-01-PE-A-930)
- [FB-01-CO-A-013 ArrayBuffer、SharedArrayBuffer 和 Atomics 各是什么](#FB-01-CO-A-013)

**参考资源**：
- [MDN - Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)

**口头回答版**：
> Web Worker 是独立后台线程，把 CPU 密集计算移出主线程防止卡顿。它不能访问 DOM 和 window，全局对象是 self，但可以用 fetch、IndexedDB、importScripts。和主线程不共享对象，通信主要靠 postMessage 双向消息，数据默认结构化克隆拷贝；高频场景用 MessageChannel、BroadcastChannel，或者 SharedArrayBuffer 加 Atomics 共享内存。

---

<a id="FB-01-PE-A-930"></a>
### FB-01-PE-A-930：把 50 万条数据的排序聚合迁移到 Web Worker，如何评估收益与成本？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、03 Browser
**标签**：Web Worker、性能优化、多线程、传输成本
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
列表页要对 50 万条记录做一次排序 + 聚合统计，主线程实测耗时约 800ms，期间页面完全卡死。团队提议迁移到 Web Worker。请给出评估框架：迁移能带来什么收益、要付出哪些成本、什么情况下不该迁移，以及如何量化验证。

**参考答案**：

**收益侧**：

- 主线程解放：800ms 的计算移走后，输入响应、滚动、动画不再被阻塞——用户感知收益远大于计算本身省下的时间（计算总时长并不会变快，单线程 JS 换个线程跑速度相近）。
- 可并行：若任务可拆分（如分片统计后合并），多 Worker 才能真正缩短墙钟时间，粗略按核数线性加速但要扣掉调度开销。

**成本侧**：

- **传输成本**：数据进出 Worker 默认结构化克隆。50 万条对象的数组拷贝一次可能就要几百毫秒和翻倍内存——如果传输耗时接近计算耗时，迁移可能净亏损。对策：数据尽量以 TypedArray/ArrayBuffer 形态传输并用 transfer 零拷贝；或让 Worker 自己拉取数据（fetch/IndexedDB）而不是从主线程搬运。
- **启动开销**：`new Worker()` 加载脚本有数毫秒到几十毫秒成本，短任务不划算；应池化复用 Worker。
- **工程复杂度**：构建配置（worker 文件打包）、调试链路、错误传播（`onerror`）、与框架状态同步都要额外投入。

**不该迁移的情形**：计算本身 <50ms（长任务阈值以下用户无感）；数据进出量大于计算量；任务依赖大量 DOM/上下文（Worker 里根本没有）。

**量化验证**：

1. 迁移前：用 `performance.mark/measure` 记录计算耗时，用 PerformanceObserver 统计交互期间的 longtask 总时长和最长任务。
2. 迁移后：对比两组指标——计算总耗时（Worker 内计时 + 传输计时）、主线程 longtask 是否消失、INP/交互延迟是否改善。
3. 灰度对比两组的 P95 交互耗时，确认收益大于传输与启动成本后再全量。

**评分维度**：
- 收益认知（30%）：知道收益是主线程解放而非计算加速
- 成本分析（35%）：传输拷贝成本、启动开销、工程复杂度至少两项
- 负向判断（20%）：能说出不该迁移的反例场景
- 验证方法（15%）：有迁移前后指标对比的意识

**常见错误**：
- 认为"放进 Worker 计算就变快了"（单线程计算速度不变，快的是主线程的响应性）。
- 把 50 万个对象直接 postMessage 过去，没算结构化克隆的拷贝成本，迁移后总耗时反而更长。
- 每次任务都 `new Worker()`，启动开销叠加在关键路径上。
- 只验证"计算耗时"一个数字，不验证主线程 longtask 和交互延迟是否真正改善。

**延伸追问**：
- 如果数据本来就在 IndexedDB 里，架构上更优的搬运方式是什么？（Worker 直接读 IDB，数据不过主线程）
- 任务可拆分时，如何决定 Worker 数量？（navigator.hardwareConcurrency、任务粒度）

**相关题目**：
- [FB-01-CO-B-929 Web Worker 是什么？有哪些通信方式](#FB-01-CO-B-929)
- [FB-01-SC-A-928 主线程向 Worker 传 200MB 数据的方案](#FB-01-SC-A-928)
- [FB-01-PE-A-918 用 PerformanceObserver 采集长任务](#FB-01-PE-A-918)

**参考资源**：
- [MDN - Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)
- [MDN - Transferable objects](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Transferable_objects)

**口头回答版**：
> 迁移的收益是解放主线程的响应性，不是计算本身变快。成本主要是数据进出的结构化克隆开销、Worker 启动成本和工程复杂度——50 万条对象拷贝一次可能就抵消收益，所以要让数据以 ArrayBuffer 加 transfer 传输，或者让 Worker 自己从 IndexedDB 拉数据。计算小于 50ms、数据传输大于计算量的任务不该迁。验证方法是迁移前后对比计算总耗时、主线程 longtask 和交互 P95，确认收益为证再全量。
