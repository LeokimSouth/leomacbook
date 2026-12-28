#!/usr/bin/env python3
# narrhook.py in.mp4 out.mp4 "narrator text" [--at 0.3] [--tempo 1.1] [--voice tc_...] [--lufs -14]
# Design v2 narrator hook (레오 PICKED A 12-28): one short 집사-view line voiced by Typecast Seohyeon in the first ~2-3 s,
# cat sound + music ducked under it (sidechain), whole mix -> --lufs. Key only in ~/.sec/typecast.json (never in the repo).
# Pipeline: catdaily2.py -> sfxmix.py --level -14 -> musicmix.py --lufs -14 -> narrhook.py -> loopend.py
import json, subprocess, sys, tempfile, urllib.request, os
a = sys.argv[1:]
src, out, text = a[0], a[1], a[2]
def opt(k, d): return type(d)(a[a.index(k) + 1]) if k in a else d
at, tempo, lufs = opt('--at', 0.3), opt('--tempo', 1.1), opt('--lufs', -14.0)
voice = opt('--voice', 'tc_69f2e455ea79fd197aa0476f')  # Seohyeon (female, announcer)
K = json.load(open(os.path.expanduser('~/.sec/typecast.json')))['api_key']
body = json.dumps({"voice_id": voice, "text": text, "model": "ssfm-v30", "language": "kor",
                   "prompt": {"emotion_preset": "normal", "emotion_intensity": 1.0}, "output": {"audio_format": "mp3"}}).encode()
mp3 = tempfile.mktemp(suffix='.mp3')
open(mp3, 'wb').write(urllib.request.urlopen(urllib.request.Request(
    "https://api.typecast.ai/v1/text-to-speech", body, {"X-API-KEY": K, "Content-Type": "application/json"})).read())
ms = int(at * 1000)
fc = (f"[1:a]atempo={tempo},aresample=44100,aformat=channel_layouts=stereo,adelay={ms}|{ms},apad,asplit[v][sc];"
      f"[0:a]aresample=44100,aformat=channel_layouts=stereo[b];"
      f"[b][sc]sidechaincompress=threshold=0.03:ratio=6:attack=10:release=250[bd];"
      f"[bd][v]amix=inputs=2:duration=first:normalize=0,loudnorm=I={lufs}:TP=-1.5[a]")
subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', src, '-i', mp3, '-filter_complex', fc,
                '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', out], check=True)
d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp3],
                         capture_output=True, text=True).stdout.strip()) / tempo
print(json.dumps({'out': out, 'voice': voice, 'at': at, 'voice_end': round(at + d, 2)}, ensure_ascii=False))
