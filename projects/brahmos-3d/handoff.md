# Handoff · brahmos-3d (started 6 DEC 2026)

**Where it stands (6 DEC, ~2:30 PM IST):** the owner's production spec is the plan (`plan.md`, given 6 DEC: "treat
this as the fully polished version"; "polish everything in code first, then only render"). Facts gathered
(`claims.csv`, gate passes), narration v1 written (`vo.txt`, `narration.md`), awaiting the owner's approval. The 3D
shots are being built from `scripts/blender/brahmos_hero.py` (the pilot in `projects/brahmos/`), checked on CPU here.

## Render plan (owner, 6 DEC: "can we use GitHub runners, all free now")
- Measured: one final-quality 1080p frame (96 samples) takes about 170 s on a 4-core runner, 7 s on a Modal L4.
- Previews and the 720p review cut on the GitHub runners (public repo: free), never more than 18 at once.
- No GPU spend until the owner approves the 720p cut; then the 4K master on Modal (about US$40–45) or on runners
  (about 3 days of waves): the owner's choice then.

## Next, in order
1. The owner approves the narration (or asks for changes), then the take in the ElevenLabs app.
2. H1–H5 and the three thumbnail stills polished in code, CPU previews checked, then one preview run on runners.
3. The take fixes shot lengths; the 3D renders on runners at 720p for the review cut.
