"""Summarise 2.5D plates for Remotion (PLAYBOOK §10; scripts/blender/electronics_hero.py PLATES=1).

Reads <dir>/<shot>__plates.json and the plate PNGs; writes one JSON with, per shot, the projected points
(1920x1080 pixels), each cut-out's alpha box and each plate's brightest spot, all in 1920x1080 pixels.
usage: python3 scripts/plates_meta.py <plates dir> <out.json> shot [shot ...]
"""
import json
import os
import sys

from PIL import Image


def main():
    d, out, shots = sys.argv[1], sys.argv[2], sys.argv[3:]
    res = {}
    for sh in shots:
        meta = json.load(open(os.path.join(d, f"{sh}__plates.json")))
        r = {"points": meta["points"], "box": {}, "hot": {}, "size": None}
        for pl in meta["plates"]:
            im = Image.open(os.path.join(d, f"{sh}__{pl['name']}.png")).convert("RGBA")
            w, h = im.size
            r["size"] = [w, h]
            k = 1920 / w
            if pl["cut"]:
                # the part itself, not its soft shadow: alpha over 60%
                a = im.getchannel("A").point(lambda v: 255 if v > 153 else 0)
                b = a.getbbox()
                if b:
                    r["box"][pl["name"]] = [round(v * k, 1) for v in b]
            g = im.convert("L").resize((w // 8, h // 8))
            px = list(g.getdata())
            i = max(range(len(px)), key=px.__getitem__)
            r["hot"][pl["name"]] = [round((i % (w // 8) + 0.5) * 8 * k, 1), round((i // (w // 8) + 0.5) * 8 * k, 1), px[i]]
        res[sh] = r
    json.dump(res, open(out, "w"), indent=1)


if __name__ == "__main__":
    main()
