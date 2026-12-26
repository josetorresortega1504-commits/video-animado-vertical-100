"""Mezcla voz + efectos (sonidos.json) + música baja y deja el total a -14 LUFS.
Uso: python3 scripts/mezcla.py [es|en]"""
import json, subprocess, re, os, sys
RAIZ_PROY = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SFX = os.path.join(RAIZ_PROY, "sonido/sfx")
if len(sys.argv) > 1 and os.path.isdir(sys.argv[1]):
    # episodio: python3 scripts/mezcla.py episodios/02-dinero  -> episodios/02-dinero/sonido/mezcla.wav
    RAIZ = os.path.abspath(sys.argv[1]); SUF = ""; V = os.path.join(RAIZ, "video")
    os.makedirs(os.path.join(RAIZ, "sonido"), exist_ok=True)
else:
    IDIOMA = sys.argv[1] if len(sys.argv) > 1 else "es"
    SUF = "" if IDIOMA == "es" else f"-{IDIOMA}"
    RAIZ = RAIZ_PROY
    V = os.path.join(RAIZ, "video" + SUF)
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"{V}/assets/voz.wav"]))
# tipo de efecto -> (archivo, volumen dB, duración máx en s)
MAPA = {
    "whoosh": ("whoosh-short.mp3", -12, None), "pop": ("pop.mp3", -16, None), "clic": ("click.mp3", -11, None),
    "golpe": ("impact-bass-1.mp3", -9, 1.2), "golpe-suave": ("impact-bass-1.mp3", -15, 0.8), "impacto": ("impact-bass-2.mp3", -5, 2.0),
    "monedas": ("sparkle.mp3", -14, 1.2), "notificacion": ("ping.mp3", -14, None), "rodillo": ("typing.mp3", -19, 0.9),
    "subida": ("riser.mp3", -17, 1.4), "teclado": ("typing.mp3", -13, 1.2),
    # terror (sonido/sfx/terror-*.wav, generados con scripts/sfx_terror.py)
    "t-telefono": ("terror-telefono.wav", -14, None), "t-puerta": ("terror-puerta.wav", -8, None), "t-latido": ("terror-latido.wav", -8, None),
    "t-platos": ("terror-platos.wav", -14, None), "t-estatica": ("terror-estatica.wav", -18, None), "t-susurro": ("terror-susurro.wav", -14, None),
    "t-crujido": ("terror-crujido.wav", -14, None), "t-golpe": ("terror-golpe.wav", -6, None), "t-subida": ("terror-subida.wav", -12, None),
    "t-glitch": ("glitch-2.mp3", -14, 0.6), "t-whoosh": ("whoosh-cinematic.mp3", -16, None),
}
TERROR = os.path.exists(os.path.join(RAIZ, "terror"))
QUITAR = set(os.environ.get("QUITAR", "").split(","))
sonidos = [s for s in json.load(open(f"{V}/sonidos.json")) if s["tipo"] in MAPA and s["tipo"] not in QUITAR]
# evita amontonar: dos efectos del mismo tipo a menos de 0,12 s -> uno
filtrados, ultimo = [], {}
for s in sorted(sonidos, key=lambda x: x["t"]):
    if s["t"] - ultimo.get(s["tipo"], -9) < 0.12: continue
    ultimo[s["tipo"]] = s["t"]; filtrados.append(s)
subprocess.run(["python3", os.path.join(RAIZ_PROY, "scripts/musica_terror.py" if TERROR else "scripts/musica.py"), str(dur), f"{RAIZ}/sonido/musica{SUF}.wav"], check=True)
ins = ["-i", f"{V}/assets/voz.wav", "-i", f"{RAIZ}/sonido/musica{SUF}.wav"]
fil = ["[0:a]aresample=44100,aformat=channel_layouts=stereo,volume=1.0[voz]",
       # música muy baja y que baja aún más mientras habla la voz (ducking)
       f"[1:a]volume={-15 if TERROR else -24}dB[mus0]", "[voz]asplit=2[voz1][vozsc]", "[mus0][vozsc]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=300[mus]"]
etiquetas = ["[voz1]", "[mus]"]
for i, s in enumerate(filtrados):
    f, db, mx = MAPA[s["tipo"]]
    ins += ["-i", f"{SFX}/{f}"]
    corte = f",atrim=0:{mx},afade=t=out:st={max(0, mx - 0.3)}:d=0.3" if mx else ""
    ms = int(max(0, s["t"]) * 1000)
    fil.append(f"[{i + 2}:a]aresample=44100,aformat=channel_layouts=stereo{corte},volume={db}dB,adelay={ms}|{ms}[s{i}]")
    etiquetas.append(f"[s{i}]")
fil.append(f"{''.join(etiquetas)}amix=inputs={len(etiquetas)}:normalize=0:duration=first,atrim=0:{dur}[pre]")
crudo = f"{RAIZ}/sonido/mezcla-cruda{SUF}.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", ";".join(fil), "-map", "[pre]", crudo], check=True)
# loudnorm en dos pasadas a -14 LUFS, pico real -1 dBTP
m = subprocess.run(["ffmpeg", "-v", "info", "-i", crudo, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
af = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
      f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", crudo, "-af", af, "-ar", "48000", f"{RAIZ}/sonido/mezcla{SUF}.wav"], check=True)
print(f"mezcla lista: {len(filtrados)} efectos, {dur:.2f}s")
# Si el limitador de pico impidió llegar a −14 LUFS (diferencia > 0,5 LU), segunda pasada en modo dinámico.
final = f"{RAIZ}/sonido/mezcla{SUF}.wav"
m2 = subprocess.run(["ffmpeg", "-v", "info", "-i", final, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
I = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", m2)[-1])
if abs(I + 14) > 0.5:
    # limita los picos sueltos y repite la normalización lineal en dos pasadas
    lim = crudo.replace(".wav", "-lim.wav")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", crudo, "-af", "volume=4dB,alimiter=limit=0.6:attack=3:release=60:level=false", lim], check=True)
    m = subprocess.run(["ffmpeg", "-v", "info", "-i", lim, "-af", "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    j = json.loads(m[m.rindex("{"):m.rindex("}") + 1])
    af = (f"loudnorm=I=-14:TP=-1:LRA=11:measured_I={j['input_i']}:measured_TP={j['input_tp']}:measured_LRA={j['input_lra']}"
          f":measured_thresh={j['input_thresh']}:offset={j['target_offset']}:linear=true,aresample=48000")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", lim, "-af", af, "-ar", "48000", final], check=True)
    print(f"segunda pasada con limitador (antes {I} LUFS)")
