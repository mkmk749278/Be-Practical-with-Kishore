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

# the opening: the block tears free at 4.0 s
rec("s:1+4.0", SNAP, -20, "the block comes off the plate", trim=[0.75, 1.15])
syn("s:1+4.0", "impact_low", -27, "its weight")
syn("s:8", "impact_low", -31, "Last.")
rec("s:13+0.75", RING, -25, "Nothing: the empty pan, first time")
rec("s:16-0.4", FAN, -36, "the fan above you", to="s:17+1.0", fade_out=0.6)
# the family: saw in stone
rec("s:30-0.3", A + "saw_347446.mp3", -35, "a saw in stone", trim=[7, 16], to="s:31-0.2", fade_out=0.5)
# the pour, with no music under it: three falls, then two rings
for k, t in enumerate((0.3, 2.7, 5.2)):
    rec(f"s:71+{228.05 + t - 225.46:.2f}", SAND, -25, f"powder into pan {k + 1}", trim=[1.0 + 2.6 * k, 3.4 + 2.6 * k], dur=2.4, fade_out=0.7)
rec("s:76+0.47", RING, -15, "Tap it: the fourth pan rings")
rec("s:79-0.27", RING, -15, "the fifth pan rings")
syn("s:80+3.2", "stamp", -36, "the small dash")
# the furnace part
syn("w:91:snaps", "impact_low", -25, "every grain turns at once")
rec("s:92-0.1", man["crowd"][0], -38, "a stadium rising as the ball goes up, one breath of it (Gemini's idea, cut audit r01)", trim=[13.6, 17.2], to="s:92+3.0", fade_out=1.0)
syn("s:93+2.4", "furnace_bed", -34, "the furnace: no free recording fitted, so a low synthesized burn", to="s:97-0.3")
rec("s:97", A + "saw_347446.mp3", -32, "the saw again: cutting is what they do", trim=[33, 40], to="s:98+0.4", fade_out=0.5)
syn("s:102", "impact_low", -31, "the price of having opened the furnace")
# our own sand
rec("s:118+0.8", man["beach"][0], -37, "the beach", to="s:120+0.8")
# the well
rec("s:127", man["chalk"][0], -24, "chalk on slate", to="s:127+3.6")
rec("s:128+1.3", RING, -23, "So will he? The empty ring, third time")
syn("w:139:moves", "stamp", -37, "the list changes")
# the end: the fan again
rec("s:141-0.1", FAN, -36, "the fan at home", to="s:141+3.6", fade_out=0.8)
Path("sound/sfx.json").write_text(json.dumps({"_why": "Made by sound/build_sfx.py. Real CC0 recordings where the picture shows a real act; synthesized only for low hits. Ids 1-based, film timing.", "cues": C}, indent=1, ensure_ascii=False) + "\n")
print(len(C), "cues")
