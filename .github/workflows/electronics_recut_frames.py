"""Frames to check after the 19 DEC opening cut (electronics-recut.yml): the map on "brands" and "build", the seam,
Xiaomi, the 22-of-100 shot, the title paper on "motherboard", two Blender heroes, the sign-off."""
import json, sys
t = json.load(open(sys.argv[1]))
S, W = t["sentences"], t["words"]
def s0(i): return S[i - 1]["startFrame"]
def w0(i, w): return next(x["startFrame"] for x in W if x["s"] == i - 1 and x["w"].lower().strip(".,?!").startswith(w))
h = json.load(open(sys.argv[1].replace("vo/timing.json", "remotion/src/hero_spans.json")))
c0 = t["cut_19dec"]["cut_frames"][0]
fr = [s0(9) + 20, w0(9, "brands") + 30, w0(9, "build") + 30, c0 - 3, c0 + 3, s0(12) + 60, s0(14) + 60,
      w0(65, "motherboard") - 10, w0(65, "motherboard") + 40, h["laid_out"][0] + 150, h["stack"][0] + 600,
      t["durationInFrames"] - 60]
print(" ".join(str(f) for f in fr))
