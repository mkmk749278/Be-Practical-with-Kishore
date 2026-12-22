#!/usr/bin/env python3
"""Fit check: does a planned film match what made our Browse waves? (11 DEC 2026; PLAYBOOK §1.4)

It checks what the viewer needs (a gap he feels, a daytime slot, an opening that doesn't step back), never the
wording. The title words are a hint; the gap is judged from the --gap sentence, so a title with no "can't" or
"has no" in it passes when the gap is real. A title that copies an earlier one's shape fails §5.2a whatever it scores.

Scores a title, a release time and a topic family against the pattern of our five films over 15K views
(rare earths, Tejas, API medicines, carrier catapult, Arjun) and the twelve that stalled. Run it at the plan, before
the owner approves the title, and again before upload. It is a floor, not a judge: a 6/6 film can still fail on the
opening or the picture, and §5.3, the listener panel and the cut audit still apply.

  python3 scripts/fit_check.py "Title" --slot 10:30 --family dependency --peaked yes
  python3 scripts/fit_check.py --history      # the 17 released films, scored, against their views
  python3 scripts/fit_check.py --opening projects/<slug>/align/sentences.json   (or vo.txt: timed at 2.6 words/s)

The release gate is separate from the score: never upload while the last film is still climbing (owner, 10 DEC).
"""
import argparse, re

# A famous national thing the viewer already knows by name, or something in his own hand.
HOUSEHOLD = r"tejas|carrier|arjun|tank|brahmos|submarine|rare earth|medicine|phone|isro|moon|vande|train|metro|" \
            r"rafale|ins |vikrant|chip|reactor|grid|solar|petrol|gold|rupee|railway|helicopter|gunship|jet"
NUMBER = r"₹|\$|\d"
# The gap: something India has or paid for, and the part or ability it lacks.
GAP = r"can'?t|cannot|has no|have no|\bno \w+( \w+)?\??$|rely on|isn'?t|without|why short|still import"
FAMILIES = {"dependency": 2, "defence": 1, "other": 0}  # China/import dependency converts best (3.3, 5.7 subs/1k)


def score(title, slot, family, peaked):
    t = title.lower()
    rows = [
        ("household name in the title", bool(re.search(HOUSEHOLD, t))),
        ("a number (₹, count or unit) in the title", bool(re.search(NUMBER, title))),
        ("the gap (word hint only; the --gap sentence is the real check)", bool(re.search(GAP, t))),
        ("under 45 characters", len(title) <= 45),
        ("released 10:30 AM–12:30 PM IST", slot is not None and "10:30" <= slot <= "12:30"),
    ]
    pts = sum(ok for _, ok in rows) + (FAMILIES.get(family, 0) > 0)
    return rows, pts, 6


HISTORY = [  # title, release IST, family, (unused), views
    ("The $10 Billion Chip Gamble: Inside India's Semiconductor Race", "11:00", "other", True, 9885),
    ("India Landed on the Moon. Why No Jet Engine?", "20:12", "defence", True, 1672),
    ("Why Kavach Won't Stop Every Train Crash", "12:21", "other", True, 441),
    ("India Has 7M Tons of Rare Earths. Why Can't We Make Magnets?", "21:04", "dependency", True, 52563),
    ("30 Tejas Jets Are Ready. Why Can't They Fly?", "10:30", "defence", True, 57086),
    ("Why India's Medicines Rely on China (The API Paradox)", "11:30", "dependency", False, 17020),
    ("The Hidden Cost of India Not Having Its Own AI", "19:00", "other", False, 1122),
    ("How a $400B Empire Keeps Its Founders Off the Rich List", "18:30", "other", True, 2970),
    ("Why India's Submarines Must Surface", "11:00", "defence", True, 9631),
    ("India's Submarine Built for 6,000 Metres", "17:30", "defence", False, 996),
    ("Why India's ₹20,000 Cr Aircraft Carrier Has No Catapult", "16:30", "defence", True, 32907),
    ("Why India's ₹7,500 Cr Arjun Tanks Have No Engine", "10:30", "defence", False, 18199),
    ("When Canada Abandoned India's Nuclear Reactor", "19:00", "other", False, 1026),
    ("India's ₹91,000 Cr Fab Can't Make Smartphone Chips", "16:44", "other", True, 4880),
    ("India Throws Away Solar. Why Short at Night?", "19:30", "other", False, 560),
    ("Kargil's Gunships Couldn't Climb. This Can.", "19:00", "defence", False, 2141),
    ("How BrahMos Flips Mid-Air at Nearly Mach 3", "16:30", "defence", False, 155),
]

