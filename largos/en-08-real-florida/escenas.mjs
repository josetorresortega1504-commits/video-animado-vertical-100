// Largo en-08 · Real Florida behind GTA 6 (1920×1080, ~3,5 min) · estilo detallado, inglés
// Ilustraciones propias (img/) hechas en local con Z-Image-Turbo (Apache 2.0).
// Fuentes en PUBLICAR/en-08-real-florida.md
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
import { IMG, ilu, circulo, dibujar, eti, ver, globo, flash, capaFlash, CSS } from "../detallado.mjs";
const { T, add, sfx, r3, icono } = A;

const DIR = path.dirname(fileURLToPath(import.meta.url));
process.env.MASCOTA3D = "1"; process.env.IDIOMA = "en";
A.iniciar(DIR, {});
fs.mkdirSync(path.join(DIR, "video/assets/img"), { recursive: true });
for (const f of fs.readdirSync(path.join(DIR, "img"))) { fs.copyFileSync(path.join(DIR, "img", f), path.join(DIR, "video/assets/img", f)); IMG[f.replace(/\.\w+$/, "")] = `assets/img/${f}`; }

const S = A.S;
const SEG = JSON.parse(fs.readFileSync(path.join(DIR, "segmentos.json"), "utf8")), PAL = JSON.parse(fs.readFileSync(path.join(DIR, "transcript.json"), "utf8"));
const lim = (x) => x.toLowerCase().replace(/[^a-z0-9 ]/g, "");
/** Instante exacto de una palabra (o varias) dentro de la frase que contiene `frase`. */
const Sw = (frase, palabra) => {
  const g = SEG.find((x) => x.texto.includes(frase)); if (!g) throw new Error(`Sw: ${frase}`);
  const w = PAL.filter((x) => x.start >= g.ini - 0.02 && x.start < g.fin), en = lim(palabra).split(" ");
  const k = w.findIndex((_, i) => en.every((e, m) => w[i + m] && lim(w[i + m].text) === e));
  if (k < 0) throw new Error(`Sw: «${palabra}» no está en «${g.texto}»`);
  return w[k].start;
};
const N = [["Number one", "The gator in the store"], ["Number two", "The gator in the pool"], ["Number three", "The giant roadside animal"], ["Number four", "The pastel hotels"],
  ["Number five", "The endless bridge"], ["Number six", "The giant snakes"], ["Number seven", "The sugar town"], ["And number eight", "The fake one"]];
const tOut = S("So, which one surprised"), ini = N.map(([a]) => S(a)), fin = (k) => ini[k + 1] ?? tOut;
T.CAPAS.push(A.PROG);
N.forEach(([, tit], k) => A.marcador(k + 1, N.length, tit, ini[k], fin(k)));
A.presentador(0.4, tOut);
/** Rótulo de portada de cada punto. */
const titular = (id, txt, k, color, size = 100) => { ver(`#${id}`, ini[k] + 0.3, { fuera: ini[k] + 3, desde: "opacity:0, scale:1.5", sonido: "golpe" }); return A.rotulo(id, txt, { y: 170, size, color }); };
/** Sello REAL / FAKE. */
const sello = (id, txt, x, y, color) => `<div class="sello" id="${id}" style="left:${x}px; top:${y}px; color:${color}; border-color:${color}">${txt}</div>`;
const golpeSello = (id, t, fuera) => { ver(`#${id}`, t, { fuera, desde: "opacity:0, scale:2.4", sonido: "impacto" }); };

