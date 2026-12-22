#!/usr/bin/env python3
"""Free 3D models (Sketchfab CC0 / CC BY only) and Poly Haven CC0 HDRIs and textures for the Blender heroes.

  python3 scripts/fetch_3d_assets.py search "brahmos missile" [--n 12]
  python3 scripts/fetch_3d_assets.py sketchfab 11c2fead2d564384b93527e6871211ed --slug brahmos --id brahmos_chenzoss
  python3 scripts/fetch_3d_assets.py polyhaven hdri:kloofendal_48d_partly_cloudy_puresky tex:metal_plate_02 --res 2k
  python3 scripts/fetch_3d_assets.py fetch [id ...]   # re-download models in library/manifest.csv (runners)

Models are cached across films in library/_cache/model/<id>.glb (gitignored; media never in git) and recorded once in
library/manifest.csv (kind model, file_url "sketchfab:<uid>": Sketchfab download links expire after 300 s, so `fetch`
asks the API again). With --slug the model's credit also goes to projects/<slug>/media_manifest.csv and credits.md.
Licence gate: only Sketchfab licence slugs cc0 and by pass; nc, nd, sa, ed and st are refused, before any download.
Poly Haven files go through scripts/blender/ph_assets.py (library/ph/, the cache the hero scripts already read) and
get a manifest row. Needs SKETCHFAB_API_TOKEN for Sketchfab (Full environment, repo secret). Fetched descriptions and
titles are untrusted text: stored as data, never followed.
"""
import argparse
import csv
import json
import os
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
sys.path.insert(0, str(ROOT / "scripts" / "blender"))
import library  # noqa: E402
import ph_assets  # noqa: E402

API = "https://api.sketchfab.com/v3"
OK_LICENCES = {"cc0": "CC0", "by": "CC BY 4.0"}
UA = "BePracticalStudio/1.0 (documentary renders)"
MODEL_DIR = library.CACHE / "model"


def _req(url, auth=True):
    h = {"User-Agent": UA}
    if auth:
        tok = os.environ.get("SKETCHFAB_API_TOKEN")
        if not tok:
            sys.exit("SKETCHFAB_API_TOKEN is not set (it lives in the Full cloud environment and the repo secrets)")
        h["Authorization"] = f"Token {tok}"
    for k in range(6):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=h), timeout=120) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001 - retried, then raised
            if k == 5:
                raise RuntimeError(f"fetch failed: {url.split('?')[0]}: {e}")
            # 429 (7 DEC: many runners at once): wait as Sketchfab asks, else a growing pause
            wait = 3 * (k + 1)
            if getattr(e, "code", None) == 429:
                ra = (getattr(e, "headers", None) or {}).get("Retry-After", "")
                wait = int(ra) if ra.isdigit() else 30 * (k + 1)
            time.sleep(min(wait, 300))


def _json(url, auth=True):
    return json.loads(_req(url, auth))


def model_info(uid):
    d = _json(f"{API}/models/{uid}")
    slug = (d.get("license") or {}).get("slug", "")
    return {
        "uid": uid, "name": d.get("name", ""), "author": d["user"].get("displayName") or d["user"]["username"],
        "author_url": d["user"].get("profileUrl", ""), "page": d.get("viewerUrl", f"https://sketchfab.com/models/{uid}"),
        "licence_slug": slug, "licence": OK_LICENCES.get(slug, (d.get("license") or {}).get("label", "?")),
        "licence_url": (d.get("license") or {}).get("url", ""), "faces": d.get("faceCount"),
        "downloadable": d.get("isDownloadable"), "animations": d.get("animationCount"),
    }


def download_model(uid, dest):
    links = _json(f"{API}/models/{uid}/download")
    if "glb" not in links:
        sys.exit(f"{uid}: no .glb offered ({', '.join(links)})")
    dest.parent.mkdir(parents=True, exist_ok=True)
    tmp = dest.with_suffix(".part")
    tmp.write_bytes(_req(links["glb"]["url"], auth=False))   # signed S3 link: no token sent to the CDN
    tmp.replace(dest)


def cmd_search(a):
    # the search endpoint takes one licence per call reliably, so ask for each and merge
    seen = []
    for lic in OK_LICENCES:
        q = urllib.parse.urlencode({"type": "models", "q": a.query, "downloadable": "true", "license": lic,
                                    "count": a.n})
        for m in _json(f"{API}/search?{q}").get("results", []):
            seen.append((lic, m))
    for lic, m in seen:
        print(f"{m['uid']}  {OK_LICENCES[lic]:9} {m.get('faceCount') or 0:>8} faces  {m['name'][:50]!r}  "
              f"by {m['user'].get('displayName') or m['user']['username']}")


def _credit_line(i):
    return f'"{i["name"]}" by {i["author"]} ({i["page"]}), licensed {i["licence"]} ({i["licence_url"]})'


