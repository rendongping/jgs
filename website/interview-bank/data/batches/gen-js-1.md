# 批次 gen-js-1 — JavaScript 域（01）新题

> 目标域：01 JavaScript。主题范围：数据类型与类型转换、作用域与变量提升、闭包、this 与绑定、原型链与继承。
> 共 30 题：基础 20（CO 9 / CA 7 / SC 4）+ 进阶 10（CO 6 / CA 3 / SC 1）。占位序号 901-930。

---

<a id="FB-01-CO-B-901"></a>
### FB-01-CO-B-901：`typeof` 和 `instanceof` 各自能判断什么？局限性是什么？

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
- [FB-01-CO-A-926 instanceof 的原理与手写实现](#FB-01-CO-A-926)

**参考资源**：
- [MDN - typeof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof)
- [MDN - instanceof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof)

**口头回答版**：
> typeof 返回字符串表示操作数类型，有 string、number、boolean、undefined、symbol、bigint、function、object 八种，其中 typeof null 是 object 属于历史 bug，数组也是 object 无法区分。instanceof 检查右侧构造函数的 prototype 是否在左侧对象的原型链上，但跨 iframe 失效，也不能判断原始值。精确判断用 Object.prototype.toString.call。

---

<a id="FB-01-CO-B-902"></a>
### FB-01-CO-B-902：为什么 `0.1 + 0.2 !== 0.3`？如何处理浮点数精度问题？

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
- [FB-01-CA-B-911 运算符隐式类型转换输出题](#FB-01-CA-B-911)

**参考资源**：
- [MDN - Number](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [0.30000000000000004.com](https://0.30000000000000004.com/)

**口头回答版**：
> JavaScript 数字是 IEEE 754 双精度浮点数，0.1 和 0.2 在二进制下是无限循环小数，存储时有截断误差，相加后得到 0.30000000000000004，所以不等于 0.3。处理方案：用 Number.EPSILON 做近似比较、金额换算成最小单位用整数计算、或用 decimal.js 等高精度库。另外尾数只有 52 位，安全整数上限是 2 的 53 次方减 1，超出用 bigint。

---

<a id="FB-01-CO-B-903"></a>
### FB-01-CO-B-903：字符串是不可变的意味着什么？`new String` 和字符串字面量有什么区别？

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
- [FB-01-CO-B-904 显式类型转换规则](#FB-01-CO-B-904)

**参考资源**：
- [MDN - String](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String)
- [MDN - 原始值](https://developer.mozilla.org/zh-CN/docs/Glossary/Primitive)

**口头回答版**：
> 字符串是原始值，创建后内容不可修改，所有方法如 slice、replace 都返回新字符串，直接给字符下标赋值会静默失败。字面量是 string 类型，new String 创建的是 object 包装对象，两者严格相等为 false，typeof 结果不同。字面量能调方法是因为引擎临时装箱。实践中不要使用 new String。

---

<a id="FB-01-CO-B-904"></a>
### FB-01-CO-B-904：`Number()`、`String()`、`Boolean()` 的显式转换规则是什么？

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
- [FB-01-CA-B-916 ToPrimitive 与 valueOf/toString](#FB-01-CA-B-916)

**参考资源**：
- [MDN - Number](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number)
- [MDN - 类型转换](https://developer.mozilla.org/zh-CN/docs/Glossary/Type_Conversion)

**口头回答版**：
> Number 对字符串整体解析，空字符串转 0，null 转 0，undefined 转 NaN，对象先经 valueOf、toString 转原始值再转数字。Boolean 只有 false、0、负 0、0n、空字符串、null、undefined、NaN 这几个假值，空数组、空对象、字符串 'false' 都是真。parseInt 从头解析到非法字符，Number 是整体解析；parseInt 要先字符串化参数，且应显式传进制。

---

<a id="FB-01-CO-B-905"></a>
### FB-01-CO-B-905：什么是作用域和作用域链？JavaScript 有哪几种作用域？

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
- [FB-01-CO-A-921 词法作用域与动态作用域](#FB-01-CO-A-921)

**参考资源**：
- [MDN - 作用域](https://developer.mozilla.org/zh-CN/docs/Glossary/Scope)

**口头回答版**：
> 作用域是变量的可访问范围，JavaScript 采用词法作用域，由代码定义位置决定。分为全局作用域、函数作用域、块级作用域和模块作用域。查找变量时沿作用域链由内向外逐层查找，直到全局，找不到抛 ReferenceError。内层同名变量会遮蔽外层变量。

---

<a id="FB-01-CO-B-906"></a>
### FB-01-CO-B-906：函数声明和函数表达式有什么区别？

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

<a id="FB-01-CO-B-907"></a>
### FB-01-CO-B-907：什么是 IIFE？它和闭包有什么关系？ES6 之后还需要它吗？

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
- [FB-01-CO-B-906 函数声明和函数表达式的区别](#FB-01-CO-B-906)

**参考资源**：
- [MDN - IIFE](https://developer.mozilla.org/zh-CN/docs/Glossary/IIFE)

**口头回答版**：
> IIFE 是定义后立即执行的函数表达式，必须用括号把函数转成表达式。它创建独立作用域，ES5 时代用于避免全局污染和实现模块模式：IIFE 提供私有作用域，内部返回的函数引用私有变量形成闭包，外部只能通过公开接口操作私有状态。ES6 之后块级作用域和模块取代了大部分用途，但打包产物和一次性初始化脚本里仍能看到它。

---

<a id="FB-01-CO-B-908"></a>
### FB-01-CO-B-908：为什么把对象方法赋值给变量再调用，`this` 会丢失？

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
- [FB-01-SC-B-918 回调中 this 丢失的排查与修复](#FB-01-SC-B-918)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> this 的隐式绑定在调用时才确定，obj.method() 形式中 this 指向 obj；但把方法引用赋给变量后单独调用，就丢失了调用者信息，退化为默认绑定，严格模式下 this 是 undefined。常见丢失场景有赋值、回调传参、解构。修复方法：bind 硬绑定、调用处用箭头函数包装、或定义时使用箭头函数字段。

---

<a id="FB-01-CO-B-909"></a>
### FB-01-CO-B-909：`call`、`apply`、`bind` 的区别和使用场景是什么？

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
- [FB-01-CO-A-924 硬绑定与软绑定](#FB-01-CO-A-924)

**参考资源**：
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> call 和 apply 都立即执行并指定 this，区别是 call 参数逐个传、apply 参数用数组传；bind 不立即执行，返回绑定了 this 的新函数，还能预置参数实现偏应用。call 适合参数少的显式调用，apply 适合参数已是数组的场景，bind 适合事件回调和定时器这类需要稍后执行且固化 this 的场景。

---

<a id="FB-01-CA-B-910"></a>
### FB-01-CA-B-910：下面代码的输出是什么？（typeof 与类型判断综合）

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
- [FB-01-CO-B-901 typeof 与 instanceof 的区别与局限](#FB-01-CO-B-901)
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)

**参考资源**：
- [MDN - typeof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof)

**口头回答版**：
> 关键点：typeof typeof 1 是 string，因为内层结果已是字符串；typeof NaN 是 number；typeof null 是 object 的历史 bug；数组 instanceof Object 为 true 因为原型链向上可达；null 和原始字符串 instanceof 任何构造函数都是 false，因为 null 没有原型链、'a' 是原始值不是 String 实例。

---

<a id="FB-01-CA-B-911"></a>
### FB-01-CA-B-911：下面代码的输出是什么？（`+`、`-` 运算符的隐式转换）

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
- [FB-01-CO-B-904 显式类型转换规则](#FB-01-CO-B-904)
- [FB-01-CA-B-916 ToPrimitive 与 valueOf/toString](#FB-01-CA-B-916)

**参考资源**：
- [MDN - 加法运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Addition)

**口头回答版**：
> 加号有一侧是字符串就拼接，否则两侧转数字；减、乘、除一律转数字；一元加号等价于 Number。所以 '5'+3 是 '53'，'5'-3 是 2。null 转数字是 0，undefined 是 NaN。数组参与运算先经 toString 转成逗号连接的字符串，所以 [1]+[2] 是 '12'，[1]-[2] 是 -1。

---

<a id="FB-01-CA-B-912"></a>
### FB-01-CA-B-912：下面代码的输出是什么？（作用域遮蔽与参数提升）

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
- [FB-01-CO-B-905 作用域与作用域链](#FB-01-CO-B-905)

**参考资源**：
- [MDN - var 提升](https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting)

**口头回答版**：
> foo 里 var x 声明提升到函数顶部，遮蔽了全局 x，所以第一行是 undefined，赋值后输出 2；函数内的 x 是局部绑定，全局仍是 1。bar 里形参 a 进入函数时已初始化为 10，体内重复的 var a 声明被忽略不会重置，所以先输出 10 再输出 3。如果换成 let，foo 第一行会因 TDZ 抛 ReferenceError。

---

<a id="FB-01-CA-B-913"></a>
### FB-01-CA-B-913：下面代码的输出是什么？（闭包是否共享同一个变量）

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

<a id="FB-01-CA-B-914"></a>
### FB-01-CA-B-914：下面代码的输出是什么？（this 的隐式绑定与绑定丢失）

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
- [FB-01-CO-B-908 为什么方法赋值后 this 会丢失](#FB-01-CO-B-908)
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)
- [FB-01-CA-A-927 this 绑定优先级综合](#FB-01-CA-A-927)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> user.greet() 隐式绑定输出 Tom；提取引用后单独调用 g() 丢失绑定，严格模式 this 是 undefined，访问属性抛 TypeError；obj2.g() 虽然函数来自 user，但隐式绑定看调用点，输出 Jerry；箭头函数没有自己的 this，继承定义处词法 this，对象字面量不构成作用域，所以输出 undefined。

---

<a id="FB-01-CA-B-915"></a>
### FB-01-CA-B-915：下面代码的输出是什么？（原型属性遮蔽与属性检查）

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
- [FB-01-CA-A-928 原型继承综合输出题](#FB-01-CA-A-928)

**参考资源**：
- [MDN - 对象属性的继承](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

**口头回答版**：
> 实例自有属性 name 遮蔽原型上的 name，所以先输出 Tom 和 hi Tom；delete 只删自有属性，之后沿原型链读到 proto。hasOwnProperty 只查自身所以是 false，in 运算符查整条原型链所以 name 和 sayHi 都是 true；p.constructor 也来自原型链，等于 Person。

---

<a id="FB-01-CA-B-916"></a>
### FB-01-CA-B-916：下面代码的输出是什么？（ToPrimitive 与 valueOf / toString）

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
- [FB-01-CO-B-904 显式类型转换规则](#FB-01-CO-B-904)
- [FB-01-CA-B-003 `==` 隐式类型转换](#FB-01-CA-B-003)

**参考资源**：
- [MDN - Symbol.toPrimitive](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/toPrimitive)

**口头回答版**：
> 对象转原始值按提示走两条路：数字或默认提示先 valueOf 再 toString，字符串提示先 toString 再 valueOf，Symbol.toPrimitive 优先级最高。obj 的 valueOf 返回 42，所以 obj+1 是 43；模板字符串走 toString 得 'obj'。obj2 没有 valueOf，减法退化到 toString 得 '100' 再转数字。数组 toString 就是 join 逗号，所以 [1,2] 等于字符串 '1,2'。

---

<a id="FB-01-SC-B-917"></a>
### FB-01-SC-B-917：商品列表点击任意按钮都提示最后一个商品，如何定位和修复？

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
- [FB-01-CA-B-913 闭包是否共享同一个变量](#FB-01-CA-B-913)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)

**口头回答版**：
> 原因是 var 没有块级作用域，三次循环共享同一个 i，onclick 闭包捕获的是 i 的引用，点击时 i 已经是 3，访问 products[3] 越界。修复有三种：IIFE 把每轮的 i 传参创建独立作用域，兼容老代码；改用 let 让每次迭代产生新绑定，最简洁；或者用 dataset 加事件委托，只绑一个监听器，避免每轮一个闭包，长期最优。

---

<a id="FB-01-SC-B-918"></a>
### FB-01-SC-B-918：类实例方法作为回调传入后 `this` 报 undefined，如何系统性修复？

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
- [FB-01-CO-B-908 为什么方法赋值后 this 会丢失](#FB-01-CO-B-908)
- [FB-01-CA-B-914 this 的隐式绑定与绑定丢失](#FB-01-CA-B-914)

**参考资源**：
- [MDN - addEventListener](https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener)
- [MDN - 类字段](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Public_class_fields)

**口头回答版**：
> addEventListener 调用回调时 this 指向触发事件的 DOM 元素，所以方法里的 this 不是类实例，访问 this.history 抛 TypeError。修复：构造时 bind、注册处包箭头函数、或把方法定义为类字段箭头函数。取舍上 bind 保留原型方法可继承但易漏写，注册处包装解绑时拿不到同一引用，类字段一劳永逸但每实例一份拷贝且子类不能 super 调用。规范上建议纯事件回调统一用类字段箭头函数。

---

<a id="FB-01-SC-B-919"></a>
### FB-01-SC-B-919：配置对象被下游函数悄悄修改引发串数据，如何防御？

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

<a id="FB-01-SC-B-920"></a>
### FB-01-SC-B-920：引入第三方脚本后 `for...in` 遍历数组莫名多出一项，如何排查和根治？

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
- [FB-01-CA-B-915 原型属性遮蔽与属性检查](#FB-01-CA-B-915)
- [FB-01-CO-A-002 `for...of` 和 `for...in` 的区别](#FB-01-CO-A-002)

**参考资源**：
- [MDN - for...in](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...in)
- [MDN - Object.defineProperty](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/defineProperty)

**口头回答版**：
> 第三方 SDK 在 Array.prototype 上加了可枚举方法，for...in 会遍历原型链上所有可枚举属性，所以多出了 shuffle。数据本身没问题，问题在遍历方式。止血：数组改用下标循环或 for...of，for...of 走迭代器不受影响；对象遍历加 hasOwnProperty 过滤。根治：把补丁用 defineProperty 改成不可枚举、推动 SDK 升级，团队规范禁止数组用 for...in，CI 加防线。

---

<a id="FB-01-CO-A-921"></a>
### FB-01-CO-A-921：词法作用域和动态作用域的区别？为什么说 JavaScript 的 `this` "看起来像动态作用域"？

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
- [FB-01-CO-B-905 作用域与作用域链](#FB-01-CO-B-905)
- [FB-01-CO-B-005 解释 this 的指向规则](#FB-01-CO-B-005)

**参考资源**：
- [You Don't Know JS - 作用域与闭包](https://github.com/getify/You-Dont-Know-JS)
- [MDN - 词法作用域](https://developer.mozilla.org/zh-CN/docs/Glossary/Scope)

**口头回答版**：
> 词法作用域由定义位置决定变量查找，动态作用域沿调用栈查找；JavaScript 是词法作用域，内层函数永远看不到调用者的局部变量。this 看起来像动态作用域是因为它的值由调用点决定，但 this 本质是每次调用传入的隐式参数，和作用域链是两套机制。箭头函数没有自己的 this，沿词法作用域捕获外层 this，相当于把 this 词法化。eval 和 with 会破坏词法作用域，所以严格模式禁用。

---

<a id="FB-01-CO-A-922"></a>
### FB-01-CO-A-922：执行上下文、词法环境和变量环境分别是什么？它们如何解释提升和 TDZ？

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
- [FB-01-CO-A-923 闭包的内存模型与 V8 优化](#FB-01-CO-A-923)

**参考资源**：
- [ECMA-262 - Executable Code and Execution Contexts](https://262.ecma-international.org/#sec-executable-code-and-execution-contexts)

**口头回答版**：
> 执行上下文是运行期环境对象，内含变量环境和词法环境：变量环境存 var 和函数声明，词法环境存 let、const、参数等。创建阶段 var 绑定初始化为 undefined、函数声明完整初始化、let 和 const 只创建绑定不初始化；执行阶段才赋值。访问未初始化绑定抛 ReferenceError，这段窗口就是 TDZ。所以准确说法是 let 也建立了绑定只是未初始化，而不是完全不提升。

---

<a id="FB-01-CO-A-923"></a>
### FB-01-CO-A-923：闭包在内存中是如何表示的？V8 对闭包有哪些优化？为什么闭包会被认为"容易泄漏"？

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
- [FB-01-CA-B-913 闭包是否共享同一个变量](#FB-01-CA-B-913)

**参考资源**：
- [V8 Blog - Optimizing closures](https://v8.dev/blog)
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 规范上函数持有 [[Environment]] 指向定义时的词法环境记录，闭包捕获的是整个环境的引用，同一环境的多个闭包共享它。V8 会把被闭包引用的变量提升到堆上的 Context 对象，未引用的留在栈上；调试器打开或存在间接 eval 时优化会变保守。闭包被认为容易泄漏是因为环境共享导致连带保留——一个闭包活着，整份环境都活着，加上被存进全局缓存、定时器等长寿命容器。排查用 Heap Snapshot 过滤 Context。

---

<a id="FB-01-CO-A-924"></a>
### FB-01-CO-A-924：什么是硬绑定和软绑定？多次 `bind` 的结果是什么？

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
- [FB-01-CO-B-909 call、apply、bind 的区别](#FB-01-CO-B-909)
- [FB-01-CD-A-001 手写 call、apply、bind](#FB-01-CD-A-001)
- [FB-01-CA-A-927 this 绑定优先级综合](#FB-01-CA-A-927)

**参考资源**：
- [MDN - Function.prototype.bind](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/bind)

**口头回答版**：
> bind 是硬绑定：一旦指定 this，之后的 call、apply、再次 bind 都无法改变，多次 bind 以第一次为准但参数会叠加；唯一例外是 new 调用，此时 this 指向新实例。软绑定是提供默认 this 但尊重调用方显式指定的模式，实现时判断 this 是否为空或全局对象来决定用默认值还是调用方的值。硬绑定用于事件回调防丢失，软绑定用于需要兜底上下文的库 API。

---

<a id="FB-01-CO-A-925"></a>
### FB-01-CO-A-925：`Object.create(null)` 和 `{}` 有什么区别？什么时候应该用空原型对象？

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
- [FB-01-SC-B-920 原型污染的排查与根治](#FB-01-SC-B-920)

**参考资源**：
- [MDN - Object.create](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create)

**口头回答版**：
> 普通对象字面量的原型是 Object.prototype，自带 hasOwnProperty、toString 等继承属性；Object.create(null) 原型为 null，是纯净字典。适合以任意字符串、特别是用户输入作为 key 的场景：toString、constructor 不会预先存在，__proto__ 赋值是普通属性而不是触发原型 setter，还能避免 hasOwnProperty 被覆盖。代价是失去继承方法、序列化要自理；语义化的任意 key 字典也可以考虑 Map。

---

<a id="FB-01-CO-A-926"></a>
### FB-01-CO-A-926：`instanceof` 的原理是什么？如何手写实现？`Symbol.hasInstance` 有什么作用？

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
- [FB-01-CO-B-901 typeof 与 instanceof 的区别与局限](#FB-01-CO-B-901)
- [FB-01-CO-A-010 原型链与 __proto__/prototype/constructor 的关系](#FB-01-CO-A-010)

**参考资源**：
- [MDN - instanceof](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/instanceof)
- [MDN - Symbol.hasInstance](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Symbol/hasInstance)

**口头回答版**：
> instanceof 检查右侧构造函数的 prototype 是否在左侧对象的原型链上，与是否由它 new 出来无关；手写实现就是循环 Object.getPrototypeOf 直到 null。因此改写构造函数的 prototype 后旧实例判定变 false，跨 iframe 也会失效，库代码用 Array.isArray。Symbol.hasInstance 是右侧的静态钩子，定义后 instanceof 优先调用它，可以按能力特征做鸭子类型式的自定义判定。

---

<a id="FB-01-CA-A-927"></a>
### FB-01-CA-A-927：下面代码的输出是什么？（this 四种绑定的优先级综合）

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
- [FB-01-CO-A-924 硬绑定与软绑定](#FB-01-CO-A-924)
- [FB-01-CA-B-914 this 的隐式绑定与绑定丢失](#FB-01-CA-B-914)

**参考资源**：
- [MDN - this](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/this)

**口头回答版**：
> 绑定优先级是 new 高于 bind，bind 高于 call 和 apply，再高于隐式绑定和默认绑定。obj1.foo() 输出 1；call(obj2) 显式改向输出 2；bind 后再 call 无效仍输出 1；new 绑定函数时忽略绑定的 this，构造函数体和 inst.a 各打印一行 undefined；箭头函数词法捕获 makeArrow 调用时的 this 即 obj3，call 对它无效，输出 3。

---

<a id="FB-01-CA-A-928"></a>
### FB-01-CA-A-928：下面代码的输出是什么？（ES5 寄生组合继承与原型链查找）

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
- [FB-01-CO-A-926 instanceof 的原理与手写实现](#FB-01-CO-A-926)
- [FB-01-CA-B-915 原型属性遮蔽与属性检查](#FB-01-CA-B-915)

**参考资源**：
- [MDN - 继承与原型链](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Inheritance_and_the_prototype_chain)

**口头回答版**：
> d 的原型链是 d 到 Dog.prototype 到 Animal.prototype 到 Object.prototype。d.eat() 命中子类重写版，内部用 Animal.prototype.eat.call(this) 借父类方法拼出 'Rex eats bones'。instanceof Dog 和 Animal 都为 true，因为 Object.create 把两级原型都接进了链；constructor 修正后指回 Dog；eat 在原型上不在实例上，hasOwnProperty 是 false。

---

<a id="FB-01-CA-A-929"></a>
### FB-01-CA-A-929：下面代码的输出是什么？（提升 + 作用域链 + 闭包综合）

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
- [FB-01-CA-B-912 作用域遮蔽与参数提升](#FB-01-CA-B-912)
- [FB-01-CA-B-913 闭包是否共享同一个变量](#FB-01-CA-B-913)
- [FB-01-CO-A-922 执行上下文与词法环境](#FB-01-CO-A-922)

**参考资源**：
- [MDN - 闭包](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Closures)
- [MDN - 提升](https://developer.mozilla.org/zh-CN/docs/Glossary/Hoisting)

**口头回答版**：
> 输出是 undefined、outer-y、undefined。var x 提升到整个 outer 顶部，遮蔽全局的 let x，所以第一行是 undefined 而不是 global；if 不执行所以 x 一直未赋值。inner 被返回形成闭包，outer 的词法环境继续存活；调用时 y 取到 outer-y，x 在 outer 环境命中那个未赋值的 var 绑定，查找命中即停，不会再向外找到 global。

---

<a id="FB-01-SC-A-930"></a>
### FB-01-SC-A-930：设计一个带私有状态的购物车模块：闭包、`class #` 私有字段、WeakMap 三种方案如何取舍？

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
- [FB-01-CO-B-907 IIFE 与闭包](#FB-01-CO-B-907)
- [FB-01-CO-A-923 闭包的内存模型与 V8 优化](#FB-01-CO-A-923)
- [FB-01-SC-B-919 引用类型导致的串数据防御](#FB-01-SC-B-919)

**参考资源**：
- [MDN - 私有类字段](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Private_properties)
- [MDN - WeakMap](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/WeakMap)

**口头回答版**：
> 三种方案：IIFE 闭包把 items 放词法环境，天然单例、作用域级私有；class 加 # 私有字段是语言级硬私有，支持多实例、TS 友好、性能最好；class 加 WeakMap 用实例做弱键存私有数据，实例回收时数据随放。对比上，# 字段封装最强且反射不可及；WeakMap 每次方法调用多一次查找、调试最不直观；闭包在 DevTools Scope 面板可直接查看。选型建议：新代码默认 class 加 # 字段，旧构建链退到 IIFE 闭包，新代码不建议主动引入 WeakMap 方案；无论哪种，getSnapshot 必须返回防御性拷贝。

---
