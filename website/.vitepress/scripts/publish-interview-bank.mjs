import fs from 'fs';
import path from 'path';

const PUBLISHED_DIRECTORIES = ['by-domain', 'by-type', 'by-level', 'by-company', 'by-round', 'mock-papers', 'flashcards'];

function copyDirectory(sourceDir, targetDir, rootDir, websiteDir, postProcess, sourceMap) {
  fs.mkdirSync(targetDir, { recursive: true });
  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const source = path.join(sourceDir, entry.name);
    const target = path.join(targetDir, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(source, target, rootDir, websiteDir, postProcess, sourceMap);
    } else if (entry.name.endsWith('.md') || entry.name.endsWith('.json')) {
      fs.copyFileSync(source, target);
      if (entry.name.endsWith('.md')) {
        const sourceRelative = path.relative(rootDir, source).split(path.sep).join('/');
        postProcess(target, sourceRelative);
        sourceMap[path.relative(websiteDir, target).split(path.sep).join('/')] = sourceRelative;
      }
    }
  }
}

export function publishInterviewBank({ rootDir, websiteDir, postProcess, sourceMap }) {
  const sourceRoot = path.join(rootDir, 'interview-bank');
  const targetRoot = path.join(websiteDir, 'interview-bank');
  if (!fs.existsSync(sourceRoot)) {
    console.warn('⚠️  面试题库源目录不存在：interview-bank');
    return;
  }

  fs.mkdirSync(targetRoot, { recursive: true });
  for (const directory of ['data/patches', 'data/batches', ...PUBLISHED_DIRECTORIES]) {
    fs.rmSync(path.join(targetRoot, directory), { recursive: true, force: true });
  }

  for (const file of ['README.md', 'SCHEMA.md', 'index.json']) {
    const source = path.join(sourceRoot, file);
    if (!fs.existsSync(source)) continue;
    const target = path.join(targetRoot, file);
    fs.copyFileSync(source, target);
    sourceMap[`interview-bank/${file}`] = `interview-bank/${file}`;
  }

  for (const directory of PUBLISHED_DIRECTORIES) {
    copyDirectory(path.join(sourceRoot, directory), path.join(targetRoot, directory), rootDir, websiteDir, postProcess, sourceMap);
  }

  const targetDataDir = path.join(targetRoot, 'data');
  fs.mkdirSync(targetDataDir, { recursive: true });
  for (const file of ['domains.json', 'tags.json', 'questions.json']) {
    const source = path.join(sourceRoot, 'data', file);
    if (fs.existsSync(source)) fs.copyFileSync(source, path.join(targetDataDir, file));
  }
  console.log('✅ 已同步 interview-bank/ 正式发布内容');
}
