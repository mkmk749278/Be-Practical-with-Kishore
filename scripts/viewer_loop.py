#!/usr/bin/env python3
"""Gemini's viewer loop on a narration: numbered lines out, its edits back in (owner, 22 DEC 2026; PLAYBOOK §13.2).

Gemini listens, edits and listens again (prompts/gemini_skills/viewer-loop/SKILL.md). No Claude viewer agents.

  python3 scripts/viewer_loop.py lines <slug> <vN>             review/lines_vN.txt from vo.txt (run listener_pack.py too)
  python3 scripts/viewer_loop.py apply <slug> <vN> <reply.txt>  applies the edits block to lines_vN.txt, writes
                                                               review/gemini_vN.txt, prints the diff and every risk
apply never touches vo.txt: read the flags, then copy the file over by hand.
"""
import difflib
import re
import sys
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NUM = set("one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen "
          "nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand lakh crore half percent first second third".split())
HEDGE = re.compile(r"\b(reported|he says|he said|he feels|i couldn't find|nobody has said|isn't public|aren't public|expects)\b", re.I)


def read_lines(path):
    return [tuple(x.split(" | ", 1)) for x in path.read_text().splitlines() if " | " in x]


def facts(text):
    words = re.findall(r"[A-Za-z][A-Za-z'-]*|\d[\d,.]*", text)
    nums = Counter(p for w in words for p in w.lower().split("-") if p.rstrip("s") in NUM or p in NUM or p[:1].isdigit())
    names = Counter(re.findall(r"(?<![.?!] )(?<!^)\b(?!I\b)[A-Z][A-Za-z-]+", text, re.M))
    return nums, names


def main():
    if len(sys.argv) < 4 or sys.argv[1] not in ("lines", "apply"):
        sys.exit(__doc__)
    cmd, slug, ver = sys.argv[1:4]
    film = ROOT / "projects" / slug
    src = film / "review" / f"lines_{ver}.txt"
    if cmd == "lines":
        rows = [x.strip() or "---" for x in (film / "vo.txt").read_text().strip().splitlines()]
        src.write_text("".join(f"N{i:03d} | {x}\n" for i, x in enumerate(rows, 1)))
        print(src.relative_to(ROOT), len(rows), "lines")
        return
    rows = read_lines(src)
    reply = Path(sys.argv[4]).read_text().replace("\\", "").replace("\u2019", "'").replace("\u00a0", " ")
    reply = reply.split("=== FINAL NARRATION ===")[0]
    pat = re.compile(r"^\W*(N\d{3})\s*(\+|>\s*N\d{3})?\s*\|\s*(.+?)\s*$", re.M)
    known, out, risks, n = {k for k, _ in rows}, [[k, v] for k, v in rows], [], 0
    last = {}
    for key, op, text in pat.findall(reply):
        op = op.replace(" ", "")
        if key not in known or (op.startswith(">") and op[1:] not in known):
            risks.append(f"unknown line id: {key} {op}")
            continue
        at = next((i for i, r in enumerate(out) if r[0] == key), None)
        if at is None:
            risks.append(f"{key}: edited after it was deleted")
            continue
        n += 1
        if op == "+":
            at = last.get(key, at) if last.get(key) in range(len(out)) and out[last[key]][0] == key + "+" else at
            out.insert(at + 1, [key + "+", text])
            last[key] = at + 1
        elif op.startswith(">"):
            row = out.pop(at)
            to = next((i for i, r in enumerate(out) if r[0] == op[1:]), None)
            if to is None:
                risks.append(f"{key}: target {op[1:]} is gone")
                out.insert(at, row)
            else:
                out.insert(to + 1, row)
        elif text.strip("*` ") == "DELETE":
            out.pop(at)
        else:
            out[at][1] = text
    if not n:
        sys.exit("no edits found in the reply")
    old = "\n".join("" if v == "---" else v for _, v in rows)
    new = re.sub(r"\n{3,}", "\n\n", "\n".join("" if v == "---" else v for _, v in out)).strip() + "\n"
    (on, om), (nn, nm) = facts(old), facts(new)
    for label, a in (("number added", nn - on), ("number lost", on - nn), ("name added", nm - om), ("name lost", om - nm)):
        if a:
            risks.append(f"{label}: {', '.join(sorted(a))}")
    lost = len(HEDGE.findall(old)) - len(HEDGE.findall(new))
    if lost > 0:
        risks.append(f"{lost} attribution(s) or hedge(s) lost: check who says what")
    if re.search(r"[\[\]]|\.\.\.", new):
        risks.append("brackets or '...' in a spoken line")
    if old.strip().splitlines()[-1] != new.strip().splitlines()[-1]:
        risks.append("the sign-off changed")
    dest = film / "review" / f"gemini_{ver}.txt"
    dest.write_text(new)
    print("\n".join(x for x in difflib.unified_diff(old.splitlines(), new.splitlines(), "ours", "gemini", lineterm="", n=0)))
    print(f"\n{n} edits -> {dest.relative_to(ROOT)}")
    print("\n".join("CHECK " + r for r in risks) or "no fact risk found by the script (still read the diff)")


if __name__ == "__main__":
    main()
