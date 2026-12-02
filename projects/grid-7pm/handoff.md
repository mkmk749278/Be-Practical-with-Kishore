# Handoff · grid-7pm (started 1 DEC 2026)

**Where it stands:** Step 2 (research). `brief.md` written; angle picked; `research/landscape.md` draft 1 and a
draft `claims.csv` (6 confirmed from CSE and Parliament, 12 leads). The Gemini `research` handoff
was pushed and the wake-up email sent at 20:05 IST, 1 DEC (Drive `English/grid-7pm/handoff/to_gemini.md`).

## Next steps, in order
1. **Angle picked by the owner (1 DEC):** the coal boiler that must bend, with the water battery as the turn and the AI
   data centres as the hook.
2. **Done 1 DEC:** Gemini research pulled (`review/gemini_research.md`) and checked (`review/gemini_research_check.md`);
   IGEF test-run report and four PIB releases confirmed, `claims.csv` now 26 rows. The EAC-PM paper was fetched
   by the owner from the Internet Archive (Drive `research/eacpm_wp53.pdf`) and all ten lines confirmed. Also read:
   the CEA wear-and-tear report, Rajya Sabha Q 2545, the CEA PSP table. `claims.csv` 43 rows. **Plan v2 written (1 DEC)** after the
   independent review (`review_plan_v1.md`); `claims.csv` 50 rows. **Plan APPROVED by the owner (1 DEC, ~11:10 PM IST)**: title "India Throws Away Solar. Why
   Short at Night?", thumbnail "7 PM?" split horizon. On approval, the same day: Gemini `media-scout`, H1–H3 benches on Modal, step 4 facts (steam
   temperature, time-of-day tariffs, farm pumps).
3. `research/landscape.md`: what everyone says, the primary record (CEA thermal flexibility reports and the 40% roadmap,
   Grid-India daily reports, the EAC-PM 2026 paper, the 2012 blackout inquiry, CEA PSP status), our edge in one
   sentence, the objection ledger, the story bank (15+), pictures, `search_terms.md`, draft `claims.csv`.
4. The plan (§5) with the locked promise. It must answer the chip film's bridge line: "Who keeps your lights on then?"

## Open film before this one
`india-chip-fab-wall` was released on 1 DEC (`xdbS5nnQeFQ`; the owner rendered and uploaded it).

## Research notes (1 DEC)
- **Unread primary sources:** eacpm.gov.in returned 503 (the EAC-PM paper); its certificate chain also fails curl. The
  CEA wear-and-tear report PDF (`cea.nic.in/.../tprm/2026/08/18082026_Wear_and_Tear_Report_Final_2.pdf`) and the CEA PSP
  status PDFs 404: find their new links on cea.nic.in. CSE *Flex to Fix* downloaded and read.
- **Honesty point for the plan:** the boiler-damage story is contested. NTPC says flexing raises tube leaks (692 since
  FY22); the CEA panel found no damage it could pin on 55% running. Say "not proven yet", never "bending cracks
  India's boilers".
- **Title risk:** PHWR (a breakthrough frame) has 998 views in 4 days; catapult (31K) and Arjun (18K) were "₹ X has no
  Y". Keep the contradiction in this title: e.g. the ₹5,983 crore of sunlight thrown away at noon vs the shortage at
  night.

## 1 DEC night: plan approved → narration v1
- Plan approved (title "India Throws Away Solar. Why Short at Night?", thumbnail "7 PM?").
- **Narration v1** (`narration.md`, `vo.txt`): spoken-English and claims gates pass; promise check and creative pass in
  `narration.md`. 9,461 characters, one take.
- **Gemini, one combined request (23:30 IST):** narration-review + fact-check + media-scout (it replaced the 23:06
  media-scout request: the Drive `to_gemini.md` is one file, so a second push overwrites the first; lesson for §13.3).
