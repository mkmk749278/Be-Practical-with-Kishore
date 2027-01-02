"""Per-film Studio numbers for the 27 DEC audit: clicks, engaged views, subscribers, device, age, traffic. Read-only."""
import sys, os, json, concurrent.futures as cf, urllib.error
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(H, '../../../scripts'))
import yt_audience as y
Y = 'https://www.googleapis.com/youtube/v3/'; A = 'https://youtubeanalytics.googleapis.com/v2/reports'
def q(**k):
    try: return y.get(A, ids='channel==MINE', startDate='2026-09-01', endDate='2026-12-27', **k).get('rows', [])
    except urllib.error.HTTPError as e: return [['ERR', e.read().decode()[:160]]]
y.token()
u = y.get(Y+'channels', part='contentDetails', mine='true')['items'][0]['contentDetails']['relatedPlaylists']['uploads']
ids = [i['contentDetails']['videoId'] for i in y.get(Y+'playlistItems', part='contentDetails', playlistId=u, maxResults=50)['items']]
v = [x for x in y.get(Y+'videos', part='snippet,status,statistics,contentDetails', id=','.join(ids))['items']
     if y.secs(x['contentDetails']['duration']) > 180 and x['status']['privacyStatus'] == 'public']
def film(x):
    f = 'video==' + x['id']; r = {'id': x['id'], 'title': x['snippet']['title'], 'pub': x['snippet']['publishedAt'], 'dur': y.secs(x['contentDetails']['duration'])}
    r['base'] = q(metrics='views,engagedViews,averageViewDuration,averageViewPercentage,subscribersGained,subscribersLost,likes,shares,comments,estimatedMinutesWatched', filters=f)
    r['thumb'] = q(metrics='videoThumbnailImpressions,videoThumbnailImpressionsClickRate', filters=f)
    for n, d in [('traffic', 'insightTrafficSourceType'), ('device', 'deviceType'), ('country', 'country'), ('subst', 'subscribedStatus')]:
        r[n] = q(metrics='views,estimatedMinutesWatched,averageViewDuration', dimensions=d, filters=f, sort='-views', maxResults=8)
    r['age'] = q(metrics='viewerPercentage', dimensions='ageGroup', filters=f)
    r['daily'] = q(metrics='views,engagedViews,subscribersGained', dimensions='day', filters=f)
    return r
with cf.ThreadPoolExecutor(5) as e: out = list(e.map(film, v))
json.dump(out, open(sys.argv[1], 'w'), indent=0)
for r in sorted(out, key=lambda r: r['pub']): print(r['pub'][:16], r['id'], r['dur'], r['title'][:45], '|', r['base'], r['thumb'])
