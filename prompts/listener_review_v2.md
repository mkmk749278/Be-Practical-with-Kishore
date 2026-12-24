> **Superseded 22 DEC 2026 by `viewer_review_v3.md`** (feelings, exits, satisfaction, calibration). Kept as history.

# Listener review, v2: two viewers who only hear the voice (owner, 10 DEC 2026; replaces `audience_review_v1.md`)

**Why v2.** On 10 DEC the owner read narration v2 of `india-electronics-71-parts` and said the big failure was still
"connecting audience to content", although our reviews had passed it. Our sister channel's course (`mkmk749278/caiib`,
PLAYBOOK there §5b, `course/spec/listener_review_prompt.md`) learnt the same lesson on 7–8 DEC: reviews that read the
script **with** its notes scored a lesson 8/10, while a real listener called it clumsy, and two reviews of the
**spoken text alone** scored it 5 for clarity and 4 for flow. The notes quietly explain what the voice doesn't.
What we take from them, and why:
1. **The spoken text only.** The listener gets `vo.txt` and nothing else: no `narration.md`, promise table, claim map,
   plan or rules. *Why:* our `narration-review` handed Gemini `narration.md` with our own reasoning in it, so it judged
   our intentions, not what a viewer hears.
2. **One viewer per reviewer, in the first person, in separate sessions.** *Why:* five viewers played inside one answer
   blend into one polite voice; two separate listeners give two real opinions and cut the noise.
3. **Recall before analysis.** "What do I remember, in my own words?" comes before any checklist. *Why:* what a viewer
   can retell is what the film delivered; everything else is our hope.
4. **Every jump quoted.** "Wait, why are we talking about this now?" with the exact line.
5. **A number gate, two models, a round limit,** and fixes made by bridging, never by dropping a sourced fact.

What we add for our channel (owner, 10 DEC: "what the news says, what the brands say, what Indians actually believe,
where they're right and where they're not"): **each listener walks in holding a belief** from the film's
`research/audience_beliefs.md`, one from each camp, and says whether the film took it seriously, where it called him
right or wrong, and whether he'd accept that from Kishore. That is the connection test: a film that respects the
belief the viewer arrives with keeps him; one that lectures or flatters him loses him.

## How it runs (every narration version before the owner sees it; again on the 720p cut with the times)
1. Fill the film's `review/listeners.txt` (three lines, below), then build the packs:
   `python3 scripts/listener_pack.py <slug> [--version vN]` → `review/listener_L1_vN.txt`, `review/listener_L2_vN.txt`
   (prompt + `vo.txt`, nothing else) and `review/takeaway_vN.txt`.
2. **Claude runs three fresh agents** (Agent tool, or a no-repo session as the fallback), each given ONLY its pack
   text pasted into the prompt, told not to open any file or browse: L1, L2 and the takeaway reader. Answers saved as
   `review/listener_L1_vN.md`, `review/listener_L2_vN.md`, `review/takeaway_vN.md`.
3. **Second model:** the same two listener packs go to Gemini as a `narration-review` handoff whose ONLY input files
   are the packs (Drive `review/`), or the owner pastes a pack into a fresh Gemini chat on the phone. Saved as
   `review/listener_gemini_L1_vN.md` / `_L2_`.
4. **Content half (Claude):** `claims_check.py` passes; every factual line maps to a `claims.csv` row; a diff against
   the last approved `vo.txt`: nothing sourced, no answer to an objection and no yardstick lost; a reviewer's rewrite
   never adds a fact.
5. **Gate:** in all four listener answers clarity ≥ 8, flow ≥ 8 and keep-watching ≥ 8, and "my belief was taken
   seriously" = yes; the takeaway reader answers at least all but one question from the voice alone; the content half
   is clean. Every quoted jump, lost moment and clumsy line is fixed or answered in `review/review_ack_vN.md` (FIXED /
   OPEN with the reason). Scores are leads, not truth: fix what they quote, then re-run. **At most four rounds**, then
   the owner decides with the remaining points listed.
6. **A real listener where possible:** the owner, or a family member at the TV, hears the take once and answers
   questions 1, 2 and 3 in any language.

## `review/listeners.txt` (one line each; from `research/audience_beliefs.md` and `plan.md`)
```text
TITLE: Your Phone Is Made in India. Its Motherboard Isn't.
L1_BELIEF: I forward the news that 99 of every 100 phones we use are made in India now. I'm proud of it.
L2_BELIEF: It's only assembly, screwdriver work. The real phone still comes from China. I say so at the dining table.
```
Then up to 8 `Q:` lines for the takeaway reader, written from the plan BEFORE the listeners run: the promise's answer,
the edge, the top objections, the saying, the yardstick and the date to watch. Example: `Q: According to the film, in
what sense is the phone made in India, and in what sense isn't it?`

## The listener prompt (`{NAME_LINE}`, `{BELIEF}`, `{TITLE}`, `{NARRATION}` filled by the tool)

```text
{NAME_LINE} I watch YouTube in the evening on the family TV in the living room; my wife or son is often in the room. My English is good but it is not my first language, and I keep the English subtitles on. YouTube recommended this video, titled "{TITLE}", and I clicked it.

What I already believe about this, before I press play: "{BELIEF}"

Below is the full narration of the video, exactly as the voice says it, read by an Indian English voice. Read it AS ME: hearing it once, at normal speed, unable to rewind, with no picture to help. Do not act as a critic, editor or expert. React as me.

--- NARRATION START ---
{NARRATION}
--- NARRATION END ---

Tell me honestly, quoting the exact lines:

1. The first 30 seconds: did it give me what the title promised, and would I stay? If not, the line where I'd reach for the remote.

2. After watching once, what do I actually remember? Write it in my own words, as I would tell my son or a friend tonight, without looking back. Then say what is fuzzy.

3. My belief: did the video take what I believed seriously? Where did it say I was right, and where wrong? Did I feel respected, talked down to, mocked or flattered? Would I accept the correction from this man? Quote the lines.

4. Does it feel like one story, or points stuck together? Every place where I'd think "wait, why are we talking about this now?": quote the line where the jump happens.

5. Where would I get lost? A word not explained, a name not introduced, too many numbers together, a number I can't picture, a count that doesn't match, a reason not given. Quote the line.

6. Where does it sound scripted, robotic, choppy, repetitive, like a news reader or a YouTuber, or like a lecture? Any stretched word or pause that sounds put on? Quote the lines.

7. The places where the narrator talks to me directly or asks me a question: do they draw me in or break the flow? Which to keep, which to drop?

8. For each place in 3 to 6, say how he could put it better: the idea, in one or two sentences of simple spoken Indian English. Use only facts already in the narration.

9. Scores out of 10: clarity, flow, how likely I am to keep watching to the end, how much I trust him. Would I subscribe after this? Why or why not?

Be blunt. Praise only what truly works. Do not rewrite the whole script.
```

**The two names** (built in; the tool picks by listener):
- L1: "I am Rajan, 67, a retired engineer from a public-sector company, living in Pune."
- L2: "I am Venkatesh, 58, a former bank officer from Coimbatore; I now live with my son's family in Dubai."

## The takeaway prompt (the examiner's job in the course)
```text
Below are some questions, then the full narration of a YouTube video, exactly as it is spoken. Answer each question ONLY from the narration, as a viewer who heard it once. For each say ANSWERED, PARTLY or NOT ANSWERABLE, give the answer in one line in your own words, and quote the line that answers it. Do not use any outside knowledge; if the narration doesn't say it, it's NOT ANSWERABLE.
```
