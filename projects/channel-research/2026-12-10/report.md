# 10 DEC 2026 · channel audit and the india-electronics-71-parts spec

Source: YouTube Data + Analytics API, pulled 10 DEC ~10:30 AM IST (analytics lag ~2 days).
Channel: 829 subscribers (702 on 4 DEC), 244,742 views, 26 public uploads.

## 1. Long films: views, average view, subscribers per 1,000 views (net)
| Film | Kind | Views | Avg view | Subs/1k |
|---|---|---|---|---|
| Tejas (28 OCT) | defence | 57,090 | 2:43 (31.5%) | 1.4 |
| Rare earths (22 OCT) | China dependency | 52,578 | 3:16 (29.3%) | 3.3 |
| Carrier catapult (17 NOV) | defence | 33,228 | 4:13 (38.2%) | 2.0 |
| Arjun (22 NOV) | defence | 18,204 | 3:37 (33.5%) | 1.8 |
| API medicines (31 OCT) | China dependency | 17,024 | 4:06 (35.8%) | **5.7** |
| Chip gamble (7 OCT) | electronics | 9,885 | 3:03 | 3.7 |
| AIP (10 NOV) | defence | 9,633 | 3:08 | 0.9 |
| Chip fab (1 DEC) | electronics | 4,894 | 3:07 | 1.9 |
| LCH (6 DEC) | defence | 2,744 | 2:44 | 1.4 |
| Grid (4 DEC) | power | 558 | 2:50 | 3.6 |
| BrahMos 3D (8 DEC) | defence, 4 min | 218 | n/a yet | n/a |

- **Defence brings views, not subscribers:** 0.9–2.0 subs per 1,000 views. The two China-dependency films convert at
  3.3 and 5.7 and brought the most subscribers in total (rare earths about 173, API about 97, Tejas about 80).
- **Browse is almost everything** (traffic source "Browse features": catapult 30.7K of 33.2K, Arjun 16.8K of 18.2K).
  Search is under 1% on every film. The Browse waves stopped after Arjun: chip fab 4.7K, LCH 1.35K, grid 0.5K.
- **Daily watch time fell** from 10–15K minutes (17–25 NOV) to about 1K (5–7 DEC). The 3 DEC spike (22.9K views) was the
  Vikrant Short (18.5K views, 0.4 subs/1k), not the long films.
- **Cadence:** six long films in 17 days (22 NOV–8 DEC) plus nine Shorts in six days. Each film got a smaller test
  wave before the next one replaced it. A lead, not proof.

## 2. The spec (Gemini, 10 DEC 09:41 IST): what holds and what doesn't
Holds: the topic family (a household object made "in India" with a hidden China dependency) is our best
subscriber converter; present-tense hook (ECMS); daily stake (the phone); real Indian factory footage exists.

Does not hold, to fix before any plan:
1. Its audit misreads our data: it leaves out Tejas (57K, our top film) and calls the API film 3.2K "growth drag"; it
   has 17K views and our best subscriber rate.
2. "71 Chinese parts inside your phone" overreaches: Koan's 71 are HS Chapter 85 trade lines across all electrical
   goods, not 71 parts in one phone. The title as written would be a factual error.
3. Sources: IMPRI (a blog) and govtschemes.in (an aggregator) must be replaced by MeitY/PIB notifications; "Dholera
   wafer mid-2028" and "₹5.34 lakh crore" have no source; HS 851779 is "parts of telephone sets", not "circuit-board
   exports". Every figure is after our June 2026 knowledge: each one gets opened by us.
4. Against our rules: `...` and long stretches ("Okkkkkkkkk...") are banned (§6.3, §6.3a); a cue in a sentence with a
   number fails `expressive_cues.py`; the thumbnail "71 PARTS vs 38 PLANTS" is four words on a dark data plate, not a
   warm one-second hero (§15); the primary title has no household name.
5. No single machine: the channel promise is one piece of hard machinery. The film needs one physical hero (the phone's
   HDI motherboard and the laser drill that makes its micro-vias, or the MLCC fired in a kiln), not 71 trade lines.
6. It is our third chip/electronics film; the first two did 9.9K and 4.9K.
7. It breaks the owner's "defence first until 1,000" rule (5 DEC). The numbers above are a case for revisiting that rule.

## 3. Best release time (owner, 10 DEC: "high CTR, AVD and views matter more than rules")
First 7 days of views by publish time (IST):
| Slot | Film (first 7 days → total) |
|---|---|
| 10:30–11:30 AM | Tejas Wed 10:30 (47,830 → 57,090) · Arjun Sun 10:30 (17,779 → 18,204) · API Sat 11:30 (13,437 → 17,024) · AIP Tue 11:00 (9,125 → 9,633) |
| 12:20–4:45 PM | Catapult Tue 4:30 (25,282 → 33,228) · Chip fab Tue 4:44 (4,862) · Kavach Sat 12:21 (76 → 441) · BrahMos Tue 4:30 (218) |
| 5:30–9 PM | Rare earths Thu 9:04 (26,728 → 52,578, started on day 4) · LCH Sun 7:00 (1,392 → 2,744) · Tata, AI, Matsya, PHWR, grid, jet engine (558–2,975) |

- Morning median in the first 7 days: about 15,600. Evening median: about 1,000 (rare earths the one exception).
- No weekday pattern: Wed, Sat, Sun and Tue all worked in the morning.
- LCH went out at 7 PM, not in the morning slot; it is the eighth evening film to stall.
- Confounded: the morning films were also our strongest titles. Strong lead, not proof.
- The API has no "when your viewers are on YouTube" hours; that chart is only in Studio (Audience tab).

**Decision (owner, 10 DEC):** go by what performs, not a fixed gap. Release the next film at **10:30 AM IST** as
soon as it is ready and the last film has peaked (its daily views falling for 2 days); never on top of a film that is
still climbing.

## 4. Studio "When your viewers are on YouTube" (owner's screenshot, 10 DEC 10:57 AM IST, last 28 days)
- Brightest: about **5 PM to 9 PM IST, every day**, strongest on Saturday and Sunday evenings. Medium from about
  7 AM through the afternoon. Darkest: midnight to 5 AM.
- Device: **TV 64.2% of watch time (co-view 1.51)**, mobile 23.4%, computer 9.0%, tablet 3.2%.
- Why evening uploads still stalled: a film published at 7 PM meets the peak with no early clicks and no watch data,
  then runs into the dead hours after midnight. A morning film has 6–8 hours of tests (CTR, average view) behind it
  when the evening crowd arrives, so YouTube already knows whom to show it to.

**Slot (updated): publish between 10:30 AM and 12:30 PM IST; 11:00 AM is the default.** Any day; a Friday or Saturday
release puts the first two evenings on the strongest weekend peaks. Never after 3 PM.
