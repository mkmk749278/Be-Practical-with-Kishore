# Handoff · short-brahmos-nose (started 9 DEC 2026)

**Where it stands (9 DEC, ~12:50 PM IST): UPLOADED `ZLXYduA_g78`, Private, scheduled Fri 11 DEC 10:30 AM IST** (owner:
"upload when after short finished"). Final 36.0 s, 1080×1920, 60 fps, −15.0 LUFS, −1.4 dBTP, no black or frozen
frames; Drive `final/short_brahmos_nose_1080.mp4`. **Owner, in Studio:** Related Video → the BrahMos film
`MGffCOyGR-k`; the cover frame (the cap firing, about 0:07); check the schedule. **48 h read: Sun 13 DEC ~10:30 AM IST**
("stayed to watch", subscribers per 1,000, views sent to the film).

**Where it stands (9 DEC, ~12:45 PM IST): the owner sent the take (12:23 PM IST, "upload when after short finished";
only 2 GitHub runners free, so everything renders in the session).** Take `assets/vo/nose_take.mp3` (35.9 s, as recorded,
no enhance), in Drive `vo/raw/`; `vo_take_check.py` OK; word times `align/words_raw.json` (Whisper with no prompt:
the script prompt made it skip the first 10 s, `tools/word_times.py --prompt-lines 0`; the last sentence timed from a
tail pass). `build.py` cuts 15 shots from the film's clean 4K clips (Drive `render-media-4k/clips/`) into
`remotion/` (the batch-01 Short.tsx, unchanged), music "Made in India" (pr06) under the voice; render
`npx remotion render src/index.ts short-brahmos-nose …` (4 cores, about 15 min). Then our review, upload Private,
scheduled Fri 11 DEC 10:30 AM IST.

**Earlier (9 DEC):** narration v1 written (`vo.txt`, 105 words, about 33–35 s), facts from the BrahMos film's
checked rows (`claims.csv`, gate passes), `sameness_check.py` and `spoken_english_check.py` pass ("brahmos" and
"ramjet" added to the checker's subject words). Plan, picture list and metadata in `plan.md`, `youtube/metadata.json`.
**Waiting on the owner:** approve the narration, then record one take in the ElevenLabs app (Akash, Eleven v4,
Stability Creative 0.0, similarity 50%) and send the MP3 (`upload_vo` job or Drive `short-brahmos-nose/vo/raw/`).

## Next, in order
1. The owner approves `vo.txt` (or notes) → the take → `vo_take_check.py` → enhance only if the owner asks (BrahMos and
   LCH takes were approved as recorded).
2. Pull the film's clips from Drive `English/brahmos-3d/render-media-4k/clips/` (the eleven in `plan.md`), build the
   9:16 Remotion comp (as `shorts-batch01/build.py`: word times, captions, the pill), music from `brahmos-3d/sound/`.
3. Our review → 720p cut to the owner → 1080×1920 final → `yt_upload.py projects/short-brahmos-nose FILE --publish-at`
   (Private, scheduled). Owner in Studio: Related Video `MGffCOyGR-k`, the cover frame.
4. 48 h read: "stayed to watch", subscribers per 1,000, views sent to the film.
