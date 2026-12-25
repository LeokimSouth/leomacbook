#!/usr/bin/env python3
# usage: plan_clips.py [cat_clips.json] [episodes.json] [--no-moments]
# BACKLOG #19: lists the unused, face-checked clips for the daily cat run, best candidates first.
# A clip is "used" if any episode lists it in "clips" within the last 30 days (RUNBOOK rule).
# Ranking: clips with more than one of our cats first (interaction is what works), then the cat that has
# gone longest without starring, then the liveliest window (moments.py). Prints a markdown table.
import json, os, subprocess, sys, datetime

HERE = os.path.dirname(os.path.abspath(__file__))
args = [a for a in sys.argv[1:] if not a.startswith('--')]
CC = args[0] if args else os.path.join(HERE, 'cat_clips.json')
EP = args[1] if len(args) > 1 else os.path.join(HERE, 'episodes.json')
REAL = os.path.expanduser('~/cats_real')
MOM = os.path.expanduser('~/bin/moments.py')
today = datetime.date.today()

clips = json.load(open(CC))['clips']
eps = json.load(open(EP))
eps = eps if isinstance(eps, list) else eps.get('episodes', [])
recent, last_star = set(), {}
uses = {}   # clip -> times used in the last 30 days
names = {'lotto': '로또', 'latte': '라떼', 'sarang': '사랑'}
for e in eps:
    try:
        d = datetime.date.fromisoformat(e.get('date', '')[:10])
    except ValueError:
        continue
    for c in e.get('clips', []) or []:
        n = str(c[0] if isinstance(c, list) else c).split('/')[-1].replace('.mp4', '')
        if (today - d).days < 30:
            recent.add(n); uses[n] = uses.get(n, 0) + 1
        cat = names.get(n.split('_')[0])
        if cat and (e.get('format') or '').startswith('cat daily'):
            last_star[cat] = max(last_star.get(cat, d), d)

TEXT_CATS = {'로또': '로또', '라떼': '라떼', '사랑': '사랑'}
rows = []
for c in clips:
    # 12-25: ~15 s episodes, so a clip of 28 s+ used once still has a second window
    second = c['name'] in recent and uses.get(c['name']) == 1 and (c.get('sec') or 0) >= 28
    if not c.get('ok') or (c['name'] in recent and not second): continue
    main = names.get(c['cat'], c['cat'])
    inside = {main} | {k for k in TEXT_CATS if k in (c.get('what') or '')}
    idle = (today - last_star[main]).days if main in last_star else 99   # rotate by the clip's main cat
    win = ''
    path = os.path.join(REAL, c['name'] + '.mp4')
    if '--no-moments' not in sys.argv and os.path.exists(MOM) and os.path.exists(path):
        try:
            r = json.loads(subprocess.run([sys.executable, MOM, path, '6', '15', '2'], capture_output=True, text=True, timeout=60).stdout or '[]')
            # up to 2 non-overlapping windows: a long 2-cat clip can make two ~15 s episodes (review 12-25)
            if r: win = ' + '.join(f"{x['start']:.0f}-{x['end']:.0f}s ({x['score']:.2f})" for x in r[:2])
        except Exception as ex:
            win = 'err'
    if c.get('ranges'): win += f" only {c['ranges']}"
    if second: win += ' (2nd window: skip the one already used)'
    rows.append(dict(name=c['name'], cats='+'.join(sorted(inside)), n=len(inside), idle=idle, sec=c.get('sec'), win=win,
                     what=(c.get('what') or '').split(';')[0][:70]))

rows.sort(key=lambda r: (-min(r['n'], 2), -r['idle'], r['name']))
print(f'Unused ok clips: {len(rows)} (used in last 30 days: {len(recent)})')
print('| clip | cats | days since main cat starred | len | liveliest | what |')
print('|---|---|---|---|---|---|')
for r in rows:
    print(f"| {r['name']} | {r['cats']} | {r['idle'] if r['idle'] < 99 else 'never'} | {r['sec']} | {r['win']} | {r['what']} |")
