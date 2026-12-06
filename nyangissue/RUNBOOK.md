# 냥이슈 Shorts: automatic episode runbook

A scheduled Claude session follows this file end to end. No step waits for 레오.

## Rules
- One issue per Short, 45–60 s, Korean. The goal is to inform. Buzzy topics are fine.
- Politics: facts only, no opinions or side-taking.
- Skip these topics: sex crimes, violent crime, ongoing defamation trials, and gossip about real identifiable private people.
- Never use broadcast footage or press photos. B-roll comes from Pixabay (stock_fetch.py) only, with credit in the description. If no fitting clip exists, generate a neutral b-roll clip with Higgsfield (no real people, logos or broadcast look) and mark it "AI 생성 자료화면".
- Cast: 로또 hosts (female, prickly princess). 라떼 explains numbers (male, timid and quiet). 사랑 appears only if the topic fits.
- No forced gags.
- Ending (signature), spoken by 로또: "오늘의 냥줄평!", then one catty cat-POV joke, then "흥. 냥이슈 끝." 라떼 may optionally add "...맞는 말이에요".
- Channel name: 냥이슈. In TTS text, write it as "냥잇슈".
- Every fact must be checked against at least 2 sources dated within the last 7 days. Put the source in `cfg.source` and in the description.

## Audience and lineup (레오, 12-06)
- Target audience: women 40+.
- Tone: juicy, provocative hooks. Lead with the shock in the first 2 seconds.
- Weekly lineup:
  - **Mon: 연애·결혼 사연.** Spicy stories going viral on Nate Pann, Blind and similar sites: cheating, in-laws, money fights between couples, office romance. Favor 남편 이야기 (husband stories) and relatable stories 40+ women nod along to: housework, the husband's family, a husband's secret money, reaching for empathy ("우리 집 얘기 같다"). End with a question that invites comments, e.g. "여러분이라면?".
  - **Wed: 돈 이야기.** Real-estate and stock issues: price records, 청약 frenzy, a stock surge or crash, controversies.
  - **Fri: 그 주 최고 화제 이슈.** Entertainment, society or AI, whichever is the week's biggest.
- Community-story rules:
  - Retell in our own words. Never copy the post's sentences. Use at most one short quoted phrase.
  - Change or omit any detail that could identify a person: names, company, region, age plus job.
  - Always frame it as unverified: "온라인 커뮤니티에 올라온 사연이에요" / "글쓴이 주장에 따르면".
  - Credit the platform only, without links to the post: "출처: 온라인 커뮤니티(네이트판) 사연 재구성".
  - Skip stories that involve minors, sexual violence, self-harm, or a named or easily identifiable person.
- Money rules:
  - Facts and numbers with sources only. No buy or sell advice, no price predictions.
  - Add "투자 권유 아님" in the description and as a small on-screen note.
- 사랑 (the mom's-girl cat) may join relationship stories as the "공감 리액션" voice when it fits. 로또 delivers the 냥줄평.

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
   - PiP face crop: 로또 `[360,620,420]`, 라떼 `[390,690,320]`.
   - Check 4 frames with `image_paths` before upload.
8. **Upload.** Run `yt_upload.py out.mp4 meta.json 3`. The Short goes public 3 h later.
   - The description must include: sources, "영상: Pixabay (작가명)", and "#냥이슈 #Shorts".
9. **Report.** Post the link and the publish time (KST) to 레오. Append the episode to `episodes.json`.

## Secrets (environment variables, never in git)
- `PIXABAY_API_KEY`
- `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN`

These are passed to the Higgsfield sandbox on the command line only for the call that needs them. The sandbox reaches pixabay.com and googleapis; this container's network is limited.

## Budget (레오 also uses Higgsfield credits personally: never drain them)
- Schedule: Monday, Wednesday and Friday.
- Balance floor: do not run if fewer than 500 credits remain. That reserve belongs to 레오.
- Monthly cap: 750 credits for the pipeline. Track spend in the project-memory ledger.
- Per episode: at most 60 credits.
  - Script 35–45 s. wan2_7 720p costs about 1.5 credits per second.
  - TTS is negligible.
  - Use Pixabay or Pillow graphics for b-roll, never Higgsfield video.
  - No retries unless a clip is broken.
