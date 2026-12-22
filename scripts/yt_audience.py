#!/usr/bin/env python3
"""Audience retention for the channel's long films (rebuilt 11 DEC 2026; lost in the 23 NOV recovery).

For every public long upload (over 3 minutes) it pulls YouTube Analytics `audienceWatchRatio` and
`relativeRetentionPerformance` by `elapsedVideoTimeRatio` (100 points per film), plus views, average view and
subscribers gained, and writes:
  <out>/retention.csv   one row per film per point
  <out>/summary.csv     one row per film: kept at 0:30, 1:00, 25/50/75/100%, steepest drops (as mm:ss)
Needs YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN_BEPRACTICALWITHKISHORE (scope incl. yt-analytics.readonly).
Usage: python3 scripts/yt_audience.py <out_dir> [--since 2026-10-01]
"""
import csv, json, os, re, sys, time, urllib.parse, urllib.request

_tok = {}


def token():
    if _tok.get("exp", 0) > time.time():
        return _tok["t"]
    d = urllib.parse.urlencode({"client_id": os.environ["YT_CLIENT_ID"],
                                "client_secret": os.environ["YT_CLIENT_SECRET"],
                                "refresh_token": os.environ["YT_REFRESH_TOKEN_BEPRACTICALWITHKISHORE"],
                                "grant_type": "refresh_token"}).encode()
    r = json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", d, timeout=60))
    _tok.update(t=r["access_token"], exp=time.time() + r.get("expires_in", 3600) - 300)
    return _tok["t"]


def get(url, **q):
    req = urllib.request.Request(url + "?" + urllib.parse.urlencode(q),
                                 headers={"Authorization": "Bearer " + token()})
    return json.load(urllib.request.urlopen(req, timeout=60))


def secs(iso):
    m = re.fullmatch(r"PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?", iso)
    h, mi, s = (int(x or 0) for x in m.groups())
    return h * 3600 + mi * 60 + s


def mmss(t):
    return f"{int(t // 60)}:{int(t % 60):02d}"


def main():
    out = sys.argv[1]
    since = sys.argv[sys.argv.index("--since") + 1] if "--since" in sys.argv else "2026-09-01"
    os.makedirs(out, exist_ok=True)
    YT = "https://www.googleapis.com/youtube/v3/"
    ch = get(YT + "channels", part="contentDetails", mine="true")["items"][0]
    uploads = ch["contentDetails"]["relatedPlaylists"]["uploads"]
    ids, page = [], None
    while True:
        q = dict(part="contentDetails", playlistId=uploads, maxResults=50)
        if page:
            q["pageToken"] = page
        r = get(YT + "playlistItems", **q)
        ids += [i["contentDetails"]["videoId"] for i in r["items"]]
        page = r.get("nextPageToken")
        if not page:
            break
    vids = []
    for k in range(0, len(ids), 50):
        r = get(YT + "videos", part="snippet,contentDetails,status,statistics", id=",".join(ids[k:k + 50]))
        for v in r["items"]:
            d = secs(v["contentDetails"]["duration"])
            if v["status"]["privacyStatus"] == "public" and d > 180:
                vids.append((v["id"], v["snippet"]["title"], v["snippet"]["publishedAt"], d))
    end = time.strftime("%Y-%m-%d")
    A = "https://youtubeanalytics.googleapis.com/v2/reports"
    rows, summ = [], []
    for vid, title, pub, dur in sorted(vids, key=lambda x: x[2]):
        base = dict(ids="channel==MINE", startDate=since, endDate=end, filters=f"video=={vid}")
        try:
            r = get(A, metrics="audienceWatchRatio,relativeRetentionPerformance",
                    dimensions="elapsedVideoTimeRatio", **base)
            t = get(A, metrics="views,averageViewDuration,subscribersGained,subscribersLost", **base)
        except urllib.error.HTTPError as e:
            print("skip", vid, e.code, file=sys.stderr)
            continue
        pts = [(float(a), float(b), float(c)) for a, b, c in r.get("rows", [])]
        if not pts:
            continue
        for x, w, rel in pts:
            rows.append([vid, title, round(x * dur, 1), x, round(w, 4), round(rel, 4)])
        tot = (t.get("rows") or [[0, 0, 0, 0]])[0]

        def at(sec):
            return min(pts, key=lambda p: abs(p[0] * dur - sec))[1]

        drops = sorted(((pts[i][1] - pts[i + 1][1], pts[i + 1][0] * dur) for i in range(1, len(pts) - 1)),
                       reverse=True)[:3]
        views = int(tot[0])
        summ.append(dict(video=vid, title=title, published=pub[:10], length=mmss(dur), views=views,
                         avg_view=mmss(tot[1]), subs_per_1k=round((tot[2] - tot[3]) * 1000 / views, 1) if views else "",
                         kept_0_30=round(at(30), 2), kept_1_00=round(at(60), 2),
                         kept_25=round(at(dur * .25), 2), kept_50=round(at(dur * .5), 2),
                         kept_75=round(at(dur * .75), 2), kept_end=round(pts[-1][1], 2),
                         rel_first_min=round(sum(p[2] for p in pts if p[0] * dur <= 60) /
                                             max(1, sum(1 for p in pts if p[0] * dur <= 60)), 2),
                         steepest_drops="; ".join(f"{mmss(s)} -{d:.2f}" for d, s in drops)))
    with open(os.path.join(out, "retention.csv"), "w", newline="") as f:
        w = csv.writer(f)
        w.writerow(["video", "title", "sec", "ratio", "kept", "relative"])
        w.writerows(rows)
    with open(os.path.join(out, "summary.csv"), "w", newline="") as f:
        w = csv.DictWriter(f, fieldnames=list(summ[0]))
        w.writeheader()
        w.writerows(summ)
    print(f"{len(summ)} films -> {out}")


if __name__ == "__main__":
    main()
