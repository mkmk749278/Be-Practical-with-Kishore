#!/usr/bin/env bash
# Navy Day Short mix: the owner's take (unenhanced ElevenLabs MP3); pr05 (dhol, determined) under 1971, pr06 (proud) under the salute;
# music ducked under the voice, up in the pauses; -14 LUFS for Shorts.
set -euo pipefail
cd "$(dirname "$0")/.."
A=assets; OUT=remotion/public/media/mix.wav
ffmpeg -v error -y -i $A/vo/navy_day_take01.mp3 -i $A/music/pr05_counter.wav -i $A/music/pr06_capability.wav -filter_complex "
[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=pad_dur=1.4,asplit=2[vo][sc];
[1:a]aresample=48000,atrim=78:99,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.4,afade=t=out:st=19.2:d=1.4[m1];
[2:a]aresample=48000,atrim=126.5:139,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=1.0,afade=t=out:st=10.6:d=1.4,adelay=19300|19300[m2];
[m1][m2]amix=inputs=2:normalize=0,volume=-19dB[mus];
[mus][sc]sidechaincompress=threshold=0.02:ratio=4:attack=30:release=350:makeup=1[duck];
[vo][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]" -map "[out]" -ar 48000 -t 31.3 $OUT
ffmpeg -hide_banner -nostats -i $OUT -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
