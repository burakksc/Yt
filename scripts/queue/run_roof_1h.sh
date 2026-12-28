#!/usr/bin/env bash
# Cozy rooftop 1 h 4K. Render the 60 s loop as a JPEG sequence, repair glitched frames (headless Chrome
# occasionally paints a tiled mosaic at 4K), encode x265 2-pass, then 60x concat + 1 h audio.
set -e
cd /home/user/Yt; W=video/out/roof_work; Q=$W/seq; mkdir -p $Q video/out/keep video/out/ready
K=video/out/keep/roof_loop_4k.mp4; PY=/root/.venvs/img/bin/python
if [ $(ls $Q | wc -l) -lt 1800 ]; then
  (cd video && npx remotion render CozyRoof4K out/roof_work/seq --sequence --image-format=jpeg --jpeg-quality=95 --log=error --concurrency=3)
fi
echo SEQ_DONE $(ls $Q | wc -l)
for pass in 1 2 3 4 5; do
  BAD=$($PY -I scripts/queue/fix_frames.py $Q 18)
  echo "pass $pass bad: [$BAD]"
  [ -z "$BAD" ] && break
  for i in $BAD; do f=$(ls $Q | sed -n "$((i+1))p")
    (cd video && npx remotion still CozyRoof4K ../$Q/$f --frame=$i --image-format=jpeg --jpeg-quality=95 --log=error); done
done
[ -z "$($PY -I scripts/queue/fix_frames.py $Q 18)" ] || { echo "STILL_BAD"; exit 1; }
echo FRAMES_CLEAN
if [ ! -s $K ]; then
  F=$(ls $Q | head -1 | sed -E 's/[0-9]+\.jpeg$//'); N=$(ls $Q | head -1 | grep -oE '[0-9]+\.jpeg$' | grep -oE '[0-9]+' | wc -c); N=$((N-1))
  X="log-level=error:keyint=1800:min-keyint=1800:scenecut=0:open-gop=0"
  IN="-framerate 30 -start_number 0 -i $Q/${F}%0${N}d.jpeg"
  nice ffmpeg -v error -y $IN -c:v libx265 -preset slow -b:v 700k -x265-params "$X:pass=1:stats=$W/x.log" -pix_fmt yuv420p -an -f null /dev/null
  nice ffmpeg -v error -y $IN -c:v libx265 -preset slow -b:v 700k -x265-params "$X:pass=2:stats=$W/x.log" -pix_fmt yuv420p -tag:v hvc1 -an $W/loop.tmp.mp4
  mv $W/loop.tmp.mp4 $K
fi
echo LOOP_DONE
rm -f $W/list.txt; for i in $(seq 1 60); do echo "file '$PWD/$K'" >> $W/list.txt; done
ffmpeg -v error -y -f concat -safe 0 -i $W/list.txt -i video/out/roof_audio_1h.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 128k -t 3600 -movflags +faststart video/out/ready/cozy_rooftop_nyc_1h_4k.mp4
echo ROOF_1H_DONE
