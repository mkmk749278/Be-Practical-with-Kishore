# navy-minesweeper · handoff

## CONTINUE HERE (27 DEC, ~1:05 PM IST)
**The owner approved the 4K, 27 DEC: "Schedule today best time from now. First upload as unlisted or private after processing make public in best time."**
- 4K master: Drive `renders/minesweeper_master_4k.mp4` (id `1bO1MEdgoj4aNa4deP0MSwgR8GW6X_Gro`), checked (`review/review.md`).
- **Uploaded Private 12:58 PM IST: `OZ8KhKBN32I`** (thumbnail, SRT, playlist set; AI answer No). **Scheduled public today 1:30 PM IST** (first set for 3:30, moved up when processing finished at ~1:08), the owner's choice of today; **Monetisation ON, confirmed by the owner ~1:08 PM IST**; our morning slot (11:00) had passed.
- Fresh facts, 27 DEC ~1 PM IST (own search, 4 queries): no official tender notice or contract; Iran's mine claims and the American denials are in the news again this week, and the narration's wording still holds.

**Next, in order:**
1. DONE: public, confirmed 1:33 PM IST; comment and sources reply posted (`UgySu3o1v84y209sieR4AaABAg`).
2. DONE, seen in Studio 27 DEC: comment pinned, three thumbnails in the test, end screen (Kaveri film, most recent upload, subscribe), Monetisation On.
3. Studio checks: 24 h (28 DEC 1:30 PM IST), 7 d (3 JAN), 28 d (24 JAN). Freeze title and thumbnail while the wave runs. Then rare-earth-magnet-2.

**To rebuild in a fresh container:** `assets/` is not in git; pull Drive `render-media/`, `vo/` and `mix/` into `assets/` (the render workflow does this itself). Timing is locked in `vo/timing.json` (`vo/lock.json`); stills: `remotion/stills.mjs`; the mix: `scripts/score_mix.py projects/navy-minesweeper`.
**Other films:** tejas-radar check 26 DEC 11:10 AM IST (a scheduled task of this session), then 30 DEC and 20 JAN; `PI_OkQncOpg` look due 24 DEC; then rare-earth-magnet-2 (open filings M25 to M28, plan v2).

## Log
- 22 DEC ~11:00 PM IST: owner asked for a defence bottleneck film "where actually did mistake"; Claude picked this; owner: "Ok proceed with the minesweeper film".
- 22 DEC ~11:35 PM IST: Gemini research checked (`review/gemini_research_check.md`), plan v1 written, thumbnails and plan attack asked from Gemini on PR #84.
- 22 DEC ~11:55 PM IST: thumbnails back and finished (`thumb_finish.py --at 2447,1327,46`), plan attack taken, the Navy's 2023 request opened (steel, 87 m, robots inside the minefield): plan v2.
- **23 DEC ~6:45 AM IST: the owner APPROVED plan v2, the title and the three thumbnails.** ("Approved")
- 23 DEC ~7:15 AM IST: `claims.csv` (36 rows), narration v1 (`vo.txt`, 1,245 words, all gates but the panel), media-scout and narration-review sent to Gemini.
- 23 DEC ~7:20 AM IST: Gemini's loop back and checked, narration v2 in `vo.txt`; tender now reported issued (Deccan Herald, 5 DEC); footage job queued to the phone.
- 23 DEC 9:36 AM IST: the owner recorded v2 (`vo/raw/minesweeper_v2_take1.mp3`, 6:23, 184 words a minute). Aligned: 137 of 137, no repeat or squeeze.
  As with the radar film this is a listening take: **narration and audio are NOT approved until he says so by ear.** Pauses opened (`vo/pauses_v2.txt`, 7:22); enhance on Modal, run 51244071725.
