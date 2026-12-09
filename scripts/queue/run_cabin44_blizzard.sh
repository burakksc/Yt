#!/usr/bin/env bash
# Cabin 1h with "kar fırtınası" bed: faint real fire (BSB 2855, CC0) -46 dB + muffled blizzard (Mixkit sfx 1153) -34 dB
set -e
cd /home/user/Yt
D=/tmp/claude-0/-home-user-Yt/c0ed126b-6344-535b-9708-226fcfc689ac/scratchpad/cabin_audio
W=video/out/cabin44_audio; mkdir -p $W
norm(){ m=$(ffmpeg -i "$1" -af volumedetect -f null - 2>&1 | grep -oE 'mean_volume: [-0-9.]+' | grep -oE '[-0-9.]+$'); python3 -c "print($2-($m))"; }
# fire 61 min
[ -f $W/fire_raw.m4a ] || nice python3 -I scripts/audio/make_fire_from_samples.py --minutes 61 --src $D/bsb2855.mp3 --out $W/fire_raw.m4a
nice ffmpeg -v error -y -i $W/fire_raw.m4a -af "highpass=f=250,highpass=f=250,lowpass=f=6000,acompressor=threshold=-40dB:ratio=6:attack=0.01:release=120:knee=6,volume=8dB,alimiter=limit=0.0625:attack=0.1:release=30:level=false" $W/fire_f.wav
# blizzard: seamless 120 s segment (crossfade tail->head), looped
ffmpeg -v error -y -i $D/sx1153.mp3 -af "atrim=2:128,asetpts=PTS-STARTPTS,lowpass=f=1500,highpass=f=60" $W/bz.wav
ffmpeg -v error -y -i $W/bz.wav -i $W/bz.wav -filter_complex "[1]atrim=0:6,asetpts=PTS-STARTPTS[h];[0]atrim=6,asetpts=PTS-STARTPTS[b];[b][h]acrossfade=d=6:c1=tri:c2=tri" $W/bz_loop.wav
nice ffmpeg -v error -y -stream_loop -1 -i $W/bz_loop.wav -t 3605 $W/bz_long.wav
gf=$(norm $W/fire_f.wav -46); gb=$(norm $W/bz_long.wav -34)
nice ffmpeg -v error -y -i $W/fire_f.wav -i $W/bz_long.wav -filter_complex "[0]volume=${gf}dB[a];[1]volume=${gb}dB[b];[a][b]amix=inputs=2:normalize=0,atrim=0:3600,afade=t=in:d=4,afade=t=out:st=3594:d=6" -c:a aac -b:a 128k $W/bed_blizzard.m4a
rm -f $W/fire_f.wav $W/bz.wav $W/bz_long.wav
# concat video loop 180x + bed
L=video/out/keep/cabin44_loop.mp4
rm -f $W/list.txt; for i in $(seq 1 180); do echo "file '$PWD/$L'" >> $W/list.txt; done
mkdir -p video/out/ready
ffmpeg -v error -y -f concat -safe 0 -i $W/list.txt -i $W/bed_blizzard.m4a -map 0:v -map 1:a -c:v copy -c:a copy -t 3600 -movflags +faststart video/out/ready/cozy_cabin_fireplace_blizzard_1h_4k.mp4
echo CABIN_BZ_DONE
