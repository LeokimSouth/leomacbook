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
FJ = os.path.join(HOME, '.fonts/cute/Jua-Regular.ttf')
# style 'cute' (12-12, after 레오's feedback 'too gothic / AI-looking'): rounded Jua font, dark-plum outline,
# captions pop in word by word with overshoot, key words wobble. 'classic' = old v3 look.
CUTE = cfg.get('style', 'cute') == 'cute' and os.path.exists(FJ)
EDGE = (52, 30, 74, 255) if CUTE else (0, 0, 0, 255)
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
# layout 'real' (12-15, 레오: less AI-slop): real footage of the cats as the background, chat bubbles float on a
# translucent panel instead of a fake Kakao screen, a name tag shows who is talking (no AI stickers),
# chat partners use real face crops as profile pictures (cfg "avatars": {name: image}).
REAL = cfg.get('layout') == 'real'
if REAL: TH['grade'] = 'eq=saturation=1.06:contrast=1.03'

def font(sz, kind=None):
    if CUTE: return ImageFont.truetype(FJ, sz)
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
            bgimg = Image.blend(im.filter(ImageFilter.GaussianBlur(6 if REAL else 28)), Image.new('RGB', (W, H), (0, 0, 0)), 0.35 if REAL else 0.45)
        bgimg.save(f'{TMP}/end.png')
        run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-loop', '1', '-i', f'{TMP}/end.png', '-t', f'{d:.3f}', '-r', str(FPS),
             '-vf', 'format=yuv420p', '-c:v', 'libx264', '-preset', 'veryfast', f'{TMP}/p{k:03d}.mp4'])
        pieces.append(f'{TMP}/p{k:03d}.mp4'); k += 1; continue
    br = s['broll']; n = max(1, min(len(br), int(d // 1.4) or 1)); sub = d / n
    for j in range(n):
        fn, off = (br[j].split(':') + ['0'])[:2]
        dirn = TH['pan'] * (1 if (k % 2 == 0) else -1)
        # slow push-in + horizontal drift on a 115% cover crop
        zf = 1.06 if REAL else 1.15
        vf = (f"scale={int(W*zf)}:{int(H*zf)}:force_original_aspect_ratio=increase,"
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
    # Clean caption text: drawn at 2x and downsampled (smooth edges), letters spaced so
    # outlines never cut into the neighbouring letter, ALL outlines drawn first and ALL
    # fills on top (no outline over a fill), and only a centred soft glow, no offset shadow.
    words = txt.split(' ')
    while True:
        f = font(size, kind); d = ImageDraw.Draw(Image.new('RGBA', (1, 1)))
        trk = stroke * 0.35; sp = d.textlength(' ', font=f) + trk
        ws = [sum(d.textlength(ch, font=f) for ch in w) + trk * (len(w) - 1) for w in words]
        tw = sum(ws) + sp * (len(words) - 1)
        if tw + stroke * 2 <= maxw or size <= 50: break
        size -= 6
    S = 2; P = 20; hh = int(size * 1.35)
    Wd, Hd = int(tw + stroke * 2 + P * 2), hh + stroke * 2 + P * 2
    f2 = font(size * S, kind)
    keyset = {kw.strip('.,!?"\'…') for kk in keys for kw in kk.split(' ') if kw}
    pos = []; x = stroke + P
    for w, wl in zip(words, ws):
        col = ACC + (255,) if w.strip('.,!?"\'…') in keyset else fill
        cx = x
        for ch in w:
            pos.append((cx, ch, col)); cx += d.textlength(ch, font=f) + trk
        x += wl + sp
    big = Image.new('RGBA', (Wd * S, Hd * S), (0, 0, 0, 0)); bd = ImageDraw.Draw(big)
    for cx, ch, col in pos:
        bd.text((cx * S, (stroke + P) * S), ch, font=f2, fill=EDGE, stroke_width=stroke * S, stroke_fill=EDGE)
    for cx, ch, col in pos:
        bd.text((cx * S, (stroke + P) * S), ch, font=f2, fill=col)
    txt_l = big.resize((Wd, Hd), Image.LANCZOS)
    glow = Image.new('RGBA', txt_l.size, (0, 0, 0, 0))
    glow.putalpha(txt_l.getchannel('A').point(lambda v: int(v * 0.35)).filter(ImageFilter.GaussianBlur(max(4, size // 14))))
    im = Image.new('RGBA', txt_l.size, (0, 0, 0, 0))
    im.alpha_composite(glow); im.alpha_composite(txt_l)
    return im

GLUE = ('수', '것', '거', '지', '때', '줄', '데', '뿐', '척', '듯', '만큼', '번', '살', '년', '명', '원', '건', '줘', '봐', '해', '돼')
PRE = ('안', '못', '또', '딱', '좀', '잘', '더', '다', '꼭', '이', '그', '저', '왜', '니', '네', '내', '넌', '난', '딸', '그냥', '너무', '진짜', '완전',
       '한', '두', '세', '몇', '첫', '새', '온', '모든', '전부', '매일', '무조건', '아주', '제일', '가장')
def chunks(txt, maxc=11):
    # Korean subtitle chunks by eojeol (space-separated words): never split a word,
    # hard break after . ! ? …, break after a comma, keep dependent nouns/aux verbs with
    # the word before, keep short adverbs/determiners with the word after, no 1-2 char orphans.
    P = '.,!?…"\''
    ws = txt.split(); out, cur = [], []
    L = lambda a: len(' '.join(a))
    for wi, w in enumerate(ws):
        b = w.strip(P)
        nx = ws[wi + 1] if wi + 1 < len(ws) else ''
        back = cur and (b in GLUE or b.startswith(('뿐', '편이', '거야', '거냐', '거지', '것', '수가', '수도', '줄')))
        fwd = cur and (cur[-1].strip(P) in PRE or cur[-1][:1].isdigit()) and not cur[-1].endswith(tuple(P))
        fits_phrase = w.endswith(tuple(P)) and L(cur + [w]) <= maxc + (8 if len(b) <= 2 else 6 if len(b) <= 4 else 3)
        if b in PRE and nx.endswith(tuple(P)) and L(cur + [w, nx]) <= maxc + 6: fits_phrase = True
        glued = (back or fwd) and L(cur + [w]) <= maxc + 5
        if cur and not glued and not fits_phrase and L(cur + [w]) > maxc:
            out.append(cur); cur = []
        cur.append(w)
        last = w.rstrip('"\'')
        if last.endswith(('.', '!', '?', '…')) or (last.endswith(',') and L(cur) >= 4):
            out.append(cur); cur = []
    if cur: out.append(cur)
    res = []
    for c in out:
        if res and len(' '.join(c).strip(P)) <= 2 and not res[-1][-1].endswith(('.', '!', '?', '…', ',')):
            if len(res[-1]) >= 2: c = [res[-1].pop()] + c
            else: res[-1] += c; continue
        res.append(c)
    return [' '.join(c) for c in res]

def cap_img(txt, size, keys):
    # one line if it fits at >= 84 px, else two balanced lines split at a space
    ws = txt.split(' ')
    one = text_img(txt, size, (255, 255, 255, 255), keys=keys)
    # text_img shrinks long lines; keep one line only while the glyph height stays >= 84% of size
    bb = one.getchannel('A').point(lambda v: 255 if v > 128 else 0).getbbox()
    glyph_h = (bb[3] - bb[1]) if bb else size
    if glyph_h >= size * 0.84 + 20 or len(ws) < 2: return one
    best = min(range(1, len(ws)), key=lambda i: abs(len(' '.join(ws[:i])) - len(' '.join(ws[i:]))))
    l1 = text_img(' '.join(ws[:best]), size, (255, 255, 255, 255), keys=keys)
    l2 = text_img(' '.join(ws[best:]), size, (255, 255, 255, 255), keys=keys)
    im = Image.new('RGBA', (max(l1.width, l2.width), l1.height + l2.height - 30), (0, 0, 0, 0))
    im.alpha_composite(l1, ((im.width - l1.width) // 2, 0)); im.alpha_composite(l2, ((im.width - l2.width) // 2, l1.height - 30))
    return im

def cap_words(txt, size, keys):
    # same line breaking as cap_img, but each word is its own image so it can pop in on its own
    ws = txt.split(' ')
    full = cap_img(txt, size, keys)
    one = text_img(txt, size, (255, 255, 255, 255), keys=keys)
    lines = [ws] if (one.width == full.width and one.height == full.height) or len(ws) < 2 else None
    if lines is None:
        best = min(range(1, len(ws)), key=lambda i: abs(len(' '.join(ws[:i])) - len(' '.join(ws[i:]))))
        lines = [ws[:best], ws[best:]]
    keyset = {kw.strip('.,!?"\'…') for kk in keys for kw in kk.split(' ') if kw}
    out = []; y = 0; Wt = 0; rows = []
    for ln in lines:
        lim = text_img(' '.join(ln), size, (255, 255, 255, 255), keys=keys)
        sz = size if lim.width < 790 else max(50, int(size * 790 / lim.width))
        ims = [text_img(w, sz, (255, 255, 255, 255), keys=keys) for w in ln]
        ov = 2 * (10 + 20) - 52  # word images overlap their padding; leaves a normal word space between outlines
        lw = sum(i.width for i in ims) - ov * (len(ims) - 1)
        rows.append((ims, lw, ln)); Wt = max(Wt, lw)
    y = 0
    for ims, lw, ln in rows:
        x = (Wt - lw) / 2
        for im, w in zip(ims, ln):
            out.append((im, x + im.width / 2, y + im.height / 2, w.strip('.,!?"\'…') in keyset)); x += im.width - ov
        y += ims[0].height - 30
    Ht = y + 30
    return dict(words=out, w=Wt, h=Ht, full=full)

_WM = None
def word_times(path):
    """faster-whisper word timestamps -> list of (char, t_start, t_end) for non-space chars."""
    global _WM
    from faster_whisper import WhisperModel
    if _WM is None: _WM = WhisperModel('small', device='cpu', compute_type='int8')
    segs_, _ = _WM.transcribe(path, language='ko', word_timestamps=True, beam_size=5, vad_filter=False)
    out = []
    for sg in segs_:
        for wd in sg.words or []:
            cs = [ch for ch in wd.word if ch.strip() and ch not in '.,!?…"\'']
            for k, ch in enumerate(cs):
                a = wd.start + (wd.end - wd.start) * k / max(1, len(cs))
                out.append((ch, a, wd.start + (wd.end - wd.start) * (k + 1) / max(1, len(cs))))
    return out

def align(script_chars, heard):
    """Map each script char to a time using difflib alignment with the heard chars; interpolate gaps."""
    import difflib
    hs = ''.join(h[0] for h in heard)
    sm = difflib.SequenceMatcher(None, script_chars, hs, autojunk=False)
    tm = [None] * len(script_chars); matched = 0
    for a, b, n in sm.get_matching_blocks():
        for k in range(n): tm[a + k] = heard[b + k][1]; matched += 1
    return tm, matched / max(1, len(script_chars))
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

def wrap_words(d, text, f, maxw):
    # wrap at spaces only (Korean eojeol); a single over-long word falls back to char wrap
    lines, cur = [], ''
    for w in text.split(' '):
        cand = (cur + ' ' + w).strip()
        if cur and d.textlength(cand, font=f) > maxw: lines.append(cur); cur = w
        else: cur = cand
        while d.textlength(cur, font=f) > maxw:
            k = len(cur)
            while k > 1 and d.textlength(cur[:k], font=f) > maxw: k -= 1
            lines.append(cur[:k]); cur = cur[k:]
    lines.append(cur); return lines

def card_img(c):
    if c['type'] == 'chat':
        f = font(46, 'noto'); fh = font(40, 'noto'); rows = []
        d = ImageDraw.Draw(Image.new('RGB', (1, 1)))
        for who, m in c['msgs']:
            rows.append((who, wrap_words(d, m, f, 560)))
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
        lines = wrap_words(d, c['text'], f, 720); h = 150 + len(lines) * 70 + 70
        im = rounded(860, h, 30, (255, 255, 255, 250)); dd = ImageDraw.Draw(im)
        dd.rounded_rectangle([40, 36, 250, 96], 20, fill=ACC); dd.text((145, 66), c.get('label', 'BEST 댓글'), font=font(38, 'noto'), fill=(0, 0, 0), anchor='mm')
        for li, l in enumerate(lines): dd.text((50, 130 + li * 70), l, font=f, fill=(20, 20, 20))
        dd.text((50, h - 60), '♥ ' + c.get('likes', ''), font=font(40, 'noto'), fill=(230, 40, 70))
        return im
    # big stamp
    im = text_img(c['text'], 150, (255, 255, 255, 255), stroke=14, keys=[c['text']], maxw=1000, kind='bh')
    return im.rotate(6, expand=True, resample=Image.BICUBIC)

# precompute per segment
SYNC = []
for s in segs:
    s['chunks'] = []
    cs = chunks(s['text']); dseg = s['t1'] - s['t0']
    flat = [ch for c in cs for ch in c if ch.strip() and ch not in '.,!?…"\'']
    try:
        heard = word_times(s['voice']); tm, ratio = align(''.join(flat), heard)
    except Exception as e:
        print('ALIGN FAILED', s['voice'], e, file=sys.stderr); tm, ratio = [None] * len(flat), 0
    # fill unmatched chars by linear interpolation between known anchors (0 at start, dseg at end)
    known = [(-1, 0.0)] + [(i, v) for i, v in enumerate(tm) if v is not None] + [(len(flat), dseg)]
    for (i0, v0), (i1, v1) in zip(known, known[1:]):
        for i in range(i0 + 1, i1): tm[i] = v0 + (v1 - v0) * (i - i0) / (i1 - i0)
    s['_flat'] = ''.join(flat); s['_tm'] = tm
    starts, k = [], 0
    for c in cs:
        starts.append(min(dseg - 0.15, max(0.0, tm[k] - 0.05)) if k < len(tm) else dseg); k += sum(1 for ch in c if ch.strip() and ch not in '.,!?…"\'')
    starts[0] = 0.0
    for j in range(1, len(starts)): starts[j] = max(starts[j], starts[j - 1] + 0.25)
    SYNC.append({'voice': s['voice'], 'match': round(ratio, 2), 'chunks': [(round(a, 2), c) for a, c in zip(starts, cs)]})
    for j, c in enumerate(cs):
        a = s['t0'] + starts[j]; b = s['t0'] + (starts[j + 1] if j + 1 < len(cs) else dseg)
        s['chunks'].append((a, b, cap_words(c, 100 if not s.get('end') else 92, s.get('keys', [])) if CUTE else cap_img(c, 100 if not s.get('end') else 92, s.get('keys', []))))
    w = 800 if s.get('end') else TH['cat_w']
    s['stk'] = sticker(s['who'], s.get('mood', 'shock'), w)
    s['card_im'] = card_img(s['card']) if s.get('card') else None

json.dump(SYNC, open(OUT + '.sync.json', 'w'), ensure_ascii=False, indent=1)
bad = [x['voice'] for x in SYNC if x['match'] < 0.6]
if bad: print('SYNC WARNING: low transcript match', bad, file=sys.stderr)
if bad and os.environ.get('STRICT_SYNC'): sys.exit('sync check failed')

# ---------- KakaoTalk re-enactment (레오 picked layout B on 12-12) ----------
# seg "chat": [[side, text, on], ...]  side = them | me | typing | sys; on = words of the narration at which
# the bubble appears (or a number 0..1 = fraction of the segment); optional 4th item = sender name. Consecutive chat segments share one
# conversation; "chat_new": true starts a fresh one; "chat_name" sets the title (else cfg "chat_name").
# Segments with "chat_keep": true show the conversation without adding messages.
KBG = (178, 199, 217, 255); CH_TOP, CH_BOT = (300, 860) if REAL else (390, 1080)
CAP_REAL_Y = 1410  # real layout: captions low, so the band 900-1300 keeps the cat visible
# Shorts safe zone (12-13, from 레오's phone capture): the player crops ~45 px per side, the top bar covers y<260,
# the like/comment column covers x>890 below y~1000, and channel name/title cover y>1620. Keep text inside.
SAFE_R, SAFE_B, CAP_CX = 880, 1600, 480
def bubble(side, text, name=''):
    f = font(50); d = ImageDraw.Draw(Image.new('RGB', (1, 1)))
    if side == 'sys':
        tw = d.textlength(text, font=font(36)); im = rounded(int(tw) + 60, 60, 30, (60, 80, 100, 150))
        ImageDraw.Draw(im).text((im.width // 2, 30), text, font=font(36), fill=(255, 255, 255), anchor='mm'); return im
    if side == 'typing':
        lines = ['   ']
    else:
        lines = wrap_words(d, text, f, 560)
    tw = max(d.textlength(l, font=f) for l in lines); bw, bh = int(tw + 52), len(lines) * 66 + 30
    if side == 'typing': bw = 150
    av = 0 if side == 'me' else 96; nh = 46 if (side != 'me' and name) else 0
    im = Image.new('RGBA', (av + bw, nh + bh), (0, 0, 0, 0)); dd = ImageDraw.Draw(im)
    col = (254, 229, 0, 255) if side == 'me' else (255, 255, 255, 255)
    if side != 'me':
        dd.rounded_rectangle([0, 0, 80, 80], 30, fill=(150, 175, 200, 255))
        if name:
            ap = cfg.get('avatars', {}).get(name)
            if ap and os.path.exists(ap):
                a = Image.open(ap).convert('RGBA'); m = min(a.size); a = a.crop(((a.width - m) // 2, (a.height - m) // 2, (a.width + m) // 2, (a.height + m) // 2)).resize((80, 80), Image.LANCZOS)
                mk = Image.new('L', (80, 80), 0); ImageDraw.Draw(mk).rounded_rectangle([0, 0, 79, 79], 30, fill=255); im.paste(a, (0, 0), mk)
            else: dd.text((40, 40), name[:1], font=font(40), fill=(255, 255, 255), anchor='mm')
            dd.text((av, 2), name, font=font(34), fill=(240, 240, 245) if REAL else (70, 80, 90))
    dd.rounded_rectangle([av, nh, av + bw, nh + bh], 28, fill=col)
    for li, l in enumerate(lines): dd.text((av + 26, nh + 14 + li * 66), l, font=f, fill=(25, 25, 25))
    return im
def chat_at(s, on):
    if isinstance(on, (int, float)): return s['t0'] + (s['t1'] - s['t0']) * on
    key = ''.join(ch for ch in str(on) if ch.strip() and ch not in '.,!?…"\'')
    i = s['_flat'].find(key) if key else -1
    return s['t0'] + (s['_tm'][i] if i >= 0 and s['_tm'][i] is not None else 0.0)
CHAT = []; run = -1; prev_chat = False
for s in segs:
    has = bool(s.get('chat')) or s.get('chat_keep')
    if has and (not prev_chat or s.get('chat_new')): run += 1
    if has:
        s['chat_run'] = run; s['chat_title'] = s.get('chat_name') or cfg.get('chat_name', '')
        for m in s.get('chat', []):
            side, text = m[0], m[1]; on = m[2] if len(m) > 2 else 0
            nm = (m[3] if len(m) > 3 else s['chat_title']) if side in ('them', 'typing') else ''
            CHAT.append(dict(run=run, t=chat_at(s, on), side=side, im=bubble(side, text, nm), title=s['chat_title']))
    prev_chat = has
CHAT.sort(key=lambda m: m['t'])
json.dump({'segs': [dict(t0=round(x['t0'], 3), t1=round(x['t1'], 3), who=x.get('who', ''), mood=x.get('mood', '')) for x in segs],
           'chat': [dict(t=round(m['t'], 3), side=m['side'], run=m['run']) for m in CHAT]}, open(OUT + '.events.json', 'w'))  # for sfxmix.py
def chat_layer(t, s):
    run = s['chat_run']; ms = [m for m in CHAT if m['run'] == run and m['t'] <= t]
    # a typing bubble disappears once a later message arrives
    ms = [m for i, m in enumerate(ms) if not (m['side'] == 'typing' and any(n['t'] > m['t'] for n in ms[i + 1:]))]
    if REAL:
        lay = REAL_SHADE.copy(); d = ImageDraw.Draw(lay)
    else:
        lay = Image.new('RGBA', (W, H), KBG); d = ImageDraw.Draw(lay)
        d.rectangle([0, 0, W, CH_TOP - 10], fill=(166, 188, 208, 255))
        d.text((W // 2, CH_TOP - 58), s['chat_title'], font=font(52), fill=(30, 30, 40), anchor='mm')
        d.text((100, CH_TOP - 58), '<', font=font(56), fill=(30, 30, 40), anchor='mm')
    y = CH_BOT
    for m in reversed(ms):
        e = min(1, (t - m['t']) / 0.18); e = 1 - (1 - e) ** 3
        im = m['im']; h = im.height * e
        y -= h
        if y + im.height < CH_TOP: break
        sc = 0.85 + 0.15 * e
        if m['side'] == 'typing':
            im = im.copy(); dd = ImageDraw.Draw(im); bx = im.width - 150 + 40; by = im.height - 48
            for k in range(3):
                a = 0.5 + 0.5 * math.sin(t * 8 - k * 0.9)
                dd.ellipse([bx + k * 30, by - 8 - 6 * a, bx + k * 30 + 16, by + 8 - 6 * a], fill=(150, 150, 150, 255))
        if m['side'] == 'me': x = SAFE_R - im.width
        elif m['side'] == 'sys': x = (80 + SAFE_R - im.width) // 2
        else: x = 80
        if sc < 0.999: im = im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc))), Image.LANCZOS)
        if m['side'] == 'me': x = SAFE_R - im.width
        if y >= (CH_TOP if REAL else CH_TOP - im.height): lay.alpha_composite(im, (int(x), int(y)))  # real layout has no header to hide overflow: only whole bubbles
        y -= 24
    if REAL: return lay
    d.rectangle([0, CH_TOP - 10, W, CH_TOP], fill=(166, 188, 208, 255))
    # input bar closes the chat area so the captions below read as a separate layer
    d.rectangle([0, CH_BOT + 6, W, CH_BOT + 76], fill=(255, 255, 255, 255))
    d.rounded_rectangle([80, CH_BOT + 16, SAFE_R - 120, CH_BOT + 66], 25, fill=(238, 238, 238, 255))
    d.rounded_rectangle([SAFE_R - 100, CH_BOT + 16, SAFE_R, CH_BOT + 66], 25, fill=(254, 229, 0, 255))
    d.rectangle([0, CH_BOT + 76, W, H], fill=(40, 44, 60, 255))
    lay.alpha_composite(Image.new('RGBA', (W, CH_TOP - 10), (166, 188, 208, 255)), (0, 0))
    d.text((W // 2, CH_TOP - 58), s['chat_title'], font=font(52), fill=(30, 30, 40), anchor='mm')
    d.text((100, CH_TOP - 58), '<', font=font(56), fill=(30, 30, 40), anchor='mm')
    return lay

REAL_SHADE = Image.new('RGBA', (W, H), (0, 0, 0, 0))
if REAL:
    rd = ImageDraw.Draw(REAL_SHADE)
    for y in range(0, CH_BOT + 60): rd.line([(0, y), (W, y)], fill=(0, 0, 0, int(100 * min(1, (CH_BOT + 60 - y) / 160))))
    for y in range(1180, H): rd.line([(0, y), (W, y)], fill=(0, 0, 0, int(165 * min(1, (y - 1180) / 200))))
NAMES = {'lotto': '로또', 'latte': '라떼', 'sarang': '사랑'}
NCOL = {'lotto': (255, 170, 90), 'latte': (130, 200, 255), 'sarang': (255, 120, 150)}
def name_tag(who):
    f = font(40); tw = ImageDraw.Draw(Image.new('RGB', (1, 1))).textlength(NAMES.get(who, who), font=f)
    im = rounded(int(tw) + 70, 64, 32, NCOL.get(who, (255, 255, 255)) + (235,)); dd = ImageDraw.Draw(im)
    dd.ellipse([20, 26, 32, 38], fill=(40, 30, 50)); dd.text((44 + tw / 2, 32), NAMES.get(who, who), font=f, fill=(40, 30, 50), anchor='mm')
    return im
TAGS = {w: name_tag(w) for w in NAMES}
shade = Image.new('RGBA', (W, H), (0, 0, 0, 0)); sd = ImageDraw.Draw(shade)
for y in range(0, 300): sd.line([(0, y), (W, y)], fill=(0, 0, 0, int(150 * (1 - y / 300))))
for y in range(760, H): sd.line([(0, y), (W, y)], fill=(0, 0, 0, int(190 * min(1, (y - 760) / 700))))
pill = rounded(250, 70, 35, ACC + (255,)); ImageDraw.Draw(pill).text((125, 35), cfg.get('brand', '썰냥이'), font=font(44, 'bh'), fill=(0, 0, 0), anchor='mm')
tag = text_img(cfg.get('tag', ''), 44, (255, 255, 255, 255), stroke=5, kind='noto') if cfg.get('tag') else None
hook_lines = [text_img(l, 150, (255, 255, 255, 255), stroke=14, keys=[l] if i == len(cfg['hook'].split('\n')) - 1 else [], maxw=980, kind='bh')
              for i, l in enumerate(cfg.get('hook', '').split('\n')) if l]
def hook_block(lines, gap=14, pad=(50, 36)):
    # all hook lines stacked and centred on ONE rounded panel (no overlapping per-line boxes);
    # lines are cropped to their visible pixels so spacing and padding are even
    if not lines: return Image.new('RGBA', (1, 1), (0, 0, 0, 0))
    lines = [l.crop(l.getbbox()) for l in lines]
    tw = max(l.width for l in lines); th = sum(l.height for l in lines) + gap * (len(lines) - 1)
    im = Image.new('RGBA', (tw + pad[0] * 2, th + pad[1] * 2), (0, 0, 0, 0))
    im.alpha_composite(rounded(im.width, im.height, 30, (0, 0, 0, 140)), (0, 0))
    y = pad[1]
    for l in lines: im.alpha_composite(l, ((im.width - l.width) // 2, y)); y += l.height + gap
    return im
HOOK_BLOCK = hook_block(hook_lines)
HOOK_D = cfg.get('hook_dur', min(2.4, segs[0]['t1']))
ET = cfg.get('end_title', '오늘의 냥줄평')
endtitle = text_img(ET, 120, ACC + (255,), stroke=12, kind='bh') if ET else None

def paste_scaled(fr, im, cx, cy, sc, rot=0):
    if sc <= 0.01: return
    if abs(sc - 1) > 0.01: im = im.resize((max(1, int(im.width * sc)), max(1, int(im.height * sc))), Image.LANCZOS)
    if rot: im = im.rotate(rot, expand=True, resample=Image.BILINEAR)
    fr.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))

def frame(t):
    fr = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    s = next((x for x in segs if x['t0'] <= t < x['t1'] + GAP), segs[-1])
    end = s.get('end')
    chat = s.get('chat_run') is not None and not end
    if chat: fr.alpha_composite(chat_layer(t, s))
    elif not end: fr.alpha_composite(shade)
    # progress bar + brand
    ImageDraw.Draw(fr).rectangle([0, 0, int(W * min(1, t / T)), 9], fill=ACC + (255,))
    if not chat:  # in the chat layout the Kakao header is the title; the top 260 px sit under the Shorts top bar
        fr.alpha_composite(pill, (70, 280))
        if tag: fr.alpha_composite(tag, (335, 282))
    # hook
    if t < HOOK_D:
        x = t / 0.18; sc = 1.35 - 0.35 * min(1, x) + (0.05 * math.sin(min(1, x) * math.pi))
        jx = (R.random() - 0.5) * 8 if t < 0.35 else 0
        if chat:  # chat-first opening: the hook question sits in the dark band under the chat, not over the bubbles
            sc = min(sc, 1.12) * min(1, 700 / HOOK_BLOCK.width, (SAFE_B - CH_BOT - 110) / HOOK_BLOCK.height)
            paste_scaled(fr, HOOK_BLOCK, CAP_CX + jx, CAP_REAL_Y if REAL else CH_BOT + 96 + HOOK_BLOCK.height * sc / 2, sc)
        else:
            paste_scaled(fr, HOOK_BLOCK, CAP_CX + jx, 640, sc * min(1, 780 / HOOK_BLOCK.width))
    # card
    ca = s['t0'] + 0.1 + (s['t1'] - s['t0']) * s.get('card_at', 0)
    if s.get('card_im') is not None and t >= ca:
        x = (t - ca) / 0.2; sc = min(1, 0.7 + 0.3 * x) + (0.06 * math.sin(math.pi * min(1, x)) if x < 1 else 0)
        paste_scaled(fr, s['card_im'], CAP_CX, 560, sc * min(1, 780 / s['card_im'].width))
    # end layout
    if end:
        if endtitle: paste_scaled(fr, endtitle, CAP_CX, 450, (1 + 0.04 * math.sin(t * 6)) * min(1, 780 / endtitle.width))
        x = (t - s['t0']) / 0.3; sc = min(1, 0.5 + 0.5 * x) + (0.08 * math.sin(math.pi * min(1, x)) if x < 1 else 0)
        if REAL: fr.alpha_composite(TAGS[s['who']], (70, SAFE_B - 150))
        else: paste_scaled(fr, s['stk'], CAP_CX, 900 + 8 * math.sin(t * 4), sc, rot=2 * math.sin(t * 3))
    elif REAL:
        if not (chat and t < HOOK_D): fr.alpha_composite(TAGS[s['who']], (70, SAFE_B - 70))
    else:
        # cat sticker: pops in when (who, mood) changes, then bobs
        prev = segs[segs.index(s) - 1] if segs.index(s) > 0 else None
        fresh = prev is None or (prev['who'], prev.get('mood')) != (s['who'], s.get('mood'))
        x = (t - s['t0']) / 0.25 if fresh else 1
        sc = (0.4 + 0.6 * min(1, x) + (0.12 * math.sin(math.pi * min(1, x)) if x < 1 else 0))
        stk = s['stk']; cy = 1560 - stk.height / 2 + 6 * math.sin(t * 4.2)
        if chat: sc *= 0.3; cy = SAFE_B - stk.height * 0.15 - 10 + 5 * math.sin(t * 4.2)  # small, under the captions, above the Shorts title
        if not (chat and t < HOOK_D): paste_scaled(fr, stk, TH['cat_x'] if not chat else 170, cy, sc, rot=2.5 * math.sin(t * 2.6))
    # captions
    if t >= HOOK_D or segs.index(s) > 0:
        for a, b, im in s['chunks']:
            if a <= t < b + (GAP if s is not segs[-1] else 0.4):
                if CUTE:
                    cxm = CAP_CX; cym = (CAP_REAL_Y - max(0, im['h'] - 200) / 2 if REAL else CH_BOT + 100 + im['h'] / 2) if chat else (1380 if end else TH['cap_y']) - max(0, im['h'] - 200) / 2  # chat: captions start below the chat area
                    n = len(im['words']); dt = min(0.09, max(0.03, (b - a) * 0.4 / max(1, n)))
                    for k, (wi, ox, oy, key) in enumerate(im['words']):
                        p = (t - a - k * dt) / 0.2
                        if p <= 0: continue
                        e = 1 - (1 - min(1, p)) ** 3
                        sc = 0.35 + 0.65 * e + (0.16 * math.sin(math.pi * p) if p < 1 else 0)
                        dy = -26 * math.sin(math.pi * p) if p < 1 else 0
                        rot = 0
                        if key and p >= 1:
                            q = t - a - k * dt - 0.2
                            sc *= 1 + 0.05 * math.sin(q * 13) * math.exp(-q * 1.2); rot = 3 * math.sin(q * 17) * math.exp(-q * 1.5)
                        paste_scaled(fr, wi, cxm - im['w'] / 2 + ox, cym - im['h'] / 2 + oy + dy, sc, rot=rot)
                    break
                x = (t - a) / 0.1; sc = 0.82 + 0.18 * min(1, x) + (0.06 * math.sin(math.pi * min(1, x)) if x < 1 else 0)
                cy = 1380 if end else TH['cap_y']
                cy -= max(0, im.height - 200) / 2  # two-line captions grow upward, away from the sticker
                paste_scaled(fr, im, CAP_CX, cy, sc)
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
# Shorts safe-zone check on the overlay itself (exact, independent of the background video): every 0.5 s,
# count opaque overlay pixels (alpha > 200) inside the red zones. Flat panel colours of the old Kakao layout and
# the progress bar (y < 12) are ignored. Result: OUT.zones.json, read by safezone.py.
import numpy as np
ZONES = {'top_bar': (0, 12, W, 260), 'right_column': (890, 1000, W, H), 'bottom_title': (0, 1620, W, H),
         'left_edge': (0, 12, 45, H), 'right_edge': (W - 45, 12, W, H)}
FLAT = [(178, 199, 217), (166, 188, 208), (255, 255, 255), (238, 238, 238), (254, 229, 0), (40, 44, 60)] if not REAL else []
zone_hits = []
for i in range(N):
    fr_i = frame(i / FPS)
    if i % (FPS // 2) == 0:
        a = np.asarray(fr_i)
        for zn, (x0, y0, x1, y1) in ZONES.items():
            sub = a[y0:y1, x0:x1]; m = sub[..., 3] > 200
            for c in FLAT: m &= ~np.all(sub[..., :3] == c, axis=-1)
            n = int(m.sum())
            if n > 40:
                ys, xs = np.nonzero(m)
                zone_hits.append({'t': round(i / FPS, 2), 'zone': zn, 'px': n,
                                  'box': [int(xs.min()) + x0, int(ys.min()) + y0, int(xs.max()) + x0, int(ys.max()) + y0]})
    p.stdin.write(fr_i.tobytes())
p.stdin.close(); p.wait()
json.dump({'hits': zone_hits, 'zones': ZONES}, open(OUT + '.zones.json', 'w'))
if zone_hits: print('SAFE ZONE WARNING:', len(zone_hits), 'samples with overlay inside zones, see', OUT + '.zones.json', file=sys.stderr)
print(json.dumps({'out': OUT, 'dur': round(T, 2), 'theme': {k: v for k, v in TH.items()}}, ensure_ascii=False))
