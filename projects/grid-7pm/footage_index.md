# Footage index · grid-7pm (scrubbed by Claude, 4 DEC 2026)

Five whole official films, Drive `English/grid-7pm/footage/` (`fetched.csv`), cut into 751 shots by
`tools/shot_sheets.py` (scene threshold 0.30) and read sheet by sheet (sheets in gitignored `assets/sheets/`).
Spans are `film#shot MM:SS.s–MM:SS.s` inside the source file. Every use ≤ 5 s, credited in the description and
`media_manifest.csv` (company footage rule, CLAUDE.md §Facts). Gemini's run-1 timestamps are not used.

| Code | Film (YouTube id) | Length | Notes |
|---|---|---|---|
| 01 | GRID-INDIA Corporate Film (English), `n2524BixrHc` | 6:38 | clean picture; one burned lower-third at #19 |
| 02 | NTPC Corporate Film, Aug 2024, `N9OqME0ZTP4` | 4:28 | many shots carry teal caption bars: use only the clean ones below |
| 03 | NTPC Kanti (Muzaffarpur, Bihar), `jyDma0ERFFc` | 9:07 | best plant and people footage; 4K-graded; townships/CSR not needed |
| 04 | NTPC Corporate Film 2023, `YLOMS0rHyZA` | 3:57 | mostly the same shots as 02; nothing extra kept |
| 05 | THDC India corporate film 2025, `Ways5oPPCms` | 8:04 | **"CORPORATE FILM" text top-left and THDC logo top-right on every frame:** crop the top 7% and scale 1.08 (both bugs sit above y = 70 at 1080) |

