# Gemini cut-audit (r02) — our check

Gemini's verdict: FIXES_REQUIRED (4 visual fixes, then clear for 4K). Checked 6 DEC ~2:20 AM IST against r02 frames
and fresh stills from the fixed code.

| # | Gemini's finding | Our check | Fix |
|---|---|---|---|
| 1 | 1:14–1:19 tag reads MI-17 · FILE over an Mi-35 | **CONFIRMED**: d67a (DD India 377–382 s) is an Mi-35 (tandem cockpits, chin turret). d67b at 1:50 is a real Mi-17, kept | d67a tag → `MI-35 · FILE` (p2_kargil.tsx) |
| 2 | 1:28–1:31 NO FLARES sits on the 5,140 m badge | **CONFIRMED** ("FLARES" cut off at the tape) | label held at x ≥ 470 with a leader line to the 4th aircraft (made.tsx `NOFLARE_MIN_X`); still at 5420 and 5560 clear |
| 3 | Memorial photo (1:40, 8:24) and Drass repeat (8:04) credits lack the author | **CONFIRMED** | all three credits now come from the manifest (`credOf`): Lalitgupta isgec; Bikram.3458 |
| 4 | 7:28–7:33 Tumakuru low contrast | **CONFIRMED** (white serif on bright sky) | `Place` gains a `scrim` (dark radial, 0.68 → transparent) used for Tumakuru |
| – | Checks 5–15 PASS (freezes, sync, maps, mix −14.3 LUFS, opening, freshness, honesty, dignity, pauses, Pillai) | agree; matches our r01/r02 review | – |
| – | Optional: Odisha TV watermark clips (4:10, 6:37–6:48) | PARTLY: credited and ≤ 4.8 s each; no cleaner PIB/DD clip of the same moments in hand | kept |

Also closed: the Leh credit (`File:From the top of Spituk.jpg`): author **Adipalande**, CC BY-SA 4.0, 7 JUL 2015,
read from the Commons file page; manifest rows restored, so 3:09 and 5:21 now credit the author.

Gemini: "no further 720p audit round is needed". We still render r03 at 720p once to confirm the fixes in motion,
then the 4K master (owner's overnight mandate: 4K allowed if both agree).
