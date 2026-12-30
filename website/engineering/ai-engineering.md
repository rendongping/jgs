# E09 AI 工程化：从 Copilot 到 AI Native 前端

> 目标：理解大模型时代前端工程师需要掌握的 AI 工程化能力，从“使用 AI 工具”升级为“将 AI 能力系统化地融入产品”。

---

## 核心要点（TL;DR）

- AI 工程化不是简单调用 ChatGPT API，而是把 LLM 能力稳定、安全、可衡量地集成到前端产品中。
- 前端与 LLM 的交互模式主要有四种：直接对话、嵌入式助手、AI 生成界面、Agent 自主决策。
- Prompt Engineering 是前端工程师最容易上手、也最需要系统学习的能力。
- RAG（检索增强生成）让 LLM 能基于私有知识回答，是企业级 AI 应用的核心模式。
- AI Native 应用的设计范式正在形成：从“用户点击按钮”到“用户用自然语言表达意图”。
- AI 工程化必须关注成本、延迟、安全、可观测性和伦理问题。
- **MCP（Model Context Protocol）** 正在成为 AI 应用连接外部系统的标准协议。
- **结构化输出、LLM 评估与可观测性** 是生产级 AI 应用的质量基石。
- **Vibe Coding / AI Coding Agent** 正在重塑前端开发工作流。

---

## 学习时长与前置知识

- **建议学习时长**：2-3 周（每周投入 6-8 小时）
- **前置知识**：JavaScript/TypeScript、API 调用、前端框架基础

## 一、为什么前端工程师必须学习 AI 工程化？

### 1.1 从“AI 辅助”到“AI Native”

2022 年底 ChatGPT 发布后，AI 能力快速渗透到前端工程和产品设计：

| 阶段 | 特征 | 前端工程师的角色 |
|------|------|----------------|
| AI 辅助编程 | Copilot、Cursor、Amazon Q Developer 帮助写代码 | 会用工具提效 |
| AI 增强产品 | 智能搜索、AI 客服、代码解释 | 能集成 API、设计交互 |
| AI Native 产品 | 自然语言驱动界面、自动生成页面、智能 Agent | 能设计 AI 架构、评估效果 |

未来 3-5 年，**不懂 AI 工程化的前端工程师，可能会像 2010 年不懂 jQuery 的工程师一样被动**。

### 1.2 前端在 AI 应用中的独特位置

前端是用户与 AI 交互的“最后一公里”：

- **交互层**：如何设计自然语言输入、流式输出、多轮对话、人机协作界面。
- **状态层**：如何管理 AI 请求状态、上下文、历史记录、用户反馈。
- **渲染层**：如何将 AI 返回的非结构化数据（文本、JSON、Markdown）渲染成可用界面。
- **工程层**：如何控制成本、优化延迟、保证安全、监控效果。

### 1.3 生活化比喻

如果把 LLM 比作一个**博学但有点健忘的顾问**：

- 直接问他问题，他能给出合理回答，但可能记错细节（幻觉）。
- 给他看相关资料（RAG），他能给出更准确的回答。
- 给他一套工作流程（Agent），他能帮你完成复杂任务。
- 但你始终要设计好提问方式（Prompt）、审核他的回答、控制他的权限。

前端工程师就是那个**设计对话流程、搭建咨询台、确保服务质量**的人。

---

## 二、核心概念与原理

### 2.1 大语言模型（LLM）基础

#### 什么是 LLM？

大语言模型（Large Language Model）是一种通过海量文本训练出来的神经网络，核心能力是**根据上下文预测下一个最可能的词**。

```
输入："中国的首都是"
输出："北京"

输入：" function add(a, b) { return a "
输出："+ b; }"
```

这种“预测下一个词”的能力，经过规模化训练后，涌现出了理解、推理、生成、翻译、代码编写等复杂能力。

#### 关键参数

