# JavaScript 面试题

> 本题库共收录 **244** 道面试题（基础 103 / 进阶 112 / 深入 24 / 架构 5）。
> 本文件收录 JavaScript 相关面试题，目标题量 300 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题。
> 难度覆盖：基础、进阶、深入、架构。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（103 道）{#basic}

<a id="FB-01-CO-B-001"></a>
### FB-01-CO-B-001：JavaScript 有哪些数据类型？如何区分原始类型和引用类型？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：数据类型、原始类型、引用类型
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说出 JavaScript 中的数据类型，并解释原始类型和引用类型的区别。

**参考答案**：

JavaScript 有 8 种数据类型：

- 原始类型（Primitive）：`string`、`number`、`boolean`、`null`、`undefined`、`symbol`、`bigint`
- 引用类型（Reference）：`object`（包括 Object、Array、Function、Date、RegExp 等）

区别：

- 原始类型存储的是值本身，赋值时拷贝值。
- 引用类型存储的是指向堆内存的引用，赋值时拷贝引用，多个变量可能指向同一块内存。

```js
let a = 1;
let b = a;
b = 2;
console.log(a); // 1

let obj1 = { x: 1 };
let obj2 = obj1;
obj2.x = 2;
console.log(obj1.x); // 2
```

**评分维度**：
- 完整列出 8 种类型（40%）
- 解释赋值/拷贝差异（40%）
- 能举例说明（20%）

**常见错误**：
- 把 `null` 说成对象类型（历史遗留 bug，但 typeof null === 'object'）
- 忽略 `bigint` 和 `symbol`

**延伸追问**：
- `typeof null` 为什么返回 `'object'`？这是 bug 吗？
- `Object.prototype.toString.call()` 和 `typeof` 有什么区别？

**相关题目**：
- [FB-01-CA-B-001 `==` 和 `===` 的区别](#FB-01-CA-B-001)

**参考资源**：
- [MDN - Data types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Data_structures)

**口头回答版**：
> JavaScript 有 8 种数据类型： - 原始类型（Primitive）：string、number、boolean、null、undefined、symbol、bigint - 引用类型（Reference）：object（包括 Object、Array、Function、Date、RegExp 等） - 原始类型存储的是值本身，赋值时拷贝值。

---

<a id="FB-01-CA-B-001"></a>
### FB-01-CA-B-001：`==` 和 `===` 的区别？什么情况下推荐使用 `==`？

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：相等比较、类型转换、严格相等
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 `==` 和 `===` 的区别，并说明是否推荐使用 `==`。

**参考答案**：

- `===` 是严格相等，要求类型和值都相同，不会做类型转换。
- `==` 是抽象相等，会做类型转换后再比较。

推荐始终使用 `===` / `!==`，避免隐式转换带来的意外结果，例如：

```js
[] == ![] // true
'' == false // true
null == undefined // true
```

极少数场景可用 `==`，例如判断 `null` 或 `undefined`：

```js
x == null // 等价于 x === null || x === undefined
```

**评分维度**：
- 说清类型转换差异（40%）
- 举例说明隐式转换坑点（30%）
- 提到 `== null` 的合理使用场景（30%）

**常见错误**：
- 认为 `==` 永远不能用
- 说不出 `null == undefined` 为 true 的场景

**延伸追问**：
- `[] == ![]` 为什么为 true？请一步步分析。
- `NaN === NaN` 为什么是 false？如何判断 NaN？

**参考资源**：
- [MDN - Equality comparisons](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Equality_comparisons_and_sameness)

**口头回答版**：
> - === 是严格相等，要求类型和值都相同，不会做类型转换。 - == 是抽象相等，会做类型转换后再比较。 推荐始终使用 === / !==，避免隐式转换带来的意外结果，例如： 极少数场景可用 ==，例如判断 null 或 undefined：

---

<a id="FB-01-CO-B-002"></a>
### FB-01-CO-B-002：什么是变量提升？`let`、`const`、`var` 的区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：变量提升、作用域、TDZ、var、let、const
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释变量提升，并比较 `var`、`let`、`const` 的区别。

**参考答案**：

变量提升：变量和函数声明在编译阶段被移动到作用域顶部，但赋值留在原地。

- `var`：函数作用域，存在提升，可重复声明，可重新赋值。
- `let`：块级作用域，存在提升但处于 TDZ（暂时性死区），访问会报 ReferenceError；不可重复声明，可重新赋值。
- `const`：块级作用域，存在提升但处于 TDZ；不可重复声明，声明时必须初始化，且不能重新绑定（但对象属性可变）。

```js
console.log(a); // undefined
var a = 1;

console.log(b); // ReferenceError
let b = 2;
```

**评分维度**：
- 解释变量提升概念（25%）
- 区分作用域、TDZ、重复声明、可变性（50%）
- 能写出 TDZ 示例（25%）

**常见错误**：
- 认为 `let` / `const` 没有提升
- 认为 `const` 声明的对象完全不可变

**延伸追问**：
- 函数声明和函数表达式在提升上有什么区别？
- `const obj = {}; obj.a = 1;` 可以吗？为什么？

**参考资源**：
- [MDN - let](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/let)

**口头回答版**：
> 变量提升：变量和函数声明在编译阶段被移动到作用域顶部，但赋值留在原地。 - var：函数作用域，存在提升，可重复声明，可重新赋值。 - let：块级作用域，存在提升但处于 TDZ（暂时性死区），访问会报 ReferenceError；不可重复声明，可重新赋值。 - const：块级作用域，存在提升但处于 TDZ；不可重复声明，声明时必须初始化，且不能重新绑定（但对象属性可变）。

---

<a id="FB-01-CO-B-003"></a>
### FB-01-CO-B-003：解释一下闭包，并举一个实际应用场景。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：闭包、作用域、私有变量
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是闭包？请举例说明一个实际应用场景。

**参考答案**：

闭包：函数能够记住并访问它词法作用域中的变量，即使该函数在当前作用域外执行。

应用场景：

1. 模块模式：隐藏内部变量，暴露接口。
2. 防抖/节流：保存定时器状态。
3. 计数器/缓存：保持私有状态。

```js
function makeCounter() {
  let count = 0;
  return {
    increment: () => ++count,
    decrement: () => --count,
    get: () => count
  };
}

const counter = makeCounter();
counter.increment();
console.log(counter.get()); // 1
```

**评分维度**：
- 定义准确（40%）
- 至少举出一个实际应用（30%）
- 提到内存泄漏风险（30%）

**常见错误**：
- 把闭包简单等同于"函数套函数"
- 忽略闭包导致的内存泄漏风险

**延伸追问**：
- 闭包为什么可能导致内存泄漏？如何避免？
- React 的 useEffect 闭包陷阱是什么？

**参考资源**：
- [MDN - Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)

**口头回答版**：
> 闭包：函数能够记住并访问它词法作用域中的变量，即使该函数在当前作用域外执行。 模块模式：隐藏内部变量，暴露接口。 防抖/节流：保存定时器状态。 计数器/缓存：保持私有状态。

---

<a id="FB-01-CO-B-004"></a>
### FB-01-CO-B-004：箭头函数和普通函数的区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：箭头函数、this、arguments、构造函数
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说出箭头函数和普通函数的主要区别。

**参考答案**：

1. **this 绑定**：箭头函数没有自己的 `this`，继承外层作用域的 `this`；普通函数的 `this` 由调用方式决定。
2. **arguments 对象**：箭头函数没有 `arguments` 对象，可用 rest 参数代替。
3. **构造函数**：箭头函数不能作为构造函数，不能用 `new`。
4. **prototype**：箭头函数没有 `prototype` 属性。
5. **简写语法**：箭头函数可省略 `function` 关键字和花括号。

```js
const obj = {
  name: 'Tom',
  sayHi: () => console.log(this.name),
  sayHello() { console.log(this.name); }
};
obj.sayHi();      // undefined（this 指向外层）
obj.sayHello();   // Tom
```

**评分维度**：
- 说出 this 差异（40%）
- 说出 arguments/构造函数/prototype 差异（40%）
- 能举例说明（20%）

**常见错误**：
- 认为箭头函数的 this 完全不能改变
- 在对象方法中误用箭头函数导致 this 错误

**延伸追问**：
- 箭头函数可以用 call / apply / bind 改变 this 吗？
- 在 React class 组件中，为什么需要 bind 方法？

**参考资源**：
- [MDN - Arrow functions](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

**口头回答版**：
> this 绑定：箭头函数没有自己的 this，继承外层作用域的 this；普通函数的 this 由调用方式决定。 arguments 对象：箭头函数没有 arguments 对象，可用 rest 参数代替。 构造函数：箭头函数不能作为构造函数，不能用 new。 prototype：箭头函数没有 prototype 属性。

---

<a id="FB-01-CA-B-002"></a>
### FB-01-CA-B-002：下面代码的输出是什么？（变量提升与函数声明覆盖）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：变量提升、函数声明、作用域
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(a);
console.log(b);
console.log(foo());

var a = 1;
let b = 2;

function foo() {
  return 'foo';
}

var foo = function() {
  return 'bar';
};
```

请说出每一行 `console.log` 的输出。

**参考答案**：

输出顺序：

```
undefined
ReferenceError: Cannot access 'b' before initialization
foo
```

解释：

1. `var a` 被提升，初始化为 `undefined`，所以第一行输出 `undefined`。
2. `let b` 被提升但处于 TDZ，访问会报 `ReferenceError`，程序在此处抛出错误，后续代码不再执行。
3. 如果程序继续执行，`function foo` 声明被提升，所以 `foo()` 输出 `'foo'`。
4. 后续 `var foo = function() {...}` 会把 `foo` 重新赋值为函数表达式。

**评分维度**：
- 正确分析 `var` 提升（30%）
- 正确分析 `let` TDZ（40%）
- 区分函数声明和函数表达式提升（30%）

**常见错误**：
- 认为 `let` 完全没有提升
- 认为函数表达式也会被提升

**延伸追问**：
- 如果 `var foo = function() {...}` 提升到顶部，会发生什么？
- 在严格模式下，变量提升行为有变化吗？

**口头回答版**：
> var a 被提升，初始化为 undefined，所以第一行输出 undefined。 let b 被提升但处于 TDZ，访问会报 ReferenceError，程序在此处抛出错误，后续代码不再执行。 如果程序继续执行，function foo 声明被提升，所以 foo() 输出 'foo'。 后续 var foo = function() {...} 会把 foo 重新赋值为函数表达式。

---

<a id="FB-01-CO-B-005"></a>
### FB-01-CO-B-005：解释 `this` 的指向规则。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：this、绑定规则、call、apply、bind
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 JavaScript 中 `this` 的指向规则。

**参考答案**：

`this` 的指向由函数的调用方式决定：

1. **默认绑定**：独立函数调用，`this` 指向全局对象（严格模式为 `undefined`）。
2. **隐式绑定**：作为对象方法调用，`this` 指向调用它的对象。
3. **显式绑定**：通过 `call`、`apply`、`bind` 指定 `this`。
4. **new 绑定**：构造函数中的 `this` 指向新创建的实例。
5. **箭头函数**：没有自己的 `this`，继承外层词法作用域的 `this`。

```js
function foo() { console.log(this); }
foo(); // 全局对象

const obj = { foo };
obj.foo(); // obj

foo.call({ a: 1 }); // { a: 1 }

new foo(); // foo 实例
```

**评分维度**：
- 说出 4 种绑定规则（50%）
- 说明箭头函数特殊性（25%）
- 能举例说明（25%）

**常见错误**：
- 认为 this 指向函数本身或定义位置
- 忽略严格模式下的差异

**延伸追问**：
- `call`、`apply`、`bind` 的区别是什么？
- 如何实现一个自己的 `bind`？

**相关题目**：
- [FB-01-CD-A-001 手写 bind 函数](#FB-01-CD-A-001)

**口头回答版**：
> this 的指向由函数的调用方式决定： 默认绑定：独立函数调用，this 指向全局对象（严格模式为 undefined）。 隐式绑定：作为对象方法调用，this 指向调用它的对象。 显式绑定：通过 call、apply、bind 指定 this。

---

<a id="FB-01-CD-B-001"></a>
### FB-01-CD-B-001：手写一个数组去重函数。

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：数组去重、Set、filter
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请写一个函数 `unique(arr)`，实现数组去重。要求：

1. 使用 ES6+ 方式实现一种。
2. 使用 ES5 方式实现一种。
3. 说明两种方法的优劣。

**参考答案**：

ES6+ 方式：

```js
function unique(arr) {
  return [...new Set(arr)];
}
```

ES5 方式：

```js
function unique(arr) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (result.indexOf(arr[i]) === -1) {
      result.push(arr[i]);
    }
  }
  return result;
}
```

优劣：

- `Set` 方式简洁，时间复杂度 O(n)，但不能去重对象（引用类型）。
- ES5 方式兼容性好，时间复杂度 O(n²)，同样不能处理对象去重。

**评分维度**：
- 写出两种实现（50%）
- 分析时间复杂度（25%）
- 说明对象去重问题（25%）

**常见错误**：
- 忽略 `NaN` 的去重（Set 可以正确处理 NaN）
- 对象去重期望按值比较

**延伸追问**：
- 如果要对对象数组按某个字段去重，怎么做？
- 如果数组很大（百万级），如何优化去重性能？

**口头回答版**：
> - Set 方式简洁，时间复杂度 O(n)，但不能去重对象（引用类型）。 - ES5 方式兼容性好，时间复杂度 O(n²)，同样不能处理对象去重。

---

<a id="FB-01-CA-B-003"></a>
### FB-01-CA-B-003：下面代码的输出是什么？（`==` 隐式类型转换）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：类型转换、比较运算、隐式转换
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log([] == false);
console.log({} == false);
console.log('' == false);
console.log(null == undefined);
console.log(null === undefined);
```

请说出每行输出。

**参考答案**：

```
true
false
true
true
false
```

解释：

- `[] == false`：`[]` 转数字为 0，`false` 转数字为 0，相等。
- `{} == false`：`{}` 转字符串为 `'[object Object]'`，再转数字为 `NaN`，不相等。
- `'' == false`：都转数字为 0，相等。
- `null == undefined`：ECMAScript 规定两者相等。
- `null === undefined`：类型不同，严格不等。

**评分维度**：
- 正确分析 `[]` 和 `{}` 的转换差异（40%）
- 正确分析 `null` / `undefined`（30%）
- 解释 `==` 与 `===` 差异（30%）

**常见错误**：
- 认为 `{} == false` 也为 true
- 混淆 `null == undefined` 和 `null === undefined`

**口头回答版**：
> - [] == false：[] 转数字为 0，false 转数字为 0，相等。 - {} == false：{} 转字符串为 '[object Object]'，再转数字为 NaN，不相等。 - '' == false：都转数字为 0，相等。 - null == undefined：ECMAScript 规定两者相等。

---

<a id="FB-01-CO-B-006"></a>
### FB-01-CO-B-006：`map`、`filter`、`reduce` 的区别是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：数组方法、Map、filter、reduce
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 `map`、`filter`、`reduce` 的作用和区别，并各举一个例子。

**参考答案**：

- `map`：对数组每个元素执行回调，返回新数组，长度与原数组相同。
- `filter`：按条件筛选元素，返回满足条件的新数组。
- `reduce`：对数组元素进行累积计算，返回一个最终值。

```js
const arr = [1, 2, 3, 4];

arr.map(x => x * 2);      // [2, 4, 6, 8]
arr.filter(x => x > 2);   // [3, 4]
arr.reduce((sum, x) => sum + x, 0); // 10
```

**评分维度**：
- 说清三者作用（50%）
- 各举一例（30%）
- 说明是否改变原数组（20%）

**常见错误**：
- 在 `map` 里做副作用操作
- `reduce` 忘记传初始值

**延伸追问**：
- `map` 和 `forEach` 的区别？
- 如何用 `reduce` 实现 `map` 和 `filter`？

**口头回答版**：
> - map：对数组每个元素执行回调，返回新数组，长度与原数组相同。 - filter：按条件筛选元素，返回满足条件的新数组。 - reduce：对数组元素进行累积计算，返回一个最终值。

---

<a id="FB-01-CO-B-007"></a>
### FB-01-CO-B-007：`null` 和 `undefined` 的区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：null、undefined、空值
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 `null` 和 `undefined` 的区别。

**参考答案**：

语义定位不同：`undefined` 表示"还没有值"——变量声明未赋值、访问对象不存在的属性、函数没有 return 时，都由系统自动产生 `undefined`；`null` 表示"此处应该有值但为空"，需要程序员显式赋值，是有意的置空。

关键差异与坑：

```js
typeof undefined; // "undefined"
typeof null;      // "object"（历史 bug，改不了）
null == undefined;  // true（仅此一对宽松相等）
null === undefined; // false

// 默认参数与解构默认值只对 undefined 生效
function f(a = 1) { return a; }
f(undefined); // 1
f(null);      // null

// JSON 序列化差异
JSON.stringify({ a: undefined, b: null }); // '{"b":null}' —— undefined 字段被丢弃
```

工程实践：接口返回"无值"优先用 `null`（序列化可保留字段语义）；判断空值用 `x == null` 可同时覆盖两者（等价于 `x === null || x === undefined`），可选链 `?.` 对两者同样短路。用 `Map` 时注意 `get` 不存在键返回 `undefined`，与"值为 undefined"歧义，需用 `has` 区分。


**评分维度**：
- 说清语义差异（50%）
- 说明典型产生场景（30%）
- 提到 `typeof null === 'object'` 的历史 bug（20%）

**常见错误**：
- 认为两者完全相同
- 不知道 `typeof null` 的返回值

**口头回答版**：
> - undefined：表示"未定义"，变量声明未赋值、对象不存在的属性、函数无返回值时默认返回 undefined。 - null：表示"空值"，需要显式赋值，表示此处应该有值但目前为空。

---

<a id="FB-01-CA-B-004"></a>
### FB-01-CA-B-004：下面代码的输出是什么？（宏任务与微任务）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：setTimeout、事件循环、异步
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log('1');

setTimeout(() => console.log('2'), 0);

Promise.resolve().then(() => console.log('3'));

console.log('4');
```

请说出输出顺序。

**参考答案**：

输出顺序：`1 4 3 2`。

执行过程：

1. `console.log('1')` 同步执行，输出 1；
2. `setTimeout` 的回调进入**宏任务队列**等待；
3. `Promise.resolve().then` 的回调进入**微任务队列**等待；
4. `console.log('4')` 同步执行，输出 4；
5. 当前同步代码（第一个宏任务）执行完毕，事件循环**先清空整个微任务队列**，输出 3；
6. 微任务清空后（如有渲染时机则先渲染），再取下一个宏任务执行，输出 2。

背后的机制：事件循环每一轮处理"一个宏任务 → 清空所有微任务 →（可能）渲染"。微任务设计目的是让 Promise 回调在当前同步代码结束后、下一次渲染和下一个宏任务之前尽快执行，因此优先级高于 `setTimeout`。

延伸边界：如果 `then` 回调里再注册微任务，它会在同一轮微任务清空中继续执行（连续微任务可以饿死宏任务）；`await x` 之后的代码等价于注册在 `x` 上的微任务；`setTimeout(fn, 0)` 不是"立即执行"，而是最快下一轮宏任务，实际还受浏览器最小延迟（嵌套超过 5 层后约 4ms）限制。


**评分维度**：
- 正确输出顺序（50%）
- 解释宏任务和微任务（30%）
- 解释事件循环基本流程（20%）

**常见错误**：
- 认为 `setTimeout(..., 0)` 会立即执行
- 分不清 Promise 和 setTimeout 的优先级

**延伸追问**：
- 如果 `Promise.then` 里再 `setTimeout`，顺序会怎样？
- `process.nextTick` 和 `Promise.then` 哪个先执行？

**参考资源**：
- [MDN - Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)

**口头回答版**：
> console.log('1') 同步执行。 setTimeout 进入宏任务队列。 Promise.then 进入微任务队列。 console.log('4') 同步执行。

---

<a id="FB-01-CO-B-008"></a>
### FB-01-CO-B-008：什么是深拷贝和浅拷贝？如何实现？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：深拷贝、浅拷贝、对象拷贝
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释深拷贝和浅拷贝的区别，并说明实现方式。

**参考答案**：

- **浅拷贝**：只拷贝对象的第一层属性，嵌套对象仍共享引用。
- **深拷贝**：递归拷贝所有层级，完全独立。

实现方式：

```js
// 浅拷贝
const shallow = { ...obj };
const shallow2 = Object.assign({}, obj);

// 深拷贝（简单版）
const deep = JSON.parse(JSON.stringify(obj));

// 深拷贝（完整版）
function deepClone(obj, map = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') return obj;
  if (obj instanceof Date) return new Date(obj);
  if (obj instanceof RegExp) return new RegExp(obj);
  if (map.has(obj)) return map.get(obj);

  const clone = Array.isArray(obj) ? [] : {};
  map.set(obj, clone);

  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      clone[key] = deepClone(obj[key], map);
    }
  }
  return clone;
}
```

**评分维度**：
- 说清深浅拷贝区别（30%）
- 写出浅拷贝实现（20%）
- 写出深拷贝实现（40%）
- 提到循环引用、Date、RegExp 等特殊对象（10%）

**常见错误**：
- 认为 `JSON.parse(JSON.stringify)` 是万能方案
- 深拷贝实现不处理循环引用

**相关题目**：
- [FB-01-CD-A-002 手写深拷贝函数](#FB-01-CD-A-002)

**口头回答版**：
> - 浅拷贝：只拷贝对象的第一层属性，嵌套对象仍共享引用。 - 深拷贝：递归拷贝所有层级，完全独立。

---

<a id="FB-01-CO-B-009"></a>
### FB-01-CO-B-009：解释事件委托（Event Delegation）。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript、03 Browser
**标签**：事件委托、事件冒泡、事件监听
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是事件委托？有什么优点？

**参考答案**：

事件委托：利用事件冒泡机制，将子元素的事件监听器绑定到父元素上，通过 `event.target` 判断具体触发元素。

优点：

1. 减少内存占用，避免为大量子元素绑定监听器。
2. 动态新增的子元素也能响应事件，无需重新绑定。
3. 代码更简洁，易于维护。

```js
document.getElementById('list').addEventListener('click', function(e) {
  if (e.target.tagName === 'LI') {
    console.log(e.target.textContent);
  }
});
```

**评分维度**：
- 解释事件冒泡和委托原理（40%）
- 说出 2 个以上优点（40%）
- 能写出示例（20%）

**常见错误**：
- 与事件捕获混淆
- 不知道 `event.target` 和 `event.currentTarget` 的区别

**延伸追问**：
- `event.target` 和 `event.currentTarget` 有什么区别？
- 事件委托有什么局限性？

**口头回答版**：
> 事件委托：利用事件冒泡机制，将子元素的事件监听器绑定到父元素上，通过 event.target 判断具体触发元素。 减少内存占用，避免为大量子元素绑定监听器。 动态新增的子元素也能响应事件，无需重新绑定。 代码更简洁，易于维护。

---

<a id="FB-01-CO-B-010"></a>
### FB-01-CO-B-010：什么是原型和原型链？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：原型、原型链、prototype、__proto__
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 JavaScript 中的原型和原型链。

**参考答案**：

- **原型对象**：每个函数都有 `prototype` 属性，指向该函数作为构造函数时创建的实例的原型。
- **`__proto__`**：每个对象都有 `__proto__` 属性，指向其构造函数的原型对象。
- **原型链**：对象在查找属性或方法时，先在自身查找，找不到则沿 `__proto__` 向上查找，直到 `Object.prototype`，最终到 `null`。

```js
function Person(name) {
  this.name = name;
}
Person.prototype.sayHi = function() {
  console.log('Hi');
};

const p = new Person('Tom');
p.sayHi(); // 沿原型链找到 sayHi
```

**评分维度**：
- 说清 `prototype` 和 `__proto__` 的区别（40%）
- 解释原型链查找过程（40%）
- 能举例说明（20%）

**常见错误**：
- 混淆 `prototype` 和 `__proto__`
- 认为所有对象都有 `prototype`

**延伸追问**：
- `instanceof` 的原理是什么？
- 如何实现继承？

**参考资源**：
- [MDN - Inheritance and the prototype chain](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

**口头回答版**：
> - 原型对象：每个函数都有 prototype 属性，指向该函数作为构造函数时创建的实例的原型。 - __proto__：每个对象都有 __proto__ 属性，指向其构造函数的原型对象。 - 原型链：对象在查找属性或方法时，先在自身查找，找不到则沿 __proto__ 向上查找，直到 Object.prototype，最终到 null。

---


---

<a id="FB-01-CO-B-011"></a>
### FB-01-CO-B-011：解构赋值是什么？有哪些常见用法？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：解构赋值、es6、数组、对象
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 ES6 解构赋值的含义，并说明数组解构、对象解构、嵌套解构、默认值和重命名的用法。

**参考答案**：

解构赋值（Destructuring Assignment）允许从数组或对象中按模式提取值并赋给变量，是 ES6 提供的语法糖。

1. **数组解构**（按位置取值）：
   ```js
   const [a, b] = [1, 2];
   const [first, , third] = [1, 2, 3]; // 跳过元素
   ```

2. **对象解构**（按属性名取值，支持重命名）：
   ```js
   const { name, age } = { name: 'Tom', age: 20 };
   const { name: userName } = { name: 'Tom' };       // 重命名
   const { role = 'guest' } = {};                    // 默认值
   ```

3. **嵌套解构**：
   ```js
   const user = { profile: { address: { city: 'Beijing' } } };
   const { profile: { address: { city } } } = user;
   ```

4. **剩余模式**：
   ```js
   const [head, ...tail] = [1, 2, 3];          // head=1, tail=[2, 3]
   const { id, ...rest } = { id: 1, name: 'a' }; // rest={ name: 'a' }
   ```

5. **函数参数解构**：
   ```js
   function greet({ name = 'Guest', age }) {
     console.log(`${name}, ${age}`);
   }
   ```

> 注意：解构赋值对嵌套对象执行的是**浅拷贝**；默认值只在提取值为 `undefined` 时生效。

**评分维度**：
- 概念准确性（30%）：能否说清解构赋值的本质
- 数组/对象解构用法（30%）：能否正确写出基本语法
- 默认值、重命名、嵌套与剩余（20%）：是否覆盖常见变体
- 举例能力（20%）：能否用代码示例说明

**常见错误**：
- 给已声明的变量解构时忘记加括号：`let a; {a} = obj` 会报语法错误，应写成 `({a} = obj)`。
- 认为默认值对 `null` 也会生效，实际上默认值只在 `undefined` 时生效。
- 在对象解构中混淆重命名与默认值：`{a: b = 1}` 表示把属性 `a` 重命名为 `b` 并设默认值。

**延伸追问**：
- 解构赋值能否用于函数参数？有什么好处？
- 解构赋值和深拷贝/浅拷贝有什么关系？

**相关题目**：
- [FB-01-CO-B-002 `let`、`const`、`var` 的区别](#FB-01-CO-B-002)

**参考资源**：
- [MDN - 解构赋值](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment)

**口头回答版**：
> 解构赋值（Destructuring Assignment）允许从数组或对象中按模式提取值并赋给变量，是 ES6 提供的语法糖。 数组解构（按位置取值）： 对象解构（按属性名取值，支持重命名）： > 注意：解构赋值对嵌套对象执行的是浅拷贝；默认值只在提取值为 undefined 时生效。

---

<a id="FB-01-CO-B-012"></a>
### FB-01-CO-B-012：模板字符串有什么特性？什么是标签模板？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：模板字符串、es6、字符串插值、标签模板
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 ES6 模板字符串的主要特性，并解释什么是标签模板（Tagged Template）。

**参考答案**：

模板字符串使用反引号 `` ` `` 包裹，相比普通字符串有以下增强：

1. **字符串插值**：使用 `${expression}` 嵌入变量或表达式。
   ```js
   const name = 'Tom';
   console.log(`Hello, ${name.toUpperCase()}!`); // Hello, TOM!
   ```

2. **多行字符串**：保留换行和缩进（包含空白字符）。
   ```js
   const html = `
     <div>
       <p>text</p>
     </div>
   `;
   ```

3. **标签模板**：在模板字符串前放置一个函数（tag），该函数接收字符串片段数组和插入值。
   ```js
   function highlight(strings, ...values) {
     return strings.reduce((acc, str, i) =>
       acc + str + (values[i] ? `<b>${values[i]}</b>` : ''), '');
   }
   const name = 'Tom';
   highlight`Hello ${name}, welcome!`; // "Hello <b>Tom</b>, welcome!"
   ```

标签模板的典型用途：防止 XSS（转义 HTML）、实现国际化（i18n）、CSS-in-JS（如 styled-components）。

**评分维度**：
- 模板字符串特性（40%）：插值、多行、表达式
- 字符串插值与多行示例（30%）：能否写出正确示例
- 标签模板理解（30%）：是否知道函数签名为 `(strings, ...values)`

**常见错误**：
- 在普通单/双引号字符串中使用 `${}`，导致无法解析。
- 标签模板函数返回字符串数组而不是拼接后的结果。
- 对不可信输入直接使用模板字符串拼接 HTML，导致 XSS。

**延伸追问**：
- 如何用标签模板实现简单的 HTML 转义？
- `String.raw` 是什么？它的作用是什么？

**相关题目**：
- [FB-01-CO-B-011 解构赋值](#FB-01-CO-B-011)

**参考资源**：
- [MDN - 模板字符串](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals)

**口头回答版**：
> 模板字符串使用反引号 `  ` 包裹，相比普通字符串有以下增强： 字符串插值：使用 ${expression}` 嵌入变量或表达式。 多行字符串：保留换行和缩进（包含空白字符）。 标签模板：在模板字符串前放置一个函数（tag），该函数接收字符串片段数组和插入值。

---

<a id="FB-01-CO-B-013"></a>
### FB-01-CO-B-013：默认参数、剩余参数与展开运算符有什么区别和联系？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：默认参数、rest、spread、es6、函数
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 ES6 中函数的默认参数、剩余参数（rest）和展开运算符（spread），并说明它们的使用场景。

**参考答案**：

三者都是 ES6 为函数和表达式提供的语法增强，但用途不同：

| 特性 | 语法 | 作用 | 位置 |
|------|------|------|------|
| 默认参数 | `function f(x = 1)` | 参数未传入或为 `undefined` 时使用默认值 | 形参声明 |
| 剩余参数 | `function f(...args)` | 把多余的实参收集为一个数组 | 形参末尾 |
| 展开运算符 | `fn(...arr)` / `[...arr]` | 把可迭代对象“展开”为多个元素 | 调用/构造/数组/对象字面量 |

示例：

```js
// 默认参数
function greet(name = 'Guest') {
  return `Hello, ${name}`;
}
greet();           // Hello, Guest
greet(undefined);  // Hello, Guest
greet(null);       // Hello, null

// 剩余参数
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3); // 6

// 展开运算符
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4]; // [1, 2, 3, 4]
const obj1 = { a: 1 };
const obj2 = { ...obj1, b: 2 }; // { a: 1, b: 2 }
```

> 剩余参数得到的是一个真正的 `Array`，可以使用数组方法；`arguments` 是类数组对象。剩余参数必须是形参列表中的最后一个。

**评分维度**：
- 三者概念区分（40%）：能否准确区分默认参数、rest、spread
- 使用场景与示例（30%）：能否写出典型代码
- 注意事项（30%）：默认值对 `undefined` 生效、rest 必须放最后、spread 浅拷贝

**常见错误**：
- 在箭头函数中仍使用 `arguments` 而不是 rest 参数。
- 认为默认参数对 `null` 也会生效。
- 把剩余参数放在形参中间，导致语法错误。
- 用展开运算符复制嵌套对象时期望得到深拷贝。

**延伸追问**：
- 剩余参数和 `arguments` 有什么区别？
- 对象展开运算符会覆盖哪些属性？覆盖顺序是怎样的？

**相关题目**：
- [FB-01-CO-B-004 箭头函数和普通函数的区别](#FB-01-CO-B-004)
- [FB-01-CO-B-011 解构赋值](#FB-01-CO-B-011)

**参考资源**：
- [MDN - 默认参数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [MDN - 剩余参数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/rest_parameters)
- [MDN - 展开语法](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax)

**口头回答版**：
> 三者都是 ES6 为函数和表达式提供的语法增强，但用途不同： | 特性 | 语法 | 作用 | 位置 | |------|------|------|------| | 默认参数 | function f(x = 1) | 参数未传入或为 undefined 时使用默认值 | 形参声明 |

---

<a id="FB-01-CO-B-014"></a>
### FB-01-CO-B-014：正则表达式中常用元字符有哪些？如何写一个简单的手机号校验？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：正则表达式、字符串校验、es6
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明正则表达式中常见元字符的含义，并写出一个简单的中国大陆手机号校验正则。

**参考答案**：

常用元字符：

| 元字符 | 含义 |
|--------|------|
| `.` | 匹配除换行符外的任意单个字符 |
| `*` | 前面的字符出现 0 次或多次 |
| `+` | 前面的字符出现 1 次或多次 |
| `?` | 前面的字符出现 0 次或 1 次 |
| `^` | 匹配字符串开头 |
| `$` | 匹配字符串结尾 |
| `[]` | 字符类，匹配方括号内的任意一个字符 |
| `()` | 分组，捕获子匹配 |
| `\|` | 或 |
| `\d` | 数字 `[0-9]` |
| `\w` | 单词字符 `[A-Za-z0-9_]` |
| `\s` | 空白字符 |
| `{n,m}` | 前面的字符出现 n 到 m 次 |

简单手机号校验（中国大陆 11 位，1 开头，第二位 3-9）：

```js
const phoneRegex = /^1[3-9]\d{9}$/;
phoneRegex.test('13800138000'); // true
phoneRegex.test('1380013800');  // false
```

常用方法：
- `regex.test(str)`：返回布尔值。
- `str.match(regex)`：返回匹配结果数组。
- `str.replace(regex, replacement)`：替换。
- `str.split(regex)`：按正则分割。

**评分维度**：
- 元字符解释（40%）：能否清晰说明常见元字符
- 正则编写能力（30%）：能否写出正确的手机号正则
- 标志与方法（30%）：是否了解 `g/i/m/s` 等标志及常用方法

**常见错误**：
- 忘记写 `^` 和 `$`，导致只匹配部分字符串。
- 把手机号第二位写成 `[0-9]`，导致不合法号段通过。
- 认为 `.` 可以匹配换行符（默认不能）。
- 在字符类中对元字符过度转义，如 `[\d]` 虽然有效但 `[0-9]` 更直观。

**延伸追问**：
- 如何校验邮箱？需要注意哪些边界？
- `g` 标志对 `test()` 有什么副作用？

**相关题目**：
- [FB-01-CA-B-003 下面代码的输出是什么？（`==` 隐式类型转换）](#FB-01-CA-B-003)

**参考资源**：
- [MDN - 正则表达式](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Regular_Expressions)

**口头回答版**：
> | 元字符 | 含义 | |--------|------| | . | 匹配除换行符外的任意单个字符 | | * | 前面的字符出现 0 次或多次 |

---

<a id="FB-01-CA-B-005"></a>
### FB-01-CA-B-005：下面代码的输出是什么？如何正确输出 0、1、2？

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：闭包、作用域、var、let、异步
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

1. 请说出上面代码的输出，并解释原因。
2. 不使用 `let`，如何修改让它按顺序输出 `0 1 2`？

**参考答案**：

**输出**：

```
3
3
3
```

**原因**：

`var` 声明的变量没有块级作用域，三次循环共享同一个 `i`。当 `setTimeout` 的回调执行时，循环早已结束，`i` 的值已经是 `3`，所以三次都输出 `3`。这正是**闭包捕获变量引用**的典型场景。

**修改方案**（不使用 `let`）：

通过 IIFE 为每次循环创建一个新的作用域：

```js
for (var i = 0; i < 3; i++) {
  (function(j) {
    setTimeout(() => console.log(j), 0);
  })(i);
}
// 0 1 2
```

或者使用 `forEach` 等函数参数创建新作用域：

```js
[0, 1, 2].forEach(j => {
  setTimeout(() => console.log(j), 0);
});
```

最简洁的写法是使用 `let`，利用块级作用域：

```js
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
```

**评分维度**：
- 正确输出（30%）：能说出三次输出 3
- 原因分析（30%）：能解释 `var` 无块级作用域和闭包捕获引用
- 修改方案（40%）：能给出 IIFE、`let` 或 `forEach` 方案

**常见错误**：
- 以为 `setTimeout` 会按 0、1、2 的顺序输出当前的 `i`。
- 写了 IIFE 但没有把当前 `i` 作为参数传入，仍然共享变量。
- 认为把 `var` 改成 `const` 也可以（循环变量不能是 `const`）。

**延伸追问**：
- 如果用 `let` 声明，`i` 在每次迭代中是同一个变量还是新变量？
- 在 React 中类似的闭包陷阱有哪些表现？

**相关题目**：
- [FB-01-CO-B-003 什么是闭包](#FB-01-CO-B-003)
- [FB-01-CO-B-002 `let`、`const`、`var` 的区别](#FB-01-CO-B-002)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-01-CD-B-002"></a>
### FB-01-CD-B-002：用 ES6+ 实现对象/数组的浅拷贝与合并，并比较 `Object.assign` 与展开运算符的区别。

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：浅拷贝、对象合并、spread、es6
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请用 ES6+ 语法实现对象和数组的浅拷贝，并实现两个对象的浅合并。同时说明 `Object.assign` 与对象展开运算符 `{...obj}` 的区别。

**参考答案**：

```js
// 对象浅拷贝
const cloneObj = obj => ({ ...obj });

// 数组浅拷贝
const cloneArr = arr => [...arr];

// 对象浅合并（多个源对象）
const merge = (target, ...sources) => Object.assign({}, target, ...sources);
// 等价写法
const merge2 = (target, ...sources) =>
  sources.reduce((acc, cur) => ({ ...acc, ...cur }), target);
```

`Object.assign(target, ...sources)` 与 `{ ...obj }` 的异同：

| 特性 | `Object.assign` | `{ ...obj }` |
|------|-----------------|--------------|
| 拷贝层级 | 浅拷贝 | 浅拷贝 |
| 原型属性 | 不拷贝原型链属性 | 不拷贝原型链属性 |
| 不可枚举属性 | 不拷贝 | 不拷贝 |
| Symbol 属性 | 拷贝 | 拷贝 |
| setter 调用 | 在 `target` 上调用 setter | 直接创建新属性，不调用 setter |
| 目标对象 | 可指定已有对象 | 总是生成新对象 |
| 适用对象 | 仅普通对象/可枚举自有属性 | 对象字面量；数组展开用于数组 |

示例：

```js
const a = { x: 1, y: { z: 2 } };
const b = { ...a };
b.y.z = 3;
console.log(a.y.z); // 3，浅拷贝导致嵌套对象共享
```

**评分维度**：
- 实现对象/数组浅拷贝与合并（40%）：代码正确
- `Object.assign` 与 spread 区别（30%）：能说出关键差异
- 浅拷贝语义理解（30%）：能指出嵌套对象共享引用

**常见错误**：
- 认为 `Object.assign` 或展开运算符是深拷贝。
- 合并时直接修改原始对象，导致副作用。
- 在需要深拷贝的场景直接使用浅拷贝。

**延伸追问**：
- 如果需要深拷贝，你会怎么实现？`JSON.parse(JSON.stringify)` 有什么缺陷？
- 浅拷贝在 Redux 等不可变数据更新中有什么意义？

**相关题目**：
- [FB-01-CO-B-008 深拷贝和浅拷贝](#FB-01-CO-B-008)
- [FB-01-CD-A-002 手写深拷贝函数](#FB-01-CD-A-002)

**参考资源**：
- [MDN - Object.assign](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/assign)
- [MDN - 展开语法](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Spread_syntax)

**口头回答版**：
> Object.assign(target, ...sources) 与 { ...obj } 的异同： | 特性 | Object.assign | { ...obj } | |------|-----------------|--------------| | 拷贝层级 | 浅拷贝 | 浅拷贝 |

---

<a id="FB-01-CO-B-015"></a>
### FB-01-CO-B-015：JavaScript 中如何捕获和处理异常？`finally` 在 `return` 前后会如何执行？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：异常处理、错误处理、es6
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 JavaScript 中异常处理的基本语法，包括 `try/catch/finally`、`throw`、内置 `Error` 类型。并解释 `finally` 块在函数 `return` 时的执行时机。

**参考答案**：

JavaScript 使用 `try/catch/finally` 结构捕获同步异常：

```js
try {
  // 可能出错的代码
  throw new Error('Something wrong');
} catch (err) {
  console.error(err.message);
} finally {
  // 无论是否异常都会执行
  console.log('finally');
}
```

常见内置错误类型：`Error`、`TypeError`、`ReferenceError`、`RangeError`、`SyntaxError`、`URIError`。

`finally` 的执行时机：

- `finally` 块**一定会在 `try` / `catch` 之后、函数真正返回之前执行**。
- 如果 `finally` 块中也有 `return`，会覆盖 `try` / `catch` 中的 `return` 值。

```js
function demo() {
  try {
    return 1;
  } finally {
    return 2;
  }
}
demo(); // 2
```

异步异常：
- `Promise` 的异常需要通过 `.catch()` 或 `try...catch` 配合 `await` 捕获。
- 未捕获的 Promise 拒绝会触发 `unhandledrejection` 事件。

**评分维度**：
- 异常处理语法（30%）：`try/catch/finally`、`throw`、Error 类型
- `finally` 执行时机（40%）：能解释 finally 在 return 前执行及覆盖 return 值
- 异步异常处理（30%）：知道 Promise 异常不能用外层 try/catch 直接捕获

**常见错误**：
- 认为 `finally` 在函数返回之后才执行。
- 不知道 `finally` 中的 `return` 会覆盖 `try` 中的 `return`。
- 用外层的 `try/catch` 捕获 Promise 的 reject，结果捕获不到。
- 在 `catch` 中不做任何处理直接吞掉异常，导致问题难以排查。

**延伸追问**：
- `try` 块中没有异常，`catch` 中的代码会执行吗？
- `async` 函数中 `try/catch` 能捕获 `await` 的 Promise 拒绝吗？

**参考资源**：
- [MDN - try...catch](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch)

**口头回答版**：
> JavaScript 使用 try/catch/finally 结构捕获同步异常： 常见内置错误类型：Error、TypeError、ReferenceError、RangeError、SyntaxError、URIError。 finally 的执行时机： - finally 块一定会在 try / catch 之后、函数真正返回之前执行。

---

<a id="FB-01-CO-B-016"></a>
### FB-01-CO-B-016：严格模式下 `this` 的指向有哪些不同？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：严格模式、this、执行上下文、es6
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明在严格模式（`'use strict'`）下，`this` 的指向与非严格模式相比有什么不同。

**参考答案**：

在严格模式下，`this` 不再被“装箱”为全局对象或包装对象：

1. **全局作用域中的 `this` 为 `undefined`**（非严格模式下是全局对象 `window` / `globalThis`）。
2. **普通函数独立调用时，`this` 为 `undefined`**，不再指向全局对象。
   ```js
   'use strict';
   function foo() { console.log(this); }
   foo(); // undefined
   ```
3. **通过 `call` / `apply` 传入原始值时，不会自动装箱为包装对象**。
   ```js
   function fn() { console.log(typeof this); }
   fn.call('abc'); // string（非严格模式为 object）
   ```
4. 严格模式还带来一些额外限制：禁止使用 `with`、禁止重复参数名、`eval` 有独立作用域等，但这些不直接改变 `this` 规则。

> 注意：严格模式**不会改变箭头函数的 `this`**，箭头函数仍然没有自己的 `this`。

**评分维度**：
- 全局/函数调用 this 为 undefined（40%）
- 原始值不再装箱（30%）
- 能举例说明（30%）

**常见错误**：
- 认为严格模式下箭头函数的 `this` 也会改变。
- 认为严格模式下所有场景的 `this` 都变成 `undefined`（对象方法调用仍指向对象）。
- 混淆严格模式与 `this` 绑定规则的优先级。

**延伸追问**：
- 严格模式还有哪些限制？
- 模块代码默认是严格模式吗？为什么？

**相关题目**：
- [FB-01-CO-B-005 解释 `this` 的指向规则](#FB-01-CO-B-005)
- [FB-01-CD-A-001 手写 `call`、`apply`、`bind`](#FB-01-CD-A-001)

**参考资源**：
- [MDN - 严格模式](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Strict_mode)

**口头回答版**：
> 在严格模式下，this 不再被“装箱”为全局对象或包装对象： 全局作用域中的 this 为 undefined（非严格模式下是全局对象 window / globalThis）。 普通函数独立调用时，this 为 undefined，不再指向全局对象。 通过 call / apply 传入原始值时，不会自动装箱为包装对象。



---
<a id="FB-01-CD-B-003"></a>
### FB-01-CD-B-003：手写 Array.prototype.flat 的实现

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：数组、flat、递归、手写代码
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请实现一个 myFlat(arr, depth) 函数，效果与 Array.prototype.flat 一致。

**参考答案**：

递归处理数组元素，遇到元素仍为数组且 depth 大于 0 时继续展开。使用 reduce 累积结果。边界情况：depth 为 Infinity、非数组输入、数组为空。

    function myFlat(arr, depth = 1) {
      if (depth === 0) return arr.slice();
      return arr.reduce((acc, cur) => {
        return acc.concat(Array.isArray(cur) && depth > 0 ? myFlat(cur, depth - 1) : cur);
      }, []);
    }

**评分维度**：
- 递归展开逻辑（40%）：是否按 depth 控制递归深度
- 边界处理（30%）：Infinity、非数组、空数组
- 代码质量（30%）：是否避免副作用

**常见错误**：
- 直接用 arr.toString().split(",")，丢失对象和嵌套数组结构
- depth 使用 arr 的 length 判断，逻辑错误
- 没有处理类数组或稀疏数组的情况

**口头回答版**：
> myFlat 用递归按 depth 展开嵌套数组，reduce 累积结果。注意 Infinity、非数组和空数组的边界。

<a id="FB-01-CD-B-004"></a>
### FB-01-CD-B-004：手写 JSON.stringify 的简化版

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：JSON、序列化、手写代码
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
实现一个简化版 myStringify(value)，支持基本类型、对象、数组、字符串，忽略循环引用。

**参考答案**：

核心规则：undefined/function/symbol 在对象中忽略、在数组中转为 null；字符串加双引号；对象递归拼接 key:value；数组递归拼接元素。

    function myStringify(value) {
      if (value === null) return 'null';
      const type = typeof value;
      if (type === 'number' || type === 'boolean') return String(value);
      if (type === 'string') return '"' + value.replace(/"/g, '\"') + '"';
      if (Array.isArray(value)) {
        return '[' + value.map(v => myStringify(v === undefined ? null : v)).join(',') + ']';
      }
      if (type === 'object') {
        const pairs = Object.entries(value)
          .filter(([, v]) => !['undefined','function','symbol'].includes(typeof v))
          .map(([k, v]) => '"' + k + '":' + myStringify(v));
        return '{' + pairs.join(',') + '}';
      }
      return undefined;
    }

**评分维度**：
- 类型覆盖（40%）：基本类型、数组、对象处理
- 特殊值（30%）：undefined/function/symbol 的处理
- 代码健壮性（30%）：字符串转义、循环引用提示

**常见错误**：
- 字符串没有转义双引号，导致结果非法
- 对象属性值是 undefined 时直接序列化为 undefined
- 数组中的 undefined 没有转换为 null

**口头回答版**：
> 简化 JSON.stringify 需要正确处理字符串转义、undefined 在数组和对象中的差异，以及递归拼接。

<a id="FB-01-CO-B-019"></a>
### FB-01-CO-B-019：Set、Map、WeakMap、WeakSet 在垃圾回收上有什么差异？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Set、Map、WeakMap、垃圾回收
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 Set/Map 与 WeakMap/WeakSet 的键类型、可迭代性和 GC 行为。

**参考答案**：

核心结论：`Set`/`Map` 对元素和键持有**强引用**，`WeakSet`/`WeakMap` 对元素/键持有**弱引用**——这是四者在垃圾回收上的根本差异。

- `Map`/`Set`：只要集合本身可达，里面的对象就永远可达，即使业务代码早已不再使用它们也不会被 GC；它们可遍历（`forEach`、`for...of`）、有 `size`。
- `WeakMap`/`WeakSet`：键（元素）必须是对象，集合的持有**不阻止**键被回收——一旦对象在别处没有强引用，GC 会回收它，对应条目自动消失。正因为条目随时可能消失，所以它们不可遍历、没有 `size` 和 `forEach`。

```js
let user = { id: 1 };
const meta = new WeakMap();
meta.set(user, { visits: 3 });
user = null; // 没有其他强引用后，user 可被 GC，meta 中的条目随之消失
```

典型取舍：给 DOM 节点或组件实例挂元数据、缓存以对象为键的计算结果时用 `WeakMap`，避免“对象已销毁但缓存还持有它”的内存泄漏；需要遍历、持久保存映射，或键是原始值（如 id 字符串）时必须用 `Map`——误用 `WeakMap` 会在 GC 后莫名丢数据。扩展：`WeakRef` 与 `FinalizationRegistry` 提供更细粒度的弱引用和回收通知能力。


**评分维度**：
- 引用类型（40%）：强引用 vs 弱引用
- 可迭代性（30%）：Weak 集合不可遍历的原因
- GC 影响（30%）：内存泄漏风险对比

**常见错误**：
- 认为 WeakMap 可以枚举所有键
- 用原始值作为 WeakMap 的键
- 在需要长期保持映射的场景误用 WeakMap 导致数据丢失

**口头回答版**：
> Set/Map 强引用、可遍历；WeakMap/WeakSet 弱引用、键必须是对象、不可遍历，适合不影响 GC 的元数据。
---

<a id="FB-01-CO-B-020"></a>
### FB-01-CO-B-020：`typeof` 和 `instanceof` 各自能判断什么？局限性是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：typeof、instanceof、类型判断、数据类型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `typeof` 和 `instanceof` 的用法与区别，各自的返回值规则是什么，以及它们各自有什么局限性。

**参考答案**：

**`typeof`**：一元运算符，返回一个字符串，表示操作数的原始类型：

| 操作数 | 返回值 |
|--------|--------|
| `'a'` | `'string'` |
| `1` / `NaN` / `Infinity` | `'number'` |
| `true` | `'boolean'` |
| `undefined` | `'undefined'` |
| `Symbol()` | `'symbol'` |
| `10n` | `'bigint'` |
| `function(){}` | `'function'` |
| `null` / `[]` / `{}` | `'object'` |

两个经典"例外"：`typeof null === 'object'`（历史遗留 bug，第一版 JS 用低位标记表示对象，null 的标记恰好为 0）；`typeof []` 也是 `'object'`，无法区分数组和普通对象。

**`instanceof`**：二元运算符，检查右侧构造函数的 `prototype` 是否出现在左侧对象的原型链上：

```js
[] instanceof Array;  // true
[] instanceof Object; // true（Array.prototype 的原型是 Object.prototype）
```

局限性：

1. `typeof` 无法区分 `null`、数组、普通对象。
2. `instanceof` 在跨 realm（iframe、Node vm 上下文）时失效，因为两个 realm 有各自独立的 `Array` 构造函数。
3. 对象的原型链被改写后结果不可靠：`Object.create(null)` 创建的对象对任何构造函数都是 `false`。
4. `instanceof` 只适用于对象，不能判断原始值：`'a' instanceof String` 为 `false`。

精确判断类型的通用方案是 `Object.prototype.toString.call()`：

```js
Object.prototype.toString.call([]);   // '[object Array]'
Object.prototype.toString.call(null); // '[object Null]'
```

**评分维度**：
- `typeof` 返回值规则（30%）：能说出 7 种返回值及 `null`、数组的特殊结果
- `instanceof` 原理（30%）：能说出是沿原型链查找构造函数的 `prototype`
- 局限性（25%）：能说出跨 realm、数组识别、原始值等问题
- 替代方案（15%）：提到 `Object.prototype.toString.call` 或 `Array.isArray`

**常见错误**：
- 认为 `typeof NaN` 返回 `'NaN'` 或 `'undefined'`，实际是 `'number'`。
- 用 `arr instanceof Object` 为 true 就断定"所有数组判断都可以用 instanceof"，忽略了 iframe 场景。
- 认为 `'a' instanceof String` 为 true（包装对象 `new String('a')` 才是）。

**延伸追问**：
- `Array.isArray` 和 `instanceof Array` 在 iframe 场景下哪个更可靠？为什么？
- 如果让你写一个通用的 `getType` 函数返回 `'Array'`、`'Null'` 等精确类型，怎么实现？

**相关题目**：
- [FB-01-CO-B-001 JavaScript 有哪些数据类型](#FB-01-CO-B-001)
- [FB-01-CO-A-023 instanceof 的原理与手写实现](#FB-01-CO-A-023)

**参考资源**：
- [MDN - typeof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof)
- [MDN - instanceof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof)

**口头回答版**：
> typeof 返回字符串表示操作数类型，有 string、number、boolean、undefined、symbol、bigint、function、object 八种，其中 typeof null 是 object 属于历史 bug，数组也是 object 无法区分。instanceof 检查右侧构造函数的 prototype 是否在左侧对象的原型链上，但跨 iframe 失效，也不能判断原始值。精确判断用 Object.prototype.toString.call。

---

---

<a id="FB-01-CO-B-021"></a>
### FB-01-CO-B-021：为什么 `0.1 + 0.2 !== 0.3`？如何处理浮点数精度问题？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：浮点数、精度、IEEE 754、数据类型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 `0.1 + 0.2 === 0.3` 为什么是 `false`，JavaScript 的数字是怎么存储的，以及实际开发中如何处理浮点数精度问题。

**参考答案**：

JavaScript 的 `number` 采用 IEEE 754 双精度浮点数（64 位：1 位符号 + 11 位指数 + 52 位尾数）。十进制小数 `0.1`、`0.2` 在二进制下是无限循环小数（类似十进制的 1/3），存储时被截断，产生了微小误差，相加后误差叠加：

```js
0.1 + 0.2 === 0.3; // false
0.1 + 0.2;         // 0.30000000000000004
```

相关联的安全整数问题：尾数只有 52 位，所以能精确表示的整数范围是 `-(2^53 - 1)` 到 `2^53 - 1`：

```js
Number.MAX_SAFE_INTEGER;        // 9007199254740991
9007199254740991 + 2 === 9007199254740991 + 3; // true（精度丢失）
```

处理方案：

1. **误差容忍比较**：用 `Number.EPSILON` 判断"足够接近"而不是严格相等。
   ```js
   function floatEqual(a, b) {
     return Math.abs(a - b) < Number.EPSILON;
   }
   floatEqual(0.1 + 0.2, 0.3); // true
   ```
2. **整数化计算**：金额等场景先换算成最小单位（分）再计算，最后换算回来。
   ```js
   (0.1 * 10 + 0.2 * 10) / 10; // 0.3
   ```
3. **第三方库**：`decimal.js`、`big.js`，支持任意精度十进制运算。
4. **大整数**：超出安全整数范围用 `bigint`（但 `bigint` 不支持小数，不能解决浮点问题）。

注意：`toFixed(2)` 返回的是**字符串**，且采用的是四舍五入到最接近的表示，不能直接用于金额比较。

**评分维度**：
- IEEE 754 存储原理（35%）：能说出双精度、二进制无法精确表示 0.1
- 误差演示（20%）：知道 `0.1 + 0.2` 的实际输出值
- 解决方案（30%）：至少说出整数化和误差比较两种方案
- 安全整数（15%）：提到 `Number.MAX_SAFE_INTEGER` 和 `2^53 - 1`

**常见错误**：
- 归因成"JavaScript 的 bug"，实际上所有使用 IEEE 754 双精度的语言（Java、Python 等）都有同样现象。
- 用 `toFixed` 修复后再用 `===` 比较字符串与数字，得到 false。
- 认为 `bigint` 可以解决浮点精度问题（bigint 只支持整数）。

**延伸追问**：
- `0.1 + 0.2` 的结果是 `0.30000000000000004`，那 `0.1 + 0.7` 呢？为什么有些小数相加是精确的？
- 金额计算除了"换算成分"，还有哪些工程方案（如后端返回字符串金额）？

**相关题目**：
- [FB-01-CO-B-001 JavaScript 有哪些数据类型](#FB-01-CO-B-001)
- [FB-01-CA-B-007 运算符隐式类型转换输出题](#FB-01-CA-B-007)

**参考资源**：
- [MDN - Number](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [0.30000000000000004.com](https://0.30000000000000004.com/)

**口头回答版**：
> JavaScript 数字是 IEEE 754 双精度浮点数，0.1 和 0.2 在二进制下是无限循环小数，存储时有截断误差，相加后得到 0.30000000000000004，所以不等于 0.3。处理方案：用 Number.EPSILON 做近似比较、金额换算成最小单位用整数计算、或用 decimal.js 等高精度库。另外尾数只有 52 位，安全整数上限是 2 的 53 次方减 1，超出用 bigint。

---

---

<a id="FB-01-CO-B-022"></a>
### FB-01-CO-B-022：字符串是不可变的意味着什么？`new String` 和字符串字面量有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：字符串、不可变、原始类型、包装对象
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释"字符串是不可变的"这句话的含义，并说明字符串字面量与 `new String()` 创建的对象有什么区别。

**参考答案**：

**不可变性**：字符串是原始值，一旦创建，其内容不能被修改。所有字符串方法（`slice`、`replace`、`toUpperCase` 等）都**返回一个新字符串**，原字符串不变：

```js
const s = 'hello';
s.toUpperCase();
console.log(s); // 'hello'（原值不变）

s[0] = 'H';     // 静默失败（严格模式下 TypeError）
console.log(s); // 'hello'
```

推断结论：对字符串做"修改"实际上是生成新值并让变量重新指向它。大量拼接时旧值会成为垃圾被回收，循环内大量 `+=` 在老式实现里有性能隐患（现代引擎对拼接有 rope/扁平化等优化，但仍建议大文本用数组 `join` 或模板字符串）。

**字面量 vs `new String()`**：

```js
const a = 'hello';
const b = new String('hello');

typeof a;        // 'string'
typeof b;        // 'object'
a === b;         // false（类型不同）
a == b;          // true（== 会做拆箱转换）
eval('2 + 2');   // 4
eval(new String('2 + 2')); // String 对象（eval 只对原始字符串生效）
```

字面量能调用方法（如 `'a'.toUpperCase()`）是因为引擎在背后**临时创建包装对象**完成调用后立即销毁。实践中**永远不要使用 `new String()`**，它会让 `typeof`、严格相等、`eval` 等行为出现意外。

**评分维度**：
- 不可变性解释（35%）：方法返回新串、直接改字符无效
- 包装对象区别（35%）：typeof、=== 差异及临时包装机制
- 实践建议（30%）：不用 `new String`、大文本拼接的注意点

**常见错误**：
- 认为 `s.toUpperCase()` 会原地修改 `s`，然后直接使用原变量导致 bug。
- 认为 `'a'.length` 能工作说明字符串是对象（实际是临时装箱）。
- 在状态判断里混用 `new String` 和字面量，导致 `===` 比较失败难以排查。

**延伸追问**：
- 原始值没有方法，为什么 `'abc'.charAt(0)` 能调用？引擎做了什么？
- 字符串不可变对"作为 Map/对象键"有什么好处？

**相关题目**：
- [FB-01-CO-B-001 JavaScript 有哪些数据类型](#FB-01-CO-B-001)
- [FB-01-CO-B-023 显式类型转换规则](#FB-01-CO-B-023)

**参考资源**：
- [MDN - String](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String)
- [MDN - 原始值](https://developer.mozilla.org/zh-CN/docs/Glossary/Primitive)

**口头回答版**：
> 字符串是原始值，创建后内容不可修改，所有方法如 slice、replace 都返回新字符串，直接给字符下标赋值会静默失败。字面量是 string 类型，new String 创建的是 object 包装对象，两者严格相等为 false，typeof 结果不同。字面量能调方法是因为引擎临时装箱。实践中不要使用 new String。

---

---

<a id="FB-01-CO-B-023"></a>
### FB-01-CO-B-023：`Number()`、`String()`、`Boolean()` 的显式转换规则是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：类型转换、Number、String、Boolean、显式转换
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `Number()`、`String()`、`Boolean()` 三个函数对常见值的转换规则，以及 `Number()` 与 `parseInt()` 的区别。

**参考答案**：

**`Number(value)`**：

```js
Number('123');     // 123
Number('');        // 0（空字符串转 0，常见坑）
Number('12a');     // NaN（整体解析失败就是 NaN）
Number(null);      // 0
Number(undefined); // NaN
Number(true);      // 1
Number([]);        // 0（[] 先转字符串 ''，再转数字 0）
Number(['12']);    // 12
Number([1, 2]);    // NaN（'1,2' 不是合法数字）
Number({});        // NaN
```

规则要点：字符串整体必须是合法数字字面量（允许空白、十六进制 `0x`），否则为 `NaN`；对象先经 `valueOf`/`toString` 转成原始值再转数字。

**`String(value)`**：`null` → `'null'`，`undefined` → `'undefined'`，对象走 `[Symbol.toPrimitive]` → `toString` → `valueOf` 的 string 提示转换，数组转为 `join(',')` 的结果：`String([1, 2]) === '1,2'`。

**`Boolean(value)`**：只有 7 个假值转 `false`：`false`、`0`、`-0`、`0n`、`''`、`null`、`undefined`、`NaN`。**其余全部为真**，包括空数组 `[]`、空对象 `{}`、字符串 `'false'`：

```js
Boolean([]);       // true
Boolean('0');      // true
Boolean('false');  // true
```

**`Number()` vs `parseInt()`**：

```js
Number('12px');    // NaN（整体解析）
parseInt('12px');  // 12（从头解析到第一个非法字符）
parseInt('08');    // 8（ES5+ 已固定十进制）
parseInt('0x10');  // 16
```

`parseInt` 应始终显式传第二个进制参数；`parseInt` 先把参数转字符串，所以 `parseInt(0.0000008)` 会得到 `8`（先转成 `'8e-7'`）。

**评分维度**：
- `Number()` 规则（30%）：空字符串、`null`/`undefined`、对象转换路径
- 假值清单（30%）：能完整列出假值并指出 `[]`、`'false'` 为真
- `Number` 与 `parseInt` 区别（25%）：整体解析 vs 前缀解析
- 示例正确性（15%）：能给出与规则一致的实际结果

**常见错误**：
- 认为 `Number('')` 是 `NaN`（实际是 `0`），导致表单空值校验漏判。
- 认为空数组 `[]` 是假值，写出 `if (list)` 永远为真的校验。
- `parseInt` 不传 radix 参数，或不知道 `parseInt` 会先做字符串化。

**延伸追问**：
- `Number([])` 为什么是 `0`？请说出完整的转换链条。
- `Boolean(new Boolean(false))` 的结果是什么？为什么？

**相关题目**：
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)
- [FB-01-CA-B-012 ToPrimitive 与 valueOf/toString](#FB-01-CA-B-012)

**参考资源**：
- [MDN - Number](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [MDN - 类型转换](https://developer.mozilla.org/zh-CN/docs/Glossary/Type_Conversion)

**口头回答版**：
> Number 对字符串整体解析，空字符串转 0，null 转 0，undefined 转 NaN，对象先经 valueOf、toString 转原始值再转数字。Boolean 只有 false、0、负 0、0n、空字符串、null、undefined、NaN 这几个假值，空数组、空对象、字符串 'false' 都是真。parseInt 从头解析到非法字符，Number 是整体解析；parseInt 要先字符串化参数，且应显式传进制。

---

---

<a id="FB-01-CO-B-024"></a>
### FB-01-CO-B-024：什么是作用域和作用域链？JavaScript 有哪几种作用域？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：作用域、作用域链、词法作用域、块级作用域
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释作用域、作用域链的概念，说明 JavaScript 中作用域的分类，以及变量查找的规则。

**参考答案**：

**作用域（Scope）**：变量和函数的可访问范围，由代码书写位置在**定义时**确定（词法作用域），与调用位置无关。

JavaScript 中的作用域分类：

1. **全局作用域**：脚本顶层，变量挂载到全局对象（`var` 和函数声明会挂到 `window`，`let`/`const` 不会）。
2. **函数作用域**：`var` 和函数声明的最小作用域单位。
3. **块级作用域**：`{}` 内由 `let`/`const`/`class` 形成（ES6 引入）。
4. **模块作用域**：ES Module 顶层是独立作用域，不污染全局。

**作用域链（Scope Chain）**：查找变量时，先在当前作用域找，找不到就沿外层词法作用域逐层向上，直到全局作用域；都找不到则抛 `ReferenceError`（注意：给未声明变量赋值在非严格模式下会创建全局变量）。

```js
const a = 'global';
function outer() {
  const b = 'outer';
  function inner() {
    const c = 'inner';
    console.log(a, b, c); // global outer inner —— 沿作用域链查找
  }
  inner();
}
outer();
```

**遮蔽（Shadowing）**：内层作用域声明了同名变量时，查找在内层命中即停止，外层同名变量被遮蔽：

```js
const name = 'outer';
function f() {
  const name = 'inner';
  console.log(name); // inner
}
```

要点：作用域链由**定义位置**决定，不是调用位置——这是词法作用域与动态作用域的本质区别。

**评分维度**：
- 作用域定义与词法特性（30%）：强调定义时确定
- 作用域分类（30%）：说出全局/函数/块级/模块
- 查找规则（25%）：由内向外、找不到抛 ReferenceError
- 遮蔽现象（15%）：能举例说明内层遮蔽外层

**常见错误**：
- 认为作用域由函数调用位置决定（那是动态作用域的特征，JS 不是）。
- 认为 `var` 也有块级作用域，在 `if` 块内声明 `var` 后期望块外不可访问。
- 混淆"找不到变量抛 ReferenceError"和"访问不存在的属性返回 undefined"。

**延伸追问**：
- `eval` 和 `with` 对词法作用域有什么破坏？
- 模块作用域下顶层的 `this` 是什么？为什么？

**相关题目**：
- [FB-01-CO-B-002 变量提升与 let/const/var 区别](#FB-01-CO-B-002)
- [FB-01-CO-A-018 词法作用域与动态作用域](#FB-01-CO-A-018)

**参考资源**：
- [MDN - 作用域](https://developer.mozilla.org/zh-CN/docs/Glossary/Scope)

**口头回答版**：
> 作用域是变量的可访问范围，JavaScript 采用词法作用域，由代码定义位置决定。分为全局作用域、函数作用域、块级作用域和模块作用域。查找变量时沿作用域链由内向外逐层查找，直到全局，找不到抛 ReferenceError。内层同名变量会遮蔽外层变量。

---

---

<a id="FB-01-CO-B-025"></a>
### FB-01-CO-B-025：函数声明和函数表达式有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：函数声明、函数表达式、变量提升、作用域
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明函数声明（Function Declaration）和函数表达式（Function Expression）的区别，特别是在提升行为上的差异。

**参考答案**：

核心区别在**提升行为**：

1. **函数声明**：整个函数（名称 + 函数体）在编译阶段被完整提升到作用域顶部，声明前即可调用。
2. **函数表达式**：本质是"把函数赋值给变量"，只有变量声明提升，赋值留在原地。

```js
foo(); // 'decl' —— 声明整体提升，可提前调用
function foo() { return 'decl'; }

bar(); // TypeError: bar is not a function
       // （var bar 提升了，但此时值是 undefined，调用 undefined 报错）
var bar = function() { return 'expr'; };

baz(); // ReferenceError（let 处于 TDZ）
let baz = function() { return 'expr'; };
```

其他区别：

- **匿名性**：函数声明必须有名字；函数表达式可匿名（`const f = function() {}`）。命名函数表达式 `const f = function inner() {}` 中的 `inner` 仅在函数内部可见，常用于递归。
- **IIFE**：`(function(){})()` 利用函数表达式立即执行，创建独立作用域。
- **块中函数声明**：ES6 严格模式下，块级作用域中的函数声明只在块内提升，行为接近 `let`（非严格模式各引擎历史行为不一致，应避免在块中写函数声明）。

实践建议：团队规范通常约定"先定义后使用"，优先函数表达式或箭头函数，避免依赖提升特性。

**评分维度**：
- 提升行为差异（45%）：声明整体提升 vs 表达式仅提升变量
- 报错类型区分（25%）：能区分 TypeError（调用了 undefined）和 ReferenceError（TDZ）
- 其他差异（20%）：匿名性、IIFE、块级函数声明
- 工程实践（10%）：能给出"先定义后使用"等建议

**常见错误**：
- 认为 `var bar = function(){}` 会报 ReferenceError（实际是 TypeError，因为 `bar` 已声明为 `undefined`）。
- 在条件分支里写函数声明并依赖其覆盖行为，跨环境结果不一致。
- 认为命名函数表达式的名字可以在外部使用。

**延伸追问**：
- 同名函数声明和 `var` 声明同时存在时，提升后的结果是什么？
- 箭头函数属于声明还是表达式？它的提升行为是什么？

**相关题目**：
- [FB-01-CA-B-002 变量提升与函数声明覆盖](#FB-01-CA-B-002)
- [FB-01-CO-B-002 变量提升与 let/const/var 区别](#FB-01-CO-B-002)

**参考资源**：
- [MDN - 函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Functions)

**口头回答版**：
> 函数声明整体提升，声明前就能调用；函数表达式只提升变量声明，赋值留在原地，提前调用时 var 声明的报 TypeError，let 声明的报 ReferenceError。函数声明必须有名字，表达式可以匿名；命名函数表达式的名字只在函数内部可见。工程上建议先定义后使用，避免依赖提升。

---

---

<a id="FB-01-CO-B-026"></a>
### FB-01-CO-B-026：什么是 IIFE？它和闭包有什么关系？ES6 之后还需要它吗？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：IIFE、闭包、作用域、模块模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释立即执行函数表达式（IIFE）是什么，它解决了什么问题，与闭包是什么关系，以及在 ES6 模块和 `let`/`const` 之后它还有哪些用途。

**参考答案**：

**IIFE**（Immediately Invoked Function Expression）：定义后立即执行的函数表达式：

```js
(function() {
  const privateVar = 'hidden';
  console.log(privateVar);
})();
console.log(privateVar); // ReferenceError —— 外部访问不到
```

注意：必须用括号把函数变成**表达式**才能紧跟 `()` 调用，`function(){}()` 是语法错误（声明不能立即调用）。等价写法还有 `!function(){}()`、`+function(){}()`。

**解决的问题**（ES5 时代）：

1. **避免全局污染**：`var` 没有块级作用域，脚本文件顶层变量全是全局的；IIFE 创建独立函数作用域隔离变量。
2. **模块模式**：IIFE 返回一个对象作为公开接口，内部变量通过闭包保持私有，是 ES Module 出现前的标准模块化手段。

```js
const counter = (function() {
  let count = 0;           // 私有状态
  return {
    inc() { return ++count; },
    get() { return count; }
  };
})();
```

**与闭包的关系**：IIFE 本身不是闭包，但 IIFE 内部定义的函数如果引用了 IIFE 的局部变量并被返回到外部，就形成了闭包——外部无法直接访问 `count`，却能通过返回的方法操作它。IIFE 是"制造私有作用域"的手段，闭包是"私有状态对外可用"的机制。

**ES6 之后**：

- 块级作用域（`let`/`const` + `{}`）解决了大部分污染问题。
- ES Module 天然是独立作用域，模块模式不再需要手写。
- 剩余用途：需要"立即执行一次且只执行一次"的逻辑（如早期初始化脚本）、在无法使用模块的旧环境打包产物中隔离作用域（Webpack 打包结果里仍能看到 IIFE 的变体）。

**评分维度**：
- IIFE 定义与语法（30%）：为什么必须转成表达式
- 解决的问题（30%）：污染隔离、模块模式
- 与闭包的关系（25%）：IIFE 提供私有作用域，闭包让私有状态对外可用
- ES6 后的定位（15%）：知道块级作用域和模块的替代作用

**常见错误**：
- 写成 `function foo(){...}()` 报语法错误，不理解为什么。
- 把"IIFE"和"闭包"画等号，认为所有 IIFE 都是闭包。
- 认为 ES6 之后 IIFE 完全消失（打包产物、立即初始化仍在用）。

**延伸追问**：
- IIFE 里用 `var` 声明的变量和用 `let` 声明的变量，在 IIFE 执行完后生命周期有何不同？
- 如何用 IIFE + 闭包实现一个只能自增不能重置的计数器？

**相关题目**：
- [FB-01-CO-B-003 什么是闭包](#FB-01-CO-B-003)
- [FB-01-CO-B-025 函数声明和函数表达式的区别](#FB-01-CO-B-025)

**参考资源**：
- [MDN - IIFE](https://developer.mozilla.org/zh-CN/docs/Glossary/IIFE)

**口头回答版**：
> IIFE 是定义后立即执行的函数表达式，必须用括号把函数转成表达式。它创建独立作用域，ES5 时代用于避免全局污染和实现模块模式：IIFE 提供私有作用域，内部返回的函数引用私有变量形成闭包，外部只能通过公开接口操作私有状态。ES6 之后块级作用域和模块取代了大部分用途，但打包产物和一次性初始化脚本里仍能看到它。

---

---

<a id="FB-01-CO-B-027"></a>
### FB-01-CO-B-027：为什么把对象方法赋值给变量再调用，`this` 会丢失？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：this、隐式绑定、绑定丢失、方法调用
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释"方法提取后 `this` 丢失"现象的原因，并说明如何修复。

**参考答案**：

`this` 的隐式绑定只在**调用时**确定：只有 `obj.method()` 这种"通过对象属性访问并立即调用"的形式，`this` 才指向 `obj`。一旦把方法**引用**取出来单独保存，调用时就失去了"由谁调用"的信息，退化为默认绑定：

```js
const user = {
  username: 'Tom',
  greet() { console.log(this.username); }
};

user.greet();        // 'Tom' —— 隐式绑定
const fn = user.greet;
fn();                // undefined（严格模式抛 TypeError）
                     // this 退化为全局对象/undefined
```

常见的丢失场景：

1. 赋值给变量后调用（如上）。
2. 作为回调传入：`setTimeout(user.greet, 100)`、`btn.addEventListener('click', user.greet)`——回调被内部以普通函数形式调用。
3. 解构提取：`const { greet } = user; greet();`。
4. 链式传递中 `(user.greet)()` 仍然是隐式绑定，但 `(fn = user.greet)()` 是赋值表达式，结果为函数引用，调用时 this 丢失——这是逗号/赋值表达式的经典坑。

修复方案：

```js
// 1. bind 硬绑定
const fn1 = user.greet.bind(user);

// 2. 调用处包装箭头函数
setTimeout(() => user.greet(), 100);

// 3. 定义时就使用箭头函数属性（this 锁定在定义时的词法作用域）
class User {
  username = 'Tom';
  greet = () => console.log(this.username);
}
```

本质：`this` 是"调用现场"信息，函数引用本身不携带它，除非提前用 `bind` 或箭头函数把它固化。

**评分维度**：
- 原因解释（40%）：能说出 this 由调用方式决定、函数引用不携带调用者信息
- 丢失场景（30%）：能列举赋值、回调、解构至少两种
- 修复方案（30%）：bind、箭头包装、类字段箭头函数

**常见错误**：
- 认为 `this` 在函数定义时就固定了，困惑于"方法明明定义在对象里"。
- 修复时在回调里写 `setTimeout(user.greet.bind(this), 100)`，把外层的 `this` 错当成 `user`。
- 不知道 `(fn = user.greet)()` 这种赋值表达式也会丢失 this。

**延伸追问**：
- `user.greet.call(user)` 和 `user.greet.bind(user)()` 有什么区别？
- React 函数组件中为什么几乎不需要关心 this 丢失问题？

**相关题目**：
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)
- [FB-01-SC-B-002 回调中 this 丢失的排查与修复](#FB-01-SC-B-002)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> this 的隐式绑定在调用时才确定，obj.method() 形式中 this 指向 obj；但把方法引用赋给变量后单独调用，就丢失了调用者信息，退化为默认绑定，严格模式下 this 是 undefined。常见丢失场景有赋值、回调传参、解构。修复方法：bind 硬绑定、调用处用箭头函数包装、或定义时使用箭头函数字段。

---

---

<a id="FB-01-CO-B-028"></a>
### FB-01-CO-B-028：`call`、`apply`、`bind` 的区别和使用场景是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：this、call、apply、bind、显式绑定
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请比较 `call`、`apply`、`bind` 三者的区别，并说明各自的典型使用场景。

**参考答案**：

三者都是 `Function.prototype` 上的方法，用于显式指定函数执行时的 `this`：

| 方法 | 是否立即执行 | 参数形式 | 返回值 |
|------|-------------|----------|--------|
| `call(thisArg, a, b, ...)` | 是 | 参数逐个传递 | 函数执行结果 |
| `apply(thisArg, [a, b])` | 是 | 参数为数组/类数组 | 函数执行结果 |
| `bind(thisArg, a, b, ...)` | 否 | 参数逐个传递（可部分应用） | 绑定了 this 的新函数 |

```js
function introduce(greeting, punct) {
  return `${greeting}, ${this.name}${punct}`;
}
const person = { name: 'Tom' };

introduce.call(person, 'Hi', '!');       // 'Hi, Tom!'
introduce.apply(person, ['Hi', '!']);    // 'Hi, Tom!'
const bound = introduce.bind(person, 'Hi');
bound('?');                              // 'Hi, Tom?' —— bind 支持参数柯里化
```

典型场景：

- **`call`**：参数个数已知且较少时的显式调用；借用方法，如 `Array.prototype.slice.call(arguments)`。
- **`apply`**：参数已经是数组时展开调用（ES6 后多被 `fn.call(this, ...arr)` 替代）；老式代码中 `Math.max.apply(null, arr)`。
- **`bind`**：需要"稍后执行"时固化 this——事件回调、setTimeout、React class 组件方法绑定；参数预设（偏函数应用）。

注意：第一个参数传 `null`/`undefined` 时，非严格模式下 `this` 会被替换为全局对象，严格模式下保持 `null`/`undefined`；如果只想传参不管 this，惯例传 `null`。

**评分维度**：
- 三者差异（45%）：执行时机、参数形式、返回值
- bind 特性（25%）：返回新函数、支持参数预设
- 使用场景（30%）：能各举一个真实场景

**常见错误**：
- 以为 `bind` 会立即执行函数，把 `btn.onclick = fn.bind(this)()` 多写了一对括号。
- 忘记 `bind` 返回新函数，原函数并未被修改。
- `apply` 第二个参数传了非数组/非类数组（如数字）导致 TypeError。

**延伸追问**：
- 多次 `bind` 链式调用时，this 以哪次为准？参数如何叠加？
- 如何手写实现 `bind`？需要处理哪些边界（new 调用、原型继承）？

**相关题目**：
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)
- [FB-01-CD-A-001 手写 call、apply、bind](#FB-01-CD-A-001)
- [FB-01-CO-A-021 硬绑定与软绑定](#FB-01-CO-A-021)

**参考资源**：
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> call 和 apply 都立即执行并指定 this，区别是 call 参数逐个传、apply 参数用数组传；bind 不立即执行，返回绑定了 this 的新函数，还能预置参数实现偏应用。call 适合参数少的显式调用，apply 适合参数已是数组的场景，bind 适合事件回调和定时器这类需要稍后执行且固化 this 的场景。

---

---

<a id="FB-01-CA-B-006"></a>
### FB-01-CA-B-006：下面代码的输出是什么？（typeof 与类型判断综合）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：typeof、instanceof、类型判断、数据类型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log(typeof typeof 1);
console.log(typeof NaN);
console.log(typeof []);
console.log(typeof null);
console.log(typeof function() {});
console.log(1 + '1');
console.log([] instanceof Array);
console.log([] instanceof Object);
console.log(null instanceof Object);
console.log('a' instanceof String);
```

请逐行说出输出结果。

**参考答案**：

```
'string'
'number'
'object'
'object'
'function'
'11'
true
true
false
false
```

逐行解释：

1. `typeof 1` 是 `'number'`（字符串），再对它取 `typeof` 就是 `'string'`。
2. `NaN` 是特殊的数字值，`typeof NaN === 'number'`。
3. 数组是对象，`typeof [] === 'object'`。
4. `typeof null === 'object'`，历史遗留 bug。
5. 函数是对象的特殊子类，`typeof` 返回 `'function'`。
6. `+` 两侧有字符串时做拼接：`1` 转成 `'1'`，结果为 `'11'`。
7. `[].__proto__ === Array.prototype`，为 `true`。
8. `Array.prototype.__proto__ === Object.prototype`，数组也在 Object 的原型链上，为 `true`。
9. `null` 不是对象，没有原型链，为 `false`。
10. `'a'` 是原始字符串不是 String 实例，为 `false`（`new String('a') instanceof String` 才是 `true`）。

**评分维度**：
- 正确率（50%）：10 行中答对 8 行以上
- `typeof` 链式与 `null` 特例（25%）：能解释 `typeof typeof 1` 的求值过程
- `instanceof` 边界（25%）：能解释 `null`、原始字符串为何为 false

**常见错误**：
- `typeof typeof 1` 答成 `'number'`，没有意识到内层 `typeof` 的结果已经是字符串。
- 认为 `[] instanceof Object` 为 false，忽略了原型链可以继续向上查找。
- 认为 `'a' instanceof String` 为 true，混淆原始值与包装对象。

**延伸追问**：
- `typeof (() => {})` 和 `typeof class A {}` 分别返回什么？
- 如何写代码才能区分 `[]`、`{}`、`null` 这三种 `typeof` 都为 `'object'` 的值？

**相关题目**：
- [FB-01-CO-B-020 typeof 与 instanceof 的区别与局限](#FB-01-CO-B-020)
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)

**参考资源**：
- [MDN - typeof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof)

**口头回答版**：
> 关键点：typeof typeof 1 是 string，因为内层结果已是字符串；typeof NaN 是 number；typeof null 是 object 的历史 bug；数组 instanceof Object 为 true 因为原型链向上可达；null 和原始字符串 instanceof 任何构造函数都是 false，因为 null 没有原型链、'a' 是原始值不是 String 实例。

---

---

<a id="FB-01-CA-B-007"></a>
### FB-01-CA-B-007：下面代码的输出是什么？（`+`、`-` 运算符的隐式转换）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：类型转换、隐式转换、运算符、ToPrimitive
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
console.log('5' + 3);
console.log('5' - 3);
console.log('5' * '2');
console.log(+true);
console.log(+'abc');
console.log(1 + null);
console.log(1 + undefined);
console.log([1] + [2]);
console.log([1] - [2]);
```

请逐行说出输出结果，并解释转换过程。

**参考答案**：

```
'53'
2
10
1
NaN
1
NaN
'12'
-1
```

转换规则与逐行解释：

**核心规则**：`+` 运算符只要有一侧转成原始值后是字符串，就做**字符串拼接**；否则两侧都转数字做加法。`-`、`*`、`/` 一律转数字。一元 `+` 等价于 `Number()`。对象先经 `ToPrimitive`（数组 `valueOf` 返回自身不是原始值，退化到 `toString`，即 `join(',')`）。

1. `'5' + 3`：有字符串，拼接为 `'53'`。
2. `'5' - 3`：`-` 强制转数字，`5 - 3 = 2`。
3. `'5' * '2'`：都转数字，`10`。
4. `+true`：`Number(true)` 为 `1`。
5. `+'abc'`：非数字字符串转 `NaN`。
6. `1 + null`：`null` 转数字为 `0`，结果 `1`。
7. `1 + undefined`：`undefined` 转数字为 `NaN`，任何数加 `NaN` 都是 `NaN`。
8. `[1] + [2]`：两个数组各转成 `'1'` 和 `'2'`，拼接为 `'12'`。
9. `[1] - [2]`：转成数字 `1 - 2 = -1`。

**评分维度**：
- 正确率（45%）：9 行中答对 7 行以上
- `+` 的双重语义（25%）：能说出"有字符串就拼接，否则转数字"
- 数组 ToPrimitive 过程（20%）：能解释数组经 toString 转成逗号连接串
- `null` 与 `undefined` 差异（10%）：知道转数字分别为 0 和 NaN

**常见错误**：
- `'5' - 3` 答成 `'2'` 或 `NaN`，不知道 `-` 不存在字符串语义、强制转数字。
- `[1] + [2]` 答成 `[1, 2]` 或 `3`，误以为 `+` 对数组有合并或求和语义。
- 把 `1 + null` 答成 `NaN`，混淆了 `Number(null) === 0` 与 `Number(undefined) === NaN`。

**延伸追问**：
- `{} + []` 在控制台直接输入和作为表达式求值结果为什么可能不同？（语句位置被解析为代码块）
- `[1, 2] + [3, 4]` 的输出是什么？为什么？

**相关题目**：
- [FB-01-CO-B-023 显式类型转换规则](#FB-01-CO-B-023)
- [FB-01-CA-B-012 ToPrimitive 与 valueOf/toString](#FB-01-CA-B-012)

**参考资源**：
- [MDN - 加法运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition)

**口头回答版**：
> 加号有一侧是字符串就拼接，否则两侧转数字；减、乘、除一律转数字；一元加号等价于 Number。所以 '5'+3 是 '53'，'5'-3 是 2。null 转数字是 0，undefined 是 NaN。数组参与运算先经 toString 转成逗号连接的字符串，所以 [1]+[2] 是 '12'，[1]-[2] 是 -1。

---

---

<a id="FB-01-CA-B-008"></a>
### FB-01-CA-B-008：下面代码的输出是什么？（作用域遮蔽与参数提升）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：作用域、变量提升、函数参数、遮蔽
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
var x = 1;

function foo() {
  console.log(x);
  var x = 2;
  console.log(x);
}
foo();
console.log(x);

function bar(a) {
  console.log(a);
  var a = 3;
  console.log(a);
}
bar(10);
```

请逐行说出输出结果。

**参考答案**：

```
undefined
2
1
10
3
```

解释：

1. `foo` 内的 `var x = 2` 使 `x` 的**声明**提升到 `foo` 顶部，赋值留在原地。所以函数内第一个 `console.log(x)` 访问的是**局部变量 `x`**（此时为 `undefined`），而不是全局的 `1`——这就是提升造成的遮蔽。
2. 执行 `x = 2` 后输出 `2`。
3. 函数内的 `var x` 是局部变量，不影响全局，函数外 `console.log(x)` 输出 `1`。
4. `bar(10)` 中，形参 `a` 已在进入函数时初始化为 `10`；函数体内的 `var a` 声明与形参重复，声明被忽略，**不会把 `a` 重置为 `undefined`**，所以第一行输出 `10`。
5. 执行 `a = 3` 后输出 `3`。

如果把 `foo` 里的 `var` 换成 `let`，第一个 `console.log(x)` 会抛 `ReferenceError`（TDZ），而不是输出 `undefined`——这是区分"提升 + undefined"与"TDZ"的关键考点。

**评分维度**：
- `foo` 输出（35%）：能解释局部 var 提升遮蔽全局，第一行为 undefined
- 全局不受影响（15%）：知道局部 var 与全局 var 是不同绑定
- `bar` 参数行为（35%）：知道形参已初始化、重复 var 声明不重置
- 变体分析（15%）：能说出换成 let 后的 TDZ 差异

**常见错误**：
- `foo` 第一行答成 `1`，认为访问的是全局 `x`，忽略了局部 `var` 声明的提升遮蔽。
- `bar` 第一行答成 `undefined`，认为 `var a` 提升会覆盖实参的值。
- 认为函数内的 `var x = 2` 会修改全局 `x`，把第四行答成 `2`。

**延伸追问**：
- 如果 `bar` 的函数体里写的是 `let a = 3`（与形参同名），会发生什么？
- 函数体内 `var x` 和同名函数声明 `function x() {}` 同时存在时，提升结果是什么？

**相关题目**：
- [FB-01-CA-B-002 变量提升与函数声明覆盖](#FB-01-CA-B-002)
- [FB-01-CO-B-024 作用域与作用域链](#FB-01-CO-B-024)

**参考资源**：
- [MDN - var 提升](https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting)

**口头回答版**：
> foo 里 var x 声明提升到函数顶部，遮蔽了全局 x，所以第一行是 undefined，赋值后输出 2；函数内的 x 是局部绑定，全局仍是 1。bar 里形参 a 进入函数时已初始化为 10，体内重复的 var a 声明被忽略不会重置，所以先输出 10 再输出 3。如果换成 let，foo 第一行会因 TDZ 抛 ReferenceError。

---

---

<a id="FB-01-CA-B-009"></a>
### FB-01-CA-B-009：下面代码的输出是什么？（闭包是否共享同一个变量）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：闭包、词法环境、变量共享、作用域
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function createCounters() {
  let count = 0;
  return {
    inc() { return ++count; },
    get() { return count; }
  };
}

const a = createCounters();
const b = createCounters();
a.inc();
a.inc();
console.log(a.get());
console.log(b.get());

const fns = [];
for (var i = 0; i < 3; i++) {
  fns.push(function() { return i; });
}
console.log(fns[0](), fns[1](), fns[2]());
```

请逐行说出输出结果，并解释"闭包共享变量"在这两段代码中的不同表现。

**参考答案**：

```
2
0
3 3 3
```

解释：

**第一段**：每次调用 `createCounters()` 都会创建**一个全新的词法环境**，其中有自己的 `count`。`a` 和 `b` 各自持有独立的闭包环境，互不干扰。`a.inc()` 两次后 `a.get()` 为 `2`；`b` 从未自增，`b.get()` 为 `0`。同一个返回对象上的 `inc` 和 `get` 共享同一个 `count`，但两个返回对象之间不共享。

**第二段**：`var i` 是函数作用域（这里是脚本作用域），整个循环只有**一个** `i` 绑定。三个函数都闭包引用了这同一个 `i`；循环结束后 `i` 为 `3`，所以三个调用都返回 `3`。这是"多个闭包共享同一词法环境"的经典表现——闭包捕获的是**变量的引用**，不是创建闭包那一瞬间的值快照。

修复第二段：用 `let i`（每次迭代创建新绑定）、IIFE 传参、或 `forEach` 回调参数。

**评分维度**：
- 第一段输出（30%）：知道每次工厂调用生成独立词法环境
- 第二段输出（30%）：知道三个闭包共享同一个 var i
- 原理（25%）：能说出"闭包捕获变量引用而非值快照"
- 修复方案（15%）：能给出 let / IIFE 至少一种

**常见错误**：
- 认为 `b.get()` 也是 `2`，以为 `count` 是跨调用共享的静态变量。
- 认为第二段输出 `0 1 2`，误以为闭包保存的是当时的值。
- 修复时写 `var j = i; fns.push(function(){ return j; })` 放在循环里——`var` 声明仍然提升共享，结果不变。

**延伸追问**：
- 如果把第一段改成模块级 `let count = 0`，`createCounters` 返回的方法都引用它，输出会怎样？
- 如何用 ES6 的 `for (let i = ...)` 在规范层面解释"每次迭代新绑定"？

**相关题目**：
- [FB-01-CA-B-005 var 循环与闭包输出 0 1 2](#FB-01-CA-B-005)
- [FB-01-CO-B-003 什么是闭包](#FB-01-CO-B-003)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)

**口头回答版**：
> 每次调用 createCounters 都创建新的词法环境，a 和 b 的 count 各自独立，所以输出 2 和 0。而 var 循环里只有一个 i 绑定，三个函数闭包引用的是同一个 i 的引用而不是值快照，循环结束后 i 是 3，所以都返回 3。修复方法是把 var 换成 let 让每次迭代产生新绑定，或用 IIFE 传参。

---

---

<a id="FB-01-CA-B-010"></a>
### FB-01-CA-B-010：下面代码的输出是什么？（this 的隐式绑定与绑定丢失）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：this、隐式绑定、绑定丢失、箭头函数
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
'use strict';

const user = {
  username: 'Tom',
  greet() { console.log(this.username); }
};

user.greet();
const g = user.greet;
try { g(); } catch (e) { console.log('Error:', e.constructor.name); }

const obj2 = { username: 'Jerry', g: user.greet };
obj2.g();

const arrowUser = {
  username: 'Arrow',
  greet: () => console.log(this.username)
};
arrowUser.greet();
```

请逐行说出输出结果。

**参考答案**：

```
Tom
Error: TypeError
Jerry
undefined
```

解释：

1. `user.greet()`：隐式绑定，`this` 指向 `user`，输出 `'Tom'`。
2. `g()`：方法引用被提取后单独调用，丢失隐式绑定，退化为默认绑定；严格模式下 `this` 为 `undefined`，访问 `this.username` 抛 `TypeError: Cannot read properties of undefined`。`e.constructor.name` 为 `'TypeError'`。
3. `obj2.g()`：虽然函数来自 `user`，但调用形式是 `obj2.g()`，隐式绑定看的是**调用点**的对象，`this` 指向 `obj2`，输出 `'Jerry'`——函数定义在哪里不重要，谁调用它才重要。
4. `arrowUser.greet()`：箭头函数没有自己的 `this`，它捕获的是定义处的词法 `this`（这里是模块/脚本顶层，严格模式模块顶层 `this` 为 `undefined`），输出 `undefined`。这正说明**对象字面量不构成作用域**，把箭头函数写在对象属性里并不会让 `this` 指向该对象。

**评分维度**：
- 隐式绑定判断（30%）：第 1、3 行正确并能解释"看调用点"
- 绑定丢失（30%）：第 2 行知道严格模式下 this 为 undefined 且抛 TypeError
- 箭头函数（25%）：第 4 行知道箭头函数继承词法 this
- 边界认知（15%）：知道对象字面量不构成作用域

**常见错误**：
- 第 2 行答 `'Tom'`，认为 this 在方法定义时就绑定了 user。
- 第 3 行答 `'Tom'`，认为函数"属于" user 所以 this 还是 user。
- 第 4 行答 `'Arrow'`，误以为箭头函数写在对象里 this 就指向该对象。

**延伸追问**：
- 如果把第 2 行的代码放在非严格模式下运行，结果是什么？浏览器和 Node 表现一致吗？
- `user.greet.call(obj2)` 输出什么？说明显式绑定与隐式绑定的优先级。

**相关题目**：
- [FB-01-CO-B-027 为什么方法赋值后 this 会丢失](#FB-01-CO-B-027)
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)
- [FB-01-CA-A-005 this 绑定优先级综合](#FB-01-CA-A-005)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> user.greet() 隐式绑定输出 Tom；提取引用后单独调用 g() 丢失绑定，严格模式 this 是 undefined，访问属性抛 TypeError；obj2.g() 虽然函数来自 user，但隐式绑定看调用点，输出 Jerry；箭头函数没有自己的 this，继承定义处词法 this，对象字面量不构成作用域，所以输出 undefined。

---

---

<a id="FB-01-CA-B-011"></a>
### FB-01-CA-B-011：下面代码的输出是什么？（原型属性遮蔽与属性检查）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：原型链、属性遮蔽、hasOwnProperty、in 运算符
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
function Person(name) {
  this.name = name;
}
Person.prototype.name = 'proto';
Person.prototype.sayHi = function() { return 'hi ' + this.name; };

const p = new Person('Tom');
console.log(p.name);
console.log(p.sayHi());

delete p.name;
console.log(p.name);
console.log(p.hasOwnProperty('name'));
console.log('name' in p);
console.log('sayHi' in p);
console.log(p.constructor === Person);
```

请逐行说出输出结果，并解释原型链查找过程。

**参考答案**：

```
Tom
hi Tom
proto
false
true
true
true
```

解释：

1. `new Person('Tom')` 在实例上创建自有属性 `name = 'Tom'`。读取 `p.name` 时先在实例自身查找，命中即停，输出 `'Tom'`——自有属性**遮蔽**了原型上的同名属性。
2. `p.sayHi` 自身没有，沿 `__proto__` 找到 `Person.prototype.sayHi`；调用时 `this` 指向 `p`，`this.name` 仍为 `'Tom'`，输出 `'hi Tom'`。
3. `delete p.name` 只删除**实例自有**属性，不影响原型。再次读取 `p.name` 沿原型链找到 `'proto'`——遮蔽解除，原型属性"浮现"。
4. `hasOwnProperty` 只检查自有属性，已删除，为 `false`。
5. `in` 运算符沿**整条原型链**检查，`name` 在原型上存在，为 `true`。
6. `sayHi` 在原型上，`in` 为 `true`。
7. `p` 自身没有 `constructor`，沿原型链取到 `Person.prototype.constructor`，即 `Person`，为 `true`。

关键区分：`hasOwnProperty` 查自身，`in` 查整条链，`p.key !== undefined` 查整条链但会受属性值为 `undefined` 的干扰。

**评分维度**：
- 遮蔽与解除（35%）：正确说出 delete 前后 p.name 的两个值
- 原型链查找（25%）：能描述"先自身后原型"的查找顺序
- 检查方法差异（25%）：hasOwnProperty 与 in 的区别
- constructor 来源（15%）：知道实例的 constructor 来自原型

**常见错误**：
- 认为 `delete p.name` 会连原型上的 `'proto'` 一起删掉。
- 认为 `p.hasOwnProperty('name')` 在 delete 后还是 true。
- 认为 `p.constructor` 是实例自己的属性，说不出它沿原型链继承。

**延伸追问**：
- 如果给 `p` 赋值 `p.sayHi = function(){ return 'own'; }`，之后调用 `p.sayHi()` 输出什么？这属于遮蔽还是重写？
- 遍历对象时如何只拿到自有属性、跳过原型属性？

**相关题目**：
- [FB-01-CO-B-010 什么是原型和原型链](#FB-01-CO-B-010)
- [FB-01-CA-A-006 原型继承综合输出题](#FB-01-CA-A-006)

**参考资源**：
- [MDN - 对象属性的继承](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

**口头回答版**：
> 实例自有属性 name 遮蔽原型上的 name，所以先输出 Tom 和 hi Tom；delete 只删自有属性，之后沿原型链读到 proto。hasOwnProperty 只查自身所以是 false，in 运算符查整条原型链所以 name 和 sayHi 都是 true；p.constructor 也来自原型链，等于 Person。

---

---

<a id="FB-01-CA-B-012"></a>
### FB-01-CA-B-012：下面代码的输出是什么？（ToPrimitive 与 valueOf / toString）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：ToPrimitive、valueOf、toString、类型转换
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const obj = {
  valueOf() { return 42; },
  toString() { return 'obj'; }
};

console.log(obj + 1);
console.log(`${obj}`);
console.log(String(obj));

const obj2 = {
  toString() { return '100'; }
};
console.log(obj2 - 0);

console.log(1 + {});
console.log([1, 2] == '1,2');
```

请逐行说出输出结果，并解释每步的 ToPrimitive 转换路径。

**参考答案**：

```
43
'obj'
'obj'
100
'1[object Object]'
true
```

转换路径解释：

ToPrimitive 根据"提示"（hint）选择方法调用顺序：
- **number/default 提示**（`+`、`-`、`==` 与原始值比较）：先 `valueOf`，结果不是原始值再 `toString`。
- **string 提示**（模板字符串、`String()`）：先 `toString`，再 `valueOf`。
- 若对象定义了 `Symbol.toPrimitive`，它的优先级最高，直接决定转换结果。

逐行：

1. `obj + 1`：default 提示，先 `valueOf()` 得 `42`（原始值），`42 + 1 = 43`。
2. `` `${obj}` ``：string 提示，先 `toString()` 得 `'obj'`。
3. `String(obj)`：string 提示，`'obj'`。
4. `obj2 - 0`：number 提示，先找 `valueOf`（继承自 `Object.prototype`，返回对象自身，不是原始值），退化到 `toString()` 得 `'100'`，再转数字 `100 - 0 = 100`。
5. `1 + {}`：`{}` 走 default 提示，`valueOf` 返回自身，`toString` 得 `'[object Object]'`，有字符串则拼接为 `'1[object Object]'`。
6. `[1, 2] == '1,2'`：数组经 `toString` 即 `join(',')` 得 `'1,2'`，与右侧字符串相等，`true`。

**评分维度**：
- 两种提示的区别（35%）：能说出 default/number 先 valueOf、string 先 toString
- 各行正确率（35%）：答对 5 行以上
- 退化机制（20%）：能解释 obj2 没有 valueOf 时如何退化
- Symbol.toPrimitive（10%）：知道它的最高优先级

**常见错误**：
- 认为所有场景都先调 `valueOf`，不知道模板字符串走 string 提示先调 `toString`。
- 认为 `obj2 - 0` 是 `NaN`，不知道没有 valueOf 时会退化用 toString 的结果再转数字。
- 答不出 `[1, 2] == '1,2'` 的转换过程，以为是"数组自动 join"的黑魔法。

**延伸追问**：
- 实现一个对象，让 `obj == 1 && obj == 2 && obj == 3` 成立，怎么写？（valueOf 返回递增序列）
- `Symbol.toPrimitive` 的函数签名是什么？它接收什么参数？

**相关题目**：
- [FB-01-CO-B-023 显式类型转换规则](#FB-01-CO-B-023)
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)

**参考资源**：
- [MDN - Symbol.toPrimitive](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)

**口头回答版**：
> 对象转原始值按提示走两条路：数字或默认提示先 valueOf 再 toString，字符串提示先 toString 再 valueOf，Symbol.toPrimitive 优先级最高。obj 的 valueOf 返回 42，所以 obj+1 是 43；模板字符串走 toString 得 'obj'。obj2 没有 valueOf，减法退化到 toString 得 '100' 再转数字。数组 toString 就是 join 逗号，所以 [1,2] 等于字符串 '1,2'。

---

---

<a id="FB-01-SC-B-001"></a>
### FB-01-SC-B-001：商品列表点击任意按钮都提示最后一个商品，如何定位和修复？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：闭包、var、事件绑定、let、作用域
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
你在维护一个老项目（ES5 语法），商品列表页用如下代码渲染并绑定事件：

```js
var products = [
  { id: 1, name: '手机' },
  { id: 2, name: '耳机' },
  { id: 3, name: '键盘' }
];

for (var i = 0; i < products.length; i++) {
  var btn = document.createElement('button');
  btn.textContent = '查看 ' + products[i].name;
  btn.onclick = function() {
    alert('商品：' + products[i].name + '，价格加载中…');
  };
  document.body.appendChild(btn);
}
```

线上反馈：点击任意按钮弹出的都是"键盘"。请定位问题原因，给出至少两种修复方案，并说明各方案的取舍。

**参考答案**：

**原因定位**：`var i` 没有块级作用域，三次循环共享同一个 `i`。`onclick` 回调形成闭包，捕获的是 `i` 的**引用**而非当时的值。点击发生在循环结束之后，此时 `i === 3`，`products[3]` 为 `undefined`——严格来说会抛 `TypeError`（读取 `undefined.name`），表现出"总是最后一个/报错"的 bug。按钮文案正确是因为 `textContent` 在循环同步阶段读取了当时的 `i`。

**修复方案**：

方案一：IIFE 为每次迭代创建独立作用域（兼容 ES5 老代码，改动最小）：

```js
for (var i = 0; i < products.length; i++) {
  (function(j) {
    var btn = document.createElement('button');
    btn.textContent = '查看 ' + products[j].name;
    btn.onclick = function() {
      alert('商品：' + products[j].name);
    };
    document.body.appendChild(btn);
  })(i);
}
```

方案二：改用 `let`（ES6 块级作用域，每次迭代新绑定，最简洁；需确认构建链支持或项目已允许 ES6）：

```js
for (let i = 0; i < products.length; i++) { /* 其余不变 */ }
```

方案三：用数据属性 + 事件委托，彻底消除"每轮一个闭包"的模式（按钮很多时还能省内存）：

```js
var list = document.createElement('div');
products.forEach(function(p, idx) {
  var btn = document.createElement('button');
  btn.textContent = '查看 ' + p.name;
  btn.dataset.index = idx;
  list.appendChild(btn);
});
list.onclick = function(e) {
  var idx = e.target.dataset.index;
  alert('商品：' + products[idx].name);
};
document.body.appendChild(list);
```

**取舍**：方案一不引入新语法、适合老项目热修；方案二最直观但要求环境支持 ES6；方案三从根本上避免 N 个闭包、便于动态增删按钮，是长期最优解。另外 `forEach` 的回调参数天然为每轮创建新作用域，也是 ES5 兼容的改法。

**评分维度**：
- 原因定位（35%）：准确说出 var 共享同一 i、闭包捕获引用
- 修复方案（40%）：至少两种可运行方案，覆盖 IIFE 和 let/委托
- 取舍分析（25%）：能结合 ES5 兼容、内存、可维护性对比

**常见错误**：
- 只把 `var i` 改成 `var j` 换个名字，不理解问题在共享绑定而非命名。
- 在循环里写 `var j = i` 后闭包引用 `j`——`var` 声明提升后 `j` 仍被共享，修复无效。
- 认为"等按钮渲染完再绑事件"能解决问题，问题与时间无关，在于闭包引用。

**延伸追问**：
- 如果产品要求"点击后展示实时价格（异步请求）"，闭包里应该保存商品的 id 还是整个对象？为什么？
- 事件委托方案下，如果按钮内部还有图标元素，`e.target` 可能不是按钮本身，如何处理？

**相关题目**：
- [FB-01-CA-B-005 var 循环与闭包输出 0 1 2](#FB-01-CA-B-005)
- [FB-01-CA-B-009 闭包是否共享同一个变量](#FB-01-CA-B-009)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)

**口头回答版**：
> 原因是 var 没有块级作用域，三次循环共享同一个 i，onclick 闭包捕获的是 i 的引用，点击时 i 已经是 3，访问 products[3] 越界。修复有三种：IIFE 把每轮的 i 传参创建独立作用域，兼容老代码；改用 let 让每次迭代产生新绑定，最简洁；或者用 dataset 加事件委托，只绑一个监听器，避免每轮一个闭包，长期最优。

---

---

<a id="FB-01-SC-B-002"></a>
### FB-01-SC-B-002：类实例方法作为回调传入后 `this` 报 undefined，如何系统性修复？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：this、绑定丢失、回调、bind、箭头函数
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
一个搜索组件的代码如下：

```js
class SearchBox {
  constructor(el) {
    this.keyword = '';
    this.history = [];
    el.addEventListener('input', this.onInput);
    el.addEventListener('keydown', this.onEnter);
  }
  onInput(e) {
    this.keyword = e.target.value; // 运行时报 TypeError
  }
  onEnter(e) {
    if (e.key === 'Enter') this.history.push(this.keyword);
  }
}
```

线上报错 `Cannot read properties of undefined (reading 'keyword')`。请解释原因，给出至少三种修复方式并对比取舍，最后说明你倾向于在团队规范中采用哪一种。

**参考答案**：

**原因**：`addEventListener` 内部以 `listener.call(element, event)` 的形式调用回调（`this` 指向触发事件的 DOM 元素），所以 `onInput` 里的 `this` 是 `<input>` 元素而不是 `SearchBox` 实例。读取 `input.keyword` 得到 `undefined`，后续 `this.history.push` 直接抛 `TypeError`。本质是方法作为回调传递时丢失隐式绑定。

**修复方式**：

方式一：构造时 `bind`（兼容性好，语义明确）：

```js
constructor(el) {
  this.onInput = this.onInput.bind(this);
  el.addEventListener('input', this.onInput);
}
```

方式二：注册处包一层箭头函数（适合回调里还需要拿到 `event` 以外的上下文时）：

```js
el.addEventListener('input', (e) => this.onInput(e));
```

方式三：把方法定义为类字段箭头函数（`this` 在实例创建时锁定，传递再多层也不丢）：

```js
onInput = (e) => { this.keyword = e.target.value; };
```

**取舍对比**：

| 方案 | 优点 | 缺点 |
|------|------|------|
| bind | 不改变方法定义，仍可被子类重写；es5 兼容 | 每个回调都要写一行，易漏 |
| 注册处箭头包装 | 直观，可做参数适配 | 解绑 `removeEventListener` 时拿不到同一个函数引用，需额外保存 |
| 类字段箭头函数 | 一劳永逸，this 永远正确 | 方法不在原型上，每个实例一份拷贝；子类无法用 `super.onInput` 调用；需要编译支持 class fields |

**规范建议**：组件类中"只作为事件回调存在"的方法统一用类字段箭头函数；可能被继承重写的方法保留原型方法 + 构造时 bind。同时提醒：解绑监听时必须使用同一个函数引用，方式二若需要解绑要把包装函数存到 `this` 上。

**评分维度**：
- 原因定位（30%）：说出 addEventListener 以元素为 this 调用回调
- 修复方案（40%）：至少三种且代码正确
- 取舍对比（20%）：内存、继承、解绑等维度有具体差异
- 规范意识（10%）：能给出统一约定而非个案修复

**常见错误**：
- 在 `onInput` 方法内部第一行写 `this.onInput = this.onInput.bind(this)`，绑定时机已经太晚。
- 用方式二注册后直接 `el.removeEventListener('input', this.onInput)` 试图解绑，引用不匹配解不掉。
- 认为 `addEventListener` 会自动把 this 绑定到"注册它的对象"上。

**延伸追问**：
- 如果这个类还要在组件销毁时解绑事件，三种方式分别怎么配合 `removeEventListener`？
- 类字段箭头函数和原型方法在内存占用上有什么差别？一万个实例时影响多大？

**相关题目**：
- [FB-01-CO-B-027 为什么方法赋值后 this 会丢失](#FB-01-CO-B-027)
- [FB-01-CA-B-010 this 的隐式绑定与绑定丢失](#FB-01-CA-B-010)

**参考资源**：
- [MDN - addEventListener](https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener)
- [MDN - 类字段](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Public_class_fields)

**口头回答版**：
> addEventListener 调用回调时 this 指向触发事件的 DOM 元素，所以方法里的 this 不是类实例，访问 this.history 抛 TypeError。修复：构造时 bind、注册处包箭头函数、或把方法定义为类字段箭头函数。取舍上 bind 保留原型方法可继承但易漏写，注册处包装解绑时拿不到同一引用，类字段一劳永逸但每实例一份拷贝且子类不能 super 调用。规范上建议纯事件回调统一用类字段箭头函数。

---

---

<a id="FB-01-SC-B-003"></a>
### FB-01-SC-B-003：配置对象被下游函数悄悄修改引发串数据，如何防御？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：引用类型、数据类型、不可变数据、浅拷贝
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
一个图表组件库的调用方写了这样的代码：

```js
const baseOption = {
  title: { text: '默认标题' },
  series: [{ type: 'line', data: [1, 2, 3] }]
};

function renderChart(option) {
  option.title.text = '实时：' + new Date().toLocaleTimeString();
  option.series[0].data.push(Math.random());
  // ...渲染逻辑
}

renderChart(baseOption);
renderChart(baseOption); // 第二次渲染时标题被叠加、数据重复 push
```

调用方发现复用 `baseOption` 第二次渲染时数据被污染了。请解释根因，并给出调用方与组件库两侧各自的防御方案。

**参考答案**：

**根因**：对象是引用类型，`renderChart(baseOption)` 传的是**引用的拷贝**，函数内对 `option.title.text`、`option.series[0].data` 的修改直接写到了同一块堆内存上。JavaScript 的函数参数是"按值传递"，但对象这个"值"本身是引用——修改属性会共享，重新给形参赋值则不影响外部。

**调用方防御**（传参前拷贝）：

```js
// 浅拷贝只够第一层，嵌套的 series 数组仍共享，必须深拷贝
renderChart(structuredClone(baseOption));
// 或老环境：renderChart(JSON.parse(JSON.stringify(baseOption)));
```

**组件库防御**（不修改入参，内部克隆后操作）：

```js
function renderChart(option) {
  const opt = structuredClone(option); // 边界内先做防御性拷贝
  opt.title.text = '实时：' + new Date().toLocaleTimeString();
  opt.series[0].data.push(Math.random());
  // ...
}
```

**更强的约束手段**：

1. `Object.freeze` 冻结（注意是**浅冻结**，嵌套对象需递归冻结），修改时严格模式直接抛错，能尽早暴露问题。
2. 团队规范：公共配置对象约定为只读，函数文档标注"是否会修改入参"（JSDoc/TS 的 `readonly` 修饰）。
3. TypeScript：参数标注 `Readonly<T>` / `DeepReadonly<T>`，在编译期拦截。

**工程结论**：纯函数是默认约定——库函数不应修改入参；调用方不应假设库不修改入参，关键数据复用前先拷贝。`structuredClone` 是现代浏览器/Node 17+ 的原生深拷贝，比 `JSON.parse(JSON.stringify)` 更可靠（支持 Date、Map、循环引用等）。

**评分维度**：
- 根因解释（30%）：说出引用共享、参数按值传递但值是引用
- 双侧方案（40%）：调用方拷贝 + 库内防御性拷贝，知道浅拷贝不够
- 约束手段（20%）：freeze、TS readonly、文档约定至少一种
- 工具选型（10%）：知道 structuredClone 及 JSON 方案的局限

**常见错误**：
- 用 `{...baseOption}` 浅拷贝后认为问题解决——`series` 数组仍共享引用，push 照样污染。
- 认为"形参改名"（函数内写 `option = {...}` 开头再改）能防御——只防御了第一层。
- 对 `Object.freeze` 期望过深冻结，冻结后修改嵌套对象静默失败仍难排查。

**延伸追问**：
- 如果配置对象非常大且渲染频率很高，每次 `structuredClone` 的成本如何优化？（结构共享/immer、按需拷贝）
- 为什么 Redux 生态强调不可变更新？和这个场景有什么关系？

**相关题目**：
- [FB-01-CO-B-001 原始类型与引用类型](#FB-01-CO-B-001)
- [FB-01-CO-B-008 深拷贝与浅拷贝](#FB-01-CO-B-008)

**参考资源**：
- [MDN - structuredClone](https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone)
- [MDN - Object.freeze](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/freeze)

**口头回答版**：
> 根因是对象是引用类型，传参传的是引用拷贝，函数内改属性直接改到同一块内存。防御要双侧做：调用方复用前深拷贝，推荐原生 structuredClone；组件库内部先克隆入参再修改，保持纯函数约定。浅拷贝不够因为嵌套数组仍共享。还可以用 Object.freeze 尽早暴露问题、TypeScript readonly 编译期拦截。大型高频场景可考虑结构共享方案控制拷贝成本。

---

---

<a id="FB-01-SC-B-004"></a>
### FB-01-SC-B-004：引入第三方脚本后 `for...in` 遍历数组莫名多出一项，如何排查和根治？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：原型链、原型污染、for...in、hasOwnProperty
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
页面接入了一个第三方统计 SDK 后，多处老代码出现异常：原本长度为 3 的数组，用 `for...in` 遍历却输出了 4 个"下标"，最后一项是字符串 `'shuffle'`。请解释原因，给出快速止血方案和长期根治方案。

**参考答案**：

**原因**：第三方脚本在 `Array.prototype` 上添加了**可枚举**方法（如 `Array.prototype.shuffle = function(){...}`）。`for...in` 会遍历对象自身及**原型链上所有可枚举属性**，所以数组多出了 `'shuffle'` 这个键。数组的 `length` 不受方法影响仍是 3，但遍历结果包含原型属性，依赖 `for...in` 的老代码（求和、渲染、序列化）全部出错。

**快速止血**（不依赖第三方修复）：

方案一：把数组的 `for...in` 全部替换为下标遍历或 `for...of`：

```js
for (let i = 0; i < arr.length; i++) { /* 只访问真实元素 */ }
for (const item of arr) { /* for...of 走迭代器，不受可枚举原型属性影响 */ }
```

方案二：无法大改代码时，在 `for...in` 内加 `hasOwnProperty` 过滤：

```js
for (const key in obj) {
  if (!Object.prototype.hasOwnProperty.call(obj, key)) continue;
  // ...
}
```

**根治方案**：

1. 升级或替换 SDK：正规库不应给原生原型打可枚举补丁；查 changelog 或换源。
2. 若必须保留该补丁，自己把它改成不可枚举：
   ```js
   Object.defineProperty(Array.prototype, 'shuffle', {
     value: Array.prototype.shuffle,
     enumerable: false,
     writable: true,
     configurable: true
   });
   ```
3. 建立防线：CI 中加入"禁止给原生原型添加可枚举属性"的 lint/测试；对第三方脚本考虑沙箱或 iframe 隔离。
4. 团队规范：数组遍历禁用 `for...in`（它遍历的是键且包含原型链），对象 `for...in` 必须配 `hasOwnProperty`。

**排查路径**（面试中说出加分）：控制台执行 `Object.keys(Array.prototype)` 或 `for (const k in Array.prototype) console.log(k)`，能快速发现多出的可枚举成员；再用 `Array.prototype.shuffle.toString()` 定位来源脚本。

**评分维度**：
- 原因定位（30%）：说出原型可枚举属性 + for...in 沿链遍历
- 止血方案（30%）：for 下标/for...of/hasOwnProperty 至少两种
- 根治方案（25%）：defineProperty 不可枚举化、升级 SDK、规范防线
- 排查手段（15%）：能给出控制台定位补丁来源的方法

**常见错误**：
- 误判为"数组 length 被改了"或"数据被污染了"，没有意识到问题在遍历方式而非数据本身。
- 用 `delete Array.prototype.shuffle` 止血，SDK 后续逻辑调用该方法直接报错，引入新故障。
- 只在对象遍历加 `hasOwnProperty`，不知道数组场景应直接弃用 `for...in`。

**延伸追问**：
- 这和安全领域的"原型链污染"（`__proto__` 注入）是同一类问题吗？区别是什么？
- 如果 `for...in` 遍历的是普通对象且确实需要继承属性，怎么区分哪些继承属性是"合法业务属性"？

**相关题目**：
- [FB-01-CA-B-011 原型属性遮蔽与属性检查](#FB-01-CA-B-011)
- [FB-01-CO-A-002 `for...of` 和 `for...in` 的区别](#FB-01-CO-A-002)

**参考资源**：
- [MDN - for...in](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...in)
- [MDN - Object.defineProperty](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty)

**口头回答版**：
> 第三方 SDK 在 Array.prototype 上加了可枚举方法，for...in 会遍历原型链上所有可枚举属性，所以多出了 shuffle。数据本身没问题，问题在遍历方式。止血：数组改用下标循环或 for...of，for...of 走迭代器不受影响；对象遍历加 hasOwnProperty 过滤。根治：把补丁用 defineProperty 改成不可枚举、推动 SDK 升级，团队规范禁止数组用 for...in，CI 加防线。

---

---

<a id="FB-01-CO-B-029"></a>
### FB-01-CO-B-029：宏任务和微任务分别有哪些常见成员？`queueMicrotask` 是做什么的？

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

---

<a id="FB-01-CO-B-030"></a>
### FB-01-CO-B-030：为什么说 Promise 的状态是不可逆的？executor 中多次调用 resolve 会怎样？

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
- [FB-01-CO-A-024 Promise.resolve 的细节](#FB-01-CO-A-024)

**参考资源**：
- [Promises/A+ 规范](https://promisesaplus.com/)
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)

**口头回答版**：
> Promise 只有 pending、fulfilled、rejected 三个状态，且只能从 pending 单向流转到 fulfilled 或 rejected。一旦 settled 就锁定，executor 里多次调用 resolve 或 reject 只有第一次生效，其余被静默忽略。这样保证 then 回调最多执行一次，结果可以被安全地多处订阅和缓存。

---

---

<a id="FB-01-CO-B-031"></a>
### FB-01-CO-B-031：async 函数的返回值是什么？`return` 一个普通值会发生什么？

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
- [FB-01-CO-B-034 await 后面可以跟非 Promise 值吗](#FB-01-CO-B-034)
- [FB-01-CA-B-013 async/await 基础执行顺序](#FB-01-CA-B-013)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)

**口头回答版**：
> async 函数永远返回 Promise。return 普通值得到 fulfilled 的 Promise；return 一个 Promise 时外层跟随它的状态而不是包两层；throw 得到 rejected；不写 return 得到值为 undefined 的 fulfilled Promise。所以调用 async 函数必须 await 或 then，否则拿到的是 Promise 本身。

---

---

<a id="FB-01-CO-B-032"></a>
### FB-01-CO-B-032：`Promise.prototype.finally` 有什么作用？它的回调返回值会影响链式结果吗？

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
- [FB-01-CA-B-014 finally 透传输出题](#FB-01-CA-B-014)
- [FB-01-CO-A-001 Promise 的链式调用原理](#FB-01-CO-A-001)

**参考资源**：
- [MDN - Promise.prototype.finally](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)

**口头回答版**：
> finally 无论成功失败都会执行，回调不接收参数，返回值被忽略，原来的结果或错误会原样透传给后面的 then 或 catch。唯一的例外是 finally 回调里自己抛错或返回 rejected Promise，链会以这个新错误失败。常用来做关闭 loading 这类清理工作。

---

---

<a id="FB-01-CO-B-033"></a>
### FB-01-CO-B-033：Generator 函数的基本用法是什么？`next()` 的返回值结构是什么？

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
- [FB-01-CA-A-008 Generator 执行顺序输出题](#FB-01-CA-A-008)
- [FB-01-CO-P-004 Generator 和 Iterator 的关系](#FB-01-CO-P-004)

**参考资源**：
- [MDN - function*](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*)

**口头回答版**：
> function* 声明的函数调用后不执行，返回一个生成器对象。每次调 next()，函数体执行到下一个 yield 暂停，返回 { value, done }；done 为 true 时表示函数 return 或执行完毕。生成器对象可直接 for...of，但拿不到 return 的值。常用于惰性序列和手动控制迭代。

---

---

<a id="FB-01-CO-B-034"></a>
### FB-01-CO-B-034：`await` 后面可以跟非 Promise 值吗？会发生什么？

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
- [FB-01-CO-B-031 async 函数的返回值](#FB-01-CO-B-031)
- [FB-01-CA-B-013 async/await 基础执行顺序](#FB-01-CA-B-013)

**参考资源**：
- [MDN - await](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await)
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)

**口头回答版**：
> await 可以跟任意值：普通值会被 Promise.resolve 包装，Promise 会跟随状态，thenable 会被调用 then 方法解开。重点是即使 await 一个普通值，后面的代码也不会同步执行，而是进入微任务队列异步恢复，所以 await 42 后面的 log 会晚于同步代码执行。

---
---

<a id="FB-01-CA-B-013"></a>
### FB-01-CA-B-013：下面代码的输出顺序是什么？（await 让出微任务）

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
- [FB-01-CA-A-009 async/await 混合进阶输出题](#FB-01-CA-A-009)

**参考资源**：
- [MDN - await](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await)

**口头回答版**：
> 输出是 script start、foo start、script end、foo end。关键是 async 函数在第一个 await 之前的代码同步执行，await 之后的部分被放进微任务队列，等同步代码跑完才恢复。一句话：await 把函数切成两段，前段同步、后段微任务。

---

---

<a id="FB-01-CA-B-014"></a>
### FB-01-CA-B-014：下面代码的输出是什么？（Promise 链上 finally 的透传行为）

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
- [FB-01-CO-B-032 Promise.prototype.finally 的作用](#FB-01-CO-B-032)
- [FB-01-CO-A-001 Promise 的链式调用原理](#FB-01-CO-A-001)

**参考资源**：
- [MDN - Promise.prototype.finally](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)

**口头回答版**：
> 输出依次是 finally-1、finally-2、then: ok、catch: bad。finally 的回调不接收参数、返回值被忽略，链上的值或错误原样透传，所以第一条链 then 拿到 ok，第二条链错误穿过 finally 被 catch 捕获。两条链之间按微任务注册顺序交错执行。

---

---

<a id="FB-01-CA-B-015"></a>
### FB-01-CA-B-015：下面代码的输出是什么？（Promise 的 executor 是同步执行的）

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
- [FB-01-CO-B-030 Promise 状态不可逆](#FB-01-CO-B-030)
- [FB-01-CA-B-004 宏任务与微任务输出题](#FB-01-CA-B-004)

**参考资源**：
- [MDN - Promise 构造函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/Promise)

**口头回答版**：
> 输出 start、executor、after resolve、end、then: done。new Promise 的 executor 是同步执行的，resolve 也不会中断它，所以前两行在构造时就输出；then 只是注册回调，回调进微任务队列，等同步代码 end 输出后才执行。

---

---

<a id="FB-01-CA-B-016"></a>
### FB-01-CA-B-016：下面代码的输出是什么？（then 链上的值传递与穿透）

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
- [FB-01-CA-B-014 finally 透传输出题](#FB-01-CA-B-014)
- [FB-01-CO-A-001 Promise 的链式调用原理](#FB-01-CO-A-001)

**参考资源**：
- [MDN - Promise.prototype.then](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then)

**口头回答版**：
> 输出 A: 1、B: undefined、D: 7、C: 10。规则有两条：每个 then 的返回值决定下一个 then 的输入，不显式 return 就是 undefined，所以 B 拿到 undefined；then 不传回调时值会原样穿透，所以第二条链拿到 7。另外两条链的回调在同一微任务队列交错执行，B 返回 10 后 C 排在已入队的 D 后面，所以 D 先于 C 输出。

---

---

<a id="FB-01-CA-B-017"></a>
### FB-01-CA-B-017：下面的 `try/catch` 能捕获到错误吗？输出是什么？（异步错误的捕获边界）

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
---

<a id="FB-01-SC-B-005"></a>
### FB-01-SC-B-005：页面初始化需要调用三个接口：先登录拿 token，再用 token 查用户信息，最后按用户 ID 拉订单列表。你会怎么组织这段异步代码？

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
- [FB-01-SC-B-007 给接口请求加超时控制](#FB-01-SC-B-007)
- [FB-01-CA-A-010 Promise.all 的 fail-fast 行为](#FB-01-CA-A-010)

**参考资源**：
- [MDN - Promise.all](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

**口头回答版**：
> 有依赖的就用 async/await 顺序写，try/catch 统一兜底；发现无依赖的接口改成 Promise.all 并行，总耗时从求和变取最大；某个模块允许失败时用 allSettled 或单请求 catch 降级，保证局部失败不拖垮整页。loading 统一在 finally 里关闭。

---

---

<a id="FB-01-SC-B-006"></a>
### FB-01-SC-B-006：上传文件后后端异步转码，前端需要轮询任务状态直到完成。请设计这个轮询逻辑。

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
- [FB-01-SC-B-007 给接口请求加超时控制](#FB-01-SC-B-007)
- [FB-01-CD-A-017 手写带重试的请求函数](#FB-01-CD-A-017)

**参考资源**：
- [MDN - setInterval](https://developer.mozilla.org/zh-CN/docs/Web/API/setInterval)
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)

**口头回答版**：
> 用 async 函数加 while 循环：每次 await 查询，成功 return、失败 throw，否则 sleep 两秒再下一轮，超过 deadline 抛超时。不用 setInterval 是因为它不管上一次请求是否结束，弱网下请求会重叠乱序，而且清理点分散容易泄漏。可以再加指数退避和页面隐藏时暂停。

---

---

<a id="FB-01-SC-B-007"></a>
### FB-01-SC-B-007：如何给任意一个接口请求加上 5 秒超时控制？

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
- [FB-01-CD-A-017 手写带重试的请求函数](#FB-01-CD-A-017)

**参考资源**：
- [MDN - Promise.race](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)
- [MDN - AbortSignal.timeout](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal/timeout_static)

**口头回答版**：
> 用 Promise.race 或手动包装一个 setTimeout reject 即可实现 5 秒超时。但要明确：超时只是放弃等待，原请求还在跑；真正取消要用 AbortController，abort 后 fetch 以 AbortError reject 并断开连接，新项目可以直接用 AbortSignal.timeout。工程上应把超时和取消封装进统一请求层。

---
---

<a id="FB-01-CD-B-005"></a>
### FB-01-CD-B-005：手写一个 promisify 函数，把回调风格（error-first）的函数转换成返回 Promise 的函数。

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
- [FB-01-CD-A-017 手写带重试的请求函数](#FB-01-CD-A-017)

**参考资源**：
- [Node.js 文档 - util.promisify](https://nodejs.org/api/util.html#utilpromisifyoriginal)
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)

**口头回答版**：
> 返回一个普通函数，内部 new Promise，把原函数用 call 绑定 this 调用，参数末尾追加 error-first 回调：有 err 就 reject，否则 resolve data。两个易错点：包装函数不能是箭头函数否则 this 丢失；err 分支不能漏。Node 里的 util.promisify 就是这个思路，还支持多回调值和 custom 自定义。

---

---

<a id="FB-01-CO-B-035"></a>
### FB-01-CO-B-035：可选链 `?.` 和空值合并 `??` 是什么？和 `||` 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：可选链、空值合并、ES2020、新语法
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 ES2020 引入的可选链运算符 `?.` 与空值合并运算符 `??` 的语义，并说明 `??` 与逻辑或 `||` 的区别及各自适用场景。

**参考答案**：

**核心要点**：`?.` 在左侧为 `null`/`undefined` 时短路返回 `undefined`，避免深层取值抛错；`??` 只在左侧为 `null`/`undefined` 时取右值，而 `||` 会把所有 falsy 值（`0`、`''`、`false`、`NaN`）都替换掉。

**详细解释**：

1. 可选链 `?.` 有三种形态：
   - `obj?.prop`：属性访问，等价于 `obj == null ? undefined : obj.prop`。
   - `obj?.[expr]`：动态属性访问。
   - `fn?.(args)`：函数调用，函数不存在时不调用、返回 `undefined`。
   注意短路是"整段"的：`a?.b.c` 中 `a` 为 nullish 时整个表达式为 `undefined`，不会再访问 `.c`。
2. 空值合并 `??`：`a ?? b` 仅当 `a` 为 `null` 或 `undefined` 时结果为 `b`，`0`、`''`、`false` 都会原样保留。
3. `||` 的判断标准是 falsy。当合法值本身可能是 falsy（如重试次数 `0`、空字符串标签、开关 `false`）时，用 `||` 给默认值是 bug 的温床，应改用 `??`。
4. 语法限制：`??` 不能直接与 `&&` / `||` 混用而不加括号（`a ?? b || c` 是 SyntaxError），必须显式加括号表明优先级。

```js
const cfg = { retries: 0, label: '' };
cfg.retries ?? 3;  // 0（保留合法值）
cfg.retries || 3;  // 3（错误地覆盖了 0）
cfg.label ?? '默认'; // ''（保留）
cfg.label || '默认'; // '默认'（可能不是预期）

user?.address?.city; // user 为 null 时返回 undefined，不抛错
api.fetch?.();       // 方法存在才调用
```

**最佳实践**：给"配置默认值"用 `??`；做"真假分支"判断用 `||`；访问不确定存在的深层属性用 `?.`，但不要用 `?.` 掩盖本该存在的结构问题（会吞掉拼写错误）。

**评分维度**：
- 语义准确性（40%）：能准确说出两者的 nullish 短路语义
- 与 `||` 的区别（35%）：能用 `0`、`''` 等 falsy 反例说明区别
- 使用场景（25%）：能举出配置默认值、深层属性访问等真实场景

**常见错误**：
- 认为 `??` 只是 `||` 的新写法，在 `0`/`''` 是合法值的场景仍用 `||` 导致默认值错误覆盖。
- 以为 `a?.b.c` 在 `a` 为 nullish 时还会继续求值 `.c`（实际整体短路为 `undefined`）。
- 写出 `a ?? b || c` 这种无括号混用，遇到 SyntaxError 不知道怎么加括号。
- 滥用 `?.` 链（如 `data?.a?.b?.c?.d`）掩盖接口结构约定，让数据缺失问题静默化。

**延伸追问**：
- `??=` 是什么？和 `a = a ?? b` 有什么区别？（可引出 ES2021 逻辑赋值）
- `fn?.()` 在函数存在但 `this` 绑定场景下行为如何？

**相关题目**：
- [FB-01-CO-B-013 默认参数、剩余参数与展开运算符](#FB-01-CO-B-013)
- [FB-01-CO-B-007 `null` 和 `undefined` 的区别](#FB-01-CO-B-007)

**参考资源**：
- [MDN - 可选链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining)
- [MDN - 空值合并](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)

**口头回答版**：
> `?.` 在左边是 null 或 undefined 时直接短路返回 undefined，不会抛错；`??` 只在左边是 null/undefined 时取右值，而 `||` 会把 0、空串、false 这些 falsy 值也替换掉。所以给配置项设默认值用 `??`，做真假判断用 `||`，深层取值用 `?.`，但别用它掩盖接口约定问题。

---

---

<a id="FB-01-CO-B-036"></a>
### FB-01-CO-B-036：逻辑赋值运算符 `&&=`、`||=`、`??=` 是什么？有哪些实际用途？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：逻辑赋值、ES2021、新语法
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 ES2021 引入的三个逻辑赋值运算符 `&&=`、`||=`、`??=` 的语义，并分别给出一个实际使用场景。

**参考答案**：

**核心要点**：三者分别是逻辑与、逻辑或、空值合并与赋值的复合写法：`a &&= b` 等价于 `a && (a = b)`，`a ||= b` 等价于 `a || (a = b)`，`a ??= b` 等价于 `a ?? (a = b)`，且都带短路——条件不满足时右值不求值、不赋值。

**详细解释**：

| 运算符 | 语义 | 赋值条件 |
|--------|------|----------|
| `a &&= b` | `a` 为 truthy 时赋值为 `b` | truthy |
| `a \|\|= b` | `a` 为 falsy 时赋值为 `b` | falsy |
| `a ??= b` | `a` 为 nullish 时赋值为 `b` | 仅 `null`/`undefined` |

典型场景：

1. `??=` —— 惰性初始化、补默认配置：

```js
function ensureCache(obj) {
  obj.cache ??= new Map(); // 只在缺失时创建，重复调用安全
  return obj.cache;
}
config.timeout ??= 3000;   // 只补没传过的项，0 不会被覆盖
```

2. `||=` —— 按 falsy 兜底（注意会把 `0`、`''` 也覆盖，多数场景应优先 `??=`）：

```js
el.textContent ||= '加载中…';
```

3. `&&=` —— 条件满足才更新：

```js
user.isAdmin &&= hasPermission(user, 'audit'); // 是 admin 且通过校验才保持 true
opts.debug &&= !isProd;                        // 生产环境强制关闭 debug
```

**最佳实践**：三者都有短路特性，`b` 是昂贵表达式时（如 `obj.cache ??= buildCache()`），只有真正赋值时才执行，天然适合做惰性求值。优先 `??=`，`||=` 只在明确要把所有 falsy 视为"空"时使用。

**评分维度**：
- 语义准确性（40%）：能正确拆解三个运算符的等价写法与短路特性
- 场景匹配（35%）：能举出惰性初始化、默认配置、条件更新等场景
- 边界意识（25%）：能说明 `||=` 与 `??=` 在 falsy 值上的差异

**常见错误**：
- 把 `a ??= b` 理解成 `a = a || b` 的简写，忽略 `0`、`''` 不会被 `??=` 覆盖。
- 以为右值总会被求值，不知道 `&&=`/`||=`/`??=` 都有短路，`b` 只在赋值时才求值。
- 在需要保留 `0` 的计数场景使用 `||=` 兜底，把合法的 `0` 覆盖成默认值。

**延伸追问**：
- `obj.a.b ??= c` 在 `obj.a` 为 `undefined` 时会怎样？（抛 TypeError，逻辑赋值不做可选链式穿透）
- 为什么 `??=` 比手写 `if (a == null) a = b` 更适合做惰性初始化？

**相关题目**：
- [FB-01-CO-B-035 可选链与空值合并](#FB-01-CO-B-035)
- [FB-01-CO-B-007 `null` 和 `undefined` 的区别](#FB-01-CO-B-007)

**参考资源**：
- [MDN - 逻辑赋值运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_nullish_assignment)

**口头回答版**：
> 三个运算符分别是"与赋值、或赋值、空值赋值"：`a &&= b` 是 a 为真才赋 b，`a ||= b` 是 a 为 falsy 才赋 b，`a ??= b` 只在 a 是 null/undefined 时赋 b，且都有短路，右值只在真正赋值时才求值。最常用的是 `??=` 做惰性初始化和补默认配置，比如 `obj.cache ??= new Map()`。

---

---

<a id="FB-01-CO-B-037"></a>
### FB-01-CO-B-037：`Array.prototype.at()` 和 `String.prototype.at()` 解决了什么问题？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：at、ES2022、数组、字符串
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 ES2022 引入的 `at()` 方法在数组和字符串上的行为，它相比方括号索引解决了什么问题？

**参考答案**：

**核心要点**：`at(index)` 支持负整数索引——`arr.at(-1)` 取最后一个元素，无需再写 `arr[arr.length - 1]`；索引越界返回 `undefined`。

**详细解释**：

```js
const arr = ['a', 'b', 'c'];
arr.at(0);   // 'a'
arr.at(-1);  // 'c'，等价于 arr[arr.length - 1]
arr.at(-3);  // 'a'
arr.at(5);   // undefined

'你好世界'.at(-1); // '界'
```

要点：

1. 方括号 `arr[-1]` 不是"倒数第一"，而是访问名为 `"-1"` 的属性，返回 `undefined`；`at()` 才提供真正的相对索引。
2. 参数会被截断为整数（`arr.at(1.9)` 等价于 `arr.at(1)`）。
3. 越界返回 `undefined` 而不是抛错，与方括号行为一致，配合 `??` 写兜底很自然：`arr.at(-1) ?? '空列表'`。
4. `at()` 也存在于 TypedArray（`Int8Array` 等）上。字符串场景注意：它与 `charAt` 一样按 UTF-16 码元取，对代理对字符（如 emoji）可能取到半个字符，需要按字符取时应配合 `[...str]` 或 `Intl.Segmenter`。

**最佳实践**：取尾部元素、倒数第 N 个元素优先用 `at(-n)`，比 `arr[arr.length - n]` 更短且不容易算错；不要在需要兼容极旧环境时裸用（ES2022，必要时由构建工具 polyfill）。

**评分维度**：
- 行为描述（40%）：能说明负数索引与越界返回 `undefined`
- 对比认知（35%）：能指出 `arr[-1]` 实际是属性访问这一陷阱
- 边界情况（25%）：知道字符串场景下的码元问题或 TypedArray 支持

**常见错误**：
- 以为 `arr[-1]` 本来就能取最后一个元素，把它当作 `at(-1)` 的等价写法。
- 认为越界会抛异常，导致不必要的 try/catch。
- 在含 emoji 的字符串上用 `at(-1)` 取"最后一个字符"，拿到孤立代理项而不自知。

**延伸追问**：
- `arr.at(-1)` 和 `arr.slice(-1)[0]`、展开运算符相比各有什么优劣？
- 如果要把一个数组"环形取值"（索引任意大都能落到有效位置），怎么基于 `at` 或取模实现？

**相关题目**：
- [FB-01-CO-B-011 解构赋值的常见用法](#FB-01-CO-B-011)
- [FB-01-CO-A-031 Intl 家族 API（含 Segmenter）](#FB-01-CO-A-031)

**参考资源**：
- [MDN - Array.prototype.at](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/at)

**口头回答版**：
> `at()` 是 ES2022 给数组和字符串加的索引方法，核心能力就是支持负数索引：`arr.at(-1)` 直接拿最后一个元素，不用再写 `arr[arr.length-1]`。越界返回 undefined 不抛错。要注意 `arr[-1]` 其实是访问属性名 "-1"，永远拿不到倒数元素；另外字符串上它是按 UTF-16 码元取的，对 emoji 这类代理对字符要小心。

---

---

<a id="FB-01-CO-B-038"></a>
### FB-01-CO-B-038：BigInt 是什么？它和 Number 混用时有哪些坑？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：BigInt、ES2020、数据类型、精度
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 ES2020 引入的 BigInt 解决什么问题、如何使用，以及它与 Number 混用时的限制和常见坑。

**参考答案**：

**核心要点**：BigInt 是表示任意精度整数的原始类型，解决 Number 双精度浮点只能安全表示 `±(2^53 - 1)`（`Number.MAX_SAFE_INTEGER`）以内整数的问题。

**详细解释**：

1. 创建方式：字面量后缀 `n`（`123n`）或 `BigInt(123)` / `BigInt('123')`。`typeof 10n === 'bigint'`。
2. 典型动机：后端雪花 ID（64 位）超过 `2^53`，用 Number 接收会精度丢失（`9007199254740993` 变成 `9007199254740992`）。
3. 混用限制：
   - 算术运算不允许 BigInt 与 Number 混算：`1n + 2` 抛 TypeError，必须显式转换（`1n + BigInt(2)` 或 `Number(1n) + 2`）。
   - 比较运算可以混用且按数值比较：`1n == 1` 为 `true`，`1n === 1` 为 `false`（类型不同），`1n < 2` 为 `true`。
   - `Math` 对象方法不接受 BigInt（`Math.max(1n, 2n)` 抛错）。
   - BigInt 没有小数：除法向零取整，`5n / 2n === 2n`。
   - `JSON.stringify({ id: 1n })` 直接抛 TypeError，需要自定义 `toJSON` 或 replacer。
4. 转换风险：`Number(big)` 超过安全范围会静默丢精度；`BigInt(1.5)` 抛 RangeError（只能转整数）。

```js
// 处理后端大整数的常见模式
const id = BigInt(resp.id);            // 字符串接入最安全
JSON.stringify({ id: id.toString() }); // 序列化成字符串传输
```

**最佳实践**：大整数在系统边界（HTTP 入参/出参）一律用字符串承载，进入内存后再转 BigInt 计算；不要在整个项目里混用两种数字类型，选定边界做一次性转换。

**评分维度**：
- 概念动机（30%）：能说出 2^53 精度上限与大整数 ID 场景
- 混用规则（45%）：能说出算术禁混算、比较可混用、`==`/`===` 差异、JSON 序列化抛错
- 工程实践（25%）：知道字符串边界传输、显式转换的取舍

**常见错误**：
- 直接 `1n + 1` 混算导致 TypeError，不清楚必须显式转换。
- 认为 `1n === 1` 为 true（实际 `==` 为 true、`===` 为 false）。
- 对含 BigInt 的对象直接 `JSON.stringify`，运行时抛错才发现。
- 用 `BigInt(3.14)` 或 `BigInt('3.14')` 期望得到 3n，实际是 RangeError/SyntaxError。

**延伸追问**：
- `Number(BigInt('9007199254740993'))` 的结果是什么？为什么危险？
- 如果后端坚持返回数字类型的雪花 ID，前端有哪些补救方案？

**相关题目**：
- [FB-01-CO-B-001 JavaScript 数据类型](#FB-01-CO-B-001)
- [FB-01-CO-A-012 Object.is 与 === 的区别](#FB-01-CO-A-012)

**参考资源**：
- [MDN - BigInt](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt)

**口头回答版**：
> BigInt 是 ES2020 加的原始类型，表示任意精度整数，解决 Number 只能安全表示 2^53 以内整数的问题，典型场景是后端雪花 ID。写法是数字加 n 或 BigInt()。混用有三个坑：算术运算不能和 Number 混算会抛 TypeError；比较可以混，`1n == 1` 为 true 但 `===` 为 false；JSON.stringify 遇到 BigInt 直接抛错，所以大整数在接口边界统一用字符串传输，进内存再转。

---

---

<a id="FB-01-CO-B-039"></a>
### FB-01-CO-B-039：`Intl.NumberFormat` 有哪些常用格式化能力？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript、33 国际化
**标签**：Intl、数字格式化、国际化、i18n
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 `Intl.NumberFormat` 的基本用法，并展示货币、百分比、紧凑记数（compact）三类常见格式化。

**参考答案**：

**核心要点**：`new Intl.NumberFormat(locale, options)` 创建一个数字格式化器，`format()` 按本地化规则输出，覆盖千分位、货币、百分比、单位、紧凑记数等需求，替代手写正则加逗号的做法。

**详细解释**：

```js
// 1. 千分位（本地化分组）
new Intl.NumberFormat('zh-CN').format(1234567.89); // "1,234,567.89"
new Intl.NumberFormat('de-DE').format(1234567.89); // "1.234.567,89"（分隔符随 locale 变化）

// 2. 货币
new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' }).format(99.5);  // "¥99.50"
new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(99.5);  // "$99.50"
new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'JPY' }).format(99.5);  // "JP¥100"（日元 0 位小数，自动四舍五入）

// 3. 百分比
new Intl.NumberFormat('zh-CN', { style: 'percent' }).format(0.1234); // "12%"（0.1234 作为 12.34% 处理，默认 0 位小数）
new Intl.NumberFormat('zh-CN', { style: 'percent', maximumFractionDigits: 2 }).format(0.1234); // "12.34%"

// 4. 紧凑记数
new Intl.NumberFormat('en', { notation: 'compact' }).format(12000);   // "12K"
new Intl.NumberFormat('zh-CN', { notation: 'compact' }).format(12000); // "1.2万"

// 5. 小数位控制
new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(3.1); // "3.10"
```

**注意事项**：

1. 货币的小数位由币种决定（JPY 0 位、USD 2 位），无需手写。
2. **格式化器创建有开销**，应缓存复用而不是每次渲染都 `new`，高频路径差异可达一个数量级。
3. `percent` 接收的是比率值（0.12 → "12%"），不是已经乘过 100 的数。
4. 它只做格式化不做换算：货币不做汇率换算，单位不做单位转换。

**评分维度**：
- API 掌握（40%）：能写出货币、百分比、紧凑记数三类用法
- 本地化意识（30%）：理解输出随 locale 变化、币种决定小数位
- 工程细节（30%）：提到缓存实例或 percent 语义等易错点

**常见错误**：
- 手写 `/\B(?=(\d{3})+(?!\d))/g` 加千分位，不支持多 locale 且容易出边界 bug。
- 给 percent 传已乘 100 的值（`format(12.34)` 输出 "1,234%"）。
- 在渲染循环里每次 `new Intl.NumberFormat(...)`，造成不必要的性能开销。
- 以为传 `currency: 'CNY'` 会自动做汇率换算。

**延伸追问**：
- 如何在 Node.js 服务端保证 `Intl` 输出与浏览器一致？（small-icu / full-icu 问题）
- 如果需要"会计格式"（负数用括号表示），`currencySign: 'accounting'` 有什么效果？

**相关题目**：
- [FB-01-CO-B-040 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-040)
- [FB-01-CO-A-031 Intl 家族 API 全景](#FB-01-CO-A-031)

**参考资源**：
- [MDN - Intl.NumberFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

**口头回答版**：
> `Intl.NumberFormat` 是原生数字本地化格式化器，传 locale 和 options 创建实例再 format。常用四类：千分位、货币（`style:'currency'` 加币种，小数位自动按币种定）、百分比（`style:'percent'`，注意传的是比率，0.12 输出 12%）、紧凑记数（`notation:'compact'`，中文输出"1.2万"）。两个工程要点：实例要缓存复用，它不做汇率换算只做展示。

---

---

<a id="FB-01-CO-B-040"></a>
### FB-01-CO-B-040：`Intl.DateTimeFormat` 如何本地化格式化日期？`dateStyle`/`timeStyle` 怎么用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript、33 国际化
**标签**：Intl、日期格式化、时区、i18n
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 `Intl.DateTimeFormat` 的基本用法，说明 `dateStyle`/`timeStyle` 预设与逐项字段（`year`/`month` 等）两种配置方式的区别，以及如何指定时区。

**参考答案**：

**核心要点**：`new Intl.DateTimeFormat(locale, options)` 按本地化规则格式化 `Date`；`dateStyle`/`timeStyle` 提供 `full`/`long`/`medium`/`short` 四档预设，与逐项字段配置互斥；用 `timeZone` 选项指定 IANA 时区。

**详细解释**：

```js
const d = new Date('2025-06-01T12:00:00Z');

// 预设样式（推荐，最贴合本地习惯）
new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full', timeStyle: 'short' }).format(d);
// "2025年6月1日星期日 20:00"（默认时区 Asia/Shanghai 环境下）
new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(d); // "Jun 1, 2025"

// 逐项字段
new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' }).format(d);
// "2025年6月1日周日"
new Intl.DateTimeFormat('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
// "06/01 20:00"

// 指定时区
new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'America/New_York' }).format(d);
// "2025年6月1日 08:00"（纽约夏令时 UTC-4）
```

要点：

1. **`dateStyle`/`timeStyle` 与 `year`/`month` 等逐项字段不能混用**，混用抛 TypeError（"can't set option ... when dateStyle is used"）。
2. `timeZone` 接收 IANA 名称（`'Asia/Shanghai'`、`'Europe/Berlin'`），不传则用运行环境默认时区；`Intl.DateTimeFormat().resolvedOptions().timeZone` 可读取当前时区。
3. 输出字段顺序、分隔符由 locale 决定（`en-US` 是月/日/年，`zh-CN` 是年月日），这正是它比手写 `getFullYear() + '-'` 拼接强的地方。
4. 同样要缓存实例复用；`formatToParts()` 可拿到结构化分段（如单独给年份上色）。

**评分维度**：
- API 使用（40%）：能正确使用预设样式与逐项字段两种方式
- 互斥与时区（35%）：知道 dateStyle 与逐项字段互斥、会用 IANA timeZone
- 本地化理解（25%）：理解输出随 locale 变化，优于手写拼接

**常见错误**：
- 同时传 `dateStyle` 和 `year`/`month` 等字段，运行时抛 TypeError 不知原因。
- 手写 `d.getMonth() + 1` 补零拼字符串，忘记 getMonth 从 0 开始，且无法适配多 locale。
- 以为 `timeZone: 'UTC+8'` 是合法值（必须是 IANA 名称如 `'Asia/Shanghai'`，`'UTC'` 例外可用）。
- 忽略实例创建开销，在列表渲染中每行 new 一个格式化器。

**延伸追问**：
- `formatRange(from, to)` 适合什么场景？输出长什么样？
- 服务端渲染时服务器时区和用户时区不一致，如何保证日期展示正确？

**相关题目**：
- [FB-01-CO-B-039 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-039)
- [FB-01-CO-P-010 Temporal API 解决了 Date 的哪些问题](#FB-01-CO-P-010)

**参考资源**：
- [MDN - Intl.DateTimeFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

**口头回答版**：
> `Intl.DateTimeFormat` 传 locale 和 options 创建格式化器。两种配置方式：`dateStyle`/`timeStyle` 四档预设（full/long/medium/short），最贴合本地习惯；或者逐项传 year、month、day 等字段——两种方式互斥，混用会抛 TypeError。时区用 `timeZone` 传 IANA 名称，不传就是运行环境默认时区。它比手写字符串拼接强在字段顺序和分隔符自动随 locale 适配，工程上记得缓存实例、需要分段渲染用 formatToParts。

---

---

<a id="FB-01-CO-B-041"></a>
### FB-01-CO-B-041：正则的命名捕获组是什么？在 `match`/`replace` 中怎么用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：正则表达式、命名捕获组、ES2018、字符串处理
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 ES2018 引入的正则命名捕获组语法，说明在 `match`/`matchAll`/`replace` 中如何引用命名分组，以及它相比数字编号分组解决了什么问题。

**参考答案**：

**核心要点**：用 `(?<name>...)` 给分组命名，匹配结果的 `groups` 属性按名取值（`m.groups.year`），替换字符串中用 `$<name>` 引用，避免数字编号随分组增减而错位。

**详细解释**：

```js
const re = /(?<year>\d{4})-(?<month>\d{2})-(?<day>\d{2})/;
const m = '2025-06-01'.match(re);
m[1];            // '2025'（数字编号仍可用）
m.groups.year;   // '2025'
m.groups.month;  // '06'

// 无匹配分组时值为 undefined 而不是报错
const m2 = '(?<a>x)?(?<b>y)'.exec('y');
m2.groups.a; // undefined

// replace 中用 $<name> 重排
'2025-06-01'.replace(re, '$<day>/$<month>/$<year>'); // "01/06/2025"

// replace 回调的最后一个参数前含 groups（签名：(...matches, offset, string, groups)）
'2025-06-01'.replace(re, (...args) => {
  const { year, month } = args.at(-1);
  return `${month}月，${year}年`;
}); // "06月，2025年"
```

**解决的问题**：

1. 数字编号脆弱：在 `(a)(b)(c)` 前面插入一个分组，`$2`/`$3` 全部错位；命名组不受位置影响。
2. 可读性：`(?<area>\d{3,4})-(?<number>\d{7,8})` 一看就懂，`$1`/`$2` 需要对照正则数括号。
3. 未参与匹配的分组，数字下标和 `groups` 属性都是 `undefined`，行为一致，好判断。

**注意事项**：组名必须是合法标识符（支持 Unicode 字母，不能数字开头）；同一正则内组名不能重复（ES2025 的重复命名组提案允许在不同分支中重名，主流环境刚落地，慎用）。

**评分维度**：
- 语法掌握（40%）：能写出 `(?<name>...)`、`groups`、`$<name>` 三种用法
- 问题动机（30%）：能说明数字编号在正则演进时的错位问题
- 细节边界（30%）：知道未匹配分组为 undefined、replace 回调中 groups 的位置

**常见错误**：
- 在替换字符串里写 `$name` 或 `${name}`（正确是 `$<name>`）。
- 以为命名后数字编号失效，仍然可以混用 `m[1]` 与 `m.groups.name`。
- 在 `replace` 回调里按固定参数个数解构（`(_, a, b) => ...`），忽略命名组使回调参数整体后移。
- 组名用连字符（`(?<my-group>...)`）导致语法错误。

**延伸追问**：
- 命名捕获组和后向引用 `\k<name>` 怎么配合？写一个匹配重复单词的正则。
- `matchAll` 返回的迭代器里每个结果的 `groups` 与 `match` 有何异同？

**相关题目**：
- [FB-01-CO-B-014 正则常用元字符与手机号校验](#FB-01-CO-B-014)
- [FB-01-CA-A-014 命名捕获组 + 后行断言的匹配结果](#FB-01-CA-A-014)

**参考资源**：
- [MDN - 命名捕获组](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group)

**口头回答版**：
> 命名捕获组是 ES2018 的语法，写法 `(?<name>...)`，匹配结果通过 `m.groups.name` 按名取值，`replace` 里用 `$<name>` 引用。它解决数字编号两大痛点：分组一增删 `$2`、`$3` 全错位，而且可读性差。注意点：替换字符串里必须带尖括号写 `$<name>`；未匹配的分组值是 undefined；`replace` 回调里 groups 是最后一个参数。

---

---

<a id="FB-01-CO-B-042"></a>
### FB-01-CO-B-042：`String.prototype.matchAll` 和 `match` 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：matchAll、ES2020、正则表达式、字符串处理
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 ES2020 引入的 `String.prototype.matchAll` 与 `match` 的行为差异，包括全局/非全局标志下的表现，并给出适用场景。

**参考答案**：

**核心要点**：`match` 带 `g` 时只返回匹配子串数组（丢失分组和位置信息），不带 `g` 时只返回首个匹配；`matchAll` 返回**每次匹配的完整结果迭代器**（含分组 `groups`、索引 `index`），且强制要求 `g` 标志。

**详细解释**：

```js
const str = 'a1 b22 c333';

// match + g：只有子串，分组信息全丢
str.match(/([a-z])(\d+)/g); // ['a1', 'b22', 'c333']

// matchAll + g：每个元素都是完整的匹配结果
const results = [...str.matchAll(/([a-z])(?<digits>\d+)/g)];
results[0][1];           // 'a'（第 1 个分组）
results[0].groups.digits; // '1'
results[1].index;        // 3

// 不带 g：matchAll 直接抛 TypeError
'abc'.matchAll(/b/); // TypeError: String.prototype.matchAll called with a non-global RegExp
```

要点：

1. `matchAll` 返回的是**迭代器**不是数组，只能用一次，需要数组时 `[...iter]` 或 `Array.from`。
2. 对传入的正则，matchAll 内部会克隆一份再迭代，不会推进原正则的 `lastIndex`（与循环调用 `exec` 不同，不用手动复位）。
3. 典型场景：从文本中提取所有带结构的信息（日志里的所有 `key=value`、Markdown 里的所有链接），一次拿到子串 + 分组 + 位置。
4. 惰性求值：迭代器按需匹配，对长文本可以只取前几个就停，比 `match` 一次性扫完更省。

**适用选择**：只要"有几个/有哪些子串"用 `match(/re/g)`；需要分组、位置或命名组信息，用 `matchAll`。

**评分维度**：
- 行为差异（45%）：能准确对比 `match` 在 g/非 g 下与 `matchAll` 的返回结构
- API 细节（30%）：知道 matchAll 强制 g 标志、返回迭代器、不影响原正则 lastIndex
- 场景判断（25%）：能给出提取结构化信息的场景并正确选型

**常见错误**：
- 用 `str.match(/re/g)` 然后试图取 `result[0][1]` 拿分组——拿到的是子串字符，分组信息已丢失。
- 对非全局正则调用 `matchAll`，抛 TypeError 后误以为是字符串问题。
- 把 matchAll 的返回值当数组 `.map`，报 `map is not a function`（是迭代器）。
- 循环 `exec` 忘记重置 `lastIndex` 导致死循环或漏匹配，不知道 matchAll 可以规避这个问题。

**延伸追问**：
- 写一个用 `matchAll` 提取日志中所有 `key=value` 对的例子。
- 为什么 `matchAll` 要强制 `g` 标志？（语义上"迭代所有匹配"必须有全局扫描能力）

**相关题目**：
- [FB-01-CO-B-041 正则命名捕获组](#FB-01-CO-B-041)
- [FB-01-CA-B-019 正则 g 标志与 lastIndex 副作用](#FB-01-CA-B-019)

**参考资源**：
- [MDN - String.prototype.matchAll](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll)

**口头回答版**：
> `match` 带 g 只返回匹配子串的数组，分组和位置信息全丢；不带 g 只返回第一个匹配的完整信息。`matchAll` 返回每次匹配的完整结果迭代器——子串、数字分组、命名分组、index 都有，而且强制要求 g 标志，否则抛 TypeError。它内部克隆正则迭代，不污染原正则的 lastIndex。选型：只要子串列表用 match，要结构化提取用 matchAll，注意返回的是迭代器要展开才能用数组方法。

---

---

<a id="FB-01-CA-B-018"></a>
### FB-01-CA-B-018：下面代码的输出是什么？（`??` 与 `||` 的区别）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：空值合并、逻辑或、falsy、ES2020
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const config = { retries: 0, label: '', mode: null, level: undefined };

console.log(config.retries ?? 3);
console.log(config.retries || 3);
console.log(config.label ?? '默认');
console.log(config.label || '默认');
console.log(config.mode ?? 'auto');
console.log(config.level ?? 'info');
```

请逐行说出输出，并解释 `??` 与 `||` 的判断标准差异。

**参考答案**：

**输出**：

```
0
3

默认
auto
info
```

（第 3 行输出空字符串）

**解释**：

- `??` 只在左侧为 `null` 或 `undefined`（nullish）时取右值：
  - `retries` 是 `0`，不是 nullish → 输出 `0`；
  - `label` 是 `''`，不是 nullish → 输出空字符串；
  - `mode` 是 `null` → 输出 `'auto'`；
  - `level` 是 `undefined` → 输出 `'info'`。
- `||` 在左侧为 falsy（`false`、`0`、`''`、`NaN`、`null`、`undefined`）时取右值：
  - `retries` 是 `0`（falsy）→ 输出 `3`；
  - `label` 是 `''`（falsy）→ 输出 `'默认'`。

**结论**：当 `0`、`''`、`false` 可能是合法业务值时（重试次数、清空后的标签、开关），用 `||` 设默认值会把合法值错误覆盖，应使用 `??`。

**评分维度**：
- 输出正确（45%）：六行输出全部正确，尤其区分前两行
- 判断标准（35%）：能准确说出 nullish 与 falsy 的判定集合
- 场景意识（20%）：能指出 `||` 在 `0`/`''` 合法值场景的风险

**常见错误**：
- 认为 `0 ?? 3` 结果是 `3`（混淆 nullish 与 falsy）。
- 认为 `'' ?? '默认'` 结果是 `'默认'`。
- 知道结论但解释时说" `??` 判断空值"却列不出 nullish 仅含 `null`/`undefined` 两个值。

**延伸追问**：
- `false ?? 1` 和 `false || 1` 分别输出什么？
- 给一个"表单字段允许为空字符串，但缺省要用草稿值"的场景，你会怎么写？

**相关题目**：
- [FB-01-CO-B-035 可选链与空值合并](#FB-01-CO-B-035)
- [FB-01-CO-B-036 逻辑赋值运算符](#FB-01-CO-B-036)

**参考资源**：
- [MDN - 空值合并运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)

**口头回答版**：
> 六行输出依次是 0、3、空字符串、'默认'、'auto'、'info'。关键区别：`??` 只认 null 和 undefined，所以 0 和空串都原样保留；`||` 认所有 falsy 值，所以 0 被换成 3、空串被换成'默认'。工程结论：重试次数、可清空文本这类 0 和空串是合法值的场景，必须用 `??` 设默认值。

---

---

<a id="FB-01-CA-B-019"></a>
### FB-01-CA-B-019：下面代码的输出是什么？（正则 `g` 标志与 `lastIndex` 副作用）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：正则表达式、lastIndex、g标志、副作用
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const re = /a/g;
console.log(re.test('abc'));
console.log(re.lastIndex);
console.log(re.test('abc'));
console.log(re.lastIndex);
console.log(re.test('abc'));
console.log(re.lastIndex);
console.log(re.test('abc'));
```

请说出每一行的输出，并解释为什么同一个正则对同一个字符串反复 `test` 结果会变化。

**参考答案**：

**输出**：

```
true
1
true
2
false
0
true
```

**解释**：

带 `g`（或 `y`）标志的正则是**有状态**的：`test()` / `exec()` 从 `lastIndex` 开始向后匹配。

- 第 1 次：从 0 开始，在位置 0 匹配到 `'a'`，返回 `true`，`lastIndex` 更新为 1。
- 第 2 次：从 1 开始，字符串后面没有 `'a'`——但注意结果是 `true`？不对：`'abc'` 只有一个 `a` 在位置 0，从 1 开始找不到，应返回 `false`。

——这是很多人第一遍会踩的坑，正确推演是：

- 第 1 次 `test('abc')`：从 `lastIndex=0` 匹配到位置 0 的 `a` → `true`，`lastIndex` 变为 `1`。
- 第 2 次：从 `1` 开始找不到 `a` → `false`，失败后 `lastIndex` **重置为 0**。
- 第 3 次：又从 0 开始匹配成功 → `true`，`lastIndex` 变为 `1`。

所以实际输出为：

```
true
1
false
0
true
1
false
```

**结论**：`g` 标志的正则实例在 `test`/`exec` 间携带 `lastIndex` 状态，复用同一个正则做"纯判断"会产生交替 true/false 的灵异 bug。规避方式：判断型校验去掉 `g` 标志、每次新建正则字面量，或用 `str.includes`/`str.match` 等无状态 API；需要遍历所有匹配时用 `matchAll`（内部克隆正则，不污染原实例）。

**评分维度**：
- 输出正确（50%）：能说出 true/false 交替以及失败后 lastIndex 归零
- 机制解释（35%）：能说明 g 标志使正则携带 lastIndex 状态
- 规避方案（15%）：能给出至少一种正确的规避方式

**常见错误**：
- 以为每次 `test` 都从头匹配，输出一串 `true`。
- 知道有 `lastIndex` 但忘记**匹配失败后 lastIndex 会重置为 0**，推错后续序列。
- 在全局校验函数里复用模块级的 `/x/g` 常量做 `test`，线上出现间歇性校验失败却无法复现。

**延伸追问**：
- `y`（sticky）标志下 `lastIndex` 行为与 `g` 有何不同？（失败也重置为 0，但匹配必须恰好从 lastIndex 开始）
- 循环 `while ((m = re.exec(str)))` 有什么前提？什么情况下会死循环？（必须带 g；能匹配空串时 lastIndex 不推进会死循环）

**相关题目**：
- [FB-01-CO-B-042 matchAll 与 match 的区别](#FB-01-CO-B-042)
- [FB-01-CO-B-014 正则常用元字符](#FB-01-CO-B-014)

**参考资源**：
- [MDN - RegExp.prototype.lastIndex](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex)

**口头回答版**：
> 输出是 true、1、false、0、true、1、false。带 g 标志的正则是有状态的，test 从 lastIndex 往后匹配：第一次从 0 匹配到 a，lastIndex 变 1；第二次从 1 开始找不到返回 false，失败后 lastIndex 重置为 0；第三次又从 0 匹配成功。所以同一个 g 正则反复 test 会 true/false 交替。规避：纯判断别加 g，遍历匹配用 matchAll。

---

---

<a id="FB-01-CA-B-020"></a>
### FB-01-CA-B-020：下面代码的输出是什么？（Proxy 的 get 拦截与默认值）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Proxy、元编程、get拦截、ES2015
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const dict = new Proxy({}, {
  get(target, key) {
    return key in target ? target[key] : `(未定义：${String(key)})`;
  }
});

dict.a = 1;
console.log(dict.a);
console.log(dict.b);
console.log('a' in dict);
console.log('b' in dict);
console.log(Object.keys(dict).length);
```

请说出每行输出，并解释哪些操作被 get 拦截、哪些没有。

**参考答案**：

**输出**：

```
1
(未定义：b)
true
false
1
```

**解释**：

1. `dict.a`：触发 `get` trap，`'a'` 已在 target 上 → 返回 `1`。
2. `dict.b`：触发 `get` trap，target 上没有 `'b'` → 返回默认值字符串 `'(未定义：b)'`。
3. `'a' in dict`：`in` 运算符走的是 **`has` trap**，本题未定义，直接转发到 target → `true`。
4. `'b' in dict`：同样走 `has` trap → target 上不存在 → `false`。注意它**不受 get 默认值影响**——get 返回了字符串不代表属性存在。
5. `Object.keys(dict)` 走 `ownKeys` + `getOwnPropertyDescriptor` trap，未定义则转发 target → 只有真实存在的 `a`，长度为 `1`。

**结论**：Proxy 的拦截是按操作类型分的（`get`/`has`/`set`/`ownKeys` 等），只定义 `get` 只影响属性读取，"是否存在""有哪些键"等操作仍反映 target 的真实状态。

**评分维度**：
- 输出正确（50%）：尤其能区分第 2 行与第 4 行的不一致
- trap 分工（35%）：能说明 `in` 走 `has`、`Object.keys` 走 `ownKeys`，而非 `get`
- 概念理解（15%）：理解 trap 未定义时默认转发到 target

**常见错误**：
- 认为 `'b' in dict` 也是 `true`（误以为 get 返回了值属性就"存在"）。
- 认为只写 `get` 就能让对象"处处表现得像有任意键"，忽略了 has/ownKeys 需要单独拦截。
- 在 get 里直接 `target[key] || 默认值`，导致 target 上值为 `0`/`''` 时也被替换成默认值。

**延伸追问**：
- 如果要让 `'b' in dict` 也返回 `true`，要怎么改？会有哪些连锁影响（如 `JSON.stringify`、`for...in`）？
- get trap 里返回默认值但不写入 target，多次读取 `dict.b` 会发生什么？与"自动填充型默认值"（读到就写入）有何差异？

**相关题目**：
- [FB-01-CO-A-028 Proxy 的 trap 与可撤销 Proxy](#FB-01-CO-A-028)
- [FB-01-CO-A-003 `Object.defineProperty` 和 `Proxy` 的区别](#FB-01-CO-A-003)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)

**口头回答版**：
> 输出是 1、'(未定义：b)'、true、false、1。关键点：只定义了 get trap，所以只有属性读取被拦截，dict.b 读到默认值字符串；但 `in` 走的是 has trap、`Object.keys` 走 ownKeys trap，都没定义就直接转发到 target，所以 b 依然"不存在"，keys 只有 a。这说明 Proxy 拦截是按操作类型分的，写一个 get 不会让对象在所有语义上都有这个键。

---

---

<a id="FB-01-CA-B-021"></a>
### FB-01-CA-B-021：下面代码的输出是什么？（`Promise.allSettled` 与 `Promise.all`）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript
**标签**：Promise、allSettled、ES2020、异步
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const ok = Promise.resolve(42);
const bad = Promise.reject(new Error('boom'));

Promise.allSettled([ok, bad]).then(results => {
  console.log(results[0].status, results[0].value);
  console.log(results[1].status, results[1].reason.message);
});

Promise.all([ok, bad])
  .then(values => console.log('all ok:', values))
  .catch(err => console.log('all fail:', err.message));
```

请说出输出，并对比 `allSettled` 与 `all` 的语义差异。

**参考答案**：

**输出**：

```
fulfilled 42
rejected boom
all fail: boom
```

**解释**：

1. `Promise.allSettled`（ES2020）**永远不会 reject**：等所有 Promise 落定（settled，无论成败）后，返回一个 fulfilled 的 Promise，值是结果描述对象数组——成功为 `{ status: 'fulfilled', value }`，失败为 `{ status: 'rejected', reason }`，顺序与输入数组一致。
2. `Promise.all` 是**短路失败**：任一 Promise reject，`all` 立即以该 reason reject，不再等其他结果，所以进 `catch` 输出 `'all fail: boom'`。全部成功时 `.then` 拿到值数组。
3. 选型：
   - 需要"全部做完，成败都要结果"——如批量上报、多接口聚合展示部分成功——用 `allSettled`。
   - 需要"一损俱损"的事务性语义——如并发拉取的多个资源缺一不可——用 `all`。
4. 补充：`Promise.race` 取第一个落定（成败都算）；`Promise.any`（ES2021）取第一个**成功**，全败才以 `AggregateError` reject。

**评分维度**：
- 输出正确（40%）：三行输出正确
- 语义对比（40%）：能准确说出 allSettled 不 reject、all 短路失败
- 选型能力（20%）：能给出真实业务场景的选型依据

**常见错误**：
- 以为 `allSettled` 遇到 reject 也会进 `.catch`。
- 以为 `Promise.all` 会等所有 Promise 结束后才带着第一个错误 reject（实际是立即短路，尽管其他 Promise 本身仍在后台执行）。
- 把结果数组当值数组用，直接 `results[0]` 而不访问 `.value`。
- 混淆 `any` 和 `race`：以为 `any` 也会因第一个 reject 而失败。

**延伸追问**：
- `Promise.all` 短路 reject 后，其他未完成的 Promise 会怎样？会被取消吗？（不会取消，仍会继续执行，只是结果被忽略——可引出 AbortController）
- `Promise.any` 全部失败时抛出的 `AggregateError` 里有什么？

**相关题目**：
- [FB-01-CO-B-018 Promise 的三种状态](#FB-01-CO-B-018)
- [FB-01-CD-A-003 手写 Promise.all](#FB-01-CD-A-003)

**参考资源**：
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

**口头回答版**：
> 输出是 'fulfilled 42'、'rejected boom'、'all fail: boom'。`allSettled` 是 ES2020 的，永不 reject，等全部落定后返回 `{status, value/reason}` 数组；`Promise.all` 任一失败立即短路 reject。所以批量任务要"成败都要结果"用 allSettled，资源缺一不可用 all。另外 any 是取第一个成功、全败抛 AggregateError，race 是取第一个落定。

---

---

<a id="FB-01-CA-B-022"></a>
### FB-01-CA-B-022：下面代码的输出是什么？（`Intl.NumberFormat` 货币与紧凑记数）

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：01 JavaScript、33 国际化
**标签**：Intl、数字格式化、货币、compact
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const fmtCNY = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'CNY' });
const fmtJPY = new Intl.NumberFormat('zh-CN', { style: 'currency', currency: 'JPY' });
const compactEn = new Intl.NumberFormat('en', { notation: 'compact' });
const compactZh = new Intl.NumberFormat('zh-CN', { notation: 'compact' });

console.log(fmtCNY.format(12345.6));
console.log(fmtJPY.format(99.5));
console.log(compactEn.format(12000));
console.log(compactZh.format(12000));
console.log(fmtCNY.format(-0.5));
```

请说出每行输出，并解释背后的格式化规则。

**参考答案**：

**输出**（以现代浏览器/Node full-icu 为准）：

```
¥12,345.60
JP¥100
12K
1.2万
-¥0.50
```

**解释**：

1. `fmtCNY.format(12345.6)`：货币默认按币种补小数——CNY 是 2 位，所以 `12345.6` 补齐为 `12,345.60`，加千分位和人民币符号 → `"¥12,345.60"`。
2. `fmtJPY.format(99.5)`：JPY 的惯例小数位是 **0 位**，`99.5` 四舍五入为 `100`；zh-CN locale 下为避免与人民币符号混淆显示为 `"JP¥100"`。
3. `compactEn.format(12000)`：紧凑记数 → `"12K"`。
4. `compactZh.format(12000)`：中文紧凑记数以"万"为单位 → `"1.2万"`。
5. `fmtCNY.format(-0.5)`：负数以减号前缀表示 → `"-¥0.50"`。

**考察点**：小数位由**币种**决定而非调用方；紧凑记数的数量级单位随 locale 变化（英制 K/M/B，中文万/亿）；这些规则来自 CLDR 数据，手写格式化无法覆盖。

**评分维度**：
- 输出正确（50%）：尤其 JPY 0 位小数四舍五入和 zh 的"1.2万"
- 规则理解（30%）：能说明小数位由币种决定、紧凑单位随 locale 变化
- 工程意识（20%）：能指出数据来自 CLDR、实例应缓存复用

**常见错误**：
- 认为 `fmtJPY.format(99.5)` 输出 `"JP¥99.50"`（不知道 JPY 惯例 0 位小数）。
- 以为紧凑记数中文也是 `"12K"`（实际是 `"1.2万"`）。
- 用 `maximumFractionDigits: 0` 手动模拟币种小数位，换币种（如 KWD 3 位小数）就出 bug。
- 认为负货币输出 `"¥-0.50"`（默认是减号在前：`-¥0.50`）。

**延伸追问**：
- 如何让负数显示成会计格式 `(¥0.50)`？（`currencySign: 'accounting'`）
- `signDisplay: 'always'` 有什么效果？什么场景需要？（始终显示 `+`/`-`，如涨跌展示）

**相关题目**：
- [FB-01-CO-B-039 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-039)
- [FB-01-CO-B-040 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-040)

**参考资源**：
- [MDN - Intl.NumberFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

**口头回答版**：
> 输出依次是 '¥12,345.60'、'JP¥100'、'12K'、'1.2万'、'-¥0.50'。两个核心规则：货币小数位由币种决定——人民币 2 位所以补零，日元 0 位所以 99.5 四舍五入成 100；紧凑记数的单位随 locale 走，英文是 K/M/B，中文是万/亿。这些规则都来自 CLDR 数据库，所以不要用正则手写货币格式化，也记得缓存格式化器实例。

---

---

<a id="FB-01-SC-B-008"></a>
### FB-01-SC-B-008：多语言电商页面：如何用 Intl API 统一处理价格、日期、数字的本地化展示？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript、33 国际化
**标签**：Intl、i18n、本地化、性能缓存
**出现频率**：中频
**预计回答时长**：8-10 分钟

**题目描述**：
你负责一个面向中国大陆、美国、日本三地用户的电商详情页，需要本地化展示：商品价格（含税，三位小数精度的原始数值）、上架时间、销量数字（如 12,800 件）。后端下发的是 ISO 时间戳、数值型和币种字段。请设计前端的格式化方案。

**参考答案**：

**核心思路**：建立一个薄封装层 `formatters.js`，按 locale 缓存 Intl 实例，组件不直接 new Intl；数据边界保持原始值（数值 + ISO 字符串），只在渲染层格式化。

**方案**：

1. **locale 解析**：优先用户设置，其次 `navigator.language`，兜底 `'zh-CN'`；币种跟随站点（CN→CNY、US→USD、JP→JPY），**不要从 locale 猜币种**（`en-US` 用户也可能买日元计价的商品）——币种以后端下发字段为准。
2. **价格**：

```js
const priceFmtCache = new Map();
function priceFormatter(locale, currency) {
  const key = `${locale}|${currency}`;
  if (!priceFmtCache.has(key)) {
    priceFmtCache.set(key, new Intl.NumberFormat(locale, { style: 'currency', currency }));
  }
  return priceFmtCache.get(key);
}
priceFormatter('zh-CN', 'CNY').format(99.5); // "¥99.50"
```

   三位小数精度的原始值：传 number 有浮点风险（`0.1 + 0.2`），大额价格建议后端以**字符串或最小单位整数**（分）下发，前端用字符串构造 `Number` 仅在展示层，或引入十进库；货币小数位交给 Intl 按币种处理（JPY 自动 0 位）。
3. **日期**：`new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeStyle: 'short' })`，`timeZone` 用用户所在时区（`Intl.DateTimeFormat().resolvedOptions().timeZone`），而非服务器时区；相对时间（"3 天前上架"）用 `Intl.RelativeTimeFormat`。
4. **销量**：`new Intl.NumberFormat(locale, { notation: 'compact', maximumFractionDigits: 1 })` → `"1.3万"` / `"13K"`。
5. **SSR 一致性**：服务端 Node 需 full-icu（Node 14+ 默认内置）；SSR 输出与客户端 hydrate 的 locale/时区必须一致，否则 hydration 不匹配——时区以 cookie/请求头透传为准。
6. **性能**：Intl 实例创建贵、format 便宜，Map 缓存 + 模块级单例即可，不要在 render 里 new。

**评分维度**：
- API 正确性（35%）：货币/日期/紧凑数字三类格式化用法正确，小数位交给币种规则
- 数据边界（30%）：原始值与展示分离、币种来自数据而非 locale 猜测、浮点精度处理
- 工程化（35%）：实例缓存、SSR/时区一致性有考虑

**常见错误**：
- 从用户 locale 推导币种，导致在日华人看到日元价格的美元格式。
- 前端用 `Number` 直接乘除算含税价，0.1 精度问题导致展示与结算不一致。
- 每个商品卡片 render 时都 new Intl 实例，长列表卡顿。
- 日期用服务器时区格式化，美国用户看到"明天上架"的商品实际已上架。

**延伸追问**：
- 如果要支持"价格随用户语言切换即时更新"，缓存层和组件如何配合？
- 三位小数原始值要参与"满减计算"，前端该怎么传递和计算？（最小单位整数 / 十进库 / 后端计算）

**相关题目**：
- [FB-01-CO-B-039 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-039)
- [FB-01-CO-B-040 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-040)

**参考资源**：
- [MDN - Intl](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [Unicode CLDR](https://cldr.unicode.org/)

**口头回答版**：
> 方案核心是一个缓存 Intl 实例的薄封装层。三个原则：币种以后端下发字段为准、不从 locale 猜；数据边界保持原始值——价格是字符串或最小单位整数避免浮点误差，日期是 ISO 字符串——只在渲染层用 Intl 格式化；价格用 NumberFormat 的 currency、日期用 DateTimeFormat 加用户本地时区、销量用 compact 记数。工程上注意两点：Intl 实例创建贵要缓存，SSR 时 Node 要 full-icu 且时区要和客户端一致避免 hydration 不匹配。

---

---

<a id="FB-01-SC-B-009"></a>
### FB-01-SC-B-009：如何用正则对日志中的手机号/身份证做脱敏？给出方案与注意事项。

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript、05 安全
**标签**：正则表达式、脱敏、日志、安全
**出现频率**：中频
**预计回答时长**：8-10 分钟

**题目描述**：
线上日志中可能混入用户手机号、身份证号等敏感信息。请设计一个前端/Node 通用的日志脱敏工具，用正则把 `13800138000` 处理成 `138****8000`，并说明方案的局限。

**参考答案**：

**方案**：

```js
const RULES = [
  {
    name: 'phone',
    re: /(?<!\d)(1[3-9])\d{4}(\d{4})(?!\d)/g,
    replace: '$1****$2',
  },
  {
    name: 'idCard',
    re: /(?<!\d)(\d{6})\d{8}(\d{3}[\dXx])(?!\d)/g,
    replace: '$1********$2',
  },
];

function maskSensitive(text) {
  if (typeof text !== 'string' || text.length === 0) return text;
  let out = text;
  for (const { re, replace } of RULES) {
    out = out.replace(re, replace);
  }
  return out;
}

maskSensitive('用户 13800138000 登录失败，证件 110101199003077758');
// "用户 138****8000 登录失败，证件 110101********7758"
```

**设计要点**：

1. **用捕获组 + `$1/$2` 保留首尾**，比"匹配整段再截断拼接"更简洁；手机号第二位限定 `[3-9]` 减少误伤普通数字串。
2. **边界保护** `(?<!\d)(?!\d)`：避免从 18 位身份证里再匹配出一个"手机号"造成二次破坏，也避免匹配到更长数字串的中间部分。
3. **在写入日志的入口处脱敏**（logger 封装层），而不是事后清洗日志文件——事后清洗时原文已落盘/已上报，脱敏失去意义。
4. **顺序无关性**：先脱身份证再脱手机号，避免身份证中间的 11 位被手机号规则先吃掉。

**局限与注意事项**：

1. 正则只能识别**格式**，不能识别语义：把手机号拆成 `138 0013 8000` 或写成中文数字就绕过；身份证校验位算法（GB 11643 加权校验）正则表达不了，会误伤格式恰好相同的车架号等。
2. **正则替换不是加密**：保留的前 3 后 4 加上上下文仍可被枚举，合规要求高的场景应在源头不落敏感字段。
3. 脱敏规则要有单测覆盖：正常手机号、边界（12 位/10 位数字串）、身份证含 X、连续两个手机号等 case。
4. 性能：多条全局正则对大日志串串行 replace 是 O(k·n)，高频日志路径注意规则数量控制与预编译（字面量即预编译），避免在每条日志上动态 `new RegExp`。

**评分维度**：
- 方案正确性（40%）：正则可运行、边界处理正确、替换结果符合预期
- 安全意识（35%）：知道入口脱敏、正则非加密、格式识别的局限
- 工程质量（25%）：规则可配置、有测试意识、考虑性能

**常见错误**：
- 手机号正则写成 `/\d{11}/g`，把任意 11 位数字（订单号、时间戳拼接）都打码，引发排查困难。
- 不加边界断言，身份证 `110101199003077758` 中间被手机号规则匹配出 `10199030777` 之类二次脱敏成乱码。
- 在日志平台侧做事后正则清洗，原文已经落盘并被采集到第三方系统。
- 用 `re.lastIndex` 手工循环 `exec` 做替换，忘记 `g` 标志状态导致偶发漏脱敏。

**延伸追问**：
- 如果业务要求"客服后台能查看完整手机号"，脱敏层和权限层该怎么配合？（原始值单独加密存储，日志只留脱敏版 + 业务主键）
- 如何设计规则热更新机制，让新增证件类型（护照、银行卡）不需要改代码发版？

**相关题目**：
- [FB-01-CO-B-014 正则常用元字符与手机号校验](#FB-01-CO-B-014)
- [FB-01-CO-B-041 正则命名捕获组](#FB-01-CO-B-041)

**参考资源**：
- [MDN - String.prototype.replace](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replace)
- [GB 11643 公民身份号码](https://openstd.samr.gov.cn/)

**口头回答版**：
> 思路是按规则列表串行 replace：手机号用 `(1[3-9])\d{4}(\d{4})` 捕获首尾、中间打码；身份证保留前 6 后 4。关键是加 `(?<!\d)(?!\d)` 边界断言，防止从身份证这种长数字串里误匹配出手机号造成二次破坏。更大的图景是三点：脱敏必须做在日志写入口而不是事后清洗；正则只认格式不认语义，拆写的手机号防不住；脱敏不是加密，合规场景要在源头不落敏感字段。规则要配单测，规则本身做成可配置列表方便扩展。

---

<a id="FB-01-CO-B-043"></a>
### FB-01-CO-B-043：什么是纯函数？引用透明性是什么意思？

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

---

<a id="FB-01-CA-B-023"></a>
### FB-01-CA-B-023：下面代码的输出是什么？为什么 `try/catch` 捕获不到这两个错误？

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

---

<a id="FB-01-CO-B-044"></a>
### FB-01-CO-B-044：`throw` 可以抛出任意值吗？为什么应该抛 `Error` 对象而不是字符串？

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
- [FB-01-CA-A-020 自定义错误类与 instanceof 判断链](#FB-01-CA-A-020)
- [FB-01-CO-B-015 JavaScript 中如何捕获和处理异常](#FB-01-CO-B-015)

**参考资源**：
- [MDN - throw](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/throw)
- [MDN - Error](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error)

**口头回答版**：
> throw 语法上可以抛任意值，包括字符串和 null，但应该始终抛 Error 实例：Error 构造时自动记录 stack 调用栈，字符串没有定位信息；Error 支持 instanceof 分类；下游和监控 SDK 都按 err.message、err.name、err.stack 的统一约定消费，抛字符串会让这些全部失效。

---

---

<a id="FB-01-CO-B-045"></a>
### FB-01-CO-B-045：JavaScript 中的栈内存和堆内存分别存什么？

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

---

<a id="FB-01-CO-B-046"></a>
### FB-01-CO-B-046：`performance.now()` 和 `Date.now()` 有什么区别？测性能应该用哪个？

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
- [FB-01-PE-B-001 为什么单次测量代码耗时不靠谱](#FB-01-PE-B-001)

**参考资源**：
- [MDN - performance.now](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/now)
- [MDN - Date.now](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Date/now)

**口头回答版**：
> Date.now 返回系统时钟的 Unix 毫秒时间戳，会被 NTP 校时和用户改时间影响而回拨；performance.now 是单调时钟，只增不减，还是亚毫秒精度的浮点数。所以测耗时一律用 performance.now，避免校时导致负耗时或精度不够；Date.now 适合记录事件发生的绝对时刻，两者不能混着做减法。

---
---

<a id="FB-01-PE-B-001"></a>
### FB-01-PE-B-001：为什么"测一次耗时"的结果不靠谱？正确的微基准测量姿势是什么？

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
- [FB-01-CO-B-046 performance.now 和 Date.now 的区别](#FB-01-CO-B-046)
- [FB-01-PE-A-001 memoize 在什么场景能提升性能](#FB-01-PE-A-001)

**参考资源**：
- [V8 博客 - TurboFan JIT](https://v8.dev/docs/turbofan)

**口头回答版**：
> 单次测量有四个坑：JIT 没预热时第一次最慢；GC 和系统调度造成抖动；返回值没消费会被死代码消除，测出 0ms；太快操作低于计时精度。正确做法是先跑一千次预热，再多轮批量采样取中位数，循环里把返回值赋给外部变量防止被优化掉，两个方案要交替执行保证环境一致。

---

---

<a id="FB-01-CA-B-024"></a>
### FB-01-CA-B-024：下面位运算代码的输出是什么？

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
- [FB-01-CA-B-025 位运算应用代码的输出](#FB-01-CA-B-025)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)

**口头回答版**：
> 输出依次是 1、7、6、-6、8、-2、1073741822。~5 是 -6 因为取反等于 -(x+1)；1 左移 3 位是乘 2 的 3 次方得 8。>> 是算术右移保留符号，-8 右移还是负数；>>> 是逻辑右移，先把 -8 当 32 位无符号数再补零，所以变成 1073741822 这样的大正数。

---

---

<a id="FB-01-CO-B-047"></a>
### FB-01-CO-B-047：为什么 JavaScript 的位运算会先把操作数转换成 32 位有符号整数？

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
- [FB-01-CA-B-024 位运算代码的输出](#FB-01-CA-B-024)
- [FB-01-SC-A-010 用位掩码设计权限系统](#FB-01-SC-A-010)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)
- [MDN - BigInt](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/BigInt)

**口头回答版**：
> 规范规定位运算前操作数先经 ToInt32 转成 32 位整数：先 ToNumber 再截断小数，然后对 2 的 32 次方取模。所以 2³² 按位或 0 变成 0，2³¹ 变成 -2147483648，x|0 和 ~~x 取整只对 32 位范围有效。超出范围的大数要用 BigInt，它有自己的位运算符且不截断，但不能和 number 混算。

---

---

<a id="FB-01-CA-B-025"></a>
### FB-01-CA-B-025：下面位运算应用代码的输出是什么？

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
- [FB-01-CO-B-047 为什么位运算会转成 32 位整数](#FB-01-CO-B-047)
- [FB-01-SC-A-010 用位掩码设计权限系统](#FB-01-SC-A-010)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)

**口头回答版**：
> 输出是 true、false、7、1、3 -3、-2147483648。权限掩码口诀：加用按位或，查用按位与，删用与上取反掩码。~~ 是向零截断取整，负数是 -3 不是 -4。最后一行 2 的 31 次方经 ToInt32 环绕成最小负数，说明位运算技巧只在 32 位范围内安全。

---

---

<a id="FB-01-CO-B-048"></a>
### FB-01-CO-B-048：Web Worker 是什么？它和主线程之间有哪些通信方式？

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
- [FB-01-PE-A-004 迁移计算到 Web Worker 的收益与成本评估](#FB-01-PE-A-004)
- [FB-01-CO-A-013 ArrayBuffer、SharedArrayBuffer 和 Atomics 各是什么](#FB-01-CO-A-013)

**参考资源**：
- [MDN - Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)

**口头回答版**：
> Web Worker 是独立后台线程，把 CPU 密集计算移出主线程防止卡顿。它不能访问 DOM 和 window，全局对象是 self，但可以用 fetch、IndexedDB、importScripts。和主线程不共享对象，通信主要靠 postMessage 双向消息，数据默认结构化克隆拷贝；高频场景用 MessageChannel、BroadcastChannel，或者 SharedArrayBuffer 加 Atomics 共享内存。

---

---

<a id="FB-01-CA-B-026"></a>
### FB-01-CA-B-026：下面代码的输出顺序是什么？（Promise.then 链与多个 setTimeout）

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

---

<a id="FB-01-CA-B-027"></a>
### FB-01-CA-B-027：下面代码的输出顺序是什么？（async 函数与 await 普通值）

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

---

<a id="FB-01-CA-B-028"></a>
### FB-01-CA-B-028：下面代码的输出顺序是什么？（Promise executor 同步性与 finally）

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
- [FB-01-CO-B-030 Promise 状态为什么不可逆](#FB-01-CO-B-030)

**参考资源**：
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [MDN - Promise.prototype.finally](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/finally)

**口头回答版**：
> 输出 1、2、3、6、4 ok、5。new Promise 的 executor 同步执行，先打 2，resolve 不会中断它，接着打 3；then 回调进微任务；外层继续打 6；清微任务时 then 输出 4 ok，链上 Promise 兑现后 finally 再输出 5。

---

---

<a id="FB-01-CP-B-005"></a>
### FB-01-CP-B-005：宏任务里再注册宏任务和微任务，输出顺序是什么？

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
- [FB-01-CP-A-003 微任务里再注册微任务](#FB-01-CP-A-003)

**参考资源**：
- [MDN - Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

**口头回答版**：
> 输出 sync、t1、p1、t3、t2。t1 先注册先执行，执行时注册的 p1 是微任务，t1 一结束立刻清微任务输出 p1；t1 里注册的 t2 是宏任务，只能排到队尾，晚于先注册的 t3。规则就是：每跑完一个宏任务，清空全部微任务，再取下一个宏任务。

---

---

<a id="FB-01-CA-B-029"></a>
### FB-01-CA-B-029：下面代码的输出是什么？（方法赋值给变量后 this 丢失）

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

---

<a id="FB-01-CA-B-030"></a>
### FB-01-CA-B-030：下面代码的输出是什么？（解构出来的两个函数共享同一个闭包）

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

---

<a id="FB-01-CA-B-031"></a>
### FB-01-CA-B-031：下面代码的输出是什么？（对象字面量里的箭头函数方法）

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
- [FB-01-CA-B-029 方法赋值给变量后 this 丢失](#FB-01-CA-B-029)

**参考资源**：
- [MDN - 箭头函数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions)

**口头回答版**：
> 输出 undefined、10。对象字面量不产生 this 作用域，getValue 是箭头函数，this 在定义时词法捕获的是顶层 this，不是 obj，顶层没有 value 所以是 undefined；getValue2 是普通方法，obj 调用走隐式绑定，输出 10。箭头函数的 this 不能被调用方式或 bind 改变。

---

---

<a id="FB-01-CP-B-006"></a>
### FB-01-CP-B-006：四种 this 绑定方式混用，逐行判断输出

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

---

<a id="FB-01-CA-B-032"></a>
### FB-01-CA-B-032：下面代码的输出是什么？（`+` 运算符的字符串拼接陷阱）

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
- [FB-01-CA-A-030 算术运算符的隐式转换](#FB-01-CA-A-030)
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)

**参考资源**：
- [MDN - Addition (+)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition)

**口头回答版**：
> 输出 '33'、'123'、'123'、'64'、2。加号从左到右算，每一步单独判断：两侧都是数字就做加法，出现字符串就改成拼接。1+2+'3' 先加成 3 再拼成 '33'；'1'+2+3 从头到尾都在拼接；true+1 没有字符串，true 转 1，结果是数字 2。

---

---

<a id="FB-01-CA-B-033"></a>
### FB-01-CA-B-033：下面代码的输出是什么？（`==` 的 falsy 值与引用比较陷阱）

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

---

<a id="FB-01-CA-B-034"></a>
### FB-01-CA-B-034：下面代码的输出是什么？（typeof 判断系列）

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

---

<a id="FB-01-CA-B-035"></a>
### FB-01-CA-B-035：下面代码的输出是什么？（var 提升遮蔽外层变量）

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

---

<a id="FB-01-CP-B-007"></a>
### FB-01-CP-B-007：默认参数里也有暂时性死区——找出这段代码里的两处错误并解释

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
- [FB-01-CA-A-031 typeof 与暂时性死区](#FB-01-CA-A-031)
- [FB-01-CO-B-013 默认参数、剩余参数与展开运算符](#FB-01-CO-B-013)

**参考资源**：
- [MDN - 默认参数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters)
- [MDN - let](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let)

**口头回答版**：
> 输出 ReferenceError、3、ReferenceError。默认参数从左到右求值，f 里 a 的默认值引用右边还没初始化的 b，命中参数作用域的 TDZ；g 里 b 引用左边的 a 是合法的，得 3。let x = x ?? 1 是在初始化表达式里引用自己，照样 TDZ 抛错，?? 只能兜底 null 和 undefined，兜不住 ReferenceError；换成 var 才是 1。

---

---

<a id="FB-01-CA-B-036"></a>
### FB-01-CA-B-036：下面代码的输出是什么？（原型属性与自有属性的区分）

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

---

<a id="FB-01-CA-B-037"></a>
### FB-01-CA-B-037：下面代码的输出是什么？（Object.create 与原型指向判断）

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
- [FB-01-CA-B-036 原型属性与自有属性的区分](#FB-01-CA-B-036)

**参考资源**：
- [MDN - Object.create](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create)
- [MDN - Object.prototype.__proto__](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/proto)

**口头回答版**：
> 输出 hello child、true、true、true。Object.create(parent) 让 child 的原型直接指向 parent，不复制属性；greet 是从原型上借来的方法，但 this 跟着调用者走，所以拼的是 child 的 name。后三行分别是 isPrototypeOf、getPrototypeOf、__proto__ 三种方式确认同一条原型链接，都是 true，其中 __proto__ 是遗留写法，正式代码用 getPrototypeOf。

---

<a id="FB-01-CP-B-004"></a>
### FB-01-CP-B-004：简述事件循环，宏任务和微任务有什么区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
简述事件循环，宏任务和微任务有什么区别。

**参考答案**：

核心结论：JavaScript 是单线程的，事件循环（Event Loop）负责调度异步任务——每轮循环先执行一个宏任务，然后清空当前所有微任务，必要时进行页面渲染，再取下一个宏任务。

常见任务分类：

1. **宏任务（Macrotask）**：`script` 整体执行、`setTimeout`、`setInterval`、`setImmediate`（Node.js）、I/O、UI 事件与渲染。
2. **微任务（Microtask）**：`Promise.then/catch/finally`、`queueMicrotask`、`MutationObserver`，以及 `await` 之后的代码。

关键规则：

1. 微任务在每个宏任务结束后被**整体清空**，而不是只执行一个；微任务执行期间新注册的微任务也在同一轮继续执行。
2. 因此微任务一定先于下一个宏任务，`setTimeout(fn, 0)` 也无法插队到已排队的微任务前面。
3. 页面渲染通常发生在“宏任务结束 + 微任务清空”之后，所以在微任务里无限递归注册新微任务（如 `Promise.resolve().then(f)` 中再调 `f`）会饿死渲染和宏任务，页面直接卡死。

```js
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// 输出：1 → 4 → 3 → 2
```

边界与环境差异：Node.js 的事件循环分 timers / poll / check 等阶段，`process.nextTick` 的优先级高于 Promise 微任务，与浏览器表现不同；`requestAnimationFrame`（渲染前执行）与 `requestIdleCallback`（空闲时执行）有各自独立的调度时机，不要简单归入微任务或宏任务队列。


**评分维度**：
- 说明单线程与事件循环关系（25%）。
- 正确区分宏任务/微任务（37%）。
- 能解释执行顺序（38%）。

---

**常见错误**：

- 认为 `setTimeout(fn, 0)` 会先于 `Promise.then` 执行——实际上当前宏任务结束后微任务队列会被整体清空，`then` 回调一定排在下一个宏任务之前。
- 认为微任务每轮只执行一个，忽略“清空整个微任务队列”的规则，导致分析嵌套 `then` 的执行顺序时出错。
- 把 `requestAnimationFrame`、`requestIdleCallback` 直接归入微任务或宏任务，说不清渲染在事件循环中的时机。
- 只背浏览器的结论，被追问 Node.js 中 `process.nextTick` 与 `setImmediate` 的顺序时答不出来。


**口头回答版**：
> - JavaScript 单线程，事件循环负责调度异步任务。 - 宏任务：script 整体、setTimeout/setInterval、I/O、UI 渲染。 - 微任务：Promise.then、MutationObserver、queueMicrotask。 - 流程：执行当前宏任务 → 清空所有微任务 → 渲染（如果需要）→ 取下一个宏任务。

---

<a id="FB-01-CO-B-018"></a>

---

<a id="FB-01-CO-B-018"></a>
### FB-01-CO-B-018：`Promise` 的三种状态是什么？`.then` 和 `.catch` 如何链式调用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
`Promise` 的三种状态是什么？`.then` 和 `.catch` 如何链式调用。

**参考答案**：

核心结论：Promise 有三种状态：`pending`（进行中）、`fulfilled`（已成功）、`rejected`（已失败）。状态只能从 `pending` 单向流转到 `fulfilled` 或 `rejected`，一旦落定（settled）就不可再变，之后重复调用 `resolve` / `reject` 会被静默忽略。

链式调用原理：`.then(onFulfilled, onRejected)` 每次调用都返回一个**新的 Promise**，新 Promise 的状态由回调的执行结果决定：

1. 回调返回普通值 → 新 Promise 以该值 `fulfilled`；
2. 回调抛出异常 → 新 Promise 以该异常 `rejected`；
3. 回调返回 Promise（或 thenable）→ 新 Promise 跟随它的状态。

`.catch(fn)` 等价于 `.then(undefined, fn)`，只能捕获**它之前**链上的 rejection；错误沿链向下传递，直到遇到第一个能处理它的 `onRejected` 或 `.catch`，处理后链条恢复为 fulfilled 并继续向后执行。

```js
Promise.resolve(1)
  .then(v => v + 1)                       // fulfilled: 2
  .then(() => { throw new Error('x'); })  // rejected
  .catch(e => { console.log(e.message); return 0; }) // 捕获后恢复 fulfilled: 0
  .then(v => console.log(v));             // 输出 0
```

边界注意：`.then()` 不传回调（或传入非函数）时，值和错误会原样透传到下一级（值穿透）；`.finally` 不改变链上传递的值，只用于清理逻辑；对已 settled 的 Promise 再注册 `then` 回调，回调仍以微任务形式异步执行，不会同步触发。


**评分维度**：
- 状态说明正确（28%）。
- 状态不可变（29%）。
- 链式调用机制说明清楚（43%）。

---

**常见错误**：

- 认为 Promise 状态可以反复切换，例如先 `resolve` 后又 `reject` 期待后者生效——一旦 settled，后续调用被静默忽略。
- 认为 `.then` 返回的是同一个 Promise 实例，解释不了“回调返回新 Promise 会被展开”这一链式行为。
- 认为 `.catch` 能捕获它**之后** `.then` 回调里抛出的错误——`.catch` 只能处理它之前链上的 rejection。
- 说不出“`.catch` 捕获后链恢复为 fulfilled”这一点，误以为捕获后整条链就终止了。


**口头回答版**：
> - 三种状态：pending、fulfilled、rejected。 - 状态一旦改变就不可再次改变。 - .then 接收两个参数：onFulfilled 和 onRejected。 - .catch 等价于 .then(null, onRejected)。

---

<a id="FB-01-CD-A-007"></a>

---

## 进阶题（112 道）{#advanced}

<a id="FB-01-CD-A-001"></a>
### FB-01-CD-A-001：手写 `call`、`apply`、`bind`。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：call、apply、bind、手写实现、this
**出现频率**：高频
**预计回答时长**：8-12 分钟

**题目描述**：
请手写实现 `Function.prototype.call`、`Function.prototype.apply`、`Function.prototype.bind`。

**参考答案**：

```js
Function.prototype.myCall = function(context, ...args) {
  context = context == null ? globalThis : Object(context);
  const key = Symbol('fn');
  context[key] = this;
  const result = context[key](...args);
  delete context[key];
  return result;
};

Function.prototype.myApply = function(context, args = []) {
  context = context == null ? globalThis : Object(context);
  const key = Symbol('fn');
  context[key] = this;
  const result = context[key](...args);
  delete context[key];
  return result;
};

Function.prototype.myBind = function(context, ...bindArgs) {
  const fn = this;
  return function(...args) {
    return fn.apply(context, [...bindArgs, ...args]);
  };
};
```

**评分维度**：
- 正确实现 `call`（30%）
- 正确实现 `apply`（20%）
- 正确实现 `bind`（30%）
- 处理 `context` 为 `null`/`undefined` 的情况（10%）
- 处理参数传递（10%）

**常见错误**：
- 使用 `context.fn` 可能覆盖对象原有属性
- `bind` 没有保留原函数的 `prototype`

**延伸追问**：
- 如果用 `Symbol` 之前的 ES5 方式，如何防止覆盖属性？
- `bind` 返回的函数作为构造函数调用时，`this` 应该指向什么？

**口头回答版**：
> （见代码示例）

---

<a id="FB-01-CD-A-002"></a>
### FB-01-CD-A-002：手写一个深拷贝函数。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：深拷贝、递归、WeakMap、循环引用
**出现频率**：高频
**预计回答时长**：8-12 分钟

**题目描述**：
请手写一个深拷贝函数，要求：

1. 支持对象、数组、Date、RegExp。
2. 处理循环引用。
3. 说明 `JSON.parse(JSON.stringify)` 的缺陷。

**参考答案**：

```js
function deepClone(obj, map = new WeakMap()) {
  if (obj === null || typeof obj !== 'object') return obj;

  // 处理 Date
  if (obj instanceof Date) return new Date(obj.getTime());

  // 处理 RegExp
  if (obj instanceof RegExp) return new RegExp(obj.source, obj.flags);

  // 处理循环引用
  if (map.has(obj)) return map.get(obj);

  const result = Array.isArray(obj) ? [] : {};
  map.set(obj, result);

  // 处理 Map
  if (obj instanceof Map) {
    const clonedMap = new Map();
    obj.forEach((value, key) => {
      clonedMap.set(deepClone(key, map), deepClone(value, map));
    });
    return clonedMap;
  }

  // 处理 Set
  if (obj instanceof Set) {
    const clonedSet = new Set();
    obj.forEach(value => clonedSet.add(deepClone(value, map)));
    return clonedSet;
  }

  // 处理普通对象和数组
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      result[key] = deepClone(obj[key], map);
    }
  }

  // 复制 Symbol 类型的 key
  const symbolKeys = Object.getOwnPropertySymbols(obj);
  for (const key of symbolKeys) {
    result[key] = deepClone(obj[key], map);
  }

  return result;
}
```

`JSON.parse(JSON.stringify)` 的缺陷：

1. 忽略 `undefined`、`function`、`Symbol`。
2. 忽略 `Map`、`Set`、`Date`、`RegExp` 等类型（Date 会被转成字符串）。
3. 不能处理循环引用，会报错。
4. 不能复制原型链上的属性。

**评分维度**：
- 递归实现基础深拷贝（30%）
- 处理循环引用（25%）
- 处理 Date/RegExp/Map/Set（25%）
- 说明 JSON 方案缺陷（20%）

**常见错误**：
- 不处理循环引用导致栈溢出
- 忽略 Symbol key
- 用 `JSON.parse(JSON.stringify)` 当作最终答案

**延伸追问**：
- 如何处理函数和 undefined？是否应该选择忽略还是保留？
- 浅拷贝有哪些原生方法？

**口头回答版**：
> JSON.parse(JSON.stringify) 的缺陷： 忽略 undefined、function、Symbol。 忽略 Map、Set、Date、RegExp 等类型（Date 会被转成字符串）。 不能处理循环引用，会报错。

---

<a id="FB-01-CA-A-001"></a>
### FB-01-CA-A-001：下面代码的输出是什么？（事件循环嵌套进阶）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、异步、微任务、宏任务、事件循环
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
console.log('start');

setTimeout(() => {
  console.log('setTimeout1');
  Promise.resolve().then(() => console.log('promise1'));
}, 0);

Promise.resolve().then(() => {
  console.log('promise2');
  setTimeout(() => console.log('setTimeout2'), 0);
});

console.log('end');
```

请说出输出顺序。

**参考答案**：

```
start
end
promise2
setTimeout1
promise1
setTimeout2
```

解释：

1. 同步代码：`start`、`end`。
2. `Promise.then` 进入微任务队列，第一个宏任务 `setTimeout1` 进入宏任务队列。
3. 同步代码结束，执行微任务：`promise2`，其中又注册一个宏任务 `setTimeout2`。
4. 微任务清空，执行第一个宏任务 `setTimeout1`，输出 `setTimeout1`，并注册微任务 `promise1`。
5. 该宏任务执行完后，检查微任务队列，输出 `promise1`。
6. 最后执行第二个宏任务 `setTimeout2`。

**评分维度**：
- 正确输出顺序（50%）
- 解释微任务嵌套宏任务的注册时机（30%）
- 解释每一轮事件循环的流程（20%）

**常见错误**：
- 认为 `setTimeout1` 里的 `Promise.then` 会在下一个宏任务才执行
- 搞混微任务和宏任务的清空顺序

**延伸追问**：
- 如果 `Promise.resolve().then` 里再嵌套 `Promise.then`，执行顺序如何？
- `async/await` 在事件循环中如何表现？

**口头回答版**：
> 同步代码：start、end。 Promise.then 进入微任务队列，第一个宏任务 setTimeout1 进入宏任务队列。 同步代码结束，执行微任务：promise2，其中又注册一个宏任务 setTimeout2。 微任务清空，执行第一个宏任务 setTimeout1，输出 setTimeout1，并注册微任务 promise1。

---

<a id="FB-01-CD-A-003"></a>
### FB-01-CD-A-003：手写 Promise.all。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、Promise.all、手写实现、异步
**出现频率**：高频
**预计回答时长**：8-12 分钟

**题目描述**：
请手写实现 `Promise.all`，并说明：

1. 参数不是数组或 Promise 时如何处理。
2. 有一个 reject 时如何处理。
3. 空数组时返回什么。

**参考答案**：

```js
function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const promises = Array.from(iterable);
    const results = new Array(promises.length);
    let completedCount = 0;

    if (promises.length === 0) {
      resolve([]);
      return;
    }

    promises.forEach((p, index) => {
      Promise.resolve(p).then(
        value => {
          results[index] = value;
          completedCount++;
          if (completedCount === promises.length) {
            resolve(results);
          }
        },
        reason => reject(reason)
      );
    });
  });
}
```

行为：

- 参数为空数组：返回 `resolve([])`。
- 元素不是 Promise：用 `Promise.resolve(p)` 包装。
- 任一 reject：立即 reject，不等待其他 Promise。

**评分维度**：
- 正确返回 Promise（20%）
- 处理非 Promise 元素（20%）
- 保持结果顺序（20%）
- 处理 reject（25%）
- 处理空数组（15%）

**常见错误**：
- 结果顺序错乱
- 空数组时 hanging 不返回
- 用 `forEach` 时发现索引错误

**延伸追问**：
- 如何实现 `Promise.allSettled`？
- `Promise.all` 和 `Promise.race` 的区别？

**口头回答版**：
> - 参数为空数组：返回 resolve([])。 - 元素不是 Promise：用 Promise.resolve(p) 包装。 - 任一 reject：立即 reject，不等待其他 Promise。

---

<a id="FB-01-CO-A-001"></a>
### FB-01-CO-A-001：解释 `Promise` 的链式调用原理。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Promise、链式调用、then、微任务
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释为什么 `Promise` 可以链式调用，`then` 返回的是什么？

**参考答案**：

`Promise.prototype.then` 返回一个新的 Promise，因此可以链式调用。

链式调用规则：

1. 如果 `then` 的回调返回一个值，新 Promise 会 resolve 该值。
2. 如果 `then` 的回调抛出错误，新 Promise 会 reject 该错误。
3. 如果 `then` 的回调返回一个 Promise，新 Promise 会跟随该 Promise 的状态。

```js
Promise.resolve(1)
  .then(v => v + 1)        // 返回 2
  .then(v => Promise.resolve(v + 1)) // 返回 resolve(3)
  .then(console.log);      // 3
```

**评分维度**：
- 说明 then 返回新 Promise（40%）
- 说明三种返回值的处理（40%）
- 能举例说明（20%）

**常见错误**：
- 认为 then 返回的是同一个 Promise
- 忘记错误会传递

**口头回答版**：
> Promise.prototype.then 返回一个新的 Promise，因此可以链式调用。 如果 then 的回调返回一个值，新 Promise 会 resolve 该值。 如果 then 的回调抛出错误，新 Promise 会 reject 该错误。 如果 then 的回调返回一个 Promise，新 Promise 会跟随该 Promise 的状态。

---

<a id="FB-01-CA-A-002"></a>
### FB-01-CA-A-002：`setTimeout` 一定准时执行吗？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：setTimeout、事件循环、主线程阻塞
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
`setTimeout(fn, 1000)` 一定会在 1 秒后执行吗？为什么？

**参考答案**：

不一定。`setTimeout` 的延迟时间是最小延迟，实际执行时间取决于事件循环：

1. 如果主线程被长任务阻塞，即使时间到了，回调也要等主线程空闲才能执行。
2. 在浏览器中，嵌套 `setTimeout`（5 层以上）最小延迟会被强制为 4ms。
3. 页面不可见时，后台标签页的 `setTimeout` 可能被节流。

```js
const start = Date.now();
setTimeout(() => console.log(Date.now() - start), 100);

// 阻塞主线程 500ms
while (Date.now() - start < 500) {}
// 实际输出约 500+ms
```

**评分维度**：
- 说明最小延迟而非精确延迟（40%）
- 解释主线程阻塞影响（40%）
- 提到浏览器 4ms 限制（20%）

**常见错误**：
- 认为 setTimeout 是定时精确执行
- 不知道最小延迟限制

**延伸追问**：
- 如果需要一个相对精确的定时器，有什么方案？
- `requestAnimationFrame` 和 `setTimeout` 有什么区别？

**口头回答版**：
> setTimeout 的延迟时间是最小延迟，实际执行时间取决于事件循环： 如果主线程被长任务阻塞，即使时间到了，回调也要等主线程空闲才能执行。 在浏览器中，嵌套 setTimeout（5 层以上）最小延迟会被强制为 4ms。 页面不可见时，后台标签页的 setTimeout 可能被节流。

---

<a id="FB-01-CO-A-002"></a>
### FB-01-CO-A-002：`for...of` 和 `for...in` 的区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：遍历、for...of、for...in、迭代器
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 `for...of` 和 `for...in` 的用法和区别。

**参考答案**：

| 特性 | `for...in` | `for...of` |
|------|-----------|-----------|
| 遍历目标 | 对象的可枚举属性键 | 可迭代对象的值 |
| 返回内容 | 键名（字符串） | 值 |
| 适用对象 | 普通对象 | 数组、字符串、Map、Set、Generator 等可迭代对象 |
| 原型链 | 会遍历原型链上的可枚举属性 | 不会 |

```js
const arr = ['a', 'b'];
for (const i in arr) console.log(i); // 0, 1
for (const v of arr) console.log(v); // a, b
```

**评分维度**：
- 说清遍历目标差异（40%）
- 说清返回值差异（30%）
- 说清适用对象差异（30%）

**常见错误**：
- 用 `for...in` 遍历数组索引时误以为是数字类型
- 用 `for...of` 遍历普通对象报错却不知原因

**延伸追问**：
- 如何让普通对象支持 `for...of`？
- `for...in` 如何过滤原型链属性？

**口头回答版**：
> | 特性 | for...in | for...of | |------|-----------|-----------| | 遍历目标 | 对象的可枚举属性键 | 可迭代对象的值 | | 返回内容 | 键名（字符串） | 值 |

---

<a id="FB-01-CO-A-003"></a>
### FB-01-CO-A-003：解释 `Object.defineProperty` 和 `Proxy` 的区别。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：响应式、Object.defineProperty、Proxy、Vue
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 `Object.defineProperty` 和 `Proxy` 的区别，并说明为什么 Vue3 选择 Proxy。

**参考答案**：

| 特性 | `Object.defineProperty` | `Proxy` |
|------|------------------------|---------|
| 拦截能力 | 只能拦截已有属性的读写 | 可以拦截对象几乎所有操作 |
| 新增属性 | 检测不到 | 可以检测 |
| 数组 | 需要 hack 数组方法 | 原生支持 |
| 嵌套对象 | 需要递归处理 | 可以在 get 时懒代理 |
| 性能 | 对象属性多时性能较差 | 更优 |

Vue3 选择 Proxy 的原因：

1. 可以拦截新增/删除属性。
2. 原生支持数组索引和 length 修改。
3. 不需要初始化时递归遍历所有属性。
4. 更好的 Map/Set/WeakMap/WeakSet 支持。

**评分维度**：
- 列出 3 个以上区别（50%）
- 解释 Vue3 选择 Proxy 的原因（30%）
- 能举例说明（20%）

**常见错误**：
- 认为 Object.defineProperty 完全不能监听数组
- 不知道 Proxy 需要配合 Reflect 使用

**延伸追问**：
- `Proxy` 有哪些操作不能被拦截？
- `Reflect` 和 `Object` 上的方法有什么区别？

**口头回答版**：
> | 特性 | Object.defineProperty | Proxy | |------|------------------------|---------| | 拦截能力 | 只能拦截已有属性的读写 | 可以拦截对象几乎所有操作 | | 新增属性 | 检测不到 | 可以检测 |

---

<a id="FB-01-CD-A-004"></a>
### FB-01-CD-A-004：手写一个防抖（debounce）函数。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：防抖、debounce、闭包、定时器
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请手写一个防抖函数，并说明：

1. 基础版只支持延迟执行。
2. 增强版支持立即执行和取消。

**参考答案**：

```js
function debounce(fn, wait, immediate = false) {
  let timer = null;

  const debounced = function(...args) {
    const context = this;

    if (timer) clearTimeout(timer);

    if (immediate) {
      const callNow = !timer;
      timer = setTimeout(() => {
        timer = null;
      }, wait);
      if (callNow) fn.apply(context, args);
    } else {
      timer = setTimeout(() => {
        fn.apply(context, args);
      }, wait);
    }
  };

  debounced.cancel = function() {
    clearTimeout(timer);
    timer = null;
  };

  return debounced;
}
```

**评分维度**：
- 基础防抖逻辑正确（40%）
- 支持 immediate 模式（30%）
- 支持 cancel（15%）
- 正确处理 this 指向（15%）

**常见错误**：
- 忘记保存和恢复 `this`
- 立即执行逻辑写反

**延伸追问**：
- 防抖和节流的区别？
- 手写一个节流函数。

**口头回答版**：
> （见代码示例）

---

<a id="FB-01-CO-A-004"></a>
### FB-01-CO-A-004：解释 `Symbol` 的用途。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Symbol、唯一性、迭代器、私有属性
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `Symbol` 的主要用途。

**参考答案**：

1. **创建唯一属性键**：避免属性名冲突。
2. **定义迭代协议**：`Symbol.iterator`、`Symbol.asyncIterator`。
3. **内置 Symbol 方法**：`Symbol.toPrimitive`、`Symbol.toStringTag`、`Symbol.hasInstance`。
4. **模拟私有属性**：虽然不完全私有，但难以被常规枚举访问。

```js
const id = Symbol('id');
const user = { name: 'Tom' };
user[id] = 123;

console.log(Object.keys(user)); // ['name']
console.log(user[id]); // 123
```

**评分维度**：
- 说明唯一性（30%）
- 说明迭代协议相关 Symbol（30%）
- 举例说明（20%）
- 提到内置 Symbol（20%）

**常见错误**：
- 认为 `Symbol('a') === Symbol('a')`
- 用 `for...in` 遍历 Symbol 属性

**口头回答版**：
> 创建唯一属性键：避免属性名冲突。 定义迭代协议：Symbol.iterator、Symbol.asyncIterator。 内置 Symbol 方法：Symbol.toPrimitive、Symbol.toStringTag、Symbol.hasInstance。 模拟私有属性：虽然不完全私有，但难以被常规枚举访问。

---


---

<a id="FB-01-CO-A-005"></a>
### FB-01-CO-A-005：`Map`、`Set`、`WeakMap`、`WeakSet` 的区别和使用场景是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Map/Set、WeakMap/WeakSet、es6
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 ES6 提供的 `Map`、`Set`、`WeakMap`、`WeakSet`，说明它们的特点、区别和典型使用场景。

**参考答案**：

| 特性 | `Map` | `Set` | `WeakMap` | `WeakSet` |
|------|-------|-------|-----------|-----------|
| 存储内容 | 键值对 | 唯一值 | 键值对（键必须是对象） | 唯一对象 |
| 键类型 | 任意类型 | 无键 | 对象 | 对象 |
| 可迭代 | 是 | 是 | 否 | 否 |
| 大小属性 | `size` | `size` | 无 | 无 |
| 垃圾回收 | 强引用 | 强引用 | 弱引用 | 弱引用 |
| 遍历方法 | `forEach`、`for...of` | `forEach`、`for...of` | 无 | 无 |

使用场景：

- **`Map`**：需要非字符串键，或需要保持插入顺序的键值集合。例如缓存带对象 key 的数据。
  ```js
  const map = new Map();
  map.set({ id: 1 }, 'data');
  ```
- **`Set`**：需要去重或判断成员是否存在。例如记录已访问的 ID。
  ```js
  const ids = new Set([1, 2, 2, 3]); // {1, 2, 3}
  ```
- **`WeakMap`**：需要给对象附加私有数据，且不影响该对象被垃圾回收。例如 DOM 节点元数据、类的私有字段实现。
- **`WeakSet`**：存储“只属于某个集合”的对象引用，不影响回收。例如标记对象是否被处理过。

> `WeakMap` / `WeakSet` 不可迭代、没有 `size`，因为弱引用对象可能被随时回收。

**评分维度**：
- 四类结构区别（50%）：键类型、可迭代性、弱引用
- 弱引用与垃圾回收（30%）：能否解释为什么 WeakMap 不可遍历
- 典型场景（20%）：能否举例说明

**常见错误**：
- 在 `WeakMap` 中使用原始值作为键，导致报错。
- 认为 `WeakMap` 可以遍历或获取大小。
- 在需要频繁遍历的场景误用 `WeakMap`。

**延伸追问**：
- 为什么 `WeakMap` 没有 `size` 和 `keys()`？
- 用 `WeakMap` 实现类的私有属性有什么优缺点？

**相关题目**：
- [FB-01-CD-B-002 对象/数组浅拷贝与合并](#FB-01-CD-B-002)
- [FB-01-CD-P-002 手写 LRU Cache](#FB-01-CD-P-002)

**参考资源**：
- [MDN - Map](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map)
- [MDN - WeakMap](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)

**口头回答版**：
> | 特性 | Map | Set | WeakMap | WeakSet | |------|-------|-------|-----------|-----------| | 存储内容 | 键值对 | 唯一值 | 键值对（键必须是对象） | 唯一对象 | | 键类型 | 任意类型 | 无键 | 对象 | 对象 |

---

<a id="FB-01-CA-A-003"></a>
### FB-01-CA-A-003：下面代码的输出顺序是什么？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：async/await、Promise、事件循环、微任务
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
async function async1() {
  console.log('async1 start');
  await async2();
  console.log('async1 end');
}

async function async2() {
  console.log('async2');
}

console.log('script start');
setTimeout(() => console.log('setTimeout'), 0);
async1();
new Promise(resolve => {
  console.log('promise1');
  resolve();
}).then(() => console.log('promise2'));
console.log('script end');
```

请说出输出顺序，并解释每一步的原因。

**参考答案**：

输出顺序：

```
script start
async1 start
async2
promise1
script end
async1 end
promise2
setTimeout
```

执行过程：

1. `console.log('script start')` 同步执行。
2. 调用 `async1()`，进入函数体，`console.log('async1 start')` 同步执行。
3. 执行 `await async2()`：`async2()` 同步执行并返回一个 resolved Promise；`await` 会让 `async1` 函数体后续代码进入微任务队列。
4. 继续执行外层的同步代码：`new Promise` 的 executor 同步执行，输出 `promise1`，并把 `then` 回调放入微任务队列。
5. `console.log('script end')` 同步执行。
6. 同步代码执行完毕，开始清空微任务队列。先执行 `async1` 暂停点之后的代码，输出 `async1 end`（它先入队）。
7. 再执行 Promise 的 `then` 回调，输出 `promise2`。
8. 最后执行宏任务 `setTimeout`，输出 `setTimeout`。

**评分维度**：
- 正确输出顺序（50%）
- 解释 `await` 的微任务注册（30%）：能说明 await 后续代码进入微任务
- 解释 Promise executor 同步执行（20%）

**常见错误**：
- 认为 `await` 会阻塞主线程，导致 `script end` 后输出。
- 认为 `promise1` 在 `script end` 之后输出。
- 搞混 `async1 end` 和 `promise2` 的微任务顺序。

**延伸追问**：
- `await 1` 和 `await Promise.resolve(1)` 在事件循环中有区别吗？
- 如果 `async2` 返回一个 `new Promise((resolve) => setTimeout(resolve, 0))`，输出顺序会如何？

**相关题目**：
- [FB-01-CA-A-001 下面代码的输出是什么？（事件循环嵌套进阶）](#FB-01-CA-A-001)
- [FB-01-CA-P-001 下面代码的输出是什么？（async/await 执行顺序）](#FB-01-CA-P-001)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)

**口头回答版**：
> console.log('script start') 同步执行。 调用 async1()，进入函数体，console.log('async1 start') 同步执行。 执行 await async2()：async2() 同步执行并返回一个 resolved Promise；await 会让 async1 函数体后续代码进入微任务队列。 继续执行外层的同步代码：new Promise 的 executor 同步执行，输出 promise1，并把 then 回调放入微任务队列。

---

<a id="FB-01-CD-A-005"></a>
### FB-01-CD-A-005：手写一个异步任务并发控制器。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：并发控制、Promise、异步、队列
**出现频率**：高频
**预计回答时长**：8-12 分钟

**题目描述**：
请实现一个函数 `parallelLimit(tasks, limit)`，用于并发执行一组返回 Promise 的任务，要求：

1. 最多同时执行 `limit` 个任务。
2. 返回结果按输入顺序排列。
3. 任意任务失败时，立即 reject。

**参考答案**：

```js
function parallelLimit(tasks, limit) {
  return new Promise((resolve, reject) => {
    const results = new Array(tasks.length);
    let running = 0;
    let completed = 0;
    let index = 0;
    let rejected = false;

    function runNext() {
      if (rejected) return;
      if (completed === tasks.length) {
        resolve(results);
        return;
      }

      while (running < limit && index < tasks.length) {
        const currentIndex = index++;
        running++;
        Promise.resolve(tasks[currentIndex]())
          .then(value => {
            results[currentIndex] = value;
            running--;
            completed++;
            runNext();
          }, reason => {
            if (rejected) return;
            rejected = true;
            reject(reason);
          });
      }
    }

    runNext();
  });
}

// 用法示例
const tasks = [1, 2, 3, 4].map(n => () =>
  new Promise(resolve => setTimeout(() => resolve(n * 10), 100))
);
parallelLimit(tasks, 2).then(console.log); // [10, 20, 30, 40]
```

核心思路：

- 维护一个“运行中”计数器 `running`，不超过 `limit`。
- 每当一个任务完成，从队列中补充新任务。
- 用 `currentIndex` 记录任务原始下标，保证结果顺序。
- 一旦有任务 reject，立刻结束整个流程。

**评分维度**：
- 并发数量控制（30%）：同时运行的任务不超过 limit
- 结果顺序保持（30%）：按 tasks 下标存放结果
- 错误处理（20%）：首个 reject 立即 reject
- 代码边界处理（20%）：空数组、limit 为 0 等边界

**常见错误**：
- 一次性用 `Promise.all(tasks.map(...))` 启动所有任务，失去并发限制。
- 结果没有按原数组顺序存放。
- 任务 reject 后继续执行其他任务，没有快速失败。
- 忘记 `tasks[i]()` 调用任务函数，而是直接传入 Promise。

**延伸追问**：
- 如何实现“失败的任务不影响其他任务”，等所有任务结束后再返回成功/失败结果？
- 如何实现一个带优先级的任务队列？

**相关题目**：
- [FB-01-CD-A-003 手写 Promise.all](#FB-01-CD-A-003)
- [FB-01-CD-A-006 函数柯里化与 compose](#FB-01-CD-A-006)

**参考资源**：
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)

**口头回答版**：
> - 维护一个“运行中”计数器 running，不超过 limit。 - 每当一个任务完成，从队列中补充新任务。 - 用 currentIndex 记录任务原始下标，保证结果顺序。 - 一旦有任务 reject，立刻结束整个流程。

---

<a id="FB-01-CO-A-006"></a>
### FB-01-CO-A-006：ES6 `class` 继承的原理是什么？与 ES5 寄生组合式继承如何对应？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：class、继承、原型链、super、es6
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 ES6 `class` 和 `extends` 的底层原理，并说明它与 ES5 寄生组合式继承的对应关系。

**参考答案**：

`class` 本质上是**原型继承的语法糖**。通过 Babel 或手写转换，一段 `class` 代码大致等价于 ES5 的寄生组合式继承。

ES6 写法：

```js
class Animal {
  constructor(name) { this.name = name; }
  speak() { console.log(`${this.name} makes a sound`); }
}

class Dog extends Animal {
  constructor(name, breed) {
    super(name);
    this.breed = breed;
  }
}
```

对应 ES5 核心逻辑：

```js
function Animal(name) { this.name = name; }
Animal.prototype.speak = function() { console.log(this.name + ' makes a sound'); };

function Dog(name, breed) {
  Animal.call(this, name); // 对应 super(name)
  this.breed = breed;
}

// 继承原型
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;

// 静态属性/方法继承
Object.setPrototypeOf(Dog, Animal);
```

关键点：

1. `extends` 通过 `Object.create(Super.prototype)` 建立子类原型链。
2. `super()` 在子类构造函数中等价于 `Super.call(this, ...args)`。
3. 子类实例的 `__proto__` 指向 `SubClass.prototype`，`SubClass.prototype.__proto__` 指向 `SuperClass.prototype`。
4. 静态方法通过 `Object.setPrototypeOf(SubClass, SuperClass)` 实现继承。

**评分维度**：
- 原型链建立（40%）：能否说清楚 prototype 和 __proto__ 的关系
- `super()` 语义（30%）：是否知道子类必须先调用 super 才能使用 this
- 与 ES5 寄生组合继承对应（30%）：能否手写出等价代码

**常见错误**：
- 认为 `class` 引入了全新的继承机制，完全脱离原型。
- 在子类构造函数中使用 `this` 之前没有调用 `super()`。
- 混淆 `super()` 和 `super.method()` 的用法。

**延伸追问**：
- `class` 声明会提升吗？和函数声明的提升有什么区别？
- 如何实现多重继承？有哪些限制？

**相关题目**：
- [FB-01-CO-B-010 什么是原型和原型链](#FB-01-CO-B-010)
- [FB-01-CO-A-007 `new` 操作符做了什么](#FB-01-CO-A-007)

**参考资源**：
- [MDN - class](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes)

**口头回答版**：
> class 本质上是原型继承的语法糖。 通过 Babel 或手写转换，一段 class 代码大致等价于 ES5 的寄生组合式继承。 对应 ES5 核心逻辑： extends 通过 Object.create(Super.prototype) 建立子类原型链。

---

<a id="FB-01-CO-A-007"></a>
### FB-01-CO-A-007：`new` 操作符在执行时具体做了哪些事？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：new、构造函数、this、原型链
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请详细说明 `new Constructor(...args)` 执行时，JavaScript 引擎具体做了哪些步骤。

**参考答案**：

`new` 操作符大致执行以下 4 步：

1. **创建新对象**：创建一个空对象 `{}`。
2. **绑定原型**：将新对象的 `__proto__` 指向构造函数的 `prototype` 属性。
   ```js
   obj.__proto__ = Constructor.prototype;
   ```
3. **绑定 `this` 并执行构造函数**：将构造函数中的 `this` 指向这个新对象，并执行构造函数体。
   ```js
   const result = Constructor.apply(obj, args);
   ```
4. **返回对象**：
   - 如果构造函数返回的是一个对象（包括函数），则返回该对象。
   - 否则返回新创建的实例对象。

手写实现：

```js
function myNew(Constructor, ...args) {
  const obj = Object.create(Constructor.prototype);
  const result = Constructor.apply(obj, args);
  return (result !== null && (typeof result === 'object' || typeof result === 'function'))
    ? result
    : obj;
}
```

**评分维度**：
- 四步流程（50%）：创建对象、绑定原型、执行构造、返回对象
- 原型绑定细节（30%）：能说出 `Object.create(Constructor.prototype)`
- 返回规则（20%）：构造函数返回对象时覆盖默认实例

**常见错误**：
- 忘记构造函数可以返回对象并覆盖默认实例。
- 认为 `new` 会改变构造函数内部的 `this` 绑定规则（其实是创建新对象后绑定）。
- 手写实现时使用 `obj.__proto__ = Constructor.prototype` 而不推荐 `Object.create`。

**延伸追问**：
- 如果构造函数显式 `return 1`，结果是什么？
- 如何实现一个 `new` 的 polyfill，同时支持 `new.target`？

**相关题目**：
- [FB-01-CO-B-010 什么是原型和原型链](#FB-01-CO-B-010)
- [FB-01-CO-A-006 ES6 class 继承原理](#FB-01-CO-A-006)

**参考资源**：
- [MDN - new 运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new)

**口头回答版**：
> new 操作符大致执行以下 4 步： 创建新对象：创建一个空对象 {}。 绑定原型：将新对象的 __proto__ 指向构造函数的 prototype 属性。 绑定 this 并执行构造函数：将构造函数中的 this 指向这个新对象，并执行构造函数体。

---

<a id="FB-01-CD-A-006"></a>
### FB-01-CD-A-006：实现函数柯里化（curry）和函数组合（compose）。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：函数式编程、柯里化、compose、纯函数
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请手写实现 `curry`（柯里化）和 `compose`（函数组合），并说明什么是纯函数。

**参考答案**：

```js
// 柯里化：将多参数函数转换成一系列单参数函数
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return function(...args2) {
      return curried.apply(this, args.concat(args2));
    };
  };
}

// 示例
function add(a, b, c) {
  return a + b + c;
}
const curriedAdd = curry(add);
console.log(curriedAdd(1)(2)(3)); // 6
console.log(curriedAdd(1, 2)(3)); // 6

// 函数组合：从右向左执行 f(g(h(x)))
function compose(...fns) {
  return function(x) {
    return fns.reduceRight((acc, fn) => fn(acc), x);
  };
}

// 管道：从左向右执行
function pipe(...fns) {
  return function(x) {
    return fns.reduce((acc, fn) => fn(acc), x);
  };
}

// 示例
const double = x => x * 2;
const addOne = x => x + 1;
const composed = compose(double, addOne); // double(addOne(x))
console.log(composed(3)); // 8
```

**纯函数**：相同的输入永远产生相同的输出，且没有副作用（不修改外部状态、不操作 DOM、不发起请求）。

**评分维度**：
- `curry` 实现正确（40%）：支持分步传参和一次性传多个参数
- `compose` / `pipe` 实现正确（30%）：方向正确，可组合任意数量函数
- 纯函数理解（30%）：能解释无副作用和确定性输出

**常见错误**：
- `curry` 只支持单次传一个参数，不支持 `curriedAdd(1, 2)(3)`。
- `compose` 方向写反，变成从左到右。
- 没有保留 `this` 上下文（在需要时）。
- 把有副作用的函数也当作纯函数组合。

**延伸追问**：
- `lodash/fp` 中的 `compose` 和 `flow` 有什么区别？
- 柯里化在 React/Redux 中有哪些应用？

**参考资源**：
- [MDN - Function.prototype.length](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/length)

**口头回答版**：
> （见代码示例）

---

<a id="FB-01-CO-A-008"></a>
### FB-01-CO-A-008：`CommonJS` 和 `ES Module` 在循环依赖时的行为有什么不同？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：模块化、循环依赖、CommonJS、ESM
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 `CommonJS` 和 `ES Module` 对循环依赖的处理方式有何不同，并解释为什么 ESM 更不容易出现“不完整导出”问题。

**参考答案**：

**CommonJS** 在运行时同步加载模块：

- `require` 第一次执行时会完整执行模块代码并缓存 `module.exports` 对象。
- 循环依赖时，后执行的模块拿到的可能是**尚未完成赋值的 exports 对象**。
- 因为导出的是值的拷贝，后续再修改 exports，已经拿到引用的模块不会感知。

```js
// a.js
const b = require('./b');
console.log('a.js b =', b);
module.exports = { name: 'a' };

// b.js
const a = require('./a');
console.log('b.js a =', a); // 可能拿到 {} 空对象
module.exports = { name: 'b' };
```

**ES Module** 在编译阶段静态分析依赖：

- 会先构建模块依赖图，再执行模块。
- 导出的是 **live binding**（活绑定），导入方始终访问导出方的最新值。
- 循环依赖时，虽然模块可能还没执行完，但导入方访问的是绑定；等到模块执行完毕后，绑定值会更新。
- 访问处于“暂时性死区”（TDZ）的绑定会抛出 `ReferenceError`。

```js
// a.mjs
import { foo } from './b.mjs';
export const bar = 'bar';

// b.mjs
import { bar } from './a.mjs'; // 活绑定，执行完 a 后 bar 才有值
export const foo = 'foo';
```

**评分维度**：
- CommonJS 循环依赖机制（30%）：拷贝、运行时加载、可能拿到不完整对象
- ESM 循环依赖机制（30%）：活绑定、静态分析、TDZ
- 示例对比（20%）：能写出典型循环依赖示例
- 工程意义（20%）：Tree Shaking、循环依赖可维护性

**常见错误**：
- 认为 CommonJS 也使用活绑定。
- 认为 ESM 完全不会出现循环依赖问题（TDZ 访问仍会报错）。
- 混淆 `require()` 与 `import()` 动态导入的加载时机。

**延伸追问**：
- Webpack 是如何把 ESM 和 CommonJS 混编的？循环依赖时行为会更像哪一种？
- 如何检测和避免项目中的循环依赖？

**相关题目**：
- [FB-01-CO-P-003 JavaScript 模块化发展历程](#FB-01-CO-P-003)

**参考资源**：
- [Node.js 文档 - 循环依赖](https://nodejs.org/api/modules.html#modules_cycles)
- [MDN - ES Module](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules)

**口头回答版**：
> CommonJS 在运行时同步加载模块： - require 第一次执行时会完整执行模块代码并缓存 module.exports 对象。 - 循环依赖时，后执行的模块拿到的可能是尚未完成赋值的 exports 对象。 - 因为导出的是值的拷贝，后续再修改 exports，已经拿到引用的模块不会感知。



---
<a id="FB-01-CO-A-012"></a>
### FB-01-CO-A-012：Object.is 与 === 有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：Object.is、严格相等、NaN、类型
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Object.is 和 === 在 NaN、+0、-0 上的差异。

**参考答案**：

核心结论：两者绝大多数情况下结果一致，差异只在两个边界值——`Object.is(NaN, NaN)` 为 `true`（`===` 为 `false`）；`Object.is(+0, -0)` 为 `false`（`===` 为 `true`）。

原理上它们对应规范中的两种比较算法：`===` 采用 **SameValueZero**（NaN 不等于自身，+0 等于 -0），`Object.is` 采用 **SameValue**（能区分 NaN 与 ±0）。

```js
Object.is(NaN, NaN); // true
NaN === NaN;         // false
Object.is(+0, -0);   // false
+0 === -0;           // true
Object.is('a', 'a'); // true —— 普通场景与 === 一致
```

使用场景与边界：需要判断“是不是 NaN”或区分 ±0 时用 `Object.is`（数学计算中 `-0` 会影响 `1/x` 的正负无穷方向）；React 源码用 `Object.is` 比较前后 state 来决定是否触发重渲染，正是为了正确处理 NaN 与 ±0。注意 `Object.is` **不是深比较**：`Object.is({}, {})` 仍为 `false`，对象依然按引用比较。另外 `Array.prototype.includes` 和 `Map`/`Set` 的键查找内部用的是 SameValueZero，所以 `[NaN].includes(NaN)` 为 `true`、`new Set([NaN, NaN]).size` 为 `1`。


**评分维度**：
- NaN 行为（40%）：是否能说出 Object.is(NaN,NaN) 为 true
- 零值差异（30%）：+0 与 -0 的处理
- 一般场景（30%）：其余情况一致

**常见错误**：
- 认为 Object.is 在所有情况下都与 === 相同
- 用 Object.is 判断对象引用相等，混淆值相等与引用相等
- 认为 +0 和 -0 在数学运算中永远无区别

**口头回答版**：
> Object.is 与 === 主要区别在于 NaN 相等和 +0/-0 不等，其余情况一致。

<a id="FB-01-CD-A-009"></a>
### FB-01-CD-A-009：手写 Promise.race

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：Promise、race、异步、手写代码
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
实现 Promise.race，返回第一个 settled 的 Promise 结果或原因。

**参考答案**：

遍历输入，给每个 Promise 注册 then/catch，第一个 settle 的调用 resolve/reject 后返回结果。输入为空数组时返回 pending 的 Promise，与规范一致。

    function promiseRace(iterable) {
      return new Promise((resolve, reject) => {
        for (const p of iterable) {
          Promise.resolve(p).then(resolve, reject);
        }
      });
    }

**评分维度**：
- 竞速逻辑（50%）：第一个 settled 决定结果
- 输入处理（30%）：非 Promise 值包装、空数组行为
- 错误处理（20%）：reject 时是否停止

**常见错误**：
- 用 forEach 导致异步开始，空数组行为不符
- 没有 Promise.resolve 包装非 Promise 值
- 第一个 reject 后没有立即返回，继续监听后续

**口头回答版**：
> Promise.race 返回第一个 settled 的结果。实现时要将非 Promise 包装，空数组返回 pending Promise。

<a id="FB-01-CD-A-010"></a>
### FB-01-CD-A-010：手写 Promise.any

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：Promise、any、AggregateError、手写代码
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
实现 Promise.any，返回第一个 fulfilled 的 Promise；全部 reject 时返回 AggregateError。

**参考答案**：

记录 reject 次数和错误数组。任一 Promise fulfill 立即 resolve；全部 reject 后 reject(new AggregateError(errors))。

    function promiseAny(iterable) {
      return new Promise((resolve, reject) => {
        const arr = Array.from(iterable);
        if (arr.length === 0) return reject(new AggregateError([], 'All promises were rejected'));
        const errors = new Array(arr.length);
        let count = 0;
        arr.forEach((p, i) => {
          Promise.resolve(p).then(resolve, err => {
            errors[i] = err;
            if (++count === arr.length) reject(new AggregateError(errors));
          });
        });
      });
    }

**评分维度**：
- 成功逻辑（40%）：任一 fulfill 立即 resolve
- 全部失败（40%）：AggregateError 收集所有原因
- 边界（20%）：空数组处理

**常见错误**：
- 全部 reject 时返回普通 Error 而非 AggregateError
- 使用 let 计数但没有初始化导致 NaN
- fulfill 后没有停止收集后续错误

**口头回答版**：
> Promise.any 返回首个成功，全部失败返回 AggregateError。实现时注意计数和错误收集。

<a id="FB-01-CO-A-013"></a>
### FB-01-CO-A-013：ArrayBuffer、SharedArrayBuffer 和 Atomics 各是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：ArrayBuffer、SharedArrayBuffer、Atomics、二进制
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释三者的作用、使用场景和安全限制。

**参考答案**：

核心结论：`ArrayBuffer` 是一块固定长度的原始二进制内存；`SharedArrayBuffer` 是可被主线程与多个 Worker 同时映射的**共享**内存；`Atomics` 是在共享内存上保证“读-改-写”不可分割的原子操作与等待/唤醒原语。

1. `ArrayBuffer` 本身不能直接读写，必须通过**视图**操作：类型化数组（`Uint8Array`、`Float64Array` 等）按定长元素解释内存，`DataView` 支持任意偏移和字节序。典型场景：处理文件/网络二进制数据、WebGL 顶点缓冲、音视频编解码。
2. `SharedArrayBuffer` 把同一块物理内存映射给多个线程，配合 `postMessage` 传递引用即可共享，避免结构化克隆带来的大对象拷贝开销，常用于高性能计算、音视频处理管线。
3. `Atomics` 提供 `Atomics.add/load/store/compareExchange` 等原子操作避免多线程数据竞争，以及 `Atomics.wait/notify` 实现类似锁与条件变量的线程同步（`wait` 只能在 Worker 中调用，主线程调用会抛错，防止阻塞 UI）。

安全边界：`SharedArrayBuffer` 让高精度计时可被用于 Spectre 侧信道攻击，因此浏览器要求页面满足**跨域隔离**才能启用——需同时设置 `Cross-Origin-Opener-Policy: same-origin` 和 `Cross-Origin-Embedder-Policy: require-corp` 响应头，页面嵌入的第三方资源也需显式授权，否则 `SharedArrayBuffer` 构造不可用。


**评分维度**：
- ArrayBuffer（30%）：二进制缓冲区与视图关系
- SharedArrayBuffer（30%）：多 Worker 共享内存
- Atomics（30%）：原子操作与锁
- 安全限制（10%）：COOP/COEP

**常见错误**：
- 直接用 ArrayBuffer 下标读写数据
- 在单线程场景使用 SharedArrayBuffer 没有收益但增加复杂度
- 多线程写入时不使用 Atomics，导致数据竞争

**口头回答版**：
> ArrayBuffer 是二进制缓冲区，SharedArrayBuffer 支持跨 Worker 共享，Atomics 提供原子操作和同步，启用需跨域隔离。

<a id="FB-01-CD-A-011"></a>
### FB-01-CD-A-011：手写一个 sleep / delay 函数

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：Promise、sleep、定时器、手写代码
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请用 Promise 实现 sleep(ms)，并说明与 setTimeout 的区别。

**参考答案**：

sleep 返回一个 Promise，在 ms 后 resolve，便于在 async/await 中暂停执行。

    function sleep(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function demo() {
      await sleep(1000);
      console.log('after 1s');
    }


**评分维度**：
- Promise 包装（40%）：是否返回 Promise
- this/参数（30%）：是否透传 resolve 值
- 可取消（30%）：是否提供 AbortSignal 支持

**常见错误**：
- 返回 setTimeout 的 timer id 而非 Promise
- 用 async 函数包裹 setTimeout 但 await 位置错误
- 没有处理 ms 为负数或 0 的边界

**口头回答版**：
> sleep 用 Promise 包装 setTimeout，返回在指定时间后 resolve 的 Promise，方便在 async 函数中暂停。

<a id="FB-01-CO-A-014"></a>
### FB-01-CO-A-014：什么是尾调用优化？JavaScript 中有什么限制？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：尾调用、递归、性能、ES6
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释尾调用优化的原理，以及为什么实际引擎支持有限。

**参考答案**：

核心结论：尾调用优化（TCO / Proper Tail Calls）指当函数的**最后一步是返回另一个函数的调用结果**（`return f(x)`，调用后不再有剩余计算）时，引擎可以复用当前栈帧而不压入新帧，使递归的空间复杂度从 O(n) 降为 O(1)，理论上无限深度递归也不会栈溢出。

```js
function sum(n, acc = 0) {
  if (n === 0) return acc;
  return sum(n - 1, acc + n); // 尾调用：return 之后无事可做
}
```

规范与现实：ES2015 规范要求在**严格模式**下支持 PTC（非严格模式因 `arguments.caller`、`func.caller` 等特性依赖栈帧，无法优化）。但现实是只有 Safari（JavaScriptCore）实现了它；V8 曾实现后又因调试体验和实际收益问题移除，SpiderMonkey 也未落地——TCO 处于“规范有、引擎不做”的状态。

工程取舍：写深递归时不能指望 TCO，应主动改写——改成迭代循环；或用**蹦床函数**（每次返回一个 thunk，外层循环逐个执行）把递归摊平；也可以手动维护栈结构模拟递归。

边界注意：`return f(x) + 1` 不是尾调用（返回后还有加法）；`try { return f() } finally { ... }` 中的调用也不在尾位置（finally 还要执行）。



**评分维度**：
- 尾调用定义（40%）：调用位置与栈帧复用
- ES6 规定（30%）：仅在严格模式
- 实际限制（30%）：浏览器支持情况

**常见错误**：
- 认为所有 JavaScript 引擎都支持 TCO
- 把尾调用优化和代码末尾 return 任意表达式混为一谈
- 在非严格模式下期待 TCO 生效

**口头回答版**：
> 尾调用优化通过复用栈帧减少递归栈消耗，ES6 规定严格模式支持，但主流引擎大多未实现。

<a id="FB-01-CD-A-012"></a>
### FB-01-CD-A-012：手写一个 JSONP 函数

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：JSONP、跨域、手写代码、脚本注入
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
实现一个 jsonp(url, params, callbackName) 函数，通过动态 script 标签请求跨域数据。

**参考答案**：

JSONP 利用 script 标签不受同源策略限制，服务端返回 callbackName(data)。前端动态创建 script，注册全局回调，加载后清理脚本和全局函数。

    function jsonp(url, params = {}, callbackName = 'cb_' + Date.now()) {
      return new Promise((resolve, reject) => {
        const script = document.createElement('script');
        window[callbackName] = data => {
          resolve(data);
          cleanup();
        };
        script.onerror = reject;
        const query = new URLSearchParams({ ...params, callback: callbackName }).toString();
        script.src = url + (url.includes('?') ? '&' : '?') + query;
        document.head.appendChild(script);
        function cleanup() {
          delete window[callbackName];
          script.remove();
        }
      });
    }

**评分维度**：
- 全局回调（40%）：动态注册与清理
- URL 拼接（30%）：参数编码与 callback 字段
- 错误处理（30%）：onerror 与超时

**常见错误**：
- 没有清理全局回调和 script 标签，造成内存泄漏
- callbackName 固定，多次调用互相覆盖
- 没有处理服务端返回非 JSON 或异常格式

**口头回答版**：
> JSONP 通过动态 script 和全局回调实现跨域，注意唯一回调名、错误处理和清理脚本节点。

<a id="FB-01-CO-A-015"></a>
### FB-01-CO-A-015：Symbol.iterator 与 Generator 的关系是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：Symbol.iterator、Generator、Iterable、迭代器
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释可迭代协议、迭代器协议，以及生成器如何实现它们。

**参考答案**：

核心结论：`Symbol.iterator` 是**可迭代协议**的入口——对象实现该方法并返回一个**迭代器**（实现 `next()`，返回 `{ value, done }`）后，就能被 `for...of`、展开运算符、数组解构消费。Generator 函数是语言内置的迭代器工厂：调用 `function*` 得到的生成器对象**同时**实现了迭代器协议和可迭代协议。

```js
function* gen() { yield 1; yield 2; }
const it = gen();
it.next();                    // { value: 1, done: false }
it[Symbol.iterator]() === it; // true —— 生成器自身就是可迭代的迭代器
[...gen()];                   // [1, 2] —— 展开运算符也能消费
```

两者的关系：

1. `Symbol.iterator` 只定义“如何产出迭代器”这一**接口约定**，本身不规定迭代逻辑；
2. Generator 把“手写带状态机的 `next()`”简化成用 `yield` 声明暂停点，引擎负责保存和恢复执行上下文；
3. `yield*` 还能把迭代过程委托给另一个可迭代对象，实现生成器组合。

边界与应用：Generator 的执行是**惰性**的——不调用 `next` 函数体一行都不执行，适合无限序列和大数据流式处理；配合 Promise（如 co 库）正是 async/await 的前身。与之对应，异步数据源使用 `Symbol.asyncIterator` + `for await...of`（由 `async function*` 异步生成器产出）。


**评分维度**：
- Iterable（30%）：Symbol.iterator 方法
- Iterator（30%）：next 返回值
- Generator（40%）：既是迭代器也是可迭代对象

**常见错误**：
- 把 Generator 和 Promise 混为一谈
- 认为普通函数 yield 也能暂停执行
- 实现 Symbol.iterator 时返回对象没有 next 方法

**口头回答版**：
> Symbol.iterator 定义可迭代对象，Generator 返回的对象满足 Iterator 和 Iterable，可直接用于 for…of。

<a id="FB-01-CD-A-013"></a>
### FB-01-CD-A-013：手写一个 JSON.parse 的简化版

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：JSON、解析、递归下降、手写代码
**出现频率**：低频
**预计回答时长**：8-12 分钟

**题目描述**：
实现一个简化版 myParse(str)，支持对象、数组、字符串、数字、true/false/null。

**参考答案**：

核心思路：JSON 语法简单，不必先单独做 tokenizer 再建 AST——用**递归下降**直接在字符串上边读边产出值即可。维护游标 `pos`，`parseValue` 按当前字符分发：`{` → parseObject、`[` → parseArray、`"` → parseString、`-`/数字 → parseNumber、`t/f/n` → 字面量，每步前先跳过空白。

```js
function myParse(str) {
  let pos = 0;
  const peek = () => str[pos];
  const skipWs = () => { while (/\s/.test(str[pos])) pos++; };
  const expect = ch => {
    if (str[pos] !== ch) throw new SyntaxError(`位置 ${pos}：期望 ${ch}，实际 ${str[pos]}`);
    pos++;
  };

  function parseValue() {
    skipWs();
    const ch = peek();
    if (ch === '{') return parseObject();
    if (ch === '[') return parseArray();
    if (ch === '"') return parseString();
    if (ch === '-' || /\d/.test(ch)) return parseNumber();
    if (str.startsWith('true', pos)) { pos += 4; return true; }
    if (str.startsWith('false', pos)) { pos += 5; return false; }
    if (str.startsWith('null', pos)) { pos += 4; return null; }
    throw new SyntaxError(`位置 ${pos}：非法字符 ${ch}`);
  }

  function parseString() {
    expect('"');
    let out = '';
    while (str[pos] !== '"') {
      if (pos >= str.length) throw new SyntaxError('字符串未闭合');
      if (str[pos] === '\\') {
        pos++;
        const map = { '"': '"', '\\': '\\', '/': '/', b: '\b', f: '\f', n: '\n', r: '\r', t: '\t' };
        if (str[pos] === 'u') {
          out += String.fromCharCode(parseInt(str.slice(pos + 1, pos + 5), 16));
          pos += 5; continue;
        }
        out += map[str[pos]] ?? str[pos];
        pos++; continue;
      }
      out += str[pos++];
    }
    pos++; // 跳过闭合引号
    return out;
  }

  function parseNumber() {
    const m = /^-?\d+(\.\d+)?([eE][+-]?\d+)?/.exec(str.slice(pos));
    if (!m) throw new SyntaxError(`位置 ${pos}：非法数字`);
    pos += m[0].length;
    return parseFloat(m[0]);
  }

  function parseArray() {
    expect('[');
    const arr = [];
    skipWs();
    if (peek() === ']') { pos++; return arr; }
    while (true) {
      arr.push(parseValue());
      skipWs();
      if (peek() === ',') { pos++; continue; }
      expect(']'); break;
    }
    return arr;
  }

  function parseObject() {
    expect('{');
    const obj = {};
    skipWs();
    if (peek() === '}') { pos++; return obj; }
    while (true) {
      skipWs();
      const key = parseString();
      skipWs(); expect(':');
      obj[key] = parseValue();
      skipWs();
      if (peek() === ',') { pos++; continue; }
      expect('}'); break;
    }
    return obj;
  }

  const result = parseValue();
  skipWs();
  if (pos !== str.length) throw new SyntaxError('JSON 末尾存在多余内容');
  return result;
}
```

边界与取舍：这是教学版——未严格校验前导零、数字前的 `+` 号、未转义的控制字符，性能也远不如原生（原生是 C++ 实现）。**严禁**用 `eval(str)` 或 `new Function('return ' + str)` 代替解析，恶意输入会造成代码注入。`expect` 抛出带位置信息的错误，是手写解析器区别于 `eval` 的关键质量点。



**评分维度**：
- 分词（40%）：能否识别字符串、数字、字面量、符号
- 递归解析（40%）：对象、数组的嵌套处理
- 边界（20%）：空白、转义、非法输入

**常见错误**：
- 用 eval 直接解析，存在安全风险
- 字符串没有处理转义字符导致越界
- 逗号结尾的数组或对象没有容错

**口头回答版**：
> 手写 JSON.parse 通常使用 tokenizer + 递归下降，分别处理对象、数组、字符串、数字和字面量。

<a id="FB-01-CO-A-016"></a>
### FB-01-CO-A-016：eval、Function 构造函数和 new Function 有什么安全风险？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：eval、Function、XSS、安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较三者的作用域差异和安全风险。

**参考答案**：

核心结论：`eval` 与 `new Function` 都把字符串当 JS 代码执行，只要字符串里混入不可信输入，就构成代码注入（危害等同 XSS）。区别在作用域：`eval` 在**调用处的词法作用域**执行，能读写局部变量，还会让引擎放弃对整个作用域的优化；`new Function`（`Function` 与 `new Function` 等价）创建的函数**只在全局作用域**执行，接触不到局部变量，但仍能访问 `window`/`globalThis`、document、cookie，照样可以窃取数据。

```js
function demo(secret) {
  eval('console.log(secret)');           // 能读到局部变量 secret
  new Function('console.log(secret)')(); // ReferenceError: secret is not defined
}
```

风险场景：用 `eval` 解析“JSON”（应该用 `JSON.parse`）、把 URL 参数/用户输入拼进 `eval`、模板引擎用 `new Function` 编译未过滤的用户模板。此外 CSP 的 `script-src` 不带 `'unsafe-eval'` 时浏览器会直接禁止这两类执行——不少框架的运行时模板编译（如 Vue 的完整版）因此在严格 CSP 下必须改用预编译产物。

替代方案：解析数据用 `JSON.parse`；动态逻辑用白名单 DSL/表达式引擎；必须执行第三方代码时用 iframe 沙箱或 Worker 做隔离，而不是寄希望于作用域差异带来的“相对安全”。


**评分维度**：
- 作用域（40%）：eval 访问局部 vs Function 全局
- 注入风险（40%）：用户输入导致代码执行
- 替代方案（20%）：JSON.parse、沙箱

**常见错误**：
- 认为 new Function 完全安全
- 用 eval 解析 JSON
- 忽略 Function 仍可访问全局对象和 DOM

**口头回答版**：
> eval 在当前作用域执行且风险最高，Function 在全局作用域执行，三者都应避免用于不可信输入。

<a id="FB-01-CD-A-014"></a>
### FB-01-CD-A-014：手写一个模板字符串解析器

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：模板字符串、解析、插值、手写代码
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
实现 parseTemplate(template, data)，将 "Hello, ${name}!" 替换为 data 对应值。

**参考答案**：

使用正则 /\$\{([^}]+)\}/g 匹配插值表达式，用 with 或 Function 计算，或仅支持属性路径。需要处理嵌套对象和默认值。

    function parseTemplate(template, data) {
      return template.replace(/\$\{([^}]+)\}/g, (_, expr) => {
        const keys = expr.trim().split('.');
        let val = data;
        for (const k of keys) val = val?.[k];
        return val ?? '';
      });
    }

**评分维度**：
- 正则匹配（40%）：正确识别 ${...}
- 路径解析（30%）：支持嵌套属性
- 安全（30%）：避免用 eval 执行任意表达式

**常见错误**：
- 用 eval 直接执行插值表达式
- 没有处理表达式为空或包含嵌套括号的情况
- undefined 值没有给出默认值导致显示 undefined

**口头回答版**：
> 模板字符串解析器用正则匹配 ${...}，按属性路径取值，避免 eval 执行任意代码。

<a id="FB-01-CO-A-017"></a>
### FB-01-CO-A-017：import.meta 和动态 import 有什么作用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：import.meta、动态导入、ES Module、代码分割
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 import.meta 提供的信息以及 import() 的使用场景。

**参考答案**：

核心结论：`import.meta` 是宿主提供给 ES 模块的**元数据对象**（浏览器里至少有 `import.meta.url`——当前模块的 URL），打包工具会往上面注入扩展字段；`import()` 是**运行时动态加载**模块的函数式语法，返回一个 resolve 为模块命名空间对象的 Promise。

`import.meta` 的用途：

- `import.meta.url`：定位模块自身位置，常用于拼接相对资源路径——`new URL('./worker.js', import.meta.url)` 是加载 Web Worker/静态资源的标准写法；
- 构建工具约定：Vite 的 `import.meta.env`（环境变量）、`import.meta.glob`（批量导入），Webpack 的 `import.meta.webpackHot`（HMR 接口）。

动态 `import()` 的用途：

1. **代码分割与懒加载**：路由级分包 `const Page = () => import('./Page.vue')`，构建工具把 `import()` 当作 split point 单独出 chunk；
2. **条件加载**：按语言、权限、设备能力加载不同实现；
3. **在 CommonJS 中加载 ESM**：CJS 不能 `require` 一个 ESM 模块，但可以 `await import()`。

```js
const mod = await import(`./locales/${lang}.js`);
```

边界：`import()` 的参数若完全是变量，打包工具无法静态分析产物范围（Webpack 会退化为 context 动态打包，Vite 直接告警），应尽量保留字面量前缀；旧浏览器不支持 `import()` 与 `import.meta`，需靠构建工具降级，且 `import.meta` 在 CommonJS 中不可用。


**评分维度**：
- import.meta（30%）：模块元数据 url
- 动态导入（40%）：运行时条件加载、代码分割
- 返回值（30%）：Promise 与命名空间对象

**常见错误**：
- 在 CommonJS 中直接使用 import.meta
- 把 import() 当成同步调用
- 动态导入路径使用纯变量导致打包工具无法分析代码分割

**口头回答版**：
> import.meta 提供模块元数据，import() 支持运行时动态加载和代码分割，返回 Promise。

<a id="FB-01-CD-A-015"></a>
### FB-01-CD-A-015：手写一个 EventEmitter（发布订阅）

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：01 JavaScript
**标签**：EventEmitter、发布订阅、观察者模式、手写代码
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
实现 on、emit、off、once 方法。

**参考答案**：

使用 Map 存储事件名到监听器数组的映射。on 添加监听，once 包装为执行后自移除，emit 按注册顺序同步调用并传递参数，off 按引用移除。

    class EventEmitter {
      constructor() { this.events = new Map(); }
      on(name, fn) {
        if (!this.events.has(name)) this.events.set(name, []);
        this.events.get(name).push(fn);
      }
      emit(name, ...args) {
        (this.events.get(name) || []).forEach(fn => fn(...args));
      }
      off(name, fn) {
        const list = this.events.get(name) || [];
        this.events.set(name, list.filter(f => f !== fn));
      }
      once(name, fn) {
        const wrapper = (...args) => { this.off(name, wrapper); fn(...args); };
        this.on(name, wrapper);
      }
    }

**评分维度**：
- 数据结构（30%）：Map + 数组
- once 实现（30%）：包装函数自移除
- off 准确性（40%）：按引用移除

**常见错误**：
- emit 使用异步调用导致执行顺序不可预期
- off 时直接清空该事件所有监听器
- once 包装函数没有正确移除自身，导致重复执行

**口头回答版**：
> EventEmitter 用 Map 存事件与监听器数组，实现 on/emit/off/once，注意 once 的自移除。
---

<a id="FB-01-CO-A-018"></a>
### FB-01-CO-A-018：词法作用域和动态作用域的区别？为什么说 JavaScript 的 `this` "看起来像动态作用域"？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：词法作用域、动态作用域、this、作用域
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释词法作用域（静态作用域）与动态作用域的区别，并说明为什么 `this` 的绑定行为常让人误以为 JavaScript 是动态作用域。

**参考答案**：

**词法作用域**：变量的可访问范围由**代码书写位置**（定义处）在编译期决定，与函数在哪里被调用无关。JavaScript 采用词法作用域：

```js
const name = 'global';
function print() { console.log(name); }
function run() {
  const name = 'local';
  print(); // 'global' —— 看 print 定义处的作用域，不是调用处
}
run();
```

**动态作用域**：变量沿**调用栈**向上查找（Bash、早期 Lisp 等语言）。上例若是动态作用域，`print` 会输出 `'local'`，因为调用它的 `run` 里有 `name`。

**`this` 为什么"像"动态作用域**：普通变量的查找看定义处，而 `this` 的值恰恰由**调用方式/调用点**决定（`obj.fn()` vs `fn()` vs `fn.call(x)`），这和动态作用域"沿调用现场确定"的直觉高度相似，所以容易混淆。但二者机制完全不同：

- 词法作用域解决的是"**自由变量**在哪里取值"的问题——JS 中永远看定义位置。
- `this` 是每次函数调用时传入的**隐式参数**，绑定规则（默认/隐式/显式/new）与作用域链是两套独立机制。

**箭头函数的桥梁作用**：箭头函数没有自己的 `this`，它沿词法作用域链向外捕获 `this`——这是把"动态感"的 `this` 重新词法化的设计，也是箭头函数在回调中广泛替代 `bind` 的原因。

破坏词法作用域的两个"例外"：`eval`（可在运行期向当前作用域注入声明）和 `with`（把对象属性临时变成作用域层级），两者都在严格模式下被禁/受限，因为它们让作用域只能在运行期确定，破坏静态分析与优化。

**评分维度**：
- 两种作用域定义（35%）：定义处决定 vs 调用栈决定，能举例
- JS 归属与 `this` 辨析（35%）：明确 JS 是词法作用域，说出 this 是调用时的隐式参数而非作用域机制
- 箭头函数（20%）：知道箭头函数 this 是词法捕获
- eval/with（10%）：知道它们如何破坏词法作用域

**常见错误**：
- 把 `this` 的调用时绑定当作"JS 是动态作用域"的证据。
- 认为内层函数能访问调用者作用域里的变量（如认为 `print` 能看到 `run` 的 `name`）。
- 不知道箭头函数 `this` 的词法捕获本质上依赖外层作用域链。

**延伸追问**：
- 如果 JavaScript 是动态作用域，`setTimeout(fn)` 这类回调里的变量查找会发生什么变化？
- 箭头函数的 `this` 能否被 `call`/`apply`/`bind` 改变？为什么？

**相关题目**：
- [FB-01-CO-B-024 作用域与作用域链](#FB-01-CO-B-024)
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)

**参考资源**：
- [You Don't Know JS - 作用域与闭包](https://github.com/getify/You-Dont-Know-JS)
- [MDN - 词法作用域](https://developer.mozilla.org/zh-CN/docs/Glossary/Scope)

**口头回答版**：
> 词法作用域由定义位置决定变量查找，动态作用域沿调用栈查找；JavaScript 是词法作用域，内层函数永远看不到调用者的局部变量。this 看起来像动态作用域是因为它的值由调用点决定，但 this 本质是每次调用传入的隐式参数，和作用域链是两套机制。箭头函数没有自己的 this，沿词法作用域捕获外层 this，相当于把 this 词法化。eval 和 with 会破坏词法作用域，所以严格模式禁用。

---

---

<a id="FB-01-CO-A-019"></a>
### FB-01-CO-A-019：执行上下文、词法环境和变量环境分别是什么？它们如何解释提升和 TDZ？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：执行上下文、词法环境、变量环境、TDZ、变量提升
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请从规范层面解释执行上下文（Execution Context）、词法环境（Lexical Environment）和变量环境（Variable Environment）的概念，并用它们解释 `var` 提升、函数提升和 `let`/`const` 的 TDZ。

**参考答案**：

**执行上下文（EC）**：代码求值时创建的"运行环境"对象，包含词法环境（LexicalEnvironment）、变量环境（VariableEnvironment）、`this` 绑定等。每进入一个函数/脚本/模块/`eval`，就压入一个 EC 到**执行上下文栈**，栈顶是当前运行的上下文。

**环境记录（Environment Record）**：每个"环境"内部用来存标识符→绑定映射的结构，外加一个指向外层环境的 `outer` 引用（作用域链就是这条 `outer` 链）。一个 EC 里同时存在两份环境：

- **变量环境（VariableEnvironment）**：存放 `var` 声明和函数声明的绑定。
- **词法环境（LexicalEnvironment）**：存放 `let`/`const`/`class`、函数参数、`catch` 参数、块级作用域的绑定。进入块级作用域时会创建新的词法环境替换 EC 的 LexicalEnvironment 指针。

**创建阶段与执行阶段**（以此解释提升）：

1. **创建阶段**：扫描当前作用域。`var` 声明在变量环境中创建绑定并初始化为 `undefined`（这就是 `var` 提升后读到 `undefined`）；函数声明创建绑定并**直接初始化为完整函数对象**（这就是函数声明可提前调用）；`let`/`const` 在词法环境中创建绑定但**不初始化**，标记为 uninitialized。
2. **执行阶段**：逐行执行，遇到赋值语句才给绑定赋值。访问 uninitialized 绑定直接抛 `ReferenceError`——从进入作用域到声明语句执行完这段时间窗口就是 **TDZ（暂时性死区）**。

所以"`let`/`const` 也会提升"更准确的说法是：绑定在创建阶段就已建立，只是处于未初始化状态，TDZ 是"已创建未初始化"的访问保护，而不是"不存在"。

```js
console.log(a); // undefined —— 变量环境中已初始化的 var 绑定
console.log(b); // ReferenceError —— 词法环境中 uninitialized 的 let 绑定
var a = 1;
let b = 2;
```

**评分维度**：
- 三概念关系（35%）：EC 包含两种环境，环境记录 + outer 链
- 创建/执行两阶段（35%）：var 初始化为 undefined、函数完整初始化、let 不初始化
- TDZ 规范解释（20%）：uninitialized 状态与 ReferenceError
- 术语准确性（10%）：不说"let 不提升"这种不精确表述

**常见错误**：
- 断言"let/const 不存在提升"，无法解释 `typeof` 在 TDZ 中抛错而非返回 `'undefined'`。
- 把执行上下文和作用域混为一谈：作用域是静态结构，EC 是运行期对象。
- 认为函数表达式 `var f = function(){}` 也享受"函数声明的完整初始化"。

**延伸追问**：
- 块级作用域的进入/退出在规范上如何操作词法环境指针？（这解释了块内 `let` 不泄漏）
- `catch (e)` 中的 `e` 绑定存放在哪种环境里？

**相关题目**：
- [FB-01-CO-B-002 变量提升与 let/const/var 区别](#FB-01-CO-B-002)
- [FB-01-CO-A-020 闭包的内存模型与 V8 优化](#FB-01-CO-A-020)

**参考资源**：
- [ECMA-262 - Executable Code and Execution Contexts](https://262.ecma-international.org/#sec-executable-code-and-execution-contexts)

**口头回答版**：
> 执行上下文是运行期环境对象，内含变量环境和词法环境：变量环境存 var 和函数声明，词法环境存 let、const、参数等。创建阶段 var 绑定初始化为 undefined、函数声明完整初始化、let 和 const 只创建绑定不初始化；执行阶段才赋值。访问未初始化绑定抛 ReferenceError，这段窗口就是 TDZ。所以准确说法是 let 也建立了绑定只是未初始化，而不是完全不提升。

---

---

<a id="FB-01-CO-A-020"></a>
### FB-01-CO-A-020：闭包在内存中是如何表示的？V8 对闭包有哪些优化？为什么闭包会被认为"容易泄漏"？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：闭包、内存模型、V8、垃圾回收、性能
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请从内存模型的角度解释闭包的实现：闭包捕获的是整个词法环境还是单个变量？V8 对此做了哪些优化？为什么说闭包容易导致内存问题？

**参考答案**：

**规范层面**：函数对象持有一个 `[[Environment]]` 内部槽，指向它**定义时**所处的词法环境（Environment Record）。闭包捕获的是**整个环境记录的引用**，而不是"用到哪几个变量就拷贝哪几个"。同一个词法环境可以被多个闭包共享：

```js
function make() {
  let a = 1, b = 2;
  return [() => a, () => b]; // 两个闭包共享同一个环境记录
}
```

**V8 的实现与优化**：V8 会把"被闭包引用的局部变量"从栈上**提升（context allocation）到堆上的 Context 对象**；未被闭包引用的变量留在栈帧里，函数返回即释放，不增加 GC 压力。此外引擎会分析变量的实际使用情况：如果一个被捕获的变量在闭包里从未被读取，部分实现/版本中可以不保留它；但变量提升、间接 `eval`、调试器（DevTools 打开时）都会让优化变得保守甚至失效。

**为什么被认为"容易泄漏"**：

1. **环境共享的连带保留**：同一作用域中，只要有一个闭包活着，该作用域中所有被捕获到堆上的变量都跟着活着。经典的"一个闭包只用到小变量，却拖着大对象不释放"。
2. **生命周期错配**：闭包被存进长寿命的容器（全局缓存、事件监听、定时器、React 依赖数组漏写的 effect），环境就随之长存。
3. **排查困难**：泄漏路径是 `闭包 → Context → 变量`，在 Heap Snapshot 里表现为 `Context in ...` 节点，不如普通对象引用直观。

**工程建议**：闭包内避免无谓捕获大对象（需要的字段提前解构出来）；长寿命结构里存闭包时评估生命周期；排查时用 Chrome Memory 面板对比快照，按 `Context` / `closure` 过滤对象。

**评分维度**：
- 规范模型（30%）：[[Environment]] 指向环境记录、多闭包共享同一环境
- V8 优化（30%）：context allocation、栈/堆分离、调试器与 eval 的干扰
- 泄漏机理（25%）：环境共享连带保留、生命周期错配
- 排查手段（15%）：Heap Snapshot 中识别 Context

**常见错误**：
- 认为"闭包只捕获它用到的那个变量的值"，说不出环境共享机制。
- 把所有内存增长都归咎于闭包，而忽略定时器、DOM 引用等更常见的来源。
- 认为只要函数不再被调用，其捕获的变量立即释放——释放时机取决于闭包对象本身何时不可达。

**延伸追问**：
- 打开 DevTools 调试时内存占用变高，和闭包优化有什么关系？
- 两个闭包共享环境时，其中一个闭包修改共享变量，另一个能否感知？这对并发/复用有什么坑？

**相关题目**：
- [FB-01-CO-B-003 什么是闭包](#FB-01-CO-B-003)
- [FB-01-CO-P-005 常见内存泄漏场景与排查](#FB-01-CO-P-005)
- [FB-01-CA-B-009 闭包是否共享同一个变量](#FB-01-CA-B-009)

**参考资源**：
- [V8 Blog - Optimizing closures](https://v8.dev/blog)
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 规范上函数持有 [[Environment]] 指向定义时的词法环境记录，闭包捕获的是整个环境的引用，同一环境的多个闭包共享它。V8 会把被闭包引用的变量提升到堆上的 Context 对象，未引用的留在栈上；调试器打开或存在间接 eval 时优化会变保守。闭包被认为容易泄漏是因为环境共享导致连带保留——一个闭包活着，整份环境都活着，加上被存进全局缓存、定时器等长寿命容器。排查用 Heap Snapshot 过滤 Context。

---

---

<a id="FB-01-CO-A-021"></a>
### FB-01-CO-A-021：什么是硬绑定和软绑定？多次 `bind` 的结果是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：this、bind、硬绑定、软绑定、显式绑定
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释硬绑定（hard binding）和软绑定（soft binding）的概念，说明 `fn.bind(a).bind(b)` 的结果，以及 bind 绑定后的函数被 `new` 调用时 this 指向什么。

**参考答案**：

**硬绑定**：`bind` 一旦指定了 `this`，之后无论如何调用（`call`/`apply`/再 `bind`），`this` 都不再改变（`new` 除外）：

```js
function f() { return this.x; }
const bound = f.bind({ x: 1 });
bound();                    // 1
bound.call({ x: 2 });       // 1 —— call 无法改向
const rebound = bound.bind({ x: 3 });
rebound();                  // 1 —— 再次 bind 无效，以第一次为准
```

原理：`bind` 返回的是一个**外来函数对象（bound function exotic object）**，它内部记录了 `[[BoundThis]]`，每次调用都以此调用原函数；对内层函数而言，外层的 `call` 只是改变了"绑定壳"的 this，壳在转发时仍用第一次记录的值。多次 bind 时**第一次 bind 的 this 生效**，但各次 bind 的**参数会按顺序叠加**（柯里化效果保留）。

**`new` 的例外**：绑定函数被 `new` 调用时忽略 `[[BoundThis]]`，`this` 指向新创建的实例（new 绑定优先级高于显式绑定）：

```js
const BoundFoo = f.bind({ x: 1 });
new BoundFoo(); // this 是新实例，不是 { x: 1 }
```

**软绑定**：希望提供"默认 this"，但当调用方显式给出 this 时仍尊重调用方——用于库中给回调提供兜底上下文：

```js
Function.prototype.softBind = function(defaultThis) {
  const fn = this;
  return function(...args) {
    const realThis =
      (!this || this === globalThis) ? defaultThis : this;
    return fn.apply(realThis, args);
  };
};

const g = f.softBind({ x: 9 });
g();                  // 9 —— 默认 this 兜底
g.call({ x: 2 });     // 2 —— 调用方显式 this 生效
```

应用场景：硬绑定用于回调防丢失（事件、定时器）；软绑定适合"提供默认上下文但允许覆盖"的 API 设计。

**评分维度**：
- 硬绑定行为（35%）：多次 bind 以第一次为准、参数叠加
- new 优先级（25%）：绑定函数 new 调用时 this 是实例
- 软绑定实现（25%）：能写出或描述 default 兜底 + 尊重显式 this
- 应用场景（15%）：何时用硬绑定、何时用软绑定

**常见错误**：
- 认为 `bind` 可以被后续的 `call`/`bind` 覆盖。
- 不知道绑定函数被 `new` 时会忽略绑定的 this，或反过来认为 new 也无效。
- 实现 softBind 时用 `this === undefined` 判断，漏掉非严格模式下 this 被装箱成全局对象的情况。

**延伸追问**：
- 绑定函数有没有 `prototype`？`BoundFoo.prototype` 和 `Foo.prototype` 是什么关系？
- `bind` 预置参数和闭包存参数两种柯里化方式在可读性和调试上有什么差别？

**相关题目**：
- [FB-01-CO-B-028 call、apply、bind 的区别](#FB-01-CO-B-028)
- [FB-01-CD-A-001 手写 call、apply、bind](#FB-01-CD-A-001)
- [FB-01-CA-A-005 this 绑定优先级综合](#FB-01-CA-A-005)

**参考资源**：
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> bind 是硬绑定：一旦指定 this，之后的 call、apply、再次 bind 都无法改变，多次 bind 以第一次为准但参数会叠加；唯一例外是 new 调用，此时 this 指向新实例。软绑定是提供默认 this 但尊重调用方显式指定的模式，实现时判断 this 是否为空或全局对象来决定用默认值还是调用方的值。硬绑定用于事件回调防丢失，软绑定用于需要兜底上下文的库 API。

---

---

<a id="FB-01-CO-A-022"></a>
### FB-01-CO-A-022：`Object.create(null)` 和 `{}` 有什么区别？什么时候应该用空原型对象？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Object.create、原型链、空原型对象、字典对象
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 `Object.create(null)` 创建的对象与普通对象字面量 `{}` 的区别，并说明什么场景下应该用空原型对象。

**参考答案**：

**区别**：`{}` 的 `__proto__` 是 `Object.prototype`，自带 `hasOwnProperty`、`toString`、`constructor` 等继承属性；`Object.create(null)` 的原型是 `null`，是一个**纯净字典**，没有任何继承属性：

```js
const a = {};
const b = Object.create(null);

'toString' in a;        // true（继承自 Object.prototype）
'toString' in b;        // false
a.hasOwnProperty('x');  // 有这个方法
b.hasOwnProperty;       // undefined —— 想用得显式借调
Object.getPrototypeOf(b); // null
```

**为什么需要空原型对象**：

1. **key 不受原型属性干扰**：用对象当字典存任意字符串 key（尤其是用户输入）时，`'constructor'`、`'toString'`、`'__proto__'` 这类 key 在普通对象上会"预先存在"或触发原型链上的属性，导致 `'toString' in dict` 恒为 true 的误判，甚至覆盖出问题。空原型对象上任何 key 都是干净的。
2. **避免 `hasOwnProperty` 被覆盖**：普通对象若被写入 `hasOwnProperty` 属性，调用 `obj.hasOwnProperty(...)` 会报错；稳妥写法一直是 `Object.prototype.hasOwnProperty.call(obj, key)`，空原型对象从根上免除这类问题。
3. **`__proto__` 赋值陷阱**：`obj['__proto__'] = value` 在普通对象上会触发原型 setter 修改原型而不是添加自有属性；空原型对象上它是普通自有属性。

**代价与注意**：

- 失去 `toString`/`valueOf`，字符串拼接、日志输出会得到异常或 `'[object Object]'` 的退化表现，需要自己处理序列化。
- 引擎对 `Object.create(null)` 的对象会使用字典模式存储，极端高频读写下性能特性与有隐藏类的普通对象不同（通常不影响业务决策）。
- 现代替代：`new Map()` 在"任意 key 字典"场景通常是更语义化的选择，但空原型对象在需要属性访问语法、JSON 序列化时更顺手。

典型使用场景：词频统计/索引表、以用户输入为 key 的缓存、防止原型污染的合并目标对象。

**评分维度**：
- 核心区别（35%）：原型为 null、无继承属性
- 应用场景（30%）：任意 key 字典、用户输入 key、原型污染防护
- 陷阱与代价（20%）：hasOwnProperty 借调、__proto__ 赋值、序列化退化
- 与 Map 对比（15%）：知道何时 Map 更合适

**常见错误**：
- 认为 `Object.create(null)` 与 `{}` 仅写法不同，不知道原型差异。
- 在空原型对象上直接调用 `obj.hasOwnProperty()` 导致 TypeError。
- 对普通对象做 `obj['__proto__'] = data` 期望添加自有属性，实际改了原型。

**延伸追问**：
- `Object.create(null)` 的对象能被 `JSON.stringify` 序列化吗？`for...in` 遍历结果如何？
- 防止"原型链污染"时，空原型对象和 `Object.freeze(Object.prototype)` 各适合什么层面？

**相关题目**：
- [FB-01-CO-B-010 什么是原型和原型链](#FB-01-CO-B-010)
- [FB-01-SC-B-004 原型污染的排查与根治](#FB-01-SC-B-004)

**参考资源**：
- [MDN - Object.create](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create)

**口头回答版**：
> 普通对象字面量的原型是 Object.prototype，自带 hasOwnProperty、toString 等继承属性；Object.create(null) 原型为 null，是纯净字典。适合以任意字符串、特别是用户输入作为 key 的场景：toString、constructor 不会预先存在，__proto__ 赋值是普通属性而不是触发原型 setter，还能避免 hasOwnProperty 被覆盖。代价是失去继承方法、序列化要自理；语义化的任意 key 字典也可以考虑 Map。

---

---

<a id="FB-01-CO-A-023"></a>
### FB-01-CO-A-023：`instanceof` 的原理是什么？如何手写实现？`Symbol.hasInstance` 有什么作用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：instanceof、原型链、Symbol.hasInstance、继承
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 `instanceof` 的底层判定逻辑，手写一个等价实现，并说明 `Symbol.hasInstance` 的作用与使用场景。

**参考答案**：

**原理**：`obj instanceof Ctor` 检查 `Ctor.prototype` 是否存在于 `obj` 的原型链上。注意它只看右侧的 **`prototype` 属性**，与构造函数本身是否参与创建该对象无关：

```js
function myInstanceof(obj, ctor) {
  if (typeof ctor !== 'function') {
    throw new TypeError('Right-hand side of instanceof is not callable');
  }
  // 原生 instanceof 对左侧原始值/null 直接返回 false，不会抛错
  if (obj === null || (typeof obj !== 'object' && typeof obj !== 'function')) {
    return false;
  }
  let proto = Object.getPrototypeOf(obj);
  const target = ctor.prototype;
  while (proto !== null) {
    if (proto === target) return true;
    proto = Object.getPrototypeOf(proto);
  }
  return false;
}
```

关键推论：

- 修改 `Ctor.prototype` 指向新对象后，旧实例的 `instanceof` 变为 `false`（原型链上的旧 prototype 不再是新 prototype）。
- `[] instanceof Object` 为 `true`，因为原型链 `[] → Array.prototype → Object.prototype`。
- 跨 realm（iframe / Node `vm`）的两个 `Array` 是不同函数对象，`iframeArr instanceof Array` 为 `false`，所以库代码用 `Array.isArray`。

**`Symbol.hasInstance`**：构造函数上的静态方法钩子，`instanceof` 求值时若右侧定义了该方法则**优先调用它**，可自定义判定逻辑：

```js
class EvenNumber {
  static [Symbol.hasInstance](value) {
    return typeof value === 'number' && value % 2 === 0;
  }
}
4 instanceof EvenNumber;   // true
5 instanceof EvenNumber;   // false
```

使用场景：让"类型检查"按能力/特征而非血缘判定（类似鸭子类型）；兼容层中把旧类实例也识别为新类实例；框架内部的实例识别（如某些库用 `Symbol.hasInstance` 识别自己的包装对象）。

注意：`Function.prototype[Symbol.hasInstance]` 是默认实现且不可写；`Symbol.hasInstance` 方法应返回布尔值，滥用会破坏 `instanceof` 的直觉语义，仅限库作者谨慎使用。

**评分维度**：
- 判定逻辑（30%）：原型链上查找右侧 prototype
- 手写实现（30%）：循环 getPrototypeOf 到 null，边界处理
- 边界认知（20%）：prototype 被改写、跨 realm 失效
- Symbol.hasInstance（20%）：优先调用、自定义判定、举例合理

**常见错误**：
- 认为 `instanceof` 检查的是"是否由该构造函数 new 出来"（实际只看原型链）。
- 手写实现用 `obj.__proto__` 逐级向上而不用 `Object.getPrototypeOf`，遇到 `Object.create(null)` 直接 TypeError。
- 循环终止条件写成 `while (proto)` 但忘记 `Object.prototype.__proto__` 为 `null`，或对右侧非函数不做防御。

**延伸追问**：
- `Function instanceof Object` 和 `Object instanceof Function` 各是什么结果？为什么？
- 如何设计一个"接口检查"工具，让 `obj instanceof Interface` 表示 obj 实现了某组方法？

**相关题目**：
- [FB-01-CO-B-020 typeof 与 instanceof 的区别与局限](#FB-01-CO-B-020)
- [FB-01-CO-A-010 原型链与 __proto__/prototype/constructor 的关系](#FB-01-CO-A-010)

**参考资源**：
- [MDN - instanceof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof)
- [MDN - Symbol.hasInstance](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/hasInstance)

**口头回答版**：
> instanceof 检查右侧构造函数的 prototype 是否在左侧对象的原型链上，与是否由它 new 出来无关；手写实现就是循环 Object.getPrototypeOf 直到 null。因此改写构造函数的 prototype 后旧实例判定变 false，跨 iframe 也会失效，库代码用 Array.isArray。Symbol.hasInstance 是右侧的静态钩子，定义后 instanceof 优先调用它，可以按能力特征做鸭子类型式的自定义判定。

---

---

<a id="FB-01-CA-A-005"></a>
### FB-01-CA-A-005：下面代码的输出是什么？（this 四种绑定的优先级综合）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：this、绑定优先级、bind、new、箭头函数
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
'use strict';

function foo() { console.log(this.a); }

const obj1 = { a: 1, foo };
const obj2 = { a: 2 };

obj1.foo();
obj1.foo.call(obj2);

const bound = foo.bind(obj1);
bound.call(obj2);

const BoundFoo = foo.bind(obj1);
const inst = new BoundFoo();
console.log(inst.a);
console.log(inst instanceof Object);

const obj3 = {
  a: 3,
  makeArrow() {
    return () => console.log(this.a);
  }
};
const arrow = obj3.makeArrow();
arrow.call(obj2);
```

请逐行说出输出结果，并说明每行体现了哪条绑定规则及优先级。

**参考答案**：

```
1
2
1
undefined
undefined
true
3
```

逐行分析（绑定优先级：**new > 显式 bind > 显式 call/apply > 隐式 > 默认**；箭头函数独立于此体系）：

1. `obj1.foo()`：隐式绑定，`this` 为 `obj1`，输出 `1`。
2. `obj1.foo.call(obj2)`：显式 `call` 优先级高于隐式绑定，`this` 为 `obj2`，输出 `2`。
3. `bound.call(obj2)`：`bind` 是硬绑定，之后的 `call` 无法改向，`this` 仍是 `obj1`，输出 `1`。
4. `new BoundFoo()`：`new` 绑定优先级**高于** bind 的硬绑定，`this` 是新创建的实例；注意构造函数体本身执行了 `console.log(this.a)`，实例上没有 `a`，输出 `undefined`——这是容易漏数的一行。
5. `console.log(inst.a)`：实例自身没有 `a`，原型链上也没有，同样输出 `undefined`。
6. `inst instanceof Object`：`BoundFoo.prototype` 转发到 `foo.prototype`，实例沿原型链可达 `Object.prototype`，为 `true`。
7. `arrow.call(obj2)`：箭头函数没有自己的 `this`，在 `makeArrow()` 执行时词法捕获了 `obj3`；`call` 对它完全无效，输出 `3`。

易错点提示：第 4、5 行是"new 覆盖 bind"的经典考点，且 `new` 表达式本身就会打印一行；第 7 行注意箭头函数的 this 在 `makeArrow` **被调用时**由调用点确定（`obj3.makeArrow()` 的 this 是 obj3），而不是在 `return` 语句书写时凭空决定。

**评分维度**：
- 优先级排序（35%）：能完整给出 new > bind > call/apply > 隐式 > 默认
- 各行正确率（35%）：7 行中答对 6 行以上
- 硬绑定与 new 的交互（20%）：能解释第 3、4 行的对照及 new 时构造函数体的打印
- 箭头函数（10%）：知道 call 对箭头函数无效及词法捕获时机

**常见错误**：
- 第 3 行答 `2`，认为后调用的 `call` 能覆盖 `bind`。
- 漏掉 `new BoundFoo()` 时构造函数体自身打印的一行 `undefined`，把输出数成 6 行。
- 第 7 行答 `2`，以为 `call` 可以给箭头函数改向；或认为箭头捕获的是"定义所在的对象字面量"而非外层函数调用的 this。

**延伸追问**：
- `new (foo.bind(obj1))` 得到的实例，它的原型链是什么？`inst instanceof foo` 成立吗？
- 如果把 `makeArrow` 换成箭头函数属性 `makeArrow: () => () => console.log(this.a)`，输出会怎么变？为什么？

**相关题目**：
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)
- [FB-01-CO-A-021 硬绑定与软绑定](#FB-01-CO-A-021)
- [FB-01-CA-B-010 this 的隐式绑定与绑定丢失](#FB-01-CA-B-010)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> 绑定优先级是 new 高于 bind，bind 高于 call 和 apply，再高于隐式绑定和默认绑定。obj1.foo() 输出 1；call(obj2) 显式改向输出 2；bind 后再 call 无效仍输出 1；new 绑定函数时忽略绑定的 this，构造函数体和 inst.a 各打印一行 undefined；箭头函数词法捕获 makeArrow 调用时的 this 即 obj3，call 对它无效，输出 3。

---

---

<a id="FB-01-CA-A-006"></a>
### FB-01-CA-A-006：下面代码的输出是什么？（ES5 寄生组合继承与原型链查找）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：原型链、继承、寄生组合继承、instanceof
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
function Animal(name) {
  this.name = name;
}
Animal.prototype.eat = function() { return this.name + ' eats'; };

function Dog(name, breed) {
  Animal.call(this, name);
  this.breed = breed;
}
Dog.prototype = Object.create(Animal.prototype);
Dog.prototype.constructor = Dog;
Dog.prototype.eat = function() {
  return Animal.prototype.eat.call(this) + ' bones';
};

const d = new Dog('Rex', 'husky');

console.log(d.eat());
console.log(d instanceof Dog);
console.log(d instanceof Animal);
console.log(d.constructor === Dog);
console.log(Object.getPrototypeOf(d) === Dog.prototype);
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype);
console.log(d.hasOwnProperty('eat'));
```

请逐行说出输出结果，并画出这条原型链。

**参考答案**：

```
Rex eats bones
true
true
true
true
true
false
```

原型链结构：

```
d ──__proto__──▶ Dog.prototype ──__proto__──▶ Animal.prototype ──__proto__──▶ Object.prototype ──▶ null
                 (constructor: Dog, eat: 重写版)   (constructor: Animal, eat: 原版)
```

逐行解释：

1. `d.eat()`：实例自身没有 `eat`，沿链在 `Dog.prototype` 找到重写版；其中 `Animal.prototype.eat.call(this)` 显式借用父类方法，`this` 仍为 `d`，拼出 `'Rex eats' + ' bones'`。
2. `d instanceof Dog`：`Dog.prototype` 在 `d` 的原型链上，`true`。
3. `d instanceof Animal`：`Object.create(Animal.prototype)` 把 `Animal.prototype` 接入了链中，`true`——这是寄生组合继承相对"直接 new 父类当原型"的关键正确性。
4. 修正过的 `Dog.prototype.constructor` 指回 `Dog`，`true`（不修正的话会沿链取到 `Animal`）。
5. `new Dog` 时实例的 `__proto__` 被设为 `Dog.prototype`，`true`。
6. 第 3 步建立的原型链接，`true`。
7. `eat` 定义在 `Dog.prototype` 上而非实例自身，`hasOwnProperty` 为 `false`。

**评分维度**：
- 各行正确率（40%）：答对 6 行以上
- 原型链结构（30%）：能画出三级链条并说明 Object.create 的作用
- 重写与 super 调用（20%）：解释 `Animal.prototype.eat.call(this)` 的等价物是 ES6 的 `super.eat()`
- constructor 修正（10%）：知道为什么要手动修正

**常见错误**：
- 第 1 行答 `'Rex eats'`，忽略子类重写方法里对父类方法的拼接调用。
- 认为 `d.hasOwnProperty('eat')` 为 true，混淆"自有属性"与"原型方法"。
- 漏掉 `constructor` 修正这步时，认为 `d.constructor` 是 Dog；或不理解修正前它会取到 Animal。

**延伸追问**：
- 如果把 `Dog.prototype = Object.create(Animal.prototype)` 改成 `Dog.prototype = new Animal('x')`，有什么问题？（父类构造副作用、实例属性挂在原型上）
- 用 ES6 `class Dog extends Animal` 重写这段代码，Babel 转译后与上面的 ES5 代码有哪些对应关系？

**相关题目**：
- [FB-01-CO-A-006 ES6 class 继承的原理](#FB-01-CO-A-006)
- [FB-01-CO-A-023 instanceof 的原理与手写实现](#FB-01-CO-A-023)
- [FB-01-CA-B-011 原型属性遮蔽与属性检查](#FB-01-CA-B-011)

**参考资源**：
- [MDN - 继承与原型链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

**口头回答版**：
> d 的原型链是 d 到 Dog.prototype 到 Animal.prototype 到 Object.prototype。d.eat() 命中子类重写版，内部用 Animal.prototype.eat.call(this) 借父类方法拼出 'Rex eats bones'。instanceof Dog 和 Animal 都为 true，因为 Object.create 把两级原型都接进了链；constructor 修正后指回 Dog；eat 在原型上不在实例上，hasOwnProperty 是 false。

---

---

<a id="FB-01-CA-A-007"></a>
### FB-01-CA-A-007：下面代码的输出是什么？（提升 + 作用域链 + 闭包综合）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：变量提升、作用域链、闭包、var、遮蔽
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
let x = 'global';

function outer() {
  console.log(x);
  if (false) {
    var x = 'inner-var';
  }
  let y = 'outer-y';

  function inner() {
    console.log(y);
    console.log(x);
  }
  return inner;
}

const fn = outer();
fn();
```

请逐行说出输出结果，并解释 `inner` 作为闭包返回后访问 `x`、`y` 的完整查找路径。

**参考答案**：

```
undefined
outer-y
undefined
```

执行过程：

1. **调用 `outer()`**：`var x` 声明在整个 `outer` 函数作用域提升（`var` 无视 `if` 块），遮蔽外层的 `let x`。所以第一个 `console.log(x)` 读的是 `outer` 内已提升但未赋值的 `x`，输出 `undefined`——注意**不是** `'global'`。
2. `if (false)` 不执行，`x` 保持 `undefined`。`let y` 初始化为 `'outer-y'`。
3. `outer` 返回 `inner`。由于 `inner` 引用了 `outer` 的词法环境（`x`、`y`），该环境不会随 `outer` 返回而销毁——闭包形成。
4. **调用 `fn()`**：`inner` 沿定义处的作用域链查找：
   - `y`：当前作用域没有，取外层 `outer` 环境的 `y` → `'outer-y'`。
   - `x`：先在 `outer` 环境命中那个提升后未赋值的 `var x` → `undefined`。查找在 `outer` 层即停止，**不会**继续向外找到 `'global'`。

三个考点叠加：① `var` 提升穿透 `if` 块造成遮蔽；② 闭包捕获的是变量引用与词法环境，`outer` 返回后环境仍存活；③ 作用域链命中即停，内层的 `undefined` 会"挡住"外层的 `'global'`。

变体：若把 `if (false)` 改成 `if (true)`，三行输出变为 `undefined`、`'outer-y'`、`'inner-var'`；若删掉 `var x` 声明，则第 1、3 行都输出 `'global'`。

**评分维度**：
- 正确输出（40%）：三行全对，尤其第 1、3 行的 undefined
- 提升与遮蔽（25%）：解释 var 穿透 if 块提升遮蔽全局 let
- 闭包环境存活（20%）：解释 outer 返回后 inner 仍能访问 y 和 x
- 变体推演（15%）：能推演 if(true) 或删除 var 后的结果

**常见错误**：
- 第 1 行答 `'global'`，忽视 `var x` 在函数作用域的提升遮蔽。
- 第 3 行答 `'global'`，认为 `outer` 执行完后局部 `x` "消失了"，于是沿链找到全局——实际上环境因闭包存活，且局部绑定本来就优先命中。
- 认为 `if (false)` 不执行，块内的 `var x` 就"不存在"，不理解声明提升与赋值分离。

**延伸追问**：
- 如果 `inner` 里第一个语句是 `let x = 'inner-let';`，在它之前加一行 `console.log(x)`，会输出什么？为什么？（TDZ）
- 这段代码里 `y` 和 `x` 在内存中的生命周期分别由什么决定？

**相关题目**：
- [FB-01-CA-B-008 作用域遮蔽与参数提升](#FB-01-CA-B-008)
- [FB-01-CA-B-009 闭包是否共享同一个变量](#FB-01-CA-B-009)
- [FB-01-CO-A-019 执行上下文与词法环境](#FB-01-CO-A-019)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)
- [MDN - 提升](https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting)

**口头回答版**：
> 输出是 undefined、outer-y、undefined。var x 提升到整个 outer 顶部，遮蔽全局的 let x，所以第一行是 undefined 而不是 global；if 不执行所以 x 一直未赋值。inner 被返回形成闭包，outer 的词法环境继续存活；调用时 y 取到 outer-y，x 在 outer 环境命中那个未赋值的 var 绑定，查找命中即停，不会再向外找到 global。

---

---

<a id="FB-01-SC-A-001"></a>
### FB-01-SC-A-001：设计一个带私有状态的购物车模块：闭包、`class #` 私有字段、WeakMap 三种方案如何取舍？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：闭包、私有字段、WeakMap、模块模式、class
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
你需要为电商项目设计一个 `Cart` 模块，要求：商品列表 `items` 对外不可直接读写（防止绕过库存校验直接改数据），对外只暴露 `addItem`、`removeItem`、`getTotal`、`getSnapshot` 四个方法。团队内出现三种实现主张：IIFE 闭包模块、`class` + `#` 私有字段、class + WeakMap 私有。请给出三种实现，并从封装强度、可测试性、可调试性、性能、TypeScript 兼容五个维度做取舍，最后给出你的选型建议。

**参考答案**：

**方案一：IIFE 闭包模块（单例）**

```js
const Cart = (function() {
  let items = []; // 词法环境中的私有状态

  return {
    addItem(item) { items.push(item); },
    removeItem(id) { items = items.filter(i => i.id !== id); },
    getTotal() { return items.reduce((s, i) => s + i.price * i.qty, 0); },
    getSnapshot() { return items.map(i => ({ ...i })); } // 防御性拷贝
  };
})();
```

天然单例；私有性由作用域保证，外部完全无法触达 `items`。若要多实例需改成工厂函数。

**方案二：class + `#` 私有字段**

```js
class Cart {
  #items = [];
  addItem(item) { this.#items.push(item); }
  removeItem(id) { this.#items = this.#items.filter(i => i.id !== id); }
  getTotal() { return this.#items.reduce((s, i) => s + i.price * i.qty, 0); }
  getSnapshot() { return this.#items.map(i => ({ ...i })); }
}
```

语言级硬私有，实例外部、子类都无法访问 `#items`；支持多实例。

**方案三：class + WeakMap 私有**

```js
const _items = new WeakMap();
class Cart {
  constructor() { _items.set(this, []); }
  addItem(item) { _items.get(this).push(item); }
  removeItem(id) { _items.set(this, _items.get(this).filter(i => i.id !== id)); }
  getTotal() { return _items.get(this).reduce((s, i) => s + i.price * i.qty, 0); }
  getSnapshot() { return _items.get(this).map(i => ({ ...i })); }
}
```

WeakMap 以实例为弱键，实例被回收时私有数据随之释放，不泄漏。

**五维对比**：

| 维度 | IIFE 闭包 | class `#` 字段 | class + WeakMap |
|------|-----------|---------------|-----------------|
| 封装强度 | 强（作用域隔离） | 强（语言级，反射也不可及） | 较强（同模块内持有 WeakMap 引用者可访问） |
| 可测试性 | 私有状态无法注入/窥探，只能黑盒断言 | 同左，但可配合依赖注入构造参数 | 测试代码若导入同一 WeakMap 可干预状态（是把双刃剑） |
| 可调试性 | DevTools 里私有状态在 Scope 面板可见（开发便利、生产被混淆后难查） | 控制台直接展开实例看不到 `#items`，需断点进入方法内查看 | 需同时拿到实例和 WeakMap 才能查，最不直观 |
| 性能 | 单例无实例开销 | 每实例一个私有槽，引擎原生支持、开销最小 | 每次方法调用多一次 WeakMap 查找 |
| TS 兼容 | 无类型信息需手写 d.ts | `private`/`#` 都有完整类型支持，最佳 | WeakMap 值类型需手动维护泛型 |

**选型建议**：新业务默认用 **class + `#` 私有字段**（语言原生、多实例、TS 友好、性能最好）；`#` 字段不支持的旧构建链（无 Babel 插件、需跑在很老的浏览器）退到 **IIFE 闭包**；**WeakMap 方案**仅在"必须与 ES5 级 class 语法共存"或历史上需要运行时动态挂私有数据时考虑，新代码不建议主动引入。无论哪种方案，`getSnapshot` 都必须返回防御性拷贝，否则私有性形同虚设。

**评分维度**：
- 三种实现正确性（35%）：代码可运行、私有性各自成立
- 对比维度深度（30%）：五个维度有具体差异而非泛泛而谈
- GC 理解（15%）：说出 WeakMap 弱键随实例回收、`#` 字段的封装等价性
- 选型论证（20%）：结合构建链、TS、实例需求给出明确结论

**常见错误**：
- `getSnapshot` 直接 `return items`，调用方拿到内部数组引用，私有状态被外部随意修改。
- 用 `Symbol('items')` 当私有 key，认为外部不可见——`Object.getOwnPropertySymbols` 可以枚举到，不是真私有。
- 认为 `#` 私有字段可以被子类访问或动态扩展，在继承体系里误用。
- 选 WeakMap 方案时把 `items` 数组直接挂实例上再用 WeakMap 存"备份"，私有性完全失效。

**延伸追问**：
- 如果要求支持"购物车快照恢复"（undo），三种方案分别怎么设计 `restore(snapshot)`？注意恢复时的引用隔离。
- 团队想做"私有状态变更日志"（每次 add/remove 记录 diff），侵入最小应该在哪个层加？

**相关题目**：
- [FB-01-CO-B-026 IIFE 与闭包](#FB-01-CO-B-026)
- [FB-01-CO-A-020 闭包的内存模型与 V8 优化](#FB-01-CO-A-020)
- [FB-01-SC-B-003 引用类型导致的串数据防御](#FB-01-SC-B-003)

**参考资源**：
- [MDN - 私有类字段](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_properties)
- [MDN - WeakMap](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)

**口头回答版**：
> 三种方案：IIFE 闭包把 items 放词法环境，天然单例、作用域级私有；class 加 # 私有字段是语言级硬私有，支持多实例、TS 友好、性能最好；class 加 WeakMap 用实例做弱键存私有数据，实例回收时数据随放。对比上，# 字段封装最强且反射不可及；WeakMap 每次方法调用多一次查找、调试最不直观；闭包在 DevTools Scope 面板可直接查看。选型建议：新代码默认 class 加 # 字段，旧构建链退到 IIFE 闭包，新代码不建议主动引入 WeakMap 方案；无论哪种，getSnapshot 必须返回防御性拷贝。
---

<a id="FB-01-CO-A-024"></a>
### FB-01-CO-A-024：`Promise.resolve(x)` 对不同参数的行为分别是什么？它和 `new Promise(resolve => resolve(x))` 有区别吗？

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
- [FB-01-CO-B-030 Promise 状态不可逆](#FB-01-CO-B-030)
- [FB-01-CO-B-034 await 与非 Promise 值](#FB-01-CO-B-034)

**参考资源**：
- [MDN - Promise.resolve](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/resolve)
- [ECMA-262 - Promise Resolve Functions](https://tc39.es/ecma262/#sec-promise-resolve-functions)

**口头回答版**：
> Promise.resolve 对普通值返回新的 fulfilled Promise；对原生 Promise 实例直接原样返回同一对象；对 thenable 则创建新 Promise 并异步解开它。而 new Promise(resolve => resolve(x)) 永远创建新对象，即使 x 是 Promise。实践中常用 Promise.resolve 归一化"值或 Promise"的输入。

---

---

<a id="FB-01-CO-A-025"></a>
### FB-01-CO-A-025：`await` 的底层机制是什么？为什么说它是 Generator + Promise 的语法糖？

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
- [FB-01-CO-B-034 await 与非 Promise 值](#FB-01-CO-B-034)

**参考资源**：
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)
- [ECMA-262 - AsyncFunctionStart](https://tc39.es/ecma262/#sec-async-functions-abstract-operations-async-function-start)

**口头回答版**：
> async/await 是 Generator 加 Promise 的语法糖：await 相当于把表达式包成 Promise 后 yield，函数挂起；引擎内置自动执行器，等 Promise settle 后用 next 把值送回，reject 时则用 throw 注入，所以 try/catch 能捕获。执行上每次 await 至少产生一次微任务跳转，ES2019 后 V8 把原来的三次跳转优化成了一次。

---

---

<a id="FB-01-CO-A-026"></a>
### FB-01-CO-A-026：为什么 tree-shaking 只对 ES Module 有效，对 CommonJS 无能为力？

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

---

<a id="FB-01-CO-A-027"></a>
### FB-01-CO-A-027：`for await...of` 是什么？异步迭代器和普通迭代器有什么区别？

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
- [FB-01-CO-B-033 Generator 基本用法](#FB-01-CO-B-033)

**参考资源**：
- [MDN - for await...of](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for-await...of)
- [MDN - 迭代协议](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols)

**口头回答版**：
> 异步迭代器实现 Symbol.asyncIterator，next() 返回 Promise 版的 { value, done }。for await...of 每次迭代都串行 await 一次结果，也能兼容普通可迭代对象和 Promise 数组。典型场景是分页拉取和流式数据，比如 Node 流和 fetch 的流式响应都可以直接 for await 逐块处理。

---
---

<a id="FB-01-CA-A-008"></a>
### FB-01-CA-A-008：下面代码的输出是什么？（Generator 的 next 传参与执行顺序）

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
- [FB-01-CO-B-033 Generator 基本用法](#FB-01-CO-B-033)
- [FB-01-CO-P-004 Generator 和 Iterator 的关系](#FB-01-CO-P-004)

**参考资源**：
- [MDN - Generator.prototype.next](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator/next)

**口头回答版**：
> 输出依次是 R1: 1、a = 10、R2: 2、b = 20、R3: { value: 30, done: true }。关键是 next(v) 传入的值会成为上一个 yield 表达式的值：a 拿到 10，b 拿到 20。第一次 next 的传参 100 被丢弃，因为还没有 yield 在等它。最后 return 30，done 为 true。

---

---

<a id="FB-01-CA-A-009"></a>
### FB-01-CA-A-009：下面代码的输出顺序是什么？（async/await + Promise 链 + setTimeout 混合进阶）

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
- [FB-01-CA-B-013 await 让出微任务](#FB-01-CA-B-013)
- [FB-01-CA-A-001 事件循环嵌套进阶](#FB-01-CA-A-001)

**参考资源**：
- [V8 博客 - Faster async functions and promises](https://v8.dev/blog/fast-async)
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

**口头回答版**：
> 输出 1、4、9、5、7、6、8、2、3。同步阶段输出 1、4、9，微任务队列里排着 run 的恢复和 then 链第一环；之后每次 await 恢复和 then 链的每一环都重新排到队尾，所以 5、7、6、8 交错输出；最后宏任务 setTimeout 输出 2，其内部微任务立即输出 3。

---

---

<a id="FB-01-CA-A-010"></a>
### FB-01-CA-A-010：下面代码的输出是什么？（Promise.all 中一个 reject 后，其余任务还会继续吗）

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
- [FB-01-CD-A-016 手写 Promise.allSettled](#FB-01-CD-A-016)

**参考资源**：
- [MDN - Promise.all](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)

**口头回答版**：
> 输出顺序是 p2 reject、all fail: fail、p1 done、p3 done。Promise.all 是 fail-fast：p2 在 50ms 失败时 all 立即 reject；但 Promise 没有取消机制，p1、p3 已经在跑，它们的回调会照常执行。想等全部结束收集明细用 allSettled，想真正中止操作要配合 AbortController。

---

---

<a id="FB-01-CA-A-011"></a>
### FB-01-CA-A-011：下面两个模块的输出顺序是什么？（ESM 的静态提升与求值顺序）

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

---

<a id="FB-01-CA-A-012"></a>
### FB-01-CA-A-012：下面代码会发生什么？为什么 `timeout` 永远不输出？（微任务递归饥饿）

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
- [FB-01-CO-B-029 宏任务与微任务的常见成员](#FB-01-CO-B-029)
- [FB-01-SC-A-002 大数据量处理的时间切片方案](#FB-01-SC-A-002)

**参考资源**：
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)
- [HTML 规范 - Event Loop Processing Model](https://html.spec.whatwg.org/multipage/webappapis.html#event-loop-processing-model)

**口头回答版**：
> timeout 永远不输出，页面卡死。因为事件循环每轮要清空微任务队列，而清空期间新入队的微任务也在本轮执行，loop 不断自我注册导致队列永远清不空，事件循环推进不到下一个宏任务。换成 setTimeout 递归就正常：每次回调是独立宏任务，轮与轮之间可以渲染和处理其他任务。所以时间切片必须用宏任务，不能用微任务。

---
---

<a id="FB-01-SC-A-002"></a>
### FB-01-SC-A-002：前端需要对 10 万条数据做批量计算（如格式化、校验）后再渲染，直接 for 循环会卡死页面。如何利用事件循环解决这个问题？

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
- [FB-01-CA-A-012 微任务递归饥饿](#FB-01-CA-A-012)
- [FB-01-CO-B-029 宏任务与微任务的常见成员](#FB-01-CO-B-029)

**参考资源**：
- [MDN - requestIdleCallback](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/requestIdleCallback)
- [web.dev - Optimize long tasks](https://web.dev/articles/optimize-long-tasks)

**口头回答版**：
> 用时间切片：把循环按 chunkSize 拆成多段，每段结束后 setTimeout 让出主线程，浏览器在片间插入渲染和事件处理，页面就不卡了。关键是必须用宏任务分片，微任务分片会因饥饿规则在同一轮全部执行完。chunk 控制在 10 毫秒左右，或者按时间预算动态切片。计算量再大就考虑 rAF 逐帧推进、requestIdleCallback 或 Web Worker。

---

---

<a id="FB-01-SC-A-003"></a>
### FB-01-SC-A-003：搜索联想框中用户快速输入，旧请求的响应比新请求晚返回，导致列表展示了过期结果。如何解决这个接口竞态问题？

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
- [FB-01-SC-B-007 接口超时控制](#FB-01-SC-B-007)

**参考资源**：
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)
- [MDN - fetch](https://developer.mozilla.org/zh-CN/docs/Web/API/fetch)

**口头回答版**：
> 两种方案：一是序号校验，每次发起请求递增一个序号，响应回来时序号不是最新就丢弃，通用但旧请求仍占资源；二是 AbortController，发新请求前 abort 掉旧的，真正断开连接，但要注意 AbortError 不能当错误提示。再叠加 200ms 防抖减少请求量。生产上推荐防抖加 AbortController 的组合。

---
---

<a id="FB-01-CD-A-016"></a>
### FB-01-CD-A-016：手写 `Promise.allSettled`，要求返回结果与原生行为一致。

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
- [FB-01-CA-A-010 Promise.all 的 fail-fast 行为](#FB-01-CA-A-010)

**参考资源**：
- [MDN - Promise.allSettled](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled)
- [ECMA-262 - Promise.allSettled](https://tc39.es/ecma262/#sec-promise.allsettled)

**口头回答版**：
> 核心三点：结果按下标写入保证顺序；用 Promise.resolve 归一化普通值和 thenable；成功失败两个分支都只记录结果，靠计数器判断是否全部 settle，所以永不 reject。空数组直接 resolve 空数组。它和 Promise.all 的本质区别就是 wait-for-all 对 fail-fast。

---

---

<a id="FB-01-CD-A-017"></a>
### FB-01-CD-A-017：手写一个带重试机制的异步函数 `retry`，支持重试次数、间隔和指数退避。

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
- [FB-01-SC-B-007 接口超时控制](#FB-01-SC-B-007)
- [FB-01-CD-B-005 手写 promisify](#FB-01-CD-B-005)

**参考资源**：
- [MDN - Promise](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [AWS 架构博客 - Exponential Backoff And Jitter](https://aws.amazon.com/cn/blogs/architecture/exponential-backoff-and-jitter/)

**口头回答版**：
> 用递归 attempt 加剩余次数实现：Promise.resolve().then(fn) 兼容同步抛错，成功直接 resolve，失败时次数用完就以最后一次错误 reject，否则 setTimeout 延迟后递归，随后把间隔乘以 backoff 实现退避。工程上还要区分可重试错误，并加 jitter 防止惊群。

---

---

<a id="FB-01-CD-A-018"></a>
### FB-01-CD-A-018：用 async/await 实现一个红绿灯循环：红灯亮 3 秒、绿灯亮 2 秒、黄灯亮 1 秒，无限循环切换。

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
- [FB-01-CO-A-025 await 的底层机制](#FB-01-CO-A-025)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)

**口头回答版**：
> 把 sleep 包成返回 Promise 的函数，然后 while 循环套 for...of：每轮打印灯名、await sleep 对应时长。停止方案是每轮检查外部标志位优雅退出，或者封装支持 AbortSignal 的 sleep。两个易错点：不能用 forEach 写异步循环，它不等待；sleep 必须包成 Promise，否则 await 立即返回。

---

---

<a id="FB-01-CD-A-019"></a>
### FB-01-CD-A-019：用 Generator 实现惰性求值的 `range`、`map`、`filter`、`take`，并组合出"前 5 个偶数的平方"。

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
- [FB-01-CO-B-033 Generator 基本用法](#FB-01-CO-B-033)
- [FB-01-CO-P-008 Iterator / Iterable 协议](#FB-01-CO-P-008)

**参考资源**：
- [MDN - 迭代协议](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols)
- [MDN - Generator](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator)

**口头回答版**：
> range、map、filter 都用生成器写成"被取一个才产一个"的惰性管道，take 是消费端，取满 n 个就 break 终止整条链。组合 filter 偶数、map 平方、take 5，得到 [4, 16, 36, 64, 100]。对比数组方法每步物化中间数组，生成器管道零中间数组、可安全处理无限序列；for...of 里 break 还会触发迭代器的 return() 做资源清理。
---

<a id="FB-01-CO-A-028"></a>
### FB-01-CO-A-028：Proxy 能拦截哪些操作？什么是可撤销 Proxy？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Proxy、trap、元编程、ES2015
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请列举 Proxy handler 上常用的 trap 及其对应的操作，并说明 `Proxy.revocable` 的用途和典型场景。

**参考答案**：

**核心要点**：Proxy 通过 handler 上的 trap 拦截对象的**内部方法**（internal methods），共 13 种，覆盖属性读写、枚举、函数调用、构造等几乎所有对象操作；`Proxy.revocable()` 返回 `{ proxy, revoke }`，调用 `revoke()` 后 proxy 的所有操作（除自身被回收）都抛 TypeError。

**常用 trap 对照**：

| trap | 拦截的操作 | 触发示例 |
|------|-----------|----------|
| `get` | 读取属性 | `p.a`、`p[a]`、`Reflect.get` |
| `set` | 写入属性 | `p.a = 1` |
| `has` | `in` 运算符 | `'a' in p` |
| `deleteProperty` | 删除属性 | `delete p.a` |
| `ownKeys` | 枚举键 | `Object.keys(p)`、`for...in`、展开、JSON.stringify |
| `getOwnPropertyDescriptor` | 属性描述符 | `Object.getOwnPropertyDescriptor`、keys 的可枚举过滤 |
| `defineProperty` | 定义属性 | `Object.defineProperty`、赋值触发的定义 |
| `getPrototypeOf` / `setPrototypeOf` | 原型读写 | `Object.getPrototypeOf(p)` |
| `apply` | 函数调用 | `p()`（target 必须是函数） |
| `construct` | new 调用 | `new p()`（target 必须是构造函数） |
| `preventExtensions` / `isExtensible` | 扩展性 | `Object.preventExtensions(p)` |

**关键约束（不变量）**：trap 不能违反目标对象的不变量，否则抛 TypeError。例如 target 上存在不可配置（`configurable: false`）的自有属性时，`get` 对该属性不能返回与真实值不同的值；`ownKeys` 必须包含 target 的所有不可配置键；target 不可扩展时 `ownKeys` 不能多报键。这保证 Proxy 无法伪造"冻结对象被修改"这类底层事实。

**可撤销 Proxy**：

```js
const { proxy, revoke } = Proxy.revocable({ secret: 42 }, {});
console.log(proxy.secret); // 42
revoke();
proxy.secret;              // TypeError: Cannot perform 'get' on a proxy that has been revoked
```

典型场景：

1. **能力授予与回收**：把对象能力交给不可信代码（插件、第三方脚本、沙箱），会话结束或权限回收时 `revoke()`，对方持有的引用立即全部失效，无需追踪它把引用传给了谁。
2. **临时视图**：给某段逻辑暴露对象的只读/受限视图，用完即撤销，防止视图被缓存后长期持有。

**评分维度**：
- trap 广度（35%）：能列出 6 个以上 trap 并对应操作
- 不变量理解（30%）：知道 trap 不能伪造不可配置属性等约束
- revocable 场景（35%）：能说出能力回收模型及插件/沙箱场景

**常见错误**：
- 以为 `delete p.a`、`'a' in p` 也走 `get`/`set` trap（分别走 `deleteProperty` 和 `has`）。
- 在 trap 里随意伪造返回，撞上不可配置属性不变量抛 TypeError 后不知道原因。
- 以为 `revoke()` 后 `typeof proxy` 或 `proxy instanceof X` 还可用（除极少数操作外全部抛错，包括 `typeof` 不抛但属性访问全抛——准确说 revoked 后任何 trap 转发都抛 TypeError）。
- 认为 Proxy 能拦截局部变量读写或基本类型操作（只能拦截对象/函数的内部方法）。

**延伸追问**：
- Proxy 的 trap 与"原型链上再包一层 Proxy"叠加时，查找顺序是怎样的？
- 为什么 Vue3 的响应式要在 get 里做依赖收集而不是 set？（可引出 track/trigger）

**相关题目**：
- [FB-01-CA-B-020 Proxy 的 get 拦截与默认值](#FB-01-CA-B-020)
- [FB-01-CO-A-003 `Object.defineProperty` 和 `Proxy` 的区别](#FB-01-CO-A-003)
- [FB-01-CA-A-016 Proxy.revocable 撤销后的行为](#FB-01-CA-A-016)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)
- [MDN - Proxy.revocable](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/revocable)

**口头回答版**：
> Proxy 的 handler 有 13 个 trap，对应对象的内部方法：读写 get/set、`in` 走 has、删除走 deleteProperty、枚举走 ownKeys、还有原型、apply、construct 等。两个重点：一是 trap 不能违反不变量，比如 target 上有不可配置属性时 get 不能返回假值，否则抛 TypeError；二是 `Proxy.revocable` 返回 proxy 和 revoke，revoke 后所有操作抛错，典型用在能力授予场景——把受限视图交给插件或第三方代码，用完一键回收，不用管引用被传到哪。

---

---

<a id="FB-01-CO-A-029"></a>
### FB-01-CO-A-029：Reflect 的方法与 `Object` 同名方法有何差异？`receiver` 参数有什么用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Reflect、Proxy、receiver、元编程
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Reflect API 与 `Object` 上同名方法（如 `defineProperty`、`getOwnPropertyDescriptor`）的行为差异，并解释 `Reflect.get(target, key, receiver)` 中 `receiver` 参数的作用。

**参考答案**：

**核心要点**：Reflect 把对象的内部方法改造成**返回布尔/值的纯函数式 API**，失败返回 `false` 而不是抛异常，且语义与 Proxy trap 一一对应；`receiver` 决定 getter/`this` 绑定到哪个对象。

**与 Object 同名方法的差异**：

| 操作 | Object 版本 | Reflect 版本 |
|------|------------|--------------|
| 定义属性失败 | `Object.defineProperty` 抛 TypeError | `Reflect.defineProperty` 返回 `false` |
| 删除属性 | `delete obj.a` 语法级操作，严格模式外静默失败 | `Reflect.deleteProperty(obj, 'a')` 返回布尔 |
| 属性存在 | `'a' in obj` 语法 | `Reflect.has(obj, 'a')` 函数式 |
| 取原型 | `Object.getPrototypeOf(1)` 会装箱为 Number 对象 | `Reflect.getPrototypeOf(1)` 直接抛 TypeError（更严格） |
| 阻止扩展 | ES5 中 `Object.preventExtensions(1)` 抛错，ES2015 起返回原值 | `Reflect.preventExtensions(1)` 抛 TypeError |

设计上 Reflect 是"内部方法的镜像"：每个 Proxy trap 都有一个同名 Reflect 方法，trap 的默认行为就是调用对应 Reflect 方法转发到 target，这让 `new Proxy(obj, {})` 等价于透传。

**receiver 的作用**：

```js
const target = {
  _x: 1,
  get x() { return this._x; }
};

Reflect.get(target, 'x');              // 1，this = target
Reflect.get(target, 'x', { _x: 99 });  // 99，getter 里的 this 指向 receiver
```

在 Proxy trap 里正确转发必须带上 receiver：

```js
const p = new Proxy(target, {
  get(t, key, receiver) {
    return Reflect.get(t, key, receiver); // 保持 this 指向"发起访问的对象"
  }
});
```

如果写成 `Reflect.get(t, key)`（等价于 receiver = target），当子类实例或继承者通过原型链访问代理时，getter 里的 `this` 会错误地指向 target 而不是实际调用方，导致私有字段/依赖收集错位（Vue3 响应式里 `Reflect.get(target, key, receiver)` 正是为此）。

**评分维度**：
- 差异掌握（40%）：能说出布尔返回替代抛异常、函数式 API 两类差异
- receiver 理解（40%）：能说明 receiver 决定 getter 的 this，及 Proxy 转发必须透传
- 设计认知（20%）：知道 Reflect 与 trap 一一对应的镜像关系

**常见错误**：
- 在 Proxy trap 里写 `return target[key]`，不知道它等价于丢失 receiver 的 Reflect.get，getter 场景会埋 this 指向 bug。
- 以为 `Reflect.defineProperty` 失败也抛异常，没有检查返回的布尔值。
- 混淆 `Object.getOwnPropertyDescriptor` 与 `Reflect.getOwnPropertyDescriptor` 对原始值参数的不同处理。

**延伸追问**：
- `Reflect.ownKeys` 与 `Object.keys` 返回有何不同？（前者含不可枚举与 Symbol 键）
- 为什么 Proxy trap 的默认转发不用 `Object.*` 而用 `Reflect.*`？

**相关题目**：
- [FB-01-CO-P-006 为什么 Proxy 通常要和 Reflect 一起使用](#FB-01-CO-P-006)
- [FB-01-CA-A-013 Proxy + Reflect 的 receiver 与 getter 中的 this](#FB-01-CA-A-013)

**参考资源**：
- [MDN - Reflect](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Reflect)
- [MDN - Reflect.get](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Reflect/get)

**口头回答版**：
> Reflect 和 Object 同名方法两类差异：一是错误模型，Object.defineProperty 失败抛异常，Reflect.defineProperty 返回 false，更适合在 trap 里组合判断；二是 API 形态，Reflect 把 `in`、`delete` 这些语法操作变成函数，且每个方法都和 Proxy trap 一一镜像。receiver 参数决定 getter 里 this 指向谁——Proxy 转发时必须写 `Reflect.get(t, key, receiver)`，否则继承链上访问时 getter 的 this 会错绑到 target，Vue3 响应式就是这么做的。

---

---

<a id="FB-01-CO-A-030"></a>
### FB-01-CO-A-030：TC39 标准装饰器和 TypeScript 实验装饰器有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、02 TypeScript
**标签**：装饰器、decorator、TC39、TypeScript
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
JavaScript 装饰器（decorators）已进入 ES 标准，而 TypeScript 的 `experimentalDecorators` 是另一套旧设计。请对比两者在语法、能力、求值时机上的差异，并说明现有代码（如 NestJS）的兼容性处境。

**参考答案**：

**核心要点**：TS 实验装饰器（legacy，2015 年第一版提案）与 TC39 标准装饰器（2022-03 版提案，已成 ES 标准）是**两套不兼容的规范**：签名不同、能力不同、求值顺序不同。

**差异对比**：

1. **装饰器签名**：
   - legacy：方法装饰器收 `(target, propertyKey, descriptor)`，可直接改写 `descriptor.value`；类装饰器收 `(constructor)`；还有参数装饰器 `(target, key, index)`。
   - 标准：收 `(value, context)`，`context` 含 `kind`（'class'/'method'/'getter'/'setter'/'field'/'accessor'）、`name`、`static`、`private`、`addInitializer`；方法装饰器返回**新函数**替换原实现。

```ts
// 标准装饰器：包装原方法
function log(value, context) {
  if (context.kind !== 'method') return value;
  return function (...args) {
    console.log(`call ${String(context.name)}`);
    return value.apply(this, args);
  };
}

class Svc {
  @log
  run() {}
}
```

2. **能力差异**：
   - legacy 支持**参数装饰器**（NestJS 的 `@Body()`、`@Param()` 依赖它）；标准版**没有**参数装饰器，方法参数元数据需另寻方案。
   - 标准版新增 `accessor` 关键字（自动访问器，`@observable accessor x` 是 MobX 风格的官方形态）和 `context.addInitializer`，支持字段/访问器装饰。
   - legacy 的属性装饰器 `(target, key)` **拿不到 descriptor**（实例属性没有 descriptor 传入），标准版字段装饰器可返回初始化函数改写初始值。
3. **求值顺序**：legacy 按"实例成员（声明序）→ 静态成员 → 参数装饰器 → 类装饰器"应用；标准版在类定义求值时，装饰器表达式按声明序求值，然后按"静态元素 → 实例元素 → 类"的顺序应用，`addInitializer` 注册的静态初始化器在类定义后、实例初始化器在每个实例构造时运行。
4. **私有成员**：标准版通过 `context.name`/`access` 有限支持 `#` 私有成员的装饰，legacy 完全不支持。
5. **兼容处境**：TS 默认（不加 `experimentalDecorators`）按标准语义编译；开启该开关走 legacy 且两者**不能在同一文件混用**。NestJS、Angular（旧版）、TypeORM 等重度依赖参数装饰器与 legacy 元数据（`emitDecoratorMetadata` + reflect-metadata），生态迁移是渐进的——`emitDecoratorMetadata` 的反射类型能力标准版没有等价物。

**评分维度**：
- 签名差异（35%）：能写出两套签名并说明 value/context 模型
- 能力与顺序（35%）：知道参数装饰器缺失、accessor/addInitializer、求值顺序差异
- 生态认知（30%）：了解 NestJS/reflect-metadata 的依赖与迁移现状

**常见错误**：
- 以为 TS 装饰器就是"即将成为标准的那个提案"，升级 TS 5 后直接把 legacy 代码当标准编译。
- 在同一项目里混用两套写法，抱怨 `descriptor` 为 undefined（标准版没有 descriptor 参数）。
- 认为标准装饰器也有参数装饰器，给方法参数加 `@` 后发现不生效。
- 以为 `emitDecoratorMetadata` 在标准装饰器下照样工作（它绑定 legacy 语义）。

**延伸追问**：
- 标准装饰器里如何实现 legacy 的"方法耗时统计"？写出完整代码。
- `context.addInitializer` 和直接包装构造函数有什么区别？

**相关题目**：
- [FB-01-CA-A-017 TypeScript 实验装饰器的求值顺序](#FB-01-CA-A-017)
- [FB-01-CO-A-006 ES6 class 继承的原理](#FB-01-CO-A-006)

**参考资源**：
- [TypeScript 官方文档 - Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)
- [TC39 - proposal-decorators](https://github.com/tc39/proposal-decorators)

**口头回答版**：
> 这是两套不兼容的规范。TS 实验装饰器是 2015 年旧提案：方法装饰器收 target/key/descriptor，直接改 descriptor，还有参数装饰器，NestJS 的 @Body 就靠它。TC39 标准装饰器收 value 和 context，通过返回新函数包装，context 里有 kind、name、addInitializer，支持 accessor 自动访问器，但没有参数装饰器，emitDecoratorMetadata 那套反射元数据也没有等价物。求值顺序也不同，legacy 是实例成员、静态成员、类；标准是静态元素、实例元素、类。TS 5 起默认按标准编译，开 experimentalDecorators 走 legacy，两者不能混用，NestJS 这类生态还在渐进迁移。

---

---

<a id="FB-01-CO-A-031"></a>
### FB-01-CO-A-031：除了 NumberFormat，Intl 家族还有哪些 API？各自解决什么问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、33 国际化
**标签**：Intl、i18n、Segmenter、Collator、PluralRules
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍 Intl 命名空间下除 `NumberFormat`、`DateTimeFormat` 之外的主要 API（至少 4 个），说明各自解决的问题并给出简短示例。

**参考答案**：

**核心要点**：Intl 是一整套本地化服务，覆盖排序、分段、复数、列表、相对时间、区域名称、时长等场景。

**主要 API**：

1. **`Intl.Collator`** —— 本地化排序与比较：

```js
const zh = new Intl.Collator('zh-Hans-CN-u-co-zhuyin'); // 注音/拼音序
['北京', '上海', '广州'].sort(new Intl.Collator('zh-Hans-CN-u-co-pinyin').compare);
// 按拼音：北京(bei) < 广州(guang) < 上海(shang)
new Intl.Collator('de', { sensitivity: 'base' }).compare('ä', 'a'); // 0（忽略变音符）
```

   解决 `Array.sort()` 默认按 UTF-16 码元排序对非拉丁语言无意义的问题。

2. **`Intl.Segmenter`** —— 按字素/词/句分段：

```js
const seg = new Intl.Segmenter('zh', { granularity: 'word' });
[...seg.segment('我爱前端')].map(s => s.segment); // ['我', '爱', '前端']（按词典分词）
const g = new Intl.Segmenter('en', { granularity: 'grapheme' });
[...g.segment('👨‍👩‍👧')].length; // 1（emoji 家庭组合算一个"用户感知字符"）
```

   解决 `str.length` 对代理对/ZWJ 序列失真、中文无空格无法分词的问题。

3. **`Intl.PluralRules`** —— 复数规则：

```js
new Intl.PluralRules('en').select(1);  // 'one'
new Intl.PluralRules('ar').select(0);  // 'zero'（阿拉伯语有 6 种复数类别）
```

   i18n 框架（如 i18next、FormatJS）按它选择消息模板，避免代码里写 `count === 1 ? 'item' : 'items'`。

4. **`Intl.RelativeTimeFormat`** —— 相对时间：

```js
const rtf = new Intl.RelativeTimeFormat('zh-CN', { numeric: 'auto' });
rtf.format(-1, 'day'); // "昨天"；numeric: 'always' 时 "1天前"
```

5. **`Intl.ListFormat`** —— 列表连接：

```js
new Intl.ListFormat('zh-CN', { type: 'conjunction' }).format(['甲', '乙', '丙']); // "甲、乙和丙"
new Intl.ListFormat('en', { type: 'disjunction' }).format(['A', 'B', 'C']);       // "A, B, or C"
```

6. **`Intl.DisplayNames`** —— 区域/语言/币种的标准译名：

```js
new Intl.DisplayNames('zh-CN', { type: 'region' }).of('US');   // "美国"
new Intl.DisplayNames('zh-CN', { type: 'language' }).of('ja'); // "日语"
```

   做语言切换器、地区下拉框不用自己维护翻译表。

7. **`Intl.DurationFormat`**（较新）：`new Intl.DurationFormat('zh-CN', { style: 'short' }).format({ hours: 1, minutes: 46 })` → `"1小时 46分钟"`。

**评分维度**：
- API 广度（40%）：能介绍 4 个以上且用途描述正确
- 问题理解（35%）：能说出排序码元失真、emoji 长度、复数类别等动机
- 示例质量（25%）：示例可运行且体现 locale 差异

**常见错误**：
- 用 `str.length` 做输入框字数限制，emoji（`👨‍👩‍👧`.length === 8）被算成多个字符。
- 中文列表直接用 `arr.join('、')`，最后两项之间缺"和"，英文场景也没有 Oxford comma 规则。
- 复数文案在代码里写死单复数两分支，俄语/阿拉伯语等多类别语言直接翻车。
- 用 `String.prototype.localeCompare` 不传 locale 和选项，排序结果随运行环境漂移。

**延伸追问**：
- 实现一个"剩余字数提示"的输入框，如何用 Segmenter 正确计数？性能上注意什么？
- `Intl.Segmenter` 的 `word` 粒度在中文上是怎么工作的？（词典/模型分词，非简单 Unicode 规则）

**相关题目**：
- [FB-01-CO-B-039 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-039)
- [FB-01-CA-A-015 Intl.RelativeTimeFormat 与 Intl.ListFormat 的输出](#FB-01-CA-A-015)

**参考资源**：
- [MDN - Intl](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [MDN - Intl.Segmenter](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter)

**口头回答版**：
> Intl 是一整套本地化服务。重点记六个：Collator 做本地化排序，解决 sort 按码元排对中文无意义的问题；Segmenter 按字素/词/句分段，emoji 家庭组合算一个字符、中文能按词典分词，做字数统计必用；PluralRules 给出各语言的复数类别，i18n 框架靠它选文案；RelativeTimeFormat 输出"昨天/3天前"；ListFormat 按本地习惯连接列表"甲、乙和丙"；DisplayNames 给语言、地区的标准译名，语言切换器不用自己维护翻译表。共同思路是：这些规则都来自 CLDR，手写实现不了，一律交给 Intl。

---

---

<a id="FB-01-CO-A-032"></a>
### FB-01-CO-A-032：正则的 `u`/`v`/`s` 标志和后行断言分别解决了什么问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：正则表达式、Unicode、后行断言、dotAll、v标志
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请分别说明正则表达式中 `s`（dotAll）、`u`（Unicode）、`v`（Unicode sets）标志和 `(?<=...)` 后行断言解决的问题，并给出示例。

**参考答案**：

**核心要点**：四者分别解决"`.` 不匹配换行""码元 vs 码点""字符集合运算""向前文要上下文"四类问题。

1. **`s` 标志（dotAll，ES2018）**：让 `.` 匹配包括 `\n` 在内的任意字符。此前要表达"任意字符含换行"只能写 `[\s\S]` 这种变通写法。

```js
/a.b/s.test('a\nb'); // true；不带 s 为 false
```

2. **`u` 标志（Unicode，ES2015）**：把模式与目标都按 **Unicode 码点**处理，并启用 `\p{...}` 属性转义、更严格的转义语法检查。

```js
/^.$/u.test('😀');            // true（😀 是一个码点）
/^.$/.test('😀');             // false（不加 u 时按两个 UTF-16 码元处理）
'π = 3'.match(/\p{Script=Greek}/u); // 匹配 'π'
'abc'.match(/\p{Letter}+/u);  // 任意语言的字母都能匹配
```

3. **`v` 标志（Unicode sets，ES2024）**：`u` 的超集，字符类支持**集合运算**（差集 `--`、交集 `&&`）和**字符串属性**（`\p{...}` 可匹配多码点序列，如 RGI emoji）。

```js
// 交集：既是希腊字母又是小写
/[\p{Script=Greek}&&\p{Lowercase}]/v.test('π'); // true
// 差集：字母但排除 ASCII
/[\p{Letter}--[a-zA-Z]]/v.test('é'); // true
// 字符串属性：完整匹配单个 emoji（含 ZWJ 组合）
/^\p{RGI_Emoji}$/v.test('👨‍👩‍👧'); // true
```

4. **后行断言（lookbehind，ES2018）**：`(?<=x)y` 匹配前面是 `x` 的 `y`，`(?<!x)y` 匹配前面**不是** `x` 的 `y`；断言本身零宽、不进匹配结果。

```js
'价格 $19.99 和 ¥99'.match(/(?<=\$)[\d.]+/); // '19.99'（只取美元金额，¥ 的不要）
/(?<!%)100/.test('折扣 100 分');             // true
/(?<!%)100/.test('进度 100%完成');            // false（前面是数字不算，看紧贴的前一个字符）
```

**注意事项**：后行断言在旧 Safari（< 16.4）不支持，构建产物若含后行断言，babel 无法转换（正则语义转不了），只能运行时降级或改写模式；`u` 开启后一些宽松转义（如 `\d` 没问题，但 `\ ` 这类无意义转义）会变成语法错误。

**评分维度**：
- 标志语义（40%）：四个特性各自解决的问题说明正确
- 示例正确（30%）：示例可运行、边界正确
- 兼容认知（30%）：知道后行断言的 Safari 兼容问题与 u 的严格转义

**常见错误**：
- 以为 `.` 加 `g` 就能匹配多行文本，忘了换行需要 `s` 或 `[\s\S]`。
- 在字符类里写 `[\p{Letter}]` 却忘记加 `u` 标志，`\p` 被当作字面 `p`。
- 以为 `(?<=¥|＄)` 这种不定长后行在所有引擎都合法（JS 允许变长后行，但 .NET/Java 不允许，跨语言移植会踩坑）。
- 用 `v` 标志的集合运算语法但目标环境只支持 `u`（v 是 ES2024，老环境直接 SyntaxError）。

**延伸追问**：
- `u` 标志下 `\d`、`\w` 的匹配范围会变吗？（不会，仍是 ASCII；只有 `\p`、`.`、`i` 的大小写折叠等受 Unicode 化影响）
- 如何用后行断言 + 命名组解析 `"user=admin; role=editor"` 这样的键值串？

**相关题目**：
- [FB-01-CO-B-041 正则命名捕获组](#FB-01-CO-B-041)
- [FB-01-CA-A-014 命名捕获组 + 后行断言的匹配结果](#FB-01-CA-A-014)

**参考资源**：
- [MDN - Unicode 字符类转义](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape)
- [MDN - 后行断言](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion)
- [V8 博客 - RegExp v flag](https://v8.dev/features/regexp-v-flag)

**口头回答版**：
> 四个特性各解决一类问题：`s` 让点号能匹配换行，不用再写 `[\s\S]`；`u` 按 Unicode 码点处理并启用 `\p{属性}`，emoji 算一个字符、能匹配任意语言字母；`v` 是 ES2024 的超集，字符类支持交集差集运算，还能用 `\p{RGI_Emoji}` 匹配完整的 ZWJ emoji 序列；后行断言 `(?<=...)` 做零宽的前文约束，比如只取美元符号后面的金额。工程上注意两点：后行断言要 Safari 16.4+，babel 转不了正则语义只能改写模式；`u` 开启后转义检查更严格。

---

---

<a id="FB-01-CO-A-033"></a>
### FB-01-CO-A-033：Temporal 的核心类型体系是怎样的？`Instant`、`ZonedDateTime`、`PlainDateTime` 如何选型和互转？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Temporal、日期时间、时区、ES提案
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请梳理 Temporal API 的核心类型（`Instant`、`ZonedDateTime`、`PlainDateTime`、`PlainDate`、`PlainTime`、`Duration`），说明它们各自的语义、典型选型场景，以及相互转换的规则。

**参考答案**：

**核心要点**：Temporal 把"时间线上的点"与"挂钟日历上的格子"分成两条类型线：**带时区语义的**（`Instant`、`ZonedDateTime`）和**纯本地语义的**（`Plain*` 系列），转换必须显式给出时区。

**类型语义**：

| 类型 | 语义 | 类比 | 典型场景 |
|------|------|------|----------|
| `Instant` | 时间线上的绝对点（纳秒精度，UTC） | 时间戳 | 日志时间、存储/传输、排序 |
| `ZonedDateTime` | 绝对点 + IANA 时区 + 日历 | 带时区的完整时刻 | 跨时区会议、航班、夏令时计算 |
| `PlainDateTime` | 无地点的"挂钟时间" | 墙上时钟 + 日历 | 闹钟"每天 8:00"、表单输入的本地时间 |
| `PlainDate` / `PlainTime` | 只有日期 / 只有时间 | 生日、营业时间 | 生日、节假日、开店时间 |
| `Duration` | 时长（年月日时分秒混合单位） | 差值 | "提前 3 天提醒"、算术运算 |
| `PlainYearMonth` / `PlainMonthDay` | 无日/无年的部分日期 | 账单月、周年 | 信用卡有效期、周年纪念 |

**选型经验**：存数据库/接口传输用 `Instant`（或 epoch）；展示和时区相关计算用 `ZonedDateTime`；与时区无关的业务概念（生日、固定闹钟）用 `Plain*`，**不要**把生日存成 UTC 时间戳再格式化——跨时区会跑偏一天。

**转换规则**：

```js
// Instant ↔ ZonedDateTime：必须给时区
const inst = Temporal.Instant.from('2025-06-01T12:00:00Z');
const zdt = inst.toZonedDateTimeISO('America/New_York');
zdt.hour; // 8（夏令时 UTC-4）
zdt.toInstant().equals(inst); // true

// ZonedDateTime → Plain*：丢弃时区信息
const plain = zdt.toPlainDate(); // 2025-06-01（纽约当地日期）

// Plain → ZonedDateTime：必须补时区，且要处理夏令时歧义
Temporal.PlainDateTime.from('2025-11-02T01:30:00')
  .toZonedDateTime('America/New_York', { disambiguation: 'compatible' });
// 美国冬令时回拨当天 01:30 出现两次，disambiguation 决定取哪一次
```

**算术**：`zdt.add({ days: 1 })` 是**日历语义**（明天同一挂钟时刻，跨夏令时时长可能是 23/25 小时）；`instant.add({ hours: 24 })` 是**精确时长语义**。`until`/`since` 算差值，`roundingMode`、`largestUnit` 控制取舍。

**落地现状**：Temporal 已是 TC39 Stage 3，2025 年起 Firefox 139+ 默认启用，其他引擎陆续实现中；生产环境用 `@js-temporal/polyfill`，API 面与最终标准一致，包体积注意按需引入。

**评分维度**：
- 类型语义（40%）：能区分绝对时间线与挂钟时间两条线
- 转换规则（35%）：知道转换必须显式给时区、夏令时歧义处理
- 工程选型（25%）：存储/展示/业务概念的选型与 polyfill 落地认知

**常见错误**：
- 把生日、周年这类 Plain 概念存成 UTC 时间戳，美西用户看到生日提前/延后一天。
- 对 `ZonedDateTime` 做 `add({ hours: 24 })` 当"加一天"，跨夏令时时刻得到错误的挂钟时间。
- 以为 `PlainDateTime` 能直接比较两个不同时区的事件先后（无地点信息，比较无意义）。
- 在没引 polyfill 的代码里直接用全局 `Temporal`，Chrome 环境 ReferenceError。

**延伸追问**：
- "每月最后一天 23:59 跑批"用 Temporal 怎么表达和计算下一次执行时间？
- 夏令时 spring forward 时不存在的 02:30（如美国 3 月第二个周日），`toZonedDateTime` 会怎么处理？

**相关题目**：
- [FB-01-CO-P-010 Temporal API 解决了 Date 的哪些问题](#FB-01-CO-P-010)
- [FB-01-SC-A-005 设计跨时区日程组件的 Temporal 选型与降级](#FB-01-SC-A-005)

**参考资源**：
- [Temporal 官方文档（tc39/proposal-temporal）](https://tc39.es/proposal-temporal/docs/)
- [MDN - Temporal](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Temporal)

**口头回答版**：
> Temporal 的类型分两条线：绝对时间线——Instant 是纳秒级时间戳，ZonedDateTime 是它加 IANA 时区的完整时刻；挂钟时间——PlainDateTime、PlainDate、PlainTime 是不带地点的日历格子，Duration 是时长。选型口诀：存储传输用 Instant，展示和时区计算用 ZonedDateTime，生日闹钟这类本地概念用 Plain 系列——千万别把生日存成 UTC 时间戳。转换规则：Instant 和 ZonedDateTime 互转必须给时区，Plain 转 ZonedDateTime 要处理夏令时歧义。算术也分两种语义：日历加法和精确时长加法。落地上是 Stage 3，Firefox 139 已默认启用，其他环境用 @js-temporal/polyfill。

---

---

<a id="FB-01-CO-A-034"></a>
### FB-01-CO-A-034：ES2023 的数组不可变方法 `with`/`toSorted`/`toReversed`/`toSpliced` 是什么？为什么需要它们？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：ES2023、数组、不可变性、with、toSorted
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 ES2023 引入的四个数组"拷贝版"方法 `with`、`toSorted`、`toReversed`、`toSpliced`，说明它们与原方法的行为差异和典型使用场景。

**参考答案**：

**核心要点**：这四个方法是 `splice`/`sort`/`reverse` 及下标赋值的**非突变版本**：返回新数组、原数组不变，消除了"操作前先 `[...arr]` 拷一份"的样板代码。

**对照表**：

| 不可变方法（ES2023） | 对应突变操作 | 行为 |
|---------------------|-------------|------|
| `arr.with(i, v)` | `arr[i] = v` | 返回把索引 i 替换为 v 的新数组；支持负索引 |
| `arr.toSorted(cmp)` | `arr.sort(cmp)` | 返回排序后的新数组，原数组不变 |
| `arr.toReversed()` | `arr.reverse()` | 返回逆序新数组 |
| `arr.toSpliced(start, del, ...items)` | `arr.splice(...)` | 返回增删后的新数组 |

```js
const list = [3, 1, 2];
const sorted = list.toSorted((a, b) => a - b); // [1, 2, 3]
list;                                          // [3, 1, 2]（原数组不变）
list.with(-1, 99);                             // [3, 1, 99]

// 旧写法的样板
const sortedOld = [...list].sort((a, b) => a - b);
```

**为什么需要**：

1. **React/Redux 等不可变数据流**要求 state 不被原地修改，`sort()` 直接 mutate 会破坏浅比较（`prev === next` 为 true 导致不渲染）。过去要么手写拷贝、要么引 immer/lodash，现在原生就有。
2. `sort`/`reverse` 原地修改是著名的"看起来纯实际不纯"的 API 陷阱，新方法的 `to*` 命名把"是否突变"显式编码进了名字。
3. `with` 顺带补了下标赋值不支持负索引的短板（与 `at()` 一致）。

**注意事项**：

1. 返回的是**浅拷贝**新数组，元素引用不变，嵌套对象仍共享。
2. `with` 索引越界（`|i| >= length`）抛 RangeError，而 `arr[i] = v` 越界是静默扩容或设置属性——行为不一致要注意。
3. 同样存在于 TypedArray 上。`toSorted` 不传比较函数仍按字符串序（`[10, 9].toSorted()` 为 `[10, 9]`），这个坑和 `sort` 一样。
4. ES2023 还有配套的 `findLast`/`findLastIndex`（从尾部查找）。

**评分维度**：
- 方法对照（40%）：四个方法与突变版的对应关系正确
- 动机理解（35%）：能联系 React 不可变数据流说明为什么需要
- 边界细节（25%）：知道浅拷贝、with 的 RangeError、toSorted 默认字符串序

**常见错误**：
- 在 React state 上直接 `.sort()` 然后 `setState(同一引用)`，界面不更新。
- 以为 `toSorted()` 返回深拷贝，修改新数组的元素对象影响了原数组元素。
- 用 `with(10, v)` 期望自动扩容（实际抛 RangeError）。
- 忘记 `toSorted()` 无参仍按字符串比较，数字数组排序结果错误。

**延伸追问**：
- `structuredClone` + `sort` 和 `toSorted` 在语义和性能上有何差异？
- 为什么委员会选择新增 `to*` 方法而不是让 `sort` 支持 `immutable: true` 选项？

**相关题目**：
- [FB-01-CO-B-037 Array.prototype.at 与负索引](#FB-01-CO-B-037)
- [FB-01-CO-B-008 深拷贝和浅拷贝](#FB-01-CO-B-008)

**参考资源**：
- [MDN - Array.prototype.toSorted](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)
- [MDN - Array.prototype.with](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/with)

**口头回答版**：
> ES2023 给数组加了四个非突变方法：`with` 替换下标、`toSorted`、`toReversed`、`toSpliced`，都是返回新数组、原数组不动，省掉 `[...arr].sort()` 的样板。动机是 React/Redux 的不可变数据流——原地 sort 会让浅比较失效导致不渲染。三个坑：返回的是浅拷贝；`with` 索引越界抛 RangeError 而不是静默扩容；`toSorted` 无参还是按字符串序。同期还有 `findLast`/`findLastIndex`。

---

---

<a id="FB-01-CA-A-013"></a>
### FB-01-CA-A-013：下面代码的输出是什么？（Proxy + Reflect 的 receiver 与 getter 中的 this）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Proxy、Reflect、receiver、this、原型链
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
const target = {
  _x: 1,
  get x() { return this._x; }
};

const p = new Proxy(target, {
  get(t, key) {
    return Reflect.get(t, key); // 注意：没有透传 receiver
  }
});

const child = Object.create(p);
child._x = 2;

console.log(child.x);
console.log(p.x);
```

1. 请说出两行输出并解释原因。
2. 如何让 `child.x` 输出 `2`？

**参考答案**：

**输出**：

```
1
1
```

**解释**：

1. `child` 自身没有 `x`，沿原型链找到代理 `p`，触发 `get` trap。trap 的第三个参数 `receiver` 此时是 `child`（发起访问的对象）。
2. 但 trap 里写的是 `Reflect.get(t, key)`——省略 receiver 时默认 receiver 就是 `target`，于是 `x` 的 getter 中 `this === target`，读到 `target._x === 1`。
3. `p.x` 同理：receiver 本应透传 `p`，但同样丢失，`this` 仍指向 target → 也是 `1`。

**修复**：透传 receiver，让 getter 的 `this` 绑定到真实调用方：

```js
const p2 = new Proxy(target, {
  get(t, key, receiver) {
    return Reflect.get(t, key, receiver);
  }
});
const child2 = Object.create(p2);
child2._x = 2;
child2.x; // 2：getter 中 this === child2
p2.x;     // 1：this === p2，沿原型读到 target._x
```

**延伸理解**：这正是 Vue3 `reactive` 里 `Reflect.get(target, key, receiver)` 的写法——receiver 决定依赖收集挂在哪个代理上，也决定 getter/`this` 访问走不走代理、是否递归触发 track。`return target[key]` 与丢失 receiver 的 `Reflect.get` 等价，是同一种 bug。

**评分维度**：
- 输出正确（35%）：两行都能说对
- 机制解释（40%）：能讲清 receiver 省略时默认等于 target、getter 的 this 绑定链
- 修复方案（25%）：写出 `Reflect.get(t, key, receiver)` 并说明效果

**常见错误**：
- 认为 `child.x` 输出 `2`（以为 getter 的 this 自动是调用方，忽略 receiver 已丢失）。
- 在 trap 里写 `return t[key]` 自认为是"正确透传"，不知道它和省略 receiver 完全等价。
- 把 receiver 误解为"target 的别名"，解释不出它和 `Object.create` 继承的关系。

**延伸追问**：
- 如果 getter 改成方法 `getX() { return this._x; }`，`child.getX()` 的输出和触发几次 trap？（get trap 一次，方法调用时 this 是 child，`_x` 直接命中 child 自身属性，不再进代理）
- Vue3 中为什么 `Reflect.get(target, key, receiver)` 之后还要判断 `isRef`/深响应式？

**相关题目**：
- [FB-01-CO-A-029 Reflect 与 Object 同名方法的差异](#FB-01-CO-A-029)
- [FB-01-CO-P-006 为什么 Proxy 通常要和 Reflect 一起使用](#FB-01-CO-P-006)

**参考资源**：
- [MDN - Reflect.get 的 receiver 参数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Reflect/get)

**口头回答版**：
> 两行都输出 1。child 没有 x，沿原型链触发代理的 get trap，此时 trap 的第三个参数 receiver 其实是 child；但代码里 `Reflect.get(t, key)` 省略了 receiver，默认等于 target，所以 getter 里的 this 绑到 target，读到 `_x` 是 1。修复就是 `Reflect.get(t, key, receiver)` 透传，之后 child.x 是 2、p.x 是 1。要点：`target[key]` 和省略 receiver 的 Reflect.get 等价，都是同一个 bug；Vue3 响应式正是靠透传 receiver 保证依赖收集和 getter this 正确。

---

---

<a id="FB-01-CA-A-014"></a>
### FB-01-CA-A-014：下面代码的匹配结果是什么？（命名捕获组 + 后行断言）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：正则表达式、命名捕获组、后行断言、matchAll
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
const re = /(?<=\$)(?<amount>\d+(?:\.\d{2})?)/;
const str = '总价 $19.99，优惠 ¥100，税费 $5';

const m = str.match(re);
console.log(m[0]);
console.log(m.groups.amount);
console.log(m.index);

const all = [...str.matchAll(new RegExp(re, 'g'))];
console.log(all.map(x => x[0]).join(','));
console.log(all.map(x => x.index).join(','));
```

请逐行说出输出，并解释后行断言与命名组的行为。

**参考答案**：

**输出**：

```
19.99
19.99
4
19.99,5
4,22
```

**解释**：

1. `(?<=\$)` 是零宽后行断言：要求匹配位置**前面**是 `$`，断言本身不进匹配结果。所以 `'¥100'` 中的 `100` 前面是 `¥`，不匹配；`'$5'` 中的 `5` 前面是 `$`，匹配。
2. `str.match(re)`（无 `g`）返回第一个匹配：`m[0]` 为 `'19.99'`，命名组 `m.groups.amount` 为 `'19.99'`，`m.index` 是匹配起点在原串中的位置 `'总价 $'.length === 4`（总、价、空格、$ 共 4 个码元），即 `4`。
3. `matchAll` 需要 `g` 标志，用 `new RegExp(re, 'g')` 克隆加标志：两次匹配 `'19.99'`（index 4）和 `'5'`（index 22，即 `'总价 $19.99，优惠 ¥100，税费 $'.length === 22`）。

（按 UTF-16 码元计，中文逗号、顿号各占 1 个码元：`'总价 $19.99，优惠 ¥100，税费 $'` 共 22 个码元，故 `5` 的 index 为 22。）

**评分维度**：
- 输出正确（50%）：匹配子串、index 正确
- 断言理解（30%）：能说明零宽、不进结果、`¥` 不匹配的原因
- API 细节（20%）：知道 matchAll 需要 g、groups/index 结构

**常见错误**：
- 以为 `m[0]` 是 `'$19.99'`（把后行断言算进了匹配结果）。
- 直接 `str.matchAll(re)`（无 g）抛 TypeError 后不明所以。
- 把 `index` 按"第几个字符"从 1 开始数，或忘记中文逗号也占一个码元位置。
- 写成 `(?<=$)`（未转义），`$` 变成行尾断言导致永远不匹配。

**延伸追问**：
- 如果金额可能带千分位（`$1,299.00`），正则怎么改？（`\d{1,3}(?:,\d{3})*(?:\.\d{2})?`）
- `new RegExp(re, 'g')` 这种加标志克隆在哪些老环境不支持？（ES6 起支持第二参数改 flags）

**相关题目**：
- [FB-01-CO-A-032 u/v/s 标志与后行断言](#FB-01-CO-A-032)
- [FB-01-CO-B-041 正则命名捕获组](#FB-01-CO-B-041)

**参考资源**：
- [MDN - 后行断言](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion)

**口头回答版**：
> 输出是 '19.99'、'19.99'、4，然后 '19.99,5'、'4,22'。后行断言 `(?<=\$)` 是零宽的，只约束前文不进结果，所以匹配子串不含美元符号，¥100 因为前面是 ¥ 被排除。match 无 g 返回首个匹配及 groups、index；matchAll 必须带 g，拿到 19.99 和 5 两次匹配。常见踩坑：以为 m[0] 含 $、matchAll 忘加 g 抛 TypeError、正则里 `$` 忘转义变成行尾断言。

---

---

<a id="FB-01-CA-A-015"></a>
### FB-01-CA-A-015：下面代码的输出是什么？（Intl.RelativeTimeFormat 与 Intl.ListFormat）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、33 国际化
**标签**：Intl、RelativeTimeFormat、ListFormat、i18n
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const rtfAuto = new Intl.RelativeTimeFormat('zh-CN', { numeric: 'auto' });
const rtfAlways = new Intl.RelativeTimeFormat('zh-CN', { numeric: 'always' });

console.log(rtfAuto.format(-1, 'day'));
console.log(rtfAuto.format(2, 'day'));
console.log(rtfAlways.format(-1, 'day'));
console.log(rtfAuto.format(-3, 'hour'));

const list = new Intl.ListFormat('zh-CN', { type: 'conjunction' });
console.log(list.format(['甲', '乙', '丙']));
console.log(list.format(['甲']));
```

请逐行说出输出，并解释 `numeric: 'auto'` 与 `'always'` 的差异。

**参考答案**：

**输出**：

```
昨天
后天
1天前
3小时前
甲、乙和丙
甲
```

**解释**：

1. `rtfAuto.format(-1, 'day')`：`numeric: 'auto'` 允许使用本地化习语——中文里"过去一天"有更自然的说法 → `"昨天"`。
2. `rtfAuto.format(2, 'day')`：同理 → `"后天"`。
3. `rtfAlways.format(-1, 'day')`：`numeric: 'always'` 强制数值表达 → `"1天前"`。
4. `rtfAuto.format(-3, 'hour')`：小时没有习语可用 → `"3小时前"`。
5. `ListFormat` conjunction：中文习惯最后两项之间用"和"，前面用顿号 → `"甲、乙和丙"`；单元素原样返回 `"甲"`（不会出现连接词）。

**要点**：负值=过去，正值=未来；`formatToParts(-1, 'day')` 返回结构化分段，可做"高亮数字部分"这类 UI；这两个 API 的措辞都来自 CLDR，覆盖 200+ locale，手写 `"x天前"` 无法处理阿拉伯语双数、俄语格变化等。

**评分维度**：
- 输出正确（50%）：六行全对，尤其"昨天/后天"与"1天前"的区分
- 选项理解（30%）：能解释 numeric 两档语义
- 认知深度（20%）：知道措辞来自 CLDR 及 formatToParts

**常见错误**：
- 以为 `numeric: 'auto'` 输出 `"1天前"`（不知道它会启用习语）。
- 把正负号方向记反：`format(-1, 'day')` 以为是"明天"（负值是过去）。
- 以为 `ListFormat` 对单元素会输出 `"甲和"` 之类（实际原样返回）。
- 手写相对时间拼接然后机翻，忽视其他语言的语序（如日语"3時間前"数字位置不同）。

**延伸追问**：
- "1 周前"用 auto 在 `week` 单位下中文输出什么？（"上周"）英文呢？（"last week"）
- 用 `formatToParts` 实现"把数字部分加粗"的 React 组件，大致怎么写？

**相关题目**：
- [FB-01-CO-A-031 Intl 家族 API 全景](#FB-01-CO-A-031)
- [FB-01-CO-B-040 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-040)

**参考资源**：
- [MDN - Intl.RelativeTimeFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat)
- [MDN - Intl.ListFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat)

**口头回答版**：
> 六行输出：'昨天'、'后天'、'1天前'、'3小时前'、'甲、乙和丙'、'甲'。核心考点是 `numeric: 'auto'` 会用本地化习语——负一天在中文是"昨天"而不是"1天前"，'always' 才强制数值形式；负值表示过去、正值表示未来。ListFormat 按本地习惯连词，中文是顿号加"和"。这些措辞都来自 CLDR，手写拼接处理不了其他语言的语序和复数，所以相对时间和列表文案应该交给 Intl。

---

---

<a id="FB-01-CA-A-016"></a>
### FB-01-CA-A-016：下面代码会发生什么？（Proxy.revocable 撤销后的行为）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Proxy、revocable、能力安全、元编程
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：

```js
const { proxy, revoke } = Proxy.revocable({ a: 1 }, {
  get(t, key) {
    console.log(`get ${String(key)}`);
    return t[key];
  }
});

console.log(proxy.a);
revoke();

try {
  console.log(proxy.a);
} catch (e) {
  console.log(e.constructor.name, '- read');
}

try {
  'a' in proxy;
} catch (e) {
  console.log(e.constructor.name, '- has');
}
```

请逐行说出输出，并解释 `revoke()` 的语义。

**参考答案**：

**输出**：

```
get a
1
TypeError - read
TypeError - has
```

**解释**：

1. `revoke()` 前：`proxy.a` 正常触发 get trap，打印 `get a`，返回 `1`。
2. `revoke()` 后：proxy 与其 handler/target **彻底解绑**——此后对 proxy 执行**任何**会触发 trap 的操作（get、set、has、ownKeys、apply……）都不再进 handler，直接抛 `TypeError: Cannot perform 'get' on a proxy that has been revoked`。所以读属性抛 TypeError，`in` 也抛 TypeError。
3. 解绑后 target 和 handler 只要没有别的引用就可以被 GC——revocable 的价值正在于"撤销后代理不再持有内部引用"，配合"所有操作立即失败"构成完整的能力回收模型。
4. 典型用途：把受限视图交给不可信代码（插件、沙箱内脚本、第三方 SDK），宿主在会话结束/权限变更时一键 revoke，不必追踪对方把引用传递到了哪里。

**评分维度**：
- 输出正确（45%）：四行全对，知道 trap 不再执行（第二组没有 `get a` 日志）
- 语义理解（35%）：能说出"解绑 + 所有操作抛 TypeError"
- 场景认知（20%）：能举出能力授予/沙箱回收场景

**常见错误**：
- 以为 revoke 后 get trap 还会执行、只是返回 `undefined`（实际根本不进 trap）。
- 以为只有"读"失效，`in`、`Object.keys` 还能用（所有 trap 操作都抛错）。
- 认为 revoke 后通过 `Object.getPrototypeOf(proxy)` 还能找回 target（同样抛 TypeError，拿不到）。
- 忘记保存 `revoke` 函数，或把 proxy 序列化后寄希望于反序列化恢复（不可逆）。

**延伸追问**：
- 如何基于 revocable 实现"只读且可收回"的对象视图？（get 透传、set/defineProperty 返回 false 或抛错 + revoke 句柄由宿主保管）
- revoke 和普通 Proxy 里用 flag 判断"已过期"有什么区别？（revocable 由引擎保证，不依赖 trap 代码无漏洞）

**相关题目**：
- [FB-01-CO-A-028 Proxy 的 trap 与可撤销 Proxy](#FB-01-CO-A-028)
- [FB-01-CA-B-020 Proxy 的 get 拦截与默认值](#FB-01-CA-B-020)

**参考资源**：
- [MDN - Proxy.revocable](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/revocable)

**口头回答版**：
> 输出是 'get a'、1、'TypeError - read'、'TypeError - has'。revoke 的语义是把 proxy 和 handler/target 彻底解绑：之后任何触发 trap 的操作——读、写、in、keys——都不再进 handler，直接抛 TypeError。注意第二组里没有 'get a' 日志，说明 trap 完全没执行。价值在于能力回收：把受限视图交给插件或沙箱代码，宿主一键 revoke 让所有已分发引用立即失效，而且这是引擎层保证，不依赖 trap 写得没漏洞。

---

---

<a id="FB-01-CA-A-017"></a>
### FB-01-CA-A-017：下面装饰器代码的输出顺序是什么？（TypeScript 实验装饰器求值顺序）

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、02 TypeScript
**标签**：装饰器、TypeScript、求值顺序、元编程
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
以下 TypeScript 代码开启了 `experimentalDecorators`（legacy 语义）：

```ts
function classDec(target: any) {
  console.log('class dec');
}
function methodDec(target: any, key: string) {
  console.log('method dec:', key);
}
function propDec(target: any, key: string) {
  console.log('prop dec:', key);
}
function staticDec(target: any, key: string) {
  console.log('static dec:', key);
}

@classDec
class Foo {
  @propDec name: string;
  @methodDec greet() {}
  @staticDec static version = '1.0';
}

console.log('--- new ---');
new Foo();
```

请说出完整的输出顺序，并解释 legacy 装饰器的应用顺序。

**参考答案**：

**输出**：

```
prop dec: name
method dec: greet
static dec: version
class dec
--- new ---
```

**解释**：

legacy（experimentalDecorators）语义下，装饰器在**类定义时**应用，`new Foo()` 不会再触发任何装饰器输出。应用顺序为：

1. **实例成员**：按声明顺序，先 `@propDec name` → `prop dec: name`，再 `@methodDec greet` → `method dec: greet`。
2. **静态成员**：`static dec: version`。
3. **类装饰器最后**：`class dec`——类装饰器收到的是完整构造器，最后执行以便"看到"成员装饰器加工完的类（比如 methodDec 往原型上挂了元数据，classDec 能读到）。

两个易混点：

- 装饰器**表达式**（`@classDec` 右边的标识符/调用）按声明从上到下**求值**，但装饰器**函数的应用**按上述分组顺序。若写成 `@f() @g()`，求值顺序是 f()、g() 自上而下，应用顺序是 g、f 自下而上。
- `new Foo()` 与装饰器无关，成员装饰器操作的是原型/类本身，不是每个实例。

**评分维度**：
- 输出正确（45%）：四行装饰器输出顺序正确且在 '--- new ---' 之前
- 顺序规则（35%）：能说出实例成员→静态成员→类的应用序
- 时机理解（20%）：明确装饰器在类定义时执行，与实例化无关

**常见错误**：
- 以为类装饰器最先执行（实际最后，便于读取成员装饰器加工的产物）。
- 以为每次 `new` 都会重新跑一遍装饰器。
- 混淆"表达式求值顺序"与"装饰器应用顺序"：多重装饰器 `@f @g` 的应用是自下而上。
- 用标准装饰器的顺序套 legacy（标准版是静态元素先于实例元素，且签名/能力不同）。

**延伸追问**：
- 如果 `@methodDec` 用在构造函数上会怎样？（构造器装饰器不存在；类装饰器就是"装饰构造器"的入口）
- 标准（TC39）装饰器下这段代码的输出顺序和签名会有什么不同？

**相关题目**：
- [FB-01-CO-A-030 TC39 标准装饰器与 TS 实验装饰器的区别](#FB-01-CO-A-030)
- [FB-01-CO-A-006 ES6 class 继承的原理](#FB-01-CO-A-006)

**参考资源**：
- [TypeScript 官方文档 - Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)

**口头回答版**：
> 输出是 'prop dec: name'、'method dec: greet'、'static dec: version'、'class dec'，然后是 '--- new ---'。legacy 语义下装饰器在类定义时应用：实例成员按声明序、然后静态成员、类装饰器最后——类装饰器放最后是为了能看到成员装饰器加工完的类。`new` 不会再触发。注意区分两个顺序：装饰器表达式自上而下求值，但应用按分组规则；多重装饰器 `@f @g` 应用时是 g 先 f 后。标准 TC39 装饰器顺序不同，静态元素先于实例元素。

---

---

<a id="FB-01-SC-A-004"></a>
### FB-01-SC-A-004：用 Proxy 设计一个表单状态追踪与校验库，如何拦截嵌套对象的变更？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Proxy、响应式、表单、状态管理、脏检查
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
你要实现一个轻量表单库：状态是深层嵌套对象（`form.user.address.city`），要求：①任意层级字段被修改时自动标记该字段 dirty 并触发对应校验；②能订阅特定路径的变化；③同一对象被多处引用时行为一致。请给出基于 Proxy 的设计。

**参考答案**：

**核心思路**：递归 + 惰性代理——根对象包一层 Proxy，`get` 时把读到的子对象**按需**包装成 Proxy 并缓存，`set` 时沿路径记录 dirty、触发该校验器、通知订阅者。

**关键实现**：

```js
function createFormState(raw, { validators = {}, onChange } = {}) {
  const dirty = new Set();          // 脏路径集合
  const listeners = new Map();      // 路径 -> 回调集合
  const proxyCache = new WeakMap(); // 原对象 -> 其代理（保证同一对象代理唯一）
  const pathMap = new WeakMap();    // 原对象 -> 其路径前缀

  function wrap(target, path) {
    if (target === null || typeof target !== 'object') return target;
    const cached = proxyCache.get(target);
    if (cached) return cached;      // 同一对象多处引用，返回同一个代理

    pathMap.set(target, path);
    const proxy = new Proxy(target, {
      get(t, key, receiver) {
        const value = Reflect.get(t, key, receiver);
        return wrap(value, path ? `${path}.${String(key)}` : String(key)); // 惰性下钻
      },
      set(t, key, value, receiver) {
        const fullPath = path ? `${path}.${String(key)}` : String(key);
        const ok = Reflect.set(t, key, value, receiver);
        if (ok) {
          dirty.add(fullPath);
          validators[fullPath]?.(value);   // 触发该字段校验
          listeners.get(fullPath)?.forEach(fn => fn(value, fullPath));
          onChange?.(fullPath, value);
        }
        return ok; // 必须返回布尔，reflect.set 失败时返回 false 而非抛错
      },
      deleteProperty(t, key) {
        const fullPath = path ? `${path}.${String(key)}` : String(key);
        const ok = Reflect.deleteProperty(t, key);
        if (ok) dirty.add(fullPath);
        return ok;
      }
    });
    proxyCache.set(target, proxy);
    return proxy;
  }

  const state = wrap(raw, '');
  return {
    state,
    isDirty: (p) => dirty.has(p),
    subscribe(p, fn) {
      if (!listeners.has(p)) listeners.set(p, new Set());
      listeners.get(p).add(fn);
      return () => listeners.get(p).delete(fn);
    },
    reset() { dirty.clear(); }
  };
}
```

**设计要点**：

1. **惰性代理**：不在初始化时递归包完整个树（大表单初始化贵、且循环引用会死循环），`get` 时下钻，首次访问才包装。
2. **WeakMap 缓存**：`form.user === form.user` 成立（同一代理），否则每次 get 都新建代理会导致引用比较失效、React 依赖比较抖动；同时满足"同一对象多处引用行为一致"。
3. **路径生成**：下钻时把路径挂在原对象上（`pathMap`），数组路径用下标拼接（`list.0.name`）。
4. **set 必须返回布尔**：严格模式下 trap 返回 falsy 会让赋值抛 TypeError。
5. **局限**：新增子树首次读取才被代理；`Object.keys`/`JSON.stringify` 不经 set，天然没问题；但 `structuredClone(state)` 会克隆出裸对象——对外暴露时要区分"读写走 state，序列化走 toRaw"。

**评分维度**：
- 方案正确性（40%）：惰性代理 + WeakMap 缓存 + set 返回布尔，代码可运行
- 边界处理（30%）：同一对象多处引用、数组路径、delete 拦截
- 工程权衡（30%）：知道惰性 vs 预递归的取舍、toRaw 边界

**常见错误**：
- `get` 里每次 `new Proxy(value)` 不缓存，`state.user === state.user` 为 false，下游 memo 全失效。
- set trap 不返回值或返回 undefined，严格模式下赋值直接抛 TypeError。
- 初始化时递归预包装，遇到循环引用（`form.parent = form`）栈溢出。
- 只对根对象 set 做监听，嵌套 `state.user.name = 'x'` 静默漏掉（没有惰性下钻）。

**延伸追问**：
- 如何支持数组方法（`push`/`splice`）的批量通知，避免每 push 一项都全量校验？
- 与 Vue3 的 `reactive` 相比，这个设计少了什么？（effect 调度、track 依赖收集、浅/深响应式分级）

**相关题目**：
- [FB-01-CD-P-004 实现一个响应式系统（类似 Vue3 的 reactive）](#FB-01-CD-P-004)
- [FB-01-CO-A-028 Proxy 的 trap 与可撤销 Proxy](#FB-01-CO-A-028)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)
- [Vue3 源码 - reactive](https://github.com/vuejs/core/blob/main/packages/reactivity/src/reactive.ts)

**口头回答版**：
> 方案是递归惰性代理：根对象包 Proxy，get 时把子对象按需包装并用 WeakMap 缓存代理，set 时拼接完整路径、标 dirty、跑该字段校验、通知路径订阅者。四个关键点：WeakMap 缓存保证同一对象永远返回同一代理，引用比较不抖动；惰性下钻避免初始化递归爆栈和循环引用死循环；set trap 必须返回布尔否则严格模式赋值抛错；对外要区分读写走代理、序列化用 toRaw 拿原始对象。局限是新增子树首次读取才被代理，数组路径按下标拼。

---

---

<a id="FB-01-SC-A-005"></a>
### FB-01-SC-A-005：设计一个跨时区日程组件，Temporal 未普及时如何选型与降级？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript
**标签**：Temporal、时区、日期时间、polyfill、降级
**出现频率**：低频
**预计回答时长**：10-15 分钟

**题目描述**：
你要做一个面向全球用户的日程组件：用户创建"每周三 10:00 的站会"（按创建者时区），其他时区的成员看到本地时间，且要正确处理夏令时切换。请设计数据模型与渲染方案，并说明在 Temporal 尚未全量落地的浏览器中如何保证可用。

**参考答案**：

**数据模型**（关键决策：区分"绝对时刻"与"规则型重复"）：

1. **单次事件**：存储 `startInstant`（UTC epoch/ISO）+ `timeZone`（IANA，如 `'Asia/Shanghai'`）。Instant 负责排序和换算，timeZone 负责按创建者语境展示。
2. **重复事件**：**不能只存一串 UTC 时间戳**。"每周三 10:00"是挂钟规则——美国夏令时切换后，UTC 时刻要从 02:00 变 03:00，否则会议"漂移"一小时。正确存法：`rule: { freq: 'weekly', byDay: 'WE', time: '10:00' }` + `timeZone: 'America/Los_Angeles'` + 起始日期，展开成具体实例时再按时区规则换算（即用 RRULE 语义 + IANA tz 数据库）。

**渲染与计算**（Temporal 优先，Intl 兜底）：

```js
// 展示：单次事件按观察者时区
function renderTime(epochMs, viewerZone) {
  if (globalThis.Temporal) {
    return Temporal.Instant.fromEpochMilliseconds(epochMs)
      .toZonedDateTimeISO(viewerZone)
      .toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
  }
  // 兜底：Intl.DateTimeFormat 本身支持 timeZone
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium', timeStyle: 'short', timeZone: viewerZone,
  }).format(epochMs);
}

// 重复事件展开：计算"下个周三 10:00"对应的 UTC 时刻
function nextOccurrence(rule, timeZone, afterMs) {
  if (globalThis.Temporal) {
    const now = Temporal.Instant.fromEpochMilliseconds(afterMs).toZonedDateTimeISO(timeZone);
    let candidate = now.toPlainDate().add({ days: 1 });
    // 找到下一个周三，再 toZonedDateTime 处理夏令时歧义（disambiguation）
    while (candidate.dayOfWeek !== 3) candidate = candidate.add({ days: 1 });
    return candidate.toPlainDateTime(rule.time)
      .toZonedDateTime(timeZone, { disambiguation: 'compatible' })
      .toInstant().epochMilliseconds;
  }
  // 兜底：dayjs-timezone / date-fns-tz / Luxon 的 zonedTimeToUtc
  return dateFnsTz.zonedTimeToUtc(nextWednesdayPlain(rule.time), timeZone).getTime();
}
```

**降级策略**：

1. **能力检测**：`typeof Temporal !== 'undefined'` 走原生；否则引 `@js-temporal/polyfill`（功能对齐最终标准，但 gzip 约 20KB+，建议动态 import 按需加载）。
2. **轻量兜底**：若只需"展示 + 简单换算"，`Intl.DateTimeFormat` 的 `timeZone` 选项 + Luxon/date-fns-tz 即可覆盖，不必强行引入 Temporal polyfill。
3. **夏令时边界**：重复事件展开时 02:30 可能不存在（春季拨快）或出现两次（秋季回拨），Temporal 的 `disambiguation: 'compatible'/'reject'` 显式处理；兜底库（date-fns-tz）对不存在时刻的默认行为要单测锁定。
4. **时区数据库版本**：IANA tz 数据随浏览器/Node 版本漂移（如智利、摩洛哥的政策变更），服务端渲染与客户端的 tz 数据可能不一致导致 hydrate 差异，关键场景用 epoch 传值、展示层换算。
5. **输入**：`<input type="datetime-local">` 给的是 PlainDateTime 语义，必须叠加"用户所选时区"才能落成 Instant，切忌直接 `new Date(input.value)` 依赖运行环境时区。

**评分维度**：
- 数据模型（35%）：重复事件存规则 + 时区而非时间戳序列
- 夏令时理解（30%）：知道挂钟规则随夏令时换算、歧义时刻处理
- 降级方案（35%）：Temporal 检测、polyfill/Intl/Luxon 分层兜底合理

**常见错误**：
- 把"每周三 10:00"展开成未来一年的 UTC 时间戳存库，夏令时切换后全表时间漂移。
- `new Date('2025-06-01 10:00')` 隐式用运行环境时区，服务器和浏览器算出不同时刻。
- 以为指定 `timeZone` 就万事大吉，忽视 IANA tz 数据版本在 SSR/CSR 间的差异。
- 全量静态引入 @js-temporal/polyfill，首屏 bundle 暴涨。

**延伸追问**：
- 用户在飞机上（系统时区变化）打开应用，已渲染的日程列表如何响应？（`Intl.DateTimeFormat().resolvedOptions().timeZone` 对比 + 重新渲染，无原生事件，需轮询/visibilitychange 检测）
- 如何设计"会议冲突检测"：两个时区的忙碌时段求交集？（统一转 Instant 区间后做区间运算）

**相关题目**：
- [FB-01-CO-A-033 Temporal 核心类型体系与选型](#FB-01-CO-A-033)
- [FB-01-CO-P-010 Temporal API 解决了 Date 的哪些问题](#FB-01-CO-P-010)

**参考资源**：
- [Temporal 官方文档](https://tc39.es/proposal-temporal/docs/)
- [MDN - Intl.DateTimeFormat timeZone](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

**口头回答版**：
> 核心决策是数据模型分两类：单次事件存 UTC 时间戳加 IANA 时区；重复事件存"规则+时区"——每周三 10 点是挂钟规则，夏令时切换后 UTC 时刻必须重算，存时间戳序列必漂移。渲染层 Temporal 优先：Instant 换算、ZonedDateTime 展示；能力检测缺失时三层兜底——轻需求用 Intl.DateTimeFormat 的 timeZone 选项，复杂换算用 Luxon/date-fns-tz，要完整语义再动态加载 @js-temporal/polyfill。另外注意夏令时不存在/重复时刻的 disambiguation、SSR 与客户端 tz 数据版本差异、datetime-local 输入是 PlainDateTime 语义必须叠加用户时区。

---

---

<a id="FB-01-SC-A-006"></a>
### FB-01-SC-A-006：用户可自定义正则的搜索功能，如何防止 ReDoS 回溯爆炸？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：01 JavaScript、05 安全
**标签**：正则表达式、ReDoS、回溯、安全、Worker
**出现频率**：低频
**预计回答时长**：10-15 分钟

**题目描述**：
产品要求日志分析平台支持"用户输入正则表达式搜索日志"。请评估风险并设计防护方案，重点说明 ReDoS（正则拒绝服务）的成因与多层防御。

**参考答案**：

**风险成因**：JS 正则引擎是**回溯式**（NFA 回溯实现）。嵌套量词（`(a+)+$`、`(a|a)*$`、`(.*)*b`）在匹配失败时会指数级枚举分支——`/^(a+)+$/` 对 30 个 `a` 加一个 `b` 的输入，回溯路径约 2^30 条，单线程的 JS 主线程直接被卡死数分钟；Node 服务端一条恶意正则可以拖垮整个事件循环，这就是 ReDoS（CVE 里大量此类记录，如 moment、validator.js 都中过招）。

**多层防御方案**（纵深防御，单层都不够）：

1. **执行环境隔离**：正则匹配放 **Web Worker / Node worker_threads**，主线程设超时（如 200ms）后 `worker.terminate()` 强杀——这是唯一能真正"中断"卡死正则的手段，因为 JS 正则执行**不可被 AbortController 等协作式取消**。
2. **静态预检**：用户提交正则时先做静态分析（`safe-regex`、`regexp-tree` 遍历 AST 检测嵌套量词、重叠分支），高风险模式直接拒绝并给出改写建议；配合限制模式长度（如 ≤ 200 字符）和输入文本长度。
3. **改用线性引擎**：高风险场景用 RE2（Google 的线性时间正则引擎，无回溯）——Node 有 `re2` 绑定（`npm i re2`，API 与 RegExp 对齐），浏览器可用 WASM 版；代价是不支持后行断言、后向引用等依赖回溯的特性，产品上要明确告知。
4. **服务端配额**：匹配请求排队 + 每用户并发/频率限制，匹配结果做缓存（同一 pattern+文本哈希），防止反复触发。
5. **灰度验证**：对历史正则库跑 fuzz（随机长串 + 恶意尾字符），把执行超 50ms 的模式列入黑名单。

**方案选型建议**：面向普通用户的产品功能 → 静态预检 + Worker 超时 + 长度限制即可；面向安全敏感/多租户平台 → 直接换 RE2，从源头消除回溯复杂度。

**评分维度**：
- 成因理解（35%）：能解释回溯引擎 + 嵌套量词导致指数级复杂度，给出可复现示例
- 防御分层（40%）：Worker 超时强杀、静态预检、RE2 至少三层且知道各层局限
- 工程落地（25%）：知道正则在 JS 中无法协作式取消、RE2 的特性牺牲

**常见错误**：
- 以为 `Promise.race` 或 AbortController 能打断正在执行的正则（同步执行不可中断，只能杀 Worker）。
- 只靠"限制输入文本长度"防 ReDoS——`/^(a+)+$/` 在 30 字符输入上就能卡分钟级。
- 把用户正则直接 `new RegExp(userInput)` 传给后端在主进程跑，一个请求卡死整个 Node 事件循环。
- 引入 RE2 后发现用户的后行断言/后向引用模式全报错，没有提前做语法兼容告知。

**延伸追问**：
- `/^(a|a)*$/` 为什么也危险？它和 `/(a*)*$/` 的爆炸机理有何异同？
- 浏览器端没有 Worker 可用的场景（如扩展内容脚本 CSP 限制），还有什么兜底？（分片文本 + 预检 + 限制长度，或用 setTimeout 切分批量行的匹配）

**相关题目**：
- [FB-01-SC-B-009 用正则对日志敏感信息脱敏](#FB-01-SC-B-009)
- [FB-01-CO-A-032 u/v/s 标志与后行断言](#FB-01-CO-A-032)

**参考资源**：
- [OWASP - Regular expression Denial of Service](https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS)
- [npm - safe-regex](https://www.npmjs.com/package/safe-regex)

**口头回答版**：
> ReDoS 的根源是 JS 回溯式正则引擎：嵌套量词如 `/^(a+)+$/` 匹配失败时按指数级枚举分支，30 个字符就能卡死主线程几分钟，Node 端一条恶意正则拖垮整个事件循环。防御要分层：一是匹配放 Worker，主线程超时后 terminate 强杀——这是唯一能真正中断的手段，JS 正则不可协作式取消；二是提交时用 safe-regex 做静态预检，拒绝嵌套量词模式；三是高安全场景直接换 RE2 线性引擎，代价是不支持后行断言和后向引用；再加上长度限制、频率配额和结果缓存。选型上普通产品前三层够用，多租户平台直接上 RE2。
---

<a id="FB-01-CO-A-035"></a>
### FB-01-CO-A-035：为什么函数式编程强调不可变数据？JavaScript 中有哪些实现不可变的方式？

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

---

<a id="FB-01-CA-A-018"></a>
### FB-01-CA-A-018：下面代码的输出是什么？这段代码在函数式编程视角下有什么问题？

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

---

<a id="FB-01-CO-A-036"></a>
### FB-01-CO-A-036：高阶函数、柯里化和部分应用（Partial Application）有什么区别？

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

---

<a id="FB-01-PE-A-001"></a>
### FB-01-PE-A-001：函数记忆化（Memoize）在什么场景能提升性能？什么场景反而更慢？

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
- [FB-01-CO-A-035 为什么强调不可变数据](#FB-01-CO-A-035)

**参考资源**：
- [MDN - Map](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map)

**口头回答版**：
> memoize 只对纯函数、计算昂贵、调用有重复的场景有效。反例：计算比 key 序列化还便宜、命中率低、缓存无上限导致内存膨胀。实现上我用 Map 做带 LRU 淘汰的缓存，超容量删掉最久未用的键，key 默认 JSON.stringify 但要允许自定义，因为对象参数 stringify 有很多坑。

---

---

<a id="FB-01-CA-A-019"></a>
### FB-01-CA-A-019：下面 Promise 链的输出是什么？`catch` 的位置如何影响链的行为？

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

---

<a id="FB-01-CA-A-020"></a>
### FB-01-CA-A-020：下面自定义错误类的代码输出是什么？`instanceof` 判断链如何工作？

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

---

<a id="FB-01-SC-A-007"></a>
### FB-01-SC-A-007：设计一个文件批量上传功能的错误处理与重试策略。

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
---

<a id="FB-01-CO-A-037"></a>
### FB-01-CO-A-037：标记清除和引用计数两种 GC 算法有什么区别？为什么循环引用是引用计数的死穴？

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

---

<a id="FB-01-CA-A-021"></a>
### FB-01-CA-A-021：找出下面代码中的内存泄漏点，并给出修复方案。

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

---

<a id="FB-01-PE-A-002"></a>
### FB-01-PE-A-002：用 Chrome DevTools 定位内存泄漏的完整操作流程是什么？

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
- [FB-01-CA-A-021 找出代码中的内存泄漏点](#FB-01-CA-A-021)

**参考资源**：
- [Chrome 开发者文档 - Fix memory problems](https://developer.chrome.com/docs/devtools/memory-problems)
- [Chrome 开发者文档 - Record heap snapshots](https://developer.chrome.com/docs/devtools/memory-problems/heap-snapshots)

**口头回答版**：
> 先用 Performance 面板勾 Memory 录一段操作，看 GC 后谷底是否持续抬升来确认泄漏；然后操作前后各拍一个堆快照，用 Comparison 按 Size Delta 排序，随操作次数等比增长的对象就是泄漏源，重点看 Detached HTMLElement；接着用 Retainers 沿引用链找到持有者，必要时用分配时间线直接跳到分配代码行。修复后重拍快照验证 Delta 归零，注意用无痕窗口避免扩展污染。

---

---

<a id="FB-01-SC-A-008"></a>
### FB-01-SC-A-008：设计一个"对象被回收后缓存自动失效"的缩略图缓存。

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

---

<a id="FB-01-CA-A-022"></a>
### FB-01-CA-A-022：下面 `performance.mark` / `measure` 代码的输出是什么？各字段含义是什么？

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
- [FB-01-CO-B-046 performance.now 和 Date.now 的区别](#FB-01-CO-B-046)
- [FB-01-SC-A-009 采集核心交互耗时的方案设计](#FB-01-SC-A-009)

**参考资源**：
- [MDN - performance.mark](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/mark)
- [MDN - performance.measure](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance/measure)

**口头回答版**：
> 输出是 measure、number、number、mark、0。mark 只记录时刻，duration 恒为 0；measure 算两个 mark 的间隔，duration 是毫秒浮点，startTime 等于起点 mark 的时刻。getEntriesByName 返回数组，同名 mark 会累积，所以长期页面测量完要 clearMarks 清理，否则取到历史残留。

---

---

<a id="FB-01-PE-A-003"></a>
### FB-01-PE-A-003：`PerformanceObserver` 相比 `performance.getEntries()` 轮询有什么优势？如何用它采集长任务？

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
- [FB-01-SC-A-009 采集核心交互耗时的方案设计](#FB-01-SC-A-009)
- [FB-01-SD-P-002 如何设计一个高可靠的前端埋点 SDK](#FB-01-SD-P-002)

**参考资源**：
- [MDN - PerformanceObserver](https://developer.mozilla.org/zh-CN/docs/Web/API/PerformanceObserver)
- [web.dev - Long tasks](https://web.dev/articles/long-tasks-devtools)

**口头回答版**：
> getEntries 是拉取，要自己轮询取全量再 diff，时机难把握；PerformanceObserver 是推送，浏览器按增量回调，还支持 buffered 补发注册前的历史条目。采集长任务就是 observe({ type: 'longtask', buffered: true })，回调里记录 startTime 和 duration 上报。50ms 阈值来自 RAIL 模型，主线程被占超过它就会卡顿。注意 Safari 不支持 longtask，要先查 supportedEntryTypes，卸载时 disconnect。

---

---

<a id="FB-01-SC-A-009"></a>
### FB-01-SC-A-009：如何采集"用户点击按钮到界面更新完成"的完整耗时并上报？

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
- [FB-01-PE-A-003 用 PerformanceObserver 采集长任务](#FB-01-PE-A-003)
- [FB-01-CA-A-022 performance.mark / measure 代码分析](#FB-01-CA-A-022)

**参考资源**：
- [web.dev - User Timing API](https://web.dev/articles/usertiming)
- [MDN - navigator.sendBeacon](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon)
- [web.dev - INP](https://web.dev/articles/inp)

**口头回答版**：
> 起点用 click 回调里的 event.timeStamp 打 mark，它和 performance.now 同一时基；终点是最大坑，状态更新不等于绘制完成，要等双重 requestAnimationFrame 后再 measure。上报时附带同窗口的长任务数据做归因，按 1%-5% 采样，服务端算 P95——平均值会掩盖卡顿用户。传输用 sendBeacon，在 pagehide 时冲刷队列防丢数。

---

---

<a id="FB-01-SC-A-010"></a>
### FB-01-SC-A-010：用位掩码设计一个权限系统，并分析它的扩展性边界。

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
- [FB-01-CA-B-025 位运算应用代码的输出](#FB-01-CA-B-025)
- [FB-01-SC-P-002 设计一个前端路由拦截与权限校验系统](#FB-01-SC-P-002)

**参考资源**：
- [MDN - 按位运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators#%E4%BD%8D%E8%BF%90%E7%AE%97%E7%AC%A6)
- [维基百科 - 文件系统权限（rwx 位掩码）](https://zh.wikipedia.org/wiki/%E6%96%87%E4%BB%B6%E7%B3%BB%E7%BB%9F%E6%9D%83%E9%99%90)

**口头回答版**：
> 权限位定义成 1 左移 n，角色就是若干位的或；判断用 (userPerm & need) === need，还能一次查多位；授予用或、回收用与上取反。优势是存一个整数、比较 O(1)，JWT 里很省空间。边界有三：JS 位运算只有 31 位左右可用；表达不了"只能删自己的"这种数据级权限；数字不自解释。权限点多或带数据维度时升级到 资源:动作 字符串权限码加 RBAC。

---
---

<a id="FB-01-CO-A-038"></a>
### FB-01-CO-A-038：`structuredClone` 相比 `JSON.parse(JSON.stringify())` 解决了什么？哪些值仍然不能克隆？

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
- [FB-01-CA-A-023 structuredClone 边界行为代码分析](#FB-01-CA-A-023)
- [FB-01-CD-A-002 手写一个深拷贝函数](#FB-01-CD-A-002)

**参考资源**：
- [MDN - structuredClone](https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone)
- [MDN - 结构化克隆算法](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Structured_clone_algorithm)

**口头回答版**：
> structuredClone 是 HTML 规范结构化克隆算法的 API，postMessage 和 IndexedDB 用的也是它。相比 JSON 方案，它支持循环引用、Date、RegExp、Map、Set、ArrayBuffer、undefined 和 NaN。限制是不能克隆函数、Symbol 值和 DOM 节点，会抛 DataCloneError；而且原型链会丢，类实例克隆出来是普通对象，方法全没了。

---

---

<a id="FB-01-CA-A-023"></a>
### FB-01-CA-A-023：下面 `structuredClone` 代码的输出或行为分别是什么？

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
- [FB-01-CO-A-038 structuredClone 相比 JSON 方案解决了什么](#FB-01-CO-A-038)
- [FB-01-CA-A-024 ArrayBuffer transfer 之后的行为](#FB-01-CA-A-024)

**参考资源**：
- [MDN - structuredClone](https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone)

**口头回答版**：
> 片段一输出 false、true：克隆体是新对象，但内部循环引用指向克隆体自己。片段二 Map、TypeError、Date 全部按类型保留，instanceof 都是 true。片段三直接抛 DataCloneError，因为含有函数，而且结构化克隆是原子的，不会跳过坏属性返回部分结果，要容错得先自己剔除函数。

---

---

<a id="FB-01-CA-A-024"></a>
### FB-01-CA-A-024：ArrayBuffer 被 transfer（转移）之后，原侧的行为是什么？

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
- [FB-01-CO-A-038 structuredClone 相比 JSON 方案解决了什么](#FB-01-CO-A-038)
- [FB-01-SC-A-011 主线程向 Worker 传 200MB 数据的方案](#FB-01-SC-A-011)

**参考资源**：
- [MDN - ArrayBuffer.prototype.transfer](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/ArrayBuffer/transfer)
- [MDN - Transferable objects](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Transferable_objects)

**口头回答版**：
> 输出是 0、true、8、false、false、undefined、TypeError。transfer 是零拷贝移交内存所有权：原 buffer 立刻 detached、长度归零；基于它的视图按索引读是 undefined、写被静默忽略，只有 set 这类方法才抛 TypeError。新 buffer 是另一个对象但接管同一块内存。postMessage 的 transfer 列表就是这个机制，用来避免主线程和 Worker 之间传大数据时的 O(n) 拷贝和双倍内存峰值。

---

---

<a id="FB-01-SC-A-011"></a>
### FB-01-SC-A-011：主线程要把一个 200MB 的 ArrayBuffer 交给 Worker 处理，如何避免传输成为瓶颈？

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
- [FB-01-CA-A-024 ArrayBuffer transfer 之后的行为](#FB-01-CA-A-024)
- [FB-01-CO-A-013 ArrayBuffer、SharedArrayBuffer 和 Atomics 各是什么](#FB-01-CO-A-013)

**参考资源**：
- [MDN - Transferable objects](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Transferable_objects)
- [MDN - SharedArrayBuffer](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/SharedArrayBuffer)

**口头回答版**：
> 默认 postMessage 是结构化克隆，200MB 要完整拷贝一次，时间和内存都不可接受。首选 transfer 零拷贝移交所有权，适合单向流水线，代价是原侧 buffer 立刻失效。如果多个 Worker 要并行消费或反复读写，才用 SharedArrayBuffer 共享同一块内存，但需要 COOP/COEP 跨域隔离，多线程写入必须配 Atomics 同步。本场景是单向流水线，选 transfer。

---

---

<a id="FB-01-PE-A-004"></a>
### FB-01-PE-A-004：把 50 万条数据的排序聚合迁移到 Web Worker，如何评估收益与成本？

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
- [FB-01-CO-B-048 Web Worker 是什么？有哪些通信方式](#FB-01-CO-B-048)
- [FB-01-SC-A-011 主线程向 Worker 传 200MB 数据的方案](#FB-01-SC-A-011)
- [FB-01-PE-A-003 用 PerformanceObserver 采集长任务](#FB-01-PE-A-003)

**参考资源**：
- [MDN - Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)
- [MDN - Transferable objects](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API/Transferable_objects)

**口头回答版**：
> 迁移的收益是解放主线程的响应性，不是计算本身变快。成本主要是数据进出的结构化克隆开销、Worker 启动成本和工程复杂度——50 万条对象拷贝一次可能就抵消收益，所以要让数据以 ArrayBuffer 加 transfer 传输，或者让 Worker 自己从 IndexedDB 拉数据。计算小于 50ms、数据传输大于计算量的任务不该迁。验证方法是迁移前后对比计算总耗时、主线程 longtask 和交互 P95，确认收益为证再全量。
---

<a id="FB-01-CA-A-025"></a>
### FB-01-CA-A-025：下面代码的输出顺序是什么？（then 中返回 Promise 的微任务交错）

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

---

<a id="FB-01-CP-A-002"></a>
### FB-01-CP-A-002：Promise.race 与 Promise.all 混合 setTimeout 时输出什么？为什么？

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
- [FB-01-CA-B-026 Promise.then 链与多个 setTimeout](#FB-01-CA-B-026)

**参考资源**：
- [MDN - Promise.race](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/race)
- [MDN - Promise.all](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/all)

**口头回答版**：
> 输出 race: p2、outer timeout、all: [ 'p1', 'p2' ]。p2 的 0ms 定时器先注册先触发，race 立即以 p2 胜出；外层 setTimeout 注册更晚所以排第二；10ms 后 p1 兑现，all 凑齐两个结果输出，且结果数组按输入顺序 p1、p2 排列。race 不会取消输家，p1 的定时器照常执行，只是结果被忽略。

---

---

<a id="FB-01-CA-A-026"></a>
### FB-01-CA-A-026：下面代码的输出顺序是什么？（async 函数多层嵌套 await）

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

---

<a id="FB-01-CP-A-003"></a>
### FB-01-CP-A-003：微任务里再注册微任务会怎样？这段代码输出什么、如果改成无限递归会发生什么？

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
- [FB-01-CO-B-029 宏任务和微任务的常见成员与 queueMicrotask](#FB-01-CO-B-029)
- [FB-01-CA-B-026 Promise.then 链与多个 setTimeout](#FB-01-CA-B-026)

**参考资源**：
- [HTML 规范 - Event Loops](https://html.spec.whatwg.org/multipage/webappapis.html#event-loops)
- [Jake Archibald - Tasks, microtasks, queues and schedules](https://jakearchibald.com/2015/tasks-microtasks-queues-and-schedules/)

**口头回答版**：
> 输出 sync end、micro 1、micro 2、micro 3、timeout。事件循环在一个宏任务后会把微任务队列清空到底，执行期间新注册的微任务也在本轮继续执行。所以如果无限递归注册微任务，队列永远清不空，宏任务被饿死，页面直接卡死；改成 setTimeout 递归则每轮都是新宏任务，轮与轮之间能处理渲染和其他任务，不会卡死。

---

---

<a id="FB-01-CA-A-027"></a>
### FB-01-CA-A-027：下面代码的输出是什么？（setTimeout 回调里的三种 this 写法）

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
- [FB-01-CA-B-029 方法赋值给变量后 this 丢失](#FB-01-CA-B-029)
- [FB-01-CD-A-001 手写 call、apply、bind](#FB-01-CD-A-001)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> 输出 undefined、100、100。start 由 counter 调用，this 是 counter。第一个回调是普通函数，被定时器独立调用走默认绑定，全局没有 seconds 输出 undefined；第二个是箭头函数，定义时捕获 start 的 this，输出 100；第三个用 bind 硬绑定了 counter，也输出 100。

---

---

<a id="FB-01-CP-A-004"></a>
### FB-01-CP-A-004：链式调用为什么能连起来？链中途把方法摘出来调用会发生什么？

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
- [FB-01-CA-B-029 方法赋值给变量后 this 丢失](#FB-01-CA-B-029)
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> 两次 print 输出 3 和 13。链式能连起来是因为每个方法 return this，下一次调用仍然是对象方法调用。sub 被摘出来后 sub(3) 是独立调用，this 落到全局对象，执行的是给全局造一个 value 并赋成 NaN，calc 完全没被碰，所以后面 calc.print() 还是 13。严格模式下这行会直接抛 TypeError。

---

---

<a id="FB-01-CA-A-028"></a>
### FB-01-CA-A-028：下面代码的输出是什么？（闭包内变量持久化且可变）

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
- [FB-01-CA-B-030 解构出来的两个函数共享同一个闭包](#FB-01-CA-B-030)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)

**口头回答版**：
> 输出 7、10、11、11。makeAdder(5) 生成一个独立环境，x 从 5 开始，add5(2) 变 7、add5(3) 累加到 10；makeAdder(10) 是另一个全新环境，add10(1) 得到 11；再回到 add5，x 在旧环境的 10 基础上加 1，还是 11。闭包抓的是变量引用不是快照，修改会持久化。

---

---

<a id="FB-01-CP-A-005"></a>
### FB-01-CP-A-005：闭包变量与 this 无关——下面代码输出什么，偷走的方法为什么还能工作？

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
- [FB-01-CA-B-029 方法赋值给变量后 this 丢失](#FB-01-CA-B-029)
- [FB-01-CO-A-007 new 操作符在执行时具体做了哪些事](#FB-01-CO-A-007)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)
- [MDN - Private class fields](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_class_fields)

**口头回答版**：
> 输出 2 1 和 2。每次 new Counter 都生成独立的词法环境，c1 的 count 被加两次是 2，c2 是 1。get 函数体里只用闭包变量 count、根本不用 this，所以被偷出来独立调用照样返回 2。代价是每个实例都新建函数对象、不能共享，也没法走原型继承；现在更推荐 class 加 # 私有字段，既私有又能把方法留在原型上。

---

---

<a id="FB-01-CA-A-029"></a>
### FB-01-CA-A-029：下面代码的输出是什么？（Number、parseInt、一元加号的差异）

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
- [FB-01-CA-B-032 `+` 运算符的字符串拼接陷阱](#FB-01-CA-B-032)
- [FB-01-CA-B-034 typeof 判断系列](#FB-01-CA-B-034)

**参考资源**：
- [MDN - Number](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [MDN - parseInt](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/parseInt)

**口头回答版**：
> 输出 0、0、0、NaN、8、12、NaN、0.5。Number 和一元加号是整串转换：空串和空白串变 0，null 变 0，undefined 变 NaN，'12px' 整串不合法就是 NaN；parseInt/parseFloat 是前缀解析，从头上能解多少算多少，所以 '12px' 得 12、'.5px' 得 0.5。前导零在 ES5 之后不再按八进制，parseInt('08') 就是 8。

---

---

<a id="FB-01-CA-A-030"></a>
### FB-01-CA-A-030：下面代码的输出是什么？（算术运算符的隐式转换）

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
- [FB-01-CA-B-032 `+` 运算符的字符串拼接陷阱](#FB-01-CA-B-032)
- [FB-01-CP-A-006 valueOf 与 toString 的转换顺序](#FB-01-CP-A-006)

**参考资源**：
- [MDN - Addition (+)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition)
- [MDN - Subtraction (-)](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Subtraction)

**口头回答版**：
> 输出 2、'53'、2、10、NaN、0、'1,21'、'[object Object]'。规则是：减乘除一律把两边转数字，只有加号在一侧是字符串时才拼接；数组转原始值走 toString，[1] 变 '1'、[1,2] 变 '1,2'。最后 {}+[] 在表达式位置是 '[object Object]'，但在语句开头 {} 会被当成代码块，等价于 +[]，结果是 0。

---

---

<a id="FB-01-CP-A-006"></a>
### FB-01-CP-A-006：valueOf 和 toString 谁先被调用？追踪这段代码的每一次转换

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
- [FB-01-CA-A-030 算术运算符的隐式转换](#FB-01-CA-A-030)
- [FB-01-CA-B-033 `==` 的 falsy 值与引用比较陷阱](#FB-01-CA-B-033)

**参考资源**：
- [MDN - Symbol.toPrimitive](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)
- [MDN - Object.prototype.valueOf](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/valueOf)

**口头回答版**：
> 输出依次是 valueOf called、11、toString called、obj、valueOf called、true、toString called、obj。ToPrimitive 看 hint：加号和双等号是 default，先试 valueOf；模板字符串和 String() 是 string，先试 toString；先调的方法返回原始值就短路。定义 Symbol.toPrimitive 后一个方法接收 hint 参数统一分流，valueOf 和 toString 都不再被自动调用。

---

---

<a id="FB-01-CA-A-031"></a>
### FB-01-CA-A-031：下面代码的输出是什么？（typeof 与暂时性死区）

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
- [FB-01-CA-B-035 var 提升遮蔽外层变量](#FB-01-CA-B-035)

**参考资源**：
- [MDN - let](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/let)
- [MDN - typeof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof)

**口头回答版**：
> 输出 undefined 和 caught: ReferenceError。typeof 对从未声明的变量安全，返回 'undefined'；但 let 声明的 v 在函数入口就进入暂时性死区，console.log(v) 直接抛 ReferenceError 被 catch。思考题里换成 typeof v 一样抛错——typeof 的安全只对未声明变量成立，对 TDZ 变量无效。

---

---

<a id="FB-01-CA-A-032"></a>
### FB-01-CA-A-032：下面代码的输出是什么？（函数声明与函数表达式的提升差异）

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
- [FB-01-CA-A-031 typeof 与暂时性死区](#FB-01-CA-A-031)

**参考资源**：
- [MDN - 函数声明](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function)
- [MDN - 变量提升（Hoisting）](https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting)

**口头回答版**：
> 输出 function、undefined、1、2、3。函数声明 foo 连定义一起提升，所以开头 typeof 就是 function；bar 是函数表达式，只有 var 的名字提升，值还是 undefined。之后 foo() 走声明版本得 1，bar 赋值后调用得 2，最后 var foo 赋值覆盖了函数声明，末次调用得 3。

---

---

<a id="FB-01-CP-A-007"></a>
### FB-01-CP-A-007：改原型、加自有方法、再 delete——追踪五次 sayHi 调用的结果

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
- [FB-01-CA-B-036 原型属性与自有属性的区分](#FB-01-CA-B-036)

**参考资源**：
- [MDN - delete 运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/delete)
- [MDN - 继承与原型链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

**口头回答版**：
> 输出 Hi, Alice、Hello, Alice、Hey, Alice、Hello, Bob、Hello, Alice。实例持有的是原型对象的活引用，改 Person.prototype 上已存在的方法，所有实例立刻用新版；p1.sayHi 赋值是在 p1 上造自有属性，遮蔽原型方法但不影响 p2；delete 只删自有属性，删掉遮蔽后查找重新回到原型，所以 p1 又输出 Hello 版。

---

---

<a id="FB-01-CP-A-008"></a>
### FB-01-CP-A-008：构造函数 return 一个对象会发生什么？new 的返回值规则综合判断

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
- [FB-01-CP-A-007 改原型、遮蔽与 delete](#FB-01-CP-A-007)

**参考资源**：
- [MDN - new 运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/new)

**口头回答版**：
> 输出 undefined 2、1 undefined、false、true。new 的流程是：建对象、链原型、以它为 this 执行构造器、最后看返回值——返回对象就用返回的对象，返回原始值就忽略。Foo 返回了 {b:2}，所以 f 就是那个字面量，this.a 丢在被废弃的临时对象上，f 的原型也不是 Foo.prototype，instanceof 是 false；Bar 返回原始值 100 被忽略，b 是正常实例。这个特性能做防御性构造器和单例，但会让 instanceof 失效，工程规范里一般禁止这么写。
---

<a id="FB-01-CD-A-007"></a>
### FB-01-CD-A-007：手写一个 `Promise.all`，并说明其特点。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
手写一个 `Promise.all`，并说明其特点。。

**参考答案**：

```js
function promiseAll(iterable) {
  return new Promise((resolve, reject) => {
    const arr = Array.from(iterable);
    const result = new Array(arr.length);
    let count = 0;
    if (arr.length === 0) return resolve([]);

    arr.forEach((item, index) => {
      Promise.resolve(item).then(
        value => {
          result[index] = value;
          count++;
          if (count === arr.length) resolve(result);
        },
        reason => reject(reason)
      );
    });
  });
}
```

特点：
- 输入可以是可迭代对象。
- 所有 Promise 都 resolve 才 resolve，结果顺序与输入一致。
- 任一 reject 就 reject。
- 非 Promise 值会包装为 resolved Promise。

**评分维度**：
- 代码正确（50%）。
- 处理空数组（12%）。
- 说明结果顺序和失败短路特性（38%）。

---

**常见错误**：

- 用 `results.push(value)` 收集结果，导致结果顺序等于完成顺序而非输入顺序——正确做法是按下标 `result[index] = value` 存放。
- 忘记处理空数组/空可迭代对象，`count === arr.length` 永远不成立，返回的 Promise 永远 pending。
- 不用 `Promise.resolve(item)` 包装元素，传入普通值（如数字、字符串）时直接调用 `.then` 抛 TypeError。
- 不理解“首个 reject 立即短路”的语义，写成等所有任务都结束后才取第一个错误 reject；或重复调用 `resolve`/`reject` 却说不清为什么不会出错（Promise 已 settled 后再次调用被忽略）。


**口头回答版**：
> （代码示例） 特点： - 输入可以是可迭代对象。 - 所有 Promise 都 resolve 才 resolve，结果顺序与输入一致。 - 任一 reject 就 reject。 - 非 Promise 值会包装为 resolved Promise。

---

<a id="FB-01-CO-A-009"></a>

---

<a id="FB-01-CO-A-009"></a>
### FB-01-CO-A-009：如何理解 `this` 的绑定规则？优先级是怎样的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
如何理解 `this` 的绑定规则？优先级是怎样的。

**参考答案**：

核心结论：`this` 在函数**调用时**确定，而不是定义时。四种绑定规则的优先级从高到低：`new` 绑定 > 显式绑定（`call` / `apply` / `bind`）> 隐式绑定（对象方法调用）> 默认绑定（独立调用）。

四种规则：

1. **默认绑定**：`foo()` 独立调用，非严格模式下指向全局对象，严格模式下为 `undefined`。
2. **隐式绑定**：`obj.foo()` 指向 `obj`；只看调用点**最后一层**对象——`a.b.foo()` 中 `this` 是 `b`；把方法赋值给变量再调用会丢失隐式绑定，退化为默认绑定。
3. **显式绑定**：`foo.call(obj)` 强制指定；`bind` 产生硬绑定，绑定后的函数再被 `call` / `apply` 调用也无法改向。
4. **`new` 绑定**：构造调用时 `this` 指向新创建的实例，优先级最高——即使是被 `bind` 过的函数，`new` 也会让 `this` 指向新实例（但 `bind` 预设的参数仍会传入）。

验证优先级：

```js
function foo() { console.log(this.a); }
const obj = { a: 2, foo };

obj.foo();               // 2 —— 隐式绑定
obj.foo.call({ a: 3 });  // 3 —— 显式绑定优先于隐式绑定

const bound = foo.bind({ a: 4 });
bound.call({ a: 5 });    // 4 —— bind 硬绑定不可再改向
new bound();             // undefined —— new 绑定优先级最高，this 是新实例（实例上没有 a）
```

例外：箭头函数没有自己的 `this`，词法继承外层作用域，不纳入上述优先级；`setTimeout`、事件监听等回调中的 `this` 要看宿主以什么方式调用它。


**评分维度**：
- 四种规则说明清楚（50%）。
- 优先级正确（37%）。
- 提到箭头函数例外（13%）。

---

**常见错误**：

- 说“this 指向函数自身”或“指向定义它的对象”，不理解 `this` 在调用时动态绑定。
- 把隐式绑定看成整条属性链，认为 `a.b.c.foo()` 中 `this` 是 `a`——实际只取最后一个调用对象 `c`。
- 认为 `bind` 后的函数还能被 `call` 改向，或认为 `bind` 优先级高于 `new`——硬绑定高于 `call`/`apply`，但 `new` 高于一切显式绑定。
- 把箭头函数也套进四种绑定规则里分析，忽略它词法继承外层 `this`、不受调用方式影响的特例。


**口头回答版**：
> 四种绑定： 1. 默认绑定：独立调用，非严格模式指向全局，严格模式 undefined。 2. 隐式绑定：通过对象调用，指向该对象。 3. 显式绑定：call/apply/bind。 4. new 绑定：指向新创建的实例。

---

<a id="FB-01-CO-A-010"></a>

---

<a id="FB-01-CO-A-010"></a>
### FB-01-CO-A-010：原型链是什么？`__proto__`、`prototype`、`constructor` 的关系？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
原型链是什么？`__proto__`、`prototype`、`constructor` 的关系。

**参考答案**：

- 每个对象都有 `__proto__`（内部 `[[Prototype]]`），指向其原型对象。
- 构造函数有 `prototype` 属性，指向原型对象；实例的 `__proto__` 指向构造函数的 `prototype`。
- 原型对象有 `constructor` 属性，指回构造函数。
- 查找属性时，先自身，再沿 `__proto__` 向上找，直到 `null`，形成原型链。

```js
function Foo() {}
const f = new Foo();
f.__proto__ === Foo.prototype;
Foo.prototype.constructor === Foo;
Foo.prototype.__proto__ === Object.prototype;
Object.prototype.__proto__ === null;
```

**评分维度**：
- 三个概念区分清楚（50%）。
- 能画图或写关系式（25%）。
- 解释属性查找机制（25%）。

---

**常见错误**：

- 认为所有对象都有 `prototype` 属性——只有函数才有 `prototype`；普通对象（如 `{}`）只有内部 `[[Prototype]]`（通过 `__proto__` / `Object.getPrototypeOf` 访问）。
- 把 `constructor` 当成实例自身属性——它实际定义在原型对象上；手动重写 `Foo.prototype = {...}` 后忘记补回 `constructor`，会导致 `instance.constructor` 错误地沿链指向 `Object`。
- 认为原型链的终点是 `Object.prototype`——实际 `Object.prototype.__proto__ === null`，查找链在 `null` 处终止。
- 分不清两个方向：`实例.__proto__ === 构造函数.prototype`，而 `构造函数.__proto__ === Function.prototype`（函数本身也是对象）。


**口头回答版**：
> - 每个对象都有 __proto__（内部 [[Prototype]]），指向其原型对象。 - 构造函数有 prototype 属性，指向原型对象；实例的 __proto__ 指向构造函数的 prototype。 - 原型对象有 constructor 属性，指回构造函数。 - 查找属性时，先自身，再沿 __proto__ 向上找，直到 null，形成原型链。

---

<a id="FB-01-CP-A-001"></a>

---

<a id="FB-01-CP-A-001"></a>
### FB-01-CP-A-001：ES6 模块与 CommonJS 模块有什么区别？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
ES6 模块与 CommonJS 模块有什么区别。

**参考答案**：

- 语法：ESM 用 `import`/`export`；CommonJS 用 `require`/`module.exports`。
- 加载时机：ESM 是静态的，编译时确定依赖，支持 Tree Shaking；CommonJS 是动态的，运行时确定。
- 输出：CommonJS 输出的是值的拷贝，修改内部状态不会影响引用方；ESM 输出的是值的引用（只读）。
- 顶层 this：ESM 模块顶层 `this` 是 `undefined`；CommonJS 是 `module.exports`。
- 循环依赖：两者都能处理，但 ESM 的静态结构更易于分析和优化。

**评分维度**：
- 语法和加载时机差异（37%）。
- 值引用 vs 拷贝（38%）。
- Tree Shaking 相关（25%）。

---

**常见错误**：

- 认为 CommonJS 的导出是“引用”——实际导入方拿到的是 `require` 时刻的值快照（对象则为该对象当时的引用），之后导出方修改基本类型导出不会同步到导入方。
- 认为静态 `import` 可以写进 `if` 分支或函数体——它只能出现在模块顶层；条件加载必须用动态 `import()`，且它返回 Promise 而不是模块对象本身。
- 认为可以对 `import` 进来的绑定重新赋值——ESM 的导入绑定是只读的，赋值会抛 TypeError。
- 说不清 Tree Shaking 为什么依赖 ESM：ESM 依赖关系编译期静态可确定，而 CommonJS 的 `require(...)` 是运行时任意表达式，打包器无法静态分析。


**口头回答版**：
> - 语法：ESM 用 import/export；CommonJS 用 require/module.exports。 - 加载时机：ESM 是静态的，编译时确定依赖，支持 Tree Shaking；CommonJS 是动态的，运行时确定。 - 输出：CommonJS 输出的是值的拷贝，修改内部状态不会影响引用方；ESM 输出的是值的引用（只读）。 - 顶层 this：ESM 模块顶层 this 是 undefined；CommonJS 是 module.exports。

---

<a id="FB-01-CA-A-004"></a>

---

<a id="FB-01-CA-A-004"></a>
### FB-01-CA-A-004：解释 `async/await` 的执行过程，下面代码输出什么？

```js
async function async1() {
  console.log("async1 start");
  await async2();
  console.log("async1 end");
}
async function async2() { console.log("async2"); }
console.log("script start");
async1();
console.log("script end");
```

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释 `async/await` 的执行过程，下面代码输出什么？

```js
async function async1() {
  console.log("async1 start");
  await async2();
  console.log("async1 end");
}
async function async2() { console.log("async2"); }
console.log("script start");
async1();
console.log("script end");
```。

**参考答案**：

输出：

```
script start
async1 start
async2
script end
async1 end
```

解析：
- `async1` 调用后立即执行同步部分，输出 `async1 start`。
- `await async2()` 先执行 `async2()` 的同步部分，输出 `async2`。
- `await` 后面的代码被放入微任务队列。
- 同步代码继续输出 `script end`。
- 清空微任务，输出 `async1 end`。

**评分维度**：
- 输出正确（37%）。
- 解释 await 后代码入微任务（38%）。
- 能区分同步与异步部分（25%）。

---

**常见错误**：

- 认为 `await async2()` 整行都被推迟——实际 `await` 右边的表达式**同步求值**，`async2()` 立即执行输出 `async2`，只有 `await` 之后的代码才被包装进微任务。
- 认为 `async1 end` 会在 `script end` 之前输出，不理解 `await` 等价于把后续代码放进 `Promise.then`，必须等当前同步执行栈清空后才轮到微任务。
- 答对了输出顺序，但用“async 函数整个是同步执行的”来解释——正确说法是 async 函数从调用点同步执行到第一个 `await`，此后挂起并让出主线程。


**口头回答版**：
> 输出： （代码示例） 解析： - async1 调用后立即执行同步部分，输出 async1 start。 - await async2() 先执行 async2() 的同步部分，输出 async2。 - await 后面的代码被放入微任务队列。 - 同步代码继续输出 script end。

---

<a id="FB-01-CO-A-011"></a>

---

<a id="FB-01-CO-A-011"></a>
### FB-01-CO-A-011：解释一下 JavaScript 的垃圾回收机制，常见内存泄漏有哪些？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释一下 JavaScript 的垃圾回收机制，常见内存泄漏有哪些。

**参考答案**：

- 主流引擎使用可达性分析（标记-清除）+ 分代回收。
- 从根对象出发，能访问到的对象保留，访问不到的回收。
- V8 分新生代（Scavenge 算法）和老生代（标记-清除/整理/增量标记）。

常见内存泄漏：
1. 意外创建全局变量。
2. 闭包持有不再使用的大对象。
3. 定时器/事件监听未清除。
4. DOM 引用未释放。
5. console.log 的对象被 DevTools 持有。

**评分维度**：
- 可达性分析说明（37%）。
- 分代回收提及（25%）。
- 至少列出 3 种内存泄漏（38%）。

---

**常见错误**：

- 把 JavaScript 的 GC 讲成引用计数——主流引擎使用可达性分析（标记-清除）；引用计数无法处理循环引用（`a.b = b; b.a = a` 时双方计数都不为 0）。
- 认为“不再使用的对象一定会被回收”——只要存在从 GC Roots（全局对象、当前调用栈、未清理的定时器回调等）出发的可达引用链，对象就存活；泄漏的本质是**意外持有了一条可达引用**。
- 列泄漏场景只会说“闭包”，分不清“闭包持有大对象不释放”与“合理使用闭包”的区别，也列不出定时器未 `clearInterval`、事件监听未移除、缓存 Map 无限增长这些更常见的工程泄漏源。
- 排查手段只会“看任务管理器内存”，不会用 Chrome DevTools 的 Heap Snapshot 对比快照、Allocation Timeline 定位分配点来确认泄漏对象。


**口头回答版**：
> - 主流引擎使用可达性分析（标记-清除）+ 分代回收。 - 从根对象出发，能访问到的对象保留，访问不到的回收。 - V8 分新生代（Scavenge 算法）和老生代（标记-清除/整理/增量标记）。 常见内存泄漏： 1. 意外创建全局变量。

---

<a id="FB-01-CD-A-008"></a>

---

<a id="FB-01-CD-A-008"></a>
### FB-01-CD-A-008：什么是函数柯里化（Currying）？手写实现。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是函数柯里化（Currying）？手写实现。。

**参考答案**：

柯里化是把接受多个参数的函数转换成一系列接受单一参数的函数。

```js
function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    } else {
      return function(...args2) {
        return curried.apply(this, args.concat(args2));
      };
    }
  };
}

function sum(a, b, c) { return a + b + c; }
const curriedSum = curry(sum);
console.log(curriedSum(1)(2)(3)); // 6
console.log(curriedSum(1, 2)(3)); // 6
```

**评分维度**：
- 概念解释清楚（25%）。
- 实现支持分步传参（37%）。
- 实现支持一次性传多个参数（25%）。
- 能说明应用场景（13%）。

---

**常见错误**：

- 只支持逐参调用 `curriedSum(1)(2)(3)`，混合传参 `curriedSum(1, 2)(3)` 时参数没有累积——正确做法是每级把新旧参数 `concat` 后递归调用 `curried`。
- 用 `fn.length` 判断参数是否收齐，却不知道带默认参数或 rest 参数的函数 `length` 会偏小甚至为 0，导致柯里化提前触发执行。
- 把柯里化和偏函数（partial application）混为一谈——偏函数是“预先固定前几个参数、一次收齐剩余参数”，不要求逐参单参调用。
- 递归里丢失 `this`（直接 `curried(args)` 而非 `curried.apply(this, args)`），柯里化对象方法时 `this` 指向错误。


**口头回答版**：
> 柯里化是把接受多个参数的函数转换成一系列接受单一参数的函数。

---

<a id="FB-01-PE-P-001"></a>

---

## 深入题（24 道）{#proficient}

<a id="FB-01-CO-P-001"></a>
### FB-01-CO-P-001：解释 V8 的垃圾回收机制。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：V8、垃圾回收、分代回收、标记清除、增量标记
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请解释 V8 引擎的垃圾回收机制，包括分代回收、标记清除、增量标记等。

**参考答案**：

V8 采用**分代垃圾回收**策略：

1. **新生代（Young Generation）**：存放生命周期短的对象，使用 Scavenge 算法（Cheney 算法）。
   - 分为 From 和 To 两个半区。
   - 存活对象从 From 复制到 To，然后交换。
   - 经历两次 GC 仍存活的对象晋升到老生代。

2. **老生代（Old Generation）**：存放生命周期长的对象，使用标记-清除（Mark-Sweep）和标记-整理（Mark-Compact）。
   - **标记阶段**：从根对象出发，标记所有可达对象。
   - **清除阶段**：回收未标记对象。
   - **整理阶段**：将存活对象移到一端，减少内存碎片。

3. **优化策略**：
   - **增量标记（Incremental Marking）**：将标记过程拆分为小步骤，与 JS 执行交替进行，减少停顿。
   - **惰性清理（Lazy Sweeping）**：延迟清理，按需进行。
   - **并发标记（Concurrent Marking）**：辅助线程并行标记。

**评分维度**：
- 解释分代回收思想（30%）
- 解释新生代 Scavenge 算法（25%）
- 解释老生代标记-清除/整理（25%）
- 提到增量标记/并发标记等优化（20%）

**常见错误**：
- 只讲引用计数（JS 主流引擎不用引用计数）
- 认为所有对象都在同一个堆中统一回收

**延伸追问**：
- 什么情况下会导致内存泄漏？
- 如何排查和分析内存泄漏？

**参考资源**：
- [V8 Blog - Trash talk](https://v8.dev/blog/trash-talk)

**口头回答版**：
> V8 采用分代垃圾回收策略： 新生代（Young Generation）：存放生命周期短的对象，使用 Scavenge 算法（Cheney 算法）。 - 分为 From 和 To 两个半区。 - 存活对象从 From 复制到 To，然后交换。

---

<a id="FB-01-CO-P-002"></a>
### FB-01-CO-P-002：解释 JavaScript 的事件循环（Event Loop）完整机制。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript、03 Browser
**标签**：事件循环、宏任务、微任务、调用栈、消息队列
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请详细解释 JavaScript 的事件循环机制，包括调用栈、宏任务、微任务、渲染时机等。

**参考答案**：

JavaScript 是单线程语言，事件循环负责协调同步代码、异步任务、渲染等。

浏览器中的事件循环：

1. **调用栈（Call Stack）**：执行同步代码。
2. **宏任务队列（Macrotask Queue）**：`setTimeout`、`setInterval`、`setImmediate`（Node）、I/O、UI rendering。
3. **微任务队列（Microtask Queue）**：`Promise.then`、`MutationObserver`、`queueMicrotask`。
4. **执行流程**：
   - 执行一个宏任务。
   - 执行所有微任务（清空微任务队列）。
   - 如果需要，执行渲染（requestAnimationFrame、样式计算、布局、绘制）。
   - 进入下一轮循环。

Node.js 中的额外阶段：

- `timers` → `pending callbacks` → `idle, prepare` → `poll` → `check` → `close callbacks`。
- `process.nextTick` 优先级高于微任务。

**评分维度**：
- 解释调用栈和单线程模型（20%）
- 区分宏任务和微任务（30%）
- 说明执行顺序和清空规则（30%）
- 提到浏览器渲染时机或 Node 差异（20%）

**常见错误**：
- 认为微任务和宏任务在同一队列
- 认为 `setTimeout(..., 0)` 一定在 Promise.then 之前

**延伸追问**：
- `requestAnimationFrame` 在事件循环的哪个阶段执行？
- `process.nextTick` 和 `queueMicrotask` 的优先级？

**参考资源**：
- [MDN - Event Loop](https://developer.mozilla.org/en-US/docs/Web/JavaScript/EventLoop)
- [Node.js Event Loop](https://nodejs.org/en/docs/guides/event-loop-timers-and-nexttick/)

**口头回答版**：
> JavaScript 是单线程语言，事件循环负责协调同步代码、异步任务、渲染等。 浏览器中的事件循环： 调用栈（Call Stack）：执行同步代码。 宏任务队列（Macrotask Queue）：setTimeout、setInterval、setImmediate（Node）、I/O、UI rendering。

---

<a id="FB-01-CD-P-001"></a>
### FB-01-CD-P-001：手写一个符合 Promise/A+ 规范的 Promise。

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：Promise、Promise/A+、手写实现、异步
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请手写一个符合 Promise/A+ 规范的 Promise 实现，至少支持：

1. `then` 方法
2. 链式调用
3. 异步 resolve/reject
4. 错误捕获

**参考答案**：

```js
const PENDING = 'pending';
const FULFILLED = 'fulfilled';
const REJECTED = 'rejected';

class MyPromise {
  constructor(executor) {
    this.state = PENDING;
    this.value = undefined;
    this.reason = undefined;
    this.onFulfilledCallbacks = [];
    this.onRejectedCallbacks = [];

    const resolve = value => {
      if (this.state === PENDING) {
        this.state = FULFILLED;
        this.value = value;
        this.onFulfilledCallbacks.forEach(cb => cb());
      }
    };

    const reject = reason => {
      if (this.state === PENDING) {
        this.state = REJECTED;
        this.reason = reason;
        this.onRejectedCallbacks.forEach(cb => cb());
      }
    };

    try {
      executor(resolve, reject);
    } catch (e) {
      reject(e);
    }
  }

  then(onFulfilled, onRejected) {
    onFulfilled = typeof onFulfilled === 'function' ? onFulfilled : v => v;
    onRejected = typeof onRejected === 'function' ? onRejected : err => { throw err; };

    const promise2 = new MyPromise((resolve, reject) => {
      const fulfilledMicrotask = () => {
        queueMicrotask(() => {
          try {
            const x = onFulfilled(this.value);
            resolvePromise(promise2, x, resolve, reject);
          } catch (e) {
            reject(e);
          }
        });
      };

      const rejectedMicrotask = () => {
        queueMicrotask(() => {
          try {
            const x = onRejected(this.reason);
            resolvePromise(promise2, x, resolve, reject);
          } catch (e) {
            reject(e);
          }
        });
      };

      if (this.state === FULFILLED) {
        fulfilledMicrotask();
      } else if (this.state === REJECTED) {
        rejectedMicrotask();
      } else {
        this.onFulfilledCallbacks.push(fulfilledMicrotask);
        this.onRejectedCallbacks.push(rejectedMicrotask);
      }
    });

    return promise2;
  }

  catch(onRejected) {
    return this.then(undefined, onRejected);
  }

  finally(onFinally) {
    return this.then(
      value => MyPromise.resolve(onFinally()).then(() => value),
      reason => MyPromise.resolve(onFinally()).then(() => { throw reason; })
    );
  }

  static resolve(value) {
    return new MyPromise(resolve => resolve(value));
  }

  static reject(reason) {
    return new MyPromise((_, reject) => reject(reason));
  }
}

function resolvePromise(promise2, x, resolve, reject) {
  if (promise2 === x) {
    reject(new TypeError('Chaining cycle detected for promise'));
    return;
  }

  if (x !== null && (typeof x === 'object' || typeof x === 'function')) {
    let called = false;
    try {
      const then = x.then;
      if (typeof then === 'function') {
        then.call(
          x,
          y => {
            if (called) return;
            called = true;
            resolvePromise(promise2, y, resolve, reject);
          },
          r => {
            if (called) return;
            called = true;
            reject(r);
          }
        );
      } else {
        resolve(x);
      }
    } catch (e) {
      if (called) return;
      called = true;
      reject(e);
    }
  } else {
    resolve(x);
  }
}
```

**评分维度**：
- 正确实现状态机（20%）
- 正确实现 then 的异步调用（20%）
- 正确处理 then 返回新 Promise（20%）
- 正确处理 thenable 对象（20%）
- 处理循环引用和异常（20%）

**常见错误**：
- then 回调同步执行
- 忽略 then 返回新 Promise
- 不处理 thenable 对象

**延伸追问**：
- Promise/A+ 规范中，为什么 then 必须异步执行？
- 如何实现 `Promise.all` / `Promise.race`？

**口头回答版**：
> （见代码示例）

---

<a id="FB-01-CO-P-003"></a>
### FB-01-CO-P-003：解释 JavaScript 的模块化发展历程。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：模块化、CommonJS、ESM、AMD、UMD
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 JavaScript 模块化的发展历程，以及 CommonJS、AMD、UMD、ESM 的区别。

**参考答案**：

1. **IIFE**：立即执行函数，避免全局污染。
2. **AMD（Asynchronous Module Definition）**：浏览器端异步加载，代表 RequireJS。
3. **CMD（Common Module Definition）**：sea.js，按需加载，依赖就近。
4. **CommonJS**：Node.js 使用，同步加载，`require` / `module.exports`。
5. **UMD（Universal Module Definition）**：兼容 AMD、CommonJS、全局变量。
6. **ESM（ES Modules）**：原生模块系统，`import` / `export`，静态分析，支持 Tree Shaking。

| 特性 | CommonJS | ESM |
|------|----------|-----|
| 加载时机 | 运行时同步加载 | 编译时静态解析 |
| 输出 | 值的拷贝 | 值的引用（live binding） |
| 顶层 this | `module.exports` | `undefined` |
| 循环依赖 | 可能得到不完整对象 | 支持较好 |
| Tree Shaking | 较难 | 原生支持 |

**评分维度**：
- 说出 4 种以上模块化方案（40%）
- 比较 CommonJS 和 ESM 差异（40%）
- 提到 Tree Shaking 和循环依赖（20%）

**常见错误**：
- 认为 CommonJS 也是静态分析
- 认为 ESM 不能动态 import

**延伸追问**：
- ESM 中的 `import()` 和 `import` 声明有什么区别？
- Webpack 是如何处理 CommonJS 和 ESM 混用的？

**口头回答版**：
> IIFE：立即执行函数，避免全局污染。 AMD（Asynchronous Module Definition）：浏览器端异步加载，代表 RequireJS。 CMD（Common Module Definition）：sea.js，按需加载，依赖就近。 CommonJS：Node.js 使用，同步加载，require / module.exports。

---

<a id="FB-01-CA-P-001"></a>
### FB-01-CA-P-001：下面代码的输出是什么？（async/await 执行顺序）

**题型**：代码分析题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：async/await、Promise、事件循环、异常
**出现频率**：高频
**预计回答时长**：5-8 分钟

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

解释：

1. `foo()` 被调用，`console.log('foo start')` 同步执行。
2. 遇到 `await Promise.resolve()`，`await` 后面的代码被放入微任务队列。
3. 继续执行外层同步代码 `console.log('script end')`。
4. 同步代码执行完毕，执行微任务 `console.log('foo end')`。

**评分维度**：
- 正确输出顺序（50%）
- 解释 await 的微任务注册（30%）
- 解释 async 函数执行流程（20%）

**常见错误**：
- 认为 `await` 后面的代码同步执行
- 搞不清 await 和普通 Promise.then 的等价关系

**延伸追问**：
- `await 1` 和 `await Promise.resolve(1)` 有区别吗？
- `async` 函数返回 rejected Promise 时，如何捕获？

**口头回答版**：
> foo() 被调用，console.log('foo start') 同步执行。 遇到 await Promise.resolve()，await 后面的代码被放入微任务队列。 继续执行外层同步代码 console.log('script end')。 同步代码执行完毕，执行微任务 console.log('foo end')。

---

<a id="FB-01-CD-P-002"></a>
### FB-01-CD-P-002：手写一个 LRU Cache。

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript、08 数据结构与算法
**标签**：LRU、Cache、Map、链表
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
请使用 JavaScript 实现一个 LRU（最近最少使用）缓存，要求 `get` 和 `put` 时间复杂度为 O(1)。

**参考答案**：

```js
class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.cache = new Map();
  }

  get(key) {
    if (!this.cache.has(key)) return -1;
    const value = this.cache.get(key);
    this.cache.delete(key);
    this.cache.set(key, value); // 移到最新
    return value;
  }

  put(key, value) {
    if (this.cache.has(key)) {
      this.cache.delete(key);
    } else if (this.cache.size >= this.capacity) {
      const oldestKey = this.cache.keys().next().value;
      this.cache.delete(oldestKey);
    }
    this.cache.set(key, value);
  }
}
```

思路：利用 `Map` 的键是有序的特性，最新访问的键会被移到末尾，最久未访问的键在开头。

**评分维度**：
- O(1) 时间复杂度（30%）
- 正确处理 get 刷新顺序（25%）
- 正确处理 put 淘汰逻辑（25%）
- 代码简洁可用（20%）

**常见错误**：
- 使用普通对象 + 数组维护顺序，导致 O(n)
- 忘记在 get 后更新使用顺序

**延伸追问**：
- 如何用双向链表 + HashMap 实现 LRU？
- 如果支持 TTL（过期时间），如何扩展？

**口头回答版**：
> 思路：利用 Map 的键是有序的特性，最新访问的键会被移到末尾，最久未访问的键在开头。

---

<a id="FB-01-CO-P-004"></a>
### FB-01-CO-P-004：解释 `Generator` 和 `Iterator` 的关系。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：Generator、Iterator、Symbol.iterator、协程
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 Generator 和 Iterator 的关系，并说明 Generator 的应用场景。

**参考答案**：

- **Iterator（迭代器）**：实现了 `next()` 方法，返回 `{ value, done }` 的对象。
- **Iterable（可迭代对象）**：实现了 `Symbol.iterator` 方法，返回迭代器的对象。
- **Generator**：是 Iterator 的一种实现，通过 `function*` 定义，使用 `yield` 暂停执行。

Generator 的应用场景：

1. 实现自定义迭代器。
2. 异步流程控制（配合 co 库或 async/await 前身）。
3. 惰性计算、无限序列。
4. Redux-Saga 等副作用管理。

```js
function* idMaker() {
  let id = 0;
  while (true) yield id++;
}

const gen = idMaker();
console.log(gen.next().value); // 0
console.log(gen.next().value); // 1
```

**评分维度**：
- 说清 Iterator / Iterable / Generator 关系（50%）
- 说明 next 返回值结构（20%）
- 举例应用场景（30%）

**常见错误**：
- 认为 Generator 和 async/await 完全无关
- 混淆 `Symbol.iterator` 和 `Symbol.asyncIterator`

**口头回答版**：
> - Iterator（迭代器）：实现了 next() 方法，返回 { value, done } 的对象。 - Iterable（可迭代对象）：实现了 Symbol.iterator 方法，返回迭代器的对象。 - Generator：是 Iterator 的一种实现，通过 function* 定义，使用 yield 暂停执行。 Generator 的应用场景：

---


---

<a id="FB-01-CO-P-005"></a>
### FB-01-CO-P-005：JavaScript 中常见的内存泄漏场景有哪些？如何排查？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：内存泄漏、垃圾回收、WeakRef、Performance
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请列举 JavaScript 中常见的内存泄漏场景，并说明在实际项目中如何发现和排查内存泄漏。

**参考答案**：

常见内存泄漏场景：

1. **意外的全局变量**
   ```js
   function leak() {
     foo = 'bar'; // 未声明，变成全局变量
   }
   ```

2. **闭包持有不再需要的引用**
   ```js
   function createBigData() {
     const bigData = new Array(1e6).fill('x');
     return function() {
       console.log(bigData[0]); // bigData 永远不会被释放
     };
   }
   ```

3. **未清理的定时器和回调**
   ```js
   const timer = setInterval(() => { ... }, 1000);
   // 组件卸载时未 clearInterval
   ```

4. **DOM 引用未释放**
   ```js
   const elements = {};
   elements.button = document.getElementById('btn');
   document.body.innerHTML = ''; // DOM 被移除，但 elements.button 仍引用它
   ```

5. **事件监听未移除**
   ```js
   element.addEventListener('click', handler);
   // 元素移除时未 removeEventListener
   ```

6. **缓存/Map 无限制增长**
   ```js
   const cache = new Map();
   // 持续 set 而不 delete，可使用 WeakMap 或 LRU 策略
   ```

排查方法：

- **Chrome DevTools Memory 面板**：
  - Heap Snapshot：对比操作前后的堆快照，查看新增对象。
  - Allocation instrumentation on timeline：记录内存分配时间线。
- **Performance 面板**：观察内存曲线是否持续上升。
- **弱引用**：使用 `WeakMap` / `WeakSet` / `WeakRef` 避免强引用导致无法回收。

**评分维度**：
- 识别常见泄漏场景（40%）：至少说出 4 种
- 解释泄漏根因（30%）：能否说清楚为什么无法回收
- 排查工具和方法（30%）：Heap Snapshot、Performance、WeakRef

**常见错误**：
- 认为现代引擎的 GC 能回收所有不再使用的内存。
- 把闭包等同于内存泄漏（合理使用的闭包不是泄漏）。
- 混淆 `WeakMap` 与 `WeakRef` 的用法。

**延伸追问**：
- `WeakRef` 和 `FinalizationRegistry` 有什么作用？
- 在 React 中，useEffect 返回的清理函数如何避免内存泄漏？

**相关题目**：
- [FB-01-CO-P-001 解释 V8 的垃圾回收机制](#FB-01-CO-P-001)
- [FB-01-CO-B-003 什么是闭包](#FB-01-CO-B-003)

**参考资源**：
- [V8 Blog - Trash talk](https://v8.dev/blog/trash-talk)
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 闭包持有不再需要的引用 未清理的定时器和回调 缓存/Map 无限制增长 - Chrome DevTools Memory 面板：

---

<a id="FB-01-CA-P-002"></a>
### FB-01-CA-P-002：下面代码的输出顺序是什么？`catch` 能否捕获到错误？

**题型**：代码分析题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：async/await、Promise、异常处理、微任务
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
async function foo() {
  console.log('a');
  await Promise.reject('err');
  console.log('b');
}

async function bar() {
  try {
    await foo();
  } catch (e) {
    console.log('c', e);
  }
  console.log('d');
}

console.log('e');
bar();
console.log('f');
```

请说出输出顺序，并解释 `catch` 是否能捕获到错误。

**参考答案**：

输出顺序：

```
e
a
f
c err
d
```

解释：

1. `console.log('e')` 同步执行。
2. 调用 `bar()`，进入 `try`，调用 `foo()`。
3. `foo()` 同步执行 `console.log('a')`，然后遇到 `await Promise.reject('err')`。
   - `foo()` 会立即返回一个 rejected Promise；
   - `foo()` 中 `await` 后面的代码（`console.log('b')`）不会执行。
4. `bar()` 在 `await foo()` 处挂起，交出执行权。
5. 继续执行外层同步代码 `console.log('f')`。
6. 同步代码执行完毕，清空微任务队列：`foo()` 的 rejected Promise 导致 `bar()` 的 `catch` 执行，输出 `c err`。
7. `catch` 之后继续执行 `bar()` 的剩余代码，输出 `d`。

`catch` **能够捕获到错误**，因为 `await` 会把 Promise 的 reject 转换成可抛出的异常。

**评分维度**：
- 正确输出顺序（50%）
- 异常捕获分析（30%）：能说明 await 与 try/catch 的关系
- 微任务时机（20%）：能解释 a/f/c/d 的先后

**常见错误**：
- 认为 `b` 也会输出。
- 认为 `catch` 捕获不到 `await` 的 reject。
- 认为 `f` 在 `c` 之前输出（正确），但说不清楚原因。

**延伸追问**：
- 如果 `foo` 中把 `await Promise.reject('err')` 换成 `throw 'err'`，结果有区别吗？
- 如何捕获多个 `await` 中的错误并汇总？

**相关题目**：
- [FB-01-CA-A-003 async/await 输出分析](#FB-01-CA-A-003)
- [FB-01-CD-P-001 手写符合 Promise/A+ 的 Promise](#FB-01-CD-P-001)

**参考资源**：
- [MDN - async function](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/async_function)

**口头回答版**：
> console.log('e') 同步执行。 调用 bar()，进入 try，调用 foo()。 foo() 同步执行 console.log('a')，然后遇到 await Promise.reject('err')。 - foo() 会立即返回一个 rejected Promise；

---

<a id="FB-01-CD-P-003"></a>
### FB-01-CD-P-003：手写一个 Generator 自动执行器，支持 `yield Promise`。

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：Generator、Promise、async/await、自动执行器
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
在 `async/await` 出现之前，社区常用 `co` 之类的库让 Generator 自动执行异步流程。请手写一个类似 `co` 的自动执行器 `run(generatorFn)`，支持 `yield Promise`。

**参考答案**：

```js
function run(generatorFn) {
  return new Promise((resolve, reject) => {
    const gen = generatorFn();

    function next(value) {
      let result;
      try {
        result = gen.next(value);
      } catch (err) {
        return reject(err);
      }

      if (result.done) {
        return resolve(result.value);
      }

      Promise.resolve(result.value).then(
        val => next(val),
        err => {
          let throwResult;
          try {
            throwResult = gen.throw(err);
          } catch (e) {
            return reject(e);
          }
          next(throwResult.value);
        }
      );
    }

    next();
  });
}

// 用法示例
function* fetchUser() {
  const user = yield Promise.resolve({ id: 1, name: 'Tom' });
  const orders = yield Promise.resolve([1, 2, 3]);
  return { user, orders };
}

run(fetchUser).then(console.log); // { user: { id: 1, name: 'Tom' }, orders: [1, 2, 3] }
```

核心思路：

1. 调用 `generatorFn()` 得到迭代器 `gen`。
2. 反复调用 `gen.next(value)`，把上一次 `yield` 的返回值传入。
3. 对 `yield` 出的值用 `Promise.resolve()` 包装，支持 Promise、普通值、thenable。
4. 如果 Promise reject，调用 `gen.throw(err)` 让生成器内部可以用 `try/catch` 捕获。
5. 迭代器 `done` 为 `true` 时，resolve 最终结果。

**评分维度**：
- 迭代器驱动（30%）：正确使用 `gen.next` 和 `done`
- Promise 处理（30%）：包装 yield 值，按顺序执行
- 错误传播（20%）：reject 时调用 `gen.throw`
- 返回 Promise（20%）：整个执行器返回 Promise

**常见错误**：
- 同步递归调用 `next` 导致调用栈过深（应通过 `.then` 异步推进）。
- 忘记把 yield 值用 `Promise.resolve` 包装，导致非 Promise 值报错。
- 多个 `yield` 并行执行而不是按顺序等待。
- 错误没有传回 Generator 内部。

**延伸追问**：
- `async/await` 本质上是不是 Generator + Promise 自动执行器的语法糖？
- 如何让 Generator 支持 `yield [promise1, promise2]` 的并行执行？

**相关题目**：
- [FB-01-CO-P-004 解释 Generator 和 Iterator 的关系](#FB-01-CO-P-004)
- [FB-01-CD-A-006 函数柯里化与 compose](#FB-01-CD-A-006)

**参考资源**：
- [MDN - Generator](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Generator)
- [tj/co](https://github.com/tj/co)

**口头回答版**：
> 调用 generatorFn() 得到迭代器 gen。 反复调用 gen.next(value)，把上一次 yield 的返回值传入。 对 yield 出的值用 Promise.resolve() 包装，支持 Promise、普通值、thenable。 如果 Promise reject，调用 gen.throw(err) 让生成器内部可以用 try/catch 捕获。

---

<a id="FB-01-CO-P-006"></a>
### FB-01-CO-P-006：为什么 `Proxy` 通常要和 `Reflect` 一起使用？它们的关系是什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：01 JavaScript
**标签**：Proxy、Reflect、元编程、拦截器
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 `Proxy` 和 `Reflect` 的关系，并说明为什么使用 `Proxy` 时通常要配合 `Reflect`。

**参考答案**：

`Proxy` 用于定义对象基本操作的自定义行为（拦截），`Reflect` 则提供了一组与 `Proxy` trap 一一对应的默认操作方法。二者配合可以：

1. **保持默认行为**：在 trap 中通过 `Reflect` 调用默认实现，避免手动实现带来的遗漏。
2. **正确传递 `receiver`**：尤其是 `get` / `set` trap 中，`Reflect.get(target, key, receiver)` 会把 `this` 绑定正确传递，避免访问原型链或 getter/setter 时 `this` 错误。

示例：

```js
const obj = {
  _value: 0,
  get value() { return this._value; }
};

const proxy = new Proxy(obj, {
  get(target, key, receiver) {
    console.log('get', key);
    // 使用 Reflect 传递 receiver
    return Reflect.get(target, key, receiver);
    // 不要写 return target[key]; // this 会指向 target，可能出错
  }
});

const child = Object.create(proxy);
child._value = 100;
console.log(child.value); // get value -> 100
```

如果写 `target[key]`，`this` 会指向 `target` 而不是 `child`，导致结果错误。

对应关系：

| Proxy trap | Reflect 方法 |
|------------|--------------|
| `get` | `Reflect.get` |
| `set` | `Reflect.set` |
| `has` | `Reflect.has` |
| `deleteProperty` | `Reflect.deleteProperty` |
| `apply` | `Reflect.apply` |
| `construct` | `Reflect.construct` |

**评分维度**：
- Proxy / Reflect 关系（40%）：trap 与默认方法一一对应
- `receiver` 正确性（30%）：能解释为什么 get/set 要传 receiver
- 举例说明（30%）：能否写出 proxy + reflect 示例

**常见错误**：
- 认为 `Reflect` 是使用 `Proxy` 的必需条件（不是语法必需，但最佳实践）。
- 在 trap 中直接访问 `target[key]`，丢失 `receiver`，导致 getter/setter 中 `this` 指向错误。
- 混淆 `Reflect` 和 `Object` 上同名方法的区别（如 `Reflect.set` 返回布尔值）。

**延伸追问**：
- `Proxy` 有哪些操作是不能拦截的？
- `Reflect` 的方法与 `Object` 的方法相比，返回值有什么不同？

**相关题目**：
- [FB-01-CO-A-003 `Object.defineProperty` 和 `Proxy` 的区别](#FB-01-CO-A-003)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)
- [MDN - Reflect](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Reflect)

**口头回答版**：
> Proxy 用于定义对象基本操作的自定义行为（拦截），Reflect 则提供了一组与 Proxy trap 一一对应的默认操作方法。 保持默认行为：在 trap 中通过 Reflect 调用默认实现，避免手动实现带来的遗漏。 正确传递 receiver：尤其是 get / set trap 中，Reflect.get(target, key, receiver) 会把 this 绑定正确传递，避免访问原型链或 getter/setter 时 this 错误。 如果写 target[key]，this 会指向 target 而不是 child，导致结果错误。



---
<a id="FB-01-CO-P-009"></a>
### FB-01-CO-P-009：Top-level await 是什么？有什么兼容和降级方案？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：Top-level await、ES Module、异步、兼容性
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Top-level await 的语义、使用限制和降级方案。

**参考答案**：

核心结论：Top-level await（ES2022）允许在 **ES Module 顶层**直接使用 `await`，使模块本身成为“异步模块”——模块图中的**下游依赖会等它 settle 后才继续执行**，相当于把模块求值变成一个 Promise。

```js
// config.mjs —— 顶层 await 拉取远程配置
export const config = await fetch('/config.json').then(r => r.json());
// main.mjs —— import 该模块时，会等 fetch 完成才执行自身代码
import { config } from './config.mjs';
```

语义与限制：

1. 只能在 ESM 中使用；CommonJS 或非 module 的 `<script>` 里顶层 `await` 是语法错误；
2. 多个异步模块在依赖图上尽量**并行**求值，但有依赖关系的模块会串行等待；
3. 与循环依赖叠加可能出现互相等待的死锁风险；
4. 顶层 `await` 的 Promise 若 reject，整个模块加载失败，下游模块同样无法执行。

典型场景：模块初始化必须等待的异步资源——远程配置、按环境动态选择 polyfill、WebAssembly 实例化（`WebAssembly.instantiateStreaming`）。

降级方案：目标环境不支持时，把异步逻辑收敛为导出的 Promise 或 async 工厂函数（`export const ready = init()`），由消费方 `await ready`；构建层面 Rollup/esbuild 可在低目标下把顶层 await 转换为普通 async 包裹，但这会改变模块加载语义，需要评估对下游时序的影响。


**评分维度**：
- 语义（40%）：模块变为异步，阻塞依赖
- 使用限制（30%）：仅在 ESM 顶层
- 降级（30%）：导出 async 函数/Promise

**常见错误**：
- 在 CommonJS 或 IIFE 中直接使用顶层 await
- 认为 Top-level await 不影响模块加载顺序
- 未考虑循环依赖导致的死锁风险

**口头回答版**：
> Top-level await 让模块本身异步，阻塞后续依赖，适用于 ESM，旧环境可导出 Promise 或 async 函数降级。

<a id="FB-01-CD-P-006"></a>
### FB-01-CD-P-006：手写一个带并发限制的异步任务调度器

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：并发控制、调度器、Promise、手写代码
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
实现 Scheduler(max)，支持 add(promiseFactory) 按最大并发数执行异步任务。

**参考答案**：

维护运行中任务数和等待队列。add 时如果运行数小于 max 立即执行；否则入队。任务完成后从队列取出下一个执行，并 resolve 原始 Promise。

    class Scheduler {
      constructor(max) { this.max = max; this.running = 0; this.queue = []; }
      add(promiseFactory) {
        return new Promise((resolve, reject) => {
          this.queue.push({ promiseFactory, resolve, reject });
          this.run();
        });
      }
      run() {
        while (this.running < this.max && this.queue.length) {
          const { promiseFactory, resolve, reject } = this.queue.shift();
          this.running++;
          promiseFactory().then(resolve, reject).finally(() => { this.running--; this.run(); });
        }
      }
    }

**评分维度**：
- 并发控制（40%）：max/running 计数
- 队列管理（30%）：等待队列与任务复用
- Promise 透传（30%）：resolve/reject 结果返回

**常见错误**：
- 所有任务一次性启动，没有限制并发
- 使用数组 splice 导致性能差且顺序错乱
- 没有处理 promiseFactory 抛出的同步异常

**口头回答版**：
> 带并发限制的调度器用计数器和等待队列控制同时运行的任务数，并正确透传每个任务的结果。

<a id="FB-01-CO-P-010"></a>
### FB-01-CO-P-010：Temporal API 是什么？它解决了 Date 的哪些问题？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：Temporal、Date、时间处理、提案
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 Temporal API 的设计目标和主要对象。

**参考答案**：

核心结论：Temporal 是 Stage 3 的 ECMAScript 提案，目标是全面替代有近 30 年设计缺陷的 `Date`，核心改进是**不可变对象、纳秒级精度、时区与日历系统一等支持、按语义拆分类型**。

`Date` 的主要痛点：

- 可变性——`setMonth` 等方法原地修改，共享引用被意外改动；
- 反直觉——月份从 0 开始而日期从 1 开始；只有毫秒精度；
- 解析行为依赖实现——`new Date('2024-01-01')` 按 UTC 解析，而 `'2024-01-01 00:00'` 按本地时间解析；
- 没有“纯日期”“纯时间”“时区”的概念区分，跨时区和夏令时计算全靠手工偏移。

Temporal 的类型拆分：

- `Temporal.Instant`：时间轴上的绝对点（时间戳语义）；
- `Temporal.PlainDate` / `PlainTime` / `PlainDateTime`：不含时区的“挂历/钟表”概念；
- `Temporal.ZonedDateTime`：带 IANA 时区的完整时刻，能正确处理夏令时切换；
- `Temporal.Duration`：时长，支持日历感知的运算。

```js
const d = Temporal.PlainDate.from('2024-01-31');
d.add({ months: 1 }); // 2024-02-29（自动钳制到月末，而不是溢出成 3 月 2 日）
```

落地边界：浏览器原生支持仍在推进中（Firefox 率先落地，其余内核跟进中），生产使用需要 `@js-temporal/polyfill`（体积几十 KB，需评估）；它与 `Date` API 不兼容，存量代码建议新模块先行、配合 codemod 渐进迁移。


**评分维度**：
- 不可变（30%）：避免修改现有对象
- 类型化（30%）：Instant/PlainDate/ZonedDateTime
- 时区（40%）：显式时区与夏令时

**常见错误**：
- 认为 Temporal 已原生广泛支持
- 把 Temporal 和 Moment.js 混为一谈
- 忽略 Temporal 的 API 与 Date 不兼容需要迁移成本

**口头回答版**：
> Temporal API 提供不可变、类型化、纳秒精度的日期时间处理，解决原生 Date 的时区和可变性痛点。

<a id="FB-01-SC-P-002"></a>
### FB-01-SC-P-002：设计一个前端路由拦截与权限校验系统

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：01 JavaScript
**标签**：路由拦截、权限校验、前端路由、设计
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请设计一个支持白名单、角色、异步权限拉取和降级处理的路由守卫系统。

**参考答案**：

核心结论：权限校验必须前置到**全局路由守卫**（在导航确认前拦截），权限数据按“白名单 + 登录态 + 角色/权限点”三层模型组织，异步拉取要做缓存与并发去重，失败路径要有明确降级。

方案结构：

1. **路由元信息**：路由表上声明静态元数据——`meta: { public: true }` 表示白名单，`meta: { roles: ['admin'] }` 或 `meta: { permission: 'order:export' }` 表示访问门槛，守卫据此做判断。
2. **全局守卫**：`beforeEach` 中依次短路——白名单直接放行 → 无 token 跳登录页（带 `redirect` 参数便于回跳）→ 本地无权限信息则先拉取 → 按角色/权限点比对，不通过则跳 403。
3. **异步权限服务**（缓存 + 并发去重 + 失败可重试）：

```js
let permPromise = null;
function getPermissions() {
  if (!permPromise) {
    permPromise = api.fetchPermissions()
      .catch(err => { permPromise = null; throw err; }); // 失败清缓存，允许下次重试
  }
  return permPromise;
}
```

4. **降级与兜底**：权限接口超时/5xx 时不阻塞整个应用——进入“安全降级态”，只放行公共页和本地可判断的页面并提示重试；守卫逻辑整体包 try/catch，异常时跳登录页而不是让导航卡死。
5. **按钮级权限**：路由放行后，页面内用指令/组件（如 `v-permission`）按权限点控制按钮显隐，与服务端最终鉴权形成前后双保险。

取舍说明：权限信息采用“登录后拉取一次 + 变更后主动刷新”的策略，不做每次导航都请求；菜单由后端按权限下发，前端只渲染不硬编码，避免权限模型改动要发版。


**评分维度**：
- 拦截点（30%）：全局/路由/组件守卫
- 权限模型（30%）：角色、资源、动态拉取
- 降级与缓存（40%）：无权限跳转、权限缓存

**常见错误**：
- 在组件内才做权限校验，导致路由已切换
- 每次路由都同步请求权限接口造成阻塞
- 没有处理权限校验异常导致页面卡死

**口头回答版**：
> 路由拦截与权限校验系统应在全局守卫中根据角色/权限判断，支持异步拉取并做降级和缓存。
---

<a id="FB-01-PE-P-001"></a>
### FB-01-PE-P-001：V8 引擎是如何执行 JavaScript 的？解释 Ignition、TurboFan、隐藏类、内联缓存。

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
V8 引擎是如何执行 JavaScript 的？解释 Ignition、TurboFan、隐藏类、内联缓存。。

**参考答案**：

- V8 执行流程：源代码 → 词法/语法分析生成 AST → Ignition 解释器生成字节码并执行 → TurboFan 对热点代码编译为优化机器码。
- Ignition：解释执行字节码，节省内存。
- TurboFan：基于类型反馈做推测优化，生成高性能机器码；若假设被打破则反优化。
- 隐藏类（Hidden Class）：V8 为结构相同的对象创建共享的隐藏类，属性按偏移访问，加速查找。
- 内联缓存（Inline Caching）：缓存属性访问的位置，避免重复查找。

优化建议：
- 对象初始化时声明完整属性，避免动态增删。
- 函数参数类型保持稳定，避免反优化。

**评分维度**：
- 执行流程完整（30%）。
- Ignition/TurboFan 作用（20%）。
- 隐藏类和内联缓存解释（30%）。
- 能给出性能优化建议（20%）。

---

**常见错误**：

- 认为 V8 把 JS 源码直接编译成机器码执行，说不出“AST → Ignition 字节码 → TurboFan 优化机器码”的流水线，也不知道字节码的意义是兼顾启动速度与内存占用。
- 认为隐藏类是开发者可见的类——它是 V8 内部为“形状相同”的对象共享的结构描述；动态增删属性（`delete obj.x`、不按声明顺序赋值）会打散隐藏类、退化为字典模式的慢属性。
- 只讲优化不讲反优化（deopt）：TurboFan 基于类型反馈做推测编译，一旦函数收到的实参类型变了（如一会儿 number 一会儿 string），就会丢弃优化机器码回退到字节码。
- 把内联缓存（IC）说成“缓存函数返回值”——IC 缓存的是**属性在对象中的偏移位置**（及方法查找结果），分单态/多态/超态，单态最快。


**口头回答版**：
> - V8 执行流程：源代码 → 词法/语法分析生成 AST → Ignition 解释器生成字节码并执行 → TurboFan 对热点代码编译为优化机器码。 - Ignition：解释执行字节码，节省内存。 - TurboFan：基于类型反馈做推测优化，生成高性能机器码；若假设被打破则反优化。 - 隐藏类（Hidden Class）：V8 为结构相同的对象创建共享的隐藏类，属性按偏移访问，加速查找。

---

<a id="FB-01-SD-P-001"></a>

---

<a id="FB-01-SD-P-001"></a>
### FB-01-SD-P-001：设计一个支持取消的 Promise，并解释实现原理。

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
设计一个支持取消的 Promise，并解释实现原理。。

**参考答案**：

可以通过包装 Promise 并暴露 `abort` 方法实现。

```js
function makeCancelable(promise) {
  let rejected = false;
  const wrapped = new Promise((resolve, reject) => {
    promise.then(
      value => rejected ? reject({ canceled: true }) : resolve(value),
      reason => rejected ? reject({ canceled: true }) : reject(reason)
    );
  });
  return {
    promise: wrapped,
    cancel() { rejected = true; }
  };
}
```

更好的方式是使用 AbortController（现代浏览器/Node）。

**评分维度**：
- 提供可取消的封装思路（37%）。
- 能处理异步结果到来后的取消（38%）。
- 提到 AbortController 标准方案（25%）。

---

**常见错误**：

- 认为取消后底层异步操作（fetch、定时器）也随之停止——包装方案只是让包装 Promise 以 `canceled` reject，原始 Promise 和网络/定时器副作用仍在运行；真正中断需要 `AbortController` 把 `signal` 传给 fetch 等底层 API。
- 没处理“结果晚到”的竞态：`cancel()` 之后结果才到达时说不清谁先谁后——正确做法是在 settle 回调里统一检查 `canceled` 标志，而不是在 `cancel()` 里直接 reject。
- 让取消后的 Promise 永远 pending（既不 resolve 也不 reject），导致调用方 `await` 挂起、`.finally` 不执行，清理逻辑和资源释放全部失效。
- 试图给原生 Promise 实例“加”一个 cancel 方法——原生 Promise 一旦创建不可取消，只能返回 `{ promise, cancel }` 这样的新包装对象。


**口头回答版**：
> 可以通过包装 Promise 并暴露 abort 方法实现。 （代码示例） 更好的方式是使用 AbortController（现代浏览器/Node）。

---

<a id="FB-01-CD-P-004"></a>

---

<a id="FB-01-CD-P-004"></a>
### FB-01-CD-P-004：如何实现一个响应式系统（类似 Vue3 的 reactive）？

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何实现一个响应式系统（类似 Vue3 的 reactive）。

**参考答案**：

核心：使用 Proxy 拦截对象的 get/set，在 get 时收集依赖，在 set 时触发依赖。

```js
let activeEffect = null;
function effect(fn) {
  activeEffect = fn;
  fn();
  activeEffect = null;
}

function reactive(obj) {
  return new Proxy(obj, {
    get(target, key) {
      track(target, key);
      return target[key];
    },
    set(target, key, value) {
      target[key] = value;
      trigger(target, key);
      return true;
    }
  });
}

const depsMap = new WeakMap();
function track(target, key) {
  if (!activeEffect) return;
  let dep = depsMap.get(target);
  if (!dep) { dep = new Map(); depsMap.set(target, dep); }
  let effects = dep.get(key);
  if (!effects) { effects = new Set(); dep.set(key, effects); }
  effects.add(activeEffect);
}
function trigger(target, key) {
  const dep = depsMap.get(target);
  if (!dep) return;
  const effects = dep.get(key);
  effects && effects.forEach(fn => fn());
}

const state = reactive({ count: 0 });
effect(() => console.log(state.count));
state.count++; // 触发重新执行
```

**评分维度**：
- 使用 Proxy 拦截（20%）。
- 收集依赖与触发依赖逻辑正确（40%）。
- 使用 WeakMap/Map/Set 组织依赖（20%）。
- 提到嵌套对象、数组、computed 等可扩展点（20%）。

---

**常见错误**：

- `set` trap 里先 `trigger` 再赋值（订阅者读到旧值），或漏掉 `return true`——严格模式下 Proxy 的 set 返回 falsy 会直接抛 TypeError。
- `effect` 用单个全局变量存当前副作用，没处理嵌套 effect（effect 回调里再注册 effect），`activeEffect` 被覆盖后依赖收集错乱——正确做法是用栈保存和恢复。
- `get` 时直接返回 `target[key]`，嵌套对象不是 reactive，修改 `state.a.b` 不会触发更新——需要在 get 中对对象值递归 `reactive`（或懒代理）。
- 用普通 `Map` 存 target → deps 映射而不是 `WeakMap`，被代理对象永远无法被 GC，造成内存泄漏；trigger 时直接遍历正在增删的 Set 还可能死循环（Vue3 会复制一份再执行）。


**口头回答版**：
> 核心：使用 Proxy 拦截对象的 get/set，在 get 时收集依赖，在 set 时触发依赖。

---

<a id="FB-01-CO-P-007"></a>

---

<a id="FB-01-CO-P-007"></a>
### FB-01-CO-P-007：解释 JavaScript 的模块循环依赖问题，ESM 和 CommonJS 分别是如何处理的？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
解释 JavaScript 的模块循环依赖问题，ESM 和 CommonJS 分别是如何处理的。

**参考答案**：

循环依赖：A 依赖 B，B 又依赖 A。

CommonJS：
- 加载时先执行部分 A，遇到 `require(B)` 转去执行 B；B 中又 `require(A)`，此时 A 的 `module.exports` 可能是不完整对象，B 拿到的是半成品；B 执行完回到 A。
- 由于输出的是拷贝，B 对 A 的修改不会反映到 A 的后续执行。

ESM：
- 编译阶段先构建依赖图，再执行模块。
- 循环依赖时，模块的导出绑定是活的引用，后执行的模块修改会影响先执行模块的引用。
- 但仍需避免在模块顶层就使用对方未初始化的导出。

**评分维度**：
- 解释循环依赖现象（20%）。
- CommonJS 执行过程和拷贝问题（30%）。
- ESM 静态分析与活绑定（30%）。
- 能给出避免循环依赖的建议（20%）。

---

**常见错误**：

- 认为 ESM 循环依赖“没有坑”——活绑定只保证**最终**能拿到值；在模块顶层立即读取对方尚未执行的 `let`/`const` 导出，会触发 TDZ 抛 `ReferenceError`。
- 认为 CommonJS 循环依赖时拿到的一定是 `undefined`——实际拿到的是**当时的 `module.exports` 半成品对象**：引用之后挂载的属性可见，但 `require` 时刻之后被整体替换的导出不会反映回来。
- 建议“改用 ESM 就能根治循环依赖”，不提真正的治理手段：提取公共模块、依赖倒置（注入替代直接 import）、用 madge / dependency-cruiser 在 CI 中检测环。
- 解释不清为什么把 `require` 挪进函数体（延迟到使用时再取）可以规避 CommonJS 的半成品问题——因为那时对方模块已执行完毕，缓存里是完整导出。


**口头回答版**：
> 循环依赖：A 依赖 B，B 又依赖 A。 CommonJS： - 加载时先执行部分 A，遇到 require(B) 转去执行 B；B 中又 require(A)，此时 A 的 module.exports 可能是不完整对象，B 拿到的是半成品；B 执行完回到 A。 - 由于输出的是拷贝，B 对 A 的修改不会反映到 A 的后续执行。 ESM： - 编译阶段先构建依赖图，再执行模块。

---

<a id="FB-01-CP-P-001"></a>

---

<a id="FB-01-CP-P-001"></a>
### FB-01-CP-P-001：解释一下 Proxy 和 Reflect，为什么 Vue3 选择 Proxy 而不是 Object.defineProperty？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
解释一下 Proxy 和 Reflect，为什么 Vue3 选择 Proxy 而不是 Object.defineProperty。

**参考答案**：

- Proxy：代理对象，可拦截 13 种基本操作（get、set、has、deleteProperty、ownKeys 等）。
- Reflect：提供与 Proxy 处理器对应的方法，规范对象操作，返回值便于判断成功/失败。

Vue3 选择 Proxy 的原因：
- `Object.defineProperty` 只能监听已有属性的 get/set，无法监听新增/删除属性、数组索引、Map/Set 等。
- Proxy 可以监听更多操作，性能更好，API 更自然。
- Proxy 监听的是整个对象，不需要递归遍历初始化所有属性。

**评分维度**：
- Proxy/Reflect 基本概念（37%）。
- 列出 defineProperty 的局限（38%）。
- 说明 Proxy 的优势（25%）。

---

**常见错误**：

- 说 `Object.defineProperty` “完全监听不到数组”——它能监听已有索引的读写，监听不到的是**索引新增、`length` 修改和 `push` 等方法调用**，Vue2 因此重写了数组的 7 个变更方法。
- 笼统地说 Proxy“性能更好”——Proxy 每次访问都有 trap 开销，真正优势是**惰性**：只在 get 到时才递归代理嵌套对象；而 defineProperty 初始化时就要递归遍历全部属性，大对象首屏成本高。
- 在 `get`/`set` trap 里用 `target[key]` 直接读写而不把 `receiver` 传给 `Reflect.get/set`——经过原型链访问时 getter/setter 里的 `this` 会指错对象。
- 认为 Proxy 可以透明代理一切对象——代理 `Map`/`Set`/`Date` 等有内部槽的对象时，调用其方法会因 `this` 缺少内部槽而抛错（如 `Map.prototype.get called on incompatible receiver`），Vue3 中需要特殊处理。


**口头回答版**：
> - Proxy：代理对象，可拦截 13 种基本操作（get、set、has、deleteProperty、ownKeys 等）。 - Reflect：提供与 Proxy 处理器对应的方法，规范对象操作，返回值便于判断成功/失败。 Vue3 选择 Proxy 的原因： - Object.defineProperty 只能监听已有属性的 get/set，无法监听新增/删除属性、数组索引、Map/Set 等。 - Proxy 可以监听更多操作，性能更好，API 更自然。

---

<a id="FB-01-SD-P-002"></a>

---

<a id="FB-01-SD-P-002"></a>
### FB-01-SD-P-002：如何设计一个高可靠的前端埋点 SDK？从错误监控、性能采集、数据上报等角度分析。

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何设计一个高可靠的前端埋点 SDK？从错误监控、性能采集、数据上报等角度分析。。

**参考答案**：

错误监控：
- `window.onerror` 捕获同步/运行时错误。
- `window.addEventListener('error')` 捕获资源加载错误。
- `window.addEventListener('unhandledrejection')` 捕获未处理 Promise 拒绝。
- 使用 Error Boundary（React）等框架能力。

性能采集：
- Performance API：`performance.timing`、`PerformanceObserver`。
- 采集 FCP、LCP、CLS、TTFB、FID 等 Web Vitals。

数据上报：
- 使用 `navigator.sendBeacon` 或图片 `src` 进行可靠上报。
- 合并批量上报，失败重试，本地队列持久化（localStorage/IndexedDB）。
- 采样率控制、敏感信息脱敏。

SDK 设计：
- 插件化架构，按需加载。
- 兼容旧浏览器，错误自愈。
- 不阻塞业务主线程。

**评分维度**：
- 错误监控手段完整（30%）。
- 性能指标与 API 正确（30%）。
- 上报机制考虑可靠性（30%）。
- SDK 架构设计合理（10%）。

---

**常见错误**：

- 只监听 `window.onerror`，漏掉资源加载错误（需 `addEventListener('error', ..., true)` 在捕获阶段监听）和未处理的 Promise rejection（`unhandledrejection`），线上大量错误采不到。
- 每条埋点/错误都即时发请求，流量高峰时打爆服务端还拖慢页面——没有批量合并、`sendBeacon`（页面卸载时可靠发送）、失败重试加本地队列（localStorage/IndexedDB）的兜底设计。
- 不做去重和采样：同一错误应按指纹（message + stack 前 N 行）聚合，PV 级埋点按比例采样，否则存储和告警成本失控。
- 忽略数据合规与脱敏，把 URL 中的 token、表单里的手机号/身份证等敏感信息原样上报。


**口头回答版**：
> 错误监控： - window.onerror 捕获同步/运行时错误。 - window.addEventListener('error') 捕获资源加载错误。 - window.addEventListener('unhandledrejection') 捕获未处理 Promise 拒绝。 - 使用 Error Boundary（React）等框架能力。

---

<a id="FB-01-CD-P-005"></a>

---

<a id="FB-01-CD-P-005"></a>
### FB-01-CD-P-005：手写一个符合 Promise/A+ 规范的 Promise，关键点有哪些？

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
手写一个符合 Promise/A+ 规范的 Promise，关键点有哪些。

**参考答案**：

核心实现结构：

```js
class MyPromise {
  constructor(executor) {
    this.state = 'pending';
    this.value = undefined;
    this.reason = undefined;
    this.onFulfilledCallbacks = [];
    this.onRejectedCallbacks = [];

    const resolve = (value) => {
      if (this.state === 'pending') {
        this.state = 'fulfilled';
        this.value = value;
        this.onFulfilledCallbacks.forEach((fn) => fn());
      }
    };

    const reject = (reason) => {
      if (this.state === 'pending') {
        this.state = 'rejected';
        this.reason = reason;
        this.onRejectedCallbacks.forEach((fn) => fn());
      }
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }

  then(onFulfilled, onRejected) {
    // 返回新 Promise，用 queueMicrotask 异步执行回调
    // 处理 thenable、循环引用、异常等情况
  }
}
```

关键点：
1. 三种状态，状态只能从 pending 变为 fulfilled/rejected，且不可逆。
2. `then` 必须返回新的 Promise，支持链式调用。
3. `then` 回调必须异步执行（微任务）。
4. 处理 thenable：如果回调返回值是对象/函数且有 `then` 方法，按 Promise 处理。
5. 防止循环引用：`promise2 === x` 时抛出 TypeError。
6. `catch` 是 `then(null, onRejected)` 的语法糖。

**评分维度**：
- 状态机设计正确（25%）。
- then 返回新 Promise 并异步执行（25%）。
- 处理 thenable 和循环引用（25%）。
- 能说明微任务与链式调用原理（25%）。

---

**常见错误**：

- `then` 的回调同步执行（直接 `onFulfilled(this.value)`），违反 Promise/A+ 2.2.4——回调必须异步（微任务）执行，否则 `p.then(fn); console.log(1)` 的输出顺序会反掉。
- `then` 里直接 `resolve(this.value)` 而不返回新 Promise，链式调用断裂；或不实现 `[[Resolve]](promise2, x)` 过程，回调返回 thenable 时不展开。
- thenable 解析忘记 `called` 防重入锁：恶意 thenable 连续调用 `resolve(1); reject(2)` 时必须只采纳第一次，否则状态被反复改写。
- 不做 `x === promise2` 的循环引用检测，`let p2 = p1.then(() => p2)` 这种自引用会无限递归爆栈，而不是按规范抛 `TypeError: Chaining cycle detected`。


**口头回答版**：
> 核心实现结构： （代码示例） 关键点： 1. 三种状态，状态只能从 pending 变为 fulfilled/rejected，且不可逆。 2. then 必须返回新的 Promise，支持链式调用。 3. then 回调必须异步执行（微任务）。 4. 处理 thenable：如果回调返回值是对象/函数且有 then 方法，按 Promise 处理。

---

<a id="FB-01-CO-P-008"></a>

---

<a id="FB-01-CO-P-008"></a>
### FB-01-CO-P-008：什么是 Iterator / Iterable 协议？如何让一个对象支持 `for…of`？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是 Iterator / Iterable 协议？如何让一个对象支持 `for…of`。

**参考答案**：

Iterable Protocol：对象必须实现 `Symbol.iterator` 方法，返回一个 Iterator。

Iterator Protocol：Iterator 必须实现 `next()` 方法，返回 `{ value, done }`。

让对象支持 `for…of`：

```js
const obj = {
  data: [1, 2, 3],
  [Symbol.iterator]() {
    let index = 0;
    return {
      next: () => ({
        value: this.data[index],
        done: index++ >= this.data.length
      })
    };
  }
};

for (const x of obj) console.log(x); // 1 2 3
```

内置可迭代对象：`Array`、`String`、`Map`、`Set`、`TypedArray`、`arguments`、`NodeList` 等。`Object` 默认不可迭代。

**评分维度**：
- 解释 Iterable 与 Iterator 区别（30%）。
- 能手写 Symbol.iterator 实现（40%）。
- 能列举内置可迭代对象并说明 Object 默认不可迭代（30%）。

---

**常见错误**：

- 手写的 `Symbol.iterator` 直接返回 `{ value, done }` 而不是带 `next()` 方法的迭代器对象，`for...of` 一迭代就抛 `TypeError: next is not a function`。
- `next()` 返回值的 `done` 与 `value` 关系搞反——`done: true` 时 `value` 会被 `for...of` 丢弃，导致最后一个元素丢失。
- 认为普通对象可以直接 `for...of`——`Object` 没有实现 `Symbol.iterator`，必须用 `Object.keys/values/entries` 转换，或自行实现迭代协议。
- 混淆 `Symbol.iterator` 与 `Symbol.asyncIterator`，试图用 `for...of` 遍历异步数据源（应使用 `for await...of` 与异步迭代器）。


**口头回答版**：
> Iterable Protocol：对象必须实现 Symbol.iterator 方法，返回一个 Iterator。 Iterator Protocol：Iterator 必须实现 next() 方法，返回 { value, done }。 让对象支持 for…of： （代码示例） 内置可迭代对象：Array、String、Map、Set、TypedArray、arguments、NodeList 等。 Object 默认不可迭代。

---

<a id="FB-01-SC-P-001"></a>

---

<a id="FB-01-SC-P-001"></a>
### FB-01-SC-P-001：什么是 Error Cause？在实际项目中如何构建分层的错误处理体系？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：01 JavaScript
**标签**：es6、Promise、事件循环、异步、this
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是 Error Cause？在实际项目中如何构建分层的错误处理体系。

**参考答案**：

Error Cause 是 ES2022 引入的能力，允许在创建 Error 时通过 `cause` 选项保留原始错误：

```js
throw new Error('订单查询失败', { cause: originalError });
```

上层捕获后可通过 `err.cause` 追溯根因，避免错误信息被吞掉。

分层错误处理体系：

1. **业务层**：对可预期错误做友好提示、降级、重试。如表单校验失败、网络超时提示。
2. **框架层**：React Error Boundary / Vue errorHandler 捕获渲染期错误，防止白屏。
3. **全局层**：`window.onerror` / `unhandledrejection` 捕获未处理错误并上报 Sentry。

建议：
- 自定义错误类，按业务域携带 code、level 等元信息。
- 用户提示与开发日志分离。
- 关键路径（支付、下单）提供兜底和回滚。

**评分维度**：
- 解释 Error Cause 用法（30%）。
- 能描述三层错误处理体系（40%）。
- 提到自定义错误类和监控上报（30%）。

---
---

> **领域编号**：F01 JavaScript  
> **最后更新**：2026-06-24

**常见错误**：

- 层层 `catch` 后只 `throw new Error('操作失败')`，不通过 `cause` 保留原始错误，堆栈和根因被吞掉，线上排查时错误链断裂。
- 所有错误都在全局 `window.onerror` / `unhandledrejection` 里一把抓，业务层对预期内错误（表单校验失败、接口 4xx）不做就地处理，用户看到的全是技术性报错。
- `catch` 后只 `console.log` 吞掉异常，既不上报也不重抛，监控平台完全感知不到故障发生。
- 自定义错误只带一个 `message` 字符串，不带 `code`、`level` 和业务上下文，无法按错误码做差异化处理（如 401 跳登录、500 触发告警）。


**口头回答版**：
> Error Cause 是 ES2022 引入的能力，允许在创建 Error 时通过 cause 选项保留原始错误： （代码示例） 上层捕获后可通过 err.cause 追溯根因，避免错误信息被吞掉。 分层错误处理体系： 1. 业务层：对可预期错误做友好提示、降级、重试。 如表单校验失败、网络超时提示。 2. 框架层：React Error Boundary / Vue errorHandler 捕获渲染期错误，防止白屏。

---

## 架构题（5 道）{#architect}

<a id="FB-01-SD-R-001"></a>
### FB-01-SD-R-001：如何设计一个前端代码执行沙箱？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：01 JavaScript、05 Web 安全、25 系统架构设计
**标签**：沙箱、安全、代码执行、iframe、Web Worker
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
假设你的平台需要运行用户提交的 JavaScript 代码（例如在线代码编辑器、低代码平台、面试题在线运行），如何设计一个安全沙箱？

**参考答案**：

核心目标：隔离用户代码，防止 XSS、数据窃取、恶意请求、资源耗尽。

方案对比：

| 方案 | 优点 | 缺点 |
|------|------|------|
| `with` + Proxy | 轻量 | 隔离不彻底，可逃逸 |
| `iframe` + `sandbox` | 浏览器原生隔离 | 通信复杂，性能一般 |
| Web Worker + 受控 API | 无 DOM 访问，线程隔离 | 无法操作 DOM |
| 服务端容器（Docker） | 完全隔离 | 成本高，延迟大 |
| WebAssembly 解释器 | 可完全控制执行环境 | 实现复杂 |

推荐架构（前端沙箱）：

1. **第一层：iframe sandbox**：
   - `<iframe sandbox="allow-scripts">`
   - 独立 origin，限制表单提交、弹窗、导航。

2. **第二层：CSP**：
   - 设置 `Content-Security-Policy: default-src 'none'; script-src 'unsafe-inline'`
   - 禁止外部资源加载。

3. **第三层：受控 API 白名单**：
   - 通过 `postMessage` 提供受控 API。
   - 拦截 `fetch`、`XMLHttpRequest`、`localStorage`。

4. **第四层：资源限制**：
   - 超时中断（用 Worker + Atomics 或 Service Worker）。
   - 内存/CPU 使用监控。

5. **第五层：服务端兜底**：
   - 高危操作（如网络请求、文件系统）必须走服务端鉴权。

**评分维度**：
- 识别安全风险（XSS、数据泄露、资源耗尽）（25%）
- 提出多层隔离方案（30%）
- 比较不同沙箱方案优劣（25%）
- 提到 iframe sandbox / CSP / 受控 API（20%）

**常见错误**：
- 认为 eval + try-catch 就是沙箱
- 忽略同源策略和 postMessage 安全性

**延伸追问**：
- 如何防止用户代码执行 `while(true)` 导致页面卡死？
- 如果需要沙箱内操作 DOM，有哪些方案？

**口头回答版**：
> 核心目标：隔离用户代码，防止 XSS、数据窃取、恶意请求、资源耗尽。 | 方案 | 优点 | 缺点 | |------|------|------| | with + Proxy | 轻量 | 隔离不彻底，可逃逸 |

---

<a id="FB-01-SD-R-002"></a>
### FB-01-SD-R-002：如何设计一个前端脚本加载器？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：01 JavaScript、25 系统架构设计、10 构建工具
**标签**：脚本加载、模块加载、动态加载、性能优化
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个前端脚本加载器，支持：

1. 动态加载 JS/CSS。
2. 支持并行加载和依赖管理。
3. 支持缓存和错误重试。
4. 支持加载超时控制。

**参考答案**：

```js
class ScriptLoader {
  constructor() {
    this.cache = new Map();
  }

  loadScript(url, options = {}) {
    const { timeout = 10000, retries = 1 } = options;

    if (this.cache.has(url)) {
      return this.cache.get(url);
    }

    const promise = this._doLoad(url, timeout, retries);
    this.cache.set(url, promise);
    return promise;
  }

  _doLoad(url, timeout, retries) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = url;
      script.async = true;

      const timer = setTimeout(() => {
        cleanup();
        this._retryOrReject(url, timeout, retries, reject);
      }, timeout);

      const cleanup = () => {
        clearTimeout(timer);
        script.onload = null;
        script.onerror = null;
      };

      script.onload = () => {
        cleanup();
        resolve();
      };

      script.onerror = () => {
        cleanup();
        this._retryOrReject(url, timeout, retries, reject);
      };

      document.head.appendChild(script);
    });
  }

  _retryOrReject(url, timeout, retries, reject) {
    if (retries > 0) {
      this._doLoad(url, timeout, retries - 1).then(resolve, reject);
    } else {
      reject(new Error(`Failed to load ${url}`));
    }
  }
}
```

架构要点：

1. **缓存**：避免重复加载同一脚本。
2. **依赖管理**：维护 DAG，拓扑排序后按顺序加载。
3. **错误处理**：网络失败重试、加载超时。
4. **性能**：支持 preload / prefetch、按需加载、并发加载无依赖脚本。
5. **安全**：校验 URL 白名单，防止加载恶意脚本。

**评分维度**：
- 实现基本加载逻辑（20%）
- 支持缓存（20%）
- 支持超时和重试（20%）
- 支持依赖管理思路（20%）
- 提到性能和安全优化（20%）

**常见错误**：
- 不处理重复加载
- 忽略 CSS 加载和 JS 加载的差异
- 没有超时控制

**延伸追问**：
- 如何实现 ES Module 的动态加载器？
- SystemJS 的设计思路是什么？

**口头回答版**：
> 缓存：避免重复加载同一脚本。 依赖管理：维护 DAG，拓扑排序后按顺序加载。 错误处理：网络失败重试、加载超时。 性能：支持 preload / prefetch、按需加载、并发加载无依赖脚本。

---

<a id="FB-01-SC-R-001"></a>
### FB-01-SC-R-001：在低代码平台中，如何安全执行用户自定义的 JavaScript 逻辑？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：01 JavaScript、52 低代码、05 Web 安全
**标签**：低代码、沙箱、DSL、安全、代码执行
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
在低代码平台中，用户可能需要写自定义校验、事件处理、数据转换逻辑。如何在保证安全的前提下执行这些用户代码？

**参考答案**：

整体策略：**限制能力 > 完全隔离**，根据风险等级选择执行环境。

方案 1：受限 DSL（推荐低风险场景）

- 不提供完整 JS，只提供表达式语言（如 JSON Schema 表达式、公式引擎）。
- 预定义函数白名单，禁止访问 DOM、网络、存储。

方案 2：Worker 沙箱

- 用户代码在 Web Worker 中运行，禁止访问主线程 DOM。
- 通过 `postMessage` 与主线程通信，所有 API 调用需白名单校验。

方案 3：iframe 沙箱

- 需要操作 DOM 时，使用 `sandbox="allow-scripts"` 的 iframe。
- 通过 `postMessage` 控制可访问能力。

方案 4：AST 静态分析 + 动态拦截

- 解析用户代码 AST，检测危险 API（eval、Function、fetch、document）。
- 运行时通过 Proxy 拦截全局对象访问。

安全要点：

1. 禁止 `eval`、`Function`、`setTimeout` 字符串形式。
2. 禁止访问 `window`、`document`、`localStorage` 等全局对象。
3. 所有外部调用走受控 API，记录审计日志。
4. 执行超时和内存限制。
5. 代码签名或版本控制，便于回滚。

**评分维度**：
- 识别低代码场景下的安全风险（25%）
- 提出 DSL / Worker / iframe 等多层方案（30%）
- 说明 API 白名单和审计机制（25%）
- 提到 AST 分析和运行时拦截（20%）

**常见错误**：
- 直接在前端主线程执行用户代码
- 只依赖 try-catch 做安全兜底

**延伸追问**：
- 如果用户需要访问平台上下文（如当前表单数据），如何安全传递？
- 如何设计一个可扩展的公式引擎？

**口头回答版**：
> 整体策略：限制能力 > 完全隔离，根据风险等级选择执行环境。 方案 1：受限 DSL（推荐低风险场景） - 不提供完整 JS，只提供表达式语言（如 JSON Schema 表达式、公式引擎）。 - 预定义函数白名单，禁止访问 DOM、网络、存储。

---

<a id="FB-01-CP-R-001"></a>
### FB-01-CP-R-001：从架构师角度，如何为大型前端团队制定 JavaScript 代码规范？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：01 JavaScript、22 部署与 SRE、38 团队领导力
**标签**：代码规范、ESLint、TypeScript、团队治理、架构决策
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
作为前端架构师，你需要为一个 100+ 人的大型前端团队制定 JavaScript 代码规范。请从 tooling、流程、文化三个维度说明你的方案。

**参考答案**：

1. **Tooling（工具层）**：
   - 使用 TypeScript 作为默认语言，减少运行时错误。
   - 统一 ESLint + Prettier 配置，使用 `@eslint/js` + `typescript-eslint`。
   - 引入 Husky + lint-staged，提交前自动格式化。
   - 使用 SonarQube / CodeClimate 做代码质量门禁。
   - 自定义 ESLint 插件，约束团队特定规则（如禁止直接操作 DOM、强制使用设计系统组件）。

2. **流程层**：
   - 规范纳入 CI，MR 必须 lint 通过。
   - Code Review Checklist 中包含规范项。
   - 定期（每季度）Review 规范，根据团队反馈调整。
   - 规范变更通过 RFC 流程，避免频繁变动。

3. **文化层**：
   - 编写《前端开发手册》，用案例说明为什么这样写。
   - 设立"规范Owner"，负责解释和推广。
   - 将规范遵守情况纳入技术考核，但不作为唯一指标。
   - 鼓励团队提出改进建议，保持规范的活力。

**评分维度**：
- tooling 方案具体可行（35%）
- 流程设计完整（35%）
- 文化推广思路清晰（30%）

**常见错误**：
- 只讲 ESLint 配置，忽略流程和文化
- 规范过于严苛，导致团队抵触

**延伸追问**：
- 如何处理遗留代码的规范迁移？
- 当规范与业务交付冲突时，如何取舍？

**口头回答版**：
> Tooling（工具层）： - 使用 TypeScript 作为默认语言，减少运行时错误。 - 统一 ESLint + Prettier 配置，使用 @eslint/js + typescript-eslint。 - 引入 Husky + lint-staged，提交前自动格式化。

---

---

<a id="FB-01-SD-R-003"></a>
### FB-01-SD-R-003：如何设计一个前端错误监控 SDK？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：01 JavaScript、30 可观测性
**标签**：错误监控、SDK、可观测性、前端工程化
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
假设你需要为一个大中型前端项目设计一个错误监控 SDK，用于收集、上报和分析线上错误。请从采集、上报、采样、上下文、存储与展示等维度说明你的设计方案。

**参考答案**：

一个完整的前端错误监控 SDK 可分为五层：

1. **采集层（Capture）**
   - 监听全局错误：
     - `window.onerror`：捕获 JavaScript 运行时异常。
     - `window.addEventListener('error', ...)`：捕获资源加载错误（图片、脚本、CSS）。
     - `window.addEventListener('unhandledrejection', ...)`：捕获未处理的 Promise 拒绝。
   - 框架集成：
     - Vue：`Vue.config.errorHandler`
     - React：`ErrorBoundary` + `componentDidCatch`
   - 手动上报：`sdk.captureError(error, context)`。

2. **上下文层（Context）**
   - 每次错误都应附带丰富上下文，便于复现：
     - 用户/会话 ID、页面 URL、路由、浏览器版本、设备信息。
     - 错误堆栈、源码位置（需 Source Map 反解）。
     - 用户操作轨迹（breadcrumb）：点击、路由跳转、API 请求等。
     - 环境信息：release 版本、构建号。

3. **处理与采样层（Process & Sampling）**
   - 去重：根据错误指纹（message + stack 前 N 行）合并重复错误。
   - 采样：对高频错误按比例采样，避免流量洪峰。
   - 脱敏：过滤掉 URL 中的 token、手机号、身份证号等敏感字段。
   - 阈值：设置单用户/单会话错误上限，防止单个异常循环导致雪崩。

4. **上报层（Report）**
   - 优先使用 `navigator.sendBeacon`（页面关闭时可靠发送）。
   - 降级使用 `fetch` / `XMLHttpRequest`。
   - 批量上报：本地缓存多个错误后一次性发送，减少请求数。
   - 失败重试：指数退避，避免对服务端造成压力。

5. **存储与展示层（Storage & Visualization）**
   - 服务端按项目/版本/错误类型聚合，提供趋势图、影响用户数、首次/最近出现时间。
   - 告警：当错误量突增或出现 P0 错误时触发告警（钉钉/飞书/邮件）。
   - Source Map 管理：上传构建产物，线上堆栈映射回源码行列号。

架构示意图：

```
前端 SDK
  ├─ 采集（onerror / unhandledrejection / 框架钩子）
  ├─ 上下文（user / url / stack / breadcrumb）
  ├─ 处理（去重 / 采样 / 脱敏）
  ├─ 上报（sendBeacon / fetch，批量+重试）
  └─ 服务端（聚合 / Source Map / 告警 / 看板）
```

**评分维度**：
- 错误采集完整性（25%）：是否覆盖 JS 异常、Promise 异常、资源错误、框架错误
- 上下文与可复现性（25%）：是否提到堆栈、Source Map、用户轨迹
- 采样与上报策略（25%）：是否考虑批量、采样、重试、页面关闭
- 性能与隐私（25%）：是否考虑 SDK 体积、异步加载、敏感信息脱敏

**常见错误**：
- 所有错误都同步即时上报，导致页面性能下降或请求阻塞。
- 只监听 `window.onerror`，忽略 Promise 和资源错误。
- 上报原始堆栈但不管理 Source Map，无法定位源码。
- 没有采样和限流，服务端被海量重复错误冲垮。

**延伸追问**：
- 如果错误发生在页面加载完成之前，SDK 如何确保不丢错误？
- 如何设计一个“用户录屏回放”能力来辅助错误复现？

**相关题目**：
- [FB-01-CO-B-015 JavaScript 异常处理](#FB-01-CO-B-015)
- [FB-01-SD-R-001 如何设计一个前端代码执行沙箱](#FB-01-SD-R-001)

**参考资源**：
- [Sentry 官方文档](https://docs.sentry.io/platforms/javascript/)
- [MDN - Reporting API](https://developer.mozilla.org/en-US/docs/Web/API/Reporting_API)

**口头回答版**：
> 一个完整的前端错误监控 SDK 可分为五层： 采集层（Capture） - window.onerror：捕获 JavaScript 运行时异常。 - window.addEventListener('error', ...)：捕获资源加载错误（图片、脚本、CSS）。