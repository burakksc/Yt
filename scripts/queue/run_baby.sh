#!/usr/bin/env bash
# Baby beat Short: realistic faceless images -> build -> render. Idempotent.
cd /home/user/Yt
retry(){ for i in 1 2 3; do "$@" && return 0; sleep 20; done; echo FAILED "$@"; exit 1; }
retry bash scripts/queue/heavy.sh baby_beat /root/.venvs/sd/bin/python scripts/ai/sdxl_batch.py projects/gizem/ai/baby_beat/prompts.json projects/gizem/ai/baby_beat/imgs
echo STEP_BABY_IMG_GEN
