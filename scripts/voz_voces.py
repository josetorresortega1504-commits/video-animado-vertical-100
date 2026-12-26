"""Voz de terror con varios personajes, frase a frase.
Cada línea del guion puede empezar por [quien]: narrador (por defecto), ana, lucas, dani…
Genera voz.wav y segmentos.json ([{quien, ini, fin, texto}]) para animar la boca de quien habla
y colorear sus subtítulos.
Uso: python3 scripts/voz_voces.py guion.txt voz.wav"""
import re, sys, subprocess, tempfile, os, json
import numpy as np, soundfile as sf

guion, dst = sys.argv[1:3]
SK = "/root/.claude/skills/hyperframes/scripts/plugin-cli.mjs"
VOCES = {  # voz de Kokoro, velocidad, ganancia
    "narrador": ("em_alex", os.environ.get("VEL_NARRADOR", "0.85"), 1.0),
    "ana": ("ef_dora", "0.92", 1.0),
    "lucas": ("em_santa", "0.92", 1.0),
    "dani": ("em_santa", "0.95", 1.0),
    "anciana": ("ef_dora", "0.78", 1.0),
    "vecina": ("ef_dora", "0.8", 0.9),
    "camarera": ("ef_dora", "0.86", 1.0),
}
_E = float(os.environ.get("PAUSA_ESCALA", "1"))
EN = os.environ.get("VOZ_IDIOMA") == "en"  # versión inglesa: voz am_michael
if EN:
    VOCES["narrador"] = ("am_michael", os.environ.get("VEL_NARRADOR", "0.98"), 1.0)
PAUSA = {k: v * _E for k, v in {".": 0.75, "?": 0.85, "!": 0.75, ":": 0.45, "…": 0.9}.items()}

lineas = []
for l in open(guion, encoding="utf-8").read().splitlines():
    l = l.strip()
    if not l:
        continue
    m = re.match(r"^\[(\w+)\]\s*(.*)$", l)
    quien, texto = (m.group(1).lower(), m.group(2)) if m else ("narrador", l)
    for f in re.findall(r"[^.?!:…]+[.?!:…]+", texto):
        if f.strip():
            lineas.append((quien, f.strip()))

tmp = tempfile.mkdtemp(); trozos, segs, sr, t = [], [], None, 0.0
anterior = None
for i, (quien, f) in enumerate(lineas):
    voz, vel, gan = VOCES[quien]
    out = os.path.join(tmp, f"f{i}.wav")
    subprocess.run(["node", SK, "tts", f, "--voice", voz, "--lang", "en-us" if EN else "es", "--speed", vel, "-o", out], check=True, capture_output=True)
    a, sr = sf.read(out)
    if a.ndim > 1:
        a = a.mean(1)
    m = np.abs(a); umbral = 0.01 * m.max()
    idx = np.where(m > umbral)[0]; ini = max(0, idx[0] - int(0.04 * sr)); fin = min(len(a), idx[-1] + int(0.06 * sr))
    a = a[ini:fin].copy() * gan; fd = int(0.01 * sr)
    env = np.ones(len(a)); env[:fd] = np.linspace(0, 1, fd); env[-fd:] = np.linspace(1, 0, fd)
    a = a * env
    # al cambiar de quien habla, un respiro algo más largo
    if anterior is not None and anterior != quien and trozos:
        trozos.append(np.zeros(int(0.25 * sr))); t += 0.25
    segs.append({"quien": quien, "ini": round(t, 3), "fin": round(t + len(a) / sr, 3), "texto": f})
    trozos.append(a); t += len(a) / sr
    p = PAUSA.get(f[-1], 0.6)
    trozos.append(np.zeros(int(p * sr))); t += p
    anterior = quien
    print(f"[{i + 1}/{len(lineas)}] {quien}: {f}")
sf.write(dst, np.concatenate(trozos[:-1]), sr)
json.dump(segs, open(os.path.join(os.path.dirname(os.path.abspath(dst)), "segmentos.json"), "w"), ensure_ascii=False, indent=1)
print("voz", dst, round(sum(len(x) for x in trozos[:-1]) / sr, 2), "s")
