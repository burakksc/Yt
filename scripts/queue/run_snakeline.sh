#!/usr/bin/env bash
# Line-art snake Short; waits for any running render/encode first (one heavy job at a time). Idempotent.
cd /home/user/Yt; O=video/out/ready/survival_snake_line.mp4; mkdir -p video/out/ready
[ -s $O ] && { echo SNAKE_DONE; exit 0; }
while pgrep -f "run_cabin44_loop|remotion render|libx265" >/dev/null; do sleep 15; done
(cd video && npx remotion render SnakeLine out/snake_line_raw.mp4 --crf=20 --audio-codec=aac --concurrency=2 --log=error) &&
ffmpeg -v error -y -i video/out/snake_line_raw.mp4 -c copy -movflags +faststart $O.tmp.mp4 && mv $O.tmp.mp4 $O && rm -f video/out/snake_line_raw.mp4
echo SNAKE_DONE
