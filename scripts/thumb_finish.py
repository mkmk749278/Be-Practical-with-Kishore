#!/usr/bin/env python3
"""Finish a Gemini thumbnail (PLAYBOOK §15.2): remove the visible sparkle mark, crop to 16:9, export 1280x720 JPG.

  python3 scripts/thumb_finish.py IN.png OUT.jpg [--keep | --fill | --detect | --at X,Y,SIZE] [--debug MASK.png]

The visible mark is a white four-point star at about 30% opacity, about 48 px on a 1376x768 image, near the
bottom-right corner (the corner we keep empty for the time badge). It is found as the brightest compact blob that
stands above a wide median of the corner; its opacity is measured, and the white overlay is undone pixel by pixel
(reverse alpha-blend), which keeps the texture underneath. By default the measured template
(`config/gemini_mark_alpha.png`, from five Gemini images on 02 DEC 2026) is used at the fixed place; --detect finds it
by brightness instead (for a mark somewhere else); --keep skips removal for an image that has no mark (Gemini
sometimes leaves it off: unblending a mark that isn't there leaves a dark star). --fill inpaints instead (for a flat area). Always look at
the corner at 100% afterwards. The invisible SynthID
stays in the file. Prints where the mark was found, or "no mark found" (look at the corner yourself, then).
Needs only Pillow and numpy.
"""
import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter


