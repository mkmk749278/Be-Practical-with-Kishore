# Handoff · india-chip-fab-wall (updated 30 NOV 2026, about 10:15 AM IST)

## 30 NOV, this session
- **Audio APPROVED by the owner (30 NOV):** the enhanced master `semi_enh_master.wav`, lock `2a9df94b7c60`, 614.01 s.
  `remotion/src/Film.tsx` now plays `assets/vo/<timing.audio>`.
- **PR #35 (Antigravity hero look-dev) reviewed and merged:** 10 test stills in Drive `renders/lookdev/` checked on a
  sheet: the wafer has a crisp die grid and sheen, the thumbnail reads at 168×94 with the bottom-right plain, H3's lens,
  water film and stage read, every camera one way, shot names and frame ranges unchanged, only `chip_hero.py` touched.
  Notes for the render pass: the bench texture in `wafer` reads as stained tile (try a cleaner brushed plate); `euv`
  is a frontal ring composition, more abstract than the rest (fine as ILLUSTRATION · SIMPLIFIED). About 5 min/frame at
  720p on 8 threads: plan the GitHub shards from that. **PR #14** (Modal Blender path guard) closed: main already guards
  the path (`tools/modal/blender.py` line 19) and Blender renders run on GitHub runners now.
- **Remotion base fixed:** `Cam` has no noise drift (one move, one way); `theme.ts` written from the art direction
  (amber base, violet only for the depicted light, red only for 1989); `media/clip_durations.json` is `{}` until the
  clips are pulled (regenerate it from `assets/media/clips/` with ffprobe, or `fitRate` will not slow short clips).
- **`word_map.md` written: S0–S192**, every sentence's picture on its word, source per row with a fallback where the
  footage is still with the owner. Next: scenes by chapter from it (`p1_open_ch1`, `p2_ch2`, `p3_ch3`, `p4_ch4_5`,
  `p5_end`), `Root.tsx`, stills at every cue, `tsc`, `claims_check.py`, `smooth_audit.py`.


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

## 30 NOV, later: the scenes are built (S0–S192)
- **Remotion scenes for the whole film**: `remotion/src/scenes/p1_open_ch1.tsx`, `p2_ch2.tsx`, `p3_ch3.tsx`,
  `p4_ch4_ch5.tsx`, `p5_end.tsx`; drawings in `parts/drawings.tsx`, `drawings2.tsx`, `drawings3.tsx`; `Root.tsx` has
  `chip` (whole) and `p1`–`p5` (render parts, cut at S33, S62, S117, S167). `tsc` passes; every word cue checked
  against `vo/timing.json`; `claims_check.py` passes; 84 stills looked at on sheets and fixed.
- **Footage**: the owner's second Termux run is in (`review/footage_check.md`): 5 kept, 5 rejected; 11 clips in
  `media/clips.tsv` (`tools/prep_clips.py`; the 24/25 fps sources interpolate to 60 slowly). After it finishes, write
  `media/clip_durations.json` with ffprobe.
- **Hero renders**: the bench fixed (one brushed plate, no tile seams; 640 px test checked). `blender-render.yml`
  started 30 NOV for `wafer` (0–239, step 2, 15 shards, 2560×1440, 24 samples). Then, one run at a time (the cap of 15):
  `euv` 0–269, `duv` 0–209, and `thumb` (one frame, 3840×2160, 128 samples). Prepare each to 60 fps as
  `assets/media/clips/H1_wafer.mp4`, `H2_euv.mp4`, `H3_duv.mp4`; the thumb plate as `assets/media/photos/h1_thumb.png`
  (today it is the look-dev still).
- **YouTube (owner's Termux, one line):** Tata Electronics Dholera (official), Digital India SCL tape-outs (official),
  NDTV inside SCL, Micron India (official), ISRO control room on 23 AUG 2023 (Hindustan Times), Dholera from the air
  (DholeraTimes, Nov 2025). Short credited excerpts only. When they land: check spans on 1 fps sheets, then swap them
  into the rows the word map marks YT-DHO (S49–S51, S141), YT-SCL (S33–S35, S46, S155), YT-MIC (S25–S27), YT-ISRO (S157).
- **Still to do before the 720p r01:** music and sound (§12, the tick motif), `smooth_audit.py` on the render, then
  `remotion-render.yml` (≤ 15 runners) and the Gemini `cut-audit`.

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
1. **Audio on the enhanced takes: DONE and APPROVED 30 NOV.** `assets/vo/semi_enh_master.wav`
   (Drive `vo/` + `vo-render/`, MP3 for the owner). Recipe as run: the ask cut off the head of `semi_b02_enh.wav` at
   8.29 s (30 ms before "Fine"), `vo_rejoin.py … --gaps 0.6 --sr 48000`, room-tone pauses (looped from each pause's
   own quiet, 20 ms crossfades) to 3.0 s after "turned red.", 3.0 s after "every second.", 2.5 s after "voltage drops,
   right?" (`vo/pauses.json`), then `volume=+10.2dB` + the same limiter → −13.9 LUFS / −1.6 dBTP. No de-esser: the
   enhanced takes are only 0.5 dB brighter in 5–10 kHz than the approved raw master; `deesser` dulled them 9 dB.
   Enhance lowered the noise floor 2–4 dB. `vo_take_check.py` OK. Locked 614.01 s, 193 sentences, lock
   `2a9df94b7c60`, 11 anchors (`Fifteen fire engines.@128.59`, `The mirrors come from@331.82`, `Its tallest
   bump@340.26`, `Which machines?@348.61`, `So I will not guess.@351.37`, `A thick brush can write@353.02`, `Fine, you
   say.@357.69`, `So one fab at the very edge@376.89`, `Most of the letters@545.46`, `T-S-M-C is already@548.47`, `A chip
   tool feels@573.66`); every sentence start is within 100 ms of a measured speech onset. If the owner prefers the raw
   voice, `semi_vo_master.wav` (lock `a95ab6e6bc66`) is the trimmed raw master; re-run `vo_lock.py` on it.
2. **Footage, first pass DONE 30 NOV** (`review/footage_check.md`): 6 clips kept and normalised, 9 rejected, S03–S09
   kept with Commons licences, `media_manifest.csv` started (13 rows). **Waiting on the owner's Termux runs** (the lines
   are in `review/footage_check.md`): when Drive `footage/pexels/` has the new files and `search/` has the thumbnails,
   check each on a contact sheet (aspect: reject 9:16), normalise, log, then write the `termux_fetch_to_drive.sh` line
   with time ranges for the people-at-work clips. Still needed: S01, S02 again (Commons, one every 10 s); real Dholera
   ground footage (the salt-flat clip is rejected). Note: `termux_pexels_to_drive.sh` rewrites `pexels_fetched.csv` on
   every run, so the B13 run erased the first run's titles; keep each run's CSV (fix the script to append).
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
