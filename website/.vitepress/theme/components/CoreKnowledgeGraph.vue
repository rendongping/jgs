<template>
  <div ref="rootRef" class="core-graph" :class="{ fullscreen: isFullscreen }">
    <div v-if="loading" class="state">正在加载思维导图…</div>
    <div v-else-if="error" class="state">{{ error }}</div>
    <template v-else>
      <header class="module-header">
        <div>
          <p v-if="!isFullscreen" class="intro">{{ graph.description }}</p>
          <h2 v-else>{{ graph.name }}完整思维导图</h2>
          <div class="stats">
            <span>{{ graph.groups.length }} 个分支</span>
            <span>{{ graph.nodes.length }} 个知识点</span>
            <span>{{ graph.edges.length }} 条学习关系</span>
          </div>
        </div>
        <button class="fullscreen-button" @click="toggleFullscreen">{{ isFullscreen ? '退出全屏（Esc）' : '全屏查看思维导图' }}</button>
      </header>
      <div v-if="!isFullscreen" class="resource-links">
        <a :href="graph.links.learn">系统学习</a>
        <a :href="graph.links.exercises">练习巩固</a>
        <a :href="graph.links.interview">面试检验</a>
      </div>

      <div class="controls">
        <input v-model="query" type="search" placeholder="搜索本领域知识点或具体内容" aria-label="搜索知识点" />
        <template v-if="!query">
          <button :class="{ active: view === 'map' }" @click="view = 'map'">思维导图</button>
          <button :class="{ active: view === 'list' }" @click="view = 'list'">完整清单</button>
          <template v-if="view === 'map'">
            <button @click="expandAll">展开全部</button>
            <button @click="collapseAll">收起到分组</button>
            <button @click="zoomBy(0.15)">放大</button>
            <button @click="zoomBy(-0.15)">缩小</button>
            <button @click="resetMap">复位</button>
          </template>
        </template>
      </div>

      <section v-if="query" class="search-results">
        <h3>找到 {{ filteredNodes.length }} 个相关知识点</h3>
        <p v-if="!filteredNodes.length" class="empty">没有匹配结果，请尝试其他关键词。</p>
        <button v-for="node in filteredNodes" v-else :key="node.id" class="search-result" @click="selectNode(node)">
          <span><small>{{ groupName(node.group) }}</small><strong>{{ node.name }}</strong>{{ node.summary }}</span>
          <b>查看详情 →</b>
        </button>
      </section>

      <section v-else-if="view === 'map'" class="map-section">
        <p class="map-tip">点击圆点或分支名称展开/收缩；末尾知识点点击进入面试题。导图不会跳转到另一张图。</p>
        <div class="chart-scroll">
          <div ref="chartRef" class="mind-chart" :style="{ height: `${chartHeight}px` }" role="img" :aria-label="`${graph.name}完整思维导图`"></div>
        </div>
        <p class="map-status">当前展开 {{ expandedGroups.size }} / {{ graph.groups.length }} 个分支；导图包含全部 {{ graph.nodes.length }} 个知识点。</p>
      </section>

      <section v-else class="catalog">
        <div v-for="group in graph.groups" :key="group.id" class="catalog-group">
          <h3>{{ group.name }} <small>{{ groupTopics(group.id).length }} 项</small></h3>
          <p>{{ group.description }}</p>
          <button v-for="node in groupTopics(group.id)" :key="node.id" class="catalog-item" @click="selectNode(node)">
            <strong>{{ node.name }}</strong><span>{{ node.summary }}</span><b>详情 →</b>
          </button>
        </div>
      </section>

      <div v-if="selected" class="dialog-backdrop" @click.self="selected = null" @keydown.esc="selected = null">
        <aside class="detail" role="dialog" aria-modal="true" :aria-labelledby="`detail-${selected.id}`">
          <button ref="closeButton" class="close" aria-label="关闭详情" @click="selected = null">×</button>
          <span class="badge">{{ groupName(selected.group) }} · {{ selected.difficulty }}</span>
          <h2 :id="`detail-${selected.id}`">{{ selected.name }}</h2>
          <p class="detail-summary">{{ selected.summary }}</p>
          <h3>学到什么程度</h3><p>{{ selected.objective }}</p>
          <div class="relations">
            <div v-for="relation in relationSections" :key="relation.label">
              <h3>{{ relation.label }}</h3>
              <p v-if="!relation.nodes.length">当前领域没有更多关联</p>
              <button v-for="node in relation.nodes" v-else :key="node.id" @click="selectNode(node)">{{ node.name }}</button>
            </div>
          </div>
          <div class="detail-actions">
            <a :href="selected.link">进入系统学习文档 →</a>
            <a :href="graph.links.interview">前往面试题 →</a>
          </div>
        </aside>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue';

