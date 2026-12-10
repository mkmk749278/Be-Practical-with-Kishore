# Audio check, electronics_take01 (10 DEC 2026)

- Raw: Drive `vo/raw/electronics_take01.mp3`, 572.8 s (9:33), owner's ElevenLabs take of narration v7.
- Enhanced: Resemble Enhance on Modal (`modal-enhance.yml` run 48493930662, success) → `vo/enhanced/electronics_take01_enh.wav` + `.mp3`.
- Take check (`vo_take_check.py`, 196 sentences, median 0.286 s a word): **OK**, no squeezed or stretched line.
- A/B: same length (572.76 s); loudness −23.1 → −22.0 LUFS, LRA 3.8 → 3.2; 6 kHz+ band −41.5 → −38.8 dB (no
  dulling); 100 ms energy diff: **0 windows** more than 8 dB off the median (+1.6 dB); noise floor −77.9 → −80.4 dB.
- Word check (faster-whisper small.en over the whole take, medium.en on doubtful lines): every difference is a numeral
  or a sound-alike ("bear" for bare, "Keynes" for Kaynes, "everyone" for every one). Nothing skipped or added.
- **Listen by ear:** 5:01, "But approval isn't production." Both models heard "approval is in production": the
  "-n't" is soft, and the meaning flips if a viewer hears it that way. Also 1:41 "And the cases?" (heard as "the case
  is"; harmless). Captions will show the written words.
- Decision: the enhanced take is used (owner, 10 DEC: "Resemble enhance and use it"; 5:01 heard clearly by the owner). AUDIO APPROVED.
