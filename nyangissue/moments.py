#!/usr/bin/env python3
# usage: moments.py clip.mp4 [min_len=6] [max_len=15] [top=3]
# Scores motion per second (mean abs frame difference on a 64x112 grey proxy at 4 fps, plus loudness of the
# clip's own sound) and prints the liveliest non-overlapping windows, so the daily cat run can jump to the funny
# part of a new clip. Output: JSON list [{"start": s, "end": e, "score": x}], best first. No credits.
import json, subprocess, sys
import numpy as np
p = sys.argv[1]
mn = float(sys.argv[2]) if len(sys.argv) > 2 else 6
mx = float(sys.argv[3]) if len(sys.argv) > 3 else 15
top = int(sys.argv[4]) if len(sys.argv) > 4 else 3
w, h, fps = 64, 112, 4
raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', p, '-vf', f'fps={fps},scale={w}:{h},format=gray',
                      '-f', 'rawvideo', '-'], capture_output=True, check=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(np.int16)
if len(fr) < 2: print('[]'); sys.exit()
diff = np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))           # one value per 1/fps s
n = len(fr) // fps
mot = np.array([diff[i * fps:(i + 1) * fps].mean() if i * fps < len(diff) else 0 for i in range(n)])
# loudness per second (meows, thumps); missing audio -> zeros
a = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', p, '-vn', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'],
                   capture_output=True).stdout
snd = np.zeros(n)
if a:
    s = np.abs(np.frombuffer(a, np.int16).astype(np.float32))
    for i in range(n): snd[i] = s[i * 8000:(i + 1) * 8000].mean() if i * 8000 < len(s) else 0
def norm(x): return (x - x.min()) / (np.ptp(x) + 1e-6)
score = 0.75 * norm(mot) + 0.25 * norm(snd)
res, used = [], np.zeros(n, bool)
cands = []
for L in range(int(mn), int(min(mx, n)) + 1):
    for st in range(0, n - L + 1):
        # mean score, slight bonus for length so short spikes don't win over a lively longer bit
        cands.append((score[st:st + L].mean() * (1 + 0.02 * L), st, st + L))
cands.sort(reverse=True)
for sc, st, en in cands:
    if used[st:en].any(): continue
    used[st:en] = True; res.append(dict(start=st, end=en, score=round(float(sc), 3)))
    if len(res) >= top: break
print(json.dumps(res))
