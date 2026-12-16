# usage: yt_comment.py VIDEO_ID "comment text" [--post]
# Posts a top-level comment as the channel (commentThreads.insert). Without --post it only prints what
# it would post. The Data API cannot PIN a comment: pinning stays a manual Studio/app action.
# Public action: only use after 레오's OK (BACKLOG #8).
import json, sys, urllib.request, urllib.parse

TOK, CLI = '/home/user/.sec/tok.json', '/home/user/.sec/yt.json'


def token():
    t = json.load(open(TOK)); c = json.load(open(CLI)); c = c.get('installed', c)
    d = urllib.parse.urlencode({'client_id': c['client_id'], 'client_secret': c['client_secret'],
                                'refresh_token': t['refresh_token'], 'grant_type': 'refresh_token'}).encode()
    return json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', d))['access_token']


def main():
    vid, text = sys.argv[1], sys.argv[2]
    body = {'snippet': {'videoId': vid, 'topLevelComment': {'snippet': {'textOriginal': text}}}}
    if '--post' not in sys.argv:
        print('DRY RUN, would post:', json.dumps(body, ensure_ascii=False)); return
    req = urllib.request.Request('https://www.googleapis.com/youtube/v3/commentThreads?part=snippet',
                                 data=json.dumps(body).encode(), method='POST',
                                 headers={'Authorization': 'Bearer ' + token(), 'Content-Type': 'application/json'})
    try:
        r = json.load(urllib.request.urlopen(req))
        print(json.dumps({'id': r['id'], 'video': vid}, ensure_ascii=False))
    except urllib.error.HTTPError as e:
        print('COMMENT FAILED', e.code, e.read()[:300].decode()); sys.exit(1)


if __name__ == '__main__':
    main()
