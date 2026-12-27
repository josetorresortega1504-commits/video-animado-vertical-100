"""Genera una música de fondo suave y original (pad de acordes + pulso), determinista.
Uso: python3 scripts/musica.py DURACION salida.wav"""
import os, sys, numpy as np, soundfile as sf
dur = float(sys.argv[1]); out = sys.argv[2]
sr = 44100; bpm = int(os.environ.get("MUSICA_BPM", "100")); beat = 60 / bpm; t = np.arange(int(dur * sr)) / sr
nota = lambda m: 440 * 2 ** ((m - 69) / 12)
acordes = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]  # Am F C G
# MUSICA_ACORDES=1 o 2 cambia la progresión para que no suenen todos los vídeos igual
acordes = [acordes, [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], [[50, 53, 57], [58, 62, 65], [53, 57, 60], [48, 52, 55]]][int(os.environ.get("MUSICA_ACORDES", "0"))]
compas = 4 * beat
y = np.zeros_like(t)
for i in range(int(dur / compas) + 1):
    a, b = i * compas, (i + 1) * compas
    m = (t >= a) & (t < b + 0.6)
    tt = t[m] - a
    env = np.minimum(1, tt / 0.6) * np.exp(-np.maximum(0, tt - compas) / 0.25)
    for n in acordes[i % 4]:
        f = nota(n)
        y[m] += env * (np.sin(2 * np.pi * f * tt) + 0.3 * np.sin(2 * np.pi * 2 * f * tt + 0.5)) * 0.12
    y[m] += env * np.sin(2 * np.pi * nota(acordes[i % 4][0] - 12) * tt) * 0.18  # bajo
# pulso suave en cada tiempo (tipo bombo apagado)
for k in range(int(dur / beat)):
    s = int(k * beat * sr); n = int(0.18 * sr)
    if s + n > len(y): break
    tt = np.arange(n) / sr
    y[s:s + n] += np.sin(2 * np.pi * (60 + 50 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 18) * 0.35
# brillo: arpegio muy suave en corcheas
for k in range(int(dur / (beat / 2))):
    s = int(k * beat / 2 * sr); n = int(0.25 * sr)
    if s + n > len(y): break
    tt = np.arange(n) / sr
    ac = acordes[int(k * beat / 2 / compas) % 4]
    y[s:s + n] += np.sin(2 * np.pi * nota(ac[k % 3] + 12) * tt) * np.exp(-tt * 12) * 0.05
fade = int(1.5 * sr); y[:fade] *= np.linspace(0, 1, fade); y[-fade:] *= np.linspace(1, 0, fade)
y /= np.max(np.abs(y)) * 1.1
sf.write(out, np.stack([y, y], 1).astype(np.float32), sr)
print("música", out, round(dur, 2), "s")