| 参数 | 说明 | 前端工程师关注点 |
|------|------|----------------|
| Temperature | 控制输出随机性，0 更确定，1 更有创意 | 客服场景用低 temperature，创意场景用高 temperature |
| Max Tokens | 最大输出长度 | 影响成本和响应时间 |
| Top P / Top K | 控制采样范围 | 一般保持默认即可 |
| Context Window | 模型能处理的上下文长度 | 长对话需要关注，超出会被截断 |

#### 主流模型与选择

| 类型 | 代表 | 特点 | 适用场景 |
|------|------|------|---------|
| 闭源通用模型 | GPT、Claude、Gemini 等通用模型（按任务评估结果选型） | 能力强、贵、需联网 | 复杂推理、通用对话 |
| 开源模型 | Llama、Qwen、ChatGLM、DeepSeek 等开放权重模型 | 可私有化、成本低 | 企业内部、数据敏感场景 |
| 代码模型 | 面向代码任务的通用或专用模型 | 代码能力强 | AI 辅助编程、代码生成 |
| 多模态模型 | 支持图像输入的 GPT、Claude、Qwen-VL 等模型 | 能理解图片 | 图像识别、截图生成代码 |

### 2.2 Prompt Engineering（提示工程）

Prompt Engineering 是设计输入文本，让 LLM 产生更好输出的技术。它是前端工程师最容易上手、回报最高的 AI 技能。

#### 基础原则

1. **角色设定**：让模型扮演特定角色。
2. **任务清晰**：明确你要它做什么。
3. **上下文充分**：提供必要的背景信息。
4. **输出格式明确**：告诉它返回 JSON、Markdown、表格还是纯文本。
5. **示例引导**：给 1-3 个例子（Few-shot）。

#### 示例：从差 Prompt 到好 Prompt

```markdown
❌ 差的 Prompt：
帮我写一个按钮。

✅ 好的 Prompt：
你是一名资深前端工程师，擅长 React 和 TypeScript。
请帮我生成一个可复用的 Button 组件，要求：
- 使用 TypeScript
- 支持 variant: 'primary' | 'secondary' | 'danger'
- 支持 disabled 状态
- 使用 Tailwind CSS 进行样式处理
- 返回完整的组件代码和简要的使用说明
```

#### 常见 Prompt 模式

| 模式 | 用途 | 示例 |
|------|------|------|
| Zero-shot | 直接提问 | “总结这段文字” |
| Few-shot | 给例子引导格式 | “按以下例子将需求转成 JSON” |
| Chain-of-Thought | 让模型展示推理过程 | “请一步步思考” |
| ReAct | 推理 + 行动循环 | Agent 决策 |
| Structured Output | 强制返回结构化数据 | 返回 JSON Schema |

#### 前端场景的 Prompt 设计

```typescript
// 示例：将自然语言需求转为页面配置
const prompt = `
你是一名前端开发助手。请将用户的自然语言需求转换为 JSON 格式的页面配置。

可用的组件类型：Button、Input、Table、Card、Chart。
输出格式必须是 JSON，不要包含其他解释。

示例：
输入："创建一个搜索页面，包含搜索框和结果表格"
输出：
{
  "components": [
    { "type": "Input", "props": { "placeholder": "请输入关键词" } },
    { "type": "Table", "props": { "columns": ["名称", "状态"] } }
  ]
}

用户需求：${userRequirement}
`;
```

### 2.3 RAG：检索增强生成

#### 为什么需要 RAG？

LLM 有两个核心局限：

1. **知识 cutoff**：模型训练数据有截止日期，不知道最新信息。
2. **幻觉**：模型会“一本正经地胡说八道”。

RAG 通过在生成前检索相关私有知识，让模型基于事实回答问题。

#### RAG 基本流程

```
用户提问 → 向量化 → 向量数据库检索 → 拼接上下文 → LLM 生成回答
```

#### 前端工程师需要理解什么？

- **Embedding**：把文本变成向量，用于语义检索。
- **向量数据库**：Milvus、Pinecone、Chroma、Qdrant、PostgreSQL + pgvector。
- **Chunking**：把长文档切分成适合检索的小块。
- **重排序（Rerank）**：先粗排召回，再精排选出最相关片段。

#### 生活化比喻

