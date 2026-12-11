#!/usr/bin/env bash
# Read the Opportunity Radar (Drive Creator/Radar/, PLAYBOOK §2): every session starts with it, after bridge_inbox.sh.
#   radar.md         Gemini's Google Doc, updated every morning: the Opportunity Board and the daily log
#   where_we_are.md  Claude's file: every project's state and Claude's notes (refresh with portfolio_status.py,
#                    then upload_gdrive.sh --sub Radar projects/radar/where_we_are.md). Never upload a file named
#                    radar.md: it would sit beside Gemini's Doc under the same name.
# Copies both to projects/radar/ and prints the board and the newest entry. Commit the copies.
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
TMP=$(mktemp -d)
RCLONE_DRIVE_EXPORT_FORMATS=txt "$ROOT/scripts/gdrive_pull.sh" Radar "$TMP" >/dev/null
f=$(ls "$TMP"/radar.md.txt "$TMP"/radar.md 2>/dev/null | head -1) || true
[[ -n ${f:-} ]] || { echo "no radar in Drive Creator/Radar/ yet" >&2; exit 4; }
sed 's/^\xEF\xBB\xBF//' "$f" > "$ROOT/projects/radar/radar.md"
[[ -f $TMP/where_we_are.md ]] && cp "$TMP/where_we_are.md" "$ROOT/projects/radar/where_we_are.md"
awk '/^The Opportunity Board|^## The Opportunity Board/{p=1} /^Claude.s notes|^## Claude.s notes/{p=0} p' "$ROOT/projects/radar/radar.md"
awk '/^Daily log|^## Daily log/{p=1;n=0} p{print; if(++n>45) exit}' "$ROOT/projects/radar/radar.md"
