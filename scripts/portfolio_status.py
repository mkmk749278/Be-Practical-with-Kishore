#!/usr/bin/env python3
"""Live numbers for every YouTube channel we hold a token for, and the last commit of every active repo, as a
markdown table for the Opportunity Radar's "Where we are" (owner, 12 DEC 2026). Read-only.
Usage: python3 scripts/portfolio_status.py [repos_dir]   (repos cloned under repos_dir, default /home/user/mkmk749278)
Also appends one row per channel per day to projects/radar/scorecard.csv (date, channel, subscribers, views, videos),
so the radar can measure growth day by day; upload it with the radar files.
Personal-finance repos are never read (Credit-cards: private identity and debt records).
"""
import csv, datetime, json, os, subprocess, sys, urllib.parse, urllib.request

TOKENS = ["BEPRACTICALWITHKISHORE", "MARGINOFERROR", "THEMECHANICALPARADOX", "BEPRACTICALWITHKISHORETELUGU"]
REPOS = ["360-v2", "lumin-app", "360ce-ops", "lumin-studio", "margin-of-error", "the-mechanical-paradox", "caiib",
         "comments"]


def get(tok, url, **q):
    req = urllib.request.Request(url + "?" + urllib.parse.urlencode(q), headers={"Authorization": "Bearer " + tok})
    return json.load(urllib.request.urlopen(req, timeout=60))


def token(rt):
    d = urllib.parse.urlencode({"client_id": os.environ["YT_CLIENT_ID"], "client_secret": os.environ["YT_CLIENT_SECRET"],
                                "refresh_token": rt, "grant_type": "refresh_token"}).encode()
    return json.load(urllib.request.urlopen("https://oauth2.googleapis.com/token", d, timeout=60))["access_token"]


def main():
    base = sys.argv[1] if len(sys.argv) > 1 else "/home/user/mkmk749278"
    print("| Channel | Subscribers | Views | Videos | Last upload |\n|---|---|---|---|---|")
    seen = set()
    for k in TOKENS:
        rt = os.environ.get("YT_REFRESH_TOKEN_" + k)
        if not rt:
            continue
        try:
            t = token(rt)
            c = get(t, "https://www.googleapis.com/youtube/v3/channels", part="snippet,statistics,contentDetails",
                    mine="true")["items"][0]
            if c["id"] in seen:
                continue
            seen.add(c["id"])
            up = c["contentDetails"]["relatedPlaylists"]["uploads"]
            last = get(t, "https://www.googleapis.com/youtube/v3/playlistItems", part="snippet", playlistId=up,
                       maxResults=1).get("items", [])
            s = c["statistics"]
            log = os.path.join(os.path.dirname(__file__), "..", "projects", "radar", "scorecard.csv")
            new = not os.path.exists(log)
            today = datetime.date.today().isoformat()
            rows = list(csv.reader(open(log))) if not new else []
            if not any(r[:2] == [today, c["snippet"]["title"].replace(chr(10), " ")] for r in rows):
                with open(log, "a", newline="") as f:
                    w = csv.writer(f)
                    if new:
                        w.writerow(["date", "channel", "subscribers", "views", "videos"])
                    w.writerow([today, c["snippet"]["title"].replace(chr(10), " "), s["subscriberCount"], s["viewCount"],
                                s["videoCount"]])
            print(f"| {c['snippet']['title'].replace(chr(10), ' ')} | {int(s['subscriberCount']):,} | "
                  f"{int(s['viewCount']):,} | {s['videoCount']} | {last[0]['snippet']['publishedAt'][:10] if last else '-'} |")
        except Exception as e:
            print(f"| {k} | error {e} | | | |")
    print("\n| Repo | Last commit |\n|---|---|")
    for r in REPOS:
        p = os.path.join(base, r)
        if os.path.isdir(p):
            subprocess.run(["git", "-C", p, "fetch", "-q", "--depth", "1", "origin"], capture_output=True)
            out = subprocess.run(["git", "-C", p, "log", "-1", "--format=%cd · %s", "--date=short", "FETCH_HEAD"],
                                 capture_output=True, text=True).stdout.strip() or subprocess.run(
                ["git", "-C", p, "log", "-1", "--format=%cd · %s", "--date=short"], capture_output=True, text=True).stdout.strip()
            print(f"| {r} | {out[:110]} |")


if __name__ == "__main__":
    main()
