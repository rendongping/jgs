# gen-sd-2 批次：基础/进阶级系统设计题（SD，B+A）

> 域 29 数据与状态管理 5 题（B×3 + A×2）、域 30 可观测性 5 题（B×3 + A×2）、
> 域 23 包管理与供应链安全 5 题（B×2 + A×3）、域 22 部署与 SRE 5 题（B×2 + A×3）。
> 占位序号每域各自从 901 递增，合并时由 scripts/ib-merge-batches.js 重编号。

---

### FB-29-SD-B-901：设计中小型 React 应用的全局状态方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：29 数据与状态管理
**标签**：状态管理、React Query、Zustand、Redux、状态分类
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
一个 20 人团队维护的中小型 React 中后台应用（约 50 个页面），目前所有状态（包括接口返回的列表数据）都放进 Redux，导致模板代码膨胀、缓存与失效逻辑重复。请重新设计一套全局状态方案，说明状态如何分类、每类状态由什么方案承载、目录结构如何组织、团队规范如何约束。

**参考答案**：

核心思路：按"状态的来源与职责"分类承载，而不是用一个 Store 装所有状态。

1. **状态分类与选型**：
   - **服务端状态**（列表、详情、字典，约占 70-80%）：交给 React Query / SWR，自带缓存、请求去重、失效重取、轮询，不需要手写 loading/error。
   - **全局客户端状态**（当前用户偏好、主题、语言、全局弹窗）：用一个轻量 Zustand store，按业务域拆 slice。
   - **URL 状态**（筛选条件、分页、当前 tab）：放 `useSearchParams`，可分享、可回退、刷新不丢。
   - **局部 UI 状态**（弹窗开关、hover、草稿输入）：就近 `useState` / `useReducer`，不上提。
   - **表单状态**：React Hook Form 管理表单内部状态，提交成功后才进入其他层。

2. **为什么不用 Redux 管一切**：服务端状态的真相在服务端，放进 Redux 要自己维护缓存、失效、乐观更新、去重，等于重复造一个 React Query，还容易出现双份数据不一致。

3. **目录结构**：

```text
src/
  stores/            # Zustand，按业务域拆分，如 useUserPrefsStore.ts
  queries/           # React Query hooks，按资源拆分，如 useOrders.ts
  pages/             # 页面，局部状态就近放在组件内
```

4. **团队规范**：
   - 服务端数据一律走 query hooks，禁止手动 dispatch 存进全局 store。
   - 全局 store 只放"跨页面共享且非服务端"的状态，新增字段需在 CR 中说明理由。
   - mutation 成功后用 `queryClient.invalidateQueries` 失效相关 queryKey，而不是手动改缓存。

**评分维度**：
- 状态分类合理，能区分服务端/客户端/URL/局部状态（35%）
- 选型有依据，能说明为什么不是 Redux 管一切（25%）
- 规范与目录结构可落地（20%）
- 知道 queryKey、失效等关键细节（10%）
- 能说出反模式与风险（10%）

**常见错误**：
- 把接口返回的列表数据也塞进全局 store，手动维护 loading/error，和缓存层形成双份数据源，翻页后两处分数据不一致。
- 全局 store 按页面拆得过细，跨页面共享时互相 import，形成循环依赖。
- queryKey 不包含筛选参数，切换筛选条件后读到上一个条件的旧缓存。

**延伸追问**：
- 如果候选人答对了，可追问：页面规模涨到 200 个、团队扩到 60 人时，这套方案哪个环节会先撑不住？
- 如果候选人答错了，可引导：用户信息接口返回的数据，算服务端状态还是客户端状态？放 Redux 会带来什么问题？

