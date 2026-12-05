#!/usr/bin/env python3
"""The YouTube SRT (PLAYBOOK §15.3) from vo/timing.json: one cue per sentence (split in two at a comma or the middle
when long), real spellings and numerals, wrapped to 42 characters, at most two lines."""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
R = [("Five thousand one hundred and forty metres", "5,140 metres"), ("Four thousand one hundred metres", "4,100 metres"),
     ("Four thousand eight hundred metres", "4,800 metres"), ("five thousand metres", "5,000 metres"),
     ("About six thousand metres in six and a half minutes", "About 6,000 metres in 6½ minutes"),
     ("over four thousand metres", "over 4,000 metres"), ("about four and a half thousand", "about 4,500"),
     ("Point fifty one forty", "Point 5140"), ("the twenty eighth of May, nineteen ninety nine", "28 May 1999"),
     ("in nineteen ninety nine", "in 1999"), ("summer of nineteen ninety nine", "summer of 1999"),
     ("September twenty fifteen", "September 2015"), ("Leh, twenty fifteen", "Leh, 2015"), ("Siachen, twenty fifteen", "Siachen, 2015"),
     ("In twenty twenty two", "In 2022"), ("The Air Force, twenty twenty two", "The Air Force, 2022"),
     ("the third of October, twenty twenty two", "3 October 2022"), ("March twenty twenty five", "March 2025"),
     ("January twenty twenty five", "January 2025"), ("The big order, twenty twenty five", "The big order, 2025"),
     ("March twenty ten", "March 2010"), ("around twenty twenty seven or twenty twenty eight", "around 2027 or 2028"),
     ("M-I thirty fives", "Mi-35s"), ("M-I thirty five", "Mi-35"), ("M-I seventeens", "Mi-17s"),
     ("twenty four Apache", "24 Apache"), ("sixty five now", "65 now"), ("ninety nine", "'99"),
     ("All three hundred and thirty Dhruvs", "All 330 Dhruvs"),
     ("the one hundred and forty third Helicopter Unit", "the 143rd Helicopter Unit"),
     ("One hundred and fifty six helicopters, sixty six for the Air Force and ninety for the Army", "156 helicopters, 66 for the Air Force and 90 for the Army"),
     ("Sixty two thousand seven hundred crore rupees", "₹62,700 crore"), ("About four hundred crore", "About ₹400 crore"),
     ("Over sixty five percent", "Over 65%"), ("more than two hundred and fifty", "more than 250"),
     ("more than eight thousand five hundred jobs", "more than 8,500 jobs"), ("forty eight", "48"), ("forty two", "42"),
     ("the one hundred and fifty six", "the 156"), ("Minus eighteen degrees", "Minus 18 degrees"),
     ("H-A-L", "HAL"), ("B-E-M-L", "BEML")]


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


d = json.loads((HERE / "vo/timing_film.json").read_text())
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
(HERE / "youtube/lch-prachand.en.srt").write_text(
    "\n\n".join(f"{i + 1}\n{fmt(a)} --> {fmt(b)}\n{t}" for i, (a, b, t) in enumerate(cues)) + "\n", encoding="utf-8")
print(len(cues), "cues")
