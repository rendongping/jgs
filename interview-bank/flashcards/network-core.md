# 计算机网络核心

> 本文件是 **计算机网络核心** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **23** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## TCP / UDP

- **Q**：TCP 与 UDP 的区别与适用场景？  
  **A**：TCP：面向连接、可靠（确认重传、有序、去重）、有流量/拥塞控制、字节流——适合网页、API、文件传输。UDP：无连接、不保证可靠与有序、报文边界保留、开销小延迟低——适合音视频通话、直播、DNS、QUIC（HTTP/3 在 UDP 上自建可靠性）。选型看"可靠优先还是实时优先"。[详细解析](../by-domain/04-network.md#FB-04-CO-B-003)
- **Q**：TCP 三次握手过程？为什么不是两次？  
  **A**：① 客户端发 SYN（seq=x）；② 服务端回 SYN+ACK（seq=y, ack=x+1）；③ 客户端回 ACK（ack=y+1），连接建立。三次的原因：双向都要确认对方的**收发能力**正常，且要同步双方初始序列号；两次无法防止"历史失效的连接请求"突然到达服务端造成资源浪费。[详细解析](../by-domain/04-network.md#FB-04-CO-B-004)
- **Q**：TCP 四次挥手？为什么四次？TIME_WAIT 是什么？  
  **A**：① 主动方发 FIN；② 被动方回 ACK；③ 被动方数据发完再发 FIN；④ 主动方回 ACK 并进入 TIME_WAIT（2MSL 后关闭）。四次因为被动方收到 FIN 时可能还有数据没发完，ACK 与 FIN 只能分开发。TIME_WAIT 作用：确保最后一个 ACK 能重传、让旧连接的报文在网络中消失。[详细解析](../by-domain/04-network.md#FB-04-CO-B-005)
- **Q**：TCP 的可靠传输、流量控制、拥塞控制分别怎么实现？  
  **A**：可靠传输：序列号 + 确认 ACK + 超时重传 + 快速重传（3 个重复 ACK）。流量控制：滑动窗口，接收方用 rwnd 通告剩余缓冲，防止发太快撑爆接收方。拥塞控制：慢启动（指数增长）→ 拥塞避免（线性增长）→ 拥塞时窗口减半/重进慢启动，保护的是**网络**而不是对端。[详细解析](../by-domain/04-network.md#FB-04-CO-A-012)
- **Q**：TCP 粘包/拆包是怎么产生的？如何解决？  
  **A**：TCP 是**字节流**，没有消息边界：多次发送可能合并（粘包）或拆分到达（拆包），受 MSS、缓冲区、Nagle 算法影响。解决在应用层做 framing：固定长度、分隔符（如 `\r\n`）、或"长度前缀 + 内容"（最常用，HTTP/2 帧、Protobuf 均如此）。WebSocket 帧自带长度字段故无粘包。[详细解析](../by-domain/04-network.md#FB-04-CO-A-018)

## HTTP 版本演进

- **Q**：HTTP/1.1 与 HTTP/2 的核心区别？多路复用如何解决队头阻塞？  
  **A**：H1.1：文本协议、串行请求（靠多开 6 个 TCP 连接缓解）、头部冗余。H2：二进制分帧、**多路复用**（单连接上多个 stream 交错传输，解决 HTTP 层队头阻塞）、HPACK 头部压缩、Server Push（已弃用）。注意 H2 仍有 **TCP 层**队头阻塞：一个丢包阻塞所有 stream。[详细解析](../by-domain/04-network.md#FB-04-CO-A-001)
- **Q**：HTTP/3 与 QUIC 解决了 HTTP/2 的什么问题？  
  **A**：H2 的多路复用建立在 TCP 上，丢包导致**所有**流被阻塞（TCP 队头阻塞）。QUIC 基于 UDP 自建可靠传输：流独立交付（单流丢包不阻塞其他流）、握手 1-RTT（TLS 1.3 内嵌，复用会话可 0-RTT）、连接用 Connection ID 标识支持**连接迁移**（WiFi 切 4G 不断线）。[详细解析](../by-domain/04-network.md#FB-04-CO-A-010)
- **Q**：什么是队头阻塞？各层是如何解决的？  
  **A**：三个层面：① HTTP/1.1 层：同一连接请求串行 → 管道化失败，靠多连接 + 域名分片；② HTTP/2 层：二进制分帧多路复用解决 HTTP 层问题；③ TCP 层：丢包重传期间后续数据全部等待，HTTP/3 换 QUIC/UDP 才真正解决。答题时点出"H2 没解决 TCP 层队头阻塞"是加分项。[详细解析](../by-domain/04-network.md#FB-04-CO-A-015)
- **Q**：TLS 握手过程（以 TLS 1.2 为例）？TLS 1.3 快在哪？  
  **A**：1.2：ClientHello（随机数+套件）→ ServerHello+证书 → 客户端验证证书、生成预主密钥用公钥加密发送 → 双方用两个随机数+预主密钥算出会话密钥，共 **2-RTT**。1.3 改进：1-RTT（密钥协商与 Hello 合并、仅支持前向安全的 ECDHE）、0-RTT 会话恢复、剔除弱算法（RSA 密钥交换、CBC、MD5/SHA1）。[详细解析](../by-domain/04-network.md#FB-04-CO-A-002)

## 缓存、状态码与方法

- **Q**：强缓存与协商缓存的区别？  
  **A**：强缓存：命中则**不发请求**直接读本地（200 from disk/memory cache），由 `Cache-Control: max-age` / `Expires` 控制；`no-cache` 跳过强缓存、`no-store` 完全禁用。协商缓存：本地过期后发请求带 `If-None-Match`(ETag) / `If-Modified-Since`(Last-Modified) 验证，未变返回 **304** 复用本地。ETag 优先级高于 Last-Modified（精度到内容而非秒级时间）。[详细解析](../by-domain/04-network.md#FB-04-CO-B-007)
- **Q**：高频 HTTP 状态码速记？  
  **A**：2xx：200 OK、201 已创建、204 无内容、206 部分内容（断点续传）。3xx：**301 永久**重定向（可缓存）、**302 临时**、304 缓存未修改、307/308 保持方法与 body 的重定向。4xx：400 参数错误、**401 未认证**、**403 无权限**、404 不存在、405 方法不允许、429 限流。5xx：500 服务器错误、**502 网关错误**、503 不可用、**504 网关超时**。[详细解析](../by-domain/04-network.md#FB-04-SC-P-003)
- **Q**：常见 HTTP 方法的语义与幂等性？  
  **A**：幂等 = 重复执行效果相同。GET（查，幂等、安全）、HEAD（只取头，幂等）、PUT（整体替换，幂等）、DELETE（删，幂等）、POST（创建/触发动作，**非幂等**）、PATCH（部分修改，一般不幂等）。安全方法（GET/HEAD/OPTIONS）不应有副作用。面试常考 PUT vs POST：幂等性是核心区别。[详细解析](../by-domain/04-network.md#FB-04-CO-B-017)

## 认证与跨域

- **Q**：Cookie、Session、Token、JWT 的区别？  
  **A**：Cookie 是浏览器**存储/携带机制**（自动随请求发送）。Session 是服务端会话：Cookie 存 sessionId，服务端存状态（有状态、难水平扩展）。Token 泛指访问令牌。JWT 是**自包含**令牌：header.payload.signature 三段 Base64，服务端不存状态、验签即可，适合分布式；缺点：无法主动失效（需黑名单/短时效+刷新令牌）、payload 只编码不加密。[详细解析](../by-domain/04-network.md#FB-04-CO-B-008)
- **Q**：什么是 CORS？为什么会有预检请求？  
  **A**：浏览器同源策略下，跨源请求需服务器用 `Access-Control-Allow-*` 头显式授权。预检（OPTIONS）触发条件（非简单请求）：方法为 PUT/DELETE 等、携带自定义头、Content-Type 为 `application/json` 等。预检确认服务器允许后才发真实请求，可用 `Access-Control-Max-Age` 缓存预检结果减少次数。带凭证需 `Allow-Credentials: true` 且 Origin 不能为 `*`。[详细解析](../by-domain/04-network.md#FB-04-CO-B-009)

## 应用层协议与设施

- **Q**：DNS 解析流程是怎样的？  
  **A**：浏览器缓存 → 系统缓存（hosts）→ 本地 DNS 服务器（运营商）→ 递归查询：根 → 顶级域（.com）→ 权威服务器，拿到 A/AAAA 记录后按 **TTL** 缓存。前端优化：dns-prefetch/preconnect 提前解析、合理 TTL（切流要短、稳定要长）、CDN 智能调度基于 DNS 返回最近节点。[详细解析](../by-domain/04-network.md#FB-04-CO-B-006)
- **Q**：CDN 的基本原理？  
  **A**：把静态资源缓存到离用户最近的边缘节点：DNS（CNAME）把域名解析调度到最优节点，节点命中则直接返回，未命中回源拉取并缓存。收益：降延迟、扛流量、减源站压力。注意：HTML 与 hash 静态资源分离缓存策略、缓存刷新（purge）机制、回源率监控。[详细解析](../by-domain/04-network.md#FB-04-CO-A-003)
- **Q**：WebSocket 与 HTTP 轮询的区别？  
  **A**：轮询/长轮询：客户端反复发 HTTP 请求，实时性差、头部开销大。WebSocket：一次 HTTP `Upgrade: websocket` 握手（101 状态码）后升级为**全双工**长连接，双方随时互推，帧头部极小（2-14 字节），支持文本与二进制。工程要点：心跳保活、断线重连、指数退避、鉴权放握手阶段。[详细解析](../by-domain/04-network.md#FB-04-CO-B-012)
- **Q**：HTTP Keep-Alive 与 TCP 连接池的作用？  
  **A**：Keep-Alive 让一次 TCP 连接承载多个 HTTP 请求，省去重复握手/慢启动开销。浏览器对每域名默认约 **6 个**并发连接（H1.1），多余请求排队——这是域名分片与合并资源的历史原因；H2/H3 单连接多路复用后该限制基本消失。`Connection: close` 表示用完即关。[详细解析](../by-domain/04-network.md#FB-04-CO-A-005)
- **Q**：正向代理、反向代理、透明代理的区别？  
  **A**：正向代理代理**客户端**（客户端配置，服务端不知道真实用户）：科学上网、内网访问控制。反向代理代理**服务端**（用户无感知）：Nginx 负载均衡、统一入口、TLS 终止、动静分离——前端 dev server 的 proxy 也是反向代理思路。透明代理：客户端无感知地被中间设备代理（运营商网关）。[详细解析](../by-domain/04-network.md#FB-04-CO-A-020)
- **Q**：RESTful API 设计的基本原则？  
  **A**：资源用名词复数（`/users`）而非动词；用 HTTP 方法表达动作（GET/POST/PUT/PATCH/DELETE）；用状态码表达结果；无状态通信；过滤/分页/排序用查询参数（`?page=2&sort=-created_at`）；版本管理（`/v1/` 或 Header）；统一错误格式。幂等写操作用 PUT/PATCH，非幂等动作用 POST。[详细解析](../by-domain/04-network.md#FB-04-CO-B-011)
- **Q**：GraphQL 与 RESTful 相比的特点？适合什么场景？  
  **A**：GraphQL：单端点、客户端**按需声明字段**（解决 over/under-fetching）、强类型 Schema 自带文档、一次请求聚合多资源。代价：缓存复杂（HTTP 缓存失效，需客户端归一化缓存）、N+1 查询需 DataLoader、限流与监控更难。适合：多端字段差异大、数据关系复杂的产品；简单 CRUD 用 REST 更省心。[详细解析](../by-domain/04-network.md#FB-04-CO-A-011)
- **Q**：HTTPS 为什么安全？能完全防中间人攻击吗？  
  **A**：TLS 提供三性：**加密**（对称密钥传内容）+ **完整性**（MAC 防篡改）+ **身份认证**（CA 证书链验证域名归属）。防 MITM 的关键是证书校验：中间人伪造证书会校验失败。残余风险：用户忽略证书警告、恶意 CA/根证书被植入、SSL 剥离（用 HSTS 防御）。前端可配合开启 HSTS、不降级 HTTP。[详细解析](../by-domain/04-network.md#FB-04-SE-A-002)
- **Q**：HTTP/2 的 Server Push 为什么被现代浏览器弃用？  
  **A**：设计初衷是服务器主动推送关联资源省往返，但实践中：推送与浏览器缓存不协同（重复推送浪费带宽）、优先级与缓存状态难以判断、实现复杂收益不稳，Chrome 等已移除支持。替代方案：`103 Early Hints` + preload 头，让浏览器尽早自行发现并遵守缓存。[详细解析](../by-domain/04-network.md#FB-04-CO-P-006)
