#!/usr/bin/env bash
# Waits for survival queue to finish, then generates 4 base image variants for the cozy cabin fireplace video.
cd "$(dirname "$0")/../.."
while pgrep -f run_survival.sh >/dev/null || pgrep -f sdxl_batch >/dev/null || pgrep -f "remotion render" >/dev/null; do sleep 20; done
/root/.venvs/sd/bin/python scripts/ai/sdxl_batch.py projects/cozy-cabin-fire/prompts.json projects/cozy-cabin-fire/imgs && echo CABIN_BASE_DONE
