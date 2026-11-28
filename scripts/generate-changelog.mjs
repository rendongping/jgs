import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const WEBSITE_DIR = path.resolve(import.meta.dirname, '../website');
const OUTPUT_FILE = path.join(WEBSITE_DIR, 'changelog.md');

function getGitLog() {
  const format = [
    '%H',      // commit hash
    '%ad',     // author date (respecting --date)
    '%s',      // subject
    '%b',      // body
  ].join('###GIT_LOG_SEP###');

  const stdout = execSync(
    `git log --date=format:"%Y-%m-%d %H:%M" --pretty=format:"${format}###GIT_LOG_ITEM###"`,
    { encoding: 'utf-8', cwd: path.resolve(import.meta.dirname, '..') }
  );

  return stdout
    .split('###GIT_LOG_ITEM###')
    .map((raw) => raw.trim())
    .filter(Boolean)
    .map((raw) => {
      const [hash, date, subject, ...bodyParts] = raw.split('###GIT_LOG_SEP###');
      return {
        hash: hash.trim(),
        date: date.trim(),
        subject: subject.trim(),
        body: bodyParts.join('###GIT_LOG_SEP###').trim(),
      };
    });
}

function groupByMonth(commits) {
  const groups = new Map();
  for (const commit of commits) {
    const month = commit.date.slice(0, 7); // YYYY-MM
    if (!groups.has(month)) groups.set(month, []);
    groups.get(month).push(commit);
  }
  return groups;
}

function escapeMarkdown(text) {
  return text
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\r\n/g, '\n')
    .trim();
}

function renderCommit(commit) {
  const lines = [];
  lines.push(`- **${escapeMarkdown(commit.subject)}**`);
  lines.push(`  <br><span style="opacity: 0.65; font-size: 0.85em;">${commit.date} · \`${commit.hash.slice(0, 7)}\`</span>`);
  if (commit.body) {
    const body = escapeMarkdown(commit.body)
      .split('\n')
      .filter((line) => line.trim())
      .map((line) => `  > ${line}`)
      .join('\n');
    if (body) lines.push(body);
  }
  return lines.join('\n');
}

function renderChangelog(commits) {
  const groups = groupByMonth(commits);
  const months = Array.from(groups.keys()).sort((a, b) => b.localeCompare(a));

  const lines = [
    '# 变更日志',
    '',
    '> 本页面不会出现在站点导航中，需手动输入 `/changelog` 访问。',
    '> 内容由 `scripts/generate-changelog.mjs` 根据 Git 提交历史生成，可重新运行脚本更新。',
    '',
    `当前共 **${commits.length}** 条提交记录。`,
    '',
  ];

  for (const month of months) {
    const [year, mon] = month.split('-');
    lines.push(`## ${year} 年 ${parseInt(mon, 10)} 月`);
    lines.push('');
    for (const commit of groups.get(month)) {
      lines.push(renderCommit(commit));
      lines.push('');
    }
  }

  return lines.join('\n') + '\n';
}

function main() {
  const commits = getGitLog();
  const markdown = renderChangelog(commits);
  fs.writeFileSync(OUTPUT_FILE, markdown, 'utf-8');
  console.log(`已生成 ${OUTPUT_FILE}，共 ${commits.length} 条提交记录。`);
}

main();
