# 多媒体（Multimedia）面试题

> 本题库共收录 **56** 道面试题（基础 12 / 进阶 17 / 深入 20 / 架构 7）。
> 本文件收录前端多媒体相关面试题，目标题量 30 道。
> 题型覆盖：概念题、代码分析题、手写代码题、场景设计题、系统设计题、性能优化题、综合开放题。
> 难度覆盖：基础、进阶、深入、架构。
> 每道题除标准参考答案外，另附**口头回答版**，便于面试时快速组织语言。

## 目录

- [基础题](#basic)
- [进阶题](#advanced)
- [深入题](#proficient)
- [架构题](#architect)

---

## 基础题（8 道）{#basic}

<a id="FB-51-CO-B-001"></a>
### FB-51-CO-B-001：视频编码和封装有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 Multimedia
**标签**：视频编码、封装格式、音视频基础、MP4、H.264
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释视频编码（Codec）和封装（Container）的区别，并各举两个常见格式。

**参考答案**：

视频编码和封装是多媒体处理中的两个不同层次。

- **编码（Codec）**：负责把原始音视频数据压缩成更小的码流。它决定视频的画质、码率和兼容性。
  - 常见视频编码：H.264 / AVC、H.265 / HEVC、AV1、VP9。
  - 常见音频编码：AAC、MP3、Opus。

- **封装（Container）**：负责把编码后的音视频轨道、字幕、元数据等打包成一个文件。它决定文件结构和播放时的解复用方式。
  - 常见封装格式：MP4、MKV、WebM、MOV、FLV、TS。

以 MP4 文件为例：

```text
MP4 文件（容器）
├── 视频轨道（H.264 编码）
├── 音频轨道（AAC 编码）
├── 字幕轨道（WebVTT / mov_text）
└── 元数据（时长、分辨率、旋转角度等）
```

关系类比：

| 维度 | 编码 | 封装 |
|------|------|------|
| 作用 | 压缩数据 | 组织数据 |
| 类比 | 压缩算法（如 zip） | 文件夹 + 目录 |
| 关注点 | 压缩率、画质、解码性能 | 轨道管理、兼容性、元数据 |

最佳实践：
- Web 场景优先使用 H.264 + AAC 封装为 MP4，兼容性最好。
- 直播场景常用 H.264 + AAC 封装为 TS 分片，配合 HLS 播放。

**评分维度**：
- 能区分编码和封装的作用（40%）
- 能各举出至少 2 个常见格式（30%）
- 能说明容器内可以包含多个轨道（30%）

**常见错误**：
- 把 MP4 当成视频编码格式。
- 认为 H.264 是封装格式。
- 忽略音频编码和字幕轨道也属于容器内容。

**延伸追问**：
- 为什么 HLS 直播常用 TS 而不是 MP4 作为分片？
- WebM 和 MP4 在浏览器中的兼容性有什么差异？

**相关题目**：
- [FB-51-CO-A-009 HLS 的 m3u8 文件结构](#FB-51-CO-A-009)
- [FB-51-CP-P-024 MSE 在流媒体播放器中的作用](#FB-51-CP-P-024)

**参考资源**：
- [MDN - Web video codec guide](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Web_video_codecs_guide)
- [MDN - Video file formats](https://developer.mozilla.org/en-US/docs/Web/Media/Formats/Video_codecs)

**口头回答版**：
> 编码和封装是两回事。编码负责把音视频原始数据压缩，比如 H.264、H.265、AAC、Opus 这些都是编码格式。封装则是把压缩后的音视频轨道、字幕、元数据打包成一个文件，比如 MP4、WebM、MKV、TS。MP4 不是编码格式，它是一个容器，里面可以放 H.264 视频和 AAC 音频。

---

<a id="FB-51-CO-B-002"></a>
### FB-51-CO-B-002：HLS 和 DASH 流媒体协议的基本原理是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：51 Multimedia
**标签**：HLS、DASH、流媒体、自适应码率、M3U8
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 HLS 和 DASH 两种流媒体协议的基本原理，并说明它们各自的特点。

**参考答案**：

HLS（HTTP Live Streaming）和 DASH（Dynamic Adaptive Streaming over HTTP）都是基于 HTTP 的自适应码率流媒体协议。

**HLS**：
- 由 Apple 提出，最初用于 iOS 生态。
- 服务器把视频切分成多个小 TS 分片，生成一个索引文件 `.m3u8`。
- 播放器下载 m3u8 后，根据带宽动态选择不同码率的分片播放。
- 天然兼容 Safari、iOS，延迟通常在 10-30 秒。

**DASH**：
- 由 MPEG 制定的国际标准，也叫 MPEG-DASH。
- 使用 `.mpd`（Media Presentation Description）作为索引文件。
- 分片格式更灵活，常用 `.m4s`（fragmented MP4）。
- 各浏览器支持较好，但 Safari 对 DASH 支持不如 HLS 原生。

对比：

| 维度 | HLS | DASH |
|------|-----|------|
| 索引文件 | .m3u8 | .mpd |
| 分片格式 | TS / fMP4 | fMP4 为主 |
| 发起方 | Apple | MPEG |
| Safari 兼容性 | 原生支持 | 需 polyfill / 第三方库 |
| 低延迟扩展 | LL-HLS | LL-DASH |
| 标准开放性 | 相对封闭 | 开放标准 |

最佳实践：
- 如果目标用户主要是 iOS / Safari，优先使用 HLS。
- 如果需要跨平台统一方案，可用 DASH 或双协议兼容。

**评分维度**：
- 能说明 HLS 基于 m3u8 + TS 分片（35%）
- 能说明 DASH 基于 mpd + fMP4 分片（35%）
- 能对比两者在 Safari 兼容性和标准开放性上的差异（30%）

**常见错误**：
- 认为 HLS 和 DASH 都需要特殊流媒体服务器（实际上基于 HTTP 即可）。
- 混淆索引文件和分片文件的作用。
- 认为 HLS 只能在 Apple 设备上使用。

**延伸追问**：
- 为什么直播场景下 HLS 延迟比 WebRTC 高？
- LL-HLS 通过哪些机制降低延迟？

**相关题目**：
- [FB-51-CO-A-009 HLS 的 m3u8 文件结构](#FB-51-CO-A-009)
- [FB-51-FS-P-017 HLS 直播低延迟优化方案](#FB-51-FS-P-017)

**参考资源**：
- [Apple - HTTP Live Streaming](https://developer.apple.com/streaming/)
- [MDN - DASH Adaptive Streaming](https://developer.mozilla.org/en-US/docs/Web/Media/DASH)

**口头回答版**：
> HLS 是苹果推出的流媒体协议，把视频切成很多小 TS 文件，用一个 m3u8 索引文件告诉播放器按顺序下载。DASH 是国际标准的 MPEG-DASH，用 mpd 文件做索引，分片通常是 fMP4。两者都能根据网速自动切换清晰度。HLS 在 Safari 和 iOS 上原生支持最好，DASH 更开放、跨平台更统一。

---

<a id="FB-51-CO-B-003"></a>
### FB-51-CO-B-003：如何使用 getUserMedia 获取摄像头和麦克风？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 Multimedia
**标签**：getUserMedia、MediaStream、摄像头、麦克风、权限
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请写出使用 `navigator.mediaDevices.getUserMedia` 获取摄像头和麦克风的基本代码，并说明需要注意的权限和兼容性问题。

**参考答案**：

`getUserMedia` 是 WebRTC 相关 API 的一部分，用于获取用户本地的音视频媒体流。

基本用法：

```javascript
async function getMedia() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: true,
    });
    const videoElement = document.getElementById('localVideo');
    videoElement.srcObject = stream;
  } catch (err) {
    console.error('获取媒体失败:', err.name, err.message);
  }
}
```

常用约束配置：

```javascript
const constraints = {
  video: {
    width: { ideal: 1280 },
    height: { ideal: 720 },
    facingMode: 'user', // 前置摄像头
  },
  audio: {
    echoCancellation: true,
    noiseSuppression: true,
  },
};
```

注意事项：
- **HTTPS 环境**：`getUserMedia` 必须在安全上下文（HTTPS 或 localhost）中使用。
- **用户授权**：浏览器会弹出权限提示，用户拒绝后会抛出 `NotAllowedError`。
- **设备枚举**：可通过 `navigator.mediaDevices.enumerateDevices()` 获取可用设备列表。
- **释放资源**：停止使用时需要调用 `stream.getTracks().forEach(track => track.stop())` 释放摄像头和麦克风。

最佳实践：
- 在页面 unload 或组件卸载时停止轨道，避免摄像头指示灯常亮。
- 使用 `ideal` 而非 `exact` 约束，提高获取成功率。

**评分维度**：
- 能写出 getUserMedia 基本调用（40%）
- 能说明 HTTPS 和用户授权要求（30%）
- 能说明如何停止轨道释放资源（30%）

**常见错误**：
- 在 HTTP 环境下调用导致 API 不可用。
- 用户拒绝后没有错误处理。
- 忘记停止 track，导致摄像头麦克风持续占用。

**延伸追问**：
- 如何切换前置和后置摄像头？
- getUserMedia 和 getDisplayMedia 有什么区别？

**相关题目**：
- [FB-51-CO-A-011 WebRTC 建立连接的基本流程](#FB-51-CO-A-011)
- [FB-51-SC-R-028 跨浏览器统一媒体录制方案](#FB-51-SC-R-028)

**参考资源**：
- [MDN - MediaDevices.getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- [MDN - Constraints](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia#parameters)

**口头回答版**：
> getUserMedia 用来获取用户的摄像头和麦克风。调用时传一个约束对象，比如 `{ video: true, audio: true }`，返回的是一个 MediaStream。拿到 stream 后赋给 video 标签的 srcObject 就能预览。要注意必须在 HTTPS 或 localhost 下使用，还要用户授权。用完一定要调用 stream.getTracks().forEach(track => track.stop()) 释放设备，不然摄像头灯会一直亮。

---

<a id="FB-51-CO-B-004"></a>
### FB-51-CO-B-004：Canvas 上绘制视频帧的基本步骤是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 Multimedia
**标签**：Canvas、video、drawImage、视频帧、图像处理
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明如何在 HTMLCanvasElement 上绘制 `<video>` 标签当前帧的内容，并写出关键代码。

**参考答案**：

在 Canvas 上绘制视频帧的核心是使用 `CanvasRenderingContext2D.drawImage()`，把 video 元素作为图像源传入。

基本步骤：

1. 创建 `<video>` 和 `<canvas>` 元素。
2. 加载视频并播放。
3. 使用 `requestAnimationFrame` 循环调用 `ctx.drawImage(video, 0, 0, width, height)`。

代码示例：

```html
<video id="video" src="example.mp4" crossOrigin="anonymous" controls></video>
<canvas id="canvas" width="640" height="360"></canvas>
```

```javascript
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

function renderFrame() {
  if (!video.paused && !video.ended) {
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  }
  requestAnimationFrame(renderFrame);
}

video.addEventListener('play', renderFrame);
```

关键说明：
- `drawImage` 可以把 `<video>`、`<img>`、`<canvas>`、ImageBitmap 等作为源。
- 如果视频是跨域资源，需要设置 `crossOrigin="anonymous"`，否则调用 `toDataURL` 或 `getImageData` 会报错。
- 在 `requestAnimationFrame` 中绘制，帧率和显示器刷新率同步，避免过度绘制。

最佳实践：
- 仅在视频播放时绘制，暂停时停止绘制以节省性能。
- 如需截图，可调用 `canvas.toDataURL('image/png')`。

**评分维度**：
- 能写出 drawImage 绘制 video 的核心代码（50%）
- 能说明 requestAnimationFrame 的使用（30%）
- 能提到跨域问题和 crossOrigin（20%）

**常见错误**：
- 在视频还没准备好时就调用 drawImage，导致绘制失败。
- 忘记处理跨域，导致 toDataURL 抛出安全错误。
- 不使用 requestAnimationFrame，导致不必要的重绘。

**延伸追问**：
- 如何用 Canvas 给视频添加水印？
- Canvas 截图时如何保持原始视频分辨率？

**相关题目**：
- [FB-51-CD-A-012 用 Canvas 实现视频截图](#FB-51-CD-A-012)
- [FB-51-CD-P-020 requestVideoFrameCallback 精确帧处理](#FB-51-CD-P-020)

**参考资源**：
- [MDN - CanvasRenderingContext2D.drawImage](https://developer.mozilla.org/en-US/docs/Web/API/CanvasRenderingContext2D/drawImage)
- [MDN - HTMLVideoElement](https://developer.mozilla.org/en-US/docs/Web/API/HTMLVideoElement)

**口头回答版**：
> 在 Canvas 上画视频帧很简单，用 ctx.drawImage(video, 0, 0, width, height) 就行，video 元素可以直接作为图像源。通常放在 requestAnimationFrame 里循环绘制，这样和屏幕刷新率同步。要注意如果视频跨域，要给 video 标签加 crossOrigin="anonymous"，不然截图或取像素会报安全错误。

---

<a id="FB-51-CO-B-005"></a>
### FB-51-CO-B-005：Web Audio API 中的 AudioContext 是什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：51 Multimedia
**标签**：Web Audio、AudioContext、音频图、音频节点
**出现频率**：高频
**预计回答时长**：3-5 分钟

**题目描述**：
请解释 Web Audio API 中 `AudioContext` 的作用，并说明如何播放一个音频文件。

**参考答案**：

`AudioContext` 是 Web Audio API 的核心对象，代表一个音频处理图。所有音频操作都在这个上下文中进行。

主要作用：
- 管理音频节点的创建和连接。
- 控制音频的播放、暂停、恢复。
- 提供高精度的时间调度能力。
- 作为音频渲染的终点（destination）。

播放音频文件的基本流程：

```javascript
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

async function playSound(url) {
  const response = await fetch(url);
  const arrayBuffer = await response.arrayBuffer();
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);

  const source = audioCtx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(audioCtx.destination);
  source.start(0);
}
```

音频图示意：

```text
AudioBufferSourceNode -> AudioContext.destination
```

关键说明：
- `AudioContext` 创建后可能处于 `suspended` 状态，需要在用户交互后调用 `audioCtx.resume()`。
- Safari 需要使用 `webkitAudioContext` 前缀。
- 节点通过 `connect()` 方法连接，形成处理链。

最佳实践：
- 一个页面通常只创建一个 AudioContext，避免资源浪费。
- 在页面可见性变化或用户离开时考虑 suspend / close。

**评分维度**：
- 能说明 AudioContext 是音频处理上下文（40%）
- 能写出加载、解码、播放音频的基本代码（40%）
- 能提到用户交互后才能 resume 的约束（20%）

**常见错误**：
- 每次播放都创建新的 AudioContext。
- 在 AudioContext 处于 suspended 状态时直接播放，导致没有声音。
- 混淆 Web Audio API 和 HTMLAudioElement。

**延伸追问**：
- Web Audio API 和 HTMLAudioElement 有什么区别？
- 如何实现音频的可视化？

**相关题目**：
- [FB-51-CO-A-014 Web Audio 音频可视化](#FB-51-CO-A-014)
- [FB-51-FS-P-023 AudioWorklet 与 ScriptProcessorNode](#FB-51-FS-P-023)

**参考资源**：
- [MDN - Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [MDN - AudioContext](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext)

**口头回答版**：
> AudioContext 是 Web Audio API 的核心，相当于一个音频处理的环境。你要播放声音，就先创建一个 AudioContext，然后创建音频节点，比如 BufferSource，把音频数据解码成 AudioBuffer 赋给它，再连接到 destination 也就是扬声器。要注意的是，AudioContext 刚创建时可能是 suspended 状态，必须在用户点击等交互之后调用 resume 才能出声。

---

<a id="FB-51-PE-B-006"></a>
### FB-51-PE-B-006：video 标签的 preload 和 autoplay 属性有什么作用？

**题型**：性能优化题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 Multimedia
**标签**：video、preload、autoplay、首帧、性能优化
**出现频率**：高频
**预计回答时长**：2-3 分钟

**题目描述**：
请说明 `<video>` 标签的 `preload` 和 `autoplay` 属性的作用，以及它们对性能和用户体验的影响。

**参考答案**：

**preload**：
- 控制浏览器在页面加载时预加载多少视频数据。
- 取值：
  - `none`：不预加载，点击播放后再加载。
  - `metadata`：只加载元数据（时长、尺寸、首帧等）。
  - `auto`：由浏览器决定是否预加载较多数据。

**autoplay**：
- 控制视频是否在加载后自动播放。
- 现代浏览器通常只允许静音自动播放（`muted autoplay`），带声音的自动播放会被阻止。

对性能和体验的影响：

| 属性 | 优点 | 缺点 |
|------|------|------|
| preload="none" | 节省带宽和内存 | 点击播放后可能需要等待缓冲 |
| preload="metadata" | 平衡，能显示首帧和时长 | 仍会有少量请求 |
| preload="auto" | 播放更流畅 | 消耗更多带宽，可能影响首屏 |
| autoplay | 自动吸引注意力 | 带声音自动播放被浏览器阻止，且可能浪费流量 |

最佳实践：
- 首屏非核心视频使用 `preload="none"` 或 `preload="metadata"`。
- 需要自动播放的静音视频使用 `autoplay muted playsinline`。
- 移动端注意 `playsinline` 属性，避免视频全屏播放打断体验。

**评分维度**：
- 能说明 preload 三个取值的含义（40%）
- 能说明 autoplay 的浏览器限制（30%）
- 能根据场景给出合理建议（30%）

**常见错误**：
- 认为 `preload="auto"` 一定会预加载完整视频。
- 认为设置 autoplay 就能在所有浏览器自动带声音播放。
- 忽略移动端 playsinline 的使用。

**延伸追问**：
- 如何检测浏览器是否阻止了自动播放？
- 预加载策略和 CDN 流量成本如何平衡？

**相关题目**：
- [FB-51-PE-A-010 视频播放卡顿如何排查和优化](#FB-51-PE-A-010)
- [FB-51-PE-P-021 图片和视频的前端压缩方案](#FB-51-PE-P-021)

**参考资源**：
- [MDN - HTMLMediaElement.preload](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/preload)
- [Google - Autoplay policy](https://developer.chrome.com/blog/autoplay/)

**口头回答版**：
> preload 控制视频预加载多少数据，none 是不预加载，metadata 只加载元数据，auto 让浏览器自己决定。autoplay 是自动播放，但现代浏览器基本只允许静音自动播放。所以要做自动播放，通常要写 autoplay muted playsinline。首屏不重要的视频我建议 preload="metadata"，能省带宽又能显示首帧。

---

<a id="FB-51-CO-B-007"></a>
### FB-51-CO-B-007：字幕文件 WebVTT 和 SRT 有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 Multimedia
**标签**：字幕、WebVTT、SRT、多语言、无障碍
**出现频率**：中频
**预计回答时长**：2-3 分钟

**题目描述**：
请对比 WebVTT 和 SRT 两种字幕文件格式，并说明前端如何为 video 标签添加字幕。

**参考答案**：

**SRT（SubRip Subtitle）**：
- 最古老的纯文本字幕格式之一。
- 结构简单：序号、时间码（`00:00:01,000 --> 00:00:03,000`）、字幕文本。
- 不支持样式、定位和元数据扩展。
- 浏览器原生不支持，需要前端解析后渲染。

**WebVTT（Web Video Text Tracks）**：
- W3C 标准，专为 Web 设计。
- 时间码使用点号分隔毫秒（`00:00:01.000 --> 00:00:03.000`）。
- 支持 `v` 标识说话人、`<c>` 样式类、`line` / `position` 定位、`region` 区域等。
- 浏览器原生支持，可通过 `<track>` 标签直接加载。

对比：

| 维度 | SRT | WebVTT |
|------|-----|--------|
| 浏览器原生支持 | 不支持 | 支持 |
| 样式与定位 | 不支持 | 支持 |
| 时间码分隔符 | 逗号 | 点号 |
| 适用场景 | 简单字幕、离线编辑 | Web 播放、复杂样式 |

前端添加字幕：

```html
<video controls>
  <source src="movie.mp4" type="video/mp4" />
  <track kind="subtitles" src="subtitle.vtt" srclang="zh" label="中文" default />
  <track kind="subtitles" src="subtitle-en.vtt" srclang="en" label="English" />
</video>
```

最佳实践：
- Web 场景优先使用 WebVTT，减少前端解析成本。
- 提供多语言字幕时，通过 `srclang` 和 `label` 区分。
- 使用 `kind="captions"` 表示带音效说明的字幕，提升无障碍体验。

**评分维度**：
- 能对比两种格式的时间码和样式支持（40%）
- 能说明 WebVTT 是浏览器原生标准（30%）
- 能写出 track 标签的基本用法（30%）

**常见错误**：
- 把 SRT 直接作为 track 标签的 src，期望浏览器原生渲染。
- 混淆 `kind="subtitles"` 和 `kind="captions"`。
- 忽略 `default` 属性的使用。

**延伸追问**：
- 如何自定义字幕样式？
- 如何实现字幕的实时翻译或双语显示？

**相关题目**：
- [FB-51-SC-P-022 支持多音轨切换的视频播放器](#FB-51-SC-P-022)
- [FB-51-SD-R-029 支持 DRM 的商业视频播放器安全架构](#FB-51-SD-R-029)

**参考资源**：
- [MDN - WebVTT](https://developer.mozilla.org/en-US/docs/Web/API/WebVTT_API)
- [W3C - WebVTT](https://www.w3.org/TR/webvtt1/)

**口头回答版**：
> SRT 和 WebVTT 都是字幕格式。SRT 结构简单，但浏览器不原生支持，也不支持样式和定位。WebVTT 是 W3C 标准，浏览器原生支持，能写样式、定位和区域。前端用 track 标签加载 WebVTT 就行，比如 `<track kind="subtitles" src="subtitle.vtt" srclang="zh" label="中文" default />`。

---

<a id="FB-51-CO-B-008"></a>
### FB-51-CO-B-008：多媒体内容的无障碍访问需要注意什么？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级 / 高级
**面试知识域**：51 Multimedia
**标签**：无障碍、a11y、字幕、键盘、屏幕阅读器
**出现频率**：中频
**预计回答时长**：3-5 分钟

**题目描述**：
请说明在网页中提供音视频内容时，应如何保障无障碍访问（Accessibility）。

**参考答案**：

多媒体无障碍的核心是让听障、视障、运动障碍用户都能感知和操作内容。

主要注意点：

1. **字幕（Captions）**：
   - 为所有有意义的音频内容提供同步字幕。
   - 使用 `<track kind="captions">` 而非仅 `subtitles`，captions 包含音效说明。

2. **键盘可操作**：
   - 播放、暂停、音量、进度条等控件必须可用键盘操作。
   - 自定义播放器要管理好 tabindex 和焦点状态。

3. **屏幕阅读器支持**：
   - 使用语义化标签和 ARIA 属性，如 `aria-label`、`aria-pressed`、`role="slider"`。
   - 视频状态变化时通过 `aria-live` 区域通知用户。

4. **高对比度与可缩放**：
   - 控件颜色对比度符合 WCAG 标准。
   - 字幕和控件字体大小应支持缩放。

5. **减少自动播放**：
   - 避免带声音的自动播放，尊重用户偏好。
   - 提供明显的播放/暂停控制。

6. **手势替代**：
   - 移动端触摸操作应提供键盘或语音替代方式。

示例：

```html
<video controls crossOrigin="anonymous">
  <source src="movie.mp4" type="video/mp4" />
  <track kind="captions" src="captions.vtt" srclang="zh" label="中文字幕" default />
</video>
```

最佳实践：
- 优先使用浏览器原生 `<video controls>`，它自带无障碍支持。
- 自定义播放器时，参考 WAI-ARIA 媒体播放器规范。

**评分维度**：
- 能提到字幕和 track 的使用（30%）
- 能提到键盘操作和焦点管理（30%）
- 能提到屏幕阅读器和 ARIA（20%）
- 能提到对比度和自动播放（20%）

**常见错误**：
- 只加 subtitles 不加 captions，忽略音效说明。
- 自定义播放器完全不用键盘事件。
- 认为原生 video 标签已经满足所有无障碍需求，忽略业务自定义控件的测试。

**延伸追问**：
- 如何测试自定义播放器的无障碍性？
- 语音朗读视频内容有哪些方案？

**相关题目**：
- [FB-51-CO-B-007 WebVTT 与 SRT 区别](#FB-51-CO-B-007)
- [FB-51-SD-R-030 多媒体前端平台质量评估](#FB-51-SD-R-030)

**参考资源**：
- [MDN - Web accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [W3C - Media Accessibility User Requirements](https://www.w3.org/TR/media-accessibility-reqs/)

**口头回答版**：
> 多媒体无障碍主要是让所有人都能用。要给视频加同步字幕，最好是用 kind="captions" 这样还能描述音效；播放控件要能用键盘操作；自定义控件要加 ARIA 标签让屏幕阅读器能读；颜色对比度要够；不要自动播放带声音的视频。优先用浏览器原生 video controls，它自带很多无障碍支持。


---

## 进阶题（8 道）{#advanced}

<a id="FB-51-CO-A-009"></a>
### FB-51-CO-A-009：HLS 的 m3u8 文件结构是怎样的？TS 分片的优势是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 Multimedia
**标签**：HLS、m3u8、TS、流媒体、自适应码率
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 HLS 中 m3u8 索引文件的基本结构，并解释为什么直播场景常用 TS 作为分片格式。

**参考答案**：

**m3u8 基本结构**：

```text
#EXTM3U
#EXT-X-VERSION:3
#EXT-X-TARGETDURATION:10
#EXT-X-MEDIA-SEQUENCE:0

#EXTINF:9.009,
segment_0.ts
#EXTINF:9.009,
segment_1.ts
#EXTINF:9.009,
segment_2.ts
#EXT-X-ENDLIST
```

关键标签说明：

| 标签 | 含义 |
|------|------|
| `#EXTM3U` | 文件头，表明是 m3u8 文件 |
| `#EXT-X-VERSION` | HLS 协议版本 |
| `#EXT-X-TARGETDURATION` | 最大分片时长（秒） |
| `#EXT-X-MEDIA-SEQUENCE` | 第一个分片的序号，直播时随时间递增 |
| `#EXTINF` | 当前分片的精确时长 |
| `#EXT-X-ENDLIST` | 点播文件结束标记，直播通常没有 |

主播放列表（多码率）：

```text
#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=800000,RESOLUTION=640x360
low.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=2800000,RESOLUTION=1280x720
high.m3u8
```

**TS 分片的优势**：

1. **自包含**：每个 TS 分片都包含完整的 PES 包头和音视频数据，可以从任意分片开始独立解码。
2. **容错性好**：某个分片损坏只影响该分片，不会导致后续无法播放。
3. **与广播标准兼容**：TS（Transport Stream）是 DVB/ATSC 数字电视标准，生态成熟。
4. **适合直播**：分片边界清晰，服务器可以边生成边下发。

现代演进：
- LL-HLS 开始使用 fMP4（fragmented MP4）分片以降低延迟。
- HLS CMAF 规范允许同一分片同时服务 HLS 和 DASH。

**评分维度**：
- 能说明 m3u8 基本标签含义（40%）
- 能解释多码率主播放列表的作用（20%）
- 能说明 TS 自包含、容错、适合直播的优势（40%）

**常见错误**：
- 认为 m3u8 本身包含视频数据（它只包含索引）。
- 混淆 `#EXT-X-TARGETDURATION` 和实际分片时长。
- 认为 HLS 只能用 TS，不知道 fMP4 也可以。

**延伸追问**：
- 直播 m3u8 和点播 m3u8 有什么区别？
- CMAF 如何统一 HLS 和 DASH 的分片？

**相关题目**：
- [FB-51-CO-B-002 HLS 和 DASH 基本原理](#FB-51-CO-B-002)
- [FB-51-FS-P-017 HLS 直播低延迟优化方案](#FB-51-FS-P-017)

**参考资源**：
- [Apple - HLS Authoring Specification](https://developer.apple.com/documentation/http_live_streaming/hls_authoring_specification_for_apple_devices)
- [RFC 8216 - HTTP Live Streaming](https://datatracker.ietf.org/doc/html/rfc8216)

**口头回答版**：
> m3u8 是 HLS 的索引文件，里面用 #EXTM3U 开头，#EXT-X-TARGETDURATION 表示最大分片时长，#EXT-X-MEDIA-SEQUENCE 表示第一个分片序号，#EXTINF 是每个分片的时长，#EXT-X-ENDLIST 表示点播结束。多码率时还有一个主播放列表，用 #EXT-X-STREAM-INF 列出不同码率的 m3u8。TS 分片的好处是自包含，每个分片都能独立解码，某个分片坏了不影响后面，所以特别适合直播。

---

<a id="FB-51-PE-A-010"></a>
### FB-51-PE-A-010：视频播放卡顿如何排查和优化？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 Multimedia
**标签**：卡顿、缓冲、性能优化、CDN、码率、缓冲区
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请描述视频播放卡顿的常见原因，以及前端可以从哪些方面进行排查和优化。

**参考答案**：

视频卡顿通常发生在下载、解码或渲染三个阶段。

**常见原因**：

1. **网络带宽不足**：
   - 码率超过可用带宽，导致下载速度跟不上播放速度。
   - CDN 节点距离远或回源慢。

2. **缓冲区耗尽**：
   - `buffered` 区间不足以支撑后续播放。
   - 首屏缓冲时间太短就强行播放。

3. **解码性能不足**：
   - 高分辨率或高码率视频在低端设备上软解压力大。
   - 浏览器不支持硬解，占用 CPU。

4. **渲染卡顿**：
   - 页面 JS 执行阻塞主线程。
   - 自定义播放器 UI 过度重绘。

**排查方法**：

```javascript
const video = document.querySelector('video');

// 查看已缓冲区间
console.log(video.buffered);

// 查看当前播放位置
console.log(video.currentTime);

// 查看网络状态
console.log(video.networkState);
console.log(video.readyState);

// 监听缓冲和等待事件
video.addEventListener('waiting', () => console.log('缓冲中，即将卡顿'));
video.addEventListener('stalled', () => console.log('下载停滞'));
video.addEventListener('playing', () => console.log('恢复播放'));
```

**优化方案**：

| 方向 | 措施 |
|------|------|
| 网络 | CDN 就近分发、P2P 加速、多码率自适应 |
| 码率 | 根据带宽动态切换清晰度 |
| 预加载 | 合理设置 preload，保证足够缓冲 |
| 解码 | 提供多种编码格式，优先使用设备硬解支持的格式 |
| 渲染 | 避免主线程阻塞，复杂 UI 用 requestAnimationFrame |
| 监控 | 采集 waiting、stalled、error 事件做埋点 |

最佳实践：
- 对长视频采用自适应码率（ABR）策略，如 BOLA、Throughput-based。
- 设置最小缓冲阈值，低于阈值时降级清晰度或暂停加载。

**评分维度**：
- 能从网络、缓冲、解码、渲染四个维度分析原因（40%）
- 能说出至少 3 种排查方法或事件（30%）
- 能给出具体优化措施（30%）

**常见错误**：
- 只关注网络，忽略解码和渲染瓶颈。
- 盲目提高预加载，导致首屏和流量成本增加。
- 不采集用户端真实数据，只依赖本地测试。

**延伸追问**：
- 如何设计自适应码率切换策略？
- 低端设备上如何降级视频清晰度？

**相关题目**：
- [FB-51-PE-B-006 video 标签 preload 和 autoplay](#FB-51-PE-B-006)
- [FB-51-SD-R-025 多协议播放器架构](#FB-51-SD-R-025)

**参考资源**：
- [MDN - HTMLMediaElement events](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement#events)
- [Google - Media buffering and playback](https://developer.android.com/media/media3/ui/playerview)

**口头回答版**：
> 视频卡顿一般有三个层面：网络下载慢、解码性能不够、渲染阻塞。排查时可以看 video.buffered 缓冲区、监听 waiting 和 stalled 事件。优化可以从 CDN 分发、多码率自适应、合理预加载、优先使用硬解格式、避免主线程阻塞这些方面入手。长视频最好用 ABR 自动根据带宽切换清晰度。

---

<a id="FB-51-CO-A-011"></a>
### FB-51-CO-A-011：WebRTC 建立连接的基本流程是什么？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 Multimedia
**标签**：WebRTC、RTC、P2P、信令、ICE、SDP
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请简述 WebRTC 建立点对点连接的主要流程，并说明信令服务器的作用。

**参考答案**：

WebRTC 建立连接主要分为三个步骤：媒体协商、网络发现和连接建立、数据传输。

**1. 获取本地媒体流**：

```javascript
const localStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
localStream.getTracks().forEach(track => pc.addTrack(track, localStream));
```

**2. 创建 RTCPeerConnection**：

```javascript
const pc = new RTCPeerConnection({
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
});
```

**3. 交换 SDP（媒体协商）**：

- 一方创建 Offer，设置本地描述（setLocalDescription）。
- 通过信令服务器发送 Offer 给对方。
- 对方设置远端描述（setRemoteDescription），创建 Answer。
- Answer 通过信令服务器返回，双方完成 SDP 交换。

**4. ICE 候选交换和网络穿透**：

- 双方通过 ICE 框架收集候选地址（host、srflx、relay）。
- STUN 用于获取公网地址，TURN 用于中继。
- 候选地址交换后，选择最优路径建立连接。

**5. 连接建立并传输数据**：

- 完成连接后，音视频数据通过 RTP/RTCP 传输。
- 数据通道（DataChannel）通过 SCTP 传输任意数据。

信令服务器的作用：
- 转发 Offer / Answer / ICE candidate。
- 本身不传输媒体数据，只负责协商阶段的消息中转。
- 常用 WebSocket 或 SSE 实现。

连接流程图：

```text
A                     信令服务器                     B
| createOffer          |                            |
| setLocalDescription  |                            |
|--------------------->|        offer               |
|                      |--------------------------->|
|                      |                            | setRemoteDescription
|                      |                            | createAnswer
|                      |        answer              |
|                      |<---------------------------|
| setRemoteDescription |                            |
| ICE candidate        |                            |
|--------------------->|      candidate             |
|                      |--------------------------->|
|                      |     candidate              |
|                      |<---------------------------|
|              建立 P2P 连接，直接传输媒体数据         |
```

最佳实践：
- 生产环境部署 TURN 服务器，保证对称型 NAT 也能连通。
- 使用 trickle ICE 实时交换候选，缩短连接建立时间。

**评分维度**：
- 能说明 SDP Offer/Answer 交换流程（35%）
- 能说明 ICE/STUN/TURN 的作用（35%）
- 能说明信令服务器只负责协商不传输媒体（30%）

**常见错误**：
- 认为信令服务器也传输媒体数据。
- 忽略 TURN 服务器在对称 NAT 下的必要性。
- 混淆 SDP 和 ICE candidate 的作用。

**延伸追问**：
- Trickle ICE 和 Vanilla ICE 有什么区别？
- WebRTC 如何保证音视频同步？

**相关题目**：
- [FB-51-CO-B-003 getUserMedia 获取摄像头麦克风](#FB-51-CO-B-003)
- [FB-51-PE-P-018 WebRTC 延迟抖动和拥塞控制](#FB-51-PE-P-018)

**参考资源**：
- [MDN - WebRTC API](https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API)
- [WebRTC.org - Getting Started](https://webrtc.org/getting-started/)

**口头回答版**：
> WebRTC 建立连接分几步：先 getUserMedia 拿到本地媒体流，加到 RTCPeerConnection 里；然后一方创建 Offer，通过信令服务器发给对方，对方回 Answer；同时双方收集 ICE candidate 也经信令交换。SDP 负责媒体协商，ICE 负责找网络通路，STUN 拿公网地址，TURN 做中继。最后媒体数据走 P2P 直连。信令服务器只传控制消息，不传媒体。

---

<a id="FB-51-CD-A-012"></a>
### FB-51-CD-A-012：用 Canvas 实现视频截图功能

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 Multimedia
**标签**：Canvas、视频截图、drawImage、toDataURL、crossOrigin
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请手写一个函数，接收 video 元素和期望的输出格式，返回当前帧的 Base64 图片数据。注意处理跨域和分辨率问题。

**参考答案**：

```javascript
function captureFrame(video, options = {}) {
  const {
    type = 'image/png',
    quality = 0.92,
    width = video.videoWidth,
    height = video.videoHeight,
  } = options;

  // 创建离屏 canvas
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // 绘制当前帧
  ctx.drawImage(video, 0, 0, width, height);

  // 输出 Base64
  return canvas.toDataURL(type, quality);
}
```

使用示例：

```javascript
const video = document.querySelector('video');

// 按原始分辨率截图
const full = captureFrame(video);

// 输出压缩后的 JPEG
const compressed = captureFrame(video, {
  type: 'image/jpeg',
  quality: 0.8,
  width: 640,
  height: 360,
});
```

跨域处理：

```html
<video src="https://cdn.example.com/video.mp4" crossOrigin="anonymous" controls></video>
```

如果视频资源没有配置 CORS，`toDataURL` 会抛出安全错误：

```text
SecurityError: The operation is insecure.
```

增强版：支持下载和 Blob 输出

```javascript
async function captureFrameAsBlob(video, options = {}) {
  const dataUrl = captureFrame(video, options);
  const res = await fetch(dataUrl);
  return res.blob();
}

function downloadFrame(video, filename = 'screenshot.png') {
  const dataUrl = captureFrame(video, { type: 'image/png' });
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  a.click();
}
```

最佳实践：
- 截图前检查 `video.readyState >= 2`（HAVE_CURRENT_DATA），确保有可用帧。
- 高清截图使用原始 `videoWidth/videoHeight`，避免被 CSS 尺寸影响。
- 跨域视频务必配置 CORS 并使用 `crossOrigin="anonymous"`。

**评分维度**：
- 能写出 drawImage + toDataURL 核心逻辑（40%）
- 能处理分辨率参数（20%）
- 能说明跨域问题和解决方案（20%）
- 能补充下载或 Blob 输出（20%）

**常见错误**：
- 使用 CSS 宽高设置 canvas，导致截图变形。
- 忽略跨域，导致安全错误。
- 在视频尚未加载完成时调用截图。

**延伸追问**：
- 如何截出不带控件和叠加层的纯净视频帧？
- 如果需要批量截图，如何优化性能？

**相关题目**：
- [FB-51-CO-B-004 Canvas 绘制视频帧](#FB-51-CO-B-004)
- [FB-51-CD-P-020 requestVideoFrameCallback 精确帧处理](#FB-51-CD-P-020)

**参考资源**：
- [MDN - HTMLCanvasElement.toDataURL](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toDataURL)
- [MDN - CORS settings attributes](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/crossorigin)

**口头回答版**：
> 视频截图就是创建一个 canvas，把 video 当前帧 drawImage 上去，然后调用 canvas.toDataURL 拿到 Base64。要注意 canvas 的宽高用 video.videoWidth 和 video.videoHeight，保证分辨率正确。如果视频跨域，要给 video 标签加 crossOrigin="anonymous"，并且 CDN 要配 CORS，否则 toDataURL 会报安全错误。还可以封装成下载功能。

---

<a id="FB-51-CO-A-013"></a>
### FB-51-CO-A-013：MediaRecorder API 如何录制音视频？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 Multimedia
**标签**：MediaRecorder、录制、Blob、MediaStream、WebM
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 MediaRecorder API 的基本用法，并写出从 MediaStream 录制音视频并导出 Blob 的代码。

**参考答案**：

`MediaRecorder` 用于将 `MediaStream` 录制成 Blob 数据，常用于前端录制摄像头、屏幕或音频。

基本流程：

```javascript
let mediaRecorder;
let recordedChunks = [];

async function startRecording() {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: true,
    audio: true,
  });

  mediaRecorder = new MediaRecorder(stream, {
    mimeType: 'video/webm;codecs=vp9,opus',
  });

  mediaRecorder.ondataavailable = (event) => {
    if (event.data.size > 0) {
      recordedChunks.push(event.data);
    }
  };

  mediaRecorder.onstop = () => {
    const blob = new Blob(recordedChunks, { type: 'video/webm' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'recording.webm';
    a.click();
    URL.revokeObjectURL(url);
  };

  mediaRecorder.start(1000); // 每秒触发一次 ondataavailable
}

function stopRecording() {
  mediaRecorder.stop();
  mediaRecorder.stream.getTracks().forEach(track => track.stop());
}
```

常用事件：

| 事件 | 触发时机 |
|------|---------|
| `ondataavailable` | 有数据可用时触发 |
| `onstop` | 录制停止时触发 |
| `onpause` / `onresume` | 暂停/恢复录制 |
| `onerror` | 录制出错 |

常用 MIME Type：
- `video/webm;codecs=vp9,opus`
- `video/webm;codecs=vp8,opus`
- `video/mp4`（部分浏览器支持）

可通过 `MediaRecorder.isTypeSupported()` 检测支持情况：

```javascript
if (MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus')) {
  // 使用 VP9
}
```

最佳实践：
- 录制前调用 `isTypeSupported` 做兼容性降级。
- 根据场景选择合理的 `timeslice`，避免内存中堆积过多数据。
- 停止录制后释放所有 track，关闭摄像头/麦克风。

**评分维度**：
- 能写出 MediaRecorder 创建和事件处理（40%）
- 能说明 ondataavailable 和 onstop 的作用（30%）
- 能提到 mimeType 兼容性和 isTypeSupported（30%）

**常见错误**：
- 不释放 stream track，导致设备持续占用。
- 使用浏览器不支持的 mimeType 直接 new MediaRecorder。
- 把每次 ondataavailable 的数据都转成 Blob，导致性能问题。

**延伸追问**：
- 如何实现录制暂停和恢复？
- MediaRecorder 和 Canvas 录制有什么区别？

**相关题目**：
- [FB-51-CO-B-003 getUserMedia 获取摄像头麦克风](#FB-51-CO-B-003)
- [FB-51-SD-R-027 浏览器端音视频剪辑工具架构](#FB-51-SD-R-027)

**参考资源**：
- [MDN - MediaRecorder](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder)
- [MDN - MediaStream Recording API](https://developer.mozilla.org/en-US/docs/Web/API/MediaStream_Recording_API)

**口头回答版**：
> MediaRecorder 用来把 MediaStream 录成 Blob。用法是先拿到 getUserMedia 的 stream，然后 new MediaRecorder(stream, { mimeType: 'video/webm;codecs=vp9,opus' })。监听 ondataavailable 收集数据块，onstop 时把所有块合并成 Blob，再用 URL.createObjectURL 生成下载链接。要注意浏览器支持哪些 mimeType，可以用 MediaRecorder.isTypeSupported 检测。录完一定要停止 track 释放设备。

---

<a id="FB-51-CO-A-014"></a>
### FB-51-CO-A-014：Web Audio API 如何处理音频可视化？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 Multimedia
**标签**：Web Audio、可视化、AnalyserNode、FFT、频谱
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何使用 Web Audio API 获取音频的频率数据，并在 Canvas 上绘制频谱图。

**参考答案**：

音频可视化的核心是使用 `AnalyserNode` 提取时域或频域数据，然后在 Canvas 上绘制。

基本流程：

```javascript
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
const audioElement = document.querySelector('audio');

// 创建源节点
const source = audioCtx.createMediaElementSource(audioElement);

// 创建分析节点
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 256;

// 连接：源 -> 分析器 -> 输出
source.connect(analyser);
analyser.connect(audioCtx.destination);
```

绘制频谱：

```javascript
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');
const bufferLength = analyser.frequencyBinCount; // fftSize / 2
const dataArray = new Uint8Array(bufferLength);

function draw() {
  requestAnimationFrame(draw);

  analyser.getByteFrequencyData(dataArray);

  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const barWidth = (canvas.width / bufferLength) * 2.5;
  let barHeight;
  let x = 0;

  for (let i = 0; i < bufferLength; i++) {
    barHeight = dataArray[i] / 255 * canvas.height;
    ctx.fillStyle = `rgb(${barHeight + 100}, 50, 50)`;
    ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
    x += barWidth + 1;
  }
}

audioElement.addEventListener('play', () => {
  audioCtx.resume();
  draw();
});
```

关键 API：

| 方法 | 说明 |
|------|------|
| `getByteFrequencyData` | 获取频域数据，范围 0-255 |
| `getFloatFrequencyData` | 获取频域数据，单位为 dB |
| `getByteTimeDomainData` | 获取时域波形数据 |
| `getFloatTimeDomainData` | 获取时域波形浮点数据 |

`fftSize` 说明：
- 值越大，频谱分辨率越高，但时间精度越低。
- 必须是 2 的幂次方，如 256、512、1024、2048。
- `frequencyBinCount = fftSize / 2`。

最佳实践：
- 在 `requestAnimationFrame` 中绘制，和屏幕刷新同步。
- 音频播放前需要用户交互恢复 AudioContext。
- 低频到高频的数据按 index 递增，可据此做分频色彩映射。

**评分维度**：
- 能写出 AnalyserNode 创建和连接（40%）
- 能用 getByteFrequencyData 获取数据（30%）
- 能在 Canvas 上绘制频谱（30%）

**常见错误**：
- 忘记调用 audioCtx.resume()，导致没有声音。
- fftSize 设置不是 2 的幂次方。
- 没有连接 analyser 到 destination，导致只有可视化没有声音。

**延伸追问**：
- 如何实现波形图而不是频谱图？
- 可视化性能差时如何优化？

**相关题目**：
- [FB-51-CO-B-005 AudioContext 是什么](#FB-51-CO-B-005)
- [FB-51-FS-P-023 AudioWorklet 与 ScriptProcessorNode](#FB-51-FS-P-023)

**参考资源**：
- [MDN - AnalyserNode](https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode)
- [MDN - Visualizations with Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API/Visualizations_with_Web_Audio_API)

**口头回答版**：
> 音频可视化要用 AnalyserNode。先创建 AudioContext，把 audio 元素用 createMediaElementSource 接到分析节点上，再连到 destination。分析节点设置 fftSize 决定频谱精度，然后用 getByteFrequencyData 拿到 0 到 255 的频率数据，在 requestAnimationFrame 里用 Canvas 画成柱状图。记得用户交互后调用 audioCtx.resume()，不然没声音。

---

<a id="FB-51-CO-A-015"></a>
### FB-51-CO-A-015：内容保护 DRM 在前端有哪些常见方案？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 Multimedia
**标签**：DRM、内容保护、Widevine、FairPlay、PlayReady
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端视频内容保护中 DRM 的基本概念，以及常见的浏览器端 DRM 方案。

**参考答案**：

DRM（Digital Rights Management，数字版权管理）用于保护数字内容不被未授权复制、传播或播放。前端 DRM 的核心是加密视频流，并通过许可证服务器控制解密密钥的分发。

浏览器端 DRM 标准：

**EME（Encrypted Media Extensions）**：
- W3C 标准 API，允许 Web 应用与内容解密模块（CDM）交互。
- `navigator.requestMediaKeySystemAccess()` 用于检测和选择 CDM。
- 不直接处理解密，由浏览器内置的 CDM 完成。

常见 DRM 方案：

| 方案 | 厂商 | 支持平台 | 关键系统 |
|------|------|---------|---------|
| Widevine | Google | Chrome、Firefox、Android | Widevine CDM |
| FairPlay | Apple | Safari、iOS、tvOS | FairPlay Streaming |
| PlayReady | Microsoft | Edge、Windows、Xbox | PlayReady CDM |

前端基本流程：

```javascript
const config = [{
  initDataTypes: ['cenc'],
  audioCapabilities: [{ contentType: 'audio/mp4;codecs="mp4a.40.2"' }],
  videoCapabilities: [{ contentType: 'video/mp4;codecs="avc1.42E01E"' }],
}];

const access = await navigator.requestMediaKeySystemAccess('com.widevine.alpha', config);
const keys = await access.createMediaKeys();
```

加密流程：

```text
原始视频 -> 加密打包（CENC/Common Encryption）-> 分发加密流
播放器请求许可证 -> 许可证服务器验证用户权限 -> 返回解密密钥
CDM 解密 -> 解码渲染
```

最佳实践：
- 使用 DASH / HLS 配合 CENC 通用加密，实现一套内容多 DRM 分发。
- 对许可证请求做用户身份校验和防止共享。
- 结合 HTTPS、CORS、Token 验证增强安全性。

**评分维度**：
- 能说明 DRM 通过加密和许可证保护内容（30%）
- 能列举 Widevine/FairPlay/PlayReady 三种方案及平台（40%）
- 能说明 EME API 的作用（30%）

**常见错误**：
- 认为前端 JS 直接持有解密密钥。
- 混淆 DRM 和简单防盗链（Referer、Token）。
- 认为一种 DRM 可以覆盖所有浏览器。

**延伸追问**：
- DRM 和 CENC 通用加密有什么关系？
- 如何防止录屏和浏览器开发者工具抓取？

**相关题目**：
- [FB-51-CO-P-019 Widevine/FairPlay/PlayReady 对比](#FB-51-CO-P-019)
- [FB-51-SD-R-029 支持 DRM 的商业视频播放器安全架构](#FB-51-SD-R-029)

**参考资源**：
- [MDN - Encrypted Media Extensions](https://developer.mozilla.org/en-US/docs/Web/API/Encrypted_Media_Extensions_API)
- [W3C - EME](https://www.w3.org/TR/encrypted-media/)

**口头回答版**：
> DRM 就是数字版权管理，保护视频不被随便下载或传播。浏览器里通过 EME 标准和 CDM 内容解密模块来工作。常见的方案有 Google 的 Widevine 支持 Chrome 和 Android，Apple 的 FairPlay 支持 Safari 和 iOS，Microsoft 的 PlayReady 支持 Edge 和 Windows。视频流是加密的，播放器通过许可证服务器拿到密钥才能解密播放，密钥不会直接暴露给前端 JS。

---

<a id="FB-51-CO-A-016"></a>
### FB-51-CO-A-016：Web Codecs API 解决了什么问题？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级 / 专家
**面试知识域**：51 Multimedia
**标签**：Web Codecs、编解码、VideoFrame、EncodedVideoChunk、低延迟
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 Web Codecs API 的作用，以及它相比传统 video 标签和 MSE 的优势。

**参考答案**：

Web Codecs API 是一组浏览器底层 API，允许 Web 应用直接访问系统的音视频编解码器，进行编码、解码、图像格式转换等操作。

核心接口：

| 接口 | 作用 |
|------|------|
| `VideoDecoder` | 解码压缩视频帧为 `VideoFrame` |
| `VideoEncoder` | 把 `VideoFrame` 编码为压缩数据 |
| `AudioDecoder` / `AudioEncoder` | 音频编解码 |
| `EncodedVideoChunk` / `EncodedAudioChunk` | 表示已编码的数据块 |
| `VideoFrame` | 表示一帧解码后的图像，可绘制到 Canvas |

相比 `<video>` 和 MSE 的优势：

1. **低延迟**：
   - 不经过播放器缓冲和 demuxer 的完整管线，可直接控制每一帧。
   - 适合云游戏、视频编辑、实时处理。

2. **细粒度控制**：
   - 可以逐帧解码、编码、处理。
   - 支持把 `VideoFrame` 直接传入 WebGL、Canvas、WebRTC。

3. **灵活性**：
   - 不依赖容器格式，可直接处理裸码流。
   - 支持自定义协议和私有封装。

基本解码示例：

```javascript
const decoder = new VideoDecoder({
  output: (frame) => {
    ctx.drawImage(frame, 0, 0);
    frame.close();
  },
  error: (e) => console.error(e),
});

decoder.configure({ codec: 'avc1.42E01E' });
decoder.decode(new EncodedVideoChunk({
  type: 'key',
  timestamp: 0,
  data: encodedData,
}));
```

最佳实践：
- 使用 `VideoFrame.close()` 及时释放资源，避免内存泄漏。
- 生产环境注意浏览器支持度，Chrome 86+ 开始支持。
- 结合 WebTransport 或 WebRTC 可实现超低延迟传输。

**评分维度**：
- 能说明 Web Codecs 提供底层编解码能力（35%）
- 能列举 VideoDecoder/VideoEncoder 等核心接口（35%）
- 能对比 video/MSE 说明低延迟和细粒度控制优势（30%）

**常见错误**：
- 认为 Web Codecs 可以替代 video 标签的所有场景。
- 忘记关闭 VideoFrame 导致内存泄漏。
- 忽略浏览器兼容性和安全上下文要求。

**延伸追问**：
- Web Codecs 和 WebAssembly 软解相比有什么优劣？
- Web Codecs 在云游戏场景如何配合 WebTransport 使用？

**相关题目**：
- [FB-51-CD-P-020 requestVideoFrameCallback 精确帧处理](#FB-51-CD-P-020)
- [FB-51-SD-R-026 低延迟直播系统前端方案](#FB-51-SD-R-026)

**参考资源**：
- [MDN - Web Codecs API](https://developer.mozilla.org/en-US/docs/Web/API/WebCodecs_API)
- [W3C - WebCodecs](https://www.w3.org/TR/webcodecs/)

**口头回答版**：
> Web Codecs API 让前端可以直接调用系统的音视频编解码器，比如 VideoDecoder、VideoEncoder。相比 video 标签和 MSE，它能逐帧控制解码和编码，延迟更低，适合云游戏、视频编辑这些场景。解码出来的 VideoFrame 可以直接画到 Canvas 或 WebGL 上。用完记得 close 释放，不然容易内存泄漏。


---

## 深入题（8 道）{#proficient}

<a id="FB-51-FS-P-017"></a>
### FB-51-FS-P-017：HLS 直播低延迟优化方案（LL-HLS）的原理是什么？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：LL-HLS、低延迟直播、HLS、fMP4、CMAF
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请解释 HLS 直播延迟高的原因，以及 LL-HLS 如何通过协议优化降低延迟。

**参考答案**：

**传统 HLS 直播延迟高的原因**：

1. **分片时长较大**：
   - 传统 HLS 推荐分片时长 6-10 秒。
   - 播放器通常需要缓存 3 个分片才开始播放，延迟可达 18-30 秒。

2. **分片完全生成后才能下载**：
   - 播放器必须等待整个 TS 分片生成并上传到 CDN 后才能下载。
   - 这个等待时间直接累加到延迟中。

3. **m3u8 更新频率低**：
   - 播放器按固定间隔轮询 m3u8，新分片信息不能即时获取。

**LL-HLS（Low-Latency HLS）优化原理**：

1. **更短的分片 / 部分分片（Partial Segment）**：
   - 分片可以继续细分为多个 Partial Segment，每个约 200ms-1s。
   - 播放器无需等待完整分片生成，可以边生成边下载。

2. **阻塞式 m3u8 加载（Blocking Playlist Reload）**：
   - 播放器请求 m3u8 时，服务器保持连接阻塞，直到有新分片信息才返回。
   - 减少轮询空转，更快拿到最新分片。

3. **预加载提示（Preload Hints）**：
   - m3u8 中通过 `#EXT-X-PRELOAD-HINT` 预告即将生成的分片。
   - 播放器可以提前发起 HTTP 请求，分片一生成即可下载。

4. **报道分片（Report）**：
   - 服务器主动推送分片生成事件，减少轮询延迟。

5. **使用 fMP4 替代 TS**：
   - fMP4 更适合低延迟场景，与 CMAF 标准兼容，可同时服务 HLS 和 DASH。

LL-HLS m3u8 示例片段：

```text
#EXTM3U
#EXT-X-VERSION:10
#EXT-X-TARGETDURATION:4
#EXT-X-PART-INF:PART-TARGET=0.5

#EXT-X-PART:DURATION=0.5,URI="segment0_part0.m4s"
#EXT-X-PART:DURATION=0.5,URI="segment0_part1.m4s"
#EXTINF:1.0,
segment0.m4s

#EXT-X-PRELOAD-HINT:TYPE=PART,URI="segment0_part2.m4s"
```

延迟对比：

| 方案 | 典型延迟 |
|------|---------|
| 传统 HLS | 10-30 秒 |
| LL-HLS | 2-8 秒 |
| WebRTC / WebTransport | < 1 秒 |

最佳实践：
- 对端侧播放器使用支持 LL-HLS 的库，如 hls.js 1.0+、Video.js 7+。
- 服务端需要支持阻塞加载和快速生成 Partial Segment。
- 极低延迟场景考虑 WebRTC 或 WebTransport 替代 HLS。

**评分维度**：
- 能分析传统 HLS 延迟高的原因（30%）
- 能说明 Partial Segment、Blocking Reload、Preload Hint 三个核心机制（40%）
- 能对比 LL-HLS 和其他低延迟方案的延迟量级（30%）

**常见错误**：
- 认为 LL-HLS 只是缩短分片时长。
- 忽略服务端需要支持阻塞加载和新 m3u8 语义。
- 认为 LL-HLS 可以替代 WebRTC 做超低延迟互动直播。

**延伸追问**：
- LL-HLS 和 LL-DASH 有什么异同？
- 阻塞式 m3u8 加载对服务端连接数有什么影响？

**相关题目**：
- [FB-51-CO-A-009 HLS 的 m3u8 文件结构](#FB-51-CO-A-009)
- [FB-51-SD-R-026 低延迟直播系统前端方案](#FB-51-SD-R-026)

**参考资源**：
- [Apple - HLS Authoring Specification](https://developer.apple.com/documentation/http_live_streaming/hls_authoring_specification_for_apple_devices)
- [hls.js - Low-Latency HLS](https://github.com/video-dev/hls.js/blob/master/docs/API.md#low-latency-mode)

**口头回答版**：
> 传统 HLS 延迟高主要是因为分片长，播放器要等 3 个分片才开始播，而且必须等整个分片生成好才能下载。LL-HLS 把分片再切成 Partial Segment，大概几百毫秒一个，播放器不用等完整分片；同时用阻塞式 m3u8 加载，服务器有新分片再返回，减少轮询；还有 Preload Hint 让播放器提前请求。配合 fMP4 可以把延迟降到 2 到 8 秒。但要超低延迟，比如互动直播，还是 WebRTC 更合适。

---

<a id="FB-51-PE-P-018"></a>
### FB-51-PE-P-018：WebRTC 中的延迟、抖动和拥塞控制如何实现？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：WebRTC、延迟、抖动、拥塞控制、JitterBuffer、GCC
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请深入说明 WebRTC 中影响实时音视频质量的关键因素（延迟、抖动、丢包），以及前端/端侧如何配合进行拥塞控制和优化。

**参考答案**：

WebRTC 实时音视频质量主要受三个网络指标影响：

1. **延迟（Latency）**：
   - 端到端音频/视频传输时间。
   - 目标通常 < 400ms，互动场景 < 200ms。

2. **抖动（Jitter）**：
   - 数据包到达时间的不稳定。
   - 需要通过 Jitter Buffer 吸收抖动，平滑播放。

3. **丢包（Packet Loss）**：
   - 网络拥塞或链路质量差导致数据包丢失。
   - WebRTC 使用 NACK、FEC、PLC 等机制恢复。

**关键技术机制**：

**Jitter Buffer（抖动缓冲区）**：
- 接收端缓存一定数量的音频/视频包，等齐后再播放。
- 缓冲越大，抗抖动能力越强，但延迟越大。
- WebRTC 会动态调整 Jitter Buffer 大小。

**拥塞控制（Congestion Control）**：
- WebRTC 使用 GCC（Google Congestion Control）算法。
- 结合延迟梯度（delay-based）和丢包（loss-based）两种信号估计带宽。
- 根据带宽动态调整编码码率和分辨率。

```text
发送端 -> 探测网络 -> 接收端反馈 TMMBR/REMB/Transport-CC -> 发送端调整码率
```

**前向纠错 FEC 与丢包重传 NACK**：
- FEC：发送冗余数据，少量丢包可自行恢复。
- NACK：接收端发现丢包后请求重传。
- PLC（Packet Loss Concealment）：音频丢包时插值补偿。

**前端可做的优化**：

| 方向 | 措施 |
|------|------|
| 采集 | 降低分辨率、帧率，减少上行码率 |
| 编码 | 使用动态码率，配合拥塞控制反馈 |
| 渲染 | 合理设置 Jitter Buffer，平衡延迟与流畅 |
| 网络 | 部署边缘 TURN，优化路由 |
| 体验 | 弱网时降级为音频优先、降低分辨率 |

最佳实践：
- 使用 `RTCRtpSender.setParameters` 动态调整编码参数。
- 通过 `getStats()` 获取实时统计信息，监控延迟、抖动、丢包。

```javascript
const stats = await pc.getStats();
stats.forEach(report => {
  if (report.type === 'inbound-rtp') {
    console.log('packetLoss:', report.packetsLost / report.packetsReceived);
    console.log('jitter:', report.jitter);
  }
});
```

**评分维度**：
- 能分析延迟、抖动、丢包的影响（30%）
- 能说明 Jitter Buffer 和 GCC 拥塞控制原理（35%）
- 能列举 FEC/NACK/PLC 等恢复机制（20%）
- 能通过 getStats 做监控（15%）

**常见错误**：
- 认为 WebRTC 的延迟只由网络决定，忽略编解码和缓冲区延迟。
- 把 Jitter Buffer 调得过大，导致延迟增加。
- 弱网时不做任何降级，导致卡顿和花屏。

**延伸追问**：
- SVC（可伸缩视频编码）在 WebRTC 弱网中有什么作用？
- Simulcast 和单流自适应有什么区别？

**相关题目**：
- [FB-51-CO-A-011 WebRTC 建立连接的基本流程](#FB-51-CO-A-011)
- [FB-51-SD-R-026 低延迟直播系统前端方案](#FB-51-SD-R-026)

**参考资源**：
- [WebRTC.org - Congestion Control](https://webrtc.googlesource.com/src/+/refs/heads/main/modules/congestion_controller/)
- [RFC 8698 - Test Cases for Evaluating RCC](https://datatracker.ietf.org/doc/html/rfc8698)

**口头回答版**：
> WebRTC 里影响质量的主要有三个：延迟、抖动、丢包。延迟是端到端传输时间；抖动是包到达时间不稳定，需要用 Jitter Buffer 吸收；丢包要靠 FEC 冗余、NACK 重传、PLC 插值来恢复。拥塞控制主要用 GCC 算法，结合延迟变化和丢包情况估计带宽，然后动态调整码率。前端可以通过 getStats 监控这些指标，弱网时降分辨率、降帧率，甚至优先保音频。

---

<a id="FB-51-CO-P-019"></a>
### FB-51-CO-P-019：Widevine、FairPlay、PlayReady 三种 DRM 方案有什么区别？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：DRM、Widevine、FairPlay、PlayReady、EME、CDM
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比 Widevine、FairPlay、PlayReady 三种主流 DRM 方案，包括支持平台、安全级别和前端接入方式。

**参考答案**：

三种 DRM 分别对应 Google、Apple、Microsoft 的生态系统，浏览器端都通过 EME 与 CDM 交互。

| 维度 | Widevine | FairPlay | PlayReady |
|------|----------|----------|-----------|
| 厂商 | Google | Apple | Microsoft |
| 主要平台 | Chrome、Firefox、Android、Android TV | Safari、iOS、macOS、tvOS | Edge、Windows、Xbox、部分 Smart TV |
| EME Key System | `com.widevine.alpha` | `com.apple.fps.1_0` | `com.microsoft.playready` |
| CDM | Widevine CDM | FairPlay Streaming | PlayReady CDM |
| 安全级别 | L1（硬件解密）、L2（软件解密）、L3 | 硬件安全 + SPC 证书 | SL2000、SL3000 等 |
| 流媒体格式 | DASH / HLS + CENC | HLS + SAMPLE-AES | DASH / HLS + CENC |
| 许可证服务器 | 自建或第三方 | Apple FPS Server | 自建或 Azure |

**安全级别说明**：

- **Widevine L1**：解密和渲染都在 TEE（可信执行环境）中，安全性最高。
- **Widevine L2**：解密在 TEE，渲染在普通环境。
- **Widevine L3**：纯软件解密，安全性最低，但兼容性最好。

**前端接入差异**：

**Widevine**：
- 使用标准 EME 流程。
- 许可证请求直接发往许可证服务器。

```javascript
const access = await navigator.requestMediaKeySystemAccess('com.widevine.alpha', config);
const keys = await access.createMediaKeys();
```

**FairPlay**：
- 需要额外处理 SPC（Server Playback Context）和 CKC（Content Key Context）。
- 需要向 Apple 申请 FPS 证书。
- 通常配合 HLS + SAMPLE-AES。

**PlayReady**：
- Edge 原生支持 PlayReady。
- 许可证请求格式为 PlayReady Object。
- 常与 Windows / Xbox 生态结合。

最佳实践：
- 商业视频平台通常同时集成三种 DRM，根据浏览器选择对应方案。
- 使用 Shaka Player、Bitmovin、THEOplayer 等播放器简化多 DRM 接入。
- 对 L3 设备进行风险提示或限制高清内容播放。

**评分维度**：
- 能对应三个方案到各自厂商和主要平台（30%）
- 能说明 Key System 和安全级别差异（30%）
- 能说明 FairPlay 需要额外证书和 SPC/CKC 流程（20%）
- 能给出多 DRM 同时接入的建议（20%）

**常见错误**：
- 认为只要集成一种 DRM 就能覆盖所有浏览器。
- 混淆 CENC 通用加密和各家 DRM 的关系。
- 忽略不同安全级别对高清内容的限制。

**延伸追问**：
- 如何判断当前浏览器支持哪种 DRM？
- DRM 和 ClearKey 有什么区别？

**相关题目**：
- [FB-51-CO-A-015 前端 DRM 常见方案](#FB-51-CO-A-015)
- [FB-51-SD-R-029 支持 DRM 的商业视频播放器安全架构](#FB-51-SD-R-029)

**参考资源**：
- [Google - Widevine](https://www.widevine.com/)
- [Apple - FairPlay Streaming](https://developer.apple.com/streaming/fps/)
- [Microsoft - PlayReady](https://learn.microsoft.com/en-us/playready/)

**口头回答版**：
> 三种 DRM 分别对应三个大厂。Widevine 是 Google 的，支持 Chrome、Firefox、Android；FairPlay 是 Apple 的，支持 Safari、iOS、tvOS；PlayReady 是微软的，支持 Edge、Windows、Xbox。浏览器里都通过 EME 和各自的 CDM 交互。Widevine 分 L1、L2、L3 安全级别，L1 是硬件解密最安全。FairPlay 接入最麻烦，要向 Apple 申请证书，处理 SPC 和 CKC。商业平台一般要三种都接，根据浏览器自动选择。

---

<a id="FB-51-CD-P-020"></a>
### FB-51-CD-P-020：如何用 requestVideoFrameCallback 实现精确的视频帧处理？

**题型**：手写代码题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：requestVideoFrameCallback、RVFC、帧同步、Canvas、性能优化
**出现频率**：中频
**预计回答时长**：5-10 分钟

**题目描述**：
请说明 `requestVideoFrameCallback`（RVFC）的作用，并写出用它实现视频帧精准同步绘制的代码。

**参考答案**：

`requestVideoFrameCallback` 是 `<video>` 元素的专用回调，它在视频帧实际提交给合成器时触发，比 `requestAnimationFrame` 更准确。

与 `requestAnimationFrame` 的区别：

| 维度 | requestAnimationFrame | requestVideoFrameCallback |
|------|----------------------|---------------------------|
| 触发时机 | 显示器刷新 | 视频帧提交 |
| 同步对象 | 显示器 | 视频帧率 |
| 回调参数 | DOMHighResTimeStamp | metadata（含 mediaTime、presentedFrames 等） |
| 丢帧感知 | 无 | 可获取 presentedFrames、expectedDisplayTime |
| 适用场景 | 一般动画 | 视频帧处理、特效、字幕同步 |

基本用法：

```javascript
const video = document.querySelector('video');
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

function drawFrame(now, metadata) {
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // 精准字幕同步：metadata.mediaTime 表示当前帧的媒体时间
  renderSubtitle(metadata.mediaTime);

  // 继续请求下一帧
  video.requestVideoFrameCallback(drawFrame);
}

video.requestVideoFrameCallback(drawFrame);
```

metadata 字段：

```javascript
{
  mediaTime: 12.345,        // 当前帧媒体时间
  presentedFrames: 370,     // 已呈现帧数
  expectedDisplayTime: ..., // 预计显示时间
  width: 1920,              // 帧宽
  height: 1080,             // 帧高
}
```

结合 Canvas 做滤镜处理：

```javascript
function processFrame(now, metadata) {
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  // 获取像素数据做处理
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  applyGrayscale(imageData.data);
  ctx.putImageData(imageData, 0, 0);

  video.requestVideoFrameCallback(processFrame);
}
```

最佳实践：
- 视频帧处理优先使用 RVFC，避免 rAF 和视频帧率不匹配导致的重复绘制或丢帧。
- 对像素级处理使用 WebGL / WebGPU 比 2D Canvas getImageData 性能更好。
- 注意浏览器支持度：Chrome 83+、Edge 83+、部分 Firefox。

**评分维度**：
- 能说明 RVFC 相比 rAF 的帧同步优势（30%）
- 能写出 requestVideoFrameCallback 循环绘制（40%）
- 能利用 metadata.mediaTime 做同步处理（30%）

**常见错误**：
- 在 rAF 中做视频帧处理，导致和实际视频帧不同步。
- 忽略 RVFC 的浏览器兼容性。
- 在回调中做大量同步计算，阻塞下一帧。

**延伸追问**：
- RVFC 和 HTMLVideoElement.requestVideoFrameCallback 与 Web Codecs 的 VideoFrame 如何配合？
- 如何检测和处理 RVFC 丢帧？

**相关题目**：
- [FB-51-CO-B-004 Canvas 绘制视频帧](#FB-51-CO-B-004)
- [FB-51-CO-A-016 Web Codecs API](#FB-51-CO-A-016)

**参考资源**：
- [W3C - requestVideoFrameCallback](https://wicg.github.io/video-rvfc/)
- [Chrome Developers - requestVideoFrameCallback](https://developer.chrome.com/blog/requestvideoframecallback/)

**口头回答版**：
> requestVideoFrameCallback 是 video 元素专用的回调，比 requestAnimationFrame 更准，因为它是在视频帧真正要显示的时候触发，回调里还能拿到 metadata，比如 mediaTime 当前帧时间、presentedFrames 已显示帧数。用它来做 Canvas 绘制、字幕同步、滤镜处理都很合适。用法就是 video.requestVideoFrameCallback(drawFrame)，在回调里继续请求下一帧。

---

<a id="FB-51-PE-P-021"></a>
### FB-51-PE-P-021：图片和视频的前端压缩方案对比？

**题型**：性能优化题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：图片压缩、视频压缩、Canvas、WebP、ffmpeg.wasm、上传优化
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比前端图片压缩和视频压缩的常见方案，说明各自的实现方式、优缺点和适用场景。

**参考答案**：

**图片压缩方案**：

| 方案 | 实现方式 | 优点 | 缺点 |
|------|---------|------|------|
| Canvas 压缩 | drawImage 后 toBlob/toDataURL | 浏览器原生，兼容好 | 格式受限，质量不可控 |
| WebP 编码 | canvas.toBlob('image/webp') | 压缩率高 | 部分浏览器不支持 |
| 第三方库 | compressorjs、browser-image-compression | 功能丰富 | 增加包体积 |
| Web Worker | 在 Worker 中处理 | 不阻塞主线程 | 通信有开销 |

Canvas 压缩示例：

```javascript
function compressImage(file, maxWidth = 1280, quality = 0.8) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const scale = Math.min(1, maxWidth / img.width);
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(resolve, 'image/jpeg', quality);
    };
    img.src = URL.createObjectURL(file);
  });
}
```

**视频压缩方案**：

| 方案 | 实现方式 | 优点 | 缺点 |
|------|---------|------|------|
| Canvas + MediaRecorder | 抽帧后用 Canvas 绘制再录制 | 纯前端 | 画质损失大、速度慢 |
| ffmpeg.wasm | WebAssembly 版 FFmpeg | 功能强大、格式多 | 包体积大、性能有限 |
| 服务端压缩 | 上传到服务端转码 | 质量高、性能好 | 依赖后端、上传耗时 |
| WebCodecs | 浏览器原生编解码 | 速度快 | 兼容性和功能有限 |

ffmpeg.wasm 压缩示例：

```javascript
const { FFmpeg } = FFmpegWASM;
const ffmpeg = new FFmpeg();
await ffmpeg.load();

await ffmpeg.writeFile('input.mp4', await fetchFile(file));
await ffmpeg.exec(['-i', 'input.mp4', '-vcodec', 'libx264', '-crf', '28', 'output.mp4']);
const data = await ffmpeg.readFile('output.mp4');
```

对比总结：

- **图片压缩**：前端方案成熟，Canvas 压缩足够应对大多数上传场景。
- **视频压缩**：前端压缩能力有限，简单场景可用 Canvas + MediaRecorder，高质量压缩建议后端处理或 ffmpeg.wasm。
- **通用原则**：压缩前尽量读取文件元数据，避免无效处理；大文件使用分片上传和断点续传。

最佳实践：
- 图片上传前先压缩和转换格式（如 JPEG、WebP）。
- 视频压缩考虑服务端预转码 + 多码率自适应。
- 压缩任务尽量放在 Web Worker 或 WASM 中，避免阻塞 UI。

**评分维度**：
- 能对比图片压缩的 Canvas、WebP、第三方库方案（35%）
- 能对比视频压缩的 Canvas+MediaRecorder、ffmpeg.wasm、服务端方案（35%）
- 能根据场景给出选型建议（30%）

**常见错误**：
- 用 Canvas 压缩视频期望达到专业转码质量。
- 不考虑 Web Worker，导致压缩时页面卡顿。
- 对所有文件使用同一压缩参数，忽略文件大小和分辨率差异。

**延伸追问**：
- 如何在压缩过程中显示进度？
- 如何在前端判断文件是否还需要压缩？

**相关题目**：
- [FB-51-CD-A-012 用 Canvas 实现视频截图](#FB-51-CD-A-012)
- [FB-51-SD-R-027 浏览器端音视频剪辑工具架构](#FB-51-SD-R-027)

**参考资源**：
- [MDN - HTMLCanvasElement.toBlob](https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/toBlob)
- [ffmpeg.wasm 文档](https://ffmpegwasm.netlify.app/)

**口头回答版**：
> 图片压缩前端比较成熟，常用 Canvas 画小之后 toBlob 输出 JPEG 或 WebP，也可以用 compressorjs 这类库。视频压缩就复杂一些，简单压缩可以抽帧到 Canvas 再 MediaRecorder 录制，但质量一般；专业一点用 ffmpeg.wasm，在浏览器里跑 FFmpeg，功能强但包大、慢；高质量还是建议传服务端转码。压缩任务最好放 Worker 里，别卡主线程。

---

<a id="FB-51-SC-P-022"></a>
### FB-51-SC-P-022：如何实现一个支持多音轨切换的视频播放器？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：多音轨、音频切换、MSE、HLS、DASH、MediaSource
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个支持多音轨切换的网页视频播放器，说明前端如何实现音轨列表获取、切换和无缝衔接。

**参考答案**：

多音轨切换常见于多语言影视、导演评论、不同解说版本等场景。

**整体方案**：

1. **内容准备阶段**：
   - 视频使用 HLS 或 DASH 封装，每个音轨作为独立 media playlist（HLS）或 Adaptation Set（DASH）。
   - 或者使用 MSE 手动管理多个音频 SourceBuffer。

2. **音轨列表获取**：
   - 解析 m3u8 中的 `#EXT-X-MEDIA` 标签（HLS）。
   - 解析 mpd 中的 `<AdaptationSet>`（DASH）。

HLS 多音轨示例：

```text
#EXTM3U
#EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="audio",NAME="中文",DEFAULT=YES,URI="audio_cn.m3u8"
#EXT-X-MEDIA:TYPE=AUDIO,GROUP-ID="audio",NAME="English",URI="audio_en.m3u8"
#EXT-X-STREAM-INF:BANDWIDTH=2800000,AUDIO="audio"
video.m3u8
```

3. **切换实现**：
   - 使用播放器库（hls.js、shaka-player、dash.js）时，调用其音频 track API。
   - 自定义 MSE 实现时，切换音频 SourceBuffer 的内容。

hls.js 切换示例：

```javascript
hls.on(Hls.Events.MANIFEST_PARSED, (event, data) => {
  const audioTracks = hls.audioTracks;
  console.log(audioTracks); // [{ id, name, lang, default }, ...]
});

// 切换到第二个音轨
hls.audioTrack = 1;
```

4. **无缝衔接**：
   - 以当前视频时间戳为基准，从对应位置加载新音轨数据。
   - 使用 MSE 的 `appendWindowStart` / `appendWindowEnd` 或 `timestampOffset` 对齐时间线。
   - 保持旧音频 buffer 到当前播放位置，新音轨从下一分片开始填充。

5. **UI 交互**：
   - 提供音轨选择菜单，显示语言名称和当前选中状态。
   - 切换时给出短暂 loading 提示，避免用户误以为卡顿。

最佳实践：
- 优先使用成熟播放器库处理多音轨，避免自己解析 m3u8 / mpd。
- 切换音轨时保持视频连续播放，只替换音频轨道。
- 考虑无障碍，给音轨菜单加 ARIA 属性和键盘操作。

**评分维度**：
- 能说明 HLS/DASH 中多音轨的封装方式（30%）
- 能说明如何获取和切换音轨（30%）
- 能说明无缝衔接的时间对齐策略（25%）
- 能考虑 UI 和无障碍（15%）

**常见错误**：
- 重新加载整个视频来切换音轨，导致播放中断。
- 忽略音视频时间戳对齐，导致音画不同步。
- 音轨切换后没有更新 UI 状态。

**延伸追问**：
- 多音轨和字幕轨道切换在实现上有什么异同？
- 如果播放器使用 MSE，切换音轨时 SourceBuffer 怎么管理？

**相关题目**：
- [FB-51-CO-B-007 WebVTT 与 SRT 区别](#FB-51-CO-B-007)
- [FB-51-CP-P-024 MSE 在流媒体播放器中的作用](#FB-51-CP-P-024)

**参考资源**：
- [hls.js - audioTracks](https://github.com/video-dev/hls.js/blob/master/docs/API.md#audiotracks)
- [DASH-IF - Multi-Track](https://dashif.org/docs/)

**口头回答版**：
> 多音轨切换首先要内容层支持，比如 HLS 用 #EXT-X-MEDIA 声明多个音频，DASH 用多个 Adaptation Set。前端解析 manifest 拿到音轨列表，用户切换时只换音频轨道，不换视频。成熟播放器像 hls.js 有 audioTracks 和 audioTrack API 可以直接切。无缝衔接的关键是时间戳对齐，新音轨要从当前播放位置开始加载，可以用 MSE 的 timestampOffset 对齐。最好保持视频连续，只替换音频 buffer。

---

<a id="FB-51-FS-P-023"></a>
### FB-51-FS-P-023：Web Audio 中的 AudioWorklet 和 ScriptProcessorNode 有什么区别？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：Web Audio、AudioWorklet、ScriptProcessorNode、实时音频、Worker
**出现频率**：中频
**预计回答时长**：5-8 分钟

**题目描述**：
请对比 Web Audio API 中 AudioWorklet 和 ScriptProcessorNode 两种自定义音频处理节点，说明它们的优缺点和迁移建议。

**参考答案**：

两者都用于自定义音频处理，但实现机制有本质区别。

| 维度 | ScriptProcessorNode | AudioWorklet |
|------|---------------------|--------------|
| 执行线程 | 主线程 | 独立的音频渲染线程（AudioWorkletGlobalScope） |
| 延迟 | 高（128-2048 样本缓冲） | 低（固定 128 样本） |
| 性能 | 主线程阻塞会导致爆音、卡顿 | 不阻塞主线程，更稳定 |
| 现代性 | 已废弃，不推荐使用 | 现代标准推荐方案 |
| 状态共享 | 可与主线程直接共享数据 | 通过 MessagePort 通信 |
| 浏览器支持 | 广泛但已废弃 | Chrome 66+、Edge、Firefox 76+ |

**ScriptProcessorNode 的问题**：
- 运行在主线程，主线程繁忙时无法及时生成音频，导致爆音（glitch）。
- 缓冲区大小不固定，延迟不可控。
- Web Audio 规范已将其标记为 deprecated。

**AudioWorklet 的优势**：
- 在独立的音频渲染线程执行，和主线程解耦。
- 固定 128 样本的处理块，保证低延迟。
- 可以自定义 AudioParam、多输入输出、共享缓冲区。

AudioWorklet 基本用法：

```javascript
// 注册 processor
await audioCtx.audioWorklet.addModule('noise-processor.js');

const noiseNode = new AudioWorkletNode(audioCtx, 'noise-processor');
noiseNode.connect(audioCtx.destination);
```

`noise-processor.js`：

```javascript
class NoiseProcessor extends AudioWorkletProcessor {
  process(inputs, outputs, parameters) {
    const output = outputs[0];
    for (let channel = 0; channel < output.length; channel++) {
      const channelData = output[channel];
      for (let i = 0; i < channelData.length; i++) {
        channelData[i] = Math.random() * 2 - 1;
      }
    }
    return true; // 保持节点活跃
  }
}

registerProcessor('noise-processor', NoiseProcessor);
```

迁移建议：
- 新项目直接使用 AudioWorklet。
- 旧项目中的 ScriptProcessorNode 应逐步迁移。
- 需要与主线程通信时，使用 AudioWorkletNode.port.postMessage。

**评分维度**：
- 能从线程模型对比两者（35%）
- 能说明延迟和性能差异（30%）
- 能写出 AudioWorklet 基本代码（20%）
- 能给出迁移建议（15%）

**常见错误**：
- 在新项目中继续使用 ScriptProcessorNode。
- 认为 AudioWorklet 也运行在主线程。
- 在 process 方法中做耗时同步计算，导致音频线程阻塞。

**延伸追问**：
- AudioWorklet 如何与 WebAssembly 配合做高性能音频处理？
- AudioWorklet 中如何处理 AudioParam 的参数渐变？

**相关题目**：
- [FB-51-CO-B-005 AudioContext 是什么](#FB-51-CO-B-005)
- [FB-51-CO-A-014 Web Audio 音频可视化](#FB-51-CO-A-014)

**参考资源**：
- [MDN - AudioWorklet](https://developer.mozilla.org/en-US/docs/Web/API/AudioWorklet)
- [Google - AudioWorklet](https://developers.google.com/web/updates/2017/12/audio-worklet)

**口头回答版**：
> ScriptProcessorNode 是在主线程跑自定义音频处理的，主线程一卡就会爆音，已经被废弃了。AudioWorklet 是在独立的音频渲染线程里跑，延迟低、不卡主线程，是现在推荐的方式。用法是先用 audioCtx.audioWorklet.addModule 注册一个 processor 文件，然后创建 AudioWorkletNode。process 方法里处理 inputs 和 outputs，返回 true 表示保持活跃。新项目都应该用 AudioWorklet。

---

<a id="FB-51-CP-P-024"></a>
### FB-51-CP-P-024：MSE（Media Source Extensions）在流媒体播放器中的作用是什么？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 Multimedia
**标签**：MSE、MediaSource、SourceBuffer、流媒体、HLS、DASH
**出现频率**：高频
**预计回答时长**：8-15 分钟

**题目描述**：
请深入说明 MSE 的作用和工作原理，并解释为什么 hls.js、dash.js 等播放器库需要依赖 MSE。

**参考答案**：

**MSE 的作用**：

MSE（Media Source Extensions）是 W3C 标准，允许 JavaScript 动态构建媒体流并喂给 `<video>` 标签播放。它把传统 `<video src="...">` 的被动播放模式，转变为由 JS 主动控制数据推送的模式。

核心对象：

| 对象 | 作用 |
|------|------|
| `MediaSource` | 媒体数据源，可以附加到 video 标签 |
| `SourceBuffer` | 实际接收和解析媒体片段的缓冲区 |
| `URL.createObjectURL(mediaSource)` | 生成 MediaSource 的 blob URL |

基本流程：

```javascript
const video = document.querySelector('video');
const mediaSource = new MediaSource();
video.src = URL.createObjectURL(mediaSource);

mediaSource.addEventListener('sourceopen', () => {
  const sourceBuffer = mediaSource.addSourceBuffer('video/mp4; codecs="avc1.42E01E"');

  fetch('segment1.m4s')
    .then(res => res.arrayBuffer())
    .then(data => {
      sourceBuffer.appendBuffer(data);
    });
});
```

**为什么 hls.js / dash.js 依赖 MSE**：

1. **浏览器原生不支持 HLS/DASH**：
   - 除了 Safari 原生支持 HLS，Chrome、Firefox、Edge 需要 JS 层解析 m3u8 / mpd。
   - MSE 提供了把解析后的分片喂给 video 的入口。

2. **自适应码率（ABR）**：
   - MSE 允许 JS 根据网络状况动态切换不同码率的分片。
   - 通过切换 SourceBuffer 中的数据实现无缝清晰度切换。

3. **DRM 解密**：
   - MSE 配合 EME，可以在 JS 层处理许可证请求后，把解密数据送入 SourceBuffer。

4. **动态内容拼接**：
   - 可以在播放过程中动态插入广告、精彩片段回看等内容。

SourceBuffer 管理要点：

| 操作 | 说明 |
|------|------|
| `addSourceBuffer(mimeType)` | 添加视频或音频 SourceBuffer |
| `appendBuffer(data)` | 追加媒体数据 |
| `remove(start, end)` | 移除已播放数据，控制内存 |
| `timestampOffset` | 调整时间戳，实现拼接 |
| `abort()` | 取消当前 append 操作 |

最佳实践：
- SourceBuffer 的 `update` 状态是异步的，append 和 remove 必须串行执行。
- 定期 `remove` 已播放内容，避免内存无限增长。
- 使用 `sourceBuffers[0].buffered` 监控当前缓冲区。

**评分维度**：
- 能说明 MSE 让 JS 动态喂数据给 video（30%）
- 能写出 MediaSource 和 SourceBuffer 基本用法（30%）
- 能解释播放器库依赖 MSE 的原因（25%）
- 能说明 SourceBuffer 状态管理和内存控制（15%）

**常见错误**：
- 在 sourceopen 事件外提前操作 SourceBuffer。
- 并发调用 appendBuffer 导致错误。
- 忘记 remove 旧数据，导致内存泄漏。

**延伸追问**：
- MSE 和 Web Codecs 有什么互补关系？
- 多音轨切换时 SourceBuffer 如何管理？

**相关题目**：
- [FB-51-CO-A-009 HLS 的 m3u8 文件结构](#FB-51-CO-A-009)
- [FB-51-SC-P-022 支持多音轨切换的视频播放器](#FB-51-SC-P-022)
- [FB-51-SD-R-025 多协议播放器架构](#FB-51-SD-R-025)

**参考资源**：
- [MDN - Media Source Extensions](https://developer.mozilla.org/en-US/docs/Web/API/Media_Source_Extensions_API)
- [W3C - Media Source Extensions](https://www.w3.org/TR/media-source-2/)

**口头回答版**：
> MSE 是浏览器标准，让 JavaScript 可以动态把媒体数据喂给 video 标签播放。核心是用 MediaSource 生成一个 blob URL 给 video.src，然后在 sourceopen 后用 addSourceBuffer 创建 SourceBuffer，用 appendBuffer 塞分片数据。hls.js、dash.js 这些库依赖 MSE 是因为除了 Safari，其他浏览器不原生支持 HLS/DASH，需要 JS 解析 m3u8/mpd 后再通过 MSE 播放。MSE 还能做 ABR 自适应码率、DRM 解密、动态插广告等。


---

## 架构题（32 道）{#architect}

<a id="FB-51-SD-R-025"></a>
### FB-51-SD-R-025：设计一个支持 HLS/DASH/WebRTC 的多协议播放器架构

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：51 Multimedia
**标签**：播放器、HLS、DASH、WebRTC、MSE、架构设计
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个网页端视频播放器 SDK，要求同时支持 HLS、DASH、WebRTC 三种协议，并说明核心模块划分和协议切换策略。

**参考答案**：

**整体架构分层**：

```text
┌─────────────────────────────────────────┐
│           Player UI / Controls          │
├─────────────────────────────────────────┤
│           Player Core API               │
│  (load, play, pause, seek, switchStream)│
├─────────────────────────────────────────┤
│  Protocol Adapters  │  DRM / EME Module │
│  HLS  DASH  WebRTC  │  Widevine/FairPlay│
├─────────────────────────────────────────┤
│      Buffer Manager  │  ABR Controller   │
├─────────────────────────────────────────┤
│      MSE Manager     │  MediaSource      │
├─────────────────────────────────────────┤
│      <video> Element / WebRTC Peer      │
└─────────────────────────────────────────┘
```

**核心模块**：

1. **Player Core API**：
   - 统一对外接口：`load(url)`、`play()`、`pause()`、`seek(time)`、`destroy()`。
   - 内部根据 URL 或配置选择对应 Protocol Adapter。

2. **Protocol Adapter**：
   - HLS Adapter：解析 m3u8，管理 TS/fMP4 分片下载。
   - DASH Adapter：解析 mpd，管理 fMP4 分片下载。
   - WebRTC Adapter：管理 RTCPeerConnection、信令、音视频轨。
   - 每个 Adapter 实现统一的 `IMediaAdapter` 接口，返回标准化的媒体段和时间线。

3. **MSE Manager**：
   - 负责创建 MediaSource、SourceBuffer。
   - 处理 append、remove、timestampOffset 等操作。
   - WebRTC 不经过 MSE，直接渲染 MediaStream。

4. **ABR Controller（自适应码率）**：
   - 收集带宽、缓冲区、设备性能数据。
   - 决策切换清晰度，HLS/DASH 生效。

5. **Buffer Manager**：
   - 维护当前缓冲区范围。
   - 预加载策略、追帧策略、seek 后重新加载。

6. **DRM / EME Module**：
   - 根据平台和内容选择 Widevine / FairPlay / PlayReady。
   - 处理许可证请求和密钥更新。

7. **UI / Controls**：
   - 自定义播放控件、字幕、音轨选择、画质菜单。
   - 与 Core 通过事件通信，保持解耦。

**协议切换策略**：

| 协议 | 适用场景 | 延迟 |
|------|---------|------|
| HLS | 点播、直播、Safari/iOS | 10-30 秒 |
| DASH | 点播、直播、跨平台 | 10-30 秒 |
| WebRTC | 互动直播、连麦、超低延迟 | < 1 秒 |

- 根据业务 URL scheme 自动选择：`webrtc://`、`.m3u8`、`.mpd`。
- 允许业务通过配置强制指定协议。
- WebRTC 失败时降级为 LL-HLS/DASH。

最佳实践：
- Adapter 层完全抽象，新增协议只需实现接口。
- 核心状态机管理播放生命周期，避免多协议状态混乱。
- 统一埋点，记录不同协议的播放成功率和质量指标。

**评分维度**：
- 能合理划分核心模块（30%）
- 能说明 Adapter 抽象和统一 API 设计（25%）
- 能说明 MSE 和 WebRTC 的渲染差异（20%）
- 能给出协议选型和降级策略（15%）
- 能考虑埋点和可观测性（10%）

**常见错误**：
- 把三种协议的实现耦合在一个大文件里。
- 忽略 WebRTC 和 HLS/DASH 在延迟和缓冲策略上的本质差异。
- 不做协议降级，导致 WebRTC 失败时直接播放失败。

**延伸追问**：
- 如果业务要求同一播放器内从 WebRTC 平滑切换到 HLS，应如何设计？
- 如何在 SDK 中支持插件化扩展？

**相关题目**：
- [FB-51-CP-P-024 MSE 在流媒体播放器中的作用](#FB-51-CP-P-024)
- [FB-51-SD-R-026 低延迟直播系统前端方案](#FB-51-SD-R-026)

**参考资源**：
- [hls.js 架构](https://github.com/video-dev/hls.js/blob/master/docs/design.md)
- [dash.js 架构](https://github.com/Dash-Industry-Forum/dash.js/wiki/Low-Latency)

**口头回答版**：
> 我会把播放器 SDK 分成几层：最上面是 UI 控件，中间是统一的核心 API 层，下面是协议适配器，每个协议一个 Adapter，比如 HLS Adapter 解析 m3u8，DASH Adapter 解析 mpd，WebRTC Adapter 管 RTCPeerConnection。HLS 和 DASH 通过 MSE 喂给 video 标签，WebRTC 直接渲染 MediaStream。还有 ABR 控制器、Buffer Manager、DRM 模块。协议切换可以根据 URL 自动判断，比如 .m3u8 走 HLS，.mpd 走 DASH，webrtc:// 走 WebRTC。WebRTC 失败可以降级到 LL-HLS。核心是用统一接口抽象，新增协议只加 Adapter 就行。

---

<a id="FB-51-SD-R-026"></a>
### FB-51-SD-R-026：设计一个低延迟直播系统的前端方案

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：51 Multimedia
**标签**：低延迟直播、WebRTC、LL-HLS、WebTransport、实时音视频
**出现频率**：高频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个低延迟直播系统的前端方案，要求延迟在 1-3 秒内，支持万人以上同时观看，并说明技术选型和关键优化点。

**参考答案**：

**延迟与方案选型**：

| 方案 | 典型延迟 | 适用规模 | 复杂度 |
|------|---------|---------|--------|
| 传统 HLS/DASH | 10-30s | 大规模 | 低 |
| LL-HLS / LL-DASH | 2-8s | 大规模 | 中 |
| WebRTC | <1s | 小房间 | 高 |
| WebTransport + WebCodecs | <1s | 中等规模 | 高 |
| SRT/RTMP + 边缘转 WebRTC | 1-3s | 大规模 | 高 |

对于万人以上、1-3 秒延迟的场景，推荐 **分层混合方案**：

**1. 主播端**：
- 使用 OBS / 专业推流工具，RTMP/SRT 推流到 CDN 或直播服务器。
- 或使用浏览器 WebRTC 直接推流。

**2. 服务端**：
- 边缘节点接收 RTMP/SRT，快速转封装为 WebRTC、LL-HLS、DASH。
- 对首屏要求极高的用户走 WebRTC。
- 对并发要求极高的用户走 LL-HLS / LL-DASH。

**3. 前端播放器**：
- 优先尝试 WebRTC，失败或超量时降级到 LL-HLS。
- 播放器内部维护协议降级状态机。

**前端关键模块**：

```text
┌────────────────────────────────────┐
│         LowLatencyPlayer           │
├────────────────────────────────────┤
│  Connection Manager                │
│  WebRTC -> LL-HLS -> HLS fallback  │
├────────────────────────────────────┤
│  Latency Controller                │
│  目标延迟、追帧、倍速播放            │
├────────────────────────────────────┤
│  Jitter / Buffer Manager           │
│  动态缓冲、卡顿预测                  │
├────────────────────────────────────┤
│  Metrics & Analytics               │
│  端到端延迟、首帧、卡顿率            │
└────────────────────────────────────┘
```

**关键优化点**：

1. **目标延迟控制**：
   - 根据当前缓冲和网速，动态控制目标延迟。
   - 延迟过大时通过快进、跳帧追赶；过小时增加缓冲。

2. **首帧优化**：
   - 服务端缓存最新 GOP，播放器接入时直接下发关键帧。
   - WebRTC 通过 ICE 快速建连，LL-HLS 使用 Preload Hint 快速起播。

3. **弱网降级**：
   - WebRTC 自动降码率、分辨率。
   - LL-HLS 自动降清晰度。
   - 极端弱网只保留音频。

4. **大规模并发**：
   - WebRTC 用 SFU/MCU 架构，观众多时切换到 LL-HLS。
   - CDN 分发 LL-HLS 分片，支持海量并发。

5. **延迟度量**：
   - 播放器发送 UTC 时间戳，服务端回传接收时间，计算端到端延迟。
   - 通过 `video.currentTime` 与 UTC 时间差估算播放延迟。

最佳实践：
- 采用多协议自动降级，避免单点失败。
- 对实时互动场景用 WebRTC，对大规模观看用 LL-HLS。
- 埋点监控端到端延迟、卡顿率、协议分布。

**评分维度**：
- 能根据延迟和规模选择合理技术栈（25%）
- 能设计协议降级和连接管理（25%）
- 能说明延迟控制和首帧优化（20%）
- 能说明弱网和大规模并发策略（20%）
- 能说明延迟度量方案（10%）

**常见错误**：
- 想用单一协议同时满足超低延迟和超大规模。
- 忽略 WebRTC 在万人场景下的服务器和带宽成本。
- 只做播放器优化，不和服务端协同设计。

**延伸追问**：
- 如果要求延迟 < 500ms，方案会有什么变化？
- 万人直播间如何保证音画同步？

**相关题目**：
- [FB-51-FS-P-017 HLS 直播低延迟优化方案](#FB-51-FS-P-017)
- [FB-51-PE-P-018 WebRTC 延迟抖动和拥塞控制](#FB-51-PE-P-018)

**参考资源**：
- [WebTransport 草案](https://www.w3.org/TR/webtransport/)
- [Cloudflare - Low Latency HLS](https://www.cloudflare.com/stream/)

**口头回答版**：
> 万人以上、1 到 3 秒延迟，我建议分层混合方案。主播推流用 RTMP 或 SRT 到服务端，服务端边缘转成 WebRTC、LL-HLS、DASH。前端播放器优先 WebRTC，失败或人太多就降级到 LL-HLS。关键要做一个连接管理器做协议降级，一个延迟控制器动态追帧，一个 Jitter Buffer 管理器动态调缓冲。还要和服务端一起做首帧优化，比如缓存最新 GOP。大规模并发主要靠 LL-HLS 走 CDN，WebRTC 只给首屏要求高的用户。延迟度量可以通过 UTC 时间戳对时。

---

<a id="FB-51-SD-R-027"></a>
### FB-51-SD-R-027：设计一个浏览器端音视频剪辑工具的技术架构

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：51 Multimedia
**标签**：音视频剪辑、WebCodecs、ffmpeg.wasm、时间线、Web Worker
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个可在浏览器中运行的音视频剪辑工具，支持素材导入、时间线编辑、实时预览、导出渲染，说明核心技术选型和性能优化策略。

**参考答案**：

**功能模块划分**：

```text
┌─────────────────────────────────────────┐
│         Timeline UI / 交互层             │
│  轨道、剪辑、转场、特效、字幕              │
├─────────────────────────────────────────┤
│         Preview Engine 预览引擎          │
│  Canvas / WebGL 实时合成                   │
├─────────────────────────────────────────┤
│         Composition Model 合成模型        │
│  时间线、片段、属性、关键帧                 │
├─────────────────────────────────────────┤
│         Decoder 解码层                    │
│  WebCodecs / VideoDecoder / AudioDecoder │
├─────────────────────────────────────────┤
│         Encoder 编码层                    │
│  WebCodecs / ffmpeg.wasm                 │
├─────────────────────────────────────────┤
│         Storage 存储层                    │
│  IndexedDB / OPFS / 服务端                │
└─────────────────────────────────────────┘
```

**核心技术选型**：

| 功能 | 推荐方案 | 备选方案 |
|------|---------|---------|
| 素材解码 | WebCodecs VideoDecoder/AudioDecoder | ffmpeg.wasm |
| 预览渲染 | Canvas 2D / WebGL | 纯 CSS 不可行 |
| 音频处理 | Web Audio API + AudioWorklet | ScriptProcessorNode |
| 视频编码导出 | ffmpeg.wasm | WebCodecs VideoEncoder |
| 存储 | Origin Private File System (OPFS) | IndexedDB |
| 大文件上传 | 分片上传 + 断点续传 | 整文件上传 |

**实时预览方案**：

1. **解码**：
   - 使用 WebCodecs 按时间线需要的片段逐帧解码。
   - 预解码关键帧附近的数据，放入帧缓存池。

2. **合成**：
   - 在时间轴当前位置，根据所有可见轨道计算合成帧。
   - 使用 WebGL 做多图层混合、缩放、旋转、滤镜。
   - 音频用 Web Audio Graph 实时混音。

3. **同步**：
   - 以时间轴时钟驱动渲染，不依赖原视频播放。
   - 拖动时间线时直接seek到对应帧。

**导出渲染方案**：

```text
Composition Model
      |
      v
逐帧合成 (Canvas/WebGL)
      |
      v
VideoEncoder 编码 / ffmpeg.wasm 封装
      |
      v
MP4/WebM 文件输出
```

性能优化策略：

1. **Web Worker**：
   - 解码、编码、文件读写放 Worker，不阻塞 UI。

2. **帧缓存池**：
   - 缓存关键帧和附近帧，避免频繁 seek 解码。
   - 使用 LRU 策略管理内存。

3. **代理剪辑（Proxy Editing）**：
   - 编辑时使用低分辨率代理文件，导出时用原始高分辨率素材。

4. **增量渲染**：
   - 只渲染时间线变化的部分，静态片段可复用。

5. **OPFS**：
   - 大文件素材直接写入 Origin Private File System，避免内存占用。

最佳实践：
- 优先使用 WebCodecs 做解码，性能优于 ffmpeg.wasm。
- 导出任务复杂或浏览器不支持时， fallback 到服务端渲染。
- 自动保存时间线状态，防止崩溃丢失。

**评分维度**：
- 能合理划分功能模块（25%）
- 能给出解码、渲染、编码、存储的技术选型（30%）
- 能说明实时预览和导出渲染流程（25%）
- 能提出至少 3 项性能优化策略（20%）

**常见错误**：
- 试图用 video 标签播放多个片段来做剪辑预览，无法精确同步。
- 所有处理放在主线程，导致 UI 卡顿。
- 高清素材全部加载到内存，导致浏览器崩溃。

**延伸追问**：
- 如何实现多轨道音频的实时混音？
- 如果浏览器不支持 WebCodecs，如何优雅降级？

**相关题目**：
- [FB-51-PE-P-021 图片和视频的前端压缩方案](#FB-51-PE-P-021)
- [FB-51-CO-A-013 MediaRecorder 录制音视频](#FB-51-CO-A-013)

**参考资源**：
- [W3C - WebCodecs](https://www.w3.org/TR/webcodecs/)
- [OPFS 文档](https://developer.mozilla.org/en-US/docs/Web/API/File_System_API/Origin_private_file_system)

**口头回答版**：
> 浏览器端剪辑工具我会分成：时间线 UI 层、预览引擎、合成模型、解码层、编码层、存储层。解码用 WebCodecs 的 VideoDecoder/AudioDecoder，预览用 Canvas 或 WebGL 做实时合成，音频用 Web Audio 混音。导出时可以用 WebCodecs VideoEncoder 或 ffmpeg.wasm 编码封装。性能方面，解码和编码放 Web Worker，用帧缓存池避免反复 seek，大文件用 OPFS 存本地，编辑时先用低分辨率代理文件。这样能保证实时预览不卡，导出质量也高。

---

<a id="FB-51-SC-R-028"></a>
### FB-51-SC-R-028：如何实现跨浏览器的统一媒体录制方案？

**题型**：场景设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：51 Multimedia
**标签**：MediaRecorder、跨浏览器、录制、兼容性、降级方案
**出现频率**：中频
**预计回答时长**：8-15 分钟

**题目描述**：
请设计一个跨浏览器统一的音视频录制方案，覆盖桌面端 Chrome/Edge/Firefox/Safari，说明如何检测能力、处理格式差异和保证录制质量。

**参考答案**：

**浏览器能力检测层**：

```javascript
function getSupportedMimeTypes() {
  const types = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
    'video/mp4',
  ];
  return types.filter(type => MediaRecorder.isTypeSupported(type));
}
```

主要浏览器录制支持：

| 浏览器 | 推荐格式 | 备注 |
|--------|---------|------|
| Chrome / Edge | webm (VP8/VP9 + Opus) | 功能完整 |
| Firefox | webm (VP8/VP9 + Opus) | 支持良好 |
| Safari | mp4 (H.264 + AAC) | 对 webm 支持有限 |

**统一录制 SDK 架构**：

```text
┌─────────────────────────────────────┐
│         Record SDK API              │
│  start / stop / pause / resume      │
├─────────────────────────────────────┤
│      Capability Detection           │
│  isTypeSupported / feature test     │
├─────────────────────────────────────┤
│      Format Adapter                 │
│  WebM Adapter  │  MP4 Adapter       │
├─────────────────────────────────────┤
│      MediaRecorder / CanvasRecord   │
├─────────────────────────────────────┤
│      Output Normalization           │
│  统一输出 Blob + metadata            │
└─────────────────────────────────────┘
```

**关键设计点**：

1. **能力检测**：
   - 使用 `MediaRecorder.isTypeSupported()` 检测浏览器支持的 MIME 类型。
   - 对不支持 MediaRecorder 的旧浏览器，提示升级或使用插件。

2. **格式选择策略**：
   - Safari 优先选择 `video/mp4`。
   - Chrome/Firefox 优先选择 `video/webm;codecs=vp9,opus`。
   - 统一降级到最基础的支持格式。

3. **Canvas 录制兜底**：
   - 当需要录制复杂合成内容时，使用 `canvas.captureStream()` + MediaRecorder。
   - 注意帧率限制和性能开销。

4. **质量与性能平衡**：
   - 根据设备性能动态选择分辨率、帧率、码率。
   - 高端设备用 1080p 30fps，低端设备降级到 720p 15fps。

5. **输出归一化**：
   - 不同浏览器输出格式不同，但 SDK 对外返回统一的 `{ blob, mimeType, duration }` 结构。
   - 后续服务端统一转码为 MP4/WebM。

6. **异常处理**：
   - 监听 `onerror`、`onwarning`。
   - 录制失败时自动重试或降级格式。

最佳实践：
- 录制前做权限和设备检测，避免中途失败。
- 长时间录制时定期触发 `ondataavailable`，分片保存数据。
- 提供服务端转码兜底，统一最终输出格式。

**评分维度**：
- 能检测浏览器录制能力并选择格式（30%）
- 能说明不同浏览器格式差异（20%）
- 能设计统一 SDK 架构和输出归一化（25%）
- 能给出质量和异常处理策略（25%）

**常见错误**：
- 所有浏览器强制使用 webm，导致 Safari 无法播放或录制。
- 不做能力检测，直接 new MediaRecorder。
- 忽略 MediaRecorder 不同浏览器对 timeslice 和行为的支持差异。

**延伸追问**：
- 如何在录制过程中实时上传分片？
- 录制失败后如何恢复未保存的数据？

**相关题目**：
- [FB-51-CO-A-013 MediaRecorder API](#FB-51-CO-A-013)
- [FB-51-SD-R-027 浏览器端音视频剪辑工具架构](#FB-51-SD-R-027)

**参考资源**：
- [MDN - MediaRecorder.isTypeSupported](https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/isTypeSupported_static)
- [caniuse - MediaRecorder](https://caniuse.com/mediarecorder)

**口头回答版**：
> 跨浏览器录制要先做能力检测，用 MediaRecorder.isTypeSupported 看支持哪些格式。Chrome 和 Firefox 支持 webm，Safari 更偏向 mp4。我会设计一个 SDK，里面有 Capability Detection、Format Adapter，根据浏览器自动选格式，对外统一返回 Blob 和 metadata。如果录制复杂内容，可以用 canvas.captureStream 兜底。还要注意不同设备的性能差异，动态降分辨率帧率。最后输出格式不统一的话，可以让服务端再转码一次。

---

<a id="FB-51-SD-R-029"></a>
### FB-51-SD-R-029：设计一个支持 DRM 的商业视频播放器安全架构

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：51 Multimedia
**标签**：DRM、安全架构、EME、许可证、防盗录、内容保护
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一个支持 DRM 的商业视频播放器安全架构，包括内容加密、许可证获取、播放解密、防盗录和防篡改等关键环节。

**参考答案**：

**整体安全架构**：

```text
                    内容分发网络 CDN
                           │
              加密视频流（CENC / SAMPLE-AES）
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
    许可证服务器        业务鉴权服务          播放器 SDK
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
                    用户设备 + CDM
```

**关键环节设计**：

1. **内容加密**：
   - 使用 CENC（Common Encryption）对视频进行通用加密。
   - 同一加密内容可同时用于 Widevine、PlayReady、FairPlay。
   - 密钥（Key）不随内容分发，只存在许可证服务器。

2. **许可证服务器**：
   - 接收播放器发起的许可证请求。
   - 验证用户 Token、设备信息、权限。
   - 返回仅对当前会话有效的解密密钥。
   - 记录许可证发放日志，用于审计和风控。

3. **播放器 SDK**：
   - 通过 EME `requestMediaKeySystemAccess` 选择合适 CDM。
   - 处理 license 请求，附加用户凭证和设备信息。
   - 不直接持有密钥，解密由浏览器 CDM 完成。

4. **业务鉴权**：
   - 播放前校验用户登录态、会员权限、地域限制。
   - 使用短期 Token，过期后需重新获取。
   - 防止 Token 共享和重放攻击。

5. **防盗录**：
   - 使用 DRM 的 HDCP（High-bandwidth Digital Content Protection）输出保护。
   - 检测到录屏软件时提示或停止播放（部分平台支持）。
   - 在画面上叠加用户唯一水印，用于溯源。

6. **防篡改**：
   - 播放器 JS 做代码混淆和完整性校验。
   - 关键 API 调用做签名验证。
   - 检测到开发者工具或模拟器时降级或阻止播放。

7. **HTTPS 与 CORS**：
   - 所有请求走 HTTPS，防止中间人攻击。
   - 许可证接口严格限制 CORS 来源。

最佳实践：
- 采用多 DRM 方案覆盖不同平台。
- 许可证请求做限频和设备绑定。
- 安全策略分层：内容加密 + 传输安全 + 客户端防护 + 业务风控。

**评分维度**：
- 能说明 CENC 通用加密和多 DRM 分发（25%）
- 能设计许可证服务器和鉴权流程（25%）
- 能说明 EME/CDM 解密流程（20%）
- 能提出防盗录和防篡改措施（20%）
- 能考虑 HTTPS/CORS 等传输安全（10%）

**常见错误**：
- 认为前端 JS 可以直接拿到解密密钥。
- 只做 DRM 加密，忽略业务鉴权和 Token 安全。
- 过度依赖前端防录屏，忽略水印等溯源手段。

**延伸追问**：
- 如何防止用户通过浏览器开发者工具下载加密分片？
- 多设备登录共享账号时，DRM 和业务层如何协同限制？

**相关题目**：
- [FB-51-CO-A-015 前端 DRM 常见方案](#FB-51-CO-A-015)
- [FB-51-CO-P-019 Widevine/FairPlay/PlayReady 对比](#FB-51-CO-P-019)

**参考资源**：
- [W3C - EME](https://www.w3.org/TR/encrypted-media/)
- [Google - Widevine Security](https://www.widevine.com/solutions)

**口头回答版**：
> 商业 DRM 播放器安全要分多层。内容层用 CENC 通用加密，一套加密内容可以分发到 Widevine、FairPlay、PlayReady。许可证服务器负责验证用户和设备，返回解密密钥，密钥不直接给前端 JS，解密在浏览器 CDM 里完成。播放前业务层要鉴权，发短期 Token。还要做防盗录，比如 HDCP、用户水印、检测到录屏提示；前端 JS 做混淆和完整性校验，防止篡改。所有请求走 HTTPS，许可证接口严格限制 CORS。

---

<a id="FB-51-SD-R-030"></a>
### FB-51-SD-R-030：如何评估和监控一个多媒体前端平台的质量？

**题型**：系统设计题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：51 Multimedia
**标签**：多媒体监控、QoE、QoS、可观测性、埋点、质量评估
**出现频率**：中频
**预计回答时长**：15-30 分钟

**题目描述**：
请设计一套多媒体前端平台的质量评估与监控体系，覆盖播放体验、性能、稳定性、无障碍等多个维度。

**参考答案**：

**质量指标体系**：

```text
┌─────────────────────────────────────────────────┐
│              多媒体平台质量指标                  │
├───────────────┬─────────────────────────────────┤
│   QoS 指标     │  首帧时间、卡顿率、失败率、码率  │
├───────────────┼─────────────────────────────────┤
│   QoE 指标     │  清晰度、延迟、音画同步、交互响应 │
├───────────────┼─────────────────────────────────┤
│   稳定性指标   │  崩溃率、异常率、错误恢复成功率   │
├───────────────┼─────────────────────────────────┤
│   性能指标     │  CPU/GPU、内存、电量、网络消耗   │
├───────────────┼─────────────────────────────────┤
│   无障碍指标   │  字幕覆盖率、键盘可操作率         │
└───────────────┴─────────────────────────────────┘
```

**核心监控项**：

1. **播放质量（QoE/QoS）**：
   - 首帧时间（TTFB、TTFP）。
   - 卡顿次数、卡顿时长、卡顿率。
   - 播放失败率、错误码分类。
   - 清晰度分布和切换次数。
   - 端到端延迟（直播场景）。

2. **技术实现指标**：
   - 协议分布：HLS/DASH/WebRTC 占比。
   - DRM 触发率和许可证成功率。
   - MSE Buffer 长度、SourceBuffer append 耗时。
   - WebRTC 丢包、抖动、RTT。

3. **性能与资源**：
   - CPU / GPU 占用。
   - 内存占用和增长趋势。
   - 移动设备电量消耗和发热。
   - 网络流量消耗。

4. **稳定性**：
   - JS 错误、Promise 异常。
   - 播放器 SDK 崩溃和自动恢复。
   - 浏览器兼容性分布。

5. **无障碍**：
   - 字幕开关率、字幕正确率。
   - 键盘操作路径覆盖率。
   - 屏幕阅读器兼容性。

**监控架构**：

```text
播放器 SDK 埋点
      │
      v
边缘日志网关 -> 消息队列 Kafka
                    │
        ┌───────────┼───────────┐
        v           v           v
    实时计算    离线数仓      告警平台
        │           │           │
        v           v           v
    实时监控看板   质量报告     异常告警
```

**关键实现方式**：

```javascript
// 播放器事件埋点
video.addEventListener('waiting', () => report('buffer_stall', { currentTime }));
video.addEventListener('error', (e) => report('playback_error', { code: e.target.error.code }));
video.addEventListener('loadeddata', () => report('first_frame', { ttfp }));

// 定时采样性能
setInterval(() => {
  report('performance', {
    buffered: video.buffered.length,
    currentTime: video.currentTime,
    memory: performance.memory?.usedJSHeapSize,
  });
}, 5000);
```

**质量评估方法**：

1. **健康分模型**：
   - 综合首帧、卡顿、失败、延迟等指标，计算 0-100 的健康分。
   - 按地区、运营商、设备、版本下钻分析。

2. **A/B 实验**：
   - 对比不同播放器版本、不同协议、不同缓冲策略的效果。

3. **用户反馈闭环**：
   - 收集用户上报的播放问题，与监控数据关联定位。

最佳实践：
- 埋点要轻量，避免影响播放性能。
- 关键指标实时告警，如失败率突增、卡顿率异常。
- 建立 SLA，如 99.9% 播放成功率、P99 首帧 < 2s。

**评分维度**：
- 能建立 QoS/QoE/稳定性/性能/无障碍多维指标体系（30%）
- 能说明关键监控项和采集方式（25%）
- 能设计监控架构和数据链路（20%）
- 能提出健康分模型和 SLA（15%）
- 能考虑埋点性能开销（10%）

**常见错误**：
- 只关注播放成功率，忽略用户体验指标。
- 埋点过多或采样不当，影响播放性能。
- 监控数据没有按维度下钻，难以定位问题。

**延伸追问**：
- 如何区分网络问题和服务端问题导致的卡顿？
- 如何建立播放器 SDK 的版本灰度监控？

**相关题目**：
- [FB-51-PE-A-010 视频播放卡顿排查和优化](#FB-51-PE-A-010)
- [FB-51-CO-B-008 多媒体内容无障碍访问](#FB-51-CO-B-008)

**参考资源**：
- [Google - Core Web Vitals](https://web.dev/vitals/)
- [W3C - Media Playback Quality](https://www.w3.org/TR/media-playback-quality/)

**口头回答版**：
> 多媒体平台质量监控要从几个维度建指标体系：QoS 看首帧、卡顿、失败率；QoE 看清晰度、延迟、音画同步；稳定性看崩溃和异常；性能看 CPU、内存、电量；还要看无障碍。播放器 SDK 里埋点采集这些事件和定时性能数据，经过日志网关到 Kafka，再做实时计算和离线分析。可以做一个健康分模型综合评估，按地区、运营商、版本下钻。关键指标要设 SLA 和实时告警，比如播放成功率 99.9%、P99 首帧小于 2 秒。埋点要轻量，别影响播放。

---

<a id="FB-51-CP-R-031"></a>
### FB-51-CP-R-031：多媒体前端技术未来 3-5 年的演进趋势是什么？

**题型**：综合开放题
**难度**：⚫ 架构
**岗位层级**：架构师
**面试知识域**：51 Multimedia
**标签**：多媒体趋势、WebCodecs、WebTransport、AI、AV1、云游戏
**出现频率**：低频
**预计回答时长**：8-15 分钟

**题目描述**：
请谈谈你对多媒体前端技术未来 3-5 年演进趋势的看法，以及这些趋势对前端架构师的能力要求。

**参考答案**：

**主要演进趋势**：

1. **浏览器原生多媒体能力增强**：
   - WebCodecs 成熟，前端可直接编解码，推动云端渲染、云游戏、视频编辑。
   - WebTransport 提供低延迟可靠/不可靠传输，替代 WebRTC DataChannel 部分场景。
   - WebGPU 用于高性能视频处理和 AI 推理。

2. **新编码格式普及**：
   - AV1、H.266/VVC 逐渐落地，同等画质下码率更低。
   - 浏览器对 AV1 硬解支持持续提升，前端需做 fallback 策略。

3. **低延迟直播常态化**：
   - WebRTC、LL-HLS、LL-DASH、WebTransport 多协议并存。
   - 互动直播、电商直播、云游戏对延迟要求越来越高。

4. **AI 与多媒体结合**：
   - 实时字幕、翻译、智能剪辑、画质增强。
   - WebNN / ONNX Runtime Web 让前端能跑轻量 AI 模型。
   - AIGC 内容生成和审核需求增加。

5. **沉浸式体验**：
   - WebXR 与 360 视频、VR/AR 直播结合。
   - 空间音频、光场视频等新技术逐步进入 Web。

6. **隐私和安全强化**：
   - DRM 方案更复杂，隐私计算与内容保护结合。
   - 浏览器对指纹、摄像头、麦克风权限更严格。

**对前端架构师的能力要求**：

| 能力 | 说明 |
|------|------|
| 多媒体底层原理 | 深入理解编解码、流媒体协议、传输协议 |
| 性能工程 | 能从端到端角度优化延迟、卡顿、功耗 |
| 跨平台架构 | 设计 Web/小程序/桌面/移动端统一方案 |
| AI 集成能力 | 了解模型部署、推理优化、AI 与媒体结合点 |
| 安全合规 | DRM、隐私、内容审核、数据合规 |
| 可观测性 | 建立多维质量监控和快速定位能力 |

**前端架构师应对建议**：
- 持续跟进 W3C 多媒体相关标准和 Chrome 实验性功能。
- 在业务中逐步引入 WebCodecs、WebTransport 等新技术做 POC。
- 建立多媒体技术中台，沉淀播放器、录制、剪辑、直播等能力。
- 培养团队对 FFmpeg、GStreamer 等底层工具的理解。

**评分维度**：
- 能提到 WebCodecs、WebTransport、AV1、AI 等至少 3 个趋势（40%）
- 能分析趋势对业务的影响（25%）
- 能说明对前端架构师的能力要求（25%）
- 能给出具体落地建议（10%）

**常见错误**：
- 只谈技术概念，不谈业务价值和落地路径。
- 过度追新，忽略浏览器兼容性和稳定性。
- 忽视安全和隐私趋势。

**延伸追问**：
- 如何在现有业务中渐进式引入 WebCodecs？
- 云游戏前端架构和普通视频播放器有什么本质区别？

**相关题目**：
- [FB-51-CO-A-016 Web Codecs API](#FB-51-CO-A-016)
- [FB-51-SD-R-025 多协议播放器架构](#FB-51-SD-R-025)

**参考资源**：
- [W3C - WebCodecs](https://www.w3.org/TR/webcodecs/)
- [W3C - WebTransport](https://www.w3.org/TR/webtransport/)
- [AOMedia - AV1](https://aomedia.org/av1/)

**口头回答版**：
> 未来 3 到 5 年，多媒体前端会有几个明显趋势：一是浏览器原生能力越来越强，WebCodecs 让前端能直接编解码，WebTransport 提供更低延迟传输；二是 AV1 这些新编码格式会普及，同等画质更省码率；三是低延迟直播会变成常态，WebRTC、LL-HLS、WebTransport 并用；四是 AI 和多媒体结合更紧密，比如实时字幕、翻译、智能剪辑；五是 WebXR 带来沉浸式体验。对架构师来说，不能只懂前端框架，要懂编解码、协议、性能工程、AI 部署、安全合规，还要能建立多媒体中台和监控体系。


<a id="FB-51-CO-A-017"></a>
### FB-51-CO-A-017：HTML5 音频和视频标签有哪些常用属性？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：HTML5、audio、video、媒体属性
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 HTML5 `<audio>` 和 `<video>` 标签的常用属性。

**参考答案**：

**核心要点**：`<audio>` / `<video>` 共用 HTMLMediaElement 接口，属性控制加载与播放行为，JS API 控制播放状态，事件驱动自定义 UI；三者要配合理解。

**常用属性**：

| 属性 | 作用 | 备注 |
|------|------|------|
| `src` / `<source>` | 媒体地址；`<source>` 可提供多格式兜底 | 浏览器自上而下选第一个能播的 |
| `controls` | 显示原生控件 | 自定义播放器时不写 |
| `preload` | `none` / `metadata` / `auto` | 只是提示，浏览器可自行决定 |
| `autoplay` | 自动播放 | 现代浏览器要求同时 `muted` 才生效 |
| `muted` | 静音 | 静音自动播放的必备条件 |
| `loop` | 循环播放 | |
| `poster` | video 封面图 | 仅 video 有 |
| `playsinline` | iOS Safari 内联播放 | 不加会强制全屏 |
| `crossorigin` | CORS 模式 | 配合 Canvas 取帧必须设置 |
| `width` / `height` | video 显示尺寸 | 只影响布局，不影响解码分辨率 |

**常用 JS API（HTMLMediaElement）**：

```javascript
const v = document.querySelector('video');
v.play();            // 返回 Promise，自动播放被拒会 reject
v.pause();
v.currentTime = 30;  // seek（秒）
v.volume = 0.5;      // 0~1
v.playbackRate = 1.5;
v.muted = true;
console.log(v.duration, v.paused, v.ended, v.readyState);
console.log(v.buffered.end(0)); // 已缓冲到的秒数
console.log(v.videoWidth, v.videoHeight); // 真实分辨率
```

**常用事件**：`loadedmetadata`（拿到时长/尺寸）、`loadeddata`（首帧可用）、`canplay` / `canplaythrough`、`timeupdate`（约 4~66Hz，更新进度条）、`waiting` / `playing`（卡顿与恢复）、`stalled`、`seeking` / `seeked`、`ended`、`error`（读 `v.error.code` 区分 1 中止 / 2 网络 / 3 解码 / 4 源不支持）。

**最佳实践**：
- 自动播放统一写 `autoplay muted playsinline`，并用 `v.play().catch()` 兜底处理被拒的情况。
- `timeupdate` 频率低且不稳定，精准帧同步用 `requestVideoFrameCallback`。
- `duration` 在 `loadedmetadata` 前是 `NaN`，直播流是 `Infinity`。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 监听 `timeupdate` 驱动逐帧动画或字幕，实际它最低只有约 4Hz（Safari 甚至更低），应该用 `requestVideoFrameCallback` 或 `requestAnimationFrame`。
- 在 `loadedmetadata` 之前读 `videoWidth` / `duration`，拿到 0 或 `NaN` 后误判视频损坏。
- 只写 `autoplay` 不加 `muted`，在 Chrome/Safari 被自动播放策略拦截，又因为没有 catch `play()` 的 Promise rejection 而看不到原因。
- 用 `width`/`height` 属性当"压缩视频分辨率"的手段，实际只改 CSS 布局尺寸，解码和带宽开销一点没省。


**口头回答版**：
> HTML5 audio/video 常用属性有 src、controls、autoplay、loop、muted、preload、poster、playsinline 等。JS API 有 play/pause、currentTime、duration、volume、playbackRate，事件有 canplay、timeupdate、ended 等。

---

<a id="FB-51-CO-A-018"></a>
### FB-51-CO-A-018：如何实现自定义视频播放器控件？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：视频播放器、自定义控件、HTML5、video
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明实现一个自定义视频播放器控件的关键步骤。

**参考答案**：

**核心要点**：自定义播放器 = 隐藏原生 controls + 自建 DOM 控件 + 用 HTMLMediaElement API/事件双向同步状态，重点是进度条拖拽、全屏、键盘与无障碍这些原生"免费"能力要自己补齐。

**实现步骤**：

1. **结构**：`<video>` 不写 `controls`，外面包一层容器放自定义控件条。

```html
<div class="player">
  <video id="v" src="movie.mp4" playsinline></video>
  <div class="controls">
    <button id="btnPlay" aria-label="播放">▶</button>
    <input id="seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="进度">
    <span id="time">00:00 / 00:00</span>
    <button id="btnMute" aria-label="静音">🔊</button>
    <button id="btnFull" aria-label="全屏">⛶</button>
  </div>
</div>
```

2. **状态同步**：媒体 → UI 用事件驱动，UI → 媒体用 API 调用。

```javascript
const v = document.getElementById('v');
const seek = document.getElementById('seek');

btnPlay.onclick = () => (v.paused ? v.play() : v.pause());
v.addEventListener('play', () => (btnPlay.textContent = '⏸'));
v.addEventListener('pause', () => (btnPlay.textContent = '▶'));
v.addEventListener('loadedmetadata', () => (seek.max = v.duration));
v.addEventListener('timeupdate', () => {
  if (!dragging) seek.value = v.currentTime; // 拖拽中不回写，避免进度条打架
});
btnMute.onclick = () => (v.muted = !v.muted);
btnFull.onclick = () =>
  document.fullscreenElement ? document.exitFullscreen() : player.requestFullscreen();
```

3. **进度条拖拽**：`input` 事件里暂停 `timeupdate` 回写并实时预览时间，`change` 事件才真正 `v.currentTime = seek.value` 提交 seek；缓冲进度可用第二个轨道读 `v.buffered.end(v.buffered.length - 1)` 渲染。

4. **全屏**：用 Fullscreen API（`requestFullscreen` / `document.fullscreenElement`），注意全屏的是**容器**不是 video 本身，否则自定义控件会消失；iPhone Safari 不支持元素全屏，只能回退 `v.webkitEnterFullscreen()` 用原生控件。

5. **键盘与无障碍**：容器监听 `keydown`（空格播放/暂停、←/→ 快退快进 5s、↑/↓ 音量、M 静音、F 全屏）；按钮加 `aria-label`，进度条用原生 `<input type="range">` 天然支持键盘和读屏，比 div 模拟省事得多。

**最佳实践**：
- 状态以 video 为单一事实源：UI 只响应事件，不自己维护"播放中"标志位，否则快速连点会状态错乱。
- seek 到未缓冲区域会触发 `waiting`，控件要显示 loading，`playing` 时恢复。
- 控制条自动隐藏：监听 `mousemove` 重置定时器，3 秒无操作且播放中才隐藏，暂停时不隐藏。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 拖拽进度条时仍让 `timeupdate` 回写 `seek.value`，导致滑块被"抢回去"、拖拽抖动，需要加 dragging 锁。
- 对 `<video>` 本身调 `requestFullscreen()`，进入全屏后自定义控件不在全屏层里全部消失，应该全屏外层容器。
- 用自定义 div + 鼠标事件模拟进度条，丢掉键盘操作和读屏支持，还要自己处理触摸，远不如 `<input type="range">` 改造。
- 把"是否播放中"存在自己的 state 里而不监听 `play`/`pause` 事件，遇到代码别处调 `video.pause()`（如切后台自动暂停）时按钮状态失真。


**口头回答版**：
> 自定义播放器要隐藏默认控件，做自定义 UI，绑定 play/pause/seek/volume/fullscreen 事件，同步 timeupdate 和状态，处理进度条交互、缓冲、响应式、可访问性。

---

<a id="FB-51-CO-A-019"></a>
### FB-51-CO-A-019：浏览器中的 Media Source Extensions（MSE）是什么？有什么作用？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：MSE、Media Source Extensions、流媒体、DASH、HLS
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 MSE 的概念及其在流媒体播放中的作用。

**参考答案**：

**核心要点**：MSE 让 JavaScript 能把媒体分片"喂"给 `<video>` 播放，把"浏览器下载整个文件再播"变成"JS 控制下载什么、何时追加"，这是 hls.js / dash.js 等一切 JS 流媒体播放器的地基。

**核心对象与机制**：

| 对象 | 作用 |
|------|------|
| `MediaSource` | 媒体源，通过 `URL.createObjectURL` 挂到 video.src |
| `SourceBuffer` | 按 MIME/编码接收分片数据的缓冲区，一个 MediaSource 可挂多个（视频 + 音频分开） |
| `MediaSource.isTypeSupported()` | 静态方法，检测容器+codec 组合是否可播 |

**最小可用流程**：

```javascript
const video = document.querySelector('video');
const ms = new MediaSource();
video.src = URL.createObjectURL(ms);

ms.addEventListener('sourceopen', async () => {
  const mime = 'video/mp4; codecs="avc1.42E01E, mp4a.40.2"';
  if (!MediaSource.isTypeSupported(mime)) throw new Error('不支持该编码');
  const sb = ms.addSourceBuffer(mime);

  const append = (data) =>
    new Promise((resolve) => {
      sb.addEventListener('updateend', resolve, { once: true });
      sb.appendBuffer(data); // 必须等上一次 updateend 后才能再 append
    });

  for (const url of ['seg1.m4s', 'seg2.m4s', 'seg3.m4s']) {
    const buf = await (await fetch(url)).arrayBuffer();
    await append(buf); // 串行追加，并发 append 会抛 InvalidStateError
  }
  ms.endOfStream(); // 点播结束时通知浏览器
});
```

**必须知道的机制细节**：
- `sb.updating` 为 true 期间不能 `appendBuffer`/`remove`，要用 `updateend` 事件串成队列。
- 缓冲无限增长会触发 `QuotaExceededError`，要定期 `sb.remove(0, video.currentTime - 30)` 驱逐已播数据。
- `sb.timestampOffset` 用于拼接时间线不连续的分片（广告插入、seek 后重新对齐）。
- `MediaSource.isTypeSupported` 与 `video.canPlayType` 是两个独立检测：能点播不代表能走 MSE。
- Safari 桌面/iOS 支持 MSE 但历史版本坑多（iOS 17 之前 iPhone 上需 ManagedMediaSource）。

**作用总结**：ABR 自适应码率切换、自定义缓冲/预加载策略、直播追帧、广告拼接、配合 EME 播 DRM 内容——都建立在"JS 掌握喂数据节奏"这个前提上。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 在 `sourceopen` 事件触发前就调 `addSourceBuffer`，直接抛 `InvalidStateError`；把 MediaSource 挂给 video 后忘了等事件。
- 循环里 `await fetch` 后直接连续 `appendBuffer`，不等 `updateend`，第二个分片起就报 `InvalidStateError`；正确做法是维护 append 队列。
- 从不调用 `remove()` 清理已播放的 buffer，长视频播几十分钟后触发 `QuotaExceededError` 或内存暴涨。
- 只用 `video.canPlayType('video/mp4')` 判断就决定走 MSE 方案，没测 `MediaSource.isTypeSupported` 带完整 codecs 参数，在部分浏览器上首分片就失败。


**口头回答版**：
> MSE 允许 JS 动态构建媒体流给 video/audio，用于自适应码率、自定义加载、DRM、低延迟直播。核心是 MediaSource 和 SourceBuffer，要处理 buffer 更新和 append 队列。

---

<a id="FB-51-CO-A-020"></a>
### FB-51-CO-A-020：HLS 和 DASH 有什么区别？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：HLS、DASH、流媒体、协议
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 HLS 和 DASH 两种流媒体协议的区别。

**参考答案**：

**核心要点**：两者都是"HTTP 分片 + 索引文件 + 多码率自适应"的流媒体方案，本质思路相同，差异在标准化组织、索引格式、生态绑定和工程选型上。

**深度对比**：

| 维度 | HLS | DASH (MPEG-DASH) |
|------|-----|------------------|
| 制定方 | Apple（RFC 8216  informational） | MPEG / ISO 国际标准 |
| 索引文件 | m3u8（文本，主 playlist + 媒体 playlist 两级） | MPD（XML，单文件描述 Period/AdaptationSet/Representation） |
| 分片格式 | TS（传统）/ fMP4（iOS 10+） | fMP4 为主 |
| 编解码 | 官方规范围绕 H.264/H.265 + AAC | codec 中立，VP9/AV1 自由组合 |
| 浏览器原生 | Safari/iOS 原生 `<video>` 直放 | 无浏览器原生支持，必须 MSE + dash.js/Shaka |
| DRM 生态 | FairPlay | Widevine / PlayReady |
| 低延迟扩展 | LL-HLS（Partial Segment + Blocking Reload + Preload Hint） | LL-DASH（ chunked CMAF 传输） |

**工程选型视角**：

1. **覆盖 iOS 必须有 HLS**：iPhone 上 MSE 能力受限，HLS 是唯一可靠通路；做"全端一套"时 HLS 是必选项，DASH 是可选项。
2. **CMAF 收敛双协议**：分片统一成 fMP4 + CENC 后，同一批媒体文件同时被 m3u8 和 mpd 索引，存储和 CDN 缓存成本减半——现代方案已很少真的"二选一"。
3. **ABR 灵活性**：DASH 的 MPD 把码率梯度和 SegmentTemplate 时间轴描述得更紧凑（一个文件描述全部），HLS 需要逐级请求主/子 playlist，起播多一次 RTT。
4. **广告与多期内容**：DASH 的 Period 天然支持内容拼接（广告插入、正片分段），HLS 要靠 `#EXT-X-DISCONTINUITY` 处理，播放器实现更容易出音画同步 bug。

**一句话结论**：不是"谁替代谁"，而是"iOS 保底用 HLS，其余看生态；分片层用 CMAF 统一，索引层双发"。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 认为"HLS 是私有协议、DASH 是标准所以应该全面转 DASH"，忽略 iOS Safari 不原生支持 DASH 且 iPhone 上 MSE 长期受限，转完直接丢掉移动端大盘。
- 只说索引文件和分片格式不同，不知道 CMAF + fMP4 已经能让一套分片同时服务两种协议，还在按"TS 一套、fMP4 一套"估算存储成本。
- 把 DRM 和协议混为一谈，以为"用 HLS 就能上 Widevine"——FairPlay 绑 HLS 生态、Widevine/PlayReady 绑 DASH 生态，跨生态组合（如 HLS + Widevine）基本走不通。
- 认为 DASH 延迟天然比 HLS 低，实际两者经典延迟都是 10-30s，低延迟要看 LL-HLS / LL-DASH 这些扩展而不是协议本身。


**口头回答版**：
> HLS 是苹果提出的，m3u8 索引，Safari 原生支持好；DASH 是 MPEG 标准，MPD XML 索引，更灵活跨平台，通常需 MSE。实际常同时提供两种。

---

<a id="FB-51-CO-A-021"></a>
### FB-51-CO-A-021：WebRTC 的核心组件有哪些？

**题型**：概念题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：WebRTC、RTCPeerConnection、RTCDataChannel、实时通信
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 WebRTC 的核心组件及其作用。

**参考答案**：

**核心要点**：WebRTC 由"媒体采集、连接管理、数据传输、网络穿透"四组组件构成，外加一个规范之外但工程上必需的信令通道。

**核心组件**：

1. **MediaDevices.getUserMedia**——采集层
   - 获取摄像头/麦克风，产出 `MediaStream`（含 audio/video track）。
   - 姊妹 API `getDisplayMedia` 采屏幕，`enumerateDevices` 枚举设备。

2. **RTCPeerConnection**——核心枢纽
   - 负责 SDP 协商（`createOffer`/`createAnswer`/`setLocalDescription`/`setRemoteDescription`）。
   - 内部完成 ICE 建连、DTLS 加密握手、SRTP 媒体传输、拥塞控制（GCC）、抖动缓冲、NACK/FEC。
   - `addTrack` 挂媒体轨，`ontrack` 收远端流，`getStats()` 暴露丢包/抖动/码率等监控数据。

3. **RTCDataChannel**——任意数据通道
   - 走 SCTP over DTLS，可配置可靠有序（TCP 式）或不可靠无序（UDP 式，`maxRetransmits`/`maxPacketLifeTime`）。
   - 用于文字聊天、文件传输、游戏状态同步，与音视频复用同一条连接。

4. **SDP（RTCSessionDescription）**——能力协商格式
   - 描述编解码列表、码率、媒体方向、ICE 信息等；Offer/Answer 模型互换后双方才知道"能用什么 codec 收发几路流"。

5. **ICE / STUN / TURN**——穿透层
   - ICE 收集三类候选：host（局域网）、srflx（STUN 反射出的公网地址）、relay（TURN 中继）。
   - STUN 只查地址，流量极小；TURN 真转发媒体流，是对称 NAT 下的兜底，成本最高。
   - `onicecandidate` 里拿到候选要立刻发给对端（trickle ICE）。

6. **信令服务器（规范外）**——交换 SDP 和 ICE candidate 的通道
   - WebRTC 故意不定义信令，WebSocket / SSE / 轮询都行；它只传控制消息，不传媒体。

**组件关系图**：

```text
getUserMedia ──► MediaStream ──addTrack──► RTCPeerConnection ◄──► 信令服务器(SDP/ICE)
                                              │        ▲            │
                                          SRTP 媒体   RTCDataChannel│
                                              │        │            │
                                     STUN/TURN (ICE 穿透与建连) ────┘
```


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 把信令服务器当成 WebRTC 规范的一部分，回答"用 WebSocket 建立 WebRTC 连接"——信令只是工程实现选择，规范刻意不约束。
- 只配 STUN 不配 TURN 就上线，对称型 NAT（常见于企业网、部分 4G）下 srflx 候选打洞失败，通话直接连不通。
- 认为 DataChannel 和音视频走两条连接，实际上同一条 RTCPeerConnection 里 SCTP 与 SRTP 复用同一 ICE/DTLS 通道。
- 把 SDP 理解成"连接地址"，实际 SDP 描述的是媒体能力与参数，网络路径是 ICE candidate 负责交换的，两者都要经信令发给对端。


**口头回答版**：
> WebRTC 核心有 getUserMedia 获取媒体、RTCPeerConnection 建立连接、RTCDataChannel 传数据、SDP 描述、ICE 穿透、信令服务器交换信息。连接通过 offer/answer/ICE 完成。

---

<a id="FB-51-CO-B-009"></a>
### FB-51-CO-B-009：浏览器如何捕获屏幕或摄像头？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 音视频前端
**标签**：屏幕捕获、getDisplayMedia、getUserMedia、MediaStream
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器中获取摄像头画面和屏幕共享的方法。

**参考答案**：

**核心要点**：摄像头/麦克风用 `getUserMedia`，屏幕共享用 `getDisplayMedia`，两者都返回 `MediaStream` 且都要求安全上下文 + 用户授权，但授权模型、约束参数和隐私提示完全不同。

**1. 摄像头/麦克风——getUserMedia**：

```javascript
const stream = await navigator.mediaDevices.getUserMedia({
  video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
  audio: { echoCancellation: true, noiseSuppression: true },
});
videoEl.srcObject = stream;
```

**2. 屏幕共享——getDisplayMedia**：

```javascript
const stream = await navigator.mediaDevices.getDisplayMedia({
  video: { frameRate: { ideal: 15 } },
  audio: true, // 仅部分浏览器支持，Chrome 只能分享标签页/整个屏幕的系统声音
});
```

**两者关键差异**：

| 维度 | getUserMedia | getDisplayMedia |
|------|--------------|-----------------|
| 授权方式 | 权限弹窗，可记住选择 | 每次都弹系统级选择器，不能持久授权 |
| 选择目标 | 代码用约束/deviceId 指定设备 | 由用户在弹窗里选屏幕/窗口/标签页 |
| `deviceId` / `facingMode` 约束 | 支持 | 不支持 |
| 系统音频 | 不涉及 | 仅 Chrome/Edge 部分场景支持，Safari/Firefox 基本不行 |
| 移动端支持 | 好 | 基本不支持 |
| 结束感知 | track.stop() 主动停 | 用户点浏览器"停止共享"条，需监听 `track.onended` |

**3. 设备枚举与切换**：

```javascript
const devices = await navigator.mediaDevices.enumerateDevices();
const cameras = devices.filter(d => d.kind === 'videoinput');
// 切换摄像头：用 deviceId 精确约束重新 getUserMedia
await navigator.mediaDevices.getUserMedia({
  video: { deviceId: { exact: cameras[1].deviceId } },
});
```

注意：未授权前 `enumerateDevices` 返回的 `label` 是空字符串，要先 getUserMedia 拿到一次授权才能拿到设备名。

**4. 资源释放**：`stream.getTracks().forEach(t => t.stop())`；组件卸载、弹窗关闭时都要调用，否则摄像头指示灯常亮。

**最佳实践**：
- 捕获 `NotAllowedError`（拒绝）、`NotFoundError`（无设备）、`NotReadableError`（被占用）分别提示。
- 屏幕共享必须监听 `stream.getVideoTracks()[0].onended`，用户从系统条停止共享时同步更新 UI。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 试图给 `getDisplayMedia` 传 `deviceId` 或 `facingMode` 约束来"自动选择主屏"——规范不允许，选哪个画面只能由用户在系统弹窗里决定。
- 用户点浏览器"停止共享"后 UI 还停在"共享中"，因为没监听 video track 的 `ended` 事件。
- 在未授权状态下调 `enumerateDevices` 拿空 label 就当设备名展示，出现一排"Camera 1/Camera 2"无意义选项。
- 用 `getUserMedia({ video: true })` 去"截屏"，它只能拿摄像头，屏幕内容必须走 `getDisplayMedia`。


**口头回答版**：
> 浏览器用 getUserMedia 捕获摄像头麦克风，getDisplayMedia 屏幕共享，enumerateDevices 枚举设备，通过 deviceId 切换，记得 stop tracks。

---

<a id="FB-51-CO-B-010"></a>
### FB-51-CO-B-010：Canvas 如何实现视频帧处理？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 音视频前端
**标签**：Canvas、video、帧处理、图像处理
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明如何使用 Canvas 对视频帧进行处理。

**参考答案**：

**核心要点**：视频帧处理的标准链路是 `drawImage(video)` 把当前帧画到 Canvas → `getImageData` 拿像素 → 逐像素计算 → `putImageData` 写回；CPU 像素遍历只适合低分辨率，生产上要考虑 WebGL/OffscreenCanvas。

**最小可运行示例（灰度滤镜）**：

```html
<video id="v" src="demo.mp4" crossorigin="anonymous" muted autoplay loop playsinline></video>
<canvas id="c" width="640" height="360"></canvas>
<script>
  const v = document.getElementById('v');
  const c = document.getElementById('c');
  const ctx = c.getContext('2d', { willReadFrequently: true }); // 提示浏览器别把它放 GPU

  function process() {
    ctx.drawImage(v, 0, 0, c.width, c.height);          // 1. 画当前帧
    const frame = ctx.getImageData(0, 0, c.width, c.height); // 2. 拿像素 RGBA
    const d = frame.data;
    for (let i = 0; i < d.length; i += 4) {
      const gray = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]; // 3. 逐像素处理
      d[i] = d[i + 1] = d[i + 2] = gray;
    }
    ctx.putImageData(frame, 0, 0);                       // 4. 写回
    requestAnimationFrame(process);
  }
  v.addEventListener('playing', process);
</script>
```

**像素数据要点**：`ImageData.data` 是 `Uint8ClampedArray`，每像素 4 字节按 R、G、B、A 排列；`d.length = width × height × 4`，640×360 一帧约 92 万元素，1080p 一帧约 830 万——CPU 遍历毫秒级耗时，这就是性能瓶颈所在。

**性能优化路线**（按投入排序）：
1. **降采样**：把 1080p 画到 320×180 的小 canvas 上处理，很多场景（如取主色调、人脸预检测）精度足够。
2. **`willReadFrequently: true`**：频繁 getImageData 时避免 GPU↔CPU 同步开销。
3. **OffscreenCanvas + Web Worker**：像素计算搬到 Worker，主线程不掉帧。
4. **WebGL/WebGPU shader**：滤镜本质是对每个像素的并行计算，GPU fragment shader 一次绘制完成，比 JS 循环快两个数量级。
5. **帧率匹配**：逐帧处理用 `video.requestVideoFrameCallback` 而不是 rAF，避免视频 24fps 却按 60Hz 重复处理同一帧。

**跨域限制**：视频不带 CORS 响应头时，只要 `drawImage` 过它，canvas 就被"污染"（tainted），`getImageData`/`toDataURL` 抛 `SecurityError`；需要服务端配 `Access-Control-Allow-Origin` 且 video 标签加 `crossorigin="anonymous"`。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 视频跨域没配 CORS 也没加 `crossorigin="anonymous"`，`drawImage` 看似正常，一调 `getImageData` 就抛 SecurityError 且画布此后永久污染，只能换新 canvas。
- 对 1080p 视频在主线程逐帧 `getImageData` 跑滤镜，单帧 10ms+ 直接卡 UI；没做降采样或 WebGL 化。
- 拿 `canvas.clientWidth`（CSS 尺寸）当像素尺寸去 getImageData，DPR>1 或 CSS 缩放时区域算错，应该用 `canvas.width/height`。
- 用 `requestAnimationFrame` 驱动 24fps 视频的逐帧处理，60Hz 下近六成回调在处理同一帧，白白浪费 CPU，应改用 `requestVideoFrameCallback`。


**口头回答版**：
> Canvas 处理视频帧：drawImage 绘制，getImageData 获取像素，修改 pixels，putImageData 写回。可放 Worker，或用 WebGL/WebGPU 加速，注意跨域限制。

---

<a id="FB-51-CO-B-011"></a>
### FB-51-CO-B-011：什么是 Web Audio API？它有哪些应用场景？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 音视频前端
**标签**：Web Audio API、音频处理、可视化、合成
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明 Web Audio API 的概念和常见应用场景。

**参考答案**：

**核心要点**：Web Audio API 是基于"音频图（Audio Graph）"模型的浏览器音频引擎——把音频看成在节点（Node）间流动的信号，通过连接节点完成播放、处理和输出，定位是**低延迟、可编程**的音频处理，而 `<audio>` 标签只是"播放器"。

**音频图模型**：

```text
输入节点 (Source) → 处理节点 (Processing) → 输出 (destination)
OscillatorNode       GainNode 音量            扬声器
BufferSourceNode     BiquadFilterNode 滤波
MediaElementSource   AnalyserNode 分析（不修改信号）
MediaStreamSource    DynamicsCompressorNode 压限
                     PannerNode 空间定位 / ConvolverNode 混响
                     AudioWorkletNode 自定义 DSP
```

**最小示例（播放一个提示音并控制音量）**：

```javascript
const ctx = new AudioContext();
const gain = ctx.createGain();
gain.gain.value = 0.3;
gain.connect(ctx.destination);

const res = await fetch('beep.mp3');
const buffer = await ctx.decodeAudioData(await res.arrayBuffer());
const src = ctx.createBufferSource();
src.buffer = buffer;
src.connect(gain);
src.start();
```

**典型应用场景**：

1. **音频可视化**：AnalyserNode 出频谱/波形数据，喂给 Canvas（播放器动效、KTV 应用）。
2. **游戏音效**：多路短音效低延迟混音、PannerNode 做 3D 方位音（脚步声从左后方来）——`<audio>` 的并发和延迟都撑不住。
3. **音乐工具**：在线节拍器、合成器（OscillatorNode）、调音器（时域数据算基频）、简易 DAW。
4. **实时语音处理**：麦克风流接 AudioWorklet 做降噪/变声/VAD 静音检测，再把处理后的流送进 WebRTC。
5. **无障碍与提示**：精确控制提示音的音量包络、淡入淡出（`gain.gain.linearRampToValueAtTime`），避免突兀爆音。

**与 `<audio>` 的取舍**：只是"播一首歌"就用 `<audio>`（自带缓冲、流媒体、省电）；需要实时处理、可视化、精确调度（如音乐游戏按拍点触发）才上 Web Audio。

**注意**：AudioContext 创建后常处于 `suspended`，必须在用户手势里 `ctx.resume()`；`decodeAudioData` 会把整段音频解码进内存，长音频（整首歌）不该走 BufferSource。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 用 Web Audio 播放整首歌曲：把几分钟的音频 `decodeAudioData` 成 PCM，一首歌就占几十上百 MB 内存，长音频该用 `<audio>` 或 MediaElementSource 桥接。
- 每次播一个音效都 `new AudioContext()`，Chrome 限制同时存活的 context 数量（约 6 个），超出后新建的没有声音；应全局复用一个。
- 页面加载完就创建 AudioContext 并播放，忽略自动播放策略导致 context 卡在 suspended，全程无声也不报错。
- 用 `setTimeout` 按节拍调度音符，JS 定时器误差几十毫秒导致节奏漂移，应该用 AudioContext 的采样级时钟 `ctx.currentTime` 提前排程（lookahead scheduling）。


**口头回答版**：
> Web Audio API 基于音频图模型，核心节点有 AudioContext、Source、Gain、Analyser、Filter、Panner 等。应用包括音频可视化、实时处理、游戏音频、音乐应用、语音处理。

---

<a id="FB-51-CP-P-025"></a>
### FB-51-CP-P-025：如何实现音频可视化效果？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：音频可视化、Web Audio API、Canvas、频谱
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明实现音频可视化（波形图/频谱图）的思路。

**参考答案**：

**核心要点**：可视化的数据通路是"音频源 → AnalyserNode → 时域/频域数据 → 渲染"，入门用 Canvas 柱状图，生产级要解决三个真问题：频谱线性分布不符合人耳、大量条形的渲染性能、以及数据平滑。

**完整数据通路**：

```javascript
const audioCtx = new AudioContext();
const source = audioCtx.createMediaElementSource(audioEl); // 或 createMediaStreamSource(麦克风)
const analyser = audioCtx.createAnalyser();
analyser.fftSize = 2048;
analyser.smoothingTimeConstant = 0.8; // 0~1，越大越平滑，默认 0.8
source.connect(analyser);
analyser.connect(audioCtx.destination); // 别忘接到输出，否则只分析不出声

const bins = new Uint8Array(analyser.frequencyBinCount); // fftSize/2 = 1024
```

- 频域：`analyser.getByteFrequencyData(bins)`（0-255），画频谱。
- 时域：`analyser.getByteTimeDomainData(bins)`（128 为中心），画波形。

**生产级的三个关键处理**：

1. **对数频率映射**：`getByteFrequencyData` 的 bin 是线性分布的——fftSize 2048、采样率 48kHz 时，前 100 个 bin 只覆盖 0~1.2kHz（低频区细节爆棚），后面 900 多个 bin 挤在 12k~24kHz（人耳不敏感）。应按 `bin = floor(pow(f/ fmax, 1/log) * binCount)` 之类的对数刻度重采样到 32/64 根显示条，低频多给条数。

2. **渲染性能**：64 根条用 Canvas 2D 没问题；上千粒子/波形点或全屏背景动效要上 WebGL（或把 bar 合成一张图用 transform 复用）。数据获取与渲染解耦：analyser 数据可以在每帧取，但布局计算（颜色、缓动）别重复分配对象。

3. **动画平滑**：直接映射数据会"跳"，常用做法是每帧 `value = max(raw, lastValue * 0.85)`（快升慢降），配合 `smoothingTimeConstant` 得到专业感的律动。

**麦克风实时可视化**：

```javascript
const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
const mic = audioCtx.createMediaStreamSource(stream);
mic.connect(analyser); // 注意：不要再 connect destination，会自激啸叫
```

**延伸玩法**：用频域数据做节拍检测（低频段能量突增 = 鼓点）、用 `getFloatTimeDomainData` 算过零率/自相关做基频检测（调音器）。

**性能注意**：AudioContext 在页面隐藏时继续跑会白耗电，监听 `visibilitychange` 调 `audioCtx.suspend()`；`fftSize` 越大频率分辨率越高但时间分辨率越差、单次计算越贵，音乐可视化 2048、语音检测 512 就够。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- `createMediaElementSource` 之后忘了把 analyser 接回 `destination`，频谱在动但扬声器没声；或者同一个 audio 元素被调了两次 `createMediaElementSource` 直接抛 InvalidStateError（一个元素只能被接一个 context 一次）。
- 麦克风可视化把 `mic.connect(audioCtx.destination)` 也接上了，扬声器回授到麦克风形成啸叫；纯分析场景不该接输出。
- 把线性 bin 数据一对一画成柱子，结果低频挤在左边一厘米、高频一大片平缓无变化，视觉效果死板，没做对数重采样。
- 在 rAF 回调里每帧 `new Uint8Array` 和拼接模板字符串，GC 压力下动画掉帧；数组应在闭包里复用。


**口头回答版**：
> 音频可视化用 AudioContext + AnalyserNode 连接音频源，getByteFrequencyData 获取频域数据，在 requestAnimationFrame 中用 Canvas/WebGL 绘制频谱条或波形。

---

<a id="FB-51-CP-P-026"></a>
### FB-51-CP-P-026：如何实现浏览器端录音并导出音频文件？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：录音、MediaRecorder、音频、导出
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器端录音并导出为音频文件的方案。

**参考答案**：

**核心要点**：快速方案是 `getUserMedia + MediaRecorder` 直接导出 webm/ogg；要求 WAV/MP3 或边录边传时，要自己拿 PCM——用 AudioWorklet 采集原始采样，编码封装由前端库或服务端完成。

**方案一：MediaRecorder（最简单）**：

```javascript
const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
const mime = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/ogg']
  .find(t => MediaRecorder.isTypeSupported(t));

const recorder = new MediaRecorder(stream, { mimeType: mime });
const chunks = [];
recorder.ondataavailable = e => e.data.size && chunks.push(e.data);
recorder.onstop = () => {
  const blob = new Blob(chunks, { type: mime });
  const a = Object.assign(document.createElement('a'), {
    href: URL.createObjectURL(blob),
    download: 'recording.webm',
  });
  a.click();
};
recorder.start(1000); // timeslice=1s：每秒给一块，可边录边传、防长时间录制丢数据
```

要点：`timeslice` 参数让 `ondataavailable` 分段触发，长录音时把 chunk 直接流式上传（配合分片上传协议），而不是全堆内存等 stop。Safari 14.1+ 支持 MediaRecorder 但偏好 `audio/mp4`。

**方案二：AudioWorklet 采 PCM → 编码 WAV/MP3**：

MediaRecorder 给不了 WAV/MP3，需要自己拿原始采样：

```javascript
const source = audioCtx.createMediaStreamSource(stream);
await audioCtx.audioWorklet.addModule('recorder-worklet.js');
const node = new AudioWorkletNode(audioCtx, 'recorder-worklet');
source.connect(node); // 不接 destination，避免回放自激
node.port.onmessage = e => pcmChunks.push(e.data); // Float32Array 原始采样
```

- **WAV**：PCM 加 44 字节 RIFF 头即可，纯 JS 几十行搞定，无损但体积大（16bit/48kHz 单声道约 5.6MB/分钟）。
- **MP3**：PCM 喂给 lamejs（LAME 的 JS 移植），有损压缩后体积小一个数量级。

**方案三：服务端转码**：前端只传 MediaRecorder 的 webm/opus 原始流，服务端 FFmpeg 统一转 MP3/AAC。兼容性最好、前端零编码负担，是多数生产系统的选择。

**工程要点**：
- 时长与内存：1 小时以上录音必须分片落盘（IndexedDB）或流式上传，不能全存 `chunks` 数组。
- 权限与设备：`NotAllowedError`（拒绝）/`NotFoundError`（无麦克风）/`NotReadableError`（被其他应用占用）分别提示。
- 结束清理：`recorder.stop()` 后 `stream.getTracks().forEach(t => t.stop())`，否则麦克风指示灯常亮。
- 采样率陷阱：AudioContext 默认采样率跟随设备（常见 48kHz），MP3 编码前注意 lamejs 需要 44.1kHz 时要重采样。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 不传 `timeslice` 调 `recorder.start()`，录了 40 分钟数据全在内存，页面崩溃或被 kill 后整段录音丢失；且 `ondataavailable` 只在 stop 时才触发一次。
- 期望 MediaRecorder 直接产出 MP3/WAV，发现只有 webm/ogg/mp4 后束手无策——这两种格式要么走 PCM 自己编码，要么服务端转。
- 用已废弃的 `ScriptProcessorNode` 采 PCM，主线程一卡音频就丢采样，录音出现规律的"咔哒"断点；应迁移到 AudioWorklet。
- 录完只 `recorder.stop()` 不 `track.stop()`，系统麦克风占用标志不消失，用户以为还在被监听。


**口头回答版**：
> 浏览器录音用 getUserMedia 获取麦克风，MediaRecorder 录制数据，stop 后合成 Blob 导出。要导出 MP3/WAV 用额外库，可配合 Web Audio 做实时处理。

---

<a id="FB-51-CP-P-027"></a>
### FB-51-CP-P-027：如何实现视频转码或格式转换？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：视频转码、ffmpeg、wasm、格式转换
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器端实现视频转码的方案。

**参考答案**：

**核心要点**：浏览器端转码有三条路线——ffmpeg.wasm（功能全但慢而重）、WebCodecs + muxer（原生编解码快但组装复杂）、Canvas + MediaRecorder（只能算"重编码录制"，输出受限）；选型按"格式需求 × 文件大小 × 兼容性"决定，大文件高画质一律回服务端。

**路线一：ffmpeg.wasm（通用性最强）**：

FFmpeg 编到 WebAssembly，在浏览器里跑完整 FFmpeg 命令：

```javascript
import { FFmpeg } from '@ffmpeg/ffmpeg';
import { fetchFile } from '@ffmpeg/util';

const ffmpeg = new FFmpeg();
ffmpeg.on('progress', ({ progress }) => updateBar(progress));
await ffmpeg.load({ coreURL: '/wasm/ffmpeg-core.js' }); // 核心 wasm 约 30MB

await ffmpeg.writeFile('in.mov', await fetchFile(file));
await ffmpeg.exec([
  '-i', 'in.mov',
  '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23',
  '-c:a', 'aac', '-movflags', '+faststart',
  'out.mp4',
]);
const data = await ffmpeg.readFile('out.mp4'); // Uint8Array → Blob 下载
```

代价：core 体积约 25~30MB、纯软编软解（wasm SIMD 加速有限），1 分钟 1080p 视频转码往往要数分钟，多线程版（SharedArrayBuffer）要求页面配 COOP/COEP 跨域隔离头。

**路线二：WebCodecs + muxer（性能最好）**：

```text
EncodedVideoChunk → VideoDecoder → VideoFrame → (Canvas/WebGL 处理) → VideoEncoder → EncodedVideoChunk → muxer 封装
```

- 解码/编码走系统硬编硬解，速度比 ffmpeg.wasm 快一个数量级。
- 需要自己解封装（mp4box.js 解 MP4）和封装（mp4-muxer / webm-muxer），API 底层、工程量大。
- 兼容性：Chrome/Edge 94+，Safari 16.4+ 部分支持，需要特性检测和降级。

**路线三：Canvas + MediaRecorder（伪转码）**：video 逐帧画到 canvas，`canvas.captureStream()` 录成 webm——只能实时速度跑一遍（1 分钟视频花 1 分钟），输出格式受限，只适合"加个水印/滤镜重新导出"这类轻需求。

**选型决策**：

| 场景 | 推荐 |
|------|------|
| 几十 MB 内、格式杂（MOV→MP4）、非高频 | ffmpeg.wasm |
| 实时性要求高（剪辑导出、云游戏） | WebCodecs + muxer |
| 加滤镜/水印重新导出 | Canvas + MediaRecorder |
| 大文件、高画质、批量 | 服务端 FFmpeg（前端只做分片上传） |

**通用优化**：转码放 Web Worker（ffmpeg.wasm 本身就是 Worker 架构）；给进度反馈；`URL.revokeObjectURL` 和 `ffmpeg.deleteFile` 及时释放内存，wasm 内存峰值很容易顶到浏览器单 tab 上限（约 2~4GB）。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 把几百 MB 的视频交给 ffmpeg.wasm 转码，wasm 线性内存暴涨加上输入输出双份文件，直接 OOM 崩 tab；浏览器端转码只适合小文件。
- 想用 WebCodecs 却忽略解封装/封装：WebCodecs 只吃编码后的裸码流（EncodedVideoChunk），不认识 MP4 容器，缺了 mp4box.js 解复用这步根本拿不到 chunk。
- 引入多线程版 ffmpeg-core 但没给页面配 `Cross-Origin-Opener-Policy` / `Cross-Origin-Embedder-Policy`，SharedArrayBuffer 不可用，默默退化成单线程甚至直接报错。
- 用 Canvas + MediaRecorder"转码"并期待比原片快进：它本质是实时播放重录，输出码率/格式不可控，时长 1:1 耗时。


**口头回答版**：
> 浏览器端转码可用 ffmpeg.wasm、WebCodecs API、MediaRecorder。ffmpeg.wasm 功能全但体积大，WebCodecs 性能高但底层。大文件建议服务端处理。

---

<a id="FB-51-CP-P-028"></a>
### FB-51-CP-P-028：如何实现视频直播的低延迟播放？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：直播、低延迟、WebRTC、HLS、DASH
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明实现低延迟视频直播的技术方案。

**参考答案**：

**核心要点**：低延迟直播是"协议选型 + 播放器缓冲策略 + 服务端 GOP/分片"三方协作的结果；前端的核心决策是按延迟目标选协议，并在播放器侧做缓冲压缩与追帧。

**协议选型矩阵**：

| 方案 | 端到端延迟 | 并发能力 | 前端接入 | 典型场景 |
|------|-----------|---------|---------|---------|
| WebRTC | 200~500ms | 依赖 SFU，成本高 | RTCPeerConnection | 连麦、互动课、电商秒杀讲解 |
| HTTP-FLV over WebSocket | 1~3s | 中（长连接） | flv.js → MSE | 秀场、游戏直播（国内主流） |
| LL-HLS / LL-DASH | 2~5s | 高（CDN 分片） | hls.js 低延迟模式 | 大规模赛事、发布会 |
| 传统 HLS | 10~30s | 最高 | hls.js / Safari 原生 | 对延迟不敏感的点播式直播 |

**播放器侧降延迟手段（以 flv.js / hls.js 为例）**：

1. **压缩缓冲**：hls.js 把 `maxBufferLength` 从默认 30s 压到 3~6s、`liveSyncDurationCount` 设为 1~2 个分片；缓冲即延迟，缓冲砍多少延迟降多少，但抗抖动能力同步下降。
2. **追帧（catch-up）**：周期性比较 `video.buffered.end(0) - video.currentTime`（落后量），超过阈值（如 3s）时把 `playbackRate` 提到 1.05~1.2 悄悄追赶，接近边缘后恢复 1.0；差距过大（>10s）直接 seek 到直播边缘，别硬追。
3. **卡住即重连**：`waiting` 持续 N 秒或 fetch 分片超时，销毁重建拉流会话并换 CDN 线路，比傻等恢复体验好。

**服务端配合（面试加分项）**：GOP 从 2s 压到 1s（首帧和追帧都快）；LL-HLS 用 Partial Segment + Blocking Playlist Reload；边缘节点就近接入。

**关键取舍**：延迟 ↔ 流畅 ↔ 成本不可兼得。WebRTC 延迟最低但每路成本最高；HLS 系延迟越高越稳越便宜。给面试官讲清"为什么是 2s 而不是 0.5s"比堆方案更加分。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 用传统 HLS 硬扛低延迟需求，把分片从 6s 砍到 1s 却不改播放器缓冲逻辑，延迟没降多少，分片数暴涨导致 CDN 请求放大、m3u8 轮询开销和卡顿齐升。
- 播放器追帧直接把 `playbackRate` 拉到 2 倍，观众明显听出声音变调；正确做法是 1.05~1.2 倍微速追，差距过大直接跳帧到直播边缘。
- 给所有人一律上 WebRTC，没意识到 WebRTC 每路都要 SFU 转发带宽，万人房间成本爆炸；大规模分发应该用 LL-HLS/FLV，WebRTC 只留给需要上麦互动的用户。
- 只优化播放器不管服务端 GOP：GOP 2 秒意味着新观众最多等 2 秒才有第一个关键帧，首帧和追帧的下限被服务端锁死，前端再调也突破不了。


**口头回答版**：
> 低延迟直播方案：WebRTC 延迟最低适合互动，LL-HLS/LL-DASH 延迟 2-3 秒兼容好，WebSocket FLV 也可。要减少 GOP、降低 buffer、用边缘节点，但低延迟可能牺牲流畅度。

---

<a id="FB-51-CP-P-029"></a>
### FB-51-CP-P-029：浏览器端如何实现视频剪辑功能？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：视频剪辑、浏览器、Canvas、ffmpeg、时间轴
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器端实现基础视频剪辑功能的技术方案。

**参考答案**：

**核心要点**：轻量剪辑的关键认知是"前端只做决策和预览，不动原始码流"——用 EDL（编辑决策表）记录用户的裁剪/拼接意图，预览靠 video + Canvas，最终合成按复杂度分流到"无损裁剪服务端做 / ffmpeg.wasm 浏览器做 / WebCodecs 做"。

**功能分层实现**：

1. **预览**：`<video>` 加载原片播放；Canvas 负责帧级预览（拖动时间轴时 seek 到对应帧 `drawImage` 显示）和缩略图条（隔 N 秒截一张小图拼成胶片条）。

2. **时间轴交互**：轨道条上拖出入点，数据层只记：

```javascript
const edl = [
  { src: 'a.mp4', in: 12.5, out: 45.0 },   // 第 1 段：12.5s~45s
  { src: 'a.mp4', in: 60.0, out: 90.0 },   // 第 2 段
  { src: 'b.mp4', in: 0,    out: 20.0, filter: 'grayscale' },
];
```

3. **剪辑预览**：按 EDL 顺序播放——单个 video 元素监听 `timeupdate`，到 out 点跳到下一片段的 in 点；纯裁剪拼接预览足够流畅，跨片段转场/滤镜才需要 Canvas/WebGL 合成。

4. **导出分流**：
   - **纯裁剪拼接、单文件**：把 EDL 发给服务端 FFmpeg（`ffmpeg -ss 12.5 -to 45 -c copy` 无损切段再 concat），前端零算力消耗，秒级完成。
   - **无服务端/隐私敏感**：ffmpeg.wasm 在浏览器端做同样的事，适合小文件。
   - **带滤镜/转场/字幕**：需要逐帧解码→合成→重编码，走 WebCodecs + muxer（性能好）或 ffmpeg.wasm（兼容好），这是重工程。

**性能与体验要点**：
- 缩略图条生成放 Web Worker，或干脆服务端预生成雪碧图（storyboard）一次加载。
- `-c copy` 无损裁剪的切口只能落在关键帧上，非关键帧入点会切到前一个关键帧导致偏差；要精确到帧必须重编码入点 GOP，这是音视频剪辑的经典坑。
- 大视频分片加载/预加载当前片段，避免拖时间轴白屏。

**边界**：浏览器端剪辑的定位是"轻剪辑"（裁剪、拼接、简单滤镜）；多轨道、调色级滤镜、长片导出仍是服务端或本地桌面方案的领地。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 试图在前端用 `-c copy` 式思路做"无损精确裁剪"，不知道关键帧对齐问题——入点不是关键帧时切口会偏到前一个 IDR，用户切的 12.5s 可能变成 11.8s，必须重编码入点所在 GOP 才能帧级精确。
- 剪辑过程直接改写原始 ArrayBuffer 或频繁 `video.src` 切换 blob，预览卡且内存暴涨；正确模型是 EDL 记录意图、原文件只读。
- 时间轴缩略图在主线程逐秒 seek 截图，整个页面冻住几十秒；应该放 Worker 或让服务端出雪碧图。
- 所有效果都想在浏览器实时合成，没做"简单任务分流给服务端"的降级，结果几百 MB 素材在 ffmpeg.wasm 里 OOM。


**口头回答版**：
> 浏览器端视频剪辑用 video + Canvas 预览，时间轴管理片段，Canvas 截帧，记录入点出点，简单裁剪传服务端，复杂用 ffmpeg.wasm。注意性能，缩略图放 Worker。

---

<a id="FB-51-CP-P-030"></a>
### FB-51-CP-P-030：如何实现 360 度全景视频播放？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：全景视频、VR、WebGL、Three.js、Equirectangular
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器端实现 360 度全景视频播放的方案。

**参考答案**：

**核心要点**：全景视频 = 等距圆柱投影（Equirectangular）视频贴到反向球体内表面 + 相机放球心 + 交互改相机朝向，用 Three.js 二十行就能跑起来；真正的难点在大码率流式加载和移动端性能。

**最小实现（Three.js）**：

```javascript
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000); // 相机在球心
const renderer = new THREE.WebGLRenderer();

const video = document.createElement('video');
video.src = 'pano.mp4';
video.crossOrigin = 'anonymous';
video.loop = video.muted = true;
video.playsInline = true;
video.play();

const texture = new THREE.VideoTexture(video);
const geometry = new THREE.SphereGeometry(500, 60, 40);
geometry.scale(-1, 1, 1); // 关键：翻面，让贴图从球内可见
const sphere = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map: texture }));
scene.add(sphere);

// 拖拽旋转：改 camera 朝向（用 OrbitControls 的 spherical 模式或手写 pointer 事件）
renderer.setAnimationLoop(() => {
  camera.lookAt(targetFromYawPitch(yaw, pitch));
  renderer.render(scene, camera);
});
```

**要点拆解**：

1. **片源格式**：主流是 2:1 的 Equirectangular（赤道圆柱投影），极区拉伸变形是固有的；高端方案用 Cubemap 或等角方块投影（EAC）减少极区浪费。
2. **交互**：桌面鼠标拖拽 + 滚轮调 FOV（缩放）；移动端 `DeviceOrientationEvent`（iOS 13+ 需 `requestPermission`）做陀螺仪视角。
3. **VR 模式**：WebXR 接管渲染，左右眼各一个 viewport 渲染立体；低端方案退化为 Cardboard 式双目分屏。
4. **性能核心矛盾**：全景有效视野只有约 90°，但为了任意方向可看，整帧 4K/8K 都要解码，码率和解码压力远超普通视频。
   - 分辨率分级：移动端 2K、桌面 4K 起步，按 `navigator.hardwareConcurrency` 和实测卡顿降级。
   - 进阶方案是 viewport-adaptive streaming：按视角区域分 tile 编码，只给视野内 tile 传高码率（Facebook/YouTube 的做法），纯前端难以独立完成，需服务端配合。
5. **流式加载**：全景片源普遍很大，必须 HLS/DASH 分片，不要整文件 MP4 直链。
6. **移动端代价**：8K 全景解码 + WebGL 渲染发热耗电显著，要给"省电影度降级"开关。

**现成方案**：不强求自研可选 Pannellum（轻量）、photo-sphere-viewer、A-Frame（声明式 WebXR）；自研价值在于和自家播放器/埋点/DRM 体系打通。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 球体不做 `geometry.scale(-1, 1, 1)` 翻面（或等价地把材质设为 `side: THREE.BackSide`），贴图在球体外表面，相机在球心看到一片黑/镜像画面。
- 拿普通 16:9 视频直接贴球当"全景"，画面扭曲错位——片源必须是 2:1 的 Equirectangular 投影，两者坐标系不同。
- 整文件 MP4 直链播放 8K 全景，首帧等几十秒、内存暴涨；全景必须走 HLS/DASH 分片流式加载。
- iOS 上没处理 `DeviceOrientationEvent.requestPermission()`，陀螺仪静默失效，用户晃手机视角不动；也没回退到触摸拖拽。


**口头回答版**：
> 全景视频常用 Equirectangular 格式，用 WebGL/Three.js 将球体反向后贴视频纹理，相机在中心，支持鼠标拖拽和陀螺仪，VR 模式用 WebXR。注意大文件流式加载和移动端耗电。

---

<a id="FB-51-CP-P-031"></a>
### FB-51-CP-P-031：多媒体前端开发中如何处理不同浏览器的格式兼容性？

**题型**：综合开放题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：多媒体、兼容性、格式、canPlayType、降级
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器中视频/音频格式兼容性的处理策略。

**参考答案**：

**核心要点**：格式兼容性的本质是"能力检测 + 多格式供给 + 优雅降级"：前端用 codec 级检测选路，服务端按转码矩阵备好主流格式，播放失败要有兜底链路和数据回流。

**1. 检测——必须是 codec 级，不是容器级**：

```javascript
const v = document.createElement('video');
// 返回 '' / 'maybe' / 'probably'，只信 'probably'
v.canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"'); // H.264 Baseline + AAC
v.canPlayType('video/mp4; codecs="hev1.1.6.L93.B0"');        // H.265
v.canPlayType('video/webm; codecs="vp9, opus"');

// MSE 场景要用另一套检测
MediaSource.isTypeSupported('video/mp4; codecs="avc1.640028"');
```

`avc1.42E01E` 这类字符串编码了 codec + profile + level，只写 `'video/mp4'` 检测结果没有意义。`canPlayType` 和 `MediaSource.isTypeSupported` 是两套独立能力，点播能播不代表 MSE 能喂。

**2. 供给——多 source 兜底 + 服务端转码矩阵**：

```html
<video controls>
  <source src="a.hevc.mp4" type='video/mp4; codecs="hev1.1.6.L93.B0"'>
  <source src="a.av1.webm" type='video/webm; codecs="av01.0.04M.08"'>
  <source src="a.h264.mp4" type='video/mp4; codecs="avc1.42E01E"'>
</video>
```

浏览器自上而下选第一个 `type` 能播的。服务端常备矩阵：H.264 MP4（全兼容保底）、HLS（iOS/直播）、WebM VP9/AV1（Chrome 系省带宽）。

**3. 编码选型认知**：

| Codec | 兼容性 | 压缩率 | 定位 |
|-------|--------|--------|------|
| H.264 | 通吃 | 基准 | 兜底必选 |
| H.265/HEVC | Apple 全系 + 部分 Android/Edge | +30~50% | 苹果生态省带宽 |
| VP9 | Chrome/Firefox/Android | +30% | YouTube 系 |
| AV1 | 新版 Chrome/Firefox/Edge，硬解逐步普及 | +50% | 面向未来，软解耗电要防 |

**4. 降级链路**：格式全不支持 → 降清晰度换编码重试 → 提示升级浏览器/跳转 App → 至少给封面图 + 文案。直播场景降级是"换协议"（WebRTC → FLV → HLS）。

**5. 移动端与 DRM 特例**：iOS 对自动播放、全屏、MSE 均有特殊限制，单独测试矩阵；DRM 内容按平台选 Widevine/FairPlay/PlayReady，格式检测要带上 EME 的 `requestMediaKeySystemAccess` 一起探测。

**6. 数据回流**：埋点收集 `error` 事件的 `video.error.code`、canPlayType 结果分布、实际播放的格式/码率，用真实用户分布反推转码矩阵要不要调整，而不是拍脑袋。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 检测时只传容器 `video.canPlayType('video/mp4')`，拿到 'maybe' 就当支持，结果同是 MP4 的 H.265 内容在不支持的设备上黑屏；必须带完整 codecs 参数且只信 'probably'。
- 一份 H.264 MP4 打天下，没利用 HEVC/AV1，带宽成本白白高出 30~50%；或反过来只用 AV1，老设备全军覆没。
- `<source>` 的顺序乱放，把保底 H.264 放第一个，支持 AV1 的浏览器也吃到 H.264——应该把压缩率高的放前面，浏览器自动选第一个能播的。
- 用 `canPlayType` 的结论去决定 MSE 方案（或反之），两者能力独立，HLS.js 播放前必须测 `MediaSource.isTypeSupported`。


**口头回答版**：
> 多媒体兼容性用 canPlayType 检测，提供多源格式，服务端转码多格式，选择合适 codec，做好降级，移动端特殊处理，特性检测，监控失败率。

---

<a id="FB-51-FS-P-024"></a>
### FB-51-FS-P-024：如何实现图片/视频的懒加载和预加载策略？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：懒加载、预加载、图片、视频、性能
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明多媒体资源懒加载和预加载的实现方法。

**参考答案**：

**核心要点**：懒加载解决"不该加载的别加载"，预加载解决"马上要用的提前拿"；工程上是 IntersectionObserver 驱动 + 资源优先级分级 + 可取消三部分。

**1. 图片懒加载**：

```html
<!-- 原生方案，覆盖绝大多数场景 -->
<img src="real.jpg" loading="lazy" decoding="async" alt="">
```

```javascript
// 需要自定义（占位动效、提前距离）时用 IntersectionObserver
const io = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    const img = e.target;
    img.src = img.dataset.src;
    io.unobserve(img);
  }
}, { rootMargin: '300px 0px' }); // 提前 300px 开始加载，避免滚动露白
document.querySelectorAll('img[data-src]').forEach(img => io.observe(img));
```

- `rootMargin` 是关键参数：等于 0 时快速滚动会看到加载过程。
- 占位体验：LQIP（低清图占位 blur-up）或纯色/骨架，避免布局跳动记得给 `width/height` 或 `aspect-ratio`（占位尺寸缺失会造成 CLS）。

**2. 视频懒加载**：视频没有 `loading="lazy"`，要自己控制 src 的赋值时机：

```javascript
const io = new IntersectionObserver(async ([e]) => {
  if (!e.isIntersecting) return;
  video.src = video.dataset.src;     // 进视口才挂真实地址
  video.preload = 'metadata';        // 只取元数据和首帧
  io.disconnect();
}, { rootMargin: '200px' });
```

注意 `preload="none"` 时浏览器连首帧都不渲染，要配 `poster` 撑视觉。

**3. 预加载**：

```html
<link rel="preload" as="image" href="hero.avif" fetchpriority="high">
<img src="hero.avif" fetchpriority="high"> <!-- LCP 图提速 -->
```

- LCP 图用 `fetchpriority="high"`，非首屏图 `fetchpriority="low"`，别全靠默认。
- 预测式预加载：轮播图预取下一张、视频详情页预取下一集前几个分片、hover 列表项时预取详情封面。
- 网络感知降级：`navigator.connection.saveData === true` 或 `effectiveType` 为 `2g/3g` 时关闭预测预加载，懒加载 rootMargin 也调小。

**4. 可取消**：离开视口/路由切换时取消未完成的预取（`AbortController`），避免无意义带宽；MediaSource 场景则调 `abort()` + `remove()` 回收。

**度量**：懒加载的收益用 LCP、CLS、图片请求数/流量验证；预加载的收益用"点击到首帧时间"验证，两者都要防过度（预取过多反噬首屏）。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- `rootMargin` 设为 0，用户快速滚动时图片区域先露白再加载；懒加载的意义是"提前加载"，应该给几百 px 的提前量。
- 懒加载图不写尺寸占位，图片加载完成后页面布局整体下跳，CLS 指标恶化——懒加载反而伤害了核心体验指标。
- 视频设了 `preload="none"` 却不给 `poster`，视口内一块黑矩形；或者忘了视频没有原生 lazy，写了 `loading="lazy"` 在 `<video>` 上以为生效。
- 预测预加载不做取消和网络感知，用户在商品列表快速划过 50 个卡片就预取 50 个视频首分片，弱网用户流量被烧光还拖慢当前播放。


**口头回答版**：
> 多媒体懒加载用 loading=lazy、IntersectionObserver、延迟设置 src；预加载用 link preload、预测加载、响应式 srcset、合理设置 video preload，注意取消不再需要的加载。

---

<a id="FB-51-FS-P-025"></a>
### FB-51-FS-P-025：浏览器端如何处理大文件上传？

**题型**：框架原理题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：大文件上传、分片、断点续传、Blob
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明浏览器端大文件（如视频）上传的方案。

**参考答案**：

**核心要点**：大文件上传 = 分片（Blob.slice）+ 并发控制 + 断点续传（服务端记录分片状态）+ 完整性校验（hash），外加秒传、暂停取消等体验增强；难点在状态管理和失败恢复，不在切片本身。

**核心实现骨架**：

```javascript
const CHUNK = 5 * 1024 * 1024; // 5MB/片

async function uploadBigFile(file, { concurrency = 3 } = {}) {
  const hash = await sampleHash(file); // 抽样 hash，见下
  // 1. 询问服务端：文件是否已存在（秒传）、已传哪些分片（续传）
  const { uploaded = [], instant } = await api.init({ hash, size: file.size, name: file.name });
  if (instant) return { url: instant }; // 秒传命中

  const total = Math.ceil(file.size / CHUNK);
  const todo = [];
  for (let i = 0; i < total; i++) if (!uploaded.includes(i)) todo.push(i);

  // 2. 并发池上传缺失分片
  const pool = new Set();
  for (const i of todo) {
    const chunk = file.slice(i * CHUNK, (i + 1) * CHUNK);
    const p = retry(() => api.uploadChunk({ hash, index: i, chunk }), 3)
      .then(() => onProgress(++done / total))
      .finally(() => pool.delete(p));
    pool.add(p);
    if (pool.size >= concurrency) await Promise.race(pool);
  }
  await Promise.all(pool);

  // 3. 通知服务端合并
  return api.merge({ hash, total });
}
```

**关键设计点**：

1. **分片大小**：1~10MB 权衡——太小请求数爆炸（2GB 按 64KB 切是 3 万多个请求），太大单分片失败重传成本高、进度粒度粗。国内网络环境 2~5MB 是常见甜点。
2. **hash 策略**：全文件 MD5/SHA 对 2GB 文件要读全量 + 计算，主线程卡数秒。工程做法：
   - 抽样 hash（首中尾各取 2MB + 文件 size + mtime），毫秒级，碰撞率可接受；
   - 或放 Web Worker 用 spark-md5 增量算，不卡 UI。
   - hash 的价值是"秒传"和"分片去重"，不是安全校验。
3. **断点续传**：状态存服务端（`init` 接口返回已传分片列表），刷新页面、换设备都能续；纯前端 localStorage 记录只防误刷新。
4. **并发与背压**：并发池 3~6 为宜，太高在弱网互相抢带宽全部变慢；每个分片独立重试（指数退避），失败分片不影响整体。
5. **暂停/取消**：`AbortController` 逐请求 abort；暂停 = 中止池并保留已传状态，继续 = 重新 `init` 拿状态再走一遍。
6. **协议备选**：不想自建就用 tus（开源断点续传协议，有现成客户端/服务端）或云厂商 SDK（OSS 分片 / S3 multipart）。

**监控**：埋点记录分片失败率、重试次数、平均速率，大文件上传失败集中在网络切换（WiFi→4G）时段，重试和续传的价值要用数据验证。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 对 2GB 文件做全量 MD5 且在主线程同步算，页面冻结十几秒，用户以为死机；应抽样 hash 或放 Worker 增量计算。
- 断点续传状态只存 localStorage，用户清缓存或换浏览器后 90% 的进度作废；续传状态必须以服务端记录为准。
- 无并发控制地 `Promise.all` 同时发出几百个分片请求，浏览器连接数打满、弱网下全部超时连环重试；需要固定大小的并发池。
- 分片上传成功就立即删本地引用，服务端 `merge` 失败时无法补救；应等 merge 返回成功才算完成，merge 接口要做幂等（重复调用不报错）。


**口头回答版**：
> 大文件上传要分片、断点续传、并发控制、进度显示、hash 校验、服务端合并、支持取消暂停。用 Blob.slice 切分，AbortController 取消。

---

<a id="FB-51-PE-A-011"></a>
### FB-51-PE-A-011：多媒体前端开发中如何进行性能优化？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：多媒体、性能优化、加载、渲染、内存
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明多媒体前端应用的整体性能优化方向。

**参考答案**：

**核心要点**：多媒体性能优化围绕"加载、解码、渲染、内存、电量"五条线展开，原则是能用浏览器原生能力就不写 JS，能把活挪出主线程就挪出去，并且一切用真实用户数据驱动。

**1. 加载优化**：
- 编码分级：H.264 保底，HEVC/AV1 给支持的设备省 30~50% 带宽。
- 自适应码率（HLS/DASH），不要用固定 1080p 打所有网络。
- 图片用 AVIF/WebP + `srcset` 按 DPR 和视口给尺寸；首屏视频 `preload="metadata"` 配 poster。
- CDN 分发 + Range 请求支持，短视频可 P2P 加速。

**2. 解码优化**：
- 优先硬解：H.264 硬解全平台普及；AV1 在老设备上只有软解，电量和卡顿反而更差，要做设备分级。
- 单页面同时解码的视频路数要有上限，后台 tab 的视频 `pause()`。

**3. 渲染优化**：
- 视频本身就是合成层，别在它上面叠 `box-shadow`/复杂滤镜/频繁重排的 DOM，会强制重新合成。
- Canvas 帧处理用 `requestVideoFrameCallback` 而非 rAF 对齐真实帧率；像素级处理上 WebGL，别在主线程 `getImageData` 循环。
- 控制条自动隐藏、弹幕等 UI 用 `transform`/`opacity` 动画，避免 layout。

**4. 内存优化**：
- `URL.revokeObjectURL`、MediaRecorder chunks、AudioContext 解码后的 buffer 都要及时释放。
- MSE 场景定期 `SourceBuffer.remove()` 回收已播分片。
- 长列表里的视频缩略图用雪碧图而不是每个 item 一个隐藏 video。

**5. 电量/发热（移动端重点）**：
- 高码率软解 = 发热掉帧恶性循环，按设备档位降级。
- `visibilitychange` 时暂停播放、AudioContext 挂起。

**6. 监控闭环**：首帧时间（TTFP）、卡顿率（waiting 次数/时长占比）、播放失败率（按 error.code 分布）、seek 耗时；按地区/运营商/设备/版本下钻，优化效果用 A/B 验证。

**常见误区**：把优化等同于"降码率"——码率只影响加载，解码、渲染、内存问题降码率一个都解决不了。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 只会"降码率"一招：用户卡顿其实是主线程被自定义控件的重排阻塞，或设备在软解 AV1 发热降频，码率降到 480p 照样卡。
- 在视频上叠半透明渐变、圆角 + overflow hidden、实时弹幕层，每层都触发额外合成，低端机动画直接掉帧；UI 层数和合成代价没人算过。
- 后台 tab 的视频和 AudioContext 不暂停，用户切走半小时手机发烫，回来时电量掉了 20%。
- 优化全靠本地高配机感受，没有按设备档位、运营商、地区下钻的监控数据，"优化上线"后大盘指标纹丝不动甚至回退。


**口头回答版**：
> 多媒体性能优化包括加载优化、渲染用硬件加速、内存及时释放、网络自适应码率、CPU 用 Worker/Wasm/GPU、注意移动端耗电、提升用户体验、监控关键指标。

---

<a id="FB-51-CO-B-012"></a>
### FB-51-CO-B-012：HLS 和 DASH 两种流媒体协议有什么区别？

**题型**：概念题
**难度**：🟢 基础
**岗位层级**：初级
**面试知识域**：51 音视频前端
**标签**：HLS、DASH、流媒体、协议
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请比较 HLS 和 DASH 两种自适应流媒体协议的异同。

**参考答案**：

**核心要点**：HLS 和 DASH 都是"把视频切成小分片 + 用索引文件描述 + 客户端按带宽选码率"的 HTTP 自适应流媒体协议，核心差异是出身和生态：HLS 是 Apple 的、iOS 原生必选项；DASH 是 MPEG 国际标准、codec 中立更灵活。

**基础对比**：

| 维度 | HLS | DASH |
|------|-----|------|
| 制定方 | Apple | MPEG（ISO 标准） |
| 索引文件 | `.m3u8`（纯文本） | `.mpd`（XML） |
| 经典分片 | TS（也支持 fMP4） | fMP4 |
| 浏览器原生播放 | 仅 Safari / iOS | 无，必须借助 MSE（dash.js 等） |
| 典型延迟 | 10~30s（LL-HLS 可到 2~5s） | 10~30s（LL-DASH 类似） |

**相同点**：
- 都跑在普通 HTTP 上，可直接用 CDN 分发，不需要专门的流媒体服务器。
- 都支持多码率自适应（ABR）：客户端根据带宽在索引里切换不同清晰度的分片。
- 都支持直播（滑动窗口更新索引）和点播。

**记忆法**：`m3u8` 和 `.mpd` 都只是"目录"，里面没有视频数据；真正的视频在一个个分片文件里。面试时说清"索引文件 vs 分片"这一层，就超过了大多数只背名字的候选人。

**选型一句话**：面向 iOS/移动端必须有 HLS；纯 Web 跨平台且要灵活 codec（VP9/AV1）可以 DASH；实际生产常两者同时提供，或用 CMAF 让一套 fMP4 分片同时服务两种索引。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 认为 `.m3u8` 文件里存的是视频数据，或把 HLS 说成"视频格式"——m3u8 只是文本索引，HLS 是协议不是编码格式。
- 以为 HLS 只能在苹果设备上播：hls.js + MSE 让它在 Chrome/Firefox 也能播，只是 Safari/iOS 是原生支持。
- 声称 DASH 延迟天然低于 HLS：经典配置下两者都是 10~30s 量级，低延迟取决于 LL-HLS/LL-DASH 扩展和分片时长配置，不是协议出身。
- 说 HLS 只能用 TS 分片：iOS 10 起 HLS 已支持 fMP4，CMAF 场景下 fMP4 分片可以同时被 HLS 和 DASH 索引。


**口头回答版**：
> HLS 是苹果出的，用 M3U8 索引，TS 或 fMP4 切片；DASH 是 MPEG 标准，用 MPD 索引，fMP4 切片，编解码更灵活。都支持自适应码率和 CDN。苹果生态用 HLS，跨平台用 DASH。

---

<a id="FB-51-PE-A-012"></a>
### FB-51-PE-A-012：前端如何实现视频预加载策略？

**题型**：性能优化题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：视频、预加载、性能、策略
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端视频预加载的常见策略及适用场景。

**参考答案**：

**核心要点**：视频预加载的本质是用带宽换起播速度，策略设计 = 决定"预载多少（preload 档位）× 何时预载（时机触发）× 何时收手（取消/降级）"，三者都要感知网络和业务场景。

**1. 预载量控制（三档）**：

| 档位 | 行为 | 适用 |
|------|------|------|
| `preload="none"` | 什么都不取，连元数据都没有 | 信息流里大概率不会点的视频 |
| `preload="metadata"` | 只取时长/尺寸/首帧 | 默认甜点：能显示时长和封面，代价小 |
| `preload="auto"` | 浏览器尽量多缓冲 | 用户极可能播放（详情页主视频） |

注意 preload 只是**提示**，移动端 Chrome/Safari 常无视 `auto`。

**2. 首帧与海报**：`poster` 给静态封面；要求更高的场景让服务端预生成"首帧图"，或前端在 `loadeddata` 后用 Canvas 截首帧缓存。黑屏等到 `canplay` 是最差的起播体验。

**3. 分段预载（流媒体场景）**：HLS/DASH 不要整片预载，播放器只提前拉当前清晰度前 2~3 个分片；短视频 App 的典型做法是当前视频播放时，后台预取下一条视频的**前 1~2 个分片**（几百 KB），下一条起播接近秒开，又不像整片预载那样烧流量。

**4. 时机触发**：
- IntersectionObserver（rootMargin 200~300px）：视频接近视口才把 `data-src` 挂到 `src`。
- 行为预测：hover 封面超过 300ms 开始预载；剧集页预取下一集开头。
- 空闲调度：`requestIdleCallback` 里做低优先级预载，不和首屏抢。

**5. 网络感知与收手**：

```javascript
const conn = navigator.connection;
if (conn?.saveData || ['slow-2g', '2g'].includes(conn?.effectiveType)) {
  video.preload = 'none';      // 省流模式：全部不预载
} else if (conn?.effectiveType === '4g') {
  preloadNextEpisode();
}
```

- 用户划走/路由切换时用 `AbortController` 取消未完成的预取，MediaSource 场景停止 append 并释放 buffer。
- 同一页面预载并发要限流，避免预载请求把正在播放的视频带宽挤掉。

**度量**：预载策略的好坏看两个数——"点击到首帧时间"（收益）和"预载流量 / 实际播放流量"（成本），后者超过 2 说明预载太激进。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 全站视频统一 `preload="auto"`，信息流页面 20 个视频同时缓冲，首屏带宽被抢光，正在播的那个反而卡；预载必须分优先级。
- 以为写了 `preload="auto"` 就真的会预载——移动端浏览器普遍忽略它，把起播优化全押在这个属性上没有意义。
- 预测预载不取消：用户在短视频流里 1 秒划走，预取队列还在把后面 5 条各下几个分片，流量成本和正在播放的卡顿一起上升。
- 只看"起播变快了"不看流量账单，预载流量/播放流量比失控后 CDN 成本翻倍，优化变成了成本事故。


**口头回答版**：
> 视频预加载有 preload 属性、首帧海报、分段预加载、可视区域检测、网络感知、预加载取消。移动端要谨慎，平衡体验和资源。

---

<a id="FB-51-CO-P-020"></a>
### FB-51-CO-P-020：什么是音视频同步（A/V Sync）？前端如何保证？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：音视频同步、A/V Sync、多媒体
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释音视频同步的概念及前端保证同步的方法。

**参考答案**：

**核心要点**：A/V Sync 是让音频帧和视频帧按各自的 PTS（Presentation Timestamp）在同一时间轴上呈现；工程实现普遍采用"音频为主时钟"，因为人对声音断续远比对画面丢帧敏感。

**为什么会失同步**：
- 音频和视频是两条独立的解码/渲染管线，解码耗时不同（一帧 1080p 视频解码远贵于一个音频帧）。
- 流式传输中两路分片到达时间不同、缓冲区深度不同。
- seek、码率切换、分片拼接时两路时间戳对齐出错。

**同步机制（主从时钟模型）**：

1. **选主时钟**：绝大多数播放器选音频时钟——音频必须连续播放（断了立刻可感知），视频通过"丢帧或重复帧"向音频对齐。备选是系统时钟（直播低延迟场景）或外部时钟（多屏同步）。
2. **按 PTS 调度**：视频帧解码后放入队列，渲染线程每帧比较 `videoFrame.pts` 与 `audioClock`：
   - 视频早到了 → 等到它的 PTS 再渲染；
   - 视频晚到一点（几十 ms 内）→ 立即渲染；
   - 视频严重落后（如 >100ms）→ 丢弃，直接渲染下一帧追进度。
3. **可感知阈值**：音画差在 +15ms（声音超前）到 -45ms（声音滞后）内人基本无感（ITU-R BT.1359 建议 ±40ms 内），超过 100ms 明显不适，超过 200ms 不可接受。监控告警阈值一般设在 80~100ms。

**前端各场景怎么保证**：

| 场景 | 机制 |
|------|------|
| 单文件 MP4 / `<video>` | 浏览器内部管线自动处理，无需干预 |
| MSE 分离音视频轨 | append 时保证两路 SourceBuffer 数据时间戳对齐，seek 后两路同时从同一时间点重新喂；`timestampOffset` 修正拼接偏移 |
| WebRTC | RTP 时间戳 + RTCP SR（Sender Report）把两路 RTP 时钟映射到同一 NTP 时钟，接收端据此对齐 |
| WebCodecs 自研播放器 | 自己实现主从时钟：AudioContext 输出进度作主时钟，VideoFrame 按 timestamp 丢帧/等待 |

**监控**：播放器定期计算 `|videoBufferedAhead - audioBufferedAhead|` 或渲染侧的音画 PTS 差，超阈值上报；线上按机型/浏览器聚类，能定位"某浏览器新版本解码变慢导致失同步"这类问题。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 以视频时钟为主时钟去对齐音频：视频丢帧卡顿很常见，音频跟着断续，人耳对声音中断极其敏感，体验比画面卡糟糕得多——业界惯例永远是音频做主时钟。
- 视频帧落后时不丢帧硬等，缓冲越积越多，直播场景延迟从 2s 滚雪球到 20s；正确策略是超阈值丢帧追赶。
- MSE 自研播放器 seek 后只重置视频 SourceBuffer 的 timestampOffset，音频轨没对齐，seek 一次就永久音画错位。
- 认为"用了 `<video>` 标签就不会有音画同步问题"，忽略自研 MSE/WebCodecs 播放器里音视频分轨缓冲深度不一致引入的失同步。


**口头回答版**：
> 音视频同步是音频视频 PTS 一致。前端可以音频时钟为主，按 PTS 对齐，动态缓冲，WebCodecs 精确控制，实时监控 A/V 差值。

---

<a id="FB-51-SC-A-001"></a>
### FB-51-SC-A-001：如何处理直播中的网络抖动和卡顿？

**题型**：场景设计题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：直播、网络抖动、卡顿、优化
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端如何处理直播流中的网络抖动和卡顿问题。

**参考答案**：

**核心要点**：直播抖动和卡顿的处置核心是"缓冲与延迟的动态权衡"——缓冲是吸收抖动的弹药但也是延迟的来源，播放器要做的是动态调缓冲、按带宽降码率、卡住果断重连，并把数据埋点回流指导调度。

**分场景处置**：

**1. HLS/FLV 直播（CDN 分发场景）**：
- **动态缓冲**：网络平稳时把缓冲压到低水位（hls.js 的 `liveSyncDurationCount` 设 1~2 个分片）保延迟；抖动加剧时放宽缓冲换流畅。不要一个固定值打天下。
- **ABR 降码率**：卡顿的本质是"下载速度 < 播放消耗速度"，降到更低码率档位让消耗匹配带宽，比硬扛缓冲更根本。起播时也可以"先低清快起播，再逐档爬升"（fast start）。
- **追帧**：落后直播边缘太多时 1.05~1.2 倍速微追，差距过大（>10s）直接 seek 到直播边缘，防止延迟滚雪球。
- **重连换线**：`waiting` 超过阈值（如 3s）或分片连续超时，销毁会话重拉并切换备用 CDN 线路/备用协议（FLV → HLS）。

**2. WebRTC 直播（互动场景）**：
- 靠底层机制：NACK 重传、FEC 冗余、PLI 请求关键帧，这些浏览器内置，前端主要做"配合"。
- 主动降级：`RTCRtpSender.setParameters` 降码率/分辨率/帧率，极端弱网只保音频（关掉视频 track）。
- 监控驱动：`getStats()` 轮询 `packetsLost`、`jitter`、`framesPerSecond`，连续 N 秒超阈值触发降级，恢复后逐步升回。

**3. 通用工程**：
- **卡顿判定与上报**：统一定义卡顿（`waiting` 触发且持续 >500ms 记一次），上报卡顿时长占比、次数、发生时的码率档位和网络类型。
- **CDN/线路调度**：按地区+运营商维度统计卡顿率，差的线路在调度层切走，这是服务端协同的事，前端负责供数。
- **用户感知兜底**：长时间恢复不了给明确提示（"网络较差，已切换流畅画质"）而不是无限 loading。

**权衡话术**（面试加分）：缓冲调大抗抖但延迟高、调小延迟低但一抖就卡；ABR 降码率保流畅但牺牲画质——方案没有最优只有与业务目标的匹配（赛事直播保延迟、演唱会保画质）。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 把缓冲区固定调大（如 30s）来"抗抖"，卡顿确实少了，但直播延迟从 5s 变成 30s+，弹幕互动完全对不上；缓冲和延迟是一体两面，必须动态调。
- 卡顿时只在原地转圈等 `playing`，分片持续超时也不重连，用户实际已经断流，等再久也不会恢复。
- ABR 只升不降或反应过慢：带宽掉了一半还在 4M 码率档硬撑，缓冲耗尽必然卡死；降档决策要比升档更激进。
- 前端埋头调播放器参数，不把卡顿数据按地区/运营商上报给调度侧，某条烂线路持续坑同一批用户无人发现。


**口头回答版**：
> 处理直播抖动用缓冲吸收、码率自适应、FEC、快启动、卡顿降级、统计上报。WebRTC 用 NACK/PLC。延迟和流畅度要权衡。

---

<a id="FB-51-CD-A-013"></a>
### FB-51-CD-A-013：前端如何生成视频缩略图（thumbnail）？

**题型**：手写代码题
**难度**：🟡 进阶
**岗位层级**：高级
**面试知识域**：51 音视频前端
**标签**：视频缩略图、Canvas、前端
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请说明前端生成视频缩略图的方案。

**参考答案**：

**核心要点**：前端生成缩略图的主路径是"video 元素 seek 到目标时刻 → `seeked` 事件后 drawImage → toDataURL/toBlob"；批量场景要解决的关键坑是：必须等 `loadedmetadata` 再 seek、同一时刻只能 seek 一次、跨域要 CORS。

**可用的基础实现**：

```javascript
function captureAt(video, time, { width = 320, type = 'image/jpeg', quality = 0.7 } = {}) {
  return new Promise((resolve, reject) => {
    const onSeeked = () => {
      const canvas = document.createElement('canvas');
      const scale = width / video.videoWidth;
      canvas.width = width;
      canvas.height = Math.round(video.videoHeight * scale);
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(resolve, type, quality);
    };
    video.addEventListener('seeked', onSeeked, { once: true });
    video.currentTime = time; // 必须在 loadedmetadata 之后，否则时长未知 seek 无效
  });
}

async function makeThumbnails(url, times) {
  const video = document.createElement('video');
  video.muted = true;
  video.preload = 'auto';
  video.crossOrigin = 'anonymous'; // 跨域视频必须，否则 toBlob 抛 SecurityError
  video.src = url;
  await new Promise(r => video.addEventListener('loadedmetadata', r, { once: true }));

  const thumbs = [];
  for (const t of times) {
    thumbs.push(await captureAt(video, t)); // 串行！同一个 video 不能并发 seek
  }
  video.src = '';
  return thumbs;
}
```

**原题代码的两个坑已修正**：一是 `videoWidth` 在 `loadedmetadata` 前是 0，直接算 `videoWidth/4` 会得到 0 宽 canvas；二是必须先等元数据再设 `currentTime`。

**批量与性能**：
- **串行队列**：一个 video 元素同时只有一个播放位置，批量截图必须串行复用同一元素；要快可以开多个离屏 video 并行（2~3 个，多了解码资源爆炸）。
- **Web Worker**：像素后处理（缩放、拼图）可挪 Worker；但 video 元素只能在主线程，Worker 方案要走 WebCodecs 解码出 VideoFrame 再 transfer。
- **WebCodecs 路线**：`VideoDecoder` 按 GOP 解码到目标帧附近，比反复 seek 精确且适合密集抽帧（进度条 hover 预览图），代价是要自己解封装（mp4box.js）。
- **服务端雪碧图**：进度条预览这类固定场景，最优解是服务端 FFmpeg `-vf fps=1/5,scale=160:-1,tile=10x10` 预生成 storyboard 雪碧图 + vtt 索引，前端零解码成本，YouTube/B 站都是这条路。

**清晰度与体积**：缩略图宽度 160~320px、JPEG quality 0.6~0.75 足够；别输出 PNG（同内容体积大 5~10 倍）。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 在 `loadedmetadata` 之前设 `currentTime` 或读 `videoWidth`：seek 被忽略、尺寸算成 0，截图是空白或 0×0 canvas。
- 循环里对同一个 video 并发发起多次 seek（不等上一次 `seeked`），后设的 currentTime 覆盖前一个，所有截图都是同一帧。
- 跨域视频没加 `crossOrigin="anonymous"` 且服务端没配 CORS，`drawImage` 成功但 `toBlob`/`toDataURL` 抛 SecurityError，画布永久污染。
- 进度条 hover 预览也想靠前端正向 seek 截图实现，每秒拖一下 seek 一次，解码压力大且卡顿明显；这种场景应该服务端预生成雪碧图。


**口头回答版**：
> 前端可用 video 加 canvas 截图，或用 WebCodecs 精确解码。也可以服务端 FFmpeg 生成或预生成雪碧图。注意跨域、seek 耗时、尺寸压缩。

---

<a id="FB-51-CO-P-021"></a>
### FB-51-CO-P-021：什么是 CMAF？它如何统一 HLS 和 DASH？

**题型**：概念题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：CMAF、HLS、DASH、统一
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请解释 CMAF 的作用及其对前端的意义。

**参考答案**：

**核心要点**：CMAF（Common Media Application Format，ISO/IEC 23000-19）是 MPEG 与 Apple 共同推动的"统一分片格式"——用 fMP4 分片 + 一套媒体数据，让 HLS（m3u8 索引）和 DASH（mpd 索引）引用同一批文件，从而把"双协议双份存储"收敛成一份。

**统一原理**：

```text
                 ┌─── index.m3u8 (HLS) ───► Safari/iOS
同一批 fMP4 分片 ┤
 (.m4s + init.mp4) └─── index.mpd  (DASH) ───► Chrome/Firefox (MSE)
```

- HLS 从 2016 年起支持 fMP4 分片（此前只支持 TS），这是 CMAF 能落地的前提。
- 索引文件各写各的，但 `#EXT-X-MAP`/`URI` 和 `<SegmentURL>` 指向同一批 `.m4s`。
- 加密层面配 CENC（Common Encryption）：同一份加密分片，Widevine 和 FairPlay 各自发许可证解密，不用为不同 DRM 存两份密文。

**带来的四个收益**：

1. **存储与转码成本减半**：不再 TS 一套 + fMP4 一套，源站只需一份媒体数据。
2. **CDN 缓存命中率提升**：HLS 用户和 DASH 用户请求同一个分片 URL，边缘缓存共用；此前双格式等于缓存容量砍半。
3. **低延迟的地基**：CMAF 定义了 chunked encoding——一个分片内部再切小 chunk，配合 HTTP Chunked Transfer 边生产边传输，LL-HLS 和 LL-DASH 都建立在它之上。
4. **前端播放器简化**：MSE 侧只需处理 fMP4 一种封装，播放器 buffer 管理和 SourceBuffer 配置统一。

**落地注意**：
- 老设备兼容：iOS 10 / macOS 10.12 之前的 HLS 只认 TS，存量老用户需要保留 TS 备份链路或放弃。
- 字幕格式分歧：HLS 生态用 WebVTT，DASH 生态常用 TTML/IMSC，CMAF 统一了音视频没统一字幕，双发时字幕要准备两份。
- 音频编码：CMAF 分片建议 AAC（HLS 侧兼容最好），用 Opus 则 HLS 老端可能无法解。

**前端意义**：评估流媒体方案时，"是否 CMAF 化"直接影响存储账单、CDN 命中率和能否开低延迟模式，是架构选型而不是格式细节。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 以为 CMAF 是一种新的流媒体协议要"替换" HLS/DASH——它只是统一了**分片格式**，索引和协议层 HLS/DASH 照旧各自存在。
- 宣称 CMAF 之后"一套文件走天下"，忽略 iOS 10 之前的老系统只支持 TS 分片的 HLS，存量设备直接无法播放。
- 认为 CMAF 顺带统一了字幕和 DRM 许可证：CENC 只统一了加密方式，Widevine/FairPlay 的许可证服务器各建各的；字幕 WebVTT/TTML 分歧也没解决。
- 把低延迟归功于 CMAF 本身：CMAF 的 chunked 分片只是地基，低延迟还要 LL-HLS 的 Blocking Reload/Preload Hint 或 LL-DASH 的 chunked transfer 配合，只改分片格式延迟纹丝不动。


**口头回答版**：
> CMAF 用 fMP4 统一 HLS 和 DASH 的媒体片段，HLS 用 M3U8、DASH 用 MPD 索引同一套文件。好处是降低成本、提升缓存、支持低延迟、统一 DRM。

---

<a id="FB-51-SC-P-023"></a>
### FB-51-SC-P-023：如何在 Web 端实现音视频剪辑功能？

**题型**：场景设计题
**难度**：🔴 深入
**岗位层级**：专家
**面试知识域**：51 音视频前端
**标签**：音视频剪辑、WebCodecs、前端
**出现频率**：高频
**预计回答时长**：5-8 分钟

**题目描述**：
请设计一个 Web 端音视频剪辑方案。

**参考答案**：

**核心要点**：Web 端剪辑的架构主线是"解码 → 编辑模型 → 实时合成预览 → 重编码导出"全链路浏览器化，核心难点在解码性能、帧级时间同步和导出管线；与"轻量裁剪"方案的分水岭是：是否需要逐帧解码和重编码。

**工作流设计**：

1. **导入与解析**：
   - 解封装：mp4box.js 解析 MP4 拿到轨道信息（codec、时长、关键帧表）和 EncodedVideoChunk。
   - 不要一上来全量解码——按需解码当前时间线窗口附近的 GOP。

2. **编辑模型（EDL，编辑决策表）**：
   - 用户操作不落原始文件，只记结构化指令：片段入出点、轨道层级、转场类型、滤镜参数、音量曲线。
   - 这是撤销/重做、自动保存、云端协作的数据基础。

3. **实时预览**：

```text
时间线时钟 (performance.now 驱动)
    │ 每个 RAF/RVFC tick：求 t 时刻各轨道应显示的帧
    ├─ 视频轨：WebCodecs VideoDecoder 解码出 VideoFrame → WebGL 合成（缩放/转场/滤镜）
    └─ 音频轨：Web Audio Graph 按 EDL 调度 BufferSource，GainNode 做音量包络
```

   - 同步原则：以音频时钟为主，视频帧按 timestamp 丢帧/重复对齐，与播放器音画同步同一套理论。
   - 帧缓存池：解码过的帧按 LRU 缓存，拖动时间线时附近帧秒出。

4. **导出管线**（Worker 内跑，不卡 UI）：

```text
EDL → 逐帧合成 (OffscreenCanvas/WebGL) → VideoEncoder (H.264)
                                      → muxer (mp4-muxer) → MP4 Blob
音频：OfflineAudioContext 离线混音 → AudioEncoder / AAC
```

   - WebCodecs 硬编导出，1 分钟 1080p 视频可接近实时；兼容性不够时降级 ffmpeg.wasm（纯软件、慢数倍但全平台），再不行上传 EDL + 素材服务端渲染。

5. **工程防线**：
   - 解码/编码/合成全在 Web Worker，主线程只画 UI。
   - 大素材走 OPFS 落盘，别堆内存；代理剪辑（编辑用 540p 代理，导出回源）是长素材流畅编辑的关键。
   - WebCodecs 特性检测 + 分级降级路径必须在方案里讲清（Chrome/Edge 94+，Safari 16.4+ 部分支持）。

**方案边界**：浏览器端能力上限约等于"轻中量级剪辑"（裁剪、拼接、转场、基础滤镜、字幕）；调色级处理和超长片渲染仍是服务端/桌面方案的领地，架构上要给"导出任务可转移服务端"留接口。


**评分维度**：
- 能准确理解问题并给出结构化回答（40%）
- 能结合实际案例或数据说明（30%）
- 能体现业务思维与技术落地的结合（30%）

**常见错误**：

- 用一排 `<video>` 标签分别播放各片段来"拼"预览：多个 video 的时钟互相独立，轨道间无法帧级同步，转场处必然错位——必须用时间线统一驱动 + 逐帧解码合成。
- 导入即全量解码：2 分钟 1080p 素材解码成帧后是 GB 级 RGBA 数据，直接 OOM；必须按时间线窗口按需解码 + LRU 帧缓存。
- 编辑操作直接改原始文件或解码结果，导致撤销/重做、自动保存无从实现；剪辑意图应该持久化为 EDL，源素材只读。
- 导出在主线程跑 VideoEncoder + 逐帧 WebGL 合成，UI 冻结几分钟用户以为崩溃；导出管线必须整体放 Worker，主线程只收进度事件。


**口头回答版**：
> Web 剪辑可上传解析、时间轴编辑、记录 EDL、实时预览、服务端或 WebCodecs 导出。优化用 Worker、缓存、分段处理。

---
