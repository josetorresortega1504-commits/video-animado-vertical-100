"""Añade pausas dramáticas a la voz: tras punto/interrogación y tras coma.
Corta solo en el punto más silencioso entre las dos palabras (medido en la señal, no en los tiempos de whisper,
que a veces caen dentro de una palabra) y suaviza cada corte con fundidos cortos para que no se oiga.
Uso: python3 scripts/pausas_terror.py voz-bruta.wav transcript-bruto.json voz.wav"""
import json, sys
import numpy as np, soundfile as sf
src, tjson, dst = sys.argv[1:4]
PUNTO, COMA, FUNDIDO = 0.75, 0.3, 0.012
audio, sr = sf.read(src)
mono = audio if audio.ndim == 1 else audio.mean(1)
w = json.load(open(tjson)); w = w if isinstance(w, list) else w["words"]
VENT = int(0.02 * sr)

def punto_silencioso(a, b):
    """Centro de la ventana de 20 ms con menos energía entre los instantes a y b."""
    i0, i1 = max(0, int(a * sr)), min(len(mono) - VENT, int(b * sr))
    if i1 <= i0: return int((a + b) / 2 * sr)
    e = np.convolve(mono[i0:i1 + VENT] ** 2, np.ones(VENT), "valid")
    return i0 + int(np.argmin(e)) + VENT // 2

f = int(FUNDIDO * sr)
partes, cursor, cortes = [], 0, 0
for x, y in zip(w, w[1:]):
    txt = x["text"].strip()
    extra = PUNTO if txt[-1:] in ".?!:" or "¿" in y["text"] else COMA if txt[-1:] == "," else 0
    if not extra: continue
    # busca el hueco real: desde el último tercio de la palabra anterior hasta un poco dentro de la siguiente
    ini = x["start"] + 0.66 * (x["end"] - x["start"])
    fin = max(y["start"] + 0.12, ini + 0.05)
    c = punto_silencioso(ini, fin)
    trozo = audio[cursor:c].copy()
    if len(trozo) > 2 * f:
        trozo[-f:] *= np.linspace(1, 0, f)[:, None] if trozo.ndim > 1 else np.linspace(1, 0, f)
    partes += [trozo, np.zeros((int(extra * sr),) + audio.shape[1:])]
    cursor = c; cortes += 1
    # fundido de entrada del siguiente trozo
    sig = audio[cursor:cursor + f]
    audio[cursor:cursor + f] = sig * (np.linspace(0, 1, len(sig))[:, None] if audio.ndim > 1 else np.linspace(0, 1, len(sig)))
partes.append(audio[cursor:])
out = np.concatenate(partes)
sf.write(dst, out, sr)
print(f"{len(audio)/sr:.2f}s -> {len(out)/sr:.2f}s · {cortes} pausas")