const props = defineProps({ src: { type: String, required: true } });
const rootRef = ref(null);
const graph = ref({ groups: [], nodes: [], edges: [], links: {} });
const loading = ref(true);
const error = ref('');
const view = ref('map');
const query = ref('');
const selected = ref(null);
const closeButton = ref(null);
const chartRef = ref(null);
const isFullscreen = ref(false);
const expandedGroups = ref(new Set());
let chart;
let resizeObserver;
let zoom = 1;
let previousOverflow = '';
let previousFocus;

const palette = ['#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626', '#0891b2', '#4f46e5', '#65a30d'];
const groupName = id => graph.value.groups.find(group => group.id === id)?.name || '';
const nodeById = id => graph.value.nodes.find(node => node.id === id);
const groupTopics = id => graph.value.nodes.filter(node => node.group === id);
const filteredNodes = computed(() => graph.value.nodes.filter(node =>
  `${node.name} ${node.summary} ${node.objective}`.toLowerCase().includes(query.value.trim().toLowerCase())
));
const expandedNodeCount = computed(() => graph.value.nodes.filter(node => expandedGroups.value.has(node.group)).length);
const chartHeight = computed(() => Math.max(isFullscreen.value ? window.innerHeight - 230 : 580, 190 + graph.value.groups.length * 54 + expandedNodeCount.value * 58));
const treeData = computed(() => ({
  name: graph.value.name,
  itemStyle: { color: '#334155' },
  children: graph.value.groups.map((group, index) => ({
    name: group.name,
    groupId: group.id,
    description: group.description,
    collapsed: !expandedGroups.value.has(group.id),
    itemStyle: { color: palette[index % palette.length] },
    children: groupTopics(group.id).map(node => ({
      ...node,
      nodeId: node.id,
      itemStyle: { color: palette[index % palette.length] }
    }))
  }))
}));
const relationSections = computed(() => {
  if (!selected.value) return [];
  const incoming = graph.value.edges.filter(edge => edge.target === selected.value.id).map(edge => nodeById(edge.source)).filter(Boolean);
  const outgoing = graph.value.edges.filter(edge => edge.source === selected.value.id).map(edge => nodeById(edge.target)).filter(Boolean);
  return [{ label: '建议先学', nodes: incoming }, { label: '接下来学习', nodes: outgoing }];
});

