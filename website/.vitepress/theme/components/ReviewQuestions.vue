<template>
  <section class="review-section">
    <h4>待复习错题</h4>
    <div v-if="reviewQuestions.length" class="review-list">
      <a
        v-for="question in reviewQuestions"
        :key="question.id"
        :href="reviewLink(question.domainId)"
        class="review-item"
      >
        <span class="review-question">{{ question.question }}</span>
        <span class="review-meta">{{ question.domainName }}<template v-if="question.tags.length"> · {{ question.tags.join('、') }}</template></span>
      </a>
    </div>
    <p v-else class="empty-tip">暂无待复习错题，完成一次测评后会在这里显示。</p>
  </section>
</template>

<script setup>
import { computed } from 'vue';
import { useLearningData } from '../composables/useLearningData.js';

const { data } = useLearningData();
const reviewQuestions = computed(() => {
  const latest = new Map();
  const history = [...(data.value?.quizHistory || [])].reverse();
  for (const record of history) {
    for (const attempt of record.attempts || []) {
      if (attempt.correct) latest.delete(attempt.id);
      else latest.set(attempt.id, { ...attempt, date: record.date });
    }
  }
  return [...latest.values()]
    .sort((a, b) => String(b.date).localeCompare(String(a.date)))
    .slice(0, 5);
});

function reviewLink(domainId) {
  return domainId ? `/learning-path/quizzes?domain=${encodeURIComponent(domainId)}` : '/learning-path/quizzes';
}
</script>

<style scoped>
.review-section {
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
}
.review-section h4 {
  margin: 0 0 12px;
}
.review-list {
  display: grid;
  gap: 8px;
}
.review-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 44px;
  padding: 10px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  text-decoration: none;
}
.review-item:hover {
  border-color: var(--vp-c-brand-1);
}
.review-question {
  line-height: 1.5;
  white-space: pre-line;
}
.review-meta {
  color: var(--vp-c-text-2);
  font-size: 12px;
}
.empty-tip {
  margin: 0;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
</style>
