# Handoff · brahmos-3d (started 6 DEC 2026)

**Where it stands (8 DEC, ~4:15 PM IST): RELEASED. 4K approved by the owner; uploaded `MGffCOyGR-k`, Private,
scheduled 8 DEC 4:30 PM IST (owner: "schedule this brahmos now at 4:30pm; if processing is not finished I change the
schedule"), with our SRT, the NEARLY MACH 3 thumbnail, the Practical India playlist and the AI answer No. Owner in
Studio: Test & Compare (90° FLIP, 2 ENGINES), end screen (the LCH film), Kishore's pinned comment. Studio checks at
24 h, 7 d, 28 d.**

**Earlier (8 DEC, ~4:00 PM IST): 4K master rendered and checked.**
Drive `renders/brahmos_master_4k.mp4` (remotion-render run 48035877068): 3840×2160, 60 fps, 256.47 s, −14.2 LUFS,
−2.4 dBFS peak, 771 MB; no black frames; the one freezedetect flag (208.4–212.1 s, c19 range paths drawing slowly) is
the same small-area motion judged a pass at r03/r04; frames every 8 s checked (tags, labels, both fixed spots).
Lessons: the runners' Drive pull of 7,700 frames hung twice (rclone's shared app key is throttled; ours is
GDRIVE_CLIENT_ID/SECRET, now passed to runner-film and remotion-render if the repo secrets exist); the same pull took
13 min in the session, and the 4K enlarge (26 clips) 20 min there, so big Drive pulls and encodes run in the session.
`runner-film` gained `render=false` (encode only). Next: the owner's 4K approval and slot (lch-prachand is also
waiting), then `yt_upload.py` Private + scheduled 10:30–11:30 AM IST (§15).

**Where it stands (7 DEC, ~12:20 PM IST): r04 APPROVED; the 4K master by option C on the free runners (owner, 7 DEC).**
The 3D at 1920×1080, 30 fps, 48 samples (OIDN) on the runners, enlarged to 3840×2160 (Lanczos + light unsharp: plain
upscaling), under Remotion's native 4K 60 fps labels. Bench (run 47759821349, 12 frames of six clips): 137–225 s a
frame, about 175 s; frames clean. Full run **47766999985** (`runner-film.yml`: 80 shards, 18 at once, about 21 h;
frames to Drive `render-media-1080/frames/<clip>/`, a re-run skips chunks already there; then the encode job puts
the 4K clips in `render-media-4k/clips/`). Then: `remotion-render` film brahmos-3d, drive English/brahmos-3d, comp
brahmos, **scale 2**, media `render-media-4k`, name `brahmos_master_4k.mp4`; check it; the owner approves the 4K;
upload (§15). PR #72 merged 7 DEC.

**Where it stands (7 DEC, ~12:45 AM IST): r04 720p is the cut for the owner's approval**
(https://drive.google.com/file/d/1XYi-EC8_Xn2Lif-bukKAftd4HihFVSrJ/view). Gemini's cut-audit (FIXES_REQUIRED, two
overlay notes) checked and fixed (`review/gemini_cut-audit_check.md`); otherwise Gemini found it clean. After approval:
the 4K master, Modal (about US$40–45) or the runners (about 3 days): ask the owner.

