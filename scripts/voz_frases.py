"""Voz de terror frase a frase: cada frase se genera entera con Kokoro (sin cortar nada) y se une con silencios.
Uso: python3 scripts/voz_frases.py guion.txt voz.wav [velocidad]"""
import re, sys, subprocess, tempfile, os
import numpy as np, soundfile as sf
guion, dst = sys.argv[1:3]; vel = sys.argv[3] if len(sys.argv) > 3 else "0.85"
SK = "/root/.claude/skills/hyperframes/scripts/plugin-cli.mjs"
PAUSA = {".": 0.75, "?": 0.85, "!": 0.75, ":": 0.45}
texto = " ".join(open(guion, encoding="utf-8").read().split())
# frases: hasta . ? ! o : (los «Opción a:» quedan como frase propia, con su pausa)
frases = [f.strip() for f in re.findall(r"[^.?!:]+[.?!:]+", texto) if f.strip()]
tmp = tempfile.mkdtemp(); trozos, sr = [], None
for i, f in enumerate(frases):
    out = os.path.join(tmp, f"f{i}.wav")
    subprocess.run(["node", SK, "tts", f, "--voice", "em_alex", "--lang", "es", "--speed", vel, "-o", out], check=True, capture_output=True)
    a, sr = sf.read(out)
    # recorta silencio de los extremos (umbral bajo) y deja 40 ms de aire con fundido
    m = np.abs(a if a.ndim == 1 else a.mean(1)); umbral = 0.01 * m.max()
    idx = np.where(m > umbral)[0]; ini = max(0, idx[0] - int(0.04 * sr)); fin = min(len(a), idx[-1] + int(0.06 * sr))
    a = a[ini:fin].copy(); fd = int(0.01 * sr)
    env = np.ones(len(a)); env[:fd] = np.linspace(0, 1, fd); env[-fd:] = np.linspace(1, 0, fd)
    a = a * (env[:, None] if a.ndim > 1 else env)
    trozos += [a, np.zeros((int(PAUSA.get(f[-1], 0.6) * sr),) + a.shape[1:])]
    print(f"[{i + 1}/{len(frases)}] {f}")
sf.write(dst, np.concatenate(trozos[:-1]), sr)
print("voz", dst, round(sum(len(t) for t in trozos[:-1]) / sr, 2), "s")
