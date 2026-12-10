#!/usr/bin/env python3
"""Expressive cues in Akash narration: the gate and the caption clean-up (PLAYBOOK §6.3a; owner, 9 DEC 2026).

A light vowel stretch ("Okkkkk", "Buttttt", "Sooooo", "threeeee") or a hesitation word ("Hmm", "Hold on", "Wait,")
at a story turn makes Eleven v4 breathe and stress like a person. Used too often, or on a number, it breaks the voice.
Rules checked here:
  1. typed laughter ("Haha", "Hahhaaa") never: v4 over-acts it into a theatrical belly laugh;
  2. a stretch only on a word in STRETCHABLE, and it must read back as that word;
  3. at most 2 cues in any 150 spoken words;
  4. the clean zone: no stretch and no "Hmm" in a sentence that says a number (numbers and names stay crisp);
  5. no "..." (measured: 0 to 0.16 s pause on Akash, 9 of 9), so a cue is followed by a comma or a full stop.
`display()` gives the clean spelling for captions, timing.json and screen text ("Okkkkk" -> "Okay"), so a viewer
never sees a stretch printed.

usage: python3 scripts/expressive_cues.py projects/<slug>/vo.txt   (exit 1 on a fail; spoken_english_check runs it too)
"""
import re
import sys
from pathlib import Path

# Words that may carry a stretch, as their clean caption spelling. "ok" reads back as "Okay".
STRETCHABLE = {"okay", "but", "so", "now", "well", "see", "right", "never", "ever", "three", "all", "very", "long",
               "no", "yes", "wait"}
STRETCH = re.compile(r"\b[A-Za-z]*([A-Za-z])\1\1[A-Za-z]*\b")      # a letter three or more times in a row
HESITATION = re.compile(r"\b(hm+|hold on|wait(?=[,.?!]))", re.I)
LAUGH = re.compile(r"\b(h+a+h+[ah]*|he+he+|lol)\b", re.I)
NUMBER = re.compile(r"\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|"
                    r"forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|lakh|lakhs|crore|crores|million|"
                    r"billion|point|percent|per cent|half|quarter|\d+)\b", re.I)
WINDOW, MAX_CUES = 150, 2


def _base(word: str):
    """The clean word a stretch stands for, or None when it is not a known stretchable word."""
    low = word.lower()
    for n in (1, 2):
        cand = re.sub(r"(.)\1{2,}", lambda m: m.group(1) * n, low)
        cand = "okay" if cand in ("ok", "okk") else cand
        if cand in STRETCHABLE:
            return cand
    return None


def display(text: str) -> str:
    """Caption / screen spelling: every stretch back to its plain word, "Hmmmm" to "Hmm"."""
    def fix(m):
        w = m.group(0)
        if re.fullmatch(r"[Hh]m{3,}", w):
            return w[0] + "mm"
        base = _base(w)
        if not base:
            return w
        return base.capitalize() if w[0].isupper() else base
    return STRETCH.sub(fix, text)


def check(text: str):
    """(fails, notes, cue_count) for a narration text."""
    fails, notes = [], []
    for m in re.finditer(r"\bhm+\b", text, re.I):
        fails.append(f"'{m.group(0)}': no Hmm in our voice (owner, 10 DEC 2026); use a plain turn, 'Hold on.' or 'Wait.'")
    for m in LAUGH.finditer(text):
        fails.append(f"typed laughter '{m.group(0)}': v4 turns it into a theatrical laugh; write the line without it")
    cues = []  # (word index, label)
    words = list(re.finditer(r"[A-Za-z0-9'’-]+", text))
    for i, w in enumerate(words):
        tok = w.group(0)
        if STRETCH.fullmatch(tok) and not re.fullmatch(r"[Hh]m+", tok):
            if _base(tok) is None:
                fails.append(f"stretch '{tok}' is not on the list ({', '.join(sorted(STRETCHABLE))}): say it plainly")
            cues.append((i, tok))
    pos = {w.start(): i for i, w in enumerate(words)}
    for m in HESITATION.finditer(text):
        cues.append((pos.get(m.start(), 0), m.group(0)))
    cues.sort()
    for a in range(len(cues)):
        inside = [c for c in cues[a:] if c[0] - cues[a][0] < WINDOW]
        if len(inside) > MAX_CUES:
            fails.append(f"{len(inside)} cues inside {WINDOW} words ({', '.join(c[1] for c in inside)}): at most "
                         f"{MAX_CUES}; keep the strongest turn")
            break
    for sent in re.split(r"(?<=[.?!])\s+", text):
        stretched = [t.group(0) for t in STRETCH.finditer(sent) if not re.fullmatch(r"[Hh]m+", t.group(0))]
        hmm = re.search(r"\bhm+\b", sent, re.I)
        if not (stretched or hmm):
            continue
        rest = sent
        for t in stretched:
            rest = rest.replace(t, " ")
        num = NUMBER.search(rest)
        if num:
            fails.append(f"clean zone: a cue and a number ('{num.group(0)}') in one sentence; keep numbers crisp: "
                         f"{sent.strip()[:70]}")
    if "..." in text or "…" in text:
        fails.append("'...' after a cue gives Akash no pause (measured): use a comma or a full stop")
    if cues:
        notes.append(f"{len(cues)} expressive cues: {', '.join(c[1] for c in cues)}")
    return fails, notes, len(cues)


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    fails, notes, _ = check(Path(sys.argv[1]).read_text())
    for n in notes:
        print("  note:", n)
    for f in fails:
        print("  FAIL:", f)
    print("expressive-cue check", "failed" if fails else "passed")
    sys.exit(1 if fails else 0)


if __name__ == "__main__":
    main()
