import { ref } from 'vue';

let manifestCache = null;
let manifestPromise = null;
const groupCache = new Map();
const groupPromises = new Map();
const STOP_WORDS = new Set(['什么', '怎么', '如何', '哪些', '一下', '请问', '介绍', '讲解', '知道', '哪个', '是否', '帮我', '我想', '我要', '相关']);
const QUESTION_PHRASES = ['什么是', '是什么', '如何理解', '解释一下', '请解释', '介绍一下', '请介绍', '请问', '如何', '怎么', '怎样', '为何', '为啥', '帮我', '我想', '我要', '谈谈', '讲讲', '说说'];

function normalizeQuestion(question) {
  return QUESTION_PHRASES.reduce((text, phrase) => text.replaceAll(phrase, ''), String(question || '').toLowerCase()).trim();
}

async function fetchJson(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`知识索引加载失败：${response.status}`);
  return response.json();
}

async function loadManifest() {
  if (manifestCache) return manifestCache;
  if (manifestPromise) return manifestPromise;
  manifestPromise = fetchJson('/knowledge-index/manifest.json')
    .then(data => {
      manifestCache = data;
      return data;
    })
    .catch(error => {
      manifestPromise = null;
      throw error;
    });
  return manifestPromise;
}

function tokenize(text) {
  const normalized = String(text || '').toLowerCase();
  const terms = new Set(normalized.match(/[a-z0-9]+/g) || []);
  for (const run of normalized.match(/[\u4e00-\u9fa5]+/g) || []) {
    if (run.length <= 4) terms.add(run);
    for (let i = 0; i < run.length - 1; i++) terms.add(run.slice(i, i + 2));
  }
  return [...terms].filter(term => term && !STOP_WORDS.has(term));
}

function prepareChunk(chunk) {
  return {
    ...chunk,
    titleTokens: tokenize(`${chunk.title} ${chunk.heading}`),
    textTokens: tokenize(chunk.text),
  };
}

async function loadGroup(group) {
  if (groupCache.has(group.id)) return groupCache.get(group.id);
  if (groupPromises.has(group.id)) return groupPromises.get(group.id);
  const promise = fetchJson(`/${group.file}`)
    .then(data => {
      const chunks = data.chunks.map(prepareChunk);
      groupCache.set(group.id, chunks);
      return chunks;
    })
    .catch(error => {
      groupPromises.delete(group.id);
      throw error;
    });
  groupPromises.set(group.id, promise);
  return promise;
}

async function loadIndex(question) {
  const manifest = await loadManifest();
  const query = question.toLowerCase();
  const matched = manifest.groups.filter(group => group.keywords.some(keyword => query.includes(keyword.toLowerCase())));
  const groups = matched.length ? matched : manifest.groups;
  const datasets = await Promise.all(groups.map(loadGroup));
  return datasets.flat();
}

function scoreChunk(chunk, terms, query) {
  let score = 0;
  for (const term of terms) {
    score += chunk.titleTokens.filter(token => token.includes(term)).length * 6;
    score += chunk.textTokens.filter(token => token.includes(term)).length;
  }
  const normalizedQuery = query.replace(/[^\u4e00-\u9fa5a-z0-9]+/g, '');
  const normalizedTitle = `${chunk.title}${chunk.heading}`.toLowerCase().replace(/[^\u4e00-\u9fa5a-z0-9]+/g, '');
  if (normalizedQuery.length > 1 && normalizedTitle.includes(normalizedQuery)) score += 20;
  return score;
}

export async function retrieveChunks(question, topK = 5) {
  const index = await loadIndex(question);
  const normalizedQuestion = normalizeQuestion(question);
  const terms = tokenize(normalizedQuestion);
  if (!terms.length) return [];
  return index
    .map(chunk => ({ chunk, score: scoreChunk(chunk, terms, normalizedQuestion) }))
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map(item => item.chunk);
}

export function buildPrompt(question, chunks) {
  const context = chunks
    .map((chunk, index) => `[${index + 1}] ${chunk.title}${chunk.heading ? ' - ' + chunk.heading : ''}\n${chunk.text.slice(0, 500)}`)
    .join('\n\n');
  return `你是前端架构师知识库的 AI 学习助手。请基于以下知识库片段回答用户问题。如果知识库中没有相关信息，请明确说明，不要编造。

知识库片段：
${context}

用户问题：${question}

请用中文回答，尽量简洁、结构化。如果适用，可以引用相关知识点并推荐进一步阅读对应链接。`;
}

export async function askLLM(question, preferences) {
  const provider = preferences?.aiProvider || 'none';
  const apiKey = preferences?.aiApiKey || '';
  const model = preferences?.aiModel || '';
  const ollamaUrl = preferences?.ollamaUrl || 'http://localhost:11434';
  if (provider === 'none' || !apiKey) throw new Error('未配置 AI 服务，请在设置中填写 API Key 或选择离线模式');

  const chunks = await retrieveChunks(question, 5);
  const prompt = buildPrompt(question, chunks);
  if (provider === 'openrouter') {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
        'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : '',
      },
      body: JSON.stringify({
        model: model || 'openai/gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.5,
      }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'OpenRouter 请求失败');
    return { answer: data.choices?.[0]?.message?.content || '', chunks };
  }

  if (provider === 'github') {
    const response = await fetch('https://models.inference.ai.azure.com/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({ model: model || 'gpt-4o-mini', messages: [{ role: 'user', content: prompt }], temperature: 0.5 }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || 'GitHub Models 请求失败');
    return { answer: data.choices?.[0]?.message?.content || '', chunks };
  }

  if (provider === 'ollama') {
    const response = await fetch(`${ollamaUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: model || 'llama3', messages: [{ role: 'user', content: prompt }], stream: false }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Ollama 请求失败');
    return { answer: data.message?.content || '', chunks };
  }
  throw new Error('不支持的 AI 服务提供商');
}

export function useRAG() {
  const loading = ref(false);
  const error = ref('');

  async function ask(question, preferences) {
    loading.value = true;
    error.value = '';
    try {
      return await askLLM(question, preferences);
    } catch (reason) {
      error.value = reason.message || '请求失败';
      throw reason;
    } finally {
      loading.value = false;
    }
  }
  return { loading, error, ask, retrieveChunks };
}

export default useRAG;
