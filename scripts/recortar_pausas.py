"""Recorta los silencios entre palabras a un máximo de MAX_PAUSA segundos.
Uso: python3 scripts/recortar_pausas.py voz-bruta.wav transcript-bruto.json voz.wav"""
import json, sys
import numpy as np, soundfile as sf
MAX_PAUSA = float(sys.argv[4]) if len(sys.argv) > 4 else 0.25
src, tjson, dst = sys.argv[1:4]
audio, sr = sf.read(src)
w = json.load(open(tjson)); w = w if isinstance(w, list) else w["words"]
partes, cursor = [], 0
for a, b in zip(w, w[1:]):
    hueco = b["start"] - a["end"]
    if hueco > MAX_PAUSA:
        # deja la mitad del silencio a cada lado de la pausa permitida
        corte_ini = int((a["end"] + MAX_PAUSA / 2) * sr)
        corte_fin = int((b["start"] - MAX_PAUSA / 2) * sr)
        partes.append(audio[cursor:corte_ini]); cursor = corte_fin
partes.append(audio[cursor:])
out = np.concatenate(partes)
sf.write(dst, out, sr)
print(f"{len(audio)/sr:.2f}s -> {len(out)/sr:.2f}s")
