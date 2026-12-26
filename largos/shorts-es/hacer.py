# Shorts verticales (1080x1920) sacados de los vídeos largos de El Rincón del Dato (español).
# Fondo: el mismo clip ampliado y desenfocado; centro: el clip 16:9; arriba título; abajo subtítulos palabra a palabra.
import json, subprocess, sys, os
R = "/home/user/video-animado/largos"
FONTS = "/tmp/claude-0/s/162609388076/scratchpad/fonts"
OUT = f"{R}/shorts-es"
FONTS = f"{R}/shorts-es/fonts"
import json as _j
_S = _j.load(open(f"{R}/07-easter-eggs/segmentos.json"))
def _i(txt): return next(i for i, x in enumerate(_S) if x["texto"].startswith(txt))
V = "07-easter-eggs"
SH = [
  ("es1-perro", V, _i("Detalle número dos:"), _i("Detalle número tres:"), "GTA 6 · EASTER EGG #2", ["UN PERRO EN MOTO", "TE RESCATA"]),
  ("es2-ovni", V, _i("Detalle número cinco:"), _i("Detalle número seis:"), "GTA 6 · EASTER EGG #5", ["GTA 6 TIENE", "UN OVNI SECRETO"]),
  ("es3-payaso", V, _i("Detalle número siete:"), _i("Detalle número ocho:"), "GTA 6 · EASTER EGG #7", ["NO SUBAS A", "ESTE ASCENSOR"]),
  ("es4-coche", V, _i("Detalle número nueve:"), _i("Detalle número diez:"), "GTA 6 · EASTER EGG #9", ["EL COCHE DE", "PAUL WALKER"]),
  ("es5-tortugas", V, _i("Detalle número seis:"), _i("Detalle número siete:"), "GTA 6 · EASTER EGG #6", ["4 TORTUGAS", "Y UNA RATA"]),
  ("es6-portal", V, _i("Detalle número trece:"), _i("Y estos fueron"), "GTA 6 · EASTER EGG #13", ["UN PORTAL", "AL PASADO"]),
]
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
def esc(s): return s.replace("{", "(").replace("}", ")")
solo = sys.argv[1:]  # ids opcionales
for sid, vid, i0, fin, tag, tit in SH:
    if solo and sid not in solo: continue
    segs = json.load(open(f"{R}/{vid}/segmentos.json"))
    words = json.load(open(f"{R}/{vid}/transcript.json"))
    t0 = segs[i0]["ini"] - 0.12
    t1 = (segs[fin]["ini"] - 0.08) if isinstance(fin, int) else fin
    dur = t1 - t0
    ev = []
    # título y etiqueta fijos
    ev.append(f"Dialogue: 1,{ts(0)},{ts(dur)},Tag,,0,0,0,,{tag}")
    ev.append(f"Dialogue: 1,{ts(0)},{ts(dur)},Tit,,0,0,0,,{{\\c&HFFFFFF&}}{esc(tit[0])}\\N{{\\c&H15CCFA&}}{esc(tit[1])}")
    ev.append(f"Dialogue: 1,{ts(0)},{ts(dur)},Cta,,0,0,0,,VÍDEO COMPLETO EN EL CANAL")
    W = [w for w in words if w["start"] >= t0 - 0.05 and w["end"] <= t1 + 0.3]
    # grupos de 3 palabras; la palabra que suena, en amarillo
    for g in range(0, len(W), 3):
        grp = W[g:g + 3]
        for k, w in enumerate(grp):
            a = w["start"] - t0
            b = (grp[k + 1]["start"] if k + 1 < len(grp) else (W[g + 3]["start"] if g + 3 < len(W) else w["end"] + 0.3)) - t0
            b = min(b, dur)
            txt = " ".join((f"{{\\c&H15CCFA&\\fscx108\\fscy108}}{esc(x['text'].upper())}{{\\c&HFFFFFF&\\fscx100\\fscy100}}" if j == k else esc(x["text"].upper())) for j, x in enumerate(grp))
            ev.append(f"Dialogue: 0,{ts(max(0,a))},{ts(b)},Sub,,0,0,0,,{txt}")
    ass = f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Anton,108,&H00FFFFFF,&H00FFFFFF,&H000A0A0A,&H80000000,0,0,0,0,100,100,1,0,1,9,5,8,60,60,1330,1
Style: Tit,Anton,124,&H00FFFFFF,&H00FFFFFF,&H000A0A0A,&H80000000,0,0,0,0,100,100,1,0,1,11,7,8,50,50,250,1
Style: Tag,Anton,62,&H000A0A0A,&H000A0A0A,&H0015CCFA,&H0015CCFA,0,0,0,0,100,100,2,0,3,16,0,8,50,50,120,1
Style: Cta,Anton,64,&H000A0A0A,&H000A0A0A,&H00FFFFFF,&H00FFFFFF,0,0,0,0,100,100,2,0,3,18,0,2,50,50,140,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + "\n".join(ev) + "\n"
    open(f"{OUT}/{sid}.ass", "w").write(ass)
    src = f"{R}/{vid}/{vid}-SIN-SUBTITULOS.mp4"
    fc = ("[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.28:saturation=1.2[bg];"
          "[b]scale=1080:-2,pad=1080:iw*9/16+16:0:8:color=0x0a0a0a[fg];"
          f"[bg][fg]overlay=0:(H-h)/2-40,ass={OUT}/{sid}.ass:fontsdir={FONTS},format=yuv420p[v];"
          f"[0:a]afade=t=in:d=0.12,afade=t=out:st={dur-0.45:.2f}:d=0.45[au]")
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{t0:.3f}", "-t", f"{dur:.3f}", "-i", src, "-filter_complex", fc,
           "-map", "[v]", "-map", "[au]", "-c:v", "libx264", "-crf", "20", "-preset", "medium", "-r", "30", "-c:a", "aac", "-b:a", "192k",
           "-movflags", "+faststart", f"{OUT}/{sid}.mp4"]
    subprocess.run(cmd, check=True)
    print(sid, f"{dur:.1f}s")
