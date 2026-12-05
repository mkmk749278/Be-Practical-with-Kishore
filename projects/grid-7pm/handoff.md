# Handoff · grid-7pm (started 1 DEC 2026)

**Where it stands (4 DEC, 7 PM IST): RELEASED, scheduled 7:30 PM IST 4 DEC as `ch2i35mlOtE`** (see the last section). Earlier: Step 8, word-by-word build: all scenes built, still review under way, hero renders on Modal (see the last section). Audio final; word timing, footage index and word map done. `brief.md` written; angle picked; `research/landscape.md` draft 1 and a
draft `claims.csv` (6 confirmed from CSE and Parliament, 12 leads). The Gemini `research` handoff
was pushed and the wake-up email sent at 20:05 IST, 1 DEC (Drive `English/grid-7pm/handoff/to_gemini.md`).

## Next steps, in order
1. **Angle picked by the owner (1 DEC):** the coal boiler that must bend, with the water battery as the turn and the AI
   data centres as the hook.
2. **Done 1 DEC:** Gemini research pulled (`review/gemini_research.md`) and checked (`review/gemini_research_check.md`);
   IGEF test-run report and four PIB releases confirmed, `claims.csv` now 26 rows. The EAC-PM paper was fetched
   by the owner from the Internet Archive (Drive `research/eacpm_wp53.pdf`) and all ten lines confirmed. Also read:
   the CEA wear-and-tear report, Rajya Sabha Q 2545, the CEA PSP table. `claims.csv` 43 rows. **Plan v2 written (1 DEC)** after the
   independent review (`review_plan_v1.md`); `claims.csv` 50 rows. **Plan APPROVED by the owner (1 DEC, ~11:10 PM IST)**: title "India Throws Away Solar. Why
   Short at Night?", thumbnail "7 PM?" split horizon. On approval, the same day: Gemini `media-scout`, H1–H3 benches on Modal, step 4 facts (steam
   temperature, time-of-day tariffs, farm pumps).
3. `research/landscape.md`: what everyone says, the primary record (CEA thermal flexibility reports and the 40% roadmap,
   Grid-India daily reports, the EAC-PM 2026 paper, the 2012 blackout inquiry, CEA PSP status), our edge in one
   sentence, the objection ledger, the story bank (15+), pictures, `search_terms.md`, draft `claims.csv`.
4. The plan (§5) with the locked promise. It must answer the chip film's bridge line: "Who keeps your lights on then?"

## Open film before this one
`india-chip-fab-wall` was released on 1 DEC (`xdbS5nnQeFQ`; the owner rendered and uploaded it).

## Research notes (1 DEC)
- **Unread primary sources:** eacpm.gov.in returned 503 (the EAC-PM paper); its certificate chain also fails curl. The
  CEA wear-and-tear report PDF (`cea.nic.in/.../tprm/2026/08/18082026_Wear_and_Tear_Report_Final_2.pdf`) and the CEA PSP
  status PDFs 404: find their new links on cea.nic.in. CSE *Flex to Fix* downloaded and read.
- **Honesty point for the plan:** the boiler-damage story is contested. NTPC says flexing raises tube leaks (692 since
  FY22); the CEA panel found no damage it could pin on 55% running. Say "not proven yet", never "bending cracks
  India's boilers".
- **Title risk:** PHWR (a breakthrough frame) has 998 views in 4 days; catapult (31K) and Arjun (18K) were "₹ X has no
  Y". Keep the contradiction in this title: e.g. the ₹5,983 crore of sunlight thrown away at noon vs the shortage at
  night.

## 1 DEC night: plan approved → narration v1
- Plan approved (title "India Throws Away Solar. Why Short at Night?", thumbnail "7 PM?").
- **Narration v1** (`narration.md`, `vo.txt`): spoken-English and claims gates pass; promise check and creative pass in
  `narration.md`. 9,461 characters, one take.
- **Gemini, one combined request (23:30 IST):** narration-review + fact-check + media-scout (it replaced the 23:06
  media-scout request: the Drive `to_gemini.md` is one file, so a second push overwrites the first; lesson for §13.3).
