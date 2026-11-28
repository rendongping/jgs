# Vue 核心

> 本文件是 **Vue 核心** 高频速记卡，正面为精炼问题，背面为自包含的精简答案。
> 本套快闪卡共 **26** 张，可用于面试前快速自测；每张卡末尾附主库详细解析链接。

## 基础高频

- **Q**：Vue 2 和 Vue 3 的核心区别？  
  **A**：① 响应式：Object.defineProperty → **Proxy**（支持新增属性、数组下标、Map/Set）；② API：新增 Composition API 与 `<script setup>`；③ 组件：支持多根节点（Fragment）、Teleport、Suspense；④ 编译优化：PatchFlag、静态提升、Block Tree，运行时更快；⑤ 更好的 TS 支持、tree-shaking 友好的模块化 API。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-001)
- **Q**：Options API 和 Composition API 的区别？  
  **A**：Options 按**选项类型**（data/methods/computed）组织代码，简单直观，但同一逻辑关注点被拆散到各处，大组件难维护、逻辑复用靠 mixin（命名冲突、来源不明）。Composition 按**逻辑功能**组织（setup 内自由组合），复用靠 Composable 函数（显式入参出参），TS 类型推导更好。小型组件用 Options 没问题，复杂逻辑用 Composition。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-002)
- **Q**：v-model 的原理？常用修饰符？  
  **A**：语法糖：`:value` + `@input`（Vue 2）/ `modelValue` + `@update:modelValue`（Vue 3）。组件上使用时等价于绑定 prop + 监听更新事件；Vue 3 支持多 v-model（`v-model:title`）与自定义修饰符。修饰符：`.lazy`（change 时同步）、`.number`（转数字）、`.trim`（去首尾空格）。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-003)
- **Q**：v-if 和 v-show 的区别？  
  **A**：v-if：**真实销毁/重建** DOM，有更高的切换开销，惰性渲染（初始为假不渲染），适合条件很少变化的场景；支持 v-else、可配合 template。v-show：始终渲染，只切 `display: none`，切换开销小，适合频繁切换（Tab、折叠面板）。v-if 不能与 v-for 用于同一元素（Vue3 中 v-if 优先级更高）。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-004)
- **Q**：v-for 中 key 的作用？为什么不推荐用 index？  
  **A**：key 是虚拟 DOM Diff 时识别节点身份的依据，用于复用与最小移动。用 index 做 key 时，列表**头部插入/删除/重排**会使 key 与数据错位：组件状态错乱（如输入框内容串行）、DOM 错误复用。应使用数据自带的稳定唯一 ID；纯静态、无状态、不重排的列表才可用 index。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-005)
- **Q**：computed、methods、watch 的区别？  
  **A**：computed：**有缓存**（依赖不变不重算）、同步求值、声明式派生状态，模板里当值用。methods：每次调用都执行，无缓存。watch：监听响应式数据**变化后执行副作用**（异步请求、操作 DOM），可拿新旧值。经验法则：能用 computed 就不用 watch；watch 用于"变化驱动动作"而非"派生新值"。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-006)
- **Q**：Vue 组件间通信有哪些方式？  
  **A**：父子：props 下传 / emits 上传；父子跨级：provide/inject；兄弟或任意：Pinia 全局状态、事件总线（mitt）；父访问子：template ref + defineExpose；v-model（双向绑定场景）；插槽（内容分发+作用域插槽传数据）。原则：能用 props/emits 就不用全局状态，避免滥用事件总线导致数据流不可追踪。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-007)
- **Q**：watch 的 `deep` 和 `immediate` 选项有什么用？  
  **A**：`deep: true`：深度监听对象内部嵌套属性变化（代价是递归遍历，大对象慎用，可改为监听具体路径 `'a.b'`）；`immediate: true`：监听创建时**立即执行一次**回调（旧值为 undefined）。Vue 3 还有 `flush: 'post'`（DOM 更新后触发）与 `once`。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-012)