- Footage job waits for Termux on his phone.
- 23 DEC ~9:50 AM IST: enhanced on Modal, A/B clean (balance within 1 dB, timing the same); listening version `vo/minesweeper_v2_listen.mp3` sent to the owner and to Gemini (`audio-audit`). **WAITING: his ear.**
- Gemini's audio audit (23 DEC, 9:49 AM IST): APPROVED (enhanced), no re-takes; it finds 3:02 and 6:14 pauses a little long if no music: carried by music and picture, trim 0.4-0.5 s only if the cut feels empty. Still WAITING for the owner's ear.
- **23 DEC ~11:18 AM IST: the owner APPROVED the narration (v2) and the audio (enhanced, paused take, 7:22).** Voice locked as `navy-minesweeper_film.wav`. Next: footage, scenes, heroes, 720p cut.
- Footage job 23 DEC 11:12 AM: 2 of 5 (sZE34UnPhxg, BXL6CAjwyFc). TaoG0Vrn7As is not available on YouTube (dropped); HOK8J8UTQ94 and 5U_LllZCvew gave 403, queued once more. DVIDS downloads work from the cloud.
- **Build, 23 DEC (~12:05 PM IST):** shot list, made shots, 60 clips, document pages, mix (-14.1 LUFS, same voice/bed balance as the radar film), `treatment.md`, `media_manifest.csv` all in. The two 403 videos arrived on the second try; GSL launch clips in Drive `clips/`.
- **Heroes on Modal** (3,324 frames, 8.6 s a frame on an L4, about US$6.4 of free credit): mine 51262770247, hall 51262789893, kadhai 51262809416, layers 51262829383, outline 51262849622 -> Drive `renders/clips/<shot>_modal.mp4`;
  copy to `assets/media/clips/hero_<shot>.mp4` + Drive `render-media/clips/`, then `remotion-render` (film navy-minesweeper, drive English/navy-minesweeper, comp minesweeper, 2/3) -> review-cut checks -> Gemini cut-audit -> the owner.
- `remotion/stills.mjs` + `shotlist.mjs`: a still of any frame, and every shot's start and length.
- The yard's report says its plastic-hull line can take ships of 70-80 m: never say the 87 m ship "does not fit".
- **At upload: Monetisation ON before the slot** (PLAYBOOK §15.4; owner, 23 DEC). At 7:22 it is under 8:00, so no mid-rolls.
- **23 DEC ~1:55 PM IST:** heroes mine, hall, kadhai, outline are in (local + Drive `render-media/clips/`, which was missing 25 stock clips and is now filled); `layers` (run 51262829383) still rendering: when it lands copy it the same way, still-check frames 6500 and 19814-20055, then dispatch `remotion-render` as `minesweeper_r01_720p.mp4`.
  Fault fixed: the 4.8 s excerpt cap was slowing our own 3D shots (needle never swung); `capRate` now skips `hero_`/`kv_`.
