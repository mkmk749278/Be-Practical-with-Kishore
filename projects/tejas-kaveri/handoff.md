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

## Next, in order
1. Owner's take arrives (Drive `vo/raw/` or an `upload_vo` job) → `vo_take_check.py`, enhance on Modal, A/B,
   owner approves the audio → `vo_lock.py projects/tejas-kaveri --audio …` (replaces the provisional timing).
2. Pull the hero clips; full clip prep; stills at every shot; render r01 720p on the runners (≤ 18 parts; cuts in
   `remotion/src/Root.tsx`); music and sound; our review; Gemini cut-audit; the owner.
3. Before upload: the fresh-facts gate (F404 deliveries, Mk1A deliveries, any Kaveri ground-run news).

## Open
- Thumbnails (Gemini job B). Title alternatives in plan.md.
- The 02 DD half-roll video was still uploading from the phone at 4:10 AM IST (not needed by the edit).
