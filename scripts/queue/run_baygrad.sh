#!/usr/bin/env bash
cd /home/user/Yt/video; mkdir -p out/ready
while pgrep -f "remotion render" >/dev/null; do sleep 15; done
npx remotion render BaychimoGrad out/ready/baychimo_grad.mp4 --crf=23 --concurrency=2 --log=error && echo BAYG_DONE || echo BAYG_FAIL
