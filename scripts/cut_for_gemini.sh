#!/usr/bin/env bash
# Copies of a review cut that Gemini can open: its Drive reader stops at 10 MB (22 DEC 2026: a 186 MB cut came back as a QUESTION).
#   scripts/cut_for_gemini.sh CUT.mp4 OUTDIR [parts 8] [times in s: 19,45.2,...] About 5 min: run it in the background.
# With times: motion_slow.mp4 = 1.2 s round each time, eight times slower (its reader may see only about a frame a second, so real motion hides from it).
# whole_360p.mp4 = the full film in one file, to feel the flow; part_N_from_MMSS.mp4 = sharp 720p parts, to check details; sound_full.mp3 = the mix.
# Every file stays under 9.5 MB. Then: gemini_handoff.sh push|reply ... --attach OUTDIR/* (its times start at 0 in each part).
set -euo pipefail
cut=$1; out=$2; n=${3:-8}; mkdir -p "$out"; [[ -z $(ls -A "$out") ]] || { echo "$out is not empty" >&2; exit 2; }
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$cut")
enc() {  # start length height fps audio_kbps file
  local v; v=$(python3 -c "print(int(9.2e6*8/$2/1000*0.97-$5))")
  local log; log=$(mktemp -d)
  for p in 1 2; do ffmpeg -v error -y -ss "$1" -t "$2" -i "$cut" -vf "scale=-2:$3,fps=$4" -c:v libx264 -preset fast -threads 2 -b:v "${v}k" \
    -pass $p -passlogfile "$log/p" $([[ $p == 1 ]] && echo "-an -f null /dev/null" || echo "-c:a aac -ac 2 -b:a ${5}k -movflags +faststart $6"); done
  rm -r "$log"
}
enc 0 "$dur" 360 24 48 "$out/whole_360p.mp4" &
for i in $(seq 0 $((n-1))); do
  read -r s l tag < <(python3 -c "d=$dur/$n; s=$i*d; print(round(s,3), round(d,3), '%02d%02d' % (s//60, s%60))")
  enc "$s" "$l" 720 30 96 "$out/part_$((i+1))_from_$tag.mp4" &
  (( $(jobs -rp | wc -l) < 3 )) || wait -n
done
ffmpeg -v error -y -i "$cut" -vn -b:a 128k "$out/sound_full.mp3" &
if [[ -n ${4:-} ]]; then
  sel=$(python3 -c "import sys; print('+'.join(f'between(t,{max(0,float(x)-.6):.2f},{float(x)+.6:.2f})' for x in sys.argv[1].split(',')))" "$4")
  ffmpeg -v error -y -copyts -i "$cut" -an -vf "select='$sel',drawtext=text='film time %{pts\:hms}':x=20:y=20:fontsize=30:fontcolor=white:box=1:boxcolor=black@0.6,setpts=N/7.5/TB,scale=-2:480,fps=15" -c:v libx264 -preset fast -crf 27 -maxrate 500k -bufsize 1M "$out/motion_slow.mp4" &
fi
wait
for f in "$out"/*.mp[34]; do s=$(stat -c %s "$f"); echo "$(basename "$f") $((s/1000)) kB"; (( s < 9900000 )) || { echo "too big: $f" >&2; exit 1; }; done
