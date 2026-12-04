---
repo: Be-Practical-with-Kishore
slug: grid-7pm
task_type: cut-audit
completed_ist: 2026-12-04 15:47 IST
verdict: FIXES_REQUIRED
---

# Cut Audit & Claude Code Fix Spec — grid-7pm (grid7pm_r03_720p.mp4)

**Audited file:** Creator/English/grid-7pm/renders/grid7pm_r03_720p.mp4 (1280×720, 60 fps, 09:51.80, 48 kHz stereo AAC)
**Method:** 100% full-motion playback with audio across 4 segments (00:00–09:52) + native 720p frame inspection + ffmpeg loudness/freeze/black/silence gates.
**Verdict:** FIXES_REQUIRED — Do not trigger 4K yet. The cold open (00:00–00:50), audio mix (-14.1 LUFS, -2.4 dBTP, 2.2 LU LRA), Indian engineering B-roll, 3D boiler/turbine renders, and Sentinel-2 Pinnapuram shot are broadcast-ready, but 7 concrete visual/data bugs (including a text collision with a wrong number, a clipped label, 3+ second completely empty canvases, a double credit overlap, and one foreign highway stock clip) plus long 12–15 s flat holds in Acts 2–4 must be fixed before 4K.

## 1. Seven Requested Checks — Pass / Fail Summary

1. **Stills > 1.5 s, holds > 5 s, slide-deck look, empty canvas — FAIL**
   - Automated ffmpeg gates: 0 frozen frames (> 1.5 s), 0 black frames (> 0.3 s).
   - **Completely empty canvases:** 06:25–06:28 (3.5 s blank tan blueprint paper), 06:39–06:40 (1.5 s blank blueprint), and 07:52–07:55 (3.5 s completely empty dark brushed-metal slate with only the top-left ILLUSTRATION badge).
   - **Excessive flat holds (> 5 s):** 02:12–02:20 (8.5 s single NTPC wide shot), 02:23–02:36 (13 s sparse schematic chart), 03:06–03:12 (6.5 s sparse blueprint icons), 04:13–04:25 (12 s plain tan Shree Cement chart), 04:35–04:50 (15 s single angled PDF page), 05:37–05:44 (7.5 s static side-by-side DRAFT PDFs), 07:20–07:34 (14 s sparse dark bar chart with ~90% empty canvas), 07:39–08:02 (23 s uninterrupted dark-slate graphics), 08:07–08:22 (15 s single Pixabay server-rack shot), 08:23–08:38 (15 s single NLDC wide shot), 08:39–08:52 (13 s static duck-curve hold), 09:23–09:35 (12 s repeated glass/bucket yardstick).
   - No slide-deck bullet lists or > 15% text walls.

2. **Word-to-picture sync & number accuracy (< 100 ms drift) — FAIL (3 specific mismatches)**
   - Overall timing sync in Acts 1 and 5 is tight (< 100 ms).
   - **02:34–02:36:** Akash says "in practice, most units stop at fifty-five", but the chart only shows the 40% RULES line — no 55% dashed threshold or label lands on the word.
   - **05:58–06:00:** Akash says "more than twenty-three gigawatts at once" (and the highlighted CEA PDF reads "more than 23 GW"), but the animated red counter stops/reads `22 GW SWITCHED OFF` AND collides directly on top of `CEA COMMITTEE · DRAFT REPORT`.
   - **08:29–08:31:** Akash says "twenty-six point three gigawatts by 2031-32", but the counter displays `26 GW BY 2031-32` (integer-rounded, dropping `.3`, even though `13.56 GW` keeps decimals 5 seconds later).

3. **Phone / 480p legibility & official India map boundary — PARTIAL FAIL**
   - **06:41:** `INVERTER BATTERY` overflows its dark box and is hard-clipped on both edges to `ERTER BATT`.
   - **05:59:** `22 GW SWITCHED OFF` collides with `CEA COMMITTEE · DRAFT REPORT`.
   - **06:18:** Crossfade causes double top-right credit text (`VIDEOVIDEO: NTPC`).
   - **02:11:** `HEADERS` callout briefly overlaps the SCADA `COAL OVERVIEW` header.
   - **04:35–04:50 & 05:37–05:44:** Raw PDF body text is too small for phones/480p, though the yellow highlight bars and large callouts are readable.
   - **India maps (03:24, 03:46–03:56, 05:11–05:14, 06:45–06:47):** Verified on native 720p stills — the geometry uses the **official Survey of India boundary** (full Arunachal Pradesh intact; J\&K/Ladakh outline intact), NOT a LoC-cut map. However, at 03:24 the camera is zoomed in slightly too tight vertically, cropping the northernmost tip of Ladakh at the top frame edge. Zoom out ~15% on the establishing India map so the full official outline is unmistakably visible inside the frame.

