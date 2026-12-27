# catdaily2.py cfg.json out.mp4  -- cat daily Shorts, design v2 (12-27 redesign, from the study of top cat Shorts).
# Two looks, picked by cfg "style":
#   "viral"  = Korean viral cat-Shorts grammar: black frame, big 2-line title (white + yellow), footage in the
#              middle, a persistent red tag line under it, white narrator captions + coloured cat lines + SFX words.
#   "card"   = brand look: cream paw-pattern background, footage in a rounded white card, title in Maplestory
#              brown, captions in dark rounded boxes with the cat's colour, tag pill under the card.
# cfg: {"style","title":[l1,l2],"tag","clips":[[path,a,b,anchor]],
#       "narr":[[t0,t1,text]],            # 집사-view narration, centred at the bottom of the footage
#       "lines":[[t0,t1,who,text,x,y]],   # cat inner voice next to the cat (x,y in output px)
#       "sfx":[[t0,t1,text,x,y]],         # onomatopoeia stickers
#       "speakers":{name:[r,g,b]}, "thumb_t"}
# Shorts UI zones respected: nothing important above y 260, right of x 890 below y 1000, or below y 1620.
import json, os, subprocess, sys, tempfile, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter

cfg = json.load(open(sys.argv[1])); OUT = sys.argv[2]; TMP = tempfile.mkdtemp()
W, H = 1080, 1920
F = os.path.expanduser
TF = F('~/.fonts/MaplestoryBold.otf')
CF = F('~/.fonts/cute/Jua-Regular.ttf')
STYLE = cfg.get('style', 'viral')
def font(p, s): return ImageFont.truetype(p, s)
def run(a): subprocess.run(a, check=True)
def wrap(d, text, f, maxw):
    out, cur = [], ''
    for w in text.split(' '):
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw or not cur: cur = t
        else: out.append(cur); cur = w
    return out + [cur]
def outlined(d, xy, text, f, fill, ow=6, oc=(15, 15, 20), anchor='mm'):
    x, y = xy
    for dx in range(-ow, ow + 1):
        for dy in range(-ow, ow + 1):
            if dx * dx + dy * dy <= ow * ow: d.text((x + dx, y + dy), text, font=f, fill=oc, anchor=anchor)
    d.text((x, y), text, font=f, fill=fill, anchor=anchor)

if STYLE == 'viral':
    VX, VY, VW, VH, R = 0, 560, 1080, 960, 0
else:
    VX, VY, VW, VH, R = 54, 560, 972, 940, 48

# 1) footage cropped into the video box
parts = []
for i, cl in enumerate(cfg['clips']):
    p, a, b = cl[:3]; ay = float(cl[3]) if len(cl) > 3 else 0.5
    o = f'{TMP}/p{i}.mp4'; parts.append(o)
    run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-ss', str(a), '-to', str(b), '-i', F(p),
         '-vf', f'scale={VW}:{VH}:force_original_aspect_ratio=increase,crop={VW}:{VH}:(iw-ow)/2:(ih-oh)*{ay},fps=30,format=yuv420p',
         '-af', 'aresample=44100,aformat=channel_layouts=mono', '-c:v', 'libx264', '-crf', '18', '-preset', 'fast', '-c:a', 'aac', o])
open(f'{TMP}/l.txt', 'w').write(''.join(f"file '{p}'\n" for p in parts))
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/l.txt', '-c', 'copy', f'{TMP}/base.mp4'])
dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f'{TMP}/base.mp4'], capture_output=True, text=True).stdout)

