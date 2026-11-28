# JavaScript 核心

> 本文件是 **JavaScript 核心** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **28** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 类型与比较

- **Q**：`==` 和 `===` 的区别？什么情况下推荐用 `==`？  
  **A**：`==` 比较前做隐式类型转换（ToPrimitive/ToNumber 规则），`===` 不转换、类型和值都相等才为 true。唯一推荐用 `==` 的场景是 `x == null`，可同时匹配 null 和 undefined，其余一律用 `===`。[详细解析](../by-domain/01-javascript.md#FB-01-CA-B-001)
- **Q**：`null` 和 `undefined` 的区别？  
  **A**：`undefined` 表示"未赋值"：变量声明未初始化、函数无 return、访问不存在的属性；`null` 表示"刻意置空的对象引用"，需主动赋值。`typeof null === 'object'` 是历史 bug，`null == undefined` 为 true 但 `===` 为 false。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-007)
- **Q**：`typeof` 和 `instanceof` 各自能判断什么？局限是什么？  
  **A**：`typeof` 返回原始类型字符串，可区分 7 种原始类型和 function，但 `typeof null === 'object'`，且无法区分数组/日期等引用类型。`instanceof` 沿原型链查找 `Constructor.prototype`，只适合引用类型，跨 iframe/Realm 会失效。稳妥方案：`Array.isArray` 与 `Object.prototype.toString.call`。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-020)
- **Q**：为什么 `0.1 + 0.2 !== 0.3`？如何处理浮点精度问题？  
  **A**：IEEE 754 双精度浮点无法精确表示 0.1 和 0.2，累加后产生误差，结果为 0.30000000000000004。处理：放大成整数运算再除回；用容差比较 `Math.abs(a-b) < Number.EPSILON`；金额以"分"为最小单位或用 decimal.js / big.js。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-021)
- **Q**：`Object.is` 与 `===` 有什么区别？  
  **A**：仅两处不同：`Object.is(NaN, NaN)` 为 true（`===` 为 false）；`Object.is(+0, -0)` 为 false（`===` 为 true）。其余行为与 `===` 一致。React 内部用 `Object.is` 比较依赖和 state 是否变化。[详细解析](../by-domain/01-javascript.md#FB-01-CO-A-012)

## 作用域·闭包·this

- **Q**：`var`、`let`、`const` 的区别与变量提升？  
  **A**：`var` 提升到函数顶部并初始化为 undefined，可重复声明、无块级作用域；`let`/`const` 也提升但处于暂时性死区（TDZ），声明前访问抛 ReferenceError，有块级作用域；`const` 声明时必须初始化，绑定不可重新赋值（对象内部属性仍可改）。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-002)
- **Q**：解释闭包及其实际应用场景。  
  **A**：闭包 = 函数 + 其定义时的词法作用域引用：外层函数返回后，内部函数仍能访问外层变量。应用：私有变量、柯里化、防抖节流、回调保存现场。坑：循环中用 `var` 会共享同一变量（改 `let` 或 IIFE）；不再使用的闭包引用要释放，避免内存泄漏。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-003)
- **Q**：什么是作用域和作用域链？JS 有哪几种作用域？  
  **A**：作用域决定标识符可见范围，JS 有全局、函数、块级（`let`/`const`）、模块四种。查找变量时沿"当前 → 外层 → 全局"逐级向上，形成作用域链；链条在函数**定义时**就确定（词法作用域），与调用位置无关；最终找不到则抛 ReferenceError。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-024)
- **Q**：`this` 的指向规则（优先级从高到低）？  
  **A**：new 绑定 > 显式绑定（call/apply/bind）> 隐式绑定（`obj.fn()`，this 指向 obj）> 默认绑定（非严格模式为全局对象，严格模式为 undefined）。箭头函数没有自己的 this，捕获定义处外层 this。回调中 this 丢失用箭头函数或 bind 修复。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-005)
- **Q**：`call`、`apply`、`bind` 的区别？  
  **A**：三者都改变 this：`call(thisArg, ...args)` 立即调用、参数逐个传；`apply(thisArg, [args])` 立即调用、参数数组传；`bind` 不执行，返回绑定了 this 和预设参数的新函数，且绑定后不可再改。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-028)
