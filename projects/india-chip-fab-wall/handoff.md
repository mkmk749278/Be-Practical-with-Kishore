# Handoff · india-chip-fab-wall (session closed 29 NOV 2026, about 1:15 PM IST)

**Title (locked):** India's ₹91,000 Cr Chip Fab. Why Only 28 nm? · Test & Compare "28 NM WALL" vs "WHY NOT THIS?"
· playlist "Practical India | Hard Truths, Simply Explained".

## Where it stands
- **Done and approved:** research (`research/`), plan v2 (`plan.md`, owner's Gate 1 locks in §0), narration v1
  (`narration.md`, `vo.txt`; owner approved 29 NOV), facts (`claims.csv`, 52 rows, `claims_check.py` passes; Gemini
  fact-check APPROVED and checked in `review/gemini_fact-check_check.md`; cut leads in `claims_cut.csv`).
- **Takes recorded by the owner** in the ElevenLabs app: `semi_b01.mp3` (5:52, block 1) and `semi_b02.mp3` (4:23,
  block 2), in Drive `vo/raw/` and `vo/`. Gemini listened to both: every word right, no re-records (owner, 29 NOV).
- **Resemble Enhance started** (owner, 29 NOV): `modal-enhance` workflow, slug `india-chip-fab-wall`, nfe 64,
  lambd 0.1 → Drive `vo/enhanced/semi_b01.wav`, `semi_b02.wav`. Check the run in Actions first thing.
- **A first join on the RAW takes exists**, mid-roll ask trimmed 30 NOV (superseded once the enhanced takes are in): `assets/vo/semi_vo_master.wav`
  (Drive `vo/semi_vo_master.*`), `vo/timing.json`, `vo/words.json`, `vo/captions.en.srt`, `vo/lock.json`,
  `vo/pauses.json`. Redo it on the enhanced takes (below); the method is fixed.

## Mid-roll ask cut (30 NOV 2026, owner)
Studio retention on phwr-700 showed a 6–8% cliff at the mid-roll TV-remote ask, with no recovery, so the ask is gone
(PLAYBOOK §15.6): the three sentences "If you want the next machine… Just press Subscribe with your remote." are out
of `vo.txt`, `vo_block2.txt`, `narration.md` and `plan.md`. **No re-record:** 11.08 s was trimmed from the master
(357.54 → 368.60 s of the old file, 20 ms equal-power crossfade in room tone, no click: largest step at the join
−61 dBFS), leaving a 0.6 s turn from "…pays for every stroke." to "Fine, you say." (`vo/midroll_cut.json`). Loudness
unchanged, −14.0 LUFS / −1.6 dBTP. Re-locked: 613.96 s, 193 sentences, lock `a95ab6e6bc66`; every cue matches the old
lock (shifted −11.06 s after the cut) within 21 ms. The untrimmed master is in Drive `vo/superseded/`.
No subscribe slate or TV remote in Remotion (none was built); at most a silent 3.5 s pill over live footage at the
ch.3→4 turn (plan §7).

## Asset requests out (29 NOV, about 1:15 PM IST; owner's order: Gemini, then Termux, then Antigravity)
Prompts were given to the owner in chat; results land in Drive. **When the owner says "assets are in Drive", do this:**
1. **Gemini** (asset hunt) → Drive `handoff/from_gemini_assets.md`, or an email `[GEMINI-RESULT] india-chip-fab-wall
   assets`. It asks for: two Pexels data-centre rack clips to replace B13; a title check of B01–B12 (skylines, logos,
   text, watermarks; B10 radar 32067530 vs warship 31432660); real Indian people at work per chapter (PIB/ISRO/Tata:
   Micron Sanand cleanroom, SCL Mohali fab, Dholera crews or the FSA signing, ISRO control room 23 AUG 2023, Tata
   staff at PSMC); any licensable 1989 fire image (else a labelled ILLUSTRATION); the Survey of India map and its
   terms plus each unit's town; the 8 document exhibits' direct URLs and pages; an openable SEMI F47 source; one line
   of mood and tempo per chapter for music. Check each point (§13.3): `review/gemini_assets_check.md`.
2. **Termux** (owner's phone) → Drive `footage/pexels/` (`pexels_<name>_<ID>.mp4` + `pexels_fetched.csv`) and
   `footage/stills/` (S03–S09). Clips requested: cleanroom_robotics 32386615, circuit_board_macro 3866849,
   phone_teardown_bench 6755162, motherboard_soc 6208729, salt_flat_aerial 41119400, industrial_crane 7066701,
   brush_strokes_ink 8706221, car_dashboard 36079508, hospital_equipment 3197670, rotating_radar 32067530,
   naval_warship 31432660, tube_light_flicker 9945022, tube_light_lowangle 9945033, grid_dusk_towers 39138250,
   transmission_towers 4609537; B13 datacenter_racks follows once Gemini names it. Pull with `scripts/gdrive_pull.sh`,
   check every `pexels_fetched.csv` title against its beat, contact sheets (look at every file), normalise to
   1920×1080 60 fps muted H.264 into `assets/media/clips/`, stills into `assets/media/photos/`, and log every item in
   `media_manifest.csv` with its licence and credit (S01–S09 credit lines from `footage/broll_manifest.md`).
   A still of only a few KB is a rate-limit page: ask for a re-run.
3. **Antigravity** (home laptop) → branch `antigravity/chip-hero-lookdev`, a draft PR "india-chip-fab-wall: hero
   look-dev" touching only `scripts/blender/chip_hero.py`, stills in Drive `renders/lookdev/` with seconds per frame.
   Review it before anything merges: the four test frames against the photoreal floor (§10.3) and the thumbnail at
   168×94 (`scripts/thumb_feed.py`), every camera one way, shot names and frame ranges unchanged, no media in git.
   It never merges and never starts Actions or Modal. Never work on its branch at the same time.

## Next steps, in order
1. **Audio on the enhanced takes** (the recipe that worked on the raw takes; ~10 minutes):
   - Compare raw vs enhanced (artefacts, sibilance, loudness, pause floor), then `vo_take_check.py`.
   - **First trim the mid-roll ask off the head of `semi_b02_enh.wav`** (it starts with "If you want the next machine…";
     cut to about 30 ms before "Fine, you say."), then
     `scripts/vo_rejoin.py <b01_enh> <b02_trimmed> --gaps 0.6 --out assets/vo/semi_join.wav` (0.6 s turn, owner 30 NOV)
   - Planned pauses with room tone (not digital zero), each lengthened to its target: after "…the sky over Mohali
     turned red." → 3.0 s; after "…fifty thousand times every second." → 3.0 s; the take join after "It just pays
     for every stroke." → 0.6 s (no planned pause any more); after "…when the voltage drops, right?" → 2.5 s (the inline numpy step in this
     session; `vo/pauses.json` has the raw-take cut points).
   - Master: `aresample=192000,volume=+10.85dB,alimiter=limit=0.83:attack=0.5:release=40:level=false,aresample=48000`
     gave −14.0 LUFS / −1.6 dBTP on the raw join (loudnorm alone stopped at −14.9 to −15.1: the peaks). Re-tune the
     gain for the enhanced takes.
   - `scripts/vo_lock.py projects/india-chip-fab-wall --audio <master.wav> --fps 60 --outro 4` with **anchors**
     (the aligner drifted one sentence across the long pauses; `--anchor` is new in `vo_lock.py`), re-measured on
     the new file with `silencedetect=n=-38dB:d=1.2`: `"Fifteen fire engines.@…" "The mirrors come from@…"
     "Its tallest bump@…" "Which machines?@…" "So I will not guess.@…" "A thick brush can write@…"
     "Fine, you say.@…" "A chip tool feels@…"`. On the trimmed raw join (30 NOV): 128.4, 331.56, 340.0, 348.35,
     351.11, 352.76, 357.57, 573.61. Target: `timing.md` flags only the one-word lines ("Five.", "No.").
   - `words.json` from `timing.json`; upload the master to Drive `vo/` and `vo-render/`; send the owner one MP3.
2. **Footage (the owner's Termux line, sent in chat 29 NOV):** Pexels refuses the container (403) and we have no
   Pexels key. B01–B13 from Gemini's `footage/broll_manifest.md` (Drive) land in Drive `footage/pexels/`; check
   `pexels_fetched.csv` titles (B13 "close-up of a CPU" is not data-centre racks: replace it), contact sheets, then
   1920×1080 60 fps muted H.264 into `assets/media/clips/` (1080p, not the manifest's 720p, so the 4K master holds).
   Wikimedia stills S01–S09: S01 and S02 are in `assets/stills/` with their licence from the API; S03–S09 hit a 429
   rate limit, fetch them slowly (one every 10 s). Log every item in `media_manifest.csv`.
3. **Blender heroes** (`scripts/blender/chip_hero.py`, shots `wafer` H1, `thumb`, `euv` H2, `duv` H3): first 640 px
   tests showed the haze far too dense (fixed to 0.03) and a dark, flat wafer; still to do: a brighter rainbow sheen on
   the die grid (more key on the wafer, a stronger thin film), check `euv` and `duv` stills, then
   `blender-render.yml` (≤ 15 shards, step 2, `--w 2560 --h 1440`). **Renders later (owner, 29 NOV).**
   The thumbnail's gloved hand is replaced by an edge-grip stand (a hand from primitives reads as fake); confirm
   with the owner.
4. **Remotion** (`remotion/`): base copied from phwr-700 (Film, kit, common, timing, fonts, brand). Before scenes:
   remove the `noise2D` drift in `parts/kit.tsx` `Cam` (owner: zero ping-pong; every move one way) and write
   `theme.ts` from this film's art direction (amber bay light, violet only for the depicted light; not Gemini's
   `#0d1117…` tokens, which are not our brand). Then `word_map.md`, scenes by chapter, `Root.tsx`, stills at every
   cue, `tsc`, `claims_check.py`, `smooth_audit.py`. `sync_audit.py` and `stillness_audit.py` named in Gemini's spec do
   not exist; use `smooth_audit.py` and the shot-word audit of §9.4.
5. **Music and sound** (§12), the mix to −14 LUFS, then the 720p r01 cut on `remotion-render.yml` (≤ 15 runners),
   Gemini `cut-audit`; no 4K before the owner approves the cut.

## Notes
- The one wording point the owner may want in a re-take: "The smartphone in your pocket was India's top export" →
  "Phones like the one in your pocket…" (left as approved).
- Gemini's licence clearance of B01–B13 and S01–S09 is the owner's instruction (29 NOV); the Commons API still
  returns each file's licence, so log it as it comes.
