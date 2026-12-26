// Largo 04 · 19 secretos de los personajes, los lugares y los récords de GTA 6 (1920×1080, ~8 min).
// Datos: fichas oficiales de Rockstar (citadas por la prensa y wikis), Take-Two (ventas), Guinness (tráiler), prensa (filtración y retrasos).
// Arte propio: personajes genéricos (sin el parecido de Jason, Lucia ni nadie de Rockstar), sin logos ni capturas.
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
import * as B from "../arte2.mjs";
import * as K from "../arte3.mjs";
import * as P from "../plantillas.mjs";
const { T, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, icono } = A;

process.env.MASCOTA3D = "1";
A.iniciar(path.dirname(fileURLToPath(import.meta.url)), {});
const S = A.S;
const TOTAL = 19;
const NUM = ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
// [título, icono, color, primera frase del contenido]
const D = [
  ["El pasado de Jason", "user", "#93c5fd", "Jason Duval es uno"],
  ["Lucia sale de la cárcel", "lock-open", "#f9a8d4", "La otra protagonista"],
  ["La tobillera", "radio-tower", "#fda4af", "En las imágenes oficiales"],
  ["Pareja de atracadores", "heart-handshake", "#fca5a5", "Por primera vez en la saga"],
  ["El amigo conspiranoico", "radio", "#a5b4fc", "Cal Hampton es"],
  ["El rey de la noche", "crown", "#d8b4fe", "Boobie Ike es"],
  ["El productor", "music", "#fdba74", "Su socio en el sello"],
  ["Las Real Dimez", "mic", "#f0abfc", "Las Real Dimez son"],
  ["El atracador de bancos", "landmark", "#fcd34d", "Raul Bautista es"],
  ["La gorra de Jason", "ship", "#7dd3fc", "Brian Heder es"],
  ["Vice City", "tree-palm", "#fb923c", "Todo el juego ocurre"],
  ["Los Cayos de Leonida", "waves", "#67e8f9", "Al sur del mapa"],
  ["Grassrivers", "trees", "#86efac", "Grassrivers es la zona"],
  ["Port Gellhorn", "factory", "#cbd5e1", "En la costa oeste"],
  ["El interior salvaje", "mountain", "#bef264", "En el centro del estado"],
  ["La gran filtración", "unlock", "#94a3b8", "En septiembre de 2022"],
  ["El tráiler récord", "play", "#f87171", "El primer tráiler iba"],
  ["La larga espera", "hourglass", "#fde68a", "Al principio, Rockstar"],
  ["La cifra imposible", "badge-dollar-sign", "#facc15", "Y llegamos al último"],
];
const tTar = (k) => S(`Detalle número ${NUM[k]}:`);
const tIni = (k) => S(D[k][3]);
const tOut = S("Y estos fueron diecinueve");
const tFin = (k) => (k + 1 < D.length ? tTar(k + 1) : tOut);
const tar = (k) => A.tarjeta(k + 1, D[k][0], tTar(k), { color: D[k][2], icono: D[k][1] });
const { w, caja } = P;
// personajes genéricos (colores inventados)
const JASON = { camiseta: "#475569", pantalon: "#1e3a8a", pelo: "#3b2416" };
const LUCIA = { camiseta: "#db2777", pantalon: "#1f2937", pelo: "#1c1917", melena: true, piel: "#c68e6a" };
const CAL = { camiseta: "#65a30d", pantalon: "#57534e", pelo: "#a16207", gorra: "#b91c1c" };
const BOOBIE = { camiseta: "#7c3aed", pantalon: "#0f172a", pelo: "#0a0a0a", piel: "#8d5524" };
const DREQUAN = { camiseta: "#f97316", pantalon: "#1e293b", pelo: "#0a0a0a", piel: "#7a4a2a" };
const DIME1 = { camiseta: "#facc15", pantalon: "#7c3aed", pelo: "#0a0a0a", melena: true, piel: "#8d5524" };
const DIME2 = { camiseta: "#22d3ee", pantalon: "#be185d", pelo: "#f59e0b", melena: true, piel: "#a86b45" };
const RAUL = { camiseta: "#0f172a", pantalon: "#334155", pelo: "#a8a29e", piel: "#c68e6a" };
const BRIAN = { camiseta: "#0ea5e9", pantalon: "#78350f", pelo: "#d6d3d1" };
const HABLA = { bD: -95, aD: -25, boca: BOCA.abierta };
const REPOSO = { bI: 0, bD: 0, aI: 0, aD: 0, cejas: 0, boca: BOCA.sonrisa };
const BRAZOS_ARRIBA = { bI: 150, bD: -150, aI: -30, aD: 30, boca: BOCA.abierta };
const calle = (top = 760, c = "#334155") => A.suelo(top, c);

T.CAPAS.push(A.PROG);
// ------------------------------------------------------------------ intro
A.intro("19 secretos de GTA&nbsp;6", "personajes, lugares y récords", tTar(0));
{
  const t = S("Tiene una pareja de protagonistas");
  const ics = [["users", "PERSONAJES", t], ["map", "LUGARES", t + 1.8], ["trophy", "RÉCORDS", t + 3.6]];
  T.CAPAS.push(`<div id="intro-ics" data-layout-ignore>${ics.map(([ic, tx], k) => `<div class="caja-ic" id="iic${k}">${icono(ic, { size: 70, color: "#0a0a0a", stroke: 2.4 })}<b>${tx}</b></div>`).join("")}</div>`);
  ics.forEach(([, , tk], k) => { A.mostrar(`#iic${k}`, tk, 0.3, "opacity:0, x:60, scale:0.6"); sfx("pop", tk); });
  A.ocultar("#intro-ics", S("Hoy te traigo"));
}
D.forEach(([tit], k) => {
  A.marcador(k + 1, TOTAL, tit, tIni(k), tFin(k));
  A.clip(`d${String(k + 1).padStart(2, "0")}`, tIni(k) + 0.4, tFin(k) - 0.3);
});
A.presentador(tIni(0) - 0.2, tOut);

// ================================================================== 1 · el pasado de Jason
{
  tar(0);
  const t0 = tIni(0), t1 = tFin(0);
  T.escena("d1", `${A.cielo("#fb923c", "#fde68a")}${A.sol(1500, 200, 190)}${A.agua(640, "#0891b2")}
    ${w("d1-bw", 1900, 560, A.bote("d1-b", { w: 380, color: "#f8fafc" }))}
    <div style="position:absolute; left:0; top:700px; width:900px; height:380px; background:#fcd34d; border-top:8px solid #0a0a0a; border-radius:0 80px 0 0"></div>
    ${T.pj("d1-jw", "d1j", 280, 250, 1.05, JASON)}
    ${P.ficha("d1-f", "Jason Duval", [["users", "Creció entre estafadores"], ["shield", "Se alistó en el ejército"], ["ship", "Trabajos en los Cayos"], ["palmtree", "Quiere una vida tranquila"]], { x: 760, y: 120, ancho: 760, color: "#93c5fd" })}`, { fondo: "#fb923c" });
  T.cortar("d1", t0, { tipo: "seco" });
  vidaPersonaje("d1j", t0, t1, 3);
  P.mostrarFicha("d1-f", t0 + 0.6, [S("creció rodeado"), S("se alistó en el ejército"), S("Pero no le salió bien"), S("Lo único que quiere")]);
  pose("d1j", S("se alistó en el ejército"), { bD: -150, aD: -60, dur: 0.2 }); // saludo militar
  pose("d1j", S("se alistó en el ejército") + 1.4, REPOSO);
  add(`tl.fromTo("#d1-bw", {x:0}, {x:-1400, duration:6, ease:"none", immediateRender:false}, ${r3(S("Pero no le salió bien"))});`);
  const tq = S("Lo único que quiere");
  add(`tl.to("#d1-f", {y:-30, duration:0.4}, ${r3(S("más se le complica") - 0.2)});`);
  A.ocultar("#d1-f", t1 - 0.5);
}

