---
repo: Be-Practical-with-Kishore
slug: tejas-radar
task_type: narration-review
created_ist: 2026-12-22 IST
round: 2 (narration v11, new viewer review v3)
return_path: English/tejas-radar/handoff/from_gemini_narration-review_v11
---

# Request for Gemini: narration-review v11, tejas-radar

The owner asked us to upgrade this review. In his words: "As viewer, in all areas, mainly satisfaction, how actually he feels
when starts, he may watch full or left in between, flow, clarity, every aspect." So the aim is no longer a kind score. It is
the feeling from the first second, the exact line where he leaves, and whether his time was well spent.

## Files in Drive to inspect (ONLY these four, all in this handoff folder)
- viewer_calibration_pack_01.txt
- viewer_L1_v11.txt
- viewer_L2_v11.txt
- viewer_L3_v11.txt

## Order of work
1. **Calibration first.** Answer viewer_calibration_pack_01.txt from the text alone. We know the real numbers and will send
   them back, so commit to figures. No YouTube, Studio, memory or web. If you remember a film's numbers, say so.
2. **Three viewers.** Each pack is a prompt and the narration exactly as spoken. Answer each in a separate chat or agent, as
   that person, hearing it once: all eleven parts, exact lines quoted. If the pull never falls below 7, you are being polite.
3. **Shared exits.** List every line that two or more viewers name as a place to leave.
4. **Your proposals for the review itself.** Out of character now: up to five ways to make this review closer to a real
   viewer, each with one line of reason. What did the questions miss? What could you judge better from the finished cut,
   where you can watch and listen?

Do not rewrite the script and do not add facts.

## When you are done: wake Claude (every time)
Save the reply as from_gemini_narration-review_v11 in the handoff folder, send the [GEMINI-RESULT] email, then save one file
in Drive Studio-Queue/pending/ named <YYYYMMDD_HHMM>_tejas-radar_notify_claude.json (IST time) with exactly this, filling
only the three <...> values:
```json
{"action": "notify_claude", "repo": "Be-Practical-with-Kishore", "slug": "tejas-radar", "task_type": "narration-review", "verdict": "<your verdict>", "doc_url": "<Drive link of your reply>", "summary": "<one plain line>", "issue": 84}
```
