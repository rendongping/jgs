# 按公司类型：外企（Foreign Company）

> **定位**：面向微软、亚马逊、Google 等外企前端岗位的备考视图。
> "风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重，非官方题库。
> 共收录 **75** 道题（基础 20 / 进阶 25 / 深入 20 / 架构 10），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = 数据结构与算法、系统架构设计、计算机基础、行为面试、JavaScript；题型 = CD（手写代码题）、SD（系统设计题）、SS（软技能题）、CO（概念题）；难度配比 ≈ 基础 20 / 进阶 25 / 深入 20 / 架构 10；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 风格说明

公开面经中公认的外企面试特点：**算法白板题 + 系统设计 + 行为面试**三段式结构（亚马逊等公司尤其强调 Leadership Principles，行为面试要求用 STAR 法则作答）；流程规范、多轮"背靠背"；重视计算机基础、编码规范与**英文技术沟通**能力。


## 基础题（20 道）{#basic}

### JavaScript（4 道）

- [FB-01-CD-B-002 用 ES6+ 实现对象/数组的浅拷贝与合并，并比较 `Object.assign` 与展开运算符的区别。](../by-domain/01-javascript.md#FB-01-CD-B-002)
- [FB-01-CD-B-005 手写一个 promisify 函数，把回调风格（error-first）的函数转换成返回 Promise 的函数。](../by-domain/01-javascript.md#FB-01-CD-B-005)
- [FB-01-CO-B-001 JavaScript 有哪些数据类型？如何区分原始类型和引用类型？](../by-domain/01-javascript.md#FB-01-CO-B-001)
- [FB-01-CO-B-002 什么是变量提升？`let`、`const`、`var` 的区别？](../by-domain/01-javascript.md#FB-01-CO-B-002)

### 数据结构与算法（4 道）

- [FB-08-CD-B-002 反转一个字符串或数组。](../by-domain/08-algorithms.md#FB-08-CD-B-002)
- [FB-08-CD-B-005 有效的括号。](../by-domain/08-algorithms.md#FB-08-CD-B-005)
- [FB-08-CD-B-006 两数之和。](../by-domain/08-algorithms.md#FB-08-CD-B-006)
- [FB-08-CD-B-007 实现二叉树的前序、中序、后序遍历。](../by-domain/08-algorithms.md#FB-08-CD-B-007)

### 系统架构设计（4 道）

- [FB-25-CO-B-001 MVC、MVVM、MVP、MVI 四种架构模式有什么区别？分别对应哪些前端框架？](../by-domain/25-system-architecture.md#FB-25-CO-B-001)
- [FB-25-CO-B-002 什么是 BFF（Backend for Frontend）？它解决了什么问题？](../by-domain/25-system-architecture.md#FB-25-CO-B-002)
- [FB-25-CO-B-004 前端应用拆分有哪些常见策略？](../by-domain/25-system-architecture.md#FB-25-CO-B-004)
- [FB-25-CO-B-007 可维护性、可扩展性、可测试性在架构中分别指什么？](../by-domain/25-system-architecture.md#FB-25-CO-B-007)

### 计算机基础（4 道）

- [FB-53-CO-B-001 什么是时间复杂度和空间复杂度？如何分析？](../by-domain/53-computer-science.md#FB-53-CO-B-001)
- [FB-53-CO-B-002 数组和链表有什么区别？](../by-domain/53-computer-science.md#FB-53-CO-B-002)
- [FB-53-CO-B-003 栈和队列有什么区别？前端有哪些应用？](../by-domain/53-computer-science.md#FB-53-CO-B-003)
- [FB-53-CO-B-004 哈希表的工作原理是什么？如何解决冲突？](../by-domain/53-computer-science.md#FB-53-CO-B-004)

### 行为面试（4 道）

- [FB-54-SS-B-001 请做一个 1-2 分钟的自我介绍](../by-domain/54-behavioral.md#FB-54-SS-B-001)
- [FB-54-SS-B-002 你为什么选择前端这个职业？](../by-domain/54-behavioral.md#FB-54-SS-B-002)
- [FB-54-SS-B-003 你的优点和缺点分别是什么？](../by-domain/54-behavioral.md#FB-54-SS-B-003)
- [FB-54-SS-B-004 你如何应对工作压力？](../by-domain/54-behavioral.md#FB-54-SS-B-004)


## 进阶题（25 道）{#advanced}

### JavaScript（5 道）

- [FB-01-CD-A-001 手写 `call`、`apply`、`bind`。](../by-domain/01-javascript.md#FB-01-CD-A-001)
- [FB-01-CD-A-002 手写一个深拷贝函数。](../by-domain/01-javascript.md#FB-01-CD-A-002)
- [FB-01-CD-A-003 手写 Promise.all。](../by-domain/01-javascript.md#FB-01-CD-A-003)
- [FB-01-CD-A-004 手写一个防抖（debounce）函数。](../by-domain/01-javascript.md#FB-01-CD-A-004)
- [FB-01-CD-A-005 手写一个异步任务并发控制器。](../by-domain/01-javascript.md#FB-01-CD-A-005)

### 数据结构与算法（5 道）

- [FB-08-CD-A-001 实现二分查找。](../by-domain/08-algorithms.md#FB-08-CD-A-001)
- [FB-08-CD-A-003 实现快速排序和归并排序。](../by-domain/08-algorithms.md#FB-08-CD-A-003)
- [FB-08-CD-A-005 无重复字符的最长子串。](../by-domain/08-algorithms.md#FB-08-CD-A-005)
- [FB-08-CD-A-006 和为 K 的子数组。](../by-domain/08-algorithms.md#FB-08-CD-A-006)
- [FB-08-CD-A-008 反转链表。](../by-domain/08-algorithms.md#FB-08-CD-A-008)

### 系统架构设计（5 道）

- [FB-25-CO-A-008 微前端有哪些实现方式？各自的优缺点是什么？](../by-domain/25-system-architecture.md#FB-25-CO-A-008)
- [FB-25-CO-A-013 模块化、组件化、服务化之间有什么区别与联系？](../by-domain/25-system-architecture.md#FB-25-CO-A-013)
- [FB-25-CO-A-021 MVC、MVVM、MVP、MVI 的取舍与前端映射](../by-domain/25-system-architecture.md#FB-25-CO-A-021)
- [FB-25-CO-A-026 什么是金丝雀发布，前端如何实现](../by-domain/25-system-architecture.md#FB-25-CO-A-026)
- [FB-25-SD-A-013 设计一个前端错误边界与降级渲染体系](../by-domain/25-system-architecture.md#FB-25-SD-A-013)

### 计算机基础（5 道）

- [FB-53-CO-A-001 快速排序、归并排序、堆排序各有什么特点和适用场景？](../by-domain/53-computer-science.md#FB-53-CO-A-001)
- [FB-53-CO-A-003 动态规划基础思想是什么？](../by-domain/53-computer-science.md#FB-53-CO-A-003)
- [FB-53-CO-A-006 数据库索引和事务是什么？](../by-domain/53-computer-science.md#FB-53-CO-A-006)
- [FB-53-CO-A-008 进程和线程有什么区别？](../by-domain/53-computer-science.md#FB-53-CO-A-008)
- [FB-53-CO-A-009 数组和链表有什么区别？各自适用什么场景？](../by-domain/53-computer-science.md#FB-53-CO-A-009)

### 行为面试（5 道）

- [FB-54-SS-A-001 请用 STAR 法则讲一个你最有代表性的项目](../by-domain/54-behavioral.md#FB-54-SS-A-001)
- [FB-54-SS-A-002 描述一次你经历过的失败，以及你是如何复盘的](../by-domain/54-behavioral.md#FB-54-SS-A-002)
- [FB-54-SS-A-003 与同事在技术方案上意见不一致时，你会怎么处理？](../by-domain/54-behavioral.md#FB-54-SS-A-003)
- [FB-54-SS-A-004 你如何推动跨部门协作？](../by-domain/54-behavioral.md#FB-54-SS-A-004)
- [FB-54-SS-A-005 你如何平衡技术债与业务需求？](../by-domain/54-behavioral.md#FB-54-SS-A-005)


## 深入题（20 道）{#proficient}

### JavaScript（4 道）

- [FB-01-CD-P-002 手写一个 LRU Cache。](../by-domain/01-javascript.md#FB-01-CD-P-002)
- [FB-01-CO-P-001 解释 V8 的垃圾回收机制。](../by-domain/01-javascript.md#FB-01-CO-P-001)
- [FB-01-CO-P-002 解释 JavaScript 的事件循环（Event Loop）完整机制。](../by-domain/01-javascript.md#FB-01-CO-P-002)
- [FB-01-CO-P-005 JavaScript 中常见的内存泄漏场景有哪些？如何排查？](../by-domain/01-javascript.md#FB-01-CO-P-005)

### 数据结构与算法（4 道）

- [FB-08-CD-P-001 最长递增子序列。](../by-domain/08-algorithms.md#FB-08-CD-P-001)
- [FB-08-CD-P-003 编辑距离。](../by-domain/08-algorithms.md#FB-08-CD-P-003)
- [FB-08-CD-P-004 全排列和子集。](../by-domain/08-algorithms.md#FB-08-CD-P-004)
- [FB-08-CD-P-006 Top K 问题。](../by-domain/08-algorithms.md#FB-08-CD-P-006)

### 系统架构设计（4 道）

- [FB-25-CO-P-012 什么是数据一致性？前端如何保证最终一致性？](../by-domain/25-system-architecture.md#FB-25-CO-P-012)
- [FB-25-CO-P-013 什么是无服务器/边缘渲染架构？前端如何落地？](../by-domain/25-system-architecture.md#FB-25-CO-P-013)
- [FB-25-CO-P-014 什么是防腐层？为什么前端也需要它？](../by-domain/25-system-architecture.md#FB-25-CO-P-014)
- [FB-25-CO-P-015 什么是“开闭原则”？前端中如何实现？](../by-domain/25-system-architecture.md#FB-25-CO-P-015)

### 计算机基础（4 道）

- [FB-53-CO-P-001 红黑树和 B+树各自有什么特点？](../by-domain/53-computer-science.md#FB-53-CO-P-001)
- [FB-53-CO-P-002 一致性哈希是什么？解决了什么问题？](../by-domain/53-computer-science.md#FB-53-CO-P-002)
- [FB-53-CO-P-003 垃圾回收机制有哪些常见策略？](../by-domain/53-computer-science.md#FB-53-CO-P-003)
- [FB-53-CO-P-007 TCP 和 UDP 有什么区别？](../by-domain/53-computer-science.md#FB-53-CO-P-007)

### 行为面试（4 道）

- [FB-54-SS-P-001 描述一次你带领团队完成目标的经历](../by-domain/54-behavioral.md#FB-54-SS-P-001)
- [FB-54-SS-P-002 如何处理团队中的低绩效或冲突成员？](../by-domain/54-behavioral.md#FB-54-SS-P-002)
- [FB-54-SS-P-008 请描述一次你不得不做出艰难决策的经历。](../by-domain/54-behavioral.md#FB-54-SS-P-008)
- [FB-54-SS-P-009 请描述一次你收到负面反馈后如何改进的经历。](../by-domain/54-behavioral.md#FB-54-SS-P-009)


## 架构题（10 道）{#architect}

### JavaScript（3 道）

- [FB-01-SD-R-001 如何设计一个前端代码执行沙箱？](../by-domain/01-javascript.md#FB-01-SD-R-001)
- [FB-01-SD-R-002 如何设计一个前端脚本加载器？](../by-domain/01-javascript.md#FB-01-SD-R-002)
- [FB-01-SD-R-003 如何设计一个前端错误监控 SDK？](../by-domain/01-javascript.md#FB-01-SD-R-003)

### 系统架构设计（3 道）

- [FB-25-CO-R-004 架构评审应该关注哪些方面？](../by-domain/25-system-architecture.md#FB-25-CO-R-004)
- [FB-25-SD-R-010 设计一个高可用的大促前端保障体系](../by-domain/25-system-architecture.md#FB-25-SD-R-010)
- [FB-25-SD-R-013 设计一个支持多终端的 BFF 层](../by-domain/25-system-architecture.md#FB-25-SD-R-013)

### 计算机基础（2 道）

- [FB-53-SD-R-001 如何设计一个短链服务？](../by-domain/53-computer-science.md#FB-53-SD-R-001)
- [FB-53-SD-R-002 从系统架构角度如何设计一个秒杀系统？](../by-domain/53-computer-science.md#FB-53-SD-R-002)

### 行为面试（2 道）

- [FB-54-SS-R-001 如何从 0 到 1 搭建一个前端体系？](../by-domain/54-behavioral.md#FB-54-SS-R-001)
- [FB-54-SS-R-002 如何做技术决策与业务目标的权衡？](../by-domain/54-behavioral.md#FB-54-SS-R-002)
