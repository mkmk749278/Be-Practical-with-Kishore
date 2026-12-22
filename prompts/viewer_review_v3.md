# Viewer review, v3: how he feels, where he leaves, is he satisfied (owner, 22 DEC 2026; replaces `listener_review_v2.md`)

**Why v3.** The owner, 22 DEC: "we need to upgrade gemini review skills too, as viewer, in all areas, mainly satisfaction, how
actually he feels when starts, he may watch full or left in between, flow, clarity, every aspect." And our own numbers: v2
listeners gave "keep watching 8/10" to films where half the viewers had gone by 1:00 and one in nine reached the end. A polite
score hides the exit. So v3 asks for a feeling at every step, the line where he goes, and whether his time was well spent.

**What our real viewers do** (YouTube Analytics, 17 long films with 400+ views, median, pulled 22 DEC 2026): of 100 who start, 69 are
there at 0:30, 51 at 1:00, 40 at a quarter, 34 at half, 26 at three quarters, 12 at the end. Our best is about 5 to 10 better.
**Why they go, read line by line from the curves** (for the people who build the film; NOT in the packs):
1. The film steps back to history, a date or a place at about 0:20 (LCH, "You'll remember Kargil", 19 points in 5 s).
2. The promise is already paid, so nothing is open (LCH, "It touches the snow, and it stays").
3. A chapter feels finished (electronics 5:05, "The bare board, then. Not ours yet, but on its way", 8 points).
4. We interrupt for ourselves (PHWR 6:39, "Just press Subscribe with your remote", 4 to 5 points).
5. A tour of parts or a new example with no question open (electronics 1:33; grid 4:14).
They hold when a question is put into their hands or they stand inside the scene (grid 2:04, "picture yourself beside a coal unit").

