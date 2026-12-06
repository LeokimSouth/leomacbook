#!/usr/bin/env python3
"""Lyric-style long-form renderer for the 썰푸는 아줌마 channel.

usage: lyric_render.py script.txt audio_dir bg.png out.mp4 [--title T] [--fps 24] [--narrator loop.mp4 var1.mp4 ...]
- script.txt: one paragraph per line; audio_dir/01.mp3.. matches each paragraph.
- Builds narration (gaps + loudnorm + quiet rain bed), aligns sentences with
  faster-whisper word timestamps, then renders a scrolling lyric video:
  blurred dark background from bg.png, round avatar, current line bright,
  neighbours dimmed, smooth scroll.
"""
import argparse, json, math, os, re, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1920, 1080
GAP = 0.5  # seconds between paragraphs
MAXLEN = 0

def sh(cmd):
    subprocess.run(cmd, shell=True, check=True)

def dur(p):
    return float(subprocess.check_output(
        f"ffprobe -v error -show_entries format=duration -of csv=p=0 '{p}'", shell=True))

def split_lines(par, maxlen=24):
    maxlen = MAXLEN or maxlen
    sents = re.findall(r'[^.?!…]+[.?!…]*', par)
    out = []
    for s in sents:
        s = s.strip()
        if not s:
            continue
        if len(s) <= maxlen:
            out.append(s); continue
        parts = re.split(r'(?<=,)\s*', s)
        cur = ''
        for p in parts:
            if cur and len(cur) + len(p) + 1 > maxlen:
                out.append(cur.strip()); cur = p
            else:
                cur = (cur + ' ' + p).strip()
        if cur:
            # still too long -> split on space near middle
            while len(cur) > maxlen + 6:
                cut = cur.rfind(' ', 0, maxlen)
                if cut <= 0: break
                out.append(cur[:cut]); cur = cur[cut+1:]
            out.append(cur)
    return out

def align(paras, files):
    from faster_whisper import WhisperModel
    m = WhisperModel('small', compute_type='int8')
    lines, t0 = [], 0.6  # leading silence
    for par, f in zip(paras, files):
        d = dur(f)
        segs, _ = m.transcribe(f, language='ko', word_timestamps=True)
        words = [w for s in segs for w in s.words]
        tot = sum(len(w.word.strip()) for w in words) or 1
        cum, marks = 0, []
        for w in words:
            marks.append((cum / tot, w.start)); cum += len(w.word.strip())
        marks.append((1.0, words[-1].end if words else d))
        def at(frac):
            for (f0, s0), (f1, s1) in zip(marks, marks[1:]):
                if f0 <= frac <= f1:
                    return s0 if f1 == f0 else s0 + (s1 - s0) * (frac - f0) / (f1 - f0)
            return marks[-1][1]
        pl = split_lines(par)
        n = sum(len(l.replace(' ', '')) for l in pl)
        c = 0
        for l in pl:
            start = at(c / n)
            lines.append({'text': l, 'start': t0 + start})
            c += len(l.replace(' ', ''))
        t0 += d + GAP
    for a, b in zip(lines, lines[1:]):
        a['end'] = b['start']
    lines[-1]['end'] = t0
    return lines, t0

def build_audio(files, total, out):
    lst = []
    sh("ffmpeg -y -loglevel error -f lavfi -i anullsrc=r=44100:cl=mono -t 0.6 sil0.wav")
    sh(f"ffmpeg -y -loglevel error -f lavfi -i anullsrc=r=44100:cl=mono -t {GAP} silg.wav")
    lst.append("file 'sil0.wav'")
    for i, f in enumerate(files):
        sh(f"ffmpeg -y -loglevel error -i '{f}' -ar 44100 -ac 1 p{i:02d}.wav")
        lst.append(f"file 'p{i:02d}.wav'"); lst.append("file 'silg.wav'")
    open('concat.txt', 'w').write('\n'.join(lst))
    sh("ffmpeg -y -loglevel error -f concat -safe 0 -i concat.txt -c pcm_s16le voice.wav")
    # quiet rain bed + gentle fade out
    sh(f"ffmpeg -y -loglevel error -i voice.wav -f lavfi -i 'anoisesrc=c=brown:r=44100:a=0.5' "
       f"-filter_complex \"[0]loudnorm=I=-16:TP=-1.5[v];[1]lowpass=f=900,highpass=f=120,volume=0.035,afade=t=in:d=3[r];"
       f"[v][r]amix=inputs=2:duration=first:normalize=0,afade=t=out:st={total-2:.2f}:d=2\" -ar 44100 -c:a aac -b:a 160k '{out}'")

NB = (1290, 190, 560, 746)  # narrator box x, y, w, h

