"""Tiempos por palabra a partir del guion y segmentos.json (frase a frase, exactos) + whisper cuando cuadra.
Escribe transcript.json con las palabras del guion (ortografía correcta). Uso: python3 alinear.py DIR"""
import json, re, sys, unicodedata, os
D = sys.argv[1]
n = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFD", s.lower()).encode("ascii", "ignore").decode())
segs = json.load(open(os.path.join(D, "segmentos.json")))
tw = os.path.join(D, "transcript-whisper.json")
if not os.path.exists(tw): os.rename(os.path.join(D, "transcript.json"), tw)
w = json.load(open(tw)); w = w["words"] if isinstance(w, dict) else w
out, buenos = [], 0
for s in segs:
    pal = s["texto"].split()
    ws = [x for x in w if x["start"] >= s["ini"] - 0.15 and x["end"] <= s["fin"] + 0.25]
    a = n("".join(p for p in pal)); b = n("".join(x["text"] for x in ws))
    if len(ws) == len(pal) and a == b:
        buenos += 1
        out += [{"text": p, "start": x["start"], "end": x["end"]} for p, x in zip(pal, ws)]
        continue
    if len(ws) >= 2 and abs(len(b) - len(a)) <= max(6, 0.25 * len(a)):
        # interpolación por posición de letras: la frase del guion se proyecta sobre las letras de whisper
        pts, c = [], 0
        for x in ws:
            L = len(n(x["text"])) or 1
            pts.append((c, x["start"])); c += L; pts.append((c, x["end"]))
        tot_w = c
        def tiempo(frac):
            pos = frac * tot_w
            for (c0, t0), (c1, t1) in zip(pts, pts[1:]):
                if c0 <= pos <= c1: return t0 + (t1 - t0) * ((pos - c0) / (c1 - c0) if c1 > c0 else 0)
            return pts[-1][1]
        tot_g = sum(len(n(p)) or 1 for p in pal); c = 0
        for p in pal:
            L = len(n(p)) or 1
            out.append({"text": p, "start": round(tiempo(c / tot_g), 3), "end": round(tiempo((c + L) / tot_g), 3)}); c += L
        buenos += 1
        continue
    # reparto proporcional a las letras (+1 por palabra), con el inicio/fin reales de la frase
    ini, fin = s["ini"] + 0.05, s["fin"] - 0.05
    pesos = [len(n(p)) + 1.5 for p in pal]; tot = sum(pesos); t = ini
    for p, q in zip(pal, pesos):
        d = (fin - ini) * q / tot
        out.append({"text": p, "start": round(t, 3), "end": round(t + d * 0.92, 3)}); t += d
for i, x in enumerate(out): x["id"] = f"w{i}"
json.dump(out, open(os.path.join(D, "transcript.json"), "w"), ensure_ascii=False, indent=0)
print(f"{len(out)} palabras · {buenos}/{len(segs)} frases con tiempos de whisper")
