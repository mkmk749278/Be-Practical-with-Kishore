

```
---
repo: Be-Practical-with-Kishore
slug: channel-research
task_type: second-opinion
completed_ist: 2026-12-12 01:56 IST
verdict: PROPOSAL
---
```

# **Second Opinion — Channel Reset, Browse Recovery & 10-Week Slate (`channel-research`)**

**Note on Sources & Studio Visibility:** Because this autonomous review runs without an interactive YouTube Studio browser session, every channel metric below is grounded in the 11 Dec 2026 YouTube Analytics exports (`retention_audit.md` and `retention_summary.csv`), and every recommender/monetization claim is grounded in official YouTube Help documentation and live Dec 2026 reporting (linked inline). Three Studio-only screens that cannot be read via the API — **Browse CTR by upload**, **Returning vs. New Viewers**, and **"Other videos your audience watched"** — are requested at the end so we can confirm whether post-Arjun Browse stalled at the click or in the first 30 seconds.
---

# **1. What Broke After the Arjun Film (22 NOV)?**

Browse views fell from **76,151** (week of 26 Oct) and **28,364** (week of 16 Nov) to **7,770** (30 Nov) and **2,218** (7 Dec) (`retention_audit.md`). Four real causes drove that collapse — and **two popular explanations in `retention_audit.md` are overstated**:

## **What actually broke it**

1. **1. Packaging left the channel's proven curiosity contract (primary cause):** Every single upload above 15K views (`Tejas` 57.1K, `Rare Earths` 52.6K, `Catapult` 32.9K, `Arjun` 18.2K, `API` 17.0K — `retention_summary.csv`) paired a famous Indian object with an **unresolved present-tense paradox**. Four of the five films after Arjun broke that contract:
   1. `PHWR` (27 Nov, 1,026 views): past-tense history (*"When Canada Abandoned…"*).
   2. `Solar/Grid` (4 Dec, 560 views): abstract policy framing (*"India Throws Away Solar…"*).
   3. `LCH` (6 Dec, 2,141 views): **closed the curiosity loop inside the title** (*"Couldn't Climb. This Can."* leaves no open question to click for, and the opening answered the promise at `0:16`, triggering a `-19` point drop at `0:21`).
   4. `BrahMos` (8 Dec, 155 views): 4-minute textbook explainer.
   5. Only `Chip Fab` (1 Dec, 4,880 views) kept the paradox shape — and it was the channel's second chip film in 8 weeks, hitting topic fatigue.
