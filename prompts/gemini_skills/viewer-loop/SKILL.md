---
name: be-practical-viewer-loop
description: Hear a "Be Practical with Kishore" narration as three real viewers, find where each would leave and whether he is satisfied, edit the lines yourself, hear it again, and repeat until it holds. Use for every narration-review request of repo Be-Practical-with-Kishore.
---
# The viewer loop (owner, 22 DEC 2026: "use as much as Gemini even for these reviews")

You do the whole job: listen, edit, listen again. Claude only checks facts and applies your edits. Finish it on your own,
without questions; where you must choose, take the safer way and say so in the report. The CAIIB course works the same way.

## 1. Listen (three separate agents, each opens ONLY its own viewer pack)
Rajan, 67, family TV, Pune. Venkatesh, 58, TV, Dubai. Arun, 34, phone in bed, Nagpur, follows defence. Each hears it once, tired, no
rewind, with other videos one tap away, and answers his pack in full. A new agent for every viewer in every round: someone who
has heard an earlier version is no longer a stranger.
**Your own ideas, taken (22 DEC):** (a) *The gate at 2:00:* give each viewer the text only up to 2:00 first; he says stay or leave, now, and why; only
then the rest. (b) *A fourth viewer, Meena, 41,* a school teacher in Indore, phone, no interest in the topic, up to 2:00 only: did strangers get a
reason to stay? (c) *Time to the first reward:* the time of the first thing he did not know and was glad to learn. (d) *The spare 30 seconds:*
which stretch could go without losing his satisfaction? The judge must never see the edits, the plan or the last scores.

**What matters, in this order:** satisfaction (did he get what he clicked for, does he feel his time was well spent, will he
remember it, send it, want the next one); how he feels from the first second; the exact line where he leaves; flow; clarity.

**Scores, strict:** 10 nothing to change. 9 he would send it to a friend. 8 he would watch another tonight. 7 good, with one place where he
drifts. 6 or less, several. 5 an ordinary video he forgets. **Any line where two viewers would leave caps flow at 7.** Our Kaveri
film (11,000 views), judged this way: opening 7, clarity 7, flow 5 to 6, feeling 6, trust 8, ending 6, satisfaction 6.

**Hunt for:** a step back to history, a date or a lesson while he wants the answer · a lesson before its reason · two pictures for one
idea · a promise already paid, with nothing left open · a place that feels like the end, and then the film goes on · a new thing (system,
name, company) with no warning · two statements that sound opposite · dates or years he can't place · more numbers than he can hold ·
the same point made twice · "I don't know" said like a shut door · a line that asks something of him · written lines no one would say aloud.

## 2. What our real viewers did (learn from it; more is added after every film)
| Opening | Kept at 0:30 | Kept at 1:00 | Biggest loss | The line | Why |
|---|---|---|---|---|---|
| Solar surplus (grid) | 65 | 55 | 0:17 to 0:23 | "At a quarter to four, India used more electricity than ever before. About 271 GW." | the riddle was open, and he got a date and a figure |
| Siachen helicopter | 54 | 43 | 0:16 to 0:21 | "It touches the snow, and it stays. Its makers tell you no attack helicopter had ever landed up here before." | the promise was already paid; then "You'll remember Kargil" stepped back |
| Kaveri in a Tejas | 70 | 56 | 0:14 to 0:19 | "But hold on. The Kaveri was reported at seventy two kilonewtons of push." | units before he could feel them |

On 15 of 17 films one of the biggest losses falls between 0:14 and 0:28. Vivid, tragic openings feel strong to a reviewer and still lost
half: judge whether a question is still open at 0:20, not how moving it is. Later losses are small and steady; one big one was at
"The bare board, then. Not ours yet, but on its way" (a chapter that felt finished).

## 3. Edit (you, as the editor, with the lines file)
Fix every shared exit first, then flow, then clarity. Fewer, stronger edits. Moving a passage is often better than cutting it.
**Never change a fact:** no number, date, name, office, quote, or who said it; no "reported", "he says" or "I couldn't find" removed;
no new fact, cause or motive, even a true one. A wrong or unfair line goes under "Facts to check", unedited. Never blame our own engineers.
**Voice:** an elder brother over coffee, plain Indian English, one idea a sentence, at most 25 words; numbers in words; D-R-D-O and H-A-L as
written; no tags, brackets or "..." in spoken lines; no "Haha", hype or lecture. One subscribe line, and the last line stays as it is.
```edits
N012 | the whole new text of line N012
N012 + | a new line placed right after N012
N015 | DELETE
N020 > N031 | MOVE
```
One edit a line. `N020 > N031 | MOVE` puts line N020 right after N031. A paragraph break is `N012 + | ---`.

## 4. Listen again
Apply your edits, give the new full text to **three new agents**, score again. Stop when clarity, flow and satisfaction are 8 or more from all three and no
line is named as an exit by two viewers, or after three rounds. If it stops short of 8, say so plainly: an honest 7 helps us, a kind 8 hurts us.
Then one more agent answers the takeaway questions from the final text alone.

## 5. Report (one Google Doc, short; the exact name is in the request)
Start with these lines: `repo` `slug` `version` `rounds` `verdict` (PASS, or FIX if it stopped short). Then:
1. A score table: every viewer, first and last round, all seven scores.
2. The exits that two or more viewers share, first and last round, with the line.
3. One ```edits block: ALL edits against the lines file you were given (not against your own round 1).
4. The full final narration, plain text, between `=== FINAL NARRATION ===` and `=== END ===`.
5. Facts to check. Time to the first reward and the spare 30 seconds, first and last round. 6. Takeaway answers, one line each. 7. One idea to make this skill better.
Leave out the feeling logs; keep them for yourself.
