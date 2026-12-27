"""Voz natural en inglés (Chatterbox, gratis y local) para Fact Nook. Sustituye a Kokoro.
Lee un guion con una frase por línea y escribe voz.wav y segmentos.json
([{quien, ini, fin, texto}], el mismo formato que voz_voces.py).

Preparación (Python 3.11):
  uv venv -p 3.11 .venv-voz && uv pip install --python .venv-voz/bin/python chatterbox-tts "setuptools<80" soundfile
Uso:
  .venv-voz/bin/python scripts/voz_natural_en.py guion.txt voz.wav [A|B]
  A = Chatterbox Turbo, B = Chatterbox original (más expresivo)."""
import json, os, sys
os.environ.setdefault("HF_HUB_DISABLE_XET", "1")  # el servidor Xet no está permitido en la nube
import numpy as np, soundfile as sf, torch
from huggingface_hub import snapshot_download

guion, dst = sys.argv[1:3]
modelo = sys.argv[3].upper() if len(sys.argv) > 3 else "A"
PAUSA = float(os.environ.get("PAUSA", "0.25"))
torch.manual_seed(int(os.environ.get("SEMILLA", "7")))
if modelo == "A":
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    ruta = snapshot_download("ResembleAI/chatterbox-turbo", token=False,
                             allow_patterns=["*.safetensors", "*.json", "*.txt", "*.pt", "*.model"])
    m, kw = ChatterboxTurboTTS.from_local(ruta, "cpu"), {}
elif modelo == "B":
    from chatterbox.tts import ChatterboxTTS
    m, kw = ChatterboxTTS.from_pretrained("cpu"), dict(exaggeration=0.6, cfg_weight=0.4)
else:
    sys.exit("El modelo debe ser A o B")

frases = [l.strip() for l in open(guion, encoding="utf-8") if l.strip()]
trozos, segs, t = [], [], 0.0
for i, f in enumerate(frases):
    a = m.generate(f, **kw).squeeze().numpy()
    voz = np.where(np.abs(a) > 0.01 * np.abs(a).max())[0]
    a = a[max(0, voz[0] - int(0.04 * m.sr)):voz[-1] + int(0.08 * m.sr)]
    d = len(a) / m.sr
    segs.append({"quien": "narrador", "ini": round(t, 3), "fin": round(t + d, 3), "texto": f})
    trozos += [a, np.zeros(int(PAUSA * m.sr), dtype=a.dtype)]
    t += d + int(PAUSA * m.sr) / m.sr
    print(f"[{i + 1}/{len(frases)}] {f}", flush=True)
sf.write(dst, np.concatenate(trozos[:-1]), m.sr)
json.dump(segs, open(os.path.join(os.path.dirname(os.path.abspath(dst)), "segmentos.json"), "w"), ensure_ascii=False, indent=1)
