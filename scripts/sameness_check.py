#!/usr/bin/env python3
"""Fresh every film (owner, 5 DEC 2026; PLAYBOOK §5.2a): does this narration reuse earlier films' wording?

Usage: scripts/sameness_check.py projects/<slug>/vo.txt [--max-shared 3]

It reads every other projects/*/vo.txt and reports:
  1. stock lines: the signposts and framings that had become our template (a hit fails);
  2. shared five-word runs with any earlier film (more than --max-shared fails);
  3. the shape of the first and last lines next to the earlier films' (a note, for the human eye).
The sign-off "This is Be Practical with Kishore. Stay practical." is the brand and is ignored.
"""
import argparse
import re
import sys
from pathlib import Path

SIGN_OFF = "this is be practical with kishore stay practical"
# Wording that ran through the films of OCT-DEC 2026 until it became a template (Gemini's review, 5 DEC 2026).
# The rule each one served stays; this wording doesn't. Add to this list as new habits appear.
STOCK = [
    r"you'd think\b.*\b(me too|so did i)",
    r"\bso did i\b",
    r"\bby the end,? you('ll| will)\b",
    r"\byou might ask me,? kishore\b",
    r"\bhere'?s the honest (part|answer)\b",
    r"\bhere'?s your yardstick\b",
    r"\bhere'?s (a|the) line (for you )?to take home\b",
    r"\bhere'?s what surprised me\b",
    r"\band here is something you would not guess\b",
    r"\bdo you see the trap\b",
    r"\bthat'?s all the physics you need\b",
    r"\bcan you guess\b",
    r"\bpicture two rooms\b|\broom one\b",
    r"\bremember (those|these) .* names\b",
    r"\bif you want to (understand|see)\b.*\bsubscribe\b",
    r"\btell me in the comments\.? would you\b",
    r"\bthere'?s always another one\b",
]


def words(text):
    return re.findall(r"[a-z0-9']+", text.lower().replace("’", "'"))


def grams(ws, n=5):
    return {" ".join(ws[i:i + n]) for i in range(len(ws) - n + 1)}


def lines(text):
    return [l.strip() for l in text.splitlines() if l.strip()]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("vo")
    ap.add_argument("--max-shared", type=int, default=3)
    a = ap.parse_args()
    me = Path(a.vo).resolve()
    text = me.read_text(encoding="utf-8")
    low = text.lower().replace("’", "'")
    fails = []

    hits = [p for p in STOCK if re.search(p, low)]
    for p in hits:
        m = re.search(p, low)
        fails.append(f"stock line: \"{low[max(0, m.start() - 10):m.end() + 10].strip()}\"")

    sign = grams(words(SIGN_OFF))
    mine = grams(words(text)) - sign
    others = sorted(p for p in me.parents[1].glob("*/vo.txt") if p.resolve() != me)
    shared_all = {}
    for o in others:
        shared = sorted(mine & (grams(words(o.read_text(encoding="utf-8"))) - sign))
        if shared:
            shared_all[o.parent.name] = shared
    n_shared = sum(len(v) for v in shared_all.values())
    for film, sh in shared_all.items():
        print(f"  shared with {film}: " + "; ".join(sh[:8]) + (" …" if len(sh) > 8 else ""))
    if n_shared > a.max_shared:
        fails.append(f"{n_shared} five-word runs shared with earlier films (max {a.max_shared})")

    print("  first lines:")
    for p in others + [me]:
        ls = lines(p.read_text(encoding="utf-8"))
        if ls:
            tag = "THIS" if p == me else p.parent.name
            print(f"    {tag:22} {ls[0][:90]}")
    print("  last lines before the sign-off:")
    for p in others + [me]:
        ls = [l for l in lines(p.read_text(encoding="utf-8")) if SIGN_OFF not in " ".join(words(l))]
        if ls:
            tag = "THIS" if p == me else p.parent.name
            print(f"    {tag:22} {ls[-1][:90]}")

    print(f"{len(hits)} stock lines · {n_shared} shared five-word runs across {len(others)} earlier films")
    for f in fails:
        print("  FAIL:", f)
    if fails:
        print("sameness check failed: say it in this film's own words (§5.2a)")
        sys.exit(1)
    print("sameness check passed")


if __name__ == "__main__":
    main()
