#!/usr/bin/env python3
"""The brahmos-3d edit list: every film clip's span and pace, from the locked take's word frames (vo/timing.json).

Writes scripts/blender/brahmos_edl.json (read by brahmos_film.py --clip, on Modal or locally) and
projects/brahmos-3d/remotion/src/edl.json (the same list for the Remotion film). No frame is typed by hand: a span
starts and ends on a word (W), and `keys` pin a scene's own frame (its internal timeline) to the word that names it,
so the cap leaves on "throws", the ramjet lights on "lights" and the low path ends on "hundred and twenty".

Clip kinds: blender (a scene from brahmos_film.py, `shot` and optional `variant`, `keys` = [(film frame, scene frame)],
or `film_keys` for the h2 walk, whose schedule is written in film frames) and remotion (drawn or photographed in the
film itself: maps, the scooter photograph).

    python3 scripts/brahmos_edl.py
"""
import json
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
T = json.loads((ROOT / "projects/brahmos-3d/vo/timing.json").read_text())
WORDS = defaultdict(list)
for w in T["words"]:
    WORDS[w["s"]].append(w)
END = T["durationInFrames"]


def norm(t):
    return "".join(c for c in t.lower() if c.isalnum())


def W(s, word, nth=0, end=False):
    """the start (or end) frame of `word` in sentence s (0-based, as in vo/timing.json)"""
    seen = 0
    for w in WORDS[s]:
        if norm(w["w"]).startswith(norm(word)):
            if seen == nth:
                return w["endFrame"] if end else w["startFrame"]
            seen += 1
    raise SystemExit(f"no {word!r} in sentence {s}: {' '.join(x['w'] for x in WORDS[s])}")


def S(s):
    return T["sentences"][s]["startFrame"]


# the explaining shots' studio colours (owner, 6 DEC: the Telly look, mixed with our real flight shots), sRGB
TEAL, BLUE, SAFFRON, RED, SKY = (0.16, 0.64, 0.66), (0.20, 0.34, 0.78), (0.96, 0.56, 0.20), (0.86, 0.30, 0.30), \
    (0.22, 0.52, 0.80)


