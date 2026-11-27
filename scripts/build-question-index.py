# 提取 interview-bank/by-domain/ 全量题目索引 -> scripts/question-index.json
import os, re, json, sys

ROOT = os.path.join(os.path.dirname(__file__), '..', 'interview-bank')
DOMAIN_DIR = os.path.join(ROOT, 'by-domain')

anchor_re = re.compile(r'^<a id="(FB-([0-9]{2})-([A-Z]{2})-([BAPR])-([0-9]{3}))"></a>\s*$')
title_re = re.compile(r'^###\s+(FB-[0-9]{2}-[A-Z]{2}-[BAPR]-[0-9]{3})[：:](.*)$')
type_re = re.compile(r'^\*\*题型\*\*[：:]\s*(.+?)\s*$')
diff_re = re.compile(r'^\*\*难度\*\*[：:]\s*(.+?)\s*$')

questions = []
for fname in sorted(os.listdir(DOMAIN_DIR)):
    if not fname.endswith('.md'):
        continue
    path = os.path.join(DOMAIN_DIR, fname)
    with open(path, encoding='utf-8') as f:
        lines = f.read().splitlines()
    i = 0
    while i < len(lines):
        m = anchor_re.match(lines[i])
        if m:
            qid = m.group(1)
            title = ''
            qtype = ''
            diff = ''
            j = i + 1
            while j < len(lines) and j < i + 12:
                tm = title_re.match(lines[j])
                if tm:
                    title = tm.group(2).strip()
                ym = type_re.match(lines[j])
                if ym and not qtype:
                    qtype = ym.group(1).strip()
                dm = diff_re.match(lines[j])
                if dm and not diff:
                    diff = dm.group(1).strip()
                j += 1
            questions.append({
                'qid': qid,
                'file': fname,
                'domain': m.group(2),
                'type': m.group(3),
                'level': m.group(4),
                'title': title,
                'qtype': qtype,
                'diff': diff,
            })
        i += 1

out = os.path.join(os.path.dirname(__file__), 'question-index.json')
with open(out, 'w', encoding='utf-8') as f:
    json.dump(questions, f, ensure_ascii=False, indent=1)
print(f'total: {len(questions)}')

# 按域+难度统计
from collections import Counter
c = Counter((q['domain'], q['level']) for q in questions)
for dom in sorted(set(q['domain'] for q in questions)):
    row = {lv: c.get((dom, lv), 0) for lv in 'BAPR'}
    print(dom, row)
# 校验标题缺失
missing = [q['qid'] for q in questions if not q['title']]
print('missing title:', len(missing), missing[:5])
