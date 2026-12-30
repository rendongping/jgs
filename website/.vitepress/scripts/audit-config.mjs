import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import { loadConfigFromFile } from 'vite';

const configPath = fileURLToPath(new URL('../config.ts', import.meta.url));
const loaded = await loadConfigFromFile({ command: 'build', mode: 'production' }, configPath);
assert.ok(loaded, '无法加载 VitePress 配置');
const { config } = loaded;

const page = { filePath: 'foundation/html-css.md', frontmatter: {} };
config.transformPageData(page);
assert.equal(page.frontmatter.sourcePath, 'level-01-foundation/F06-html-css/01-学习文档.md');
const pattern = config.themeConfig.editLink.pattern;
const revivedPattern = new Function(`return (${pattern.toString()})`)();
assert.equal(
  revivedPattern(page),
  'https://github.com/rendongping/jgs/edit/master/level-01-foundation/F06-html-css/01-学习文档.md'
);
const staticPage = { filePath: 'guide/getting-started.md', frontmatter: {} };
config.transformPageData(staticPage);
assert.equal(
  revivedPattern(staticPage),
  'https://github.com/rendongping/jgs/edit/master/website/guide/getting-started.md'
);

const md = new MarkdownIt({ html: true });
const render = config.themeConfig.search.options._render;
const interviewHtml = await render('', { relativePath: 'interview-bank/by-domain/06-html-css.md' }, md);
assert.match(interviewHtml, /FB-06-CO-B-001/);
assert.doesNotMatch(interviewHtml, /参考答案/);
const foundationInterviewHtml = await render('', { relativePath: 'foundation/html-css-interview.md' }, md);
assert.match(foundationInterviewHtml, /HTML\/CSS/);
assert.doesNotMatch(foundationInterviewHtml, /参考答案/);
const documentHtml = await render('# 普通文档', { relativePath: 'foundation/html-css.md' }, md);
assert.match(documentHtml, /<h1>普通文档<\/h1>/);

console.log('✅ 配置加载、编辑链接序列化与搜索精简检查通过');
