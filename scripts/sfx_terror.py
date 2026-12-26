"""Efectos de sonido de terror, sintetizados (originales y deterministas).
Uso: python3 scripts/sfx_terror.py  -> sonido/sfx/terror-*.wav"""
import os, numpy as np, soundfile as sf
SR = 44100
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "sonido/sfx")
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR

def lp(x, a):  # paso bajo de un polo (a cerca de 1 = más oscuro)
    y = np.zeros_like(x); acc = 0.0
    for i, v in enumerate(x): acc = a * acc + (1 - a) * v; y[i] = acc
    return y

def reverb(x, dur=1.6, mezcla=0.35):
    n = int(dur * SR); ir = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 4.5)
    ir = lp(ir, 0.6); wet = np.convolve(x, ir)[: len(x) + n]; wet = np.pad(wet, (0, len(x) + n - len(wet)))
    wet /= np.max(np.abs(wet)) + 1e-9
    seco = np.concatenate([x, np.zeros(n)])
    return seco * (1 - mezcla) + wet * mezcla * np.max(np.abs(x))

def guardar(nombre, y):
    y = y / (np.max(np.abs(y)) + 1e-9) * 0.9
    sf.write(os.path.join(OUT, f"terror-{nombre}.wav"), np.stack([y, y], 1).astype(np.float32), SR)
    print("ok", nombre, round(len(y) / SR, 2))

# teléfono: dos tonos 440+480 Hz con trémolo, 2 timbrazos
t = t_(3.2); on = ((t % 1.6) < 0.9).astype(float)
ring = (np.sin(2 * np.pi * 440 * t) + np.sin(2 * np.pi * 480 * t)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 20 * t)))
guardar("telefono", ring * on * 0.5)

# golpes en la puerta: tres golpes secos y graves
def golpe(d=0.35):
    t = t_(d); return (lp(rng.standard_normal(len(t)), 0.85) * 3 + np.sin(2 * np.pi * 90 * t)) * np.exp(-t * 28)
seq = np.zeros(int(1.6 * SR))
for k, s in enumerate([0, 0.32, 0.64]):
    g = golpe(); i = int(s * SR); seq[i:i + len(g)] += g * (1 if k < 2 else 1.2)
guardar("puerta", reverb(seq, 1.0, 0.3))

# latido: dos golpes graves
def bum(f=55, d=0.3):
    t = t_(d); return np.sin(2 * np.pi * (f + 30 * np.exp(-t * 25)) * t) * np.exp(-t * 14)
lat = np.zeros(int(1.0 * SR)); lat[: int(0.3 * SR)] += bum(); i = int(0.24 * SR); lat[i:i + int(0.3 * SR)] += bum(50) * 0.8
guardar("latido", lat)

# plato: parciales inarmónicos agudos
def clink(f0):
    t = t_(1.2); y = sum(np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * (6 + 3 * k)) / (k + 1) for k, r in enumerate([1, 2.32, 3.86, 5.4]))
    return y * (1 - np.exp(-t * 900))
pl = np.zeros(int(1.8 * SR)); pl[: int(1.2 * SR)] += clink(1850); i = int(0.45 * SR); pl[i:i + int(1.2 * SR)] += clink(2100) * 0.7
guardar("platos", reverb(pl, 1.2, 0.35))

# estática / glitch de radio
t = t_(0.8); est = rng.standard_normal(len(t)) * (0.5 + 0.5 * (np.sin(2 * np.pi * 13 * t) > 0)) * np.exp(-t * 2)
guardar("estatica", est)

# susurro: ruido filtrado con envolvente de sílabas
t = t_(1.6); sus = (rng.standard_normal(len(t)) - lp(rng.standard_normal(len(t)), 0.95)) * (0.5 + 0.5 * np.sin(2 * np.pi * 3.2 * t)) ** 2
sus *= np.minimum(1, t / 0.2) * np.minimum(1, (1.6 - t) / 0.4)
guardar("susurro", reverb(lp(sus, 0.5), 1.4, 0.45))

# crujido de puerta: sierra con frecuencia que sube y baja
t = t_(1.4); f = 180 + 120 * np.sin(2 * np.pi * 0.6 * t) + 40 * rng.standard_normal(len(t)).cumsum() / SR * 30
fase = 2 * np.pi * np.cumsum(f) / SR; saw = (fase / (2 * np.pi)) % 1 * 2 - 1
cru = lp(saw * (0.6 + 0.4 * (rng.random(len(t)) > 0.7)), 0.4) * np.minimum(1, t / 0.1) * np.minimum(1, (1.4 - t) / 0.3)
guardar("crujido", reverb(cru, 1.0, 0.3))

# golpe de terror: grave + ruido + cola larga
t = t_(0.6); gt = np.sin(2 * np.pi * (45 + 80 * np.exp(-t * 20)) * t) * np.exp(-t * 5) + lp(rng.standard_normal(len(t)), 0.7) * np.exp(-t * 12) * 0.8
guardar("golpe", reverb(gt, 2.4, 0.5))

# subida tensa: ruido + tono que sube, termina de golpe
t = t_(2.0); sub = (lp(rng.standard_normal(len(t)), 0.8) * 0.6 + np.sin(2 * np.pi * (200 + 500 * t ** 2) * t) * 0.3) * (t / 2.0) ** 2
guardar("subida", sub)