- **Q**：mixin 有什么优缺点？  
  **A**：优点：Vue 2 时代复用组件逻辑的主要方式。缺点：数据来源不透明（模板里不知道属性来自哪个 mixin）、多 mixin **命名冲突**、隐式耦合难维护、TS 类型支持差。Vue 3 用 Composable（组合式函数）替代：显式导入、入参出参清晰、无冲突，mixin 仅遗留项目维护时了解。[详细解析](../by-domain/16-vue.md#FB-16-CO-B-016)

## 响应式原理

- **Q**：ref 和 reactive 有什么区别？  
  **A**：ref：可包裹**任意类型**（原始值也行），内部是 `{ value }` 对象，JS 中读写要 `.value`、模板中自动解包；适合单一值与需要整体替换的场景。reactive：只接收**对象**，返回深层响应式 Proxy；解构/展开会**丢失响应性**（需 `toRefs` 保持）。团队约定常选"始终用 ref"避免心智负担。[详细解析](../by-domain/16-vue.md#FB-16-CO-A-009)
- **Q**：为什么 JS 里写 `.value`，模板里不用？  
  **A**：ref 是普通对象，响应性依赖对 `.value` 这个属性的 get/set 拦截，所以 JS 里必须显式访问。模板编译时编译器会自动为顶层的 ref 生成解包代码（`x` → `x.value`），因此模板中可直接写。注意：ref 嵌套在 reactive 对象中作为属性访问时也会自动解包，但数组/Map 元素不解包。[详细解析](../by-domain/16-vue.md#FB-16-FS-B-001)
- **Q**：为什么解构 reactive 对象会丢失响应性？  
  **A**：`const { count } = reactive(state)` 的解构发生在**取值那一刻**，把当前值赋给了普通变量，后续修改 state.count 与这个变量再无关联——响应性依赖 Proxy 的 get/set 拦截，脱离代理对象取值后拦截链就断了。修复：`toRefs(state)` 把每个属性转成保持引用连接的 ref，或直接用计算属性。[详细解析](../by-domain/16-vue.md#FB-16-FS-B-002)
- **Q**：Vue 3 的响应式原理是什么？为什么用 Proxy 替代 defineProperty？  
  **A**：核心是 **Proxy 代理 + 依赖收集**：读属性（get）时 track 记录当前活跃的 effect（组件渲染函数/computed）到依赖表，写属性（set）时 trigger 通知相关 effect 重新执行。Proxy 代理整个对象，天然支持**新增/删除属性、数组下标与 length、Map/Set**，而 defineProperty 只能劫持已有属性（Vue2 需 `$set` 补丁的原因）。配合 Reflect 保证 this 正确。[详细解析](../by-domain/16-vue.md#FB-16-FS-P-018)
- **Q**：computed 的缓存是怎么实现的？  
  **A**：computed 内部是一个带 `dirty` 标记的 effect：依赖变化时**不立即重算**，只标记脏并通知订阅者（组件重新渲染）；下次**读取** computed 值时若 dirty 才重新计算并缓存。因此"依赖不变多次读取只算一次"，且多个组件共享同一 computed 也只算一次。这也是 computed 不适合做副作用的原因。[详细解析](../by-domain/16-vue.md#FB-16-FS-B-015)
- **Q**：watch 和 watchEffect 的区别？  
  **A**：watch：**显式指定**监听源（ref/getter/数组），惰性（源变化才触发），回调能拿到新值与旧值，适合精确监听。watchEffect：**自动收集**回调内访问到的所有响应式依赖，**立即执行一次**，拿不到旧值，适合"用到什么就追踪什么"的同步副作用。清理副作用都通过回调参数 `onCleanup`。[详细解析](../by-domain/16-vue.md#FB-16-CO-A-010)
- **Q**：为什么连续修改多次数据，DOM 只更新一次？  
  **A**：Vue 的更新是**异步批量**的：数据变化触发的组件渲染 job 会被推入微任务队列并去重（Set），同一 tick 内多次修改只调度一次渲染。因此要拿更新后的 DOM 必须 `await nextTick()`（本质是等微任务执行完）。flush 时机可选 pre（默认，DOM 更新前）/post（更新后）。[详细解析](../by-domain/16-vue.md#FB-16-FS-B-019)
- **Q**：nextTick 是什么？什么时候需要？  
  **A**：`nextTick()` 返回一个在**本轮 DOM 更新完成后**解析的 Promise（微任务）。使用场景：修改数据后立即操作更新后的 DOM（测量尺寸、聚焦新插入的元素）、确保状态已刷新再执行后续逻辑。原理：调度器 flush 后触发回调，与批量异步更新机制配套。[详细解析](../by-domain/16-vue.md#FB-16-CO-A-013)

## 组件与生态

- **Q**：父子组件挂载/更新/卸载的生命周期顺序？  
  **A**：挂载：父 beforeCreate/setup → 父 beforeMount → **子完整挂载** → 父 mounted（先子后父）。更新：父 beforeUpdate → 子 beforeUpdate → 子 updated → 父 updated。卸载：父 beforeUnmount → 子完整卸载 → 父 unmounted。记忆：父组件"包"着子组件，子的生命周期总是先完成。[详细解析](../by-domain/16-vue.md#FB-16-FS-B-014)
- **Q**：keep-alive 是什么？如何使用？  
  **A**：内置抽象组件，缓存被包裹的**动态组件/路由组件**实例：切走时不卸载（存入缓存），切回时直接复用（保留滚动位置、表单状态）。被缓存组件多出 `onActivated`/`onDeactivated` 钩子。用 `include/exclude/max` 控制缓存范围与上限（LRU 淘汰）。典型场景：Tab 页签、列表→详情返回保持状态。[详细解析](../by-domain/16-vue.md#FB-16-CO-A-014)
- **Q**：Vue 插槽有哪些类型？作用域插槽怎么用？  
  **A**：默认插槽（匿名）、具名插槽（`v-slot:name`/`#name`）、**作用域插槽**（子组件通过 `<slot :data="x">` 把数据传给父级插槽内容，父用 `#default="{ data }"` 接收——实现"子出数据、父定渲染"）。要点：插槽内容在**父组件作用域**编译，不能直接访问子组件数据，只能经作用域插槽回传。[详细解析](../by-domain/16-vue.md#FB-16-CO-A-017)
- **Q**：provide / inject 是什么？注意事项？  
  **A**：祖先 `provide(key, value)`、任意后代 `inject(key)`，实现跨层级传参（避免 prop drilling）。注意：默认**非响应式**——要传响应式数据需传 ref/reactive 对象；建议只提供"读取"能力，修改方法也以函数形式 provide，保持数据流可追踪；用 Symbol 或 InjectionKey（TS）避免命名冲突。[详细解析](../by-domain/16-vue.md#FB-16-CO-A-011)
- **Q**：Vuex 和 Pinia 的区别？新项目选哪个？  
  **A**：Pinia（官方推荐）：无 mutations（直接改 state 或在 actions 中改）、无模块嵌套（多 store 平铺，按 id 组合）、TS 类型推导开箱即用、体积更小（约 1KB）、支持 Composition 风格定义。Vuex 4 仅维护模式。新项目一律 Pinia；老项目可用 codemod 渐进迁移。[详细解析](../by-domain/16-vue.md#FB-16-CO-A-016)
- **Q**：`<script setup>` 解决了什么问题？defineProps/defineEmits/defineExpose 怎么用？  
  **A**：SFC 中 Composition API 的编译时语法糖：顶层变量/导入直接暴露给模板，免去 setup() 函数与 return 样板。`defineProps({...})` 声明 props、`defineEmits([...])` 声明事件、`defineExpose({...})` 暴露给父组件 ref 访问的成员（默认封闭）、`defineModel()`（3.4+）简化 v-model。它们是编译宏，**无需导入**。[详细解析](../by-domain/16-vue.md#FB-16-CO-P-022)
- **Q**：Vue 3 编译器做了哪些优化？什么是 PatchFlag 和静态提升？  
  **A**：① **PatchFlag**：编译时标记节点的动态部分类型（text=1、class=2、props...），Diff 时只比对标记的动态绑定，跳过静态内容；② **静态提升**：静态节点/属性对象提升到渲染函数外只创建一次；③ Block Tree：按动态节点收集 block，Diff 走 block 而非全树；④ 事件缓存（cacheHandlers）。结果：Vue3 更新性能不随模板体积线性增长。[详细解析](../by-domain/16-vue.md#FB-16-FS-P-019)
- **Q**：Teleport、Suspense、Fragment 分别是什么？  
  **A**：Teleport：把子树渲染到 DOM 任意位置（如 body 下的 Modal），逻辑上仍属原组件（事件、provide 正常）。Suspense（实验性）：编排异步组件/异步 setup 的加载态，显示 fallback 直到依赖就绪。Fragment：Vue 3 支持组件**多根节点**（编译为 Fragment 占位），注意多根时 $attrs 需显式绑定（`v-bind="$attrs"`）。[详细解析](../by-domain/16-vue.md#FB-16-FS-P-024)
- **Q**：v-if 和 v-for 写在同一元素上会发生什么？  
  **A**：**不要这么写**。Vue 2 中 v-for 优先级更高（每项里都能用 item 做 v-if 条件）；Vue 3 中 **v-if 优先级更高**，此时 v-if 里访问不到 v-for 的 item 变量，会报错。正确做法：外层包 `<template v-for>` 内层 v-if，或先用 computed 过滤列表再渲染（性能也更好）。[详细解析](../by-domain/16-vue.md#FB-16-FS-B-010)
