# Where we are (Claude keeps this; Gemini reads it before writing the radar). Drive: My Drive/Radar/

Every repo's session reads COMMON and its own PROJECT section (`scripts/radar.sh pull "<project>"`), adds its notes
under its own section, and pushes. Scorecard numbers: `scorecard.csv` (daily, `scripts/portfolio_status.py`).
Never in this file: personal details or personal-finance records.

=== COMMON ===
**How this file works as memory.** Nobody here remembers yesterday on their own: every Gemini run and every Claude
session starts fresh. This file and Gemini's radar Doc ARE the memory. So: read before acting, write before leaving.
Gemini carries every open thread forward and reports only what changed; Claude writes the owner's decisions here the
same hour they are made. A thread is never silently dropped: it ends as DONE or DROPPED, with the reason.

**See the owner's phone yourself (24 DEC, owner: "Why can't you access studio status? Not only you, all repos").** The studio worker
on the phone writes its live status every 2 minutes to Drive `Studio-Queue/worker/status.txt`: lanes, the job in work, what waits,
battery, the last log lines. Every session reads it (rclone, same Drive) before asking the owner for a Termux screenshot. A time older
than about 10 minutes = phone offline or worker stopped. A stuck download: put `{"action":"restart_heavy"}` as a .json in
`Studio-Queue/pending/`; its job is done again. Shows a file only after the owner has run the update line of 24 DEC.

**The owner's mind (how Kishore thinks; read this as if it were your own judgment):**
- Opportunities beat habits. Rules exist to protect facts and respect, not to make every film the same (11 DEC).
- Think like a person who surfs YouTube, the news and social media every day: know what is rising before being told.
- Fresh every time, in every aspect: if it looks like last week's, it is wrong (5 DEC).
- Polished only: never show a draft, test or placeholder; a first cut is built from finished shots (12 DEC).
- Speed matters: narration written once at full effort, one Gemini review, then the owner (12 DEC).
- Money is watched: Claude ~₹2,000 + ElevenLabs ~₹1,000 a month; ask before anything paid. Return is judged by
  subscribers per 1,000 views and revenue, not by effort (12 DEC).
- Works only from an Android phone: every result must open and be decided on a phone, with choices, not essays.
- Let Gemini have freedom and listen to it on the algorithm; but every fact is checked at its source (11 DEC).
- Build early for the future: the biggest opportunity is the one nobody is building yet (12 DEC).
- Never: AI-made realistic images or video, fakes of real people, mocking any community, blaming our engineers.

**WHAT WE HAVE (22 DEC 2026; every project reads this before asking the owner to create, buy or sign up for anything).**
Owner, 22 DEC: "Every repo has to know what's actually we have." No keys, addresses or passwords here, only that they exist. Keep it true: a session that adds or loses something edits this list.

