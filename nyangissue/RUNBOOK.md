# 냥이슈 Shorts: automatic episode runbook

A scheduled Claude session follows this file end to end. No step waits for 레오.

## Rules
- One issue per Short, 45–60 s, Korean. The goal is to inform. Buzzy topics are fine.
- Politics: facts only, no opinions or side-taking.
- Skip these topics: sex crimes, violent crime, ongoing defamation trials, and gossip about real identifiable private people.
- Never use broadcast footage or press photos. B-roll comes from Pixabay (stock_fetch.py) only, with credit in the description. If no fitting clip exists, generate a neutral b-roll clip with Higgsfield (no real people, logos or broadcast look) and mark it "AI 생성 자료화면".
- Cast: 로또 hosts (female, prickly princess). 라떼 explains numbers (male, timid and quiet). 사랑 appears only if the topic fits.
- No forced gags.
- Ending (signature), spoken by 로또: "오늘의 냥줄평!", then one catty cat-POV joke, then "흥. 썰냥이 끝." 라떼 may optionally add "...맞는 말이에요".
- Channel name: 썰냥이 (renamed 12-06 from 냥이슈). Ending line: "흥. 썰냥이 끝."
- Every fact must be checked against at least 2 sources dated within the last 7 days. Put the source in `cfg.source` and in the description.

## Audience and format (레오, 12-06, latest)
- Target audience: women 40+.
- Main format, every episode: retell a **provocative viral community post**, the juicy, curiosity-hooking kind that people often suspect is made up (주작글). Typical: 불륜 (affairs), a husband's secret, 시댁 drama, wedding and divorce money, betrayal by a friend or coworker. Real b-roll (Pixabay) carries the story; the cats narrate in the round PiP.
  - Mix: about 70% affair, husband and in-law stories. The rest can be real estate or stocks as a "money fight" story, or a relatable empathy story ("우리 집 얘기 같다").
  - Structure:
    0. **Fun first (레오 12-07: ep2 "하나도 재미 없다").** Pick stories with a real twist or an absurd turn, not a plain "is this cheating?" question. Concrete juicy numbers and quotes (돈 액수, 문자 한 줄) beat vague summaries. 로또 is sassy and opinionated the whole time (반말, 혼잣말 같은 촌철살인), not a neutral narrator. Every line must push the story forward; cut setup and caveats.
    1. Hook in the first 2 s, the shocking line (start mid-story, with the twist teased).
    2. Setup.
    3. Twist.
    4. The writer's dilemma.
    5. "여러분이라면?" question.
    6. 로또's 냥줄평.
- Advertiser-friendly limits: no explicit sexual descriptions, no graphic violence, no slurs. Imply and summarize ("둘이 모텔에서 나오는 걸 봤대요" is the ceiling).
- Community-story rules:
  - Retell in our own words. Never copy the post's sentences. Use at most one short quoted phrase.
  - Change or omit any detail that could identify a person: names, company, region, age plus job.
  - Do NOT say or show "커뮤니티 사연이라 진위는..." in the video (레오 12-07: kills the hook). The "재구성, 진위 미확인, 각색" note goes only in the description.
  - Credit the platform only: "출처: 온라인 커뮤니티 사연 재구성".
  - Skip stories that involve minors, sexual violence, self-harm, or a named or easily identifiable person.
- Money stories: facts and numbers only. No buy or sell advice. Add "투자 권유 아님".
- On-screen cast: 로또 (narrator). 라떼 or 사랑 may add a one-line reaction ("헐...") when it fits.
- B-roll must never show a real person as if they were the people in the story. Prefer hands, backs, silhouettes, places and objects (phone chat, wedding ring, car, apartment).