RAG 就像**开卷考试**：

- LLM 是学生，有强大的理解和表达能力。
- 向量数据库是教科书，存储了企业私有知识。
- 考试时，学生先查书找到相关章节，再基于书本内容作答，而不是凭空编造。

### 2.4 Agent：让 AI 能自主行动

#### 什么是 Agent？

Agent 是一种能**感知环境、做出决策、执行动作**的 AI 系统。与传统 AI 不同，Agent 不只是回答问题，它能调用工具、分解任务、循环执行。

#### Agent 的核心组件

```
┌─────────────────────────────────────┐
│              Agent                  │
├─────────────────────────────────────┤
│  规划（Planning）：把复杂任务拆成小步骤   │
├─────────────────────────────────────┤
│  记忆（Memory）：短期记忆 + 长期记忆      │
├─────────────────────────────────────┤
│  工具（Tools）：调用外部 API、数据库、代码  │
├─────────────────────────────────────┤
│  行动（Action）：执行并观察结果          │
└─────────────────────────────────────┘
```

#### 前端中的 Agent 场景

- **智能表单填写**：Agent 读取用户邮件，自动在 CRM 中创建客户记录。
- **智能客服**：Agent 查询订单、发起退款、预约上门。
- **自动化测试 Agent**：根据需求文档自动生成测试用例并执行。

#### 前端工程师的角色

- 设计 Agent 的交互流程（用户何时介入、如何展示中间状态）。
- 开发 Agent 调用的工具函数（Tool Calling）。
- 处理 Agent 的流式输出和状态管理。

### 2.5 MCP：AI 应用的标准接口协议

#### 为什么需要 MCP？

大模型要真正有用，必须能连接外部世界：读取文件、查询数据库、调用 API、操作浏览器。

传统方式是每个应用单独为 LLM 写一套工具调用接口，**碎片化严重、复用性差**。MCP 由 Anthropic 提出，目标是成为 AI 应用连接外部系统的 **USB-C 标准**。

#### MCP 的核心模型

MCP 采用 Client-Server 架构：

```
┌─────────────────────────────────────────┐
│              MCP Host                   │
│  （如 Claude Desktop、Cursor、自定义客户端）│
├─────────────────────────────────────────┤
│  MCP Client ←→ MCP Server（本地/远程）   │
└─────────────────────────────────────────┘
```

一个 MCP Server 对外暴露三类能力：

| 能力 | 说明 | 示例 |
|------|------|------|
| **Resources** | 只读资源，供 LLM 读取 | 文件内容、数据库记录、Git 提交历史 |
| **Tools** | 可执行函数，供 LLM 调用 | 发送邮件、创建 Jira 工单、运行测试 |
| **Prompts** | 预定义 Prompt 模板 | 代码审查模板、会议纪要模板 |

#### 前端如何接入 MCP

前端本身通常作为 **MCP Host/Client**，或调用后端已集成的 MCP Server：

```typescript
// 示例：前端通过 SSE 与本地 MCP Server 通信
const client = new MCPClient({
  transport: new SSETransport('/api/mcp/weather-server')
});

await client.connect();

// 获取可用工具
const tools = await client.listTools();

// 调用工具
const result = await client.callTool('getWeather', { city: '北京' });
```

#### MCP 与 Function Calling 的区别

| 维度 | Function Calling | MCP |
|------|-----------------|-----|
| 定位 | LLM 调用函数的通用机制 | 函数/资源/提示的标准化协议 |
| 复用性 | 每个应用单独实现 | 一个 MCP Server 可被多个 Client 复用 |
| 发现性 | 调用前需人工配置工具 | Client 可动态发现 Server 能力 |
| 适用 | 单一应用内部 | 跨应用、跨平台的生态连接 |

#### 前端应用场景

- **AI 数据看板**：通过 MCP 读取企业数据库，自然语言生成图表。
- **AI DevOps 助手**：通过 MCP 调用 CI/CD API、日志系统、监控平台。
- **AI 文档助手**：通过 MCP 读取 Confluence、Notion、Git 仓库内容。

