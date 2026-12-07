# 썰냥이 renderer v3 (no lip-sync, 0 credits): full-screen b-roll with fast cuts, kinetic
# captions with accent keywords, cat reaction stickers that change per beat, story cards,
# and a per-episode visual theme so episodes don't look stamped out.
# usage: python3 compose3.py cfg.json out.mp4
# cfg: {"title","brand","tag","hook","hook_dur"?,"seed"?,"cats_dir"?,
#       "segs":[{"voice","who":"lotto|latte","mood":"shock|judge|gossip|angry|laugh|nervous",
#                "text","keys":[..],"broll":["file.mp4:offset",..],
#                "card"?:{"type":"chat","name","msgs":[["them"|"me",txt]]} | {"type":"comment","text","likes"} |
#                         {"type":"big","text"}, "card_at"?: 0..1 fraction of the segment,
#                "end"?:true}]}
# Cat stickers: <cats_dir>/<who>_<mood>.png (transparent). Safe zones: text stays x<940, y<1560.
import sys, os, json, math, subprocess, hashlib, random, tempfile
from PIL import Image, ImageDraw, ImageFont, ImageFilter
W, H, FPS = 1080, 1920, 30
cfg = json.load(open(sys.argv[1])); OUT = sys.argv[2]
HOME = os.path.expanduser('~')
FB = os.path.join(HOME, '.fonts/BlackHanSans.ttf'); FN = os.path.join(HOME, '.fonts/NotoSansKR.ttf')
CATS = os.path.expanduser(cfg.get('cats_dir', '~/cats'))
TMP = tempfile.mkdtemp(prefix='c3_')
seed = cfg.get('seed') or int(hashlib.md5(cfg['title'].encode()).hexdigest()[:8], 16)
R = random.Random(seed)

# ---------- per-episode theme ----------
ACCENTS = [(255, 214, 0), (255, 70, 130), (0, 214, 255), (160, 255, 70), (255, 140, 20)]
TH = dict(acc=R.choice(ACCENTS), cap_y=R.choice([960, 1000, 1040]), cat_x=R.choice([200, 230, 260]),
          cat_w=R.choice([380, 410, 440]), flash=R.choice([(255, 255, 255), None]),
          grade=R.choice(['eq=contrast=1.08:saturation=1.15', 'eq=contrast=1.12:saturation=0.95:gamma=0.97',
                          'eq=contrast=1.05:saturation=1.25:brightness=0.02', 'curves=preset=lighter,eq=saturation=1.1']),
          capfont=R.choice(['bh', 'noto']), pan=R.choice([1, -1]))
ACC = TH['acc']

def font(sz, kind=None):
    kind = kind or TH['capfont']
    if kind == 'noto':
        f = ImageFont.truetype(FN, sz)
        try: f.set_variation_by_name('Black')
        except Exception: pass
        return f
    return ImageFont.truetype(FB, sz)

def run(cmd): subprocess.run(cmd, check=True)
def dur(p): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]))

# ---------- audio timeline ----------
GAP = 0.06; segs = cfg['segs']; t = 0; parts = []
for i, s in enumerate(segs):
    d = dur(s['voice']); s['t0'] = t; s['t1'] = t + d; t += d + GAP
    parts.append(s['voice'])
T = segs[-1]['t1'] + 0.35; N = int(math.ceil(T * FPS))
with open(f'{TMP}/a.txt', 'w') as f:
    for i, p in enumerate(parts):
        run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', p, '-af', f'apad=pad_dur={GAP}', '-ar', '44100', '-ac', '1', f'{TMP}/v{i}.wav'])
        f.write(f"file '{TMP}/v{i}.wav'\n")
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/a.txt', '-af', 'apad=pad_dur=0.4', f'{TMP}/nar.wav'])

