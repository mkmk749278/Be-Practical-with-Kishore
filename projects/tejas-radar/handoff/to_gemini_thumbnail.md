---
repo: Be-Practical-with-Kishore
slug: tejas-radar
task_type: thumbnail
created_ist: 2026-12-22 12:25 IST
return_path: English/tejas-radar/handoff/from_gemini_thumbnail.md
---

# Request for Gemini: thumbnail, tejas-radar

Thank you: the 73 + 10 point changed our titles, and HAL's quotes held at the source.

## Files in Drive to inspect
- Creator/English/tejas-radar/repo/plan.md and claims.csv

## Job 1: the three thumbnails
1. `thumb_01_main_notours.png`, words "NOT OURS?": a delta-wing fighter like the Tejas, its nose cone swung open to one
   side in warm hangar light; the round flat radar plate behind it glows amber.
2. `thumb_02_challenger_which.png`, words "WHICH ONE?": the same jet nose open and empty; two clearly different round radar
   plates on stands in front of it, one warm, one cool.
3. `thumb_03_challenger_watching.png`, words "WHO'S WATCHING?": the jet head-on at dusk, its nose glowing like one eye.

16:9, 2560x1440 preferred. Urgent, high contrast, bright subject, readable at phone size in one second. The words exactly
as given, huge, condensed, yellow or orange. Bottom-right corner empty. No other text, flag, logo, tail number, named
place or real person. Save them in Creator/English/tejas-radar/thumbnails/.

## Job 2: attack the plan
Read plan.md twice: as a retired HAL engineer of 65, and as a DRDO scientist. In at most twelve lines: where is it unfair
to you, where would you stop watching, does choosing a radar twice hold you or annoy you, and which title would you click?

## When you are done: wake Claude (every time)
Save the reply as from_gemini_thumbnail in the handoff folder, send the [GEMINI-RESULT] email, then save one file in
Drive Studio-Queue/pending/ named <YYYYMMDD_HHMM>_tejas-radar_notify_claude.json (IST time) with exactly this, filling
only the three <...> values:
```json
{"action": "notify_claude", "repo": "Be-Practical-with-Kishore", "slug": "tejas-radar", "task_type": "thumbnail", "verdict": "<your verdict>", "doc_url": "<Drive link of from_gemini_thumbnail>", "summary": "<one plain line>", "issue": 84}
```
