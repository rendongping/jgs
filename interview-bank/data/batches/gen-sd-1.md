# 批次 gen-sd-1 — 基础/进阶级系统设计题（SD-B/SD-A）补梯度

> 域 25 系统架构设计 8 题（B 4 + A 4）、域 26 微前端 6 题（B 3 + A 3）、域 27 性能 6 题（B 3 + A 3）。
> 占位序号各域从 901 起，由 ib-merge-batches.js 统一重编号合并。

### FB-25-SD-B-901：设计一个组件库文档站

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：25 系统架构设计
**标签**：系统设计、组件库、文档站、静态站点、工程化
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
团队自研了一个包含 30 多个组件的 React 组件库，现在需要一个文档站：展示组件介绍、可交互的在线示例、Props/Events API 表格、更新日志，并支持全文搜索。请设计这个文档站的技术方案。

**参考答案**：

1. **需求澄清**（先问清楚再动手）
   - 受众是谁：内部团队还是开源社区？决定是否需要多语言、SEO。
   - 组件库技术栈：React / Vue / 跨框架？决定文档站选型。
   - 示例要求：只需静态展示，还是可在线编辑（CodeSandbox 式）？
   - 是否需要多版本文档（v1 / v2 并存）？

2. **方案设计**
   - **选型**：React 组件库优先选 dumi 或 Storybook；轻量纯文档可用 VitePress。不建议从零自研。
   - **文档与代码同源**：用 MDX 写文档，示例代码块直接 `import` 真实 demo 文件，demo 即源码，避免"文档和代码两张皮"。
   - **API 表格自动生成**：用 `react-docgen-typescript` 从 TS 类型和 JSDoc 注释生成 Props 表格，不写死。
   - **搜索**：小规模用本地索引（如 VitePress 自带 minisearch），开源站可接 Algolia DocSearch。
   - **部署**：SSG 产物推到静态托管 / CDN，跟随组件库发版自动重建。

3. **取舍**
   - 自研 vs 现成框架：自研可控但维护成本高，30 个组件的规模用现成方案收益更大。
   - Storybook 重交互调试，dumi/VitePress 重文档叙事，可两者结合。

4. **衡量指标**
   - 组件文档覆盖率（目标 100%）、API 表格自动化率、站点构建时长、文档页首屏时间。

**评分维度**：
- 需求澄清（25%）：是否先确认受众、技术栈、在线编辑、多版本等边界
- 方案完整性（35%）：是否覆盖选型、demo 与源码同源、API 自动生成、搜索、部署
- 取舍能力（25%）：能否说清自研与现成方案、不同工具的定位差异
- 指标意识（15%）：是否给出可衡量的验收标准

**常见错误**：
- 开口就是"用 VitePress"，不做任何需求澄清，忽略多版本和在线编辑等关键分支。
- 示例代码手写粘进 Markdown，与组件源码脱节，组件改了 demo 不同步。
- API 文档手工维护，组件 props 变更后表格过期。
- 忽略构建性能：几十个 demo 全部打包进一个 bundle，文档站自身又慢又卡。

**延伸追问**：
- 如果候选人答对了，可追问：组件库要同时出 v1/v2 两个大版本的文档，站点结构怎么设计？
- 如果候选人答错了，可引导：demo 代码和组件源码如何保证不脱节？能不能让示例直接引用真实文件？

