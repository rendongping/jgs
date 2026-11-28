# TypeScript 面试题

> 本题库共收录 **92** 道面试题（基础 26 / 进阶 31 / 深入 27 / 架构 8）。
> 本文件收录 TypeScript 相关面试题，目标题量 200 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题。
> 难度覆盖：基础、进阶、深入、架构。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（19 道）{#basic}

<a id="FB-02-CO-B-001"></a>
### FB-02-CO-B-001：TypeScript 与 JavaScript 的关系是什么？为什么要使用 TypeScript？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：TypeScript、javascript、静态类型、编译、类型安全
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 TypeScript 与 JavaScript 的关系，并列举使用 TypeScript 的主要优势。

**参考答案**：

- TypeScript 是 JavaScript 的超集（superset），在 JS 基础上添加了静态类型系统、接口、泛型、装饰器等特性。
- TS 代码需编译为 JS 才能在浏览器或 Node.js 中运行，编译器为 `tsc`。
- 任何有效的 JS 代码都是合法的 TS 代码（默认情况下）。

主要优势：

1. **静态类型检查**：在编译期发现类型错误，减少运行时异常。
2. **更好的 IDE 支持**：自动补全、跳转定义、重构、智能提示。
3. **可读性与可维护性**：类型即文档，便于大型团队协作。
4. **更安全的重构**：修改接口后，依赖方会立即收到编译错误。
5. **现代特性提前使用**：可使用最新 ECMAScript 提案，编译为兼容目标环境的 JS。

```ts
// 编译期即可发现错误
function add(a: number, b: number) {
  return a + b;
}
add(1, '2'); // Error: Argument of type 'string' is not assignable to parameter of type 'number'
```

**评分维度**：
- 解释清楚超集关系（30%）
- 说明编译流程（20%）
- 列举 3 个以上实际优势（50%）

**常见错误**：
- 认为 TypeScript 会改变 JavaScript 的运行时行为
- 把 TypeScript 说成一门完全独立的语言
- 忽略 TypeScript 也需要编译才能运行

**延伸追问**：
- TypeScript 的类型系统会在运行时做检查吗？为什么？
- TS 编译后的代码是否包含类型信息？

**参考资源**：
- [TypeScript 官方文档 - TypeScript in 5 minutes](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes.html)

**口头回答版**：
> - TypeScript 是 JavaScript 的超集（superset），在 JS 基础上添加了静态类型系统、接口、泛型、装饰器等特性。 - TS 代码需编译为 JS 才能在浏览器或 Node.js 中运行，编译器为 tsc。 - 任何有效的 JS 代码都是合法的 TS 代码（默认情况下）。 静态类型检查：在编译期发现类型错误，减少运行时异常。

---

<a id="FB-02-CO-B-002"></a>
### FB-02-CO-B-002：TypeScript 有哪些基础类型？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：基础类型、primitive、any、unknown、never
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列出 TypeScript 的基础类型，并说明 `any`、`unknown`、`never` 的区别。

**参考答案**：

TypeScript 基础类型包括：

- 原始类型：`string`、`number`、`boolean`、`bigint`、`symbol`、`null`、`undefined`
- 对象类型：`object`（包括 Object、Array、Function 等更具体的类型）
- 特殊类型：`any`、`unknown`、`never`、`void`
- 复合类型：`array`、`tuple`、`enum`、`union`、`intersection`

`any`、`unknown`、`never` 区别：

| 类型 | 含义 | 可赋值 | 可调用/访问属性 | 使用场景 |
|------|------|--------|----------------|----------|
| `any` | 任意类型，关闭类型检查 | 可赋给任何类型 | 允许任意操作 | 临时兼容旧代码，不推荐滥用 |
| `unknown` | 未知类型，类型安全版 any | 只能赋给 unknown/any | 使用前必须收窄 | 需要类型守卫后使用 |
| `never` | 永不存在的类型 | 不能赋给任何类型（除 never） | 无 | 表示不可能到达的分支，或空联合 |

```ts
let a: any = 1;
a.toFixed(); // 不报错，但运行可能出错

let u: unknown = 1;
// u.toFixed(); // Error: Object is of type 'unknown'
if (typeof u === 'number') {
  u.toFixed(); // OK
}

function throwError(): never {
  throw new Error('error');
}
```

**评分维度**：
- 完整列出基础类型（40%）
- 准确区分 any/unknown/never（40%）
- 能举例说明使用场景（20%）

**常见错误**：
- 认为 `unknown` 和 `any` 完全相同
- 把 `never` 等同于 `void`
- 不理解 `never` 在穷尽性检查中的作用

**延伸追问**：
- 为什么应该尽量用 `unknown` 替代 `any`？
- `void` 和 `undefined` 在函数返回值类型上有什么区别？

**参考资源**：
- [TypeScript 官方文档 - Basic Types](https://www.typescriptlang.org/docs/handbook/basic-types.html)

**口头回答版**：
> TypeScript 基础类型包括： - 原始类型：string、number、boolean、bigint、symbol、null、undefined - 对象类型：object（包括 Object、Array、Function 等更具体的类型） - 特殊类型：any、unknown、never、void

---

<a id="FB-02-CO-B-003"></a>
### FB-02-CO-B-003：什么是类型注解（Type Annotation）和类型推断（Type Inference）？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：类型注解、类型推断、显式类型、隐式类型
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 TypeScript 中类型注解和类型推断的区别，并说明各自的使用场景。

**参考答案**：

- **类型注解**：显式地为变量、参数、返回值等声明类型。
- **类型推断**：TypeScript 编译器根据赋值或上下文自动推导出类型。

```ts
// 类型注解
let count: number = 0;
function greet(name: string): string {
  return `Hello, ${name}`;
}

// 类型推断
let count2 = 0; // 推断为 number
let greeting = greet('Tom'); // 推断为 string
```

使用场景：

- 优先使用类型推断，保持代码简洁。
- 在函数参数、返回值、复杂对象或需要明确语义时使用类型注解。
- 导出 API、库接口、配置文件等公共契约必须显式注解。

**评分维度**：
- 说清两者定义（40%）
- 各举一例（30%）
- 说明使用场景与最佳实践（30%）

**常见错误**：
- 所有变量都写类型注解，导致代码冗长
- 函数参数不写注解，依赖推断导致类型拓宽为 any
- 混淆类型推断与动态类型

**延伸追问**：
- 如果声明 `let x = null`，TypeScript 会推断为什么类型？
- `const` 和 `let` 在类型推断上有什么区别？

**相关题目**：
- [FB-02-CA-B-001 any、unknown、never 的区别](#FB-02-CA-B-001)

**口头回答版**：
> - 类型注解：显式地为变量、参数、返回值等声明类型。 - 类型推断：TypeScript 编译器根据赋值或上下文自动推导出类型。 - 优先使用类型推断，保持代码简洁。 - 在函数参数、返回值、复杂对象或需要明确语义时使用类型注解。

---

<a id="FB-02-CO-B-004"></a>
### FB-02-CO-B-004：Interface 的作用是什么？如何定义可选属性和只读属性？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：interface、可选属性、Readonly、对象类型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中 `interface` 的作用，并说明如何定义可选属性和只读属性。

**参考答案**：

`interface` 用于定义对象的结构契约，描述对象应该有哪些属性、类型和方法。它支持继承、实现、合并声明等特性。

```ts
interface User {
  id: number;           // 必填属性
  name: string;         // 必填属性
  email?: string;       // 可选属性（?）
  readonly createdAt: Date; // 只读属性
}

const user: User = {
  id: 1,
  name: 'Tom',
  createdAt: new Date()
};

user.name = 'Jerry';      // OK
// user.createdAt = new Date(); // Error: cannot assign to 'createdAt' because it is a read-only property
```

- 可选属性：属性名后加 `?`，表示该属性可以不存在。
- 只读属性：属性前加 `readonly`，表示初始化后不能重新赋值（但对对象属性的深层修改不生效）。

**评分维度**：
- 解释 interface 作用（30%）
- 正确使用可选属性语法（30%）
- 正确使用只读属性语法（30%）
- 说明 readonly 的浅层只读限制（10%）

**常见错误**：
- 把 `readonly` 等同于深度不可变
- 可选属性与 `| undefined` 混淆
- 在 interface 中使用 `=` 赋值语法

**延伸追问**：
- `readonly` 和 `const` 有什么区别？
- 如何实现深度只读？

**参考资源**：
- [TypeScript 官方文档 - Interfaces](https://www.typescriptlang.org/docs/handbook/interfaces.html)

**口头回答版**：
> interface 用于定义对象的结构契约，描述对象应该有哪些属性、类型和方法。 它支持继承、实现、合并声明等特性。 - 可选属性：属性名后加 ?，表示该属性可以不存在。 - 只读属性：属性前加 readonly，表示初始化后不能重新赋值（但对对象属性的深层修改不生效）。

---

<a id="FB-02-CO-B-005"></a>
### FB-02-CO-B-005：Type Alias（类型别名）是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：type alias、类型别名、联合类型、交叉类型
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 TypeScript 中 `type` 关键字的作用，并说明类型别名可以定义哪些类型。

**参考答案**：

`type` 用于创建类型别名（Type Alias），为任意类型起一个名字，提高可读性和复用性。

类型别名可以定义：

- 原始类型别名：`type UserID = string`
- 对象类型：`type User = { name: string }`
- 联合类型：`type Status = 'pending' | 'success' | 'error'`
- 交叉类型：`type AdminUser = User & { role: 'admin' }`
- 元组类型：`type Point = [number, number]`
- 函数类型：`type Handler = (event: Event) => void`

```ts
type ID = string | number;
type Status = 'loading' | 'success' | 'error';

type Response<T> = {
  data: T;
  status: Status;
};

const res: Response<User> = {
  data: { name: 'Tom' },
  status: 'success'
};
```

**评分维度**：
- 说清 type alias 作用（40%）
- 列举 3 种以上可定义的类型（40%）
- 能写出示例（20%）

**常见错误**：
- 认为 type alias 会创建新类型（只是别名）
- 用 type 定义 class 并尝试 `implements`
- 混淆 type 与 interface 的使用场景

**延伸追问**：
- type 和 interface 都能定义对象类型，应该选择哪个？
- type 是否支持声明合并？

**相关题目**：
- [FB-02-CO-B-006 Interface 与 Type Alias 的区别](#FB-02-CO-B-006)

**口头回答版**：
> type 用于创建类型别名（Type Alias），为任意类型起一个名字，提高可读性和复用性。 - 原始类型别名：type UserID = string - 对象类型：type User = { name: string } - 联合类型：type Status = 'pending' | 'success' | 'error'

---

<a id="FB-02-CO-B-006"></a>
### FB-02-CO-B-006：Interface 与 Type Alias 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：interface、type alias、声明合并、扩展、交叉类型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 TypeScript 中 `interface` 和 `type`（类型别名）的区别，并说明各自更适合的场景。

**参考答案**：

| 特性 | Interface | Type Alias |
|------|-----------|------------|
| 定义对象类型 | ✅ 推荐 | ✅ 可以 |
| 联合/交叉/元组/函数类型 | ❌ 不能直接定义联合类型 | ✅ 更灵活 |
| 声明合并（Declaration Merging） | ✅ 支持同名合并 | ❌ 不支持 |
| 扩展方式 | `extends` | `&` 交叉类型 |
| 性能 | 通常更优（对象类型） | 复杂类型可能更慢 |
| 报错信息 | 更友好 | 嵌套复杂类型时较差 |

```ts
// interface 支持声明合并
interface User {
  name: string;
}
interface User {
  age: number;
}
// 合并为 { name: string; age: number }

// type 支持联合类型
type Status = 'success' | 'error';
type Response = { data: unknown } & { status: Status };
```

建议：

- 定义对象结构、类实现、需要声明合并时优先使用 `interface`。
- 需要联合类型、交叉类型、元组、映射类型、条件类型时使用 `type`。

**评分维度**：
- 说出 3 个以上核心区别（50%）
- 正确举例说明声明合并（25%）
- 给出选择建议（25%）

**常见错误**：
- 认为 interface 完全不能表达 type 的能力
- 在需要联合类型时仍坚持使用 interface
- 不了解声明合并的应用场景

**延伸追问**：
- 第三方库为什么会用声明合并扩展全局类型？
- `interface extends` 和 `type &` 在错误处理上有何差异？

**参考资源**：
- [TypeScript 官方文档 - Interfaces vs Type Aliases](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#differences-between-type-aliases-and-interfaces)

**口头回答版**：
> | 特性 | Interface | Type Alias | |------|-----------|------------| | 定义对象类型 | ✅ 推荐 | ✅ 可以 | | 联合/交叉/元组/函数类型 | ❌ 不能直接定义联合类型 | ✅ 更灵活 |

---

<a id="FB-02-CO-B-007"></a>
### FB-02-CO-B-007：Union Types 和 Intersection Types 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：union、intersection、联合类型、交叉类型、类型组合
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中联合类型（Union Types）和交叉类型（Intersection Types）的区别，并举例说明。

**参考答案**：

- **联合类型 `A | B`**：表示值可以是 A 或 B 中的任意一种类型。
- **交叉类型 `A & B`**：表示值同时满足 A 和 B 两种类型的结构。

```ts
// 联合类型
function printId(id: string | number) {
  console.log(id);
}
printId('abc');
printId(123);

// 交叉类型
type Person = { name: string };
type Employee = { employeeId: number };
type Staff = Person & Employee;

const staff: Staff = {
  name: 'Tom',
  employeeId: 1
};
```

注意：

- 联合类型访问共有属性才安全，访问非共有属性需要类型收窄。
- 交叉类型如果存在同名但不同类型属性，会生成 `never`。

```ts
type A = { x: string };
type B = { x: number };
type C = A & B; // { x: never }
```

**评分维度**：
- 说清两者语义差异（40%）
- 各举一例（30%）
- 提到联合类型需要类型收窄（20%）
- 提到同名属性冲突可能产生 never（10%）

**常见错误**：
- 把联合类型理解为"同时拥有多种类型"
- 直接访问联合类型的非共有属性
- 不理解交叉类型在基本类型上的行为（如 `string & number` 为 `never`）

**延伸追问**：
- 如何对联合类型进行安全的属性访问？
- `string | number` 和 `string & number` 分别代表什么？

**参考资源**：
- [TypeScript 官方文档 - Union and Intersection Types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#union-types)

**口头回答版**：
> - 联合类型 A | B：表示值可以是 A 或 B 中的任意一种类型。 - 交叉类型 A & B：表示值同时满足 A 和 B 两种类型的结构。 - 联合类型访问共有属性才安全，访问非共有属性需要类型收窄。 - 交叉类型如果存在同名但不同类型属性，会生成 never。

---

<a id="FB-02-CO-B-008"></a>
### FB-02-CO-B-008：Enum 枚举类型有什么特点？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：enum、枚举、常量枚举、const enum
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中 `enum` 的作用，并说明数字枚举、字符串枚举和常量枚举的区别。

**参考答案**：

`enum` 用于定义一组有名字的常量集合。

```ts
// 数字枚举（默认自增）
enum Direction {
  Up,      // 0
  Down,    // 1
  Left,    // 2
  Right    // 3
}

// 字符串枚举
enum Status {
  Pending = 'PENDING',
  Success = 'SUCCESS',
  Error = 'ERROR'
}

// 常量枚举（编译时内联，不生成反向映射）
const enum Permission {
  Read = 1,
  Write = 2
}
const p = Permission.Read; // 编译为 const p = 1;
```

特点：

- 数字枚举支持反向映射：`Direction[0] === 'Up'`。
- 字符串枚举不支持反向映射，调试信息更友好。
- `const enum` 在编译阶段完全内联，不会生成运行时对象，性能更好，但无法在运行时访问。

**评分维度**：
- 解释 enum 作用（30%）
- 区分数字/字符串/常量枚举（40%）
- 说明反向映射和内联特性（20%）
- 提到 enum 的争议（10%）

**常见错误**：
- 在字符串枚举中尝试反向映射
- 混淆 `const enum` 和普通 enum 的运行时行为
- 不了解 enum 编译后会产生额外对象

**延伸追问**：
- 为什么很多项目推荐用联合字面量类型替代 enum？
- enum 和 object as const 有什么区别？

**参考资源**：
- [TypeScript 官方文档 - Enums](https://www.typescriptlang.org/docs/handbook/enums.html)

**口头回答版**：
> enum 用于定义一组有名字的常量集合。 - 数字枚举支持反向映射：Direction[0] === 'Up'。 - 字符串枚举不支持反向映射，调试信息更友好。 - const enum 在编译阶段完全内联，不会生成运行时对象，性能更好，但无法在运行时访问。

---

<a id="FB-02-CA-B-001"></a>
### FB-02-CA-B-001：分析以下代码的类型行为

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：any、unknown、never、类型收窄、类型安全
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```ts
let a: any = 'hello';
let b: unknown = 'hello';
let c: never;

a.toUpperCase();
b.toUpperCase();

function fn(x: string | number) {
  if (typeof x === 'string') {
    console.log(x.toUpperCase());
  } else {
    console.log(x.toFixed(2));
  }
}
```

请指出哪些代码会报错，并解释原因。

**参考答案**：

- `a.toUpperCase()`：不报错。`any` 关闭类型检查，任何操作都被允许，但运行可能出错。
- `b.toUpperCase()`：报错。`unknown` 是类型安全的 any，使用前必须先做类型检查/收窄。
- `let c: never`：声明本身不报错，但 `never` 类型无法被赋值（除 never 本身）。
- `fn` 函数内部不报错。通过 `typeof` 类型守卫，TypeScript 在分支中正确收窄了 `x` 的类型。

正确写法：

```ts
if (typeof b === 'string') {
  b.toUpperCase(); // OK
}
```

**评分维度**：
- 正确判断 any 的行为（25%）
- 正确判断 unknown 需要收窄（35%）
- 正确判断 never 的含义（20%）
- 解释类型守卫收窄机制（20%）

**常见错误**：
- 认为 unknown 和 any 行为相同
- 忽略 `typeof` 类型守卫的作用
- 认为 `let c: never` 声明会报错

**延伸追问**：
- 如何为 unknown 编写自定义类型守卫？
- `any` 类型会污染周围的类型推断吗？

**相关题目**：
- [FB-02-CO-B-002 TypeScript 有哪些基础类型](#FB-02-CO-B-002)

**口头回答版**：
> - a.toUpperCase()：不报错。 any 关闭类型检查，任何操作都被允许，但运行可能出错。 - b.toUpperCase()：报错。 unknown 是类型安全的 any，使用前必须先做类型检查/收窄。

---

<a id="FB-02-CA-B-002"></a>
### FB-02-CA-B-002：分析可选属性与默认值的类型行为

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：可选属性、默认值、undefined、函数参数
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：

```ts
interface Config {
  host?: string;
  port?: number;
}

function createServer(config: Config = {}) {
  const host = config.host ?? 'localhost';
  const port = config.port ?? 3000;
  return { host, port };
}

createServer();
createServer({ host: 'example.com' });
createServer({ port: '8080' });
```

请分析上述代码的类型检查情况。

**参考答案**：

- `createServer()`：合法，使用默认空对象 `{}`。
- `createServer({ host: 'example.com' })`：合法，port 保持可选。
- `createServer({ port: '8080' })`：报错。`port` 类型为 `number | undefined`，不能传入字符串 `'8080'`。

关键点：

- 可选属性等价于 `T | undefined`，但传入对象时该属性可以省略。
- 函数默认参数 `{}` 允许无参调用。
- 默认值与可选属性是不同概念：默认值处理运行时的值，可选属性是类型层面的约束。

**评分维度**：
- 正确分析无参调用（20%）
- 正确分析部分属性调用（20%）
- 正确识别类型错误（40%）
- 解释可选属性与默认值的区别（20%）

**常见错误**：
- 认为可选属性不能是 undefined
- 混淆函数参数默认值与对象属性默认值
- 认为 `{}` 不能赋值给可选属性对象

**延伸追问**：
- `config: Config = {}` 和 `config?: Config` 有什么区别？
- 如何为 interface 中所有可选属性设置默认值？

**口头回答版**：
> - createServer()：合法，使用默认空对象 {}。 - createServer({ host: 'example.com' })：合法，port 保持可选。 - createServer({ port: '8080' })：报错。 port 类型为 number | undefined，不能传入字符串 '8080'。

---

<a id="FB-02-CO-B-009"></a>
### FB-02-CO-B-009：Tuple 元组类型是什么？与数组有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：tuple、元组、数组、固定长度、类型位置
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 TypeScript 中 Tuple 元组类型，并说明它与数组类型的区别。

**参考答案**：

- **数组类型**：元素类型相同，长度可变。`number[]`
- **元组类型**：元素类型和长度都固定。`[string, number]`

```ts
// 数组
const arr: number[] = [1, 2, 3];
arr.push(4); // OK

// 元组
const tuple: [string, number] = ['Tom', 20];
// tuple[0].toFixed(); // Error: string 没有 toFixed
// tuple.push(true);   // Error: 类型不匹配（但 push 在元组上有特殊处理）

// 可选元组元素
const optional: [string, number?] = ['Tom'];

// 剩余元素
const rest: [string, ...number[]] = ['Tom', 1, 2, 3];
```

元组常用于表示固定结构的数据，如坐标点、函数返回值、React 的 useState 返回结果等。

**评分维度**：
- 说清数组和元组的区别（50%）
- 各举一例（30%）
- 提到可选元素和剩余元素（20%）

**常见错误**：
- 把元组当成普通数组使用，不固定长度
- 混淆 `[string, number]` 和 `(string | number)[]`
- 不了解元组 push 的行为限制

**延伸追问**：
- React `useState` 的返回类型为什么是元组？
- 如何用元组表示函数的多个返回值？

**口头回答版**：
> - 数组类型：元素类型相同，长度可变。 - 元组类型：元素类型和长度都固定。 [string, number] 元组常用于表示固定结构的数据，如坐标点、函数返回值、React 的 useState 返回结果等。

---

<a id="FB-02-CD-B-001"></a>
### FB-02-CD-B-001：手写一个类型安全的通用函数

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：函数类型、泛型、类型安全、参数校验
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请用 TypeScript 实现一个 `mapArray` 函数，接收一个数组和一个映射函数，返回映射后的新数组。要求类型安全，支持任意输入类型和输出类型。

**参考答案**：

```ts
function mapArray<T, U>(arr: T[], fn: (item: T, index: number) => U): U[] {
  const result: U[] = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(fn(arr[i], i));
  }
  return result;
}

// 使用示例
const numbers = [1, 2, 3];
const strings = mapArray(numbers, (n) => n.toString()); // string[]

const users = [{ name: 'Tom' }, { name: 'Jerry' }];
const names = mapArray(users, (u) => u.name); // string[]
```

要点：

- 使用泛型 `T` 表示输入数组元素类型。
- 使用泛型 `U` 表示映射函数返回值类型。
- 返回类型为 `U[]`，与映射函数返回值一致。
- 保持原数组不变，不修改输入。

**评分维度**：
- 正确使用泛型定义输入输出类型（40%）
- 函数签名类型正确（30%）
- 实现逻辑正确（20%）
- 能给出使用示例（10%）

**常见错误**：
- 使用 `any[]` 作为返回类型
- 混淆数组元素类型与索引类型
- 泛型参数命名不规范

**延伸追问**：
- 如何让 mapArray 支持 readonly 输入数组？
- 如果映射函数可能是异步的，应该如何修改类型？

**相关题目**：
- [FB-02-CO-A-001 泛型约束](#FB-02-CO-A-001)

**口头回答版**：
> - 使用泛型 T 表示输入数组元素类型。 - 使用泛型 U 表示映射函数返回值类型。 - 返回类型为 U[]，与映射函数返回值一致。 - 保持原数组不变，不修改输入。

---

<a id="FB-02-CO-B-010"></a>
### FB-02-CO-B-010：Type Assertion（类型断言）是什么？与类型转换有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：类型断言、as、类型转换、类型收窄
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 TypeScript 中的类型断言，并说明它与类型转换的区别。

**参考答案**：

- **类型断言**：告诉编译器"我知道这个值的具体类型"，只在编译时生效，不影响运行时行为。
- **类型转换**：运行时改变值的实际类型，如 `String(123)`、`Number('123')`。

```ts
const value: unknown = 'hello world';

// 类型断言
const len = (value as string).length;

// 类型转换
const num = Number('123'); // 运行时真的转换
```

两种断言语法：

- 尖括号语法：`<string>value`（在 TSX 中不推荐，会与 JSX 冲突）
- `as` 语法：`value as string`（推荐）

注意：

- 类型断言不能改变值的实际运行时类型，滥用可能导致运行时错误。
- 优先使用类型守卫等安全收窄方式。

**评分维度**：
- 说清类型断言只在编译期生效（40%）
- 区分类型断言和类型转换（30%）
- 知道 as 语法和尖括号语法（20%）
- 提到滥用风险（10%）

**常见错误**：
- 认为类型断言会进行运行时转换
- 在 TSX 中使用尖括号断言导致解析错误
- 用断言绕过类型检查而不做验证

**延伸追问**：
- `as const` 和 `as` 有什么区别？
- 什么时候应该使用类型断言而不是类型守卫？

**口头回答版**：
> - 类型断言：告诉编译器"我知道这个值的具体类型"，只在编译时生效，不影响运行时行为。 - 类型转换：运行时改变值的实际类型，如 String(123)、Number('123')。 - 尖括号语法：`<string>`value（在 TSX 中不推荐，会与 JSX 冲突） - as 语法：value as string（推荐）

---

<a id="FB-02-CA-B-003"></a>
### FB-02-CA-B-003：分析联合类型的类型收窄行为

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：联合类型、类型收窄、类型守卫、typeof、in
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：

```ts
type Animal = { name: string; bark: () => void };
type Plant = { name: string; photosynthesize: () => void };
type Entity = Animal | Plant;

function describe(entity: Entity) {
  console.log(entity.name);

  if ('bark' in entity) {
    entity.bark();
  } else {
    entity.photosynthesize();
  }
}
```

请分析这段代码的类型检查行为，并说明 `in` 操作符在这里的作用。

**参考答案**：

- `entity.name`：合法。`name` 是 `Animal` 和 `Plant` 的共有属性。
- `if ('bark' in entity)`：这是 `in` 操作符类型守卫。如果为 true，TypeScript 将 `entity` 收窄为 `Animal`。
- `entity.bark()`：在 `if` 分支内合法，因为类型已收窄为 `Animal`。
- `entity.photosynthesize()`：在 `else` 分支内合法，因为 `Entity` 中不含有 `bark` 的只可能是 `Plant`。

```ts
// 等价于
type Entity =
  | { name: string; bark: () => void }
  | { name: string; photosynthesize: () => void };
```

`in` 类型守卫适用于通过属性存在性区分的联合类型。

**评分维度**：
- 正确解释共有属性访问（20%）
- 正确解释 in 类型守卫作用（40%）
- 正确分析两个分支的类型（30%）
- 提到 in 守卫的适用场景（10%）

**常见错误**：
- 认为可以直接访问联合类型的非共有属性
- 不了解 `in` 操作符可以作为类型守卫
- 混淆 `in` 与 `typeof`、`instanceof`

**延伸追问**：
- `in` 类型守卫与自定义类型守卫有什么区别？
- 如果 Animal 和 Plant 有更多重叠属性，如何设计可辨识联合？

**相关题目**：
- [FB-02-CO-A-002 类型保护](#FB-02-CO-A-002)

**口头回答版**：
> - entity.name：合法。 name 是 Animal 和 Plant 的共有属性。 - if ('bark' in entity)：这是 in 操作符类型守卫。 如果为 true，TypeScript 将 entity 收窄为 Animal。

---

<a id="FB-02-CD-B-002"></a>
### FB-02-CD-B-002：手写一个类型安全的 identity 函数

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：泛型、identity、类型推断、泛型参数
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请用 TypeScript 实现一个 `identity` 函数，它接收一个参数并原样返回。要求类型安全，调用时返回值类型与参数类型一致。

**参考答案**：

```ts
function identity<T>(arg: T): T {
  return arg;
}

// 显式指定类型参数
const num = identity<number>(42); // number

// 类型推断
const str = identity('hello'); // string
const arr = identity([1, 2, 3]); // number[]
```

要点：

- 使用泛型参数 `T` 捕获调用时传入的具体类型。
- 返回类型与参数类型相同，都是 `T`。
- 调用时通常可以省略类型参数，让编译器自动推断。

**评分维度**：
- 正确定义泛型函数（50%）
- 返回类型与参数类型一致（30%）
- 能展示显式和推断两种调用方式（20%）

**常见错误**：
- 使用 `any` 作为参数和返回类型
- 返回类型写成 `unknown`
- 泛型参数位置错误

**延伸追问**：
- 如果要求 identity 只能接受对象类型，应该怎么改？
- 泛型函数的类型参数在编译后会保留吗？

**参考资源**：
- [TypeScript 官方文档 - Generics](https://www.typescriptlang.org/docs/handbook/2/generics.html)

**口头回答版**：
> - 使用泛型参数 T 捕获调用时传入的具体类型。 - 返回类型与参数类型相同，都是 T。 - 调用时通常可以省略类型参数，让编译器自动推断。

---
<a id="FB-02-CO-B-013"></a>
### FB-02-CO-B-013：any、unknown、never 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：any、unknown、never、类型安全
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明三者的赋值方向、使用场景和类型安全差异。

**参考答案**：

三者都是特殊类型，但赋值方向与安全性完全不同：

- `any`：关闭类型检查。任何值可赋给 `any`，`any` 可赋给任何类型，可任意调用属性和方法——类型错误全部推迟到运行时。
- `unknown`：类型安全的顶层类型。任何值可赋给 `unknown`，但 `unknown` 只能赋给 `unknown`/`any`，使用前必须通过 typeof/instanceof/自定义守卫收窄。
- `never`：底层类型，表示不可能存在的值。可赋给任何类型，但除 `never` 自身外没有任何类型可赋给它。用于：永远抛错或死循环的函数返回类型、可辨识联合的穷尽性检查、条件类型中过滤联合成员。

```ts
let a: any = 1;
a.foo(); // 编译期不拦，运行时炸

let u: unknown = 1;
// u.toFixed(2); // Error: Object is of type 'unknown'
if (typeof u === 'number') u.toFixed(2); // OK

function fail(msg: string): never {
  throw new Error(msg);
}

type NonString<T> = T extends string ? never : T; // never 在联合中被自动丢弃
```

赋值方向记忆：`never → 所有类型 → unknown`，而 `any` 双向打通、破坏整条类型链。


**评分维度**：
- any（30%）：关闭检查的风险
- unknown（40%）：使用前必须收窄
- never（30%）：穷尽分支与不可达值

**常见错误**：
- 认为 unknown 和 any 完全一样
- 把 never 当成 void 使用
- 在可能返回值的函数上使用 never

**口头回答版**：
> any 关闭类型检查，unknown 需要收窄后才能使用，never 表示不可能存在的值。

<a id="FB-02-CO-B-014"></a>
### FB-02-CO-B-014：interface 与 type 有什么异同？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：interface、type、类型别名、声明合并
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 interface 和 type 在扩展、合并、实现和性能上的差异。

**参考答案**：

相同点：都能描述对象结构、支持泛型、可互相扩展（`interface A extends B`、`type C = A & D`），多数场景可互换。

差异：

| 维度 | interface | type |
|------|-----------|------|
| 声明合并 | 支持，同名自动合并 | 不支持，重复定义报错 |
| 表达能力 | 对象/类/函数签名 | 任意类型：联合、交叉、元组、映射、条件类型 |
| 扩展语法 | `extends` | `&` 交叉 |
| class 实现 | `implements` 直接可用 | 对象形状的 type 也可被 implements，联合类型不行 |
| 报错显示 | 显示接口名，更清晰 | 复杂交叉会展开成完整结构 |

选择原则：描述对象/类的对外契约优先 `interface`（报错友好、支持声明合并扩展第三方类型）；联合类型、元组、工具类型只能用 `type`。

```ts
interface User { name: string }
interface User { age: number } // 合并为 { name: string; age: number }

type Status = 'idle' | 'loading' | 'done'; // interface 做不到
type Point = [number, number];             // interface 做不到
```


**评分维度**：
- 声明合并（30%）：interface 可多次声明合并
- 扩展能力（30%）：联合、交叉、映射只能用 type
- 实现（20%）：class 可实现 interface
- 选择原则（20%）：对象用 interface，复杂用 type

**常见错误**：
- 认为 type 也支持声明合并
- 所有类型都用 type，导致无法 implements 和合并
- 认为 interface 性能一定优于 type

**口头回答版**：
> interface 支持声明合并和 implements，适合对象；type 更灵活，适合联合、交叉和映射类型。

<a id="FB-02-CO-B-015"></a>
### FB-02-CO-B-015：可选属性 ? 与 undefined 在类型上有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：可选属性、undefined、类型系统
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 `name?: string` 与 `name: string | undefined` 的差异。

**参考答案**：

- `name?: string`：属性**可以不存在**，读取时类型为 `string | undefined`。
- `name: string | undefined`：属性**必须存在**，值允许为 `undefined`——对象字面量里省略它会报错。

默认配置下二者差异主要体现在"属性缺失检查"；开启 `exactOptionalPropertyTypes`（TS 4.4+）后差异更严格：可选属性只能省略，不能显式赋 `undefined`。

```ts
interface A { name?: string }
interface B { name: string | undefined }

const a: A = {};                   // OK
const b: B = {};                   // Error: 缺少属性 name
const b2: B = { name: undefined }; // OK

// exactOptionalPropertyTypes 开启后：
const a2: A = { name: undefined }; // Error
```

实践建议：表示"字段可能没有"用 `?`；表示"字段一定在、值可能为空"用 `| undefined`。API 契约中字段缺失与字段为空是两种语义，类型定义应区分。


**评分维度**：
- 存在性（50%）：属性是否必须存在
- 赋值（30%）：能否显式赋 undefined
- 配置影响（20%）：exactOptionalPropertyTypes

**常见错误**：
- 认为两者完全等价
- 在解构时使用默认值时忽略属性不存在和值为 undefined 的区别
- 开启 exactOptionalPropertyTypes 后仍向可选属性赋 undefined

**口头回答版**：
> 可选属性表示可以不存在，undefined 类型表示必须存在但可为 undefined，二者在 exactOptionalPropertyTypes 下有差异。
---
<a id="FB-02-CO-B-016"></a>
### FB-02-CO-B-016：TypeScript 中 enum 与 const enum 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：02 TypeScript
**标签**：enum、const enum、编译产物、性能
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明普通枚举和常量枚举在编译产物、使用场景上的差异。

**参考答案**：

- 普通 `enum`：编译生成真实的运行时对象，数字枚举还带反向映射（`Direction[0] === 'Up'`），打包产物中有对应代码，可在运行时遍历和反射。
- `const enum`：编译期完全内联，引用处直接替换为字面量，不生成任何运行时代码，体积更小。

```ts
enum Status { Pending, Done }
// 编译后生成 var Status; (function (Status) {
//   Status[Status["Pending"] = 0] = "Pending"; ...
// })(Status || (Status = {}));

const enum Role { Admin, User }
const r = Role.Admin; // 编译后：const r = 0; 完全内联
```

风险与限制：

1. `const enum` 在运行时无法访问枚举对象本身（`Object.keys(Role)` 不存在）。
2. `isolatedModules` 开启时（esbuild/swc/Babel 单文件转译场景），跨文件使用 `const enum` 会因无法内联而报错——这是现代脚手架普遍建议避免 `const enum` 的原因。
3. 不要从公共库导出 `const enum`，消费方在 isolatedModules 下会编译失败。

替代方案：`as const` 对象 + 联合类型，兼顾运行时可用与 tree-shaking。


**评分维度**：
- enum 编译产物（40%）：运行时对象与反向映射
- const enum（40%）：编译时内联
- 使用注意（20%）：isolatedModules 报错

**常见错误**：
- const enum 导出到公共 API 导致消费方报错
- 在需要运行时对象时用 const enum
- 忽略 enum 对打包体积的影响

**口头回答版**：
> enum 生成运行时对象，const enum 编译时内联；const enum 不宜用于公共 API，isolatedModules 下会报错。
---

## 进阶题（24 道）{#advanced}

<a id="FB-02-CO-A-001"></a>
### FB-02-CO-A-001：什么是泛型约束（Generic Constraints）？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：泛型、约束、extends、关键字
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中泛型约束的作用，并举例说明如何使用。

**参考答案**：

泛型约束用于限制泛型参数必须满足某些条件，确保在泛型内部可以安全访问特定属性或方法。

```ts
// 约束 T 必须有 length 属性
function logLength<T extends { length: number }>(arg: T): T {
  console.log(arg.length);
  return arg;
}

logLength('hello'); // OK，string 有 length
logLength([1, 2, 3]); // OK，array 有 length
// logLength(123); // Error: number 没有 length
```

常见约束形式：

- 属性约束：`T extends { id: number }`
- 构造函数约束：`T extends new (...args: any[]) => any`
- 联合类型约束：`T extends string | number`
- 多个约束：通过交叉类型 `T extends A & B`

**评分维度**：
- 解释泛型约束作用（40%）
- 正确写出 extends 语法（30%）
- 举例说明约束应用场景（30%）

**常见错误**：
- 在泛型内部直接访问未约束的属性
- 约束条件写得过于宽泛或过于严格
- 混淆泛型约束与类的 extends

**延伸追问**：
- 如何约束泛型参数必须是某个类的子类？
- `keyof` 和泛型约束如何配合使用？

**相关题目**：
- [FB-02-CD-B-001 手写 mapArray](#FB-02-CD-B-001)

**口头回答版**：
> 泛型约束用于限制泛型参数必须满足某些条件，确保在泛型内部可以安全访问特定属性或方法。 - 属性约束：T extends { id: number } - 构造函数约束：T extends new (...args: any[]) => any - 联合类型约束：T extends string | number

---

<a id="FB-02-CD-A-001"></a>
### FB-02-CD-A-001：手写一个类型安全的 get 工具函数

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：泛型、keyof、索引访问、对象属性、工具函数
**出现频率**：高频
**预计回答时长**：5-10 分钟

**题目描述**：
请实现一个类型安全的 `get` 函数，根据对象和路径字符串获取嵌套属性值。要求路径字符串必须是对象中存在的有效路径。

进阶：支持嵌套路径，如 `get(obj, 'a.b.c')`。

**参考答案**：

基础版（单层路径）：

```ts
function get<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

const user = { name: 'Tom', age: 20 };
const n = get(user, 'name'); // string
// const x = get(user, 'email'); // Error: 'email' 不存在
```

进阶版（嵌套路径）：

```ts
type PathValue<T, P extends string> =
  P extends `${infer K}.${infer Rest}`
    ? K extends keyof T
      ? PathValue<T[K], Rest>
      : never
    : P extends keyof T
      ? T[P]
      : never;

function get<T extends Record<string, any>, P extends string>(
  obj: T,
  path: P
): PathValue<T, P> {
  return path.split('.').reduce((o, k) => o?.[k], obj);
}

const obj = { a: { b: { c: 1 } } };
const val = get(obj, 'a.b.c'); // number
// get(obj, 'a.b.x'); // 简单版可能无法完全约束嵌套路径，取决于实现
```

**评分维度**：
- 基础版类型正确（30%）
- 使用 keyof 约束 key（30%）
- 进阶版使用模板字面量类型推导路径（30%）
- 处理边界情况（10%）

**常见错误**：
- key 参数类型为 string，失去类型安全
- 返回值类型为 any
- 模板字面量类型推导错误

**延伸追问**：
- 如何支持数组索引路径，如 `get(obj, 'users.0.name')`？
- 如何处理可选属性路径，使返回类型包含 undefined？

**口头回答版**：
> 基础版（单层路径）：
> （见代码示例）
> 进阶版（嵌套路径）：
> （见代码示例）

---

<a id="FB-02-CO-A-002"></a>
### FB-02-CO-A-002：TypeScript 中有哪些内置的类型保护（Type Guards）？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：类型保护、type guard、typeof、instanceof、in
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举 TypeScript 中常见的类型保护方式，并说明它们如何收窄联合类型。

**参考答案**：

类型保护是在运行时检查值，同时帮助 TypeScript 编译器收窄类型的机制。

常见类型保护：

1. **`typeof` 守卫**：用于基本类型（`string`、`number`、`boolean`、`symbol`、`undefined`、`function`、`bigint`）。
2. **`instanceof` 守卫**：用于判断对象是否是某个类的实例。
3. **`in` 守卫**：检查对象是否含有某个属性。
4. **字面量相等判断**：`===`、`==`、`!==`、`switch`。
5. **可辨识联合（Discriminated Unions）**：通过共有字面量属性区分。
6. **自定义类型保护**：返回 `value is Type` 的函数。

```ts
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'square'; side: number };

function area(shape: Shape) {
  switch (shape.kind) {
    case 'circle':
      return Math.PI * shape.radius ** 2; // 收窄为 circle
    default:
      return shape.side ** 2; // 收窄为 square
  }
}
```

**评分维度**：
- 列举 4 种以上类型保护（50%）
- 说明各自适用场景（30%）
- 举例说明可辨识联合（20%）

**常见错误**：
- `typeof` 对 `null` 返回 `'object'`，不能用来区分 null
- `instanceof` 不能用于接口类型（接口只在编译期存在）
- 对联合类型直接访问非共有属性

**延伸追问**：
- `typeof []` 返回什么？如何用类型保护区分数组和对象？
- 自定义类型保护函数和普通布尔函数有什么区别？

**相关题目**：
- [FB-02-CD-A-002 手写自定义类型保护](#FB-02-CD-A-002)

**口头回答版**：
> 类型保护是在运行时检查值，同时帮助 TypeScript 编译器收窄类型的机制。 typeof 守卫：用于基本类型（string、number、boolean、symbol、undefined、function、bigint）。 instanceof 守卫：用于判断对象是否是某个类的实例。 in 守卫：检查对象是否含有某个属性。

---

<a id="FB-02-CD-A-002"></a>
### FB-02-CD-A-002：手写一个自定义类型保护函数

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：自定义类型保护、is、类型守卫、运行时检查
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请实现一个自定义类型保护函数 `isUser`，用于判断一个 `unknown` 值是否是符合 `User` 接口的对象。要求返回类型为 `value is User`。

```ts
interface User {
  id: number;
  name: string;
  email?: string;
}
```

**参考答案**：

```ts
interface User {
  id: number;
  name: string;
  email?: string;
}

function isUser(value: unknown): value is User {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    'name' in value &&
    typeof (value as Record<string, unknown>).id === 'number' &&
    typeof (value as Record<string, unknown>).name === 'string' &&
    ('email' in value === false ||
      typeof (value as Record<string, unknown>).email === 'string')
  );
}

// 使用
function greetUser(input: unknown) {
  if (isUser(input)) {
    console.log(input.name); // 类型已收窄为 User
  }
}
```

要点：

- 返回类型标注为 `value is User`。
- 运行时检查必须足够严格，避免误判。
- 对于可选属性需要特殊处理。

**评分维度**：
- 正确使用 `value is Type` 语法（30%）
- 运行时检查逻辑完整（40%）
- 处理 null 和可选属性（20%）
- 能说明类型保护的优势（10%）

**常见错误**：
- 返回类型写成 `boolean`
- 只做 `typeof value === 'object'` 检查，不判断 null
- 不检查必填属性的类型

**延伸追问**：
- 如何生成更健壮的运行时类型检查？
- 类型保护函数和 zod/yup 等 schema 验证库有什么区别？

**参考资源**：
- [TypeScript 官方文档 - Type Guards](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)

**口头回答版**：
> - 返回类型标注为 value is User。 - 运行时检查必须足够严格，避免误判。 - 对于可选属性需要特殊处理。

---

<a id="FB-02-CO-A-003"></a>
### FB-02-CO-A-003：什么是 Mapped Types（映射类型）？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：mapped types、映射类型、keyof、in、工具类型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的映射类型，并举例说明如何基于已有类型生成新类型。

**参考答案**：

映射类型允许基于已有类型的键生成新类型，通过索引签名语法遍历 `keyof` 得到的键集合。

```ts
type Readonly<T> = {
  readonly [P in keyof T]: T[P];
};

type Partial<T> = {
  [P in keyof T]?: T[P];
};

type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};
```

映射类型支持修饰符：

- `readonly` / `-readonly`：添加或移除只读
- `?` / `-?`：添加或移除可选

```ts
// 移除所有 readonly
type Mutable<T> = {
  -readonly [P in keyof T]: T[P];
};

// 移除所有可选
type Required<T> = {
  [P in keyof T]-?: T[P];
};
```

**评分维度**：
- 解释映射类型语法（40%）
- 举例说明如何生成新类型（30%）
- 说明 readonly 和 ? 修饰符（30%）

**常见错误**：
- 把映射类型理解为运行时遍历
- 混淆 `in` 在映射类型和 `for...in` 中的含义
- 不会使用 `-readonly` 和 `-?` 移除修饰符

**延伸追问**：
- 如何实现 `Pick<T, K>` 和 `Omit<T, K>`？
- 映射类型中的 `as` 关键字有什么作用？

**相关题目**：
- [FB-02-CO-A-005 TypeScript 内置工具类型](#FB-02-CO-A-005)

**口头回答版**：
> 映射类型允许基于已有类型的键生成新类型，通过索引签名语法遍历 keyof 得到的键集合。 映射类型支持修饰符： - readonly / -readonly：添加或移除只读 - ? / -?：添加或移除可选

---

<a id="FB-02-CO-A-004"></a>
### FB-02-CO-A-004：什么是 Conditional Types（条件类型）？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：conditional types、条件类型、extends、三元类型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的条件类型，并举例说明其用法。

**参考答案**：

条件类型根据类型关系选择类型，语法类似三元运算符：`T extends U ? X : Y`。

```ts
// 如果 T 是 string，返回 number，否则返回 boolean
type IsString<T> = T extends string ? true : false;

type A = IsString<'hello'>; // true
type B = IsString<123>;     // false
```

应用场景：

- 根据类型是否 assignable 到另一类型做分支。
- 结合 `infer` 提取类型的一部分。
- 实现工具类型如 `Exclude`、`Extract`、`NonNullable`。

```ts
type Exclude<T, U> = T extends U ? never : T;
type Extract<T, U> = T extends U ? T : never;

type C = Exclude<'a' | 'b' | 'c', 'a'>; // 'b' | 'c'
type D = Extract<'a' | 'b' | 'c', 'a' | 'd'>; // 'a'
```

**评分维度**：
- 解释条件类型语法（40%）
- 举例基本用法（30%）
- 提到与工具类型的关系（30%）

**常见错误**：
- 把条件类型理解为运行时条件
- 不理解 distributive conditional types（分配条件类型）
- 不会用 `never` 过滤联合类型

**延伸追问**：
- 什么是分配条件类型？如何用 `[]` 关闭分配？
- 条件类型中的 `never` 有什么特殊行为？

**相关题目**：
- [FB-02-CO-P-001 infer 关键字](#FB-02-CO-P-001)

**口头回答版**：
> 条件类型根据类型关系选择类型，语法类似三元运算符：T extends U ? X : Y。 - 根据类型是否 assignable 到另一类型做分支。 - 结合 infer 提取类型的一部分。 - 实现工具类型如 Exclude、Extract、NonNullable。

---

<a id="FB-02-CO-A-005"></a>
### FB-02-CO-A-005：TypeScript 有哪些常用内置工具类型？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：utility types、Partial、Required、Readonly、Pick、Omit、Record
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举并解释 TypeScript 中常用的内置工具类型，如 `Partial`、`Required`、`Readonly`、`Pick`、`Omit`、`Record`。

**参考答案**：

常用内置工具类型：

| 工具类型 | 作用 |
|----------|------|
| `Partial<T>` | 将 T 的所有属性变为可选 |
| `Required<T>` | 将 T 的所有属性变为必填 |
| `Readonly<T>` | 将 T 的所有属性变为只读 |
| `Pick<T, K>` | 从 T 中挑选 K 指定的属性 |
| `Omit<T, K>` | 从 T 中排除 K 指定的属性 |
| `Record<K, T>` | 创建键类型为 K、值类型为 T 的对象类型 |
| `Exclude<T, U>` | 从 T 中排除可赋值给 U 的类型 |
| `Extract<T, U>` | 从 T 中提取可赋值给 U 的类型 |
| `NonNullable<T>` | 从 T 中排除 null 和 undefined |
| `ReturnType<T>` | 获取函数 T 的返回类型 |
| `Parameters<T>` | 获取函数 T 的参数类型元组 |

```ts
interface User {
  id: number;
  name: string;
  age: number;
}

type UserPreview = Pick<User, 'id' | 'name'>;
type UserForm = Partial<Omit<User, 'id'>>;
type UserMap = Record<number, User>;
```

**评分维度**：
- 列举 6 个以上工具类型（50%）
- 准确解释每个作用（30%）
- 能写出使用示例（20%）

**常见错误**：
- 混淆 `Pick` 和 `Omit`
- 不清楚 `Record` 的使用场景
- 不会组合使用多个工具类型

**延伸追问**：
- `Partial<T>` 和 `T | undefined` 有什么区别？
- 如何自己实现 `DeepPartial<T>`？

**相关题目**：
- [FB-02-CD-A-003 手写 DeepReadonly](#FB-02-CD-A-003)

**口头回答版**：
> | 工具类型 | 作用 | |----------|------| | Partial`<T>` | 将 T 的所有属性变为可选 | | Required`<T>` | 将 T 的所有属性变为必填 |

---

<a id="FB-02-CO-A-006"></a>
### FB-02-CO-A-006：Index Signatures（索引签名）是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：index signature、索引签名、Record、动态键、字符串索引
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的索引签名，并说明它与 `Record` 的区别和使用场景。

**参考答案**：

索引签名用于描述对象中动态键的类型结构。

```ts
interface StringDictionary {
  [key: string]: string;
}

const dict: StringDictionary = {
  name: 'Tom',
  role: 'admin'
};
```

索引签名类型：

- `[key: string]: T`：字符串键索引
- `[key: number]: T`：数字键索引（数组常用）
- `[key: symbol]: T`：symbol 键索引

限制：

- 索引签名返回值类型必须是所有已知属性类型的公共父类型。
- 不能同时使用 `string` 和 `number` 索引签名，除非 number 返回类型是 string 返回类型的子类型。

```ts
interface Mixed {
  [key: string]: number | string;
  [key: number]: number; // OK，number 是 number | string 的子类型
}
```

`Record<K, T>` 是索引签名的类型安全替代，要求键类型明确。

**评分维度**：
- 解释索引签名语法（40%）
- 说明与具体属性的兼容性（30%）
- 区分索引签名和 Record（20%）
- 提到 string/number 索引签名限制（10%）

**常见错误**：
- 索引签名返回类型与具体属性类型冲突
- 用索引签名代替 interface 的明确属性定义
- 混淆 `Record<string, T>` 和 `{ [key: string]: T }`

**延伸追问**：
- 如何限制对象的键只能是特定的字符串联合？
- 索引签名与 `Object.keys()` 的类型有什么关系？

**口头回答版**：
> 索引签名用于描述对象中动态键的类型结构。 - [key: string]: T：字符串键索引 - [key: number]: T：数字键索引（数组常用） - [key: symbol]: T：symbol 键索引

---

<a id="FB-02-CO-A-007"></a>
### FB-02-CO-A-007：Function Overloads（函数重载）是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：function overloads、函数重载、签名、多态
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的函数重载，并说明它与联合类型参数的区别。

**参考答案**：

函数重载允许一个函数根据传入参数的不同类型返回不同的类型，提供多个函数签名。

```ts
function add(a: number, b: number): number;
function add(a: string, b: string): string;
function add(a: number | string, b: number | string): number | string {
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  return String(a) + String(b);
}

const n = add(1, 2);       // number
const s = add('a', 'b');   // string
```

与联合类型参数的区别：

- 函数重载：调用时返回类型更精确。
- 联合类型参数：返回类型通常是联合类型，调用后需要进一步收窄。

**评分维度**：
- 解释重载语法和作用（40%）
- 正确写出重载示例（30%）
- 区分重载与联合参数（30%）

**常见错误**：
- 重载签名与实现签名不匹配
- 重载顺序不当（更具体的签名应在前）
- 用重载替代更简单的泛型或联合类型

**延伸追问**：
- 重载函数的实现签名对外可见吗？
- 类的方法可以重载吗？

**参考资源**：
- [TypeScript 官方文档 - Function Overloads](https://www.typescriptlang.org/docs/handbook/2/functions.html#function-overloads)

**口头回答版**：
> 函数重载允许一个函数根据传入参数的不同类型返回不同的类型，提供多个函数签名。 与联合类型参数的区别： - 函数重载：调用时返回类型更精确。 - 联合类型参数：返回类型通常是联合类型，调用后需要进一步收窄。

---

<a id="FB-02-CA-A-001"></a>
### FB-02-CA-A-001：分析以下泛型代码的推断结果

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：泛型、类型推断、条件类型、infer、返回类型
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```ts
function createPair<T, U>(first: T, second: U): [T, U] {
  return [first, second];
}

const pair = createPair('hello', 42);

// ---

type Return<T> = T extends (...args: any[]) => infer R ? R : never;

function fetchUser() {
  return { id: 1, name: 'Tom' };
}

type FetchUserReturn = Return<typeof fetchUser>;
```

请分析 `pair` 和 `FetchUserReturn` 的类型分别是什么。

**参考答案**：

- `pair` 的类型是 `[string, number]`。
  - `T` 被推断为 `'hello'`，再拓宽（widening）为 `string`。
  - `U` 被推断为 `42`，再拓宽为 `number`。
  - 返回类型为 `[string, number]`。

- `FetchUserReturn` 的类型是 `{ id: number; name: string; }`。
  - `typeof fetchUser` 是函数类型 `() => { id: number; name: string }`。
  - 条件类型 `T extends (...args: any[]) => infer R ? R : never` 匹配函数签名，推断 `R` 为返回类型。
  - 因此最终类型为 `{ id: number; name: string }`。

**评分维度**：
- 正确推断 pair 类型（30%）
- 正确解释泛型推断过程（25%）
- 正确推断 FetchUserReturn 类型（25%）
- 解释 infer 在条件类型中的作用（20%）

**常见错误**：
- 认为 pair 是 `['hello', 42]` 字面量类型
- 不理解 `infer` 关键字的含义
- 混淆 `typeof` 在值和类型上下文中的用法

**延伸追问**：
- 如何让 `pair` 保持字面量类型 `['hello', 42]`？
- `ReturnType<T>` 和上面的 `Return<T>` 有什么区别？

**相关题目**：
- [FB-02-CO-P-001 infer 关键字](#FB-02-CO-P-001)

**口头回答版**：
> - pair 的类型是 [string, number]。 - T 被推断为 'hello'，再拓宽（widening）为 string。 - U 被推断为 42，再拓宽为 number。 - 返回类型为 [string, number]。

---

<a id="FB-02-CO-A-008"></a>
### FB-02-CO-A-008：`keyof` 和 `typeof` 操作符在类型上下文中有什么作用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：keyof、typeof、索引类型、类型查询、类型操作符
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中 `keyof` 和 `typeof` 操作符的作用，并举例说明它们如何配合使用。

**参考答案**：

- **`keyof T`**：获取类型 T 的所有公共属性键的联合类型。
- **`typeof v`**：在类型上下文中，获取变量 v 的类型。

```ts
interface User {
  id: number;
  name: string;
  age: number;
}

type UserKeys = keyof User; // 'id' | 'name' | 'age'

const user = {
  id: 1,
  name: 'Tom'
};

type UserType = typeof user; // { id: number; name: string }
type UserKey = keyof typeof user; // 'id' | 'name'
```

常见组合：

- `keyof typeof obj`：获取对象字面量的键联合。
- `T[K]`：索引访问类型，获取 T 中 K 对应的属性类型。

```ts
function getValue<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```

**评分维度**：
- 准确解释 keyof 作用（35%）
- 准确解释 typeof 在类型上下文中的作用（35%）
- 能举例说明组合使用（30%）

**常见错误**：
- 在值上下文中误用 `keyof`
- 混淆 JS 的 `typeof` 和 TS 的 `typeof`（后者在类型上下文中）
- 认为 `keyof` 可以获取私有属性

**延伸追问**：
- `keyof any` 的结果是什么？
- 如何获取一个数组的元素类型？

**相关题目**：
- [FB-02-CD-A-001 手写类型安全的 get 函数](#FB-02-CD-A-001)

**口头回答版**：
> - keyof T：获取类型 T 的所有公共属性键的联合类型。 - typeof v：在类型上下文中，获取变量 v 的类型。 - keyof typeof obj：获取对象字面量的键联合。 - T[K]：索引访问类型，获取 T 中 K 对应的属性类型。

---

<a id="FB-02-CO-A-009"></a>
### FB-02-CO-A-009：TypeScript 类的访问修饰符有哪些？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：class、访问修饰符、public、private、protected、Readonly
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中类的访问修饰符 `public`、`private`、`protected` 和 `readonly` 的区别。

**参考答案**：

| 修饰符 | 作用 |
|--------|------|
| `public` | 默认修饰符，任何地方都可访问 |
| `private` | 只能在类内部访问（编译期检查，运行时可通过如 `#` 以外的手段访问） |
| `protected` | 类内部及子类中可访问 |
| `readonly` | 只能在声明时或构造函数中赋值，之后只读 |

```ts
class Animal {
  public name: string;
  private age: number;
  protected species: string;
  readonly id: number;

  constructor(name: string, age: number, species: string, id: number) {
    this.name = name;
    this.age = age;
    this.species = species;
    this.id = id;
  }
}

class Dog extends Animal {
  bark() {
    console.log(this.species); // OK，protected 可在子类访问
    // console.log(this.age);    // Error，private 不可在子类访问
  }
}
```

注意：

- TS 的 `private` 是编译期概念，JS 私有字段应使用 `#field`。
- 构造函数参数上加修饰符可自动创建同名属性。

**评分维度**：
- 区分 4 种修饰符（60%）
- 能举例说明访问范围（30%）
- 提到 private 与 JS #field 的区别（10%）

**常见错误**：
- 认为 private 在运行时也能完全隔离访问
- 混淆 protected 和 private
- 不知道构造函数参数修饰符语法

**延伸追问**：
- `private` 和 `#private` 在 JS/TS 中有什么区别？
- 抽象类中的 abstract 方法和 protected 有什么关系？

**口头回答版**：
> | 修饰符 | 作用 | |--------|------| | public | 默认修饰符，任何地方都可访问 | | private | 只能在类内部访问（编译期检查，运行时可通过如 # 以外的手段访问） |

---

<a id="FB-02-SC-A-001"></a>
### FB-02-SC-A-001：如何用 TypeScript 设计一个可辨识联合（Discriminated Union）处理业务状态？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：discriminated union、可辨识联合、状态机、类型收窄
**出现频率**：高频
**预计回答时长**：5-10 分钟

**题目描述**：
假设有一个异步加载状态的业务场景，包含 idle、loading、success、error 四种状态。请用 TypeScript 设计类型，使得在每种状态下都能安全访问对应的数据。

**参考答案**：

使用可辨识联合，通过共有字段 `status` 区分不同状态：

```ts
type AsyncState<T> =
  | { status: 'idle' }
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; error: Error };

function render<T>(state: AsyncState<T>) {
  switch (state.status) {
    case 'idle':
      return 'Ready to load';
    case 'loading':
      return 'Loading...';
    case 'success':
      return `Data: ${state.data}`; // 安全访问 data
    case 'error':
      return `Error: ${state.error.message}`; // 安全访问 error
    default:
      // 穷尽性检查
      const _exhaustive: never = state;
      return _exhaustive;
  }
}
```

设计要点：

1. 每个分支有唯一的字面量 tag（如 `status`）。
2. 分支专属数据只在该分支中存在。
3. 配合 `switch` 或 `if` 做类型收窄。
4. 使用 `never` 做穷尽性检查，防止遗漏状态。

**评分维度**：
- 正确定义可辨识联合（40%）
- 分支数据隔离设计合理（30%）
- 使用 switch 收窄并访问专属数据（20%）
- 使用 never 穷尽性检查（10%）

**常见错误**：
- 所有数据都放在一个类型里，导致可选属性泛滥
- 不使用字面量 tag，无法用 switch 收窄
- 忘记做穷尽性检查

**延伸追问**：
- 如果新增一种状态但没有更新 switch，TypeScript 会如何提示？
- 可辨识联合和 Redux action 设计有什么关系？

**参考资源**：
- [TypeScript 官方文档 - Discriminated Unions](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions)

**口头回答版**：
> 使用可辨识联合，通过共有字段 status 区分不同状态： 每个分支有唯一的字面量 tag（如 status）。 分支专属数据只在该分支中存在。 配合 switch 或 if 做类型收窄。

---

<a id="FB-02-CD-A-003"></a>
### FB-02-CD-A-003：手写一个 DeepReadonly 类型

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：递归类型、DeepReadonly、映射类型、工具类型
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请实现一个 `DeepReadonly<T>` 类型，使对象的所有层级属性都变为只读，包括数组和嵌套对象。

**参考答案**：

```ts
type DeepReadonly<T> = T extends (infer R)[]
  ? ReadonlyArray<DeepReadonly<R>>
  : T extends object
    ? { readonly [K in keyof T]: DeepReadonly<T[K]> }
    : T;

// 使用
interface User {
  name: string;
  address: {
    city: string;
  };
  tags: string[];
}

type ReadonlyUser = DeepReadonly<User>;

const user: ReadonlyUser = {
  name: 'Tom',
  address: { city: 'Beijing' },
  tags: ['admin']
};

// user.address.city = 'Shanghai'; // Error
// user.tags.push('guest');        // Error
```

要点：

- 使用条件类型判断是否为数组，避免数组方法被递归为对象键。
- 使用映射类型递归处理对象属性。
- 基本类型保持不变。

**评分维度**：
- 正确处理对象属性递归（40%）
- 正确处理数组类型（30%）
- 基本类型保持不变（20%）
- 能写出使用示例（10%）

**常见错误**：
- 直接用 `Readonly<T>`，只处理第一层
- 数组被当成普通对象处理，导致 `length` 等属性也递归
- 没有处理函数、Map、Set 等特殊类型

**延伸追问**：
- 如何处理函数类型，使其也被 DeepReadonly 忽略？
- 如果 T 是 Promise 或 Map，应该如何处理？

**口头回答版**：
> - 使用条件类型判断是否为数组，避免数组方法被递归为对象键。 - 使用映射类型递归处理对象属性。 - 基本类型保持不变。

---

<a id="FB-02-CO-A-010"></a>
### FB-02-CO-A-010：TypeScript 的模块解析策略有哪些？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：02 TypeScript
**标签**：module resolution、模块解析、classic、node、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的模块解析策略，并说明 `classic` 和 `node` 两种策略的区别。

**参考答案**：

模块解析是指 TypeScript 编译器如何根据 `import` / `export` 语句找到对应的模块文件。TS 提供两种解析策略：

1. **Classic**（经典策略）
   - TS 1.6 之前的默认策略。
   - 对于相对路径导入，只查找 `.ts`、`.d.ts`、`.tsx` 文件。
   - 对于非相对路径导入，从当前目录向上查找。
   - 不识别 `node_modules`。

2. **Node**（Node.js 策略，现代默认）
   - 模拟 Node.js 的模块解析算法。
   - 相对路径导入会查找 `.tsx`、`.ts`、`.d.ts`、`.jsx`、`.js`（按配置顺序）。
   - 非相对路径导入会从 `node_modules` 中查找。
   - 支持 `package.json` 中的 `types`、`main`、`exports` 字段。

```json
{
  "compilerOptions": {
    "moduleResolution": "node",
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

相关配置：

- `baseUrl`：非相对模块解析的基地址。
- `paths`：路径映射，用于别名解析。
- `rootDirs`：将多个目录视为一个根目录。
- `typeRoots` / `types`：控制 @types 包的加载。

**评分维度**：
- 解释两种解析策略（40%）
- 说明 Node 策略的查找过程（30%）
- 提到 paths / baseUrl 配置（20%）
- 说明 modern bundler 与 tsc 解析的差异（10%）

**常见错误**：
- 不知道 classic 和 node 的区别
- 配置了 paths 但忘记配置 baseUrl
- 混淆运行时模块解析和编译期模块解析

**延伸追问**：
- Vite/Webpack 中的路径别名与 tsconfig paths 有什么关系？
- `exports` 字段如何影响 TypeScript 的模块解析？

**参考资源**：
- [TypeScript 官方文档 - Module Resolution](https://www.typescriptlang.org/docs/handbook/module-resolution.html)

**口头回答版**：
> 模块解析是指 TypeScript 编译器如何根据 import / export 语句找到对应的模块文件。 TS 提供两种解析策略： Classic（经典策略） - TS 1.6 之前的默认策略。

---
<a id="FB-02-CO-A-014"></a>
### FB-02-CO-A-014：函数重载的使用场景和实现方式是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：函数重载、overload、类型签名
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请用函数重载为同一个函数设计多个调用签名。

**参考答案**：

函数重载为同一函数提供多个**调用签名**，编译器按调用处实参类型匹配签名并给出精确返回类型；最后跟一个**实现签名**（对外不可见），它必须兼容所有重载签名。

```ts
function add(a: number, b: number): number;
function add(a: string, b: string): string;
function add(a: number | string, b: number | string): number | string {
  if (typeof a === 'number' && typeof b === 'number') return a + b;
  return String(a) + String(b);
}

const n = add(1, 2);      // number
const s = add('a', 'b');  // string
// add(1, 'b');           // Error: 没有匹配的重载
```

规则与建议：

1. 重载签名从上到下匹配，更具体的签名放前面。
2. 实现签名不暴露给调用方，调用只能匹配重载签名。
3. 适用场景是"参数类型决定返回类型"；若返回值与参数无关联，联合类型参数更简单；若返回类型跟随输入泛型，优先用泛型而不是堆叠重载。


**评分维度**：
- 签名设计（40%）：多个调用签名
- 实现兼容（30%）：实现签名兼容所有重载
- 场景（30%）：根据参数类型返回不同结果

**常见错误**：
- 重载签名没有实现签名
- 实现签名参数类型比重载更窄
- 在可以用联合类型和泛型解决的场景滥用重载

**口头回答版**：
> 函数重载通过多个调用签名描述不同参数组合，实现签名必须兼容所有签名，适合参数类型决定返回类型的场景。

<a id="FB-02-CO-A-015"></a>
### FB-02-CO-A-015：索引签名与 Record 类型有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：索引签名、Record、映射类型、键类型
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较 `[key: string]: T` 与 `Record<string, T>` 的用法和约束差异。

**参考答案**：

- 索引签名 `[key: string]: T`：在 interface/类型字面量中声明"任意动态键"，键类型只能是 `string`、`number`、`symbol` 或其子类型（如模板字面量类型）。
- `Record<K, T>`：内置映射类型，等价于 `{ [P in K]: T }`。`K` 可以是字面量联合，能表达**固定键集合**的对象。

```ts
interface Dict { [key: string]: number } // 任意字符串键
type Dict2 = Record<string, number>;      // 与上面等价

type Roles = Record<'admin' | 'user', number>; // 必须恰好包含 admin 和 user
const r: Roles = { admin: 1, user: 2 };        // 缺键、错键、多键都报错
```

选择建议：

- 键集合已知且有限（状态映射、权限表）：用 `Record<字面量联合, T>`，键拼错、漏键都能被检查出来。
- 键完全动态（字典、缓存表）：用索引签名或 `Record<string, T>`。
- 注意 `Record<string, T>` 会丢失具体键的信息（`Object.keys` 返回 `string[]`）；需要精确键时用字面量联合。


**评分维度**：
- 定义方式（30%）：接口索引签名 vs Record
- 键类型（40%）：Record 支持字面量联合，索引签名只接受 string/number/symbol
- 使用场景（30%）：动态属性 vs 固定键集合

**常见错误**：
- 认为 Record 不支持字面量键联合
- 在需要已知键集合时仍用索引签名，丢失精确类型
- 索引签名中键名为保留字导致意外问题

**口头回答版**：
> 索引签名描述任意动态属性；Record 更简洁，支持字面量联合键，适合固定键集合。

<a id="FB-02-CO-A-016"></a>
### FB-02-CO-A-016：什么是模板字面量类型？举一个实际例子。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：模板字面量类型、字符串类型、类型体操
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释模板字面量类型如何构造字符串联合类型。

**参考答案**：

模板字面量类型用反引号在**类型层面**拼接字符串字面量；占位符是联合类型时生成笛卡尔积。

```ts
type EventName<T extends string> = `on${Capitalize<T>}`;
type ClickEvent = EventName<'click'>; // 'onClick'

type Size = 'sm' | 'md';
type Color = 'red' | 'blue';
type Token = `${Size}-${Color}`; // 'sm-red' | 'sm-blue' | 'md-red' | 'md-blue'
```

配套内置字符串工具类型：`Capitalize`、`Uncapitalize`、`Uppercase`、`Lowercase`。

典型场景：

1. 事件名/回调名约束：`on${Capitalize<Event>}`。
2. CSS 变量与设计 token：`--color-${ThemeKey}`。
3. 映射类型键重映射自动生成 getter：``[K in keyof T as `get${Capitalize<string & K>}`]``。
4. 配合 `infer` 反向解析字符串：``T extends `on${infer E}` ? E : never``。

注意：联合成员过多时笛卡尔积会爆炸式增长（如 100×100 生成一万个成员），显著拖慢编译并可能触发类型实例化深度限制。


**评分维度**：
- 语法（40%）：反引号组合类型
- 生成联合（30%）：多个占位符生成笛卡尔积
- 场景（30%）：事件名、路由、CSS 变量

**常见错误**：
- 把模板字面量类型和普通字符串模板混淆
- 在不需要精确字符串类型的场景过度使用
- 不理解 Capitalize、Uppercase 等内置字符串工具类型

**口头回答版**：
> 模板字面量类型通过反引号组合字面量类型生成字符串联合，适合事件名、路由等场景。

<a id="FB-02-CO-A-017"></a>
### FB-02-CO-A-017：什么是声明合并与模块增强？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：声明合并、模块增强、interface、declare
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Declaration Merging 和 Module Augmentation 的使用场景。

**参考答案**：

声明合并（Declaration Merging）：同名的 `interface`、`namespace`、`enum`（及其与函数/类的组合）会被编译器合并为一个定义；`type` 不支持。最常见的是同名 interface 的属性合并，同名属性类型冲突会报错。

模块增强（Module Augmentation）：利用 interface 合并机制，通过 `declare module '包名'` 在不修改第三方库源码的情况下扩展其类型。

```ts
// types/vue.d.ts —— 给 Vue 组件实例挂载全局属性的类型
import type { ApiClient } from './api';

declare module 'vue' {
  interface ComponentCustomProperties {
    $api: ApiClient;
  }
}

export {}; // 关键：让文件成为模块，declare module 才是增强而非覆盖
```

要点与坑：

1. 增强文件必须在 tsconfig 的 `include` 范围内，否则不生效。
2. 文件本身是模块（有顶层 import/export）时，`declare module` 才是"增强"；否则会被当成整个模块的完整声明，覆盖原类型。
3. 只能合并扩展（加属性），不能修改或删除已有声明。
4. 全局类型扩展用 `declare global`，与模块增强是两个机制。


**评分维度**：
- 声明合并（40%）：同名 interface/namespace 合并
- 模块增强（40%）：declare module 扩展第三方类型
- 场景（20%）：插件属性、全局类型扩展

**常见错误**：
- 用 type 做声明合并
- 模块增强没有放在正确的 .d.ts 文件导致不生效
- 混淆 declare module 与 import 的语法

**口头回答版**：
> 声明合并让同名声明自动合并；模块增强通过 declare module 为第三方库扩展类型。

<a id="FB-02-CO-A-018"></a>
### FB-02-CO-A-018：枚举 Enum 有哪些缺陷？可以用什么替代？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：Enum、联合类型、const assertion、类型安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 enum 的编译产物、类型安全问题和替代方案。

**参考答案**：

enum 的缺陷：

1. 编译产物臃肿：普通 enum 生成运行时对象，数字枚举还带反向映射，且无法 tree-shake。
2. `const enum` 的兼容风险：编译期内联导致跨包消费方在 `isolatedModules`（esbuild/swc/Babel 单文件转译）下报错；内联值与源码解耦，枚举值变更后消费方必须重新编译。
3. 类型行为不一致：数字枚举可与任意 `number` 互相赋值（类型不安全）；字符串枚举又要求显式成员，行为与联合类型不一致，容易混淆。
4. 运行时对象与类型是两套概念，心智负担大。

替代方案——`as const` 对象 + 联合类型：

```ts
const Status = {
  Pending: 'pending',
  Done: 'done',
} as const;

type Status = (typeof Status)[keyof typeof Status]; // 'pending' | 'done'

function handle(s: Status) { /* switch 可穷尽检查 */ }
handle(Status.Pending); // 运行时对象可用，类型是纯字面量联合
```

好处：运行时值可用、可 tree-shake、类型即字面量联合（与 switch 收窄、`satisfies` 配合更好）、无 isolatedModules 风险。不需要"名称即值"语义时可直接写字面量联合 `type Status = 'pending' | 'done'`。


**评分维度**：
- 编译产物（30%）：运行时对象和反向映射
- 体积（20%）：增加打包体积
- 替代（30%）：as const 联合类型
- const enum 风险（20%）：isolatedModules 报错

**常见错误**：
- 在所有场景使用 enum 而不考虑打包体积
- const enum 跨包导出导致 isolatedModules 报错
- 用字符串枚举时混淆运行时值和类型名

**口头回答版**：
> enum 会增加运行时对象和体积，可用 as const 对象加联合类型替代，以获得更好推断和 tree-shaking。

<a id="FB-02-CO-A-019"></a>
### FB-02-CO-A-019：字面量类型与联合类型如何结合使用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：字面量类型、联合类型、类型收窄、枚举
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请用字面量联合类型定义状态和事件名，并说明类型收窄优势。

**参考答案**：

字面量类型把"具体的值"当作类型（`'idle'`、`200`、`true`）；联合类型把多个成员组合成"其中之一"。两者结合即字面量联合，是 TS 中替代 enum 的主流方式。

```ts
type Status = 'idle' | 'loading' | 'success' | 'error';

function handle(s: Status) {
  switch (s) {
    case 'idle': return '就绪';
    case 'loading': return '加载中';
    case 'success': return '成功';
    case 'error': return '失败';
    default:
      const _exhaustive: never = s; // 穷尽检查：漏分支时这里报错
      return _exhaustive;
  }
}
```

优势：

1. 编译期防拼写错误：`'lodding'` 直接报错，IDE 自动补全列出全部成员。
2. 控制流收窄：`if (s === 'loading')` 或 switch 中类型精确到单个字面量。
3. 穷尽性检查：配合 `never` 兜底，新增成员时所有未处理的 switch 都会编译报错。
4. 可扩展为可辨识联合（discriminated union），给每个状态携带不同的数据字段。

注意：成员过多（几十上百）时类型提示与编译性能都会变差，此时应按域拆分联合或改用映射类型。


**评分维度**：
- 字面量类型（30%）：具体值作为类型
- 联合类型（30%）：组合多个字面量
- 类型收窄（40%）：switch 穷尽检查

**常见错误**：
- 用 string 代替字面量联合，丢失类型检查
- 联合类型成员过多导致类型提示困难
- switch 没有 default，编译器无法穷尽检查

**口头回答版**：
> 字面量联合类型用于状态和事件名，可在 switch 中实现穷尽检查，减少拼写错误。

<a id="FB-02-CO-A-020"></a>
### FB-02-CO-A-020：TypeScript 中的类型保护（Type Guards）有哪些？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：Type Guards、typeof、instanceof、自定义保护
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举内置和自定义类型保护，并说明它们如何收窄类型。

**参考答案**：

内置保护：

- `typeof`：收窄基本类型（string/number/boolean/symbol/undefined/function/bigint）。注意 `typeof null === 'object'` 的历史陷阱。
- `instanceof`：按原型链收窄类实例；对 interface 无效（接口编译后不存在）。
- `in`：按属性存在性区分联合成员（`'bark' in animal`）。
- `Array.isArray`：区分数组与普通对象（`typeof []` 也是 `'object'`）。
- 字面量判等 + switch：可辨识联合的 tag 收窄。

自定义保护：返回**类型谓词** `value is Type` 的函数，配合控制流分析收窄。

```ts
interface User { id: number; name: string }

function isUser(v: unknown): v is User {
  return (
    typeof v === 'object' && v !== null &&
    typeof (v as User).id === 'number' &&
    typeof (v as User).name === 'string'
  );
}

function greet(input: unknown) {
  if (isUser(input)) console.log(input.name); // 收窄为 User
}
```

注意：类型谓词是"开发者对编译器的承诺"，函数体检查逻辑必须与声明的类型一致，否则会把错误数据窄化进来。复杂场景建议用 Zod 等 schema 库，类型从 schema 推导，避免手写偏差。


**评分维度**：
- 内置保护（50%）：typeof/instanceof/in/Array.isArray
- 自定义保护（30%）：value is Type
- 收窄效果（20%）：控制流分析

**常见错误**：
- 自定义类型保护函数没有返回类型谓词
- 用 as 强制断言替代类型保护
- 对联合类型成员使用 typeof 无法区分的场景未用自定义保护

**口头回答版**：
> 类型保护通过 typeof、instanceof、in、自定义谓词函数收窄联合类型，避免使用 as 断言。

<a id="FB-02-CO-A-021"></a>
### FB-02-CO-A-021：泛型默认值如何与条件类型结合使用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：泛型默认值、条件类型、infer、类型工具
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请写一个带默认类型参数的泛型工具，并解释其推导过程。

**参考答案**：

泛型默认值 `T = X` 在调用方不提供类型参数时回退到预设类型；与条件类型结合可做出"输入决定输出、缺省有兜底"的工具类型。

```ts
// 输入已是数组则原样返回，否则包装成数组
type MaybeArray<T = unknown> = T extends any[] ? T : T[];

type A = MaybeArray<string>;   // string[]
type B = MaybeArray<number[]>; // number[]
type C = MaybeArray;           // unknown[]（先用默认值 unknown 再推导）

// 函数场景
function wrap<T = string>(value?: T): T extends any[] ? T : T[] {
  return (Array.isArray(value) ? value : [value]) as any;
}
```

推导顺序：先看调用处是否显式提供或可由实参推断出 `T`；都不行才用默认值；然后条件类型按 `T extends ...` 求值。注意分配性：裸 `T` 传入联合类型时条件类型会逐成员分配。

常见误区：默认值（`T = X`）与约束（`T extends X`）是两回事——约束限制"能传什么"，默认值决定"不传时是什么"，二者可同时存在：`T extends object = {}`。


**评分维度**：
- 默认值（40%）：未传类型时的回退
- 条件类型（40%）：extends 分支选择
- 组合效果（20%）：推导输出类型

**常见错误**：
- 默认值使用 any 导致类型安全丢失
- 条件类型分支没有覆盖所有输入情况
- 混淆默认值与类型约束 extends

**口头回答版**：
> 泛型默认值与条件类型结合，可在未传类型时回退默认值，并按条件推导输出类型。
---
<a id="FB-02-CO-A-022"></a>
### FB-02-CO-A-022：TypeScript 中类型断言 `as` 与尖括号语法有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型断言、as、尖括号、JSX
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明两种语法形式的差异及在 JSX 中为什么推荐用 as。

**参考答案**：

两种语法语义完全相同，都是编译期断言，不影响运行时值：

```ts
const len1 = (someValue as string).length;
const len2 = (<string>someValue).length; // 仅 .ts 文件可用
```

差异与建议：

1. TSX/JSX 冲突：`.tsx` 文件中 `<string>value` 会被解析成 JSX 标签，语法层面直接冲突，因此 TSX 里只能用 `as`。
2. 一致性：团队规范通常统一用 `as`，避免同一项目两种风格并存；`as` 的语序（值在前、类型在后）也更接近普通表达式，可读性更好。
3. 二者都不做运行时转换：`as string` 不会让数字变成字符串。跨不兼容类型断言（如 `number as string`）会被编译器拦截，需要 `as unknown as string` 双重断言——这本身就是危险信号。
4. 优先使用类型守卫、`satisfies` 等更安全的方式，断言应是最后手段并配注释说明依据。


**评分维度**：
- 语法差异（40%）：as vs 尖括号
- JSX 限制（40%）：尖括号冲突
- 推荐做法（20%）：统一使用 as

**常见错误**：
- 在 TSX 中使用尖括号导致解析错误
- 把类型断言当成类型转换在运行时生效
- 用 as 绕过类型检查而不加注释说明

**口头回答版**：
> as 和尖括号类型断言功能相同，TSX 中尖括号与 JSX 冲突，推荐统一使用 as。
---

## 深入题（19 道）{#proficient}

<a id="FB-02-CO-P-001"></a>
### FB-02-CO-P-001：`infer` 关键字的作用是什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：infer、条件类型、类型提取、类型推断、类型编程
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中 `infer` 关键字的作用，并举例说明如何使用它从复杂类型中提取子类型。

**参考答案**：

`infer` 关键字用于在条件类型中声明一个类型变量，让 TypeScript 从待推断的类型中提取某一部分。

```ts
// 提取数组元素类型
type ElementType<T> = T extends (infer E)[] ? E : never;

type A = ElementType<number[]>; // number
type B = ElementType<string>;   // never

// 提取函数返回类型
type Return<T> = T extends (...args: any[]) => infer R ? R : never;

function fn() {
  return { a: 1 };
}

type R = Return<typeof fn>; // { a: number }

// 提取 Promise 的泛型参数
type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;
type C = UnwrapPromise<Promise<string>>; // string
```

`infer` 只能在条件类型的 `extends` 子句中使用，不能在其他地方声明类型变量。

**评分维度**：
- 解释 infer 的基本作用（40%）
- 举例提取数组/函数/Promise 类型（40%）
- 说明 infer 的使用位置限制（20%）

**常见错误**：
- 在条件类型外使用 infer
- 不理解 infer 只能推断一个候选类型
- 不会处理 infer 失败的情况

**延伸追问**：
- 如何从函数参数类型中提取第二个参数类型？
- `infer` 在多个候选类型时会如何选择？

**相关题目**：
- [FB-02-CO-A-004 条件类型](#FB-02-CO-A-004)

**口头回答版**：
> infer 关键字用于在条件类型中声明一个类型变量，让 TypeScript 从待推断的类型中提取某一部分。 infer 只能在条件类型的 extends 子句中使用，不能在其他地方声明类型变量。

---

<a id="FB-02-CO-P-002"></a>
### FB-02-CO-P-002：什么是 Template Literal Types（模板字面量类型）？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：template literal types、模板字面量类型、字符串操作、类型编程
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的模板字面量类型，并举例说明其应用场景。

**参考答案**：

模板字面量类型允许使用字符串模板在类型层面构造新的字符串类型，语法与 JS 模板字符串类似。

```ts
type EventName<T extends string> = `on${Capitalize<T>}`;

type ClickEvent = EventName<'click'>; // 'onClick'
type HoverEvent = EventName<'hover'>; // 'onHover'
```

应用场景：

1. **生成事件名**：
   ```ts
   type Events = 'click' | 'change';
   type Handlers = `on${Capitalize<Events>}`; // 'onClick' | 'onChange'
   ```

2. **CSS 变量名**：
   ```ts
   type ThemeKey = 'primary' | 'secondary';
   type CSSVar = `--color-${ThemeKey}`; // '--color-primary' | '--color-secondary'
   ```

3. **对象键转换**：
   ```ts
   type Getters<T> = {
     [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
   };
   ```

模板字面量类型常与 `as` 重映射、条件类型、infer 结合使用。

**评分维度**：
- 解释模板字面量类型语法（40%）
- 举例说明应用场景（40%）
- 提到与映射类型 as 重映射的结合（20%）

**常见错误**：
- 把模板字面量类型等同于运行时模板字符串
- 不了解 `Capitalize`、`Uppercase` 等内置字符串操作类型
- 在模板中错误拼接非 string 类型

**延伸追问**：
- 如何从模板字面量类型中提取变量部分？
- 模板字面量类型在大规模联合类型上会有什么性能问题？

**参考资源**：
- [TypeScript 官方文档 - Template Literal Types](https://www.typescriptlang.org/docs/handbook/2/template-literal-types.html)

**口头回答版**：
> 模板字面量类型允许使用字符串模板在类型层面构造新的字符串类型，语法与 JS 模板字符串类似。 模板字面量类型常与 as 重映射、条件类型、infer 结合使用。

---

<a id="FB-02-CD-P-001"></a>
### FB-02-CD-P-001：手写一个类型安全的 Promise.all

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：泛型、tuple、Promise、类型推断、递归类型
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请实现一个类型安全的 `all` 函数，接收一个 Promise 数组或元组，返回的 Promise 解析为对应的结果数组或元组类型。

**参考答案**：

```ts
type PromiseTuple<T extends readonly unknown[]> = {
  -readonly [P in keyof T]: Promise<Awaited<T[P]>> | T[P];
};

async function all<T extends readonly unknown[]>(
  values: PromiseTuple<T>
): Promise<{ -readonly [P in keyof T]: Awaited<T[P]> }> {
  return Promise.all(values) as any;
}

// 使用
const result = await all([
  Promise.resolve(1),
  Promise.resolve('hello'),
  Promise.resolve(true)
]);
// result 类型为 [number, string, boolean]

const names = await all(['a', 'b']); // string[]
```

要点：

- 使用泛型 `T extends readonly unknown[]` 捕获输入元组类型。
- 使用 `Awaited<T[P]>`（TS 4.5+）递归解开 Promise 嵌套。
- 输出保持元组结构。

**评分维度**：
- 正确捕获输入元组类型（30%）
- 正确推断输出元组类型（30%）
- 使用 Awaited 处理 Promise 嵌套（25%）
- 处理数组和元组两种情况（15%）

**常见错误**：
- 返回类型写成 `Promise<T[]>`，丢失元组结构
- 不处理 Promise 中的 Promise（嵌套 Promise）
- 使用 any 作为返回类型

**延伸追问**：
- 如果输入数组长度不固定，如何设计返回类型？
- 如何处理输入中的非 Promise 值？

**口头回答版**：
> - 使用泛型 T extends readonly unknown[] 捕获输入元组类型。 - 使用 Awaited`<T[P]60>`（TS 4.5+）递归解开 Promise 嵌套。 - 输出保持元组结构。

---

<a id="FB-02-CO-P-003"></a>
### FB-02-CO-P-003：什么是 Recursive Types（递归类型）？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：recursive types、递归类型、树、JSON、深度类型
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的递归类型，并举例说明如何使用递归类型定义树形结构或 JSON 类型。

**参考答案**：

递归类型是指在类型定义中引用自身的类型，用于表达嵌套、树形或自相似结构。

```ts
// 树节点
interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}

const tree: TreeNode<number> = {
  value: 1,
  children: [
    { value: 2, children: [] },
    { value: 3, children: [{ value: 4, children: [] }] }
  ]
};

// JSON 类型
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

const data: JSONValue = {
  name: 'Tom',
  scores: [90, 85],
  meta: { active: true }
};
```

注意：

- TS 4.1 之前对递归类型有较多限制，现在已大幅改善。
- 递归类型过深可能导致类型实例化过深错误（Type instantiation is excessively deep）。

**评分维度**：
- 解释递归类型的概念（40%）
- 举例定义树形结构（30%）
- 举例定义 JSON 类型（20%）
- 提到递归深度的限制（10%）

**常见错误**：
- 递归类型没有终止条件
- 在递归映射类型中导致无限递归
- 不了解 TS 版本对递归类型的支持差异

**延伸追问**：
- 递归类型在编译时有什么性能风险？
- 如何用递归类型实现 DeepPartial？

**相关题目**：
- [FB-02-CD-A-003 手写 DeepReadonly](#FB-02-CD-A-003)

**口头回答版**：
> 递归类型是指在类型定义中引用自身的类型，用于表达嵌套、树形或自相似结构。 - TS 4.1 之前对递归类型有较多限制，现在已大幅改善。 - 递归类型过深可能导致类型实例化过深错误（Type instantiation is excessively deep）。

---

<a id="FB-02-CO-P-004"></a>
### FB-02-CO-P-004：什么是 Branded Types（品牌类型）？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：branded types、品牌类型、名义类型、类型安全、newtype
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的 Branded Types，并说明它与基于结构类型的普通类型有什么区别。举例说明其应用场景。

**参考答案**：

TypeScript 默认是结构类型系统（structural typing），只要结构相同就视为兼容。Branded Types 通过在类型中添加一个不可见的标记属性，模拟名义类型（nominal typing），使相同结构但语义不同的类型不兼容。

```ts
type UserID = string & { __brand: 'UserID' };
type OrderID = string & { __brand: 'OrderID' };

function createUserID(id: string): UserID {
  return id as UserID;
}

function queryUser(id: UserID) {
  // ...
}

const userId = createUserID('123');
const orderId = '123' as OrderID;

queryUser(userId); // OK
// queryUser(orderId); // Error: OrderID 不能赋值给 UserID
```

应用场景：

- 区分不同业务含义的 ID（UserID、OrderID、ProductID）。
- 区分不同单位（米、厘米、像素）。
- 防止不同语义但结构相同的值被混用。

**评分维度**：
- 解释结构类型与名义类型的区别（30%）
- 说明 Branded Types 的实现原理（35%）
- 举例应用场景（25%）
- 提到运行时 brand 不存在（10%）

**常见错误**：
- 认为 brand 属性在运行时存在
- 直接 `as UserID` 而不通过工厂函数
- 把 brand 类型设计得过于复杂

**延伸追问**：
- Branded Types 和私有构造函数类有什么区别？
- 如何在 JSON 序列化中保留 Branded Types 的语义？

**参考资源**：
- [TypeScript 官方文档 - Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)

**口头回答版**：
> TypeScript 默认是结构类型系统（structural typing），只要结构相同就视为兼容。 Branded Types 通过在类型中添加一个不可见的标记属性，模拟名义类型（nominal typing），使相同结构但语义不同的类型不兼容。 - 区分不同业务含义的 ID（UserID、OrderID、ProductID）。 - 区分不同单位（米、厘米、像素）。

---

<a id="FB-02-CO-P-005"></a>
### FB-02-CO-P-005：什么是 Declaration Merging（声明合并）？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：declaration merging、声明合并、interface、namespace、扩展
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的声明合并，并举例说明 interface、namespace 和 enum 的合并行为。

**参考答案**：

声明合并是指 TypeScript 编译器将多个同名声明合并为一个声明的特性，主要用于扩展类型定义。

```ts
// interface 合并
interface User {
  name: string;
}
interface User {
  age: number;
}

const user: User = { name: 'Tom', age: 20 }; // 合并为 { name: string; age: number }

// namespace 与函数合并
function greet(name: string) {
  console.log(`Hello, ${name}`);
}
namespace greet {
  export let version = '1.0';
}

greet('Tom');
console.log(greet.version);

// namespace 与 class 合并
class Album {
  label!: Album.AlbumLabel;
}
namespace Album {
  export class AlbumLabel {
    name!: string;
  }
}
```

注意：

- 只有 `interface`、`namespace`、`enum` 支持声明合并。
- `type` 别名不支持声明合并。
- 合并的成员必须是唯一且不冲突的。

**评分维度**：
- 解释声明合并概念（30%）
- 举例 interface 合并（30%）
- 举例 namespace 与函数/class 合并（30%）
- 说明 type 不支持合并（10%）

**常见错误**：
- 试图合并 type 别名
- 合并 interface 时出现同名但不同类型的属性
- 不了解声明合并的实际应用场景

**延伸追问**：
- 声明合并和模块增强（Module Augmentation）有什么关系？
- 为什么第三方库扩展全局类型时常用 interface 合并？

**相关题目**：
- [FB-02-CO-P-006 模块增强](#FB-02-CO-P-006)

**口头回答版**：
> 声明合并是指 TypeScript 编译器将多个同名声明合并为一个声明的特性，主要用于扩展类型定义。 - 只有 interface、namespace、enum 支持声明合并。 - type 别名不支持声明合并。 - 合并的成员必须是唯一且不冲突的。

---

<a id="FB-02-CO-P-006"></a>
### FB-02-CO-P-006：什么是 Module Augmentation（模块增强）？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：module augmentation、模块增强、declare module、扩展第三方库
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中的模块增强，并说明如何为第三方库扩展类型定义。

**参考答案**：

模块增强用于在不修改第三方库源码的情况下，扩展其导出的类型或模块声明。

```ts
// 为 axios 扩展自定义 config 字段
declare module 'axios' {
  export interface AxiosRequestConfig {
    customHeader?: string;
    retryCount?: number;
  }
}

// 之后使用时
transport.get('/api', { customHeader: 'xxx', retryCount: 3 });
```

要点：

- 使用 `declare module 'module-name' { ... }`。
- 内部使用 `interface` 进行声明合并，扩展原有类型。
- 模块增强文件需要被 TS 编译器包含（在 tsconfig 的 include 中）。

常见场景：

- 为 Vue 的 ComponentCustomProperties 添加全局属性。
- 为 Express 的 Request 添加自定义字段。
- 为 styled-components 扩展 theme 类型。

**评分维度**：
- 解释模块增强概念（30%）
- 正确写出 declare module 语法（30%）
- 举例说明扩展第三方类型（30%）
- 说明文件需要被包含在编译中（10%）

**常见错误**：
- 使用 type 而不是 interface 进行扩展
- 模块增强文件未被 tsconfig 包含
- 在 declare module 中重复定义原有属性导致冲突

**延伸追问**：
- 模块增强和全局类型声明（declare global）有什么区别？
- 如何为第三方库新增一个全新的导出？

**参考资源**：
- [TypeScript 官方文档 - Module Augmentation](https://www.typescriptlang.org/docs/handbook/declaration-merging.html#module-augmentation)

**口头回答版**：
> 模块增强用于在不修改第三方库源码的情况下，扩展其导出的类型或模块声明。 - 使用 declare module 'module-name' { ... }。 - 内部使用 interface 进行声明合并，扩展原有类型。 - 模块增强文件需要被 TS 编译器包含（在 tsconfig 的 include 中）。

---

<a id="FB-02-CO-P-007"></a>
### FB-02-CO-P-007：什么是 Variance（型变）？请解释协变、逆变、双变和不变。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：variance、协变、逆变、双变、不变、类型兼容性
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请解释 TypeScript 中的型变（Variance）概念，包括协变（Covariance）、逆变（Contravariance）、双变（Bivariance）和不变（Invariance），并举例说明。

**参考答案**：

型变描述的是复合类型（如函数参数、返回值、数组元素）与子类型关系之间的方向。

设 `Dog extends Animal`：

| 型变 | 含义 | TypeScript 行为 | 示例 |
|------|------|-----------------|------|
| **协变 Covariant** | 子类型关系方向相同 | 返回值、对象属性、数组元素 | `Dog[]` 是 `Animal[]` 的子类型 |
| **逆变 Contravariant** | 子类型关系方向相反 | 函数参数（strictFunctionTypes 开启时） | `(animal: Animal) => void` 是 `(dog: Dog) => void` 的子类型 |
| **双变 Bivariant** | 同时允许协变和逆变 | 函数参数（strictFunctionTypes 关闭时） | 兼容性更宽松 |
| **不变 Invariant** | 只允许完全相同类型 | 可变数据结构、泛型参数 | `Array<Dog>` 与 `Array<Animal>` 在不安全操作时不兼容 |

```ts
interface Animal { name: string }
interface Dog extends Animal { breed: string }

// 协变：返回值
type GetAnimal = () => Animal;
type GetDog = () => Dog;
const getDog: GetDog = () => ({ name: 'Tom', breed: 'Husky' });
const getAnimal: GetAnimal = getDog; // OK，返回值协变

// 逆变：参数（strictFunctionTypes 下）
type FeedAnimal = (animal: Animal) => void;
type FeedDog = (dog: Dog) => void;
const feedAnimal: FeedAnimal = (a) => console.log(a.name);
const feedDog: FeedDog = feedAnimal; // OK，参数逆变
// feedAnimal = feedDog; // Error
```

**评分维度**：
- 准确解释四种型变概念（50%）
- 能举例说明协变和逆变（30%）
- 提到 strictFunctionTypes 的影响（20%）

**常见错误**：
- 混淆协变和逆变的方向
- 认为 TypeScript 中所有地方都是协变
- 不理解为什么函数参数是逆变

**延伸追问**：
- `strictFunctionTypes` 关闭时为什么会有双变？这有什么风险？
- TypeScript 中泛型参数默认是什么型变？

**参考资源**：
- [TypeScript 官方文档 - Type Compatibility](https://www.typescriptlang.org/docs/handbook/type-compatibility.html)

**口头回答版**：
> 型变描述的是复合类型（如函数参数、返回值、数组元素）与子类型关系之间的方向。 设 Dog extends Animal： | 型变 | 含义 | TypeScript 行为 | 示例 | |------|------|-----------------|------|

---

<a id="FB-02-CO-P-008"></a>
### FB-02-CO-P-008：TypeScript 的类型兼容性是基于名义类型还是结构类型？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：structural typing、类型兼容性、名义类型、duck typing
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 的类型兼容性是基于结构类型（Structural Typing）还是名义类型（Nominal Typing），并说明其优缺点。

**参考答案**：

TypeScript 主要基于**结构类型**（structural typing），即类型的兼容性由结构（属性和方法）决定，而不是由声明名称决定。

```ts
interface Point2D {
  x: number;
  y: number;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

const p3d: Point3D = { x: 1, y: 2, z: 3 };
const p2d: Point2D = p3d; // OK，Point3D 结构满足 Point2D
```

优点：

1. 灵活性高，便于接口替换和 mocking。
2. 更适合 JavaScript 的动态特性。
3. 代码复用和测试更方便。

缺点：

1. 可能意外兼容语义不同的类型。
2. 需要 Branded Types 等技巧模拟名义类型。
3. 大型重构时，同名但不同义的类型可能混用。

例外：

- 类中的 `private`/`protected` 成员会让类型带有名义类型特征。
- `enum` 在不同模块中同名但被视为不同。

**评分维度**：
- 说清结构类型定义（40%）
- 举例说明兼容性判断（30%）
- 说明优缺点（20%）
- 提到例外情况（10%）

**常见错误**：
- 认为 TypeScript 是名义类型系统
- 不理解结构类型与 duck typing 的关系
- 忽略 private/protected 的名义类型特征

**延伸追问**：
- 如何用 TypeScript 实现名义类型效果？
- 结构类型在跨模块共享接口时有什么风险？

**相关题目**：
- [FB-02-CO-P-004 Branded Types](#FB-02-CO-P-004)

**口头回答版**：
> TypeScript 主要基于结构类型（structural typing），即类型的兼容性由结构（属性和方法）决定，而不是由声明名称决定。 灵活性高，便于接口替换和 mocking。 更适合 JavaScript 的动态特性。 代码复用和测试更方便。

---

<a id="FB-02-CO-P-009"></a>
### FB-02-CO-P-009：`tsconfig.json` 中的 `strict` 模式包含哪些选项？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：tsconfig、strict、严格模式、编译选项、类型安全
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 `tsconfig.json` 中 `strict: true` 会开启哪些编译选项，并解释其中几个关键选项的作用。

**参考答案**：

`strict: true` 是严格模式的总开关，会开启以下选项：

| 选项 | 作用 |
|------|------|
| `noImplicitAny` | 禁止隐式 any，未注解的变量/参数必须能推断出类型 |
| `strictNullChecks` | 开启后，null 和 undefined 不能赋值给其他类型 |
| `strictFunctionTypes` | 函数参数使用逆变检查，方法参数使用双变 |
| `strictBindCallApply` | bind/call/apply 必须有正确的类型 |
| `strictPropertyInitialization` | 类属性必须在声明或构造函数中初始化 |
| `noImplicitThis` | 禁止 this 为隐式 any |
| `alwaysStrict` | 在编译结果中开启 "use strict" |
| `useUnknownInCatchVariables` | catch 块中的变量类型为 unknown 而不是 any |

```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

建议：

- 新项目始终开启 `strict: true`。
- 老项目迁移时可逐项开启，逐步修复类型问题。

**评分维度**：
- 列出 strict 包含的主要选项（40%）
- 解释 noImplicitAny、strictNullChecks、strictFunctionTypes（40%）
- 说明严格模式的工程价值（20%）

**常见错误**：
- 只开启 strict 但不了解具体子选项
- 认为 strict 会降低开发效率而完全关闭
- 混淆 `strictNullChecks` 和 `noImplicitReturns`

**延伸追问**：
- 老项目从非严格模式迁移到严格模式有哪些策略？
- `strictFunctionTypes` 对方法声明和函数声明的处理为什么不同？

**参考资源**：
- [TypeScript 官方文档 - strict](https://www.typescriptlang.org/tsconfig#strict)

**口头回答版**：
> strict: true 是严格模式的总开关，会开启以下选项： | 选项 | 作用 | |------|------| | noImplicitAny | 禁止隐式 any，未注解的变量/参数必须能推断出类型 |

---

<a id="FB-02-CD-P-002"></a>
### FB-02-CD-P-002：手写一个类型安全的事件总线（Event Bus）

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：event bus、类型安全、泛型、事件系统、键值映射
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请用 TypeScript 实现一个类型安全的事件总线，支持根据事件名约束监听回调的参数类型和触发时的参数类型。

**参考答案**：

```ts
interface EventMap {
  login: { userId: number; username: string };
  logout: { userId: number };
  message: { content: string; timestamp: number };
}

class EventBus<Events extends Record<string, any>> {
  private listeners: {
    [K in keyof Events]?: Array<(payload: Events[K]) => void>;
  } = {};

  on<K extends keyof Events>(event: K, listener: (payload: Events[K]) => void) {
    if (!this.listeners[event]) {
      this.listeners[event] = [];
    }
    this.listeners[event]!.push(listener);
    return () => this.off(event, listener);
  }

  off<K extends keyof Events>(event: K, listener: (payload: Events[K]) => void) {
    const list = this.listeners[event];
    if (list) {
      this.listeners[event] = list.filter((l) => l !== listener) as any;
    }
  }

  emit<K extends keyof Events>(event: K, payload: Events[K]) {
    const list = this.listeners[event];
    if (list) {
      list.forEach((listener) => listener(payload));
    }
  }
}

const bus = new EventBus<EventMap>();

bus.on('login', ({ userId, username }) => {
  console.log(userId, username);
});

// bus.emit('login', { userId: 1 }); // Error: 缺少 username
// bus.on('message', (payload: string) => {}); // Error: 参数类型不匹配
```

要点：

- 使用泛型 `Events` 描述事件名到负载类型的映射。
- `on`/`off`/`emit` 都通过 `keyof Events` 约束事件名。
- 监听器参数类型根据事件名自动推断。

**评分维度**：
- 正确设计 EventMap 泛型（30%）
- on/off/emit 类型约束正确（40%）
- 能展示类型错误的示例（20%）
- 内存泄漏与取消订阅处理（10%）

**常见错误**：
- 事件名参数类型为 string，失去类型安全
- 监听器参数类型为 any
- 不处理重复订阅或取消订阅

**延伸追问**：
- 如何支持通配符事件监听（如 `*`）？
- 如何实现一次订阅（once）？

**口头回答版**：
> - 使用泛型 Events 描述事件名到负载类型的映射。 - on/off/emit 都通过 keyof Events 约束事件名。 - 监听器参数类型根据事件名自动推断。

---

<a id="FB-02-CO-P-010"></a>
### FB-02-CO-P-010：Declaration Files（.d.ts）的作用是什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：02 TypeScript
**标签**：declaration files、d.ts、类型声明、类型定义、@types
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 TypeScript 中 `.d.ts` 声明文件的作用，并说明它与 `.ts` 文件的区别。

**参考答案**：

`.d.ts` 文件只包含类型声明，不包含运行时逻辑。它用于：

1. 为没有类型的 JavaScript 库提供类型定义。
2. 声明全局变量、函数、模块。
3. 通过 `declaration: true` 为 TS 库生成发布用的类型声明。

```ts
// math.d.ts
declare function add(a: number, b: number): number;
declare const PI: number;
```

与 `.ts` 文件的区别：

| 特性 | .ts | .d.ts |
|------|-----|-------|
| 包含运行时代码 | ✅ | ❌ |
| 可被编译为 JS | ✅ | ❌ |
| 只提供类型信息 | ❌ | ✅ |
| 用于库类型发布 | 间接（生成 .d.ts） | 直接 |

`@types` 包就是社区维护的 `.d.ts` 声明文件集合。

**评分维度**：
- 解释 .d.ts 作用（40%）
- 区分 .ts 和 .d.ts（30%）
- 说明声明文件的应用场景（20%）
- 提到 @types（10%）

**常见错误**：
- 在 .d.ts 中写运行时逻辑
- 不理解 declare 关键字的作用
- 混淆 .d.ts 与 .ts 的编译行为

**延伸追问**：
- `declare module` 和 `declare global` 有什么区别？
- 如何为一个 JS 库手写类型声明文件？

**参考资源**：
- [TypeScript 官方文档 - Declaration Files](https://www.typescriptlang.org/docs/handbook/declaration-files/introduction.html)

**口头回答版**：
> .d.ts 文件只包含类型声明，不包含运行时逻辑。 为没有类型的 JavaScript 库提供类型定义。 声明全局变量、函数、模块。 通过 declaration: true 为 TS 库生成发布用的类型声明。

---
<a id="FB-02-CO-P-015"></a>
### FB-02-CO-P-015：TypeScript 的类型兼容性是基于结构类型还是名义类型？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型兼容性、结构类型、名义类型、brand
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释结构类型系统的含义，以及如何实现名义类型效果。

**参考答案**：

TypeScript 采用结构类型（structural typing）：兼容性由"形状"决定，不看声明名。结构满足即可赋值，属性超集兼容子集。

```ts
interface Point2D { x: number; y: number }
const p2d: Point2D = { x: 1, y: 2, z: 3 }; // OK：结构满足 Point2D
```

这与 Java/C# 的名义类型（必须显式声明继承/实现）不同，更贴合 JS 的鸭子类型传统，便于 mock、接口替换和渐进式采用。

例外——带名义特征的场景：

1. class 含 `private`/`protected` 成员时，只有两个类同源（继承同一声明）才兼容。
2. enum 成员之间不按纯结构兼容。

需要名义效果时用 Branded Type 或私有字段：

```ts
type UserId = string & { readonly __brand: 'UserId' };
type OrderId = string & { readonly __brand: 'OrderId' };

declare function queryUser(id: UserId): void;
const orderId = 'o1' as OrderId;
// queryUser(orderId); // Error：brand 不同，虽同为 string 也不兼容
```

注意 brand 只存在于编译期，序列化后消失，跨边界（JSON、postMessage）需要重新校验并打标。


**评分维度**：
- 结构类型（40%）：按结构而非名称兼容
- 与名义类型对比（30%）：Java/C# 的对比
- 实现名义效果（30%）：Brand 类型或私有字段

**常见错误**：
- 认为 TypeScript 是名义类型
- 在需要区分同构类型时仅用 type alias
- 滥用 any 绕过结构检查

**口头回答版**：
> TypeScript 基于结构类型，结构兼容即可赋值；需要名义类型效果可用 Branded Type。

<a id="FB-02-CO-P-016"></a>
### FB-02-CO-P-016：TypeScript Compiler API 可以做什么？请举一个应用场景。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：Compiler API、AST、类型检查、工具链
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍 ts.createProgram、TypeChecker 等 API 的典型用途。

**参考答案**：

Compiler API（`typescript` 包导出）把编译器内部能力暴露给程序使用：

- `ts.createSourceFile`：把源码解析为 AST（只做语法解析，不带类型信息）。
- `ts.createProgram` + `program.getTypeChecker()`：完整编译程序与类型检查器，可查询任意节点的类型、符号、诊断信息。
- `ts.transform` / Transformer：遍历并改写 AST 后输出新代码，是自定义编译插件的核心。
- Language Service API：驱动补全、跳转、重构等 IDE 能力，tsserver 插件即基于此。

```ts
import ts from 'typescript';

const program = ts.createProgram(['src/index.ts'], { strict: true });
const checker = program.getTypeChecker();

for (const file of program.getSourceFiles()) {
  if (file.isDeclarationFile) continue;
  ts.forEachChild(file, function visit(node) {
    if (ts.isFunctionDeclaration(node) && node.name) {
      const type = checker.getTypeAtLocation(node.name);
      console.log(node.name.text, checker.typeToString(type));
    }
    ts.forEachChild(node, visit);
  });
}
```

典型应用：自定义 lint 规则（typescript-eslint 即基于此）、API 文档/类型自动生成、codemod 批量迁移、编译期代码生成（路由表、i18n key 类型）、类型覆盖率统计。

注意：Compiler API 无稳定 semver 承诺，AST 节点结构随 TS 版本变动，升级需回归测试；性能敏感场景要复用 `Program` 实例做增量编译。


**评分维度**：
- 能力（40%）：AST、类型检查、代码生成
- 典型场景（40%）：文档生成、lint、迁移
- 限制（20%）：学习曲线和版本兼容性

**常见错误**：
- 认为 Compiler API 可以修改运行时行为
- 直接操作字符串而非 AST 做代码分析
- 忽略 TypeScript 版本升级对 AST 节点的影响

**口头回答版**：
> TypeScript Compiler API 提供 AST 和类型检查能力，常用于自定义工具、文档生成和代码迁移。

<a id="FB-02-CO-P-017"></a>
### FB-02-CO-P-017：什么是递归类型？使用递归类型要注意什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：递归类型、JSON、类型系统
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请用递归类型定义一个 JSON 类型，并说明递归深度限制。

**参考答案**：

递归类型在定义中引用自身，表达自相似结构（树、JSON、链表）：

```ts
type JSONValue =
  | string
  | number
  | boolean
  | null
  | JSONValue[]
  | { [key: string]: JSONValue };

interface TreeNode<T> {
  value: T;
  children: TreeNode<T>[];
}
```

注意事项：

1. 必须有终止分支：联合中的基本类型（string/number 等）就是递归出口；纯自引用（`type T = T[]` 这种没有出口的写法）会被编译器拒绝。
2. 深度限制：递归条件类型嵌套过深会触发 TS2589 "Type instantiation is excessively deep"，尾递归与非尾递归的实例化深度上限不同。
3. 写法差异：interface 的属性自引用天然支持（惰性求值）；type 别名的递归必须借助对象属性、数组或条件类型"包一层"，直接 `type T = string | T` 不合法。
4. 性能：深层递归类型显著拖慢类型检查，库作者常用元组计数器递减深度参数，人为限制递归层数（如 `DeepPartial<T, Depth extends number = 5>`）。


**评分维度**：
- 自引用（40%）：类型定义引用自身
- 应用场景（30%）：JSON、树形结构
- 深度限制（30%）：递归深度与编译错误

**常见错误**：
- 递归类型没有终止条件
- 把运行时递归和类型递归混为一谈
- 在复杂递归中不设置类型参数上限导致 TS2589

**口头回答版**：
> 递归类型用于自引用结构如 JSON，需注意终止条件和递归深度限制。

<a id="FB-02-CO-P-018"></a>
### FB-02-CO-P-018：制定一个从 JavaScript 迁移到 TypeScript 的方案

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：迁移、JavaScript、TypeScript、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述迁移步骤、配置策略、风险控制和团队培训。

**参考答案**：

迁移步骤：

1. 基础设施：安装 TypeScript 与 `@types/*`，配置 tsconfig，接入构建链路（Vite/webpack 已内置 TS 转译）；CI 加 `tsc --noEmit` 门禁（初期可 warn-only）。
2. 混编过渡：`allowJs: true`、`checkJs: false` 起步，JS/TS 共存；存量 JS 文件可用 JSDoc + `// @ts-check` 逐步获得类型检查。
3. 迁移顺序：先纯工具函数与公共库（无 UI 依赖、收益最大），再数据层/API 层（类型契约价值最高），最后业务组件。按目录推进，避免随机散点。
4. 严格度爬坡：初期 `strict: false`，逐模块迁移时同步开启 `noImplicitAny` → `strictNullChecks` → 全量 `strict`；每开一项集中修一批同类错误，效率最高。
5. 工具辅助：ts-migrate 批量生成初始类型并打 `@ts-expect-error` 标记；第三方无类型库手写 `.d.ts` 或 `declare module` 占位。

风险控制：禁止一次性全量重写（业务停滞、回归风险高）；新增代码强制 TS 且禁止无注释 `any`；统计 `any` 与 `@ts-ignore` 数量作为迁移质量指标，要求持续下降。

团队：编写团队 TS 风格指南（interface vs type、命名约定、strict 项取舍），做内训 + 评审配对，避免迁移期类型质量两极分化。


**评分维度**：
- 渐进策略（40%）：混编、按优先级迁移
- 配置（30%）：allowJs、strict 渐进开启
- 团队（30%）：培训、CI 门禁

**常见错误**：
- 一次性全量重写导致业务停滞
- 直接开启 strict:true 产生大量无法短期修复的错误
- 忽略第三方库类型补充导致 any 泛滥

**口头回答版**：
> 迁移应渐进混编，优先核心模块，逐步开启 strict，并建立 CI 类型检查。

<a id="FB-02-CO-P-019"></a>
### FB-02-CO-P-019：如何在类型安全与开发效率之间取得平衡？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、开发效率、any、工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请给出在大型项目中兼顾类型覆盖率和开发体验的实践。

**参考答案**：

平衡策略：

1. 分层严格度：核心领域模型、公共库、跨团队 API 契约强制严格类型；脚本、原型、一次性迁移代码可放宽。
2. any 治理：外部边界优先 `unknown` + 类型守卫；遗留代码允许临时 `any` 但打 `// TODO(type):` 标记并纳入治理指标；ESLint 开启 `no-explicit-any`（warn 起步）。
3. 让推断替你干活：局部变量、回调参数靠推断，只为公共 API、导出函数返回值、复杂对象显式注解——减少注解噪音。
4. 度量而非教条：跟踪类型覆盖率（type-coverage）趋势与关键路径质量，不追求 100%；重点关注"新增代码覆盖率"而非历史存量。
5. 运行时兜底：TS 管不了网络数据，关键边界用 Zod 校验并从 schema 推导类型（`z.infer`），一处定义两端生效，比手写双重定义成本低。
6. 工具链提效：`skipLibCheck`、增量编译、项目引用，把类型检查成本降下来，团队才不会把 strict 当敌人。

反面信号：类型体操泛滥导致报错信息成天书、为通过检查大面积 `as any` / `@ts-ignore`、类型评审占用 Code Review 一半时间——出现这些说明天平已经歪了。


**评分维度**：
- 核心严格（30%）：公共 API 和库
- any 管理（30%）：用 unknown 替代，标注 TODO
- 度量（20%）：类型覆盖率而非 100%
- 工具（20%）：zod、ts-reset

**常见错误**：
- 所有代码强制 strict 导致迁移困难
- 为赶进度大面积使用 any 不治理
- 只看类型覆盖率，忽略关键路径的类型质量

**口头回答版**：
> 核心路径严格类型，边界用 unknown，允许临时 any 并标注修复，配合运行时校验工具平衡安全与效率。

<a id="FB-02-CO-P-020"></a>
### FB-02-CO-P-020：TypeScript 装饰器有哪些类型？其原理是什么？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：装饰器、Decorator、元数据、实验性
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍类装饰器、方法装饰器、属性装饰器及其执行顺序。

**参考答案**：

装饰器类型（按作用位置）：类装饰器、方法装饰器、访问器装饰器、属性装饰器、参数装饰器。

原理（两套 API 并存）：

1. 实验性装饰器（`experimentalDecorators`，TS 5.0 之前的形态）：装饰器在类定义时执行，接收 `target`（原型或构造函数）、`propertyKey`、`descriptor`，通过修改属性描述符或原型实现增强；配合 `reflect-metadata` 可读取设计时类型元数据（`design:type` 等），是 NestJS/TypeORM 依赖注入的基础。
2. TC39 标准装饰器（TS 5.0+ 默认）：`(value, context) => newValue` 的纯函数包装模型，`context` 提供 kind/name/access/addInitializer 等能力，不再暴露 descriptor，也不依赖 metadata。

```ts
// 实验性方法装饰器
function Log(target: any, key: string, descriptor: PropertyDescriptor) {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(`call ${key}`, args);
    return original.apply(this, args);
  };
  return descriptor;
}
```

执行顺序：同一类中，参数/方法/访问器/属性装饰器按声明顺序对每个成员执行，成员之间自上而下；类装饰器最后执行。多个装饰器叠加在同一成员上时，求值自上而下、调用自下而上（洋葱模型）。

注意：两套 API 不兼容，混用会出现诡异行为；标准装饰器的属性装饰器不能直接改属性值（需配合 `access` 或 initializer），迁移老框架代码时差异最大。



**评分维度**：
- 装饰器类型（40%）：类/方法/属性/参数装饰器
- 原理（30%）：描述符包装 vs 函数包装
- 执行顺序（30%）：由近及远、参数优先

**常见错误**：
- 把装饰器当成运行时 AOP 任意修改类
- 混淆实验性装饰器和新版 TC39 装饰器 API
- 忽略 reflect-metadata 对类型元数据的额外配置

**口头回答版**：
> TypeScript 装饰器分为类、方法、属性、参数装饰器，旧版基于描述符，新版基于函数包装，执行顺序由近及远。

<a id="FB-02-CO-P-021"></a>
### FB-02-CO-P-021：类型体操的度在哪里？如何保持可维护性？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型体操、可维护性、类型系统、工程化
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请讨论复杂类型推导与代码可读性之间的平衡。

**参考答案**：

定位：类型体操是库/框架内部的抽象成本，业务代码不应承担。判断"度"的经验标准：

1. 看消费方：类型复杂度若能换来调用方零注解、精确推断（如 tRPC、Zod），值得做；如果只是推导出没人用到的类型，就是过度设计。
2. 看错误信息：类型报错时调用方能否看懂并自行修复？报错变成几屏嵌套展开，说明复杂度超标。
3. 看编译性能：深层递归、大联合笛卡尔积会显著拖慢 `tsc` 和 IDE 响应，大项目中要有意识地控制。

可维护性实践：

1. 命名中间类型：把多层嵌套拆成有语义的中间 `type`，错误信息中显示名字而非完整展开体。
2. 注释意图：复杂推导写明"为什么这么写"，最好附输入/输出的类型示例。
3. 类型级测试：用 `expectTypeOf`（vitest）或 `tsd` 固化关键工具类型的行为，防止重构破坏。
4. 限制递归深度：用元组计数器显式截断（如 `DeepPartial<T, Depth extends number = 5>`）。
5. 团队水位线：以"组内中级工程师能读懂并修改"为上限，超过就降级为简单类型加少量断言。

一句话：类型系统的投入产出比由调用方体验决定，库内部可以深，业务边界必须浅。



**评分维度**：
- 适用场景（40%）：库框架 vs 业务代码
- 命名与注释（30%）：中间类型和意图
- 测试（30%）：类型级单元测试

**常见错误**：
- 在业务代码中追求极度复杂的类型
- 类型推导没有命名中间结果
- 错误信息无法阅读时不增加注释或简化

**口头回答版**：
> 类型体操适合底层库，业务代码应简单；通过命名、注释、测试和限制复杂度保持可维护。
---

## 架构题（30 道）{#architect}

<a id="FB-02-PE-R-001"></a>
### FB-02-PE-R-001：如何优化大型 TypeScript 项目的编译性能？

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：TypeScript、编译性能、tsconfig、增量编译、project references
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
在一个大型 TypeScript 项目（如 Monorepo 或数十万行代码）中，编译速度变慢、IDE 卡顿、类型检查耗时。请给出系统性的优化方案。

**参考答案**：

1. **项目引用（Project References）**
   - 将大项目拆分为多个子项目，通过 `references` 配置。
   - 每个子项目独立编译，支持增量构建。
   - 配合 `composite: true` 和 `incremental: true`。

2. **启用增量编译**
   ```json
   {
     "compilerOptions": {
       "incremental": true,
       "tsBuildInfoFile": "./.tsbuildinfo"
     }
   }
   ```

3. **控制 include / exclude 范围**
   - 避免包含 `node_modules`、测试文件、构建产物。
   - 使用 `files` 或 `include` 精确指定源文件。

4. **减少类型复杂度**
   - 避免过深的递归类型。
   - 避免生成巨大的联合类型（尤其是模板字面量类型）。
   - 谨慎使用 `extends` 泛型约束中的复杂条件类型。

5. **使用 `skipLibCheck: true`**
   - 跳过声明文件（.d.ts）的类型检查，显著提速。

6. **按需加载类型**
   - 对第三方库使用 `@types` 时只安装需要的。
   - 避免全局类型污染。

7. **并行与缓存**
   - 使用 `tsc --build` 利用项目引用。
   - 结合构建工具（如 esbuild、swc、turborepo）做并行与缓存。

8. **监控与度量**
   - 使用 `tsc --extendedDiagnostics` 和 `--generateTrace` 分析耗时。
   - 关注 `Check time`、`Instantiate time` 等指标。

**评分维度**：
- 提到 Project References 与增量编译（25%）
- 提到 skipLibCheck 与 include 优化（20%）
- 提到减少类型复杂度（20%）
- 提到构建工具与缓存策略（20%）
- 提到性能度量方法（15%）

**常见错误**：
- 只建议升级硬件
- 完全关闭类型检查换取速度
- 不理解 Project References 的适用场景

**延伸追问**：
- `--extendedDiagnostics` 输出的各项指标分别代表什么？
- 模板字面量类型为什么会影响编译性能？

**参考资源**：
- [TypeScript 官方文档 - Project References](https://www.typescriptlang.org/docs/handbook/project-references.html)
- [TypeScript 性能诊断](https://github.com/microsoft/TypeScript/wiki/Performance)

**口头回答版**：
> 项目引用（Project References） - 将大项目拆分为多个子项目，通过 references 配置。 - 每个子项目独立编译，支持增量构建。 - 配合 composite: true 和 incremental: true。

---

<a id="FB-02-SD-R-001"></a>
### FB-02-SD-R-001：如何为大型前端项目设计类型系统架构？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：类型系统、架构设计、domain model、类型共享、类型安全
**出现频率**：高频
**预计回答时长**：10-20 分钟

**题目描述**：
请设计一个大型前端项目（如电商后台管理系统）的类型系统架构，要求类型清晰、可维护、可扩展，并能在前后端之间共享部分类型契约。

**参考答案**：

1. **领域模型层（Domain Model）**
   - 定义核心业务实体：`User`、`Order`、`Product`、`Payment` 等。
   - 使用 Branded Types 区分不同业务 ID。
   - 将领域模型与 DTO/API 类型分离。

2. **API 契约层**
   - 定义请求参数、响应数据、错误码类型。
   - 通过 OpenAPI/Swagger 或 tRPC 自动生成前后端共享类型。
   - 使用 `as const` 定义 API endpoint 常量。

3. **应用层类型**
   - ViewModel、FormModel、RouteParams、State 等。
   - 通过工具类型从 Domain Model 推导，避免重复定义。

4. **共享类型包**
   - 在 Monorepo 中创建 `@project/types` 或 `@project/shared`。
   - 前后端共同引用，避免重复和维护不一致。

5. **类型目录组织**
   ```
   src/
   ├── types/
   │   ├── domain/        # 领域模型
   │   ├── api/           # API 契约
   │   ├── ui/            # 组件/视图类型
   │   ├── utils/         # 工具类型
   │   └── global.d.ts    # 全局声明
   ```

6. **类型安全边界**
   - 使用 `unknown` 解析外部数据。
   - 使用 zod/io-ts 做运行时校验。
   - 使用 `satisfies` 表达式约束对象字面量。

7. **命名与约定**
   - DTO 后缀表示传输对象：`CreateOrderDTO`、`OrderResponseDTO`。
   - 使用 `*Params`、`*Options`、`*Config` 等语义化命名。

**评分维度**：
- 分层设计清晰（30%）
- 提到前后端类型共享（20%）
- 提到 Branded Types / 运行时校验（20%）
- 类型目录组织合理（15%）
- 考虑可扩展性和维护性（15%）

**常见错误**：
- 所有类型堆在一个文件里
- 直接用 API 响应类型作为视图模型
- 忽略运行时校验，完全依赖编译期类型

**延伸追问**：
- 当后端接口返回字段变化时，如何保证前端类型同步？
- 领域模型和 DTO 不一致时，应该在哪里做转换？

**口头回答版**：
> 领域模型层（Domain Model） - 定义核心业务实体：User、Order、Product、Payment 等。 - 使用 Branded Types 区分不同业务 ID。 - 将领域模型与 DTO/API 类型分离。

---

<a id="FB-02-EN-R-001"></a>
### FB-02-EN-R-001：Monorepo 中 TypeScript 配置应该如何设计？

**题型**：工程化题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：Monorepo、tsconfig、project references、共享配置、workspace
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
在一个 Monorepo（如 pnpm workspace + Turborepo）中，多个前端应用和共享包共存。请设计一套 TypeScript 配置方案，保证类型一致性、构建效率和开发体验。

**参考答案**：

1. **共享基础配置**
   - 在 `@project/tsconfig` 或根目录创建 `tsconfig.base.json`。
   - 各包通过 `extends` 继承。
   ```json
   {
     "extends": "@project/tsconfig/base.json",
     "compilerOptions": {
       "outDir": "./dist"
     }
   }
   ```

2. **按包类型分层配置**
   - `tsconfig.app.json`：前端应用（DOM、JSX）。
   - `tsconfig.lib.json`：共享库（`declaration: true`）。
   - `tsconfig.node.json`：Node 脚本/工具。

3. **项目引用（Project References）**
   ```json
   {
     "references": [
       { "path": "../shared-ui" },
       { "path": "../utils" }
     ]
   }
   ```
   - 被引用包开启 `composite: true`。
   - 使用 `tsc --build` 进行增量编译。

4. **路径别名与解析**
   - 包内使用相对路径或 TypeScript paths。
   - 跨包使用包名导入（通过 workspace 协议）。
   - 避免循环依赖。

5. **构建与类型检查分离**
   - 开发/生产打包使用 Vite/Webpack/esbuild/swc（不依赖 tsc 输出）。
   - 类型检查单独运行 `tsc --noEmit`。

6. **一致的工具链**
   - 统一 TypeScript 版本。
   - 使用 `typesync` 管理 @types。
   - CI 中运行全量类型检查。

**评分维度**：
- 共享基础配置设计（20%）
- Project References 使用（25%）
- 分层 tsconfig 设计（20%）
- 构建与类型检查分离（20%）
- 跨包依赖管理（15%）

**常见错误**：
- 每个包完全独立的 tsconfig，无法统一升级
- 不使用 Project References 导致全量编译
- 用 tsc 输出作为打包输入，拖慢构建

**延伸追问**：
- 如何解决不同包之间 TypeScript 版本不一致的问题？
- 循环依赖在 Project References 中会导致什么问题？

**口头回答版**：
> - 在 @project/tsconfig 或根目录创建 tsconfig.base.json。 - 各包通过 extends 继承。 - tsconfig.app.json：前端应用（DOM、JSX）。 - tsconfig.lib.json：共享库（declaration: true）。

---

<a id="FB-02-SD-R-002"></a>
### FB-02-SD-R-002：如何设计类型安全的 API Client？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：api client、类型安全、泛型、请求封装、错误处理
**出现频率**：高频
**预计回答时长**：10-20 分钟

**题目描述**：
请设计一个类型安全的 HTTP API Client，使得每个接口的路径、请求参数、响应数据和错误类型都能在编译期得到约束。

**参考答案**：

1. **定义 API 契约**
   ```ts
   interface APIDefinition {
     '/users': {
       GET: {
         response: { id: number; name: string }[];
       };
     };
     '/users/:id': {
       GET: {
         params: { id: string };
         response: { id: number; name: string };
       };
       POST: {
         params: { id: string };
         body: { name: string };
         response: { id: number; name: string };
       };
     };
   }
   ```

2. **泛型客户端实现**
   ```ts
   class APIClient<T extends Record<string, Record<string, any>>> {
     request<
       Path extends keyof T,
       Method extends keyof T[Path]
     >(
       path: Path,
       method: Method,
       options?: T[Path][Method] extends { params: infer P } ? { params: P } : {}
     ): Promise<
       T[Path][Method] extends { response: infer R } ? R : never
     > {
       // 实际请求实现
       return fetch(path as string).then((r) => r.json()) as any;
     }
   }
   ```

3. **URL 参数替换**
   - 使用模板字面量类型解析 `:id`。
   - 确保所有路径参数都被提供。

4. **错误类型**
   - 为不同接口定义不同的错误响应。
   - 使用结果类型 `Result<T, E>` 或异常处理。

5. **运行时校验**
   - 使用 zod 等库对响应数据做 schema 校验。
   - 类型与运行时结构保持一致。

**评分维度**：
- API 契约设计清晰（25%）
- 泛型约束路径/方法/参数/响应（30%）
- 路径参数类型安全（20%）
- 错误处理与运行时校验（15%）
- 可扩展性（10%）

**常见错误**：
- 所有请求返回 `Promise<any>`
- 路径参数用字符串拼接，不做类型约束
- 忽略后端返回结构的运行时校验

**延伸追问**：
- 如何从 Swagger/OpenAPI 自动生成这种 API 契约？
- 如果接口支持分页，类型应该如何设计？

**口头回答版**：
> - 使用模板字面量类型解析 :id。 - 确保所有路径参数都被提供。 - 为不同接口定义不同的错误响应。 - 使用结果类型 Result`<T, E70>` 或异常处理。

---

<a id="FB-02-SD-R-003"></a>
### FB-02-SD-R-003：如何在企业级应用中合理使用 Decorators？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：decorators、装饰器、metadata、企业应用、AOP
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
TypeScript Decorators 可以用于类、方法、属性、参数等。请结合企业级应用场景，说明如何合理使用装饰器，以及需要注意哪些问题。

**参考答案**：

1. **常见应用场景**
   - **依赖注入**：`@Injectable()`、`@Inject()`。
   - **路由/控制器**：`@Controller()`、`@Get()`、`@Post()`。
   - **日志与监控**：`@Log()`、`@Metrics()`。
   - **权限校验**：`@RequireAuth()`、`@Permission()`。
   - **缓存**：`@Cacheable()`。
   - **ORM 映射**：`@Entity()`、`@Column()`。

2. **实现示例**
   ```ts
   function Log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
     const original = descriptor.value;
     descriptor.value = function (...args: any[]) {
       console.log(`Calling ${propertyKey} with`, args);
       return original.apply(this, args);
     };
   }

   class UserService {
     @Log
     getUser(id: number) {
       return { id, name: 'Tom' };
     }
   }
   ```

3. **注意事项**
   - TS 5.0 开始支持 ECMAScript Decorators 标准，与旧版 experimentalDecorators 不完全兼容。
   - 装饰器执行顺序：参数 -> 方法 -> 属性 -> 类（由内而外、由下而上）。
   - 过度使用装饰器会增加代码隐式性，降低可读性。
   - 需要配合 `reflect-metadata` 使用元数据时，注意 polyfill 和打包体积。

4. **设计建议**
   - 优先用于横切关注点（AOP）。
   - 保持装饰器语义单一、可测试。
   - 文档化装饰器的运行时行为。

**评分维度**：
- 列举 3 个以上企业级场景（30%）
- 解释装饰器执行顺序（20%）
- 提到 TS 5.0 标准装饰器与旧版差异（15%）
- 说明使用风险与边界（20%）
- 给出设计建议（15%）

**常见错误**：
- 用装饰器处理所有逻辑，导致调试困难
- 不理解装饰器在编译期和运行时的行为
- 新旧装饰器 API 混用

**延伸追问**：
- 装饰器和高阶函数相比各有什么优劣？
- 如何在不使用 reflect-metadata 的情况下实现依赖注入？

**参考资源**：
- [TypeScript 官方文档 - Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)

**口头回答版**：
> - 依赖注入：@Injectable()、@Inject()。 - 路由/控制器：@Controller()、@Get()、@Post()。 - 日志与监控：@Log()、@Metrics()。 - 权限校验：@RequireAuth()、@Permission()。

---

<a id="FB-02-SC-R-001"></a>
### FB-02-SC-R-001：如何制定一个从 JavaScript 迁移到 TypeScript 的方案？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：迁移、javascript、TypeScript、渐进式、strict
**出现频率**：高频
**预计回答时长**：10-20 分钟

**题目描述**：
一个已有 50 万行 JavaScript 代码的大型前端项目希望迁移到 TypeScript。请制定一个可行的迁移方案，平衡风险、成本和质量。

**参考答案**：

1. **前期准备**
   - 统一思想，明确迁移目标（类型安全、可维护性、DX）。
   - 选定 TypeScript 版本和构建工具。
   - 建立编码规范（ESLint + @typescript-eslint）。

2. **渐进式迁移策略**
   - **允许 JS**：`"allowJs": true`。
   - **混合编译**：逐步将 `.js` 改为 `.ts`，未改的文件继续工作。
   - **逐模块迁移**：从核心工具库、公共组件开始，再到业务模块。
   - **类型补充**：先为 JS 模块写 `.d.ts` 声明文件，再逐步改写实现。

3. **配置策略**
   - 初始关闭 `strict`，开启 `noImplicitAny: false`。
   - 随着迁移推进，逐步开启 `noImplicitAny`、`strictNullChecks` 等。
   - 最终目标 `strict: true`。

4. **自动化工具**
   - 使用 `ts-migrate`、`dts-gen` 等工具批量生成初始类型。
   - 使用 `any` 占位标记待改进代码，配合 ESLint 规则逐步清理。

5. **流程与质量保障**
   - CI 中运行 `tsc --noEmit`，但初期可允许警告。
   - 建立 any 比例监控，逐步降低。
   - 代码审查时重点关注新增 TS 文件的质量。

6. **团队培训**
   - 开展 TypeScript 培训。
   - 建立常见模式的最佳实践文档。

**评分维度**：
- 渐进式策略清晰（30%）
- tsconfig 分阶段配置合理（20%）
- 提到自动化工具（15%）
- 质量保障措施（20%）
- 团队与流程考虑（15%）

**常见错误**：
- 一次性全量重写，风险极高
- 一开始就开启 strict，导致大量错误无法推进
- 迁移后不清理 any，类型质量差

**延伸追问**：
- 如何处理迁移过程中第三方库没有类型定义的问题？
- 如何度量迁移进度和质量？

**口头回答版**：
> - 统一思想，明确迁移目标（类型安全、可维护性、DX）。 - 选定 TypeScript 版本和构建工具。 - 建立编码规范（ESLint + @typescript-eslint）。 - 允许 JS："allowJs": true。

---

<a id="FB-02-CP-R-001"></a>
### FB-02-CP-R-001：如何在类型安全与开发效率（DX）之间取得平衡？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、DX、开发体验、平衡、工程实践
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
TypeScript 能提供更强的类型安全，但过度严格的类型系统可能导致开发效率下降、类型体操、编译变慢。请谈谈如何在类型安全与开发效率之间取得平衡。

**参考答案**：

1. **分场景设定严格程度**
   - 核心领域模型、公共库、API 契约：严格类型。
   - 临时脚本、测试文件、原型代码：可适当放宽。

2. **避免过度类型体操**
   - 能用简单类型表达时不要用复杂条件类型。
   - 类型推导优于复杂标注。
   - 类型应服务于可读性和可维护性，而非炫技。

3. **合理使用 any 和 unknown**
   - 外部边界（解析 JSON、第三方库未声明类型）使用 `unknown` + 校验。
   - 遗留代码迁移期可用 `any` 占位，但必须标记 TODO。
   - 禁止在核心业务逻辑中长期存在 any。

4. **工具链与流程优化**
   - 使用 `skipLibCheck`、`incremental` 等优化编译速度。
   - 类型检查与构建分离，开发时不阻塞热更新。
   - CI 中运行全量类型检查。

5. **类型即文档**
   - 为公共 API 写清晰类型，帮助开发者理解契约。
   - 使用 JSDoc/注释补充类型的业务语义。

6. **团队约定**
   - 制定 TypeScript 代码规范。
   - 定期进行类型质量复盘。
   - 鼓励使用 `satisfies`、`as const` 等现代特性提升类型精度而不增加负担。

**评分维度**：
- 分场景讨论严格程度（25%）
- 提到避免类型体操（20%）
- any/unknown 使用策略（20%）
- 工具链与流程优化（20%）
- 团队与规范（15%）

**常见错误**：
- 认为类型安全永远优先于一切
- 认为 any 完全不能用
- 为简单场景写过度复杂的类型

**延伸追问**：
- 你如何看待 "TypeScript 类型体操" 这种现象？
- 在一个新项目中，你会如何制定 TypeScript 使用规范？

**口头回答版**：
> - 核心领域模型、公共库、API 契约：严格类型。 - 临时脚本、测试文件、原型代码：可适当放宽。 - 能用简单类型表达时不要用复杂条件类型。 - 类型推导优于复杂标注。

---

<a id="FB-02-SD-R-004"></a>
### FB-02-SD-R-004：TypeScript Compiler API 可以做什么？请设计一个应用场景。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：02 TypeScript
**标签**：compiler api、typescript api、AST、代码生成、类型分析
**出现频率**：低频
**预计回答时长**：10-20 分钟

**题目描述**：
请介绍 TypeScript Compiler API 的能力，并设计一个实际应用场景（如自动生成类型、代码检查、自定义 transformer 等）。

**参考答案**：

TypeScript Compiler API 允许直接调用 TypeScript 编译器的内部能力，主要包括：

1. **解析与生成 AST**
   - `ts.createSourceFile()` 解析源码为 AST。
   - 遍历节点进行代码分析或转换。

2. **类型检查**
   - `ts.createProgram()` 创建编译程序。
   - 获取类型信息、符号、诊断信息。

3. **代码生成与转换**
   - 自定义 Transformer 修改 AST。
   - 生成 `.d.ts`、代码文档、路由表等。

4. **语言服务**
   - 实现自定义 IDE 插件、自动补全、重构等。

**应用场景：自动生成 API 类型**

```ts
import ts from 'typescript';

function generateTypes(sourceFile: ts.SourceFile) {
  ts.forEachChild(sourceFile, function visit(node) {
    if (ts.isInterfaceDeclaration(node)) {
      console.log('Interface:', node.name.text);
    }
    ts.forEachChild(node, visit);
  });
}

const sourceFile = ts.createSourceFile(
  'input.ts',
  'interface User { name: string }',
  ts.ScriptTarget.ESNext,
  true
);

generateTypes(sourceFile);
```

其他应用：

- 基于路由文件生成菜单类型。
- 自定义 ESLint 规则。
- 自动提取 i18n key 并生成类型。
- 编译期宏 / 代码注入。

**评分维度**：
- 说明 Compiler API 主要能力（30%）
- 设计一个具体应用场景（30%）
- 能写出关键 API 调用（20%）
- 说明应用场景的业务价值（20%）

**常见错误**：
- 混淆 Compiler API 与 tsc 命令行
- 不了解 AST 遍历的基本方式
- 设计过于简单或不可行的场景

**延伸追问**：
- Compiler API 和 Babel AST 操作有什么区别？
- 自定义 Transformer 在构建流程中如何集成？

**参考资源**：
- [TypeScript Compiler API 文档](https://github.com/microsoft/TypeScript/wiki/Using-the-Compiler-API)

**口头回答版**：
> TypeScript Compiler API 允许直接调用 TypeScript 编译器的内部能力，主要包括： - ts.createSourceFile() 解析源码为 AST。 - 遍历节点进行代码分析或转换。 - ts.createProgram() 创建编译程序。

---
<a id="FB-02-CO-B-011"></a>
### FB-02-CO-B-011：TypeScript 和 JavaScript 有什么关系？它的核心优势是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
TypeScript 和 JavaScript 有什么关系？它的核心优势是什么。

**参考答案**：

TypeScript 是 JavaScript 的**类型超集**：任何合法 JS 都是合法 TS，TS 在编译时做静态类型检查后**擦除类型**编译回纯 JS 运行，因此类型系统零运行时开销、零运行时行为改变。

核心优势：

1. **静态类型检查**：把"运行到那行才炸"的错误（undefined 属性、参数类型错配）提前到编写/编译期发现，配合 strict 模式可消除整类低级 bug。
2. **工程化协作**：类型即文档——接口定义让模块契约显式化，多人协作和接手老代码时不用猜数据结构。
3. **IDE 智能**：准确的自动补全、跳转到定义、安全的重命名重构，这是大型代码库生产力的关键。
4. **更强的抽象能力**：接口、泛型、联合/交叉类型、类型体操，可以把领域规则编码进类型，让错误用法"编译不过"。

边界与代价：类型不能替代运行时校验——接口返回、localStorage、用户输入等外部数据进来仍需运行时验证（zod 等）；`any` 滥用和类型断言会让类型保护形同虚设；引入编译步骤和类型维护成本，小脚本场景未必划算。生态上，绝大多数 npm 包通过内置类型或 DefinitelyTyped（@types/*）获得类型支持。


**评分维度**：
- 说明超集与编译关系（37%）。
- 至少列出 3 个优势（38%）。
- 结合实际项目说明价值（25%）。

---

**常见错误**：

- 认为 TypeScript 在运行时也会做类型检查，把类型错误当成运行时报错来描述。
- 把 TypeScript 说成一门与 JavaScript 无关的独立语言，不知道 TS 是 JS 的超集且最终必须编译为 JS 才能运行。
- 列举优势时只会说"有类型"，说不出 IDE 智能提示、编译期报错、安全重构这些具体收益。
- 混淆 `tsc` 与 Babel 的分工：tsc 同时做类型检查和降级编译，Babel 只做语法转换不做类型检查。



**口头回答版**：
> - TypeScript 是 JavaScript 的超集，任何合法的 JS 都是合法的 TS，TS 最终会被编译为 JS。 - 核心优势：   - 静态类型检查，提前发现错误。 - 更好的 IDE 支持（智能提示、跳转、重构）。 - 增强代码可维护性，特别适合大型项目。

---

<a id="FB-02-CP-B-001"></a>
### FB-02-CP-B-001：`interface` 和 `type` 有什么区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
`interface` 和 `type` 有什么区别。

**参考答案**：

- `interface` 主要用于描述对象/类的形状，支持**声明合并**（同名 interface 自动合并）和 `extends` 继承，class 可以直接 `implements`。
- `type` 可以为任意类型起别名：联合、交叉、元组、函数、映射、条件类型等，不支持声明合并，扩展用 `&` 交叉。
- 二者都能描述对象结构、支持泛型，且可以互相扩展（`interface A extends B`、`type C = A & B`）。
- 实际开发中：对象结构优先用 `interface`（报错信息更清晰、利于声明合并扩展第三方类型）；联合类型、工具类型只能用 `type`。

```ts
interface User { name: string }
interface User { age: number } // 声明合并：{ name: string; age: number }

type Status = 'idle' | 'loading'; // 联合类型只能用 type
type Admin = User & { role: 'admin' }; // 交叉扩展
```




**评分维度**：
- 说出声明合并差异（37%）。
- 说出扩展方式差异（25%）。
- 说出使用场景差异（25%）。
- 提到底层等价性（class 与 interface 配合）（13%）。

---

**常见错误**：

- 认为 `type` 也支持声明合并，用同名 type 别名去扩展第三方库类型，结果重复定义报错。
- 所有类型一律用 `type`，等到需要 `implements` 或声明合并（如给 Vue 组件扩展自定义属性类型）时发现做不到。
- 把"interface 编译性能优于 type"当成绝对结论，实际上只有复杂交叉类型的极端场景才有可感知差异。
- 不知道 interface 与 type 可以互相扩展，误以为二者只能二选一、不能混用。



**口头回答版**：
> - interface 主要用于描述对象/类的形状，支持声明合并和 extends 继承。 - type 可用于定义任意类型（联合、交叉、元组、映射、条件类型等），不支持声明合并，扩展用 &。 - 实际开发中：对象结构优先用 interface，联合/工具类型用 type。

---

<a id="FB-02-CP-B-002"></a>
### FB-02-CP-B-002：`any`、`unknown`、`never` 的区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
`any`、`unknown`、`never` 的区别。

**参考答案**：

- `any`：关闭类型检查。任何值可赋给 `any`，`any` 也可赋给任何类型，可任意调用属性和方法——类型错误全部被推迟到运行时。
- `unknown`：类型安全的顶层类型。任何值可赋给 `unknown`，但 `unknown` 只能赋给 `unknown`/`any`，使用前必须先通过 typeof、instanceof 或自定义守卫收窄。
- `never`：底层类型，表示不可能存在的值。可赋给任何类型，但除 `never` 自身外没有任何类型可赋给它。常用于永远抛错的函数、可辨识联合的穷尽性检查、条件类型中过滤联合成员。

```ts
let a: any = 1;
a.foo(); // 编译期不拦，运行时崩溃

let u: unknown = 1;
// u.toFixed(); // Error: Object is of type 'unknown'
if (typeof u === 'number') u.toFixed(); // OK，收窄后可用

function assertNever(x: never): never {
  throw new Error('Unexpected value: ' + x);
}
```




**评分维度**：
- 三者定义准确（50%）。
- 能写出 unknown 收窄示例（25%）。
- 能写出 never 穷尽检查示例（25%）。

---

**常见错误**：

- 认为 `unknown` 和 `any` 行为完全一样，直接对 `unknown` 值调用方法导致编译报错后改用 `as any` 绕过。
- 把 `never` 当 `void` 用，给正常返回的函数标注 `never`，调用处类型推导连锁出错。
- 不知道 `never` 是所有类型的子类型，在做穷尽性检查时不写 `never` 兜底，新增联合分支后编译器无法提醒遗漏。
- 误以为 `unknown` 不能接收任何值，实际它是最宽的顶层类型，限制只在"取值使用"一侧。



**口头回答版**：
> - any：关闭类型检查，任何操作都允许，容易引入运行时错误，应尽量避免。 - unknown：类型安全的 any，任何值都可赋给 unknown，但 unknown 不能赋给具体类型，也不能调用方法，必须先做类型收窄。 - never：表示永远不会发生的类型，常用于抛出错误的函数、穷尽性检查。

---

<a id="FB-02-CD-B-003"></a>
### FB-02-CD-B-003：什么是泛型？写一个实际应用的例子。

**题型**：手写代码题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是泛型？写一个实际应用的例子。。

**参考答案**：

泛型是在定义函数、接口、类时不预先指定具体类型，而在使用时再指定，从而提高代码复用性。

```ts
function identity<T>(arg: T): T { return arg; }

interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}

const userRes: ApiResponse<{ name: string }> = {
  code: 0,
  data: { name: "Alice" },
  message: "ok"
};
```

**评分维度**：
- 概念解释清楚（37%）。
- 举例说明泛型函数或接口（38%）。
- 提到类型推断（25%）。

---

**常见错误**：

- 把泛型函数写成 `function identity(arg: any): any`，参数与返回值的类型关联完全丢失，泛型形同虚设。
- 返回类型与泛型参数不一致，如 `function identity<T>(arg: T): string`，破坏了"进出同型"的契约。
- 不知道调用时类型参数可由实参推断，每次都冗余地显式写 `identity<string>('x')`。
- 混淆泛型声明位置：接口/类的泛型跟在名字后面（`ApiResponse<T>`），函数的泛型跟在函数名后面，写错位置导致语法报错。



**口头回答版**：
> 泛型是在定义函数、接口、类时不预先指定具体类型，而在使用时再指定，从而提高代码复用性。

---

<a id="FB-02-CO-B-012"></a>
### FB-02-CO-B-012：TypeScript 中的类型推断是什么？什么情况下需要显式注解？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
TypeScript 中的类型推断是什么？什么情况下需要显式注解。

**参考答案**：

类型推断是 TypeScript 根据初始化值和上下文自动推导类型的能力，不必处处手写注解。常见推断场景：

- **变量初始化**：`let n = 1` 推断为 `number`（注意字面量会被拓宽）；`const s = 'a'` 推断为字面量类型 `'a'`。
- **函数返回值**：由 return 表达式推断。
- **上下文推断（contextual typing）**：回调参数根据赋值目标推断，如 `arr.map(x => x.toFixed())` 中 `x` 自动获得元素类型。
- **最佳通用类型**：`[1, 'a']` 推断为 `(number | string)[]`。

需要显式注解的场景：

1. **函数参数**——没有上下文可推断（也是契约文档）；
2. **公共 API 边界**：导出函数、类属性的返回值建议显式注解，防止实现细节变化悄悄改变对外类型（且利于声明文件生成与检查速度）；
3. **推断不符合预期时**：如 `const arr = []` 推断为 `any[]`（noImplicitAny 下报错）、`{ type: 'circle' }` 被拓宽为 `string` 需要 `as const` 或字面量类型注解；
4. **外部数据**：接口返回、JSON.parse 结果需要显式类型 + 运行时校验。

经验原则：**注解边界，推断内部**——公共契约写清楚，函数体内部交给推断，代码最简洁且类型安全不打折。


**评分维度**：
- 解释类型推断（37%）。
- 举例说明自动推断（25%）。
- 说明显式注解场景（38%）。

---

**常见错误**：

- 认为所有变量都必须显式注解，写出 `let a: number = 1` 这类冗余代码，忽略推断能力。
- 不知道 `let x = null` 在关闭 strictNullChecks 时推断为 `any`、开启后推断为 `null`，迁移项目时行为变化难以理解。
- 混淆类型推断与动态类型，以为推断出的 `number` 变量之后还能赋字符串。
- 对库/公共函数的返回值依赖推断而不显式注解，重构实现后对外类型悄悄变化，下游大面积报错才发现。



**口头回答版**：
> - 类型推断是 TypeScript 根据上下文自动推导类型的能力。 - 常见推断场景：变量初始化、函数返回值、数组元素、泛型参数。 - 需要显式注解的场景：   - 函数参数没有足够上下文时。 - 需要更精确类型（如字面量类型）时。

---

<a id="FB-02-CP-B-003"></a>
### FB-02-CP-B-003：`readonly` 和 `const` 有什么区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
`readonly` 和 `const` 有什么区别。

**参考答案**：

- `const` 用于**变量声明**，表示变量绑定不能重新赋值；对引用类型，对象内部属性仍可修改。
- `readonly` 用于 interface/class 的**属性**或数组/元组类型（`readonly T[]`），表示该属性不能被重新赋值。它是纯类型层面的约束，编译为 JS 后完全消失。
- 作用对象不同：`const` 管变量绑定，`readonly` 管属性；`const` 有运行时语义，`readonly` 只在编译期生效。
- `readonly` 是浅层只读：属性值是对象时，对象内部属性仍可修改，深只读需要递归的 `DeepReadonly` 类型。

```ts
const user = { name: 'Tom' };
// user = {};        // Error: 不能给 const 变量重新赋值
user.name = 'Jerry'; // OK：const 不限制对象内部

interface Config { readonly host: string }
const cfg: Config = { host: 'localhost' };
// cfg.host = 'x';   // Error: 只读属性
```




**评分维度**：
- 作用对象不同（25%）。
- 约束层面不同（25%）。
- 提到引用类型内部可变（25%）。
- 能举例说明（25%）。

---

**常见错误**：

- 认为 `const` 声明的对象完全不可变，不知道 `const user = {}` 之后仍可修改 `user.name`。
- 认为 `readonly` 在运行时也提供保护，发现编译产物里毫无痕迹时误以为是配置问题。
- 把 `readonly` 当成深只读，修改嵌套对象属性被放行时误判为 TypeScript 的 bug。
- 试图用 `readonly` 修饰局部变量（语法不支持），变量不可重新赋值应该用 `const`。



**口头回答版**：
> - const 用于变量声明，表示变量标识符不能重新赋值。 - readonly 用于属性，表示对象的该属性不能被重新赋值。 - const 是运行时/语法层面的约束；readonly 是类型层面的约束，编译为 JS 后消失。 - readonly 只对属性引用生效，如果属性是对象，对象内部仍可修改。

---

<a id="FB-02-CP-B-004"></a>
### FB-02-CP-B-004：如何实现可选属性？`?` 和 `undefined` 有什么区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
如何实现可选属性？`?` 和 `undefined` 有什么区别。

**参考答案**：

- `age?: number`：属性**可以不存在**，读取时类型为 `number | undefined`（开启 strictNullChecks）。
- `age: number | undefined`：属性**必须存在**，只是值允许为 `undefined`——对象字面量里省略它会报错。
- 开启 `exactOptionalPropertyTypes`（TS 4.4+）后差异更严格：可选属性只能省略，不能显式赋 `undefined`。
- 访问可选属性通常配合可选链 `obj?.prop` 或默认值，TypeScript 会强制做 undefined 检查。

```ts
interface A { name?: string }
interface B { name: string | undefined }

const a: A = {};                   // OK
const b: B = {};                   // Error: 缺少属性 name
const b2: B = { name: undefined }; // OK

// exactOptionalPropertyTypes 开启后：
const a2: A = { name: undefined }; // Error: 可选属性不能显式赋 undefined
```

实践建议：表示"字段可能没有"用 `?`；表示"字段一定在、值可能为空"用 `| undefined`。API 响应中"字段缺失"与"字段为空"是两种语义，定义类型时应区分。



**评分维度**：
- 区分可选和显式 undefined（50%）。
- 说明 strictNullChecks 影响（25%）。
- 举例说明（25%）。

---

**常见错误**：

- 认为 `name?: string` 与 `name: string | undefined` 完全等价，不知道对象字面量省略后者会报错。
- 解构可选属性不设默认值（`const { name } = a` 之后当 string 直接用），运行时为 undefined 才暴露问题。
- 开启 `exactOptionalPropertyTypes` 后仍向可选属性显式赋 `undefined`，触发编译错误后不理解原因。
- 把可选链 `?.` 当成 TypeScript 独有语法，实际它是 JS 运行时语法，TS 只是配套做了类型收窄。


**口头回答版**：
> - 可选属性用 ? 标记：age?: number 表示属性可以不存在，类型为 number | undefined（开启 strictNullChecks）。 - age: undefined 表示属性必须存在，但值为 undefined。 - 可选属性可以用 ? 访问，TypeScript 会做 undefined 检查。

---

<a id="FB-02-CD-A-004"></a>
### FB-02-CD-A-004：什么是泛型约束？写一个带约束的泛型函数。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是泛型约束？写一个带约束的泛型函数。。

**参考答案**：

泛型约束是对泛型参数的限定，确保泛型满足某些条件。

```ts
interface HasLength {
  length: number;
}
function logLength<T extends HasLength>(arg: T): T {
  console.log(arg.length);
  return arg;
}
logLength("hello");
logLength([1, 2, 3]);
// logLength(123); // 报错
```

也可以用 `keyof` 约束键名：

```ts
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
```

**评分维度**：
- 解释约束目的（25%）。
- 写出带约束的泛型函数（37%）。
- 写出 keyof 约束示例（38%）。

---

**常见错误**：

- 在函数体内访问未约束的属性（如 `arg.length` 但 `T` 没写 `extends { length: number }`），编译报错后用 `as any` 绕过而不是补约束。
- `keyof` 约束写成 `K extends T` 而非 `K extends keyof T`，导致 key 参数退化为对象类型而非键名联合。
- 约束写得过于宽泛（如 `T extends object`），函数体里依然访问不了任何属性，约束失去意义。
- 以为 `T extends HasLength` 会让 `arg` 的类型变成 `HasLength`，实际上 `arg` 仍保持传入的具体类型（如 `string`），约束只限制"能传什么"。


**口头回答版**：
> 泛型约束是对泛型参数的限定，确保泛型满足某些条件。 （代码示例） 也可以用 keyof 约束键名： （代码示例）

---

<a id="FB-02-CO-A-011"></a>
### FB-02-CO-A-011：解释 `keyof`、`typeof`、`in`、`as` 在类型系统中的作用。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释 `keyof`、`typeof`、`in`、`as` 在类型系统中的作用。。

**参考答案**：

- `keyof T`：获取对象类型 T 的所有键的联合类型。
- `typeof x`：获取变量 x 的类型。
- `in`：在映射类型中遍历联合类型的每个成员。
- `as`：类型断言或映射类型中的键重映射。

```ts
interface User { name: string; age: number; }
type UserKeys = keyof User; // "name" | "age"

const user = { name: "Alice" };
type UserType = typeof user; // { name: string }

type ReadonlyUser = {
  [K in keyof User]: User[K];
};

type Getters<T> = {
  [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K];
};
```

**评分维度**：
- 四个关键字解释正确（50%）。
- 能给出代码示例（50%）。

---

**常见错误**：

- 在值上下文中使用 `keyof`（它只能出现在类型位置），或把 JS 运行时的 `typeof` 运算符与 TS 类型上下文中的 `typeof` 混为一谈。
- 把映射类型 `[K in keyof T]` 里的 `in` 当成 `for...in` 的运行时遍历，试图在编译产物里找循环代码。
- 键重映射 ``[K in keyof T as `get${Capitalize<K>}`]`` 漏掉 `string & K` 收窄，键含 symbol/number 时 `Capitalize` 报错。
- 看到 `as` 只会想到类型断言，不知道映射类型里 `as` 是键重映射语法，二者是不同位置的不同用途。


**口头回答版**：
> - keyof T：获取对象类型 T 的所有键的联合类型。 - typeof x：获取变量 x 的类型。 - in：在映射类型中遍历联合类型的每个成员。 - as：类型断言或映射类型中的键重映射。

---

<a id="FB-02-CD-A-005"></a>
### FB-02-CD-A-005：什么是映射类型？手写 `Partial<T>`、`Readonly<T>`、`Pick<T, K>`。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是映射类型？手写 `Partial<T>`、`Readonly<T>`、`Pick<T, K>`。。

**参考答案**：

映射类型通过 `[P in keyof T]` 遍历已有类型的键，批量生成新类型，是 TS 内置工具类型的实现基础。

```ts
type MyPartial<T> = {
  [P in keyof T]?: T[P]; // 每个属性加可选修饰符
};

type MyReadonly<T> = {
  readonly [P in keyof T]: T[P]; // 每个属性加只读修饰符
};

type MyPick<T, K extends keyof T> = {
  [P in K]: T[P]; // 只遍历挑选出的键集合
};

// 验证
interface User { id: number; name: string }
type A = MyPartial<User>;    // { id?: number; name?: string }
type B = MyReadonly<User>;   // { readonly id: number; readonly name: string }
type C = MyPick<User, 'id'>; // { id: number }
```

要点：`keyof T` 得到键的联合类型，`T[P]` 是索引访问类型取属性值类型；`MyPick` 的第二个参数必须 `extends keyof T` 约束，否则能"挑出" T 中不存在的键。反向操作（`Required`、`Mutable`）用 `-?` 和 `-readonly` 移除修饰符。



**评分维度**：
- 解释映射类型（25%）。
- 三个工具类型手写正确（75%）。

---

**常见错误**：

- `MyPick` 写成 `[P in keyof T]` 遍历全部键，或 `K` 不加 `extends keyof T` 约束，丢失挑选语义。
- 把索引访问 `T[P]` 写成 `T.P`，类型层面没有点语法，取属性类型必须用方括号。
- 认为映射类型是运行时遍历对象，试图在编译产物里找到对应的循环代码。
- 不会用 `-?` / `-readonly` 反向移除修饰符，手写 `Required` / `Mutable` 时卡住。


**口头回答版**：
> 映射类型是基于已有类型生成新类型的工具。 （代码示例）

---

<a id="FB-02-CD-A-006"></a>
### FB-02-CD-A-006：解释条件类型，并手写 `IsArray<T>`、`Extract<T, U>`。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释条件类型，并手写 `IsArray<T>`、`Extract<T, U>`。。

**参考答案**：

条件类型形如 `T extends U ? X : Y`，在**类型层面**做分支：T 可赋值给 U 则结果为 X，否则为 Y。

```ts
type IsArray<T> = T extends any[] ? true : false;
type A = IsArray<number[]>; // true
type B = IsArray<string>;   // false

type MyExtract<T, U> = T extends U ? T : never;
type R = MyExtract<'a' | 'b' | 'c', 'a' | 'c'>; // 'a' | 'c'
```

关键机制是**分配条件类型**（distributive conditional types）：当 `T` 是裸泛型参数且实际传入联合类型时，条件类型会对联合的每个成员分别求值再合并。所以 `MyExtract<'a'|'b'|'c', 'a'|'c'>` 等价于逐成员判断后取联合，`never` 在联合中被自动丢弃，最终得到 `'a' | 'c'`。想关闭分配行为可给两侧加元组：`[T] extends [U] ? X : Y`。



**评分维度**：
- 条件类型语法解释（37%）。
- 手写 IsArray（25%）。
- 手写 Extract 并解释 distributive conditional type（38%）。

---

**常见错误**：

- 不知道分配条件类型机制，以为 `MyExtract<'a'|'b', 'a'>` 是把整个联合和 `'a'` 整体比较一次。
- 结果里出现 `never` 时以为推导出错，不理解 `never` 在联合类型中会被自动消去。
- `IsArray<T>` 写成 `T extends Array` 漏掉泛型参数，或试图用运行时 `Array.isArray` 的思路理解类型分支。
- 把条件类型当成运行时 if，试图在值的位置使用 `extends ? :` 语法。


**口头回答版**：
> 条件类型形如 T extends U ? X : Y，根据类型是否满足条件选择分支。

---

<a id="FB-02-CD-A-007"></a>
### FB-02-CD-A-007：什么是 `infer`？用它实现 `ReturnType<T>` 和 `Parameters<T>`。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是 `infer`？用它实现 `ReturnType<T>` 和 `Parameters<T>`。。

**参考答案**：

`infer` 用于在条件类型中声明一个待推断的类型变量。

```ts
type MyReturnType<T extends (...args: any[]) => any> =
  T extends (...args: any[]) => infer R ? R : never;

type MyParameters<T extends (...args: any[]) => any> =
  T extends (...args: infer P) => any ? P : never;
```

**评分维度**：
- 解释 infer 作用（37%）。
- ReturnType 实现正确（38%）。
- Parameters 实现正确（25%）。

---

**常见错误**：

- 把 `infer` 用在条件类型的 `extends` 子句之外（如普通类型别名里），直接语法报错。
- `MyReturnType` 不给 `T` 加 `extends (...args: any[]) => any` 约束，传入非函数类型得到 `never` 却不知原因。
- 混淆推断位置：返回类型的 `infer R` 在 `=>` 右侧，参数的 `infer P` 在括号里，写反后提取出错误的类型。
- 不知道 `Parameters<T>` 推断出的是参数**元组**类型，当成单个参数类型使用导致后续索引访问出错。


**口头回答版**：
> infer 用于在条件类型中声明一个待推断的类型变量。 （代码示例）

---

<a id="FB-02-CO-A-012"></a>
### FB-02-CO-A-012：解释 discriminated union（可辨识联合），并说明其优势。

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
解释 discriminated union（可辨识联合），并说明其优势。。

**参考答案**：

可辨识联合是指多个对象类型有一个共同的“可辨识字段”（tag），通过该字段可以缩小类型范围。

```ts
type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "square"; side: number }
  | { kind: "rectangle"; width: number; height: number };

function area(s: Shape) {
  switch (s.kind) {
    case "circle": return Math.PI * s.radius ** 2;
    case "square": return s.side ** 2;
    case "rectangle": return s.width * s.height;
    default: const _exhaustive: never = s;
  }
}
```

优势：
- 类型安全：编译器能自动收窄类型。
- 可维护性：新增类型时，穷尽检查会提醒补全分支。

**评分维度**：
- 解释可辨识联合概念（37%）。
- 写出示例（38%）。
- 提到 never 穷尽检查（25%）。

---

**常见错误**：

- 可辨识字段不用字面量类型（如写成 `kind: string`），switch 时无法收窄到具体分支。
- 各分支字段全部做成可选（`radius?: number`），访问时靠 `!` 非空断言，放弃编译器保护。
- `default` 分支不写 `never` 穷尽检查，新增联合成员后遗漏的 case 没有任何报错提示。
- 在收窄之前访问分支专属字段（如 switch 之前读 `s.radius`），编译报错后用 `as` 强转绕过。


**口头回答版**：
> 可辨识联合是指多个对象类型有一个共同的“可辨识字段”（tag），通过该字段可以缩小类型范围。 （代码示例） 优势： - 类型安全：编译器能自动收窄类型。 - 可维护性：新增类型时，穷尽检查会提醒补全分支。

---

<a id="FB-02-CO-A-013"></a>
### FB-02-CO-A-013：如何处理第三方库没有类型声明的问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
如何处理第三方库没有类型声明的问题。

**参考答案**：

1. 先安装 `@types/xxx` 声明包。
2. 如果没有，可以手写 `.d.ts` 声明文件。
3. 使用 `declare module` 补充类型。
4. 临时用 `// @ts-ignore` 或 `any`，但不推荐滥用。

```ts
// types/my-lib.d.ts
declare module "my-lib" {
  export function foo(): string;
  export const version: string;
}
```

**评分维度**：
- 提到 @types（28%）。
- 会写 .d.ts 声明文件（43%）。
- 提到 ts-ignore 的临时性和风险（29%）。

---

**常见错误**：

- 直接用 `// @ts-ignore` 或写空的 `declare module 'x'`（默认导出 any）后长期不管，类型覆盖率被持续腐蚀。
- 手写的 `.d.ts` 文件没被 tsconfig 的 `include`/`typeRoots` 覆盖，声明不生效后反复排查业务代码。
- 在 `.d.ts` 里写函数体、初始值等实现代码，不理解声明文件只描述类型、不产生运行时代码。
- 在增强文件中重新定义第三方库已有的导出（而非用 interface 合并），导致声明冲突报错。


**口头回答版**：
> 1. 先安装 @types/xxx 声明包。 2. 如果没有，可以手写 .d.ts 声明文件。 3. 使用 declare module 补充类型。 4. 临时用 // @ts-ignore 或 any，但不推荐滥用。

---

<a id="FB-02-CO-P-011"></a>
### FB-02-CO-P-011：解释 TypeScript 的协变、逆变、双向协变和不变，并举例子。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
解释 TypeScript 的协变、逆变、双向协变和不变，并举例子。。

**参考答案**：

型变描述复合类型与子类型关系的传递方向。设 `Cat extends Animal`：

- 协变（Covariance）：方向相同。返回值、数组元素、对象属性是协变的——`Cat[]` 可赋给 `Animal[]`，`() => Cat` 可赋给 `() => Animal`。
- 逆变（Contravariance）：方向相反。函数参数在 `strictFunctionTypes` 下是逆变的——`(animal: Animal) => void` 可赋给 `(cat: Cat) => void`，反之不行。
- 不变（Invariance）：只允许完全相同的类型。可读写的数据结构（如能写回的数组）若放开协变会有运行时风险，严格语义下应是不变的。
- 双变（Bivariance）：协变逆变都允许。`strictFunctionTypes` 关闭时函数参数按双变检查；**方法简写声明**（`foo(x: Cat) {}`）即使严格模式下仍是双变，这是为兼容 DOM 事件等历史设计，代价是类型不安全。

```ts
interface Animal { name: string }
interface Cat extends Animal { meow(): void }

let cats: Cat[] = [];
let animals: Animal[] = cats; // 协变 OK

const handleAnimal = (a: Animal) => console.log(a.name);
const handleCat: (c: Cat) => void = handleAnimal; // 参数逆变 OK
// const h: (a: Animal) => void = (c: Cat) => c.meow(); // Error：方向反了
```

为什么参数必须逆变：调用方只会传 `Animal`，若允许参数收窄为 `Cat`，函数体内调 `meow()` 就会在运行时崩溃。


**评分维度**：
- 四个概念解释清楚（50%）。
- 能举例说明协变/逆变（37%）。
- 提到 strictFunctionTypes（13%）。

---

**常见错误**：

- 记反协变/逆变方向，以为函数参数传"更具体"的类型才安全。
- 不知道 `strictFunctionTypes` 关闭后参数变双变，迁移老代码时把双变行为当成正常。
- 以为 `Cat[]` 赋给 `Animal[]` 后往里 push 一个 Dog 会被编译器拦截，实际数组协变本身不安全，TS 出于实用性选择放行。
- 不知道对象方法简写（`foo(x: Cat)`）在严格模式下仍是双变，与函数类型属性写法（`foo: (x: Cat) => void`）行为不同。


**口头回答版**：
> - 协变（Covariance）：子类型可以赋值给父类型位置。 Cat[] 是 Animal[] 的子类型。 - 逆变（Contravariance）：父类型可以赋值给子类型位置。 函数参数是逆变的：(animal: Animal) => void 可以赋值给 (cat: Cat) => void。

---

<a id="FB-02-CO-P-012"></a>
### FB-02-CO-P-012：什么是类型体操？请实现 `TupleToUnion<T>`、`DeepReadonly<T>`。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是类型体操？请实现 `TupleToUnion<T>`、`DeepReadonly<T>`。。

**参考答案**：

类型体操指利用条件类型、映射类型、`infer`、模板字面量类型等组合，在类型层面做"编程"，解决复杂类型推导问题。

```ts
// 元组转联合：索引访问类型 T[number] 取所有成员的联合
type TupleToUnion<T extends any[]> = T[number];
type U = TupleToUnion<['a', 'b', 'c']>; // 'a' | 'b' | 'c'

// 深度只读：递归映射，函数类型保持原样
type DeepReadonly<T> = {
  readonly [P in keyof T]: T[P] extends object
    ? T[P] extends Function
      ? T[P]
      : DeepReadonly<T[P]>
    : T[P];
};

interface Config {
  db: { host: string; pool: { size: number } };
  onError: (e: Error) => void;
}
type FrozenConfig = DeepReadonly<Config>;
declare const frozen: FrozenConfig;
// frozen.db.pool.size = 10; // Error：只读属性
```

注意：类型体操的产出只存在于编译期；递归嵌套过深会触发 TS2589（类型实例化过深）。业务代码应优先简单类型，复杂体操适合库内部，并配套命名中间类型与类型级测试（如 `expectTypeOf`）。


**评分维度**：
- 解释类型体操（20%）。
- TupleToUnion 实现正确（30%）。
- DeepReadonly 实现合理（30%）。
- 提到可读性权衡（20%）。

---

**常见错误**：

- `TupleToUnion` 试图用映射类型或 `keyof` 实现，不知道 `T[number]` 直接索引就能得到成员联合。
- `DeepReadonly` 不处理函数分支，导致方法属性被递归映射成空的对象类型。
- 数组/元组走进对象分支后，`length`、`push` 等被映射成只读属性集合，类型完全失真。
- 在业务代码里堆叠多层匿名条件类型，报错信息变成天书后无人能维护。


**口头回答版**：
> 类型体操指利用 TS 类型系统解决复杂类型推导问题。 （代码示例）

---

<a id="FB-02-SD-P-001"></a>
### FB-02-SD-P-001：如何设计一个类型安全的前端 API 请求层？

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如何设计一个类型安全的前端 API 请求层。

**参考答案**：

核心结构：统一响应包装 + 泛型保留数据类型 + 集中错误处理 + 运行时校验兜底。

```ts
interface ApiResponse<T> {
  code: number;
  data: T;
  message?: string;
}

class ApiError extends Error {
  constructor(public code: number, message: string) {
    super(message);
  }
}

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, options);
  if (!res.ok) throw new ApiError(res.status, res.statusText);
  const json = (await res.json()) as ApiResponse<T>;
  if (json.code !== 0) throw new ApiError(json.code, json.message ?? 'Unknown error');
  return json.data;
}

interface User { id: number; name: string }
const user = await request<User>('/api/user/1'); // User
```

设计要点：

1. 泛型保留返回类型：`request<User>` 让调用方拿到精确类型而不是 `any`。
2. 统一响应契约与错误分流：业务错误（`code !== 0`）与网络错误（HTTP 状态码、超时、abort）分别建模，自定义错误类携带 code 便于上层处理。
3. 拦截器扩展点：请求/响应拦截器中统一注入 token、刷新鉴权、打埋点。
4. 运行时校验：TS 类型只在编译期有效，后端返回结构失控时编译期类型形同虚设，关键接口用 Zod/io-ts 做 schema 校验，类型从 schema 推导（`z.infer`）保证两端一致。
5. 契约来源：理想情况下类型由 OpenAPI/tRPC 自动生成，避免手写漂移。


**评分维度**：
- 泛型请求函数设计（30%）。
- 统一响应结构（20%）。
- 错误处理机制（20%）。
- 提到运行时校验（30%）。

---

**常见错误**：

- 返回类型写 `Promise<any>`，或函数内 `return json.data as T` 之后就当类型安全已完成。
- 只处理 `code !== 0` 的业务错误，漏掉网络层错误（HTTP 4xx/5xx、超时、请求取消）。
- 完全信任后端响应结构不做运行时校验，后端改字段后前端运行时白屏才发现。
- 每个调用处手写 try/catch 重复处理错误，没有把错误分流收敛到拦截器/统一入口。


**口头回答版**：
> （代码示例） 设计要点： - 泛型保留返回数据类型。 - 可扩展请求/响应拦截器。 - 使用 Zod/Yup 做运行时校验，弥补 TS 只在编译期有效的不足。

---

<a id="FB-02-SC-P-001"></a>
### FB-02-SC-P-001：解释 `declare`、`namespace`、`module` 的区别与使用场景。

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
解释 `declare`、`namespace`、`module` 的区别与使用场景。。

**参考答案**：

- `declare`：告诉编译器"这个东西在运行时已经存在"，只提供类型、不产生代码。用于 `.d.ts` 中声明全局变量（`declare const gtag: ...`）、声明模块（`declare module 'xxx'`）、声明全局类型。
- `namespace`：TS 早期的代码组织方式，内部可包含类型、值、函数，编译为 IIFE。现在主要用于：① 声明合并（给函数/类挂载静态属性的类型）；② 组织纯类型空间；③ 兼容老代码。新代码优先用 ES Module。
- `module`：现代语境下就是 ES Module（`import`/`export`）——文件顶部有 import/export 即成为模块，顶层声明不再污染全局；`declare module 'xxx'` 用于给无类型的 JS 库补类型或做模块增强。

```ts
// global.d.ts
declare const __VERSION__: string;

declare module 'legacy-lib' {
  export function init(options: { debug?: boolean }): void;
}

// 用命名空间组织纯类型
namespace API {
  export type User = { id: number; name: string };
}
```

使用建议：业务代码用 ES Module；全局变量用 `declare`（模块内需 `declare global`）；第三方库补类型用 `declare module`；`namespace` 只保留给声明合并和类型分组场景。



**评分维度**：
- declare 作用（25%）。
- namespace 作用（25%）。
- module 声明文件用法（37%）。
- 现代项目使用建议（13%）。

---

**常见错误**：

- 在带 `import`/`export` 的模块文件里直接写 `declare const`，发现声明不生效——此时需要包在 `declare global` 里。
- 把 `declare module 'xxx'` 随手写在 `.ts` 实现文件中，被编译器忽略或与真实模块产生歧义。
- 在 `declare` 声明里写函数体或初始值，不理解 declare 只是类型承诺、不生成代码。
- 新代码用 `namespace` 组织运行时逻辑，打包后出现多余 IIFE 且无法被 tree-shake。


**口头回答版**：
> - declare：告诉 TypeScript 某个变量/模块/类型在运行时已存在，不做实现。 - namespace：用于组织代码，内部可包含类型、值、函数等。 现代模块化开发中使用减少。 - module：   - 在 .d.ts 中 declare module "xxx" 为无类型库补充类型。

---

<a id="FB-02-CO-P-013"></a>
### FB-02-CO-P-013：Vue3 和 React 中是如何利用 TypeScript 类型系统的？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
Vue3 和 React 中是如何利用 TypeScript 类型系统的。

**参考答案**：

Vue3：

- `defineProps<T>()` / `defineEmits<T>()` 泛型形式直接从类型推导 props/emits；运行时声明方式则用 `PropType` 标注复杂对象类型。
- `ref<T>`、`reactive<T>`、`computed<T>` 靠泛型保留状态类型；`ref(null)` 类型为 `Ref<null>`，通常需显式 `ref<User | null>(null)`。
- 组合式函数（composables）靠泛型实现类型安全的逻辑复用，返回值用元组或 `as const` 保持精确类型。
- 通过模块增强 `ComponentCustomProperties` 为组件实例挂载全局属性的类型（如 `$api`）。

React：

- 函数组件直接注解 props 类型（`function Foo(props: Props)`）；`React.FC` 曾隐式包含 `children`，React 18 起已移除。
- `useState<User | null>(null)`、`useRef<HTMLInputElement>(null)`、`useReducer` 都依赖泛型；`useRef` 的只读 ref 与可变 ref 两个重载是常见考点。
- 事件处理用精确的事件泛型：`React.MouseEvent<HTMLButtonElement>`、`React.ChangeEvent<HTMLInputElement>`。
- 泛型组件（如 `Select<T>`）通过泛型函数组件实现，选项值与 onChange 回调共享同一个 `T`。

共同点：都靠泛型把"状态/属性的具体类型"从定义处传递到使用处，避免隐式 any；内部大量使用条件类型与 `infer` 做 props/返回值推导。


**评分维度**：
- Vue3 类型使用（37%）。
- React 类型使用（38%）。
- 提到泛型保留类型（25%）。

---

**常见错误**：

- Vue3 中 `const user = ref(null)` 之后赋值对象报类型错误——没有写 `ref<User | null>(null)` 泛型参数。
- React 中事件参数直接标 `(e: any)`，不知道用 `React.ChangeEvent<HTMLInputElement>` 这类精确类型。
- Vue3 用运行时 `props: { ... }` 声明又不写 `PropType`，嵌套对象类型退化为宽泛的 `Object`。
- 以为 `React.FC` 仍隐式提供 `children`，升级 React 18 类型后报错找不到原因。


**口头回答版**：
> Vue3： - 使用 defineProps 的泛型或运行时声明推导 props 类型。 - ref、reactive、computed 都有完整泛型支持。 - 组合式函数通过泛型实现类型安全的复用。 React： - 函数组件用 React.FC 或直接注解 props 类型。

---

<a id="FB-02-SC-P-002"></a>
### FB-02-SC-P-002：TypeScript 编译配置 `strict: true` 会开启哪些检查？实际项目中如何取舍？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
TypeScript 编译配置 `strict: true` 会开启哪些检查？实际项目中如何取舍。

**参考答案**：

`strict: true` 开启：
- `noImplicitAny`
- `strictNullChecks`
- `strictFunctionTypes`
- `strictBindCallApply`
- `strictPropertyInitialization`
- `noImplicitThis`
- `alwaysStrict`

取舍建议：
- 新项目强烈推荐直接开启 `strict: true`。
- 老项目迁移可逐步开启，先用 `noImplicitAny: false` 过渡。
- 不要因噎废食全部关闭，核心项目应保证 `strictNullChecks` 和 `noImplicitAny` 开启。

**评分维度**：
- 列出主要 strict 子项（40%）。
- 新项目建议（20%）。
- 老项目迁移策略（20%）。
- 提到具体关键项（20%）。

---

**常见错误**：

- 只会背"strict 开启一堆检查"，说不出 `strictNullChecks` 与 `noImplicitAny` 各自拦截什么类型的错误。
- 老项目迁移第一天就打开 `strict: true`，面对上千个报错直接放弃整个迁移计划。
- 混淆 `strictFunctionTypes`（函数参数逆变检查）与 `strictBindCallApply`（bind/call/apply 类型检查）的作用范围。
- 以为 `strict` 包含 `noUncheckedIndexedAccess`，实际它是独立选项，需要单独开启才能拦住数组越界访问的 undefined。


**口头回答版**：
> strict: true 开启： - noImplicitAny - strictNullChecks - strictFunctionTypes - strictBindCallApply - strictPropertyInitialization - noImplicitThis - alwaysStrict 取舍建议： - 新项目强烈推荐直接开启 strict: true。 - 老项目迁移可逐步开启，先用 noImplicitAny: false 过渡。 - 不要因噎废食全部关闭，核心项目应保证 strictNullChecks 和 noImplicitAny 开启。

---

<a id="FB-02-CP-P-001"></a>
### FB-02-CP-P-001：`satisfies` 与类型注解 `:T`、类型断言 `as T` 有什么区别？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
`satisfies` 与类型注解 `:T`、类型断言 `as T` 有什么区别。

**参考答案**：

| 方式 | 约束结构 | 保留具体推断类型 | 安全性 |
|------|---------|-----------------|--------|
| 类型注解 `:T` | ✅ | ❌ 会被放宽到 T | 安全 |
| `as T` | ❌ 可能断言错误类型 | ✅ | 不安全 |
| `satisfies T` | ✅ | ✅ | 安全 |

示例：

```ts
type Config = { host: string; port: number };

const c1: Config = { host: "localhost", port: 3000 };
// c1.host 类型为 string

const c2 = { host: "localhost", port: 3000 } as Config;
// c2.host 类型为 string，且可能绕过额外属性检查

const c3 = { host: "localhost", port: 3000 } satisfies Config;
// c3.host 类型为 "localhost"
```

`satisfies` 适合需要既约束结构又保留字面量类型的场景，如配置对象、palette、路由表。

**评分维度**：
- 能区分三者核心差异（40%）。
- 能举例说明具体类型保留（30%）。
- 能说明 `as` 的安全风险（30%）。

---

**常见错误**：

- 认为 `as Config` 和 `satisfies Config` 安全性相同，不知道 `as` 可以断言结构上根本不兼容的类型而编译器不拦。
- 用类型注解 `: Config` 之后又抱怨字面量类型被拓宽成 `string`，不知道这正是注解的预期行为（该场景该用 `satisfies`）。
- 以为 `satisfies` 会改变变量的推断类型，实际它只做结构校验、完整保留原有推断类型。
- 在需要运行时校验的边界（接口返回、localStorage 读取）用 `satisfies` 兜底，忘记它只是编译期检查。


**口头回答版**：
> | 方式 | 约束结构 | 保留具体推断类型 | 安全性 | |------|---------|-----------------|--------| | 类型注解 :T | ✅ | ❌ 会被放宽到 T | 安全 | | as T | ❌ 可能断言错误类型 | ✅ | 不安全 | | satisfies T | ✅ | ✅ | 安全 | 示例： （代码示例） satisfies 适合需要既约束结构又保留字面量类型的场景，如配置对象、palette、路由表。

---

<a id="FB-02-CO-P-014"></a>
### FB-02-CO-P-014：什么是 Branded Type？它解决了什么问题？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：02 TypeScript
**标签**：类型安全、泛型、类型推断、类型收窄、tsconfig
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是 Branded Type？它解决了什么问题。

**参考答案**：

Branded Type 通过交叉类型给原始类型加一个不可见的编译期标签，使其在类型系统中可区分。

```ts
type UserId = string & { __brand: "UserId" };
type OrderId = string & { __brand: "OrderId" };

function queryOrder(id: OrderId) {}
const uid = "u123" as UserId;
queryOrder(uid); // ❌ 编译报错
```

解决的问题：
- 防止把语义不同的同类型值混用（如用户 ID 和订单 ID 都是 string）。
- 零运行时开销，因为标签只在类型系统中存在。

适用场景：各种 ID、Email、URL、金额、日期字符串等。

**评分维度**：
- 能解释实现原理（30%）。
- 能说明解决的问题（35%）。
- 能举例并提到零运行时开销（35%）。

---

**常见错误**：

- 以为 `__brand` 属性在运行时真实存在，序列化或遍历对象时试图读取这个字段。
- 到处用 `'u123' as UserId` 强转而不收敛到工厂/校验函数，brand 的防护形同虚设。
- 把 brand 设计成复杂嵌套对象（如 `{ __brand: { type: 'UserId', version: 1 } }`），徒增类型复杂度而无实际收益。
- 以为用了 Branded Type 就不需要运行时校验，外部数据（接口、URL 参数）进来直接 `as UserId`。


**口头回答版**：
> Branded Type 通过交叉类型给原始类型加一个不可见的编译期标签，使其在类型系统中可区分。 （代码示例） 解决的问题： - 防止把语义不同的同类型值混用（如用户 ID 和订单 ID 都是 string）。 - 零运行时开销，因为标签只在类型系统中存在。 适用场景：各种 ID、Email、URL、金额、日期字符串等。

---

---

> **领域编号**：F02 TypeScript  
> **最后更新**：2026-06-24
