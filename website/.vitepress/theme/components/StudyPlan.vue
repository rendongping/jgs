<template>
  <section class="study-plan">
    <div class="plan-header">
      <div>
        <h4>阶段学习计划</h4>
        <p>每周 5 天，每天 30–60 分钟：学习文档 → 练习册 → 面试题 → 项目复盘。</p>
      </div>
      <div class="plan-options" role="group" aria-label="学习计划周期">
        <button
          v-for="option in [4, 8, 12]"
          :key="option"
          :class="{ active: weeks === option }"
          :aria-pressed="weeks === option"
          @click="selectWeeks(option)"
        >{{ option }} 周</button>
      </div>
    </div>
    <ol class="plan-weeks">
      <li v-for="plan in weekPlans" :key="plan.week">
        <strong>第 {{ plan.week }} 周</strong>
        <div class="plan-domains">
          <a v-for="domain in plan.domains" :key="domain.id" :href="domain.link">{{ domain.name }}</a>
        </div>
      </li>
    </ol>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';

const props = defineProps({
  domains: { type: Array, required: true },
});

const weeks = ref(8);
const weekPlans = computed(() => {
  const size = Math.max(1, Math.ceil(props.domains.length / weeks.value));
  return Array.from({ length: weeks.value }, (_, index) => ({
    week: index + 1,
    domains: props.domains.slice(index * size, (index + 1) * size),
  })).filter(plan => plan.domains.length);
});

function selectWeeks(value) {
  weeks.value = value;
  if (typeof window !== 'undefined') localStorage.setItem('jgs-plan-weeks', String(value));
}

onMounted(() => {
  const saved = Number(localStorage.getItem('jgs-plan-weeks'));
  if ([4, 8, 12].includes(saved)) weeks.value = saved;
});
</script>

<style scoped>
.study-plan {
  padding: 16px;
  margin-bottom: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.plan-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}
.plan-header h4 {
  margin: 0 0 6px;
}
.plan-header p {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
.plan-options {
  display: flex;
  flex: 0 0 auto;
  gap: 6px;
}
.plan-options button {
  min-height: 44px;
  padding: 6px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  cursor: pointer;
}
.plan-options button.active {
  background: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  color: white;
}
.plan-weeks {
  display: grid;
  gap: 10px;
  padding-left: 22px;
  margin: 16px 0 0;
}
.plan-weeks li {
  line-height: 1.6;
}
.plan-weeks strong {
  display: inline-block;
  min-width: 76px;
  color: var(--vp-c-brand-1);
}
.plan-domains {
  display: inline;
}
.plan-domains a {
  display: inline-block;
  margin: 0 8px 4px 0;
  color: var(--vp-c-text-1);
}
@media (max-width: 768px) {
  .plan-header {
    flex-direction: column;
  }
  .plan-options {
    width: 100%;
  }
  .plan-options button {
    flex: 1;
  }
}
</style>
