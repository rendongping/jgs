# 设计模式新题批次（gen-patterns）

> 目标域：09 设计模式。占位序号 901-925，共 25 道（基础 10 / 进阶 15；概念 12 / 场景设计 8 / 代码分析 5）。

---

<a id="FB-09-CO-B-901"></a>
### FB-09-CO-B-901：什么是原型模式？JavaScript 中如何实现"以对象为原型创建新对象"？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：原型模式、创建型模式、对象克隆、Object.create、深拷贝
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释原型模式（Prototype Pattern）的核心思想，并说明在 JavaScript 这种天然基于原型的语言里，它有哪些落地方式。

**参考答案**：

原型模式的核心思想是：不通过"类 + new"来创建对象，而是**以一个现成的对象为原型（模板），通过克隆/派生得到新对象**。当创建一个对象成本较高（配置复杂、初始化昂贵）时，克隆一个已有实例往往比从头构造更高效、更灵活。

JavaScript 的落地方式：

1. `Object.create(proto)`：以 `proto` 为原型创建新对象，新对象通过原型链共享原型的属性，自身属性覆盖原型属性。
2. 对象克隆：浅拷贝用展开运算符 `{ ...obj }` 或 `Object.assign`；深拷贝用 `structuredClone`。
3. 构造函数的 `prototype` 本身就是这一思想的体现：所有实例共享原型上的方法。

```js
// 以已有对象为模板派生新对象
const baseConfig = { theme: 'dark', lang: 'zh-CN', retry: 3 };
const userConfig = Object.create(baseConfig);
userConfig.lang = 'en-US';
console.log(userConfig.theme); // 'dark'（来自原型）
console.log(userConfig.lang);  // 'en-US'（自身覆盖）

// 深拷贝一个复杂对象作为新起点
const snapshot = structuredClone(baseConfig);
```

注意事项：

- 浅拷贝后嵌套对象仍是共享引用，改一处会影响另一份。
- `structuredClone` 支持循环引用和 `Date`/`Map`/`Set`，但不能克隆函数、DOM 节点和 Proxy 对象。
- `JSON.parse(JSON.stringify(obj))` 会丢失 `undefined`、函数、`Symbol`，把 `Date` 变成字符串，遇到循环引用直接抛错，不能当万能深拷贝用。

**评分维度**：
- 概念准确性（40%）：是否说清"以现有对象为模板克隆/派生"，而非 new 一个类
- 落地方式（35%）：能否给出 `Object.create`、浅/深拷贝等 JS 实现手段
- 边界认知（25%）：是否了解浅拷贝共享引用、`structuredClone` 的限制

**常见错误**：
- 把原型模式和 JavaScript 的原型链继承完全等同，说不清"克隆已有实例"这一创建意图
- 把 `JSON.parse(JSON.stringify())` 当作通用深拷贝方案，不知道它会丢失函数和 `undefined`、遇到循环引用抛错

**延伸追问**：
- 如果候选人答对了，可追问：`structuredClone` 和手写递归深拷贝在性能和能力上各有什么差异？
- 如果候选人答错了，可引导：`Object.create(a)` 创建的对象和 `a` 是什么关系？修改新对象会影响 `a` 吗？

