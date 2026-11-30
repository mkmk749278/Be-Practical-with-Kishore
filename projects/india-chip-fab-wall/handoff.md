# Handoff · india-chip-fab-wall (session closed 30 NOV 2026, about 3:45 PM IST)

**Title (locked):** India's ₹91,000 Cr Chip Fab. Why Only 28 nm? · Test & Compare "28 NM WALL" vs "WHY NOT THIS?"
· playlist "Practical India | Hard Truths, Simply Explained".

## Where it stands (all approved stages done; the cut is next)
| Stage | State |
|---|---|
| Research, plan, narration, facts | Approved (owner, 29 NOV). `claims.csv` 52 rows, `claims_check.py` passes. |
| **Audio** | **Approved (owner, 30 NOV)**: `assets/vo/semi_enh_master.wav` (Drive `vo/`), lock `2a9df94b7c60`, 614.0 s, mid-roll ask cut. |
| Word map | `word_map.md`, S0–S192. |
| **Scenes** | **Built for the whole film**: `remotion/src/scenes/p1_open_ch1` … `p5_end`, drawings in `parts/drawings*.tsx`; `Root.tsx` = `chip` (whole) and `p1`–`p5` (cut at S33, S62, S117, S167). `tsc` passes, every word cue resolves, about 84 stills checked on sheets and fixed. |
| **Footage** | 24 clips prepared (1080p60) in `assets/media/clips/`, listed in `media/clips.tsv`, lengths in `media/clip_durations.json`, checked in `review/footage_check.md`, licences in `media_manifest.csv`. YouTube spans (SCL Mohali via NDTV, Tata Dholera, DholeraTimes drone, ISRO room via HT, Micron India) are confirmed on frames grabbed at exact seconds. |
| **Heroes** | H1 `wafer` and H2 `euv` rendered, checked and prepared (`H1_wafer.mp4`, `H2_euv.mp4`; Drive `renders/clips/`). **H3 `duv` rendered (105 frames in Drive `renders/duv/`, checked on a sheet), NOT yet prepared:** the encode was interrupted, the broken file deleted. **`thumb` not rendered yet** (`h1_thumb.png` in photos is still the look-dev still). |
| **Sound r01** | `sound/score.json` (music by Gemini's ear, checked: `review/gemini_second-opinion_check.md`), `sound/sfx.json` (82 cues from `sound/make_cues.py`: the motif tick from `sound/make_tick.py`, 41 foley cues from 20 Freesound CC0 sounds, each page checked), `scripts/score_mix.py` → `assets/mix/` (-14.0 LUFS, -2.5 dBTP, music 12.4 dB under the voice, every SFX ≥ 4 dB under). Listening copy: Drive `sound/chip_mix_r01.mp3`. |

## Next steps, in order
1. **Prepare H3** from Drive `renders/duv/` (`scripts/gdrive_pull.sh English/india-chip-fab-wall/renders/duv <dir>`):
   `ffmpeg -framerate 30 -pattern_type glob -i 'duv_*.png' -vf "scale=1920:1080:flags=lanczos,minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,format=yuv420p" -c:v libx264 -crf 16 -maxrate 16M -bufsize 32M -movflags +faststart assets/media/clips/H3_duv.mp4`
   (takes several minutes: run it in the background). Add its length to `media/clip_durations.json`, upload to Drive
   `renders/clips/`. Then rerun `.venv/bin/python sound/make_cues.py` (the ticks follow H3's real length and playback
   rate) and `.venv/bin/python scripts/score_mix.py projects/india-chip-fab-wall`.
2. **Render the thumb plate**: `blender-render.yml` with shot `thumb`, frames `0-0`, step 1, shards 1,
   extra `--w 3840 --h 2160 --samples 128 --bounces 12` (dispatch with `gh api -X POST
   repos/mkmk749278/Be-Practical-with-Kishore/actions/workflows/blender-render.yml/dispatches -f ref=<branch> -f
   "inputs[...]=..."`). Then copy the frame to `assets/media/photos/h1_thumb.png` (the scenes use it at S0 and S176) and
   build the thumbnail main and two challengers (§15).
3. **Our own stills pass with the real heroes and clips** (`scripts/remotion_stills.mjs`, every cue; the stills so far
   skipped hero frames because the heroes were missing). Watch for: the small tin drop in H2 on a phone (label is
   ILLUSTRATION · SIMPLIFIED); hero shots never held past their last frame (S70–S73 were split for this).
4. **Wire the mix into the render**: `Film.tsx` plays `assets/vo/<timing.audio>` (the voice only). For r01 the
   composite needs the mastered `assets/mix/mix.wav` instead (check how phwr-700 did it before changing).
5. **720p r01** on `remotion-render.yml` (≤ 15 runners, parts `p1`–`p5`), then `smooth_audit.py` and our review (§13.1),
   then the Gemini **cut-audit** with `chip_mix_r01`-sized proxies under 10 MB (Gemini's Drive limit), then the owner's
   approval. No 4K before that.

## Decisions and lessons from 30 NOV
- **Owner, 30 NOV:** audio approved; Termux footage in (two runs); music and SFX chosen by Gemini by ear.
- Gemini could hear only the 10 library tracks once shared as MP3s (the `Music-Library/` folder is not shared with its
  account; files over 10 MB fail). For more choice, share 128 kbps proxies of the other 29 tracks.
- Freesound rate-limits fast page loads (403 / empty pages): fetch one page every ~10 s; previews are
  `cdn.freesound.org/previews/<id/1000>/<id>_<user>-hq.mp3`.
- `tools/prep_clips.py` now scales 4K sources to 1080p before motion interpolation (a 4K clip took over 10 minutes).
- Confirm every YouTube span on frames grabbed at exact seconds (`ffmpeg -ss T`), never only on an `fps=` sheet: the
  sheet drifted and a first cut showed Tata's Jagiroad (Assam) site as Dholera.
- The bench in `chip_hero.py` is one large brushed plate (3 m tiles): at 0.75 m it read as stained floor tiles.
- Plan changes, written in `word_map.md`: the twelve plants are tiles, not state pins (not every town is sourced); the
  brush set piece is drawn in Remotion (no landscape brush footage).
- GitHub: the built-in GitHub MCP tools are retired here; use `gh api` (REST only).

## Notes
- The one wording point the owner may want in a re-take: "The smartphone in your pocket was India's top export" →
  "Phones like the one in your pocket…" (left as approved).
- If the owner prefers the raw voice, `semi_vo_master.wav` (lock `a95ab6e6bc66`) is the trimmed raw master.
