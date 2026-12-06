#!/usr/bin/env bash
# Idempotent sequential pipeline (survives container restarts: just run it again).
# K 1h 4K -> upscale N -> baby Short (redo newborn, build, render). N 1h chain is started by hand after K is delivered (disk).
set -u
cd /home/user/Yt
retry(){ for i in 1 2 3; do "$@" && return 0; echo "RETRY $i: $*"; sleep 20; done; echo FAILED "$@"; exit 1; }
S=/tmp/claude-0/-home-user-Yt/c0ed126b-6344-535b-9708-226fcfc689ac/scratchpad
mkdir -p $S/final video/out/ready
[ -s $S/final/cozy_river_K_1h_4k.mp4 ] || retry bash scripts/ambience/make_river_1h.sh K $S/knight_audio/bed_K_1h.m4a $S/final/cozy_river_K_1h_4k.mp4
echo STEP_K_DONE
[ "$(python3 -c "from PIL import Image;print(Image.open('video/public/cozy-river/N4k.jpg').size[0])")" -ge 4000 ] || bash scripts/queue/heavy.sh upN bash /tmp/upN.sh
echo STEP_UPN_DONE
ls projects/gizem/ai/baby_beat/imgs/baby_beat__newborn_s3.png >/dev/null 2>&1 || bash scripts/queue/heavy.sh baby_beat2 /root/.venvs/sd/bin/python scripts/ai/sdxl_batch.py projects/gizem/ai/baby_beat/p2.json projects/gizem/ai/baby_beat/imgs
/root/.venvs/img/bin/python scripts/media/gizem_ai_prepare.py baby_beat GizemBabyBeat
echo STEP_BABY_IMG_DONE
[ -s video/out/ready/baby_beat.mp4 ] || {
  bash scripts/queue/heavy.sh baby_beat bash -c "cd video && npx remotion render GizemBabyBeat out/baby_beat_raw.mp4 --log=error --concurrency=2"
  ffmpeg -v error -y -i video/out/baby_beat_raw.mp4 -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart video/out/ready/baby_beat.mp4 && rm -f video/out/baby_beat_raw.mp4
}
echo ALL_DONE
