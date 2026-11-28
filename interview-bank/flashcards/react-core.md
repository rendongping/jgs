# React 核心

> 本文件是 **React 核心** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **24** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 核心概念

- **Q**：什么是 JSX？它和 HTML 有什么区别？  
  **A**：JSX 是 JavaScript 的语法扩展，编译后变成 `React.createElement`/`jsx()` 调用，产出描述 UI 的普通对象（React Element）。与 HTML 的区别：属性用 camelCase（className/htmlFor）、表达式写在 `{}` 中、标签必须闭合、本质是 JS 而非字符串。[详细解析](../by-domain/15-react.md#FB-15-CO-B-001)
- **Q**：props 和 state 的区别？  
  **A**：props 由父组件传入、子组件只读（单向数据流）；state 是组件自己管理的内部数据，通过 `setState`/`useState` 的 setter 更新并触发重渲染。判断标准：数据是否由组件自身拥有和修改——是则 state，否则 props。[详细解析](../by-domain/15-react.md#FB-15-CO-B-003)
- **Q**：什么是 React 的单向数据流？  
  **A**：数据只从父组件通过 props 流向子组件，子组件不能直接修改 props，只能通过回调函数通知父组件变更。好处：数据流向可预测、便于调试和追踪状态来源；配合"状态提升"（lifting state up）把共享状态放到最近公共祖先。[详细解析](../by-domain/15-react.md#FB-15-CO-B-004)
- **Q**：key 的作用？为什么列表渲染不建议用 index 做 key？  
  **A**：key 帮助 React 在 Diff 时识别元素身份，实现复用与最小更新。用 index 做 key 时，列表增删/重排会导致 key 与数据错位：组件状态错绑、DOM 被错误复用、产生多余重渲染。应使用稳定唯一 ID；纯静态、无状态、不重排的列表才可勉强用 index。[详细解析](../by-domain/15-react.md#FB-15-CO-B-007)
- **Q**：受控组件与非受控组件的区别？  
  **A**：受控组件：表单值由 React state 管理（value + onChange），数据单一可信源，便于校验/联动，代价是每次输入触发渲染。非受控组件：值由 DOM 自己管理，用 ref 读取，适合文件上传、第三方库集成、性能敏感的大表单。[详细解析](../by-domain/15-react.md#FB-15-CO-B-008)
- **Q**：React 的 Strict Mode 在开发环境下做什么？  
  **A**：仅开发环境生效：故意**双调用** render、useEffect（挂载→卸载→再挂载）等，帮助发现不纯的渲染函数和缺失清理的副作用；同时给出废弃 API、遗留字符串 ref 等警告。生产构建完全无影响。[详细解析](../by-domain/15-react.md#FB-15-CO-B-031)
- **Q**：什么是 React 的批量更新（Batch Update）？  
  **A**：React 把同一事件循环内的多次 setState 合并为一次渲染，减少重复渲染。React 18 起自动批处理覆盖所有场景（包括 setTimeout、Promise、原生事件回调）；需要强制同步更新时可用 `flushSync` 退出批处理。[详细解析](../by-domain/15-react.md#FB-15-CO-B-040)
- **Q**：React Portal 的作用？  
  **A**：`createPortal(child, domNode)` 把子节点渲染到组件树之外的 DOM 节点（如 body 下），但逻辑上仍属于原组件树：事件冒泡、Context 传递均按 React 树走。典型场景：Modal、Toast、Tooltip，避免被父级 `overflow:hidden` 或 z-index 裁剪。[详细解析](../by-domain/15-react.md#FB-15-CO-B-037)

## Hooks

- **Q**：useEffect 的依赖数组怎么写？清理函数什么时候执行？  
  **A**：依赖数组应包含 effect 内用到的所有响应式值（props/state/派生值）；空数组 `[]` 表示仅挂载后执行一次；不传则每次渲染后执行。清理函数在**下次 effect 执行前**和**组件卸载时**执行，用于取消订阅、清定时器、中止请求。[详细解析](../by-domain/15-react.md#FB-15-CO-A-009)
- **Q**：useEffect 和 useLayoutEffect 的区别？  
  **A**：useEffect 在浏览器**绘制之后**异步执行，不阻塞渲染，适合数据请求、订阅等副作用；useLayoutEffect 在 DOM 更新后、绘制**之前**同步执行，适合需要在绘制前读取/修改 DOM 布局的场景（如测量尺寸、防闪烁）。能用 useEffect 就不要用 useLayoutEffect。[详细解析](../by-domain/15-react.md#FB-15-CO-B-041)
- **Q**：useMemo 和 useCallback 的区别？什么时候使用？  
  **A**：`useMemo(fn, deps)` 缓存**计算结果**，`useCallback(fn, deps)` 缓存**函数引用**（等价于 `useMemo(() => fn, deps)`）。使用场景：昂贵计算、传给 memo 子组件的稳定 props/回调、作为其他 Hook 的依赖。不要到处乱用——缓存本身有开销，收益不确定时先不加。[详细解析](../by-domain/15-react.md#FB-15-CO-A-010)
- **Q**：useReducer 和 useState 怎么选？  
  **A**：useState 适合独立、简单的状态；useReducer 适合：多个子值关联的复杂状态、下一状态依赖前一状态且更新逻辑复杂、希望把更新逻辑抽成可测试的纯函数（reducer）。reducer 模式也是 Redux 的核心思想。[详细解析](../by-domain/15-react.md#FB-15-CO-A-039)
- **Q**：useRef 的两个用途？  
  **A**：① 获取并操作 DOM 元素（focus、测量、集成第三方库）；② 保存**跨渲染持久但变化不触发重渲染**的可变值（定时器 id、上一次的 props/state、请求控制器）。与 state 的本质区别：修改 ref.current 不触发渲染，也不要在渲染期间读写它。[详细解析](../by-domain/15-react.md#FB-15-CO-A-050)

## 性能与模式

- **Q**：React.memo 是什么？什么时候用？  
  **A**：对函数组件做浅比较的记忆化：props 未变则跳过重渲染。使用前提：组件渲染开销大、props 确实经常不变。注意必须配合稳定的 props——对象/函数 props 需用 useMemo/useCallback 保持引用不变，否则 memo 失效。[详细解析](../by-domain/15-react.md#FB-15-CO-A-011)
- **Q**：memo / useMemo / useCallback 如何配合优化 re-render？  
  **A**：组合拳：`React.memo` 包裹子组件 + 父组件用 `useCallback`/`useMemo` 稳定传入的函数和对象引用。先靠"状态下沉、组件拆分"减少渲染范围，再考虑缓存。用 React DevTools Profiler 定位真实瓶颈，避免过早优化。[详细解析](../by-domain/15-react.md#FB-15-CO-A-047)
- **Q**：Context API 解决了什么问题？有什么性能陷阱？  
  **A**：解决跨多层组件传递数据（主题、用户、语言）的 prop drilling 问题。陷阱：Provider 的 value 变化会让**所有消费组件**重渲染，即使只用到其中一部分。优化：拆分多个 Context、value 用 useMemo 稳定引用、配合 memo 或改用状态库的选择器订阅。[详细解析](../by-domain/15-react.md#FB-15-CO-A-012)
- **Q**：如何用 React.lazy 和 Suspense 做代码分割？  
  **A**：`const Comp = React.lazy(() => import('./Comp'))` 让组件对应 chunk 按需加载；用 `<Suspense fallback={...}>` 包裹提供加载占位。注意：lazy 只支持默认导出；需在路由级或重组件处分割；SSR 场景用框架提供的方案（Next.js dynamic）。[详细解析](../by-domain/15-react.md#FB-15-CO-A-041)
- **Q**：Error Boundary 是什么？有什么局限？  
  **A**：通过 `componentDidCatch` / `getDerivedStateFromError`（类组件）捕获**子树渲染期间**的错误并展示降级 UI。局限：捕获不到事件处理器、异步代码（setTimeout/回调）、SSR 和自身的错误；这些场景仍需 try/catch 与全局 onerror/unhandledrejection。[详细解析](../by-domain/15-react.md#FB-15-CO-A-017)
- **Q**：React 合成事件与原生事件的区别？  
  **A**：React 把事件委托挂载到**根容器**（React 17 起，之前是 document），统一合成 SyntheticEvent：跨浏览器兼容、统一冒泡模型、便于性能优化。注意：合成事件与原生事件的冒泡时机不同，`stopPropagation` 不能阻止已绑定在 document 上的原生监听（需 stopImmediatePropagation 或原生 API）。[详细解析](../by-domain/15-react.md#FB-15-CO-A-043)

## 新版本与架构

- **Q**：React 18 新增的关键 Hooks？  
  **A**：`useId`：生成 SSR 一致的唯一 id；`useSyncExternalStore`：安全订阅外部 store，解决并发渲染下的撕裂（tearing）问题；`useInsertionEffect`：CSS-in-JS 库在 DOM 变更前插入样式。另有 `useTransition`/`useDeferredValue` 标记非紧急更新，配合并发特性。[详细解析](../by-domain/15-react.md#FB-15-CO-P-022)
- **Q**：什么是 React Server Actions？  
  **A**：React 19 / Next.js 引入的机制：用 `'use server'` 标记的函数可在客户端组件中直接调用、实际在服务端执行，React 自动处理序列化、请求与结果回传。用于表单提交、数据变更，免去手写 API 层；需注意鉴权、输入校验等安全边界仍在服务端负责。[详细解析](../by-domain/15-react.md#FB-15-CO-P-023)
- **Q**：React 19 的 `use` hook 有什么用？  
  **A**：`use` 可在渲染期间"解包" Promise 或读取 Context——与 Promise 配合时自动挂起（走最近的 Suspense 边界）并在完成后恢复渲染。与其他 Hooks 不同，`use` 可以写在条件和循环里。典型场景：直接消费服务端传入的 Promise，替代部分 useEffect + state 的数据获取写法。[详细解析](../by-domain/15-react.md#FB-15-CO-P-024)
- **Q**：大型 React 项目如何选择状态管理方案？  
  **A**：先分类状态：服务端缓存（React Query/SWR）、全局客户端状态（Zustand/Redux Toolkit）、局部状态（useState/Context）。选型维度：团队熟悉度、生态与 DevTools、样板代码量、并发特性兼容、包体积。原则：能局部不全局，能用服务端缓存方案就不手写 store。[详细解析](../by-domain/15-react.md#FB-15-SD-R-027)
- **Q**：自定义 Hook（如 useWindowSize）的封装要点？  
  **A**：以 `use` 开头命名；内部组合现有 Hooks（useState + useEffect 监听 resize 并在清理函数中移除监听）；返回稳定的值或元组；把可复用的**有状态逻辑**抽离，UI 留给组件。注意依赖完整性、清理副作用、SSR 下 window 不存在的守卫。[详细解析](../by-domain/15-react.md#FB-15-CD-A-014)
