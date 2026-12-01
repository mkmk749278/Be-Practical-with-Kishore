---
repo: Be-Practical-with-Kishore
slug: grid-7pm
task_type: media-scout
created_ist: 2026-12-01 23:06 IST
return_path: English/grid-7pm/handoff/from_gemini.md
---

# Request for Gemini: media-scout, grid-7pm

## Files in Drive to inspect
- The approved plan: plan.md (attached below; §7 beat sheet). The word map comes later; use this list:
  1. Grid-India / NLDC or an RLDC control room with engineers at work (New Delhi or a region), any year.
  2. An Indian coal power plant: exterior at dusk or night (cooling towers, boiler house lit), and a unit control room with
     operators (NTPC Dadri UP, Ramagundam Telangana, Mouda Maharashtra, Tata Maithon Jharkhand, DVC Andal West Bengal
     preferred; any Indian plant otherwise). Boiler house interior, coal mills, coal conveyors.
  3. Indian solar parks at midday (Bhadla Rajasthan, Pavagada Karnataka, Rewa MP, Kurnool AP), and a solar park at sunset.
  4. Tehri pumped storage (Uttarakhand): the dam, the Koteshwar dam, the underground machine hall, the variable-speed
     units, THDC engineers (PIB/THDC film "Tehri PSP: India's First 1000 MW Variable Speed", THDC India Limited YouTube).
  5. Pinnapuram IREP near Kurnool (Andhra Pradesh): upper and lower reservoirs, the powerhouse, the solar and wind.
  6. An Indian city's evening: windows lighting up across a skyline at dusk (Mumbai, Delhi, Hyderabad, Chennai), streets
     with fans and ACs, a home at 7 PM. Real, never AI.
  7. Transmission towers and lines at sunset in India.
  8. A data centre hall with racks (any; generic stock is fine, labelled ILLUSTRATIVE FOOTAGE), and an Indian data
     centre exterior if licensed (Navi Mumbai, Chennai, Hyderabad).
  9. Hydro power station at evening (any Indian), a battery storage yard in India (Rajasthan/Gujarat BESS).
  10. Sounds (Freesound CC0): metal pipe ticking/expanding as it heats, a boiler/furnace roar, a ceiling fan, a pressure
      cooker whistle, water rushing in a tunnel, a server-room hum, an old wall clock tick.

## Specific checks requested
1. For every beat in the shot list, find real footage or photos of the real Indian place, machine or people, in this
   order: Indian government and agencies (PIB, GODL-India, ISRO, DRDO, Indian Navy/MoD, ministries), Wikimedia Commons,
   YouTube videos marked Creative Commons ("Reuse allowed"), Pexels/Pixabay real footage (never AI-generated), NASA/ESA.
   Only if nothing licensed shows the real Indian subject: a news or company video for a short excerpt (at most 5 s,
   no logo or ticker in the span, credited on screen).
2. Watch every span yourself and give exact seconds (MM:SS-MM:SS) where the picture is clean: no watermark, ticker,
   logo, burned-in text, foreign site passed off as Indian, or AI-generated look. Say what is in the frame.
3. Return ONE click-to-copy Termux line for all YouTube spans, in exactly this form (the owner runs it once on the
   phone; it downloads only the ranges over the phone's Indian mobile network and puts them in Drive footage/):
   curl -sL https://raw.githubusercontent.com/mkmk749278/Be-Practical-with-Kishore/main/scripts/termux_fetch_to_drive.sh | bash -s -- English/grid-7pm "URL@MM:SS-MM:SS" "URL@MM:SS-MM:SS"
4. A table: beat, source URL, licence, span, what is in it, the on-screen credit.
5. For each Freesound sound you suggest: the page URL and its licence (CC0 only).
Do not suggest AI-generated images or video of any kind.
