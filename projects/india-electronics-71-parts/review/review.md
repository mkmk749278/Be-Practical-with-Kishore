# Review · r02 720p (run 48788477315, reviewed 11 DEC ~7:40 PM IST)

Measured: 9:54.77 picture = audio (35,686 frames, the 20 s watch-next bridge included); −14.2 LUFS, LRA 3.1 (mix
−2.5 dBTP); no flash frames (dark or bright); eleven one-frame brightness jumps, all cuts inside the companies' own
footage. Freezes (480p, n=0.002, d=1.5): two. Frames read every 3 s against the heard line.

| Issue | Time · shot | Fix |
|---|---|---|
| Frozen 1.6 s: the drawer grid holds between its two lightings | 3:08 · drawers | push over the whole shot (re-render: the push still stopped at frame 500 of 781; fixed in code for r03) |
| Frozen 2.5 s: the sign-off card | 9:29–9:33 · sign-off | the name and logo grow 0.97 → 1.05 |
| Void, 7 s: two tags on a bare mat until "motherboard" | 0:48–0:55 · both true | the phone lies between the two numbers, dims on "value", gives way to its board |
| The Xiaomi line covers the Noida pin | 0:34 · brands map | moved over the Arabian Sea |
| The board races across and leaves the frame mid-line | 2:19 · oven | slides 800 → 1120 under the heat band, always in frame |
| A thin line on an empty mat | 3:49 · one sheet | close on the sheet's edge (≈2.9×): the one copper layer reads |
| A burned-in company caption ("FINAL : 2.1 SECOND") | 7:42 · te_cam | a clean Titan robot-cell span, 26.1–28.4 s, at 0.86× (`prep_clips.py` gained `S<speed>`) |

Seen and kept: the 2.5D heroes (laid_out, board close-up, stack, scan, capacitor short) read photoreal and move on
their words; the graded older heroes sit in the same dark world; the factory grade keeps faces readable; the bridge
title and TV are clear at 480p. Small and kept: the first coin alone for 3 s before the 40× stack rises (it is the
point: one coin); the ceramic grid alone 5 s before the "0" lands on its word.

---

# Review · r01 720p (rendered 10 DEC, reviewed 11 DEC IST)

Measured: −14.1 LUFS, −2.3 dBTP, LRA 2.9; 9:34.8 picture = audio; no flash frames, no dark frames; no freeze mid-film;
judder (repeated frames in motion, `--fast` clip prep) at 5:31–5:35, 6:27, 7:23–7:25; dead silence 9:32.7 to the end
and a 3.9 s frozen last frame. Frames read every 2 s against the heard line (contact sheets in the session scratchpad).

**Verdict: not shown to the owner as polished. The core visuals are flat 2D and read as slides** (owner and Gemini
cut-audit agree, 11 DEC). r02 rebuilds them in Blender Cycles and fixes every item below.

## Blockers (WRONG)
| Time | Issue | Fix |
|---|---|---|
| whole film | phone, case, board, layer stack, capacitor are flat SVG on teal: generic, no depth | Blender Cycles heroes on the ESD mat: phone explode, board macro, 10-layer cutaway + laser via, MLCC cutaway; tray holds rendered parts |
| 0:32 | Xiaomi strap covers the Bengaluru pin label | move strap clear of the pins |
| 1:19–1:23 | units counter reads 32+ while the voice says "two" | hold at 2 through S26, climb on S27 |
| 2:38–2:42 | sy_glove span starts on the Syrma executive (163–166.5 s); pill over him reads as Kishore | sy_glove 166.6–168.5; pill over clean factory footage |
| 3:13 | empty mat at the start of S64 | Flow scene on from its first frame |
| 3:35, 3:43–3:47 | desktop PC board (31×31 BGA, DIMM) under "strip the parts off"; blue power board for "this one" | our Blender phone board |
| 3:57 | "It's a stack": stack not on screen yet | stack lands on "stack" |
| 5:37–5:41 | AT&S PCB footage under "first plant for small capacitors" | made shot: film, power, tantalum capacitors arrive; the ceramic slot stays empty (sets up S113) |
| 6:49 | "crack right through": no crack | crack in the MLCC hero |
| 7:43 | Titan clip has its own burned-in "FINAL : 2.1 SECONDS" | new clean span |
| 9:15–9:30 | end tray slots empty | parts held in every slot |
| 9:30–9:34 | 3.9 s frozen frame in silence | slow move to the end, music tail |

## Weak
- 2:17–2:19 "rides through an oven": no oven (find one, or our board passing under a warm glow).
- Repeats: pick and place 7:17 (=2:11), Syrma floor 7:23–7:29 (=2:17), workers 8:37 (=2:25, 3:29).
- Text-on-empty-mat moments: 0:49–0:55, 5:03, 7:31–7:37 (quote card 6 s), 4:05 rotis as a word, not a picture.
- 8:07–8:21 tray recap: 14 s of one tray with only labels changing: the phone reassembles in 3D instead.
- Judder above: full clip prep (no `--fast`) for r02.