- Next, in order: `pull grid-7pm` → `review/gemini_narration-review_check.md` → fixes → **send narration to the owner
  for approval** → recording block. In parallel: the Termux footage line from the scout; H1–H3 Blender scenes and the
  Modal 10-frame bench (cost first).

## 2 DEC: thumbnails from Gemini
- Owner rule (2 DEC): Gemini makes thumbnails; Claude removes the visible mark (PLAYBOOK §15.2). The owner's three in
  Drive `thumbnails/` checked against the plan: all three keep the promise. Cleaned, 16:9, 1280×720 JPG as
  `thumbnails/thumb_0*_clean.jpg`; "SAME POWER?" got the plan's "EXCHANGE PRICE, PER UNIT" label (G35). Feed check passed.
- Knock-on for the film: the opening's first frame (H3 Blender plate) must match the main thumbnail's look (solar field
  at noon left, coal plant glowing at dusk right); the Gemini image itself never goes in the film.

## 2 DEC morning: Gemini reply checked, narration v2
- Gemini's combined reply pulled and checked: `review/gemini_narration-review_check.md`. G47 "dead" NOT CONFIRMED (Deccan
  Herald live, quote verbatim). Narration v2: exhaust gas, Ramagundam split (keeps "up to"), Shree Cement named,
  two-shift wording (G44), gas line moved so ch. 3 ends on "Thrown away at noon." Gates pass.
- Footage: 16 spans from Grid-India, NTPC, THDC and The Hindu kept; 12 individual creators' clips dropped (licence rule).
  The Termux line is in the check file and went to the owner.
- **Next:** the owner approves the narration → recording blocks (Akash, v4) → `vo_take_check.py`. In parallel: Termux
  footage → `gdrive_pull.sh` → contact sheets; Commons/PIB stills; H1–H3 Blender and the Modal 10-frame bench (cost first).
## 2 DEC ~9:45 AM IST: footage check (second session)
- Termux run 1 (28 spans): 27 arrived, only ~5 usable, Gemini's timestamps were guessed (`review/footage_check_2026-12-02.md`).
- Termux run 2 (5 full corporate films): all five in Drive `footage/` by 9:52 AM IST (Grid-India 398 s, NTPC 2024,
  NTPC Kanti, NTPC 2023, THDC 2025). Next: scrub them ourselves for every beat.
- Audio: the owner generated and approved the take (2 DEC) and sent it in the chat at 10:39 AM IST (9:50, one take,
  -22.8 LUFS). Now in Drive `vo/raw/grid7pm_take01.mp3`. Aligned to `vo.txt` (`align/`, 198 sentences, 187 high
  confidence); `vo_take_check.py` OK (0.298 s a word, no long silences). modal-enhance run 46815446670: enhance OK,
  `vo/enhanced/grid7pm_take01_enh.wav` in Drive (589.8 s, 24-bit; the run shows red only because the link step after
  the upload failed). Re-checked: `vo_take_check.py` OK, top end +2.5 dB, one 0.2 s dip at 1:56. Gemini `audio-audit`
  sent 10:57 AM IST (asks APPROVED / APPROVED-RAW / FIX). Next: `pull grid-7pm` → `review/gemini_audio-audit_check.md`
  → the owner approves the final audio.

## 2 DEC 11:25 AM IST: audio final
- Gemini audio audit v1 (raw only, WAV too big for its connector) then v2 (both files, A/B by ear): zero wrong words,
  numbers, acronyms and names clean, no re-takes; v2 APPROVED-ENHANCED. Checked: `review/gemini_audio-audit_check.md`.
- **Final voice: Drive `vo/enhanced/grid7pm_take01_enh.wav`** (589.8 s, 44.1 kHz 24-bit), timed by `align/align.json`
  (198 sentences; re-time on the WAV before the word map: the MP3 has a 15 ms priming offset).
- Next: word-by-word timing and the word map (§10) on the enhanced WAV; scrub the five full films for every beat;
  H1–H3 Blender scenes and the Modal 10-frame bench (cost first).

