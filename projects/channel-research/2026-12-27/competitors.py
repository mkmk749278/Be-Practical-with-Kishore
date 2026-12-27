"""Long videos by other channels on our topics, last 90 days: title shape, length, views against subscribers. Public API data only."""
import sys, os, json, re, statistics as st, datetime as dt, concurrent.futures as cf
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../../scripts'))
import yt_audience as y
Y = 'https://www.googleapis.com/youtube/v3/'
Q = ["tejas mk1a engine", "tejas radar uttam", "kaveri engine", "indian navy documentary", "india aircraft carrier explained", "rare earth magnets india",
     "why india can't make", "india manufacturing problem explained", "india semiconductor explained", "indian defence explained english",
     "china controls rare earths", "india engineering documentary", "indian army tank explained", "india submarine explained"]
since = (dt.datetime.utcnow() - dt.timedelta(days=90)).strftime('%Y-%m-%dT00:00:00Z')
def s(a):
    q, d = a
    r = y.get(Y+'search', part='snippet', q=q, type='video', order='viewCount', maxResults=50, publishedAfter=since, videoDuration=d, relevanceLanguage='en')
    return q, [i['id']['videoId'] for i in r['items']]
y.token(); by = {}
with cf.ThreadPoolExecutor(7) as e:
    for q, ids in e.map(s, [(q, d) for q in Q for d in ('medium', 'long')]):
        for i in ids: by.setdefault(i, set()).add(q)
ids = list(by); V = []; C = {}
for k in range(0, len(ids), 50): V += y.get(Y+'videos', part='snippet,statistics,contentDetails', id=','.join(ids[k:k+50]))['items']
cs = list({v['snippet']['channelId'] for v in V})
for k in range(0, len(cs), 50):
    for c in y.get(Y+'channels', part='snippet,statistics', id=','.join(cs[k:k+50]))['items']: C[c['id']] = c
out = []
for v in V:
    c = C.get(v['snippet']['channelId']); n = v['statistics']
    if not c or 'viewCount' not in n or v['contentDetails']['duration'] == 'P0D': continue
    try: d = y.secs(v['contentDetails']['duration'])
    except Exception: continue
    sub = int(c['statistics'].get('subscriberCount', 0))
    out.append(dict(id=v['id'], title=v['snippet']['title'], ch=c['snippet']['title'], sub=sub, views=int(n['viewCount']), likes=int(n.get('likeCount', 0)),
                    com=int(n.get('commentCount', 0)), dur=d, pub=v['snippet']['publishedAt'][:10], lang=v['snippet'].get('defaultAudioLanguage', ''), q=sorted(by[v['id']])))
json.dump(out, open(sys.argv[1], 'w'), ensure_ascii=False, indent=0); print(len(out))