**Where it stands (6 DEC, ~10:30 PM IST): r03 720p passed our review** (Drive `renders/brahmos_r03_720p.mp4`,
https://drive.google.com/file/d/1fj6BKXi19zwIjOJS2GI5pI5LN6RfNkfk/view; `review/review.md`). Modal spend about US$4.30
of the approved US$3–5. Gemini `cut-audit` handoff pushed (PR #72, email sent); check with
`scripts/gemini_handoff.sh pull brahmos-3d` → `review/gemini_cut-audit_check.md`. Then the owner approves the cut,
then the 4K master (Modal about US$40–45 or runners: the owner's choice, asked first). Anchors: `scripts/brahmos_anchors.py`
over the Modal anchors artifacts (bench, full, c18, c17/c19, later wins).

**Where it stands (6 DEC, ~8:30 PM IST): a fully 3D film, "Mix like Telly" (owner, 6 DEC).** After studying three
@telly-3d films (Tejas Mk1A, Oreshnik, AIM-9; Drive, the owner's Termux pull), the owner chose the mix: our
real-looking launch, turn, sea-skim and radar shots stay; the explaining parts are remade the Telly way in bright
coloured studios (four rooms glowing in turn, the ramjet, the handover, the scooter, 1 s ≈ 1 km, thin air vs range),
the scooter as a 3D Chetak (Sketchfab scan, CC BY, credited), INS Ranvir and the Philippines on a 3D globe (Earth map
CC BY 4.0, India's boundary as India sees it, Natural Earth). Tags in our own colours, not Telly's. All 26 clips of the
edit list (`scripts/brahmos_edl.py` → `brahmos_edl.json`) are Blender; Remotion only adds tags and the honesty label.
- **Render:** Modal L4, 720p at 30 fps, 32 samples, run 47662079914 (started 8:08 PM IST; bench ~3 s a frame,
  estimate US$4–5, inside the owner-approved US$3–5). Clips and anchors go to Drive `render-media/`.
- **Sound (done):** `sound/score.json` (Made in India → Silicon → Counter-offensive → Investigation → Stay Practical,
  24 dB under the voice), `sound/sfx.json` (synthesized: launch thump, thruster hiss, cap, cutaway slide, room glints,
  ramjet roar, a two-stroke scooter); mix −14.2 LUFS, −2.5 dBTP, in Drive `mix/mix.wav`.
- **Next:** `scripts/brahmos_anchors.py <anchors artifact dir>` → commit → `remotion-render` (film brahmos-3d,
  drive English/brahmos-3d, comp brahmos, scale 2/3, 18 runners, `brahmos_r01_720p.mp4`) → our review → Gemini
  cut-audit → the owner. Trade-off to tell the owner: the main thumbnail (NEARLY MACH 3) is the cutaway, the cold open
  is the flip.

**Where it stands (6 DEC, ~5:15 PM IST):** **narration v1 APPROVED by the owner**; title "How BrahMos Flips Mid-Air at
Nearly Mach 3" (owner chose "Nearly Mach 3"; BrahMos Aerospace says closer to Mach 2.8); thumbnail 2 reads "NEARLY MACH 3".
**Audio APPROVED by the owner 6 DEC (~6:10 PM IST), "use as it is": no enhance.** The take `bm_b01.mp3` (4:13, MP3
128 kbps, mono) is in Drive `brahmos-3d/vo/raw/` and `assets/vo/`; `vo_take_check.py` OK; timings in
`align/align.json` (lines 35–36, INS Ranvir, to confirm by ear at the build). No named Indian on screen (owner approved
the narration without one). Second preview batch on the runners.

**Previews (6 DEC, ~6:45 PM IST):** all 8 shots checked on the runners and sent to the owner as one silent reel
(Drive `brahmos-3d/previews/brahmos_3d_preview_reel.mp4`, 80 s) with the three thumbnails (Drive `thumbnails/`:
`thumb_main_90_flip.jpg`, `thumb_b_nearly_mach3.jpg`, `thumb_c_2_engines.jpg`). Fixed on the way: the h1b smoke ribbon
(degenerate segment rotation under motion blur), h5c heads ahead of their lines (now by distance).
**Next:** the 720p review cut on the take (4:13): the shots run about 80 s at real time, so each is re-timed and
lengthened to its narration lines from `align/align.json`, with Remotion labels and music.

**Main thumbnail LOCKED by the owner (6 DEC ~7:30 PM IST): "NEARLY MACH 3"** (the inside cutaway,
`thumb_b_nearly_mach3.jpg` → `thumbnails/thumb_main_nearly_mach3.jpg`); "90° FLIP" and "2 ENGINES" are the Test & Compare
challengers. The owner: "continue to render in 720".

**Gemini's reel review (owner's screenshot, 6 DEC ~7:02 PM IST): 9/10, two notes.** (1) Edit: cut h1a about 0.3 s
earlier, into h1b before the missile leaves the top of the frame (do in the cut). (2) h4's sea was a flat gradient: fixed
in code (`aerial_sea`: swells and wind patches readable from 4 km, haze to the horizon, the sea sliding past at about
Mach 2), checked on CPU frames 100/400/700. Gemini's label list for the cut: SEEKER, WARHEAD, LIQUID FUEL, SOLID
BOOSTER, 30 KM WARNING, 300 KM vs 120 KM.

**Earlier (6 DEC, ~6:15 PM IST draft note):** all eight shots and three thumbnail bases are built in code and
checked in CPU previews; a preview run is on the runners. Earlier (~2:30 PM IST): the owner's production spec is the plan (`plan.md`, given 6 DEC: "treat
this as the fully polished version"; "polish everything in code first, then only render"). Facts gathered
(`claims.csv`, gate passes), narration v1 written (`vo.txt`, `narration.md`), awaiting the owner's approval. The 3D
shots are being built from `scripts/blender/brahmos_hero.py` (the pilot in `projects/brahmos/`), checked on CPU here.

## Render plan (owner, 6 DEC: "can we use GitHub runners, all free now")
- Measured: one final-quality 1080p frame (96 samples) takes about 170 s on a 4-core runner, 7 s on a Modal L4.
- Previews and the 720p review cut on the GitHub runners (public repo: free), never more than 18 at once.
- No GPU spend until the owner approves the 720p cut; then the 4K master on Modal (about US$40–45) or on runners
  (about 3 days of waves): the owner's choice then.

## Shots in code (`scripts/blender/brahmos_film.py`, polished in CPU previews 6 DEC)
Every cutaway and diagram carries `3D ILLUSTRATION` in Remotion; the diagrams also `CURVE EXAGGERATED` /
`HEIGHTS EXAGGERATED`, and H5b/H5c their claim labels (B18, B19 OUR CALCULATION; B20 attributed).
- `h1a` (0–239): a ship's launcher deck at noon (drawn: cells, doors, portholes, mast), the hatch, the gas burst,
  the missile thrown clear, the motor lights, the camera tilts up and lets it climb out of frame.
- `h1b` (0–399): a crane rising beside the climb; the cap's jet pitches it flat (95–225), the cap is thrown off (250),
  the booster lights (262); a long lens tracks it away; a soft trail along its true path.
- `h2` (0–479): the cutaway in the 3/4 hero view, key eased 20%.
- `h3` (0–899): the ramjet: the open missile, booster gone; streamlines arrive from ahead (dashes move at the local air
  speed: they bunch where the air is squeezed, blue to warm), cross a drawn shock cone, go down the duct, meet the fuel
  spray (570) and burn; no fan anywhere; the camera runs nose to chamber, then wide.
- `h4` (0–779): in flight high over the sea, cut open: the booster burns inside the chamber (its star bore widening),
  burns out (300), its nozzle drops out of the tail (340), air comes down the duct, the injectors spray (430), the same
  chamber lights as a ramjet (455).
- `h5a` (0–479): 5 m over the sea at dusk at 950 m/s; true motion blur on the water (the ocean hops whole tiles).
- `h5b` (0–719): the radar-horizon diagram: a slab of the curve, the ship's radar 4 units up, the line of sight
  touching the curve; the missile at the height that keeps the true 20.6 : 9.2 km ratio comes over the line where the
  real numbers put it (a ring marks the moment).
- `h5c` (0–779): thick air: the air's glow fading with height; two paths drawn at the published ranges (300 high then
  low, 120 low), the same pace, the low one ending first.
- Thumbnail bases from the film's own shots (no photo, no AI image): `thumb_flip` (H1b at 160, dusk, dark sea),
  `thumb_inside` (H3 at 700), `thumb_engines` (H4 at 200: the whole missile open, the booster burning inside the ramjet's own tube). Words added after.

## Runner preview (6 DEC, ~6:15 PM IST)
Every shot at 960×540, 24 samples, every 4th frame, and the three thumbnails at 2560×1440, 128 samples: 18 jobs
(`blender-render.yml`, branch `claude/brahmos-3d-track-uhtemz`); frames to Drive `English/brahmos-3d/renders/<shot>/`.

## Next, in order
1. The owner approves the narration (or asks for changes), then the take in the ElevenLabs app.
2. Check the runner preview (contact sheets, clips), fix, send to the owner with the narration.
3. The take fixes shot lengths; the 3D renders on runners at 720p for the review cut.
