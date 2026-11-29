# Handoff · india-chip-fab-wall (session closed 29 NOV 2026, about 12:50 PM IST)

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
- **A first join on the RAW takes exists** (superseded once the enhanced takes are in): `assets/vo/semi_vo_master.wav`
  (Drive `vo/semi_vo_master.*`), `vo/timing.json`, `vo/words.json`, `vo/captions.en.srt`, `vo/lock.json`,
  `vo/pauses.json`. Redo it on the enhanced takes (below); the method is fixed.

## Next steps, in order
1. **Audio on the enhanced takes** (the recipe that worked on the raw takes; ~10 minutes):
   - Compare raw vs enhanced (artefacts, sibilance, loudness, pause floor), then `vo_take_check.py`.
   - `scripts/vo_rejoin.py <b01_enh> <b02_enh> --gaps 3.5 --out assets/vo/semi_join.wav`
   - Planned pauses with room tone (not digital zero), each lengthened to its target: after "…the sky over Mohali
     turned red." → 3.0 s; after "…fifty thousand times every second." → 3.0 s; the take join after "It just pays
     for every stroke." → 3.5 s; after "…when the voltage drops, right?" → 2.5 s (the inline numpy step in this
     session; `vo/pauses.json` has the raw-take cut points).
   - Master: `aresample=192000,volume=+10.85dB,alimiter=limit=0.83:attack=0.5:release=40:level=false,aresample=48000`
     gave −14.0 LUFS / −1.6 dBTP on the raw join (loudnorm alone stopped at −14.9 to −15.1: the peaks). Re-tune the
     gain for the enhanced takes.
   - `scripts/vo_lock.py projects/india-chip-fab-wall --audio <master.wav> --fps 60 --outro 4` with **anchors**
     (the aligner drifted one sentence across the long pauses; `--anchor` is new in `vo_lock.py`), re-measured on
     the new file with `silencedetect=n=-38dB:d=1.2`: `"Fifteen fire engines.@…" "The mirrors come from@…"
     "Its tallest bump@…" "Which machines?@…" "So I will not guess.@…" "A thick brush can write@…"
     "If you want the next machine@…" "A chip tool feels@…"`. On the raw join: 128.4, 331.56, 340.0, 348.35, 351.11,
     352.76, 360.38, 584.69. Target: `timing.md` flags only the one-word lines ("Five.", "No.").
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