def find_mark(img: Image.Image):
    w, h = img.size
    x0, y0 = int(w * 0.80), int(h * 0.72)          # the bottom-right search window
    corner = img.crop((x0, y0, w, h))
    size = w * 48 / 1376                              # expected star size on this image
    lum = np.asarray(corner.convert("L"), dtype=np.float32)
    # the background estimate must be wider than the star, or the star survives into it
    k = 4                                              # median on a quarter-size copy keeps this fast
    small = corner.convert("L").resize((corner.width // k, corner.height // k), Image.BILINEAR)
    bg = small.filter(ImageFilter.MedianFilter(size=int(size * 1.8 / k) | 1)).resize(corner.size, Image.BILINEAR)
    excess = lum - np.asarray(bg, np.float32)
    m = excess > max(30.0, 0.5 * float(np.percentile(excess, 99.9)))
    m = np.asarray(Image.fromarray(m.astype(np.uint8) * 255).filter(ImageFilter.MinFilter(3))) > 0  # drop specks
    if m.sum() < 20:
        return None, (x0, y0)
    # keep the largest connected blob (4-neighbour flood fill, small window so plain Python is fine)
    seen = np.zeros_like(m)
    best = []
    for yy, xx in zip(*np.nonzero(m)):
        if seen[yy, xx]:
            continue
        stack, blob = [(yy, xx)], []
        seen[yy, xx] = True
        while stack:
            cy, cx = stack.pop(); blob.append((cy, cx))
            for ny, nx in ((cy + 1, cx), (cy - 1, cx), (cy, cx + 1), (cy, cx - 1)):
                if 0 <= ny < m.shape[0] and 0 <= nx < m.shape[1] and m[ny, nx] and not seen[ny, nx]:
                    seen[ny, nx] = True; stack.append((ny, nx))
        if len(blob) > len(best):
            best = blob
    ys, xs = zip(*best)
    bw, bh = max(xs) - min(xs) + 1, max(ys) - min(ys) + 1
    if not (size * 0.35 < max(bw, bh) < size * 2.2) or not (0.6 < bw / bh < 1.6):
        return None, (x0, y0)                         # not star-sized or not square-ish: leave it to the eye
    star = np.zeros_like(m)
    star[tuple(np.array(best).T)] = True
    # close the shape, then soften it: the mark is anti-aliased, so its alpha falls off over 1-2 px
    star = np.asarray(Image.fromarray(star.astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(5))
                      .filter(ImageFilter.MinFilter(3)))
    soft = np.asarray(Image.fromarray(star).filter(ImageFilter.GaussianBlur(1.2)), np.float32) / 255
    core = np.asarray(Image.fromarray(star).filter(ImageFilter.MinFilter(5))) > 0   # inside, away from the edge
    if core.sum() < 10:
        core = star > 0
    a_px = (excess / np.maximum(1.0, 255 - (lum - excess)))[core]
    alpha = float(np.clip(np.median(a_px), 0.05, 0.8))   # one opacity for the whole mark
    mask = soft * alpha
    return mask, (x0, y0)


TEMPLATE = Path(__file__).resolve().parent.parent / "config" / "gemini_mark_alpha.png"
MARK_CENTRE = (1256, 648)                              # on a 1376x768 image; scaled for other sizes


def template_mark(img: Image.Image, at=None):
    """The mark sits at one fixed place; its measured alpha (config/gemini_mark_alpha.png, value/255*0.5) is
    placed there and returned with its top-left corner."""
    if not TEMPLATE.exists():
        return None, (0, 0)
    w, h = img.size
    s = at[2] / 48 if at else w / 1376
    tpl = Image.open(TEMPLATE).convert("L")
    if abs(s - 1) > 0.01:
        tpl = tpl.resize((round(tpl.width * s), round(tpl.height * s)), Image.BILINEAR)
    alpha = np.asarray(tpl, np.float32) / 255 * 0.5
    th, tw = alpha.shape
    cx, cy = at[:2] if at else (MARK_CENTRE[0] * s, MARK_CENTRE[1] * h / 768)
    pos = (round(cx - tw / 2), round(cy - th / 2))   # measured on 27 images of 1376x768; see --at for others
    return alpha, pos


def unblend(arr: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    """Undo a white overlay: seen = a*255 + (1-a)*orig, so orig = (seen - a*255) / (1-a)."""
    a = alpha[..., None]
    return ((arr.astype(np.float32) - a * 255) / (1 - a)).clip(0, 255).astype(np.uint8)


def inpaint(arr: np.ndarray, mask: np.ndarray) -> np.ndarray:
    out = arr.astype(np.float32).copy()
    out[mask] = 0
    known = (~mask).astype(np.float32)
    for _ in range(400):                              # diffusion from the edges inward
        acc = np.zeros_like(out); cnt = np.zeros(mask.shape, np.float32)
        for dy, dx in ((1, 0), (-1, 0), (0, 1), (0, -1), (1, 1), (-1, -1), (1, -1), (-1, 1)):
            acc += np.roll(np.roll(out * known[..., None], dy, 0), dx, 1)
            cnt += np.roll(np.roll(known, dy, 0), dx, 1)
        fill = mask & (cnt > 0)
        out[fill] = acc[fill] / cnt[fill][:, None]
        known = np.where(fill, 1.0, known)
    return out.clip(0, 255).astype(np.uint8)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("src"); ap.add_argument("dst"); ap.add_argument("--debug")
    ap.add_argument("--keep", action="store_true", help="no mark on this image: crop and export only")
    ap.add_argument("--detect", action="store_true", help="find the mark by brightness instead of the template")
    ap.add_argument("--fill", action="store_true", help="inpaint instead of unblend (flat areas)")
    ap.add_argument("--at", help="X,Y,SIZE of the mark in source pixels, when it is not at the usual place "
                    "(2560x1440 images of 22 DEC 2026: 2447,1327,46)")
    a = ap.parse_args()
    at = tuple(float(v) for v in a.at.split(",")) if a.at else None
    img = Image.open(a.src).convert("RGB")
    mask, (x0, y0) = template_mark(img, at) if not (a.detect or a.keep) else (None, (0, 0))
    if mask is None and not a.keep:
        mask, (x0, y0) = find_mark(img)
    if a.keep:
        print(f"{a.src}: kept as is (no mark to remove)")
    elif mask is None:
        print(f"{a.src}: no mark found (check the corner by eye)")
    else:
        arr = np.asarray(img)
        h, w = mask.shape
        region = arr[y0:y0 + h, x0:x0 + w]
        fixed = unblend(region, mask)
        # level match: on near-black or near-white the overlay's true opacity drifts from the template, which leaves a
        # faint ghost; shift the star's inside to the brightness of the ring just outside it
        core = mask > mask.max() * 0.9
        out = np.asarray(Image.fromarray((mask > 0.01).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(9))) > 0
        ring_px = out & ~(mask > 0.01)
        if core.any() and ring_px.any():
            delta = fixed[ring_px].astype(np.float32).mean(0) - fixed[core].astype(np.float32).mean(0)
            wt = (mask / mask.max())[..., None]
            fixed = (fixed.astype(np.float32) + delta * wt).clip(0, 255).astype(np.uint8)
        # the anti-aliased edge never unblends cleanly: fill a thin ring from both sides
        inner = np.asarray(Image.fromarray(((mask / mask.max()) > 0.9).astype(np.uint8) * 255)
                           .filter(ImageFilter.MinFilter(3))) > 0
        ring = np.asarray(Image.fromarray((mask > 0.02).astype(np.uint8) * 255).filter(ImageFilter.MaxFilter(3))) > 0
        fixed = inpaint(fixed, ring & ~inner)
        if a.fill:                                    # flat area: fill instead of unblending
            fixed = inpaint(region, mask > 0.02)
        arr = arr.copy(); arr[y0:y0 + h, x0:x0 + w] = fixed
        img = Image.fromarray(arr)
        ys, xs = np.nonzero(mask > 0.02)
        print(f"{a.src}: mark removed (opacity {mask.max():.2f}) at x {x0 + xs.min()}-{x0 + xs.max()}, "
              f"y {y0 + ys.min()}-{y0 + ys.max()}")
        if a.debug:
            Image.fromarray((mask / max(mask.max(), 1e-6) * 255).astype(np.uint8)).save(a.debug)
    w, h = img.size                                   # centre crop to 16:9
    if w / h > 16 / 9:
        nw = round(h * 16 / 9); img = img.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = round(w * 9 / 16); img = img.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    img = img.resize((1280, 720), Image.LANCZOS)
    for q in (93, 88, 82):
        img.save(a.dst, "JPEG", quality=q, optimize=True, progressive=True)
        if __import__("os").path.getsize(a.dst) < 2_000_000:
            break
    return 0


if __name__ == "__main__":
    sys.exit(main())
