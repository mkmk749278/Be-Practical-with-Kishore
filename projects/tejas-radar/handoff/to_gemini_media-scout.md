---
repo: Be-Practical-with-Kishore
slug: tejas-radar
task_type: media-scout
created_ist: 2026-12-22 12:35 IST
return_path: English/tejas-radar/handoff/from_gemini_media-scout.md
---

# Request for Gemini: media-scout, tejas-radar

The owner approved the plan, the title and all three thumbnails today ("NOT OURS?" is the main one).

## Files in Drive to inspect
- Creator/English/tejas-radar/repo/plan_v2.md (beat sheet)

## The shots we need, real and Indian
1. Tejas Mk1A: production line at Bengaluru and Nashik, engineers at work on the jet, the nose with the cone off.
2. Tejas flying, taxiing, taking off and landing (we need the same kind of sortie several times).
3. Uttam radar on display (Aero India 2019, 2021, 2023, 2025), LRDE Bengaluru, any test aircraft carrying it.
4. Astra Microwave, Hyderabad: assembly and test halls, people at work.
5. The EL/M-2052: maker's own footage or stills.
6. People, speaking or at work: R.K.S. Bhadauria (NDTV Ctrl+Alt+Defence), D.K. Sunil, the present HAL chairman Ravi, Samir
   Kamat, B.K. Das (Aero India 2025), A.C.M. Ashutosh Dixit.
7. An IAF squadron at an airfield, pilots walking to jets, an empty shelter or hangar.
8. From Indian life: a village tank with ripples, a man with a torch at night, tea on the boil, a house being finished.
9. Sounds, Freesound CC0 only: fountain pen on paper, a hangar door, a jet taxiing, coolant or water in a pipe, a pebble
   dropping in still water, radar or electronic hum.

## Specific checks requested
1. In this order: Indian government and agencies, Wikimedia Commons, YouTube marked Creative Commons, Pexels or Pixabay real
   footage. Only where nothing licensed shows the real subject: a news or company video for at most 5 s, credited, clean.
2. Name whole official videos, with hints of the seconds worth looking at. Say what is in the frame.
3. ONE click-to-copy Termux line that downloads the whole videos into Drive footage/.
4. A table: beat, URL, licence, what is in it, the on-screen credit, and the date shown.
5. Listen to the Bhadauria podcast and Kamat's Tarmak interview at the passages about the 41st jet. Give the exact words
   and times: we have only read them quoted.
No AI-generated images or video of any kind.

## When you are done: wake Claude (every time)
Save the reply as from_gemini_media-scout in the handoff folder, send the [GEMINI-RESULT] email, then save one file in
Drive Studio-Queue/pending/ named <YYYYMMDD_HHMM>_tejas-radar_notify_claude.json (IST time) with exactly this, filling
only the three <...> values:
```json
{"action": "notify_claude", "repo": "Be-Practical-with-Kishore", "slug": "tejas-radar", "task_type": "media-scout", "verdict": "<your verdict>", "doc_url": "<Drive link of from_gemini_media-scout>", "summary": "<one plain line>", "issue": 84}
```
