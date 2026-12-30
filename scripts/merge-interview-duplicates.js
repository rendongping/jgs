#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const BANK = path.join(ROOT, 'interview-bank');
const GROUPS = [
  { remove: 'FB-01-CD-A-007', keep: 'FB-01-CD-A-003' },
  { remove: 'FB-02-CO-P-008', keep: 'FB-02-CO-P-015' },
];

function markdownFiles(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...markdownFiles(full));
    else if (entry.name.endsWith('.md')) files.push(full);
  }
  return files;
}

function removeQuestionBlock(text, id) {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const heading = lines.findIndex(line => line.startsWith(`### ${id}：`) || line.startsWith(`### ${id}:`));
  if (heading === -1) return { text, removed: false };
  let start = heading;
  if (start > 0 && lines[start - 1].trim() === `<a id="${id}"></a>`) start--;
  let end = lines.length;
  for (let i = heading + 1; i < lines.length; i++) {
    if (/^### FB-/.test(lines[i]) || /^## /.test(lines[i])) {
      end = i;
      break;
    }
  }
  if (end < lines.length && lines[end].startsWith('<a id=')) {
    // Keep the next question's anchor with its heading.
  }
  while (end > start && lines[end - 1].trim() === '') end--;
  if (end > start && lines[end - 1].trim() === '---') end--;
  lines.splice(start, end - start);
  return { text: lines.join('\n'), removed: true };
}

let removedBlocks = 0;
for (const file of markdownFiles(BANK)) {
  if (file.includes(`${path.sep}data${path.sep}`)) continue;
  let text = fs.readFileSync(file, 'utf8');
  let changed = false;
  for (const { remove, keep } of GROUPS) {
    const result = removeQuestionBlock(text, remove);
    if (result.removed) {
      removedBlocks++;
      changed = true;
    }
    text = result.text;
    if (text.includes(remove)) {
      text = text.replaceAll(remove, keep);
      changed = true;
    }
  }
  if (changed) {
    text = text.replace(/(?:^---\s*\n){2,}/gm, '---\n');
    fs.writeFileSync(file, text, 'utf8');
  }
}

for (const { remove } of GROUPS) {
  const patch = path.join(BANK, 'data', 'patches', `${remove}.md`);
  if (fs.existsSync(patch)) fs.rmSync(patch);
}
console.log(`已合并 ${GROUPS.length} 组语义重复题，删除 ${removedBlocks} 个重复正文块`);
