---

## repo: Be-Practical-with-Kishore slug: railway-wheel version: v1 rounds: 2 verdict: PASS completed_ist: 2027-01-01 23:35 IST

Reviewer: Gemini 4 · Model: not known

> **Decision summary:** `lines_v1.txt` is already strong in structure and fairness (especially the idli-vs-chapati explanation and the Sudhanshu Mani / railway officer balance), so I kept the spine intact. Round 1 flagged six real faults: "and then" transitions in the second half, a logic slip in `N103` ("only one stove" right after naming both Durgapur and Raebareli), insider phrasing in `N125` ("You know our running list") that confuses first-time viewers, a slightly off recap phrase in `N085` ("stopped the truck"), a repeated "he says" in `N039`, and a few written-sounding phrases (`N045`, `N105`). All are fixed in the `edits` block and verified in Round 2.

---

# Part A · Viewer Loop (`be-practical-viewer-loop`)

## 1. Score Table (Round 1 → Round 2)

| Viewer | Round | Opening | Clarity | Flow | Feeling | Trust | Ending | Satisfaction | Verdict / Gate |
| :---- | :---- | ----: | ----: | ----: | ----: | ----: | ----: | ----: | :---- |
| **Rajan** (67, retired PSU engineer, Pune, TV) | R1 | 8 | 8 | 7 | 8 | 8 | 7 | 8 | Stays; catches "one stove" slip at `N103` and wonders about `N125` list |
| **Rajan** (67, Pune, TV) | R2 | 8 | 9 | 8 | 8 | 9 | 8 | 8 | **PASS** — stays to end, likely shares with family |
| **Venkatesh** (58, former bank officer, Dubai, TV) | R1 | 8 | 8 | 7 | 7 | 8 | 7 | 7 | Stays; dips at `N067–N085` ("and then" stack) and `N125` |
| **Venkatesh** (58, Dubai, TV) | R2 | 8 | 8 | 8 | 8 | 8 | 8 | 8 | **PASS** — stays; the 256-vs-80,000 commercial logic lands cleanly |
| **Arun** (34, IT support, Nagpur, phone in bed) | R1 | 8 | 7 | 7 | 7 | 8 | 7 | 7 | Tempted to swipe at `N085` ("Let me join the pieces") and `N105` |
| **Arun** (34, Nagpur, phone) | R2 | 8 | 8 | 8 | 7 | 8 | 8 | 8 | **PASS** — tighter bridges keep thumb off screen |
| **Meena** (41, homemaker/teacher, Indore, 2:00 gate) | R1 | 8 | 9 | 8 | 8 | 8 | — | — | Passes 2:00 gate easily (elephants on coin + idli/chapati hooks her) |
| **Meena** (41, Indore, 2:00 gate) | R2 | 8 | 9 | 8 | 8 | 8 | — | — | **PASS** (2:00 gate) |

- **Shared exits (Round 1):**
  1. `04:55–06:20` (`N067–N085`): Three consecutive "and then" additions (Ukraine war → LHB Chinese wheels → ₹900 Cr bill → classroom recap) made Arun's thumb hover and slowed Venkatesh.
  2. `07:50` (`N103–N105`): "Only one stove" contradicted Durgapur + Raebareli just named, making Rajan pause and distrust the tight logic.
  3. `09:35` (`N125`): "You know our running list" broke immersion for all three first-time viewers.
- **Time to first reward:** `0:20` (`N005` — the Sudhanshu Mani paradox) and `1:22` (`N017` — "Two elephants, on a coin"). Fast enough to beat the 0:30 drop-off.
- **Spare 30 seconds:** None needed to cut; pacing is already tight (~1,420 words ≈ 9.5–10 min at calm narration speed). The only slack was in the teacher-like recap (`N085`) and presenter bridge (`N105`), both tightened in Round 2.

## 2. Takeaway Check (`takeaway_v1.txt` — Blind Single-Listen)