**Drop list (do not use):** 03#21 (night market, looks foreign: Jemaa el-Fnaa style), 03#43 (India at night from space:
no official boundary), 02#3 / 01#58 (generic stock city traffic, also used by NTPC: weak), every shot with a caption
bar (02#9–10, 16–18, 25–30, 37–39, 48, 61–62, 68 bottom half), all CEO talking heads, all CSR and township shots.

## Keepers by idea

### Night, homes, the viewer at 7 PM (open, ch.1, landing)
| Span | What | Use |
|---|---|---|
| 01#1 00:00.0–00:03.8 | aerial, Indian town lights at night, slow drift | open after the paradox; landing |
| 03#11 00:07.0–00:07.6 | city night aerial | quick cut |
| 03#20 00:19.6–00:20.6 | dense city lights, night aerial | "after dark" |
| ~~03#28 00:31.4–00:38.6~~ | city skyline at dusk | **REJECTED 4 DEC: stock of Bangkok (MahaNakhon tower), not India; likewise 03#21 (a foreign night market). The tide plate and S15 now use 03#66 (Indian town, Diwali lights, 2:07.7–2:11.2)** |
| 03#66 02:07.6–02:11.3 | Indian town lights, night aerial, slow | S15, the tide plate, and the landing (a bookend) |
| 03#274 08:00.7–08:02.2 | city night, crowded lights | spare |
| 03#25–26 00:29.3–00:30.4 | **a man in a village home reaches up and switches on a bulb** | landing "switch on your fan" (F), open bulb beat |
| 03#15 00:09.6–00:11.8 | hand holding a glowing CFL | the ₹10 evening unit (P) |
| 03#18 00:15.1–00:18.5 | man reading under a bulb at night | "carries you through every night" |
| 03#45 01:08.4–01:09.9 | mother and child at home | "for you" |
| 05#27 00:41.4–00:44.0 | hill village, windows lit at night (Uttarakhand) | Tehri, after dark |
| 05#153 07:35.6–07:37.5 | village lights in the dark | spare |
| 01#3 00:05.0–00:06.8 | AC panel, display reads 18 | "your neighbour's air conditioner keeps running" (L) |
| 05#15 00:21.8–00:23.6 | India Gate at night, traffic | "all of Delhi" (L) |

### Sun, sunset, solar (open, ch.1, ch.3)
| Span | What | Use |
|---|---|---|
| 03#1 00:00.0–00:01.0 | **the sun sinking into the horizon** | "the sun began to fall" (P) |
| 03#4 00:02.5–00:03.2 | pylons silhouetted at sunset | sunset on the grid |
| 05#149 07:28.8–07:31.9 | **sunset over a big solar park, aerial** | the cliff: "the sun doesn't" (F) |
| 05#85 03:50.1–03:51.5 | sun low over solar rows | "as the sun goes down" |
| 01#52 03:03.7–03:05.4 | two linemen silhouetted under a tower at sunset | "who catches it" |
| 01#53 03:05.4–03:09.6 | solar park aerial, noon light | "solar is doing the heavy lifting" |
| 02#40 01:39.3–01:46.6 | floating solar, wide, clean | noon surplus |
| 02#46 01:59.2–02:01.4 | **floating solar with a coal plant behind, one frame** | "same country, same day" (P) |
| 01#69 03:32.5–03:35.1 | solar panels close, moving | "switch off solar at noon" |
| 02#81 03:43.4–03:44.9 | solar field in dust haze | spare |
| 05#123 05:28.0–05:29.6 | solar panels, push | spare |

### The grid control room (ch.1: "you are the operator")
| Span | What | Use |
|---|---|---|
| 01#11 00:22.2–00:25.2 | Grid Controller of India signboard, Delhi | "India's grid control room" (L) |
| 01#13 00:27.5–00:29.7 | National control room, wide, video wall | base for ch.1 |
| 01#14 00:29.7–00:31.2 | operators standing at the wall | people at work |
| 01#15 00:31.2–00:34.6 | operators at desks | |
| 01#16 00:34.6–00:36.1 | India grid map on the wall | (their screen; no added map) |
| 01#25 01:46.0–01:50.2 | control room wide | |
| 01#26 01:50.2–01:53.6 | **wall clock 11:15:45, FREQ 49.958** | "at a quarter past eleven" (L). The DATE field reads 25 08 23: crop to TIME + FREQ only |
| 01#27 01:53.6–01:57.8 | two operators in Grid-India shirts | "from that chair" |
| 01#28 01:57.8–02:04.9 | screens, push | |
| 01#39–42 02:23.6–02:32.5 | operators, wide and medium | ch.1 cover |
| 01#45 02:34.5–02:43.7 | operators studying a forecast screen | "here's the number you watch" |

### The coal plant and its people (ch.2, ch.3)
| Span | What | Use |
|---|---|---|
| 03#31 00:41.0–00:44.8 | **coal plant at blue hour, boiler house lit from inside** | the real twin of the thumbnail's right half; "it's a machine that was built to stand still" (F) |
| 02#6 00:16.2–00:18.4 | coal plant aerial, green belt | "thermal, mostly coal" |
| 02#31 01:16.6–01:18.3 | plant across a pond, still | "built to stand still" |
| 03#23–24 00:26.8–00:29.3 | Kanti plant aerials | "a coal unit of about 500 MW" |
| 03#34 00:48.2–00:49.8 | plant aerial, chimney | |
| 03#296–297 08:45.2–08:51.2 | plant aerial with steam | ch.2 open |
| 02#68 03:06.9–03:09.1 | **coal plant at night, tower in front** (crop off the caption, lower third) | "at night, one kind of power carries…" |
| 03#41 01:03.2–01:03.7 | boiler-area pipework, dim | "thick steel pipes called headers" |
| 03#49–55 01:24.1–01:36.4 | boiler and pipe racks, looking up | headers, reheater (L before the H1 hero) |
| 03#250 07:06.6–07:08.2 | pipe racks | |
| 03#42 01:03.7–01:04.7 | turbine hall | |
| 02#13 00:30.8–00:32.6 | inside the plant, pipes and men | |
| 02#23 00:52.4–00:55.0 | wagon tippler dumping coal | "poor-quality coal" (L) |
| 03#29–30 00:38.6–00:41.0 | **unit control room, operators at the DCS** | "you give the order to climb" |
| 03#6 00:03.9–00:04.5 | DCS screen: HPT, IPT turbine mimic | "steam" |
| 03#271 07:57.2–07:58.0 | DCS "COAL OVERVIEW" boiler mimic | "the fire roars up" (L) |
| 03#244–247 06:48.7–06:53.3 | control room; **shift engineer on a walkie-talkie** | the 6 PM order (F) |
| 03#254–256 07:28.6–07:33.0 | control room, DCS close | |
| 02#32 01:18.3–01:20.6 | NTPC operators at a unit desk | |
| 02#14 00:32.6–00:34.2 | engineers in white helmets inspecting | "Indian engineers have shown it can be done" |
| 03#32–33 00:44.8–00:48.2 | **Kanti crews posing, arms folded** | "make you proud" (F) |
| 03#67 02:11.3–02:13.5 | engineers reading a drawing | the committee / checking |
| 03#286–288 08:31.5–08:35.1 | engineers looking up at the boiler structure | "comes into focus" |
| 03#80–82 02:40.2–02:44.8 | workers in helmets, faces | real people at work |

### Water battery (ch.4)
| Span | What | Use (crop 05 top 7%) |
|---|---|---|
| 05#9 00:11.5–00:13.8 | **Tehri dam and reservoir, aerial** | "go north with me, to Tehri" (L) |
| 05#26 00:38.5–00:41.4 | Tehri lake in its valley | the top lake |
| 05#3 00:03.9–00:05.2 | Himalayan gorge | Uttarakhand |
| 05#98 04:08.4–04:09.7 | shaft spillway from above | water going down (P) |
| 05#103 04:28.8–04:31.4 | spillway chute | "water comes down" |
| 05#70 03:04.1–03:05.6 | huge ring in the PSP cavern under construction | "four great machines" |
| 05#95 04:02.6–04:04.6 | machine part under assembly in the cavern | |
| 05#116 05:15.3–05:16.2 | inside a turbine pit, a worker for scale | "machines that can turn both ways" |
| 05#117 05:16.2–05:17.2 | blue spiral casing / inlet valve | |
| 05#118 05:17.2–05:18.6 | **THDC engineers at a laptop in the cavern** | people (THDC engineers) |
| 05#119 05:18.6–05:20.4 | **banner: "India's 1st var speed PSP machine spinning"** | "the power minister called it India's first variable-speed…" (L: the real proof on screen) |
| 05#120 05:20.4–05:21.6 | machine with scaffolding, workers | |
| 05#106 04:35.9–04:38.0 | Tehri machine hall, units in a row | "all four units are now running" |
| 05#21 00:32.0–00:33.2 | machine hall, unit 4 | |
| 05#73 03:08.4–03:10.8 | THDC control room | |
| 01#54–55 03:09.6–03:12.7 | dam and powerhouse (Grid-India film) | "the dams add about ten gigawatts" |
| 01#56 03:12.7–03:14.1 | hydro machine hall | |

### Pinnapuram, batteries, data centres
Nothing in these five films. Pinnapuram (Greenko) and data-centre racks need their own sources: the PIB/press photos
named in the media scout, or a drawn treatment (§9.4 "draw what the words say"). The battery beat is drawn (the
inverter battery at home growing into a mountain), data racks are a labelled stock clip or drawn.

## Gaps to fill (next fetch)
1. ~~Pinnapuram~~ (4 DEC): **S01**, a Copernicus Sentinel-2 true-colour image, 27 APR 2026 (0.05% cloud), 23 × 13 km
   at 10 m (`assets/sat/pinnapuram_s2_20260427.png`, Drive `sat/`). Both reservoirs, the powerhouse between them and the
   solar fields all show: it is the whole idea in one real picture. Use: a slow push from the full frame to the two lakes,
   label SATELLITE IMAGE and the Copernicus credit. The PIB release has no photo; the individuals' drone clips stay dropped
   (2 DEC check). Which lake is upper is not labelled (no source opened for it).
2. ~~A data hall~~ (4 DEC): **P01**, Pixabay 377880 (mignic): racks with green and amber LEDs on a slow diagonal, real,
   not AI-tagged; 31 s at 25 fps. Labelled ILLUSTRATIVE FOOTAGE (not an Indian site). Clips tagged "ai generated" rejected.
3. ~~A ceiling fan~~ (4 DEC): Pixabay has only Western five-blade fans with lamp kits (133872, 39861: rejected, they
   read foreign). Decision: **R-fan**, our own Three.js three-blade white Indian ceiling fan on a whitewashed ceiling
   with a tube light's glow (drawn, so no label needed).
4. ~~Farakka and Jhajjar plants~~ (4 DEC): **Jhajjar found**, `C01` Commons "Haryana Thermal Power Plant India 2012"
   (Vikramdeep Sidhu, CC BY 2.0): three cooling towers and two chimneys at dusk over water, gitignored
   `assets/commons/`. **No usable Farakka photo on Commons** (searched "Farakka", "Farakka NTPC", "Farakka Super
   Thermal Power Station"; "Murshidabad NTPC" is Sagardighi, a different plant: rejected). Decision: the CEA beat
   (s.65) opens on the official India map with two pins, Farakka (West Bengal) and Jhajjar (Haryana), then pushes
   into C01 on "One at Jhajjar, thirteen". Farakka stays a pin; no other plant is passed off as it.

## H3 decision (4 DEC)
The noon-to-dusk "same country, same day" pair (s.1–2) is built in Remotion from two real shots, not Blender:
01#53 (solar park, noon) slides into 03#31 (Kanti at blue hour) behind a moving sunset wipe (§9.1 real before made).
Blender keeps H1 (header, weld) and H2 (runner).