{ // ======================= intro
  const t1 = ini[0], tP = S("Rockstar's Leonida"), tS = S("Here are seven"), tG = S("See if you can");
  ilu("intro", "intro", 0, t1, {
    cam: [[0, 1.3, 0, 40], [2.4, 1.05, 0, 0], [tP, 1.08, 120, 0], [tS, 1.16, -120, 0], [tG, 1.04, 0, 0], [t1, 1.12, 0, 0]],
    luces: [[1500, 260, 520, 400, "rgba(255,190,110,.5)"]], brillo: [700, 420, 620, 420], dentro: capaFlash("intro"),
    fuera: `<div class="intro-tit t8" id="i-tit">REAL FLORIDA<br><em>IN GTA 6</em></div>
      ${eti("i-e1", "map", "LEONIDA = FLORIDA", 640, 190, { size: 56 })}
      ${sello("i-s1", "7 REAL", 330, 300, "#4ade80")}${sello("i-s2", "1 FAKE", 1000, 420, "#f87171")}
      ${eti("i-e2", "circle-help", "WHICH ONE IS FAKE?", 600, 220, { size: 64 })}`,
  });
  ver("#i-tit", 0.25, { fuera: tP - 0.1, desde: "opacity:0, scale:1.6", sonido: "golpe" });
  ver("#i-e1", tP + 0.4, { fuera: tS - 0.1 });
  golpeSello("i-s1", Sw("Here are seven", "seven"), tG - 0.1); golpeSello("i-s2", Sw("Here are seven", "one"), tG - 0.1);
  ver("#i-e2", tG + 0.2, { fuera: t1 - 0.2 });
}
{ // ======================= 1 · tienda
  const t0 = ini[0], t1 = fin(0), tSo = S("Sounds made up"), tJ = S("In twenty eighteen"), tM = S("And one month"), tF = S("So in GTA 6");
  ilu("e1", "tienda", t0, t1, {
    cam: [[t0, 1.25, -120, -60], [t0 + 2.4, 1.03, 0, 0], [tSo, 1.05, 0, 0], [tJ, 1.12, 160, 40], [tJ + 1, 1.3, 260, 90], [tM, 1.3, 260, 90], [tM + 1, 1.05, 0, 0], [tF, 1.08, 0, 0], [tF + 1.2, 1.32, -160, -120], [t1, 1.36, -170, -130]],
    luces: [[760, 330, 760, 260, "rgba(150,220,255,.45)", "neon"], [700, 60, 700, 90, "rgba(255,255,240,.6)"]], brillo: [500, 230, 600, 260],
    dentro: circulo("e1-o", 1240, 690, 330, { ry: 200, texto: "JUST SHOPPING", lado: "arriba" }) + globo("e1-g", "UH... HELLO?", 640, 215),
    fuera: titular("e1-r", "ALLIGATOR IN THE STORE", 0, "#fde68a") + sello("e1-s", "REAL", 1330, 200, "#4ade80")
      + eti("e1-a", "calendar", "JACKSONVILLE · 2018", 80, 190) + eti("e1-b", "beer", "A BEER RUN... WITH A GATOR", 80, 290) + eti("e1-c", "ruler", "ANOTHER STORE: A 3-FOOT GATOR", 80, 190),
  });
  dibujar("e1-o", Sw("In the first trailer, an alligator", "walks"), { fuera: tSo - 0.1 }); ver("#e1-g", tSo + 0.2, { fuera: tJ - 0.1 });
  ver("#e1-a", tJ + 0.2, { fuera: tM - 0.1 }); ver("#e1-b", Sw("In twenty eighteen", "beer"), { fuera: tM - 0.1 }); golpeSello("e1-s", Sw("In twenty eighteen", "live"), tM - 0.1);
  ver("#e1-c", Sw("And one month", "three"), { fuera: tF - 0.1 });
}
{ // ======================= 2 · piscina
  const t0 = ini[1], t1 = fin(1), tT = S("That same trailer"), tR = S("In Florida, that's just"), tF = S("In twenty twenty two"), tW = S("It weighed"), tY = S("So yes, in Florida");
  ilu("e2", "piscina", t0, t1, {
    cam: [[t0, 1.22, 0, -80], [t0 + 2.2, 1.03, 0, 0], [tR, 1.08, 0, 0], [tF, 1.12, 0, -20], [tF + 1.2, 1.24, 0, -70], [tW, 1.26, 0, -80], [tY, 1.26, 0, -80], [tY + 1, 1.02, 0, 0], [t1, 1.06, 0, 0]],
    luces: [[600, 800, 700, 200, "rgba(255,255,255,.4)", "neon"], [1300, 860, 600, 180, "rgba(255,255,255,.35)", "neon"]], brillo: [300, 560, 1200, 480], polvo: "rgba(255,255,255,.8)",
    fuera: titular("e2-r", "ALLIGATOR IN THE POOL", 1, "#7dd3fc") + sello("e2-s", "REAL", 1330, 190, "#4ade80") + eti("e2-t", "calendar", "JUST A REGULAR TUESDAY", 80, 190)
      + eti("e2-a", "ruler", "ALMOST 11 FEET LONG", 80, 190, { size: 56 }) + eti("e2-b", "weight", "550 POUNDS", 80, 310, { size: 56 }) + eti("e2-c", "eye", "LOOK BEFORE YOU JUMP", 80, 190, { size: 56, color: "#f87171" }),
  });
  ver("#e2-t", tR + 0.4, { fuera: tF - 0.1 }); golpeSello("e2-s", tF + 0.4, tY - 0.1);
  ver("#e2-a", Sw("In twenty twenty two", "eleven") - 0.3, { fuera: tY - 0.1 }); ver("#e2-b", Sw("It weighed", "five"), { fuera: tY - 0.1, sonido: "golpe" });
  ver("#e2-c", Sw("So yes, in Florida", "look"), { fuera: t1 - 0.2 });
}
{ // ======================= 3 · animal gigante
  const t0 = ini[2], t1 = fin(2), tB = S("They think it's a nod"), tS = S("She stands"), tP = S("People drive");
  ilu("e3a", "ballena", t0, tB, {
    cam: [[t0, 1.2, 0, 0], [t0 + 2, 1.02, 0, 0], [tB, 1.12, 0, 0]], brillo: [500, 150, 900, 600],
    fuera: titular("e3-r", "GIANT ROADSIDE ANIMAL", 2, "#7dd3fc") + eti("e3-g", "gamepad-2", "IN THE GAME: THE WONDER WHALE", 80, 190),
  });
  ver("#e3-g", Sw("In the game's version", "whale") - 0.2, { fuera: tB - 0.1 });
  ilu("e3b", "langosta", tB, t1, {
    corte: "seco", cam: [[tB, 1.25, 0, 60], [tB + 2, 1.02, 0, 0], [tS, 1.03, 0, 0], [tP, 1.08, 0, 0], [tP + 1, 1.25, 0, -100], [t1, 1.3, 0, -110]], brillo: [500, 100, 900, 800],
    dentro: `<div class="cota v" id="e3-v"><b>30 FT</b></div><div class="cota h" id="e3-h"><b>40 FT</b></div>`,
    fuera: A.rotulo("e3-n", "BETSY THE LOBSTER", { y: 170, size: 100, color: "#fb923c" }) + sello("e3-s", "REAL", 1330, 190, "#4ade80") + eti("e3-k", "map-pin", "ISLAMORADA · FLORIDA KEYS", 80, 190, { color: "#f87171" }),
  });
  ver("#e3-n", Sw("They think it's a nod", "Betsy"), { fuera: tS - 0.1, desde: "opacity:0, scale:1.4", sonido: "golpe" });
  ver("#e3-k", tS + 0.2, { fuera: t1 - 0.2 }); ver("#e3-v", Sw("She stands", "thirty"), { fuera: tP - 0.1, sonido: "whoosh" }); ver("#e3-h", Sw("She stands", "forty"), { fuera: tP - 0.1, sonido: "whoosh" });
  golpeSello("e3-s", tP + 0.3, t1 - 0.2); flash("e3b", Sw("People drive", "picture"));
}
{ // ======================= 4 · hoteles
  const t0 = ini[3], t1 = fin(3), tR = S("The real ones are"), tA = S("The style is called"), tC = S("One of the most famous"), tY = S("And yes, you can walk");
  ilu("e4", "hoteles", t0, t1, {
    cam: [[t0, 1.2, 160, 0], [t0 + 2, 1.03, 0, 0], [tR, 1.06, 0, 0], [tA, 1.18, 170, 40], [tC, 1.18, 170, 40], [tC + 1.4, 1.22, -170, 40], [tY, 1.24, -180, 40], [tY + 1, 1.03, 0, 0], [t1, 1.07, 0, 0]],
    luces: [[500, 420, 700, 500, "rgba(255,110,200,.32)", "neon"], [1300, 420, 700, 500, "rgba(90,200,255,.32)", "neon"], [960, 960, 1400, 200, "rgba(255,150,220,.3)"]], brillo: [300, 760, 1300, 300],
    fuera: titular("e4-r", "THE PASTEL HOTELS", 3, "#f0abfc") + sello("e4-s", "REAL", 1330, 190, "#4ade80") + eti("e4-g", "gamepad-2", "GAME: OCEAN BEACH", 80, 190) + eti("e4-b", "map-pin", "REAL LIFE: OCEAN DRIVE, MIAMI BEACH", 80, 290, { color: "#f87171" })
      + eti("e4-a", "building-2", "ART DECO · 1930s", 80, 190, { size: 56, color: "#f0abfc" }) + eti("e4-c", "hotel", "COLONY HOTEL · 1935", 80, 190, { size: 56, color: "#7dd3fc" }),
  });
  ver("#e4-g", ini[3] + 3.1, { fuera: tA - 0.1 }); ver("#e4-b", tR + 0.4, { fuera: tA - 0.1 }); ver("#e4-a", Sw("The style is called", "Art"), { fuera: tC - 0.1 });
  ver("#e4-c", Sw("One of the most famous", "Colony"), { fuera: t1 - 0.2 }); golpeSello("e4-s", tY + 0.3, t1 - 0.2);
}
{ // ======================= 5 · puente
  const t0 = ini[4], t1 = fin(4), tL = S("It looks a lot"), tF = S("And here's a funny"), tO = S("Right next to it");
  ilu("e5", "puente", t0, t1, {
    cam: [[t0, 1.25, 0, 60], [t0 + 2.4, 1.03, 0, 0], [tF, 1.1, 0, 0], [tO, 1.1, 0, 0], [tO + 1.2, 1.25, 0, -40], [t1, 1.3, 0, -50]],
    luces: [[500, 700, 700, 160, "rgba(255,255,255,.45)", "neon"], [1500, 760, 600, 160, "rgba(255,255,255,.4)", "neon"]], brillo: [100, 500, 1700, 500], polvo: "rgba(255,255,255,.7)",
    fuera: titular("e5-r", "THE ENDLESS BRIDGE", 4, "#67e8f9") + sello("e5-s", "REAL", 1330, 190, "#4ade80") + eti("e5-a", "map-pin", "SEVEN MILE BRIDGE · FLORIDA KEYS", 80, 190, { color: "#f87171" })
      + eti("e5-b", "ruler", "7 MILES? ABOUT 6.8!", 80, 290, { size: 56 }) + eti("e5-c", "train-front", "OLD RAILROAD BRIDGE · 1912", 80, 190, { size: 56 }),
  });
  ver("#e5-a", Sw("It looks a lot", "Seven"), { fuera: tO - 0.1 }); golpeSello("e5-s", tL + 0.5, tO - 0.1); ver("#e5-b", Sw("And here's a funny", "little") - 0.3, { fuera: tO - 0.1 }); ver("#e5-c", tO + 0.8, { fuera: t1 - 0.2 });
}
{ // ======================= 6 · pitones
  const t0 = ini[5], t1 = fin(5), tR = S("In real life, Burmese"), tC = S("So every year"), tN = S("In twenty twenty six"), tW = S("The winner caught"), tG = S("That sounds exactly");
  ilu("e6a", "piton", t0, tC, {
    cam: [[t0, 1.03, 0, 0], [t0 + 2.6, 1.22, 0, 0], [tR, 1.24, 0, 0], [tR + 1.2, 1.04, 0, 0], [tC, 1.1, 0, 0]], brillo: [500, 300, 900, 600],
    fuera: titular("e6-r", "THE GIANT SNAKES", 5, "#bef264") + sello("e6-s", "REAL", 1330, 190, "#4ade80") + eti("e6-a", "triangle-alert", "BURMESE PYTHONS · INVASIVE", 80, 190, { color: "#f87171" }),
  });
  ver("#e6-a", tR + 0.4, { fuera: tC - 0.1 }); golpeSello("e6-s", Sw("In real life, Burmese", "invaded"), tC - 0.1);
  ilu("e6b", "caza", tC, t1, {
    corte: "seco", cam: [[tC, 1.2, 0, 0], [tC + 2, 1.03, 0, 0], [tN, 1.06, 0, 0], [tW, 1.1, 0, 0], [tG, 1.2, 0, 0], [tG + 0.8, 1.04, 0, 0], [t1, 1.08, 0, 0]], polvo: "rgba(220,255,120,.95)", nPolvo: 34,
    fuera: A.rotulo("e6-n", "FLORIDA PYTHON CHALLENGE", { y: 170, size: 92, color: "#bef264" }) + eti("e6-b", "calendar", "2026 · 10 DAYS", 80, 190) + `<div class="cifra" id="e6-c">280<small>PYTHONS</small></div>`
      + eti("e6-d", "trophy", "WINNER: 96 PYTHONS", 80, 190, { size: 56 }) + eti("e6-e", "banknote", "$10,000", 80, 310, { size: 64, color: "#4ade80" }) + A.rotulo("e6-m", "SIDE MISSION?", { y: 180, size: 130, color: "#facc15" }),
  });
  ver("#e6-n", tC + 0.6, { fuera: tN - 0.1, desde: "opacity:0, scale:1.4", sonido: "golpe" }); ver("#e6-b", tN + 0.2, { fuera: tW - 0.1 }); ver("#e6-c", Sw("In twenty twenty six", "two hundred"), { fuera: tW - 0.1, desde: "opacity:0, scale:0.3", sonido: "impacto" });
  ver("#e6-d", Sw("The winner caught", "ninety"), { fuera: tG - 0.1 }); ver("#e6-e", Sw("The winner caught", "ten"), { fuera: tG - 0.1, sonido: "monedas" }); ver("#e6-m", Sw("That sounds exactly", "GTA"), { fuera: t1 - 0.2, desde: "opacity:0, scale:1.6", sonido: "subida" });
}
{ // ======================= 7 · azúcar
  const t0 = ini[6], t1 = fin(6), tC = S("Fans connect it"), tK = S("Its nickname"), tD = S("a darker side"), tB = S("And in nearby towns");
  ilu("e7a", "azucar", t0, tD, {
    cam: [[t0, 1.22, 0, 40], [t0 + 2.2, 1.03, 0, 0], [tC, 1.07, 0, 0], [tK, 1.12, 0, 0], [tD, 1.18, 0, 0]], luces: [[1400, 300, 600, 400, "rgba(255,210,130,.4)"]], brillo: [500, 200, 800, 600],
    fuera: titular("e7-r", "THE SUGAR TOWN", 6, "#fde68a") + sello("e7-s", "REAL", 1330, 190, "#4ade80") + eti("e7-g", "gamepad-2", "GAME: AMBROSIA", 80, 190) + eti("e7-a", "map-pin", "REAL LIFE: CLEWISTON, FLORIDA", 80, 290, { color: "#f87171" }) + eti("e7-b", "candy", "AMERICA'S SWEETEST TOWN", 80, 390, { color: "#f9a8d4" }),
  });
  ver("#e7-g", ini[6] + 3.1, { fuera: tD - 0.1 }); ver("#e7-a", Sw("Fans connect it", "Clewiston"), { fuera: tD - 0.1 }); golpeSello("e7-s", Sw("Fans connect it", "real"), tD - 0.1); ver("#e7-b", Sw("Its nickname", "America's"), { fuera: tD - 0.1 });
  const copos = Array.from({ length: 46 }, (_, k) => { const x = (k * 397) % 1920, d = 10 + (k * 7) % 22, v = 4 + (k % 5); add(`tl.fromTo("#cz${k}", {y:-60, x:0, rotation:0}, {y:1160, x:${(k % 2 ? 1 : -1) * (40 + (k * 13) % 90)}, rotation:${200 + k * 20}, duration:${v}, repeat:${Math.ceil((t1 - tD) / v)}, ease:"none", immediateRender:false}, ${r3(tD + ((k * 0.37) % 4))});`); return `<i class="ceniza" id="cz${k}" style="left:${x}px; width:${d}px; height:${Math.round(d * 0.7)}px"></i>`; }).join("");
  ilu("e7b", "ceniza", tD, t1, {
    cam: [[tD, 1.18, 0, 0], [tD + 2.4, 1.03, 0, 0], [tB, 1.06, 0, 0], [t1, 1.2, 0, 0]], polvo: "rgba(255,140,50,.95)", nPolvo: 40,
    luces: [[500, 420, 700, 300, "rgba(255,120,40,.45)", "neon"]], dentro: copos,
    fuera: eti("e7-c", "flame", "CANE FIELDS BURN BEFORE HARVEST", 80, 190, { color: "#fb923c" }) + A.rotulo("e7-n", "“BLACK SNOW”", { y: 180, size: 140, color: "#e5e7eb" }),
  });
  ver("#e7-c", Sw("a darker side", "Farmers"), { fuera: tB - 0.1 }); ver("#e7-n", Sw("And in nearby towns", "black"), { fuera: t1 - 0.15, desde: "opacity:0, scale:1.6", sonido: "golpe" });
}
{ // ======================= 8 · montaña
  const t0 = ini[7], t1 = fin(7), tK = S("If you guessed"), tR = S("But the real Florida"), tB = S("Its highest point"), tL = S("That's the lowest"), tM = S("There are buildings");
  ilu("e8a", "montana", t0, tR, {
    cam: [[t0, 1.25, 0, 80], [t0 + 2.4, 1.03, 0, 0], [tK, 1.05, 0, 0], [tR, 1.16, 0, -20]], luces: [[1300, 200, 700, 400, "rgba(255,220,150,.45)"]], brillo: [600, 200, 700, 700],
    fuera: sello("e8-s", "FAKE", 1300, 190, "#f87171") + A.rotulo("e8-k", "MOUNT KALAGA", { y: 170, size: 120, color: "#fde68a" }) + eti("e8-p", "trees", "NATIONAL PARK · ONLY IN THE GAME", 80, 190),
  });
  golpeSello("e8-s", Sw("And number eight", "fake"), tK - 0.1); ver("#e8-k", Sw("If you guessed", "Mount"), { fuera: S("In GTA 6, it's a national") - 0.1, desde: "opacity:0, scale:1.4", sonido: "subida" }); ver("#e8-p", S("In GTA 6, it's a national") + 0.4, { fuera: tR - 0.1 });
  ilu("e8b", "colina", tR, t1, {
    corte: "seco", cam: [[tR, 1.3, 0, 0], [tR + 2, 1.03, 0, 0], [tL, 1.08, 0, 0], [tM, 1.03, 0, 0], [t1, 1.06, 0, 0]], brillo: [500, 500, 900, 400],
    fuera: A.rotulo("e8-n", "NO MOUNTAINS IN FLORIDA", { y: 170, size: 96, color: "#fde68a" }) + eti("e8-b", "mountain", "BRITTON HILL: 345 FEET", 80, 190, { size: 56 }) + eti("e8-l", "arrow-down", "LOWEST HIGH POINT OF ALL 50 STATES", 80, 310)
      + `<div class="graf" id="e8-g"><div class="ba" style="height:206px"><b>345 ft</b><i id="e8-g1" style="background:#4ade80"></i><span>BRITTON HILL</span></div><div class="ba" style="height:518px"><b>868 ft</b><i id="e8-g2" style="background:#38bdf8"></i><span>PANORAMA TOWER, MIAMI</span></div></div>`,
  });
  ver("#e8-n", tR + 0.4, { fuera: tB - 0.1, desde: "opacity:0, scale:1.4", sonido: "golpe" }); ver("#e8-b", Sw("Its highest point", "Britton"), { fuera: tM - 0.1 }); ver("#e8-l", tL + 0.4, { fuera: tM - 0.1 });
  ver("#e8-g", tM + 0.1, { fuera: t1 - 0.15 });
  [1, 2].forEach((k) => add(`tl.fromTo("#e8-g${k}", {scaleY:0}, {scaleY:1, duration:${k === 1 ? 0.4 : 0.9}, ease:"power2.out", immediateRender:false}, ${r3(tM + 0.3 + (k - 1) * 0.3)});`));
}
A.outro(tOut);
T.CAPAS.push(`<div id="coment" data-layout-ignore>${icono("message-circle", { size: 56, color: "#0a0a0a", stroke: 2.6 })} WHICH ONE SURPRISED YOU THE MOST?</div>`);
A.mostrar("#coment", tOut + 0.6, 0.3, "opacity:0, y:40"); A.ocultar("#coment", S("Follow Fact Nook"));