def build_narrator(clips, total, every, fps):
    """Loop clip 0; drop in clips 1.. roughly every `every` seconds. Returns a raw-frame reader."""
    x, y, w, h = NB
    for i, c in enumerate(clips):
        sh(f"ffmpeg -y -loglevel error -i '{c}' -an -vf 'fps={fps},scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h},setsar=1' "
           f"-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p n{i}.mp4")
    durs = [dur(f'n{i}.mp4') for i in range(len(clips))]
    seq, t, since, vi = [], 0.0, 0.0, 0
    while t < total + 1:
        if len(clips) > 1 and since >= every:
            k = 1 + vi % (len(clips) - 1); vi += 1; since = 0.0
        else:
            k = 0
        seq.append(f"file 'n{k}.mp4'"); t += durs[k]; since += durs[k]
    open('narr.txt', 'w').write('\n'.join(seq))
    sh("ffmpeg -y -loglevel error -f concat -safe 0 -i narr.txt -c copy narr.mp4")
    return subprocess.Popen(f"ffmpeg -loglevel error -i narr.mp4 -f rawvideo -pix_fmt rgb24 -", shell=True, stdout=subprocess.PIPE)

def font(path, size, var=None):
    f = ImageFont.truetype(path, size)
    if var:
        try: f.set_variation_by_name(var)
        except Exception: pass
    return f

