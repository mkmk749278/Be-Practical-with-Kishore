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
