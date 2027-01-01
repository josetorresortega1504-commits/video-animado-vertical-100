"""Voz en inglés (Kokoro, am_michael) frase a frase + tiempos de cada palabra.
Uso: python3 datos-en/voz.py datos-en/01-sneeze MODELOS  (MODELOS = carpeta con kokoro-v1.0.onnx y voices-v1.0.bin)
Escribe voz.wav y tiempos.json: [{texto, ini, fin, palabras:[{w, ini, fin}]}]"""
import sys, json, re, os, numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
d, M = sys.argv[1], sys.argv[2]; VEL = float(os.environ.get("VEL", "1.12")); HUECO = 0.13
k = Kokoro(f"{M}/kokoro-v1.0.onnx", f"{M}/voices-v1.0.bin")
partes, res, t = [], [], 0.0
for linea in [l.strip() for l in open(f"{d}/guion.txt") if l.strip()]:
    x, sr = k.create(linea, voice=os.environ.get("VOZ", "am_michael"), speed=VEL, lang="en-us")
    a = np.where(np.abs(x) > 0.012)[0]; x = x[max(0, a[0] - int(.02 * sr)):a[-1] + int(.05 * sr)]
    # reparto inicial por longitud; luego whisper lo corrige si está disponible
    ws = linea.split(); pesos = [len(re.sub(r"\W", "", w)) + 1.5 + (3 if w[-1] in ",." else 0) for w in ws]
    c = np.cumsum([0] + pesos) / sum(pesos) * len(x) / sr + t
    res.append(dict(texto=linea, ini=round(t, 3), fin=round(t + len(x) / sr, 3), palabras=[dict(w=w, ini=round(c[i], 3), fin=round(c[i + 1], 3)) for i, w in enumerate(ws)]))
    hueco = np.zeros(int(HUECO * sr)); partes += [x, hueco]; t += len(x) / sr + len(hueco) / sr
partes.append(np.zeros(int(.5 * sr))); y = np.concatenate(partes); sf.write(f"{d}/voz.wav", y.astype(np.float32), sr)
try:
    from faster_whisper import WhisperModel
    seg, _ = WhisperModel("small.en", device="cpu", compute_type="int8").transcribe(np.interp(np.arange(0, len(y) / sr, 1 / 16000), np.arange(len(y)) / sr, y).astype(np.float32), word_timestamps=True, language="en", condition_on_previous_text=False)
    oidas = [w for s in seg for w in s.words]; n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
    import difflib
    import copy; antes = copy.deepcopy(res)
    mias = [w for f in res for w in f["palabras"]]; ok = 0
    for b in difflib.SequenceMatcher(None, [n(w["w"]) for w in mias], [n(w.word) for w in oidas], autojunk=False).get_matching_blocks():
        for i in range(b.size): mias[b.a + i].update(ini=round(oidas[b.b + i].start, 3), fin=round(oidas[b.b + i].end, 3)); ok += 1
    if ok < 0.85 * len(mias): res = antes; print("AVISO: whisper no cuadra con el guion; se usan tiempos aproximados. Revisar la voz.")
    print(f"whisper: {ok}/{len(mias)} palabras alineadas")
except Exception as e: print("SIN whisper, tiempos aproximados:", str(e)[:200])
json.dump(res, open(f"{d}/tiempos.json", "w"), indent=1, ensure_ascii=False)
for f in res: print(f["ini"], f["fin"], f["texto"])
print("duración", round(len(y) / sr, 2))
