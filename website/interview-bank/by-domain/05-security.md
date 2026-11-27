# Web 安全面试题

> 本题库共收录 **73** 道面试题（基础 13 / 进阶 24 / 深入 23 / 架构 13）。
> 本文件收录 Web 安全相关面试题，目标题量 120 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题。
> 难度覆盖：基础、进阶、深入、架构。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（13 道）{#basic}

<a id="FB-05-CO-B-001"></a>
### FB-05-CO-B-001：什么是 XSS？它有哪些常见类型？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全、03 浏览器原理
**标签**：XSS、存储型 XSS、反射型 XSS、DOM 型 XSS、注入攻击
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 XSS（跨站脚本攻击）的概念，并说明存储型、反射型和 DOM 型 XSS 的区别与典型触发场景。

**参考答案**：

XSS（Cross-Site Scripting）是指攻击者将恶意脚本注入到网页中，使其在用户浏览器中执行，从而窃取 Cookie、会话令牌、钓鱼或执行恶意操作。

三种常见类型：

1. **存储型 XSS（Stored XSS）**：恶意脚本被持久化存储到服务器（如数据库、评论、文章），所有访问该页面的用户都会执行。危害最大。
2. **反射型 XSS（Reflected XSS）**：恶意脚本通过 URL 参数等传给服务器，服务器立即将脚本反射回响应页面，通常需要诱骗用户点击恶意链接。
3. **DOM 型 XSS（DOM-based XSS）**：恶意输入通过前端 JavaScript 操作 DOM 时直接触发，不经过服务器响应，如 `innerHTML`、`eval`、`location.hash`。

```html
<!-- 反射型示例：攻击者构造 URL -->
https://example.com/search?q=<script>alert(document.cookie)</script>

<!-- DOM 型示例 -->
<script>
  document.write(location.hash.slice(1)); // #<img src=x onerror=alert(1)>
</script>
```

**评分维度**：
- 概念准确性（40%）：能否说清 XSS 的本质是脚本注入
- 三种类型区分（40%）：能否从触发点、持久化、是否经过服务器区分
- 举例能力（20%）：能否给出每种类型的简单示例

**常见错误**：
- 只提到反射型 XSS，忽略存储型和 DOM 型
- 认为 XSS 只能窃取 Cookie，忽略键盘记录、钓鱼、挖矿等
- 认为前端框架默认能完全防御 XSS

**延伸追问**：
- 如果候选人答对了，可追问：Vue/React 为什么能防御大部分 XSS？还有哪些场景会绕过？
- 如果候选人答错了，可引导：如果用户输入直接写到页面里，会发生什么？

**相关题目**：
- [FB-05-SE-A-001 如何系统防御 XSS](#FB-05-SE-A-001)
- [FB-05-SE-P-001 深入分析 DOM 型 XSS](#FB-05-SE-P-001)

**参考资源**：
- [MDN - Cross-site scripting](https://developer.mozilla.org/en-US/docs/Web/Security/Types_of_attacks#cross-site_scripting_xss)
- [OWASP - XSS](https://owasp.org/www-community/attacks/xss/)

**口头回答版**：
> XSS（Cross-Site Scripting）是指攻击者将恶意脚本注入到网页中，使其在用户浏览器中执行，从而窃取 Cookie、会话令牌、钓鱼或执行恶意操作。 存储型 XSS（Stored XSS）：恶意脚本被持久化存储到服务器（如数据库、评论、文章），所有访问该页面的用户都会执行。 反射型 XSS（Reflected XSS）：恶意脚本通过 URL 参数等传给服务器，服务器立即将脚本反射回响应页面，通常需要诱骗用户点击恶意链接。 DOM 型 XSS（DOM-based XSS）：恶意输入通过前端 JavaScript 操作 DOM 时直接触发，不经过服务器响应，如 innerHTML、eval、location.hash。

---

<a id="FB-05-CO-B-002"></a>
### FB-05-CO-B-002：什么是 CSRF？如何防御？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：CSRF、跨站请求伪造、Token、SameSite
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CSRF（跨站请求伪造）的攻击原理，并列举至少三种防御方法。

**参考答案**：

CSRF（Cross-Site Request Forgery）是指攻击者诱导已登录用户在不知情的情况下，向目标站点发起恶意请求。浏览器会自动携带该域下的 Cookie，因此服务器会误认为是用户本人的合法操作。

典型场景：用户登录银行网站后访问恶意页面，恶意页面自动提交转账表单。

防御方法：

1. **CSRF Token**：服务端生成随机 Token 嵌入表单或响应头，敏感操作必须携带并校验。
2. **SameSite Cookie**：设置 `SameSite=Lax` 或 `Strict`，限制第三方站点携带 Cookie。
3. **校验 Referer/Origin**：检查请求来源，拒绝来自非本站的请求。
4. **二次确认**：敏感操作增加验证码、短信验证或密码确认。
5. **自定义请求头**：如 `X-Requested-With`，跨域简单请求无法自定义头部。

```http
Set-Cookie: session=xxx; HttpOnly; Secure; SameSite=Lax
```

**评分维度**：
- 攻击原理理解（40%）：能否说清利用浏览器自动携带 Cookie 的机制
- 防御方法数量与准确性（40%）：至少说出 3 种并解释原理
- 实际应用意识（20%）：能否结合业务说明如何选择防御手段

**常见错误**：
- 把 CSRF 和 XSS 混淆
- 认为只要用了 HTTPS 就能防 CSRF
- 认为前端校验 Referer 足够安全（可被绕过）

**延伸追问**：
- `SameSite=None` 和 `SameSite=Lax` 有什么区别？什么场景必须用 `None`？
- 如果接口既要支持跨域调用又要防 CSRF，该如何设计？

**相关题目**：
- [FB-05-SE-A-002 CSRF Token 的设计与校验](#FB-05-SE-A-002)
- [FB-05-CO-B-003 Cookie 安全属性](#FB-05-CO-B-003)

**参考资源**：
- [OWASP - CSRF](https://owasp.org/www-community/attacks/csrf/)
- [MDN - SameSite](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie/SameSite)

**口头回答版**：
> CSRF（Cross-Site Request Forgery）是指攻击者诱导已登录用户在不知情的情况下，向目标站点发起恶意请求。 浏览器会自动携带该域下的 Cookie，因此服务器会误认为是用户本人的合法操作。 典型场景：用户登录银行网站后访问恶意页面，恶意页面自动提交转账表单。 CSRF Token：服务端生成随机 Token 嵌入表单或响应头，敏感操作必须携带并校验。

---

<a id="FB-05-CO-B-003"></a>
### FB-05-CO-B-003：Cookie 的 HttpOnly、Secure、SameSite 属性分别有什么作用？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：Cookie、HttpOnly、Secure、SameSite、会话安全
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Cookie 的三个关键安全属性 `HttpOnly`、`Secure`、`SameSite` 的作用，并解释为什么需要同时使用它们。

**参考答案**：

1. **HttpOnly**：禁止 JavaScript 通过 `document.cookie` 访问该 Cookie，可有效防御 XSS 窃取会话 Cookie。
2. **Secure**：Cookie 只在 HTTPS 连接中传输，防止明文 HTTP 被窃听或中间人攻击。
3. **SameSite**：控制 Cookie 在跨站请求中是否发送，用于防御 CSRF。
   - `Strict`：仅同站请求携带，最严格。
   - `Lax`：允许顶部导航（如 a 链接）携带，阻止 POST 等危险跨站请求，推荐默认值。
   - `None`：允许跨站携带，必须配合 `Secure`。

三者应组合使用：

```http
Set-Cookie: session=xxx; HttpOnly; Secure; SameSite=Lax; Path=/
```

**评分维度**：
- 三个属性作用（60%）：分别评估 HttpOnly、Secure、SameSite 的理解
- 组合使用意识（20%）：能否说明为什么需要同时设置
- 场景选择能力（20%）：能否根据业务选择 SameSite 值

**常见错误**：
- 认为 HttpOnly 能防 CSRF（实际防 XSS 窃取 Cookie）
- 认为 Secure 能防 XSS（实际防传输窃听）
- 在需要跨域嵌入的场景误用 SameSite=Strict

**延伸追问**：
- 如果业务是跨域 iframe 嵌入，SameSite 应该怎么配？
- 为什么 `SameSite=None` 必须配合 `Secure`？

**相关题目**：
- [FB-05-CO-B-002 什么是 CSRF](#FB-05-CO-B-002)
- [FB-05-SE-A-006 postMessage 安全](#FB-05-SE-A-006)

**参考资源**：
- [MDN - Set-Cookie](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Set-Cookie)

**口头回答版**：
> HttpOnly：禁止 JavaScript 通过 document.cookie 访问该 Cookie，可有效防御 XSS 窃取会话 Cookie。 Secure：Cookie 只在 HTTPS 连接中传输，防止明文 HTTP 被窃听或中间人攻击。 SameSite：控制 Cookie 在跨站请求中是否发送，用于防御 CSRF。 - Strict：仅同站请求携带，最严格。

---

<a id="FB-05-CO-B-004"></a>
### FB-05-CO-B-004：HTTPS 为什么比 HTTP 更安全？TLS 握手过程是怎样的？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全、04 计算机网络
**标签**：HTTPS、TLS、SSL、中间人、加密、握手
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请简述 HTTPS 相比 HTTP 的安全优势，并描述 TLS 握手的主要步骤。

**参考答案**：

HTTPS = HTTP + TLS/SSL，提供：

1. **机密性**：通过对称加密防止窃听。
2. **完整性**：通过 MAC（消息认证码）防止篡改。
3. **身份认证**：通过数字证书验证服务器身份，防止中间人冒充。

TLS 1.2 握手简化步骤：

1. 客户端发送 `ClientHello`，包含支持的 TLS 版本、密码套件、随机数。
2. 服务器返回 `ServerHello`、证书（Certificate）、服务器随机数。
3. 客户端验证证书，生成 Pre-Master Secret，用服务器公钥加密后发送。
4. 双方根据随机数和 Pre-Master Secret 生成会话密钥。
5. 客户端发送 `Finished`，服务器返回 `Finished`，后续使用对称加密通信。

TLS 1.3 简化为 1-RTT（甚至 0-RTT 会话恢复），并移除了不安全的算法。

**评分维度**：
- HTTPS 安全优势（40%）：机密性、完整性、身份认证
- TLS 握手步骤（40%）：ClientHello、证书验证、密钥交换、Finished
- TLS 版本差异（20%）：是否提到 TLS 1.3 优化

**常见错误**：
- 认为 HTTPS 只是加密了 URL（实际 URL 仍可见，内容加密）
- 忽略证书验证环节
- 把 TLS 和 SSL 混为一谈但不说明版本差异

**延伸追问**：
- 如果用户忽略证书警告继续访问，会发生什么？
- 什么是 HSTS？为什么需要它？

**相关题目**：
- [FB-05-SE-A-007 MITM 与 HSTS](#FB-05-SE-A-007)
- [FB-05-SE-R-003 前端加密与密钥管理](#FB-05-SE-R-003)

**参考资源**：
- [MDN - HTTPS](https://developer.mozilla.org/en-US/docs/Glossary/https)
- [Cloudflare - TLS handshake](https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/)

**口头回答版**：
> HTTPS = HTTP + TLS/SSL，提供： 机密性：通过对称加密防止窃听。 完整性：通过 MAC（消息认证码）防止篡改。 身份认证：通过数字证书验证服务器身份，防止中间人冒充。

---

<a id="FB-05-CO-B-005"></a>
### FB-05-CO-B-005：什么是 CORS？为什么会出现 CORS 错误？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全、04 计算机网络
**标签**：CORS、同源策略、跨域、预检请求
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CORS（跨域资源共享）的作用，并说明什么情况下会触发预检请求（Preflight）。

**参考答案**：

CORS 是浏览器实现的跨域访问控制机制。同源策略（Same-Origin Policy）默认禁止跨域读取资源，CORS 通过 HTTP 头部让服务器声明哪些源可以访问资源。

常见 CORS 响应头：

```http
Access-Control-Allow-Origin: https://example.com
Access-Control-Allow-Methods: GET, POST, PUT
Access-Control-Allow-Headers: Content-Type, Authorization
Access-Control-Allow-Credentials: true
```

预检请求（OPTIONS）触发条件：

1. 请求方法不是 GET/HEAD/POST。
2. 自定义了请求头（如 `Authorization`、`X-Request-Id`）。
3. Content-Type 不是 `application/x-www-form-urlencoded`、`multipart/form-data`、`text/plain`。

简单请求不会触发预检，浏览器直接发送并检查响应头。

**评分维度**：
- CORS 作用理解（40%）：能否说清是浏览器安全策略而非服务器拦截
- 预检条件（40%）：能否准确说出触发条件
- 实际排错能力（20%）：能否根据报错判断是缺少哪个头

**常见错误**：
- 认为 CORS 是服务器拒绝请求（实际是浏览器拦截响应）
- 混淆 `Access-Control-Allow-Origin: *` 和带凭据的跨域
- 认为关闭浏览器 CORS 插件是合理解决方案

**延伸追问**：
- 为什么 `Access-Control-Allow-Origin: *` 不能和 `Access-Control-Allow-Credentials: true` 一起用？
- 如何处理多个来源的 CORS？

**相关题目**：
- [FB-05-SE-A-005 CORS 配置错误与安全风险](#FB-05-SE-A-005)

**参考资源**：
- [MDN - CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

**口头回答版**：
> CORS 是浏览器实现的跨域访问控制机制。 同源策略（Same-Origin Policy）默认禁止跨域读取资源，CORS 通过 HTTP 头部让服务器声明哪些源可以访问资源。 常见 CORS 响应头： 预检请求（OPTIONS）触发条件：

---

<a id="FB-05-CO-B-006"></a>
### FB-05-CO-B-006：什么是 CSP？它如何帮助防御 XSS？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：CSP、内容安全策略、XSS、内联脚本
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 CSP（Content Security Policy）的基本概念，并说明它如何降低 XSS 风险。

**参考答案**：

CSP 是一种声明式安全机制，通过 HTTP 头 `Content-Security-Policy` 告诉浏览器哪些资源可以加载和执行，从而限制恶意脚本运行。

常见指令：

- `default-src`：默认资源策略
- `script-src`：允许执行的脚本来源
- `style-src`：允许的样式来源
- `img-src`：允许的图片来源
- `connect-src`：允许的 AJAX/WebSocket 目标
- `frame-ancestors`：控制哪些页面可以嵌入当前页

防御 XSS 的方式：

1. 禁止内联脚本：`script-src 'self'`
2. 禁止 `eval`：`script-src 'self';`（默认不允许 `unsafe-eval`）
3. 限制脚本来源：仅允许可信 CDN 或本域
4. 报告违规行为：`report-uri` 或 `report-to`

```http
Content-Security-Policy: default-src 'self'; script-src 'self' https://cdn.example.com; img-src 'self' data:
```

**评分维度**：
- CSP 概念理解（40%）：能否说清是资源加载和执行白名单
- 关键指令（30%）：能否说出 script-src、default-src 等
- XSS 防御原理（30%）：能否解释禁止内联脚本和 eval 的作用

**常见错误**：
- 认为 CSP 能完全替代输入输出编码
- 使用 `unsafe-inline` 和 `unsafe-eval` 后认为 CSP 仍有意义（意义大幅降低）
- 忽略 CSP 报告机制

**延伸追问**：
- 如果业务必须使用内联脚本，CSP 该怎么配置？
- `nonce` 和 `hash` 在 CSP 中如何使用？

**相关题目**：
- [FB-05-SE-A-003 CSP 策略配置实战](#FB-05-SE-A-003)
- [FB-05-SD-R-003 设计 CSP 部署策略](#FB-05-SD-R-003)

**参考资源**：
- [MDN - CSP](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)
- [CSP Quick Reference](https://content-security-policy.com/)

**口头回答版**：
> CSP 是一种声明式安全机制，通过 HTTP 头 Content-Security-Policy 告诉浏览器哪些资源可以加载和执行，从而限制恶意脚本运行。 - default-src：默认资源策略 - script-src：允许执行的脚本来源 - style-src：允许的样式来源

---

<a id="FB-05-SE-B-001"></a>
### FB-05-SE-B-001：localStorage 和 sessionStorage 的安全风险有哪些？

**题型**：安全题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全、03 浏览器原理
**标签**：localStorage、sessionStorage、XSS、敏感数据、同源
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 localStorage 和 sessionStorage 的安全隐患，以及哪些数据不适合存放在其中。

**参考答案**：

两者都是浏览器同源（origin）下的键值存储，但存在以下安全风险：

1. **XSS 可读**：一旦页面存在 XSS 漏洞，攻击脚本可直接读取 `localStorage` 和 `sessionStorage`。
2. **无过期机制**：localStorage 持久保存，设备被物理访问或恶意软件读取风险更高。
3. **不随 HTTP 请求自动发送**：这既是优点也是缺点，无法像 HttpOnly Cookie 一样被保护。
4. **同源共享**：同一 origin 下所有页面/标签共享，子域名或路径隔离不足。

不适合存放的数据：

- 访问令牌（Access Token）尤其是长期有效的
- 用户密码、身份证、银行卡等敏感信息
- 刷新令牌（Refresh Token）

替代方案：

- 短期 Access Token 可放内存
- Refresh Token 应放 HttpOnly Cookie
- 敏感信息建议放服务端会话

**评分维度**：
- XSS 可读风险（40%）：能否说清存储与 Cookie 在安全上的核心差异
- 不适合存放的数据（30%）：能否举出敏感数据类型
- 替代方案（30%）：能否给出合理的存储建议

**常见错误**：
- 认为 sessionStorage 完全安全（XSS 下同样可读）
- 认为 localStorage 有 HttpOnly 等价机制
- 把 JWT 长期存在 localStorage 并认为是最佳实践

**延伸追问**：
- 如果一定要把 token 放前端，放内存和放 storage 有什么区别？
- 单页应用中如何安全地管理登录状态？

**相关题目**：
- [FB-05-SE-A-004 JWT 安全存储与传输](#FB-05-SE-A-004)
- [FB-05-SE-R-003 前端加密与密钥管理](#FB-05-SE-R-003)

**参考资源**：
- [OWASP - HTML5 Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html)

**口头回答版**：
> 两者都是浏览器同源（origin）下的键值存储，但存在以下安全风险： XSS 可读：一旦页面存在 XSS 漏洞，攻击脚本可直接读取 localStorage 和 sessionStorage。 无过期机制：localStorage 持久保存，设备被物理访问或恶意软件读取风险更高。 不随 HTTP 请求自动发送：这既是优点也是缺点，无法像 HttpOnly Cookie 一样被保护。

---

<a id="FB-05-SE-B-002"></a>
### FB-05-SE-B-002：前端视角下，SQL 注入是如何发生的？如何防御？

**题型**：安全题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：SQL 注入、输入校验、参数化查询、前后端分离
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
SQL 注入虽然主要发生在后端，但前端也能起到关键防御作用。请说明前端能做哪些事来降低 SQL 注入风险。

**参考答案**：

SQL 注入本质是用户输入被当作 SQL 代码执行。前端虽不直接执行 SQL，但以下行为会影响风险：

1. **输入校验**：在提交前校验数据类型、长度、格式（如数字字段拒绝非数字字符），减少恶意输入到达后端。
2. **避免拼接参数**：不要把用户输入直接拼接到 URL 查询字符串或请求体中作为命令片段。
3. **使用参数化 API**：调用后端时明确区分数据和指令，GraphQL 等查询语言也应注意变量绑定。
4. **输出展示安全**：即使后端做了防御，前端展示数据时也要防止 XSS。

前端示例：

```js
// 不推荐：直接拼接搜索条件
const query = `SELECT * FROM users WHERE name = '${userInput}'`;

// 推荐：通过 API 传参，由后端使用参数化查询
fetch('/api/search', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: userInput })
});
```

**评分维度**：
- 理解 SQL 注入本质（30%）：用户输入被解释为代码
- 前端防御措施（40%）：输入校验、避免拼接、参数化 API
- 前后端协作意识（30%）：强调后端是主要防御点，前端是辅助

**常见错误**：
- 认为前端做转义就能防 SQL 注入
- 在前端拼接 SQL 语句再发给后端执行
- 忽略后端参数化查询的重要性

**延伸追问**：
- 如果后端提供的是 GraphQL 接口，前端如何防止类似注入？
- 前端校验能完全替代后端校验吗？为什么？

**参考资源**：
- [OWASP - SQL Injection](https://owasp.org/www-community/attacks/SQL_Injection)

**口头回答版**：
> SQL 注入本质是用户输入被当作 SQL 代码执行。 前端虽不直接执行 SQL，但以下行为会影响风险： 输入校验：在提交前校验数据类型、长度、格式（如数字字段拒绝非数字字符），减少恶意输入到达后端。 避免拼接参数：不要把用户输入直接拼接到 URL 查询字符串或请求体中作为命令片段。

---

<a id="FB-05-SE-B-003"></a>
### FB-05-SE-B-003：为什么说“永远不信任用户输入”？前端应如何处理不可信数据？

**题型**：安全题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：输入校验、输出编码、XSS、不可信数据、防御纵深
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释"永远不信任用户输入"的安全原则，并说明前端在接收和展示用户输入时应采取的措施。

**参考答案**：

"永远不信任用户输入"是安全编程的核心原则：任何来自用户或外部系统的数据都可能被恶意构造，必须在验证和清理后才能使用。

前端处理不可信数据的措施：

1. **输入校验（Input Validation）**：
   - 白名单校验：只允许预期的字符、格式、长度。
   - 类型转换：数字字段必须转为数字后再使用。
   - 客户端校验是提升体验，不能替代服务端校验。

2. **输出编码（Output Encoding）**：
   - 插入 HTML 前进行 HTML 实体编码。
   - 插入 URL 前进行 URL 编码。
   - 插入 JavaScript/JSON 前进行对应上下文编码。

3. **避免危险 API**：
   - 不用 `innerHTML`、`document.write` 插入不可信内容。
   - 不用 `eval`、`setTimeout(string)` 执行用户输入。

4. **使用框架安全机制**：
   - React 的 `{}` 默认转义、Vue 的 `&#123;&#123; &#125;&#125;`、Angular 的绑定均会自动编码。

```js
// 危险
el.innerHTML = userInput;

// 安全
element.textContent = userInput;
```

**评分维度**：
- 原则理解（30%）：能否解释为什么要默认不信任
- 输入校验（30%）：白名单、类型、长度
- 输出编码与危险 API（40%）：能否说出具体做法

**常见错误**：
- 认为前端校验可以替代后端校验
- 用黑名单（如过滤 `<script>`）替代白名单和编码
- 认为现代框架自动转义后可以随意使用 `dangerouslySetInnerHTML`

**延伸追问**：
- 如果用户输入要展示为富文本，应该怎么做？
- 黑名单过滤 `<script>` 有什么绕过方式？

**相关题目**：
- [FB-05-SC-A-001 如何安全实现富文本编辑器](#FB-05-SC-A-001)
- [FB-05-SE-A-001 如何系统防御 XSS](#FB-05-SE-A-001)

**参考资源**：
- [OWASP - Input Validation](https://owasp.org/www-community/controls/Input_Validation)

**口头回答版**：
> "永远不信任用户输入"是安全编程的核心原则：任何来自用户或外部系统的数据都可能被恶意构造，必须在验证和清理后才能使用。 前端处理不可信数据的措施： 输入校验（Input Validation）： - 白名单校验：只允许预期的字符、格式、长度。

---

<a id="FB-05-SE-B-004"></a>
### FB-05-SE-B-004：什么是点击劫持（Clickjacking）？如何防御？

**题型**：安全题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：点击劫持、X-Frame-Options、frame-ancestors、UI 欺骗
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释点击劫持的攻击方式，并列举防御点击劫持的方法。

**参考答案**：

点击劫持是指攻击者通过 iframe 将目标网站透明覆盖在恶意页面上，诱导用户点击目标网站的按钮，从而执行非用户本意的操作（如点赞、转账、关注）。

防御方法：

1. **X-Frame-Options HTTP 头**：
   - `DENY`：禁止任何页面嵌入。
   - `SAMEORIGIN`：仅允许同域嵌入。

2. **CSP frame-ancestors**：
   - `frame-ancestors 'none'`：不允许嵌入。
   - `frame-ancestors 'self' https://trusted.com`：仅允许指定来源。

3. **JavaScript 帧破坏（Frame Busting）**：
   - 通过 JS 检测 `window.top !== window.self` 并跳转，但不可靠，现代推荐用响应头。

```http
X-Frame-Options: DENY
Content-Security-Policy: frame-ancestors 'none'
```

**评分维度**：
- 攻击原理解释（40%）：iframe 透明覆盖、诱导点击
- 防御方法（40%）：X-Frame-Options、CSP frame-ancestors
- 方案选择（20%）：为什么响应头比 JS 更可靠

**常见错误**：
- 认为点击劫持是 XSS 的一种
- 只提 JS 防嵌套，忽略 HTTP 头
- 混淆 `X-Frame-Options` 和 `frame-ancestors` 的优先级

**延伸追问**：
- 如果业务确实需要被第三方 iframe 嵌入，该怎么安全实现？
- `X-Frame-Options` 和 `frame-ancestors` 同时存在时以哪个为准？

**相关题目**：
- [FB-05-SE-P-008 点击劫持高级防御](#FB-05-SE-P-008)
- [FB-05-SC-R-002 第三方脚本与 iframe 安全](#FB-05-SC-R-002)

**参考资源**：
- [OWASP - Clickjacking](https://owasp.org/www-community/attacks/Clickjacking)
- [MDN - X-Frame-Options](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options)

**口头回答版**：
> 点击劫持是指攻击者通过 iframe 将目标网站透明覆盖在恶意页面上，诱导用户点击目标网站的按钮，从而执行非用户本意的操作（如点赞、转账、关注）。 X-Frame-Options HTTP 头： - DENY：禁止任何页面嵌入。 - SAMEORIGIN：仅允许同域嵌入。

---
<a id="FB-05-CO-B-007"></a>
### FB-05-CO-B-007：输入验证在前端应遵循哪些原则？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：输入验证、白名单、XSS、安全
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明前端输入验证的原则及与服务端验证的关系。

**参考答案**：

前端输入验证的核心原则可以归纳为五条：

1. **白名单优于黑名单**：定义"允许什么"而不是"禁止什么"。黑名单（如过滤 `<script>` 关键字）永远跟不上攻击者的变形手段，白名单（如手机号只接受 `1\d{10}`）才是收敛的。
2. **在信任边界处校验**：数据进入系统的每个入口（表单提交、URL 参数、postMessage、localStorage 读回、接口响应）都要校验，不能假设"上一次已经验过"。
3. **按类型、长度、格式、取值范围校验**：数字字段先转类型再比较，字符串限制长度和字符集，枚举值必须在白名单内。校验前先规范化（Unicode NFC、URL 解码），否则攻击者用双重编码绕过。
4. **校验与编码是两件事**：输入校验防的是"脏数据进系统"，输出编码防的是 XSS。校验通过的字符串直接拼进 `innerHTML` 照样可以 XSS，输出到 DOM/JS/CSS/URL 上下文前必须按上下文编码。
5. **前端校验只服务于体验，服务端必须终验**：前端校验即时反馈、减少无效请求，但攻击者用 curl/Postman/DevTools 可以直接绕过全部前端逻辑，服务端不校验等于没校验。

```js
// 白名单校验示例：先规范化，再按类型和格式校验
function validateUsername(input) {
  const value = String(input).normalize('NFC').trim();
  if (!/^[a-zA-Z0-9_]{3,16}$/.test(value)) {
    throw new Error('用户名只允许 3-16 位字母、数字、下划线');
  }
  return value;
}
```



**评分维度**：
- 白名单（30%）：允许什么而非禁止什么
- 多层校验（30%）：前端+服务端
- 上下文转义（40%）：输出到 DOM/JS/CSS 前转义

**常见错误**：

- 用黑名单过滤 `<script>`、`alert` 等关键字，被大小写混淆（`<ScRiPt>`）、HTML 实体编码（`&#x3c;`）、注释拆分（`<scr/**/ipt>`）轻松绕过。
- 先校验后解码，攻击者提交双重 URL 编码的 `%253Cscript%253E`，校验时不是标签，服务端解码后还原成 `<script>`。
- 认为"校验通过的数据就是安全的"，随后用 `innerHTML` 渲染——校验防注入数据，编码防注入执行，两者不能互相替代。
- 认为前端校验通过后服务端可以免检，攻击者直接调接口绕过全部前端逻辑。


**口头回答版**：
> 前端输入验证使用白名单、多层校验，并不可信数据进入 DOM 前按上下文转义；服务端必须再次校验。

<a id="FB-05-CO-B-008"></a>
### FB-05-CO-B-008：HTTPS 证书过期或域名不匹配会发生什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：HTTPS、证书、TLS、错误处理
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请解释证书过期、域名不匹配、不受信任 CA 时浏览器的行为。

**参考答案**：

浏览器在 TLS 握手时校验证书，三类典型问题的行为如下：

1. **证书过期（NET::ERR_CERT_DATE_INVALID）**：证书的 `notBefore`/`notAfter` 界定有效期，过期后浏览器认为无法保证证书当前仍合法，整页拦截并显示安全警告。CA 缩短有效期（Let's Encrypt 90 天、行业趋势向更短）就是为了压缩密钥泄露后的利用窗口。
2. **域名不匹配（NET::ERR_CERT_COMMON_NAME_INVALID）**：浏览器用请求的主机名匹配证书的 SAN（Subject Alternative Name）列表。注意两点：CN 字段自 Chrome 58 起已被忽略，必须看 SAN；通配符证书 `*.example.com` 只覆盖一级子域，`a.b.example.com` 不匹配。
3. **不受信任的 CA / 证书链不完整（NET::ERR_CERT_AUTHORITY_INVALID）**：浏览器从叶子证书沿中间证书构建到内置根证书的信任链。自签名证书没有可信根，必然警告；服务器只发叶子证书不发中间证书时，部分客户端（老 Android、部分 API 客户端）无法补链而失败，而桌面 Chrome 可能因有缓存表现正常，极具迷惑性。

两个前端必须知道的工程事实：

- **HSTS 站点无法绕过警告**：开启 HSTS 后浏览器不提供"继续访问"按钮，证书异常 = 全站不可用。
- **证书错误没有 AJAX 层面的友好提示**：`fetch` 直接 reject，SPA 表现为"接口全挂"，监控上报里要和普通 5xx 区分开。

运维建议：接入 ACME 自动续期（certbot/acme.sh），在证书剩余 30/14/7 天时多点告警，灰度环境用短有效期证书演练续期流程。



**评分维度**：
- 过期（30%）：时间有效性
- 域名（30%）：CN/SAN 匹配
- 信任链（40%）：根证书与警告行为

**常见错误**：

- 以为 `*.example.com` 通配符证书能覆盖 `a.b.example.com`——通配符只匹配一级子域，多级子域会直接报域名不匹配。
- 服务器只配置叶子证书、漏配中间证书链，桌面浏览器因缓存中间证书表现正常，老 Android 和 API 客户端却大面积报错，排查方向被带偏。
- 以为 HSTS 站点证书异常时用户还能"点击继续访问"——HSTS 下浏览器移除绕过入口，站点直接整体不可用。
- 依赖人工日历提醒续期，没有 ACME 自动续期和有效期监控，证书半夜过期导致全站故障才被发现。


**口头回答版**：
> 证书过期、域名不匹配或 CA 不受信任时浏览器会拦截并警告，生产环境需监控证书有效期。

<a id="FB-05-CO-B-009"></a>
### FB-05-CO-B-009：Referrer-Policy 有哪些常见取值？对隐私有什么影响？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：05 Web 安全
**标签**：Referrer-Policy、隐私、安全头
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 no-referrer、strict-origin-when-cross-origin 等取值的含义。

**参考答案**：

Referer 头会携带来源页面的 URL，其中可能包含路径、查询参数里的敏感信息（搜索词、内部 ID、甚至误放进 URL 的 token）。`Referrer-Policy` 控制浏览器发出请求时携带多少来源信息，常见取值：

| 取值 | 含义 |
|------|------|
| `no-referrer` | 任何请求都不发送 Referer |
| `no-referrer-when-downgrade` | 默认不向更低安全级别（HTTPS→HTTP）发送，其余发完整 URL（旧默认） |
| `origin` | 只发送源（协议+域名+端口），不带路径 |
| `origin-when-cross-origin` | 同源发完整 URL，跨域只发源 |
| `same-origin` | 仅同源请求发送完整 URL，跨域不发 |
| `strict-origin` | 只发源，且 HTTPS→HTTP 降级时不发 |
| `strict-origin-when-cross-origin` | 现代浏览器默认值：同源完整、跨域仅源、降级不发 |
| `unsafe-url` | 任何情况都发完整 URL，风险最大 |

设置方式有三个粒度：HTTP 响应头（站点级）、`<meta name="referrer" content="...">`（页面级）、`<a>/<img>` 的 `referrerpolicy` 属性或 `fetch(url, { referrerPolicy })`（请求级，优先级最高）。

隐私与业务的平衡点：对外部站点跳转收紧（`strict-origin-when-cross-origin` 即可），对站内分析保留同源完整 Referer。特别注意 OAuth/支付回调页：URL 里带着 `code`/`token` 参数，页面内任何第三方资源请求都可能把完整 URL 通过 Referer 泄露出去，这类页面应显式设为 `no-referrer` 或 `origin`。


**评分维度**：
- 取值语义（50%）：各值区别
- 降级安全（20%）：HTTPS 到 HTTP
- 隐私平衡（30%）：业务分析与隐私保护

**常见错误**：

- 图省事全站配置 `no-referrer`，自家统计分析、CDN 防盗链的 Referer 校验、下游渠道的归因追踪全部失效。
- 使用 `unsafe-url`，把带 `code`、`token` 查询参数的 OAuth 回调 URL 完整泄露给页面内每一个第三方资源。
- 混淆 `origin` 与 `strict-origin`：前者在 HTTPS→HTTP 降级请求中仍然发送源信息，后者降级时不发送，安全性更高。
- 只配了响应头就以为万事大吉，忽略请求级 `referrerpolicy` 属性会覆盖页面策略，个别外链仍可能带着完整 Referer 出去。


**口头回答版**：
> Referrer-Policy 控制请求携带的 Referer 信息量，需在隐私保护和业务分析间取得平衡。
---

## 进阶题（24 道）{#advanced}

**口头回答版**：
> 点击劫持是指攻击者通过 iframe 将目标网站透明覆盖在恶意页面上，诱导用户点击目标网站的按钮，从而执行非用户本意的操作（如点赞、转账、关注）。 X-Frame-Options HTTP 头： - DENY：禁止任何页面嵌入。 - SAMEORIGIN：仅允许同域嵌入。

<a id="FB-05-SE-A-001"></a>
### FB-05-SE-A-001：如何系统性地防御 XSS？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全
**标签**：XSS、输入校验、输出编码、CSP、HttpOnly
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请从输入、输出、运行时、架构等多个层面，描述一套完整的 XSS 防御体系。

**参考答案**：

XSS 防御应遵循"纵深防御"原则，多层叠加：

1. **输入层**：
   - 服务端和客户端都做白名单校验。
   - 限制数据类型、长度、格式，拒绝明显恶意输入。

2. **输出层（最关键）**：
   - 根据上下文编码：HTML、HTML 属性、JavaScript、URL、CSS。
   - 使用框架自动转义机制（React/Vue/Angular）。
   - 必须插入 HTML 时使用 DOMPurify 等可信库进行清洗。

3. **运行时层**：
   - 设置 `HttpOnly` Cookie，防止脚本窃取会话。
   - 部署 CSP，禁止内联脚本和 eval。
   - 使用现代浏览器安全头：`X-Content-Type-Options: nosniff`。

4. **架构与流程层**：
   - 安全编码规范和 Code Review。
   - 引入 SAST/DAST 扫描和 XSS 专项测试。
   - 建立安全响应流程和漏洞赏金计划。

```http
Content-Security-Policy: default-src 'self'; script-src 'self'; object-src 'none'
X-Content-Type-Options: nosniff
Set-Cookie: session=xxx; HttpOnly; Secure; SameSite=Lax
```

**评分维度**：
- 防御层次完整性（40%）：输入、输出、运行时、流程
- 输出编码理解（30%）：上下文相关编码
- 实际落地能力（30%）：能否结合团队现状给出可执行方案

**常见错误**：
- 只说"转义"但不区分上下文
- 认为使用框架就高枕无忧
- 忽略流程和长期治理

**延伸追问**：
- 富文本场景下如何平衡功能和安全性？
- 如果业务需要支持用户自定义 HTML/CSS，应该怎么做？

**相关题目**：
- [FB-05-CO-B-001 什么是 XSS](#FB-05-CO-B-001)
- [FB-05-SC-A-001 如何安全实现富文本编辑器](#FB-05-SC-A-001)

**参考资源**：
- [OWASP - XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)

**口头回答版**：
> XSS 防御应遵循"纵深防御"原则，多层叠加： - 服务端和客户端都做白名单校验。 - 限制数据类型、长度、格式，拒绝明显恶意输入。 - 根据上下文编码：HTML、HTML 属性、JavaScript、URL、CSS。

---

<a id="FB-05-SE-A-002"></a>
### FB-05-SE-A-002：CSRF Token 应该如何生成、分发和校验？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全
**标签**：CSRF、CSRF Token、会话安全、随机数、双重 Cookie
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请详细说明 CSRF Token 的工作机制，包括生成、分发、校验流程，并说明常见的实现误区。

**参考答案**：

CSRF Token 是一种随机、不可预测、与用户会话绑定的值，用于证明请求确实来自本站页面。

**生成**：

- 使用加密安全的随机数生成器（如 Node.js `crypto.randomBytes`）。
- 长度建议至少 128 位（16 字节以上）。
- 可与会话绑定，也可按请求生成（更严格但影响性能）。

**分发**：

- 嵌入表单隐藏字段：`<input type="hidden" name="csrf_token" value="...">`
- 通过响应头或页面内联脚本注入到前端内存/元标签中。
- SPA 可通过登录接口返回，后续请求携带在 Header 中。

**校验**：

- 服务端从会话中取出预期 Token，与请求中的 Token 比对。
- 必须做常量时间比较，防止时序攻击。
- 校验失败立即拒绝并记录日志。

**常见误区**：

1. Token 可预测或使用简单算法生成。
2. Token 未与会话绑定，可被攻击者复用。
3. 仅对 POST 校验，忽略 PUT/DELETE 等。
4. 将 Token 放入 Cookie（违反设计初衷）。

**评分维度**：
- Token 生成安全（25%）：加密安全随机、足够长度
- 分发方式（25%）：表单、Header、内存
- 校验逻辑（30%）：会话绑定、常量时间比较
- 误区识别（20%）：能否指出常见错误

**常见错误**：
- 用时间戳或自增 ID 作为 Token
- Token 只校验存在性不校验值
- 把 Token 放入 URL 参数（可能被日志/Referer 泄露）

**延伸追问**：
- 双重 Cookie 提交（Double Submit Cookie）是什么？和会话 Token 比有什么优劣？
- 在纯前后端分离架构中，CSRF Token 如何设计？

**相关题目**：
- [FB-05-CO-B-002 什么是 CSRF](#FB-05-CO-B-002)
- [FB-05-SC-P-001 OAuth PKCE 流程](#FB-05-SC-P-001)

**参考资源**：
- [OWASP - CSRF Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html)

**口头回答版**：
> CSRF Token 是一种随机、不可预测、与用户会话绑定的值，用于证明请求确实来自本站页面。

---

<a id="FB-05-SE-A-003"></a>
### FB-05-SE-A-003：如何为生产环境配置一套合理的 CSP 策略？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全
**标签**：CSP、内容安全策略、XSS、unsafe-inline、nonce
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
假设你负责一个现代 SPA 项目，需要部署 CSP。请描述如何制定、测试和逐步上线 CSP 策略。

**参考答案**：

**制定策略**：

1. 先使用 `Content-Security-Policy-Report-Only` 收集违规报告，不阻断。
2. 根据报告调整策略，明确允许的来源。
3. 逐步收紧，最终切换到 `Content-Security-Policy`。

**推荐配置示例**：

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' https://cdn.example.com;
  style-src 'self' 'unsafe-inline';
  img-src 'self' data: https:;
  connect-src 'self' https://api.example.com;
  font-src 'self' https://fonts.gstatic.com;
  frame-ancestors 'self';
  base-uri 'self';
  form-action 'self';
```

**处理内联脚本**：

- 优先将脚本外联。
- 必须内联时使用 `nonce-{random}` 或 `sha256-{hash}`。
- 避免使用 `'unsafe-inline'`。

**上线流程**：

1. 报告模式跑 1-2 周。
2. 修复所有违规（如遗漏的 CDN、内联脚本）。
3. 先对低风险页面启用 enforce。
4. 全量启用并监控错误上报。

**评分维度**：
- 策略制定流程（30%）：Report-Only → 调整 → 强制
- 指令选择（30%）：能否根据业务选择合适指令
- 内联脚本处理（25%）：nonce/hash/外联
- 上线与监控（15%）：分阶段、错误上报

**常见错误**：
- 一上来就启用严格策略导致业务大面积报错
- 为省事使用 `'unsafe-inline' 'unsafe-eval' *`
- 忽略 `frame-ancestors`、`base-uri` 等关键指令
- 不配置报告地址，无法发现问题

**延伸追问**：
- nonce 每次请求都需要变化吗？为什么？
- 如果第三方 SDK 要求 `'unsafe-eval'`，你该怎么办？

**相关题目**：
- [FB-05-CO-B-006 什么是 CSP](#FB-05-CO-B-006)
- [FB-05-SD-R-003 设计 CSP 部署策略](#FB-05-SD-R-003)

**参考资源**：
- [Google Web Fundamentals - CSP](https://developers.google.com/web/fundamentals/security/csp)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-A-004"></a>
### FB-05-SE-A-004：JWT 在前端应该如何安全存储和传输？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全
**标签**：JWT、Token、localStorage、HttpOnly、Refresh Token
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 JWT 在前端的存储方式选择，以及 Access Token 与 Refresh Token 分别应如何管理。

**参考答案**：

**JWT 存储方式对比**：

| 存储位置 | XSS 风险 | CSRF 风险 | 持久化 | 推荐场景 |
|---------|---------|----------|--------|---------|
| localStorage | 高 | 无 | 持久 | 不推荐存放敏感 Token |
| sessionStorage | 高（XSS 可读） | 无 | 标签页关闭清除 | 短期临时数据 |
| HttpOnly Cookie | 低 | 需配合 SameSite/CSRF Token | 可控 | 推荐 Refresh Token |
| 内存（JS 变量） | 中（XSS 可读取运行中内存） | 无 | 页面刷新丢失 | 推荐短期 Access Token |

**推荐实践**：

1. **Access Token**：短期有效（如 5-15 分钟），存放于内存或 sessionStorage（权衡）。
2. **Refresh Token**：长期有效，必须存放于 `HttpOnly; Secure; SameSite=Strict` Cookie。
3. **传输**：始终使用 HTTPS，避免在 URL 中传递 Token。
4. **撤销**：Refresh Token 应具备轮换机制（Refresh Token Rotation）和黑名单能力。

```http
Set-Cookie: refresh_token=xxx; HttpOnly; Secure; SameSite=Strict; Path=/api/auth
```

**评分维度**：
- 存储方式对比（30%）：能否清晰对比各方案优劣
- Access/Refresh 分离意识（30%）：不同 Token 不同存储策略
- Cookie 安全配置（25%）：HttpOnly/Secure/SameSite
- Token 生命周期管理（15%）：过期、轮换、撤销

**常见错误**：
- 把 JWT 长期存在 localStorage
- 认为 JWT 无法撤销所以不需要后端管理
- 忽略 HTTPS 传输要求
- Access Token 有效期设置过长

**延伸追问**：
- 如果 Access Token 存在内存，页面刷新后如何保持登录状态？
- JWT 被盗用后有什么检测和应急手段？

**相关题目**：
- [FB-05-SE-B-001 localStorage 安全风险](#FB-05-SE-B-001)
- [FB-05-SC-P-001 OAuth PKCE 流程](#FB-05-SC-P-001)

**参考资源**：
- [OWASP - JWT Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html)

**口头回答版**：
> JWT 存储方式对比： | 存储位置 | XSS 风险 | CSRF 风险 | 持久化 | 推荐场景 | |---------|---------|----------|--------|---------| | localStorage | 高 | 无 | 持久 | 不推荐存放敏感 Token |

---

<a id="FB-05-SE-A-005"></a>
### FB-05-SE-A-005：CORS 配置错误可能带来哪些安全风险？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全、04 计算机网络
**标签**：CORS、跨域、凭证、Origin、安全配置
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请列举常见的 CORS 配置错误，并说明它们各自可能导致的安全问题。

**参考答案**：

**常见错误及风险**：

1. **`Access-Control-Allow-Origin: *` 且 `Allow-Credentials: true`**：
   - 浏览器禁止这种组合，但某些自定义实现可能允许。
   - 风险：任意网站都可携带用户 Cookie 调用接口，导致 CSRF 升级为跨域读取。

2. **动态反射 Origin**：
   - 服务端直接返回请求头中的 `Origin` 值。
   - 风险：攻击者构造恶意 Origin，即可跨域读取响应。

3. **允许非必要的方法和头**：
   - `Access-Control-Allow-Methods: *` 或包含 PUT/DELETE。
   - 风险：扩大攻击面，配合 XSS 可执行更危险操作。

4. **预检缓存时间过长**：
   - `Access-Control-Max-Age` 设置过大。
   - 风险：策略变更后客户端仍使用旧缓存。

5. **不校验 Origin 直接允许所有来源**：
   - 对于公开只读资源可以接受，但对于用户数据接口非常危险。

**正确做法**：

- 维护可信 Origin 白名单，严格匹配协议和域名。
- 需要携带凭证时，明确指定 `Allow-Origin` 为具体 Origin。
- 最小化允许的 Methods 和 Headers。

**评分维度**：
- 风险识别（40%）：能否指出 * + credentials、反射 Origin 等高危配置
- 正确配置方法（30%）：白名单、最小权限
- 实际排查能力（30%）：能否根据场景判断配置是否合理

**常见错误**：
- 认为 CORS 是后端安全策略，前端无法影响
- 为解决跨域报错而直接配置 `*`
- 忽略 Origin 校验中的子域名绕过

**延伸追问**：
- 如果前端需要跨域读取用户数据，后端 CORS 应该怎么配？
- `Origin` 头在什么情况下不会被浏览器发送？

**相关题目**：
- [FB-05-CO-B-005 什么是 CORS](#FB-05-CO-B-005)

**参考资源**：
- [PortSwigger - CORS](https://portswigger.net/web-security/cors)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-A-006"></a>
### FB-05-SE-A-006：使用 postMessage 跨窗口通信时有哪些安全注意事项？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全、03 浏览器原理
**标签**：postMessage、跨窗口、Origin、iframe、消息校验
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 `window.postMessage` 的安全使用规范，以及常见的错误用法。

**参考答案**：

`postMessage` 允许不同源的窗口通信，但如果使用不当会导致 XSS 或信息泄露。

**安全规范**：

1. **始终指定 targetOrigin**：
   - 不要用 `*` 作为目标源，除非确实需要广播给任意源。
   - 应写明确的协议+域名+端口，如 `https://trusted.com`。

2. **接收端严格校验 origin**：
   - 在 `message` 事件中检查 `event.origin` 是否在白名单内。
   - 不要只校验域名字符串，要完整匹配 origin。

3. **校验 event.source**：
   - 确认消息来自预期的窗口对象，防止中间窗口转发攻击。

4. **验证消息格式**：
   - 不要直接 `eval` 消息内容。
   - 使用结构化格式（如 JSON）并校验字段类型。

5. **避免通过 postMessage 传递敏感数据**：
   - 可被父页面或子页面监听，应使用更安全的方式如后端交互。

```js
// 发送端
childWindow.postMessage({ type: 'login', token: 'xxx' }, 'https://trusted.com');

// 接收端
window.addEventListener('message', (e) => {
  if (e.origin !== 'https://trusted.com') return;
  if (e.source !== expectedWindow) return;
  if (e.data.type === 'login') {
    // 处理
  }
});
```

**评分维度**：
- targetOrigin 使用（30%）：能否说清为什么不能用 *
- 接收端校验（30%）：origin、source、数据格式
- 危险操作识别（25%）：eval、innerHTML 等
- 敏感数据传输意识（15%）

**常见错误**：
- 发送和接收都使用 `*`
- 接收端不校验 `event.origin`
- 直接执行 `eval(e.data)`
- 用字符串包含 origin 而不是完整匹配

**延伸追问**：
- 如果父页面和子页面不同源，子页面如何安全地校验父页面身份？
- postMessage 能和 Service Worker 通信吗？有什么风险？

**相关题目**：
- [FB-05-SE-B-004 点击劫持](#FB-05-SE-B-004)
- [FB-05-SC-R-002 第三方脚本与 iframe 安全](#FB-05-SC-R-002)

**参考资源**：
- [MDN - postMessage](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage)

**口头回答版**：
> postMessage 允许不同源的窗口通信，但如果使用不当会导致 XSS 或信息泄露。

---

<a id="FB-05-CA-A-001"></a>
### FB-05-CA-A-001：下面代码存在什么安全问题？如何修复？

**题型**：代码分析题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全
**标签**：XSS、innerHTML、DOM、代码审计
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：

```js
function renderComment(comment) {
  const container = document.getElementById('comments');
  container.innerHTML += `
    <div class="comment">
      <p>${comment.content}</p>
      <a href="${comment.userLink}">@${comment.author}</a>
    </div>
  `;
}
```

请指出上述代码的安全问题并给出修复方案。

**参考答案**：

**安全问题**：

1. **`innerHTML` 拼接用户输入**：`comment.content` 直接插入 HTML，存在存储型/反射型 XSS。
2. **`href` 属性未校验**：`comment.userLink` 可能是 `javascript:alert(1)`，点击执行脚本。
3. **`comment.author` 未编码**：插入到 HTML 中同样存在 XSS。
4. **`+=` 追加到 innerHTML**：会重新解析整个容器，可能破坏已有事件监听器。

**修复方案**：

```js
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function isSafeUrl(url) {
  try {
    const parsed = new URL(url, window.location.href);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function renderComment(comment) {
  const container = document.getElementById('comments');
  const div = document.createElement('div');
  div.className = 'comment';

  const p = document.createElement('p');
  p.textContent = comment.content; // 自动转义

  const a = document.createElement('a');
  a.textContent = comment.author;
  a.href = isSafeUrl(comment.userLink) ? comment.userLink : '#';

  div.appendChild(p);
  div.appendChild(a);
  container.appendChild(div);
}
```

**评分维度**：
- 漏洞识别（40%）：innerHTML、href、author 三处
- 修复方案（40%）：DOM API、编码、URL 校验
- 代码质量（20%）：是否避免 += innerHTML

**常见错误**：
- 只修复 content，忽略 userLink 和 author
- 用正则过滤 `<script>` 代替编码
- 不校验 URL scheme，允许 javascript: 伪协议

**延伸追问**：
- 如果 comment.content 需要支持富文本，应该怎么做？
- 框架（React/Vue）中为什么较少出现这种漏洞？

**相关题目**：
- [FB-05-SE-B-003 不可信数据处理](#FB-05-SE-B-003)
- [FB-05-SC-A-001 富文本编辑器安全](#FB-05-SC-A-001)

**参考资源**：
- [OWASP - DOM based XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SC-A-001"></a>
### FB-05-SC-A-001：如何安全地实现一个富文本编辑器？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全
**标签**：XSS、富文本、DOMPurify、HTML 消毒、白名单
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
公司需要开发一个富文本编辑器，允许用户输入加粗、链接、图片、列表等格式。请设计一套安全的实现方案。

**参考答案**：

**方案分层**：

1. **编辑阶段**：
   - 使用 `contenteditable` 或成熟库（Quill、TinyMCE、Slate）。
   - 不直接暴露原始 HTML 编辑给普通用户。
   - 粘贴内容时进行过滤。

2. **提交阶段**：
   - 前端用 DOMPurify 清洗 HTML，但仅作为体验层。
   - 服务端必须进行最终清洗和白名单校验。

3. **展示阶段**：
   - 对清洗后的 HTML 进行渲染，避免再次转义。
   - 使用沙箱 iframe 展示不可信富文本（可选）。

**DOMPurify 配置示例**：

```js
import DOMPurify from 'dompurify';

const clean = DOMPurify.sanitize(dirtyHtml, {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'ul', 'ol', 'li', 'p', 'br'],
  ALLOWED_ATTR: ['href', 'title', 'target'],
  ALLOW_DATA_ATTR: false,
  SANITIZE_DOM: true
});
```

**URL 处理**：

- 对 `href`、`src` 强制校验 scheme，仅允许 `http/https/mailto`。
- 对链接添加 `rel="noopener noreferrer nofollow"`。
- 图片使用代理域名，防止 SSRF/信息泄露。

**服务端补充**：

- 使用同样的白名单重新清洗。
- 对输出 HTML 做二次编码或 CSP 限制。

**评分维度**：
- 编辑/提交/展示分层设计（30%）
- 白名单清洗（30%）：DOMPurify 或服务端等价方案
- URL 与链接安全（20%）：scheme 校验、rel 属性
- 服务端最终校验意识（20%）

**常见错误**：
- 只在前端过滤就信任后端存储的内容
- 黑名单过滤标签（如只禁 script）
- 允许任意 style 属性导致 CSS 注入
- 忽略服务端二次校验

**延伸追问**：
- 如果允许用户上传图片，需要注意哪些安全问题？
- 富文本中的 CSS 可能造成什么攻击？

**相关题目**：
- [FB-05-SE-A-001 系统性防御 XSS](#FB-05-SE-A-001)
- [FB-05-CA-A-001 代码分析 XSS](#FB-05-CA-A-001)

**参考资源**：
- [DOMPurify](https://github.com/cure53/DOMPurify)
- [OWASP - XSS Filter Evasion Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/XSS_Filter_Evasion_Cheat_Sheet.html)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-A-007"></a>
### FB-05-SE-A-007：什么是中间人攻击（MITM）？HTTPS 如何防御？前端还能做什么？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全、04 计算机网络
**标签**：MITM、HTTPS、HSTS、证书固定、中间人
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释中间人攻击的原理，说明 HTTPS 的防御机制，并补充前端可采取的安全措施。

**参考答案**：

**中间人攻击**：攻击者位于用户和服务器之间，窃听、篡改或冒充通信双方。常见场景包括公共 Wi-Fi 劫持、DNS 劫持、ARP 欺骗。

**HTTPS 防御机制**：

1. **加密**：TLS 对称加密通信内容，攻击者无法窃听。
2. **完整性校验**：MAC 防止数据被篡改。
3. **身份认证**：服务器证书由可信 CA 签发，浏览器验证域名和证书链。

**前端补充措施**：

1. **HSTS（HTTP Strict Transport Security）**：
   - 强制浏览器后续只通过 HTTPS 访问站点。
   - `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload`

2. **敏感操作二次确认**：
   - 大额转账等关键操作增加额外验证。

3. **证书透明度（CT）与 HPKP（已废弃）**：
   - 关注 CT 日志，发现异常证书。

4. **混合内容修复**：
   - 确保页面所有资源都通过 HTTPS 加载，避免降级攻击。

5. **安全链接提示**：
   - 对非 HTTPS 链接给出风险提示（尤其对钓鱼场景）。

**评分维度**：
- MITM 原理（30%）：窃听、篡改、冒充
- HTTPS 防御（30%）：加密、完整性、证书认证
- 前端措施（40%）：HSTS、混合内容、二次确认

**常见错误**：
- 认为 HTTPS 能防御所有 MITM（证书被伪造或用户忽略警告时仍可能失败）
- 忽略 HSTS 的 includeSubDomains 和 preload
- 页面内加载 HTTP 资源却不以为然

**延伸追问**：
- 如果用户第一次访问站点就被 MITM，HSTS 还有效吗？
- 什么是 SSL Stripping 攻击？如何防御？

**相关题目**：
- [FB-05-CO-B-004 HTTPS 为什么更安全](#FB-05-CO-B-004)
- [FB-05-SE-R-003 前端加密与密钥管理](#FB-05-SE-R-003)

**参考资源**：
- [OWASP - Man-in-the-middle attack](https://owasp.org/www-community/attacks/Man-in-the-middle_attack)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-A-008"></a>
### FB-05-SE-A-008：请简述 OAuth 2.0 授权码模式的基本流程及前端注意事项。

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：05 Web 安全
**标签**：OAuth 2.0、授权码模式、PKCE、重定向、Token
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述 OAuth 2.0 授权码模式（Authorization Code Grant）的完整流程，并说明前端在实现时应注意的安全问题。

**参考答案**：

**授权码模式流程**：

1. 用户点击登录，前端将浏览器重定向到授权服务器。
2. 授权服务器验证用户身份并请求授权。
3. 用户同意后，授权服务器通过回调 URL 返回 `authorization_code`。
4. 前端将 `code` 发送给后端，后端用 `code` + `client_secret` 换取 Access Token。
5. 后端存储 Token 或返回给前端，前端请求资源服务器。

**前端安全注意事项**：

1. **使用 PKCE（Proof Key for Code Exchange）**：
   - 公共客户端（SPA、移动端）必须生成 `code_verifier` 和 `code_challenge`。
   - 防止授权码被拦截后重放。

2. **校验 state 参数**：
   - 前端生成随机 `state`，授权回调后比对，防止 CSRF。

3. **保护回调地址**：
   - 回调 URL 必须注册且严格校验，防止开放重定向。

4. **不在前端暴露 client_secret**：
   - 只有后端能持有 client_secret。

5. **HTTPS 全链路**：
   - 所有授权端点、回调、Token 交换必须使用 HTTPS。

**评分维度**：
- 授权码流程（30%）：重定向、code、Token 交换
- PKCE 理解（25%）：为什么公共客户端需要
- state 校验（20%）：防止 CSRF
- 前端安全细节（25%）：client_secret、回调校验、HTTPS

**常见错误**：
- 在 SPA 中把 client_secret 写死在前端代码里
- 忽略 state 校验
- 认为授权码模式不需要 PKCE
- 回调 URL 任意跳转到攻击者域名

**延伸追问**：
- 隐式授权模式（Implicit Grant）为什么现在不推荐使用？
- 设备授权码模式（Device Code）适用于什么场景？

**相关题目**：
- [FB-05-SC-P-001 OAuth PKCE 流程](#FB-05-SC-P-001)
- [FB-05-SD-R-002 设计 SSO/OIDC 架构](#FB-05-SD-R-002)

**参考资源**：
- [RFC 6749 - OAuth 2.0](https://tools.ietf.org/html/rfc6749)
- [RFC 7636 - PKCE](https://tools.ietf.org/html/rfc7636)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---
<a id="FB-05-CO-A-001"></a>
### FB-05-CO-A-001：什么是会话固定攻击？如何防御？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：会话固定、Session、认证、安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释攻击者如何固定用户会话标识，并给出防御方法。

**参考答案**：

**攻击原理**：会话固定（Session Fixation）是指攻击者先获得一个合法的会话 ID（自己访问站点拿到，或利用站点支持 URL 传 session 的特性），再诱导受害者带着这个 ID 登录。如果服务端在登录成功后**不更换会话 ID**，只是往会话里写入用户身份，攻击者手里那份 ID 就同步变成了已认证会话，可直接冒充受害者。

典型攻击链：

1. 攻击者访问目标站登录页，拿到会话 ID `abc123`。
2. 构造链接 `https://bank.com/?SESSIONID=abc123`（URL rewriting 场景）或通过 XSS、社会工程让受害者使用该 ID。
3. 受害者登录，服务端在 `abc123` 会话上标记"已认证"。
4. 攻击者用 `abc123` 访问，即已登录。

**防御措施**：

1. **权限提升时必换 ID**：登录成功、权限变更后重新生成会话 ID，旧 ID 作废。这是根治手段。
   ```js
   // Express 示例：登录成功后重建会话
   req.session.regenerate((err) => {
     if (err) return next(err);
     req.session.userId = user.id;
     res.redirect('/dashboard');
   });
   ```
2. **只通过 Cookie 传会话 ID**：禁用 `?sessionId=` 之类的 URL rewriting，杜绝攻击者直接投递 ID 的通道。
3. **Cookie 加固**：`HttpOnly; Secure; SameSite=Lax/Strict`，防止 XSS 窃取和跨站携带。
4. **辅助信号**：会话绑定 UA/设备指纹做异常告警（注意 IP 会随移动网络切换，不适合做硬绑定）；设置 idle 与绝对超时，定期轮换。

注意区分：通过 XSS 把攻击者的 token 写进受害者 storage 属于"会话捐赠"，根因不同，但防御里的"登录后换 ID"思想同样适用。


**评分维度**：
- 攻击流程（40%）：预设 session ID 诱导登录
- 防御（40%）：登录后更换 session ID
- Cookie 属性（20%）：HttpOnly/Secure/SameSite

**常见错误**：

- 登录成功后沿用匿名阶段的会话 ID，只往 session 对象里塞 `userId`——这正是会话固定成立的前提条件。
- 应用仍支持 `?sessionId=` 形式的 URL 会话标识，攻击者可以把固定好的 ID 直接发给受害者。
- 认为 JWT 无状态架构天然免疫——如果前端从 URL 参数读取 token 存入 storage，同样能被"固定"成攻击者的会话。
- 把"绑定客户端 IP"当主要防御，移动网络切换导致正常用户频繁掉线，却挡不住与受害者同出口 IP 的攻击者。


**口头回答版**：
> 会话固定攻击通过预设 session ID 冒充用户；登录成功后应重新生成会话 ID 并加固 Cookie。

<a id="FB-05-CO-A-002"></a>
### FB-05-CO-A-002：X-Frame-Options 与 CSP frame-ancestors 如何防御点击劫持？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：点击劫持、X-Frame-Options、frame-ancestors、CSP
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请比较两种响应头的作用和优先级。

**参考答案**：

两者都用于声明"谁可以把我嵌进 iframe"，是被嵌方（embeddee）发出的响应头，防御点击劫持。

**X-Frame-Options（老方案）**：

- `DENY`：禁止任何页面嵌入。
- `SAMEORIGIN`：仅允许同源嵌入。
- `ALLOW-FROM uri`：规范中早已被废弃，Chrome 从未支持，写了等于没写。
- 致命短板：一个响应只能给出一个值，无法表达"允许 A 和 B 两个合作方嵌入"。

**CSP frame-ancestors（现代方案，CSP Level 2+）**：

```http
Content-Security-Policy: frame-ancestors 'self' https://partner-a.com https://partner-b.com
```

- 支持源列表、`'none'`/`'self'`，表达能力完整覆盖并超越 XFO。
- 是 CSP 指令，可以和其他指令一起下发，便于统一管理。

**优先级与兼容策略**：

1. 规范明确规定：**同时存在时，支持 `frame-ancestors` 的浏览器必须忽略 X-Frame-Options**。所以不是取两者交集，而是 CSP 说了算。
2. 正确做法是两者都发：`frame-ancestors` 面向现代浏览器，`X-Frame-Options` 给老浏览器（如 IE）兜底，两者语义保持一致。
3. 注意 `frame-ancestors` **不能通过 `<meta http-equiv="Content-Security-Policy">` 下发**，meta 形式的 CSP 会忽略该指令，必须走 HTTP 响应头。


**评分维度**：
- DENY/SAMEORIGIN（40%）：X-Frame-Options 取值
- frame-ancestors（40%）：CSP 灵活配置
- 优先级（20%）：CSP 优先

**常见错误**：

- 使用 `X-Frame-Options: ALLOW-FROM https://a.com` 想放行合作方——ALLOW-FROM 已被废弃且 Chrome 从未实现，该头形同虚设。
- 把 `frame-ancestors` 写进 `<meta>` 标签，该指令在 meta 形式的 CSP 中会被静默忽略，必须走 HTTP 响应头。
- 以为 XFO 和 frame-ancestors 同时设置会"取更严格的交集"——规范要求支持 CSP 的浏览器直接忽略 XFO，配了 `frame-ancestors *` 就等于裸奔。
- 两个头语义不一致（XFO 配 DENY、frame-ancestors 配 'self'），测试时只验了现代浏览器，老浏览器行为与预期相反。


**口头回答版**：
> X-Frame-Options 和 CSP frame-ancestors 限制页面被嵌入 iframe，frame-ancestors 更灵活，推荐两者结合。

<a id="FB-05-CO-A-003"></a>
### FB-05-CO-A-003：什么是 HSTS？它如何防御 SSL 剥离攻击？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：HSTS、HTTPS、SSL 剥离、安全头
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 HSTS 头字段、preload 列表和降级风险。

**参考答案**：

**HSTS（HTTP Strict Transport Security）**通过响应头告诉浏览器：在 `max-age` 指定的时间内，该域名只允许通过 HTTPS 访问。

```http
Strict-Transport-Security: max-age=63072000; includeSubDomains; preload
```

- `max-age`：策略有效期（秒），每次 HTTPS 访问都会刷新倒计时，过期后失效。
- `includeSubDomains`：规则同时作用于所有子域。
- `preload`：声明希望被收录进浏览器内置的 HSTS preload 列表。

**它如何防御 SSL 剥离**：SSL 剥离（sslstrip）攻击发生在用户首次用 HTTP 访问时——中间人拦截 HTTP 请求，自己与服务器走 HTTPS，与用户维持明文 HTTP，用户无感知。HSTS 生效后，浏览器在本地直接把 `http://` 改写成 `https://`（表现为 307 Internal Redirect），根本不发出明文请求，剥离无从谈起。

**首次访问问题与 preload**：HSTS 是"见过一次才生效"的信任首用（TOFU）机制，用户第一次访问若已被劫持，头本身就送不到。解决方案是把域名提交到 hstspreload.org，硬编码进 Chrome/Firefox 等浏览器，实现"首次访问即 HTTPS"。收录要求：`max-age ≥ 31536000`、`includeSubDomains`、带 `preload`、HTTP 能 301 到 HTTPS。

**工程风险**：

1. HSTS 是单向承诺，`max-age` 内无法回退 HTTP，证书出问题 = 全站不可用。
2. `includeSubDomains` 会把所有子域拉下水，存在 HTTP 子域时慎用。
3. 上线姿势：先用短 `max-age`（如 300 秒）灰度验证，确认无误后逐步拉到 1-2 年，再提交 preload。preload 从浏览器中移除的周期以月计，务必确认业务长期只用 HTTPS。


**评分维度**：
- 头字段（30%）：max-age、includeSubDomains、preload
- 防御原理（40%）：强制 HTTPS 阻止明文访问
- 风险（30%）：配置错误导致子域不可用

**常见错误**：

- 只在 HTTPS 响应里下发 HSTS——这没错，但忽略了首次 HTTP 访问的窗口期，不提交 preload 列表就挡不住针对新用户的 SSL 剥离。
- 未排查子域就直接加 `includeSubDomains`，某个只支持 HTTP 的存量子域立刻全挂，且 `max-age` 内无法回退。
- 灰度期把 `max-age` 设成几分钟做验证，转正式时忘记调大，倒计时一过保护就消失。
- 把域名提交 preload 后业务调整需要回退 HTTP，preload 硬编码在浏览器二进制里，移除流程长达数月，进退两难。


**口头回答版**：
> HSTS 强制浏览器使用 HTTPS 访问域名，防御 SSL 剥离，可配合 preload 列表。

<a id="FB-05-CO-A-004"></a>
### FB-05-CO-A-004：Subresource Integrity（SRI）的原理和使用方式

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：SRI、完整性校验、CDN、安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 integrity 属性和浏览器如何校验资源哈希。

**参考答案**：

**SRI（Subresource Integrity）**让浏览器在下载外部资源后计算其哈希，与 `integrity` 属性声明的值比对，不一致就拒绝执行/加载，防止 CDN 或第三方源被篡改后向全站投毒。

```html
<script src="https://cdn.example.com/lib@1.2.3/lib.min.js"
        integrity="sha384-oqVuAfXRKap7fdgcCY5uykM6+R9GqQ8K/uxy9rx7HNQlGYl1kPzQho1wx4JwY8wC"
        crossorigin="anonymous"></script>
```

**工作原理**：

1. `integrity` 值格式为 `算法-Base64哈希`，规范只接受 sha256、sha384、sha512，推荐 sha384；可写多个值（不同算法或留给内容轮换），浏览器取最强算法校验。
2. 浏览器以下载到的字节计算摘要，与声明值比对，失败则阻断并报控制台错误（CSS 同理，作用于 `<link>`）。
3. **跨域资源必须以 CORS 模式获取才能校验**：标签上要加 `crossorigin="anonymous"`，且 CDN 必须返回 `Access-Control-Allow-Origin`。否则浏览器拿到的是不透明（opaque）响应，无法读取内容计算哈希，资源直接被拦。

**生成哈希**：

```bash
openssl dgst -sha384 -binary lib.min.js | openssl base64 -A
```

**适用边界**：只适合内容不可变的静态资源（带版本号的构建产物）。会动态变化的内容（如按用户拼接配置的脚本、随时更新的"latest"文件）一旦变化哈希就失配，资源被拦导致故障。SRI 也不能单独解决供应链问题——如果发布流程本身被攻破，攻击者会连页面里的哈希一起更新，它保证的是"页面声明的"与"下载到的"一致。


**评分维度**：
- integrity 格式（40%）：algo-base64hash
- 校验流程（30%）：下载后计算哈希比对
- crossorigin（30%）：需要 CORS

**常见错误**：

- 加了 `integrity` 却漏写 `crossorigin="anonymous"`，或 CDN 没返回 `Access-Control-Allow-Origin`，浏览器无法以 CORS 模式读取内容，校验失败资源直接被拦，线上样式/脚本全丢。
- 对会动态变化的脚本做 SRI，内容一变哈希失配，全站功能异常。
- 误以为 SRI 能防"CDN 被入侵"的全部场景——攻击者控制发布流程时会同步更新页面里的哈希值，SRI 只管传输一致性，需配合构建产物签名与发布审计。
- 在 `integrity` 里写 md5/sha1 算法的哈希——规范只接受 sha256/384/512，写错算法浏览器直接忽略该校验。


**口头回答版**：
> SRI 通过 integrity 属性校验外部资源哈希，防止 CDN 投毒，需配合 crossorigin 使用。

<a id="FB-05-CO-A-005"></a>
### FB-05-CO-A-005：如何安全地集成第三方脚本和 iframe？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：第三方脚本、iframe、CSP、SRI、sandbox
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请从来源控制、权限隔离、监控审计等角度说明。

**参考答案**：

第三方脚本一旦在主域执行，就拥有与己方代码完全相同的权限：读 DOM（含表单明文）、读非 HttpOnly 的 Cookie、发起任意请求、监听键盘。集成的核心思路是**最小权限 + 来源可信 + 持续监控**。

**第三方脚本**：

1. **准入与清单**：建立第三方脚本白名单和审批流程，每个脚本登记用途、owner、来源域名、加载页面。
2. **完整性约束**：可信 CDN 脚本加 SRI（`integrity` + `crossorigin`），锁定具体版本而不是 latest。
3. **来源收敛**：CSP `script-src` 精确列出来源，禁止通配；配合 `connect-src` 限制它能往哪发数据。
4. **加载策略**：非关键脚本 `async/defer` 或交互后加载（facade 模式），登录/支付等敏感页面原则上不加载非必要第三方脚本。
5. **隔离执行**：能放 iframe 沙箱就放沙箱（如客服 widget），纯计算型库可放 Web Worker，切断 DOM 访问。
6. **降级与监控**：加载失败有降级方案；用 CSP 违规上报、性能监控、对外请求审计感知脚本行为变化；第三方内容会静默更新，需定期复评。

**iframe**：

```html
<iframe src="https://widget.example.com"
        sandbox="allow-scripts allow-forms"
        allow="camera 'none'; microphone 'none'; geolocation 'none'"
        referrerpolicy="strict-origin-when-cross-origin"></iframe>
```

- `sandbox` 默认禁用一切，按需逐个放行 token。特别警惕：`allow-scripts` + `allow-same-origin` 同时授予时，若 iframe 内容与宿主同源，它可以自己移除 sandbox 属性，隔离形同虚设。
- `allow`（Permissions-Policy）逐项收敛摄像头、麦克风、定位等能力。
- 跨窗口通信用 postMessage，双端严格校验 origin 与消息格式。
- 己方页面防被嵌用 `frame-ancestors`（见点击劫持），嵌别人用 sandbox，方向不要搞反。


**评分维度**：
- 脚本校验（30%）：SRI、CSP
- iframe 隔离（40%）：sandbox、allow 属性
- 监控审计（30%）：加载监控、权限复查

**常见错误**：

- 给同域 iframe 同时写 `sandbox="allow-scripts allow-same-origin"`——两个 token 组合后 iframe 可以自行移除 sandbox，隔离名存实亡。
- 第三方脚本直接 `<script src>` 引进主域且不锁版本、不加 SRI、不限 CSP，对方被入侵即等于己方被入侵。
- 为"统计口径完整"把埋点/客服 SDK 加进登录和支付页，脚本可读取输入框中的明文密码与卡号。
- 只在首次接入时审查一次，第三方脚本后续静默更新、变更上报域名、新增数据采集，无人感知也无 kill switch。


**口头回答版**：
> 第三方脚本应使用 SRI 和 CSP 限制，iframe 应使用 sandbox 和 allow 控制权限，并定期审计。

<a id="FB-05-CO-A-006"></a>
### FB-05-CO-A-006：什么是凭证填充攻击（Credential Stuffing）？前端能做什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：Credential Stuffing、撞库、登录安全、验证码
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释撞库攻击原理及前端防御措施。

**参考答案**：

**攻击原理**：凭证填充（Credential Stuffing，俗称撞库）是攻击者拿其他网站泄露的账号密码对（combo list），用自动化工具批量尝试登录本站。由于用户普遍复用密码，命中率通常在 0.1%-3%，乘上海量泄露库，收益可观。它与暴力破解的区别是：用的是"真实泄露的凭据对"，而不是穷举。

**前端能做的缓解**：

1. **风控触发的人机验证**：失败 N 次、IP/设备异常时弹出图形/行为验证码（reCAPTCHA、Turnstile、极验），提高自动化成本；注意按风险触发，不要首登必出。
2. **统一登录错误提示**：无论"用户不存在"还是"密码错误"都返回相同的"账号或密码错误"，不给攻击者枚举有效账号的 oracle。
3. **设备与环境信号**：采集设备指纹、IP、时区等登录上下文，配合服务端做异常登录判定（新设备/异地登录提醒）。
4. **引导用户侧加固**：注册/改密时校验密码强度，可对接 HaveIBeenPwned 的 k-匿名 Range API 检查密码是否已在泄露库中；推动 MFA。
5. **登录入口保护**：登录接口走限流网关，前端不暴露内部错误细节。

**边界必须说清**：撞库的核心防御在服务端——全局限流、账户锁定策略（要防批量锁定 DoS，常用"锁定+验证码"而非硬锁）、异常登录风控、泄露凭据监控。前端措施只是抬高自动化成本和改善信号质量，单靠前端无法防御。



**评分维度**：
- 攻击原理（40%）：泄露凭据批量尝试
- 前端缓解（40%）：验证码、频率限制、锁定
- 用户教育（20%）：强密码、唯一密码

**常见错误**：

- 登录失败时分别返回"用户不存在"和"密码错误"，等于免费提供账号枚举接口，攻击者先筛出有效账号再撞库，命中率大增。
- 账户锁定策略简单粗暴（错 5 次锁 24 小时），攻击者拿泄露字典批量锁定正常用户，把防御机制变成拒绝服务武器。
- 对所有登录首屏必弹验证码，正常用户体验受损，而撞库方用低价 IP 代理池把频率压到阈值以下照样绕过。
- 只做前端层限流（按钮置灰、倒计时），攻击者直接调登录接口，前端限制形同虚设。


**口头回答版**：
> 凭证填充攻击使用泄露凭据批量登录，前端可配合验证码、频率限制和账户锁定缓解。

<a id="FB-05-CO-A-007"></a>
### FB-05-CO-A-007：JSONP 有哪些安全风险？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：JSONP、XSS、CSRF、跨域
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 JSONP 在 CSRF、XSS 和敏感数据泄露方面的风险。

**参考答案**：

JSONP 利用 `<script>` 标签不受同源策略限制的特性跨域取数：页面声明一个回调函数，服务端把数据包在 `callback(data)` 里作为 JS 返回。这个机制带来三类本质风险：

1. **敏感数据泄露（绕过 SOP 读保护）**：`<script>` 加载会自动携带目标域 Cookie。任何恶意站点都能在自己的页面里嵌入本站的 JSONP 接口地址，响应带着受害用户的 Cookie 返回后，数据作为参数传进攻击者声明的同名回调——等价于任意网站可读取登录用户的接口数据。CORS 正是为堵这个洞而生的。
2. **反射型 XSS**：服务端把 `callback` 参数原样拼进响应时，攻击者构造 `callback=alert(document.cookie)//`；若响应的 `Content-Type` 没设对或被内容嗅探，参数直接作为脚本执行。
3. **CSRF 与能力缺陷**：JSONP 只支持 GET、自动带 Cookie，天然携带 CSRF 面；且没有 HTTP 状态码和错误处理机制，无法做精细鉴权与失败处理。

**如果历史包袱必须保留 JSONP**，最低防护要求：

- 严格校验 `callback` 参数为合法标识符（如 `/^[a-zA-Z_$][\w.$]{0,63}$/`），拒绝其他一切字符。
- 响应头设置 `Content-Type: application/javascript; charset=utf-8` 和 `X-Content-Type-Options: nosniff`。
- 接口不返回任何用户敏感数据，或改用不可预测的 token 鉴权而不是依赖 Cookie。
- 新接口一律用 CORS，不再新增 JSONP。


**评分维度**：
- XSS（30%）：callback 参数未过滤
- CSRF（30%）：自动携带 Cookie
- 数据泄露（30%）：任意网站可读取
- 替代（10%）：CORS

**常见错误**：

- 认为 `<script>` 跨域加载"只是执行、拿不到数据"——JSONP 的数据恰恰是通过执行回调函数交付的，等于任意站点可读。
- 服务端把 `callback` 参数原样拼接进响应体，被 `callback=alert(1)//` 之类的输入打成反射型 XSS。
- 响应未设置 `Content-Type: application/javascript` 与 `X-Content-Type-Options: nosniff`，浏览器内容嗅探把响应当 HTML 解析执行。
- 新系统仍把 JSONP 当跨域首选方案——它只支持 GET、无错误处理、鉴权粗放，现代项目应使用 CORS。


**口头回答版**：
> JSONP 存在 XSS、CSRF 和数据泄露风险，现代项目应使用 CORS 替代。

<a id="FB-05-CO-A-008"></a>
### FB-05-CO-A-008：前端敏感日志如何脱敏？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：日志脱敏、隐私、安全、PII
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明前端日志中哪些字段需要脱敏及常用方法。

**参考答案**：

**需要脱敏的字段**：手机号、邮箱、身份证号、银行卡号、姓名、详细地址、经纬度；认证类（Token、Session ID、Cookie、Authorization 头、密码）；设备与行为标识（设备 ID、IDFA）。原则是：日志只保留排查问题所需的最少信息，能哈希不明文，能掩码不完整。

**常用脱敏方法**：

1. **掩码**：保留定位问题所需的最少位数，如 `138****1234`、银行卡只留后四位。
2. **加盐哈希**：需要跨日志关联同一用户但不暴露明文时，用加盐哈希（HMAC）做假名化，盐值放服务端。
3. **整体替换**：敏感键名（`token`、`password`、`authorization`、`cookie`）无论出现在 body、header 还是 query 中，统一替换为 `[REDACTED]`。
4. **分级与采样**：调试日志不进生产上报通道；含敏感字段的日志降低采样率并缩短保留期。

**落地位置（前端关键动作）**：

```js
const REDACT_RULES = [
  [/(\d{3})\d{4}(\d{4})/g, '$1****$2'],                          // 手机号
  [/([\w.+-]{1,3})[\w.+-]*(@[\w-]+\.[\w.]+)/g, '$1***$2'],       // 邮箱
  [/(authorization|cookie|token|password)("?\s*[:=]\s*"?)[^"&\s,]+/gi, '$1$2[REDACTED]'],
];

function scrub(text) {
  return REDACT_RULES.reduce((s, [re, to]) => s.replace(re, to), String(text));
}

// 在统一上报入口脱敏：错误堆栈、请求体、URL 全部过一遍
function report(payload) {
  send({ ...payload, message: scrub(payload.message), url: scrub(payload.url) });
}
```

**容易遗漏的面**：异常堆栈和 rejected promise 的原始对象、axios/fetch 拦截器里原样记录的 request/response、URL query 中的 token、路由跳转 breadcrumb；会话回放（rrweb 类）必须开启输入框掩码（maskAllInputs）并屏蔽密码/卡号区域。所有脱敏规则应在日志 SDK 的出口处统一实现，而不是散落在各业务代码里。


**评分维度**：
- 敏感字段（40%）：PII、凭证、位置
- 脱敏方法（40%）：掩码、哈希、替换
- 日志策略（20%）：分级采样与保留期限

**常见错误**：

- 只脱敏显式 `console.log` 的字段，异常堆栈、请求体、URL query 里夹带的 token 和用户标识原样进入日志系统。
- 用 Base64、URL 编码这类可逆变换当"脱敏"，拿到日志的人一键还原；脱敏应是掩码或加盐哈希这类不可逆处理。
- 会话回放/埋点 SDK 用默认配置上线，输入框内容（含密码）被原样录屏上报，未开启 maskAllInputs 类选项。
- 前端统一出口做了脱敏，但同一批数据同时直发多个第三方 SDK，其中任何一家没做脱敏就等于全盘泄露。


**口头回答版**：
> 前端日志应对手机号、证件号、Token 等敏感信息脱敏，方法包括掩码、哈希和替换。

<a id="FB-05-SE-A-009"></a>
### FB-05-SE-A-009：什么是 IDOR（不安全的直接对象引用）？前端如何参与防御？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：IDOR、越权、访问控制、安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 IDOR 原理及前端防御配合。

**参考答案**：

**IDOR（Insecure Direct Object Reference，不安全的直接对象引用）**：应用根据请求中的对象标识（URL 路径、query、body 里的 ID）直接取数据返回，却没有校验"当前用户是否有权访问这个对象"。攻击者把 `/api/orders/10086` 改成 `/api/orders/10087` 就能看别人订单。它是 OWASP API Security Top 10 之首（BOLA，对象级授权失效）。

**根因与职责边界**：防御的根本在**服务端对每个对象访问做归属校验**（这个资源属于当前用户吗？当前角色能读吗？）。前端所有手段都只是配合，永远不是防线。

**前端能配合的事**：

1. **不使用可枚举的标识**：对外暴露 UUID/随机串而不是自增 ID，避免被遍历，也避免泄露业务体量（订单数、用户数）。
   ```js
   // 路由与接口一律使用不可枚举的对外 ID
   router.push(`/orders/${order.publicId}`); // publicId: "ord_9f3k2..."，非自增
   ```
2. **间接引用映射**：敏感资源用"当前会话可见的一次性/受限引用"代替真实主键，由服务端维护映射。
3. **不制造虚假安全感**：隐藏按钮、不渲染入口只是 UI，攻击者直接调接口；前端权限判断仅用于展示控制，绝不能被服务端信任。
4. **敏感操作二次确认**：导出、删除、转账类操作加二次确认或重新认证，抬高批量拖库成本。
5. **日志与告警配合**：前端路由层可上报异常的 ID 访问模式（如短时间大量不同 ID 的 403），供风控分析。

同样注意 GraphQL 的 node ID、文件下载 ID、分享链接里的标识，都是同一问题的变体。



**评分维度**：
- 原理（40%）：修改 ID 越权访问
- 服务端校验（30%）：权限控制是根本
- 前端配合（30%）：不暴露内部 ID、二次确认

**常见错误**：

- 用"前端隐藏按钮/不渲染入口"当权限控制——攻击者改 URL 或直接调接口照样越权，UI 隐藏从来不是安全边界。
- 订单、用户等核心资源用自增 ID 暴露在 URL 中，攻击者写个循环就能遍历拖库，顺带泄露业务规模。
- 认为把自增 ID 换成 UUID 就解决了 IDOR——UUID 只防"猜中"，服务端不做归属校验，拿到别人 ID 照样能读。
- 把角色、权限标识存在 localStorage 里随请求带给服务端并被"信任"，攻击者改一个字段就完成提权。


**口头回答版**：
> IDOR 通过篡改对象 ID 越权访问，服务端必须校验权限，前端应避免暴露内部自增 ID。

<a id="FB-05-SE-A-010"></a>
### FB-05-SE-A-010：什么是路径遍历攻击？前端如何参与防御？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：路径遍历、目录穿越、文件上传、安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释路径遍历原理及前端在文件路径场景中的配合。

**参考答案**：

**原理**：路径遍历（Path Traversal / Directory Traversal）指应用把用户输入拼进文件系统路径，攻击者用 `../` 序列跳出预期目录，读取或覆盖非授权文件，如 `/download?file=../../../../etc/passwd`。绕过手法还包括 URL 编码（`..%2f`）、双重编码（`%252e%252e%252f`，校验一次解码后还原）、Windows 反斜杠（`..\`）、空字节截断（`../../etc/passwd%00.jpg`，老系统）。

**防御的根本在服务端**：

1. 用户输入绝不直接拼进文件路径——用文件 ID 查表映射到真实存储位置。
2. 必须处理文件名时：规范化（resolve）后强制校验结果仍在基目录内。
   ```js
   const path = require('path');
   const UPLOAD_ROOT = '/var/app/uploads';
   const resolved = path.resolve(UPLOAD_ROOT, userProvidedName);
   if (!resolved.startsWith(UPLOAD_ROOT + path.sep)) {
     throw new Error('invalid path');
   }
   ```
3. 存储用对象存储（OSS/S3）+ 预签名 URL，天然没有目录概念。

**前端的配合点**：

1. **接口设计层面**：下载、预览、导出等接口一律传文件 ID，不接受路径/文件名参数。
   ```js
   // 不推荐：把路径语义暴露给客户端
   fetch('/api/download?path=' + userInput);
   // 推荐：只传不透明 ID，真实路径由服务端映射
   fetch(`/api/files/${fileId}/download`);
   ```
2. **上传文件名处理**：浏览器 `File.name` 已剥离目录，但拖拽上传、解压 zip 内条目名可能含 `../`，前端提交前应剔除路径分隔符，且知道服务端必须再做一遍。
3. **响应头注入意识**：`Content-Disposition` 的 filename 若拼接用户输入，可能引入 CRLF 注入（响应拆分），文件名需服务端过滤控制字符。



**评分维度**：
- 原理（40%）：../ 穿越目录
- 前端校验（30%）：文件名白名单、ID 映射
- 服务端（30%）：路径规范化、沙箱存储

**常见错误**：

- 前端把用户输入的文件名/路径原样拼进 `/download?path=` 之类的接口参数，等于给遍历攻击开了正门。
- 服务端只做 `../` 字符串替换，被 `..%2f`、`%252e%252e%252f` 双重编码、Windows 下的 `..\` 轻松绕过。
- 用 `path.join(UPLOAD_ROOT, name)` 拼完就用，不做 resolve 后的基目录前缀校验——`path.join('/uploads', '../../etc/passwd')` 照样逃逸到 `/etc/passwd`。
- 只在前端过滤文件名，服务端不做二次校验；攻击者绕过前端直接构造请求，防线瞬间归零。


**口头回答版**：
> 路径遍历通过 ../ 访问非授权文件，前端应使用 ID 映射、限制文件名，服务端做路径规范化。

<a id="FB-05-SE-A-011"></a>
### FB-05-SE-A-011：CSP Report-Only 模式有什么用？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：CSP、Report-Only、安全头、策略部署
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明 Content-Security-Policy-Report-Only 与强制执行模式的区别。

**参考答案**：

`Content-Security-Policy-Report-Only` 与 `Content-Security-Policy` 的区别只有一点：**前者只上报不拦截，后者真实阻断**。浏览器对违反 Report-Only 策略的资源照常加载执行，但把违规信息 POST 到 `report-uri`/`report-to` 指定的端点。

**它解决的核心问题**：CSP 配错 = 阻断正常资源 = 业务故障。对存量站点直接上强制策略风险极高，Report-Only 提供了"先观察、再收紧"的安全通道。

**正确用法是两个头同时存在**：

```http
Content-Security-Policy: default-src 'self'
Content-Security-Policy-Report-Only: default-src 'self'; script-src 'self'; report-uri /csp-report
```

- 强制头跑**当前已验证**的宽松策略，提供实际保护；
- Report-Only 头跑**目标严格策略**，预演"如果收紧会怎样"，两者独立评估互不干扰。
- 这是最常见的误用点：很多团队只发一个 Report-Only，然后误以为"已经上了 CSP"。

**报告数据怎么用**：

1. 上报端点必须稳定存在（挂了等于白跑），报告体含 `document-uri`、`violated-directive`、`blocked-uri` 等字段。
2. 必须聚合去重：浏览器扩展注入的脚本（如各种翻译、比价插件）会产生海量噪声，按 `violated-directive + blocked-uri` 聚类才能看到真实违规。
3. 典型流程：Report-Only 收集 2-4 周 → 修复真实违规（内联脚本改 nonce/外联、补白名单）→ 低流量页面先 enforce → 核心页面 enforce → 继续收紧并保留报告通道监控回退。

工具上可用 csp-evaluator.withgoogle.com 静态评估策略质量。



**评分维度**：
- 模式差异（40%）：阻止 vs 仅报告
- 用途（30%）：策略评估与影响发现
- 过渡流程（30%）：report-only 到 enforce

**常见错误**：

- 长期停留在 Report-Only 阶段还宣称"已部署 CSP"——该模式一个请求都不会拦，只提供观测不提供防护。
- 配置了 Report-Only 却没配 `report-uri`/`report-to`，或上报端点早已故障，跑了半个月一条报告没收到还以为策略没问题。
- 报告不做聚合去重直接读原始日志——浏览器扩展注入的脚本产生海量噪声，真实违规被彻底淹没。
- Report-Only 与强制头配成完全一样的策略，失去"预演更严策略"的意义；正确做法是 Report-Only 跑目标策略、enforce 跑当前策略。


**口头回答版**：
> CSP Report-Only 只报告不阻止，适合在正式启用前评估策略影响并修复违规。

<a id="FB-05-CO-A-009"></a>
### FB-05-CO-A-009：什么是 DOM Invader？它如何帮助前端安全测试？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：DOM Invader、Burp Suite、DOM XSS、安全测试
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请介绍 Burp Suite DOM Invader 插件的功能和使用场景。

**参考答案**：

**DOM Invader** 是 Burp Suite 内置 Chromium 浏览器中的客户端安全测试扩展（2021 年起内置），专门用于发现 DOM XSS、DOM Clobbering 等纯前端漏洞——这类漏洞的 payload 不经过服务器，传统服务端扫描器（包括 Burp Scanner 的常规审计）很难覆盖。

**核心能力**：

1. **Canary 追踪**：你设定一个标记字符串（canary），DOM Invader 把它注入页面中的各类 source（`location`、`location.hash`、`postMessage`、Web Storage 等），并插桩（instrument）页面里的危险 sink（`innerHTML`、`eval`、`document.write`、`setTimeout(string)` 等）。当 canary 出现在某个 sink 的调用参数里，就说明存在一条从不可信输入到危险输出的完整数据流，工具会展示调用栈帮你定位代码位置。
2. **postMessage 测试**：枚举页面注册的 `message` 事件监听器，可以伪造任意 `origin` 和 `source` 发送消息，测试接收端是否做了 origin 校验。
3. **DOM Clobbering 检测**：自动探测页面是否可被 id/name 注入覆盖关键变量。

**典型使用流程**：打开 Burp 内置浏览器 → 启用 DOM Invader 并设置 canary → 像真实用户一样操作目标 SPA（触发路由切换、异步加载、表单交互）→ 查看标记出的 source→sink 链路 → 手工构造 payload 验证可利用性。

**边界**：它标出的是"数据流可达"，不等于"漏洞可利用"——目标位置可能有编码、CSP 兜底，必须人工验证；反过来，没被交互触发的代码路径它覆盖不到，阴性结果不代表安全。


**评分维度**：
- 功能（40%）：source/sink 扫描与追踪
- canary（30%）：注入标记定位漏洞
- 场景（30%）：DOM XSS 自动化测试

**常见错误**：

- 把 DOM Invader 当"点一下出报告"的自动扫描器——它只标记 source→sink 链路，是否真实可利用必须人工构造 payload 验证。
- 开着 canary 只访问首页就下"无 DOM XSS"的结论——SPA 的异步路由、懒加载模块、登录态页面根本没被触发，覆盖率趋近于零。
- 用 postMessage 测试功能直接对生产站点乱发消息，污染真实用户数据或触发线上风控告警，演练应在测试环境进行。
- 把它当 Burp 通用漏扫的替代——它只覆盖客户端 DOM 类问题，服务端漏洞、配置问题完全不在其视野内。


**口头回答版**：
> DOM Invader 是 Burp Suite 的 DOM XSS 检测工具，通过 canary 追踪 source 到 sink 的链路。

<a id="FB-05-CO-A-010"></a>
### FB-05-CO-A-010：什么是 Web Inject 技术？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：Web Inject、银行木马、中间人、安全
**出现频率**：低频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Web Inject 在恶意软件中的作用。

**参考答案**：

**Web Inject** 是银行木马（Zeus、SpyEye 家族以来的经典技术）在**受害者自己设备的浏览器进程内**注入或篡改网页内容的攻击方式，也叫 MITB（Man-in-the-Browser）。

**注入途径**（都在客户端本地，不在网络链路上）：

- 恶意浏览器扩展；
- DLL 注入/API Hook（钩住浏览器的网络或渲染函数）；
- 本地恶意代理 + 诱导安装根证书。

**典型作恶手法**：

1. **篡改表单**：在真实的银行登录页上插入额外输入框（"请完整输入卡密码/CVV/短信验证码"），用户看到的是真域名真证书，毫无戒心。
2. **ATS（自动转账系统）**：用户正常发起转账，木马在后台把收款人和金额替换掉，**页面上仍然显示原始收款人**，受害者确认的是自己以为的交易。
3. **窃取与回传**：抓取输入内容回传 C2 服务器。

**为什么 HTTPS 防不住**：注入发生在浏览器解密之后、渲染之前，HTTPS 保护的是传输链路，而攻击者在链路的终点内部。

**防御主体与前端配合**：

- 核心防御在终端安全（杀软、EDR）与服务端风控：交易行为分析、DOM 结构完整性校验、收款方变更检测。
- **带外确认（out-of-band）**：关键交易通过独立可信设备（银行 App 推送，展示真实金额与收款人）确认，页面上的"二次确认"会被同步欺骗，无效。
- 前端可做的信号采集：检测关键页面异常 DOM 突变（多出陌生表单字段、陌生脚本节点）并上报风控；CSP 能稍微抬高外部脚本加载的门槛，但对进程内注入无能为力。


**评分维度**：
- 注入位置（40%）：浏览器扩展、DLL、代理
- 目的（30%）：篡改页面实施欺诈
- 防御（30%）：终端安全与行为检测

**常见错误**：

- 认为全站 HTTPS 就能防 Web Inject——注入发生在浏览器解密之后的进程内部，HTTPS 保护传输链路，管不到链路终点。
- 把 Web Inject 与普通 XSS 混为一谈——XSS 是攻击者借站点漏洞注入，Web Inject 是用户设备上的恶意软件注入，防御主体在终端与风控而非页面编码。
- 关键交易只在页面上做"二次确认"——木马可以篡改真实收款人后仍把原收款人显示给你看，必须用带外通道展示交易要素。
- 前端做了 DOM 完整性检测就把结果当结论——上报逻辑同样可被篡改，这类检测只能作为风控的一个信号而非判决依据。


**口头回答版**：
> Web Inject 是恶意软件在浏览器层修改网页内容的技术，防御依赖终端安全和异常行为检测。

<a id="FB-05-SE-A-012"></a>
### FB-05-SE-A-012：如何防止用户凭证被自动填充到钓鱼页面？

**题型**：安全题
**难度**：🟡 进阶
**岗位层级**：初级 / 高级
**面试知识域**：05 Web 安全
**标签**：钓鱼、自动填充、密码管理器、安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明浏览器自动填充机制和前端降低风险的措施。

**参考答案**：

**自动填充机制**：浏览器内置密码管理器和 1Password 等工具按 **origin（协议+域名+端口）精确匹配**存储的凭据并自动填充。钓鱼的突破口在于"让 origin 看起来对"：形近域名（`paypa1.com`、IDN 同形字符/punycode 域名）、子域迷惑（`login.example.com.evil.com`）、以及把**真实登录页用 iframe 嵌进钓鱼站**（用户查看到的是嵌套层之外的钓鱼站地址，却以为看到了真站）。

**前端与平台侧的纵深措施**：

1. **登录页禁止被嵌入**：配置 `Content-Security-Policy: frame-ancestors 'none'`（或 X-Frame-Options 兜底），让钓鱼站无法 iframe 嵌套真实登录页。
2. **正确使用 autocomplete 语义**：`autocomplete="current-password"` / `"new-password"` 帮助密码管理器正确识别场景。要认清：`autocomplete="off"` 对登录表单在现代浏览器中基本被忽略，不能当防线用。
3. **推进 Passkeys / WebAuthn（根治手段）**：通行密钥的凭据在创建时与 RP ID（域名）密码学绑定，钓鱼站在另一个 origin 上**根本请求不到**该凭据——这不是"提醒用户别点错"，而是从机制上免疫钓鱼。
4. **凭据绑定上下文的交互设计**：登录态关键操作（改绑、提额）要求重新认证，降低单点被盗后的损失。
5. **企业侧监控**：订阅证书透明度（CT）日志，监控包含品牌词的新注册证书和形近域名，建立钓鱼站下线（takedown）流程；在登录页显著位置提示用户核对域名。

**边界**：所有技术措施之外，用户教育（核对域名、警惕异常登录链接）仍是必要一环，但架构上应追求"用户犯错也不致命"——这正是 Passkeys 的价值。



**评分维度**：
- 自动填充机制（30%）：域名匹配
- 前端措施（40%）：autocomplete、CSP、iframe 限制
- 替代方案（30%）：Passkeys 减少密码

**常见错误**：

- 指望 `autocomplete="off"` 阻止密码管理器填充——现代浏览器和密码管理器对登录表单基本无视该属性，该填还是填。
- 登录页未配置 `frame-ancestors`/`X-Frame-Options`，钓鱼站把真登录页 iframe 嵌进去，用户看到"真实域名+真实证书"照样中招。
- 认为密码管理器按域名匹配就绝对安全——同一主域下被接管的失控子域（`*.example.com`）同样匹配填充，子域治理也是防线。
- 把防钓鱼全部押在"用户自己识别域名"上，不推进 Passkeys/WebAuthn——后者把凭据与 RP ID 密码学绑定，是从机制上免疫钓鱼的方案。


**口头回答版**：
> 防止凭证自动填充到钓鱼页需设置 autocomplete、限制 iframe 嵌入、推广 Passkeys，并监控相似域名。
---

## 深入题（20 道）{#proficient}

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

<a id="FB-05-SE-P-001"></a>
### FB-05-SE-P-001：深入分析 DOM 型 XSS 的触发原理与防御难点。

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全、03 浏览器原理
**标签**：DOM 型 XSS、innerHTML、eval、location、客户端路由
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请深入分析 DOM 型 XSS 与反射型/存储型 XSS 的本质区别，并说明为什么 DOM 型 XSS 更难被传统 WAF 检测。

**参考答案**：

**本质区别**：

| 类型 | 恶意脚本位置 | 是否经过服务器 | 触发点 |
|------|------------|--------------|--------|
| 反射型 XSS | URL 参数 | 是 | 服务端返回的响应中 |
| 存储型 XSS | 数据库/文件 | 是 | 服务端返回的响应中 |
| DOM 型 XSS | URL/hash/本地存储等 | 否 | 前端 JavaScript 操作 DOM 时 |

DOM 型 XSS 完全发生在浏览器端，服务器可能只返回一个完全正常的静态页面，恶意 payload 通过 `location.hash`、`location.search`、`localStorage`、`postMessage`、WebSocket 等进入前端代码，再经由不安全的 DOM API 触发。

**典型触发链**：

```js
// 服务器返回的页面完全正常
const hash = location.hash.slice(1);
document.getElementById('output').innerHTML = decodeURIComponent(hash);
// 攻击 URL: https://example.com#<img src=x onerror=alert(document.cookie)>
```

**为什么 WAF 难检测**：

1. **不经过服务器**：WAF 部署在服务端，看不到客户端 DOM 操作。
2. **Payload 可高度混淆**：利用 HTML5、SVG、JavaScript 编码、模板字符串等绕过特征库。
3. **触发路径依赖运行时状态**：如客户端路由、异步加载、事件触发。
4. **Source 和 Sink 分离**：数据入口（source）和危险输出点（sink）可能在不同模块。

**防御要点**：

- 识别所有不可信 source：`location`、`postMessage`、`localStorage`、WebSocket。
- 避免危险 sink：`innerHTML`、`outerHTML`、`document.write`、`eval`、`setTimeout(string)`。
- 使用安全 API：`textContent`、安全的 URL 解析、模板引擎自动转义。
- 引入 DOM XSS 扫描工具（如 Semgrep、DOM Invader）。

**评分维度**：
- DOM 型 XSS 原理（30%）：source、sink、不经过服务器
- 与反射/存储型对比（20%）：触发点和持久化差异
- WAF 检测难点（25%）：客户端执行、混淆、source/sink 分离
- 防御方案（25%）：安全 API、source 识别、工具

**常见错误**：
- 把 DOM 型 XSS 等同于反射型 XSS
- 认为服务端过滤就能防 DOM 型 XSS
- 只关注 `innerHTML`，忽略 `eval`、`location` 等 sink

**延伸追问**：
- 现代前端路由（React Router、Vue Router）如何引入 DOM 型 XSS 风险？
- 如果必须使用 `innerHTML`，如何最小化风险？

**相关题目**：
- [FB-05-CO-B-001 什么是 XSS](#FB-05-CO-B-001)
- [FB-05-CA-A-001 代码分析 XSS](#FB-05-CA-A-001)

**参考资源**：
- [OWASP - DOM based XSS](https://owasp.org/www-community/attacks/DOM_Based_XSS)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-P-002"></a>
### FB-05-SE-P-002：什么是原型污染（Prototype Pollution）？前端如何利用或防御？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全、01 JavaScript
**标签**：原型污染、__proto__、Object.prototype、对象合并、 Lodash
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请解释 JavaScript 原型污染漏洞的原理，给出典型利用方式，并说明前端如何防御。

**参考答案**：

**原理**：

JavaScript 中几乎所有对象都继承自 `Object.prototype`。如果攻击者能控制对象属性赋值的路径 `__proto__`、`constructor.prototype`，就可以修改所有对象共享的原型，导致属性注入、逻辑绕过、RCE（Node.js 中）或客户端 XSS。

**典型利用**：

```js
// 不安全的对象合并
function merge(target, source) {
  for (const key in source) {
    if (typeof source[key] === 'object' && source[key] !== null) {
      target[key] = merge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

const payload = JSON.parse('{"__proto__": {"isAdmin": true&#125;&#125;');
merge({}, payload);

console.log({}.isAdmin); // true，污染了所有对象
```

**前端利用场景**：

1. **逻辑绕过**：污染 `isAdmin`、`role` 等判断字段。
2. **XSS**：污染 `innerHTML`、`src`、`href` 等模板默认值。
3. **框架/库漏洞**：如旧版 Lodash、jQuery 的 `$.extend`。

**防御方法**：

1. **禁止遍历 `__proto__`、`constructor`、`prototype`**：
   - 合并前检查 key。
2. **使用 `Object.create(null)` 创建无原型对象**。
3. **使用安全库**：现代 Lodash 已修复，或使用 `structuredClone`。
4. **冻结原型**：`Object.freeze(Object.prototype)`。
5. **输入校验**：不接受用户输入直接作为对象键。

```js
function safeMerge(target, source) {
  for (const key in source) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
    // ...
  }
}
```

**评分维度**：
- 原型污染原理（35%）：__proto__、Object.prototype、共享属性
- 利用方式（25%）：逻辑绕过、XSS、库漏洞
- 防御方案（40%）：key 过滤、Object.create(null)、冻结原型

**常见错误**：
- 认为原型污染只影响 Node.js
- 防御时只过滤 `__proto__` 而忽略 `constructor.prototype`
- 用 `for...in` 合并对象时不做 key 校验

**延伸追问**：
- `Object.freeze(Object.prototype)` 有什么副作用？
- JSON.parse 后的对象是否已经被污染？为什么？

**相关题目**：
- [FB-05-CA-P-001 代码分析原型污染](#FB-05-CA-P-001)

**参考资源**：
- [PortSwigger - Prototype pollution](https://portswigger.net/web-security/prototype-pollution)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-P-003"></a>
### FB-05-SE-P-003：什么是 DOM Clobbering？它如何绕过某些安全控制？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全、03 浏览器原理
**标签**：DOM Clobbering、HTML 注入、命名属性、window、id
**出现频率**：低频
**预计回答时长**：8-12 分钟

**题目描述**：
请解释 DOM Clobbering 攻击原理，并说明攻击者如何利用 HTML 元素覆盖 JavaScript 变量。

**参考答案**：

**原理**：

DOM Clobbering 是指攻击者通过注入 HTML 元素（特别是带有 `id` 或 `name` 属性的元素），覆盖页面中预期的 JavaScript 变量或对象，从而改变代码执行逻辑。

浏览器会自动将带有 `id` 或 `name` 的元素挂载为 `window` 或 `document` 的属性：

```html
<!-- 攻击者注入 -->
<img id="config" src="x">

<script>
  // 开发者预期 config 是一个对象
  if (config && config.debug) {
    // 被覆盖后 config 是 HTMLImageElement
  }
</script>
```

**利用方式**：

1. **覆盖全局变量**：用 `<img id="foo">` 覆盖 `window.foo`。
2. **覆盖嵌套对象**：利用 `<form>` + `<input name="bar">` 构造 `window.foo.bar`。

```html
<form id="config">
  <input name="apiUrl" value="https://evil.com">
</form>
<script>
  console.log(config.apiUrl.value); // https://evil.com
</script>
```

**绕过场景**：

- 绕过前端配置校验。
- 覆盖安全库中的白名单对象。
- 配合 XSS 绕过 CSP（如覆盖 `windowTrustedTypes`）。

**防御方法**：

1. 避免使用全局变量作为安全配置。
2. 使用 `const`/`let` 声明变量，避免被 DOM 覆盖。
3. 对不可信 HTML 进行严格清洗。
4. 使用 `Object.hasOwn` 或 `typeof` 校验变量类型。

**评分维度**：
- DOM Clobbering 原理（35%）：id/name 自动挂载为 window 属性
- 利用方式（30%）：覆盖变量、构造嵌套对象
- 防御方案（35%）：变量声明、配置隔离、输入清洗

**常见错误**：
- 认为 DOM Clobbering 就是 XSS
- 忽略 `name` 属性也能挂载到 window
- 认为 `var` 声明的局部变量不会被覆盖

**延伸追问**：
- DOM Clobbering 能覆盖 `const` 声明的变量吗？为什么？
-  Trusted Types 能完全防御 DOM Clobbering 吗？

**相关题目**：
- [FB-05-SE-P-002 原型污染](#FB-05-SE-P-002)
- [FB-05-SE-P-001 DOM 型 XSS](#FB-05-SE-P-001)

**参考资源**：
- [PortSwigger - DOM clobbering](https://portswigger.net/web-security/dom-based/dom-clobbering)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-P-004"></a>
### FB-05-SE-P-004：什么是 MIME Sniffing / Content Sniffing 攻击？如何防御？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全、03 浏览器原理
**标签**：MIME Sniffing、Content Sniffing、X-Content-Type-Options、上传、文件类型
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 MIME Sniffing（内容嗅探）攻击的原理，以及前端/服务端应如何防御。

**参考答案**：

**原理**：

浏览器为了兼容旧站点，当响应的 `Content-Type` 与文件实际内容不符时，可能会根据文件内容猜测真实类型（MIME Sniffing）。攻击者可以上传一个伪装成图片的 HTML/JS 文件，浏览器嗅探后将其作为脚本执行。

**典型攻击**：

1. 攻击者上传 `avatar.jpg`，内容实为 HTML：`<script>alert(document.cookie)</script>`。
2. 网站返回时设置 `Content-Type: image/jpeg`。
3. 浏览器嗅探到 HTML 内容，当作页面执行，造成 XSS。

**防御方法**：

1. **设置 `X-Content-Type-Options: nosniff`**：
   - 告诉浏览器严格按响应头声明的 MIME 类型处理，禁止嗅探。

2. **正确设置 Content-Type**：
   - 根据文件真实类型返回，不依赖扩展名。

3. **文件上传校验**：
   - 服务端校验文件头（magic number）。
   - 限制文件类型白名单。
   - 重命名文件并使用不可预测路径。

4. **资源隔离**：
   - 用户上传文件放在独立域名（cookieless domain），防止脚本读取主站 Cookie。
   - 强制下载：`Content-Disposition: attachment`。

```http
Content-Type: image/jpeg
X-Content-Type-Options: nosniff
```

**评分维度**：
- MIME Sniffing 原理（35%）：浏览器猜测文件类型
- 攻击场景（25%）：伪装图片执行脚本
- 防御方案（40%）：nosniff、Content-Type、上传校验、资源隔离

**常见错误**：
- 认为文件扩展名决定浏览器处理方式
- 只在前端校验文件类型
- 用户上传文件与主站同域且可执行

**延伸追问**：
- 如果文件必须支持在线预览，如何防止内容嗅探风险？
- `Content-Disposition: inline` 和 `attachment` 有什么区别？

**相关题目**：
- [FB-05-SE-A-001 系统性防御 XSS](#FB-05-SE-A-001)

**参考资源**：
- [MDN - X-Content-Type-Options](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-P-005"></a>
### FB-05-SE-P-005：什么是开放重定向（Open Redirect）？前端如何参与防御？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全
**标签**：开放重定向、OAuth、钓鱼、URL 校验、跳转
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释开放重定向漏洞的原理、危害，并说明前端在登录回调、退出跳转等场景中如何防御。

**参考答案**：

**原理**：

开放重定向是指应用根据用户可控参数决定跳转目标，且未对目标 URL 做白名单校验，导致攻击者构造链接将用户重定向到钓鱼网站。

**典型场景**：

```
https://example.com/login?redirect=https://evil.com
```

用户登录成功后跳转到 `evil.com`，攻击者在该页面伪造登录失败提示，再次窃取账号。

**危害**：

1. 钓鱼攻击，窃取用户凭据。
2. 配合 OAuth 窃取 authorization code。
3. 绕过 Referer 校验。
4. 损害品牌信任。

**前端防御**：

1. **跳转目标白名单**：
   - 只允许本域或预配置的受信域名。
   - 使用完整 origin 匹配，避免 `@`、双斜杠等绕过。

2. **不使用用户输入直接跳转**：
   - 用内部状态或键值映射替代完整 URL。

3. **URL 解析校验**：

```js
function isSafeRedirect(url) {
  try {
    const parsed = new URL(url, window.location.href);
    const allowed = ['https://example.com', 'https://app.example.com'];
    return allowed.includes(parsed.origin);
  } catch {
    return false;
  }
}
```

4. **OAuth 回调严格校验**：
   - `redirect_uri` 必须在授权服务器注册并精确匹配。

**评分维度**：
- 原理与危害（30%）：钓鱼、OAuth 窃取
- 白名单校验（30%）：origin 完整匹配
- 实际场景应用（25%）：登录回调、退出跳转
- 绕过识别（15%）：@、双斜杠、协议相对 URL

**常见错误**：
- 只校验 URL 是否包含本域字符串
- 允许相对路径任意跳转
- 忽略 `javascript:`、`data:` 等伪协议

**延伸追问**：
- 如果必须支持任意子域名跳转，如何安全实现？
- OAuth 中 `redirect_uri` 为什么要精确匹配而不是包含匹配？

**相关题目**：
- [FB-05-SE-A-008 OAuth 2.0 授权码模式](#FB-05-SE-A-008)
- [FB-05-SC-P-001 OAuth PKCE 流程](#FB-05-SC-P-001)

**参考资源**：
- [OWASP - Open Redirect](https://owasp.org/www-community/attacks/Open_redirect)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-CA-P-001"></a>
### FB-05-CA-P-001：分析下面代码是否存在原型污染漏洞，并修复。

**题型**：代码分析题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全、01 JavaScript
**标签**：原型污染、对象合并、__proto__、防御
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：

```js
function deepMerge(target, source) {
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object') {
      target[key] = deepMerge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];
    }
  }
  return target;
}

const userInput = JSON.parse('{"user": {"__proto__": {"role": "admin"&#125;&#125;}');
const config = deepMerge({}, userInput);

console.log({}.role); // ?
```

请指出漏洞并修复。

**参考答案**：

**漏洞分析**：

代码使用 `for...in` 遍历用户输入的键，当键为 `__proto__` 时，`target[key]` 会访问并修改 `target` 的原型（即 `Object.prototype`），导致所有对象被污染。

修复后 `{}.role` 输出 `'admin'`。

**修复方案**：

```js
function isDangerousKey(key) {
  return key === '__proto__' || key === 'constructor' || key === 'prototype';
}

function deepMerge(target, source) {
  for (const key in source) {
    if (isDangerousKey(key)) continue;
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      if (source[key] && typeof source[key] === 'object') {
        target[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        target[key] = source[key];
      }
    }
  }
  return target;
}

// 更安全：使用无原型对象
const config = deepMerge(Object.create(null), userInput);
console.log({}.role); // undefined
```

**进一步加固**：

- 使用 `Object.create(null)` 作为合并目标。
- 冻结 `Object.prototype`。
- 使用经过安全审计的库（如 lodash 4.17.12+）。

**评分维度**：
- 漏洞定位（40%）：__proto__ 修改 Object.prototype
- 修复代码（40%）：危险 key 过滤、hasOwnProperty、无原型对象
- 加固意识（20%）：冻结原型、使用安全库

**常见错误**：
- 只过滤 `__proto__` 但忽略 `constructor.prototype`
- 不调用 `hasOwnProperty` 导致遍历到原型链属性
- 修复后仍用普通对象 `{}` 作为合并目标

**延伸追问**：
- 为什么 `JSON.parse` 后的对象仍能触发原型污染？
- 如果攻击者使用 `constructor.prototype`，修复代码是否有效？

**相关题目**：
- [FB-05-SE-P-002 原型污染](#FB-05-SE-P-002)

**参考资源**：
- [OWASP - Prototype Pollution](https://owasp.org/www-community/attacks/Prototype_Pollution)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SC-P-001"></a>
### FB-05-SC-P-001：在 SPA 中实现 OAuth 2.0 + PKCE，请描述安全细节。

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全
**标签**：OAuth 2.0、PKCE、SPA、Authorization Code、State
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请为一个纯前端 SPA 设计 OAuth 2.0 登录方案，重点说明 PKCE 流程、state 校验、Token 存储和刷新机制。

**参考答案**：

**整体流程**：

1. **生成 PKCE 参数**：
   - `code_verifier`：高熵随机字符串，长度 43-128。
   - `code_challenge = base64url(sha256(code_verifier))`。

2. **生成 state**：
   - 加密安全随机字符串，存储在 `sessionStorage`。

3. **重定向到授权服务器**：
   - 携带 `response_type=code`、`client_id`、`redirect_uri`、`code_challenge`、`code_challenge_method=S256`、`state`。

4. **回调处理**：
   - 校验 `state` 是否匹配。
   - 提取 `code`，连同 `code_verifier` 发送给 BFF/后端。

5. **Token 交换**：
   - 后端用 `code` + `code_verifier` + `client_secret` 换 Token。
   - Access Token 返回前端内存；Refresh Token 写入 HttpOnly Cookie。

**安全细节**：

- `code_verifier` 只存在于前端内存，不持久化。
- `state` 必须一次性使用，回调后立即清除。
- `redirect_uri` 必须在授权服务器精确注册。
- 所有通信走 HTTPS。
- Access Token 短期有效，配合 Refresh Token Rotation。

```js
// PKCE 生成示例
const verifier = crypto.getRandomValues(new Uint8Array(32));
const codeVerifier = btoa(String.fromCharCode(...verifier))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
```

**评分维度**：
- PKCE 流程（30%）：verifier、challenge、交换
- state 校验（20%）：随机、一次性、回调校验
- Token 管理（30%）：Access 内存、Refresh HttpOnly、轮换
- 安全细节（20%）：HTTPS、redirect_uri、精确匹配

**常见错误**：
- 在 SPA 中暴露 client_secret
- 不生成或使用 PKCE
- state 校验缺失或复用
- Refresh Token 存在 localStorage

**延伸追问**：
- 如果授权服务器不支持 PKCE，这个方案还能用吗？
- 后端在 Token 交换时应做哪些额外校验？

**相关题目**：
- [FB-05-SE-A-008 OAuth 2.0 授权码模式](#FB-05-SE-A-008)
- [FB-05-SD-R-002 设计 SSO/OIDC 架构](#FB-05-SD-R-002)

**参考资源**：
- [RFC 7636 - PKCE](https://tools.ietf.org/html/rfc7636)
- [Auth0 - SPA + PKCE](https://auth0.com/docs/get-started/authentication-and-authorization-flow/authorization-code-flow-with-proof-key-for-code-exchange-pkce)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-P-006"></a>
### FB-05-SE-P-006：XSS 过滤/转义有哪些常见绕过手法？如何设计更健壮的防御？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全
**标签**：XSS、绕过、HTML 编码、黑名单、上下文编码
**出现频率**：中频
**预计回答时长**：8-12 分钟

**题目描述**：
请列举 XSS 防御中常见的绕过手法，并说明为什么上下文相关的输出编码比简单过滤更可靠。

**参考答案**：

**常见绕过手法**：

1. **大小写和编码绕过**：
   - `<ScRiPt>`、`<img src=x onerror=alert(1)>`
   - HTML 实体编码：`&#x3c;script&#x3e;`
   - Unicode 转义、URL 编码

2. **事件处理器绕过**：
   - `onmouseover`、`onfocus`、`onload` 等大量事件
   - SVG 中的 `onload`

3. **伪协议绕过**：
   - `javascript:`、`data:text/html,`

4. **模板和框架绕过**：
   - Vue `v-html`、React `dangerouslySetInnerHTML`
   - Angular `ng-bind-html`

5. **黑名单绕过**：
   - 过滤 `<script>` 但允许 `<img onerror=...>`
   - 过滤 `alert` 但允许 `prompt`、`confirm`、`eval`

**为什么上下文编码更可靠**：

不同上下文的编码规则不同：

- **HTML 内容上下文**：`& < > " '` → 实体编码
- **HTML 属性上下文**：根据属性类型选择编码，URL 属性需额外校验 scheme
- **JavaScript 上下文**：`\` 和引号需转义，且必须确保在字符串/数字上下文中
- **CSS 上下文**：避免在 `url()`、`expression()` 中插入不可信数据
- **URL 上下文**：URL 编码 + scheme 白名单

**健壮防御**：

1. 不使用黑名单过滤，优先使用框架自动转义。
2. 必须手动插入时按上下文编码。
3. 使用 DOMPurify 等库清洗富文本。
4. 部署 CSP 作为最后防线。

**评分维度**：
- 绕过手法（35%）：编码、事件、伪协议、框架绕过
- 上下文编码理解（35%）：HTML/JS/CSS/URL 不同规则
- 防御设计（30%）：白名单、自动转义、CSP

**常见错误**：
- 认为过滤 `<script>` 标签就足够
- 在 JS 上下文中只做 HTML 编码
- 忽略 URL 属性的 scheme 校验

**延伸追问**：
- 如果用户输入要插入到 `<a href="">` 中，应该怎么做？
- `innerHTML` 和 `textContent` 在安全性上有什么本质区别？

**相关题目**：
- [FB-05-SE-A-001 系统性防御 XSS](#FB-05-SE-A-001)
- [FB-05-CA-A-001 代码分析 XSS](#FB-05-CA-A-001)

**参考资源**：
- [OWASP - XSS Filter Evasion Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/XSS_Filter_Evasion_Cheat_Sheet.html)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-P-007"></a>
### FB-05-SE-P-007：什么是供应链攻击？前端项目中有哪些典型风险点？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全、10 构建工具、23 包管理与供应链安全
**标签**：供应链攻击、npm、依赖、恶意包、CVE、SBOM
**出现频率**：高频
**预计回答时长**：8-12 分钟

**题目描述**：
请解释前端供应链攻击的概念，列举典型风险点，并说明如何在项目构建和发布阶段进行防御。

**参考答案**：

**供应链攻击**：攻击者通过污染开发工具、依赖包、CDN 资源等上游环节，将恶意代码注入到最终产品中。由于前端项目依赖大量第三方资源，攻击面极广。

**典型风险点**：

1. **npm 依赖**：
   - 恶意包、 typosquatting（名称拼写相近）。
   - 依赖的依赖被入侵（如 event-stream、ua-parser-js 事件）。

2. **CDN 资源**：
   - 直接引用第三方 CDN 脚本，一旦被篡改全站受影响。

3. **构建工具与插件**：
   - Webpack/Vite 插件、Babel 插件被植入后门。

4. **CI/CD 环境**：
   - 构建机凭据泄露、恶意 runner。

5. **开发者机器**：
   - 被篡改的编辑器插件、命令行工具。

**防御措施**：

1. **依赖管理**：
   - 锁定版本：`package-lock.json`、`yarn.lock`、`pnpm-lock.yaml`。
   - 使用私有仓库/镜像并做审计。
   - 定期扫描 CVE：`npm audit`、`Snyk`、`Dependabot`。

2. **构建安全**：
   - 校验依赖完整性（lockfile + checksum）。
   - 使用 SBOM（软件物料清单）追踪依赖。
   - 构建产物签名与哈希校验。

3. **运行时防御**：
   - SRI（Subresource Integrity）校验 CDN 资源。
   - CSP 限制脚本来源。

4. **流程治理**：
   - 代码审查、最小权限原则、依赖变更审批。

**评分维度**：
- 供应链攻击理解（25%）：上游污染、影响最终产品
- 风险点识别（35%）：依赖、CDN、构建工具、CI/CD
- 防御措施（40%）：lockfile、SRI、审计、SBOM、CSP

**常见错误**：
- 认为只用知名包就安全
- 不锁版本直接使用 `latest`
- 忽略 transitive dependencies 的风险
- 不在 CI 中做安全扫描

**延伸追问**：
- SRI 是什么？如何为 CDN 脚本生成完整性哈希？
- 如果某个依赖出现 CVE，但业务紧急需要，该如何决策？

**相关题目**：
- [FB-05-SE-R-002 供应链安全治理](#FB-05-SE-R-002)
- [FB-05-SC-R-002 第三方脚本与 iframe 安全](#FB-05-SC-R-002)

**参考资源**：
- [OWASP - Software Supply Chain Security](https://owasp.org/www-project-software-supply-chain-security/)
- [Snyk - npm security](https://snyk.io/learn/npm-security/)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-P-008"></a>
### FB-05-SE-P-008：除了 X-Frame-Options，点击劫持还有哪些高级防御手段？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：05 Web 安全
**标签**：点击劫持、frame-ancestors、UI 伪装、交互时序、指针事件
**出现频率**：低频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明点击劫持的高级变体（如 UI 伪装、拖放劫持、触屏劫持）以及更全面的防御方案。

**参考答案**：

**高级变体**：

1. **UI 伪装（UI Redressing）**：
   - 用 iframe 覆盖目标页面，并通过 CSS 把关键按钮定位到用户可见的诱饵按钮下方。

2. **拖放劫持（Clickjacking with Drag-and-Drop）**：
   - 诱导用户拖拽看似无害的元素，实际将敏感数据拖入攻击者控制的区域。

3. **触屏劫持（Tapjacking）**：
   - 针对移动端的点击劫持，利用透明覆盖层和触摸事件时序。

4. **光标劫持（Cursor Jacking）**：
   - 用自定义光标偏移，让用户点击到意想不到的位置。

**防御方案**：

1. **响应头（首选）**：
   - `X-Frame-Options: DENY / SAMEORIGIN`
   - `Content-Security-Policy: frame-ancestors 'none' / 'self'`

2. **Permission Policy（原 Feature Policy）**：
   - 限制 iframe 使用摄像头、麦克风、定位等敏感 API。

3. **SameSite Cookie**：
   - 即使被嵌入，Cookie 不发送也能降低危害。

4. **前端交互增强**：
   - 敏感操作增加二次确认、验证码、生物识别。
   - 检测 iframe 嵌入并提示用户。

5. **反点击劫持 JS（备用）**：
   - 当响应头不可控时，使用 frame-busting 脚本，但可靠性不如响应头。

**评分维度**：
- 高级变体（30%）：拖放、触屏、光标劫持
- 响应头防御（30%）：XFO、frame-ancestors
- 纵深防御（40%）：Permission Policy、SameSite、二次确认

**常见错误**：
- 只防御传统点击劫持，忽略移动端和拖放场景
- 依赖 JS frame-busting 作为主要防御
- 允许任意第三方 iframe 嵌入敏感页面

**延伸追问**：
- 如果业务确实需要提供"嵌入"功能，如何设计安全的嵌入方案？
- 点击劫持和 CSRF 有什么联系和区别？

**相关题目**：
- [FB-05-SE-B-004 什么是点击劫持](#FB-05-SE-B-004)
- [FB-05-SC-R-002 第三方脚本与 iframe 安全](#FB-05-SC-R-002)

**参考资源**：
- [OWASP - Clickjacking Defense Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Clickjacking_Defense_Cheat_Sheet.html)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---
<a id="FB-05-SE-P-012"></a>
### FB-05-SE-P-012：OAuth 2.0 隐式授权模式有什么问题？PKCE 如何解决？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：OAuth、PKCE、隐式授权、安全
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明隐式授权在公网客户端的风险及 PKCE 流程。

**参考答案**：

**隐式授权（Implicit Grant）的问题**：它把 `access_token` 直接放在回调 URL 的 fragment 里返回给浏览器，存在多重硬伤：

1. **token 暴露面大**：fragment 会进入浏览器历史；页面内任何第三方资源请求的 Referer 可能携带完整 URL；恶意扩展、本地日志都能读到。
2. **无客户端认证**：token 直接发给浏览器，授权服务器无法确认接收方就是当初发起请求的客户端，存在 token 注入（mix-up）风险。
3. **不支持 refresh token**：为维持登录只能发长有效期 token，泄露窗口被进一步放大。

因此 OAuth 2.0 Security BCP 与 OAuth 2.1 已明确弃用隐式模式，**所有客户端（含 SPA）统一使用授权码模式 + PKCE**。

**PKCE（RFC 7636）如何补位**：授权码模式的残余风险是授权码在回调途中被截获（恶意 App 抢注重定向、日志泄露）。PKCE 的思路是"发起时留暗号，换 token 时对暗号"：

```js
// 1. 生成高熵 code_verifier（43-128 字符）
const verifier = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(32))))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// 2. code_challenge = BASE64URL(SHA256(verifier))
const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier));
const challenge = btoa(String.fromCharCode(...new Uint8Array(digest)))
  .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
```

- 授权请求只携带 `code_challenge` 和 `code_challenge_method=S256`；
- 换取 token 时才提交 `code_verifier`；
- 授权服务器校验 `SHA256(verifier) === challenge`，攻击者截获 code 但没有 verifier，无法换 token。verifier 本身只在换 token 时暴露一次，且走 TLS 直连。

**配套要求**：PKCE 不替代 `state`（防登录 CSRF）和 OIDC 的 `nonce`（防重放）；OAuth 2.1 要求机密客户端也启用 PKCE 以防授权码注入。



**评分维度**：
- 隐式授权风险（40%）：token 泄露、历史记录
- PKCE 流程（40%）：code_challenge/verifier
- 推荐模式（20%）：授权码 + PKCE

**常见错误**：

- SPA 仍在用隐式授权拿 token——fragment 中的 access_token 会进浏览器历史，还可能随页面内第三方资源请求的 Referer 泄露。
- 认为 PKCE 只是"没有 secret 的公共客户端"的可选增强——OAuth 2.1 要求所有客户端使用，机密客户端同样需要它防授权码注入。
- `code_verifier` 和 `state` 用完后长期留在 localStorage/sessionStorage 不清理，扩大泄露窗口；且 code_verifier 持久化后与 code 一起被 XSS 打包偷走，PKCE 形同虚设。
- 只加 PKCE 不校验 `state`——授权码流程仍会被登录 CSRF 攻击，受害者的浏览器被悄悄登录成攻击者的账号。


**口头回答版**：
> OAuth 隐式授权存在 token 泄露风险，SPA 应使用带 PKCE 的授权码模式。

<a id="FB-05-SE-P-013"></a>
### FB-05-SE-P-013：什么是刷新令牌轮换（Refresh Token Rotation）？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：Refresh Token、轮换、OAuth、安全
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释刷新令牌被窃取的风险及轮换机制。

**参考答案**：

**要解决的问题**：refresh token 是长期有效的持票凭证（bearer token），谁拿到谁就能源源不断换新 access token。它一旦泄露（XSS、日志、中间设备），攻击者获得的是**持久的**身份，而你毫无感知。

**轮换机制（Refresh Token Rotation，RFC 6819 推荐 / OAuth 2.1 要求）**：

1. 每次用 refresh token 换新 access token 时，服务端**同时签发一个新的 refresh token，并立即作废旧的那个**。
2. **重放检测（reuse detection）**：如果某个已作废的旧 refresh token 再次被提交，说明大概率发生了泄露（合法客户端手里应该是新 token）。此时服务端将整条 token family（该用户该授权链上的所有 token）**全部吊销**，强制重新登录，并触发安全告警。
3. 这样"一次泄露"就从"永久失陷"降级为"一次可检测的异常"——攻击者和合法用户必然有一个先触发重放。

**两个工程细节决定成败**：

1. **宽限窗口**：网络重试、多标签页并发刷新时，合法客户端可能短暂持有"旧" token，服务端应给几秒钟的 leeway 或容忍一次并发，否则正常用户会被误踢。
2. **前端单飞（single-flight）**：SPA 里多个并发请求同时发现 access token 过期，会并发打刷新接口——第二个请求带着旧 refresh token，直接触发重放检测，全族被踢。必须互斥：
   ```js
   let refreshing = null;
   function refreshToken() {
     if (!refreshing) {
       refreshing = fetch('/api/auth/refresh', { method: 'POST', credentials: 'include' })
         .finally(() => { refreshing = null; });
     }
     return refreshing;
   }
   ```

**存储配合**：refresh token 放 `HttpOnly; Secure; SameSite` 的 Cookie（最好限制 Path 到刷新端点），前端 JS 摸不到；access token 短期有效、放内存。这是 BFF 模式下的标准姿势。



**评分维度**：
- 风险（30%）：长期 token 泄露
- 轮换（40%）：每次刷新更换 token
- 重放检测（30%）：发现窃取并撤销

**常见错误**：

- refresh token 签发后长期不变——泄露一次等于永久失陷；轮换 + 重放检测才能把"一次泄露"变成"一次告警"。
- 前端多个请求并发触发刷新，没用单飞互斥，后到请求带着旧 refresh token 被判重放，正常用户整条 token family 被踢下线。
- 把 refresh token 存进 localStorage——XSS 可读，且被偷走的那份副本不参与轮换检测，机制完全失效。
- 检测到重放只撤销单个 token 而不吊销整个 token family——攻击者手里更新的那份还能继续用，检测形同虚设。


**口头回答版**：
> 刷新令牌轮换每次刷新时更换 refresh token，并检测重放，降低长期 token 泄露风险。

<a id="FB-05-SE-P-014"></a>
### FB-05-SE-P-014：CSP 的 script-src、style-src、img-src 等指令如何配置？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：CSP、script-src、style-src、安全头
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明各资源指令的作用和常见取值。

**参考答案**：

CSP 指令分两类：**fetch 指令**（控制资源加载，可回退到 `default-src`）和**文档/导航指令**（各自独立，**不**回退到 `default-src`）。

**核心 fetch 指令**：

- `script-src`：JS 来源。取值可为 `'self'`、具体源（`https://cdn.example.com`）、`'nonce-xxx'`、`'sha256-xxx'`、`'strict-dynamic'`。生产环境应禁用 `'unsafe-inline'` 和 `'unsafe-eval'`。`'strict-dynamic'` 表示"被可信脚本（带 nonce）加载的脚本自动可信"，是现代 SPA 的推荐姿势，可大幅简化白名单维护。
- `style-src`：样式来源。实践中常被迫保留 `'unsafe-inline'`（大量组件库写行内 style），可用 nonce 或接受其风险（CSS 注入危害远低于 JS）。
- `img-src`：图片来源，常需放行 `data:`（内联小图）和 `blob:`。
- `connect-src`：fetch/XHR/WebSocket/EventSource 目标，限死 API 域名，是防止数据外泄的关键一道。
- `font-src`、`media-src`、`worker-src`、`manifest-src` 按需配置。
- `object-src 'none'`：Flash 已死，但显式禁用可防 `<embed>`/`<object>` 的残余利用面。

**必须显式配置的导航/文档指令**（不回退到 default-src）：

- `base-uri 'self'`：否则攻击者注入 `<base href="https://evil.com">` 即可劫持页面所有相对路径资源的解析。
- `form-action 'self'`：限制表单可提交到哪，防伪造表单外发数据。
- `frame-ancestors`：防点击劫持（等价并优先于 X-Frame-Options）。
- `upgrade-insecure-requests`：把页面内 HTTP 子资源请求自动升级为 HTTPS。

**推荐基线**：

```http
Content-Security-Policy:
  default-src 'self';
  script-src 'self' 'strict-dynamic' 'nonce-{随机值}';
  object-src 'none';
  base-uri 'self';
  form-action 'self';
  frame-ancestors 'self';
  connect-src 'self' https://api.example.com;
  img-src 'self' data: blob:;
  style-src 'self' 'unsafe-inline';
  report-uri /csp-report
```

配套机制：nonce 每响应随机生成；用 Report-Only 预演；report-uri/report-to 收集违规并聚合分析。


**评分维度**：
- script-src（40%）：JS 来源与 nonce/hash
- style-src/img-src（30%）：样式与图片限制
- default-src/report（30%）：默认策略与报告

**常见错误**：

- 只盯 `script-src`，漏配 `base-uri`——攻击者注入 `<base href="https://evil.com">`，页面所有相对路径脚本解析到攻击者域名，CSP 瞬间破防。
- 以为 `default-src 'self'` 能兜住一切——`base-uri`、`form-action`、`frame-ancestors` 不属于 fetch 指令，不回退到 default-src，必须显式声明。
- 为接入各种 SDK 不断往 `script-src` 白名单塞 CDN 域名，其中不少域名宿主着 JSONP/回调接口，攻击者借用这些"可信域"的 JSONP 端点执行任意回调，绕过整个白名单。
- 生产环境上了严格策略却不配 `report-uri`/`report-to`，出问题时分不清是 CSP 误伤还是业务故障，也无法感知策略是否仍在生效。


**口头回答版**：
> CSP 通过 script-src、style-src、img-src 等指令限制资源来源，推荐禁用 unsafe-inline/eval 并使用 nonce 或哈希。

<a id="FB-05-SE-P-015"></a>
### FB-05-SE-P-015：如何防御 DOM Clobbering 攻击？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：DOM Clobbering、XSS、原型污染、安全
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 DOM Clobbering 原理及防御方法。

**参考答案**：

先对齐原理：浏览器会把带 `id`/`name` 的元素自动挂载为 `window`/`document` 的属性（`<img id=config>` 使 `window.config` 变成该元素），`<form name=a><input name=b>` 还能构造 `a.b` 两级链。DOM Clobbering 利用这个特性**覆盖脚本依赖的变量**，绕过安全检查——它本身不需要脚本标签，所以传统的 `<script>` 过滤防不住。

防御按优先级分五层：

1. **不读未声明的全局变量**：配置、开关一律用模块作用域的 `const`/`let`。顶层 `let config` 的词法声明会遮蔽 `window.config`，DOM 注入够不着；危险的是裸读 `config` 且依赖它"恰好是全局对象"的代码，以及显式读 `window.xxx` 的写法。
2. **类型与归属校验**：从全局/DOM 读到的值，用前先校验——注意 `typeof el === 'object'` 挡不住元素对象，应结合 `Object.hasOwn`、`instanceof`、或预先冻结的配置对象判断：
   ```js
   if (Object.hasOwn(window, 'config') && !(window.config instanceof Element)) {
     // 仍需谨慎：最好根本不从 window 读配置
   }
   ```
3. **清洗不可信 HTML 时处理 id/name**：DOMPurify 开启 `SANITIZE_NAMED_PROPS: true`（给 id/name 加前缀），或在白名单中直接剔除 `id`/`name` 属性。
   ```js
   DOMPurify.sanitize(dirty, { SANITIZE_NAMED_PROPS: true });
   ```
4. **收窄 HTML 注入面本身**：CSP + Trusted Types 减少攻击者注入任意 HTML 的机会，这是治本方向。
5. **运行时兜底**：关键配置对象 `Object.freeze`；安全敏感判断不要基于"属性存在与否"的隐式检查。


**评分维度**：
- 原理（40%）：id/name 覆盖全局属性
- 防御（40%）：局部变量、hasOwn、Trusted Types
- 过滤（20%）：不可信 HTML 清理

**常见错误**：

- 用 `typeof window.config === 'object'` 校验配置来源——注入的 `<img id=config>` 让 `window.config` 变成 HTMLImageElement，`typeof` 结果同样是 `'object'`，校验形同虚设。
- 清洗用户 HTML 时只过滤 `<script>` 和 on* 事件，不处理 `id`/`name` 属性——DOM Clobbering 恰恰不需要任何脚本标签。
- 以为 DOM Clobbering 只能覆盖一层属性——`<form name=a><input name=b>` 可构造 `a.b` 两级链，足以篡改 `config.apiUrl` 这类嵌套访问。
- 断言"我们没有用户提交 HTML 的场景"，忽视 Markdown 渲染、评论 @提及、头像 alt/title 文本等间接 HTML 注入面。


**口头回答版**：
> DOM Clobbering 通过 DOM 元素 id/name 覆盖全局属性，防御需避免全局安全配置、使用 hasOwn 和 Trusted Types。

<a id="FB-05-SE-P-016"></a>
### FB-05-SE-P-016：前端密钥管理有哪些原则和最佳实践？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：密钥管理、加密、前端安全、环境变量
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明哪些密钥不应放在前端，以及如何管理必要的客户端凭证。

**参考答案**：

**第一原则：浏览器是敌对环境。** 任何随前端产物下发的东西——源码、构建时注入的环境变量、混淆后的字符串——用户都能拿到。所以密钥管理的第一条是"哪些绝不能出现在前端"：

1. **绝不下发**：服务端私钥、数据库密码、支付/加解密主密钥、OAuth `client_secret`、云服务主账号 AccessKey。
2. **可以下发但必须"泄露也无所谓"**：可公开标识类 key（Firebase 的 `apiKey` 本质是项目标识符，安全靠服务端 Rules 而非保密）、被严格限制作用域的 publishable key（如 Stripe `pk_*` 只能创建 token，不能扣款）。

**必要客户端凭证的管理实践**：

1. **作用域最小化**：API key 限定可调用的接口集、来源域名（HTTP referrer 限制）、配额；地图类 key 务必锁域名。
2. **用短期凭证代替长期密钥**：前端调云存储等服务，走服务端签发的 STS 临时凭证或预签名 URL（presigned URL），有效期分钟级，权限收敛到单个对象/动作。
3. **敏感操作收进 BFF/服务端**：签名、加解密、第三方密钥调用全部后端代理，前端只拿结果。
4. **环境变量只放配置不放秘密**：`VITE_`/`REACT_APP_`/`NEXT_PUBLIC_` 前缀的变量全部进构建产物，明文可搜。
5. **密钥生命周期**：定期轮换；仓库与产物中做密钥扫描（gitleaks、truffleHog）防误提交；泄露后第一动作是吊销轮换，而不是删代码重新提交（git 历史仍可找回）。
6. **认清混淆的定位**：打包压缩、代码混淆只是提高阅读成本，不提供任何保密性，不能作为密钥保护措施。

一句话总结：前端可以持有"凭证"（受限、短期、可吊销），不应持有"秘密"（不可撤销的长期密钥）。



**评分维度**：
- 不在前端存放（40%）：私钥和敏感密钥
- 作用域限制（30%）：API key 仅允许特定接口和域名
- 轮换（30%）：定期更换与监控

**常见错误**：

- 把 `client_secret`、加解密私钥写进前端环境变量——构建产物里 `VITE_`/`REACT_APP_` 前缀变量全部明文可搜，等于公开发布。
- 认为 webpack 打包+混淆能"藏住"密钥——攻击者 beautify 后全局搜索 `key`/`secret`，几分钟就能翻出来。
- 前端直接使用云服务主账号 AccessKey 调 OSS 等接口——应改为服务端签发的 STS 临时凭证或预签名 URL，权限收敛到单对象单动作。
- 密钥泄露后只在最新代码里删掉重新提交——git 历史里仍可找回，正确顺序是：立即吊销轮换 → 再清理历史。


**口头回答版**：
> 前端不应存放服务端私钥，必要客户端凭证需限制作用域、按环境注入、定期轮换并配合服务端鉴权。

<a id="FB-05-SE-P-017"></a>
### FB-05-SE-P-017：Secure Cookie 与 SameSite=None 的兼容处理

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：Cookie、SameSite、Secure、跨站
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明现代浏览器对 SameSite=None 的要求及旧浏览器兼容问题。

**参考答案**：

**现代浏览器的要求**：自 Chrome 80（2020 年）起，未声明 SameSite 的 Cookie 按 `Lax` 处理；要声明 `SameSite=None`（即允许跨站携带）**必须同时带 `Secure`**，否则浏览器直接拒收该 Cookie，并在控制台给出警告。`Secure` 要求 Cookie 只能通过 HTTPS 传输（`localhost` 是例外，方便本地开发）。

**兼容性坑**：一批老客户端对 `SameSite=None` 处理异常——典型是 iOS 12 / macOS 10.14 的 Safari 和部分老版本 Android 浏览器，它们会把 `None` 误判为 `Strict`，导致跨站场景（OAuth 回调、第三方嵌入）Cookie 丢失，表现为"登录态神秘消失"。

**主流兼容方案（双 Cookie 模式）**：

```http
Set-Cookie: session=abc; Secure; SameSite=None; Path=/
Set-Cookie: session-legacy=abc; Secure; Path=/
```

- 同时下发两个 Cookie，现代浏览器用带 `SameSite=None` 的，异常客户端回落到不带 SameSite 声明的 `session-legacy`；服务端读取时按优先级取。
- 比 UA 嗅探更健壮：UA 字符串判定脆弱且维护成本高，双 Cookie 让浏览器自己"投票"。

**架构层面的更优解**：能不依赖跨站 Cookie 就不依赖——跨站嵌入场景改用 token-in-header（iframe 内通过 postMessage 安全协商）、把嵌入方与被嵌方收敛到同一站点（eTLD+1）下。

**面向未来**：第三方 Cookie 正在被全面淘汰（Chrome 的淘汰计划、Safari/Firefox 已默认阻止），`SameSite=None` 的跨站 Cookie 也在受限之列。需要跨站状态的长期方向是 **CHIPS**（分区 Cookie，`Partitioned` 属性）、Storage Access API、FedCM，新系统应按这个趋势设计。



**评分维度**：
- 现代要求（40%）：SameSite=None 必须 Secure
- 旧浏览器（30%）：解析为 Strict 的问题
- 兼容方案（30%）：UA 检测与降级

**常见错误**：

- 写了 `SameSite=None` 却没带 `Secure`——现代浏览器直接拒收该 Cookie，跨站登录态"神秘丢失"，排查半天才发现是属性组合不合法。
- 为省事给所有 Cookie 统一加 `SameSite=None; Secure`——把本该用 Lax/Strict 保护的会话 Cookie 主动暴露给 CSRF 攻击面。
- 对 iOS 12 / macOS 10.14 的 Safari 直接下发 `SameSite=None`——这批老客户端会把它误判为 `Strict`，跨站流程直接断裂，需要双 Cookie 降级方案。
- 新系统仍把跨站登录态押注在第三方 Cookie 上，无视第三方 Cookie 淘汰趋势与 CHIPS、Storage Access API 的演进方向。


**口头回答版**：
> SameSite=None 必须配合 Secure，旧浏览器可能解析异常，需按 User-Agent 做兼容降级。

<a id="FB-05-SE-P-018"></a>
### FB-05-SE-P-018：什么是 Trusted Types？如何缓解 DOM XSS？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：Trusted Types、DOM XSS、CSP、安全
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 Trusted Types API 的原理和使用方式。

**参考答案**：

**原理**：DOM XSS 的根源是危险 sink（`innerHTML`、`outerHTML`、`insertAdjacentHTML`、`document.write`、`eval`、`script.src` 等）接受**任意字符串**。Trusted Types 的思路是把"字符串 → DOM"的通道收窄成"**只有经策略对象加工过的可信类型才能进入 sink**"：

1. 通过 CSP 头 `require-trusted-types-for 'script'` 开启强制后，任何向 sink 赋原始字符串的代码直接抛 TypeError（违规可经 report-uri 上报）。
2. 开发者用 `trustedTypes.createPolicy` 定义策略，策略工厂产出 `TrustedHTML` / `TrustedScript` / `TrustedScriptURL` 三种对象，只有它们能进入对应 sink。
3. 策略函数是**全局唯一的消毒收口点**——所有动态 HTML 都必须经过你指定的清洗逻辑：

```js
const policy = trustedTypes.createPolicy('sanitize', {
  createHTML: (input) => DOMPurify.sanitize(input, { RETURN_TRUSTED_TYPE: true }),
});
el.innerHTML = policy.createHTML(userInput); // 通过
el.innerHTML = userInput;                    // TypeError
```

4. `trusted-types` 指令可限定允许的策略名（如 `trusted-types sanitize app`），防止攻击者自行注册宽松策略；`trusted-types` 配 `'none'` 则禁止任何策略。

**落地路径（关键）**：

1. 先以 `Content-Security-Policy-Report-Only: require-trusted-types-for 'script'` 收集违规，摸清存量 sink 分布。
2. 分批改造：优先封 `default` 策略兜底（迁移期允许，稳定后移除），逐步收敛到具名策略。
3. 框架配合：Angular 原生支持，lit 等库已适配；自研代码用 lint 规则禁止直写 sink。

**定位**：Trusted Types 把"成千上万的 sink 调用点审计"变成"少数策略函数审计"，是对 DOM XSS 的机制级缓解。但它**不是**唯一防线：Firefox/Safari 长期未实现，只能作渐进增强；且策略函数本身写烂（直接放行输入）等于自毁长城，仍需输出编码、CSP、输入处理配合使用。


**评分维度**：
- 策略（40%）：createHTML/createScriptURL
- CSP 强制（30%）：require-trusted-types-for
- DOM 注入点（30%）：innerHTML/eval/script.src

**常见错误**：

- 策略里的 `createHTML` 直接 `return input` 不做消毒——等于自己签发"可信"空头支票，比不用 Trusted Types 更危险（还绕过了审计视线）。
- 创建了 policy 却没在 CSP 里配置 `require-trusted-types-for 'script'`——强制开关没开，存量代码照旧直写 `innerHTML`，机制完全没生效。
- 上线第一天就 enforce——大量历史代码瞬间抛错，应先 Report-Only 收集违规、分批改造、用 default 策略过渡。
- 无视浏览器支持现状（Firefox/Safari 长期未实现）把它当唯一防线，而不是在输出编码 + CSP 之上的渐进增强。


**口头回答版**：
> Trusted Types 要求 DOM 注入只接受受信对象，配合 CSP 强制可显著缓解 DOM XSS。

<a id="FB-05-SE-P-019"></a>
### FB-05-SE-P-019：如何对富文本进行安全过滤？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：富文本、XSS、DOMPurify、过滤
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明富文本过滤的原则、工具和常见绕过。

**参考答案**：

富文本过滤的核心认知：**HTML 的解析规则极其复杂，任何基于正则/字符串替换的"过滤"都必然被绕过**，唯一可靠的路线是"解析为 DOM → 按白名单重建 → 序列化"，即使用经过安全审计的成熟库（首选 DOMPurify，它持续跟进绕过技术并有 bypass 赏金历史）。

**过滤原则**：

1. **白名单而非黑名单**：明确允许的标签（`b/i/p/ul/li/a/img`…）、属性（`href/src/alt`…）、URL 协议（仅 `http/https/mailto`），其余一律丢弃。`on*` 事件属性、`javascript:`/`data:`（图片外）、`<script>`/`<iframe>`/`<object>` 天然在默认拒绝集里。
2. **警惕 SVG/MathML 命名空间**：`<svg>` 和 `<math>` 内的元素解析规则不同，是 mXSS（突变型 XSS）的高发区——清洗后的字符串在另一个解析上下文（如再被 `innerHTML` 到 `<svg>` 内、或放进 `<title>`/textarea）重新解析时可能"变异"出危险节点。DOMPurify 默认处理命名空间，自定义过滤器几乎必翻车。
3. **CSS 也是攻击面**：放行 `style` 属性等于放行 `position: fixed` 全屏覆盖钓鱼、`url()` 外联探测。要么禁用行内 style，要么用 CSS 级白名单（DOMPurify 可配合，或改用 class 体系）。
4. **两道清洗，各司其职**：提交时服务端清洗后存"已消毒"的规范形态（服务端是最后防线）；渲染端不信任存储内容，输出前再过一道。存储与展示之间的任何环节被污染，单点清洗都会失守。
5. **链接加固**：`href` 校验协议白名单，渲染时补 `rel="noopener noreferrer"`；图片 `src` 限制协议与域名。
6. **兜底**：CSP 禁内联脚本 + `object-src 'none'`，即使清洗被绕过也能压住执行面；保持 DOMPurify 版本更新（历史上多次出现绕过修复）。

```js
const clean = DOMPurify.sanitize(dirty, {
  ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'a', 'p', 'ul', 'ol', 'li', 'br', 'img'],
  ALLOWED_ATTR: ['href', 'src', 'alt', 'title'],
  ALLOWED_URI_REGEXP: /^(?:https?|mailto):/i,
});
```



**评分维度**：
- 白名单（40%）：允许的标签和属性
- 成熟库（30%）：DOMPurify 等
- 绕过（30%）：实体编码、SVG script

**常见错误**：

- 用正则表达式过滤 `<script>` 和 `on*` 事件——畸形标签、实体编码、注释拆分、命名空间混淆（`<svg><style>` 变体）都能轻松绕过字符串级过滤。
- 只在前端提交时清洗一次，存储层和输出层不设防——攻击者绕过前端直接写库，所有读取端全部中招。
- 无条件放行 `style` 属性——`position:fixed` 全屏覆盖钓鱼层、`url()` 外联都是注入面，CSS 同样需要白名单。
- 把清洗结果复用到不同解析上下文（textarea、`<title>`、SVG/MathML 内）——同一段字符串换个上下文解析结果就变异，这正是 mXSS 的成因。


**口头回答版**：
> 富文本过滤应使用白名单和成熟库，过滤危险标签、属性和协议，注意 HTML 实体和 SVG 等绕过方式。

<a id="FB-05-SE-P-020"></a>
### FB-05-SE-P-020：npm 恶意包有哪些典型攻击手法与防御？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：供应链、npm、恶意包、安全
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 npm 供应链攻击常见手法及企业防御策略。

**参考答案**：

**典型攻击手法**：

1. **Typosquatting（抢注相似名）**：`cross-env` vs `crossenv`、`lodash` vs `lodas`，等开发者手滑。
2. **Dependency confusion（依赖混淆）**：在公共 registry 用内部包名发布更高版本号，构建机解析时优先拉取公共源的恶意包——内网包名泄露即开门。
3. **维护者账户接管**：钓鱼/弱密码/未开 2FA 导致高下载量包被夺（`event-stream`、`ua-parser-js`、`coa`/`rc` 事件均属此类）。
4. **Install 脚本投毒**：`preinstall`/`postinstall` 在**安装阶段**就以当前用户权限执行任意代码，直接窃取 `.npmrc` token、SSH 私钥、CI 环境变量并外发——这是 npm 生态最锋利的刀，甚至不需要你 import 这个包。
5. **Lockfile 注入**：在 PR 里把 lockfile 中依赖的 `resolved` URL 改成恶意 tarball，源码 diff 干干净净，隐蔽性极高。
6. **Starjacking**：新包把 repo 链接指向知名仓库，借 star 数伪装可信度。

**企业级防御策略**：

1. **私有 registry 代理 + 白名单**：所有安装走 Nexus/Verdaccio 代理，scope（如 `@corp/*`）显式绑定内源，杜绝依赖混淆；新包引入走审批。
2. **安装面收敛**：CI 使用 `npm ci`（严格按 lockfile，不做 semver 重解析）+ `--ignore-scripts`，原生模块用显式构建步骤替代隐式 install 脚本；CI 构建机最小权限、出站网络白名单。
3. **完整性保障**：lockfile 强制入库并保护其变更——PR 评审必须看 lockfile diff（重点看 `resolved` 与 `integrity` 字段）；npm 的 `integrity` 为 sha512，安装时校验。
4. **持续扫描与响应**：SCA（Snyk/Dependabot/Renovate）进 CI 卡点；`npm audit signatures` 验证包的 provenance（sigstore）签名；高危公告有 SLA。
5. **版本采用纪律**：新版本设冷却期（cooldown）再升级，让社区先踩雷；核心依赖关注维护者变更与 2FA 状态。



**评分维度**：
- 攻击手法（40%）：typosquatting、混淆、postinstall
- 扫描（30%）：SCA 与漏洞库
- 流程（30%）：私有仓库、锁定、审计

**常见错误**：

- CI 里用 `npm install` 而不是 `npm ci`——install 会按 semver 范围重新解析版本，lockfile 的完整性约束被绕过，构建结果不可复现。
- 对 `--ignore-scripts` 一无所知——恶意包的 postinstall 在安装阶段就把 CI 里的 npm token、云凭证外发，根本不需要业务代码 import 它。
- 内部包名（如 `@corp/utils`）未在公共 registry 占位、未把 scope 绑定到私有源——被 dependency confusion 抢注高版本号投毒。
- PR 评审只看源码 diff 不看 lockfile diff——攻击者把依赖的 `resolved` 地址换成恶意 tarball URL，隐蔽性极高且能过肉眼评审。


**口头回答版**：
> npm 恶意包常用手法包括拼写混淆、依赖混淆和 postinstall 脚本，防御需私有仓库、锁定、SCA 扫描和审计。

<a id="FB-05-SE-P-021"></a>
### FB-05-SE-P-021：如何安全地实现前端端到端加密（E2EE）？

**题型**：安全题
**难度**：🔴 深入
**岗位层级**：高级 / 专家
**面试知识域**：05 Web 安全
**标签**：E2EE、加密、WebCrypto、密钥管理
**出现频率**：低频
**预计回答时长**：8-12 分钟

**题目描述**：
请说明前端 E2EE 的密钥生成、分发、存储和加密流程。

**参考答案**：

E2EE 的目标是：**服务器只转运密文，任何中间方（含服务端运维者）都读不到内容**。前端落地的完整链路：

1. **密钥生成**：用 WebCrypto API 在每台设备生成身份密钥对（ECDH P-256 或 X25519 曲线），私钥标记为 `extractable: false`——CryptoKey 句柄可存 IndexedDB 长期使用，但**原始密钥材料无法被 JS 导出**。
   ```js
   const keyPair = await crypto.subtle.generateKey(
     { name: 'ECDH', namedCurve: 'P-256' },
     false,                    // 私钥不可导出
     ['deriveKey']
   );
   await idbPut('identityKey', keyPair); // 句柄可存 IndexedDB
   ```
2. **密钥分发**：公钥（含一次性 prekey）上传到服务器目录，服务器只是不可信中转。多设备/换机用口令派生密钥（PBKDF2/Argon2）包裹私钥做加密备份。
3. **会话建立**：双方通过 ECDH 协商出会话密钥；成熟方案（Signal 协议的 X3DH + Double Ratchet）提供前向保密（历史消息不因私钥泄露而解密）与后泄露自愈。
4. **消息加密**：每条消息用随机 IV 的 AES-GCM（AEAD 认证加密），篡改密文会直接解密失败。
5. **真实性校验**：面对面扫码/安全码比对双方身份公钥指纹，防止服务器偷偷替换公钥做中间人。

**前端 E2EE 特有的现实约束**：

- **XSS 面前没有银弹**：`extractable: false` 防的是"密钥被导出偷走"，防不了"XSS 把 CryptoKey 当加密预言机调用、或直接读解密后的明文 DOM"。E2EE 不能替代 XSS 防御。
- **Web 分发信任问题**：与安装版 App 不同，Web 端每次加载的 JS 都由服务器下发，恶意服务器可以给特定用户投毒版前端——目前主要靠代码完整性审计、密钥透明（Key Transparency）等机制缓解，这是 Web E2EE 最难的开放问题。
- 密钥轮换与设备注销要有明确协议，否则前向保密只是纸面特性。



**评分维度**：
- 密钥生成（30%）：WebCrypto 与随机源
- 密钥分发（30%）：公钥可信交换
- 存储安全（20%）：私钥本地保护
- 算法（20%）：认证加密与密钥轮换

**常见错误**：

- 私钥导出成字符串/JWK 存 localStorage——XSS 一把全拿走；应使用 WebCrypto 的 non-extractable CryptoKey 存 IndexedDB。
- 用 AES-CBC/ECB 或自行拼装加密流程——无认证的加密容忍密文篡改，必须用 AES-GCM 这类 AEAD，且每条消息使用随机 IV。
- 把私钥"加密托管"在服务器却不用口令派生密钥包裹，或跳过公钥真实性校验（安全码/扫码比对）——前者服务器同时握着密文与密钥等于明文上交，后者服务器悄悄替换接收方公钥即完成中间人。
- 认为 non-extractable 私钥就免疫 XSS——密钥导不出但仍可被当"加密预言机"调用，解密后的明文在 DOM 里照样可读。


**口头回答版**：
> 前端 E2EE 需用 WebCrypto 生成密钥对，私钥本地安全存储，公钥可信交换，使用认证加密并定期轮换密钥。
---

## 架构题（16 道）{#architect}

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

<a id="FB-05-SD-R-001"></a>
### FB-05-SD-R-001：如何为大型企业级前端应用设计一套完整的安全体系？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、31 安全架构
**标签**：安全体系、纵深防御、SDL、DevSecOps、安全治理
**出现频率**：高频
**预计回答时长**：15-25 分钟

**题目描述**：
假设你是前端架构师，负责一个包含多个 SPA、微前端、BFF、CDN 的大型企业应用。请设计一套完整的前端安全体系，覆盖开发、构建、部署、运行全生命周期。

**参考答案**：

**一、安全治理层**

1. 建立前端安全规范：输入输出编码、密钥管理、第三方依赖审批。
2. 设立安全负责人和应急响应流程。
3. 定期安全培训与攻防演练。

**二、开发阶段**

1. 安全编码规范：
   - 禁用 `innerHTML`/`document.write`/`eval`。
   - 统一使用公司封装的安全工具函数。
   - 敏感操作必须二次确认。

2. Code Review 清单：
   - 新依赖是否必要、是否有 CVE。
   - 是否引入新的第三方脚本/CDN。
   - 是否处理不可信输入。

3. 静态安全扫描：
   - Semgrep、ESLint 安全规则、npm audit。

**三、构建阶段**

1. 依赖锁定与完整性校验。
2. SBOM 生成与归档。
3. 构建环境隔离与最小权限。
4. 产物哈希与签名。

**四、部署与运行时**

1. 安全响应头标准化：
   - `Content-Security-Policy`
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options` / `frame-ancestors`
   - `Strict-Transport-Security`
   - `Referrer-Policy`

2. WAF 与 RASP：
   - 网关层 WAF 拦截常见攻击。
   - 运行时应用自我保护（RASP）检测异常行为。

3. 微前端隔离：
   - 使用 iframe 或 Web Component 沙箱。
   - 子应用间通信通过受控 postMessage。

**五、监控与响应**

1. CSP 违规上报、前端错误监控。
2. 安全事件自动化告警。
3. 漏洞响应 SLA 与回滚机制。

**评分维度**：
- 生命周期覆盖（30%）：开发、构建、部署、运行
- 技术措施完整性（30%）：规范、扫描、响应头、隔离
- 治理与流程（25%）：SDL、培训、应急响应
- 可落地性（15%）：是否结合企业现状

**常见错误**：
- 只关注运行时防御，忽略开发和构建阶段
- 堆砌安全工具但缺乏流程
- 忽略微前端等复杂架构的特殊风险

**延伸追问**：
- 如何平衡安全策略与开发效率？
- 微前端架构下，主子应用之间的安全边界如何划分？

**相关题目**：
- [FB-05-SD-R-003 设计 CSP 部署策略](#FB-05-SD-R-003)
- [FB-05-SE-R-002 供应链安全治理](#FB-05-SE-R-002)

**参考资源**：
- [OWASP - Software Assurance Maturity Model (SAMM)](https://owasp.org/www-project-samm/)

**口头回答版**：
> 建立前端安全规范：输入输出编码、密钥管理、第三方依赖审批。 设立安全负责人和应急响应流程。 定期安全培训与攻防演练。 - 禁用 innerHTML/document.write/eval。

---

<a id="FB-05-SD-R-002"></a>
### FB-05-SD-R-002：如何设计一个企业级 SSO/OIDC 认证架构？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、31 安全架构
**标签**：SSO、OIDC、OAuth 2.0、ID Token、Session、BFF
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个企业级单点登录（SSO）架构，基于 OIDC/OAuth 2.0，说明前端、BFF、IDP、业务服务之间的交互，以及 Token 管理和安全细节。

**参考答案**：

**架构组成**：

1. **User Agent**：浏览器/移动端。
2. **IDP（Identity Provider）**：OIDC Provider，负责身份认证和颁发 Token。
3. **BFF / Gateway**：前端的后端服务，持有 client_secret，负责与 IDP 交互。
4. **业务服务**：受保护资源，接收并校验 Access Token。

**登录流程**：

1. 用户访问前端，发现未登录，重定向到 BFF。
2. BFF 生成 `state` 和 `nonce`，引导用户到 IDP 授权端点。
3. 用户在 IDP 完成认证，IDP 重定向回 BFF 回调地址并携带 `code`。
4. BFF 校验 `state`，用 `code` + `client_secret` 换 ID Token、Access Token、Refresh Token。
5. BFF 将 Refresh Token 写入 `HttpOnly; Secure; SameSite=Lax` Cookie。
6. BFF 建立会话（session）或将短期 Access Token 返回前端内存。
7. 前端后续请求携带 session cookie 或 Access Token。

**安全细节**：

- **PKCE**：公共客户端必须启用。
- **nonce**：防止重放攻击，校验 ID Token 中的 `nonce`。
- **ID Token 校验**：校验签名、issuer、audience、expiry、nonce。
- **Refresh Token Rotation**：每次刷新后颁发新 Refresh Token，旧 Token 失效。
- **登出**：调用 IDP 结束会话端点，清除 Cookie 和会话。
- **跨域 Cookie**：`SameSite=None; Secure` 仅用于跨站嵌入场景。

**前端职责**：

- 不直接处理 client_secret。
- 不长期保存敏感 Token。
- 监听登录状态，安全存储非敏感用户信息。
- 配合 BFF 完成静默刷新。

**评分维度**：
- 架构清晰度（25%）：各角色职责
- OIDC 流程（25%）：code、ID Token、nonce、state
- Token 管理（25%）：Access/Refresh、HttpOnly、轮换
- 安全细节（25%）：签名校验、登出、会话管理

**常见错误**：
- 让前端直接持有长期 Refresh Token
- 不校验 ID Token 签名
- 忽略 nonce 和 state
- 单点登出设计不完善

**延伸追问**：
- 如何在多个子域之间实现 SSO？
- 如果 IDP 不可用，如何优雅降级？

**相关题目**：
- [FB-05-SE-A-008 OAuth 2.0 授权码模式](#FB-05-SE-A-008)
- [FB-05-SC-P-001 SPA 中 OAuth 2.0 + PKCE](#FB-05-SC-P-001)

**参考资源**：
- [OIDC Core 1.0](https://openid.net/specs/openid-connect-core-1_0.html)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SC-R-001"></a>
### FB-05-SC-R-001：如何设计"零信任"视角下的前端安全架构？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、31 安全架构
**标签**：零信任、最小权限、持续验证、设备指纹、前端可信
**出现频率**：低频
**预计回答时长**：15-25 分钟

**题目描述**：
请结合"零信任"（Never Trust, Always Verify）理念，设计一套前端安全架构，说明如何在不可信网络和设备上保护应用和数据。

**参考答案**：

**零信任核心原则**：

1. 从不信任任何请求，默认拒绝。
2. 最小权限原则。
3. 持续验证和动态授权。
4. 假设边界已被突破，做内部隔离。

**前端零信任设计**：

1. **身份认证层**：
   - 强身份验证：MFA、FIDO2/WebAuthn、生物识别。
   - 短会话 + 持续重认证：敏感操作重新验证身份。

2. **设备信任层**：
   - 设备指纹采集与绑定。
   - 异常设备检测和风险评分。
   - 不可信设备限制访问敏感功能。

3. **网络层**：
   - 全站 HTTPS + HSTS preload。
   - mTLS 或客户端证书用于高敏感场景。
   - 不信任任何代理和中转。

4. **应用层**：
   - 前端代码混淆与完整性校验（SRI、签名）。
   - 敏感逻辑不依赖前端校验，所有关键操作服务端仲裁。
   - 关键数据加密传输和存储。

5. **数据层**：
   - 字段级加密。
   - 最小数据暴露：前端只获取必要字段。
   - 水印、防截屏、剪贴板控制。

6. **监控与响应**：
   - 前端行为分析：异常点击、自动化工具检测。
   - 实时风控拦截和会话冻结。

**评分维度**：
- 零信任理念理解（25%）：持续验证、最小权限
- 多层设计（35%）：身份、设备、网络、应用、数据
- 前端特殊性（20%）：代码不可信、前端可被绕过
- 可落地性（20%）：分阶段实施建议

**常见错误**：
- 把零信任简单理解为"多因子认证"
- 认为前端可以实现零信任（零信任是端到端体系）
- 忽略用户体验与安全的平衡

**延伸追问**：
- 前端如何辅助做设备指纹？有哪些限制？
- 在零信任架构中，前端是否还需要做输入校验？为什么？

**相关题目**：
- [FB-05-SD-R-001 企业级前端安全体系](#FB-05-SD-R-001)
- [FB-05-SE-R-003 前端加密与密钥管理](#FB-05-SE-R-003)

**参考资源**：
- [NIST - Zero Trust Architecture](https://csrc.nist.gov/publications/detail/sp/800-207/final)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SE-R-001"></a>
### FB-05-SE-R-001：如何在团队中落地安全 SDL（安全开发生命周期）？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、13 代码质量与测试、31 安全架构
**标签**：SDL、DevSecOps、安全左移、安全测试、安全培训
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
作为前端架构师，你如何在团队中推动安全 SDL 落地？请说明关键阶段、工具选择和度量指标。

**参考答案**：

**SDL 关键阶段**：

1. **需求阶段**：
   - 识别安全需求（数据分级、合规要求）。
   - 威胁建模（STRIDE）：识别 XSS、CSRF、越权等风险。

2. **设计阶段**：
   - 安全架构评审。
   - 制定认证、授权、加密、审计方案。

3. **开发阶段**：
   - 安全编码规范与培训。
   - IDE 插件实时提示（如 SonarLint、Snyk）。
   - Code Review 安全检查单。

4. **测试阶段**：
   - SAST（静态应用安全测试）：Semgrep、CodeQL。
   - DAST（动态应用安全测试）：OWASP ZAP、Burp Suite。
   - 依赖安全扫描：npm audit、Snyk、Dependabot。
   - 渗透测试与漏洞赏金。

5. **部署与运维**：
   - 安全响应头基线。
   - 生产监控与告警。
   - 漏洞响应与补丁管理。

**工具选择示例**：

- 静态扫描：Semgrep、ESLint security、SonarQube。
- 依赖扫描：Snyk、Socket.dev、npm audit。
- 动态扫描：OWASP ZAP、Burp Suite。
- 密钥扫描：GitLeaks、truffleHog。

**度量指标**：

- 高危漏洞平均修复时间（MTTR）。
- 每千行代码漏洞数。
- 安全扫描覆盖率。
- 安全培训参与率和考试通过率。

**评分维度**：
- SDL 阶段覆盖（30%）：需求、设计、开发、测试、运维
- 工具与实践（30%）：SAST/DAST/依赖扫描/Code Review
- 团队推动能力（25%）：培训、度量、激励机制
- 可落地性（15%）：从小处着手，逐步完善

**常见错误**：
- 一上来就引入大量工具导致团队抵触
- 只重视测试阶段，忽略需求和设计
- 没有度量指标，无法证明价值

**延伸追问**：
- 如何处理安全扫描中的误报？
- 业务压力大时，如何平衡安全与交付速度？

**相关题目**：
- [FB-05-SD-R-001 企业级前端安全体系](#FB-05-SD-R-001)
- [FB-05-SE-R-002 供应链安全治理](#FB-05-SE-R-002)

**参考资源**：
- [Microsoft SDL](https://www.microsoft.com/en-us/securityengineering/sdl)

**口头回答版**：
> - 识别安全需求（数据分级、合规要求）。 - 威胁建模（STRIDE）：识别 XSS、CSRF、越权等风险。 - 制定认证、授权、加密、审计方案。 - 安全编码规范与培训。

---

<a id="FB-05-SE-R-002"></a>
### FB-05-SE-R-002：如何治理前端供应链安全风险？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、23 包管理与供应链安全
**标签**：供应链、npm、SBOM、SRI、依赖治理、CVE
**出现频率**：高频
**预计回答时长**：10-15 分钟

**题目描述**：
请描述一套前端供应链安全治理方案，覆盖依赖选型、引入、构建、运行和应急响应全流程。

**参考答案**：

**一、依赖选型**

1. 优先使用官方/大厂维护的包。
2. 检查包的健康度：下载量、维护频率、issue 响应、最近更新时间。
3. 避免使用功能重叠的多个包。

**二、引入审批**

1. 新依赖需经过安全评审，说明用途和替代方案。
2. 检查依赖树大小和 transitive dependencies 数量。
3. 使用工具（如 Socket.dev）分析包行为。

**三、版本锁定与完整性**

1. 强制使用 lockfile（package-lock/yarn.lock/pnpm-lock）。
2. CI 校验 lockfile 与 registry 的 checksum。
3. 禁止 `--legacy-peer-deps` 等可能改变依赖树的参数未经审批。

**四、构建与发布**

1. 构建环境隔离、最小权限。
2. 生成并归档 SBOM。
3. 产物签名，部署时校验哈希。

**五、运行时防护**

1. CDN 资源使用 SRI。
2. CSP 限制脚本来源。
3. 监控第三方脚本行为（如埋点、客服插件）。

**六、应急响应**

1. 建立依赖漏洞响应流程。
2. 订阅 npm security advisories、Snyk 告警。
3. 高危漏洞 24 小时内评估影响，72 小时内修复或缓解。

**评分维度**：
- 全流程覆盖（35%）：选型、引入、构建、运行、应急
- 技术手段（30%）：lockfile、SBOM、SRI、CSP
- 治理机制（25%）：审批、评审、响应 SLA
- 风险意识（10%）：transitive dependencies、typosquatting

**常见错误**：
- 只扫描 direct dependencies
- 没有版本锁定机制
- 忽略第三方 CDN 和脚本
- 应急响应流程缺失

**延伸追问**：
- 如果某个核心依赖停止维护但出现漏洞，你该怎么办？
- 如何评估一个 npm 包是否可信？

**相关题目**：
- [FB-05-SE-P-007 供应链攻击](#FB-05-SE-P-007)
- [FB-05-SC-R-002 第三方脚本与 iframe 安全](#FB-05-SC-R-002)

**参考资源**：
- [OWASP - Dependency Check](https://owasp.org/www-project-dependency-check/)

**口头回答版**：
> 优先使用官方/大厂维护的包。 检查包的健康度：下载量、维护频率、issue 响应、最近更新时间。 避免使用功能重叠的多个包。 新依赖需经过安全评审，说明用途和替代方案。

---

<a id="FB-05-SD-R-003"></a>
### FB-05-SD-R-003：如何为大型站点设计和分阶段部署 CSP？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、31 安全架构
**标签**：CSP、部署策略、Report-Only、分阶段、安全头
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
大型站点历史悠久，包含大量内联脚本、第三方资源和遗留页面。请设计一套 CSP 分阶段部署方案，既能提升安全性，又不影响业务。

**参考答案**：

**一、现状摸底**

1. 梳理所有页面、子应用、第三方脚本和 CDN。
2. 使用爬虫 + CSP Report-Only 收集一段时间的违规报告。
3. 识别高频违规来源和 blocker。

**二、基线策略制定**

1. 从最宽松但仍有价值的策略开始：
   - `default-src *`（先不禁资源，只收集报告）
   - 逐步收紧为 `default-src 'self'`
2. 优先启用非破坏性指令：
   - `frame-ancestors 'self'`
   - `base-uri 'self'`
   - `form-action 'self'`
   - `upgrade-insecure-requests`

**三、处理内联脚本**

1. 统计所有内联脚本，制定外联计划。
2. 对短期无法外联的，使用 nonce 或 hash。
3. 禁止新增内联脚本（通过 CI 检测）。

**四、分阶段上线**

1. **第 1 阶段**：Report-Only 全量，持续 2-4 周。
2. **第 2 阶段**：对低流量页面启用 enforce。
3. **第 3 阶段**：核心业务页面启用，保留 Report-Only 监控。
4. **第 4 阶段**：收紧策略，移除 `unsafe-inline`/`unsafe-eval`。

**五、监控与回滚**

1. 建立 CSP 违规上报通道。
2. 设置告警阈值，如某页面违规突增则自动回滚。
3. 保留历史策略版本，支持快速切换。

**评分维度**：
- 现状分析（20%）：梳理资源、收集报告
- 分阶段策略（30%）：Report-Only → 低流量 → 核心 → 收紧
- 内联脚本处理（25%）：外联、nonce/hash
- 风险控制（25%）：监控、告警、回滚

**常见错误**：
- 一开始就全量 enforce 严格策略
- 忽略旧系统和第三方嵌入
- 没有监控和回滚机制
- 只关注 script-src，忽略其他指令

**延伸追问**：
- 如果某个第三方 SDK 强制要求 `unsafe-eval`，你如何决策？
- CSP 违规报告量很大时，如何有效分析？

**相关题目**：
- [FB-05-SE-A-003 生产环境 CSP 配置](#FB-05-SE-A-003)
- [FB-05-CO-B-006 什么是 CSP](#FB-05-CO-B-006)

**参考资源**：
- [Google - CSP Adoption](https://csp.withgoogle.com/)

**口头回答版**：
> 梳理所有页面、子应用、第三方脚本和 CDN。 使用爬虫 + CSP Report-Only 收集一段时间的违规报告。 识别高频违规来源和 blocker。 从最宽松但仍有价值的策略开始：

---

<a id="FB-05-SC-R-002"></a>
### FB-05-SC-R-002：如何安全地集成第三方脚本、iframe 和广告？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、31 安全架构
**标签**：第三方脚本、iframe、广告、沙箱、SRI、CSP
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
业务需要集成第三方客服脚本、广告、支付 iframe 和数据分析工具。请设计一套安全集成方案，防止第三方代码危害主站安全。

**参考答案**：

**一、第三方脚本**

1. **按需加载**：仅在必要页面加载，延迟加载非关键脚本。
2. **SRI 校验**：对可信 CDN 脚本启用 Subresource Integrity。
3. **CSP 限制**：`script-src` 明确列出允许来源，禁止内联。
4. **沙箱执行**：
   - 将第三方脚本放入 iframe 沙箱执行。
   - 使用 Web Worker 隔离计算密集型第三方库。
5. **权限最小化**：
   - 使用 `fetch` 代理转发请求，隐藏真实 Cookie。
   - 不授予第三方 `document.cookie` 访问权限。

**二、iframe 集成**

1. 使用 `sandbox` 属性限制权限：
   ```html
   <iframe sandbox="allow-scripts allow-same-origin" src="..."></iframe>
   ```
2. 通过 `allow` 属性限制摄像头、麦克风、定位等。
3. 跨域 iframe 通信使用受控 postMessage。

**三、广告**

1. 广告代码放在独立子域或沙箱 iframe。
2. 不共享主站 Cookie。
3. 使用广告安全封装库，限制 DOM 访问。

**四、监控与治理**

1. 建立第三方脚本白名单和版本管理。
2. 监控第三方脚本的网络请求和 DOM 操作。
3. 定期审计第三方服务条款和安全实践。

**评分维度**：
- 脚本隔离方案（30%）：SRI、沙箱、CSP
- iframe 安全（25%）：sandbox、allow、postMessage
- 数据隔离（25%）：Cookie、权限、代理
- 治理机制（20%）：白名单、审计、监控

**常见错误**：
- 直接把第三方脚本放到主域执行
- iframe 不设置 sandbox
- 与第三方共享会话 Cookie
- 不监控第三方行为

**延伸追问**：
- 如果第三方脚本必须访问 DOM，如何最小化权限？
- 第三方 iframe 中的支付页面如何防止点击劫持？

**相关题目**：
- [FB-05-SE-B-004 点击劫持](#FB-05-SE-B-004)
- [FB-05-SE-A-006 postMessage 安全](#FB-05-SE-A-006)
- [FB-05-SE-R-002 供应链安全治理](#FB-05-SE-R-002)

**参考资源**：
- [OWASP - Third Party Javascript Management](https://owasp.org/www-project-web-security-testing-guide/latest/4-Web_Application_Security_Testing/11-Client-side_Testing/03-Testing_for_HTML_Injection)

**口头回答版**：
> 按需加载：仅在必要页面加载，延迟加载非关键脚本。 SRI 校验：对可信 CDN 脚本启用 Subresource Integrity。 CSP 限制：script-src 明确列出允许来源，禁止内联。 - 将第三方脚本放入 iframe 沙箱执行。

---

<a id="FB-05-SE-R-003"></a>
### FB-05-SE-R-003：前端加密与密钥管理有哪些原则和最佳实践？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、31 安全架构
**标签**：前端加密、密钥管理、Web Crypto、HTTPS、零信任
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请说明前端加密的适用场景、局限性，以及密钥管理的原则和最佳实践。

**参考答案**：

**前端加密的适用场景**：

1. **端到端加密**（E2EE）：如即时通讯，密钥由用户持有。
2. **数据在传输前的额外保护**：如敏感字段二次加密。
3. **合规要求**：某些场景需要在客户端进行加密签名。
4. **离线数据保护**：本地存储的敏感数据加密。

**前端加密的局限性**：

1. **密钥难以隐藏**：前端代码和运行时均可被调试，硬编码密钥等于公开。
2. **可被绕过**：攻击者可修改前端代码或直接用后端接口。
3. **依赖运行环境**：浏览器插件、恶意软件可读取内存中的密钥。
4. **不能替代 HTTPS**：传输层安全是基础。

**密钥管理原则**：

1. **最小化密钥暴露**：
   - 密钥应从服务端动态获取，短期有效。
   - 使用硬件安全模块（HSM）或 KMS 托管密钥。

2. **分层密钥体系**：
   - 数据加密密钥（DEK）+ 密钥加密密钥（KEK）。
   - DEK 可缓存，KEK 严格受控。

3. **使用 Web Crypto API**：
   - 避免自己实现加密算法。
   - 使用标准算法：AES-GCM、RSA-OAEP、ECDH。

4. **密钥生命周期管理**：
   - 生成、分发、使用、轮换、销毁全周期可控。
   - 支持密钥版本化和向后兼容。

5. **零信任存储**：
   - 不在 localStorage 长期保存密钥。
   - 内存中短期使用，页面卸载后清除。

```js
// 使用 Web Crypto 生成密钥
const key = await crypto.subtle.generateKey(
  { name: 'AES-GCM', length: 256 },
  true,
  ['encrypt', 'decrypt']
);
```

**评分维度**：
- 适用场景与局限（30%）：E2EE、不能替代 HTTPS、密钥隐藏难
- 密钥管理原则（35%）：最小暴露、分层、Web Crypto、生命周期
- 实践落地（25%）：动态获取、短期有效、内存使用
- 风险意识（10%）：不硬编码、不自行实现算法

**常见错误**：
- 在前端硬编码 AES 密钥
- 自己实现加密算法或模式
- 认为前端加密能防所有中间人攻击
- 把密钥存在 localStorage

**延伸追问**：
- 如果业务必须在前端解密数据，密钥从哪里来最安全？
- Web Crypto API 和 CryptoJS 有什么区别？为什么推荐前者？

**相关题目**：
- [FB-05-CO-B-004 HTTPS 为什么更安全](#FB-05-CO-B-004)
- [FB-05-SC-R-001 零信任前端架构](#FB-05-SC-R-001)

**参考资源**：
- [MDN - Web Crypto API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Crypto_API)
- [OWASP - Cryptographic Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html)

**口头回答版**：
> 可以结合自己的项目经验，分点说明核心概念、关键流程和注意事项。

---

<a id="FB-05-SD-R-004"></a>
### FB-05-SD-R-004：如何从前端视角设计一个安全的 API Gateway？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、31 安全架构、19 Node.js / BFF
**标签**：API 网关、鉴权、限流、WAF、CORS、审计
**出现频率**：中频
**预计回答时长**：15-25 分钟

**题目描述**：
请设计一个面向前端应用的 API Gateway，重点说明鉴权、防刷、防篡改、CORS、日志审计等安全机制。

**参考答案**：

**一、接入层安全**

1. **TLS 终止**：
   - 全站 HTTPS，支持 TLS 1.2+，禁用弱算法。
   - HSTS preload。

2. **DDoS / 流量清洗**：
   - 接入 CDN/WAF，限制单 IP 请求频率。
   - 人机验证（CAPTCHA）应对异常流量。

**二、认证与授权**

1. **统一鉴权**：
   - 校验 Access Token / Session Cookie。
   - Token 黑名单和过期校验。
2. **权限控制**：
   - 基于 RBAC/ABAC 校验接口权限。
   - 敏感接口需要二次认证。

**三、请求安全**

1. **CORS 白名单**：严格 Origin 校验。
2. **请求签名**：
   - 对关键接口要求请求签名（HMAC-SHA256），防篡改和重放。
3. **参数校验**：
   - 类型、长度、格式白名单校验。
4. **防重放**：
   - nonce + timestamp，限制请求时间窗口。

**四、响应安全**

1. 脱敏：不返回前端不需要的敏感字段。
2. 安全响应头：CSP、X-Content-Type-Options 等。
3. 错误信息隐藏内部细节。

**五、限流与熔断**

1. 按用户/IP/接口限流。
2. 异常流量自动熔断和告警。

**六、日志与审计**

1. 记录请求来源、用户、接口、结果。
2. 敏感操作留痕，支持溯源。
3. 与安全 SIEM 对接。

**评分维度**：
- 架构完整性（30%）：接入、鉴权、请求、响应、限流、审计
- 安全机制深度（30%）：签名、防重放、脱敏、CORS
- 前端配合点（20%）：Token 携带、签名生成、错误处理
- 可运维性（20%）：监控、告警、熔断

**常见错误**：
- 把 Gateway 只当反向代理用
- 鉴权逻辑散落在各业务服务
- 不校验请求来源和参数
- 错误信息泄露堆栈或 SQL

**延伸追问**：
- 前端如何安全地生成请求签名？密钥放在哪里？
- Gateway 层做权限控制和业务服务做权限控制，怎么分工？

**相关题目**：
- [FB-05-SE-A-005 CORS 配置错误](#FB-05-SE-A-005)
- [FB-05-SE-A-004 JWT 安全存储](#FB-05-SE-A-004)

**参考资源**：
- [OWASP - API Security Top 10](https://owasp.org/www-project-api-security/)

**口头回答版**：
> - 全站 HTTPS，支持 TLS 1.2+，禁用弱算法。 - HSTS preload。 DDoS / 流量清洗： - 接入 CDN/WAF，限制单 IP 请求频率。

---

<a id="FB-05-SE-R-004"></a>
### FB-05-SE-R-004：前端隐私合规（GDPR/个保法）需要关注哪些技术点？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：05 Web 安全、37 业务
**标签**：隐私合规、GDPR、个保法、Cookie 同意、数据最小化、审计
**出现频率**：中频
**预计回答时长**：10-15 分钟

**题目描述**：
请结合 GDPR、《个人信息保护法》等法规，说明前端在数据收集、存储、传输、共享等环节应注意的合规技术点。

**参考答案**：

**一、数据收集**

1. **最小化原则**：
   - 只收集业务必需的数据。
   - 表单字段按需展示，不预收集敏感信息。

2. **用户同意（Consent）**：
   - 提供清晰的 Cookie/数据收集同意弹窗。
   - 区分必要 Cookie 和非必要 Cookie（分析、营销）。
   - 同意记录可审计、可撤回。

3. **未成年人保护**：
   - 对未成年人收集数据需监护人同意。

**二、数据存储**

1. **敏感数据前端不落地**：
   - 身份证、银行卡等不存 localStorage。
2. **加密存储**：
   - 必要本地数据使用 Web Crypto 加密。
3. **数据保留期限**：
   - 过期自动清理。

**三、数据传输**

1. 全站 HTTPS。
2. 敏感字段额外加密或脱敏传输。
3. 避免在 URL 中传递 PII（个人身份信息）。

**四、数据共享与第三方**

1. 第三方脚本（埋点、广告）需经用户同意。
2. 与第三方共享数据需明确告知用户。
3. 对第三方 SDK 做数据访问限制和审计。

**五、用户权利支持**

1. **访问权**：用户可查看收集的数据。
2. **更正权**：支持修改个人信息。
3. **删除权（被遗忘权）**：支持删除账户和数据。
4. **可携带权**：支持导出数据。

**六、审计与响应**

1. 记录数据处理日志。
2. 数据泄露事件 72 小时内通知监管机构和用户。
3. 定期隐私影响评估（PIA/DPIA）。

**评分维度**：
- 法规理解（20%）：GDPR、个保法核心原则
- 技术措施（40%）：同意管理、最小化、加密、脱敏
- 用户权利（20%）：访问、更正、删除、导出
- 审计响应（20%）：日志、泄露响应、DPIA

**常见错误**：
- 认为隐私合规只是法务或产品的事
- 默认勾选所有同意选项
- 把用户数据无差别传给第三方 SDK
- 用户删除账户后数据仍残留

**延伸追问**：
- 如何设计一个可审计的 Cookie 同意管理系统？
- 如果第三方 SDK 偷偷收集数据，前端如何发现和限制？

**相关题目**：
- [FB-05-SC-R-002 第三方脚本安全集成](#FB-05-SC-R-002)
- [FB-05-SE-B-001 localStorage 安全风险](#FB-05-SE-B-001)

**参考资源**：
- [OWASP - Privacy Risks](https://owasp.org/www-project-top-10-privacy-risks/)
- [MDN - Cookie 同意最佳实践](https://developer.mozilla.org/en-US/docs/Web/HTTP/Cookies)

**口头回答版**：
> - 只收集业务必需的数据。 - 表单字段按需展示，不预收集敏感信息。 用户同意（Consent）： - 提供清晰的 Cookie/数据收集同意弹窗。

---
<a id="FB-05-SE-P-011"></a>
### FB-05-SE-P-011：什么是供应链安全？前端项目如何做好依赖安全？

**题型**：安全题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：05 Web 安全
**标签**：XSS、CSP、Token、HttpOnly、HTTPS
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是供应链安全？前端项目如何做好依赖安全。

**参考答案**：

**供应链安全**保护的是"代码 → 依赖 → 构建 → 发布 → 运行"整条信任链：产品安全性不再只取决于你自己写的代码，而取决于你信任的所有上游。前端尤其暴露：一个中型项目动辄几百上千个传递依赖，每个都可能在安装或运行时执行代码。

**可直接落地的依赖安全清单**：

1. **入口收敛**：最小依赖原则，能自己写 20 行就不引包；新依赖过评审（下载量、维护频率、issue 响应、最近发布、是否官方/大厂维护）。
2. **版本与完整性锁定**：lockfile 强制入库；CI 一律 `npm ci`（严格按 lockfile，不做 semver 重解析）；保护 lockfile 变更，PR 评审必看 `resolved`/`integrity` diff。
3. **安装面控制**：CI 加 `--ignore-scripts` 阻断 install 脚本窃密；内部 scope 绑定私有 registry，防 dependency confusion。
4. **持续检测**：SCA 工具（npm audit、Snyk、Dependabot/Renovate）进 CI 卡点，覆盖**传递依赖**而不只是直接依赖；`npm audit signatures` 校验包 provenance。
5. **运行时防线**：CDN 资源全部加 SRI（`integrity` + `crossorigin`）；CSP `script-src` 收敛可执行来源，即使恶意代码混入也难执行、难外联。
6. **可视与响应**：生成并归档 SBOM（CycloneDX/SPDX），高危公告出来时能分钟级回答"我们用了没有、用在哪里"；订阅 npm/GitHub security advisories，设定高危 24h 评估、72h 修复或缓解的 SLA。

要点意识：`npm audit` 只覆盖**已知 CVE**，覆盖不了恶意投毒、lockfile 篡改和 install 脚本——它只是清单里的一项，不是全部。


**评分维度**：
- 能解释供应链攻击风险（30%）。
- 能说出 4 个以上防御措施（40%）。
- 能提到 lockfile 和 SRI（30%）。

---

**常见错误**：

- 只跑 `npm audit` 就宣称"做了依赖安全"——audit 只覆盖已知 CVE，覆盖不了恶意包投毒、lockfile 篡改和 install 脚本窃密这三类最活跃的攻击面。
- 依赖用 `^` 范围且 CI 不锁定 lockfile——构建结果随 registry 变化不可复现，投毒包发新版本即可悄悄进入产物。
- CDN 脚本直接 `<script src>` 引入，不加 SRI、不限 CSP——CDN 或域名被接管即全站沦陷，且无任何告警手段。
- 没有 SBOM 等资产清单，高危公告出来后花几天都答不上"我们到底用没用这个包、用在哪些应用"，应急响应窗口被白白耗尽。


**口头回答版**：
> 供应链安全指保护软件所依赖的第三方组件、工具、服务不被恶意篡改或利用。 前端项目的依赖树庞大，一个恶意包即可影响整个应用。 防御措施： 1. 最小依赖原则：只引入必要的包。 2. 版本锁定：使用 package-lock.json / yarn.lock / pnpm-lock.yaml 保证一致性。

---

<a id="FB-05-CO-P-001"></a>
### FB-05-CO-P-001：什么是 Prototype Pollution？如何防御？

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：05 Web 安全
**标签**：XSS、CSP、Token、HttpOnly、HTTPS
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
什么是 Prototype Pollution？如何防御。

**参考答案**：

**原理**：JS 对象默认沿原型链继承到 `Object.prototype`。如果代码按攻击者可控的键路径做属性赋值，而键路径中出现 `__proto__`（或等价的 `constructor.prototype`），写入就会落到原型对象上，**污染随后创建的所有对象**——本该是 `undefined` 的 `{}.isAdmin` 变成了 `true`。

**关键澄清（高频误区）**：`JSON.parse('{"__proto__": {"x": 1&#125;&#125;')` **本身不会污染**——parse 走 DefineOwnProperty，`__proto__` 只是结果对象的普通自有属性。污染发生在后续**不安全的赋值/合并/路径写入**环节。

**三大污染入口**：

1. **递归合并/克隆**：`for...in` + `obj[key] = val` 型 merge/clone/defaultsDeep（lodash `merge`、`$.extend` 均出过 CVE，如 CVE-2019-11358、CVE-2020-8203）。
2. **路径写入**：`set(obj, 'a.__proto__.x', 1)` 型的 `_.set`、schema validator、配置加载器。
3. **查询串解析**：`qs` 这类库把 `a[__proto__][b]=c` 解析成嵌套对象后再被不安全代码消费。

```js
function merge(target, source) {
  for (const key in source) {
    if (source[key] && typeof source[key] === 'object') {
      target[key] = merge(target[key] || {}, source[key]);
    } else {
      target[key] = source[key];   // key 为 "__proto__" 时改写 Object.prototype
    }
  }
  return target;
}
merge({}, JSON.parse('{"__proto__": {"isAdmin": true&#125;&#125;'));
console.log({}.isAdmin); // true —— 全对象被污染
```

**前端的真实危害（不是"只影响 Node"）**：污染的属性会流入各种默认取值处成为 gadget——模板拼接、`innerHTML`/`src`/`href` 默认值、框架配置项，进而造成客户端 XSS 或逻辑绕过（`isAdmin`、`role` 判断失效）。

**防御**：

1. 键名过滤 `__proto__`/`constructor`/`prototype`（三条路径都要挡，只挡第一条等于没挡）。
2. 用 `Object.create(null)` 或 `Map` 承载不可信键值；复制用 `Object.keys`（只取自有属性）替代 `for...in`。
3. 不把用户输入直接当对象键路径；对外部输入做 JSON Schema 校验。
4. 及时升级有原型污染 CVE 历史的依赖；`Object.freeze(Object.prototype)` 是兜底但有兼容性副作用，慎用。


**评分维度**：
- 能解释原理（30%）。
- 能写出攻击示例（30%）。
- 能给出 3 种以上防御方法（40%）。

---

**常见错误**：

- 以为 `JSON.parse('{"__proto__": ...}')` 本身就完成了污染——parse 只把 `__proto__` 当普通自有属性，真正的污染发生在后续不安全的赋值/合并环节，防御点也在那里。
- 键名过滤只挡 `__proto__`，漏掉 `constructor.prototype` 这条等价路径，攻击者换条腿照样进门。
- 用 `for...in` 遍历做对象拷贝——它会连原型链上的可枚举属性一起遍历，既扩大污染面又把已污染属性写回。
- 认为原型污染只是 Node.js 服务端问题——浏览器端同样有 gadget：污染的默认值流入 innerHTML/script src 即成 XSS，jQuery `$.extend` 和 lodash 都出过对应 CVE。


**口头回答版**：
> 原型污染是指攻击者通过修改 Object.prototype，影响所有对象的默认行为。 常见于不安全的对象合并、递归赋值。 攻击示例： （代码示例） 防御方法： - 合并前过滤 __proto__、constructor、prototype 键名。 - 使用 Object.create(null) 创建无原型对象。

---

<a id="FB-05-CO-P-002"></a>
### FB-05-CO-P-002：WebAuthn / Passkeys 的基本原理和优势是什么？

**题型**：概念题
**难度**：🟣 深入
**岗位层级**：资深 / 架构
**面试知识域**：05 Web 安全
**标签**：XSS、CSP、Token、HttpOnly、HTTPS
**出现频率**：中频
**预计回答时长**：7-10 分钟

**题目描述**：
WebAuthn / Passkeys 的基本原理和优势是什么。

**参考答案**：

**WebAuthn** 是 W3C/FIDO2 联盟的认证标准，用**公钥密码学**替代共享口令；**Passkeys** 是其面向消费者的实现形态（可发现凭据 + 云端同步，跨设备可用）。

**两个仪式（ceremony）**：

1. **注册**：服务端下发随机 challenge → 前端调 `navigator.credentials.create({ publicKey })` → 认证器（安全芯片/系统钥匙串）生成一对**与 RP ID（域名）绑定**的密钥，私钥不出设备，公钥回传服务端存档。
2. **认证**：服务端下发新 challenge → `navigator.credentials.get({ publicKey })` → 认证器在用户生物识别/PIN 验证后用私钥对 challenge 等数据签名 → 服务端用存档公钥验签。

**为什么它改写游戏规则**：

1. **机制级抗钓鱼**：凭据与 RP ID 密码学绑定，钓鱼站在另一个 origin 上**根本请求不到**该凭据——不是"提醒用户别点错"，而是点了也用不了。这是相对密码+短信 OTP 的代际优势。
2. **服务端不存秘密**：拖库拿到的只有公钥，无法伪造登录；密码泄露、撞库攻击的根基被抽掉。
3. **抗重放**：每次认证用新 challenge，抓包重放无效。
4. **体验**：指纹/面容一键登录，免除记忆与输入成本。

**落地要点（服务端校验是重头）**：必须校验 challenge 一致性、`origin`、`rpIdHash`、签名；检查 `signCount` 计数器是否回退（回退意味着认证器可能被克隆）。前端要处理：不支持环境的降级路径、conditional UI（autofill 登录）、以及最难的**账户找回与多设备绑定流程**（Passkey 丢失 = 私钥丢失，找回流程设计不周就是客服灾难）。


**评分维度**：
- 能解释公钥认证流程（30%）。
- 能说出 3 个以上优势（30%）。
- 能提到 API 和 RP ID（25%）。
- 能说明兼容性和降级（15%）。

---

**常见错误**：

- 以为 Passkey 是"存在云端可被拖库的密码"——服务器只存公钥，私钥不出安全芯片/系统钥匙串，拖库拿到的公钥无法用于登录。
- 服务端验签时不核对 challenge、origin 和 rpIdHash——重放攻击和跨站伪造的响应照样能通过，抗钓鱼的前提被服务端亲手拆掉。
- 忽略 `signCount` 计数器的克隆检测用途——计数器回退说明认证器可能被克隆，直接放行就丢了一层防护。
- 上线 Passkey 却不设计账户找回与多设备绑定流程——用户换机/丢机即永久丢号，安全收益被客服与流失成本反噬。


**口头回答版**：
> WebAuthn 是 W3C/FIDO 制定的基于公钥密码学的认证标准。 Passkeys 是其用户友好实现。 注册时，浏览器生成公私钥对，私钥保存在设备，公钥发送服务器。 认证时，服务器发送 challenge，设备用私钥签名，服务器用公钥验证。

<a id="FB-05-SE-R-005"></a>
### FB-05-SE-R-005：如何建立企业级前端安全运营指标体系？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：05 Web 安全
**标签**：安全运营、指标、SOC、前端安全
**出现频率**：低频
**预计回答时长**：8-12 分钟

**题目描述**：
请设计一套可度量前端安全成熟度与运营效果的指标体系。

**参考答案**：

指标体系的设计原则先于指标本身：**用结果指标（lagging）看风险水位，用过程指标（leading）驱动行为，且每个指标都要能回答"所以呢"**。五类指标：

1. **漏洞管理类**：按严重级别统计存量漏洞数与趋势；MTTR（平均修复时长）与 SLA 达成率（如高危 72h、中危 2 周）；**复发率**——同类漏洞修完又犯说明根因（组件、规范、培训）没解决，比漏洞数更能暴露体系问题。
2. **安全配置类**：HTTPS/HSTS/CSP/X-Content-Type-Options/SRI/安全 Cookie 属性（HttpOnly+Secure+SameSite）的应用覆盖率；CSP 违规上报量的趋势（策略收紧后应收敛而非发散）。
3. **依赖与供应链类**：含已知 CVE 组件占比、依赖平均年龄（mean age）、补丁响应时长、接入 lockfile+SCA 卡点的仓库比例、SBOM 覆盖率。
4. **攻击与事件类**：WAF 拦截量、撞库成功率与异常登录拦截率、钓鱼仿冒站点的发现与下线时长、安全事件的 MTTD（发现时间）与 MTTR（处置时间）、事件波及面（受影响用户数/资产数）。
5. **流程成熟度类**：SDL 各阶段覆盖率（需求评审含威胁建模的比例、发布前安全评审比例）、安全培训覆盖率与考核通过率、红蓝演练发现的闭环率、渗透测试高危项清零率。

**运营机制**：

- 每个指标定义口径、数据源、负责人、基线值与目标值，进入看板按周/月追踪；
- 按团队/应用拆分记分卡，与发布门禁联动（如高危未修复阻断上线）；
- 指标与业务资产分级挂钩：生产支付链路的中危优先级高于测试环境的高危，避免"数量平等"掩盖"风险不平等"；
- 定期复盘指标本身——指标会老化（Goodhart 定律：指标成为目标就不再是好指标），每半年评估一次有效性。



**评分维度**：
- 漏洞指标（30%）：数量、等级、修复时长
- 配置指标（30%）：安全头与 HTTPS 覆盖
- 运营流程（40%）：SDL、培训、响应

**常见错误**：

- 拿"扫描出 N 个漏洞"当成绩指标——扫描量只证明工具开着，不代表风险下降，反而激励少扫、少报。
- 只统计漏洞个数，不统计修复时长与 SLA 超期率——高危漏洞挂半年无人问责，指标对"风险停留时间"完全失明。
- 指标不与业务资产分级挂钩——测试环境的中危和生产支付链路的低危被一视同仁，资源错配。
- 指标体系上线后无人复盘、无目标值、无负责人——看板沦为装饰，半年后数据口径悄悄失效而无人察觉。


**口头回答版**：
> 前端安全运营指标应覆盖漏洞、配置、依赖、事件和流程，通过看板持续度量与改进。

<a id="FB-05-SE-R-006"></a>
### FB-05-SE-R-006：如何在团队内建立前端安全红蓝演练机制？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：05 Web 安全
**标签**：红蓝演练、安全测试、SDL、团队
**出现频率**：低频
**预计回答时长**：8-12 分钟

**题目描述**：
请说明演练目标、组织方式和成果闭环。

**参考答案**：

**目标定位（先说清，否则演练必跑偏）**：红蓝演练的首要目的不是"找漏洞"——渗透测试就能干这个——而是**验证检测能力、响应流程和团队协作**：蓝队多快发现（MTTD）？多快止血（MTTR）？告警链路通不通？预案能不能跑起来？

**组织方式**：

1. **交战规则（RoE）先行**：明确范围（哪些应用/环境）、禁区（不许对生产 DoS、不碰真实用户数据、社工需管理层批准）、时间窗、紧急联络人与一键叫停机制。法务与安全负责人双签。
2. **角色分工**：红队模拟真实攻击者，走完整攻击链——XSS/CSRF 打头、会话窃取、越权横向、依赖投毒模拟、（经批准的）钓鱼社工；蓝队按日常编制防守，不提前被告知时间窗（无预警演练才能测出真实 MTTD）；可设紫队（教练组）在演练后组织联合复盘。
3. **节奏**：每季度一次，覆盖核心链路（登录、支付、权限），并跟随重大架构变更加场。

**评分与度量**：记录攻击链每一步是否被检测、检测耗时、响应动作正确性；蓝队的日志溯源完整度。

**成果闭环（演练价值的 80% 在这里）**：

1. 漏洞与流程缺陷全部进工单，带 SLA；
2. 把红队手法**转化为自动化防线**：新的 Semgrep/ESLint 安全规则、CI 卡点、WAF 规则、检测告警——让"这届红队的手法"以后由机器 7×24 拦截；
3. 更新应急预案与 runbook，沉淀进知识库；
4. 下届演练复测上届问题，形成可对比的能力曲线。

**文化氛围**：对事不对人。演练暴露的是体系短板，把蓝队被攻破当"糗事"追责，下一届大家就学会隐瞒时间线。



**评分维度**：
- 目标（30%）：发现漏洞与验证响应
- 组织（30%）：红蓝角色与范围
- 闭环（40%）：修复、沉淀、CI 集成

**常见错误**：

- 不设交战规则和范围边界就开打——红队顺手对生产 DoS、动了真实用户数据，演练自己变成安全事件。
- 只考核"挖出多少漏洞"，不考核蓝队的 MTTD/MTTR——演练目的被带偏成渗透表演，检测与响应能力原地踏步。
- 复盘止步于发报告：漏洞没进工单、手法没转化为 CI 里的 Semgrep 规则和告警——下一届红队原样再打一遍，演练沦为年度仪式感。
- 把演练开成问责大会——蓝队为自保隐瞒时间线和失陷点，组织从此听不到真话，安全水位评估全面失真。


**口头回答版**：
> 前端安全红蓝演练通过模拟攻击验证防御能力，成果需修复、沉淀并转化为自动化检测。

<a id="FB-05-SE-R-007"></a>
### FB-05-SE-R-007：零信任视角下如何实现前端持续认证与设备绑定？

**题型**：安全题
**难度**：⚫ 架构
**岗位层级**：专家 / 架构师
**面试知识域**：05 Web 安全
**标签**：零信任、持续认证、设备绑定、安全架构
**出现频率**：低频
**预计回答时长**：10-15 分钟

**题目描述**：
请设计一个不信任任何位置、持续验证的前端认证方案。

**参考答案**：

零信任的前提是"凭证迟早会泄露"，所以认证不是登录时的一次性事件，而是**贯穿会话全程的持续评估**。前端方案的关键构件：

1. **短凭证 + 可吊销**：access token 5-15 分钟过期，refresh token 轮换并带重放检测；所有会话服务端可即时吊销。长 token 期间内任何"持续验证"都不再生效，这是地基。
2. **密码学级设备绑定（而非指纹）**：每台设备注册时用 WebCrypto 生成 non-extractable 密钥对，公钥绑定到账户；后续请求用 **DPoP / sender-constrained token**——token 与设备私钥绑定，偷走 token 没有私钥照样用不了。指纹（canvas/WebGL/UA）只是可伪造的概率信号，做风控输入，不能做身份证明。
3. **上下文持续评估**：IP/ASN、地理位置速度（impossible travel）、设备姿态、时间窗、行为生物特征（鼠标/键盘节奏）汇聚成服务端风险分，**按风险自适应升降级**：低风险静默放行，风险抬升触发 step-up（WebAuthn/短信二次认证），高危直接冻结会话并吊销。
4. **前端职责**：安全采集设备与行为信号（防篡改意识：信号只是信号）；access token 存内存、单飞静默刷新；统一处理 401 + challenge 流程（弹出 step-up，而不是粗暴踢回登录页）；登出/吊销时清理本地状态。
5. **吊销闭环**：风险信号突变（设备变更、重放检测命中）→ 服务端吊销 refresh token family → 前端下一次刷新失败进入重认证。

**两个不能踩的线**：

- **体验**：零信任不是无脑打断——用户从 Wi-Fi 切 4G 就强制重新登录，属于把"持续验证"理解成"持续骚扰"；正确做法是风险分层、只对敏感操作 step-up。
- **合规**：设备指纹与行为生物特征属于个人信息，采集前要有告知与同意（GDPR/个保法），且数据最小化、可审计。



**评分维度**：
- 短周期凭证（30%）：token 有效期与轮换
- 设备指纹（30%）：绑定与识别异常
- 持续评估（40%）：行为风险与 MFA

**常见错误**：

- 把设备指纹当"设备身份证明"，且采集前不做隐私合规评估——指纹可伪造、会漂移，只能作风控信号；真正的绑定要靠设备级私钥（DPoP/sender-constrained token），而指纹与行为特征属个人信息，GDPR/个保法场景下未告知同意即采集本身违规。
- access token 有效期设一天还自称零信任，或吊销只清前端 storage 而服务端 refresh token 会话未同步失效——持续验证的前提是短凭证 + 服务端可吊销，这两条不满足，动态评估和"吊销"都只是表演。
- 上下文一变（Wi-Fi 切 4G、跨省出差）就强制重新登录——零信任是按风险自适应升降级，不是无脑打断用户，误伤率会直接杀死该方案在业务侧的接受度。


**口头回答版**：
> 零信任前端认证需要短有效期 token、设备绑定、行为风险评分和 MFA，持续验证用户与设备上下文。
---

## 结语

Web 安全是前端工程师的重要基本功。通过本面试题的练习，建议读者不仅记住概念，更要理解攻击原理、防御机制和实际落地方法。在面试中，能够结合项目经验给出具体案例，往往比背诵定义更有说服力。

---

> **领域编号**：F05 Web 安全  
> **最后更新**：2026-06-24

**常见错误**：
- 回答停留在定义复述，缺少真实项目中的取舍与折中。
- 只讲正常路径，不提超时、降级、兼容等边界情况。
- 对关键指标和取舍缺乏量化意识。

**口头回答版**：
> WebAuthn 是 W3C/FIDO 制定的基于公钥密码学的认证标准。 Passkeys 是其用户友好实现。 流程： 1. 注册时，浏览器生成公私钥对，私钥保存在设备，公钥发送服务器。 2. 认证时，服务器发送 challenge，设备用私钥签名，服务器用公钥验证。





















