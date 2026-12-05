# Review · lch-prachand r01 720p (6 DEC 2026, ~1:15 AM IST, Claude)

Cut: Drive `renders/lch_r01_720p.mp4`, 538.57 s, 1280×720 at 60 fps, 32,314 frames; the audio runs the same length.
Sheets: one frame every 2 s (`assets/qa_r01/`, 30 sheets), read in full.

## Measured
| Check | Result |
|---|---|
| Loudness | **−14.3 LUFS**, LRA 3.5 LU, peak −2.3 dBFS: OK |
| Picture vs audio length | 538.57 s both: OK |
| Freezes (`freezedetect` n=0.002, d=1.5 s, 480p) | **8 holds of 1.6–3.7 s** on made shots: Drass map 0:53, the trail's start 1:22, M3 2:57–3:08, the 24 3:35, Himalaya map 3:57 → fixed (`Drift`) |
| News excerpts ≤ 5 s of source | all uses capped at 4.8 s (`capRate`): OK |
| Clips running past their source | **26 shots** (short DD spans stretched); the factory clip d121 runs into a white transition (5:17, 7:25) → fixed: a safe hold, or the next clip from the same scene (`then`); d121 trimmed to 0.8 s |

## Issues → fixes
| Time | Shot | Issue | Fix |
|---|---|---|---|
| 4:49–4:56 | two pilots | **"Unni Pillai" sat over a pilot's face** (the clip ran on past the hands). His face is never shown | names now over the LCH in the Himalaya (d147b), tagged as file |
| 5:17, 7:25 | d121 | white blowout under "NOT YET" and "65% INDIAN" | clip trimmed before its transition; chained to d122 / d73 |
| 8:01, 8:33 | d200 | orange band across the top | recropped `1360:765:280:100`, re-uploaded |
| 2:39 | M1 | "AIR THROWN DOWN = LIFT" under the 6-in-10 gauge | the label fades out before the gauge arrives |
| 3:05 | M3 | FUEL / GUN / ROCKETS on top of "NO MORE CLIMB" | "NO MORE CLIMB" below the crossing, the loads higher; the "POWER" axis word removed (under the honesty tag) |
| 3:35 | the 24 | an empty apron for 3 s before the first gunship lands | they land from "America" |
| 7:29 | Tumakuru | our title over DD's HAL logo | title moved to the top |
| 8:13 | the saying | "fight begins." orphaned on its own line | broken as spoken, at "before" |
| 3:09, 5:21 | Leh still | credit reads only "PHOTO: WIKIMEDIA COMMONS": **CC BY-SA needs the author** | **open**: the file is `File:From the top of Spituk.jpg` (CC BY-SA 4.0); read its author when Commons answers and restore the manifest row. Blocker for the 4K, not for review cuts |
| — | facts | claim P19 spelled "Chaudhary"; the IAF and the screen spell **Chaudhari** | `claims.csv` corrected |

## Checked and fine
Tags and credits on every shot (the sheets' timecode box hides the top-left tag; full frames show it whole). The Kargil
set piece: no fireball, the rotor cuts to wind. Names on the memorial over dark glass. Rajnath's and Pillai's words
attributed on screen ("HIS WORDS, REPORTED", "PILLAI'S FIGURES · HIS TO DEFEND"). Dates and the 11-year gap tagged OUR
CALCULATION. The ending: the question, then the sign-off; no mid-film subscribe slate.

## Creative notes (for r02 and the cut audit)
- The drawn Albania scene earns its place: twenty-four outlines parked in rows, rotors turning on "trained", winding
  down on "never". Keep it even when the Task Force Hawk photo comes.
- Marina Beach is drawn until a daytime photo arrives; it reads as morning now (r01 check frames).
- Weak spot: 4:45 repeats the weapon-control panel from 0:45. Acceptable as a rhyme (the same cockpit, sixteen years on).

Next: r02 720p with these fixes → our spot check → the Gemini `cut-audit`.