1. **Why didn't the wheels from the Bengaluru factory go under Vande Bharat?** — **ANSWERED.** Bengaluru pours liquid steel into moulds, which cracks suddenly in lab tests, and no senior officer signed off on poured wheels above 110 km/h without proof. (`N023`, `N031`, `N043`, `N045`: *"The railways did try them, but only till a hundred and ten kilometres an hour... there was no proof of poured wheels under passengers at a hundred and twenty or more."*)
2. **What is the difference between a poured wheel and a pressed wheel?** — **ANSWERED.** Poured wheels melt scrap into a mould and crack suddenly (like idli), while pressed wheels press and roll solid red-hot steel so cracks tear slowly (like chapati). (`N023`, `N025`, `N031`: *"In the poured steel, the crack ran suddenly. In the pressed steel, it tore slowly."*)
3. **Where did the first trains' wheels come from, and what happened in 2022?** — **ANSWERED.** The first two trains got wheels from the Czech Republic via an Aurangabad company; in 2022, 128 Vande Bharat wheels ordered from Ukraine were trapped by war and had to be trucked to Romania and flown to Chennai, delaying trials. (`N063`, `N071`, `N073`, `N077`: *"They were loaded on trucks, and driven across the border into Romania. From there, they were put on a plane to Chennai."*)
4. **Why was 256 wheels a problem?** — **ANSWERED.** It was too small an order for a big wheel maker to bother reworking a line, and Durgapur could not design and deliver a new wheel in a year. (`N061`, `N113`: *"Would you build a giant plant for two hundred and fifty-six wheels? Nobody would."*)
5. **Is every wheel under Vande Bharat foreign today?** — **PARTLY.** Durgapur sent out its first Vande Bharat wheels in June 2025, though the script does not explicitly confirm how many running trains use them yet. (`N097`: *"In June, twenty twenty-five, Durgapur sent out its first wheels made specially for Vande Bharat."*)
6. **What does Kishore think was really missing?** — **ANSWERED.** A steady buyer promising to keep buying every year, not steel or engineering skill. (`N115`: *"What a wheel plant also needs is a buyer who says, build it, and I'll be there every year."*)
7. **What is new in January 2027, and is the problem solved?** — **ANSWERED.** On 1 January 2027, a new Chennai plant (capacity 2.28 lakh/year) announced commercial production, but it is not solved yet because capacity on paper is not delivered wheels under trains. (`N105`, `N117`, `N119`: *"A plant that can make two lakh wheels hasn't made them yet."*)
8. **What should I watch for?** — **ANSWERED.** The first report of a wheel from that Chennai plant running under a passenger train. (`N121`: *"The first report of a wheel from that Chennai plant, running under a train with people in it."*)

## 3. One Skill Improvement Idea

Add a **"New-Viewer Insider Check"** to `be-practical-viewer-loop`: explicitly flag any line that assumes the viewer already knows the channel's recurring motifs (like *"You know our running list"*), since ~85%+ of browse/home-screen clicks are first-time viewers.

---

# Part B · Eight Angles Table

