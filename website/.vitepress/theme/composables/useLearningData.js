import { ref, computed, onMounted } from 'vue';

const STORAGE_KEY = 'jgs-learning-data-v2';

const LEGACY_PREFIXES = {
  selfRating: 'self-rating-',
  domainCompleted: 'domain-completed-',
  challengeCode: 'challenge-code-',
  mastered: 'mastered-',
};

const LEGACY_KEYS = {
  quizHistory: 'quiz-history',
};

const AI_PROVIDERS = new Set(['none', 'openrouter', 'github', 'ollama']);

function createDefaultData() {
  return {
    version: 2,
    ratings: {},
    completedDomains: [],
    quizHistory: [],
    challengeCode: {},
    masteredQuestions: [],
    studyTime: {},
    checkins: [],
    goals: { dailyMinutes: 30, weeklyDays: 5 },
    aiChats: [],
    preferences: {
      aiProvider: 'none',
      aiModel: '',
      aiApiKey: '',
      ollamaUrl: 'http://localhost:11434',
    },
  };
}

const data = ref(createDefaultData());
const isReady = ref(false);
let storageSyncInstalled = false;

function isClient() {
  return typeof window !== 'undefined';
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function text(value, maxLength = 500) {
  return typeof value === 'string' ? value.slice(0, maxLength) : '';
}

function stringArray(value, maxItems = 500, maxLength = 200) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, maxItems).filter(item => typeof item === 'string').map(item => item.slice(0, maxLength));
}

function safeUrl(value) {
  const url = text(value, 2000);
  if (url.startsWith('/') && !url.startsWith('//')) return url;
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol) ? url : '';
  } catch {
    return '';
  }
}

function localDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function sanitizeRatings(value) {
  if (!isObject(value)) return {};
  const result = {};
  Object.entries(value).slice(0, 100).forEach(([id, rating]) => {
    const level = Number(rating);
    if (id && Number.isInteger(level) && level >= 0 && level <= 6) {
      result[text(id, 100)] = level;
    }
  });
  return result;
}

function sanitizeCode(value) {
  if (!isObject(value)) return {};
  const result = {};
  Object.entries(value).slice(0, 100).forEach(([id, code]) => {
    if (id && typeof code === 'string') result[text(id, 100)] = code.slice(0, 200000);
  });
  return result;
}

function sanitizeAttempts(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 100).map(attempt => ({
    id: text(attempt?.id, 150),
    question: text(attempt?.question, 10000),
    domainId: text(attempt?.domainId, 100),
    domainName: text(attempt?.domainName, 200),
    tags: stringArray(attempt?.tags, 10, 100),
    correct: attempt?.correct === true,
    answer: Array.isArray(attempt?.answer)
      ? stringArray(attempt.answer, 20, 1000)
      : text(attempt?.answer, 1000),
  })).filter(attempt => attempt.id);
}

function sanitizeQuizHistory(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 50).map(record => ({
    date: text(record?.date, 40),
    domainId: text(record?.domainId, 100),
    domainName: text(record?.domainName, 200),
    score: Math.max(0, Math.min(100, Number(record?.score) || 0)),
    total: Math.max(0, Number(record?.total) || 0),
    correct: Math.max(0, Number(record?.correct) || 0),
    attempts: sanitizeAttempts(record?.attempts),
  }));
}

function sanitizeStudyTime(value) {
  if (!isObject(value)) return {};
  const result = {};
  Object.entries(value).slice(0, 1000).forEach(([date, minutes]) => {
    const amount = Number(minutes);
    if (/^\d{4}-\d{2}-\d{2}$/.test(date) && Number.isFinite(amount) && amount >= 0) {
      result[date] = Math.min(1440, amount);
    }
  });
  return result;
}

function sanitizeCheckins(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 365).map(item => ({
    date: text(item?.date, 10),
    minutes: Math.max(0, Math.min(1440, Number(item?.minutes) || 0)),
  })).filter(item => /^\d{4}-\d{2}-\d{2}$/.test(item.date));
}

function sanitizeGoals(value) {
  const defaults = createDefaultData().goals;
  if (!isObject(value)) return defaults;
  return {
    dailyMinutes: Math.max(1, Math.min(1440, Number(value.dailyMinutes) || defaults.dailyMinutes)),
    weeklyDays: Math.max(1, Math.min(7, Number(value.weeklyDays) || defaults.weeklyDays)),
  };
}

function sanitizeChunks(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 5).map(chunk => ({
    title: text(chunk?.title, 500),
    heading: text(chunk?.heading, 500),
    text: text(chunk?.text, 2000),
    url: safeUrl(chunk?.url),
  })).filter(chunk => chunk.url);
}