### 2.6 结构化输出（Structured Output）

#### 为什么需要结构化输出？

LLM 默认返回的是自由文本，但前端应用通常需要**可解析、可校验、可渲染**的数据（如 JSON、表格、配置对象）。

结构化输出让模型按照预定义的格式返回数据，避免手动解析文本带来的脆弱性。

#### 常见实现方式

| 方式 | 说明 | 示例 |
|------|------|------|
| JSON mode | 强制返回合法 JSON | OpenAI `response_format: { type: 'json_object' }` |
| JSON Schema | 强制返回符合指定 Schema 的 JSON | OpenAI Structured Outputs、Zod → JSON Schema |
| Function Calling | 让模型返回函数调用参数，天然结构化 | `tools` 中的 `parameters` |
| 提示词约束 | 在 Prompt 中要求按格式返回 | 成本低但可靠性差 |

#### 前端场景示例：自然语言生成表单配置

```typescript
import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';

const FormConfigSchema = z.object({
  components: z.array(
    z.object({
      type: z.enum(['Input', 'Select', 'DatePicker', 'Button']),
      label: z.string(),
      field: z.string(),
      required: z.boolean().optional()
    })
  )
});

const response = await fetch('/api/ai/generate-form', {
  method: 'POST',
  body: JSON.stringify({
    messages: [{ role: 'user', content: '创建一个用户注册表单' }],
    response_format: zodToJsonSchema(FormConfigSchema)
  })
});

const formConfig = await response.json();
// 直接渲染表单
renderForm(formConfig);
```

#### 最佳实践

1. **用 Zod/JSON Schema 定义输出**：类型安全，可校验。
2. **给模型足够示例**：Few-shot 能显著提升格式正确率。
3. **设置重试机制**：解析失败时，把错误信息回传给模型重新生成。
4. **前端做好降级**：当结构化输出不可用时，展示原始文本或友好提示。

### 2.7 多模态与 Edge AI

#### 多模态输入

现代 LLM 不仅能处理文本，还能理解图片、音频、视频：

| 模态 | 代表模型/工具 | 前端场景 |
|------|--------------|---------|
| 图像 | 支持图像输入的 GPT、Claude、Qwen-VL 等模型 | 截图生成代码、图片 OCR、设计稿转组件 |
| 语音 | Whisper、SenseVoice | 语音输入、实时字幕、会议转录 |
| 视频 | Gemini、Sora | 视频内容分析、自动生成摘要 |

#### Edge AI：在端侧运行模型

**为什么要在端侧运行？**

- **隐私**：敏感数据不离开设备。
- **延迟**：无需网络请求，响应更快。
- **成本**：减少服务端推理费用。
- **离线**：无网络时也能使用。

**前端端侧方案**：

| 方案 | 说明 | 适用场景 |
|------|------|---------|
| Transformers.js | Hugging Face 的浏览器 ML 库 | 文本分类、Embedding、小模型推理 |
| ONNX Runtime Web | 跨平台模型运行时 | 运行 ONNX 格式的 CV/NLP 模型 |
| Ollama + Web UI | 本地大模型 + 前端界面 | 本地知识库、隐私敏感应用 |
| TensorFlow.js | Google 的浏览器 ML 框架 | 图像识别、手势检测 |

```typescript
// 示例：用 Transformers.js 做本地文本 Embedding
import { pipeline } from '@xenova/transformers';

const extractor = await pipeline(
  'feature-extraction',
  'Xenova/all-MiniLM-L6-v2'
);

const output = await extractor('前端架构师知识库', {
  pooling: 'mean',
  normalize: true
});
```

#### 多模态与 Edge AI 的设计权衡

| 维度 | 云端大模型 | 端侧小模型 |
|------|-----------|-----------|
| 能力 | 强 | 弱 |
| 延迟 | 高（需网络） | 低 |
| 隐私 | 数据上传 | 本地处理 |
| 成本 | 按 token 计费 | 一次性下载 |
| 复杂度 | 低 | 高（模型优化、分包加载） |

**最佳实践**：敏感/高频任务走端侧，复杂/通用任务走云端。

