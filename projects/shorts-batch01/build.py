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
SRC = {"car": A / "src" / "carrier-catapult_master_4k.mp4",   # 3840×2160, Drive renders/
       "chip": A / "src" / "01_xdbS5nnQeFQ.mp4",               # 1920×1080, the released film (studio fetch, 4 DEC)
       "phwr": A / "src" / "02_0BgAi3dGfl0.mp4"}               # 1920×1080, the released film
SRC_ZC = {"chip": 0.94, "phwr": 0.94}   # 1080p sources: crop less, so the upscale stays under 2×
FIT_Y = 520   # top of a "fit" shot's full frame (1080×608) in the 1080×1920 Short

ILL = "ILLUSTRATION"
NAVY = "VIDEO: INDIAN NAVY"
ARCH = "ARCHIVE FILM · FIRST INS VIKRANT"

SHORTS = {
    "s1-carrier-1961": {
        "music": ("pr12_shorts", 0.0),
        "key": ["1961", "nineteen", "sixty-one", "vikrant", "catapult", "ski-jump", "backwards", "fuel", "weapons", "radar",
                "china's", "kishore", "room", "ramp", "subscribe"],
        "shots": [
            (0.00, 2.30, "car", 130.35, 0.55, {"credit": ARCH}),   # opens on a man on a jet's wing: the feed's first frame
            (2.30, 4.75, "car", 26.8, 0.55, {"credit": ARCH}),
            (4.75, 7.60, "car", 18.4, 0.30, {"credit": NAVY}),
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
            (0.00, 1.86, "car", 223.98, 0.62, {"label": ILL, "zc": 1.0, "yc": 0.5, "speed": 0.45}),
            (1.86, 4.40, "car", 153.6, 0.50, {"label": ILL, "zc": 0.7, "yc": 0.62}),
            (4.40, 6.45, "car", 135.6, 0.50, {"credit": "PHOTO: ASHISH BHATNAGAR · WIKIMEDIA COMMONS"}),
            (6.45, 8.55, "car", 139.6, 0.52, {"credit": "PHOTO: NAYAN J NATH · CC BY-SA 4.0"}),
            (8.55, 10.30, "car", 220.4, 0.50, {}),
            (10.30, 12.12, "car", 225.1, 0.50, {"credit": ARCH}),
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

TATA = "VIDEO: TATA ELECTRONICS"
STOCK = "ILLUSTRATIVE FOOTAGE · PEXELS"
NPCIL = "VIDEO: NPCIL"
FD = "ARCHIVE FILM · FILMS DIVISION"

SHORTS.update({
    "s3-chip-28nm": {
        "music": ("pr01_investigation", 0.0),
        "key": ["dholera", "gujarat", "ninety-one", "thousand", "crore", "twenty-eight", "nanometres", "three", "old",
                "technology", "two", "hair", "defence", "cars", "hospitals", "ninety", "half", "dholeras", "subscribe"],
        "cap": {"ninety-one": "91", "twenty-eight": "28", "nanometres": "NM"},
        "shots": [
            (0.00, 2.10, "chip", 0.2, 0.50, {"label": ILL}),
            (2.10, 4.00, "chip", 149.4, 0.55, {"credit": TATA, "label": "DHOLERA, GUJARAT"}),
            (4.00, 5.95, "chip", 152.0, 0.46, {"fit": True}),
            (5.95, 7.45, "chip", 4.2, 0.50, {"label": ILL}),
            (7.45, 9.05, "chip", 466.0, 0.62, {"fit": True}),
            (9.05, 11.55, "chip", 7.4, 0.62, {"credit": STOCK}),
            (11.55, 14.10, "chip", 156.0, 0.50, {"fit": True, "credit": TATA}),
            (14.10, 15.92, "chip", 176.0, 0.60, {"fit": True, "credit": TATA}),
            (15.92, 18.20, "chip", 24.0, 0.60, {"label": ILL}),
            (18.20, 20.52, "chip", 27.5, 0.60, {"fit": True}),
            (20.52, 22.40, "chip", 472.0, 0.42, {"label": ILL}),
            (22.40, 23.80, "chip", 468.0, 0.50, {"fit": True, "credit": STOCK}),
            (23.80, 25.10, "chip", 470.0, 0.50, {"fit": True, "credit": STOCK}),
            (25.10, 26.70, "chip", 457.5, 0.42, {"fit": True, "label": "SOURCE: US COMMERCE DEPT (BIS)"}),
            (26.70, 29.00, "chip", 374.0, 0.76, {"fit": True, "label": "ESTIMATE: IBS · OUR CALCULATION"}),
            (29.00, 31.52, "chip", 380.0, 0.80, {"fit": True, "label": "OUR CALCULATION"}),
            (31.52, 34.00, "chip", 20.0, 0.50, {"fit": True, "credit": TATA}),
            (34.00, 36.44, "chip", 56.0, 0.50, {"fit": True, "credit": TATA}),
        ],
    },
    "s4-mohali-fire": {
        "music": ("pr10_human", 0.0),
        "key": ["seventh", "february", "nineteen", "eighty-nine", "forty", "mohali", "red", "fire", "one", "step", "best",
                "taiwan's", "t-s-m-c", "fifteen", "december", "ninety-seven", "chandrayaan", "aditya", "subscribe"],
        "cap": {"t-s-m-c": "TSMC"},
        "shots": [
            (0.00, 2.10, "chip", 126.0, 0.62, {"label": ILL + " · SCL MOHALI, 7 FEB 1989"}),
            (2.10, 4.60, "chip", 123.9, 0.60, {"fit": True, "label": ILL}),
            (4.60, 7.20, "chip", 127.0, 0.50, {"label": ILL}),
            (7.20, 9.95, "chip", 128.4, 0.55, {"fit": True, "label": ILL}),
            (9.95, 11.62, "chip", 110.5, 0.62, {"fit": True}),
            (11.62, 13.04, "chip", 106.0, 0.38, {"fit": True}),
            (13.04, 16.00, "chip", 114.0, 0.56, {"fit": True}),
            (16.00, 19.40, "chip", 117.0, 0.86, {"fit": True}),
            (19.40, 21.40, "chip", 129.6, 0.50, {"fit": True, "label": ILL}),
            (21.40, 23.20, "chip", 135.4, 0.45, {"fit": True}),
            (23.20, 25.80, "chip", 142.0, 0.50, {"fit": True, "credit": "VIDEO: NDTV"}),
            (25.80, 27.70, "chip", 478.4, 0.50, {"fit": True, "credit": "VIDEO: NDTV"}),
            (27.70, 29.40, "chip", 488.0, 0.50, {"fit": True, "credit": "VIDEO: ISRO VIA HINDUSTAN TIMES"}),
            (29.40, 31.70, "chip", 490.0, 0.50, {"fit": True, "credit": "IMAGE: NASA / GSFC / ARIZONA STATE UNIV.", "label": "CHANDRAYAAN-3 ON THE MOON"}),
            (31.70, 34.10, "chip", 494.0, 0.36, {"fit": True, "credit": "IMAGE: ESA · CC BY-SA 3.0 IGO"}),
            (34.10, 36.50, "chip", 484.0, 0.50, {"fit": True, "credit": "PHOTO: ISRO"}),
            (36.50, 39.04, "chip", 500.0, 0.50, {"fit": True, "credit": "VIDEO: MICRON INDIA"}),
        ],
    },
    "s5-canada-walkout": {
        "music": ("pr06_capability", 0.0),
        "key": ["nineteen", "seventy-four", "nuclear", "canada", "rajasthan", "indian", "engineers", "eighty-one", "hard",
                "three", "hundred", "six", "tubes", "fast", "every", "remote", "tools", "one", "country", "heart",
                "transplant", "subscribe"],
        "shots": [
            (0.00, 1.72, "phwr", 22.6, 0.70, {"label": ILL}),
            (1.72, 4.10, "phwr", 114.5, 0.37, {"fit": True, "credit": FD, "label": "POKHRAN · MAY 1974"}),
            (4.10, 5.40, "phwr", 20.0, 0.62, {"fit": True, "label": ILL}),
            (5.40, 6.85, "phwr", 40.0, 0.58, {"fit": True, "credit": NPCIL}),
            (6.85, 8.62, "phwr", 138.0, 0.56, {"fit": True}),
            (8.62, 11.75, "phwr", 132.0, 0.50, {"fit": True, "credit": FD}),
            (11.75, 13.35, "phwr", 8.0, 0.62, {"fit": True, "label": ILL}),
            (13.35, 16.00, "phwr", 22.0, 0.46, {"label": ILL}),
            (16.00, 18.70, "phwr", 180.0, 0.34, {"fit": True}),
            (18.70, 21.00, "phwr", 28.0, 0.55, {"credit": NPCIL}),
            (21.00, 23.40, "phwr", 304.0, 0.50, {"fit": True, "credit": FD}),
            (23.40, 24.60, "phwr", 368.0, 0.22, {"fit": True}),
            (24.60, 25.80, "phwr", 369.2, 0.72, {"fit": True}),
            (25.80, 28.12, "phwr", 454.0, 0.47, {"fit": True}),
            (28.12, 29.32, "phwr", 460.0, 0.47, {"fit": True}),
            (29.32, 31.80, "phwr", 384.0, 0.55, {"fit": True, "credit": NPCIL}),
            (31.80, 34.52, "phwr", 506.0, 0.50, {"fit": True, "credit": NPCIL}),
        ],
    },
    "s6-kakrapar-tubes": {
        "music": ("pr05_counter", 20.0),
        "key": ["march", "twenty", "sixteen", "fifty-two", "kakrapar", "leak", "stops", "radiation", "cause", "gas",
                "metal", "engineer", "patch", "three", "hundred", "six", "second", "early", "subscribe"],
        "shots": [
            (0.00, 1.80, "phwr", 404.0, 0.60, {"credit": NPCIL}),
            (1.80, 4.55, "phwr", 398.5, 0.42, {"fit": True, "credit": NPCIL, "label": "KAKRAPAR, GUJARAT"}),
            (4.55, 7.45, "phwr", 190.0, 0.56, {"fit": True, "label": ILL}),
            (7.45, 9.35, "phwr", 414.0, 0.50, {"fit": True, "label": ILL}),
            (9.35, 11.40, "phwr", 418.0, 0.50, {"fit": True, "credit": NPCIL, "label": "SOURCE: AERB · IAEA"}),
            (11.40, 13.45, "phwr", 422.0, 0.50, {"fit": True, "credit": NPCIL}),
            (13.45, 14.65, "phwr", 434.0, 0.40, {"fit": True, "label": ILL}),
            (14.65, 16.60, "phwr", 434.8, 0.40, {"fit": True, "label": ILL}),
            (16.60, 18.55, "phwr", 437.6, 0.62, {"fit": True, "label": ILL}),
            (18.55, 22.25, "phwr", 462.0, 0.50, {"fit": True, "credit": FD}),
            (22.25, 25.00, "phwr", 446.0, 0.55, {"fit": True, "credit": NPCIL}),
            (25.00, 27.35, "phwr", 452.0, 0.62, {"fit": True, "label": ILL}),
            (27.35, 30.25, "phwr", 402.0, 0.60, {"fit": True, "credit": NPCIL}),
            (30.25, 32.70, "phwr", 490.0, 0.50, {"credit": NPCIL}),
            (32.70, 35.20, "phwr", 500.0, 0.45, {"credit": NPCIL}),
        ],
    },
})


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
        zc, yc = extra.pop("zc", SRC_ZC.get(src, ZC)), extra.pop("yc", YC)   # crop height (share of the source) and its centre
        sw, sh = probe(SRC[src])
        ch = round(sh * zc / 2) * 2
        cw = round(ch * 9 / 16 / 2) * 2
        x = min(max(round(xc * sw - cw / 2), 0), sw - cw)
        y = min(max(round(yc * sh - ch / 2), 0), sh - ch)
        name = f"{sid}_{i:02d}.mp4"
        fit = extra.pop("fit", False)
        speed = extra.pop("speed", 1.0)
        if fit:
            # the whole film frame, its own typography intact, over a blurred and darkened fill of the same shot;
            # it sits above the caption zone (Y 520–1128), so no burned-in words are ever sliced or covered
            vf = (f"split[a][b];[a]crop={cw}:{ch}:{x}:{y},scale=540:960,boxblur=24:2,scale=1080:1920,eq=brightness=-0.06:saturation=0.9[bg];"
                  f"[b]scale=1080:-2:flags=lanczos[fg];[bg][fg]overlay=0:{FIT_Y},fps=60")
        else:
            vf = f"crop={cw}:{ch}:{x}:{y},scale=1080:1920:flags=lanczos,fps=60"
        if speed != 1.0:
            vf = f"setpts=PTS/{speed}," + vf
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{st}", "-t", f"{(dur + 0.25) * speed}", "-i", str(SRC[src]), "-an", "-t", f"{dur + 0.25}",
             "-filter_complex" if fit else "-vf", vf, "-c:v", "libx264", "-preset", "veryfast",
             "-crf", "18", "-pix_fmt", "yuv420p", str(PUB / name)])
        shot = {"src": name, "at": a0, "dur": dur, "from": 0, "x": 0.5, "y": 0.5, "z0": 1.03, "z1": 1.12 if i % 2 else 1.09}
        if fit:
            shot.update(z0=1.0, z1=1.04, y=(FIT_Y + 304) / 1920)
        shot.update(extra)
        shots.append(shot)
    words = [{"w": w["w"], "s": m(w["start"]), "e": m(w["end"]), "line": w["sent"]} for w in W]
    print(f"{sid}: {len(shots)} shots, voice ends {vo_end:.2f} s, total {total:.2f} s, pauses cut {len(cuts)}")
    return {"id": sid, "mix": f"media/{sid}_mix.wav", "voEnd": vo_end, "key": cfg["key"], "cap": cfg.get("cap", {}),
            "words": words, "shots": shots}


if __name__ == "__main__":
    out = HERE / "remotion" / "src" / "shorts.json"
    have = {x["id"]: x for x in json.load(open(out))} if out.exists() else {}
    ids = sys.argv[1:] or [s for s, c in SHORTS.items() if all(SRC[sh[2]].exists() for sh in c["shots"])]
    for sid in ids:
        have[sid] = build(sid)
    order = [s for s in SHORTS if s in have]
    json.dump([have[s] for s in order], open(out, "w"), indent=1)
