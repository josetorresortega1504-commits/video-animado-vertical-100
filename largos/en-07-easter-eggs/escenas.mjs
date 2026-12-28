// Largo 07 · 13 easter eggs de GTA 6 (1920×1080, ~6 min) · ESTILO DETALLADO
// Una ilustración detallada por escena (img/), animada con cámara, luces, reflejos, partículas,
// círculos, flechas y etiquetas. Sin marcas ni personajes reales.
// Datos: Dexerto, Beebom, PowerPyx, VGC, Vice, Dread Central, Kotaku, Nintendo Life, BGR (dic. 2026).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
import * as B from "../arte2.mjs";
import * as K from "../arte3.mjs";
import * as P from "../plantillas.mjs";
const { T, add, sfx, r3, icono } = A;

const DIR = path.dirname(fileURLToPath(import.meta.url));
process.env.MASCOTA3D = "1"; process.env.IDIOMA = "en"; process.env.ES_DIR = path.join(DIR, "../07-easter-eggs/");
A.iniciar(DIR, {});
fs.mkdirSync(path.join(DIR, "video/assets/img"), { recursive: true });
for (const f of fs.readdirSync(path.join(process.env.ES_DIR, "img"))) fs.copyFileSync(path.join(process.env.ES_DIR, "img", f), path.join(DIR, "video/assets/img", f));
const IMG = Object.fromEntries(fs.readdirSync(path.join(process.env.ES_DIR, "img")).map((f) => [f.replace(/\.\w+$/, ""), `assets/img/${f}`]));

const S = A.S, Sf = A.Sf;
/** Instante aproximado de una palabra dentro de una frase (proporcional a los caracteres). */
const SEG = JSON.parse(fs.readFileSync(path.join(process.env.ES_DIR, "segmentos.json"), "utf8"));
const SEGEN = JSON.parse(fs.readFileSync(path.join(DIR, "segmentos.json"), "utf8")), PALS = JSON.parse(fs.readFileSync(path.join(DIR, "transcript.json"), "utf8"));
const PAL = {"uno de ellos": "one", "hay un bloque": "floating", "condado": "Kelly", "negocio": "illegal", "deportivo": "green", "cuatro": "four", "una rata": "one rat", "Asesino": "Trinity", "Dexter": "Dexter", "líquido": "glowing", "Huevos": "Easter", "extraterrestres": "aliens", "monstruos": "monsters", "películas": "movie", "un dron": "drone", "la camisa": "blue", "la moto": "motorcycle", "hasta la altura": "level", "te suelta": "clue", "se abre": "opens", "te espera": "clown", "vas a oír": "barking", "tiroteo": "ambush", "te lleva": "takes", "varios pasos": "activate", "un cazador": "hunter", "barco": "boat", "habitación": "tool", "puedes": "drive", "se activa": "triggers", "desbloqueas": "unlock", "la L": "L"};
const lim_ = (x) => x.toLowerCase().replace(/[^a-z0-9 ]/g, "");
const Sw = (frase, palabra) => {
  const i0 = SEG.findIndex((x) => x.texto.includes(frase));
  for (let j = i0; j < Math.min(SEG.length, i0 + 3); j++) if (SEG[j].texto.includes(palabra)) {
    const g = SEGEN[j], en = lim_(PAL[palabra]).split(" "), w = PALS.filter((x) => x.start >= g.ini - 0.02 && x.start < g.fin);
    const k = w.findIndex((_, i) => en.every((e, m) => w[i + m] && lim_(w[i + m].text) === e));
    if (k >= 0) return w[k].start;
    throw new Error(`Sw: «${PAL[palabra]}» no está en «${g.texto}»`);
  }
  throw new Error(`Sw: «${palabra}» / «${frase}»`);
};

const TOTAL = 13;
const NUM = ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece"];
const D = [
  ["An actual Easter egg", "egg", "#fde68a", "En los juegos, a los secretos"],
  ["The jet ski dog", "dog", "#7dd3fc", "Si te quedas flotando"],
  ["The talking parrot", "bird", "#fca5a5", "Detrás de una tienda de licores"],
  ["The Skunk Ape", "footprints", "#bef264", "En Florida existe una leyenda"],
  ["The UFO", "orbit", "#a5b4fc", "De noche, pasadas las dos"],
  ["The turtles in the sewer", "pizza", "#86efac", "En una alcantarilla del norte"],
  ["The clown in the elevator", "drama", "#fca5a5", "En un edificio hay un ascensor"],
  ["The Mario and Luigi caps", "crown", "#fde047", "Cerca de una fábrica de papel"],
  ["The Fast and Furious car", "car", "#bef264", "En un garaje de Vice City"],
  ["Scarface", "clapperboard", "#fdba74", "GTA Vice City siempre ha estado"],
  ["The Dexter references", "tv", "#93c5fd", "En Vice Beach hay un edificio"],
  ["The water cooler", "droplets", "#67e8f9", "Este no es un homenaje"],
  ["The portal to Vice City", "sparkles", "#f0abfc", "Este es el más difícil"],
];
const tTar = (k) => S(`Detalle número ${NUM[k]}:`);
const tIni = (k) => S(D[k][3]);
const tOut = S("Y estos fueron trece");
const tFin = (k) => (k + 1 < D.length ? tTar(k + 1) : tOut);
const tar = (k) => A.tarjeta(k + 1, D[k][0], tTar(k), { color: D[k][2], icono: D[k][1] });

// ------------------------------------------------------------------ piezas del estilo detallado
let SEMILLA = 11;
const rnd = () => (SEMILLA = (SEMILLA * 9301 + 49297) % 233280) / 233280;

/**
 * Escena con ilustración a pantalla completa dentro de una «cámara» (#id-cam).
 * cam: lista de [t, escala, x, y] por la que pasa la cámara (se interpola con suavidad).
 * luces: [x, y, w, h, color, modo] modo = "pulso" | "neon" | "alarma".
 * brillo: [x, y, w, h] zona por la que pasa un reflejo; polvo: color de las partículas.
 * dentro: HTML extra dentro de la cámara (círculos, flechas…); fuera: HTML fijo (etiquetas).
 */
