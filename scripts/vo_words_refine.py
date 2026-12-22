#!/usr/bin/env python3
"""Put every word of vo/timing.json on the voice's own word, not on a length estimate (PLAYBOOK §6.7, §9.3).

vo_lock.py places sentences from silences and spreads words by spoken length. That is close, but a name or a number
can land 0.2–0.4 s off, and word-by-word sync needs it on the syllable. This keeps the locked script as the truth and
only borrows times: faster-whisper (word timestamps) hears the take, its words are matched to the script's words
sentence by sentence (difflib on normalised text, numbers spoken as words), and each matched script word takes the
heard start and end, clamped inside its sentence. Unmatched words are re-spread between their matched neighbours by
spoken length. Every word gets `heard: true|false`; frames are recomputed. Writes vo/timing.json in place (the old
one kept as vo/timing_spread.json) and prints the share heard.

Usage: scripts/vo_words_refine.py projects/<slug> [--model small.en]
"""
import argparse
import difflib
import json
import re
import shutil
import subprocess
from pathlib import Path

import numpy as np

SR = 16000


def norm(w: str) -> str:
    return re.sub(r"[^a-z0-9]", "", w.lower())


def load(p: Path) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("film", type=Path)
    ap.add_argument("--model", default="small.en")
    a = ap.parse_args()
    tpath = a.film / "vo" / "timing.json"
    T = json.loads(tpath.read_text())
    fps = T["fps"]
    audio = a.film / "assets" / "vo" / T["audio"]

    from faster_whisper import WhisperModel  # pinned 1.1.1 in the session
    model = WhisperModel(a.model, device="cpu", compute_type="int8")
    segs, _ = model.transcribe(load(audio), language="en", word_timestamps=True, beam_size=5,
                               vad_filter=False, condition_on_previous_text=False)
    heard = []
    for s in segs:
        for w in s.words or []:
            n = norm(w.word)
            if n:
                heard.append((n, w.start, w.end))

    words = T["words"]
    sents = T["sentences"]
    by_s: dict[int, list[int]] = {}
    for i, w in enumerate(words):
        by_s.setdefault(w["s"], []).append(i)

    hi = 0
    n_heard = 0
    for s in sents:
        idx = by_s.get(s["id"], [])
        if not idx:
            continue
        s0, s1 = s["start"], s["end"]
        # heard words that fall in this sentence (with a little slack)
        cand = [k for k in range(len(heard)) if heard[k][1] >= s0 - 0.35 and heard[k][2] <= s1 + 0.35]
        script = [norm(words[i]["w"]) for i in idx]
        hw = [heard[k][0] for k in cand]
        sm = difflib.SequenceMatcher(a=script, b=hw, autojunk=False)
        got: dict[int, tuple[float, float]] = {}
        for blk in sm.get_matching_blocks():
            for j in range(blk.size):
                k = cand[blk.b + j]
                got[blk.a + j] = (max(s0, heard[k][1]), min(s1, heard[k][2]))
        # fill the rest between matched neighbours by spoken length
        anchors = sorted(got)
        times: list[tuple[float, float] | None] = [got.get(j) for j in range(len(idx))]
        j = 0
        while j < len(idx):
            if times[j] is not None:
                j += 1
                continue
            k = j
            while k < len(idx) and times[k] is None:
                k += 1
            lo = times[j - 1][1] if j > 0 else s0
            hi_t = times[k][0] if k < len(idx) else s1
            if hi_t < lo:
                hi_t = lo
            lens = [max(1, len(script[m])) for m in range(j, k)]
            tot = sum(lens)
            t = lo
            for m, L in zip(range(j, k), lens):
                d = (hi_t - lo) * L / tot
                times[m] = (t, t + d)
                t += d
            j = k
        prev_end = s0
        for m, i in enumerate(idx):
            st, en = times[m]
            st = max(st, prev_end)
            en = max(en, st + 0.02)
            words[i]["start"] = round(st, 3)
            words[i]["end"] = round(en, 3)
            words[i]["startFrame"] = int(round(st * fps))
            words[i]["endFrame"] = int(round(en * fps))
            words[i]["heard"] = m in got
            n_heard += m in got
            prev_end = en
        hi += 1

    shutil.copy(tpath, tpath.with_name("timing_spread.json"))
    tpath.write_text(json.dumps(T, indent=1, ensure_ascii=False))
    print(f"{n_heard}/{len(words)} words placed on the heard word ({100 * n_heard / len(words):.0f}%)")


if __name__ == "__main__":
    main()
