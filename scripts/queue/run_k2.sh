#!/usr/bin/env bash
cd /home/user/Yt
S=/tmp/claude-0/-home-user-Yt/c0ed126b-6344-535b-9708-226fcfc689ac/scratchpad
for i in 1 2 3; do bash scripts/ambience/make_river_1h.sh K $S/knight_audio/bed_K_1h.m4a $S/final/cozy_river_K_v2_1h_4k.mp4 && break; sleep 20; done