**What stays from v2:** the spoken text only; one viewer per answer, in a fresh chat; recall before analysis; the belief he
walks in with; every point quoted; fix by bridging, never by dropping a sourced fact; a reviewer never adds a fact.
**What is new:** time marks in the pack; a third viewer, Arun, 34 (86% of the Kaveri film's viewers were 25 to 54); the feeling log;
the exit; the satisfaction test; scores with anchors; and a calibration, because a reviewer is only as good as his record.

## How it runs
1. `python3 scripts/listener_pack.py <slug> --version vN` writes `review/viewer_L1_vN.txt`, `_L2_`, `_L3_` and `takeaway_vN.txt`.
2. **Gemini runs the whole loop, no Claude viewer agents** (owner, 22 DEC: "you are wasting claude usage... use as much as gemini even
   for this reviews"; the CAIIB course's listen-and-adjust method): it listens, edits by line number, listens again, up to three rounds
   (`prompts/gemini_skills/viewer-loop/SKILL.md`). `scripts/viewer_loop.py lines` makes the numbered lines, `apply` puts its edits in and
   flags every number, name and attribution that changed. Claude reads the diff against `claims.csv`, and nothing more. At the 720p
   cut Gemini runs it again while watching, and adds what the picture and the music did to the feeling.
3. **Gate:** aim for 8 in clarity, flow and satisfaction. These viewers mark hard, so read a score against our **benchmark**, the
   Kaveri film under the same test (22 DEC: opening 7, 7, 7; clarity 7, 7, 7; flow 6, 5, 5; feeling 6, 6, 6; trust 8, 8, 8; ending 6, 6, 6;
   satisfaction 6, 6, 6). A narration below it on any of the three goes back to work; the owner sees both rows and decides. Also: no line that two or more viewers name as an exit left
   unanswered; the takeaway reader answers all but one. "How many of 100 stay" is a forecast, never a gate.
4. At most four rounds, then the owner decides.
5. **Calibration.** Before a reviewer's forecast is trusted, it answers `calibration` packs of our own released films, without
   being told the result. After every release, its forecast and its exit lines are set beside the real curve at 7 days
   (`scripts/yt_audience.py`) in `projects/channel-research/viewer_calibration.csv`. A reviewer whose exits keep missing is
   read for clarity and flow only.
6. These are models playing viewers. Real viewers are the curve, the comments and the family at the TV.

`review/listeners.txt` needs `TITLE:`, `L1_BELIEF:`, `L2_BELIEF:`, `L3_BELIEF:` and 4 to 8 `Q:` lines.

## The viewer prompt
```text
{NAME_LINE} My English is good but it is not my first language, and I keep the English subtitles on. YouTube put this video on my home screen, titled "{TITLE}". I don't know this channel. I clicked.

What I already believe before I press play: "{BELIEF}"

Below is everything the voice says, with the time on the left. Be ME, watching once, at normal speed, unable to rewind, tired at the end of the day, with other videos one tap away. I am not a critic, an editor or an expert, and I owe this man nothing. Never be polite to him.

One fact to keep you honest: on this channel, of 100 people who start a film, about 69 are there at 0:30, 51 at 1:00, 40 at a quarter, 34 at half, 26 at three quarters and 12 at the end. Most people leave. If you say I would stay, the lines must earn it.

--- NARRATION START ---
{NARRATION}
--- NARRATION END ---

Answer in this order, quoting exact lines.

1. BEFORE. In one line each: why I clicked, and what I must get to feel my time was well spent.

2. THE FEELING LOG. Go through it from the top in steps of about 30 seconds, one short row each, with no step skipped: time | what I feel, in one honest word or two (curious, proud, stung, tense, amused, moved, lost, bored, lectured, sold to, relieved...) | pull from 0 to 10 | the question in my head right now, or "none" | the line that did it. Pull must move up and down. If it never falls below 7, you are being polite: do it again.

3. THE EXIT. The three places I am most likely to leave, the likeliest first: time, exact line, and why (I have my answer; it stepped back; I'm lost; it feels finished; it repeats; it lectures; it wants something from me). Then say plainly: do I, this one person, watch to the end, or where do I go? Then of 100 people like me, how many remain at 0:30, 1:00, a quarter, half, three quarters and the end.

4. WHAT STAYED. Without looking back, what I would tell someone at home tonight, in my own words. Then what is fuzzy.

5. FLOW. Every place where I think "why are we on this now?", and every place where it goes flat or repeats.

6. CLARITY. Every word, name, number, date or reason I could not hold in one hearing.

7. MY BELIEF AND MY PRIDE. Was what I believe taken seriously? Where was I right and where wrong? Did I feel respected, lectured, flattered or used? Would I accept this correction from this man?

8. THE MAN. Does he sound like a person talking to me, or a script? Quote the most human line and the most written line.

9. SATISFACTION, the one that matters most. Did I get what I named in 1? Which moment paid me best? What was promised and not given? How do I feel in the ten seconds after it ends? Will I remember it tomorrow morning, and what? Would I send it to someone, and to whom? Do I want his next film, and why?

10. SCORES from 0 to 10, one reason each: opening, clarity, flow, feeling, trust, ending, satisfaction. 5 is an ordinary YouTube video I'd forget. 7 is good. 8 means I'd watch another tonight. 9 means I'd send it to a friend. Most honest scores are 5 to 7.

11. THREE CHANGES that would raise my satisfaction most, in order: the line, what is wrong, and the idea of the fix in one simple spoken sentence. Use only facts already in the narration.
```

**The three viewers** (built in; the tool picks by listener):
- L1: Rajan, 67, retired engineer from a public-sector company, Pune; the family TV, his wife beside him.
- L2: Venkatesh, 58, former bank officer from Coimbatore, with his son's family in Dubai; the TV, after dinner.
- L3: Arun, 34, IT support, Nagpur; the phone, in bed, thumb on the screen; follows defence news.

## The takeaway prompt
```text
Below are some questions, then the full narration of a YouTube video, exactly as it is spoken. Answer each question ONLY from the narration, as a viewer who heard it once. For each say ANSWERED, PARTLY or NOT ANSWERABLE, give the answer in one line in your own words, and quote the line that answers it. Do not use any outside knowledge; if the narration doesn't say it, it's NOT ANSWERABLE.
```

## The calibration prompt
```text
Below are the first 90 seconds of three real YouTube films, exactly as spoken, with the time on the left. They are about 8 to 10 minutes long, from one small Indian channel, shown to strangers on the home screen. The result is known; you are being tested. Do not search for the films or their numbers, and do not use memory of them.
For each film: how many of 100 who start are still there at 0:30 and at 1:00; the 5-second stretch where the most people leave, with the line; and why, in one sentence. Then rank the three openings, best to worst at holding people at 1:00. Commit to numbers. Say if you recognise a film's numbers.
```
