#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const { parse, compileScript, compileTemplate } = require(path.join(path.resolve(__dirname, '..'), 'website', 'node_modules', '@vue', 'compiler-sfc'));

const ROOT = path.resolve(__dirname, '..');
const directories = [
  path.join(ROOT, 'website', '.vitepress', 'theme', 'components'),
  path.join(ROOT, 'website', '.vitepress', 'theme'),
];
const files = new Set();
for (const directory of directories) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isFile() && entry.name.endsWith('.vue')) files.add(path.join(directory, entry.name));
  }
}

let failed = 0;
for (const file of [...files].sort()) {
  const relative = path.relative(ROOT, file);
  try {
    const source = fs.readFileSync(file, 'utf8');
    const { descriptor, errors } = parse(source, { filename: relative });
    if (errors.length) throw new Error(errors.map(error => error.message).join('; '));
    if (descriptor.scriptSetup || descriptor.script) compileScript(descriptor, { id: relative });
    if (descriptor.template) {
      const result = compileTemplate({ source: descriptor.template.content, filename: relative, id: relative });
      if (result.errors.length) throw new Error(result.errors.map(error => error.message).join('; '));
    }
    console.log(`✅ ${relative}`);
  } catch (error) {
    failed++;
    console.error(`❌ ${relative}: ${error.message}`);
  }
}

console.log(`共检查 ${files.size} 个 Vue 组件，失败 ${failed} 个`);
if (failed) process.exitCode = 1;
