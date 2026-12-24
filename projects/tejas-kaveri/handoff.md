# Handoff · tejas-kaveri (started 12 DEC 2026, overnight)

**Owner, 11 DEC ~11:30 PM IST:** "Tejas first, start the brief… Finalise everything collect everything. Finalise
recording blocks i do record and provide you audio in the morning. After audio you just need to render."

## Where it stands (12 DEC ~4:15 AM IST)
- Brief, Gemini research (APPROVED, checked), claims T01–T33 (all gates pass), narration v2 (`vo.txt`, 1,316 words,
  7,112 characters = ONE recording block), plan v1 with the bet (the ladder), listener packs. **Waiting on the owner:
  plan, title, thumbnails and narration approval, then the recording.**
- Gemini combined request (narration review, three thumbnails, media scout) pushed 4:45 AM IST on PR #82: no reply yet.
- **Picture built before the audio:** `remotion/` on a provisional timing (`scripts/vo_provisional.py`, 172 wpm,
  7:44); every shot names its sentence or word, so the locked take re-flows it. Made graphics checked in stills.
  Footage cut: `media/clips.tsv` (13 clips, `--fast`; redo without `--fast` before the 4K).
- **Heroes on Modal:** `scripts/blender/tejas_kaveri_hero.py` (bay, swap, twin, run, taxi, fast, sky, nine; local
  test frames checked). Bench (bay, 10 frames) and the eight full shots queued through the studio worker
  (`gh_workflow`, branch `ccr-4b4252ba-e2jcer`), slow shots at step 2. Estimate from the electronics bench
  (10.4 s a frame at 2560×1440, 128 samples): about 2,760 frames ≈ 8 GPU-hours ≈ US$6.4. Clips land in Drive
  `English/tejas-kaveri/renders/clips/<shot>_modal.mp4` → copy to `assets/media/clips/hero_<shot>.mp4`.

## 12 DEC ~4:25 AM IST: Modal refused, heroes moved to the runners for the review cut
- `modal-blender` run 48892186939 failed: "Workspace … has exceeded its spend limit". Raising the limit is paid: the
  owner's decision. It also blocks the Modal voice enhance (the take can be used as recorded: LCH and BrahMos were).
- The studio worker sat 40 min on the fetch job, so the session dispatched directly (the Actions API answered) and
  removed its seven queued `gh_workflow` jobs.
