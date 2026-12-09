#!/usr/bin/env bash
# Cabin 44: fire bed + 1 h 4K. Idempotent; rerun after container restart.
cd /home/user/Yt; B=/tmp/cabin44_bed.m4a; O=video/out/ready/cozy_cabin44_1h_4k.mp4
[ -s $B ] || python3 -I scripts/audio/make_fire_ambience.py --minutes 60 --no-piano --hiss 0 --pops 0.12 --roar 0.5 --out $B
bash scripts/ambience/make_comp_1h.sh CozyCabin44 $B $O
