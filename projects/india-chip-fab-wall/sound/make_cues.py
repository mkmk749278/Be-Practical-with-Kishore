#!/usr/bin/env python3
"""The motif's cues (plan §5), placed from the locked audio and the scenes' own shot timings, never typed by hand:
the scanner's tick on every wafer-stage step the picture shows (H3 steps at render frames 40/90/140/190, read through
each shot's start second and the playback rate Remotion gives it), the brush strokes doubling (S81–S83), the twelve
plants counting in (S4), and the falter on the bridge (S179–S180). Writes the "motif" cues into sound/sfx.json and
keeps every other cue as it is.

  python3 sound/make_cues.py    (run from projects/india-chip-fab-wall)
"""
import json
import re
from pathlib import Path

T = json.load(open("vo/timing.json"))
LEN = json.load(open("media/clip_durations.json"))
FPS = T["fps"]
n = lambda t: re.sub("[^a-z0-9]+", "", t.lower())


def s0(i):
    return T["sentences"][i]["startFrame"]


def s1(i):
    return T["sentences"][i]["endFrame"]


def w0(i, word):
    q = [n(x) for x in word.split()]
    ws = [w for w in T["words"] if w["s"] == i]
    for k in range(len(ws) - len(q) + 1):
        if all(n(ws[k + j]["w"]) == q[j] for j in range(len(q))):
            return ws[k]["startFrame"]
    raise SystemExit(f"no {word!r} in S{i}")


pre = lambda f: f - 9
H3_LEN = LEN.get("H3_duv", 3.483)
STEPS = [s / 60 for s in (40, 90, 140, 190)]


def rate(dur_frames, start_at):  # kit.tsx fitRate: slowed (never below 0.5) so a shot never outruns its footage
    need, have = dur_frames / FPS, H3_LEN - start_at - 0.05
    return 1 if need <= have else max(0.5, have / need)


# the lens shots in the scenes: (frame the shot is full on, frame it ends, hero second at its first full frame)
H3 = [
    (pre(w0(12, "under")), pre(s0(14)), 0.0),
    (s0(62), s0(63), 0.5),
    (s0(66), pre(w0(66, "wafer")), 0.4),
    (s0(70), pre(w0(71, "one hundred")), 0.0),
    (s0(72), s0(73), 1.6),
    (s0(142), s0(144), 0.0),
    (s0(180), s0(182), 0.0),
]
cues = []
for a, b, st in H3:
    r = rate(b - a + 12, st)
    for s in STEPS:
        t = a / FPS + (s - st) / r
        if a / FPS <= t < b / FPS - 0.1 and not (a == s0(180) and t > w0(180, "drop") / FPS):
            cues.append({"at": round(t, 3), "file": "assets/sfx/tick.wav", "gain_db": -24, "motif": "stage step"})
# the brush strokes: two, three, four ticks, quick, after each word
for i, k in ((81, 2), (82, 3), (83, 4)):
    for j in range(k):
        cues.append({"at": round(s1(i) / FPS + 0.04 + 0.11 * j, 3), "file": "assets/sfx/tick.wav", "gain_db": -24, "motif": f"{k} strokes"})
# the twelve plants light one by one (S4), softer
a, b = w0(4, "twelve"), s1(4) + 20
for i in range(12):
    cues.append({"at": round((a + (b - a) * i / 12) / FPS, 3), "file": "assets/sfx/tick.wav", "gain_db": -30, "lowpass": 1100, "motif": "plant lights"})
# the falter: the bridge, after "A chip tool feels that same drop."
cues.append({"at": round(s1(180) / FPS + 0.15, 3), "file": "assets/sfx/tick_falter.wav", "gain_db": -24, "motif": "the tick falters"})

p = Path("sound/sfx.json")
d = json.load(open(p)) if p.exists() else {"_why": "Every visual event has a sound (PLAYBOOK §12); the motif from sound/make_cues.py, the rest from the Gemini by-ear list, verified by us.", "cues": []}
d["cues"] = [c for c in d["cues"] if "motif" not in c] + sorted(cues, key=lambda c: c["at"])
json.dump(d, open(p, "w"), indent=1)
print(len(cues), "motif cues")
