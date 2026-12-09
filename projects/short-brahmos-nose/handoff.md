# Handoff · short-brahmos-nose (started 9 DEC 2026)

**Where it stands (9 DEC):** narration v1 written (`vo.txt`, 105 words, about 33–35 s), facts from the BrahMos film's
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
