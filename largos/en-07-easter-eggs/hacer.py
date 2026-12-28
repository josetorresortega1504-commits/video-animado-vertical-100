"""Crea escenas.mjs en inglés a partir de 07-easter-eggs/escenas.mjs. Uso: python3 en-07-easter-eggs/hacer.py (desde largos/)
Las anclas S/Sw siguen en español; Sw busca la palabra inglesa equivalente en transcript.json."""
import json, re, sys
s = open("07-easter-eggs/escenas.mjs", encoding="utf-8").read()
anc = []
def tapa(m): anc.append(m.group(0)); return f"\x00{len(anc)-1}\x00"
s = re.sub(r'\bS[fw]?\("[^"]*"(?:, *(?:"[^"]*"|\d+))?\)', tapa, s)
T = {
"13 EASTER EGGS<br><em>DE GTA 6</em>": "13 EASTER EGGS<br><em>IN GTA 6</em>",
'"HUEVOS DE PASCUA"': '"EASTER EGGS"', '"MONSTRUOS"': '"MONSTERS"', '"EXTRATERRESTRES"': '"ALIENS"', '"PELÍCULAS"': '"MOVIES"',
"EL ÚLTIMO: VUELTA AL PASADO": "THE LAST ONE: BACK IN TIME",
'"Un huevo de Pascua de verdad"': '"An actual Easter egg"', '"El perro de la moto acuática"': '"The jet ski dog"', '"El loro que habla"': '"The talking parrot"',
'"El Skunk Ape"': '"The Skunk Ape"', '"El ovni"': '"The UFO"', '"Las tortugas de la alcantarilla"': '"The turtles in the sewer"', '"El payaso del ascensor"': '"The clown in the elevator"',
'"Las gorras de Mario y Luigi"': '"The Mario and Luigi caps"', '"El coche de Paul Walker"': '"The Fast and Furious car"', '"Los guiños a Dexter"': '"The Dexter references"',
'"El dispensador de agua"': '"The water cooler"', '"El portal a Vice City"': '"The portal to Vice City"',
"NIDO CON HUEVOS": "NEST FULL OF EGGS", "EASTER EGG = HUEVO DE PASCUA": "A LITERAL EASTER EGG", "≈ 7 MIN DE SUBIDA": "A VERY LONG CLIMB", "¡ESCENA SECRETA!": "SECRET CUTSCENE!", "GUIÑO A GTA VICE CITY": "LIKE IN GTA VICE CITY",
"¡UN PERRO!": "A DOG!", "¡GUAU!": "WOOF!", "MAR ABIERTO · ESPERA UNOS MINUTOS": "OPEN OCEAN · WAIT A FEW MINUTES", "+1.000 $": "$1,200+", "ISLA SECRETA DE PERROS": "SECRET DOG ISLAND", "CAMBIA DE SITIO CADA VEZ": "IT APPEARS NEAR YOU",
"LORO ROJO": "RED PARROT", "¡TENGO UNA PISTA!": "I'VE GOT A CLUE!", "¡DINERO!": "MONEY!", "KEY LENTO · TIENDA DE LICORES": "KEY LENTO · LIQUOR STORE", "ANIMALES EXÓTICOS ILEGALES": "ILLEGAL EXOTIC ANIMALS",
'"DRON"': '"DRONE"', "LEYENDA DE FLORIDA": "FLORIDA LEGEND", "CAZADOR: KIRK": "HUNTER: KIRK", "PANTANOS AL SUR DE HAMLET": "SWAMPS SOUTH OF HAMLET",
"¡ABDUCCIÓN!": "ABDUCTION!", "DESPUÉS DE LAS 2:00 AM": "AFTER 2:00 AM", "CONDADO DE KELLY": "KELLY COUNTY", "TROFEO SECRETO": "TROPHY UNLOCKED", "«LA VERDAD ESTÁ AHÍ FUERA»": "THE TRUTH IS OUT THERE", "HOMENAJE A EXPEDIENTE X": "A NOD TO THE X-FILES",
">RATA<": ">RAT<", "LÍQUIDO VERDE": "GREEN SLIME", "ALCANTARILLA · NORTE DE LEONIDA": "STORM DRAIN · UP NORTH", "HOMENAJE A LAS TORTUGAS NINJA": "NINJA TURTLES TRIBUTE", "DESPUÉS DE LAS 22:00 · ACÉRCATE DESPACIO": "GO AFTER 10:00 PM",
"BOTÓN: AZOTEA": "BUTTON: ROOF", "¡UN PAYASO!": "A CLOWN!", "HOMENAJE A LA PELÍCULA «IT»": "TRIBUTE TO THE MOVIE “IT”",
"BLOQUE FLOTANTE": "FLOATING BLOCK", "FÁBRICA DE PAPEL · MONTE KALAGA": "OLD PAPER MILL · MOUNT KALAGA", "HOMENAJE A MARIO Y LUIGI": "MARIO & LUIGI TRIBUTE",
"DEPORTIVO VERDE": "GREEN SPORTS CAR", "UN GARAJE DE VICE CITY": "GARAGE · VESPUCCI ISLAND", "HOMENAJE A FAST AND FURIOUS": "FAST & FURIOUS TRIBUTE", "¡PUEDES QUEDÁRTELO!": "YOU CAN KEEP IT!",
"PREMIO: AMETRALLADORA": "REWARD: SMALL SMG", "VE SOLO · A MEDIODÍA": "GO ALONE · AROUND NOON",
"BARCO DE PESCA": "BOAT", "EL ASESINO DE LA TRINIDAD": "THE TRINITY KILLER", "HOMENAJE A LA SERIE DEXTER": "TRIBUTE TO THE SHOW DEXTER", "+ UNA HABITACIÓN ESCONDIDA": "+ A TOOL KIT ON THE ROOF", '"door-closed"': '"wrench"',
"AGUJERO": "BULLET HOLE", "EL AGUA SE QUEDA AQUÍ": "THE WATER STOPS HERE", "SUELO MOJADO": "WET FLOOR", "PURA FÍSICA": "PURE PHYSICS", "MÁS AGUJEROS = SE VACÍA MÁS RÁPIDO": "LOWER HOLE = MORE WATER OUT",
"CAMISA HAWAIANA AZUL": "BLUE HAWAIIAN SHIRT", "LA MOTO": "MOTORCYCLE", "EL MÁS DIFÍCIL": "THE HARDEST ONE", "UN YOUTUBER: 3 DÍAS PARA ENCONTRARLO": "A YOUTUBER: 3 DAYS TO SOLVE IT", "PASO ${n}": "STEP ${n}", "VUELTA A LA VICE CITY CLÁSICA": "BACK TO CLASSIC VICE CITY", "SEGÚN LAS GUÍAS": "ACCORDING TO GUIDES",
"¿CUÁL VAS A BUSCAR PRIMERO?": "WHICH ONE WILL YOU LOOK FOR FIRST?",
}
for a, b in sorted(T.items(), key=lambda kv: -len(kv[0])):
    if a not in s: sys.exit(f"no aparece: {a}")
    s = s.replace(a, b)