function renderMindmap() {
  if (!chart || view.value !== 'map' || query.value) return;
  chart.setOption({
    animationDuration: 200,
    tooltip: {
      trigger: 'item',
      formatter: params => params.data.nodeId
        ? `<strong>${params.data.name}</strong><br/>${params.data.summary}<br/><span style="color:#94a3b8">点击查看面试题</span>`
        : `<strong>${params.data.name}</strong>${params.data.description ? `<br/>${params.data.description}` : '<br/>点击展开或收起全部分支'}`
    },
    series: [{
      type: 'tree', data: [treeData.value], layout: 'orthogonal', orient: 'LR',
      left: '20%', right: '34%', top: 30, bottom: 30,
      roam: true, zoom, scaleLimit: { min: 0.55, max: 2.5 },
      symbol: 'circle', symbolSize: (value, params) => params.data?.nodeId ? 8 : 11,
      initialTreeDepth: -1, expandAndCollapse: true,
      label: { position: 'left', verticalAlign: 'middle', align: 'right', fontSize: 16, fontWeight: 600, color: '#1f2937' },
      leaves: { label: { position: 'right', verticalAlign: 'middle', align: 'left', fontSize: 15, color: '#334155', width: 250, overflow: 'break' } },
      lineStyle: { color: '#94a3b8', width: 1.4, curveness: 0.5 },
      itemStyle: { borderColor: '#fff', borderWidth: 2 },
      emphasis: { focus: 'ancestor' }
    }]
  }, true);
  nextTick(() => chart?.resize());
}
async function ensureMindmap() {
  await nextTick();
  if (view.value !== 'map' || query.value || !chartRef.value) return;
  if (chart && chart.getDom() !== chartRef.value) {
    resizeObserver?.disconnect();
    chart.dispose();
    chart = null;
  }
  if (!chart) {
    const echarts = await import('echarts');
    chart = echarts.init(chartRef.value);
    chart.on('click', params => {
      if (params.data.groupId) {
        const next = new Set(expandedGroups.value);
        if (next.has(params.data.groupId)) next.delete(params.data.groupId);
        else next.add(params.data.groupId);
        expandedGroups.value = next;
      } else if (params.data.nodeId) {
        window.location.href = graph.value.links.interview;
      }
    });
    resizeObserver = new ResizeObserver(() => chart?.resize());
    resizeObserver.observe(chartRef.value);
  }
  renderMindmap();
}
function expandAll() { expandedGroups.value = new Set(graph.value.groups.map(group => group.id)); }
function collapseAll() { expandedGroups.value = new Set(); }
function zoomBy(amount) {
  zoom = Math.min(2.5, Math.max(0.55, zoom + amount));
  chart?.setOption({ series: [{ zoom }] });
}
function resetMap() { zoom = 1; renderMindmap(); }
async function toggleFullscreen() {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  } else if (!isFullscreen.value && rootRef.value?.requestFullscreen) {
    try {
      await rootRef.value.requestFullscreen();
    } catch {
      isFullscreen.value = true;
    }
  } else {
    isFullscreen.value = !isFullscreen.value;
  }
  nextTick(() => { chart?.resize(); renderMindmap(); });
}
function handleFullscreenChange() {
  isFullscreen.value = document.fullscreenElement === rootRef.value;
  nextTick(() => { chart?.resize(); renderMindmap(); });
}
function selectNode(node) { selected.value = node; }
function handleKeydown(event) {
  if (event.key === 'Escape' && isFullscreen.value && !selected.value && !document.fullscreenElement) toggleFullscreen();
}
watch(expandedGroups, () => nextTick(() => { chart?.resize(); renderMindmap(); }));
watch([view, query], ensureMindmap);
watch(isFullscreen, value => {
  document.body.style.overflow = value || selected.value ? 'hidden' : previousOverflow;
});
watch(selected, async node => {
  if (node) {
    previousFocus = document.activeElement;
    document.body.style.overflow = 'hidden';
    await nextTick();
    closeButton.value?.focus();
  } else {
    document.body.style.overflow = isFullscreen.value ? 'hidden' : previousOverflow;
    previousFocus?.focus?.();
  }
});
onMounted(async () => {
  previousOverflow = document.body.style.overflow;
  window.addEventListener('keydown', handleKeydown);
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  try {
    const response = await fetch(props.src);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    graph.value = await response.json();
    loading.value = false;
    await ensureMindmap();
  } catch (err) {
    error.value = '思维导图加载失败，请刷新后重试。';
    loading.value = false;
  }
});
onUnmounted(() => {
  document.body.style.overflow = previousOverflow;
  window.removeEventListener('keydown', handleKeydown);
  document.removeEventListener('fullscreenchange', handleFullscreenChange);
  resizeObserver?.disconnect();
  chart?.dispose();
});
</script>

