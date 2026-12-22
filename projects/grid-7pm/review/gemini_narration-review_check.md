# Check of Gemini's combined reply (narration-review + fact-check + media-scout) · grid-7pm · 2 DEC 2026

Gemini: `review/gemini_narration-review.md` (completed 1 DEC 23:31 IST, verdict APPROVED). Every lead below was
opened by us; nothing is taken on Gemini's word.

## Fact-check leads
| Lead | Ours | What we found |
|---|---|---|
| G47 "SOURCE DEAD", swap to PTI / Fortune India | **NOT CONFIRMED** | The Deccan Herald page loads (HTTP 200, 2 DEC) and our quote is in its articleBody word for word. G47 stays as it is. Fortune India (8 JUL 2026) carries the same 300 GW headline: a second source if DH ever goes. The PTI link returns a 3.6 KB shell with no text: not usable. |
| 50 of 51 rows OK | PARTLY | Consistent with our own step-4 checks (39 confirmed, 9 claim, 3 our_calculation); Gemini's row notes match our quotes. `claims_check.py` passes. |
| Ch. 3 "trials of switching units off and on every day" over-states G44 | **CONFIRMED** | G44 says "pilot projects for two-shift operation", not a daily mandate. Now: "trials of shutting units down by day and starting them again at night". |

## Narration leads
| Lead | Ours | Done |
|---|---|---|
| "flue gas" is jargon for subtitle viewers | **CONFIRMED** | "The exhaust gas cooled below the point where acid forms." The screen label may keep FLUE GAS 109.4 °C. |
| Split the 24-word Ramagundam sentence; say "a single steam pipe" | **PARTLY** | Split, but G28 says "a single component (e.g., reheat desuperheater)" and "up to 16". Gemini's fix dropped "up to" and narrowed the part to a pipe. Now: "One study looked at Ramagundam. A single badly handled start-up can put one part through up to sixteen cycles of heating and cooling." |
| Name the 150 MW private unit (Shree Cement, G29) | **CONFIRMED** | "a small private plant in north India, run by Shree Cement" (G29 names it). A named Indian company in ch. 3. |
| ₹12 gas line after "Thrown away at noon" flattens the chapter's end | **CONFIRMED** | Moved up, after the 23 GW line; ch. 3 now ends on "Thrown away at noon." before the pill. |
| "Here's the idea, and I think you'll like it" is filler | PARTLY | Trimmed to "Here's the idea, and you'll see how simple it is." (keeps the viewer address; the you-rate needs it). |
| 1,680 MW in large type when said | CONFIRMED (build note) | ≥ 56 px on its word, at step 8. |

Gates after the fixes: `spoken_english_check.py` passes (1,698 words, 198 sentences, none over 25 words);
`claims_check.py` passes (51 rows).

## Media-scout leads
**Licence rule (CLAUDE.md, §11):** a ≤ 5 s excerpt only of news or company footage, credited, where nothing licensed
shows the real place. Channel owners were checked through YouTube oEmbed on 2 DEC.

