import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../../');
const publicDir = path.resolve(__dirname, '../../public/knowledge-index');
const MAX_CHUNK_LENGTH = 800;

const groups = [
  {
    id: 'foundation',
    dirs: ['level-01-foundation'],
    keywords: ['javascript', 'typescript', '闭包', '原型', '事件循环', '浏览器', '网络', '安全', 'html', 'css', '算法', '数据结构', '设计模式', 'this', 'promise', '响应式'],
  },
  {
    id: 'engineering',
    dirs: ['level-02-engineering'],
    keywords: ['构建', 'monorepo', 'ci', 'cd', '测试', '组件库', 'react', 'vue', '跨端', 'ai', 'node', 'bff', 'git', '开发者体验', '部署', 'sre', '供应链', '包管理'],
  },
  {
    id: 'architecture',
    dirs: ['level-03-architecture'],
    keywords: ['架构', '微前端', '性能', '质量', '状态', '可观测', '安全架构', '实时', '协同', '国际化', '可视化', 'serverless', 'edge', '数据工程'],
  },
  {
    id: 'leadership',
    dirs: ['level-04-leadership'],
    keywords: ['业务', '团队', '领导', '战略', '沟通', '项目', '招聘', '品牌', '治理', '管理'],
  },
  {
    id: 'resources',
    dirs: ['docs', 'templates'],
    keywords: ['案例', '选型', 'adr', '工作流', '学习路线', '自评', '项目实战', '模板', '术语', '资源'],
  },
];

function walk(directory) {
  const files = [];
  if (!fs.existsSync(directory)) return files;
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...walk(fullPath));
    else if (entry.name.endsWith('.md')) files.push(fullPath);
  }
  return files;
}

function headingSlug(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '');
}

function normalizeUrl(filePath) {
  const relative = path.relative(rootDir, filePath).replace(/\\/g, '/');
  const contentMapping = {
    'docs/learning-path/01-knowledge-dependency-map.md': '/guide/knowledge-map',
    'docs/learning-path/02-capability-self-assessment.md': '/guide/self-assessment',
    'docs/learning-path/03-learning-routes.md': '/guide/learning-routes',
    'docs/glossary.md': '/resources/glossary',
    'docs/tech-radar.md': '/resources/tech-radar',
    'docs/resources.md': '/resources/resources',
    'docs/project-handbook.md': '/resources/project-handbook',
    'docs/architect-workflow.md': '/resources/architect-workflow',
    'docs/CONTRIBUTING.md': '/resources/contributing',
    'docs/STYLE-GUIDE.md': '/resources/style-guide',
    'templates/ADR-TEMPLATE.md': '/templates/adr',
    'templates/TECH-SELECTION-SCORECARD.md': '/templates/tech-selection',
    'templates/CODE-REVIEW-CHECKLIST.md': '/templates/code-review',
    'templates/PERFORMANCE-OPTIMIZATION-SOP.md': '/templates/performance-sop',
    'templates/TECH-DEBT-REGISTER.md': '/templates/tech-debt',
  };
  if (contentMapping[relative]) return contentMapping[relative];
  if (relative.startsWith('docs/case-studies/')) return `/cases/${path.basename(relative, '.md').replace(/^\d+-/, '')}`;
  if (relative.startsWith('templates/examples/')) return `/templates/examples/${path.basename(relative, '.md')}`;
  if (relative.startsWith('level-')) {
    const parts = relative.split('/');
    if (parts.length >= 3) {
      const domain = parts[1].replace(/^F\d+-|^E\d+-|^A\d+-|^L\d+-/, '');
      const groupMap = {
        'level-01-foundation': 'foundation',
        'level-02-engineering': 'engineering',
        'level-03-architecture': 'architecture',
        'level-04-leadership': 'leadership',
      };
      const group = groupMap[parts[0]];
      if (parts[2].startsWith('01-')) return `/${group}/${domain}`;
      if (parts[2].startsWith('02-')) return `/${group}/${domain}-exercises`;
      if (parts[2].startsWith('03-')) return `/${group}/${domain}-interview`;
    }
  }
  return '';
}

function extractChunks(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8').replace(/\r\n?/g, '\n');
  const lines = content.split('\n');
  const chunks = [];
  let current = null;

  function flush() {
    if (current && current.text.trim()) {
      const text = current.text.trim();
      for (let i = 0; i < text.length; i += MAX_CHUNK_LENGTH) {
        chunks.push({ ...current, text: text.slice(i, i + MAX_CHUNK_LENGTH) });
      }
    }
    current = null;
  }

  for (const line of lines) {
    if (line.startsWith('# ')) {
      flush();
      current = {
        title: line.replace(/^#\s*/, '').trim(),
        heading: '',
        text: line + '\n',
        url: normalizeUrl(filePath),
      };
    } else if (line.startsWith('## ') || line.startsWith('### ')) {
      flush();
      const heading = line.replace(/^#+\s*/, '').trim();
      current = {
        title: current ? current.title : '',
        heading,
        text: line + '\n',
        url: `${normalizeUrl(filePath)}#${headingSlug(heading)}`,
      };
    } else if (current) {
      current.text += line + '\n';
    }
  }
  flush();
  return chunks;
}

export function buildIndex() {
  fs.mkdirSync(publicDir, { recursive: true });
  for (const file of fs.readdirSync(publicDir)) {
    if (file.endsWith('.json')) fs.rmSync(path.join(publicDir, file));
  }
  const manifest = [];
  for (const group of groups) {
    const chunks = [];
    for (const directory of group.dirs) {
      for (const file of walk(path.join(rootDir, directory))) chunks.push(...extractChunks(file));
    }
    const output = {
      version: 1,
      totalChunks: chunks.length,
      chunks: chunks.map((chunk, index) => ({
        id: index,
        title: chunk.title,
        heading: chunk.heading,
        text: chunk.text.slice(0, 1200),
        url: chunk.url,
      })).filter(chunk => chunk.text.length > 30),
    };
    const fileName = `${group.id}.json`;
    fs.writeFileSync(path.join(publicDir, fileName), JSON.stringify(output, null, 2));
    manifest.push({
      id: group.id,
      file: `knowledge-index/${fileName}`,
      totalChunks: output.chunks.length,
      keywords: group.keywords,
    });
  }
  fs.writeFileSync(path.join(publicDir, 'manifest.json'), JSON.stringify({ version: 1, generatedAt: new Date().toISOString(), groups: manifest }, null, 2));
  const legacyPath = path.resolve(publicDir, '../knowledge-index.json');
  if (fs.existsSync(legacyPath)) fs.rmSync(legacyPath);
  console.log(`✅ 已生成分领域知识库索引：${manifest.reduce((sum, group) => sum + group.totalChunks, 0)} 个片段`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) buildIndex();
