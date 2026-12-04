# grid-7pm · our own review (PLAYBOOK §13.1)

## r01 (4 DEC, `renders/grid7pm_r01_720p.mp4`, run 47301987131)
Measured on the whole cut:
- Length: picture 35,508 frames at 60 fps = 591.8 s; audio 591.8 s. OK.
- Loudness: −14.2 LUFS integrated, LRA 2.9 LU; master true peak −2.5 dBTP. OK.
- Music: 23.3 dB under the voice in speech (target about 24, the chip r03 mix); 21.1 dB in pauses.
- Flash frames: none.
- Seams at every 30 s shard: frame-difference flat (no jump). OK.
- Freezes (`freezedetect n=0.002 d=1.5` at 480p): 10, all on drawn scenes or a dark backdrop. **Fixed in r02:**

| time | shot | fix |
|---|---|---|
| 0:27.9 (3.9 s), 0:31.9 | S12–S13 two bulbs | linear 10% push over the whole shot |
| 2:34.2 | S62 load line | Plate: linear move, at least a 7% push and a 40 px drift |
| 5:11.8 | S108 witness map | linear 10% push |
| 6:25.1, 6:35.8 | S133–S136 two lakes | Plate fix |
| 7:19.8 | S149 storage bar | Plate fix |
| 8:00.0 | S161 glass and bucket | Plate fix |
| 8:20.4 | S170 two clocks over the racks | linear push and drift, backdrop brighter |
| 8:50.8 | S178 band graph | Plate fix |

Already fixed before r01 (still passes, 4 DEC):
- Two foreign stock skylines removed from the NTPC and THDC films.
- Burned-in captions and logos cropped out.
- Shots whose clip ran out (a frozen last frame) fixed with forward-then-back loops or split shots.
- A run of document pages in chapter 3 broken up with plant footage.
- Labels moved so they no longer cover each other or run off screen.

Hero shots in the cut: H1 header (S69), H1 weld (S81), H2 runner (S146, S184). Clean, labelled ILLUSTRATION.

## r02 and r03 (4 DEC)

- **r02** (run 47306479277): the r01 fixes in; freeze scan at 480p clean, no flashes, seams smooth. AAC true peak
  measured +3.7 dBTP (voice clipping in the master limiter): sound blocked.
- **r03** (run 47311395992): r02's picture re-joined with the new mix (voice polish in the mixer, bed 24 dB under the
  voice in speech). −14.1 LUFS, −2.4 dBTP, picture and sound both 591.8 s (35,508 frames).
  Drive: `English/grid-7pm/renders/grid7pm_r03_720p.mp4`.

Next: Gemini `cut-audit` on r03 → independent viewer review → the owner.

## r04 (4 DEC, run 47316640278 shards, joined in 47318861461)
- Gemini r03 fixes in (`review/gemini_cut-audit_check.md`). −14.1 LUFS, −2.4 dBTP, 591.8 s both streams,
  freezedetect at 480p: 0. Frames at all ten fix points read correctly.
- Found: the 23 GW counter rolls up through "MORE THAN 22" for under a second → now appears at 23 (next render).
- Next: Gemini round 2 (fix check + the five-viewer review) → `review_ack_r04.md` → the owner.
