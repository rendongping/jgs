# 基于 scripts/question-index.json 选题，生成 6 份模拟试卷到 interview-bank/mock-papers/
# 规则：
# - 6 份试卷之间 QID 全局不重复（重叠率 0%）
# - 同一试卷内标题相似度高（主题重复）的题不选
# - 每份试卷含头部说明、分部组织、🔑 门槛题、评分建议
import os, re, json, random, shutil

ROOT = os.path.join(os.path.dirname(__file__), '..')
IB = os.path.join(ROOT, 'interview-bank')
OUT = os.path.join(IB, 'mock-papers')
WEB_OUT = os.path.join(ROOT, 'website', 'interview-bank', 'mock-papers')

with open(os.path.join(os.path.dirname(__file__), 'question-index.json'), encoding='utf-8') as f:
    INDEX = json.load(f)

BY_ID = {q['qid']: q for q in INDEX}
DOMAIN_NAME = {q['domain']: None for q in INDEX}

def norm_title(t):
    t = re.sub(r'[（(].*?[）)]', lambda m: m.group(0), t)  # 保留括号内主题
    t = re.sub(r'[^0-9A-Za-z一-鿿]', '', t)
    return t

def bigrams(s):
    return set(s[i:i+2] for i in range(len(s)-1)) or {s}

GENERIC_TOKENS = {'js', 'ts', 'css', 'html', 'http', 'https', 'dom', 'api', 'web', 'ui',
                  'react', 'vue', 'node', 'cdn', 'ssr', 'es6', 'h5', 'app', 'seo', 'spa'}
token_re = re.compile(r'[A-Za-z][A-Za-z0-9.+#-]{2,}')

def salient_tokens(t):
    return {tok.lower() for tok in token_re.findall(t)} - GENERIC_TOKENS

def similar(a, b):
    A, B = bigrams(a), bigrams(b)
    return len(A & B) / len(A | B) if A | B else 0

used_global = set()

def pick(domain, levels, types, count, paper_titles, paper_tokens, seed, avoid=None):
    pool = [q for q in INDEX
            if q['domain'] == domain and q['level'] in levels and q['type'] in types
            and q['qid'] not in used_global]
    if avoid:
        pool = [q for q in pool if not re.search(avoid, q['title'])]
    rng = random.Random(seed)
    rng.shuffle(pool)
    picked = []
    for q in pool:
        nt = norm_title(q['title'])
        ntok = salient_tokens(q['title'])
        if any(similar(nt, t) > 0.45 for t in paper_titles):
            continue
        if ntok & paper_tokens:
            continue
        picked.append(q)
        paper_titles.append(nt)
        paper_tokens |= ntok
        if len(picked) == count:
            break
    if len(picked) < count:
        raise SystemExit(f'选题不足: domain={domain} levels={levels} types={types} 需{count} 实得{len(picked)}')
    for q in picked:
        used_global.add(q['qid'])
    return picked

def sec(title, domain, levels, types, count, score, gates=0, avoid=None):
    return {'title': title, 'domain': domain, 'levels': levels, 'types': types,
            'count': count, 'score': score, 'gates': gates, 'avoid': avoid}

# ---------------- 试卷规格 ----------------
PAPERS = []

def junior(letter, fw_domain, fw_name, seed):
    return {
        'file': f'junior-frontend-{letter.lower()}-90min.md',
        'title': f'初级前端模拟卷 {letter}（90 分钟 · {fw_name} 方向）',
        'seed': seed,
        'header': {
            '目标岗位': '初级前端工程师（0-2 年经验）',
            '考试时长': '90 分钟，闭卷作答',
            '题量': '20 题，均为面试总库 B 级（基础）题',
            '分值建议': '总分 100 分，各题分值见分部标题',
            '通过标准': '总分 ≥ 70 分，且全部 🔑 门槛题必须答对',
            '选题范围': f'跨领域选题：JavaScript / TypeScript / HTML·CSS / 浏览器 / 网络 / {fw_name} / 编码',
        },
        'pass_line': 70,
        'sections': [
            sec('JavaScript 基础', '01', 'B', ['CO'], 4, 5, gates=1),
            sec('JavaScript 基础', '01', 'B', ['CA'], 2, 5),
            sec('TypeScript 基础', '02', 'B', ['CO'], 2, 4),
            sec('HTML / CSS', '06', 'B', ['CO'], 3, 4, gates=1),
            sec('浏览器原理', '03', 'B', ['CO'], 3, 4, gates=1),
            sec('计算机网络', '04', 'B', ['CO'], 2, 4),
            sec(f'{fw_name} 基础', fw_domain, 'B', ['CO'], 2, 5),
            sec(f'{fw_name} 基础', fw_domain, 'B', ['FS'], 1, 5, gates=1),
            sec('编码题', '01', 'B', ['CD'], 1, 15, gates=1),
        ],
    }

