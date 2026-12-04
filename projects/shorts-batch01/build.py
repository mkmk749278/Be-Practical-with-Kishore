#!/usr/bin/env python3
"""Build data for Shorts Batch 01 (plan.md): cut every shot from its parent film to 1080×1920, tighten the voice's dead
air, mix voice and music to −14 LUFS / −1.5 dBTP, and write remotion/src/shorts.json.

  python3 projects/shorts-batch01/build.py [s1-carrier-1961 ...]     (no argument: every Short whose sources exist)

Shots are written in the take's own time (seconds from the start of the enhanced take, as align/words_raw.json has
them); a pause longer than GAP_MAX is shortened to GAP_KEEP and every time after it moves up with it.
Each shot: (start, end, source, source_time, x_centre 0–1 of the source frame, extra). The crop is the full height of
the source by default (ZC), 9:16 wide, centred on x_centre (clamped inside the frame), scaled to 1080×1920.
"""
import json
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
A = HERE / "assets"
PUB = HERE / "remotion" / "public" / "media"
GAP_MAX, GAP_KEEP, TAIL = 0.9, 0.45, 0.3
ZC, YC = 0.86, 0.565   # default crop: drops the top 13 % of a film frame, where its burned-in tags and credits sit
SRC = {"car": A / "src" / "carrier-catapult_master_4k.mp4"}

ILL = "ILLUSTRATION"
NAVY = "VIDEO: INDIAN NAVY"
ARCH = "ARCHIVE FILM · FIRST INS VIKRANT"

SHORTS = {
    "s1-carrier-1961": {
        "music": ("pr12_shorts", 0.0),
        "key": ["1961", "nineteen", "sixty-one", "vikrant", "catapult", "ski-jump", "backwards", "fuel", "weapons", "radar",
                "china's", "kishore", "room", "ramp", "subscribe"],
        "shots": [
            (0.00, 2.30, "car", 26.0, 0.45, {"credit": ARCH}),
            (2.30, 4.75, "car", 132.6, 0.62, {"credit": ARCH}),
            (4.75, 7.60, "car", 18.0, 0.30, {"credit": NAVY}),
            (7.60, 9.62, "car", 568.0, 0.47, {"credit": NAVY}),
            (9.62, 12.40, "car", 72.0, 0.50, {"label": ILL}),
            (12.40, 15.72, "car", 78.6, 0.78, {"label": ILL}),
            (15.72, 18.22, "car", 95.0, 0.50, {"label": ILL, "zc": 0.6, "yc": 0.5}),
            (18.22, 20.12, "car", 89.0, 0.70, {"label": ILL}),
            (20.12, 22.76, "car", 403.6, 0.53, {"credit": "VIDEO: CCTV · PLA NAVY"}),
            (22.76, 25.88, "car", 277.0, 0.66, {"credit": NAVY}),
            (25.88, 28.52, "car", 273.9, 0.87, {"label": ILL + " · ANALYSTS' VIEW"}),
            (28.52, 30.95, "car", 577.6, 0.80, {"credit": NAVY}),
            (30.95, 33.35, "car", 50.4, 0.58, {"credit": NAVY}),
        ],
    },
    "s2-vikrant-boiler": {
        "music": ("pr05_counter", 0.0),
        "key": ["nineteen", "seventy-one", "vikrant", "boiler", "cracked", "cooker", "catapult", "blow", "benoy", "roy",
                "chowdhury", "steel", "bands", "empty", "fourth", "december", "sea", "hawks", "cox's", "bazar", "vir",
                "chakra", "subscribe"],
        "shots": [
            (0.00, 1.86, "car", 186.0, 0.50, {"credit": "ARCHIVE FILM · FILMS DIVISION"}),
            (1.86, 4.40, "car", 153.6, 0.50, {"label": ILL, "zc": 0.7, "yc": 0.62}),
            (4.40, 6.45, "car", 135.6, 0.50, {"credit": "PHOTO: ASHISH BHATNAGAR · WIKIMEDIA COMMONS"}),
            (6.45, 8.55, "car", 139.6, 0.52, {"credit": "PHOTO: NAYAN J NATH · CC BY-SA 4.0"}),
            (8.55, 10.30, "car", 220.4, 0.50, {}),
            (10.30, 12.12, "car", 224.2, 0.50, {"credit": ARCH}),
            (12.12, 14.42, "car", 158.6, 0.55, {"label": ILL}),
            (14.42, 16.02, "car", 200.2, 0.58, {"label": ILL}),
            (16.02, 19.00, "car", 202.4, 0.56, {"zc": 0.9, "yc": 0.45, "shade": True, "label": "CDR BENOY ROY CHOWDHURY · PHOTO: LATER YEARS", "credit": "PHOTO: PIB"}),
            (19.00, 21.22, "car", 211.0, 0.50, {"label": ILL}),
            (21.22, 23.62, "car", 216.0, 0.50, {"label": ILL}),
            (23.62, 25.42, "car", 226.0, 0.50, {"credit": ARCH}),
            (25.42, 27.40, "car", 230.0, 0.80, {"label": "COX'S BAZAR · 4 DEC 1971"}),
            (27.40, 29.80, "car", 232.6, 0.55, {"credit": "PHOTO: PIB"}),
            (29.80, 31.90, "car", 240.4, 0.55, {"label": ILL}),
            (31.90, 34.17, "car", 578.0, 0.60, {"credit": NAVY}),
        ],
    },
}


