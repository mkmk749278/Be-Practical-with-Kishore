# channel-growth: handoff (4 DEC 2026)
- Owner asked Gemini (analytics-audit): "What should we do more of to get more subscribers?"
- Gemini round 1 (1:05 PM IST): verdict QUESTION, saved in `review/gemini_analytics-audit.md`. It needs the 28-day
  Studio numbers: subscribers per video, traffic sources, and the paid Shorts ad results. Our YouTube token has no
  analytics scope (`youtube.force-ssl` only), so the owner sends three Studio screenshots.
- Next session: when the screenshots arrive, write the numbers in a reply file and run
  `scripts/gemini_handoff.sh reply channel-growth analytics-audit MSG.md --pr <your PR>`, subscribe to that PR,
  send the printed email. Correct in the reply: india-chip-fab-wall is already released (1 DEC). Check Gemini's
  claims (e.g. the phwr-700 subscribe-slate drop at 6:31) before passing any of it to the owner.