# 2) background (under the footage) and frame (over it: rounded mask, title, tag)
bg = Image.new('RGB', (W, H), (0, 0, 0)); fr = Image.new('RGBA', (W, H), (0, 0, 0, 0))
d = ImageDraw.Draw(fr)
tl = cfg.get('title', ['', ''])
if STYLE == 'viral':
    cols = [(255, 255, 255), (255, 214, 0)]
    for k, l in enumerate(tl[:2]):
        sz = 100; f = font(TF, sz)
        while d.textlength(l, font=f) > 990 and sz > 64: sz -= 4; f = font(TF, sz)
        outlined(d, (W / 2, 380 + k * 120), l, f, cols[k], ow=5)
    if cfg.get('tag'):
        f = font(CF, 50); tw = d.textlength(cfg['tag'], font=f) + 50
        y = VY + VH + 50
        d.rectangle([W / 2 - tw / 2, y - 36, W / 2 + tw / 2, y + 36], fill=(228, 30, 45))
        d.text((W / 2, y), cfg['tag'], font=f, fill=(255, 255, 255), anchor='mm')
else:
    bg = Image.new('RGB', (W, H), (255, 245, 230)); bd = ImageDraw.Draw(bg)
    for yy in range(0, H, 150):           # soft paw pattern
        for xx in range((yy // 150) % 2 * 75, W, 150):
            c = (247, 228, 205)
            bd.ellipse([xx - 16, yy - 6, xx + 16, yy + 22], fill=c)
            for dx, dy in [(-20, -18), (-7, -28), (7, -28), (20, -18)]:
                bd.ellipse([xx + dx - 6, yy + dy - 7, xx + dx + 6, yy + dy + 7], fill=c)
    sh = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(sh)
    sd.rounded_rectangle([VX - 14, VY - 14 + 14, VX + VW + 14, VY + VH + 14 + 14], R + 14, fill=(120, 80, 40, 90))
    sh = sh.filter(ImageFilter.GaussianBlur(18)); bg.paste(sh, (0, 0), sh)
    bd.rounded_rectangle([VX - 14, VY - 14, VX + VW + 14, VY + VH + 14], R + 14, fill=(255, 255, 255))
    # rounded corners over the footage: paint white outside the rounded rect inside the video box
    m = Image.new('L', (VW, VH), 255); ImageDraw.Draw(m).rounded_rectangle([0, 0, VW - 1, VH - 1], R, fill=0)
    fr.paste((255, 255, 255, 255), (VX, VY), m)
    cols = [(92, 58, 34), cfg.get('accent', (235, 110, 70))]
    for k, l in enumerate(tl[:2]):
        sz = 96; f = font(TF, sz)
        while d.textlength(l, font=f) > 980 and sz > 60: sz -= 4; f = font(TF, sz)
        outlined(d, (W / 2, 385 + k * 116), l, f, tuple(cols[k]), ow=4, oc=(255, 255, 255))
    if cfg.get('tag'):
        f = font(CF, 46); tw = d.textlength(cfg['tag'], font=f) + 60
        y = VY + VH + 64
        d.rounded_rectangle([W / 2 - tw / 2, y - 36, W / 2 + tw / 2, y + 36], 36, fill=(92, 58, 34))
        d.text((W / 2, y), cfg['tag'], font=f, fill=(255, 245, 230), anchor='mm')
bg.save(f'{TMP}/bg.png'); fr.save(f'{TMP}/fr.png')

# 3) timed overlays
spk = cfg.get('speakers', {})
caps = []
def layer(): im = Image.new('RGBA', (W, H), (0, 0, 0, 0)); return im, ImageDraw.Draw(im)
for t0, t1, text in cfg.get('narr', []):
    im, d = layer(); f = font(CF, 62); ls = wrap(d, text, f, 860)
    y0 = VY + VH - 70 - (len(ls) - 1) * 76
    for k, l in enumerate(ls):
        if STYLE == 'viral': outlined(d, (W / 2, y0 + k * 76), l, f, (255, 255, 255), ow=6)
        else:
            tw = d.textlength(l, font=f) + 44
            d.rounded_rectangle([W / 2 - tw / 2, y0 + k * 76 - 38, W / 2 + tw / 2, y0 + k * 76 + 38], 18, fill=(20, 20, 24, 215))
            d.text((W / 2, y0 + k * 76), l, font=f, fill=(255, 255, 255), anchor='mm')
    caps.append((im, t0, t1))
for ln in cfg.get('lines', []):
    t0, t1, who, text, x, y = ln[:6]
    im, d = layer(); col = tuple(spk.get(who, [255, 200, 60])); f = font(CF, 56); ls = wrap(d, text, f, 560)
    hw = max(d.textlength(l, font=f) for l in ls) / 2 + 24
    rmax = 880 if y + len(ls) * 66 > 1000 else W - 50
    cx = max(50 + hw, min(rmax - hw, float(x)))
    tf = font(CF, 40); tw = d.textlength(who, font=tf) + 34
    d.rounded_rectangle([cx - tw / 2, y - 92, cx + tw / 2, y - 46], 23, fill=col + (255,))
    d.text((cx, y - 69), who, font=tf, fill=(255, 255, 255), anchor='mm')
    for k, l in enumerate(ls):
        if STYLE == 'viral': outlined(d, (cx, y + k * 66), l, f, col, ow=6)
        else:
            lw = d.textlength(l, font=f) + 36
            d.rounded_rectangle([cx - lw / 2, y + k * 66 - 33, cx + lw / 2, y + k * 66 + 33], 14, fill=(20, 20, 24, 225))
            d.text((cx, y + k * 66), l, font=f, fill=col, anchor='mm')
    caps.append((im, t0, t1))
for t0, t1, text, x, y in cfg.get('sfx', []):
    im, d = layer(); f = font(TF, 64)
    tmp = Image.new('RGBA', (600, 200), (0, 0, 0, 0)); td = ImageDraw.Draw(tmp)
    outlined(td, (300, 100), text, f, (120, 255, 90) if STYLE == 'viral' else (255, 120, 170), ow=6, oc=(15, 15, 20) if STYLE == 'viral' else (255, 255, 255))
    tmp = tmp.rotate(8, resample=Image.BICUBIC)
    im.paste(tmp, (int(x - 300), int(y - 100)), tmp)
    caps.append((im, t0, t1))
paths = []
for i, (im, t0, t1) in enumerate(caps):
    p = f'{TMP}/c{i}.png'; im.save(p); paths.append((p, t0, min(t1, dur)))

# 4) compose: bg + footage at (VX,VY) + frame + timed overlays
inp = ['-loop', '1', '-i', f'{TMP}/bg.png', '-i', f'{TMP}/base.mp4', '-i', f'{TMP}/fr.png']
fc = [f'[0:v][1:v]overlay={VX}:{VY}:shortest=1[a]', '[a][2:v]overlay=0:0[v0]']
for i, (p, t0, t1) in enumerate(paths):
    inp += ['-i', p]
    fc.append(f"[v{i}][{i + 3}:v]overlay=0:0:enable='between(t,{t0},{t1})'[v{i + 1}]")
fc.append(f'[v{len(paths)}]format=yuv420p[v]')
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', *inp, '-filter_complex', ';'.join(fc), '-map', '[v]', '-map', '1:a',
     '-t', str(dur), '-c:v', 'libx264', '-crf', '20', '-preset', 'medium', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', OUT])
tt = float(cfg.get('thumb_t', 1.0))
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-loop', '1', '-i', f'{TMP}/bg.png', '-ss', str(min(tt, dur - 0.1)), '-i', f'{TMP}/base.mp4',
     '-i', f'{TMP}/fr.png', '-filter_complex', f'[0:v][1:v]overlay={VX}:{VY}[a];[a][2:v]overlay=0:0', '-frames:v', '1', '-q:v', '3', OUT + '.thumb.jpg'])
json.dump({'segs': [dict(t0=0, t1=dur)], 'chat': [dict(t=c[1], side='them', run=0) for c in paths]}, open(OUT + '.events.json', 'w'))
print(json.dumps({'out': OUT, 'dur': round(dur, 2), 'overlays': len(paths), 'style': STYLE}))