4. **Audio mix (music level, sudden changes, dead silence) — PASS**
   - Integrated Loudness: -14.1 LUFS (target -14.0 ± 0.5 LUFS).
   - True Peak: -2.4 dBFS (target <= -1.5 dBTP).
   - Loudness Range: 2.2 LU (target 2.0–5.0 LU).
   - Silence > 1.5 s: none inside the film (only final outro tail 09:49.68–09:51.81).
   - Music bed sits cleanly under voice (~24 dB under in speech, smooth lifts in pauses), zero pumping, zero abrupt jumps, zero harsh SFX. Do not touch the audio mix.

5. **First 60 seconds retention & drop-off risk — STRONG OPEN, MID-FILM RISK**
   - **00:00–00:50:** Yes, I would keep watching on both TV and phone. The split solar + NTPC nightfall, `21 MAY 2026 / 3:45 PM / 271 GW`, `₹1.56` vs `₹10 PRICE CAP`, and `36 OF 61 EVENINGS SHORT` hit fast, clear, and visually grounded.
   - **Where viewers will leave:** Two dead-energy valleys — (a) **04:13–04:50** (12 s plain Shree Cement chart straight into a 15 s static PDF page), and (b) **07:20–08:38** (78 seconds dominated by sparse dark-slate graphics with empty canvas at 07:52–07:55, a 15 s Pixabay server rack, and a 15 s static NLDC wide shot). Breaking those holds with real Indian B-roll cutaways will hold retention through the climax.

6. **Non-India footage check — 1 REMAINING FOREIGN CLIP FOUND**
   - **06:03–06:05 and 09:39–09:41** (labelled `VIDEO: GRID-INDIA`): Aerial night highway interchange with wide US-style suburban divided lanes, cloverleaf ramps, strip-mall parking lots, and American-style roadside billboards. Even though it came from a Grid-India promo reel, it does not look like India. Replace both spans with genuine Indian night city/traffic/substation footage.
   - All other NTPC, THDC (Tehri dam, cavern, engineers), Grid-India (NLDC control room, operators, solar parks, India Gate night traffic), and Sentinel-2 Pinnapuram shots look authentically Indian. (Note: 08:07–08:22 `VIDEO: PIXABAY` dark server rack is generic macro hardware and clearly tagged `ILLUSTRATIVE FOOTAGE`, which is acceptable if trimmed from 15 s to <= 5 s.)

---

## 2. Claude Code Execution Spec (Priority-Ordered Fix List)

Apply these fixes directly in Remotion (`src/`) using `timing.json` / `words.json` word cues (`<= 100 ms` lock), strictly monotonic eased camera motion (zero `Math.sin` / `Math.cos` / `pingPong`), and no changes to the approved audio mix.

### P0 — Blocking Visual & Data Bugs (Must Fix Before 4K)

1. **05:58–06:00 — Fix `22 GW` → `>23 GW` and remove header collision**
   - **Defect:** Counter displays `22 GW SWITCHED OFF` (voice says "more than twenty-three gigawatts at once"; highlighted CEA PDF says `more than 23 GW`) and renders directly over `CEA COMMITTEE · DRAFT REPORT` in the top-left corner.
   - **Exact Change:** Fix the target counter value to `23` with a `>` prefix (`>23 GW SWITCHED OFF`, landing on the word "twenty-three") and move the callout block down to `y = 140px` (or bottom-left safe area) so there is at least `32px` vertical clearance below `CEA COMMITTEE · DRAFT REPORT`.

2. **06:40–06:43 — Fix clipped `INVERTER BATTERY` label**
   - **Defect:** `INVERTER BATTERY` text overflows the battery rectangle and is clipped to `ERTER BATT`.
   - **Exact Change:** Either widen the battery SVG box by +45% (with `overflow: visible` or proper padding) or place `INVERTER BATTERY` cleanly below/above the battery icon at `>= 36px` bold sans-serif so zero characters are clipped.