**相关题目**：
- [FB-09-CO-B-005 什么是模块模式？它如何实现私有变量？](#FB-09-CO-B-005)
- [FB-09-CO-B-001 什么是单例模式？请举一个前端应用场景。](#FB-09-CO-B-001)

**参考资源**：
- [MDN - Object.create()](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/create)
- [MDN - structuredClone()](https://developer.mozilla.org/zh-CN/docs/Web/API/structuredClone)
- [Refactoring Guru - Prototype](https://refactoringguru.cn/design-patterns/prototype)

**口头回答版**：
> 原型模式就是拿一个现成对象当模板，通过克隆或派生得到新对象，适合创建成本高、配置复杂的场景。JS 里 `Object.create` 直接以某对象为原型创建新对象，浅拷贝用展开运算符，深拷贝用 `structuredClone`。要注意浅拷贝共享嵌套引用，`structuredClone` 不能克隆函数和 DOM，JSON 序列化深拷贝会丢函数和 undefined。

---

<a id="FB-09-SC-B-902"></a>
### FB-09-SC-B-902：用建造者模式设计一个链式调用的 HTTP 请求构造器。

**题型**：场景设计
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：建造者模式、链式调用、创建型模式、请求封装
**出现频率**：中频
**预计回答时长**：8-10 分钟

**题目描述**：
业务中需要构造各种 HTTP 请求：URL、方法、请求头、查询参数、超时等配置项繁多且多为可选。请用建造者模式（Builder Pattern）设计一个支持链式调用的请求构造器，使调用方可以分步、可读地组装请求配置。

**参考答案**：

建造者模式将复杂对象的**构造过程分步化**，每一步返回构造器自身（`return this`）以支持链式调用，最后由 `build()` 产出最终对象。它适合"参数多、大部分可选、组合方式灵活"的场景。

```js
class RequestBuilder {
  constructor() {
    this.config = { method: 'GET', headers: {}, query: {}, timeout: 10000 };
  }
  url(u) { this.config.url = u; return this; }
  method(m) { this.config.method = m; return this; }
  header(k, v) { this.config.headers[k] = v; return this; }
  query(k, v) { this.config.query[k] = v; return this; }
  timeout(ms) { this.config.timeout = ms; return this; }
  build() {
    const qs = new URLSearchParams(this.config.query).toString();
    // 返回副本，避免外部修改影响构造器内部状态
    return {
      ...this.config,
      headers: { ...this.config.headers },
      url: qs ? `${this.config.url}?${qs}` : this.config.url
    };
  }
}

const req = new RequestBuilder()
  .url('/api/users')
  .method('POST')
  .header('Authorization', 'Bearer token')
  .query('page', 1)
  .timeout(5000)
  .build();
```

设计要点：

1. 每个链式方法必须 `return this`，否则链条中断。
2. `build()` 返回副本而非内部引用，防止外部篡改。
3. 默认值（如 `method: 'GET'`、`timeout`）在构造器初始化时给出，调用方只需覆盖差异项。

实际项目中的对应物：Axios 的拦截器配置、不少 SDK 的链式 API（如 Supabase 的查询构造器）都体现了这一思想。

**评分维度**：
- 模式落地（40%）：是否正确实现分步构造与链式调用（`return this`）
- 健壮性（30%）：`build()` 是否返回副本、是否有默认值、查询参数拼接是否正确
- 模式理解（30%）：能否说清建造者适用的场景（参数多、可选、组合灵活）与直接传大配置对象的取舍

**常见错误**：
- 链式方法忘记 `return this`，第二行链式调用就报 `undefined` 错误
- `build()` 直接返回内部 `this.config` 引用，调用方拿到后继续修改，污染构造器状态

**延伸追问**：
- 如果候选人答对了，可追问：建造者模式和直接传一个大的 options 对象（如 Axios 的 config）相比，各自适合什么场景？
- 如果候选人答错了，可引导：如果链式调用中某一环返回的不是 `this`，会发生什么？

**相关题目**：
- [FB-09-CO-B-002 工厂模式的作用是什么？与直接使用 new 创建对象有何区别？](#FB-09-CO-B-002)
- [FB-09-CO-B-901 什么是原型模式？JavaScript 中如何实现"以对象为原型创建新对象"？](#FB-09-CO-B-901)

**参考资源**：
- [Refactoring Guru - Builder](https://refactoringguru.cn/design-patterns/builder)

**口头回答版**：
> 建造者模式把复杂对象的构造拆成一步步，每步返回 `this` 支持链式调用，最后 `build()` 产出结果，适合参数多且大多可选的场景。实现上每个方法修改内部配置后返回自身，`build()` 要做防御性拷贝并拼接好最终配置，比如把 query 对象序列化成查询字符串。Axios 配置、查询构造器都是这个思路。

---

<a id="FB-09-CO-A-903"></a>
### FB-09-CO-A-903：抽象工厂模式解决什么问题？与工厂方法模式有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：抽象工厂、工厂方法、创建型模式、产品族
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释抽象工厂模式（Abstract Factory Pattern）的核心思想，说明它与工厂方法模式的区别，并举一个前端场景。

**参考答案**：

工厂方法解决的是"**创建一个产品**"时把实例化延迟到子类/工厂函数；抽象工厂解决的是"**创建一族相互关联的产品**"，保证这一族产品彼此配套。

| 维度 | 工厂方法 | 抽象工厂 |
|------|---------|---------|
| 关注粒度 | 单个产品 | 一组配套的产品族 |
| 结构 | 一个创建方法 | 一组创建方法（createButton/createInput/...） |
| 扩展方向 | 新增一种产品 | 新增一整套产品族（换整套"皮肤"） |

前端典型场景——跨端/多主题组件库：一套组件需要同时提供 iOS 风格和 Material 风格两个"产品族"，同族内的 Button、Input、Dialog 风格必须一致：

```js
function iosUIFactory() {
  return {
    createButton: () => ({ render: () => 'iOS 风格按钮' }),
    createDialog: () => ({ render: () => 'iOS 风格弹窗' })
  };
}
function materialUIFactory() {
  return {
    createButton: () => ({ render: () => 'Material 按钮' }),
    createDialog: () => ({ render: () => 'Material 弹窗' })
  };
}

function renderForm(factory) {
  // 调用方只依赖"工厂接口"，不关心具体风格族
  return factory.createButton().render() + factory.createDialog().render();
}
```

类似的还有图表库中 Canvas / SVG / WebGL 三套渲染器族：选定一套后端后，坐标轴、图元、文本渲染都要用同一套实现，不能混搭——这正是抽象工厂保证的"族内一致性"。

**评分维度**：
- 核心概念（40%）：是否准确说出抽象工厂面向"产品族"、保证族内配套
- 与工厂方法的区分（35%）：能否从粒度和扩展方向两个维度对比
- 前端举例（25%）：能否给出多主题组件库、多端渲染后端等真实场景

**常见错误**：
- 认为抽象工厂就是"工厂里面再套工厂"，说不清产品族与单一产品的粒度差异
- 举例时用"根据 type 返回不同对象"的简单工厂代码充当抽象工厂，混淆三者层次

**延伸追问**：
- 如果候选人答对了，可追问：抽象工厂新增"一种产品"（如给所有族加 Toast）时代价是什么？这暴露了它什么缺点？
- 如果候选人答错了，可引导：如果组件库要保证深色主题下按钮和弹窗风格一定一致，你会怎么组织创建逻辑？

**相关题目**：
- [FB-09-CO-B-013 工厂方法模式与简单工厂有什么区别？](#FB-09-CO-B-013)
- [FB-09-CO-B-012 工厂模式解决了什么问题？](#FB-09-CO-B-012)

**参考资源**：
- [Refactoring Guru - Abstract Factory](https://refactoringguru.cn/design-patterns/abstract-factory)

**口头回答版**：
> 工厂方法管创建"一个产品"，抽象工厂管创建"一族配套产品"，保证族内一致性。比如组件库要同时出 iOS 和 Material 两套风格，选定一套工厂后，Button、Dialog 都来自同一族，不会混搭。图表库的 Canvas/SVG/WebGL 渲染后端同理。它的缺点是新增一种产品时，所有工厂都要改，不符合开闭原则。

---

<a id="FB-09-SC-A-904"></a>
### FB-09-SC-A-904：用对象池模式设计一个可复用的弹窗/播放器实例池。

**题型**：场景设计
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：对象池、创建型模式、性能优化、实例复用
**出现频率**：低频
**预计回答时长**：8-15 分钟

**题目描述**：
信息流页面中每条卡片都可能弹出视频播放浮层，频繁创建/销毁播放器实例（含 DOM、解码器资源）造成明显卡顿和内存抖动。请用对象池模式（Object Pool Pattern）设计一个实例复用方案，说明获取、归还、容量控制与状态重置的策略。

**参考答案**：

对象池模式预先持有若干可复用实例，用"借出（acquire）/ 归还（release）"替代"创建/销毁"，摊薄昂贵资源的初始化成本。

```js
class PlayerPool {
  constructor(createPlayer, { max = 3 } = {}) {
    this.createPlayer = createPlayer;
    this.max = max;
    this.idle = [];   // 空闲实例
    this.inUse = new Set();
  }
  acquire() {
    let player = this.idle.pop();
    if (!player) {
      if (this.inUse.size >= this.max) return null; // 池满，调用方降级处理
      player = this.createPlayer();
    }
    this.inUse.add(player);
    return player;
  }
  release(player) {
    if (!this.inUse.has(player)) return;
    player.reset(); // 关键：清空播放地址、进度、事件监听等状态
    this.inUse.delete(player);
    this.idle.push(player);
  }
}
```

设计要点：

1. **状态重置是核心**：归还时必须把实例恢复到"出厂状态"（清空 source、取消订阅、复位进度），否则下一个使用者会看到上一个用户的脏数据——这是对象池最常见的 bug 来源。
2. **容量上限**：池不是越大越好，播放器这类重资源无限复用会撑爆内存；池满时要给调用方降级路径（如排队、提示稍后再试或新建临时实例用完即毁）。
3. **空闲回收**：可加空闲超时，长期不用的实例主动销毁释放资源。
4. 前端同类应用：虚拟列表的 DOM 节点复用、canvas 粒子对象复用、Web Worker 池。

**评分维度**：
- 池结构正确性（35%）：acquire/release 流程、空闲与在用集合管理是否正确
- 状态重置意识（30%）：是否把"归还时清理脏状态"作为关键点提出
- 容量与降级（20%）：是否有容量上限和池满时的降级策略
- 场景迁移（15%）：能否联想到虚拟列表、Worker 池等同类应用

**常见错误**：
- `release` 时只做集合转移不重置状态，导致下个使用者看到上次的播放进度甚至残留的事件回调
- 池不设上限，高峰期创建的实例全部常驻内存，把"省创建开销"变成"内存泄漏"

**延伸追问**：
- 如果候选人答对了，可追问：如果实例的初始化是异步的（如解码器 ready），acquire 该怎么设计？
- 如果候选人答错了，可引导：如果用户 A 看过的视频进度出现在用户 B 打开的浮层里，问题可能出在哪一环？

**相关题目**：
- [FB-09-CO-A-013 什么是享元模式？在前端有哪些应用？](#FB-09-CO-A-013)
- [FB-09-CO-B-001 什么是单例模式？请举一个前端应用场景。](#FB-09-CO-B-001)

**参考资源**：
- [Refactoring Guru - Object Pool 相关讨论](https://refactoringguru.cn/design-patterns)
- [MDN - Web Workers API](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)

**口头回答版**：
> 对象池就是预先持有若干实例，用借出/归还代替创建/销毁，摊薄播放器这类重资源的初始化成本。设计上有三个关键：归还时必须重置状态避免脏数据串用；池要有容量上限并给池满时的降级路径；空闲过久的实例要回收。虚拟列表的 DOM 复用、Worker 池都是同一思路。

---

<a id="FB-09-CO-A-905"></a>
### FB-09-CO-A-905：ES Module 单例在测试中为什么难搞？有哪些解法？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：单例模式、ES Module、可测试性、依赖注入
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
ES Module 有模块级缓存，`import store from './store'` 拿到的天然是单例。这在单元测试中会带来什么问题？有哪些工程化解法？

**参考答案**：

ESM 模块在首次加载后会被缓存，之后所有 `import` 拿到的是同一个模块命名空间——所以"模块顶层 `export default new Store()`"天然就是单例。这在生产环境是便利，在测试里却带来三个问题：

1. **状态污染**：用例 A 改了单例内部状态，用例 B 在共享实例上继续跑，测试结果相互影响、顺序敏感。
2. **依赖不可替换**：被测模块内部直接 `import` 单例，测试无法注入 mock 实现（如假的后端、假时钟）。
3. **顶层副作用**：模块加载即执行初始化（发请求、订阅事件），测试环境一 import 就产生副作用。

常见解法：

- **导出工厂函数 + 惰性默认实例**：模块导出 `createStore()` 工厂和一个默认实例；业务代码用默认实例，测试用工厂创建全新实例，互不影响。
- **依赖注入**：被测模块不直接 import 单例，而是接收依赖作为参数（构造函数、函数参数或 provide/inject），测试时传入替身。
- **测试框架的模块 mock**：Vitest 的 `vi.mock` / Jest 的 `jest.mock` 在模块加载层替换实现；`vi.resetModules` + 动态 `import` 可让每个用例拿到全新模块实例。
- **避免顶层副作用**：把初始化收敛到显式的 `init()` 函数，模块加载保持纯净。

```js
// store.js：工厂 + 默认实例
export function createStore() { return { state: {}, /* ... */ }; }
export const defaultStore = createStore();
```

**评分维度**：
- 问题诊断（40%）：能否说清状态污染、依赖不可替换、顶层副作用三类痛点
- 解法覆盖面（40%）：工厂函数、DI、模块 mock 至少给出两种并说明适用场景
- 机制理解（20%）：是否理解 ESM 缓存是"单例性"的来源

**常见错误**：
- 只会回答"用 jest.mock"，不理解状态污染来自模块缓存这一根因，换个测试框架就束手无策
- 为了可测试性把单例改成每次 `new`，破坏了业务侧"全局唯一状态源"的语义

**延伸追问**：
- 如果候选人答对了，可追问：`vi.mock` 和 `vi.resetModules` + 动态 import 这两种手段分别适合什么场景？
- 如果候选人答错了，可引导：为什么两个测试文件各自 `import store`，改的是同一个对象？这个"同一个"是谁保证的？

**相关题目**：
- [FB-09-CO-B-001 什么是单例模式？请举一个前端应用场景。](#FB-09-CO-B-001)
- [FB-09-CO-A-003 什么是依赖注入？它解决了什么问题？](#FB-09-CO-A-003)
- [FB-09-CO-B-010 单例模式有什么优缺点？](#FB-09-CO-B-010)

**参考资源**：
- [Vitest - Mocking Modules](https://vitest.dev/guide/mocking.html#modules)
- [MDN - JavaScript modules](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules)

**口头回答版**：
> ESM 有模块缓存，模块顶层 new 出来的实例天然是全局单例。测试里的痛点是：用例间状态互相污染、被测代码硬 import 单例导致无法注入 mock、模块加载就有副作用。解法有四种：导出工厂函数让测试自建实例；用依赖注入把依赖变参数；用 vi.mock/jest.mock 在模块层替换；把初始化收敛到显式 init 函数保持模块纯净。根因上都要理解"单例性来自模块缓存"。

---

<a id="FB-09-CO-B-906"></a>
### FB-09-CO-B-906：什么是外观模式？请举一个前端应用场景。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：外观模式、结构型模式、统一入口、封装
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释外观模式（Facade Pattern）的核心思想，并举一个前端开发中的实际应用场景。

**参考答案**：

外观模式为一个复杂的子系统（多个模块、多个步骤、多个第三方 API）提供一个**统一、简化的高层入口**，调用方只需要面对一个简单接口，不需要了解子系统内部的协作细节。

核心要点：

1. 简化接口：把多步调用收敛成一个方法。
2. 解耦：调用方只依赖外观层，子系统内部变化（换 SDK、调整流程）不影响上层。
3. 不改变子系统能力：外观不做接口转换，只是更省事的"前台"。

前端应用场景：

- 封装埋点 SDK：内部要处理初始化、队列缓冲、批量上报、失败重试，对业务只暴露一个 `track(event, data)`。
- 请求层封装：把 axios 实例配置、鉴权头注入、错误码归一化藏在 `request.get/post` 背后。
- 跨端 API 统一：把 `wx.login` / 支付宝 `my.getAuthCode` 等平台差异封装成统一的 `login()`。

```js
// 内部子系统：队列、重试、批量发送
const tracker = (() => {
  const queue = [];
  function flush() { /* 批量上报 queue 并清空 */ }
  function sendWithRetry(payload, times = 3) { /* 失败重试 */ }
  return {
    track(event, data) {
      queue.push({ event, data, ts: Date.now() });
      if (queue.length >= 10) flush();
    }
  };
})();

// 业务方只需一行
tracker.track('click_buy', { skuId: 123 });
```

**评分维度**：
- 定义准确性（40%）：是否说明"为复杂子系统提供简化统一入口"
- 举例恰当性（40%）：能否举出埋点封装、请求层封装等真实前端场景
- 边界认知（20%）：是否知道外观只做简化、不做接口转换（与适配器区分）

**常见错误**：
- 把外观模式和适配器模式混为一谈：外观是"简化"接口，适配器是"转换"接口
- 在外观层里塞入大量业务逻辑，把 Facade 写成新的上帝类，违背"外观应保持单薄"的初衷

**延伸追问**：
- 如果候选人答对了，可追问：外观层本身会不会变成新的耦合点？如何控制它的职责边界？
- 如果候选人答错了，可引导：如果项目里调一个支付要先初始化 SDK、再签名、再下单、再唤起，你会怎么让业务方少写代码？

**相关题目**：
- [FB-09-CO-A-001 适配器模式与外观模式有什么区别？](#FB-09-CO-A-001)
- [FB-09-CO-A-907 代理、装饰器、适配器三种"包装"模式如何区分？](#FB-09-CO-A-907)

**参考资源**：
- [Refactoring Guru - Facade](https://refactoringguru.cn/design-patterns/facade)

**口头回答版**：
> 外观模式就是给复杂子系统开一个简化的统一入口，调用方不用关心内部多步协作。前端最常见的例子是埋点 SDK 封装成 track 一个方法、请求层封装掉鉴权和错误码处理、跨端 API 统一成 login。注意外观只做简化不做接口转换，这是它和适配器的本质区别。

---

<a id="FB-09-CO-A-907"></a>
### FB-09-CO-A-907：代理、装饰器、适配器三种"包装"模式如何区分？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：代理模式、装饰器模式、适配器模式、结构型模式、模式辨析
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
代理模式、装饰器模式、适配器模式都是"用一个包装对象包住原对象"，三者的本质区别是什么？请各举一个前端例子。

**参考答案**：

三者结构相似（都持有原对象引用、对外暴露接口），区别在于**意图**：

| 维度 | 代理模式 | 装饰器模式 | 适配器模式 |
|------|---------|-----------|-----------|
| 意图 | 控制访问（拦截、延迟、保护） | 增强行为（动态加职责） | 转换接口（兼容不匹配） |
| 接口是否变化 | 不变，与原对象一致 | 不变，可叠加多个装饰 | 改变，转成调用方期望的接口 |
| 是否关心原对象内容 | 不关心，只管"过不过、何时过" | 关心，在原行为前后追加行为 | 关心，做字段/签名映射 |

记忆口诀：**代理管"能不能/什么时候用"，装饰器管"多干点活"，适配器管"换个插头"**。

前端例子：

- 代理：图片懒加载先放占位图、用 Proxy 做数据拦截、接口缓存代理。
- 装饰器：`withAuth(Page)` 给组件加权限校验、给函数包一层日志/耗时统计、TypeScript 装饰器。
- 适配器：把后端 snake_case 字段映射成组件需要的 camelCase、把旧版图表库 API 包装成新接口。

一个组合例子：同一个 `fetch` 可以被适配器改掉签名、被装饰器加上日志、被代理加上缓存——三层包装意图互不重叠，这也是"模式按意图分类"的最好注脚。

**评分维度**：
- 意图区分（45%）：能否从"控制访问 / 增强行为 / 转换接口"三个意图维度区分
- 接口变化判断（30%）：是否注意到适配器改变接口、代理和装饰器保持接口
- 举例质量（25%）：三个例子是否贴切且互不重复

**常见错误**：
- 只用"都是包装一层"来回答，说不清三者意图差异，遇到"缓存代理算不算装饰器"这类问题就无法自洽
- 认为装饰器会改变原对象接口（如新增公开方法），把"开新接口的继承/混搭"错当装饰器

**延伸追问**：
- 如果候选人答对了，可追问：React 的 HOC 更像代理还是装饰器？为什么？
- 如果候选人答错了，可引导：如果包装后调用的方法名和参数都变了，这还能叫代理吗？

**相关题目**：
- [FB-09-CO-B-007 什么是代理模式？举一个前端应用场景。](#FB-09-CO-B-007)
- [FB-09-CO-B-008 什么是装饰器模式？它有什么优势？](#FB-09-CO-B-008)
- [FB-09-CO-A-001 适配器模式与外观模式有什么区别？](#FB-09-CO-A-001)

**参考资源**：
- [Refactoring Guru - Proxy](https://refactoringguru.cn/design-patterns/proxy)
- [Refactoring Guru - Decorator](https://refactoringguru.cn/design-patterns/decorator)
- [Refactoring Guru - Adapter](https://refactoringguru.cn/design-patterns/adapter)

**口头回答版**：
> 三者都是包装，区别在意图：代理控制访问，接口不变，比如缓存代理、懒加载；装饰器增强行为，接口不变且可叠加，比如 withAuth、日志包裹；适配器转换接口，把不匹配的签名映射成调用方期望的样子，比如后端字段名转换。判断技巧是看包装之后接口变没变、加没加新行为。

---

<a id="FB-09-CA-A-908"></a>
### FB-09-CA-A-908：分析下面 TypeScript 装饰器代码的输出顺序。

**题型**：代码分析
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：装饰器模式、TypeScript、装饰器执行顺序、AOP
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
阅读以下 TypeScript 代码（实验性装饰器，legacy experimental decorators），写出 console 的完整输出顺序，并解释原因。

```ts
function ClassDec1(target: any) { console.log('ClassDec1'); }
function ClassDec2(target: any) { console.log('ClassDec2'); }
function MethodDec(label: string) {
  return function (target: any, key: string) { console.log('MethodDec-' + label); };
}
function PropDec(label: string) {
  return function (target: any, key: string) { console.log('PropDec-' + label); };
}

@ClassDec1
@ClassDec2
class Foo {
  @PropDec('a') propA: any;
  @MethodDec('m1') method1() {}
  @PropDec('b') propB: any;
  @MethodDec('m2') method2() {}
}
```

**参考答案**：

输出顺序为：

```text
PropDec-a
MethodDec-m1
PropDec-b
MethodDec-m2
ClassDec2
ClassDec1
```

原因分两条规则：

1. **成员装饰器先于类装饰器执行，且成员装饰器按声明顺序从上到下执行**。`propA`、`method1`、`propB`、`method2` 的装饰器在类定义求值时依次应用，与成员类型（属性/方法）无关，只看声明位置。
2. **类装饰器自下而上执行**。多个类装饰器堆叠时，离类最近（写在最下面）的先执行：`ClassDec2` 先于 `ClassDec1`。这与函数组合 `ClassDec1(ClassDec2(Foo))` 的求值方向一致——先求值内层。

补充：装饰器表达式本身（如 `MethodDec('m1')` 的调用）是**自上而下**求值的，但求值得到的装饰器**应用**顺序遵循上述规则。本题中工厂调用只产生字符串参数、无日志，故不影响输出。另外注意这些是"装饰器应用"发生在**类定义时**，而不是实例化时——`new Foo()` 不会再打印任何内容。

**评分维度**：
- 输出正确（45%）：完整输出六行且顺序完全正确
- 规则解释（35%）：能否说出"成员装饰器按声明序、类装饰器自下而上"两条规则
- 时机认知（20%）：是否知道装饰器在类定义时执行而非实例化时

**常见错误**：
- 认为类装饰器自上而下执行，输出 `ClassDec1` 在 `ClassDec2` 之前
- 认为装饰器在 `new Foo()` 时才执行，或认为属性装饰器和方法装饰器分开各排一组（先全属性后全方法）

**延伸追问**：
- 如果候选人答对了，可追问：如果 `MethodDec('m1')` 的工厂调用里也有 `console.log`，它的输出位置会在哪里？
- 如果候选人答错了，可引导：多个装饰器堆叠等价于怎样的函数嵌套调用？内外层谁先执行？

**相关题目**：
- [FB-09-CO-B-008 什么是装饰器模式？它有什么优势？](#FB-09-CO-B-008)
- [FB-09-CD-P-001 用装饰器模式实现日志记录和权限校验。](#FB-09-CD-P-001)
- [FB-09-CO-A-008 装饰器模式在前端有哪些应用？](#FB-09-CO-A-008)

**参考资源**：
- [TypeScript 官方文档 - Decorators](https://www.typescriptlang.org/docs/handbook/decorators.html)

**口头回答版**：
> 输出是 PropDec-a、MethodDec-m1、PropDec-b、MethodDec-m2、ClassDec2、ClassDec1。两条规则：成员装饰器按类中声明顺序从上到下先执行；类装饰器自下而上执行，因为它等价于函数组合，内层先求值。另外这些输出都发生在类定义时，实例化不会再触发。

---

<a id="FB-09-SC-A-909"></a>
### FB-09-SC-A-909：用代理模式为项目接口层加一个请求缓存。

**题型**：场景设计
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：代理模式、缓存、接口封装、防重复请求
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
项目中多个组件会重复请求同一个字典/配置类接口（如城市列表、权限枚举），数据短时间内不会变化。请用代理模式在接口层加一个透明缓存：调用方代码不变，重复请求直接命中缓存。要求考虑缓存键设计、过期策略和并发相同请求的处理。

**参考答案**：

用代理包住原始请求函数：签名不变（调用方无感知），内部在真实请求前查缓存。这是一个典型的**缓存代理（Cache Proxy）**。

```js
function withCache(requestFn, { ttl = 60_000 } = {}) {
  const cache = new Map();     // key -> { data, expireAt }
  const pending = new Map();   // key -> Promise（在途请求）

  const keyOf = (args) => JSON.stringify(args);

  return function proxiedRequest(...args) {
    const key = keyOf(args);
    const hit = cache.get(key);
    if (hit && hit.expireAt > Date.now()) return Promise.resolve(hit.data);

    // 并发去重：相同 key 的在途请求共享同一个 Promise
    if (pending.has(key)) return pending.get(key);

    const p = requestFn(...args)
      .then(data => {
        cache.set(key, { data, expireAt: Date.now() + ttl });
        return data;
      })
      .finally(() => pending.delete(key));
    pending.set(key, p);
    return p;
  };
}

const getCities = withCache(rawGetCities, { ttl: 5 * 60_000 });
```

设计要点：

1. **透明性**：返回的代理函数与原函数签名一致，这是代理模式区别于"新写一个带缓存的 API"的关键。
2. **缓存键**：由函数参数序列化生成；参数含不可序列化内容（函数、Symbol）时要降级或自定义 key 生成器。
3. **过期策略**：TTL 到期视为失效；还可加 `maxSize` + LRU 淘汰防止内存无限增长。
4. **并发去重（请求合并）**：缓存未命中且同一 key 有在途请求时，复用该 Promise，避免"缓存击穿"瞬间打出 N 个相同请求。
5. 失败不缓存：`then` 成功才写缓存，失败结果不能被缓存住，否则一次网络抖动污染整个 TTL 周期。

**评分维度**：
- 代理结构（30%）：是否保持原函数签名、调用方透明
- 缓存键与过期（30%）：key 由参数生成、有 TTL、失败不写缓存
- 并发处理（25%）：是否处理相同 key 并发请求合并（防缓存击穿）
- 边界意识（15%）：是否提到内存上限/LRU、不可序列化参数等边界

**常见错误**：
- 缓存键只用 URL 不含参数，不同入参的请求串数据（如所有用户看到同一份"个人配置"）
- 不做在途请求合并，缓存过期瞬间多个组件同时发起相同请求，缓存形同虚设
- 把 rejected 的 Promise 写进缓存或 pending 不清理，一次失败后该 key 永久不可用

**延伸追问**：
- 如果候选人答对了，可追问：如果接口数据被某个操作修改了（如更新了字典），如何主动失效对应缓存？
- 如果候选人答错了，可引导：10 个组件在同一帧里都调 `getCities()` 且缓存为空，你的实现会发出几个请求？

**相关题目**：
- [FB-09-CO-B-007 什么是代理模式？举一个前端应用场景。](#FB-09-CO-B-007)
- [FB-09-CO-A-009 代理模式在前端有哪些应用？](#FB-09-CO-A-009)
- [FB-09-CO-A-907 代理、装饰器、适配器三种"包装"模式如何区分？](#FB-09-CO-A-907)

**参考资源**：
- [Refactoring Guru - Proxy](https://refactoringguru.cn/design-patterns/proxy)
- [MDN - Map](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map)

**口头回答版**：
> 思路是写一个高阶函数包住原请求：签名不变对调用方透明，内部用 Map 做缓存。三个关键点：缓存键由入参序列化生成，防止不同参数串数据；加 TTL 过期，且失败结果不写缓存；用在途 Promise 表做并发去重，相同 key 的并发请求共享一个 Promise，避免缓存击穿。内存上还可以加 maxSize 配 LRU 淘汰。

---

<a id="FB-09-CA-B-910"></a>
### FB-09-CA-B-910：分析下面 Proxy 代码的输出结果。

**题型**：代码分析
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：代理模式、ES6 Proxy、拦截器、代码分析
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
阅读以下代码，写出每一行的输出结果，并解释原因。

```js
const target = { a: 1, b: 2 };
const p = new Proxy(target, {
  get(t, key) {
    console.log('get', key);
    return key in t ? t[key] * 10 : undefined;
  },
  set(t, key, val) {
    console.log('set', key, val);
    t[key] = val * 2;
    return true;
  }
});

console.log(p.a);   // 第 1 处输出
console.log(p.c);   // 第 2 处输出
p.b = 5;            // 第 3 处输出
console.log(target.b); // 第 4 处输出
```

**参考答案**：

输出依次为：

```text
get a
10         // 即 console.log(p.a) 输出 10
get c
undefined
set b 5
10         // target.b 输出 10
```

逐行分析：

1. `p.a`：触发 `get` 陷阱，先打印 `get a`；`'a' in t` 为真，返回 `1 * 10 = 10`。
2. `p.c`：触发 `get`，打印 `get c`；`target` 上没有 `c`，返回 `undefined`。
3. `p.b = 5`：触发 `set` 陷阱，打印 `set b 5`；实际写入 `t.b = 5 * 2 = 10`，并 `return true` 表示赋值成功。
4. `target.b`：**代理的写操作落在了原对象上**，直接读 `target.b` 得到 `10`——说明 Proxy 不是副本，而是套在原对象外的拦截层。

补充两个关键认知：

- `set` 陷阱必须返回 truthy 值表示赋值成功；在严格模式（ES Module 默认）下返回 falsy 会抛 `TypeError`。
- 对代理的所有读写都会经过陷阱，但直接操作 `target` 不经过——代理不"保护"原对象本身。

**评分维度**：
- 输出正确（45%）：四处输出及陷阱日志顺序全部正确
- 机制理解（35%）：是否理解 get/set 拦截、代理作用于原对象而非副本
- 陷阱约定（20%）：是否知道 `set` 需返回 truthy，否则严格模式抛错

**常见错误**：
- 认为 `p.b = 5` 后 `target.b` 仍是 2，误以为代理是原对象的拷贝
- 漏掉 `get c` 的日志输出，不知道读取不存在的属性同样会触发 get 陷阱

**延伸追问**：
- 如果候选人答对了，可追问：如果 `set` 里忘了 `return true`，在 ES Module 中会发生什么？
- 如果候选人答错了，可引导：`new Proxy(target, ...)` 创建的是新对象还是 `target` 的包装？改代理会影响 `target` 吗？

**相关题目**：
- [FB-09-CO-B-007 什么是代理模式？举一个前端应用场景。](#FB-09-CO-B-007)
- [FB-09-CD-P-002 用 Proxy 实现一个简易的响应式系统。](#FB-09-CD-P-002)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)

**口头回答版**：
> 输出是 `get a`、10、`get c`、undefined、`set b 5`、10。核心理解两点：一是读写代理对象都会触发对应陷阱，读不存在的属性也会触发 get；二是代理不是副本，陷阱里对 t 的写入落在原对象上，所以 target.b 变成 10。另外 set 陷阱要返回 truthy，否则严格模式下赋值会抛 TypeError。

---

<a id="FB-09-CO-B-911"></a>
### FB-09-CO-B-911：什么是中介者模式？它如何解决多对象之间的网状依赖？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：中介者模式、行为型模式、解耦、对象通信
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释中介者模式（Mediator Pattern）的核心思想：多个对象两两直接交互时会形成网状依赖，中介者模式如何改善这种结构？请举一个前端例子。

**参考答案**：

中介者模式引入一个**中介对象**，让原本互相直接引用的多个同事对象（Colleague）不再直接通信，而是各自只与中介者对话，由中介者集中协调交互逻辑。对象间的依赖关系从"网状"（N×N）变成"星型"（N×1）。

经典类比：机场塔台——飞机之间不互相通话协调起降，全部听塔台调度。

前端典型场景：**表单联动**。一个复杂表单里，"是否开票"勾选框影响发票类型、税号、发票抬头三个字段的显隐和校验规则；如果让每个字段互相监听，组件间会缠成一团。用中介者：

```js
class FormMediator {
  constructor() { this.fields = {}; }
  register(name, field) {
    this.fields[name] = field;
    field.mediator = this;
  }
  notify(name, value) {
    // 集中编排联动规则
    if (name === 'needInvoice') {
      const show = value === true;
      ['invoiceType', 'taxNo', 'invoiceTitle'].forEach(k => {
        this.fields[k].setVisible(show);
        this.fields[k].setRequired(show);
      });
    }
  }
}
```

收益：每个字段组件只需 `this.mediator.notify('needInvoice', checked)`，不需要知道谁受影响；新增联动规则只改中介者一处。

代价与边界：中介者集中了所有交互逻辑，联动规则多了之后中介者本身会膨胀成"上帝对象"，需要按业务域拆分中介者。发布订阅/EventBus 本质上也是一种广义的中介者。

**评分维度**：
- 概念准确性（40%）：是否说清"网状依赖 → 星型依赖、交互逻辑集中到中介者"
- 举例恰当性（35%）：表单联动、聊天室、塔台调度等例子是否贴切
- 代价认知（25%）：是否提到中介者自身可能膨胀的风险

**常见错误**：
- 把中介者和观察者/发布订阅完全混为一谈，说不出"中介者集中编排双向交互逻辑，而发布订阅只负责消息转发"的差别
- 认为引入中介者后同事对象"完全解耦"，忽略了所有对象仍然依赖中介者这一集中点

**延伸追问**：
- 如果候选人答对了，可追问：中介者模式和发布订阅模式有什么异同？
- 如果候选人答错了，可引导：表单里 5 个字段两两联动，要维护多少条交互链路？引入中介者后变成多少条？

**相关题目**：
- [FB-09-CO-B-003 观察者模式与发布订阅模式有什么区别？](#FB-09-CO-B-003)
- [FB-09-CO-B-924 什么是上帝对象/上帝组件反模式？如何拆分？](#FB-09-CO-B-924)

**参考资源**：
- [Refactoring Guru - Mediator](https://refactoringguru.cn/design-patterns/mediator)

**口头回答版**：
> 中介者模式引入一个中介对象，把多个对象之间的网状两两依赖收拢成星型结构，大家只跟中介者通信，由中介者集中编排交互逻辑，就像机场塔台调度飞机。前端典型场景是复杂表单联动：勾选"开票"影响多个字段的显隐和校验，规则全放中介者里，字段之间互不认识。代价是规则多了中介者本身会膨胀，需要按业务域拆分。

---

<a id="FB-09-CO-A-912"></a>
### FB-09-CO-A-912：解释器模式在前端有哪些真实应用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：解释器模式、行为型模式、DSL、AST、模板引擎
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
解释器模式（Interpreter Pattern）是 GoF 中较少被直接提起的模式。请说明它的核心思想，并列举前端领域中体现这一思想的真实应用。

**参考答案**：

解释器模式的核心思想：**为一种"语言"定义文法表示，并定义一个解释器来解释这种语言中的句子**。典型结构是把每条文法规则映射成一个表达式类（终结符/非终结符表达式），组合成抽象语法树（AST）后递归求值。

前端真实应用（多为这一思想的体现，未必是教科书式类结构）：

1. **模板引擎**：`&#123;&#123; user.name &#125;&#125;`、`v-if="a && b"` 这类模板表达式，先被解析成 AST，再求值渲染——Vue/Angular 的模板编译器本质上就是解释器（更准确说是"编译 + 解释"）。
2. **低代码/规则引擎的表达式求值**：运营配置的 `price > 100 && user.vip` 这类规则串，被解析后按文法递归求值。
3. **查询/搜索 DSL**：如 Elasticsearch 查询语法、Lucene 语法的解析器。
4. **Babel / ESLint**：把源码解析成 AST 后遍历、转换，是解释器思想的规模化应用（配合访问者模式做节点处理）。

使用边界：解释器模式适合文法**简单且稳定**的场景。文法一复杂，表达式类会爆炸式增长，此时应直接用现成的解析器生成工具（PEG.js、ANTLR）或状态机。简单的一次性格式匹配用正则就够了，不必上解释器。

**评分维度**：
- 概念准确性（35%）：是否说清"定义文法 + 解释句子"、终结符/非终结符表达式与 AST 的结构
- 应用举例（40%）：模板引擎、规则引擎、DSL 等至少两个真实例子，且能说清"哪里在解释"
- 边界判断（25%）：是否知道该模式只适合文法简单稳定的场景，复杂文法应借助解析器工具

**常见错误**：
- 把"任何字符串解析"都叫解释器模式，说不出文法规则与表达式对象的对应结构
- 认为业务开发应该手写解释器处理复杂文法，不了解 PEG.js/ANTLR 等生成工具的存在

**延伸追问**：
- 如果候选人答对了，可追问：解释器模式和访问者模式经常一起出现，它们各自负责什么？
- 如果候选人答错了，可引导：Vue 模板里的 `v-if="a && b"` 从字符串到最终控制渲染，中间经历了什么？

**相关题目**：
- [FB-09-CO-A-012 访问者模式解决了什么问题？](#FB-09-CO-A-012)
- [FB-09-CO-A-011 模板方法模式是什么？](#FB-09-CO-A-011)

**参考资源**：
- [Refactoring Guru - Interpreter](https://refactoringguru.cn/design-patterns/interpreter)
- [Vue 模板编译相关源码](https://github.com/vuejs/core/tree/main/packages/compiler-core)

**口头回答版**：
> 解释器模式是为一种语言定义文法表示，每条文法规则对应一个表达式类，组合成 AST 后递归求值。前端的真实应用有：模板引擎把 `&#123;&#123; &#125;&#125;` 和指令解析成 AST 再渲染、低代码平台的规则表达式求值、搜索 DSL 解析，Babel 解析源码也是这个思路的规模化应用。边界是只适合文法简单稳定的场景，复杂文法该用 PEG.js、ANTLR 这类解析器生成工具。

---

<a id="FB-09-CA-B-913"></a>
### FB-09-CA-B-913：指出下面代码的内存泄漏问题并修复。

**题型**：代码分析
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：观察者模式、内存泄漏、事件订阅、闭包
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
阅读以下代码。`mountPanel` 在每次路由进入页面时都会被调用，路由离开时没有任何额外处理。请指出其中存在的问题，并给出修复方案。

```js
class DataStore {
  constructor() { this.listeners = []; }
  onChange(fn) { this.listeners.push(fn); }
  emit(data) { this.listeners.forEach(fn => fn(data)); }
}
const store = new DataStore();

function mountPanel() {
  const panel = { bigData: new Array(1e6).fill(0) };
  store.onChange(() => {
    console.log('panel 收到更新', panel.bigData.length);
  });
  return panel;
}
```

**参考答案**：

存在两个问题，根源相同：

1. **内存泄漏**：`store` 是全局长生命周期对象，`onChange` 注册的回调通过闭包捕获了 `panel`（及其 100 万元素的 `bigData`）。路由离开后 `panel` 本应被回收，但 `store.listeners` 一直持有回调 → 回调持有 `panel`，每次进页面泄漏一份。
2. **重复执行**：多次进入页面会注册多个回调，一次 `emit` 触发 N 次日志，且旧回调操作的是已卸载页面的数据（在真实场景中还伴随操作已卸载 DOM 的报错）。

修复的核心是**提供注销机制，并在卸载时成对调用**：

```js
class DataStore {
  constructor() { this.listeners = new Set(); }
  onChange(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn); // 返回 off 函数
  }
  emit(data) { this.listeners.forEach(fn => fn(data)); }
}

function mountPanel() {
  const panel = { bigData: new Array(1e6).fill(0) };
  const off = store.onChange(() => {
    console.log('panel 收到更新', panel.bigData.length);
  });
  return { panel, dispose: off }; // 路由离开时调用 dispose()
}
```

工程实践中的等价手段：EventEmitter 的 `off/removeListener`；DOM 事件的 `AbortController`（`signal` 传入 `addEventListener`，卸载时 `abort()` 一次注销一批）；框架生命周期里成对书写 subscribe/unsubscribe（React `useEffect` 的清理函数、Vue `onUnmounted`）。判断口诀：**谁注册，谁注销；注册和注销要成对出现在同一处代码里**。

**评分维度**：
- 问题定位（40%）：能否指出"长生命周期对象持有回调 → 闭包捕获大对象 → 泄漏 + 重复执行"这条因果链
- 修复正确性（40%）：返回 off 函数/Set 存储/卸载时注销等方案正确可用
- 工程迁移（20%）：能否联想到 AbortController、useEffect 清理函数等成对注销实践

**常见错误**：
- 只说"有内存泄漏"但归因为"数组太大"，没指出是 store 对回调的持有阻断了 GC
- 修复时只暴露全局 `off()` 一次性清空所有监听，把其他页面/组件正常注册的监听也误删

**延伸追问**：
- 如果候选人答对了，可追问：WeakRef 能不能用于解决这个问题？它和显式注销各自的适用场景是什么？
- 如果候选人答错了，可引导：路由离开后，`panel` 变量已经不在任何函数栈里了，为什么它占的内存还是释放不掉？

**相关题目**：
- [FB-09-CO-B-003 观察者模式与发布订阅模式有什么区别？](#FB-09-CO-B-003)
- [FB-09-CD-A-002 手写一个发布订阅事件总线（EventBus）。](#FB-09-CD-A-002)
- [FB-09-SC-B-923 项目里 EventBus 被滥用，如何治理？](#FB-09-SC-B-923)

**参考资源**：
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 问题是全局 store 一直持有注册的回调，回调闭包捕获了 panel 和大数组，路由离开后也无法回收，而且多次进页面会重复注册导致 emit 执行多次。修复关键是提供注销机制并成对调用：onChange 返回 off 函数，卸载时调用。工程上等价做法有 EventEmitter 的 off、AbortController 批量注销、useEffect 清理函数。口诀是谁注册谁注销。

---

<a id="FB-09-CA-A-914"></a>
### FB-09-CA-A-914：分析下面生成器代码的输出，并解释迭代器协议的工作过程。

**题型**：代码分析
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：迭代器模式、生成器、迭代协议、惰性求值
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
阅读以下代码，写出每一步的输出和返回值，并解释生成器与迭代器协议（Iterator Protocol）的关系。

```js
function* gen() {
  console.log('start');
  const a = yield 1;
  console.log('a =', a);
  const b = yield a + 1;
  console.log('b =', b);
  return a + b;
}

const it = gen();
console.log('X', it.next().value);
console.log('Y', it.next(10).value);
console.log('Z', it.next(20));
```

**参考答案**：

输出：

```text
start
X 1
a = 10
Y 11
b = 20
Z { value: 30, done: true }
```

逐行分析：

1. `const it = gen()`：**此时函数体一行都不会执行**——调用生成器函数只返回一个迭代器，执行是惰性的。这是最常错的点。
2. 第一次 `it.next()`：从头执行到第一个 `yield 1`，先打印 `start`，产出 `1`，函数暂停在 `const a = yield 1` 的赋值完成之前（`a` 还没被赋值）。
3. `it.next(10)`：传入的 `10` 成为上一个 `yield` 表达式的值，于是 `a = 10`，打印 `a = 10`，继续执行到 `yield a + 1`，产出 `11`。
4. `it.next(20)`：`b = 20`，打印 `b = 20`，执行到 `return a + b` 即 `return 30`，迭代结束，返回 `{ value: 30, done: true }`。注意最后一行打印的是整个迭代结果对象，不是单纯的 `30`。

生成器与迭代器协议的关系：生成器函数返回的对象同时实现了**迭代器协议**（有 `next()` 方法，返回 `{ value, done }`）和**可迭代协议**（有 `[Symbol.iterator]()` 返回自身），所以生成器可以直接被 `for...of`、展开运算符消费。它把"手写迭代器要维护内部游标状态"的样板代码变成了用 `yield` 声明暂停点，状态由引擎自动保存。此外 `yield` 是**双向通道**：向外产出值，向内接收 `next(v)` 传入的值——这是它支撑协程/异步流程控制（如 redux-saga）的基础。

**评分维度**：
- 输出正确（45%）：三段输出及最终的迭代结果对象完全正确
- 惰性执行认知（25%）：是否知道 `gen()` 调用本身不执行函数体
- 协议理解（30%）：能否说清迭代器协议/可迭代协议，以及 `yield` 双向传值

**常见错误**：
- 认为 `const it = gen()` 就会打印 `start`，不理解生成器的惰性执行
- 混淆 `next(v)` 参数的去向：它是**上一个** `yield` 表达式的返回值，而不是"传给下一个 yield"

**延伸追问**：
- 如果候选人答对了，可追问：`for...of` 消费生成器时，`return 30` 这个值会被拿到吗？为什么？
- 如果候选人答错了，可引导：`yield 1` 作为一个"表达式"，它的值是从哪里来的？

**相关题目**：
- [FB-09-CD-A-004 手写一个迭代器模式，实现自定义集合遍历。](#FB-09-CD-A-004)

**参考资源**：
- [MDN - function*](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function*)
- [MDN - 迭代协议](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Iteration_protocols)

**口头回答版**：
> 输出是 start、X 1、a = 10、Y 11、b = 20、Z { value: 30, done: true }。关键点：调用 gen() 不执行函数体，第一次 next 才跑到第一个 yield；next(10) 传入的值是上一个 yield 表达式的结果，所以 a 等于 10。生成器返回的对象同时实现了迭代器协议和可迭代协议，把手动维护游标的样板代码变成了 yield 暂停点，而且 yield 双向传值，这是 redux-saga 这类协程方案的基础。

---

<a id="FB-09-SC-A-915"></a>
### FB-09-SC-A-915：用状态模式管理视频播放器的状态流转。

**题型**：场景设计
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：状态模式、有限状态机、行为型模式、状态管理
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
视频播放器有"未加载 / 缓冲中 / 播放中 / 已暂停 / 已结束"五种状态，同一个"点击播放按钮"在不同状态下行为完全不同（未加载时先加载、缓冲时忽略、暂停时续播、结束时要从头播放）。当前代码用大量 `if (state === ...)` 分支，新增状态（如"试看结束锁付费"）要改动多处。请用状态模式重构，说明设计思路。

**参考答案**：

状态模式把**每个状态封装成对象**，上下文（播放器）持有当前状态对象，把所有依赖状态的行为**委托给当前状态对象处理**；状态对象内部决定行为以及是否切换上下文到下一个状态。新增状态 = 新增一个状态类，不用改已有代码，符合开闭原则。

```js
class Player { // 上下文
  constructor() {
    this.state = new IdleState(this); // 初始状态
  }
  setState(state) { this.state = state; }
  clickPlay() { this.state.handlePlay(); } // 委托给当前状态
  load() { /* 真实加载逻辑 */ }
  play() { /* 真实播放逻辑 */ }
}

class IdleState {
  constructor(player) { this.player = player; }
  handlePlay() {
    this.player.load();
    this.player.setState(new BufferingState(this.player));
  }
}
class BufferingState {
  constructor(player) { this.player = player; }
  handlePlay() { /* 缓冲中忽略点击 */ }
  onLoaded() {
    this.player.play();
    this.player.setState(new PlayingState(this.player));
  }
}
class PlayingState {
  constructor(player) { this.player = player; }
  handlePlay() { this.player.setState(new PausedState(this.player)); }
}
class PausedState {
  constructor(player) { this.player = player; }
  handlePlay() {
    this.player.play();
    this.player.setState(new PlayingState(this.player));
  }
}
```

设计要点：

1. 上下文只负责转发和 `setState`，业务分支消失，每个状态的行为内聚在自己的类里。
2. 状态流转规则（哪个状态能去哪个状态）显式写在状态类中，**状态迁移表一目了然**，非法迁移（如"已结束"直接进"播放中"）天然不存在对应方法。
3. 与状态机的关系：状态模式是状态机的一种面向对象实现；状态更多、流转更复杂时可引入 XState 这类显式状态机库，用配置声明迁移图并获得可视化能力。
4. 状态无关的数据（音量、清晰度）应留在上下文里，不要塞进状态对象，否则切换状态时数据会丢。

**评分维度**：
- 模式结构（40%）：上下文委托、状态类封装行为与迁移的结构是否正确
- 可扩展性论证（25%）：能否说明新增状态为何不用改旧代码（开闭原则）
- 工程细节（20%）：状态无关数据归属、非法流转防护是否考虑
- 与状态机的边界（15%）：是否知道复杂场景该用显式状态机库

**常见错误**：
- 在上下文里仍保留 `if (state === 'playing')` 判断，状态类只存名字不存行为，等于没重构
- 把音量、清晰度等与状态无关的数据放进状态对象，切换状态时数据丢失或需要手工搬运

**延伸追问**：
- 如果候选人答对了，可追问：状态模式和策略模式结构几乎一样，怎么区分？
- 如果候选人答错了，可引导：新增"试看结束锁付费"状态时，你现在的 if-else 版本要改几个地方？状态模式版本要改几个？

**相关题目**：
- [FB-09-CO-P-007 状态模式与状态机有什么区别？](#FB-09-CO-P-007)
- [FB-09-CO-B-004 策略模式主要解决什么问题？](#FB-09-CO-B-004)
- [FB-09-SC-A-002 用职责链模式实现一个审批流](#FB-09-SC-A-002)

**参考资源**：
- [Refactoring Guru - State](https://refactoringguru.cn/design-patterns/state)
- [XState 官方文档](https://xstate.js.org/docs/)

**口头回答版**：
> 状态模式把每种状态封装成对象，播放器上下文持有当前状态并把行为委托给它，状态类内部决定做什么以及切到哪个状态。这样点击播放的分支逻辑从一堆 if-else 变成各状态类里内聚的方法，新增状态只加一个类不改旧代码。注意状态无关的数据（音量、清晰度）要留在上下文里；状态更多、迁移更复杂时建议直接用 XState 这类显式状态机库。

---

<a id="FB-09-CO-B-916"></a>
### FB-09-CO-B-916：MVVM 中 ViewModel 的职责是什么？双向绑定有什么利与弊？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：MVVM、ViewModel、双向绑定、架构模式
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
MVVM 架构中 ViewModel 承担什么职责？它依赖的双向绑定机制给开发带来了什么便利，又有哪些代价？

**参考答案**：

MVVM 分为三层：Model（数据与业务逻辑）、View（界面）、**ViewModel（连接两者的桥梁）**。ViewModel 的职责：

1. **暴露视图状态**：把 Model 加工成 View 可直接消费的数据形态（如把原始时间戳格式化成显示文本）。
2. **接收视图指令**：把 View 的交互事件转成对 Model 的操作（如提交表单）。
3. **维护同步**：通过数据绑定机制让 View 与 ViewModel 自动保持一致，开发者不再手动操作 DOM——这是它与 MVC 控制器最大的区别。

Vue 是最典型的体现：`data`/`ref` 是 ViewModel 状态，模板是 View，响应式系统 + `v-model` 完成双向同步。

双向绑定的利：

- 表单类场景开发效率极高，省去手动取值/赋值样板代码。
- 视图与状态天然一致，杜绝"改了数据忘了改 DOM"这类 bug。

双向绑定的弊：

- **数据来源难追踪**：视图可以直接改数据，大型应用中一处数据变化可能来自多个入口，调试时链路不清晰。
- **隐式依赖**：模板表达式里隐式依赖了很多状态，重构时难以评估影响面。
- 滥用 `v-model` 层层穿透会让父子组件状态纠缠，破坏组件边界。

实践建议：简单表单用双向绑定提效；跨层级、多入口的共享状态交给单向数据流（store）管理，双向绑定只留在叶子控件内。

**评分维度**：
- ViewModel 职责（40%）：能否说清状态加工、指令转发、同步维护三项职责
- 利弊分析（40%）：双向绑定的效率收益与可追踪性、隐式依赖代价
- 框架映射（20%）：能否对应到 Vue 的响应式 + v-model 机制

**常见错误**：
- 认为 `v-model` 是"数据真的双向流动"，不知道它只是 `:value` + `@input` 的语法糖，数据流仍然是单向的（父传子、子通过事件通知父）
- 把 ViewModel 说成"替代 Controller 的胖逻辑层"，把所有业务逻辑堆进组件的 setup 里

**延伸追问**：
- 如果候选人答对了，可追问：既然 Vue 支持双向绑定，为什么大型应用还要引入 Pinia 做单向数据流？
- 如果候选人答错了，可引导：Vue 里子组件用 `v-model` 改了值，父组件的数据是怎么更新的？中间经过了谁？

**相关题目**：
- [FB-09-CO-B-006 MVC、MVP、MVVM 三者有什么区别？](#FB-09-CO-B-006)
- [FB-09-CO-A-917 Flux 单向数据流相比 MVVM 解决了什么问题？](#FB-09-CO-A-917)

**参考资源**：
- [Vue 官方文档 - 组件 v-model](https://cn.vuejs.org/guide/components/v-model.html)
- [微软文档 - MVVM 模式](https://learn.microsoft.com/zh-cn/dotnet/architecture/maui/mvvm)

**口头回答版**：
> ViewModel 是 View 和 Model 之间的桥梁：把 Model 加工成视图可用的状态、接收视图指令转给 Model、通过数据绑定自动保持同步，省去手动操作 DOM。双向绑定让表单开发极快、视图状态天然一致，但代价是数据来源难追踪、模板隐式依赖多。注意 v-model 只是 value 加 input 事件的语法糖，数据流本质仍是单向的。实践上双向绑定留在叶子控件，共享状态交给单向数据流。

---

<a id="FB-09-CO-A-917"></a>
### FB-09-CO-A-917：Flux 单向数据流相比 MVVM 解决了什么问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：Flux、单向数据流、Redux、MVVM、状态管理
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
Facebook 提出 Flux 架构时声称 MVC/MVVM 在大型应用里"失控"。单向数据流到底解决了什么问题？代价是什么？

**参考答案**：

背景问题：在双向绑定盛行的 MV* 应用里，任何视图都能直接改任何数据，数据变化又触发其他视图更新，形成**级联更新**。应用大了之后，一次点击可能引发多米诺式的数据变更链，没人能预判"改这个值最终会影响什么"，调试时要在视图和模型之间来回跳跃。

Flux 的核心约束：**数据只沿一个方向流动**——

```text
Action（发生了什么） → Dispatcher（分发） → Store（集中变更状态） → View（重新渲染） → 用户交互产生新 Action
```

带来的收益：

1. **可预测**：状态只能在 Store 里、响应 Action 变更，任何状态变化都能定位到唯一的 Action 入口。
2. **可追踪**：Action 是带类型的普通对象，可以记录、回放（Redux DevTools 的时间旅行调试即来源于此）。
3. **易推理**：视图是状态的纯函数，给定同样的状态渲染结果必然相同。

代价：

- 样板代码增多：改一个值要定义 action type、action creator、reducer，小项目显得笨重。
- 间接性提高：简单交互也要绕一圈 store，初学曲线更陡。

演进脉络：Flux 是架构思想而非具体库；Redux 用单一 store + 纯函数 reducer 把它简化；MobX 走另一条路（响应式 + 可观察）；Pinia/Zustand 则保留单向数据流但砍掉大部分样板。值得强调的是：**单向数据流不等于不能用 v-model**——v-model 只是输入语法糖，只要状态变更仍收敛到唯一入口，数据流就是单向的。

**评分维度**：
- 问题诊断（35%）：能否说清级联更新、数据来源不可追踪是 Flux 要解决的痛点
- 流程准确性（35%）：Action → Dispatcher → Store → View 的闭环是否说对
- 代价与演进（30%）：样板代码代价、Redux/Pinia 等演进脉络是否了解

**常见错误**：
- 认为单向数据流禁止使用 `v-model` 这类双向绑定语法，把"语法糖"和"数据流架构"混为一谈
- 把 Flux 当成一个具体框架，说不出它是架构思想、Redux 才是其最流行的实现

**延伸追问**：
- 如果候选人答对了，可追问：Redux 相对原始 Flux 做了哪些简化？为什么单一 store 是可预测性的关键？
- 如果候选人答错了，可引导：如果一个 bug 是"数据不知被谁改了"，单向数据流怎么帮你定位？

**相关题目**：
- [FB-09-CO-B-006 MVC、MVP、MVVM 三者有什么区别？](#FB-09-CO-B-006)
- [FB-09-CO-B-916 MVVM 中 ViewModel 的职责是什么？双向绑定有什么利与弊？](#FB-09-CO-B-916)

**参考资源**：
- [Flux 官方文档](https://facebookarchive.github.io/flux/docs/in-depth-overview)
- [Redux 官方文档 - 数据流](https://cn.redux.js.org/tutorials/fundamentals/part-2-concepts-data-flow)

**口头回答版**：
> Flux 要解决的是 MVVM 级联更新失控的问题：双向绑定下任何视图都能改数据，改一处引发连锁反应，无法追踪。它的答案是强制数据单向流动：用户交互产生 Action，经 Dispatcher 分发到 Store 集中变更，View 重新渲染。换来的是可预测、可追踪、能时间旅行调试；代价是样板代码多。Redux、Pinia 都是这个思想的演进。注意单向数据流不排斥 v-model，v-model 只是语法糖。

---

<a id="FB-09-SC-A-918"></a>
### FB-09-SC-A-918：在 React 项目中如何落地 Container/Presentational 分层？

**题型**：场景设计
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：React、容器组件、展示组件、职责分离、MVC
**出现频率**：中频
**预计回答时长**：8-10 分钟

**题目描述**：
一个用户列表页面，组件里同时混杂着接口请求、加载态处理、搜索筛选逻辑和大量 JSX 渲染，难以测试也难以复用。请用 Container/Presentational（容器/展示组件）模式重新划分职责，并说明 Hooks 时代这个模式是否还有意义。

**参考答案**：

分层思路源自 MVC 思想在前端的落地：把"数据和逻辑"与"渲染"分开。

- **Container（容器/智能组件）**：负责取数、状态管理、事件处理、与 store 交互；几乎不含样式。
- **Presentational（展示/哑组件）**：只接收 props 并渲染，无请求、无全局状态依赖，最好写成纯函数组件，可快照测试。

```jsx
// 容器：只管数据与逻辑
function UserListContainer() {
  const [keyword, setKeyword] = useState('');
  const { data, loading } = useUsers(keyword);
  return <UserList users={data} loading={loading} onSearch={setKeyword} />;
}

// 展示：纯渲染，props 进、UI 出
function UserList({ users, loading, onSearch }) {
  if (loading) return <Skeleton />;
  return (
    <>
      <SearchInput onChange={onSearch} />
      <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>
    </>
  );
}
```

收益：展示组件可以脱离业务独立开发、进 Storybook、做快照测试；同一展示组件可被不同容器复用。

Hooks 时代的演变：**Dan Abramov（该模式的提出者）自己声明 Hooks 在多数场景替代了这种拆分**——逻辑可以抽进自定义 Hook（`useUsers`），组件不必再物理拆成两层。但分层思想没过时：

1. 自定义 Hook 承担"逻辑层"、组件承担"渲染层"，本质是同一职责分离，只是边界从组件间移到了组件内。
2. 当展示部分需要独立复用/测试/走设计系统时，显式的展示组件仍然有价值。

避免的极端：**教条主义拆分**——给每个只有三行 JSX 的小组件都硬配一个容器，反而制造文件碎片和 props 隧道。拆分标准应该是"渲染部分是否有独立的复用/测试价值"，而不是"每个组件都必须拆"。

**评分维度**：
- 职责划分（35%）：容器管数据逻辑、展示管纯渲染的边界是否清晰正确
- 代码示范（25%）：拆分后的组件结构是否合理，展示组件是否真正"哑"
- Hooks 时代认知（25%）：是否知道自定义 Hook 承载了逻辑层、该模式边界已内移
- 反教条意识（15%）：是否知道不该为拆而拆

**常见错误**：
- 展示组件里偷偷发起请求或读 store，"哑组件"不哑，测试仍需 mock 网络层
- 机械地把每个组件都拆成两层，产生大量只转发 props 的空壳容器，增加维护成本

**延伸追问**：
- 如果候选人答对了，可追问：自定义 Hook 和容器组件各自适合承载什么粒度的逻辑？
- 如果候选人答错了，可引导：如果设计团队想把这个列表的 UI 收进组件库，你希望它依赖接口请求吗？

**相关题目**：
- [FB-09-SC-A-921 React/Vue 逻辑复用方案如何演进与选型？](#FB-09-SC-A-921)
- [FB-09-CO-B-006 MVC、MVP、MVVM 三者有什么区别？](#FB-09-CO-B-006)

**参考资源**：
- [Dan Abramov - Presentational and Container Components](https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0)

**口头回答版**：
> 容器组件管取数、状态、交互，展示组件只接 props 纯渲染。这样展示组件可以进 Storybook、做快照测试、被不同容器复用。Hooks 时代这个模式发生了内移：逻辑抽到自定义 Hook 里，多数场景不用再物理拆两层组件，Dan Abramov 本人也这么说过。但职责分离的思想没变，展示部分有独立复用价值时仍值得拆。要避免教条主义，给三行 JSX 的小组件硬配容器只会制造碎片。

---

<a id="FB-09-CO-B-919"></a>
### FB-09-CO-B-919：React 高阶组件（HOC）体现了哪种设计模式？使用时有哪些坑？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：React、高阶组件、装饰器模式、横切关注点
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
React 的高阶组件（Higher-Order Component）是什么？它体现了哪种设计模式的思想？使用时有哪些常见注意事项？

**参考答案**：

HOC 是一个**接收组件、返回增强后新组件的函数**：

```jsx
function withAuth(Wrapped) {
  return function Enhanced(props) {
    const { isLogin } = useUser();
    if (!isLogin) return <Navigate to="/login" />;
    return <Wrapped {...props} />;
  };
}
const AdminPage = withAuth(AdminPageRaw);
```

模式归属：它主要体现**装饰器模式**——不修改原组件、保持组件接口（props 契约）不变，在外层动态附加职责（权限校验、日志、数据注入）；React 官方文档也明确说 HOC 是"组合而非继承"。由于它也拦截了对原组件的渲染时机（如不登录时直接重定向、不渲染原组件），带有一些**代理模式**控制访问的色彩。Redux 的 `connect`、React Router 曾经的 `withRouter` 都是经典 HOC。

使用的坑：

1. **不要在 render 函数内部创建 HOC**：`render() { const C = withLog(X); return <C/> }` 会导致每次渲染生成新组件类型，React 视为不同类型而**卸载重建整棵子树**，状态丢失且性能极差。
2. **静态方法/属性丢失**：包装后原组件上的静态方法不会自动带到新组件上，需要手动拷贝（如 `hoist-non-react-statics`）。
3. **ref 不穿透**：`ref` 默认指向包装组件而非被包装组件，需要 `forwardRef` 转发。
4. **props 覆盖冲突**：多层 HOC 注入同名 props 会互相覆盖，嵌套过深形成"wrapper hell"。

这些痛点（嵌套地狱、props 来源不清晰）正是 Hooks 兴起后 HOC 在新代码中逐渐减少的原因。

**评分维度**：
- 定义与代码（35%）：能否准确定义并写出正确的 HOC
- 模式归属（30%）：能否指出装饰器模式为主、保持接口、动态增强的对应关系
- 坑位认知（35%）：render 内创建 HOC、ref 不穿透、静态属性丢失至少说出两个

**常见错误**：
- 在 render 内部调用 HOC 生成组件，导致子树反复卸载重挂载，还不理解为什么输入框每敲一个字就失焦
- 认为 HOC 会修改原组件本身，说不出"纯函数包装、不侵入原组件"这一装饰器本质

**延伸追问**：
- 如果候选人答对了，可追问：HOC 和自定义 Hook 各自适合复用什么类型的逻辑？
- 如果候选人答错了，可引导：`withAuth(A)(B)` 这种调用形式，和装饰器模式里"装饰器包裹组件"的结构对应得上吗？

**相关题目**：
- [FB-09-CO-B-008 什么是装饰器模式？它有什么优势？](#FB-09-CO-B-008)
- [FB-09-CA-A-922 分析下面 HOC 代码的 props 合并结果与执行顺序](#FB-09-CA-A-922)
- [FB-09-SC-A-921 React/Vue 逻辑复用方案如何演进与选型？](#FB-09-SC-A-921)

**参考资源**：
- [React 官方文档 - 高阶组件](https://zh-hans.react.dev/reference/react/Component#alternatives)

**口头回答版**：
> HOC 是接收组件返回新组件的函数，主要体现装饰器模式：不改原组件、保持 props 接口、动态附加职责，比如权限校验、日志、connect 注入数据。坑有四个：不能在 render 里创建 HOC，否则每次渲染生成新组件类型导致子树卸载重建；静态方法丢失需要 hoist；ref 不穿透要 forwardRef；多层嵌套会形成 wrapper hell。这些痛点也是 Hooks 兴起后 HOC 减少的原因。

---

<a id="FB-09-SC-A-920"></a>
### FB-09-SC-A-920：用 Compound Components 模式设计一个 Tabs 组件。

**题型**：场景设计
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：React、Compound Components、Context、组件设计
**出现频率**：中频
**预计回答时长**：8-10 分钟

**题目描述**：
团队要做一个 Tabs 组件。配置式 API（`<Tabs items={[{label, content}]} />`）很快遇到瓶颈：有人要在标签上加徽标、有人要自定义标签栏位置、有人要懒加载面板内容。请用 Compound Components（组合组件）模式重新设计，并说明它相对配置式 API 的优势与实现要点。

**参考答案**：

Compound Components 把一个大组件拆成一组**协同工作的小组件**，通过共享的隐式状态（Context）配合，调用方以声明式嵌套自由组合：

```jsx
<Tabs defaultActive="a">
  <Tabs.List>
    <Tabs.Tab value="a">基本资料</Tabs.Tab>
    <Tabs.Tab value="b">订单 <Badge count={3} /></Tabs.Tab>
  </Tabs.List>
  <Tabs.Panel value="a">...</Tabs.Panel>
  <Tabs.Panel value="b"><LazyOrders /></Tabs.Panel>
</Tabs>
```

实现骨架（React）：

```jsx
const TabsContext = createContext(null);

function Tabs({ defaultActive, children }) {
  const [active, setActive] = useState(defaultActive);
  // useMemo 避免每次渲染产生新 value 导致全部消费者重渲染
  const value = useMemo(() => ({ active, setActive }), [active]);
  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
}

function Tab({ value, children }) {
  const { active, setActive } = useContext(TabsContext);
  return (
    <button className={active === value ? 'active' : ''} onClick={() => setActive(value)}>
      {children}
    </button>
  );
}

function Panel({ value, children }) {
  const { active } = useContext(TabsContext);
  if (active !== value) return null;
  return children;
}
Tabs.List = TabList; Tabs.Tab = Tab; Tabs.Panel = Panel;
```

相对配置式 API 的优势：

1. **布局自由**：标签栏放上面、侧面、插个徽标，都是调用方的 JSX 组合问题，不用给组件加 `tabPosition`、`tabRender` 等层层 props。
2. **关注点内聚**：每个子组件职责单一；新增能力（如 `Tabs.Extra`）只加一个子组件。
3. 这就是 HTML 原生 `<select><option>` 的模式——组合优于配置。

实现要点与坑：

- 用 Context 做父子间的隐式状态共享，而不是 `Children.map` + `cloneElement` 递归克隆——克隆方案无法处理 Tab 被包在其他元素里的情况，还会丢失 key 和 ref。
- Context 的 value 要用 `useMemo` 缓存，否则父组件每次渲染都产生新对象，所有消费者被迫重渲染。
- 配置式 API 并非一无是处：数据结构固定、无定制诉求的场景（如纯展示 Tabs）配置式更简洁，不少组件库两者都提供。

**评分维度**：
- API 设计（35%）：子组件拆分与组合用法是否合理，能否覆盖题目中的定制诉求
- 实现正确性（35%）：Context 共享状态、useMemo 缓存 value、Panel 条件渲染是否正确
- 方案对比（30%）：能否说清相对配置式的优势与配置式仍适用的场景

**常见错误**：
- 用 `React.Children.map` + `cloneElement` 递归遍历所有后代注入 props，导致嵌套在其他元素里的 Tab 失效、key 丢失
- Context value 每次渲染直接写 `{ active, setActive }` 新对象，引发整棵子树无意义重渲染

**延伸追问**：
- 如果候选人答对了，可追问：Vue 里没有 JSX 的组合习惯，等价模式是什么？（作用域插槽 + provide/inject）
- 如果候选人答错了，可引导：如果调用方把 `Tabs.Tab` 包在自己封装的 `MyTab` 里，cloneElement 方案会发生什么？

**相关题目**：
- [FB-09-CO-P-008 组合模式在前端组件树中如何应用？](#FB-09-CO-P-008)
- [FB-09-CO-B-919 React 高阶组件（HOC）体现了哪种设计模式？](#FB-09-CO-B-919)

**参考资源**：
- [patterns.dev - Compound Pattern](https://www.patterns.dev/react/compound-pattern/)
- [React 官方文档 - Context](https://zh-hans.react.dev/learn/passing-data-deeply-with-context)

**口头回答版**：
> 组合组件把 Tabs 拆成 Tabs.List、Tabs.Tab、Tabs.Panel 一班子组件，通过 Context 隐式共享激活状态，调用方用 JSX 自由嵌套组合。优势是布局自由、定制点不用变成层层 props，类似原生 select/option。实现上用 Context 而不是 cloneElement 递归克隆——克隆搞不定 Tab 被包裹的情况还丢 key；Context value 记得 useMemo，否则每次渲染全部消费者重渲染。纯展示无定制诉求的场景，配置式 API 反而更简洁。

---

<a id="FB-09-SC-A-921"></a>
### FB-09-SC-A-921：React/Vue 逻辑复用方案如何演进与选型？

**题型**：场景设计
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：逻辑复用、mixin、HOC、render props、Hooks、Composables
**出现频率**：高频
**预计回答时长**：8-10 分钟

**题目描述**：
项目里有"跟踪元素可见性并上报埋点""监听窗口尺寸""数据轮询"等多处可复用逻辑。请梳理 React/Vue 生态中逻辑复用方案的演进脉络，说明每代方案解决了什么痛点，并给出当下的选型建议。

**参考答案**：

演进脉络（每代方案都在治上一代的病）：

1. **Mixin（React.createClass / Vue2 mixin）**：把可复用逻辑合并进组件。痛点：命名冲突（多个 mixin 撞属性）、数据来源隐式（不知道某个 data 字段来自哪个 mixin）、多个 mixin 互相依赖时顺序敏感。
2. **HOC**：函数包裹组件注入 props，解决了 mixin 的隐式合并问题。痛点：嵌套地狱（`withA(withB(withC(X)))`）、props 命名冲突与来源不透明、ref 不穿透。
3. **Render props / 作用域插槽**：通过函数 children 显式传递数据，数据来源清晰、动态组合灵活。痛点：JSX 嵌套层级深时形成"回调金字塔"，且复用的仍偏向"渲染相关"逻辑。
4. **Hooks / Vue3 Composables**：把有状态的逻辑抽成普通函数（`useWindowSize`、`useIntersection`），扁平调用、无嵌套、TypeScript 类型推导友好、数据来源一目了然（返回值即来源）。

```js
// Composable / Hook：逻辑即函数
function useWindowSize() {
  const [size, setSize] = useState({ w: innerWidth, h: innerHeight });
  useEffect(() => {
    const onResize = () => setSize({ w: innerWidth, h: innerHeight });
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize);
  }, []);
  return size;
}
```

选型建议：

- 新项目默认用 Hooks/Composables 复用**纯逻辑**（监听、轮询、请求封装）。
- 需要复用**渲染结构 + 逻辑**时，用 render props / 插槽，或拆展示组件。
- Hooks 不是万能的：它不能复用"渲染输出"，也不能在类组件和 Options API 里使用；跨框架复用时把逻辑下沉为与框架无关的普通类/发布订阅服务，两端各自包薄适配层。

**评分维度**：
- 演进脉络（40%）：mixin → HOC → render props → hooks 四代方案及各自痛点是否准确
- 代码能力（25%）：能否写出一个正确的 Hook/Composable 示例
- 选型判断（35%）：能否按"逻辑 / 渲染结构 / 跨框架"三个维度给出合理选型

**常见错误**：
- 认为 Hooks 出现后 HOC 和 render props 就是"错误方案"，说不出它们在复用渲染结构时仍有价值
- 把 mixin 的问题归咎于"Vue2 的设计缺陷"，说不出命名冲突、隐式来源这些通用症结

**延伸追问**：
- 如果候选人答对了，可追问：Hooks 规则（不能条件调用）给逻辑复用带来了什么约束？为什么这个约束反而保证了复用的正确性？
- 如果候选人答错了，可引导：如果三个 mixin 都定义了 `fetchData`，组件里调到的究竟是哪一个？

**相关题目**：
- [FB-09-CO-B-919 React 高阶组件（HOC）体现了哪种设计模式？](#FB-09-CO-B-919)
- [FB-09-SC-A-918 在 React 项目中如何落地 Container/Presentational 分层？](#FB-09-SC-A-918)
- [FB-09-CO-A-004 为什么常说"组合优于继承"？](#FB-09-CO-A-004)

**参考资源**：
- [React 官方文档 - 自定义 Hook 复用逻辑](https://zh-hans.react.dev/learn/reusing-logic-with-custom-hooks)
- [Vue 官方文档 - 组合式函数](https://cn.vuejs.org/guide/reusability/composables.html)

**口头回答版**：
> 逻辑复用经历四代：mixin 直接合并但命名冲突、来源隐式；HOC 显式注入 props 但有嵌套地狱和 ref 不穿透；render props 来源清晰但 JSX 嵌套深；Hooks/Composables 把逻辑变成普通函数，扁平、类型友好、来源清晰，是当下默认选择。选型看复用什么：纯逻辑用 hooks，连渲染结构一起复用用 render props 或插槽，跨框架就把逻辑下沉成框架无关的服务层。hooks 不能复用渲染输出，这是它的边界。

---

<a id="FB-09-CA-A-922"></a>
### FB-09-CA-A-922：分析下面 HOC 代码的 props 合并结果与执行顺序。

**题型**：代码分析
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：React、高阶组件、装饰器模式、props 优先级
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
阅读以下 React 代码，回答两个问题：（1）两种用法下 `Button` 收到的 `type` 和 `size` 分别是什么？（2）组件 `C` 渲染时 console 的输出顺序是什么？

```jsx
function withDefaults(defaultProps) {
  return function (Wrapped) {
    return function Enhanced(props) {
      return <Wrapped {...defaultProps} {...props} />;
    };
  };
}
function withLog(name) {
  return (Wrapped) => (props) => {
    console.log('render', name);
    return <Wrapped {...props} />;
  };
}

const Button = (p) => `${p.type}-${p.size}`;
const PrimaryButton = withDefaults({ type: 'primary', size: 'md' })(Button);

// 用法 1：<PrimaryButton />
// 用法 2：<PrimaryButton type="link" />

const C = withLog('A')(withLog('B')(Button));
// 渲染 <C type="primary" size="md" />
```

**参考答案**：

问题（1）：

- 用法 1：`type` 为 `'primary'`，`size` 为 `'md'`，渲染结果 `'primary-md'`。
- 用法 2：`type` 为 `'link'`，`size` 为 `'md'`，渲染结果 `'link-md'`。

原因：JSX 展开属性**后写的覆盖先写的**。`{...defaultProps} {...props}` 中调用方传入的 `props` 在后，所以外部传入的 `type="link"` 覆盖默认值 `'primary'`，而未传入的 `size` 保留默认 `'md'`。这是 HOC 注入 props 的通用约定：**外层调用方的显式传参优先级最高，HOC 注入的值作为兜底**。

问题（2）：

```text
render A
render B
```

原因：`withLog('B')(Button)` 先执行，产生内层包装组件；`withLog('A')` 再包一层，得到结构 `A(B(Button))`。渲染时从**最外层组件开始**：A 的函数体先执行（打印 `render A`），返回的元素渲染 B（打印 `render B`），最后渲染 Button。即**组合时内层先创建，渲染时外层先执行**——这与装饰器叠加的求值顺序规律一致。

**评分维度**：
- 合并结果（40%）：两种用法的 type/size 结果正确，并说出"后展开覆盖先展开"
- 执行顺序（35%）：输出 `render A` → `render B`，并解释"组合内层先建、渲染外层先行"
- 约定认知（25%）：是否理解 HOC 注入 props 作为兜底、外部显式传参优先的通用约定

**常见错误**：
- 认为 `defaultProps` 会覆盖外部传入的 props，把展开顺序的优先级搞反
- 认为渲染时内层 HOC 先执行（输出 render B 在前），混淆"创建顺序"与"渲染顺序"

**延伸追问**：
- 如果候选人答对了，可追问：如果想让默认值不能被外部覆盖（强制锁定 type），展开顺序该怎么调整？这样做通常合理吗？
- 如果候选人答错了，可引导：`withLog('A')(withLog('B')(Button))` 展开成 JSX 嵌套后长什么样？React 渲染是从父到子还是从子到父？

**相关题目**：
- [FB-09-CO-B-919 React 高阶组件（HOC）体现了哪种设计模式？](#FB-09-CO-B-919)
- [FB-09-CA-A-908 分析下面 TypeScript 装饰器代码的输出顺序](#FB-09-CA-A-908)

**参考资源**：
- [React 官方文档 - JSX 展开属性](https://zh-hans.react.dev/learn/passing-props-to-a-component#forwarding-props-with-the-jsx-spread-syntax)

**口头回答版**：
> 用法 1 渲染 primary-md，用法 2 渲染 link-md，因为 JSX 展开属性后写的覆盖先写的，调用方显式传入的 props 优先级最高，HOC 注入的只是兜底。第二问输出 render A 再 render B：组合时 withLog('B') 先执行创建内层组件，但渲染时从外层开始，A 的函数体先跑。规律就是"组合内层先建、渲染外层先行"，和装饰器叠加的求值顺序一致。

---

<a id="FB-09-SC-B-923"></a>
### FB-09-SC-B-923：项目里全局事件总线（EventBus）被滥用，如何治理？

**题型**：场景设计
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：反模式、EventBus、事件总线、组件通信
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
接手一个项目，发现全局 EventBus 上有 200 多个事件名，组件间大量用 `bus.emit/on` 通信：数据流向完全无法从代码结构看出，改一个事件名全局搜不到引用（字符串拼接事件名），卸载组件忘了 `off` 导致重复执行。请给出治理方案。

**参考答案**：

先定性：EventBus 本身不是坏模式，**滥用**才是反模式——它绕过了组件层级和类型系统，把显式的数据流变成"隔空通信"，破坏了可追踪性。

治理分四步：

1. **划定合法使用范围**：EventBus 只用于真正跨模块、跨层级的低耦合通知（如"登录态失效，全应用跳转登录页"）。父子通信用 props/emit，跨层级共享状态用 store 或 provide/inject——先把**误用的场景迁回正规渠道**，通常能砍掉大半事件。
2. **事件名收敛与类型化**：事件名集中定义为常量/枚举，用 TypeScript 给 EventBus 加类型映射，发错事件名、传错载荷直接编译报错：

```ts
type Events = {
  'user:logout': void;
  'cart:changed': { count: number };
};
// emit('user:logout') 之外的调用无法通过编译
```

3. **生命周期托管**：封装带自动注销的订阅 API（如 Vue 的 `useEventBus` 在 `onUnmounted` 时自动 off；React 在 `useEffect` 返回清理函数），从机制上消灭"忘 off"。
4. **防新增**：把存量事件登记造册，lint 规则或 Code Review 检查清单禁止新增未登记的事件名，让总量只减不增。

预期效果：事件数量收敛到个位数、每个事件有明确的生产者/消费者文档、无泄漏。

**评分维度**：
- 问题定性（25%）：能否说清滥用破坏了数据流可追踪性与类型安全
- 渠道归位（30%）：是否提出把误用场景迁回 props/emit、store、provide/inject
- 机制建设（30%）：事件名类型化、自动注销、防新增流程至少覆盖两项
- 落地节奏（15%）：是否考虑存量收敛而非一刀切

**常见错误**：
- 激进地把 EventBus 整个删掉，跨模块通知改回后被迫引入更深的 prop drilling 或全局 store 污染
- 只做事件名常量化就宣布治理完成，泄漏问题（未注销）和新增失控制度都没解决

**延伸追问**：
- 如果候选人答对了，可追问：哪些场景你认为 EventBus 是合理甚至必要的？
- 如果候选人答错了，可引导：如果不用 EventBus，"登录失效后通知全应用所有模块清理本地状态"你会怎么实现？

**相关题目**：
- [FB-09-CD-A-002 手写一个发布订阅事件总线（EventBus）。](#FB-09-CD-A-002)
- [FB-09-CA-B-913 指出下面代码的内存泄漏问题并修复](#FB-09-CA-B-913)
- [FB-09-CO-P-003 前端开发中有哪些常见的设计反模式？](#FB-09-CO-P-003)

**参考资源**：
- [Vue 官方文档 - 事件总线相关讨论（provide/inject）](https://cn.vuejs.org/guide/components/provide-inject.html)

**口头回答版**：
> EventBus 本身不坏，滥用才坏——它绕过组件层级和类型系统，让数据流变成隔空通信。治理四步：一是划范围，只留真正跨模块的通知，误用的迁回 props/emit、store；二是事件名集中定义并用 TS 类型映射，发错名字编译报错；三是封装自动注销的订阅 API，从机制上消灭忘 off；四是存量登记、新增走评审，总量只减不增。切忌一刀切全删，跨模块通知还得有出路。

---

<a id="FB-09-CO-B-924"></a>
### FB-09-CO-B-924：什么是上帝对象/上帝组件反模式？如何拆分？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：反模式、上帝对象、单一职责、组件拆分
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是"上帝对象/上帝组件"（God Object）反模式？它有哪些典型症状？拿到一个 2000 行的页面组件，你的拆分思路是什么？

**参考答案**：

上帝对象指一个类/组件**包揽了太多职责**：知道太多、做得太多，系统中大量逻辑都要经过它。它违反单一职责原则，是"低内聚"的极端形态。

典型症状（前端组件版）：

- 单文件上千行，state 几十个，props 一长串。
- 一个组件同时负责取数、权限判断、表单校验、埋点上报、多种 UI 区块渲染。
- 改任何小需求都要动这个文件，多人协作冲突不断；无法单独测试其中任何一块。

拆分思路（按职责而非按行数切）：

1. **逻辑抽离**：数据获取、校验规则、埋点逻辑抽成自定义 Hook / 独立函数（它们可以单独单测）。
2. **UI 分区**：按视觉区块拆展示子组件，每个子组件只接收自己需要的 props。
3. **状态归位**：只有子组件自己用的状态下放到子组件；跨区块共享的状态才留在父级或进 store，避免"所有状态都堆在顶层"。
4. 参考容器/展示组件分层思想，让"数据逻辑层"与"渲染层"各司其职。

要避免的极端：**碎片化拆分**——拆出几十个只有几行 JSX、彼此靠大量 props 隧道串联的组件，复杂度没有消失只是搬家。拆分的检验标准是"每块能否独立理解、独立测试、独立修改"，而不是文件行数。

**评分维度**：
- 反模式识别（35%）：能否说清上帝对象违反单一职责、是低内聚的极端
- 症状列举（30%）：行数、state 数量、多职责混合、协作冲突等症状是否具体
- 拆分方法（35%）：逻辑抽 Hook、UI 分区、状态归位是否成体系，是否提到过度拆分的风险

**常见错误**：
- 只按"文件太长"机械切分，把 2000 行切成 20 个互相缠绕的小文件，职责边界没重新划分
- 拆分时把所有子组件需要的状态全部保留在顶层，制造严重的 props drilling

**延伸追问**：
- 如果候选人答对了，可追问：拆分后子组件需要修改父组件的状态，你会用哪些方式传递，各自适用什么场景？
- 如果候选人答错了，可引导：这个组件的单元测试为什么难写？难写的点往往就是职责混杂的点。

**相关题目**：
- [FB-09-SC-A-918 在 React 项目中如何落地 Container/Presentational 分层？](#FB-09-SC-A-918)
- [FB-09-CO-P-003 前端开发中有哪些常见的设计反模式？](#FB-09-CO-P-003)
- [FB-09-CO-B-009 什么是 SOLID 原则？](#FB-09-CO-B-009)

**参考资源**：
- [Refactoring Guru - 大型类（Large Class）坏味道](https://refactoringguru.cn/refactoring/smells/large-class)

**口头回答版**：
> 上帝对象就是一个组件知道太多、做得太多，违反单一职责。症状是单文件上千行、几十个 state、取数校验埋点渲染全包、改什么都得动它。拆分要按职责不是按行数：逻辑抽成自定义 Hook、UI 按区块拆展示组件、状态该下放的下放该共享的才留顶层。检验标准是每块能独立理解、测试、修改，警惕为了拆而拆造成 props 隧道的碎片化。

---

<a id="FB-09-CO-A-925"></a>
### FB-09-CO-A-925："utils.js 垃圾桶"为什么是一种反模式？如何治理？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：反模式、代码组织、工具函数、模块化
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
很多项目都有一个不断膨胀的 `utils.js` / `helpers.js`，上千行、几百个互不相关的函数。它为什么是一种反模式？如何治理？

**参考答案**：

问题定性：`utils.js` 垃圾桶是**缺乏归属判断**的产物——"不知道放哪就丢进 utils"。它带来四类真实伤害：

1. **内聚性崩塌**：格式化日期、解析 URL、计算价格、操作 DOM 混在一起，文件没有主题，没人能回答"这个文件是干什么的"。
2. **可发现性差**：新人要找个功能先看 utils 里有没有，几百个函数里翻不到就再写一个，重复实现越滚越多。
3. **不敢删除**：函数被谁引用无人知晓，死代码只增不减。
4. **依赖混乱**：utils 里混进带业务语义、反向引用业务模块的函数，容易形成循环依赖。

治理方案：

1. **按归属分层**：纯函数、无业务语义的（如 `formatDate`、`clamp`）才进 `shared/utils`，且按主题拆文件（`date.ts`、`string.ts`、`number.ts`）；带业务语义的"工具"（如 `calcOrderDiscount`）**回到所属领域模块**（`order/utils.ts`）。
2. **准入标准**：进共享 utils 需满足"被两个以上领域使用 + 无业务语义 + 无副作用"三条，否则就近放在使用方。
3. **存量清理**：用静态分析（如 knip、ts-prune）找无引用导出逐步删除；按主题分批迁移，不必一次性重构。
4. **制度兜底**：Code Review 清单加一条"新增 utils 函数是否满足准入标准"，防止回潮。

核心理念：**"util" 描述的是代码的形态而不是归属**。组织代码应该按领域（它服务于什么业务），而不是按形态（它是个函数）。

**评分维度**：
- 危害分析（35%）：内聚崩塌、可发现性差、死代码堆积、循环依赖能否说透
- 治理方案（40%）：归属分层、准入标准、存量清理、制度兜底是否成体系
- 理念高度（25%）：能否指出"按领域组织而非按形态组织"这一根因

**常见错误**：
- 把 `utils.js` 拆成 `utils1.js`、`utils2.js` 就算治理完成，只是按形态换了几个垃圾桶
- 一刀切把所有工具函数视为"必须共享"，强迫只有单一使用方的函数也进 shared，造成跨模块不必要依赖

**延伸追问**：
- 如果候选人答对了，可追问：monorepo 下共享工具包（packages/utils）如何避免重蹈覆辙？
- 如果候选人答错了，可引导：`calcOrderDiscount` 和 `formatDate` 放在同一个文件里，问题到底出在哪？

**相关题目**：
- [FB-09-CO-P-003 前端开发中有哪些常见的设计反模式？](#FB-09-CO-P-003)
- [FB-09-CO-P-002 如何理解 DRY、KISS、YAGNI 原则？](#FB-09-CO-P-002)
- [FB-09-CO-B-924 什么是上帝对象/上帝组件反模式？如何拆分？](#FB-09-CO-B-924)

**参考资源**：
- [knip - 查找未使用的导出与依赖](https://knip.dev/)
- [Refactoring Guru - 重构目录](https://refactoringguru.cn/refactoring)

**口头回答版**：
> utils.js 垃圾桶是"不知道放哪就丢进去"的产物，伤害在于内聚崩塌、可发现性差导致重复造轮子、死代码没人敢删、业务函数混进去造成循环依赖。治理上：纯函数无业务语义的才进共享 utils 并按主题拆文件，带业务语义的回到领域模块；准入要满足多领域使用、无业务语义、无副作用三条；存量用 knip 这类工具找死代码分批清理；评审里加准入检查防回潮。核心理念是按领域组织代码，而不是按"它是个工具函数"这种形态组织。
