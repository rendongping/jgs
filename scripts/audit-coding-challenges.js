#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const componentPath = path.join(ROOT, 'website', '.vitepress', 'theme', 'components', 'CodingChallenge.vue');
const workerPath = path.join(ROOT, 'website', 'public', 'js', 'code-worker.js');

async function main() {
  const source = fs.readFileSync(componentPath, 'utf8').replace(/\r\n?/g, '\n');
  const workerSource = fs.readFileSync(workerPath, 'utf8');
  const pattern = /id: '([^']+)'[\s\S]*?solution: `([\s\S]*?)`,\n    explanation:[\s\S]*?testScript: `([\s\S]*?)`/g;
  const challenges = [...source.matchAll(pattern)].map(match => ({ id: match[1], solution: match[2], testScript: match[3] }));
  if (!challenges.length) throw new Error('未解析到编程题');

  let failed = 0;
  for (const challenge of challenges) {
    let result;
    const context = {
      console,
      Promise,
      setTimeout,
      clearTimeout,
      self: {
        postMessage(message) {
          result = message;
        },
      },
    };
    context.window = context;
    vm.createContext(context);
    vm.runInContext(workerSource, context, { filename: 'code-worker.js' });
    const userCode = vm.runInContext('`' + challenge.solution + '`', context);
    const testScript = vm.runInContext('`' + challenge.testScript + '`', context);


    await context.self.onmessage({ data: { userCode, testScript } });
    const failures = (result?.results || []).filter(item => !item.pass);
    if (!result?.pass || failures.length) {
      failed++;
      console.error(`❌ ${challenge.id}`);
      for (const failure of failures) console.error(`   ${failure.name}: ${failure.error}`);
    } else {
      console.log(`✅ ${challenge.id}（${result.results.length} 项）`);
    }
  }

  console.log(`\n共执行 ${challenges.length} 道参考答案，失败 ${failed} 道`);
  if (failed) process.exitCode = 1;
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
