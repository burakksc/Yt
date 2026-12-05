#!/usr/bin/env bash
# One scene (H|K) -> 4K 20 s periodic loop -> x265 2-pass 780k -> 180x stream-copy concat + bed audio = 1 h 4K single file (<400 MiB)
#   scripts/ambience/make_river_1h.sh <H|K> <bed.m4a> <out.mp4>
set -euo pipefail
S="$1"; BED="$(realpath "$2")"; OUT="$(realpath -m "$3")"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$ROOT"; W=/tmp/w4k_river$S; mkdir -p $W
M=video/out/river${S}_4k.mp4
[ -s "$W/loop.mp4" ] || {
  scripts/queue/heavy.sh knight bash -c "cd video && npx remotion render CozyRiver$S out/river${S}_4k.mp4 --scale=2 --crf=14 --log=error --concurrency=2"
  X="log-level=error:keyint=300:min-keyint=300:scenecut=0:open-gop=0"
  ffmpeg -v error -y -i $M -c:v libx265 -preset slow -b:v 780k -x265-params "$X:pass=1:stats=$W/x.log" -pix_fmt yuv420p -an -f null /dev/null
  ffmpeg -v error -y -i $M -c:v libx265 -preset slow -b:v 780k -x265-params "$X:pass=2:stats=$W/x.log" -pix_fmt yuv420p -tag:v hvc1 -an $W/loop.tmp.mp4 && mv $W/loop.tmp.mp4 $W/loop.mp4
  rm -f $M
}
for i in $(seq 180); do echo "file '$W/loop.mp4'"; done > $W/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $W/list.txt -i "$BED" -map 0:v -map 1:a -c:v copy -tag:v hvc1 -c:a copy -t 3600 -movflags +faststart "$OUT.tmp.mp4" && mv "$OUT.tmp.mp4" "$OUT"
ls -la "$OUT"; echo CHAIN_DONE