def run(cmd):
    subprocess.run(cmd, check=True)


def probe(path):
    out = subprocess.check_output(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height",
                                   "-of", "csv=p=0", str(path)]).decode().strip().split(",")
    return int(out[0]), int(out[1])


def gaps(words):
    """Pauses longer than GAP_MAX in the take: [(start, end)] in take time."""
    return [(a["end"], b["start"]) for a, b in zip(words, words[1:]) if b["start"] - a["end"] > GAP_MAX]


def mapper(cuts):
    def m(t):
        shift = 0.0
        for g0, g1 in cuts:
            cut = (g1 - g0) - GAP_KEEP
            if t >= g1:
                shift += cut
            elif t > g0 + GAP_KEEP:
                shift += t - (g0 + GAP_KEEP)
        return round(t - shift, 3)
    return m


def build(sid):
    cfg = SHORTS[sid]
    d = HERE / sid
    W = json.load(open(d / "align" / "words_raw.json"))["words"]
    cuts = gaps(W)
    m = mapper(cuts)
    vo_end = m(W[-1]["end"])
    total = round(vo_end + TAIL, 3)
    PUB.mkdir(parents=True, exist_ok=True)

    # voice with the long pauses shortened, then music under it
    enh = A / "vo" / f"{sid}_enh.wav"
    keep, t = [], 0.0
    for g0, g1 in cuts:
        keep.append((t, g0 + GAP_KEEP / 2))
        t = g1 - GAP_KEEP / 2
    keep.append((t, W[-1]["end"] + 0.05))
    parts = "".join(f"[0:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS[v{i}];" for i, (a, b) in enumerate(keep))
    concat = "".join(f"[v{i}]" for i in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1[vo0];"
    mus, off = cfg["music"]
    out = PUB / f"{sid}_mix.wav"
    fc = (parts + concat +
          f"[vo0]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur={total},asplit=2[vo][sc];"
          f"[1:a]aresample=48000,atrim={off}:{off + total + 1},asetpts=PTS-STARTPTS,afade=t=in:d=0.4,"
          f"afade=t=out:st={total - 0.35}:d=0.35,volume=-21dB[m];"
          f"[m][sc]sidechaincompress=threshold=0.02:ratio=3:attack=25:release=300[duck];"
          f"[vo][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
    run(["ffmpeg", "-v", "error", "-y", "-i", str(enh), "-i", str(A / "music" / f"{mus}.wav"), "-filter_complex", fc,
         "-map", "[out]", "-ar", "48000", "-t", f"{total}", str(out)])

    # shots, cut and cropped to 9:16 (the full source height)
    shots = []
    for i, (t0, t1, src, st, xc, extra) in enumerate(cfg["shots"]):
        a0, a1 = m(t0), min(m(t1), total) if t1 < W[-1]["end"] + 1 else total
        dur = round(a1 - a0, 3)
        if dur <= 0:
            continue
        extra = dict(extra)
        zc, yc = extra.pop("zc", ZC), extra.pop("yc", YC)   # crop height (share of the source) and its centre
        sw, sh = probe(SRC[src])
        ch = round(sh * zc / 2) * 2
        cw = round(ch * 9 / 16 / 2) * 2
        x = min(max(round(xc * sw - cw / 2), 0), sw - cw)
        y = min(max(round(yc * sh - ch / 2), 0), sh - ch)
        name = f"{sid}_{i:02d}.mp4"
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{st}", "-t", f"{dur + 0.25}", "-i", str(SRC[src]), "-an",
             "-vf", f"crop={cw}:{ch}:{x}:{y},scale=1080:1920:flags=lanczos,fps=60", "-c:v", "libx264", "-preset", "veryfast",
             "-crf", "18", "-pix_fmt", "yuv420p", str(PUB / name)])
        shot = {"src": name, "at": a0, "dur": dur, "from": 0, "x": 0.5, "y": 0.5, "z0": 1.03, "z1": 1.12 if i % 2 else 1.09}
        shot.update(extra)
        shots.append(shot)
    words = [{"w": w["w"], "s": m(w["start"]), "e": m(w["end"]), "line": w["sent"]} for w in W]
    print(f"{sid}: {len(shots)} shots, voice ends {vo_end:.2f} s, total {total:.2f} s, pauses cut {len(cuts)}")
    return {"id": sid, "mix": f"media/{sid}_mix.wav", "voEnd": vo_end, "key": cfg["key"], "words": words, "shots": shots}


if __name__ == "__main__":
    out = HERE / "remotion" / "src" / "shorts.json"
    have = {x["id"]: x for x in json.load(open(out))} if out.exists() else {}
    ids = sys.argv[1:] or [s for s, c in SHORTS.items() if all(SRC[sh[2]].exists() for sh in c["shots"])]
    for sid in ids:
        have[sid] = build(sid)
    order = [s for s in SHORTS if s in have]
    json.dump([have[s] for s in order], open(out, "w"), indent=1)
