#!/usr/bin/env python3
"""The three thumbnails from the 4K Cycles plate (§15): one bright hero, at most 3 words, the bottom-right kept plain.
  python3 youtube/make_thumbs.py   (run from projects/india-chip-fab-wall; writes assets/thumbs/*.jpg)"""
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageFont

F = "/usr/share/fonts/opentype/inter/InterDisplay-Black.otf"
WHITE, AMBER = (255, 255, 255), (255, 181, 58)
plate = Image.open("assets/media/photos/h1_thumb.png").convert("RGB").resize((1280, 720), Image.LANCZOS)
# a touch of contrast and colour so the hero reads in one second on a phone
plate = ImageEnhance.Color(ImageEnhance.Contrast(plate).enhance(1.12)).enhance(1.15)


def make(lines, out):
    im = plate.copy()
    # a soft dark wash behind the words (top-left only) so white and amber hold on the warm wall
    wash = Image.new("L", im.size, 0)
    ImageDraw.Draw(wash).ellipse((-380, -300, 700, 470), fill=150)
    im = Image.composite(Image.new("RGB", im.size, (0, 0, 0)), im, wash.filter(ImageFilter.GaussianBlur(90)))
    y = 34
    for text, col, size in lines:
        f = ImageFont.truetype(F, size)
        sh = Image.new("RGBA", im.size, (0, 0, 0, 0))
        ImageDraw.Draw(sh).text((48, y + 8), text, font=f, fill=(0, 0, 0, 200))
        sh = sh.filter(ImageFilter.GaussianBlur(10))
        im.paste(sh, (0, 0), sh)
        ImageDraw.Draw(im).text((44, y), text, font=f, fill=col, stroke_width=7, stroke_fill=(0, 0, 0))
        y += size
    im.save(out, quality=92)


make([("28 NM", WHITE, 170), ("WALL", AMBER, 170)], "assets/thumbs/thumb_main.jpg")
make([("WHY NOT", WHITE, 150), ("THIS?", AMBER, 170)], "assets/thumbs/thumb_alt1.jpg")
make([("ONLY", WHITE, 150), ("28 NM?", AMBER, 170)], "assets/thumbs/thumb_alt2.jpg")
print("3 thumbnails")
