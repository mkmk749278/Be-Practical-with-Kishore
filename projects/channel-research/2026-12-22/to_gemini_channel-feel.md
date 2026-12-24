---
repo: Be-Practical-with-Kishore
slug: tejas-radar
task_type: second-opinion
name: channel-feel
created_ist: 2026-12-22 IST
return_name: from_gemini_channel-feel
---

# Request for Gemini: watch our channel as an audience. What human feeling is missing?

The owner recorded the radar narration, listened to it, and said this (his words):
> "I think we are missing something. Ask Gemini to watch our videos on our channel, as audience, how it feels. Seems like missing connection between
> our content. I mean every video feels like a stranger to each other. In general we have to speak like we speak about engine, Kaveri engine, now
> radar. I don't know how to tell you: missing some feel of human and natural. Ask Gemini to look at other channels too."

He can't name it exactly. **Your job is to find it, name it in plain words, and show us how to fix it.** Don't only agree with him: tell us what you felt.

## 1. Watch and listen to ours, as a person on his sofa
Really play them, sound on, whole, in this order (the Tejas family first, as one viewer would meet them):
1. https://www.youtube.com/watch?v=I_udRtf5Rng  30 Tejas Jets Are Ready. Why Can't They Fly? (28 OCT, 57,000 views)
2. https://www.youtube.com/watch?v=L5tZO5guya8  Kaveri Is Going Into a Tejas. Can It Fly? (13 DEC, 11,000)
3. **radar_v15_take1.mp3** in this folder: the owner's new take of the radar film (voice only, no picture yet)
4. https://www.youtube.com/watch?v=7n1ECxfW-2o  aircraft carrier, no catapult (34,000)
5. https://www.youtube.com/watch?v=A2mxbj2LoJI  Arjun tanks, no engine (18,000)
6. https://www.youtube.com/watch?v=kBSiNkouDUY  rare earths and magnets (53,000)
7. https://www.youtube.com/watch?v=O60v1exhwhE  medicines and China (17,000; most subscribers per view: 5.7 per 1,000)
8. https://www.youtube.com/watch?v=PI_OkQncOpg  phones and the motherboard (19 DEC)
If you can't play one with its sound, say so for that film. Never judge a film from its transcript and call it watching.

For each film, three lines: how I felt, and when it changed (mm:ss); who is Kishore to me after it (a friend, a teacher, a newsreader, a machine?);
do I want to meet him again, and why. Then, across all of them:
- Does he remember what he told me last time? Does one film know the others exist? Find every place (mm:ss) where a real person would have said "remember".
- Is he the same man each time? What does he care about, get wrong, change his mind on, find funny, worry about? What do I know about him?
- Where does he sound natural, and where written? Quote the lines. Is it the words, the rhythm, the voice or the sameness of the sentences?
- The radar take runs 5:04 for 917 words, about 180 words a minute; earlier takes in this voice ran at about 145 to 160. Is it rushing? Where did it need
  a breath, and how much of the missing feeling is pace, and how much is the words?
- In the radar take: every place my mind wandered, every line that sounds read, any word said wrongly, and whether I am satisfied at the end.

## 2. Watch other channels for the same thing
Pick 6 to 8, at least half of them Indian and at least two outside engineering, whose viewers come back for the person or for a running story. Choose
them yourself and say why. Watch at least two films in a row from each, the way a returning viewer does. For each: how does film 2 know about film 1; how do
they bring back a place, a person, an object or an open question; how do they make a total stranger feel at home at the same time; what do they say about
themselves, and how little is enough. Links and mm:ss for everything. Take the method, never the words.

## 3. Name it, and show us
1. **What is missing**, in two or three plain sentences the owner can nod at.
2. **The thread.** How our films become one conversation. First the Tejas: its missing American engine, then our own engine Kaveri, now its radar. Then the
   whole series, "India's Missing Parts" (motherboard, Kaveri, radar, then rare earths, gun barrel, transformer steel, forged wheel, turbine blade).
3. **Kishore as a person.** What he may honestly say about himself. We can't invent a memory, a job, a family story or a visit he never had. So give the owner five
   short questions to answer in his own words, whose answers would give us real material.
4. **The radar film.** Edits against lines_v15.txt, in the edits format of the viewer-loop skill, that put the feeling in. No new facts: anything about our
   earlier films must be what those films really say, with its mm:ss. Then hear it again as three new viewers, one of whom has seen no film of ours.
5. **At most five habits** for every future film, each with where it goes and one example. No fixed phrases: a habit said the same way each time becomes a template.

**The hard limits:** 99 of 100 views come from people who have never met us, so a stranger must never feel he missed something: one passing line, never a recap.
Nothing steps back in the first minute. One subscribe line, at the end. No Hindi tags, no hype. Our own engineers are never blamed.

## When you are done: wake Claude (every time)
Save the report as from_gemini_channel-feel in this handoff folder, only when complete. Send the [GEMINI-RESULT] email, then save one file in Drive
Studio-Queue/pending/ named <YYYYMMDD_HHMM>_tejas-radar_notify_claude.json (IST time) with exactly this, filling only the three <...> values:
```json
{"action": "notify_claude", "repo": "Be-Practical-with-Kishore", "slug": "tejas-radar", "task_type": "second-opinion", "verdict": "<your verdict>", "doc_url": "<Drive link of your report>", "summary": "<one plain line>", "issue": 84}
```
