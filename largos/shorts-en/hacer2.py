# Shorts verticales (1080x1920) de los vídeos largos, con cierre «Subscribe and follow for more!».
# Uso: python3 shorts-en/hacer2.py [id ...]
import json, subprocess, sys, os
R = "/home/user/video-animado-vertical-100/largos"
OUT = f"{R}/shorts-en"
FONTS = f"{R}/shorts-es/fonts"
CTA = {"en": (f"{OUT}/cta/en.wav", "SUBSCRIBE", "AND FOLLOW FOR MORE!", "FULL VIDEO ON THE CHANNEL"),
       "es": (f"{OUT}/cta/es.wav", "¡SUSCRÍBETE!", "Y SÍGUEME PARA MÁS CONTENIDO", "VÍDEO COMPLETO EN EL CANAL")}
# id, vídeo, segmento inicial, segmento final (exclusivo), etiqueta, título (2 líneas), idioma
SH = [
  ("e01-follow", "en-02-npcs", 14, 22, "GTA 6 · DETAIL #2", ["DON'T FOLLOW", "PEOPLE IN GTA 6"], "en"),
  ("e02-witness", "en-02-npcs", 22, 29, "GTA 6 · DETAIL #3", ["CARRY A BODY", "AND THEY SEE IT"], "en"),
  ("e03-houses", "en-02-npcs", 29, 37, "GTA 6 · DETAIL #4", ["YOU CAN ENTER", "PEOPLE'S HOUSES"], "en"),
  ("e04-dog", "en-02-npcs", 51, 56, "GTA 6 · DETAIL #7", ["DON'T YELL AT", "THEIR DOG"], "en"),
  ("e05-lucia", "en-02-npcs", 89, 93, "GTA 6 · DETAIL #13", ["LUCIA GETS", "IMPATIENT"], "en"),
  ("e06-taser", "en-02-npcs", 80, 84, "GTA 6 · DETAIL #11", ["THE TASER", "IN GTA 6"], "en"),
  ("e07-crashes", "en-01-fisicas", 25, 32, "GTA 6 · DETAIL #4", ["CARS CRUMPLE", "LIKE NEVER BEFORE"], "en"),
  ("e08-tires", "en-01-fisicas", 32, 37, "GTA 6 · DETAIL #5", ["TIRES WEAR OUT", "IN GTA 6"], "en"),
  ("e09-doors", "en-01-fisicas", 109, 117, "GTA 6 · DETAIL #17", ["PARK TOO CLOSE?", "DOOR WON'T OPEN"], "en"),
  ("e10-qr", "en-03-ciudad", 119, 126, "GTA 6 · DETAIL #18", ["GTA 6 HAS", "SECRET QR CODES"], "en"),
  ("e11-bridges", "en-03-ciudad", 18, 24, "GTA 6 · DETAIL #3", ["THE BRIDGES", "ACTUALLY RISE"], "en"),
  ("e12-drive", "en-03-ciudad", 62, 69, "GTA 6 · DETAIL #10", ["EAT WITHOUT", "LEAVING YOUR CAR"], "en"),
]
def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"
def esc(s): return s.replace("{", "(").replace("}", ")")
HEAD = """[Script Info]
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
Style: Sus,Anton,150,&H00FFFFFF,&H00FFFFFF,&H002626DC,&H002626DC,0,0,0,0,100,100,3,0,3,34,0,5,60,60,0,1
Style: Fol,Anton,96,&H0015CCFA,&H0015CCFA,&H000A0A0A,&H80000000,0,0,0,0,100,100,2,0,1,9,5,5,60,60,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
solo = sys.argv[1:]
for sid, vid, i0, i1, tag, tit, lang in SH:
    if solo and sid not in solo: continue
    cta_wav, sus, fol, full = CTA[lang]
    segs = json.load(open(f"{R}/{vid}/segmentos.json"))
    words = json.load(open(f"{R}/{vid}/transcript.json"))
    t0 = segs[i0]["ini"] - 0.12
    t1 = segs[i1]["ini"] - 0.08
    dur = t1 - t0
    ev = [f"Dialogue: 1,{ts(0)},{ts(dur)},Tag,,0,0,0,,{tag}",
          f"Dialogue: 1,{ts(0)},{ts(dur)},Tit,,0,0,0,,{{\\c&HFFFFFF&}}{esc(tit[0])}\\N{{\\c&H15CCFA&}}{esc(tit[1])}",
          f"Dialogue: 1,{ts(0)},{ts(dur)},Cta,,0,0,0,,{full}"]
    W = [w for w in words if w["start"] >= t0 - 0.05 and w["end"] <= t1 + 0.3]
    for g in range(0, len(W), 3):
        grp = W[g:g + 3]
        for k, w in enumerate(grp):
            a = w["start"] - t0
            b = min((grp[k + 1]["start"] if k + 1 < len(grp) else (W[g + 3]["start"] if g + 3 < len(W) else w["end"] + 0.3)) - t0, dur)
            txt = " ".join((f"{{\\c&H15CCFA&\\fscx108\\fscy108}}{esc(x['text'].upper())}{{\\c&HFFFFFF&\\fscx100\\fscy100}}" if j == k else esc(x["text"].upper())) for j, x in enumerate(grp))
            ev.append(f"Dialogue: 0,{ts(max(0, a))},{ts(b)},Sub,,0,0,0,,{txt}")
    open(f"{OUT}/{sid}.ass", "w").write(HEAD + "\n".join(ev) + "\n")
    # cierre: 2,8 s con el último fotograma oscurecido, botón SUSCRÍBETE y la voz del gancho
    dc = 2.8
    ce = [f"Dialogue: 0,{ts(0)},{ts(dc)},Sus,,0,0,0,,{{\\pos(540,860)\\fad(120,0)\\t(0,180,\\fscx112\\fscy112)\\t(180,360,\\fscx100\\fscy100)}}{sus}",
          f"Dialogue: 0,{ts(0.25)},{ts(dc)},Fol,,0,0,0,,{{\\pos(540,1080)\\fad(150,0)}}{fol}"]
    open(f"{OUT}/{sid}-cta.ass", "w").write(HEAD + "\n".join(ce) + "\n")
    src = f"{R}/{vid}/{vid}-SIN-SUBTITULOS.mp4"
    fc = ("[0:v]split[a][b];[a]scale=-2:1920,crop=1080:1920,boxblur=28:2,eq=brightness=-0.28:saturation=1.2[bg];"
          "[b]scale=1080:-2,pad=1080:iw*9/16+16:0:8:color=0x0a0a0a[fg];"
          f"[bg][fg]overlay=0:(H-h)/2-40,ass={OUT}/{sid}.ass:fontsdir={FONTS},format=yuv420p,setsar=1,fps=30,split[v][vl];"
          f"[vl]trim=start={dur - 0.05:.3f},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration={dc},trim=duration={dc},"
          f"boxblur=10:1,eq=brightness=-0.35,ass={OUT}/{sid}-cta.ass:fontsdir={FONTS},format=yuv420p,setsar=1,fps=30[vc];"
          f"[0:a]afade=t=in:d=0.12,afade=t=out:st={dur - 0.3:.2f}:d=0.3,aresample=48000,aformat=channel_layouts=stereo[au];"
          f"[1:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=duration={dc},volume=1.6[ac];"
          "[v][au][vc][ac]concat=n=2:v=1:a=1[vo][ao]")
    cmd = ["ffmpeg", "-v", "error", "-y", "-ss", f"{t0:.3f}", "-t", f"{dur:.3f}", "-i", src, "-i", cta_wav,
           "-filter_complex", fc, "-map", "[vo]", "-map", "[ao]", "-c:v", "libx264", "-crf", "20", "-preset", "medium",
           "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{OUT}/{sid}.mp4"]
    subprocess.run(cmd, check=True)
    print(sid, f"{dur + dc:.1f}s")
