# 썰냥이 improvement backlog (worked by the weekday 2-hour runs, from 12-15)
Each run: take the FIRST unchecked item, do it (or the next sensible slice of it), tick it with a one-line result, commit + push.
Budget per run: ≤ 5 Higgsfield credits, no more than one test render. Stop if balance < 400 (floor lowered 12-17) or month ledger ≥ 750.
Never touch the daily episode pipeline's live uploads; test in a separate sandbox dir (~/dev/...).
Items that change what viewers see, cost more, or post anything public: show 레오 a sample first and wait for a pick.

## Queue (12-17: 레오 switched to CAT DAILY-LIFE Shorts; story/상식 items below are history)
- [ ] 11. Moment finder: `~/bin/moments.py clip.mp4` scores motion per second (frame diff) and prints the 2–3 liveliest 6–15 s windows, so daily runs pick the funny part of a new clip without watching all of it. No credits.
- [ ] 12. Rename kit (after 레오 picks the name): new banner + channel description/keywords via API, old story/상식 Shorts set PRIVATE (not deleted, ~/bin/yt_private.py), step-by-step for 레오 to change title + handle in Studio.
- [ ] 13. RUNBOOK "Cat daily" section + daily prompt (only after 레오 OKs sample 1, media 417d5d4b): clip choice, caption voice per cat (로또 prickly princess, 라떼 timid, 사랑 energetic mom's girl), 12–25 s, hook line, title rule, loop, first comment.
- [ ] 14. Title/hook bank for cat daily: 30 hook lines tied to recurring situations (밥 시간, 엄마 퇴근, 쳇바퀴 사랑, 라떼 소심함, 로또 공주병) so captions vary.

- [x] 1. `~/bin/chatlint.py cfg.json`: flags unnatural bubbles (labels, "1)", colons, "알고 보니", > 22 chars, bubble text repeated in narration, sys bubbles that aren't real Kakao notices). Run it in the daily pipeline before TTS (add to RUNBOOK + daily prompt).
- [x] 2. `~/bin/safezone.py out.mp4`: automate the 6-frame red-zone overlay + a pixel check that reports any non-background text pixels inside the zones; use in the daily QA.
- [x] 3. (superseded 12-15 by the real-cat layout: real face avatars done; fake Kakao screen dropped) Kakao realism in compose3: real-looking profile pictures (cat faces for 로또/라떼, plain avatar for people), small timestamps and the yellow unread "1" that disappears, date divider. One test render, show 레오 a frame.
- [-] 4. (DROPPED 12-17: story/상식 format stopped) First-second test: compare current opening against a bigger first bubble with a short zoom/shake and a notification-ping style pop. Sample for 레오.
- [x] 5. 해외 상식 topic bank (15/15 done): 15 vetted topics (question, twist, 2+ sources each) in nyangissue/topics_sangsik.md so daily runs don't research from zero.
- [x] 6. Weekly analytics script: compare 냥썰 vs 상식, thumbnail styles, length and hook type from episodes.json + yt_analytics; output the Sunday report table.
- [x] 7. Titles/description SEO pass (12-16; 레오 picked A: short titles): research what Korean Shorts in these niches use (title length, question form, hashtags); update meta templates.
- [x] 8. Pinned comment with the judgment question via API (needs 레오's OK before any public post). 12-16: nyangissue/yt_comment.py ready (dry run by default, --post posts). The Data API has no pin method, so it can only be the channel's own first comment, not pinned. 레오 PICKED "매 편 첫 댓글 달기" 12-16 13:54 KST. First post failed 403 insufficient scopes: needs youtube.force-ssl → re-auth link sent to 레오 (scopes youtube youtube.upload yt-analytics.readonly youtube.force-ssl); after exchange, keep old token as tok_backup_1216.json.
- [x] 9. Ending (12-16: nyangissue/loopend.py; 레오 PICKED "루프 엔딩 쓰기", default from 12-17): test a 1-second end card that loops back to the opening (rewatch loop) instead of the static 냥줄평 card.
- [x] 10. SFX from 레오's folder "효과음모음2" once it's reachable (ask once if still missing). 12-16: still not under 숨고 (only client-project 효과음 folders under 윤승재 고객님/, not ours to use); asked 레오 once more. Found at /Users/leokim/Desktop/Leo/자료/효과음 모음_2; 16 generic effects in sandbox ~/sfx; sfxmix.py + compose3_events.py (sandbox only) made a sample (pop/swoosh/scratch). Done 12-16: 레오 PICKED "이대로 쓰기"; default from 12-17 (RUNBOOK "Sound effects").

## Done
- 12-15 #1 chatlint.py done: catches 7 errors in the 12-14 field cfg, 0 in the 12-15 Finland cfg; in RUNBOOK and the daily task (run before TTS).
- 12-15 #2 safezone.py done: compose3 now writes out.mp4.zones.json (exact overlay-pixel check every 0.5 s); `python3 ~/bin/safezone.py out.mp4 qa` makes qa/zones.jpg (red zones, cyan boxes on hits) + qa/faces_N.jpg (1 fps sheets for the no-face rule), exit 1 on hits. First run caught 2 real bugs in the real-cat layout (top bubble sliding under the Shorts top bar at 12–14 s / 22–24 s / 37–43 s; hook 14 px into the right column at 0 s), both fixed.
- 12-15 #5 slice 1: nyangissue/topics_sangsik.md with 5 vetted topics (Singapore gum, Norway public tax lists, Swiss bunkers, Denmark name list, Germany Sunday closing), each fact marked 2-source or 1-source with URLs. #3 superseded by the real-cat layout; #4 deferred until real-cat stats exist.
- 12-15 #5 slice 2: topics 6–10 added (Japan 20-second train apology, Venice day-tripper fee, Bhutan SDF, Iceland Naming Committee, Dubai police supercars), each with 2+ sources; single-source items marked ✔ (e.g. Bhutan's 2029 extension).
- 12-15 #5 done: topics 11–15 added (Finland saunas, Iceland's last McDonald's burger, Australia $20 non-voting penalty, Okinoshima men-only island, Dutch bikes > people). Bank now 15 topics ≈ 3.5 weeks of 상식 days.
- 12-16 #6 done: nyangissue/weekly_report.py (also ~/bin, md5 849c2502): per-episode + by format/thumbnail/layout/length tables from Data + Analytics API. First run: 냥썰 1,104 avg views / 66% viewed, 상식 1,028 / 68%, 외국썰 795 / 93%; kakao layout 59% viewed vs old sticker 87% (the shorter kakao videos lose people faster); thumbnails red 1,112 > bomb 1,104 > black 594. In RUNBOOK Analytics.
- 12-16 #7 done: researched Shorts title data (20–40 chars typical, mobile cuts ~40); 레오 picked A (11:17 KST, after first tapping "keep"): title ≤ 30 chars, hook word first, #썰냥이 + 1 topic tag, no #shorts. In RUNBOOK and the daily prompt.
- 12-16 #8 done: 레오 re-authorized with youtube.force-ssl (old token kept as tok_backup_1216.json); first channel comment posted on JcmkqhyGmPw (id Ugy1GfY-4KGI4l-pVWJ4AaABAg). Daily prompt: send_later 12:05 KST → yt_comment.py --post.
- 12-16 #9 done: loopend.py cross-fades the last 0.4 s into frame 0 (+0.2 s); 레오 picked it; daily prompt renders out.mp4 → loopend → final.mp4 for upload.
