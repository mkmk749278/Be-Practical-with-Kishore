#!/usr/bin/env python3
"""Writes sound/sfx.json: the cues, with the reason beside each. Run from the film folder; every file must exist.
rail, pulse15, rain and steam are our own synthesis (sound/make_rail.py); tap, clack and factory are CC0 (Freesound,
kept in Drive rare-earth-magnet-2/sound/sfx/manifest.json)."""
import json
from pathlib import Path

A = "assets/sfx/"
C = []


def rec(at, file, gain, why, **k):
    if not Path(A + file).exists():
        raise SystemExit(f"missing {file}")
    C.append(dict(at=at, file=A + file, gain_db=gain, why=why, **k))


def syn(at, name, gain, why, **k):
    C.append(dict(at=at, sfx=name, gain_db=gain, why=why, **k))


# the rail under your seat: it is the film's own beat
rec(0, "rail.wav", -26, "under your seat", to="s:4-0.1", fade_out=0.8)
rec("s:13", "rail.wav", -30, "our own train", trim=[20, 30], to="s:16", fade_out=1.0)
# the coin
rec("w:18:coin", "tap_405665.mp3", -24, "the coin on the rail")
syn("s:19", "impact_low", -30, "two elephants come down")
# fifteen turns a second, heard once
rec("w:20:fifteen", "pulse15.wav", -28, "fifteen ticks a second, for real", trim=[0, 2.6], fade_out=0.9)
# the kitchen and the shop
rec("w:26:let", "steam.wav", -29, "the steamer", fade_out=0.8)
syn("w:28:liquid", "furnace_bed", -36, "liquid steel", to="s:29-0.2")
syn("w:31:pressed", "impact_low", -27, "the press comes down")
# the two steels: one snap, then a long quiet tear
rec("w:37:ran+0.0", "clack_594451.mp3", -17, "the poured plate snaps", trim=[0.75, 1.15])
syn("w:37:ran+0.0", "impact_low", -25, "its weight")
# trains people know
rec("w:48:local-0.3", "rail.wav", -28, "the local you have taken", trim=[10, 15], to="s:49", fade_out=0.8)
# Durgapur's press; the officer's chair stays bare
syn("s:67+0.2", "impact_low", -30, "Durgapur's press")
# the page
syn("w:74:two", "stamp", -37, "256 goes on the page")
# the journey
rec("s:99", "rail.wav", -29, "the coach to your home town", trim=[30, 36], to="s:100", fade_out=0.8)
# the late umbrella
rec("s:115", "rain.wav", -27, "rain on an Indian street", to="s:117-0.2", fade_out=1.0)
syn("s:121", "impact_low", -30, "Durgapur sends the first")
syn("w:142:Eighty", "stamp", -37, "eighty thousand, written down")
# the platform: the rail comes back, slower in the ear because the music is thin
rec("s:158", "rail_slow.wav", -24, "it comes into your station", trim=[0, 17], to="s:160-0.2", fade_out=1.6)
Path("sound/sfx.json").write_text(json.dumps({"_why": "Made by sound/build_sfx.py. Ids 1-based, film timing.", "cues": C}, indent=1, ensure_ascii=False) + "\n")
print(len(C), "cues")
