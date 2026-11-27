# 按公司类型：游戏（Gaming）

> **定位**：面向游戏公司（含小游戏、游戏平台、互动娱乐）前端岗位的备考视图。
> "风格说明"整理自社区公开面经中被反复提及的公认特点，仅供把握备考侧重，非官方题库。
> 共收录 **70** 道题（基础 15 / 进阶 28 / 深入 20 / 架构 7），按难度分节、节内按面试知识域分组。
> **筛选逻辑**：领域 = WebGPU / 图形学、可视化与图形、音视频前端、性能工程、数据结构与算法、实时与协同、WebAssembly；题型 = CO（概念题）、CD（手写代码题）、PE（性能优化题）、SC（场景设计题）、SD（系统设计题）、CA（代码分析题）；难度配比 ≈ 基础 15 / 进阶 28 / 深入 20 / 架构 7；同条件下优先「高频」题，并在各领域间轮换以保证覆盖面。
> 本文件由 `scripts/build-ib-company-round-views.js` 从 by-domain/ 主库自动策展生成，请勿手工编辑。
> 链接锚点依赖题目上方的 `<a id>` 标记（由 `scripts/ib-add-anchors.js` 维护，幂等，新增题目后重跑一次即可）。

## 风格说明

公开面经中公认的游戏公司面试特点：重**图形渲染**（Canvas/WebGL/WebGPU）、**动画与帧率性能**、**实时同步**（对战、房间状态）与音视频互动；对数学（向量、矩阵）与算法功底的要求高于一般业务前端。


## 基础题（15 道）{#basic}

### 数据结构与算法（3 道）

