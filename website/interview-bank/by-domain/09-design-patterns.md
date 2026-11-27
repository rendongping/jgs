# 设计模式 面试题

> 本题库共收录 **80** 道面试题（基础 24 / 进阶 34 / 深入 14 / 架构 8）。
> 本文件收录 设计模式 相关面试题，目标题量 30 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（21 道）{#basic}

<a id="FB-09-CO-B-001"></a>
### FB-09-CO-B-001：什么是单例模式？请举一个前端应用场景。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：单例模式、全局状态、实例控制
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释单例模式（Singleton Pattern）的核心思想，并举例说明一个前端开发中的实际应用场景。

**参考答案**：

单例模式确保一个类（或构造函数）在整个应用生命周期中只有一个实例，并提供一个全局访问点。

核心要点：

1. 唯一实例：多次创建返回同一个对象。
2. 全局访问：通过统一入口访问该实例。
3. 延迟创建：通常在首次使用时才初始化。

前端应用场景：

- 全局状态管理对象（如早期的 Store、配置中心）。
- 日志收集器、埋点 SDK。
- 弹窗管理器、消息提示组件。
- 浏览器中的 `window` 对象、`document` 对象本身就是单例。

```js
class Singleton {
  static instance = null;
  constructor() {
    if (Singleton.instance) return Singleton.instance;
    this.data = {};
    Singleton.instance = this;
  }
}
const a = new Singleton();
const b = new Singleton();
console.log(a === b); // true
```

**评分维度**：
- 定义准确性（40%）：是否说明唯一实例与全局访问点
- 举例恰当性（40%）：能否举出前端真实场景
- 代码示例（20%）：能否用简单代码说明

**常见错误**：
- 把单例简单等同于全局变量
- 忽略单例的线程/并发安全问题（Node.js 中需额外考虑）

**延伸追问**：
- 单例模式和全局变量有什么区别？单例有哪些劣势？
- 在 ES Module 中，`export default new Store()` 是否算单例？

**相关题目**：
- [FB-09-CD-A-001 手写一个线程安全的单例模式](#FB-09-CD-A-001)

**参考资源**：
- [Refactoring Guru - Singleton](https://refactoringguru.cn/design-patterns/singleton)

**口头回答版**：
> 单例模式确保一个类（或构造函数）在整个应用生命周期中只有一个实例，并提供一个全局访问点。 唯一实例：多次创建返回同一个对象。 全局访问：通过统一入口访问该实例。 延迟创建：通常在首次使用时才初始化。

---

<a id="FB-09-CO-B-002"></a>
### FB-09-CO-B-002：工厂模式的作用是什么？与直接使用 new 创建对象有何区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：工厂模式、创建型模式、对象创建
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
解释工厂模式（Factory Pattern）的核心思想，并比较它与直接 `new` 创建对象的区别。

**参考答案**：

工厂模式是一种创建型设计模式，它将对象的创建逻辑封装起来，调用方只需关心接口而无需关心具体类的实例化细节。

核心作用：

1. 解耦创建与使用：调用方不直接依赖具体类。
2. 集中管理：对象创建逻辑集中，便于维护和扩展。
3. 易于扩展：新增产品时只需添加具体工厂或产品类，符合开闭原则。

与 `new` 的区别：

| 维度 | 直接 new | 工厂模式 |
|------|---------|---------|
| 依赖 | 强依赖具体类 | 依赖抽象接口 |
| 扩展 | 修改调用方 | 新增工厂/产品类 |
| 复杂度 | 简单直接 | 增加一层抽象 |

前端应用场景：

- 创建不同类型的图表组件（柱状图、折线图、饼图）。
- 根据配置生成不同平台的 API 请求实例。
- UI 组件库中根据 `type` 渲染不同子组件。

```js
class DialogFactory {
  static create(type) {
    switch (type) {
      case 'alert': return new AlertDialog();
      case 'confirm': return new ConfirmDialog();
      default: throw new Error('Unknown dialog type');
    }
  }
}
```

**评分维度**：
- 说清工厂模式作用（40%）
- 对比 `new` 的优缺点（30%）
- 举出前端应用示例（30%）

**常见错误**：
- 把简单工厂、工厂方法、抽象工厂混为一谈
- 认为所有创建对象的地方都应该用工厂

**延伸追问**：
- 简单工厂、工厂方法、抽象工厂三者有什么区别？
- 工厂模式和策略模式看起来很相似，如何区分？

**相关题目**：
- [FB-09-CD-A-003 手写一个工厂模式](#FB-09-CD-A-003)

**参考资源**：
- [Refactoring Guru - Factory Method](https://refactoringguru.cn/design-patterns/factory-method)

**口头回答版**：
> 工厂模式是一种创建型设计模式，它将对象的创建逻辑封装起来，调用方只需关心接口而无需关心具体类的实例化细节。 解耦创建与使用：调用方不直接依赖具体类。 集中管理：对象创建逻辑集中，便于维护和扩展。 易于扩展：新增产品时只需添加具体工厂或产品类，符合开闭原则。

---

<a id="FB-09-CO-B-003"></a>
### FB-09-CO-B-003：观察者模式与发布订阅模式有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：观察者模式、发布订阅、事件驱动、解耦
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较观察者模式（Observer Pattern）与发布订阅模式（Pub-Sub Pattern）的异同。

**参考答案**：

两者都是行为型模式，用于处理对象间的一对多依赖关系，但它们在耦合方式和通信机制上有明显区别。

| 维度 | 观察者模式 | 发布订阅模式 |
|------|-----------|-------------|
| 耦合度 | 观察者直接订阅主题（Subject），耦合相对紧 | 发布者和订阅者通过事件总线/消息中间件解耦 |
| 通信方式 | Subject 维护观察者列表，主动通知 | Pub-Sub 通过事件通道传递消息 |
| 角色关系 | 观察者知道 Subject 的存在 | 发布者和订阅者互不知道对方存在 |

示例：

观察者模式：
```js
class Subject {
  constructor() { this.observers = []; }
  add(observer) { this.observers.push(observer); }
  notify(data) { this.observers.forEach(o => o.update(data)); }
}
```

发布订阅模式：
```js
const eventBus = {
  events: {},
  on(event, cb) { (this.events[event] ||= []).push(cb); },
  emit(event, data) { (this.events[event] || []).forEach(cb => cb(data)); }
};
```

前端应用：

- 观察者模式：Vue 2 响应式系统（Dep/Watcher）。
- 发布订阅模式：事件总线 EventBus、Redux 中间件、消息队列。

**评分维度**：
- 说清两者定义（30%）
- 准确对比耦合度与角色关系（40%）
- 能给出前端示例（30%）

**常见错误**：
- 将两者完全等同
- 认为观察者模式没有耦合

**延伸追问**：
- 发布订阅模式中的事件中心如果挂掉会怎样？如何设计高可用？
- 观察者模式中的内存泄漏风险在哪里？

**相关题目**：
- [FB-09-CD-A-002 手写一个发布订阅事件总线](#FB-09-CD-A-002)

**参考资源**：
- [Refactoring Guru - Observer](https://refactoringguru.cn/design-patterns/observer)

**口头回答版**：
> 两者都是行为型模式，用于处理对象间的一对多依赖关系，但它们在耦合方式和通信机制上有明显区别。 | 维度 | 观察者模式 | 发布订阅模式 | |------|-----------|-------------| | 耦合度 | 观察者直接订阅主题（Subject），耦合相对紧 | 发布者和订阅者通过事件总线/消息中间件解耦 |

---

<a id="FB-09-CO-B-004"></a>
### FB-09-CO-B-004：策略模式主要解决什么问题？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：策略模式、算法封装、条件分支消除
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释策略模式（Strategy Pattern）的核心思想，以及它主要解决什么代码问题。

**参考答案**：

策略模式定义一系列算法，把它们一个个封装起来，并且使它们可以互相替换。该模式让算法的变化独立于使用算法的客户。

核心解决问题：

1. 消除大量的 `if/else` 或 `switch` 分支。
2. 将算法/行为与使用方解耦。
3. 便于新增策略而无需修改原有代码（开闭原则）。

典型结构：

- Context（上下文）：维护对当前策略的引用。
- Strategy（策略接口）：定义策略行为。
- ConcreteStrategy（具体策略）：实现具体算法。

前端应用场景：

- 表单校验规则（邮箱、手机号、身份证号等）。
- 电商促销计算（满减、折扣、秒杀）。
- 图表数据格式化策略。

```js
const strategies = {
  email: value => /^\S+@\S+\.\S+$/.test(value),
  phone: value => /^1[3-9]\d{9}$/.test(value)
};
function validate(type, value) {
  return strategies[type](value);
}
```

**评分维度**：
- 说清核心思想（40%）
- 说明解决的问题（30%）
- 能举前端示例（30%）

**常见错误**：
- 把策略模式等同于简单对象映射
- 忽略 Context 在策略模式中的作用

**延伸追问**：
- 策略模式和状态模式有什么区别？
- 如果策略很多，如何管理和加载策略？

**相关题目**：
- [FB-09-CD-A-003 手写一个策略模式](#FB-09-CD-A-003)

**参考资源**：
- [Refactoring Guru - Strategy](https://refactoringguru.cn/design-patterns/strategy)

**口头回答版**：
> 策略模式定义一系列算法，把它们一个个封装起来，并且使它们可以互相替换。 该模式让算法的变化独立于使用算法的客户。 消除大量的 if/else 或 switch 分支。 将算法/行为与使用方解耦。

---

<a id="FB-09-CO-B-005"></a>
### FB-09-CO-B-005：什么是模块模式？它如何实现私有变量？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：模块模式、闭包、私有变量、封装
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释模块模式（Module Pattern），并说明它是如何利用闭包实现私有变量封装的。

**参考答案**：

模块模式使用闭包将私有变量和函数封装在局部作用域内，只暴露有限的公共 API。它是 JavaScript 在 ES Module 出现之前最常用的模块化方案之一。

核心思想：

1. 立即执行函数（IIFE）创建私有作用域。
2. 内部变量和函数不被外部访问。
3. 返回一个对象，暴露需要公开的方法。

```js
const myModule = (function() {
  let privateVar = 0;
  function privateMethod() { console.log('private'); }

  return {
    increment() { return ++privateVar; },
    get() { return privateVar; }
  };
})();

myModule.increment();
console.log(myModule.get()); // 1
console.log(myModule.privateVar); // undefined
```

现代替代方案：

- ES Module 的 `export` / `import`。
- 类的 `#privateField` 私有字段。

**评分维度**：
- 说清模块模式概念（30%）
- 解释闭包封装机制（40%）
- 提到现代替代方案（30%）

**常见错误**：
- 把模块模式等同于 ES Module
- 认为返回的对象属性也是私有的

**延伸追问**：
- CommonJS 的模块实现与模块模式有什么关系？
- ES Module 是否完全替代了模块模式？什么时候还需要 IIFE？

**参考资源**：
- [MDN - Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)

**口头回答版**：
> 模块模式使用闭包将私有变量和函数封装在局部作用域内，只暴露有限的公共 API。 它是 JavaScript 在 ES Module 出现之前最常用的模块化方案之一。 立即执行函数（IIFE）创建私有作用域。 内部变量和函数不被外部访问。

---

<a id="FB-09-CO-B-006"></a>
### FB-09-CO-B-006：MVC、MVP、MVVM 三者有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：MVC、MVP、MVVM、架构模式、数据绑定
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 MVC、MVP、MVVM 三种架构模式的区别，并说明各自在前端框架中的体现。

**参考答案**：

三者都是 UI 架构模式，核心目标是将数据（Model）与视图（View）分离，但交互方式和职责划分不同。

| 模式 | 核心关系 | 特点 | 前端代表 |
|------|---------|------|---------|
| MVC | Model ↔ View ↔ Controller | View 和 Model 可直接通信，Controller 处理用户输入 | Backbone.js |
| MVP | Model ↔ Presenter ↔ View | View 和 Model 完全隔离，通过 Presenter 通信 | 早期 Android |
| MVVM | Model ↔ ViewModel ↔ View | 通过双向数据绑定自动同步 View 和 ViewModel | Vue、Angular |

关键区别：

- MVC：View 可以直接观察 Model，耦合相对较高。
- MVP：Presenter 臃肿，需要手动同步 View。
- MVVM：引入 ViewModel 和数据绑定，View 自动响应数据变化。

前端体现：

- Vue：模板 + 响应式数据 + ViewModel。
- React：可视为 View = f(State)，更偏函数式，不完全是传统 MVVM。
- Angular：依赖注入 + 双向绑定，接近 MVVM。

**评分维度**：
- 准确区分三种模式（50%）
- 说明数据流向（30%）
- 能关联前端框架（20%）

**常见错误**：
- 把 MVC 的 Controller 和 MVVM 的 ViewModel 等同
- 认为 React 是严格的 MVVM

**延伸追问**：
- MVVM 的双向绑定在 Vue 2 和 Vue 3 中分别怎么实现？
- MVP 模式中 Presenter 容易膨胀，如何优化？

**参考资源**：
- [MDN - MVC](https://developer.mozilla.org/en-US/docs/Glossary/MVC)

**口头回答版**：
> 三者都是 UI 架构模式，核心目标是将数据（Model）与视图（View）分离，但交互方式和职责划分不同。 | 模式 | 核心关系 | 特点 | 前端代表 | |------|---------|------|---------| | MVC | Model ↔ View ↔ Controller | View 和 Model 可直接通信，Controller 处理用户输入 | Backbone.js |

---

<a id="FB-09-CO-B-007"></a>
### FB-09-CO-B-007：什么是代理模式？举一个前端应用场景。

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：代理模式、ES6 Proxy、拦截、控制访问
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释代理模式（Proxy Pattern）的核心思想，并举例说明前端中的应用场景。

**参考答案**：

代理模式为某个对象提供一个代理对象，由代理对象控制对原对象的访问，可以在访问前后添加额外逻辑。

核心作用：

1. 访问控制：权限校验、延迟加载。
2. 增强功能：缓存、日志、校验。
3. 解耦：调用方无感知地使用代理对象。

前端应用场景：

- 使用 ES6 Proxy 实现响应式数据（Vue 3）。
- 图片懒加载占位代理。
- API 请求代理：统一处理鉴权、错误、缓存。
- 表单数据校验代理。

```js
const user = { name: 'Tom' };
const proxy = new Proxy(user, {
  get(target, key) {
    console.log('get', key);
    return target[key];
  },
  set(target, key, value) {
    if (key === 'age' && typeof value !== 'number') {
      throw new Error('age must be a number');
    }
    target[key] = value;
    return true;
  }
});
proxy.age = 20;
```

**评分维度**：
- 说清代理模式概念（40%）
- 举出前端场景（30%）
- 能写 Proxy 示例（30%）

**常见错误**：
- 把代理模式和装饰器模式混淆
- 不了解 Proxy 的 trap 机制

**延伸追问**：
- 代理模式和装饰器模式有什么区别？
- Vue 3 的响应式系统为什么从 Object.defineProperty 改为 Proxy？

**相关题目**：
- [FB-09-CD-P-002 用 Proxy 实现简易响应式系统](#FB-09-CD-P-002)

**参考资源**：
- [MDN - Proxy](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy)

**口头回答版**：
> 代理模式为某个对象提供一个代理对象，由代理对象控制对原对象的访问，可以在访问前后添加额外逻辑。 访问控制：权限校验、延迟加载。 增强功能：缓存、日志、校验。 解耦：调用方无感知地使用代理对象。

---

<a id="FB-09-CO-B-008"></a>
### FB-09-CO-B-008：什么是装饰器模式？它有什么优势？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：装饰器模式、AOP、功能增强、ES Decorator
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释装饰器模式（Decorator Pattern）的核心思想，并说明相比继承它的优势。

**参考答案**：

装饰器模式允许在不改变原对象结构的情况下，动态地给对象添加额外职责。它是继承的一种灵活替代方案。

核心优势：

1. 扩展功能时无需修改原有类（开闭原则）。
2. 比继承更灵活，可以组合多个装饰器。
3. 运行时动态添加或移除功能。

与继承的区别：

- 继承：静态扩展，类层次容易膨胀。
- 装饰器：动态组合，功能可叠加。

前端应用场景：

- 高阶组件（HOC）增强 React 组件。
- AOP 日志、权限校验、性能监控。
- ES 提案 Decorator 语法修饰类和方法。

```js
function withLogging(fn) {
  return function(...args) {
    console.log('call', fn.name, args);
    return fn.apply(this, args);
  };
}
const add = (a, b) => a + b;
const loggedAdd = withLogging(add);
loggedAdd(1, 2); // call add [1, 2]
```

**评分维度**：
- 说清装饰器模式概念（40%）
- 对比继承优势（30%）
- 能举前端示例（30%）

**常见错误**：
- 把装饰器模式等同于 ES 装饰器语法
- 忽略装饰器需要保持原接口

**延伸追问**：
- 装饰器模式和代理模式有什么区别？
- React 高阶组件有哪些缺点？ hooks 如何替代 HOC？

**相关题目**：
- [FB-09-CD-P-001 手写装饰器模式实现日志和权限控制](#FB-09-CD-P-001)

**参考资源**：
- [Refactoring Guru - Decorator](https://refactoringguru.cn/design-patterns/decorator)

**口头回答版**：
> 装饰器模式允许在不改变原对象结构的情况下，动态地给对象添加额外职责。 它是继承的一种灵活替代方案。 扩展功能时无需修改原有类（开闭原则）。 比继承更灵活，可以组合多个装饰器。

---
<a id="FB-09-CO-B-011"></a>
### FB-09-CO-B-011：单例模式在前端有哪些应用场景？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：单例模式、全局状态、设计模式
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明单例模式的特点及前端典型应用。

**参考答案**：

一句话回答：单例适合"全局天然只有一个、且需要统一协调"的前端服务；但不适合承载大量业务状态。

典型应用场景：

1. 全局配置中心：运行时读取的环境配置、特性开关（feature flag）容器，全局一份、只读为主。
2. 日志/埋点 SDK：内部维护缓冲队列、批量上报节流，必须全局唯一，否则队列被拆散、上报顺序错乱。
3. 弹窗/消息管理器：全局 Message、Modal、Loading 实例，保证同一时间只有一套排队与层级（z-index）管理逻辑。
4. 状态管理 Store：Redux 的单一 store、Pinia 的根实例，本质是"单例 + 发布订阅"的组合。
5. 连接类资源：WebSocket 连接、音频播放器、IndexedDB 连接——重复创建代价高且会互相打架。

值得点破的两个事实：

- ES Module 本身就是天然单例：模块只会求值一次，`export const store = createStore()` 即获得单例语义，不需要再套 `Singleton` 类。
- `window`、`document`、`localStorage` 也是单例的现实例子。

使用边界：单例状态应少而稳定；业务状态塞进单例会造成跨模块隐性耦合、测试互相污染；SSR 场景下模块级单例会跨请求串数据，需要请求级作用域替代。



**评分维度**：
- 唯一实例（40%）：控制实例数量
- 全局访问（30%）：统一入口
- 前端场景（30%）：配置、日志、状态管理

**常见错误**：
- 所有工具类都做成单例
- 单例模块中持有大量可变全局状态
- 测试时无法替换单例实例

**口头回答版**：
> 单例模式适合全局配置、日志、状态管理等场景，但应避免滥用导致耦合。

<a id="FB-09-CO-B-012"></a>
### FB-09-CO-B-012：工厂模式解决了什么问题？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：工厂模式、创建型模式、封装、设计模式
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明简单工厂、工厂方法和抽象工厂的区别。

**参考答案**：

一句话回答：工厂模式把"创建对象"的逻辑从"使用对象"的代码中剥离，让调用方只依赖统一接口；简单工厂、工厂方法、抽象工厂是应对不同复杂度的三种形态。

解决的问题：

1. 解耦：调用方不再 `new` 具体类，新增/替换实现时不用改调用点。
2. 收敛创建逻辑：参数校验、默认值、依赖组装集中在工厂里，不散落各处。
3. 支持运行时决定类型：根据配置、接口返回值或环境变量决定创建哪种对象——`new` 做不到这一点。

三种形态对比：

| 形态 | 结构 | 扩展新产品 | 适用 |
|------|------|-----------|------|
| 简单工厂 | 一个工厂函数按参数分支创建 | 改工厂函数（违反开闭原则，但简单） | 产品种类少且稳定 |
| 工厂方法 | 每个产品一个对应工厂子类，创建延迟到子类 | 新增工厂子类，不改旧代码 | 产品种类多、持续增加 |
| 抽象工厂 | 工厂创建一族相关联的产品 | 新增"一族"产品 | 需要保证产品间配套（如整套主题组件） |

前端示例：根据图表配置创建不同类型的图表实例，创建逻辑（尺寸、主题、事件绑定）收敛在工厂中：

```js
function createChart({ type, el, data }) {
  const base = { el, data, theme: 'light' };
  switch (type) {
    case 'bar': return new BarChart(base);
    case 'line': return new LineChart(base);
    default: throw new Error(`unknown chart type: ${type}`);
  }
}
```

实践提醒：前端大量"工厂"其实只是对象映射表（`{ bar: BarChart, line: LineChart }`），复杂度低时比类工厂更合适；不要为只会 `new` 一次的对象建工厂。



**评分维度**：
- 简单工厂（30%）：单一工厂函数
- 工厂方法（30%）：子类决定创建
- 抽象工厂（30%）：创建相关对象族
- 解耦（10%）：调用方不依赖具体类

**常见错误**：
- 工厂类自身变得臃肿包含所有创建逻辑
- 为每个简单对象都创建工厂增加复杂度
- 工厂返回类型为 any 失去类型安全

**口头回答版**：
> 工厂模式封装对象创建逻辑，简单工厂、工厂方法、抽象工厂适用于不同复杂度，调用方不依赖具体类。
---
<a id="FB-09-CO-B-013"></a>
### FB-09-CO-B-013：工厂方法模式与简单工厂有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：09 设计模式
**标签**：工厂方法、简单工厂、创建型模式、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较工厂方法模式和简单工厂的结构与扩展性。

**参考答案**：

一句话回答：简单工厂用一个工厂函数的分支逻辑决定创建哪种产品；工厂方法把"创建哪种产品"推迟到子类决定，每种产品对应一个工厂子类，从而满足开闭原则。

结构差异：

```ts
// 简单工厂：分支集中在一个函数里，新增产品要改它
class SimpleFactory {
  static create(type: string): Chart {
    switch (type) {
      case 'bar': return new BarChart();
      case 'line': return new LineChart();
      default: throw new Error('unknown type');
    }
  }
}

// 工厂方法：新增产品 = 新增一对（产品类 + 工厂类），不改旧代码
abstract class ChartFactory {
  abstract createChart(): Chart;
  render(el: HTMLElement) {
    const chart = this.createChart(); // 骨架在父类，创建在子类
    chart.mount(el);
  }
}
class BarChartFactory extends ChartFactory {
  createChart() { return new BarChart(); }
}
```

扩展性对比：

- 简单工厂：新增产品必须修改工厂函数的 `switch`，违反开闭原则；产品多了工厂函数臃肿。
- 工厂方法：新增产品只需新增子类，旧代码不动；代价是类数量翻倍（每个产品一个工厂）。

选型建议（这也是面试加分点）：产品类型少且变化慢（三五种图表），简单工厂甚至一张对象映射表就足够——工厂方法的类膨胀是真实成本；当产品族由插件/第三方持续扩展（如编辑器插件体系），工厂方法的开闭原则收益才值回票价。


**评分维度**：
- 简单工厂（40%）：单一工厂函数
- 工厂方法（40%）：子类实现创建
- 开闭原则（20%）：扩展性

**常见错误**：
- 把工厂方法和抽象工厂混淆
- 简单工厂产品类型过多导致工厂类臃肿
- 为每个简单对象都创建工厂方法

**口头回答版**：
> 简单工厂用一个函数创建对象，工厂方法把创建延迟到子类，扩展性更好。
---

<a id="FB-09-CO-B-014"></a>
### FB-09-CO-B-014：什么是原型模式？JavaScript 中如何实现"以对象为原型创建新对象"？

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

---

<a id="FB-09-SC-B-001"></a>
### FB-09-SC-B-001：用建造者模式设计一个链式调用的 HTTP 请求构造器。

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
- [FB-09-CO-B-014 什么是原型模式？JavaScript 中如何实现"以对象为原型创建新对象"？](#FB-09-CO-B-014)

**参考资源**：
- [Refactoring Guru - Builder](https://refactoringguru.cn/design-patterns/builder)

**口头回答版**：
> 建造者模式把复杂对象的构造拆成一步步，每步返回 `this` 支持链式调用，最后 `build()` 产出结果，适合参数多且大多可选的场景。实现上每个方法修改内部配置后返回自身，`build()` 要做防御性拷贝并拼接好最终配置，比如把 query 对象序列化成查询字符串。Axios 配置、查询构造器都是这个思路。

---

---

<a id="FB-09-CO-B-015"></a>
### FB-09-CO-B-015：什么是外观模式？请举一个前端应用场景。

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
- [FB-09-CO-A-016 代理、装饰器、适配器三种"包装"模式如何区分？](#FB-09-CO-A-016)

**参考资源**：
- [Refactoring Guru - Facade](https://refactoringguru.cn/design-patterns/facade)

**口头回答版**：
> 外观模式就是给复杂子系统开一个简化的统一入口，调用方不用关心内部多步协作。前端最常见的例子是埋点 SDK 封装成 track 一个方法、请求层封装掉鉴权和错误码处理、跨端 API 统一成 login。注意外观只做简化不做接口转换，这是它和适配器的本质区别。

---

---

<a id="FB-09-CA-B-001"></a>
### FB-09-CA-B-001：分析下面 Proxy 代码的输出结果。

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

---

<a id="FB-09-CO-B-016"></a>
### FB-09-CO-B-016：什么是中介者模式？它如何解决多对象之间的网状依赖？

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
- [FB-09-CO-B-019 什么是上帝对象/上帝组件反模式？如何拆分？](#FB-09-CO-B-019)

**参考资源**：
- [Refactoring Guru - Mediator](https://refactoringguru.cn/design-patterns/mediator)

**口头回答版**：
> 中介者模式引入一个中介对象，把多个对象之间的网状两两依赖收拢成星型结构，大家只跟中介者通信，由中介者集中编排交互逻辑，就像机场塔台调度飞机。前端典型场景是复杂表单联动：勾选"开票"影响多个字段的显隐和校验，规则全放中介者里，字段之间互不认识。代价是规则多了中介者本身会膨胀，需要按业务域拆分。

---

---

<a id="FB-09-CA-B-002"></a>
### FB-09-CA-B-002：指出下面代码的内存泄漏问题并修复。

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
- [FB-09-SC-B-002 项目里 EventBus 被滥用，如何治理？](#FB-09-SC-B-002)

**参考资源**：
- [MDN - AbortController](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)
- [MDN - 内存管理](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Memory_management)

**口头回答版**：
> 问题是全局 store 一直持有注册的回调，回调闭包捕获了 panel 和大数组，路由离开后也无法回收，而且多次进页面会重复注册导致 emit 执行多次。修复关键是提供注销机制并成对调用：onChange 返回 off 函数，卸载时调用。工程上等价做法有 EventEmitter 的 off、AbortController 批量注销、useEffect 清理函数。口诀是谁注册谁注销。

---

---

<a id="FB-09-CO-B-017"></a>
### FB-09-CO-B-017：MVVM 中 ViewModel 的职责是什么？双向绑定有什么利与弊？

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
- [FB-09-CO-A-018 Flux 单向数据流相比 MVVM 解决了什么问题？](#FB-09-CO-A-018)

**参考资源**：
- [Vue 官方文档 - 组件 v-model](https://cn.vuejs.org/guide/components/v-model.html)
- [微软文档 - MVVM 模式](https://learn.microsoft.com/zh-cn/dotnet/architecture/maui/mvvm)

**口头回答版**：
> ViewModel 是 View 和 Model 之间的桥梁：把 Model 加工成视图可用的状态、接收视图指令转给 Model、通过数据绑定自动保持同步，省去手动操作 DOM。双向绑定让表单开发极快、视图状态天然一致，但代价是数据来源难追踪、模板隐式依赖多。注意 v-model 只是 value 加 input 事件的语法糖，数据流本质仍是单向的。实践上双向绑定留在叶子控件，共享状态交给单向数据流。

---

---

<a id="FB-09-CO-B-018"></a>
### FB-09-CO-B-018：React 高阶组件（HOC）体现了哪种设计模式？使用时有哪些坑？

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
- [FB-09-CA-A-003 分析下面 HOC 代码的 props 合并结果与执行顺序](#FB-09-CA-A-003)
- [FB-09-SC-A-008 React/Vue 逻辑复用方案如何演进与选型？](#FB-09-SC-A-008)

**参考资源**：
- [React 官方文档 - 高阶组件](https://zh-hans.react.dev/reference/react/Component#alternatives)

**口头回答版**：
> HOC 是接收组件返回新组件的函数，主要体现装饰器模式：不改原组件、保持 props 接口、动态附加职责，比如权限校验、日志、connect 注入数据。坑有四个：不能在 render 里创建 HOC，否则每次渲染生成新组件类型导致子树卸载重建；静态方法丢失需要 hoist；ref 不穿透要 forwardRef；多层嵌套会形成 wrapper hell。这些痛点也是 Hooks 兴起后 HOC 减少的原因。

---

---

<a id="FB-09-SC-B-002"></a>
### FB-09-SC-B-002：项目里全局事件总线（EventBus）被滥用，如何治理？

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
- [FB-09-CA-B-002 指出下面代码的内存泄漏问题并修复](#FB-09-CA-B-002)
- [FB-09-CO-P-003 前端开发中有哪些常见的设计反模式？](#FB-09-CO-P-003)

**参考资源**：
- [Vue 官方文档 - 事件总线相关讨论（provide/inject）](https://cn.vuejs.org/guide/components/provide-inject.html)

**口头回答版**：
> EventBus 本身不坏，滥用才坏——它绕过组件层级和类型系统，让数据流变成隔空通信。治理四步：一是划范围，只留真正跨模块的通知，误用的迁回 props/emit、store；二是事件名集中定义并用 TS 类型映射，发错名字编译报错；三是封装自动注销的订阅 API，从机制上消灭忘 off；四是存量登记、新增走评审，总量只减不增。切忌一刀切全删，跨模块通知还得有出路。

---

---

<a id="FB-09-CO-B-019"></a>
### FB-09-CO-B-019：什么是上帝对象/上帝组件反模式？如何拆分？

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
- [FB-09-SC-A-006 在 React 项目中如何落地 Container/Presentational 分层？](#FB-09-SC-A-006)
- [FB-09-CO-P-003 前端开发中有哪些常见的设计反模式？](#FB-09-CO-P-003)
- [FB-09-CO-B-009 什么是 SOLID 原则？](#FB-09-CO-B-009)

**参考资源**：
- [Refactoring Guru - 大型类（Large Class）坏味道](https://refactoringguru.cn/refactoring/smells/large-class)

**口头回答版**：
> 上帝对象就是一个组件知道太多、做得太多，违反单一职责。症状是单文件上千行、几十个 state、取数校验埋点渲染全包、改什么都得动它。拆分要按职责不是按行数：逻辑抽成自定义 Hook、UI 按区块拆展示组件、状态该下放的下放该共享的才留顶层。检验标准是每块能独立理解、测试、修改，警惕为了拆而拆造成 props 隧道的碎片化。

---

---

## 进阶题（32 道）{#advanced}

**口头回答版**：
> 装饰器模式允许在不改变原对象结构的情况下，动态地给对象添加额外职责。 它是继承的一种灵活替代方案。 扩展功能时无需修改原有类（开闭原则）。 比继承更灵活，可以组合多个装饰器。

<a id="FB-09-CD-A-001"></a>
### FB-09-CD-A-001：手写一个单例模式，并考虑延迟初始化与线程安全。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：单例模式、懒加载、闭包、ES6 Class
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请用 JavaScript 手写一个单例模式，要求：
1. 延迟初始化（首次使用时创建实例）。
2. 多次创建返回同一个实例。
3. 讨论前端场景下是否需要考虑线程安全。

**参考答案**：

方案一：闭包 + 立即执行函数

```js
const Singleton = (function() {
  let instance = null;
  function createInstance() {
    return { data: {} };
  }
  return function() {
    if (!instance) instance = createInstance();
    return instance;
  };
})();
```

方案二：ES6 Class + 静态属性

```js
class Singleton {
  static instance = null;
  constructor() {
    if (Singleton.instance) return Singleton.instance;
    this.data = {};
    Singleton.instance = this;
  }
}

const a = new Singleton();
const b = new Singleton();
console.log(a === b); // true
```

方案三：getter 方式（更优雅）

```js
class Singleton {
  static getInstance() {
    if (!Singleton.instance) {
      Singleton.instance = new Singleton();
    }
    return Singleton.instance;
  }
}
```

线程安全：

- 浏览器端 JavaScript 单线程执行，通常无需考虑线程安全。
- Node.js 中若存在异步初始化（如读取配置文件、连接数据库），需用锁或 `Promise` 防止重复创建。

```js
class Singleton {
  static initPromise = null;
  static async getInstanceAsync() {
    if (Singleton.instance) return Singleton.instance;
    if (!Singleton.initPromise) {
      Singleton.initPromise = this.createAsync();
    }
    Singleton.instance = await Singleton.initPromise;
    return Singleton.instance;
  }
}
```

**评分维度**：
- 写出基础单例实现（40%）
- 体现延迟初始化（20%）
- 讨论线程/异步安全（20%）
- 代码风格与可维护性（20%）

**常见错误**：
- 未处理 `new Singleton()` 和 `Singleton.getInstance()` 混用
- 忽略异步初始化时的竞态条件

**延伸追问**：
- 如何破坏单例？如何防止通过反射/序列化破坏？
- 单例模式和 DI 容器中的单例作用域有什么区别？

**相关题目**：
- [FB-09-CO-B-001 什么是单例模式](#FB-09-CO-B-001)

**参考资源**：
- [Refactoring Guru - Singleton](https://refactoringguru.cn/design-patterns/singleton)

**口头回答版**：
> 方案一：闭包 + 立即执行函数 方案二：ES6 Class + 静态属性 方案三：getter 方式（更优雅） - 浏览器端 JavaScript 单线程执行，通常无需考虑线程安全。

---

<a id="FB-09-CD-A-002"></a>
### FB-09-CD-A-002：手写一个发布订阅事件总线（EventBus）。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：发布订阅、EventBus、事件总线、手写代码
**出现频率**：高频
**预计回答时长**：5-10 分钟

**题目描述**：
请实现一个发布订阅事件总线 `EventBus`，支持 `on`、`off`、`emit`、`once` 方法，并考虑内存泄漏问题。

**参考答案**：

```js
class EventBus {
  constructor() {
    this.events = new Map();
  }

  on(event, cb) {
    if (!this.events.has(event)) this.events.set(event, new Set());
    this.events.get(event).add(cb);
    return () => this.off(event, cb); // 返回取消订阅函数
  }

  once(event, cb) {
    const wrapper = (...args) => {
      cb(...args);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
  }

  off(event, cb) {
    if (!this.events.has(event)) return;
    const callbacks = this.events.get(event);
    callbacks.delete(cb);
    if (callbacks.size === 0) this.events.delete(event);
  }

  emit(event, ...args) {
    if (!this.events.has(event)) return;
    this.events.get(event).forEach(cb => cb(...args));
  }
}
```

使用示例：

```js
const bus = new EventBus();
const unsubscribe = bus.on('login', user => console.log(user.name));
bus.emit('login', { name: 'Tom' }); // Tom
unsubscribe();
```

内存泄漏注意：

1. 组件卸载时取消订阅。
2. `once` 应确保回调执行后自动移除。
3. 避免在闭包中持有对大对象的长期引用。

**评分维度**：
- 实现 on/emit/off/once（50%）
- 使用合适数据结构（Map/Set）（20%）
- 考虑内存泄漏与取消订阅（30%）

**常见错误**：
- 用数组存储回调，off 时删除引用不一致的函数
- `once` 实现中移除的是原函数而非 wrapper
- 未返回取消订阅函数

**延伸追问**：
- 如何实现命名空间或通配符事件？
- 如果事件回调抛出异常，如何不影响其他回调？

**相关题目**：
- [FB-09-CO-B-003 观察者模式与发布订阅模式区别](#FB-09-CO-B-003)

**参考资源**：
- [Node.js Events](https://nodejs.org/api/events.html)

**口头回答版**：
> 组件卸载时取消订阅。 once 应确保回调执行后自动移除。 避免在闭包中持有对大对象的长期引用。

---

<a id="FB-09-CD-A-003"></a>
### FB-09-CD-A-003：用策略模式重构一段复杂条件判断代码。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：策略模式、重构、条件分支、开闭原则
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
下面是一段根据会员等级计算折扣的代码，请用策略模式重构：

```js
function getDiscount(level, price) {
  if (level === 'normal') return price * 0.95;
  if (level === 'vip') return price * 0.8;
  if (level === 'svip') return price * 0.7;
  return price;
}
```

**参考答案**：

核心思路：将每种折扣算法封装为独立策略，由上下文选择策略。

```js
const discountStrategies = {
  normal: price => price * 0.95,
  vip: price => price * 0.8,
  svip: price => price * 0.7,
  default: price => price
};

function getDiscount(level, price) {
  const strategy = discountStrategies[level] || discountStrategies.default;
  return strategy(price);
}
```

更完整的面向对象实现：

```js
class DiscountContext {
  constructor(strategy) {
    this.strategy = strategy;
  }
  setStrategy(strategy) { this.strategy = strategy; }
  execute(price) { return this.strategy(price); }
}

const strategies = {
  normal: price => price * 0.95,
  vip: price => price * 0.8,
  svip: price => price * 0.7
};

const ctx = new DiscountContext(strategies.normal);
console.log(ctx.execute(100)); // 95
ctx.setStrategy(strategies.vip);
console.log(ctx.execute(100)); // 80
```

收益：

1. 新增等级只需添加策略，无需修改 `getDiscount`。
2. 策略可独立测试。
3. 消除冗长 `if/else`。

**评分维度**：
- 正确分离策略与上下文（40%）
- 体现开闭原则（30%）
- 代码可扩展性（30%）

**常见错误**：
- 只是把 `if/else` 换成 `switch`
- 策略函数签名不统一

**延伸追问**：
- 如果折扣策略需要额外的上下文（如商品类别、活动规则），如何设计？
- 策略模式和状态模式有什么异同？

**相关题目**：
- [FB-09-CO-B-004 策略模式主要解决什么问题](#FB-09-CO-B-004)

**参考资源**：
- [Refactoring Guru - Strategy](https://refactoringguru.cn/design-patterns/strategy)

**口头回答版**：
> 核心思路：将每种折扣算法封装为独立策略，由上下文选择策略。 更完整的面向对象实现： 新增等级只需添加策略，无需修改 getDiscount。 消除冗长 if/else。

---

<a id="FB-09-CO-A-001"></a>
### FB-09-CO-A-001：适配器模式与外观模式有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：适配器模式、外观模式、接口转换、简化接口
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较适配器模式（Adapter Pattern）与外观模式（Facade Pattern）的异同。

**参考答案**：

两者都是结构型模式，都涉及对现有接口的包装，但目的不同。

| 维度 | 适配器模式 | 外观模式 |
|------|-----------|---------|
| 目的 | 转换接口，使不兼容的接口能协同工作 | 简化复杂子系统的接口 |
| 关注点 | 接口兼容性 | 接口易用性 |
| 是否改变原接口 | 是，进行转换 | 否，只是提供更高层抽象 |
| 典型场景 | 第三方库接口统一、旧系统迁移 | 复杂 SDK 封装、子系统入口 |

前端示例：

适配器模式：
```js
// 旧 API 返回 snake_case，新组件期望 camelCase
function userAdapter(oldUser) {
  return {
    userId: oldUser.user_id,
    userName: oldUser.user_name
  };
}
```

外观模式：
```js
// 封装复杂的微信/支付宝/银联支付调用
const PaymentFacade = {
  pay(type, order) {
    if (type === 'wechat') WechatSDK.pay(order);
    if (type === 'alipay') AlipaySDK.pay(order);
  }
};
```

**评分维度**：
- 准确说清两者目的（40%）
- 对比接口转换 vs 简化接口（30%）
- 能举前端示例（30%）

**常见错误**：
- 将两者混为一谈
- 认为外观模式也做接口转换

**延伸追问**：
- 适配器模式和代理模式有什么区别？
- 外观模式是否违反单一职责原则？

**参考资源**：
- [Refactoring Guru - Adapter](https://refactoringguru.cn/design-patterns/adapter)
- [Refactoring Guru - Facade](https://refactoringguru.cn/design-patterns/facade)

**口头回答版**：
> 两者都是结构型模式，都涉及对现有接口的包装，但目的不同。 | 维度 | 适配器模式 | 外观模式 | |------|-----------|---------| | 目的 | 转换接口，使不兼容的接口能协同工作 | 简化复杂子系统的接口 |

---

<a id="FB-09-CO-A-002"></a>
### FB-09-CO-A-002：命令模式的核心思想是什么？适合什么场景？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：命令模式、撤销重做、请求封装、行为型模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释命令模式（Command Pattern）的核心思想，并说明它适合解决哪些前端场景问题。

**参考答案**：

命令模式将请求封装为一个对象，从而可以用不同的请求、队列或日志来参数化其他对象，同时支持可撤销操作。

核心角色：

1. Command（命令接口）：定义执行和撤销方法。
2. ConcreteCommand（具体命令）：封装具体请求。
3. Invoker（调用者）：负责执行命令。
4. Receiver（接收者）：真正执行操作的实体。

适合场景：

1. 撤销/重做（Undo/Redo）。
2. 宏命令（批量执行）。
3. 请求队列与延迟执行。
4. 操作日志与回放。

前端应用：

- 富文本编辑器撤销重做。
- 图形编辑器操作历史。
- 表单分步提交与回滚。

```js
class Command {
  execute() {}
  undo() {}
}

class AddCommand extends Command {
  constructor(receiver, value) {
    super();
    this.receiver = receiver;
    this.value = value;
  }
  execute() { this.receiver.add(this.value); }
  undo() { this.receiver.sub(this.value); }
}
```

**评分维度**：
- 说清命令模式核心思想（40%）
- 说明角色划分（30%）
- 举出前端场景（30%）

**常见错误**：
- 把命令模式简单理解为函数回调
- 忽略 undo 能力

**延伸追问**：
- 如何实现无限撤销/重做历史栈？
- 命令模式和策略模式有什么区别？

**相关题目**：
- [FB-09-CD-A-004 手写一个支持撤销的命令模式](#FB-09-CD-A-004)

**参考资源**：
- [Refactoring Guru - Command](https://refactoringguru.cn/design-patterns/command)

**口头回答版**：
> 命令模式将请求封装为一个对象，从而可以用不同的请求、队列或日志来参数化其他对象，同时支持可撤销操作。 Command（命令接口）：定义执行和撤销方法。 ConcreteCommand（具体命令）：封装具体请求。 Invoker（调用者）：负责执行命令。

---

<a id="FB-09-CD-A-004"></a>
### FB-09-CD-A-004：手写一个迭代器模式，实现自定义集合遍历。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：迭代器模式、Symbol.iterator、生成器、遍历
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请实现一个自定义集合 `BookShelf`，支持 `for...of` 遍历，并体现迭代器模式的核心思想。

**参考答案**：

迭代器模式提供一种方法顺序访问聚合对象中的各个元素，而无需暴露其内部表示。

```js
class BookShelf {
  constructor() {
    this.books = [];
  }
  add(book) { this.books.push(book); }
  get length() { return this.books.length; }
  get(index) { return this.books[index]; }

  *[Symbol.iterator]() {
    for (let i = 0; i < this.books.length; i++) {
      yield this.books[i];
    }
  }
}

const shelf = new BookShelf();
shelf.add('JavaScript');
shelf.add('Design Patterns');

for (const book of shelf) {
  console.log(book);
}
```

不使用生成器的版本：

```js
class BookShelf {
  // ...
  [Symbol.iterator]() {
    let index = 0;
    return {
      next: () => ({
        value: this.books[index],
        done: index++ >= this.books.length
      })
    };
  }
}
```

核心收益：

1. 遍历逻辑与集合内部结构解耦。
2. 统一遍历接口。
3. 支持多种遍历策略（正序、倒序、过滤）。

**评分维度**：
- 实现 Symbol.iterator（40%）
- 体现迭代器模式思想（30%）
- 代码简洁可用（30%）

**常见错误**：
- 直接返回数组迭代器，未封装自定义逻辑
- 生成器与普通迭代器对象混淆

**延伸追问**：
- 如何同时提供正序和倒序迭代器？
- ES6 的 Map、Set 迭代器有什么区别？

**参考资源**：
- [MDN - Iteration protocols](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols)

**口头回答版**：
> 迭代器模式提供一种方法顺序访问聚合对象中的各个元素，而无需暴露其内部表示。 不使用生成器的版本： 遍历逻辑与集合内部结构解耦。 支持多种遍历策略（正序、倒序、过滤）。

---

<a id="FB-09-CO-A-003"></a>
### FB-09-CO-A-003：什么是依赖注入？它解决了什么问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：依赖注入、DI、IoC、控制反转、解耦
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释依赖注入（Dependency Injection, DI）的概念，以及它解决了什么问题。

**参考答案**：

依赖注入是实现控制反转（IoC）的一种具体方式。对象不自己创建依赖，而是由外部容器将依赖注入进来。

核心思想：

1. 依赖倒置：高层模块不应依赖低层模块，二者都应依赖抽象。
2. 控制反转：将对象创建和组装的控制权交给容器/框架。
3. 依赖注入：通过构造函数、属性或方法将依赖传入。

解决的问题：

1. 降低模块间耦合。
2. 便于单元测试（可注入 Mock）。
3. 提高代码可替换性和可扩展性。

前端示例：

```js
// 不推荐
class UserService {
  constructor() {
    this.api = new HttpClient(); // 强耦合
  }
}

// 推荐：依赖注入
class UserService {
  constructor(api) {
    this.api = api;
  }
}
```

Angular 内置 DI 系统；React 中通过 props 注入依赖或 Context 提供服务。

**评分维度**：
- 说清 DI 与 IoC 关系（40%）
- 说明解决的问题（30%）
- 能举前端示例（30%）

**常见错误**：
- 把 DI 和 IoC 完全等同
- 认为 DI 只存在于后端/Angular

**延伸追问**：
- 构造函数注入、Setter 注入、接口注入各有什么优缺点？
- 依赖注入容器如何管理生命周期（singleton、transient、scoped）？

**参考资源**：
- [Angular - Dependency Injection](https://angular.io/guide/dependency-injection)

**口头回答版**：
> 依赖注入是实现控制反转（IoC）的一种具体方式。 对象不自己创建依赖，而是由外部容器将依赖注入进来。 依赖倒置：高层模块不应依赖低层模块，二者都应依赖抽象。 控制反转：将对象创建和组装的控制权交给容器/框架。

---

<a id="FB-09-CO-A-004"></a>
### FB-09-CO-A-004：为什么常说"组合优于继承"？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：09 设计模式
**标签**：组合、继承、HAS-A、IS-A、代码复用
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释"组合优于继承"（Composition over Inheritance）的含义，并说明在前端开发中如何实践。

**参考答案**：

"组合优于继承"是面向对象设计的重要原则。组合表示"有一个"（HAS-A）关系，继承表示"是一个"（IS-A）关系。当行为需要复用时，优先通过组合实现，而不是扩展继承链。

继承的问题：

1. 紧耦合：子类依赖父类实现细节。
2. 脆弱基类：修改父类可能意外破坏子类。
3. 组合爆炸：多重继承导致类层次复杂。
4. 不灵活：运行时无法更改行为。

组合的优势：

1. 运行时动态替换行为（策略模式）。
2. 类层次扁平，职责单一。
3. 更容易测试和复用。

前端实践：

- React：优先使用 props 组合而非 HOC 嵌套过深。
- Vue：使用组合式函数（Composables）复用逻辑。
- 组件库：将按钮、图标、loading 状态等作为 props 组合，而非通过继承扩展。

```js
// 组合示例
function FlyBehavior() { /* ... */ }
function Duck(behavior) { this.behavior = behavior; }
Duck.prototype.move = function() { this.behavior.fly(); };
```

**评分维度**：
- 说清 HAS-A vs IS-A（30%）
- 列举继承的缺点（30%）
- 结合前端框架说明实践（40%）

**常见错误**：
- 认为继承完全不能用
- 把组合简单等同于"传递 props"

**延伸追问**：
- 什么场景下继承仍然更合适？
- React 的 HOC、Render Props、Hooks 分别体现了哪种设计思想？

**相关题目**：
- [FB-09-SC-R-002 重构继承过深的组件体系到组合](#FB-09-SC-R-002)

**参考资源**：
- [Refactoring Guru - Composition over Inheritance](https://refactoringguru.cn/design-patterns/composite)

**口头回答版**：
> "组合优于继承"是面向对象设计的重要原则。 组合表示"有一个"（HAS-A）关系，继承表示"是一个"（IS-A）关系。 当行为需要复用时，优先通过组合实现，而不是扩展继承链。 紧耦合：子类依赖父类实现细节。

---
<a id="FB-09-CO-A-007"></a>
### FB-09-CO-A-007：适配器模式在前端如何应用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：适配器模式、接口适配、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请举一个前端使用适配器模式的例子。

**参考答案**：

一句话回答：适配器模式把一个接口转换成调用方期望的另一个接口，前端最典型的应用是统一请求层和第三方 SDK 的防腐层。

典型应用场景：

1. 统一请求层：业务代码只面向自定义 `HttpClient` 接口，底层可切换 axios / fetch / 小程序 `wx.request`，换库不改业务代码。

```js
class AxiosAdapter {
  async request({ url, method = 'GET', data }) {
    const res = await axios({ url, method, data });
    return res.data;
  }
}
class FetchAdapter {
  async request({ url, method = 'GET', data }) {
    const res = await fetch(url, {
      method,
      body: data ? JSON.stringify(data) : undefined
    });
    return res.json();
  }
}
```

2. 数据防腐层：老接口返回 `snake_case` 字段、新组件期望 `camelCase`，在边界层做一次转换，不让老接口的命名污染新代码。

```js
const toUser = (raw) => ({
  userId: raw.user_id,
  userName: raw.user_name,
  avatarUrl: raw.avatar_url ?? ''
});
```

3. 第三方 SDK 统一：高德/百度/Google 地图、微信/支付宝支付、各统计平台的 API 形态各异，封装成统一的 `MapAdapter` / `PayAdapter` 接口，业务层只面向稳定接口编程。

4. 跨端兼容：一套代码跑 H5 和小程序时，用适配器抹平 `localStorage` 与 `wx.setStorage` 等能力差异。

实践要点：适配器只做"接口翻译"，不掺业务逻辑；转换规则集中在一层，散落各处的 `raw.user_id` 转换等于没有适配层。


**评分维度**：
- 目的（40%）：接口转换
- 前端场景（40%）：请求层、第三方 SDK
- 解耦（20%）：调用方不依赖具体库

**常见错误**：
- 适配器中包含业务逻辑
- 为每一个小差异都创建适配器
- 适配后接口仍暴露底层细节

**口头回答版**：
> 适配器模式用于转换接口，前端常用于统一请求层或第三方 SDK 适配。

<a id="FB-09-CO-A-008"></a>
### FB-09-CO-A-008：装饰器模式在前端有哪些应用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：装饰器模式、AOP、设计模式、高阶组件
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明装饰器模式与继承的区别，并举例。

**参考答案**：

一句话回答：装饰器模式在不改动原对象的前提下动态叠加职责，前端的 HOC、拦截器、AOP 埋点/日志都是它的落地形态。

与继承的对比：继承是静态扩展——在定义类时就固定了能力组合，能力多了产生类爆炸；装饰器是运行时包装——`withLog(withAuth(fn))` 按需叠加，原函数签名和职责不变，可随时拆掉某一层。

前端应用场景：

1. 高阶组件（HOC）：`withLoading`、`withAuth`、`withErrorBoundary` 包装业务组件，叠加通用能力。
2. axios 拦截器：`interceptors.request/response.use()` 本质是官方提供的装饰器挂点，用于统一加 token、统一错误处理。
3. AOP 横切逻辑：日志、埋点、性能统计、权限校验，用高阶函数包住原函数：

```js
function withLog(fn) {
  return function (...args) {
    const start = performance.now();
    try {
      return fn.apply(this, args);
    } finally {
      console.log(`${fn.name} cost ${(performance.now() - start).toFixed(1)}ms`);
    }
  };
}
```

4. ES Decorator 语法：`@observable`（MobX）、Angular 的 `@Component`/`@Injectable`、Lit 的 `@property`，把元数据声明式地附加到类/方法上。

实践注意：装饰器层数过多会导致调试栈变深、`displayName` 丢失（DevTools 里全是一层又一层的 WithX）；HOC 包装组件时要注意透传 ref（`forwardRef`）和静态属性；装饰器必须保持被装饰对象的对外接口不变，否则就是篡改而非装饰。


**评分维度**：
- 动态扩展（40%）：不改变原对象
- 继承对比（30%）：组合优于继承
- 前端场景（30%）：HOC、拦截器

**常见错误**：
- 装饰器嵌套过深导致调试困难
- 用装饰器修改原对象内部状态
- 与代理模式场景混淆

**口头回答版**：
> 装饰器模式动态扩展对象职责，前端常用于 HOC、拦截器和日志/权限装饰。

<a id="FB-09-CO-A-009"></a>
### FB-09-CO-A-009：代理模式在前端有哪些应用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：代理模式、Proxy、拦截、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明代理模式的作用，并举前端例子。

**参考答案**：

一句话回答：代理模式给目标对象加一个"替身"，在访问目标前后插入控制逻辑；前端按用途可分为虚拟代理、缓存代理和保护代理三类。

按用途分类的前端应用：

1. 虚拟代理（延迟创建）：图片懒加载先用占位图，进入视口才加载真图；大型模块/编辑器按需初始化，把昂贵对象的创建推迟到真正使用时。
2. 缓存代理：为纯函数或请求加缓存层——相同参数直接返回缓存结果（memoize），或同一接口在 TTL 内不重复请求。
3. 保护代理：在访问前做权限校验、参数校验，非法访问直接拦截。

ES6 Proxy 让它成为语言级能力：

```js
function createValidator(target, rules) {
  return new Proxy(target, {
    set(obj, key, value) {
      const rule = rules[key];
      if (rule && !rule(value)) {
        throw new Error(`invalid value for ${String(key)}`);
      }
      return Reflect.set(obj, key, value); // 配合 Reflect 保持默认行为
    }
  });
}
const form = createValidator({}, { age: v => Number.isInteger(v) && v >= 0 });
form.age = 18;   // OK
form.age = -1;   // 抛错
```

最广为人知的应用是 Vue 3 的响应式系统：用 `Proxy` 拦截 get/set 做依赖收集和触发更新，替代了 Vue 2 的 `Object.defineProperty`。

实践注意：`Proxy` 无法被 polyfill（决定了 Vue 3 不支持 IE11）；热路径上所有属性读写都过 trap 有性能开销；trap 内要用 `Reflect` 完成默认操作并正确处理 `this` 指向，直接操作 `target` 容易丢失接收者上下文。


**评分维度**：
- 控制访问（40%）：代理对象拦截操作
- 前端场景（40%）：响应式、懒加载、缓存
- 与装饰器区别（20%）：侧重访问控制

**常见错误**：
- 代理对象中修改目标对象语义导致意外行为
- 所有操作都走 Proxy 造成性能损耗
- 把 Proxy 和 Reflect 职责混淆

**口头回答版**：
> 代理模式通过代理对象控制访问，前端常用于响应式、懒加载和缓存代理。

<a id="FB-09-CO-A-010"></a>
### FB-09-CO-A-010：命令模式适合什么场景？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：命令模式、撤销重做、队列、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明命令模式的核心角色和前端应用。

**参考答案**：

一句话回答：命令模式把一次请求封装成对象（携带执行所需的全部信息），从而支持撤销/重做、排队、宏命令和操作回放。

四个角色：

- Command：声明 `execute()`（以及可选的 `undo()`）的统一接口。
- ConcreteCommand：绑定接收者和参数，实现具体操作。
- Invoker：持有并触发命令，不关心命令做什么。
- Receiver：真正干活的对象（如编辑器文档、购物车状态）。

适合的前端场景：

1. 撤销/重做：每个命令实现 `execute`/`undo`，Invoker 维护两个栈——富文本编辑器、画板、低代码编辑器的标准做法。

```js
class History {
  constructor() { this.done = []; this.undone = []; }
  execute(cmd) { cmd.execute(); this.done.push(cmd); this.undone = []; }
  undo() { const c = this.done.pop(); if (c) { c.undo(); this.undone.push(c); } }
  redo() { const c = this.undone.pop(); if (c) { c.execute(); this.done.push(c); } }
}
```

2. 宏命令：一组命令组成一个 CompositeCommand，一次执行/一次撤销（如"格式化全文"= N 个局部命令）。
3. 操作队列与回放：埋点指令排队批量发送；录屏回放、协同编辑中的 operation 序列。
4. Redux 的变体：`dispatch(action)` 中的 action 就是命令对象（描述意图、携带参数），reducer 扮演 receiver，时间旅行调试正是建立在"命令可回放"之上。

不适合的场景：一次性、无需撤销和排队的普通函数调用——全都封装成命令类只会增加样板代码。


**评分维度**：
- 封装请求（40%）：命令对象
- 支持撤销（30%）：execute/undo
- 前端场景（30%）：编辑器、Redux action

**常见错误**：
- 命令对象持有过多状态导致内存占用大
- 把所有函数调用都封装为命令
- Invoker 直接调用 Receiver 方法绕过命令

**口头回答版**：
> 命令模式封装请求为对象，支持撤销、队列和日志，前端常用于编辑器和 Redux action。

<a id="FB-09-CO-A-011"></a>
### FB-09-CO-A-011：模板方法模式是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：模板方法、骨架、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明模板方法模式的结构和适用场景。

**参考答案**：

一句话回答：模板方法模式在基类中固定算法的骨架（步骤和顺序），把其中可变的步骤留成抽象方法/钩子交给子类实现——"好莱坞原则"：别调用我们，我们会调用你。

结构要素：

1. 模板方法（通常声明为不可重写）：定义步骤顺序，如 `beforeFetch → request → afterFetch`。
2. 抽象步骤：必须由子类实现（如 `request`）。
3. 钩子（hook）：基类给出空实现或默认实现，子类按需覆盖（如 `beforeFetch`）。

```ts
abstract class DataFetcher<T> {
  async fetch(): Promise<void> {
    this.beforeFetch();                    // 钩子：可选覆盖
    try {
      const data = await this.request();   // 抽象步骤：必须实现
      this.afterFetch(data);               // 钩子
    } catch (e) {
      this.onError(e);                     // 统一错误处理骨架
    }
  }
  protected beforeFetch(): void {}
  protected abstract request(): Promise<T>;
  protected afterFetch(_data: T): void {}
  protected onError(e: unknown): void { console.error(e); }
}

class UserListFetcher extends DataFetcher<User[]> {
  protected request() { return api.getUsers(); }
  protected afterFetch(users: User[]) { renderUserList(users); }
}
```

前端体现与适用场景：

- 组件生命周期本身就是模板方法：框架定死 `mounted → updated → unmounted` 的顺序，开发者只填钩子。
- 列表页骨架：loading → 请求 → 成功渲染/失败兜底，流程固定、数据源各异。
- 表单提交流程：校验 → 序列化 → 提交 → 成功/失败处理。
- 构建工具的插件机制：webpack 按固定编译阶段触发插件钩子。

与策略模式的区别（高频追问）：两者都在封装"可变的步骤"，但模板方法用继承——骨架由基类控制、编译期确定；策略模式用组合——运行时整个算法可替换。前端工程里策略通常更灵活，模板方法适合"流程非常稳定、只有个别点可变"的框架层设计。


**评分维度**：
- 算法骨架（40%）：基类定义流程
- 延迟实现（30%）：子类实现步骤
- 场景（30%）：生命周期、固定流程

**常见错误**：
- 基类包含过多具体逻辑导致子类难以扩展
- 模板方法中步骤划分不清晰
- 把模板方法和策略模式混淆

**口头回答版**：
> 模板方法模式在基类定义算法骨架，子类实现可变步骤，适合流程固定但细节变化的场景。

<a id="FB-09-CO-A-012"></a>
### FB-09-CO-A-012：访问者模式解决了什么问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：访问者模式、双分派、设计模式
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明访问者模式的适用场景和优缺点。

**参考答案**：

一句话回答：访问者模式把"作用于一组元素上的操作"从元素类中抽离出来，放进独立的访问者对象；它适合元素类型稳定、而操作种类不断增加的场景——前端最经典的应用是 AST 遍历。

核心机制（双重分派）：元素提供 `accept(visitor)` 方法并回调 `visitor.visitXxx(this)`，操作的分派由"元素类型 × 访问者"共同决定，元素自身不需要包含任何操作逻辑。

前端杀手级应用——Babel / ESLint 插件：AST 节点类型（ESTree 规范）极其稳定，而操作千变万化（编译转换、lint 检查、格式化、代码统计）。这正是访问者模式的理想场景：

```js
// 操作（访问者）独立演进，AST 节点结构不用改
const visitor = {
  Identifier(node) { console.log('identifier:', node.name); },
  CallExpression(node) { console.log('call:', node.callee.name); }
};

function walk(node, visitor) {
  const handler = visitor[node.type];
  if (handler) handler(node);
  for (const key of Object.keys(node)) {
    const child = node[key];
    if (Array.isArray(child)) child.forEach(c => c && c.type && walk(c, visitor));
    else if (child && child.type) walk(child, visitor);
  }
}
```

其他前端场景：同一棵业务数据树（如报表模型、表单 schema）需要支持多种输出——渲染 HTML、导出 Excel、生成 PDF，每种输出是一个访问者。

缺点与边界：

1. 新增元素类型代价高：每加一种节点，所有访问者都要补处理方法——所以它只适合元素结构稳定的场景。
2. 破坏封装：访问者常需要访问元素的内部状态，可能迫使元素暴露过多细节。
3. JS 没有方法重载：双重分派靠约定方法名（`visit + 类型`）或 visitor 对象查表实现，而非语言级支持。

一句话选型判断：结构稳定 + 操作多变 → 访问者；结构多变 + 操作稳定 → 把操作内聚在元素里更合适。



**评分维度**：
- 分离操作（40%）：数据结构与操作解耦
- 适用场景（30%）：AST、报表
- 缺点（30%）：新增元素困难

**常见错误**：
- 在对象结构频繁变化的场景使用访问者模式
- 访问者暴露元素内部状态破坏封装
- 把访问者模式和观察者模式混淆

**口头回答版**：
> 访问者模式将数据结构与操作分离，适合 AST 遍历等对象结构稳定、操作多样的场景。

<a id="FB-09-SC-A-001"></a>
### FB-09-SC-A-001：用策略模式实现一个表单校验器

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：策略模式、表单校验、设计模式
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个可扩展的表单校验器。

**参考答案**：

核心设计：每条校验规则是一个独立策略函数（接收字段值与参数，返回 `true` 或错误信息），校验器只负责遍历 schema、调度策略、收集错误——新增规则不改校验器本体。

```js
// 1. 策略表：规则即策略，可同步也可异步
const rules = {
  required: (v) => (v !== undefined && v !== null && v !== '') || '必填',
  minLength: (v, n) => String(v).length >= n || `至少 ${n} 个字符`,
  email: (v) => /^\S+@\S+\.\S+$/.test(v) || '邮箱格式错误',
  async: null // 占位说明：异步规则同样注册在这里
};
// 注册异步规则示例：校验用户名是否已被占用
rules.unique = async (v) => (await checkUsernameFree(v)) || '用户名已存在';

// 2. 校验器：只负责调度，不含任何具体规则
async function validate(values, schema) {
  const errors = {};
  await Promise.all(Object.entries(schema).map(async ([field, fieldRules]) => {
    for (const { rule, params } of fieldRules) {
      const result = await rules[rule](values[field], params);
      if (result !== true) {
        (errors[field] ||= []).push(result);
        break; // 同一字段命中第一个错误即停止
      }
    }
  }));
  return { valid: Object.keys(errors).length === 0, errors };
}

// 3. 使用：schema 声明式配置
const schema = {
  name: [{ rule: 'required' }, { rule: 'minLength', params: 2 }, { rule: 'unique' }],
  email: [{ rule: 'required' }, { rule: 'email' }]
};
const { valid, errors } = await validate({ name: 'ab', email: 'x@y' }, schema);
// valid: false, errors.email: ['邮箱格式错误']
```

设计要点（面试展开方向）：

1. 开闭原则：新增规则 = 往 `rules` 注册一个函数，校验器零改动；规则可独立单测。
2. 同步/异步统一：统一 `await` 策略返回值，异步规则（服务端查重）与同步规则无差别接入。
3. 错误收集：按字段聚合错误信息，便于表单组件就地展示；短路与全量校验可配置。
4. 与 UI 解耦：校验器不依赖任何框架，React/Vue 表单组件只消费 schema 和 errors。

进阶可提：支持字段间联动校验（如两次密码一致——策略接收整个 values）、错误信息模板化与 i18n、按 schema 生成 TS 类型。



**评分维度**：
- 策略封装（40%）：每个规则独立
- 可扩展（30%）：新增规则不修改核心
- 错误收集（30%）：返回字段级错误

**常见错误**：
- 校验逻辑写死在 validate 函数中
- 规则函数签名不一致
- 没有支持异步校验

**口头回答版**：
> 用策略模式实现表单校验器，将每条规则封装为策略，便于扩展和维护。

<a id="FB-09-SC-A-002"></a>
### FB-09-SC-A-002：用职责链模式实现一个审批流

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：职责链、审批流、设计模式
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个根据金额自动流转到不同审批人的流程。

**参考答案**：

核心设计：每个审批人是一个处理节点，自己判断能否处理；不能处理就交给 `next`。新增审批级别只需插入新节点，不改已有节点。

```js
class Approver {
  constructor(name, limit) {
    this.name = name;
    this.limit = limit;   // 本人可审批的金额上限
    this.next = null;
  }
  setNext(next) { this.next = next; return next; } // 返回 next 便于链式组装
  handle(request) {
    if (request.amount <= this.limit) {
      return `${this.name} 审批通过（金额 ${request.amount}）`;
    }
    if (this.next) return this.next.handle(request);
    return `金额 ${request.amount} 超出所有审批级别，转人工复核`; // 链尾兜底
  }
}

// 组装链：直属经理(≤1000) → 部门经理(≤10000) → 总监(≤100000)
const manager = new Approver('直属经理', 1000);
manager.setNext(new Approver('部门经理', 10000))
       .setNext(new Approver('总监', 100000));

manager.handle({ amount: 800 });    // 直属经理 审批通过
manager.handle({ amount: 5000 });   // 部门经理 审批通过
manager.handle({ amount: 200000 }); // 超出所有审批级别，转人工复核
```

相比 `if/else` 逐级判断的收益：

1. 每个节点的判断逻辑自治，新增/调整级别只改组装处。
2. 节点可独立测试、独立替换（如"总监"换成"风控系统"）。
3. 链的组装可以配置化——由后台下发的审批流配置数组动态 `setNext` 构建，应对不同业务线的流程差异。

落地注意事项：

1. 链尾必须有兜底处理，否则超出级别的请求被静默吞掉。
2. 节点顺序即业务规则，应配置化并可持久化，避免硬编码。
3. 真实审批是异步的：`handle` 应返回 Promise，支持"待审批挂起、人工操作后流转"，链条节点可持久化当前进度。
4. 同类方案对照：Koa 中间件、axios 拦截器也是责任链思想——请求沿链传递，每个节点决定处理还是放行。


**评分维度**：
- 链节点（40%）：每个审批人作为处理者
- 流转逻辑（30%）：不能处理则传递
- 可扩展（30%）：新增审批级别

**常见错误**：
- 审批逻辑分散在 if/else 中
- 链没有尾部处理导致请求丢失
- 节点顺序硬编码无法配置

**口头回答版**：
> 审批流可用职责链模式实现，每个审批节点判断能否处理，不能则传递给下一节点。
---
<a id="FB-09-CO-A-013"></a>
### FB-09-CO-A-013：什么是享元模式？在前端有哪些应用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：享元模式、Flyweight、共享对象、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明享元模式的意图和前端应用场景。

**参考答案**：

一句话回答：享元模式通过共享大量细粒度对象的公共部分（内部状态），只为每个对象保留差异部分（外部状态），从而把内存占用降低一个数量级。

两个关键概念：

- 内部状态：可共享、不随场景变化的部分，存储在享元对象中（如粒子的纹理、颜色模板）。
- 外部状态：每个实例各不相同的部分，由调用方在使用时传入（如粒子的坐标、速度）。

```js
// 一万个粒子共享同一套渲染样式，而不是各自存一份
class ParticleStyle {
  constructor(texture, size) { this.texture = texture; this.size = size; }
  draw(x, y) { /* 用共享纹理在 (x, y) 绘制 */ }
}
const stylePool = new Map();
function getStyle(key) {
  if (!stylePool.has(key)) {
    const [texture, size] = key.split('|');
    stylePool.set(key, new ParticleStyle(texture, Number(size)));
  }
  return stylePool.get(key);
}
const style = getStyle('spark|4');
style.draw(100, 200); // 坐标是外部状态，用时传入
```

前端应用场景：

1. 虚拟列表：10 万行数据只维护约 30 个真实 DOM 节点，滚动时复用节点、替换内容——DOM 节点即享元，行数据是外部状态。
2. Canvas 粒子/弹幕系统：上万个粒子共享纹理与绘制逻辑，只各自保存坐标。
3. 富文本/代码编辑器：相同样式的文本区间共享样式对象（token、inline style node），而非每段文字存一份完整样式。
4. 图标系统：icon font / SVG symbol 让所有引用共享同一份图形定义。

量化意识（面试加分）：虚拟列表把 DOM 节点数从 O(n) 降到 O(可视行数)，10 万行场景内存与渲染耗时从不可用降到流畅——享元模式的收益要用这种量级语言描述。

实践注意：对象数量少、状态几乎不重复时用享元是负优化（池化管理本身有成本）；享元工厂要控制缓存生命周期，长期持有不再使用的享元会造成内存泄漏。


**评分维度**：
- 内部/外部状态（40%）：可共享与可变分离
- 减少内存（30%）：对象复用
- 前端场景（30%）：虚拟列表、粒子、样式节点

**常见错误**：
- 所有状态都放入享元对象导致无法复用
- 忽略享元工厂的生命周期管理导致内存泄漏
- 对象数量少时也强行使用享元模式

**口头回答版**：
> 享元模式通过共享内部状态减少内存，前端可用于虚拟列表 DOM 复用、粒子系统等。
---

<a id="FB-09-CO-A-014"></a>
### FB-09-CO-A-014：抽象工厂模式解决什么问题？与工厂方法模式有什么区别？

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

---

<a id="FB-09-SC-A-003"></a>
### FB-09-SC-A-003：用对象池模式设计一个可复用的弹窗/播放器实例池。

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

---

<a id="FB-09-CO-A-015"></a>
### FB-09-CO-A-015：ES Module 单例在测试中为什么难搞？有哪些解法？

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

---

<a id="FB-09-CO-A-016"></a>
### FB-09-CO-A-016：代理、装饰器、适配器三种"包装"模式如何区分？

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

---

<a id="FB-09-CA-A-001"></a>
### FB-09-CA-A-001：分析下面 TypeScript 装饰器代码的输出顺序。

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

---

<a id="FB-09-SC-A-004"></a>
### FB-09-SC-A-004：用代理模式为项目接口层加一个请求缓存。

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
- [FB-09-CO-A-016 代理、装饰器、适配器三种"包装"模式如何区分？](#FB-09-CO-A-016)

**参考资源**：
- [Refactoring Guru - Proxy](https://refactoringguru.cn/design-patterns/proxy)
- [MDN - Map](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Map)

**口头回答版**：
> 思路是写一个高阶函数包住原请求：签名不变对调用方透明，内部用 Map 做缓存。三个关键点：缓存键由入参序列化生成，防止不同参数串数据；加 TTL 过期，且失败结果不写缓存；用在途 Promise 表做并发去重，相同 key 的并发请求共享一个 Promise，避免缓存击穿。内存上还可以加 maxSize 配 LRU 淘汰。

---

---

<a id="FB-09-CO-A-017"></a>
### FB-09-CO-A-017：解释器模式在前端有哪些真实应用？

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

---

<a id="FB-09-CA-A-002"></a>
### FB-09-CA-A-002：分析下面生成器代码的输出，并解释迭代器协议的工作过程。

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

---

<a id="FB-09-SC-A-005"></a>
### FB-09-SC-A-005：用状态模式管理视频播放器的状态流转。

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

---

<a id="FB-09-CO-A-018"></a>
### FB-09-CO-A-018：Flux 单向数据流相比 MVVM 解决了什么问题？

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
- [FB-09-CO-B-017 MVVM 中 ViewModel 的职责是什么？双向绑定有什么利与弊？](#FB-09-CO-B-017)

**参考资源**：
- [Flux 官方文档](https://facebookarchive.github.io/flux/docs/in-depth-overview)
- [Redux 官方文档 - 数据流](https://cn.redux.js.org/tutorials/fundamentals/part-2-concepts-data-flow)

**口头回答版**：
> Flux 要解决的是 MVVM 级联更新失控的问题：双向绑定下任何视图都能改数据，改一处引发连锁反应，无法追踪。它的答案是强制数据单向流动：用户交互产生 Action，经 Dispatcher 分发到 Store 集中变更，View 重新渲染。换来的是可预测、可追踪、能时间旅行调试；代价是样板代码多。Redux、Pinia 都是这个思想的演进。注意单向数据流不排斥 v-model，v-model 只是语法糖。

---

---

<a id="FB-09-SC-A-006"></a>
### FB-09-SC-A-006：在 React 项目中如何落地 Container/Presentational 分层？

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
- [FB-09-SC-A-008 React/Vue 逻辑复用方案如何演进与选型？](#FB-09-SC-A-008)
- [FB-09-CO-B-006 MVC、MVP、MVVM 三者有什么区别？](#FB-09-CO-B-006)

**参考资源**：
- [Dan Abramov - Presentational and Container Components](https://medium.com/@dan_abramov/smart-and-dumb-components-7ca2f9a7c7d0)

**口头回答版**：
> 容器组件管取数、状态、交互，展示组件只接 props 纯渲染。这样展示组件可以进 Storybook、做快照测试、被不同容器复用。Hooks 时代这个模式发生了内移：逻辑抽到自定义 Hook 里，多数场景不用再物理拆两层组件，Dan Abramov 本人也这么说过。但职责分离的思想没变，展示部分有独立复用价值时仍值得拆。要避免教条主义，给三行 JSX 的小组件硬配容器只会制造碎片。

---

---

<a id="FB-09-SC-A-007"></a>
### FB-09-SC-A-007：用 Compound Components 模式设计一个 Tabs 组件。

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
- [FB-09-CO-B-018 React 高阶组件（HOC）体现了哪种设计模式？](#FB-09-CO-B-018)

**参考资源**：
- [patterns.dev - Compound Pattern](https://www.patterns.dev/react/compound-pattern/)
- [React 官方文档 - Context](https://zh-hans.react.dev/learn/passing-data-deeply-with-context)

**口头回答版**：
> 组合组件把 Tabs 拆成 Tabs.List、Tabs.Tab、Tabs.Panel 一班子组件，通过 Context 隐式共享激活状态，调用方用 JSX 自由嵌套组合。优势是布局自由、定制点不用变成层层 props，类似原生 select/option。实现上用 Context 而不是 cloneElement 递归克隆——克隆搞不定 Tab 被包裹的情况还丢 key；Context value 记得 useMemo，否则每次渲染全部消费者重渲染。纯展示无定制诉求的场景，配置式 API 反而更简洁。

---

---

<a id="FB-09-SC-A-008"></a>
### FB-09-SC-A-008：React/Vue 逻辑复用方案如何演进与选型？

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
- [FB-09-CO-B-018 React 高阶组件（HOC）体现了哪种设计模式？](#FB-09-CO-B-018)
- [FB-09-SC-A-006 在 React 项目中如何落地 Container/Presentational 分层？](#FB-09-SC-A-006)
- [FB-09-CO-A-004 为什么常说"组合优于继承"？](#FB-09-CO-A-004)

**参考资源**：
- [React 官方文档 - 自定义 Hook 复用逻辑](https://zh-hans.react.dev/learn/reusing-logic-with-custom-hooks)
- [Vue 官方文档 - 组合式函数](https://cn.vuejs.org/guide/reusability/composables.html)

**口头回答版**：
> 逻辑复用经历四代：mixin 直接合并但命名冲突、来源隐式；HOC 显式注入 props 但有嵌套地狱和 ref 不穿透；render props 来源清晰但 JSX 嵌套深；Hooks/Composables 把逻辑变成普通函数，扁平、类型友好、来源清晰，是当下默认选择。选型看复用什么：纯逻辑用 hooks，连渲染结构一起复用用 render props 或插槽，跨框架就把逻辑下沉成框架无关的服务层。hooks 不能复用渲染输出，这是它的边界。

---

---

<a id="FB-09-CA-A-003"></a>
### FB-09-CA-A-003：分析下面 HOC 代码的 props 合并结果与执行顺序。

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
- [FB-09-CO-B-018 React 高阶组件（HOC）体现了哪种设计模式？](#FB-09-CO-B-018)
- [FB-09-CA-A-001 分析下面 TypeScript 装饰器代码的输出顺序](#FB-09-CA-A-001)

**参考资源**：
- [React 官方文档 - JSX 展开属性](https://zh-hans.react.dev/learn/passing-props-to-a-component#forwarding-props-with-the-jsx-spread-syntax)

**口头回答版**：
> 用法 1 渲染 primary-md，用法 2 渲染 link-md，因为 JSX 展开属性后写的覆盖先写的，调用方显式传入的 props 优先级最高，HOC 注入的只是兜底。第二问输出 render A 再 render B：组合时 withLog('B') 先执行创建内层组件，但渲染时从外层开始，A 的函数体先跑。规律就是"组合内层先建、渲染外层先行"，和装饰器叠加的求值顺序一致。

---

---

<a id="FB-09-CO-A-019"></a>
### FB-09-CO-A-019："utils.js 垃圾桶"为什么是一种反模式？如何治理？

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
- [FB-09-CO-B-019 什么是上帝对象/上帝组件反模式？如何拆分？](#FB-09-CO-B-019)

**参考资源**：
- [knip - 查找未使用的导出与依赖](https://knip.dev/)
- [Refactoring Guru - 重构目录](https://refactoringguru.cn/refactoring)

**口头回答版**：
> utils.js 垃圾桶是"不知道放哪就丢进去"的产物，伤害在于内聚崩塌、可发现性差导致重复造轮子、死代码没人敢删、业务函数混进去造成循环依赖。治理上：纯函数无业务语义的才进共享 utils 并按主题拆文件，带业务语义的回到领域模块；准入要满足多领域使用、无业务语义、无副作用三条；存量用 knip 这类工具找死代码分批清理；评审里加准入检查防回潮。核心理念是按领域组织代码，而不是按"它是个工具函数"这种形态组织。
---

## 深入题（14 道）{#proficient}

**口头回答版**：
> "组合优于继承"是面向对象设计的重要原则。 组合表示"有一个"（HAS-A）关系，继承表示"是一个"（IS-A）关系。 当行为需要复用时，优先通过组合实现，而不是扩展继承链。 紧耦合：子类依赖父类实现细节。

<a id="FB-09-CO-P-001"></a>
### FB-09-CO-P-001：请详细解释 SOLID 原则，并说明如何在前端落地。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：09 设计模式
**标签**：SOLID、单一职责、开闭原则、里氏替换、接口隔离、依赖倒置
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请解释 SOLID 原则的五项内容，并针对每一项给出前端开发中的落地示例或反例。

**参考答案**：

SOLID 是面向对象设计的五大原则：

| 原则 | 含义 | 前端落地 |
|------|------|---------|
| S - 单一职责原则（SRP） | 一个类/模块只负责一件事 | 组件只负责渲染，逻辑抽成 Hooks/Composables |
| O - 开闭原则（OCP） | 对扩展开放，对修改关闭 | 表单校验规则用策略模式扩展，不修改校验器 |
| L - 里氏替换原则（LSP） | 子类应能替换父类而不影响正确性 | 组件 props 类型设计要兼容基类约束 |
| I - 接口隔离原则（ISP） | 客户端不应依赖它不需要的接口 | 组件 props 拆分，避免一个超大 Props 对象 |
| D - 依赖倒置原则（DIP） | 依赖抽象而非具体实现 | Service 依赖接口/抽象类型，便于 Mock 和替换 |

反例与修正：

- SRP 反例：一个组件同时处理 UI、请求、埋点、权限。
- OCP 反例：每新增图表类型就修改渲染函数中的 switch。
- LSP 反例：子组件 props 比父组件更严格，导致替换时报错。
- ISP 反例：一个通用表单组件 props 多达 30+。
- DIP 反例：组件内部直接调用 `axios` 实例。

**评分维度**：
- 完整说出五项原则（40%）
- 每项能给出前端示例（40%）
- 能识别常见反例（20%）

**常见错误**：
- 只背缩写，不理解含义
- 认为 SOLID 只适用于后端

**延伸追问**：
- React/Vue 组件是否违背 SRP？如何看待"一个组件一个职责"？
- 前端 TypeScript 中如何用类型系统辅助 ISP 和 DIP？

**参考资源**：
- [SOLID Principles - MDN Glossary](https://developer.mozilla.org/en-US/docs/Glossary/SOLID)

**口头回答版**：
> SOLID 是面向对象设计的五大原则： | 原则 | 含义 | 前端落地 | |------|------|---------| | S - 单一职责原则（SRP） | 一个类/模块只负责一件事 | 组件只负责渲染，逻辑抽成 Hooks/Composables |

---

<a id="FB-09-CO-P-002"></a>
### FB-09-CO-P-002：如何理解 DRY、KISS、YAGNI 原则？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：09 设计模式
**标签**：DRY、KISS、YAGNI、代码简洁、过度设计
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 DRY、KISS、YAGNI 三条原则，并说明它们之间的平衡关系。

**参考答案**：

| 原则 | 含义 | 实践要点 |
|------|------|---------|
| DRY - Don't Repeat Yourself | 不要重复自己 | 提取公共逻辑，但避免为了消除重复而强行抽象 |
| KISS - Keep It Simple, Stupid | 保持简单 | 选择最简洁、可读的实现，避免过度设计 |
| YAGNI - You Aren't Gonna Need It | 你不需要它 | 只实现当前需求，不预设未来功能 |

平衡关系：

1. DRY 不是消灭所有重复：有时适度的重复（如两个业务线相似的校验）比错误抽象更清晰。
2. KISS 反对过度设计：不要为了使用设计模式而使用设计模式。
3. YAGNI 防止镀金：不要提前实现可能用不到的功能。

前端实践：

- DRY：提取通用 Hooks、工具函数、组件。
- KISS：优先使用简单组件和函数，避免不必要的抽象层。
- YAGNI：不要为"未来可能支持主题切换"提前写 10 套主题系统。

**评分维度**：
- 准确解释三条原则（50%）
- 说明平衡与反模式（30%）
- 能举前端实例（20%）

**常见错误**：
- 机械追求"零重复"，导致错误抽象
- 以"未来扩展"为由过度设计

**延伸追问**：
- DRY 和"偶然的重复"有什么区别？
- 如何在代码评审中判断一段代码是否过度设计？

**参考资源**：
- [The Pragmatic Programmer - DRY](https://pragprog.com/titles/tpp20/the-pragmatic-programmer-20th-anniversary-edition/)

**口头回答版**：
> | 原则 | 含义 | 实践要点 | |------|------|---------| | DRY - Don't Repeat Yourself | 不要重复自己 | 提取公共逻辑，但避免为了消除重复而强行抽象 | | KISS - Keep It Simple, Stupid | 保持简单 | 选择最简洁、可读的实现，避免过度设计 |

---

<a id="FB-09-CD-P-001"></a>
### FB-09-CD-P-001：用装饰器模式实现日志记录和权限校验。

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：09 设计模式
**标签**：装饰器模式、AOP、高阶函数、权限控制
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请用装饰器模式实现两个通用装饰器：
1. `withLog`：在函数执行前后打印日志。
2. `withAuth`：在执行前校验用户权限，无权限则抛出错误。
要求装饰器可以组合使用。

**参考答案**：

装饰器模式通过高阶函数动态增强原函数功能，同时保持原函数签名。

```js
function withLog(fn) {
  return function(...args) {
    console.log(`[LOG] call ${fn.name} with`, args);
    const result = fn.apply(this, args);
    console.log(`[LOG] ${fn.name} return`, result);
    return result;
  };
}

function withAuth(roles) {
  return function(fn) {
    return function(...args) {
      // 假设从上下文中获取当前用户角色
      const currentRole = getCurrentUserRole();
      if (!roles.includes(currentRole)) {
        throw new Error('Permission denied');
      }
      return fn.apply(this, args);
    };
  };
}

// 使用
function getOrderList(userId) {
  return [{ id: 1 }];
}

const protectedGetOrderList = withLog(withAuth(['admin', 'editor'])(getOrderList));
protectedGetOrderList(100);
```

组合顺序注意：

- 内层先执行 `withAuth`，外层再执行 `withLog`，可记录权限校验失败。
- 顺序可调整，根据需求决定是记录原函数还是完整调用链。

**评分维度**：
- 正确实现两个装饰器（40%）
- 支持组合使用（30%）
- 保持原函数签名与 this（30%）

**常见错误**：
- 装饰器丢失原函数名或 this 指向
- 组合顺序错误导致权限校验未被日志记录

**延伸追问**：
- 如何用 ES Decorator 语法实现类方法装饰器？
- 装饰器链过长时如何调试和追踪？

**相关题目**：
- [FB-09-CO-B-008 什么是装饰器模式](#FB-09-CO-B-008)

**参考资源**：
- [Refactoring Guru - Decorator](https://refactoringguru.cn/design-patterns/decorator)

**口头回答版**：
> 装饰器模式通过高阶函数动态增强原函数功能，同时保持原函数签名。 - 内层先执行 withAuth，外层再执行 withLog，可记录权限校验失败。 - 顺序可调整，根据需求决定是记录原函数还是完整调用链。

---

<a id="FB-09-CD-P-002"></a>
### FB-09-CD-P-002：用 Proxy 实现一个简易的响应式系统。

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：09 设计模式
**标签**：Proxy、响应式、依赖收集、发布订阅
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请用 ES6 Proxy 实现一个简易响应式系统 `reactive(obj)`，支持在数据变化时自动执行依赖函数，并说明与 Vue 3 响应式系统的异同。

**参考答案**：

核心思路：利用 Proxy 拦截 get/set，通过 Effect 收集依赖，数据变化时触发 Effect。

```js
let activeEffect = null;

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

const targetMap = new WeakMap();

function track(target, key) {
  if (!activeEffect) return;
  let depsMap = targetMap.get(target);
  if (!depsMap) targetMap.set(target, (depsMap = new Map()));
  let dep = depsMap.get(key);
  if (!dep) depsMap.set(key, (dep = new Set()));
  dep.add(activeEffect);
}

function trigger(target, key) {
  const depsMap = targetMap.get(target);
  if (!depsMap) return;
  const dep = depsMap.get(key);
  if (dep) dep.forEach(effect => effect());
}

function effect(fn) {
  activeEffect = fn;
  fn();
  activeEffect = null;
}

// 使用
const state = reactive({ count: 0 });
effect(() => console.log(state.count));
state.count++; // 输出 1
```

与 Vue 3 的差异：

- Vue 3 使用 WeakMap + Map + Set 的依赖收集结构，并支持嵌套对象、数组、Map、Set。
- Vue 3 通过 `effect` 调度器实现异步批量更新。
- Vue 3 还处理了深度响应式、只读、shallow 等变体。

**评分维度**：
- 正确实现 Proxy 拦截（30%）
- 实现依赖收集与触发（40%）
- 说明与 Vue 3 的差异（30%）

**常见错误**：
- 未处理嵌套对象（浅响应式）
- 依赖收集时未判断 activeEffect 是否存在
- 忽略数组、Map、Set 等特殊对象

**延伸追问**：
- 如何处理嵌套对象的响应式？
- 如果同一个 effect 中多次读取同一属性，依赖会重复收集吗？如何避免？

**相关题目**：
- [FB-09-CO-B-007 什么是代理模式](#FB-09-CO-B-007)

**参考资源**：
- [Vue.js - Reactivity in Depth](https://vuejs.org/guide/extras/reactivity-in-depth.html)

**口头回答版**：
> 核心思路：利用 Proxy 拦截 get/set，通过 Effect 收集依赖，数据变化时触发 Effect。 与 Vue 3 的差异： - Vue 3 使用 WeakMap + Map + Set 的依赖收集结构，并支持嵌套对象、数组、Map、Set。 - Vue 3 通过 effect 调度器实现异步批量更新。

---

<a id="FB-09-CO-P-003"></a>
### FB-09-CO-P-003：前端开发中有哪些常见的设计反模式？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：09 设计模式
**标签**：反模式、过度设计、上帝对象、面条代码
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请列举前端开发中常见的设计反模式（Anti-patterns），并说明它们的危害与改进方向。

**参考答案**：

常见前端反模式：

| 反模式 | 表现 | 危害 | 改进方向 |
|--------|------|------|---------|
| 上帝对象/组件 | 一个对象/组件负责过多职责 | 难以维护、测试困难 | 拆分职责，遵循 SRP |
| 面条代码 | 大量嵌套 if/else、回调地狱 | 可读性差、易出错 | 使用策略模式、Promise/async-await |
| 过度设计 | 为简单问题引入复杂抽象 | 开发效率低、理解成本高 | YAGNI，保持简单 |
| 过早抽象 | 只看到一次重复就强行抽象 | 抽象不稳定、修改成本高 | 等待三次重复法则 |
| 巨型 Props | 组件依赖几十上百个 props | 接口臃肿、类型难以维护 | 拆分组件、使用 Context/组合 |
| Prop Drilling | 通过多层 props 传递数据 | 中间组件被迫了解无关数据 | Context、状态管理、组合 |
| 回调地狱 | 多层嵌套回调 | 可读性差、错误处理困难 | Promise、async/await |
| 魔法字符串/数字 | 硬编码散落各处 | 维护困难、易出错 | 常量、枚举、配置中心 |

危害总结：

1. 降低可读性和可维护性。
2. 增加 Bug 率和回归成本。
3. 阻碍团队协作和新人上手。

**评分维度**：
- 列举 4 种以上反模式（40%）
- 说明危害（30%）
- 给出改进方向（30%）

**常见错误**：
- 只背名词，说不出具体表现
- 把合理的设计模式误认为是反模式

**延伸追问**：
- 你如何在代码评审中发现和预防反模式？
- 什么时候"复制粘贴"比抽象更合理？

**参考资源**：
- [Refactoring Guru - AntiPatterns](https://refactoringguru.cn/design-patterns/antipatterns)

**口头回答版**：
> | 反模式 | 表现 | 危害 | 改进方向 | |--------|------|------|---------| | 上帝对象/组件 | 一个对象/组件负责过多职责 | 难以维护、测试困难 | 拆分职责，遵循 SRP | | 面条代码 | 大量嵌套 if/else、回调地狱 | 可读性差、易出错 | 使用策略模式、Promise/async-await |

---

<a id="FB-09-CO-P-004"></a>
### FB-09-CO-P-004：设计模式通常分为哪几类？每类列举 2-3 个常用模式。

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：09 设计模式
**标签**：创建型模式、结构型模式、行为型模式、模式分类
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 GoF 设计模式的三大分类，并每类列举 2-3 个前端开发中常用的模式。

**参考答案**：

GoF 设计模式通常分为三类：

1. **创建型模式（Creational Patterns）**：关注对象创建机制，提升代码灵活性和复用性。
   - 单例模式（Singleton）
   - 工厂方法模式（Factory Method）
   - 抽象工厂模式（Abstract Factory）
   - 建造者模式（Builder）
   - 原型模式（Prototype）

2. **结构型模式（Structural Patterns）**：关注类和对象的组合方式，形成更大的结构。
   - 装饰器模式（Decorator）
   - 代理模式（Proxy）
   - 适配器模式（Adapter）
   - 外观模式（Facade）
   - 组合模式（Composite）
   - 桥接模式（Bridge）
   - 享元模式（Flyweight）

3. **行为型模式（Behavioral Patterns）**：关注对象间的通信和职责分配。
   - 观察者模式（Observer）
   - 发布订阅模式（Pub-Sub）
   - 策略模式（Strategy）
   - 命令模式（Command）
   - 迭代器模式（Iterator）
   - 状态模式（State）
   - 模板方法模式（Template Method）
   - 责任链模式（Chain of Responsibility）

前端常用模式：

- 创建型：单例、工厂、建造者（复杂表单配置）。
- 结构型：装饰器（HOC/AOP）、代理（Proxy 响应式）、适配器（接口兼容）。
- 行为型：观察者/发布订阅（事件总线）、策略（校验/促销）、命令（撤销重做）、迭代器（遍历协议）。

**评分维度**：
- 准确说出三大分类（30%）
- 每类列举 2-3 个模式（40%）
- 能关联前端应用（30%）

**常见错误**：
- 将模式分错类别
- 只知道模式名称，说不出分类

**延伸追问**：
- 职责链模式在前端有哪些应用？
- 享元模式如何优化大量相似对象的性能？

**参考资源**：
- [Refactoring Guru - Design Patterns Catalog](https://refactoringguru.cn/design-patterns/catalog)

**口头回答版**：
> GoF 设计模式通常分为三类： 创建型模式（Creational Patterns）：关注对象创建机制，提升代码灵活性和复用性。 - 单例模式（Singleton） - 工厂方法模式（Factory Method）

---

<a id="FB-09-SC-P-001"></a>
### FB-09-SC-P-001：如何设计一个可扩展的电商促销计算引擎？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：09 设计模式
**标签**：策略模式、工厂模式、规则引擎、电商、扩展性
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
某电商平台需要支持多种促销活动：满减、折扣、秒杀、拼团、会员价。促销规则可能叠加或互斥。请设计一个可扩展的促销计算引擎。

**参考答案**：

核心设计：策略模式 + 工厂模式 + 责任链/组合模式。

1. **策略模式**：每种促销规则封装为独立策略。
2. **工厂模式**：根据促销类型创建对应策略实例。
3. **规则引擎**：定义优先级、互斥与叠加规则。
4. **组合模式**：支持多个促销组合计算。

```js
// 策略接口
class PromotionStrategy {
  isApplicable(order) { return false; }
  calculate(order) { return order.amount; }
}

class FullReductionStrategy extends PromotionStrategy {
  constructor(threshold, reduction) {
    super();
    this.threshold = threshold;
    this.reduction = reduction;
  }
  isApplicable(order) { return order.amount >= this.threshold; }
  calculate(order) { return order.amount - this.reduction; }
}

class DiscountStrategy extends PromotionStrategy {
  constructor(rate) { super(); this.rate = rate; }
  calculate(order) { return order.amount * this.rate; }
}

// 工厂
class PromotionFactory {
  static create(config) {
    switch (config.type) {
      case 'fullReduction': return new FullReductionStrategy(config.threshold, config.reduction);
      case 'discount': return new DiscountStrategy(config.rate);
      default: throw new Error('Unknown promotion type');
    }
  }
}

// 引擎
class PromotionEngine {
  constructor(rules) {
    this.rules = rules.map(PromotionFactory.create);
  }
  execute(order) {
    return this.rules
      .filter(r => r.isApplicable(order))
      .reduce((amount, rule) => rule.calculate({ ...order, amount }), order.amount);
  }
}
```

扩展性考虑：

1. 新促销类型：新增策略类并在工厂注册。
2. 互斥规则：在引擎中维护互斥表。
3. 优先级：对规则排序后依次计算。
4. 配置化：促销规则由运营后台配置 JSON。

**评分维度**：
- 选择合适设计模式（30%）
- 实现可扩展的策略结构（30%）
- 处理叠加/互斥/优先级（30%）
- 代码结构与可维护性（10%）

**常见错误**：
- 用大量 if/else 处理促销规则
- 忽略规则的优先级和互斥关系
- 引擎与策略职责划分不清

**延伸追问**：
- 如果促销规则需要访问用户画像、库存等外部数据，如何设计依赖？
- 如何保证计算引擎的性能？

**参考资源**：
- [Refactoring Guru - Strategy](https://refactoringguru.cn/design-patterns/strategy)

**口头回答版**：
> 核心设计：策略模式 + 工厂模式 + 责任链/组合模式。 策略模式：每种促销规则封装为独立策略。 工厂模式：根据促销类型创建对应策略实例。 规则引擎：定义优先级、互斥与叠加规则。

---
<a id="FB-09-CO-P-005"></a>
### FB-09-CO-P-005：前端框架中体现了哪些设计模式？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：前端框架、设计模式、React、Vue
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请结合 React/Vue 说明常见设计模式的应用。

**参考答案**：

React 中的体现：

1. 组合模式：组件树本身即组合结构，`children` / render props 用组合替代继承完成复用——React 官方明确表示在 Facebook 数千个组件中没遇到需要类继承的场景。
2. 装饰器模式：HOC（`withRouter`、`connect`）、`React.memo`、`forwardRef` 都是在不改动原组件的前提下叠加能力。
3. 策略模式：渲染器可替换（react-dom / react-native / react-three-fiber 共用 reconciler，宿主渲染策略不同）；Hooks 内不同 effect 的调度策略。
4. 观察者模式：`useEffect` 订阅依赖变化、Context 的订阅-通知。
5. 依赖注入：Context 把主题、用户信息等服务注入深层组件，免层层 props 透传。
6. 享元/复用思想：Fiber 双缓存树复用上次的 workInProgress 节点，避免每帧重建。

Vue 中的体现：

1. 观察者模式：Vue 2 的 Dep/Watcher 依赖收集与派发更新。
2. 代理模式：Vue 3 用 `Proxy` 拦截响应式对象的 get/set。
3. 发布订阅：`emit`/`on` 组件通信、Pinia 的 `$subscribe`。
4. 模板方法：固定的生命周期钩子序列（`setup → mounted → updated → unmounted`），开发者只填钩子。
5. 依赖注入：`provide`/`inject`，插件系统 `app.use()` 统一注入全局能力。
6. 享元/缓存：`keep-alive` 缓存组件实例避免重建。

分析深度（专家档加分项）：不只列名字，还要说出"模式解决了框架的什么问题"——如 Proxy 替代 `Object.defineProperty` 是因为后者无法监听新增属性和数组下标；Context/​provide-inject 解决的是跨层级依赖传递而非状态管理本身。


**评分维度**：
- React（40%）：HOC/Hook/Context/组合
- Vue（40%）：响应式/指令/插槽/provide-inject
- 分析深度（20%）：能举例说明

**常见错误**：
- 只罗列模式名称没有结合框架
- 把框架所有特性都说成是单例模式
- 混淆观察者模式和发布订阅模式在前端的具体体现

**口头回答版**：
> 前端框架中体现了组合、装饰器、观察者、代理、依赖注入等多种设计模式。

<a id="FB-09-CO-P-006"></a>
### FB-09-CO-P-006：什么是依赖注入与 IoC 容器？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：依赖注入、IoC、控制反转、设计模式
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明依赖注入的作用和前端应用场景。

**参考答案**：

一句话回答：DI 把"创建依赖"的责任从对象内部移到外部；IoC 容器进一步把"创建 + 组装 + 生命周期管理"统一接管，调用方只声明需要什么，不关心怎么来。

概念层次（从原则到实现）：依赖倒置（DIP，原则）→ 控制反转（IoC，思想：对象创建的控制权交给外部）→ 依赖注入（DI，实现手段：构造注入 / Setter 注入）→ IoC 容器（工程设施：注册、解析、缓存、生命周期）。

一个最小可用的 IoC 容器：

```js
class Container {
  constructor() { this.factories = new Map(); this.singletons = new Map(); }
  register(token, factory, { singleton = true } = {}) {
    this.factories.set(token, { factory, singleton });
  }
  resolve(token) {
    const entry = this.factories.get(token);
    if (!entry) throw new Error(`unregistered: ${token}`);
    if (entry.singleton) {
      if (!this.singletons.has(token)) {
        this.singletons.set(token, entry.factory(this));
      }
      return this.singletons.get(token);
    }
    return entry.factory(this);
  }
}

const c = new Container();
c.register('http', () => createHttpClient());
c.register('userService', (c) => new UserService(c.resolve('http'))); // 依赖由容器组装
const svc = c.resolve('userService');
```

容器管理的核心是生命周期：

- singleton：全局一份（配置、连接）。
- transient：每次解析新建（一次性任务对象）。
- scoped：某个作用域内一份（SSR 的请求级作用域——避免跨请求串数据）。

前端落地：Angular 的分层 Injector 是最完整的实现（模块级/组件级注入器树）；Vue 的 `provide/inject`、React 的 Context 是轻量 DI；TS 项目可用 tsyringe / InversifyJS 获得装饰器风格的容器。

工程收益（这也是它存在的理由）：依赖关系显式化（看构造函数即知依赖）；测试时注入 mock 无需 hack 模块加载；替换实现（如切换请求库、灰度新 Service）只改注册处。



**评分维度**：
- 依赖注入（40%）：外部传入依赖
- IoC 容器（30%）：管理依赖生命周期
- 前端应用（30%）：Angular/Vue/React DI

**常见错误**：
- 所有依赖都通过全局单例获取
- DI 配置过于复杂导致可读性下降
- 测试时不利用 DI 注入 mock

**口头回答版**：
> 依赖注入将依赖外部化，降低耦合，IoC 容器管理依赖，前端框架如 Angular、Vue、React 都支持。

<a id="FB-09-CO-P-007"></a>
### FB-09-CO-P-007：状态模式与状态机有什么区别？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：状态模式、状态机、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明状态模式的结构和有限状态机的应用场景。

**参考答案**：

一句话回答：有限状态机（FSM）是一个数学模型——定义状态集合、事件和转移规则；状态模式是一种 OOP 实现手段——把每个状态封装成类、由 Context 委托行为。状态模式可以用来实现状态机，但状态机不依赖状态模式（一张转移表也行）。

概念对比：

| 维度 | 状态模式 | 有限状态机 |
|------|---------|-----------|
| 本质 | GoF 行为型设计模式 | 计算模型（状态、事件、转移、动作） |
| 关注点 | 用多态消除状态相关的 if/else，行为随状态切换 | 显式声明"什么状态 + 什么事件 → 什么新状态" |
| 非法转移 | 靠各状态类自己约定，容易漏 | 转移表白名单制，未声明的转移天然被拒绝 |
| 前端形态 | 每状态一个类/对象，Context 持有当前状态 | XState、转移表对象 |

为什么前端更需要"状态机思维"：UI 状态用布尔量组合表达时（`isLoading / isError / isEmpty`），2ⁿ 种组合里大量是非法态（loading 和 error 同时为 true）；FSM 把状态收敛为有限枚举（`idle | loading | success | failure`），非法组合在类型层面就不存在，转移路径可穷举、可测试、可视化（XState 的 statechart 图）。

```js
// 用转移表实现 FSM（不需要类层级，前端更常用）
const machine = {
  state: 'idle',
  transitions: {
    idle:    { fetch: 'loading' },
    loading: { resolve: 'success', reject: 'failure' },
    success: { fetch: 'loading' },
    failure: { retry: 'loading' }
  },
  send(event) {
    const next = this.transitions[this.state]?.[event];
    if (!next) throw new Error(`非法转移: ${this.state} + ${event}`);
    this.state = next;
    return this.state;
  }
};
machine.send('fetch');  // loading
machine.send('resolve'); // success
```

典型应用：订单/审批流转、播放器（播放/暂停/缓冲/结束）、表单分步向导、WebSocket 连接状态管理。

选型建议：状态少（≤3）且转移简单时，状态模式的类层级是过度设计，一个枚举 + 转移表更划算；状态多、转移复杂、需要可视化和严格约束时上 XState。



**评分维度**：
- 状态模式（40%）：状态类封装行为
- 状态机（40%）：状态、事件、转移
- 应用（20%）：订单、播放器

**常见错误**：
- 状态转移规则分散在业务代码中
- 为每个小状态都创建类导致过度设计
- 没有处理无效状态转移

**口头回答版**：
> 状态模式将状态行为封装，状态机定义状态转移；前端常用于订单、播放器、表单等状态流转。

<a id="FB-09-CO-P-008"></a>
### FB-09-CO-P-008：组合模式在前端组件树中如何应用？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：组合模式、组件树、递归、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明组合模式如何统一处理单个对象和组合对象。

**参考答案**：

一句话回答：组合模式让叶子节点和容器节点实现同一接口，客户端无需区分"单个对象"还是"一棵树"，统一遍历/渲染——前端组件树是它的天然形态。

在组件树中的体现：

1. 统一接口：`Tree` 和 `TreeNode`、`Menu` 和 `MenuItem`、`Form` 和 `FormItem`，容器与叶子接收一致的 props，叶子可以出现在任何容器位置。
2. 递归渲染：容器节点把 children 原样交给同一渲染逻辑，天然处理任意深度嵌套。

```jsx
// TreeNode 既是叶子也是容器：children 为空时是叶子，非空时递归渲染
function TreeNode({ label, children }) {
  return (
    <li>
      <span>{label}</span>
      {children?.length > 0 && (
        <ul>
          {children.map(node => <TreeNode key={node.label} {...node} />)}
        </ul>
      )}
    </li>
  );
}

function Tree({ data }) {
  return <ul>{data.map(node => <TreeNode key={node.label} {...node} />)}</ul>;
}
```

数据驱动版本：JSON schema 渲染器是组合模式的极致——整棵 UI 树由一份递归的 JSON 描述，渲染器对叶子（Input）和容器（Card、Tabs）走同一套分发逻辑，低代码平台的核心机制即在于此。

落地注意：

1. 递归必须有明确的终止条件（children 为空），否则无限递归。
2. 层级深 + 数据大时要注意渲染性能：节点级 `memo`、按需展开（虚拟化树）、key 稳定性。
3. 组合模式适用于"客户端要对整体与部分做一致操作"的场景；如果叶子和容器的操作集完全不同，强套统一接口反而扭曲设计。


**评分维度**：
- 统一接口（40%）：一致处理叶子和容器
- 组件树（40%）：Menu/Tree 等递归组件
- 递归渲染（20%）：children 递归

**常见错误**：
- 叶子组件和容器组件接口不一致
- 递归没有终止条件
- 在不需要统一操作的场景强行组合

**口头回答版**：
> 组合模式统一处理叶子和容器，前端组件树如 Menu、Tree 都体现了该模式。

<a id="FB-09-CO-P-009"></a>
### FB-09-CO-P-009：责任链模式适合什么场景？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：责任链、审批流、中间件、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明责任链模式的结构和前端应用。

**参考答案**：

一句话回答：责任链模式让多个处理者依次获得处理请求的机会，每个节点决定"自己处理"或"传给下一个"，发送方无需知道最终由谁处理。

结构：Handler 持有 `next` 引用，暴露 `handle(request)`；请求沿链传递直到被处理或到达链尾。

前端应用：

1. Koa/Express 中间件：洋葱模型——请求依次穿过日志、鉴权、body 解析、路由，每个中间件可短路（如鉴权失败直接 401）或放行 `await next()`。
2. axios 拦截器：请求/响应沿拦截器链传递，统一注入 token、统一错误转换。
3. 审批/工单流转：按金额或级别逐级上抛（职责链最字面的应用）。
4. 表单校验链：同步格式校验 → 异步服务端查重 → 业务规则校验，逐级深入、失败即停。
5. DOM 事件流：事件冒泡本质是一条责任链——事件从 target 沿祖先链传递，任何节点可 `stopPropagation` 中断。

```js
// 链式处理：每个节点可处理、可传递、可短路
function createChain(handlers) {
  return function dispatch(request) {
    let index = -1;
    function next(i) {
      if (i <= index) throw new Error('next() 被重复调用');
      index = i;
      const handler = handlers[i];
      if (handler) handler(request, () => next(i + 1));
    }
    next(0);
  };
}
```

落地注意：链尾必须有兜底（未被任何节点处理的请求要有明确去向）；链过长会让一次请求的流向跨多个文件，调试成本高——需要日志标注每个节点的进出；节点之间应保持无状态或通过 request 上下文传数据，避免节点直接互相引用造成隐性依赖。


**评分维度**：
- 链式传递（40%）：请求沿链传递
- 解耦（30%）：发送方和处理方解耦
- 前端场景（30%）：拦截器、中间件

**常见错误**：
- 链过长导致调试困难
- 没有处理链尾未被处理的情况
- 链中节点直接互相依赖

**口头回答版**：
> 责任链模式让请求沿处理链传递，前端常用于请求拦截器、中间件和审批流。

<a id="FB-09-CO-P-010"></a>
### FB-09-CO-P-010：备忘录模式在前端有哪些应用？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：备忘录模式、快照、撤销、设计模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明备忘录模式的作用及前端应用。

**参考答案**：

一句话回答：备忘录模式在不破坏封装的前提下捕获并保存对象的内部状态，以便之后恢复——前端的撤销/重做、草稿保存、时间旅行调试都是它的应用。

三个角色：

- Originator（原发器）：拥有状态的对象，能创建备忘录（快照）并从中恢复。
- Memento（备忘录）：状态的只读快照，外部不可修改，保护封装。
- Caretaker（负责人）：保管快照栈，决定何时保存/回滚，但不查看快照内容。

前端应用：

1. 撤销/重做（快照式）：编辑器每次操作后存一份文档快照，undo 即恢复上一份。与命令模式对比：命令模式存"操作 + 逆操作"（增量、省内存，但要求每个操作可逆）；备忘录存"完整状态"（实现简单、恢复可靠，但占内存）。

```js
class EditorHistory {
  constructor(limit = 50) { this.snapshots = []; this.limit = limit; }
  save(state) {
    this.snapshots.push(structuredClone(state));
    if (this.snapshots.length > this.limit) this.snapshots.shift(); // 控制内存
  }
  undo(current) {
    if (this.snapshots.length === 0) return current;
    return this.snapshots.pop();
  }
}
```

2. 表单草稿：定时把表单状态序列化到 `localStorage`，刷新/误关后恢复。
3. 时间旅行调试：Redux DevTools 回放历史 state——严格说是"备忘录 + 命令（action 日志）"的混合体。
4. 路由/向导回退：分步表单保存每步状态，支持回到任意一步。

内存控制是实战关键：快照数量要设上限（LRU 淘汰）；大对象优先用结构共享的不可变数据（Immer 的 persistent data structure），让相邻快照共享未变化的子树，内存从 O(n×状态大小) 降到接近 O(n×变化量)——这也是 Redux 生态天然适合做时间旅行的原因。



**评分维度**：
- 捕获状态（40%）：保存对象内部状态
- 恢复（30%）：回滚到之前状态
- 前端场景（30%）：撤销、草稿、时间旅行

**常见错误**：
- 保存整个应用状态导致内存爆炸
- 备忘录暴露对象私有状态破坏封装
- 没有限制快照数量

**口头回答版**：
> 备忘录模式保存对象状态以便恢复，前端用于撤销、草稿和时间旅行，需注意内存控制。

<a id="FB-09-CO-P-011"></a>
### FB-09-CO-P-011：桥接模式解决了什么问题？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：09 设计模式
**标签**：桥接模式、抽象与实现、设计模式
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明桥接模式如何分离抽象和实现。

**参考答案**：

一句话回答：桥接模式把"抽象"和"实现"拆成两个独立变化的维度，通过组合（而非继承）连接，避免 m×n 的类爆炸——m 种抽象 × n 种实现，从 m×n 个子类变成 m+n 个类。

问题来源：当一个概念有两个变化维度时，用继承表达会爆炸。例如图表有 3 种类型（柱状/折线/饼图）× 2 种渲染器（Canvas/SVG），继承要 6 个子类，加一个维度组合数翻倍；桥接后 `Chart` 持有 `Renderer` 引用，两个维度各自演化。

```js
// 实现维度：渲染器
class CanvasRenderer {
  renderBar(data) { /* 用 Canvas 画柱状 */ }
}
class SvgRenderer {
  renderBar(data) { /* 用 SVG 画柱状 */ }
}

// 抽象维度：图表类型，持有渲染器引用
class BarChart {
  constructor(renderer) { this.renderer = renderer; }
  draw(data) { this.renderer.renderBar(data); }
}

new BarChart(new CanvasRenderer()).draw([1, 2, 3]); // 两个维度自由组合
```

前端应用场景：

1. 图表库：图表类型 × 渲染后端（Canvas/SVG/WebGL），ECharts 的 Canvas/SVG 双渲染器就是这个思路。
2. 跨端组件库：组件 API（抽象）× 平台实现（DOM / React Native / 小程序），一套组件接口适配多端。
3. 编辑器：文档模型 × 渲染层（DOM 渲染 / Canvas 渲染 / 导出 PDF）。

与适配器模式的区别（高频追问）：桥接是事前设计——抽象和实现从设计之初就分离、各自演化；适配器是事后补救——两个已存在的不兼容接口之间做转换。简单说：桥接面向未来变化，适配器面向历史包袱。

适用边界：只有一个变化维度时桥接是过度设计；两个维度且都在持续扩展时收益最大。


**评分维度**：
- 抽象与实现分离（50%）：独立变化
- 多维度（30%）：类型与渲染器组合
- 前端场景（20%）：跨平台渲染

**常见错误**：
- 抽象和实现仍强耦合
- 为每种组合创建子类导致类爆炸
- 把桥接模式和适配器模式混淆

**口头回答版**：
> 桥接模式分离抽象与实现，使它们独立变化，适合多维度变化的渲染器/平台适配。
---

## 架构题（13 道）{#architect}

**口头回答版**：
> 核心设计：策略模式 + 工厂模式 + 责任链/组合模式。 策略模式：每种促销规则封装为独立策略。 工厂模式：根据促销类型创建对应策略实例。 规则引擎：定义优先级、互斥与叠加规则。

<a id="FB-09-SD-R-001"></a>
### FB-09-SD-R-001：设计一个前端跨页面/跨 iframe 的事件总线。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：09 设计模式
**标签**：发布订阅、事件总线、跨页面通信、BroadcastChannel、架构设计
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个前端事件总线，支持：
1. 同一页面内组件间通信。
2. 跨页面/跨 iframe 通信。
3. 支持命名空间、通配符订阅、消息持久化与离线重放。
请说明核心模块、数据流和关键技术选型。

**参考答案**：

核心架构：

```
Publisher -> Local EventBus -> Transport Layer -> Remote EventBus -> Subscriber
```

核心模块：

1. **EventBus（本地总线）**：内存中的发布订阅中心。
2. **Transport（传输层）**：负责跨页面消息传递。
   - 同源页面：`BroadcastChannel` / `window.postMessage`
   - 跨域 iframe：`postMessage` + origin 校验
3. **Namespace（命名空间）**：避免事件冲突，如 `app:module:event`。
4. **Wildcard Matcher（通配符匹配）**：支持 `app:*:login` 订阅。
5. **Persistence（持久化层）**：`localStorage` / `IndexedDB` 存储离线消息。
6. **Replay Service（重放服务）**：订阅者重新上线时按时间窗口重放消息。

关键技术选型：

- 实时通信：`BroadcastChannel`（现代浏览器），兼容性 fallback 到 `storage` 事件。
- 序列化：结构化克隆算法，避免循环引用；敏感数据加密。
- 安全性：校验 `event.origin`，白名单机制，防止 CSRF/XSS。
- 性能：消息去重、限流、订阅索引。

数据流：

1. 发布事件到本地总线。
2. 本地订阅者立即响应。
3. Transport 序列化事件并广播到远端。
4. 远端总线接收后路由到对应订阅者。
5. 若订阅者离线，事件写入持久化队列。

```js
class CrossPageEventBus {
  constructor(channelName) {
    this.localBus = new EventBus();
    this.channel = new BroadcastChannel(channelName);
    this.channel.onmessage = (e) => this.localBus.emit(e.data.topic, e.data.payload);
  }
  emit(topic, payload) {
    this.localBus.emit(topic, payload);
    this.channel.postMessage({ topic, payload, ts: Date.now() });
  }
  on(topic, cb) { return this.localBus.on(topic, cb); }
}
```

**评分维度**：
- 本地与远程通信分层设计（30%）
- 命名空间、通配符、持久化设计（30%）
- 安全性与兼容性考虑（25%）
- 可扩展性与性能（15%）

**常见错误**：
- 只考虑同页面通信，忽略跨页面
- 未做 origin 校验导致安全风险
- 持久化消息无限增长

**延伸追问**：
- 如何保证跨页面消息的顺序性？
- 如果页面关闭，未送达的消息如何处理？

**相关题目**：
- [FB-09-CD-A-002 手写一个发布订阅事件总线](#FB-09-CD-A-002)

**参考资源**：
- [MDN - BroadcastChannel](https://developer.mozilla.org/en-US/docs/Web/API/Broadcast_Channel_API)

**口头回答版**：
> EventBus（本地总线）：内存中的发布订阅中心。 Transport（传输层）：负责跨页面消息传递。 - 同源页面：BroadcastChannel / window.postMessage - 跨域 iframe：postMessage + origin 校验

---

<a id="FB-09-SC-R-001"></a>
### FB-09-SC-R-001：在设计大型前端组件库时，你会如何运用设计模式？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：09 设计模式
**标签**：组件库、设计模式、组合、插件化、可扩展性
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请结合设计模式，阐述如何设计一个大型前端组件库，使其具备良好的可扩展性、可维护性和一致性。

**参考答案**：

大型组件库中可运用的设计模式：

1. **组合模式（Composite）**：
   - 复杂组件由原子组件组合而成，如 Form = FormItem + Input + Button。
   - 统一渲染接口，支持嵌套结构。

2. **策略模式（Strategy）**：
   - 校验规则、尺寸适配、主题计算。
   - 不同平台（PC/Mobile）的交互策略切换。

3. **观察者模式/发布订阅（Observer/Pub-Sub）**：
   - 组件间事件通信。
   - 表单字段联动。

4. **装饰器模式（Decorator）**：
   - 高阶组件增强功能（如 `withLoading`、`withLocale`）。
   - AOP 实现埋点、日志、权限。

5. **工厂模式（Factory）**：
   - 根据配置生成不同变体组件。
   - 图标库按需加载。

6. **外观模式（Facade）**：
   - 封装复杂 DOM 操作或动画库 API。
   - 提供简洁的组件调用入口。

7. **单例模式（Singleton）**：
   - 全局配置、主题、消息通知实例。

8. **依赖注入（DI）**：
   - 通过 Context 注入主题、国际化、表单实例。

一致性保障：

- 设计令牌（Design Tokens）。
- 统一的组件 API 规范。
- 主题与变体系统。

扩展性保障：

- 插件化架构。
- 插槽（slot）/ render props。
- CSS-in-JS 或 CSS 变量主题系统。

**评分维度**：
- 能选择 3 种以上合适模式（30%）
- 结合组件库场景说明（30%）
- 体现一致性与扩展性设计（25%）
- 考虑工程化和维护成本（15%）

**常见错误**：
- 堆砌设计模式，不考虑实际场景
- 忽略组件库的一致性和文档
- 过度抽象导致使用门槛高

**延伸追问**：
- 如何平衡组件的通用性和易用性？
- 组件库如何处理破坏性更新和版本兼容？

**参考资源**：
- [Ant Design - Design](https://ant.design/docs/spec/introduce)

**口头回答版**：
> 大型组件库中可运用的设计模式： 组合模式（Composite）： - 复杂组件由原子组件组合而成，如 Form = FormItem + Input + Button。 - 统一渲染接口，支持嵌套结构。

---

<a id="FB-09-SD-R-002"></a>
### FB-09-SD-R-002：设计一个前端权限控制系统。

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：09 设计模式
**标签**：权限控制、策略模式、装饰器、组合、RBAC、ABAC
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个前端权限控制系统，支持按钮级、路由级、字段级权限，并能适应 RBAC 和 ABAC 两种模型。请说明如何运用设计模式实现。

**参考答案**：

核心架构：

```
权限配置 -> 权限引擎（策略模式） -> 权限装饰器/HOC -> UI 组件
```

权限模型：

- **RBAC（基于角色）**：用户 -> 角色 -> 权限。
- **ABAC（基于属性）**：根据用户属性、资源属性、环境属性动态判定。

设计模式应用：

1. **策略模式（Strategy）**：
   - 定义 `RBACStrategy`、`ABACStrategy`、`CompositeStrategy`。
   - 权限引擎根据配置选择策略。

2. **装饰器模式（Decorator）**：
   - `withPermission` HOC / 指令实现按钮/路由级控制。
   - `PermissionGuard` 包裹组件，无权限时渲染空状态或隐藏。

3. **组合模式（Composite）**：
   - 权限表达式支持 `AND`、`OR`、`NOT` 组合。
   - 如 `hasRole('admin') OR (hasRole('editor') AND ownResource())`。

4. **适配器模式（Adapter）**：
   - 适配后端不同权限接口格式。

5. **单例模式（Singleton）**：
   - 全局权限引擎实例。

核心实现：

```js
class PermissionEngine {
  constructor(strategy) {
    this.strategy = strategy;
  }
  check(ctx, permission) {
    return this.strategy.evaluate(ctx, permission);
  }
}

// 策略
const rbacStrategy = {
  evaluate: (ctx, permission) => ctx.roles.includes(permission)
};

// 装饰器
function withPermission(permission) {
  return function(Component) {
    return function(props) {
      const allowed = usePermission(permission);
      return allowed ? <Component {...props} /> : null;
    };
  };
}
```

字段级权限：

- 通过 schema 配置字段可见性/可编辑性。
- 表单渲染前用权限引擎过滤字段。

**评分维度**：
- 支持多权限模型（25%）
- 策略模式设计合理（25%）
- 多粒度权限控制（25%）
- 安全性与可维护性（25%）

**常见错误**：
- 仅在前端做权限控制，忽视服务端校验
- 权限判断逻辑散落在各组件中
- 未处理权限异步加载与缓存

**延伸追问**：
- 前端权限被绕过怎么办？如何与服务端配合？
- 权限表达式过于复杂时如何优化性能？

**参考资源**：
- [OWASP - Access Control](https://owasp.org/www-project-top-ten/2017/A5_2017-Broken_Access_Control)

**口头回答版**：
> - RBAC（基于角色）：用户 -> 角色 -> 权限。 - ABAC（基于属性）：根据用户属性、资源属性、环境属性动态判定。 策略模式（Strategy）： - 定义 RBACStrategy、ABACStrategy、CompositeStrategy。

---

<a id="FB-09-CP-R-001"></a>
### FB-09-CP-R-001：React 和 Vue 中体现了哪些设计模式？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：09 设计模式
**标签**：React、Vue、设计模式、组合、观察者、发布订阅
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
请结合 React 和 Vue 的源码或 API，分析其中体现了哪些设计模式，并说明这些模式带来的收益。

**参考答案**：

React 中的设计模式：

1. **组合模式（Composite）**：
   - 组件树本身就是一种组合结构。
   - `children`、render props、slots 都体现组合优于继承。

2. **策略模式（Strategy）**：
   - React Reconciler 支持不同宿主环境（DOM、Native、Canvas）的渲染策略。
   - Hooks 内部不同 effect 的处理策略。

3. **装饰器模式（Decorator）**：
   - 高阶组件 HOC。
   - React.memo、React.forwardRef 可视为组件装饰。

4. **观察者模式（Observer）**：
   - useEffect 订阅依赖变化。
   - Context 的订阅/通知机制。

5. **享元模式（Flyweight）**：
   - 虚拟 DOM 复用、Fiber 节点池化思想。

Vue 中的设计模式：

1. **观察者模式（Observer）**：
   - Vue 2 的 Dep/Watcher。
   - Vue 3 的 Effect/Dependency。

2. **代理模式（Proxy）**：
   - Vue 3 用 Proxy 拦截响应式对象。

3. **发布订阅模式（Pub-Sub）**：
   - `emit/on` 组件通信。
   - Pinia/Vuex 的状态订阅。

4. **组合模式（Composite）**：
   - 组件树、递归组件。

5. **依赖注入（DI）**：
   - `provide/inject`。
   - Vue 3 的 app.config.globalProperties 与插件系统。

收益：

- 提升框架扩展性（Renderer、插件）。
- 降低组件耦合（组合、DI）。
- 提高性能（享元、响应式依赖追踪）。

**评分维度**：
- 能识别 3 种以上模式（30%）
- 结合源码/API 说明（40%）
- 分析模式收益（30%）

**常见错误**：
- 泛泛而谈，不结合具体 API
- 错误归类模式
- 把框架特性都当成设计模式

**延伸追问**：
- React 的 Hooks 是否违反了某些设计原则？
- Vue 的 Composition API 与 React Hooks 在设计思想上有何异同？

**参考资源**：
- [React Design Principles](https://react.dev/community/thinking-in-react)
- [Vue.js - Reactivity in Depth](https://vuejs.org/guide/extras/reactivity-in-depth.html)

**口头回答版**：
> React 中的设计模式： 组合模式（Composite）： - 组件树本身就是一种组合结构。 - children、render props、slots 都体现组合优于继承。

---

<a id="FB-09-SC-R-002"></a>
### FB-09-SC-R-002：如何将一个继承过深的组件体系重构为组合式架构？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：09 设计模式
**标签**：重构、组合优于继承、组件设计、架构演进
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
某项目存在一个继承过深的组件体系，例如 `BaseButton -> PrimaryButton -> IconPrimaryButton -> LoadingIconPrimaryButton`。请设计重构方案，将其改造为组合式架构。

**参考答案**：

问题分析：

1. 继承链过长导致脆弱基类问题。
2. 每个子类只增加少量行为，但组合爆炸。
3. 难以复用单个行为（如 loading）到其他按钮变体。

重构方案：

1. **提取独立行为/属性**：
   - `variant`：primary、default、danger。
   - `size`：sm、md、lg。
   - `icon`：前置/后置图标。
   - `loading`：加载状态。
   - `disabled`：禁用状态。

2. **使用组合实现单一组件**：

```jsx
function Button({ variant, size, icon, loading, disabled, children }) {
  return (
    <button className={`btn btn-${variant} btn-${size}`} disabled={disabled || loading}>
      {loading && <Spinner />}
      {icon && <Icon name={icon} />}
      {children}
    </button>
  );
}

// 使用
<Button variant="primary" size="lg" icon="save" loading>保存</Button>
```

3. **策略模式处理变体样式**：

```js
const variantStyles = {
  primary: 'bg-blue-500 text-white',
  danger: 'bg-red-500 text-white'
};
```

4. **装饰器/HOC 处理横切关注点**：
   - `withLoading` 可提供统一的 loading 行为。
   - 但优先使用 props 组合。

5. **渐进式重构步骤**：
   - 保留旧组件 API，内部转发到新组件。
   - 逐步替换业务调用方。
   - 补充测试和文档。

**评分维度**：
- 识别继承过深问题（25%）
- 设计合理的组合方案（35%）
- 处理变体、状态、横切关注点（25%）
- 给出渐进式重构路径（15%）

**常见错误**：
- 一次性全量替换，导致回归风险
- 把组合变成巨型 props 对象
- 忽略向后兼容

**延伸追问**：
- 如果按钮行为在不同业务线差异很大，如何进一步抽象？
- 组合式组件的 props 过多时，如何进行分组和类型管理？

**相关题目**：
- [FB-09-CO-A-004 为什么常说组合优于继承](#FB-09-CO-A-004)

**参考资源**：
- [React - Composition vs Inheritance](https://react.dev/learn/thinking-in-react)

**口头回答版**：
> 继承链过长导致脆弱基类问题。 每个子类只增加少量行为，但组合爆炸。 难以复用单个行为（如 loading）到其他按钮变体。 提取独立行为/属性：

---

<a id="FB-09-CP-R-002"></a>
### FB-09-CP-R-002：如何根据业务场景选择合适的设计模式？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：09 设计模式
**标签**：设计模式选型、架构决策、KISS、YAGNI
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
在真实项目中，设计模式种类繁多。请阐述你根据业务场景选择设计模式的思路，并举例说明哪些情况下不建议使用设计模式。

**参考答案**：

选型思路：

1. **识别问题域**：
   - 对象创建复杂？考虑创建型模式。
   - 接口不兼容？考虑结构型模式。
   - 对象间协作复杂？考虑行为型模式。

2. **从具体症状出发**：
   - 大量 if/else/switch → 策略模式、状态模式。
   - 对象创建逻辑分散 → 工厂模式、建造者模式。
   - 行为需要动态组合 → 装饰器模式、组合模式。
   - 多对象依赖同一状态 → 观察者模式、发布订阅。
   - 请求需要排队/撤销 → 命令模式。

3. **评估成本收益**：
   - 模式带来的抽象是否能解决当前痛点？
   - 团队是否能理解和维护？
   - 是否会增加不必要的复杂度？

4. **遵循 KISS/YAGNI**：
   - 不要为使用模式而使用模式。
   - 简单函数能解决的问题不要引入类层次。
   - 只有当变化确实发生时，才引入抽象。

不建议使用设计模式的情况：

- 一次性脚本、原型验证阶段。
- 团队对模式理解不足，导致代码晦涩。
- 过度抽象导致"抽象泄露"，增加心智负担。
- 为"未来可能的变化"提前设计复杂架构（YAGNI 反模式）。

示例决策：

| 症状 | 推荐模式 | 不推荐 |
|------|---------|--------|
| 表单校验规则多变 | 策略模式 | 简单 if/else 硬编码 |
| 全局状态同步 | 发布订阅/观察者 | 到处传 props |
| 简单工具函数复用 | 普通函数 | 工厂 + 接口 |
| UI 组件行为叠加 | 组合 + HOC | 多层继承 |

**评分维度**：
- 选型思路系统化（40%）
- 能结合症状推荐模式（30%）
- 说明不使用模式的场景（30%）

**常见错误**：
- 面试背诵模式定义，不会根据症状选择
- 认为设计模式越多越好
- 忽略团队理解和维护成本

**延伸追问**：
- 你如何在一个新项目中引入设计模式？是提前设计还是重构时引入？
- 如果团队成员反对引入某种模式，你如何沟通？

**参考资源**：
- [Refactoring Guru - When to use patterns](https://refactoringguru.cn/design-patterns/what-is-pattern)

**口头回答版**：
> - 对象间协作复杂？ - 大量 if/else/switch → 策略模式、状态模式。 - 对象创建逻辑分散 → 工厂模式、建造者模式。 - 行为需要动态组合 → 装饰器模式、组合模式。

---

<a id="FB-09-CP-R-003"></a>
### FB-09-CP-R-003：微前端架构中常用哪些设计模式？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：09 设计模式
**标签**：微前端、适配器、外观、组合、沙箱、模块联邦
**出现频率**：低频
**预计回答时长**：10-15 分钟

**题目描述**：
在微前端架构中，常常会用到一些设计模式来解决子应用集成、通信、样式隔离等问题。请列举并说明。

**参考答案**：

微前端中常用的设计模式：

1. **外观模式（Facade）**：
   - 基座应用提供统一的启动、注册、路由、通信 API。
   - 子应用只需按约定接入，不感知底层实现。

2. **适配器模式（Adapter）**：
   - 兼容不同技术栈（React、Vue、Angular、jQuery）子应用的生命周期。
   - 将不同框架的挂载/卸载接口适配为统一协议。

3. **组合模式（Composite）**：
   - 页面由多个子应用/微模块组合而成。
   - 统一路由编排和布局组合。

4. **代理模式（Proxy）**：
   - JS 沙箱通过 Proxy 拦截 window 操作。
   - CSS 隔离通过 Shadow DOM 或 scoped style 代理样式作用域。

5. **观察者模式/发布订阅（Observer/Pub-Sub）**：
   - 子应用间事件通信。
   - 全局状态共享（如 qiankun 的 globalState）。

6. **单例模式（Singleton）**：
   - 全局配置中心、用户态、主题实例。

7. **策略模式（Strategy）**：
   - 根据浏览器兼容性选择沙箱策略（legacySandbox、proxySandbox、snapshotSandbox）。
   - 加载策略：路由匹配、手动加载、依赖预加载。

8. **依赖注入（DI）**：
   - 基座向子应用注入共享依赖、工具库、权限上下文。

设计目标：

- 技术栈无关：适配器 + 统一协议。
- 运行时隔离：代理沙箱 + 样式作用域。
- 通信解耦：发布订阅 + DI。
- 可扩展性：组合 + 策略。

**评分维度**：
- 列举 4 种以上模式（30%）
- 结合微前端场景说明（40%）
- 体现隔离、通信、扩展等架构目标（30%）

**常见错误**：
- 只谈 qiankun，不抽象到设计模式
- 忽略微前端特有的安全和隔离问题

**延伸追问**：
- 微前端中的全局状态共享有哪些方案？如何避免状态污染？
- 子应用样式隔离有哪些实现方式？各自的优缺点是什么？

**参考资源**：
- [qiankun - Design](https://qiankun.umijs.org/)
- [Micro Frontends](https://micro-frontends.org/)

**口头回答版**：
> 微前端中常用的设计模式： 外观模式（Facade）： - 基座应用提供统一的启动、注册、路由、通信 API。 - 子应用只需按约定接入，不感知底层实现。

---
<a id="FB-09-CO-B-009"></a>
### FB-09-CO-B-009：什么是 SOLID 原则？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：发布订阅、组合、策略模式、单例模式、工厂模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是 SOLID 原则。

**参考答案**：

一句话回答：SOLID 是面向对象设计的五条原则的首字母缩写，目标是让代码更易扩展、更易测试、更易维护。

- S — 单一职责原则（SRP）：一个类/模块/函数只负责一件事，只有一个引起它变化的原因。前端体现：一个组件只负责渲染，请求、埋点、权限等逻辑拆到 Hooks、Service 中。
- O — 开闭原则（OCP）：对扩展开放，对修改关闭。新增行为通过新增代码（新策略、新插件）完成，而不是改动已有代码。前端体现：表单校验新增规则时只注册新策略，不改校验器本体。
- L — 里氏替换原则（LSP）：子类（或实现）必须能替换父类（或接口）而不破坏程序正确性。前端体现：封装"基础按钮"的变体组件时，props 只能放宽不能收紧，否则替换后调用方会报错。
- I — 接口隔离原则（ISP）：调用方不应被迫依赖它用不到的接口。前端体现：组件不要接收一个 30 个字段的巨型 props 对象，按职责拆成多个小组件或分组 props。
- D — 依赖倒置原则（DIP）：高层模块依赖抽象而非具体实现。前端体现：Service 依赖"请求客户端"这个抽象，运行时注入 axios 实例，测试时注入 mock。

记忆技巧：五条原则其实服务于两个目标——低耦合（SRP、ISP、DIP）和易扩展（OCP、LSP）。面试中每条配一个前端例子，比只背定义高一个档次。



**评分维度**：
- 列出五项（60%）
- 简要解释每项（40%）

---

**常见错误**：

- 只背出五个英文缩写，追问 LSP 或 ISP 的具体含义时答不上来，或把 LSP 说成"子类可以继承父类"。
- 把开闭原则理解成"已有代码一行都不能改"，不知道它是通过抽象扩展点（策略表、插件机制、配置）来容纳变化的。
- 认为 SOLID 只适用于 Java/C# 等后端语言，举不出任何前端落地例子（组件拆分、Hooks 抽离逻辑、依赖注入 mock）。
- 把依赖倒置（DIP）和依赖注入（DI）混为一谈：DIP 是"依赖抽象"的原则，DI 只是实现 DIP 的一种手段。


**口头回答版**：
> SOLID 是五个面向对象设计原则的首字母缩写： - SRP 单一职责 - OCP 开闭原则 - LSP 里氏替换 - ISP 接口隔离 - DIP 依赖倒置

---

<a id="FB-09-CO-B-010"></a>
### FB-09-CO-B-010：单例模式有什么优缺点？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：发布订阅、组合、策略模式、单例模式、工厂模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
单例模式有什么优缺点。

**参考答案**：

一句话回答：单例用"全局唯一 + 统一入口"换来便利，代价是隐藏依赖、难以测试和全局可变状态带来的隐性耦合。

优点：

1. 实例唯一：避免重复创建重量级对象（如 WebSocket 连接、音频播放器、大型 SDK 实例），节省资源。
2. 统一访问入口：任意模块都能拿到同一个实例，适合全局配置、日志收集、埋点队列这类天然全局的服务。
3. 可延迟初始化：首次使用时才创建，避免应用启动时的无效开销。
4. 集中协调：全局只有一个协调点，方便做串行化（如全局 Loading、消息提示排队）。

缺点：

1. 隐藏依赖：调用方 `import` 单例就直接用，依赖关系不出现在构造函数或参数里，读代码时难以察觉耦合。
2. 难以测试：单例携带状态，用例之间互相污染；想替换为 mock 必须额外留后门（如 `resetInstance()`）。
3. 全局可变状态：任何模块都能改，排查问题时修改点遍布全工程，本质上是"受控的全局变量"。
4. SSR/Node 场景有坑：Node 端模块只加载一次，模块级单例会跨请求共享，把用户 A 的状态泄露给用户 B——SSR 应用必须用请求级作用域替代模块级单例。

实践建议：单例适合"天然全局且状态少"的服务（日志、配置、埋点）；业务状态优先用依赖注入或状态管理库，并保留可替换实例的测试口子。



**评分维度**：
- 优点（40%）
- 缺点（40%）
- 前端示例（20%）

---

**常见错误**：

- 只背"节省内存、全局访问方便"两句，说不出测试隔离和隐藏依赖这两个工程上的真实痛点。
- 不知道 SSR/Node 场景下模块级单例会跨请求共享状态，答不出用户数据串号的风险。
- 把单例完全等同于全局变量，说不出单例在创建时机（懒加载）和访问入口控制上的差异。
- 认为"单例保证线程安全"：浏览器 JS 单线程没问题，但异步初始化（先 `await` 再赋值）会产生并发重复创建的竞态。


**口头回答版**：
> 优点：全局唯一实例，节省资源。 缺点：隐藏依赖，难以测试，可能引发并发问题。

---

<a id="FB-09-CP-B-001"></a>
### FB-09-CP-B-001：观察者模式和发布订阅模式有什么区别？

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：09 设计模式
**标签**：发布订阅、组合、策略模式、单例模式、工厂模式
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
观察者模式和发布订阅模式有什么区别。

**参考答案**：

一句话回答：观察者模式中观察者直接订阅目标（Subject），彼此知道对方存在；发布订阅模式在中间加了一个事件中心，发布者和订阅者完全解耦。

| 维度 | 观察者模式 | 发布订阅模式 |
|------|-----------|-------------|
| 角色 | Subject + Observer 两方 | Publisher + EventChannel + Subscriber 三方 |
| 耦合 | 观察者直接注册到 Subject，Subject 持有观察者列表 | 双方只依赖事件中心，互不知晓 |
| 通信 | Subject 主动遍历列表 `notify` | 通过事件名（topic）路由消息 |
| 订阅粒度 | 通常订阅整个 Subject | 可按事件名/命名空间精细订阅 |
| 前端代表 | Vue 2 响应式的 Dep/Watcher | EventBus、Node EventEmitter、Redux 订阅 |

代码对比（观察者 vs 发布订阅的关键差异是"有没有中间层"）：

```js
// 观察者：observer 直接挂在 subject 上
class Subject {
  constructor() { this.observers = []; }
  add(o) { this.observers.push(o); }
  notify(data) { this.observers.forEach(o => o.update(data)); }
}

// 发布订阅：发布者和订阅者只认识 eventBus
const eventBus = {
  events: {},
  on(event, cb) { (this.events[event] ||= []).push(cb); },
  emit(event, data) { (this.events[event] || []).forEach(cb => cb(data)); }
};
```

实践注意：发布订阅解耦更彻底，但代价是事件流向隐式化——订阅了一个没人发布的事件名不会报错，跨模块排查"谁发的、谁收的"成本高，大型项目应配合事件名常量化与类型约束（如 TS 定义事件表）。




**评分维度**：
- 结构差异（50%）
- 耦合度差异（30%）
- 举例说明（20%）

---

**常见错误**：

- 认为两者只是同一个模式的两种叫法，说不出"事件中心"这个结构性差异。
- 举不出前端对应实现：Vue 2 的 Dep/Watcher 是观察者模式，EventBus / EventEmitter 才是发布订阅。
- 只说发布订阅"更解耦"是优点，说不出它事件流向隐式、订阅了不存在的事件名不报错、调试困难这些代价。
- 混淆通信方向：说成"发布订阅中发布者持有订阅者列表"，那其实是观察者模式的特征。


**口头回答版**：
> 观察者模式中观察者和目标直接通信；发布订阅模式通过事件中心解耦，发布者和订阅者不直接依赖。

<a id="FB-09-SC-R-003"></a>
### FB-09-SC-R-003：如何在大型前端项目中选择与应用设计模式？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：09 设计模式
**标签**：设计模式、选型、架构、前端
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请说明设计模式选型的原则、常见误区和落地步骤。

**参考答案**：

核心立场：设计模式是"识别变化点之后的封装手段"，不是编码起点——先有重复出现的痛点，再有模式；顺序反了就是过度设计。

选型原则：

1. 问题驱动：从代码症状出发——大量相似 if/else（策略）、创建逻辑散落（工厂）、多层继承脆弱（组合）、跨模块事件耦合（发布订阅）。症状 → 模式的映射比定义 → 套用可靠得多。
2. 成本收益权衡：引入一层抽象，要让"未来扩展 + 当前可读性"的收益大于"新增概念 + 调试深度"的成本；团队多数人看不懂的模式，即使正确也是负资产。
3. 简单优先（KISS/YAGNI）：能用函数解决就不用类层级；变化确实发生第二次、第三次时再抽象（Rule of Three）。
4. 可测试性校验：好的模式引入应让单测更容易（策略可独立测、DI 可注入 mock）；如果引入模式后测试反而更难，方向多半错了。

落地步骤：

1. 识别：在 CR 和重构中记录反复出现的痛点与变化点。
2. 最小引入：先在一个模块试点，验证收益再推广，避免全仓大改。
3. 统一术语：在 ADR/技术文档中写明"我们在什么场景用什么模式"，统一团队语言。
4. 代码评审把关：CR checklist 加入"这层抽象解决了什么具体问题"，挡住为模式而模式的提交。
5. 保留演进空间：模式之间可演进（简单工厂 → 工厂方法 → 抽象工厂），不追求一步到位。

常见误区：

- 学习新模式后回头重构稳定代码——引入回归风险却没有对应收益。
- 把模式当 KPI：代码里模式数量不等于设计质量，一段直白的 `if/else` 可能比错用的策略类更好。
- 教条套用 GoF 类图：JS 有函数一等公民和对象字面量，很多 GoF 模式（策略、命令、工厂）在前端就是"一个对象/函数"，硬套类层级是 Java 思维惯性。

度量方式：模式引入是否有效，看变化成本——新增一种促销/图表/审批级别，需要改几个文件、几处代码？从"改 8 处"降到"加 1 个文件"，就是模式价值的量化证明。



**评分维度**：
- 问题驱动（30%）：先有问题再选模式
- 避免过度设计（30%）：简单优先
- 团队落地（40%）：统一术语、CR、重构

**常见错误**：
- 所有代码都强行套用设计模式
- 为了使用新学到的模式而重构稳定代码
- 团队成员对同一模式理解不一致

**口头回答版**：
> 大型前端项目应问题驱动选择模式，避免过度设计，统一术语并在代码评审中检查。
---

---

<a id="FB-09-CO-A-005"></a>
### FB-09-CO-A-005：什么时候应该使用策略模式？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：09 设计模式
**标签**：发布订阅、组合、策略模式、单例模式、工厂模式
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么时候应该使用策略模式。

**参考答案**：

一句话回答：当一组算法/行为可以互相替换、且选择逻辑会随业务持续增加分支时，用策略模式把每个分支封装成可插拔的策略。

适用信号（出现越多越该用）：

1. 一段 `if/else` 或 `switch` 分支超过 3 个，且每个分支是一段独立算法（不是一两个值的差异）。
2. 分支会随业务频繁新增：如新促销类型、新支付方式、新校验规则——策略模式让新增只加代码不改代码（开闭原则）。
3. 各分支需要独立测试、独立演进，甚至被不同团队维护。
4. 运行时要根据条件动态切换算法：如主题渲染、AB 实验分流、不同端的交互策略。

典型前端场景：

- 表单校验规则集（required、email、自定义正则）。
- 电商促销计算（满减、折扣、会员价）。
- 图表/报表的多类型渲染分发。
- 多端适配（H5/小程序/App 的差异行为）。

```js
const strategies = {
  percent: (price, rate) => price * rate,
  minus: (price, amount) => Math.max(0, price - amount)
};
function calcPrice(type, price, arg) {
  const strategy = strategies[type];
  if (!strategy) throw new Error(`unknown strategy: ${type}`);
  return strategy(price, arg);
}
```

不适用的情况（避免过度设计）：分支只有两三个且长期稳定、每个分支只是一两行取值差异时，直接 `if` 或查表对象更直观；为"未来可能的扩展"提前上策略类层级违反 YAGNI。



**评分维度**：
- 适用场景（50%）
- 代码结构（30%）
- 好处（20%）

---

**常见错误**：

- 把任何 `if/else` 都当成策略模式的信号：两三个稳定分支也强行抽象出策略表和 Context，代码反而更难读。
- 策略函数签名不统一（有的收 `value`、有的收整个 `form`），导致 Context 无法统一调度，调用方又退回分支判断。
- 策略选择逻辑仍写成一串 `if/else` 散落在各个调用点，没有收敛到一张映射表或工厂里，等于只改了一半。
- 忽略策略本身的粒度：把"满 100 减 10"和"满 200 减 30"做成两个策略类，而它们本应是一个策略的两份配置。


**口头回答版**：
> 当存在多种可互相替换的算法或行为，且需要根据运行时条件选择时。 例如表单校验、主题切换、支付方式。

---

<a id="FB-09-CO-A-006"></a>
### FB-09-CO-A-006：如何理解"组合优于继承"？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：09 设计模式
**标签**：发布订阅、组合、策略模式、单例模式、工厂模式
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
如何理解"组合优于继承"。

**参考答案**：

一句话回答：继承是白盒复用（子类暴露于父类实现细节），组合是黑盒复用（通过接口/委托协作），后者耦合更低、运行时更灵活，所以默认优先组合。

继承的代价：

1. 紧耦合：子类依赖父类的实现细节，父类一处改动可能静默破坏所有子类（脆弱基类问题）。
2. 层级膨胀：行为按"类"维度叠加，要 `Loading + Icon + Primary` 就得再开一层子类，组合爆炸。
3. 静态绑定：继承关系在编译期（定义时）固定，运行时无法替换行为。
4. 复用粒度粗：想复用父类的一个能力，必须把整个父类继承下来。

组合的优势：

1. 运行时按需拼装：把 `loading`、`icon` 等能力作为 props / 参数传入，自由组合。
2. 行为可替换：传入不同策略/组件即改变行为，无需改动调用方。
3. 职责扁平：每个单元只做一个能力，易测试、易复用。

前端实践：React 官方明确推荐组合——文档中表示在 Facebook 数千个组件中没遇到需要组件继承的场景。组合手段包括：

- props / children：`<Button icon={<SaveIcon />} loading>保存</Button>`，一个 Button 通过 props 组合出所有变体，替代 `BaseButton → PrimaryButton → IconPrimaryButton` 的继承链。
- render props / 插槽：把渲染片段作为参数注入，复用逻辑而不继承结构。
- 自定义 Hooks / Vue Composables：复用状态逻辑的最小单元，彻底替代"逻辑基类"。

例外：继承并非禁区。框架层定义稳定的扩展骨架（模板方法式的生命周期、错误边界基类）、且层级不超过两层时，继承依然清晰可用——关键是不要把继承当作业务代码复用的默认手段。



**评分维度**：
- 解释差异（40%）
- 优缺点对比（40%）
- 前端示例（20%）

---

**常见错误**：

- 把"组合"窄化为"JSX 里父子组件嵌套"，答不出 render props、children 透传、自定义 Hooks 这些逻辑复用手段。
- 极端化为"继承一律禁止"，说不出框架基类、稳定模板骨架等继承仍然合理的场景。
- 只会说组合"更灵活"，说不出继承的具体代价：脆弱基类、父类改动静默破坏子类、组合爆炸。
- 把组合等同于"传一堆 props"，忽略了巨型 props 对象本身也是坏味道，应按职责拆分而非平铺。


**口头回答版**：
> 继承是白盒复用，耦合度高；组合通过接口/委托复用，更灵活。 React/Vue 都推荐组合。


















