"""Crea la versión inglesa de escenas.mjs: copia la española y cambia los textos en pantalla.
Uso: python3 traducir.py 01-fisicas en-01-fisicas   (lee en-01-fisicas/textos.json: {"textos": {es: en}, "clave": [...]})
Las anclas S("…")/Sf("…") siguen en español: arte.mjs las resuelve en la frase inglesa paralela."""
import json, re, sys, os
es, en = sys.argv[1:3]
src = open(os.path.join(es, "escenas.mjs"), encoding="utf-8").read()
cfg = json.load(open(os.path.join(en, "textos.json"), encoding="utf-8"))
# proteger anclas
anclas = []
def tapa(m):
    anclas.append(m.group(0)); return f"\x00{len(anclas) - 1}\x00"
s = re.sub(r'\bSf?\("[^"]*"(?:, *\d+)?\)', tapa, src)
for a, b in sorted(cfg["textos"].items(), key=lambda kv: -len(kv[0])):
    n = s.count(a)
    if n == 0: sys.exit(f"no aparece: {a!r}")
    s = s.replace(a, b)
s = re.sub(r"\x00(\d+)\x00", lambda m: anclas[int(m.group(1))], s)
s = re.sub(r"clave: \[[^\]]*\]", "clave: " + json.dumps(cfg["clave"], ensure_ascii=False), s, flags=re.S)
cab = f'process.env.IDIOMA = "en";\nprocess.env.ES_DIR = new URL("../{es}/", import.meta.url).pathname;\n'
# las asignaciones van tras los import (los import se evalúan antes de todos modos; arte lee el entorno al llamar)
i = s.index("\n", s.rindex("\nimport ") + 1) + 1
s = s[:i] + cab + s[i:]
open(os.path.join(en, "escenas.mjs"), "w", encoding="utf-8").write(s)
quedan = sorted(set(re.findall(r"[¡¿][^\"<`]{1,40}|\b\w*[áéíóúñÁÉÍÓÚÑ]\w*\b", re.sub(r'\bSf?\("[^"]*"', "", s.split("clave:")[0]))))
print("hecho ·", len(cfg["textos"]), "textos · restos con acentos:", quedan[:80])