## 4 DEC: word timing, footage scrub, word map
- Channel at the session start (4 DEC, ~10 AM IST): **702 subscribers** (627 on 3 DEC; ad Short B `NYoF8abz6ok`
  18K views, ad A 1.8K); chip film 3.8K views, 28 comments. Ad budget check at ₹600 still due (owner, in Ads).
- **Word timing:** `vo/timing.json` (every word of `vo.txt`, seconds + frames at 60 fps) by the new
  `tools/word_times.py` (faster-whisper small.en on CPU + script match + energy snap); method and checks in
  `vo/timing.md`. 1,609/1,698 words heard; sentence starts agree with the silence aligner to a median 0.01 s.
- **Footage:** the five official films cut into 751 shots (`tools/shot_sheets.py`) and read by us:
  `footage_index.md` (keepers by idea, drop list, crop rule for THDC's burned-in bugs, four gaps to fetch).
  Best finds: Kanti plant lit at blue hour (03#31, the thumbnail's real twin), Grid-India wall clock at 11:15 (01#26),
  a man switching on a bulb at home (03#25), THDC's "India's 1st var speed PSP machine spinning" (05#119), sunset
  over a solar park (05#149).
- **Word map:** `word_map.md`, generated by `scenes/word_map_src.py` (198/198 sentences; every cue resolved to its
  word's time). The film runs 9:50, so the plan's 12:30 beat times compress; order and shares kept.
- **Next, in order:** (1) gaps: Pinnapuram clip/photo, a data-hall stock clip, a ceiling-fan shot, Farakka and
  Jhajjar photos (a `fetch_media` bridge job for the clips); (2) H1–H3 Blender scenes, four 640 px stills each, then
  the Modal 10-frame bench and its cost (asked before anything past the free credit); (3) scene handoffs
  (`scenes/<id>.md`) and the Remotion project; (4) stills at every cue.

## 4 DEC afternoon: gaps filled, heroes on Modal, all scenes built
- **Gaps:** Jhajjar (Commons, CC BY 2.0), Pinnapuram (Sentinel-2, 27 APR 2026), data-hall racks (Pixabay, ILLUSTRATIVE
  FOOTAGE); Farakka is a map pin; the fan is a Three.js build; H3 is a Remotion composite of 03#31 and 01#53.
- **CEA committee report is a DRAFT** (watermark): every CEA row in `claims.csv` notes it and the screen label says
  "CEA COMMITTEE · DRAFT REPORT".
- **Heroes on Modal L4** (bench, about US$0.80 an hour): header 13.8 s a frame (600 frames ≈ $1.84), weld 16.3 s
  (480 ≈ $1.74), runner at 2560×1440, 96 samples, 8 bounces 12.0 s (720 ≈ $1.92). Total ≈ $5.5, inside the free
  credit. **Modal Starter allows 10 GPUs at once** (PLAYBOOK §14.1): 8 + 8 shards queue; the runner goes after.
  The `H1_*`/`H2_runner` clips in `assets/media/clips` are 10-frame bench stand-ins until the full renders land in
  Drive `renders/clips/`.
- **Remotion project** `remotion/` (pinned 4.0.534): five parts, all 198 sentences placed, `tsc` clean, every cue
  resolves (`tools/scene_cues.mjs`). New tools: `tools/clip_durations.py`, `tools/scene_cues.mjs`, `tools/doc_pages.py`.
- **Footage honesty catch (still review):** 03#28 is stock of Bangkok and 03#21 a foreign market, both inside
  NTPC's film; replaced by 03#66 (an Indian town at Diwali). THDC crop tightened to 1500:844:210:152 (its
  "CORPORATE FILM" tag and logo showed); NTPC's burned-in captions trimmed (02#23) or cropped (02#68).
- **Runner hero done** (Modal run 47293767887: 29 min on 10 L4s, so about 4.8 GPU-hours ≈ US$3.9, twice the bench
  estimate: container start, textures and kernel builds are not in the per-frame bench). Header + weld rendered in
  36 min on 16 shard slots. All three hero clips are in `assets/media/clips`. Lesson: budget ×2 the bench for a full run.
  The frame upload to Drive takes the runner 1.5–2 h (16-bit PNGs); the clip lands first, so pull it and move on.
- **No frozen clips:** `tools/clip_freeze_audit.py` lists shots longer than twice their clip; `tools/clip_loop.py`
  lengthens still-reading clips forward-then-back (`media/loop_clips.txt`); people shots were split instead.
  A second foreign skyline (THDC's India Gate span ran into stock of a Bangkok-like city) trimmed out.
- **Next:** check the second still pass → render
  parts (GitHub runners, ≤ 15) → music and sound (§12) → our review → 720p cut → Gemini `cut-audit`.

## 4 DEC evening: renders, mix, r01 review
- **Owner (4 DEC):** up to 18 GitHub runners while nothing else runs there (CLAUDE.md, PLAYBOOK §14.1, the workflow cap).
- **Render media** in Drive `render-media/` (clips, photos, document pages; `scripts/gdrive_sync.sh`), voice in
  `vo-render/`. `timing.json` now carries `durationInFrames` (35,508), which the render plan reads.
- **Mix r01** (`sound/score.json`, `sound/sfx.json`, `scripts/score_mix.py`): one Lyria bed per act, 1 s of silence
  before the H1 and H2 reveals, CC0 cues reused from the chip film. Bed at −34.5 dBFS RMS measures 23.3 dB under this
  voice in speech (the chip's −28.5 would have been 17 dB: this take peaks higher for its RMS). Master −14.2 LUFS,
  −2.5 dBTP. Drive `mix/mix.wav`.
- **r01 720p** (run 47301987131, about 25 min on 10 runners): `renders/grid7pm_r01_720p.mp4`. Our review in
  `review/review.md`: no flashes, clean seams, 10 freezes on drawn scenes, all fixed → **r02** (run 47306479277).
- **Next:** measure r02 → Gemini `cut-audit` (an MP3/480p proxy under 10 MB is not possible for video; share the
  720p from Drive) → independent viewer review → the owner approves the cut → 4K once.

## 4 DEC 4:00 PM IST: r03, Gemini cut audit, r04
- **r03** (run 47311395992): r02's picture with the polished-voice mix: −14.1 LUFS, −2.4 dBTP, 591.8 s.
  Drive `renders/grid7pm_r03_720p.mp4`.
- **Gemini cut-audit** (PR #61 loop): FIXES_REQUIRED, audio and first minute PASS. Our check, item by item:
  `review/gemini_cut-audit_check.md` (7 confirmed or partly, 1 not confirmed; long-hold notes kept for the viewer
  review). Fixed in code: counter prefix and decimals, credits never stack across a dissolve, blank openings on three
  drawn scenes, the foreign-looking 01#1 aerial replaced everywhere (03#274, 03#20), whole-India establishing maps.
- **r04** (run 47316640278, picture only; the r03 mix is unchanged) → measure → independent viewer review → the owner.

## 4 DEC 5:10 PM IST: r04 approved, 4K master rendering (session closed)
- **r04** (`renders/grid7pm_r04_720p.mp4`): Gemini r03 fixes in, −14.1 LUFS, −2.4 dBTP, 591.8 s, 0 freezes.
- **The owner approved the cut and ordered the 4K** ("Start render in 4k and close session with handoff").
  The 4K master: run **47328916875** (scale 2, 18 runners, commit dc9e692, which adds the 23 GW counter appearing at its
  value) → Drive `renders/grid7pm_master_4k.mp4`, joined with the r03/r04 mix (`mix/mix.wav`).
  If the join fails but the shards pass, re-join with `join_from=47328916875` (shards kept 7 days); the output name
  must end in `.mp4` (a bare name failed the r04 join).
- **Gemini round 2** (fix check + five-viewer review of r04) was sent at 4:33 PM IST and had not answered at close;
  the PDF the owner uploaded was the 2 DEC audio audit. Its reply arrives as `@claude [GEMINI-RESULT]` on PR #61 (or
  `scripts/bridge_inbox.sh`, Gmail `[GEMINI-RESULT]`). The cut is approved, so treat it as notes for the package and
  the next film unless it finds a factual error (then tell the owner before upload).
- **PR #61 is not merged yet, on purpose:** a merge to `main` starts the Drive bundle job, a 19th runner while the 4K
  holds 18. Merge it once run 47328916875 is done, then delete branch `ccr-59d546da-dqbmbt`.
- **Next session:** (0) merge PR #61 after the 4K; (1) pull the 4K by path, measure (3840×2160, 35,508 frames, −14 LUFS, ≤ −1 dBTP, lengths), spot-check
  frames at the fix points; (2) the package from the lock (§15): `youtube/metadata.json` (title "India Throws Away
  Solar. Why Short at Night?", description, chapters), our SRT from `vo/timing.json`, the three thumbnails ("7 PM?")
  checked and exported 1280×720; (3) the fresh-facts gate within 24 h of upload; (4) `scripts/yt_upload.py` Private,
  scheduled for the owner's slot, AI answer No; (5) the owner: Studio checks, Test & Compare, end screen, pinned comment.

## 4 DEC 6:50–7:10 PM IST: 4K checked, uploaded, scheduled 7:30 PM IST
- **4K master** (run 47328916875, Drive `renders/grid7pm_master_4k.mp4`): 3840×2160, 60 fps, 35,508 frames, 591.8 s,
  −14.1 LUFS, 23.5 Mb/s. Spot frames at 12 points and side by side with r04 at 0:20–2:02: identical to the approved cut
  (the 212 GW at 0:20 is the counter on its way to 271).
- **Package:** `youtube/metadata.json` (title locked at the plan, description with chapters, tags, playlist), our SRT
  `youtube/grid-7pm.en.srt` (218 cues, `youtube/make_srt.py`), the three Gemini thumbnails (clean, 1280×720).
- **Uploaded** by `scripts/yt_upload.py`: `ch2i35mlOtE`, Private, publishAt 2026-12-04 7:30 PM IST, thumbnail, SRT and
  playlist set, AI answer No. Owner's order: "schedule for today 7:30pm".
- **Fresh facts:** quick pass in `review/fresh_facts_2026-12-04.md` (record, Tehri, NTPC trials hold; the CEA report is now
  final on cea.nic.in, our label says draft: a note, not an error).
- **Owner in Studio:** Test & Compare with thumbs 02 and 03, end screen (chip film `xdbS5nnQeFQ` + playlist), the pinned
  comment (to write: `pinned_comment`/`pinned_reply` in metadata, then `yt_upload.py --comment ch2i35mlOtE`).
- **Next:** pinned comment and sources reply; Studio checks at 24 h (5 DEC 7:30 PM IST), 7 d, 28 d; Short 48–72 h later.
## 4 DEC: owner decision on feeling
Narration and audio stay as approved. In the build, add feeling in the picture: the named control-room and plant
crews, the 7 PM homes, the farmer's night pump, as real people on screen in every chapter (sourced footage only).
The new film shape (PLAYBOOK §5.1a) is trialled on the next film, not this one.

## 4 DEC ~7:25 PM IST: new main thumbnail (owner)
- The owner made a new "7 PM?" in the Gemini app (solar field at noon on the left, glowing coal plant at sunset on the
  right) and sent it in the chat. The mark sat lower and further right than the 1376×768 template place:
  `thumb_finish.py` with the template removed a star from the fog instead, so `--detect` was used (mark at
  2591–2688, 1375–1472 on 2752×1536). Corner checked at 100%. Set on `ch2i35mlOtE` by the API before release.
  The old main joins the challengers for Test & Compare. The v2 Gemini request (`handoff/to_gemini_thumbnail.md`) was
  stopped by the owner before the email; not sent.

## 5 DEC ~8:50 PM IST: main thumbnail swapped to "SAME POWER?" (owner)
- At 25 h: 148 views (10th of the last 10), CTR 2.4%, average view 3:29 of 9:52. Clicks are the problem, not the film.
  No Test & Compare was running (owner). `thumb_02_challenger_same_power_clean.jpg` was set as main through the API.
- **Freeze:** title, description and thumbnail stay as they are until the 7 d check (11 DEC). If CTR is still under 3%
  then, bring the owner two title options without the word "Short" (it can read as a YouTube Short).
