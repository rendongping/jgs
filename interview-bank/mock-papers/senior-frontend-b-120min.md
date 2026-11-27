# 高级前端模拟卷 B（120 分钟 · Vue 方向）

> **目标岗位**：高级前端工程师（3-5 年经验）  
> **考试时长**：120 分钟，闭卷作答  
> **题量**：16 题，以面试总库 A 级（进阶）题为主，含 P 级框架原理题  
> **分值建议**：总分 100 分，各题分值见分部标题  
> **通过标准**：总分 ≥ 70 分，且全部 🔑 门槛题必须答对；系统设计题至少 1 题达到「良」  
> **选题范围**：框架原理（Vue 为主）/ JS·TS 进阶 / 工程化 / 性能 / 安全 / 场景与算法 / 系统设计  
> **参考答案**：本卷只列题目，点击题目链接跳转到 `by-domain/` 主库查看参考答案、评分维度与延伸追问。

## 第一部分：框架原理（3 题，共 18 分）

1. [FB-16-FS-P-025 Vue SSR / Nuxt 3 中有哪些需要注意的问题？](../by-domain/16-vue.md#FB-16-FS-P-025)（6 分） 🔑
2. [FB-16-FS-P-019 Vue 3 的编译器做了哪些优化？PatchFlag 和静态提升是什么？](../by-domain/16-vue.md#FB-16-FS-P-019)（6 分）
3. [FB-16-CO-A-023 Vue 中的 props 校验怎么做？](../by-domain/16-vue.md#FB-16-CO-A-023)（6 分）

## 第二部分：JS / TS 进阶（3 题，共 15 分）

4. [FB-01-CO-A-038 `structuredClone` 相比 `JSON.parse(JSON.stringify())` 解决了什么？哪些值仍然不能克隆？](../by-domain/01-javascript.md#FB-01-CO-A-038)（5 分）
5. [FB-01-CA-A-003 下面代码的输出顺序是什么？](../by-domain/01-javascript.md#FB-01-CA-A-003)（5 分） 🔑
6. [FB-02-CO-A-001 什么是泛型约束（Generic Constraints）？](../by-domain/02-typescript.md#FB-02-CO-A-001)（5 分）

## 第三部分：工程化（3 题，共 15 分）

7. [FB-10-CO-A-005 Bundle Splitting 和 Code Splitting 有什么区别？](../by-domain/10-build-tools.md#FB-10-CO-A-005)（5 分）
8. [FB-13-CO-A-001 Vitest 和 Jest 有什么主要区别？](../by-domain/13-code-quality.md#FB-13-CO-A-001)（5 分）
9. [FB-23-CO-A-022 node_modules 体积膨胀如何治理？](../by-domain/23-package-supply-chain.md#FB-23-CO-A-022)（5 分）

## 第四部分：性能工程（2 题，共 12 分）

10. [FB-27-PE-A-011 如何优化 Webpack/Vite 构建速度](../by-domain/27-performance.md#FB-27-PE-A-011)（6 分） 🔑
11. [FB-27-PE-A-010 如何减少首屏 JavaScript 体积](../by-domain/27-performance.md#FB-27-PE-A-010)（6 分）

## 第五部分：Web 安全（1 题，共 5 分）

12. [FB-05-SE-A-008 请简述 OAuth 2.0 授权码模式的基本流程及前端注意事项。](../by-domain/05-security.md#FB-05-SE-A-008)（5 分）

## 第六部分：场景设计（1 题，共 7 分）

13. [FB-01-SC-A-008 设计一个"对象被回收后缓存自动失效"的缩略图缓存。](../by-domain/01-javascript.md#FB-01-SC-A-008)（7 分）

## 第七部分：算法编码（1 题，共 8 分）

14. [FB-08-CD-A-044 括号生成——生成所有有效的 n 对括号组合。](../by-domain/08-algorithms.md#FB-08-CD-A-044)（8 分）

## 第八部分：系统设计（2 题，共 20 分）

15. [FB-25-SD-A-015 设计一个统一的前端请求层](../by-domain/25-system-architecture.md#FB-25-SD-A-015)（10 分） 🔑
16. [FB-29-SD-A-002 如何设计一个支持乐观更新的全局状态方案？](../by-domain/29-data-state.md#FB-29-SD-A-002)（10 分）

---

## 评分建议

- **门槛题（🔑，共 4 道）**：以下题目考察岗位核心能力，**必须答对**，任一答错建议直接不予通过，不论总分：
  - [FB-16-FS-P-025 Vue SSR / Nuxt 3 中有哪些需要注意的问题？](../by-domain/16-vue.md#FB-16-FS-P-025)
  - [FB-01-CA-A-003 下面代码的输出顺序是什么？](../by-domain/01-javascript.md#FB-01-CA-A-003)
  - [FB-27-PE-A-011 如何优化 Webpack/Vite 构建速度](../by-domain/27-performance.md#FB-27-PE-A-011)
  - [FB-25-SD-A-015 设计一个统一的前端请求层](../by-domain/25-system-architecture.md#FB-25-SD-A-015)
- **通过标准**：总分 ≥ 70 分且门槛题全部答对。每题按主库该题的「评分维度」逐项给分，答出 80% 以上要点记满分。
- **追问建议**：每道题可结合主库「延伸追问」追问 1-2 层，考察理解深度而非背诵。
- **时间分配建议**：概念/原理题每题 3-5 分钟，编码与场景题每题 10-15 分钟，系统设计大题每题 20-25 分钟。
