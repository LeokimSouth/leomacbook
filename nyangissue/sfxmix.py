#!/usr/bin/env python3
# usage: sfxmix.py in.mp4 out.mp4 [cfg.json] [--level -9]
# Adds short sound effects from ~/sfx (레오's own 효과음 모음_2, copied once; never in the public repo) at the
# events compose3 writes to in.mp4.events.json:
#   chat bubble "them" -> pop3, "me" -> pop1, typing -> none
#   cut to a new segment (not the first) -> swoosh1, unless a bubble pops within 0.35 s
#   a segment whose text starts with "근데 반전"/"반전" -> scratch instead of swoosh
#   cfg "sfx_extra": [[time_s, "name"], ...] adds more by hand (name = file stem in ~/sfx)
# Each effect is cut to <= 0.6 s with a fade-out and set --level dB (default -9) below the narration peak,
# so the voice stays on top. Events closer than 0.25 s to the previous one are dropped. Video is copied.
import json, os, subprocess, sys, re
args = [a for a in sys.argv[1:]]
level = -9.0
if '--level' in args:
    i = args.index('--level'); level = float(args[i + 1]); del args[i:i + 2]
src, out = args[0], args[1]
cfg = json.load(open(args[2])) if len(args) > 2 else {}
SFX = os.path.expanduser('~/sfx')
ev = json.load(open(src + '.events.json'))
def probe(p, what):
    return subprocess.run(['ffprobe', '-v', 'error', '-show_entries', what, '-of', 'csv=p=0', p],
                          capture_output=True, text=True).stdout.strip()
dur = float(probe(src, 'format=duration'))
def peak(p, extra=()):
    r = subprocess.run(['ffmpeg', '-nostdin', '-i', p, *extra, '-af', 'volumedetect', '-f', 'null', '-'],
                       capture_output=True, text=True).stderr
    return float(re.search(r'max_volume: (-?[\d.]+) dB', r).group(1))
vpk = peak(src, ['-vn'])
hits = []
for m in ev['chat']:
    if m['side'] in ('them', 'me'): hits.append((m['t'], 'pop3' if m['side'] == 'them' else 'pop1'))
texts = [s.get('text', '') for s in cfg.get('segs', [])]
for i, s in enumerate(ev['segs']):
    if i == 0: continue
    t = s['t0']
    if any(abs(t - h[0]) < 0.35 for h in hits): continue
    txt = texts[i].strip() if i < len(texts) else ''
    hits.append((t, 'scratch' if txt.startswith(('근데 반전', '반전')) else 'swoosh1'))
for t, n in cfg.get('sfx_extra', []): hits.append((float(t), n))
hits.sort(); keep = []
for t, n in hits:
    if t > dur - 0.5 or (keep and t - keep[-1][0] < 0.25): continue
    if not os.path.exists(f'{SFX}/{n}.wav') and not any(os.path.exists(f'{SFX}/{n}{e}') for e in ('.mp3', '.wav')):
        print('missing sfx', n, file=sys.stderr); continue
    keep.append((t, n))
def path(n): return next(f'{SFX}/{n}{e}' for e in ('.wav', '.mp3') if os.path.exists(f'{SFX}/{n}{e}'))
names = sorted({n for _, n in keep}); gain = {n: vpk + level - peak(path(n)) for n in names}
inp = ['-i', src]; fc = []; lab = []
for j, n in enumerate(names): inp += ['-i', path(n)]
for k, (t, n) in enumerate(keep):
    j = names.index(n) + 1; ms = int(t * 1000)
    fc.append(f'[{j}:a]atrim=0:0.6,afade=t=out:st=0.4:d=0.2,aformat=sample_rates=44100:channel_layouts=mono,'
              f'volume={gain[n]:.2f}dB,adelay={ms}:all=1[s{k}]'); lab.append(f'[s{k}]')
# split each source input as often as it is used
uses = {}
for k, (t, n) in enumerate(keep): uses.setdefault(names.index(n) + 1, []).append(k)
pre = []
for j, ks in uses.items():
    pre.append(f'[{j}:a]asplit={len(ks)}' + ''.join(f'[i{j}_{q}]' for q in range(len(ks))))
    for q, k in enumerate(ks): fc[k] = fc[k].replace(f'[{j}:a]', f'[i{j}_{q}]', 1)
fc = pre + fc + [f'[0:a]aformat=sample_rates=44100:channel_layouts=mono[v0]',
                 '[v0]' + ''.join(lab) + f'amix=inputs={len(lab) + 1}:normalize=0:duration=first,alimiter=limit=0.95[a]']
subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', *inp, '-filter_complex', ';'.join(fc),
                '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', out],
               check=True)
json.dump(keep, open(out + '.sfx.json', 'w'))
print(len(keep), 'sfx:', ', '.join(f'{t:.2f} {n}' for t, n in keep))
