# Gemini cut-audit of r03: our check (7 DEC 2026, ~12:40 AM IST)

Gemini's verdict: FIXES_REQUIRED (two Remotion overlay fixes, no Blender). Each note checked against r03 frames
(Drive `renders/brahmos_r03_720p.mp4`) and the composition.

| # | Note | Check | Fix |
|---|---|---|---|
| 1 | 3:10–3:11: ≈ 30 SECONDS fades in on top of SEEN AT ≈ 30 KM | CONFIRMED (frames 190.3 s, 191.0 s: the title's sub bar covers the tag) | The tag now hangs below the missile over the dark Earth (`dy` −170 → +170), so both stay on screen together: the 30 km and the 30 seconds it buys |
| 2 | 3:22–3:23: 15 KM UP almost touching 6× THICKER AIR; white molecules behind the white letters | PARTLY: the 15 KM UP tag sits clear, outside the glass; what crowds the title is the high saffron sample box. The contrast point is right | Title moved right (x 1100 → 1300), clear of the box; a soft dark backing (`Big scrim`, rgba(13,17,23,0.45)) behind the letters |

Checks run: `tsc --noEmit` clean; Remotion stills at frames 11390, 11418, 11460, 11520, 12168, 12240, 12300: no overlap,
the title reads over the molecules. Gemini's other findings (sync, loudness, map boundary, no stills over 1.5 s) agree
with our own review. Its `Math.sin` grep is not a rule here: every motion is a pure function of the frame.

Next: r04 720p on the runners (overlays only changed), frames re-checked at 3:09–3:12 and 3:21–3:24, then to the owner.
