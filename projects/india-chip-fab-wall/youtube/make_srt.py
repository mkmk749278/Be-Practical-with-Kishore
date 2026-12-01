#!/usr/bin/env python3
"""The YouTube SRT (PLAYBOOK §15.3): vo/captions.en.srt (voice spellings, locked timing) with real spellings and
numerals, wrapped to 42 characters, at most two lines (a longer cue splits in two at a comma, timed by length)."""
R = [("one lakh sixty four thousand crore rupees", "₹1,64,000 crore"), ("one lakh twenty seven thousand five hundred crore rupees", "₹1,27,500 crore"),
     ("Ninety one thousand five hundred crore rupees", "₹91,500 crore"), ("seventy five crore rupees", "₹75 crore"),
     ("two lakh twenty thousand degrees", "2,20,000 degrees"), ("Dimensity nine thousand four hundred", "Dimensity 9400"),
     ("twenty eight billion dollars", "28 billion dollars"), ("eleven billion", "11 billion"), ("thirty thousand dollars", "30,000 dollars"),
     ("one hundred and ninety three nanometres", "193 nanometres"), ("thirty eight nanometres", "38 nanometres"),
     ("Thirteen point five nanometres", "13.5 nanometres"), ("eighty thousand nanometres", "80,000 nanometres"),
     ("ninety and fifty five nanometres", "90 and 55 nanometres"), ("ninety nanometres", "90 nanometres"),
     ("Twenty eight nanometres", "28 nanometres"), ("twenty eight nanometres", "28 nanometres"),
     ("seven nanometre", "7 nanometre"), ("three nanometre", "3 nanometre"), ("two nanometres", "2 nanometres"), ("two nanometre", "2 nanometre"),
     ("Fifty thousand wafers", "50,000 wafers"), ("fifty thousand times", "50,000 times"), ("two hundred Tata", "200 Tata"),
     ("nineteen eighty nine", "1989"), ("nineteen ninety eight", "1998"), ("nineteen eighties", "1980s"),
     ("twenty twenty eight", "2028"), ("twenty twenty five", "2025"), ("twenty twenty four", "2024"),
     ("T-S-M-C", "TSMC"), ("A-S-M-L", "ASML"), ("P-S-M-C", "PSMC"), ("S-C-L", "SCL"), ("S-M-I-C", "SMIC"), ("R-B-I", "RBI"),
     ("I-B-S", "IBS"), ("A-I", "AI")]


def ts(s):
    h, m, r = s.split(":"); s_, ms = r.split(",")
    return int(h) * 3600 + int(m) * 60 + int(s_) + int(ms) / 1000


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
    k = min(commas, key=lambda i: abs(i - half)) if commas and min(abs(i - half) for i in commas) <= half // 2 + 1 else half
    p1, p2 = " ".join(words[:k]), " ".join(words[k:])
    tm = t0 + (t1 - t0) * len(p1) / (len(p1) + len(p2))
    return split(t0, tm, p1) + split(tm, t1, p2)


out = open("vo/captions.en.srt", encoding="utf-8").read()
for a, b in R:
    if a not in out:
        print("unused:", a)
    out = out.replace(a, b)
cues = []
for b in out.strip().split("\n\n"):
    l = b.split("\n"); a, z = l[1].split(" --> ")
    cues += split(ts(a), ts(z), " ".join(l[2:]))
open("youtube/india-chip-fab-wall.en.srt", "w", encoding="utf-8").write(
    "\n\n".join(f"{i + 1}\n{fmt(a)} --> {fmt(b)}\n{t}" for i, (a, b, t) in enumerate(cues)) + "\n")
print(len(cues), "cues")
