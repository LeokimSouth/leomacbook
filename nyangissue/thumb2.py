# High-impact Shorts thumbnails (1080x1920, Pillow only, 0 credits).
# usage: python3 thumb2.py spec.json out.jpg
# spec: {"style":"bomb|red|black", "top":"결혼 18년 차 엄마", "big":"저, 애인\n{있어요}",
#        "bubble":"그 남자도 유부남?!", "cat":"cat_cutout.png", "bg":"broll.mp4|jpg", "t":2}
# {word} in "big" is drawn in the accent colour. cat = transparent PNG (reaction pose).
# Rules: <=6 chars per big line, text in the upper 60% (Shorts UI covers bottom/right).
import sys, os, json, subprocess, re, math
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
W, H = 1080, 1920
BH = os.path.expanduser('~/.fonts/BlackHanSans.ttf')
sp = json.load(open(sys.argv[1])); out = sys.argv[2]
style = sp.get('style', 'bomb')

def font(n): return ImageFont.truetype(BH, n)

def cover(path, t='2'):
    if path.endswith('.mp4'):
        subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-ss', str(t), '-i', path,
                        '-frames:v', '1', '/tmp/_tb.jpg'], check=True); path = '/tmp/_tb.jpg'
    im = Image.open(path).convert('RGB'); s = max(W / im.width, H / im.height)
    im = im.resize((int(im.width * s) + 1, int(im.height * s) + 1))
    x, y = (im.width - W) // 2, (im.height - H) // 2
    return im.crop((x, y, x + W, y + H))

def burst(d, cx, cy, r1, r2, n, fill):
    pts = []
    for i in range(n * 2):
        a = math.pi * i / n; r = r1 if i % 2 == 0 else r2
        pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
    d.polygon(pts, fill=fill)

def rich_lines(txt):
    # -> list of lines; each line = list of (text, accent)
    return [[(p.strip('{}'), p.startswith('{')) for p in re.split(r'(\{[^}]*\})', ln) if p] for ln in txt.split('\n')]

def draw_big(im, txt, y_top, maxw, size, col, acc, stroke, scol, lh=1.02):
    d = ImageDraw.Draw(im); lines = rich_lines(txt)
    while size > 60:
        f = font(size)
        if max(sum(d.textlength(t, font=f) for t, _ in ln) for ln in lines) + stroke * 2 <= maxw: break
        size -= 8
    f = font(size); y = y_top
    for ln in lines:
        w = sum(d.textlength(t, font=f) for t, _ in ln); x = (W - w) / 2
        for t, a in ln:
            # hard drop shadow then stroked text
            d.text((x + 12, y + 14), t, font=f, fill=(0, 0, 0), stroke_width=stroke, stroke_fill=(0, 0, 0))
            d.text((x, y), t, font=f, fill=acc if a else col, stroke_width=stroke, stroke_fill=scol)
            x += d.textlength(t, font=f)
        y += int(size * lh)
    return y

def paste_cat(im, path, box_w, cx, bottom, rot=0):
    c = Image.open(path).convert('RGBA'); bb = c.getbbox(); c = c.crop(bb)
    s = box_w / c.width; c = c.resize((int(c.width * s), int(c.height * s)))
    if rot: c = c.rotate(rot, expand=True, resample=Image.BICUBIC)
    # white sticker outline
    a = c.split()[3].filter(ImageFilter.MaxFilter(25))
    sticker = Image.new('RGBA', c.size, (255, 255, 255, 0)); sticker.putalpha(a)
    x, y = int(cx - c.width / 2), int(bottom - c.height)
    im.paste(Image.new('RGBA', c.size, (255, 255, 255, 255)), (x, y), a)
    im.paste(c, (x, y), c)

def bubble(im, txt, cx, cy, fill=(255, 255, 255), col=(0, 0, 0), size=78, tail='down'):
    d = ImageDraw.Draw(im); f = font(size)
    while d.textlength(txt, font=f) > 900: size -= 6; f = font(size)
    w = d.textlength(txt, font=f); h = size
    x0, y0, x1, y1 = cx - w / 2 - 40, cy - h / 2 - 34, cx + w / 2 + 40, cy + h / 2 + 34
    d.rounded_rectangle([x0 + 8, y0 + 10, x1 + 8, y1 + 10], 40, fill=(0, 0, 0))
    d.rounded_rectangle([x0, y0, x1, y1], 40, fill=fill, outline=(0, 0, 0), width=8)
    tx = cx + w / 4
    if tail == 'down': d.polygon([(tx - 40, y1 - 4), (tx + 30, y1 - 4), (tx + 60, y1 + 60)], fill=fill, outline=(0, 0, 0))
    d.text((cx, cy), txt, font=f, fill=col, anchor='mm')