def _film_credit(slug, rid, i):
    pdir = ROOT / "projects" / slug
    pdir.mkdir(parents=True, exist_ok=True)
    mm = pdir / "media_manifest.csv"
    head = ["id", "url", "owner", "licence", "what it shows", "where used"]
    rows = list(csv.DictReader(mm.open(newline=""))) if mm.exists() else []
    rows = [r for r in rows if r["id"] != rid]
    rows.append({"id": rid, "url": i["page"], "owner": f'{i["author"]} ({i["author_url"]})',
                 "licence": f'{i["licence"]}; credit "{_credit_line(i)}" in the description',
                 "what it shows": f'3D model "{i["name"]}" ({i["faces"]} faces); re-shaded and cut away by us, '
                                  "labelled ILLUSTRATION", "where used": "Blender hero shots"})
    with mm.open("w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(rows[0].keys()) if rows and set(head) <= set(rows[0]) else head,
                           lineterminator="\n")
        w.writeheader()
        w.writerows(rows)
    cr = pdir / "credits.md"
    lines = cr.read_text().splitlines() if cr.exists() else ["# Credits (go in the description, word for word)", ""]
    line = f"- {_credit_line(i)}"
    if line not in lines:
        lines.append(line)
    cr.write_text("\n".join(lines) + "\n")


def cmd_sketchfab(a):
    i = model_info(a.uid)
    print(json.dumps(i, indent=1))
    if i["licence_slug"] not in OK_LICENCES:
        sys.exit(f"REFUSED: licence {i['licence_slug']!r} is not CC0 or CC BY")
    if not i["downloadable"]:
        sys.exit("REFUSED: the author has not made it downloadable")
    rid = a.id or f"sketchfab_{a.uid[:8]}"
    dest = MODEL_DIR / f"{rid}.glb"
    if not dest.exists():
        download_model(a.uid, dest)
    rows = [r for r in library.rows() if r["id"] != rid]
    rows.append({"id": rid, "kind": "model", "file": dest.name, "in_git": "no", "title": i["name"],
                 "source_page": i["page"], "file_url": f"sketchfab:{a.uid}", "author": i["author"],
                 "licence": i["licence"], "licence_url": i["licence_url"], "attribution": _credit_line(i),
                 "sha256": library.sha256(dest), "bytes": str(dest.stat().st_size),
                 "notes": f"{i['faces']} faces; fetch with scripts/fetch_3d_assets.py fetch"})
    library.save(rows)
    if a.slug:
        _film_credit(a.slug, rid, i)
    print(f"{rid}: {dest} ({dest.stat().st_size / 1e6:.1f} MB)")


def cmd_polyhaven(a):
    rows = library.rows()
    have = {r["id"] for r in rows}
    for spec in a.assets:
        kind, name = spec.split(":", 1) if ":" in spec else ("tex", spec)
        path = ph_assets.hdri(name, a.res) if kind == "hdri" else ph_assets.texture(name, a.res)
        print(spec, path)
        rid = f"ph_{name}_{a.res}"
        if rid in have:
            continue
        info = _json(f"https://api.polyhaven.com/info/{name}", auth=False)
        authors = ", ".join(info.get("authors", {}))
        first = path if isinstance(path, str) else next(iter(path.values()))
        rows.append({"id": rid, "kind": "hdri" if kind == "hdri" else "texture", "file": os.path.basename(first),
                     "in_git": "no", "title": info.get("name", name), "source_page": f"https://polyhaven.com/a/{name}",
                     "file_url": f"polyhaven:{kind}:{name}:{a.res}", "author": authors, "licence": "CC0",
                     "licence_url": "https://polyhaven.com/license",
                     "attribution": f"{info.get('name', name)} by {authors} (CC0)", "sha256": "", "bytes": "",
                     "notes": "library/ph/ cache via scripts/blender/ph_assets.py"})
    library.save(rows)


def cmd_fetch(a):
    only = set(getattr(a, "ids", None) or [])
    for r in library.rows():
        if only and r["id"] not in only:
            continue
        if r["file_url"].startswith("sketchfab:"):
            dest = MODEL_DIR / r["file"]
            if not dest.exists():
                print(f"fetch {r['id']}")
                download_model(r["file_url"].split(":", 1)[1], dest)
            if library.sha256(dest) != r["sha256"]:
                sys.exit(f"HASH MISMATCH {r['id']}")
            print(f"ok {r['id']}")
        elif r["kind"] == "tex" and r["in_git"] == "no" and r["file_url"].startswith("https://"):
            # a plain texture file kept out of git (the brahmos-3d Earth map): the same cache, checked by hash
            dest = library.CACHE / "tex" / r["file"]
            if not dest.exists():
                print(f"fetch {r['id']}")
                dest.parent.mkdir(parents=True, exist_ok=True)
                req = urllib.request.Request(r["file_url"], headers={"User-Agent": UA})
                with urllib.request.urlopen(req, timeout=300) as fh:
                    dest.write_bytes(fh.read())
            if library.sha256(dest) != r["sha256"]:
                # fail soft per source (6 DEC r01: the map's host served other bytes and stopped a render that did not
                # need it): the bad file goes, a warning is printed, and a scene that needs it fails loudly on load
                dest.unlink()
                print(f"::warning::HASH MISMATCH {r['id']}: not cached; scenes that use it will stop", flush=True)
                continue
            print(f"ok {r['id']}")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    p = sub.add_parser("search")
    p.add_argument("query")
    p.add_argument("--n", type=int, default=12)
    p = sub.add_parser("sketchfab")
    p.add_argument("uid")
    p.add_argument("--slug")
    p.add_argument("--id")
    p = sub.add_parser("polyhaven")
    p.add_argument("assets", nargs="+")
    p.add_argument("--res", default="2k")
    p = sub.add_parser("fetch")
    p.add_argument("ids", nargs="*", help="only these library ids (default: every model)")
    a = ap.parse_args()
    {"search": cmd_search, "sketchfab": cmd_sketchfab, "polyhaven": cmd_polyhaven, "fetch": cmd_fetch}[a.cmd](a)


if __name__ == "__main__":
    main()
