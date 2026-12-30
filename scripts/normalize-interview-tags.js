#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const filePath = path.resolve(__dirname, '..', 'interview-bank', 'data', 'tags.json');
const CHECK_ONLY = process.argv.includes('--check');
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
const groups = new Map();

for (const tag of data.tags) {
  const key = tag.name.trim().toLowerCase();
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push({
    ...tag,
    id: tag.id.trim(),
    name: tag.name.trim(),
    domainIds: [...new Set(tag.domainIds)].sort(),
  });
}

function score(tag) {
  let value = tag.id.length;
  if (/-\d+$/.test(tag.id)) value += 100;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(tag.id)) value += 50;
  return value;
}

const usedIds = new Set();
const tags = [...groups.values()].map(group => {
  const sorted = group.sort((a, b) => score(a) - score(b) || a.id.localeCompare(b.id));
  const canonical = {
    ...sorted[0],
    domainIds: [...new Set(group.flatMap(tag => tag.domainIds))].sort(),
  };
  const base = canonical.id;
  let suffix = 2;
  while (usedIds.has(canonical.id)) canonical.id = `${base}-${suffix++}`;
  usedIds.add(canonical.id);
  return canonical;
}).sort((a, b) => a.id.localeCompare(b.id));

const output = { ...data, tags };
console.log(`标签数量：${data.tags.length} → ${tags.length}，合并 ${data.tags.length - tags.length} 项`);
if (CHECK_ONLY) {
  if (JSON.stringify(output) === JSON.stringify(data)) console.log('标签注册表已规范化');
  else process.exitCode = 1;
} else {
  fs.writeFileSync(filePath, JSON.stringify(output, null, 2) + '\n', 'utf8');
}
