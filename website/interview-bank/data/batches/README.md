# batches/ — 新题批次

存放待合并进 by-domain 主库的**新题批次**，由 `scripts/ib-merge-batches.js` 合并。

## 文件格式

每个批次一个 `.md` 文件（如 `batch-js-01.md`），内含多道完整题目块（格式同 `SCHEMA.md` 模板），
ID 使用 **900 起的占位序号**（如 `### FB-01-CO-B-901：...`）。

- 合并时按 ID 解析目标域/题型/难度，在该域文件内同题型同难度的最大现有序号基础上顺次重编号
  （901 → max+1 …），块内对占位 ID 的引用一并改写。
- 题目块连同 `<a id>` 锚点追加到对应难度小节末尾，随后自动更新：
  域文件头部计数与各难度小节计数、`index.json`（currentTotal / 各分类 currentCount / domainCounts）、
  `README.md` 题目总数。
- 防护：非占位序号（< 900）、占位 ID 撞库或批次间重复、必备字段缺失、目标域不存在 —— 该题被拒绝并报告，不影响同批其他题。

## 用法

```bash
node scripts/ib-merge-batches.js --dry-run   # 先演练（打印重编号映射和计数变化）
node scripts/ib-merge-batches.js             # 合并全部批次
node scripts/ib-merge-batches.js batch-js-01 # 合并指定批次
```

合并成功后建议把已合并的批次文件移出本目录（或删除），避免重复合并。
