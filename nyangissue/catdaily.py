#!/usr/bin/env python3
# Cat daily-life Short (레오 picked 12-17 "고양이 일상 쇼츠로 전환").
# usage: catdaily.py cfg.json out.mp4
# cfg: {"clips": [["~/cats_real/latte_bVL01-.mp4", start, end], ...],   # real footage, cut back to back
#       "hook": "라떼가 배를 보여준 이유",                                 # top line, whole video
#       "lines": [[t0, t1, "라떼", "오늘은 사랑이랑 친해져 볼까"], ...],   # inner-voice captions (t in output seconds)
#       "speakers": {"라떼": [120, 190, 255], "사랑": [255, 150, 90]},   # tag colour per cat
#       "layout": "band", "title": ["배 보여주면 친해질 줄", "알았던 소심남 라떼"]}  # optional (12-17, 레오's reference
#         channels): black band on top with a 2-line title (white + lime), footage fills y 600-1920, no hook pill.
# Also writes out.mp4.thumb.jpg (thumbnail, cfg thumb_t optional).
# Keeps the clips' own sound (real cat noises), no music. Writes out.events.json for sfxmix.py
# (a "them" bubble event per caption so sfxmix adds a soft pop). Text stays inside the Shorts safe area:
# hook y 300-470, captions y 1230-1500, x 90-880.
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
W, H = 1080, 1920
cfg = json.load(open(sys.argv[1])); OUT = sys.argv[2]
TMP = tempfile.mkdtemp()
FONT = next((p for p in [os.path.expanduser('~/.fonts/cute/Jua-Regular.ttf'), os.path.expanduser('~/.fonts/cute/Jua.ttf')] if os.path.exists(p)), None)
if not FONT:
    import glob; FONT = (glob.glob(os.path.expanduser('~/.fonts/cute/*.ttf')) or glob.glob(os.path.expanduser('~/.fonts/*.ttf')))[0]
def font(s): return ImageFont.truetype(FONT, s)
def run(a): subprocess.run(a, check=True)
def wrap(d, text, f, maxw):
    out, cur = [], ''
    for w in text.split(' '):
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw or not cur: cur = t
        else: out.append(cur); cur = w
    return out + [cur]
def outlined(d, xy, text, f, fill, anchor='mm', ow=7):
    x, y = xy
    for dx in range(-ow, ow + 1, 2):
        for dy in range(-ow, ow + 1, 2):
            if dx * dx + dy * dy <= ow * ow: d.text((x + dx, y + dy), text, font=f, fill=(20, 20, 28), anchor=anchor)
    d.text((x, y), text, font=f, fill=fill, anchor=anchor)

BAND = cfg.get('layout') == 'band'
VY = 600 if BAND else 0          # footage top
VH = H - VY
TFONT = next((p for p in [os.path.expanduser('~/.fonts/MaplestoryBold.otf'), os.path.expanduser('~/.fonts/BlackHanSans.ttf'), os.path.expanduser('~/.fonts/BlackHanSans-Regular.ttf')] if os.path.exists(p)), FONT)

# Maplestory Bold = 레오's pick 12-17 (free Nexon font, brand.nexon.com/resources/NEXON_Maplestory.zip).
# Band captions are smaller (레오 12-17: captions covered too much of the cats).
CS, CY, CLH, TS, OW = (60, 1480, 74, 46, 5) if BAND else (84, 1300, 104, 50, 8)

# 1) footage: each clip cropped to fill 1080x1920 (1080x1320 under the band), concatenated, own audio kept
parts = []
for i, cl in enumerate(cfg['clips']):
    p, a, b = cl[:3]; ay = float(cl[3]) if len(cl) > 3 else 0.5  # optional 4th: vertical crop anchor 0=top .. 1=bottom
    o = f'{TMP}/p{i}.mp4'; parts.append(o)
    run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-ss', str(a), '-to', str(b), '-i', os.path.expanduser(p),
         '-vf', f'scale={W}:{VH}:force_original_aspect_ratio=increase,crop={W}:{VH}:0:(ih-oh)*{ay},pad={W}:{H}:0:{VY}:black,fps=30,format=yuv420p',
         '-af', 'aresample=44100,aformat=channel_layouts=mono', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-c:a', 'aac', o])
open(f'{TMP}/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/l.txt', '-c', 'copy', f'{TMP}/base.mp4'])
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{TMP}/base.mp4'], capture_output=True, text=True).stdout)

# 2) overlays: hook (whole video) + one PNG per caption
hook = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(hook)
if BAND:
    tl = cfg.get('title') or [cfg['hook']]
    cols = [(255, 255, 255), (170, 255, 60)]
    for k, l in enumerate(tl[:2]):
        sz = 96
        tf = ImageFont.truetype(TFONT, sz)
        while d.textlength(l, font=tf) > 980 and sz > 60: sz -= 4; tf = ImageFont.truetype(TFONT, sz)
        outlined(d, (W / 2, 385 + k * 118), l, tf, cols[k % 2], ow=6)
