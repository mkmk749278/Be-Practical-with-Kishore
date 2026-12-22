#!/usr/bin/env python3
"""The YouTube SRT (PLAYBOOK §15.3) from vo/timing.json: one cue per sentence (split in two at a comma or the middle
when long), real spellings and numerals, wrapped to 42 characters, at most two lines."""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
R = [("twenty-first of May", "21 May"), ("two hundred and seventy-one gigawatts", "271 GW"),
     ("seventy-four", "74"), ("five hundred megawatts", "500 MW"), ("forty percent", "40%"),
     ("June twenty-eighteen", "June 2018"), ("thirty-six percent", "36%"), ("one hundred and fifty megawatts", "150 MW"),
     ("thirty percent", "30%"), ("six hundred and ninety-two", "692"), ("since twenty twenty-one", "since 2021"),
     ("fifty-five percent", "55%"), ("seventy percent", "70%"), ("twenty-three gigawatts", "23 GW"),
     ("twenty-four gigawatt-hours", "24 GWh"), ("one thousand six hundred and eighty megawatts", "1,680 MW"),
     ("twenty twenty-five", "2025"), ("ten gigawatts", "10 GW"), ("twenty-eight gigawatts", "28 GW"),
     ("about ten.", "about 10."), ("one hundred and thirty", "130"),
     ("twenty-six point three gigawatts by twenty thirty-one, thirty-two", "26.3 GW by 2031-32"),
     ("three hundred gigawatts", "300 GW"), ("thirty-six evenings out of sixty-one", "36 evenings out of 61"),
     ("one and a half rupees", "₹1.5"), ("sold for ten.", "sold for ₹10."), ("twelve rupees a unit", "₹12 a unit"),
     ("sixteen cycles", "16 cycles"), ("thirty-two.", "32."), ("thirty-nine years old", "39 years old"),
     ("Jhajjar, thirteen.", "Jhajjar, 13."), ("N-T-P-C", "NTPC"), ("A-I", "AI")]


def fmt(t):
    ms = round(t * 1000); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def wrap(txt, w=42):
    lines, cur = [], ""
    for word in txt.split():
        if cur and len(cur) + 1 + len(word) > w:
            lines.append(cur); cur = word
        else:
            cur = (cur + " " + word).strip()
    return lines + [cur]


def split(t0, t1, txt):
    if len(wrap(txt)) <= 2:
        return [(t0, t1, "\n".join(wrap(txt)))]
    words = txt.split(); half = len(words) // 2
    commas = [i + 1 for i, w in enumerate(words[:-1]) if w.endswith(",")]
    k = min(commas, key=lambda i: abs(i - half)) if commas else half
    p1, p2 = " ".join(words[:k]), " ".join(words[k:])
    tm = t0 + (t1 - t0) * len(p1) / (len(p1) + len(p2))
    return split(t0, tm, p1) + split(tm, t1, p2)


d = json.loads((HERE / "vo/timing.json").read_text())
used = set()
cues = []
for s in d["sentences"]:
    t = s["text"]
    for a, b in R:
        if a in t:
            used.add(a); t = t.replace(a, b)
    cues += split(s["start"], s["end"] + 0.25, t)
for a, _ in R:
    if a not in used:
        print("unused:", a)
for i in range(len(cues) - 1):  # no overlaps
    a, b, t = cues[i]
    cues[i] = (a, min(b, cues[i + 1][0] - 0.02), t)
(HERE / "youtube/grid-7pm.en.srt").write_text(
    "\n\n".join(f"{i + 1}\n{fmt(a)} --> {fmt(b)}\n{t}" for i, (a, b, t) in enumerate(cues)) + "\n", encoding="utf-8")
print(len(cues), "cues")
