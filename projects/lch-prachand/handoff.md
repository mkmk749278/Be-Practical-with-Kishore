# Handoff · lch-prachand (started 5 DEC 2026)

**Where it stands (5 DEC, ~10:05 PM IST): plan v2, title and three thumbnails APPROVED by the owner. Gemini media-scout requested the same day. Next: step 4 facts (P04, P12–P16, P22 open), then the opening first and its promise check.**
`research` request pushed and the wake-up email sent (Drive `English/lch-prachand/handoff/to_gemini.md`, wake-up on
PR #66).**

## Next, in order
1. Pull Gemini's research, check it (`review/gemini_research_check.md`), open every primary source ourselves (TOI and ET
   refuse our fetcher: PIB first, else a Termux job).
2. `research/landscape.md`: what everyone says vs the primary record, **our edge in one sentence**, the objection
   ledger, the story bank, `search_terms.md`, `claims.csv`.
3. The plan (§5) with the title and three thumbnails first. The title needs a contradiction from the record, not
   "Apache fails" (unsourced). Release at 10:30–11:30 AM IST.

## 5 DEC ~10:50 PM IST: full narration v1 written
- `vo.txt` (1,615 words, about 11 min) and `narration.md` (chapters, claim map, open items). `spoken_english_check` passes.
- Claims: P12 (Brahmand), P15 (DD News: 330 Dhruv grounded, 3 killed) and P22 (GAO: 24 Apaches, "not ordered into combat")
  are confirmed by our own reads. New rows: P23 (built from Dhruv), P24 (Shakti with Safran), P25 (our ₹400 cr calc).
- **Must close before recording:** P14, P23, P24, the crew's ranks, and a source for P09. Each one has a fallback line in narration.md.
- The Gemini narration-review handoff, with fact leads, was pushed with `--pr 66` and the email sent. Next: pull, check, fix, then the owner approves the narration.

## 5 DEC ~11:40 PM IST: narration v2 (fresh-every-film rewrite)
- The owner: "our videos seem the same… show our creativity each video differently"; Gemini's review agreed (`review/gemini_narration-review.md`, check in `_check.md`).
- v2 is rebuilt on height (the film climbs). Spoken-English and **sameness** checks pass (`scripts/sameness_check.py`, new). Rule added: PLAYBOOK §5.2a, CLAUDE.md, GEMINI.md.
- Claims: P04 (Pillai and Hari Nair at the first flight), P09, P23, P24 confirmed by our reads; P26 (metres) added. **Open: P14** (fallback line in narration.md).
- Next: the owner approves the narration, then the recording blocks.

## 5 DEC ~11:55 PM IST: narration v2 APPROVED by the owner
- One recording block (8,502 characters, under the 10,000 limit), given in the chat. Next: the owner generates the take in the ElevenLabs app (Akash, Eleven v4, Creative 0.0, similarity 50%) and uploads it with `upload_vo`; then the take check and Resemble Enhance on Modal.

## 5 DEC ~11:25 PM IST: audio APPROVED and locked; overnight build begins
- Owner: "Audio approved lock it and no enhances for this take use as it is." Take `assets/vo/lch_take01.mp3` (527.2 s), Drive `vo/raw/lch_take01.mp3`, `vo/lock.json` (SHA-256). `vo_take_check.py` OK (median 0.291 s a word); `align/` 169 sentences, 166 high confidence.
- Owner's overnight mandate: fresh, cinematic visuals (§5.2a); use Termux and Gemini; complete as far as possible; the 4K is fine if Claude and Gemini both agree; questions wait for the morning. No YouTube upload without the owner.
- In progress: `tools/word_times.py` → `vo/timing.json` (needs `faster-whisper==1.1.1` and `av==14.2.0`); footage pull into `assets/yt/`.
- A check-in is scheduled for 4:41 AM IST 6 DEC (after the usage reset) to continue.

## 6 DEC ~1:00 AM IST: the picture is built (overnight, no owner input)
- **Designed silences in the voice** (`tools/vo_pauses.py`, new): 10 pauses between sentences, 0.5–1.8 s (after the
  touchdown, the four names, "short of air", the saying, and the chapter turns). Room tone comes from the take itself,
  and no word is touched or moved. `assets/vo/lch_film.wav` is 536.6 s (the take is 527.2 s); `vo/timing_film.json`
  drives the picture. **Owner check:** if you'd rather have the take exactly as recorded, delete the `--pause` list and
  rebuild. Nothing else changes.
- **Remotion** `remotion/`: the "thin air" look (treatment.md). The altitude tape rolls with each spoken height; air
  motes follow the true density ratio; quotes and names fog in on cold glass (EB Garamond, a new face for this film);
  M1 (rotor, downwash, blade bite, power), M2 (engine starving), M3 (power needed vs available, the load); the Kargil
  "four in trail" set piece; maps in cobalt with the official boundary. Seven scene files, one per height.
- **Footage:** `footage_index.md`. DD India *Defence Dynamics* is the main source (cropped). The HELINA clip was
  **dropped**: it's a GKToday re-upload, not DRDO's channel.
- **Music:** eight library tracks, a different bed for each height and none from grid-7pm (`sound/score.json`).
  There's no music under the names: wind only.
- `remotion-render.yml` now plans from `vo/timing_film.json` when it exists (on this branch; it must reach `main` before the run).
- **Waiting on:** Commons stills for Marina Beach by day, Task Force Hawk (Albania) and the Aero India LCH (Commons
  rate-limited us; two fetch loops were running at once and are now one); Freesound CC0 sounds (rotor, wind, breath,
  sea, turbine).

