# Research landscape · grid-7pm (draft 1, 1 DEC 2026)

Status: **first pass by Claude, before Gemini's `research` sweep returns.** Every number here is a lead until it is a
`claims.csv` row with a verbatim quote from a page we opened. Rows marked *lead* came from search summaries or press
coverage and still need their primary source.

## 1. What everyone says
- **The news line (2026):** "solar boom, evening shortage" (Business Standard 3 JUN 2026; ThePrint and BW on the EAC-PM
  paper, JUL 2026); "AI data centres will add 26.3 GW by 2031–32" (S&P Global, Business Standard, 28–29 JUL 2026, a
  written reply to Parliament); "coal generation up for the eighth month" (Business Standard 1 DEC 2026). Politics on
  top: coal vs green, Adani and Ambani in AI.
- **What exists on YouTube (searched 1 DEC, region IN):**
  | Film | Views | Angle | Gap |
  |---|---|---|---|
  | Vox "The duck curve is solar energy's greatest challenge" (2018) | 2.65M | California | not India; no machine |
  | Shekhar "India is building this water battery!" (Short, 2025) | 2.96M | pumped hydro in 96 s | no evening, no coal |
  | StudyIQ "India's biggest pumped hydro project, Gandhi Sagar" (17 NOV 2026) | 164K | exam explainer | no coal, no 7 PM |
  | The Curious Cobra "Indian power blackout of 2012" (2022) | 146K | the 2012 blackout | history only |
  | Zerodha "How India plans to store renewable energy" (Hindi, 28 NOV 2026) | 71K | money and policy | Hindi; no machine |
  | Zerodha "Can solar replace coal in India?" (Hindi, 5 NOV 2026) | 29K | policy | Hindi |
  | The Core podcast "Why India's solar boom is creating a new power problem" (JUN 2026) | 17K | 46-minute interview | talk, no pictures |
  | CEA / IGEF webinars on flexible coal operation (2020–23) | under 1K each | for engineers | jargon |
  **Nobody in English has shown an Indian coal unit being made to bend, or followed one evening from the boiler's side.**
  The duck-curve "explainers" for India are UPSC clips under 1,000 views.
- **Comments to read next** (for the ledger): Zerodha 28 NOV, StudyIQ 17 NOV, Curious Cobra 2012, our own chip film's
  comments on the bridge line.

## 2. What it actually is (primary record so far)
- **The fleet was built for baseload.** CSE *Flex to Fix* (2026): "India's coal fleet is designed for stable, baseload
  operation and is currently constrained by a minimum technical load (MTL) of ~55 per cent" (p.7). CEA plans to bring
  493 units (196.7 GW) to 40% minimum load and ramp ≥ 3%/min by 2030 (p.8). Reality: "Only ~1 unit (500 MW) has fully
  demonstrated both low-load and ramping compliance", "Only ~1.9 GW has achieved 40 per cent MTL capability" (p.8).
  The 2023 rules ask ≥ 3%/min at 70–100% load, ≥ 2%/min at 55–70%, ≥ 1%/min at 40–55% (Table 4).
- **What the inflexibility costs, in sunlight thrown away:** April 2025–March 2026, about 7,136 GWh of solar and 487 GWh
  of wind were curtailed; burden ₹2,651 crore of unused renewable power plus ₹3,331 crore of replacement fossil fuel,
  total ₹5,982.74 crore (CSE p.43–44). Gas at about ₹12/kWh is used to meet surges (p.7). System ramping already about
  250 MW per minute, heading to 380–420 MW per minute (p.43).
- **The evening ramp (lead, EAC-PM WP/53/2026 "The Duck and The Camel", 3 JUL 2026; eacpm.gov.in returned 503 on
  1 DEC):** conventional fleet's evening ramp-up about 36 GW (May 2023) → 74 GW (May 2026), the morning ramp-down
  18 → 53 GW; shortages on 36 of 61 days in April–May 2026 in non-solar hours vs 6 in solar hours (the time window
  differs between outlets: get the paper's exact words); flattening half a summer evening ramp needs about 130 GWh of
  battery discharge vs 23.8 GWh a day average storage discharge in May 2026.
- **Records and shortfalls (lead):** all-time peak 270.82 GW (21 or 22 MAY 2026: outlets differ); a late-evening deficit
  of about 2.57 GW reported by Grid-India that week, short outages in cities (Reuters via MarketScale). November 2026
  peak 235.56 GW vs 215.54 GW (Grid-India via Business Standard, 1 DEC 2026).
- **Does bending damage the boiler? Contested, and that is the honest heart.**
  - *Physics (lead, EPRI via a 2024 Indian summit deck; IJERT 2026 study of 2 × 600 MW Jindal India Power, Odisha):*
    thick pressure parts heat and cool on every swing; cracks start at weld toes, stub-to-header joints and header
    ligaments; creep plus fatigue is the concern.
  - *NTPC (lead, PSU Watch 24 FEB 2026, on the CEA draft):* told the committee of 692 boiler tube leakages between FY22
    and September 2025, many blamed on flexible operation; "operating below 55 percent load is not technically feasible
    in many cases" "due to high ash coal quality and design constraints"; sought exemption from the pilot (CEA letter
    13 JUN 2025, lead).
  - *The CEA committee (lead, Down To Earth 28 SEP 2026):* analysed NTPC Farakka Unit-2 (39 years old) and Jhajjar Unit-3
    (13 years); "Neither unit had operated below 55 per cent minimum technical load during normal conditions"; found
    "no significant damage that could be directly attributed to operation at 55 per cent load"; about 70% of issues
    came from ageing, poor coal quality or operational disturbances. It lists 151 units (34.5 GW) aged 35+ as two-shift
    candidates by 2030 and asks compensation for O&M up to 5%. MAHAGENCO: two-shift may be more damaging than steady
    40% low load (PSU Watch).
  - **So the film must not say "bending cracks India's boilers" as fact.** It can say: the steel feels every swing (the
    physics), NTPC says the leaks are rising, the regulator's panel could not prove it yet, and NTPC warns the damage
    shows only after two or three years. That is a better story: nobody knows yet how long the old boilers can bend.