---

## 三、AI 能力在前端的落地场景

### 3.1 AI 辅助编程

这是当前最成熟、最能直接提效的场景：

| 工具 | 代表 | 能力 |
|------|------|------|
| 代码补全 | GitHub Copilot、Codeium、CodeGeeX | 根据上下文补全代码 |
| AI IDE | Cursor、Windsurf、Trae | 自然语言生成/重构代码 |
| 代码审查 | CodeRabbit、PR-Agent | 自动 Review PR |
| 文档生成 | Mintlify、AI 注释工具 | 自动生成文档 |

**前端工程师的最佳实践**：

- 把 AI 当作**结对编程伙伴**，而不是替代品。
- 对 AI 生成的代码保持怀疑，重点检查边界条件、安全问题和性能影响。
- 用 AI 处理重复性工作（样板代码、测试用例、文档），把精力投入到架构设计。

### 3.2 智能交互界面

#### 场景 1：AI 搜索

传统搜索是关键词匹配，AI 搜索是语义理解和总结：

```
用户："我们公司去年有哪些前端性能优化项目？"
传统搜索：匹配关键词，返回一堆文档链接。
AI 搜索：理解意图，检索内部文档，总结成一份答案。
```

前端需要设计：
- 自然语言输入框
- 答案的流式展示
- 引用来源的展示
- 用户反馈（点赞/点踩/重新生成）

#### 场景 2：AI 客服/助手

前端需要处理：
- 多轮对话状态管理
- 历史消息存储与展示
- 流式响应（SSE / WebSocket）
- 富媒体消息（图片、卡片、按钮）

#### 场景 3：AI 生成界面

用户用自然语言描述需求，AI 直接生成可交互的页面：

```
用户："帮我做一个销售数据看板，包含趋势图和 Top 10 商品"
AI → 生成页面配置 → 前端渲染出真实图表和表格
```

这是 AI Native 前端的重要方向，也是低代码/无代码平台的演进方向。

### 3.3 Vibe Coding 与 AI Coding Agent

#### 什么是 Vibe Coding？

**Vibe Coding**（氛围编程）是指开发者用自然语言描述需求，由 AI Agent 自动生成、修改、运行代码，开发者通过对话和审查与 AI 协作完成开发。

它不是简单的代码补全，而是：
- 用自然语言描述功能需求。
- AI 自动创建/修改多个文件。
- AI 自动运行测试、修复错误。
- 开发者负责审查、引导和验收。

#### 代表工具

| 工具 | 特点 | 适用场景 |
|------|------|---------|
| Cursor Composer | 多文件编辑、上下文感知强 | 前端项目开发、重构 |
| Windsurf | Cascade 工作流，强调人机协作 | 复杂功能实现 |
| Cline | 开源，基于 VS Code | 自动化任务、代码生成 |
| GitHub Copilot Workspace | 与 GitHub 深度集成 | Issue 到 PR 的端到端 |

#### 前端工程师如何适应

1. **从“写代码”转向“描述意图”**：学会把需求拆分为 AI 可执行的任务。
2. **强化代码审查能力**：AI 生成代码速度快，但质量需要人把关。
3. **建立 AI 安全边界**：明确哪些文件/操作可以让 AI 自动修改，哪些必须人工确认。
4. **维护知识上下文**：通过 `.cursorrules`、prompt 模板、项目文档让 AI 更懂项目。

#### AI Coding Agent 的工作流

```
用户描述需求
    ↓
AI 分析项目结构与上下文
    ↓
AI 规划修改步骤（Plan）
    ↓
用户确认或调整计划
    ↓
AI 执行修改（Create/Edit/Run/Test）
    ↓
用户审查并接受/回滚
```

**风险与边界**：
- AI 可能引入安全漏洞、性能问题或破坏现有逻辑。
- 不适合直接修改生产配置、数据库 schema、核心算法。
- 应把 AI Agent 当作“高级实习生”，重要决策仍需人工。

### 3.4 AI 生成代码与低代码

AI 可以显著提升低代码平台的表达能力：

