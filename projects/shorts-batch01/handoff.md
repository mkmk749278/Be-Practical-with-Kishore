# Handoff · shorts-batch01 (4 DEC 2026)
**Where it stands:** plan and schedule in `plan.md` (owner's slots: 8:30 AM and 4:30 PM IST, six banked first).
Takes in, enhanced and timed (`s*/align/words_raw.json`). Built with `build.py` → `remotion/` (composition per Short,
1080×1920, 60 fps). **Six 720p review cuts are in Drive `Creator/English/shorts-batch01/cuts/`** (32.4–38.5 s,
−14.1 to −14.7 LUFS, peaks −1.5 dBTP). **Waiting on the owner's approval of the cuts.**

Picture rule learned here: the chip and PHWR films carry burned-in type for 16:9, so a 9:16 crop slices it. Those
shots are `"fit": True` in `build.py`: the whole film frame (Y 520–1128) over a blurred fill, clear of the captions.

## Next, in order
1. Owner approves (or notes) → fix → 1080×1920 finals (`npx remotion render src/index.ts <sid> …` at scale 1).
2. Add footage credits to each description; `yt_upload.py projects/shorts-batch01/<sid> FILE --publish-at <publish_at>`
   for all six (1,600 quota units each: six fit in one day's 10,000).
3. Owner, in Studio: Related Video (in `metadata.json`) and the cover frame for each.
4. Batch 02 (jet engine, rare earths): fresh fact-checks; must be banked by Mon 7 DEC 4:30 PM to keep two a day.
