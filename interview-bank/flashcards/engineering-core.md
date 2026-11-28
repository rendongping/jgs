# 前端工程化核心

> 本文件是 **前端工程化**（构建 / 包管理 / Git / CI-CD / 代码质量）高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **26** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 构建工具

- **Q**：Webpack、Vite、Rollup 有什么区别？  
  **A**：Webpack：功能最全的打包器（loader 处理万物、plugin 生态庞大），构建时全量打包，大项目冷启动慢，适合复杂应用。Vite：开发态基于**原生 ESM** 按需编译（esbuild 预构建依赖），冷启动与 HMR 极快；生产用 Rollup 打包。Rollup：专注 ESM 库打包，tree-shaking 彻底、产物干净，适合**组件库/工具库**。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-B-001)
- **Q**：Loader 和 Plugin 的区别？  
  **A**：Loader 是**模块转换器**：在加载阶段把非 JS 资源转成可处理模块（如 ts-loader、css-loader），链式从右往左执行。Plugin 是**构建生命周期扩展**：基于 Tapable 钩子介入打包全流程（生成 HTML、提取 CSS、压缩），能力范围远大于 Loader。Loader 管"文件怎么转"，Plugin 管"构建过程做什么"。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-B-002)
- **Q**：什么是 Tree Shaking？什么条件下生效？  
  **A**：基于 ESM **静态结构**分析，删除未被引用的导出代码（dead code elimination）。生效条件：① 模块必须是 ESM（CJS 动态 require 无法静态分析）；② 代码无副作用，或 package.json 声明 `sideEffects: false` 告知可安全删除；③ 构建开发生产模式。常见失效原因：Babel 把 ESM 转成了 CJS、模块顶层有副作用、导入即用的 polyfill 写法。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-B-003)
- **Q**：什么是 HMR（热模块替换）？  
  **A**：开发时修改文件后**不刷新整页**，只把变更模块通过 WebSocket 推给浏览器，运行时替换对应模块并保留应用状态（如表单已填内容）。原理：dev server 编译变更模块 → 推送更新清单 → 运行时按模块边界执行 accept 回调。框架通过编译器为组件自动注入 HMR 边界（React Fast Refresh、Vue 的 HMR API）。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-B-004)
- **Q**：Source Map 是什么？生产环境如何配置？  
  **A**：Source Map 是压缩混淆产物 ↔ 源码的位置映射文件，供调试与错误监控还原堆栈。生产建议：用 `hidden-source-map`（生成但不暴露引用注释）或 `nosources-source-map`（不含源码内容），**只上传给监控平台**（Sentry 等），不公开部署——直接暴露等于公开源码。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-B-005)
- **Q**：产物文件名中 hash、chunkhash、contenthash 的区别？  
  **A**：hash：一次构建所有产物共用同一个 hash（任一文件变化全变，缓存全失效，不推荐）。chunkhash：按 chunk 计算，同 chunk 内文件共用（CSS 与 JS 会互相影响）。**contenthash：按文件内容计算**，文件内容不变 hash 不变，长缓存的最优选择——配合 HTML 协商缓存实现"内容变才发新版"。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-B-014)
- **Q**：Vite 为什么快？开发与生产构建有什么区别？  
  **A**：开发态快在两点：① **原生 ESM 按需编译**——浏览器直接请求模块，改哪个编哪个，无需全量打包；② 依赖用 **esbuild 预构建**（Go 编写，比 JS 快 10-100 倍），并把多文件依赖合并成单模块减少请求。生产构建用 Rollup（产物优化更成熟），两者行为差异（如 CJS 互操作）是 Vite 的已知坑点。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-A-002)
- **Q**：Babel 的 preset 和 plugin 有什么区别？  
  **A**：plugin 是单个语法/特性转换（如箭头函数转换）；preset 是**一组 plugin 的预设集合**。常用 `@babel/preset-env`：按 `targets`（browserslist）决定需要哪些转换；`useBuiltIns: 'usage'` + corejs 按需注入 polyfill。执行顺序：plugin 先于 preset，plugin 内部从左到右，preset 从右到左。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-B-006)
