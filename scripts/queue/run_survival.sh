#!/usr/bin/env bash
# Waits for current Short renders (kaspar_hauser, max_headroom) then builds survival Shorts one by one, with retries.
cd "$(dirname "$0")/../.."
R=video/out/ready
until [ -f $R/kaspar_hauser.mp4 ] && [ -f $R/max_headroom.mp4 ] && ! pgrep -f "remotion render" >/dev/null && ! pgrep -f make_short.sh >/dev/null; do sleep 15; done
for s in survival_snake survival_moss survival_ground survival_stay; do
  [ -f $R/$s.mp4 ] && continue
  for t in 1 2 3; do bash scripts/shorts/make_short.sh $s > /tmp/mk_$s.log 2>&1 && break; sleep 10; done
  echo "DONE $s"
done
echo SURVIVAL_DONE