def senior(letter, fw_domain, fw_name, other_fw, seed):
    return {
        'file': f'senior-frontend-{letter.lower()}-120min.md',
        'title': f'高级前端模拟卷 {letter}（120 分钟 · {fw_name} 方向）',
        'seed': seed,
        'header': {
            '目标岗位': '高级前端工程师（3-5 年经验）',
            '考试时长': '120 分钟，闭卷作答',
            '题量': '16 题，以面试总库 A 级（进阶）题为主，含 P 级框架原理题',
            '分值建议': '总分 100 分，各题分值见分部标题',
            '通过标准': '总分 ≥ 70 分，且全部 🔑 门槛题必须答对；系统设计题至少 1 题达到「良」',
            '选题范围': f'框架原理（{fw_name} 为主）/ JS·TS 进阶 / 工程化 / 性能 / 安全 / 场景与算法 / 系统设计',
        },
        'pass_line': 70,
        'sections': [
            sec('框架原理', fw_domain, 'P', ['FS'], 2, 6, gates=1),
            sec('框架原理', fw_domain, 'A', ['CO'], 1, 6),
            sec('JS / TS 进阶', '01', 'A', ['CO'], 1, 5),
            sec('JS / TS 进阶', '01', 'A', ['CA'], 1, 5, gates=1),
            sec('JS / TS 进阶', '02', 'A', ['CO'], 1, 5),
            sec('工程化', '10', 'A', ['CO'], 1, 5),
            sec('工程化', '13', 'A', ['CO'], 1, 5),
            sec('工程化', '23', 'A', ['CO'], 1, 5),
            sec('性能工程', '27', 'A', ['PE'], 2, 6, gates=1),
            sec('Web 安全', '05', 'A', ['SE'], 1, 5),
            sec('场景设计', '01', 'A', ['SC'], 1, 7),
            sec('算法编码', '08', 'A', ['CD'], 1, 8),
            sec('系统设计', '25', 'A', ['SD'], 1, 10, gates=1),
            sec('系统设计', '29', 'A', ['SD'], 1, 10),
        ],
    }

def architect(letter, sd_domains, seed):
    return {
        'file': f'architect-frontend-{letter.lower()}-120min.md',
        'title': f'前端架构师模拟卷 {letter}（120 分钟）',
        'seed': seed,
        'header': {
            '目标岗位': '前端架构师 / 技术负责人（5 年以上经验）',
            '考试时长': '120 分钟，可查阅纸质笔记，禁止搜索',
            '题量': '16 题，以 A 级（进阶）为主，含 R 级（架构）系统设计大题',
            '分值建议': '总分 100 分，各题分值见分部标题',
            '通过标准': '总分 ≥ 75 分，且全部 🔑 门槛题必须答对；2 道系统设计大题均不得评为「差」',
            '选题范围': '系统架构 / 微前端 / 可观测性 / 质量保障 / 技术治理 / R 级系统设计大题 / 技术战略与团队',
        },
        'pass_line': 75,
        'sections': [
            sec('系统架构设计', '25', 'A', ['CO'], 2, 6, gates=1, avoid='微前端'),
            sec('系统架构设计', '25', 'P', ['CO'], 1, 6, avoid='微前端'),
            sec('微前端', '26', 'A', ['CO'], 2, 5),
            sec('可观测性', '30', 'A', ['CO'], 1, 5),
            sec('可观测性', '30', 'A', ['EN'], 1, 5),
            sec('质量保障', '28', 'A', ['CO'], 2, 5, gates=1),
            sec('技术治理', '44', 'A', ['SC'], 2, 5),
            sec('系统设计大题', sd_domains[0], 'R', ['SD'], 1, 15, gates=1),
            sec('系统设计大题', sd_domains[1], 'R', ['SD'], 1, 15),
            sec('技术战略与团队', '39', 'A', ['SC', 'EN'], 1, 4),
            sec('技术战略与团队', '39', 'A', ['CO'], 1, 4),
            sec('技术战略与团队', '38', 'A', ['SC'], 1, 4),
        ],
    }