- **Q**：为什么把对象方法赋值给变量再调用，`this` 会丢失？  
  **A**：`this` 在隐式绑定时取决于**调用位置**的对象。`const fn = obj.method` 只复制了函数引用，`fn()` 是独立调用，this 按默认绑定规则走（严格模式下为 undefined）。修复：`fn.bind(obj)`、箭头函数包裹、或保持 `obj.method()` 调用形式。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-027)
- **Q**：什么是 IIFE？ES6 之后还需要它吗？  
  **A**：IIFE（立即执行函数表达式）用函数作用域隔离变量、避免污染全局，也可在循环中"锁定"每次迭代的值。ES6 后有了块级作用域（`let`/`const`）和模块作用域，隔离变量的需求大幅减少，但 IIFE 在需要立即执行的初始化、旧代码兼容中仍常见。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-026)

## 原型与拷贝

- **Q**：什么是原型和原型链？  
  **A**：每个对象有内部属性 `[[Prototype]]`（即 `__proto__`），指向其构造函数的 `prototype`。访问属性时沿 `__proto__` 逐级向上查找，直到 `null`，这条链就是原型链。关键等式：`obj.__proto__ === F.prototype`；`Object.prototype.__proto__ === null` 是链的终点。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-010)
- **Q**：`new` 操作符具体做了哪些事？  
  **A**：口诀"建对象、接原型、绑 this、返对象"：① 创建空对象，原型指向 `F.prototype`；② 以该对象为 this 执行构造函数；③ 若构造函数返回对象则返回它，否则返回新建对象。[详细解析](../by-domain/01-javascript.md#FB-01-CO-A-007)
- **Q**：深拷贝与浅拷贝的区别？如何实现？  
  **A**：浅拷贝只复制第一层（`Object.assign`、展开运算符、`slice`），嵌套对象仍共享引用。深拷贝递归复制所有层级：`JSON.parse(JSON.stringify())` 简单但丢失 undefined/function/Symbol/Date 且不支持循环引用；`structuredClone` 支持多数类型和循环引用；特殊场景手写递归 + WeakMap 记录已拷贝对象防循环。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-008)
- **Q**：`structuredClone` 相比 JSON 序列化解决了什么？还有什么不能拷贝？  
  **A**：原生深拷贝 API，支持 Date、Map、Set、RegExp、ArrayBuffer 和循环引用。仍不能拷贝：函数、DOM 节点、Symbol、getter/setter 与属性描述符，原型链会被抹平为普通对象。浏览器与 Node 17+ 可用。[详细解析](../by-domain/01-javascript.md#FB-01-CO-A-038)

## 异步与事件循环

- **Q**：宏任务和微任务分别有哪些？事件循环的执行顺序？  
  **A**：宏任务：script 整体、setTimeout/setInterval、I/O、UI 渲染；微任务：Promise.then/catch/finally、queueMicrotask、MutationObserver（Node 中 process.nextTick 优先级最高）。规则：执行完一个宏任务 → 清空**全部**微任务 →（浏览器）渲染 → 取下一个宏任务。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-029)
- **Q**：为什么说 Promise 的状态是不可逆的？executor 多次 resolve 会怎样？  
  **A**：Promise 一旦从 pending 变为 fulfilled 或 rejected 即定型（settled），不可再变；executor 中多次调用 resolve/reject 只有第一次生效。executor 同步执行，then 回调异步进入微任务；错误沿链向下传递直到被 catch 捕获。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-030)
- **Q**：Promise 链式调用的原理？  
  **A**：`then`/`catch` 每次返回一个**新 Promise**，其状态由回调返回值决定：返回普通值 → fulfilled（值）；返回 Promise → 跟随其状态；抛错 → rejected。回调不返回值时下一环收到 undefined；无参 then 会让值"穿透"继续下传。[详细解析](../by-domain/01-javascript.md#FB-01-CO-A-001)
- **Q**：async 函数的返回值是什么？await 后面能跟非 Promise 吗？  
  **A**：async 函数总是返回 Promise：`return` 普通值会被包成 `Promise.resolve(值)`，return Promise 则接管其状态，抛错变为 rejected。await 可接任意值，非 Promise 等同 `await Promise.resolve(值)`，并让出后续代码到微任务队列。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-031)
