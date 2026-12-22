#!/usr/bin/env bash
# The promotion Short's mix: enhanced voice; music pr01 (tense, the questions) then pr06 (proud, the channel and the ask);
# music ducked under the voice (about 20 dB under in speech, up in the pauses); end at -14 LUFS for Shorts.
set -euo pipefail
cd "$(dirname "$0")/.."
A=assets; OUT=remotion/public/media/b_mix.wav
ffmpeg -v error -y -i $A/b/enhanced/take01_enh.wav -i $A/music/pr01_investigation.wav -i $A/music/pr06_capability.wav -filter_complex "
[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,apad=pad_dur=1.3,asplit=2[vo][sc];
[1:a]aresample=48000,atrim=20:34,asetpts=PTS-STARTPTS,afade=t=out:st=13.4:d=1.2[m1];
[2:a]aresample=48000,atrim=126.5:157,asetpts=PTS-STARTPTS,afade=t=in:st=0:d=0.8,afade=t=out:st=19.4:d=1.6,adelay=14000|14000[m2];
[m1][m2]amix=inputs=2:normalize=0,volume=-20dB[mus];
[mus][sc]sidechaincompress=threshold=0.02:ratio=4:attack=30:release=350:makeup=1[duck];
[vo][duck]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]" -map "[out]" -ar 48000 -t 35.1 $OUT
ffmpeg -hide_banner -nostats -i $OUT -af ebur128 -f null - 2>&1 | grep -E "^\s+I:" | tail -1
