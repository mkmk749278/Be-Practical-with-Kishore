# brahmos: second track, PARKED (owner, 6 DEC 2026)

**Status (6 DEC, later):** the owner said "continue the BrahMos 3D track": the fetcher and the drawn missile with
the H2 cutaway are built; see `handoff.md`. Earlier the same day it was parked as the second track. Not active; lch-prachand and the defence-first queue come first. The owner
decides later whether we build it ("If we do, best will see later").

**What is ready:** `SKETCHFAB_API_TOKEN` is saved in the owner's **Full** cloud environment (not in Default), so a
session that builds the fetcher must start on Full. The owner is adding the same token as a GitHub repo secret from
Termux, so a workflow can fetch too.

**To settle before any build (against CLAUDE.md):** Drive paths go under `Creator/English/brahmos/` (the spec's
`render-media/3d/` and `handoff/3d_previews/` become subfolders there); the BrahMos specs (length, diameter, speed)
come from primary DRDO/PIB/BrahMos Aerospace sources in `claims.csv`, never from the spec below; the topic still
passes the 5-point filter of PLAYBOOK §1.4 and gets its own plan approval; the Modal L4 bench and its cost go to the
owner first (§14.1); a 3D model's CC-BY credit also goes in `media_manifest.csv`.

The owner's spec follows, as given.

---

## Infrastructure Upgrade & Pilot Spec: 3D Engineering Cutaway Pipeline (Pilot: `brahmos`)

### 1. Objective & Cost Guardrail
Upgrade `Be-Practical-with-Kishore` with a reusable, mostly-free **Blender 4.2 Cycles GPU + Real 3D Asset** pipeline capable of `@telly-3d`-grade mechanical cutaways, and pilot it on **BrahMos** (*"How BrahMos Flips Mid-Air & Hits Mach 3"*).
- **Cost target:** ₹0 for 3D models/HDRIs/textures (Sketchfab CC-BY/CC0 + Poly Haven CC0 + NASA PD); on-demand Modal L4/A10G GPU rendering (~$0.50–$1.50/episode, covered by Modal starter credits).
- **Channel rules:** Keep real licensed PIB/DRDO/Navy footage for real-world proof + **5 hero Blender Cycles 3D cutaway sequences** (~3 min total 3D inside an 8–10 min film). Zero realistic AI video/images (`Altered or synthetic content = No`). Zero partner-knocking.

### 2. Infrastructure Modules to Build (Reusable Across All Future Films)

### A. Free 3D Asset & Material Fetcher (`scripts/fetch_3d_assets.py`)
1. **Sketchfab Downloader (CC0 / CC-BY only):**
   - Authenticate via `SKETCHFAB_API_TOKEN` env var.
   - Query `https://api.sketchfab.com/v3/search?type=models&downloadable=true&licenses=cc0,by` (strictly reject `nc` and `nd` licenses).
   - Pull `.glb` into `projects/<slug>/media/3d/` and auto-append exact author name, license, and model URL to `projects/<slug>/credits.md`.
   - **Pilot model to fetch first:** BrahMos Missile (`uid: 11c2fead2d564384b93527e6871211ed`, 119,998 faces, CC-BY).
2. **Poly Haven Fetcher (100% CC0, zero API key):**
   - Query `https://api.polyhaven.com/assets` with unique `User-Agent: BePracticalStudio/1.0`.
   - Download 4K HDRI skies (e.g., open-ocean daylight + dramatic studio lighting) and 2K/4K PBR textures (brushed metal, titanium, matte composite, ocean normal maps) into `shared/3d_library/` (cached across episodes).

