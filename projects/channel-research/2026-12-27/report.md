# 27 DEC 2026 · where we lag: our own films and our competitors

**Checked with Gemini, 28 DEC** (`../review/gemini_analytics-audit_check.md`): finding B softened, two proposals changed, one cause added to D.

Sources: YouTube Analytics API and Studio (impressions and click rate, lifetime to 26 DEC), pulled 27 DEC. Per film: `films.csv`, `summary.csv`, `retention.csv`.
Competitors: `competitors.py`, 14 searches, long videos of the last 90 days, public numbers only (their click rate and retention are not public).
20 films is a small sample: these are patterns to test, not proof. "Engaged views" are YouTube's own count of views that went past the first seconds.

## 1. Where we lag, most important first
**A. Viewers don't become subscribers on defence films.** Subscribers per 1,000 engaged views: medicines 11.1, first magnet film 7.9, Kaveri 7.1, Arjun 4.8, catapult 4.1, Tejas 3.5,
submarines 3.3, radar 2.1. The two best were about something that reaches the viewer's home. Small films score high too (Moon 13.0, grid 10.4), on very few views.

**B. We are getting shorter, and it has not helped. (Under 8:00 is firm; "longer wins" is only a lead: bigger subjects also get longer films, and our biggest hit is 8:38.)** Our last four films run 6:07 to 9:47. Average view: Kaveri (7:55) 3:18, radar (6:07) 2:28; the films of 8:30 to 11:30 got
2:27 to 4:06. So shorter films brought no extra minutes, and under 8:00 they carry no mid-roll ads. The Tata film (23:07) held people 8:17, twice any other film.
Among 75 India-technology videos by channels under 100K subscribers: 20 to 40 minutes, median 33,554 views (22 videos, 12 over 20K); 8 to 12 minutes, 4,968 (14 videos, 5 over 20K); 6 to 8 minutes, 743 (13 videos, 1 over 20K).
The 15 that went over 20K views and twice their own subscribers have a middle length of 21 minutes. The search favours popular videos in every group, so read the differences, not the levels.

**C. Some titles need background.** All five films over 15K name a national thing and what it lacks. "India's ₹91,000 Cr Fab", "Not This Part", "This Can" and "Built for 6,000 Metres" need the viewer to know more
or already give the answer. The clearest pair: our Kaveri film, 11.3K views in two weeks; mechanicono's "The Story Behind India's Kaveri Jet Engine" (14:10, 259 subscribers), 75K in two days,
from the same facts. It starts from "India can land on the Moon", explains what a jet engine is, and stands alone. Ours starts in the middle of this month's news. (We can't rule out paid promotion of theirs.)

**D. The first 30 seconds still lose 27 to 31%.** Better than before: kept at 1:00 was about 50% (middle of the first 16 films) and is 56 to 61% on Kaveri, electronics and radar. Against videos of the same length, the first minute scores
0.40 to 0.43, where 0.50 is average (0.24 to 0.35 on most early films). The new opening rules work; we are not at average yet.
Gemini watched the openings: viewers leave when the picture turns into a dark chart, a list of steps or a scanned document (Kaveri 0:16 to 0:44, radar 0:31, medicines 0:36). Its times fit our drops; the cause is its judgement.

**E. The subscribe reason comes when most have left.** Kaveri: 33% left at 90 s before the end, 27% at 40 s, 14% at 15 s. Curious Matter (Vande Bharat film, 228K views from 1,770 subscribers) asks in ten seconds at 6:00 of 12:54.

**Not the first problem: clicks** (a rate on 33K showings is easier to hold than on 234K). Our click rate is 5.3% overall. Kaveri had our best (6.4%) and radar (5.3%) was close to the hits (5.5 to 5.9%). YouTube showed them far less: 41K and 33K times, against 234K for Tejas.

