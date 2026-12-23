# navy-minesweeper · handoff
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