| # | Angle | Findings (Exact Lines) | Fix / Decision |
| :---- | :---- | :---- | :---- |
| **1** | **Retelling** | **8 parts:** (1) `N001–N011` Paradox of Vande Bharat's foreign wheels & Mani — stays; (2) `N013–N019` 8.5t on coin at 15 turns/s — stays; (3) `N021–N035` Idli/chapati & Jamshedpur lab — stays; (4) `N037–N049` Poured wheel defense & officer's chair — stays; (5) `N051–N065` Durgapur limit & 256-wheel wall — stays; (6) `N067–N085` Ukraine war airlift, China LHB, ₹900 Cr — slight fatigue at `N085`; (7) `N087–N103` Raebareli delay/breakdown & Durgapur 2025 — logic bump at `N103`; (8) `N105–N129` Chennai 1 Jan 2027 & 20-year promise — stays. **4-sentence retelling:** India already makes lakhs of cast train wheels, but fast trains use pressed wheels because cracks grow slowly instead of snapping. India only had one small pressed-wheel plant at Durgapur, so Vande Bharat's tiny first order of 256 wheels went abroad and later orders got trapped by the Ukraine war. Even after Raebareli opened late and Durgapur made its first Vande Bharat wheels, breakdowns kept imports high. Only when the railways promised to buy 80,000 wheels a year for 20 years did private makers build a giant Chennai plant that just started in January 2027. **Matches thesis?** Yes, ~95%. Only small drift: `N061` doesn't explicitly link "256" to "too small to rework a line" before the payoff at `N113`. | Sharpen `N061` and `N085`; fix `N103` stove count. |
| **2** | **Simplicity** (60-yr shopkeeper) | `N005` "chief mechanical engineer" (24-word sentence, slight mouthful); `N035` "partly history" (abstract); `N045` "By Mani's own account" (bookish); `N083` "In twenty twenty-four to twenty-five" (stiff spoken date); `N105` "commercial production" (corporate — acceptable if preceded by "regular"). Every number is already in plain Indian units (lakh, crore, coin, elephants). | Trim `N005`, simplify `N035` ("old habit"), `N045` ("Even Mani agrees"), `N083` ("In the year..."), `N105` ("regular commercial production"). |
| **3** | **Flow** (`but` / `so` / `and then`) | Most transitions are strong `so`/`but` links (`N001→N003` *but*, `N019→N021` *so*, `N035→N037` *but*, `N043→N045` *but*, `N049→N051` *so*, `N109→N111` *so*). **Six `and then` faults found:** 1. `N065→N067` ("Then came twenty twenty-two") 2. `N077→N079` ("And it wasn't only Vande Bharat") 3. `N081→N083` ("And the bill kept growing") 4. `N095→N097` ("And there's some good news") 5. `N103→N105` ("And that brings us to...") 6. `N123→N125` ("You know our running list...") | Convert all six into causal `but`/`so`/escalation bridges (`N067`, `N079`, `N083`, `N097`, `N105`, `N125`). |
| **4** | **The best way?** | **Metaphor:** Idli vs chapati is **better** than alternatives (e.g., *kulhad* vs *brass lota*, or *barfi* vs *paratha*) because everyone has pulled both apart with their fingers and felt crisp snap vs slow stretch-and-tear. Keep it. **150-word alternate outline (War-First / Buyer-First):** Open in May 2022 inside a cargo plane landing in Chennai carrying 128 Vande Bharat wheels trucked out of war-torn Ukraine. Ask why a country that makes 2 lakh train wheels a year in Bengaluru had to fly wheels out of a war zone. Jump straight to the buyer's problem: Vande Bharat's first order was just 256 wheels — too tiny for anyone to build a factory. Then explain *why* Bengaluru's poured wheels couldn't step in (idli vs chapati, 8.5 tonnes on a coin, Jamshedpur lab, Mani vs the senior officer). Show the ₹900 Cr import bill and Raebareli's 9-year delay. Land on 1 January 2027: the 20-year, 80,000-wheel promise that finally built Chennai's 2.28-lakh plant, and what to watch next. **Blind judge verdict:** **Current order wins.** Opening with Sudhanshu Mani (the wheel-factory boss forced to import wheels for his own train) is a rarer, more human hook than a war-news headline, and explaining *what a wheel does* before the 2022 crisis makes the viewer care about the wheels being airlifted. | Keep current order and idli/chapati metaphor. |
| **5** | **The ear** | `N005` slightly long breath; `N039` repeats "he says" twice; `N045` "By Mani's own account" reads like an article; `N085` "Let me join the pieces for you" sounds like a lecturer, and "stopped the truck" is slightly muddled (the truck *saved* the wheels); `N105` "And that brings us to" sounds scripted. Good rhythm overall — nice short-long contrast (`N017`, `N059`, `N069`). | Polish `N005`, `N039`, `N045`, `N085`, `N105`. |
| **6** | **Mani & the officer** | **Very fair.** Mani gets full credit as the Vande Bharat leader and Bengaluru's former CME (`N005–N007`), his 40-lakh record (`N039`), and his bold challenge (`N041–N043`). The officer gets genuine empathy (`N045–N049`: "If you sign, and you're wrong, people could die"). One small tweak: `N035` ("But that's how it is") feels slightly curt after quoting Mani; soften to "Still, that is the world rule." Neither Mani nor a railway engineer would feel unfairly attacked. | Soften `N035` and `N045` ("Even Mani agrees..."). |
| **7** | **The doubter** (retired railway mech. engineer) | 1. `N039`: Mani's "one or two odd cases" was specifically *after twenty years of service* (useful life 3–5 years); omitting that slightly understates Mani's point (Source: Mani's blog, `W26`). 2. `N043`: RWF cast wheels run on ICF coaches up to 110 km/h and freight/EMU; wording "only till a hundred and ten" is defensible. 3. `N103`: "If your home has only one stove" — wrong count! India already had Durgapur *and* Raebareli (two stoves). 4. `N113`: The tender assured offtake ramps 40,000 (Yr 1) → 60,000 (Yr 2) → 80,000/yr thereafter (15.4 lakh over 20 years), though PIB 15 Mar 2023 summarises it as 80,000/yr for 20 years (`W06` vs `W16`). 5. `N105`: Commercial production declared to SEBI on 1 Jan 2027 does not yet mean RDSO final passenger-service clearance. (`N117–N121` already handles this well!) | Fix `N103` immediately ("Even two small stoves..."); log `W26` and `W16` ramp in **Facts to check**. |
| **8** | **The family test** (62-yr man) | **Line he reads aloud to his wife:** `N017` (*"Two elephants, on a coin."*) and `N027` (*"The idli breaks all at once. The chapati stretches first, and then it tears slowly."*) and `N075` (*"Train wheels, going by truck and by plane, to reach a train."*). **Would he send it to his son?** Yes — it is calm, patriotic without chest-thumping, and ends with a memorable station moment (`N127`: *"everybody will look at its beautiful nose. You look down, at the wheels."*). **Minor fix:** `N097` says "tell him" — make it gender-neutral ("say it already has") and make `N125` self-contained for a son who has never seen this channel. | Fix `N097` and `N125`. |

---

# Edits Against `lines_v1.txt`

```
edits:

- line: N005
  angle: 2, 5
  OLD: Now here's the strange part. The man who led the team that built Vande Bharat had been the chief mechanical engineer of that very factory. His name is Sudhanshu Mani.
  NEW: Now here's the strange part. The man who led the Vande Bharat team had been the chief mechanical engineer of that very factory. His name is Sudhanshu Mani.

- line: N035
  angle: 2, 6
  OLD: Fast passenger trains around the world run on pressed wheels. Mani says that's partly history, and not only engineering. But that's how it is.
  NEW: Fast passenger trains around the world run on pressed wheels. Mani says that's partly old habit, and not only engineering. Still, that is the world rule.

- line: N039
  angle: 5, 6
  OLD: Mani says that factory has supplied more than forty lakh wheels. And except for one or two odd cases, he says, not one of them has failed.
  NEW: Mani says that factory has supplied more than forty lakh wheels. Except for one or two odd cases, not one of them has failed.

- line: N045
  angle: 2, 5, 6
  OLD: But sit in that officer's chair for a minute. The paper is in front of you. By Mani's own account, there was no proof of poured wheels under passengers at a hundred and twenty or more.
  NEW: But sit in that officer's chair for a minute. The file is in front of you. Even Mani agrees there was no proof for poured wheels under passengers at a hundred and twenty or more.

- line: N061
  angle: 1, 3
  OLD: To you and me, that sounds like plenty. To a big wheel maker, it's hardly worth the trouble. And Durgapur, he says, couldn't design and deliver a new wheel in a year.
  NEW: To you and me, that sounds like plenty. To a big wheel maker, it's too small an order to rework a whole line. And Durgapur, he says, couldn't design and deliver a new wheel in a year.

- line: N067
  angle: 3
  OLD: Then came twenty twenty-two. Now India wanted dozens more of these trains. This time, the wheels were ordered from Ukraine. You can see what's coming.
  NEW: That worked for two trains. But by twenty twenty-two, India wanted dozens more. This time, the railways ordered the wheels from Ukraine. You can see what's coming.

- line: N079
  angle: 3
  OLD: And it wasn't only Vande Bharat. The ordinary long-distance coach you take to your home town may need pressed wheels too. A big order for those had also gone to Ukraine.
  NEW: Even worse, the trouble did not stop at Vande Bharat. The regular long-distance coach you take to your home town needs pressed wheels too. A big order for those had also gone to Ukraine.

- line: N083
  angle: 2, 3, 5
  OLD: And the bill kept growing. In twenty twenty-four to twenty-five, we imported wheels worth about nine hundred crore rupees. China, Russia, Ukraine.
  NEW: So the foreign bill kept climbing. In the year twenty twenty-four to twenty-five, India imported wheels worth about nine hundred crore rupees from China, Russia, and Ukraine.

- line: N085
  angle: 1, 5, Viewer Loop
  OLD: Let me join the pieces for you. India was good at pouring wheels. Fast trains needed pressed ones. We bought most of those from other countries, and then a war stopped the truck.
  NEW: Put those pieces together. India was good at pouring wheels, but fast trains needed pressed ones. We bought most of those abroad, until a war choked the supply.

- line: N097
  angle: 3, 8
  OLD: And there's some good news you may not have heard. In June, twenty twenty-five, Durgapur sent out its first wheels made specially for Vande Bharat. So if someone tells you India can't make them, you can tell him that it has.
  NEW: Better still, Durgapur stepped up too. In June, twenty twenty-five, it sent out its first wheels made specially for Vande Bharat. So if someone tells you India can't make them, you can say it already has.

- line: N103
  angle: 1, 7, Viewer Loop
  OLD: If your home has only one stove, what happens the day it breaks? You need a second one.
  NEW: Even two small stoves are not enough for a growing house. When one breaks down, dinner is late. You need a big new kitchen.

- line: N105
  angle: 2, 3, 5
  OLD: And that brings us to the first day of January, twenty twenty-seven. Near Chennai, a new plant announced that it has started commercial production.
  NEW: That brings us to the first of January, twenty twenty-seven. Near Chennai, a brand new factory announced it has started regular commercial production.

- line: N125
  angle: 3, 8, Viewer Loop
  OLD: You know our running list, of what India still has to buy. I'm not crossing out the wheel today. But I've picked up the pencil.
  NEW: On this channel, we keep a running list of critical parts India still has to buy abroad. I'm not crossing out the railway wheel today. But I've picked up the pencil.
```

---

=== FINAL NARRATION ===

You're sitting in a Vande Bharat, at a hundred and sixty kilometres an hour. India built this train. But its first wheels came from abroad.

Can't India make a train wheel? It can. One factory in Bengaluru made nearly two lakh of them in a single year.

Now here's the strange part. The man who led the Vande Bharat team had been the chief mechanical engineer of that very factory. His name is Sudhanshu Mani.

He knew Indian wheels better than you or I ever will. Still, for his own train, he had to buy foreign ones.

And when India wanted more of these trains, their wheels got stuck in a war.

So why couldn't we put our own wheels under our own train? And whose wheels will you be riding on next time?

Look under your seat first. One wheel down there can carry up to eight and a half tonnes. Think of two grown elephants, standing on a single wheel.

And where that wheel touches the rail, the patch is only about as big as a coin in your pocket.

Two elephants, on a coin. And at full speed, the wheel goes round about fifteen times every second.

So this can't be just any round piece of steel. If a small crack starts inside it, every turn pulls at that crack again.

Now, there are two ways to make such a wheel. And you know both of them from your own kitchen. Idli, and chapati.

For an idli, you pour batter into a mould, and let it set. That's how Bengaluru makes a wheel. Old wheels are cut up and melted, and the liquid steel is poured into a mould.

For a chapati, you take a ball of dough, press it, and roll it out. That's the other kind. A red-hot block of solid steel is pressed and rolled, until it becomes a wheel.

Now pull them apart with your fingers. The idli breaks all at once. The chapati stretches first, and then it tears slowly.

Steel isn't food, of course. But a government laboratory in Jamshedpur tested steel from both kinds of wheel, and saw something close to that.

In the poured steel, the crack ran suddenly. In the pressed steel, it tore slowly.

Which one would you want under your family? The slow one, of course. Slow gives somebody a chance to find the crack.

Fast passenger trains around the world run on pressed wheels. Mani says that's partly old habit, and not only engineering. Still, that is the world rule.

So is the poured wheel a bad wheel? Not at all. Our goods trains run on it. And if you've taken a local train, or the Kolkata Metro, poured wheels may have carried you too.

Mani says that factory has supplied more than forty lakh wheels. Except for one or two odd cases, not one of them has failed.

So he asked a bold question. Why not put our poured wheels under faster passenger coaches?

The railways did try them, but only till a hundred and ten kilometres an hour. To go faster, somebody senior had to say yes. Nobody did. Mani says they didn't have the courage.

But sit in that officer's chair for a minute. The file is in front of you. Even Mani agrees there was no proof for poured wheels under passengers at a hundred and twenty or more.

If you sign, and you're wrong, people could die. Would you sign?

I'm not sure I could. And that doesn't make the officer a coward.

So the fast trains needed the chapati kind. And where could you get those in India? For a long time, there was only one kitchen. The steel plant at Durgapur.

Durgapur made good pressed wheels. Just not enough of them, and not every new type. So the rest came from other countries. Not for a year or two. For more than fifty years.

Now you can see the wall that Mani's own team ran into.

They had about eighteen months to build a completely new train. And for the first two trains, they needed only two hundred and fifty-six wheels.

Keep that number in your head. Two hundred and fifty-six.

To you and me, that sounds like plenty. To a big wheel maker, it's too small an order to rework a whole line. And Durgapur, he says, couldn't design and deliver a new wheel in a year.

So they gave the job to a company in Aurangabad, and that company brought the wheels from the Czech Republic.

The train ran, and you probably saw the pictures. But did you ever wonder who made the wheels?

That worked for two trains. But by twenty twenty-two, India wanted dozens more. This time, the railways ordered the wheels from Ukraine. You can see what's coming.

And in February, the war began.

In Chennai, the new train was waiting for its wheels. In Ukraine, a hundred and twenty-eight of its wheels were finished, and couldn't get out.

So how do you take train wheels out of a war? By road. They were loaded on trucks, and driven across the border into Romania. From there, they were put on a plane to Chennai.

Can you see it? Train wheels, going by truck and by plane, to reach a train.

You'll be glad to know they got here. But the train's trial runs had been pushed back by months.

Even worse, the trouble did not stop at Vande Bharat. The regular long-distance coach you take to your home town needs pressed wheels too. A big order for those had also gone to Ukraine.

So India turned to China, for thirty-nine thousand wheels.

So the foreign bill kept climbing. In the year twenty twenty-four to twenty-five, India imported wheels worth about nine hundred crore rupees from China, Russia, and Ukraine.

Put those pieces together. India was good at pouring wheels, but fast trains needed pressed ones. We bought most of those abroad, until a war choked the supply.

Wait. Didn't anybody see this coming?

Somebody did. Back in twenty thirteen, the railways agreed to have a big pressed-wheel plant built at Raebareli, in Uttar Pradesh.

Would you like to guess when its first wheels left? October, twenty twenty-two. Nine years later. And nearly eight months after the war had begun.

It's like buying the umbrella after you've reached home, wet.

Still, the umbrella did come. And it got bigger. In one year, it made about thirty-three thousand wheels. The next year, more than fifty-nine thousand.

Better still, Durgapur stepped up too. In June, twenty twenty-five, it sent out its first wheels made specially for Vande Bharat. So if someone tells you India can't make them, you can say it already has.

But it's not enough yet. Last year, the Raebareli plant ran short of gas, and some of its machines broke down. That's from the notes of the railways' own meeting.

So fewer wheels came out, and the railways went back and imported more.

Even two small stoves are not enough for a growing house. When one breaks down, dinner is late. You need a big new kitchen.

That brings us to the first of January, twenty twenty-seven. Near Chennai, a brand new factory announced it has started regular commercial production.

It's built to make two lakh twenty-eight thousand pressed wheels a year. The railways had expected to need about two lakh a year by now.

Why would two private companies build something that big? What gave them the courage?

Go back to that number. Two hundred and fifty-six.

Would you build a giant plant for two hundred and fifty-six wheels? Nobody would. This time, the railways promised to keep buying. Eighty thousand wheels a year, for twenty years.

And I think that's the real answer to our question. India had the steel, and it had the engineers. What a wheel plant also needs is a buyer who says, build it, and I'll be there every year.

So should we celebrate? A little. A plant that can make two lakh wheels hasn't made them yet.

In November, it had made just three hundred trial wheels, and the railways were still checking them. Before April, the company hopes to supply twenty thousand or more.

So keep your eyes on one simple thing. The first report of a wheel from that Chennai plant, running under a train with people in it.

Because you can build the finest train in the world, and still be left standing at the station, waiting for a wheel. Subscribe, and when that wheel starts turning, we'll tell you.

On this channel, we keep a running list of critical parts India still has to buy abroad. I'm not crossing out the railway wheel today. But I've picked up the pencil.

And when a Vande Bharat next comes into your station, everybody will look at its beautiful nose. You look down, at the wheels.

This is Be Practical with Kishore. Stay practical.

=== END ===

---

# Facts to Check (Do Not Edit Into Script Until Confirmed)

1. **`N113` (`W06` vs `W16`):** PIB (15 Mar 2023, `W06`) says *"assured offtake of 80,000 wheels per annum for next 20 years"*, which matches `N113`. However, `W16` notes the actual contract ramps up: 40,000 in Year 1, 60,000 in Year 2, then 80,000/yr thereafter (15.4 lakh total over 20 years). Keep `N113` as PIB's headline figure or add an on-screen footnote (`15.4 lakh total over 20 years`).
2. **`N083` (`W32`):** The ₹900 crore import figure for 2024–25 came from a PTI report in January 2025 (before the financial year ended). Confirm whether final FY24–25 customs/Ministry figures match before locking the on-screen card.
3. **`N097` (`W46`) & `N099` (`W35`):** Both SAIL Durgapur's 20 June 2025 Vande Bharat wheel consignment (`W46`) and Raebareli's 2026 LPG shortage / machine breakdown (`W35`) are still marked `claim` in `claims.csv` because the source articles were cloud-blocked. Open both in full before final render.
4. **`N039` (`W26`):** Sudhanshu Mani's blog specifically says the one or two odd failures happened *after twenty years of service* (against a useful life of three to five years). Accurate as written, but worth noting if a retired railway engineer comments.
5. **`N105` (`W31`):** Ramkrishna Titagarh's 1 Jan 2027 commercial production start is from the SEBI Regulation 30 filing; confirm before publishing if Indian Railways has since announced RDSO final approval or first dispatch.

---

# Two Other Openings (Different in Kind)

## Opening A · The Cargo Plane Paradox (News-Thriller Open)

In May, twenty twenty-two, a cargo plane landed in Chennai carrying something you would never expect to see on an aircraft. One hundred and twenty-eight heavy steel train wheels. They had been driven out of war-torn Ukraine on trucks, across the border into Romania, and then flown to India. All so a brand new Vande Bharat train could run its trials. Now stop and ask a simple question. India has been building railways for over a century. One factory in Bengaluru makes nearly two lakh train wheels a year. So why on earth were we flying train wheels out of a war?

## Opening B · The Quiet Question at the Platform (Personal / Observational Open)

Next time a Vande Bharat glides into your platform, notice where everyone points their phone. At the sleek white nose. Nobody looks down at the dark round steel sitting on the track. Yet that wheel is where India's proudest train ran into its quietest problem. We designed the coaches in Chennai. We built the electronics at home. Even the man who led the whole project had once run India's biggest wheel factory in Bengaluru. Still, when his train was ready to roll, its first wheels had to come from Europe. Why?

---

# Two Other Endings (Different in Kind)

## Ending A · The Quiet Proof (Grounded Civic Pride)

A country does not become self-reliant on the day a minister cuts a ribbon. It happens on an ordinary Tuesday morning, when a technician in Chennai stamps a serial number onto an Indian wheel, and fits it under a train bound for your city. That day is now close, not guaranteed. Subscribe, and the day that first Chennai wheel carries passengers, we will bring you the proof. Until then, when Vande Bharat rolls past you, remember what it took to build the floor beneath your feet. This is Be Practical with Kishore. Stay practical.

## Ending B · The Bigger Lesson (Systemic Takeaway)

So the next time someone tells you India cannot make hard engineering parts, remember two numbers. Two hundred and fifty-six, and eighty thousand. The steel was always here. The minds were always here. What changed was a customer finally promising to stay for twenty years. Watch for the first report of a Chennai-made wheel running under a passenger train. Subscribe, and we will track it with you on our running list of parts India still buys abroad. This is Be Practical with Kishore. Stay practical.

---

# My Own Ideas (`be-practical-free-creator`)

1. **The "Two Numbers on One Slip of Paper" Visual Gag (For This Film · `N059` & `N111`)**

   - **Idea:** When Kishore says *"Keep that number in your head. Two hundred and fifty-six"*, show a plain ruled Indian notebook page with `256` written in blue ballpoint pen at the top. Five minutes later, at `N111`, bring back that exact same notebook page, draw a neat line under `256`, and write `80,000 × 20 YEARS` beneath it.
   - **Why the viewer cares:** It turns an abstract procurement policy ("assured offtake") into a single shopkeeper's ledger moment a 60-year-old grasps in two seconds.
   - **Cost:** Zero — 10 seconds to film with a phone over a desk, or a clean static graphic.
   - **How we'd know it worked:** Retention holds flat or ticks up at `08:30` (`N111–N115`), and comments repeat the `256 vs 80,000` contrast.
   - **Tag:** Imagined visual device (numbers grounded in `W24`, `W06`).



2. **The Real Kitchen Test — 6-Second Tabletop Cut (For This Film · `N027`)**

   - **Idea:** Instead of an animated icon for idli vs chapati, film two real hands on a steel plate in natural kitchen light: one snaps a cold idli cleanly in half; the next pulls a warm chapati so the viewer actually sees the wheat fibres stretch before tearing. Keep it under 6 seconds, silent except for the soft tear.
   - **Why the viewer cares:** Every Indian viewer has done this at breakfast; seeing real hands do it makes the Jamshedpur metallurgy lab feel immediately trustworthy and human — and it's the exact clip a 62-year-old pauses to show his wife.
   - **Cost:** ₹30 and 5 minutes with a phone tripod in Kishore's kitchen.
   - **How we'd know it worked:** Replay spike on the YouTube retention graph at `02:20` (`N027`), and comments mentioning the idli/chapati demo.
   - **Tag:** Imagined visual scene (metallurgy grounded in `W08`, `W09`).



3. **Next-Film Companion on the Running List: "India Builds Metro Coaches for the World. Why Import the Brakes?" (or Propulsion / Bogie Bearings)**

   - **Idea:** Follow the exact same "two-number buyer" lens on high-speed railway bearings or metro traction converters — another component where India makes the train body and exports coaches, yet relies on a handful of foreign precision suppliers until volume guarantees arrive.
   - **Why the viewer cares:** Turns `railway-wheel` from a one-off trivia video into a recognizable series ("The Running List") where viewers feel invested in crossing items off together over 2027.
   - **Cost:** Standard research + script cycle; reuses the notebook "running list" motif.
   - **How we'd know it worked:** Higher returning-viewer percentage and higher subscribers per 1,000 views compared to standalone episodes.
   - **Tag:** Imagined next-film pitch (requires fresh primary-source check before Gate 1).
