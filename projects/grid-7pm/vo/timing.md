# Word timing · grid-7pm (4 DEC 2026)

Voice: Drive `vo/enhanced/grid7pm_take01_enh.wav` (589.8 s). `vo/timing.json` = every word of `vo.txt` with start/end in
seconds and frames at 60 fps, made by `tools/word_times.py`:
- faster-whisper `small.en` (CPU) hears the take; 1,609 of 1,698 script words matched; the 89 unmatched are spelled
  numbers (Whisper writes digits), interpolated between matched neighbours, so a number's span is exact, its inner
  words approximate.
- Energy snap: 391 word edges moved onto where the voice resumes or falls silent (Whisper ran first words after a pause
  ~0.5 s early). Sentence starts now agree with the silence aligner (`align/align.json`) to a median of 0.01 s.
- Two sentence starts set by hand to the aligner (46 "Thermal." and 169 "Exactly the same."), where Whisper
  stayed 0.3–0.4 s late.
Cutaways land 0.15 s before their word's `start` (§9.4).
