---
repo: Be-Practical-with-Kishore
slug: tejas-radar
task_type: narration-review
created_ist: 2026-12-22 IST
return_path: English/tejas-radar/handoff/from_gemini_narration-review.md
---

# Request for Gemini: narration-review, tejas-radar

## Files in Drive to inspect (ONLY these two; do not open the plan or any notes)
- handoff/listener_L1_v5.txt
- handoff/listener_L2_v5.txt

## Specific checks requested
Each file is a prompt plus the narration exactly as spoken. Answer each one separately, in the first person, as the person it
describes, hearing it once. Answer all nine questions and give the four scores. Quote the exact lines. Be blunt.
Do not rewrite the script and do not add facts. This does not replace the media-scout request, which is still wanted.

## When you are done: wake Claude (every time)
Save the reply as from_gemini_narration-review in the handoff folder, send the [GEMINI-RESULT] email, then save one file in
Drive Studio-Queue/pending/ named <YYYYMMDD_HHMM>_tejas-radar_notify_claude.json (IST time) with exactly this, filling
only the three <...> values:
```json
{"action": "notify_claude", "repo": "Be-Practical-with-Kishore", "slug": "tejas-radar", "task_type": "narration-review", "verdict": "<your verdict>", "doc_url": "<Drive link of from_gemini_narration-review>", "summary": "<one plain line>", "issue": 84}
```
