#!/usr/bin/env python3
# usage: yt_brand.py brand.json [tokfile]
# brand.json: {"banner": "banner.jpg", "description": "...", "keywords": "로또라떼사랑 고양이 ...", "title": "로또라떼사랑"}
# Uploads the banner (channelBanners.insert) and updates brandingSettings (description, keywords, banner, title
# if the API accepts it; YouTube often ignores title changes from the API, so the person renames in Studio).
import json, sys, urllib.request, urllib.parse
B = json.load(open(sys.argv[1])); tf = sys.argv[2] if len(sys.argv) > 2 else '/home/user/.sec/tok.json'
S = json.load(open('/home/user/.sec/yt.json')); T = json.load(open(tf))
tok = json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token', urllib.parse.urlencode({
    'client_id': S['client_id'], 'client_secret': S['client_secret'], 'refresh_token': T['refresh_token'],
    'grant_type': 'refresh_token'}).encode()))['access_token']
H = {'Authorization': 'Bearer ' + tok}
def call(url, data=None, method='GET', ctype='application/json'):
    h = dict(H); h['Content-Type'] = ctype
    return json.load(urllib.request.urlopen(urllib.request.Request(url, data=data, headers=h, method=method)))
ch = call('https://www.googleapis.com/youtube/v3/channels?part=brandingSettings,snippet&mine=true')['items'][0]
bs = ch['brandingSettings']
if B.get('banner'):
    r = call('https://www.googleapis.com/upload/youtube/v3/channelBanners/insert?uploadType=media',
             open(B['banner'], 'rb').read(), 'POST', 'image/jpeg')
    bs.setdefault('image', {})['bannerExternalUrl'] = r['url']
c = bs.setdefault('channel', {})
for k in ('description', 'keywords', 'title'):
    if B.get(k): c[k] = B[k]
r = call('https://www.googleapis.com/youtube/v3/channels?part=brandingSettings',
         json.dumps({'id': ch['id'], 'brandingSettings': bs}).encode(), 'PUT')
now = call('https://www.googleapis.com/youtube/v3/channels?part=brandingSettings,snippet&mine=true')['items'][0]
print(json.dumps({'title_now': now['snippet']['title'], 'custom_url': now['snippet'].get('customUrl'),
                  'description_set': now['brandingSettings']['channel'].get('description', '')[:40]}, ensure_ascii=False))
