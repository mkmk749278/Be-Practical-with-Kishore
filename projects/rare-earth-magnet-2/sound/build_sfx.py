#!/usr/bin/env python3
"""Writes sound/sfx.json: the cues, with the reason beside each. Run from the film folder; every file must exist."""
import json
from pathlib import Path

A = "assets/sfx/"
man = {m["name"]: [] for m in json.loads(Path(A + "manifest.json").read_text())}
for m in json.loads(Path(A + "manifest.json").read_text()):
    man[m["name"]].append(A + m["file"])
C = []


def rec(at, file, gain, why, **k):
    if not Path(file).exists():
        raise SystemExit(f"missing {file}")
    C.append(dict(at=at, file=file, gain_db=gain, why=why, **k))


def syn(at, name, gain, why, **k):
    C.append(dict(at=at, sfx=name, gain_db=gain, why=why, **k))


RING, SAND, SNAP = A + "tap_405665.mp3", A + "sand_137259.mp3", A + "clack_594451.mp3"
FAN = A + "fan_343793.mp3"

# the opening: your own fan, then the word "Last."
rec("s:1-0.0", FAN, -34, "the fan above you", to="s:2+0.8", fade_out=0.6)
syn("s:9", "impact_low", -31, "Last.")
rec("s:14-0.1", FAN, -38, "the next fan you buy", to="s:14+1.8", fade_out=0.5)
# the block tears free of the plate (the clip's 4.0 s falls on "pull")
rec("w:17:pull+0.1", SNAP, -20, "the block comes off the plate", trim=[0.75, 1.15])
syn("w:17:pull+0.1", "impact_low", -27, "its weight")
# the family: saw in stone
rec("s:36-0.3", A + "saw_347446.mp3", -35, "a saw in stone", trim=[7, 16], to="s:37-0.2", fade_out=0.5)
syn("s:57+0.2", "stamp", -37, "the price cards")
# the pour, with no music under it: three falls, then two rings
for k, t in enumerate((0.3, 2.7, 5.2)):
    rec(f"s:78+{t}", SAND, -25, f"powder into pan {k + 1}", trim=[1.0 + 2.6 * k, 3.4 + 2.6 * k], dur=2.4, fade_out=0.7)
rec("s:81+1.44", RING, -15, "Tap it: the fourth pan rings")
rec("s:81+4.05", RING, -15, "the fifth pan rings")
syn("w:88:dash", "stamp", -36, "the small dash")
# the furnace part
syn("w:102:snaps", "impact_low", -25, "every grain turns at once")
rec("w:102:cricket-0.2", man["crowd"][0], -38, "a stadium rising as the ball goes up, one breath of it (Gemini's idea, cut audit r01)", trim=[13.6, 17.2], to="s:103+0.2", fade_out=1.0)
syn("w:103:baked-0.2", "furnace_bed", -34, "the furnace: no free recording fitted, so a low synthesized burn", to="s:106-0.3")
rec("s:107", A + "saw_347446.mp3", -32, "the saw again: cutting is what they do", trim=[33, 40], to="s:108+0.4", fade_out=0.5)
syn("w:112:price", "impact_low", -31, "the price of having opened the furnace")
# our own sand
rec("s:133+0.4", man["beach"][0], -37, "the beach", to="s:135+0.8")
# the well
rec("s:161", man["chalk"][0], -24, "chalk on slate", to="s:161+3.6")
syn("w:165:beginning", "stamp", -37, "the list changes")
# the end: the fan again
rec("s:166-0.1", FAN, -36, "the fan at home", to="s:166+3.2", fade_out=0.8)
Path("sound/sfx.json").write_text(json.dumps({"_why": "Made by sound/build_sfx.py. Real CC0 recordings where the picture shows a real act; synthesized only for low hits. Ids 1-based, film timing.", "cues": C}, indent=1, ensure_ascii=False) + "\n")
print(len(C), "cues")