- **Q**：`?.`、`??` 与 `||` 的区别？  
  **A**：`a?.b` 仅当 a 为 null/undefined 时短路返回 undefined。`??` 只在左侧为 null/undefined 时取右值；`||` 对一切 falsy（0、''、false）都取右值——处理"0 是合法值"的场景必须用 `??`。`??` 不能直接与 `&&`/`||` 混用，需加括号。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-035)

## 集合、代理与手写

- **Q**：`Map`、`Set`、`WeakMap`、`WeakSet` 的区别与使用场景？  
  **A**：Map 键可为任意类型、有序、有 size；Set 存唯一值（去重基于 SameValueZero，可去重 NaN）。WeakMap/WeakSet 键必须是对象（或注册 Symbol），弱引用不阻止 GC，无 size、不可遍历，适合做私有数据和 DOM 元数据缓存，避免内存泄漏。[详细解析](../by-domain/01-javascript.md#FB-01-CO-A-005)
- **Q**：`Object.defineProperty` 和 `Proxy` 的区别？  
  **A**：defineProperty 劫持单个已有属性的 getter/setter，无法监听新增/删除属性、数组下标和 length（Vue2 响应式缺陷的根源）。Proxy 代理整个对象，可拦截 get/set/has/deleteProperty/apply 等 13 种操作，天然支持新增属性和数组（Vue3 采用），缺点是无法 polyfill。[详细解析](../by-domain/01-javascript.md#FB-01-CO-A-003)
- **Q**：什么是事件委托？适合什么场景？  
  **A**：利用事件冒泡，把子元素的监听挂到共同祖先上，用 `event.target`（配合 `closest()`）判断来源。优点：减少监听器数量、天然支持动态新增的子元素。注意 focus/blur 等不冒泡事件需在捕获阶段委托。[详细解析](../by-domain/01-javascript.md#FB-01-CO-B-009)
- **Q**：CommonJS 和 ES Module 的核心区别？循环依赖时行为有何不同？  
  **A**：CJS 运行时加载、导出值的拷贝、同步执行、可条件加载；ESM 编译时静态分析、导出是**动态绑定**（live binding）、顶层 import、支持 tree-shaking。循环依赖下 CJS 拿到"已执行部分"的导出快照，ESM 拿到的是绑定，使用时读取当前值。[详细解析](../by-domain/01-javascript.md#FB-01-CO-A-008)
- **Q**：手写数组去重的要点？  
  **A**：最简 `[...new Set(arr)]`（基于 SameValueZero，可去重 NaN，对象按引用比较）；对象数组按键去重用 Map 记录 seen 键并保留首次出现顺序。若用 `indexOf`/`includes` 方案注意 NaN 识别差异：`indexOf` 找不到 NaN，`includes` 可以。[详细解析](../by-domain/01-javascript.md#FB-01-CD-B-001)
- **Q**：手写 `Array.prototype.flat` 的要点？  
  **A**：递归遍历数组：元素是数组则递归展开拼接，否则收集；加 `depth` 参数控制展开层级，`Infinity` 表示全部打平。也可用 reduce + concat 或栈迭代。注意稀疏数组会被跳过（原生行为），与 `Symbol.isConcatSpreadable` 的边界。[详细解析](../by-domain/01-javascript.md#FB-01-CD-B-003)
- **Q**：手写 promisify（把 error-first 回调函数转成返回 Promise）的要点？  
  **A**：返回新函数，内部 `new Promise((resolve, reject) => fn.apply(this, [...args, (err, data) => err ? reject(err) : resolve(data)]))`。关键点：透传参数、保留原函数的 this 上下文、error-first 回调中 err 非空即 reject。Node 内置 `util.promisify` 可直接用。[详细解析](../by-domain/01-javascript.md#FB-01-CD-B-005)
