# Web 安全核心

> 本文件是 **Web 安全** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **26** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## XSS

- **Q**：什么是 XSS？有哪些类型？  
  **A**：跨站脚本攻击：攻击者把恶意脚本注入页面并执行，窃取 Cookie/会话、伪造操作。三型：**存储型**（恶意内容入库，所有访客中招，危害最大，如评论区）；**反射型**（恶意脚本拼在 URL 参数里被页面直接回显执行，需诱导点击）；**DOM 型**（纯前端：`innerHTML`、`location.hash` 等把不可信数据写入 DOM sink，不经服务端）。[详细解析](../by-domain/05-security.md#FB-05-CO-B-001)
- **Q**：如何系统性地防御 XSS？  
  **A**：核心原则"**输入过滤、输出转义**"：① 输出编码——按上下文转义（HTML 实体、JS 转义、URL 编码），React/Vue 默认转义插值；② 危险 API 设防：`innerHTML`/`v-html`/`dangerouslySetInnerHTML` 先用 DOMPurify 白名单过滤；③ **CSP** 响应头限制脚本来源作为纵深防御；④ Cookie 加 HttpOnly 防窃取；⑤ 富文本只放行白名单标签与属性。[详细解析](../by-domain/05-security.md#FB-05-SE-A-001)
- **Q**：什么是 CSP？如何帮助防御 XSS？  
  **A**：Content-Security-Policy 响应头声明资源加载白名单，如 `default-src 'self'; script-src 'self' https://cdn.x.com`。价值：即使存在注入点，内联脚本与未授权域脚本被浏览器拒绝执行。常用指令：script-src/style-src/img-src/connect-src、frame-ancestors。落地建议先用 `Content-Security-Policy-Report-Only` 收集违规报告再切换为强制模式，避免误伤。[详细解析](../by-domain/05-security.md#FB-05-CO-B-006)
- **Q**：什么是 Trusted Types？  
  **A**：浏览器原生缓解 DOM XSS 的机制：开启后，向 `innerHTML`、`eval` 等危险 sink 写入时只接受由**受信策略工厂**（trustedTypes.createPolicy）产出的对象，字符串直接写入会报错。相当于把"危险赋值点"收敛到少数可审计的过滤策略里，与 DOMPurify 常搭配使用。[详细解析](../by-domain/05-security.md#FB-05-SE-P-018)

## CSRF

- **Q**：什么是 CSRF？如何防御？  
  **A**：跨站请求伪造：利用浏览器**自动携带 Cookie** 的特性，诱导用户访问恶意页面，以其身份向目标站发起请求（转账、改密）。防御三板斧：① **SameSite Cookie**（Lax/Strict 限制跨站携带）；② **CSRF Token**（服务端下发随机 token，表单/请求头必须回传，恶意站拿不到）；③ 校验 Origin/Referer 来源头。组合拳：SameSite=Lax + Token + 关键操作二次确认。[详细解析](../by-domain/05-security.md#FB-05-CO-B-002)
- **Q**：Cookie 的 HttpOnly、Secure、SameSite 属性分别防什么？  
  **A**：`HttpOnly`：禁止 JS 读取（防 XSS 偷 Cookie）。`Secure`：仅 HTTPS 传输（防明文窃听）。`SameSite`：控制跨站请求是否携带——`Strict` 完全不带（最严，体验差）、`Lax`（默认，顶级导航 GET 可带）、`None` 可跨站携带但**必须同时 Secure**。设 SameSite 是防 CSRF 的第一道线。[详细解析](../by-domain/05-security.md#FB-05-CO-B-003)
- **Q**：CSRF Token 应该如何生成、分发和校验？  
  **A**：生成：服务端用密码学安全随机数生成，与 session 绑定。分发：渲染到页面 meta/表单隐藏域，或经接口下发（不能放在 Cookie 里自动携带——那就失去意义，除非配合**双重提交**模式：Cookie 放 token，前端再读到 header 回传，服务端比对两者一致）。校验：每个变更类请求服务端比对 token，失败拒绝；token 应随会话轮换。[详细解析](../by-domain/05-security.md#FB-05-SE-A-002)

## 其他常见攻击

- **Q**：什么是点击劫持（Clickjacking）？如何防御？  
  **A**：攻击者把目标页面嵌进透明 iframe，诱导用户点击看似无害的按钮、实际点在目标页面上（如"确认转账"）。防御：响应头 `X-Frame-Options: DENY/SAMEORIGIN` 或更现代的 `CSP: frame-ancestors 'self'`（优先，支持白名单域）；前端 frame-busting 脚本作兜底（可被沙箱属性绕过，不可靠）。[详细解析](../by-domain/05-security.md#FB-05-SE-B-004)
- **Q**：前端视角下 SQL 注入如何发生？如何防御？  
  **A**：本质在服务端：把用户输入直接拼进 SQL 字符串，输入 `' OR '1'='1` 之类改变语句语义。前端职责：输入校验与类型约束（白名单字符、数字强转）只能当 UX 层——**真正的防御必须在服务端**：参数化查询/预编译语句（占位符）、ORM 绑定参数、最小权限数据库账号。答题时强调"前端校验可绕过，不能作为安全边界"。[详细解析](../by-domain/05-security.md#FB-05-SE-B-002)
- **Q**：什么是原型污染（Prototype Pollution）？如何防御？  
  **A**：攻击者通过可控的键名（如 JSON 中的 `__proto__`）在递归合并/深拷贝时修改 `Object.prototype`，污染所有对象——可导致逻辑绕过、配合 gadget 甚至 RCE。防御：合并时**跳过 `__proto__`/`constructor`/`prototype` 键**、用 `Object.create(null)` 或 Map 存数据、`Object.freeze(Object.prototype)`（激进）、升级修复后的库版本。[详细解析](../by-domain/05-security.md#FB-05-SE-P-002)
- **Q**：什么是中间人攻击（MITM）？HTTPS 如何防御？前端还能做什么？  
  **A**：攻击者位于通信链路中间窃听/篡改流量。HTTPS 用 CA 证书链验证服务器身份 + 密钥交换加密，使中间人无法伪装或解密。残余风险与对策：HTTP 首跳被劫持 → **HSTS**（强制 HTTPS，含 preload 列表）；证书警告被用户忽略 → 内置证书固定（App 内 pinning）；公共 WiFi 场景提示风险。[详细解析](../by-domain/05-security.md#FB-05-SE-A-007)
- **Q**：什么是开放重定向（Open Redirect）？前端如何参与防御？  
  **A**：跳转目标由用户可控参数决定（如 `?redirect=https://evil.com`），被钓鱼利用（合法域名做跳板骗取信任）。防御：**白名单**校验跳转目标（只允许站内路径或可信域名列表，相对路径用 `startsWith('/')` 且排除 `//`）、不直接用 URL 参数做 location 跳转、跳外部时加中间确认页。[详细解析](../by-domain/05-security.md#FB-05-SE-P-005)
- **Q**：什么是供应链攻击？前端项目有哪些典型风险点？  
  **A**：通过污染第三方依赖/工具链攻击最终用户：typosquatting（仿冒包名）、恶意 postinstall 脚本、合法包被投毒（event-stream 事件）、锁文件篡改、CDN 资源被替换。防御：lockfile + integrity 校验、`npm ci` 安装、依赖审计（npm audit/Snyk）、锁定安装源与私有 registry 代理、第三方脚本加 **SRI** 完整性校验、CI 中禁用生命周期脚本（`--ignore-scripts`）。[详细解析](../by-domain/05-security.md#FB-05-SE-P-007)
- **Q**：什么是 MIME Sniffing 攻击？如何防御？  
  **A**：浏览器"嗅探"响应内容猜测类型，可能把攻击者上传的 `.txt`/图片文件按 HTML 执行（存储型 XSS 路径）。防御：响应头 **`X-Content-Type-Options: nosniff`** 禁止嗅探、上传文件存独立域名（沙箱域）、强制 `Content-Disposition: attachment` 下载、严格校验上传类型与内容。[详细解析](../by-domain/05-security.md#FB-05-SE-P-004)
- **Q**：什么是会话固定攻击（Session Fixation）？如何防御？  
  **A**：攻击者先拿到一个 sessionId 并诱导受害者用它登录（URL 传 sessionId 或种 Cookie），受害者登录后攻击者用同一 id 冒名。防御：**登录成功后立即更换 sessionId**（重新生成会话）、只接受 Cookie 传 sessionId（禁用 URL 重写）、绑定 UA/IP 等指纹做异常检测。[详细解析](../by-domain/05-security.md#FB-05-CO-A-001)
- **Q**：JSONP 有哪些安全风险？  
  **A**：JSONP 通过 `<script src>` 跨域取数据：① 回调名注入——回调名未过滤可注入任意 JS（XSS）；② 数据泄露——目标接口若靠 Cookie 鉴权，恶意页面可跨域读走用户数据（变相 CSRF 读）；③ 无法校验来源与完整性。现代项目用 CORS 替代；必须使用时应校验 Referer/Token、回调名严格白名单、数据不含敏感信息。[详细解析](../by-domain/05-security.md#FB-05-CO-A-007)

## 防御机制与凭证

- **Q**：什么是 HSTS？它如何防御 SSL 剥离？  
  **A**：响应头 `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`：浏览器记住该域**强制走 HTTPS**，之后所有 HTTP 请求在本地直接改写，杜绝"首次 HTTP 访问被降级篡改"（SSL 剥离）。加入浏览器 preload 列表后连首次访问也强制。注意设错会让站点长期无法回退 HTTP。[详细解析](../by-domain/05-security.md#FB-05-CO-A-003)
- **Q**：SRI（Subresource Integrity）的原理与用法？  
  **A**：给 `<script>`/`<link>` 加 `integrity="sha384-..."` 属性，浏览器下载后计算哈希与属性比对，不一致则拒绝执行——防 CDN 资源被篡改（供应链投毒）。用法：构建时生成哈希写入 HTML，配合 `crossorigin="anonymous"`。局限：内容更新必须同步换哈希，动态内容不适用。[详细解析](../by-domain/05-security.md#FB-05-CO-A-004)
- **Q**：JWT 在前端应该如何安全存储和传输？  
  **A**：存储权衡：放 **HttpOnly + Secure + SameSite Cookie**（防 XSS 窃取，配 CSRF Token 防伪造）优于 localStorage（XSS 可读）。传输：仅 HTTPS、放 `Authorization: Bearer` 头（放 Cookie 则自动携带需防 CSRF）。使用：access token 短时效（分钟级）+ refresh token 轮换；payload 不存敏感明文（Base64 仅编码）；验签必须用指定算法、禁 `alg: none` 与算法混淆。[详细解析](../by-domain/05-security.md#FB-05-SE-A-004)
- **Q**：localStorage / sessionStorage 存敏感数据有什么风险？  
  **A**：两者都可被同源任意 JS 读取——一旦发生 XSS，攻击者直接拿走 token，且 localStorage **长期持久**（关了浏览器还在），比内存/Cookie 更糟。sessionStorage 随标签页关闭清除略好但同样怕 XSS。准则：敏感凭证优先 HttpOnly Cookie；不得不用 Web Storage 时缩短时效、敏感数据加密存储、配合严格 CSP 降低 XSS 概率。[详细解析](../by-domain/05-security.md#FB-05-SE-B-001)
- **Q**：OAuth 2.0 授权码模式的基本流程？前端注意事项？  
  **A**：流程：跳授权页（client_id、redirect_uri、state、code_challenge）→ 用户授权 → 携带 **code** 回调 redirect_uri → 用 code 换 access_token（+ PKCE 校验）→ 调资源。前端要点：用 `state` 防 CSRF、回调后清理 URL 中的 code、PKCE（`code_verifier`/`code_challenge`）替代已废弃的隐式模式、token 不落 localStorage、redirect_uri 严格白名单。[详细解析](../by-domain/05-security.md#FB-05-SE-A-008)
- **Q**：OAuth 隐式模式有什么问题？PKCE 如何解决？  
  **A**：隐式模式把 access_token 直接放 URL fragment 返回：token 暴露于浏览器历史/日志/Referer，且无客户端身份校验，已被弃用。PKCE 为授权码模式加一层：客户端生成随机 `code_verifier`，授权请求带其哈希 `code_challenge`；换 token 时必须出示 verifier 原文。即使 code 被截获，攻击者没有 verifier 也换不到 token，公共客户端（SPA/App）因此安全。[详细解析](../by-domain/05-security.md#FB-05-SE-P-012)
- **Q**：为什么说"永远不信任用户输入"？前端如何处理不可信数据？  
  **A**：所有外部输入——表单、URL 参数、接口返回、postMessage、本地存储——都可能被篡改，前端校验随时可被绕过（直接发包）。处理原则：展示前按上下文**转义**、进 DOM sink 前**白名单过滤**、postMessage 校验 `event.origin` 与数据 schema、数字/枚举强转校验、上传校验类型与内容；安全决策（权限、价格）永远以服务端校验为准。[详细解析](../by-domain/05-security.md#FB-05-SE-B-003)
- **Q**：Referrer-Policy 有哪些常见取值？对隐私的影响？  
  **A**：控制跳转/子资源请求携带多少来源信息：`no-referrer`（完全不带）、`origin`（只带源）、`strict-origin-when-cross-origin`（**默认**：同源带完整 URL，跨源 HTTPS→HTTPS 只带源，降级不带）、`same-origin`（仅同源带）。隐私价值：避免 URL 中的 token/敏感参数经 Referer 泄漏给第三方。[详细解析](../by-domain/05-security.md#FB-05-CO-B-009)
- **Q**：如何安全地实现一个富文本编辑器？  
  **A**：风险核心是用户 HTML 入 DOM 引发存储型 XSS。防御链：① 输入侧用 **DOMPurify** 等白名单过滤（只放行安全标签/属性，禁 script、on* 事件、javascript: URL）；② 输出经框架转义或再次过滤（双向设防）；③ 配 CSP 禁内联脚本兜底；④ 图片/链接 src 校验协议白名单（http/https）、禁 `javascript:`；⑤ 服务端落库前再过滤一次。[详细解析](../by-domain/05-security.md#FB-05-SC-A-001)
- **Q**：前端敏感日志如何脱敏？  
  **A**：原则：最小化采集 + 采集即脱敏。手段：① 建立敏感字段清单（手机号、身份证、银行卡、token、密码），序列化前正则/掩码替换（保留前后位便于对账）；② URL 与 body 中的 query/token 参数剔除；③ 错误堆栈与接口报文按需采样；④ 传输与存储加密、访问控制与保留期限；⑤ 合规（个保法/GDPR）要求告知与可删除。[详细解析](../by-domain/05-security.md#FB-05-CO-A-008)