- **自然语言生成表单**：用户描述字段，AI 生成表单 schema。
- **智能推荐组件**：根据页面上下文推荐合适的组件。
- **自动布局**：根据内容自动生成响应式布局。

### 3.5 AI 辅助测试

- 根据组件 props 自动生成单元测试。
- 根据用户行为自动生成 E2E 测试脚本。
- 自动识别 UI 回归问题。

---

## 四、前端与 LLM 的交互模式

### 4.1 直接 API 调用

最简单的方式，适合一次性任务：

```typescript
const response = await fetch('/api/chat', {
  method: 'POST',
  body: JSON.stringify({
    messages: [{ role: 'user', content: '你好' }]
  })
});
const data = await response.json();
console.log(data.choices[0].message.content);
```

### 4.2 流式输出（SSE）

为了提升用户体验，大模型回答通常采用流式输出：

```typescript
const eventSource = new EventSource('/api/chat-stream?message=你好');

eventSource.onmessage = (event) => {
  const chunk = event.data;
  appendText(chunk); // 逐字显示到界面
};

eventSource.onerror = () => {
  eventSource.close();
};
```

**前端需要关注的点**：
- 打字机效果的渲染性能。
- 流式 Markdown 的实时解析。
- 用户中断生成的交互设计。

### 4.3 Function Calling / Tool Calling

让 LLM 可以调用外部函数，是 Agent 和复杂 AI 应用的基础。

```typescript
// 定义工具
const tools = [
  {
    type: 'function',
    function: {
      name: 'getWeather',
      description: '获取指定城市的天气',
      parameters: {
        type: 'object',
        properties: {
          city: { type: 'string', description: '城市名称' }
        },
        required: ['city']
      }
    }
  }
];

// LLM 判断需要调用工具时，返回 function_call
// 前端或后端执行函数后，再把结果传给 LLM 继续生成最终回答
```

### 4.4 前端直接调用 vs 后端代理

| 方式 | 优点 | 缺点 | 适用场景 |
|------|------|------|---------|
| 前端直接调用 | 延迟低、架构简单 | API Key 暴露、无法做 RAG | Demo、原型 |
| 后端代理 | 安全、可整合 RAG、可限流 | 增加后端复杂度 | 生产环境 |
| Edge Function | 兼顾低延迟和安全性 | 有运行时长限制 | 简单 AI 应用 |

**生产环境建议**：前端不直接暴露大模型 API Key，而是通过后端或 Edge Function 代理。

## 五、AI Native 应用的设计范式

### 5.1 从 GUI 到 LUI

传统应用是 **GUI（Graphical User Interface）**：用户通过点击、输入、选择完成任务。

AI Native 应用正在向 **LUI（Language User Interface）** 演进：用户用自然语言描述意图，系统理解并执行。

```
GUI: 打开筛选器 → 选择日期范围 → 选择状态 → 点击导出
LUI: "导出上个月已完成的订单"
```

### 5.2 人机协作的设计原则

| 原则 | 说明 |
|------|------|
| 可控 | 用户应能随时中断、修改、撤销 AI 的行为。 |
| 透明 | 告诉用户 AI 正在做什么、依据什么做出判断。 |
| 可纠正 | 当 AI 出错时，用户能轻松纠正。 |
| 可信任 | 展示引用来源、置信度、操作日志。 |

### 5.3 AI 生成内容的展示策略

- **骨架屏 + 流式填充**：先展示 loading，再逐字显示。
- **结构化展示**：把 AI 返回的 JSON 渲染成表格、图表、卡片。
- **引用溯源**：RAG 场景下展示答案来源。
- **置信度提示**：对于不确定的答案，提示用户人工复核。

---

## 六、AI 工程化的核心挑战

### 6.1 成本

大模型 API 按 token 计费，成本控制是生产环境必须考虑的问题：

- **输入优化**：精简 Prompt，移除无关上下文。
- **缓存**：对常见问题缓存回答。
- **模型降级**：简单任务用小模型，复杂任务用大模型。
- **限流**：防止用户滥用导致成本暴增。

