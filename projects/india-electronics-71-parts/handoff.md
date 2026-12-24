# Handoff · india-electronics-71-parts (started 10 DEC 2026)

**10 DEC ~10:50 AM IST:** the owner chose "Electronics, reworked" (defence-first paused for this one film; audit in
`projects/channel-research/2026-12-10/report.md`). Brief written (`brief.md`, Drive `repo/brief.md`). Gemini
`research` request pushed with `--pr 76` and the wake-up email sent.

## Next, in order
1. **r02 (11 DEC):** collect the Modal hero clips (Drive `renders/clips/<shot>_modal.mp4`, masters `_modal_master.mp4`)
   into `render-media/clips/hero_<shot>.mp4`; the final sprites into `render-media/sprites/`; render `scan` and
   `back_together` on Modal once GPUs free up (`scan` needs `models: mlcc_fracture_broad`); full clip prep (no
   `--fast`) for the 25 fps sources (Syrma 03, TEAL 09, Pexels open) and the two re-cut spans; remix (music now runs to
   the last frame); render r02 720p on the runners; our full review; then the Gemini `cut-audit`; then the owner.
2. Before the 4K: hero masters (`_modal_master.mp4`, 2560×1440) in `render-media-4k`; open murata.com and
   titan.co.in for the source pages.
3. Release: 10:30 AM IST once ready and the last film has peaked (owner, 10 DEC: performance over fixed gaps).

## 11 DEC ~1:30 PM IST: r01 not shown; core visuals rebuilt in Blender
- Our review (`review/review.md`) and Gemini's cut audit (`review/gemini_cut-audit_check.md`) agree: the phone, case,
  board, layer stack and capacitor were flat SVG and read as slides. Owner: "Treat even the first cut as polished one
  only. Look at core visuals of our content." So r01 never goes to the owner.
- **Blender Cycles heroes** (`scripts/blender/electronics_hero.py`), each rendered on the film's own frames so its
  events land on their words (`scripts/blender/data/electronics_timing.json`, `remotion/src/hero_spans.json`): the
  phone laid out (S20) and back together (S163), the back coming off (S22), the board macro (S40–41), the parts
  stripped to the bare board (S72), the ten-layer stack with laser vias and the scrap (S82–89), one capacitor cut open
  (S125–127), the hair close-up (S128–129), the bump and short (S132–133), the bake and crack (S136–137).
- **A real capacitor:** Rik Littlefield's focus-stacked scan of a fractured MLCC (Sketchfab, CC BY 4.0, about
  0.71 × 1.07 mm), lit and filmed unchanged at S127, credited on screen and in `media_manifest.csv`. The Sketchfab
  iPhone 12 teardown was rejected (Apple logo, iOS screen, trade dress).
- **Sprites:** the phone back (with and without the sticker), the case with its bays, the battery, the board (stuffed,
  bare, glowing), capacitors, and film/power/tantalum parts, top-down on transparency; every bench shot and the tray
  slots use them in place of the SVGs.
- **Modal:** bench 10.4 s a frame at 2560×1440, 128 samples, one L4; the full set is about 4,000 frames (stack at
  step 2), about 11.5 GPU-hours, about US$9 inside the free credit. The workflow now fetches library models on the
  runner (`models` input) and can keep the 16-bit PNGs off Drive (`keep_frames: no`, plus a `_modal_master.mp4`).
- **r01 fixes in the edit:** Xiaomi strap clear of the Bengaluru pin; units counter holds at 2 until S27; Syrma glove
  span 166.6–168.5 (no executive), the mid-film pill over it; Flow (S64) on from its first frame; stack on screen on
  "stack"; a made shot for India's first small-capacitor plant (S111); crack on "crack"; TEAL span 139.6–143.6
  (no burned-in text); the end tray full and readable; the sign-off keeps moving; music to the last frame; an oven
  (S45); the quote over TEAL footage; repeats at 7:22–7:29 and 8:37 replaced with unused AT&S/TEAL spans.