// ================================================================== 2 · Lucia sale de la cárcel
{
  tar(1);
  const t0 = tIni(1), t1 = tFin(1);
  T.escena("d2", `<div class="cielo" style="background:linear-gradient(180deg,#334155,#64748b)"></div>${calle(760, "#1f2937")}
    ${T.pj("d2-lw", "d2l", 830, 250, 1.05, LUCIA)}
    <div id="d2-rejas" class="rejas"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    ${P.ficha("d2-f", "Lucia Caminos", [["heart", "Luchó por su familia"], ["lock-keyhole", "Acabó en la cárcel"], ["sparkles", "Busca una vida mejor"]], { x: 1180, y: 120, ancho: 640, color: "#f9a8d4" })}
    ${A.rotulo("d2-r", "1ª PROTAGONISTA MUJER<br>DESDE EL GTA DE 1997", { y: 70, size: 96, color: "#fff" })}`, { fondo: "#334155" });
  T.cortar("d2", t0, { tipo: "seco" });
  vidaPersonaje("d2l", t0, t1, 5);
  pose("d2l", t0 + 0.2, { bI: 30, bD: -30, aI: -120, aD: 120, boca: BOCA.triste, cejas: 6, dur: 0.3 });
  P.mostrarFicha("d2-f", S("Su ficha cuenta"), [S("luchar por su familia") + 0.4, S("la llevó a la cárcel") + 1.6, S("acaba de salir") + 1.2]);
  const ts = S("acaba de salir");
  add(`tl.to("#d2-rejas", {y:-900, duration:0.9, ease:"power2.in"}, ${r3(ts)});`); sfx("golpe-suave", ts);
  add(`tl.to("#d2 .cielo", {background:"linear-gradient(180deg,#7dd3fc,#fef3c7)", duration:0.8}, ${r3(ts + 0.6)});`);
  pose("d2l", ts + 0.7, { ...BRAZOS_ARRIBA, boca: BOCA.sonrisa, dur: 0.3 });
  const tp = S("Y es la primera mujer");
  A.ocultar("#d2-f", tp - 0.2);
  pose("d2l", tp, REPOSO);
  A.mostrar("#d2-r", tp + 0.1, 0.35, "opacity:0, scale:1.4"); sfx("golpe", tp + 0.1);
}