### 6.2 延迟

大模型响应通常较慢，前端需要：

- 使用流式输出减少用户等待感。
- 对可预见的请求做预加载或预生成。
- 设置合理的超时和降级策略。

### 6.3 安全

| 风险 | 说明 | 防护 |
|------|------|------|
| Prompt 注入 | 用户输入恶意指令，让 AI 泄露数据或执行危险操作 | 输入过滤、输出过滤、权限隔离 |
| 数据泄露 | 敏感数据被发送到第三方模型 | 私有化部署、数据脱敏 |
| 幻觉 | AI 生成虚假内容 | RAG、人工审核、置信度提示 |
| 滥用 | 用户频繁调用导致成本激增 | 限流、配额、审计 |

### 6.4 可观测性

生产级 AI 应用必须建立完整的可观测性体系，否则无法持续优化和排障。

#### 需要监控的指标

| 维度 | 指标 | 说明 |
|------|------|------|
| **系统** | 请求量、延迟、失败率 | 与传统 API 监控相同 |
| **成本** | Token 消耗、调用次数、费用 | 大模型特有，直接影响预算 |
| **质量** | 用户满意度、回答相关性、幻觉率 | 决定产品价值 |
| **业务** | 转化率、任务完成率、用户留存 | AI 功能是否带来业务收益 |

#### LLM 可观测性工具

| 工具 | 定位 | 前端/全栈适用 |
|------|------|--------------|
| **LangSmith** | LangChain 生态的调试与监控平台 | 全栈 |
| **Langfuse** | 开源 LLM 可观测性平台 | 全栈 |
| **Weights & Biases (W&B)** | 模型训练与实验追踪 | 偏训练 |
| **OpenTelemetry + 自定义** | 将 LLM 调用接入现有 APM | 全栈 |

#### 前端可观测性实践

```typescript
// 示例：在前端封装 LLM 调用，统一上报指标
async function callLLM(request) {
  const start = performance.now();
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      body: JSON.stringify(request)
    });
    const data = await response.json();

    reportMetric({
      type: 'llm_request',
      latency: performance.now() - start,
      success: true,
      model: request.model,
      inputTokens: data.usage?.prompt_tokens,
      outputTokens: data.usage?.completion_tokens
    });

    return data;
  } catch (error) {
    reportMetric({
      type: 'llm_request',
      latency: performance.now() - start,
      success: false,
      error: error.message
    });
    throw error;
  }
}
```

### 6.5 LLM 评估框架

#### 为什么要评估 LLM？

LLM 的输出具有不确定性，必须通过系统化评估来：
- 对比不同模型/Prompt 的效果。
- 发现幻觉、偏见、格式错误等 Badcase。
- 建立持续优化闭环。

#### 评估维度

| 维度 | 说明 | 评估方式 |
|------|------|---------|
| **正确性** | 回答是否准确 | 人工标注、与标准答案对比 |
| **相关性** | 回答是否切题 | RAGAS、TruLens |
| **连贯性** | 多轮对话是否上下文一致 | 人工 + 自动评分 |
| **安全性** | 是否有有害、偏见内容 | 规则 + 模型检测 |
| **可用性** | 前端能否直接渲染 | 结构化输出校验 |

#### 常用评估工具

| 工具 | 特点 | 适用场景 |
|------|------|---------|
| **RAGAS** | 专门评估 RAG 系统 | 检索质量、回答忠实度 |
| **TruLens** | 与 LangChain/LlamaIndex 集成 | 反馈循环、可解释性 |
| **Promptfoo** | 开源 Prompt 评估与回归测试 | Prompt A/B 测试、CI 集成 |
| **LangEval** | 中文 LLM 评估工具集 | 中文场景 |

#### 评估工作流

```
收集用户问题与 LLM 回答
    ↓
人工/自动标注正确答案或评分
    ↓
计算指标（正确率、相关性、幻觉率）
    ↓
分析 Badcase，定位问题（Prompt/RAG/模型）
    ↓
迭代优化并回归测试
```

### 6.6 伦理与合规

