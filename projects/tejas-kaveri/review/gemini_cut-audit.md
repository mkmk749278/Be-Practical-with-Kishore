

*

```
repo: Be-Practical-with-Kishore
slug: tejas-kaveri
task_type: cut-audit
completed_ist: 2026-12-12 15:34 IST
verdict: FIXES_REQUIRED
```

# **Gemini Cut-Audit & Thumbnail v2 Handoff — `tejas-kaveri` (`r05`, 7:54)**

**Verdict:** `FIXES_REQUIRED` — Strong upgrade over earlier cuts (zero watermarks, official Survey of India boundary verified on the globe, `-14.2 LUFS` / `-2.3 dBTP` / `2.9 LU` broadcast audio, strong first 60 seconds, clean split-flap 72 vs 83–85 kN graphic, real ghat road, and real Indian crew footage). However, **2 blockers** (20.2 s of dead silence on the end screen and right-edge text clipping at `01:28`) plus **5 targeted visual/accuracy fixes** must be resolved before the 4K master render.

## **1. Seven-Point Audit Summary (`tejas_r05_720p.mp4` — Watched 100% in Full Motion + Audio)**

1. **Stills > 1.5 s, holds > 5 s, slide-deck look, or empty canvas:**
   * **No frozen stills > 1.5 s** (`freezedetect` returned 0 static holds; all PIB stills use slow monotonic zoom).
   * **Near-5 s still holds:** `00:07–00:11` (PIB GTRE group, ~4.5 s) and `03:03–03:08` (PIB Rajnath Singh + KDE, ~5.0 s — right on the 5 s ceiling).
   * **Long CGI stretch:** `04:08–04:25` (Step 3 Blender Tejas taxi runs ~15 s across two segments separated only by a 2 s crew shot).
   * **No slide-deck look or empty canvas:** Data cards (72 vs 83–85 kN split-flap, 5-step ladder, 1989–2028 timeline, 99-engine grid, 180-jet array) are clean, visual, and well under 15% text coverage.