| We already have | Used by today | Use it for | Rule |
|---|---|---|---|
| Google Play Console, one live app (Lumin) | lumin-app | any new Android app: a new app in the same account | build and sign on GitHub Actions, as lumin-app does (`build-apk.yml`) |
| Firebase + Google Cloud (Lumin's project) | 360-v2, lumin-app | login, push messages | a NEW project per product, never Lumin's: its spending cap and live users must not mix with anything else |
| Google key for Drive (own OAuth client) | Margin of Error, cloud sessions | all rclone / Drive work | a sign-in works only with the key that made it; rclone's shared key slows down from 1 APR 2027 |
| Google key for YouTube | every channel, CAIIB uploads, Comments | uploads, comments, analytics | 6 uploads a day at most by the API quota, shared across everything on that key |
| Cloudflare, with luminapp.org (bought at Namecheap) | 360-v2 | DNS and free website hosting for any new site | records are changed in Cloudflare, not at the seller |
| Server (VPS, 4 cores, 7.8 GB, always on) | 360-v2 engine, ops, web app | the trading system only | OFF LIMITS for videos, downloads and other projects: real users' money runs on it |
| GitHub Actions, public repos | all | video renders (18-20 runners), app builds, timers, bridges | public repo = everything readable: never paid content, keys or private data. No 4K (Creator was disabled) |
| Kaggle free GPU | CAIIB, Be Practical | voice enhancement, Blender | free weekly hours |
| Modal ($30 free a month, hard limit set) | Lumin Studio, Be Practical, Margin of Error | GPU work when Kaggle is full | say the cost first |
| Phone with Termux: studio worker, own mobile network, `gh` login | Be Practical, Margin of Error, CAIIB | everything from YouTube, waking Claude sessions | jobs go in Drive `Studio-Queue/pending/`; one queue for all projects |
| Gemini on several Google AI Pro accounts | Be Practical, CAIIB (BFM and ABM lanes) | research, review, picture code | one account per lane; wake it by email |
| ElevenLabs Creator plan (months we voice) | films and CAIIB | narration | owner generates; ask before spending credits |
| Shared Drive folders | all | `Radar/` (this), `Studio-Queue/`, `Music-Library/` | media never goes in git |

**Which set-up for which job:** YouTube download or captions → phone. Video render → GitHub runners. Voice clean-up → Kaggle. Website → Cloudflare. Login → Firebase, own project.
Android app → GitHub Actions + the existing Play Console. Timer or watcher → GitHub Actions. Research and first drafts → Gemini. Decisions, checks, code → Claude. Money and live trading → the server, alone.

**Decisions log (newest first; date, decision, why):**
- 1 JAN 2027 ~10:30 PM IST, BPK: owner: "No manual efforts. Everything should be seamless automatic between you and Gemini": sessions send and collect all Gemini work themselves, Deep Research included.
- 27 DEC ~1 PM IST, BPK: owner approved the minesweeper 4K and asked for today at the best time left: public 1:30 PM IST (`OZ8KhKBN32I`), Monetisation ON by the owner. A Sunday early-afternoon slot test; Hormuz mine claims are in this week's news.
- 23 DEC, Be Practical: monetisation is switched On for every film before it goes public (owner: "We are here to earn money right"). The YouTube API cannot set it and API uploads arrive Off, so Claude asks him right after each upload and gets his "on"; applies to every channel we upload to once it is in the Partner Programme.
- 22 DEC ~6:40 PM IST, BPK: Be Practical now uses the shared Gemini pool (owner, 22 DEC: "all gemini accounts work together"): a request/answer pair per task (`to_gemini_<task>.md` / `from_gemini_<task>`), no handoff emails either way, our rules sent to Drive with each request. The other film repos that still print a `[GEMINI-HANDOFF]` email should drop it too, or two Geminis can do the same job.
- 22 DEC ~11 PM IST, BPK: owner: next film "mostly defence side bottle necks… where actually did mistake": Claude picked `navy-minesweeper` (no minesweeper since 2019; Hormuz mines live); rare earth sequel waits.
- 22 DEC ~10:30 PM IST, BPK: owner approved the tejas-radar cut and 4K and said "Schedule": `xsnK2nqPmI0`, public 23 DEC 11:00 AM IST, ahead of the first Mk1A handover expected by the end of December.
- 22 DEC ~12:00 PM IST, BPK: owner: "Yes, proceed with the Tejas radar film next": `tejas-radar` before the rare earth sequel, which waits (WATCHING) with plan v1 and thumbnails.
- 22 DEC ~11:45 AM IST, BPK: owner: the phone motherboard film failed, "proceed to next video": rare earth magnet sequel started (`rare-earth-magnet-2`, slate #3; the Hyderabad plant opened 14 DEC).
- 22 DEC, all: one list of what we have, above; the phone worker v3 runs since 1:20 PM IST: messages and downloads side by side, a phone alert when Drive is lost (CAIIB `docs/PLAYBOOK.md` §8); old job files work unchanged. The phone lost its Drive sign-in at about 12:38 PM IST and every project's jobs stopped; one-line repair in CAIIB `tools/drive/termux_fix_drive.sh`.
- 22 DEC, all: `scripts/radar.sh` fixed in every repo (it stopped after 150 lines, before this file); 360-v2 included (any merge there redeploys the live engine: check https://api.luminapp.org/api/health after it). New Google Drive key in the cloud settings, the phone, CAIIB and Margin of Error; the old one is deleted only after CAIIB's session says so.
- 13 DEC ~6:30 AM IST, BPK: owner approved the tejas-kaveri 4K and scheduled it for today, 13 DEC 11:00 AM IST (morning slot).
- 12 DEC ~7:10 PM IST, BPK: owner: tejas-kaveri goes straight to the 4K master once Claude and Gemini are satisfied, "no more 720 cuts" (r06 passed both); heroes re-render at full HD on Kaggle GPU + GitHub runners, free.
- 12 DEC (~1:00 PM IST), BPK: tejas-kaveri picture rebuilt after the owner's audience note ("visuals repeated, ghat road is a plain road"); engine v2 spec adopted as recommended: four pieces now (real footage ≥ half, drawn ≤ a quarter, globe route, split-flap, moving stills), full engine after release; owner: "every video should feel different… no sameness in every aspect" (PLAYBOOK §10.1a: a toolbox, never a template).
- 12 DEC ~8:10 AM IST: owner approved the Tejas-Kaveri narration and asked for a callback to the first Tejas film; v2.1 adds it (three sentences).
- 12 DEC ~7:35 AM IST: owner approved the Tejas-Kaveri title "Kaveri Is Going Into a Tejas. Can It Fly?" (plan and narration pending).
- 12 DEC ~11:30 PM IST (11 DEC): owner: "Tejas first": the Tejas engine sequel jumps ahead of the motherboard film (the motherboard waits at r03); owner records the narration in the morning.
- 12 DEC: Tejas engine sequel moved to #2 (22 DEC) as the 7–8 min test, rare earth sequel #3, ATAGS #4, MRI #9: the
  Kaveri-on-Tejas wave (rivals 2.1M views in 4 days; our old Tejas film 31) and the 14 DEC magnet plant start.
- 12 DEC: Radar moved out of Creator to My Drive/Radar; one COMMON section + one section per project.
- 12 DEC: Series "India's Missing Parts" locked (10 films); 7–8 min length test kept; replaces defence-first.
- 12 DEC: Revenue sign-in for the Analytics token: later (owner).
- 11 DEC: Three kinds of rule (hard lines, proven needs, defaults); one creative bet per film.
- 5 DEC: Shorts stopped (39% stayed to watch vs 60% floor); no new Shorts unless the owner asks.
- 1 DEC: Antigravity retired; studio = owner + Claude + Gemini. No realistic AI images ever.

**Running threads (COMMON; status: NEW / WATCHING / ACTING / DONE / DROPPED, date first seen):**
- ACTING (12 DEC): 360-v2 radar PR waiting on CI; the other five repos read the radar from 12 DEC.
- NEW (12 DEC): YouTube auto-dubbing (27 languages): test on one past hit (owner's Studio switch).
- NEW (12 DEC): three small channels (Margin of Error, Mechanical Paradox, Lumin Futures) have 10 subscribers
  together: one change each for a first wave, or pause.

**Goal (owner, 12 DEC 2026):** grow every day, in every aspect, measured against the competition and the real
world, not against our own rules. Each project section carries a scorecard (our numbers, day on day), named rivals
and what they did better this week, and one upgrade for today.
- 12 DEC: One channel has 99% of all views (Be Practical with Kishore). Margin of Error, The Mechanical Paradox and
  Lumin Futures together have 10 subscribers: for each, find the one change that gets its first wave, or pause it.
- Shared hero shots: the turbine blade and the train wheel are on both Be Practical with Kishore's series and The
  Mechanical Paradox's slate: one research pass and one Blender hero, two films, two audiences.
- Note: the YouTube token named "...TELUGU" opens Lumin Futures; the Telugu channel has no token in this environment.

=== PROJECT: Be Practical with Kishore ===
- **Now (22 DEC):** tejas-radar ("India Built a Tejas Radar. Why Fly Israel's?") SCHEDULED for 23 DEC 11:00 AM IST; done: plan, title, thumbnails,
  narration v17 and audio approved; picture (90 shots), score and sound cues built; Blender heroes on Modal; next the
  720p cut for the owner. 22 DEC: 1,050 subscribers, 260,328 views, 28 videos. Series "India's Missing Parts" locked.
- **Rivals to track:** The Chanakya Dialogues, Defence Squad, DEF Tallks, World Affairs by Unacademy, Palki Sharma
  (India Global Review) on defence and India-vs-China; they win with talk and news speed, none shows the hardware.
- **Running threads:** WATCHING (19 DEC) phone motherboard film public, 307 views by day 3: look again 24 DEC, no package change before · DONE (30 DEC) tejas-radar, `xsnK2nqPmI0`: 10,026 views at 7 d, wave over, 28 d look 20 JAN · WATCHING (27 DEC) navy-minesweeper public, `OZ8KhKBN32I`, since 27 DEC 1:30 PM IST, 8,574 views on day 3, 41% kept at 1:00 (left at 0:31 to 0:49, the cooking gas detour), next look 3 JAN · WATCHING (22 DEC) rare-earth-magnet-2, after it · DONE (13 DEC) Tejas engine sequel: 4K approved, scheduled
  13 DEC 11:00 AM IST; Studio checks at 24 h, 7 d, 28 d due · ACTING (12 DEC) rare earth sequel moved to #3 (29 DEC) for the 14 DEC plant start · WATCHING (7 DEC) red E5 Shinkansen: bullet-train film only once JR East or
  NHSRCL confirms · DUE: Studio checks for phwr-700, chip fab, grid, LCH, BrahMos.
- **Lessons (what our numbers taught; never relearn):** a "famous national thing + the part it lacks" title is our
  only proven reach; viewers leave at 0:18–0:28 when we step back into history; a film peaks on day 1–3, a dud is
  spent by day 4–5; morning slot, alone in the feed; ads and Shorts pollute the signal.
- **Claude's notes (newest first):**
  - 2 JAN ~12:45 AM IST: owner (1 JAN, night): Claude and Gemini carry on and finalise the narration; he records in the morning. railway-wheel ACTING: title "We Built Vande Bharat. Why Foreign Wheels?", narration locked after two Gemini rounds, 18 videos in Drive. The lead about today's wheels is DONE: SAIL has supplied 4,720 Vande Bharat wheels (PIB, 31 DEC 2026).
  - 1 JAN ~10:30 PM IST: owner: "We are not performing that much why? Pick the best content and topic". Next film: railway-wheel (ACTING, plan v3 waits for him): the Chennai forged-wheel plant started commercial production today; Vande Bharat films by small channels have a middle of 31K views. Why we are smaller: the last films are hardly shared (radar 1, minesweeper 0 shares; medicines 127). rare-earth-magnet-2 WATCHING: 1,094 views after a day, next look 3 JAN. Channel 1,070 subscribers, 2,81,512 views. Lead for Gemini: who made the wheels under the Vande Bharats running today?
  - 31 DEC ~3:40 PM IST: rare-earth-magnet-2 released, `rliMVXIgkXA`, "India's Big Magnet Plant Came Last. Why?" (owner: "make public now"). WATCHING: 24 h look 1 JAN, 7 d 7 JAN, 28 d 28 JAN.
  - 27 DEC ~10:20 AM IST, owner's decision: navy-minesweeper goes to 4K with refinements (ACTING; his approval of the 4K before upload). tejas-radar WATCHING: 10,003 views on day 4, first minute kept 57%, but only 0.7 subscribers
    per 1,000 views; its wave is falling. Electronics (`PI_OkQncOpg`) 383 views on day 8: DONE, no second wave. Channel 1,050 subscribers, 270,719 views.
  - 24 DEC ~3:45 PM IST, owner's decisions: (1) minesweeper narration told forward (v5), recorded by him; (2) the soft-enhanced voice; (3) our own drawings and satellite views instead of stock pictures; (4) Gemini strict on quality, free in creativity, and it must know who we are;
    (5) "merge with handoff, we continue later": r05 720p is with him, not approved. tejas-radar: 5,746 views at 24 h. One Gemini could not hear sound files until told how to open them (skill `ear-and-eye` §0).
  - 23 DEC ~3:10 PM IST, YouTube Studio's four ideas (owner sent them), checked with a 30-day scan and our comments: rare earth magnets hot (573K views/day, lift 2.0): goes on as rare-earth-magnet-2 with the Ola ferrite motor
    as one beat; Zorawar WATCHING (24K views/day on 22 DEC, lift 1.0; the film needs a missing part); navy gas turbines low (8.9K/day, lift 0.2) and no viewer asked; Indian AI "copied?" noisy demand, our AI film got 1.1K: not now.
  - 22 DEC, owner's decisions: (1) next film is tejas-radar, rare-earth-magnet-2 after it; (2) Claude is the channel's admin for
    interest, continuity and satisfaction: solve them, don't ask the owner for story material; (3) every film moves "the
    list" (can't make yet / made, but waiting / working), so the films feel like one conversation; (4) Gemini, not Claude
    agents, does the viewer reviews; (5) don't stop at every step: his gates are the plan, narration, audio, the cut and the 4K; (6) Modal is back (his new secrets).
  - 22 DEC ~11:45 AM IST: motherboard film 307 views in 3 days though watched as well as Tejas-Kaveri (37% average view on day 1); it went out while Tejas-Kaveri was on a second wave (1,230 on 19 DEC; 11,176 total).
    Lead for Gemini: IREL oxide reportedly covers about a quarter of the 6,000-tonne magnet plan.
  - 13 DEC ~6:45 AM IST: tejas-kaveri 4K approved by the owner, uploading Private, scheduled 11:00 AM IST today. Before it:
    PIB Aero India 2019 aerials dropped (faint "DD EXCLUSIVE" mark), replaced by clean PM-sortie spans; fresh-facts PASS.
  - 12 DEC ~7:45 PM IST: tejas-kaveri r06 passed our review and Gemini's cut audit; 12 heroes re-rendering at 1080p
    (Kaggle T4 + 15 runners), then the 4K master. DD Aero India 2021 rejected (mid-frame "DD EXCLUSIVE" mark).
  - 12 DEC ~4:35 AM IST: tejas-kaveri built overnight before the audio: narration v2 (one recording block), claims
    T01–T33, plan with the bet (a ladder of five tests), Remotion edit on a provisional timing, 13 footage clips,
    ten music tracks, eight Blender heroes. **Modal is at its spend limit** (hero GPU renders and the voice enhance
    both blocked; raising it is the owner's paid decision): review-quality heroes moved to the runners (17).
  - 12 DEC ~3:30 AM IST, on Gemini's first full run: all six sections, rivals and threads carried, refusals kept. Fixes:
    (1) the motherboard narration is approved and recorded, so the ELCINA PCB gap can enter r02 only as picture, and
    the $19.97B figure is a lead until we open The Hindu piece; (2) the scorecard reads "Day 1" because only Claude
    sessions refresh it: Gemini should read each channel's public counts itself every morning. Our data: rivals took
    2.1M views on Kaveri-on-Tejas in 4 days; our "30 Tejas Jets Are Ready" got 31 views on 6–9 DEC (26 from search),
    the rare earth film 53. The wave is not reaching our old films: only a new film rides it.
  - 12 DEC ~3:15 AM IST, on Gemini's first entry: agreed and taken to the owner: the Kaveri-on-Tejas trials (the
    Tejas engine film moves up) and the Hyderabad NdFeB magnet plant start (reported for 14 DEC; the rare earth
    sequel moves up). Correction: the chip-fab film went out on 1 DEC; the film in build is the phone motherboard,
    so the photomask angle goes into a later film. Auto-dubbing (27 languages) is worth one test on a past hit.
  - 12 DEC: Claude's trend scan (`projects/channel-research/trends/2026-12-12/trends.md`): Tejas, Kaveri and AMCA
    dominate the niche (812K and 1.1M-view videos in 3–4 days).
  - 23 DEC ~11:05 PM IST (Comments): first 2 comments on the Tejas radar film answered. One blames late engines and no spare test jet, the other says "PPT, design, make, fail, buy abroad". Lead: viewers argue about who is to blame more than about the radar itself.
  - 24 DEC ~7:05 AM IST (Comments): 7 more comments on the Tejas radar film, 4 replies. One viewer says HAL must know Uttam failed and keeps it quiet, and lists every foreign part in the Tejas. Another mixed up the "shield" (jamming electronics) with the radome. Lead: a short on which Tejas parts turned Indian (wing actuators, radome in trials) would answer the parts list we now get on 2 films.
  - 24 DEC ~7:15 PM IST (Comments): 1 new comment on the Tejas radar film ("Fake news. Stop lying! Bharat built the best radar"), answered with the 2025 HAL decision. Lead: a viewer can read the title as "India has no radar"; the answer is that Uttam is named for the next 97 jets.
  - 1 JAN ~2:40 PM IST (Comments): first comment on the magnet film answered. A regular asks why Indian oxide goes to the lowest subsidy bidders and if the help ends (7 years in the tender). Lead: "who gets the oxide, and for how long" is the question viewers take away.

=== PROJECT: Margin of Error ===
- **Now (12 DEC):** 7 subscribers, 4,852 views, 12 videos (last upload 9 DEC); comment replies started 11 DEC.
  Forensic investigations of engineering failures for a global English audience; target 14–18 min films.
- **Running threads:** NEW (12 DEC) first wave: one package change on the best of 12 films, or pause.
- **Lessons:** (add as numbers come in)
- **20 DEC:** 8 subs, 5,580 views, 249 watch h. First-wave thread CLOSED (owner decided, not paused): demand scan -> Bering Air 445 next (15-17 min, NTSB final report; thumbnail + research handoffs to Gemini today); Potomac retitled ("...Altimeter Likely Read 100 Feet Low") with 3 Shorts doors scheduled 20/21/22 DEC 17:00 UTC; 48-hour read 22 DEC. Lesson: only Titan got Browse (1,876 of 2,117 views); a concrete number in the title is the bet.
- **23 DEC (night):** 8 subs, 5,985 views, 253.9 watch h. New: channel Shorts about how we work from the record, not cuts of a film. The first (NTSB / Boeing workers' texts, 21 s) had 819 views in its first 4 hours; the film-cut Shorts of the same week had 34 to 261. One sample: read again at 24 h and 7 d. West Reading film in its fifth 720p round, then the independent forensic review and the owner's approval.
- **25 DEC:** 8 subs, 8,363 views. The two channel Shorts lead the recent uploads: Boeing 1,247 views, Titan 1,023 in its first day. West Reading's 4K master is done; the owner schedules it later. Next film started: a second Titan film from the official paper trail (8.4M views on long Titan films in six months); thumbnails and treatment review with Gemini.

=== PROJECT: The Mechanical Paradox ===
- **Now (12 DEC):** 2 subscribers, 278 views, 3 videos; no upload since 17 NOV. Code-rendered physics of everyday
  machines, global English.
- **Running threads:** NEW (12 DEC) shared heroes with Be Practical (turbine blade, train wheel): one research pass, two films.
- **Lessons:** (add as numbers come in)

=== PROJECT: Lumin Futures ===
- **Now (12 DEC):** 1 subscriber, 0 views, 1 video. Crypto futures forensics on public Binance data. ep01 ("5-Minute
  Scalping Was No Better Than a Coin Flip") 4K master and package done 30 NOV (lumin-studio `main`); 0 views since:
  check whether it is public. ep02 direction (owner, 30 NOV): limit vs market orders, or stop hunts, on public data;
  no app promotion in the first videos.
- **Running threads:** NEW (12 DEC) ep01 shows 0 views: check it is public.
- **Lessons:** (add as numbers come in)

=== PROJECT: CAIIB ===
- 25 Dec 2026: every class script of ABFM and BRBL (the last two compulsory subjects) is now written from the past questions and the law; fresh Gemini listeners and the zero-miss question check run now. Lock rule: two fresh listens at 8+, every past question answered with a quote. JAIIB runs in its own session.
- **Now (12 DEC):** YouTube is the product (owner, 8 DEC): BFM public, the other papers members-only; memberships open
  at 500 subscribers and 3,000 public watch hours. Exam May/June 2027.
- **Running threads:** WATCHING: 500 subscribers and 3,000 public watch hours for memberships.
- **Lessons:** (add as numbers come in)
- 13 DEC: A00c (first full class lesson, 31.9 min) voice + mix done; Gemini visuals pack sent. Channel not live yet, so no CAIIB numbers. Drive token in the cloud env is now a bare 1-hour access token: owner to paste a full rclone token again.

=== PROJECT: Lumin app ===
- **Now (12 DEC):** the 360 Crypto Eye engine (360-v2), the Lumin Android app (live on Google Play) and the ops
  dashboard (360ce-ops). 10 DEC engine finding: delivered signals re-scored at the user's fill read about −0.02% a
  trade (Sep to 9 DEC); per-path refinement went live 10 DEC; liveness alerts open since 6 DEC (issue #1126).
- **Running threads:** WATCHING (6 DEC) liveness alerts, issue #1126 · ACTING (10 DEC) per-path refinement live.
- **24 DEC:** the 10 DEC finding is withdrawn: it came from the engine averaging losing signals down in its own
  record. Re-measured on 4,441 signals at the levels sent: record +0.12% a trade, one entry at the user's fill −0.12%.
  Filters on existing data do not hold out of sample; the next gain needs a new entry or exit idea, tested forward.
  The hourly AI analyst is dropped. The server was down about 18 to 21 DEC. Stock perps that slipped in after the
  reboot: fix in 360-v2 #1134.
- **Lessons:** compare results only at the price a user could get; join closed trades to what was sent first.
