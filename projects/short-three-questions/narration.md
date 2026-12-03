# Narration and picture · three-questions (v1, 3 DEC; for the owner's approval)

9:16, 1080×1920, 60 fps, about 55 s. Title: **"₹20,000 Cr. ₹91,000 Cr. 306 Tubes. Why?"** (39 characters).
Cover: Vikrant's ski-jump at dawn with a jet on deck, the word **WHY?** (one word, top third).
Footage only from the three films' vetted spans (their `media_manifest.csv`); no AI images; credits in the description.

| # | Voice | Picture (each on its word) | Facts |
|---|---|---|---|
| 1 | India built a twenty thousand crore aircraft carrier. | Vikrant from the air (Indian Navy, LAND); "₹20,000 Cr" grows on "twenty thousand crore" | S02 |
| 2 | So why can't a heavy radar plane take off from it? | push into the ski-jump; a radar-plane silhouette rolls to the ramp edge and stops (ILLUSTRATION) | S01 |
| 3 | India's putting ninety one thousand crore into a chip factory. | Dholera site drone (DHO_aerial); "₹91,000 Cr" on the number | S03 |
| 4 | So why won't it make the chip that thinks inside your phone? | a hand turns a phone over; its board, the processor ringed; "28 nm vs 3 nm" | S04, S05, S08 |
| 5 | In nineteen seventy four, Canada walked out of our nuclear reactor in Rajasthan. | RAPS, Rawatbhata (film archive); "1974" | S06 |
| 6 | So who later changed all three hundred and six tubes in its core? Think about it. | the calandria face; 306 tube ends light up in a wave | S07 |
| 7 | Indian engineers. With remote tools they built themselves. Second in the world to do it. | Indian engineers at work (phwr spans); hold on faces | S07 |
| 8 | You might ask me, Kishore, why do you only hear the number? See, the number is the easy part. | the three numbers stack, then crack open | — |
| 9 | I open the machine behind it, and the people fixing it. | the ski-jump, the wafer, the core in three fast cuts, each with a person | — |
| 10 | Next, the machine behind the lights in your home at seven P-M. | a home's lights coming on at dusk; "7 PM" | (grid-7pm) |
| 11 | Subscribe, so it finds you. This is Be Practical with Kishore. Stay practical. | logo sting; silent SUBSCRIBE pill | — |

**Checks:** `spoken_english_check.py` passed (141 words, 2 check-ins, nothing over 25 words). Every factual line is a
row in `claims.csv`, copied with its verbatim quote from the three films' checked files.
**One risk:** line 10 names the grid film as "next". If the ad still runs after that film is out, it's still true,
because the grid film is then on the channel; it never names a day.
