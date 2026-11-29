# Handoff · india-chip-fab-wall

## Where it stands (29 NOV 2026)
- **Step 2 research done:** the Gemini dossier (83 pages) and `handoff/from_gemini.md` pulled from Drive and read as
  leads; primary sources opened by us (PIB ×15, ASML ×2, ZEISS, Intel, US Commerce BIS, Lok Sabha USQ 5316, ThePrint,
  Mint, ET, Tom's Hardware, Counterpoint, SEMI F47 via Advanced Energy). `research/landscape.md`, `search_terms.md`,
  `claims.csv` (42 rows).
- **Gemini leads that failed (never re-add):** the WEF "wafers leaving the factory door" quote (C37), "99.5% of US
  defence systems" (C38), "80% of volume on 28 nm and older" (replaced by C32), the "50-millisecond" sag (replaced by
  SEMI F47 200 ms, C34), the Lok Sabha "FY 2029–30" PDF (wrong file), "₹1.26 lakh crore" (PIB: about ₹1.25, C40). And
  the draft title's "Zero Phone Chips" is false (Micron Sanand memory for mobile devices, C05).
- **Step 3 plan v2** in `plan.md` (v1 + the independent review's 21 findings, `review_plan_v1.md`). Key fix: light sets how many passes each layer needs (cost), not a hard wall; DUV multi-patterning reached 7 nm.
- **Gate 1 locks (owner, 29 NOV):** title "India's ₹91,000 Cr Chip Fab. Why Only 28 nm?"; T&C "28 NM WALL" vs "WHY NOT THIS?"; bridge on SEMI F47 (a fifth of a second). Recorded in `plan.md` §0.

- **Plan approved (owner, 29 NOV).** Narration v1 written: `vo.txt` (1,779 words, 9,899 characters, one take),
  `narration.md` (promise check, creative pass). `spoken_english_check.py` and `claims_check.py` pass (52 rows; cut
  and wrong leads in `claims_cut.csv`). New pronunciation rows: A-S-M-L, T-S-M-C, P-S-M-C, S-M-I-C, S-C-L, I-B-S, A-I,
  Dholera, Zeiss, Dimensity.
- **Gemini fact-check + narration review: APPROVED** (52/52 rows, 29 NOV 12:02 IST); checked in `review/gemini_fact-check_check.md`, five source upgrades applied, `claims_check.py` passes. **Narration APPROVED by the owner (29 NOV, about 1:00 PM IST); he records in the ElevenLabs app**, two takes: `vo_block1.txt` (5,711 characters, about 7 min) and `vo_block2.txt` (4,187, about 5 min), split before the mid-roll ask. Takes → Drive `vo/raw/`. Then: Resemble Enhance (`modal-enhance`), `vo_take_check.py`, `vo_rejoin.py`, Gemini `audio-audit`, one MP3 to the owner. In parallel: Blender heroes H1–H3 and footage requests.

## Next steps, in order
1. Owner approves the plan and promise → lock §2 of `plan.md` and `youtube/metadata.json` title_history.
2. Blender heroes H1–H3: four 640 px test stills, then `blender-render.yml` (≤ 15 shards). Footage requests
   (`/source-media`): PIB galleries (Micron Sanand, FSA signing, foundation stone, SCL 2025 visit), ISRO launches,
   Dholera aerials, an Indian home tube light. Official India map only.
3. Step 4 `/fact-check` at max: every `unverified` row (C04, C15, C25, C29, C33, C35, C36, C41, C42) and the
   [to source] items in `plan.md` (processor birthplace, amber lithography light, no anchor buyer, Indian hands at
   Dholera, a blink's duration, a second SEMI F47 source, the rupee rate for OUR CALCULATION rows).
4. Narration: the opening first through the promise check.
5. Mid-roll ask and bridge are drafted in `plan.md` §7; no release day or time anywhere.
