#!/usr/bin/env python3
"""Cut a whole film into shots and draw labelled contact sheets for scrubbing (PLAYBOOK §11: Claude picks every span).

Usage: tools/shot_sheets.py FILM.mp4 OUT_DIR [--thr 0.30]
Writes OUT_DIR/<stem>_shots.csv (shot, start, end, dur) and OUT_DIR/<stem>_sheet_NN.jpg: one frame from the middle
of each shot, 5 x 6 a sheet, each labelled with its shot number and MM:SS.s span.
"""
import argparse, csv, os, re, subprocess
from PIL import Image, ImageDraw, ImageFont
ap = argparse.ArgumentParser(); ap.add_argument("film"); ap.add_argument("out"); ap.add_argument("--thr", type=float, default=0.30)
a = ap.parse_args(); os.makedirs(a.out, exist_ok=True)
stem = os.path.splitext(os.path.basename(a.film))[0][:2]
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.film]))
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", a.film, "-vf", f"scale=320:-2,select='gt(scene,{a.thr})',showinfo", "-an", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
cuts = [0.0] + [float(x) for x in re.findall(r"pts_time:([\d.]+)", log)]
cuts = [c for i, c in enumerate(cuts) if i == 0 or c - cuts[i - 1] > 0.4] + [dur]
shots = [(i + 1, cuts[i], cuts[i + 1]) for i in range(len(cuts) - 1)]
with open(f"{a.out}/{stem}_shots.csv", "w", newline="") as f:
    w = csv.writer(f); w.writerow(["shot", "start", "end", "dur"])
    for s, t0, t1 in shots: w.writerow([s, f"{t0:.2f}", f"{t1:.2f}", f"{t1 - t0:.2f}"])
font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 18)
mmss = lambda t: f"{int(t // 60):02d}:{t % 60:04.1f}"
W, H, TH, C, R = 384, 216, 26, 5, 6
for p in range(0, len(shots), C * R):
    img = Image.new("RGB", (C * W, R * (H + TH)), (15, 15, 15)); d = ImageDraw.Draw(img)
    for k, (s, t0, t1) in enumerate(shots[p:p + C * R]):
        fr = f"{a.out}/_f{stem}.jpg"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{(t0 + t1) / 2:.2f}", "-i", a.film, "-frames:v", "1", "-vf", f"scale={W}:{H}", fr], check=True)
        x, y = (k % C) * W, (k // C) * (H + TH)
        img.paste(Image.open(fr), (x, y + TH))
        d.text((x + 4, y + 3), f"{stem}#{s}  {mmss(t0)}-{mmss(t1)}", fill=(255, 220, 90), font=font)
    img.save(f"{a.out}/{stem}_sheet_{p // (C * R) + 1:02d}.jpg", quality=80)
print(stem, len(shots), "shots")
os.remove(f"{a.out}/_f{stem}.jpg")
