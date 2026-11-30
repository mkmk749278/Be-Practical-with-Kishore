# Footage check · india-chip-fab-wall · 30 NOV 2026

Every clip looked at on a four-frame contact sheet (`assets/qa/sheet_*.jpg`) against its beat and Gemini's asset audit
(`handoff/from_gemini_assets.md`, checked here: its page facts are leads, our frames are the verdict).
`pexels_fetched.csv` in Drive holds only the failed B13 row (the B13 run overwrote the first run's titles), so titles
were checked through Gemini's opened pages and the frames.

## Kept (normalised to 1920×1080, 60 fps, muted H.264 in `assets/media/clips/`; logged in `media_manifest.csv`)
| Clip | Beat | Verdict |
|---|---|---|
| car_dashboard 36079508 | ch.5 the car | KEEP: cluster wakes up, no maker's logo in frame |
| circuit_board_macro 3866849 | ch.1 the phone, chip by chip | KEEP |
| cleanroom_robotics 32386615 | ch.1/ch.3 a working fab | KEEP WITH CONDITIONS: a foreign plant (a red sign with Chinese text bottom right, "ALD" banner); crop the right third, label ILLUSTRATIVE FOOTAGE, never over a line naming an Indian plant |
| hospital_equipment 3197670 | ch.5 the hospital | KEEP: small maker names on the equipment; soft crop |
| rotating_radar 32067530 | ch.5 the navy radar | KEEP (Gemini's pick over the warship) |
| tube_light_lowangle 9945033 | bridge, the tube light | KEEP: dark, then the tube flickers on; native 16:9 |

## Rejected
| Clip | Why |
|---|---|
| grid_dusk_towers 39138250 | a mountain telecom mast in Turkey, not India's grid → 6136604 / 31971852 requested |
| transmission_towers 4609537 | a cell tower in a forest → as above |
| motherboard_soc 6208729 | an Arduino with its logo, not a phone chip → 7141174 requested |
| naval_warship 31432660 | grainy foreign warship, docked |
| salt_flat_aerial 41119400 | a desert with mountains and tyre tracks: reads as the American West, not Dholera's flat saline land; real Dholera footage asked for in the YouTube search |
| phone_teardown_bench 6755162, brush_strokes_ink 8706221, industrial_crane 7066701 (NYC skyline), tube_light_flicker 9945022 | vertical 9:16 → landscape replacements requested |

## Stills (S03–S09, `assets/media/photos/`)
All seven are the right images; licences confirmed from the Commons API (30 NOV): S03 CC BY 2.0 (UCL), S04 CC BY-SA 2.0
(The Next Web), S05 CC BY 4.0 (4300streetcar), S06 public domain (LLNL), S07 GODL-India (ISRO), S08 public domain
(NASA/GSFC/ASU), S09 CC BY-SA 3.0 IGO (ESA; text-heavy, background only). S01/S02 must be fetched again (the container
was new; `assets/` is not in git).

## Out to the owner (Termux, 30 NOV)
Pexels: 7140928 datacenter_racks, 7141174 processor_leds, 33893537 warehouse_construction, 6136604 power_lines_sunset,
31971852 pylon_below, 7030718 phone_repair_solder, 6755160 repair_young_man, 3826741 calligraphy_ink, 7235105
brush_strokes_close, 10527007 ink_on_paper. YouTube search (thumbnails only): ISRO control room at touchdown, SCL Mohali,
Micron Sanand, Tata Dholera construction, Kaynes Sanand.

## Second Termux run (30 NOV 2026, owner)
`pexels_fetched.csv` came back with every title "Just a moment..." (Pexels' bot check), so titles were not confirmed by
the script; every clip was checked on our own four-frame sheet instead.
| Clip | Verdict |
|---|---|
| datacenter_racks 7140928 | KEEP: server racks, green LEDs, no logo → `dc_racks` (S27 data centres, S185) |
| processor_leds 7141174 | KEEP: inside a server, heatsinks and LEDs → `server_board` (bridge only; not a phone) |
| power_lines_sunset 6136604 | KEEP: one pylon against a sunset → `dusk_lines` (S184–S185) |
| pylon_below 31971852 | KEEP: a lattice pylon from below → `pylon_below` (S58, S186–S188) |
| phone_repair_solder 7030718 | KEEP: a phone board on a repair jig, soldering → `phone_solder` (S129) |
| warehouse_construction 33893537 | REJECT: a steel warehouse in green English farmland; reads as abroad, not Dholera |
| repair_young_man 6755160 | REJECT: no beat for it (S160 needs India's design engineers, not a stand-in) |
| calligraphy_ink 3826741 | REJECT: English pen lettering with readable text, not a thick brush |
| brush_strokes_close 7235105, ink_on_paper 10527007 | REJECT: vertical 9:16 |

**The brush set piece (S67–S69, S79–S84, S115–S116) is drawn in Remotion:** a thick brush writing "क" in four
strokes on paper laid on the bench. Normalised clips: `media/clips.tsv` (11 clips, `tools/prep_clips.py`).
**YouTube:** the search returned titles only (no thumbnails); the picks and the fetch line are in `handoff.md`.

## YouTube run (30 NOV, owner's Termux): 6 videos, 13 spans kept
Checked on our own timestamped sheets (every 2–10 s). Logos and burned-in captions cropped off; short, credited.
- **NDTV, inside SCL Mohali** (q2UZoJ9xLFs): KEEP 5 spans: the amber lithography bay (S154), a wafer under
  inspection (S66), engineers in suits (S46–S48). The real bay is amber: it matches our art direction.
- **Tata Electronics** (Eal4YrI3QqI): KEEP the site from the air (S141), the flat land (S49), Tata staff (S56), the
  minister holding a wafer at a PIB briefing (S55). Not used: PM speeches, the CGI fab and render shots.
- **DholeraTimes drone** (_AN2VE8BiBs): KEEP 14–26 s, cranes over the site (S51); bottom banner cropped.
- **Hindustan Times** (3YGTapvsVi4): KEEP 0–6 s, ISRO mission control at touchdown (S157), before the captions start.
- **Micron Technology** (VN3tNWD5ldA): KEEP staff walking (S25–S26, in place of the foreign cleanroom) and engineers
  at desks (S160). No fab floor in it.
- **Digital India** (OwTKwXlqP4g): REJECT: 360p, a split screen, a stage event.

**Correction (30 NOV):** the first YouTube cuts used times read off a contact sheet that drifted; checked again on
frames taken at exact seconds. Fixed: Dholera aerial is 100–108 s (121–128 s is Tata's Jagiroad, Assam site, per its
own caption: not used); the minister holds the wafer at 174–183 s; SCL spans re-picked clear of NDTV's lower-third
graphics; MIN_wafer and MIC_desks cropped harder (ET and PIB marks, subtitles). Lesson for §11: confirm every span on
frames grabbed at exact seconds (`ffmpeg -ss T`), never only on an `fps=` sheet.
