# Handoff · brahmos (second track: the 3D cutaway pipeline, started 6 DEC 2026)

**Where it stands (6 DEC, ~1:00 PM IST):** the owner said "continue the BrahMos 3D track". The pipeline's first two
pieces are built and checked in previews; the Modal L4 bench is running. Not a film yet: the topic filter (§1.4), the
research and the plan approval all still come first, and lch-prachand's upload stays ahead of this.

## Built (branch `claude/brahmos-3d-track-uhtemz`)
- `scripts/fetch_3d_assets.py`: Sketchfab search and download, **CC0 and CC BY only** (the licence is checked before
  any download), cached in `library/_cache/model/` (gitignored), one row in `library/manifest.csv`, and with `--slug`
  the credit in the film's `media_manifest.csv` and `credits.md`. `fetch` re-downloads on a runner (Sketchfab links
  expire after 300 s, so the row stores `sketchfab:<uid>`). Poly Haven HDRIs and textures go through the existing
  `scripts/blender/ph_assets.py` cache with a manifest row. Needs `SKETCHFAB_API_TOKEN` (Full environment).
- **The Sketchfab BrahMos (11c2fead, Chenzoss, CC BY) is REJECTED.** Rendered on 6 DEC: its texture spells
  "BRAHMOOS", the flag decals are warped and the tail cap looks melted. It looks generated, which our no-AI-imagery
  rule can't carry, and it isn't polished. The other BrahMos models on Sketchfab have about 2,000 faces, too coarse.
- `scripts/blender/brahmos_hero.py`: **the missile drawn in Blender from primitives** (8.4 m by 0.6 m, drawn; any
  spoken number goes through `claims.csv`): an intake spike in the lip ring, the body with panel joints, four X wings
  and four tail fins, on two felt-lined trestles in a dark studio whose floor fades to black.
  - `orbit` (0–299): the spec's test orbit, a monotonic eased half-orbit with a slow rise.
  - `xray` (0–479) = **H2**: a cut sweeps nose to tail (60–360) and lifts away the upper near quarter, the wing in
    that quarter included (nothing floats). Four zones: seeker and guidance (blue), warhead (orange), fuel round the
    air duct (teal), the ramjet chamber with the star-grain booster inside (red). Each zone's ring lights as the cut
    passes it. Wide hold on the whole open missile from 380.
  - The inside layout is a simplified illustration of a two-stage ramjet missile (BrahMos Aerospace's page: "a
    two-stage missile with a solid propellant booster engine as its first stage ... then the liquid ramjet"); zone
    lengths are drawn. Before it goes in a film, the research must back the order of the zones, or the labels say so.
- Preview mode needs no new code: `--w 960 --h 540 --samples 16` (about 4 s a frame on this container's CPU).

## Sources so far (for claims.csv when the film starts)
- brahmos.com/page/brahmos-missile (read 6 DEC): two-stage, solid booster then liquid ramjet, "closer to 2.8 Mach",
  range "up to 290 km", cruise "up to 15 km", terminal "as low as 5 meters", warhead "upto 200 kgs", the canister.
- **Length and diameter:** no primary page found yet (brahmos.com gives none; drdo.gov.in returned 503). Wikipedia
  says 8.4 m and 0.6 m, CSIS says 8.2 m and 0.67 m: contested until a DRDO, PIB or BrahMos Aerospace source is opened.

## Next, in order
1. Bench result (run 47621588170: 10 frames of `xray` at 1920×1080, 96 samples) → seconds a frame → the cost of each
   hero shot, written here and sent to the owner before any full run (§14.1).
2. The Gemini `3d-preview-audit` of the preview contact sheets (the spec's closed loop), once the owner wants the
   track to go on.
3. H1 (the 90° turn after the vertical launch), H3 (the intake shock cone), H4 (booster out, ramjet lit), H5 (sea
   skimming under the radar horizon): only after the topic passes the filter and the plan is approved, because the
   story decides which of them the film needs.
