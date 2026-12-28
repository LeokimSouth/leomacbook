# usage: weekly_report.py episodes.json [END_DATE]  -> markdown tables for the Sunday report
# Per-episode: lifetime views/likes/comments (Data API), avg view % / duration / subs (Analytics API,
# from the first episode date to END, data lags ~2 days), then group averages by format, thumbnail
# style, layout and length. Cat-daily episodes (12-18 on) also by cat and situation; old story/상식 videos are
# private since 12-17 but kept in the tables as the baseline (status column). Token: ~/.sec/tok.json (needs yt-analytics.readonly), client ~/.sec/yt.json.
import json, sys, re, datetime, urllib.request, urllib.parse

TOK, CLI = '/home/user/.sec/tok.json', '/home/user/.sec/yt.json'


def token():
    t = json.load(open(TOK)); c = json.load(open(CLI)); c = c.get('installed', c)
    d = urllib.parse.urlencode({'client_id': c['client_id'], 'client_secret': c['client_secret'],
                                'refresh_token': t['refresh_token'], 'grant_type': 'refresh_token'}).encode()
    return json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', d))['access_token']


def get(url, at):
    req = urllib.request.Request(url, headers={'Authorization': 'Bearer ' + at})
    try:
        return json.load(urllib.request.urlopen(req))
    except urllib.error.HTTPError as e:
        return {'error': e.read()[:300].decode()}


def vid(ep):
    m = re.search(r'(?:shorts/|youtu\.be/|v=)([\w-]{11})', ep.get('url') or ep.get('youtube') or ep.get('video') or '')
    return m.group(1) if m else None


def fmt(ep):
    s = (ep.get('format') or '') + ' ' + (ep.get('type') or '')
    if 'cat daily' in s: return '고양이일상'
    if '상식' in s: return '상식'
    if '외국썰' in s: return '외국썰'
    if '냥썰' in s: return '냥썰'
    return '기타'


def layout(ep):
    s = ep.get('format') or ''
    if str(ep.get('design', '')).startswith('v2'): return 'viral-v2'  # design v2 from 12-28 (backlog 28)
    if ep.get('layout') == 'band': return 'band'
    if 'REAL-CAT' in s or 'real' in s.lower().split(','): return 'real-cat'
    if 'Kakao' in s or 'chat' in s: return 'kakao'
    return 'sticker/old'


def thumb(ep):
    t = (ep.get('thumbnail') or ep.get('thumb_style') or '-').split()[0]
    return t if t in ('bomb', 'red', 'black') else '-'


def length(ep):
    L = ep.get('length_s') or ep.get('len') or ep.get('dur')
    if not L: return '?'
    if fmt(ep) == '고양이일상': return '<20s' if L < 20 else ('20-30s' if L < 30 else '30s+')
    return '<45s' if L < 45 else ('45-55s' if L < 55 else '55s+')


def cats(ep):
    # which cats are in it: clip name prefixes, e.g. latte_bVL01- → 라떼; a clip noted with others counts once
    if ep.get('cats'): return '+'.join(sorted(ep['cats']))  # frame-checked list (v2 episodes)
    names = {'lotto': '로또', 'latte': '라떼', 'sarang': '사랑'}
    cs = sorted({names.get(str(c[0]).split('/')[-1].split('_')[0], '?') for c in ep.get('clips', []) if c})
    return '+'.join(cs) if cs else '-'


def main():
    eps = json.load(open(sys.argv[1]))
    end = sys.argv[2] if len(sys.argv) > 2 else datetime.date.today().isoformat()
    at = token()
    eps = [e for e in eps if vid(e)]
    ids = [vid(e) for e in eps]
    stats = {}
    for i in range(0, len(ids), 50):
        r = get('https://www.googleapis.com/youtube/v3/videos?part=statistics,status&id=' + ','.join(ids[i:i + 50]), at)
        for it in r.get('items', []):
            stats[it['id']] = dict(status=it['status']['privacyStatus'], **{k: int(v) for k, v in it['statistics'].items()})
    start = min(e['date'] for e in eps)
    q = urllib.parse.urlencode(dict(ids='channel==MINE', startDate=start, endDate=end, dimensions='video',
                                    metrics='views,averageViewDuration,averageViewPercentage,likes,subscribersGained',
                                    filters='video==' + ','.join(ids), maxResults=200))
    r = get('https://youtubeanalytics.googleapis.com/v2/reports?' + q, at)
    ana = {row[0]: row[1:] for row in r.get('rows', [])}
    if 'error' in r: print('analytics error:', r['error'], file=sys.stderr)

    rows = []
    for e in eps:
        v = vid(e); s = stats.get(v, {}); a = ana.get(v, [None] * 5)
        st = s.get('status') or '?'
        age = max(1, (datetime.date.fromisoformat(end) - datetime.date.fromisoformat(e['date'])).days)
        rows.append(dict(date=e['date'], id=v, title=(e.get('title') or '')[:22], fmt=fmt(e), layout=layout(e),
                         thumb=thumb(e), length=length(e), views=s.get('viewCount', 0), likes=s.get('likeCount', 0),
                         comments=s.get('commentCount', 0), avgpct=a[2], avgdur=a[1], subs=a[4], age=age, status=st,
                         cat=cats(e), sit=e.get('situation') or '-'))

    out = ['## Episodes (lifetime views; avg view % from Analytics, lags ~2 days)', '',
           '| date | format | layout | thumb | len | views | likes | cmts | avg view % | subs+ | status |',
           '|---|---|---|---|---|---|---|---|---|---|---|']
    for x in rows:
        pct = f"{x['avgpct']:.0f}%" if x['avgpct'] is not None else '-'
        out.append(f"| {x['date']} {x['title']} | {x['fmt']} | {x['layout']} | {x['thumb']} | {x['length']} | "
                   f"{x['views']:,} | {x['likes']} | {x['comments']} | {pct} | {x['subs'] if x['subs'] is not None else '-'} | {x['status']} |")

    def group(key, label, only=None):
        g = {}
        for x in rows:
            if x['age'] < 2: continue  # too new to compare
            if only and x['fmt'] != only: continue
            g.setdefault(x[key], []).append(x)
        out.extend(['', f'## By {label} (episodes 2+ days old)', '', f'| {label} | n | avg views | avg view % | likes/1k views |', '|---|---|---|---|---|'])
        for k, xs in sorted(g.items(), key=lambda kv: -sum(x['views'] for x in kv[1]) / len(kv[1])):
            pcts = [x['avgpct'] for x in xs if x['avgpct'] is not None]
            vs = sum(x['views'] for x in xs)
            out.append(f"| {k} | {len(xs)} | {vs / len(xs):,.0f} | {(sum(pcts) / len(pcts)):.0f}% | {1000 * sum(x['likes'] for x in xs) / max(vs, 1):.1f} |"
                       if pcts else f"| {k} | {len(xs)} | {vs / len(xs):,.0f} | - | {1000 * sum(x['likes'] for x in xs) / max(vs, 1):.1f} |")

    group('fmt', 'format'); group('thumb', 'thumbnail'); group('layout', 'layout'); group('length', 'length')
    if any(x['fmt'] == '고양이일상' for x in rows):
        group('cat', 'cat (cat daily)', '고양이일상'); group('sit', 'situation (cat daily)', '고양이일상')
    out += ['', f"Total views {sum(x['views'] for x in rows):,}, subs gained {sum(x['subs'] or 0 for x in rows)} "
                f"({start} to {end}). Not in the API: stayed-to-watch / swiped away (ask 레오 for Studio numbers)."]
    print('\n'.join(out))


if __name__ == '__main__':
    main()
