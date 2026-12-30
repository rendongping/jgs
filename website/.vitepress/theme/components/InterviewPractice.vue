<template>
  <div class="interview-practice">
    <div v-if="!session.started" class="practice-setup">
      <h4>面试题随机抽测</h4>
      <p class="practice-desc">从 56 个面试领域中抽题，支持难度、题型和频率筛选。题目详情按领域加载。</p>
      <div class="practice-filters">
        <label class="practice-config">
          <span>领域</span>
          <select v-model="selectedDomain" class="practice-select">
            <option value="">全部领域</option>
            <option v-for="domain in domains" :key="domain.id" :value="domain.id">{{ domain.name }}（{{ domain.total }}）</option>
          </select>
        </label>
        <label class="practice-config">
          <span>难度</span>
          <select v-model="selectedLevel" class="practice-select">
            <option value="">全部难度</option>
            <option value="B">基础</option>
            <option value="A">进阶</option>
            <option value="P">深入</option>
            <option value="R">架构</option>
          </select>
        </label>
        <label class="practice-config">
          <span>题型</span>
          <select v-model="selectedType" class="practice-select">
            <option value="">全部题型</option>
            <option v-for="(name, code) in typeNames" :key="code" :value="code">{{ name }}</option>
          </select>
        </label>
        <label class="practice-config">
          <span>频率</span>
          <select v-model="selectedFrequency" class="practice-select">
            <option value="">全部频率</option>
            <option value="high">高频</option>
            <option value="medium">中频</option>
            <option value="low">低频</option>
          </select>
        </label>
      </div>
      <div class="practice-config practice-count-row">
        <span>题目数量</span>
        <div class="practice-counts" aria-label="题目数量">
          <button
            v-for="n in [3, 5, 10]"
            :key="n"
            class="practice-count-btn"
            :class="{ active: count === n }"
            :aria-pressed="count === n"
            @click="count = n"
          >{{ n }} 题</button>
        </div>
      </div>
      <label class="practice-unmastered">
          <input v-model="onlyUnmastered" type="checkbox" /> 仅抽未掌握题目
      </label>
      <p class="practice-available">当前条件下约 {{ availableCount }} 题可抽</p>
      <button class="practice-start-btn" :disabled="loading || (manifest && !availableCount)" @click="startSession">
        {{ loading ? '加载中...' : '开始抽测' }}
      </button>
      <div v-if="error" class="practice-error" role="alert">{{ error }}</div>
    </div>

    <div v-else-if="session.finished" class="practice-result">
      <h4>本轮完成</h4>
      <p>共练习 {{ session.questions.length }} 题，已掌握 {{ masteredCount }} 题。</p>
      <button class="practice-start-btn" @click="resetSession">再来一轮</button>
      <div class="practice-review-list">
        <article v-for="(question, index) in session.questions" :key="question.id" class="practice-review-item">
          <div class="practice-review-title">{{ index + 1 }}. {{ question.title }}</div>
          <div class="practice-review-difficulty">{{ question.domainName }} · {{ question.levelName }} · {{ typeNames[question.type] }}</div>
          <div class="practice-markdown" v-html="renderMarkdown(question.description)"></div>
          <a :href="question.url" class="practice-source-link">查看原题与完整字段</a>
          <button class="practice-toggle-btn" :aria-expanded="question.showAnswer" @click="question.showAnswer = !question.showAnswer">
            {{ question.showAnswer ? '隐藏参考答案' : '查看参考答案' }}
          </button>
          <div v-if="question.showAnswer" class="practice-markdown practice-answer-panel" v-html="renderMarkdown(question.answer)"></div>
        </article>
      </div>
    </div>

    <div v-else class="practice-in-progress">
      <div class="practice-progress">
        <span>{{ currentIndex + 1 }} / {{ session.questions.length }}</span>
        <span class="practice-timer">⏱ {{ elapsed }} 秒</span>
      </div>
      <article class="practice-card">
        <div class="practice-card-header">
          <span class="practice-card-title">{{ currentQuestion.title }}</span>
          <span class="practice-difficulty-badge" :class="currentQuestion.level">{{ currentQuestion.levelName }}</span>
        </div>
        <div class="practice-card-meta">{{ currentQuestion.domainName }} · {{ typeNames[currentQuestion.type] }} · {{ frequencyText(currentQuestion.frequency) }}</div>
        <div class="practice-markdown" v-html="renderMarkdown(currentQuestion.description)"></div>
        <a :href="currentQuestion.url" class="practice-source-link">查看原题与完整字段</a>
      </article>

      <div class="practice-controls">
        <button class="practice-control-btn" :aria-expanded="currentQuestion.showAnswer" @click="toggleCurrentAnswer">
          {{ currentQuestion.showAnswer ? '隐藏答案' : '查看答案' }}
        </button>
        <button class="practice-control-btn" @click="toggleSpeech">
          {{ isRecording ? '停止录音' : '语音回答' }}
        </button>
        <button v-if="speechSupported === false" class="practice-control-btn" disabled>当前浏览器不支持语音识别</button>
        <button class="practice-control-btn mastered" :aria-pressed="isQuestionMastered(currentQuestion.id)" @click="toggleMastered">
          {{ isQuestionMastered(currentQuestion.id) ? '取消掌握标记' : '标为已掌握' }}
        </button>
      </div>
      <p v-if="voiceError" class="practice-error" role="alert">{{ voiceError }}</p>
      <div v-if="currentQuestion.transcript" class="practice-transcript">
        <strong>识别文本</strong>
        <p>{{ currentQuestion.transcript }}</p>
      </div>
      <div v-if="currentQuestion.showAnswer" class="practice-answer">
        <div class="practice-markdown practice-answer-panel" v-html="renderMarkdown(currentQuestion.answer)"></div>
        <h5>评分维度</h5>
        <div class="practice-markdown" v-html="renderMarkdown(currentQuestion.scoring)"></div>
      </div>
      <div class="practice-nav">
        <button class="practice-nav-btn" :disabled="currentIndex === 0" @click="prev">上一题</button>
        <button v-if="currentIndex < session.questions.length - 1" class="practice-nav-btn primary" @click="next">下一题</button>
        <button v-else class="practice-nav-btn primary" @click="finish">完成</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';
