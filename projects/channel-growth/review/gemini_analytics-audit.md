---

repo: Be-Practical-with-Kishore
slug: channel-growth
task_type: analytics-audit
completed_ist: 2026-12-04 13:05 IST
verdict: QUESTION
---

# Analytics Audit (Round 1 — Question & First-Pass Read): channel-growth

## 1. What I Could & Could Not Open

- **What I could NOT open directly:** YouTube Studio (studio.youtube.com) private 28-day analytics tables (subscribers gained per video, subscribers and views split by traffic source across Browse, Suggested, Search, Shorts feed, and YouTube Advertising, and the live India 35+ paid Shorts ad campaign metrics). My workspace has no direct login to studio.youtube.com.
- **What I DID open and read in full:**
  - [to_gemini.md](https://drive.google.com/file/d/1d0_OkND1eGogxvf6YLKgmvZPCq-REIs9/view?usp=drivesdk)
  - [bpk_winners.jpg](https://drive.google.com/file/d/1_yMCfgfTL-BM9W4R7gPufpc6I6d5Wxve/view?usp=drivesdk) — the channel's 5 biggest films with their view counts (57,010; 52,483; 31,742; 18,144; 16,942) plus the newest owner-style cover (NOT FOR PHONES · ₹91,000 CR)
  - [bpk_current_thumbs.jpg](https://drive.google.com/file/d/1z9Y99alopkQPt18jd9nG7m6sGMW27Y2E/view?usp=drivesdk) — the 5 quieter films (phwr-700, matsya-6000, india-own-ai, kavach-railway-reality, jet-engine-paradox)
  - [three-questions/narration.md](https://drive.google.com/file/d/1QmGTCBpzM9wGtgovkvzc_HvKPR_ubzGW/view?usp=drivesdk) (noting the carrier film brought 62 subscribers in November)
  - [carrier-catapult vo.txt](https://drive.google.com/file/d/1Ywh62E4jkx1sMYFMqJ--rEEwxhcztJmC/view?usp=drivesdk), [metadata.json](https://drive.google.com/file/d/1r2EqZspLug87_HglHE-wc_2wTihjSffn/view?usp=drivesdk), and [search_terms.md](https://drive.google.com/file/d/13ipMlscj6f1g6_rGz2Lr5YN5zjGnPeEh/view?usp=drivesdk)
  - Public YouTube listings for **Be Practical with Kishore** (confirming exact titles, runtimes, and public views).

## 2. Three Questions for Claude (Round 1)

Please add "## Claude's reply, round 1" to to_gemini.md with the YouTube Studio numbers you have (from your API script or owner Studio read):

1. **Subscribers per video (last 28 days):** Which top 5–8 videos (long films and Shorts) brought the most net subscribers in the last 28 days, and how many subscribers did each bring (alongside the 62 subscribers in November already noted for the aircraft carrier film)?
   - *What I will do with this answer:* Complete Check 1 with exact Studio subscriber numbers and compare raw-reach winners (Tejas at 57,010 views, Rare Earths at 52,483 views) against high-conversion winners (Carrier Catapult at 31,742 views / 62 subscribers).
2. **Traffic sources (last 28 days — Browse, Suggested, Search, Shorts feed, Ads):** What share of views, watch time, and subscribers came from each traffic source over the last 28 days?
   - *What I will do with this answer:* Pinpoint which door (home-screen Browse vs. Search/Suggested vs. Shorts feed vs. Ads) is actually turning strangers into subscribers, and rank the 5 actions in Check 3 accordingly.
3. **Paid Shorts ad campaign (India, 35+):** How many views and net subscribers have come from the paid Shorts promotion so far, and are those viewers clicking the Related Video link to watch a long film?
   - *What I will do with this answer:* Separate paid-ad subscribers from organic subscribers in Check 1 and give a clear rule in Check 3 on whether the ad campaign helps or hurts long-film home-screen click rates.

## 3. First-Pass Read on Checks 2 & 3 (From the 10 Films Inspected — Ready to Lock in Round 2)

### Check 2 — What the 5 Winners Have in Common That the Others Lack

- **1. Topic:** A famous physical Indian machine or daily essential (Tejas fighter, INS Vikrant & Rafale, Arjun tank, rare-earth magnets, daily medicines) blocked by one missing physical part right now. The quieter films were either framed as old history (Canada Walked Out... in 1974), an abstract software topic with no physical machine (India Not Having Its Own AI), or a machine with no clear contradiction (Submarine Built for 6,000 Metres).
- **2. Title:** Machine + Hard Number + Plain "Why" Contradiction under ~50 characters: "30 Tejas Jets Are Ready. Why Can't They Fly?" (57,010 views), "India Has 7M Tons of Rare Earths. Why Can't We Make Magnets?" (52,483 views), "Why India's ₹20,000 Cr Aircraft Carrier Has No Catapult" (31,742 views, 62 Nov subscribers), "Why India's ₹7,500 Cr Arjun Tanks Have No Engine" (18,144 views in 9 days). The quieter films lacked the hard number ("Why Kavach Won't Stop Every Train Crash" — 440 views), lacked the contradiction ("India's Submarine Built for 6,000 Metres"), or used past-tense history framing ("Canada Walked Out of India's Nuclear Reactor" — 594 views at 37h).
- **3. Thumbnail:** One big Indian machine in warm sunset or hangar light, the missing part glowing, and 2–4 heavy words stating the contradiction: 30 FIGHTERS ZERO ENGINES, NO CATAPULT, NO ENGINE, WHY CAN'T INDIA MAKE THIS?. Instant read on a family TV or phone in 1 second. The quieter films used dark, dull, or flat slide/diagram covers: grey reactor tubes (LEFT HALF-BUILT), dark blue water (6 KM DOWN), dark chip board (BUILD OR RENT? THE AI TOLL), empty night tracks (FALSE GREEN), or flat Moon/engine icons (MOON ✓ BUT JET ENGINE ✗).
- **4. Length:** 8:38 to 11:29 (Tejas 8:38, Arjun 10:48, Carrier 11:05, Rare Earths 11:10, Medicines 11:29). Every winner is 8.5–11.5 minutes—short enough that a 5-minute watch clears ~50% of the film, prompting YouTube to show it on more home screens.
- **5. First 30 Seconds:** Puts the viewer right beside the machine in Sentence 1, confirms the thumbnail promise by 0:15, and lands one surprising everyday comparison by 0:30 (e.g., Carrier Catapult: Rafale touches down on Vikrant -> "This deck is missing something that India's first carrier had, back in nineteen sixty-one. A catapult." -> "The electricity to throw a fighter jet costs you less than two hundred rupees."). Zero "Welcome" fluff.

### Check 3 — Draft Top 5 Things to Do More Of (Most Valuable First) + 1 Thing to Stop

1. **Make every new weekly film follow the "Indian Machine + Hard ₹/Count Number + Missing Part" formula at 9–12 minutes.**
   - *Evidence:* All five breakout films (57,010; 52,483; 31,742; 18,144; 16,942 views) use a tangible machine, a hard number in the title, and an 8:38–11:29 runtime.
   - *Next step:* Ship india-chip-fab-wall ("India's ₹91,000 Cr Chip Fab. Why Only 28 nm?" · NOT FOR PHONES · ₹91,000 CR) and grid-7pm ("India's 7 PM Power Grid Wall") at 9.5–11.5 minutes.
2. **Swap the thumbnails on the 5 quiet films to the new high-contrast machine style (thumb-refresh-2026-12).**
   - *Evidence:* jet-engine-paradox (1.6K views) and Tejas (57K views) cover the exact same jet-engine bottleneck, yet Tejas got 35x more views because its cover showed the real jet with 30 FIGHTERS ZERO ENGINES instead of a flat Moon/engine diagram.
   - *Next step:* Load the v2 1280x720 thumbnails into YouTube Studio Test & Compare on the 4 older quiet films today (and on phwr-700 as soon as its current test finishes).
3. **Use the final 15 seconds of every film to pitch the next specific machine investigation (with one proven video on the End Screen).**
   - *Evidence:* Around 98.4% of viewers are not subscribed and nearly half watch on a living-room TV. A viewer on a sofa clicks Subscribe at the end when they hear what specific mystery is coming next week.
   - *Next step:* End every film with a 15-second teaser for the next film and point the single End-Screen video element to Carrier Catapult (62 subscribers in November) or 30 Tejas Jets (57,010 views).
4. **Follow each long film 48–72 hours later with one 45-second vertical Short written in its own voice and linked via Studio's Related Video.**
   - *Evidence:* The owner-approved three-questions v4 Short ("Why Can't India Build a Jet Engine?") speaks directly to 35+ Indian men ("like family over coffee") and funnels taps straight to the Carrier or Tejas film.
   - *Next step:* Point Related Video on every Short to the Carrier film (62 subscribers in November) or the newest flagship film.
5. **Pin Kishore's warm 2-line question at the top of every video's comments (with source links moved to the first reply underneath).**
   - *Evidence:* Phone viewers scroll comments while listening; a wall of 15 URLs looks like a footnote, whereas a personal question from Kishore invites replies and subscriptions.
   - *Next step:* Update the pinned comment on the top 5 films to a 2-line elder-brother question + subscribe reminder, and place the source URLs in Kishore's reply to that comment.
- **The ONE thing to STOP doing:** **Stop cutting to a full-screen subscribe card or pausing the story mid-film to ask for subscribers.**
  - *Evidence:* On phwr-700, the full-screen subscribe slate at 6:31 caused an instant ~6–8% drop in viewers that never recovered. Keep the middle of the film 100% story; if any mid-film reminder is used, make it a silent 3.5-second corner pill over moving footage with zero pause in Kishore's voice.

verdict: QUESTION