- **Review-quality heroes on the runners** (`blender-render.yml`, now fetching library models): 1280×720, 32
  samples, 8-bit PNG; 20.8 s a frame measured; 8 runs, 17 runners (owner's cap 18). Frames to Drive
  `renders/<shot>/`; slow shots at step 2 (interpolated to 60 fps when the clip is made). The 4K master's heroes need
  Modal (owner) or a long runner run at 2560×1440.

## Next, in order
1. Owner's take arrives (Drive `vo/raw/` or an `upload_vo` job) → `vo_take_check.py`, enhance on Modal, A/B,
   owner approves the audio → `vo_lock.py projects/tejas-kaveri --audio …` (replaces the provisional timing).
2. Pull the hero clips; full clip prep; stills at every shot; render r01 720p on the runners (≤ 18 parts; cuts in
   `remotion/src/Root.tsx`); music and sound; our review; Gemini cut-audit; the owner.
3. Before upload: the fresh-facts gate (F404 deliveries, Mk1A deliveries, any Kaveri ground-run news).

## Open
- Thumbnails (Gemini job B). Title alternatives in plan.md.
- The 02 DD half-roll video was still uploading from the phone at 4:10 AM IST (not needed by the edit).

## 12 DEC ~7:00 AM IST: hero clips
- Made and checked: `hero_nine` (9.95 s), `hero_twin` (5.95 s), `hero_swap` (9.95 s). `tools/hero_frames_to_clip.sh`
  now passes the Drive client id (Drive refused the bare token).
- The outdoor shots showed the model's real serial (LA-5017): `jet_group()` left the fin patches behind. Fixed; run,
  taxi, fast and sky re-dispatched on 16 runners (old frames purged). bay still uploading.
- **Fix before the 4K:** the cut exposes the model's inner faces, which carry a smeared orange-green texture strip
  inside the bay (swap, nine). Give the faces inside the cut box the bay material, or hide them.
- **12 DEC ~7:35 AM IST: owner approved the title** "Kaveri Is Going Into a Tejas. Can It Fly?". Plan and narration sent again (plan.md, vo.txt) for approval.
- **12 DEC ~8:10 AM IST: owner approved the narration** ("Narration is fine") and asked for a link to film 1
  ("30 Tejas Jets Are Ready. Why Can't They Fly?", 28 OCT): **v2.1** adds S102-S103 (why engines are hard: the blade
  in heat above its melting point, claim T34, Cambridge) and S137 (we stood behind jets like these). 158 sentences,
  1,374 words, 7,412 characters, ~8:00 provisional. All four narration gates pass. Sentence ids remapped in
  film.tsx, Root.tsx, score.json and sfx.json (ids 102-134 +2, 135+ +3); pictures for the new lines added.
- **12 DEC ~9:20 AM IST: audio.** Owner's take (one take, 454.03 s) arrived in the chat; owner: "Enhance and use but
  not on modal… use kaggle". Resemble Enhance (Modal settings) ran as a private Kaggle GPU notebook
  (`tools/kaggle/enhance_kernel.py`, dataset `bpk-tejas-kaveri-vo`, 248 s on the GPU). A/B: same length to the
  sample, same peak, top end +2.6 dB, noise floor gone. Locked with `vo_lock.py` on the enhanced take (lock
  724c043f444f; flagged boundaries checked against the silences). Full clip prep done; mix -14.2 LUFS, -2.5 dBTP.
  All eight hero clips made and checked (serial covered in the outdoor shots). r01 720p dispatched on 18 runners.

## 12 DEC, ~12:15 PM IST: owner's audience note on r02
- Owner: "most visuals repeated… ghat road shows a plain road… not connected to visuals". Count: 19 clips for 7:54,
  hero_twin used 8 times, three heroes 5 times each. r03 stopped. Narration and audio unchanged.
- Done: ghat line now on real Indian footage (Pixabay 294400, Sikkim hill road, licensed) with the power gauge.
- Four new 3D angles written (fan, orbit, track, crane), not yet rendered (owner had interrupted the dispatch).
- Footage queued to the Termux worker (worker STOPPED at the time; needs the owner's restart): 5 news/official
  (12:12 job) + 6 from Gemini's media scout (12:15 job: DD India x2, The Hindu, NDTV, India Today Global, Mint). News
  spans ≤ 5 s, credited, no logo in the span; DD India checked for its watermark before any use.
- Gemini thumbnails arrived; the jet in A and C reads as a Mirage 2000, not a Tejas: not usable as is.

## 12 DEC, ~7:10 PM IST onward: straight to the 4K master (owner: "no more 720 cuts")
- r06 (7:54) passed our review and Gemini's cut audit; the owner chose a direct 4K once Claude and Gemini are satisfied.
- Hero shots were rendered at 1280×720 for the reviews: too soft for 4K. All twelve are re-rendering at 1920×1080
  (32 samples, denoised, 8-bit PNG): Kaggle GPU kernels `bpk-hero-fhd-a/-b` (private; one GPU session at a time,
  so part goes to GitHub `blender-render`, ≤ 15 runners). The 720p frames moved to Drive `renders/_720p/`.
- DD Aero India 2021 (hYUqCvx1XzU) fetched and REJECTED: a "DD EXCLUSIVE" mark sits mid-frame on every Tejas shot,
  no crop removes it. Real footage stays at about 35% (the owner's choice point; default taken).
- Then: frames → `tools/hero_frames_to_clip.sh`, clips to Drive, `remotion-render` 4K on ≤ 18 runners, our checks
  (freeze, loudness, silence, frames), fresh-facts gate, package.

### 13 DEC, ~4:20 AM IST: all twelve heroes at 1080p; 4K master rendering
- All 12 hero shots re-rendered at 1920×1080 on GitHub runners (taxi last, run 49029842087, 600 frames). One frame
  checked per clip: sharp and clean. Clips in Drive `render-media/clips/hero_*.mp4`; durations unchanged.
- 4K master dispatched 22:50 UTC (4:20 AM IST): remotion-render run 49036680871, scale 2, 18 runners, name
  `tejas_master_4k.mp4`. Next: check it (freeze, loudness, frames, length), then the owner's 4K approval.

### 13 DEC, ~5:00 AM IST: first 4K checked, one blocker fixed, 4K re-rendered
- First 4K (run 49036680871): 7:54, 3840×2160 60 fps, −14.2 LUFS, −2.3 dBTP, no freeze, no black; frames sharp.
- **Blocker found:** pib_air1/2/3 (PIB ryolgbuDNSg 23–45 s) carry a faint mid-frame "DD EXCLUSIVE" mark (visible on
  blue sky at 2:28 and 5:40; the whole aerial span 12–47 s has it). Never remove marks, so they are out: replaced by
  clean spans of the PM's sortie video (pm_blue 44.4–47.6 s, pm_wing 48.4–53.0 s) at S44, S52, S70 (pm_side then
  pm_wing), S115, S125, and pm_lift at S121. pm_bank (62.8–67.1 s) rejected: the PM's face fills the shot.
  All other real clips checked by frame averaging: clean.
- 4K re-render (run 49041798502, 25f8839): 7:54, −14.2 LUFS, −2.3 dBTP, no freeze or black; swapped shots checked,
  clean, tagged and credited. Drive `renders/tejas_master_4k.mp4` (id 1u_akKhIQUn1ldmYMqk3lRuhWSp_TAHz5).
  **Waiting: the owner's 4K approval**, then the fresh-facts gate and `yt_upload.py` at the next 11:00 AM IST slot.

### 13 DEC ~6:40 AM IST: approved and scheduled
- Owner approved the 4K: "Approved schedule it for today 11am ist". Fresh-facts gate PASS (`review/fresh_facts_13dec.md`).
- Uploaded **`L5tZO5guya8`**, Private, publishAt 13 DEC 11:00 AM IST; thumbnail A, our SRT and the playlist set
  (`youtube/upload.json`; metadata.json thumbnail paths fixed).
- Owner in Studio: Test & Compare with thumb_B_12kn_short + thumb_C_our_engine, end screen (most related film),
  pin Kishore's comment (`yt_upload.py --comment L5tZO5guya8` once public, sources in its reply).
- Due: Studio checks at 24 h, 7 d, 28 d; the bet (a ladder of five tests) judged at 7 d.

### 22 DEC ~11:45 AM IST: Studio check (day 9)
- 11,176 views, 67 likes, 28 comments. Daily 13–19 DEC: 3,039, 2,208, 1,876, 773, 475, 746, 1,230 (a second wave).
  Average view 38–45% a day against 29% for the rare earth film. 25 subscribers to 19 DEC, about 2.4 per 1,000.
- **The bet (7–8 minutes, a ladder of tests) looks good on watching so far;** the 28 d check closes it (the first Tejas film's daily figures were not compared today).
