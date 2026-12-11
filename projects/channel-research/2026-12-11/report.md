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

## 4. Where the 50K audience went (owner, 11 DEC: "why is YouTube not recommending us now?")
**It was never a following: it was strangers YouTube tested our films on.** Of 246,548 views to date, 2,519 (1%) came
from subscribers. Views by week, Browse features (home feed) against everything else (`yt_audience`-style pull,
traffic source by day; the last week has about 2 days of lag):

| Week from | Browse | Suggested | Search | Shorts | Ads | Total | Films out that week |
|---|---|---|---|---|---|---|---|
| 26 OCT | 76,151 | 5,375 | 444 | 18 | 0 | 83,895 | Tejas (Wed 10:30 AM), API (Sat 11:30 AM) |
| 2 NOV | 35,606 | 2,739 | 356 | 9 | 0 | 39,796 | AI (eve), Tata (eve) |
| 9 NOV | 11,881 | 931 | 327 | 0 | 0 | 13,465 | AIP (11 AM), Matsya (eve) |
| 16 NOV | 28,364 | 1,926 | 425 | 802 | 0 | 32,123 | Catapult (4:30 PM), Arjun (Sun 10:30 AM) |
| 23 NOV | 20,818 | 1,630 | 292 | 60 | 0 | 23,265 | PHWR (eve) |
| 30 NOV | 7,770 | 306 | 616 | 8,802 | 20,671 | 38,701 | Chip fab (4:44 PM), grid (eve), LCH (eve), 9 Shorts, paid ads |
| 7 DEC | 2,218 | 34 | 60 | 46 | 0 | 2,422 | BrahMos (4:30 PM) |

What made a wave and what didn't (titles scored with `scripts/fit_check.py --history`):
1. **Every film over 15K has the same title shape: a famous national thing, and the part or ability it lacks**
   ("30 Tejas Jets Are Ready. Why Can't They Fly?", "₹20,000 Cr Aircraft Carrier Has No Catapult", "Arjun Tanks
   Have No Engine", "7M Tons of Rare Earths. Why Can't We Make Magnets?", "Medicines Rely on China"). No film without
   that gap passed 10K. Since Arjun only the chip fab had it, and it was our third chip film, out at 4:44 PM.
2. **We left the shape:** PHWR told history ("When Canada Abandoned…"), grid was abstract, LCH answered its own gap in
   the title ("Couldn't Climb. This Can." is a closed story; nothing left to click for), BrahMos was an explainer.
   The alternate rule (§1.4, a win after a bottleneck) asks win films to keep the tension; LCH's title paid it off.
3. **We left the slot:** four of the five films since Arjun went out at 4:30 PM or later; the morning films had
   6–8 hours of tests behind them when the evening crowd came (§3 of the 10 DEC audit).
4. **We crowded ourselves:** four long films, nine Shorts and an ad campaign in eight days (30 NOV–8 DEC). Each film
   got a small test and was replaced before it could grow; the Shorts and ads brought 29,000 views from people who
   watch Shorts, not 10-minute films. Whether that muddied who YouTube thinks our viewer is can't be measured; the
   timing fits.
5. **Not the cause:** retention. The hits kept no better in their first minute (Tejas 0.31, rare earths 0.27) than the
   stalls; the package and the slot made the waves, the opening (§1 above) decides how far they go.

**What comes back:** a gap title on a famous national thing, out at 11:00 AM, alone (no Short or ad near it), with the
last film peaked. The electronics film fits that shape ("Your Phone Is Made in India. Its Motherboard Isn't.":
household, gap, dependency family; it misses a number and is 51 characters, the owner's choice).