## Schedule and formats (레오, 12-07, latest; overrides older lines above)
- Every day one Short, public 12:00 KST. Goal: YouTube monetization within 1–2 months.
- **Mon/Wed/Fri = 냥썰.** Story from the Nate Pann ranking (https://pann.nate.com/talk/ranking). WebFetch is blocked by robots: read it with the built-in browser tools on 레오's Mac. Lip-sync cats (wan2_7), ~55 credits. Description source: "출처: 네이트판 사연 재구성".
- **Tue/Thu/Sat/Sun = 외국썰.** A fun viral overseas post (Reddit AITA etc., found via news write-ups), retold in Korean with the background a Korean viewer needs (what the brand/site is). No lip-sync: cat stills with slow zoom/drift as the PiP clip, narration Hana `c25f78a0-714e-42af-8da3-a399cef94968` (elevenlabs) at atempo 1.3 (fast, clear diction), 라떼 reactions Cody. ~1–2 credits. Template: sandbox `~/f1`.
- Do NOT re-upload or stitch other people's reels/videos (reused content + copyright).

## Thumbnails (레오 12-07: must pop)
- `thumb2.py spec.json out.jpg`; styles `bomb` (yellow), `red` (b-roll + red), `black` (neon). `{word}` = accent colour. ≤ 6 chars per big line, 2 lines.
- Reaction cutouts (reuse, 0 credits): `~/cats/lotto_shock.png`, `lotto_judge.png`, `latte_shock.png`.
- 레오 chose: rotate bomb → red → black, log `thumb` per episode, after 2–3 weeks keep the style with the best views.
- Set via `yt_up2.py video meta ~/.sec/tok.json publishAt thumb.jpg`. Needs the 썰냥이 channel phone-verified (youtube.com/verify); otherwise it logs THUMBNAIL FAILED and the upload still stands.

## Analytics loop
- Every run: Data API views/likes/comments per video into `episodes.json` (`stats`).
- Pick topics, hooks and lengths that beat the channel median; drop what lags.
- Sunday: short weekly report to 레오 + add 1–3 bullets to "Learnings" below.

## Learnings
- (12-07) ep2 plain "is this cheating?" story judged boring by 레오: need twist/absurd stories and a sassy narrator.
- (12-13 weekly) Views stall at ~700–1,250 per Short; 99% from the Shorts feed; average viewed 77–96% but stayed-to-watch only 37–50%. The first second is the bottleneck, so chat-first openings and 35–40 s length from now on.
- (12-13) Jua lacks ①②③ and the middle dot "·" (render as □). Use "1)", commas, plain hyphens in chat text. sandbox_exec image_paths now returns frames directly: look at 4 frames before upload.

## Shorts safe zone (12-13, from 레오's phone capture)
The Shorts player crops about 45 px per side and covers: the top bar (y < 260), the like/comment/share column (x > 890 from y ≈ 1000 down) and the channel name/title (y > 1620). compose3 keeps chat bubbles inside x 80–880 from y 390, captions centred at x 480 within 790 px, and the reaction sticker above y 1600. Before upload, overlay these zones on 6 frames and look.

## Steps
1. **Topic.** Run WebSearch on today's Korean buzz (entertainment, IT/AI, society, economy). Pick one that passes the rules and was not used before (see `episodes.json`).
2. **Script.** Write 5–7 lines. Each clip must be ≤ 15 s after 1.25× speed.
3. **Voices.** Use Higgsfield `generate_audio` (text2speech_v2):
   - 로또: elevenlabs, Pixie `0178ef57-ada4-43d9-992b-8d9221045bb4`
   - 라떼: minimax, Cody `1ffcdbb3-078b-5491-959d-359e3021e917`
   - 사랑: elevenlabs, Kayla `5c615d8a-5135-539d-8ab0-497b7ceabbae`
4. **Audio processing.** In the sandbox, apply `atempo=1.25,loudnorm=I=-16:TP=-1.5`, 44.1 kHz mono mp3. Pad to at least 2 s. Upload with media_upload, then PUT with `If-None-Match: *`, then media_confirm.
5. **Animation.** Use `wan2_7`, 9:16, 720p, duration = ceil(audio). Inputs:
   - `start_image`: 로또 `b1b1065b-c159-4d33-a1b9-c43903a84cb6`, 라떼 `a7cdbb75-d507-41e3-8794-e7e70dd69709`
   - `audio_references`: the voice media
   - Submit at most 6 jobs at once.
6. **B-roll.** Run `stock_fetch.py b "<english query>" ...` with 2–3 queries that match the story.
7. **Compose.** Run `compose.py cfg.json out.mp4` (cfg format: see `examples/ep1_cfg.json`).
   - `"hook"`: the shocking first line, shown big over the b-roll for the first `hook_dur` s (default 1.6). Always set it.
   - `"chats"`: KakaoTalk-style cards, `{"chat1":{"name":"남편","msgs":[["them","..."],["me","..."]]}}`; show one with `"panel":"chat1"` on a segment. Use one for the key message moment of the story. No emoji (the fonts lack them).
   - Subtitles are timed to the voice automatically (faster-whisper word timestamps; falls back to length-proportional timing).
   - **No background music in the file** (레오 adds music from the Shorts audio picker when they want; the upload API cannot attach it).
   - Sound effects are OK, only from 레오's own library 효과음모음2, copied once to sandbox `~/sfx/<name>.wav` (index `~/sfx/index.txt`). Per segment: `"sfx":"name"` (+ `"sfx_at"` seconds) or `"sfx":[["name",0.2],...]`. Use 1–3 per Short at story beats (hook, reveal), not under every line. Missing files are skipped.
   - PiP face crop: 로또 `[360,620,420]`, 라떼 `[390,690,320]`.
   - Check 4 frames with `image_paths` before upload.
8. **Upload.** Run `yt_up2.py out.mp4 meta.json ~/.sec/tok.json <publishAt UTC, 03:00Z = 12:00 KST> thumb.jpg`.
   - The description must include: sources, "영상: Pixabay (작가명)", and "#썰냥이 #Shorts".
9. **Report.** Post the link and the publish time (KST) to 레오. Append the episode to `episodes.json`.

## Secrets (environment variables, never in git)
- `PIXABAY_API_KEY`
- `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`

These are passed to the Higgsfield sandbox on the command line only for the call that needs them. The sandbox reaches pixabay.com and googleapis; this container's network is limited.

## Budget (레오 also uses Higgsfield credits personally: never drain them)
- Schedule: Monday, Wednesday and Friday.
- Balance floor: do not run if fewer than 400 credits remain (레오 lowered it from 500 on 12-17). That reserve belongs to 레오.
- Monthly cap: 750 credits for the pipeline. Track spend in the project-memory ledger.
- Per episode: at most 60 credits.
  - Script 35–45 s. wan2_7 720p costs about 1.5 credits per second.
  - TTS is negligible.
  - Use Pixabay or Pillow graphics for b-roll, never Higgsfield video.
  - No retries unless a clip is broken.

## v3 production (2026-12-07, current)
- No lip-sync on any day. Renderer: `compose3.py cfg.json out.mp4` (template: sandbox ~/ep3v/cfg.json, ~/f2/cfg.json).
- Voices: Higgsfield `elevenlabs_v4`, `dialogue=[{text, voice_type:"preset", voice_id}]`.
  로또 = Hana c25f78a0-714e-42af-8da3-a399cef94968, 라떼 = Evan f7a46aa0-183a-5327-b554-e71d8c0071bb.
  Each line: `vnorm.sh raw.mp3 wN.mp3 1.2` (trim silence, 1.2x, gain to about -16 dB mean; loudnorm fails on short clips).
- Script, 45-60 s: hook line with the punchline in the first 3 s → setup → conflict → twist →
  best comment (comment card) → "여러분이 판결해 줘" question → 냥줄평 + "흥. 썰냥이 끝."
  No filler, concrete numbers and quotes, no "진위는…" line in the video (description only).
- Subtitles: chunked by 어절 (never split a word), break after . ! ? and commas, dependent nouns
  (수/것/거/지/뿐…) stay with the word before, short adverbs (안/못/또/딱…) stay with the word after,
  no 1-2 char orphans, long chunks wrap to two lines. Timing comes from faster-whisper word
  timestamps aligned to the script; `out.mp4.sync.json` records each line's match ratio and chunk
  start times. Check it after every render: a match below 0.6 means the voice misread the script
  (regenerate that line). `STRICT_SYNC=1` makes the render fail instead of warn.
- The sandbox has 1 CPU: a 60 s render takes about 5-6 min. Run in background.

## Layout B: KakaoTalk re-enactment (레오 picked 12-12, default from 12-13)
레오 12-11: captions looked gothic/AI-made and the story was not intriguing because it was text over stock footage.
Choices offered: A (font + motion only), B (KakaoTalk re-enactment), C (cat webtoon panels). 레오 picked **B**.

### Natural chat (레오 12-14: "대화 느낌인 건 좋은데 대화가 자연스러워야지. 이번 편은 설명글 같아")
The 12-14 field episode failed because the bubbles were summaries ("결혼 17년 차", "알고 보니, 아버지 병원 동행은 거의 아내", "아버지: 며느리가 딸보다 낫다", "1) 집값 20%는 현금으로").
- **Bubbles are messages a real person would send** in that room, in their own voice: short (mostly under 15 characters), spoken endings (~야, ~거든, ~잖아, 아니, 근데, ㅋㅋ, ...), often 2–3 short bubbles in a row instead of one long one, replies that react to the previous bubble (question → answer → comeback).
- **Facts go in 로또's narration, never in bubbles.** No labels, numbering ("1)"), colons ("아버지:"), "알고 보니", years-married notes or other narrator text in a bubble. A number appears in a bubble only the way people say it ("학원비 지금 두 배 돼").
- **`sys` only for things KakaoTalk itself shows**: a date line, "OO님이 나갔습니다", 부재중 전화. Show silence with a read message and no reply, or a `typing` bubble that stops.
- **Write the chat first**, as a real exchange between the two people, then write narration that bridges it. Narration and bubbles must not say the same sentence.
- 상식 episodes: the room is 로또 and 라떼 chatting. 로또 asks like a friend ("야 스위스 사람들 부자라며. 근데 왜 다 월세 살아?"), 라떼 answers in short casual bursts ("은행이 엄청 깐깐하거든요" / "집값 20%는 현금으로 내야 돼요"), 로또 reacts ("헐 20%?").
- **Lint before TTS:** `python3 ~/bin/chatlint.py cfg.json` (repo nyangissue/chatlint.py). Fix every ERROR (labels, numbering, colons, narrator words, fake sys notices, > 22 chars, bubble repeating the narration); WARNs are advice. The 12-14 field cfg gives 7 errors, the 12-15 Finland cfg 0.
- Self-check before TTS: read every bubble aloud. If it sounds like a caption, a summary or a slide, rewrite it.
- Example (12-14 field story, rewritten): 아내 "당신 감상 때문에 애들 학원 끊을 거야?" → 남편 "또 그 얘기야?" → 아내 "큰애 내년에 고등학생이야" / "학원비 지금 두 배 돼" → 남편 "창고 가 봤는데" / "아버지 장화가 그대로 있더라" / "몇 년만 두자" → 아내 "그래서 애들은?" → 남편 "우리 아버지 땅인데 왜 당신이 팔라 마라야" → (read, no reply) → twist bubble from 아내: "아버님 병원 누가 모시고 다녔는데" → 남편 typing...

- **Style.** `"style": "cute"` is the default in compose3. It uses the Jua font (sandbox `~/.fonts/cute/Jua-Regular.ttf`) with a plum outline. Captions pop in word by word with overshoot, and key words wobble.
- **Chat screen.** Put the story's key dialogue in chat segments (`"chat": [[side, text, on, name?], ...]`).
  - `side` is one of `them`, `me` (yellow, right), `typing` ("…" dots) or `sys` (centre notice such as "OO님이 나갔습니다").
  - `on` is the narration words at which the bubble appears, or a number from 0 to 1.
  - `cfg "chat_name"` sets the room title (for example "우리 가족 (3)"). `"chat_new"` starts a new room, and `"chat_keep"` keeps the screen showing without adding messages.
  - While the chat screen is up, the b-roll is hidden. A KakaoTalk input bar closes the chat area at y≈1130; the captions sit in the dark band below it, and the narrator sticker shrinks to the bottom-left.
- **Structure.**
  - Lines 1–2: question hook over b-roll.
  - The middle 3–4 lines: chat screen. Bubbles re-enact the quotes; end a chat beat on a `typing` bubble as a cliffhanger where the story allows.
  - Then the best comment card, the judgment question and 냥줄평 over b-roll.
- **Rules.**
  - Bubble text is our own retelling: short, natural Korean, no real names or handles.
  - Do not also use a `card` in a chat segment.
- **Rendering and QA.**
  - Render with `size:"xl"` in the background (~2–3 min).
  - For QA, upload the mp4 and run Higgsfield `video_analysis_create` (mode `glance`) with a strict QA prompt about overlaps, cut-off text, word spacing and faces. Also run the numeric caption-gap check.

## Analytics (connected 12-13)
- SUNDAY REPORT: `python3 ~/bin/weekly_report.py nyangissue/episodes.json <today>` (copy episodes.json into the sandbox first) prints markdown tables: per episode (views, likes, comments, avg view %, subs) and group averages by format, thumbnail style, layout (sticker/old, kakao, real-cat) and length. Episodes under 2 days old are left out of the comparisons. avg view % over 100 means people re-watched the loop. Paste the group tables into the weekly message in short Korean sentences, not raw.
- **Setup.** The token has the `yt-analytics.readonly` scope, and the YouTube Analytics API is enabled in the GCP project.
- **Command.** `python3 ~/bin/yt_analytics.py START END` prints, per video: views, average view duration (s), average % viewed, likes and subscribers gained. It also prints traffic sources. Data lags about 2 days.
- **Not available.** The API does not expose the Shorts "swiped away" rate.
- **Baseline (12-05..12-12).**
  - 99% of traffic comes from the Shorts feed.
  - v3 episodes are viewed 77–85% on average (mocha 82%, 애인 77%, 오빠 2억 79%); the old ep1 was 54%.
  - 365일 남편 had 96% but only 128 views, so reach is not explained by retention alone.

## First second (12-13, from Studio "stayed to watch" data)
- **Data.** In Studio, 레오 saw stayed-to-watch at 50.5% for mocha and 37.2% for 김과장. Half the feed swipes away before the story starts. Those who stay watch 77–85%. The opening frame is the bottleneck.
- **Rule.**
  - Segment 1 opens on the chat screen, and the most shocking message bubble is already visible at 0.0 s (`"chat": [[..., 0, name]]`).
  - The hook question appears in the dark band under the chat (compose3 does this automatically when segment 1 is a chat).
  - No b-roll in the first 3 s.
- **Track.** Check stayed-to-watch with 레오 once a week (the API does not expose it). The target is 60%+.

## 해외 상식·역사 format (레오 12-13: replaces ALL 외국썰 days, Tue/Thu/Sat/Sun)
- Topic bank (12-15): take the first unused topic in nyangissue/topics_sangsik.md, re-check its figures that day, mark it USED; only facts with 2 sources go in the video.
- **Topic.** A surprising fact or piece of history about another country, framed as a question a Korean viewer has never thought about.
  - Examples: "프랑스엔 왜 부자가 많을까", "일본 편의점은 왜 화장실을 빌려줄까", "스위스는 왜 전쟁을 안 할까".
  - Pick topics people search for and argue about. Use money, daily life and "알고 보니" angles; the audience is women 40+.
  - Avoid politics opinions, war gore and anything about identifiable private people.
- **Facts.** Verify every number and claim with 2 or more independent reliable sources (official statistics, major news, encyclopedias), and list them in the description.
  - If a claim cannot be verified, drop it. Never present a community post's claim as fact.
  - A community post may supply only the question.
- **Structure (35–40 s, 6 lines).**
  1. Chat-first: 로또's question as a bubble at 0.0 s (`chat_name` "로또", side `them`). The hook appears under the chat. 로또 narrates the question in a sassy tone.
  2. 라떼 answers, starting with the surprising core answer.
  3. and 4. 라떼 gives 2 concrete facts with numbers on faceless b-roll. Use a `card` `{"type":"big","text":"<number>"}` for the key number.
  5. The twist or "알고 보니" detail, plus a question for comments.
  6. 로또's 냥줄평 + "흥. 썰냥이 끝."
- **Voices.** 라떼 (Evan) does most explaining here; keep him audible (vnorm).
- **Metadata.**
  - Title: the question plus a hint of the answer.
  - Description: sources, plus "자료화면: Pixabay".
  - Hashtags: #썰냥이 #해외상식 #알고보니.

## Real-cat layout (레오 12-15: "AI 슬럽 같은 느낌이 안 들었으면", picked "셋 다 바꾸기" + voice C) — DEFAULT from 12-16
Supersedes the AI stickers, the fake Kakao screen, the stock ElevenLabs voice and the fixed 냥줄평 ending.
- cfg: `"layout": "real"`, `"end_title": ""`, `"avatars": {"라떼": "av_latte.jpg"}` (face crops of the real cats for chat partners that are cats; humans get the default letter avatar).
- Background = REAL footage of 로또/라떼 from 레오's Google Photos, in sandbox `~/cats_real/`. The talking cat's clips go in that segment's `broll` ("lotto_QDzvLQ.mp4:2"); pick offsets where the cat sits in the clear band (y 900–1300); vary clips between episodes and never reuse the same clip+offset twice in one video.
  - Good: lotto QDzvLQ (stare), TF_cAY / 8Crhl4 (eat/drink), IGBDBG (window), dvaCRp / rhPeyK (flop); latte SvGnLn (peek from box), qtiowl (drink), ztxB9D (with black cat), 4lh2Fx; sarang 7No4v5.
  - NO HUMAN FACES, EVER (레오 12-15: "손은 괜찮아, 얼굴은 절대 안 나오게. 가끔 얼굴 나오는 게 있어"): hands/arms are fine, any part of a face is not. Check every new clip with a 1 fps tile sheet (`ffmpeg -i clip -vf fps=1,scale=96:-2,tile=10x6`) over its whole length; if a face appears, either drop the clip or record a face-free range in cat_clips.json and only use offsets inside it. Also check the exact frames of the final video in QA. NEVER: lotto_lXawOs (person), lotto_2vH-B0 / lotto_cO7-Sf (sponsored ads with burned-in text), lotto_pbWReT (dancing, looks AI). Face-checked OK with hands: lotto_0nJrok (petting), latte_kIHjV4 (coffee hand), latte_N5cBT1 (landscape); lotto_uhVwDv only 0–23 s (a face shows around 25 s).
  - NO RECYCLING (레오 12-15): every daily run first adds 3–5 NEW clips from Google Photos (scroll further back / other searches: 로또, 라떼, 사랑, 고양이) to ~/cats_real and to nyangissue/cat_clips.json (name, cat, length, OK ranges, banned reason). Log clips used per episode in episodes.json; a clip is not reused within 14 days.
  - Restore if `~/cats_real` is gone: bundle https://d2ol7oe51mr4n9.cloudfront.net/user_37efSaqiy2zIA3PU4E9OIM2affR/35f102bc-76e8-48a1-bf80-8d6cae69143a.mp4 = 4-byte big-endian header length, 4 pad bytes, JSON index [[name, offset, size]], then the mp4s back to back; split with a few lines of Python.
  - More clips: built-in browser on photos.google.com, `fetch('/photo/<id>')` → first `photos.fife.usercontent.google.com/pw/...` URL, append `=m22` for 720p mp4, PUT from the page to a Higgsfield upload URL (레오 OK'd using their Google Photos 12-15). Check a contact sheet: no people, no ads.
- Voice = `seed_audio_1_5` (레오 picked C over elevenlabs_v4 and qwen): `{model, prompt:text, voice_type:"preset", voice_id, voice_style, format:"mp3"}`; 로또 Hana c25f78a0-714e-42af-8da3-a399cef94968 with style "새침하고 얄미운 20대 여자가 친구한테 수다 떨듯, 빠르고 생생하게, 감정 표현 크게"; 라떼 Evan f7a46aa0-183a-5327-b554-e71d8c0071bb with "소심하고 조용한 20대 남자, 살짝 머뭇거리지만 또박또박, 자연스러운 대화체". vnorm tempo 1.15. ~0.3 cr per line.
- Less formula: no "오늘의 냥줄평" title, no "흥. 썰냥이 끝." every time. End on a natural punchline or reaction that fits the story, varied per episode; the comment question can sit in any of the last two lines.
- Layout: bubbles float on a top shade (y 300–860), captions low (y≈1410), name tag pill shows who talks. Sample: https://d2ol7oe51mr4n9.cloudfront.net/user_37efSaqiy2zIA3PU4E9OIM2affR/c24d621b-6a60-438b-9f04-be3b63f9055d.mp4 (sandbox ~/r1/cfg.json = template).

## Loop ending (레오 picked 12-16, DEFAULT from 12-17)
- After render + QA: `python3 ~/bin/loopend.py out.mp4 final.mp4` (last 0.4 s fades into the video's own first frame, +0.2 s), upload final.mp4. The last spoken line must end at least 0.5 s before the end (compose3's end hold already does).

## Sound effects (레오 picked "이대로 쓰기" 12-16, DEFAULT from 12-17)
- Effects = 16 generic files from 레오's own folder (Desktop/Leo/자료/효과음 모음_2) in sandbox ~/sfx (pop1, pop3, swoosh1/2, whoosh, scratch, ding, tiring, pyong, crash, punch, impact, clap, snap, suspense, heartbeat).
  NOT in this public repo. If ~/sfx is missing: `mkdir -p ~/sfx && curl -sf -o /tmp/s.zip <SFX zip URL in project memory> && unzip -qj /tmp/s.zip -d ~/sfx`.
- compose3.py writes out.mp4.events.json (segment starts, bubble times). Then
  `python3 ~/bin/sfxmix.py out.mp4 sfx.mp4 cfg.json` → `python3 ~/bin/loopend.py sfx.mp4 final.mp4`; upload final.mp4.
- Defaults: pop3 on "them" bubbles, pop1 on "me" bubbles, swoosh1 on cuts, scratch when a segment starts with "근데 반전"/"반전"; -9 dB under the voice peak; ≤0.6 s each. cfg "sfx_extra": [[t, name]] adds by hand (sparingly).
- Never add meme/TV sounds (무한도전, SpongeBob, games, Kakao notification) even though the folder has them.

## Cat daily (레오 12-17: "고양이 일상 쇼츠로 전환", channel renamed 로또라떼사랑) — CURRENT DEFAULT from 12-18
- DESIGN v2 (12-27, 레오: "니가 전부 바꿔" after the analysis of 13 top cat Shorts) — DEFAULT from 12-28, overrides step 4 below:
  render with `python3 ~/bin/catdaily2.py cfg.json out.mp4` (repo nyangissue/catdaily2.py), cfg "style":"viral"
  (black frame, 2-line title white + yellow, red tag strip under the footage). Template: cfg in catdaily2.py header / ~/design/cfg_viral.json.
  * "title": [setup line, payoff line]; payoff in yellow promises the result ("~했더니", "~하면 생기는 일", "~의 최후", "~인 줄 알고 ~한 고양이").
  * "narr": 2–3 white narrator lines [t0,t1,text] telling the situation like a 집사 ("~하는데", "그때", "근데").
  * "lines": 2–4 cat lines [t0,t1,who,text,x,y], next to the speaking cat, away from other cats' heads (frame-check that second).
  * "sfx": 2–3 sound words [t0,t1,"(덥석)",x,y] on the action beat ("(쑤욱)", "???", "(휙!)"); no ·/①② in Jua text.
  * "tag": one reaction line shown the whole video ("줄 하나에 진심인 먼치킨 ㅋㅋ").
  * then sfxmix --level -14 → musicmix ... --lufs -14 → narrhook → loopend. Keep 13–17 s.
  * NARRATOR HOOK (레오 PICKED A 12-28, from 12-29): voice the FIRST narr line with Typecast Seohyeon:
    after musicmix run `python3 ~/bin/narrhook.py mus.mp4 nar.mp4 "<first narr line>요."` then loopend nar.mp4 final.mp4.
    Keep that line ≤ ~18 chars so it ends by ~3 s; it must match the first white caption. Cat voices still NOT used.
  * Description: line 1 topic sentence, line 2 comment question, line 3 "📷 인스타그램 @lotto_latte_love" (레오 12-27).
- VOCABULARY (레오 12-21): always "캣휠", never "쳇바퀴" (titles, captions, descriptions, voice lines).
Story/냥썰/해외 상식 episodes are STOPPED (old ones set private 12-17, not deleted). One Short a day, public 12:00 KST, ~0 credits.
1. Clips: real 로또/라떼/사랑 footage in ~/cats_real (add 3–5 new from Google Photos daily, method in "Real-cat layout"; newest videos first,
   레오 keeps filming so new ones appear). Human faces never (1 fps face check), hands OK. Our cats only. No clip reused within 30 days.
2. Pick: `python3 ~/bin/plan_clips.py <repo>/nyangissue/cat_clips.json <repo>/nyangissue/episodes.json` ranks unused clips:
   multi-cat first, rotate the main cat. Then `python3 ~/bin/moments.py clip.mp4` → liveliest 6–15 s windows; look at a 2 fps tile sheet of that window and write what
   REALLY happens (who moves where). Best: interaction between cats, a reaction, a fail, a funny face. LENGTH (레오 PICKED 12-25 "15초 안팎으로 줄이기"): 13–17 s, only the funniest beat,
   3–4 captions. A long 2-cat clip can make TWO episodes: plan_clips.py lists 2 non-overlapping windows; use the second one
   ≥ 4 days later with a different hook, and log both windows in episodes.json (a clip counts as used per window).
3. Script: hook from nyangissue/hooks_catdaily.md (adapt to the footage; mark USED), 4–6 inner-voice captions timed to the action,
   voices: 로또 새침 반말 공주, 라떼 소심 존댓말, 사랑 신남 엄마바라기; last caption = small reaction "(…)". No narration voice, no TTS.
   Never invent things the footage doesn't show; no people, no products/brands as the joke.
   CAT IDs (레오 12-19): 로또 = munchkin (short legs, cream/ginger + white), 라떼 = pure white, 사랑 = 카오스/tortie. Clip filename
   prefixes are NOT reliable; identify cats on the frames. 레오 12-19: "둘이 투닥투닥하는데 내용과 대사가 안 맞더라" → write each line
   from a 1 fps tile sheet of THAT exact second (who raises a paw, who backs off, who eats); a line must describe what its speaker is doing.
   Put each line next to its speaker: lines [t0,t1,who,text,x,y] (x,y = caption centre in output px above the cat's head; footage area
   y 600–1920; catdaily keeps it inside the safe zone). Narration "(…)" lines without x,y stay low centre. Example ~/ep1219v2/cfg.json.
   Clip entry [path,start,end,anchor]: optional vertical crop anchor 0=top..1=bottom (default 0.5). The band crops 1320 of 1920 px:
   check every speaking cat is IN the crop on the 6-frame strip (12-20: 사랑 below the wheel was cut off at 0.5, fixed with 1.0).
   LEARNINGS (week 12-21..12-27): the 2-cat toy series sits at a ~1.0–1.4k ceiling per episode (12-22 1,380 · 12-23 1,388 · 12-24 1,123 · 12-25 1,137 · 12-26 13 s cut 996 on day 1), so cutting to 13–15 s did not lift day-1 views but keeps avg view % high (14 s = 127%, 26 s = 61%). Four of five episodes used the same green track toy: vary the situation (new toy, new room, sleep/wake, string) before viewers tire of it; 12-27 tests a solo 로또 vs string. Google Photos: new uploads show first in /search/_tra_ (recently added; _tv_ sorts by capture date), and a fresh video's =m22 download fails for hours after upload (thumbnails work), so retry next run.
   LEARNINGS (12-18..12-24 analytics): every 2-cat clash got ~1k–1.8k views in 1–2 days; solo and a re-uploaded remake got <10.
   Short cuts loop: 14 s = 127% average viewed, 27 s = 105%, 24 s = 67%. Background music (from 12-22) made no visible difference.
   LEARNINGS (week 12-14..12-20): two cats in conflict + "A vs B" title took off (12-19 간식 로또 vs 라떼: 1,291 views in ~7 h);
   a solo/slow clip died (12-18: 6 views). Prefer 2-cat clashes. NEVER replace or hide a video without checking its current views first.
   MUSIC (레오 12-21: "귀여운 노래도 걸 수 있잖아", Envato picks "다 좋네 적당하게") — DEFAULT from 12-22: after sfxmix run
   `python3 ~/bin/musicmix.py sfx.mp4 mus.mp4 ~/music/<track>.mp3` then `loopend.py mus.mp4 final.mp4`. Tracks (licensed to 레오's Envato
   account, project 로또라떼사랑; files ONLY in sandbox ~/music, never in this public repo): sneakycat, sneakypets (sneaking/stealing/
   takeover), pizzicato, funnycats (clash, 투닥투닥), playful, playfulfun (play, zoomies), whimsical (sleepy, cute, slow). Don't repeat the
   previous day's track; log "music" in episodes.json. If ~/music is gone, re-license is NOT needed: ask in the thread (files are in 레오's
   Envato downloads). Old "no baked-in music" rule (12-06) is replaced.
   SPLIT-SCREEN VS (레오 PICKED 12-21 13:15 KST "두 냥이 없는 날만 사용"): if no unused multi-cat clip, pair two SOLO clips of
   different cats doing the same kind of thing (drinking, boxes, napping) into top/bottom panes, title "<상황> / A vs B":
   ffmpeg -i top.mp4 -i bottom.mp4 -filter_complex "[0:v]scale=1080:-2,crop=1080:658:0:(ih-oh)*AY,setsar=1[a];[1:v]scale=1080:-2,crop=1080:658:0:(ih-oh)*BY,setsar=1[b];color=white:1080x4[l];[a][l][b]vstack=3,fps=30,format=yuv420p[v];[0:a][1:a]amix=2:duration=shortest[aa]" -map "[v]" -map "[aa]" -t <shorter> vs.mp4
   → catdaily clip [vs.mp4,0,len]. Top cat's captions y ≈ 700, bottom cat's y ≈ 1300 (top of its pane, never over a face). Check BOTH panes
   at 2 fps for people/brands (12-21: a person showed through a tunnel). Example ~/dev/vs/cfg2.json (media 497b7d30). Real 2-cat footage always first.
4. LAYOUT = "band" (레오 PICKED 12-17 17:07 KST, from reference channels 낚시터 / Fanu Gaming): black band on top with a
   2-line title, line 1 white = situation, line 2 lime = the punchline/cat ("배 보여주면 친해질 줄" / "알았던 소심남 라떼"),
   each ≤ 14 chars; title font Maplestory Bold (레오's pick; ~/.fonts/MaplestoryBold.otf, if missing:
   curl -sfL https://brand.nexon.com/resources/NEXON_Maplestory.zip, unzip, copy "OTF/Maplestory OTF Bold.otf"), small captions
   (Jua 58) low in the footage so they don't cover the cats (레오: big captions "가린다"). Sample 2: media 5597cf48, ~/dev/band.
   cfg {layout:"band", title:[l1,l2], hook, clips:[[path,start,end]], speakers, lines:[[t0,t1,who,text]]} → `python3 ~/bin/catdaily.py cfg.json out.mp4`
   → `python3 ~/bin/sfxmix.py out.mp4 sfx.mp4 cfg.json --level -14` → `python3 ~/bin/loopend.py sfx.mp4 final.mp4`.
   QA: 6-frame strip (captions readable, nothing in Shorts zones, no faces). Cat's own sound stays (it's the charm); no music.
5. Upload (meta.json "synthetic": false: real footage, no AI label; 12-18): yt_up2.py final.mp4 meta.json ~/.sec/tok.json <03:00Z today> thumb.jpg (thumb = out.mp4.thumb.jpg that catdaily.py writes: sharpest still frame + the band title; look at it, set cfg thumb_t to override).
   Title ≤ 30 chars = the hook (+ cat name if not in it) + #로또라떼사랑 #고양이. Description: 1 plain sentence of what happens,
   a comment question ("여러분 고양이도 이래요?"), 3–5 hashtags. First comment at 12:05 KST via send_later + yt_comment.py (casual, cat voice).
6. Log in episodes.json: format "cat daily", layout "band", situation (short label, e.g. 친해지기 실패, 밥 시간, 캣휠), clips+ranges, hook, length, thumb; stats daily. Sample 1 (12-17, media 417d5d4b,
   sandbox ~/cd1) = template.

## QA helper (12-15): `python3 ~/bin/safezone.py out.mp4 qa`
- compose3 writes `out.mp4.zones.json` while rendering (opaque overlay pixels inside the Shorts zones, every 0.5 s; exact, not fooled by the background video).
- safezone.py → `qa/zones.jpg` (6 frames, red zones, cyan boxes around hits) and `qa/faces_N.jpg` (1 fps tile sheets of the whole video). Look at both with sandbox_exec image_paths. Exit code 1 = text inside a zone → fix and re-render. Any human face on the sheets → recut.

## Titles and descriptions (BACKLOG #7, 12-16; 레오 PICKED A "짧게 + 해시태그 2개" — DEFAULT from 12-17)
- Why it matters little: 99% of our views come from the Shorts feed, only ~1.5% from search. The title mostly shows as one line at the bottom of the player, cut off at ~40 characters on mobile (vidIQ).
- Data: trending Shorts titles cluster at 20–40 characters without hashtags (TunePocket, 10k+ Shorts). Korean Shorts with fewer hashtags don't get fewer views; median 5, #shorts in only ~17% (SocialCrawl, 452 KR Shorts, correlation only).
- RULE: title ≤ 30 Korean characters before hashtags, the hook word first (e.g. "단톡에 선물 리스트 올린 새언니"), then 2 hashtags max (#썰냥이 + one topic tag), drop "#shorts" (vertical ≤ 3 min is detected as a Short anyway). Description line 1 = one plain searchable sentence with the topic words; the comment question on line 2; 3–5 hashtags at the end; tags list unchanged.
- Sources: https://vidiq.com/blog/post/youtube-shorts-titles/ , https://www.tunepocket.com/youtube-shorts-video-titles/ , https://www.socialcrawl.dev/ko/blog/youtube-shorts-hashtag-count-views
