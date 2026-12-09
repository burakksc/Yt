#!/usr/bin/env bash
# Render CircleLine Short after any other heavy job finishes.
cd /home/user/Yt/video
while pgrep -f "run_cabin44_blizzard|remotion render" >/dev/null; do sleep 15; done
mkdir -p out/ready
npx remotion render CircleLine out/ready/circleville_line.mp4 --crf=23 --concurrency=2 --log=error && echo CIRCLE_DONE || echo CIRCLE_FAIL
