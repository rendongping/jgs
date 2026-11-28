# 变更日志

> 本页面不会出现在站点导航中，需手动输入 `/changelog` 访问。
> 内容由 `scripts/generate-changelog.mjs` 根据 Git 提交历史生成，可重新运行脚本更新。

当前共 **26** 条提交记录。

## 2026 年 11 月

- **收尾：题库遗留问题清零 + flashcards补齐12套**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-11-28 09:20 · `8477221`</span>
  > - 模板化常见错误/短答案清零（审计仅余missing-optional类既有warning）
  > - 38-team 9块新旧答案叠加去重、01-js结构重组、23域错放题归位、孤儿字段清理37处
  > - 悬空引用64处全部重定向（0失效）、补FB-23-CP-B-001缺失锚点
  > - 元数据归一：难度emoji 924处、岗位层级969处、知识域前缀533处、题型对齐170处
  > - flashcards 4套骨架→12套297张自包含答案速记卡，链接全部验证通过
  > - 网站同步（152文件+侧边栏）

- **P1汇合完成：1636个改写补丁应用+385道新题入库（总4652题）+视图体系建成**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-11-27 21:05 · `a236548`</span>
  > - 补丁应用：修复ib-apply-patches字段截断bug、扩展支持评分维度等7类段落、
  >   1636个补丁0失败应用；结构清理删除483个补充说明套话段+65个游离标题
  > - 质量：模板化常见错误689→28、短答案537→52，ok题2155→2802
  > - 新题385道：JS+150/算法+80/HTMLCSS+50/设计模式+25/SD基础进阶级+40/ReactVue原理+40
  > - 视图：by-level真筛选、by-type 13视图、by-company 7视图(526题)、by-round 6视图(450题)，
  >   链接100%可解析
  > - mock-papers重建：6份跨领域真模拟卷（初级A/B、高级A/B、架构师A/B），卷间0重叠
  > - 全部统计同步（index.json/README），网站已同步

- **P1改写补丁批次10-12：新增约480个补丁（34-47域），累计1230+，全部dry-run通过**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-11-26 21:07 · `133ade7`</span>

- **P1碎片：385道新题批次(JS150/算法80/HTMLCSS50/模式25/SD40/FS40)+960余个质量改写补丁（待汇合）**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-11-24 09:47 · `b23ea0b`</span>

- **P0+P1基建：题库清洗去重(4294→4267)、quizzes格式统一、元信息更新至43领域、视图/锚点/审计工具链**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-11-24 09:46 · `22e94bd`</span>
  > - interview-bank: 清理27道真重复题+3组撞标题改名、删除垃圾文件、SCHEMA补RI/IN题型、
  >   quality-audit重建为真实审计(0 error)、index.json/README统计同步、修复141处悬空引用
  > - quizzes: 12个旧格式卷(120题)统一为新格式，修复QuizPlayer不可用bug，585题校验0错误
  > - 文档: 进阶规划/glossary/resources补全至43领域，根README统计与目录树修正
  > - 新增工具链: dedup/audit/normalize-quizzes/ib-lib/ib-apply-patches/ib-merge-batches/
  >   build-ib-views/ib-add-anchors（by-domain 56文件插入4267个锚点，by-level/by-type
  >   重建为真实筛选视图）

## 2026 年 8 月

- **FIX-自定义域名下站点 base 由 /jgs/ 改为根路径，修复资源 404**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-08-07 17:58 · `d9e8b7e`</span>

- **FIX-修复6个文档缺失代码块闭合围栏及未转义尖括号导致的 VitePress 构建失败**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-08-07 08:37 · `9f8a98e`</span>

## 2026 年 7 月

- **FIX-修复部分菜单没显示、子菜单被遮挡的问题**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-07-08 17:42 · `1dccfaf`</span>

- **ADD-进一步完善内容**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-07-06 18:02 · `48265d0`</span>

- **ADD-面试题再次补充1000题左右**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-07-05 19:19 · `b7caff2`</span>

- **ADD-面试题补充**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-07-05 14:33 · `506b4f9`</span>

- **ADD-面试模块第二阶段规划**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-07-03 15:05 · `70449ac`</span>

- **feat: 完成前端面试题总库基础层（9 个领域，381 题）**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-07-03 14:39 · `a144d7d`</span>

## 2026 年 6 月

- **refactor(exercises): wrap answers and explanations in collapsible details**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-25 16:32 · `d51afd6`</span>

- **release v3.1.0: 43 domains, 585 quizzes, updated docs & components**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-25 15:49 · `da9def8`</span>