- 避免生成有害、歧视、违法内容。
- 尊重用户隐私和数据主权。
- 明确告知用户内容由 AI 生成。

---

## 七、最佳实践

1. **从 Prompt 工程开始**：这是成本最低、见效最快的 AI 技能。
2. **优先使用后端代理**：生产环境不要直接暴露 API Key。
3. **设计好流式交互**：流式输出是 AI 产品体验的关键。
4. **设计可靠的检索与引用流程**：根据知识库规模、更新频率和权限要求选择检索、重排与引用策略。
5. **建立知识更新与失效处理机制**：定期刷新索引、校验引用，并在资料不足时明确提示。
6. **建立评估与可观测体系**：用 Promptfoo/RAGAS 做回归测试，用 Langfuse/LangSmith 监控线上效果。
7. **关注成本**：从小模型开始，根据效果逐步升级。
8. **拥抱 MCP 与结构化输出**：让 AI 能稳定连接外部系统并返回可用数据。
9. **保持 skepticism**：AI 是工具，不是 oracle，关键决策需要人工审核。

---

## 八、总结

AI 工程化正在重塑前端工程师的能力边界：

- **初级**：会用 Copilot 提效，能调用 LLM API。
- **中级**：能设计 Prompt、集成 RAG、实现流式对话界面。
- **高级**：能设计 AI Native 产品架构，权衡成本、延迟、安全、效果。
- **架构师**：能把 AI 能力系统化地融入企业技术体系，制定 AI 战略。

作为前端工程师，我们不仅要写代码，更要**设计人与 AI 的协作方式**。这是未来十年最重要的前端能力之一。

---

## 九、延伸阅读与资源

### 必读文章

- 🟢 [Prompt Engineering Guide](https://www.promptingguide.ai/) — 最系统的 Prompt 工程指南。
- 🟡 [Building LLM Applications](https://huyenchip.com/2023/04/11/llm-engineering.html) — Chip Huyen 的 LLM 应用工程化长文。
- 🟡 [RAG 入门：检索增强生成详解](https://www.elastic.co/what-is/retrieval-augmented-generation) — Elastic 官方解释。
- 🟡 [MCP 介绍](https://www.anthropic.com/news/model-context-protocol) — Anthropic 官方博客。
- 🟡 [Vibe Coding 实践](https://www.youtube.com/watch?v=krMFrklfH8M) — Andrej Karpathy 关于 AI 辅助编程的思考。
- 🟡 [LLM 可观测性指南](https://langfuse.com/docs) — Langfuse 官方文档。
- 🟡 [RAGAS 文档](https://docs.ragas.io/) — RAG 系统评估框架。

### 官方文档

- 🟢 [OpenAI API 文档](https://platform.openai.com/docs)
- 🟢 [LangChain 文档](https://js.langchain.com/) — 前端/Node 可用的 LLM 应用框架。
- 🟡 [Vercel AI SDK](https://sdk.vercel.ai/) — 前端流式 AI 交互 SDK。
- 🟢 [MCP 官方文档](https://modelcontextprotocol.io/) — AI 应用标准接口协议。
- 🟡 [OpenAI Structured Outputs](https://platform.openai.com/docs/guides/structured-outputs) — 结构化输出指南。
- 🟡 [Transformers.js 文档](https://huggingface.co/docs/transformers.js) — 浏览器端 ML 推理。

### 书籍

- 🟡 《Building LLM Apps》— Valentina Alto
- 🔴 《Hands-On Large Language Models》— Jay Alammar

### 实践项目

- 搭建一个基于 RAG 的内部知识库问答系统。
- 用 Vercel AI SDK 实现一个流式对话组件。
- 设计一个“自然语言生成页面”的低代码原型。
- 实现一个支持 MCP 工具的 AI Agent 控制台。
- 用 Vercel AI SDK + Zod 实现结构化输出表单生成器。

---

> **领域编号**：E09 AI 工程化 / AI Native 前端  
> **最后更新**：2026-12-30


---

## 本领域学习进度

<MarkComplete domainId="ai-engineering" />
<ProgressTracker />
