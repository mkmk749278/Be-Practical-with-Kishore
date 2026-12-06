# Production Spec: BrahMos 3D Engineering Film (4–5 Min Pilot)
**Target File:** `docs/brahmos_3d_film_spec.md`  
**Repo:** `Be-Practical-with-Kishore` · **Slug:** `brahmos-3d` · **Runtime:** `4:15–4:45` (~650–730 spoken words)  
**Visual Mix:** ~85% Blender 4.2 Cycles 3D (Modal L4 GPU) + optional 1–2 brief real PIB/Indian Navy launch clips for real-world proof. Zero realistic AI video/images (`Altered or synthetic content = No`).

---

## 1. Locked Creative & Technical Standard
- **Working Title:** `How BrahMos Flips Mid-Air at Nearly Mach 3` (42 chars; owner, 6 DEC: "Nearly Mach 3", because BrahMos Aerospace says closer to Mach 2.8)
- **Thumbnails First (before full render):** Render 3 hero 3/4 Blender Cycles stills (Main: `90° FLIP` mid-air vertical-to-horizontal snap with glowing nose thrusters over dark ocean; Challenger A: `NEARLY MACH 3` glowing cutaway; Challenger B: `2 ENGINES` booster-to-ramjet split). Bottom-right empty for duration badge.
- **Visual Baseline (carry forward from `xray_modal.mp4` v2):**
  - Keep the front-facing quadrant cutaway (dorsal fin 100% intact), brushed-steel internal pipes/flanges, circular bulkhead ribs, metallic cutaway rim, yellow hazard band, longitudinal panel seams, and cool-rim / warm-interior 3-point lighting.
  - **2 mandatory upgrades from v2 audit:** (a) ease top key light ~20% so the white upper hull spine never clips pure white; (b) frame `H2` in a **3/4 hero perspective** showing the nose shock cone and tail nozzle alongside the cutaway.
- **Honesty & Voice Rules:**
  - Label all Blender cutaways subtly as `3D ILLUSTRATION` (never claim classified internal blueprints).
  - Verify every spec (speed, two-stage solid booster + liquid ramjet, sea-skimming flight, launch platforms) in `claims.csv` from primary sources (PIB, BrahMos Aerospace, DRDO) before finalizing `vo.txt`.
  - **Zero template narration:** Fresh, story-driven spoken English (<= 25 words/sentence, zero `"You'd think... Me too"`, zero `"By the end you'll see..."`, zero mid-roll subscribe slates).

---

## 2. Scene-by-Scene 3D Shot Plan (4:30 Total)

| Scene | Time | Blender Shot | Visual Action & Remotion Callouts |
|---|---|---|---|
| **1. The 90° Flip (Hook)** | `0:00–0:45` | `H1_flip` | BrahMos shoots vertically out of a warship VLS canister → small nose attitude thrusters fire glowing jets → missile snaps 90° horizontal in mid-air → protective nose cap blows off cleanly. Immediate hook: why a 3-tonne missile throws away its own nose in 2 seconds. |
| **2. Inside the Hull** | `0:45–1:45` | `H2_cutaway` | Upgraded `xray_modal.mp4` v2 cutaway in 3/4 hero view (top highlight eased 20%). Smooth monotonic camera push-in as boolean sweeps lengthwise. Crisp Remotion 3D-tracked callouts: `SEEKER & GUIDANCE`, `WARHEAD`, `LIQUID RAMJET FUEL`, `SOLID BOOSTER`. |
| **3. Shock-Cone Physics** | `1:45–2:45` | `H3_ramjet` | Macro cutaway into the nose inlet: animated supersonic airflow streamlines slam into the central shock cone, compress and slow down in the diffuser with **zero spinning turbine blades**, then mix with fuel. Clearly explains why a ramjet only works *above* supersonic speed. |
| **4. Two-Stage Handover** | `2:45–3:35` | `H4_staging` | Side cutaway in flight: Stage 1 solid booster accelerates the missile past Mach 1 → booster grain burns out and its casing ejects cleanly out the rear nozzle → liquid fuel injectors ignite Stage 2 ramjet inside the exact same combustion chamber → accelerates to Mach 2.8–3.0. |
| **5. Sea-Skimming & Limits** | `3:35–4:30` | `H5_seaskim` | Wide 3D ocean scene (Poly Haven water + dusk HDRI) showing Earth-curvature radar cone from a target warship. BrahMos drops to sea-skimming height beneath the radar horizon. Include **The Honest Part** (denser low-altitude air burns far more fuel, creating the classic high-low range trade-off). Final 15s clean for YouTube end-screen cards. |

---

## 3. Audio, Foley & Mix Spec
- **Master targets:** `-14.0 LUFS`, `<= -1.5 dBTP`, `2.0–5.0 LU` LRA, zero dead air.
- **CC0 Freesound Foley:** VLS canister thump (`0:04`), sharp attitude-thruster hiss (`0:10`), metallic cutaway mechanical slide (`0:55`), deep supersonic ramjet roar (`3:15`, low-passed cleanly >= 4 dB under voice RMS).
- **BGM:** Subtle modern engineering tension bed (`-24 dB` under voice, `-17 dB` in designed 0.6–1.0s visual beats).

---

## 4. Closed-Loop Preview & Render Gates (Mandatory Cost Control)
1. **Research & Script Gate:** Verify all BrahMos facts in `claims.csv`, write tight ~700-word `vo.txt`, send `narration-review` handoff to Gemini before recording.
2. **3D Preview Gate (Before Any 4K Spend):** Render `H1`–`H5` on Modal L4 at `--mode preview` (`960x540`, `24 fps`, `16 samples`), upload preview clips to Drive `English/brahmos-3d/handoff/3d_previews/`, and send a `3d-preview-audit` handoff to Gemini to catch any clipping, highlight blowout, or motion issues.
3. **Zero Ping-Pong & Code Audits:** Run `grep -rnE "Math\.sin|Math\.cos|pingpong|pingPong" src/`, `npx tsc --noEmit`, `claims_check.py`, `spoken_english_check.py`.
4. **720p Gate 4 → Single 4K Master:** Render full `720p` review cut first, run Gemini full-motion `cut-audit` + owner approval, then trigger the single `3840x2160` 60fps master render on Modal L4.
