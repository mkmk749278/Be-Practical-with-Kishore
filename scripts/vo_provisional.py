#!/usr/bin/env python3
"""A provisional vo/timing.json from vo.txt alone, so a film's scenes can be built and checked before the take
exists (tejas-kaveri, 12 DEC: the owner records in the morning). Same shape as vo_lock.py's output, with
"provisional": true; vo_lock.py on the approved take replaces it, and every scene re-flows (scenes only name sentences
and words, never frames).

Pace: Akash on Eleven v4 reads about 172 words a minute overall, pauses included (electronics take01: 1,641 words
in 9:33); words share a sentence's time by spoken length; 0.35 s after a sentence, 0.9 s after a paragraph.

Usage: scripts/vo_provisional.py projects/<slug> [--wpm 172] [--fps 60] [--outro 2]
"""
import argparse
import json
import re
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from vo_lock import split_sentences  # noqa: E402


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("film", type=Path)
    ap.add_argument("--wpm", type=float, default=172)
    ap.add_argument("--fps", type=int, default=60)
    ap.add_argument("--outro", type=float, default=2.0)
    a = ap.parse_args()
    text = (a.film / "vo.txt").read_text(encoding="utf-8")
    paras = [p for p in text.split("\n") if p.strip()]
    sents, last_in_para = [], []
    for p in paras:
        ss = split_sentences(p)
        sents += ss
        last_in_para += [False] * (len(ss) - 1) + [True]
    chap = [l.split("\t", 1) for l in (a.film / "vo" / "chapters.tsv").read_text().splitlines() if "\t" in l]
    # the pace is overall (pauses included), as measured on real takes
    n_words = sum(len(x.split()) for x in sents)
    pauses = sum(0.9 if e else 0.35 for e in last_in_para) - 0.9
    units = sum(len(x.split()) * (1.0 if len(x.split()) > 3 else 1.25) for x in sents)
    sec_per_word = (n_words * 60.0 / a.wpm - pauses) / units
    t, fps = 0.0, a.fps
    S, W, C = [], [], []
    title = chap[0][1] if chap else ""
    for i, s in enumerate(sents):
        for pre, ttl in chap:
            if s.startswith(pre.strip()):
                title = ttl.strip()
                C.append({"title": title, "start": round(t, 3), "startFrame": round(t * fps)})
        words = s.split()
        weights = [max(2, len(re.sub(r"[^A-Za-z0-9]", "", w))) for w in words]
        dur = sec_per_word * len(words) * (1.0 if len(words) > 3 else 1.25)
        t0 = t
        for w, k in zip(words, weights):
            d = dur * k / sum(weights)
            W.append({"s": i, "w": w, "start": round(t, 3), "end": round(t + d, 3), "startFrame": round(t * fps),
                      "endFrame": round((t + d) * fps), "heard": False})
            t += d
        S.append({"id": i, "chapter": title, "text": s, "spoken": s, "start": round(t0, 3), "end": round(t, 3),
                  "startFrame": round(t0 * fps), "endFrame": round(t * fps)})
        t += 0.9 if last_in_para[i] else 0.35
    t -= 0.9
    out = {"fps": fps, "audio": "", "provisional": True, "sentences": S, "words": W, "chapters": C,
           "duration": round(t, 3), "voDurationInFrames": round(t * fps), "outro": a.outro,
           "durationInFrames": round((t + a.outro) * fps)}
    (a.film / "vo" / "timing.json").write_text(json.dumps(out, indent=1))
    print(f"{len(S)} sentences, {len(W)} words, {int(t // 60)}:{t % 60:04.1f} (provisional, {a.wpm:.0f} wpm)")


if __name__ == "__main__":
    main()
