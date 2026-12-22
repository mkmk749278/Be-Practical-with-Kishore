# Check of Gemini's audio audit · grid-7pm · 2 DEC 2026, 11:15 AM IST

Gemini's reply: `review/gemini_audio-audit.md` (front matter says APPROVED, the body ends `verdict: APPROVED-RAW`).

| Point | Our check | Result |
|---|---|---|
| Zero wrong, skipped, repeated or added words (198 sentences) | Our pace check on all 198 aligned sentences: no squeezed or stretched line; the 10 short lines Gemini timed match our aligner (e.g. "Same day." 8.9–9.6 s, "Gone." ~8:46) | CONFIRMED (as far as a non-ASR check can) |
| Numbers, acronyms (N-T-P-C, A-I) and place names clean | Not checkable by meter; the owner heard and approved the take | PARTLY (accepted on Gemini's ear plus the owner's approval) |
| Raw take is studio-clean (-80 dB floor, no clicks) | astats noise floor -83.8 dB raw; LRA 3.5 LU; no pause over 2.5 s | CONFIRMED |
| Enhancement dulls "three-fourths" at 1:57 | Our 100 ms energy diff: the only two windows over 8 dB off the median are 116.4–116.6 s, -7 dB in the enhanced file | CONFIRMED |
| Enhanced take judged | **Gemini could not open the 78 MB WAV** (Drive connector cap 10 MB); its APPROVED-RAW rests on the raw take and our dip measurement, not on listening to the enhanced file | NOTED |

## What enhancement gives on this take
Top end (above 6 kHz) +2.5 dB, loudness +0.9 LU, nothing else measurable; the source is an ElevenLabs file with no
room or noise to repair. The same brightness can be had with a 1–2 dB high shelf in the mix, with no fricative loss.

## Gemini's second pass (11:15 AM IST, sent by the owner as a PDF; `gemini_audio-audit_v2.md`)
Gemini downloaded the 78 MB WAV this time and A/B listened at 0:00–0:25, 1:52–2:02, 7:05–7:22 and 8:00–8:50.
Its meter matches ours at 1:56.4 (raw -22.2 dB, enhanced -29.4 dB), but by ear "roughly three-fourths of India's
load" plays clean in the enhanced take: no swallowed syllable, no pumping. Other differences are within ±6 dB of
natural levelling; the enhanced take sounds "crisper, tighter, more broadcast-present". Verdict: APPROVED-ENHANCED.
Its meter figures (LUFS, LRA, true peak) match ours: CONFIRMED.

## Decision (Claude, 2 DEC 11:25 AM IST)
**The film uses `vo/enhanced/grid7pm_take01_enh.wav`.** The owner's standing rule is to enhance with Resemble, the
dip is measurable but not audible to a listener, and Gemini's ear prefers the enhanced take. The owner approved the
take itself. No splice, no re-take. Loudness is set in the mix (our r03 mix rule), not by Gemini's -14 LUFS line.
