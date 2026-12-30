<template>
  <div class="assessment-mobile">
    <div class="level-filters" role="group" aria-label="按知识层级筛选">
      <button
        v-for="option in levelOptions"
        :key="option.value"
        :class="{ active: activeLevel === option.value }"
        :aria-pressed="activeLevel === option.value"
        @click="activeLevel = option.value"
      >{{ option.label }}</button>
    </div>
    <p class="mobile-progress">当前显示 {{ visibleDomains.length }} 个领域，已评估 {{ ratedCount }} 个</p>
    <article v-for="domain in visibleDomains" :key="domain.id" class="assessment-card">
      <div class="assessment-card-header">
        <a :href="domain.link">{{ domain.name }}</a>
        <button :aria-label="`查看 ${domain.name} 行为证据`" @click="expandedDomain = expandedDomain === domain.id ? '' : domain.id">
          {{ expandedDomain === domain.id ? '收起证据' : '行为证据' }}
        </button>
      </div>
      <div class="mobile-levels" role="group" :aria-label="`${domain.name} 能力等级`">
        <button
          v-for="level in 6"
          :key="level"
          class="level-btn"
          :class="{ active: ratings[domain.id] === level }"
          :aria-label="`${domain.name} 等级 ${level}`"
          :aria-pressed="ratings[domain.id] === level"
          :title="evidenceFor(domain.id, level)"
          @click="setRating(domain.id, level)"
        >L{{ level }}</button>
      </div>
      <div v-if="expandedDomain === domain.id" class="mobile-evidence">
        <div v-for="level in 6" :key="level" :class="{ active: ratings[domain.id] === level }">
          <strong>L{{ level }}</strong> {{ evidenceFor(domain.id, level) }}
        </div>
      </div>
    </article>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useLearningData } from '../composables/useLearningData.js';

const props = defineProps({
  domains: { type: Array, required: true },
  evidenceFor: { type: Function, required: true },
});

const { data, setRating } = useLearningData();
const activeLevel = ref(0);
const expandedDomain = ref('');
const levelOptions = [
  { value: 0, label: '全部' },
  { value: 1, label: '基础层' },
  { value: 2, label: '工程化层' },
  { value: 3, label: '架构层' },
  { value: 4, label: '领导力层' },
];
const ratings = computed(() => data.value?.ratings || {});
const ratedCount = computed(() => Object.values(ratings.value).filter(Boolean).length);
const visibleDomains = computed(() => activeLevel.value
  ? props.domains.filter(domain => domain.level === activeLevel.value)
  : props.domains);
</script>

<style scoped>
.assessment-mobile {
  display: none;
}
.level-filters {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 8px;
}
.level-filters button, .level-btn {
  min-width: 44px;
  min-height: 44px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}
.level-filters button {
  flex: 0 0 auto;
  padding: 8px 12px;
}
.level-filters button.active, .level-btn.active {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: white;
}
.mobile-progress {
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.assessment-card {
  padding: 14px;
  margin-bottom: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.assessment-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.assessment-card-header a {
  color: var(--vp-c-text-1);
  font-weight: 600;
  text-decoration: none;
}
.assessment-card-header button {
  min-height: 44px;
  border: 0;
  background: transparent;
  color: var(--vp-c-brand-1);
  cursor: pointer;
}
.mobile-levels {
  display: grid;
  grid-template-columns: repeat(6, minmax(44px, 1fr));
  gap: 6px;
}
.mobile-evidence {
  display: grid;
  gap: 8px;
  margin-top: 12px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.5;
}
.mobile-evidence .active {
  color: var(--vp-c-brand-1);
}
@media (max-width: 768px) {
  .assessment-mobile {
    display: block;
  }
}
</style>
