# -*- coding: utf-8 -*-
"""校验 interview-bank/flashcards/ 中所有速记卡链接的 QID 锚点在 by-domain 主库中真实存在。"""
import io
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FLASHCARDS = ROOT / "interview-bank" / "flashcards"
BY_DOMAIN = ROOT / "interview-bank" / "by-domain"

LINK_RE = re.compile(r"\]\(\.\./by-domain/([\w.-]+)#([\w-]+)\)")


def main() -> int:
    anchor_cache = {}
    errors = []
    total = 0
    for md in sorted(FLASHCARDS.glob("*.md")):
        if md.name == "README.md":
            continue
        text = io.open(md, encoding="utf-8").read()
        for fname, qid in LINK_RE.findall(text):
            total += 1
            target = BY_DOMAIN / fname
            if not target.exists():
                errors.append(f"{md.name}: 目标文件不存在 {fname} (#{qid})")
                continue
            if fname not in anchor_cache:
                src = io.open(target, encoding="utf-8").read()
                anchor_cache[fname] = set(re.findall(r'<a id="([\w-]+)"></a>', src))
            if qid not in anchor_cache[fname]:
                errors.append(f"{md.name}: 锚点不存在 {fname}#{qid}")
    print(f"共校验 {total} 个链接")
    if errors:
        print(f"发现 {len(errors)} 个问题：")
        for e in errors:
            print("  -", e)
        return 1
    print("全部链接的 QID 锚点均存在，校验通过。")
    return 0


if __name__ == "__main__":
    sys.exit(main())