function sanitizeAiChats(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(-200).map(message => ({
    id: text(message?.id, 100) || `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    role: message?.role === 'assistant' ? 'assistant' : 'user',
    content: text(message?.content, 100000),
    timestamp: text(message?.timestamp, 40),
    chunks: sanitizeChunks(message?.chunks),
  }));
}

function sanitizePreferences(value, preserveApiKey) {
  const defaults = createDefaultData().preferences;
  const source = isObject(value) ? value : {};
  return {
    aiProvider: AI_PROVIDERS.has(source.aiProvider) ? source.aiProvider : defaults.aiProvider,
    aiModel: text(source.aiModel, 200),
    aiApiKey: preserveApiKey ? text(source.aiApiKey, 1000) : '',
    ollamaUrl: safeUrl(source.ollamaUrl) || defaults.ollamaUrl,
  };
}

function sanitizeData(raw, { preserveApiKey = false } = {}) {
  if (!isObject(raw)) throw new Error('数据格式错误');
  const defaults = createDefaultData();
  return {
    ...defaults,
    ratings: sanitizeRatings(raw.ratings),
    completedDomains: stringArray(raw.completedDomains, 100, 100),
    quizHistory: sanitizeQuizHistory(raw.quizHistory),
    challengeCode: sanitizeCode(raw.challengeCode),
    masteredQuestions: stringArray(raw.masteredQuestions, 1000, 150),
    studyTime: sanitizeStudyTime(raw.studyTime),
    checkins: sanitizeCheckins(raw.checkins),
    goals: sanitizeGoals(raw.goals),
    aiChats: sanitizeAiChats(raw.aiChats),
    preferences: sanitizePreferences(raw.preferences, preserveApiKey),
  };
}

function readLegacyData() {
  if (!isClient()) return {};
  const legacy = createDefaultData();
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (!key) continue;
    if (key.startsWith(LEGACY_PREFIXES.selfRating)) {
      const value = parseInt(localStorage.getItem(key), 10);
      if (!isNaN(value)) legacy.ratings[key.slice(LEGACY_PREFIXES.selfRating.length)] = value;
    } else if (key.startsWith(LEGACY_PREFIXES.domainCompleted)) {
      if (localStorage.getItem(key) === 'true') legacy.completedDomains.push(key.slice(LEGACY_PREFIXES.domainCompleted.length));
    } else if (key.startsWith(LEGACY_PREFIXES.challengeCode)) {
      legacy.challengeCode[key.slice(LEGACY_PREFIXES.challengeCode.length)] = localStorage.getItem(key) || '';
    } else if (key.startsWith(LEGACY_PREFIXES.mastered)) {
      if (localStorage.getItem(key) === 'true') legacy.masteredQuestions.push(key.slice(LEGACY_PREFIXES.mastered.length));
    }
  }
  try {
    const raw = localStorage.getItem(LEGACY_KEYS.quizHistory);
    if (raw) legacy.quizHistory = JSON.parse(raw);
  } catch {
    legacy.quizHistory = [];
  }
  return legacy;
}

function clearLegacyData() {
  if (!isClient()) return;
  const keys = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && (Object.values(LEGACY_PREFIXES).some(prefix => key.startsWith(prefix)) || key === LEGACY_KEYS.quizHistory)) keys.push(key);
  }
  keys.forEach(key => localStorage.removeItem(key));
}

function save() {
  if (!isClient()) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data.value));
  } catch (error) {
    console.error('保存学习数据失败', error);
  }
}

function load() {
  if (!isClient() || isReady.value) return;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      data.value = sanitizeData(JSON.parse(raw), { preserveApiKey: true });
    } else {
      data.value = sanitizeData(readLegacyData(), { preserveApiKey: true });
      save();
      clearLegacyData();
    }
  } catch (error) {
    console.error('加载学习数据失败', error);
    data.value = createDefaultData();
  }
  isReady.value = true;
}

function installStorageSync() {
  if (!isClient() || storageSyncInstalled) return;
  storageSyncInstalled = true;
  window.addEventListener('storage', event => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      data.value = sanitizeData(JSON.parse(event.newValue), { preserveApiKey: true });
    } catch {
      return;
    }
  });
}

export function useLearningData() {
  function setRating(domainId, level) {
    data.value.ratings[domainId] = level;
    save();
  }

  function getRating(domainId) {
    return data.value.ratings[domainId] || 0;
  }

  function setDomainCompleted(domainId, completed) {
    const set = new Set(data.value.completedDomains);
    if (completed) set.add(domainId);
    else set.delete(domainId);
    data.value.completedDomains = Array.from(set);
    save();
  }

  function isDomainCompleted(domainId) {
    return data.value.completedDomains.includes(domainId);
  }

  function addQuizRecord(record) {
    data.value.quizHistory.unshift(record);
    data.value.quizHistory = sanitizeQuizHistory(data.value.quizHistory);
    save();
  }

  function getQuizHistory() {
    return data.value.quizHistory;
  }

  function setChallengeCode(challengeId, code) {
    data.value.challengeCode[challengeId] = code;
    save();
  }

  function getChallengeCode(challengeId) {
    return data.value.challengeCode[challengeId] || '';
  }

  function setQuestionMastered(questionId, mastered) {
    const set = new Set(data.value.masteredQuestions);
    if (mastered) set.add(questionId);
    else set.delete(questionId);
    data.value.masteredQuestions = Array.from(set);
    save();
  }

  function isQuestionMastered(questionId) {
    return data.value.masteredQuestions.includes(questionId);
  }

  function recordStudyMinutes(minutes) {
    const amount = Number(minutes);
    if (!Number.isFinite(amount) || amount <= 0) return;
    const date = localDateKey();
    data.value.studyTime[date] = Math.min(1440, (data.value.studyTime[date] || 0) + amount);
    const checkin = data.value.checkins.find(item => item.date === date);
    if (checkin) checkin.minutes = data.value.studyTime[date];
    else data.value.checkins.unshift({ date, minutes: data.value.studyTime[date] });
    data.value.checkins = data.value.checkins.slice(0, 365);
    save();
  }

  function getStudyTime(date) {
    return data.value.studyTime[date] || 0;
  }

  function addCheckin(checkin) {
    if (!checkin?.date) return;
    const existing = data.value.checkins.find(item => item.date === checkin.date);
    if (existing) existing.minutes = Math.max(0, Number(checkin.minutes) || 0);
    else data.value.checkins.unshift({ date: checkin.date, minutes: Math.max(0, Number(checkin.minutes) || 0) });
    data.value.checkins = data.value.checkins.slice(0, 365);
    save();
  }

  function addAiChat(message) {
    data.value.aiChats.push({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      role: message.role === 'assistant' ? 'assistant' : 'user',
      content: text(message.content, 100000),
      timestamp: new Date().toISOString(),
      chunks: sanitizeChunks(message.chunks),
    });
    data.value.aiChats = data.value.aiChats.slice(-200);
    save();
  }

  function clearAiChats() {
    data.value.aiChats = [];
    save();
  }

  function exportData() {
    return {
      ...data.value,
      preferences: { ...data.value.preferences, aiApiKey: '' },
      exportedAt: new Date().toISOString(),
    };
  }

  function importData(raw) {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    data.value = sanitizeData(parsed);
    save();
  }

  function exportRatings() {
    return { version: 1, ratings: { ...data.value.ratings }, exportedAt: new Date().toISOString() };
  }

  function importRatings(raw) {
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!isObject(parsed) || !isObject(parsed.ratings)) throw new Error('评估数据格式错误');
    data.value.ratings = sanitizeRatings(parsed.ratings);
    save();
  }

  function resetRatings() {
    data.value.ratings = {};
    save();
  }

  function resetCompletedDomains() {
    data.value.completedDomains = [];
    save();
  }

  function resetData() {
    data.value = createDefaultData();
    save();
  }

  const completedCount = computed(() => data.value.completedDomains.length);
  const ratedCount = computed(() => Object.values(data.value.ratings).filter(value => value > 0).length);
  const averageRating = computed(() => {
    const values = Object.values(data.value.ratings).filter(value => value > 0);
    if (!values.length) return 0;
    return (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1);
  });

  onMounted(() => {
    load();
    installStorageSync();
  });

  return {
    data,
    isReady,
    completedCount,
    ratedCount,
    averageRating,
    load,
    save,
    setRating,
    getRating,
    setDomainCompleted,
    isDomainCompleted,
    addQuizRecord,
    getQuizHistory,
    setChallengeCode,
    getChallengeCode,
    setQuestionMastered,
    isQuestionMastered,
    recordStudyMinutes,
    getStudyTime,
    addCheckin,
    addAiChat,
    clearAiChats,
    exportData,
    importData,
    exportRatings,
    importRatings,
    resetRatings,
    resetCompletedDomains,
    resetData,
  };
}

export default useLearningData;
