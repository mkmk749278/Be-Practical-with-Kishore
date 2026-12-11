#!/usr/bin/env bash
# The Opportunity Radar on Drive: My Drive/Radar/ (its own top-level folder, outside Creator; owner, 12 DEC 2026).
#   radar.md         Gemini's Google Doc, updated every morning. Sections marked by lines:
#                    "=== COMMON ===" (read by every repo) and "=== PROJECT: <name> ===" (one per project)
#   where_we_are.md  Claude's file, same sections: each project's state, scorecard and Claude's notes
#   scorecard.csv    our channels' numbers, one row per channel per day (scripts/portfolio_status.py)
#
#   scripts/radar.sh pull ["<project>"]   copy all three to projects/radar/, print COMMON + that project's sections
#                                         (default "Be Practical with Kishore")
#   scripts/radar.sh push                 upload where_we_are.md and scorecard.csv (never a file named radar.md:
#                                         it would sit beside Gemini's Doc under the same name)
# Every repo's session: pull with its own project name at the start; push after adding its notes.
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
cmd=${1:?pull or push}; PROJECT=${2:-Be Practical with Kishore}
RC=$(ls "$ROOT"/.cache/rclone/*/rclone 2>/dev/null | head -1)
[[ -x ${RC:-} ]] || { "$ROOT/scripts/gdrive_ls.sh" "" >/dev/null 2>&1 || true; RC=$(ls "$ROOT"/.cache/rclone/*/rclone | head -1); }
TOKEN=$(sed -n '/^TOKEN=\$(python3/,/^)$/p' "$ROOT/scripts/gdrive_pull.sh" | sed '1s/^TOKEN=\$(//;$d' | bash)
export RCLONE_CONFIG_GD_TYPE=drive RCLONE_CONFIG_GD_SCOPE=drive RCLONE_CONFIG_GD_TOKEN="$TOKEN" RCLONE_CONFIG=/dev/null
export RCLONE_CONFIG_GD_ROOT_FOLDER_ID=root RCLONE_DRIVE_CLIENT_ID=${GDRIVE_CLIENT_ID:-} RCLONE_DRIVE_CLIENT_SECRET=${GDRIVE_CLIENT_SECRET:-}
D="$ROOT/projects/radar"; mkdir -p "$D"
section() {  # print the COMMON section and the named project's section of a file
  awk -v p="$PROJECT" '
    /^=== COMMON ===/ {on=1; print; next}
    /^=== PROJECT: / {on=(index($0, p) > 0); if (on) print; next}
    on' "$1"
}
case $cmd in
  pull)
    TMP=$(mktemp -d)
    "$RC" copy --drive-export-formats txt gd:Radar "$TMP" 2>/dev/null
    f=$(ls "$TMP"/radar.md.txt "$TMP"/radar.txt 2>/dev/null | head -1) || true
    [[ -n ${f:-} ]] && sed 's/^\xEF\xBB\xBF//' "$f" > "$D/radar.md"
    for x in where_we_are.md scorecard.csv; do [[ -f $TMP/$x ]] && cp "$TMP/$x" "$D/$x"; done
    echo "##### RADAR (Gemini) · COMMON + $PROJECT"; if [[ -f $D/radar.md ]]; then
      if grep -q '^=== COMMON ===' "$D/radar.md"; then section "$D/radar.md" | head -150
      else head -120 "$D/radar.md"; echo "(radar not yet in sections: whole top shown)"; fi
    fi
    echo; echo "##### WHERE WE ARE (Claude) · COMMON + $PROJECT"; section "$D/where_we_are.md"
    echo; echo "##### SCORECARD, last 14 rows"; tail -14 "$D/scorecard.csv" ;;
  push)
    "$RC" copyto "$D/where_we_are.md" gd:Radar/where_we_are.md
    [[ -f $D/scorecard.csv ]] && "$RC" copyto "$D/scorecard.csv" gd:Radar/scorecard.csv
    "$RC" lsf gd:Radar ;;
  *) echo "pull or push" >&2; exit 2 ;;
esac
