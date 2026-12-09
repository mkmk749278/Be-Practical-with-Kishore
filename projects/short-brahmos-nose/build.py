#!/usr/bin/env python3
"""Build data for the BrahMos Short (plan.md): cut every shot from the film's own 3D clips to 1080×1920, mix the
owner's take with the film's opening track to −14 LUFS / −1.5 dBTP, and write remotion/src/shorts.json.

  python3 projects/short-brahmos-nose/build.py

Same method as shorts-batch01/build.py (the Short.tsx it feeds is that batch's, unchanged). The sources are the film's
clean clips (Drive English/brahmos-3d/render-media-4k/clips/, 3840×2160, 30 fps, no burned-in type), so a crop is
the full height by default. Shots are in the take's own time (align/words_raw.json); the take has no pause over
0.9 s, so nothing is tightened. Each shot: (start, end, clip, clip_time, x_centre 0–1, extra).
extra: "zc" crop height share, "yc" its centre, "fit" (the whole frame over a blurred fill), "speed" (<1 slows).
"""
import json
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
A = HERE / "assets"
PUB = HERE / "remotion" / "public" / "media"
SID = "short-brahmos-nose"
TAIL = 0.3
FIT_Y = 520   # top of a "fit" shot's 1080×608 frame; captions sit lower, at Y 1190–1421
ILL = "3D ILLUSTRATION"
MUSIC = ("pr06_capability", 0.0)   # "Made in India", the film's own opening track
KEY = ["nose", "brahmos", "straight", "level", "cap", "thrown", "front", "cover", "ramjet", "standing", "still",
       "scooter", "push", "rocket", "three", "sound", "missile", "subscribe"]

# Picture by sentence (take time, align/words_raw.json, 9 DEC): cuts sit in the pauses before each sentence.
SHOTS = [
    (0.00, 1.40, "c01_launch", 1.05, 0.50, {"label": ILL}),                 # frame 0: the missile up through the steam
    (1.40, 4.15, "c02_climb", 0.00, 0.50, {"label": ILL, "zc": 0.62, "yc": 0.45}),   # straight up
    (4.15, 6.40, "c02_climb", 2.70, 0.62, {"label": ILL, "fit": True}),     # the arc: flying level
    (6.40, 8.25, "c24_cap", 0.00, 0.56, {"label": ILL, "speed": 0.9}),                    # the cap's jet pitching it over
    (8.25, 10.20, "c03_nose", 2.60, 0.62, {"label": ILL}),                  # the cap's jet dies, the nose goes bare
    (10.20, 12.90, "c26_close", 0.00, 0.50, {"label": ILL, "fit": True}),   # the open front: what the cap was hiding
    (12.90, 15.25, "c06_ramjet", 4.00, 0.36, {"label": ILL}),               # the open mouth, air streaming in
    (15.25, 17.70, "c06_ramjet", 9.30, 0.50, {"label": ILL + " · RAMJET"}),  # down the duct
    (17.70, 20.00, "c07_still", 0.40, 0.70, {"label": ILL}),                # the same engine, standing still
    (20.00, 23.65, "c08_scooter", 0.60, 0.50, {"label": ILL, "fit": True}), # the push-start
    (23.65, 25.45, "c22_rocket", 0.00, 0.60, {"label": ILL + " · ROCKET", "speed": 0.72, "fit": True}),
    (25.45, 27.10, "c23_ramjet", 0.00, 0.50, {"label": ILL + " · RAMJET", "fit": True, "speed": 0.9}),
    (27.10, 29.60, "c09_fast", 0.80, 0.46, {"label": ILL + " · MACH 2.8, MAKER'S FIGURE"}),
    (29.60, 33.35, "c20_tube", 0.40, 0.50, {"label": ILL, "fit": True}),     # the whole missile, opened up
    (33.35, 99.00, "c13_up", 0.00, 0.50, {"label": ILL, "speed": 0.55}),     # back to the launch: the loop
]


