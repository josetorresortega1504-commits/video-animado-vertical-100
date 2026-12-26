"""Ambiente de terror original y determinista: zumbido grave, intervalos disonantes y pulso lento.
Uso: python3 scripts/musica_terror.py DURACION salida.wav"""
import sys, numpy as np, soundfile as sf
dur = float(sys.argv[1]); out = sys.argv[2]
sr = 44100; t = np.arange(int(dur * sr)) / sr
rng = np.random.default_rng(3)
nota = lambda m: 440 * 2 ** ((m - 69) / 12)
y = np.zeros_like(t)
# zumbido: Re grave con batido lento
for m, a in [(38, 0.5), (38.08, 0.4), (50, 0.18)]:
    y += np.sin(2 * np.pi * nota(m) * t) * a
# disonancia que entra y sale (segunda menor y tritono, agudos y suaves)
for m, per, ph in [(74, 9.0, 0), (75, 11.0, 2), (80, 13.0, 4)]:
    env = (0.5 - 0.5 * np.cos(2 * np.pi * t / per + ph)) ** 2
    y += np.sin(2 * np.pi * nota(m) * t + 0.3 * np.sin(2 * np.pi * 0.2 * t)) * env * 0.06
# viento: ruido filtrado muy bajo
n = rng.standard_normal(len(t)); acc = 0.0; v = np.zeros_like(t)
for i, x in enumerate(n): acc = 0.995 * acc + 0.005 * x; v[i] = acc
y += v / (np.max(np.abs(v)) + 1e-9) * 0.25 * (0.6 + 0.4 * np.sin(2 * np.pi * t / 7))
# pulso de latido lento cada 1,5 s
for k in range(int(dur / 1.5)):
    s = int(k * 1.5 * sr); L = int(0.3 * sr)
    if s + L > len(y): break
    tt = np.arange(L) / sr
    y[s:s + L] += np.sin(2 * np.pi * (48 + 25 * np.exp(-tt * 25)) * tt) * np.exp(-tt * 14) * 0.35
fade = int(1.5 * sr); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
y /= np.max(np.abs(y)) * 1.1
sf.write(out, np.stack([y, y], 1).astype(np.float32), sr)
print("música", out, round(dur, 2), "s")
