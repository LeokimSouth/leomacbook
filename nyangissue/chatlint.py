#!/usr/bin/env python3
"""chatlint.py cfg.json — flag KakaoTalk bubbles that read like narration, not a real chat.

레오 12-14: "대화 느낌인 건 좋은데 대화가 자연스러워야지. 이번 편은 설명글 같아."
Rules (RUNBOOK "Natural chat"):
  - bubbles are messages a real person would send: short, spoken, reacting to each other
  - facts go in the narration, never in bubbles (no labels, numbering, colons, "알고 보니")
  - sys bubbles only for notices KakaoTalk itself shows
Exit code 1 if any ERROR; WARN lines are advice. Run before TTS.
"""
import json, re, sys

MAX_LEN = 22            # characters, spaces excluded; most bubbles should be under 15
SOFT_LEN = 15
SYS_OK = re.compile(r'(\d{4}년 \d{1,2}월 \d{1,2}일|나갔습니다|들어왔습니다|초대했습니다|부재중|보이스톡|페이스톡|메시지를 삭제|삭제된 메시지|사진$|동영상$|이모티콘$|읽음)')
NARRATOR = ['알고 보니', '알고보니', '결국', '한편', '사연', '이후', '그 뒤로', '그 후', '당시', '년 차', '년차']
LABEL = re.compile(r'^\s*(\d+[\).]|[①-⑳]|[-•·▶※])\s*')
COLON = re.compile(r'^[^\s:]{1,8}\s*:\s')          # "아버지: ..." speaker labels
BAD_GLYPH = re.compile(r'[①-⑳·•▶※]')
WRITTEN_END = re.compile(r'(이다|였다|했다|한다|된다|있다|없다|였음|했음|함|됨|임)[.!]?$')
SPOKEN_END = re.compile(r'(요|야|어|아|지|네|래|대|냐|니|나|까|자|봐|해|줘|게|걸|거든|잖아|는데|ㅋ|ㅠ|ㅎ|\?|!|\.\.\.|…|~)\W*$')


def norm(s):
    return re.sub(r'[\s.,!?…"\'~]', '', s)


def common_run(a, b):
    # longest common substring length (short strings, so O(n*m) is fine)
    best = 0; prev = [0] * (len(b) + 1)
    for ca in a:
        cur = [0] * (len(b) + 1)
        for j, cb in enumerate(b, 1):
            if ca == cb:
                cur[j] = prev[j - 1] + 1; best = max(best, cur[j])
        prev = cur
    return best


def lint(cfg):
    out = []
    segs = cfg.get('segs', [])
    narr = ' '.join(s.get('text', '') for s in segs)
    narr_n = norm(narr)
    prev_side = None; run = 0; total = 0
    for si, s in enumerate(segs, 1):
        for m in s.get('chat', []):
            side, text = m[0], (m[1] if len(m) > 1 else '')
            where = f'seg{si} [{side}] "{text}"'
            if side == 'typing':
                continue
            total += 1
            if side == 'sys':
                if not SYS_OK.search(text):
                    out.append(('ERROR', where, 'sys bubble is not a real KakaoTalk notice; put this fact in the narration'))
                continue
            n = len(text.replace(' ', ''))
            if LABEL.match(text):
                out.append(('ERROR', where, 'numbering or bullet label; people do not number chat messages'))
            if COLON.match(text):
                out.append(('ERROR', where, 'speaker label with a colon reads like a caption'))
            if BAD_GLYPH.search(text):
                out.append(('ERROR', where, 'glyph the Jua font cannot draw (renders as a box)'))
            for w in NARRATOR:
                if w in text:
                    out.append(('ERROR', where, f'narrator wording "{w}" belongs in the narration'))
            if n > MAX_LEN:
                out.append(('ERROR', where, f'{n} chars; split into 2-3 short bubbles'))
            elif n > SOFT_LEN:
                out.append(('WARN', where, f'{n} chars; most bubbles should be under {SOFT_LEN}'))
            if WRITTEN_END.search(text.strip()):
                out.append(('WARN', where, 'written-style ending (~다/~함); use a spoken ending'))
            elif not SPOKEN_END.search(text.strip()) and n > 6:
                out.append(('WARN', where, 'no spoken ending; read it aloud'))
            tn = norm(text)
            if len(tn) >= 8 and (tn in narr_n or common_run(tn, narr_n) >= 10):
                out.append(('ERROR', where, 'same words as the narration; bubbles and narration must not repeat'))
            run = run + 1 if side == prev_side else 1
            prev_side = side
    sides = [m[0] for s in segs for m in s.get('chat', []) if m[0] in ('me', 'them')]
    if total and len(set(sides)) < 2:
        out.append(('WARN', 'chat', 'only one side talks; a real exchange has replies'))
    return out


def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    cfg = json.load(open(sys.argv[1]))
    res = lint(cfg)
    for lvl, where, msg in res:
        print(f'{lvl:5} {where}: {msg}')
    errs = sum(1 for r in res if r[0] == 'ERROR')
    print(f'chatlint: {errs} error(s), {len(res) - errs} warning(s)')
    sys.exit(1 if errs else 0)


if __name__ == '__main__':
    main()
