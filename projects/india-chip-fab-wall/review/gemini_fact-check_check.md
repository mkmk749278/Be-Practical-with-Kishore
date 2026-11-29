# Check of Gemini's fact-check + narration review · india-chip-fab-wall (29 NOV 2026)

Gemini reply: `review/gemini_fact-check.md` (Drive `handoff/from_gemini`, 12:02 IST). Verdict APPROVED: 52/52 rows
OK, no unsourced line, no unsupported absolute, no sentence over 25 words; viewers 9.3/10 watch to the end, 9.0/10
subscribe. Every point below was opened by us before it touched `claims.csv` (PLAYBOOK §13.3).

| # | Gemini's point | Check | What we did |
|---|---|---|---|
| 1 | C11/C49: use PIB `PressReleasePage.aspx?PRID=2261878` and add Tata's release | CONFIRMED: we had fetched that page form; Tata's release opened: "ASML will enable … Dholera Fab with its holistic suite of lithography tools", "India’s first commercial 300 mm semiconductor Fab", no model named | URL swapped, Tata quote in the note |
| 2 | C21: add ZEISS's pre-pulse sentence for "The first shot spreads it out" | CONFIRMED on the ZEISS page | Appended to the quote |
| 3 | C56: TSMC's own 2nm page | CONFIRMED (page opened: "TSMC’s 2nm (N2) technology has started volume production in 4Q25 as planned.") | URL and quote replaced; status confirmed |
| 4 | C57: Business Standard instead of Inc42 | CONFIRMED (Naik's written reply quoted verbatim, 29 JUL 2026) | URL and quote replaced |
| 5 | C12: 15 JUL 2026 approval date in PIB 2311220 | CONFIRMED in our saved copy of the page | Note added |
| 6 | C25: Rajasthan 3,42,239 sq km on rajasthan.gov.in | CONFIRMED ("Total Area: 3,42,239 Sq. Kms.") | Quote and note updated; 357,683 / 342,239 = 1.045 |
| 7 | C34: SEMI F47 second sources (Powerside, Schneider Electric) | PARTLY: both pages are script-only or refuse us, so we could not open them; the table matches our Advanced Energy copy | Kept as leads in the note; a utility or EPRI copy at the fresh-facts gate |
| 8 | C03: Jagiroad is still pilot, not commercial; five running holds | PARTLY: consistent with PIB 06 NOV ("05 projects … as of October 2026"); no newer page opened | Unchanged; FRESH re-check within 24 h of upload |
| 9 | "India's first big chip factory": PIB says "first front-end … Fab", Tata says "first commercial 300 mm" | CONFIRMED (both pages) | No change; SCL is honoured in ch.2 and ch.5 |
| 10 | Narration review: no blocking line; engineering graduate may drift at the start of ch.3 until the 193 nm line | Noted | Picture job, not words: ch.3 opens on hero H3 (the lens and its water film) so the photo-studio line plays over the machine, not over a diagram |
| 11 | Part 3's colour tokens (`#0d1117`, `#58a6ff`…) | NOT CONFIRMED: those are not our brand (`config/brand`) | Ignored |

`claims_check.py`: passed (52 rows: 29 confirmed, 19 attributed claims, 4 OUR CALCULATION).
