*

```
---
repo: Be-Practical-with-Kishore
slug: india-electronics-71-parts
task_type: cut-audit
completed_ist: 2026-12-11 19:35 IST
verdict: FIXES_REQUIRED
---
```

# **Gate 4 Cut Audit — `electronics_r02_720p.mp4` (`india-electronics-71-parts`)**

**Audited Asset:** `electronics_r02_720p.mp4` ([Google Drive link](https://drive.google.com/file/d/1uz_Ii7yJSFUvujKO5EE4MvlivcO35BHJ/view?usp=drivesdk))
**Stream & Loudness Verification:** H.264 `1280×720`, `60 fps`, `9:54.8` (`594.767s`), `269.7 MB` (`3.63 Mbps`) | AAC stereo `48 kHz` | Integrated Loudness `-14.2 LUFS` (target `-14.0 LUFS`), LRA `3.1 LU`, True Peak `-2.3 dBFS`.
**Audit Method:** Full 00:00–09:55 playback with audio (4 full-motion clips) plus 8 native 720p hero-frame inspections.

## **Verdict: `FIXES_REQUIRED` (2 P0 defects + 1 P1 end-screen clearance fix before 4K)**

The Blender Cycles upgrade is a major leap from `r01`. The motherboard macro (`02:00–02:07`), 10-layer copper stack and laser drilling (`03:58–04:27`), Rik Littlefield microscope scan (`06:19`), and MLCC cutaway (`06:13–06:50`) hold up on a living-room TV. Two hard defects (`02:39` burned-in company text and `07:40.5–07:41.5` black flash) block 4K sign-off, and the closing `WATCH NEXT` text sits too low for a standard bottom-right YouTube end-screen video card.
---

## **Specific Checks Requested (1–8)**

### **1. Picture (Blender Cycles Renders, Visual Craft & Remaining 2D Holds)**

* **What lands strongly:** The Blender Cycles shots — opened phone (`01:00`), gloved-hand/motherboard macro (`02:00–02:07`), 10-layer PCB copper stack and laser micro-via drilling (`03:58–04:27`), microscope scan (`06:19`), and MLCC cutaway (`06:13–06:50`) — look clean, physical, and broadcast-ready.
* **Four leftover 2D flat/vector beats that contrast noticeably against the Cycles shots (P1 optional upgrade if time permits, non-blocking after P0s):**
  * `01:30–01:40`: Aluminium billet strip (`ALL IMPORTED` / `HINDALCO APPROVED`) reads as a flat 2D silver rectangle with dashed outlines.
  * `03:43–03:48`: `OLD RADIO BOARD` reads as a flat 2D beige rectangle with white circles next to the 3D Blender phone board.
  * `05:20–05:28`: `"A LITTLE BUCKET FOR ELECTRICITY"` uses a flat 2D glass tumbler and red waveform.
  * `05:40–05:42`: Three flat 2D capacitor icons (`MARCH 2026 · FIRST PLANT FOR SMALL CAPACITORS`).
* **Text below 30 px at 720p (P1):**
  * `"MADE IN INDIA"` sticker text on the phone back (`00:05`, `00:48`, `08:25`).
  * Sub-labels `"AUGUST 2026 · 99.2%"` (`00:07`), `"LIT: CHINA SENDS MOST OF OUR IMPORTS"` (`03:07`), and `"FROM OUR FILM ON RARE EARTHS · OUR ILLUSTRATION"` (`09:35`, ~18–20 px at 720p). Bump sub-labels to `>= 26–30 px` at 720p where layout permits.
* **Minor visual polish notes:**
  * `02:28–02:32`: `$35.8 MILLION` sits alone on the left half for ~3s before the 2025–26 `$1.50 BILLION` bar rises — acceptable tension build, though the right half feels briefly empty.
  * `06:36–06:40`: The oval metallic bump inside the MLCC short-circuit cutaway looks slightly pill-like, though the bright spark at `06:38` communicates the short clearly.

### **2. Real Footage & Burned-In Graphics**

* **P0 BLOCKER — `02:39–02:40` (`VIDEO: SYRMA SGS`):** In the blue building entrance clip as workers walk in, a large burned-in white corporate graphic **`250+ ENGINEERS`** with bracket corners appears across the center of the frame. This must be removed before 4K.
* **All other real footage clips** (`PEXELS`, `PIXABAY`, `SYRMA SGS`, `AT&S`, `TITAN ENGINEERING & AUTOMATION`, `MURATA`) are clean, properly graded, and free of watermarks or burned-in UI.

### **3. Picture-to-Narration Sync**

* **PASS:** Tight throughout (`<= 100 ms` lock on figures, city callouts, PCB layer reveals, and MLCC spark). Zero early/late picture mismatches across all 9:55.

### **4. Motion, Pacing & Continuity**

* **P0 BLOCKER — `07:40.5–07:41.5` (`6 FIRMS APPROVED · MARCH 2026` / `VIDEO: TITAN ENGINEERING & AUTOMATION`):** The background footage drops to pure black for ~1.0 second between factory clips, reading like a missing-media flash. Close the gap or cross-fade directly into the electrical-cabinet technician shot.
* **P1 — `02:08–02:09` (`VIDEO: SYRMA SGS`):** Brief ~0.4s double-exposure dissolve between gloved hands and the pick-and-place machine. Swap to a clean hard cut.
* **Overall pacing:** Calm, authoritative, and easy to follow on TV.

### **5. Sound & Mix**

* **PASS:** `-14.2 LUFS` integrated, `3.1 LU` loudness range, `-2.3 dBFS` true peak.
* Akash's voice is crisp, warm, and 100% intelligible over music and low hits across the full 9:55 runtime. Sub bed and reveal hits sit cleanly underneath without masking any numbers or consonants.

### **6. Honesty & Attribution Credits**

* **PASS:** Every illustration, calculation, company clip, and microscope scan is accurately credited on screen (`OUR ILLUSTRATION`, `OUR ILLUSTRATION · NOT TO SCALE`, `OUR CALCULATION`, `COMPANY ANIMATION / ANIMATION: MURATA`, `SCAN: RIK LITTLEFIELD · CC BY 4.0`, and `VIDEO: PEXELS / PIXABAY / SYRMA SGS / AT&S / TITAN ENGINEERING & AUTOMATION`).

### **7. Closing Bridge & End-Screen Safe Zone (`09:34–09:54.8`)**

* **P1 FIX REQUIRED:** The left-side TV frame playing the Rare Earths film plus `"WATCH NEXT / India Has 7M Tons of Rare Earths. / Why Can't We Make Magnets?"` on the right reads clearly as an invitation. However, the headline block extends down to `y ≈ 65%`, whereas a standard 16:9 YouTube end-screen video card in the bottom-right occupies `y ≈ 52%–88%` and will graze/overlap `"Why Can't We Make Magnets?"`.
* **Exact fix:** Shift the `"WATCH NEXT"` + title block upward to `y ≈ 12%–46%` so a full 16:9 YouTube video card fits cleanly in the bottom-right (`y ≈ 50%–88%`) with breathing room, and bump `"FROM OUR FILM ON RARE EARTHS · OUR ILLUSTRATION"` below the TV frame from ~18–20 px to `>= 26 px` at 720p.

### **8. Benchmark Scores (1–10)**

* **Cinematic feel vs. the two `Blueprints of Power` reference films:** **7.5 / 10** (strong leap from `r01`; the Cycles motherboard macro, 10-layer copper stack, and microscope scan are broadcast-grade; fixing the 2 P0 defects + end-screen layout + optional 2D vector beats lifts it to `8.5+`).
* **68-year-old engineer on the family TV watching to the end:** **9.0 / 10** (warm pacing, crystal-clear `-14.2 LUFS` audio mix, clear dining-table structure, zero clutter).

---

## **Claude Code Fix Spec (`docs/india-electronics-71-parts_r03_fix_spec.md`)**

### **P0 Must-Fixes (Blocking 4K)**

1. **Remove `250+ ENGINEERS` burned-in graphic (`02:39–02:40`, ~frames `9540–9600` at 60 fps):**
   * **Defect:** `VIDEO: SYRMA SGS` blue entrance clip displays burned-in corporate text `"250+ ENGINEERS"` with bracket corners.
   * **Action:** Trim out the `02:39–02:40` entrance clip from the Syrma SGS B-roll sequence and cover `"Clean rooms, steady hands..."` by extending the preceding/following clean unbranded cleanroom or SMT assembly shot.
2. **Eliminate ~1.0s black-frame gap (`07:40.5–07:41.5`, ~frames `27630–27690` at 60 fps):**
   * **Defect:** Under `"6 FIRMS APPROVED · MARCH 2026"` (`VIDEO: TITAN ENGINEERING & AUTOMATION`), the background drops to pure black for ~1 second between clips.
   * **Action:** Extend the outgoing clip or start the incoming electrical-cabinet technician clip 60 frames earlier so the cut is continuous (0 black frames).

### **P1 Recommended Polish (Before 4K)**

3. **End-Screen Safe Zone on Closing Bridge (`09:34–09:54.8`):**
   * **Action:** Move the right-side `"WATCH NEXT / India Has 7M Tons of Rare Earths. / Why Can't We Make Magnets?"` text stack upward into `y: 12%–46%`, leaving `y: 50%–88%` on the right completely clear for a 16:9 YouTube end-screen video card. Increase the caption `"FROM OUR FILM ON RARE EARTHS · OUR ILLUSTRATION"` to `>= 26 px` at 720p (`>= 78 px` at 4K).
4. **Hard Cut at `02:08–02:09`:**
   * **Action:** Replace the ~0.4s double-exposure dissolve between gloved hands and the pick-and-place machine (`VIDEO: SYRMA SGS`) with a clean 0-frame hard cut.
5. **Sub-label Readability (`00:07`, `03:07`):**
   * **Action:** Increase `"AUGUST 2026 · 99.2%"` (`00:07`) and `"LIT: CHINA SENDS MOST OF OUR IMPORTS"` (`03:07`) to `>= 26–30 px` at 720p (`>= 78–90 px` at 4K).
6. **Optional Visual Consistency Pass (Non-blocking if shipping immediately):**
   * If doing one more Cycles/texture pass before 4K, upgrade the four flat 2D vector holds (`01:30–01:40` aluminium billet, `03:43–03:48` old radio board, `05:20–05:28` electricity bucket, `05:40–05:42` capacitor icons) with metallic/textured shading or real macro B-roll so they match the Cycles aesthetic.

### **Gate 4 Re-Verification Checklist (r03)**

* Verify 0 frames of `"250+ ENGINEERS"` at `02:38–02:42`.
* Verify 0 black frames at `07:39–07:43`.
* Overlay a 16:9 YouTube end-screen box (`x: 52%–94%`, `y: 50%–88%`) on `09:40` to confirm zero overlap with `"Why Can't We Make Magnets?"`.
* Confirm loudness remains `-14.0 ± 0.5 LUFS`, True Peak `<= -1.5 dBFS` on 4K master.
