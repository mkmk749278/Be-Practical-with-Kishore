---
name: bpk-pre-render-gate
description: Workspace-only pre-render verification gate, CLI checks, stills/smoothness audits, and Google Drive sync steps for Be-Practical-with-Kishore films before triggering 720p review or 4K master renders.
---

# Be Practical with Kishore — Pre-Render Gate

Run every check below in order **before** dispatching any GitHub Actions render (`remotion-render.yml`, `render-film.yml`) or delivering a 720p/4K cut. All times reported to the owner must be in **IST (`UTC+5:30`)**.

---

## 1. Gate Prerequisites Check

Confirm in `projects/<slug>/handoff.md` and `vo/lock.json`:
- [ ] **Gate 1:** Brief, locked title (`< 45` chars), and thumbnail promise approved.
- [ ] **Gate 2:** `narration.md` & `claims.csv` 100% verified and approved; "Honest Part / What This Does Not Prove" included.
- [ ] **Gate 3:** Master VO approved (`vo/lock.json` SHA-256 matches `assets/vo/`), word-level `vo/timing.json` generated, **zero** mid-roll subscribe slate/pause.
- [ ] **Gate 4 (only for 4K):** 720p review cut uploaded to Drive, Gemini `cut-audit` checked in `review/`, and explicit owner approval recorded.

---

## 2. Mandatory CLI Gates (Run Before Render)

Replace `<slug>` with the active project (e.g. `india-chip-fab-wall`).

### A. Claims & Narration Checks
```bash
python3 scripts/claims_check.py projects/<slug>/claims.csv
python3 scripts/spoken_english_check.py projects/<slug>/vo.txt
```
*(Windows PowerShell if `python3` alias is disabled: use `& "$env:LOCALAPPDATA\Programs\Python\Python313\python.exe"` or `.venv\Scripts\python.exe`.)*

### B. Zero Ping-Pong & Determinism Scan in `src/`
Fail if any camera, document, photo, or 3D plate uses `Math.sin`, `Math.cos`, `pingPong`, `Math.random`, `Date.now`, or CSS `@keyframes`:
```bash
grep -rnE "Math\.sin|Math\.cos|pingPong|Math\.random|Date\.now|@keyframes" projects/<slug>/remotion/src/ lib/remotion/
```
PowerShell equivalent:
```powershell
Select-String -Path (Get-ChildItem -Path projects/<slug>/remotion/src, lib/remotion -Recurse -Include *.ts,*.tsx,*.css) -Pattern "Math\.sin|Math\.cos|pingPong|Math\.random|Date\.now|@keyframes"
```
*(Note: pure map projection trigonometry inside `IndiaMap.tsx` / `geo.ts` is exempt only if non-time-varying; any time-varying `frame` oscillation must be zero.)*

### C. TypeScript Check
```bash
cd projects/<slug>/remotion && npx tsc --noEmit
```
*(Windows PowerShell if `npx.ps1` is blocked: `npx.cmd tsc --noEmit`, ensuring `npm.cmd ci` / `npm.cmd install` has populated `node_modules`.)*

### D. Audio Mix & Loudness Verification
Recompute cues/mix if clips or hero durations changed, then verify `-14.0 LUFS`, `<= -1.5 dBTP`, `LRA 2.0–5.0 LU`:
```bash
.venv/bin/python sound/make_cues.py
.venv/bin/python scripts/score_mix.py projects/<slug>
ffmpeg -hide_banner -i projects/<slug>/assets/mix/mix.wav -af ebur128=peak=true -f null -
```
Check `projects/<slug>/remotion/src/Film.tsx` points audio to the mastered mix (`assets/mix/mix.wav`) rather than raw VO when rendering a full review/master cut.

### E. Cue Stills & Frame Inspection
Render stills at key cuts and word cues (`--scale 0.5` or `1.0`) and inspect contact sheets at 480p legibility:
```bash
node scripts/remotion_stills.mjs projects/<slug>/remotion <COMP> projects/<slug>/review/stills "0,120,300" --scale 0.5
python3 scripts/contact_sheet.py projects/<slug>/review/stills --out projects/<slug>/review/sheets
```
Verify:
- First frame = thumbnail subject; real image on screen by `0:02`.
- Zero static holds `> 1.5s`; visual grammar changes every `15–25s`.
- Text `<= 30%` cards (on-screen text compact, `>= 44 px` pointed-to / `>= 30 px` facts).
- No void (every object/document on a physical base); honesty labels (`ILLUSTRATIVE FOOTAGE`, `ILLUSTRATION · SIMPLIFIED`, `OUR CALCULATION`) visible where required.
- Final `15–20s` uncluttered for YouTube end screens; no mid-roll subscribe slate or pause.

### F. Thumbnail & Title Check
```bash
python3 scripts/thumb_feed.py --out projects/<slug>/youtube/check --duration 10:14 \
  "projects/<slug>/youtube/thumb_main.jpg::<TITLE>" \
  "projects/<slug>/youtube/thumb_alt1.jpg::<TITLE>" \
  "projects/<slug>/youtube/thumb_alt2.jpg::<TITLE>"
```
Verify `feed_small.png` (`168x94` mobile check / `thumbs_168px_check.png`): raw full-brightness photography or hero render, `<= 3` words, bottom-right corner clear of duration badge, title `< 45` chars.

---

## 3. Post-Render Cut Audits (After 720p / 4K Render)

Once parts are downloaded and joined (`ffmpeg -f concat -c copy`), run:
```bash
python3 scripts/smooth_audit.py projects/<slug>/renders/<cut>.mp4
ffmpeg -hide_banner -i projects/<slug>/renders/<cut>.mp4 -vf "freezedetect=n=0.002:d=1.5" -f null -
ffmpeg -hide_banner -i projects/<slug>/renders/<cut>.mp4 -af ebur128=peak=true -f null -
python3 scripts/contact_sheet.py projects/<slug>/renders/<cut>.mp4 --out projects/<slug>/review/cut_sheets --every 1
```
Check 3 frames on each side of every part seam (`p1`–`p5`) and confirm picture/audio durations match within `0.15s`.

---

## 4. Drive Sync & Backup Steps

1. **Back up facts, research, narration, and YouTube metadata (mandatory after every edit):**
   ```bash
   scripts/drive_text_backup.sh <slug>
   ```
   Copies to `Creator/English/<slug>/repo/`.
2. **Upload prepared hero clips, 720p review cuts, thumbnails, SRT, and `review.md`:**
   ```bash
   scripts/upload_gdrive.sh --sub English/<slug>/renders projects/<slug>/renders/<cut>.mp4
   scripts/upload_gdrive.sh --sub English/<slug>/youtube projects/<slug>/youtube/thumb_*.jpg projects/<slug>/vo/captions.en.srt
   ```
3. **Pull Drive assets (when syncing hero frames or footage to workspace):**
   ```bash
   scripts/gdrive_pull.sh English/<slug>/<subpath> projects/<slug>/assets/<dest>
   ```
4. **Git & Handoff:**
   Commit code/text changes on your feature branch, push, and update `projects/<slug>/handoff.md` with IST timestamp (`UTC+5:30`). Dispatch GitHub render workflows on `main` only (`<= 15` runners max).
