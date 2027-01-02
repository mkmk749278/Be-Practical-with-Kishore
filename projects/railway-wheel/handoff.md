# Handoff · railway-wheel (started 5 DEC 2026)

## CONTINUE HERE (2 JAN 2027, 7:10 AM IST)
- **The owner's take is in** (Drive `vo/raw/whl_b01.mp3`, 8:23, one take). Speech recogniser against `vo.txt`: every sentence there, no skipped, repeated or added words; take check OK. Pronunciation still needs Gemini's ear.
- Timing locked on the raw take (`vo/timing.json`, 161 sentences). Sentence numbers in `treatment.md` and `vo/pauses_v1.txt` (+33.8 s of silence, film voice about 8:57) follow it.
- Soft enhance done (A/B: 0 windows over 8 dB, timing unchanged, words rechecked). Film voice `assets/vo/whl_film.wav` 8:57 with the pauses, timings `vo/timing_film.json` (93% of words on the heard word). Both files are rebuilt with `vo_lock.py`, `vo_words_refine.py`, `vo_pauses.py` (pauses in `vo/pauses_v1.txt`).
- Gemini `audio-audit` out on PR #91 (7:14 AM): the audio is approved only once it answers.
- Our hero shots: `scripts/blender/wheel_hero.py` (coin 600 frames, spin 800, crack 900), stills looked at. Place them: coin starts film frame 3200, spin 3791, crack so that its 3.0 s falls on "ran" (7400). Bench 6.0 s a frame on an L4: 2,300 frames, about US$3.50, inside the month's free credit. Full renders sent 2 JAN 7:35 AM IST (crack 53232748899, spin 53232844889; coin failed on a missing font, fixed, sent again as 53234040258) to Drive `renders/clips/`.
- `remotion/` set up from the magnet film (composition `wheel`); the three notebook scenes (`src/parts/notebook.tsx`) are built and looked at. `src/scenes/film.tsx` holds only our made shots so far: real footage goes in next.
- Footage batch 1: 51 clean clips cut and checked at both ends (`media/clips.tsv`; rebuild with `scripts/cut_clips.py projects/railway-wheel` after pulling Drive `footage/`).
- `src/scenes/film.tsx`: about 50 shots placed on their words and looked at; the GAPS comment at its top lists the sentences still without a picture. A gap shows the shot before it, held: fill every gap before the 720p render.
- `crack` master rendered, checked and placed (`assets/media/clips/hero_crack.mp4`, from Drive `renders/clips/crack_modal_master.mp4`; 15 s). The Ukraine to Chennai trip (S90-96) is drawn: `PageJourney` in the pencil notebook, boundaries from our India-view data.
- `spin` master rendered, checked and placed (`hero_spin.mp4`, 800 frames, covers S20-22). `coin` too (`hero_coin.mp4`, 600 frames, S18-19): all three heroes are done.
- Footage batch 2: 11 Pixabay clips (elephants, dough, Mumbai local, coaches, station, umbrella, office files) cut, placed and looked at; originals in Drive `footage/px/`; licences in `media_manifest.csv`. No idli on Pixabay; Wikimedia Commons answered 429, try it again slowly.
- Footage batch 3 (9:00 AM): Durgapur press, Chennai coach factory, Gummidipoondi site (JAN 2025), a foreign wheel plant and a wheel tester, all from videos already in Drive `footage/`; placed and looked at. Kitchen and platform videos queued on the phone (`20270102_0847`). 11-second cooking Shorts on YouTube look AI-made: never use them.
- Sound (9:05 AM): `sound/score.json` (nine tracks, none from the last three films; cut dead at S54 and S106), `sound/build_sfx.py`, own rail sounds `sound/make_rail.py` (needs numpy+scipy). Rebuild: `python scripts/score_mix.py projects/railway-wheel --timing vo/timing_film.json --voice assets/vo/whl_film.wav`. Mix in Drive `mix/mix.wav`, -14.1 LUFS, -2.5 dBTP.
- **9:45 AM: picture complete, 129 shots, none freezes** (the clip lengths were checked against every shot). Kitchen: Nisha Thaju (idli), Hebbars Kitchen (phulka, dough torn at S34). Station: a Vande Bharat arrives on "beautiful nose" (S158), waiting passengers at "Wait" (S106). Gemini's `media-scout` answered and checked (`review/gemini_media-scout_check.md`).
- **10:35 AM: r01 rendered** (run 53245158073, 541.3 s, -14.1 LUFS) and watched by us. Changed for r02: one shot at 1:16 (was three cuts in 2 s), passengers under "people could die", real stacks of wheels at 4:00, the Raebareli arm at 6:18, the page split at 7:34, the wheel tester under "300 trial wheels", no cropped heads at 8:02.
- **Audio APPROVED** by Claude and Gemini after the "Calcutta Metro" slip was lifted out (`vo/lift_kolkata.py`, `review/gemini_audio-audit_check.md`); new mix in Drive.
- **r02 made, checked, audited by Gemini** (`review/gemini_cut-audit_check.md`: 7 of 9 points taken).
- **r03 rendered and watched whole** (run 53259290197; 541.3 s, -14.1 LUFS, no frozen picture) -> `renders/railway-wheel_r03_720p.mp4`, sent to Kishore 2 JAN. **WAITING: his yes to the cut.** Then: fresh facts, 4K master once, Private upload, Monetisation ON by him.
- DONE: `render-media/clips` and `vo-render` to Drive, then `remotion-render` comp `wheel`, 2/3, name `railway-wheel_r01_720p.mp4`; own review; Gemini `cut-audit`; Kishore.
- Gemini `media-scout` out on PR #91 for the seven footage gaps.

