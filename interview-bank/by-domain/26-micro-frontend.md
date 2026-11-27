# 微前端 面试题

> 本题库共收录 **92** 道面试题（基础 14 / 进阶 35 / 深入 24 / 架构 19）。
> 本文件收录微前端相关面试题，目标题量 100 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、框架原理题、性能优化题、安全题、工程化题、软技能题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（11 道）{#basic}

<a id="FB-26-CO-B-001"></a>
### FB-26-CO-B-001：什么是微前端？它主要解决哪些问题？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、组件化、架构设计、前端工程化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释微前端的概念，并说明它主要解决哪些问题、适合什么样的组织与项目。

**参考答案**：

微前端（Micro-Frontend）是把前端应用拆分成多个可独立开发、独立部署、独立运行的子应用，再由一个基座应用（或路由网关）把它们组合成完整用户体验的架构风格。它借鉴了微服务的思想，但运行在浏览器端。

核心解决的问题：

1. **巨石应用演进困难**：代码库膨胀后编译慢、发布耦合、任何小改动都要全量回归。
2. **团队规模化协作难**：大团队在同一仓库里容易产生代码冲突、发布冲突和沟通成本。
3. **技术栈固化**：子应用可以按业务域选择最合适的技术栈，避免被单一框架版本绑架。
4. **渐进式重构**：可以逐步把老系统拆出来，而不是一次性重写。

适用场景：

- 中后台大盘、运营平台等多业务线聚合的大型 Web 应用。
- 多团队并行开发、需要独立发布节奏的产品。
- 存在历史遗留系统，需要渐进式现代化改造的项目。

不适用场景：

- 小型项目或单一团队维护的项目，拆分带来的运维复杂度可能得不偿失。
- 对首屏性能要求极高、且子应用间耦合度本来就很高的场景。

**评分维度**：
- 能说明微前端是可独立开发部署的子应用组合（40%）
- 能列出至少 3 个解决的问题（30%）
- 能给出适用与不适用场景的判断（30%）

**常见错误**：
- 把微前端简单等同于“iframe 嵌页面”。
- 认为微前端一定能提升性能，忽略组合带来的额外开销。
- 忽略组织与治理维度，只谈技术实现。

**延伸追问**：
- 微前端和组件化、Monorepo 有什么区别？
- 什么情况下微前端会变成“为了拆分而拆分”？

**相关题目**：
- [FB-26-CO-B-002 微前端与巨石应用对比](#FB-26-CO-B-002)
- [FB-26-SD-R-024 从巨石应用迁移到微前端](#FB-26-SD-R-024)

**参考资源**：
- [Micro-Frontends.org](https://micro-frontends.org/)
- [qiankun 官网](https://qiankun.umijs.org/)

**口头回答版**：
> 微前端就是把一个大前端应用拆成多个小应用，每个小应用可以独立开发、独立部署，然后再由一个基座把它们拼起来。它主要解决巨石应用越来越难维护、团队之间发布耦合、技术栈不好升级的问题。适合多团队、多业务线的大型中后台项目；小项目没必要硬上。

---

<a id="FB-26-CO-B-002"></a>
### FB-26-CO-B-002：微前端和传统的巨石应用相比有哪些优劣？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、架构设计、前端工程化、性能
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请对比微前端架构与传统单页巨石应用，分别说明它们的优势与劣势。

**参考答案**：

| 维度 | 巨石应用 | 微前端 |
|------|---------|--------|
| 代码规模 | 单一仓库，体积随业务线性膨胀 | 按业务域拆分，单个子应用可控 |
| 团队边界 | 边界模糊，容易互相影响 | 按子应用划分团队，职责清晰 |
| 部署耦合 | 任何改动都需要整体发布 | 子应用可独立部署、回滚 |
| 技术栈 | 统一但难以升级 | 可按域选择，支持渐进升级 |
| 运行时复杂度 | 低 | 高，需要路由、状态、样式、沙箱等协调机制 |
| 性能 | 首次加载可能较大，但运行期无额外开销 | 按需加载子应用，但基座和公共依赖管理带来新挑战 |
| 可观测性 | 统一，链路清晰 | 需要跨子应用追踪、统一埋点规范 |

优势总结：

- 独立开发、独立部署、独立运行。
- 团队自治，降低沟通与发布冲突。
- 支持渐进式重构和技术异构。

劣势/挑战总结：

- 运行时集成复杂：路由、状态、样式、公共依赖、沙箱。
- 性能风险：重复加载依赖、子应用切换白屏、资源冗余。
- 治理难度：公共组件、规范、监控、版本管理需要顶层设计。

**评分维度**：
- 能从代码规模、部署、团队、技术栈等维度对比（50%）
- 能说出微前端的 3 个以上优势（25%）
- 能指出运行时复杂度和治理挑战（25%）

**常见错误**：
- 只谈优势不谈挑战。
- 把“微前端”和“性能更好”直接划等号。
- 忽视团队与流程因素。

**延伸追问**：
- 既然微前端有这么多挑战，什么指标说明我们“需要”微前端？
- 微前端和 Monorepo 可以同时使用吗？

**相关题目**：
- [FB-26-CO-B-001 什么是微前端](#FB-26-CO-B-001)
- [FB-26-EN-R-028 微前端团队 CI/CD 与仓库组织](#FB-26-EN-R-028)

**参考资源**：
- [Micro Frontends: The Good, The Bad, and The Ugly](https://www.thoughtworks.com/insights/blog/micro-frontends-good-bad-ugly)

**口头回答版**：
> 巨石应用代码在一个仓库里，构建和发布都绑在一起，技术栈升级也困难；微前端把应用拆成多个子应用，每个子应用可以独立开发部署，团队边界更清晰，技术栈也能按业务选。但代价是运行时变复杂了，路由、状态、样式、公共依赖都需要协调，还可能带来性能开销和治理难度。

---

<a id="FB-26-CO-B-003"></a>
### FB-26-CO-B-003：常见的微前端实现方案有哪些？各有什么特点？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、qiankun、Module Federation、前端工程化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请列举常见的微前端实现方案，并对比它们的特点、适用场景和主要代表框架/工具。

**参考答案**：

常见方案可以分为四类：

1. **iframe 方案**
   - 特点：浏览器原生隔离，JS、CSS、DOM 完全独立；实现最简单。
   - 缺点：路由同步困难、弹窗遮罩层受限、性能与体验差、SEO 不友好。
   - 适用：内部工具、临时集成、对隔离要求极高的老系统。

2. **JS 沙箱类方案（基于路由切换的应用级微前端）**
   - 代表：single-spa、qiankun、micro-app、wujie。
   - 特点：子应用以独立的 SPA 形式存在，基座负责路由调度和生命周期管理；通过 JS 沙箱和样式隔离实现共存。
   - 适用：中后台多子应用聚合、团队自治场景。

3. **Web Components / 原生组件化方案**
   - 特点：使用 Custom Elements + Shadow DOM，组件级复用，隔离性强。
   - 缺点：浏览器兼容性、跨框架封装成本、子应用生命周期管理弱。
   - 适用：组件级共享、设计体系跨框架分发。

4. **Module Federation（模块联邦）**
   - 代表：Webpack Module Federation、Rspack Module Federation、Native Federation。
   - 特点：构建时/运行时共享模块，粒度更细；共享依赖更自然。
   - 缺点：强依赖构建工具，运行时版本冲突需要精细管理。
   - 适用：希望共享组件/工具库、构建产物紧密集成的场景。

选型建议：

- 需要强隔离、技术异构、独立部署：选 qiankun / micro-app 等沙箱类方案。
- 需要共享组件、构建产物紧耦合：选 Module Federation。
- 需要跨框架组件级复用：选 Web Components。
- 快速集成、隔离第一：选 iframe。

**评分维度**：
- 能列出 iframe、JS 沙箱、Web Components、Module Federation 四类方案（40%）
- 能对比隔离性、路由、共享能力、适用场景（40%）
- 能给出选型建议（20%）

**常见错误**：
- 把 iframe 的优点说成“零成本”，忽略路由和体验问题。
- 认为 Module Federation 只能用于微前端，其实它更多解决模块共享。
- 把 single-spa 和 qiankun 混为一谈。

**延伸追问**：
- 如果要同时支持 React 子应用和 Vue 子应用，哪种方案更合适？
- Web Components 的 Shadow DOM 能完全解决样式隔离吗？

**相关题目**：
- [FB-26-CO-A-012 Web Components 作为微前端容器的优劣](#FB-26-CO-A-012)
- [FB-26-CP-R-026 微前端技术选型对比](#FB-26-CP-R-026)

**参考资源**：
- [single-spa 官网](https://single-spa.js.org/)
- [Module Federation 文档](https://module-federation.io/)

**口头回答版**：
> 常见方案有四类：iframe 最简单隔离最强但体验差；JS 沙箱类比如 single-spa、qiankun，子应用是独立 SPA，基座负责调度；Web Components 用 Shadow DOM 做组件级隔离；Module Federation 是在构建或运行时共享模块，适合紧耦合共享组件。选型要看是要强隔离独立部署，还是要共享组件和依赖。

---

<a id="FB-26-CO-B-004"></a>
### FB-26-CO-B-004：qiankun 中子应用需要暴露哪些生命周期？registerMicroApps 和 start 做了什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：高级
**面试知识域**：26 微前端
**标签**：微前端、qiankun、生命周期、前端工程化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 qiankun 子应用需要导出的生命周期函数，以及基座中 `registerMicroApps` 和 `start` 的作用。

**参考答案**：

qiankun 的子应用需要暴露一组标准的生命周期函数，供基座在适当时机调用。手动加载模式下通过 `loadMicroApp` 也会触发这些生命周期。

子应用需要导出的生命周期：

- `bootstrap(props)`：只会在子应用第一次加载时调用，用于初始化不会重复执行的全局逻辑。
- `mount(props)`：子应用被激活时调用，负责渲染到基座提供的容器节点。
- `unmount(props)`：子应用被切换走或销毁时调用，负责卸载 React/Vue 实例、清理事件、释放内存。
- `update(props)`（可选）：子应用 props 更新时调用，支持热更新参数。

示例（基于 Vue 3）：

```js
import { createApp } from 'vue';
import App from './App.vue';

let app = null;

export async function bootstrap() {
  console.log('vue app bootstraped');
}

export async function mount(props) {
  app = createApp(App);
  app.mount(props.container ? props.container.querySelector('#app') : '#app');
}

export async function unmount() {
  app.unmount();
  app = null;
}
```

基座 API：

- `registerMicroApps(apps, lifeCycles?)`：注册所有子应用配置，包括 `name`、`entry`、`container`、`activeRule`。
- `start(opts)`：启动 qiankun，开始监听路由变化，根据 `activeRule` 匹配并加载子应用。

```js
import { registerMicroApps, start } from 'qiankun';

registerMicroApps([
  {
    name: 'app-vue',
    entry: '//localhost:8081',
    container: '#subapp-viewport',
    activeRule: '/app-vue',
  },
]);

start({
  sandbox: {
    experimentalStyleIsolation: true,
  },
});
```

**评分维度**：
- 能说出 bootstrap、mount、unmount 三个核心生命周期（40%）
- 能说明 mount 中使用的容器来自基座 props（30%）
- 能区分 registerMicroApps 和 start 的职责（30%）

**常见错误**：
- 忘记在 unmount 中清理实例，导致内存泄漏。
- 认为子应用必须改写成 UMD 包，其实支持 ES module 导出。
- 把 props.container 当成字符串直接 `app.mount(props.container)`，未处理 Vue/React 的挂载差异。

**延伸追问**：
- 如果子应用是 history 路由，activeRule 应该怎么写？
- 多个子应用同时激活时，qiankun 如何管理它们的生命周期？

**相关题目**：
- [FB-26-FS-A-009 qiankun JS 沙箱原理](#FB-26-FS-A-009)
- [FB-26-CO-B-006 基座与子应用路由协调](#FB-26-CO-B-006)

**参考资源**：
- [qiankun 指南 - 子应用接入](https://qiankun.umijs.org/zh/guide/tutorial)

**口头回答版**：
> qiankun 子应用要导出 bootstrap、mount、unmount 三个生命周期，分别做初始化、渲染和卸载。基座用 registerMicroApps 把子应用配置注册好，再用 start 启动路由监听。mount 时基座会把容器节点通过 props.container 传给子应用，子应用要把自己的应用挂到这个容器里。

---

<a id="FB-26-CO-B-005"></a>
### FB-26-CO-B-005：single-spa 是什么？它和 qiankun 的关系是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：高级
**面试知识域**：26 微前端
**标签**：微前端、qiankun、前端工程化
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 single-spa 的定位，并说明 single-spa 与 qiankun 之间的关系与差异。

**参考答案**：

single-spa 是一个用于前端微服务化的 JavaScript 框架，核心职责是**路由监听和应用生命周期调度**。它把每个子应用抽象成一个可以注册、加载、挂载、卸载的“应用”，并根据 URL 决定当前激活哪些应用。

qiankun 基于 single-spa 进行二次封装，主要增加了：

- **HTML Entry**：子应用只需要提供一个入口 URL，qiankun 会自动解析 HTML，提取 JS/CSS 资源并执行。
- **JS 沙箱**：基于 Proxy 的 Sandbox，隔离子应用对 window 的修改。
- **样式隔离**：支持 Shadow DOM、Scoped CSS 等实验性方案。
- **预加载**：支持配置子应用资源预加载策略。
- **更简单的接入**：对子应用导出生命周期的要求更友好。

关系：

- single-spa 是“内核”，负责应用注册、路由劫持、生命周期调度。
- qiankun 是“完整解决方案”，在中国前端社区更流行，开箱即用。

差异对比：

| 维度 | single-spa | qiankun |
|------|-----------|---------|
| 定位 | 微前端路由与生命周期调度器 | 完整微前端框架 |
| Entry | 通常是 JS entry（UMD/Parcel） | 支持 HTML entry |
| 沙箱 | 无内置沙箱 | 内置 ProxySandbox 等 |
| 样式隔离 | 不提供 | 提供 |
| 社区与文档 | 海外为主 | 国内为主 |

**评分维度**：
- 能说明 single-spa 负责路由监听和生命周期调度（40%）
- 能说明 qiankun 是在 single-spa 基础上增加了 HTML entry、沙箱、样式隔离（40%）
- 能指出两者定位和职责差异（20%）

**常见错误**：
- 认为 qiankun 完全替代了 single-spa，其实底层仍依赖其调度能力。
- 把 single-spa 说成“国产框架”。
- 认为 single-spa 自带沙箱。

**延伸追问**：
- 如果不使用 qiankun，只用 single-spa，需要自行解决哪些问题？
- single-spa 的 `registerApplication` 和 qiankun 的 `registerMicroApps` 对应关系是什么？

**相关题目**：
- [FB-26-FS-A-010 single-spa 路由劫持原理](#FB-26-FS-A-010)
- [FB-26-CO-B-004 qiankun 生命周期](#FB-26-CO-B-004)

**参考资源**：
- [single-spa 架构](https://single-spa.js.org/docs/overview)
- [qiankun 与 single-spa 关系](https://qiankun.umijs.org/zh/guide)

**口头回答版**：
> single-spa 是一个负责路由监听和子应用生命周期调度的框架，它根据 URL 决定加载、挂载、卸载哪个子应用。qiankun 是在 single-spa 基础上封装的中国版完整方案，增加了 HTML entry、JS 沙箱、样式隔离、预加载这些能力，开箱即用。简单说 single-spa 是内核，qiankun 是完整解决方案。

---

<a id="FB-26-CO-B-006"></a>
### FB-26-CO-B-006：微前端场景下基座应用和子应用的路由如何协调？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：高级
**面试知识域**：26 微前端
**标签**：微前端、路由、SPA、qiankun
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明在微前端架构中，基座路由和子应用路由如何配合工作，常见的路由模式有哪些？

**参考答案**：

微前端中的路由需要“两层路由”协同：

1. **基座路由（一级路由）**：负责根据 URL 匹配并激活对应的子应用。常见的匹配规则有 `activeRule: '/app-vue'`。
2. **子应用路由（二级路由）**：子应用内部继续使用自己的 Router（如 React Router、Vue Router）管理页面切换。

常见模式：

- **hash 模式**：
  - 基座通过 hash 变化匹配子应用。
  - 优点：不依赖服务端配置。
  - 缺点：URL 不够美观，子应用间跳转需要统一 hash 规范。

- **history 模式**：
  - 基座和子应用都使用 HTML5 History API。
  - 优点：URL 更自然。
  - 缺点：需要服务端对所有子应用入口做 fallback 到基座 index.html。

协调要点：

- 子应用应配置 `base` / `basename`，使其路由在子路径下正常工作。
- 基座不要拦截子应用内部路由事件，避免循环触发。
- 子应用被卸载时应清理自己的路由监听器，避免内存泄漏。

示例（Vue Router 子应用）：

```js
const router = createRouter({
  history: createWebHistory('/app-vue'),
  routes,
});
```

基座 activeRule 可写为函数以支持更复杂的匹配：

```js
activeRule: (location) => location.pathname.startsWith('/app-vue'),
```

**评分维度**：
- 能区分基座路由和子应用路由两层职责（40%）
- 能说明 hash 与 history 模式的取舍（30%）
- 能提到 basename 和 activeRule 的配合（30%）

**常见错误**：
- 子应用没有配置 basename，导致刷新 404 或路由跳转异常。
- 基座和子应用同时监听 popstate，造成路由抖动。
- 认为所有子应用必须统一使用同一种路由模式。

**延伸追问**：
- 子应用之间如何跳转？直接操作 `window.history` 还是通过基座提供的方法？
- 多个子应用同时激活时，路由冲突怎么解决？

**相关题目**：
- [FB-26-SD-P-019 微前端路由协调深入](#FB-26-SD-P-019)
- [FB-26-CO-B-004 qiankun 生命周期](#FB-26-CO-B-004)

**参考资源**：
- [qiankun 路由说明](https://qiankun.umijs.org/zh/guide/tutorial#%E5%AD%90%E5%BA%94%E7%94%A8%E8%B7%AF%E7%94%B1)

**口头回答版**：
> 微前端路由分两层：基座根据 URL 决定激活哪个子应用，子应用内部再用自己的 Router 管理页面。可以用 hash 模式，简单但 URL 不好看；也可以用 history 模式，URL 自然但需要服务端配置 fallback。子应用要配 basename，基座配 activeRule，两边不要互相拦截路由事件。

---

<a id="FB-26-CO-B-007"></a>
### FB-26-CO-B-007：微前端中样式隔离有哪些常见方案？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：高级
**面试知识域**：26 微前端
**标签**：微前端、qiankun、子应用隔离、前端工程化
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举微前端中解决子应用样式冲突的常见方案，并说明它们的原理和适用场景。

**参考答案**：

样式隔离是微前端必须解决的问题，常见方案：

1. **命名约定（BEM / CSS Modules / Scoped）**
   - 原理：通过类名前缀或编译时 hash 限定作用域。
   - 优点：无运行时开销，团队可落地。
   - 缺点：依赖团队规范，老项目改造成本高。

2. **Shadow DOM**
   - 原理：把子应用挂载到 Shadow Root 下，样式天然限定在 Shadow Tree 内。
   - 优点：浏览器原生隔离，彻底。
   - 缺点：全局样式难以透传，事件冒泡、弹窗 portal、部分 UI 库兼容性需注意。

3. **动态添加/移除样式标签（single-spa / qiankun）**
   - 原理：子应用挂载时插入 `<link/style>`，卸载时移除；基座样式始终保留。
   - 优点：实现简单，子应用间不会留下彼此样式。
   - 缺点：同时激活多子应用时无法隔离。

4. **Scoped CSS / 前缀转换（qiankun experimentalStyleIsolation）**
   - 原理：在运行时给子应用所有选择器添加限定属性选择器，如 `[data-qiankun-app1] .btn`。
   - 优点：不需要 Shadow DOM，兼容性好。
   - 缺点：运行时解析 CSS 有性能开销，部分复杂选择器可能转换不完整。

5. **CSS-in-JS**
   - 原理：通过 JS 生成唯一类名，天然作用域隔离。
   - 优点：配合 React 生态体验好。
   - 缺点：非通用方案，Vue/老项目接入成本高。

选型建议：

- 新项目：优先 BEM/CSS Modules/Scoped + 设计体系约束。
- 老项目接入 qiankun：可开启 experimentalStyleIsolation 或 Shadow DOM。
- 弹窗、工具提示类组件：需要考虑 portal 挂载点，Shadow DOM 可能不适用。

**评分维度**：
- 能列出至少 4 种样式隔离方案（40%）
- 能说明 Shadow DOM 和 Scoped CSS 的原理差异（30%）
- 能指出各方案的局限（30%）

**常见错误**：
- 认为 CSS Modules 能完全解决微前端样式冲突。
- 忽略同时激活多子应用时的隔离需求。
- 使用 Shadow DOM 时没处理全局主题和弹窗挂载问题。

**延伸追问**：
- Shadow DOM 下全局 CSS 变量如何透传？
- 如果子应用用 Tailwind 这种原子化 CSS，样式隔离怎么做？

**相关题目**：
- [FB-26-CD-A-016 手写样式前缀隔离](#FB-26-CD-A-016)
- [FB-26-FS-P-017 qiankun 沙箱深入](#FB-26-FS-P-017)

**参考资源**：
- [qiankun 样式隔离](https://qiankun.umijs.org/zh/guide/tutorial#%E6%A0%B7%E5%BC%8F%E9%9A%94%E7%A6%BB)

**口头回答版**：
> 样式隔离常见方案有：BEM、CSS Modules、Scoped 这些命名约定；Shadow DOM 原生隔离；qiankun 那种动态插拔样式标签；还有运行时给选择器加前缀的 experimentalStyleIsolation。新项目最好从源头规范命名，老项目接入可以开 qiankun 的样式隔离。Shadow DOM 隔离最彻底，但全局样式和弹窗 portal 要小心。

---

<a id="FB-26-CO-B-008"></a>
### FB-26-CO-B-008：微前端中公共依赖共享有哪些思路？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：高级
**面试知识域**：26 微前端
**标签**：微前端、Module Federation、构建、前端工程化
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明微前端中共享公共依赖（如 React、Vue、lodash、组件库）的常用思路，并分析各自的优缺点。

**参考答案**：

公共依赖共享直接影响打包体积和运行时一致性。常用思路：

1. **externals + CDN / 基座注入全局变量**
   - 原理：子应用构建时把 React/Vue 等设为 external，运行时在基座统一通过 `<script>` 引入。
   - 优点：简单，减少重复打包。
   - 缺点：所有子应用必须使用同一版本；全局变量污染；版本升级耦合。

2. **import map（SystemJS / 原生 importmap）**
   - 原理：通过映射表指定公共依赖的 URL，浏览器按地址加载一次。
   - 优点：子应用按需加载，基座统一控制版本映射。
   - 缺点：依赖浏览器支持或 SystemJS polyfill；版本冲突仍需上层策略解决。

```html
<script type="systemjs-importmap">
{
  "imports": {
    "react": "https://cdn.example.com/react@18.2.0/react.production.min.js",
    "react-dom": "https://cdn.example.com/react@18.2.0/react-dom.production.min.js"
  }
}
</script>
```

3. **Module Federation shared**
   - 原理：构建工具在运行时建立 shared scope，子应用声明所需依赖的版本范围，联邦自动决定去重或加载多版本。
   - 优点：版本管理灵活、自动降级加载、模块粒度共享。
   - 缺点：构建配置复杂、版本范围设计需要治理。

4. **Monorepo 公共包 / 私有组件库**
   - 原理：把公共逻辑抽到内部 npm 包或 workspace，各子应用独立引用并各自打包。
   - 优点：版本自由，构建稳定。
   - 缺点：重复打包，体积增加。

选型建议：

- 多团队独立子应用且版本统一：基座 externals/import map。
- 需要细粒度共享与版本兼容：Module Federation shared。
- 强隔离、版本不统一：各自打包 + Monorepo 公共包。

**评分维度**：
- 能说出 externals、import map、Module Federation、Monorepo 公共包四种思路（50%）
- 能分析版本统一与隔离性的权衡（30%）
- 能给出选型建议（20%）

**常见错误**：
- 认为共享依赖一定能减少体积，忽略版本冲突导致的多版本并存。
- 把所有依赖都 externals，导致运行时加载链路过长。
- 忽略公共依赖升级对所有子应用的影响。

**延伸追问**：
- 如果两个子应用依赖不同 major 版本的 React，怎么处理？
- Module Federation 的 shared 配置中 `requiredVersion` 和 `singleton` 是什么意思？

**相关题目**：
- [FB-26-CO-A-011 Module Federation 共享机制](#FB-26-CO-A-011)
- [FB-26-EN-P-021 公共依赖版本冲突](#FB-26-EN-P-021)

**参考资源**：
- [Webpack externals](https://webpack.js.org/configuration/externals/)
- [Module Federation shared](https://module-federation.io/configure/shared.html)

**口头回答版**：
> 公共依赖共享有几种思路：子应用构建时把 React/Vue 等 externals 掉，基座统一用 script 标签注入；或者用 import map 统一映射公共依赖的 URL；Module Federation 可以在运行时按版本范围共享模块；再就是 Monorepo 里抽公共包各子应用自己打包。选型要看版本要不要统一、要不要强隔离，以及能不能接受构建复杂度。

---

<a id="FB-26-SD-B-001"></a>
### FB-26-SD-B-001：设计一个微前端样式隔离的落地方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、样式隔离、CSS 方案、系统设计
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
你的团队要把一个基座应用和 4 个子应用（2 个 React、1 个 Vue2、1 个老 jQuery 系统）集成到一个微前端平台。多个团队并行开发，样式互相污染的问题已经出现。请设计一套可落地的样式隔离方案，包括技术选型、团队规范和验证手段。

**参考答案**：

1. **需求澄清**
   - 各子应用技术栈和 UI 库（Ant Design / Element / 自研）？UI 库版本是否统一？
   - 是否存在全局样式依赖（如老 jQuery 应用的全局 reset、`*` 选择器）？
   - 是否有"基座组件嵌入子应用"或反向的混排需求？Shadow DOM 方案对此不友好。

2. **方案设计**（分层落地，不是单选）
   - **构建层**：所有子应用强制接入 CSS Modules 或 `postcss-prefix-selector`，构建产物自动带应用前缀，团队无感知。
   - **运行时**：基座用 qiankun 开启 `sandbox: { experimentalStyleIsolation: true }`（scoped 模式），为子应用 DOM 自动加属性选择器。
   - **规范层**：禁止子应用写全局选择器（`*`、`body`、标签选择器直接定义）；全局变量统一走基座下发的 CSS 变量；第三方 UI 库的弹窗类组件（挂到 body 下）要单独处理——配置 `getContainer` 挂回子应用容器内。
   - **验证层**：code review + stylelint 规则（禁止全局选择器）+ 集成测试（多应用共存页面截图比对）。

3. **取舍**
   - Shadow DOM 隔离最彻底，但弹窗挂载点、第三方库事件代理（如按 document 监听）会出问题，且老 jQuery 系统改造量大——本场景不选。
   - 属性选择器方案（scoped）有运行时开销但改造小，是性价比最高的主线方案。
   - 老 jQuery 系统隔离不了的，用 iframe 承载兜底。

4. **衡量指标**
   - 样式污染类缺陷数、stylelint 规则命中数、多应用共存页面视觉回归通过率。

**评分维度**：
- 方案分层（30%）：是否覆盖构建层、运行时、规范、验证四层而非只靠框架开关
- 边界场景（30%）：弹窗挂 body、全局 reset、老系统改造等坑是否点到
- 取舍合理性（25%）：Shadow DOM 与 scoped 方案的权衡是否结合本场景
- 指标意识（15%）：是否有可验证的验收标准

**常见错误**：
- 只答"开 qiankun 的 sandbox 就行了"，不知道 `experimentalStyleIsolation` 对挂载到 body 的弹窗、下拉不生效。
- 选 Shadow DOM 却没考虑第三方 UI 库弹层挂 document.body 后样式完全丢失的问题。
- 只做技术方案不做团队规范，新接入的子应用继续写全局样式，隔离形同虚设。
- 忘记老 jQuery 系统的全局 reset 会影响基座和其他子应用，没有隔离或重置策略。

**延伸追问**：
- 如果候选人答对了，可追问：子应用的 Ant Design Modal 挂载到 body 导致样式丢失，你具体怎么修？
- 如果候选人答错了，可引导：如果两个子应用都用了 `.active` 这个类名，scoped 方案是怎么让它们不冲突的？

**相关题目**：
- [FB-26-CO-B-007 微前端中样式隔离有哪些常见方案？](#FB-26-CO-B-007)
- [FB-26-CD-A-016 手写一段代码，给子应用样式添加前缀以实现样式隔离](#FB-26-CD-A-016)

**参考资源**：
- [qiankun 样式隔离文档](https://qiankun.umijs.org/zh/api)
- [postcss-prefix-selector](https://github.com/RadValentin/postcss-prefix-selector)

**口头回答版**：
> 我会分四层做：构建层所有子应用强制 CSS Modules 或 postcss 自动加前缀；运行时 qiankun 开 experimentalStyleIsolation；规范层禁止全局选择器、UI 库弹窗配 getContainer 挂回子应用容器；验证层 stylelint 加截图回归。Shadow DOM 隔离最彻底但弹窗和事件代理有坑，老 jQuery 系统改造大，用 iframe 兜底。指标看样式污染缺陷数和 lint 命中数。
---

<a id="FB-26-SD-B-002"></a>
### FB-26-SD-B-002：设计一个新子应用接入微前端平台的规范与流程

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、接入规范、脚手架、系统设计、qiankun
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
公司的微前端基座已经上线，陆续有新团队要接入子应用。每次接入都要反复沟通、踩一样的坑。请你设计一套"子应用接入规范与流程"，让新团队能在 1 天内自助完成接入。

**参考答案**：

1. **需求澄清**
   - 新应用是新建还是存量改造？存量老系统改造路径完全不同。
   - 接入团队技术栈是否受限？基座是否强制 qiankun 生命周期？
   - 子应用是否需要独立部署、独立访问（standalone）？

2. **方案设计**
   - **接入清单（Checklist）**：
     1. 导出 `bootstrap` / `mount` / `unmount` 三个生命周期；
     2. 构建产物用 UMD 格式，配置 `output.library`；
     3. 路由 base 与基座 `activeRule` 对齐，支持 `__POWERED_BY_QIANKUN__` 判断独立运行；
     4. `publicPath` 动态设置为 `window.__INJECTED_PUBLIC_PATH_BY_QIANKUN__`；
     5. 样式接入前缀方案，禁写全局选择器；
     6. 登录态从基座 props 读取，不自建登录。
   - **脚手架模板**：`create-micro-app` CLI 按技术栈生成模板，生命周期、构建配置、样式前缀全部预置。
   - **注册流程**：在基座的应用注册中心（配置化而非硬编码 `registerMicroApps`）登记应用名、entry、activeRule、容器，支持按环境切换子应用地址。
   - **本地联调**：提供基座的"开发模式"，把某个线上子应用地址代理到本地端口，新团队本地起子应用即可在真实基座里调试。
   - **验收门禁**：接入后跑自动化检查（生命周期导出校验、样式前缀扫描、独立运行验证）。

3. **取舍**
   - 模板强约束（统一技术栈）接入快但限制了团队自由；允许异构则基座适配成本高。一般约束框架大版本，放开构建工具。
   - 注册信息配置化（JSON/后台）比硬编码好，但多了一层运行时依赖，要做缓存和兜底。

4. **衡量指标**
   - 新应用平均接入耗时（目标 ≤ 1 人日）、接入后回改次数、接入文档/脚手架使用率。

**评分维度**：
- 清单完整性（35%）：生命周期、UMD、publicPath、路由 base、样式、登录态是否覆盖
- 自助化程度（25%）：脚手架、注册中心、本地联调是否减少对基座团队的依赖
- 取舍能力（20%）：强约束与异构支持的权衡
- 可验证性（20%）：是否有自动化验收门禁

**常见错误**：
- 清单漏掉 `__POWERED_BY_QIANKUN__` 独立运行判断，子应用离开基座直接白屏，开发和回退都没法做。
- `publicPath` 写死相对路径，子应用资源 404，排查半天。
- 注册信息硬编码在基座代码里，每接一个应用基座都要发版。
- 只给文档不给脚手架，每个团队各自理解，接入质量参差，坑还是重复踩。

**延伸追问**：
- 如果候选人答对了，可追问：存量 jQuery 老系统要接进来，你的清单要加哪些特殊项？
- 如果候选人答错了，可引导：子应用开发时不想起整个基座，怎么让它独立跑起来？

**相关题目**：
- [FB-26-CO-B-004 qiankun 中子应用需要暴露哪些生命周期？](#FB-26-CO-B-004)
- [FB-26-SC-A-016 微前端子应用如何独立开发与联调](#FB-26-SC-A-016)

**参考资源**：
- [qiankun 快速上手](https://qiankun.umijs.org/zh/guide/getting-started)
- [single-spa 生命周期文档](https://single-spa.js.org/docs/building-applications/)

**口头回答版**：
> 核心是把隐性知识变成清单加工具。清单包括：导出三个生命周期、UMD 构建、publicPath 动态注入、路由 base 对齐、qiankun 环境下判断独立运行、样式前缀、登录态走基座。配套一个 create-micro-app 脚手架把配置全部预置，注册信息放配置中心不再改基座代码，本地联调用基座开发模式把线上子应用代理到本地。最后用自动化检查做门禁。指标看接入耗时和回改次数。
---

<a id="FB-26-SD-B-003"></a>
### FB-26-SD-B-003：设计微前端的公共依赖共享方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、依赖共享、Module Federation、externals、系统设计
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
微前端平台下，基座和 5 个子应用都用 React 17 和 Ant Design 4，每个应用构建产物里都打了一份 react、react-dom、antd，总加载体积接近 3MB gzip。请设计公共依赖共享方案，把重复依赖降下来，并说明版本治理策略。

**参考答案**：

1. **需求澄清**
   - 各应用框架版本是否真能统一？React 17/18 混用时共享会直接报错。
   - 构建工具：webpack4 / webpack5 / Vite？MF 需要 webpack5 或 Vite 插件。
   - 是否允许子应用离线独立运行？共享依赖失效时能否降级。

2. **方案设计**（按改造成本排序）
   - **方案一：externals + CDN/基座注入**：构建时把 react、react-dom、antd 配成 external，基座通过 script 或 import map 统一加载一份。改造成本低，适合存量项目。
   - **方案二：Module Federation shared**：webpack5 MF 配置 `shared: { react: { singleton: true, requiredVersion: '^17' }, antd: {...} }`，运行时协商版本，只有一个满足条件的实例被加载。
   - **方案三：import map**：用 SystemJS / 原生 import map 在运行时把裸导入映射到统一 CDN 地址，浏览器原生方向。
   - **版本治理**：
     - 共享清单收敛到少数"大依赖"（框架、UI 库、lodash、moment/dayjs、axios），业务小库不共享；
     - 共享依赖统一由基座（或专门的 vendor remote）发布，版本升级走灰度；
     - 子应用 `package.json` 中共享依赖声明为 peerDependencies 约束版本区间，CI 校验越界报错。

3. **取舍**
   - singleton 能省体积但把子应用绑死在同一版本，升级要全平台联动——重大版本（React 17→18）期间允许短期双版本共存，收流量代价换迁移窗口。
   - 共享依赖由基座运行时注入，子应用独立运行时要能自己兜底加载（模板里配 fallback）。

4. **衡量指标**
   - 总体 gzip 体积下降（目标减半）、首屏 JS 加载体积、共享依赖版本一致性扫描通过率。

**评分维度**：
- 方案掌握（35%）：externals/MF shared/import map 三条路径是否都清楚
- 版本治理（30%）：singleton 风险、升级策略、CI 校验
- 边界处理（20%）：版本混用、独立运行兜底
- 指标意识（15%）：体积收益可度量

**常见错误**：
- 只把 react 配了 shared，忘了 react-dom 也必须 singleton，运行时 hook 报错 "Invalid hook call" 排查半天。
- 不核实各子应用版本就强开 singleton，React 17 和 18 混用直接白屏。
- 什么包都往共享清单里塞，包括业务工具库，基座 vendor 包膨胀且任何升级都牵动全部子应用。
- 子应用独立运行时没有共享依赖的 fallback，脱离基座打不开。

**延伸追问**：
- 如果候选人答对了，可追问：某个子应用需要升级到 React 18 做并发特性试点，你的共享方案怎么支持？
- 如果候选人答错了，可引导：MF 的 shared 在运行时发现两个应用版本不一致时会怎么处理？

**相关题目**：
- [FB-26-CO-A-011 Module Federation 的共享依赖机制是如何工作的？](#FB-26-CO-A-011)
- [FB-26-EN-P-021 微前端公共依赖版本冲突如何解决？](#FB-26-EN-P-021)

**参考资源**：
- [webpack Module Federation shared 配置](https://webpack.js.org/plugins/module-federation-plugin/#shared)
- [import-maps — WICG](https://github.com/WICG/import-maps)

**口头回答版**：
> 三条路：externals 加基座注入改造成本最低；webpack5 的 MF shared 最主流，react 和 react-dom 都要配 singleton；import map 是浏览器原生方向。治理上共享清单只收敛框架、UI 库等大依赖，版本统一由基座 vendor 发布并走灰度，子应用用 peerDependencies 声明区间、CI 校验。singleton 绑死版本，大版本升级期间允许短期双版本共存。独立运行要配 fallback。指标看 gzip 体积和版本一致性扫描。
---

## 进阶题（11 道）{#advanced}

<a id="FB-26-FS-A-009"></a>
### FB-26-FS-A-009：请解释 qiankun 的 JS 沙箱实现原理。

**题型**：框架原理题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、qiankun、子应用隔离、Proxy
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 qiankun 中 JS 沙箱的作用，并解释 `ProxySandbox`、`LegacySandbox` 和 `SnapshotSandbox` 的区别与适用场景。

**参考答案**：

JS 沙箱的核心目的是**隔离子应用对全局对象（window、document 等）的修改**，防止子应用之间相互污染，同时保证子应用卸载后能够恢复干净的全局环境。

qiankun 主要提供三种沙箱：

1. **ProxySandbox（多例沙箱，推荐）**
   - 原理：为每个子应用创建一个基于 `Proxy` 的伪造 `window` 对象。子应用对 `window` 的读写都被代理到这个沙箱对象上，不会影响真实全局对象。
   - 优点：多子应用可以同时激活，互不干扰；不需要恢复真实 window。
   - 缺点：依赖 ES6 Proxy，IE11 需要 polyfill 或不支持。

2. **LegacySandbox（单例沙箱）**
   - 原理：直接代理真实 `window`，记录所有新增、修改、删除的全局属性，子应用卸载时恢复到之前状态。
   - 优点：兼容性好。
   - 缺点：同一时刻只能激活一个子应用，否则状态会互相覆盖。

3. **SnapshotSandbox（快照沙箱）**
   - 原理：子应用激活前对真实 `window` 做一次完整快照，卸载时根据快照恢复。
   - 优点：不依赖 Proxy，兼容性最强。
   - 缺点：快照/恢复性能开销大，只能单例激活。

```js
// ProxySandbox 简化示意
class ProxySandbox {
  constructor() {
    const fakeWindow = {};
    this.proxy = new Proxy(fakeWindow, {
      get(target, key) {
        if (key in target) return target[key];
        return window[key];
      },
      set(target, key, value) {
        target[key] = value;
        return true;
      },
    });
  }
}
```

配置方式：

```js
start({
  sandbox: {
    strictStyleIsolation: true, // Shadow DOM
    experimentalStyleIsolation: true, // Scoped CSS
  },
});
```

选型建议：

- 现代浏览器 + 多子应用同时激活：ProxySandbox。
- 需要兼容 IE 或低版本浏览器：SnapshotSandbox / LegacySandbox。

**评分维度**：
- 能说明 JS 沙箱隔离全局对象的目的（30%）
- 能区分 ProxySandbox、LegacySandbox、SnapshotSandbox 的原理（40%）
- 能指出多例与单例的适用差异（30%）

**常见错误**：
- 认为沙箱能 100% 隔离所有副作用（如 setTimeout、原生事件监听等）。
- 混淆 LegacySandbox 与 SnapshotSandbox 的恢复机制。
- 忽略 document 沙箱与 window 沙箱需要分别处理。

**延伸追问**：
- ProxySandbox 下子应用如何访问原生 `window` 上的方法？
- 如果子应用注册了全局事件监听，沙箱卸载时如何清理？

**相关题目**：
- [FB-26-FS-P-017 qiankun 沙箱深入](#FB-26-FS-P-017)
- [FB-26-CD-P-020 手写 JS 沙箱](#FB-26-CD-P-020)

**参考资源**：
- [qiankun 沙箱源码](https://github.com/umijs/qiankun/tree/master/src/sandbox)

**口头回答版**：
> qiankun 的 JS 沙箱用来隔离子应用对 window 的修改。ProxySandbox 是给每个子应用一个假的 window，读写都在假对象上，多子应用可以同时跑；LegacySandbox 直接代理真实 window，记录修改后恢复，只能单例；SnapshotSandbox 是拍快照再恢复，兼容性最好但性能差。现代浏览器推荐 ProxySandbox。

---

<a id="FB-26-FS-A-010"></a>
### FB-26-FS-A-010：single-spa 如何劫持路由并决定加载/卸载哪个子应用？

**题型**：框架原理题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、路由、前端工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 single-spa 路由劫持的核心机制，以及它是如何判断子应用应该被加载、挂载还是卸载的。

**参考答案**：

single-spa 通过**重写浏览器路由 API** 来监听路由变化，并维护一个应用注册表。每次 URL 变化时，它会重新计算每个注册应用的 `activityFn`（活动函数），从而决定应用状态。

核心机制：

1. **劫持路由 API**
   - 重写 `window.history.pushState`、`replaceState`。
   - 监听 `popstate`、`hashchange` 事件。
   - 所有路由变化都会触发 single-spa 的重新路由（reroute）。

2. **注册应用**

```js
registerApplication({
  name: 'app1',
  app: () => import('./app1/app1.js'),
  activeWhen: '/app1',
});
```

3. **应用状态机**
   - `NOT_LOADED`：已注册，未加载。
   - `LOADING_SOURCE_CODE`：正在加载应用代码。
   - `NOT_BOOTSTRAPPED`：代码已加载，未执行 bootstrap。
   - `BOOTSTRAPPING`：正在 bootstrap。
   - `NOT_MOUNTED`：已 bootstrap，未挂载。
   - `MOUNTING`：正在挂载。
   - `MOUNTED`：已挂载，正在显示。
   - `UNMOUNTING`：正在卸载。
   - `UNLOADING`：正在移除并释放资源。

4. **reroute 流程**
   - 遍历所有应用，调用 `activeWhen(location)` 判断哪些应该激活。
   - 对需要激活但尚未加载的应用执行 `loadApp`。
   - 对需要激活且已加载的应用执行 `mount`。
   - 对不再激活且已挂载的应用执行 `unmount`。

```js
// 简化示意
function reroute() {
  const appsToLoad = [];
  const appsToMount = [];
  const appsToUnmount = [];

  apps.forEach(app => {
    const shouldBeActive = app.activeWhen(window.location);
    if (shouldBeActive) {
      if (app.status === NOT_LOADED) appsToLoad.push(app);
      if (app.status === NOT_MOUNTED) appsToMount.push(app);
    } else if (app.status === MOUNTED) {
      appsToUnmount.push(app);
    }
  });

  Promise.all(appsToUnmount.map(unmount))
    .then(() => Promise.all(appsToLoad.map(load)))
    .then(() => Promise.all(appsToMount.map(mount)));
}
```

**评分维度**：
- 能说明 single-spa 重写 history API 和监听事件实现路由劫持（30%）
- 能描述应用状态机及转换条件（40%）
- 能解释 reroute 如何决定加载/挂载/卸载（30%）

**常见错误**：
- 认为 single-spa 使用 iframe 做路由隔离。
- 把 activeWhen 写成纯字符串后忽略 location 匹配规则。
- 认为子应用路由变化会触发基座刷新。

**延伸追问**：
- single-spa 如何支持多个应用同时激活？
- 如果 activeWhen 判断依赖 query 参数，会有什么隐患？

**相关题目**：
- [FB-26-CO-B-005 single-spa 与 qiankun 关系](#FB-26-CO-B-005)
- [FB-26-SD-P-019 微前端路由协调深入](#FB-26-SD-P-019)

**参考资源**：
- [single-spa routing](https://single-spa.js.org/docs/api#registerapplication)

**口头回答版**：
> single-spa 通过重写 pushState、replaceState 和监听 popstate、hashchange 来劫持路由变化。每次变化都会触发 reroute，reroute 会根据每个应用注册的 activeWhen 判断谁该激活，然后走加载、挂载或卸载的状态机。核心就是状态机加路由匹配函数。

---

<a id="FB-26-CO-A-011"></a>
### FB-26-CO-A-011：Module Federation 的共享依赖机制是如何工作的？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、Module Federation、构建、前端工程化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 Webpack Module Federation 中 `shared` 配置的作用，说明 `requiredVersion`、`singleton`、`eager` 等字段的含义。

**参考答案**：

Module Federation 让多个独立构建的应用在运行时相互消费彼此的模块。`shared` 配置用于声明哪些依赖应该被共享，以减少重复加载和版本冲突。

核心概念：

- **Shared Scope**：一个全局的共享作用域（默认 `default`），所有联邦应用在运行时将共享模块注册到这里。
- **Host / Remote**：Host 是消费方，Remote 是提供方；一个应用可以同时是 Host 和 Remote。

关键配置字段：

```js
new ModuleFederationPlugin({
  name: 'shell',
  remotes: {
    app1: 'app1@https://app1.example.com/remoteEntry.js',
  },
  shared: {
    react: {
      singleton: true,
      requiredVersion: '^18.0.0',
      eager: false,
    },
    'react-dom': { singleton: true },
    lodash: { requiredVersion: '^4.17.0' },
  },
});
```

字段含义：

- `requiredVersion`：当前应用可接受的依赖版本范围。
- `singleton`：为 true 时，整个共享作用域只允许一个实例。如果版本不兼容会发出警告。
- `eager`：为 true 时，共享模块会打包到 entry chunk 而不是异步加载；一般公共运行时设为 true。
- `shareScope`：指定共享到哪个作用域，默认 `default`。
- `version`：手动声明当前构建使用的版本。

共享流程：

1. 应用启动时把共享依赖信息注册到 shared scope。
2. 加载 Remote 时，联邦运行时会检查 shared scope 中是否已有满足 `requiredVersion` 的模块。
3. 如果有则复用，如果没有则从该 Remote 自己的构建产物中加载对应版本。

**评分维度**：
- 能说明 shared scope 和 host/remote 概念（30%）
- 能解释 requiredVersion、singleton、eager 的作用（40%）
- 能描述运行时版本匹配与加载流程（30%）

**常见错误**：
- 把 Module Federation 当成单纯的代码分割。
- 所有依赖都设 `singleton: true`，导致不必要的版本冲突。
- 对 `eager` 理解错误，导致公共模块无法被共享。

**延伸追问**：
- 如果 Host 是 React 17，Remote 是 React 18，shared 会怎么处理？
- Module Federation 与 qiankun 的 shared 方案有什么本质区别？

**相关题目**：
- [FB-26-CO-B-008 公共依赖共享思路](#FB-26-CO-B-008)
- [FB-26-EN-P-021 公共依赖版本冲突](#FB-26-EN-P-021)

**参考资源**：
- [Module Federation shared 配置](https://module-federation.io/configure/shared.html)

**口头回答版**：
> Module Federation 的 shared 是用来声明哪些依赖可以共享的。所有联邦应用启动时会把依赖信息注册到一个全局的 shared scope，加载远程模块时会先看 scope 里有没有满足版本要求的，有就复用，没有就加载自己的版本。singleton 表示只允许一个实例；requiredVersion 是可接受版本范围；eager 表示是否打包到入口里同步加载。

---

<a id="FB-26-CO-A-012"></a>
### FB-26-CO-A-012：Web Components 作为微前端容器有什么优势和局限？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、组件化、前端工程化、架构设计
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请分析使用 Web Components（Custom Elements + Shadow DOM）作为微前端载体的优势与局限。

**参考答案**：

Web Components 是浏览器原生支持的组件化标准，主要包括 Custom Elements、Shadow DOM、HTML Templates 和 ES Modules。用它做微前端容器时，每个子应用可以封装成一个自定义元素。

优势：

1. **原生隔离**：Shadow DOM 提供样式和 DOM 的天然边界。
2. **框架无关**：Custom Elements 可以被 React、Vue、Angular 原生使用或包装。
3. **标准化**：不依赖第三方运行时，长期来看稳定性好。
4. **组件级粒度**：适合把某个业务模块作为组件分发，而不是完整子应用。

局限：

1. **生命周期弱**：没有内置的子应用加载、路由、状态管理能力。
2. **全局依赖共享困难**：每个 Shadow Root 里的 JS 仍需自行解决 React/Vue 等共享。
3. **样式和事件兼容性**：
   - 全局 CSS 变量/主题不易透入 Shadow DOM。
   - 弹窗、下拉菜单等 portal 元素可能挂载到 body，跳出 Shadow Root。
   - 事件冒泡机制与 Light DOM 不同。
4. **浏览器兼容性**：现代浏览器支持良好，但 IE 需 polyfill。
5. **构建与拆分成本高**：需要把子应用打包成 Custom Element 并暴露清晰属性/事件接口。

示例：

```html
<user-profile user-id="123"></user-profile>
<script type="module" src="/dist/user-profile.js"></script>
```

适用场景：

- 跨框架组件库、设计体系。
- 需要把某个业务组件独立部署的场景。
- 对第三方运行时依赖敏感的项目。

**评分维度**：
- 能说出原生隔离、框架无关、标准化等优势（40%）
- 能指出生命周期、共享依赖、portal 等局限（40%）
- 能给出适用场景（20%）

**常见错误**：
- 认为 Web Components 可以直接替代 qiankun。
- 忽略 Shadow DOM 对全局样式和事件冒泡的影响。
- 把 Custom Elements 和 iframe 混为一谈。

**延伸追问**：
- 在 Shadow DOM 内使用 React portal 会有什么问题？
- 如何解决 Web Components 之间的状态共享？

**相关题目**：
- [FB-26-CO-B-003 常见微前端方案对比](#FB-26-CO-B-003)
- [FB-26-CP-R-026 微前端技术选型对比](#FB-26-CP-R-026)

**参考资源**：
- [Web Components - MDN](https://developer.mozilla.org/zh-CN/docs/Web/Web_Components)

**口头回答版**：
> Web Components 做微前端容器的最大优势是原生隔离、框架无关，而且还是浏览器标准。局限是它没有子应用生命周期和路由管理，全局依赖共享也不方便；Shadow DOM 里弹窗 portal、全局主题这些要额外处理。它更适合组件级分发，而不是完整子应用调度。

---

<a id="FB-26-SC-A-013"></a>
### FB-26-SC-A-013：设计一个子应用间通信方案，比较不同通信方式的适用场景。

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、通信、状态管理、前端工程化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
在微前端架构中，不同子应用之间需要传递数据和事件。请设计一个通信方案，并比较 props、事件总线、全局状态、URL、Storage、BroadcastChannel 等方式的优劣。

**参考答案**：

子应用间通信应遵循“最小依赖、单向数据流、可追踪”的原则。常见方式：

1. **基座下发 props（推荐用于主子通信）**
   - 基座把全局数据通过 `props` 注入子应用。
   - 优点：数据流向清晰，子应用可预测。
   - 缺点：跨子应用直接通信需要基座中转。

2. **自定义事件 / 事件总线**
   - 使用原生 `CustomEvent` 或 mitt、EventEmitter3。
   - 优点：解耦，适合一对多广播。
   - 缺点：事件命名冲突、调试困难、强运行时耦合。

```js
// 基座发布
window.dispatchEvent(new CustomEvent('global:theme-change', { detail: { theme: 'dark' } }));

// 子应用订阅
window.addEventListener('global:theme-change', (e) => setTheme(e.detail.theme));
```

3. **全局状态管理**
   - 基座维护一个全局 Store（如 Redux、Zustand、Pinia），子应用通过 props 或共享模块订阅。
   - 优点：状态一致、可追踪。
   - 缺点：增加共享依赖，子应用间耦合变强。

4. **URL 参数**
   - 适合页面间传递少量、可刷新恢复的状态。
   - 优点：可书签化、可分享。
   - 缺点：容量有限，不适合频繁变更。

5. **Storage（localStorage / sessionStorage）**
   - 适合跨标签页或持久化少量配置。
   - 缺点：同步事件 `storage` 有兼容性问题，易造成隐式耦合。

6. **BroadcastChannel**
   - 适合跨标签页、跨 iframe 的广播。
   - 缺点：同源限制，部分旧浏览器不支持。

推荐方案：

- 全局配置/用户信息：基座 props + 全局 Store。
- 跨子应用业务事件：事件总线或全局 Store 的 action。
- 页面状态同步：URL。
- 跨标签页通知：BroadcastChannel。

**评分维度**：
- 能列举至少 5 种通信方式（30%）
- 能从耦合度、可追踪性、适用场景等维度对比（40%）
- 能给出分场景推荐方案（30%）

**常见错误**：
- 所有通信都走全局事件总线，导致调用链难以追踪。
- 使用 localStorage 传递敏感信息。
- 子应用直接修改基座 Store，破坏单向数据流。

**延伸追问**：
- 如何避免事件总线中的命名冲突？
- 如果子应用是不同技术栈，全局状态应该用什么数据格式？

**相关题目**：
- [FB-26-SD-P-018 微前端全局状态设计](#FB-26-SD-P-018)
- [FB-26-CP-R-026 微前端技术选型对比](#FB-26-CP-R-026)

**参考资源**：
- [qiankun 通信](https://qiankun.umijs.org/zh/api#initglobalstatestate)

**口头回答版**：
> 子应用通信方式很多：基座 props 适合主子通信，流向清晰；事件总线适合一对多广播但调试难；全局 Store 状态一致但耦合强；URL 适合可刷新恢复的少量状态；Storage 和 BroadcastChannel 适合跨标签页。我一般推荐 props 和有限的全局 Store 结合，少用隐式事件。

---

<a id="FB-26-EN-A-014"></a>
### FB-26-EN-A-014：微前端如何实现子应用独立部署？公共路径和资源加载要注意什么？

**题型**：工程化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、部署、构建、前端工程化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明微前端中子应用独立部署的关键点，包括构建产物、publicPath、资源加载、缓存策略等方面的注意事项。

**参考答案**：

独立部署是微前端的核心价值之一，实现时需要关注：

1. **构建产物可独立访问**
   - 每个子应用单独打包，产物部署到独立域名或路径。
   - HTML entry（如 qiankun）时，基座通过 URL 拉取子应用 HTML 并解析资源。

2. **publicPath / runtime publicPath**
   - 子应用构建时 `publicPath` 应指向子应用真实部署地址，否则动态加载的 chunk 会拼接到基座域名下，导致 404。
   - qiankun 中可以在运行时通过 `__INJECTED_PUBLIC_PATH_BY_QIANKUN__` 注入。

```js
// vue.config.js
module.exports = {
  publicPath: process.env.NODE_ENV === 'production'
    ? 'https://app1-cdn.example.com/'
    : '/',
};
```

3. **资源加载路径**
   - JS/CSS 应使用相对根路径或绝对 CDN 路径。
   - 避免资源路径依赖基座域名。

4. **缓存策略**
   - HTML 入口不建议强缓存，便于发布后立即生效。
   - JS/CSS 使用 content-hash 文件名 + 长期缓存。

5. **环境变量与配置**
   - 每个子应用独立配置 API 网关、CDN、埋点等。
   - 通过基座 props 注入公共配置，避免每个子应用重复维护。

6. **版本管理**
   - 发布时子应用版本应可被基座感知，常见做法：
     - 固定子应用入口 URL（如 `/app1/index.html`，发布时覆盖）。
     - 或入口 URL 带版本号（如 `/app1/v2.1.0/index.html`），基座配置中心控制。

7. **回滚**
   - 子应用独立回滚：切换入口 URL 版本或 CDN 资源版本。
   - 基座回滚：避免基座与新版本子应用不兼容，需要契约测试。

**评分维度**：
- 能说明独立部署需要独立构建产物和入口（30%）
- 能指出 publicPath 与动态 chunk 加载的关系（30%）
- 能说明缓存、版本、回滚策略（40%）

**常见错误**：
- 子应用 publicPath 写死为 `/`，导致在基座下资源 404。
- 对 HTML 入口做强缓存，发布后用户无法及时更新。
- 子应用回滚时没有通知基座，导致接口契约不匹配。

**延伸追问**：
- 如果子应用使用 CDN，如何防止跨域问题？
- 基座如何知道子应用当前线上版本？

**相关题目**：
- [FB-26-SC-P-022 微前端灰度发布](#FB-26-SC-P-022)
- [FB-26-EN-R-028 微前端团队 CI/CD 与仓库组织](#FB-26-EN-R-028)

**参考资源**：
- [qiankun publicPath 说明](https://qiankun.umijs.org/zh/faq#application-died-in-status-loading_source_code)

**口头回答版**：
> 子应用独立部署关键是每个子应用单独打包，有自己的入口 URL，publicPath 要指向真实部署地址，否则基座加载它的 chunk 会 404。HTML 入口不建议强缓存，JS/CSS 用 content-hash 长期缓存。版本管理可以让基座配置中心控制子应用入口版本，方便灰度和回滚。

---

<a id="FB-26-PE-A-015"></a>
### FB-26-PE-A-015：微前端场景下有哪些性能优化手段？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、性能、性能优化、前端工程化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请列举微前端架构中常见的性能问题，并给出对应的优化手段。

**参考答案**：

微前端性能问题主要集中在首屏、子应用切换、资源重复、运行时内存等方面。

常见问题与优化手段：

1. **首屏/子应用加载慢**
   - 使用路由懒加载，只加载当前激活子应用。
   - 开启预加载：`prefetch` 或 `preload` 未来可能被访问的子应用资源。
   - 对公共依赖使用 externals / import map / Module Federation 共享。

2. **子应用切换白屏**
   - 子应用 keep-alive：保留未激活子应用的 DOM 和实例，切换时复用。
   - qiankun 可以通过 `loadMicroApp` 手动管理实例生命周期。
   - 骨架屏或过渡动画提升感知性能。

3. **公共依赖重复加载**
   - 统一版本并通过 import map 或 shared scope 复用。
   - 对不兼容版本允许加载多版本，但要评估体积影响。

4. **资源体积过大**
   - 子应用按路由拆 chunk。
   - 公共组件库按需加载，避免全量引入。

5. **运行时内存泄漏**
   - 子应用 unmount 时清理定时器、事件监听、全局状态。
   - 避免子应用向真实 window 注入不可回收对象。

6. **基座臃肿**
   - 基座只负责调度和公共能力，避免承载业务逻辑。
   - 基座本身也做代码分割。

示例（qiankun 预加载）：

```js
start({
  prefetch: 'all', // 或函数按需控制
});
```

**评分维度**：
- 能识别首屏、切换白屏、依赖重复、内存泄漏四类问题（40%）
- 能给出懒加载、预加载、keep-alive、依赖共享等优化手段（40%）
- 能强调子应用卸载时的清理工作（20%）

**常见错误**：
- 认为微前端天然比 SPA 快。
- 预加载所有子应用，反而拖慢首屏。
- 忽略 keep-alive 带来的内存占用。

**延伸追问**：
- 预加载策略如何根据用户行为动态调整？
- keep-alive 子应用时，如何防止后台子应用持续运行定时任务？

**相关题目**：
- [FB-26-PE-R-029 微前端性能与体验度量](#FB-26-PE-R-029)
- [FB-26-FS-A-009 qiankun JS 沙箱原理](#FB-26-FS-A-009)

**参考资源**：
- [qiankun 预加载](https://qiankun.umijs.org/zh/api#startopts)

**口头回答版**：
> 微前端性能问题主要是首屏慢、切换白屏、公共依赖重复加载和内存泄漏。优化可以懒加载子应用、预加载可能访问的资源、共享公共依赖、子应用切换 keep-alive、卸载时清理定时器和事件。基座要尽量轻，只负责调度。

---

<a id="FB-26-CD-A-016"></a>
### FB-26-CD-A-016：手写一段代码，给子应用样式添加前缀以实现样式隔离。

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：26 微前端
**标签**：微前端、qiankun、子应用隔离、前端工程化
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请用 JavaScript 实现一个运行时样式隔离函数 `scopeCSS(cssText, scopeName)`，将一段 CSS 文本中的所有选择器都加上指定属性前缀，实现类似 qiankun `experimentalStyleIsolation` 的效果。

**参考答案**：

核心思路：解析 CSS 规则，给每个选择器追加属性选择器 `[data-qiankun="appName"]`，使其只在带有该属性的 DOM 子树下生效。

```js
function scopeCSS(cssText, scopeName) {
  const attr = `[data-qiankun="${scopeName}"]`;
  const scoped = cssText.replace(
    /([^{}]+)\{/g,
    (match, selector) => {
      // 跳过 @ 规则
      const trimmed = selector.trim();
      if (trimmed.startsWith('@') || trimmed === '') {
        return match;
      }
      // 拆分并处理每个选择器
      const selectors = trimmed.split(',').map(s => {
        const sel = s.trim();
        // 忽略 :root、html、body 全局选择器，可单独处理
        if (/^(:root|html|body)$/.test(sel)) {
          return sel;
        }
        return `${attr} ${sel}`;
      });
      return `${selectors.join(', ')} {`;
    }
  );
  return scoped;
}

const css = `
.btn { color: red; }
.card .title, .card .body { font-size: 14px; }
@media (max-width: 600px) {
  .btn { width: 100%; }
}
`;

console.log(scopeCSS(css, 'app1'));
```

预期输出片段：

```css
[data-qiankun="app1"] .btn { color: red; }
[data-qiankun="app1"] .card .title, [data-qiankun="app1"] .card .body { font-size: 14px; }
@media (max-width: 600px) {
  [data-qiankun="app1"] .btn { width: 100%; }
}
```

使用方式：

```html
<div data-qiankun="app1">
  <!-- 子应用挂载在这里，样式只在此范围内生效 -->
</div>
```

注意事项：

- 实际生产需用 PostCSS 等工具解析 AST，正则处理复杂选择器容易出错。
- `@keyframes`、`@font-face` 等规则不需要加前缀，但 `@media`、`@supports` 内的选择器需要。
- `html`、`body`、`:root` 是否需要转换取决于设计，全局样式可能需要特殊处理。

**评分维度**：
- 能实现基本选择器加属性前缀（40%）
- 能处理 @media 内选择器（30%）
- 能指出正则方案的局限并提到 AST 解析（30%）

**常见错误**：
- 对所有规则统一加前缀，导致 @keyframes、@font-face 失效。
- 忽略多个选择器以逗号分隔的情况。
- 不理解这种隔离方式依赖 DOM 属性挂载点。

**延伸追问**：
- 如果子应用动态插入 style 标签，如何自动加上这个前缀？
- Shadow DOM 方案和这种属性前缀方案相比，各有什么优缺点？

**相关题目**：
- [FB-26-CO-B-007 样式隔离常见方案](#FB-26-CO-B-007)
- [FB-26-FS-P-017 qiankun 沙箱深入](#FB-26-FS-P-017)

**参考资源**：
- [PostCSS AST](https://postcss.org/)

**口头回答版**：
> 可以写个函数把 CSS 里的每个选择器前面加上一个属性选择器，比如 [data-qiankun="app1"]。用正则替换选择器部分，但要注意 @media 里面的选择器也要处理，@keyframes 这种不需要加。生产环境最好用 PostCSS 解析 AST，正则容易漏。然后子应用挂载到带这个属性的容器里，样式就只在该容器生效。

---

<a id="FB-26-SD-A-001"></a>
### FB-26-SD-A-001：设计跨技术栈共享业务组件的方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：26 微前端
**标签**：微前端、组件共享、Web Components、Module Federation、跨技术栈
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
微前端平台下有 React、Vue2、Vue3 三类子应用。业务方要求：一个复杂的"商品选择器"组件（带搜索、分页、SKU 联动）要在所有子应用中可用，且只维护一份。请设计方案，说明组件如何实现、分发、升级。

**参考答案**：

1. **需求澄清**
   - "一份"是指一份代码还是一个运行时实例？不同理解方案差异巨大。
   - 组件是否需要与宿主应用深度交互（读宿主 store、用宿主的路由跳转）？交互越深，跨框架成本越高。
   - 更新频率：每周迭代还是季度稳定？高频更新不适合 npm 包分发。

2. **方案设计**（三条路径对比选型）

| 方案 | 原理 | 优点 | 缺点 | 适用 |
|------|------|------|------|------|
| MF 远程模块 | 用主框架（React）实现，暴露为 remote 模块 | 开发体验好、生态完整 | Vue 宿主消费 React 组件需要包装层 | 宿主技术栈相对统一 |
| Web Components | 编译为自定义元素，框架无关 | 天然跨栈、原生支持 | 复杂交互通信靠 attribute/event，样式隔离要自己处理 | 技术栈杂、交互边界清晰 |
| iframe 嵌入 | 独立部署小页面，postMessage 通信 | 隔离最彻底 | 通信成本高、UI 融合差 | 安全敏感或完全异构 |

   - **推荐落地**：组件用 React 实现并构建为 Web Component（如用 `react-to-webcomponent` 或 vite 插件），props 通过 attribute/property 传入，回调通过 CustomEvent 抛出；对外发布带版本号的 UMD/ESM 产物 + 文档。
   - **宿主接入层**：每个技术栈写一个薄 wrapper（React 组件包一层、Vue 用 `customElements` 注册），把宿主 store 数据、路由跳转函数以属性/事件形式桥接进去。
   - **分发与升级**：产物发 CDN，宿主按版本号引用；提供兼容矩阵（组件版本 × 宿主 wrapper 版本）；breaking change 走双版本并行期。

3. **取舍**
   - Web Components 一次投入解决跨栈，但复杂组件的 props 传对象、children 插槽都要特殊处理，不如同框架 MF 顺滑——所以交互深的组件优先 MF（同栈时），跨栈强需求才上 WC。
   - 运行时加载（script 引 CDN）更新快但有可用性风险；npm 包构建时集成稳定但升级要宿主发版。常变组件用运行时加载 + 监控。

4. **衡量指标**
   - 宿主接入成本（人日）、组件渲染性能（与原生框架组件对比）、跨宿主缺陷数。

**评分维度**：
- 方案对比与选型（30%）：三条路径的适用边界是否说清
- 交互桥接设计（25%）：props/事件/宿主 store 如何跨框架传递
- 分发升级机制（25%）：版本、兼容矩阵、灰度
- 取舍深度（20%）：MF vs WC 的选择依据是否有真实约束支撑

**常见错误**：
- 上来就"用 Web Components"，没考虑组件需要读宿主 Vuex/Pinia store 的深度交互，attribute 传函数传不了。
- 用 CustomEvent 通信但 detail 里塞不可序列化的对象引用，跨框架后宿主拿到的是失效引用。
- 共享组件用 Shadow DOM 后，宿主 UI 库主题变量（CSS 变量定义在 :root）进不来，组件风格与宿主割裂。
- 组件升级不做版本管理，新组件直接覆盖 CDN 同名文件，旧宿主集体故障。

**延伸追问**：
- 如果候选人答对了，可追问：组件内部的弹窗在 Shadow DOM 里，如何解决它与宿主页面滚动锁定的联动？
- 如果候选人答错了，可引导：如果所有子应用其实都是 React，你还会选 Web Components 吗？为什么？

**相关题目**：
- [FB-26-CO-A-012 Web Components 作为微前端容器有什么优势和局限？](#FB-26-CO-A-012)
- [FB-26-CO-A-011 Module Federation 的共享依赖机制是如何工作的？](#FB-26-CO-A-011)

**参考资源**：
- [Web Components — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_components)
- [Module Federation 官方文档](https://module-federation.io/)

**口头回答版**：
> 三条路：同栈用 MF 远程模块最顺滑；跨栈用 Web Components，React 实现编译成自定义元素，props 走 attribute、回调走 CustomEvent；完全异构或安全敏感用 iframe 加 postMessage。落地时每个技术栈写薄 wrapper 桥接宿主 store 和路由。分发用 CDN 带版本号，维护兼容矩阵，breaking change 双版本并行。取舍关键看交互深度——要深度读宿主 store 的组件不适合 WC。指标看接入人日和跨宿主缺陷数。
---

<a id="FB-26-SD-A-002"></a>
### FB-26-SD-A-002：设计 iframe 嵌入式微前端的 postMessage 通信协议

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：26 微前端、05 Web 安全
**标签**：微前端、iframe、postMessage、通信协议、安全
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
公司主站需要嵌入一个第三方团队的"数据大屏"页面，出于安全和稳定性考虑决定用 iframe 隔离。双方不同源。请设计宿主与 iframe 之间的 postMessage 通信协议，覆盖：认证握手、方法调用、事件通知、高度自适应，并说明安全边界。

**参考答案**：

1. **需求澄清**
   - 双向信任程度：完全信任的兄弟团队，还是半信任的第三方？决定协议严格度。
   - 通信量级：低频控制指令还是高频数据推送？影响消息节流设计。
   - iframe 页面是否需要拿宿主的用户信息？涉及敏感数据最小化。

2. **方案设计**
   - **消息信封格式**：

```ts
interface BridgeMessage {
  source: 'host' | 'screen';   // 发送方标识
  type: 'handshake' | 'call' | 'event' | 'response';
  name: string;                // 方法名或事件名
  payload?: unknown;
  requestId?: string;          // call/response 配对
  version: 1;                  // 协议版本，便于演进
}
```

   - **握手**：iframe onload 后宿主发 `handshake`，携带 token 与协议版本；iframe 校验后回 `handshake-ack`，之后双方才接受业务消息。未握手前的消息一律丢弃。
   - **方法调用（Promise 化）**：`call` 带 requestId，对端执行后回 `response` 携带相同 requestId，宿主侧维护 id → resolve/reject 映射，加超时。
   - **事件通知**：单向 `event` 类型，如 iframe 内图表 drill-down 后通知宿主更新筛选条件。
   - **高度自适应**：iframe 内用 ResizeObserver 监听 document.body，高度变化时发 `event: resize`，宿主调整 iframe 高度；或直接用 `iframe-resizer`。
   - **安全边界（关键）**：
     - 发送方永远显式指定 `targetOrigin`（不发 `'*'`）；
     - 接收方校验 `event.origin` 白名单 + `event.source` 是否为预期 window；
     - 消息体按 `name` 白名单分发，payload 做 schema 校验，绝不 `eval`；
     - iframe 加 `sandbox` 属性按需开放（`allow-scripts allow-same-origin`），敏感 cookie 不下放到 iframe 域。

3. **取舍**
   - 每次 call 都走握手太重，握手一次 + 后续校验 origin/source 即可；token 过期由宿主主动发事件通知。
   - 高频消息（如实时数据推送）要节流或走批量，postMessage 结构化克隆有成本。

4. **衡量指标**
   - 非法消息拦截日志数、通信延迟、握手成功率。

**评分维度**：
- 协议设计（30%）：信封格式、握手、call/response 配对是否完整
- 安全边界（35%）：origin 校验、白名单、sandbox、禁用 eval 是否齐全
- 场景覆盖（20%）：高度自适应、事件通知等实际问题
- 取舍与指标（15%）：高频消息处理、协议版本演进

**常见错误**：
- `postMessage(data, '*')` 图省事，任何能拿到 iframe 引用的页面都能收到消息，token 直接泄露。
- 接收端不校验 `event.origin`，恶意页面伪造消息调用"导出数据"接口。
- 握手完成后不处理 iframe 刷新（src 变化或用户刷新），复用旧握手状态，token 已过期仍在通信。
- 用消息名约定但不校验 payload 结构，第三方页面升级改了字段，宿主端静默出错难排查。

**延伸追问**：
- 如果候选人答对了，可追问：一个页面要嵌两个同源 iframe 实例（两块大屏），requestId 会冲突吗？协议怎么扩展？
- 如果候选人答错了，可引导：如果 iframe 域名被劫持，你的协议有哪些环节能防住？

**相关题目**：
- [FB-26-CO-R-001 你如何看待 iframe 作为微前端方案？](#FB-26-CO-R-001)
- [FB-26-SC-A-013 设计一个子应用间通信方案](#FB-26-SC-A-013)

**参考资源**：
- [window.postMessage — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/postMessage)
- [iframe sandbox 属性 — MDN](https://developer.mozilla.org/zh-CN/docs/Web/HTML/Element/iframe#sandbox)

**口头回答版**：
> 我会设计一个带 source、type、name、requestId、version 的消息信封。流程是：iframe onload 后宿主发握手带 token，对方 ack 后才通业务消息。方法调用用 call/response 加 requestId 配对、Promise 化加超时；单向通知走 event；高度自适应用 ResizeObserver 发 resize 事件。安全是重点：发送必须显式 targetOrigin，接收必须校验 origin 白名单和 source，方法名白名单分发，payload 做 schema 校验，绝不 eval，iframe 加 sandbox。高频消息要节流。
---

<a id="FB-26-SD-A-003"></a>
### FB-26-SD-A-003：设计微前端下的统一埋点方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：26 微前端、30 可观测性
**标签**：微前端、埋点、数据采集、SDK 设计、会话串联
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
微前端平台有基座和 6 个子应用，各应用历史上各自接入了埋点 SDK，导致：PV 重复统计、跨应用跳转的会话断裂、用户标识不统一。请设计统一埋点方案，覆盖 SDK 架构、事件模型、会话与页面归属。

**参考答案**：

1. **需求澄清**
   - 埋点目的：运营分析（PV/UV/转化）还是故障排查（行为回放）？数据精度要求不同。
   - 是否有数据合规要求（用户授权、脱敏）？
   - 各子应用 SPA 路由切换如何算一次 PV？这是微前端埋点最大的坑。

2. **方案设计**
   - **SDK 架构：单实例 + 命名空间**。基座加载唯一埋点 SDK 实例并初始化（appId、采样、上报通道），通过 props 或共享模块把 tracker 实例注入子应用；子应用不各自初始化，只调用 `track(event, payload)` 并带自己的命名空间。
   - **事件模型统一**：

```ts
interface TrackEvent {
  event: string;           // pv / click / custom
  app: string;             // 子应用名（SDK 注入，业务不传）
  page: string;            // 路由 path，含归属子应用前缀
  sessionId: string;
  userId?: string;
  payload?: Record<string, unknown>;
  ts: number;
}
```

   - **PV 归属**：SDK 劫持 history 后，根据当前 URL 匹配基座注册表确定归属子应用，避免基座和子应用各报一次 PV；子应用内部路由变化也算 PV 但打上 `app` 字段，分析时可按应用拆分。
   - **会话串联**：sessionId 由基座生成写入 sessionStorage，所有子应用共享同一 sessionId；跨应用跳转不新开 session。用户标识在登录后由基座 `identify` 一次，全局生效。
   - **上报通道**：批量 + 定时 + 页面隐藏时 `sendBeacon` 兜底 flush；失败本地暂存重试。
   - **治理**：埋点事件注册表（后台管理事件名、字段、负责人），CI 校验子应用上报的事件名已注册。

3. **取舍**
   - 单实例 SDK 数据干净但子应用失去独立接入能力——提供"独立运行模式"：检测到无基座时子应用自行初始化（用于子应用单独部署场景）。
   - 全自动埋点（全量采集点击）数据全但量大、噪声多；本方案手动埋点 + 自动 PV/点击混采，按分析需求配采样。

4. **衡量指标**
   - PV 重复率（目标 < 1%）、会话断裂率、事件注册覆盖率、上报成功率。

**评分维度**：
- 架构设计（30%）：单实例注入、命名空间、独立运行兜底
- 会话与归属（30%）：PV 去重、sessionId 共享、用户标识统一
- 数据质量治理（25%）：事件注册表、CI 校验、采样
- 上报可靠性（15%）：批量、sendBeacon、重试

**常见错误**：
- 每个子应用各自 `init` SDK，sessionId 各算各的，跨应用漏斗分析完全断裂，PV 被重复统计 2-3 倍。
- PV 统计只劫持基座路由，子应用内部 pushState 切换页面不报 PV，子应用页面数据全丢。
- 页面隐藏瞬间的埋点用普通 XHR 上报，页面卸载导致请求被取消，关键转化事件丢失（应用 `sendBeacon`）。
- 事件命名没有注册表约束，"submit"/"submitForm"/"form_submit" 三个团队三种写法，数据侧无法聚合。

**延伸追问**：
- 如果候选人答对了，可追问：子应用 qiankun 卸载后，它没上报完的埋点队列怎么办？
- 如果候选人答错了，可引导：基座和子应用都监听了路由变化报 PV，怎么设计归属规则去重？

**相关题目**：
- [FB-26-SD-P-018 微前端下全局状态应该如何设计？](#FB-26-SD-P-018)
- [FB-26-SD-P-020 如果微前端子应用需要共享状态，你会如何设计？](#FB-26-SD-P-020)

**参考资源**：
- [navigator.sendBeacon — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon)
- [GrowingIO / 神策 埋点 SDK 设计文档](https://www.growingio.com/)

**口头回答版**：
> 核心原则是单实例：基座初始化唯一 SDK，tracker 注入子应用，子应用只 track 不 init。PV 归属由 SDK 根据 URL 匹配注册表确定归属应用，基座子应用不重复报。sessionId 基座生成写 sessionStorage，跨应用跳转不断会话；登录后基座 identify 一次。上报走批量加定时，页面隐藏用 sendBeacon 兜底。治理上建事件注册表，CI 校验未注册事件。子应用独立运行时提供自行初始化的兜底模式。指标看 PV 重复率和会话断裂率。
---

## 深入题（7 道）{#proficient}

<a id="FB-26-FS-P-017"></a>
### FB-26-FS-P-017：qiankun 沙箱存在哪些逃逸风险？多实例场景下如何处理副作用？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：26 微前端
**标签**：微前端、qiankun、安全、子应用隔离
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请深入分析 qiankun 沙箱可能存在的逃逸场景，并说明多实例同时激活时如何管理全局副作用（定时器、事件监听、原生对象修改等）。

**参考答案**：

沙箱只能拦截通过 `window` 对象的读写，无法拦截所有副作用。常见逃逸风险：

1. **原生全局函数副作用**
   - `setTimeout` / `setInterval` 返回的定时器如果没有清理，子应用卸载后仍会执行。
   - `requestAnimationFrame`、`fetch` 等异步任务同理。

2. **DOM 事件监听**
   - 子应用在真实 `document` / `window` 上注册的监听器，unmount 时未移除会持续触发。

3. **原生对象原型污染**
   - 修改 `Array.prototype`、`String.prototype` 等会全局生效，沙箱无法隔离。

4. **document / window 直接引用**
   - 如果子应用代码通过闭包持有真实 `window` 引用并直接修改属性，ProxySandbox 无法拦截。

5. **Service Worker / Cache Storage**
   - 全局作用域，无法通过沙箱隔离。

多实例管理策略：

- **副作用收集与还原**：qiankun 的 `patchAtMounting` 会重写 `setTimeout`、`addEventListener` 等，记录所有副作用并在卸载时清理。
- **快照机制**：SnapshotSandbox 在激活/卸载时保存和恢复 window 状态。
- **事件委托**：建议子应用内部事件尽量挂在子应用容器上，不要直接挂 document。
- **定时器集中管理**：在子应用 mount 时创建，unmount 时统一 clear。

```js
let timers = [];

export async function mount(props) {
  const timer = setInterval(() => {}, 1000);
  timers.push(timer);
  // render...
}

export async function unmount() {
  timers.forEach(clearInterval);
  timers = [];
}
```

最佳实践：

- 子应用代码应避免污染全局原型和原生对象。
- 基座应对子应用源码进行静态扫描，禁止修改原型链等危险操作。
- 使用 ProxySandbox + 副作用补丁，而不是依赖快照沙箱。

**评分维度**：
- 能指出定时器、事件监听、原型污染等逃逸风险（40%）
- 能说明 qiankun 副作用补丁和快照的恢复机制（30%）
- 能给出子应用侧和基座侧的治理方案（30%）

**常见错误**：
- 认为 ProxySandbox 可以拦截所有全局副作用。
- 忽略子应用对 document 的污染。
- 多实例同时激活时仍然使用 LegacySandbox / SnapshotSandbox。

**延伸追问**：
- 如果子应用必须修改 `Array.prototype`，怎么处理？
- 微前端下如何审计第三方脚本的全局副作用？

**相关题目**：
- [FB-26-FS-A-009 qiankun JS 沙箱原理](#FB-26-FS-A-009)
- [FB-26-CD-P-020 手写 JS 沙箱](#FB-26-CD-P-020)

**参考资源**：
- [qiankun sandbox 源码](https://github.com/umijs/qiankun/tree/master/src/sandbox)

**口头回答版**：
> qiankun 沙箱主要隔离对 window 的读写，但拦不住所有副作用。像 setTimeout、addEventListener、修改 Array.prototype、直接持有真实 window 引用这些都会逃逸。多实例同时激活要用 ProxySandbox，并且 qiankun 会补丁 setTimeout、事件监听等，子应用卸载时清理。最好的治理还是从代码规范入手，不让子应用污染全局原型。

---

<a id="FB-26-SD-P-018"></a>
### FB-26-SD-P-018：微前端下全局状态应该如何设计？单一 Store 还是各自 Store + 事件同步？

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：26 微前端
**标签**：微前端、状态管理、通信、架构设计
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
在微前端架构中，全局状态（用户信息、权限、主题等）与子应用私有状态应该如何划分？请给出设计方案并比较单一 Store 与各自 Store + 事件同步两种模式的优劣。

**参考答案**：

全局状态设计应遵循“最小共享、职责边界清晰、可预测”的原则。

状态分层：

1. **基座全局状态**
   - 用户身份、权限、主题、语言、全局通知等跨子应用共享的数据。
   - 由基座维护，通过 props 或共享模块下发。

2. **子应用私有状态**
   - 子应用内部业务状态，如表单、列表、路由状态。
   - 子应用自行管理，避免外部依赖。

3. **跨子应用业务状态**
   - 少量需要同步的状态，如购物车数量、待办提醒。
   - 通过事件总线或共享 Store 同步。

模式对比：

| 维度 | 单一 Store | 各自 Store + 事件同步 |
|------|-----------|----------------------|
| 一致性 | 高 | 需要事件保证最终一致 |
| 耦合度 | 子应用依赖基座 Store | 子应用相对独立 |
| 技术栈 | 必须统一状态库 | 可各自选择 |
| 可维护性 | 数据流清晰 | 事件链可能复杂 |
| 升级灵活性 | 低，升级 Store 影响所有子应用 | 高 |

推荐方案：

- 基座维护一个轻量全局 Store（如 Zustand / Pinia），只放真正的全局状态。
- 子应用通过 props 注入只读的全局状态；需要修改时调用基座提供的 action。
- 跨子应用状态变更通过事件总线或全局 Store 的订阅机制广播。
- 避免子应用直接修改全局 Store。

```js
// 基座
import { initGlobalState } from 'qiankun';
const actions = initGlobalState({ user: null, theme: 'light' });

// 子应用
export function mount(props) {
  props.onGlobalStateChange((state, prev) => {
    setTheme(state.theme);
  });
  props.setGlobalState({ theme: 'dark' }); // 通过基座 action 修改
}
```

**评分维度**：
- 能清晰划分基座全局状态、子应用私有状态、跨应用状态（30%）
- 能对比单一 Store 与各自 Store + 事件同步（40%）
- 能给出可落地的分层方案（30%）

**常见错误**：
- 把所有状态都放到基座 Store，导致子应用失去自治性。
- 子应用之间直接互相调用状态，形成网状依赖。
- 忽略状态变更的可追踪性。

**延伸追问**：
- 如果基座是 React，子应用是 Vue，共享 Store 怎么设计？
- 如何保证全局状态变更后子应用不会过度重渲染？

**相关题目**：
- [FB-26-SC-A-013 子应用间通信方案](#FB-26-SC-A-013)
- [FB-26-SD-R-025 设计企业级微前端平台](#FB-26-SD-R-025)

**参考资源**：
- [qiankun initGlobalState](https://qiankun.umijs.org/zh/api#initglobalstatestate)

**口头回答版**：
> 微前端状态最好分三层：基座管用户、权限、主题这些真全局状态；子应用管自己的业务状态；少量跨应用状态用事件或共享 Store 同步。单一 Store 一致性好但耦合高；各自 Store 加事件同步更灵活但事件链可能复杂。我通常让基座维护一个轻量全局 Store，子应用只读，通过基座 action 去改。

---

<a id="FB-26-SD-P-019"></a>
### FB-26-SD-P-019：微前端路由协调的深入问题有哪些？如何解决？

**题型**：系统设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：26 微前端
**标签**：微前端、路由、SPA、qiankun
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
在微前端中使用 HTML5 History 模式时，经常会遇到 basename、activeWhen、嵌套路由、404 等问题。请分析这些深入问题并给出解决方案。

**参考答案**：

1. **basename 与 activeRule 对齐**
   - 子应用路由的 `basename` 应等于基座的 `activeRule`，否则子应用内部路由会拼错路径。
   - 如基座 activeRule 为 `/app-vue`，Vue Router 应配置 `createWebHistory('/app-vue')`。

2. **history 与 hash 模式混用**
   - 推荐统一为 history 模式，体验更好。
   - 如果子应用必须 hash，基座 activeRule 需同时匹配 pathname 和 hash。

3. **嵌套路由 / 多级子应用**
   - 避免子应用内部再嵌套微前端基座，形成多层调度。
   - 如果必须多层，需要明确每一层的 activeWhen 和 basename。

4. **404 处理**
   - 服务端所有子应用路径都应 fallback 到基座 index.html。
   - 基座负责根据 URL 匹配子应用；子应用负责自己内部 404。

5. **子应用间跳转**
   - 推荐通过基座提供的导航 API 跳转，避免直接操作 `window.history` 导致状态不一致。

```js
// 基座提供
window.microAppNavigate = (path) => {
  history.pushState(null, '', path);
};

// 子应用调用
window.microAppNavigate('/app-react/page2');
```

6. **路由守卫与权限**
   - 基座统一做登录态和权限校验。
   - 子应用内部只做业务级权限控制。

7. **同时激活多子应用**
   - 基座 activeRule 不要互相包含，避免两个子应用同时匹配同一路径。
   - 如果确实需要同时显示，使用不同容器和精确匹配规则。

**评分维度**：
- 能说明 basename 与 activeRule 的对应关系（25%）
- 能处理 history/hash、嵌套、404、子应用跳转等问题（45%）
- 能说明基座与子应用在权限和路由守卫上的分工（30%）

**常见错误**：
- 子应用 basename 写死为 `/`。
- 服务端未配置 fallback，刷新 404。
- 子应用直接 `history.push` 跳转到其他子应用路径，导致基座未同步。

**延伸追问**：
- 如果基座和子应用都使用 React Router v6，basename 怎么传递？
- 子应用内部路由守卫失效是什么原因？

**相关题目**：
- [FB-26-CO-B-006 基座与子应用路由协调](#FB-26-CO-B-006)
- [FB-26-FS-A-010 single-spa 路由劫持原理](#FB-26-FS-A-010)

**参考资源**：
- [qiankun 路由 FAQ](https://qiankun.umijs.org/zh/faq)

**口头回答版**：
> 微前端路由协调要注意 basename 和 activeRule 对齐，子应用用 history 模式要配 basename。服务端要 fallback 到基座，不然刷新 404。子应用之间跳转最好走基座提供的导航 API，不要直接操作 history。基座做登录和全局权限，子应用做业务权限。同时激活多子应用时 activeRule 不要互相包含。

---

<a id="FB-26-CD-P-020"></a>
### FB-26-CD-P-020：手写一个基于 Proxy 的简易 JS 沙箱。

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：26 微前端
**标签**：微前端、子应用隔离、Proxy、前端工程化
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请手写一个基于 `Proxy` 的简易 JS 沙箱类 `ProxySandbox`，要求：
1. 子应用在沙箱内对 `window` 的读写不影响真实全局对象；
2. 子应用可以读取真实 window 上已有的属性；
3. 支持激活和失活，失活后沙箱内修改不再影响外部。

**参考答案**：

```js
class ProxySandbox {
  constructor(name) {
    this.name = name;
    this.isActive = false;
    this.proxy = null;
    this.fakeWindow = {};
    this._bindProxy();
  }

  _bindProxy() {
    const self = this;
    const rawWindow = window;
    const fakeWindow = this.fakeWindow;

    this.proxy = new Proxy(fakeWindow, {
      set(target, key, value) {
        if (self.isActive) {
          target[key] = value;
          return true;
        }
        throw new Error(`Sandbox ${self.name} is not active`);
      },
      get(target, key) {
        if (key === Symbol.unscopables) return undefined;
        // 优先从 fakeWindow 读取
        if (key in target) {
          return target[key];
        }
        const value = rawWindow[key];
        // 避免 this 指向问题，对函数做 this 绑定
        if (typeof value === 'function' && !value.prototype) {
          return value.bind(rawWindow);
        }
        return value;
      },
      has(target, key) {
        return key in target || key in rawWindow;
      },
      deleteProperty(target, key) {
        if (key in target) {
          delete target[key];
          return true;
        }
        return true;
      },
    });
  }

  active() {
    this.isActive = true;
  }

  inactive() {
    this.isActive = false;
  }
}

// 使用示例
const sandbox = new ProxySandbox('app1');
sandbox.active();

const code = `
  window.appName = 'app1';
  console.log(window.appName);
`;

// 用 Function 构造器将沙箱 proxy 作为 window 传入
const exec = new Function('window', code);
exec(sandbox.proxy);

console.log(window.appName); // undefined，未污染真实 window

sandbox.inactive();
```

关键点：

- `set` 只写入 `fakeWindow`。
- `get` 优先读 `fakeWindow`，再回退真实 `window`。
- 对原生方法（如 `console.log`）做 `this` 绑定，避免在沙箱内调用时 this 指向 fakeWindow 报错。
- `active` 状态控制是否允许写入。

局限：

- 无法拦截通过闭包持有真实 window 的代码。
- 未处理 `document`、定时器、事件监听等副作用。

**评分维度**：
- 能正确实现 Proxy get/set 隔离读写（40%）
- 能处理真实 window 属性回退和 this 绑定（30%）
- 能说明激活/失活机制和沙箱局限（30%）

**常见错误**：
- 直接代理真实 window 而没有 fakeWindow，导致无法多实例。
- 返回原生方法时没有绑定 this，调用 `window.alert()` 报错。
- 忽略 active 状态控制。

**延伸追问**：
- 如果要拦截 `document.querySelector`，应该怎么扩展？
- 这个沙箱和 qiankun 的 ProxySandbox 还有什么差距？

**相关题目**：
- [FB-26-FS-A-009 qiankun JS 沙箱原理](#FB-26-FS-A-009)
- [FB-26-FS-P-017 qiankun 沙箱深入](#FB-26-FS-P-017)

**参考资源**：
- [MDN Proxy](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Proxy)

**口头回答版**：
> 手写 ProxySandbox 就是创建一个 fakeWindow，用 Proxy 代理它。set 的时候只写到 fakeWindow，get 的时候先在 fakeWindow 找，找不到再回退真实 window。返回原生方法时要 bind 一下 this，不然调用会报错。再加一个 active 开关控制是否允许写入。但它拦不住闭包里直接拿真实 window 的代码，也管不了定时器和事件监听。

---

<a id="FB-26-EN-P-021"></a>
### FB-26-EN-P-021：微前端公共依赖版本冲突如何解决？

**题型**：工程化题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：26 微前端
**标签**：微前端、Module Federation、版本管理、前端工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
微前端中不同子应用可能依赖同一库的不同版本。请说明如何识别、管理和解决公共依赖的版本冲突问题。

**参考答案**：

版本冲突根因：

- 子应用独立开发，各自升级依赖节奏不同。
- 共享依赖时如果只加载一个版本，可能不满足所有子应用的 semver 范围。

解决策略：

1. **统一版本治理**
   - 制定组织级依赖基线（如所有子应用 React 必须 >=18.0.0 <19）。
   - 使用 Monorepo workspace 或 lockfile 同步关键依赖。

2. **运行时版本匹配（Module Federation）**
   - 通过 `requiredVersion` + `singleton` 控制。
   - 如果版本不兼容且 `singleton: true`，联邦运行时会加载满足各自范围的版本，但 singleton 为 true 时只能保留一个实例，此时会报警告。
   - 对不兼容版本，允许非 singleton 依赖加载多版本。

```js
shared: {
  react: { singleton: true, requiredVersion: '^18.0.0' },
  lodash: { requiredVersion: '^4.17.0' }, // 不强制 singleton
}
```

3. **import map 分层**
   - 基座按子应用/路由维护不同 import map，精确控制加载哪个版本。
   - 适合对版本隔离要求高的场景。

4. **子应用独立打包**
   - 冲突依赖不参与共享，每个子应用打包自己的版本。
   - 优点：彻底隔离；缺点：体积增加。

5. **版本检测与 CI 门禁**
   - 在 CI 中扫描子应用依赖树，发现与基线冲突时阻断发布。
   - 使用 `depcheck`、`pnpm licenses`、自定义脚本等工具。

6. **渐进式升级**
   - 大版本升级时，允许部分子应用先升级，其余子应用逐步迁移，而不是一刀切。

**评分维度**：
- 能分析版本冲突根因（20%）
- 能说出统一治理、Module Federation、import map、独立打包等策略（50%）
- 能提出 CI 检测和渐进式升级机制（30%）

**常见错误**：
- 所有依赖都设 singleton，导致版本升级困难。
- 忽略依赖的 peerDependencies 声明。
- 没有组织级依赖基线，任由各子应用自由升级。

**延伸追问**：
- React 这种只能有一个实例的库，版本冲突怎么处理？
- 如果基座升级了公共依赖 major 版本，子应用如何平滑迁移？

**相关题目**：
- [FB-26-CO-A-011 Module Federation 共享机制](#FB-26-CO-A-011)
- [FB-26-CO-B-008 公共依赖共享思路](#FB-26-CO-B-008)

**参考资源**：
- [semver](https://semver.org/lang/zh-CN/)
- [Module Federation shared](https://module-federation.io/configure/shared.html)

**口头回答版**：
> 公共依赖版本冲突是因为各子应用升级节奏不同。解决办法：一是制定组织级依赖基线；二是 Module Federation 用 requiredVersion 和 singleton 控制，不兼容就允许加载多版本；三是 import map 分层精确控制；四是冲突库让子应用自己打包；五是 CI 里扫描依赖树做门禁。大版本升级最好渐进式，不要一刀切。

---

<a id="FB-26-SC-P-022"></a>
### FB-26-SC-P-022：如何对微前端子应用做灰度发布？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：26 微前端
**标签**：微前端、灰度、部署、前端工程化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个微前端子应用的灰度发布方案，要求支持按用户、按路由、按权重三种灰度策略，并说明每个策略的实现方式和适用场景。

**参考答案**：

灰度发布在微前端中更容易落地，因为子应用独立部署，基座可以动态决定加载哪个版本。

核心思路：

- 子应用发布多个版本入口（如 `app1/v1.2.0/index.html`、`app1/v1.3.0/index.html`）。
- 基座或网关根据灰度规则选择对应入口地址。
- 规则可放在配置中心、Cookie、请求头或 URL 参数中。

三种策略：

1. **按用户灰度**
   - 规则：根据用户 ID、部门、标签等判断是否命中灰度。
   - 实现：登录后由后端接口返回用户是否命中；基座根据结果选择子应用版本。
   - 适用：内测、特定客户验证、企业用户。

```js
const user = await fetchUser();
const entry = user.grayList.includes('app1-v2')
  ? 'https://app1.example.com/v2/index.html'
  : 'https://app1.example.com/v1/index.html';
```

2. **按路由灰度**
   - 规则：某些路径固定走新版本，其他路径走旧版本。
   - 实现：基座 activeRule 配置多个入口，按 pathname 匹配。
   - 适用：新页面逐步替换旧页面。

```js
registerMicroApps([
  { name: 'app1-old', entry: '/app1/v1/', activeRule: '/legacy' },
  { name: 'app1-new', entry: '/app1/v2/', activeRule: '/new' },
]);
```

3. **按权重灰度**
   - 规则：随机或按流量比例（如 5%、20%）命中新版本。
   - 实现：网关或基座根据 hash(userId) % 100 决定。
   - 适用：全量发布前的逐步放量。

```js
const bucket = hashUserId(user.id) % 100;
const entry = bucket < 10 ? '/v2/' : '/v1/';
```

配套能力：

- **配置中心**：实时调整灰度规则，无需发版。
- **监控与回滚**：灰度版本错误率、性能指标异常时一键切换回旧版本入口。
- **数据隔离**：灰度版本如需新后端接口，应通过独立 API 版本或 feature flag 隔离。

**评分维度**：
- 能说明灰度核心是基座动态选择子应用入口（20%）
- 能分别设计按用户、按路由、按权重的实现（50%）
- 能提到配置中心、监控、回滚配套（30%）

**常见错误**：
- 灰度规则硬编码在基座，调整需要发版。
- 灰度版本和旧版本共享后端接口，导致数据不一致。
- 没有灰度失败后的快速回滚能力。

**延伸追问**：
- 如果基座本身也要灰度，怎么做？
- 如何确保灰度用户在不同页面刷新后仍然命中同一版本？

**相关题目**：
- [FB-26-EN-A-014 子应用独立部署](#FB-26-EN-A-014)
- [FB-26-EN-R-028 微前端团队 CI/CD 与仓库组织](#FB-26-EN-R-028)

**参考资源**：
- [Feature Flags 实践](https://martinfowler.com/articles/feature-toggles.html)

**口头回答版**：
> 微前端灰度 easiest 的是让子应用发多个版本，基座根据规则决定加载哪个入口。按用户灰度就是根据用户标签命中；按路由灰度就是不同路径走不同版本；按权重灰度就是按比例或 hash 分配流量。规则最好放配置中心，能实时改，还要配监控和一键回滚。

---

<a id="FB-26-CP-P-023"></a>
### FB-26-CP-P-023：微前端下的监控和异常隔离应该怎么做？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家 / 架构师
**面试知识域**：26 微前端
**标签**：微前端、监控、前端工程化、可观测性
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
在微前端架构中，一个子应用的报错不应影响其他子应用和基座。请设计一套监控与异常隔离方案，包括错误捕获、定位、上报、影响面控制等方面。

**参考答案**：

监控与异常隔离需要“子应用自治 + 基座统一收集”两层设计。

1. **错误边界（Error Boundary）**
   - 基座和子应用都应设置 React/Vue 错误边界，防止子应用崩溃拖垮基座。
   - qiankun 中子应用抛出的未捕获异常应由基座捕获并记录来源。

2. **全局异常监听**
   - 基座监听 `window.onerror`、`window.addEventListener('error')`、`unhandledrejection`。
   - 上报时附带子应用名称、版本、当前 URL、用户 ID。

```js
window.addEventListener('error', (e) => {
  report({
    type: 'error',
    message: e.message,
    filename: e.filename,
    appName: getCurrentActiveApp(), // 基座维护当前激活子应用
  });
});
```

3. **Source Map 管理**
   - 每个子应用独立生成 Source Map，发布时上传到错误监控平台。
   - 上报的 stack 中需包含子应用版本，便于平台拉取对应 Source Map。

4. **性能监控**
   - 基座监控首屏、子应用切换耗时、资源加载时间。
   - 子应用内部监控自身业务指标。

5. **影响面控制**
   - 子应用连续异常时基座可自动降级：显示占位图、切换到旧版本入口、或隐藏该子应用。
   - 通过 feature flag 快速关闭有问题的子应用。

6. **链路追踪**
   - 统一 traceId，跨基座和子应用的请求、报错都带上 traceId。
   - 便于定位是基座、网关还是子应用的问题。

7. **日志规范**
   - 统一日志格式、级别、采样率。
   - 避免各子应用重复上报同一类错误。

**评分维度**：
- 能说明基座与子应用分层捕获异常（30%）
- 能设计错误上报字段和 Source Map 版本对应（30%）
- 能提出降级、链路追踪、日志规范等治理措施（40%）

**常见错误**：
- 只在一个地方监听全局错误，无法区分子应用来源。
- 没有为每个子应用独立管理 Source Map。
- 子应用异常直接拖垮基座，没有降级方案。

**延伸追问**：
- 如何防止子应用循环报错导致上报风暴？
- 子应用报错后，基座如何优雅地展示“该模块暂时不可用”？

**相关题目**：
- [FB-26-PE-A-015 微前端性能优化](#FB-26-PE-A-015)
- [FB-26-PE-R-029 微前端性能与体验度量](#FB-26-PE-R-029)

**参考资源**：
- [Sentry 微前端支持](https://docs.sentry.io/platforms/javascript/best-practices/micro-frontends/)

**口头回答版**：
> 微前端监控要分两层：基座统一监听全局错误并收集，子应用内部用错误边界自保。上报时要带子应用名、版本、当前路径，Source Map 也要按版本管理。基座还要能自动降级，比如某个子应用一直报错就显示占位或切回旧版本。跨基座和子应用的请求统一 traceId，方便定位问题。

---

## 架构题（63 道）{#architect}

<a id="FB-26-SD-R-024"></a>
### FB-26-SD-R-024：从巨石应用迁移到微前端的策略和步骤是什么？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：26 微前端
**标签**：微前端、迁移、架构设计、前端工程化
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
假设你们有一个大型 React 巨石应用，业务线多、代码耦合严重。请给出从巨石应用迁移到微前端的完整策略、步骤和注意事项。

**参考答案**：

迁移策略应遵循“渐进式、低风险、可回滚”的原则，而不是一次性重写。

1. **现状评估**
   - 梳理业务域边界、团队边界、公共组件、公共状态。
   - 识别技术债务、构建性能瓶颈、发布冲突最严重的模块。
   - 输出微前端拆分地图（Domain Map）。

2. **选择基座与方案**
   - 选型 qiankun / Module Federation / micro-app / Web Components。
   - 根据是否需要强隔离、技术异构、独立部署决定。

3. **搭建基座**
   - 基座只做登录、权限、路由调度、全局状态、布局框架、埋点。
   - 不承载业务逻辑，保持轻量。

4. **拆分第一个子应用（试点）**
   - 选择边界清晰、团队独立、改动影响小的业务域。
   - 采用“ strangler fig ”模式：保留旧页面入口，新子应用逐步替换。

5. **公共依赖与组件治理**
   - 把公共 UI 组件库抽成独立包或 shared 模块。
   - 明确依赖版本基线，避免各子应用重复造轮子。

6. **渐进式拆分**
   - 按业务域逐个拆出子应用。
   - 每个子应用拆出前先做代码边界清理：减少跨模块直接引用。

7. **灰度与回滚**
   - 新子应用通过 activeRule 按路由灰度上线。
   - 保留旧版本入口，出现问题可一键回滚。

8. **监控与度量**
   - 监控构建时长、发布频率、线上错误、性能指标。
   - 度量团队自治度：是否减少发布冲突、是否缩短需求交付周期。

注意事项：

- 不要为了微前端而微前端，拆分粒度以团队边界和业务边界为准。
- 保留足够长时间的过渡期，允许旧页面和新子应用共存。
- 数据层、API 层也要同步拆分，避免前端微服务化而后端仍是单体。

**评分维度**：
- 能给出评估、选型、基座、试点、治理、灰度、度量完整步骤（50%）
- 能强调渐进式和 strangler fig 模式（25%）
- 能指出业务边界、团队边界、数据层同步等关键注意事项（25%）

**常见错误**：
- 一上来就全面拆分，导致长期分支冲突和项目延期。
- 基座承载过多业务，变成新的巨石。
- 只拆前端，不拆后端接口，导致跨子应用接口耦合。

**延伸追问**：
- 如何确定第一个试点的业务域？
- 如果巨石应用里有大量全局状态，迁移时怎么处理？

**相关题目**：
- [FB-26-CO-B-002 微前端与巨石应用对比](#FB-26-CO-B-002)
- [FB-26-SD-R-025 设计企业级微前端平台](#FB-26-SD-R-025)

**参考资源**：
- [Strangler Fig Pattern](https://martinfowler.com/bliki/StranglerFigApplication.html)

**口头回答版**：
> 迁移微前端不能一步到位。先评估业务和团队边界，选边界清晰的模块做试点；搭一个只负责调度和公共能力的轻量基座；用 strangler fig 方式，新子应用和旧页面共存，逐步替换。同时要治理公共组件和依赖，按路由灰度上线，保留回滚能力，并监控构建、发布、错误、性能指标。拆分粒度要以团队和业务范围为准，不要为了拆而拆。

---

<a id="FB-26-SD-R-025"></a>
### FB-26-SD-R-025：设计一个企业级微前端平台，需要包含哪些核心模块？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：26 微前端
**标签**：微前端、架构设计、前端工程化、Monorepo
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个企业级微前端平台，说明其核心模块、职责划分、数据流转，以及如何支撑多团队长期协作。

**参考答案**：

企业级微前端平台不仅是技术框架，更是包含规范、工具链、治理体系的工程平台。

核心模块：

1. **基座应用（Shell）**
   - 职责：路由调度、生命周期管理、全局状态、登录/权限、布局、埋点。
   - 要求：轻量、稳定、尽量少发版。

2. **子应用（Micro Apps）**
   - 职责：独立业务域，独立开发、构建、部署。
   - 规范：统一入口协议、统一生命周期导出、统一埋点/日志规范。

3. **应用注册中心（App Registry）**
   - 职责：管理子应用元数据（name、entry、activeRule、version、team、owner）。
   - 支持配置中心实时更新，支撑灰度发布。

4. **构建与部署平台**
   - 职责：CI/CD 流水线、版本管理、产物托管、Source Map 上传、灰度策略。
   - 每个子应用独立 pipeline，发版不阻塞其他团队。

5. **依赖共享与版本治理**
   - 公共依赖清单、版本基线、shared 配置、import map。
   - CI 门禁检测冲突。

6. **公共能力层**
   - 公共组件库、工具库、埋点 SDK、错误监控 SDK、权限 SDK。
   - 以 npm 包或 Module Federation 共享模块形式提供。

7. **监控与可观测性**
   - 统一错误上报、性能监控、链路追踪、业务指标看板。
   - 子应用异常自动降级告警。

8. **开发者工具（CLI / Devtools）**
   - 本地联调、子应用快速创建、依赖检查、沙箱调试、mock 数据。

数据流转：

- 用户访问基座 → 基座从注册中心拉取配置 → 根据 URL 匹配子应用 → 加载并挂载子应用 → 子应用通过 props/共享状态与基座交互 → 监控数据统一上报。

多团队协作：

- 每个子应用有明确的 owner 和 on-call。
- 通过 ADR（架构决策记录）管理技术选型和接口契约。
- 定期架构 review，防止子应用间隐式耦合。

**评分维度**：
- 能列出基座、子应用、注册中心、构建部署、依赖治理、公共能力、监控、CLI 八大模块（50%）
- 能说明各模块职责和数据流转（30%）
- 能提出团队协作与治理机制（20%）

**常见错误**：
- 只关注技术框架，忽略注册中心和 CI/CD。
- 基座承载过多业务，导致基座成为瓶颈。
- 缺少监控和异常降级能力。

**延伸追问**：
- 注册中心应该放在前端还是后端？
- 如何防止子应用绕过基座直接调用其他子应用接口？

**相关题目**：
- [FB-26-SD-R-024 从巨石应用迁移到微前端](#FB-26-SD-R-024)
- [FB-26-EN-R-028 微前端团队 CI/CD 与仓库组织](#FB-26-EN-R-028)

**参考资源**：
- [Building Micro-Frontends](https://www.buildingmicrofrontends.com/)

**口头回答版**：
> 企业级微前端平台核心有八块：基座负责调度和公共能力；子应用独立业务域；注册中心管理子应用元数据和版本；构建部署平台支撑每个子应用独立发版；依赖共享和版本治理防止冲突；公共能力层提供组件库、监控、权限；监控和可观测性做错误、性能、链路追踪；CLI 和开发者工具提升效率。数据流是基座拉注册中心配置，按 URL 加载子应用，监控统一上报。团队上要有 owner、ADR、定期 review。

---

<a id="FB-26-CP-R-026"></a>
### FB-26-CP-R-026：面对不同业务场景，如何为团队选型 qiankun / Module Federation / Web Components / iframe？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：26 微前端
**标签**：微前端、架构设计、qiankun、Module Federation
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
请结合具体业务场景，给出 qiankun、Module Federation、Web Components、iframe 的选型思路和落地建议。

**参考答案**：

选型应从**隔离需求、共享需求、团队结构、技术栈现状**四个维度出发。

| 场景 | 推荐方案 | 理由 |
|------|---------|------|
| 中后台多业务线聚合，团队独立发布 | qiankun / micro-app / wujie | 强隔离、独立部署、HTML entry 接入简单 |
| 多个前端应用需要共享组件/工具库 | Module Federation | 模块级共享、版本策略灵活 |
| 跨框架组件库、设计体系 | Web Components | 原生隔离、可被多框架消费 |
| 快速集成第三方老系统，隔离第一 | iframe | 实现简单、JS/CSS 完全隔离 |
| 对首屏性能要求极高、子应用耦合深 | 慎重拆分，或 Module Federation 紧耦合共享 | 减少运行时调度开销 |

选型流程：

1. **明确痛点**：是发布冲突、技术栈老旧、还是组件复用？
2. **评估隔离性**：需要 JS/DOM 完全隔离还是样式隔离即可？
3. **评估共享性**：是否需要共享 React/Vue 实例、组件、状态？
4. **评估团队能力**：能否接受构建配置复杂度？是否需要开箱即用？
5. **试点验证**：选择 1-2 个模块试点，度量效果后再推广。

组合方案：

- 基座用 qiankun 调度独立子应用；
- 公共组件通过 Module Federation 或 Web Components 共享；
- 老系统用 iframe 嵌套作为过渡。

**评分维度**：
- 能从隔离、共享、团队、技术栈四个维度分析（40%）
- 能给出四种方案的典型场景（30%）
- 能提出试点和组合方案（30%）

**常见错误**：
- 只看流行度选型，不看业务场景。
- 在不需要强隔离的场景强上 qiankun，增加复杂度。
- 认为四种方案互斥，其实可以组合使用。

**延伸追问**：
- 如果团队技术栈不统一，有 React 16 和 React 18 两个版本，怎么选型？
- Module Federation 能否和 qiankun 一起使用？

**相关题目**：
- [FB-26-CO-B-003 常见微前端方案对比](#FB-26-CO-B-003)
- [FB-26-CO-A-012 Web Components 作为微前端容器](#FB-26-CO-A-012)

**参考资源**：
- [Micro-Frontends Decision Framework](https://micro-frontends.org/)

**口头回答版**：
> 选型要看隔离需求、共享需求、团队结构和技术栈。中后台多团队独立发布用 qiankun 这类沙箱方案；要共享组件用 Module Federation；跨框架组件库用 Web Components；临时集成老系统用 iframe。也可以组合：基座 qiankun 调度，公共组件用联邦共享，老系统 iframe 过渡。选型前先明确痛点，试点验证再推广。

---

<a id="FB-26-SE-R-027"></a>
### FB-26-SE-R-027：微前端安全架构需要考虑哪些风险与防御？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：26 微前端
**标签**：微前端、安全、XSS、CSP、架构设计
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
微前端引入了多个独立部署的子应用，也带来了新的安全风险。请分析微前端架构中需要关注的安全问题，并给出防御方案。

**参考答案**：

安全风险：

1. **子应用 XSS 影响基座**
   - 子应用如果存在 XSS，可能通过全局事件、原型污染、DOM 操作影响基座和其他子应用。
   - 防御：严格 CSP；子应用输入输出做转义和校验；禁止子应用直接修改 `document.body` 等全局节点。

2. **脚本加载不可信来源**
   - 基座动态加载子应用 JS，如果入口被劫持，会执行恶意代码。
   - 防御：入口 URL 必须 HTTPS + SRI（Subresource Integrity）；白名单校验子应用域名。

```html
<script src="https://app1.example.com/main.js"
        integrity="sha384-..."
        crossorigin="anonymous"></script>
```

3. **跨子应用越权访问**
   - 子应用 A 的接口被嵌入到子应用 B 的页面中调用。
   - 防御：后端接口按子应用维度鉴权；前端路由和 iframe 隔离敏感模块。

4. **全局状态污染与信息泄露**
   - 子应用通过全局 Store 读取不该访问的数据。
   - 防御：基座按子应用权限裁剪下发的全局状态；对敏感数据加密或按需下发。

5. **Cookie / Storage 共享风险**
   - 子应用共享 localStorage，可能互相读写敏感信息。
   - 防御：敏感信息使用 httpOnly Cookie；按子应用命名空间隔离 Storage。

6. **依赖供应链攻击**
   - 某个子应用引入被污染的 npm 包，会通过共享模块影响其他子应用。
   - 防御：lockfile 校验、私有镜像、依赖扫描、SBOM。

7. **沙箱逃逸**
   - 即使使用 JS 沙箱，原型污染、定时器、原生事件仍可能逃逸。
   - 防御：代码审计、静态扫描、运行时策略限制。

**评分维度**：
- 能指出 XSS、脚本劫持、越权、状态泄露、Storage 共享、供应链、沙箱逃逸等风险（50%）
- 能给出 CSP、SRI、HTTPS、接口鉴权、Storage 隔离、依赖扫描等防御措施（40%）
- 能强调基座与子应用分层防御（10%）

**常见错误**：
- 认为 JS 沙箱可以完全替代安全策略。
- 子应用入口没有 SRI 校验。
- 全局状态不做权限裁剪。

**延伸追问**：
- 如果子应用必须访问 localStorage，如何防止信息泄露？
- 微前端下如何实施 CSP，允许动态加载多个子应用源？

**相关题目**：
- [FB-26-FS-P-017 qiankun 沙箱深入](#FB-26-FS-P-017)
- [FB-26-CP-P-023 微前端监控与异常隔离](#FB-26-CP-P-023)

**参考资源**：
- [OWASP XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Subresource Integrity](https://developer.mozilla.org/zh-CN/docs/Web/Security/Subresource_Integrity)

**口头回答版**：
> 微前端安全风险很多：子应用 XSS 可能影响基座；动态加载脚本来源要可信，要用 HTTPS 加 SRI；后端接口要按子应用鉴权，防止越权；全局状态要按权限裁剪下发；localStorage 要按子应用命名空间隔离；依赖要被扫描防止供应链攻击；沙箱也不能完全防住原型污染这些。安全要分层，基座和子应用各负其责。

---

<a id="FB-26-EN-R-028"></a>
### FB-26-EN-R-028：微前端团队的 CI/CD 与仓库组织策略应该如何设计？

**题型**：工程化题 / 软技能题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：26 微前端
**标签**：微前端、CI/CD、Monorepo、前端工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
微前端涉及多个团队和多个子应用。请讨论 Monorepo 与多仓库的取舍，并设计一套适合微前端的 CI/CD 流程。

**参考答案**：

仓库组织：

| 维度 | Monorepo | 多仓库 |
|------|----------|--------|
| 代码共享 | 公共组件/工具复用容易 | 需要私有 registry 或 npm 包 |
| 版本统一 | 容易统一依赖基线 | 各仓库自由，冲突多 |
| 构建速度 | 大仓库可能慢，需配合 nx/turborepo | 各仓库独立，快 |
| 团队自治 | 权限、CI 配置需精心设计 | 高度自治 |
| 发布耦合 | 可能因公共包变更触发多子应用构建 | 子应用独立发布 |

推荐策略：

- **混合模式**：基座 + 公共能力层放 Monorepo；业务子应用放独立仓库。
- 或 **分层 Monorepo**：用 pnpm workspace + Turborepo/Nx，按 package 隔离，各子应用独立 pipeline。

CI/CD 流程：

1. **子应用独立流水线**
   - 代码提交 → 单元测试/集成测试 → 构建 → Source Map 上传 → 产物上传到 CDN/OSS → 注册中心更新版本。

2. **基座流水线**
   - 基座变更需联动子应用兼容性测试（契约测试）。
   - 发版时更新注册中心默认入口。

3. **依赖变更门禁**
   - 公共包升级触发所有依赖它的子应用构建验证。
   - 使用 `pnpm --filter` 或 Turborepo affected 精准构建。

4. **灰度发布**
   - 子应用发布新版本后先在注册中心配置灰度比例。
   - 监控通过后提升比例或全量。

5. **回滚**
   - 注册中心回滚入口版本，子应用无需重新构建。

协作机制：

- 每个子应用有 owner 和 on-call。
- 公共包变更需走 RFC/ADR 流程。
- 关键接口变更做契约测试，避免基座发版破坏子应用。

**评分维度**：
- 能对比 Monorepo 与多仓库并给出取舍（30%）
- 能设计子应用和基座独立流水线（30%）
- 能提出依赖门禁、灰度、回滚、契约测试等机制（40%）

**常见错误**：
- 所有子应用放一个 Monorepo 却不要求统一规范，导致构建和权限混乱。
- 子应用独立仓库但公共包用 file 路径引用，破坏独立部署。
- 基座发版不做兼容性测试。

**延伸追问**：
- 公共组件库发版时，如何确保所有子应用都能及时升级？
- 如果基座和子应用用不同 CI 工具，如何统一制品管理？

**相关题目**：
- [FB-26-SD-R-025 设计企业级微前端平台](#FB-26-SD-R-025)
- [FB-26-EN-A-014 子应用独立部署](#FB-26-EN-A-014)

**参考资源**：
- [Turborepo](https://turbo.build/repo)
- [pnpm workspaces](https://pnpm.io/workspaces)

**口头回答版**：
> 仓库组织看团队规模和共享需求。Monorepo 共享方便、统一依赖，但构建和权限要设计好；多仓库自治但公共包管理麻烦。我推荐基座和公共能力放 Monorepo，业务子应用独立仓库，或者大团队用分层 Monorepo。CI/CD 上每个子应用独立流水线，发版更新注册中心版本；公共包升级要有门禁和 affected 构建；基座发版要做契约测试；灰度和回滚通过注册中心切换入口实现。

---

<a id="FB-26-PE-R-029"></a>
### FB-26-PE-R-029：如何度量微前端的性能与用户体验？

**题型**：性能优化题 / 系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：26 微前端
**标签**：微前端、性能、监控、可观测性
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请设计一套微前端性能与体验度量体系，说明关键指标、采集方式、告警阈值和优化闭环。

**参考答案**：

度量体系应覆盖基座、子应用、资源加载、用户感知四个层面。

关键指标：

1. **基座指标**
   - 基座首屏时间（FCP / LCP）。
   - 基座 JS 体积、初始化耗时。

2. **子应用加载指标**
   - 子应用入口 HTML/JS 加载时间。
   - 子应用 mount 到首次渲染完成时间。
   - 子应用切换耗时（从点击导航到可交互）。

3. **资源指标**
   - 公共依赖重复加载次数与体积。
   - 各子应用 chunk 大小、缓存命中率。

4. **运行时指标**
   - 内存占用（子应用 mount/unmount 后是否有泄漏）。
   - Long Task、FPS、INP。

5. **业务指标**
   - 子应用出错率、白屏率。
   - 用户在该子应用内的停留时长、转化率。

采集方式：

- Performance API / Web Vitals 库采集 Web 指标。
- 在基座和子应用 mount/unmount 生命周期中打点。
- 通过 `PerformanceObserver` 监控资源加载。

```js
const observer = new PerformanceObserver((list) => {
  list.getEntries().forEach((entry) => {
    report({ name: entry.name, duration: entry.duration, type: 'resource' });
  });
});
observer.observe({ entryTypes: ['resource'] });
```

告警与闭环：

- 设定 FCP/LCP、子应用切换耗时、错误率阈值。
- 超过阈值自动告警到子应用 owner。
- 建立性能看板，按子应用维度展示趋势。
- 每个性能回归都要有 owner 跟进，形成优化闭环。

优化方向：

- 首屏慢：公共资源预加载、子应用懒加载。
- 切换慢：keep-alive、骨架屏、预渲染。
- 资源重复：公共依赖共享、统一版本。
- 内存泄漏：unmount 清理副作用。

**评分维度**：
- 能覆盖基座、子应用、资源、运行时、业务五层指标（40%）
- 能说明 Performance API 和生命周期打点采集（20%）
- 能设计告警、看板、优化闭环（40%）

**常见错误**：
- 只看首屏，忽略子应用切换体验。
- 没有按子应用维度拆分指标，无法定位责任方。
- 只采集不上报，或只报警不跟进。

**延伸追问**：
- 子应用切换耗时如何精确测量？
- 如果基座和子应用都有埋点，如何避免重复上报？

**相关题目**：
- [FB-26-PE-A-015 微前端性能优化](#FB-26-PE-A-015)
- [FB-26-CP-P-023 微前端监控与异常隔离](#FB-26-CP-P-023)

**参考资源**：
- [Web Vitals](https://web.dev/vitals/)
- [Performance API](https://developer.mozilla.org/zh-CN/docs/Web/API/Performance)

**口头回答版**：
> 度量微前端性能要从基座首屏、子应用加载和切换、公共资源重复、运行时内存、业务错误率这几个维度抓指标。用 Performance API 和 Web Vitals 采集，在 mount/unmount 生命周期里打点。然后按子应用维度建看板，设阈值告警，超过就找 owner 优化。优化方向包括预加载、keep-alive、公共依赖共享、卸载清理副作用。

---

<a id="FB-26-SS-R-030"></a>
### FB-26-SS-R-030：微前端落地中的组织治理：团队边界、发布节奏、技术栈约束、回滚策略。

**题型**：软技能题 / 综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：26 微前端
**标签**：微前端、团队协作、治理、前端工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
微前端不仅是技术架构，也涉及组织与流程。请从团队边界、发布节奏、技术栈约束、回滚策略四个方面谈谈微前端的治理实践。

**参考答案**：

1. **团队边界**
   - 按业务域（Domain）而非技术栈划分团队，每个团队对一个或多个子应用全生命周期负责。
   - 明确子应用 owner、接口契约、依赖关系图。
   - 禁止子应用间直接引用内部模块，跨域调用必须通过公共能力层或事件总线。

2. **发布节奏**
   - 子应用独立发布，不受其他子应用和基座约束。
   - 基座发布频率应尽量低，重大变更提前 RFC 并做兼容性测试。
   - 建立发布窗口和 on-call 机制，避免高峰期全量发布。

3. **技术栈约束**
   - 制定组织级基线：框架大版本、构建工具、代码规范、组件库、埋点 SDK。
   - 允许子应用在一定范围内自由选择（如 React 18 vs Vue 3），但核心依赖需报备。
   - 技术栈变更走 ADR 评审，防止碎片化。

4. **回滚策略**
   - 子应用回滚：注册中心切换入口版本，秒级生效。
   - 基座回滚：保留上一个稳定版本，紧急时一键切流量。
   - 数据层回滚：发布前确认数据库/接口变更兼容旧版本。
   - 建立故障演练和混沌工程机制，验证回滚预案。

治理工具：

- 依赖扫描、代码规范检查、契约测试、架构看板。
- 定期的架构 review 和技术债登记。

**评分维度**：
- 能从团队、发布、技术栈、回滚四个维度展开（50%）
- 能指出子应用自治与基座稳定的平衡（25%）
- 能提出治理工具和机制（25%）

**常见错误**：
- 只拆代码不拆团队，导致沟通和发布冲突依旧。
- 子应用技术栈完全自由，造成公共能力无法复用。
- 没有回滚预案，线上问题只能热修复。

**延伸追问**：
- 如果两个团队都想改同一个公共组件，怎么协调？
- 基座升级大版本时，如何推动所有子应用迁移？

**相关题目**：
- [FB-26-SD-R-025 设计企业级微前端平台](#FB-26-SD-R-025)
- [FB-26-EN-R-028 微前端团队 CI/CD 与仓库组织](#FB-26-EN-R-028)

**参考资源**：
- [Team Topologies](https://teamtopologies.com/)
- [康威定律](https://en.wikipedia.org/wiki/Conway%27s_law)

**口头回答版**：
> 微前端治理要从人、流程、技术三方面抓。团队按业务域划分，每个子应用有 owner，跨子应用调用走公共能力层。发布节奏上子应用独立发版，基座少发版、发版前做兼容性测试。技术栈要有组织基线，核心依赖统一，允许有限自由。回滚通过注册中心切版本实现，基座和数据层也要有预案。还要定期架构 review、做契约测试和故障演练。
<a id="FB-26-CO-A-013"></a>
### FB-26-CO-A-013：什么是微前端？它主要解决什么问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
什么是微前端？它主要解决什么问题。

**参考答案**：

微前端（Micro-Frontend）是一种架构风格：把一个大型前端应用拆分为若干**可独立开发、独立构建、独立部署、独立运行**的子应用，再由基座（Shell）或路由层把它们组合成一个完整的用户体验。它借鉴微服务思想，但运行在浏览器端。

它主要解决四类问题：

1. **巨石应用的工程瓶颈**：代码库膨胀导致构建慢、任何改动都要全量回归、发布互相阻塞。
2. **多团队协作与发布耦合**：按业务域把代码和发布权拆给不同团队，减少代码冲突与发布排队。
3. **技术栈固化与渐进演进**：子应用可以按域选择技术栈，老系统可以逐块替换而不是整体重写（Strangler Fig 模式）。
4. **故障与影响面隔离**：一个子应用崩溃或发版出问题，理论上只影响自己的业务域。

需要注意：微前端解决的是**组织与工程化问题**，不是性能问题。它引入的运行时复杂度（路由协调、样式/JS 隔离、公共依赖、通信）是明确成本，只有独立部署和团队自治的收益大于这些成本时才值得引入。

**评分维度参考**：能准确定义（独立开发/部署/运行的子应用组合）；能列出 3 个以上真实痛点；能指出它解决的是组织问题而非性能问题。



**评分维度**：
- 能定义微前端（30%）
- 能列举主要解决的问题（50%）
- 能区分适用与不适合场景（20%）

---

**常见错误**：

- 把微前端等同于"用 iframe 嵌几个页面"，忽略了独立部署、生命周期调度这些核心特征。
- 声称微前端能提升性能——拆分本身不带来性能收益，反而引入重复加载公共依赖、子应用切换开销等新成本。
- 只从"代码太大不好维护"谈动机，说不出独立发布、团队自治这两个最核心的驱动力。
- 认为任何大项目都该上微前端，说不出小团队单仓库场景下拆分反而增加运维成本的反例。


**口头回答版**：
> 微前端是一种架构风格，将大型前端应用拆分为多个独立开发、独立部署、独立运行的小型前端应用，最终组合成完整用户体验。 它主要解决：多团队协作、独立部署、技术栈差异、渐进式迁移、故障隔离等问题。

---

<a id="FB-26-CP-A-001"></a>
### FB-26-CP-A-001：微前端和组件化有什么区别？

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
微前端和组件化有什么区别。

**参考答案**：

两者是不同层次的概念，核心差异在**粒度、独立性和目标**：

| 维度 | 组件化 | 微前端 |
|------|--------|--------|
| 粒度 | UI 组件（按钮、表单、业务卡片） | 完整应用（有自己的路由、状态、构建产物） |
| 代码组织 | 同一仓库、同一构建产物 | 独立仓库或独立包、独立构建产物 |
| 部署 | 随宿主应用一起发布 | 独立部署、独立回滚 |
| 复用方式 | `import` 引用，编译期确定 | 运行时加载/挂载 |
| 目标 | UI 复用与关注点分离 | 团队自治、独立发布、技术栈解耦 |

关键判断：**组件化是代码复用手段，微前端是组织与交付手段**。一个巨石应用内部可以有良好的组件化但毫无微前端特征；反过来，微前端子应用之间也可以通过共享组件库（npm 包、Module Federation、Web Components）复用组件。

面试中常见的追问点：组件化能否替代微前端？不能。组件化解决不了发布耦合——改一个公共组件仍然要全量构建、全量回归、整体发布；也解决不了团队边界——所有团队仍在同一条发布流水线上。只有当痛点是"复用"时选组件化，痛点是"自治与独立交付"时才需要微前端。



**评分维度**：
- 能区分粒度（组件 vs 应用）（40%）
- 能说明独立性的差异（40%）
- 能说明目标差异（20%）

---

**常见错误**：

- 只从"都是拆分"的角度回答，说不出组件是编译期复用、子应用是运行时集成这个本质差异。
- 认为把组件库拆成独立 npm 包就是微前端——独立包仍然随宿主一起构建发布，不具备独立部署能力。
- 忽略两者可以共存：微前端子应用内部依然需要组件化，子应用之间也可以共享组件。


**口头回答版**：
> 组件化是把 UI 拆成可复用的小单元，通常在同一个代码库、同一个构建产物中。 微前端是把应用拆成多个独立应用，每个应用有自己的代码库、构建流程、部署节奏。 组件化关注 UI 复用，微前端关注团队和组织解耦。

---

<a id="FB-26-CP-A-002"></a>
### FB-26-CP-A-002：请比较 qiankun、single-spa、Module Federation 三种方案。

**题型**：综合开放题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 qiankun、single-spa、Module Federation 三种方案。。

**参考答案**：

三者的定位和抽象层次不同，不是简单的替代关系：

| 维度 | single-spa | qiankun | Module Federation |
|------|-----------|---------|-------------------|
| 定位 | 微前端"内核"：路由监听 + 应用生命周期调度 | 完整微前端框架（基于 single-spa 封装） | 构建工具级别的模块共享机制 |
| 集成粒度 | 应用级 | 应用级 | 模块级（组件/函数/依赖） |
| 子应用形态 | 需暴露 JS entry（通常 UMD） | HTML entry，自动解析 JS/CSS | 暴露 remoteEntry.js |
| JS/样式隔离 | 无内置能力，需自行实现 | 内置 Proxy 沙箱 + 样式隔离 | 不提供隔离，共享是设计目标 |
| 依赖共享 | 自行解决（externals/import map） | 自行解决 | 原生 shared scope，按 semver 协商版本 |
| 构建工具耦合 | 无 | 无 | 强耦合 Webpack/Rspack 等 |

要点展开：

- **single-spa** 只负责"什么 URL 激活哪个应用"和 bootstrap/mount/unmount 状态机，隔离、资源加载、通信都要自己补。灵活但接入成本高。
- **qiankun** 在 single-spa 之上补齐了 HTML entry（子应用给一个 URL 即可）、JS 沙箱（ProxySandbox/LegacySandbox/SnapshotSandbox）、样式隔离、资源预加载，开箱即用，适合异构中后台快速落地。
- **Module Federation** 解决的是另一个问题：多个独立构建的产物在**运行时共享模块**。它不做路由调度和隔离，天然适合同技术栈、需要共享组件库/工具库/框架实例的场景。

选型：要强隔离、技术异构、独立部署选 qiankun（或 micro-app、wujie）；要细粒度共享组件和依赖、技术栈统一选 MF；需要完全掌控调度细节才直接用 single-spa。两者也可组合：qiankun 做应用级调度，子应用间用 MF 共享组件。



**评分维度**：
- 三个方案特点清晰（50%）
- 能说明各自优劣（30%）
- 能给出选型建议（20%）

---

**常见错误**：

- 认为 qiankun 与 single-spa 是竞争关系——qiankun 底层就是 single-spa 的注册与调度，属于封装而非替代。
- 把 Module Federation 当成完整的微前端框架，期待它提供沙箱和路由调度——它只做模块共享，隔离要靠别的机制。
- 对比时只罗列名词，说不出"应用级集成 vs 模块级共享"这个核心分界。


**口头回答版**：
> - single-spa：只负责应用注册、生命周期、路由匹配，需要自行处理隔离和加载优化，轻量灵活。 - qiankun：基于 single-spa，增加了 JS 沙箱、样式隔离、HTML Entry、预加载等能力，上手更简单。 - Module Federation：Webpack 5 特性，支持运行时模块共享，适合模块级复用和技术栈统一的场景。

---

<a id="FB-26-CO-A-014"></a>
### FB-26-CO-A-014：微前端中如何实现样式隔离？各自的优缺点是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
微前端中如何实现样式隔离？各自的优缺点是什么。

**参考答案**：

微前端的样式冲突主要来自两个方向：子应用之间互相覆盖，以及子应用与基座互相覆盖。常见方案及取舍：

1. **命名约定 / 工程化作用域（BEM、CSS Modules、Vue scoped）**
   - 原理：编译期给类名加 hash 或属性选择器，天然限定作用域。
   - 优点：零运行时成本，构建产物即隔离。
   - 局限：管不住全局选择器（如组件库注入的 `.ant-btn`、reset 样式），也管不住子应用运行时动态插入的全局样式。

2. **Shadow DOM 严格隔离（qiankun `strictStyleIsolation`）**
   - 原理：子应用挂载到 Shadow Root，内外样式互不可见。
   - 优点：隔离最彻底。
   - 局限：全局主题/CSS 变量透不进去；弹窗、Tooltip 等 portal 组件默认挂到 body，会"逃出"沙箱丢失样式；部分 UI 库和富文本组件兼容性差。

3. **运行时选择器前缀（qiankun `experimentalStyleIsolation`）**
   - 原理：把子应用样式改写为 `div[data-qiankun="app1"] .btn { ... }`，利用挂载容器的属性做作用域。
   - 优点：兼容性远好于 Shadow DOM，无需 UI 库改造。
   - 局限：提升了选择器特异性（specificity），可能压过子应用原本的覆盖规则；对 `body`/`:root` 上的全局样式仍需特殊处理。

4. **动态插拔样式表（qiankun 默认行为）**
   - 原理：子应用 mount 时插入其 `<style>/<link>`，unmount 时移除。
   - 优点：实现简单，单激活场景下天然隔离。
   - 局限：多子应用同时激活时样式全部并存，等于没有隔离，需配合上面任一方案。

工程建议：新系统从源头用 CSS Modules/scoped + 设计系统约束；存量系统接入 qiankun 优先 `experimentalStyleIsolation`；有弹窗类组件慎用 Shadow DOM；组件库样式（antd 等）由基座统一加载一次，子应用不再重复打包。


**评分维度**：
- 能列举至少 3 种方案（40%）
- 能说明优缺点（40%）
- 有选型判断（20%）

---

**常见错误**：

- 认为 CSS Modules 能解决一切——它只能约束自己写的类名，对组件库注入的全局样式和子应用动态插入的 style 标签无效。
- 开启 Shadow DOM 后发现弹窗"样式丢了"却不知原因——portal 挂载到 body，已经跳出 Shadow Root，需要把挂载点指回 Shadow 容器。
- 忽视多实例同时激活的场景：动态插拔方案在单激活下有效，双开时两个子应用样式同时生效互相污染。
- 让每个子应用各自打包整份 antd 样式，既重复加载又互相覆盖不同版本的主题。


**口头回答版**：
> 方式： 1. CSS Modules / Scoped CSS：编译时加哈希，工程化方案，适合大多数项目。 2. Shadow DOM：原生隔离强，但兼容性和 SSR 支持有挑战。 3. 命名空间约定：手动加前缀，简单但依赖人遵守。 4. qiankun 动态样式隔离：运行时添加/移除样式标签，对老项目友好但有边界情况。

---

<a id="FB-26-CO-A-015"></a>
### FB-26-CO-A-015：微前端中 JS 隔离有哪些方案？沙箱是否能 100% 隔离？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
微前端中 JS 隔离有哪些方案？沙箱是否能 100% 隔离。

**参考答案**：

JS 隔离的目标是：子应用对全局环境（window、document、事件、定时器等）的读写不影响基座和其他子应用，且子应用卸载后环境可恢复。常见方案：

1. **Proxy 代理沙箱（qiankun ProxySandbox）**
   - 给每个子应用一个 Proxy 包装的 fakeWindow，写操作落在 fakeWindow，读操作先查 fakeWindow 再回退真实 window。
   - 支持多实例同时激活，是 qiankun 的默认方案。

2. **快照/差异沙箱（SnapshotSandbox、LegacySandbox）**
   - 激活前对真实 window 拍快照（或记录修改 diff），卸载时恢复。
   - 不依赖 Proxy，兼容性好，但同一时刻只能激活一个子应用，且快照遍历有性能开销。

3. **iframe 天然隔离**
   - 每个 iframe 有独立的 window 和 document，JS 完全隔离，连原型链都互不影响。
   - 代价是通信（postMessage）、路由同步、弹窗和滚动体验差。wujie 等框架用"iframe + 代理"在隔离与体验之间取平衡。

4. **约束规范（无运行时沙箱）**
   - 通过 lint 规则、代码评审禁止子应用写全局变量、改原型链。
   - 成本最低但防不住第三方依赖和人为疏忽，只能作为补充手段。

**沙箱不能 100% 隔离**，典型逃逸面：

- 闭包直接持有真实 window 引用（沙箱只拦截作为执行上下文的那个 window）；
- 修改 `Array.prototype` 等原型链，全局生效；
- `setTimeout`、`addEventListener`、`fetch` 等异步副作用（qiankun 通过 patch 这些 API 记录副作用并在 unmount 时清理，但挡不住所有场景）；
- localStorage、Cookie、Service Worker、BroadcastChannel 等同源共享存储与通道；
- 子应用里再加载的第三方脚本。

结论：沙箱解决的是"意外污染"，不是安全边界。有安全隔离诉求（不可信第三方内容）应选 iframe，并配合 CSP、SRI 等手段。


**评分维度**：
- 能列举方案（40%）
- 能说明沙箱局限（40%）
- 有安全边界意识（20%）

---

**常见错误**：

- 宣称 Proxy 沙箱能实现完全隔离——它只代理作为执行上下文的 window，闭包持有的真实 window、原型链修改、异步副作用都会逃逸。
- 把 JS 沙箱当安全沙箱使用，加载不可信第三方代码仅靠 qiankun 沙箱防护。
- 多子应用同时激活却用快照沙箱——快照沙箱基于恢复真实 window，双开时两个子应用的状态会互相覆盖。
- 认为 unmount 后沙箱会自动清理一切——定时器、全局事件监听需要框架 patch 或子应用主动清理，否则内存和逻辑都会泄漏。


**口头回答版**：
> 方案： 1. Proxy 沙箱（qiankun）：拦截 window 操作。 2. 快照沙箱（qiankun）：保存/恢复 window 状态。 3. iframe：原生 JS 隔离最强。 4. 严格规范：约束子应用不操作全局变量。

---

<a id="FB-26-CO-A-016"></a>
### FB-26-CO-A-016：子应用之间如何通信？应该避免什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
子应用之间如何通信？应该避免什么。

**参考答案**：

子应用通信应按"耦合度从低到高"选择，能不通信就不通信：

1. **基座 props 下发（主子通信，首选）**
   - 基座在 mount 时把用户信息、主题、环境配置通过 props 注入；更新时通过回调（如 qiankun 的 `onGlobalStateChange`）通知。
   - 数据流向单向、可预测，是主子通信的标准姿势。

2. **基座托管的全局状态（qiankun `initGlobalState`）**
   - 基座持有状态，子应用订阅变更、通过 action 申请修改。
   - 适合登录态、权限、主题等真正全局的少量状态。

3. **自定义事件 / 事件总线（`CustomEvent`、mitt）**
   - 适合跨子应用的一对多业务通知（如"订单已创建，请刷新待办角标"）。
   - 事件名必须带命名空间（`order:created`），载荷结构要文档化并版本化。

4. **URL / 路由参数**
   - 适合页面级、需要可刷新可分享的状态传递，天然跨技术栈。

5. **Storage / BroadcastChannel**
   - 仅用于跨标签页或少量持久化偏好，不作为常规通信手段。

**应避免的做法：**

- 子应用 A 直接 import 或调用子应用 B 的内部模块/方法——形成编译期耦合，B 发版即可能击穿 A。
- 子应用之间共享可变的业务 Store——形成"分布式单体"，改一个字段多处爆炸。
- 滥用全局变量挂数据（`window.__xxx__`）——绕过沙箱且无法追踪来源。
- 事件满天飞无协议——无法静态排查"谁在发谁在听"，重构时没人敢动。

原则：通信协议就是接口契约，要文档化、版本化，最好有契约测试兜底。


**评分维度**：
- 能列举通信方式（40%）
- 能说明应避免的做法（40%）
- 强调松耦合（20%）

---

**常见错误**：

- 图省事让子应用直接互相 import 内部方法，短期快但把两个团队的发布节奏重新焊死，违背微前端初衷。
- 事件总线事件名无命名空间，两个团队都发了 `refresh` 事件互相误触发。
- 把大量业务状态塞进基座全局状态，基座变成新的耦合中心，任何字段变更都要全平台回归。
- 用 localStorage 做实时通信——`storage` 事件在同标签页不触发，且读写是同步阻塞 API，还会留下脏数据。


**口头回答版**：
> 通信方式： 1. 主应用 props 下发全局状态。 2. 全局状态管理（如 qiankun 的 initGlobalState）。 3. 自定义事件（CustomEvent）。 4. URL 参数和路由状态。

---

<a id="FB-26-CO-A-017"></a>
### FB-26-CO-A-017：微前端中如何处理公共依赖？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
微前端中如何处理公共依赖。

**参考答案**：

公共依赖（React/Vue、lodash、组件库、埋点 SDK）处理的核心矛盾是**体积与一致性的权衡**：共享可以减体积，但共享意味着版本必须兼容。常见方案：

1. **externals + 基座统一加载**
   - 子应用构建时把 React 等声明为 external，基座通过 `<script>` 或 SystemJS 提供唯一实例。
   - 简单直接，但要求所有子应用版本兼容；升级时所有子应用被迫联动。

2. **import map**
   - 用映射表声明裸模块名到 URL 的映射，浏览器/模块加载器按表加载，天然去重。
   - 可以按环境甚至按子应用维度维护不同映射，适合精细化版本控制。

3. **Module Federation shared**
   - 运行时建立 shared scope，按 `requiredVersion`（semver 范围）协商：有满足范围的实例就复用，没有就加载自己的副本；`singleton: true` 强制单实例（React 必须）。
   - 最灵活，但强依赖构建工具，版本协商失败时是多实例并存的隐性风险。

4. **各自打包**
   - 不做共享，子应用自带全部依赖。
   - 隔离最彻底、升级互不影响，代价是体积。对体积不敏感的内部系统或版本实在无法统一的依赖，这是务实选择。

5. **npm 公共包 / Monorepo workspace**
   - 组件库、工具函数抽成内部包，各子应用按 semver 依赖、各自打包。
   - 解决"代码复用"而非"运行时去重"，与上面方案互补。

实践建议：框架级依赖（React/Vue）制定组织级版本基线并共享为 singleton；工具库按 semver 共享允许多版本；UI 组件库走公共包按需引入；CI 里扫描各子应用依赖清单，偏离基线时阻断或告警。


**评分维度**：
- 能列举方案（50%）
- 能说明版本管理挑战（30%）
- 有实际落地经验（20%）

---

**常见错误**：

- 把所有依赖一律 externals——每次加载子应用都要等一串全局脚本，加载链路长且任何子应用升级都被卡死。
- 认为共享了 React 就万事大吉，忽略 `react-dom`、scheduler 等必须成对同源，混用多实例会导致 hooks 报 "Invalid hook call"。
- MF shared 全设 `singleton: true`——版本稍有不兼容就只剩一个实例，运行时行为难以预测且报警被忽略。
- 公共依赖升级没有迁移窗口：基座今天升 React 19，明天所有子应用集体故障。


**口头回答版**：
> 方案： 1. 主应用加载公共库，子应用 externals 配置。 2. CDN 加载公共依赖，利用浏览器缓存。 3. Module Federation shared 自动共享。 4. 每个子应用各自打包：简单但体积大。

---

<a id="FB-26-CO-A-018"></a>
### FB-26-CO-A-018：微前端刷新页面 404 是什么原因？如何解决？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
微前端刷新页面 404 是什么原因？如何解决。

**参考答案**：

**原因分析**（按出现频率排序）：

1. **服务端没有 SPA fallback**：history 模式下 `/app-order/list` 这种 URL 在服务器上并不存在真实文件，刷新时请求直达服务器返回 404。这是最常见原因。
2. **基座与子应用路由层级未对齐**：子应用没配 `base/basename`，或基座 `activeRule` 与子应用 base 不一致，刷新后基座没有激活对应子应用，落到基座的 404 页。
3. **子应用资源路径错误**：`publicPath` 配置不当，刷新后子应用的 JS/CSS 从基座域名下加载导致 404（表现为白屏而非页面 404）。

**解决方案**：

1. **服务端通配 fallback**：把所有前端路由请求回退到基座 index.html。Nginx 示例：

```nginx
location / {
  try_files $uri $uri/ /index.html;
}
# 子应用静态资源路径除外，正常命中真实文件
location /subapps/ {
  try_files $uri $uri/ =404;
}
```

2. **路由前缀约定与对齐**：基座 `activeRule: '/app-order'`，子应用路由 `createWebHistory('/app-order')`（或 React Router 的 `basename`），两者必须一致。
3. **子应用独立运行时单独配 fallback**：子应用 dev server 和独立部署环境也要有自己的 history fallback，保证 standalone 模式刷新不 404。
4. **publicPath 修正**：构建时指向真实部署地址，qiankun 场景用 `__INJECTED_PUBLIC_PATH_BY_QIANKUN__` 运行时注入。
5. 若不想动服务端，可整体退回 hash 模式，代价是 URL 不美观且不利于 SEO。


**评分维度**：
- 能定位原因（50%）
- 能给出解决方案（40%）
- 强调服务端配置（10%）

---

**常见错误**：

- 只在前端找原因，想不到这是服务端路由问题——history 模式的 URL 需要服务器配合 fallback，纯前端无法根治。
- fallback 写成 `try_files $uri /index.html` 把静态资源请求也回退成 HTML，JS 以 `text/html` 返回报 MIME 错误。
- 子应用 base 配成 `/` 或漏配，本地点击正常、一刷新就被基座当成未匹配路由。
- 给基座 index.html 配了长缓存，发版后用户刷新仍拿到旧 HTML，加载不到新版子应用清单。


**口头回答版**：
> 原因： - 子应用路由使用 browser history，刷新时服务端没有对应路由。 - 主应用和子应用路由层级没有对齐。 - Nginx/网关没有配置 fallback。 解决： - 服务端配置通配路由，返回主应用 HTML。

---

<a id="FB-26-SS-P-001"></a>
### FB-26-SS-P-001：你会如何评估一个项目是否需要引入微前端？

**题型**：软技能题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
你会如何评估一个项目是否需要引入微前端。

**参考答案**：

评估的核心是算账：**独立部署与团队自治的收益，是否大于集成复杂度与治理成本**。我会从六个维度收集证据，而不是凭感觉：

1. **组织维度（一票否决项）**
   - 是否有 ≥2 个独立团队在同一代码库上开发？是否有清晰的业务域边界和 owner？
   - 康威定律：单一团队维护的系统做微前端，只会得到分布式的复杂度，得不到自治的收益。

2. **发布耦合度（可量化）**
   - 当前发布频率、发布窗口排队时长、因他方改动被迫回归/延期发布的次数。
   - 如果各业务线本来就能接受统一发布，微前端价值减半。

3. **工程瓶颈（可量化）**
   - 构建时长、热更新时长、CI 排队时长是否已显著影响交付（如全量构建 >30 分钟）。

4. **技术栈诉求**
   - 是否存在必须渐进迁移的老系统，或新业务必须用不同框架的硬需求。
   - 单纯"想试试新框架"不构成理由。

5. **业务耦合度**
   - 子应用之间需要共享多少状态与流程？如果是一个流程高度连贯的应用（如编辑器、复杂表单流），拆开后跨应用通信成本会吃掉收益。

6. **基础设施就绪度**
   - 是否具备：独立 CI/CD、配置中心/注册表、跨应用监控、设计系统。缺这些，微前端落地就是手工杂技。

反例清单（不该引入的信号）：团队 <10 人、单仓库构建 <10 分钟、发布节奏本来统一、为了技术简历、没有专人治理。

结论表达建议：先给判断框架，再给量化证据，最后给一个"先试点一个业务域，度量一个季度再推广"的渐进建议——这比直接回答"要/不要"更能体现架构思维。


**评分维度**：
- 评估维度全面（50%）
- 强调按需引入（30%）
- 有反例意识（20%）

---

**常见错误**：

- 把"代码量大"当唯一理由——代码量大但团队单一、发布顺畅的巨石应用，拆微前端是负收益。
- 忽视组织前提：团队边界没划清就先拆应用，结果拆出来的边界全是错的，跨应用调用比改 monolith 还疼。
- 只算收益不算成本：沙箱、样式隔离、公共依赖、监控、注册中心这些配套建设的人力投入完全不提。
- 给出"大厂都在用所以我们也用"的从众论证，没有任何基于本项目数据的判断。


**口头回答版**：
> 评估维度： 1. 项目规模：是否足够大，需要多团队维护。 2. 发布频率：各业务域是否独立发布。 3. 技术栈：是否需要渐进式迁移或支持异构。 4. 团队结构：是否有清晰的业务边界和 ownership。

---

<a id="FB-26-CO-P-001"></a>
### FB-26-CO-P-001：微前端有哪些常见陷阱？如何避免？

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
微前端有哪些常见陷阱？如何避免。

**参考答案**：

常见陷阱及规避：

1. **分布式单体（最致命）**
   - 表现：应用拆了，但子应用之间直接 import、共享可变状态、接口紧耦合，改一个要发三个。
   - 规避：子应用边界按业务域划，跨应用只通过契约（事件、props、HTTP API）交互；架构评审定期查跨域依赖。

2. **复杂度被低估**
   - 表现：本地调试要起三四个服务；一个问题要查基座、注册表、子应用三层；新人两周上不了手。
   - 规避：子应用必须能 standalone 运行；统一 CLI 脚手架；排障手册和链路追踪先行。

3. **性能退化**
   - 表现：每个子应用各打一份 React/组件库，首屏加载 N 个框架实例；切换子应用白屏。
   - 规避：公共依赖共享（externals/MF shared）、预加载、keep-alive，并设性能预算卡 CI。

4. **隔离不彻底**
   - 表现：样式互相覆盖、全局变量污染、A 卸载后 B 开始报错。
   - 规避：JS 沙箱 + 样式隔离方案选型前置，子应用卸载清理（定时器、监听、DOM）列入 Definition of Done。

5. **通信失控**
   - 表现：事件满天飞，没人知道谁在发谁在听，重构不敢动。
   - 规避：事件协议文档化、带命名空间、有契约测试；优先 props/全局状态等显式通道。

6. **体验割裂**
   - 表现：各子应用各用自己的组件库和交互习惯，像逛了五个网站。
   - 规避：统一设计系统和组件库，基座统一布局、导航、反馈（loading/空态/错误页）。

7. **治理缺位**
   - 表现：上线后没人管版本，公共依赖漂移、废弃子应用没人下线。
   - 规避：注册表 + 版本基线 + 定期复盘，治理责任落到具体角色。

一句话总结：微前端的坑 80% 不在"怎么拆"，而在"拆完之后怎么管"。


**评分维度**：
- 能列举至少 4 个陷阱（40%）
- 能给出避免措施（40%）
- 有实际经验（20%）

---

**常见错误**：

- 只列举技术陷阱（样式、沙箱），漏掉分布式单体和治理缺位这两个组织级陷阱——而后者才是项目失败的主因。
- 把"用了 qiankun"当成已经解决隔离问题，不验证多实例、动态样式、第三方脚本这些边界场景。
- 对每个陷阱只给名词不给规避动作，说明没踩过坑，只是背过概念。


**口头回答版**：
> 陷阱： 1. 复杂度低估：调试、部署、版本管理更复杂。 2. 性能退化：重复加载资源、首屏变慢。 3. 样式/JS 污染：隔离不彻底。 4. 通信耦合：子应用直接互相调用。

---

<a id="FB-26-PE-P-001"></a>
### FB-26-PE-P-001：请描述 qiankun 的加载和生命周期流程。

**题型**：性能优化题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
请描述 qiankun 的加载和生命周期流程。。

**参考答案**：

qiankun 基于 single-spa 的调度，完整流程分注册、加载、执行、卸载四段：

**1. 注册阶段（基座启动时）**

```js
registerMicroApps([
  { name: 'order', entry: '//order.example.com', container: '#subapp', activeRule: '/order' },
]);
start({ prefetch: true, sandbox: { experimentalStyleIsolation: true } });
```

`registerMicroApps` 只登记配置；`start` 启动路由监听（劫持 pushState/replaceState，监听 popstate/hashchange）。

**2. 触发与加载阶段（路由命中时）**

- 路由变化触发 reroute，用 `activeRule(location)` 匹配出应激活的子应用；
- 通过 **HTML entry** fetch 子应用入口 HTML（这是 qiankun 与 single-spa 的关键差异，single-spa 只认 JS entry）；
- 用 import-html-entry 解析 HTML，抽出 JS 脚本和 CSS；CSS 按配置做样式隔离处理（Shadow DOM 或加属性选择器前缀）；
- 若开启 prefetch，则在浏览器空闲时提前缓存其他子应用资源，命中时直接取缓存。

**3. 执行与挂载阶段**

- 创建 JS 沙箱（默认 ProxySandbox，不支持 Proxy 时降级 SnapshotSandbox）；
- 在沙箱中执行子应用 JS，拿到其导出的生命周期函数；
- 依次调用 `bootstrap`（仅首次）→ `mount(props)`，props 里带 container、基座下发的数据和通信方法；
- 子应用在 mount 里把自己的框架实例挂到 `props.container` 内。

**4. 切换与卸载阶段**

- 路由离开 `activeRule` 时调用 `unmount(props)`，子应用销毁框架实例；
- qiankun 移除子应用 DOM 与样式表，清理沙箱记录的全局副作用（定时器、事件监听 patch），恢复环境；
- 再次进入时重新执行 mount（bootstrap 不再执行）。

记忆要点：HTML entry 加载 → 沙箱执行 → 生命周期三函数；prefetch 管"提前拿"，沙箱管"不污染"，unmount 管"清干净"。


**评分维度**：
- 流程完整（50%）
- 能说明 HTML Entry 和沙箱（30%）
- 能说明生命周期函数作用（20%）

---

**常见错误**：

- 认为 qiankun 是通过 `<script src>` 直接加载子应用 bundle——实际是 fetch HTML 解析后在沙箱内 eval 执行，这才使得沙箱代理成为可能。
- 说不清 bootstrap 和 mount 的区别：bootstrap 只在首次加载执行一次，mount 每次激活都执行。
- 漏掉卸载阶段的副作用清理，以为移除 DOM 就完事——定时器和全局监听不清会造成内存泄漏和幽灵逻辑。
- 把 prefetch 理解成"提前执行"——预加载只下载缓存资源，不执行代码，执行仍发生在激活时。


**口头回答版**：
> 流程： 1. 主应用注册子应用，配置 entry、container、activeRule。 2. 当路由匹配 activeRule 时，qiankun 通过 HTML Entry 加载子应用入口。 3. 解析子应用资源（JS/CSS）。 4. 调用子应用的 bootstrap 生命周期。

---

<a id="FB-26-CP-P-024"></a>
### FB-26-CP-P-024：Module Federation 中，host 和 remote 有什么区别？shared 配置有什么用？

**题型**：综合开放题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
Module Federation 中，host 和 remote 有什么区别？shared 配置有什么用。

**参考答案**：

**host 与 remote 的区别**：

- **remote**：通过 `ModuleFederationPlugin` 的 `exposes` 暴露模块（组件、工具函数、页面）的一方，构建产物中生成 `remoteEntry.js` 作为清单。
- **host**：通过 `remotes` 声明引用远程模块的一方，运行时用 `import('app1/Button')` 动态加载 remote 暴露的模块。
- 角色是相对的：**一个应用可以同时是 host 和 remote**（互相消费对方的模块），也可以多个 host 消费同一个 remote。

```js
// remote 侧
new ModuleFederationPlugin({
  name: 'order',
  filename: 'remoteEntry.js',
  exposes: { './OrderList': './src/pages/OrderList' },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
});

// host 侧
new ModuleFederationPlugin({
  name: 'shell',
  remotes: { order: 'order@https://order.example.com/remoteEntry.js' },
  shared: { react: { singleton: true }, 'react-dom': { singleton: true } },
});
```

**shared 的作用**：

1. **去重**：所有联邦应用启动时把自己的共享依赖注册到全局 shared scope；加载远程模块时，若 scope 中已有满足版本范围的实例则复用，避免一个页面加载三份 React。
2. **版本协商**：`requiredVersion` 声明可接受的 semver 范围；不满足时加载自己的副本（多版本并存）而不是直接报错。
3. **单例控制**：`singleton: true` 保证整个运行时只有一个实例——React、react-dom、状态库这类有内部全局状态的依赖必须单例，否则 hooks 直接报错。
4. **加载时机**：`eager: true` 把共享依赖打进首包同步加载（适合基座运行时必需项），默认异步按需。

一句话：host/remote 描述"谁消费谁暴露"，shared 描述"哪些依赖只该存在一份以及如何协商版本"。



**评分维度**：
- host/remote 概念清晰（40%）
- 能说明 shared 作用（40%）
- 能说明版本协调（20%）

---

**常见错误**：

- 以为 host/remote 在架构上是固定的主从关系——同一应用可同时暴露和消费，remote 的 remoteEntry 也可以被任意多方引用。
- shared 里只写包名不管版本——没有 `requiredVersion` 时版本协商退化，容易出现"看起来共享了、实际各跑各的副本"。
- 给所有依赖都设 `singleton: true`——版本稍有不兼容就报警且强制单实例，反而制造运行时异常；singleton 只该用于 React 这类硬性单例依赖。
- 把 `eager: true` 当优化手段乱用——eager 会把依赖打进 entry chunk，失去按需加载和共享去重的意义。


**口头回答版**：
> - host：消费远程模块的应用。 - remote：暴露模块供其他应用消费的应用。 - 一个应用可以同时是 host 和 remote。 shared：声明需要共享的依赖，避免重复加载，保证单例（如 React），并处理版本兼容。

---

<a id="FB-26-SS-P-002"></a>
### FB-26-SS-P-002：微前端项目中如何做错误隔离和降级？

**题型**：软技能题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
微前端项目中如何做错误隔离和降级。

**参考答案**：

错误隔离与降级按"三层防线"设计：

**第一层：子应用内部自保**

- 子应用自己的 React Error Boundary / Vue `errorCaptured`，业务组件崩溃只影响局部；
- 子应用 mount/unmount 必须对称：定时器、事件监听、WebSocket 在 unmount 时清理，避免卸载后残留逻辑继续报错。

**第二层：基座兜底**

- 加载失败兜底：qiankun 注册时的 `lifeCycles` 或 `loadMicroApp` 返回的 promise 可以捕获加载异常：

```js
registerMicroApps(apps, {
  beforeLoad: (app) => console.log('loading', app.name),
  afterMount: (app) => reportMountSuccess(app.name),
  error: (err, app) => {
    reportLoadFail(app.name, err);
    renderFallback(app.name); // 在容器里渲染兜底 UI + 重试按钮
  },
});
```

- 运行时兜底：基座监听 `error` / `unhandledrejection`，按当前激活子应用打标签上报；
- 渲染容器隔离：每个子应用独立容器节点，单个子应用白屏不拖垮基座布局与其他子应用。

**第三层：治理与自动降级**

- 监控按子应用维度统计加载成功率、JS 错误率、白屏率；
- 错误率超阈值自动降级：切回上一个稳定版本（注册表改入口版本即可，无需重新构建）、或暂时隐藏该子应用入口；
- 提供"手动刷新单个子应用"能力，避免用户整页刷新丢失其他子应用的上下文。

关键认知：微前端的隔离价值只有在"兜底机制存在"时才成立——没有降级方案的隔离只是把故障局限在原地，用户看到的仍然是一块白屏。


**评分维度**：
- 能列举降级手段（50%）
- 有监控意识（30%）
- 能给出代码示例（20%）

---

**常见错误**：

- 只在基座监听全局 error，不带子应用标识——报错全混在一锅里，无法判断是哪个子应用、哪个版本出的问题。
- 子应用加载失败时基座整页白屏或无限 loading，没有容器级兜底 UI 和重试入口。
- 认为错误边界一层就够：子应用内部没有 Error Boundary，一个组件崩溃直接卸载整个子应用树。
- 降级方案只有"回滚"，没有"切换旧版本入口"这种秒级手段——微前端架构下回滚不该需要重新构建。


**口头回答版**：
> 策略： 1. 子应用加载失败时显示兜底 UI。 2. 主应用设置错误边界（Error Boundary）。 3. 子应用内部也有自己的错误边界。 4. 监控子应用加载时间、错误率、JS 异常。

---

<a id="FB-26-CO-P-002"></a>
### FB-26-CO-P-002：微前端中如何保证用户体验一致性？

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
微前端中如何保证用户体验一致性。

**参考答案**：

体验一致性是微前端最容易被忽视的隐性成本，需要从**视觉、交互、反馈、流程**四层治理：

1. **统一设计系统与组件库**
   - 所有子应用使用同一套 Design Token（色板、字号、间距、圆角）和同一套组件库；
   - Token 以 CSS 变量形式由基座注入或作为公共包下发，子应用只允许消费不允许覆写；
   - 组件库版本纳入依赖基线管理，避免三个子应用渲染出三种 antd 主题。

2. **统一框架层体验（基座负责）**
   - 布局、导航、页头、面包屑、登录态展示由基座统一渲染，子应用只产出内容区；
   - 子应用切换时的 loading 骨架屏、过渡动效由基座统一实现，避免每个团队各做一套。

3. **统一反馈规范**
   - 全局 Toast/Message/Modal 由基座或公共 SDK 提供，子应用调用统一 API，不自造弹窗；
   - 空状态、错误页、403/404、网络异常的文案与插画全平台一套；
   - 表单校验提示、确认弹窗、危险操作二次确认等交互模式写成规范。

4. **统一流程与度量**
   - 设计走查纳入发版流程：新页面上线前过一致性 checklist；
   - 建立体验度量：子应用切换耗时、加载反馈出现率等，纳入子应用质量分；
   - 设计系统有明确 owner，组件库变更走 RFC 并同步所有团队。

反模式：把一致性寄托在"大家自觉"——没有基座统一框架层和公共 SDK，十个团队必然做出十种体验；也要避免另一个极端，把所有 UI 都收进基座，让基座变成业务开发瓶颈。


**评分维度**：
- 设计系统意识（40%）
- 能列举具体一致化手段（40%）
- 强调规范和审查（20%）

---

**常见错误**：

- 只靠"统一组件库 npm 包"约束体验——包可以被忽略、可以装多版本，没有基座层的 token 注入和走查机制就会形同虚设。
- 每个子应用自己实现 loading 和错误页，切换应用时骨架屏样式、留白、跳转感知全部不一致。
- 把主题一致性理解成"颜色差不多"，忽视组件版本差异：两个子应用打包不同 major 版本的组件库，交互行为（如日期组件 API）直接不同。
- 为求一致让基座包揽所有 UI 渲染，基座变成新的巨石，子应用失去独立交付的意义。


**口头回答版**：
> 方法： 1. 统一设计系统（Design System）和组件库。 2. 统一布局、导航、主题、字体、颜色。 3. 统一错误提示、空状态、加载状态。 4. 统一交互规范（如表单校验、弹窗行为）。

---

<a id="FB-26-SD-P-020"></a>
### FB-26-SD-P-020：如果微前端子应用需要共享状态，你会如何设计？

**题型**：系统设计题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
如果微前端子应用需要共享状态，你会如何设计。

**参考答案**：

设计原则：**最小共享、单一来源、显式协议**。共享状态越多，微前端越退化成分布式单体。

**状态分层（先判断该不该共享）**：

1. **基座全局状态（允许共享）**：用户身份、权限、主题、语言、全局配置——真正的平台级上下文。
2. **跨应用业务状态（谨慎共享）**：购物车数量、待办角标等少量需要互知的派生状态。
3. **子应用内部状态（禁止共享）**：表单、列表、弹窗、路由状态——绝不外露。

**推荐方案**：

- 全局状态由基座持有，通过 props 只读下发 + action 申请修改：

```js
// 基座
import { initGlobalState } from 'qiankun';
const actions = initGlobalState({ user: null, theme: 'light', locale: 'zh-CN' });
// 注册时把 actions 传进每个子应用 props
```

```js
// 子应用
export function mount(props) {
  props.onGlobalStateChange((state, prev) => {
    if (state.theme !== prev.theme) applyTheme(state.theme);
  });
  // 修改只能调 action，不能直接写
  props.setGlobalState({ theme: 'dark' });
}
```

- 跨应用业务状态优先用**事件协议**而不是共享 Store：`order:created`、`cart:updated` 这类带命名空间、文档化载荷的事件，由基座事件总线转发；接收方自己维护自己的副本。
- 协议要版本化：载荷结构变更走兼容策略（新增字段不删旧字段），并有契约测试。

**技术栈异构时**：共享数据只用可序列化的纯 JSON，不共享任何框架对象（React context、Vue ref 都无法跨框架传递）。

**反模式**：单一全局 Store 全应用读写、子应用互相 import 对方 store、通过 window 挂可变对象——这些都会让状态变更无法追踪，一个字段改动引发全平台回归。




**评分维度**：
- 最小共享意识（30%）
- 主应用统一全局状态（40%）
- 能说明通信协议（30%）

---

**常见错误**：

- 建一个巨型全局 Store 把所有状态都塞进去，每个子应用都能读写任何字段——变更来源不可追踪，等于把耦合从代码层搬到运行时。
- 子应用直接修改基座下发的状态对象而不是走 action——基座与其他订阅方感知不到变更，UI 与数据漂移。
- 跨框架共享时传递框架特定对象（把 React 的 setState 或 Vue 的 reactive 对象传给另一个子应用），序列化失败或行为诡异。
- 事件载荷随意增删字段没有版本管理，消费的子应用在发版间隙读到新结构直接报错。


**口头回答版**：
> 设计原则：最小化共享、状态下沉到主应用、通过明确协议通信。 方案： 1. 用户信息、权限、主题等全局状态由主应用维护，通过 props 或全局状态下发。 2. 业务状态尽量由各子应用自己管理。 3. 需要跨应用共享的业务状态通过事件总线或共享 Store（有限使用）。

---

<a id="FB-26-SD-R-026"></a>
### FB-26-SD-R-026：设计一个支持 10 个团队同时开发的微前端平台，你会做哪些关键决策？

**题型**：系统设计题
**难度**：🔴 架构
**岗位层级**：架构 / 专家
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
设计一个支持 10 个团队同时开发的微前端平台，你会做哪些关键决策。

**参考答案**：

支撑 10 个团队的关键不是框架，而是**让 10 个团队互不阻塞**的工程体系。关键决策按优先级：

1. **子应用划分与归属**
   - 按业务域（Bounded Context）而非技术层划分，每个子应用有唯一 owner 团队；
   - 产出《应用地图》：每个子应用的边界、对外契约、依赖方一目了然。

2. **框架与集成方案选型**
   - 应用级调度选 qiankun/micro-app（异构容忍度高）；组件级共享用 Module Federation；
   - 明确"基座只做调度与公共能力"的宪法，基座代码评审从严，防止长成新巨石。

3. **依赖与版本治理**
   - 组织级依赖基线（框架版本、组件库、监控 SDK）；CI 扫描各子应用依赖，偏离基线告警或阻断；
   - 公共组件库/工具包有 owner 团队，变更走 RFC + 语义化版本。

4. **交付体系**
   - 每个子应用独立流水线：构建 → 测试 → 产物带版本号上传 → 注册表更新；
   - 灰度与回滚通过注册表切版本实现，秒级生效，无需重新构建；
   - 基座变更对所有子应用做契约测试后才能发。

5. **质量与可观测**
   - 统一埋点、错误监控、性能指标（按子应用维度），trace_id 全链路透传；
   - 子应用质量分：错误率、加载性能、体验一致性，低于阈值触发整改。

6. **体验一致性**
   - 统一设计系统 + 基座统一框架层（导航、反馈、异常页），组件库单一来源。

7. **协作机制**
   - ADR 记录架构决策；跨应用契约（事件、props、API）有注册中心和契约测试；
   - 每月架构例会评审跨域依赖，防止退化成分布式单体。

8. **开发者体验**
   - 脚手架一键创建子应用；子应用可 standalone 开发调试；本地一键拉起"基座 + 指定子应用"。

取舍说明：10 个团队意味着规范必须自动化（lint、CI 门禁、契约测试），靠文档和自觉的治理在这个规模下必然失效。



**评分维度**：
- 决策维度全面（50%）
- 有组织协作意识（30%）
- 能说明优先级（20%）

---

**常见错误**：

- 决策清单里只有技术选型（"用 qiankun"），没有注册表、灰度回滚、契约测试这些让 10 个团队不互相阻塞的机制。
- 按技术层拆子应用（"列表页应用""表单应用"），业务流跨多个子应用，协作成本爆炸。
- 基座承载公共业务逻辑（如统一审批流），10 个团队的改动都要排队改基座，基座成为最大瓶颈。
- 治理靠"群里通知"：公共依赖升级、契约变更没有 RFC 和自动化检查，故障靠人肉发现。


**口头回答版**：
> 关键决策： 1. 框架选型：qiankun 或自研基座，视团队能力而定。 2. 子应用划分：按业务域划分，明确边界和 ownership。 3. 技术栈策略：允许有限差异，但核心框架版本统一。 4. 公共依赖管理：主应用注入 + 共享组件库 + 工具包。

---

<a id="FB-26-SC-R-001"></a>
### FB-26-SC-R-001：微前端和 Monorepo 各适合什么场景？可以同时使用吗？

**题型**：场景设计题
**难度**：🔴 架构
**岗位层级**：架构 / 专家
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
微前端和 Monorepo 各适合什么场景？可以同时使用吗。

**参考答案**：

两者是**正交概念**，回答这个问题的关键是先拆掉"二选一"的预设：

- **Monorepo 是代码组织方式**：多个包/应用放在一个仓库，用 workspace 管理依赖，解决代码共享、统一规范、原子化变更的问题。
- **微前端是运行时集成方式**：多个独立构建部署的应用在浏览器端组合，解决独立交付、团队自治、技术栈解耦的问题。

**各自适合的场景**：

| 场景 | 选择 |
|------|------|
| 同一团队维护多个相关包，需要频繁跨包改动 | Monorepo |
| 多团队独立交付、独立发布节奏 | 微前端 |
| 技术栈异构或需渐进迁移老系统 | 微前端 |
| 强共享（组件库、工具函数高频变更） | Monorepo（或配合 MF） |

**完全可以组合**，两种常见组合模式：

1. **Monorepo + 微前端**：pnpm workspace 管理基座、子应用、公共包；子应用各自构建出独立产物、独立部署（CI 按 package 粒度发布）。获得共享便利 + 交付独立。
   - 注意：子应用之间禁止直接 import 内部源码，共享必须走发布成包的公共层，否则 Monorepo 会把微前端的边界重新焊死。
2. **Monorepo + Module Federation**：同仓内各应用互为 remote，共享组件通过 exposes 分发，构建即联调。

反模式：把"微前端 = 多仓库"、"Monorepo = 巨石"当教条——多仓库的微前端如果公共包管理混乱照样失败；Monorepo 如果构建发布不分层，也只是个更大的巨石。



**评分维度**：
- 能区分两者（40%）
- 能说明适用场景（30%）
- 能说明组合使用方式（30%）

---

**常见错误**：

- 把两者当成互斥的架构路线来辩论——一个是代码组织、一个是运行时集成，维度不同可以叠加。
- 在 Monorepo 里让子应用互相 import 源码图方便，构建时是快了，运行时边界和独立部署能力全丢了。
- 认为用了 Monorepo 就必须统一构建统一发布——workspace 完全可以按包独立构建、独立部署。
- 忽视 Monorepo 规模化成本：不引入 Turborepo/Nx 这类 affected 构建缓存，仓库大了以后每次 CI 全量跑，反而拖慢所有团队。


**口头回答版**：
> - 微前端：适合需要独立部署、技术栈异构、多团队自治的大型系统。 - Monorepo：适合同一团队管理多个相关包/应用，便于代码共享和统一构建。 例如：用 Monorepo 管理主应用和多个子应用的代码，各子应用仍然独立构建和部署。 Monorepo 解决代码组织问题，微前端解决运行时集成问题。

---

<a id="FB-26-CO-R-001"></a>
### FB-26-CO-R-001：你如何看待 iframe 作为微前端方案？

**题型**：概念题
**难度**：🔴 架构
**岗位层级**：架构 / 专家
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
你如何看待 iframe 作为微前端方案。

**参考答案**：

对 iframe 的成熟态度是：**承认它是隔离最强的微前端方案，同时清楚它的体验税**。

**优势**：

- 隔离是浏览器内核级的：独立 window/document/事件循环，JS、CSS、DOM、甚至原型链完全隔离，安全性也最高（可配合 sandbox 属性、CSP）；
- 技术栈零要求，接入成本最低，老系统、第三方系统无需改造；
- 崩溃隔离：iframe 内代码卡死/崩溃不影响宿主。

**劣势（体验税）**：

- **路由不同步**：iframe 内跳转不进浏览器历史，刷新/前进后退/分享链接都丢失子页面状态；
- **弹窗与遮罩受限**：模态框只能在 iframe 矩形内居中，无法覆盖全屏；
- **通信成本高**：跨 document 只能 postMessage，异步、序列化、无类型，协议设计不当就成了字符串糊墙；
- **性能与体验**：独立文档意味着资源不共享（各加载一份框架）、滚动条嵌套、尺寸自适应麻烦、移动端键盘弹起行为差；
- **SEO 与可访问性**差。

**适用场景**：

- 集成不可信的第三方内容（安全隔离是硬需求）；
- 快速嵌入完全异构、无改造可能的老系统；
- 强隔离要求高于体验要求的内部工具。

**现代演进**：wujie 用"iframe 承载 JS + WebComponent 承载 DOM"保留隔离同时改善体验；说明社区共识不是抛弃 iframe，而是工程化地补它的短板。

结论：iframe 不是"过时方案"，是特定约束下的最优解；把它和 qiankun/MF 放在同一张选型表里按隔离需求、体验要求、改造成本三轴评估即可。


**评分维度**：
- 优缺点分析全面（50%）
- 有适用场景判断（30%）
- 不盲目否定 iframe（20%）

---

**常见错误**：

- 一句"iframe 太老了"全盘否定，说不出任何适用场景——对不可信第三方内容，iframe 的沙箱属性 + CSP 仍是最强防线。
- 只看到隔离强就选 iframe，没评估路由同步和弹窗遮罩这两个体验硬伤，上线后被"刷新丢状态""弹窗被裁剪"追着修。
- 用 postMessage 通信时不设计协议（无类型、无版本、无错误处理），消息格式随意改，宿主与子页面互相击穿。
- 忽略资源重复成本：每个 iframe 独立加载 React/组件库，嵌三四个 iframe 首屏直接翻倍。


**口头回答版**：
> 优点： - 最强的 JS/CSS 隔离。 - 技术栈完全无关。 缺点： - 通信成本高（postMessage）。 - 路由、弹窗、全屏等体验受限。

---

<a id="FB-26-PE-R-030"></a>
### FB-26-PE-R-030：微前端上线后，如何进行性能优化？

**题型**：性能优化题
**难度**：🔴 架构
**岗位层级**：架构 / 专家
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
微前端上线后，如何进行性能优化。

**参考答案**：

上线后的性能优化是"度量 → 定位 → 治理 → 防回归"的闭环，而不是一次性动作。

**第一步：建立度量基线**

- 按子应用维度采集：加载耗时（entry → mount 完成）、首屏 LCP/FCP、切换耗时、资源体积、错误率；
- 按版本对比，任何指标退化能定位到具体子应用的具体版本。

**第二步：分层优化手段**

1. **加载链路**
   - 子应用按需加载（只加载当前激活的），`prefetch` 在空闲时缓存高概率访问的子应用资源；
   - 公共依赖共享（externals/import map/MF shared）消除重复的 React/组件库实例——这通常是最大的单项收益；
   - 资源上 CDN + Brotli，入口 HTML 短缓存、带 hash 静态资源长缓存。

2. **切换体验**
   - 高频互切的子应用做 keep-alive（保留实例与 DOM，切回秒开），注意内存预算；
   - 骨架屏/过渡动画把"白屏"变成"加载中"，感知收益大于真实耗时优化。

3. **子应用内部**
   - 路由级 code split、组件库按需引入、图片懒加载——与常规 SPA 优化一致，但要作为各团队的强制项而非建议项。

4. **基座瘦身**
   - 基座只做调度与公共能力，首屏只加载框架层；业务代码一律下沉子应用。

**第三步：治理防回归**

- 性能预算写进 CI：子应用 entry 体积、首屏 JS 总量超预算即阻断或需审批；
- 性能看板按子应用展示趋势，回归有 owner 跟进；
- 大促/重大版本前做全链路压测与预加载策略演练。

优先级经验：先查公共依赖重复（收益最大、最常见），再查加载策略，最后抠子应用内部细节。


**评分维度**：
- 优化手段全面（50%）
- 能区分主应用和子应用优化（30%）
- 有监控闭环意识（20%）

---

**常见错误**：

- 优化没有度量先行：凭感觉改，改完全局指标没动，因为瓶颈在另一个子应用的重复依赖上。
- `prefetch: 'all'` 一把梭——首屏带宽被所有子应用资源挤占，当前子应用反而更慢；预加载必须分优先级、看网络状况。
- keep-alive 不设上限：所有访问过的子应用全部常驻内存，长会话下内存膨胀、后台子应用的定时任务还在跑。
- 只优化首屏不管切换——微前端用户的主要操作路径恰恰是子应用间跳转，切换白屏是最被低估的体验杀手。


**口头回答版**：
> 优化方向： 1. 预加载：qiankun 的 prefetch 或手动预加载下一子应用资源。 2. 公共依赖共享：避免重复加载 React/Vue 等。 3. 懒加载：子应用内部按路由/组件懒加载。 4. 资源压缩和 CDN：静态资源上 CDN，开启 gzip/brotli。

---

<a id="FB-26-CO-R-002"></a>
### FB-26-CO-R-002：在微前端架构中，主应用应该承担哪些职责？子应用应该承担哪些职责？

**题型**：概念题
**难度**：🔴 架构
**岗位层级**：架构 / 专家
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
在微前端架构中，主应用应该承担哪些职责？子应用应该承担哪些职责。

**参考答案**：

**基座（主应用）职责——"平台与秩序"**：

1. **调度**：子应用注册、路由匹配、生命周期编排（加载/挂载/卸载）；
2. **框架层 UI**：整体布局、导航菜单、页头、面包屑——用户感知到的"这是一个系统"的部分；
3. **全局上下文**：登录态、权限、主题、语言、租户信息的获取与下发；
4. **隔离环境**：JS 沙箱、样式隔离策略的启用与管理；
5. **公共能力**：公共依赖加载、埋点/监控 SDK 单例、全局反馈（Toast/Modal）、错误兜底与降级；
6. **治理执行**：注册表、版本与灰度控制、契约检查。

**子应用职责——"业务与自律"**：

1. **业务闭环**：自己业务域的页面、逻辑、数据请求；
2. **标准接入**：导出 bootstrap/mount/unmount 生命周期，挂到基座给的容器，不越界操作基座 DOM；
3. **自我清理**：unmount 时释放定时器、监听、连接，不污染全局；
4. **独立可运行**：standalone 模式可开发调试，不强依赖基座才能启动；
5. **遵守契约**：通信走约定协议（props/事件/全局状态 action），不直接调用其他子应用，不改公共依赖约定。

**边界判断原则**：

- "换个业务团队要不要改这坨代码？"——要改的就是子应用职责，不该放基座；
- "少了它整个平台还成立吗？"——不成立的就是基座职责，不该放子应用；
- 基座发版频率应该显著低于子应用，如果基座每周都在为业务发版，说明职责划错了。


**评分维度**：
- 主应用职责清晰（40%）
- 子应用职责清晰（40%）
- 能说明边界（20%）

---

**常见错误**：

- 把业务逻辑（如统一审批弹窗、跨域报表）塞进基座图方便——基座膨胀成新巨石，且所有子应用被迫同步发版。
- 子应用直接往 `document.body` 挂弹窗、往 window 写变量——越过沙箱边界，卸载后残留。
- 子应用不能独立运行，开发调试必须起基座全套——团队自治名存实亡，联调成本翻倍。
- 登录态在每个子应用里各自请求各自存——退出登录时状态不一致，有的应用已退出有的还能操作。


**口头回答版**：
> 主应用职责： - 统一入口和布局。 - 路由注册和分发。 - 全局状态管理（用户、权限、主题）。 - 子应用生命周期管理。

---

<a id="FB-26-SC-R-002"></a>
### FB-26-SC-R-002：如果未来浏览器原生支持更强大的应用隔离机制，微前端框架会消失吗？

**题型**：场景设计题
**难度**：🔴 架构
**岗位层级**：架构 / 专家
**面试知识域**：26 微前端
**标签**：微前端、前端工程化、qiankun、架构设计、Module Federation
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
如果未来浏览器原生支持更强大的应用隔离机制，微前端框架会消失吗。

**参考答案**：

不会消失，但**底层会被标准化吸收，框架向"平台与治理"上移**。判断依据是拆解微前端框架的价值构成：

**会被原生能力吸收的部分**：

- 隔离：Shadow DOM、更完善的 iframe 能力、甚至未来的原生应用级隔离 API，会让"手写 Proxy 沙箱"这类补丁失去存在必要；
- 模块共享：import map 标准化 + ES Module 原生加载，正在替代 SystemJS 时代的补丁；Module Federation 的理念也在向标准化演进；
- 路由：Navigation API 落地后，history 劫持这种 hack 会退出历史舞台。

**原生能力永远无法替代的部分**：

1. **组织契约**：10 个团队怎么注册应用、谁负责哪个域、契约变更走什么流程——这是治理问题，浏览器不管；
2. **生命周期语义**：bootstrap/mount/unmount 不是 API 问题，是"独立交付物如何被组合"的协议约定；
3. **工程体系**：注册表、灰度发布、版本切换、契约测试、跨应用监控——这些是平台能力；
4. **通信与体验一致性**：设计系统下发、全局状态协议、统一反馈——仍然是上层约定。

历史类比：jQuery 的选择器和动画被原生 querySelector/CSS 吸收后消失了，但"组织大型应用"的需求催生了 React/Vue。同理，隔离标准化之后，微前端框架会更薄、更聚焦治理与平台层——就像 Kubernetes 没有因为容器运行时标准化而消失，反而因为底层稳定而更繁荣。

所以正确的预期是：qiankun 这类框架的沙箱模块会退役，但"微前端平台"作为组织工程能力的形态会长期存在。



**评分维度**：
- 不片面回答会或不会（30%）
- 能说明框架的多重价值（40%）
- 强调组织问题本质（30%）

---

> **领域编号**：A02 微前端  
> **最后更新**：2026-06-18

**常见错误**：

- 非黑即白地回答"会消失"或"永远不会变"——忽略了框架价值是可分层的，底层 hack 会被吸收、上层治理会留存。
- 把微前端框架的价值只理解成"沙箱隔离"，说不出生命周期协议、注册表、灰度、契约这些平台层价值。
- 认为浏览器 API 演进会自动解决组织协作问题——技术标准化从来不解决康威定律问题。


**口头回答版**：
> 不会完全消失，但形态会演变。 框架的价值不仅是隔离，还包括： - 应用注册与生命周期管理。 - 构建与部署集成。 原生隔离机制（如更完善的 Shadow DOM、iframe 改进、新的浏览器 API）会让底层实现更简单，但上层的组织协调、工程化、通信协议仍然需要框架或平台来规范。

<a id="FB-26-CO-B-009"></a>
### FB-26-CO-B-009：什么是微前端，它解决了什么问题

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、微服务、前端集成、独立部署
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释微前端的概念、产生背景以及它主要解决的大型前端应用痛点。

**参考答案**：

微前端是把一个大型前端应用拆成多个**独立开发、独立构建、独立部署、独立运行**的子应用，再由基座（或路由层）在浏览器端组合成完整产品的架构风格，相当于微服务思想在前端的落地。

它主要解决四个痛点：

1. **巨石应用维护难**：代码膨胀后构建慢、回归范围大、任何小改动都要整体发布；
2. **多团队协作冲突**：不同团队在同一仓库抢发布窗口、互相阻塞，拆分后各团队独立交付；
3. **技术栈锁定**：老系统升级框架要全量重写，微前端允许按业务域渐进替换；
4. **故障隔离**：一个子应用出问题不影响其他子应用和基座。

常见集成方式：iframe、JS 沙箱类框架（qiankun/single-spa）、Web Components、Module Federation。

适合的场景：多团队、多业务线、发布节奏要求独立的中大型系统（典型如中后台大盘）。不适合：小团队小项目——拆分带来的路由、隔离、通信、部署复杂度会超过收益。一句话记忆：**微前端解决的是组织和交付问题，不是性能问题**。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：微前端把前端应用拆分为可独立开发、部署、运行的子应用、解决巨石应用构建慢、发布耦合、技术栈锁定、团队边界不清 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把微前端说成"提升性能的方案"——拆分本身不提速，反而引入公共依赖重复加载等新成本。
- 把微前端等同于 iframe 嵌页面，不知道现代方案（qiankun、MF）是运行时应用级集成。
- 只背定义说不出适用边界：小团队单仓库项目硬拆微前端是典型过度设计。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 微前端把前端应用拆分为可独立开发、部署、运行的子应用；解决巨石应用构建慢、发布耦合、技术栈锁定、团队边界不清；常见集成方式；适合组织规模大、业务域清晰、团队自治的场景。同时要避免为了技术炫技强行拆分。

---

<a id="FB-26-CO-A-019"></a>
### FB-26-CO-A-019：微前端与 iframe 的区别与取舍

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、iframe、隔离、通信、体验
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较微前端方案与 iframe 在隔离性、通信、体验、SEO 等方面的差异。

**参考答案**：

iframe 本身就是一种微前端方案，所谓"微前端方案与 iframe 的区别"更准确的说法是**运行时集成方案（qiankun/MF 等）与 iframe 的区别**：

| 维度 | iframe | 运行时集成（qiankun/MF） |
|------|--------|--------------------------|
| 隔离性 | 最强：独立 window/document，JS/CSS/DOM 天然隔离 | 需沙箱模拟，存在逃逸面（原型链、定时器等） |
| 体验 | 差：弹窗只能在 iframe 内居中、滚动嵌套、尺寸自适应麻烦 | 接近单页应用，弹窗/遮罩/过渡自然 |
| 路由 | 不进入浏览器历史，刷新/分享/前进后退丢状态 | 与基座路由协同，URL 可分享可刷新 |
| 通信 | postMessage，异步、需序列化、协议要自建 | props/全局状态/事件，同步直接 |
| 资源共享 | 完全独立，各加载一份框架 | 可共享公共依赖，体积小 |
| 安全 | 最强：sandbox 属性 + CSP 可防不可信内容 | 沙箱是隔离手段不是安全边界 |
| SEO | 不友好 | 可配合 SSR/预渲染改善 |

**取舍建议**：

- 集成不可信第三方内容、完全无法改造的老系统 → iframe，安全与零改造成本压倒体验税；
- 自有业务的多团队中后台、体验要求高 → qiankun 类沙箱方案；
- 同技术栈、需要共享组件 → Module Federation；
- 折中派：wujie 用 iframe 做 JS 隔离 + WebComponent 挂 DOM，兼顾隔离与体验，说明两条路线在融合而非互斥。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：iframe 隔离最强但体验差、微前端集成更自然，用户体验接近单页应用 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把 iframe 和微前端对立起来——iframe 是微前端的一种实现方式，对立的是"运行时集成方案"。
- 选 iframe 只为隔离强，没评估刷新丢状态、弹窗被裁剪这两个用户立刻可感知的问题。
- 认为 qiankun 沙箱能达到 iframe 的安全级别，把不可信第三方脚本也放进来跑。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> iframe 隔离最强但体验差；微前端集成更自然，用户体验接近单页应用；iframe 适合异构系统或第三方页面集成；微前端需要解决样式隔离、JS 沙箱、公共依赖共享。同时要避免为了隔离一刀切用 iframe。

---

<a id="FB-26-CO-P-003"></a>
### FB-26-CO-P-003：Module Federation 的工作原理

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：Module Federation、Webpack、远程模块、运行时共享
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明 Webpack Module Federation 的核心概念、加载流程以及共享依赖管理。

**参考答案**：

Module Federation（模块联邦）让**独立构建**的多个应用在**运行时**互相加载对方的模块，核心概念四个：

1. **remoteEntry.js（清单）**
   - 每个暴露方（remote）构建时生成，记录该应用暴露了哪些模块（`exposes`）、依赖哪些共享库、入口 chunk 地址。
   - 消费方（host）运行时的唯一约定就是这个 URL：`order@https://order.example.com/remoteEntry.js`。

2. **Container（容器）**
   - 每个联邦应用构建产物都是一个容器：对外通过 `get(moduleName)` 提供暴露模块的工厂函数，通过 `init(sharedScope)` 接收共享依赖。

3. **Shared Scope（共享作用域）**
   - 全局共享表（默认 `default`）。各应用启动时把自己的共享依赖（含版本）注册进去；加载远程模块时按 `requiredVersion` 做 semver 匹配：有满足范围的实例就复用，没有就加载 remote 自带的副本；`singleton` 强制单例（React 必须）。

4. **运行时加载流程**：
   - host 首屏先加载自己的入口 → 遇到 `import('order/OrderList')` 时动态拉取 remote 的 remoteEntry.js；
   - 执行 remoteEntry 初始化容器并协商 shared scope；
   - 调用容器的 `get('./OrderList')` 拿到模块工厂，按需下载对应 chunk 并执行；
   - 渲染/使用，后续访问命中缓存。

关键理解：MF 是**构建时约定、运行时组合**——各应用独立构建部署，集成发生在浏览器运行时，因此 remote 发版后 host 无需重新构建即可生效。它解决的是模块级共享与组合，本身不提供路由调度和 JS/样式隔离，做完整微前端通常需要与应用级方案（qiankun 等）或自研壳配合。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：核心、ContainerPlugin 暴露模块，ContainerReferencePlugin 消费远程模块 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为 host 构建时就把 remote 代码打进来——MF 是运行时动态加载 remoteEntry 和 chunk，host 产物里没有 remote 的业务代码。
- 把 MF 当完整微前端框架，期待它处理路由、沙箱、样式隔离——这些它一概不管。
- 不理解 shared scope 的版本协商，host 是 React 17、remote 是 React 18 且都设了 singleton，运行时报错或行为诡异却不知原因。
- 认为 remoteEntry 可以随意缓存——它是版本清单，缓存过长会导致 host 拿不到 remote 的新版本。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 核心；ContainerPlugin 暴露模块，ContainerReferencePlugin 消费远程模块；shared 配置实现依赖共享与版本匹配，避免重复加载；加载流程；适用场景。同时要避免远程模块未做版本管理。

---

<a id="FB-26-SC-A-014"></a>
### FB-26-SC-A-014：微前端子应用间如何通信

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、通信、事件总线、共享状态、URL
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计微前端子应用间的通信机制，并说明不同耦合程度下的选择。

**参考答案**：

按耦合度从低到高分层设计，默认选择能满足需求的最低耦合方式：

**低耦合（首选区）**

- **URL 参数/路由状态**：页面级状态传递，可刷新可分享，跨技术栈零成本；适合"从列表跳到详情"这类场景。
- **基座 props 下发**：基座把登录态、主题、配置注入子应用，主子通信的标准方式，单向可预测。

**中耦合（可控区）**

- **基座托管全局状态**（qiankun `initGlobalState`）：真正全局的少量状态（用户、权限、主题），子应用订阅 + 通过 action 修改，禁止直接写。
- **事件总线**：跨子应用业务通知（`order:created` 刷新角标）。事件名必须带业务命名空间，载荷用纯 JSON 并文档化、版本化——协议即契约，最好配契约测试。

**高耦合（谨慎区）**

- **共享 Store / 共享模块**：仅限同技术栈且强协同的团队之间（如基座和子应用都是 React，共享一个只读 context 包）；跨框架共享框架对象（ref、store 实例）是事故温床。
- **跨标签页场景**才用 BroadcastChannel/storage 事件，不作为应用内通信手段。

**明确禁止**：

- 子应用直接 import 另一个子应用的内部模块或调用其全局方法——编译期耦合把两个团队的发布焊死；
- 通过 `window.__xxx__` 挂可变对象互通——绕过沙箱、来源不可追踪；
- 在事件总线上传递请求/响应式调用（把总线当 RPC 用）——时序与错误处理会失控。

落地检查清单：协议文档化了吗？载荷版本化了吗？这条通信去掉后两个子应用还能各自独立工作吗？——能，才是合格的设计。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：低耦合、中耦合 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 一上来就建全局共享 Store，把所有跨应用数据都放进去——分布式单体，改一个字段全平台回归。
- 事件名不带命名空间（`refresh`、`update`），两个团队的事件互相误触发，排查靠猜。
- 不同技术栈的子应用之间传框架对象（React context、Vue reactive），序列化失败或静默失效。
- 用 postMessage 风格的字符串消息在应用内通信却不定义协议版本，消息格式一改，消费方静默丢数据。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 低耦合；中耦合；紧耦合；避免直接调用子应用内部 API，保持边界清晰；通信协议版本化，便于独立演进。同时要避免子应用直接互相 import。

---

<a id="FB-26-SD-R-027"></a>
### FB-26-SD-R-027：设计一个企业级微前端基座

**题型**：系统设计题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：26 微前端
**标签**：微前端、基座、路由、沙箱、生命周期
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个支持多子应用、多技术栈的微前端基座，覆盖路由、加载、沙箱、通信、错误处理。

**参考答案**：

企业级基座的设计原则是**薄而稳**：只做调度与公共能力，业务一律下沉。核心模块：

1. **应用注册与配置**
   - 注册表管理子应用元数据：name、entry、activeRule、版本、owner、灰度策略；
   - 配置走配置中心而非硬编码，支持运行时更新（灰度、回滚都靠它）。

2. **路由调度器**
   - 劫持 history API + 监听 popstate，按 activeRule 计算激活集合；
   - 向子应用注入 base 路径；提供统一导航 API（子应用间跳转必须经过基座，禁止各自操作 history）。

3. **加载器**
   - HTML entry 拉取与解析（或 JS entry）；
   - 超时、重试、失败兜底；prefetch 空闲预加载；
   - publicPath 运行时注入，保证异步 chunk 从正确域名加载。

4. **隔离层**
   - JS 沙箱：默认 Proxy 多例沙箱，老浏览器降级快照沙箱；
   - 样式隔离：默认动态插拔 + 可选 Shadow DOM / 属性选择器前缀；
   - 副作用补丁：patch setTimeout/addEventListener，unmount 时统一清理。

5. **通信与全局状态**
   - props 下发 + 全局状态（订阅/action）+ 带命名空间的事件总线，协议文档化。

6. **框架层 UI 与公共能力**
   - 布局、导航、登录态、权限、全局反馈（Toast/Modal）、设计 token 注入；
   - 埋点/监控 SDK 单例，trace_id 生成与透传。

7. **异常与降级**
   - 每个子应用独立容器 + 加载/运行两级错误捕获；
   - 错误率超阈值自动切旧版本入口或隐藏入口。

8. **可观测性**
   - 按子应用维度上报加载耗时、错误率、性能指标，可下钻到版本。

关键取舍：基座发版频率必须远低于子应用——任何"放基座方便"的业务需求都要警惕，那是基座巨石化的开始。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：路由分发、生命周期 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 基座越做越厚：审批流、报表等公共业务也往里塞，最后所有团队发版都要等基座。
- 注册表硬编码在基座代码里——新增子应用、切版本都要发基座的版，独立部署名存实亡。
- 只做了"能加载"，没做加载失败兜底和版本切换能力，第一次线上故障就整站不可用。
- 沙箱开了就当隔离完成，不做卸载副作用清理，长时间使用内存持续上涨。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 路由分发；生命周期；JS 沙箱；CSS 隔离；公共依赖；错误处理。同时要避免基座过于复杂侵入业务。

---

<a id="FB-26-CO-A-020"></a>
### FB-26-CO-A-020：微前端的样式隔离方案有哪些

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、CSS 隔离、Shadow DOM、Scoped CSS、命名空间
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请列举并比较微前端中常用的样式隔离方案。

**参考答案**：

常用方案按隔离强度与落地成本排列：

1. **构建期作用域（CSS Modules / Vue scoped / BEM 命名）**
   - 编译时生成唯一类名，零运行时成本；
   - 管得住自己写的样式，管不住组件库注入的全局样式（`.ant-btn`）和运行时动态插入的 style。

2. **动态插拔（qiankun 默认）**
   - 子应用 mount 时插入其样式表，unmount 时移除；
   - 单激活场景天然隔离，多子应用同时激活时样式并存、等于无隔离，需配合其他方案。

3. **运行时属性前缀（qiankun `experimentalStyleIsolation`）**
   - 把子应用选择器改写为 `div[data-qiankun="app1"] .btn`，利用容器属性限定作用域；
   - 兼容性好，但会抬高选择器优先级，可能改变原有覆盖关系；对 `@keyframes`、`body` 全局样式需特殊处理。

4. **Shadow DOM（qiankun `strictStyleIsolation`）**
   - 浏览器原生边界，内外样式彻底互不影响；
   - 代价：全局主题/CSS 变量透不进去，弹窗 Tooltip 等挂到 body 的 portal 组件会丢样式，部分 UI 库需改造。

5. **工程治理（与上面叠加）**
   - 组件库样式由基座统一加载一次，子应用不再各自打包；
   - 主题用 CSS 变量 + Design Token 下发，子应用只消费不覆写；
   - 禁止子应用写裸标签选择器和 `!important`（lint 门禁）。

选型：新系统优先构建期作用域 + token 体系；存量接入 qiankun 优先属性前缀；只有强隔离需求且 UI 库兼容时才上 Shadow DOM；多实例同时激活必须选 3 或 4，不能只靠动态插拔。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Shadow DOM、Scoped CSS 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为 BEM/CSS Modules 能解决组件库样式冲突——它们只作用于自己写的类，antd 的全局样式照样互相覆盖。
- 多子应用同屏时只靠动态插拔——两份样式同时生效，后挂载的覆盖先挂载的。
- 开 Shadow DOM 后弹窗"样式丢失"不知所措：portal 挂到 body 已逃出 Shadow Root，要把挂载点指回容器内。
- 用 `!important` 和裸标签选择器"快速修复"冲突，把特异性战争升级成全平台不可维护。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> Shadow DOM；Scoped CSS；命名空间约定；构建时前缀；基座统一重置与主题变量，减少全局样式冲突。同时要避免完全依赖团队命名约定。

---

<a id="FB-26-PE-A-016"></a>
### FB-26-PE-A-016：微前端如何优化首屏加载性能

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、性能、首屏、预加载、懒加载
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明微前端架构下首屏性能优化的关键手段。

**参考答案**：

微前端首屏 = 基座首屏 + 首个子应用加载，优化要对两段分别下手：

**基座侧（先让它足够薄）**

- 基座只做壳：布局、导航、调度逻辑，业务代码零下沉；基座本身做代码分割；
- 关键 CSS 内联、非关键 JS  defer，基座首屏不依赖任何子应用就绪。

**公共依赖（通常是最大单项收益）**

- React/Vue、组件库、工具库通过 externals + 基座统一加载，或 import map / MF shared 去重；
- 杜绝每个子应用各打一份框架——三个子应用三份 React 是微前端首屏的头号杀手。

**首个子应用加载链路**

- 只加载当前激活子应用（路由懒加载），其余一律不加载；
- 公共依赖与首个子应用资源并行拉取，entry 用 preload；
- 子应用产物上 CDN + Brotli，静态资源 hash 长缓存、入口 HTML 短缓存；
- 子应用内部首屏再做路由级 code split、组件库按需引入。

**预加载策略（谨慎使用）**

- 空闲时（`requestIdleCallback`）prefetch 高概率访问的子应用资源，只下载不执行；
- 按用户权限和访问历史决定 prefetch 名单，移动网络/省流模式下关闭；
- 切忌 `prefetch: 'all'`：首屏带宽被无关子应用挤占，反而更慢。

**感知优化**

- 基座先渲染骨架屏，子应用 mount 前用户已看到页面框架；
- 首个子应用可以考虑 SSR/预渲染（对 LCP 敏感且业务允许时）。

度量闭环：分应用采集基座 FCP、子应用 entry→mount 耗时、LCP，按版本对比，优化前后用数据说话。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：按需加载、预加载 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 优化只盯子应用不拆基座——基座里塞了业务代码和整包组件库，子应用再快首屏也快不起来。
- 公共依赖不共享，把首屏慢归因于"微前端天然如此"。
- 预加载不分优先级不分网络环境，低端机弱网下首屏带宽被预加载吃光。
- 子应用入口 HTML 配了长缓存——发版后用户拿到的还是旧版清单，优化永远滞后一个版本。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 按需加载；预加载；共享依赖；产物优化；基座瘦身。同时要避免所有子应用一次性加载。

---

<a id="FB-26-FS-A-011"></a>
### FB-26-FS-A-011：微前端子应用加载失败如何排查

**题型**：故障排查题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、故障排查、加载、网络、资源
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
某子应用在微前端基座中白屏，请给出排查思路。

**参考答案**：

按"先分层、再定位"的思路排查，每一步都有明确判据：

**第 1 步：确定故障层——独立运行子应用**

- 子应用 standalone 直接访问是否正常？
  - 独立运行就挂 → 子应用自身问题，与基座无关，按普通前端排查；
  - 独立正常、基座里白屏 → 集成问题，进入下一步。

**第 2 步：网络面板（加载问题占大头）**

- 子应用入口 HTML / remoteEntry 是否 404、超时、跨域被拦？
  - 404 → 检查 entry 地址与注册表配置、publicPath；
  - CORS → 子应用静态服务器需对基座域名开放 `Access-Control-Allow-Origin`（qiankun 是 fetch 拉取，跨域必须显式放行）；
- 入口正常但后续 chunk 404 → `publicPath` 错误，异步 chunk 拼到了基座域名下；qiankun 场景确认 `__INJECTED_PUBLIC_PATH_BY_QIANKUN__` 已注入。
- 资源返回 200 但报 MIME 错误 → 服务端把 fallback HTML 返回给了 JS 请求。

**第 3 步：控制台报错**

- `application 'xxx' died in status LOADING_SOURCE_CODE` → 子应用入口未导出生命周期或入口解析失败；
- `bootstrap/mount is not a function` → 子应用没有按约定导出生命周期（打包格式不对，library 未配置）；
- React hooks 报错 → 多份 React 实例，公共依赖共享配置有误；
- 报错栈被压缩 → 用对应版本的 Source Map 还原。

**第 4 步：沙箱与路由**

- 沙箱内 `window.xxx is undefined` → 子应用依赖的真实全局变量被沙箱拦截，检查是否该从基座 props 获取；
- 激活了错误的子应用或没激活 → 核对 activeRule 与当前 URL、子应用 base 配置。

**第 5 步：版本比对**

- 确认基座注册表里的子应用版本与预期一致，回退到上一个版本验证是否为本次发布引入。

经验法则：80% 的"白屏"是 entry 地址/CORS/publicPath/生命周期导出这四件事之一，先查完再深入。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：查看网络面板、检查控制台报错 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 不验证子应用独立运行就直接在基座里调——无法区分是子应用坏了还是集成坏了，排查方向全凭运气。
- 忽略 CORS：qiankun 是 fetch 子应用资源的，跨域不像 `<script src>` 那样天然放行。
- 看到 `died in status LOADING_SOURCE_CODE` 只会重装依赖——这个错误九成因是入口 HTML 拉取失败或生命周期未导出。
- 不核对版本：基座加载的还是昨天缓存的旧 entry，对着旧产物排查新问题。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 某子应用在微前端基座中白屏，查看网络面板；检查控制台报错；确认子应用独立运行是否正常，区分基座问题与子应用问题；查看生命周期导出是否正确；通过 Source Map 还原堆栈，定位代码问题。同时要避免不区分子应用独立运行与基座集成问题。

---

<a id="FB-26-EN-A-015"></a>
### FB-26-EN-A-015：微前端项目的 CI/CD 如何设计

**题型**：工程化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、CI/CD、独立部署、版本管理、回滚
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请为微前端架构设计 CI/CD 流程，支持子应用独立部署和基座统一回滚。

**参考答案**：

微前端 CI/CD 的核心目标：**子应用独立交付，基座稳定可回滚，版本状态集中在注册表**。

**子应用流水线（每个子应用一条，互不阻塞）**：

1. 提交 → lint/单测 → 构建（产物带 content hash）；
2. 产物上传 CDN/OSS，按版本目录存放（`/subapps/order/1.4.2/`），入口 HTML 短缓存、静态资源长缓存；
3. Source Map 上传错误监控平台（按子应用 + 版本归档）；
4. 集成测试：用基座壳 + 新产物跑契约测试（生命周期导出、props 协议、事件格式）；
5. 更新注册表：先登记为"灰度候选"，按策略（用户/权重/路由）放量；
6. 监控达标后转正式版本，旧版本保留 N 个用于回滚。

**基座流水线（发版从严）**：

- 基座变更触发**全子应用契约测试**：每个在线子应用的最新版本都要通过"能被新基座正常加载、通信协议兼容"的自动化验证，全绿才能发；
- 基座本身灰度发布，保留上一个稳定版本一键切回。

**版本与回滚**：

- 回滚 = 注册表把子应用入口指回旧版本目录，秒级生效，**不需要重新构建**；
- 版本列表、灰度比例、降级开关全部在注册表/配置中心，不发版即可调整。

**Monorepo 场景**：用 Turborepo/Nx 的 affected 检测，只构建受影响子应用；公共包变更自动触发依赖它的子应用的构建验证（门禁）。

反模式：所有子应用一条大流水线串行发布（发布耦合原样保留）；回滚靠重新构建旧代码（故障时长翻十倍）。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：子应用独立仓库或 Monorepo 中的独立包、独立构建产物上传 CDN 或静态服务器，生成带版本号的入口地址 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 微前端做了拆分，CI/CD 却还是"全部构建、统一发版"——交付耦合没解开，微前端只剩运行时复杂度。
- 注册表写死在基座代码里，发子应用必须先发基座——独立部署名存实亡。
- 回滚方案是"重新构建上一个 tag"——构建 + 部署 20 分钟起步，而注册表切版本是秒级。
- 基座发版不做契约测试：基座改了 props 结构，上线后五个子应用集体报错。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 子应用独立仓库或 Monorepo 中的独立包；独立构建产物上传 CDN 或静态服务器，生成带版本号的入口地址；基座配置子应用注册表，支持按环境指向不同版本；发布时先灰度子应用，再更新注册表；回滚。同时要避免所有子应用必须同时发布。

---

<a id="FB-26-CP-R-027"></a>
### FB-26-CP-R-027：微前端拆分粒度如何把握

**题型**：综合开放题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：26 微前端
**标签**：微前端、拆分粒度、业务域、团队边界
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明微前端子应用拆分的原则，如何避免过细或过粗。

**参考答案**：

拆分粒度的第一原则：**按业务域（Bounded Context）和团队边界拆，不按技术层和页面拆**。

**判断依据（三个对齐）**：

1. **业务对齐**：一个子应用对应一个相对完整的业务域，域内流程自闭环。判据：用户完成一个核心任务（如下单）是否需要跨多个子应用跳转？需要，说明拆错了或拆细了。
2. **团队对齐**：一个子应用有唯一 owner 团队，一个团队可拥有多个子应用。两个团队共管一个子应用 = 边界没划清。
3. **数据对齐**：子应用拥有自己的数据模型和 API 命名空间，跨域取数走公开接口而非直连对方数据库/内部模块。

**过细的信号（该合并）**：

- 子应用间通信量 > 内部逻辑量，大量事件只为同步状态；
- 一次普通需求要同时改三个子应用；
- 出现大量"只有一两个页面"的微型应用，治理成本超过其自治价值。

**过粗的信号（该再拆）**：

- 子应用内部又出现多团队并行开发、发布互相等待；
- 子应用构建时长、代码规模逼近原巨石应用；
- 域内出现明显的第二业务边界（如"订单"里长出了完整的"售后"域）。

**动态演进观**：粒度不是一次定终身。先按当前业务理解拆分，在注册表和应用地图中记录边界；每季度复盘跨应用调用热点，热点密集处就是边界错位处，该合并合并、该再拆再拆。合并与再拆的成本（路由迁移、契约变更）应纳入架构决策。

经验值：宁粗勿细起步——从 3~5 个域开始，过细的拆分不可逆成本远高于过粗。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：按业务域而非技术层拆分，每个子应用对应一个 Bounded Context、团队边界 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 按页面或组件拆（"列表页应用""详情页应用""按钮组件也独立部署"）——页面级拆分让每次跳转都变成跨应用调用，体验和治理双输。
- 按技术层拆（"所有表单一个应用"）——业务闭环被切碎，任何需求都跨应用。
- 拆分后从不复盘：业务已经重组，应用边界还停在三年前，跨域调用越积越多却没人动。
- 为了"微前端数量好看"硬拆，子应用数量成为 KPI 而非业务映射。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 按业务域而非技术层拆分，每个子应用对应一个 Bounded Context；团队边界；粒度适中；公共页面或组件下沉为共享包；随着业务演进可合并或拆分。同时要避免按页面拆分导致子应用过多。

---

<a id="FB-26-CO-P-004"></a>
### FB-26-CO-P-004：微前端中的 JS 沙箱实现方式

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、JS 沙箱、Proxy、快照、with
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请解释微前端 JS 沙箱的作用与实现方案，分析各自的优缺点。

**参考答案**：

JS 沙箱的目标是隔离子应用对全局环境的读写并支持恢复。主流实现四类：

**1. Proxy 代理沙箱（qiankun ProxySandbox）**

```js
const fakeWindow = {};
const proxy = new Proxy(fakeWindow, {
  get(t, k) { return k in t ? t[k] : window[k]; },
  set(t, k, v) { t[k] = v; return true; },
});
// 用 with + Function 把子应用代码的 window/self/globalThis 绑定到 proxy
new Function('window', `with(window){ ${code} }`)(proxy);
```

- 写操作落在 fakeWindow，读操作回退真实 window；每个子应用一个独立 fakeWindow，**支持多实例同时激活**；
- 依赖 Proxy，IE11 及以下不可用。

**2. 快照/差异沙箱（SnapshotSandbox / LegacySandbox）**

- 激活前遍历 window 拍快照（或记录 set/delete diff），卸载时遍历恢复；
- 兼容性最好（不需要 Proxy），但全量遍历有性能开销，且**同一时刻只能激活一个子应用**。

**3. iframe 天然沙箱**

- 独立 window/document，隔离是内核级的，连原型链都互不污染；
- 代价是通信、路由、弹窗体验差。wujie 用 iframe 做 JS 隔离 + WebComponent 挂 DOM 来折中。

**4. 更严格的执行环境（Web Worker、SES/lockdown、QuickJS 等）**

- 用于真正不可信代码（插件市场、低代码平台）；性能好、隔离彻底，但宿主通信全部异步化，成本高。

**qiankun 的实际策略**：现代浏览器用 ProxySandbox；单实例老环境降级 SnapshotSandbox；同时 patch `setTimeout`、`addEventListener` 等记录副作用，unmount 时统一清理——因为沙箱本身只管属性读写，管不了异步副作用和原型链污染，这些要靠补丁和规范补。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Proxy 沙箱、快照沙箱 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为 Proxy 沙箱能拦截一切：闭包里拿到的真实 window、`Array.prototype` 修改、Service Worker 都在拦截范围之外。
- 多实例激活场景用快照沙箱——它靠恢复真实 window 工作，双开必然互相覆盖。
- 实现 Proxy 沙箱时漏掉 `has` trap——`with` 语法的变量解析依赖 `has`，漏掉后子应用读全局变量直接 ReferenceError。
- 只在 unmount 时移除 DOM，不清沙箱补丁记录的定时器和监听——"卸载了"但代码还在跑。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> Proxy 沙箱；快照沙箱；with + iframe；VM / QuickJS；现代框架。同时要避免认为沙箱能 100% 隔离。

---

<a id="FB-26-SC-A-015"></a>
### FB-26-SC-A-015：微前端中如何共享登录态与权限

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、登录态、权限、Token、SSO
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计微前端架构下的统一登录态与权限管理方案。

**参考答案**：

核心原则：**登录态只有一个来源——基座**，子应用不独立处理认证。

**登录态共享方案**：

1. **Token 存储**：会话凭证放 httpOnly Cookie（同源），天然被所有子应用的请求携带，且 JS 读不到、防 XSS 窃取；避免用 localStorage 存 token（任何子应用的 XSS 都能偷走）。
2. **基座认证流程**：基座负责 SSO 跳转、token 刷新、会话过期处理；拿到用户信息后通过 props/全局状态把**用户信息与权限点**下发给子应用（只读）。
3. **子应用消费**：渲染控制（按钮级权限）基于下发的权限点；接口鉴权由 Cookie + 网关完成，子应用不自己管 token。
4. **401 统一处理**：子应用请求拦截器发现 401 不各自跳登录页，而是通知基座（事件或回调），由基座统一跳转 SSO 或弹续期，回来后再恢复现场。
5. **退出登录**：基座清理会话并广播 logout 事件，各子应用收到后清理本地状态。

**权限模型**：基座管"能不能进"（路由级：无权限的子应用不出现在菜单、activeRule 拦截）；子应用管"能不能看/点"（页面区块与按钮级）；服务端必须独立鉴权——前端权限只是体验，不是安全边界。

**子应用独立运行时**：提供 mock 基座能力——standalone 模式下注入 mock 用户/权限（环境变量区分），保证无基座也能开发和自测。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：登录态由基座统一维护，通过 props 或全局状态注入子应用、Token 存储在 httpOnly cookie 或基座内存，避免各子应用直接处理安全逻辑 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每个子应用各自请求 `/api/userInfo`、各自判断登录态——会话过期时行为五花八门，有的跳登录有的白屏。
- token 存 localStorage 各子应用随便读——任一子应用的 XSS 直接偷走全平台会话。
- 退出登录只清基座状态，子应用内存里的用户数据和草稿还留着，换个账号登录看到上一个用户的信息。
- 权限校验只在前端做：隐藏按钮但接口不鉴权，抓包改请求即可越权。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 登录态由基座统一维护，通过 props 或全局状态注入子应用；Token 存储在 httpOnly cookie 或基座内存，避免各子应用直接处理安全逻辑；权限数据由基座获取并下发，子应用只做渲染控制；子应用独立运行时通过 mock 或本地存储模拟权限；退出登录时基座统一清理并通知子应用。同时要避免每个子应用各自请求登录态。

---

<a id="FB-26-PE-P-002"></a>
### FB-26-PE-P-002：微前端如何治理公共依赖版本

**题型**：性能优化题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、公共依赖、版本、共享、Module Federation
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
多个子应用使用不同版本 React，如何在基座中统一或兼容。

**参考答案**：

多版本 React 共存的关键认知：**React 这类有全局内部状态的库，页面上只能有一个实例**。两个 React 并存不只是体积问题——hooks 调用、context、事件系统会直接错乱。所以治理目标是"逻辑上统一版本，物理上允许过渡"。

**治理手段（按优先级）**：

1. **组织级版本基线**
   - 规定框架依赖的版本窗口（如 React `^18.2.0`），写进依赖清单和 CI 检查；
   - 基座通过 externals/import map 统一提供该版本，子应用构建时 external 掉，运行时共享同一实例。

2. **Module Federation shared 协商**
   - `react: { singleton: true, requiredVersion: '^18.0.0' }`：singleton 保证单实例，requiredVersion 约束范围；
   - 超出范围的子应用在 CI 就报红，而不是等到运行时 hooks 报错。

3. **过渡期多版本（大版本升级专用）**
   - 升级 React 18→19 这种 breaking 变更时，允许窗口期内两个 major 并存：老版本由基座提供，升级的子应用自带新版本且**保证两个 React 不同时挂载在同一棵组件树/同一页面区域**；
   - 窗口期有截止日期和迁移看板，到期未迁移的子应用冻结发版。

4. **CI 门禁与清单**
   - 每个子应用构建产物输出依赖清单（bom），CI 比对基线：超范围阻断、临近 EOL 告警；
   - 公共包升级走 RFC：影响面评估、迁移窗口、灰度顺序。

5. **检测手段**
   - 运行时自检：开发模式下检测 `window.__REACT_DEVTOOLS_GLOBAL_HOOK__` 上挂载的 renderer 数量，>1 即报警；
   - bundle 分析定期抽查各子应用是否误打包了框架。

一句话：版本治理是流程问题不是配置问题——没有基线、门禁和迁移窗口，shared 配置写得再漂亮也会漂移。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：优先统一主框架版本，由基座 externals 加载、Module Federation shared 按 semver 匹配，版本不一致时降级加载 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为两个 major 版本 React 可以长期共存——同页双 React 实例会让 hooks、context、合成事件随机出错，只能短期过渡且物理隔离。
- 靠"约定大家别升"维持统一，没有 CI 门禁——第三个团队入职就破功。
- 基座升级 React 大版本时一刀切：所有子应用同一天必须升级，交付风险集中爆炸；正确做法是窗口期 + 渐进迁移。
- 把组件库和框架混在一起谈：antd/element 这类 UI 库可以多版本并存（样式隔离前提下），React/Vue 运行时不行，两者治理策略不同。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 多个子应用使用不同版本 React，如何在基座中统一或兼容。优先统一主框架版本，由基座 externals 加载；Module Federation shared 按 semver 匹配，版本不一致时降级加载；子应用构建时输出依赖清单，基座运行时决定加载策略；关键依赖升级走 RFC，制定迁移窗口；提供 polyfill/shim 处理破坏性变更。同时要避免每个子应用都打包 React 导致体积爆炸。

---

<a id="FB-26-SD-P-021"></a>
### FB-26-SD-P-021：设计微前端下的路由与导航体系

**题型**：系统设计题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、路由、History、基座、子应用
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计微前端基座与子应用的路由协作方案，支持浏览器前进后退和子应用内跳转。

**参考答案**：

设计目标：URL 是唯一事实来源，基座管"哪个应用"，子应用管"应用内哪页"，浏览器前进后退全链路可用。

**两层路由模型**：

- **基座一级路由**：按 URL 前缀匹配子应用（`activeRule: '/order'`），决定激活谁；
- **子应用二级路由**：子应用用自己的路由库（React Router/Vue Router），`base/basename` 由基座注入或与 activeRule 约定一致（`createWebHistory('/order')`）。

**关键机制**：

1. **路由事件单源**：基座统一劫持 `pushState/replaceState`、监听 `popstate/hashchange`；子应用路由库操作 history 会自然触发基座的 reroute，基座判断 activeRule 没变就不动，变了才切换子应用。**子应用禁止直接监听 popstate 做应用级跳转**，避免与基座抢。
2. **子应用间跳转**：必须经过基座导航 API（如 `navigateTo('/order/detail/1')` 或直接 pushState 让基座 reroute），保证 URL、激活状态、浏览器历史三者一致；不允许子应用直接操作对方容器。
3. **前进后退**：popstate 触发基座 reroute → 切到正确子应用 → 子应用路由库根据当前 URL 还原内部页面。这要求子应用路由状态完全由 URL 驱动，关键状态（页码、tab）放 URL 而非内存。
4. **菜单与导航**：菜单数据由注册表提供（子应用声明自己的导航项），基座统一渲染；新增子应用不改基座代码。
5. **服务端配合**：history 模式下所有前端路由 fallback 到基座 index.html；子应用独立部署环境同样配置。
6. **404 分层**：URL 匹配不到任何 activeRule → 基座 404 页；匹配到子应用但内部无此页面 → 子应用自己的 404。

**多实例同屏**：需要两个子应用同时激活时，activeRule 要互斥且精确（避免 `/app` 同时匹配 `/app` 和 `/app-legacy`），或用手动 `loadMicroApp` 模式按组件维度挂载。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：基座路由作为一级路由，子应用路由作为二级路由、基座监听 popstate，根据 path 激活对应子应用 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 子应用 base 配错或不配，点击正常、一刷新 404 或挂错子应用。
- 子应用和基座都监听 popstate 各自跳转，URL 与激活状态打架，前进一次跳两级。
- 子应用内部状态全在内存里（tab、分页不进 URL），浏览器后退直接回到列表第一页，用户以为丢了数据。
- 菜单硬编码在基座，每加一个子应用都要发基座的版。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 基座路由作为一级路由，子应用路由作为二级路由；基座监听 popstate，根据 path 激活对应子应用；子应用使用自己的路由库，base 路径由基座注入；URL 约定；导航菜单由基座统一渲染或各子应用注册。同时要避免基座和子应用同时操作 history 导致冲突。

---

<a id="FB-26-CO-A-021"></a>
### FB-26-CO-A-021：Qiankun 与 Module Federation 的主要区别

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：Qiankun、Module Federation、微前端、运行时、构建时
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 Qiankun 和 Module Federation 在集成方式、技术栈要求、共享能力上的差异。

**参考答案**：

两者解决的是不同层的问题：**qiankun 是应用级的运行时集成框架，Module Federation 是模块级的构建时共享机制**。

| 维度 | qiankun | Module Federation |
|------|---------|-------------------|
| 集成粒度 | 整个子应用（路由驱动挂载） | 任意模块（组件、函数、页面） |
| 集成时机 | 纯运行时：fetch 子应用 HTML/JS 执行 | 构建时约定 remote，运行时动态 import |
| 技术栈要求 | 框架无关，React/Vue/jQuery 老系统都能接 | 双方都需用支持 MF 的构建工具（Webpack/Rspack），同构体验最佳 |
| 隔离 | 内置 JS 沙箱 + 样式隔离 | 不提供隔离，模块在同一运行时共享 |
| 依赖共享 | 自行解决（externals/import map） | 原生 shared scope，semver 协商、singleton 单例 |
| 路由与生命周期 | 内置（基于 single-spa） | 不管，由应用自己组织 |
| 发版联动 | 子应用发版基座无需动 | remote 发版 host 无需重新构建（remoteEntry 运行时拉取） |

**选型判断**：

- 异构系统整合、老项目渐进改造、需要强隔离 → qiankun；
- 同技术栈（如全 React）、核心诉求是跨应用共享组件库/业务组件、想要"像本地 import 一样用别人的组件" → MF；
- **组合使用也很常见**：qiankun 做应用级调度与隔离，子应用之间用 MF 共享组件；或 Garfish/micro-app 调度 + MF 共享依赖。

一句话区分：qiankun 回答"多个应用怎么在一个页面里共存"，MF 回答"多个独立构建怎么互相复用代码"。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Qiankun 运行时加载子应用 HTML/JS，框架无关，提供沙箱和生命周期、Module Federation 构建时约定远程模块，运行时动态导入，同构技术栈体验更好 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 用 MF 取代 qiankun 后才发现没有沙箱——MF 不做隔离，两个应用的全局样式和变量直接互殴。
- 用 qiankun 实现组件级共享：为了复用一个表格组件专门挂载一个子应用，粒度过重、性能浪费。
- 认为 MF 只能在 Webpack 体系玩微前端、与 qiankun 互斥——两者层次不同，社区大量实践是组合使用。
- 忽略 MF 的构建工具绑定：remote 用 Vite 旧版构建、host 用 Webpack，remoteEntry 协议不兼容直接加载失败。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> Qiankun 运行时加载子应用 HTML/JS，框架无关，提供沙箱和生命周期；Module Federation 构建时约定远程模块，运行时动态导入，同构技术栈体验更好；Qiankun 适合异构系统快速接入；MF 适合同技术栈、组件级共享、低耦合；两者可结合。同时要避免认为 MF 只能用于微前端。

---

<a id="FB-26-FS-P-018"></a>
### FB-26-FS-P-018：微前端子应用内存泄漏如何定位与治理

**题型**：故障排查题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、内存泄漏、卸载、事件、定时器
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
子应用频繁切换后内存持续增长，请给出排查和治理方案。

**参考答案**：

**定位流程**：

1. **复现与归因**：固定操作路径（A → B → A → B 切换 10 次），DevTools Performance Monitor 看 JS heap 和 DOM Nodes 是否单调增长；增长发生在切换后 → 大概率子应用卸载不干净。
2. **堆快照对比**：切换前拍 snapshot，切换 N 次后强制 GC 再拍一张，按 Retained Size 排序对比：
   - 大量 Detached DOM → 子应用 DOM 被移除但仍被 JS 引用（闭包、全局缓存、事件监听）；
   - 定时器回调、闭包数量异常 → 定时器/监听器未清理；
   - 特定类实例数 = 挂载次数 → 框架实例没销毁（`app.unmount()` 没调或调了但 store/事件中心残留）。
3. **二分定位**：在子应用 unmount 里逐项注释清理逻辑（清定时器 → 清监听 → 清 store → 清第三方实例），看哪项恢复后泄漏消失。

**常见泄漏源清单（按命中率排序）**：

- `setInterval/setTimeout` 未清；
- `window/document` 上的事件监听未移除（子应用自己的 root 监听随 DOM 一起回收，挂在外面的不会）；
- WebSocket/EventSource 未 close；
- IntersectionObserver/MutationObserver/ResizeObserver 未 disconnect；
- 全局事件总线 subscribe 后未 unsubscribe；
- 第三方库实例（图表、编辑器、地图）只移除 DOM 未调 `destroy()`；
- 闭包缓存了容器 DOM 引用。

**治理手段**：

- unmount 清理列入子应用 Definition of Done，提供统一的 `useCleanup(fn)` 工具在 mount 期收集、unmount 统一执行；
- qiankun 沙箱补丁会自动记录并清理部分副作用（定时器、部分监听），但不能替代子应用主动清理第三方实例；
- 自动化回归：E2E 里做"切换 20 次后堆内存增量 < 阈值"的检查，纳入 CI；
- keep-alive 场景单独评估：常驻子应用的定时任务在失活时要 pause 而非继续跑。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：确认泄漏发生在子应用还是基座，用 Memory 面板对比快照、检查 unmount 时是否清理事件监听、定时器、WebSocket、IntersectionObserver 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只看 JS heap 不看 Detached DOM——DOM 树泄漏是微前端切换场景的最大头，单看堆数字会误判。
- 以为框架 unmount 了就自动干净：React/Vue 只负责自己的组件树，挂载在 window 上的监听和第三方实例框架管不着。
- 忘了 GC 再拍快照——不强制 GC 的快照全是浮动垃圾，结论不可靠。
- 治理只靠"大家注意"：没有 unmount 清理的统一封装和 CI 内存回归，泄漏会以每个版本一到两个的速度稳定回归。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 子应用频繁切换后内存持续增长，确认泄漏发生在子应用还是基座，用 Memory 面板对比快照；检查 unmount 时是否清理事件监听、定时器、WebSocket、IntersectionObserver；检查全局变量是否未释放、DOM 是否未移除；基座确保卸载子应用 DOM 并调用生命周期；建立自动化测试。同时要避免子应用没有 unmount 生命周期。

---

<a id="FB-26-SC-P-023"></a>
### FB-26-SC-P-023：微前端下如何保障全链路质量

**题型**：场景设计题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、E2E、集成测试、契约、质量
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明微前端架构下的测试策略，如何防止子应用独立正常但集成失败。

**参考答案**：

微前端的质量风险集中在**集成缝**上：每个子应用单测都绿，拼起来照样挂。测试策略要分四层：

**1. 子应用层（各自负责）**

- 单元测试、组件测试，与常规前端一致；
- 关键补充：**standalone 集成测试**——子应用在模拟基座环境（mock props、mock 全局状态）下跑通 mount/unmount 全流程。

**2. 契约测试（微前端特有、最核心）**

- 对"子应用 ↔ 基座"的接口做契约固化：生命周期导出、props 结构、全局状态 schema、事件名与载荷格式、导航 API；
- 用 Pact 或自研 schema 校验：子应用 CI 验证"我满足基座契约"，基座 CI 验证"我兼容所有在线子应用的契约"；任何一方变更破坏契约，发版前拦截。

**3. 集成测试（基座负责）**

- 基座 + 各子应用最新产物（或指定版本）起完整环境：验证路由匹配、加载、卸载、通信、公共依赖版本兼容；
- 基座发版前必须全量跑，这是"基座改一行配置五个应用集体报错"的防线。

**4. E2E 与视觉回归**

- 覆盖跨子应用关键业务流（A 应用创建 → B 应用处理 → C 应用查看），用 Playwright/Cypress；
- 视觉回归重点：子应用切换后的样式覆盖、基座布局被污染——截图对比按子应用组合做。

**配套**：

- 测试环境用注册表指向测试版本产物，与生产隔离；
- 质量门禁进流水线：契约失败、E2E 失败阻断发版；
- 线上再加一层：错误率、加载成功率按子应用监控，作为测试覆盖不到时的兜底信号。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：子应用独立单测 + 集成测试，保障各自质量、基座集成测试 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只要求子应用写单测——单测覆盖率 90% 也测不到 props 结构变了、事件名改了这类集成缝问题。
- 契约靠文档约定没有自动化校验——文档过期速度永远比想象快。
- E2E 只在基座仓库里维护：子应用发版不触发 E2E，新产物上线才暴露集成问题。
- 忽视视觉回归：功能全对，但 B 应用的全局样式把 A 应用按钮改样了，功能测试一个都抓不到。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 子应用独立单测 + 集成测试，保障各自质量；基座集成测试；契约测试；E2E；可视化回归。同时要避免只测子应用不测集成。

---

<a id="FB-26-CP-P-025"></a>
### FB-26-CP-P-025：何时应该选择微前端，何时不应该

**题型**：综合开放题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、适用场景、组织、成本、过度设计
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请分析微前端的适用场景和反模式。

**参考答案**：

**应该选微前端的信号（满足越多越该选）**：

1. 多个独立团队在同一前端代码库上开发，发布互相等待、回归互相牵连；
2. 业务域边界清晰，各域可以独立交付（一个域上线不需要其他域配合）；
3. 存在技术栈异构硬需求：老系统无法整体重写，需要渐进迁移；或新业务必须用不同框架；
4. 全量构建/发布已成为瓶颈（构建 >30 分钟、发布窗口排长队）；
5. 组织具备配套能力：独立 CI/CD、监控、设计系统，或愿意投入建设。

**不该选的信号（命中一条就要慎重）**：

1. 团队规模小（一个团队、十来人）——拆分的协调成本远超收益；
2. 业务高度耦合：核心流程是连续的单一任务（编辑器、复杂多步表单、实时监控大盘），拆开后跨应用通信成本吃掉所有收益；
3. 对首屏性能极端敏感且无法承受运行时调度开销（C 端重性能产品）；
4. 动机是"技术时髦""大厂都用""简历好看"，说不出要解决的具体痛点；
5. 没有治理投入：没人负责公共依赖、设计系统、契约，拆完必然退化成分布式单体。

**决策框架**：微前端的收益是组织效率（独立交付），成本是系统复杂度（隔离、通信、治理）。**收益必须落在可量化的交付指标上**（发布频率、需求交付周期、构建时长），而不是"架构更先进"这种虚词。拿不准时的正确姿势：先拆一个边界最清晰的业务域试点，用一个季度的数据证明收益，再决定推广还是回退——保留回退到巨石的能力。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：适合、适合 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把"应用大"当充分条件——大而单团队、发布顺畅的系统拆了是纯亏。
- 只看技术痛点不看组织形态：团队边界都没划清，拆出来的子应用边界必然是错的。
- 说不出量化判断依据，全程"我觉得该拆/大厂都拆"——架构决策没有数据支撑。
- 给"应该"和"不应该"各列一堆，但给不出试点验证、保留回退这种风险可控的落地路径。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 适合；适合；不适合；不适合；关键判断。同时要避免为了简历亮点引入微前端。

---

<a id="FB-26-EN-R-029"></a>
### FB-26-EN-R-029：微前端架构下的监控与可观测体系

**题型**：工程化题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：26 微前端
**标签**：微前端、监控、可观测、Trace、错误上报
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请为微前端系统设计监控方案，能区分基座与子应用的问题。

**参考答案**：

微前端监控的核心难题是**归因**：一个错误发生在线上，要知道是基座、哪个子应用、哪个版本出的问题。体系按四层搭：

**1. 统一埋点 SDK（单例）**

- 监控 SDK 由基座初始化一次，作为公共能力下发；子应用通过统一 API 上报，**禁止各自初始化**（否则重复上报、采样冲突、性能开销翻倍）；
- SDK 自动注入上下文：当前激活子应用名、子应用版本、基座版本、路由。

**2. 错误监控（按子应用归因）**

- 基座监听 `error`/`unhandledrejection`，按当前激活应用打标签；
- 子应用加载失败（entry 拉取失败、生命周期异常）单独归类为"加载错误"，与运行时错误分看板；
- Source Map 按"子应用 + 版本"归档，上报时带版本号才能还原正确堆栈；
- 防上报风暴：同一错误指纹聚合、子应用崩溃循环时熔断限流。

**3. 全链路 Trace**

- 基座在页面会话生成 trace_id，所有子应用的 API 请求通过统一请求拦截器携带；
- 与后端 trace 打通，能从"用户点了一下按钮"追到"哪个子应用发的请求、哪个后端服务慢了"。

**4. 性能与业务指标 + SLI/SLO**

- 指标：基座 FCP/LCP、子应用加载耗时（entry→mount 完成）、切换耗时、资源体积、白屏率、错误率——全部按子应用维度；
- 每个子应用定义 SLO（如加载 P95 < 2s、JS 错误率 < 0.1%），超限告警到该应用的 owner，而不是告警给平台组；
- 看板双视角：平台视角（所有子应用健康度总览）+ 子应用视角（单应用下钻到版本和路由）。

治理闭环：指标进发布门禁（灰度期错误率超标自动回退版本），进团队质量分，进月度架构复盘。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：统一 Trace、错误上报 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每个子应用各自 init 监控 SDK——同一页面三四个实例，重复上报、session 割裂、性能开销叠加。
- 错误上报不带子应用版本——Source Map 对不上，堆栈还原出来全是错的。
- 告警全发给平台组——子应用的错误平台组修不了也看不懂，必须路由到应用 owner。
- 只监控错误不监控加载：子应用 entry 拉取成功率才是微前端最重要的可用性指标，挂了就是白屏。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 统一 Trace；错误上报；性能；SLI/SLO；仪表盘。同时要避免所有错误混在一起无法定位子应用。

---

<a id="FB-26-CO-A-022"></a>
### FB-26-CO-A-022：微前端如何影响 SEO

**题型**：概念题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、SEO、SSR、预渲染、爬虫
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请分析微前端架构对 SEO 的影响及应对方案。

**参考答案**：

**影响分析**：

纯客户端渲染（CSR）的微前端对 SEO 天然不友好，原因有三层：

1. **内容不可见**：爬虫虽能执行部分 JS，但微前端的子应用是运行时动态拉取、沙箱内执行的，渲染时序不可控，爬虫拿到的常常是空壳基座；
2. **链接结构破碎**：子应用内容嵌在基座里，爬虫对"一个 URL 一份完整 HTML"的预期被打破，内链权重传递受影响；
3. **元信息难管理**：title、meta、structured data 分散在基座和各子应用，切换子应用时的动态更新爬虫未必执行。

**应对方案（按 SEO 诉求分层）**：

1. **关键页面 SSR/SSG**：有强 SEO 诉求的域（官网、文档、商品详情）子应用做 SSR 或构建期 SSG，基座按 UA 或路由直接返回渲染好的 HTML，hydration 后接管交互；
2. **预渲染快照**：对不敏感内容用 prerender 服务（如自建 Puppeteer 渲染池）给爬虫返回快照，真实用户走 CSR；
3. **路由用 history 模式**：hash 路由（`#/page`）的路径部分不进服务器日志、不利于收录；history 模式 + 服务端 fallback 是 SEO 前提；
4. **元信息协议**：子应用通过约定 API 上报 title/meta/canonical，基座统一写入 document head，保证爬虫在首屏 HTML 就能看到；
5. **sitemap 与内链**：sitemap 覆盖所有子应用的关键路由；重要页面保证从可爬取的静态链接可达，而不是只能靠 JS 跳转。

务实结论：SEO 诉求强的业务（内容站、电商详情）本来就不该选纯 CSR 微前端方案，或至少关键域走 SSR；中后台系统没有 SEO 诉求，不必为此付出 SSR 成本。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：客户端渲染的微前端对 SEO 不友好，爬虫可能无法执行 JS、方案 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为"Google 能执行 JS 所以 CSR 没问题"——执行有延迟、有配额，微前端的动态加载 + 沙箱执行进一步放大了不确定性，收录效果不可控。
- 用 hash 路由还想做 SEO——`#` 后的路径不传给服务器，爬虫看到的是同一页面的不同片段。
- title/meta 由子应用各自 `document.title =` 修改——爬虫拿首屏 HTML 时根本还没执行到，且无统一协议就会互相覆盖。
- 给所有子应用一刀切上 SSR——成本翻倍，实际上只有有搜索流量诉求的域需要，中后台纯 CSR 即可。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 客户端渲染的微前端对 SEO 不友好，爬虫可能无法执行 JS；方案；对非 SEO 页面可用 CSR，关键页面用预渲染；使用 History API 路由，避免 hash 路由影响收录；提供 sitemap 和预渲染快照。同时要避免所有子应用都用 CSR 还想 SEO。

---

<a id="FB-26-SC-A-016"></a>
### FB-26-SC-A-016：微前端子应用如何独立开发与联调

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、开发体验、独立运行、Mock、代理
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计微前端子应用的本地开发与联调方案。

**参考答案**：

目标：**子应用独立开发不需要起基座，联调基座不需要改基座代码**。

**独立开发（standalone 模式）**：

1. **双入口判断**：子应用通过约定标识判断运行环境，独立运行时自己渲染：

```js
// 子应用入口
if (!window.__POWERED_BY_QIANKUN__) {
  // 独立运行：直接挂载，并注入 mock 的基座能力
  render({ container: '#app', ...mockBaseProps });
}
```

2. **mock 基座能力**：把基座注入的 props（用户信息、权限、主题、全局状态、事件总线）抽成可 mock 的适配层，standalone 时用 mock 数据，保证独立开发不断档；
3. **独立部署环境**：子应用自己的 dev server 配 history fallback 和 API 代理，可独立访问、独立联调后端。

**联调（基座 + 本地子应用）**：

- 基座注册表的 entry 支持指向开发机地址（`//localhost:8081`），本地起基座、子应用起 dev server，热更新照常；
- 更进一步：线上/测试环境基座 + 本地子应用——通过浏览器插件或代理把某个子应用的 entry 重定向到本地，在真实数据环境下调试单个应用；
- 跨域与登录态：子应用 dev server 配 CORS 头（qiankun 是 fetch 拉资源，必须放行基座源），Cookie 用代理转发保持会话。

**工程配套**：

- 脚手架一键创建子应用：生命周期模板、standalone 支持、mock 适配层全部内置；
- 接口与 props 契约文档化（或 ts 类型包共享），联调不靠吼；
- 公共依赖版本对齐：本地开发用的 React 等版本与基座线上一致，避免"本地好的线上一加载就炸"。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：子应用支持独立运行，通过环境变量判断是否在基座中、本地开发 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 子应用只能在基座里跑——开发一次改动要重启整套环境，团队效率被基座绑架。
- mock 散落在业务代码里：standalone 判断和 mock 数据到处都是，上生产前删不干净。
- 联调靠改基座源码指向本地——改完忘改回来，直接把 localhost 配置发上线。
- 本地开发用的依赖版本与线上一套不一：本地 React 18 没问题，线上基座提供的是 React 17，一集成 hooks 报错。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 子应用支持独立运行，通过环境变量判断是否在基座中；本地开发；联调；统一代理配置，解决跨域和登录态；文档化子应用接口与注册方式。同时要避免子应用只能在基座中运行，开发效率低。

---

<a id="FB-26-SD-R-028"></a>
### FB-26-SD-R-028：设计一个支持离线能力的微前端应用

**题型**：系统设计题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：26 微前端
**标签**：微前端、PWA、Service Worker、离线、缓存
**出现频率**：低频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个微前端架构下的离线可用方案，支持子应用资源缓存和更新。

**参考答案**：

微前端离线方案的最大坑是**多个 Service Worker 抢作用域**——同源同 scope 只能有一个 SW 生效，所以必须是基座统一注册、统一编排。

**架构设计**：

1. **SW 单点注册**
   - 只有基座注册 Service Worker（scope 覆盖整个站点），子应用一律不注册；
   - SW 由基座版本化发布，子应用的缓存清单通过注册表同步给 SW。

2. **缓存策略分层**
   - 基座入口 HTML：network-first，失败回退缓存（保证能打开壳）；
   - 子应用入口 HTML：stale-while-revalidate——离线能立即出旧版，联网后后台更新；
   - 静态资源（hash 文件名的 JS/CSS）：cache-first，内容寻址天然安全；
   - 子应用版本清单（注册表响应）：network-first + 短缓存兜底，决定离线时加载哪个版本的子应用。
   - API 数据：关键只读数据 IndexedDB 缓存 + 过期时间，其余不缓存。

3. **版本更新与清理**
   - 子应用发新版 → 注册表更新 → SW 下次激活时按清单预取新产物、清理旧版本缓存；
   - 缓存配额管理：LRU 淘汰，避免多子应用多版本撑爆配额（QuotaExceededError）。

4. **离线体验降级**
   - 已缓存子应用：正常打开，标注"离线模式"横幅；
   - 未缓存子应用：展示离线占位页（说明 + 重试），而不是白屏报错；
   - 写操作：进 IndexedDB 队列，联网后后台同步（Background Sync），冲突策略按业务定义（最后写入胜出或服务端裁决）。

5. **更新提示**
   - 新 SW waiting 时提示用户刷新，而不是静默等待——否则用户永远停在旧版本。

**验证**：离线演练纳入发版 checklist——断网走核心路径、恢复网络验证同步、检查缓存配额。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：基座注册 Service Worker，统一拦截所有子应用资源请求、缓存策略 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 每个子应用各自注册 Service Worker——同 scope 互相覆盖，最后注册的赢，行为随机。
- 子应用入口 HTML 用 cache-first——新版本发布了用户还拿到缓存的旧入口，版本清单形同虚设。
- 只缓存资源不缓存注册表/版本清单——离线时 SW 不知道该加载哪个版本的子应用，照样白屏。
- 不处理缓存清理：子应用发了 20 个版本，20 份产物全留在 Cache Storage 里直到配额耗尽、新缓存写入失败。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 基座注册 Service Worker，统一拦截所有子应用资源请求；缓存策略；子应用更新后通过注册表更新缓存，支持旧版清理；离线时展示已缓存子应用，未缓存子应用提示联网；后台同步关键用户操作。同时要避免每个子应用各自注册 SW 导致冲突。

---

<a id="FB-26-CO-P-005"></a>
### FB-26-CO-P-005：微前端中的公共状态管理反模式

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、状态管理、共享状态、耦合
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明微前端架构下共享状态的常见反模式与推荐做法。

**参考答案**：

**常见反模式（按危害排序）**：

1. **巨型全局 Store（分布式单体）**
   - 所有子应用读写同一个 Store 的所有字段，任何字段变更的影响面都是全平台；
   - 症状：改一个字段要回归五个应用，没人敢动共享状态。

2. **子应用互相直连状态**
   - A import B 的 store、A 直接改 B 的状态——网状依赖，B 发版 A 莫名炸掉；
   - 排查时变更来源不可追踪。

3. **可变全局对象**
   - 往 `window.__shared__` 挂可写对象互通数据——绕过沙箱、无订阅机制、无契约，状态何时被谁改了完全黑盒。

4. **事件当 RPC 用**
   - 在事件总线上发"请求-响应"式调用（`getOrderDetail` / `orderDetailResult`）——时序脆弱、错误处理缺失、循环依赖。

5. **框架对象跨应用传递**
   - 把 React context、Vue 的 reactive 对象、store 实例传给另一个技术栈的子应用——序列化失败或响应式失联。

**推荐做法**：

- **状态分三层**：基座全局上下文（用户/权限/主题，基座持有、只读下发 + action 修改）；子应用私有状态（绝不外露）；跨域业务状态（能放后端放后端，必须前端同步的走事件协议）。
- **协议即契约**：事件名带命名空间、载荷纯 JSON、结构文档化版本化、有契约测试。
- **数据尽量服务端化**：购物车数量、未读数这类跨域状态，首选每次进入子应用时调接口获取，而不是前端状态同步——最终一致性由服务端保证，前端只是缓存。
- **变更可追踪**：所有共享状态变更走 action/事件，可回放、可审计。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：反模式、推荐 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为"共享状态技术上行得通就是合理"——全局 Store 能跑不等于该这么设计，它把编译期解耦的成果在运行时又焊了回去。
- 跨应用状态宁可前端同步也不落后端——两个应用各存一份，刷新后不一致，再写一堆同步逻辑补窟窿。
- 共享状态的 schema 随意改：删了个字段，订阅它的子应用运行时 undefined 报错，事前没有任何兼容性检查。
- 只防"直接 import"，不防"通过基座中转的隐式依赖"——基座 Store 里堆满业务字段同样是耦合，只是换了个位置。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 反模式；推荐；全局只保留用户、主题、语言等基础上下文；子应用内部状态自治，不暴露给外部；需要共享的业务状态上升为基座或 BFF 管理。同时要避免所有子应用共享 Redux store。

---

<a id="FB-26-PE-R-031"></a>
### FB-26-PE-R-031：微前端大规模下的性能预算与治理

**题型**：性能优化题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：26 微前端
**标签**：微前端、性能预算、包体积、治理、度量
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请说明如何在微前端架构下制定和落实性能预算。

**参考答案**：

性能预算在大规模微前端下的核心是**把总预算拆到每个子应用，并用 CI 强制执行**，否则公地悲剧：每个团队都觉得"我就多 20KB"，加起来首屏失控。

**预算制定（分层拆解）**：

1. **总预算**：整站首屏 JS/CSS 总量、LCP、TTI 目标（如首屏 JS 总量 gzip 后 < 500KB，LCP < 2.5s）；
2. **基座预算**：基座壳的体积与加载耗时单独设限（基座是公共成本，超标影响所有人）；
3. **子应用预算**：每个子应用的 entry 体积、首屏 chunk 总量、挂载耗时（entry→mount 完成 P95）、运行时内存增量；
4. **公共依赖预算**：框架与组件库只计一次（共享加载），防止各子应用重复打包绕过预算。

**执行机制**：

- **CI 卡点**：子应用构建产物自动比对预算——超预算默认阻断，确需突破走 owner 审批并登记技术债；
- **影响面检测**：公共依赖升级时自动重算所有子应用产物体积，超预算的在升级 PR 里就暴露；
- **线上度量**：预算不只是构建期数字——RUM 按子应用采集真实 LCP、加载耗时、长任务，离线预算与线上指标互验；
- **看板与归因**：按子应用/版本/时间维度展示预算消耗趋势，退化能定位到具体版本的合入。

**治理闭环**：

- 预算本身版本化管理，调整需要架构评审（防止团队自己放宽自己的预算）；
- 周期性"预算审计"：识别长期贴近上限的子应用，提前启动瘦身而不是等超标；
- 新增子应用准入时分配预算额度，从第一天就在约束内开发。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：按子应用制定 JS/CSS 体积预算、请求数、LCP 目标、CI 阶段检查子应用产物是否超预算 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 预算只有全站总值不拆子应用——超标时无法归因，所有团队互相甩锅。
- 预算写在 wiki 里不进 CI——没有强制卡点，预算从发布第一周就开始失效。
- 只卡构建体积不卡运行时——子应用 entry 很小但挂载时同步拉 2MB 接口数据、创建几千个 DOM，体验照样崩。
- 预算一次定死从不调整：业务增长了预算不评审更新，最后要么全员违规要么预算名存实亡。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 按子应用制定 JS/CSS 体积预算、请求数、LCP 目标；CI 阶段检查子应用产物是否超预算；共享依赖统一 external，避免重复打包；建立性能看板，按子应用、版本、路由展示；超标处理。同时要避免只关注基座性能忽略子应用。

---

<a id="FB-26-SC-P-024"></a>
### FB-26-SC-P-024：微前端中如何处理第三方脚本与全局组件

**题型**：场景设计题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、第三方脚本、全局组件、沙箱、污染
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
子应用需要加载第三方 SDK 或共享全局弹窗组件，如何设计？

**参考答案**：

第三方脚本（统计、客服、支付 SDK、地图）和全局组件（支付弹窗、登录弹窗）的共同风险是**绕开沙箱直写全局**，必须显式治理。

**第三方脚本**：

1. **基座统一加载一次**：SDK 由基座加载并初始化，实例通过 props 或全局服务 API 提供给子应用；禁止子应用各自 `<script>` 引入同一 SDK（重复加载、版本不一、全局变量互相覆盖）。
2. **加载容错**：异步加载（`async/defer` 或动态插入 script），带超时和重试；SDK 加载失败时给子应用降级信号（如关闭对应功能入口），不能让一个第三方脚本挂掉阻塞子应用 mount。
3. **副作用审计**：引入前评估脚本的全局行为——是否改 window、是否改原型链、是否注册 SW、是否劫持 Ajax；高危脚本（劫持 fetch/XHR 的监控类）要在沙箱补丁之前加载，否则补丁顺序错误导致沙箱失效。
4. **版本与回滚责任人**：SDK 版本固定并记录 owner；升级走与公共依赖相同的 RFC 流程。

**全局组件**：

- 跨子应用复用的完整功能组件（登录弹窗、支付收银台、组织选择器）封装为**独立远程模块**（MF remote / Web Component / 独立 UMD 包），而不是让某个业务子应用"顺便提供"——提供方业务迭代会绑架所有消费方；
- 组件 props/事件定义成公开契约，有类型定义和版本号；
- 挂载点归基座管理（portal 到基座层），保证层级、遮罩、焦点管理全平台一致，不受子应用样式隔离影响。

**验收标准**：任何一个第三方脚本或全局组件被移除时，各子应用应有明确的降级行为，而不是运行时 `undefined is not a function`。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：第三方脚本由基座统一加载一次，通过 props 或事件供子应用使用、全局组件（如支付弹窗）封装为共享包或远程模块 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 三个子应用各自加载同一份客服 SDK——重复下载、实例冲突，客服窗口弹三次。
- 全局弹窗组件挂到子应用容器内——Shadow DOM/样式隔离把它裁剪或样式丢失，应统一挂基座层。
- 监控 SDK 在沙箱初始化之后才加载——它劫持的 fetch 是没打补丁的原生版，子应用请求全逃出监控或沙箱记录错乱。
- 第三方脚本无降级：客服 SDK 被广告拦截器干掉后，子应用调用其 API 直接抛错阻断渲染。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 子应用需要加载第三方 SDK 或共享全局弹窗组件，如何设计？第三方脚本由基座统一加载一次，通过 props 或事件供子应用使用；全局组件（如支付弹窗）封装为共享包或远程模块；脚本加载使用异步加载和错误兜底；防止第三方脚本污染 window，使用 Proxy 沙箱或 iframe 隔离；明确第三方脚本的升级与回滚责任方。同时要避免每个子应用各自加载相同 SDK。

---

<a id="FB-26-FS-A-012"></a>
### FB-26-FS-A-012：微前端子应用样式突然错乱如何定位

**题型**：故障排查题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、CSS、样式隔离、优先级、排查
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
某子应用在基座中样式正常，另一子应用切换后回来样式错乱，如何排查？

**参考答案**：

"切走再切回来样式乱了"是微前端样式问题的典型症状，按这个顺序排查：

**第 1 步：确认样式是否被覆盖（DevTools Elements）**

- 选中错乱元素，看 Computed 面板里目标样式的来源文件与优先级；
- 发现样式来自另一个子应用或基座的全局样式（如另一份 antd、reset.css）→ **覆盖问题**，进入第 2 步；
- 发现样式根本没生效（规则不存在）→ **丢失问题**，跳到第 3 步。

**第 2 步：覆盖类问题**

- 检查是否有重复的组件库样式：两个子应用各打包了一份 antd，后挂载的覆盖先挂载的（同类名同优先级，后插入的赢）；
- 检查基座或对方子应用是否有裸标签选择器、`!important`、高优先级全局选择器；
- 验证当前样式隔离策略是否生效：qiankun `experimentalStyleIsolation` 时检查容器 `data-qiankun` 属性和改写后的选择器是否匹配；多子应用同屏时注意动态插拔方案在双开下无效。

**第 3 步：丢失类问题（切回来少了样式）**

- 检查子应用卸载时样式表是否被正确移除、重挂时是否完整恢复——qiankun 会缓存子应用样式，手动删过 style 标签或用了非常规注入方式（CSS-in-JS 挂到 document.head 而非容器）会导致恢复不完整；
- CSS-in-JS / 运行时插 style 的库（styled-components、emotion）默认插在 document.head，脱离容器作用域，重挂后顺序变化导致优先级翻转；
- 字体、图标等异步资源在二次挂载时未重新加载。

**第 4 步：复现最小化**

- 单激活 A → 正常；A → B → A → 错乱，则对比 B 挂载前后 document.head 的 style/link 清单 diff，新增的就是嫌疑人。

**根治方向**：组件库样式统一加载一次、子应用样式收敛进容器作用域（CSS Modules/属性前缀）、禁裸标签和 `!important`、CSS-in-JS 配置挂载点到子应用容器。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：检查全局样式是否未隔离，如 antd 被重复加载覆盖、查看 CSS 选择器优先级是否被子应用或基座全局样式影响 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只在出错子应用自己的样式里找原因——错乱源常常在另一个子应用或基座注入的全局样式。
- 不知道 CSS-in-JS 默认插到 document.head：开了 Shadow DOM 或属性隔离后这些样式既不受隔离保护、挂载顺序也不可控。
- 用刷新页面"验证"问题消失就当解决了——刷新重置了挂载顺序，覆盖问题被掩盖而非修复。
- 不修根因靠加 `!important` 压回去——特异性军备竞赛，下个版本换个加载顺序又炸。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 某子应用在基座中样式正常，另一子应用切换后回来样式错乱，如何排查？检查全局样式是否未隔离，如 antd 被重复加载覆盖；查看 CSS 选择器优先级是否被子应用或基座全局样式影响；确认子应用卸载时是否清除了动态注入的 style 标签；检查 Shadow DOM 内外样式穿透；用浏览器 DevTools 对比正常与异常时的 Computed Style。同时要避免只看自己子应用的样式，不检查基座。

---

<a id="FB-26-CP-A-003"></a>
### FB-26-CP-A-003：微前端落地中最大的风险是什么

**题型**：综合开放题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、风险、组织、技术债、治理
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
如果要在公司落地微前端，你认为最大的三个风险是什么，如何规避？

**参考答案**：

落地微前端最大的三个风险，按"最容易毁掉项目"排序：

**1. 组织风险：拆出了分布式单体**

- 表现：团队边界没划清就拆代码，子应用之间直接 import、共享可变状态、接口紧耦合——改一个需求要协调三个团队、发四个应用，比巨石时代还慢。
- 规避：先划业务域和 owner 再动代码；跨应用交互只走契约（事件/props/API）；架构例会定期审查跨域依赖图，发现直连就整改。

**2. 复杂度风险：工程体系跟不上**

- 表现：本地调试要起四五个服务、问题定位跨三层（基座/注册表/子应用）、新人两周上不了手、线上故障因为没有统一监控迟迟定位不到应用。
- 规避：基础设施先行——脚手架、standalone 开发、注册表、统一监控在第一个子应用上线前就必须就绪；排障手册和链路追踪（trace_id 贯穿）作为上线门禁。

**3. 治理风险：熵增失控**

- 表现：上线后无人治理——公共依赖版本漂移（三个 React 并存）、组件库百花齐放体验割裂、废弃子应用没人下线、契约随意变更互相击穿。
- 规避：设立明确的治理角色（虚拟架构组或平台组）；依赖基线 + CI 门禁；契约变更走 RFC + 契约测试；子应用设质量分和下线机制；每季度架构复盘。

共同根源与总对策：三个风险的根源都是"把微前端当纯技术改造"。正确姿势是**技术、组织、治理三条线同时立项**，并且先试点一个业务域跑一个季度，用交付指标（发布频率、lead time、故障数）验证收益后再推广——把不可逆的全量改造变成可回退的实验。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：组织风险、技术风险 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 只答技术风险（沙箱、样式、性能）——这些是已被框架解决大半的问题；组织与治理风险才是微前端项目失败的主因。
- 规避措施停留在"加强沟通""制定规范"——没有自动化门禁（CI 检查、契约测试）的规范在多团队规模下必然失效。
- 建议一次性全量拆分——把试点验证、灰度推广、保留回退这些风险对冲手段全部跳过。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 如果要在公司落地微前端，你认为最大的三个风险是什么，如何规避？组织风险；技术风险；治理风险；规避；逐步推进。同时要避免低估组织复杂度。

---

<a id="FB-26-EN-P-022"></a>
### FB-26-EN-P-022：微前端子应用的构建产物如何组织

**题型**：工程化题
**难度**：🟣 深入
**岗位层级**：高级 / 资深
**面试知识域**：26 微前端
**标签**：微前端、构建产物、CDN、版本、注册表
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明微前端子应用构建产物的目录、命名、版本管理和基座加载方式。

**参考答案**：

产物组织的目标是：**版本可追溯、基座可寻址、缓存友好、回滚零构建**。

**目录与命名**：

```text
cdn.example.com/subapps/
  order/
    1.4.1/
      index.html          # 入口（qiankun HTML entry）
      js/main.8f3a2.js     # 带 content hash
      css/main.b91c0.css
    1.4.2/
      index.html
      ...
```

- 按"应用/版本"两级目录，历史版本保留 N 份用于回滚；
- 入口文件名固定（`index.html` 或 `remoteEntry.js`），内部资源全部 content hash。

**缓存策略**：

- 入口文件：`Cache-Control: no-cache`（每次校验）——它是版本指针，绝不能长缓存；
- hash 静态资源：`max-age=31536000, immutable`；
- Source Map 同步上传监控平台，可按需限制公网访问。

**基座寻址（注册表）**：

- 基座启动时从注册中心拉取子应用清单：`{ name, entry, version, grayRule, status }`；
- 版本切换、灰度、回滚都是改注册表数据，**不改基座代码、不重新构建**；
- 注册表响应本身要短缓存 + 可强制刷新，避免版本变更延迟生效。

**构建产物要点**：

- 子应用构建为可被基座消费的格式：qiankun 场景 webpack `output.library` 暴露生命周期；MF 场景产出 remoteEntry；
- `publicPath` 指向真实部署地址（或 qiankun 运行时注入），否则异步 chunk 会拼到基座域名 404；
- 产物里输出依赖清单（各依赖及版本），供 CI 做基线检查。

**多环境**：同一产物多环境复用（构建一次，部署多处），环境差异通过基座下发的运行时配置注入，不为每个环境重新构建。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：产物按版本目录存放，如 /subapp/order/v1.2.3/、入口文件命名固定 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 入口 index.html 配了长缓存——子应用发版后用户拿到的还是旧入口，"发了等于没发"。
- 版本覆盖式部署（永远覆盖 `latest/`）——没有历史版本，回滚只能重新构建，故障时长从秒级变小时级。
- 产物路径写死绝对路径引用基座域名——基座域名变更或子应用独立访问时全部 404。
- 为每个环境单独构建——构建产物不一致，测试环境验证过的包和生产的不是同一个，失去"构建一次部署多处"的可信度。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 产物按版本目录存放，如 /subapp/order/v1.2.3/；入口文件命名固定；静态资源带 hash，长期缓存；入口文件短缓存；基座通过注册表获取当前环境子应用版本列表；支持按环境、灰度、用户分组指向不同版本。同时要避免所有子应用产物放在同一目录。

---

<a id="FB-26-SD-R-029"></a>
### FB-26-SD-R-029：设计一个无基座的去中心化微前端方案

**题型**：系统设计题
**难度**：🔴 架构
**岗位层级**：架构师 / 专家
**面试知识域**：26 微前端
**标签**：微前端、去中心化、路由、Module Federation、边缘
**出现频率**：低频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个不需要统一基座的微前端架构，各子应用可独立运行也可组合。

**参考答案**：

去中心化（无统一基座）的微前端是真实存在的路线（如"垂直拆分 + 边缘编排"），设计要点是解决"没有基座后谁来干基座的活"。

**架构组成**：

1. **入口编排层（替代基座调度）**
   - 方案 A：**边缘/网关编排**——CDN 边缘节点或 BFF 按路由把请求分发到各子应用的 SSR 服务，用 ESI/SI 或流式 SSR 把多个子应用的 HTML 片段拼成完整页面返回；
   - 方案 B：**客户端组合**——一个极简壳页面（可以静态托管）按路由动态加载各应用的 Web Component / MF remote，壳薄到只有路由表和加载器。

2. **子应用形态**
   - 每个子应用是完整独立站点（可独立访问、独立部署），同时暴露组合接口：SSR 片段地址、Web Component 标签、MF exposes；
   - "独立运行"与"被组合"是同一产物的两种消费方式。

3. **共享层（无基座如何共享）**
   - 设计系统组件库发布为 Web Components 或 MF shared，版本协商靠 MF shared scope 或 import map；
   - 公共依赖通过 import map（边缘注入或静态托管）统一映射，各应用构建时 external。

4. **路由与导航**
   - URL 规范是唯一契约：`/orders/*` 归订单应用；跨应用跳转就是普通链接（或壳路由转发），天然支持刷新、分享、SEO；
   - 应用内路由各自管理，无中心调度器。

5. **状态与通信**
   - 登录态走 httpOnly Cookie + 各应用各自调统一身份服务；
   - 跨应用状态尽量放 URL/服务端；必须前端同步的用 CustomEvent/BroadcastChannel，事件协议文档化。

6. **治理（去中心化不等于无中心）**
   - 应用注册与发现服务：记录每个应用的片段地址、组件清单、版本；
   - 契约测试、体验走查、依赖基线仍然需要平台角色，只是运行时没有基座。

**代价与适用**：适合内容/电商类以页面为单位垂直拆分的场景；对需要复杂跨应用交互、统一工作台体验的中后台，无基座会让导航、通信、状态管理成本反弹，不如有基座方案。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：使用 Web Components 或 Module Federation 暴露组件、入口聚合 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把"无基座"理解成"无治理"——运行时去中心，但注册发现、依赖基线、契约测试这些治理中心反而更不能少。
- 客户端组合时每个应用都塞一份 React——没有 import map/shared 的统一规划，去中心化直接把体积问题放大 N 倍。
- 跨应用交互照搬有基座的思路（全局 Store、共享 props）——没有基座就没有中转层，这些机制全要退化为 URL、事件和服务端状态。
- 用边缘拼接却不管缓存一致性：A 应用片段更新了，边缘缓存里的组合页还是旧的。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 使用 Web Components 或 Module Federation 暴露组件；入口聚合；共享设计系统组件库作为 Web Components；路由；状态；治理。同时要避免去中心化导致无统一体验。

---

<a id="FB-26-CO-B-010"></a>
### FB-26-CO-B-010：single-spa 与 Qiankun 的关系

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：single-spa、Qiankun、微前端、生命周期
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 single-spa 和 Qiankun 的关系与区别。

**参考答案**：

一句话：**single-spa 是微前端的"调度内核"，qiankun 是基于 single-spa 封装的"完整解决方案"**。

**single-spa** 提供两件核心能力：

1. 应用注册与路由监听（`registerApplication` + activeWhen），根据 URL 决定激活哪些应用；
2. 生命周期状态机（bootstrap/mount/unmount）与调度。

但它不管：子应用资源怎么加载（需要自己配 SystemJS 或打包成 UMD）、JS/样式怎么隔离、怎么预加载。

**qiankun** 在 single-spa 之上补齐了落地必需的能力：

- **HTML entry**：子应用给一个入口 URL 即可，qiankun 自动 fetch HTML、解析并执行 JS/CSS（single-spa 通常要求 JS entry）；
- **JS 沙箱**：ProxySandbox 等，隔离子应用对 window 的修改；
- **样式隔离**：Shadow DOM / 属性选择器前缀；
- **资源预加载**（prefetch）、更友好的 API（`registerMicroApps`/`start`/`loadMicroApp`）。

类比理解：single-spa 之于 qiankun，有点像 Node 的 http 模块之于 Express——底层能力 vs 开箱即用的框架。选型上：国内中后台快速落地用 qiankun（或 micro-app、wujie）；需要深度定制调度逻辑、或有海外生态约束时直接用 single-spa 并自建配套。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：single-spa 是微前端框架，提供路由分发和生命周期规范、Qiankun 基于 single-spa，增加了 JS 沙箱、CSS 隔离、HTML Entry、预加载等能力 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为 qiankun 和 single-spa 是两个独立竞争的框架——qiankun 的注册调度层就是 single-spa。
- 以为 single-spa 自带沙箱和样式隔离——这些全是 qiankun 加的能力，裸 single-spa 要自己实现。
- 说 qiankun 只支持 JS entry——HTML entry 恰恰是它相对 single-spa 最具代表性的增强。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> single-spa 是微前端框架，提供路由分发和生命周期规范；Qiankun 基于 single-spa，增加了 JS 沙箱、CSS 隔离、HTML Entry、预加载等能力；Qiankun 更易用，适合快速落地；single-spa 更灵活但需要自己封装；两者都不限定构建工具。同时要避免认为 Qiankun 和 single-spa 完全独立。

---

<a id="FB-26-SC-A-017"></a>
### FB-26-SC-A-017：微前端与 Monorepo 如何结合

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、Monorepo、依赖、复用、构建
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明微前端与 Monorepo 结合的优势和实践。

**参考答案**：

微前端解决运行时集成，Monorepo 解决代码组织，两者结合用得好可以"鱼与熊掌兼得"：**代码共享的便利 + 独立交付的能力**。

**典型结构**：

```text
repo/
  apps/
    shell/          # 基座
    order/          # 子应用（独立构建产物）
    user/           # 子应用
  packages/
    ui/             # 公共组件库（发包或 workspace 引用）
    utils/
    contracts/      # 契约类型/事件协议
```

**结合要点**：

1. **共享走发包，不走源码直连**：子应用引用公共包必须用构建产物（workspace 链接 + 构建后入口），禁止 `import '../../order/src/xxx'` 这种跨应用源码引用——一旦直连，独立部署边界就被焊死。
2. **独立构建与部署**：每个子应用有独立 pipeline，产物独立上传、注册表独立指向版本；Monorepo 不等于统一发版。
3. **构建提速**：用 Turborepo/Nx 的缓存与 affected 检测，只构建变更影响的包；公共包变更自动触发依赖方验证。
4. **版本基线统一**：框架与组件库版本在 workspace 层面用 catalog/overrides 约束，天然缓解公共依赖冲突。
5. **契约层前置**：跨应用事件/props 类型放 `packages/contracts`，各应用依赖同一份定义，变更即类型报错。
6. **可选增强**：同仓场景用 Module Federation 把组件库以 remote 形式共享，免去"改个组件全仓发版"。

**何时不该用 Monorepo**：团队归属不同部门且权限要隔离、仓库规模已拖慢工具链且不愿投入 Turborepo 类基建、子应用有独立开源/外发诉求——这些场景多仓库 + npm 包更合适。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：Monorepo 管理共享包、组件库、工具函数，子应用独立包、统一代码规范、CI、依赖版本 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 把 Monorepo 当成微前端的替代品或对立面——它俩一个管代码组织、一个管运行时集成，是正交的。
- 在 Monorepo 里纵容跨应用源码 import——共享是方便了，但 A 应用改一行代码 B 应用产物就变了，独立部署失效。
- Monorepo 里统一构建统一发布——丧失了微前端的独立交付价值，只是把巨石搬进了 workspace。
- 不上构建缓存/编排工具：仓库一大每次 CI 全量构建，所有团队的交付速度被最慢的应用拖住。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> Monorepo 管理共享包、组件库、工具函数，子应用独立包；统一代码规范、CI、依赖版本；子应用可独立部署，也可通过 affected 构建提速；公共依赖放在 workspace root，子应用通过 workspace 协议引用；结合 Module Federation 在 Monorepo 内共享远程模块。同时要避免Monorepo 与微前端概念混淆。

---

<a id="FB-26-PE-A-017"></a>
### FB-26-PE-A-017：微前端下的资源预加载策略

**题型**：性能优化题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、预加载、性能、加载时机、带宽
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计微前端子应用的资源预加载策略，平衡性能与带宽。

**参考答案**：

预加载的本质是**用闲置带宽换切换速度**，设计核心是"预加载谁、何时加载、加载多少"，以及明确的刹车机制。

**触发策略（按准确度从高到低）**：

1. **意图触发（最准）**：用户 hover 菜单项、focus 导航、进入某父路由时 preload 目标子应用——命中率高、浪费少；
2. **权限/角色触发**：登录后根据用户角色预加载其高频使用的 1-2 个子应用（管理员的审批应用、运营的报表应用）；
3. **空闲触发**：`requestIdleCallback` 或 qiankun `prefetch: true` 在浏览器空闲时下载其余子应用资源——只下载不执行；
4. **行为预测**：基于历史访问路径统计（从 A 切到 B 的概率 70%），动态调整预加载名单，需要埋点数据支撑。

**资源分层**：

- 预加载内容应只含子应用 entry 与首屏 chunk，不包含其懒加载路由包——预加载不是把整个应用提前下载完；
- 公共依赖（共享的 React/组件库）本身首屏已加载，不在预加载范围。

**刹车机制（比策略本身更重要）**：

- 网络感知：`navigator.connection.effectiveType` 为 2G/3G 或 `saveData: true` 时关闭预加载；
- 数量上限：同时预加载的子应用不超过 2-3 个，超出排队；
- 低优先级：preload/prefetch 的优先级必须低于当前页面所需资源，绝不抢占首屏带宽；
- 度量验证：上线后对比"预加载命中率"与"切换耗时改善"，命中率低的名单及时下线——预加载错了就是纯浪费。

**qiankun 落地**：`start({ prefetch: true })` 默认空闲预加载全部；生产环境建议传函数自定义，只保留高价值子应用。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：基于路由预加载、基于权限预加载 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- `prefetch: 'all'` 上线即全量预加载——首屏带宽被十几个子应用挤占，当前应用反而变慢。
- 预加载后立即执行：把"提前下载"做成"提前挂载"，多个子应用同时初始化，内存和主线程一起爆。
- 不看网络环境：移动 4G/省流模式下照样预加载几百 KB，用户流量被白白消耗。
- 从不度量命中率：预加载名单上线后没人看数据，一年过去名单里的应用早下线了还在预加载 404。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 基于路由预加载；基于权限预加载；基于空闲预加载；CDN 预热；避免预加载过多导致带宽浪费和主线程阻塞。同时要避免一次性预加载所有子应用。

---

<a id="FB-26-CO-B-011"></a>
### FB-26-CO-B-011：微前端的四种基本集成方式

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、集成、iframe、Web Components、MF
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请列举微前端的四种集成方式及其适用场景。

**参考答案**：

微前端的四种基本集成方式：

1. **iframe 嵌入**
   - 方式：用 iframe 加载子应用页面，浏览器天然提供 JS/CSS/DOM 完全隔离；
   - 优点：实现最简单、隔离最强、技术栈零要求；
   - 缺点：路由不同步（刷新丢状态）、弹窗被裁剪、通信靠 postMessage、资源不共享；
   - 适用：嵌入第三方/不可信系统、完全无法改造的老系统。

2. **路由分发 + 运行时集成（应用级）**
   - 方式：基座按 URL 前缀匹配并动态加载子应用（single-spa、qiankun、micro-app）；
   - 优点：体验接近单页应用、支持沙箱隔离、子应用独立部署；
   - 缺点：需要处理 JS/样式隔离、公共依赖、通信等集成复杂度；
   - 适用：中后台多业务聚合、多团队协作，是目前最主流的方式。

3. **Web Components（组件级）**
   - 方式：子应用封装成 Custom Element，宿主直接用 `<my-app>` 标签引用，Shadow DOM 提供隔离；
   - 优点：浏览器标准、框架无关、组件粒度灵活；
   - 缺点：无内置路由/生命周期调度、全局依赖共享需自己解决、portal 组件有坑；
   - 适用：跨框架分发业务组件、设计系统。

4. **Module Federation（模块级）**
   - 方式：各应用独立构建，运行时通过 remoteEntry 动态互相 import 模块，shared 机制共享依赖；
   - 优点：粒度最细、依赖共享最自然、remote 发版 host 免重构；
   - 缺点：强绑定构建工具、不提供隔离；
   - 适用：同技术栈下共享组件/工具库、低耦合应用组合。

选型速记：要隔离选 iframe，要体验选路由分发，要组件复用选 Web Components 或 MF。


**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：iframe、Web Components 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为四种方式互斥只能选一种——实际项目常组合使用（qiankun 调度 + MF 共享组件 + iframe 嵌老系统）。
- 把 Module Federation 当应用级方案：用它承载整个子应用的路由与隔离，超出其设计边界。
- 忽略"组件级 vs 应用级"的粒度差异：用 Web Components 包整个应用却抱怨没有路由调度——调度本就不在它的职责内。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> iframe；Web Components；Module Federation；路由分发；选择依据。同时要避免所有场景都用 iframe。

---

<a id="FB-26-SC-A-018"></a>
### FB-26-SC-A-018：微前端中的异常边界如何设计

**题型**：场景设计题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、异常边界、降级、基座、子应用
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计微前端基座对子应用异常的捕获和降级机制。

**参考答案**：

异常边界设计要覆盖子应用的三类失败：**加载失败、运行时崩溃、持续异常**，每类都有明确的兜底动作。

**1. 加载失败（entry 拉取/解析/执行失败）**

- 基座捕获加载异常（qiankun `addGlobalUncaughtErrorHandler` 或注册时的 `lifeCycles.error`）；
- 在子应用容器内渲染**容器级兜底 UI**：提示文案 + 重试按钮 + 错误码，基座布局、导航、其他子应用不受影响；
- 重试策略：指数退避，连续失败 N 次后停止自动重试，展示"稍后再试"。

**2. 运行时崩溃（mount 后 JS 报错）**

- 子应用内部 Error Boundary 兜底局部组件；
- 基座监听全局 error/unhandledrejection，归因到具体子应用和版本上报；
- 崩溃到无法恢复时，基座卸载该子应用并替换为兜底 UI，**不卸载其他子应用**——容器隔离保证了爆炸半径。

**3. 持续异常（熔断与自动降级）**

- 按子应用统计错误率/白屏率，超阈值自动熔断：隐藏该应用入口 + 导航上标记维护中；
- 有版本切换能力的直接切回上一个稳定版本（注册表改入口，秒级），并告警到应用 owner；
- 熔断要有恢复机制：探测新版本/手动恢复，避免永久关闭。

**设计要点**：

- 兜底 UI 由基座统一实现（保持体验一致），子应用可自定义文案；
- 错误上报必须带：子应用名、版本、当前 URL、trace_id——没有版本号的错误在微前端里几乎不可定位；
- 用户对"一个模块坏了"的容忍度远高于"整站坏了"——异常边界的价值就是把前者变成产品的常态。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：基座包裹子应用加载器，捕获加载和渲染异常、异常时显示占位 UI 或重试按钮 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 子应用加载失败导致基座白屏——容器没有兜底，异常穿透到了基座渲染层。
- 加载失败无限自动重试——子应用 entry 404 时每秒打一次请求，错误监控被刷爆。
- 上报不带版本和子应用标识——线上错误几千条，不知道哪个应用哪个版本发的，无法定位也无法问责。
- 熔断后没有恢复路径：应用修好了但入口还被藏着，需要人工找平台组放出来。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 基座包裹子应用加载器，捕获加载和渲染异常；异常时显示占位 UI 或重试按钮；记录子应用名、版本、错误堆栈；不影响其他子应用运行；严重时通知运维并自动回滚版本。同时要避免子应用异常导致基座白屏。

---

<a id="FB-26-CP-A-004"></a>
### FB-26-CP-A-004：微前端落地后的持续治理措施

**题型**：综合开放题
**难度**：🔵 进阶
**岗位层级**：中级 / 高级
**面试知识域**：26 微前端
**标签**：微前端、治理、版本、质量、演进
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明微前端上线后应建立哪些治理机制。

**参考答案**：

微前端上线只是开始，没有持续治理的系统会在一两年内退化成分布式单体。治理机制按五块建立：

**1. 资产与版本治理**

- 子应用注册表是单一事实来源：应用清单、owner、版本、依赖清单、健康状态全部可查；
- 定期盘点：识别长期不发版（可能已废弃）的应用并走下线流程，识别版本漂移过大的依赖。

**2. 依赖与技术栈治理**

- 组织级依赖基线（框架、组件库、监控 SDK 版本窗口）+ CI 门禁自动检查；
- 大版本升级走 RFC：影响面评估、迁移窗口、先后顺序、验收标准，升级完成度有看板；
- 新技术栈引入走 ADR 评审，防止技术栈无限碎片化。

**3. 契约治理**

- 跨应用契约（事件、props、全局状态 schema、API）集中登记，变更必须兼容或走废弃流程；
- 契约测试进双方 CI，破坏契约的变更在发版前拦截，而不是线上互相甩锅。

**4. 质量与体验治理**

- 子应用质量分：错误率、加载性能、体验一致性走查、测试覆盖率，低于阈值限制灰度或要求整改；
- 设计系统与组件库有 owner 团队，体验走查纳入发版 checklist。

**5. 组织机制**

- 明确的治理角色：平台组或跨团队架构委员会，有实权（能阻断发版）而不只是写文档；
- 定期架构复盘：跨应用依赖热点、集成故障案例、技术债清单，输出整改项并跟踪；
- 度量治理成效：跨应用直连数、契约违规数、依赖漂移度——治理本身也要被度量。

一句话：治理的本质是**用自动化（CI 门禁、契约测试、看板）替代自觉**，多团队规模下任何靠自觉的约定都会失效。



**评分维度**：
- 问题理解与分析（35%）：是否抓住核心矛盾
- 方案设计（45%）：子应用注册表和版本管理、公共依赖升级 RFC 和迁移窗口 等关键点
- 落地与优化（20%）：是否考虑监控、回滚、演进

**常见错误**：

- 认为治理是"上线后出问题再说"——等踩坑才补治理，此时跨应用耦合已经积重难返。
- 治理只有文档没有自动化：规范写得再好，没有 CI 卡点就等于没有规范。
- 只管技术不管资产：废弃子应用永不下线，新人不知道哪些应用还活着，维护成本持续膨胀。
- 治理角色无实权：架构委员会只能"建议"，各团队照旧各行其是，治理形同虚设。


**延伸追问**：
- 如果候选人答对了，可追问：能否举一个你实际项目中遇到的具体例子，并说明当时的取舍？
- 如果候选人答错了，可引导：如果从“稳定性、可维护性、性能”三个维度再看，你还会补充哪些点？

**相关题目**：
- 暂无

**参考资源**：
- [Micro Frontends](https://micro-frontends.org)
- [Module Federation](https://webpack.js.org/concepts/module-federation/)

**口头回答版**：
> 子应用注册表和版本管理；公共依赖升级 RFC 和迁移窗口；子应用质量评分与下线规则；跨子应用接口和事件契约维护；定期复盘集成问题和技术债。同时要避免上线后无人管理。

---





















