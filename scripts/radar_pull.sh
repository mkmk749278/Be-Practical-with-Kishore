#!/usr/bin/env bash
# Read the Opportunity Radar that Gemini updates every morning (Drive Creator/Radar/, PLAYBOOK §2): every session
# starts with it, after bridge_inbox.sh. Copies it to projects/radar/ (a Google Doc comes as plain text) and prints
# the board and the newest entry. Commit the copy so the repo keeps its history.
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
TMP=$(mktemp -d)
RCLONE_DRIVE_EXPORT_FORMATS=txt "$ROOT/scripts/gdrive_pull.sh" Radar "$TMP" >/dev/null
f=$(ls -t "$TMP"/radar.* 2>/dev/null | head -1) || true
[[ -n ${f:-} ]] || { echo "no radar file in Drive Creator/Radar/ yet" >&2; exit 4; }
cp "$f" "$ROOT/projects/radar/radar.md"
awk '/^## The Opportunity Board/{p=1} /^## Claude.s notes/{p=0} p' "$ROOT/projects/radar/radar.md"
awk '/^## Daily log/{p=1;n=0} p{print; if(++n>45) exit}' "$ROOT/projects/radar/radar.md"
