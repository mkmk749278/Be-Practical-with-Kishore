#!/usr/bin/env bash
# ffmpeg and ffprobe on a GitHub runner, into /usr/local/bin. Pinned PyPI and npm packages first: apt's mirrors hung or
# failed on two renders on 22 DEC 2026 (tejas-radar r02, r04); apt is the fallback. Fails loudly if neither gives a working pair.
set -uo pipefail
B=${1:-/usr/local/bin}
T=$(mktemp -d)
if python3 -m pip install -q --disable-pip-version-check --target "$T/py" imageio-ffmpeg==0.6.0 && npm i --silent --prefix "$T/np" ffprobe-static@3.1.0; then
  sudo install -m 755 "$T"/py/imageio_ffmpeg/binaries/ffmpeg-linux* "$B/ffmpeg"
  sudo install -m 755 "$T/np/node_modules/ffprobe-static/bin/linux/x64/ffprobe" "$B/ffprobe"
fi
if ! { "$B/ffmpeg" -version && "$B/ffprobe" -version; } > /dev/null 2>&1; then
  for _ in 1 2 3; do sudo timeout 180 apt-get update -qq && sudo timeout 240 apt-get install -y -qq ffmpeg > /dev/null && break; sleep 5; done
fi
hash -r
ffmpeg -version | head -1 && ffprobe -version | head -1
