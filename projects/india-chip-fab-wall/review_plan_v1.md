# Independent plan review v1 · india-chip-fab-wall (29 NOV 2026)

An independent reviewer that saw only the plan text (no repo, no rules, no research) played the five viewers of
`prompts/audience_review_v1.md` and compared the plan with the strongest films (from memory where its searches came
back empty; its "(check)" items are leads, each checked by us before use). The Gemini `narration-review` gate comes
at the narration; this was the plan-stage fallback (§13.2).

**Scores:** title 6.5 → 7.5; thumbnail 6 → 7.5; angle 7 → 8.5; structure 6 → 8; retention 5.5 → 7.
**Verdict:** "the channel's best edge on this topic", ready after fixes 1–4. The open's "not money, it's the colour of
light" contradicts our own ch.4 (SMIC reached 7 nm with 193 nm light by printing each layer several times); an
engineer catches it in the first minute.

## Findings and what we did (→ plan v2)
| # | Finding | Verdict | Action |
|---|---|---|---|
| 1 | "Not money, it's light" is false as a hard wall: 193 nm light with multiple passes reached 7 nm (SMIC; TSMC's first 7 nm) | CONFIRMED (our own C33 says so) | Thesis rewritten: the colour of light decides **how many times each layer must be printed**, and so the cost and the risk; 28 nm is about where one pass of the thick light ends **[to source]**. Open, ch.3, spine, retell, saying all changed |
| 2 | "193 nm prints 38 nm lines" sits beside "28 nm" with no explanation: node names are not physical sizes | CONFIRMED | Ch.3 adds one line + picture: "twenty eight nanometres is a name, not a ruler"; real 28 nm pitches **[to source]** |
| 3 | The machine arrives at 4:15, after an inventory and a history chapter; dips in ch.1–2 | CONFIRMED | Ch.1 cut to 60 s (plant types in one sentence on the map, no SiC/GaN words), ch.2 to 75 s; ch.3 starts at 3:00 |
| 4 | "Its one silicon fab" is wrong: SCL Mohali is a working government silicon fab | CONFIRMED (PIB's "one silicon fab" counts only the twelve new units) | "the only silicon fab among the twelve, India's first commercial 300 mm fab" **[to source: 300 mm, PIB 2312234 says "Dholera 300mm fab"]**; SCL named as a working fab in ch.2 |
| 5 | Vikram processor and Chandrayaan-3's Vikram lander will merge for TV viewers | CONFIRMED | On screen and in VO: "SCL's Vikram processor, in ISRO's launch vehicles" kept apart from "Chandrayaan-3's lander camera chip" by a full sentence |
| 6 | "Eight years" vs 1989 → 1998 subtraction | PARTLY: ThePrint says "eight years after the fire" | VO says "it made chips again only in nineteen ninety eight", no count of years |
| 7 | "About three Dholeras" is wrong: US$28 B vs ₹91,526 crore (about US$10–11 B) is about two and a half | CONFIRMED | "about two and a half Dholeras", OUR CALCULATION at the RBI rate (step 4) |
| 8 | High-NA's US$380 M is not what 2 nm phone chips use today | PLAUSIBLE (check) | High-NA dropped; a standard EUV scanner's price **[to source]**, or no machine price at all |
| 9 | Ch.4 overloaded with currencies and figures | CONFIRMED | Narration says rupees; dollars only on screen; four figures max |
| 10 | "Why not TSMC/Samsung?", "Why not build our own scanner?", "Can Dholera help AI?", "Who will buy?" unanswered | CONFIRMED | 20 s each in ch.4 (first two) and ch.5 (last two), all **[to source]**; AI answer seeds the next film |
| 11 | "The phone's processor needs 13.5 nm": not all phones; mid-range chips used DUV | CONFIRMED | "the newest phones' processors"; the teardown names one real phone and its maker's own spec **[to source]** |
| 12 | "Only one Dutch company makes the light": the source is ASML-owned Cymer (US), the mirrors ZEISS (Germany) | PLAUSIBLE (check) | Say "one Dutch company makes the machine" (C19: "unique to ASML"); no "Dutch light" |
| 13 | Violet for invisible ultraviolet misleads | CONFIRMED | "a colour our eyes cannot see"; the violet labelled ILLUSTRATION |
| 14 | Too many sayings; four awe facts in a row; three F47 pairs at the end | CONFIRMED | One saying, one yardstick line; ch.3 keeps the tin drop and the mirror (747s on screen only); the bridge says only "half voltage, a fifth of a second" |
| 15 | "The tick stops" implies a real fab stops at a flicker; F47 is a minimum, fabs add UPS | CONFIRMED | Bridge reworded: "the tools are only required to ride through…"; a real fab power incident **[to source: C35]** or no claim that one stopped; power seeded once in ch.2 (Dholera's power supply **[to source]**) |
| 16 | The 0:45 loop gives away ch.5's reversal | CONFIRMED | Loop now promises the machine and a hint ("and why the old light is not the end of the story") |
| 17 | Challenger 2 "40× THE SUN" is off-promise and hype-adjacent | CONFIRMED | Dropped; reserve "193 VS 13.5" promoted to challenger 2 |
| 18 | The phone reads faster than a wafer at 168×94 (the wafer reads as a CD) | PLAUSIBLE | Test & Compare kept as main vs the phone (challenger 1); the main wafer gets a gloved hand for scale; checked with `thumb_feed.py` at step 14 |
| 19 | Title ranking: recommended first, alt 2, alt 1 ("phone brain" awkward, deficit frame) | CONFIRMED | Alt 1 replaced with "Why India's ₹91,000 Cr Chip Fab Stops at 28 nm" (41) |
| 20 | Nanometre has no yardstick | CONFIRMED | A hair-width yardstick near 0:30 (C42 **[to source]**) |
| 21 | Ravikumar and Asianometry own parts of this; the machine canon is everywhere | CONFIRMED | The machine canon is held to about 40 s; screen time goes to what nobody showed: the twelve on one map, the tagged teardown, the multiple-stroke picture, SCL on ISRO hardware, the F47 dip |

**What we found that the reviewer missed:** the shared `Paper` component sways (fixed by §9 of the plan); PIB itself
calls Dholera "300mm fab" (PRID 2312234), which sources "first commercial 300 mm fab" once its exact sentence is
quoted at step 4.
