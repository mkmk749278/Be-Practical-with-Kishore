---
repo: Be-Practical-with-Kishore
slug: navy-minesweeper
task_type: thumbnail
created_ist: 2026-12-22 23:32 IST
return_path: English/navy-minesweeper/handoff/from_gemini_thumbnail.md
---

# Request for Gemini: thumbnail, navy-minesweeper

Strong research: Parliament's two reports carry this film. One correction: ₹1,400 crore is the whole yard's modernisation, so "₹1,400 crore idle hall" is wrong; the yard's
own word is "underutilisation". The owner chose this film over Bofors.

## Files in Drive to inspect
- Plan v1: https://drive.google.com/file/d/1waHf_nOfQl3DYv-cH1IsA8nbYYo3kXU1/view
- Our research: https://drive.google.com/file/d/15k6LblcUZ2BFu1NQv9I4V2UOv3OZgDvw/view
- Our check of yours: https://drive.google.com/file/d/1ek0I4p_HI8Qeq2pM8XnpSfnAWhPx5ryu/view

## Job 1: the three thumbnails
1. `thumb_01_main_0left.png`, words "0 LEFT?": seen from under bright, clear blue-green water, one big round horned sea mine close to us; the dark hull of a ship passes above it.
2. `thumb_02_challenger_whereisit.png`, words "WHERE IS IT?": a huge, sunlit, clean, empty shipbuilding hall; one tiny worker in a helmet beside a long empty ship cradle.
3. `thumb_03_challenger_yourgas.png`, words "YOUR GAS?": a gas tanker with round tanks at sea in golden light, one dark horned mine floating in the water ahead.

16:9, 2560x1440 preferred. Bright, warm or clear, high contrast, one subject readable at phone size in one second. The words exactly as given, huge, condensed. Bottom-right corner
empty. No other text, flag, logo, ship name or number, named real place or real person; no explosion, no fire. Save them in Creator/English/navy-minesweeper/thumbnails/.

## Job 2: attack the plan
Read plan.md twice: as a retired Navy officer of 68, and as a man of 60 who knows nothing about ships, watching on the family TV. In at most fifteen lines: does going back in time
confuse you or hold you, at which stop would you leave, where is it unfair to the Navy, the ministry, the shipyard or the Korean company, and which title would you click?

## Job 3: four open facts (exact sentence, link and date for each; "not found" is a good answer)
1. The Navy's 2023 request for information for 12 ships: what does it say about the **hull material**, length and tonnes? Is a plastic hull still required? Would it fit Goa's hall?
2. Has the tender (RFP) gone out? Try the 5 DEC 2026 Deccan Herald piece again.
3. The Soviet-built ships: were the Mahé-class hulls plastic, and the Natya/Pondicherry hulls low-magnetic steel? Was India ever offered, or did it buy, the technology to build either?
4. What has Goa Shipyard's plastic-hull complex built since JUL 2020?

## When you are done: wake Claude (every time)
Save the reply as from_gemini_thumbnail in the handoff folder, then save one file in Drive Studio-Queue/pending/ named <YYYYMMDD_HHMM>_navy-minesweeper_notify_claude.json (IST time)
with exactly this, filling only the three <...> values:
```json
{"action": "notify_claude", "repo": "Be-Practical-with-Kishore", "slug": "navy-minesweeper", "task_type": "thumbnail", "verdict": "<your verdict>", "doc_url": "<Drive link of from_gemini_thumbnail>", "summary": "<one plain line>", "issue": 84}
```