**相关题目**：
- [FB-29-CO-B-002 全局状态和局部状态有什么区别](#FB-29-CO-B-002)
- [FB-29-CO-B-009 Redux、Zustand、React Query 分别解决什么问题](#FB-29-CO-B-009)
- [FB-29-SD-A-001 如何设计一个大型列表页的状态管理](#FB-29-SD-A-001)

**参考资源**：
- [TanStack Query 官方文档](https://tanstack.com/query/latest)
- [Zustand 官方文档](https://zustand.docs.pmnd.rs/)

**口头回答版**：
> 我会按状态来源分类承载：接口数据是服务端状态，交给 React Query 管缓存和失效，不进全局 store；真正的全局客户端状态比如主题、语言用 Zustand；筛选分页放 URL；弹窗开关这类局部 UI 状态就近 useState。目录上 stores 和 queries 分开，规范上约定服务端数据一律走 query hooks，mutation 成功后 invalidate 对应 queryKey。核心观点就是不要用 Redux 管一切，服务端状态放全局 store 等于重复造缓存层，还容易双份数据不一致。

---

### FB-29-SD-B-902：设计 SPA 的登录态与用户信息状态管理方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：29 数据与状态管理
**标签**：状态管理、登录态、token、路由守卫、React Query
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
为一个 SPA 设计登录态与用户信息管理方案，要求覆盖：token 存哪里、页面刷新后如何恢复登录态、路由守卫怎么实现、token 过期后如何处理（含并发请求场景）。

**参考答案**：

1. **token 存储**：
   - 优先 httpOnly + Secure + SameSite 的 Cookie，JS 读不到，天然防 XSS 窃取。
   - 若必须存 localStorage（如跨域前后端分离），要意识到 XSS 即可窃取，需配合严格的 CSP 与输入转义。
   - 配套 refresh token 轮换机制，access token 短有效期。

2. **状态分层**：token 是"凭证"，不放进业务状态树；用户信息（昵称、权限、角色）本质是服务端状态，用 React Query 的 `['me']` query 管理，App 启动时拉取一次并缓存。

3. **刷新恢复**：首屏渲染前先请求 `/api/me`：返回 200 正常进入；返回 401 跳登录页并在 query 里带 `redirect` 参数，登录成功后跳回。

4. **路由守卫**：在路由层统一做（如 React Router 的 loader / 路由守卫组件），loading 期间渲染骨架屏，避免"先闪现页面再跳登录"。

5. **token 过期与并发处理**：在 fetch/axios 响应拦截器里遇 401 先尝试 refresh，成功后重放原请求；失败清空本地状态跳登录。并发场景用 Promise 缓存保证只刷新一次：

```ts
let refreshing: Promise<void> | null = null;

async function ensureRefresh(): Promise<void> {
  refreshing ??= doRefreshToken().finally(() => {
    refreshing = null;
  });
  return refreshing;
}

// 响应拦截器中
async function onResponse401(retry: () => Promise<Response>) {
  await ensureRefresh();      // 并发 401 共享同一次刷新
  return retry();
}
```

**评分维度**：
- token 存储方案能说出安全取舍（30%）
- 用户信息按服务端状态管理而非手动持久化（25%）
- 刷新恢复与路由守卫流程完整（25%）
- 并发 401 只刷新一次的细节（20%）

**常见错误**：
- 把用户信息 JSON 序列化存进 localStorage 当"持久化"，管理员在后台改了权限，前端还显示旧权限，越权菜单照样渲染。
- 每个页面各自判断登录态，逻辑分散在十几个组件里，漏判的页面接口 401 后直接白屏。
- 多个并发请求同时收到 401 时各自调一次 refresh 接口，后到的刷新使先签发的 refresh token 作废，连锁把用户登出。

**延伸追问**：
- 如果候选人答对了，可追问：refresh token 也被盗用了怎么办？如何设计轮换与重放检测？
- 如果候选人答错了，可引导：用户信息放 localStorage 和服务端拉取，权限变更时两种方案分别是什么表现？

**相关题目**：
- [FB-29-CO-B-001 什么是客户端状态和服务端状态](#FB-29-CO-B-001)
- [FB-29-SC-P-003 如何设计前端权限状态与路由联动](#FB-29-SC-P-003)

**参考资源**：
- [OWASP - JSON Web Token Security](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html)
- [MDN - Set-Cookie 的 HttpOnly 属性](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Set-Cookie)

**口头回答版**：
> token 优先放 httpOnly Cookie，JS 读不到可以防 XSS 窃取；如果必须 localStorage 就要配 CSP。用户信息不进全局 store，它是服务端状态，用 React Query 的 'me' query 管。首屏先拉 /api/me，401 就带 redirect 跳登录；路由守卫统一做，loading 时给骨架屏防闪烁。过期处理走响应拦截器：遇 401 先 refresh 再重放原请求，关键是并发场景用一个共享的 Promise 保证只刷新一次，不然多个请求同时 refresh 会把用户连锁登出。

---

### FB-29-SD-B-903：设计一个多步骤表单向导的状态管理方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：29 数据与状态管理
**标签**：状态管理、表单、React Hook Form、持久化、向导
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
设计一个 5 步的开户向导表单：每步有独立校验，支持上一步/下一步，中途刷新浏览器已填数据不丢失，最后一步统一提交。请说明状态如何组织、校验如何分层、草稿如何持久化。

**参考答案**：

1. **单一草稿对象**：整个向导共享一份 draft，由顶层 `useReducer` 或 Zustand 管理：

```ts
interface WizardDraft {
  step: number;
  version: 1;
  data: {
    baseInfo?: BaseInfo;
    contact?: Contact;
    assets?: Assets;
    risk?: Risk;
    confirm?: Confirm;
  };
}
```

2. **本步校验与全局校验分层**：每步表单用 React Hook Form 管理内部状态与即时校验；点"下一步"时先触发本步校验，通过则把本步数据合并进 draft 再跳步；点"上一步"时用 draft 中已有数据作为 `defaultValues` 回填，保证不丢。

3. **刷新恢复**：draft 每次变化后防抖（如 500ms）写入 `sessionStorage`（刷新保留、关闭标签页清除），key 里带 `version` 字段；进入向导时检测草稿存在则询问"是否继续上次填写"。

4. **最终提交**：提交前对全部步骤做一次整表校验（服务端规则可能跨字段），若某步失效则跳回第一个出错的步骤并高亮；提交成功后**立即清除草稿**，防止下次进入带出旧数据。

5. **边界**：草稿中绝不持久化密码、短信验证码等敏感字段；文件上传类字段只保存已上传成功后的远端 ID。

**评分维度**：
- 单一 draft 集中管理、步骤间共享的设计（30%）
- 本步校验与整表校验分层清晰（25%）
- 刷新恢复方案与敏感字段处理（25%）
- 提交后清理、跳回出错步骤等体验细节（20%）

**常见错误**：
- 每一步点"下一步"就把数据 POST 到服务端"暂存"，用户中途放弃后服务端留下大量无主脏数据，还要额外做清理任务。
- 草稿存全局 store 但提交成功后忘了清空，用户下次打开向导自动带出上次的内容，造成信息误用。
- 步骤间用路由跳转且各步状态只存在组件内，点"上一步"组件重新挂载，已填数据全部丢失。

**延伸追问**：
- 如果候选人答对了，可追问：如果向导需要在两个标签页同时打开，草稿冲突怎么处理？
- 如果候选人答错了，可引导：为什么整表校验不能只在最后一步的服务端做？用户填到第 5 步才发现第 2 步有错是什么体验？

**相关题目**：
- [FB-29-CO-B-008 表单状态为什么要单独管理](#FB-29-CO-B-008)
- [FB-29-SC-P-002 如何处理前端表单复杂状态](#FB-29-SC-P-002)

**参考资源**：
- [React Hook Form 官方文档 - 多步骤表单](https://react-hook-form.com/advanced-usage#WizardFormFunnel)
- [MDN - Window.sessionStorage](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/sessionStorage)

**口头回答版**：
> 整个向导共享一个 draft 对象，放顶层 useReducer 或 Zustand，里面记当前步和每步的数据。每一步内部用 React Hook Form 管校验，点下一步先过本步校验再合并进 draft，点上一步用 draft 回填，保证不丢。draft 防抖写 sessionStorage，刷新能恢复，进页面时问用户是否继续上次填写。最后提交前做一次跨步骤的整表校验，失败跳回第一个出错的步骤。两个关键细节：敏感字段不进草稿，提交成功后必须清空草稿。

---

### FB-29-SD-A-904：设计前端状态持久化层（刷新恢复、版本迁移、多标签页）

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：29 数据与状态管理
**标签**：状态管理、持久化、localStorage、IndexedDB、版本迁移
**出现频率**：高频
**预计回答时长**：15-20 分钟

**题目描述**：
设计一套前端状态持久化方案：用户偏好、筛选条件、表单草稿刷新后要恢复；密码、临时 loading、接口缓存绝不能持久化。要求支持数据结构升级后的版本迁移，以及多标签页下的同步策略。

**参考答案**：

1. **白名单持久化**：用 persist 中间件（zustand/persist、redux-persist）的 `partialize` 显式挑选字段，默认不持久化，新增字段需明确加入白名单：

```ts
import { persist, createJSONStorage } from 'zustand/middleware';

const useStore = create<AppState>()(
  persist(
    (set) => ({ /* state */ }),
    {
      name: 'app-store',
      version: 3,
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ theme: s.theme, filters: s.filters }),
      migrate: (persisted: any, version) => {
        if (version < 2) persisted.filters = migrateFiltersV1toV2(persisted.filters);
        if (version < 3) persisted.theme = persisted.theme === 'darkblue' ? 'dark' : persisted.theme;
        return persisted;
      },
    },
  ),
);
```

2. **存储介质分级**：localStorage 存长期偏好（5MB 上限，同步 API）；sessionStorage 存会话级草稿；IndexedDB 存大体积数据（编辑器内容、离线数据）。同步读写大块数据会阻塞主线程，这是选 IndexedDB 的硬理由。

3. **版本迁移**：持久化结构带 `version`，rehydrate 时按版本号逐级跑 migrate 函数升级到最新结构；迁移抛异常时捕获并丢弃旧数据回退到初始状态，而不是让应用崩溃。

4. **健壮性**：读取处必须 try-catch（脏数据、JSON 损坏）；写入要处理隐私模式 / 配额超限的 `QuotaExceededError`；敏感字段（token、密码、身份证）绝不落盘，必须落盘时加密且密钥不进存储。

5. **多标签页**：监听 `storage` 事件或用 `BroadcastChannel` 同步偏好类状态；对草稿类状态要定义冲突策略——last-write-wins，或在检测到另一标签页有更新草稿时提示用户选择，避免静默覆盖。

**评分维度**：
- 白名单机制与敏感字段隔离（25%）
- 存储介质选型能说出容量/同步性/阻塞的差异（25%）
- 版本迁移与异常降级方案完整（25%）
- 多标签页同步与冲突策略（15%）
- 代码示例正确可用（10%）

**常见错误**：
- 默认全量持久化整个 store，token、弹窗开关、接口原始响应全写进 localStorage，既不安全也让 rehydrate 后 UI 状态错乱（如弹窗刷新后自动弹出）。
- 数据结构升级后不做版本迁移，老用户本地存的是旧结构，rehydrate 后字段缺失，页面直接运行时报错。
- `JSON.parse(localStorage.getItem(key))` 不包 try-catch，用户手动改坏或写入中断留下半截 JSON，首屏白屏。

**延伸追问**：
- 如果候选人答对了，可追问：持久化数据需要在多设备间同步（Web 与 App）时，这套方案要改什么？
- 如果候选人答错了，可引导：localStorage 是同步 API，往里面写 4MB 的编辑器内容会发生什么？

**相关题目**：
- [FB-29-CO-P-025 如何处理跨组件、跨页面的状态共享与持久化](#FB-29-CO-P-025)
- [FB-29-SC-P-004 前端如何处理多标签页状态同步](#FB-29-SC-P-004)

**参考资源**：
- [Zustand persist 中间件文档](https://zustand.docs.pmnd.rs/integrations/persisting-store-data)
- [MDN - Storage API / QuotaExceededError](https://developer.mozilla.org/zh-CN/docs/Web/API/Storage_API)

**口头回答版**：
> 持久化的第一原则是白名单，用 persist 中间件的 partialize 显式挑字段，默认不落盘，token、密码、临时 UI 状态绝不持久化。介质分级：偏好放 localStorage，会话草稿放 sessionStorage，大体积数据放 IndexedDB，因为 localStorage 是同步 API，写大块会卡主线程。存储结构带 version，结构升级时逐级跑 migrate，迁移失败捕获异常回退初始状态而不是崩掉。多标签页用 storage 事件或 BroadcastChannel 同步，草稿类要定义冲突策略，不能静默互相覆盖。

---

### FB-29-SD-A-905：设计实时运维仪表盘的数据状态方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：29 数据与状态管理
**标签**：状态管理、React Query、WebSocket、轮询、实时数据
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
设计一个运维监控仪表盘，约 20 个图表卡片：各卡片数据来自不同接口，有的需要 10 秒轮询，有的通过 WebSocket 推送更新；每张卡片可单独配置时间范围、单独手动刷新；页面切后台时不应继续请求。请设计数据层方案。

**参考答案**：

1. **每卡片独立 query**：每张卡片对应一个 React Query，`queryKey` 包含卡片 ID 与时间范围（`['metric', cardId, range]`），时间范围变化自然命中新缓存；轮询用 `refetchInterval` 按卡片单独配置，并设置 `refetchIntervalInBackground: false`，页面隐藏时自动暂停。

2. **单一 WebSocket 连接 + 主题订阅**：全局只建一条 WS，按卡片订阅 topic；收到推送后直接 `queryClient.setQueryData` 更新对应卡片缓存，让"推送"和"轮询"落到同一份缓存上，互为兜底——WS 断线时轮询仍在工作。

3. **全局控制**：顶部时间范围切换 → `invalidateQueries({ queryKey: ['metric'] })`，所有卡片按各自策略重取；单卡手动刷新只 invalidate 该卡片的完整 queryKey。

4. **性能与资源控制**：
   - 卡片懒加载：进入视口才启动轮询/订阅（IntersectionObserver），离开视口暂停。
   - `document.visibilitychange` 时 WS 降频或挂起，回前台立即补拉一次。
   - WS 断线指数退避重连（1s、2s、4s…上限 30s），重连成功后对订阅的 queryKey 做一次 invalidate 补齐断档期数据。

5. **错误处理**：单卡片接口失败只影响该卡片，显示局部重试按钮，不拖垮整个仪表盘。

**评分维度**：
- 卡片级缓存与 queryKey 设计（30%）
- 推送与轮询落到同一份缓存的架构（25%）
- 页面可见性与视口懒加载等性能控制（25%）
- 单卡故障隔离与断线补偿（20%）

**常见错误**：
- 设计一个总接口一次性返回全部 20 张卡片的数据，任一后端指标接口变慢就拖垮整个仪表盘，且无法单卡刷新、单卡配置时间范围。
- 每张卡片各自 `new WebSocket()`，20 个连接把浏览器对单域名的连接数和服务器连接资源双双打满。
- 轮询不检测页面可见性，用户挂着十几个后台标签页，服务端持续承受无效请求。

**延伸追问**：
- 如果候选人答对了，可追问：推送频率高达每秒上百条时，UI 渲染如何不被拖垮（节流、批处理、跳帧）？
- 如果候选人答错了，可引导：WS 推送和轮询如果各存一份数据，同一张卡片两个数据源怎么保证一致？

**相关题目**：
- [FB-29-SC-P-005 前端如何处理服务端推送状态](#FB-29-SC-P-005)
- [FB-29-SD-A-001 如何设计一个大型列表页的状态管理](#FB-29-SD-A-001)

**参考资源**：
- [TanStack Query - Disabling/Pausing Queries](https://tanstack.com/query/latest/docs/framework/react/guides/disabling-queries)
- [MDN - Page Visibility API](https://developer.mozilla.org/zh-CN/docs/Web/API/Page_Visibility_API)

**口头回答版**：
> 每张卡片一个独立的 React Query，queryKey 带卡片 ID 和时间范围，轮询间隔按卡片配置，页面切后台自动暂停。WebSocket 全局只开一条，按 topic 订阅，推送到了直接 setQueryData 写进对应卡片的缓存——关键是推送和轮询落同一份缓存，WS 断了轮询还能兜底。全局改时间范围就 invalidate 整个 metric 前缀，单卡刷新只 invalidate 自己。性能上卡片进视口才启动轮询，WS 断线指数退避重连，重连后补一次 invalidate 把断档数据拉齐。单卡失败只显示局部重试，不影响整屏。

---

### FB-30-SD-B-901：设计一个前端埋点 SDK（PV、点击、曝光、停留时长）

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：埋点、SDK 设计、IntersectionObserver、sendBeacon、事件委托
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
设计一个前端埋点 SDK，支持 PV、点击、元素曝光、页面停留时长四类事件。要求：对业务代码侵入小、不阻塞页面渲染、页面关闭时数据不丢失。

**参考答案**：

整体分层：采集层 → 处理层（补充公共字段）→ 缓冲队列 → 批量上报。

1. **公共字段**：每条事件由处理层统一补齐 `appId`、`uid`、`sessionId`、`url`、`referrer`、`ts`、事件唯一 ID，业务侧只传事件名和自定义参数。

2. **PV 采集**：SPA 下重写 `history.pushState` / `history.replaceState` 并监听 `popstate`，覆盖编程式跳转与前进后退；hash 路由应用监听 `hashchange`。

3. **点击采集**：在 `document` 上用**事件委托**监听 click，读取元素上的 `data-track` 属性决定是否上报，动态渲染的元素无需逐个绑定：

```ts
document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest('[data-track]');
  if (el) track('click', { id: el.getAttribute('data-track') });
}, true);
```

4. **曝光采集**：用 IntersectionObserver，元素可见比例 ≥ 50% 且持续 500ms 才记一次曝光，滑出视口计时作废；同元素同一会话只报一次（上报后 unobserve）。

5. **停留时长**：记录 `visibilitychange` 的 hidden/visible 时间戳对，页面隐藏即结算一段时长；最终离开时用 `navigator.sendBeacon` 上报兜底（beforeunload 里的同步/异步 fetch 会被浏览器取消）。

6. **可靠性与性能**：事件先进内存队列，满 N 条或间隔 T 秒批量 flush；上报失败写 localStorage 待恢复后补发；SDK 异步加载（`async` 脚本），任何异常 try-catch 静默，绝不影响业务。

**评分维度**：
- 四类事件的正确采集方式（35%）
- 事件委托、IntersectionObserver 等低侵入低消耗手段（25%）
- 批量队列、sendBeacon 的可靠性设计（25%）
- 公共字段与 SDK 异常隔离（15%）

**常见错误**：
- 曝光统计用 scroll 事件 + `getBoundingClientRect` 逐元素计算，长列表滚动时每帧触发强制同步布局，主线程明显掉帧。
- 点击埋点给每个按钮单独 `addEventListener`，列表项动态渲染后新元素全部漏埋。
- 停留时长只在 `beforeunload` 里发一个普通 `fetch`，页面关闭时请求被浏览器直接取消，时长数据大量丢失。

**延伸追问**：
- 如果候选人答对了，可追问：曝光事件量太大（长列表几百个元素）怎么降成本？
- 如果候选人答错了，可引导：为什么 `sendBeacon` 在页面关闭场景比 fetch 可靠？它有什么限制（体积、无法读响应）？

**相关题目**：
- [FB-30-CO-B-013 什么是前端埋点](#FB-30-CO-B-013)
- [FB-30-EN-A-014 前端埋点方案对比](#FB-30-EN-A-014)

**参考资源**：
- [MDN - Intersection Observer API](https://developer.mozilla.org/zh-CN/docs/Web/API/Intersection_Observer_API)
- [MDN - Navigator.sendBeacon()](https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon)

**口头回答版**：
> SDK 分采集、处理、缓冲、上报四层。PV 靠重写 pushState/replaceState 加监听 popstate 覆盖 SPA 跳转；点击用 document 上的事件委托读 data-track 属性，动态元素不用单独绑定；曝光用 IntersectionObserver，可见 50% 且持续 500ms 才算，一次会话只报一次；停留时长用 visibilitychange 结算，页面关闭时用 sendBeacon 兜底发送。事件先进内存队列批量上报，失败落 localStorage 补发，SDK 异步加载、全程 try-catch，绝不能拖垮业务。

---

### FB-30-SD-B-902：设计前端 PV/UV 统计方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：埋点、PV、UV、session、SPA 路由
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
为一个 SPA 站点设计 PV/UV 统计方案。要求回答：SPA 下如何准确统计 PV、UV 用什么标识用户、session 如何划分、如何避免重复计数，以及与第三方统计（如 GA）数据对不上时如何解释。

**参考答案**：

1. **PV 采集**：SPA 只在入口 HTML 加载时产生一次"真实"页面请求，路由跳转必须补埋——重写 `history.pushState` / `replaceState` 并监听 `popstate`；纯 hash 路由的页面注意 `hashchange` 与 `popstate` 会**同时触发**，要只选其一统计，否则一次跳转记两条 PV。仅 query 变化的跳转是否记新 PV，需与业务约定统一口径。

2. **UV 标识**：
   - 匿名访客：首次访问下发 `deviceId`（cookie 或 localStorage，有效期一年），作为设备 UV。
   - 登录用户：关联 `userId`，同时保留 deviceId，统计口径区分"设备 UV"和"账号 UV"，口径必须在埋点文档里写死。

3. **session 划分**：30 分钟无操作切新 `sessionId`，用于计算跳出率、访问深度；sessionId 随每次 PV 上报，由前端生成、服务端校准。

4. **防重复与防刷**：服务端按 `(uvId, url, 分钟级窗口)` 对异常高频请求去重；刷新页面记新 PV（这是 PV 的定义）但 UV 不变。

5. **与第三方统计差异**：自建统计与 GA 差 5-15% 属正常，原因包括埋点 SDK 被广告拦截插件拦截、session 划分口径不同（GA4 默认 30 分钟但事件模型不同）、SPA 路由补埋覆盖不全。排查时先对齐口径，再抽样对比单页面数据。

**评分维度**：
- SPA 下 PV 补埋的完整性与去重（30%）
- UV 标识体系与口径定义（25%）
- session 划分规则（20%）
- 能解释统计差异的归因思路（15%）
- 防刷与服务端去重意识（10%）

**常见错误**：
- 只在 `index.html` 加载时计一次 PV，SPA 内部所有路由跳转全部漏记，报表 PV 只有真实量的零头。
- 拿 `userId` 当 UV 唯一标识，未登录访客完全无法统计，登录前访问也丢失归因。
- hash 路由页面同时监听 `hashchange` 和 `popstate`，两者都会被触发，一次跳转记成两次 PV。

**延伸追问**：
- 如果候选人答对了，可追问：无痕模式下 cookie/localStorage 受限，UV 会虚高，如何量化这个误差？
- 如果候选人答错了，可引导：为什么同一个用户换浏览器、清 cookie 后会被算成两个 UV？这属于口径问题还是 bug？

**相关题目**：
- [FB-30-CO-B-013 什么是前端埋点](#FB-30-CO-B-013)
- [FB-30-SC-A-014 如何处理前端高频埋点/性能数据上报不阻塞业务](#FB-30-SC-A-014)

**参考资源**：
- [MDN - History API](https://developer.mozilla.org/zh-CN/docs/Web/API/History_API)
- [Google Analytics - 会话定义](https://support.google.com/analytics/answer/9191807)

**口头回答版**：
> PV 在 SPA 下要补埋路由：重写 pushState/replaceState、监听 popstate；hash 路由注意 hashchange 和 popstate 会同时触发，只能选一个，否则重复计数。UV 分两层：匿名访客下发 deviceId 算设备 UV，登录后关联 userId 算账号 UV，口径写进文档。session 按 30 分钟无操作切分，用于算跳出率。服务端再按 uvId + url + 时间窗口去重防刷。和 GA 对不上很正常，先对齐 session 口径和路由补埋覆盖，再考虑广告拦截插件的损耗。

---

### FB-30-SD-B-903：设计前端接口耗时与慢请求监控方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：30 可观测性
**标签**：监控、接口耗时、慢请求、聚合上报、性能
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
设计一个前端接口监控方案：统计每个接口的耗时分布、成功率、状态码分布，能回答"哪个接口在哪个页面变慢了"。要求控制上报流量，不给监控服务端造成基数爆炸。

**参考答案**：

1. **统一打点**：在 fetch/axios 拦截器中记录：`url`（**模板化**，`/order/123456` → `/order/:id`）、`method`、HTTP 状态码、业务错误码、耗时（`performance.now()` 起止）、所在页面路由、traceId（与后端链路串联）。

2. **耗时口径**：拦截器统计的是"发起到响应体接收完"的完整耗时；需要拆解排队、DNS、TTFB 时，用 `PerformanceResourceTiming` 对慢请求补充细粒度瀑布数据。

3. **客户端轻聚合**：不逐条裸报——客户端按 1 分钟窗口对 `(url模板, status)` 聚合出 `count / sum / max / p90 近似值`，窗口结束批量上报聚合结果，流量降一到两个数量级。

4. **慢请求单独全量上报**：耗时超阈值（如 3s）的请求不走聚合，单独全量上报并附带 resource timing、页面、用户网络类型（`navigator.connection.effectiveType`），保证慢样本可下钻分析。

5. **告警与看板**：服务端按接口维度出 p50/p95/p99 与错误率，按页面维度下钻；p95 突增或错误率超阈值触发告警。区分 4xx（多为前端参数问题）、5xx（后端故障）、网络超时（客户端环境）三类，告警路由给不同负责人。

**评分维度**：
- URL 模板化与字段设计（30%）
- 客户端聚合降流量的思路（25%）
- 慢请求全量上报 + resource timing 下钻（25%）
- 错误分类与告警设计（20%）

**常见错误**：
- 直接上报带业务 ID 的原始 URL（`/order/123456`），每个 URL 都成独立时间序列，监控存储的 cardinality 爆炸，聚合查询直接超时。
- 只统计业务封装的 request 发出的请求，漏掉图片、静态资源、第三方 SDK 发起的请求，CDN 故障时监控一片空白。
- 把 4xx、5xx、网络超时统一算"失败"，前端参数 bug 和后端宕机混在一起，告警无法路由给对的人。

**延伸追问**：
- 如果候选人答对了，可追问：如何在客户端低成本地近似计算 p95，而不是把全部样本传回服务端？
- 如果候选人答错了，可引导：拦截器里统计的耗时，包含了 TCP 建连和 SSL 握手吗？如果业务说"接口慢"，怎么区分是网络慢还是服务端处理慢？

**相关题目**：
- [FB-30-CO-B-003 前端常见的错误类型有哪些？分别如何捕获](#FB-30-CO-B-003)
- [FB-30-SD-A-001 设计一个前端监控体系](#FB-30-SD-A-001)

**参考资源**：
- [MDN - PerformanceResourceTiming](https://developer.mozilla.org/zh-CN/docs/Web/API/PerformanceResourceTiming)
- [MDN - NetworkInformation.effectiveType](https://developer.mozilla.org/zh-CN/docs/Web/API/NetworkInformation/effectiveType)

**口头回答版**：
> 在 fetch/axios 拦截器统一打点，记 URL 模板、状态码、耗时、页面路由和 traceId——URL 必须模板化，把 /order/123 归一成 /order/:id，不然 cardinality 爆炸。上报不逐条裸发，客户端按一分钟窗口聚合 count、sum、max，批量上报；超过 3 秒的慢请求单独全量上报，附 resource timing 和网络类型，方便下钻。服务端按接口出 p95/p99 和错误率告警，并且把 4xx、5xx、超时分开归类，因为它们的负责人完全不同。

---

### FB-30-SD-A-904：设计前端用户行为轨迹（面包屑）回放方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：30 可观测性
**标签**：监控、行为轨迹、breadcrumb、错误定位、隐私合规
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
设计前端"用户行为面包屑"系统：JS 报错发生时，能还原用户报错前的操作序列（页面跳转、点击、输入行为、接口调用），帮助复现问题。要求常态下零上报开销、不泄露用户隐私。

**参考答案**：

1. **环形缓冲区常驻内存**：只记录不上报——内存中维护一个固定容量（如 100 条）的环形队列，每条事件含类型、时间戳、摘要，写满覆盖最旧记录。常态零网络开销。

2. **采集源**：
   - 路由变化（页面级轨迹）。
   - 点击：事件委托，记录元素的**语义化描述**（`data-track` 值 > 文本截断 > 短 CSS 选择器路径），节流 300ms。
   - console 输出与 warn/error。
   - fetch/XHR 请求：URL 模板、状态码、耗时——**只记元信息，不记 body**。
   - 页面可见性切换。

3. **触发上报**：错误捕获（onerror / unhandledrejection / ErrorBoundary）时把缓冲区快照随错误事件一起上报；用户主动点击"反馈问题"时也附带。Sentry 的 Breadcrumbs 即此模式。

4. **隐私合规**：输入框只记录"在 X 字段发生了输入"，绝不记录输入值；URL 与元素文本按白名单脱敏（手机号、身份证、token 正则过滤）；提供全局开关支持"不追踪"模式。

5. **健壮性**：SDK 自身所有采集逻辑包 try-catch，初始化失败静默降级；序列化时防循环引用；单条事件体积裁剪（如摘要最长 200 字符）。

**评分维度**：
- 环形缓冲、错误触发才上报的零开销设计（30%）
- 采集源覆盖度与元素语义化描述质量（25%）
- 隐私脱敏与合规设计（25%）
- SDK 异常隔离与体积控制（20%）

**常见错误**：
- 面包屑事件实时逐条上报，流量成本翻几倍，而它在不出错时毫无价值——正确做法是内存缓冲、出错才随错误快照上报。
- 记录输入框的完整输入值，把密码、身份证号写进日志平台，直接造成合规事故。
- 点击事件只记 `tagName`，轨迹里全是"点击了 DIV、点击了 SPAN"，无法定位是哪个按钮，等于白记。

**延伸追问**：
- 如果候选人答对了，可追问：跨页面的轨迹如何串联（页面跳转后缓冲区怎么保留）？
- 如果候选人答错了，可引导：如果缓冲区只有 100 条，一个疯狂滚动触发了大量事件的页面会把关键点击冲掉，怎么办（分类配额、按类型限流）？

**相关题目**：
- [FB-30-EN-A-012 如何设计一个前端日志采集 SDK](#FB-30-EN-A-012)
- [FB-30-CD-B-007 手写一个前端异常捕获与上报函数](#FB-30-CD-B-007)

**参考资源**：
- [Sentry - Breadcrumbs](https://docs.sentry.io/platforms/javascript/enriching-events/breadcrumbs/)
- [MDN - Element.closest()](https://developer.mozilla.org/zh-CN/docs/Web/API/Element/closest)

**口头回答版**：
> 核心是环形缓冲区：内存里留最近 100 条行为事件，常态只记录不上报，零网络开销。采集路由、点击、console、接口元信息四类。点击用事件委托，记 data-track 或短选择器这种语义化描述，不能只记 tagName。出错时把缓冲区快照随错误一起上报，Sentry 的 Breadcrumbs 就是这个模式。隐私是红线：输入框只记"发生了输入"不记值，手机号身份证正则脱敏。SDK 自身全部 try-catch，挂了也不能影响业务。

---

### FB-30-SD-A-905：设计电商转化漏斗的埋点与看板方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：30 可观测性
**标签**：埋点、转化漏斗、事件模型、数据治理、对账
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
为电商"浏览商品 → 加入购物车 → 提交订单 → 支付成功"的转化漏斗设计埋点方案。要求回答：事件模型如何设计、参数规范如何治理、漏斗各步骤如何串联归因、如何保证数据准确能与后端订单对账。

**参考答案**：

1. **统一事件模型**：每条事件 `{ event, ts, uid, sessionId, page, properties }`；命名规范"对象_动作"：`product_view / cart_add / order_submit / pay_success`；属性蛇形命名（`order_id`），类型与枚举值在埋点平台注册字典。

2. **漏斗串联**：每个会话的漏斗步骤带同一 `sessionId`，进入漏斗时生成 `funnelId` 贯穿全程，服务端按 `(funnelId, 步骤顺序)` 串联归因；关键步骤携带业务 ID（`order_id`、`sku_id`），可下钻到具体单据。

3. **前后端埋点分工**：浏览、加购、点击是**行为**用前端埋点；支付成功这类**事实**以后端事件为准（支付回调落库后由服务端上报），前端回调页埋点只作参考——用户支付后直接杀进程，前端事件必然漏报。

4. **参数治理**：埋点平台维护事件字典（名称、属性、类型、负责人、上线版本），新增/变更走审批；SDK 启动时拉取 schema，开发环境对未注册事件报错、生产环境降级为告警；schema 演进带 `schemaVersion`。

5. **准确性与对账**：
   - 防重复：提交按钮点击后置灰 + 事件级 `eventId` 服务端去重。
   - 失败与成功分开埋：`order_submit` 与 `order_submit_success` 是两个事件，库存不足不计入转化。
   - 每日跑前端漏斗数据与后端订单流水对账，差异超阈值告警；灰度期新旧埋点双写对比。

**评分维度**：
- 事件模型与命名规范（25%）
- funnelId/sessionId 的串联归因设计（25%）
- 关键事实节点以后端为准的意识（25%）
- 字典治理、防重、对账机制（25%）

**常见错误**：
- 支付成功靠前端回调页面埋点，用户支付完直接杀进程或网络中断，漏斗末端数据永远系统性偏低，且无法与财务对账。
- 事件属性没有字典约束，同一个字段有人传 `order_id` 有人传 `orderId` 还有人传 `orderID`，看板聚合永远对不上。
- 按钮一点击就记"下单成功"，库存不足、校验失败的也计入转化，转化率虚高，误导业务决策。

**延伸追问**：
- 如果候选人答对了，可追问：跨端（H5 跳进小程序完成支付）漏斗怎么串联？
- 如果候选人答错了，可引导：加购到下单的转化率突然跌了一半，如何用这套埋点体系区分是埋点丢了还是业务真的跌了？

**相关题目**：
- [FB-30-CO-P-024 前端可观测与业务埋点的关系](#FB-30-CO-P-024)
- [FB-30-EN-A-014 前端埋点方案对比](#FB-30-EN-A-014)

**参考资源**：
- [GrowingIO - 埋点事件设计规范](https://docs.growingio.com/)
- [Segment - Tracking Plan](https://segment.com/docs/protocols/tracking-plan/)

**口头回答版**：
> 事件模型统一为 event、ts、uid、sessionId、page、properties，命名"对象_动作"，属性蛇形，全部注册到埋点平台的字典里。漏斗靠 funnelId 加 sessionId 串联，关键步骤带 order_id 能下钻到单据。最重要的原则是分工：浏览加购是行为，前端埋；支付成功是事实，以后端事件为准，不然用户杀进程漏斗末端永远偏低。准确性上，按钮防重复点击加 eventId 去重，成功失败分开埋，每天和后端订单流水对账。属性没有字典约束的话，order_id 和 orderId 混用，看板肯定对不上。

---

### FB-23-SD-B-901：设计团队内部 npm 包的发布流程与版本策略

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

### FB-23-SD-B-902：设计公司内部工具函数库的打包与发布方案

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

### FB-23-SD-A-903：设计 React 组件库的按需加载与产物方案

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

### FB-23-SD-A-904：设计 pnpm Monorepo 多包的版本联动与发布编排方案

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

### FB-23-SD-A-905：设计内部 npm 包的弃用与平滑迁移方案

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

### FB-22-SD-B-901：设计纯静态 SPA 的灰度发布与秒级回滚方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：22 部署与 SRE
**标签**：灰度发布、CDN、版本化部署、回滚、一致性哈希
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
一个纯静态 SPA，构建产物为 `index.html` + 一批带 hash 的静态资源，托管在 OSS + CDN。请设计灰度发布方案：让 5% 的用户访问新版本、其余用户保持旧版本，出问题能秒级回滚。

**参考答案**：

1. **产物版本化**：每次构建输出到独立目录（如 `/releases/v1.2.3/`），静态资源文件名带内容 hash、配长期缓存；`index.html` 是"版本指针"，**不缓存**（`no-cache`）。新旧版本产物在 OSS 上长期共存，这是快速回滚的前提。

2. **入口分流**：用户请求 HTML 时由边缘函数 / 网关按规则决定返回哪个版本的 `index.html`：
   - 白名单（内部账号、测试组）直接进新版；
   - 其余按 `userId` 或匿名 ID 做一致性 hash 取模，命中 5% 进入新版；
   - 命中后种下版本 cookie，保证**版本粘性**——同一用户在整个灰度期内始终访问同一版本。

3. **阶梯放量**：5% → 30% → 100%，每档设置观察期（如 2 小时），盯错误率、白屏率、核心业务指标，达标才进入下一档。

4. **回滚**：网关/边缘函数的分流配置切回旧版本 HTML 即完成回滚——一次配置变更，秒级生效，无需重新构建或重新上传。OSS 上保留最近 N 个版本目录作为回滚目标。

5. **配套细节**：灰度期间 HTML 必须回源或极短 TTL，防止 CDN 把灰度版 HTML 缓存给全量用户；前后端接口保持版本兼容（新版前端调用旧版 API 不能炸）。

**评分维度**：
- 版本化产物 + HTML 指针式切换的架构（30%）
- 一致性 hash 分流与版本粘性（25%）
- 阶梯放量与观察指标（20%）
- 秒级回滚的原理（配置切换而非重新部署）（25%）

**常见错误**：
- 覆盖式部署：新版本直接覆盖 OSS 上的旧文件，回滚只能重新跑一遍构建发布流水线，故障期间白白多出几十分钟。
- 灰度期间 `index.html` 被 CDN 长缓存，分流规则改了用户仍拿到缓存的旧入口，灰度和回滚双双失效。
- 不做版本粘性，同一用户两次刷新落到不同版本，两个版本的 localStorage 数据结构不同，互相污染导致页面错乱。

**延伸追问**：
- 如果候选人答对了，可追问：灰度期间发现新版本 localStorage 写入的数据结构旧版本读不了，如何设计数据迁移与兼容？
- 如果候选人答错了，可引导：为什么静态资源可以永久缓存，而 index.html 必须每次回源？

**相关题目**：
- [FB-22-CO-B-008 灰度发布和 A/B 测试有什么区别](#FB-22-CO-B-008)
- [FB-22-SC-A-011 如何设计前端金丝雀发布方案](#FB-22-SC-A-011)

**参考资源**：
- [MDN - Cache-Control: no-cache](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Cache-Control)
- [AWS - 金丝雀发布与蓝绿部署](https://docs.aws.amazon.com/zh_cn/whitepapers/latest/blue-green-deployments/introduction.html)

**口头回答版**：
> 核心是版本指针架构：每版构建产物放独立目录，静态资源带 hash 永久缓存，index.html 不缓存只当指针。分流在边缘函数或网关做，白名单加 userId 一致性 hash 取模 5%，命中后种 cookie 保证版本粘性，不能让同一用户在两个版本间跳。放量走 5%、30%、100% 阶梯，每档盯错误率和白屏率。回滚就是把分流配置切回旧版 HTML，秒级生效，因为旧版本产物一直在 OSS 上没删。最大的坑是 HTML 被 CDN 缓存，分流规则形同虚设。

---

### FB-22-SD-B-902：设计前端多环境（dev/test/staging/prod）配置与部署方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：22 部署与 SRE
**标签**：多环境、环境变量、配置注入、一次构建多处部署
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
前端项目需要在 dev、test、staging、prod 四套环境部署，各环境的 API 域名、功能开关、第三方 key 都不同。请设计多环境配置与部署方案，并说明"一次构建、多处部署"与"每个环境分别构建"的取舍。

**参考答案**：

1. **两种模式与取舍**：
   - **构建时注入**：每环境一个 `.env` 文件（如 Vite 的 `.env.production`），`import.meta.env` 编译期替换，各环境分别构建。优点是简单、产物确定；缺点是 staging 测的包和 prod 发的包不是同一个产物。
   - **运行时注入**：只构建一份产物，环境差异放在 HTML 引入的 `/config.js`（挂载到 `window.__CONFIG__`）或容器启动时由 entrypoint 渲染进 HTML。staging 验证通过的产物原样推到 prod，实现真正的"测什么发什么"。需要完整测试流背书、产物可溯源的严肃发布流程应选运行时注入。

2. **配置分层**：构建期常量（包名、版本号）走 env；环境差异（API 域名、开关）走运行时 config；**密钥绝不进前端**——前端一切配置都是公开的，第三方 key 只能是公开型 key（如地图 SDK 的浏览器端 key）。

3. **工程纪律**：代码中禁止出现 `location.hostname.includes('test')` 之类的环境判断分支，一切环境差异必须从配置读取；新增环境只需要加一份配置，不改代码。

4. **本地开发**：`.env.local` 覆盖默认值且不进 git；提供 mock 开关指向 mock server。

**评分维度**：
- 两种注入模式的原理与取舍（35%）
- 配置分层与密钥红线（25%）
- 禁止代码内环境判断的规范（20%）
- 本地开发体验设计（10%）
- 方案完整可落地（10%）

**常见错误**：
- 代码里写 `if (location.hostname.includes('test'))` 判断环境，新增环境时漏改一处，生产环境走了 test 分支直接出事故。
- 把后端服务密钥、数据库连接串写进 `.env.production`，打包后任何用户在 DevTools 里都能看到，造成密钥泄露。
- 每个环境分别构建但测试只测 staging 的包，prod 构建参数有差异（如 sourcemap、压缩级别），出现"测的不是发的"，问题在 prod 才暴露。

**延伸追问**：
- 如果候选人答对了，可追问：运行时注入的 `/config.js` 被 CDN 缓存住，切换环境后配置不生效怎么办？
- 如果候选人答错了，可引导：docker 镜像里打死了 API 域名，同一份镜像能同时部署到 staging 和 prod 吗？

**相关题目**：
- [FB-22-CO-B-001 什么是 CI/CD？前端 CI/CD 流水线通常包含哪些阶段](#FB-22-CO-B-001)
- [FB-22-SC-A-012 基于 OSS 托管前端静态资源，如何设计多环境、多版本的发布架构](#FB-22-SC-A-012)

**参考资源**：
- [Vite - 环境变量与模式](https://cn.vitejs.dev/guide/env-and-mode)
- [12-Factor App - Config](https://12factor.net/zh_cn/config)

**口头回答版**：
> 两种模式：构建时注入用 env 文件，每个环境单独构建，简单但 staging 测的和 prod 发的不是同一产物；运行时注入只构建一次，环境差异放 /config.js 或容器启动时渲染进 HTML，staging 验证过的产物原样推 prod，严肃发布流程应该选这个。配置分三层：构建期常量、环境差异、本地覆盖。两条红线：密钥绝不进前端配置，因为前端一切公开；代码里禁止 hostname 判断环境，差异只能走配置。

---

### FB-22-SD-A-903：设计前端静态资源的缓存策略体系

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：22 部署与 SRE
**标签**：HTTP 缓存、CDN、Cache-Control、内容哈希、Service Worker
**出现频率**：高频
**预计回答时长**：15-20 分钟

**题目描述**：
设计前端静态资源的缓存策略体系：HTML、带 hash 的 JS/CSS、图片字体、无 hash 的第三方资源分别用什么缓存策略？版本更新如何让所有用户立即生效？灰度发布期间缓存如何处理？引入 Service Worker 后要注意什么？

**参考答案**：

1. **按资源类型分层**：
   - `index.html`：`Cache-Control: no-cache`（每次回源做 ETag 协商验证，内容没变才 304）——它是版本入口，必须随时能拿到最新。
   - 带内容 hash 的 JS/CSS/图片/字体：`max-age=31536000, immutable`，内容变则文件名变，可放心永久缓存。
   - 无 hash 的第三方资源（如外链 SDK）：短 `max-age`（小时/天级）+ SRI 完整性校验。

2. **"永久缓存 + 秒级更新"机制**：内容变化 → 文件名 hash 变化 → HTML 中的引用 URL 变化 → 用户拉新 HTML 自然拿到新资源。旧资源无人问津自然过期，无需主动清理。

3. **CDN 协同**：CDN 以完整 URL（含 hash 文件名）为缓存键，hash 资源回源 TTL 可设很长；**发布时只需刷新 HTML 路径的 CDN 缓存**（或 HTML 本就回源），无需对海量 hash 资源做 purge。

4. **灰度期间**：灰度版与正式版 HTML 不能共用缓存键——要么灰度 HTML 强制回源，要么缓存键带上版本分流维度；否则 CDN 会把灰度版 HTML 缓存后发给全量用户。

5. **Service Worker 风险**：SW 若预缓存了旧 HTML 且更新策略不当（无 `skipWaiting`、无版本校验），会劫持请求让用户永远拿不到新版本。SW 自身脚本的 HTTP 缓存必须短或 no-cache，并设计"检测到新版本提示用户刷新"的更新通道。

**评分维度**：
- 四类资源的缓存头配置正确（30%）
- 永久缓存 + 秒级更新机制的原理（25%）
- CDN 缓存键与灰度期处理（25%）
- Service Worker 的更新风险认知（20%）

**常见错误**：
- `index.html` 也配长缓存，发版后用户长期拿到旧入口；更糟的是回滚也不生效，故障被缓存放大。
- 文件名不带 hash 却配 `max-age` 一年，内容更新后只能全网 purge CDN 并指望用户清缓存，实际上大量用户长期停留在旧版本。
- Service Worker 全量预缓存但没设计更新通道，旧 SW 持续劫持请求，发新版本永远激活不了，只能让用户手动清站点数据。

**延伸追问**：
- 如果候选人答对了，可追问：`no-cache` 和 `no-store` 的区别是什么？为什么 HTML 用 `no-cache` 而不是 `no-store`？
- 如果候选人答错了，可引导：HTML 协商缓存返回 304 的代价是什么？为什么说这个代价比"拿不到新版本"小得多？

**相关题目**：
- [FB-22-CO-B-004 HTTP 缓存与 CDN 缓存有什么区别？如何刷新缓存](#FB-22-CO-B-004)
- [FB-22-EN-B-007 前端部署为什么要给 JS/CSS 加 hash](#FB-22-EN-B-007)

**参考资源**：
- [MDN - HTTP 缓存](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Caching)
- [web.dev - Content-hash 与长期缓存](https://web.dev/articles/love-your-cache?hl=zh-cn)

**口头回答版**：
> 分四层：HTML 是版本入口，配 no-cache 每次回源协商，必须随时能拿到最新；带内容 hash 的 JS/CSS/图片配 max-age 一年加 immutable，内容变文件名就变，放心永久缓存；无 hash 的第三方资源短缓存加 SRI。这样内容更新带动文件名和 HTML 引用一起变，实现永久缓存加秒级更新。CDN 按完整 URL 做缓存键，发布只需刷新 HTML 路径。灰度期关键是灰度版 HTML 不能被 CDN 缓存后发给全量。引入 Service Worker 要特别小心，旧 SW 没有更新通道会永远劫持请求，用户根本拿不到新版本。

---

### FB-22-SD-A-904：设计前端 Feature Flag（功能开关）系统的接入方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：22 部署与 SRE
**标签**：Feature Flag、灰度、配置下发、首屏、技术债治理
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
设计前端 Feature Flag 系统：支持按用户白名单/百分比灰度开关功能、支持测试人员本地覆盖、配置可动态下发、页面加载时新旧功能 UI 不闪烁，并说明开关的全生命周期治理。

**参考答案**：

1. **配置下发**：用户登录后 flag 集合随用户配置接口下发，首屏关键 flag **内联进 HTML**（同步可用）；其余 flag 走独立 config 接口，带版本号/ETag，轮询或长轮询增量更新。动态配置与规则引擎分离：下发的是数据（flag 名、百分比、白名单），求值逻辑固定在 SDK 里。

2. **求值规则**：客户端按规则求值——白名单命中 > 百分比（`userId` 一致性 hash 取模，同一用户结果稳定）> 默认值。**绝不现场 `Math.random()`**，否则同一用户每次刷新体验不一致。

3. **防闪烁**：首屏渲染依赖的 flag 必须在渲染前同步就绪（内联或阻塞式拉取）；非关键路径的 flag 允许异步加载后生效，但组件要处理"flag 未就绪"的中间态，避免先渲染旧 UI 再跳变。

4. **本地覆盖**：URL 参数（`?ff_newSearch=1`）或 DevTools 面板强制覆盖，写入 sessionStorage 仅本会话生效，测试人员可自助验证，不影响线上求值结果。

5. **统一封装与治理**：

```ts
const showNewSearch = useFlag('new-search'); // 内部完成求值 + 曝光打点
```

`useFlag` 统一上报各分支曝光，支撑按分支对比指标；每个 flag 登记 owner 与过期时间，全量后限期删除代码分支，防止 flag 债堆积。

**评分维度**：
- 首屏内联 + 异步分层的下发设计（25%）
- 一致性 hash 求值、禁用随机（25%）
- 防闪烁的中间态处理（20%）
- 本地覆盖的测试体验（10%）
- flag 生命周期治理（owner/过期/清理/曝光打点）（20%）

**常见错误**：
- flag 配置走异步接口，页面先用默认值渲染出旧版 UI，配置返回后跳变成新版，用户看到明显的界面"闪现"。
- 用 `Math.random()` 现场决定用户进哪个分支，同一用户每次刷新看到的界面都不一样，bug 反馈完全无法复现。
- 开关全量后 `if (flag)` 分支永久留在代码里，几十层嵌套没人敢删，成为团队最重的技术债之一。

**延伸追问**：
- 如果候选人答对了，可追问：前端 flag 和后端接口的灰度如何对齐（同一用户前后端看到的功能必须一致）？
- 如果候选人答错了，可引导：为什么百分比灰度要用 userId 做 hash 而不是随机数？如果用户未登录没有 userId 怎么办（设备 ID 兜底）？

**相关题目**：
- [FB-22-SC-A-011 如何设计前端金丝雀发布方案](#FB-22-SC-A-011)
- [FB-22-CO-A-018 如何设计前端灰度放量策略](#FB-22-CO-A-018)

**参考资源**：
- [Martin Fowler - Feature Toggles](https://martinafowler.com/articles/feature-toggles.html)
- [OpenFeature 规范](https://openfeature.dev/)

**口头回答版**：
> 下发分两层：首屏关键 flag 内联进 HTML 同步可用，其余走 config 接口带版本号增量拉取。求值规则固定在 SDK 里，白名单优先、然后 userId 一致性 hash 取模对百分比，绝对不能用 Math.random，不然同一用户每次刷新都不一样。防闪烁的关键是首屏依赖的 flag 必须在渲染前就绪，异步 flag 要有未就绪中间态。测试人员用 URL 参数本地覆盖，写 sessionStorage 不影响线上。治理上每个 flag 有 owner 和过期时间，useFlag 统一打曝光点支撑分支对比，全量后限期删分支，不然 flag 债会压垮代码库。

---

### FB-22-SD-A-905：设计前端资源加载失败的检测与降级方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：22 部署与 SRE
**标签**：降级、ChunkLoadError、CDN 容灾、错误捕获、监控
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
设计前端资源加载失败的检测与降级方案，覆盖三个场景：CDN 故障导致静态资源加载失败、发版后旧页面引用的 chunk 已被删除（ChunkLoadError）、非关键资源（图片、第三方 SDK）加载超时。要求故障可被监控告警。

**参考答案**：

1. **检测层**：
   - 资源加载错误（script/link/img）**不冒泡**，`window.addEventListener('error', handler, true)` 必须用捕获阶段才能收到，并与 JS 运行时错误区分（`e.target` 是元素则为资源错误）。
   - 动态 `import()` 的 catch 捕获 `ChunkLoadError`。
   - 接口与关键资源用 `AbortController` 实现超时控制。

2. **ChunkLoadError（发版漂移）**：检测到后自动刷新页面拉取新 HTML——但要**限制重试次数**（如 sessionStorage 计数，最多 2 次），新版本身也加载失败时停住并提示用户，避免刷新死循环。更根本的缓解：发布平台保留最近 N 版的旧 chunk 文件，不让旧 HTML 引用悬空。

3. **CDN 降级**：主 CDN 域名资源加载失败时，运行时切换 `publicPath` 到备用 CDN / 源站重试加载；入口 HTML 内的关键 script 配 `onerror` 内联兜底，把备用地址写进同一张 HTML，不依赖额外请求。

4. **非关键资源分级降级**：图片失败给占位图 + 重试；第三方 SDK（客服、统计）加载失败静默降级并上报，绝不能阻塞首屏；核心监控 SDK 走独立域名，避免与业务 CDN 同时挂导致"故障了还看不见"。

5. **监控闭环**：资源失败按域名、文件、版本聚合上报；CDN 维度失败率突增告警（区分 CDN 故障与发布问题）；降级动作本身也打点，量化容灾生效情况。

**评分维度**：
- 资源错误捕获阶段的正确认知（25%）
- ChunkLoadError 的刷新降级 + 死循环防护 + 旧 chunk 保留（30%）
- CDN 主备切换方案（25%）
- 监控闭环与故障归因（20%）

**常见错误**：
- 发版时立刻删除旧版 chunk 文件，正在浏览旧 HTML 的用户点击路由触发懒加载，拿到 404 直接白屏。
- ChunkLoadError 后无限制自动刷新，新版本本身部署异常时用户陷入刷新死循环，还会把服务端 QPS 打高。
- 只注册非捕获阶段的 `window.onerror`，资源加载错误不冒泡，CDN 大面积故障时监控完全没有数据。

**延伸追问**：
- 如果候选人答对了，可追问：如何验证降级方案真的有效（故障演练、混沌工程）？
- 如果候选人答错了，可引导：`window.onerror` 和 `window.addEventListener('error', fn, true)` 收到的资源错误事件有什么区别？

**相关题目**：
- [FB-22-EN-A-012 前端如何实现自动回滚](#FB-22-EN-A-012)
- [FB-22-CO-B-003 CDN 是什么？在前端部署中起什么作用](#FB-22-CO-B-003)

**参考资源**：
- [MDN - error 事件的捕获与资源错误](https://developer.mozilla.org/zh-CN/docs/Web/API/Window/error_event)
- [webpack - publicPath 运行时配置](https://webpack.js.org/guides/public-path/#on-the-fly)

**口头回答版**：
> 检测层先纠正一个认知：资源加载错误不冒泡，必须在捕获阶段监听 error 事件才能收到，动态 import 的失败走 catch。三个场景分别处理：ChunkLoadError 自动刷新拉新 HTML，但 sessionStorage 计数最多两次防死循环，更根本的是发布平台保留最近几版旧 chunk；CDN 故障时运行时切换 publicPath 到备用 CDN 重试，关键 script 的备用地址内联在 HTML 里；非关键资源分级降级，图片给占位图，第三方 SDK 失败静默上报，监控 SDK 要走独立域名。最后资源失败按域名和版本聚合告警，降级动作本身也打点，形成闭环。

---