- **The pilots that worked (lead, CEA):** NTPC Dadri unit (500 MW) held 40% for 2.5 hours in a June 2018 test (IGEF,
  BHEL, NTPC, CEA); NTPC Ramagundam Unit 7 (500 MW, Telangana) passed a flexible operation test in March 2023 under
  India–Denmark cooperation; CSE: "Majority pilot units achieved the 40 per cent minimum load target and DVC's Andal unit
  operating even lower" (p.45), "some units even reaching 34 per cent" (p.8).
- **Water batteries (lead, CEA PSP status JUN 2026; IEEFA AUG 2026; Renewable Watch 28 JUL 2026):** about 7.4 GW of
  pumped storage operational (Pinnapuram, Andhra Pradesh, 1,680 MW; Sardar Sarovar, Gujarat, 1,200 MW; Tehri,
  Uttarakhand, 1,000 MW variable speed), about 16 GW building; batteries about 2.9 GW / 8.3 GWh by June 2026, most added
  in three months. THDC's own film: "Tehri PSP: India's first 1000 MW variable speed" (THDC YouTube, 2025).
- **The AI load:** "An additional load of 26.3 GW from artificial intelligence data centres is projected by 2031–32"
  (MoS Power Shripad Naik, written reply, via Business Standard 29 JUL 2026; already claim C57 of the chip film).

## 3. Our edge, in one sentence (draft)
Everyone shows the duck curve as a line on a chart; we put the viewer inside the machine that has to catch India's
evening every single day, a coal boiler designed to run flat that now bends twice a day, show what the bending costs
(₹5,983 crore of sunlight thrown away at noon, a shortage at night), and show the water batteries Indian engineers are
building so the boiler doesn't have to.

## 4. The objection ledger (draft; to be filled from comments)
1. *"Just add batteries."* Storage is arriving fast, but 23.8 GWh a day vs about 130 GWh to flatten half one evening ramp
   (EAC-PM, lead).
2. *"Coal is dirty, shut it."* At 7 PM there is nothing else big enough yet; the film is about the machine, not the
   politics.
3. *"Why not run coal flat and switch solar off?"* That is what happens at noon: ₹5,983 crore thrown away in 2025–26
   (CSE).
4. *"Bending damages the plants, NTPC says so."* Told fairly: NTPC's 692 leaks vs the CEA panel's finding; the honest
   answer is "not proven yet".
5. *"AI data centres will run on their own solar."* A data centre draws all night; the minister's reply says the load
   is "primarily served by renewable energy capacity", which still needs the evening (to frame carefully).

## 5. Story bank (draft, 15 items; every item becomes a claims row before use)
| # | Kind | Item | Source (lead) |
|---|---|---|---|
| 1 | moment | 30–31 JUL 2012: the northern, eastern and north-eastern grids collapse, over 600 million without power | inquiry report (to fetch) |
| 2 | moment | 21/22 MAY 2026: record 270.82 GW, then an evening deficit of about 2.57 GW; Chennai outages of 40–60 min | Grid-India, Reuters |
| 3 | number | 36 GW → 74 GW evening ramp in three years | EAC-PM |
| 4 | number | ₹5,982.74 crore of sunlight curtailed and replaced in one year | CSE |
| 5 | number | 250 MW per minute of system ramping, heading to 400 | CSE |
| 6 | object | supercritical steam near 600 °C and 250 bar in thick steel headers | OEM / CEA (to source) |
| 7 | test | Dadri, Uttar Pradesh, June 2018: a 500 MW unit held at 40% for 2.5 hours | CEA |
| 8 | test | Ramagundam, Telangana, March 2023: Unit 7 passes its flex test | CEA |
| 9 | person/irony | NTPC, the fleet's biggest owner, asks to be excused from the pilot | CEA letter 13 JUN 2025 |
| 10 | failure | 692 tube leaks FY22–Sep 2025, NTPC's count | PSU Watch on CEA draft |
| 11 | reversal | the regulator's panel: no damage proven at 55% | DTE / CEA |
| 12 | object | Pinnapuram, Andhra Pradesh: water pumped uphill at noon, run down at night | CEA PSP status, operator |
| 13 | object | Tehri, Uttarakhand: India's first 1,000 MW variable-speed pumped storage | THDC |
| 14 | number | AI data centres +26.3 GW by 2031–32 | Parliament reply |
| 15 | place | Grid-India's control room, New Delhi: balancing the country every 15 minutes | Grid-India (to source) |
| 16 | irony | gas at ₹12/kWh bought for the evening while solar is switched off at noon | CSE |

## 6. Pictures that exist (to confirm with the media scout)
THDC's Tehri PSP film (YouTube, THDC India Limited); Grid-India/PIB control-room footage; NTPC plant footage (PIB, NTPC
channel); Pinnapuram drone footage (operator); rooftops and streets at dusk (stock); the 2012 blackout (ABC News,
AP archive, short excerpts only under §8). Blender heroes (proposed): the boiler header breathing under a heat map as
load swings; the water battery's reversible runner turning one way, then the other.

## 7. Search words (first pass; `search_terms.md` to follow)
Autocomplete (23 NOV, gl=IN): "india power grid", "india electricity grid", "power cut india", "power outage india",
"grid failure in india", "pumped storage hydropower plant in india", "india electricity demand". Curiosity question:
"Why does India have power cuts at night when it has so much solar?"
