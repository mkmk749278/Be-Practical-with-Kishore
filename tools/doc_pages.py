#!/usr/bin/env python3
"""Render source-document pages for the film and find where a quoted phrase sits on each page (PLAYBOOK §8: the real
document on screen, the line highlighted as the voice reads it).

  python3 tools/doc_pages.py projects/<slug> docs.tsv

docs.tsv (tab-separated, # comments): id, pdf (in assets/docs/), page (1-based PDF page), phrase to highlight (optional;
words matched in order, case and punctuation ignored; several phrases split with " || ").
Writes assets/media/photos/docs/<id>.png (page at 1600 px wide) and media/doc_highlights.json:
{id: {w, h, boxes: [[x, y, w, h], ...] per phrase (page pixels; one box per line the phrase covers)]}}.
A phrase that is not found fails loudly: the quote on screen must be the source's own words.
"""
import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

WIDTH = 1600


def norm(s):
    return re.sub(r"[^a-z0-9%]", "", s.lower())


def words_on(pdf, page):
    x = subprocess.run(["pdftotext", "-bbox", "-f", str(page), "-l", str(page), str(pdf), "-"], capture_output=True, text=True, check=True).stdout
    x = re.sub(r"<!DOCTYPE[^>]*>", "", x).replace(' xmlns="http://www.w3.org/1999/xhtml"', "")
    root = ET.fromstring(x)
    pg = root.find(".//page")
    W, H = float(pg.get("width")), float(pg.get("height"))
    ws = [(w.text or "", float(w.get("xMin")), float(w.get("yMin")), float(w.get("xMax")), float(w.get("yMax"))) for w in pg.iter("word")]
    return W, H, ws


def find(ws, phrase):
    q = [norm(t) for t in phrase.split() if norm(t)]
    n = [norm(w[0]) for w in ws]
    for i in range(len(n)):
        j, k = i, 0
        while j < len(n) and k < len(q):
            if not n[j]:
                j += 1
                continue
            if n[j] != q[k]:
                break
            j += 1
            k += 1
        if k == len(q):
            return ws[i:j]
    return None


def boxes(hit, scale):
    lines = []
    for t, x0, y0, x1, y1 in hit:
        if lines and abs(lines[-1][1] - y0) < (y1 - y0) * 0.6:
            L = lines[-1]
            L[0], L[2], L[1], L[3] = min(L[0], x0), max(L[2], x1), min(L[1], y0), max(L[3], y1)
        else:
            lines.append([x0, y0, x1, y1])
    return [[round(a * scale), round(b * scale), round((c - a) * scale), round((d - b) * scale)] for a, b, c, d in lines]


def main():
    film, tsv = Path(sys.argv[1]), Path(sys.argv[2])
    out = film / "assets/media/photos/docs"
    out.mkdir(parents=True, exist_ok=True)
    res = {}
    for row in tsv.read_text().splitlines():
        if not row.strip() or row.startswith("#"):
            continue
        p = row.split("\t")
        did, pdf, page = p[0], film / "assets/docs" / p[1], int(p[2])
        phrases = [s.strip() for s in p[3].split("||")] if len(p) > 3 and p[3].strip() else []
        png = out / f"{did}.png"
        subprocess.run(["pdftoppm", "-f", str(page), "-l", str(page), "-singlefile", "-png", "-scale-to-x", str(WIDTH), "-scale-to-y", "-1", str(pdf), str(png.with_suffix(""))], check=True)
        W, H, ws = words_on(pdf, page)
        sc = WIDTH / W
        bx = []
        for ph in phrases:
            hit = find(ws, ph)
            if not hit:
                sys.exit(f"{did}: phrase not found on {p[1]} p{page}: {ph!r}")
            bx.append(boxes(hit, sc))
        res[did] = {"w": WIDTH, "h": round(H * sc), "boxes": bx}
        print(f"{did}: p{page}, {len(bx)} phrase(s)")
    (film / "media/doc_highlights.json").write_text(json.dumps(res, indent=1) + "\n")


if __name__ == "__main__":
    main()
