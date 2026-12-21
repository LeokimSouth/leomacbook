#!/usr/bin/env python3
"""Voice the cat lines of a catdaily cfg with Typecast and mix them into a video.

usage: catvoice.py in.mp4 out.mp4 cfg.json [--db 0] [--duck -8]

cfg keys used:
  lines  [[t0, t1, who, text, ...], ...]  (who "" or unknown = not voiced)
  voices {who: typecast voice_id}          (default: VOICES below)
  voice_emotion {who: preset}              optional; per-line override: cfg "line_emotion" {index: preset}
  voice_skip [index, ...]                  lines not to voice
Speech text = the caption with "..." trimmed. A clip longer than its slot is sped up (max 1.25x).
The original sound is ducked by --duck dB while a cat speaks. Key: ~/.sec/typecast.json {"api_key"}.
TTS files are cached next to out.mp4 as <out>.v<i>.mp3.
"""
import json, os, re, subprocess, sys, urllib.request

VOICES = {"로또": "tc_699d27b557c86e3f4249c051",   # Okji (레오 picked 12-21)
          "라떼": "tc_6a98d65b0402016f616a7ac3",   # Junwoo
          "사랑": "tc_65fbe54e2668bc4ddbd8b2a6"}   # Hayul
EMO = {"로또": "normal", "라떼": "tonedown", "사랑": "happy"}


def dur(p):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                                          '-of', 'csv=p=0', p]))


def tts(key, vid, text, emo, out):
    body = json.dumps({"voice_id": vid, "text": text, "model": "ssfm-v30", "language": "kor",
                       "prompt": {"emotion_preset": emo, "emotion_intensity": 1.2},
                       "output": {"audio_format": "mp3"}}).encode()
    r = urllib.request.Request("https://api.typecast.ai/v1/text-to-speech", body,
                               {"X-API-KEY": key, "Content-Type": "application/json"})
    open(out, 'wb').write(urllib.request.urlopen(r, timeout=90).read())


def speech_text(t):
    t = re.sub(r'\(.*?\)', '', t)
    t = re.sub(r'\.{2,}|…', ', ', t).strip(' ,')
    return t


def main():
    a = sys.argv[1:]
    inp, out, cfgp = a[:3]
    db = float(a[a.index('--db') + 1]) if '--db' in a else 0.0
    duck = float(a[a.index('--duck') + 1]) if '--duck' in a else -8.0
    cfg = json.load(open(os.path.expanduser(cfgp)))
    voices = {**VOICES, **cfg.get('voices', {})}
    emo = {**EMO, **cfg.get('voice_emotion', {})}
    lemo = {int(k): v for k, v in cfg.get('line_emotion', {}).items()}
    skip = set(cfg.get('voice_skip', []))
    key = json.load(open(os.path.expanduser('~/.sec/typecast.json')))['api_key']
    total = dur(inp)
    items = []
    for i, ln in enumerate(cfg['lines']):
        t0, t1, who, text = ln[:4]
        if i in skip or who not in voices:
            continue
        st = speech_text(text)
        if not st:
            continue
        f = f'{out}.v{i}.mp3'
        if not os.path.exists(f):
            tts(key, voices[who], st, lemo.get(i, emo.get(who, 'normal')), f)
        d = dur(f)
        slot = max(0.5, min(t1, total) - t0)
        tempo = min(1.25, d / slot) if d > slot else 1.0
        items.append((t0, f, tempo, min(total - t0, d / tempo)))
        print(f'line {i} {who} {d:.2f}s slot {slot:.2f}s tempo {tempo:.2f}')
    if not items:
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', inp, '-c', 'copy', out], check=True)
        return
    args = ['ffmpeg', '-y', '-v', 'error', '-i', inp]
    fc, labs = [], []
    for k, (t0, f, tempo, d) in enumerate(items, 1):
        args += ['-i', f]
        ms = int(t0 * 1000)
        fc.append(f'[{k}:a]aresample=48000,aformat=channel_layouts=stereo,atempo={tempo:.3f},'
                  f'volume={db}dB,adelay={ms}|{ms}[v{k}]')
        labs.append(f'[v{k}]')
    # duck the original sound while anyone speaks
    cond = '+'.join(f'between(t,{t0 - 0.1:.2f},{t0 + d + 0.1:.2f})' for t0, _, _, d in items)
    fc.append(f"[0:a]aresample=48000,aformat=channel_layouts=stereo,"
              f"volume='if({cond},{10 ** (duck / 20):.3f},1)':eval=frame[bg]")
    fc.append(f"[bg]{''.join(labs)}amix=inputs={len(items) + 1}:normalize=0:duration=first[a]")
    args += ['-filter_complex', ';'.join(fc), '-map', '0:v', '-map', '[a]', '-c:v', 'copy',
             '-c:a', 'aac', '-b:a', '192k', out]
    subprocess.run(args, check=True)


if __name__ == '__main__':
    main()
