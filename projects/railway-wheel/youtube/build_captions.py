"""Captions and chapter times on the film's own timing (with the added pauses): youtube/captions.en.srt, youtube/chapters.txt."""
import json, pathlib
P = pathlib.Path(__file__).resolve().parent.parent
T = json.loads((P / "vo/timing_film.json").read_text())
fps, S = T["fps"], T["sentences"]
words = {}
for w in T["words"]:
    words.setdefault(w["s"], []).append(w)

def ts(x):
    ms = round(x * 1000)
    return f"{ms//3600000:02d}:{ms//60000%60:02d}:{ms//1000%60:02d},{ms%1000:03d}"

cues = []
for s in S:
    toks, W = s["text"].split(), words[s["id"]]
    n = len(s["text"]) // 85 + 1 if len(toks) == len(W) else 1  # at most two lines of about 42 letters
    size, i = len(s["text"]) / n, 0
    for k in range(n):
        j = i + 1
        while j < len(toks) and (k == n - 1 or len(" ".join(toks[i:j + 1])) <= size + 4):
            j += 1
        cues.append([W[i]["f0"] / fps, (W[j - 1]["f1"] if j < len(toks) else s["f1"]) / fps, " ".join(toks[i:j])])
        i = j
        if i >= len(toks):
            break
for a, b in zip(cues, cues[1:] + [[T["duration"], 0, ""]]):
    a[1] = min(a[1] + 0.25, b[0])
(P / "youtube/captions.en.srt").write_text("\n".join(f"{i}\n{ts(a)} --> {ts(b)}\n{t}\n" for i, (a, b, t) in enumerate(cues, 1)))
seen, out = set(), []
for s in S:
    if s["chapter"] not in seen:
        seen.add(s["chapter"])
        t = int(s["f0"] / fps)
        out.append(f"{t//60}:{t%60:02d} {s['chapter']}")
(P / "youtube/chapters.txt").write_text("\n".join(out) + "\n")
print(len(cues), "captions, longest", max(len(c[2]) for c in cues), "letters, shortest", round(min(c[1] - c[0] for c in cues), 2), "s, last ends", round(cues[-1][1], 2))