top, big, bub, cat = sp['top'], sp['big'], sp.get('bubble'), sp['cat']

if style == 'bomb':          # solid yellow, giant black text, red accent, huge cat
    im = Image.new('RGB', (W, H), (255, 214, 0)); d = ImageDraw.Draw(im)
    for i in range(0, 360, 12):   # sunburst rays
        a1, a2 = math.radians(i), math.radians(i + 6)
        d.polygon([(W / 2, 1350), (W / 2 + 2400 * math.cos(a1), 1350 + 2400 * math.sin(a1)),
                   (W / 2 + 2400 * math.cos(a2), 1350 + 2400 * math.sin(a2))], fill=(255, 190, 0))
    d.rectangle([0, 150, W, 300], fill=(0, 0, 0))
    f = font(100); d.text((W / 2, 225), top, font=f, fill=(255, 255, 255), anchor='mm')
    draw_big(im, big, 350, 1040, 270, (0, 0, 0), (230, 0, 30), 14, (255, 255, 255))
    paste_cat(im, cat, 900, W / 2, H - 40)
    if bub: bubble(im, bub, W / 2, 1060, fill=(230, 0, 30), col=(255, 255, 255))
elif style == 'red':         # b-roll + red vignette, white text, burst behind cat
    im = cover(sp['bg'], sp.get('t', 2)); im = ImageEnhance.Contrast(ImageEnhance.Brightness(im).enhance(0.55)).enhance(1.3)
    red = Image.new('RGB', (W, H), (200, 0, 20)); m = Image.new('L', (W, H), 0)
    ImageDraw.Draw(m).ellipse([-300, -200, W + 300, H + 200], fill=0); m = Image.eval(m, lambda v: 255 - v)
    vg = Image.radial_gradient('L').resize((W, H)); im = Image.composite(red, im, vg.point(lambda v: min(255, int(v * 0.9))))
    d = ImageDraw.Draw(im)
    f = font(96); d.text((W / 2, 230), top, font=f, fill=(255, 230, 0), anchor='mm', stroke_width=8, stroke_fill=(0, 0, 0))
    draw_big(im, big, 300, 1040, 270, (255, 255, 255), (255, 230, 0), 16, (0, 0, 0))
    burst(d, W / 2, 1420, 560, 400, 14, (255, 230, 0))
    paste_cat(im, cat, 860, W / 2, H - 30)
    if bub: bubble(im, bub, W / 2, 1000)
else:                        # black: neon red giant text, side-eye cat, yellow bubble
    im = Image.new('RGB', (W, H), (8, 8, 12)); d = ImageDraw.Draw(im)
    f = font(100); d.text((W / 2, 230), top, font=f, fill=(255, 255, 255), anchor='mm')
    glow = Image.new('RGB', (W, H), (0, 0, 0))
    draw_big(glow, big, 330, 1040, 280, (255, 30, 50), (255, 30, 50), 6, (255, 30, 50))
    im = Image.blend(im, glow.filter(ImageFilter.GaussianBlur(30)), 0.9)
    im = Image.composite(glow.filter(ImageFilter.GaussianBlur(30)), im, glow.convert('L').filter(ImageFilter.GaussianBlur(30)))
    d = ImageDraw.Draw(im); d.text((W / 2, 230), top, font=f, fill=(255, 255, 255), anchor='mm')
    draw_big(im, big, 330, 1040, 280, (255, 40, 60), (255, 230, 0), 10, (255, 255, 255))
    paste_cat(im, cat, 880, W / 2 + 40, H - 30, rot=-4)
    if bub: bubble(im, bub, W / 2, 1040, fill=(255, 230, 0))

d = ImageDraw.Draw(im)
d.rounded_rectangle([40, 50, 330, 140], 24, fill=(230, 0, 30))
d.text((185, 95), '썰냥이', font=font(64), fill=(255, 255, 255), anchor='mm')
im.convert('RGB').save(out, quality=92); print('ok', out)
