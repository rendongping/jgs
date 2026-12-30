<template>
  <span class="learning-tracker" aria-hidden="true"></span>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { useLearningData } from '../composables/useLearningData.js';

const { recordStudyMinutes } = useLearningData();
const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
let lastActivity = Date.now();
let intervalId = null;

function markActivity() {
  lastActivity = Date.now();
}

function recordActiveMinute() {
  if (document.visibilityState === 'visible' && Date.now() - lastActivity <= 5 * 60 * 1000) {
    recordStudyMinutes(1);
  }
}

onMounted(() => {
  lastActivity = Date.now();
  events.forEach(event => window.addEventListener(event, markActivity, { passive: true }));
  intervalId = window.setInterval(recordActiveMinute, 60 * 1000);
});

onUnmounted(() => {
  events.forEach(event => window.removeEventListener(event, markActivity));
  window.clearInterval(intervalId);
});
</script>

<style scoped>
.learning-tracker {
  display: none;
}
</style>
