#!/usr/bin/env python3
"""Where is YouTube short of videos? (12 DEC 2026). Study data only; nothing here goes into a film.

The idea (owner, 12 DEC): when viewers suddenly want a topic and few fresh videos exist, YouTube pushes whoever covers
it, even a small channel. That shows in public numbers, per topic, over the last N days:
  demand   = views per day earned by the topic's fresh videos (top 25 by views)
  supply   = how many fresh videos exist (counted up to 50, newest first) and how many are long (over 8 min)
  lift     = for channels under 100K subscribers, views / subscribers on their fresh videos (median). Above 1 means
             YouTube took the video far beyond the channel's own audience: the algorithm is hungry for this topic.
  vacuum   = demand per fresh video; with lift, the two numbers to rank topics by.
  hardware = how many of the top 10 titles name the machine or part itself (a hint at whether anyone shows it)
Writes <out>/vacuum.md and <out>/vacuum.json.
Usage: python3 scripts/vacuum_scan.py <out_dir> [--days 7] [--topics "a,b,c"]
Quota: about 220 units a topic (two searches); the default list costs about 5,000 of the 10,000 daily units.
"""
import datetime as dt, json, os, statistics, sys
sys.path.insert(0, os.path.dirname(__file__))
from yt_audience import get, secs

YT = "https://www.googleapis.com/youtube/v3/"
TOPICS = ["kaveri engine tejas", "tejas engine", "amca fighter jet", "india jet engine", "rare earth magnet india",
          "atags gun", "crgo steel india", "transformer shortage india", "mri machine made in india",
          "railway wheel india", "turbine blade india", "bullet train india", "smartphone made in india",
          "india semiconductor", "india chip fab", "india submarine", "india nuclear reactor", "isro",
          "india power grid", "bharat forge"]
HARDWARE = ["engine", "blade", "barrel", "magnet", "steel", "wheel", "chip", "reactor", "turbine", "transformer",
            "motor", "gun", "board", "fab", "rail"]


def videos(ids):
    out = []
    for k in range(0, len(ids), 50):
        out += get(YT + "videos", part="snippet,statistics,contentDetails", id=",".join(ids[k:k + 50])).get("items", [])
    return out


def subs(channel_ids):
    out = {}
    ids = list(channel_ids)
    for k in range(0, len(ids), 50):
        for c in get(YT + "channels", part="statistics", id=",".join(ids[k:k + 50])).get("items", []):
            s = c["statistics"]
            out[c["id"]] = None if s.get("hiddenSubscriberCount") else int(s.get("subscriberCount", 0))
    return out


def scan(q, after, now):
    top = get(YT + "search", part="id", q=q, type="video", regionCode="IN", publishedAfter=after,
              order="viewCount", maxResults=25)
    new = get(YT + "search", part="id", q=q, type="video", regionCode="IN", publishedAfter=after,
              order="date", maxResults=50)
    ids = list(dict.fromkeys(i["id"]["videoId"] for i in top.get("items", []) + new.get("items", [])))
    vs = [v for v in videos(ids) if secs(v["contentDetails"].get("duration", "PT0S")) > 60]  # no Shorts
    sub = subs({v["snippet"]["channelId"] for v in vs})
    rows = []
    for v in vs:
        pub = dt.datetime.fromisoformat(v["snippet"]["publishedAt"].replace("Z", "+00:00"))
        age = max((now - pub).total_seconds() / 86400, 0.25)
        n = int(v["statistics"].get("viewCount", 0))
        s = sub.get(v["snippet"]["channelId"])
        rows.append(dict(title=v["snippet"]["title"], channel=v["snippet"]["channelTitle"], views=n,
                         per_day=int(n / age), minutes=round(secs(v["contentDetails"].get("duration", "PT0S")) / 60, 1),
                         subs=s, lift=round(n / s, 2) if s else None, age_days=round(age, 1)))
    rows.sort(key=lambda r: -r["per_day"])
    supply = len(new.get("items", []))
    demand = sum(r["per_day"] for r in rows[:25])
    small = [r["lift"] for r in rows if r["lift"] is not None and r["subs"] < 100_000]
    t10 = rows[:10]
    return dict(topic=q, demand_per_day=demand, supply=supply, supply_long=sum(r["minutes"] > 8 for r in rows),
                vacuum=int(demand / max(supply, 1)), small_lift=round(statistics.median(small), 2) if small else None,
                small_n=len(small), hardware_titles=sum(any(h in r["title"].lower() for h in HARDWARE) for r in t10),
                top=t10[:5])


def main():
    out = sys.argv[1]
    days = int(sys.argv[sys.argv.index("--days") + 1]) if "--days" in sys.argv else 7
    topics = sys.argv[sys.argv.index("--topics") + 1].split(",") if "--topics" in sys.argv else TOPICS
    os.makedirs(out, exist_ok=True)
    now = dt.datetime.now(dt.timezone.utc)
    after = (now - dt.timedelta(days=days)).strftime("%Y-%m-%dT%H:%M:%SZ")
    res = []
    for q in topics:
        try:
            res.append(scan(q.strip(), after, now))
        except Exception as e:  # fail soft per topic
            res.append(dict(topic=q, error=str(e)))
    ok = sorted([r for r in res if "error" not in r], key=lambda r: -r["vacuum"])
    json.dump(res, open(os.path.join(out, "vacuum.json"), "w"), indent=1, ensure_ascii=False)
    ist = now.astimezone(dt.timezone(dt.timedelta(hours=5, minutes=30)))
    with open(os.path.join(out, "vacuum.md"), "w") as f:
        f.write(f"# Where YouTube is short of videos · {ist:%d %b %Y %H:%M} IST · last {days} days, India\n\n"
                "Vacuum = views a day per fresh video. Lift = views ÷ subscribers for channels under 100K (median): "
                "over 1 means YouTube carried small channels far past their own audience.\n\n"
                "| Topic | Vacuum | Demand (views/day) | Fresh videos | Long | Small-channel lift (n) | Top-10 titles naming the part | Best video |\n"
                "|---|---|---|---|---|---|---|---|\n")
        for r in ok:
            b = r["top"][0] if r["top"] else {}
            f.write(f"| {r['topic']} | {r['vacuum']:,} | {r['demand_per_day']:,} | {r['supply']} | {r['supply_long']} | "
                    f"{r['small_lift']} ({r['small_n']}) | {r['hardware_titles']}/10 | "
                    f"{b.get('views', 0):,} · {b.get('channel', '')} · {str(b.get('title', '')).replace('|', '/')[:70]} |\n")
        for r in res:
            if "error" in r:
                f.write(f"\n- {r['topic']}: error {r['error'][:120]}\n")
    print(f"{len(ok)} topics -> {out}/vacuum.md")


if __name__ == "__main__":
    main()