def clips():
    c = []

    def blend(name, shot, a, b, keys=None, variant="", **kw):
        c.append(dict(name=name, kind="blender", shot=shot, variant=variant, start=a, end=b, keys=keys or [], **kw))

    def drawn(name, what, a, b, **kw):
        c.append(dict(name=name, kind="remotion", what=what, start=a, end=b, **kw))

    # 1 the turn: launch, the climb and turn, the nose close up, the cap thrown off, the missile away
    a1 = S(2) - 6
    blend("c01_launch", "h1a", 0, a1, [(0, 44), (a1, 196)])
    a2 = S(3) - 4
    blend("c02_climb", "h1b", a1, a2, [(a1, 0), (W(2, "lying"), 214), (a2, 246)])
    a3 = S(7) - 6
    blend("c03_nose", "h1b", a2, a3, [(a2, 100), (W(5, "turns"), 214), (W(6, "throws"), 251), (a3, 292)],
          variant="close")
    a4 = S(8) - 6
    blend("c04_away", "h1b", a3, a4, [(a3, 262), (a4, 399)])
    # 2 the lid, the help hidden inside, the four rooms: one walk along the missile in the studio (film_keys)
    a5 = S(29) - 6
    L, LIP = 8.4, 7.85          # the drawn missile (brahmos_hero.L, X_LIP); rooms: seeker 6.75-7.85, warhead 5.80-6.75,
    hero = ((L + 2.3, 5.2, 2.2), (L * 0.52, 0, -0.2), 30)   # fuel 2.55-5.80, the chamber 0-2.55 (booster inside)
    cam = [(a4, (L + 1.15, 1.25, 0.40), (L - 0.25, 0, 0), 35),           # "that nose is a lid"
           (W(9, "mouth"), (L + 0.95, 0.75, 0.30), (L - 0.15, 0, 0), 35),  # "the mouth of an engine"
           (W(10, "mach"), (L + 1.7, 2.3, 0.9), (L - 1.0, 0, 0), 32),      # pulling back
           (W(11, "hidden"), *hero),                                       # "hidden inside it"
           (S(13) + 10, (L / 2, 9.6, 0.9), (L / 2, 0, 0.05), 30),          # "more than eight metres": side on
           (S(14) + 150, (L / 2 + 0.3, 9.4, 0.95), (L / 2 + 0.1, 0, 0.05), 30),
           (S(15), *hero),                                                 # "four rooms, front to back"
           (W(16, "seeker"), (7.95, 2.3, 0.95), (7.25, 0, 0), 35),
           (W(17, "brain"), (7.75, 2.15, 0.85), (7.2, 0, 0), 35),
           (W(18, "warhead"), (6.85, 2.3, 0.95), (6.25, 0, 0), 35),
           (W(19, "say"), (6.6, 2.2, 0.9), (6.2, 0, 0), 35),
           (W(22, "liquid"), (4.9, 3.5, 1.4), (4.1, 0, 0), 32),
           (W(22, "flying"), (4.2, 3.3, 1.3), (3.9, 0, 0), 32),
           (W(23, "back"), (2.4, 2.5, 1.05), (1.4, 0, 0), 35),
           (W(24, "booster"), (1.9, 2.25, 0.95), (1.25, 0, 0), 35),
           (W(25, "other"), (1.5, 2.35, 1.0), (1.2, 0, 0), 35),
           (W(26, "two"), (L * 0.45, 7.0, 2.5), (L * 0.45, 0, -0.1), 30),  # "two engines in one tube": wide
           (a5, (L * 0.52, 7.4, 2.7), (L * 0.48, 0, -0.1), 30)]
    cut = [(a4, L + 0.05), (W(12, "open"), L + 0.05), (S(13) - 10, LIP - 0.02), (W(16, "up"), LIP - 0.02),
           (W(16, "seeker") + 40, 6.75), (W(18, "behind"), 6.75), (W(18, "warhead") + 20, 5.80),
           (W(20, "longest"), 5.80), (W(22, "liquid") + 60, 2.55), (W(23, "and"), 2.55), (W(23, "part"), -0.05)]
    blend("c05_rooms", "h2", a4, a5, variant="walk", cam=cam, cut=cut,
          labels=[("seeker", "SEEKER AND GUIDANCE", W(16, "seeker"), S(18)),
                  ("warhead", "WARHEAD", W(18, "warhead"), S(20)),
                  ("fuel", "LIQUID FUEL", W(22, "liquid"), S(23)),
                  ("booster", "SOLID BOOSTER", W(24, "booster"), S(26)),
                  ("chamber", "RAMJET CHAMBER", W(24, "chamber"), S(26))],
          cars=[S(13), S(15)], bg=TEAL)
    # 3 the cone, the squeeze, the fire; then the same missile standing still, with nothing
    a6 = S(41)
    blend("c06_ramjet", "h3", a5, a6, [(a5, 0), (W(30, "cone"), 30), (W(31, "air"), 90), (W(33, "presses"), 150),
                                       (W(34, "reaches"), 420), (W(35, "fuel"), 570), (W(35, "burns"), 620),
                                       (S(36), 640), (S(38), 700), (a6, 899)], bg=BLUE)
    a7 = S(43)
    blend("c07_still", "h3", a6, a7, [(a6, 0), (a7, a7 - a6)], variant="still", bg=BLUE)
    a8 = S(45)
    blend("c08_scooter", "scooter", a7, a8, push=W(43, "push"), fires=W(44, "fires"), rolling=W(44, "rolling"),
          bg=SAFFRON)
    a9 = S(46)
    blend("c09_fast", "h5a", a8, a9, [(a8, 520), (a9, 520 + a9 - a8)])
    # 4 the handover: booster, burnout, the nozzle out, air in, the ramjet lit in the same chamber
    a10 = S(56)
    blend("c10_handover", "h4", a9, a10, [(a9, 0), (W(51, "burns"), 300), (W(51, "separates"), 340),
                                          (W(52, "chamber"), 360), (W(53, "fuel"), 430), (W(53, "lights"), 455),
                                          (S(54) + 300, 600), (a10, 779)])
    a11 = S(59)
    blend("c11_second", "h5a", a10, a11, [(a10, 0), (a11, a11 - a10)], second=[W(56, "count"), W(58, "counted", end=True)])
    # 5 INS Ranvir, 18 DEC 2008: the place on the map, then the dance again in three cuts
    a12 = W(61, "watched")
    blend("c12_ranvir", "globe", a11, a12, variant="ranvir", ranvir=W(60, "ranvir"), bay=W(60, "bay"),
          date=W(59, "eighteenth"), noon=W(60, "noon"))
    a13 = W(61, "turn")
    blend("c13_up", "h1a", a12, a13, [(a12, 96), (a13, 200)], hard=True)
    a14 = W(61, "and", 1)
    blend("c14_turn", "h1b", a13, a14, [(a13, 140), (a14, 226)], hard=True)
    a15 = S(62)
    blend("c15_go", "h1b", a14, a15, [(a14, 300), (a15, 300 + (a15 - a14) * 2)], hard=True)
    # 6 low and hidden: five metres over the sea, then the radar's horizon
    a16 = S(65)
    blend("c16_low", "h5a", a15, a16, [(a15, 1000), (a16, 1000 + a16 - a15)], five=[W(64, "five"), a16])
    a17 = S(72)
    blend("c17_radar", "h5b", a16, a17, [(a16, 32), (W(69, "thirty"), 387), (a17, 720)])  # r01: from the beam's first frame
    # 7 the price: thick air, then the two published ranges drawn over the curve
    a18 = S(77)
    blend("c18_air", "air", a17, a18, sea=W(74, "sea"), fifteen=W(74, "fifteen"), back=W(75, "pulls"),
          fuel=W(76, "burns"), bg=SKY)
    a19 = S(82)
    blend("c19_trade", "h5c", a18, a19, [(a18, 92), (W(79, "twenty"), 337), (W(81, "hide"), 723), (a19, 779)])
    # 8 one tube: the whole missile, the Philippines, the saying in three cuts, the speed and its price, the close
    a20 = S(83)
    blend("c20_tube", "h2", a19, a20, variant="hero",
          cam=[(a19, (8.4 + 2.6, 5.6, 2.4), (8.4 * 0.5, 0, -0.2), 30), (a20, (8.4 + 1.0, 6.4, 2.0), (8.4 * 0.48, 0, -0.2), 30)],
          cut=[(a19, -0.05), (a20, -0.05)], bg=RED)
    a21 = S(84)
    blend("c21_philippines", "globe", a20, a21, variant="philippines", coast=W(83, "coast"))
    a22 = W(84, "a", 1)
    blend("c22_rocket", "h4", a21, a22, [(a21, 40), (a22, 40 + (a22 - a21))], hard=True)
    a23 = W(84, "and")
    blend("c23_ramjet", "h4", a22, a23, [(a22, 560), (a23, 560 + (a23 - a22))], hard=True)
    a24 = S(85)
    blend("c24_cap", "h1b", a23, a24, [(a23, 150), (a24, 150 + (a24 - a23) * 0.6)], variant="close", hard=True)
    a25 = S(86)
    blend("c25_away", "h5a", a24, a25, [(a24, 300), (a25, 300 + a25 - a24)])
    blend("c26_close", "h3", a25, END, [(a25, 640), (END, 640 + (END - a25) * 0.12)], variant="thumbcam", bg=BLUE)
    return c


def main():
    c = clips()
    for x, y in zip(c, c[1:]):
        assert x["end"] == y["start"], (x["name"], y["name"])
        assert x["end"] > x["start"], x["name"]
    assert c[0]["start"] == 0 and c[-1]["end"] == END
    for k in c:
        ks = [f for f, _ in k.get("keys", [])]
        assert ks == sorted(ks) and (not ks or (ks[0] >= k["start"] and ks[-1] <= k["end"])), k["name"]
    out = {"fps": T["fps"], "duration": END, "clips": c}
    for p in (ROOT / "scripts/blender/brahmos_edl.json", ROOT / "projects/brahmos-3d/remotion/src/edl.json"):
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(out, indent=1) + "\n")
    for k in c:
        print(f"{k['name']:16s} {k['start']:6d}-{k['end']:6d} {(k['end'] - k['start']) / 60:5.1f} s  "
              f"{k.get('shot', k.get('what'))} {k.get('variant', '')}")
    n = sum((k["end"] - k["start"] + 1) // 2 for k in c if k["kind"] == "blender")
    print(f"{len(c)} clips, {END / 60:.1f} s; {n} Blender frames at 30 fps")


if __name__ == "__main__":
    main()
