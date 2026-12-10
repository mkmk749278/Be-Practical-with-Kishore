# Footage review 01: Gemini media-scout pull (10 DEC 2026, contact sheets in `assets/yt/sheets/`)

All are standard-YouTube corporate or news films: short excerpts only (≤ 5 s each, credited, no logo or ticker in the
span), used because nothing licensed shows these real Indian plants (CLAUDE.md, Facts and honesty).

| # | Video | Verdict | Usable spans (hints; exact frames picked at the build) |
|---|---|---|---|
| 01 | DD News, mobile hub (9BdZf74a3ok) | **REJECT** | vertical 608×1080 |
| 02 | DD News Night (ETOf_x-vqA0) | **REJECT** | anchor, tickers, LIC logo and ads over every frame; no clean factory span |
| 03 | Syrma SGS corporate 2026 (4x9-fB3GWuk) | **USE** (Indian EMS, layer 2) | 0:18–0:30 wide SMT floors with Indian workers (check the "ESDM PARTNER" text fade), 0:42–0:48 line, 1:18 placement head, 2:48 machine macro (red light), 4:18–4:24 line and feeder macro; 3:54–4:00 aerial of the plant |
| 04 | Syrma Chennai SEZ (Nw0KOd7-4Aw, 720p) | LIMITED | lower-third captions burned in on nearly every shot; 0:27 and 1:03 only if a clean second exists |
| 05 | AT&S India, 25 years (Xp02NP3qypQ) | **USE** (layer 3, Nanjangud) | 0:09 staff walking in, 0:18 drilling/inspection machine, 0:27 AT&S sign, 0:36 machine, 0:54–1:03 Indian engineers at control panels, 2:06–2:15 operators, 3:00–3:09 board panels on rollers, 3:27 production hall, 3:36 AWP line operator, 3:54 women workers, 4:48 aerial of the Nanjangud site. Avoid the name lower-thirds and the white graphic cards |
| 06 | AT&S Segment Movie Industrial (WQ2551Bjmyo) | **REJECT** | stock and graphics; no drilling or plating as Gemini claimed |
| 07 | Murata, MLCC process image (YU3-NTSQW-k) | **USE as ILLUSTRATION (Murata)** | company animation, not footage: 1:12–1:18 ceramic sheet, 1:18–1:24 electrode printing grid, 1:27–1:36 stacking and cutting, 1:42–1:54 grains (sintering), 2:00–2:03 cut-away of the layers. Credit "Animation: Murata" |
| 08 | KEMET ceramic capacitor (gFEYuaY35Vo) | **REJECT** | 490×360, too soft for 1080p/4K |
| 09 | TEAL, Engineers Beyond Engineering (-IKILLYjS4A) | **USE** (layer 5, machine makers) | letterboxed 2.39:1 (crop to 16:9 centre): 0:04 engineer at machine, 0:08 robot cell, 0:12 assembly line, 0:16 control, 0:20 engineer in helmet, 1:12 two engineers, 2:12 operator at panel, 2:16 line with robots, 2:24 woman engineer (text "ENGINEERS" from 2:24: avoid). Avoid the white number cards |
| 10 | ANI, ECMS approvals event (tuTlits1MRk) | **REJECT** | the minister speaking for 23 min with an ANI watermark; not needed (no Vaishnaw quote in v7) |

## Gaps still open
- The cold open (a phone opened on a bench) and the close: Pexels 6755161, 7423951, 7609195 (Gemini; queue via the
  phone, Pexels needs no key there).
- A phone assembly line (Noida, Sriperumbudur): nothing clean yet; Syrma covers "pick and place" and "the board rides
  through an oven".
- The capacitor photo (Wikimedia, CC BY 4.0): rate-limited from the cloud; queue via the phone.
- Hindalco aluminium, the ministry, Samsung Noida, Apple Bengaluru: to make in our own animation or find on PIB.

## Pexels (10 DEC, via the phone)
| Clip | Verdict | Use |
|---|---|---|
| 6755161 open_phone (2560×1440, 12 s) | **USE** | the cold open: hands opening a phone on a bench, frame and board visible; also the close (reversed is not allowed: it would fake an action; use its first seconds as "putting back" only if it reads as closing) |
| 7423951 board_macro (1440×2560, vertical) | **REJECT** | vertical; hand soldering a through-hole board, not a phone |
| 7609195 board_glide (3840×2160, 23 s) | **USE for the old radio board only** | a power-supply board (big capacitors, transformer): right for "an old radio board… one sheet of copper", wrong for a phone motherboard |

## Addendum 10 DEC: Pixabay stock (fetched from the cloud for shots with no company footage)

| Pixabay id | Verdict | Use |
|---|---|---|
| 202987 | USE | hands_phone (S3): hands with a phone, warm grade |
| 47214 | USE, labelled ILLUSTRATIVE FOOTAGE | board_rot, board_rot2: a phone board turning (not an Indian board) |
| 13461 | USE, labelled ILLUSTRATIVE FOOTAGE | smd_macro: parts on a board, macro |
| 37690 | USE, labelled ILLUSTRATIVE FOOTAGE | chip_lift: a chip lifted off a board |
| 47218 | USE | old_board: an old board, the "nineteen nineties" beat |
| 13370, 124091, 84086, 154902, 17085, 69994, 47220, 142641 | REJECT | generic, off-subject, or looks rendered |
| 53774 | not used | fetched, no shot needs it |

Every used clip is in `media_manifest.csv` with its licence and on-screen credit; the shot-by-word list is `word_map.md`.
