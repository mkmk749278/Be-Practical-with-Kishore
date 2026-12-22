#!/usr/bin/env bash
# List a folder in the owner's Drive "Creator" folder, recursively to depth 2 (PLAYBOOK §14.1).
#
# Usage: scripts/gdrive_ls.sh English/<slug>
set -euo pipefail
DST="${1:-}"
ROOT=$(cd "$(dirname "$0")/.." && pwd)
RCLONE_VER=v1.71.1
CACHE="$ROOT/.cache/rclone"
FOLDER_ID=${GDRIVE_CREATOR_FOLDER_ID:-1NOCNjqPX5dOzKpp71oyEIIj0xoF-W68M}
[[ -n ${GDRIVE_RCLONE_TOKEN:-} ]] || { echo "GDRIVE_RCLONE_TOKEN is not set" >&2; exit 3; }
RCLONE="$CACHE/rclone-$RCLONE_VER-linux-amd64/rclone"
[[ -n ${GDRIVE_CLIENT_ID:-} ]] && export RCLONE_DRIVE_CLIENT_ID=$GDRIVE_CLIENT_ID RCLONE_DRIVE_CLIENT_SECRET=${GDRIVE_CLIENT_SECRET:-}
if [[ ! -x $RCLONE ]]; then
  mkdir -p "$CACHE"
  curl -sSL -m 300 -o "$CACHE/rclone.zip" "https://downloads.rclone.org/$RCLONE_VER/rclone-$RCLONE_VER-linux-amd64.zip"
  (cd "$CACHE" && unzip -q -o rclone.zip && rm rclone.zip)
fi
TOKEN=$(python3 - <<'PY'
import json, os, re
t = os.environ["GDRIVE_RCLONE_TOKEN"].strip()
try:
    json.loads(t); print(t)
except ValueError:
    rt = re.search(r'refresh_token"?\s*:\s*"?([^",}\s]+)', t)
    at = re.match(r'[{\s"]*(?:access_token"?\s*:\s*"?)?(ya29[^",}\s]*)', t)
    if not rt:
        raise SystemExit("GDRIVE_RCLONE_TOKEN has no refresh_token; run rclone authorize again")
    print(json.dumps({"access_token": at.group(1) if at else "", "token_type": "Bearer",
                      "refresh_token": rt.group(1), "expiry": "2000-01-01T00:00:00Z"}))
PY
)
export RCLONE_CONFIG_GD_TYPE=drive RCLONE_CONFIG_GD_SCOPE=drive RCLONE_CONFIG_GD_TOKEN="$TOKEN"
export RCLONE_CONFIG_GD_ROOT_FOLDER_ID="$FOLDER_ID" RCLONE_CONFIG=/dev/null
"$RCLONE" lsf --max-depth 2 "gd:$DST"