YEAR = r"\bnineteen \w+|\btwenty (ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|" \
       r"twenty|thirty)\b"
STEP_BACK = YEAR + r"|\b(19|20)\d\d\b|remember|back in|years (earlier|ago|later)|" \
            r"let me take you|picture yourself|take the \w+|history|was founded|it all began|since"


def opening(path):
    """§5.3: from 0:15 to 1:00 nothing steps back; the paradox should sit near 0:18-0:22."""
    import json
    if path.endswith(".json"):
        sents = [(x["start"], x["en"]) for x in json.load(open(path))]
    else:
        t, sents = 0.0, []
        for line in open(path).read().replace("\n", " ").split(". "):
            if line.strip():
                sents.append((t, line.strip()))
                t += len(line.split()) / 2.6 + 0.4
    bad = 0
    for st, en in sents:
        if st > 60:
            break
        flag = 15 <= st <= 60 and re.search(STEP_BACK, en.lower())
        bad += bool(flag)
        print(f"{'STEP BACK' if flag else '         '} {int(st // 60)}:{st % 60:04.1f}  {en}")
    print(f"{bad} step-back sentence(s) between 0:15 and 1:00 " + ("(PASS)" if not bad else
          "(FAIL: move them after 1:00, or say why the line raises the stakes now)"))
    print("Read by eye: which line is the paradox, and does it start between 0:18 and 0:22?")


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("title", nargs="?")
    ap.add_argument("--slot", help="planned release time IST, HH:MM")
    ap.add_argument("--family", default="other", choices=list(FAMILIES))
    ap.add_argument("--peaked", default="no", choices=["yes", "no"])
    ap.add_argument("--gap", help="in one plain sentence: what the viewer believes India has, and what is missing")
    ap.add_argument("--history", action="store_true")
    ap.add_argument("--opening", help="sentences.json from align/, or vo.txt")
    a = ap.parse_args()
    if a.opening:
        opening(a.opening)
    elif a.history:
        for t, s, f, p, v in sorted(HISTORY, key=lambda x: -x[4]):
            _, pts, n = score(t, s, f, p)
            print(f"{pts}/{n}  {v:>6}  {t}")
    else:
        rows, pts, n = score(a.title, a.slot, a.family, a.peaked == "yes")
        for name, ok in rows:
            print(("PASS " if ok else "FAIL ") + name)
        print(("PASS " if FAMILIES[a.family] else "FAIL ") + f"topic family: {a.family}")
        gap = bool(a.gap) or rows[2][1]
        pts += bool(a.gap) and not rows[2][1]
        if a.gap:
            print(f"GAP  (judged, not matched): {a.gap}")
        print("FRESH: the gap can be said any way at all. If this title reads like an earlier one, rewrite it (§5.2a).")
        print(f"{pts}/{n}: " + ("fits the wave pattern" if gap and pts >= 5 else
              "the gap is missing: every film over 15K had it, none without it passed 10K" if not gap else
              "below our hits (all five scored 4+, and both 5+ films passed 18K); fix the fails or say why"))
        if a.peaked != "yes":
            print("HOLD the release: the last film is still climbing (owner, 10 DEC)")
