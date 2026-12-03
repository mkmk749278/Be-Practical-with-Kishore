# Narration and picture · three-questions (v3, 3 DEC; for the owner's approval)

**Owner's structure for v3 (3 DEC):** (1) India's ability, and why it's still behind others; (2) what this channel
does; (3) "you won't see this kind of content often, so don't miss it: subscribe." Kept from v2's brief: make the
viewer think, feel for the country, honest urgency.

9:16, 1080×1920, 60 fps, about 65 s. Title: **"India Can Build This. So Why Are We Behind?"** (43 characters).
Cover: INS Vikrant from the air, warm light, one word **BEHIND?**
Footage only from the films' vetted spans (their `media_manifest.csv`); no AI images; credits in the description.

| # | Voice | Picture (each on its word) | Facts |
|---|---|---|---|
| 1 | India built its own aircraft carrier. | Vikrant from the air (Indian Navy) | S11 |
| 2 | Our engineers changed every tube in a nuclear reactor's core, with tools they built themselves. Second in the world. | calandria face, tube ends light in a wave; Indian engineers' hands; "2nd IN THE WORLD" | S07 |
| 3 | So why are we still behind? Think about it. | push in on the ski-jump; music drops | — |
| 4 | China has launched a radar plane off its carrier with a catapult. Our twenty thousand crore carrier can't. | the Fujian launch (≤ 3 s, credited); cut to Vikrant's ski-jump, radar-plane silhouette stops at the edge (ILLUSTRATION); "₹20,000 Cr" | S12, S01, S02 |
| 5 | T-S-M-C prints the chip inside the newest phone in your hand at three nanometres. Our ninety one thousand crore factory will stop at twenty eight. | a phone in a hand, its board, the processor ringed; the Dholera site drone; "3 nm vs 28 nm" | S05, S03, S04, S08 |
| 6 | Is it talent? Rarely. It's one hard machine, again and again. | the three machines side by side, one each in a hard light | — |
| 7 | That's what this channel does. Every film, I pick one machine holding India back. | quick cuts from our films: carrier, tank, reactor, fab | — |
| 8 | I open it up and show you the physics, the rupees, and the Indian engineers fixing it. | a cut-away opening; an engineer at work on each word | — |
| 9 | You might ask me, Kishore, can't I get this on the news? See, the news gives you the number. It rarely opens the machine. You won't find this every day. | a TV with a number on it; the number cracks open into the machine | — |
| 10 | So don't miss the next one, the machine that keeps your lights on at seven P-M. Hit subscribe now. | a home's lights at dusk; "7 PM"; SUBSCRIBE pill | grid-7pm |
| 11 | This is Be Practical with Kishore. Stay practical. | logo sting | — |

**Checks:** `spoken_english_check.py` passed (176 words, 2 check-ins, 13% questions, nothing over 25 words). Every
factual line is a `claims.csv` row with its verbatim quote. A "first near the Moon's south pole" line was wanted for
the ability opening, but no primary page could be read from here (PIB refused, ISRO's page is pre-launch), so the
opening uses the carrier and the reactor instead.
**Related Video:** the carrier film (`7n1ECxfW-2o`), since v3 opens on Vikrant.
