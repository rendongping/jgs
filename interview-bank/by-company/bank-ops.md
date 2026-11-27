# 按公司类型：银行/国企/运营商（Bank & SOE）

> **定位**：面向银行科技岗、国企信息化、运营商前端岗位的备考视图。
> "风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重，非官方题库。
> 共收录 **70** 道题（基础 30 / 进阶 28 / 深入 10 / 架构 2），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = Web 安全、安全架构、计算机网络、计算机基础、浏览器原理、HTML / CSS、Git 工作流；题型 = CO（概念题）、SE（安全题）、CA（代码分析题）、SC（场景设计题）；难度配比 ≈ 基础 30 / 进阶 28 / 深入 10 / 架构 2；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 风格说明

公开面经中公认的银行/国企/运营商面试特点：重**稳定、合规与安全**；技术栈偏保守，需兼顾**老系统与浏览器兼容性**；计算机基础、网络、数据库考察比例高；常有机试与综合素质（行测类）环节，对学历与稳定性也有要求。


## 基础题（30 道）{#basic}

### 浏览器原理（5 道）

- [FB-03-CO-B-001 从输入 URL 到页面首次渲染，浏览器经历了哪些主要阶段？](../by-domain/03-browser.md#FB-03-CO-B-001)
- [FB-03-CO-B-002 DOM 树和 CSSOM 树分别是什么？浏览器如何构建它们？](../by-domain/03-browser.md#FB-03-CO-B-002)
- [FB-03-CO-B-003 什么是重排（Reflow）、重绘（Repaint）和合成（Composite）？](../by-domain/03-browser.md#FB-03-CO-B-003)
- [FB-03-CO-B-004 CSS 哪些属性的修改会触发重排、重绘或仅触发合成？](../by-domain/03-browser.md#FB-03-CO-B-004)
- [FB-03-CO-B-005 事件传播的三个阶段是什么？它们的执行顺序如何？](../by-domain/03-browser.md#FB-03-CO-B-005)

### 计算机网络（5 道）

- [FB-04-CO-B-001 OSI 七层模型与 TCP/IP 四层模型分别是什么？它们之间如何对应？](../by-domain/04-network.md#FB-04-CO-B-001)
- [FB-04-CO-B-002 HTTP 与 HTTPS 有什么区别？为什么现在主流网站都使用 HTTPS？](../by-domain/04-network.md#FB-04-CO-B-002)
- [FB-04-CO-B-003 TCP 与 UDP 有什么区别？各自适合什么场景？](../by-domain/04-network.md#FB-04-CO-B-003)
- [FB-04-CO-B-004 TCP 三次握手的过程是什么？为什么需要三次？](../by-domain/04-network.md#FB-04-CO-B-004)
- [FB-04-CO-B-005 TCP 四次挥手的过程是什么？为什么需要四次？](../by-domain/04-network.md#FB-04-CO-B-005)

### Web 安全（4 道）

- [FB-05-CO-B-001 什么是 XSS？它有哪些常见类型？](../by-domain/05-security.md#FB-05-CO-B-001)
- [FB-05-CO-B-002 什么是 CSRF？如何防御？](../by-domain/05-security.md#FB-05-CO-B-002)
- [FB-05-CO-B-003 Cookie 的 HttpOnly、Secure、SameSite 属性分别有什么作用？](../by-domain/05-security.md#FB-05-CO-B-003)
- [FB-05-CO-B-004 HTTPS 为什么比 HTTP 更安全？TLS 握手过程是怎样的？](../by-domain/05-security.md#FB-05-CO-B-004)

### HTML / CSS（4 道）

- [FB-06-CA-B-001 分析下面代码的可访问性问题。](../by-domain/06-html-css.md#FB-06-CA-B-001)
- [FB-06-CA-B-003 分析下面 head 中资源的加载与执行顺序。](../by-domain/06-html-css.md#FB-06-CA-B-003)
- [FB-06-CA-B-005 计算下面选择器的优先级，并判断最终颜色。](../by-domain/06-html-css.md#FB-06-CA-B-005)
- [FB-06-CA-B-006 分析下面手风琴展开动画为什么不生效，并给出修复方案。](../by-domain/06-html-css.md#FB-06-CA-B-006)

### Git 工作流（4 道）

- [FB-20-CO-B-001 请简述 Git 中工作区、暂存区和本地仓库的关系](../by-domain/20-git-workflow.md#FB-20-CO-B-001)
- [FB-20-CO-B-002 Git 中 branch 是什么？如何创建和切换分支？](../by-domain/20-git-workflow.md#FB-20-CO-B-002)
- [FB-20-CO-B-003 merge 和 rebase 有什么区别？](../by-domain/20-git-workflow.md#FB-20-CO-B-003)
- [FB-20-CO-B-004 git stash 是什么？有哪些常见用法？](../by-domain/20-git-workflow.md#FB-20-CO-B-004)

### 安全架构（4 道）

- [FB-31-CO-B-001 XSS 有哪几种类型？前端分别如何防御？](../by-domain/31-security-architecture.md#FB-31-CO-B-001)
- [FB-31-CO-B-002 CSRF 的攻击原理是什么？前端如何配合防御？](../by-domain/31-security-architecture.md#FB-31-CO-B-002)
- [FB-31-CO-B-003 CSP 的作用是什么？如何在前端项目中落地？](../by-domain/31-security-architecture.md#FB-31-CO-B-003)
- [FB-31-CO-B-005 前端敏感数据存储有哪些风险？localStorage、sessionStorage、Cookie 该如何选择？](../by-domain/31-security-architecture.md#FB-31-CO-B-005)

### 计算机基础（4 道）

- [FB-53-CO-B-001 什么是时间复杂度和空间复杂度？如何分析？](../by-domain/53-computer-science.md#FB-53-CO-B-001)
- [FB-53-CO-B-002 数组和链表有什么区别？](../by-domain/53-computer-science.md#FB-53-CO-B-002)
- [FB-53-CO-B-003 栈和队列有什么区别？前端有哪些应用？](../by-domain/53-computer-science.md#FB-53-CO-B-003)
- [FB-53-CO-B-004 哈希表的工作原理是什么？如何解决冲突？](../by-domain/53-computer-science.md#FB-53-CO-B-004)


## 进阶题（28 道）{#advanced}

### 浏览器原理（4 道）

- [FB-03-CA-A-001 分析下面代码的打印顺序，并说明原因。](../by-domain/03-browser.md#FB-03-CA-A-001)
- [FB-03-CO-A-001 浏览器的合成层（Compositing Layer）是什么？如何触发？](../by-domain/03-browser.md#FB-03-CO-A-001)
- [FB-03-CO-A-002 Service Worker 的生命周期是怎样的？如何注册和激活？](../by-domain/03-browser.md#FB-03-CO-A-002)
- [FB-03-CO-A-003 HTTP 强缓存和协商缓存的判断流程是怎样的？](../by-domain/03-browser.md#FB-03-CO-A-003)

### 计算机网络（4 道）

- [FB-04-CO-A-001 HTTP/1.1 与 HTTP/2 的核心区别是什么？HTTP/2 的多路复用如何解决队头阻塞？](../by-domain/04-network.md#FB-04-CO-A-001)
- [FB-04-CO-A-002 HTTPS 的 TLS 握手过程是什么？](../by-domain/04-network.md#FB-04-CO-A-002)
- [FB-04-CO-A-003 CDN 的基本原理是什么？如何为项目选择合适的 CDN？](../by-domain/04-network.md#FB-04-CO-A-003)
- [FB-04-CO-A-006 Cache-Control、ETag 与 Last-Modified 是如何协作的？](../by-domain/04-network.md#FB-04-CO-A-006)

### Web 安全（4 道）

- [FB-05-CA-A-001 下面代码存在什么安全问题？如何修复？](../by-domain/05-security.md#FB-05-CA-A-001)
- [FB-05-CO-A-001 什么是会话固定攻击？如何防御？](../by-domain/05-security.md#FB-05-CO-A-001)
- [FB-05-SE-A-001 如何系统性地防御 XSS？](../by-domain/05-security.md#FB-05-SE-A-001)
- [FB-05-SE-A-004 JWT 在前端应该如何安全存储和传输？](../by-domain/05-security.md#FB-05-SE-A-004)

### HTML / CSS（4 道）

- [FB-06-CA-A-001 分析下面代码中 z-index 为什么不生效？](../by-domain/06-html-css.md#FB-06-CA-A-001)
- [FB-06-CA-A-004 分析下面 HTML 中各脚本的执行顺序。](../by-domain/06-html-css.md#FB-06-CA-A-004)
- [FB-06-CA-A-006 分析下面 flex 子项为什么溢出容器，并给出修复方案。](../by-domain/06-html-css.md#FB-06-CA-A-006)
- [FB-06-CA-A-007 分析下面 position: sticky 为什么不生效。](../by-domain/06-html-css.md#FB-06-CA-A-007)

### Git 工作流（4 道）

- [FB-20-CO-A-009 Git Flow、GitHub Flow 和 Trunk-Based Development 有什么区别？](../by-domain/20-git-workflow.md#FB-20-CO-A-009)
- [FB-20-CO-A-040 fast-forward merge 和 --no-ff 有什么区别？](../by-domain/20-git-workflow.md#FB-20-CO-A-040)
- [FB-20-CO-A-047 git commit --amend 有什么用？需要注意什么？](../by-domain/20-git-workflow.md#FB-20-CO-A-047)
- [FB-20-CO-A-049 如何为团队选择合适的 Git 工作流？](../by-domain/20-git-workflow.md#FB-20-CO-A-049)

### 安全架构（4 道）

- [FB-31-CO-A-001 OAuth 2.0 授权码流程中，前端扮演什么角色？](../by-domain/31-security-architecture.md#FB-31-CO-A-001)
- [FB-31-CO-A-002 JWT 在前端有哪些安全使用方式与常见风险？](../by-domain/31-security-architecture.md#FB-31-CO-A-002)
- [FB-31-CO-A-004 前端供应链安全如何保障？](../by-domain/31-security-architecture.md#FB-31-CO-A-004)
- [FB-31-CO-A-009 XSS 的类型与防护措施](../by-domain/31-security-architecture.md#FB-31-CO-A-009)

### 计算机基础（4 道）

- [FB-53-CO-A-001 快速排序、归并排序、堆排序各有什么特点和适用场景？](../by-domain/53-computer-science.md#FB-53-CO-A-001)
- [FB-53-CO-A-003 动态规划基础思想是什么？](../by-domain/53-computer-science.md#FB-53-CO-A-003)
- [FB-53-CO-A-006 数据库索引和事务是什么？](../by-domain/53-computer-science.md#FB-53-CO-A-006)
- [FB-53-CO-A-008 进程和线程有什么区别？](../by-domain/53-computer-science.md#FB-53-CO-A-008)


## 深入题（10 道）{#proficient}

### 浏览器原理（2 道）

- [FB-03-CO-P-003 浏览器如何处理 JavaScript 执行对渲染和输入响应的影响？](../by-domain/03-browser.md#FB-03-CO-P-003)
- [FB-03-CO-P-004 浏览器的内存管理机制是怎样的？前端常见的内存泄漏有哪些？](../by-domain/03-browser.md#FB-03-CO-P-004)

### 计算机网络（2 道）

- [FB-04-CO-P-001 HTTP/2 的 HPACK、Server Push 以及实际使用中有哪些关键问题？](../by-domain/04-network.md#FB-04-CO-P-001)
- [FB-04-CO-P-003 TLS 1.3 相比 TLS 1.2 有哪些改进？](../by-domain/04-network.md#FB-04-CO-P-003)

### Web 安全（2 道）

- [FB-05-CA-P-001 分析下面代码是否存在原型污染漏洞，并修复。](../by-domain/05-security.md#FB-05-CA-P-001)
- [FB-05-SE-P-007 什么是供应链攻击？前端项目中有哪些典型风险点？](../by-domain/05-security.md#FB-05-SE-P-007)

### HTML / CSS（1 道）

- [FB-06-SC-P-001 设计一个企业级多主题切换系统。](../by-domain/06-html-css.md#FB-06-SC-P-001)

### Git 工作流（1 道）

- [FB-20-SE-P-051 客户端 Git Hooks 能被绕过，如何保证规范落地？](../by-domain/20-git-workflow.md#FB-20-SE-P-051)

### 安全架构（1 道）

- [FB-31-CO-P-001 什么是安全左移（Shift Left Security）？前端如何落地？](../by-domain/31-security-architecture.md#FB-31-CO-P-001)

### 计算机基础（1 道）

- [FB-53-CO-P-007 TCP 和 UDP 有什么区别？](../by-domain/53-computer-science.md#FB-53-CO-P-007)


## 架构题（2 道）{#architect}

### 浏览器原理（1 道）

- [FB-03-SC-R-001 如何设计浏览器端的前端监控与可观测性体系？](../by-domain/03-browser.md#FB-03-SC-R-001)

### Web 安全（1 道）

- [FB-05-SE-R-002 如何治理前端供应链安全风险？](../by-domain/05-security.md#FB-05-SE-R-002)