## Earlier (2 JAN 2027, 12:45 AM IST)

**Narration v3 is LOCKED** (`vo.txt`; the owner left it to Claude and Gemini, 1 JAN night). **WAITING: his recording**, from `vo_blocks.md`, one block, file `whl_b01.mp3`.
Title: **We Built Vande Bharat. Why Foreign Wheels?** Thumbnails: MADE WHERE? (main), SAME WHEEL?, ₹900 CR? (`rw_03_v2_clean.jpg`).
Next: take check, enhance on Modal, Gemini `audio-audit`; word map; storyboard (the notebook with 256, hands with idli and chapati, the coin). Then the 720p cut: his gate.
Footage still missing: `research/footage_log.md`, last line. Interview transcripts: the phone retries them itself.
Before the render: fresh facts on W31 and W50 (railway approval, first delivery).

### Earlier tonight

**1 JAN, 11:35 PM IST:** Gemini's second opinion is in and checked (`review/gemini_second-opinion_check.md`). Title now **We Built Vande Bharat. Why Foreign Wheels?**;
SAIL's 4,720 Vande Bharat wheels are in the script. The narration review still runs on the first text, so **apply its edits by hand to the newer `vo.txt`, never copy its
full text over it**: our fixes since are Raebareli's two dates, the Ukraine maker, SAIL's wheels and the August delay. Thumbnail 3 is finished (`rw_03_v2_clean.jpg`; that image
carried two Gemini marks). Footage: `research/footage_log.md`.

**1 JAN, 10:50 PM IST:** title settled ("We Built Vande Bharat. Why Foreign Wheels?"). Narration v1 is in `vo.txt`, all gates pass, notes in
`narration.md`. Three Gemini answers are awaited: second-opinion, research, narration-review (viewer loop and eight angles). `vo_blocks.md` is made from v1 as a
fallback only: **do not send it to the owner until the reviews are in, or it is morning.** Footage: 17 videos and 2 transcripts queued on the phone. Two
jobs queued in the same minute overwrite each other (same file name): wait a minute between them. Before the render, open W35 and W46 in full.
**Un-parked: picked as the next film** (owner, 1 JAN: "Pick the best content and topic"; why: `projects/channel-research/2027-01-01/report.md`). Plan v3 is at the top of `plan.md`.
- 1 JAN ~10:30 PM IST: Gemini `research` (Deep Research, 12 questions) sent too, PR #91; both answers are pulled and checked by the session, never by the owner.
4. Release 11:00 AM IST, alone, once the magnet film has peaked.

**PARKED (owner, 5 DEC, ~9 PM IST):** defence films first until 1,000 subscribers (PLAYBOOK §1.4). Plan v2 stays
approved; the Gemini media-scout reply is saved but not checked or queued. Resume from "Next" below after the goal.

**Where it stands (5 DEC, ~7:30 AM IST, session closed): Step 3 done, plan v2 APPROVED by the owner (title, three thumbnails, story). Next: step 4 facts, then the opening first.** Picked by the owner from the 5 DEC shortlist
(`projects/channel-research/2026-12-05/report.md`). `brief.md` written. Gemini `research` request (with the 5-point
topic filter) pushed.