- **23 DEC ~2:05 PM IST:** internal 720p `minesweeper_r00_internal_720p.mp4` rendering (run 51286259137) for our own review only. **Its two hull-layers spots (6485-6539, 19814-20055) are a blank stand-in, and so is `hero_layers.mp4` in Drive `render-media/clips/`**: overwrite it with `renders/clips/layers_modal.mp4` (run 51262829383) before any cut leaves the studio.
- Run 51286259137: block 9000 failed because `stills/doc_ar65.png` (named in data, not in the scene code) was not in Drive; uploaded, and all the used stills and clips now match Drive by name and size. When the other blocks end: re-run the failed jobs of that run.
- **23 DEC ~3:40 PM IST:** `layers` run 51262829383 cancelled (killed for memory after finishing, three times over; tool fixed) and restarted on 10 GPUs, frames 0-469 (all the film uses): run 51305708521.
- **23 DEC ~3:55 PM IST:** all five heroes real; r01 (`minesweeper_r01_720p.mp4`) rendering with the six review fixes. Next: measure, look, Gemini cut-audit, the owner.
- **23 DEC ~4:12 PM IST:** r01 (run 51308425053, Drive `renders/minesweeper_r01_720p.mp4`, 449.98 s, -14.1 LUFS, no freeze or flash) checked by us; **Gemini cut-audit sent (PR #84)**, check-in 4:56 PM. Draft package in `youtube/metadata.json` (thumbnails still to pull from Drive `thumbnails/final/`). Then: fixes, the owner's approval of the cut.
- **23 DEC ~4:27 PM IST:** Gemini's cut audit back (FIX; viewers 8/7/8 satisfaction, all stay to the end) and checked (`review/gemini_cut-audit_check.md`): 14 of 15 points fixed in whole or part; `minesweeper_r02_720p.mp4` rendering (run 51314927251). Next: our check of r02, then the owner.
- **23 DEC ~4:45 PM IST:** r02 checked by us (`review/review.md`) and **sent to the owner for approval of the cut**. On his approval: 4K master once, fresh-facts gate, package, upload Private and scheduled, then ask for Monetisation On.
- **24 DEC ~11:05 AM IST, the owner on r02: "Actually audio feeling like cuts rather than flow once go through gemini review it can listen audio directly".** The cut is NOT approved. Cause measured: 80 opened silences (+59 s; radar film +28 s) and a bed that jumped 9 dB in each gap. **Version B** (`vo/pauses_v3.txt`: 49 silences, +20.7 s, 6:52 with the end card; `scripts/vo_reflow.py`; steady music) against A (r02) is with Gemini to listen to, blind (`audio-audit`, pushed 11:16 AM IST). Then: its changes, the owner's ear, `vo/timing.json` + `assets/vo/vo_full.wav` + `assets/mix/mix.wav` replaced, chapters, SRT, r03.
- **24 DEC ~11:40 AM IST, two more wishes from the owner:** "refine Visuals rather than using stock images, own creativity, like drawing" and "3d maps views, to show real like"; also "give the freedom to
  gemini think like creator". Done: 26 stock clips redrawn as pen and wash (`media/drawings.tsv`), three satellite fly-overs (Hormuz, Goa, Visakhapatnam), the new sound installed (6:55 with the end card; Gemini's
  breaths and six calm tracks; `review/gemini_audio-audit.md`), sound MP3 sent to the owner. Open letter to Gemini on the whole channel: `second-opinion` (PR #84). The timing before the reflow is in `vo/opened/`.
  Next: stills check, `dr_*`/`fly_*` clips and the mix to Drive `render-media/`, r03 720p, Gemini cut-audit, the owner. Canva: its connector can't animate, and its AI images break our no-AI-image rule; not used.
- **24 DEC ~12:00 PM IST:** Gemini's creator letter in and checked (`review/gemini_second-opinion_check.md`); 14 original drawings (`parts/drawn.tsx`), 8 painted sea views, 3 fly-overs; r03 `minesweeper_r03_720p.mp4` rendering. Next: our check, Gemini cut-audit, the owner (sound and cut both still to be approved).
- **24 DEC ~12:30 PM IST: r03 checked** (Drive `renders/minesweeper_r03_720p.mp4`, id `1l_VE9JsS1UbUTmTjo0sxTGxhYvUJTr19`), sent to the owner and to Gemini (`cut-audit`, PR #84). Next: check Gemini's answer, his approval of cut and sound, then the 4K.
- **24 DEC ~12:50 PM IST (owner: "audio review from scratch… I mean narration. Give the full freedom and creativity"):** the narration is open again. Gemini `creative` letter sent (voice only, blind; full rewrite allowed; verdict KEEP, MEND or NEW). No 4K until it is weighed and the owner decides.
- **24 DEC ~1:00 PM IST: Gemini's r03 cut audit checked; its picture fixes are built** (`review/gemini_cut-audit_check.md`), not rendered. Waiting for the narration letter (`creative`, with Gemini 5); then the four music breaths, r04.
- **24 DEC ~1:15 PM IST: the owner will record again ("I do record no problem in that. We need the best").** Narration v3 written (`vo_v3.txt`): told forward from 2010, INS Kozhikode as the clock, her last sunset as the peak (breaks plan v2's backward walk: Gemini drifted there twice, by ear and on screen). Sent to Gemini as a blind A/B with v2 (`narration-review`; M = v3, R = v2). Then the owner approves the text and records; no trims to the old take.
- **24 DEC ~1:20 PM IST: narration v5 is final** (`vo_v5.txt`), sent to the owner to approve and record. After his take: check, enhance, Gemini `audio-audit`, new timing, pictures rebuilt forward (countdown instead of most year cards), r04.
- **24 DEC 1:19 PM IST: the owner recorded v5** (`vo/raw/minesweeper_v5_take1.mp3`, 6:44; "Seems to Good"): narration v5 is now `vo.txt`. He asks if Resemble Enhance really helps the ear: raw against current and gentler settings, blind, by Gemini.
- **24 DEC ~1:50 PM IST, the enhance question** (owner: "is Resemble making refinement or what? which is good for ear? ask Gemini to compare both; can we refine its settings?"). Measured on v5: Resemble redraws the whole voice; on a clean take it changes little (tone within 1 dB, pauses 5 dB quieter, air above 16 kHz). `modal-enhance.yml` now takes
  `variants` (name:lambd:tau:grid|pause); **soft = 0:0.2:pause** is nearest the raw take, with no jump in the s sounds. Gemini's blind test of six files: **it could not hear them** (text only, no marks). A hearing test with hidden knocks, bells and wind is with it (`audio-audit`, round 1).
  The owner has two full listening versions, pauses opened (7:20, `vo/pauses_v5.txt`, timing `align/v5/timing_*.json`): **A = raw, B = soft** (Drive `vo/minesweeper_voice_A.mp3`, `_B.mp3`); told only after he chooses. **WAITING: his ear.**
- **24 DEC ~2:00 PM IST, the voice is B (enhanced, soft 0:0.2:pause).** Owner: "I think A is elevenlabs. But for me both seems to be same", then: "we need to re enhance, just to not being AI tic feel". Film voice: `assets/vo/navy-minesweeper_film.wav` (7:20), timing `align/v5/timing_soft.json`.
  He also hoped it would make an online synthetic-voice test less likely to flag it: told him we enhance for the ear only, never to beat a detector, and that it can't be promised. Next: pictures rebuilt forward.
- **24 DEC ~2:15 PM IST:** picture rebuilt to v5 (120 shots, all looked at), timing locked on voice B, new mix (ticking clock, five hushes; -14.1 LUFS). r04 720p dispatched (`minesweeper_r04_720p.mp4`).
- **24 DEC ~2:20 PM IST:** r04 rendered, measured and looked at; Gemini cut-audit requested. Owner's approval of the cut still due.
- **24 DEC ~2:42 PM IST:** Gemini heard and watched r04 ("close to lock"); its fixes are in (`review/gemini_cut-audit_r4_check.md`). r05 720p dispatched; then the owner's approval of the cut.
- **24 DEC ~3 PM IST:** r05 checked and sent to the owner: https://drive.google.com/file/d/1DnJRDmnO7r8IH0y41-1ekOXDtqpDYJ1Z/view . **Waiting: the owner's approval of the cut**, then 4K once.
- **27 DEC ~10:15 AM IST:** r05 looked at again shot by shot (two frames of each of the 120): ten small flaws fixed, 4K dispatched.
- **24 h check, 28 DEC 1:36 PM IST (Studio):** 4.3K views (radar at 24 h: 5,746; Kaveri's first calendar day: 3,039), shown 14.6K times, 3.9% clicked (radar's lifetime rate: 5.3%), average view 2:16 (30%), +5 subscribers (radar: 7 in four days), 13 likes, Browse 97%, no viewer comments yet.
  Retention, thumbnail test and revenue not in yet. The click rate is the weak point; three thumbnails share it, so the package stays frozen until the test or the 7-day check (3 JAN).