function ilu(id, img, t0, t1, { origen = "50% 50%", cam = null, luces = [], brillo = null, polvo = "rgba(255,230,170,.85)", nPolvo = 26, sube = true, dentro = "", fuera = "", corte = "negro" } = {}) {
  const motas = Array.from({ length: nPolvo }, (_, k) => {
    const x = Math.round(rnd() * 1880), y = Math.round(120 + rnd() * 820), s = Math.round(4 + rnd() * 7), o = (0.35 + rnd() * 0.6).toFixed(2);
    return { k, x, y, s, o, dx: Math.round((rnd() - 0.5) * 160), dy: Math.round((sube ? -1 : 1) * (60 + rnd() * 160)) };
  });
  T.escena(id, `<div class="cam" id="${id}-cam" style="transform-origin:${origen}">
      <img class="ilu" src="${IMG[img]}" alt="">
      ${luces.map(([x, y, w, h, c], k) => `<i class="luz" id="${id}-l${k}" style="left:${x - w / 2}px; top:${y - h / 2}px; width:${w}px; height:${h}px; background:radial-gradient(ellipse, ${c}, transparent 70%)"></i>`).join("")}
      ${brillo ? `<div class="brillo" style="left:${brillo[0]}px; top:${brillo[1]}px; width:${brillo[2]}px; height:${brillo[3]}px"><i id="${id}-sh"></i></div>` : ""}
      ${motas.map((m) => `<i class="mota" id="${id}-m${m.k}" style="left:${m.x}px; top:${m.y}px; width:${m.s}px; height:${m.s}px; background:${polvo}; opacity:${m.o}"></i>`).join("")}
      ${dentro}
    </div>
    <div class="vig"></div>
    ${fuera}`, { fondo: "#000" });
  T.cortar(id, t0, { tipo: corte });
  const dur = t1 - t0;
  // cámara
  const [ox, oy] = origen.split(" ").map((v, i) => (parseFloat(v) / 100) * (i ? 1080 : 1920));
  const lim = (v, a, b) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
  const C = (cam || [[t0, 1.16, 0, 0], [t0 + 1.6, 1.04, 0, 0], [t1, 1.12, -30, -10]]).map(([t, sc, x, y]) => {
    sc = Math.max(1, sc);
    return [t, sc, Math.round(lim(x, 1920 - ox - (1920 - ox) * sc, ox * (sc - 1))), Math.round(lim(y, 1080 - oy - (1080 - oy) * sc, oy * (sc - 1)))];
  });
  add(`tl.set("#${id}-cam", {scale:${C[0][1]}, x:${C[0][2]}, y:${C[0][3]}}, ${r3(t0)});`);
  for (let i = 1; i < C.length; i++) {
    const [ta, , ,] = C[i - 1], [tb, s, x, y] = C[i];
    const ease = i === 1 ? "power3.out" : tb - ta < 1.2 ? "power3.inOut" : "sine.inOut";
    add(`tl.to("#${id}-cam", {scale:${s}, x:${x}, y:${y}, duration:${r3(Math.max(0.1, tb - ta))}, ease:"${ease}"}, ${r3(ta)});`);
  }
  // luces
  luces.forEach(([, , , , , modo = "pulso"], k) => {
    const sel = `#${id}-l${k}`;
    if (modo === "pulso") {
      const p = 1.6 + (k % 3) * 0.4;
      add(`tl.fromTo("${sel}", {opacity:0.45, scale:0.9}, {opacity:1, scale:1.12, duration:${p}, yoyo:true, repeat:${Math.max(1, Math.floor(dur / p))}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
    } else if (modo === "alarma") {
      add(`tl.fromTo("${sel}", {opacity:0.1}, {opacity:1, duration:0.35, yoyo:true, repeat:${Math.max(1, Math.floor(dur / 0.35))}, ease:"steps(1)", immediateRender:false}, ${r3(t0 + (k % 2) * 0.35)});`);
    } else {
      for (let t = 0; t < dur; t += 0.3) {
        const v = (Math.sin(t * 7 + k * 3) + 1) / 2 > 0.15 ? (0.55 + 0.4 * (Math.cos(t * 5 + k) + 1) / 2).toFixed(2) : 0.08;
        add(`tl.set("${sel}", {opacity:${v}}, ${r3(t0 + t)});`);
      }
    }
  });
  // reflejo que barre
  if (brillo) for (let t = t0 + 0.8; t < t1 - 1; t += 6) add(`tl.fromTo("#${id}-sh", {x:-300}, {x:${brillo[2] + 300}, duration:1.1, ease:"power2.inOut", immediateRender:false}, ${r3(t)});`);
  // partículas
  motas.forEach((m) => add(`tl.fromTo("#${id}-m${m.k}", {x:0, y:0}, {x:${m.dx}, y:${m.dy}, duration:${r3(dur)}, ease:"none", immediateRender:false}, ${r3(t0)});`));
}

/** Círculo (o elipse) que se dibuja alrededor de algo, con etiqueta opcional y flecha. */
function circulo(id, x, y, rx, { ry = rx, color = "#facc15", texto = "", lado = "arriba", flecha = true } = {}) {
  const per = Math.round(Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)))) + 10;
  const ex = { arriba: [x - 20, y - ry - 150], abajo: [x - 20, y + ry + 30], izq: [x - rx - 420, y - 60], der: [x + rx + 40, y - 60] }[lado];
  const fl = { arriba: "arrow-down", abajo: "arrow-up", izq: "arrow-right", der: "arrow-left" }[lado];
  return `<svg class="circ" id="${id}" style="left:${x - rx - 12}px; top:${y - ry - 12}px; width:${2 * rx + 24}px; height:${2 * ry + 24}px" viewBox="0 0 ${2 * rx + 24} ${2 * ry + 24}">
      <ellipse cx="${rx + 12}" cy="${ry + 12}" rx="${rx}" ry="${ry}" fill="none" stroke="#0a0a0a" stroke-width="18" stroke-dasharray="${per}" stroke-dashoffset="${per}" id="${id}-a"/>
      <ellipse cx="${rx + 12}" cy="${ry + 12}" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${per}" stroke-dashoffset="${per}" id="${id}-b"/></svg>
    ${texto ? `<div class="flecha ${lado}" id="${id}-t" style="left:${ex[0]}px; top:${ex[1]}px; color:${color}">${lado === "izq" || lado === "abajo" ? "" : ""}${lado === "abajo" && flecha ? icono(fl, { size: 70, color, stroke: 3.2 }) : ""}${lado === "der" && flecha ? icono(fl, { size: 70, color, stroke: 3.2 }) : ""}<b>${texto}</b>${(lado === "arriba" || lado === "izq") && flecha ? icono(fl, { size: 70, color, stroke: 3.2 }) : ""}</div>` : ""}`;
}
function dibujar(id, t, { fuera = null, sonido = "whoosh" } = {}) {
  add(`tl.set("#${id}", {opacity:1}, ${r3(t)});`);
  add(`tl.to(["#${id}-a", "#${id}-b"], {attr:{"stroke-dashoffset":0}, duration:0.5, ease:"power2.out"}, ${r3(t)});`);
  add(`tl.fromTo("#${id}-t", {opacity:0, scale:0.5}, {opacity:1, scale:1, duration:0.35, ease:"back.out(2.2)", immediateRender:false}, ${r3(t + 0.25)});`);
  add(`tl.fromTo("#${id}", {scale:1}, {scale:1.06, duration:0.5, yoyo:true, repeat:3, ease:"sine.inOut", immediateRender:false}, ${r3(t + 0.55)});`);
  if (sonido) sfx(sonido, t);
  if (fuera) add(`tl.to(["#${id}", "#${id}-t"], {opacity:0, duration:0.3}, ${r3(fuera)});`);
}
/** Etiqueta (pastilla oscura con icono) fija en pantalla. */
const eti = (id, ic, txt, x, y, { color = "#facc15", size = 46 } = {}) =>
  `<div class="eti" id="${id}" style="left:${x}px; top:${y}px; font-size:${size}px">${icono(ic, { size: size + 8, color, stroke: 2.6 })}<span>${txt}</span></div>`;
function ver(sel, t, { fuera = null, sonido = "pop", desde = "opacity:0, y:-40, scale:0.6" } = {}) {
  A.mostrar(sel, t, 0.35, desde);
  if (sonido) sfx(sonido, t);
  if (fuera) A.ocultar(sel, fuera);
}
/** Bocadillo de diálogo dentro de la escena. */
const globo = (id, txt, x, y, { size = 54 } = {}) => `<div class="bocad" id="${id}" style="left:${x}px; top:${y}px; font-size:${size}px">${txt}</div>`;
const flash = (id, t, color = "#fff") => add(`tl.fromTo("#${id}-fl", {opacity:0.85}, {opacity:0, duration:0.45, ease:"power2.out", immediateRender:false}, ${r3(t)});`);
const capaFlash = (id, color = "#fff") => `<i class="fl" id="${id}-fl" style="background:${color}"></i>`;
const temblar = (id, t, amp = 18, veces = 6) => add(`tl.fromTo("#${id}-c", {x:0}, {x:${amp}, duration:0.04, yoyo:true, repeat:${veces * 2 - 1}, ease:"none", immediateRender:false}, ${r3(t)}); tl.set("#${id}-c", {x:0}, ${r3(t + veces * 0.08 + 0.01)});`);

T.CAPAS.push(A.PROG);

// ================================================================== intro (ilustración)
{
  const t1 = tTar(0);
  ilu("intro", "intro", 0, t1, {
    origen: "30% 60%", corte: "seco",
    cam: [[0, 1.25, 60, 0], [2.2, 1.04, 0, 0], [S("Hoy te traigo"), 1.08, -20, 0], [S("Y quédate"), 1.2, 120, 30], [t1, 1.26, 150, 40]],
    luces: [[480, 640, 420, 480, "rgba(255,210,120,.75)"], [1440, 300, 700, 420, "rgba(190,120,255,.45)", "neon"], [1250, 420, 400, 260, "rgba(60,230,255,.4)", "neon"]],
    brillo: [320, 400, 340, 480], dentro: capaFlash("intro"),
    fuera: `<div class="intro-tit" id="i-tit">13 EASTER EGGS<br><em>IN GTA 6</em></div>
      ${eti("i-e1", "egg", "EASTER EGGS", 1060, 560, { size: 44 })}
      ${eti("i-e2", "footprints", "MONSTERS", 1060, 650, { size: 44 })}
      ${eti("i-e3", "orbit", "ALIENS", 1060, 740, { size: 44 })}
      ${eti("i-e4", "clapperboard", "MOVIES", 1500, 560, { size: 44 })}
      ${eti("i-e5", "rewind", "THE LAST ONE: BACK IN TIME", 1000, 200, { size: 50, color: "#f0abfc" })}`,
  });
  add(`tl.fromTo("#intro-fl", {opacity:1}, {opacity:0, duration:0.6}, 0);`);
  const th = S("Huevos de Pascua, monstruos");
  ver("#i-e1", Sw("Huevos de Pascua, monstruos", "Huevos"));
  ver("#i-e2", Sw("Huevos de Pascua, monstruos", "monstruos"));
  ver("#i-e3", Sw("Huevos de Pascua, monstruos", "extraterrestres"));
  ver("#i-e4", Sw("Huevos de Pascua, monstruos", "películas"));
  A.ocultar("#i-e1,#i-e2,#i-e3,#i-e4", S("Hoy te traigo") - 0.1);
  A.mostrar("#i-tit", S("Hoy te traigo") + 0.4, 0.45, "opacity:0, scale:1.6"); sfx("golpe", S("Hoy te traigo") + 0.4);
  A.ocultar("#i-tit", S("Y quédate") - 0.1);
  ver("#i-e5", S("Y quédate") + 1.0, { sonido: "whoosh" });
  A.ocultar("#i-e5", t1 - 0.2);
  void th;
}
D.forEach(([tit], k) => A.marcador(k + 1, TOTAL, tit, tIni(k), tFin(k)));
A.presentador(0.4, tOut);

// ================================================================== 1 · huevo de pascua
{
  tar(0);
  const t0 = tIni(0), t1 = tFin(0), id = "e1";
  const tNido = S("En lo alto de una"), tSub = S("Subir hasta arriba"), tLanza = S("Y si coges un huevo"), tVC = S("Es un guiño al famoso");
  ilu(id, "torre", t0, t1, {
    origen: "26% 64%",
    cam: [[t0, 1.0, 0, 0], [tNido, 1.06, 0, 0], [tNido + 1.2, 1.22, 40, -40], [tSub, 1.22, 40, -40], [tSub + 1.0, 1.05, -40, 0], [tLanza, 1.08, -40, 0], [tLanza + 0.8, 1.3, 60, -60], [tVC, 1.3, 60, -60], [tVC + 1.0, 1.08, 0, 0], [t1, 1.12, 0, 0]],
    luces: [[420, 120, 240, 240, "rgba(255,60,40,.9)", "alarma"], [1780, 90, 420, 420, "rgba(255,230,170,.9)"], [500, 700, 380, 300, "rgba(255,240,200,.45)"]],
    brillo: [960, 300, 520, 560],
    dentro: circulo("e1-o", 500, 690, 190, { ry: 140, texto: "NEST FULL OF EGGS", lado: "der" }) + capaFlash(id),
    fuera: `${A.rotulo("e1-r", "A LITERAL EASTER EGG", { y: 170, size: 90, color: "#fde68a" })}
      ${eti("e1-t", "timer", "A VERY LONG CLIMB", 1180, 240)}
      ${A.rotulo("e1-r2", "SECRET CUTSCENE!", { y: 180, size: 120, color: "#facc15" })}
      ${eti("e1-vc", "rewind", "LIKE IN GTA VICE CITY", 1080, 640, { color: "#f0abfc" })}`,
  });
  ver("#e1-r", t0 + 0.4, { fuera: tNido - 0.1, desde: "opacity:0, scale:1.4" });
  dibujar("e1-o", tNido + 1.2, { fuera: tLanza - 0.1 });
  ver("#e1-t", tSub + 0.2, { fuera: tLanza - 0.1 });
  add(`tl.fromTo("#e1-t svg", {rotation:0}, {rotation:360, duration:2, ease:"none", immediateRender:false}, ${r3(tSub + 0.5)});`);
  flash(id, Sw("Y si coges un huevo", "se activa")); sfx("impacto", Sw("Y si coges un huevo", "se activa"));
  ver("#e1-r2", Sw("Y si coges un huevo", "se activa") + 0.1, { fuera: tVC - 0.1, desde: "opacity:0, scale:1.8", sonido: null });
  ver("#e1-vc", tVC + 0.5, { fuera: t1 - 0.2, sonido: "whoosh" });
}

// ================================================================== 2 · perro de la moto acuática
{
  tar(1);
  const t0 = tIni(1), tR = S("Te rescata"), t1 = tFin(1);
  const tLad = Sw("Si te quedas flotando", "vas a oír"), tPerro = S("Es un perro montado");
  ilu("e2a", "perro-mar", t0, tR, {
    origen: "64% 30%", sube: true, polvo: "rgba(255,255,255,.9)", nPolvo: 34,
    cam: [[t0, 1.2, -200, 40], [t0 + 2, 1.15, -220, 40], [tLad - 0.6, 1.15, -220, 40], [tLad + 0.6, 1.0, 0, 0], [tPerro, 1.02, 0, 0], [tPerro + 0.8, 1.2, -40, 50], [tR, 1.24, -40, 50]],
    luces: [[1500, 380, 500, 500, "rgba(255,255,255,.5)"], [1300, 720, 260, 120, "rgba(255,255,255,.55)", "neon"], [400, 930, 300, 100, "rgba(255,255,255,.5)", "neon"]],
    brillo: [940, 540, 640, 300],
    dentro: circulo("e2-o", 1240, 340, 170, { ry: 180, texto: "A DOG!", lado: "izq" })
      + globo("e2-g1", "WOOF!", 1500, 110) + globo("e2-g2", "WOOF!", 1030, 170, { size: 44 }),
    fuera: eti("e2-t", "waves", "OPEN OCEAN · WAIT A FEW MINUTES", 90, 190),
  });
  ver("#e2-t", t0 + 0.5, { fuera: tLad + 0.6 });
  ver("#e2-g1", tLad + 0.5, { fuera: tPerro + 0.6 }); ver("#e2-g2", tLad + 0.9, { fuera: tPerro + 0.6 });
  add(`tl.fromTo(["#e2-g1","#e2-g2"], {rotation:-6}, {rotation:6, duration:0.18, yoyo:true, repeat:9, ease:"sine.inOut", immediateRender:false}, ${r3(tLad + 0.6)});`);
  dibujar("e2-o", tPerro + 0.8, { fuera: tR - 0.1 });

  const tIsla = Sw("Te rescata", "te lleva"), tCart = Sw("Allí puedes jugar", "uno de ellos"), tSitio = S("Y lo más curioso es que esa isla");
  ilu("e2b", "perro-isla", tR, t1, {
    origen: "46% 78%", polvo: "rgba(255,240,200,.8)", corte: "seco",
    cam: [[tR, 1.18, 0, 0], [tR + 1.8, 1.02, 0, 0], [tCart - 0.4, 1.04, 0, -20], [tCart + 0.6, 1.24, 60, -200], [tSitio, 1.24, 60, -200], [tSitio + 1, 1.0, 0, 0], [t1, 1.05, 0, 0]],
    luces: [[1500, 120, 600, 300, "rgba(255,255,230,.55)"], [1300, 1000, 500, 140, "rgba(255,255,255,.5)", "neon"]],
    brillo: [80, 220, 500, 200],
    dentro: circulo("e2-o2", 880, 830, 130, { ry: 80, texto: "$1,200+", lado: "der", color: "#4ade80" }),
    fuera: `${A.rotulo("e2-r", "SECRET DOG ISLAND", { y: 170, size: 104, color: "#7dd3fc" })}
      ${eti("e2-t2", "map-pin", "IT APPEARS NEAR YOU", 560, 300, { color: "#f87171" })}`,
  });
  ver("#e2-r", tIsla, { fuera: tCart - 0.1, desde: "opacity:0, scale:1.4" });
  dibujar("e2-o2", tCart + 0.7, { fuera: tSitio - 0.1, sonido: "monedas" });
  ver("#e2-t2", tSitio + 1.2, { fuera: t1 - 0.2 });
  add(`tl.fromTo("#e2-t2 svg", {y:0}, {y:-14, duration:0.3, yoyo:true, repeat:7, ease:"sine.inOut", immediateRender:false}, ${r3(tSitio + 1.6)});`);
}

// ================================================================== 3 · el loro que habla
{
  tar(2);
  const t0 = tIni(2), t1 = tFin(2), id = "e3";
  const tLoro = S("Ahí dentro, en una jaula"), tPista = S("Si hablas con él"), tVent = S("Y esa pista te lleva");
  ilu(id, "loro", t0, t1, {
    origen: "45% 48%",
    cam: [[t0, 1.15, 0, 0], [t0 + 1.6, 1.02, 0, 0], [tLoro, 1.04, 0, 0], [tLoro + 0.8, 1.2, 0, 0], [tVent, 1.2, 0, 0], [tVent + 1.0, 1.25, -260, 120], [t1, 1.28, -270, 125]],
    luces: [[1070, 60, 380, 380, "rgba(255,210,120,.9)", "neon"], [860, 520, 500, 520, "rgba(255,170,90,.35)"]],
    brillo: [580, 200, 620, 760],
    dentro: circulo("e3-o", 860, 560, 200, { ry: 230, texto: "RED PARROT", lado: "der", color: "#f87171" })
      + globo("e3-g", "I'VE GOT A CLUE!", 640, 210, { size: 50 })
      + circulo("e3-o2", 1390, 200, 150, { ry: 110, texto: "MONEY!", lado: "abajo", color: "#4ade80" }),
    fuera: eti("e3-t", "store", "KEY LENTO · LIQUOR STORE", 80, 190) + eti("e3-t2", "triangle-alert", "ILLEGAL EXOTIC ANIMALS", 80, 290, { color: "#f87171" }),
  });
  ver("#e3-t", t0 + 0.6, { fuera: tLoro - 0.1 });
  ver("#e3-t2", Sw("Detrás de una tienda de licores", "negocio"), { fuera: tLoro - 0.1 });
  dibujar("e3-o", tLoro + 0.8, { fuera: tPista + 0.2 });
  ver("#e3-g", Sw("Si hablas con él", "te suelta"), { fuera: tVent + 0.6, desde: "opacity:0, scale:0.3" });
  dibujar("e3-o2", tVent + 1.2, { fuera: t1 - 0.2, sonido: "monedas" });
}

// ================================================================== 4 · Skunk Ape
{
  tar(3);
  const t0 = tIni(3), t1 = tFin(3), id = "e4";
  const tNom = S("Se llama Skunk Ape"), tKirk = S("Vive en los pantanos al sur"), tDron = Sw("Kirk te pide ayuda", "un dron");
  ilu(id, "skunk", t0, t1, {
    origen: "77% 30%", polvo: "rgba(220,255,120,.95)", nPolvo: 30,
    cam: [[t0, 1.0, 0, 0], [tNom - 0.4, 1.06, 0, 0], [tNom + 0.6, 1.3, 0, 30], [tKirk, 1.3, 0, 30], [tKirk + 1, 1.04, 0, 0], [t1, 1.1, 20, 0]],
    luces: [[1440, 178, 60, 50, "rgba(255,200,40,1)", "neon"], [1508, 178, 60, 50, "rgba(255,200,40,1)", "neon"], [1520, 590, 520, 380, "rgba(255,150,60,.55)"], [740, 600, 200, 140, "rgba(120,220,255,.6)"]],
    dentro: circulo("e4-o", 1480, 330, 220, { ry: 250, texto: "SKUNK APE", lado: "izq", color: "#bef264" })
      + circulo("e4-o2", 940, 280, 110, { ry: 70, texto: "DRONE", lado: "arriba" }),
    fuera: `${A.rotulo("e4-r", "FLORIDA LEGEND", { x: 0, y: 170, w: 1100, size: 100, color: "#bef264" })}
      ${eti("e4-t", "crosshair", "HUNTER: KIRK", 80, 680)}${eti("e4-t2", "map-pin", "SWAMPS SOUTH OF HAMLET", 80, 190)}`,
  });
  ver("#e4-r", t0 + 0.5, { fuera: tNom - 0.1, desde: "opacity:0, scale:1.4" });
  dibujar("e4-o", tNom + 0.6, { fuera: tKirk + 0.6, sonido: "t-golpe" });
  ver("#e4-t2", tKirk + 0.4, { fuera: t1 - 0.2 });
  ver("#e4-t", Sw("Vive en los pantanos al sur", "un cazador"), { fuera: t1 - 0.2 });
  dibujar("e4-o2", tDron, { fuera: t1 - 0.2 });
}

// ================================================================== 5 · el ovni
{
  tar(4);
  const t0 = tIni(4), t1 = tFin(4), id = "e5";
  const tAbd = S("Si vas a investigar"), tTro = S("Y si completas el encuentro"), tX = S("Es un homenaje a la frase");
  ilu(id, "ovni", t0, t1, {
    origen: "46% 40%", polvo: "rgba(160,220,255,.95)", nPolvo: 36,
    cam: [[t0, 1.2, 0, 60], [t0 + 2, 1.04, 0, 0], [tAbd, 1.05, 0, 0], [tAbd + 1, 1.22, 0, 20], [tTro, 1.22, 0, 20], [tTro + 0.8, 1.04, 0, 0], [t1, 1.08, 0, 0]],
    luces: [[880, 380, 520, 760, "rgba(90,190,255,.55)"], [900, 180, 420, 180, "rgba(140,220,255,.8)", "neon"], [1555, 625, 70, 70, "rgba(255,160,40,1)", "alarma"], [1690, 640, 70, 70, "rgba(255,160,40,1)", "alarma"], [1480, 120, 220, 220, "rgba(230,240,255,.6)"]],
    dentro: circulo("e5-o", 880, 500, 150, { ry: 190, texto: "ABDUCTION!", lado: "der", color: "#7dd3fc" }),
    fuera: `${eti("e5-t", "clock-2", "AFTER 2:00 AM", 80, 190)}${eti("e5-t2", "map-pin", "KELLY COUNTY", 80, 290)}
      <div class="trofeo" id="e5-tr">${icono("trophy", { size: 120, color: "#facc15", stroke: 2.2 })}<div><small>TROPHY UNLOCKED</small><b>THE TRUTH IS OUT THERE</b></div></div>
      ${eti("e5-x", "tv", "A NOD TO THE X-FILES", 560, 640, { color: "#7dd3fc" })}`,
  });
  ver("#e5-t", t0 + 0.5, { fuera: tAbd - 0.1 }); ver("#e5-t2", Sw("De noche, pasadas las dos", "condado"), { fuera: tAbd - 0.1 });
  dibujar("e5-o", tAbd + 1, { fuera: tTro - 0.1, sonido: "t-estatica" });
  ver("#e5-tr", Sw("Y si completas el encuentro", "desbloqueas"), { fuera: tX + 0.4, desde: "opacity:0, y:80, scale:0.5", sonido: "notificacion" });
  ver("#e5-x", tX + 0.6, { fuera: t1 - 0.2, sonido: "whoosh" });
}

// ================================================================== 6 · tortugas de la alcantarilla
{
  tar(5);
  const t0 = tIni(5), t1 = tFin(5), id = "e6";
  const tCuatro = Sw("En una alcantarilla del norte", "cuatro"), tPizza = S("Están sentadas junto"), tNinja = S("Sí, es un homenaje"), tHora = S("Los jugadores recomiendan");
  const marcas = [[320, 330, "1"], [540, 210, "2"], [1140, 440, "3"], [1560, 420, "4"]];
  ilu(id, "tortugas", t0, t1, {
    origen: "50% 50%", polvo: "rgba(150,255,90,.9)", nPolvo: 30,
    cam: [[t0, 1.18, 0, -40], [t0 + 2, 1.02, 0, 0], [tPizza, 1.03, 0, 0], [tPizza + 1, 1.22, -320, -40], [tNinja, 1.22, -320, -40], [tNinja + 0.8, 1.04, 0, 0], [t1, 1.08, 0, 0]],
    luces: [[1620, 300, 420, 520, "rgba(120,255,60,.65)"], [1300, 470, 700, 260, "rgba(120,255,60,.4)"], [1220, 120, 260, 200, "rgba(255,220,150,.6)", "neon"]],
    dentro: marcas.map(([x, y, n], k) => `<div class="num-m" id="e6-n${k}" style="left:${x}px; top:${y}px">${n}</div>`).join("")
      + `<div class="num-m rata" id="e6-n4" style="left:760px; top:330px">RAT</div>`
      + circulo("e6-o", 1640, 300, 150, { ry: 190, texto: "GREEN SLIME", lado: "izq", color: "#86efac" }),
    fuera: `${eti("e6-t", "map-pin", "STORM DRAIN · UP NORTH", 80, 190)}
      ${A.rotulo("e6-r", "NINJA TURTLES TRIBUTE", { y: 170, size: 92, color: "#86efac" })}
      ${eti("e6-t2", "moon", "GO AFTER 10:00 PM", 80, 190, { color: "#a5b4fc" })}`,
  });
  ver("#e6-t", t0 + 0.4, { fuera: tPizza - 0.1 });
  marcas.forEach((_, k) => ver(`#e6-n${k}`, tCuatro + k * 0.25, { fuera: tPizza - 0.1, desde: "opacity:0, scale:0.2" }));
  ver("#e6-n4", Sw("En una alcantarilla del norte", "una rata"), { fuera: tPizza - 0.1, desde: "opacity:0, scale:0.2" });
  dibujar("e6-o", Sw("Están sentadas junto", "líquido"), { fuera: tNinja - 0.1 });
  ver("#e6-r", tNinja + 0.3, { fuera: tHora - 0.1, desde: "opacity:0, scale:1.5", sonido: "golpe" });
  ver("#e6-t2", tHora + 0.3, { fuera: t1 - 0.2 });
}

// ================================================================== 7 · payaso del ascensor
{
  tar(6);
  const t0 = tIni(6), t1 = tFin(6), id = "e7";
  const tBoton = S("Si pulsas el botón"), tPay = Sw("Si pulsas el botón", "te espera"), tIt = S("Es un homenaje a la película It");
  ilu(id, "payaso", t0, t1, {
    origen: "60% 42%", polvo: "rgba(255,220,180,.7)", nPolvo: 18,
    cam: [[t0, 1.15, 0, 120], [t0 + 2.4, 1.02, 0, 60], [tPay - 0.1, 1.04, 0, 50], [tPay + 0.25, 1.5, -40, 10], [tIt, 1.5, -40, 10], [tIt + 0.8, 1.08, 0, 0], [t1, 1.12, 0, 0]],
    luces: [[950, 80, 420, 300, "rgba(255,210,130,.95)", "neon"], [880, 420, 260, 320, "rgba(255,80,80,.35)"]],
    dentro: circulo("e7-o", 1150, 470, 120, { ry: 150, texto: "", color: "#ef4444" }) + capaFlash(id, "#7f1d1d"),
    fuera: `${eti("e7-t", "arrow-up-from-line", "BUTTON: ROOF", 80, 190)}
      ${A.rotulo("e7-r", "A CLOWN!", { x: 0, y: 170, w: 1000, size: 130, color: "#ef4444" })}
      ${eti("e7-t2", "clapperboard", "TRIBUTE TO THE MOVIE “IT”", 80, 640, { color: "#f87171" })}`,
  });
  ver("#e7-t", tBoton + 0.2, { fuera: tPay - 0.1, sonido: "clic" });
  flash(id, tPay + 0.2); sfx("t-golpe", tPay + 0.2); temblar(id, tPay + 0.25);
  dibujar("e7-o", tPay + 0.4, { fuera: tIt + 0.2, sonido: null });
  ver("#e7-r", tPay + 0.35, { fuera: tIt - 0.1, desde: "opacity:0, scale:1.8", sonido: null });
  ver("#e7-t2", tIt + 0.6, { fuera: t1 - 0.2 });
}

// ================================================================== 8 · gorras de Mario y Luigi
{
  tar(7);
  const t0 = tIni(7), t1 = tFin(7), id = "e8";
  const tBloque = Sw("Cerca de una fábrica de papel", "hay un bloque"), tGorras = S("Si lo rompes"), tIni8 = S("Cada una lleva la inicial"), tML = S("Un homenaje directo");
  ilu(id, "gorras", t0, t1, {
    origen: "50% 35%", polvo: "rgba(255,225,90,.95)", nPolvo: 34,
    cam: [[t0, 1.0, 0, 0], [tBloque - 0.3, 1.04, 0, 0], [tBloque + 0.6, 1.22, 0, 60], [tGorras, 1.22, 0, 60], [tGorras + 0.9, 1.15, 0, -170], [tML, 1.15, 0, -170], [tML + 0.8, 1.04, 0, 0], [t1, 1.08, 0, 0]],
    luces: [[950, 320, 560, 560, "rgba(255,210,60,.85)"], [1700, 120, 500, 300, "rgba(255,255,200,.5)"]],
    brillo: [810, 180, 290, 300],
    dentro: circulo("e8-o", 950, 320, 180, { texto: "FLOATING BLOCK", lado: "der" }) + capaFlash(id, "#fde047")
      + `<div class="num-m" id="e8-j" style="left:690px; top:560px; background:#ef4444; color:#fff">JASON</div><div class="num-m" id="e8-l" style="left:1110px; top:560px; background:#22c55e; color:#fff">LUCIA</div>`,
    fuera: `${eti("e8-t", "factory", "OLD PAPER MILL · MOUNT KALAGA", 80, 190)}
      ${A.rotulo("e8-r", "MARIO & LUIGI TRIBUTE", { y: 170, size: 100, color: "#fde047" })}`,
  });
  ver("#e8-t", t0 + 0.4, { fuera: tGorras - 0.1 });
  dibujar("e8-o", tBloque + 0.6, { fuera: tGorras + 0.1 });
  flash(id, tGorras + 0.3); sfx("monedas", tGorras + 0.3);
  ver("#e8-j", S("la J de Jason"), { fuera: t1 - 0.2 });
  ver("#e8-l", Sw("la J de Jason", "la L"), { fuera: t1 - 0.2 });
  ver("#e8-r", tML + 0.2, { fuera: t1 - 0.2, desde: "opacity:0, scale:1.5", sonido: "golpe" });
}

// ================================================================== 9 · el coche verde
{
  tar(8);
  const t0 = tIni(8), t1 = tFin(8), id = "e9";
  const tFF = S("Es un homenaje al coche"), tTuyo = S("Y no es solo decoración"), tToy = S("Y si abres el maletero");
  ilu(id, "coche", t0, t1, {
    origen: "40% 50%", polvo: "rgba(200,255,240,.6)", nPolvo: 20,
    cam: [[t0, 1.2, 160, 0], [t0 + 2.2, 1.03, 0, 0], [tToy, 1.05, 0, 0], [tToy + 0.8, 1.35, 120, 40], [t1, 1.38, 130, 40]],
    luces: [[1500, 420, 200, 220, "rgba(255,80,170,.75)", "neon"], [1700, 440, 220, 220, "rgba(60,230,255,.75)", "neon"], [1300, 860, 600, 160, "rgba(60,230,255,.35)", "neon"]],
    brillo: [640, 540, 1300, 520],
    dentro: circulo("e9-o", 1000, 640, 400, { ry: 220, texto: "GREEN SPORTS CAR", lado: "arriba", color: "#bef264" })
      + circulo("e9-o2", 690, 545, 110, { ry: 90, texto: "TOY STORY", lado: "arriba", color: "#fde047" }),
    fuera: `${eti("e9-t", "warehouse", "GARAGE · VESPUCCI ISLAND", 80, 190)}
      ${eti("e9-t2", "clapperboard", "FAST & FURIOUS TRIBUTE", 80, 190, { color: "#bef264" })}
      ${eti("e9-t3", "key-round", "YOU CAN KEEP IT!", 80, 290, { color: "#4ade80" })}`,
  });
  ver("#e9-t", t0 + 0.4, { fuera: tFF - 0.1 });
  dibujar("e9-o", Sw("En un garaje de Vice City", "deportivo"), { fuera: tTuyo + 0.2 });
  ver("#e9-t2", tFF + 0.3, { fuera: tToy - 0.1 });
  ver("#e9-t3", Sw("Y no es solo decoración", "puedes"), { fuera: tToy - 0.1, sonido: "monedas" });
  dibujar("e9-o2", tToy + 1.0, { fuera: t1 - 0.2 });
}

// ================================================================== 10 · Scarface
{
  tar(9);
  const t0 = tIni(9), t1 = tFin(9), id = "e10";
  const tMotel = S("Y GTA 6 le hace un homenaje"), tSolo = S("Si vas solo, a mediodía"), tTiro = Sw("Si vas solo, a mediodía", "tiroteo"), tHab = S("Y una habitación");
  ilu(id, "motel", t0, t1, {
    origen: "70% 30%", polvo: "rgba(255,255,230,.7)", nPolvo: 18,
    cam: [[t0, 1.15, -100, 0], [t0 + 2.2, 1.03, 0, 0], [tHab, 1.05, 0, 0], [tHab + 0.9, 1.3, -20, 40], [t1, 1.32, -20, 40]],
    luces: [[545, 688, 90, 70, "rgba(255,40,40,1)", "alarma"], [600, 688, 90, 70, "rgba(60,120,255,1)", "alarma"], [1400, 270, 260, 300, "rgba(255,210,120,.7)"], [1600, 120, 500, 300, "rgba(255,250,220,.5)"]],
    brillo: [0, 640, 560, 420],
    dentro: [[1180, 420], [880, 560], [1520, 470]].map(([x, y], k) => `<i class="disparo" id="e10-d${k}" style="left:${x}px; top:${y}px"></i>`).join("")
      + circulo("e10-o", 1400, 280, 130, { ry: 150, texto: "REWARD: SMALL SMG", lado: "izq" }) + capaFlash(id, "#fff7ed"),
    fuera: `${A.rotulo("e10-r", "SCARFACE", { x: 0, y: 170, w: 1000, size: 150, color: "#fdba74" })}
      ${eti("e10-t", "map-pin", "MOTEL · OCEAN BEACH", 80, 190)}
      ${eti("e10-t2", "sun", "GO ALONE · AROUND NOON", 80, 290, { color: "#fde047" })}`,
  });
  ver("#e10-r", t0 + 0.4, { fuera: tMotel - 0.1, desde: "opacity:0, scale:1.6", sonido: "golpe" });
  ver("#e10-t", tMotel + 0.4, { fuera: tHab - 0.1 });
  ver("#e10-t2", tSolo + 0.2, { fuera: tHab - 0.1 });
  [0, 1, 2, 0, 2, 1].forEach((d, k) => {
    const t = tTiro + k * 0.22;
    add(`tl.fromTo("#e10-d${d}", {opacity:1, scale:0.4}, {opacity:0, scale:1.6, duration:0.18, ease:"power2.out", immediateRender:false}, ${r3(t)});`);
  });
  sfx("impacto", tTiro); sfx("golpe", tTiro + 0.44); temblar(id, tTiro, 14, 8); flash(id, tTiro);
  dibujar("e10-o", tHab + 0.9, { fuera: t1 - 0.2, sonido: "t-puerta" });
}

// ================================================================== 11 · Dexter
{
  tar(10);
  const t0 = tIni(10), t1 = tFin(10), id = "e11";
  const tTri = S("Ese nombre es un guiño"), tKey = S("Y en Key Lento los jugadores");
  ilu(id, "dexter", t0, t1, {
    origen: "36% 32%", polvo: "rgba(200,220,255,.7)", nPolvo: 24,
    cam: [[t0, 1.0, 0, 0], [t0 + 0.4, 1.02, 0, 0], [t0 + 1.6, 1.2, 0, 40], [tKey, 1.2, 0, 40], [tKey + 1, 1.15, -220, -160], [t1, 1.17, -230, -165]],
    luces: [[700, 100, 380, 200, "rgba(255,90,200,.6)", "neon"], [690, 520, 380, 120, "rgba(255,90,200,.6)", "neon"], [1660, 180, 300, 300, "rgba(230,240,255,.7)"], [1500, 950, 600, 200, "rgba(200,220,255,.4)", "neon"]],
    brillo: [1100, 580, 650, 300],
    dentro: circulo("e11-o", 700, 330, 330, { ry: 270, texto: "TRINITY APARTMENTS", lado: "abajo", color: "#f0abfc", flecha: false })
      + circulo("e11-o2", 1420, 720, 300, { ry: 140, texto: "BOAT", lado: "arriba", color: "#93c5fd" }),
    fuera: `${eti("e11-t", "map-pin", "VICE BEACH", 1150, 190)}
      ${A.rotulo("e11-r", "THE TRINITY KILLER", { y: 170, size: 96, color: "#f87171" })}
      ${eti("e11-t2", "tv", "TRIBUTE TO THE SHOW DEXTER", 1080, 640, { color: "#93c5fd" })}
      ${eti("e11-t3", "wrench", "+ A TOOL KIT ON THE ROOF", 80, 640, { color: "#fde047" })}`,
  });
  ver("#e11-t", t0 + 0.3, { fuera: tTri - 0.1 });
  dibujar("e11-o", t0 + 1.7, { fuera: Sw("Ese nombre es un guiño", "Asesino") - 0.1 });
  ver("#e11-r", Sw("Ese nombre es un guiño", "Asesino"), { fuera: tKey - 0.1, desde: "opacity:0, scale:1.5", sonido: "t-golpe" });
  ver("#e11-t2", Sw("Ese nombre es un guiño", "Dexter"), { fuera: tKey - 0.1 });
  dibujar("e11-o2", Sw("Y en Key Lento los jugadores", "barco"), { fuera: t1 - 0.2 });
  ver("#e11-t3", Sw("Y en Key Lento los jugadores", "habitación"), { fuera: t1 - 0.2 });
}

// ================================================================== 12 · dispensador de agua
{
  tar(11);
  const t0 = tIni(11), t1 = tFin(11), id = "e12";
  const tAltura = S("Si disparas a un dispensador"), tSuelo = S("El suelo de alrededor"), tMas = S("Y si le haces más agujeros");
  ilu(id, "agua", t0, t1, {
    origen: "38% 22%", polvo: "rgba(180,230,255,.95)", nPolvo: 30, sube: false,
    cam: [[t0, 1.15, 0, 0], [t0 + 2, 1.02, 0, 0], [tAltura, 1.04, 0, 0], [tAltura + 0.8, 1.3, 0, 120], [tSuelo, 1.3, 0, 120], [tSuelo + 0.8, 1.12, -200, -200], [tMas, 1.12, -200, -200], [tMas + 0.8, 1.28, 0, 120], [t1, 1.3, 0, 120]],
    luces: [[1700, 300, 600, 600, "rgba(255,250,230,.55)"], [1500, 900, 700, 200, "rgba(200,240,255,.55)", "neon"]],
    brillo: [430, 0, 270, 460],
    dentro: circulo("e12-o", 730, 240, 60, { texto: "BULLET HOLE", lado: "arriba", color: "#67e8f9" })
      + `<div class="nivel" id="e12-nv" style="top:238px"><b>THE WATER STOPS HERE</b></div>`
      + circulo("e12-o2", 1300, 870, 300, { ry: 70, texto: "WET FLOOR", lado: "arriba", color: "#67e8f9" })
      + [[600, 330], [720, 400]].map(([x, y], k) => `<i class="agujero" id="e12-a${k}" style="left:${x}px; top:${y}px"></i>`).join(""),
    fuera: `${A.rotulo("e12-r", "PURE PHYSICS", { y: 170, size: 130, color: "#67e8f9" })}
      ${eti("e12-t", "gauge", "LOWER HOLE = MORE WATER OUT", 80, 640, { color: "#67e8f9" })}`,
  });
  ver("#e12-r", t0 + 0.5, { fuera: tAltura - 0.1, desde: "opacity:0, scale:1.5", sonido: "golpe" });
  dibujar("e12-o", tAltura + 0.8, { fuera: tSuelo - 0.1, sonido: "impacto" });
  add(`tl.fromTo("#e12-nv", {opacity:0, scaleX:0}, {opacity:1, scaleX:1, duration:0.5, ease:"power2.out", immediateRender:false}, ${r3(Sw("Si disparas a un dispensador", "hasta la altura"))});`);
  A.ocultar("#e12-nv", tSuelo - 0.1);
  dibujar("e12-o2", tSuelo + 0.8, { fuera: tMas - 0.1 });
  [0, 1].forEach((k) => { add(`tl.fromTo("#e12-a${k}", {opacity:0, scale:3}, {opacity:1, scale:1, duration:0.2, ease:"power3.out", immediateRender:false}, ${r3(tMas + 0.9 + k * 0.35)});`); sfx("impacto", tMas + 0.9 + k * 0.35); });
  ver("#e12-t", tMas + 1.6, { fuera: t1 - 0.2 });
}

// ================================================================== 13 · portal a Vice City
{
  tar(12);
  const t0 = tIni(12), t1 = tOut, id = "e13";
  const tYt = S("Un youtuber tardó"), tPortal = S("Si lo consigues"), tPasado = S("Y ese portal te lleva"), tGuias = S("Según las guías");
  ilu(id, "portal", t0, t1, {
    origen: "51% 42%", polvo: "rgba(255,140,230,.95)", nPolvo: 40,
    cam: [[t0, 1.1, 0, 0], [tPortal - 0.2, 1.02, 0, 0], [tPortal + 1.2, 1.12, 0, 0], [tPasado, 1.14, 0, 0], [tPasado + 1.4, 1.42, 0, 20], [tGuias, 1.42, 0, 20], [tGuias + 0.8, 1.16, -40, -60], [t1, 1.2, -40, -60]],
    luces: [[980, 440, 900, 820, "rgba(255,80,220,.5)"], [980, 440, 620, 560, "rgba(60,220,255,.45)", "neon"], [810, 440, 260, 260, "rgba(255,200,100,.8)"]],
    dentro: `<div class="anillo" id="e13-an"></div>` + capaFlash(id, "#f0abfc")
      + circulo("e13-o", 1220, 580, 110, { ry: 140, texto: "BLUE HAWAIIAN SHIRT", lado: "arriba", color: "#7dd3fc" })
      + circulo("e13-o2", 930, 660, 160, { ry: 120, texto: "MOTORCYCLE", lado: "izq", color: "#f0abfc" }),
    fuera: `${A.rotulo("e13-r", "THE HARDEST ONE", { y: 170, size: 130, color: "#f87171" })}
      ${eti("e13-t", "calendar-days", "A YOUTUBER: 3 DAYS TO SOLVE IT", 80, 190)}
      <div class="pasos" id="e13-p">${["1", "2", "3"].map((n, k) => `<b id="e13-p${k}">STEP ${n}</b>`).join(`<i>›</i>`)}</div>
      ${A.rotulo("e13-r2", "BACK TO CLASSIC VICE CITY", { y: 170, size: 92, color: "#f0abfc" })}
      ${eti("e13-g", "book-open", "ACCORDING TO GUIDES", 80, 190, { color: "#fde047" })}`,
  });
  ver("#e13-r", t0 + 0.2, { fuera: tYt - 0.1, desde: "opacity:0, scale:1.5", sonido: "golpe" });
  ver("#e13-t", tYt + 0.2, { fuera: tPortal - 0.1 });
  const tOrden = Sw("Un youtuber tardó", "varios pasos");
  A.mostrar("#e13-p", tOrden - 0.1, 0.2);
  [0, 1, 2].forEach((k) => ver(`#e13-p${k}`, tOrden + k * 0.45, { desde: "opacity:0, scale:0.4" }));
  A.ocultar("#e13-p", tPortal - 0.1);
  flash(id, Sw("Si lo consigues", "se abre")); sfx("subida", Sw("Si lo consigues", "se abre") - 0.6);
  add(`tl.fromTo("#e13-an", {rotation:0, scale:0.7, opacity:0}, {rotation:360, scale:1, opacity:1, duration:${r3(t1 - tPortal)}, ease:"none", immediateRender:false}, ${r3(Sw("Si lo consigues", "se abre"))});`);
  ver("#e13-r2", tPasado + 1.0, { fuera: tGuias - 0.1, desde: "opacity:0, scale:1.5", sonido: "t-whoosh" });
  ver("#e13-g", tGuias + 0.1, { fuera: t1 - 0.2 });
  dibujar("e13-o", Sw("Según las guías", "la camisa"), { fuera: t1 - 0.2 });
  dibujar("e13-o2", Sw("Según las guías", "la moto"), { fuera: t1 - 0.2 });
}

// ------------------------------------------------------------------ outro
A.outro(tOut);
T.CAPAS.push(`<div id="coment" data-layout-ignore>${icono("message-circle", { size: 56, color: "#0a0a0a", stroke: 2.6 })} WHICH ONE WILL YOU LOOK FOR FIRST?</div>`);
A.mostrar("#coment", S("¿Cuál vas a buscar primero?"), 0.3, "opacity:0, y:40");
A.ocultar("#coment", S("Síguenos para más"));

T.escribirTerror({
  css: A.CSS + A.CSS2 + A.CSS_VIVA + B.CSS + K.CSS + P.CSS + `
#coment { position:absolute; left:120px; top:690px; display:flex; align-items:center; gap:18px; padding:16px 40px; border-radius:60px; background:#fff; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:58px; opacity:0; z-index:35; box-shadow:0 10px 0 rgba(0,0,0,.3); }
.cam { position:absolute; left:0; top:0; width:1920px; height:1080px; }
.ilu { position:absolute; left:0; top:0; width:1920px; height:1080px; object-fit:cover; }
.luz { position:absolute; border-radius:50%; mix-blend-mode:screen; filter:blur(14px); }
.brillo { position:absolute; overflow:hidden; mix-blend-mode:screen; }
.brillo i { position:absolute; top:-200px; left:0; width:150px; height:1400px; transform:rotate(22deg); background:linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent); }
.mota { position:absolute; border-radius:50%; filter:blur(1px); }
.vig { position:absolute; inset:0; background:radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.5)); pointer-events:none; }
.fl { position:absolute; left:-200px; top:-200px; width:2320px; height:1480px; opacity:0; mix-blend-mode:screen; }
.circ { position:absolute; opacity:0; overflow:visible; filter:drop-shadow(0 0 14px rgba(0,0,0,.4)); }
.flecha { position:absolute; opacity:0; display:flex; align-items:center; gap:10px; font-family:"Anton", sans-serif; font-size:56px; white-space:nowrap; -webkit-text-stroke:10px #0a0a0a; paint-order:stroke fill; filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)); }
.flecha.arriba, .flecha.abajo { flex-direction:column; transform-origin:50% 50%; }
.flecha svg { filter:drop-shadow(0 0 0 #0a0a0a) drop-shadow(3px 3px 0 #0a0a0a) drop-shadow(-3px -3px 0 #0a0a0a); }
.eti { position:absolute; opacity:0; display:flex; align-items:center; gap:16px; padding:12px 30px 12px 18px; border-radius:60px; background:rgba(10,10,10,.88); border:4px solid rgba(255,255,255,.18); color:#fff; font-family:"Anton", sans-serif; white-space:nowrap; z-index:8; box-shadow:0 10px 0 rgba(0,0,0,.35); }
.bocad { position:absolute; opacity:0; padding:14px 30px; background:#fff; color:#0a0a0a; border:6px solid #0a0a0a; border-radius:40px; font-family:"Anton", sans-serif; white-space:nowrap; box-shadow:0 8px 0 rgba(0,0,0,.35); }
.bocad::after { content:""; position:absolute; left:40px; bottom:-30px; border:16px solid transparent; border-top:22px solid #0a0a0a; }
.num-m { position:absolute; opacity:0; min-width:84px; height:84px; padding:0 18px; border-radius:50px; background:#facc15; border:6px solid #0a0a0a; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:52px; line-height:72px; text-align:center; box-shadow:0 8px 0 rgba(0,0,0,.4); }
.num-m.rata { background:#fff; font-size:44px; }
.intro-tit { position:absolute; left:960px; top:170px; width:900px; opacity:0; text-align:center; font-family:"Anton", sans-serif; font-size:150px; line-height:.95; color:#facc15; -webkit-text-stroke:14px #0a0a0a; paint-order:stroke fill; filter:drop-shadow(0 12px 0 rgba(0,0,0,.45)); z-index:9; }
.intro-tit em { font-style:normal; color:#fff; font-size:120px; }
.trofeo { position:absolute; left:470px; top:600px; opacity:0; display:flex; align-items:center; gap:24px; padding:20px 40px 20px 26px; border-radius:30px; background:rgba(10,10,10,.9); border:6px solid #facc15; font-family:"Anton", sans-serif; z-index:9; box-shadow:0 0 50px rgba(250,204,21,.5); }
.trofeo small { display:block; color:#facc15; font-size:36px; }
.trofeo b { display:block; color:#fff; font-size:60px; font-weight:400; }
.disparo { position:absolute; width:160px; height:160px; margin:-80px 0 0 -80px; opacity:0; border-radius:50%; background:radial-gradient(circle, #fff 0%, #fde047 30%, rgba(249,115,22,.8) 55%, transparent 72%); mix-blend-mode:screen; }
.nivel { position:absolute; left:360px; width:760px; height:0; border-top:6px dashed #67e8f9; opacity:0; transform-origin:0 50%; }
.nivel b { position:absolute; left:0; top:-74px; font-family:"Anton", sans-serif; font-weight:400; font-size:44px; color:#67e8f9; white-space:nowrap; -webkit-text-stroke:8px #0a0a0a; paint-order:stroke fill; }
.agujero { position:absolute; width:34px; height:34px; margin:-17px 0 0 -17px; opacity:0; border-radius:50%; background:#0c4a6e; border:6px solid #67e8f9; box-shadow:0 0 18px #67e8f9; }
.anillo { position:absolute; left:560px; top:70px; width:840px; height:760px; opacity:0; border-radius:50%; border:16px dashed rgba(255,170,255,.55); filter:blur(2px); mix-blend-mode:screen; }
.pasos { position:absolute; left:80px; top:300px; opacity:0; display:flex; align-items:center; gap:16px; font-family:"Anton", sans-serif; z-index:8; }
.pasos b { opacity:0; font-weight:400; font-size:48px; padding:8px 26px; border-radius:40px; background:#f0abfc; color:#0a0a0a; border:5px solid #0a0a0a; }
.pasos i { font-style:normal; font-size:60px; color:#fff; -webkit-text-stroke:6px #0a0a0a; paint-order:stroke fill; }
`,
  clave: ["easter", "egg", "eggs", "secret", "dogs", "parrot", "UFO", "turtles", "clown", "caps", "Scarface", "Dexter", "portal"],
});
