#!/usr/bin/env python3
"""Source of word_map.md (PLAYBOOK §9.4): each row = sentences → base shot → word cutaways → idea level.
Run: python3 scenes/word_map_src.py > word_map.md   (reads vo/timing.json; cue words are resolved to their frame,
so every cutaway lands on its word; the cutaway itself starts 0.15 s earlier)."""
import json, re, sys
T = json.load(open("vo/timing.json")); S = T["sentences"]; W = T["words"]
norm = lambda s: re.sub(r"[^a-z0-9'-]", "", s.lower())
def cue(si, word, nth=1):
    s = S[si - 1]; key = norm(word.split()[0].split("#")[0])
    for w in W[s["w0"]:s["w1"] + 1]:
        if norm(w["w"]).startswith(key):
            nth -= 1
            if nth == 0: return f"{w['start']:.2f}"
    sys.exit(f"cue '{word}' not in sentence {si}: {s['text']}")
CH = {1: "Cold open: one summer day", 19: "Ch.1 The cliff", 49: "Ch.2 The machine built to stand still",
      94: "Ch.3 Two witnesses", 129: "Ch.4 The water battery", 165: "Ch.5 The night floor rises", 181: "Landing"}
# (first, last, base, [(cue word, picture)], level)
R = [
(1, 1, "**H3** (Remotion, real shots) split horizon (= thumbnail): 01#53 noon solar park left, 03#31 Kanti at blue hour right, the sun slides right; caption-free", [("noon", "white noon light blooms over the left half"), ("switch", "rows of panels on the left dim, one block after another (R: curtailment wipe, cyan → grey)")], "P"),
(2, 2, "H3 continues: the sunset wipe crosses the split; 03#31 boiler house glows on the right", [("dark", "dusk side lights up; first steel tick (motif sound)")], "F"),
(3, 5, "02#46 floating solar with a coal plant behind, one frame", [("country", "R: 'SAME COUNTRY' 44 px, lower left"), ("day", "→ 'SAME DAY'"), ("wires", "01#61 pylon line in the sun, push")], "P"),
(6, 6, "01#62 towers from below, slow tilt", [], "L"),
(7, 7, "R: **the clock motif** on the control-room desk: an analogue clock, hand at 6 AM, date card 21 MAY 2026", [("twenty-first", "date card flips in: 21 MAY")], "L"),
(8, 10, "R: clock hand sweeps to 3:45 PM; 01#13 control room wide behind it, defocused", [("quarter", "hand lands on 3:45"), ("ever", "R: record badge 'ALL-TIME HIGH'"), ("two", "counter '≈ 271 GW' (G34)"), ("held", "a drawn frequency trace runs flat and calm (no number on screen)")], "L"),
(11, 11, "R: the clock's hand becomes a price needle (motif)", [("price", "needle tip gets a ₹ tag")], "P"),
(12, 14, "R: **two bulbs on a wooden table** (challenger-1 look, drawn in Three.js, no AI image): 1 PM bulb dim, tag ₹1.56; 6:30 PM bulb lit, tag ₹10", [("exchange", "small label 'EXCHANGE PRICE, PER UNIT' (G35)"), ("one", "tag '₹1.56 · 1 PM'"), ("half#2", "tag '₹10 · 6:30 PM', second bulb glows (03#15 hand-bulb cut for 1 s)"), ("ceiling", "R: a ceiling line drops onto the ₹10 tag: 'PRICE CAP'")], "P"),
(15, 15, "03#28 city skyline at night; R: 61 windows outlined, 36 go dark one by one (G08)", [("thirty-six", "the 36 dark windows count up '36 of 61 evenings'"), ("April", "label 'APR–MAY 2026'")], "F"),
(16, 16, "03#1 the sun sinking into the horizon → 01#1 town lights at night", [("sunset", "on 'sunset' the sun touches the line"), ("midnight", "clock motif small, top-left: hand to 12")], "P"),
(17, 18, "03#31 coal plant at blue hour, boiler house lit, slow push", [("machine", "push begins"), ("still", "steel tick, silence under it"), ("bend", "R: the frame bows very slightly (lens warp 2%), then settles: the promise")], "F"),
(19, 19, "01#11 Grid Controller signboard → 01#13 national control room wide", [("control", "cut to the room on 'control'")], "L"),
(20, 21, "01#53 solar park at noon, aerial", [("eleven", "clock motif: 11:00 AM"), ("heavy", "01#59 panels close")], "L"),
(22, 25, "01#27 two operators at the wall → **R: the 'what the sun can't cover' graph** on a control-room desk screen (demand minus solar, 21 May, Grid-India data)", [("chair", "01#27 over-the-shoulder"), ("uses", "R: total demand line draws, grey"), ("left", "solar wedge fills in amber under it; the gap left over glows cyan"), ("cover", "label 'WHAT THE SUN CAN'T COVER' 44 px")], "P"),
(26, 26, "R graph: cursor runs to 11:15 AM, the cyan line's lowest point", [("quarter", "01#26 wall clock 11:15:45 (cropped to TIME + FREQ)"), ("lowest", "dot pulses at the low")], "L"),
(27, 27, "03#1 sunset → 05#149 sunset over a solar park", [("fall", "05#149 on 'fall'")], "F"),
(28, 29, "03#45 mother and child at home, warm evening", [("No", "hard cut on 'No.' (music beat)")], "F"),
(30, 31, "R-fan (Three.js): a white three-blade Indian ceiling fan turning on a whitewashed ceiling, tube-light glow → 01#3 AC panel '18'", [("fan", "fan on 'fan'"), ("neighbour", "01#3 AC on 'neighbour's'")], "L"),
(32, 33, "R graph: demand line stays flat; solar wedge collapses", [("stays", "demand line holds"), ("doesn't", "the amber wedge drains to zero")], "P"),
(34, 37, "**Set piece: the tide.** 03#28 skyline at night; R: dark water rises up the buildings as the cyan number climbs, windows lighting above the waterline", [("climbs", "water starts at street level"), ("eleven", "clock motif runs 11:15 AM → 10:45 PM"), ("eighty-three", "counter '+83 GW' (G36)"), ("tide", "water reaches the 10th floor"), ("half", "label '11.5 HOURS'")], "F"),
(38, 41, "R: two tides side by side on the same skyline, 2023 and 2026", [("Three", "left: water to '36 GW' (G07)"), ("seventy-four", "right: water to '74 GW'"), ("doubled", "right water overtops the left; steel tick")], "P"),
(42, 42, "01#52 two linemen under a tower at sunset", [("catches", "push in")], "F"),
(43, 44, "01#54 dam and powerhouse → 05#85 sun low over solar", [("Hydro", "01#54 on 'Hydro'"), ("dams", "01#55 dam"), ("ten", "label '+10 GW HYDRO' (G42)")], "L"),
(45, 48, "02#68 coal plant at night (caption cropped) → 03#31 boiler house lit", [("three-fourths", "R: a 4-slice ring on the plant, 3 slices amber '≈ 3/4 OF THE NIGHT' (G37)"), ("Thermal", "R label 'THERMAL'"), ("coal", "02#23 wagon tippler dumping coal"), ("machine", "03#31 push, steel tick")], "L"),
(49, 50, "03#23 Kanti plant aerial → 03#49 boiler pipe racks looking up", [("five", "label '≈ 500 MW UNIT'"), ("headers", "**H1** first glimpse: the header on the plant floor under a work lamp (ILLUSTRATION)"), ("boiler", "03#271 DCS boiler mimic")], "L"),
(51, 56, "02#31 plant across a still pond, locked off", [("Run", "R: four words land one per beat on the water: RUN STEADY / DAY AND NIGHT / FULL POWER / NEVER MOVE"), ("Never", "the pond is perfectly still; ticks stop")], "F"),
(57, 59, "R: the plant's output line on a drawing sheet under a work lamp: flat, then a noon dip and an evening climb", [("solar", "02#40 floating solar 1 s"), ("drop", "line dips at noon"), ("climb", "line climbs at sunset, fast")], "P"),
(60, 62, "R: the dip line with a floor gauge", [("forty", "dashed floor '40% (RULES)'"), ("fifty-five", "solid floor '55% (MOST UNITS)', the line bottoms out on it (G38)")], "P"),
(63, 65, "**H1** header under the lamp, slow dolly", [("grows", "steel expands (H1 scale pulse +2%, blue → orange)"), ("shrinks", "contracts, orange → blue"), ("both", "both, once more, faster; ticks")], "P"),
(66, 68, "03#244 control room → 03#246 shift engineer on a walkie-talkie", [("six", "clock motif 6:00 PM"), ("order", "03#246 on 'order'"), ("fire", "03#271 DCS boiler mimic, flame bars climbing (drawn overlay)")], "F"),
(69, 70, "**H1 hero (set piece):** the header goes blue-grey to dull orange, heat shimmer, ahead of the steam", [("steam", "R: cyan steam arrow lagging behind"), ("reheater", "label 'REHEATER STEEL' (G21)"), ("hotter", "orange races ahead of the cyan")], "P"),
(71, 76, "R: plant drawing sheet under the lamp; IGEF test-run report page on the desk (D: real page, one push)", [("flickered", "a drawn flame stutters (G20)"), ("acid", "flue-gas thermometer falls below a line 'ACID DEW POINT'"), ("bearing", "a bearing vibration trace grows")], "P"),
(77, 78, "Kishore line: 03#29 operators at the DCS, quiet", [("switch", "R: a big plant switch flips OFF on 'off'"), ("six", "and ON at 'six'")], "L"),
(79, 82, "**H1** push into one stub weld; fine bright lines (fatigue crack starts, ILLUSTRATION)", [("Ramagundam", "label 'NTPC RAMAGUNDAM STUDY' + map pin Telangana (official boundary)"), ("sixteen", "16 tick marks flash on the weld, one per cycle (G28)"), ("committee", "D: CEA meeting minutes page, line highlighted (G45)"), ("forty", "'40% < REPEATED SHUTDOWNS'")], "P"),
(83, 85, "03#32 Kanti crews, arms folded → 03#33", [("proud", "03#33 on 'proud'"), ("engineers", "02#14 engineers inspecting")], "F"),
(86, 88, "R: India map (official boundary) on the desk, three pins with load gauges", [("Dadri", "pin Uttar Pradesh, gauge to 40% 'JUNE 2018'"), ("Maithon", "pin Jharkhand, 36%"), ("Andal", "pin West Bengal, 32% (G19)")], "L"),
(89, 90, "R: a dial gauge 'FATIGUE' on the H1 header, needle creeping", [("meter", "needle visible"), ("focus", "rack-focus from the gauge to the weld (G22, G23)")], "P"),
(91, 93, "**H1** weld macro, hold", [("Fatigue", "one word, 64 px, centre-left: FATIGUE"), ("fight", "hard cut to black-desk: two document stacks slide in (ch.3 setup)")], "F"),
(94, 98, "R: plant output line for Shree Cement unit, 24 h loop", [("Shree", "label 'SHREE CEMENT, ≈ 150 MW'"), ("thirty", "line low by day, '30%'"), ("full", "line to 100% at night"), ("Every", "the loop repeats, day/night shading (G29)")], "P"),
(99, 99, "02#6 big coal plant aerial", [], "L"),
(100, 104, "**Witness 1, NTPC:** D: the CEA wear-and-tear report page on the control-room desk, NTPC's line highlighted", [("N-T-P-C", "02#11 NTPC plant"), ("six", "counter '692 TUBE LEAKS, SINCE FY22' (G13)"), ("fatigue", "highlight 'thermal fatigue'"), ("fifty-five", "'BELOW 55%: NOT POSSIBLE, NTPC'"), ("coal", "02#23 coal tippler"), ("excused", "D: CERC order page, 'exemption' highlighted (G44)")], "L"),
(105, 109, "**Witness 2, the CEA committee:** D: committee report cover → 03#67 engineers reading a drawing", [("Central", "label 'CENTRAL ELECTRICITY AUTHORITY'"), ("Farakka", "official India map, pin Farakka (West Bengal), label '39 YEARS'"), ("Jhajjar", "pin Jhajjar (Haryana) → push into C01 Jhajjar towers at dusk, '13 YEARS'")], "L"),
(110, 115, "D: the committee's findings page, lines highlighted as read", [("Neither", "both units' load lines never dip under 55%"), ("seventy", "R: a ring 70% split OLD AGE / POOR COAL / UPSETS (G27)"), ("established", "highlight 'could not be established' (G12)")], "L"),
(116, 119, "R: the two witnesses' pages side by side on the desk, a lamp between", [("Nobody", "lamp flickers; steel tick falters (motif)"), ("trials", "label 'CERC TRIALS: PENDING'")], "F"),
(120, 121, "01#53 solar park at noon, bright", [("shining", "sun flare"), ("sunshine", "hold")], "L"),
(122, 124, "01#69 panels → R: curtailment wipe across a solar park (panels go grey in blocks)", [("Grid-India", "D: Grid-India's line in the report, highlighted"), ("twenty-three", "counter '23 GW SWITCHED OFF' (G29)"), ("gas", "label 'GAS ≈ ₹12 / UNIT' (G46)")], "P"),
(125, 128, "**Set piece:** 05#15 Delhi at night (India Gate) → R: a quarter of Delhi's lights go dark as the number lands", [("twenty-four", "counter '24 GWh A DAY, MAY 2026' (G40)"), ("Delhi", "a quarter of the frame darkens"), ("Thrown", "cut to 02#40 floating solar in white noon; silence for the wasted sun")], "F"),
(129, 132, "05#3 Himalayan gorge → 05#26 Tehri lake", [("Yes", "music turns warm"), ("mountain", "05#26 on 'mountain'")], "F"),
(133, 136, "R: two lakes drawn on the plant sheet, a tunnel between", [("high", "upper lake"), ("pumps", "cyan arrows up (noon)"), ("evening", "amber arrows down through a turbine (05#103 spillway chute 1 s)")], "P"),
(137, 138, "R: an inverter battery under a home staircase grows into a mountain with a lake on top", [("inverter", "inverter battery appears"), ("water", "it fills with water")], "P"),
(139, 140, "R: India map (official boundary), pin Kurnool, Andhra Pradesh → S01 Sentinel-2 image of Pinnapuram, slow push to the two lakes (label SATELLITE IMAGE)", [("Pinnapuram", "label 'PINNAPURAM'"), ("one#2", "counter '1,680 MW' (G24)"), ("twenty", "'2025'")], "L"),
(141, 145, "map flies north → 05#9 Tehri dam aerial", [("Tehri", "05#9 on 'Tehri'"), ("Four", "05#70 ring in the cavern"), ("variable-speed", "05#119 banner 'INDIA'S 1st VAR SPEED PSP MACHINE SPINNING' (G25)"), ("fixed", "05#118 THDC engineers in the cavern"), ("four#2", "05#106 machine hall, units in a row (G26)")], "L"),
(146, 148, "**H2 hero (set piece):** reversible runner in a cavern, water up through it at noon", [("uphill", "runner turning, cyan flow up"), ("slows", "it slows"), ("stops", "it stops: one beat of silence carried by water sound"), ("other", "it turns the other way, amber flow down (ILLUSTRATION · SIMPLIFIED)")], "F"),
(149, 153, "R: photos of the real plants stacked on the desk, a count bar beside them", [("seven", "bar fills to '≈ 7.4 GW' (G32)"), ("Gujarat", "1.4 GW of it greys out 'DOES NOT PUMP'"), ("sixteen", "dashed bar '+16 GW BUILDING' (G16)")], "L"),
(154, 157, "R: California evening curve on the desk screen", [("California", "label 'CALIFORNIA'"), ("ten", "'10+ GW BATTERIES'"), ("twenty-eight", "the evening swing shrinks 28 → 10 GW (G48)")], "P"),
(158, 161, "R: India bar next to it; storage as water in a glass vs a bucket", [("two", "'2.7 GW BATTERIES' (G41)"), ("twenty-four", "glass '24 GWh A DAY'"), ("hundred", "bucket '≈ 130 GWh NEEDED' (EAC-PM, G41)")], "P"),
(162, 164, "05#95 machine under assembly → 05#120 scaffolding", [("long", "slow pull back")], "F"),
(165, 167, "P01 Pixabay server racks (ILLUSTRATIVE FOOTAGE)", [("machine", "push into the racks"), ("seven", "clock motif: 7:30 PM")], "L"),
(168, 170, "R: two clocks over the racks, NOON and 7:30 PM, the same power bar under both", [("same", "bars equal"), ("sleep", "rack lights blink on, steady hum")], "P"),
(171, 173, "D: Rajya Sabha reply page on the desk, line highlighted (G11, G50)", [("twenty-six", "counter '26.3 GW BY 2031-32'"), ("thirteen", "'13.56 GW (MARCH)'"), ("doubled", "bar doubles")], "L"),
(174, 178, "R: the same day graph: a flat cyan band (data centres) laid on top of the evening", [("renewable", "highlight 'renewable energy'"), ("noon", "the band sits on solar at noon"), ("seven", "at 7 PM the sun is gone"), ("Gone", "the solar wedge vanishes"), ("machines", "the band lands on the coal slice (OUR CALCULATION)")], "P"),
(179, 180, "02#6 coal plant aerial at dusk grade", [("three", "counter '300 GW, NEXT SUMMER' (G47)")], "L"),
(181, 181, "03#25–26 a man switches on the bulb at home", [("fan", "R-fan starts turning")], "F"),
(182, 185, "**H1** header climbing from blue to orange → **H2** Tehri runner → 01#1 town lights", [("climbing", "clock motif comes round toward 10:45 PM"), ("growing", "steel grows (H1 orange)"), ("Tehri", "**H2** water falling through the runner"), ("For", "01#1 town lights at night")], "F"),
(186, 187, "03#31 boiler house lit at blue hour, still", [("Power", "the saying, line 1, 44 px, centre-left"), ("nation", "line 2; the ticks settle")], "F"),
(188, 192, "R: the glass and the bucket again on the desk", [("yardstick", "label 'YARDSTICK'"), ("twenty-four", "glass '24 GWh A DAY'"), ("hundred", "bucket '≈ 130'"), ("summer", "'WATCH: NEXT SUMMER'S PEAK · CERC TRIALS'")], "P"),
(193, 196, "01#1 town lights at night, slow drift; the last 20 s keep the end-screen space clear", [("subscribe", "silent pill, lower left"), ("seven", "question, 44 px: 'AT 7 PM, WHAT DO YOU SWITCH ON FIRST?'")], "L"),
(197, 198, "03#31 plant at blue hour, fading", [("Stay", "sign-off; the last steel tick")], "F"),
]
print("# Word map · grid-7pm (4 DEC 2026)\n")
print("Times from `vo/timing.json` (enhanced take, 589.8 s; word-level, see `vo/timing.md`). Footage codes from")
print("`footage_index.md`; **H1–H2** Blender heroes, **H3** Remotion composite of two real shots (plan §8); **R:** Remotion/Three.js builds; **D:** a real document")
print("page on the control-room desk (plan §9). Cue time = the word's start; the picture lands 0.15 s before it.")
print("Idea level: L literal, P physical, F felt (§9.5). Generated by `scenes/word_map_src.py`: edit there.\n")
print("The film runs 9:50, not the plan's 12:30: chapters keep their order and share of time.\n")
done = set()
for a, b, base, cues, lvl in R:
    if a in CH: print(f"\n## {CH[a]} ({S[a-1]['start']:.1f} s)\n\n| # | t | Sentence | Base shot | Word cutaways (cue → picture) | Lvl |\n|---|---|---|---|---|---|")
    text = " ".join(S[i]["text"] for i in range(a - 1, b))
    def at(w):  # "word#2" = the second time the word is said in this row
        key, n = (w.split("#") + ["1"])[:2]; n = int(n)
        for i in range(a, b + 1):
            k = sum(norm(x["w"]).startswith(norm(key)) for x in W[S[i-1]["w0"]:S[i-1]["w1"]+1])
            if k >= n: return cue(i, key, n)
            n -= k
        sys.exit(f"cue '{w}' not found in sentences {a}-{b}")
    cs = "<br>".join(f"*{w.split('#')[0]}* @{at(w)} → {p}" for w, p in cues)
    rng = f"{a}" if a == b else f"{a}–{b}"
    print(f"| {rng} | {S[a-1]['start']:.2f} | {text} | {base} | {cs} | {lvl} |")
    done.update(range(a, b + 1))
miss = [i for i in range(1, len(S) + 1) if i not in done]
print(f"\n_Sentences covered: {len(done)}/{len(S)}" + (f"; missing {miss}_" if miss else "_"))
