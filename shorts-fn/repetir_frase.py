"""Repite una frase mal dicha y la sustituye en voz.wav. Uso: python repetir_frase.py CARPETA NUM_FRASE "texto para la voz" [semillas]
El texto puede escribirse distinto al guion para que se pronuncie bien; segmentos.json conserva el del guion."""
import json, os, re, sys
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
import numpy as np, soundfile as sf, torch
from huggingface_hub import snapshot_download
from chatterbox.tts_turbo import ChatterboxTurboTTS
from faster_whisper import WhisperModel
d, k, txt = sys.argv[1], int(sys.argv[2]), sys.argv[3]
sem = [int(x) for x in sys.argv[4].split(",")] if len(sys.argv) > 4 else [1, 2, 3]
m = ChatterboxTurboTTS.from_local(snapshot_download("ResembleAI/chatterbox-turbo", token=False, allow_patterns=["*.safetensors", "*.json", "*.txt", "*.pt", "*.model"]), "cpu")
wh = WhisperModel("small.en", device="cpu", compute_type="int8")
segs = json.load(open(f"{d}/segmentos.json")); v, sr = sf.read(f"{d}/voz.wav")
n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower().replace("six", "6").replace("vi", "6"))
for s in sem:
    torch.manual_seed(s); a = m.generate(txt).squeeze().numpy()
    i = np.where(np.abs(a) > .01 * np.abs(a).max())[0]; a = a[max(0, i[0] - int(.04 * sr)):i[-1] + int(.08 * sr)]
    sf.write("/tmp/_frase.wav", a, sr); oido = " ".join(x.text for x in wh.transcribe("/tmp/_frase.wav")[0])
    print(s, round(len(a) / sr, 2), oido, flush=True)
    if n(oido) == n(txt):
        g = segs[k]; dif = len(a) / sr - (g["fin"] - g["ini"])
        sf.write(f"{d}/voz.wav", np.concatenate([v[:int(g["ini"] * sr)], a, v[int(g["fin"] * sr):]]), sr)
        g["fin"] = round(g["fin"] + dif, 3)
        for x in segs[k + 1:]: x["ini"] = round(x["ini"] + dif, 3); x["fin"] = round(x["fin"] + dif, 3)
        json.dump(segs, open(f"{d}/segmentos.json", "w"), ensure_ascii=False, indent=1); print("sustituida"); break
else: sys.exit("ninguna semilla salió bien")
