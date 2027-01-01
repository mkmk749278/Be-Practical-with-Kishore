# Handoff · tejas-radar (started 22 DEC 2026)
- **22 DEC ~12:00 PM IST:** owner: "Yes, proceed with the Tejas radar film next". Brief and first-pass research written;
  Gemini `research` request prepared (PR #84).
- **22 DEC ~12:05 PM IST:** request emailed; Drive film folder `1qMeIayoQfN0P9kqhMfw3V9VgTEP_siHC` (handoff
  `1kgPVa1tmfOgvReF2Ae8NTpmM5v-Sdrta`, repo `1V8kaMYZdOhj5Ah0hs6lWjvE4joW-_1Q2`, thumbnails `1EuinHtAewt3Nrsbp7PZ9os6aX6hWzGkO`).
- Titles tried in `fit_check.py`: "India's 83 Tejas Jets Fly With Israel's Radar" 6/6 (but none is delivered yet, so "Fly"
  may mislead), "83 Tejas Jets, Not One With India's Radar" 6/6, "India Built a Tejas Radar. Why Fly Israel's?" 5/6.
- **22 DEC ~12:25 PM IST:** Gemini's research checked (`review/gemini_research_check.md`); 31 claims, every quote matched to its
  source; `plan.md` v1 written; Gemini `thumbnail` request (with an attack on the plan) prepared.
- **22 DEC ~12:30 PM IST:** thumbnails back, mark removed (`thumb_finish.py --at 2447,1327,46`), brightened; `plan.md` v2 after
  the two-sided review.
## Next, in order
1. **WAITING: the owner approves plan, title and thumbnails.**
2. Close the open claims listed at the end of `plan.md`.
3. After approval: media-scout, then the narration, opening first.
4. Release at 11:00 AM IST, alone, only once the last film has peaked.

## 22 DEC 2026, later
- **Owner APPROVED the plan v2, the title "India Built a Tejas Radar. Why Fly Israel's?" and the three thumbnails** ("NOT OURS?" main).
- media-scout sent to Gemini. Narration v5 written; our listener panel passed at v4 (8/8/8, trust 9; `review/review_ack.md`).
- The narration-review handoff (packs only, v5) is with Gemini. Then the owner's narration gate. No audio before it.
- Before the 4K: recheck T31 and every "December" or "end of March" line on release day.
- 12:50 PM IST: narration v6 (vo.txt): Das's FEB 2025 words added from the recording, Bhadauria's fairness line, trimmed; gates pass, about
  9 min. Gemini is still reading v5; merge its fair points into v6, then show the owner.
- Narration v7 (after Gemini's review of v5) sent to the owner for approval, 22 DEC. WAITING for that; no audio before it.
- Owner said "Refine more" on v7, then asked for a better viewer review instead of approving v10 (22 DEC). Review v3 built
  (`prompts/viewer_review_v3.md`); Gemini's own viewer loop took v14 to satisfaction 8/8/8;
  **v15 (its edits plus Claude's repairs) sent for approval, 22 DEC**. No audio before the owner approves.
- **No personal verdict from Kishore (owner, 22 DEC: "I don't have that much knowledge on this content so both of you decide").** Done in v15. The facts give the verdict.
- Owner, 22 DEC, on v15: "I do record and listen then only we do get real feel. With reading we can't." He records v15 as a listening take in the
  ElevenLabs app; narration and audio are then approved together by ear. Not approved yet.
- **Owner heard his v15 take (22 DEC): NOT approved.** "I think we are missing something... every video feel like stranger to each... missing some feel of
  human and natural. Ask Gemini to look at other channels too." The take is in Drive `handoff/radar_v15_take1.mp3` (5:04, about 180 words a minute: fast, earlier takes 145 to 160). Gemini watches our films and others
  as an audience (`projects/channel-research/2026-12-22/to_gemini_channel-feel.md`; answer `from_gemini_channel-feel`). No new take until then.
- Our comments (`scripts/yt_comments.py`: 875 from 246 viewers, 25 on two or more films) went to Gemini too, in Drive `handoff/our_comments.md`; kept out of git.
- **v16 (vo.txt)** ties the film to the engine and Kaveri films (Gemini's channel-feel report, checked in `projects/channel-research/2026-12-22/gemini_channel-feel_check.md`).
  Five questions asked to the owner; his answers go in, then he records once. NOT approved.
- Owner, 22 DEC: "Ok proceed" with no answers to the five questions: v16 goes to a second listening take without a personal line; nothing invented. Narration and audio are approved together by ear.
- **v17**: owner, 22 DEC: "you need to use your creativity in this areas… treat yourself as admin". The list ending and the early train added; replaces v16 for the listening take. Not approved; not heard by Gemini.
- **v17 take 1 received 22 DEC** (5:30, 182 words a minute; Drive `handoff/radar_v17_take1.mp3`). Aligned: 114 of 114 sentences, no repeat or squeeze. **Correction:** the pace is
  normal for this voice (Kaveri's take 182, the three before it 172); the calm in the Kaveri film was its pauses. Listening version with 36 opened pauses
  (`tools/vo_pauses.py`, list in `vo/timing_film.json`) sent to the owner. He has not said how it felt: narration and audio NOT approved yet.
- **NARRATION v17 AND AUDIO APPROVED by the owner, 22 DEC** ("Approved enhance and check enhanced version top[o]"), on the listening version with the opened pauses.
  `vo.txt` is locked. Enhance runs on the raw take; the same pauses are then opened in the enhanced one.
- Modal's monthly spend limit is reached (enhance run 51028620288 failed, 22 DEC): the enhance runs on the session's CPU (`tools/enhance_cpu.py`). **The 3D hero renders also need Modal: ask the owner or use the runners.**
- **Enhanced on Modal 22 DEC** (run 51030213045, the owner's new secrets; Drive `vo/enhanced/radar_v17_take1_enh.wav`). A/B: timing the same, all 114 sentences, balance within about 1 dB
  up to 16 kHz; one dip (raw time 4:50.5, "the first new jet", -10 dB) lifted with `tools/vo_level_fix.py ... 290.5-290.84`. Made from the MP3 copy (the connector stops at 10 MB):
  **for the film, redo fix and pauses (`vo/timing_film.json`) from the WAV.** Sent to the owner and to Gemini's audio audit.
- Owner, 22 DEC: "You no need to stop at every step do the best that's it". Carry on through the build without step questions; stop only for paid work and for his approval of the cut and the 4K.

## Build, 22 DEC 2026 (about 4:30 PM IST)
- Owner approved narration v17 and the enhanced audio. Owner: "You no need to stop at every step do the best that's it": Claude carries the build to the 720p cut; his gates left are the cut and the 4K.
- **Picture re-cut to PLAYBOOK §10.1a** (`scripts/shot_mix.py`): real 58%, drawn 28% (3% of it the end card), 3D 14%; no picture more than twice.
- **Heroes on Modal** (`scripts/blender/tejas_radar_hero.py`, 1920x1080, 64 samples, step 1, 2,686 frames, 8.3 s a frame on an L4, about US$5 of free credit).
  The clips start at the first used frame: nose 0, two 72, beam 276, desk 0, wait 48 (`startAt` in `film.tsx` counts from there). Runs 51039266492, 51039266623, 51039267207, 51039267458, 51039267574.
  They land in Drive `renders/clips/<shot>_modal.mp4`; copy to `assets/media/clips/hero_<shot>.mp4` and Drive `render-media/clips/`.
- **Then:** `remotion-render` (film tejas-radar, drive English/tejas-radar, comp tejas, 2/3) -> review-cut checks -> Gemini cut-audit -> the owner.
- T31 stays open on purpose (release-day check). The mix is in Drive `mix/mix.wav` (-14.0 LUFS).
- **r01 (22 DEC):** 366.3 s, no flash or freeze, -14.0 LUFS; our review found repeats, empty pages and inner cuts in clips (`review/review.md`). All fixed in **r02** (run 51057193071; one part hung on an apt mirror for 40 min and was redone, the step now has a time limit).
- **r02 cut audit (Gemini, 22 DEC): FIX**; ten of eleven points confirmed (`review/gemini_cut-audit_check.md`) and fixed in **r03** (run 51075982215), measured and looked at: Doordarshan stutter (25 fps padded to 30) and a half-empty page fixed in r04; a glimpse of a second scene at 3:31 fixed in **r05**.
- **720p r05 APPROVED by the owner 22 DEC (~8:40 PM IST).** 4K master rendering: run 51106448322, Drive `renders/tejas-radar_master_4k.mp4`. Then: check it, fresh-facts gate, package, the owner's 4K approval, upload.
- Package ready in `youtube/`; our fresh-facts search 22 DEC PASS (`review/fresh_facts_22dec.md`), Gemini fresh-facts sent. **Proposed release: 23 DEC 11:00 AM IST** (first jets reported due by the end of December); look for a handover again that morning.
- **4K master checked 22 DEC ~10:30 PM IST** (run 51106448322; Drive `renders/tejas-radar_master_4k.mp4`, id 1oWq0SkMcWzZl27Myx9rdl70x7lXIgsRR): 3840x2160 60 fps, 366.30 s, -14.0 LUFS, -2.4 dBFS, every frame matches the approved r05. Gemini fresh-facts APPROVED. **Owner: "Schedule" (22 DEC ~10:30 PM IST): uploaded as `xsnK2nqPmI0`, Private, public 23 DEC 11:00 AM IST;** thumbnail, SRT, playlist and AI answer No set.
- **23 DEC:** 10:00 AM IST look for a handover (if one happened, tell the owner before the slot); just after 11:00 AM `yt_upload.py projects/tejas-radar --comment xsnK2nqPmI0`, the owner pins it. Owner in Studio: Test & Compare challengers, end screen to the Kaveri film.
- 23 DEC 10:02 AM IST: no handover found in the news; schedule and processing checked before the slot.
- **PUBLIC 23 DEC 11:00 AM IST** (`xsnK2nqPmI0`); comment and sources reply posted 11:03 AM. The owner pins it. Studio checks: 24 h (24 DEC 11 AM), 7 d (30 DEC), 28 d (20 JAN).
- **23 DEC 1:26 PM IST: the owner found a film's Monetisation OFF in Studio** (our upload never asked for it; rule now in PLAYBOOK §15.4). WAITING for his "on" for this film and a check of the older ones. 6:07 long, so no mid-rolls.
- **23 DEC ~1:32 PM IST: the owner turned Monetisation ON for all films** (this one and the older ones).
- **24 h check, 24 DEC 11:15 AM IST:** **5,746 views**, 17 likes, 21 comments (4 viewer threads, all answered from the channel). Tejas-Kaveri had 3,039 on its first calendar day, the motherboard film 206. Average view, retention at 0:30 and 1:00, and subscribers gained are not in YouTube Analytics yet (2-day lag): read them 26 DEC. Channel at 1,050 subscribers. A Browse wave seems to be running: package frozen; the next film waits until daily views fall two days running. No Mk1A handover found in the news.
- **Check, 27 DEC ~10:10 AM IST (day 4):** 10,003 views, 24 likes. By day: 6,085, 2,264, then about 1,600 over 25 to 27 DEC. Analytics to 24 DEC: average view 2:28, kept 73% at 0:30 and 57% at 1:00 (above most of our films; the electronics film kept 61%), 0.7 subscribers per 1,000 views (6 gained; the Kaveri film 2.5). Watched, but not joined.
- **7-day check, 30 DEC 11:15 AM IST:** 10,026 views, finished: 15 views in the last 48 hours. By day 6,084, 2,260, 1,487, 139, 8 (23 to 27 DEC). 32.6K impressions, 5.3% clicks, average view 2:24 (39%), kept 72% at 0:30, 56% at 1:00, 35% halfway; +7 subscribers (0.7 per 1,000 views); ₹271.58. Browse 97%. All viewer comments answered. **The bet:** watched better than most, but it won few subscribers.
- **7 d check, 30 DEC 11:20 AM IST: 10,026 views, wave over** (6,084, 2,260, 1,487, 139, 8 a day). Average view 2:24 (39%), kept 72% at 0:30, 56% at 1:00. 7 subscribers (0.7 per 1,000), 25 likes, 4 viewer threads (0.4 per 1,000), all answered. **The bet (the viewer decides, twice): not proven.** No viewer thread answers the question, and Kaveri did better on all three measures (3:18, 2.5 subscribers and more comments per 1,000). Next: 28 d, 20 JAN.
