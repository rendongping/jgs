# gen-js-3：JavaScript 新语法 / Proxy / 装饰器 / Temporal / Intl / 正则进阶（批次）

> 目标域：01 JavaScript。新增 30 道（基础 15：CO 8 + CA 5 + SC 2；进阶 15：CO 7 + CA 5 + SC 3）。
> 占位序号各题型/难度组内从 901 递增，合并时由 `scripts/ib-merge-batches.js` 重编号。

---

## 基础题（B）

<a id="FB-01-CO-B-901"></a>
### FB-01-CO-B-901：可选链 `?.` 和空值合并 `??` 是什么？和 `||` 有什么区别？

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

<a id="FB-01-CO-B-902"></a>
### FB-01-CO-B-902：逻辑赋值运算符 `&&=`、`||=`、`??=` 是什么？有哪些实际用途？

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
- [FB-01-CO-B-901 可选链与空值合并](#FB-01-CO-B-901)
- [FB-01-CO-B-007 `null` 和 `undefined` 的区别](#FB-01-CO-B-007)

**参考资源**：
- [MDN - 逻辑赋值运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_nullish_assignment)

**口头回答版**：
> 三个运算符分别是"与赋值、或赋值、空值赋值"：`a &&= b` 是 a 为真才赋 b，`a ||= b` 是 a 为 falsy 才赋 b，`a ??= b` 只在 a 是 null/undefined 时赋 b，且都有短路，右值只在真正赋值时才求值。最常用的是 `??=` 做惰性初始化和补默认配置，比如 `obj.cache ??= new Map()`。

---

<a id="FB-01-CO-B-903"></a>
### FB-01-CO-B-903：`Array.prototype.at()` 和 `String.prototype.at()` 解决了什么问题？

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
- [FB-01-CO-A-904 Intl 家族 API（含 Segmenter）](#FB-01-CO-A-904)

**参考资源**：
- [MDN - Array.prototype.at](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/at)

**口头回答版**：
> `at()` 是 ES2022 给数组和字符串加的索引方法，核心能力就是支持负数索引：`arr.at(-1)` 直接拿最后一个元素，不用再写 `arr[arr.length-1]`。越界返回 undefined 不抛错。要注意 `arr[-1]` 其实是访问属性名 "-1"，永远拿不到倒数元素；另外字符串上它是按 UTF-16 码元取的，对 emoji 这类代理对字符要小心。

---

<a id="FB-01-CO-B-904"></a>
### FB-01-CO-B-904：BigInt 是什么？它和 Number 混用时有哪些坑？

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

<a id="FB-01-CO-B-905"></a>
### FB-01-CO-B-905：`Intl.NumberFormat` 有哪些常用格式化能力？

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
- [FB-01-CO-B-906 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-906)
- [FB-01-CO-A-904 Intl 家族 API 全景](#FB-01-CO-A-904)

**参考资源**：
- [MDN - Intl.NumberFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

**口头回答版**：
> `Intl.NumberFormat` 是原生数字本地化格式化器，传 locale 和 options 创建实例再 format。常用四类：千分位、货币（`style:'currency'` 加币种，小数位自动按币种定）、百分比（`style:'percent'`，注意传的是比率，0.12 输出 12%）、紧凑记数（`notation:'compact'`，中文输出"1.2万"）。两个工程要点：实例要缓存复用，它不做汇率换算只做展示。

---

<a id="FB-01-CO-B-906"></a>
### FB-01-CO-B-906：`Intl.DateTimeFormat` 如何本地化格式化日期？`dateStyle`/`timeStyle` 怎么用？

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
- [FB-01-CO-B-905 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-905)
- [FB-01-CO-P-010 Temporal API 解决了 Date 的哪些问题](#FB-01-CO-P-010)

**参考资源**：
- [MDN - Intl.DateTimeFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

**口头回答版**：
> `Intl.DateTimeFormat` 传 locale 和 options 创建格式化器。两种配置方式：`dateStyle`/`timeStyle` 四档预设（full/long/medium/short），最贴合本地习惯；或者逐项传 year、month、day 等字段——两种方式互斥，混用会抛 TypeError。时区用 `timeZone` 传 IANA 名称，不传就是运行环境默认时区。它比手写字符串拼接强在字段顺序和分隔符自动随 locale 适配，工程上记得缓存实例、需要分段渲染用 formatToParts。

---

<a id="FB-01-CO-B-907"></a>
### FB-01-CO-B-907：正则的命名捕获组是什么？在 `match`/`replace` 中怎么用？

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
- [FB-01-CA-A-902 命名捕获组 + 后行断言的匹配结果](#FB-01-CA-A-902)

**参考资源**：
- [MDN - 命名捕获组](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Named_capturing_group)

**口头回答版**：
> 命名捕获组是 ES2018 的语法，写法 `(?<name>...)`，匹配结果通过 `m.groups.name` 按名取值，`replace` 里用 `$<name>` 引用。它解决数字编号两大痛点：分组一增删 `$2`、`$3` 全错位，而且可读性差。注意点：替换字符串里必须带尖括号写 `$<name>`；未匹配的分组值是 undefined；`replace` 回调里 groups 是最后一个参数。

---

<a id="FB-01-CO-B-908"></a>
### FB-01-CO-B-908：`String.prototype.matchAll` 和 `match` 有什么区别？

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
- [FB-01-CO-B-907 正则命名捕获组](#FB-01-CO-B-907)
- [FB-01-CA-B-902 正则 g 标志与 lastIndex 副作用](#FB-01-CA-B-902)

**参考资源**：
- [MDN - String.prototype.matchAll](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/matchAll)

**口头回答版**：
> `match` 带 g 只返回匹配子串的数组，分组和位置信息全丢；不带 g 只返回第一个匹配的完整信息。`matchAll` 返回每次匹配的完整结果迭代器——子串、数字分组、命名分组、index 都有，而且强制要求 g 标志，否则抛 TypeError。它内部克隆正则迭代，不污染原正则的 lastIndex。选型：只要子串列表用 match，要结构化提取用 matchAll，注意返回的是迭代器要展开才能用数组方法。

---

<a id="FB-01-CA-B-901"></a>
### FB-01-CA-B-901：下面代码的输出是什么？（`??` 与 `||` 的区别）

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
- [FB-01-CO-B-901 可选链与空值合并](#FB-01-CO-B-901)
- [FB-01-CO-B-902 逻辑赋值运算符](#FB-01-CO-B-902)

**参考资源**：
- [MDN - 空值合并运算符](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing)

**口头回答版**：
> 六行输出依次是 0、3、空字符串、'默认'、'auto'、'info'。关键区别：`??` 只认 null 和 undefined，所以 0 和空串都原样保留；`||` 认所有 falsy 值，所以 0 被换成 3、空串被换成'默认'。工程结论：重试次数、可清空文本这类 0 和空串是合法值的场景，必须用 `??` 设默认值。

---

<a id="FB-01-CA-B-902"></a>
### FB-01-CA-B-902：下面代码的输出是什么？（正则 `g` 标志与 `lastIndex` 副作用）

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
- [FB-01-CO-B-908 matchAll 与 match 的区别](#FB-01-CO-B-908)
- [FB-01-CO-B-014 正则常用元字符](#FB-01-CO-B-014)

**参考资源**：
- [MDN - RegExp.prototype.lastIndex](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/RegExp/lastIndex)

**口头回答版**：
> 输出是 true、1、false、0、true、1、false。带 g 标志的正则是有状态的，test 从 lastIndex 往后匹配：第一次从 0 匹配到 a，lastIndex 变 1；第二次从 1 开始找不到返回 false，失败后 lastIndex 重置为 0；第三次又从 0 匹配成功。所以同一个 g 正则反复 test 会 true/false 交替。规避：纯判断别加 g，遍历匹配用 matchAll。

---

<a id="FB-01-CA-B-903"></a>
### FB-01-CA-B-903：下面代码的输出是什么？（Proxy 的 get 拦截与默认值）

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
- [FB-01-CO-A-901 Proxy 的 trap 与可撤销 Proxy](#FB-01-CO-A-901)
- [FB-01-CO-A-003 `Object.defineProperty` 和 `Proxy` 的区别](#FB-01-CO-A-003)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)

**口头回答版**：
> 输出是 1、'(未定义：b)'、true、false、1。关键点：只定义了 get trap，所以只有属性读取被拦截，dict.b 读到默认值字符串；但 `in` 走的是 has trap、`Object.keys` 走 ownKeys trap，都没定义就直接转发到 target，所以 b 依然"不存在"，keys 只有 a。这说明 Proxy 拦截是按操作类型分的，写一个 get 不会让对象在所有语义上都有这个键。

---

<a id="FB-01-CA-B-904"></a>
### FB-01-CA-B-904：下面代码的输出是什么？（`Promise.allSettled` 与 `Promise.all`）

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

<a id="FB-01-CA-B-905"></a>
### FB-01-CA-B-905：下面代码的输出是什么？（`Intl.NumberFormat` 货币与紧凑记数）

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
- [FB-01-CO-B-905 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-905)
- [FB-01-CO-B-906 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-906)

**参考资源**：
- [MDN - Intl.NumberFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)

**口头回答版**：
> 输出依次是 '¥12,345.60'、'JP¥100'、'12K'、'1.2万'、'-¥0.50'。两个核心规则：货币小数位由币种决定——人民币 2 位所以补零，日元 0 位所以 99.5 四舍五入成 100；紧凑记数的单位随 locale 走，英文是 K/M/B，中文是万/亿。这些规则都来自 CLDR 数据库，所以不要用正则手写货币格式化，也记得缓存格式化器实例。

---

<a id="FB-01-SC-B-901"></a>
### FB-01-SC-B-901：多语言电商页面：如何用 Intl API 统一处理价格、日期、数字的本地化展示？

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
- [FB-01-CO-B-905 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-905)
- [FB-01-CO-B-906 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-906)

**参考资源**：
- [MDN - Intl](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [Unicode CLDR](https://cldr.unicode.org/)

**口头回答版**：
> 方案核心是一个缓存 Intl 实例的薄封装层。三个原则：币种以后端下发字段为准、不从 locale 猜；数据边界保持原始值——价格是字符串或最小单位整数避免浮点误差，日期是 ISO 字符串——只在渲染层用 Intl 格式化；价格用 NumberFormat 的 currency、日期用 DateTimeFormat 加用户本地时区、销量用 compact 记数。工程上注意两点：Intl 实例创建贵要缓存，SSR 时 Node 要 full-icu 且时区要和客户端一致避免 hydration 不匹配。

---

<a id="FB-01-SC-B-902"></a>
### FB-01-SC-B-902：如何用正则对日志中的手机号/身份证做脱敏？给出方案与注意事项。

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
- [FB-01-CO-B-907 正则命名捕获组](#FB-01-CO-B-907)

**参考资源**：
- [MDN - String.prototype.replace](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/replace)
- [GB 11643 公民身份号码](https://openstd.samr.gov.cn/)

**口头回答版**：
> 思路是按规则列表串行 replace：手机号用 `(1[3-9])\d{4}(\d{4})` 捕获首尾、中间打码；身份证保留前 6 后 4。关键是加 `(?<!\d)(?!\d)` 边界断言，防止从身份证这种长数字串里误匹配出手机号造成二次破坏。更大的图景是三点：脱敏必须做在日志写入口而不是事后清洗；正则只认格式不认语义，拆写的手机号防不住；脱敏不是加密，合规场景要在源头不落敏感字段。规则要配单测，规则本身做成可配置列表方便扩展。

---

## 进阶题（A）

<a id="FB-01-CO-A-901"></a>
### FB-01-CO-A-901：Proxy 能拦截哪些操作？什么是可撤销 Proxy？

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
- [FB-01-CA-B-903 Proxy 的 get 拦截与默认值](#FB-01-CA-B-903)
- [FB-01-CO-A-003 `Object.defineProperty` 和 `Proxy` 的区别](#FB-01-CO-A-003)
- [FB-01-CA-A-904 Proxy.revocable 撤销后的行为](#FB-01-CA-A-904)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)
- [MDN - Proxy.revocable](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/revocable)

**口头回答版**：
> Proxy 的 handler 有 13 个 trap，对应对象的内部方法：读写 get/set、`in` 走 has、删除走 deleteProperty、枚举走 ownKeys、还有原型、apply、construct 等。两个重点：一是 trap 不能违反不变量，比如 target 上有不可配置属性时 get 不能返回假值，否则抛 TypeError；二是 `Proxy.revocable` 返回 proxy 和 revoke，revoke 后所有操作抛错，典型用在能力授予场景——把受限视图交给插件或第三方代码，用完一键回收，不用管引用被传到哪。

---

<a id="FB-01-CO-A-902"></a>
### FB-01-CO-A-902：Reflect 的方法与 `Object` 同名方法有何差异？`receiver` 参数有什么用？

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
- [FB-01-CA-A-901 Proxy + Reflect 的 receiver 与 getter 中的 this](#FB-01-CA-A-901)

**参考资源**：
- [MDN - Reflect](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Reflect)
- [MDN - Reflect.get](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Reflect/get)

**口头回答版**：
> Reflect 和 Object 同名方法两类差异：一是错误模型，Object.defineProperty 失败抛异常，Reflect.defineProperty 返回 false，更适合在 trap 里组合判断；二是 API 形态，Reflect 把 `in`、`delete` 这些语法操作变成函数，且每个方法都和 Proxy trap 一一镜像。receiver 参数决定 getter 里 this 指向谁——Proxy 转发时必须写 `Reflect.get(t, key, receiver)`，否则继承链上访问时 getter 的 this 会错绑到 target，Vue3 响应式就是这么做的。

---

<a id="FB-01-CO-A-903"></a>
### FB-01-CO-A-903：TC39 标准装饰器和 TypeScript 实验装饰器有什么区别？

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
- [FB-01-CA-A-905 TypeScript 实验装饰器的求值顺序](#FB-01-CA-A-905)
- [FB-01-CO-A-006 ES6 class 继承的原理](#FB-01-CO-A-006)

**参考资源**：
- [TypeScript 官方文档 - Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)
- [TC39 - proposal-decorators](https://github.com/tc39/proposal-decorators)

**口头回答版**：
> 这是两套不兼容的规范。TS 实验装饰器是 2015 年旧提案：方法装饰器收 target/key/descriptor，直接改 descriptor，还有参数装饰器，NestJS 的 @Body 就靠它。TC39 标准装饰器收 value 和 context，通过返回新函数包装，context 里有 kind、name、addInitializer，支持 accessor 自动访问器，但没有参数装饰器，emitDecoratorMetadata 那套反射元数据也没有等价物。求值顺序也不同，legacy 是实例成员、静态成员、类；标准是静态元素、实例元素、类。TS 5 起默认按标准编译，开 experimentalDecorators 走 legacy，两者不能混用，NestJS 这类生态还在渐进迁移。

---

<a id="FB-01-CO-A-904"></a>
### FB-01-CO-A-904：除了 NumberFormat，Intl 家族还有哪些 API？各自解决什么问题？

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
- [FB-01-CO-B-905 Intl.NumberFormat 常用格式化能力](#FB-01-CO-B-905)
- [FB-01-CA-A-903 Intl.RelativeTimeFormat 与 Intl.ListFormat 的输出](#FB-01-CA-A-903)

**参考资源**：
- [MDN - Intl](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl)
- [MDN - Intl.Segmenter](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter)

**口头回答版**：
> Intl 是一整套本地化服务。重点记六个：Collator 做本地化排序，解决 sort 按码元排对中文无意义的问题；Segmenter 按字素/词/句分段，emoji 家庭组合算一个字符、中文能按词典分词，做字数统计必用；PluralRules 给出各语言的复数类别，i18n 框架靠它选文案；RelativeTimeFormat 输出"昨天/3天前"；ListFormat 按本地习惯连接列表"甲、乙和丙"；DisplayNames 给语言、地区的标准译名，语言切换器不用自己维护翻译表。共同思路是：这些规则都来自 CLDR，手写实现不了，一律交给 Intl。

---

<a id="FB-01-CO-A-905"></a>
### FB-01-CO-A-905：正则的 `u`/`v`/`s` 标志和后行断言分别解决了什么问题？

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
- [FB-01-CO-B-907 正则命名捕获组](#FB-01-CO-B-907)
- [FB-01-CA-A-902 命名捕获组 + 后行断言的匹配结果](#FB-01-CA-A-902)

**参考资源**：
- [MDN - Unicode 字符类转义](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Unicode_character_class_escape)
- [MDN - 后行断言](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion)
- [V8 博客 - RegExp v flag](https://v8.dev/features/regexp-v-flag)

**口头回答版**：
> 四个特性各解决一类问题：`s` 让点号能匹配换行，不用再写 `[\s\S]`；`u` 按 Unicode 码点处理并启用 `\p{属性}`，emoji 算一个字符、能匹配任意语言字母；`v` 是 ES2024 的超集，字符类支持交集差集运算，还能用 `\p{RGI_Emoji}` 匹配完整的 ZWJ emoji 序列；后行断言 `(?<=...)` 做零宽的前文约束，比如只取美元符号后面的金额。工程上注意两点：后行断言要 Safari 16.4+，babel 转不了正则语义只能改写模式；`u` 开启后转义检查更严格。

---

<a id="FB-01-CO-A-906"></a>
### FB-01-CO-A-906：Temporal 的核心类型体系是怎样的？`Instant`、`ZonedDateTime`、`PlainDateTime` 如何选型和互转？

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
- [FB-01-SC-A-902 设计跨时区日程组件的 Temporal 选型与降级](#FB-01-SC-A-902)

**参考资源**：
- [Temporal 官方文档（tc39/proposal-temporal）](https://tc39.es/proposal-temporal/docs/)
- [MDN - Temporal](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Temporal)

**口头回答版**：
> Temporal 的类型分两条线：绝对时间线——Instant 是纳秒级时间戳，ZonedDateTime 是它加 IANA 时区的完整时刻；挂钟时间——PlainDateTime、PlainDate、PlainTime 是不带地点的日历格子，Duration 是时长。选型口诀：存储传输用 Instant，展示和时区计算用 ZonedDateTime，生日闹钟这类本地概念用 Plain 系列——千万别把生日存成 UTC 时间戳。转换规则：Instant 和 ZonedDateTime 互转必须给时区，Plain 转 ZonedDateTime 要处理夏令时歧义。算术也分两种语义：日历加法和精确时长加法。落地上是 Stage 3，Firefox 139 已默认启用，其他环境用 @js-temporal/polyfill。

---

<a id="FB-01-CO-A-907"></a>
### FB-01-CO-A-907：ES2023 的数组不可变方法 `with`/`toSorted`/`toReversed`/`toSpliced` 是什么？为什么需要它们？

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
- [FB-01-CO-B-903 Array.prototype.at 与负索引](#FB-01-CO-B-903)
- [FB-01-CO-B-008 深拷贝和浅拷贝](#FB-01-CO-B-008)

**参考资源**：
- [MDN - Array.prototype.toSorted](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted)
- [MDN - Array.prototype.with](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/with)

**口头回答版**：
> ES2023 给数组加了四个非突变方法：`with` 替换下标、`toSorted`、`toReversed`、`toSpliced`，都是返回新数组、原数组不动，省掉 `[...arr].sort()` 的样板。动机是 React/Redux 的不可变数据流——原地 sort 会让浅比较失效导致不渲染。三个坑：返回的是浅拷贝；`with` 索引越界抛 RangeError 而不是静默扩容；`toSorted` 无参还是按字符串序。同期还有 `findLast`/`findLastIndex`。

---

<a id="FB-01-CA-A-901"></a>
### FB-01-CA-A-901：下面代码的输出是什么？（Proxy + Reflect 的 receiver 与 getter 中的 this）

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
- [FB-01-CO-A-902 Reflect 与 Object 同名方法的差异](#FB-01-CO-A-902)
- [FB-01-CO-P-006 为什么 Proxy 通常要和 Reflect 一起使用](#FB-01-CO-P-006)

**参考资源**：
- [MDN - Reflect.get 的 receiver 参数](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Reflect/get)

**口头回答版**：
> 两行都输出 1。child 没有 x，沿原型链触发代理的 get trap，此时 trap 的第三个参数 receiver 其实是 child；但代码里 `Reflect.get(t, key)` 省略了 receiver，默认等于 target，所以 getter 里的 this 绑到 target，读到 `_x` 是 1。修复就是 `Reflect.get(t, key, receiver)` 透传，之后 child.x 是 2、p.x 是 1。要点：`target[key]` 和省略 receiver 的 Reflect.get 等价，都是同一个 bug；Vue3 响应式正是靠透传 receiver 保证依赖收集和 getter this 正确。

---

<a id="FB-01-CA-A-902"></a>
### FB-01-CA-A-902：下面代码的匹配结果是什么？（命名捕获组 + 后行断言）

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
- [FB-01-CO-A-905 u/v/s 标志与后行断言](#FB-01-CO-A-905)
- [FB-01-CO-B-907 正则命名捕获组](#FB-01-CO-B-907)

**参考资源**：
- [MDN - 后行断言](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Regular_expressions/Lookbehind_assertion)

**口头回答版**：
> 输出是 '19.99'、'19.99'、4，然后 '19.99,5'、'4,22'。后行断言 `(?<=\$)` 是零宽的，只约束前文不进结果，所以匹配子串不含美元符号，¥100 因为前面是 ¥ 被排除。match 无 g 返回首个匹配及 groups、index；matchAll 必须带 g，拿到 19.99 和 5 两次匹配。常见踩坑：以为 m[0] 含 $、matchAll 忘加 g 抛 TypeError、正则里 `$` 忘转义变成行尾断言。

---

<a id="FB-01-CA-A-903"></a>
### FB-01-CA-A-903：下面代码的输出是什么？（Intl.RelativeTimeFormat 与 Intl.ListFormat）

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
- [FB-01-CO-A-904 Intl 家族 API 全景](#FB-01-CO-A-904)
- [FB-01-CO-B-906 Intl.DateTimeFormat 本地化格式化日期](#FB-01-CO-B-906)

**参考资源**：
- [MDN - Intl.RelativeTimeFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat)
- [MDN - Intl.ListFormat](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/ListFormat)

**口头回答版**：
> 六行输出：'昨天'、'后天'、'1天前'、'3小时前'、'甲、乙和丙'、'甲'。核心考点是 `numeric: 'auto'` 会用本地化习语——负一天在中文是"昨天"而不是"1天前"，'always' 才强制数值形式；负值表示过去、正值表示未来。ListFormat 按本地习惯连词，中文是顿号加"和"。这些措辞都来自 CLDR，手写拼接处理不了其他语言的语序和复数，所以相对时间和列表文案应该交给 Intl。

---

<a id="FB-01-CA-A-904"></a>
### FB-01-CA-A-904：下面代码会发生什么？（Proxy.revocable 撤销后的行为）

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
- [FB-01-CO-A-901 Proxy 的 trap 与可撤销 Proxy](#FB-01-CO-A-901)
- [FB-01-CA-B-903 Proxy 的 get 拦截与默认值](#FB-01-CA-B-903)

**参考资源**：
- [MDN - Proxy.revocable](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy/Proxy/revocable)

**口头回答版**：
> 输出是 'get a'、1、'TypeError - read'、'TypeError - has'。revoke 的语义是把 proxy 和 handler/target 彻底解绑：之后任何触发 trap 的操作——读、写、in、keys——都不再进 handler，直接抛 TypeError。注意第二组里没有 'get a' 日志，说明 trap 完全没执行。价值在于能力回收：把受限视图交给插件或沙箱代码，宿主一键 revoke 让所有已分发引用立即失效，而且这是引擎层保证，不依赖 trap 写得没漏洞。

---

<a id="FB-01-CA-A-905"></a>
### FB-01-CA-A-905：下面装饰器代码的输出顺序是什么？（TypeScript 实验装饰器求值顺序）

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
- [FB-01-CO-A-903 TC39 标准装饰器与 TS 实验装饰器的区别](#FB-01-CO-A-903)
- [FB-01-CO-A-006 ES6 class 继承的原理](#FB-01-CO-A-006)

**参考资源**：
- [TypeScript 官方文档 - Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)

**口头回答版**：
> 输出是 'prop dec: name'、'method dec: greet'、'static dec: version'、'class dec'，然后是 '--- new ---'。legacy 语义下装饰器在类定义时应用：实例成员按声明序、然后静态成员、类装饰器最后——类装饰器放最后是为了能看到成员装饰器加工完的类。`new` 不会再触发。注意区分两个顺序：装饰器表达式自上而下求值，但应用按分组规则；多重装饰器 `@f @g` 应用时是 g 先 f 后。标准 TC39 装饰器顺序不同，静态元素先于实例元素。

---

<a id="FB-01-SC-A-901"></a>
### FB-01-SC-A-901：用 Proxy 设计一个表单状态追踪与校验库，如何拦截嵌套对象的变更？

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
- [FB-01-CO-A-901 Proxy 的 trap 与可撤销 Proxy](#FB-01-CO-A-901)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)
- [Vue3 源码 - reactive](https://github.com/vuejs/core/blob/main/packages/reactivity/src/reactive.ts)

**口头回答版**：
> 方案是递归惰性代理：根对象包 Proxy，get 时把子对象按需包装并用 WeakMap 缓存代理，set 时拼接完整路径、标 dirty、跑该字段校验、通知路径订阅者。四个关键点：WeakMap 缓存保证同一对象永远返回同一代理，引用比较不抖动；惰性下钻避免初始化递归爆栈和循环引用死循环；set trap 必须返回布尔否则严格模式赋值抛错；对外要区分读写走代理、序列化用 toRaw 拿原始对象。局限是新增子树首次读取才被代理，数组路径按下标拼。

---

<a id="FB-01-SC-A-902"></a>
### FB-01-SC-A-902：设计一个跨时区日程组件，Temporal 未普及时如何选型与降级？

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
- [FB-01-CO-A-906 Temporal 核心类型体系与选型](#FB-01-CO-A-906)
- [FB-01-CO-P-010 Temporal API 解决了 Date 的哪些问题](#FB-01-CO-P-010)

**参考资源**：
- [Temporal 官方文档](https://tc39.es/proposal-temporal/docs/)
- [MDN - Intl.DateTimeFormat timeZone](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)

**口头回答版**：
> 核心决策是数据模型分两类：单次事件存 UTC 时间戳加 IANA 时区；重复事件存"规则+时区"——每周三 10 点是挂钟规则，夏令时切换后 UTC 时刻必须重算，存时间戳序列必漂移。渲染层 Temporal 优先：Instant 换算、ZonedDateTime 展示；能力检测缺失时三层兜底——轻需求用 Intl.DateTimeFormat 的 timeZone 选项，复杂换算用 Luxon/date-fns-tz，要完整语义再动态加载 @js-temporal/polyfill。另外注意夏令时不存在/重复时刻的 disambiguation、SSR 与客户端 tz 数据版本差异、datetime-local 输入是 PlainDateTime 语义必须叠加用户时区。

---

<a id="FB-01-SC-A-903"></a>
### FB-01-SC-A-903：用户可自定义正则的搜索功能，如何防止 ReDoS 回溯爆炸？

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
- [FB-01-SC-B-902 用正则对日志敏感信息脱敏](#FB-01-SC-B-902)
- [FB-01-CO-A-905 u/v/s 标志与后行断言](#FB-01-CO-A-905)

**参考资源**：
- [OWASP - Regular expression Denial of Service](https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS)
- [npm - safe-regex](https://www.npmjs.com/package/safe-regex)

**口头回答版**：
> ReDoS 的根源是 JS 回溯式正则引擎：嵌套量词如 `/^(a+)+$/` 匹配失败时按指数级枚举分支，30 个字符就能卡死主线程几分钟，Node 端一条恶意正则拖垮整个事件循环。防御要分层：一是匹配放 Worker，主线程超时后 terminate 强杀——这是唯一能真正中断的手段，JS 正则不可协作式取消；二是提交时用 safe-regex 做静态预检，拒绝嵌套量词模式；三是高安全场景直接换 RE2 线性引擎，代价是不支持后行断言和后向引用；再加上长度限制、频率配额和结果缓存。选型上普通产品前三层够用，多租户平台直接上 RE2。

---
