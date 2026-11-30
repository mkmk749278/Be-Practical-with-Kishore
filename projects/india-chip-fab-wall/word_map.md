# Word map · India's ₹91,000 Cr Chip Fab. Why Only 28 nm? (PLAYBOOK §9.4, §9.5)

The whole film, S0–S192 (0:00–10:14). Times come from the locked audio (`vo/timing.json`, `semi_enh_master.wav`,
lock `2a9df94b7c60`, 614.01 s, enhanced takes, mid-roll ask cut; **approved by the owner 30 NOV 2026**). `S#` =
sentence id. The base shot carries the sentence; `→ word` = a cutaway or a new element landing on that word
(cutaways start 0.15 s before, `pre()`). Idea level: **L** literal, **P** physical, **F** felt; every turn and payoff
is P or F. Scenes never type a frame: every cue is `s0`/`w0` from the lock.

**Sources** (✔ in hand, ⏳ asked for, see `review/footage_check.md`):
**H1** Blender hero 1, the wafer in the amber bay, crane down and push in (`chip_hero.py --shot wafer`, 0–239) ✔ script ·
**H1T** the thumbnail plate (wafer upright in its edge-grip stand, the violet wall on the right) ✔ script ·
**H2** the EUV source, tin drop, pre-pulse 110, main pulse 150 (`--shot euv`, 0–269) ✔ script ·
**H3** the 193 nm lens, its water film, the stage stepping at 40/90/140/190 (`--shot duv`, 0–209) ✔ script ·
**T** Three.js in Remotion (T-phone the teardown; T-mirror the EUV light path; T-fabs fabs rising on the salt flat) ·
**R** Remotion drawing on a physical base (the steel bench, a document laid on it with one move; the official India map) ·
clips ✔ **CAR** car_dashboard 36079508 · **PCB** circuit_board_macro 3866849 · **CLEAN** cleanroom_robotics 32386615
(foreign plant: right third cropped, ILLUSTRATIVE FOOTAGE, never under a line naming an Indian plant) · **HOSP**
hospital_equipment 3197670 · **RADAR** rotating_radar 32067530 · **TUBE** tube_light_lowangle 9945033 ·
stills ✔ **AMBER** amber_litho_cleanroom (UCL) · **LENS** asml_lens · **FREIGHT** asml_freight_containers · **EUVTOOL**
doe_euv_tool (LLNL) · **LVM3** isro_lvm3_launch · **LROC** nasa_lroc_chandrayaan3 · **ADITYA** aditya_l1_esa (background
only) · ⏳ **DC** datacenter_racks 7140928 · **SOC** processor_leds 7141174 · **BUILD** warehouse_construction 33893537 ·
**DUSK** power_lines_sunset 6136604 · **PYLON** pylon_below 31971852 · **SOLDER** phone_repair_solder 7030718 ·
**REPAIR** repair_young_man 6755160 · **INK1** calligraphy_ink 3826741 · **INK2** brush_strokes_close 7235105 · **INK3**
ink_on_paper 10527007 · YouTube spans (owner's Termux, thumbnails first): **YT-ISRO** control room at touchdown 23 AUG
2023 · **YT-SCL** SCL Mohali · **YT-MIC** Micron Sanand · **YT-DHO** Tata Dholera construction · **YT-KAY** Kaynes Sanand.
**Fallback rule:** if a ⏳ item does not come, the row's R/T alternative (named in the row) is built instead; no row
waits on a single source.

**Labels:** ILLUSTRATION on H1, H1T, H2, H3 and every T/R of a real machine; SIMPLIFIED as well on H2 (the drop is
enlarged); "OUR DEPICTION · UV IS INVISIBLE" on the first violet light (S0) and again at S70 and S89; ILLUSTRATIVE
FOOTAGE on CLEAN and any stand-in; OUR CALCULATION on S123 and on the hair ratio (S8). Every number on screen is a
`claims.csv` row.

## Art direction
The fab's own colours (`remotion/src/theme.ts`): bay amber is the base and the accent (the counters, what the voice
points to, the chips the thick beam prints); **violet only for the scanner's light**, never on a label or chart; the red
of 7 FEB 1989 only in ch.2; Dholera's salt in pale `salt`. Documents lie on the steel bench under amber light with one
push, never a sway (plan §9). The motif: the scanner's beam and its soft **tick** (the stage stepping die to die), mixed
low under the voice, always between words, never on one.