## 10 DEC ~11:35 AM IST
- Gemini research pulled and checked (`review/gemini_research_check.md`); `claims.csv` E01–E21 (15 confirmed, 3 unverified:
  E12 TradeStat, E19–E20 MeitY PDF, which fails TLS from the cloud → Termux job).
- `research/landscape.md`: edge, objection ledger, story bank.
- **Title locked by the owner:** "Your Phone Is Made in India. Its Motherboard Isn't." (51 characters, owner's choice).
- `plan.md` v1 (teardown shape, beat sheet). Gemini `thumbnail` handoff pushed (`--pr 76`), email sent.
- Next: check the thumbnails, then the owner approves plan + thumbnails; meanwhile the media-scout and the Termux job for E19/E20.

## 10 DEC ~12:10 PM IST: thumbnails finished
- The owner made the three in the Gemini app (Gemini's agent did not pick up the handoff). Finished with `thumb_finish.py`
  (mark removed; image 3 needed the bright board area masked from detection), 1280x720 JPG, Drive `thumbnails/`
  (originals as `raw_0*.png`). All three readable at 168 px; bottom-right empty.
- Waiting: the owner approves plan v1 + thumbnails.

## 10 DEC ~12:20 PM IST: PLAN APPROVED (plan v1, title, three thumbnails as made)
- E22 added: six capital-equipment approvals (PIB 2247040), so the machines chapter has a start, not only a wall.
- Gemini `media-scout` pushed (`--pr 76`), email sent. Next: the narration opening first and its promise check.
- Still open: E12 (TradeStat), E19–E20 (MeitY PDF fails TLS from the cloud: the owner opens it on the phone, or a Gemini fact-check).

## 10 DEC ~12:55 PM IST: NARRATION v2 APPROVED (owner: "Give click to copy, I do record")
- One recording block (9,013 characters, under 10,000) given in the chat. Akash, Eleven v4, Creative 0.0, similarity 50%.
- Next: the owner uploads the take (`upload_vo` job or Drive `vo/raw/`); take check, listen to every cue (Buttt, Hmm, Wait), A/B, owner approves audio.

- **10 DEC ~3:00 PM IST: "Hmm" removed (owner: "not so good"); the gate now fails on it. Review panel rebuilt** from the
  CAIIB course's listener review (owner: "look at CAIIB repo about review panel"): blind packs from `vo.txt` only, two
  listeners each holding a belief (proud / doubter), a takeaway reader, gate 8+, four rounds
  (`prompts/listener_review_v2.md`, `scripts/listener_pack.py`, PLAYBOOK §13.2). Narration v3 → v7 through four
  rounds: clarity held at 7, flow 7 → 7.5, keep-watching 8, trust 8–8.5, takeaway 8/8; E37, E38 added (our calc).
  **Next: owner approves v7 (and decides "Buttt"), then two recording blocks.**
- **10 DEC ~12:35 PM IST (owner): NARRATION v7 APPROVED**, "Buttt" made plain "But hold on." (owner, after all eight
  listener answers flagged it), and "from August this year" → "from August twenty twenty six" (owner's Gemini check,
  9.5/10). Locked copy `review/vo_v7_approved.txt`; 9,034 characters = one recording block. **Next: the owner records
  `electronics_take01.mp3` (Akash, Eleven v4, Creative 0.0, similarity 50%), uploads it to Drive `vo/raw/`; then take
  check, enhance, A/B, audio-audit.**
- **10 DEC ~12:50 PM IST: take01 in (9:33), enhanced on Modal; owner: "use it".** Take check OK, A/B clean, word check
  clean except one soft "isn't" at 5:01 ("approval isn't production"), sent to the owner to hear
  (`review/audio_check_take01.md`). Alignment in `align/` (196 lines). Next: footage (media-scout still pending), build.
- **10 DEC ~1:00 PM IST: AUDIO APPROVED (owner): the enhanced take01 as it is;** the owner heard "isn't" clearly at 5:01.
- **10 DEC ~1:00 PM IST: Gemini media-scout found** (saved 11:20 AM IST as Drive `handoff/from_gemini.docx`, text in
  `review/gemini_media-scout.md`; `pull` missed it because the narration-review request, pushed 5 min later, replaced
  `to_gemini.md`). 10 official whole videos queued to the phone worker as one `fetch_media` job
  (`Studio-Queue/pending/20261210_1300_…`); Pexels 6755161, 7423951, 7609195, Wikimedia MLCC photo (CC BY 4.0) and
  diagram (CC0), 6 Freesound CC0 to fetch. Gaps: no plant film for Vishay, TDK, Deki, ASM.
- **10 DEC ~3:25 PM IST: build v1 done, r01 rendering.** "The repair bench" (`treatment.md`): one teal ESD mat under
  a lamp, a five-slot verdict tray (OURS, HALF OURS, COMING, NOT YET, JUST STARTING), brass = made here, steel =
  shipped in. Remotion code in `remotion/src/` (parts: bench, stack, cap, map; scenes c1, c3, c4, c6), word timings
  refined with faster-whisper (`scripts/vo_words_refine.py`, 92% of words placed). 66 footage clips
  (`media/clips.tsv`, prepped with `--fast` blending for the review cut only), `media_manifest.csv`, `word_map.md`,
  Pixabay verdicts in `review/footage_review_01.md`. Sound: seven library tracks none of the last films used
  (`sound/score.json`), CC0 bench sounds reused from the chip and PHWR films (Freesound refuses the cloud: 403),
  mix −14.1 LUFS, −2.5 dBTP (`scripts/score_mix.py`, now reads 0-based sentence ids). Drive: `render-media/clips`,
  `vo-render`, `mix/mix.wav`.

## 11 DEC ~3:55 PM IST: reference study and "fill the screen" (owner)
- Owner's references (Drive, two "Blueprints of Power" films) studied: `review/reference_study.md`. Owner: take what
  fits, not a blanket copy. Owner's main point: "we are not fully utilising the display screen" (now PLAYBOOK §9.2).
- Done in Remotion: per-shot fit (`remotion/src/fit.json`, measured by `remotion/fit_measure.mjs` with labels hidden;
  `Film.tsx` `<Fit>`), dark desk colours (`theme.ts` mat*), Mat sway removed, oven flicker and tray blink one-way,
  the key numbers as giant bold type, hand-enlarged two boards / chip vs / none ceramic / both true.
- Still to do for r02: the sound weight (sub bed, low hits, suck-outs; r01 sub-bass −38 dB vs −11/−17 in the
  references), proof cards with highlighted quotes, the dark-desk Blender heroes framed tight (10-frame Modal bench and
  cost first), a gentle shared footage grade, the 20 s watch-next bridge, audits, the 720p r02, the Gemini eye-audit.
  No 4K before that.

## 11 DEC ~5:40 PM IST: r02 build (sound, bridge, 2.5D heroes)
- Done: sound weight (`sound/score.json`: a sub bed, eleven low hits, four suck-outs, bus high-pass 30 Hz; mix −14.1 LUFS,
  sub < 60 Hz −18.7 dB, 594.767 s, on Drive `mix/mix.wav`); the Quote card enlarged with a marker sweep; the factory
  grade with a top and bottom shade; the 20 s watch-next bridge (`c6_end.tsx` `WatchNext`, the TV plays our own
  rare-earths film, `next_magnet.mp4` on Drive `render-media/clips`; **at upload, place the end-screen video element over
  the TV**); the flow and first-plant shots enlarged.
- **Modal is disabled** (workspace disabled after the free credit; the scan bench run failed with "workspace disabled").
  Owner: "Why not 2.5D?" So the four missing heroes (laid_out, stack, mlcc_c, scan) are now **Cycles plates rendered once
  on the session CPU** (`PLATES=1 … electronics_hero.py --shot <s>`; `PLATES_ONLY=a,b` re-renders some), summarised by
  `scripts/plates_meta.py` into `remotion/src/plates.json` and moved in `remotion/src/parts/plates.tsx`. Plates live in
  Drive `render-media/plates/` (runners pull them with the rest). The six older hero clips are graded into the dark desk
  in `kit.tsx` `Hero`. For the 4K master, re-render the plates at twice the size while the owner reviews r02.
- E12 (MLCC imports, unverified) is used nowhere: moved to `research_unused_claims.csv`; the facts gate passes.
- Next: plates final → stills check → upload → 720p r02 on the runners → our review → Gemini cut-audit → **Gate 4, stop**.
- **11 DEC ~7:30 PM IST: r02 720p rendered and reviewed** (`review/review.md`, seven fixes, re-rendered; Drive
  `renders/electronics_r02_720p.mp4`). The fifth missing hero (board close-up) is 2.5D plates too. One hold left (the
  drawer push stopped at frame 500 of 781), fixed in code for r03.
- **~7:30 PM IST: Gemini cut-audit requested** (PR #78 wake, email sent, 10 min check-in). **Gate 4: stop.** No 4K until
  the audit is checked and the owner approves the cut.
- **11 DEC ~7:35 PM IST: Gemini r02 cut-audit FIXES_REQUIRED** (checked: `review/gemini_cut-audit_r02_check.md`); both P0s
  confirmed and fixed (Syrma "250+ ENGINEERS" shot cut; Titan fade-to-black span replaced), plus the P1s.
- **~8:25 PM IST: r03 720p** (Drive `renders/electronics_r03_720p.mp4`, run 48799884783): 9:54.8, −14.2 LUFS, −2.3 dBTP,
  no freeze, no black, no flash; the fixed spots checked by eye. **Waiting for the owner's cut approval (Gate 4).**
  Then the 4K: re-render the plates at 2× first (session CPU), upload to `render-media-4k`, then the master.

## 11 DEC ~8:50 PM IST: rule audit (PLAYBOOK §0)
- **The bet, named after the fact:** the whole film as one teardown on a repair bench (the viewer's own phone opened
  layer by layer, Blender close-ups to a real fractured capacitor), our first film built around one object in the
  viewer's hand rather than a national machine. Breaks the default shape (§5.1a, the machine-at-work order). Judge at
  7 days: average view, first-minute relative retention (`scripts/yt_audience.py`), subscribers per 1,000.
- Known against the proven needs: the opening steps back at 0:21–0:34 (brands and years); the owner kept it as
  approved (11 DEC). Release at 11:00 AM IST, alone, once BrahMos has peaked.

## 19 DEC ~11:30 AM IST: two fixes and the 4K (owner: "Go with both fixes and render in 4k GitHub 18 runners")
- Channel at 1,040 subscribers; the Kaveri film (13 DEC, `L5tZO5guya8`) peaked (3,039 → 2,208 → 1,881 → 772 a day,
  40% average view, 2.3 subscribers per 1,000), so the slot is free. The owner chose to release this film and approved
  the cut with two fixes (this counts as the Gate 4 approval).
- **Title (owner, 19 DEC): "India Makes 99% of Its Phones. Not This Part."** (45 characters, `fit_check` 6/6; the old
  title scored 4/6). The title paper (S65–S67, `c3_board.tsx` `TitlePaper`) shows it, "This Part" lighting on
  "motherboard" in "That's the motherboard in the title", so the recorded line still holds. Thumbnails unchanged.
- **Opening cut (owner, 19 DEC):** S10–S11 (Apple Bengaluru 2017, Samsung Noida 2018) removed as whole sentences from the
  approved take and the master mix, frames 1404–1882 (23.400–31.367 s, 7.97 s; `vo/timing.json` `cut_19dec`). Every
  later word, chapter and hero span moved 478 frames earlier (`timing_r03.json`, `hero_spans_r03.json`,
  `captions_r03.en.srt` keep the r03 state). The map pins land on "brands" and "build" without the years.
  `fit_check --opening`: 0 step-backs. The cut is done on a runner (`.github/workflows/electronics-recut.yml`: the
  session's Drive token is refused today, `unauthorized_client`; the repo secret works). Originals kept in Drive as
  `mix/mix_r03.wav`; the cut voice is `vo-render/electronics_take01_enh_cut19dec.wav`.
- **4K plates:** not re-rendered at 2× (no Drive in the session, Modal disabled); the Blender plates and hero clips are
  enlarged inside the 4K render, labels and type are native 4K (the brahmos-3d precedent, 7 DEC).
- `youtube/metadata.json` and the SRT written; slot proposed 21 DEC 11:00 AM IST.
- **~11:55 AM IST: recut checked** (run 50451946489): voice and mix each exactly 7.967 s shorter (mix 586.80 s = the
  film's 35,208 frames), −14.2 LUFS; the seam sits in a 0.45 s pause at about −26 dB, no click; stills at the map,
  the seam, the title paper and two heroes are right. **4K master started** (run 50452724253, scale 2, CRF 16; 20
  shards of 30 s on 10 jobs under the 18 cap) → Drive `renders/electronics_master_4k.mp4`. Next: our check of the 4K,
  the owner approves it, the fresh-facts gate, then `yt_upload.py` Private, scheduled 11:00 AM IST.
- **~1:00 PM IST: 4K master done** (runs 50452724253 + 50462375201: the first join missed the 20 s bridge shard because
  the planner read the voice's length; `remotion-render.yml` now plans `renderFrames` and can render chosen `blocks`
  and join them with an earlier run's shards). 3840×2160, 60 fps, 586.80 s, 21 Mb/s, −14.2 LUFS; no black, no freeze,
  seams clean. Drive `renders/electronics_master_4k.mp4`.
- **~1:53 PM IST: UPLOADED `PI_OkQncOpg`**, Private, scheduled **20 DEC 11:00 AM IST** (owner, 19 DEC: "today evening
  choose best time or if not tomorrow morning 11am… right after completing 4k"; Claude chose the morning). Thumbnail
  "MADE IN INDIA?", English SRT, playlist, AI answer No. Fresh-facts gate passed (`review/fresh_facts_19dec.md`).
- **Owner, in Studio:** Test & Compare with `thumb_02_challenger_board.jpg` and `thumb_03_challenger_tiny.jpg`; end
  screen with the rare earth film placed over the TV in the last 20 s; pin Kishore's comment after release
  (`scripts/yt_upload.py projects/india-electronics-71-parts --comment PI_OkQncOpg` can post it).
- **Checks due:** 24 h (21 DEC 11 AM IST), 7 d (27 DEC: the bet, average view, first-minute retention, subscribers per
  1,000), 28 d. Freeze title, thumbnail and description during any Browse wave.
- The one-off runner workflows (recut, fetch) are removed; the session's Drive token still needs renewing (Drive text
  backup and the radar push could not run today).

## 22 DEC ~11:45 AM IST: early numbers (the 24 h check, done late)
- **Went public 19 DEC 4:30 PM IST, not 20 DEC 11:00 AM IST as uploaded** (`publishedAt` 2026-12-19T11:00:27Z; who
  changed it is not recorded). 307 views in 2 d 19 h, 4 likes, 0 comments. Tejas-Kaveri had 3,039 on its first day.
- **It was barely shown or barely clicked, not badly watched:** average view 3:39 (37%), 65% still there at 0:41, 59% at
  0:59; Tejas-Kaveri had 68% at 0:33 and 58% at 0:48. Analytics day 1 only (207 views). The API refuses impressions
  and CTR, so the owner's Studio must say which.
- **The slot rule was broken:** Tejas-Kaveri was on a second wave (475 → 746 → 1,230 a day, 17–19 DEC) when this film
  went out. A likely factor, not proven: the catapult also went out at 4:30 PM and reached 34K.
- Tejas-Kaveri kept rising after this release (radar: +959 on 20 DEC, +1,118 on 21 DEC, +233 on 22 DEC), so this
  film did not stop that wave; it only shared the feed with it.
- Not closed yet: the rare earth film's wave began on day 4. Look again 24 DEC; no package change before that.

## 24 DEC 11:15 AM IST: the promised second look
373 views on day 5 (206, 63, 52 a day on 19-21 DEC), 5 likes, 0 comments; 279 of the first 321 views came from the home feed, 5 from search. No second wave. Average view 34-38%. Still needed: impressions and click rate from Studio (the API refuses them). No package change yet: 7-day check 26 DEC.
