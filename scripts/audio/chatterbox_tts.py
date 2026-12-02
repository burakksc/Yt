"""Turkish (or other) narration with Chatterbox Multilingual (MIT, Resemble AI), CPU.
Usage: ~/.venvs/tts/bin/python scripts/audio/chatterbox_tts.py <scenes.json> <out_dir> [ids...]
Each scene needs "id" and "narration". Writes <out_dir>/<id>.wav. Skips existing files."""
import json, os, sys, time
import torch, torchaudio
from chatterbox.mtl_tts import ChatterboxMultilingualTTS

spec, out = sys.argv[1], sys.argv[2]
only = set(sys.argv[3:])
os.makedirs(out, exist_ok=True)
torch.manual_seed(int(os.environ.get("SEED", "1")))
model = ChatterboxMultilingualTTS.from_pretrained(device="cpu")
for s in json.load(open(spec)):
    if only and s["id"] not in only:
        continue
    p = f"{out}/{s['id']}.wav"
    if os.path.exists(p):
        continue
    t = time.time()
    wav = model.generate(s["narration"], language_id=os.environ.get("LANG_ID", "tr"), exaggeration=0.5, cfg_weight=0.5)
    torchaudio.save(p, wav, model.sr)
    print(s["id"], f"{wav.shape[-1] / model.sr:.1f}s audio in {time.time() - t:.0f}s", flush=True)
