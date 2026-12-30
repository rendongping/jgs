import DefaultTheme from 'vitepress/theme';
import ThemeLayout from './ThemeLayout.vue';
import type { Theme } from 'vitepress';
import { defineAsyncComponent } from 'vue';
import './style.css';

// 导入自定义组件
const KnowledgeGraph = defineAsyncComponent(() => import('./components/KnowledgeGraph.vue'));
const CoreKnowledgeGraph = defineAsyncComponent(() => import('./components/CoreKnowledgeGraph.vue'));
const SelfAssessment = defineAsyncComponent(() => import('./components/SelfAssessment.vue'));
import InterviewCard from './components/InterviewCard.vue';
import ProgressTracker from './components/ProgressTracker.vue';
import LearningPath from './components/LearningPath.vue';
import MarkComplete from './components/MarkComplete.vue';
const QuizPlayer = defineAsyncComponent(() => import('./components/QuizPlayer.vue'));
const CodingChallenge = defineAsyncComponent(() => import('./components/CodingChallenge.vue'));
const LearningDashboard = defineAsyncComponent(() => import('./components/LearningDashboard.vue'));
const AIAssistant = defineAsyncComponent(() => import('./components/AIAssistant.vue'));
const InterviewPractice = defineAsyncComponent(() => import('./components/InterviewPractice.vue'));
import ContentFeedback from './components/ContentFeedback.vue';

export default {
  extends: DefaultTheme,
  Layout: ThemeLayout,
  enhanceApp({ app }) {
    if (typeof window !== 'undefined' && 'serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        if (import.meta.env.PROD) {
          navigator.serviceWorker.register('/sw.js').catch(err => {
            console.warn('Service Worker 注册失败', err);
          });
        } else {
          navigator.serviceWorker.getRegistrations().then(registrations => {
            registrations.forEach(registration => registration.unregister());
          });
          caches.keys().then(keys => {
            keys.filter(key => key.startsWith('jgs-')).forEach(key => caches.delete(key));
          });
        }
      });
    }

    // 注册全局组件
    app.component('KnowledgeGraph', KnowledgeGraph);
    app.component('CoreKnowledgeGraph', CoreKnowledgeGraph);
    app.component('SelfAssessment', SelfAssessment);
    app.component('InterviewCard', InterviewCard);
    app.component('ProgressTracker', ProgressTracker);
    app.component('LearningPath', LearningPath);
    app.component('MarkComplete', MarkComplete);
    app.component('QuizPlayer', QuizPlayer);
    app.component('CodingChallenge', CodingChallenge);
    app.component('LearningDashboard', LearningDashboard);
    app.component('AIAssistant', AIAssistant);
    app.component('InterviewPractice', InterviewPractice);
    app.component('ContentFeedback', ContentFeedback);
  }
} as Theme;
