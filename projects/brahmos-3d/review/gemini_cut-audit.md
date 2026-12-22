

```
repo: Be-Practical-with-Kishore
slug: brahmos-3d
task_type: cut-audit
completed_ist: 2026-12-06 23:36 IST
verdict: FIXES_REQUIRED
```

# **Forensic 720p Full-Motion Cut Audit: brahmos_r03_720p.mp4 (6 DEC 2026, 23:36 IST)**

# **1. Verdict & Root-Cause Diagnosis**

**VERDICT: FIXES_REQUIRED (2 quick Remotion overlay fixes — zero Blender re-renders needed, then clear for 4K)**

Watched 100% of `brahmos_r03_720p.mp4` (`4:16.47`, `1280x720`, `60 fps`) in full motion with audio plus FFmpeg broadcast metering (`-14.2 LUFS`, `LRA 3.1 LU`, `True Peak -2.4 dBFS`, `0` dead silences at `-50 dB >= 0.5 s`).

This is genuinely **9.5/10 `@telly-3d` broadcast-grade 3D** — easily the strongest, freshest, most distinct film on the channel. The Mix-like-Telly direction works brilliantly: realistic sky/ocean flight sequences (`00:00–00:18`, `01:55–02:28`, `02:44–03:13`) paired with bright coloured studio explainers (teal 4-rooms cutaway, cobalt shock-cone ramjet, orange scooter metaphor, glass air column, warm red joint-venture studio). Best reference beat: `01:46–01:56` (orange-grid 3D scooter push-start crossfading cleanly into the supersonic missile over ocean).

Zero Blender re-renders are needed. Only **2 concrete Remotion label/overlay defects** need fixing before the 4K master:

* **`03:10 – 03:11` (CRITICAL — Text Collision):** The big centered headline `≈ 30 SECONDS / OF WARNING · OUR CALCULATION` fades in directly on top of the still-visible callout tag `SEEN AT ≈ 30 KM / OUR CALCULATION` (`30 KM` and `M` visibly poke through behind the yellow bar).
* **`03:22 – 03:23` (MINOR — Phone Spacing & Contrast):** Inside the glass air column, the top-left `15 KM UP` yellow tag sits almost touching `6× THICKER AIR`, and the bright white air-molecule spheres behind `6× THICKER AIR` reduce contrast on the white letters on a 480p phone screen.

# **2. All 7 Specific Checks**

* **Stills >1.5 s, holds >5 s, slide-deck look, empty canvas:** PASS. 100% live 3D motion throughout, zero slide-deck look, zero empty canvas. `h1a` early cut (`00:02–00:03`) and `h4` upgraded ocean swells + speed streaks (`01:55–02:22`) are both cleanly fixed.
* **Word-to-picture sync & drift (>100 ms):** PASS. Every name, number, place, and verb (`NOSE CAP`, `MACH 2.8`, `MORE THAN 8 M`, `200 KG`, `SHOCK CONE`, `FUEL IN`, `IT BURNS`, `PUSH / IT FIRES`, `SOLID BOOSTER`, `RAMJET LIT`, `1 SECOND / 0.92 KM`, `18 DEC 2008`, `INS RANVIR`, `5 M`, `30 KM`, `30 SECONDS`, `6× THICKER AIR`, `300 KM vs 120 KM`, `THE PHILIPPINES`) lands tightly on its spoken word.
* **Phone/480p legibility & official India map boundary:** Official Survey of India boundaries (J\&K, Ladakh, Arunachal Pradesh, Andaman & Nicobar) are 100% accurate and crisp on both 3D globe beats (`02:29–02:41` and `03:49–03:51`). Phone legibility is strong everywhere except the two overlay collisions flagged at `03:10–03:11` and `03:22–03:23`.
* **Audio mix, loudness, dead silence:** PASS. Integrated `-14.2 LUFS`, `LRA 3.1 LU`, `True Peak -2.4 dBFS`, `0` dead silences. Music sits cleanly under the voice, transitions smoothly at scene turns, and VLS/scooter/ramjet foley adds real physical punch without masking speech.
* **First 60 seconds & retention:** 10/10 hook — instant VLS launch, 90° mid-air flip, glowing `NOSE CAP` jettison, and immediate transition into the 4-rooms cutaway. Zero drop-off points anywhere in the 4:16 runtime; final 15 seconds (`04:01–04:16`) keep a clean end-screen safe zone.
* **Claude Code Fix Spec:** See Section 3 below.
* **Scooter (`01:47–01:52`), Globe (`02:29–02:42`, `03:49–03:51`), `1 second ≈ 1 km` counter (`02:23–02:29`), and Glass Air Column (`03:14–03:28`):**
  * **Scooter:** Lands 10/10 as a classic Telly-style visual explainer (not a detour). The crossfade from the scooter exhaust puff into the sea-skimming missile is seamless.
  * **Globe:** Lands cleanly both times — smooth zoom into INS Ranvir in the Bay of Bengal and crisp swing to the Philippines.
  * **`1 second ≈ 1 km` counter:** Crystal clear (`0.2 → 1.0 SECOND`, `0.16 → 0.92 KM` with `OUR CALCULATION` tag), effortless to read on phone and TV.
  * **Glass air column (`03:14–03:28`):** Huge creative upgrade — visually explains `6×` denser low-altitude air immediately; just needs the minor spacing/scrim polish in Fix #2.

# **3. Execution-Ready Claude Code Fix Spec (Pre-4K, Remotion Only)**

## **Timestamp-by-Timestamp Fixes**

* **`03:10 – 03:11` (Radar Horizon — `h5b` overlay collision):**
  * **Defect:** `≈ 30 SECONDS / OF WARNING · OUR CALCULATION` fades in on top of `SEEN AT ≈ 30 KM / OUR CALCULATION`, causing overlapping text (`30 KM` bleeds out behind the yellow subtitle bar).
  * **Exact Change:** End the `SEEN AT ≈ 30 KM` callout fade-out completely at `03:09.5` (at least 15 frames before `≈ 30 SECONDS` starts fading in at `03:10.0`), OR shift `≈ 30 SECONDS` upward by `70 px` so the two elements never share vertical space.
* **`03:22 – 03:23` (Glass Air Column — `6× THICKER AIR` spacing & contrast):**
  * **Defect:** The top-left `15 KM UP` yellow tag sits almost flush against `6× THICKER AIR`, and bright white air-molecule spheres behind `6× THICKER AIR` reduce phone legibility.
  * **Exact Change:** Nudge the `15 KM UP` leader tag down by `30–40 px` (or left to the outside of the glass tank rail) and add a soft dark drop-shadow / subtle `rgba(13, 17, 23, 0.45)` backing scrim behind `6× THICKER AIR` so it pops cleanly at 480p.

## **Verification Gate Before 4K Master**

* Re-check `03:09–03:12` and `03:21–03:24` in Remotion stills (`remotion_stills.mjs`) to verify zero text overlap.
* Run `npx tsc --noEmit` and `grep -rnE "Math.sin|Math.cos|pingpong|pingPong" src/`.
  |---|---|re-renders required — once those 2 Remotion overlay fixes are verified, this is **APPROVED for the 4K 60fps master render**.

