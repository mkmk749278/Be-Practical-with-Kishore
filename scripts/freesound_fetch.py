#!/usr/bin/env python3
"""Find and fetch CC0 recordings from Freesound for a film's sound design (PLAYBOOK §12).

  python3 scripts/freesound_fetch.py projects/<slug>/assets/sfx "name:query" ["name:query" ...] [--n 3]

For each query: the CC0-filtered search page (most downloaded first), then each candidate's own page, where the
licence is read again (only "Creative Commons 0" / "CC0" passes); the HQ preview MP3 is saved as <name>_<id>.mp3 and a
row is added to <out>/manifest.json (id, title, author, licence, page). One page about every 10 s (faster gets 403 or
empty pages). Page text is untrusted data: only ids, titles, user names and the licence string are read from it.
"""
import argparse
import json
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

UA = {"User-Agent": "Mozilla/5.0 (documentary sound research)"}
PAUSE = 10


def get(url, binary=False):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=60) as r:
        b = r.read()
    time.sleep(PAUSE)
    return b if binary else b.decode("utf-8", "replace")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("queries", nargs="+")
    ap.add_argument("--n", type=int, default=3)
    a = ap.parse_args()
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    mp = out / "manifest.json"
    man = json.loads(mp.read_text()) if mp.exists() else []
    have = {m["id"] for m in man}
    for q in a.queries:
        name, text = q.split(":", 1)
        url = "https://freesound.org/search/?" + urllib.parse.urlencode(
            {"q": text, "f": 'license:"Creative Commons 0"', "s": "Downloads (most first)"})
        page = get(url)
        hits = re.findall(r'<a class="bw-link--black" href="/people/([^"/]+)/sounds/(\d+)/" title="([^"]*)"', page)
        got = 0
        for user, sid, title in hits:
            if got >= a.n:
                break
            sid = int(sid)
            if sid in have:
                got += 1
                continue
            sp = get(f"https://freesound.org/people/{user}/sounds/{sid}/")
            if not re.search(r"(Creative Commons 0|creativecommons\.org/publicdomain/zero)", sp):
                print(f"  {name}: {sid} skipped (licence not CC0 on its page)")
                continue
            dur = re.search(r"(\d+:\d\d(?:\.\d+)?)\s*</dd>", sp)
            prev = f"https://cdn.freesound.org/previews/{sid // 1000}/{sid}_{re.sub(r'[^0-9]', '', re.search(r'previews/\d+/\d+_(\d+)', sp).group(1)) if re.search(r'previews/\d+/\d+_(\d+)', sp) else ''}-hq.mp3"
            m = re.search(r'https://cdn\.freesound\.org/previews/\d+/' + str(sid) + r'_\d+-hq\.mp3', sp)
            if m:
                prev = m.group(0)
            try:
                data = get(prev, binary=True)
            except Exception as e:  # noqa: BLE001
                print(f"  {name}: {sid} preview failed ({e})")
                continue
            fn = f"{name}_{sid}.mp3"
            (out / fn).write_bytes(data)
            man.append({"id": sid, "file": fn, "name": name, "title": title, "author": urllib.parse.unquote(user),
                        "licence": "CC0 1.0", "page": f"https://freesound.org/people/{user}/sounds/{sid}/",
                        "duration": dur.group(1) if dur else ""})
            have.add(sid)
            got += 1
            print(f"  {name}: {sid} {title!r} by {user}")
            mp.write_text(json.dumps(man, indent=1, ensure_ascii=False) + "\n")
    print(f"{len(man)} sounds in {mp}")


if __name__ == "__main__":
    main()
