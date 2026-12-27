"""Tiempos por palabra y boca de la mascota. Uso: python tiempos.py CARPETA
Transcribe voz.wav, compara con guion.txt y escribe transcript.json (palabras del guion) y boca.json."""
import difflib, json, re, sys
import numpy as np, soundfile as sf
from faster_whisper import WhisperModel
d = sys.argv[1]
segs = json.load(open(f"{d}/segmentos.json"))
m = WhisperModel("small.en", device="cpu", compute_type="int8", cpu_threads=4)
oido = [w for s in m.transcribe(f"{d}/voz.wav", word_timestamps=True)[0] for w in s.words]
n = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())
out, bajo = [], []
for s in segs:
    pal = s["texto"].split()
    ww = [w for w in oido if s["ini"] - .1 <= (w.start + w.end) / 2 <= s["fin"] + .15]
    sm = difflib.SequenceMatcher(None, [n(p) for p in pal], [n(w.word) for w in ww], autojunk=False)
    t = [None] * len(pal)
    for a, b, k in sm.get_matching_blocks():
        for j in range(k): t[a + j] = max(s["ini"], ww[b + j].start)
    if t[0] is None: t[0] = s["ini"]
    ok = [i for i in range(len(pal)) if t[i] is not None]
    t = np.interp(range(len(pal) + 1), ok + [len(pal)], [t[i] for i in ok] + [s["fin"]])
    out += [{"text": p, "start": round(float(t[i]), 3), "end": round(float(t[i + 1]), 3)} for i, p in enumerate(pal)]
    if sm.ratio() < .999: bajo.append((s["texto"], " ".join(w.word.strip() for w in ww)))
json.dump(out, open(f"{d}/transcript.json", "w"), ensure_ascii=False, indent=0)
a, sr = sf.read(f"{d}/voz.wav"); h = int(sr / 12)
e = np.array([np.sqrt((a[i:i + h] ** 2).mean()) for i in range(0, len(a), h)]); e /= np.percentile(e, 95)
json.dump([0 if x < .15 else 1 if x < .55 else 2 for x in e], open(f"{d}/boca.json", "w"))
print(d, f"{len(a)/sr:.1f}s", "| diferencias:", bajo or "ninguna")
