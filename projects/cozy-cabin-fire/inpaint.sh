#!/usr/bin/env bash
set -e
cd /home/user/Yt; D=projects/cozy-cabin-fire; P=/root/.venvs/sd/bin/python
[ -s $D/step1.png ] || $P scripts/ai/sdxl_inpaint.py --img $D/imgs/cabin_s44.png --mask $D/mask_cab.png --seed 3 --out $D/step1.png \
  --prompt "closed wooden cabinet doors with carved rectangular panels and small brass knobs, warm wood, cozy cabin interior, photorealistic, no fire, no glass"
[ -s $D/step2.png ] || $P scripts/ai/sdxl_inpaint.py --img $D/step1.png --mask $D/mask_fire.png --seed 5 --out $D/step2.png \
  --prompt "dark empty stone fireplace firebox, unlit charred logs on iron grate, black soot back wall, no fire, no flames, dim, photorealistic"
echo INPAINT_DONE
