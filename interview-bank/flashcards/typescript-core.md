# TypeScript 核心

> 本文件是 **TypeScript 核心** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **25** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 基础与易混淆点

- **Q**：TypeScript 与 JavaScript 的关系？为什么用 TS？  
  **A**：TS 是 JS 的**静态类型超集**：编译（转译）为 JS 运行，类型只在编译期存在（类型擦除），不做运行时校验。价值：编译期发现错误、IDE 智能提示与重构安全、代码即文档、大型协作的契约。代价：学习/编译成本、类型体操负担。[详细解析](../by-domain/02-typescript.md#FB-02-CO-B-001)
- **Q**：类型注解与类型推断的区别？什么时候需要显式注解？  
  **A**：注解是手写 `: Type`；推断是 TS 根据初始化值自动推导。需要显式注解的场景：函数参数、无初始值的变量、希望返回值符合契约的函数签名、推断结果过宽（如字面量被放宽为 string）或想收窄（`as const`）时。[详细解析](../by-domain/02-typescript.md#FB-02-CO-B-003)
- **Q**：`interface` 和 `type` 有什么区别？怎么选？  
  **A**：共同点：都能描述对象结构，多数场景可互换。差异：interface 支持**声明合并**（同名自动合并，适合扩展第三方库）、可被 class `implements`；type 支持联合/交叉/元组/映射/条件等**任意类型表达式**，不能重复声明。约定：对象结构优先 interface，联合/工具类型用 type。[详细解析](../by-domain/02-typescript.md#FB-02-CO-B-006)
- **Q**：`any`、`unknown`、`never` 的区别？  
  **A**：`any`：放弃类型检查，可赋值给/被赋值任何类型（传染病，能不用就不用）。`unknown`：安全版 any，可接收任何值但**使用前必须收窄**（typeof/类型守卫）。`never`：不存在的值——永抛错的函数、死循环、穷尽检查（switch 分支覆盖校验）的返回类型。[详细解析](../by-domain/02-typescript.md#FB-02-CO-B-013)
- **Q**：联合类型（`|`）与交叉类型（`&`）的区别？  
  **A**：联合 `A | B`：值只需满足**其中之一**，访问属性前需收窄到具体成员。交叉 `A & B`：值需**同时满足**两者，相当于成员合并，常用于对象类型叠加。注意原始类型交叉（`string & number`）会得到 never。[详细解析](../by-domain/02-typescript.md#FB-02-CO-B-007)
- **Q**：可选属性 `?` 与 `| undefined` 在类型上有区别吗？  
  **A**：有，关键在"属性是否必须存在"：`foo?: string` 允许**完全不写**该属性；`foo: string | undefined` 必须写出属性但值可为 undefined。开启 `exactOptionalPropertyTypes` 后两者严格区分。API 设计中"可缺省"用 `?`，"必填但可能为空"用 `| undefined`。[详细解析](../by-domain/02-typescript.md#FB-02-CO-B-015)
- **Q**：enum 有哪些缺陷？可以用什么替代？  
  **A**：缺陷：编译后产生额外运行时代码（IIFE 双向映射）、数字枚举可互相赋值导致不安全的类型兼容、无法 tree-shake；const enum 虽内联但与 isolatedModules/Babel 不兼容。替代：`as const` 对象 + `typeof obj[keyof typeof obj]` 联合类型，或直接字面量联合 `'a' | 'b'`。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-018)
- **Q**：类型断言 `as` 是什么？与类型转换有何区别？  
  **A**：`as` 只是**告诉编译器**"相信我"，编译期后完全擦除，不做任何运行时转换或检查——断言错误会在运行时爆雷。规则：只能断言到"有重叠"的类型，否则需 `as unknown as T` 双重断言（应尽量避免）。与 `as` 相比，类型收窄（守卫）才是安全路径。[详细解析](../by-domain/02-typescript.md#FB-02-CO-B-010)
- **Q**：`readonly` 和 `const` 有什么区别？  
  **A**：`const` 是 **JS 变量声明**：绑定不可重新赋值（对象内部属性仍可改），作用于变量。`readonly` 是 **TS 类型修饰符**：作用于属性/数组/元组，禁止通过该引用修改，编译期检查、运行时不存在。二者维度不同，可叠加使用。[详细解析](../by-domain/02-typescript.md#FB-02-CP-B-003)

## 泛型与类型工具

- **Q**：什么是泛型约束？写一个常见例子。  
  **A**：用 `extends` 限制泛型参数的范围，保证内部可安全使用某些能力。如 `function getLen<T extends { length: number }>(x: T) { return x.length }`。约束不是"必须是该类型"，而是"结构上至少具备这些成员"（结构化类型）。常用约束：`keyof T`、构造函数签名、基础类型联合。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-001)
- **Q**：常用内置工具类型有哪些？  
  **A**：`Partial<T>` 全可选、`Required<T>` 全必填、`Readonly<T>` 只读、`Pick<T,K>` 挑属性、`Omit<T,K>` 删属性、`Record<K,V>` 键值映射、`Exclude/Extract` 联合的差/交、`ReturnType<T>`/`Parameters<T>` 取函数返回/参数、`NonNullable<T>` 去 null/undefined、`Awaited<T>` 解 Promise。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-005)
- **Q**：什么是映射类型（Mapped Types）？  
  **A**：形如 `{ [K in keyof T]: T[K] }`——遍历旧类型的键生成新类型，是 Partial/Readonly 等工具类型的实现基础。可叠加修饰符：`-?` 去可选、`-readonly` 去只读；`as` 子句可重映射键名（如加前缀）。示例：``type Getters<T> = { [K in keyof T as `get${Capitalize<string & K>}`]: () => T[K] }``。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-003)
- **Q**：什么是条件类型（Conditional Types）？  
  **A**：`T extends U ? X : Y`：类型层面的三元表达式，按"能否赋值"分支。搭配 `infer` 可从类型中**提取局部**（如 `T extends (...args: any[]) => infer R ? R : never` 实现 ReturnType）。对联合类型会**分布式**展开（`T` 为裸泛型参数时逐个成员求值）。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-004)
- **Q**：`keyof` 和 `typeof` 在类型上下文中各做什么？  
  **A**：`keyof T`：取对象类型的**键联合**（`'a' | 'b'`）。`typeof v`（类型上下文）：取**值**的类型（`typeof config` 得到 config 对象的类型）。组合 `typeof obj[keyof typeof obj]` 可枚举对象所有值的类型，是 `as const` 对象转联合类型的标准套路。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-008)
- **Q**：TS 中有哪些类型保护（收窄）手段？  
  **A**：`typeof`（原始类型）、`instanceof`（类实例）、`in`（属性存在性）、判等/真值、`Array.isArray`、可辨识联合的 `switch (x.kind)`、自定义守卫 `x is T`（谓词函数）、`asserts x is T` 断言函数。收窄后编译器在分支内按更精确的类型检查。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-002)
- **Q**：什么是可辨识联合（Discriminated Union）？优势？  
  **A**：联合的每个成员都有一个**共同字面量字段**（判别字段），如 `{ kind: 'circle', r } | { kind: 'rect', w, h }`。`switch (s.kind)` 即可自动收窄到具体成员；配合 `default: never` 做穷尽检查，新增成员漏处理会编译报错。是建模"多状态/多形态数据"的标准模式，优于一堆可选字段。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-012)