PAPERS.append(junior('A', '15', 'React', seed=101))
PAPERS.append(junior('B', '16', 'Vue', seed=102))
PAPERS.append(senior('A', '15', 'React', '16', seed=201))
PAPERS.append(senior('B', '16', 'Vue', '15', seed=202))
PAPERS.append(architect('A', ['25', '26'], seed=301))
PAPERS.append(architect('B', ['27', '30'], seed=302))

# ---------------- 生成 ----------------
def render(paper):
    lines = []
    lines.append(f"# {paper['title']}")
    lines.append('')
    for k, v in paper['header'].items():
        lines.append(f'> **{k}**：{v}  ')
    lines.append('> **参考答案**：本卷只列题目，点击题目链接跳转到 `by-domain/` 主库查看参考答案、评分维度与延伸追问。')
    lines.append('')
    paper_titles = []
    paper_tokens = set()
    total_q = sum(s['count'] for s in paper['sections'])
    total_score = sum(s['count'] * s['score'] for s in paper['sections'])
    # 合并相邻同标题 section 为一个部分
    groups = []
    for s in paper['sections']:
        if groups and groups[-1]['title'] == s['title']:
            groups[-1]['subs'].append(s)
        else:
            groups.append({'title': s['title'], 'subs': [s]})
    gates = []
    qno = 0
    seed = paper['seed']
    for gi, g in enumerate(groups, 1):
        gq = sum(s['count'] for s in g['subs'])
        gs = sum(s['count'] * s['score'] for s in g['subs'])
        lines.append(f'## 第{"一二三四五六七八"[gi-1]}部分：{g["title"]}（{gq} 题，共 {gs} 分）')
        lines.append('')
        for si, s in enumerate(g['subs']):
            picked = pick(s['domain'], s['levels'], s['types'], s['count'], paper_titles, paper_tokens, seed * 1000 + gi * 10 + si, avoid=s.get('avoid'))
            for pi, q in enumerate(picked):
                qno += 1
                is_gate = pi < s['gates']
                mark = ' 🔑' if is_gate else ''
                if is_gate:
                    gates.append(q)
                lines.append(f"{qno}. [FB-{q['qid'][3:]} {q['title']}](../by-domain/{q['file']}#{q['qid']})（{s['score']} 分）{mark}")
        lines.append('')
    lines.append('---')
    lines.append('')
    lines.append('## 评分建议')
    lines.append('')
    lines.append(f'- **门槛题（🔑，共 {len(gates)} 道）**：以下题目考察岗位核心能力，**必须答对**，任一答错建议直接不予通过，不论总分：')
    for q in gates:
        lines.append(f"  - [{q['qid']} {q['title']}](../by-domain/{q['file']}#{q['qid']})")
    lines.append(f'- **通过标准**：总分 ≥ {paper["pass_line"]} 分且门槛题全部答对。每题按主库该题的「评分维度」逐项给分，答出 80% 以上要点记满分。')
    lines.append('- **追问建议**：每道题可结合主库「延伸追问」追问 1-2 层，考察理解深度而非背诵。')
    lines.append('- **时间分配建议**：概念/原理题每题 3-5 分钟，编码与场景题每题 10-15 分钟，系统设计大题每题 20-25 分钟。')
    lines.append('')
    return '\n'.join(lines), total_q, total_score