## Cold open · The wall (0:00–0:49)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 0 | 0:00.0 | "This is what India's first big chip factory will make, and it stops at a wall called twenty eight nanometres." | First frame = the thumbnail's subject: the patterned wafer in the amber bay, the crane down begins (H1 0→) → "stops": the push slows to a stop on the die grid, the tick → "a wall": a sheer violet wall of light rises behind the wafer (H1T plate, the wafer now upright, one dissolve) → "twenty eight nanometres": **28 nm** lands ≥ 90 px, amber, on its bench base; tag OUR DEPICTION · UV IS INVISIBLE | H1 · H1T · R | L→F |
| 1 | 0:07.1 | "The chip that thinks inside the newest phone in your hand is printed far finer than that." | SOC (a processor's LEDs waking) → "in your hand": a phone on the steel bench, its back lifting, the processor lit amber (T-phone, first pose; no modelled hand) → "far finer": the 28 nm block shrinks to a sliver beside it | SOC ⏳ (else T-phone only) · T | P |
| 2 | 0:12.3 | "Not in India." | T-phone holds; the lit processor gets a small tag: MADE IN TAIWAN · 3 nm (C-row with S30), the light on it goes cool | T | F |
| 3–4 | 0:13.4 | "India has approved more than one lakh sixty four thousand crore rupees of chip plants." "Twelve of them." | The official India map on the bench (R): the counter **₹1,64,000+ Cr** climbs on "one lakh… crore" → "Twelve": twelve plots light one by one in their states (Gujarat, Assam, UP, Odisha, Punjab…), a soft tick each | R map | P |
| 5 | 0:19.6 | "And not one, I promise you, is built to print that chip." | the twelve lights hold; the 3 nm processor slides in at the right edge and every plot's light stops short of it, none reaches | R | F |
| 6–8 | 0:23.7 | "Pull one hair from your head." "It is about eighty thousand nanometres wide." "So we are talking about lines thousands of times thinner than your hair." | a single dark hair laid across the H1 wafer, push in (H1 frames 120–239 under a composited hair, R) → "eighty thousand": counter **80,000 nm** → "thousands of times thinner": the camera dives along the hair; beside it, lines finer than dust appear on the die grid, tag OUR CALCULATION | H1 · R | P |
| 9–11 | 0:32.1 | "You might ask me, Kishore, is it money?" "Is it talent?" "Both matter." | a stack of ₹ notes on the steel bench (R) → "talent": AMBER (a researcher at a microscope in the amber cleanroom) → "Both matter": both images side by side on the bench, equal weight | R · AMBER | L |
| 12–13 | 0:36.8 | "But under both sits one fact of physics." "The colour of light." | the bench tilts down below both pictures to H3's lens from below, dark → "The colour of light": the violet beam switches on through the lens, the first real tick | H3 | F |
| 14–15 | 0:41.3 | "By the end, you'll see the one machine in the world that makes the finer colour." "And you'll see why the old light is not the end of India's story." | EUVTOOL (the real tool, a technician in a clean suit), one push → "the old light": LVM3 lifting off (the payoff of ch.5, seen first here, 1.5 s), the amber chips flying up with it | EUVTOOL · LVM3 | P |

## Chapter 1 · The floor plan (0:49–1:43)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 16 | 0:49.4 | "So where did all that money go?" | chapter card "THE FLOOR PLAN" laid on the bench; the ₹1,64,000 Cr block from S3 lowered in | R | L |
| 17 | 0:51.4 | "Let's open your phone and follow it, chip by chip." | **Set piece starts:** T-phone on the bench, the back lifts away (one way), the board inside | T | P |
| 18–20 | 0:54.8 | "Of the twelve plants, one prints silicon." "Two make special chips for power and for displays." "Nine are packaging plants." | the twelve plots from S3 sort into three rows on the bench: **1** prints silicon (a wafer icon on its base, Dholera) → **2** power and displays → **9** packaging; the counts land on their words | R | P |
| 21 | 1:02.7 | "They take wafers made elsewhere, cut them, test them, and seal them into the small black chips you see on a circuit board." | each verb its own picture: a wafer arrives in a box (FREIGHT) → "cut": the wafer's die grid splits along its scribe lines (H1 still, R cut lines) → "test": a probe tick on each die → "seal": dies drop into black packages → "circuit board": PCB macro | FREIGHT · R · PCB | P |
| 22–24 | 1:09.9 | "How many are running today?" "Five." "And all five are packaging plants." | the twelve plots; seven dim → "Five": five stay lit, **5** ≥ 44 px → "all five are packaging": all five sit in the packaging row | R | P |
| 25–26 | 1:14.5 | "Is that nothing?" "No." | YT-KAY (Kaynes Sanand floor, people at work) → "No": hold on a worker's hands | YT-KAY ⏳ (else YT-MIC) | F |
| 27 | 1:16.1 | "In Sanand, Gujarat, Micron's plant now packs memory chips, and the government says that memory is meant for data centres and mobile phones." | YT-MIC (Micron Sanand cleanroom staff, PIB) → "Sanand, Gujarat": map pin on the official map → "data centres": DC racks → "mobile phones": back to T-phone, the memory chip glows amber | YT-MIC ⏳ · R map · DC ⏳ · T | L |
| 28 | 1:24.5 | "So some of the chips in your phone can now be packed in India." | T-phone: the memory chip lifts out on its own and gets its tag **PACKED IN SANAND, GUJARAT** | T | P |
| 29 | 1:27.7 | "But the brain of your phone is different." | T-phone: the camera moves past the memory to the processor at the board's centre | T | P |
| 30 | 1:30.0 | "MediaTek's flagship processor, the Dimensity nine thousand four hundred, is built on T-S-M-C's three nanometre process." | the processor lifts out → "Dimensity nine thousand four hundred": its name on the die face (no logo, plain type) → "T-S-M-C's three nanometre": tag **TSMC · 3 nm · TAIWAN** | T | L |
| 31–32 | 1:37.2 | "And the one plant among the twelve that prints silicon, at Dholera?" "It tops out at twenty eight." | the "prints silicon" row from S18; the map zooms to Dholera on the Gulf of Khambhat → "twenty eight": **28 nm** stamped beside **3 nm**, the gap between them drawn as a bench-length ruler | R map · R | P |

## Chapter 2 · One step behind, once (1:43–3:13)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 33–34 | 1:42.8 | "Now, some of you are thinking, we have been here before." "You are right." | chapter card "ONE STEP BEHIND, ONCE"; YT-SCL (the SCL Mohali campus) fades up under it | YT-SCL ⏳ (else AMBER) | L |
| 35 | 1:46.8 | "In the nineteen eighties, a government chip plant at Mohali, in Punjab, was climbing fast." | YT-SCL → "Mohali, in Punjab": the official map, Punjab lit, Mohali pinned → "climbing fast": a step line climbs on the bench, **1980s** | YT-SCL ⏳ · R map | P |
| 36 | 1:52.1 | "Its engineers were only one generation behind the best fabs in the world." | the step line: SCL's step sits one step below the world's best, the single gap lit amber | R | P |
| 37 | 1:56.3 | "Taiwan's T-S-M-C had barely begun." | a small step on the far right, **TSMC · 1987**, just beginning | R | L |
| 38 | 1:59.0 | "Then came the night of the seventh of February, nineteen eighty nine." | the step line goes dark; the tick stops (silent from here to S59); **7 FEB 1989** in mono | R | F |
| 39 | 2:02.6 | "At eleven forty, the sky over Mohali turned red." | **Signature 3:** a fab hall silhouette at night, its sky turning red on "red" (archive front page if licensed, else Remotion, ILLUSTRATION); **11:40 PM**; 3.0 s room-tone pause after: the red holds and breathes no motion but the slow push | R (ILLUSTRATION) | F |
| 40 | 2:08.6 | "Fifteen fire engines." | fifteen small red lights cross the dark road toward the hall, one way, counted **15** | R | P |
| 41–42 | 2:10.3 | "By morning, the plant was burnt out." "The damage was put at seventy five crore rupees." | grey dawn over the same hall, smoke → "seventy five crore": **₹75 Cr** on the bench, one push | R | F |
| 43–45 | 2:15.8 | "When did it make chips again?" "Only in nineteen ninety eight." "By then, the world had moved on." | a calendar leaf on the bench turns 1989 → **1998** (nine leaves, one way) → "moved on": the step line from S36 returns: the world's step is now far above, out of frame | R | P→F |
| 46–48 | 2:21.5 | "That plant, S-C-L Mohali, still works today." "Hold on to that." "We will come back to it." | YT-SCL today (people at work) → "Hold on": the frame freezes softly into a photo laid on the bench, a small amber pin in its corner (the callback mark for S155) | YT-SCL ⏳ | F |
| 49 | 2:27.2 | "Now let me take you to Dholera, on the flat salt land of Gujarat." | **Signature 3 match-cut:** the red sky of 1989 dissolves into Dholera's flat salt land at dawn → "Gujarat": the official map pin | YT-DHO ⏳ (else BUILD) · R map | F |
| 50–51 | 2:31.2 | "Ninety one thousand five hundred crore rupees." "Fifty thousand wafers a month, once it is full." | YT-DHO crews at work → **₹91,500 Cr** → "Fifty thousand wafers": the H1 wafer multiplies into a stack on the bench, counter **50,000 / MONTH** | YT-DHO ⏳ · H1 · R | P |
| 52 | 2:37.3 | "Tata says it will start with ninety and fifty five nanometres, then move to twenty eight." | three steps on the bench: **90 nm** → **55 nm** → **28 nm**, each lands on its word | R | P |
| 53–54 | 2:42.9 | "Its partner from Taiwan, P-S-M-C, calls that normal." "Start with the older nodes, it says, and go step by step." | the PSMC line as a document on the bench (quote verbatim, C08), one push → "step by step": the three steps light in order | R doc | L |
| 55 | 2:50.2 | "The minister now says commercial production should begin in the middle of twenty twenty eight." | the calendar leaf turns to **MID-2028** | R | L |
| 56 | 2:55.1 | "More than two hundred Tata staff have already gone to Taiwan to learn how to run it." | Tata staff at PSMC (Gemini's lead, if licensed) else CLEAN (labelled) → **200+** counter | ⏳ · CLEAN | P |
| 57–59 | 3:00.0 | "And there is one more thing a fab needs, every second, for years." "Steady power." "Remember that too." | CLEAN's lights at the ceiling → "Steady power": PYLON from below, the line humming; 3.0 s room-tone pause, the push carries it → "Remember": a small amber pin like S47's (callback for S179) | CLEAN · PYLON ⏳ | F |
| 60–61 | 3:07.1 | "In the late nineteen eighties, the gap was one step." "Today, it is a different kind of light." | the step line, one step gap → "different kind of light": the gap is not a step any more but a violet light (H3 beam) behind the line | R · H3 | F |

## Chapter 3 · The colour of light (3:13–5:58)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 62 | 3:12.8 | "So why can't Dholera simply print finer?" | chapter card "THE COLOUR OF LIGHT" | R | L |
| 63–64 | 3:15.5 | "Imagine you are standing in a photo studio." "A chip is a photograph." | a photo studio's lamp and lens on the bench (R) → "photograph": the print under the lamp is the die grid | R | P |
| 65 | 3:19.8 | "Light shines through a pattern of the circuit, and a lens makes the picture small." | LENS (the real ASML lens in a hand) → "pattern": a mask plate with the circuit (R) → "lens makes the picture small": the pattern shrinks through the lens onto the die (R) | LENS · R | P |
| 66 | 3:24.1 | "Then it falls on a wafer, coated with a chemical that changes wherever the light lands." | H3 push in along the axis; the beam meets the wafer; tick → "changes": the lit die turns a shade darker | H3 | P |
| 67–69 | 3:29.6 | "But light is like a paint brush." "Can you draw a line much thinner than your brush?" "You cannot." | INK2 a thick brush loaded with ink → "thinner than your brush": a single stroke on paper is as wide as the brush → "You cannot": the stroke ends, the brush lifts | INK2 ⏳ (else R brush on paper) | P |
| 70–71 | 3:35.2 | "Dholera's kind of machine uses ultraviolet light, a colour your eyes cannot see." "Its wavelength is one hundred and ninety three nanometres." | H3 the violet beam (tag OUR DEPICTION · UV IS INVISIBLE) → "one hundred and ninety three": **193 nm** in amber | H3 | L |
| 72 | 3:43.8 | "It even shines through a thin film of water to make the picture sharp." | H3 close on the water film between lens and wafer, the meniscus catching light | H3 | P |
| 73 | 3:47.8 | "In one pass, the best of these machines draws lines as fine as about thirty eight nanometres." | H3 the stage steps (tick); one line drawn across the die → **~38 nm** with "IN ONE PASS" | H3 · R | P |
| 74–75 | 3:54.1 | "You might ask me, Kishore, then how is twenty eight even possible?" "Here is the secret." | the 28 nm and 38 nm tags side by side on the bench, the 28 smaller than the line it should be | R | P |
| 76 | 3:59.4 | "Twenty eight nanometres is a name, not a ruler." | the 28 nm tag turns over like a name plate; under it a ruler slides away | R | F |
| 77 | 4:02.6 | "Intel itself says the industry stopped matching these names to the real size of the transistor many years ago." | Intel's statement as a document on the bench (verbatim, its row), one push | R doc | L |
| 78 | 4:08.9 | "Think of the name as a generation, like the model year on your car." | CAR (the cluster waking) → "model year": a plain badge **2026** lands on the dash | CAR | P |
| 79–80 | 4:12.6 | "So what about the newest phone chips?" "With the same thick brush, you go over the same layer again." | **Set piece 1, the brush:** INK1 the thick brush on paper writing one small letter "क" | INK1 ⏳ (else R brush) | P |
| 81–83 | 4:19.4 | "Two strokes." "Three strokes." "Four." | each word one stroke; under each stroke, H3's stage steps once more; the tick doubles, triples; a cost counter on the bench ticks up ₹ per stroke | INK1 · H3 · R | P |
| 84 | 4:21.3 | "T-S-M-C and Intel have both made seven nanometre chips this way, without the newest machine." | the finished small letter; **7 nm · WITHOUT EUV** | INK1 · R | L |
| 85–87 | 4:27.2 | "But every extra stroke takes more time." "It costs more money." "And every stroke is one more chance to spoil the wafer." | a clock hand sweeps on the bench → "money": the ₹ counter jumps → "spoil the wafer": one die on the H1 grid goes dark red (fail colour) | R · H1 | F |
| 88 | 4:35.0 | "Or you change the brush." | the thick brush is laid down; a fine brush is picked up | INK3 ⏳ (else R) | P |
| 89–91 | 4:36.9 | "The newest chips in your phone are printed with extreme ultraviolet light." "Thirteen point five nanometres." "About fourteen times finer than Dholera's light." | T-phone's 3 nm processor → "extreme ultraviolet": a thinner violet beam (tag OUR DEPICTION) → **13.5 nm** → "fourteen times finer": the 193 nm beam and the 13.5 nm beam side by side, 14 thin beams fitting in the thick one | T · R | P |
| 92–94 | 4:46.4 | "Who makes this machine?" "Only one company in the world." "A-S-M-L, from the Netherlands." | EUVTOOL (the real tool and the technician) → "Only one": **1** → "Netherlands": FREIGHT (ASML containers on trucks in Tainan) | EUVTOOL · FREIGHT | L |
| 95–98 | 4:52.4 | "And here is the trouble." "This light is swallowed by air." "It is swallowed by glass." "So there can be no lens at all." | T-mirror: a violet beam leaves its source → "air": it fades to nothing in a few centimetres → "glass": a glass block, the beam stops at its face → "no lens": the H3 lens from ch.3 is lifted out of the path | T | P |
| 99 | 4:59.6 | "The whole machine is a vacuum, and every turn of the light is made by a mirror." | T-mirror: the air is pumped out (a pressure needle to zero), the beam now bounces mirror to mirror, one way along the path | T | P |
| 100–101 | 5:04.6 | "How do you even make such light?" "Picture this with me." | H2 opens: the EUV vessel cutaway, the camera's left-to-right track begins; vacuum hum | H2 | F |
| 102 | 5:07.7 | "A tiny drop of melted tin falls through the vacuum." | **Signature 1:** H2 the tin drop falls (0–110), tag ILLUSTRATION · SIMPLIFIED (the real drop is tens of micrometres) | H2 | P |
| 103–105 | 5:11.4 | "A laser hits it twice." "The first shot spreads it out." "The second turns it into a plasma about two lakh twenty thousand degrees hot." | H2: the double snap of the laser → "first shot": pre-pulse 110, the drop flattens → "second": main pulse 150 bursts into white-violet plasma (frame 150 lands on "second") → **2,20,000 °C** | H2 | P |
| 106 | 5:20.8 | "That is nearly forty times hotter than the surface of the sun." | the sun's surface (R, a warm disc) beside the plasma; **40×** | R · H2 | P |
| 107 | 5:24.8 | "And the machine does this up to fifty thousand times every second." | H2 the next drop enters; the burst repeats as a blur of light; counter **50,000 / SECOND**; 3.0 s room-tone pause, the track carries it | H2 · R | F |
| 108 | 5:31.8 | "The mirrors come from the German optics maker Zeiss." | T-mirror: the dished collector mirror catches the light | T | L |
| 109–110 | 5:35.1 | "Imagine you blow one of them up to the size of Germany, which is about the size of Rajasthan." "Its tallest bump would be a tenth of a millimetre." | the mirror grows until its rim is the outline of Rajasthan on the official map → "tallest bump": a single bump on the map, beside a grain of salt, **0.1 mm** | T · R map | P |
| 111 | 5:43.6 | "In May this year, A-S-M-L signed an agreement with Tata to support Dholera." | the ASML–Tata agreement as a document (or its PIB photo), one push; **MAY 2026** | R doc | L |
| 112–114 | 5:48.6 | "Which machines?" "That has not been made public." "So I will not guess." | the document's line about machines is blank on the page → "I will not guess": the page is laid down | R doc | F |
| 115–116 | 5:53.0 | "A thick brush can write small letters." "It just pays for every stroke." | **The saying:** INK1's four-stroke letter "क" from S83, beside it the ₹ counter, the tick, the brush laid down; the saying in type ≥ 44 px, lower third, on its base | INK1 · R | F |

## Chapter 4 · Then buy one (5:58–7:26)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 117–119 | 5:57.7 | "Fine, you say." "Then buy the finer brush." "If you have the money, build the best fab at once." | the brush shot carries through the turn (no cut on the join) → chapter card "THEN BUY ONE" → "build the best fab": T-fabs: the salt flat, one fab rises | INK1 · T | P |
| 120 | 6:04.2 | "Let's look at the bill, line by line." | a long bill unrolls on the bench (R); the silent SUBSCRIBE pill 3.5 s lower left, on its base | R | L |
| 121 | 6:06.6 | "One estimate, by the research firm I-B-S, puts a two nanometre fab of Dholera's size at about twenty eight billion dollars." | the bill's first line: **2 nm fab · US$28 bn (IBS)**; T-fabs: a tall block rises | R · T | L |
| 122–123 | 6:14.7 | "Dholera costs about eleven billion." "So one fab at the very edge is about two and a half Dholeras." | Dholera's block **US$11 bn** beside it → "two and a half Dholeras": two and a half Dholera blocks stack to the 2 nm block's height; OUR CALCULATION | T · R | P |
| 124–125 | 6:21.7 | "And what does each wafer from such a fab cost?" "About thirty thousand dollars, by one report." | the H1 wafer on the bench, a price tag **US$30,000** hung on its edge-grip stand | H1T · R | P |
| 126 | 6:27.5 | "Would you learn your trade on wafers that cost that much?" | one die on that wafer goes dark (the S87 spoil); the tag stays | H1 · R | F |
| 127–128 | 6:30.7 | "Then there is the road China took." "Without the newest machine, China's S-M-I-C made seven nanometre phone chips with the old light, stroke after stroke." | a road on the bench map forks; one branch labelled **SMIC · 7 nm · DUV** → "stroke after stroke": the brush strokes from S81–83 run fast, ×4 | R · INK1 | P |
| 129–130 | 6:40.4 | "Engineers who took those chips apart said it works." "But it takes longer to make each wafer, and fewer chips probably come out good." | SOLDER (a phone opened on a repair bench) → "longer": a clock on the bench → "fewer chips… good": the die grid, several dies go dark; tag ESTIMATES · ATTRIBUTED | SOLDER ⏳ (else T-phone) · R | P |
| 131 | 6:48.9 | "It is a road you take when you have no other road." | the forked road: every other branch closes, only the long one remains | R | F |
| 132–135 | 6:52.1 | "And some say India should not take any road at all." "In twenty twenty four, the former R-B-I governor, Raghuram Rajan, gave a warning." "With every nation chasing chips, he said, it would be a ruinous race to get into now." "He also said chip making is not a labour intensive industry, when jobs are our most important challenge." | the road's start, no step taken → "Raghuram Rajan": his words as a document (verbatim, C36; no photo of the man, no imitation) → "ruinous race": the phrase underlined in amber as it is said → "jobs": the second quote line | R doc | L |
| 136–137 | 7:12.8 | "That is a fair warning." "You and I should hear it." | the document lies on the bench; the camera holds, still moving one way | R doc | F |
| 138–140 | 7:16.2 | "But notice what P-S-M-C advised." "Begin with the older nodes." "Go step by step." | the PSMC line from S53 returns → the three steps **90 → 55 → 28** light in order | R | P |
| 141 | 7:22.0 | "So Dholera starts where every mistake costs you less." | YT-DHO / BUILD: the salt flat, the first fab; one spoiled die on a 90 nm wafer and its small ₹ tag | YT-DHO ⏳ · R | F |

## Chapter 5 · Where thick light rules (7:26–8:48)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 142–143 | 7:25.9 | "So is the old light useless?" "Here is what surprised me, and it may surprise you." | chapter card "WHERE THICK LIGHT RULES"; the thick violet beam of H3, the tick returns, steady | R · H3 | F |
| 144–146 | 7:31.6 | "The United States Commerce Department surveyed its own chip industry." "It found that most chips in defence, aerospace, medical, industrial and automotive use are larger than ninety nanometres." "Larger than ninety." | the Commerce survey's page on the bench (C32), one push → each sector lands on its word as a small object on the bench (a shell, a satellite, a stethoscope, a gear, a car key) → **> 90 nm** | R doc · R | P |
| 147–148 | 7:46.1 | "And where does Dholera open?" "At ninety." | the three steps; **90 nm** lights alone, the same number | R | F |
| 149–153 | 7:49.0 | "Think about the car you drive." "The machines in your hospital." "The radar on a navy ship." "Do most of their chips need the thinnest brush?" "No." | CAR → HOSP → RADAR, each on its word; the thick beam prints amber chips that fly into each (R overlay) → "No": the fine brush is laid aside | CAR · HOSP · RADAR · R | P |
| 154 | 7:57.6 | "And India has been printing chips like these all along." | the amber pin from S47 lights up on SCL's photo | R | F |
| 155 | 8:01.0 | "Do you remember S-C-L Mohali, the plant that burned?" | the 1989 red sky from S39 for 1 s, then YT-SCL today | R · YT-SCL ⏳ | F |
| 156 | 8:04.3 | "Its Vikram processor flies in Isro's launch vehicles." | LVM3 lifting off; callout **PROCESSOR FROM SCL MOHALI, PUNJAB**; the amber chip flies up with it | LVM3 · R | P |
| 157–158 | 8:07.9 | "There is more." "When Chandrayaan three's lander went to the moon, it carried an Indian made camera chip." | YT-ISRO the control room on 23 AUG 2023, people at work → "the moon": LROC, the lander on the Moon (NASA LRO) → "camera chip": tag INDIAN-MADE CAMERA CHIP | YT-ISRO ⏳ · LROC | P |
| 159 | 8:14.0 | "And Aditya L one, watching the sun, uses radiation hardened chips developed at Mohali." | the warm sun disc from S106 → ADITYA as background → tag **DEVELOPED AT MOHALI** | R · ADITYA | P |
| 160 | 8:19.6 | "Industry estimates say nearly one in five of the world's chip design engineers works in India." | five figures at five desks on the bench; one is lit, **1 IN 5**; then REPAIR / design-floor stand-in | R · REPAIR ⏳ | P |
| 161 | 8:25.3 | "And the second phase of the mission, one lakh twenty seven thousand five hundred crore rupees, puts chip design first." | **₹1,27,500 Cr** block on the bench; its first slice labelled DESIGN | R | L |
| 162 | 8:32.2 | "Now the honest part, because you deserve it." | the bench is cleared to one empty sheet | R | F |
| 163 | 8:34.9 | "Tata says Dholera will make power management chips, microcontrollers and display drivers." | three amber chips on the sheet, each landing on its word with its plain name | R | L |
| 164–166 | 8:40.6 | "Who has signed to buy them?" "Its first partners have signed memoranda of understanding." "Those are promises, not wafers." | an MoU page on the bench → "promises, not wafers": the page beside an empty wafer box | R | F |

## What it means (8:48–9:27)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 167 | 8:48.0 | "So what does this mean for you and me?" | the viewer's life: T-phone on the bench, whole again | T | F |
| 168–169 | 8:50.5 | "India already puts the phone together." "The smartphone in your pocket was India's top export in twenty twenty five." | SOLDER / REPAIR hands at an Indian assembly bench → "top export": tag **INDIA'S TOP EXPORT · 2025** | SOLDER ⏳ · R | L |
| 170 | 8:57.1 | "India now packs the memory." | the memory chip from S28, PACKED IN SANAND, GUJARAT | T | P |
| 171 | 8:59.1 | "And from twenty twenty eight, if the promise holds, India prints the chips that do not need the thinnest light." | the calendar leaf to **2028** → the thick beam prints amber chips (H3) → "if the promise holds" in small type | R · H3 | P |
| 172 | 9:05.5 | "Most of the letters you and I need are not small." | the brush's big letter "क" on paper, whole | INK1 | F |
| 173–175 | 9:08.5 | "T-S-M-C is already printing at two nanometres." "Dholera will start at ninety." "That is the honest measure, so you can judge for yourself." | **The yardstick** on the bench: **TSMC · 2 nm** and **DHOLERA · 90 nm**, a ruler between them, laid down for the viewer | R | P |
| 176 | 9:18.7 | "The date for you to watch is the middle of twenty twenty eight, the first commercial wafer out of Dholera's door." | the calendar **MID-2028**; the H1 wafer from the open, now in its edge-grip stand at a door of light (H1T) | R · H1T | F |
| 177 | 9:25.0 | "Count wafers, not crores." | **The take-home line** in type ≥ 44 px, lower third: COUNT WAFERS, NOT CRORES; the wafer stack from S51 beside a crore block, the stack lit | R | F |

## Bridge · The next wall (9:27–10:14)
| S | Time | Words | Picture | Source | Level |
|---|---|---|---|---|---|
| 178–179 | 9:27.2 | "One last thing." "You have seen your tube light blink when the voltage drops, right?" | **Signature 4:** TUBE (a dark room, the tube light flickers on) → "blink": the flicker; 2.5 s room-tone pause, the tube's buzz | TUBE | F |
| 180–181 | 9:33.7 | "A chip tool feels that same drop." "Only, it cannot shrug it off like you can." | H3 the stage stepping → on "drop" the beam dips and the tick falters (the motif's last return) | H3 | F |
| 182–183 | 9:38.6 | "The industry's own standard asks these tools to ride through a drop to half voltage for just a fifth of a second." "Beyond that, the standard no longer protects them." | a voltage line on the bench drops to **50%** for **0.2 s** (SEMI F47, its row), a fifth of a second shown as a short bar → "Beyond that": the bar ends; past it the line is unguarded, grey | R | P |
| 184 | 9:48.7 | "Now picture India's grid at seven in the evening, when you switch on your fans and lights." | DUSK power lines at sunset → "fans and lights": windows lighting up across a town (stand-in, labelled) | DUSK ⏳ | P |
| 185 | 9:53.6 | "The sun goes down, the solar power falls away, and the new A-I data centres keep drawing." | the sun sets over DUSK → "falls away": a solar curve on the bench falls → "data centres": DC racks, lights on | DUSK ⏳ · R · DC ⏳ | P |
| 186–187 | 9:59.5 | "Who keeps your lights on then?" "That is our next film." | PYLON from below, one tilt up | PYLON ⏳ | F |
| 188 | 10:02.8 | "If you want to see it when it comes, subscribe." | the subscribe line in type on its base, lower third (no remote, no slate) over PYLON | R | L |
| 189–190 | 10:05.4 | "And tell me in the comments." "Would you build the next fab beside a power plant, or beside a port?" | the official map, Dholera pinned; a power plant icon and a port icon on either side, the question in type ≥ 44 px | R map | F |
| 191–192 | 10:10.9 | "This is Be Practical with Kishore." "Stay practical." | the logo sting on the bench under amber light; end screen space from 10:14 | R | L |

## Checks before scenes are coded
- Every number in this map is in `claims.csv` (52 rows); `claims_check.py` runs on the scene sources.
- Every cutaway lands on its word with `pre()`; no shot holds over 5 s without a move; no still over 1.5 s without one.
- Violet appears only on the depicted light (S0, S12–13, S61, S66–73, S80–83, S89–91, S95–107, S142, S171, S180).
- The tick sits between words, never on one; silent from S38 to S59 (the fire and the land), back at S61.