- **feat: v3.0.0 补齐领导力层与横向架构/工程化领域**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-25 11:41 · `c040855`</span>
  > - 新增 10 个完整领域：F06/F07、E11/E12、A07/A08/A09、L04/L05/L06
  > - 知识体系从 24 扩展至 34 个领域，题库从 360 扩展至 495 题
  > - 更新自评表、学习路径、知识图谱、lint 脚本与同步脚本
  > - 通过 lint 与 vitepress build

- **feat(v2.0.0): AI 增强的前端架构师学习操作系统**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-24 17:46 · `6904aed`</span>
  > - 新增统一学习数据层 useLearningData.js，迁移 v1.x 数据
  > - 新增学习数据中心 /learning-path/dashboard + LearningDashboard.vue
  > - 客观题题库扩展至 24 领域共 360 题
  > - 新增 AI 学习助手 /learning-path/ai-assistant + AIAssistant.vue（RAG + 多 LLM 支持）
  > - 新增面试题随机抽测 /learning-path/interview-practice + InterviewPractice.vue
  > - 编程题增强为 Web Worker 沙箱判题，新增至 20 道实战题
  > - 新增 PWA 支持：manifest.json、Service Worker、离线缓存
  > - 新增内容贡献页面 /contribute + ContentFeedback.vue
  > - sync-content.mjs 自动生成 knowledge-index.json 与 interview-index.json
  > - 重构导航与侧边栏，新增数据中心/AI助手/参与贡献入口
  > - 更新 README、CHANGELOG、package.json 版本至 2.0.0

- **docs: 更新 CHANGELOG，新增 v1.4.0 测评体系与学习路径**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-24 16:20 · `640c061`</span>

- **feat(v1.4.0): 测评体系与学习路径**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-24 16:19 · `ac975a7`</span>
  > - 新增客观题题库 quizzes/，覆盖 12 个核心领域共 180 题
  > - 新增 QuizPlayer 组件与 /learning-path/quizzes 测评页面
  > - 新增 CodingChallenge 组件与 /learning-path/coding-challenges 在线编程题页面
  > - 增强 SelfAssessment.vue：展示每个领域 L1-L6 可观察行为证据
  > - 增强 LearningPath.vue：基于自评与测评历史动态推荐薄弱领域
  > - 更新 sync-content.mjs 同步题库到 public/quizzes
  > - 更新导航、侧边栏与 sitemap

- **feat: v1.3.0 架构深度与案例实战**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-24 15:10 · `c8f1db8`</span>
  > - 深化 3 个现有综合案例：补充业务 KPI、优化前后对比、架构决策会议纪要、组织/成本维度、可下载资源
  > - 新增 2 个综合案例：AI Native 数据看板、跨端电商平台架构演进
  > - 为工具模板补充 5 个已填写示例（ADR×2、技术债、性能 SOP、Code Review）
  > - 基础层与工程化层细节深化：JS Promise/A+/Iterator/Error Cause、TS satisfies/装饰器/Branded Type、浏览器 Web Vitals/INP/Passkeys、网络 DoH/DoT/WebRTC、安全供应链/WebAuthn、代码质量 Biome/Oxc/Codemod、React 19/Server Actions、Vue 3.4+/Vapor Mode
  > - 配套新增 40 道练习题/面试题
  > - 更新 CHANGELOG、README 案例统计、sync-content 映射
  > 构建与文档 lint 均已通过。

- **Merge branch 'master' of https://gitee.com/pingi/jgs**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-24 11:58 · `54177ee`</span>

- **feat: v1.2.0 前沿补课与体验修复**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-24 11:57 · `a6dbc69`</span>
  > - 网站体验：能力雷达图、进度导入导出、InterviewCard Base64 修复、无障碍优化、链接统一
  > - E09 AI 工程化：新增 MCP、Vibe Coding、结构化输出、多模态/Edge AI、LLM 评估与可观测性
  > - A01 系统架构：新增微内核、插件化、低代码/搭建、SDUI、事件驱动/CQRS、六边形/整洁架构、选型决策树
  > - E08 跨端技术：新增鸿蒙 ArkTS/ArkUI、车载/穿戴/TV、KMP、Skyline/GL、Capacitor/Tauri
  > - E10 Node.js/BFF：新增 Deno/Bun、NestJS 深度、tRPC/gRPC/Federation、消息队列、ORM、可观测性
  > - 各新增内容配套练习册与面试题
  > - 更新 CHANGELOG、进阶规划、STYLE-GUIDE
  > 构建与文档 lint 均已通过。

- **trigger: activate GitHub Pages deployment**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-19 08:13 · `ff91e51`</span>

- **FIX-fs**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-18 18:02 · `e4656d4`</span>

- **ADD-架构师静态网站初始化完成**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-18 16:35 · `bc9a1ca`</span>

- **ADD-前端架构师进阶规划初始化**
  <br><span style="opacity: 0.65; font-size: 0.85em;">2026-06-18 13:24 · `aa206e9`</span>