summary = []
os.makedirs(OUT, exist_ok=True)
for paper in PAPERS:
    md, tq, ts = render(paper)
    path = os.path.join(OUT, paper['file'])
    with open(path, 'w', encoding='utf-8', newline='\n') as f:
        f.write(md)
    summary.append((paper['file'], tq, ts))
    print(f"{paper['file']}: {tq} 题, {ts} 分")

# ---------------- mock-papers/README.md ----------------
rows = []
for paper in PAPERS:
    rows.append(paper)
readme = ['# 模拟试卷（Mock Papers）', '',
    '> 从 `by-domain/` 主库按岗位层级、难度与知识面选题组成的全真模拟卷。',
    '> 试卷只列题目与评分建议，参考答案请点击题目链接到主库查看。',
    '> 6 份试卷之间题目零重叠；同层级 A/B 卷难度相当，可用于平行考场或复测。',
    '',
    '| 试卷 | 目标岗位 | 时长 | 题量 | 总分 | 通过标准 |',
    '|------|---------|------|------|------|---------|']
for paper, (fn, tq, ts) in zip(PAPERS, summary):
    lvl = {'junior': '初级前端工程师', 'senior': '高级前端工程师', 'architect': '前端架构师'}[fn.split('-')[0]]
    dur = '90 分钟' if '90min' in fn else '120 分钟'
    readme.append(f'| [{paper["title"]}]({fn}) | {lvl} | {dur} | {tq} | {ts} | ≥{paper["pass_line"]} 分 + 门槛题全对 |')
readme += ['',
    '## 使用建议', '',
    '- **自测**：严格计时、闭卷作答，再对照主库答案按评分维度自评。',
    '- **面试官组卷**：A/B 卷可任选其一，或修改仓库根目录 `scripts/build-mock-papers.py` 的选题规格后重新生成。',
    '- **复测**：首次用 A 卷，间隔一段时间后用 B 卷复测，两份卷题目零重叠。',
    '']
with open(os.path.join(OUT, 'README.md'), 'w', encoding='utf-8', newline='\n') as f:
    f.write('\n'.join(readme))
print('README.md written')

# ---------------- 链接验证 ----------------
anchor_re = re.compile(r'^<a id="(FB-[0-9]{2}-[A-Z]{2}-[BAPR]-[0-9]{3})"></a>', re.M)
anchors = {}
for fname in os.listdir(os.path.join(IB, 'by-domain')):
    if fname.endswith('.md'):
        with open(os.path.join(IB, 'by-domain', fname), encoding='utf-8') as f:
            anchors[fname] = set(anchor_re.findall(f.read()))

link_re = re.compile(r'\]\(\.\./by-domain/([0-9a-z-]+\.md)#(FB-[0-9A-Z-]+)\)')
bad = 0
total_links = 0
for fn, _, _ in summary:
    with open(os.path.join(OUT, fn), encoding='utf-8') as f:
        content = f.read()
    for m in link_re.finditer(content):
        total_links += 1
        f_, qid = m.group(1), m.group(2)
        if f_ not in anchors or qid not in anchors[f_]:
            bad += 1
            print(f'BAD LINK: {fn} -> {f_}#{qid}')
print(f'链接验证: {total_links} 条链接, {bad} 条失效')

# 重叠率
papers_qids = {}
for fn, _, _ in summary:
    with open(os.path.join(OUT, fn), encoding='utf-8') as f:
        papers_qids[fn] = set(link_re.findall(f.read()))
files = list(papers_qids)
maxov = 0.0
for i in range(len(files)):
    for j in range(i+1, len(files)):
        a, b = papers_qids[files[i]], papers_qids[files[j]]
        ov = len(a & b) / min(len(a), len(b))
        maxov = max(maxov, ov)
        if ov > 0:
            print(f'overlap {files[i]} vs {files[j]}: {ov:.0%}')
print(f'最大试卷间重叠率: {maxov:.0%}')

# 同步到 website 镜像
if os.path.isdir(WEB_OUT):
    for f_ in os.listdir(WEB_OUT):
        os.remove(os.path.join(WEB_OUT, f_))
    for f_ in os.listdir(OUT):
        shutil.copy2(os.path.join(OUT, f_), os.path.join(WEB_OUT, f_))
    print('已同步到 website/interview-bank/mock-papers/')
