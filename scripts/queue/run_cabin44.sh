#!/usr/bin/env bash
# Cabin 44 (v2 audio): very faint real fire (BigSoundBank s2855, CC0) + Mixkit "Silent Descent" piano (Mixkit Music Free License).
# Idempotent; rerun after container restart.
set -e
cd /home/user/Yt; A=projects/cozy-cabin-fire/audio_src; T=video/out/cabin44_audio; mkdir -p $T video/out/ready
B=$T/bed_v2.m4a; O=video/out/ready/cozy_cabin44_1h_4k.mp4
norm(){ m=$(ffmpeg -i "$1" -af volumedetect -f null - 2>&1 | grep -oE 'mean_volume: [-0-9.]+' | grep -oE '[-0-9.]+$'); python3 -c "print($2-($m))"; }
if [ ! -s $B ]; then
  [ -s $T/fire_raw.m4a ] || python3 -I scripts/audio/make_fire_from_samples.py --src $A/bsb2855.mp3 --minutes 60 --out $T/fire_raw.m4a
  [ -s $T/fire_soft.wav ] || ffmpeg -v error -y -i $T/fire_raw.m4a -af "highpass=f=250,highpass=f=250,lowpass=f=6000,acompressor=threshold=-40dB:ratio=6:attack=0.01:release=120:knee=6,volume=8dB,alimiter=limit=0.0625:attack=0.1:release=30:level=false" $T/fire_soft.wav
  if [ ! -s $T/piano.wav ]; then
    ffmpeg -v error -y -i $A/piano614.mp3 -af "lowpass=f=5000,apad=pad_dur=40" $T/p1.wav
    for i in $(seq 18); do echo "file 'p1.wav'"; done > $T/pl.txt
    ffmpeg -v error -y -f concat -safe 0 -i $T/pl.txt -t 3600 $T/piano.wav
  fi
  gf=$(norm $T/fire_soft.wav -44); gp=$(norm $T/piano.wav -36)
  ffmpeg -v error -y -i $T/fire_soft.wav -i $T/piano.wav -filter_complex "[0]volume=${gf}dB[a];[1]volume=${gp}dB[b];[a][b]amix=inputs=2:normalize=0,afade=t=in:d=3,afade=t=out:st=3594:d=6" -t 3600 -c:a aac -b:a 128k $B.tmp.m4a && mv $B.tmp.m4a $B
  echo BED_DONE
fi
bash scripts/ambience/make_comp_1h.sh CozyCabin44 $B $O