**相关题目**：
- [FB-25-SD-P-010 如何设计一个可扩展的前端组件库](#FB-25-SD-P-010)
- [FB-25-SD-R-014 设计一个前端组件库/设计系统架构](#FB-25-SD-R-014)

**参考资源**：
- [dumi — 组件库文档工具](https://d.umijs.org/)
- [react-docgen-typescript](https://github.com/styleguidist/react-docgen-typescript)

**口头回答版**：
> 我会先澄清需求：受众是内部还是开源、要不要在线编辑、要不要多版本。选型上 React 组件库优先 dumi 或 Storybook，不自研。关键点是文档与代码同源：MDX 里的示例直接 import 真实 demo 文件，API 表格用 react-docgen-typescript 从类型注释自动生成。搜索小规模用本地索引。部署用 SSG 加 CDN，跟随发版重建。验收指标看文档覆盖率、API 自动化率和构建时长。

---

### FB-25-SD-B-902：设计一个 JSON 配置驱动的表单渲染引擎

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：25 系统架构设计
**标签**：系统设计、表单引擎、JSON Schema、动态渲染、中后台
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
中后台系统有大量增删改查表单页，字段类型固定（输入框、下拉、日期、开关等），但组合多变。请设计一个通过 JSON 配置渲染表单的引擎，要求支持校验、布局，并说明如何处理配置无法表达的复杂场景。

**参考答案**：

1. **需求澄清**
   - 表单复杂度：纯字段堆叠，还是大量联动（选了 A 才显示 B）？联动是配置化设计的分水岭。
   - 数据源：下拉选项是静态枚举还是远程接口？
   - 使用者：前端自己写配置，还是后端/运营下发配置？

2. **方案设计**

```jsonc
// Schema 设计：描述"有什么字段"，不描述"怎么实现"
{
  "fields": [
    { "name": "username", "type": "input", "label": "用户名",
      "props": { "placeholder": "请输入" },
      "rules": [{ "required": true, "message": "必填" }] },
    { "name": "role", "type": "select", "label": "角色",
      "props": { "options": [{ "label": "管理员", "value": "admin" }] } }
  ]
}
```

   - **渲染器**：遍历 fields，通过组件注册表 `components[type]` 映射到真实组件；引擎与组件库解耦。
   - **校验**：rules 转成组件库校验规则；明确校验时机（change / blur / submit）。
   - **逃生舱**：配置表达不了的场景用自定义组件插槽或 `render` 函数，不在 JSON 里塞逻辑字符串。

3. **取舍**
   - 配置化 vs 直接写 JSX：配置化提效明显但表达力有上限，80% 标准表单走配置，20% 复杂表单走逃生舱。
   - JSON 表达力 vs 灵活性：联动如果用 `"visibleWhen": "role === 'admin'"` 字符串表达式，要权衡解析成本与安全隐患（禁止 eval），可用受约束的条件对象 `{ "field": "role", "eq": "admin" }` 代替。

4. **衡量指标**
   - 表单页开发提效倍数、配置覆盖率（多少表单页纯配置实现）、引擎包体积增量。

**评分维度**：
- Schema 设计（30%）：字段模型是否清晰，引擎与组件库是否解耦
- 校验与联动（25%）：是否考虑校验时机、联动的安全表达方式
- 逃生舱设计（25%）：是否明确配置的上限并给出扩展机制
- 需求澄清与指标（20%）：是否先问复杂度边界，是否给出提效度量

**常见错误**：
- Schema 把组件 props 原样平铺进 JSON，字段模型和组件库实现强耦合，换组件库就全废。
- 用字符串表达式 + `eval`/`new Function` 实现联动逻辑，带来 XSS 和不可调试问题。
- 追求"一切皆配置"，不留逃生舱，遇到稍复杂需求就要改引擎源码。
- 忽略校验时机的区分，导致输入过程中频繁报错打断用户。

**延伸追问**：
- 如果候选人答对了，可追问：如果配置由后端下发，如何做版本管理和灰度？
- 如果候选人答错了，可引导：如果有一个字段的选项依赖另外两个字段的值远程查询，你的 Schema 怎么表达？

**相关题目**：
- [FB-25-SD-P-001 设计一个低代码/搭建平台的前端架构](#FB-25-SD-P-001)
- [FB-25-SC-P-014 设计一个支持离线使用的复杂表单系统](#FB-25-SC-P-014)

**参考资源**：
- [Formily — 阿里巴巴表单解决方案](https://formilyjs.org/)
- [JSON Schema 规范](https://json-schema.org/)

**口头回答版**：
> 核心是一个描述字段的 JSON Schema 加一个渲染器：Schema 只管"有什么字段、什么类型、什么校验"，渲染器通过组件注册表映射到真实组件，和组件库解耦。校验要明确 change、blur、submit 时机。联动别用 eval 字符串，用受约束的条件对象。最关键的是逃生舱：配置覆盖不了的 20% 场景走自定义组件插槽，不要追求一切皆配置。指标上看表单页提效倍数和配置覆盖率。

---

### FB-25-SD-B-903：设计一个前端接口数据缓存方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：25 系统架构设计
**标签**：系统设计、缓存、接口缓存、LRU、请求优化
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
一个中后台系统，用户在列表页和详情页之间来回切换，每次返回列表都重新请求接口，体验差且浪费请求。请设计一个前端接口数据缓存方案，说明缓存键设计、失效策略和并发处理。

**参考答案**：

1. **需求澄清**
   - 哪些接口适合缓存：读多写少、对实时性不敏感的数据（字典、配置、列表快照）。
   - 时效性要求：秒级实时（库存）还是分钟级可接受（部门列表）？
   - 是否需要跨页面刷新后仍保留（决定是否只用内存）。

2. **方案设计**
   - **缓存层**：内存 Map 为主，结构为 `{ data, expireAt }`；TTL 按接口数据特性分级。
   - **缓存键**：`url + 排序后的参数序列化`，必须包含所有查询参数，否则分页数据互相污染。
   - **并发去重**：同一 key 请求在途时，后续请求挂到同一个 Promise 上，不重复发请求。
   - **失效策略**：写操作（增删改）成功后主动失效相关 key；读接口遵循 stale-while-revalidate——先返回缓存，后台刷新。

```js
const cache = new Map();
const inflight = new Map();

async function cachedGet(url, params, ttl = 60_000) {
  const key = url + JSON.stringify(params ?? {});
  const hit = cache.get(key);
  if (hit && hit.expireAt > Date.now()) return hit.data;
  if (inflight.has(key)) return inflight.get(key); // 并发去重
  const p = fetch(/* ... */).then((r) => r.json()).then((data) => {
    cache.set(key, { data, expireAt: Date.now() + ttl });
    inflight.delete(key);
    return data;
  });
  inflight.set(key, p);
  return p;
}
```

   - **容量控制**：LRU 淘汰，防止内存无限增长。

3. **取舍**
   - 内存缓存刷新即丢失；localStorage 可持久但有序列化成本、容量 5MB 限制、且不能存敏感数据。
   - 缓存时间越长请求越少，但脏数据风险越高——按业务容忍度分级 TTL。

4. **衡量指标**
   - 接口请求量下降比例、缓存命中率、返回列表页的响应时间。

**评分维度**：
- 缓存键与失效设计（35%）：key 是否含完整参数，写操作是否主动失效
- 并发与边界（25%）：是否处理在途请求去重、LRU 容量控制
- 方案分层（20%）：内存/持久化缓存的边界是否清楚
- 取舍与指标（20%）：TTL 分级依据、命中率度量

**常见错误**：
- 缓存键只用 URL 不带查询参数，第 1 页的数据被当成第 2 页返回。
- 新增/修改数据后不失效相关缓存，用户看到旧数据。
- 把大量业务数据或含用户敏感信息的数据塞进 localStorage。
- 同一接口并发请求各自发一次，列表页进详情再返回瞬间打出多个重复请求。

**延伸追问**：
- 如果候选人答对了，可追问：如果要求刷新页面后缓存仍在，且多标签页之间一致，怎么做？
- 如果候选人答错了，可引导：用户改了数据再返回列表，怎么保证看到最新值？

**相关题目**：
- [FB-27-CO-B-007 HTTP 缓存策略有哪些？强缓存和协商缓存的区别是什么？](#FB-27-CO-B-007)
- [FB-27-PE-A-004 HTTP 缓存中的强缓存和协商缓存有什么区别？](#FB-27-PE-A-004)

**参考资源**：
- [TanStack Query 缓存模型](https://tanstack.com/query/latest/docs/framework/react/guides/caching)
- [SWR  stale-while-revalidate](https://swr.vercel.app/)

**口头回答版**：
> 核心是内存 Map 缓存加 TTL，key 必须是 URL 加完整序列化参数，否则分页会互相污染。在途请求用同一个 Promise 去重。写操作成功后主动失效相关 key，读接口可以 stale-while-revalidate 先返缓存再后台刷新。容量上用 LRU 防内存膨胀。localStorage 能做持久但别存敏感数据。指标看请求量下降和命中率。

---

### FB-25-SD-B-904：设计一个多主题换肤方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：25 系统架构设计
**标签**：系统设计、CSS 变量、主题换肤、Design Token、样式架构
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
公司产品需要支持亮色/暗色主题，未来还可能支持客户定制品牌色。请设计一个前端多主题方案，说明颜色如何组织、如何切换、如何与组件库配合。

**参考答案**：

1. **需求澄清**
   - 切换时机：运行时切换（用户点按钮立即生效）还是构建时确定？决定技术路线。
   - 主题数量与差异度：仅明暗两套，还是每客户一套？影响包体积策略。
   - 是否用了第三方组件库（Ant Design / Element Plus）？主题机制必须对齐。

2. **方案设计**
   - **颜色组织：Design Token 分层**——基础 token（`--blue-6: #1677ff`）→ 语义 token（`--color-primary: var(--blue-6)`）→ 组件 token。组件只引用语义 token，不直接写色值。
   - **运行时切换**：CSS 自定义属性挂在 `:root` / `html[data-theme='dark']` 下，切换只需改 `data-theme` 属性：

```css
:root { --color-bg: #fff; --color-text: #1f2329; }
html[data-theme='dark'] { --color-bg: #1f1f1f; --color-text: #e8e8e8; }
```

```js
document.documentElement.dataset.theme = 'dark';
localStorage.setItem('theme', 'dark'); // 记住选择
```

   - **组件库配合**：Ant Design 5 用 ConfigProvider 的 theme 算法，Element Plus 用 CSS 变量覆盖；自研组件统一消费同一套 token。
   - **首屏防闪烁**：在 HTML 头部内联一小段脚本，渲染前读出本地主题并设置 `data-theme`。

3. **取舍**
   - CSS 变量运行时方案 vs Sass/Less 变量构建时方案：前者切换即时、IE 不支持；后者兼容好但每套主题一份产物。
   - 全量主题 CSS vs 按需：客户定制主题多时，主题包独立加载，避免主包膨胀。

4. **衡量指标**
   - 切换响应时间（应 < 100ms 无刷新）、主题色值硬编码扫描数（目标 0）、首屏无主题闪烁。

**评分维度**：
- Token 分层设计（30%）：是否有基础/语义/组件三层，组件是否只消费语义 token
- 切换机制（25%）：CSS 变量方案是否正确，是否处理首屏闪烁
- 组件库协同（25%）：是否对齐第三方组件库的主题机制
- 取舍与指标（20%）：运行时 vs 构建时的边界是否清楚

**常见错误**：
- 色值硬编码在几百个组件里，换肤时靠全局查找替换，漏改一堆。
- 每套主题打包一份全量 CSS，三种主题主包体积翻三倍。
- 用 JS 遍历 DOM 逐个改 style，切换卡顿且覆盖不了 hover 等伪类。
- 忽略第三方组件库，自己的组件换肤了，表格弹窗还是旧主题。

**延伸追问**：
- 如果候选人答对了，可追问：暗色主题下图片、图表（ECharts）颜色怎么处理？
- 如果候选人答错了，可引导：如果要求页面刷新后主题不闪一下再变，你会在哪个时机设置主题？

**相关题目**：
- [FB-25-SD-R-014 设计一个前端组件库/设计系统架构](#FB-25-SD-R-014)
- [FB-26-CO-B-007 微前端中样式隔离有哪些常见方案？](#FB-26-CO-B-007)

**参考资源**：
- [MDN — CSS 自定义属性](https://developer.mozilla.org/zh-CN/docs/Web/CSS/--*)
- [Ant Design 定制主题](https://ant.design/docs/react/customize-theme-cn)

**口头回答版**：
> 关键是 Design Token 分层：基础色值、语义 token、组件 token 三层，组件只消费语义 token。切换用 CSS 自定义属性，改 html 上的 data-theme 就全局生效，刷新前在 HTML 头部内联脚本读本地存储先设置好，避免闪烁。第三方组件库要对齐它自己的主题机制，比如 AntD 5 的 ConfigProvider。运行时 CSS 变量方案和构建时 Sass 变量方案按兼容性需求取舍。指标看切换耗时和硬编码色值扫描数。

---

### FB-25-SD-A-901：设计一个统一的前端请求层

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：25 系统架构设计、04 计算机网络
**标签**：系统设计、请求封装、拦截器、Token 刷新、错误处理、TypeScript
**出现频率**：高频
**预计回答时长**：15-20 分钟

**题目描述**：
项目中各个页面直接裸调 axios，错误处理五花八门，token 过期就跳登录。请设计一个统一的前端请求层，覆盖鉴权、token 刷新、错误处理、请求取消、loading 管理，并说明类型化方案。

**参考答案**：

1. **需求澄清**
   - 鉴权方式：Cookie Session 还是 Bearer Token？有无 refresh token？
   - 后端错误码体系是否统一？决定错误映射层的设计。
   - 是否需要文件上传/下载、SSE、WebSocket 等非典型请求？

2. **方案设计**
   - **分层**：业务代码只调语义化 API 函数（`getUserList(params)`），不接触 axios；API 层之下是封装好的 http client。
   - **拦截器**：请求拦截注入 token；响应拦截拆包 `{ code, data, message }`，code !== 0 走错误映射。
   - **Token 刷新队列**：401 时只允许一个请求去刷新，其余请求挂起，刷新成功后重放：

```ts
let refreshing: Promise<void> | null = null;
const pending: Array<() => void> = [];

async function on401(retry: () => Promise<any>) {
  if (!refreshing) {
    refreshing = refreshToken().finally(() => { refreshing = null; });
  }
  await refreshing.then(() => new Promise<void>((res) => pending.push(res)));
  // 简化示意：刷新完成后依次重放 pending 中的请求
  return retry();
}
```

   - **错误处理分级**：网络错误/5xx 全局 toast + 上报；业务错误码默认抛给调用方，可配置全局兜底；401 刷新失败才跳登录。
   - **取消与竞态**：页面切换/重复查询用 `AbortController` 取消旧请求，或采用"只认最后一次响应"策略。
   - **类型化**：API 函数显式声明泛型 `get<T>(url): Promise<T>`，高阶方案用 OpenAPI 生成类型。
   - **loading**：默认各调用方自己管；可提供 `useRequest` Hook 统一 loading/data/error 三态。

3. **取舍**
   - 全局 toast 省心但会吞掉业务需要的差异化提示——错误处理必须可按请求覆盖。
   - 自动重试只对幂等的 GET 默认开启，POST 重试需要接口幂等性保证。

4. **衡量指标**
   - 裸调 axios 的代码扫描数（目标 0）、401 导致的异常登出率、接口报错的用户可感知率。

**评分维度**：
- 鉴权与刷新机制（30%）：token 刷新是否有单飞（single-flight）与请求重放
- 错误处理设计（25%）：错误分级、可覆盖性是否合理
- 竞态与取消（20%）：是否处理重复请求、页面切换竞态
- 分层与类型化（15%）：业务与传输解耦、类型方案
- 取舍与指标（10%）：重试幂等性等边界是否有意识

**常见错误**：
- token 过期瞬间五个并发请求各自去刷新，后端把 refresh token 判为重放攻击直接踢下线。
- 响应拦截器里对所有错误一律全局 toast，业务想针对"余额不足"弹引导窗都没机会。
- 对 POST 下单接口做无差别自动重试，弱网重试造成重复下单。
- 快速切换 tab 时旧请求后返回覆盖新数据，页面显示上一次的查询结果。

**延伸追问**：
- 如果候选人答对了，可追问：多个标签页同时 401，刷新逻辑如何避免互相打架？
- 如果候选人答错了，可引导：刷新 token 期间到达的请求应该怎么处理，直接失败吗？

**相关题目**：
- [FB-25-SD-A-002 设计一个支持多终端接入的 BFF 层](#FB-25-SD-A-002)
- [FB-25-CO-A-023 什么是 Circuit Breaker，前端如何配合](#FB-25-CO-A-023)

**参考资源**：
- [axios 拦截器文档](https://axios-http.com/docs/interceptors)
- [AbortController — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/AbortController)

**口头回答版**：
> 核心是分层：业务只调语义化 API 函数，底下是封装的 http client。请求拦截器注入 token，响应拦截器拆包做错误码映射。401 时用单飞模式：只有一个请求去刷新，其余挂起，刷新成功统一重放，失败才跳登录。错误分级：5xx 全局处理，业务错误码抛给调用方可覆盖。取消用 AbortController，快速切换查询只认最后一次响应。类型上用泛型或 OpenAPI 生成。重试只对幂等 GET 默认开。指标看裸调 axios 清零和异常登出率。

---

### FB-25-SD-A-902：设计一个大文件分片上传方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：25 系统架构设计、03 浏览器原理
**标签**：系统设计、大文件上传、分片、断点续传、Web Worker、并发控制
**出现频率**：高频
**预计回答时长**：15-20 分钟

**题目描述**：
产品要求支持上传最大 2GB 的视频文件，要求断网后可续传、相同文件秒传、上传过程有进度条。请设计前端方案，说明分片策略、文件标识计算、并发控制和失败恢复。

**参考答案**：

1. **需求澄清**
   - 文件大小量级、用户网络环境（决定分片大小）。
   - 秒传的判定口径：文件内容 hash 还是"文件名+大小"？
   - 服务端是否已有对应的分片合并接口？前后端契约要先对齐。

2. **方案设计**
   - **分片**：`file.slice()` 切成固定大小片（如 5MB），Blob slice 是引用不复制，不占额外内存。
   - **文件标识**：内容 hash 用 `spark-md5` 增量计算并放进 Web Worker，避免主线程卡死；2GB 全量 hash 太慢时可用"首中尾抽样 + 大小"的弱 hash 折中（有小概率碰撞，需业务可接受）。
   - **上传流程**：① 计算 hash → ② 调"预检"接口，已存在则秒传，返回已上传分片列表则续传 → ③ 并发池上传缺失分片 → ④ 全部完成后调合并接口。
   - **并发控制**：并发池 3-6 个，单分片失败只重试该片，指数退避：

```ts
async function uploadPool(tasks: Chunk[], limit = 4) {
  const queue = [...tasks];
  const workers = Array.from({ length: limit }, async () => {
    while (queue.length) {
      const chunk = queue.shift()!;
      await uploadWithRetry(chunk, 3); // 单片失败重试 3 次
      updateProgress();
    }
  });
  await Promise.all(workers);
}
```

   - **进度条**：已传分片大小之和 / 总大小；断网恢复后从服务端拉已传列表校正进度。

3. **取舍**
   - 分片越大请求数越少但单片失败重传成本高；弱网环境适当调小。
   - 强 hash 准确但大文件耗时；弱 hash 快但有碰撞概率——按业务对"传错文件"的容忍度选。

4. **衡量指标**
   - 上传成功率、弱网重传流量节省比例、2GB 文件 hash 计算耗时、上传期间页面是否可交互。

**评分维度**：
- 分片与 hash 设计（30%）：slice 零拷贝、Worker 算 hash、强弱 hash 取舍
- 流程完整性（30%）：预检/秒传/续传/合并的契约是否闭环
- 并发与恢复（25%）：并发池、单片重试、断网恢复
- 指标意识（15%）：成功率、耗时、页面可用性

**常见错误**：
- 用 `FileReader.readAsArrayBuffer` 把 2GB 文件整个读进内存再分片，直接撑爆标签页内存。
- 在主线程同步算 MD5，大文件计算期间页面完全卡死。
- 一个分片失败就整包重传，弱网下永远传不完。
- 进度条按"请求发出数"算而不是按服务端确认数算，刷新后进度显示错乱。

**延伸追问**：
- 如果候选人答对了，可追问：用户上传中途关闭页面，第二天换台电脑打开同一文件，还能续传吗？为什么？
- 如果候选人答错了，可引导：秒传功能的文件唯一标识应该由前端算还是后端算？

**相关题目**：
- [FB-27-PE-P-021 Web Worker 在性能优化中的应用](#FB-27-PE-P-021)
- [FB-27-PE-P-002 如何优化 JavaScript 执行性能？](#FB-27-PE-P-002)

**参考资源**：
- [Blob.slice() — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Blob/slice)
- [spark-md5 增量哈希](https://github.com/satazor/js-spark-md5)

**口头回答版**：
> 流程是四步：算 hash、预检、并发传分片、合并。分片用 Blob.slice 是零拷贝的。文件标识用 spark-md5 增量算并放 Web Worker，大文件可以用首中尾抽样的弱 hash 换速度。预检接口返回已传分片实现秒传和断点续传。上传用 3 到 6 的并发池，单片失败只重试该片。进度按服务端确认的分片算。取舍点是分片大小和强弱 hash。指标看成功率、hash 耗时和上传期间页面可交互性。

---

### FB-25-SD-A-903：设计一个跨标签页状态同步方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：25 系统架构设计、03 浏览器原理
**标签**：系统设计、跨标签页通信、BroadcastChannel、storage 事件、状态同步
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
一个 Web 应用允许用户开多个标签页。要求：任一标签页退出登录，其他标签页立即登出；购物车数量跨标签页实时一致。请设计跨标签页状态同步方案，比较可用技术并说明选型。

**参考答案**：

1. **需求澄清**
   - 同步什么：登录态（低频、关键）vs 购物车数量（中频）vs 播放进度（高频）？频率决定技术选型。
   - 是否需要跨浏览器？所有方案都仅限同源同浏览器。
   - 兼容性要求：BroadcastChannel 不支持 IE 和旧版 Safari 14 以下。

2. **方案设计**
   - **技术对比**：

| 方案 | 触发时机 | 容量 | 适用 |
|------|---------|------|------|
| BroadcastChannel | 实时，双向 | 结构化克隆数据 | 首选，中低频消息 |
| storage 事件 | 其他标签页写 localStorage 时触发 | 受 5MB 限制 | 兜底兼容方案 |
| SharedWorker | 共享一个 Worker 线程 | 任意 | 需要集中仲裁（如单标签播放） |
| ServiceWorker 消息 | 经 SW 中转 | 任意 | 已有 SW 架构时 |

   - **落地结构**：封装一个 `crossTabSync` 模块，优先 BroadcastChannel，降级 storage 事件；消息格式 `{ type, payload, tabId, timestamp }`。
   - **登出广播**：登出方发 `LOGOUT` 消息并清本地 token；其他标签页收到后清状态跳登录——不能只清自己。
   - **状态一致性**：购物车这类数据以服务端为准，跨标签页消息只做"失效通知"，各页收到后重新拉取，避免直接互传状态造成分叉。
   - **写冲突**：必须本地互写时（如草稿），用 tabId + 时间戳做最后写入获胜（LWW），或 SharedWorker 做 leader 选举，只有 leader 写。

3. **取舍**
   - "消息即状态"（直接传数据）延迟低但多标签分叉风险高；"消息即通知"（收到后重新拉）一致性高但请求量略增。关键状态选后者。

4. **衡量指标**
   - 跨标签同步延迟（目标 < 100ms）、状态不一致投诉数、兼容降级覆盖率。

**评分维度**：
- 技术选型对比（30%）：BroadcastChannel/storage/SharedWorker 的适用边界
- 一致性设计（30%）：是否区分"传数据"与"传通知"，以服务端为准
- 冲突与边界（25%）：写冲突、降级、同源限制
- 需求澄清与指标（15%）：按同步频率选方案，给出延迟度量

**常见错误**：
- 各标签页直接互传完整购物车数据并各自应用，两个标签页并发操作后状态永久分叉。
- 用 storage 事件做高频通信（如播放进度每秒同步），不知道它只在"其他标签页"触发且有写入开销。
- 登出只清当前标签页的 token，其他标签页还显示已登录但接口全 401。
- 不做降级，旧浏览器上 BroadcastChannel 报错直接导致功能异常。

**延伸追问**：
- 如果候选人答对了，可追问：三个标签页同时编辑同一份本地草稿，怎么设计冲突解决？
- 如果候选人答错了，可引导：storage 事件为什么在当前标签页收不到？这个特性怎么用？

**相关题目**：
- [FB-25-CO-B-014 集中式状态管理与局部状态管理各适用于什么场景？](#FB-25-CO-B-014)
- [FB-25-CO-B-008 什么是事件驱动架构？前端有哪些典型应用场景？](#FB-25-CO-B-008)

**参考资源**：
- [BroadcastChannel — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/BroadcastChannel)
- [StorageEvent — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/StorageEvent)

**口头回答版**：
> 首选 BroadcastChannel，旧浏览器降级 storage 事件，需要集中仲裁的场景用 SharedWorker 做 leader 选举。关键设计原则是"消息即通知，不传状态"：跨标签消息只告诉对方数据变了，各页重新从服务端拉，避免多标签状态分叉。登出场景发 LOGOUT 广播，所有标签页清状态。必须本地互写的场景用 tabId 加时间戳做最后写入获胜。指标看同步延迟和一致性投诉。

---

### FB-25-SD-A-904：设计一个 H5 与原生 App 的 JSBridge 通信方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：25 系统架构设计、17 跨端技术
**标签**：系统设计、JSBridge、Hybrid、跨端通信、能力检测
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
H5 页面运行在公司 App 的 WebView 中，需要调用原生能力（扫码、分享、定位、登录态获取），原生也需要通知 H5（如返回键、登录态变化）。请设计一套 JSBridge 方案，说明双向通信机制、回调管理和版本兼容。

**参考答案**：

1. **需求澄清**
   - 运行环境：只在自家 App，还是也要兼容微信/浏览器降级？决定是否必须有降级链。
   - 双向调用量级：H5 调原生为主，还是大量原生推 H5（如实时事件流）？
   - App 版本碎片化程度：老版本 App 缺少新能力，必须有能力检测。

2. **方案设计**
   - **H5 调原生**：iOS 用 `window.webkit.messageHandlers.xxx.postMessage()`，Android 用注入对象 `window.NativeBridge.xxx()`；上层封装统一 API 屏蔽差异。
   - **回调管理**：每次调用生成自增 `callbackId`，H5 侧存 `{ id: resolve/reject }` 映射表，原生执行完通过全局回调函数带回 id，Promise 化：

```ts
let seq = 0;
const callbacks = new Map<number, { resolve: Function; reject: Function }>();

function callNative<T>(method: string, params?: object): Promise<T> {
  return new Promise((resolve, reject) => {
    const id = ++seq;
    callbacks.set(id, { resolve, reject });
    const msg = JSON.stringify({ method, params, callbackId: id });
    if (isIOS) window.webkit.messageHandlers.bridge.postMessage(msg);
    else window.NativeBridge.postMessage(msg);
    setTimeout(() => {                       // 超时兜底
      if (callbacks.delete(id)) reject(new Error('bridge timeout'));
    }, 10_000);
  });
}
// 原生回调入口
window.__onNativeCallback = (id: number, err: any, data: any) => {
  const cb = callbacks.get(id);
  if (!cb) return;
  callbacks.delete(id);
  err ? cb.reject(err) : cb.resolve(data);
};
```

   - **原生调 H5**：统一事件派发 `window.dispatchEvent(new CustomEvent('native:loginChanged'))`，H5 按事件名订阅。
   - **能力检测与版本**：App 启动时注入 `window.__APP_INFO__ = { version, capabilities: [...] }`；H5 按能力列表走降级链（无扫码能力→引导上传相册图片识别）。
   - **安全**：bridge 校验消息来源与方法白名单，不允许任意 H5 调任意原生方法。

3. **取舍**
   - URL Scheme 拦截兼容性好但丢参数长度受限、时序不可靠；注入 API 方式性能好但需要客户端发版配合——新方案选注入，老 App 保留 scheme 兜底。

4. **衡量指标**
   - bridge 调用成功率、超时率、因能力缺失导致的线上报错数。

**评分维度**：
- 双向通信机制（30%）：双端注入差异是否封装，原生推 H5 是否有事件模型
- 回调与异常（25%）：callbackId 管理、超时兜底、Promise 化
- 兼容与安全（25%）：能力检测、降级链、白名单
- 取舍与指标（20%）：scheme vs 注入的边界，成功率度量

**常见错误**：
- 回调用全局函数名拼接（`window.cb_1 = ...`），不清理导致内存泄漏和同名覆盖。
- 不区分 iOS/Android 调用方式，一套代码在一个平台上静默失败。
- 假设所有 App 版本都有新能力，老版本 App 调不到方法直接白屏。
- bridge 调用不设超时，原生异常未回调时 Promise 永远 pending，页面一直 loading。

**延伸追问**：
- 如果候选人答对了，可追问：登录态在原生侧刷新后，多个 H5 页面如何及时感知？
- 如果候选人答错了，可引导：原生回调时 H5 页面已经销毁了，你的回调映射表会出什么问题？

**相关题目**：
- [FB-25-SD-A-002 设计一个支持多终端接入的 BFF 层](#FB-25-SD-A-002)
- [FB-25-SD-A-013 设计一个前端错误边界与降级渲染体系](#FB-25-SD-A-013)

**参考资源**：
- [WKWebView messageHandlers — Apple 文档](https://developer.apple.com/documentation/webkit/wkscriptmessagehandler)
- [DSBridge 开源实现](https://github.com/wendux/DSBridge-Android)

**口头回答版**：
> 双向通信：H5 调原生，iOS 走 messageHandlers、Android 走注入对象，上层封装统一 Promise 化 API，用自增 callbackId 维护回调映射表并加超时兜底。原生调 H5 统一用 CustomEvent 事件派发。兼容上，App 启动注入版本和能力列表，H5 按能力走降级链；老 App 保留 URL Scheme 兜底。安全上 bridge 要有方法白名单。指标看调用成功率和超时率。

---

### FB-26-SD-B-901：设计一个微前端样式隔离的落地方案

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

### FB-26-SD-B-902：设计一个新子应用接入微前端平台的规范与流程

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

### FB-26-SD-B-903：设计微前端的公共依赖共享方案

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

### FB-26-SD-A-901：设计跨技术栈共享业务组件的方案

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

### FB-26-SD-A-902：设计 iframe 嵌入式微前端的 postMessage 通信协议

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

### FB-26-SD-A-903：设计微前端下的统一埋点方案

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

### FB-27-SD-B-901：设计一个图片密集型 feed 流的图片加载方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化
**标签**：性能优化、图片懒加载、IntersectionObserver、响应式图片、CDN
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
一个内容社区 App 的信息流页面，一屏有十几张图，用户平均下滑 50 屏。现在页面加载慢、流量消耗大。请设计一套完整的图片加载方案，覆盖懒加载、占位、尺寸与格式优化。

**参考答案**：

1. **需求澄清**
   - 图片尺寸是否已知（服务端能否下发宽高）？决定占位方案。
   - 目标用户的网络与机型分布？决定降级策略。
   - 首屏需要几张图立即可见？首屏图与懒加载图策略不同。

2. **方案设计**
   - **懒加载**：首屏外的图用 IntersectionObserver（或原生 `loading="lazy"`）进入视口前 1-2 屏（rootMargin 预取边距）再加载；不用 scroll 事件轮询。
   - **占位防 CLS**：服务端下发图片宽高，前端用 `aspect-ratio` 或 padding-top 占位盒，图片未加载时布局已稳定；失败时占位盒降级为灰色底 + 重试按钮。
   - **尺寸适配**：CDN 图片服务按容器逻辑尺寸 × devicePixelRatio 动态出图（如 `?w=360`），手机端绝不加载原图。
   - **格式优化**：`<picture>` 或 CDN 自动协商（Accept 头）出 WebP/AVIF，JPEG 兜底。
   - **加载优先级**：首屏前几张图用 `fetchpriority="high"` 或 preload；非首屏图低优先级。
   - **渐进式体验**：先加载模糊小图（LQIP，~1KB）占位，高清图就绪后替换。

3. **取舍**
   - 原生 `loading="lazy"` 零成本但预取边距不可控、低端机滚动快时仍有白屏窗口；IntersectionObserver 可控但要维护观察器生命周期。
   - LQIP 体验好但多一次小图请求；纯色/骨架占位零成本但视觉跳跃大。feed 流图片是主角，选 LQIP。

4. **衡量指标**
   - 首屏 LCP、单会话图片流量消耗、滚动中图片白屏率、CLS。

**评分维度**：
- 懒加载机制（30%）：IO 用法、预取边距、首屏与非首屏差异化
- 占位与稳定性（25%）：宽高下发、防 CLS、失败兜底
- 尺寸与格式优化（25%）：CDN 动态尺寸、WebP/AVIF 协商
- 指标意识（20%）：LCP、流量、白屏率可度量

**常见错误**：
- 监听 scroll 事件里对每张图 `getBoundingClientRect` 且不节流，滚动时主线程被布局计算打满，越优化越卡。
- 图片不写宽高也不占位，图片加载完成后把下方内容顶下去，CLS 爆表，用户点错位置。
- 所有图统一 `loading="lazy"`，首屏主图也被延迟，LCP 反而变差。
- 手机 2 倍屏直接加载服务端 2000px 原图，单图几 MB，流量消耗巨大。

**延伸追问**：
- 如果候选人答对了，可追问：IntersectionObserver 观察几百个图元素时，元素滚出视口后你会做什么？（取消观察、释放资源）
- 如果候选人答错了，可引导：图片还没加载时，浏览器怎么知道给它留多大的位置？

**相关题目**：
- [FB-27-CO-B-005 什么是懒加载（Lazy Loading）？图片懒加载有哪些实现方式？](#FB-27-CO-B-005)
- [FB-27-PE-A-002 如何优化 CLS（Cumulative Layout Shift）？](#FB-27-PE-A-002)

**参考资源**：
- [Intersection Observer API — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Intersection_Observer_API)
- [web.dev — 图片优化](https://web.dev/fast/#optimize-your-images)

**口头回答版**：
> 分四块：懒加载用 IntersectionObserver 加一两屏的 rootMargin 预取，首屏图不用 lazy 反而要 fetchpriority high；占位靠服务端下发宽高加 aspect-ratio 占位盒防 CLS；尺寸用 CDN 按容器宽乘 DPR 动态出图，格式走 picture 或 Accept 协商 WebP/AVIF；体验上加 LQIP 模糊占位。取舍点是原生 lazy 和 IO 的可控性。指标看 LCP、单会话流量和滚动白屏率。

---

### FB-27-SD-B-902：设计一个内容站点的静态资源缓存与更新方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化、04 计算机网络
**标签**：性能优化、HTTP 缓存、强缓存、协商缓存、缓存更新、CDN
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
一个内容型网站（新闻/文档类），静态资源（JS/CSS/图片）部署在 CDN。目前每次发版后总有用户看到旧页面或样式错乱。请设计一套缓存策略，既要让静态资源最大化命中缓存，又要保证发版后用户能及时拿到新版本。

**参考答案**：

1. **需求澄清**
   - 发版频率与容忍度：能否接受发版后几分钟内部分用户旧版？
   - 资源是否带内容 hash？构建工具默认支持（webpack/Vite 都带）。
   - 是否有灰度需求？灰度期新旧版本资源要共存。

2. **方案设计（核心原则：HTML 协商缓存 + 静态资源强缓存）**
   - **HTML**：`Cache-Control: no-cache`（每次都协商，配合 ETag）或 `max-age=0`。HTML 是入口，它拿到新版，引用的 hash 资源自然就是新版——这是"先更新入口，再更新资源"的关键。
   - **带 hash 的静态资源**（app.a3f2.js）：`Cache-Control: max-age=31536000, immutable`，内容变 hash 变，天然永久缓存。
   - **不带 hash 的资源**（如 favicon、第三方上传图）：短 max-age + ETag 协商缓存。
   - **CDN 配置**：静态资源长缓存 + 发版时只刷新 HTML 的 CDN 缓存；图片等大资源用 CDN 回源缓存。
   - **发版流程**：先传静态资源（新旧并存，互不覆盖），再切 HTML。顺序反了会出现"新 HTML 引用了还没上传的 hash 资源"的 404 窗口。

3. **取舍**
   - HTML 用 `no-cache` 每次都有协商请求（304 快但有 RTT）；强缓存 HTML 几秒（`max-age=60`）可减少请求但发版生效有延迟。高频发版选 no-cache。
   - Service Worker 可做更强的离线/预缓存，但引入更新复杂度（SW 自身的更新陷阱），内容站非必须不上。

4. **衡量指标**
   - 静态资源缓存命中率、发版后版本一致性错误数（旧 HTML + 新资源的 404）、重复访问的 TTFB。

**评分维度**：
- 缓存策略正确性（40%）：HTML 协商 + hash 资源强缓存的核心组合
- 发版流程（25%）：先资源后 HTML、新旧共存
- 边界场景（20%）：无 hash 资源、CDN 刷新、灰度
- 指标意识（15%）：命中率、版本一致性

**常见错误**：
- HTML 也配了长 max-age 强缓存，发版后用户迟迟拿到旧 HTML，引用旧 hash 资源，白屏且难以自愈。
- 发版时先切 HTML 再传静态资源，新 HTML 引用的新 hash 文件 CDN 上还没有，用户打开 404。
- 静态资源文件名不带 hash，发版靠改 CDN 缓存头，旧缓存不受控，样式错乱随机出现。
- 对所有资源一刀切 `no-cache`，每次访问全量回源，缓存形同虚设，TTFB 居高不下。

**延伸追问**：
- 如果候选人答对了，可追问：灰度发布时 10% 用户走新版本，CDN 层面怎么保证灰度用户的 HTML 和静态资源版本配对？
- 如果候选人答错了，可引导：为什么静态资源可以缓存一年，而 HTML 不行？

**相关题目**：
- [FB-27-CO-B-007 HTTP 缓存策略有哪些？强缓存和协商缓存的区别是什么？](#FB-27-CO-B-007)
- [FB-27-EN-P-006 Service Worker 有哪些缓存策略？如何选择？](#FB-27-EN-P-006)

**参考资源**：
- [MDN — HTTP 缓存](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Caching)
- [web.dev — HTTP 缓存最佳实践](https://web.dev/http-cache/)

**口头回答版**：
> 核心组合是 HTML 协商缓存加 hash 资源强缓存：HTML 配 no-cache 每次协商保证拿到新入口；JS/CSS 带内容 hash 配一年强缓存加 immutable。发版顺序必须先传静态资源再切 HTML，否则新 HTML 引用未上传的资源会 404。不带 hash 的资源用短缓存加 ETag。CDN 上发版只刷 HTML。Service Worker 对内容站非必须，引入要当心 SW 自身的更新陷阱。指标看缓存命中率和发版版本一致性错误数。

---

### FB-27-SD-B-903：设计一个中后台系统的代码分割与按需加载方案

**题型**：系统设计题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：27 性能优化、10 构建工具
**标签**：性能优化、代码分割、懒加载、路由分包、构建优化
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
一个 200+ 页面的中后台 React 系统，首屏 bundle 已经到 4MB。请设计代码分割与按需加载方案，说明分包策略、懒加载边界、公共依赖处理。

**参考答案**：

1. **需求澄清**
   - 用户角色分布：普通用户常用哪些菜单？决定首屏必须包含什么。
   - 构建工具与版本：webpack4 的 SplitChunks 与 webpack5/Vite 的配置能力不同。
   - 大依赖清单：echarts、moment、xlsx 这类"巨头"分别被哪些页面用？

2. **方案设计**
   - **路由级分包（第一刀，收益最大）**：每个一级菜单/路由一个 chunk，`React.lazy` + `Suspense` 动态引入，配 loading 骨架与加载失败重试（动态 import 失败自动刷新页面重取）。
   - **公共依赖拆包**：框架运行时（react/react-dom/router）+ UI 库单独打 vendor chunk，长期缓存；echarts、xlsx 等"页面级大依赖"不全局引入，在用到的页面内动态 import。
   - **组件级懒加载（第二刀）**：页面内的低频重组件（弹窗里的图表、高级筛选面板）延迟到交互时加载。
   - **预取策略**：登录后按角色权限预取该角色最可能访问的 2-3 个路由 chunk（`webpackPrefetch` 或手动 link prefetch），空闲时加载。
   - **分析与验证**：`webpack-bundle-analyzer` 出图，给每个 chunk 设体积预算，CI 超预算报警。

3. **取舍**
   - 分包越细缓存命中越高但请求数变多、小 chunk 开销（HTTP/2 下缓解）；按"路由 + 大依赖"粒度分是甜点。
   - 路由懒加载会导致首次切页有 loading 延迟，用预取和骨架屏缓解——预取要按角色收敛，全员预取全部等于没分。

4. **衡量指标**
   - 首屏 JS 体积（目标降到 1MB 内）、首屏 LCP、路由切换加载耗时 P95、chunk 缓存命中率。

**评分维度**：
- 分包策略（35%）：路由分包 + vendor 拆分 + 大依赖按需的三层结构
- 懒加载工程质量（25%）：loading、失败重试、预取收敛
- 数据驱动（25%）：bundle 分析、体积预算、按角色预取
- 取舍能力（15%）：分包粒度与请求数的权衡

**常见错误**：
- 只在路由层做了 lazy，但所有页面都 import 了 echarts/xlsx，它们被打进入口或公共 chunk，首屏体积几乎没降。
- 动态 import 失败（发版后旧页面引用的 chunk 已不存在）没有兜底，用户点击菜单白屏。
- 给所有路由都加 `webpackPrefetch`，浏览器空闲时把全站代码都拉下来，分包失去意义还浪费带宽。
- 分包后不做 bundle 分析验证，自以为分了包，实际 vendor chunk 里混进了业务代码，缓存频繁失效。

**延伸追问**：
- 如果候选人答对了，可追问：发版导致旧页面持有的 chunk hash 失效，除了刷新页面还有更优雅的方案吗？
- 如果候选人答错了，可引导：用户登录后到他点击第一个菜单之间，浏览器在干什么？这段时间能利用吗？

**相关题目**：
- [FB-27-CO-B-006 什么是代码分割（Code Splitting）？前端有哪些实现方式？](#FB-27-CO-B-006)
- [FB-27-PE-A-010 如何减少首屏 JavaScript 体积](#FB-27-PE-A-010)

**参考资源**：
- [webpack Code Splitting](https://webpack.js.org/guides/code-splitting/)
- [React.lazy 文档](https://react.dev/reference/react/lazy)

**口头回答版**：
> 三层结构：第一刀路由级分包，React.lazy 加 Suspense，每个一级菜单一个 chunk；第二刀公共依赖拆分，框架和 UI 库打 vendor 长缓存，echarts、xlsx 这类页面级大依赖在用到的页面里动态 import；第三刀页面内低频重组件交互时再加载。配套按角色预取常用路由，动态 import 失败要兜底刷新，构建出 bundle 分析图并设体积预算进 CI。指标看首屏 JS 体积和路由切换 P95。

---

### FB-27-SD-A-901：设计一个 10 万行日志查看器的前端方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化
**标签**：性能优化、虚拟列表、分片加载、Web Worker、日志系统
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
运维平台需要一个 Web 日志查看器，要求：单文件 10 万行日志流畅滚动、支持关键字搜索与高亮、支持"跟随最新日志"（tail -f）、支持按时间段加载历史。请设计前端方案。

**参考答案**：

1. **需求澄清**
   - 日志行高是否固定（等宽字体纯文本基本固定）？有无长行折行需求？决定虚拟列表实现方式。
   - 10 万行是一次性下发还是分页拉取？单条日志平均长度决定内存上限。
   - 搜索是前端全量搜还是服务端搜？10 万行前端搜可行但要在 Worker 里。

2. **方案设计**
   - **渲染：虚拟列表**。等宽字体行高固定，用定高虚拟列表（自研或 react-window），只渲染可视区上下各 20 行缓冲；行内高亮用分段 `<span>`，避免 innerHTML。
   - **数据：分片 + 滑动窗口**。按时间段分片拉取（每片 5000 行），内存只保留当前视窗前后各 2 片，远处的分片释放（LRU），滚动接近边界时按需加载/预取——10 万行不全驻内存。
   - **搜索：Web Worker**。全量日志的纯文本放在 Worker 里建索引（行号数组），搜索在 Worker 执行返回匹配行号列表，主线程只负责跳转和高亮；搜索过程主线程不卡。
   - **跟随模式（tail）**：滚动条在底部时新日志增量追加并自动滚到底；用户向上滚动立即退出跟随模式（显示"回到底部"悬浮按钮），新日志计数提示。
   - **大文件传输**：行数据压缩（gzip/br），增量用 WebSocket/SSE 推送，历史用普通分页接口。

3. **取舍**
   - 定高虚拟列表实现简单可靠，但开启"自动折行"后行高不定，需切换为预估高度 + 动态测量修正（react-virtual 模式），滚动位置会有跳动——默认不折行，提供横向滚动。
   - 数据全驻内存查找最快但 10 万行 × 平均 200B ≈ 20MB+ 渲染数据结构开销，低端机吃紧；滑动窗口省内存但快速跳转（如直接跳第 8 万行）要先拉分片，需 loading 态。

4. **衡量指标**
   - 滚动帧率（目标稳定 55fps+）、内存占用、搜索响应时间、跟随模式推送延迟。

**评分维度**：
- 渲染方案（25%）：虚拟列表定高/不定高的取舍与缓冲策略
- 数据管理（30%）：分片、滑动窗口、LRU 释放、增量推送
- 搜索设计（25%）：Worker 索引、匹配行号跳转、高亮实现
- 交互完整性（20%）：跟随模式的进入/退出、大跳转 loading

**常见错误**：
- 10 万行一次性塞给前端并全部渲染或全部保留 DOM，内存爆炸、滚动卡死；以为虚拟列表就够了，忘了数据层也要滑动窗口。
- 搜索在主线程对 10 万行做正则遍历，输入一个字符卡 2 秒，没有放 Web Worker。
- 跟随模式下用户向上翻日志时被新日志强行拉回底部，没有"滚动即退出跟随"的状态机。
- 行内关键字高亮用字符串拼接 innerHTML，日志内容含 HTML 字符时布局错乱甚至 XSS。

**延伸追问**：
- 如果候选人答对了，可追问：用户要求支持正则搜索，Worker 里回溯灾难（ReDoS）怎么防？
- 如果候选人答错了，可引导：用户直接拖动滚动条到 80% 位置，对应的分片还没加载，UI 应该呈现什么？

**相关题目**：
- [FB-27-CD-A-005 实现一个固定高度的虚拟列表（Virtual List）](#FB-27-CD-A-005)
- [FB-27-PE-P-021 Web Worker 在性能优化中的应用](#FB-27-PE-P-021)

**参考资源**：
- [react-window](https://github.com/bvaughn/react-window)
- [Web Workers API — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Web_Workers_API)

**口头回答版**：
> 渲染用定高虚拟列表，可视区上下各 20 行缓冲，默认不折行避免不定高跳动。数据层分片拉取加滑动窗口，内存只留视窗前后各两片，远处 LRU 释放，10 万行不全驻内存。搜索放 Web Worker 建行号索引，主线程只跳转和高亮，高亮用 span 分段不用 innerHTML。跟随模式是个状态机：滚条在底自动追新，用户上滚立即退出并显示回到底部按钮。指标看滚动帧率、内存和搜索响应。

---

### FB-27-SD-A-902：设计弱网环境下移动端 H5 的性能保障方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化、17 跨端技术
**标签**：性能优化、弱网、移动端、离线缓存、降级策略
**出现频率**：中频
**预计回答时长**：15-20 分钟

**题目描述**：
一款面向下沉市场的电商 H5，大量用户处于弱网环境（2G/3G、高丢包）。请设计一套性能保障方案，覆盖网络检测、资源策略、请求策略和体验降级。

**参考答案**：

1. **需求澄清**
   - 核心业务链路：浏览商品 → 下单支付，哪些环节弱网下必须可用？
   - 有无离线诉求（如已购清单离线可看）？
   - 数据：当前弱网用户的占比与转化漏斗损失点在哪？先量化再优化。

2. **方案设计**
   - **网络检测**：`navigator.connection.effectiveType` 作粗判 + 实测 RTT/下行速度（小资源测速）作校准，分"良好/一般/弱"三档，检测到弱网进入降级模式；`navigator.onLine` 与 `online/offline` 事件做断网感知。
   - **资源策略**：
     - 图片：弱网档切低清档位（CDN 动态质量/尺寸），非首屏图懒加载基础上再加"仅 Wi-Fi 预加载"；
     - JS/CSS：关键链路页面做 SSR 或预渲染直出，减少白屏等待；非核心模块（推荐、评价）延迟或按需；
     - 静态资源走长缓存 + Service Worker 缓存壳，二次访问近离线可用。
   - **请求策略**：接口收敛合并（BFF 聚合减少往返）；超时设短（3-5s）+ 有限重试（指数退避、最多 2 次）；请求优先级——下单支付请求优先于埋点、推荐；失败请求本地队列，网络恢复后重放（仅幂等操作）。
   - **体验降级**：弱网档关闭动画/轮播自动播放/视频自动播放；骨架屏保证感知性能；表单提交防重复（弱网下用户连点）；关键操作给明确的成功/失败反馈，失败给重试入口。

3. **取舍**
   - SSR 直出对弱网收益大但服务端成本上升，只对核心落地页做，内页仍 CSR。
   - 短超时 + 重试提升感知速度，但弱网下重试会加剧拥塞——限制重试次数并退避。
   - SW 缓存壳二次访问快，但有版本更新复杂度，配合版本号 + 更新提示。

4. **衡量指标**
   - 弱网档用户的 LCP、下单成功率、接口超时率、页面可交互时间（分网络档统计）。

**评分维度**：
- 网络检测（20%）：effectiveType + 实测校准的分档设计
- 资源与请求策略（35%）：图片降档、接口聚合、超时重试、优先级
- 体验降级（25%）：动画/自动播放降级、防重复提交、反馈闭环
- 数据驱动（20%）：分档指标统计、漏斗定位

**常见错误**：
- 只用 `navigator.connection.effectiveType` 判断弱网，不知道它是网络类型粗估（用户满格 Wi-Fi 但实际拥塞时仍是 4g），不做实测校准。
- 弱网下重试无上限且无退避，用户一个操作打出十几条请求，本来拥塞的网络更堵。
- 降级只做"关动画"表面功夫，核心链路的图片原图、聚合接口一个没动，弱网 LCP 没变化。
- 弱网下用户重复点击下单按钮不做防重，网络恢复后重放队列，产生重复订单。

**延伸追问**：
- 如果候选人答对了，可追问：弱网检测的"实测"具体怎么设计，测速资源本身会不会浪费弱网带宽？
- 如果候选人答错了，可引导：用户在弱网提交了订单但响应超时，页面该显示成功还是失败？

**相关题目**：
- [FB-27-EN-P-006 Service Worker 有哪些缓存策略？如何选择？](#FB-27-EN-P-006)
- [FB-27-SC-A-009 如何优化首屏白屏时间](#FB-27-SC-A-009)

**参考资源**：
- [Network Information API — MDN](https://developer.mozilla.org/zh-CN/docs/Web/API/Network_Information_API)
- [web.dev — 弱网优化](https://web.dev/performance-optimizing-content-efficiency-save-data/)

**口头回答版**：
> 先做检测分档：effectiveType 粗判加小资源实测 RTT 校准，分良好/一般/弱三档。弱网档下：图片切低清档、非 Wi-Fi 不预加载；核心落地页 SSR 直出；接口走 BFF 聚合减少往返，超时设短加指数退避重试，下单类请求优先；体验上关动画和自动播放，骨架屏保底，表单防重复提交，失败给明确重试。SW 缓存壳让二次访问近离线可用。所有指标按网络档分开统计，重点看弱网档下单成功率。

---

### FB-27-SD-A-903：设计一个前端导出 50 万行 Excel 不卡页面的方案

**题型**：系统设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：27 性能优化、03 浏览器原理
**标签**：性能优化、Web Worker、流式处理、大数据量、文件导出
**出现频率**：低频
**预计回答时长**：15-20 分钟

**题目描述**：
数据平台要求支持前端导出最多 50 万行数据的 Excel 文件。目前直接前端组装 xlsx 的实现在 5 万行时页面就卡死。请设计方案，让导出过程页面保持可交互，并控制内存。

**参考答案**：

1. **需求澄清（第一个要问的：这个任务真该在前端做吗）**
   - 50 万行 Excel 的实际使用场景？xlsx 单 sheet 上限约 104 万行，接近格式极限，且用户用 Excel 打开 50 万行同样卡——**优先方案是评估改为后端异步导出 + 下载中心**。这是架构层面最重要的判断。
   - 若必须前端做（如数据已在本地、内网安全要求），再谈技术方案。

2. **方案设计（前端实现路径）**
   - **数据获取：分页/游标拉取**。不一次性拉 50 万行（接口超时 + 内存峰值），按游标分批拉，每批 5000-10000 行。
   - **生成：放进 Web Worker**。xlsx 组装（如 SheetJS）在 Worker 中执行，主线程完全不被阻塞；Worker 与主线程间用 Transferable（ArrayBuffer 转移）避免结构化克隆大对象的开销。
   - **内存控制：流式/分块写出**。SheetJS 全量 workbook 在内存仍是峰值，改用支持流式的方案（如 ExcelJS 的 `workbook.xlsx.writeBuffer` 仍是一次性，真正流式用 `exceljs` 的 stream writer 或直接生成 CSV——50 万行场景 CSV 是更现实的格式）；分批拉取 + 逐批写入 + 释放已写批次数据。
   - **进度与取消**：Worker 定期 postMessage 进度百分比，UI 显示进度条 + 取消按钮（terminate Worker）。
   - **落盘**：生成 Blob 后 `URL.createObjectURL` 触发下载；超大文件考虑 StreamSaver.js 直接写磁盘绕开内存 Blob。

3. **取舍**
   - CSV vs xlsx：CSV 可真正流式、体积小、生成快，但丢格式（多 sheet、样式、公式）；50 万行导出本质是数据交换，CSV 通常是正确选择，用格式协商（≤5 万行给 xlsx 带样式，更大给 CSV）。
   - 前端 vs 后端：前端导出省了服务端资源，但受标签页内存（约 2-4GB）和用户机器限制，后端异步导出可靠性高一个量级——大导出任务应推动到后端，前端方案是中小数据量（10 万行内）的甜点。

4. **衡量指标**
   - 导出期间主线程长任务数（目标 0）、内存峰值、50 万行导出总耗时、取消响应时间。

**评分维度**：
- 方案边界判断（30%）：是否首先质疑"前端导出 50 万行"的合理性并给出后端异步替代
- Worker 与流式（30%）：Worker 隔离、Transferable、分批流式写出
- 内存控制（20%）：游标分批、批次释放、StreamSaver
- 交互完整性（20%）：进度、取消、失败重试

**常见错误**：
- 一次性接口拉 50 万行 JSON（体积数百 MB），还没到生成阶段浏览器标签页就 OOM 崩溃。
- SheetJS 组装放主线程，页面冻结几分钟，用户以为死机直接关页面，导出前功尽弃。
- 全程把 50 万行的 workbook 对象留在内存，导出完成后不释放，同一会话连续导出几次内存翻倍。
- 只考虑"生成成功"，没有进度反馈和取消能力，大导出时用户无法判断是卡住还是在跑。

**延伸追问**：
- 如果候选人答对了，可追问：如果改成后端异步导出，前端这个"下载中心"页面怎么设计（任务状态、轮询/推送、过期清理）？
- 如果候选人答错了，可引导：Worker 和主线程之间传 50 万行数据，直接 postMessage 会发生什么？（结构化克隆复制一份，内存翻倍）

**相关题目**：
- [FB-27-PE-P-021 Web Worker 在性能优化中的应用](#FB-27-PE-P-021)
- [FB-27-PE-P-002 如何优化 JavaScript 执行性能？](#FB-27-PE-P-002)

**参考资源**：
- [ExcelJS Streaming I/O](https://github.com/exceljs/exceljs#streaming-xlsx)
- [StreamSaver.js](https://github.com/jimmywarting/StreamSaver.js)

**口头回答版**：
> 我第一反应是质疑需求本身：50 万行该优先评估后端异步导出加下载中心。如果必须前端做：数据按游标分批拉，每批五千到一万行；生成放 Web Worker，主线程零阻塞，传输用 Transferable 避免克隆；写出用流式 writer 逐批写逐批释放，50 万行场景更现实的格式是 CSV，可以按量级协商格式；Worker 报进度，UI 给进度条和取消；超大文件用 StreamSaver 直接写盘。指标看导出期间长任务数、内存峰值和总耗时。
