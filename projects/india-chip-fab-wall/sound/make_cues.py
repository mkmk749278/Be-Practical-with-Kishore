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
    cues.append({"at": round((a + (b - a) * i / 12) / FPS, 3), "file": "assets/sfx/fs_switch.mp3", "gain_db": -30, "highpass": 400, "motif": "plant lights (switch clicks, Gemini)"})
# the falter: the bridge, after "A chip tool feels that same drop."
cues.append({"at": round(s1(180) / FPS + 0.15, 3), "file": "assets/sfx/tick_falter.wav", "gain_db": -24, "motif": "the tick falters"})

# ---- foley (Gemini's by-ear list, 30 NOV, review/gemini_second-opinion.md; every Freesound page opened by us: CC0).
# Hits trimmed to the single clean onset we measured in each file. Gains: a cue's peak in dBFS before the master
# (the voice peaks at -3); fitted by measure in the mix (PLAYBOOK §12: at least 4 dB under the voice's local level).
F = "assets/sfx/"
fol = []


def cue(at, f, g, **k):
    fol.append({"at": at, "file": F + f, "gain_db": g, "foley": True, **k})


# the phone's back cover lifts (S1, S17)
cue("s:1", "fs_unclip.mp3", -20, trim=[3.13, 3.5], highpass=300)
cue("w:17:open", "fs_unclip.mp3", -20, trim=[4.85, 5.22], highpass=300)
# the 1989 fire: crackle (when the file is in), engines far off, the grey morning wind; the tick stays silent
cue("w:39:turned-0.2", "fs_fire.mp3", -28, to="s:42", trim=[2.0, 27.0], lowpass=3000, fade_out=1.5)
cue("w:40:fifteen-1.2", "fs_siren.mp3", -30, to="s:42", lowpass=1800, fade_out=1.5)
cue("w:41:morning-0.3", "room_coldwind.wav", -30, to="s:43", bandpass=[120, 2500], fade_out=1.5)
# the calendar's leaves (S44: 1989 to 1998; S55; S171; S176), each a page turn
def flips(word_frame, per, k):
    for j in range(1, k + 1):
        cue(round((word_frame + per * (j - 1)) / FPS, 3), "fs_pageturn.mp3", -26, trim=[0.05, 0.6], highpass=300)
flips(w0(44, "nineteen"), max(4, round((w0(44, "eight") - w0(44, "nineteen")) / 9)), 9)
flips(w0(55, "middle"), 14, 2)
flips(w0(171, "twenty twenty eight"), 10, 2)
flips(w0(176, "middle"), 12, 1)
# Dholera's salt land at dawn
cue("w:49:dholera-0.5", "room_saltwind.wav", -30, to="s:50+1", bandpass=[100, 3000], fade_out=2.0)
# each document laid on the bench: a paper slide, six takes so no two sound alike
for (anchor, t) in zip(["s:53", "s:77", "s:111", "s:132", "s:144", "s:164"], [0.15, 1.92, 3.99, 5.77, 6.87, 8.46]):
    cue(anchor, "fs_paperslide.mp3", -24, trim=[t - 0.02, t + 0.9], highpass=250)
# the ruler slides away ("not a ruler")
cue("w:76:ruler", "fs_objslide.mp3", -22, trim=[11.3, 12.1], highpass=200)
# the brush: the one line (S68), then the four strokes (S80–S83), low-passed so it reads as a thick brush
for (anchor, t) in zip(["w:68:draw", "w:80:again", "w:81:two", "w:82:three", "w:83:four"], [2.98, 7.54, 10.31, 12.01, 12.76]):
    cue(anchor, "fs_pencil.mp3", -22, trim=[t - 0.03, t + 0.55], lowpass=4000)
cue("w:88:change", "fs_pendown.mp3", -24, highpass=200)  # the thick brush laid down
# the EUV source: the laser's two pulses on the picture's own frames, the plasma's bloom out of the one silence
cue("w:104:first", "fs_spark.mp3", -21)
cue("w:105:second", "fs_spark.mp3", -17)
cue("w:105:second+0.05", "fs_ignition.mp3", -19, trim=[0.15, 2.6], lowpass=2500, fade_out=0.8)
# the tube light flickers on (the bridge), its buzz carries the pause
cue("s:178", "fs_tubeflicker.mp3", -22, trim=[17.6, 26.0], fade_out=1.0)
# the voltage dip: a motor's hum sagging (the power-down tail)
cue("w:182:half", "fs_vacuum.mp3", -24, trim=[8.8, 10.6], lowpass=500)
# 7 PM: the town at dusk, a fan spinning up, a light switch
cue("s:184", "room_city.wav", -32, to="s:186", fade_out=1.5)
cue("w:184:fans", "fs_fan.mp3", -30, trim=[11.0, 16.0], fade_out=1.0)
cue("w:184:lights", "fs_switch.mp3", -26)

p = Path("sound/sfx.json")
d = json.load(open(p)) if p.exists() else {"_why": "Every visual event has a sound (PLAYBOOK §12); the motif from sound/make_cues.py, the rest from the Gemini by-ear list, verified by us.", "cues": []}
d["cues"] = [c for c in d["cues"] if "motif" not in c and "foley" not in c] + sorted(cues, key=lambda c: c["at"]) + fol
json.dump(d, open(p, "w"), indent=1)
print(len(cues), "motif cues,", len(fol), "foley cues")