import MarkdownIt from 'markdown-it';
import { useLearningData } from '../composables/useLearningData.js';

const typeNames = {
  CO: '概念题', CA: '代码分析题', CD: '手写代码题', SC: '场景设计题', SD: '系统设计题',
  FS: '框架原理题', PE: '性能优化题', SE: '安全题', EN: '工程化题', SS: '软技能题',
  CP: '综合开放题', RI: '简历深挖题', IN: '行业认知题',
};

const { isQuestionMastered, setQuestionMastered, recordStudyMinutes } = useLearningData();
const markdown = new MarkdownIt({ html: false, linkify: true, breaks: true });
const manifest = ref(null);
const selectedDomain = ref('');
const selectedLevel = ref('');
const selectedType = ref('');
const selectedFrequency = ref('');
const onlyUnmastered = ref(false);
const count = ref(5);
const loading = ref(false);
const error = ref('');
const currentIndex = ref(0);
const elapsed = ref(0);
const isRecording = ref(false);
const voiceError = ref('');
const timer = ref(null);
const recognition = ref(null);
const session = ref({ started: false, finished: false, questions: [] });

const domains = computed(() => manifest.value?.domains || []);
const currentQuestion = computed(() => session.value.questions[currentIndex.value] || {});
const speechSupported = computed(() => typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window));
const availableCount = computed(() => filterQuestions(manifest.value?.questions || []).length);
const masteredCount = computed(() => session.value.questions.filter(question => isQuestionMastered(question.id)).length);

function filterQuestions(questions) {
  return questions.filter(question => {
    if (selectedDomain.value && question.domain !== selectedDomain.value) return false;
    if (selectedLevel.value && question.level !== selectedLevel.value) return false;
    if (selectedType.value && question.type !== selectedType.value) return false;
    if (selectedFrequency.value && question.frequency !== selectedFrequency.value) return false;
    return !onlyUnmastered.value || !isQuestionMastered(question.id);
  });
}

function frequencyText(frequency) {
  return { high: '高频', medium: '中频', low: '低频' }[frequency] || '未标注';
}

function renderMarkdown(text) {
  return markdown.render(text || '');
}

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`加载失败：${url}`);
  return response.json();
}

onMounted(async () => {
  loading.value = true;
  error.value = '';
  try {
    manifest.value = await fetchJson('/interview-questions/index.json');
  } catch (reason) {
    error.value = reason.message || '题库清单加载失败';
  } finally {
    loading.value = false;
  }
});

async function startSession() {
  loading.value = true;
  error.value = '';
  try {
    manifest.value ||= await fetchJson('/interview-questions/index.json');
    const candidates = filterQuestions(manifest.value.questions);
    if (!candidates.length) throw new Error('当前条件下没有可抽题目');
    const selected = shuffle(candidates).slice(0, Math.min(count.value, candidates.length));
    const domainFiles = new Map(manifest.value.domains.map(domain => [domain.sourceFile, domain.file]));
    const files = [...new Set(selected.map(question => domainFiles.get(question.sourceFile)).filter(Boolean))];
    const datasets = await Promise.all(files.map(file => fetchJson(`/${file}`)));
    const byId = new Map(datasets.flatMap(dataset => dataset.questions).map(question => [question.id, question]));
    session.value = {
      started: true,
      finished: false,
      questions: selected.map(question => ({ ...byId.get(question.id), showAnswer: false, transcript: '' })),
    };
    currentIndex.value = 0;
    elapsed.value = 0;
    startTimer();
  } catch (reason) {
    error.value = reason.message || '抽测启动失败';
  } finally {
    loading.value = false;
  }
}

function startTimer() {
  stopTimer();
  timer.value = setInterval(() => elapsed.value++, 1000);
}

function stopTimer() {
  if (timer.value) {
    clearInterval(timer.value);
    timer.value = null;
  }
}

function next() {
  if (currentIndex.value < session.value.questions.length - 1) currentIndex.value++;
  stopSpeech();
}