## Next steps, in order
1. Gemini `research` reply → `review/gemini_research_check.md` → open every primary source ourselves.
2. `research/landscape.md`: what everyone says vs the record, **our edge in one sentence**, objection ledger, story
   bank (the named Indian at the centre), `search_terms.md`, draft `claims.csv`.
3. The plan in the trial shape (§5.1a): title and three thumbnails first (Gemini `thumbnail`), independent plan
   review, the owner approves.

## Release slot (owner, 5 DEC)
10:30–11:30 AM IST (PLAYBOOK §15.4); no Short public in the 3 hours before.

## 5 DEC morning: research
- Gemini research (APPROVED, filter 24.5/25) pulled and checked: `review/gemini_research_check.md`. `claims.csv` 18
  rows: PIB 1907205, CSIR-NML 2007, the RKFL release and Swarajya confirmed; Hisar Express wheel break date corrected
  to 5 MAR 2026.
- `research/landscape.md` draft 1: edge, objection ledger, story bank. `research/search_terms.md`.
- Gemini round 2 sent (~7:45 AM IST, PR #65): the 2022 airlift text, the PAC 1988 report on Yelahanka, a named wheel
  engineer, any RDSO word on the 300 trial wheels (sites that block the cloud).
- Next: pull round 2 → landscape v2 → the plan in the trial shape, title and the three thumbnails first (Gemini
  `thumbnail`), plan review, the owner approves.

## 5 DEC ~8:40 AM IST: plan v2 approved
- **Owner approved plan v2 as is:** title "India Makes 2 Lakh Train Wheels. Not These."; thumbnails "MADE WHERE?" (main),
  "SAME WHEEL?", "₹520 CR?" (Drive `thumbnails/rw_0*_clean.jpg`); Sudhanshu Mani at the centre with both sides of
  cast vs forged (his blog W25–W28 vs CSIR-NML W08–W09).
- Gemini media-scout sent the same day (whole official videos; we queue `fetch_media` ourselves).
- **Next:** step 4 facts (W15, W22, W28–W30, the 1984 "other room"), then the opening first through the promise check,
  then narration v1 → Gemini narration-review + fact-check → the owner approves the narration.

## Session close (5 DEC ~7:30 AM IST): start here next time
1. `scripts/bridge_inbox.sh`; read the grid-7pm 24 h Studio numbers (thumbnail swapped to "SAME POWER?" at 10:30 AM IST
   by a scheduled check-in, if it fired: confirm on `ch2i35mlOtE`; if not, swap it, owner approved).
2. **Media scout:** `review/gemini_media-scout.md` (18 whole videos, 5 CC0 sounds) is saved but **not checked or
   queued**: check licences, then `scripts/studio_job.sh fetch_media railway-wheel URL ...` (owner's phone), then
   scrub the videos ourselves for every beat.
3. **Step 4 facts still open:** W29 axle load (the ICF/IRIMEE driver's manual is downloaded fine with curl:
   `grep "Maximum permissible axle load"`, line ~372), W30 contact patch ≈ 1 cm² (the Sheffield thesis failed from the
   cloud: try the KTH thesis link in `review/gemini_thumbnail.md`), W15 RWF 1984 (PAC 1988 report, eparlib blocked:
   ask the owner or Termux), W22 Titagarh BSE filing, W28 Mani's RINL ₹2,500 Cr figure, the 1984 "other room"
   (Shinkansen since 1964, TGV Paris–Lyon 1981–83, forged wheels: primary sources).
4. **Narration, the opening first** (plan §3): the viewer's own assumption (owner, 5 DEC; PLAYBOOK §6.1 #16):
   "Vande Bharat… built in Bharat, all of it, right? If you thought that, so did I." → axle forged in Bengaluru (W19),
   wheel from Ukraine (W13, W25) → the Chennai team built the train (W24) → "India makes two lakh wheels a year. Not
   this one." Promise check, then the rest (trial shape §5.1a; Mani's words as quotes, never his voice).
5. Then Gemini `narration-review` + `fact-check` in one request → the owner approves the narration → recording blocks.

- **1 JAN ~10:35 PM IST, the owner, going to sleep:** "Don't stop any work, both of you continue. I give the audio file in the morning. You complete everything, finalise, collect everything you wanted. Concentrate more on narration. We need more angles to review narration: what we are trying to convey, is it simple and the best way, flow, in every aspect." So: Claude finalises plan, title and narration tonight; he records in the morning. Cut, 4K and upload stay his gates.