<style scoped>
.core-graph { margin: 20px 0; color: var(--vp-c-text-1); }
.intro { color: var(--vp-c-text-2); font-size: 16px; line-height: 1.8; }
.module-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; }
.module-header h2 { margin: 0 0 12px; border: 0; }
.stats { display: flex; flex-wrap: wrap; gap: 10px; }
.stats span { padding: 6px 11px; border-radius: 6px; background: var(--vp-c-bg-soft); font-size: 14px; }
.resource-links { display: flex; gap: 20px; margin: 14px 0 20px; }
.resource-links a, .detail-actions a { color: var(--vp-c-brand-1); font-weight: 600; }
.fullscreen-button, .controls button { flex-shrink: 0; min-height: 38px; padding: 7px 12px; border: 1px solid var(--vp-c-divider); border-radius: 6px; color: var(--vp-c-text-1); background: var(--vp-c-bg); cursor: pointer; font-size: 14px; white-space: nowrap; }
.fullscreen-button { color: #fff; background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); }
.controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 18px 0 12px; }
.controls input { box-sizing: border-box; width: min(300px, 100%); min-height: 40px; margin-right: 6px; padding: 8px 12px; border: 1px solid var(--vp-c-divider); border-radius: 6px; color: var(--vp-c-text-1); background: var(--vp-c-bg); font-size: 15px; }
.controls button.active { color: #fff; background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); }
.map-tip, .map-status { margin: 8px 0; color: var(--vp-c-text-2); font-size: 14px; }
.chart-scroll { overflow: auto; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); }
.mind-chart { width: 100%; min-width: 780px; }
.fullscreen { position: fixed; z-index: 1000; inset: 0; box-sizing: border-box; margin: 0; padding: 20px 28px; overflow-y: auto; background: var(--vp-c-bg); }
.fullscreen .controls { position: sticky; z-index: 2; top: -20px; padding: 10px 0; background: var(--vp-c-bg); }
.fullscreen .chart-scroll { overflow: visible; }
.fullscreen .mind-chart { min-width: 100%; }
.catalog-group { margin: 26px 0; }
.catalog-group h3 { margin-bottom: 6px; }
.catalog-group h3 small { color: var(--vp-c-text-2); font-weight: 400; }
.catalog-group > p { color: var(--vp-c-text-2); font-size: 15px; }
.catalog-item, .search-result { display: flex; align-items: flex-start; gap: 14px; width: 100%; margin: 8px 0; padding: 14px 16px; border: 1px solid var(--vp-c-divider); border-radius: 8px; color: var(--vp-c-text-1); background: var(--vp-c-bg); text-align: left; cursor: pointer; }
.catalog-item strong { flex-shrink: 0; min-width: 190px; font-size: 16px; }
.catalog-item span { flex: 1; color: var(--vp-c-text-2); font-size: 15px; line-height: 1.65; }
.catalog-item b, .search-result b { flex-shrink: 0; color: var(--vp-c-brand-1); font-size: 14px; }
.search-result { justify-content: space-between; }
.search-result > span { display: flex; flex-direction: column; gap: 6px; color: var(--vp-c-text-2); font-size: 15px; }
.search-result strong { color: var(--vp-c-text-1); font-size: 17px; }
.search-result small { color: var(--vp-c-brand-1); }
.dialog-backdrop { position: fixed; z-index: 1100; inset: 0; display: flex; align-items: center; justify-content: center; padding: 24px; background: rgba(15, 23, 42, .38); }
.detail { position: relative; box-sizing: border-box; width: min(620px, 100%); max-height: 88vh; overflow-y: auto; padding: 28px; border-radius: 14px; color: var(--vp-c-text-1); background: var(--vp-c-bg); box-shadow: 0 24px 70px rgba(15, 23, 42, .25); }
.detail h2 { margin: 8px 0 14px; border: 0; font-size: 26px; }
.detail h3 { margin: 20px 0 7px; font-size: 16px; }
.detail p { font-size: 15px; line-height: 1.8; }
.detail-summary { color: var(--vp-c-text-2); }
.close { position: absolute; top: 12px; right: 16px; border: 0; color: var(--vp-c-text-2); background: transparent; font-size: 30px; cursor: pointer; }
.badge { color: var(--vp-c-brand-1); font-size: 14px; }
.relations { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; }
.relations button { margin: 4px 6px 4px 0; padding: 7px 10px; border: 1px solid var(--vp-c-divider); border-radius: 6px; color: var(--vp-c-brand-1); background: var(--vp-c-bg); cursor: pointer; font-size: 14px; }
.detail-actions { display: flex; flex-wrap: wrap; gap: 18px; margin-top: 22px; }
.state, .empty { padding: 36px; text-align: center; color: var(--vp-c-text-2); font-size: 15px; }
@media (min-width: 1500px) {
  .mind-chart { min-width: 1000px; }
}
</style>
