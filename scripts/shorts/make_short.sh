#!/usr/bin/env bash
# One-command Short pipeline: TTS -> SDXL images -> prepare -> render (crf 23 direct) -> faststart remux.
# Usage: scripts/shorts/make_short.sh <slug> [--skip-images]
# Needs: projects/gizem/stories.json[slug] and projects/gizem/ai/<slug>/prompts.json
# Idempotent: skips TTS wavs and images that already exist. CONC=2 by default (CONC=3 is faster but may crash Chrome).
set -euo pipefail
SLUG="${1:?slug}"; SKIP_IMG="${2:-}"
ROOT="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$ROOT"
COMP="Gizem$(python3 -c "import sys;print(''.join(w.capitalize() for w in sys.argv[1].split('_')))" "$SLUG")"
CONC="${CONC:-2}"; AI="projects/gizem/ai/$SLUG"; VO="video/public/gizem/$SLUG/en"
pgrep -f "remotion render" >/dev/null && { echo "another remotion render is running, abort"; exit 1; }

echo "[1/5] voice"; mkdir -p "$VO"
python3 - "$SLUG" "$VO" <<'PY'
import json,os,subprocess,sys
slug,vo=sys.argv[1:3]
for s in json.load(open('projects/gizem/stories.json'))[slug]['scenes']:
    out=f"{vo}/{s['id']}.wav"
    if os.path.exists(out): continue
    open('/tmp/_t.txt','w').write(s['text'])
    subprocess.run(['/root/.venvs/tts/bin/python','-I','scripts/tts/kokoro_say.py','--voice','am_michael','--lang','en','--text-file','/tmp/_t.txt','--out',out],check=True,capture_output=True)
    print(' voice',s['id'])
PY

echo "[2/5] images"; mkdir -p "$AI/imgs"
if [ "$SKIP_IMG" != "--skip-images" ]; then
  N=$(python3 -c "import json,sys;print(len(json.load(open('$AI/prompts.json'))['items']))")
  [ "$(ls "$AI/imgs" | wc -l)" -ge "$N" ] || /root/.venvs/sd/bin/python scripts/ai/sdxl_batch.py "$AI/prompts.json" "$AI/imgs"
fi

echo "[3/5] register composition + prepare"
python3 - "$SLUG" "$COMP" <<'PY'
import sys
slug,comp=sys.argv[1:3]; p='video/src/Root.tsx'; s=open(p).read()
if f'id="{comp}"' not in s:
    a='      <Composition\n        id="GizemGatesOfHell"'
    b=f'      <Composition\n        id="{comp}"\n        component={{GizemShort}}\n        defaultProps={{{{ slug: "{slug}" }}}}\n        durationInFrames={{gzFrames("{slug}")}}\n        fps={{30}}\n        width={{1080}}\n        height={{1920}}\n      />\n'
    open(p,'w').write(s.replace(a,b+a,1)); print(' added',comp)
PY
mkdir -p "${TMPDIR:-/tmp}/strip"
/root/.venvs/img/bin/python scripts/media/gizem_ai_prepare.py "$SLUG" "$COMP" | tail -2

echo "[4/5] render"; mkdir -p video/out/ready
( cd video && npx remotion render "$COMP" "out/${SLUG}_raw.mp4" --concurrency="$CONC" --crf=23 --audio-codec=aac --log=error )

echo "[5/5] finalize"
ffmpeg -v error -y -i "video/out/${SLUG}_raw.mp4" -c copy -movflags +faststart "video/out/ready/${SLUG}.mp4"
rm -f "video/out/${SLUG}_raw.mp4"
ffprobe -v error -show_entries stream=width,height -show_entries format=duration,size -of default=nw=1 "video/out/ready/${SLUG}.mp4"
echo "SHORT_DONE video/out/ready/${SLUG}.mp4"
