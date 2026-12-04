#!/usr/bin/env bash
# Build a 1 h lake video from the 20 s seamless loop render + prepared audio bed.
# usage: lake_1h.sh <loop.mp4 (video/out/cozylakeB.mp4)> <bed.m4a> <out.mp4> [seconds=3600]
set -e
loop="$1"; bed="$2"; out="$3"; secs="${4:-3600}"
tmp=$(mktemp -d)
# 1080p loop at low bitrate (fire clip is detailed; crf 29 keeps 1 h under ~700 MB)
ffmpeg -v error -y -i "$loop" -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -g 30 -an "$tmp/loop.mp4"
n=$(( (secs + 19) / 20 ))
for i in $(seq 1 $n); do echo "file '$tmp/loop.mp4'"; done > "$tmp/list.txt"
ffmpeg -v error -y -f concat -safe 0 -i "$tmp/list.txt" -i "$bed" -t "$secs" -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart "$out"
rm -rf "$tmp"
ls -la "$out"
