# Handoff · shorts-batch01 (4 DEC 2026)
**STOPPED (owner, 5 DEC, 8:30 PM IST):** "It's better to stop posting reels." Out: s1 carrier (4 DEC 5:30 PM),
s4 Mohali fire (5 DEC 8:30 AM: 110 engaged views in 12 h, 39.9% stayed), s2 Vikrant boiler (5 DEC 4:30 PM: 268 in
4 h, 39.1% stayed). Taken off schedule through the API, now Private with no publish date: s3 chip 28 nm
`Db-lVAPSb0E`, s5 Canada walkout `ZZFnrgc3XRc`, s6 Kakrapar tubes `YV_wdOpJxfk`. Batch 02 cancelled. Nothing below
is open work. Still worth reading once at 48 h: subscribers gained from the three that went out (the record of why).

**Where it stands (4 DEC, 5:20 PM IST):** all six uploaded Private and scheduled (ids in `s*/youtube/upload.json`; finals in Drive `shorts-batch01/final/`). Owner sets Related Video and cover in Studio for each.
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
