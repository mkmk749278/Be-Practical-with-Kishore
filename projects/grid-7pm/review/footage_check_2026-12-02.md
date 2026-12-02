# Footage check · grid-7pm · 2 DEC 2026, 9:45 AM IST

Drive `Creator/English/grid-7pm/footage/` checked frame by frame (frames at 0.5, 2.5, 4.5 s of every clip).

## Run 1 (1 DEC, 11:21–11:33 PM IST): Gemini's 28 five-second spans
27 of 28 arrived; #24 (`tF-Lse6_iJg`, Mumbai skyline) failed. **Gemini's timestamps were mostly guessed:**
only about 5 clips show what the scout table says.

| Clip | Verdict | What is really there |
|---|---|---|
| 01 n2524 | PARTLY | Ministry logo to ~1.5 s, then the NLDC SCADA wall (usable) |
| 02 n2524 | NO | meeting room, then a title card |
| 03 n2524 | NO | 1 s of an operator, then a crowd of students |
| 04 G6c4 | NO | hexagon ceiling, empty hall |
| 05 IZrg | WEAK | real control room, but vertical with an Instagram watermark |
| 06 HtrV | NO | vertical, dark doorway and fog |
| 07 N9Oq | PARTLY | NTPC plant in daylight (not dusk); lower-third at ~4 s |
| 08 N9Oq | NO | coal yard and conveyor with burned-in "~35 MMT coal" text |
| 09 N9Oq | NO | wind turbine, then an NTPC graphic |
| 10 jyDm | NO | George Fernandes graphic, "1985" |
| 11 jyDm | NO | NTPC logo sting, plant steel at the end |
| 12 VyTY | PARTLY | Bhadla panels at sunset with a burned-in caption and TH logo, then a camel |
| 13 VyTY | NO | a political leader at a podium (never use), wind turbine |
| 14 YLOM | NO | conference room |
| 15–19 Ways | NO | THDC directors talking to camera (none of the dam, cavern or engineers described) |
| 20 EEV8 | YES | Pinnapuram reservoir and canal aerial |
| 21 EEV8 | PARTLY | hill aerial, creator watermark |
| 22 uUFe | YES from ~1.5 s | Pinnapuram embankment ("EMBANKMENT" label before that; small logo) |
| 23 CoFq | WEAK | vertical tower block, no dusk lights |
| 25 Hqz_ | NO | vertical 480p, burned-in text |
| 26 cq07 | NO | child actor in an ad collage |
| 27 Xutv | WEAK | vertical, text overlays |
| 28 576Q | NO | expo booth, presenter to camera |

## Run 2 (2 DEC, ~8:50 AM IST): five full corporate films to scrub ourselves
Only `03_jyDma0ERFFc.mp4` (NTPC Kanti, 547 s, 136 MB) reached Drive. The GRID-INDIA film was skipped by yt-dlp
(the 5 s `01_n2524BixrHc.mp4` from run 1 had the same name), and NTPC 2024, NTPC 2023 and THDC 2025 never
finished uploading. Fix: one re-run line (delete the local 01 clip, re-run the five URLs; existing files are skipped).

## Lesson (for §11 / §13.3)
Gemini's media-scout spans are leads, not cuts: a scout must give full official films (or links) and we pick the
spans by scrubbing them ourselves. Never send the owner a span list we have not seen.
