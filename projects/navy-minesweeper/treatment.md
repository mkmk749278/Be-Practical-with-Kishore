# Treatment · navy-minesweeper (23 DEC 2026)

## The bet, in pictures
The film walks backwards. The made world is **a sea chart**: deep teal water, depth lines, soundings, cream paper. On it one line of bare
footprints and one very big year, always in the same place (`Walk`); a year is crossed out when the ship was not lost there. 2010 is the only
year in orange. Then the walk turns and runs forward to 2023.

## Two worlds
- **Under water and in the hall (Blender Cycles, OUR ILLUSTRATION):** `mine` (a horned mine under a hull = the main thumbnail, then the hornless one on the
  seabed), `hall` (the cradle with no ship), `kadhai` (the compass test), `layers` (cloth and resin in a mould), `outline` (the 87 m outline over the 60 m one).
- **The chart (Remotion):** the needle inside the mine under a steel and a plastic hull, the Gulf map, the table with two papers, the hall beside a dashed ship,
  the two ships to one scale, the ship that stays outside, the one line to look for on the order, the list of India's missing parts.
- Orange = India's plan and the hall; blue = the new ship in the Navy's paper; red = what went missing.

## Real pictures
Real pages with the exact words lit: Parliament's defence committee (25th and 40th reports), Goa Shipyard's annual report 2025-26, the Navy's 2023 request.
Real photographs: the hall itself and the yard (from the yard's report), INS Kozhikode at the jetty and at sea (Indian Navy, GODL-India).
Real footage: US Navy and Marine Corps (public domain), Defence Australia, Naval Group, Naval News, Elan Yachts, Goa Shipyard's launch day (each use <= 4.8 s, credited), Pixabay.

## Honesty
- American, Australian and Dutch ships are named as such on screen wherever the voice is about India.
- No photo is pointed out as Commodore Advani: none we have is captioned with him, so his name sits over the ship he commanded.
- The deal table is tagged AS TOLD BY AN INDIAN OFFICIAL; the tender slip says ONE NEWSPAPER; "lost here" says OUR READING, NOT A VERDICT.
- The mine diagram shows only that a needle turns near steel: no sensor, setting or depth detail.
- A Pixabay harbour clip marked AI-generated was dropped.

## Breaks from the defaults, and why
- **Drawn pictures are about half the film** (documents and photo prints count as drawn in `shot_mix.py`): India has no such ship to film, and the paper trail is the story.
- **A year fills the screen six times:** that is the bet; it stays under 5 s each time.

## 24 DEC: our own hand, and the real place (owner)
- *Owner:* "can we refine Visuals rather than using stock images. Own creativity. Like drawing", then "3d maps views, to show real like".
- **Drawings:** the home pictures are our own (`remotion/src/parts/drawn.tsx`: the stove and the red cylinder, the empty key hook, hot milk and buttermilk, the marriage hall and the two families, the empty berth ...). Slow, wide sea views from stock are redrawn as pen and wash on the chart's own paper (`scripts/ink_wash.py`, `media/drawings.tsv`): the pen draws first,
  then the colour runs in, twelve drawings a second. Tag: DRAWN FROM FOOTAGE. No generative AI; the YouTube "altered or synthetic" answer stays No.
- **Real places in 3D:** the Strait of Hormuz, Goa and Visakhapatnam from this winter's satellite photos on true land heights (`fetch_terrain.py`, `fly_over.py`), credited on screen.
  Visakhapatnam's evening light is ours and says so.
- **What stays real:** the hall, INS Kozhikode, the papers, launch day, the foreign ships doing the job.
- **Sound:** 53 opened silences instead of 80 (`vo/pauses_v4.txt`), six calm tracks melting over 4 s instead of nine changes of style.

## 24 DEC 2026: told forward (narration v5), breaking plan v2's bet
The bet was the walk **backwards** from 2020 to 2010. Gemini drifted there twice, by ear and on screen, and in the blind test the viewer with no interest in ships left at 1:00. Now the last ship, INS Kozhikode, is the clock: met new in 2010
with her first captain, a brass dial runs down (`ShipClock`, soft ticks), a small pill keeps the years left on screen, and it stops at her last sunset. **The new bet: one real ship as the countdown of a national delay.** New drawings: the clock, the landline.
