# 速记卡（Flashcards）

> 面试前快速自测用的"快问快答"卡片集：正面为精炼的问题/术语，背面为**自包含的精简答案**（核心结论、易混淆点、关键数字），每张卡末尾附主库详细解析链接。
> 当前共 **12 套、297 张卡片**，覆盖基础、框架、工程化、架构与行为面试。

## 使用建议

- **考前 1-2 天**：按套刷一遍，只看正面尝试口述答案，卡壳的翻背面并点链接进主库看完整解析。
- **日常查漏**：每周随机抽一套，对答不出来的卡片做标记，回归主库系统复习。
- **面试官**：可直接抽卡片题目作为电话/视频面的快问快答题源。

## 套装清单

| 套装 | 文件 | 卡片数 | 覆盖内容 |
|------|------|-------|---------|
| JavaScript 核心 | [js-core.md](js-core.md) | 28 | 类型比较、作用域闭包 this、原型、事件循环、手写题要点 |
| TypeScript 核心 | [typescript-core.md](typescript-core.md) | 25 | interface/type、any/unknown/never、泛型、工具类型、infer、型变 |
| 浏览器核心 | [browser-core.md](browser-core.md) | 23 | 渲染管线、事件机制、存储跨域、缓存、进程线程与合成层 |
| 计算机网络 | [network-core.md](network-core.md) | 23 | TCP/UDP、HTTP 版本演进、缓存与状态码、认证与跨域 |
| Web 安全 | [security-core.md](security-core.md) | 26 | XSS/CSRF 攻防、Cookie 属性、CSP、OAuth/JWT、供应链安全 |
| React 核心 | [react-core.md](react-core.md) | 24 | JSX、Hooks、性能优化模式、React 18/19 新特性 |
| Vue 核心 | [vue-core.md](vue-core.md) | 26 | 响应式原理、Composition API、组件通信、编译优化 |
| 算法速记 | [algorithms-core.md](algorithms-core.md) | 27 | 复杂度速查、数据结构选型、双指针/滑动窗口/DP 套路、高频题题眼 |
| 前端工程化 | [engineering-core.md](engineering-core.md) | 26 | 构建工具、包管理、Git 工作流、CI/CD、代码质量 |
| 架构设计 | [architecture-core.md](architecture-core.md) | 24 | 架构模式、BFF、ADR、微前端方案与沙箱/隔离 |
| 性能优化 | [performance-core.md](performance-core.md) | 22 | CWV 阈值、指标优化套路、资源加载、性能预算 |
| 行为面试 | [behavioral-core.md](behavioral-core.md) | 23 | STAR 法则、高频行为题框架、简历与薪资谈判策略 |

## 贡献规范

1. 卡片答案必须**自包含**（50-150 字核心要点），不能只放链接。
2. 末尾的"详细解析"链接格式为 `../by-domain/{文件}#{QID}`，QID 必须真实存在于主库。
3. 选材标准：高频必背——定义对比、易混淆点、口诀式结论、关键数字（阈值、复杂度、状态码）。
4. 新增/修改卡片后运行 `python scripts/validate-flashcards.py` 校验所有链接。