### B. Modal Headless Blender 4.2 Cycles GPU Worker (`infra/modal_blender_cycles.py`)
- Modal image: Debian/Ubuntu + **Blender 4.2 LTS** + Python `trimesh` + OptiX GPU backend (`gpu="L4"` default, fallback `A10G`).
- Support **two render modes** via CLI flag:
  - `--mode preview`: `960x540`, `24 fps`, `16 samples` + OpenImageDenoise (renders a 10s shot in ~10–15s for fast visual QA).
  - `--mode final`: `3840x2160` (or `1920x1080` for 720p review cut), `60 fps`, `64–96 samples` + OptiX denoiser, transparent PNG sequence or ProRes/H.264 clip saved directly to Drive `render-media/3d/`.
- **Strict Camera & Motion Rules:** Deterministic frame-based keyframes only. **Zero ping-pong sway** (`Math.sin`/`Math.cos` banned for camera oscillation). Use smooth monotonic eased orbits, push-ins, and tracking shots only.

### C. Closed-Loop Visual QA Before 4K (Mandatory)
- Never render a 3D shot at 4K blind.
- For every shot `H1`–`H5`, run `--mode preview`, export a 6-frame contact sheet + lightweight preview `.mp4` to Drive `handoff/3d_previews/`, and send a `3d-preview-audit` handoff to Gemini to verify: zero mesh clipping, zero floating parts, crisp lighting/contrast, accurate mechanical motion. Only run `--mode final` after preview approval.

### 3. BrahMos Pilot: 5 Hero 3D Cutaway Sequences (Telly-Grade)
Normalize the Sketchfab BrahMos `.glb` to real scale (`~8.4 m` length, `~0.67 m` diameter — verify exact specs from DRDO/PIB primary sources in `claims.csv` first), apply Poly Haven PBR titanium/matte-grey shaders, and build clean procedural internal cutaway assemblies inside the cylindrical fuselage:

1. **`H1` — The 90° Mid-Air Flip (0:00–0:20 Hook):**
   - Vertical ejection from a warship VLS deck canister → nose attitude-control thrusters fire sharp glowing jets → missile pitches 90° horizontal in mid-air → protective nose cap jettisons cleanly.
2. **`H2` — Lengthwise X-Ray / Boolean Cutaway:**
   - Smooth animated boolean slice sweeps along the BrahMos hull, peeling back the outer skin to reveal 4 color-coded internal zones (Seeker/Guidance, Warhead, Liquid Ramjet Fuel Tank, Solid-Fuel Booster inside the combustion chamber).
3. **`H3` — Supersonic Shock-Cone Physics (Why Ramjets Beat Turbojets at Mach 3):**
   - Macro cutaway into the nose air inlet: animated supersonic airflow streamlines hit the central shock cone, compress and slow down into the diffuser with zero spinning compressor blades, then ignite in the ramjet chamber.
4. **`H4` — Two-Stage Handover (Booster Ejection → Ramjet Ignition):**
   - Side cutaway showing the solid-fuel booster burning out and ejecting cleanly out the tail nozzle while liquid fuel injectors ignite the ramjet inside the newly emptied chamber.
5. **`H5` — Sea-Skimming Terminal Dive & Radar Horizon:**
   - Wide 3D ocean scene showing Earth-curvature radar cone from a target warship; BrahMos drops to sea-skimming altitude underneath the radar beam, leaving a subtle wake over Poly Haven water.

### 4. Verification & Gate Checklist
- [ ] `scripts/fetch_3d_assets.py` downloads BrahMos `.glb` + Poly Haven HDRI/PBR shaders and writes CC-BY attribution to `credits.md`.
- [ ] `infra/modal_blender_cycles.py --mode preview` renders a clean 5-second test orbit of `H1` & `H2` on Modal L4 GPU (< 20s runtime).
- [ ] Send `3d-preview-audit` handoff to Gemini with preview clips before full film production.
- [ ] All specs in `claims.csv` verified from primary DRDO/PIB/BrahMos Aerospace sources before scripting `vo.txt`.
- [ ] Standard gates: zero ping-pong grep, `npx tsc --noEmit`, `claims_check.py`, `spoken_english_check.py`, 720p Gate 4 cut audit before 4K master.
