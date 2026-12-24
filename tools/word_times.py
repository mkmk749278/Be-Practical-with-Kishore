#!/usr/bin/env python3
"""Word-level timing of a final voice take against its locked script (PLAYBOOK §9.4, §10).

faster-whisper (CPU, word timestamps) hears the take; its words are then matched to the script's words with difflib,
so every word of vo.txt gets the heard start/end (unmatched script words are interpolated between matched neighbours).
The script stays the truth: Whisper only gives the clock.

Usage: tools/word_times.py VOICE.wav vo.txt OUT.json [--model small.en]
Writes OUT.json: {"duration", "fps":60, "words":[{"i","w","start","end","f0","f1","heard","sent"}], "sentences":[...]}.
"""
import argparse, difflib, json, re, subprocess

ap = argparse.ArgumentParser()
ap.add_argument("wav"); ap.add_argument("script"); ap.add_argument("out")
ap.add_argument("--model", default="small.en"); ap.add_argument("--fps", type=int, default=60)
# 0 = no prompt: on a 36 s Short take (9 DEC) the script prompt made Whisper skip the take's own first 10 s
ap.add_argument("--prompt-lines", type=int, default=3)
a = ap.parse_args()

norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower().replace("’", "'"))
lines = [l.strip() for l in open(a.script, encoding="utf-8") if l.strip() and not l.startswith("#")]
sents, words = [], []
for line in lines:
    for s in re.split(r"(?<=[.?!])\s+", line):
        if not s: continue
        si = len(sents); first = len(words)
        for tok in s.split():
            words.append({"i": len(words), "w": tok, "sent": si})
        sents.append({"i": si, "text": s, "w0": first, "w1": len(words) - 1})

from faster_whisper import WhisperModel
m = WhisperModel(a.model, device="cpu", compute_type="int8")
# decoded here by ffmpeg: faster-whisper's own reader breaks with newer PyAV versions (24 DEC 2026)
import numpy as np
pcm = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", a.wav, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                                   capture_output=True, check=True).stdout, np.float32)
segs, info = m.transcribe(pcm, language="en", word_timestamps=True, beam_size=5, vad_filter=False,
                          initial_prompt=" ".join(lines[:a.prompt_lines]) or None)
heard = [w for seg in segs for w in seg.words]
H = [norm(w.word) for w in heard]; S = [norm(w["w"]) for w in words]
sm = difflib.SequenceMatcher(None, S, H, autojunk=False)
for blk in sm.get_matching_blocks():
    for k in range(blk.size):
        w = words[blk.a + k]; h = heard[blk.b + k]
        w.update(start=round(h.start, 3), end=round(h.end, 3), heard=True)
# interpolate the rest
known = [i for i, w in enumerate(words) if w.get("heard")]
for i, w in enumerate(words):
    if w.get("heard"): continue
    w["heard"] = False
    prev = max([k for k in known if k < i], default=None); nxt = min([k for k in known if k > i], default=None)
    t0 = words[prev]["end"] if prev is not None else 0.0
    t1 = words[nxt]["start"] if nxt is not None else info.duration
    lo = prev if prev is not None else -1; hi = nxt if nxt is not None else len(words)
    n = hi - lo - 1; j = i - lo
    w["start"] = round(t0 + (t1 - t0) * (j - 1) / n, 3); w["end"] = round(t0 + (t1 - t0) * j / n, 3)
# Snap to the audio: Whisper stretches a word after a pause back into the silence (about 0.5 s early on this voice),
# and a word before a pause on into it. A quiet run is 12 dB above the take's 10th-percentile level, 10 ms frames.
import numpy as np
sr = 16000
x = np.frombuffer(subprocess.check_output(["ffmpeg", "-v", "error", "-i", a.wav, "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"]), np.float32)
h = sr // 100
db = 20 * np.log10(np.sqrt(np.add.reduceat(x[: len(x) // h * h] ** 2, np.arange(0, len(x) // h * h, h)) / h) + 1e-9)
q = db < np.percentile(db, 10) + 12
resumes = [i / 100 for i in range(1, len(q)) if q[i - 1] and not q[i]]
falls = [i / 100 for i in range(1, len(q)) if not q[i - 1] and q[i]]
snapped = 0
for w in words:
    r = [t for t in resumes if w["start"] < t < min(w["start"] + 0.8, w["end"] - 0.05)]
    if r: w["start"] = r[-1]; snapped += 1
    f = [t for t in falls if max(w["end"] - 0.8, w["start"] + 0.05) < t < w["end"]]
    if f: w["end"] = f[0]
for w in words:
    w["f0"] = round(w["start"] * a.fps); w["f1"] = round(w["end"] * a.fps)
for s in sents:
    s["start"] = words[s["w0"]]["start"]; s["end"] = words[s["w1"]]["end"]
    s["f0"] = round(s["start"] * a.fps); s["f1"] = round(s["end"] * a.fps)
json.dump({"duration": round(info.duration, 3), "fps": a.fps, "matched": len(known), "total": len(words),
           "words": words, "sentences": sents}, open(a.out, "w"), indent=1)
print(f"snapped {snapped}; {len(known)}/{len(words)} script words heard; {len(sents)} sentences; {info.duration:.1f} s")