- [FB-08-CD-B-002 反转一个字符串或数组。](../by-domain/08-algorithms.md#FB-08-CD-B-002)
- [FB-08-CD-B-005 有效的括号。](../by-domain/08-algorithms.md#FB-08-CD-B-005)
- [FB-08-CD-B-006 两数之和。](../by-domain/08-algorithms.md#FB-08-CD-B-006)

### 性能工程（2 道）

- [FB-27-CO-B-001 什么是 RAIL 模型？它如何指导前端性能优化？](../by-domain/27-performance.md#FB-27-CO-B-001)
- [FB-27-CO-B-002 什么是 Core Web Vitals？LCP、INP、CLS 分别衡量什么？](../by-domain/27-performance.md#FB-27-CO-B-002)

### 实时与协同（2 道）

- [FB-32-CO-B-001 WebSocket、SSE、长轮询分别适用于什么场景？](../by-domain/32-real-time.md#FB-32-CO-B-001)
- [FB-32-CO-B-002 WebRTC 的核心概念是什么？](../by-domain/32-real-time.md#FB-32-CO-B-002)

### 可视化与图形（2 道）

- [FB-34-CD-B-008 用 Canvas 手写一个简易柱状图，支持鼠标悬停显示当前柱数值。](../by-domain/34-visualization-graphics.md#FB-34-CD-B-008)
- [FB-34-CO-B-001 Canvas、SVG、WebGL、WebGPU 有什么区别？如何选择？](../by-domain/34-visualization-graphics.md#FB-34-CO-B-001)

### WebAssembly（2 道）

- [FB-49-CO-B-001 什么是 WebAssembly？它和 JavaScript 的关系是什么？](../by-domain/49-webassembly.md#FB-49-CO-B-001)
- [FB-49-CO-B-002 WebAssembly 有哪些核心特点？](../by-domain/49-webassembly.md#FB-49-CO-B-002)

### WebGPU / 图形学（2 道）

- [FB-50-CO-B-001 WebGPU 与 WebGL 的核心区别是什么？](../by-domain/50-webgpu-graphics.md#FB-50-CO-B-001)
- [FB-50-CO-B-002 简述 WebGPU 的渲染管线主要阶段。](../by-domain/50-webgpu-graphics.md#FB-50-CO-B-002)

### 音视频前端（2 道）

- [FB-51-CO-B-001 视频编码和封装有什么区别？](../by-domain/51-multimedia.md#FB-51-CO-B-001)
- [FB-51-CO-B-002 HLS 和 DASH 流媒体协议的基本原理是什么？](../by-domain/51-multimedia.md#FB-51-CO-B-002)


## 进阶题（28 道）{#advanced}

### 数据结构与算法（4 道）

- [FB-08-CD-A-001 实现二分查找。](../by-domain/08-algorithms.md#FB-08-CD-A-001)
- [FB-08-CD-A-003 实现快速排序和归并排序。](../by-domain/08-algorithms.md#FB-08-CD-A-003)
- [FB-08-CD-A-005 无重复字符的最长子串。](../by-domain/08-algorithms.md#FB-08-CD-A-005)
- [FB-08-CD-A-006 和为 K 的子数组。](../by-domain/08-algorithms.md#FB-08-CD-A-006)

### 性能工程（4 道）

- [FB-27-CD-A-005 实现一个固定高度的虚拟列表（Virtual List）](../by-domain/27-performance.md#FB-27-CD-A-005)
- [FB-27-CD-A-006 React.memo/useMemo/useCallback 的使用边界](../by-domain/27-performance.md#FB-27-CD-A-006)
- [FB-27-CO-A-008 SSR、SSG、ISR 有什么区别？各自适合什么场景？](../by-domain/27-performance.md#FB-27-CO-A-008)
- [FB-27-CO-A-013 Core Web Vitals 指标含义与优化](../by-domain/27-performance.md#FB-27-CO-A-013)

### 实时与协同（4 道）

- [FB-32-CO-A-001 WebSocket 心跳与重连机制如何设计？](../by-domain/32-real-time.md#FB-32-CO-A-001)
- [FB-32-CO-A-002 OT 与 CRDT 有什么区别？协同编辑如何选型？](../by-domain/32-real-time.md#FB-32-CO-A-002)
- [FB-32-CO-A-010 WebSocket 连接管理要点](../by-domain/32-real-time.md#FB-32-CO-A-010)
- [FB-32-CO-A-014 WebSocket 心跳机制](../by-domain/32-real-time.md#FB-32-CO-A-014)

### 可视化与图形（4 道）

- [FB-34-CO-A-016 图表库选型要考虑哪些因素](../by-domain/34-visualization-graphics.md#FB-34-CO-A-016)
- [FB-34-PE-A-012 Canvas 大数据量渲染性能调优：离屏渲染、分层、脏矩形、requestAnimationFrame](../by-domain/34-visualization-graphics.md#FB-34-PE-A-012)
- [FB-34-PE-A-013 大数据量图表如何优化](../by-domain/34-visualization-graphics.md#FB-34-PE-A-013)
- [FB-34-SC-A-010 一个 10 万数据点的散点图在 SVG/Canvas 中卡顿，你会从哪些层面优化？](../by-domain/34-visualization-graphics.md#FB-34-SC-A-010)

### WebAssembly（4 道）

- [FB-49-CD-A-003 手写 JS 调用 WASM 导出函数并传递字符串的示例](../by-domain/49-webassembly.md#FB-49-CD-A-003)
- [FB-49-CO-A-001 WebAssembly 的线性内存（Linear Memory）是如何工作的？](../by-domain/49-webassembly.md#FB-49-CO-A-001)
- [FB-49-CO-A-008 什么是 WebAssembly？它与 JavaScript 有什么关系？](../by-domain/49-webassembly.md#FB-49-CO-A-008)
- [FB-49-CO-A-009 WebAssembly 的核心模块结构是什么？](../by-domain/49-webassembly.md#FB-49-CO-A-009)

### WebGPU / 图形学（4 道）

- [FB-50-CD-A-010 请写出用 WebGPU 绘制一个三角形的完整流程。](../by-domain/50-webgpu-graphics.md#FB-50-CD-A-010)
- [FB-50-CO-A-009 `GPUCommandEncoder` 与 `GPURenderPassEncoder` 的关系是什么？](../by-domain/50-webgpu-graphics.md#FB-50-CO-A-009)
- [FB-50-CO-A-011 Uniform Buffer 与 Storage Buffer 有什么区别？](../by-domain/50-webgpu-graphics.md#FB-50-CO-A-011)
- [FB-50-CO-A-012 配置 `GPURenderPipeline` 时需要指定哪些关键状态？](../by-domain/50-webgpu-graphics.md#FB-50-CO-A-012)

### 音视频前端（4 道）

- [FB-51-CD-A-013 前端如何生成视频缩略图（thumbnail）？](../by-domain/51-multimedia.md#FB-51-CD-A-013)
- [FB-51-CO-A-009 HLS 的 m3u8 文件结构是怎样的？TS 分片的优势是什么？](../by-domain/51-multimedia.md#FB-51-CO-A-009)
- [FB-51-CO-A-011 WebRTC 建立连接的基本流程是什么？](../by-domain/51-multimedia.md#FB-51-CO-A-011)
- [FB-51-CO-A-013 MediaRecorder API 如何录制音视频？](../by-domain/51-multimedia.md#FB-51-CO-A-013)


## 深入题（20 道）{#proficient}

### 数据结构与算法（4 道）

- [FB-08-CD-P-001 最长递增子序列。](../by-domain/08-algorithms.md#FB-08-CD-P-001)
- [FB-08-CD-P-003 编辑距离。](../by-domain/08-algorithms.md#FB-08-CD-P-003)
- [FB-08-CD-P-004 全排列和子集。](../by-domain/08-algorithms.md#FB-08-CD-P-004)
- [FB-08-CD-P-006 Top K 问题。](../by-domain/08-algorithms.md#FB-08-CD-P-006)

### 性能工程（4 道）

- [FB-27-CD-P-004 实现一个基于 `requestIdleCallback` 的任务调度器](../by-domain/27-performance.md#FB-27-CD-P-004)
- [FB-27-CO-P-005 实验室数据（Lab Data）和真实用户数据（Field Data / RUM）有什么区别？分别适用于什么场景？](../by-domain/27-performance.md#FB-27-CO-P-005)
- [FB-27-PE-P-015 如何优化大型列表渲染性能](../by-domain/27-performance.md#FB-27-PE-P-015)
- [FB-27-PE-P-016 如何减少 JavaScript 执行时间](../by-domain/27-performance.md#FB-27-PE-P-016)

### 实时与协同（3 道）

- [FB-32-CO-P-001 CRDT 的原理与分类是什么？](../by-domain/32-real-time.md#FB-32-CO-P-001)
- [FB-32-CO-P-002 协同编辑中的光标/选区同步有什么难点？](../by-domain/32-real-time.md#FB-32-CO-P-002)
- [FB-32-CO-P-003 消息去重与幂等如何保证？](../by-domain/32-real-time.md#FB-32-CO-P-003)

### 可视化与图形（3 道）

- [FB-34-CO-P-024 D3 与 ECharts 的取舍](../by-domain/34-visualization-graphics.md#FB-34-CO-P-024)
- [FB-34-PE-P-023 可视化大屏的渲染性能优化](../by-domain/34-visualization-graphics.md#FB-34-PE-P-023)
- [FB-34-SC-P-021 实时数据流驱动的可视化大屏每秒新增数千点，如何保证不丢帧？](../by-domain/34-visualization-graphics.md#FB-34-SC-P-021)

### WebGPU / 图形学（3 道）

- [FB-50-CO-P-017 Compute Shader 与渲染管线有什么关系和区别？](../by-domain/50-webgpu-graphics.md#FB-50-CO-P-017)
- [FB-50-CO-P-019 Compute Shader 中的 Workgroup 与线程模型是怎样的？](../by-domain/50-webgpu-graphics.md#FB-50-CO-P-019)
- [FB-50-CO-P-023 WebGPU 的 Render Bundle 是什么？有什么优化作用？](../by-domain/50-webgpu-graphics.md#FB-50-CO-P-023)

### 音视频前端（3 道）

- [FB-51-CO-P-020 什么是音视频同步（A/V Sync）？前端如何保证？](../by-domain/51-multimedia.md#FB-51-CO-P-020)
- [FB-51-CO-P-021 什么是 CMAF？它如何统一 HLS 和 DASH？](../by-domain/51-multimedia.md#FB-51-CO-P-021)
- [FB-51-PE-P-018 WebRTC 中的延迟、抖动和拥塞控制如何实现？](../by-domain/51-multimedia.md#FB-51-PE-P-018)


## 架构题（7 道）{#architect}

### 数据结构与算法（1 道）

- [FB-08-SC-R-001 设计一个前端 LRU 缓存。](../by-domain/08-algorithms.md#FB-08-SC-R-001)

### 性能工程（1 道）

- [FB-27-PE-R-008 如何优化前端包体积](../by-domain/27-performance.md#FB-27-PE-R-008)

### 实时与协同（1 道）

- [FB-32-SD-R-001 如何设计一个实时协同文档系统？](../by-domain/32-real-time.md#FB-32-SD-R-001)

### 可视化与图形（1 道）

- [FB-34-SD-R-024 设计一个 BI 可视化平台的前端架构](../by-domain/34-visualization-graphics.md#FB-34-SD-R-024)

### WebAssembly（1 道）

- [FB-49-SC-R-001 如何设计一个前端图像处理系统，引入 WebAssembly 进行计算加速？](../by-domain/49-webassembly.md#FB-49-SC-R-001)

### WebGPU / 图形学（1 道）

- [FB-50-SC-R-025 如何优化一个包含百万级对象的大型 3D 场景？](../by-domain/50-webgpu-graphics.md#FB-50-SC-R-025)

### 音视频前端（1 道）

- [FB-51-SD-R-025 设计一个支持 HLS/DASH/WebRTC 的多协议播放器架构](../by-domain/51-multimedia.md#FB-51-SD-R-025)
