#!/usr/bin/env python3
"""Seamless long ambience bed from CC0 clips (each looped at its own period, so the mix never audibly repeats).
  make_bed.py <out.m4a> <seconds> file:LUFS[:tail_cut[:pad_to]] ...
tail_cut: seconds removed from the end (silent fade); pad_to: pad unit with silence to this many seconds (sparse events)."""
import subprocess, sys, os, tempfile
out, secs, *specs = sys.argv[1:]
secs = int(secs); tmp = tempfile.mkdtemp(); units = []
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
for i, sp in enumerate(specs):
    p = sp.split(':'); f = p[0]; lufs = p[1]; tail = float(p[2]) if len(p) > 2 and p[2] else 0; pad = float(p[3]) if len(p) > 3 and p[3] else 0
    cut = dur(f) - tail; X = 2.0 if cut > 12 else 1.0
    u = f'{tmp}/u{i}.wav'
    if pad:
        flt = f"[0]atrim=0:{cut},asetpts=PTS-STARTPTS,aformat=sample_rates=44100:channel_layouts=stereo,apad=whole_dur={pad}[u]"
    else:
        flt = (f"[0]atrim=0:{X},asetpts=PTS-STARTPTS[h];[0]atrim={X}:{cut},asetpts=PTS-STARTPTS[m];[0]atrim={cut-X}:{cut},asetpts=PTS-STARTPTS[t];"
               f"[t][h]acrossfade=d={X}[x];[m]atrim=0:{cut-2*X},asetpts=PTS-STARTPTS[mm];[x][mm]concat=n=2:v=0:a=1,aformat=sample_rates=44100:channel_layouts=stereo[u]")
    subprocess.run(['ffmpeg','-v','error','-y','-i',f,'-filter_complex',flt,'-map','[u]',u], check=True)
    n = f'{tmp}/n{i}.wav'
    subprocess.run(['ffmpeg','-v','error','-y','-i',u,'-af',f'loudnorm=I={lufs}:TP=-2:LRA=20','-ar','44100',n], check=True)
    units.append(n)
cmd = ['ffmpeg','-v','error','-y']
for n in units: cmd += ['-stream_loop','-1','-i',n]
cmd += ['-filter_complex', f"amix=inputs={len(units)}:normalize=0:duration=longest,atrim=0:{secs},afade=t=in:d=3,afade=t=out:st={secs-6}:d=6", '-c:a','aac','-b:a','96k', out]
subprocess.run(cmd, check=True)
print(out, os.path.getsize(out))
import shutil; shutil.rmtree(tmp, ignore_errors=True)
