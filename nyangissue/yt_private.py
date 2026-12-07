# yt_private.py VIDEO_ID [tokfile]  -> keep the video but make it private and clear any scheduled publishAt
import json, sys, urllib.request, urllib.parse
vid = sys.argv[1]; tf = sys.argv[2] if len(sys.argv) > 2 else '/home/user/.sec/tok.json'
S = json.load(open('/home/user/.sec/yt.json')); T = json.load(open(tf))
tok = json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', urllib.parse.urlencode({
    'client_id': S['client_id'], 'client_secret': S['client_secret'], 'refresh_token': T['refresh_token'], 'grant_type': 'refresh_token'}).encode()))['access_token']
H = {'Authorization': 'Bearer ' + tok, 'Content-Type': 'application/json'}
cur = json.load(urllib.request.urlopen(urllib.request.Request(f'https://www.googleapis.com/youtube/v3/videos?part=status&id={vid}', headers=H)))['items'][0]['status']
st = {k: cur[k] for k in ('embeddable', 'license', 'publicStatsViewable', 'selfDeclaredMadeForKids', 'containsSyntheticMedia') if k in cur}
st['privacyStatus'] = 'private'; st['publishAt'] = None
r = urllib.request.Request('https://www.googleapis.com/youtube/v3/videos?part=status', data=json.dumps({'id': vid, 'status': st}).encode(), headers=H, method='PUT')
print(json.dumps(json.load(urllib.request.urlopen(r))['status'], ensure_ascii=False))