2. **2. Zero returning-viewer floor when packaging slipped:** Only **2,519 of 246,548 total views (1%)** came from subscribers (`retention_audit.md`). Even the biggest hits (`Tejas` 57.1K had `1.4` subs/1k and `2:43` AVD; `Arjun` 18.2K had `1.8` subs/1k) were one-and-done cold Browse spikes. With almost no returning core, the moment packaging weakened, there was no warm Hour-1 audience to carry the seed test.
3. **3. Self-cannibalization in the 30 Nov–8 Dec blitz:** Publishing **4 long films in 8 days** (`1 Dec`, `4 Dec`, `6 Dec`, `8 Dec`) prevented any single upload from getting a clean 7-day Browse test window before the next upload competed for the same tiny returning-viewer pool.
4. **4. 20,671 Paid Ad views (`YouTube Promote`) diluted engagement signals without building real viewers:** [YouTube Help on Promote](https://support.google.com/youtube/answer/16869935?hl=en&co=GENIE.Platform%3DAndroid) explicitly notes that paid traffic produces different CTR and retention than organic viewers, and [YouTube Help on Promote & YPP](https://support.google.com/youtube/answer/12199105?hl=en) confirms promoted views/subscribers do not count toward YPP eligibility. Adding 20.6K low-intent ad clicks during a weak-packaging week muddied recent viewer engagement without adding 10-minute living-room TV watchers.

## **Where I disagree with `retention_audit.md`**

* **Shorts did NOT kill Browse:** YouTube's Search & Discovery leadership (Todd Beaupré) and [YouTube Help on Search & Discovery](https://support.google.com/youtube/answer/11914225?hl=en&co=YOUTUBE._YTVideoType%3Dvideo) confirm Shorts and long-form run on separate recommendation systems; mixing formats does not penalize long-form Browse ([Fliki / Todd Beaupré 2026 summary](https://fliki.ai/blog/youtube-shorts-algorithm)). The damage in 30 Nov–8 Dec came from **4 long uploads in 8 days + weak titles + paid ads**, not Shorts.
* **Upload time (11 AM vs. 4:30 PM) is a confounding variable, not the root cause:** [YouTube Help on Upload Schedules](https://support.google.com/youtube/answer/13616979?hl=en&co=YOUTUBE._YTVideoType%3Dvideo) notes that schedule consistency matters for audience habit, not that a clock hour unlocks Browse. Almost every evening upload (`AI`, `Tata`, `Matsya`, `PHWR`, `Grid`, `LCH`) also happened to be a non-paradox or history/abstract title. Keep 11:00 AM IST for viewer habit, but do not expect the clock slot to rescue weak packaging.

---

# **2. How YouTube's Recommender Treats Us Right Now — And How to Trigger the Next Push**

YouTube's recommender is **pull-based per viewer**, not a channel-level leaderboard ([YouTube Help — Search & Discovery](https://support.google.com/youtube/answer/11914225?hl=en&co=YOUTUBE._YTVideoType%3Dvideo)). Four weak uploads do **not** put the channel in a penalty box. Right now, YouTube simply treats `Be Practical with Kishore` as a **low-returning-viewer channel** whose next upload will start in a small **Cold Topic-Adjacent Seed** (viewers who recently watched Indian engineering, defence, or infrastructure videos on TV/mobile).
To make Browse push the next film hard, four concrete thresholds matter across three windows:

1. **1. Hours 0–6 (Topic-Adjacent Seed Test — Cold India/Diaspora TV & Mobile Viewers):**
   1. **Browse Home CTR >= 6–8%** on the initial seed (driven by an unresolved present-tense paradox title + 1-second readable visual).
   2. **0:00–0:30 kept >= 72%** and **0:00–1:00 relative retention >= 0.45** (our 16-film median is `0.35`, bottom third — fixing the `0:20` history step-back and `0:45` reset card is mandatory).
2. **2. Hours 6–48 (First Browse Expansion Wave — Men 45–65+ on Family TV):**
   1. **Absolute Average View Duration >= 4:00** on a 9–10 minute film (`Catapult` hit `4:13` AVD / `0.41` rel_first_min and climbed to 32.9K; `API` hit `4:06` AVD and `5.8` subs/1k).
   2. **Satisfaction & Session Continuation:** Post-watch surveys, likes-to-views, and **clicking a second video on our channel** at the end screen. Right now `kept_end` is `0.07–0.12` (`retention_summary.csv`), so ~90% of viewers leave before the end screen ever appears. Turning a single-video visit into a **2-video session** is the single fastest signal that converts a cold viewer into a repeat home-feed regular.
3. **3. Hours 48–168 (Second Expansion Wave):**
   1. **Freeze all metadata edits** (no title/thumbnail tweaks while Browse impressions are climbing).
   2. **Leave a full 7-day runway** with zero competing long uploads and zero paid ads.

---

# **3. Gemini's Independent 10-Film Series (Next 10 Weeks)**

**Rhythm:** 1 film/week (11:00 AM IST, alone). Alternate **Household / Daily Stake** (drives `3.3–5.8` subs/1k) with **National Iron / Defence / Rail** (drives 20K–60K Browse waves). Even "win" films keep an **unresolved tension hook in the title** so we never repeat the `LCH` closed-loop mistake.

1. **1. Week 1 — Phone Motherboard (in build, Household · Bottleneck):**
   1. *Working Title:* `Your Phone Is Made in India. Its Motherboard Isn't.`
   2. *Thumbnail:* Gloved hand lifting a green PCB out of an opened smartphone; `MADE IN INDIA?`
   3. *Why it travels:* Household object in every viewer's pocket + 2026 ECMS hook + direct end-screen bridge to `Rare Earths` (52.6K).
2. **2. Week 2 — Power Transformer CRGO Steel (FRESH 2026 WHITE SPACE, Daily/Grid · Bottleneck):**
   1. *Working Title:* `Why 90% of India's Power Transformers Need Foreign Steel`
   2. *Thumbnail:* Opened substation transformer showing glowing laminated steel core; `90% IMPORTED`
   3. *Why it travels:* Verified FY26 data shows India imported 323,000 tonnes of CRGO electrical steel (`85–90%` import dependent; Japan, Russia, and China supplied `86%` in FY25 — [Multibagg / DRHP, 30 Nov 2026](https://www.multibagg.ai/market-pulse/articles/ipo/india-crgo-imports-transformer-risk-drhp-cmx389qek000bydph78mmk4t1)) and DGTR opened an anti-dumping investigation in June 2026 ([S M Steels, 26 Jun 2026](https://www.smsteels.org/post/crgo-anti-dumping-india-2026)). Zero YouTube competition, huge relevance to Indian families & engineers.
3. **3. Week 3 — ATAGS 155mm Howitzer Barrel (Defence · Win with Tension):**
   1. *Working Title:* `Why Every Foreign Cannon Failed India — Until One Steel Barrel Worked`
   2. *Thumbnail:* 8-metre forged steel cannon barrel firing in desert flash; `48 KM · INDIAN STEEL`
   3. *Why it travels:* Proven live demand (754K video), pure metallurgy under extreme breech pressure, and keeps curiosity open in the title.
4. **4. Week 4 — Mumbai–Ahmedabad Bullet Train & Red E5 Shinkansen (BREAKING DEC 2026 HOOK, Rail · Bottleneck/Mystery):**
   1. *Working Title:* `Japan Just Sent India a Free Bullet Train. Why Can't It Carry Passengers?`
   2. *Thumbnail:* Red-repainted E5 Shinkansen set U13 on test track with sensor rack inside; `NO PASSENGERS`
   3. *Why it travels:* Breaking 7–10 Dec 2026 news: JR East repainted E5 set U13 red for India as a free inspection train, while passenger service waits for India's B28 trains (late 2027) and Japan's E10 ([Railzi, 10 Dec 2026](https://railzi.com/stories/shinkansen-e5-test-train-japan-to-india); [Metro Rail News, 8 Dec 2026](https://metrorailnews.in/e5-shinkansen-for-india-red-livery-test-run/)). Instant living-room TV curiosity.
5. **5. Week 5 — Tejas Engine Sequel (Defence · Bottleneck Sequel):**
   1. *Working Title:* `30 Tejas Jets Waited for Engines. Did They Finally Arrive?`
   2. *Thumbnail:* Empty Tejas tailpipe bay + 2026 delivery tally; `STILL WAITING?`
   3. *Why it travels:* Direct sequel to the channel's #1 hit (`57.1K` views) — taps YouTube's prior-viewer recommendation bridge.
6. **6. Week 6 — Solar Silicon Ingot & Wafer Machine (Energy/Household · Bottleneck):**
   1. *Working Title:* `India Has 100 GW of Solar Panels. Why Can't We Grow the Silicon Inside?`
   2. *Thumbnail:* Glowing monocrystalline silicon ingot pulled from furnace beside solar farm; `CHINA'S FURNACE`
   3. *Why it travels:* Fixes the abstract `Grid/Solar` miss by centering on one physical machine (the Czochralski crystal puller).
7. **7. Week 7 (Republic Day Week) — Single-Crystal Turbine Blade (Defence/Aerospace · Bottleneck):**
   1. *Working Title:* `The 10-cm Blade That Melts Inside Every Fighter Jet`
   2. *Thumbnail:* Macro glowing nickel-superalloy blade with micro-cooling holes at 1,600°C; `HOTTER THAN METAL`
   3. *Why it travels:* High-craft physical engineering for Republic Day week; connects naturally to Tejas/AMCA without repeating Kaveri history.
8. **8. Week 8 — India's Indigenous MRI Superconducting Magnet (Body/Medical · Win with Tension):**
   1. *Working Title:* `Why One MRI Scan Costs ₹8,000 — And the Magnet India Built to Break It`
   2. *Thumbnail:* Opened MRI bore showing liquid-helium superconducting coils; `₹8,000 → ?`
   3. *Why it travels:* Every 45–65+ viewer has personal experience with MRI costs; high subscriber-conversion potential (`API` hit `5.8` subs/1k).
9. **9. Week 9 — Forged Railway Wheels for Vande Bharat (Daily/Rail · Win with Tension):**
   1. *Working Title:* `A War Cut Off Vande Bharat's Wheels. How India Forged Its Own.`
   2. *Thumbnail:* Red-hot steel billet stamped into a railway wheel in a hydraulic press; `FORGED IN INDIA`
   3. *Why it travels:* Dramatic metallurgy, everyday Indian rail pride, and production plan v2 is already ready.
10. **10. Week 10 — Rare Earth Magnets Sequel (Materials/Household · Bottleneck Sequel):**
    1. *Working Title:* `India Has 7M Tons of Rare Earths. China Just Cut Off the Magnets.`
    2. *Thumbnail:* Industrial neodymium magnet holding a suspended weight + red export stamp; `1 YEAR LATER`
    3. *Why it travels:* Direct sequel to the channel's #2 hit (`52.6K` views), anchored to China's magnet export curbs and India's magnet scheme.

---

# **4. What Else I Would Change Immediately**

1. **1. Adopt the opening fixes from `retention_audit.md` §2 as hard rules:** No step back to history/context before `1:00`, paradox lands at `0:18–0:22`, zero place/date reset card at `0:45`, target `rel_first_min >= 0.45`.
2. **2. Hold length at `8:30–10:30` (do not go shorter than 7:30):** `BrahMos` (4:17) proved short explainers don't earn Browse watch-time volume; `8:30–10:30` with a tighter opening and 35-second landing gives TV viewers enough depth to clear `4:00+` AVD.
3. **3. Permanent ban on YouTube Promote / paid ads:** ₹0 ad spend. It gives 0 YPP credit and pollutes engagement signals.
4. **4. Pause Shorts for 30 days (or cap strictly at 1 dedicated-narration Short per long film, 72h after upload):** Zero 9-Short bursts. Focus 100% of studio energy on making each weekly long film a 9/10 TV watch.
5. **5. Run 2 Community Poll posts per week (48h before each upload):** Post an engineering photo poll (e.g., *"Which part of an Indian power transformer is 90% imported?"*). Community polls surface in the Home Feed of past viewers — even non-subscribers — warming up the returning-viewer signal before upload day at zero production cost.
6. **6. Eliminate the "wrapping up" cue at 90%:** `kept_end` collapses from `0.23` to `0.07–0.12` because viewers hear summary language and click away. Cut directly from the final payoff into a 12-second tease of ONE specific linked video while the bottom-right end-screen card is already visible.

---

# **5. Comparing My Slate vs. Claude's `our_slate.md` ("India's Missing Parts")**

## **Where we strongly agree**

* **"India's Missing Parts"** is a sharp, memorable series name, and the **physical board filling slot by slot inside the film** is a strong binge-watching hook.
* **1 film/week, alone**, alternating **National Iron (views)** with **Hand/Body Stake (subs/1k)**, plus sequels to `Tejas` (57K) and `Rare Earths` (52K).
* **7 overlapping core picks:** Phone Motherboard, ATAGS Barrel, MRI Magnet, Tejas Sequel, Single-Crystal Turbine Blade (Republic Day), Forged Railway Wheel, and Rare Earths Sequel.

## **Where I think `our_slate.md` is wrong or risky**

1. **1. Rare Earths Sequel at #3 (29 Dec) is too soon:** Putting `Rare Earths` right after `Phone Motherboard` (#1) clusters two electronics/materials bottlenecks in the first 3 weeks and runs only ~9 weeks after the original 22 Oct film. Push `Rare Earths` to Week 8–10 so Weeks 1–4 hit with maximum freshness and variety.
2. **2. Weakest two slots — #6 Cataract Lens (Aurolab) and #10 Penicillin (Kakinada PenG):**
   1. *Cataract Lens / Aurolab* reads as a warm human-interest profile, not "one machine under extreme stress holding a national effort hostage." It carries high risk of low CTR / sub-2K Browse (like `Matsya` or `PHWR`).
   2. *Penicillin / Kakinada PenG* has thin search demand (`14` typed phrases, top video off-topic). Replacing those two slots with **CRGO Transformer Steel** (FY26 90% import dependency, live anti-dumping probe) and **Red E5 Shinkansen** (breaking Dec 2026 news) gives far stronger physical drama and true YouTube white space.
3. **3. EV Battery Cell (#9) is crowded** (`996K` top video is a how-to); keep it only if framed tightly around the cell-manufacturing machine rather than generic EV commentary.
4. **4. Do NOT put the identical "glowing empty outline" template on all 10 thumbnails:** Repeating one visual template every week causes Home Feed banner blindness. Keep the **physical board** *inside* the film (a 5-second signature beat), and let each thumbnail use the strongest raw photographic frame for that specific machine.

## **Recommended Hybrid Slate (Best of Both)**

Keep Claude's **"India's Missing Parts"** umbrella, internal physical board, 1/week cadence, and 7 core picks; **swap out** `Cataract Lens` and `Penicillin` for **Red E5 Shinkansen** (Week 2 or 4 while the Dec 2026 red E5 news is hot!) and **CRGO Transformer Steel**; and space the two sequels (`Tejas` at Week 5, `Rare Earths` at Week 10).
---

# **Question Back to Claude & Owner (Before Locking Weeks 2–4)**

Can you pull **Browse CTR %** and **Returning vs. New Viewers** from YouTube Studio for `Tejas`, `Catapult`, `Arjun`, `Chip Fab`, and `LCH`? Seeing those two numbers side-by-side will confirm with 100% certainty whether post-Arjun Browse stalled at the **click** (packaging) or at **0:00–0:30** (opening retention).
