# Media Scout — India's Navy Has 0 Minesweepers. How? (`navy-minesweeper`)

**Project:** Be Practical with Kishore
**Slug:** `navy-minesweeper` (Issue #84)
**Target Runtime:** ~7:40 (13 beats, Plan v2)
**Policy:** Whole videos only (no exact cut timestamps; rough `around MM:SS` hints only). Zero AI-generated imagery/video, zero individual vlogs, zero vertical shorts, zero watermarked clips.

---

## 1. Click-to-Copy Termux Download Line (Whole Videos — No `@ranges`)

Downloads the 5 highest-value whole YouTube videos (official PSU/defence/corporate films — excludes the 1h10m GSL livestream, the commercial ETV news clip, and the unrelated 1971 DD film):

```bash
curl -sL https\://raw.githubusercontent.com/mkmk749278/Be-Practical-with-Kishore/main/scripts/termux_fetch_to_drive.sh | bash -s -- English/navy-minesweeper "https\://www.youtube.com/watch?v=TaoG0Vrn7As" "https\://www.youtube.com/watch?v=HOK8J8UTQ94" "https\://www.youtube.com/watch?v=sZE34UnPhxg" "https\://www.youtube.com/watch?v=5U_LllZCvew" "https\://www.youtube.com/watch?v=BXL6CAjwyFc"
```

*(Optional large backup if you also want the 2026 GSL Yard 1283 launch ceremony livestream, 1:10:35: add `"https\://www.youtube.com/watch?v=kgab9d0QIHY"`.)*

---

## 2. Audit of the 4 Existing YouTube Leads

| Video ID / URL | Title & Real Uploader | Length | Licence / Ownership | Verdict & Notes |
|---|---|---|---|---|
| `https\://www.youtube.com/watch?v=TaoG0Vrn7As` | **Goa Shipyard Limited Film** — `FPG GSL` | 9:19 | Official PSU corporate film (Standard YouTube) | **KEEP (Primary GSL source).** Clean aerials of Vasco da Gama yard, covered shipbuilding halls (around 01:00–03:30), and ship launches (around 05:00–07:30). Credit: `Goa Shipyard Limited`. |
| `https\://www.youtube.com/watch?v=kgab9d0QIHY` | **Launching Ceremony of GSL Yard 1283 \| 27 October 2026** — `Goa Shipyard Limited` (official channel) | 1:10:35 | Official PSU channel (Standard YouTube) | **OPTIONAL BACKUP.** Very long livestream; only download if `TaoG0Vrn7As` does not give enough launch B-roll (launch happens in the second half). Credit: `Goa Shipyard Limited`. |
| `https\://www.youtube.com/watch?v=rRbUq82s1Ys` | **3 Minesweepers Decommissioned by Indian Navy** — **ETV Andhra Pradesh** | 0:26 | **Commercial regional TV news** (Standard YouTube — **NOT** Indian Navy / Govt of India) | **SKIP BY DEFAULT.** Owner verified as **ETV Andhra Pradesh** (commercial Telugu broadcaster, uploaded 24 Mar 2018 — covers the 2018 decommissioning of 3 Pondicherry-class ships, not INS Kozhikode's Apr 2019 farewell, and carries news branding). Use Wikimedia GODL-India stills of INS Kozhikode instead. Only use as a last-resort ≤5s cropped excerpt (no logo/ticker) credited `ETV Andhra Pradesh`. |
| `https\://www.youtube.com/watch?v=AqXPps9nMF0` | **English Navy Day Special 2020** — `Doordarshan Sahyadri` (Prasar Bharati) | 21:05 | Indian public broadcaster (Standard YouTube) | **SKIP — NOT RELEVANT.** Description confirms this is a 1971 Operation Trident / Karachi / INS Vikrant documentary (mentions sinking Pakistan's *PNS Muhafiz*), not INS Kozhikode or India's minesweeper fleet. |

---

## 3. Beat-by-Beat Visual Plan (All 13 Beats Covered)

| Beat | Visual Need | Primary Source URL | Licence | Length / Res | What It Shows (Rough Hint) | On-Screen Credit |
|---|---|---|---|---|---|---|
| **0:00** Mine without touch | Underwater sea mine / mine countermeasures ship underway | `https\://www.dvidshub.net/video/1021674/b-roll-package-uss-warrior-mine-warfare-certification` | **US Public Domain** (DVIDS) | B-Roll package | *USS Warrior (MCM 10)* Avenger-class mine countermeasures ship underway & mine warfare ops | `U.S. Navy / DVIDS` |
| **0:18** Goa hall paradox | Goa Shipyard aerials & covered shipbuilding halls | `https\://www.youtube.com/watch?v=TaoG0Vrn7As` | PSU corporate film (≤5s clips) | 9:19 | GSL Vasco da Gama yard aerials & large enclosed halls (around 01:00–03:30) | `Goa Shipyard Limited` |
| **0:40** Walk backwards | GSL yard still / timeline transition | `https\://commons.wikimedia.org/wiki/File:SLNS_Sayurala_at_Goa_Shipyard.jpg` | **GODL-India** | 1537×981 | Official GSL jetty & shipyard view | `Goa Shipyard Ltd / GODL-India` |
| **1:00** Kadhai & compass + GRP hull layers | Real magnetic compass + GRP fibreglass hull layering | `https\://www.pexels.com/video/a-person-holding-a-compass-8028798/` + `https\://www.youtube.com/watch?v=BXL6CAjwyFc` | **Pexels Free** + Corporate film (≤5s excerpt) | Clip + 11:24 | Brass magnetic compass in hand (pair with Remotion kadhai magnetic-field graphic) + GRP composite hull layering & resin infusion (around 02:30–06:30 in `BXL6CAjwyFc`) | `Pexels` / `Elan Yachts` |
| **2:00** Strait of Hormuz / 90% LPG / clip-on sweeps & divers | LPG gas tanker at sea, Indian LPG cylinder, clearance divers | `https\://commons.wikimedia.org/wiki/File:MIYAKE_LPG_TANKER_(10489799423).jpg` + `https\://www.pexels.com/video/cargo-ship-at-sunset-on-a-calm-sea-35137556/` + `https\://commons.wikimedia.org/wiki/File:LPG_cylinder_(2013).jpg` + `https\://commons.wikimedia.org/wiki/File:Gas_cylinder_carrier_in_Hyderabad.jpg` + `https\://www.youtube.com/watch?v=HOK8J8UTQ94` | **CC0** / **Pexels Free** / **CC BY-SA 3.0** / **Govt film** | Stills + 1:38 | Dedicated LPG carrier at sea, tanker silhouette at sea, Indian domestic LPG cylinder & Hyderabad cylinder delivery carrier, plus naval clearance divers & MCM boats (around 00:15–01:15 in `HOK8J8UTQ94`) | `Bernard Spragg / CC0`; `Prabhupuducherry / CC BY-SA 3.0`; `Defence Australia` |
| **2:50** 2020 hall opens | GSL enclosed shipbuilding hall & infrastructure | `https\://www.youtube.com/watch?v=TaoG0Vrn7As` | PSU corporate film (≤5s clips) | 9:19 | GSL modern covered hull-building facilities (around 02:00–04:00) + Remotion date card (`8 July 2020`) | `Goa Shipyard Limited` |
| **3:20** 2019 INS Kozhikode farewell, Vizag sunset, Cmde Samir Advani | INS Kozhikode at sea & 13 Apr 2019 farewell ceremony + Vizag sunset | `https\://commons.wikimedia.org/wiki/File:INS_Kozhikode.jpg` + `https\://commons.wikimedia.org/wiki/File:INS_Kozhikode_ready_for_decommissioning_after_30_years_of_glorious_service_in_the_Indian_Navy.jpg` + `https\://www.pexels.com/video/serene-harbor-sunset-with-passing-ship-40477602/` | **GODL-India** + **Pexels Free** | 800×533, 700×400 + Clip | INS Kozhikode underway, 13 Apr 2019 Naval Jetty Visakhapatnam farewell (full 5-photo set in `Category:INS_Kozhikode_(M71)`), layered with calm harbour sunset video & Vizag Port May 2019 aerials (`Category:Visakhapatnam_Port`) | `Indian Navy / GODL-India` |
| **4:05** 2018 Kangnam talks end | Korean FRP/GRP shipbuilding & decommissioning backdrop | `https\://commons.wikimedia.org/wiki/Category:INS_Karwar_(M67)` + `https\://www.dvidshub.net/video/144565/uss-avenger-conducts-mine-warfare-training` | **GODL-India** + **US Public Domain** | 7 stills + Video | 2017–18 Indian minesweeper decommissioning photos (INS Karwar & Kakinada) + non-magnetic minehunter ops | `Indian Navy / GODL-India`; `U.S. Navy / DVIDS` |
| **4:45** 2017 Parliament Defence Committee report | Parliament House, New Delhi (Old Sansad Bhavan) | `https\://commons.wikimedia.org/wiki/File:SansadBhavan.jpg` | **CC BY-SA 2.0** | 2048×1536 | Iconic Old Parliament House (active in 2017 when the Defence Committee tabled its warning) + Remotion report callout | `Bill Strong / CC BY-SA 2.0` |
| **5:20** 2010 ₹400 cr hall sanctioned before contract | GSL yard expansion & ship launches | `https\://www.youtube.com/watch?v=TaoG0Vrn7As` | PSU corporate film (≤5s clips) | 9:19 | GSL yard modernization & launch slipway (around 04:30–07:30) + Remotion ₹400 cr timeline diagram | `Goa Shipyard Limited` |
| **6:00** 2023 Navy RFI: 87m / 2,800t DMR 249A steel mothership with unmanned suite | Modern 2,800t drone-carrying MCM mothership + USV/ROV launch | `https\://www.youtube.com/watch?v=sZE34UnPhxg` + `https\://www.youtube.com/watch?v=5U_LllZCvew` + `https\://www.dvidshub.net/video/1004651/flex-2026-key-west-florida` | Corporate film (≤5s excerpt) + **US Public Domain** (DVIDS) | 2:19 / 5:08 / 5:09 | Belgian-Dutch rMCM 2,800t steel mothership (*Vlissingen*) launching Inspector 125 USV & AUVs (exact class match to India's 2023 RFI, around 00:30–01:45 in `sZE34UnPhxg`), plus *USS Wichita (LCS 13)* with Tsunami USV | `Naval Group`; `U.S. Navy / DVIDS` |
| **6:40** Goa prototype unmanned boat | Unmanned surface vehicle (USV) conducting mine neutralization | `https\://www.dvidshub.net/video/1023077/unmanned-surface-vessel-enhances-littoral-explosive-ordnance-neutralization` + `https\://www.dvidshub.net/video/965015/unmanned-surface-vehicle` + `https\://www.dvidshub.net/video/373099/2014-international-mine-countermeasures-exercise-sea-fox-mine-neutralization-munition` | **US Public Domain** (DVIDS) | 3 videos (incl. 6:15 Sea Fox) | USV running littoral EOD / mine neutralization & *USS Sentry* deploying Sea Fox mine-disposal ROV (pair with Remotion Goa coastline label) | `U.S. Navy / USMC / DVIDS` |
| **7:10** Sign-off | Calm harbour at dusk / open sea | `https\://www.pexels.com/video/breathtaking-harbor-sunset-with-boats-and-clouds-34223819/` + `https\://www.pexels.com/video/cargo-ship-passing-under-large-bridge-at-dusk-39113524/` | **Pexels Free** | 2 clips | Dusk harbour & departing merchant vessel | *(None required)* |

---

## 4. Additional Verified Public-Domain DVIDS Videos (Minehunters, Divers, USVs)

DVIDS requires a free login to download raw HD `.mp4` files, and all listed items are **US Government Public Domain**:
1. `https\://www.dvidshub.net/video/1021674/b-roll-package-uss-warrior-mine-warfare-certification` — *USS Warrior (MCM 10)* Avenger-class mine countermeasures ship underway.
2. `https\://www.dvidshub.net/video/373099/2014-international-mine-countermeasures-exercise-sea-fox-mine-neutralization-munition` — *USS Sentry (MCM 3)* deploying/recovering Sea Fox mine-neutralization munition (6:15).
3. `https\://www.dvidshub.net/video/144565/uss-avenger-conducts-mine-warfare-training` — *USS Avenger (MCM 1)* mine warfare training & shipboard ops.
4. `https\://www.dvidshub.net/video/953292/eod-simulated-underwater-mine-defusal-iron-fist-25` — EOD underwater mine defusal divers (1:00).
5. `https\://www.dvidshub.net/video/1014891/opening-ceremony-and-mine-countermeasure-display-sea-breeze-26-2` — Sea Breeze MCM, EOD dive ops & UUVs (1:10).
6. `https\://www.dvidshub.net/video/968784/sea-breeze-2025` — Sea Breeze 2025 MCM, dive ops & UUVs.
7. `https\://www.dvidshub.net/video/1004651/flex-2026-key-west-florida` — *USS Wichita (LCS 13)* mothership + Tsunami USV & autonomous systems (5:09).
8. `https\://www.dvidshub.net/video/1023077/unmanned-surface-vessel-enhances-littoral-explosive-ordnance-neutralization` — USV littoral EOD / mine neutralization.
9. `https\://www.dvidshub.net/video/965015/unmanned-surface-vehicle` — U.S. 6th Fleet USV operations.
10. `https\://www.dvidshub.net/video/1018170/unmanned-maritime-system-detected-and-neutralized` — Black Sea MCM Task Group neutralizing drifting unmanned maritime hazard.

---

## 5. Freesound Audio — **CC0 Only** (Verified Directly on Freesound Pages)

| Sound Need | Freesound Page URL | Title & Author | Duration / Format | Verified Licence |
|---|---|---|---|---|
| **Slow sonar ping** | `https\://freesound.org/people/Qvantor/sounds/883529/` | *Sonar Ping and Echo* by Qvantor | 0:06.5, WAV 48kHz/24-bit | **CC0 (Creative Commons 0)** |
| **Slow sonar ping (backup)** | `https\://freesound.org/s/653896/` | *Submarine sonar ping* by therealdeevee | Short ping | **CC0 (Creative Commons 0)** |
| **Deep underwater hum** | `https\://freesound.org/people/bassimat/sounds/867644/` | *Deep Ocean Rumble – Dark Sea Ambience* by bassimat | 5:00, WAV 48kHz/24-bit | **CC0 (Creative Commons 0)** |
| **Deep underwater hum (backup)** | `https\://freesound.org/people/loganzsound/sounds/875512/` | *Ambient Deep Bubbly Rumble Loop* by loganzsound | Loop | **CC0 (Creative Commons 0)** |
| **Hull creaking** | `https\://freesound.org/people/laft2k/sounds/397620/` | *Wood Creaking.wav* by laft2k | 1:00.4, WAV 44.1kHz/16-bit | **CC0 (Creative Commons 0)** |
| **Fibreglass roller / brush texture** | `https\://freesound.org/s/753283/` | *Paintbrush Hairbrush - Soft brush* by Vrymaa | 0:52.4, WAV 48kHz/16-bit | **CC0 (Creative Commons 0)** *(clean close-mic brush strokes; closest verified CC0 substitute — no verified CC0 fibreglass roller exists on Freesound)* |
| **Harbour evening ambience** | `https\://freesound.org/people/clif_creates/sounds/254125/` | *Harbor Ambience 1* by clif_creates | 1:00.1, WAV 48kHz/24-bit | **CC0 (Creative Commons 0)** |
| **Bosun's call (boatswain's pipe)** | *(None under CC0 — see note below)* | — | — | **GAP:** No verified CC0 bosun's pipe recording exists on Freesound. The real recording `https\://freesound.org/people/waterboy920/sounds/207329/` (*Boatswains whistle 1.wav* by waterboy920, 0:07.5) is **CC-BY (Attribution required)** — **excluded from CC0 list**. Either synthesize/record a clean tone locally or approve CC-BY attribution. |

---

## 6. Important Gaps & Editorial Guardrails

1. **No open-licence moving footage of INS Kozhikode (13 Apr 2019 farewell):** Official Indian Navy still photos on Wikimedia Commons (`Category:INS_Kozhikode_(M71)`, GODL-India) are the cleanest legal visual source. Do **not** confuse the new 2025–26 *Mahe*-class ASW Shallow Water Craft (`INS Malvan` / `INS Mahe P80`, e.g., `MMewbqjJJtM`) with the retired Soviet Yevgenya/*Mahe*-class minesweepers — they are completely different ship classes.
2. **8 July 2020 GRP complex opening & 13 Nov 2016 ceremony:** No standalone open-licence video of either ceremony exists on official PIB/GSL YouTube channels. Use `TaoG0Vrn7As` (GSL corporate film hall/yard shots) paired with Remotion date cards and archival newspaper/PIB headline graphics.
3. **Goa prototype unmanned boat (6:40):** No open-licence official Indian Navy/GSL video of the Goa USV prototype is publicly available; illustrate the concept with US Navy DVIDS public-domain USV footage (`1023077` / `965015`) clearly labelled as USV mine-hunting demonstration alongside a Remotion Goa trials callout.
4. **Short-excerpt rule for non-CC corporate films (`BXL6CAjwyFc`, `sZE34UnPhxg`, `5U_LllZCvew`):** Keep any clip ≤5 seconds, zero channel logos/tickers, and carry the on-screen credit listed in Section 3.
