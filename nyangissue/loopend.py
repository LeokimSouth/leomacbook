# usage: loopend.py in.mp4 out.mp4 [fade=0.4]
# Rewatch loop: the last `fade` seconds cross-fade into the video's own first frame, so when the
# Shorts player restarts, the cut is invisible and the opening bubble/hook is already on screen.
import subprocess, sys, json
src, dst = sys.argv[1], sys.argv[2]
fade = float(sys.argv[3]) if len(sys.argv) > 3 else 0.4
dur = float(json.loads(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'json', src]))['format']['duration'])
tail = 0.2  # extra length added to the video
fc = (f"[0:v]trim=0:{1/30:.4f},setpts=PTS-STARTPTS,loop=loop=-1:size=1,trim=0:{fade + tail:.3f},setpts=PTS-STARTPTS,fps=30,format=yuv420p[first];"
      f"[0:v]fps=30,format=yuv420p[main];"
      f"[main][first]xfade=transition=fade:duration={fade}:offset={dur - fade:.3f}[v];"
      f"[0:a]apad=pad_dur={tail}[a]")
subprocess.check_call(['ffmpeg', '-v', 'error', '-y', '-i', src, '-filter_complex', fc, '-map', '[v]', '-map', '[a]',
                       '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', dst])
print(json.dumps({'out': dst, 'dur': round(dur + tail, 2), 'fade': fade}))
