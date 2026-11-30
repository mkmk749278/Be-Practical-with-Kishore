# Check of Gemini's music and sound reply (30 NOV 2026, `review/gemini_second-opinion.md`)

Gemini's answer is a list of leads (§13.3); each point checked here.

| Lead | Verdict | What we did |
|---|---|---|
| Music map: The Mechanism (open, ch.3), The Cascade (ch.1, bridge), The Boardroom (ch.2, ch.4, sign-off), A Way Forward from 0:15 (ch.5), Stay Practical (landing) | CONFIRMED (against the locked audio and the catalog) | `sound/score.json`. Its timings line up with ours: The Boardroom's solo cello at track 0:20 lands about 2:03, beside "turned red" (2:04). |
| The one silence, about 1 s before the plasma | CONFIRMED | Music out from 1.0 s before the word "second" (the main pulse), back on it. |
| Clashes: fx05_verdict (trap beat), pr04_hopeful 0:00–0:14 (choir-like pad), fx04_cascade after 0:54 (drums), pr05/pr06/pr10 swells | CONFIRMED as leads | None of these is used; A Way Forward starts at 0:15; The Cascade slots are 55 s and 37 s. |
| Levels "−25 to −27 dB under the voice" | NOT CONFIRMED | That is the old rule; PLAYBOOK §12 (27 NOV) puts the bed about 11 dB under the voice. Measured: 12.4 dB under. |
| 20 Freesound leads, "CC0" | CONFIRMED for every one we use | Each page opened by us: `creativecommons.org/publicdomain/zero/1.0/` on all 20. Previews pulled (HQ), each hit trimmed to its measured onset. `flameclic` not needed (the gas ignition is used). |
| Sound placements | PARTLY | Placed on the picture's own frames, not on Gemini's clock times: the laser's two pulses on "first" and "second" (where H2's pulses fall), the brush strokes on each stroke's word. |
| Keep the saying (5:53–5:58) and "Count wafers, not crores." dry | CONFIRMED | No cue there; the landing music fades by the end of S177; the bridge starts 0.5 s after it. |
| Optional rocket rumble under "Vikram" | NOT USED (r01) | The photo is a still; A Way Forward carries it. Reconsider at the cut audit. |
| Tick high-passed at 400 Hz, brush left, tick right | PARTLY | The tick is ours and already low-passed at 1.6 kHz with its body at 420 Hz; panning left for r01 as is. |
| It could not hear 29 library tracks or the enhanced master (over its 10 MB limit) | NOTED | `chip_mix_r01.mp3` (96 kbps, 7.4 MB) is in Drive `sound/` for the cut audit. To have the other 29 tracks heard, share 128 kbps proxies. |

**Measured (r01 mix, `scripts/score_mix.py`):** master −14.0 LUFS, true peak −2.5 dBTP; music 12.4 dB under the voice
(median, 100 ms windows); every SFX at least 4 dB under the voice's local level (the 2:08 siren fitted to −30 dB); the
only near-silence is the planned one before the plasma (0.2 s at 5:15) and the last half second of the end screen.