## 2. What changes for the next films
1. A family the viewer lives with, at least every second film: magnets, medicines, phones, trains, power. (A)
2. The title must work for someone who has never heard of us or the news. (C)
3. 10 to 14 minutes as the standard, never under 8:00. Later one 15 to 18 minute film on a subject big enough to carry it, as one test; judged at 7 days on views, average view and subscribers. (B)
4. The subscribe reason at the payoff, not after it. (E)
5. The opening stays as on the last three films; no names, dates or background from 0:15 to 0:35, and no dark chart, step list or scanned page in the first minute. (D)
3 changes the length test of 11 DEC, and 4 moves the ask a little earlier; both rules are Kishore's.

## 3. Film by film
Old films get almost no views now (the last 10 counted days: magnets 170, Arjun 47, medicines 43, the others under 30). New packages may not wake them, so only four are worth one try, one a week, with the old title and thumbnail noted for going back.

| Film | Shown | Clicked | Lesson | Do now |
|---|---|---|---|---|
| Medicines and China | 121,527 | 4.2% | Our best converter, with the weakest package of the hits | **Repackage first.** Title "India Makes the Pills. Why China's Powder?" (Gemini's, shorter than ours); picture: an open capsule in a hand in daylight, "CHINA'S POWDER?" |
| Electronics (phones) | 2,448 | 4.1% | Watched well, hardly shown; "this part" hides the subject | **Repackage second.** "Your Phone Is Made in India. Its Motherboard?" |
| Kavach | 6,408 | 3.2% | Trains are wanted (Vande Bharat film above); our title says "won't" and explains nothing | **Repackage third.** "India Built Kavach. Why Do Trains Still Crash?"; respectful picture, no wreck |
| Moon, no jet engine | 16,064 | 2.5% | Title good, lowest click rate; dark, crowded thumbnail | **New thumbnail only.** The Moon lander beside a Tejas with an empty engine bay, "1 MISSING PART" |
| Magnets (first) | 224,910 | 5.5% | Still earns views | When the new film is out: end screen and a comment pointing to it |
| Tejas, 30 jets | 234,287 | 5.7% | 3.5 subscribers per 1,000 | Leave the package; end screen to the Kaveri film |
| Catapult | 130,192 | 5.9% | Best held of the big films on TV | Leave |
| Arjun | 75,614 | 5.8% | Same shape as the hits | Leave |
| Kaveri | 41,411 | 6.4% | Best click rate; too tied to the news | Leave; the subject deserves a full film later |
| Radar | 32,560 | 5.3% | 6 minutes, 2.1 subscribers per 1,000 | Leave until its 7-day check, 30 DEC |
| Minesweeper | too new | too new | | Leave; checks 28 DEC and 3 JAN |
| Submarines (AIP) | 43,517 | 3.9% | "Must Surface" is not a gap | Leave; low return |
| Chip gamble, chip fab | 46,396 · 18,179 | 5.3% · 5.5% | Clicks fine; third film on one subject | Leave |
| Tata | 16,487 | 3.4% | Longest watched: 8:17 | Leave; it is the lead for the long test |
| Prachand | 10,761 | 4.5% | Title answers itself; 54% kept at 0:30, the worst | Leave |
| Reactor, AI, Matsya, solar, BrahMos | 2,001 to 6,864 | 3.6 to 5.1% | Little shown | Leave |

## 4. Limits
Click rate is a lifetime figure and falls as YouTube shows a film more widely, so big and small films don't compare exactly. Analytics runs about two days late. Age data is hidden on small films. Nothing on YouTube was changed for this report.

## 5. Changes made
- **28 DEC, ~8:00 AM IST, medicines (`O60v1exhwhE`), Kishore's yes on the card:** title "Why India’s Medicines Rely on China (The API Paradox)" → "India Makes the Pills. Why China's Powder?". Before: 121,527 shown, 4.2% clicked, 17,110 views. Thumbnail and description unchanged.
  YouTube also split the film's one long run-on tag into its 18 parts, set the audio language to US English and translated the new title. The full state before is in `medicines_before.json`. Compare on 4 JAN, only over the days after the change.
