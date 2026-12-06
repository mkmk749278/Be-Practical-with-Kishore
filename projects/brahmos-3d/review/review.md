# brahmos-3d · review of r01 (720p, 6 DEC 2026 ~9:40 PM IST)

Cut: Drive `English/brahmos-3d/renders/brahmos_r01_720p.mp4` (4:16.5, 1280×720, 60 fps; run 47669657491).
Clips: Modal run 47662079914 (24 clips) + bench run 47657540079 (c04, c16).

## Measured
| Check | Result |
|---|---|
| Loudness | −14.2 LUFS, peak −2.3 dBFS, LRA 3.1 LU: pass |
| Lengths | picture 256.467 s, audio 256.466 s: pass |
| Bed under voice | voice −24.9 dB RMS in speech, bed −49.0 (24 dB under), −41.8 in pauses: as the approved r03 balance |
| Freezes (480p, n=0.002, d=1.5) | 172.4 s (1.75 s, c17 radar), 208.4 s (2.8 s, c19 range), 222.5 s (1.5 s, c19 end): FAIL |

## Issues → fix
| # | Time / clip | Issue | Grade | Fix |
|---|---|---|---|---|
| 1 | 3:14–3:28 c18_air | "Low air is thick air … six times thicker … pulls you back … burns fuel": a near-empty dark slab and a horizon for 14 s; the air's glow does not read | WRONG | Remade the Telly way (`build_air`): a glass column of air in a sky-blue studio, molecules thinning six-fold with height (B21), saffron sample boxes on "sea" and "fifteen", a low missile shouldering through the crowd with its flame growing on "burns"; tags THICK AIR PULLS BACK, MORE FUEL BURNED; re-rendered on Modal (c18 only) |
| 2 | 172.4, 208.4, 222.5 s c17/c19 | Diagram holds over 1.5 s | FAIL | A slow push-in (6% c17, 5% c19) on the picture and its anchors together (`DRIFT` in kit.tsx) |
| 3 | 0:15.5 c03 | NOSE CAP tag at the bottom edge, its line from off screen | WEAK | Tags hide when their point leaves the frame; the cap is now labelled as it falls |
| 4 | 0:20.5–0:24.5 c05 | A LID / ENGINE'S MOUTH point at the floor below the spike | WRONG | Point halfway from the seeker to the nose anchor: the intake mouth |
| 5 | 2:11.5 c10 | FUEL IN tag's line from off the left edge | WEAK | Same as 3 |
| 6 | 1:42.5–1:46.5 c06 | STANDING STILL = NO THRUST showed only on "nothing" (0.6 s) | WEAK | On "standing" |
| 7 | 2:33.5 c12 | INDIA tag under the 18 DEC 2008 title | WRONG | Tag below-left, over the Arabian Sea |
| 8 | 3:22.5 c18 | 15 KM UP under the 6× title | WRONG | Title below the column (y 860) |
| 9 | 2:08 c10 | Edge overflow of SOLID BOOSTER; c19 300 KM over the honesty label and the title | WRONG | Fixed before r01 rendered: tags flip side, clamp inside the frame, title moved below the paths |

## Weak, kept (noted for the owner and Gemini)
- 0:18.5 and 2:44.5: about 1 s of grey sky with the missile tiny as it flies away; the cut is on the word.
- The radar diagram (c17) and the range diagram (c19) keep the dusk look (the owner's "Mix like Telly": the real-looking
  launch, turn, sea-skim and radar stay). With the push-in and their tags they read.
- The main thumbnail (NEARLY MACH 3, the cutaway) differs from the cold open (the flip): a trade-off the owner chose.

## Creative pass
- The film now has a clear rhythm: real sky and sea for what happens, bright studios for how it works. The scooter
  dissolving into the missile over the sea (1:51) is the best single moment; keep it.
- The thick-air remake gives the "price of low" chapter its own picture: the viewer sees the crowd the missile pushes.

## r02 and r03 (6 DEC, ~9:55–10:25 PM IST)
- r02: c18 remade as the air room (three Modal passes while tuning: waiting missiles' noses in frame, the missile
  outside the air on "pulls"); tags and titles moved as above. Freezes at the c17 and c19 starts remained: the drift
  started too late.
- r03 (Drive `renders/brahmos_r03_720p.mp4`): c17 and c19 re-rendered with their keys starting earlier; new tags
  LOW AIR IS THICK AIR, THICK AIR PULLS BACK, MORE FUEL BURNED / TO KEEP ITS PACE. Measured: −14.2 LUFS, −2.4 dBFS
  peak, picture and audio 256.47 s, claims gate 23/23. freezedetect still flags 209.2–211.5 s (c19), but frames every
  0.5 s show both range paths drawing forward: small-area motion under the detector's threshold, judged a pass.
- Modal spend for the whole cut: about US$4.30 (full run 3.55, c18 0.19 + 0.19, c17/c19 0.37), inside the approved US$3–5.

## Next
Gemini cut-audit on r03 (handoff pushed 6 DEC ~10:30 PM IST, PR #72); then the owner approves the cut; then the 4K.