T.escribirTerror({ css: CSS + `
.intro-tit.t8 { left:210px; width:1500px; top:210px; font-size:210px; } .intro-tit.t8 em { font-size:170px; }
.sello { position:absolute; opacity:0; padding:6px 40px 12px; border:14px solid; border-radius:24px; background:rgba(10,10,10,.82); font-family:"Anton", sans-serif; font-size:130px; line-height:1.1; rotate:-8deg; white-space:nowrap; z-index:9; box-shadow:0 12px 0 rgba(0,0,0,.35); }
.cota { position:absolute; opacity:0; } .cota b { position:absolute; font-family:"Anton", sans-serif; font-weight:400; font-size:76px; color:#facc15; -webkit-text-stroke:12px #0a0a0a; paint-order:stroke fill; white-space:nowrap; }
.cota.v { left:470px; top:150px; height:640px; width:0; border-left:12px solid #facc15; } .cota.v b { right:30px; top:270px; }
.cota.h { left:520px; top:850px; width:900px; height:0; border-top:12px solid #facc15; } .cota.h b { left:360px; top:16px; }
.cifra { position:absolute; left:80px; top:290px; opacity:0; font-family:"Anton", sans-serif; font-size:250px; line-height:1; color:#facc15; -webkit-text-stroke:18px #0a0a0a; paint-order:stroke fill; z-index:8; } .cifra small { display:block; font-size:90px; color:#fff; }
.ceniza { position:absolute; top:0; background:#0c0a09; border-radius:45% 55% 40% 60%; opacity:.85; }
.graf { position:absolute; left:120px; top:180px; width:900px; height:700px; opacity:0; display:flex; align-items:flex-end; justify-content:space-around; padding:30px 20px 100px; box-sizing:border-box; border-radius:34px; background:rgba(10,10,10,.82); z-index:9; }
.ba { position:relative; width:250px; } .ba i { position:absolute; inset:0; transform-origin:50% 100%; border-radius:14px 14px 0 0; }
.ba b { position:absolute; z-index:2; left:0; right:0; bottom:16px; text-align:center; font-family:"Anton", sans-serif; font-weight:400; font-size:66px; color:#0a0a0a; } .ba span { position:absolute; left:-90px; right:-90px; bottom:-62px; text-align:center; font-family:"Anton", sans-serif; font-size:38px; color:#fff; white-space:nowrap; }
`, clave: ["real", "Florida", "alligator", "alligators", "pool", "Betsy", "lobster", "whale", "pythons", "python", "bridge", "sugar", "black", "snow", "mountain", "mountains", "fake"] });