3. **06:25–06:28 & 07:52–07:55 — Eliminate 100% empty canvases**
   - **Defect:** `06:25–06:28` holds blank tan blueprint paper for 3.5 s (and goes blank again at `06:39–06:40`); `07:52–07:55` holds a completely empty dark brushed-metal slate for 3.5 s after `INDIA · 2.7 GW OF BATTERIES` fades out.
   - **Exact Change:**
     - At `06:25–06:28`, begin drawing the mountain slope and upper/lower lake outlines immediately on frame 0 of the scene (or extend the Tehri dam real footage by 2.5 s into `06:27.5` before cutting to the diagram). Remove the blank gap at `06:39–06:40` by cross-dissolving directly from the two-lake diagram into the inverter battery.
     - At `07:49–07:55`, keep the `INDIA · 2.7 GW OF BATTERIES` comparative bar/visual on screen (next to California's `10+ GW` bar for immediate scale contrast) right through `07:55` until the `24 GWh` glass animates in — zero blank frames.

4. **06:03–06:05 & 09:39–09:41 — Replace foreign highway stock clip**
   - **Defect:** US-style suburban highway interchange (sourced from Grid-India promo reel) does not look like India.
   - **Exact Change:** Replace both `06:03–06:05` and `09:39–09:41` with genuine Indian night city/substation/highway footage already in the project (e.g., NTPC Indian city night skyline or Grid-India Indian flyover/India Gate night traffic).

5. **06:17–06:19 — Fix double credit badge (`VIDEOVIDEO: NTPC`)**
   - **Defect:** Crossfade between two clips renders two top-right credit badges simultaneously on top of each other.
   - **Exact Change:** Render source credits from a single scene-level credit layer (or fade out the outgoing badge 10 frames before the incoming badge fades in) so two credit strings never overlap.

6. **02:34–02:36 — Add missing `55%` line on load chart**
   - **Defect:** Voice says "in practice, most units stop at fifty-five", while the chart only shows `40% RULES`.
   - **Exact Change:** Animate a distinct amber dashed horizontal line at `55%` labelled `55% ACTUAL FLOOR` synced to the word "fifty-five" (`02:34.5`), contrasting visually with the lower `40% RULES` line.

7. **08:29–08:31 — Fix `26 GW` → `26.3 GW`**
   - **Defect:** Voice says "twenty-six point three gigawatts by 2031-32", but the badge displays `26 GW BY 2031-32` (dropping `.3`).
   - **Exact Change:** Format the counter with 1 decimal place (`26.3 GW BY 2031-32`) so it matches the spoken figure and the `13.56 GW` precision 5 seconds later.

### P1 — Pacing, Map Framing & Mid-Film Retention Polish

8. **03:24 — Zoom out establishing India map by ~15%**
   - **Defect:** Northernmost tip of Ladakh/J\&K touches/crops at the top frame edge.
   - **Exact Change:** Reduce initial scale on the 03:24 India establishing map by ~15% and shift slightly down so the entire official Survey of India outline (Ladakh top to Kanyakumari tip) sits cleanly inside the 16:9 safe frame before pushing into Dadri/Maithon/Andal.

9. **02:11 — Clear `HEADERS` label overlap**
   - **Defect:** `HEADERS` label briefly overlaps the SCADA `COAL OVERVIEW` screen title.
   - **Exact Change:** Offset `HEADERS` by `+48px` vertically or delay its entrance by 12 frames after the SCADA cut.

10. **Break 12–15 s flat holds in Acts 2–4 (<= 5 s per shot/state):**
    - **02:12–02:20 (8.5 s NTPC wide):** Cut at `02:16` to a medium boiler-floor / turbine-hall / operator shot.
    - **04:13–04:25 (12 s plain Shree Cement tan chart):** Cut away for 3–4 s around `04:18` to real Indian industrial/power plant footage or split-screen with a plant visual so the tan blueprint does not sit empty for 12 s.
    - **04:35–04:50 (15 s single PDF):** Break at `04:42` with a 3–4 s cutaway to real NTPC boiler/plant engineers before punching back in on the `BELOW 55%: "NOT POSSIBLE", SAYS NTPC` highlight.
    - **07:20–07:34 (14 s sparse dark bar chart):** Enlarge the bar chart to occupy ~55–65% of the frame width (instead of a tiny left-aligned bar in 90% empty dark slate) and add a 3 s cut to Tehri/hydro reservoir footage around `07:28`.
    - **08:07–08:22 (15 s Pixabay server rack):** Trim server-rack hold to `<= 5 s` (`08:07–08:12`), then cut to an animated load-comparison or Indian city night power visual before the `NOON` vs `7:30 PM` clock comparison.
    - **08:23–08:38 (15 s static NLDC wide):** Cut at `08:30` to a closer medium shot of Grid-India operators / frequency wall display (`49.982 Hz`) so the `MARCH ESTIMATE · 13.56 GW / NEARLY DOUBLED` beat lands on a fresh angle.

### Verification Gate Before 4K
- Run `npx tsc --noEmit`, `grep -rnE "Math\.sin|Math\.cos|pingpong|pingPong" src/`, and `smooth_audit.py` / `sync_audit.py`.
- Re-render **720p review cut (`grid7pm_r04_720p.mp4`)** and upload to `Creator/English/grid-7pm/renders/` for quick verification of these 10 fixes before firing the 4K master.
