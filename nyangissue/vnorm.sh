#!/bin/bash
# vnorm.sh in.mp3 out.mp3 [tempo]  trim silence, tempo, normalize to ~-16 dB mean (works on short clips)
in=$1; out=$2; tp=${3:-1.0}
ffmpeg -nostdin -y -loglevel error -i "$in" -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,atempo=$tp" -ar 44100 -ac 1 /tmp/_vn.wav
m=$(ffmpeg -nostdin -i /tmp/_vn.wav -af volumedetect -f null - 2>&1 | sed -n 's/.*mean_volume: \(-*[0-9.]*\) dB/\1/p')
mx=$(ffmpeg -nostdin -i /tmp/_vn.wav -af volumedetect -f null - 2>&1 | sed -n 's/.*max_volume: \(-*[0-9.]*\) dB/\1/p')
g=$(python3 -c "print(min(-16-($m), -1-($mx)))")
ffmpeg -nostdin -y -loglevel error -i /tmp/_vn.wav -af "volume=${g}dB" -ar 44100 -ac 1 "$out"
