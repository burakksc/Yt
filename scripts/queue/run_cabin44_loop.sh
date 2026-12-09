#!/usr/bin/env bash
# Re-render CozyCabin44 20 s loop (4K) -> x265 2-pass -> video/out/keep/cabin44_loop.mp4. Idempotent.
set -e
cd /home/user/Yt; K=video/out/keep/cabin44_loop.mp4; W=/tmp/w4k_CozyCabin44; M=video/out/CozyCabin44_4k.mp4; mkdir -p $W video/out/keep
[ -s $K ] && { echo LOOP_DONE; exit 0; }
[ -s $M ] || (cd video && npx remotion render CozyCabin44 out/CozyCabin44_4k.mp4 --scale=2 --crf=14 --log=error --concurrency=2)
X="log-level=error:keyint=300:min-keyint=300:scenecut=0:open-gop=0"
ffmpeg -v error -y -i $M -c:v libx265 -preset slow -b:v 780k -x265-params "$X:pass=1:stats=$W/x.log" -pix_fmt yuv420p -an -f null /dev/null
ffmpeg -v error -y -i $M -c:v libx265 -preset slow -b:v 780k -x265-params "$X:pass=2:stats=$W/x.log" -pix_fmt yuv420p -tag:v hvc1 -an $W/loop.tmp.mp4
cp $W/loop.tmp.mp4 $K.tmp && mv $K.tmp $K && cp $K $W/loop.mp4 && rm -f $M
echo LOOP_DONE