function prev() {
  if (currentIndex.value > 0) currentIndex.value--;
  stopSpeech();
}

function toggleCurrentAnswer() {
  currentQuestion.value.showAnswer = !currentQuestion.value.showAnswer;
}

function toggleMastered() {
  setQuestionMastered(currentQuestion.value.id, !isQuestionMastered(currentQuestion.value.id));
}

function finish() {
  stopTimer();
  stopSpeech();
  recordStudyMinutes(Math.max(1, Math.round(elapsed.value / 60)));
  session.value.finished = true;
}

function resetSession() {
  stopTimer();
  stopSpeech();
  session.value = { started: false, finished: false, questions: [] };
  currentIndex.value = 0;
  elapsed.value = 0;
}

function stopSpeech() {
  recognition.value?.abort();
  recognition.value = null;
  isRecording.value = false;
}

function toggleSpeech() {
  if (isRecording.value) {
    stopSpeech();
    return;
  }
  if (!speechSupported.value) {
    voiceError.value = '当前浏览器不支持语音识别，请使用文本复盘。';
    return;
  }
  voiceError.value = '';
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  recognition.value = new SpeechRecognition();
  recognition.value.lang = 'zh-CN';
  recognition.value.continuous = true;
  recognition.value.interimResults = true;
  recognition.value.onstart = () => { isRecording.value = true; };
  recognition.value.onend = () => { isRecording.value = false; };
  recognition.value.onerror = event => {
    voiceError.value = `语音识别失败：${event.error || '未知错误'}`;
    isRecording.value = false;
  };
  recognition.value.onresult = event => {
    let transcript = '';
    for (let i = 0; i < event.results.length; i++) transcript += event.results[i][0].transcript;
    currentQuestion.value.transcript = transcript;
  };
  recognition.value.start();
}

onUnmounted(() => {
  stopTimer();
  stopSpeech();
});
</script>

<style scoped>
.interview-practice { margin: 16px 0; padding: 16px; background: var(--vp-c-bg-soft); border-radius: 8px; }
.practice-desc, .practice-available, .practice-card-meta, .practice-review-difficulty { color: var(--vp-c-text-2); font-size: 14px; }
.practice-filters { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }
.practice-config { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; font-weight: 600; }
.practice-select, .practice-count-btn, .practice-start-btn, .practice-control-btn, .practice-nav-btn, .practice-toggle-btn {
  min-height: 44px;
  padding: 8px 14px;
  border-radius: 4px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  color: var(--vp-c-text-1);
  font-size: 14px;
}
.practice-select { width: 100%; }
.practice-count-row { flex-direction: row; align-items: center; gap: 12px; flex-wrap: wrap; }
.practice-counts, .practice-controls { display: flex; gap: 8px; flex-wrap: wrap; }
.practice-count-btn, .practice-control-btn, .practice-nav-btn, .practice-toggle-btn { cursor: pointer; }
.practice-count-btn.active, .practice-nav-btn.primary { background: var(--vp-c-brand-1); color: white; border-color: var(--vp-c-brand-1); }
.practice-start-btn { margin-top: 8px; background: var(--vp-c-brand-1); color: white; border-color: var(--vp-c-brand-1); cursor: pointer; }
.practice-start-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.practice-unmastered { display: flex; align-items: center; gap: 8px; min-height: 44px; }
.practice-error { color: var(--vp-c-danger-1); margin-top: 12px; }
.practice-progress { display: flex; justify-content: space-between; margin-bottom: 12px; color: var(--vp-c-text-2); font-size: 14px; }
.practice-timer { font-family: monospace; }
.practice-card, .practice-review-item { background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 16px; margin-bottom: 16px; }
.practice-card-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 12px; }
.practice-card-title, .practice-review-title { font-weight: 600; }
.practice-difficulty-badge { padding: 2px 8px; border-radius: 4px; font-size: 12px; white-space: nowrap; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.practice-source-link { display: inline-block; margin: 8px 0; color: var(--vp-c-brand-1); font-size: 13px; }
.practice-control-btn.mastered { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.practice-answer-panel, .practice-transcript { background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 12px; margin: 12px 0; }
.practice-answer h5 { margin-bottom: 8px; }
.practice-nav { display: flex; justify-content: space-between; gap: 8px; }
.practice-nav-btn { cursor: pointer; }
.practice-nav-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.practice-review-list { margin-top: 16px; }
.practice-markdown { line-height: 1.7; overflow-wrap: anywhere; }
.practice-markdown:deep(pre) { overflow-x: auto; padding: 12px; border-radius: 6px; background: var(--vp-c-bg-soft); }
.practice-markdown:deep(img) { max-width: 100%; }
.practice-markdown:deep(table) { display: block; overflow-x: auto; }
button:focus-visible, select:focus-visible, input:focus-visible, a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
@media (max-width: 768px) {
  .practice-filters { grid-template-columns: 1fr; }
  .practice-controls, .practice-nav { flex-direction: column; }
  .practice-control-btn, .practice-nav-btn { width: 100%; }
  .practice-card-header { flex-direction: column; }
}
</style>