- **Q**：函数重载怎么用？注意事项？  
  **A**：为同一函数声明多个**签名**（重载列表）+ 一个兼容的实现签名；调用时按重载列表自上而下匹配，实现签名对外不可见。适合"参数形态决定返回类型"的 API。注意：重载不宜过多（可读性差），能用联合/泛型表达时优先后者；实现签名要足够宽泛兼容所有重载。[详细解析](../by-domain/02-typescript.md#FB-02-CO-A-007)

## 进阶与工程

- **Q**：`infer` 关键字的作用？  
  **A**：只能在条件类型的 `extends` 分支中使用：声明一个待推断的类型变量，匹配成功后在 true 分支可用。典型：`ReturnType<T> = T extends (...args: any[]) => infer R ? R : never`；数组取元素 `T extends (infer E)[] ? E : never`；模板串解析也可 infer 分段。[详细解析](../by-domain/02-typescript.md#FB-02-CO-P-001)
- **Q**：什么是模板字面量类型？实际例子？  
  **A**：用反引号在**类型层面**拼接字符串：`` type EventName = `on${Capitalize<string>}` ``；与联合类型组合会笛卡尔展开（`` `${'a'|'b'}-${1|2}` `` → 4 种）。典型应用：事件名约束、CSS 单位类型（`` `${number}px` ``）、路由参数模式匹配。[详细解析](../by-domain/02-typescript.md#FB-02-CO-P-002)
- **Q**：协变、逆变、双变、不变分别是什么？  
  **A**：描述复合类型间子类型关系的方向。协变：子类型关系保持（`Cat[]` 可赋给 `Animal[]`）；逆变：方向反转（函数参数位置，参数更**宽**才安全）；不变：完全不可互换（可变容器如数组写入时最严格）；双变：双向都允许（TS 方法参数默认双变，unsafe 的历史妥协，`strictFunctionTypes` 只收紧函数类型不影响方法语法）。[详细解析](../by-domain/02-typescript.md#FB-02-CO-P-007)
- **Q**：TS 的类型兼容基于结构类型还是名义类型？  
  **A**：**结构类型**（Structural Typing）：只要成员结构兼容即可赋值，与声明的名字无关（"鸭子类型"）。想模拟名义类型（Nominal，如区分 `UserId` 与 `OrderId` 两个 string）用 Branded Type：`type UserId = string & { __brand: 'UserId' }`，加一个不存在于运行时的标记属性。[详细解析](../by-domain/02-typescript.md#FB-02-CO-P-008)
- **Q**：`strict: true` 开启哪些检查？项目如何取舍？  
  **A**：核心包括：`noImplicitAny`、`strictNullChecks`（null/undefined 不再默认可赋值）、`strictFunctionTypes`（参数逆变）、`strictBindCallApply`、`noImplicitThis`、`useUnknownInCatchVariables` 等。新项目一律开；老项目迁移可分批：先 `noImplicitAny` 再 `strictNullChecks`，逐文件 `@ts-strict` 或目录渐进。[详细解析](../by-domain/02-typescript.md#FB-02-CO-P-009)
- **Q**：`.d.ts` 声明文件的作用？  
  **A**：只含类型声明、不含实现，为 JS 库/全局对象提供类型信息。来源：库自带（package.json 的 `types` 字段）、DefinitelyTyped（`@types/xxx`）、项目手写（`declare module 'xxx'`）。`declaration: true` 可让 tsc 从 TS 源码自动生成。无类型库可用 `declare module 'lib';`（变 any）应急。[详细解析](../by-domain/02-typescript.md#FB-02-CO-P-010)
- **Q**：`satisfies` 与 `:T` 注解、`as T` 断言有什么区别？  
  **A**：`satisfies T`（TS 4.9）：**校验**表达式满足 T，但**保留**推断出的更精确类型（字面量不放宽）；`:T` 注解会把类型**改写**为 T（字面量被放宽）；`as T` 是**强制断言**无安全校验。配置对象场景首选 satisfies：既校验 schema 又不丢精确键值类型。[详细解析](../by-domain/02-typescript.md#FB-02-CP-P-001)
- **Q**：`declare`、`namespace`、`module` 的区别与使用场景？  
  **A**：`declare`：声明"别处存在"的类型/变量/模块，不产生运行时代码（声明全局变量、.d.ts 主体）。`namespace`：创建命名空间组织类型与值（旧称 internal module），适合全局工具聚合与声明合并。`declare module 'x'`：为外部模块补充/提供类型。现代代码优先 ESM，namespace 主要用于类型声明文件。[详细解析](../by-domain/02-typescript.md#FB-02-SC-P-001)
