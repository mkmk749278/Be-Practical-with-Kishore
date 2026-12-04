# Handoff · shorts-batch01 (4 DEC 2026)
**Where it stands:** plan and schedule in `plan.md` (owner's slots: 8:00 AM and 7:30 PM IST, six banked first).
Six scripts written (`s*/vo.txt`, each passes `spoken_english_check.py`), each with its own `claims.csv` copied from
the parent film (each passes `claims_check.py`), and `youtube/metadata.json` with title, description, Related Video and `publish_at`.
**Waiting on the owner:** approval of the six scripts, then the six takes from the ElevenLabs app (Akash v4, Creative 0.0,
similarity 50%), uploaded to Drive `Creator/English/shorts-batch01/vo/` or with a `upload_vo` studio job.

## Next, in order
1. Takes in: `vo_take_check.py` on each, Resemble Enhance on Modal, word timing (`timing.json`).
2. Build: reuse `short-three-questions/remotion` (composition `ShortB`) as a 9:16 base; shots reframed from the
   parent film masters on Drive; captions and pill as in `plan.md`; mix to −14 LUFS. Add footage credits to each
   description from `media_manifest.csv`.
3. Render six 720p review cuts → Drive `Creator/English/shorts-batch01/cuts/` → owner approves → 1080×1920 finals →
   `yt_upload.py --publish-at` for all six → owner sets Related Video and cover in Studio.
4. Start Batch 02: fresh fact-checks for the jet-engine and rare-earth Shorts (claims lost with `Creator`).
