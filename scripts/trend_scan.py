#!/usr/bin/env python3
"""What is moving on YouTube in our world right now (11 DEC 2026). Study data only; nothing here goes into a film.

1. India's most-popular chart in News, Science & Tech, Education and Autos (what the whole country is watching).
2. Our niche: long videos (over 4 min) published in the last N days for a set of search phrases, ranked by views per
   day since upload, with the channel and length: who is winning our viewer this week, and with what title.
Writes <out>/trends.md and <out>/trends.json.
Usage: python3 scripts/trend_scan.py <out_dir> [--days 7]
"""
import datetime as dt, json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
from yt_audience import get, secs  # same OAuth as the analytics pull

YT = "https://www.googleapis.com/youtube/v3/"
NICHE = ["india defence technology", "indian army new weapon", "drdo", "isro", "india semiconductor",
         "india china dependence", "made in india manufacturing", "indian railways vande bharat", "bullet train india",
         "india engineering documentary", "india rare earth", "tejas engine", "indian navy submarine",
         "india electricity grid", "india vs china technology", "india economy explained"]
CATS = {"25": "News", "28": "Science & Tech", "27": "Education", "2": "Autos"}


def details(ids):
    out = []
    for k in range(0, len(ids), 50):
        r = get(YT + "videos", part="snippet,statistics,contentDetails", id=",".join(ids[k:k + 50]))
        out += r.get("items", [])
    return out


def row(v, now):
    pub = dt.datetime.fromisoformat(v["snippet"]["publishedAt"].replace("Z", "+00:00"))
    age = max((now - pub).total_seconds() / 86400, 0.25)
    views = int(v["statistics"].get("viewCount", 0))
    return dict(id=v["id"], title=v["snippet"]["title"], channel=v["snippet"]["channelTitle"],
                minutes=round(secs(v["contentDetails"]["duration"]) / 60, 1), views=views,
                age_days=round(age, 1), per_day=int(views / age), published=pub.strftime("%d %b"))


def main():
    out = sys.argv[1]
    days = int(sys.argv[sys.argv.index("--days") + 1]) if "--days" in sys.argv else 7
    os.makedirs(out, exist_ok=True)
    now = dt.datetime.now(dt.timezone.utc)
    after = (now - dt.timedelta(days=days)).strftime("%Y-%m-%dT%H:%M:%SZ")
    res = {"charts": {}, "niche": {}}
    for cid, name in CATS.items():
        try:
            r = get(YT + "videos", part="snippet,statistics,contentDetails", chart="mostPopular", regionCode="IN",
                    videoCategoryId=cid, maxResults=15)
            res["charts"][name] = [row(v, now) for v in r.get("items", [])]
        except Exception as e:
            res["charts"][name] = f"error {e}"
    seen = {}
    for q in NICHE:
        r = get(YT + "search", part="id", q=q, type="video", regionCode="IN", relevanceLanguage="en",
                publishedAfter=after, order="viewCount", maxResults=15, videoDuration="medium")
        r2 = get(YT + "search", part="id", q=q, type="video", regionCode="IN", relevanceLanguage="en",
                 publishedAfter=after, order="viewCount", maxResults=10, videoDuration="long")
        ids = [i["id"]["videoId"] for i in r.get("items", []) + r2.get("items", [])]
        rows = [row(v, now) for v in details(ids)]
        res["niche"][q] = sorted([x for x in rows if x["minutes"] >= 4], key=lambda x: -x["per_day"])
        for x in res["niche"][q]:
            seen.setdefault(x["id"], dict(x, query=q))
    top = sorted(seen.values(), key=lambda x: -x["per_day"])[:40]
    json.dump(res, open(os.path.join(out, "trends.json"), "w"), indent=1, ensure_ascii=False)
    with open(os.path.join(out, "trends.md"), "w") as f:
        f.write(f"# Trend scan {now.astimezone(dt.timezone(dt.timedelta(hours=5, minutes=30))):%d %b %Y %H:%M} IST "
                f"(last {days} days)\n\n## Our niche: long videos by views per day\n"
                "| Views/day | Views | Age (d) | Min | Channel | Title | Found by |\n|---|---|---|---|---|---|---|\n")
        for x in top:
            f.write(f"| {x['per_day']:,} | {x['views']:,} | {x['age_days']} | {x['minutes']} | {x['channel']} | "
                    f"{x['title'].replace('|', '/')} | {x['query']} |\n")
        for name, rows in res["charts"].items():
            f.write(f"\n## India most-popular: {name}\n")
            if isinstance(rows, str):
                f.write(rows + "\n")
                continue
            for x in rows[:10]:
                f.write(f"- {x['views']:,} views in {x['age_days']} d · {x['channel']} · {x['title']}\n")
    print(f"{len(top)} niche videos -> {out}/trends.md")


if __name__ == "__main__":
    main()
