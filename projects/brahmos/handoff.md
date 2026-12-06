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

## Modal L4 bench (6 DEC, ~12:45 PM IST; run 47621588170, success)
- `xray` frames 200–209 at 1920×1080, 96 samples, one L4: **4.9 s a frame** (54 s render, 60 s wall). Clip
  `renders/clips/xray_modal.mp4`, frames in `renders/xray/` (Drive `English/brahmos/`).
- Cost at about US$0.80 an L4 hour (2026 rate in `tools/modal/blender.py`):
  - H2 `xray`, 480 frames: 1080p about 40 min, **about US$0.55**; 4K (4× the pixels) about **US$2**.
  - Five hero shots totalling 3 minutes (10,800 frames at 60 fps): 1080p about 15 L4 hours, **about US$12**; 4K about
    **US$45–50**. Rendering every 2nd frame and interpolating to 60 fps (the workflow already does it) halves both.
  - The spec's "US$0.50–1.50 an episode" holds for one shot, not for 3 minutes of 3D. This goes to the owner before
    any full run; anything past the Modal free credit is asked first.
- This container's `GDRIVE_RCLONE_TOKEN` is refused by Google ("unauthorized_client"); the runner's works. Drive reads
  from here go through the Drive connector.

## v2 look (6 DEC, ~1:45 PM IST; the owner watched `xray_modal.mp4`: "still reads like smooth plastic CAD")
The owner's four notes, all done in `brahmos_hero.py` and checked in CPU previews:
1. Poly Haven `metal_plate_02` (CC0) roughness and bump under a light-grey paint with wear; recessed ring and long
   seams with grime, rivet rows either side of every ring seam, four access hatches, and bands (yellow on the warhead
   section, brown-red on the motor, dark behind the lip). All in the shader: crisp at 4K, no extra geometry.
2. A machined-metal chamfered rim on the skin's cut edge; inside: three conduits with clips and flanges in the
   warhead bay, frames with bolt circles at each bay end, tank hoops, two fuel feed lines to a 12-nozzle injector
   ring at the chamber head. The inner skin is dark, so the zone colours lead.
3. The cut is now a 70° wedge facing the camera (from −30° to +40° round the axis), between the X wings: no wing or
   fin is cut, nothing floats.
4. A cool rectangular rim beam from behind (30° spread, so the floor isn't washed), a soft warm key, a faint top fill,
   and five small warm lamps on the axis inside the hull (hidden from reflections) that light only the open bays.
Modal re-run of the same 10 frames: run 47624033007, success, **7.0 s a frame** (was 4.9; the shader detail, the
plumbing and the interior lamps). Same Drive names, replaced in place (`renders/clips/xray_modal.mp4`).
New cost at about US$0.80 an L4 hour: H2 at 1080p about US$0.75 (4K about US$3); 3 minutes of 3D about US$17 at
1080p, about US$65–70 at 4K; every 2nd frame plus interpolation halves both.

## Next, in order
1. The owner decides: go on with the track (which shots, at what resolution and budget), or park it again.
2. The Gemini `3d-preview-audit` of the preview contact sheets (the spec's closed loop), once the owner wants the
   track to go on.
3. H1 (the 90° turn after the vertical launch), H3 (the intake shock cone), H4 (booster out, ramjet lit), H5 (sea
   skimming under the radar horizon): only after the topic passes the filter and the plan is approved, because the
   story decides which of them the film needs.