# ---------- background: full-screen b-roll, cut every ~1.6–2.5 s ----------
pieces = []; k = 0
for i, s in enumerate(segs):
    d = s['t1'] - s['t0'] + (GAP if i < len(segs) - 1 else 0.4)
    if s.get('end'):
        bgimg = Image.new('RGB', (W, H), (20, 20, 28))
        src = s.get('end_bg')
        if src:
            if src.endswith('.mp4'):
                run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-ss', '1', '-i', src, '-frames:v', '1', f'{TMP}/eb.jpg']); src = f'{TMP}/eb.jpg'
            im = Image.open(src).convert('RGB'); sc = max(W / im.width, H / im.height)
            im = im.resize((int(im.width * sc) + 1, int(im.height * sc) + 1)).crop((0, 0, W, H))
            bgimg = Image.blend(im.filter(ImageFilter.GaussianBlur(28)), Image.new('RGB', (W, H), (0, 0, 0)), 0.45)
        bgimg.save(f'{TMP}/end.png')
        run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-loop', '1', '-i', f'{TMP}/end.png', '-t', f'{d:.3f}', '-r', str(FPS),
             '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', f'{TMP}/p{k:03d}.mp4'])
        pieces.append(f'{TMP}/p{k:03d}.mp4'); k += 1; continue
    br = s['broll']; n = max(1, min(len(br), int(d // 1.4) or 1)); sub = d / n
    for j in range(n):
        fn, off = (br[j].split(':') + ['0'])[:2]
        dirn = TH['pan'] * (1 if (k % 2 == 0) else -1)
        # slow push-in + horizontal drift on a 115% cover crop
        vf = (f"scale={int(W*1.15)}:{int(H*1.15)}:force_original_aspect_ratio=increase,"
              f"crop={W}:{H}:x='(in_w-{W})/2+{dirn}*(in_w-{W})/2*(t/{sub:.3f}-0.5)':y='(in_h-{H})/2',"
              f"{TH['grade']},fps={FPS},format=yuv420p")
        run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-stream_loop', '-1', '-ss', off, '-i', fn, '-t', f'{sub:.3f}', '-an',
             '-vf', vf, '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', f'{TMP}/p{k:03d}.mp4'])
        pieces.append(f'{TMP}/p{k:03d}.mp4'); k += 1
with open(f'{TMP}/b.txt', 'w') as f:
    for p in pieces: f.write(f"file '{p}'\n")
run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', f'{TMP}/b.txt', '-c', 'copy', f'{TMP}/bg.mp4'])
cuts = []; acc_t = 0
for p in pieces[:-1]: acc_t += dur(p); cuts.append(acc_t)

# ---------- assets ----------
def text_img(txt, size, fill, stroke=10, keys=(), maxw=880, kind=None):
    words = txt.split(' ')
    while True:
        f = font(size, kind); d = ImageDraw.Draw(Image.new('RGBA', (1, 1)))
        sp = d.textlength(' ', font=f); ws = [d.textlength(w, font=f) for w in words]
        tw = sum(ws) + sp * (len(words) - 1)
        if tw + stroke * 2 <= maxw or size <= 50: break
        size -= 6
    hh = int(size * 1.35); im = Image.new('RGBA', (int(tw + stroke * 2 + 20), hh + stroke * 2), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    keyw = set(w for kk in keys for w in kk.split(' '))
    x = stroke + 10
    for w, wl in zip(words, ws):
        hot = w.strip('.,!?"\'…') in {kw.strip('.,!?"\'…') for kw in keyw if kw}
        d.text((x + 6, stroke + 8), w, font=f, fill=(0, 0, 0, 200), stroke_width=stroke, stroke_fill=(0, 0, 0, 200))
        d.text((x, stroke), w, font=f, fill=ACC + (255,) if hot else fill, stroke_width=stroke, stroke_fill=(0, 0, 0, 255))
        x += wl + sp
    return im

def chunks(txt, maxc=10):
    out, cur = [], ''
    for w in txt.split(' '):
        if cur and len(cur) + 1 + len(w) > maxc: out.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
        if cur.endswith(('.', '!', '?', ',')) and len(cur) >= 5: out.append(cur); cur = ''
    if cur: out.append(cur)
    return out

def sticker(who, mood, width):
    p = f'{CATS}/{who}_{mood}.png'
    if not os.path.exists(p): p = f'{CATS}/{who}_shock.png'
    c = Image.open(p).convert('RGBA'); c = c.crop(c.getbbox())
    s = width / c.width; c = c.resize((int(c.width * s), int(c.height * s)), Image.LANCZOS)
    pad = 16; base = Image.new('RGBA', (c.width + pad * 2, c.height + pad * 2), (0, 0, 0, 0))
    a = Image.new('L', base.size, 0); a.paste(c.split()[3], (pad, pad)); a = a.filter(ImageFilter.MaxFilter(17))
    sh = Image.new('RGBA', base.size, (0, 0, 0, 0)); sh.putalpha(a.point(lambda v: v * 0.35)); sh = sh.filter(ImageFilter.GaussianBlur(8))
    base.alpha_composite(sh, (6, 10))
    wl = Image.new('RGBA', base.size, (255, 255, 255, 255)); wl.putalpha(a); base.alpha_composite(wl)
    base.alpha_composite(c, (pad, pad))
    return base

def rounded(w, h, r, fill, outline=None, wd=0):
    im = Image.new('RGBA', (w, h), (0, 0, 0, 0)); ImageDraw.Draw(im).rounded_rectangle([0, 0, w - 1, h - 1], r, fill=fill, outline=outline, width=wd); return im

def card_img(c):
    if c['type'] == 'chat':
        f = font(46, 'noto'); fh = font(40, 'noto'); rows = []
        d = ImageDraw.Draw(Image.new('RGB', (1, 1)))
        for who, m in c['msgs']:
            lines, cur = [], ''
            for ch in m:
                if d.textlength(cur + ch, font=f) > 560: lines.append(cur); cur = ch
                else: cur += ch
            lines.append(cur); rows.append((who, lines))
        h = 110 + sum(len(l) * 62 + 44 for _, l in rows) + 20
        im = rounded(860, h, 36, (186, 206, 224, 245)); dd = ImageDraw.Draw(im)
        dd.rounded_rectangle([0, 0, 859, 90], 36, fill=(160, 184, 206, 255)); dd.rectangle([0, 50, 859, 90], fill=(160, 184, 206, 255))
        dd.text((430, 45), c.get('name', ''), font=fh, fill=(30, 30, 30), anchor='mm')
        y = 110
        for who, lines in rows:
            tw = max(d.textlength(l, font=f) for l in lines); bh = len(lines) * 62 + 24
            if who == 'me': x0 = 860 - 40 - tw - 40; col = (255, 235, 51)
            else: x0 = 40; col = (255, 255, 255)
            dd.rounded_rectangle([x0, y, x0 + tw + 40, y + bh], 26, fill=col)
            for li, l in enumerate(lines): dd.text((x0 + 20, y + 12 + li * 62), l, font=f, fill=(20, 20, 20))
            y += bh + 20
        return im
    if c['type'] == 'comment':
        f = font(52, 'noto'); d = ImageDraw.Draw(Image.new('RGB', (1, 1))); lines, cur = [], ''
        for ch in c['text']:
            if d.textlength(cur + ch, font=f) > 720: lines.append(cur); cur = ch
            else: cur += ch
        lines.append(cur); h = 150 + len(lines) * 70 + 70
        im = rounded(860, h, 30, (255, 255, 255, 250)); dd = ImageDraw.Draw(im)
        dd.rounded_rectangle([40, 36, 250, 96], 20, fill=ACC); dd.text((145, 66), c.get('label', 'BEST 댓글'), font=font(38, 'noto'), fill=(0, 0, 0), anchor='mm')
        for li, l in enumerate(lines): dd.text((50, 130 + li * 70), l, font=f, fill=(20, 20, 20))
        dd.text((50, h - 60), '♥ ' + c.get('likes', ''), font=font(40, 'noto'), fill=(230, 40, 70))
        return im
    # big stamp
    im = text_img(c['text'], 150, (255, 255, 255, 255), stroke=14, keys=[c['text']], maxw=1000, kind='bh')
    return im.rotate(6, expand=True, resample=Image.BICUBIC)

# precompute per segment
for s in segs:
    s['chunks'] = []
    cs = chunks(s['text']); tot = sum(len(c) for c in cs); tt = s['t0']
    for c in cs:
        d = (s['t1'] - s['t0']) * len(c) / tot
        s['chunks'].append((tt, tt + d, text_img(c, 100 if not s.get('end') else 92, (255, 255, 255, 255), keys=s.get('keys', []))))
        tt += d
    w = 800 if s.get('end') else TH['cat_w']
    s['stk'] = sticker(s['who'], s.get('mood', 'shock'), w)
    s['card_im'] = card_img(s['card']) if s.get('card') else None

shade = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(shade)
for y in range(0, 300): sd.line([(0, y), (W, y)], fill=(0, 0, 0, int(150 * (1 - y / 300))))
for y in range(760, H): sd.line([(0, y), (W, y)], fill=(0, 0, 0, int(190 * min(1, (y - 760) / 700))))
pill = rounded(250, 70, 35, ACC + (255,)); ImageDraw.Draw(pill).text((125, 35), cfg.get('brand', '썰냥이'), font=font(44, 'bh'), fill=(0, 0, 0), anchor='mm')
tag = text_img(cfg.get('tag', ''), 44, (255, 255, 255, 255), stroke=5, kind='noto') if cfg.get('tag') else None
hook_lines = [text_img(l, 150, (255, 255, 255, 255), stroke=14, keys=[l] if i == len(cfg['hook'].split('\n')) - 1 else [], maxw=980, kind='bh')
              for i, l in enumerate(cfg.get('hook', '').split('\n')) if l]
HOOK_D = cfg.get('hook_dur', min(2.4, segs[0]['t1']))
endtitle = text_img('오늘의 냥줄평', 120, ACC + (255,), stroke=12, kind='bh')

def paste_scaled(fr, im, cx, cy, sc, rot=0):
    if sc <= 0.01: return
    if abs(sc - 1) > 0.01: im = im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc))), Image.BILINEAR)
    if rot: im = im.rotate(rot, expand=True, resample=Image.BILINEAR)
    fr.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))

