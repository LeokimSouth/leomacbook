#!/usr/bin/env python3
# 썰냥이 QA helper (BACKLOG #2, 12-15): one command for the pre-upload visual checks.
# usage: python3 safezone.py out.mp4 [outdir]
#  1) safe zone: reads out.mp4.zones.json written by compose3 (exact overlay-pixel check, every 0.5 s) and
#     draws the red Shorts zones over 6 frames -> zones.jpg (look at it with sandbox_exec image_paths)
#  2) faces (레오 12-15: human faces never, hands OK): 1 fps tile sheets of the whole video -> faces_1.jpg, faces_2.jpg ...
#     (60 frames per sheet) to look at with image_paths. Any human face = recut before upload.
# Prints a JSON summary; exit code 1 if the zone check found overlay inside a zone.
import sys, os, json, subprocess
from PIL import Image, ImageDraw
src = sys.argv[1]; od = sys.argv[2] if len(sys.argv) > 2 else os.path.dirname(os.path.abspath(src))
os.makedirs(od, exist_ok=True)
dur = float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src]))
RED = [(0, 0, 1080, 260), (890, 1000, 1080, 1920), (0, 1620, 1080, 1920), (0, 0, 45, 1920), (1035, 0, 1080, 1920)]
zj = src + '.zones.json'
hits = json.load(open(zj))['hits'] if os.path.exists(zj) else None
# frames: 6 evenly spaced, plus the worst zone hits (up to 2)
ts = [round(0.5 + (dur - 1) * k / 5, 2) for k in range(6)]
if hits: ts = ts[:4] + sorted({h['t'] for h in sorted(hits, key=lambda h: -h['px'])})[:2]
tiles = []
for t in ts:
    f = os.path.join(od, f'_z_{t}.png')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(t), '-i', src, '-frames:v', '1', f], check=True)
    im = Image.open(f).convert('RGBA'); ov = Image.new('RGBA', im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
    for r in RED: d.rectangle(r, fill=(255, 0, 0, 80), outline=(255, 0, 0, 255), width=4)
    for h in (hits or []):
        if abs(h['t'] - t) < 0.01: d.rectangle(h['box'], outline=(0, 255, 255, 255), width=8)
    im = Image.alpha_composite(im, ov).convert('RGB').resize((360, 640)); ImageDraw.Draw(im).text((8, 8), f'{t}s', fill=(255, 255, 0))
    tiles.append(im); os.remove(f)
W = Image.new('RGB', (360 * 3, 640 * 2))
for i, im in enumerate(tiles[:6]): W.paste(im, ((i % 3) * 360, (i // 3) * 640))
W.save(os.path.join(od, 'zones.jpg'), quality=70)
# face sheets
fs = []
n = int(dur) + 1
for k in range(0, n, 60):
    f = os.path.join(od, f'faces_{k // 60 + 1}.jpg')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(k), '-i', src, '-t', '60', '-vf', 'fps=1,scale=108:-2,tile=10x6',
                    '-frames:v', '1', '-q:v', '5', f], check=True)
    fs.append(f)
out = {'video': src, 'dur': round(dur, 2), 'zone_check': 'missing (render with current compose3)' if hits is None else ('ok' if not hits else f'{len(hits)} hits'),
       'zone_hits': (hits or [])[:10], 'zones_jpg': os.path.join(od, 'zones.jpg'), 'face_sheets': fs}
print(json.dumps(out, ensure_ascii=False, indent=1))
sys.exit(1 if hits else 0)
