#!/usr/bin/env bash
# Render the four line-art Shorts one after another (one heavy job at a time). Skips finished ones.
cd /home/user/Yt/video; mkdir -p out/ready
for c in DbCooperLine:dbcooper_line BaychimoLine:baychimo_line BenningtonLine:bennington_line RendleshamLine:rendlesham_line; do
  id=${c%%:*}; f=out/ready/${c##*:}.mp4
  [ -f $f ] && { echo "SKIP $id"; continue; }
  npx remotion render $id $f.part.mp4 --crf=23 --concurrency=2 --log=error && mv $f.part.mp4 $f && echo "DONE $id" || echo "FAIL $id"
done
echo ALL_LINE4_DONE
