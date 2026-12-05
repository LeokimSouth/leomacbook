# One-time YouTube OAuth (Desktop app client, loopback redirect).
# step 1: python3 yt_auth.py url          -> prints the consent link
# step 2: python3 yt_auth.py code <CODE>  -> prints the refresh token (store as YT_REFRESH_TOKEN)
import json, os, sys, urllib.parse, urllib.request
CID=os.environ['YT_CLIENT_ID']; SEC=os.environ['YT_CLIENT_SECRET']; RED='http://localhost'
SCOPE='https://www.googleapis.com/auth/youtube.upload https://www.googleapis.com/auth/youtube'
if sys.argv[1]=='url':
    print('https://accounts.google.com/o/oauth2/v2/auth?'+urllib.parse.urlencode({'client_id':CID,'redirect_uri':RED,'response_type':'code','scope':SCOPE,'access_type':'offline','prompt':'consent'}))
else:
    data=urllib.parse.urlencode({'code':sys.argv[2],'client_id':CID,'client_secret':SEC,'redirect_uri':RED,'grant_type':'authorization_code'}).encode()
    r=json.load(urllib.request.urlopen('https://oauth2.googleapis.com/token',data)); print(r.get('refresh_token') or r)
