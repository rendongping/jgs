import { defineConfig } from 'vitepress';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 读取生成的侧边栏配置
const sidebarPath = path.join(__dirname, 'sidebar.json');
const sidebar = fs.existsSync(sidebarPath)
  ? JSON.parse(fs.readFileSync(sidebarPath, 'utf-8'))
  : {};

const sourceMapPath = path.join(__dirname, 'source-map.json');
const sourceMap = fs.existsSync(sourceMapPath)
  ? JSON.parse(fs.readFileSync(sourceMapPath, 'utf-8'))
  : {};

export default defineConfig({
  lang: 'zh-CN',
  title: '前端架构师知识库',
  description: '从初级到架构师的系统化前端学习资料库，覆盖基础、工程化、架构、领导力四大层级。',
  base: '/',
  cleanUrls: true,
  lastUpdated: true,
  ignoreDeadLinks: false,

  head: [
    ['link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }],
    ['link', { rel: 'manifest', href: '/manifest.json' }],
    ['meta', { name: 'theme-color', content: '#3c3c43' }],
    ['meta', { name: 'apple-mobile-web-app-capable', content: 'yes' }],
    ['meta', { name: 'apple-mobile-web-app-status-bar-style', content: 'black' }],
  ],

  transformPageData(pageData) {
    const normalized = pageData.filePath.replace(/\\/g, '/');
    pageData.frontmatter.sourcePath = sourceMap[normalized] || `website/${normalized}`;
  },

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/guide/getting-started' },
      { text: '核心知识图谱', link: '/knowledge-graph/' },
      {
        text: '知识领域',
        items: [
          { text: '基础层', link: '/foundation/javascript' },
          { text: '工程化层', link: '/engineering/build-tools' },
          { text: '架构层', link: '/architecture/system-architecture' },
          { text: '领导力层', link: '/leadership/business' },
        ]
      },
      {
        text: '学习路径',
        items: [
          { text: '学习路线', link: '/guide/learning-routes' },
          { text: '能力自评', link: '/guide/self-assessment' },
        ]
      },
      {
        text: '面试题库',
        items: [
          { text: '前端面试题总库', link: '/interview-bank/' },
          { text: '按岗位层级', link: '/interview-bank/by-level/junior' },
          { text: '按题型', link: '/interview-bank/by-type/01-concept' },
          { text: '按面试知识域', link: '/interview-bank/by-domain/01-javascript' },
        ]
      },
      {
        text: '数据中心',
        items: [
          { text: '学习数据中心', link: '/learning-path/dashboard' },
          { text: '客观题测评', link: '/learning-path/quizzes' },
          { text: '在线编程题', link: '/learning-path/coding-challenges' },
          { text: '面试题抽测', link: '/learning-path/interview-practice' },
          { text: 'AI 学习助手', link: '/learning-path/ai-assistant' },
        ]
      },
      { text: '资源工具', link: '/resources/glossary' },
      { text: '参与贡献', link: '/contribute' },
    ],

    sidebar,

    socialLinks: [
      { icon: 'github', link: 'https://github.com/rendongping/jgs' }
    ],

    footer: {
      message: '基于 MIT 协议发布',
      copyright: 'Copyright © 2026 前端架构师知识库'
    },

    search: {
      provider: 'local',
      options: {
        _render(src, env, md) {
          const source = sourceMap[env.relativePath.replace(/\\/g, '/')];
          const isInterview = source?.endsWith('/03-面试题.md') ||
            source?.startsWith('interview-bank/by-') ||
            source?.startsWith('interview-bank/mock-papers/');
          if (isInterview) {
            const raw = fs.readFileSync(path.resolve(__dirname, '../..', source), 'utf8');
            const headings = [];
            let inFence = false;
            for (const line of raw.split(/\r?\n/)) {
              if (/^\s*(```|~~~)/.test(line)) {
                inFence = !inFence;
              } else if (!inFence && /^#{1,3}\s/.test(line)) {
                headings.push(line);
              }
            }
            return md.render(headings.join('\n'), env);
          }
          return md.render(src, env);
        },
        locales: {
          root: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭'
                }
              }
            }
          }
        }
      }
    },

    outline: {
      label: '页面导航',
      level: [2, 4]
    },

    docFooter: {
      prev: '上一页',
      next: '下一页'
    },

    lastUpdatedText: '更新时间',

    editLink: {
      pattern: ({ filePath, frontmatter }) => {
        const normalized = filePath.replace(/\\/g, '/');
        const source = frontmatter.sourcePath || `website/${normalized}`;
        return `https://github.com/rendongping/jgs/edit/master/${source}`;
      },
      text: '在 GitHub 上编辑此页'
    }
  },

  markdown: {
    lineNumbers: true,
    config: (md) => {
      // 将 Shiki 不支持的代码块语言标识映射到已加载的语言，避免黄色警告
      const langMap: Record<string, string> = {
        details: 'txt',
        dockerignore: 'txt',
        ejs: 'html',
        env: 'ini',
        git: 'txt',
        gitattributes: 'txt',
        gitignore: 'txt',
        wat: 'txt',
        wit: 'txt',
        ets: 'typescript',
      };
      md.core.ruler.after('block', 'map-code-lang', (state) => {
        for (const token of state.tokens) {
          if (token.type === 'fence') {
            const info = token.info.trim();
            if (langMap[info]) {
              token.info = langMap[info];
            }
          }
        }
      });
    }
  },

  vite: {
    server: {
      watch: {
        ignored: ['**/.vitepress/dist/**', '**/.vitepress/cache/**', '**/node_modules/**'],
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/echarts')) {
              return 'echarts';
            }
          }
        }
      },
      chunkSizeWarningLimit: 1000
    },
    ssr: {
      noExternal: ['echarts']
    },
    optimizeDeps: {
      include: ['echarts']
    }
  }
});