def make_bg(src, title, fonts, avatar=True):
    im = Image.open(src).convert('RGB')
    im = im.resize((W, int(im.height * W / im.width))).crop((0, 0, W, H))
    bg = im.filter(ImageFilter.GaussianBlur(28))
    dark = Image.new('RGB', (W, H), (18, 4, 10))
    bg = Image.blend(bg, dark, 0.62)
    # vignette
    v = Image.new('L', (W, H), 0); dv = ImageDraw.Draw(v)
    for i in range(60):
        dv.ellipse((-W*0.25 + i*8, -H*0.35 + i*5, W*1.25 - i*8, H*1.35 - i*5), fill=int(i*255/60))
    bg = Image.composite(bg, Image.new('RGB', (W, H), (6, 0, 3)), v.filter(ImageFilter.GaussianBlur(40)))
    d = ImageDraw.Draw(bg)
    if not avatar:
        d.text((70, 60), title, font=fonts['title'], fill=(240, 205, 160))
        return bg
    # avatar circle (face region from the right side of the source)
    s = Image.open(src).convert('RGB')
    sw, shh = s.size
    box = (int(sw*0.60), int(shh*0.02), int(sw*0.60) + int(shh*0.55), int(shh*0.02) + int(shh*0.55))
    av = s.crop(box).resize((150, 150))
    mask = Image.new('L', (150, 150), 0); ImageDraw.Draw(mask).ellipse((0, 0, 149, 149), fill=255)
    d = ImageDraw.Draw(bg)
    d.ellipse((56, 46, 214, 204), outline=(200, 150, 90), width=4)
    bg.paste(av, (60, 50), mask)
    d.text((240, 78), title, font=fonts['title'], fill=(240, 205, 160))
    return bg

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('script'); ap.add_argument('audio_dir'); ap.add_argument('bg'); ap.add_argument('out')
    ap.add_argument('--title', default='미란이의 밤썰 - 1화'); ap.add_argument('--fps', type=int, default=24)
    ap.add_argument('--narrator', nargs='*', default=[], help='loop clip first, then variant clips')
    ap.add_argument('--every', type=float, default=40.0, help='insert a variant clip about every N s')
    ap.add_argument('--speed', type=float, default=1.15, help='speech tempo factor')
    ap.add_argument('--font', default=os.path.expanduser('~/.fonts/GowunBatang-Bold.ttf'))
    a = ap.parse_args()
    global MAXLEN
    if a.narrator: MAXLEN = 18
    paras = [l.strip() for l in open(a.script, encoding='utf-8') if l.strip()]
    src = [os.path.join(a.audio_dir, f'{i+1:02d}.mp3') for i in range(len(paras))]
    files = []
    for i, f in enumerate(src):  # tempo first, so alignment matches what is heard
        out = f't{i:02d}.wav'
        sh(f"ffmpeg -y -loglevel error -i '{f}' -af atempo={a.speed} -ar 44100 -ac 1 {out}")
        files.append(out)
    lines, total = align(paras, files)
    json.dump(lines, open('lines.json', 'w'), ensure_ascii=False, indent=1)
    build_audio(files, total, 'mix.m4a')

    ui = os.path.expanduser('~/.fonts/NotoSansKR.ttf')
    fonts = {'title': font(ui, 48, 'Bold'), 'small': font(ui, 26, 'Regular')}
    narr = bool(a.narrator)
    big = font(a.font, 60 if narr else 66)
    bgim = make_bg(a.bg, a.title, fonts, avatar=not narr)
    if narr:  # frame + soft shadow around the narrator box
        x, y, w, h = NB
        sd = Image.new('L', (W, H), 0); ImageDraw.Draw(sd).rounded_rectangle((x-6, y-6, x+w+6, y+h+6), 24, fill=180)
        bgim = Image.composite(Image.new('RGB', (W, H), (0, 0, 0)), bgim, sd.filter(ImageFilter.GaussianBlur(18)))
        ImageDraw.Draw(bgim).rounded_rectangle((x-4, y-4, x+w+4, y+h+4), 22, outline=(200, 150, 90), width=3)
    bg = np.ascontiguousarray(np.asarray(bgim), dtype=np.uint8)
    CX = 650 if narr else W // 2
    nproc = build_narrator(a.narrator, total, a.every, a.fps) if narr else None
    nmask = None
    if narr:
        x, y, w, h = NB
        m = Image.new('L', (w, h), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, w-1, h-1), 20, fill=255)
        nmask = (np.asarray(m).astype(np.float32) / 255.0)[..., None]

    LH = 118  # line pitch
    CY = 760  # y of the current (newest) line centre; earlier lines stack above
    # pre-render each line as an RGBA sprite (white text + soft shadow)
    sprites = []
    for ln in lines:
        tw = int(big.getlength(ln['text'])) + 40
        im = Image.new('RGBA', (tw, 110), (0, 0, 0, 0))
        sh_ = Image.new('RGBA', (tw, 110), (0, 0, 0, 0))
        ImageDraw.Draw(sh_).text((20, 14), ln['text'], font=big, fill=(0, 0, 0, 200))
        im = Image.alpha_composite(im, sh_.filter(ImageFilter.GaussianBlur(6)))
        ImageDraw.Draw(im).text((20, 14), ln['text'], font=big, fill=(255, 240, 225, 255))
        sprites.append(np.asarray(im).astype(np.float32) / 255.0)

    starts = np.array([l['start'] for l in lines])
    nfr = int(math.ceil(total * a.fps))
    p = subprocess.Popen(
        f"ffmpeg -y -loglevel error -f rawvideo -pix_fmt rgb24 -s {W}x{H} -r {a.fps} -i - -i mix.m4a "
        f"-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -c:a copy -shortest -movflags +faststart '{a.out}'",
        shell=True, stdin=subprocess.PIPE)
    for fi in range(nfr):
        t = fi / a.fps
        k = max(0, int(np.searchsorted(starts, t, side='right') - 1))
        # smooth scroll: ease over first 0.45 s of each line
        e = min(1.0, (t - starts[k]) / 0.45) if t >= starts[k] else 0
        e = e * e * (3 - 2 * e)
        pos = (k - 1 + e) if k > 0 else 0.0
        fr = bg.copy()
        for j in range(max(0, k - 4), min(len(lines), k + 1)):
            if t < starts[j]: continue
            y = int(CY + (j - pos) * LH - 55)
            if y < 230 or y > H - 120: continue
            dist = abs(j - pos)
            alpha = 1.0 if j == k else max(0.0, 0.42 - 0.12 * (dist - 1))
            if j == k: alpha = e if k > 0 or t > starts[0] + 0.45 else max(0.0, (t - starts[0]) / 0.45)
            if j == k - 1: alpha = max(alpha, 1.0 - 0.58 * e) if k > 0 else alpha
            s = sprites[j]; sh2, sw2 = s.shape[:2]
            x = CX - sw2 // 2
            y0, y1 = max(0, y), min(H, y + sh2); x0, x1 = max(0, x), min(W, x + sw2)
            if y1 <= y0 or x1 <= x0: continue
            sub = s[y0 - y:y1 - y, x0 - x:x1 - x]
            al = sub[..., 3:4] * alpha
            fr[y0:y1, x0:x1] = (fr[y0:y1, x0:x1] * (1 - al) + sub[..., :3] * 255 * al).astype(np.uint8)
        if nproc is not None:
            x, y, w, h = NB
            buf = nproc.stdout.read(w * h * 3)
            if len(buf) == w * h * 3:
                nf = np.frombuffer(buf, np.uint8).reshape(h, w, 3)
                fr[y+24:y+h-24, x:x+w] = nf[24:h-24]
                for (a0, a1) in ((0, 24), (h-24, h)):  # rounded corners: blend only the top/bottom strips
                    m = nmask[a0:a1]
                    fr[y+a0:y+a1, x:x+w] = (fr[y+a0:y+a1, x:x+w] * (1 - m) + nf[a0:a1] * m).astype(np.uint8)
        # progress bar
        pw = int(W * t / total)
        fr[H - 6:H, :pw] = (200, 150, 90)
        p.stdin.write(fr.tobytes())
    p.stdin.close(); p.wait()
    print('done', a.out, total)

if __name__ == '__main__':
    main()