| Video | Channel | Ours |
|---|---|---|
| n2524BixrHc | GRID-INDIA (corporate film) | **KEEP**: 3 spans, control room (the plan's ch. 1 people at work) |
| N9OqME0ZTP4, YLOMS0rHyZA | NTPC Limited | **KEEP**: plant at dusk, control room, conveyors, solar park |
| jyDma0ERFFc | NTPC Limited (Kanti) | **KEEP**: boiler house, control room |
| Ways5oPPCms | THDC India Limited, Official | **KEEP**: Tehri dam, Koteshwar, machine hall, engineers |
| VyTY1M66mUc | The Hindu (news) | **KEEP**: Bhadla at noon and at sunset |
| IZrgdeNL438 BEYT, HtrV4NsbJYU Mayank Rana, G6c4v6U5yyo NPTI visit | individuals | **DROP**: not news or company footage; NTPC's own films cover Dadri-type shots |
| EEV8Xh8OGok Makaesthetic, uUFel9zzN4Q Andhra Nexus | individuals | **DROP**: Pinnapuram from PIB stills (GODL-India, G24 release) and Sentinel-2 |
| CoFqwCr80w0, tF-Lse6_iJg (Mumbai time-lapses) | individuals | **DROP**: licensed stock (Pexels, Pixabay) city-at-dusk instead |
| Hqz_XNGmMuM Electrical jugaad, cq07C_gMT3M Utkarsh TVC | individual / an ad | **DROP**: the Commons Mysuru tower (CC BY-SA) and stock |
| XutvkMdJxSQ, 576QdR6qNIo (BESS) | individuals | **DROP**: licensed stock, labelled ILLUSTRATIVE FOOTAGE |

Stills to fetch from the cloud (no phone needed): the IGEF PDF photos and schematics, Commons (NTPC plant, Bhadla and
Pavagada satellite, Tehri dam and powerhouse, the Mysuru tower, the Pi DATACENTERS racks), PIB photos for Tehri and
Pinnapuram. Every one is logged in `media_manifest.csv` with its licence before use.
Sounds: the 10 Freesound pages are leads. Each page's CC0 badge is opened again before download.

**Termux line (16 spans, each widened by 3 s on both sides so we can choose the clean 5 s ourselves):**
```
curl -sL https://raw.githubusercontent.com/mkmk749278/Be-Practical-with-Kishore/main/scripts/termux_fetch_to_drive.sh | bash -s -- English/grid-7pm "https://www.youtube.com/watch?v=n2524BixrHc@00:22-00:33" "https://www.youtube.com/watch?v=n2524BixrHc@01:05-01:16" "https://www.youtube.com/watch?v=n2524BixrHc@02:11-02:22" "https://www.youtube.com/watch?v=N9OqME0ZTP4@00:31-00:42" "https://www.youtube.com/watch?v=N9OqME0ZTP4@01:09-01:20" "https://www.youtube.com/watch?v=N9OqME0ZTP4@01:42-01:53" "https://www.youtube.com/watch?v=jyDma0ERFFc@01:15-01:26" "https://www.youtube.com/watch?v=jyDma0ERFFc@01:33-01:44" "https://www.youtube.com/watch?v=VyTY1M66mUc@00:11-00:22" "https://www.youtube.com/watch?v=VyTY1M66mUc@02:25-02:36" "https://www.youtube.com/watch?v=YLOMS0rHyZA@01:49-02:00" "https://www.youtube.com/watch?v=Ways5oPPCms@01:07-01:18" "https://www.youtube.com/watch?v=Ways5oPPCms@01:39-01:50" "https://www.youtube.com/watch?v=Ways5oPPCms@02:02-02:13" "https://www.youtube.com/watch?v=Ways5oPPCms@03:15-03:26" "https://www.youtube.com/watch?v=Ways5oPPCms@03:29-03:40"
```

## Footage as fetched (2 DEC, contact sheets `assets/sheets/official_*.jpg`, 4 frames a clip)
The owner ran Gemini's own Termux line on 1 DEC: 27 of 28 in Drive `footage/` (#24 failed). Gemini's span
descriptions are **NOT CONFIRMED** for 10 of the 16 official clips:

| Clip | Gemini said | What is in it | Usable |
|---|---|---|---|
| 01 Grid-India | NLDC wide | 0–2 s sign and MoP logo; **2.5–5 s the real control room, operators and the wall** | 2.5 s |
| 02 Grid-India | operators at desk | a meeting room, then a title card | 0 |
| 03 Grid-India | engineer at screens | 0–1 s operator on the phone; then crowds and a street | ~1 s |
| 07 NTPC | plant at dusk | engineers in hard hats (0–1 s), plant in **daylight** (1.5–4 s), then a "Navratna" caption | ~3 s |
| 08 NTPC | control room | coal yard and conveyor with captions; lake and plant clean at the end | ~1 s |
| 09 NTPC | conveyors | wind turbine, then logo animation | 0 |
| 10 NTPC Kanti | boiler house | a George Fernandes graphic and "1985" | 0 |
| 11 NTPC Kanti | control room | **0–1 s boiler-house steam piping**; logo; turbine floor | ~1.5 s |
| 12 The Hindu | Bhadla at noon, no text | Bhadla at **sunset** with "Bhadla Solar Park" burned in and the TH bug | 0 |
| 13 The Hindu | Bhadla sunset | the PM at Glasgow; a wind turbine with the TH bug | 0 |
| 14 NTPC | solar park drone | a conference room | 0 |
| 15–19 THDC | dam, Koteshwar, machine hall, engineers | executives at their desks, "CORPORATE FILM" bug | 0 |

The other 11 clips are from individual uploaders (5 vertical), dropped on licence (above).
**Fix:** fetch the six official films whole and scan them ourselves (Termux line in the chat, 2 DEC).