## 6 DEC ~12:25 AM IST: sound designed, 720p r01 rendering
- **Sound** (`sound/sfx.json`, rooms in `sound/score.json`): CC0 Freesound recordings, logged in `media_manifest.csv`.
  Thin wind under the heights (Drass, Leh and Siachen, 5,140 m again), the sea and gulls at Marina, distant rotors
  (the open, the old fleet, Siachen, the return), the cabin as the test pilots climb in, the HAL floor. **The Kargil
  shootdown has no blast:** the rotor cuts at "hit" and only the wind stays. The effects sit 17–25 dB under the voice.
  Mix -14.3 LUFS, -2.5 dBTP, on Drive `mix/mix.wav`.
- **News excerpts ≤ 5 s:** every DD India and OTV use now plays at most 4.8 s of its source (`capRate` in `kit.tsx`:
  a long shot plays its span slower). The 12 s Siachen shot is split, and on "the landing you watched at the start"
  the opening's own shot comes back.
- **Commons rate-limited us (images and API).** Routing through another image CDN was refused (no proxies around a
  block), so each gap has an honest fallback until the still is in `media/commons_manifest.json` (`have()` in
  `stills.ts` swaps it in): Marina Beach is a drawn sea-level morning; Albania is **twenty-four parked outlines whose
  rotors turn on "trained" and stop on "never"** (OUR ILLUSTRATION; better than one 10 s still, so it stays even when
  the photo arrives); the first LCH shot is DD footage tagged FILE. Retry once the limit clears: `HAL_LCH_TD-1.JPG`
  (CC BY 3.0), a Task Force Hawk photo, a Marina Beach daytime photo.
- PR #66 merged to `main` (eec2c65). **720p r01** dispatched 12:20 AM IST, 18 runners (run 47556067058) →
  Drive `renders/lch_r01_720p.mp4`. Next: our review (review-cut), then the Gemini `cut-audit`.

## 6 DEC ~2:25 AM IST: Gemini's r02 cut-audit checked, fixes in, r03 rendering
- r02 (run 47561473209) reviewed by us; Gemini `cut-audit` came back FIXES_REQUIRED: 4 visual fixes, then clear for
  4K ("no further 720p audit round is needed"). All four CONFIRMED and fixed (`review/gemini_cut-audit_check.md`):
  the Mi-35 shot tagged MI-17, NO FLARES on the altitude badge, CC BY-SA authors missing on the memorial and Drass
  repeats, Tumakuru contrast (new `scrim` on `Place`).
- **Leh credit closed:** `File:From the top of Spituk.jpg`, author Adipalande, CC BY-SA 4.0 (read from the Commons
  file page; manifest rows restored). The 4K's last blocker is gone.
- Package drafted: `youtube/metadata.json` (title, chapters, description, tags; slot only *proposed*) and our SRT
  `youtube/lch-prachand.en.srt` (183 cues, numerals). **No upload without the owner.**
- **720p r03** dispatched ~2:20 AM IST (run 47567649056) → Drive `renders/lch_r03_720p.mp4`. Next: check the fixes
  in motion, then the 4K master (owner's overnight mandate: allowed if Claude and Gemini agree; Gemini agreed
  conditional on these four fixes).
- **r03 checked (~2:55 AM IST):** every fix in, mix unchanged. **4K master dispatched ~3:00 AM IST** (run
  47571673580, 18 runners) → Drive `renders/lch_master_4k.mp4`. Then: check the 4K (length, loudness, seams), and
  the owner approves the 4K and the upload slot. Proposed slot: 9 DEC, 11:00 AM IST.

## 6 DEC ~4:10 AM IST: the 4K master is done and checked
- Drive `renders/lch_master_4k.mp4` (1.22 GB, 3840×2160 at 60 fps, 32,314 frames = 538.57 s, 18 Mb/s; run 47571673580).
  −14.3 LUFS, −2.3 dBTP, LRA 3.5; no black frames; the same low-motion spans as r03 (all moving); SSIM against
  the r03 720p 0.991 on average, never below 0.967 (no seam or shard fault).
- **Owner next:** approve the 4K and the slot (proposed 9 DEC, 11:00 AM IST), then Claude uploads Private + scheduled
  with `scripts/yt_upload.py` (our SRT, playlist, AI answer No). Then Studio: Test & Compare with the two challengers,
  end screen, pinned comment.
- **Drive sharing note:** files in this film's folder show "anyone with the link: editor", inherited from a parent
  folder (not added by us). Owner's call whether to narrow it to viewer or private.

## 6 DEC ~8:05 AM IST: 4K APPROVED, uploaded and scheduled for 7:00 PM IST today
- Owner: "4k approved. Schedule for today 07:00pm." This overrides the proposed 9 DEC 11:00 AM slot and, for this film,
  the 10:30–11:30 AM rule of 5 DEC (owner's call).
- `scripts/yt_upload.py`: **`ooIs9BAxDFM`** (https://youtu.be/ooIs9BAxDFM), Private, publishAt 2026-12-06 13:30 UTC
  = **7:00 PM IST 6 DEC**; title "Kargil's Gunships Couldn't Climb. This Can."; main thumbnail "THIS HIGH?"; our SRT
  (English); playlist Practical India; made for kids No; AI answer No. Verified through the API; 4K processing was
  still running at upload.
- **Owner in Studio before 7:00 PM IST:** check the AI answer reads No; Test & Compare with "40% LESS AIR" and
  "BORN AT KARGIL" (Drive `thumbnails/`); end screen (Arjun or AIP film + playlist). After it goes public: pin
  Kishore's comment (sources in his first reply).
- Then: Studio checks at 24 h (7 DEC ~7 PM), 7 d (13 DEC) and 28 d (3 JAN). Freeze title, thumbnail and description
  during the seed wave. It lands two days after grid-7pm (4 DEC); watch whether it splits that film's audience.
