#!/usr/bin/env bash
# Hero frames (Drive Creator/English/<slug>/renders/<shot>/<shot>_NNNNN.png) → assets/media/clips/hero_<shot>.mp4,
# 1920×1080, 60 fps: frames rendered at step 2 are motion-interpolated to 60 fps (PLAYBOOK §10.3), step 1 plays as is.
#   tools/hero_frames_to_clip.sh <slug> <shot> <step>
set -euo pipefail
slug=$1 shot=$2 step=$3
ROOT=$(cd "$(dirname "$0")/.." && pwd)
src="$ROOT/projects/$slug/assets/renders/$shot"; mkdir -p "$src" "$ROOT/projects/$slug/assets/media/clips"
V=v1.71.1; RC="$ROOT/.cache/rclone/rclone-$V-linux-amd64/rclone"
TOKEN=$(python3 -c 'import json,os,re;t=os.environ["GDRIVE_RCLONE_TOKEN"].strip()
try: json.loads(t); print(t)
except ValueError:
  rt=re.search(r"refresh_token\"?\s*:\s*\"?([^\",}\s]+)",t); print(json.dumps({"access_token":"","token_type":"Bearer","refresh_token":rt.group(1),"expiry":"2000-01-01T00:00:00Z"}))')
export RCLONE_CONFIG=/dev/null RCLONE_CONFIG_GD_TYPE=drive RCLONE_CONFIG_GD_SCOPE=drive RCLONE_CONFIG_GD_TOKEN="$TOKEN" \
  RCLONE_CONFIG_GD_ROOT_FOLDER_ID=1NOCNjqPX5dOzKpp71oyEIIj0xoF-W68M
[[ -n ${GDRIVE_CLIENT_ID:-} ]] && export RCLONE_DRIVE_CLIENT_ID=$GDRIVE_CLIENT_ID RCLONE_DRIVE_CLIENT_SECRET=${GDRIVE_CLIENT_SECRET:-}
"$RC" copy "gd:English/$slug/renders/$shot" "$src" --transfers 8
n=$(ls "$src"/*.png | wc -l); echo "$shot: $n frames"
fps=$(( 60 / step ))
vf="scale=1920:1080:flags=lanczos,format=yuv420p"
[ "$step" -gt 1 ] && vf="scale=1920:1080:flags=lanczos,minterpolate=fps=60:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1,format=yuv420p"
ffmpeg -v error -y -framerate $fps -pattern_type glob -i "$src/*.png" -vf "$vf" -c:v libx264 -crf 17 -maxrate 16M \
  -bufsize 32M -movflags +faststart "$ROOT/projects/$slug/assets/media/clips/hero_$shot.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$ROOT/projects/$slug/assets/media/clips/hero_$shot.mp4"
