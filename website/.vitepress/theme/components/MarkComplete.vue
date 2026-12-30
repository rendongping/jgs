<template>
  <div class="mark-complete-wrapper">
    <button
      class="mark-complete-btn"
      :class="{ completed: isCompleted }"
      :aria-pressed="isCompleted"
      @click="toggleComplete"
    >
      {{ isCompleted ? '✓ 已完成本领域学习' : '标记本领域为已完成' }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useLearningData } from '../composables/useLearningData.js';

const props = defineProps({
  domainId: {
    type: String,
    required: true,
  },
});

const { isDomainCompleted, setDomainCompleted } = useLearningData();
const isCompleted = computed(() => isDomainCompleted(props.domainId));

function toggleComplete() {
  setDomainCompleted(props.domainId, !isCompleted.value);
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('progress-updated'));
  }
}
</script>

<style scoped>
.mark-complete-wrapper {
  margin: 24px 0 16px;
  padding-top: 16px;
  border-top: 1px dashed var(--vp-c-divider);
}

.mark-complete-btn {
  min-height: 44px;
  padding: 8px 16px;
  border-radius: 6px;
  border: 1px solid var(--vp-c-brand-1);
  background: transparent;
  color: var(--vp-c-brand-1);
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s;
}

.mark-complete-btn:hover {
  background: var(--vp-c-brand-soft);
}

.mark-complete-btn.completed {
  background: var(--vp-c-brand-1);
  color: white;
}
</style>
