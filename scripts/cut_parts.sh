#!/usr/bin/env bash
# parts.sh CUT OUTDIR: whole film in 360p + ten 720p parts + sound, each under 9.5 MB (Gemini's Drive reader stops at 10 MB)
V=$1; O=$2; mkdir -p "$O"; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$V"); N=10
ffmpeg -v error -y -i "$V" -vf "scale=640:360,fps=24" -c:v libx264 -preset veryfast -b:v 118k -maxrate 180k -bufsize 700k -c:a aac -b:a 40k -ac 1 -movflags +faststart "$O/whole_360p.mp4" &
ffmpeg -v error -y -i "$V" -vn -c:a libmp3lame -b:a 128k "$O/sound_full.mp3" &
for k in $(seq 0 $((N-1))); do s=$(python3 -c "print($D*$k/$N)"); l=$(python3 -c "print($D/$N)"); t=$(python3 -c "x=int($D*$k/$N);print(f'{x//60:02d}{x%60:02d}')")
 ffmpeg -v error -y -threads 2 -ss $s -i "$V" -t $l -vf fps=30 -c:v libx264 -preset veryfast -b:v 1350k -maxrate 1500k -bufsize 2000k -c:a aac -b:a 96k "$O/part_$((k+1))_from_$t.mp4" & [ $((k%3)) = 2 ] && wait; done; wait; ls -la "$O" | awk '{print $5,$9}'