// ================================================================== 3 · la tobillera
{
  tar(2);
  const t0 = tIni(2), t1 = tFin(2);
  T.escena("d3", `<div class="cielo" style="background:radial-gradient(circle at 40% 50%,#fecdd3,#9f1239)"></div>
    <div class="pierna-g"><i class="tobi"><b id="d3-led"></b></i><div class="zapa"></div></div>
    ${P.caja("d3-c1", "ban", "NO ES UN ADORNO", 1060, 170, { size: 100 })}
    ${P.caja("d3-c2", "book-open", "ES PARTE DE<br>LA HISTORIA", 1060, 520, { size: 100, fondo: "#fef08a" })}`, { fondo: "#9f1239" });
  T.cortar("d3", t0, { tipo: "seco" });
  add(`tl.fromTo("#d3-led", {opacity:1}, {opacity:0.15, duration:0.35, yoyo:true, repeat:${Math.floor((t1 - t0) / 0.35)}, ease:"steps(1)", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#d3 .pierna-g", {y:500}, {y:0, duration:0.5, ease:"back.out(1.4)", immediateRender:false}, ${r3(t0 + 0.1)});`);
  A.mostrar("#d3-c1", S("Y no es un simple adorno"), 0.3, "opacity:0, scale:0.4"); sfx("golpe-suave", S("Y no es un simple adorno"));
  A.mostrar("#d3-c2", S("Uno de los jefes de Rockstar") + 1.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", S("Uno de los jefes de Rockstar") + 1.2);
  // se conocen
  const tc = S("es una de las claves");
  T.escena("d3b", `${A.cielo("#fde68a", "#fff7ed")}${A.edificios(12, { top: 300, alto: 420, color: "#fdba74", luces: "#fff7ed" })}${calle()}
    ${T.pj("d3-jw", "d3j", 300, 280, 1, JASON)}${T.pj("d3-lw", "d3l", 1300, 280, 1, LUCIA, { espejo: true })}
    ${B.signo("d3-h", "heart", { x: 860, y: 200, size: 140, color: "#ef4444" })}
    ${A.rotulo("d3-r", "ASÍ SE CONOCEN", { y: 100, size: 110, color: "#be123c" })}`, { fondo: "#fde68a" });
  T.cortar("d3b", tc - 0.3, { tipo: "seco" });
  T.andar("d3j", "d3-jw", tc - 0.3, tc + 1.4, { x0: -300, x1: 200, sonido: false });
  T.andar("d3l", "d3-lw", tc - 0.3, tc + 1.4, { x0: 300, x1: -200, sonido: false });
  A.mostrar("#d3-h", tc + 1.4, 0.3, "opacity:0, scale:0.2"); sfx("pop", tc + 1.4);
  latido("#d3-h", tc + 1.9, 1.2);
  A.mostrar("#d3-r", tc + 0.6, 0.3, "opacity:0, y:-30");
}

// ================================================================== 4 · pareja de atracadores
{
  tar(3);
  const t0 = tIni(3), t1 = tFin(3);
  T.escena("d4", `${A.cielo("#1e1b4b", "#7c3aed")}${A.estrellas(60, 4, { alto: 300 })}
    <div class="tienda"><div class="tienda-l">TIENDA 24 H</div><div class="tienda-v"></div><div class="tienda-p"></div></div>${calle(760, "#1f2937")}
    ${T.pj("d4-jw", "d4j", 200, 280, 1, JASON)}${T.pj("d4-lw", "d4l", 380, 280, 1, LUCIA)}
    <div class="panuelo" id="d4-p1"></div><div class="panuelo" id="d4-p2"></div>
    ${w("d4-sw", 1480, 560, `<div class="saco" id="d4-s">${icono("dollar-sign", { size: 90, color: "#0a0a0a", stroke: 3 })}</div>`)}
    ${A.rotulo("d4-r", "¡JUNTOS!", { y: 90, size: 130, color: "#facc15" })}
    ${B.bocadillo("d4-bo", "¡COMO UN EQUIPO!", { x: 560, y: 120, w: 480, size: 56 })}`, { fondo: "#1e1b4b" });
  T.cortar("d4", t0, { tipo: "seco" });
  A.mostrar("#d4-r", t0 + 0.4, 0.3, "opacity:0, scale:1.5"); sfx("golpe", t0 + 0.4);
  const te = S("En el primer tráiler");
  A.ocultar("#d4-r", te);
  A.mostrar(["#d4-p1", "#d4-p2"].join(","), te + 1.6, 0.2, "opacity:0, scale:0.3");
  T.andar("d4j", "d4-jw", te + 0.2, te + 1.5, { x0: 0, x1: 700, sonido: false });
  T.andar("d4l", "d4-lw", te + 0.2, te + 1.5, { x0: 0, x1: 700, sonido: false });
  add(`tl.fromTo("#d4-p1", {x:0}, {x:700, duration:1.3, ease:"none", immediateRender:false}, ${r3(te + 0.2)});`);
  add(`tl.fromTo("#d4-p2", {x:0}, {x:700, duration:1.3, ease:"none", immediateRender:false}, ${r3(te + 0.2)});`);
  const ts = S("Entran juntos");
  add(`tl.to(["#d4-jw","#d4-lw","#d4-p1","#d4-p2"], {opacity:0, duration:0.2}, ${r3(ts + 0.2)});`); sfx("t-puerta", ts + 0.2);
  T.temblor(ts + 1.0, { amp: 10, veces: 4 });
  add(`tl.to(["#d4-jw","#d4-lw","#d4-p1","#d4-p2"], {opacity:1, x:1150, duration:0.2}, ${r3(ts + 2.2)});`);
  A.mostrar("#d4-s", ts + 2.4, 0.3, "opacity:0, scale:0.3"); sfx("monedas", ts + 2.4);
  pose("d4j", ts + 2.4, BRAZOS_ARRIBA); pose("d4l", ts + 2.4, BRAZOS_ARRIBA);
  const tt = S("Y el tráiler termina con Lucia");
  pose("d4j", tt, REPOSO); pose("d4l", tt, HABLA);
  B.decir("d4-bo", tt + 0.3, t1 - 0.2);
  add(`tl.set("#d4-bo", {x:620}, ${r3(tt)});`);
}

// ================================================================== 5 · el amigo conspiranoico
{
  tar(4);
  const t0 = tIni(4), t1 = tFin(4);
  T.escena("d5", `<div class="cielo" style="background:linear-gradient(180deg,#312e81,#4338ca)"></div>
    <div class="pared-c"></div><div class="suelo" style="top:800px; background:#78350f"></div>
    ${B.sofa("d5-so", { x: 260, y: 560, w: 620, color: "#a16207" })}
    ${T.pj("d5-cw", "d5c", 460, 300, 1, CAL)}
    ${B.lata("d5-l1", { x: 940, y: 700, w: 60, color: "#facc15" })}${B.lata("d5-l2", { x: 1010, y: 700, w: 60, color: "#facc15" })}
    ${P.radio("d5-ra", { x: 1180, y: 520, w: 320 })}
    <div class="corcho" id="d5-co"><i style="left:40px; top:40px"></i><i style="left:250px; top:120px"></i><i style="left:120px; top:230px"></i>
      <svg viewBox="0 0 420 330"><path d="M70 70 L280 150 L150 260 Z" fill="none" stroke="#dc2626" stroke-width="6"/></svg><b>?</b></div>
    ${B.bocadillo("d5-bo", "…GUARDIA COSTERA, CAMBIO…", { x: 1200, y: 300, w: 560, size: 44, cola: "der" })}`, { fondo: "#312e81" });
  T.cortar("d5", t0, { tipo: "seco" });
  vidaPersonaje("d5c", t0, t1, 7);
  A.mostrar("#d5-co", S("Es un tipo que cree"), 0.35, "opacity:0, scale:0.5"); sfx("pop", S("Es un tipo que cree"));
  pose("d5c", S("Es un tipo que cree"), { bD: -100, aD: -20, cejas: 8 });
  const tr = S("Y su plan favorito");
  pose("d5c", tr, REPOSO);
  A.mostrar("#d5-l1", tr + 1.6, 0.25, "opacity:0, y:-60"); A.mostrar("#d5-l2", tr + 1.9, 0.25, "opacity:0, y:-60"); sfx("pop", tr + 1.6);
  A.mostrar("#d5-ra", tr + 2.6, 0.3, "opacity:0, scale:0.4");
  P.ruidoRadio("d5-ra", tr + 3.0, t1 - 0.3);
  B.decir("d5-bo", tr + 3.4, t1 - 0.2);
  pose("d5c", tr + 3.2, { bI: -30, aI: -120, cejas: -5, boca: BOCA.oh });
}

// ================================================================== 6 · el rey de la noche
{
  tar(5);
  const t0 = tIni(5), t1 = tFin(5);
  T.escena("d6", `<div class="cielo" style="background:linear-gradient(180deg,#0f0326,#4c1d95)"></div>
    <div class="neon" id="d6-ne">CLUB</div><div class="luces-d"><i></i><i></i><i></i></div>${calle(760, "#1e1b4b")}
    ${T.pj("d6-bw", "d6b", 250, 280, 1.05, BOOBIE)}
    ${B.signo("d6-co", "crown", { x: 300, y: 130, size: 120, color: "#facc15" })}
    ${P.caja("d6-c1", "moon-star", "CLUB<br>NOCTURNO", 760, 330, { size: 90 })}
    ${P.caja("d6-c2", "building-2", "NEGOCIOS<br>INMOBILIARIOS", 1110, 330, { size: 90 })}
    ${P.caja("d6-c3", "mic", "ESTUDIO DE<br>GRABACIÓN", 1500, 330, { size: 90 })}
    ${w("d6-sw", 760, 120, `<div class="sello" id="d6-s">${icono("disc-3", { size: 80, color: "#0a0a0a", stroke: 2.4 })}ONLY RAW RECORDS</div>`)}`, { fondo: "#0f0326" });
  T.cortar("d6", t0, { tipo: "seco" });
  add(`tl.fromTo("#d6 .luces-d i", {rotation:-25}, {rotation:25, transformOrigin:"50% 0%", duration:1.2, yoyo:true, repeat:${Math.floor((t1 - t0) / 1.2)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  A.parpadear("#d6-ne", t0 + 0.3, 3);
  vidaPersonaje("d6b", t0, t1, 2);
  A.mostrar("#d6-co", t0 + 0.8, 0.3, "opacity:0, scale:0.2, y:40"); sfx("pop", t0 + 0.8);
  const tn = S("Tiene un club nocturno");
  [["#d6-c1", tn], ["#d6-c2", tn + 1.3], ["#d6-c3", tn + 2.9]].forEach(([s, t]) => { A.mostrar(s, t, 0.3, "opacity:0, y:80"); sfx("pop", t); });
  pose("d6b", tn, { bD: -110, aD: -30, boca: BOCA.abierta });
  const ts = S("Y junto a un socio fundó");
  A.mostrar("#d6-s", ts + 1.2, 0.35, "opacity:0, scale:1.5"); sfx("golpe", ts + 1.2);
  pose("d6b", ts, BRAZOS_ARRIBA);
}

// ================================================================== 7 · el productor
{
  tar(6);
  const t0 = tIni(6), t1 = tFin(6);
  T.escena("d7", `<div class="cielo" style="background:linear-gradient(180deg,#431407,#9a3412)"></div><div class="suelo" style="top:800px; background:#292524"></div>
    <div class="mesa-mez"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    ${T.pj("d7-dw", "d7d", 300, 300, 1, DREQUAN)}
    ${P.caja("d7-c1", "search", "BUSCA<br>ARTISTAS", 820, 140, { size: 90 })}
    ${P.caja("d7-c2", "ticket", "ORGANIZA<br>CONCIERTOS", 1200, 140, { size: 90 })}
    ${P.caja("d7-c3", "music-4", "ANTES, EN EL<br>CLUB DE BOOBIE", 1010, 470, { size: 90, fondo: "#e9d5ff" })}
    ${A.rotulo("d7-r", "MÁS BUSCAVIDAS QUE GÁNSTER", { y: 90, size: 104, color: "#fdba74" })}`, { fondo: "#431407" });
  T.cortar("d7", t0, { tipo: "seco" });
  vidaPersonaje("d7d", t0, t1, 4);
  add(`tl.fromTo("#d7 .mesa-mez i", {scaleY:0.3}, {scaleY:1, transformOrigin:"50% 100%", duration:0.25, stagger:0.06, yoyo:true, repeat:${Math.floor((t1 - t0) / 0.5)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  const tb = S("Él se encarga de buscar");
  A.mostrar("#d7-c1", tb + 0.6, 0.3, "opacity:0, y:80"); sfx("pop", tb + 0.6);
  A.mostrar("#d7-c2", tb + 2.2, 0.3, "opacity:0, y:80"); sfx("pop", tb + 2.2);
  pose("d7d", tb, HABLA);
  A.mostrar("#d7-c3", S("Antes contrataba"), 0.3, "opacity:0, scale:0.4"); sfx("pop", S("Antes contrataba"));
  const tf = S("Y su ficha oficial dice");
  add(`tl.to(["#d7-c1","#d7-c2","#d7-c3"], {opacity:0, duration:0.25}, ${r3(tf)});`);
  A.mostrar("#d7-r", tf + 1.0, 0.35, "opacity:0, scale:1.4"); sfx("golpe", tf + 1.0);
  pose("d7d", tf + 1.0, { bI: 35, bD: -35, aI: -75, aD: 75, boca: BOCA.sonrisa });
}

// ================================================================== 8 · las Real Dimez
{
  tar(7);
  const t0 = tIni(7), t1 = tFin(7);
  T.escena("d8", `<div class="cielo" style="background:linear-gradient(180deg,#f0abfc,#fdf4ff)"></div>${calle(760, "#a21caf")}
    ${T.pj("d8-aw", "d8a", 300, 280, 1, DIME1)}${T.pj("d8-bw", "d8b", 520, 280, 1, DIME2)}
    ${w("d8-mw", 1060, 140, `<div class="tel-v" id="d8-m"><div><b>${icono("heart", { size: 70, color: "#fff", stroke: 2.6 })}</b><span id="d8-n">0</span><small>VISITAS</small></div></div>`)}
    ${P.caja("d8-c1", "school", "AMIGAS DESDE<br>EL INSTITUTO", 760, 140, { size: 90, fondo: "#fef08a" })}
    ${P.caja("d8-c2", "handshake", "¡CONTRATO CON<br>ONLY RAW!", 1060, 470, { size: 90, fondo: "#bbf7d0" })}
    ${A.rotulo("d8-r", "¡VIRAL!", { x: 1400, y: 160, w: 480, size: 120, color: "#a21caf" })}`, { fondo: "#f0abfc" });
  T.cortar("d8", t0, { tipo: "seco" });
  vidaPersonaje("d8a", t0, t1, 1); vidaPersonaje("d8b", t0, t1, 6);
  pose("d8a", t0 + 0.3, HABLA); pose("d8b", t0 + 0.5, { bI: -95, aI: 25, boca: BOCA.abierta });
  const ta = S("Son amigas desde el instituto");
  A.mostrar("#d8-c1", ta, 0.3, "opacity:0, scale:0.4"); sfx("pop", ta);
  pose("d8a", ta, { bD: -60, aD: -90 }); pose("d8b", ta, { bI: 60, aI: 90 });
  const tv = S("Se hicieron famosas");
  A.ocultar("#d8-c1", tv);
  A.mostrar("#d8-m", tv + 0.2, 0.35, "opacity:0, y:100");
  P.contar("d8-n", 0, 5000000, tv + 0.6, tv + 2.6, (v) => (v >= 1e6 ? `${(v / 1e6).toFixed(1).replace(".", ",")} M` : P.mil(v)));
  A.mostrar("#d8-r", tv + 2.6, 0.3, "opacity:0, scale:1.5"); sfx("golpe", tv + 2.6);
  pose("d8a", tv + 2.6, BRAZOS_ARRIBA); pose("d8b", tv + 2.6, BRAZOS_ARRIBA);
  const tc = S("Y ahora tienen contrato");
  A.ocultar("#d8-r", tc);
  A.mostrar("#d8-c2", tc + 0.3, 0.3, "opacity:0, scale:0.4"); sfx("monedas", tc + 0.3);
  pose("d8a", tc, REPOSO); pose("d8b", tc, REPOSO);
}

// ================================================================== 9 · el atracador de bancos
{
  tar(8);
  const t0 = tIni(8), t1 = tFin(8);
  T.escena("d9", `${A.cielo("#fde68a", "#fffbeb")}
    <div class="banco"><div class="banco-f">BANCO</div><i></i><i></i><i></i><i></i><div class="banco-p"></div></div>${calle()}
    ${T.pj("d9-rw", "d9r", 260, 280, 1.05, RAUL)}
    ${P.caja("d9-c1", "search", "BUSCA<br>TALENTO", 1340, 150, { size: 90 })}
    <div class="fajos" id="d9-fa">${[0, 1, 2, 3, 4, 5].map((k) => `<i id="d9-f${k}" style="bottom:${k * 34}px"></i>`).join("")}</div>
    ${A.rotulo("d9-r", "SUBE LA APUESTA", { x: 1080, y: 110, w: 800, size: 96, color: "#b45309" })}`, { fondo: "#fde68a" });
  T.cortar("d9", t0, { tipo: "seco" });
  vidaPersonaje("d9r", t0, t1, 9);
  pose("d9r", t0 + 0.3, { bI: 35, bD: -35, aI: -75, aD: 75 });
  const tb = S("Siempre está buscando gente");
  A.mostrar("#d9-c1", tb + 0.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", tb + 0.2);
  pose("d9r", tb, { bD: -95, aD: -10 });
  const ta = S("Y es tan temerario");
  A.ocultar("#d9-c1", ta);
  A.mostrar("#d9-r", ta + 0.4, 0.3, "opacity:0, y:-30");
  [0, 1, 2, 3, 4, 5].forEach((k) => { add(`tl.fromTo("#d9-f${k}", {opacity:0, y:-200}, {opacity:1, y:0, duration:0.25, ease:"bounce.out", immediateRender:false}, ${r3(ta + 1 + k * 0.45)});`); sfx("monedas", ta + 1 + k * 0.45); });
  pose("d9r", ta + 1, { boca: BOCA.sonrisa, cejas: 6 });
}

// ================================================================== 10 · la gorra de Jason
{
  tar(9);
  const t0 = tIni(9), t1 = tFin(9);
  T.escena("d10", `${A.cielo("#7dd3fc", "#e0f2fe")}${A.agua(600, "#0284c7")}
    <div class="muelle"></div><div class="taller"><b>BOAT WORKS<br>& MARINA</b></div>
    ${w("d10-v1", 1250, 470, K.velero("d10-ve", { x: 0, y: 0, w: 360 }))}
    ${T.pj("d10-bw", "d10b", 360, 200, 1, BRIAN)}
    ${A.rotulo("d10-r", "EL NEGOCIO DE BRIAN", { y: 80, size: 100, color: "#0c4a6e" })}`, { fondo: "#7dd3fc" });
  T.cortar("d10", t0, { tipo: "seco" });
  vidaPersonaje("d10b", t0, S("En una de las imágenes"), 2);
  add(`tl.fromTo("#d10-v1", {y:0}, {y:-14, duration:1.1, yoyo:true, repeat:5, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  A.mostrar("#d10-r", S("y tiene un taller de barcos"), 0.3, "opacity:0, y:-30");
  // primer plano de la gorra
  const tg = S("En una de las imágenes");
  T.escena("d10b", `<div class="cielo" style="background:radial-gradient(circle,#bae6fd,#0369a1)"></div>
    ${T.pj("d10-jw", "d10j", 760, 200, 1.9, { ...JASON, gorra: "#0c4a6e" })}
    <div class="gorra-txt" id="d10-gt">BRIAN'S BOAT WORKS</div>
    ${A.senal("d10-se", { x: 1240, y: 90, ic: "arrow-down-left", size: 140 })}
    ${A.rotulo("d10-r2", "¡CONECTADOS!", { y: 820, size: 110, color: "#fff" })}`, { fondo: "#0369a1" });
  T.cortar("d10b", tg, { tipo: "seco" });
  add(`tl.fromTo("#d10-jw", {scale:0.8}, {scale:1, duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(tg)});`);
  A.mostrar("#d10-gt", tg + 1.6, 0.3, "opacity:0, scale:0.4"); A.mostrar("#d10-se", tg + 1.8, 0.3, "opacity:0, x:60, y:-60"); sfx("pop", tg + 1.6);
  vidaPersonaje("d10j", tg, t1, 4);
  A.mostrar("#d10-r2", S("ya conecta a los dos") + 0.6, 0.3, "opacity:0, scale:1.4"); sfx("golpe", S("ya conecta a los dos") + 0.6);
}

// ================================================================== 11-15 · el mapa de Leonida
const REG = [
  ["vc", 1180, 760, 150, 110, "#f97316", "VICE CITY"],
  ["keys", 1000, 960, 210, 60, "#06b6d4", "CAYOS"],
  ["gr", 960, 720, 120, 120, "#16a34a", "GRASSRIVERS"],
  ["pg", 470, 210, 190, 90, "#64748b", "PORT GELLHORN"],
  ["am", 980, 470, 140, 90, "#ca8a04", "AMBROSIA"],
  ["mk", 1000, 200, 170, 100, "#65a30d", "KALAGA"],
];
/** Escena de una región: mapa a la izquierda con la región marcada + ilustración a la derecha. */
function escenaRegion(id, rid, t0, ilustracion, fondo) {
  T.escena(id, `<div class="cielo" style="background:${fondo}"></div>
    ${P.mapa(`${id}-m`, REG.filter((r) => r[0] === rid), { escala: 0.62, x: -40, y: 160 })}
    <div class="ilus">${ilustracion}</div>`, { fondo: "#0f172a" });
  T.cortar(id, t0, { tipo: "seco" });
  add(`tl.fromTo("#${id}-m", {opacity:0, x:-120}, {opacity:1, x:0, duration:0.4, ease:"power2.out", immediateRender:false}, ${r3(t0)});`);
  P.marcarRegion(`${id}-m`, rid, t0 + 0.6);
}
// 11 · Vice City
{
  tar(10);
  const t0 = tIni(10), t1 = tFin(10);
  escenaRegion("d11", "vc", t0, `<div class="vc-cielo"></div><div class="vc-sol"></div>
    ${A.edificios(8, { top: 160, alto: 380, color: "#be185d", luces: "#fbcfe8" }).replace('class="ciudad"', 'class="ciudad" style="width:1000px"')}
    <div class="vc-playa"></div>
    ${A.rotulo("d11-r", "LA CAPITAL DEL SOL<br>Y LA DIVERSIÓN", { x: 0, y: 40, w: 1000, size: 78, color: "#fff" })}
    <div class="vc-2002" id="d11-02"><b>2002</b><span>GTA VICE CITY<br>AÑOS 80</span></div>
    ${P.caja("d11-c1", "tree-palm", "PLAYAS", 40, 640, { size: 70 })}${P.caja("d11-c2", "building", "RASCACIELOS", 300, 640, { size: 70 })}
    ${P.caja("d11-c3", "anchor", "PUERTO", 620, 640, { size: 70 })}`, "linear-gradient(180deg,#0f172a,#1e1b4b)");
  const tm = S("Y su ciudad más grande");
  A.mostrar("#d11-r", S("Rockstar la presenta"), 0.35, "opacity:0, scale:1.4"); sfx("golpe", S("Rockstar la presenta"));
  const tv = S("No es la primera vez");
  A.ocultar("#d11-r", tv);
  A.mostrar("#d11-02", tv + 1.0, 0.35, "opacity:0, scale:0.4"); sfx("pop", tv + 1.0);
  const tp = S("Tiene playas, rascacielos");
  A.ocultar("#d11-02", tp);
  [["#d11-c1", tp + 0.3], ["#d11-c2", tp + 1.0], ["#d11-c3", tp + 1.9]].forEach(([s, t]) => { A.mostrar(s, t, 0.3, "opacity:0, y:60"); sfx("pop", t); });
}
// 12 · los Cayos
{
  tar(11);
  const t0 = tIni(11), t1 = tFin(11);
  escenaRegion("d12", "keys", t0, `<div class="cayos-mar"></div>
    ${[[40, 560], [380, 600], [720, 560]].map(([x, y], k) => `<div class="isla" style="left:${x}px; top:${y}px"></div>`).join("")}
    <div class="puente-largo"></div>
    ${w("d12-cw", -400, 488, A.coche("d12-co", { w: 220, color: "#facc15" }))}
    ${T.pj("d12-jw", "d12j", 760, 120, 0.85, JASON)}
    ${A.rotulo("d12-r", "AQUÍ EMPIEZA JASON", { x: 0, y: 60, w: 1000, size: 80, color: "#0c4a6e" })}`, "linear-gradient(180deg,#a5f3fc,#ecfeff)");
  const tb = S("Son un montón de islas");
  add(`tl.fromTo("#d12-cw", {x:0}, {x:1500, duration:4.5, ease:"none", immediateRender:false}, ${r3(tb + 0.4)});`);
  A.rodar("d12-co", [["r1", 95, 128], ["r2", 325, 128]], tb + 0.4, tb + 4.9, 8);
  const tj = S("Y es justo ahí donde vive");
  A.mostrar("#d12-r", tj + 0.3, 0.3, "opacity:0, y:-30");
  add(`tl.fromTo("#d12-jw", {opacity:0, y:60}, {opacity:1, y:0, duration:0.35, ease:"back.out(2)", immediateRender:false}, ${r3(tj + 0.3)});`);
  vidaPersonaje("d12j", tj, t1, 5);
}
// 13 · Grassrivers
{
  tar(12);
  const t0 = tIni(12), t1 = tFin(12);
  escenaRegion("d13", "gr", t0, `<div class="pantano"></div>
    ${A.arbol("d13-a1", { x: 40, y: 180, s: 0.9, copa: "#166534" })}${A.arbol("d13-a2", { x: 640, y: 160, s: 1, copa: "#15803d" })}
    <svg class="caiman" id="d13-ca" viewBox="0 0 600 180"><path d="M20 120 Q120 80 260 90 L460 96 Q560 100 590 120 Q560 140 460 140 L260 150 Q120 160 20 120 Z" fill="#3f6212" stroke="#0a0a0a" stroke-width="8"/>
      <circle cx="470" cy="104" r="12" fill="#fef08a" stroke="#0a0a0a" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${180 + k * 45} 92 l18 -22 l18 22" fill="#4d7c0f" stroke="#0a0a0a" stroke-width="5"/>`).join("")}
      <path id="d13-boca" d="M500 122 L590 122" stroke="#0a0a0a" stroke-width="6"/></svg>
    ${P.caja("d13-c1", "triangle-alert", "¡MIRA ANTES DE<br>METERTE AL AGUA!", 330, 80, { size: 80, fondo: "#fef08a" })}`, "linear-gradient(180deg,#bbf7d0,#365314)");
  const tc = S("en el primer tráiler ya salía");
  add(`tl.fromTo("#d13-ca", {opacity:0, y:120}, {opacity:1, y:0, duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(tc + 1.4)});`); sfx("whoosh", tc + 1.4);
  add(`tl.to("#d13-ca", {x:-120, duration:4, ease:"none"}, ${r3(tc + 2.0)});`);
  A.mostrar("#d13-c1", S("Así que mejor mirar bien"), 0.3, "opacity:0, scale:0.4"); sfx("golpe-suave", S("Así que mejor mirar bien"));
}
// 14 · Port Gellhorn
{
  tar(13);
  const t0 = tIni(13), t1 = tFin(13);
  escenaRegion("d14", "pg", t0, `<div class="pg-calle"></div>
    ${A.edificios(19, { top: 250, alto: 330, color: "#57534e", luces: "#a8a29e" }).replace('class="ciudad"', 'class="ciudad" style="width:1000px"')}
    <div class="cartel-roto" id="d14-ca">MOTEL<i></i></div>
    <div class="hoja-v" id="d14-h1"></div><div class="hoja-v" id="d14-h2" style="left:520px"></div>
    ${A.rotulo("d14-r", "SUS MEJORES DÍAS<br>QUEDARON ATRÁS", { x: 0, y: 60, w: 1000, size: 82, color: "#f5f5f4" })}`, "linear-gradient(180deg,#78716c,#292524)");
  A.parpadear("#d14-ca i", S("Es una ciudad venida a menos"), 4);
  add(`tl.fromTo(["#d14-h1","#d14-h2"], {x:900, rotation:0}, {x:-300, rotation:-720, duration:4, stagger:1, ease:"none", immediateRender:false}, ${r3(S("Es una ciudad venida a menos"))});`);
  A.mostrar("#d14-r", S("Sus mejores días"), 0.35, "opacity:0, y:-30"); sfx("golpe-suave", S("Sus mejores días"));
}
// 15 · el interior salvaje + las seis regiones
{
  tar(14);
  const t0 = tIni(14), t1 = tFin(14);
  escenaRegion("d15", "am", t0, `<div class="lago"></div>
    <div class="fabrica"><i></i><i></i></div><div class="humo" id="d15-hu"><i></i><i></i><i></i></div>
    <div id="d15-mo" style="position:absolute; left:0; top:0; opacity:0">${A.montana("d15-mt", { x: -100, y: 120, w: 1200 })}</div>
    ${A.rotulo("d15-r", "LA ZONA MÁS SALVAJE", { x: 0, y: 60, w: 1000, size: 86, color: "#fff" })}`, "linear-gradient(180deg,#bef264,#3f6212)");
  add(`tl.fromTo("#d15-hu i", {y:0, opacity:0.9, scale:0.6}, {y:-260, opacity:0, scale:1.6, duration:2.2, stagger:0.7, repeat:3, ease:"none", immediateRender:false}, ${r3(t0)});`);
  const tk = S("Y también está el Parque Nacional");
  add(`tl.to("#d15-mo", {opacity:1, duration:0.5}, ${r3(tk)});`);
  P.marcarRegion("d15-m", "am", tk, { quedar: false, t1: tk });
  A.mostrar("#d15-r", tk + 2.2, 0.3, "opacity:0, y:-30");
  // todo el mapa
  const tt = S("En total, Leonida tiene seis");
  T.escena("d15b", `<div class="cielo" style="background:linear-gradient(180deg,#0c4a6e,#082f49)"></div>${P.mapa("d15-mg", REG, { escala: 0.98, x: 260, y: 20 })}
    ${A.rotulo("d15-r2", "6 REGIONES", { x: 40, y: 60, w: 600, size: 120, color: "#facc15" })}`, { fondo: "#082f49" });
  T.cortar("d15b", tt, { tipo: "seco" });
  REG.forEach(([rid], k) => P.marcarRegion("d15-mg", rid, tt + 0.4 + k * 0.45));
  A.mostrar("#d15-r2", tt + 0.3, 0.3, "opacity:0, scale:1.4");
}

// ================================================================== 16 · la gran filtración
{
  tar(15);
  const t0 = tIni(15), t1 = tFin(15);
  T.escena("d16", `<div class="cielo" style="background:radial-gradient(circle at 50% 40%,#1e293b,#020617)"></div>
    <div class="mesa-h"></div>${T.silueta("d16-h", 340, 300, 1.05, { ojos: "#22d3ee" })}
    <div class="portatil"><div class="portatil-p" id="d16-pp"><b id="d16-n">0</b><span>VÍDEOS</span></div><i></i></div>
    <div id="d16-vs">${Array.from({ length: 10 }, (_, k) => `<div class="vid-ic" id="d16-v${k}">${icono("file-video", { size: 70, color: "#0a0a0a", stroke: 2.4 })}</div>`).join("")}</div>
    ${A.rotulo("d16-fe", "SEPTIEMBRE 2022", { y: 60, size: 90, color: "#94a3b8" })}
    ${P.caja("d16-c1", "badge-check", "SON REALES", 1450, 160, { size: 90, fondo: "#bbf7d0" })}
    ${P.caja("d16-c2", "trending-up", "UNA DE LAS MAYORES<br>FILTRACIONES", 1350, 500, { size: 90, fondo: "#fecaca" })}
    ${P.caja("d16-c3", "hospital", "HOSPITAL DE<br>SEGURIDAD", 1450, 300, { size: 90, fondo: "#e0e7ff" })}`, { fondo: "#020617" });
  T.cortar("d16", t0, { tipo: "glitch" });
  A.mostrar("#d16-fe", t0 + 0.2, 0.3, "opacity:0, y:-30");
  const th = S("Un hacker de solo dieciocho");
  A.ocultar("#d16-fe", th);
  P.contar("d16-n", 0, 90, th + 1.5, th + 4.0, (v) => String(Math.round(v)));
  Array.from({ length: 10 }).forEach((_, k) => {
    const tk = th + 1.6 + k * 0.25;
    add(`tl.fromTo("#d16-v${k}", {opacity:0, x:900, y:420, scale:0.4}, {opacity:1, x:${1050 + (k % 5) * 150}, y:${200 + Math.floor(k / 5) * 170 + (k % 2) * 30}, scale:1, rotation:${(k % 3 - 1) * 12}, duration:0.5, ease:"power2.out", immediateRender:false}, ${r3(tk)});`);
  });
  sfx("t-glitch", th + 1.6);
  const tr = S("Rockstar confirmó que eran reales");
  add(`tl.to("#d16-vs", {opacity:0, duration:0.3}, ${r3(tr)});`);
  A.mostrar("#d16-c1", tr + 0.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", tr + 0.2);
  const tm = S("Fue una de las mayores filtraciones");
  A.mostrar("#d16-c2", tm, 0.3, "opacity:0, scale:0.4"); sfx("golpe-suave", tm);
  const tj = S("Y al joven, la justicia");
  add(`tl.to(["#d16-c1","#d16-c2"], {opacity:0, duration:0.25}, ${r3(tj)});`);
  A.mostrar("#d16-c3", tj + 1.5, 0.3, "opacity:0, scale:0.4"); sfx("pop", tj + 1.5);
}

// ================================================================== 17 · el tráiler récord
{
  tar(16);
  const t0 = tIni(16), t1 = tFin(16);
  T.escena("d17", `<div class="cielo" style="background:linear-gradient(180deg,#7f1d1d,#1c1917)"></div>
    ${P.pantalla("d17-p", { x: 160, y: 200, ancho: 960, contenido: `<div class="trailer-sol"></div>${A.edificios(5, { top: 200, alto: 330, color: "#831843", luces: "#fbcfe8" }).replace('class="ciudad"', 'class="ciudad" style="width:960px"')}` })}
    ${P.caja("d17-c1", "calendar", "IBA A SALIR<br>UN MARTES", 1250, 160, { size: 90 })}
    ${A.boom("d17-b", "¡FILTRADO!", { x: 1250, y: 450, s: 1.2, color: "#f87171" })}
    ${P.caja("d17-c2", "music", "LOVE IS A LONG ROAD<br>TOM PETTY", 1200, 520, { size: 80, fondo: "#fde68a" })}
    <div class="contador-v" id="d17-cv"><b id="d17-n">0</b><span>VISITAS EN 24 HORAS</span></div>`, { fondo: "#1c1917" });
  T.cortar("d17", t0, { tipo: "seco" });
  A.mostrar("#d17-p", t0 + 0.1, 0.35, "opacity:0, scale:0.8");
  A.mostrar("#d17-c1", t0 + 0.8, 0.3, "opacity:0, x:80"); sfx("pop", t0 + 0.8);
  A.estallar("d17-b", S("pero se filtró") + 0.2);
  const tp = S("Así que Rockstar lo publicó");
  A.ocultar("#d17-c1", tp);
  add(`tl.to("#d17-p-play", {scale:0, opacity:0, duration:0.25}, ${r3(tp + 0.6)});`); sfx("clic", tp + 0.6);
  add(`tl.fromTo("#d17-p-prog", {width:"0%"}, {width:"100%", duration:${r3(t1 - tp - 1)}, ease:"none", immediateRender:false}, ${r3(tp + 0.6)});`);
  add(`tl.fromTo("#d17-p .trailer-sol", {y:80}, {y:-40, duration:${r3(t1 - tp - 1)}, ease:"none", immediateRender:false}, ${r3(tp + 0.6)});`);
  const tm = S("Empezaba con la canción");
  A.mostrar("#d17-c2", tm + 0.3, 0.3, "opacity:0, scale:0.4"); sfx("pop", tm + 0.3);
  const tv = S("Y en solo veinticuatro horas");
  A.ocultar("#d17-c2", tv);
  A.mostrar("#d17-cv", tv + 0.2, 0.3, "opacity:0, y:60");
  P.contar("d17-n", 0, 90000000, tv + 0.4, tv + 3.6, (v) => P.mil(v));
  // récords
  const tr = S("Rompió tres récords Guinness");
  T.escena("d17b", `<div class="cielo" style="background:linear-gradient(180deg,#fef3c7,#f59e0b)"></div>
    ${[0, 1, 2].map((k) => `<div class="trofeo" id="d17-t${k}" style="left:${170 + k * 230}px">${icono("trophy", { size: 150, color: "#0a0a0a", stroke: 2 })}</div>`).join("")}
    <div class="barras"><div class="barra" id="d17-ba"><i style="height:60%; background:#94a3b8"></i><b>59,4 M</b><span>MRBEAST</span></div>
      <div class="barra" id="d17-bb"><i style="height:90%; background:#ef4444"></i><b>90 M</b><span>GTA 6</span></div></div>
    ${A.rotulo("d17-r", "3 RÉCORDS GUINNESS", { x: 60, y: 120, w: 820, size: 100, color: "#0a0a0a" })}`, { fondo: "#f59e0b" });
  T.cortar("d17b", tr, { tipo: "seco" });
  A.mostrar("#d17-r", tr + 0.1, 0.3, "opacity:0, y:-30");
  [0, 1, 2].forEach((k) => { A.mostrar(`#d17-t${k}`, tr + 0.5 + k * 0.4, 0.3, "opacity:0, scale:0.2, y:80"); sfx("pop", tr + 0.5 + k * 0.4); });
  const tb = S("le quitó a MrBeast");
  add(`tl.fromTo("#d17-ba i", {scaleY:0}, {scaleY:1, transformOrigin:"50% 100%", duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(tb)});`);
  add(`tl.fromTo("#d17-bb i", {scaleY:0}, {scaleY:1, transformOrigin:"50% 100%", duration:0.9, ease:"power2.out", immediateRender:false}, ${r3(tb + 1.0)});`);
  add(`tl.fromTo(".barra b", {opacity:0}, {opacity:1, duration:0.3, stagger:1, immediateRender:false}, ${r3(tb + 0.5)});`);
  sfx("whoosh", tb); sfx("golpe", tb + 1.9);
}

// ================================================================== 18 · la larga espera
{
  tar(17);
  const t0 = tIni(17), t1 = tFin(17);
  T.escena("d18", `<div class="cielo" style="background:linear-gradient(180deg,#fde68a,#f59e0b)"></div>
    ${P.lineaTiempo("d18-lt", [["2025", "PRIMERA FECHA", "#fff"], ["26 MAY", "2026", "#fecaca"], ["19 NOV", "2026", "#bbf7d0"]], { y: 520, x0: 330, x1: 1590 })}
    <div class="sello-r" id="d18-s1" style="left:200px">RETRASADO</div><div class="sello-r" id="d18-s2" style="left:830px">RETRASADO</div>
    ${P.caja("d18-c1", "eye", "TRÁILER 2: 475 MILLONES<br>DE VISITAS EN UN DÍA", 1000, 120, { size: 80, fondo: "#fff" })}
    ${P.numero("d18-n", "+13 AÑOS", { y: 120, size: 180, color: "#fff" })}
    ${A.rotulo("d18-r", "DESDE GTA 5", { y: 330, size: 90, color: "#0a0a0a" })}`, { fondo: "#f59e0b" });
  T.cortar("d18", t0, { tipo: "seco" });
  add(`tl.fromTo("#d18-lt-barra", {scaleX:0}, {scaleX:1, transformOrigin:"0% 50%", duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(t0 + 0.1)});`);
  P.mostrarHito("d18-lt", 0, t0 + 0.8);
  const td = S("Después lo retrasó");
  add(`tl.fromTo("#d18-s1", {opacity:0, scale:2.5, rotation:-30}, {opacity:1, scale:1, rotation:-12, duration:0.25, ease:"power4.in", immediateRender:false}, ${r3(td + 0.2)});`); sfx("golpe", td + 0.45);
  P.mostrarHito("d18-lt", 1, td + 1.0);
  const t2 = S("En mayo de 2025 llegó el segundo");
  A.mostrar("#d18-c1", t2 + 0.6, 0.3, "opacity:0, y:60"); sfx("pop", t2 + 0.6);
  const tl2 = S("Y luego otra vez");
  A.ocultar("#d18-c1", tl2);
  add(`tl.fromTo("#d18-s2", {opacity:0, scale:2.5, rotation:-30}, {opacity:1, scale:1, rotation:-12, duration:0.25, ease:"power4.in", immediateRender:false}, ${r3(tl2 + 0.2)});`); sfx("golpe", tl2 + 0.45);
  P.mostrarHito("d18-lt", 2, tl2 + 1.0);
  const ta = S("Fueron más de trece años");
  A.mostrar("#d18-n", ta, 0.35, "opacity:0, scale:1.6"); sfx("golpe", ta);
  A.mostrar("#d18-r", ta + 0.6, 0.3, "opacity:0, y:-30");
}

// ================================================================== 19 · la cifra imposible
{
  tar(18);
  const t0 = tIni(18), t1 = tFin(18);
  T.escena("d19", `<div class="cielo" style="background:radial-gradient(circle at 50% 45%,#166534,#022c22)"></div><div class="tit-rayos" style="opacity:.12"></div>
    ${P.numero("d19-n1", "0", { y: 300, size: 220, color: "#fff" })}
    ${A.rotulo("d19-r1", "COPIAS ANTES DE SALIR", { y: 560, size: 90, color: "#bbf7d0" })}
    ${P.numero("d19-n2", "0 $", { y: 300, size: 200, color: "#facc15" })}
    ${A.rotulo("d19-r2", "EN SU PRIMER DÍA", { y: 560, size: 90, color: "#fde68a" })}`, { fondo: "#022c22" });
  T.cortar("d19", t0, { tipo: "seco" });
  const tc = S("Antes de salir, GTA 6");
  A.mostrar("#d19-n1", tc, 0.3, "opacity:0, scale:0.6");
  P.contar("d19-n1", 0, 32500000, tc + 0.2, tc + 3.2, (v) => P.mil(v));
  A.mostrar("#d19-r1", tc + 0.5, 0.3, "opacity:0, y:30");
  const td = S("Y en su primer día");
  add(`tl.to(["#d19-n1","#d19-r1"], {opacity:0, duration:0.25}, ${r3(td)});`);
  A.mostrar("#d19-n2", td + 0.2, 0.3, "opacity:0, scale:0.6");
  P.contar("d19-n2", 0, 3790000000, td + 0.4, td + 4.4, (v) => `${P.mil(v)} $`);
  A.mostrar("#d19-r2", td + 0.6, 0.3, "opacity:0, y:30");
  // comparación
  const tg = S("Según Take-Two");
  T.escena("d19b", `<div class="cielo" style="background:linear-gradient(180deg,#14532d,#052e16)"></div>
    ${A.rotulo("d19-r3", "EL MAYOR LANZAMIENTO<br>DE LA HISTORIA", { y: 70, size: 100, color: "#facc15" })}
    ${P.caja("d19-i1", "clapperboard", "PELÍCULAS", 250, 420, { size: 90 })}${P.caja("d19-i2", "disc-3", "DISCOS", 660, 420, { size: 90 })}${P.caja("d19-i3", "gamepad-2", "VIDEOJUEGOS", 1030, 420, { size: 90 })}
    <div class="barras b2"><div class="barra" id="d19-ba"><i style="height:21%; background:#94a3b8"></i><b>800 M $</b><span>GTA 5</span></div>
      <div class="barra" id="d19-bb"><i style="height:100%; background:#22c55e"></i><b>3.790 M $</b><span>GTA 6</span></div></div>
    ${A.rotulo("d19-r4", "×4", { x: 0, y: 300, w: 600, size: 200, color: "#fff" })}`, { fondo: "#052e16" });
  T.cortar("d19b", tg, { tipo: "seco" });
  A.mostrar("#d19-r3", tg + 0.2, 0.35, "opacity:0, scale:1.3"); sfx("golpe", tg + 0.2);
  [["#d19-i1", tg + 2.5], ["#d19-i2", tg + 3.1], ["#d19-i3", tg + 3.7]].forEach(([s, t]) => { A.mostrar(s, t, 0.3, "opacity:0, y:60"); sfx("pop", t); });
  const tx = S("Para que te hagas una idea");
  add(`tl.to(["#d19-r3","#d19-i1","#d19-i2","#d19-i3"], {opacity:0, duration:0.25}, ${r3(tx)});`);
  add(`tl.fromTo("#d19-ba i", {scaleY:0}, {scaleY:1, transformOrigin:"50% 100%", duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(tx + 1.0)});`);
  add(`tl.fromTo("#d19-ba b", {opacity:0}, {opacity:1, duration:0.3, immediateRender:false}, ${r3(tx + 1.4)});`);
  const tm = S("GTA 6 multiplicó");
  add(`tl.fromTo("#d19-bb i", {scaleY:0}, {scaleY:1, transformOrigin:"50% 100%", duration:1.0, ease:"power2.out", immediateRender:false}, ${r3(tm)});`);
  add(`tl.fromTo("#d19-bb b", {opacity:0}, {opacity:1, duration:0.3, immediateRender:false}, ${r3(tm + 0.8)});`);
  A.mostrar("#d19-r4", tm + 1.2, 0.35, "opacity:0, scale:2"); sfx("golpe", tm + 1.2);
}

// ------------------------------------------------------------------ outro
A.outro(tOut);
T.CAPAS.push(`<div id="coment" data-layout-ignore>${icono("message-circle", { size: 56, color: "#0a0a0a", stroke: 2.6 })} ¿CUÁL TE SORPRENDIÓ MÁS?</div>`);
A.mostrar("#coment", S("¿Cuál te sorprendió más?"), 0.3, "opacity:0, y:40");
A.ocultar("#coment", S("Síguenos para más"));

A.animarEscenas();
T.escribirTerror({
  css: A.CSS + A.CSS2 + A.CSS_VIVA + B.CSS + K.CSS + P.CSS + `
#coment { position:absolute; left:190px; top:690px; display:flex; align-items:center; gap:18px; padding:16px 40px; border-radius:60px; background:#fff; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:58px; opacity:0; z-index:35; box-shadow:0 10px 0 rgba(0,0,0,.3); }
#intro-ics { position:absolute; left:1130px; top:70px; display:flex; flex-direction:row; gap:24px; z-index:30; }
#intro-ics .caja-ic { opacity:0; padding:14px 22px; }
#intro-ics .caja-ic b { font-size:36px; }
.rejas { position:absolute; left:640px; top:120px; width:640px; height:660px; display:flex; justify-content:space-between; border-top:22px solid #1f2937; border-bottom:22px solid #1f2937; z-index:4; }
.rejas i { width:22px; height:100%; background:linear-gradient(90deg,#475569,#94a3b8,#475569); border:4px solid #0a0a0a; }
.pierna-g { position:absolute; left:520px; top:-210px; width:300px; height:1000px; }
.pierna-g::before { content:""; position:absolute; left:40px; top:0; width:220px; height:880px; background:#c68e6a; border:9px solid #0a0a0a; border-radius:0 0 40px 40px; }
.tobi { position:absolute; left:20px; top:640px; width:260px; height:110px; border-radius:24px; background:#1f2937; border:9px solid #0a0a0a; }
.tobi b { position:absolute; left:100px; top:28px; width:44px; height:44px; border-radius:50%; background:#ef4444; box-shadow:0 0 30px 10px rgba(239,68,68,.8); }
.zapa { position:absolute; left:10px; top:860px; width:380px; height:140px; border-radius:60px 90px 30px 30px; background:#f8fafc; border:9px solid #0a0a0a; }
.tienda { position:absolute; left:860px; top:300px; width:880px; height:470px; background:#e2e8f0; border:9px solid #0a0a0a; }
.tienda-l { position:absolute; left:-9px; right:-9px; top:-90px; height:90px; background:#dc2626; border:9px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:64px; text-align:center; line-height:90px; }
.tienda-v { position:absolute; left:40px; top:60px; width:440px; height:260px; background:#bae6fd; border:8px solid #0a0a0a; }
.tienda-p { position:absolute; right:60px; bottom:0; width:240px; height:360px; background:#7dd3fc; border:8px solid #0a0a0a; border-bottom:none; }
.panuelo { position:absolute; top:395px; width:80px; height:36px; background:#0a0a0a; border-radius:0 0 30px 30px; opacity:0; z-index:5; }
#d4-p1 { left:270px; } #d4-p2 { left:450px; }
.saco { width:180px; height:200px; border-radius:40% 40% 46% 46%; background:#a16207; border:9px solid #0a0a0a; display:flex; align-items:center; justify-content:center; opacity:0; }
.pared-c { position:absolute; left:0; right:0; top:0; height:800px; background:repeating-linear-gradient(90deg,#4338ca 0 120px,#3730a3 120px 240px); }
.corcho { position:absolute; left:960px; top:80px; width:420px; height:330px; background:#d6a35c; border:10px solid #78350f; opacity:0; }
.corcho i { position:absolute; width:110px; height:80px; background:#fef3c7; border:4px solid #0a0a0a; }
.corcho svg { position:absolute; inset:0; }
.corcho b { position:absolute; right:20px; bottom:0; font-family:"Anton", sans-serif; font-size:150px; color:#dc2626; -webkit-text-stroke:8px #0a0a0a; paint-order:stroke fill; }
.neon { position:absolute; left:760px; top:600px; font-family:"Anton", sans-serif; font-size:120px; color:#f0abfc; text-shadow:0 0 30px #e879f9, 0 0 60px #c026d3; opacity:.9; }
.luces-d i { position:absolute; top:-40px; width:160px; height:900px; background:linear-gradient(180deg,rgba(250,204,21,.45),rgba(250,204,21,0)); clip-path:polygon(45% 0,55% 0,100% 100%,0 100%); }
.luces-d i:nth-child(1) { left:700px; } .luces-d i:nth-child(2) { left:1150px; background:linear-gradient(180deg,rgba(34,211,238,.45),rgba(34,211,238,0)); } .luces-d i:nth-child(3) { left:1600px; background:linear-gradient(180deg,rgba(244,114,182,.45),rgba(244,114,182,0)); }
.sello { display:flex; align-items:center; gap:20px; padding:16px 40px; border-radius:60px; background:#facc15; border:9px solid #0a0a0a; font-family:"Anton", sans-serif; font-size:84px; color:#0a0a0a; opacity:0; box-shadow:0 12px 0 rgba(0,0,0,.4); }
.mesa-mez { position:absolute; left:640px; top:700px; width:1100px; height:140px; background:#1c1917; border:9px solid #0a0a0a; border-radius:18px; display:flex; align-items:flex-end; justify-content:space-around; padding:0 30px 20px; }
.mesa-mez i { width:60px; height:90px; border-radius:10px; background:linear-gradient(180deg,#ef4444,#facc15,#22c55e); border:5px solid #0a0a0a; }
.tel-v { width:340px; height:560px; border-radius:46px; background:#0a0a0a; border:9px solid #374151; padding:18px; opacity:0; }
.tel-v div { width:100%; height:100%; border-radius:30px; background:linear-gradient(180deg,#c026d3,#7c3aed); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:16px; }
.tel-v span { font-family:"Anton", sans-serif; font-size:76px; color:#fff; } .tel-v small { font-family:"Anton", sans-serif; font-size:40px; color:#f5d0fe; }
.banco { position:absolute; left:820px; top:250px; width:960px; height:510px; background:#f5f5f4; border:9px solid #0a0a0a; display:flex; justify-content:space-around; align-items:flex-end; padding:0 40px; }
.banco-f { position:absolute; left:-40px; right:-40px; top:-140px; height:140px; background:#d6d3d1; border:9px solid #0a0a0a; clip-path:polygon(50% 0,100% 100%,0 100%); font-family:"Anton", sans-serif; font-size:64px; text-align:center; line-height:190px; color:#0a0a0a; }
.banco > i { width:70px; height:420px; background:linear-gradient(90deg,#d6d3d1,#fafaf9,#d6d3d1); border:6px solid #0a0a0a; }
.banco-p { position:absolute; left:400px; bottom:0; width:160px; height:260px; background:#78350f; border:8px solid #0a0a0a; border-bottom:none; }
.fajos { position:absolute; left:1300px; top:400px; width:300px; height:300px; }
.fajos i { position:absolute; left:0; width:300px; height:40px; border-radius:8px; background:#22c55e; border:6px solid #0a0a0a; opacity:0; }
.muelle { position:absolute; left:0; top:690px; width:900px; height:60px; background:#92400e; border:8px solid #0a0a0a; }
.taller { position:absolute; left:640px; top:300px; width:520px; height:400px; background:#e0f2fe; border:9px solid #0a0a0a; border-radius:20px 20px 0 0; }
.taller b { display:block; margin:30px; padding:16px; background:#0c4a6e; border-radius:14px; color:#fff; font-family:"Anton", sans-serif; font-weight:400; font-size:58px; text-align:center; line-height:1.05; }
.gorra-txt { position:absolute; left:640px; top:100px; padding:10px 30px; border-radius:20px; background:#0c4a6e; border:7px solid #fff; color:#fff; font-family:"Anton", sans-serif; font-size:54px; opacity:0; z-index:6; }
.ilus { position:absolute; left:860px; top:120px; width:1000px; height:900px; border-radius:40px; overflow:hidden; border:10px solid #0a0a0a; box-shadow:0 18px 0 rgba(0,0,0,.35); }
.ilus .cielo { position:absolute; inset:0; }
.vc-cielo { position:absolute; inset:0; background:linear-gradient(180deg,#f472b6,#fb923c 60%,#fde68a); }
.vc-sol { position:absolute; left:600px; top:120px; width:220px; height:220px; border-radius:50%; background:#fde047; box-shadow:0 0 80px 30px rgba(253,224,71,.6); }
.ilus .ciudad { top:auto !important; }
.vc-playa { position:absolute; left:0; right:0; top:620px; bottom:0; background:linear-gradient(180deg,#0ea5e9 0 30%,#fcd34d 30%); }
.vc-2002 { position:absolute; left:250px; top:280px; width:500px; padding:20px; border-radius:30px; background:#0a0a0a; border:8px solid #f472b6; text-align:center; opacity:0; }
.vc-2002 b { display:block; font-family:"Anton", sans-serif; font-weight:400; font-size:120px; color:#f472b6; line-height:1; }
.vc-2002 span { display:block; font-family:"Anton", sans-serif; font-size:56px; color:#fff; line-height:1.1; }
.cayos-mar { position:absolute; inset:0; background:linear-gradient(180deg,#a5f3fc 0 40%,#06b6d4 40%,#0e7490); }
.isla { position:absolute; width:260px; height:120px; border-radius:50%; background:#fcd34d; border:8px solid #0a0a0a; }
.puente-largo { position:absolute; left:0; right:0; top:560px; height:34px; background:#64748b; border:7px solid #0a0a0a; }
.pantano { position:absolute; inset:0; background:linear-gradient(180deg,#bbf7d0 0 45%,#4d7c0f 45%,#1a2e05); }
.caiman { position:absolute; left:300px; top:640px; width:600px; opacity:0; }
.pg-calle { position:absolute; inset:0; background:linear-gradient(180deg,#a8a29e 0 70%,#44403c 70%); }
.cartel-roto { position:absolute; left:560px; top:300px; padding:10px 24px; background:#292524; border:8px solid #0a0a0a; font-family:"Anton", sans-serif; font-size:80px; color:#f87171; transform:rotate(-8deg); }
.cartel-roto i { position:absolute; inset:0; background:#292524; opacity:0; }
.hoja-v { position:absolute; left:200px; top:720px; width:90px; height:90px; border-radius:50%; border:8px dashed #a16207; }
.lago { position:absolute; inset:0; background:linear-gradient(180deg,#d9f99d 0 50%,#38bdf8 50%,#0369a1); }
.fabrica { position:absolute; left:520px; top:340px; width:380px; height:260px; background:#78716c; border:9px solid #0a0a0a; }
.fabrica i { position:absolute; top:-200px; width:70px; height:200px; background:#a8a29e; border:8px solid #0a0a0a; }
.fabrica i:nth-child(1) { left:60px; } .fabrica i:nth-child(2) { left:220px; }
.humo i { position:absolute; top:100px; width:120px; height:120px; border-radius:50%; background:rgba(226,232,240,.9); }
.humo i:nth-child(1) { left:560px; } .humo i:nth-child(2) { left:720px; } .humo i:nth-child(3) { left:640px; }
.mesa-h { position:absolute; left:0; right:0; top:760px; bottom:0; background:#0f172a; border-top:8px solid #1e293b; }
.portatil { position:absolute; left:560px; top:520px; width:440px; height:260px; }
.portatil-p { position:absolute; inset:0 0 30px; border-radius:20px; background:#0f172a; border:9px solid #22d3ee; display:flex; flex-direction:column; align-items:center; justify-content:center; box-shadow:0 0 60px rgba(34,211,238,.5); }
.portatil-p b { font-family:"Anton", sans-serif; font-weight:400; font-size:120px; color:#22d3ee; line-height:1; } .portatil-p span { font-family:"Anton", sans-serif; font-size:46px; color:#e0f2fe; }
.portatil > i { position:absolute; left:-40px; right:-40px; bottom:0; height:30px; background:#475569; border:6px solid #0a0a0a; border-radius:0 0 20px 20px; }
.vid-ic { position:absolute; left:0; top:0; padding:14px; border-radius:18px; background:#e0f2fe; border:6px solid #0a0a0a; opacity:0; }
.trailer-sol { position:absolute; left:380px; top:60px; width:200px; height:200px; border-radius:50%; background:#fde047; box-shadow:0 0 80px 30px rgba(253,224,71,.5); }
.pantalla .ciudad { top:auto !important; bottom:0; }
.contador-v { position:absolute; left:1160px; top:240px; width:700px; text-align:center; opacity:0; }
.contador-v b { display:block; font-family:"Anton", sans-serif; font-weight:400; font-size:130px; color:#fff; -webkit-text-stroke:14px #0a0a0a; paint-order:stroke fill; }
.contador-v span { display:block; font-family:"Anton", sans-serif; font-size:54px; color:#fca5a5; }
.trofeo { position:absolute; top:330px; padding:20px; border-radius:30px; background:#facc15; border:8px solid #0a0a0a; opacity:0; box-shadow:0 12px 0 rgba(0,0,0,.3); }
.barras { position:absolute; left:1000px; top:140px; width:800px; height:700px; display:flex; align-items:flex-end; justify-content:space-around; }
.barra { position:relative; width:260px; height:620px; display:flex; flex-direction:column; justify-content:flex-end; }
.barra i { display:block; width:100%; border:8px solid #0a0a0a; border-radius:20px 20px 0 0; }
.barra b { position:absolute; left:-40px; right:-40px; top:-10px; text-align:center; font-family:"Anton", sans-serif; font-weight:400; font-size:70px; color:#fff; -webkit-text-stroke:10px #0a0a0a; paint-order:stroke fill; opacity:0; }
.barra span { position:absolute; left:-40px; right:-40px; bottom:-80px; text-align:center; font-family:"Anton", sans-serif; font-size:56px; color:#0a0a0a; }
.b2 { left:600px; top:160px; height:520px; } .b2 .barra { height:460px; } .b2 .barra span { color:#fff; }
.sello-r { position:absolute; top:300px; padding:10px 30px; border:10px solid #dc2626; border-radius:16px; color:#dc2626; font-family:"Anton", sans-serif; font-size:84px; background:rgba(255,255,255,.85); opacity:0; z-index:8; }
`,
  clave: ["GTA", "6", "diecinueve", "Jason", "Lucia", "Leonida", "ejército", "contrabandistas", "cárcel", "tobillera", "pareja", "atracando", "equipo", "Cal", "conspiraciones", "Guardia", "Costera",
    "Boobie", "club", "estudio", "Only", "Raw", "Records", "Dre'Quan", "gánster", "Real", "Dimez", "virales", "Raul", "atracador", "bancos", "apuesta", "Brian", "gorra", "Vice", "City", "Miami",
    "sol", "diversión", "Cayos", "puentes", "Grassrivers", "caimán", "Port", "Gellhorn", "Ambrosia", "Kalaga", "seis", "regiones", "hacker", "noventa", "filtraciones", "tráiler", "martes",
    "millones", "Guinness", "MrBeast", "2025", "2026", "trece", "treinta", "copias", "dólares", "Take-Two", "historia", "cuatro", "comentarios"],
});