- **Q**：esbuild、SWC、Rspack 为什么比传统工具快？  
  **A**：共同点是**用编译型语言（Go/Rust）重写**前端工具链：esbuild（Go）与 SWC（Rust）做转译/压缩比 Babel/Terser（JS）快 10-100 倍，天然多线程并行、无 JIT 预热；Rspack（Rust）兼容 Webpack API 实现热替换级迁移。JS 单线程 + AST 反复序列化是传统工具的瓶颈。[详细解析](../by-domain/10-build-tools.md#FB-10-CO-A-006)

## 包管理与依赖

- **Q**：npm、yarn、pnpm 的核心区别？  
  **A**：npm/yarn Classic：扁平 node_modules + **依赖提升**（hoisting），带来幽灵依赖与不确定性。pnpm：**硬链接 + 符号链接**的全局内容寻址 store，node_modules 非扁平——每个包只能访问声明过的依赖（根治幽灵依赖），多项目共享磁盘存储省空间省安装时间。yarn Berry 另有 PnP 模式（无 node_modules，映射表解析）。[详细解析](../by-domain/23-package-supply-chain.md#FB-23-CO-B-001)
- **Q**：SemVer 版本规则？`^`、`~`、`*` 分别是什么？  
  **A**：`主版本.次版本.修订号`（MAJOR.MINOR.PATCH）：破坏性变更升 MAJOR、新增功能升 MINOR、修复 bug 升 PATCH。`^1.2.3`：允许次版本与修订升级（1.x.x，**0.x 时只允许修订**）；`~1.2.3`：只允许修订升级（1.2.x）；`*`：任意版本。lockfile 负责把范围**锁定为确切版本**保证可复现安装。[详细解析](../by-domain/23-package-supply-chain.md#FB-23-CO-B-003)
- **Q**：dependencies、devDependencies、peerDependencies 的区别？  
  **A**：dependencies：运行必需，随包安装。devDependencies：仅开发构建用（webpack、eslint），`npm install --production` 不装，库的产物不应打包它们。peerDependencies：**声明"宿主环境提供"**的依赖（如组件库对 react），自身不安装、由使用方版本决定，避免多份 React 并存；npm 7+ 会自动安装 peer 依赖并校验冲突。[详细解析](../by-domain/23-package-supply-chain.md#FB-23-CO-B-002)
- **Q**：什么是幽灵依赖（phantom dependencies）？危害？  
  **A**：代码里 import 了**未在 package.json 声明**的包，只因它被提升（hoist）到了 node_modules 根目录而"恰好能用"。危害：依赖方升级/包管理器换布局后莫名崩溃；依赖关系不透明无法治理。根治：pnpm 的非扁平结构、ESLint 的 import/no-extraneous-dependencies 规则。[详细解析](../by-domain/23-package-supply-chain.md#FB-23-CO-B-007)
- **Q**：lockfile 是什么？为什么必须提交？  
  **A**：lockfile（package-lock.json/yarn.lock/pnpm-lock.yaml）记录依赖树**确切版本、下载地址与 integrity 哈希**。提交它保证：团队与 CI 安装结果完全一致（可复现构建）、`npm ci` 按锁安装更快更可靠、供应链审计有依据。SemVer 范围（`^`）的不确定性正是由 lockfile 收敛的。[详细解析](../by-domain/23-package-supply-chain.md#FB-23-CO-B-004)
- **Q**：Monorepo 与 Multirepo 的区别？  
  **A**：Monorepo：多包共一个仓库（pnpm workspace + Turborepo/Nx），代码共享直接、跨包改动一次提交原子完成、统一工具链；代价是仓库膨胀、CI 需 affected 增量优化、权限粒度粗。Multirepo：每包独立仓库，边界清晰、独立发布，但共享代码要发包、联调痛苦。选型看组织协作密度而非技术偏好。[详细解析](../by-domain/11-monorepo.md#FB-11-CO-B-001)
- **Q**：changesets 的工作流程是什么？  
  **A**：Monorepo 版本与发布管理工具：开发者在 PR 中运行 `changeset` 生成描述文件（哪些包 + patch/minor/major + 变更说明）→ 合并后 CI 执行 `changeset version` 汇总消费描述文件、**联动计算版本号**（含依赖方）并生成 CHANGELOG → `changeset publish` 发布。核心收益：版本语义由开发者在写代码时声明，发布自动化且可追溯。[详细解析](../by-domain/11-monorepo.md#FB-11-EN-A-005)

## Git 工作流

- **Q**：merge 和 rebase 的区别？  
  **A**：merge：创建合并提交把两条历史汇合，**保留真实历史**，可能有菱形结构，公共分支用它。rebase：把本分支提交**变基**到目标分支最新点上，历史线性整洁，但改写了提交（新 SHA）——**黄金法则：永远不要 rebase 已推送/被他人使用的公共分支**。个人特性分支合主干前 rebase 整理，合入用 merge。[详细解析](../by-domain/20-git-workflow.md#FB-20-CO-B-003)
- **Q**：git reset 的 --soft / --mixed / --hard 区别？  
  **A**：三者都移动 HEAD 到指定提交，区别在对暂存区与工作区的处理：`--soft` 只动 HEAD（改动留在暂存区，适合改提交/合并多个提交）；`--mixed`（默认）HEAD + 重置暂存区（改动留在工作区，即撤销 add）；`--hard` HEAD + 暂存区 + 工作区全部重置（**丢弃改动，危险**）。误操作可用 `git reflog` 找回。[详细解析](../by-domain/20-git-workflow.md#FB-20-CO-B-006)
- **Q**：git revert 和 git reset 的区别？  
  **A**：revert：创建**新提交**来反向抵消指定提交的内容，不改写历史——公共分支回滚的正确姿势，可安全推送。reset：移动 HEAD 指针**删除**后续提交，改写历史，只适合本地未推送的提交。线上回滚用 revert（或结合回滚发布），本地整理用 reset。[详细解析](../by-domain/20-git-workflow.md#FB-20-CO-B-007)
- **Q**：什么是 Conventional Commits？带来哪些自动化收益？  
  **A**：提交信息规范：`type(scope): description`，type 如 feat/fix/docs/refactor/chore，body 与 BREAKING CHANGE 脚注。收益：配合 commitlint 在 CI/钩子里强制校验；工具可**自动生成 CHANGELOG、推导语义化版本号**（feat→minor、fix→patch、BREAKING→major），是 changesets 等发布自动化的输入。[详细解析](../by-domain/20-git-workflow.md#FB-20-EN-A-010)

## CI/CD 与质量

- **Q**：CI、持续交付、持续部署的区别？  
  **A**：CI（持续集成）：频繁合并代码到主干，每次提交自动构建 + 测试 + 静态检查，尽早暴露问题。持续交付：CI 之上，产物**始终处于可发布状态**，发布需人工点按钮。持续部署：进一步自动化，通过质量门禁的变更**自动发布上线**。三者是自动化程度的递进。[详细解析](../by-domain/12-ci-cd.md#FB-12-CO-B-001)
- **Q**：蓝绿部署与金丝雀发布（灰度）的区别？  
  **A**：蓝绿：维护蓝（旧）绿（新）两套完整环境，切流一次性从蓝到绿，回滚 = 切回，成本高但瞬时。金丝雀：新版本先放给**小比例流量**（按用户/百分比），观察指标无异常逐步放大，发现问题即时止损，适合高风险变更。前端实现：CDN 边缘分流、入口 HTML 按规则下发不同版本静态资源、特性开关。[详细解析](../by-domain/12-ci-cd.md#FB-12-EN-A-005)
- **Q**：ESLint 和 Prettier 有什么区别？能否只用一个？  
  **A**：ESLint：**代码质量**检查（潜在 bug、最佳实践、规范约定，如 no-unused-vars），可自动修复部分问题。Prettier：**格式化**工具（缩进、引号、换行），意见统一零配置哲学。分工明确：格式交给 Prettier，质量交给 ESLint，用 `eslint-config-prettier` 关掉 ESLint 中冲突的格式规则。只用 ESLint 做格式会导致规则打架。[详细解析](../by-domain/13-code-quality.md#FB-13-CO-B-001)
- **Q**：Husky 和 lint-staged 分别做什么？  
  **A**：Husky：管理 **Git Hooks**（pre-commit、commit-msg 等），把脚本挂到提交流程上。lint-staged：让钩子**只对暂存区（staged）文件**运行检查（eslint --fix、prettier），避免全仓扫描慢、也防止把别人的历史问题算你头上。典型组合：pre-commit 跑 lint-staged，commit-msg 跑 commitlint。注意客户端钩子可 `--no-verify` 绕过，CI 仍需兜底。[详细解析](../by-domain/13-code-quality.md#FB-13-CO-B-002)
- **Q**：什么是测试金字塔？给前端什么指导？  
  **A**：自下而上：**单元测试**（最多，快、稳定、定位准）→ **集成/组件测试**（适量，验证模块协作）→ **E2E 测试**（最少，慢、脆弱、维护贵，只覆盖核心链路）。指导：别把大量用例堆在 E2E（倒金字塔反模式）；前端现代实践是 Testing Trophy——静态检查 + 单元为底，**集成测试占比最大**（Testing Library 理念），E2E 只保主干流程。[详细解析](../by-domain/13-code-quality.md#FB-13-CO-B-007)
- **Q**：单元测试、集成测试、端到端测试的区别？  
  **A**：单元：最小可测单元（函数/组件）隔离验证，依赖用 mock，毫秒级。集成：多个模块协作（如表单组件 + 请求层 + MSW mock 接口），验证交互契约。E2E：真实浏览器跑完整用户路径（Playwright/Cypress），覆盖真实环境但慢且易 flaky。取舍：越往上真实度越高、速度与稳定性越差。[详细解析](../by-domain/13-code-quality.md#FB-13-CO-B-003)
