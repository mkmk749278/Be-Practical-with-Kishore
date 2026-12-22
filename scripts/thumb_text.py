"""Words on a thumbnail base (PLAYBOOK §15): at most 3 words, big, in the brand font (Inter ExtraBold), white with a
warm accent word and a soft dark shadow; an honesty label when the base is a 3D illustration; the bottom-right corner
is never written on (YouTube's timestamp sits there). Output 1280x720 JPEG under 2 MB.

  python scripts/thumb_text.py BASE.png OUT.jpg --words "90°|FLIP" --where top-right --label "3D ILLUSTRATION"

--words: the words split by | ; the last part is drawn in the accent colour. --where: top-left | top-right |
bottom-left.
"""
import argparse

from PIL import Image, ImageDraw, ImageFilter, ImageFont

FONT = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
FONT_LABEL = "/usr/share/fonts/opentype/inter/Inter-SemiBold.otf"
WHITE, ACCENT = (255, 255, 255), (255, 176, 48)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("base")
    ap.add_argument("out")
    ap.add_argument("--words", required=True)
    ap.add_argument("--where", default="top-left", choices=("top-left", "top-right", "bottom-left"))
    ap.add_argument("--label", default="")
    ap.add_argument("--size", type=int, default=150)
    a = ap.parse_args()
    im = Image.open(a.base).convert("RGB").resize((1280, 720), Image.LANCZOS)
    parts = a.words.split("|")
    font = ImageFont.truetype(FONT, a.size)
    lines = [(" ".join(parts[:-1]), WHITE), (parts[-1], ACCENT)] if len(parts) > 1 else [(parts[0], ACCENT)]
    lines = [(t, c) for t, c in lines if t]
    d = ImageDraw.Draw(im)
    gap = int(a.size * 0.05)
    sizes = [d.textbbox((0, 0), t, font=font) for t, _ in lines]
    h_tot = sum(b[3] - b[1] for b in sizes) + gap * (len(lines) - 1)
    margin = 54
    y = margin if a.where.startswith("top") else 720 - margin - h_tot - 40
    shadow = Image.new("L", im.size, 0)
    sd = ImageDraw.Draw(shadow)
    placed = []
    for (t, c), b in zip(lines, sizes):
        w = b[2] - b[0]
        x = margin if a.where.endswith("left") else 1280 - margin - w
        placed.append((x - b[0], y - b[1], t, c))
        sd.text((x - b[0] + 6, y - b[1] + 8), t, font=font, fill=210)
        y += (b[3] - b[1]) + gap
    im.paste((0, 0, 0), (0, 0), shadow.filter(ImageFilter.GaussianBlur(14)))
    d = ImageDraw.Draw(im)
    for x, y, t, c in placed:
        d.text((x, y), t, font=font, fill=c)
    if a.label:      # small honesty label, top edge on the side away from the words
        lf = ImageFont.truetype(FONT_LABEL, 22)
        lb = d.textbbox((0, 0), a.label, font=lf)
        lx = 1280 - 28 - (lb[2] - lb[0]) if a.where.endswith("left") else 28
        d.rounded_rectangle((lx - 12, 20, lx + lb[2] - lb[0] + 12, 20 + lb[3] - lb[1] + 18), 8, fill=(0, 0, 0))
        d.text((lx - lb[0], 29 - lb[1]), a.label, font=lf, fill=(235, 235, 235))
    im.save(a.out, "JPEG", quality=90, optimize=True)


if __name__ == "__main__":
    main()