f = font(78); ls = [] if BAND else wrap(d, cfg['hook'], f, 780)
y0 = 330
for k, l in enumerate(ls):
    bw = d.textlength(l, font=f) + 60
    d.rounded_rectangle([W / 2 - bw / 2, y0 + k * 104 - 50, W / 2 + bw / 2, y0 + k * 104 + 50], 26, fill=(255, 255, 255, 240))
    d.text((W / 2, y0 + k * 104), l, font=f, fill=(25, 25, 30), anchor='mm')
hook.save(f'{TMP}/hook.png')
spk = cfg.get('speakers', {})
caps = []
for i, ln in enumerate(cfg['lines']):
    t0, t1, who, text = ln[:4]
    im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    f = font(CS); ls = wrap(d, text, f, 820 if len(ln) < 6 else 600); y = CY - (len(ls) - 1) * CLH // 2 if BAND else CY
    cx = W / 2
    if len(ln) >= 6:  # optional [.., x, y]: put the caption next to the speaking cat (inside Shorts safe zone)
        hw = max(d.textlength(l, font=f) for l in ls) / 2 + OW + 10
        y = int(ln[5]); rmax = 880 if y + len(ls) * CLH > 1000 else W - 50
        cx = max(50 + hw, min(rmax - hw, float(ln[4])))
    if who:
        col = tuple(spk.get(who, [255, 200, 60]))
        tf = font(TS); tw = d.textlength(who, font=tf) + TS * 0.9; th = TS * 1.1
        d.rounded_rectangle([cx - tw / 2, y - CS * 0.6 - th - 6, cx + tw / 2, y - CS * 0.6 - 6], th / 2, fill=col + (255,))
        d.text((cx, y - CS * 0.6 - 6 - th / 2), who, font=tf, fill=(255, 255, 255), anchor='mm')
    for k, l in enumerate(ls): outlined(d, (cx, y + k * CLH), l, f, (255, 255, 255), ow=OW)
    p = f'{TMP}/c{i}.png'; im.save(p); caps.append((p, t0, min(t1, dur)))

# 3) compose
inp = ['-i', f'{TMP}/base.mp4', '-i', f'{TMP}/hook.png']; fc = ['[0:v][1:v]overlay=0:0[v0]']
for i, (p, t0, t1) in enumerate(caps):
    inp += ['-i', p]
    fc.append(f"[v{i}][{i + 2}:v]overlay=0:0:enable='between(t,{t0},{t1})'[v{i + 1}]")
fc.append(f'[v{len(caps)}]format=yuv420p[v]')
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', *inp, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '0:a',
     '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', OUT])
# 4) thumbnail (BACKLOG #16): same look as the video = footage frame + band title/hook, no captions.
#    cfg "thumb_t" = output second of the best frame (default: liveliest second per moments-style frame diff).
tt = cfg.get('thumb_t')
if tt is None:   # sharpest still frame (Laplacian variance, low motion); the daily run should still look and may override
    import numpy as np
    raw = subprocess.run(['ffmpeg', '-nostdin', '-loglevel', 'error', '-i', f'{TMP}/base.mp4', '-vf',
                          f'fps=4,crop={W}:{VH}:0:{VY},scale=135:165,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    fr = np.frombuffer(raw, np.uint8).reshape(-1, 165, 135).astype(np.float32)
    lap = np.abs(4 * fr[:, 1:-1, 1:-1] - fr[:, :-2, 1:-1] - fr[:, 2:, 1:-1] - fr[:, 1:-1, :-2] - fr[:, 1:-1, 2:]).mean(axis=(1, 2))
    mv = np.r_[0, np.abs(np.diff(fr, axis=0)).mean(axis=(1, 2))]
    score = lap / (1 + mv)
    score[:2] = 0; score[-2:] = 0
    tt = float(np.argmax(score)) / 4
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-ss', str(min(tt, dur - 0.1)), '-i', f'{TMP}/base.mp4', '-i', f'{TMP}/hook.png',
     '-filter_complex', '[0:v][1:v]overlay=0:0', '-frames:v', '1', '-q:v', '3', OUT + '.thumb.jpg'])
json.dump({'segs': [dict(t0=0, t1=dur)], 'chat': [dict(t=c[1], side='them', run=0) for c in caps]}, open(OUT + '.events.json', 'w'))
print(json.dumps({'out': OUT, 'dur': round(dur, 2), 'captions': len(caps), 'thumb': OUT + '.thumb.jpg', 'thumb_t': tt}))
