# Handoff · india-chip-fab-wall (updated 1 DEC 2026, Claude took over from Antigravity)

**Title (locked):** India's ₹91,000 Cr Chip Fab. Why Only 28 nm? · Test & Compare "28 NM WALL" vs "WHY NOT THIS?"
· playlist "Practical India | Hard Truths, Simply Explained".

## 1 DEC: what happened between 30 NOV and now
- The owner tried Google Antigravity on 30 NOV evening. It prepared H3, rendered the 4K thumb plate (now
  `assets/media/photos/h1_thumb.png` and Drive `render-media/photos/`), made thumbnails (Drive `youtube/`, still on the
  plate), rendered **r01** and **r02** (Drive `renders/`), and committed `GEMINI.md` and `.agents/` (its own rules).
  The owner was not satisfied and handed back to Claude.
- **r02 kept** (reasons look like owner feedback): real footage in place of several drawings in the open (S1 repair
  footage, S4 Tata staff, S9 PCB), watermarked spans out (the SCL clips carry an NDTV strip, the DholeraTimes aerial a
  `dholeratimes.com` mark), H3 and the brush capped so they stop repeating, a quieter, more emotional score (the bus
  about 26 dB under the voice; tracks in `sound/music_manifest.csv`), the small pill bottom-left.
- **r02 broke, fixed in r03:** first frame no longer the thumbnail's subject; a London (UCL) and a US Fermilab
  accelerator cleanroom under "SCL Mohali still works today" and "India has been printing chips…"; the LVM3 photo under
  "ISRO MISSION CONTROL · 23 AUG 2023"; the paint-brush metaphor told over a photo; empty plates at S3, S52, S138, S161,
  S162; a false-colour 304 Å Sun labelled "the Sun's surface"; a rainbow plate texture; lens ticks and plant clicks left
  in the mix for shots it had removed; the pill moved off the owner's ch.4 slot onto a mislabelled shot.
- **The SCL spans are cropped now** (6 % off the top, `crop=1806:1016:57:64`): the NDTV strip is gone; the originals
  are in Drive `superseded/render-media-r02/clips/`. The DholeraTimes aerial stays out.
- **SFX were never in Drive:** re-fetched from Freesound (same CC0 pages) and backed up to Drive `sound/sfx/`, the room
  tones rebuilt from them (`room_hvac` = fs_hvac twice with a 3 s crossfade; `room_coldwind`, `room_saltwind`,
  `room_city` = 40 s from fs_coldwind, fs_desertwind, fs_city). Music is pulled by file from Music-Library
  (`forensic/`, `bharat/`, `blueprint/`, `practical/`): `fx02 fx04 bh04 bh06 bp03 bp06 pr10` are not in
  `config/music_library.csv`, so `music_pull.sh` refuses them; copy them with rclone by path.
- **r03 720p** renders from branch `ccr-28904204-moiie0` (Drive `renders/chip_720p_r03.mp4`), then our review, the
  Gemini cut-audit, the owner.

## r05 → 4K master (1 DEC, owner: "that phone looks generic… refine as much as you can… render directly in 4K")
- Owner skipped Gemini for this round and asked for a dense review: r04 checked at 1 frame a second (618 frames) and
  `smooth_audit.py` (no dead silence, no freeze; 170 "hard cuts" = our 0.2 s cross-fades and cuts inside source clips).
- **Replaced with real material:** the drawn phone (S17, S27–S30, S167, S170) → Pixabay phone and board photos as
  prints on the bench (`Print`, `print()`); the house-icon plants (S18–S24) → Dholera, a cleanroom, packaged-chip pins,
  a CPU on a board, with the counts as tags; the cartoon wafers and die grids (S21, S85, S124, S130) → the H1 wafer
  hero; the road fork (S127–S132) → a night highway interchange; the icon people (S160) → Micron's engineers; the
  blank chip boxes (S163) → the CPU board with the three names. Licences in `media_manifest.csv` (Pixabay Content
  License); every file checked by eye, none AI. Still drawn on purpose: the physics (beams, brush, light path, the
  mirror the size of Rajasthan), the staircase (the "one step behind" data), documents, maps, calendars.
- **4K master** on 19 runners (owner raised the cap from 15): Drive `renders/chip_master_4k.mp4`. The mix is r03's
  (owner-approved); the drawn phone's unclip click at S17 now lands with the print.
- Next: the package (metadata, SRT, chapters from this master), the fresh-facts gate, the owner's slot, upload Private
  and scheduled with `yt_upload.py`.

## r04 (1 DEC, after the owner's full-motion audit of r03: audio, pacing, footage, brush, plasma, pill APPROVED)
- **Do not touch** the VO, `timing.json` or the mix (owner). r04 is picture only; the Drive `mix/mix.wav` is r03's.
- Owner's fixes: the CGI chip cut off the end of `TATA_staff` (trimmed to 4.2 s; SCL bay at S5 "print", the
  cleanroom robots from S57); no second minister clip (SCL wafer holds through S66); our H3 lens in place of the TNW
  lens photo (S65, S72); S151 navy radar drawn (`NavyRadar`, ILLUSTRATION: no clean licensed warship clip; Pixabay's
  are AI and failed the bar; Higgsfield has 0 credits); `server_board` cropped to the lower-left 72% (no DELL logo);
  the 1989 fire with rising smoke, flickering firelight and grain (`Fire`); Aditya-L1 cropped to the diagram.
- Ours: H2 EUV relit and rendered on **Modal L4s** (owner: heroes on Modal; OIDN denoiser fix; 24.5 s a frame,
  ~US$0.75); the thumb plate relit (deeper violet), thumbnails rebuilt (`youtube/make_thumbs.py`, Drive `youtube/`).
- Owner policy, 1 DEC (final): no AI-generated realistic footage or images, only uses that keep YouTube's AI-use
  answer No (PLAYBOOK §11). r04 complies: the radar is a drawn illustration, the fire stylised animation.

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

## Released (1 DEC 2026)
The owner rendered the 4K master and uploaded it: `xdbS5nnQeFQ`, public from 1 DEC, 16:44 IST. Studio at 24 h,
7 d and 28 d. The repo's r04 is the last cut built here; the uploaded master is the record.