def run(cmd):
    subprocess.run(cmd, check=True)


def main():
    W = json.load(open(HERE / "align" / "words_raw.json"))["words"]
    vo_end = W[-1]["end"]
    total = round(vo_end + TAIL, 3)
    PUB.mkdir(parents=True, exist_ok=True)

    mus, off = MUSIC
    fc = (f"[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=whole_dur={total},asplit=2[vo][sc];"
          f"[1:a]aresample=48000,atrim={off}:{off + total + 1},asetpts=PTS-STARTPTS,"
          f"afade=t=out:st={total - 0.35}:d=0.35,volume=-21dB[m];"
          f"[m][sc]sidechaincompress=threshold=0.02:ratio=3:attack=25:release=300[duck];"
          f"[vo][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
    run(["ffmpeg", "-v", "error", "-y", "-i", str(A / "vo" / "nose_take.mp3"), "-i", str(A / "music" / f"{mus}.wav"),
         "-filter_complex", fc, "-map", "[out]", "-ar", "48000", "-t", f"{total}", str(PUB / f"{SID}_mix.wav")])

    shots = []
    sw, sh = 3840, 2160
    for i, (t0, t1, clip, st, xc, extra) in enumerate(SHOTS):
        a0, a1 = t0, min(t1, total)
        dur = round(a1 - a0, 3)
        extra = dict(extra)
        zc, yc = extra.pop("zc", 1.0), extra.pop("yc", 0.5)
        fit, speed = extra.pop("fit", False), extra.pop("speed", 1.0)
        ch = round(sh * zc / 2) * 2
        cw = round(ch * 9 / 16 / 2) * 2
        x = min(max(round(xc * sw - cw / 2), 0), sw - cw)
        y = min(max(round(yc * sh - ch / 2), 0), sh - ch)
        if fit:
            vf = (f"split[a][b];[a]crop={cw}:{ch}:{x}:{y},scale=540:960,boxblur=24:2,scale=1080:1920,"
                  f"eq=brightness=-0.06:saturation=0.9[bg];[b]scale=1080:-2:flags=lanczos[fg];[bg][fg]overlay=0:{FIT_Y}")
        else:
            vf = f"crop={cw}:{ch}:{x}:{y},scale=1080:1920:flags=lanczos"
        pre = f"setpts=PTS/{speed}," if speed != 1.0 else ""
        vf = pre + vf + ",fps=60"
        name = f"{SID}_{i:02d}.mp4"
        src = A / "src" / f"{clip}.mp4"
        run(["ffmpeg", "-v", "error", "-y", "-ss", f"{st}", "-i", str(src), "-an", "-t", f"{dur + 0.25}",
             "-filter_complex" if fit else "-vf", vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "17",
             "-pix_fmt", "yuv420p", str(PUB / name)])
        got = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                             str(PUB / name)]))
        if got < dur:
            print(f"  ! shot {i} ({clip}) runs {dur - got:.2f} s short")
        shot = {"src": name, "at": a0, "dur": dur, "from": 0, "x": 0.5, "y": 0.5, "z0": 1.03, "z1": 1.12 if i % 2 else 1.09}
        if fit:
            shot.update(z0=1.0, z1=1.04, y=(FIT_Y + 304) / 1920)
        if i == 0:
            shot.update(z0=1.0)   # full strength from frame 0
        shot.update(extra)
        shots.append(shot)
    words = [{"w": w["w"], "s": w["start"], "e": w["end"], "line": w["sent"]} for w in W]
    print(f"{SID}: {len(shots)} shots, voice ends {vo_end:.2f} s, total {total:.2f} s")
    json.dump([{"id": SID, "mix": f"media/{SID}_mix.wav", "voEnd": vo_end, "key": KEY, "cap": {},
                "words": words, "shots": shots}], open(HERE / "remotion" / "src" / "shorts.json", "w"), indent=1)


if __name__ == "__main__":
    main()
