# 11 DEC 2026 · where viewers leave our long films (retention audit)

Source: YouTube Analytics `audienceWatchRatio` and `relativeRetentionPerformance` by `elapsedVideoTimeRatio`, all 17
public long films, pulled 11 DEC with the rebuilt `scripts/yt_audience.py` (data in `summary.csv`, `retention.csv`).
`relative` compares each moment with YouTube videos of similar length: 0.5 is the middle, under 0.5 is worse than most.

## 1. The first minute is where we lose: relative retention 0.24–0.45 on every film
| | 0:30 kept | 1:00 kept | relative, 0–1 min | relative, 1 min → 75% | relative, last 10% |
|---|---|---|---|---|---|
| Median of 16 films (BrahMos left out: 4 min, 155 views) | 0.69 | 0.50 | 0.35 | about 0.40 | 0.22 |

- **The middle holds** (relative 0.35–0.55, often rising past halfway). The story is not what loses people.
- **The opening loses them, and always in the same two places:**
  - **0:18–0:28: the steepest drop on 12 of 17 films, one of the three steepest on 15** (LCH −19 points at 0:21, rare earths −14 at 0:20, grid −14 at
    0:23, chip fab −13 at 0:24). What the voice says there: LCH "Its makers tell you no attack helicopter had ever
    landed up here before. You'll remember Kargil, sixteen years earlier."; grid "Take the 21 May."; PHWR "And
    Canada's export rules kept its companies from helping." **At about 0:20 every film steps back: to context, a
    date or a history lesson.** On LCH the title's promise is already paid at 0:16 ("It touches the snow, and it
    stays"), so the viewer has the answer and is handed a history lesson.
  - **0:44–0:49: a second drop** (Tejas −17 at 0:46, API −11 at 0:48, catapult −9 at 0:46, AIP −7 at 0:49): the cold
    open ends and the film resets to a place or date card ("5,140 metres. Drass, 28 May 1999", "Let me take you to
    Rawatbhata", "Picture yourself in India's grid control room").
- **The landing loses half of who is left:** kept at 90% is about 0.23; at the end about 0.12 (0.07 on catapult,
  Arjun, PHWR). The subscribe line is heard by about one starter in eight.
- **Average view sits at 2:30–4:15 whatever the length** (8:38 to 13:07). The one 4-minute film (BrahMos) kept 63% at
  a quarter and 51% at half, but on 155 views: a lead only.

## 2. What we change (proposals; owner to decide which become rules)
1. **No step back before 1:00.** From 0:15 to 1:00 the film stays in the present moment and raises the stakes; the
   history comes after the first minute, as the answer to a question the viewer is already asking. Pay the title's
   promise late (the payoff), never in the first 20 s; the first 20 s confirm the promise, they don't answer it.
2. **The paradox lands at 0:18–0:22, exactly on the cliff**, not "by 0:25": the strongest line of the opening sits
   where viewers decide.
3. **No reset at 0:45.** The cold open flows into chapter 1 without a place or date card; the move to a new place
   is carried by a sound or a match cut, and the new place arrives mid-sentence.
4. **A shorter landing.** From the payoff to the sign-off at most 35 s; the subscribe line comes straight after the
   saying, before the yardstick and the question, so more people hear it.
5. **A length test:** one film at 7–8 min (a weekly film, not a 4-min one) to see whether average view holds at
   about 3:30; judged on average view and subscribers per 1,000 at 7 days.
6. **Measure it every film:** `scripts/yt_audience.py` at 7 d; the 0:00–1:00 relative number goes in each film's
   `handoff.md`. Target: relative over 0.45 in the first minute.

## 3. The film on the bench now (india-electronics-71-parts)
At 0:21.1–0:34.4 its narration (lines 9–12) is a list of brands ("The brands you know all build here now. Apple…
Samsung… Xiaomi…"): the same step back, on the same cliff. Cutting those four whole sentences in the edit (no
splicing, the take stays as recorded) brings the paradox ("And yet the government's own electronics secretary says
only about twenty two percent…") to 0:21. The brands still show in the picture under the paradox line. The
narration is approved, so this needs the owner's word.
