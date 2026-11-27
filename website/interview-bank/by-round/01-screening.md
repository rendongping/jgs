# 按面试轮次：简历筛选 / 笔试（Screening）

> **定位**：面向简历初筛、线上笔试、电话/视频初筛环节的刷题视图。
> 共收录 **75** 道题（基础 65 / 进阶 10 / 深入 0 / 架构 0），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = JavaScript、TypeScript、浏览器原理、计算机网络、Web 安全、HTML / CSS、数据结构与算法、设计模式、React、Vue、计算机基础；题型 = CO（概念题）、CA（代码分析题）、CD（手写代码题）；难度配比 ≈ 基础 65 / 进阶 10 / 深入 0 / 架构 0；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 本轮考察重点

本环节的公认特点是**题量大、单题浅**：以高频基础概念与代码阅读为主，考察知识广度与基本功是否扎实，通常是"快速判断值不值得约面"的一关。


## 基础题（65 道）{#basic}

### JavaScript（6 道）

- [FB-01-CA-B-001 `==` 和 `===` 的区别？什么情况下推荐使用 `==`？](../by-domain/01-javascript.md#FB-01-CA-B-001)
- [FB-01-CA-B-002 下面代码的输出是什么？（变量提升与函数声明覆盖）](../by-domain/01-javascript.md#FB-01-CA-B-002)
- [FB-01-CA-B-004 下面代码的输出是什么？（宏任务与微任务）](../by-domain/01-javascript.md#FB-01-CA-B-004)
- [FB-01-CA-B-005 下面代码的输出是什么？如何正确输出 0、1、2？](../by-domain/01-javascript.md#FB-01-CA-B-005)
- [FB-01-CA-B-006 下面代码的输出是什么？（typeof 与类型判断综合）](../by-domain/01-javascript.md#FB-01-CA-B-006)
- [FB-01-CA-B-007 下面代码的输出是什么？（`+`、`-` 运算符的隐式转换）](../by-domain/01-javascript.md#FB-01-CA-B-007)

### TypeScript（6 道）

- [FB-02-CA-B-001 分析以下代码的类型行为](../by-domain/02-typescript.md#FB-02-CA-B-001)
- [FB-02-CA-B-003 分析联合类型的类型收窄行为](../by-domain/02-typescript.md#FB-02-CA-B-003)
- [FB-02-CO-B-001 TypeScript 与 JavaScript 的关系是什么？为什么要使用 TypeScript？](../by-domain/02-typescript.md#FB-02-CO-B-001)
- [FB-02-CO-B-002 TypeScript 有哪些基础类型？](../by-domain/02-typescript.md#FB-02-CO-B-002)
- [FB-02-CO-B-003 什么是类型注解（Type Annotation）和类型推断（Type Inference）？](../by-domain/02-typescript.md#FB-02-CO-B-003)
- [FB-02-CO-B-004 Interface 的作用是什么？如何定义可选属性和只读属性？](../by-domain/02-typescript.md#FB-02-CO-B-004)

### 浏览器原理（6 道）

- [FB-03-CO-B-001 从输入 URL 到页面首次渲染，浏览器经历了哪些主要阶段？](../by-domain/03-browser.md#FB-03-CO-B-001)
- [FB-03-CO-B-002 DOM 树和 CSSOM 树分别是什么？浏览器如何构建它们？](../by-domain/03-browser.md#FB-03-CO-B-002)
- [FB-03-CO-B-003 什么是重排（Reflow）、重绘（Repaint）和合成（Composite）？](../by-domain/03-browser.md#FB-03-CO-B-003)
- [FB-03-CO-B-004 CSS 哪些属性的修改会触发重排、重绘或仅触发合成？](../by-domain/03-browser.md#FB-03-CO-B-004)
- [FB-03-CO-B-005 事件传播的三个阶段是什么？它们的执行顺序如何？](../by-domain/03-browser.md#FB-03-CO-B-005)
- [FB-03-CO-B-006 什么是事件委托？它适合哪些场景？](../by-domain/03-browser.md#FB-03-CO-B-006)

### 计算机网络（6 道）

- [FB-04-CO-B-001 OSI 七层模型与 TCP/IP 四层模型分别是什么？它们之间如何对应？](../by-domain/04-network.md#FB-04-CO-B-001)
- [FB-04-CO-B-002 HTTP 与 HTTPS 有什么区别？为什么现在主流网站都使用 HTTPS？](../by-domain/04-network.md#FB-04-CO-B-002)
- [FB-04-CO-B-003 TCP 与 UDP 有什么区别？各自适合什么场景？](../by-domain/04-network.md#FB-04-CO-B-003)
- [FB-04-CO-B-004 TCP 三次握手的过程是什么？为什么需要三次？](../by-domain/04-network.md#FB-04-CO-B-004)
- [FB-04-CO-B-005 TCP 四次挥手的过程是什么？为什么需要四次？](../by-domain/04-network.md#FB-04-CO-B-005)
- [FB-04-CO-B-006 DNS 解析流程是怎样的？浏览器如何把一个域名解析成 IP？](../by-domain/04-network.md#FB-04-CO-B-006)

### Web 安全（6 道）

- [FB-05-CO-B-001 什么是 XSS？它有哪些常见类型？](../by-domain/05-security.md#FB-05-CO-B-001)
- [FB-05-CO-B-002 什么是 CSRF？如何防御？](../by-domain/05-security.md#FB-05-CO-B-002)
- [FB-05-CO-B-003 Cookie 的 HttpOnly、Secure、SameSite 属性分别有什么作用？](../by-domain/05-security.md#FB-05-CO-B-003)
- [FB-05-CO-B-004 HTTPS 为什么比 HTTP 更安全？TLS 握手过程是怎样的？](../by-domain/05-security.md#FB-05-CO-B-004)
- [FB-05-CO-B-005 什么是 CORS？为什么会出现 CORS 错误？](../by-domain/05-security.md#FB-05-CO-B-005)
- [FB-05-CO-B-007 输入验证在前端应遵循哪些原则？](../by-domain/05-security.md#FB-05-CO-B-007)

### HTML / CSS（6 道）

- [FB-06-CA-B-001 分析下面代码的可访问性问题。](../by-domain/06-html-css.md#FB-06-CA-B-001)
- [FB-06-CA-B-003 分析下面 head 中资源的加载与执行顺序。](../by-domain/06-html-css.md#FB-06-CA-B-003)
- [FB-06-CA-B-005 计算下面选择器的优先级，并判断最终颜色。](../by-domain/06-html-css.md#FB-06-CA-B-005)
- [FB-06-CA-B-006 分析下面手风琴展开动画为什么不生效，并给出修复方案。](../by-domain/06-html-css.md#FB-06-CA-B-006)
- [FB-06-CO-B-001 什么是语义化 HTML？为什么要使用语义化标签？](../by-domain/06-html-css.md#FB-06-CO-B-001)
- [FB-06-CO-B-002 标准盒模型和 IE 盒模型有什么区别？](../by-domain/06-html-css.md#FB-06-CO-B-002)

### 数据结构与算法（6 道）

- [FB-08-CD-B-002 反转一个字符串或数组。](../by-domain/08-algorithms.md#FB-08-CD-B-002)
- [FB-08-CD-B-005 有效的括号。](../by-domain/08-algorithms.md#FB-08-CD-B-005)
- [FB-08-CD-B-006 两数之和。](../by-domain/08-algorithms.md#FB-08-CD-B-006)
- [FB-08-CD-B-007 实现二叉树的前序、中序、后序遍历。](../by-domain/08-algorithms.md#FB-08-CD-B-007)
- [FB-08-CD-B-009 手写快速排序并分析复杂度](../by-domain/08-algorithms.md#FB-08-CD-B-009)
- [FB-08-CD-B-010 手写归并排序](../by-domain/08-algorithms.md#FB-08-CD-B-010)

### 设计模式（6 道）

- [FB-09-CA-B-001 分析下面 Proxy 代码的输出结果。](../by-domain/09-design-patterns.md#FB-09-CA-B-001)
- [FB-09-CA-B-002 指出下面代码的内存泄漏问题并修复。](../by-domain/09-design-patterns.md#FB-09-CA-B-002)
- [FB-09-CO-B-001 什么是单例模式？请举一个前端应用场景。](../by-domain/09-design-patterns.md#FB-09-CO-B-001)
- [FB-09-CO-B-002 工厂模式的作用是什么？与直接使用 new 创建对象有何区别？](../by-domain/09-design-patterns.md#FB-09-CO-B-002)
- [FB-09-CO-B-003 观察者模式与发布订阅模式有什么区别？](../by-domain/09-design-patterns.md#FB-09-CO-B-003)
- [FB-09-CO-B-006 MVC、MVP、MVVM 三者有什么区别？](../by-domain/09-design-patterns.md#FB-09-CO-B-006)

### React（6 道）

- [FB-15-CA-B-005 下面代码点击按钮后 count 的值是多少？为什么？（React setState 批量更新）](../by-domain/15-react.md#FB-15-CA-B-005)
- [FB-15-CO-B-001 什么是 JSX？它和 HTML 有什么区别？](../by-domain/15-react.md#FB-15-CO-B-001)
- [FB-15-CO-B-002 React 组件是什么？函数组件和类组件有什么区别？](../by-domain/15-react.md#FB-15-CO-B-002)
- [FB-15-CO-B-003 props 和 state 有什么区别？](../by-domain/15-react.md#FB-15-CO-B-003)
- [FB-15-CO-B-004 什么是 React 的单向数据流？](../by-domain/15-react.md#FB-15-CO-B-004)
- [FB-15-CO-B-006 React 组件的生命周期有哪些？函数组件中如何模拟？](../by-domain/15-react.md#FB-15-CO-B-006)

### Vue（6 道）

- [FB-16-CO-B-001 Vue 2 和 Vue 3 有哪些核心区别？](../by-domain/16-vue.md#FB-16-CO-B-001)
- [FB-16-CO-B-002 Options API 和 Composition API 有什么区别？](../by-domain/16-vue.md#FB-16-CO-B-002)
- [FB-16-CO-B-003 v-model 的原理是什么？常见的修饰符有哪些？](../by-domain/16-vue.md#FB-16-CO-B-003)
- [FB-16-CO-B-004 v-if 和 v-show 有什么区别？](../by-domain/16-vue.md#FB-16-CO-B-004)
- [FB-16-CO-B-005 v-for 中的 key 有什么作用？为什么不推荐用 index？](../by-domain/16-vue.md#FB-16-CO-B-005)
- [FB-16-CO-B-006 computed、methods 和 watch 有什么区别？](../by-domain/16-vue.md#FB-16-CO-B-006)

### 计算机基础（5 道）

- [FB-53-CO-B-001 什么是时间复杂度和空间复杂度？如何分析？](../by-domain/53-computer-science.md#FB-53-CO-B-001)
- [FB-53-CO-B-002 数组和链表有什么区别？](../by-domain/53-computer-science.md#FB-53-CO-B-002)
- [FB-53-CO-B-003 栈和队列有什么区别？前端有哪些应用？](../by-domain/53-computer-science.md#FB-53-CO-B-003)
- [FB-53-CO-B-004 哈希表的工作原理是什么？如何解决冲突？](../by-domain/53-computer-science.md#FB-53-CO-B-004)
- [FB-53-CO-B-006 常见排序算法有哪些？各自特点是什么？](../by-domain/53-computer-science.md#FB-53-CO-B-006)


## 进阶题（10 道）{#advanced}

### JavaScript（1 道）

- [FB-01-CA-A-001 下面代码的输出是什么？（事件循环嵌套进阶）](../by-domain/01-javascript.md#FB-01-CA-A-001)

### TypeScript（1 道）

- [FB-02-CA-A-001 分析以下泛型代码的推断结果](../by-domain/02-typescript.md#FB-02-CA-A-001)

### 浏览器原理（1 道）

- [FB-03-CA-A-001 分析下面代码的打印顺序，并说明原因。](../by-domain/03-browser.md#FB-03-CA-A-001)

### 计算机网络（1 道）

- [FB-04-CO-A-001 HTTP/1.1 与 HTTP/2 的核心区别是什么？HTTP/2 的多路复用如何解决队头阻塞？](../by-domain/04-network.md#FB-04-CO-A-001)

### Web 安全（1 道）

- [FB-05-CA-A-001 下面代码存在什么安全问题？如何修复？](../by-domain/05-security.md#FB-05-CA-A-001)

### HTML / CSS（1 道）

- [FB-06-CA-A-001 分析下面代码中 z-index 为什么不生效？](../by-domain/06-html-css.md#FB-06-CA-A-001)

### 数据结构与算法（1 道）

- [FB-08-CD-A-001 实现二分查找。](../by-domain/08-algorithms.md#FB-08-CD-A-001)

### 设计模式（1 道）

- [FB-09-CD-A-002 手写一个发布订阅事件总线（EventBus）。](../by-domain/09-design-patterns.md#FB-09-CD-A-002)

### React（1 道）

- [FB-15-CA-A-043 分析一个 useEffect 依赖问题](../by-domain/15-react.md#FB-15-CA-A-043)

### Vue（1 道）

- [FB-16-CO-A-009 Vue 3 的响应式 API 有哪些？ref 和 reactive 有什么区别？](../by-domain/16-vue.md#FB-16-CO-A-009)
