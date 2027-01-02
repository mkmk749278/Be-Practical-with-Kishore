# Our check of Gemini's audio audit (2 JAN 2027, 10:35 AM IST)
- **CONFIRMED: "Calcutta Metro" for "Kolkata Metro"** (S48). A second listener (faster-whisper) hears "Calcutta" too. Our first take check had marked the word, in a list of about 90 false alarms (mostly numbers). *Lesson:* read every flagged NAME one by one; only numbers may be skipped.
- **Fixed without a re-take:** ", or the Calcutta Metro" lifted out between two silences (`vo/lift_kolkata.py`); no word spliced in; 1.20 s returned as quiet after the sentence, so nothing else moved. Listened back: "And if you've taken a local train, poured wheels may have carried you too." W42 still holds (suburban trains).
- **Gemini asked for a one-sentence re-take: declined.** The sentence says its point without the Metro, and the owner has no manual steps.
- **CONFIRMED:** every other name and number, the enhanced take over the raw one, no clicks.
- **Ideas:** kitchen tear and the pencil list are already in the picture; the coin sound is in the mix; the maker's stamp on the rim is a lead, not checked, not used.
- **AUDIO APPROVED (Claude and Gemini)** with this one change.