def frame(t):
    fr = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    s = next((x for x in segs if x['t0'] <= t < x['t1'] + GAP), segs[-1])
    end = s.get('end')
    if not end: fr.alpha_composite(shade)
    # progress bar + brand
    ImageDraw.Draw(fr).rectangle([0, 0, int(W * min(1, t / T)), 9], fill=ACC + (255,))
    fr.alpha_composite(pill, (40, 50))
    if tag: fr.alpha_composite(tag, (305, 52))
    # hook
    if t < HOOK_D:
        x = t / 0.18; sc = 1.35 - 0.35 * min(1, x) + (0.05 * math.sin(min(1, x) * math.pi))
        y = 640 - (len(hook_lines) - 1) * 95
        for i, li in enumerate(hook_lines):
            jx = (R.random() - 0.5) * 8 if t < 0.35 else 0
            band = rounded(li.width + 40, li.height - 10, 18, (0, 0, 0, 150))
            paste_scaled(fr, band, W / 2 + jx, y + i * 190, sc)
            paste_scaled(fr, li, W / 2 + jx, y + i * 190, sc)
    # card
    ca = s['t0'] + 0.1 + (s['t1'] - s['t0']) * s.get('card_at', 0)
    if s.get('card_im') is not None and t >= ca:
        x = (t - ca) / 0.2; sc = min(1, 0.7 + 0.3 * x) + (0.06 * math.sin(math.pi * min(1, x)) if x < 1 else 0)
        paste_scaled(fr, s['card_im'], W / 2 - 30, 560, sc)
    # end layout
    if end:
        paste_scaled(fr, endtitle, W / 2, 300, 1 + 0.04 * math.sin(t * 6))
        x = (t - s['t0']) / 0.3; sc = min(1, 0.5 + 0.5 * x) + (0.08 * math.sin(math.pi * min(1, x)) if x < 1 else 0)
        paste_scaled(fr, s['stk'], W / 2, 860 + 8 * math.sin(t * 4), sc, rot=2 * math.sin(t * 3))
    else:
        # cat sticker: pops in when (who, mood) changes, then bobs
        prev = segs[segs.index(s) - 1] if segs.index(s) > 0 else None
        fresh = prev is None or (prev['who'], prev.get('mood')) != (s['who'], s.get('mood'))
        x = (t - s['t0']) / 0.25 if fresh else 1
        sc = (0.4 + 0.6 * min(1, x) + (0.12 * math.sin(math.pi * min(1, x)) if x < 1 else 0))
        stk = s['stk']; cy = 1560 - stk.height / 2 + 6 * math.sin(t * 4.2)
        paste_scaled(fr, stk, TH['cat_x'], cy, sc, rot=2.5 * math.sin(t * 2.6))
    # captions
    if t >= HOOK_D or segs.index(s) > 0:
        for a, b, im in s['chunks']:
            if a <= t < b + (GAP if s is not segs[-1] else 0.4):
                x = (t - a) / 0.1; sc = 0.82 + 0.18 * min(1, x) + (0.06 * math.sin(math.pi * min(1, x)) if x < 1 else 0)
                cy = 1420 if end else TH['cap_y']
                paste_scaled(fr, im, 490 if not end else W / 2, cy, sc)
                break
    # cut flash at segment starts
    if TH['flash']:
        for x2 in segs[1:]:
            if 0 <= t - x2['t0'] < 0.1:
                fr.alpha_composite(Image.new('RGBA', (W, H), TH['flash'] + (int(150 * (1 - (t - x2['t0']) / 0.1)),)))
    return fr

p = subprocess.Popen(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', f'{TMP}/bg.mp4',
                      '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                      '-i', f'{TMP}/nar.wav', '-filter_complex', '[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]',
                      '-map', '[v]', '-map', '2:a', '-t', f'{T:.3f}', '-c:v', 'libx264', '-preset', 'medium', '-crf', '20',
                      '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', OUT], stdin=subprocess.PIPE)
for i in range(N):
    p.stdin.write(frame(i / FPS).tobytes())
p.stdin.close(); p.wait()
print(json.dumps({'out': OUT, 'dur': round(T, 2), 'theme': {k: v for k, v in TH.items()}}, ensure_ascii=False))