s = re.sub(r"\x00(\d+)\x00", lambda m: anc[int(m.group(1))], s)
s = re.sub(r"clave: \[[^\]]*\]", 'clave: ["easter", "egg", "eggs", "secret", "dogs", "parrot", "UFO", "turtles", "clown", "caps", "Scarface", "Dexter", "portal"]', s)
PAL = {"uno de ellos": "one", "hay un bloque": "floating", "condado": "Kelly", "negocio": "illegal", "deportivo": "green", "cuatro": "four", "una rata": "one rat", "Asesino": "Trinity", "Dexter": "Dexter", "líquido": "glowing",
 "Huevos": "Easter", "extraterrestres": "aliens", "monstruos": "monsters", "películas": "movie", "un dron": "drone", "la camisa": "blue", "la moto": "motorcycle", "hasta la altura": "level", "te suelta": "clue", "se abre": "opens", "te espera": "clown",
 "vas a oír": "barking", "tiroteo": "ambush", "te lleva": "takes", "varios pasos": "activate", "un cazador": "hunter", "barco": "boat", "habitación": "tool", "puedes": "drive", "se activa": "triggers", "desbloqueas": "unlock", "la L": "L"}
ini, fin = s.index("const SEG ="), s.index("const TOTAL =")
s = s[:ini] + f'''const SEG = JSON.parse(fs.readFileSync(path.join(process.env.ES_DIR, "segmentos.json"), "utf8"));
const SEGEN = JSON.parse(fs.readFileSync(path.join(DIR, "segmentos.json"), "utf8")), PALS = JSON.parse(fs.readFileSync(path.join(DIR, "transcript.json"), "utf8"));
const PAL = {json.dumps(PAL, ensure_ascii=False)};
const lim_ = (x) => x.toLowerCase().replace(/[^a-z0-9 ]/g, "");
const Sw = (frase, palabra) => {{
  const i0 = SEG.findIndex((x) => x.texto.includes(frase));
  for (let j = i0; j < Math.min(SEG.length, i0 + 3); j++) if (SEG[j].texto.includes(palabra)) {{
    const g = SEGEN[j], en = lim_(PAL[palabra]).split(" "), w = PALS.filter((x) => x.start >= g.ini - 0.02 && x.start < g.fin);
    const k = w.findIndex((_, i) => en.every((e, m) => w[i + m] && lim_(w[i + m].text) === e));
    if (k >= 0) return w[k].start;
    throw new Error(`Sw: «${{PAL[palabra]}}» no está en «${{g.texto}}»`);
  }}
  throw new Error(`Sw: «${{palabra}}» / «${{frase}}»`);
}};

''' + s[fin:]
s = s.replace("[820, 380]", "[720, 400]")  # el segundo agujero quedaba fuera del bidón
s = s.replace('path.join(DIR, "img"', 'path.join(process.env.ES_DIR, "img"')
s = s.replace('process.env.MASCOTA3D = "1";', 'process.env.MASCOTA3D = "1"; process.env.IDIOMA = "en"; process.env.ES_DIR = path.join(DIR, "../07-easter-eggs/");', 1)
open("en-07-easter-eggs/escenas.mjs", "w", encoding="utf-8").write(s)
resto = re.sub(r'\bS[fw]?\("[^"]*"(?:, *(?:"[^"]*"|\d+))?\)', "", s.split("const TOTAL")[1])
resto = "\n".join(l.split("//")[0] for l in resto.split("\n"))
print("restos:", sorted(set(re.findall(r"\b\w*[áéíóúñÁÉÍÓÚÑ]\w*\b", resto))))
