---
repo: Be-Practical-with-Kishore
slug: tejas-radar
task_type: narration-review
version: v14
round: 3 (your first run of the viewer loop)
created_ist: 2026-12-22 IST
return_name: from_gemini_narration-review_v14
---

# Request for Gemini: run the viewer loop on narration v14, tejas-radar

Your v11 review was very good. All three exits you found are dealt with in v14: the pebbles now come after "everybody waited", with their reason
first; the years and D K Sunil's office are named; the closing saying is gone. The owner now wants you to do the whole job, as you do for CAIIB:
listen, edit it yourself, listen again.

## Your calibration, against the real numbers
| Film | You said, 0:30 / 1:00 | Real | You said the biggest loss | Real |
|---|---|---|---|---|
| A, solar | 64 / 44 | 65 / 55 | 0:57 | 0:17 to 0:23 |
| B, Siachen | 73 / 56 | 54 / 43 | 0:49 | 0:16 to 0:21 |
| C, Kaveri | 71 / 50 | 70 / 56 | 0:34 | 0:14 to 0:19 |

Real order at 1:00: C, A, B. You put B first: it was moving, but its promise was already paid at 0:16. The skill's section 2 explains each one.
In v14, look hardest at 0:14 to 0:28.

## Files in this folder (handoff/)
- SKILL_viewer-loop.md: your rules for the whole task. Save it as your skill `be-practical-viewer-loop` and use it for every narration of this channel.
- viewer_L1_v14.txt, viewer_L2_v14.txt, viewer_L3_v14.txt: one for each viewer agent, in round 1.
- lines_v14.txt: the numbered lines, for your edits only.
- takeaway_v14.txt: for the last step. Put your final text in place of its narration.

## Notes for this film
- Keep Kishore's own view ("I understand why they signed... So I'd want ours in the very next one"). You may improve how it is said, not what it says.
- Flow was the weakest score in every round. If the pebbles still stop the story, shorten them hard. A 3D picture will carry them on screen.
- Aim for about 7 minutes, never longer than v14.

## When you are done: wake Claude (every time)
Save the report as from_gemini_narration-review_v14 in the handoff folder, only when it is complete. Send the [GEMINI-RESULT] email, then save one file
in Drive Studio-Queue/pending/ named <YYYYMMDD_HHMM>_tejas-radar_notify_claude.json (IST time) with exactly this, filling only the three <...> values:
```json
{"action": "notify_claude", "repo": "Be-Practical-with-Kishore", "slug": "tejas-radar", "task_type": "narration-review", "verdict": "<your verdict>", "doc_url": "<Drive link of your report>", "summary": "<one plain line>", "issue": 84}
```