2. **Word-to-picture sync & semantic accuracy (`<= 100 ms`):**
   * Sync between voice (`vo.txt` / `captions.en.srt`) and visual beats is tight (`<= 100 ms` across all major number/name reveals).
   * **Wrong aircraft clip (2 places):** `02:03–02:09` and `05:37–05:40` (`VIDEO: DD INDIA`) show a **twin-engine Sukhoi Su-30MKI** inside a hangar instead of a Tejas. Informed Indian defence viewers will flag this immediately.
   * **Clip-count cap (>2 uses):** The Narendra Modi YouTube Tejas cockpit-wave clip appears **3 times** (`00:54`, `03:17`, `07:26`), exceeding the owner's "no clip more than twice" rule.
   * **Il-76 engine side (`03:26–03:39`):** Graphic highlights the right (starboard) inboard engine; the real Gromov Il-76LL testbed mounted Kaveri on the **left (port) inboard pylon (Engine #2)**.
   * **Globe arc endpoint (`00:50–00:53`):** The white geodesic line from `GE · USA` stops near northwest India instead of landing on the orange `HAL · BENGALURU` dot.
3. **Phone / 480p legibility & official India map boundary:**
   * **BLOCKER (`01:28–01:29`):** `"DIFFERENT MOUNTING POINTS"` is **physically clipped off the right edge** (`DIFFERENT MOUNTING POIN`).
   * **Overlapping/lingering labels:** `BENGALURU` stays stuck on screen at `00:12–00:15` over the climbing Tejas; `"DRAWN FOR THIS VERY JET"` bleeds into the `1989` timeline at `01:41`; `"PERHAPS / IF EVERY FLIGHT SAFETY REQUIREMENT IS MET"` overlaps Step 1 on the ladder cross-fade at `05:14`.
   * **Official India Map Boundary (`00:50–00:53`):** **PASSED.** Verified at native 720p — Jammu & Kashmir (including Gilgit-Baltistan / PoK), Ladakh (including Aksai Chin), and Arunachal Pradesh are fully included.
   * All other captions, numbers, and lower-thirds are cleanly legible on both 55" TV and 480p mobile.
4. **Audio, music balance, sudden shifts, and dead silence:**
5. Integrated `-14.2 LUFS`, True Peak `-2.3 dBTP`, LRA `2.9 LU` — clean voice/BGM balance across `00:00–07:33` with zero pumping or harsh cuts.
   * **BLOCKER (`07:33.9–07:54.1`):** **20.19 seconds of total dead silence** (`silencedetect < -45 dB`) across the entire `"WATCH NEXT: 30 Tejas Jets Are Ready"` end screen.
6. **First 60 seconds & retention check (TV + Phone):**
   * **Would keep watching:** Yes. `0:00` immediately pays off the opened-bay Tejas thumbnail, `0:17` delivers the 72 vs 83–85 kN split-flap shortfall, `0:35` locks the 5-step ladder, and `0:49` rolls the GE USA -> HAL Bengaluru globe.
   * **Where a viewer might leave:** The `04:08–04:25` CGI taxi stretch feels slightly long before real runway motion returns, and the 20 s silent end screen at `07:34` kills end-screen click-through.
7. **Watermarks / channel logos (Check #7):**
   * **PASSED — ZERO watermarks or channel logos detected** anywhere across the full `7:54` cut.

## **2. Claude Code Fix Spec (Timestamp-by-Timestamp)**

Apply these 8 surgical fixes to `Be-Practical-with-Kishore` (`tejas-kaveri`, `r06`), keeping all existing `timing.json` word cues locked within `<= 100 ms`:

*

| Priority | Timestamp | Defect Observed in r05 | Exact Fix for r06 |
| :---- | :---- | :---- | :---- |
| **P0 (Blocker)** | `07:33.9 – 07:54.1` | 20.19 s of complete dead silence across the entire `"WATCH NEXT"` end screen. | Extend the closing BGM stem under the end card at `-20 dB` with a smooth 2.5 s fade-out from `07:51.5` to `07:54.0` (or trim end card to 15 s, `07:34–07:49`, with BGM running to the end). |
| **P0 (Blocker)** | `01:28.0 – 01:29.5` | Third label `"DIFFERENT MOUNTING POINTS"` is clipped off the right border (`DIFFERENT MOUNTING POIN`). | Shift the 3-item right stack `left` by `110 px` (or reduce font size from `42 px` to `36 px` / shorten to `MOUNTING POINTS`) ensuring `>= 64 px` right safe margin at 1280×720. |
| **P1 (Major)** | `00:11.8 – 00:15.2` | `BENGALURU` callout from the `00:07–00:11` PIB still remains stuck on screen above `THE AIR CHIEF: IT MIGHT FLY`. | Clear `BENGALURU` cleanly on the cut at `00:11.8` so only `THE AIR CHIEF: IT MIGHT FLY` displays over the climbing Tejas. |
| **P1 (Major)** | `02:03.0 – 02:09.0` & `05:37.0 – 05:40.0` | `VIDEO: DD INDIA` hangar clip shows a **Sukhoi Su-30MKI** (twin-engine) instead of a Tejas. | Replace both spans with HAL Nashik Tejas Mk1A assembly-line footage or a Blender Tejas hangar shot. |
| **P1 (Major)** | `03:17.0 – 03:25.0` | Cockpit-wave Tejas clip (`VIDEO: NARENDRA MODI · YOUTUBE`) is used a 3rd time (`00:54`, `03:17`, `07:26`), violating the max-2-uses rule. | Swap `03:17–03:25` to a different Tejas flight/taxi clip or a Kaveri hardware/hangar shot so no clip exceeds 2 uses. |
| **P1 (Major)** | `01:40.8 – 01:41.5` & `05:13.2 – 05:14.5` | `"DRAWN FOR THIS VERY JET"` bleeds into the `1989` timeline; `"PERHAPS / IF EVERY FLIGHT SAFETY REQUIREMENT IS MET"` overlaps Step 1 on the ladder cross-fade. | Set `"DRAWN FOR THIS VERY JET"` exit to `01:40.8` and `"PERHAPS..."` exit to `05:13.2` (full opacity 0 before the next scene enters). |
| **P2 (Polish)** | `00:50.5 – 00:53.0` | White geodesic route from `GE · USA` ends near NW India instead of reaching the orange `HAL · BENGALURU` dot. | Set route arc target coordinates to Bengaluru (`77.59°E, 12.97°N`) so the white line lands cleanly on the orange dot. |
| **P2 (Polish)** | `03:26.0 – 03:39.0` & `04:15.0 – 04:25.0` | Il-76 vector highlights starboard inboard engine instead of port inboard (Engine #2); Step 3 Blender taxi stretch runs long (`04:08–04:25`). | Mirror the orange highlight on the Il-76 SVG to the **left (port) inboard pylon**, and insert 3–4 s of real Tejas runway taxi (`PIB India` / `DD India`) around `04:20`. |

### **CLI Verification Before Re-Upload (Gate 4)**

*

```sh
grep -rnE "Math.sin|Math.cos|pingpong|pingPong" src/
npx tsc --noEmit
ffmpeg -i renders/tejas_r06_720p.mp4 -af "silencedetect=noise=-45dB:d=0.8" -f null -
ffmpeg -i renders/tejas_r06_720p.mp4 -af "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=summary" -f null -
```

Upload `tejas_r06_720p.mp4` to Drive `renders/` and stop at Gate 4 for quick verification before the 4K master render.

## **3. Job 2 — Thumbnails A & C Remade on Exact Blender Renders (`1280×720`)**

Both thumbnails were built directly on Claude's exact Blender reference PNGs (`ref_A_tejas_bay.png` and `ref_C_kaveri.png`) so the **Tejas cranked-delta wing (zero tailplane)** and **Kaveri engine on yellow cradle** remain 100% geometry-accurate — with brighter warm golden hangar grading, tighter crop, heavy condensed yellow/orange text (`<= 3` words), empty bottom-right duration corner, zero human faces, and verified legibility at `168 px` width:

* **Folder:** [Creator/English/tejas-kaveri/thumbnails/](https://drive.google.com/drive/folders/1n5FcmQYtvXJALQqsRg4fl6T7qV6t30Ls)
* **Thumbnail A (`WILL IT FLY?`):** [thumb_A_v2.png](https://drive.google.com/file/d/16fFuO9_-Dc9nkcM8EPYcmkDuWvQQIVGl/view?usp=drivesdk) — Exact Tejas bay cutaway + Kaveri on yellow cradle, tightened crop, warm sunlit hangar, bold condensed yellow `"WILL IT FLY?"` top-left.
* **Thumbnail C (`OUR ENGINE`):** [thumb_C_v2.png](https://drive.google.com/file/d/1OnTHn_N7i9vewNs0_0eR6GeiL9xlwTJ6/view?usp=drivesdk) — Exact Kaveri turbine on yellow cradle, warm sunlit hangar, bold condensed amber-orange `"OUR ENGINE"` top-right (zero blade overlap, bottom-right empty).