- Next, in order: `pull grid-7pm` → `review/gemini_narration-review_check.md` → fixes → **send narration to the owner
  for approval** → recording block. In parallel: the Termux footage line from the scout; H1–H3 Blender scenes and the
  Modal 10-frame bench (cost first).

## 2 DEC: thumbnails from Gemini
- Owner rule (2 DEC): Gemini makes thumbnails; Claude removes the visible mark (PLAYBOOK §15.2). The owner's three in
  Drive `thumbnails/` checked against the plan: all three keep the promise. Cleaned, 16:9, 1280×720 JPG as
  `thumbnails/thumb_0*_clean.jpg`; "SAME POWER?" got the plan's "EXCHANGE PRICE, PER UNIT" label (G35). Feed check passed.
- Knock-on for the film: the opening's first frame (H3 Blender plate) must match the main thumbnail's look (solar field
  at noon left, coal plant glowing at dusk right); the Gemini image itself never goes in the film.

## 2 DEC morning: Gemini reply checked, narration v2
- Gemini's combined reply pulled and checked: `review/gemini_narration-review_check.md`. G47 "dead" NOT CONFIRMED (Deccan
  Herald live, quote verbatim). Narration v2: exhaust gas, Ramagundam split (keeps "up to"), Shree Cement named,
  two-shift wording (G44), gas line moved so ch. 3 ends on "Thrown away at noon." Gates pass.
- Footage: 16 spans from Grid-India, NTPC, THDC and The Hindu kept; 12 individual creators' clips dropped (licence rule).
  The Termux line is in the check file and went to the owner.
- **Next:** the owner approves the narration → recording blocks (Akash, v4) → `vo_take_check.py`. In parallel: Termux
  footage → `gdrive_pull.sh` → contact sheets; Commons/PIB stills; H1–H3 Blender and the Modal 10-frame bench (cost first).
## 2 DEC ~9:45 AM IST: footage check (second session)
- Termux run 1 (28 spans): 27 arrived, only ~5 usable, Gemini's timestamps were guessed (`review/footage_check_2026-12-02.md`).
- Termux run 2 (5 full corporate films): all five in Drive `footage/` by 9:52 AM IST (Grid-India 398 s, NTPC 2024,
  NTPC Kanti, NTPC 2023, THDC 2025). Next: scrub them ourselves for every beat.
- Audio: the owner generated and approved the take (2 DEC) and sent it in the chat at 10:39 AM IST (9:50, one take,
  -22.8 LUFS). Now in Drive `vo/raw/grid7pm_take01.mp3`. Aligned to `vo.txt` (`align/`, 198 sentences, 187 high
  confidence); `vo_take_check.py` OK (0.298 s a word, no long silences). modal-enhance run 46815446670: enhance OK,
  `vo/enhanced/grid7pm_take01_enh.wav` in Drive (589.8 s, 24-bit; the run shows red only because the link step after
  the upload failed). Re-checked: `vo_take_check.py` OK, top end +2.5 dB, one 0.2 s dip at 1:56. Gemini `audio-audit`
  sent 10:57 AM IST (asks APPROVED / APPROVED-RAW / FIX). Next: `pull grid-7pm` → `review/gemini_audio-audit_check.md`
  → the owner approves the final audio.

## 2 DEC 11:25 AM IST: audio final
- Gemini audio audit v1 (raw only, WAV too big for its connector) then v2 (both files, A/B by ear): zero wrong words,
  numbers, acronyms and names clean, no re-takes; v2 APPROVED-ENHANCED. Checked: `review/gemini_audio-audit_check.md`.
- **Final voice: Drive `vo/enhanced/grid7pm_take01_enh.wav`** (589.8 s, 44.1 kHz 24-bit), timed by `align/align.json`
  (198 sentences; re-time on the WAV before the word map: the MP3 has a 15 ms priming offset).
- Next: word-by-word timing and the word map (§10) on the enhanced WAV; scrub the five full films for every beat;
  H1–H3 Blender scenes and the Modal 10-frame bench (cost first).
