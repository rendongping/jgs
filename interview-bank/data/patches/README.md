# patches/ — 题目改写补丁

存放对 by-domain 主库中**已有题目**的局部改写补丁，由 `scripts/ib-apply-patches.js` 应用。

## 文件格式

文件名：`{QID}.md`（如 `FB-01-CO-B-017.md`），内容：

```markdown
---
id: FB-01-CO-B-017
---
## 参考答案
<新文本>（可选段落）
## 常见错误
<新文本>（可选段落）
```

- 仅支持 `## 参考答案` 与 `## 常见错误` 两个段落，均为可选，至少出现一个。
- 应用时只替换题目块中对应字段（`**参考答案**：` / `**常见错误**：` 到下一个 `**xxx**：` 字段之间）的内容，其余字段原样保留；题目缺少该字段时按规范顺序插入。
- 找不到 ID、补丁含未知段落、或替换后题目块必备字段缺失时，该补丁被拒绝并报告（原子：同一补丁任一失败则全部不应用）。

## 用法

```bash
node scripts/ib-apply-patches.js --dry-run   # 先演练
node scripts/ib-apply-patches.js             # 应用全部补丁
node scripts/ib-apply-patches.js FB-01-CO-B-017  # 应用指定补丁
```
