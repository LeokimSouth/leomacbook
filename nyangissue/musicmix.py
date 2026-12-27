#!/usr/bin/env python3
# musicmix.py in.mp4 out.mp4 track.mp3 [--db -17] [--start 0] [--lufs -14]
# Lays a licensed background track (Envato, project "로또라떼사랑"; files only in sandbox ~/music, never in this public repo)
# under the video's own audio (cat sounds + sfx): music at --db (default -12 dB, about 5 dB under the cat audio), 0.3 s fade-in, 0.8 s fade-out,
# ducked while the original audio is loud (sidechain), whole mix normalised to -16 LUFS, video stream copied.
# Pipeline: catdaily.py -> sfxmix.py -> musicmix.py -> loopend.py (레오 12-21: cute music, Envato tracks, "다 좋네 적당하게").
import subprocess, sys, json

a = sys.argv[1:]
src, out, track = a[0], a[1], a[2]
db = float(a[a.index('--db') + 1]) if '--db' in a else -12.0
st = float(a[a.index('--start') + 1]) if '--start' in a else 0.0
lufs = float(a[a.index('--lufs') + 1]) if '--lufs' in a else -16.0  # design v2 (12-27): pass --lufs -14
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src],
                           capture_output=True, text=True).stdout.strip())
fo = max(0.0, dur - 0.8)
fc = (f"[1:a]atrim=start={st},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo,"
      f"volume={db}dB,afade=t=in:d=0.3,afade=t=out:st={fo:.2f}:d=0.8[m];"
      f"[0:a]aresample=44100,aformat=channel_layouts=stereo,asplit[o][sc];"
      f"[m][sc]sidechaincompress=threshold=0.05:ratio=4:attack=20:release=300[md];"
      f"[o][md]amix=inputs=2:duration=first:normalize=0,loudnorm=I={lufs}:TP=-1.5,aresample=44100[a]")
subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', src, '-i', track, '-filter_complex', fc,
                '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-t', f'{dur:.3f}', out], check=True)
print(json.dumps({'out': out, 'track': track.split('/')[-1], 'db': db, 'start': st, 'dur': round(dur, 2)}))
