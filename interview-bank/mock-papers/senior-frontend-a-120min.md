# 高级前端模拟卷 A（120 分钟 · React 方向）

> **目标岗位**：高级前端工程师（3-5 年经验）  
> **考试时长**：120 分钟，闭卷作答  
> **题量**：16 题，以面试总库 A 级（进阶）题为主，含 P 级框架原理题  
> **分值建议**：总分 100 分，各题分值见分部标题  
> **通过标准**：总分 ≥ 70 分，且全部 🔑 门槛题必须答对；系统设计题至少 1 题达到「良」  
> **选题范围**：框架原理（React 为主）/ JS·TS 进阶 / 工程化 / 性能 / 安全 / 场景与算法 / 系统设计  
> **参考答案**：本卷只列题目，点击题目链接跳转到 `by-domain/` 主库查看参考答案、评分维度与延伸追问。

## 第一部分：框架原理（3 题，共 18 分）

1. [FB-15-FS-P-053 React Compiler 是什么？它能解决什么问题？](../by-domain/15-react.md#FB-15-FS-P-053)（6 分） 🔑
2. [FB-15-FS-P-058 React 的 useDeferredValue 使用场景是什么？](../by-domain/15-react.md#FB-15-FS-P-058)（6 分）
3. [FB-15-CO-A-048 如何优化 React 组件的 re-render？](../by-domain/15-react.md#FB-15-CO-A-048)（6 分）

## 第二部分：JS / TS 进阶（3 题，共 15 分）

4. [FB-01-CO-A-031 除了 NumberFormat，Intl 家族还有哪些 API？各自解决什么问题？](../by-domain/01-javascript.md#FB-01-CO-A-031)（5 分）
5. [FB-01-CA-A-023 下面 `structuredClone` 代码的输出或行为分别是什么？](../by-domain/01-javascript.md#FB-01-CA-A-023)（5 分） 🔑
6. [FB-02-CO-A-009 TypeScript 类的访问修饰符有哪些？](../by-domain/02-typescript.md#FB-02-CO-A-009)（5 分）

## 第三部分：工程化（3 题，共 15 分）

7. [FB-10-CO-A-017 从 Webpack 迁移到 Vite 需要考虑哪些因素和步骤？](../by-domain/10-build-tools.md#FB-10-CO-A-017)（5 分）
8. [FB-13-CO-A-013 测试覆盖率报告中的 “Uncovered Line #s” 怎么看？如何据此补测试？](../by-domain/13-code-quality.md#FB-13-CO-A-013)（5 分）
9. [FB-23-CO-A-020 如何处理依赖版本冲突？](../by-domain/23-package-supply-chain.md#FB-23-CO-A-020)（5 分）

## 第四部分：性能工程（2 题，共 12 分）

10. [FB-27-PE-A-001 如何优化 LCP（Largest Contentful Paint）？](../by-domain/27-performance.md#FB-27-PE-A-001)（6 分） 🔑
11. [FB-27-PE-A-007 字体加载优化策略](../by-domain/27-performance.md#FB-27-PE-A-007)（6 分）

## 第五部分：Web 安全（1 题，共 5 分）

12. [FB-05-SE-A-011 CSP Report-Only 模式有什么用？](../by-domain/05-security.md#FB-05-SE-A-011)（5 分）

## 第六部分：场景设计（1 题，共 7 分）

13. [FB-01-SC-A-001 设计一个带私有状态的购物车模块：闭包、`class #` 私有字段、WeakMap 三种方案如何取舍？](../by-domain/01-javascript.md#FB-01-SC-A-001)（7 分）

## 第七部分：算法编码（1 题，共 8 分）

14. [FB-08-CD-A-026 最小覆盖子串。](../by-domain/08-algorithms.md#FB-08-CD-A-026)（8 分）

## 第八部分：系统设计（2 题，共 20 分）

15. [FB-25-SD-A-002 设计一个支持多终端接入的 BFF 层](../by-domain/25-system-architecture.md#FB-25-SD-A-002)（10 分） 🔑
16. [FB-29-SD-A-003 设计前端状态持久化层（刷新恢复、版本迁移、多标签页）](../by-domain/29-data-state.md#FB-29-SD-A-003)（10 分）

---

## 评分建议

- **门槛题（🔑，共 4 道）**：以下题目考察岗位核心能力，**必须答对**，任一答错建议直接不予通过，不论总分：
  - [FB-15-FS-P-053 React Compiler 是什么？它能解决什么问题？](../by-domain/15-react.md#FB-15-FS-P-053)
  - [FB-01-CA-A-023 下面 `structuredClone` 代码的输出或行为分别是什么？](../by-domain/01-javascript.md#FB-01-CA-A-023)
  - [FB-27-PE-A-001 如何优化 LCP（Largest Contentful Paint）？](../by-domain/27-performance.md#FB-27-PE-A-001)
  - [FB-25-SD-A-002 设计一个支持多终端接入的 BFF 层](../by-domain/25-system-architecture.md#FB-25-SD-A-002)
- **通过标准**：总分 ≥ 70 分且门槛题全部答对。每题按主库该题的「评分维度」逐项给分，答出 80% 以上要点记满分。
- **追问建议**：每道题可结合主库「延伸追问」追问 1-2 层，考察理解深度而非背诵。
- **时间分配建议**：概念/原理题每题 3-5 分钟，编码与场景题每题 10-15 分钟，系统设计大题每题 20-25 分钟。
