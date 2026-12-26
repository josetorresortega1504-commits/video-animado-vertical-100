// Largo 03 · 19 detalles de la ciudad, los transportes y los secretos de GTA 6 (1920×1080, ~8:30).
// Datos: detalles mostrados en gameplay en «50 DETALLES INCREÍBLES de GTA 6» (Vista Gamer), reescritos y sin usar sus imágenes.
// Arte propio: el muñeco del canal hace de jugador; sin personajes, logos ni capturas de Rockstar.
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
import * as B from "../arte2.mjs";
import * as K from "../arte3.mjs";
const { T, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, MASCOTA, icono } = A;

A.iniciar(path.dirname(fileURLToPath(import.meta.url)), {});
const S = A.S;
const TOTAL = 19;
const NUM = ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho", "diecinueve"];
// [título, icono, color, primera frase del contenido]
const D = [
  ["Los peajes", "badge-dollar-sign", "#fca5a5", "Por todo el mapa hay peajes"],
  ["El truco del peaje", "key", "#fdba74", "Pero aquí viene lo curioso"],
  ["Puentes levadizos", "anchor", "#7dd3fc", "Los puentes del juego se levantan"],
  ["El operario del puente", "construction", "#fcd34d", "Este detalle es todavía mejor"],
  ["Te abren el puente", "ship", "#67e8f9", "Y también funciona al revés"],
  ["Paradas de autobús", "map", "#93c5fd", "En GTA 6 el transporte público"],
  ["Viajar en autobús", "bus", "#fde68a", "Cuando llega la hora"],
  ["Trenes y metro", "train-front", "#c4b5fd", "El autobús no es el único"],
  ["El ferry", "waves", "#5eead4", "Hay islas a las que no se puede"],
  ["Comer sin bajarte", "hamburger", "#fdba74", "En los restaurantes de comida rápida"],
  ["La excavadora", "construction", "#facc15", "Todas las máquinas de obra"],
  ["El buldócer", "truck", "#fbbf24", "El buldócer tiene una pala"],
  ["La grúa gigante", "package-open", "#a5b4fc", "En otra parte de la ciudad hay una grúa"],
  ["Cámaras de seguridad", "cctv", "#f87171", "Si robas en una tienda normal"],
  ["La primera persona", "eye", "#94a3b8", "GTA 6 tiene todo un sistema"],
  ["Los mil botones", "lightbulb", "#fde047", "Los coches tienen un montón"],
  ["El motor por dentro", "wrench", "#cbd5e1", "Si abres el capó"],
  ["Los códigos QR", "qr-code", "#86efac", "Si exploras el mapa"],
  ["La cueva submarina", "fish", "#22d3ee", "En el centro del mapa hay una cueva"],
];
const tTar = (k) => S(`Detalle número ${NUM[k]}:`);
const tIni = (k) => S(D[k][3]);
const tOut = S("Y estos fueron diecinueve");
const tFin = (k) => (k + 1 < D.length ? tTar(k + 1) : tOut);
const tar = (k) => A.tarjeta(k + 1, D[k][0], tTar(k), { color: D[k][2], icono: D[k][1] });
const P = A.pjPunto;
const w = (id, x, y, inner, extra = "") => `<div class="w" id="${id}" style="left:${x}px; top:${y}px;${extra}">${inner}</div>`;
const billete = (id, txt, x, y, color = "#22c55e") => `<div class="billete" id="${id}" style="left:${x}px; top:${y}px; background:${color}">${txt}</div>`;
const caja = (id, ic, txt, x, y, size = 90) => `<div class="caja-ic" id="${id}" style="position:absolute; left:${x}px; top:${y}px; opacity:0">${icono(ic, { size, color: "#0a0a0a", stroke: 2.4 })}<b>${txt}</b></div>`;
const OPER = { camiseta: "#f97316", pantalon: "#1e3a8a", pelo: "#3f3f46", gorra: "#facc15" };
const CALLE = (top = 760) => `${A.suelo(top, "#334155")}`;
const RUEDAS_COCHE = [["r1", 95, 128], ["r2", 325, 128]];

T.CAPAS.push(A.PROG);
// ------------------------------------------------------------------ intro
A.intro("19 secretos de la ciudad de GTA 6", "transportes y lugares escondidos", tTar(0));
{
  const t = S("Tiene peajes que cobran");
  const ics = [["badge-dollar-sign", "PEAJES", t], ["anchor", "PUENTES", t + 1.4], ["bus", "AUTOBUSES", t + 2.7], ["fish", "SECRETOS", t + 4.2]];
  T.CAPAS.push(`<div id="intro-ics" data-layout-ignore>${ics.map(([ic, tx], k) => `<div class="caja-ic" id="iic${k}">${icono(ic, { size: 70, color: "#0a0a0a", stroke: 2.4 })}<b>${tx}</b></div>`).join("")}</div>`);
  ics.forEach(([, , tk], k) => { A.mostrar(`#iic${k}`, tk, 0.3, "opacity:0, x:60, scale:0.6"); sfx("pop", tk); });
  A.ocultar("#intro-ics", S("Hoy te traigo"));
}
D.forEach(([tit], k) => {
  A.marcador(k + 1, TOTAL, tit, tIni(k), tFin(k));
  A.clip(`d${String(k + 1).padStart(2, "0")}`, tIni(k) + 0.4, tFin(k) - 0.3);
});
A.presentador(tIni(0) - 0.2, tOut);

/** Escena de peaje: caseta, barrera y carretera. */
const escenaPeaje = (id, extra = "", fondo = ["#bae6fd", "#f0f9ff"]) => T.escena(id, `${A.cielo(...fondo)}
  <div style="position:absolute; left:0; right:0; top:420px; height:340px; background:linear-gradient(180deg,#86efac,#22c55e)"></div>${CALLE()}
  ${K.peaje(`${id}-pe`, { x: 520, y: 352, w: 760 })}${extra}`, { fondo: fondo[0] });
/** Pasa un coche por el peaje (con o sin pago). Devuelve el instante en que sale. */
function pasarPeaje(car, pe, t, { paga = true, billeteId = null } = {}) {
  add(`tl.fromTo("#${car}w", {x:-700}, {x:0, duration:1.1, ease:"power2.out", immediateRender:false}, ${r3(t)});`);
  A.rodar(car, RUEDAS_COCHE, t, t + 1.1, 3);
  let ta = t + 1.3;
  if (paga && billeteId) {
    add(`tl.fromTo("#${billeteId}", {opacity:0, x:0, y:0, scale:0.4}, {opacity:1, scale:1, y:-60, duration:0.3, ease:"back.out(2)", immediateRender:false}, ${r3(t + 1.2)});`);
    add(`tl.to("#${billeteId}", {x:120, y:-150, scale:0.5, opacity:0, duration:0.5, ease:"power2.in"}, ${r3(t + 1.8)});`);
    sfx("monedas", t + 1.3);
    ta = t + 2.3;
  }
  add(`tl.to("#${pe}-barra", {rotation:-80, svgOrigin:"251 223", duration:0.4, ease:"power2.out"}, ${r3(ta)});`);
  add(`tl.to("#${car}w", {x:1700, duration:1.2, ease:"power2.in"}, ${r3(ta + 0.4)});`);
  A.rodar(car, RUEDAS_COCHE, ta + 0.4, ta + 1.6, 5);
  add(`tl.to("#${pe}-barra", {rotation:0, svgOrigin:"251 223", duration:0.4, ease:"bounce.out"}, ${r3(ta + 1.5)});`);
  sfx("whoosh", ta + 0.5);
  return ta + 1.9;
}

// ================================================================== 1 · los peajes
{
  tar(0);
  const t0 = tIni(0), t1 = tFin(0);
  escenaPeaje("d1", `${w("d1-cow", 330, 600, A.coche("d1-co", { x: 0, y: 0, w: 400, color: "#ef4444" }))}
    ${billete("d1-bi", "-$5", 560, 520)}
    <div class="total" id="d1-tot">PAGADO: <b id="d1-n">$5</b></div>
    ${caja("d1-car", "wallet", "¡ADIÓS, DINERO!", 1120, 160, 110)}`);
  T.cortar("d1", t0, { tipo: "seco" });
  add(`tl.set("#d1-cow", {x:-700}, ${r3(t0)});`);
  const te = S("Cada vez que pasas por uno");
  let tt = pasarPeaje("d1-co", "d1-pe", te - 0.4, { billeteId: "d1-bi" });
  A.mostrar("#d1-tot", te + 1.8, 0.3, "opacity:0, y:-20");
  // y otra vez, y otra vez
  const ts = S("Y te los cobran siempre");
  [0, 1].forEach((k) => {
    const tk = Math.max(tt, ts) + k * 4.2;
    pasarPeaje("d1-co", "d1-pe", tk, { billeteId: "d1-bi" });
    add(`tl.set("#d1-n", {textContent:"$${10 + k * 5}"}, ${r3(tk + 1.4)});`);
    latido("#d1-tot", tk + 1.4, 1.15);
  });
  const tc = S("lo vas a notar en la cartera");
  A.mostrar("#d1-car", tc + 0.3, 0.35, "opacity:0, scale:0.4"); sfx("golpe-suave", tc + 0.3);
  add(`tl.to("#d1-car svg", {scale:0.6, transformOrigin:"50% 50%", duration:0.4, yoyo:true, repeat:3}, ${r3(tc + 0.9)});`);
}

// ================================================================== 2 · el truco del peaje
{
  tar(1);
  const t0 = tIni(1), t1 = tFin(1);
  escenaPeaje("d2", `${w("d2-c1w", 330, 600, A.coche("d2-c1", { x: 0, y: 0, w: 400, color: "#22c55e" }) + `<div class="etq-c" id="d2-e1" style="left:90px; top:-80px; background:#22c55e">TU COCHE</div>`)}
    ${w("d2-c2w", 330, 600, A.coche("d2-c2", { x: 0, y: 0, w: 400, color: "#a855f7" }) + `<div class="etq-c" id="d2-e2" style="left:110px; top:-80px; background:#ef4444">ROBADO</div>`)}
    ${billete("d2-bi", "-$5", 560, 520)}${billete("d2-gr", "GRATIS · $0", 900, 260, "#16a34a")}
    <div class="ficha3" id="d2-fi">${icono("id-card", { size: 80, color: "#0a0a0a", stroke: 2.4 })}<div><small>A NOMBRE DE:</small><b>OTRA PERSONA</b></div></div>
    ${A.rotulo("d2-r", "¡CON MUCHA LÓGICA!", { y: 110, size: 110, color: "#fff" })}`, ["#fed7aa", "#fff7ed"]);
  T.cortar("d2", t0, { tipo: "seco" });
  add(`tl.set(["#d2-c1w","#d2-c2w"], {x:-700}, ${r3(t0)});`);
  pasarPeaje("d2-c1", "d2-pe", S("El peaje solo te cobra") + 0.2, { billeteId: "d2-bi" });
  const tr = S("Si robas un coche");
  const tf = pasarPeaje("d2-c2", "d2-pe", tr + 1.0, { paga: false });
  A.mostrar("#d2-gr", tr + 2.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", tr + 2.2);
  const tn = S("Y tiene sentido, porque");
  A.ocultar("#d2-gr", tn);
  A.mostrar("#d2-fi", tn + 0.3, 0.35, "opacity:0, x:200"); sfx("whoosh", tn + 0.3);
  A.ocultar("#d2-fi", S("Un detalle pequeño"));
  A.mostrar("#d2-r", S("Un detalle pequeño") + 0.2, 0.3, "opacity:0, y:-30");
}

/** Escena de puente levadizo. Devuelve el HTML. */
const escenaPuente = (id, extra = "", cielo = ["#7dd3fc", "#e0f2fe"]) => `${A.cielo(...cielo)}${A.edificios(31, { top: 200, alto: 340, color: "#94a3b8", luces: "#e2e8f0" })}
  ${A.agua(620, "#0284c7")}
  ${K.torre(`${id}-t1`, { x: 150, y: 240 })}${K.torre(`${id}-t2`, { x: 1370, y: 240 })}
  ${extra}
  ${K.hojaPuente(`${id}-h1`, { x: 360, y: 520, w: 505, lado: "izq" })}${K.hojaPuente(`${id}-h2`, { x: 865, y: 520, w: 505, lado: "der" })}`;
const subirPuente = (id, t, dur = 2.2) => {
  add(`tl.to("#${id}-h1", {rotation:-72, duration:${dur}, ease:"power1.inOut"}, ${r3(t)});`);
  add(`tl.to("#${id}-h2", {rotation:72, duration:${dur}, ease:"power1.inOut"}, ${r3(t)});`);
  sfx("subida", t);
};
const bajarPuente = (id, t, dur = 2) => {
  add(`tl.to(["#${id}-h1","#${id}-h2"], {rotation:0, duration:${dur}, ease:"power1.inOut"}, ${r3(t)});`);
  sfx("golpe-suave", t + dur);
};

// ================================================================== 3 · los puentes levadizos
{
  tar(2);
  const t0 = tIni(2), t1 = tFin(2);
  T.escena("d3", escenaPuente("d3", `${w("d3-bw", -420, 300, K.velero("d3-ba", { x: 0, y: 0, w: 320 }))}
    ${w("d3-cow", -500, 360, A.coche("d3-co", { x: 0, y: 0, w: 300, color: "#f97316" }))}
    ${A.rotulo("d3-r", "SE LEVANTAN DE VERDAD", { y: 110, size: 100, color: "#fff" })}`), { fondo: "#7dd3fc" });
  T.cortar("d3", t0, { tipo: "seco" });
  // el barco llega y espera
  add(`tl.fromTo("#d3-bw", {x:0}, {x:520, duration:2.0, ease:"power2.out", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#d3-bw", {y:0}, {y:8, duration:0.8, yoyo:true, repeat:${Math.floor((t1 - t0) / 0.8)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  const ts = S("Puedes ver cómo un barco espera");
  subirPuente("d3", ts + 1.2, 2.6);
  A.mostrar("#d3-r", ts + 1.6, 0.3, "opacity:0, y:-30");
  const tp = S("Cuando el puente está arriba");
  add(`tl.to("#d3-bw", {x:2300, duration:3.0, ease:"power1.in"}, ${r3(tp + 0.2)});`);
  A.ocultar("#d3-r", tp + 0.2);
  const tb = S("Y después, el puente vuelve a bajar");
  bajarPuente("d3", tb + 0.1, 2.0);
  add(`tl.fromTo("#d3-cow", {x:0}, {x:2500, duration:2.6, ease:"none", immediateRender:false}, ${r3(tb + 2.3)});`);
  A.rodar("d3-co", RUEDAS_COCHE, tb + 2.3, tb + 4.9, 8);
}

// ================================================================== 4 · el operario del puente
{
  tar(3);
  const t0 = tIni(3), t1 = tFin(3);
  const mini = `<div class="pantalla" style="left:1040px; top:150px; width:480px; height:300px; background:linear-gradient(180deg,#7dd3fc,#e0f2fe)">
      <div style="position:absolute; left:0; right:0; top:200px; bottom:0; background:#0284c7"></div>
      <div class="w" id="d4-m1" style="left:20px; top:180px; width:220px; height:22px; background:#475569; border:5px solid #0a0a0a; transform-origin:0% 50%"></div>
      <div class="w" id="d4-m2" style="left:240px; top:180px; width:220px; height:22px; background:#475569; border:5px solid #0a0a0a; transform-origin:100% 50%"></div></div>`;
  T.escena("d4", `<div class="pared" style="background:linear-gradient(180deg,#78716c,#57534e)"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#292524; border-top:8px solid #0a0a0a"></div>
    ${mini}
    ${K.panel("d4-pa", { x: 560, y: 520, w: 420 })}
    ${T.pj("d4-opw", "d4op", 520, 280, 1, OPER)}
    ${T.pj("d4-pjw", "d4pj", -300, 280, 1, MASCOTA)}
    <div class="etq2" id="d4-eo" style="left:470px; top:180px; background:#f97316">OPERARIO</div>
    ${A.rotulo("d4-r", "SIN OPERARIO, NO SE MUEVE", { y: 90, size: 96, color: "#fde68a" })}
    ${A.rotulo("d4-r2", "SIEMPRE HAY ALGUIEN", { y: 90, size: 110, color: "#fff" })}`, { fondo: "#57534e" });
  T.cortar("d4", t0, { tipo: "seco" });
  vidaPersonaje("d4op", t0, t1, 3);
  const ta = S("Arriba del todo encuentras");
  A.mostrar("#d4-eo", ta + 0.5, 0.3, "opacity:0, y:-20"); sfx("pop", ta + 0.5);
  // el operario sube el puente
  add(`tl.to("#d4-pa-pal", {rotation:30, svgOrigin:"301 200", duration:0.3}, ${r3(ta + 1.5)});`);
  pose("d4op", ta + 1.3, { bD: -50, aD: 60 });
  add(`tl.to("#d4-m1", {rotation:-60, duration:1.6}, ${r3(ta + 1.8)});`); add(`tl.to("#d4-m2", {rotation:60, duration:1.6}, ${r3(ta + 1.8)});`);
  // te pones tú en los mandos
  const tm = S("Y si te pones tú en los mandos");
  A.ocultar("#d4-eo", tm);
  pose("d4op", tm, { bD: 0, aD: 0 });
  T.andar("d4op", "d4-opw", tm + 0.2, tm + 1.4, { x0: 0, x1: 520, sonido: false });
  T.andar("d4pj", "d4-pjw", tm + 0.2, tm + 1.6, { x0: 0, x1: 820, sonido: false });
  vidaPersonaje("d4pj", tm + 1.6, t1, 5);
  const tb = tm + 2.0;
  pose("d4pj", tb, { bD: -40, aD: 50, boca: BOCA.abierta });
  add(`tl.to("#d4-pa-bt", {y:8, duration:0.1, yoyo:true, repeat:1}, ${r3(tb + 0.3)});`); sfx("clic", tb + 0.3);
  add(`tl.to(["#d4-m1","#d4-m2"], {rotation:0, duration:1.4}, ${r3(tb + 0.5)});`);
  // nadie en la sala: el puente no se mueve solo
  const tn = S("si en la sala no queda nadie");
  pose("d4pj", tn, { bD: 0, aD: 0, boca: BOCA.sonrisa });
  add(`tl.to(["#d4-pjw","#d4-opw"], {opacity:0, duration:0.4}, ${r3(tn + 0.3)});`);
  A.mostrar("#d4-r", tn + 0.8, 0.3, "opacity:0, y:-30");
  add(`tl.to("#d4-pa-bt", {opacity:0.4, duration:0.3}, ${r3(tn + 0.8)});`);
  const tp = S("Porque en GTA 6, el puente no sube");
  A.ocultar("#d4-r", tp);
  add(`tl.to(["#d4-pjw","#d4-opw"], {opacity:1, duration:0.3}, ${r3(tp + 0.2)});`);
  add(`tl.set("#d4-pjw", {x:-500}, ${r3(tp + 0.1)});`);
  A.mostrar("#d4-r2", tp + 0.4, 0.3, "opacity:0, scale:1.4");
}

// ================================================================== 5 · te abren el puente
{
  tar(4);
  const t0 = tIni(4), t1 = tFin(4);
  const [bx, by] = [0, 0];
  T.escena("d5", escenaPuente("d5", `${w("d5-bw", -520, 150, `${K.velero("d5-ba", { x: 0, y: 0, w: 440, color: "#facc15" })}${T.pj("d5-pjw", "d5pj", 160, -2, 0.4, MASCOTA)}`)}
    ${B.signo("d5-al", "siren", { x: 820, y: 330, size: 120, color: "#ef4444" })}
    ${A.rotulo("d5-r", "SE ABRE A TU PASO", { y: 110, size: 110, color: "#fff" })}`, ["#fbcfe8", "#fdf2f8"]), { fondo: "#fbcfe8" });
  T.cortar("d5", t0, { tipo: "seco" });
  const ta = S("Si eres tú el que va en un barco");
  add(`tl.fromTo("#d5-bw", {x:${bx}}, {x:250, duration:3.0, ease:"power1.out", immediateRender:false}, ${r3(t0 + 0.2)});`);
  add(`tl.fromTo("#d5-bw", {y:0}, {y:8, duration:0.8, yoyo:true, repeat:${Math.floor((t1 - t0) / 0.8)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  const tal = ta + 2.6;
  A.mostrar("#d5-al", tal, 0.2, "opacity:0, scale:0.3");
  add(`tl.to("#d5-al", {opacity:0.2, duration:0.18, yoyo:true, repeat:11}, ${r3(tal + 0.3)});`);
  for (let k = 0; k < 4; k++) sfx("notificacion", tal + k * 0.5);
  subirPuente("d5", tal + 0.6, 2.4);
  add(`tl.to("#d5-bw", {x:2300, duration:3.4, ease:"power1.in"}, ${r3(tal + 3.0)});`);
  A.ocultar("#d5-al", tal + 2.8);
  A.mostrar("#d5-r", S("Así que, si vas en barco"), 0.3, "opacity:0, y:-30");
}

// ================================================================== 6 · las paradas de autobús
{
  tar(5);
  const t0 = tIni(5), t1 = tFin(5);
  const rutas = [["#ef4444", "12", "PLAYA"], ["#22c55e", "7", "CENTRO"], ["#3b82f6", "21", "AEROPUERTO"]];
  T.escena("d6", `${A.cielo("#bfdbfe", "#eff6ff")}${A.edificios(41, { top: 220, alto: 480, color: "#93c5fd", luces: "#dbeafe" })}${CALLE()}
    <div style="position:absolute; left:120px; top:420px; width:560px; height:340px">
      <div style="position:absolute; left:0; top:0; width:560px; height:40px; background:#1e3a8a; border:7px solid #0a0a0a; border-radius:12px"></div>
      <div style="position:absolute; left:20px; top:40px; width:14px; height:300px; background:#475569; border:4px solid #0a0a0a"></div>
      <div style="position:absolute; left:526px; top:40px; width:14px; height:300px; background:#475569; border:4px solid #0a0a0a"></div>
      <div style="position:absolute; left:60px; top:60px; width:440px; height:200px; background:rgba(186,230,253,.45); border:6px solid #0a0a0a"></div>
      <div style="position:absolute; left:80px; top:250px; width:400px; height:24px; background:#78350f; border:5px solid #0a0a0a"></div></div>
    ${T.pj("d6-pjw", "d6pj", 300, 280, 1, MASCOTA)}
    <div class="parada" id="d6-pa" style="left:1000px; top:110px; opacity:0"><h4>${icono("bus", { size: 50, color: "#fff", stroke: 2.4 })} PARADA</h4>
      <div class="hora">PRÓXIMO: 3 MIN</div>
      ${rutas.map(([c, n, d], k) => `<div class="ruta" id="d6-ru${k}"><i style="background:${c}">${n}</i>${d}</div>`).join("")}</div>
    <svg class="obj" id="d6-mapa" style="left:1000px; top:560px; width:400px; opacity:0" viewBox="0 0 400 200">
      <rect x="4" y="4" width="392" height="192" rx="16" fill="#f8fafc" stroke="#0a0a0a" stroke-width="7"/>
      <path id="d6-l1" d="M30 160 Q120 40 210 110 T370 40" stroke="#ef4444" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path id="d6-l2" d="M30 60 L200 60 L200 170 L370 170" stroke="#22c55e" stroke-width="10" fill="none" stroke-linecap="round"/>
      <path id="d6-l3" d="M60 180 Q200 120 360 120" stroke="#3b82f6" stroke-width="10" fill="none" stroke-linecap="round"/>
    </svg>`, { fondo: "#bfdbfe" });
  T.cortar("d6", t0, { tipo: "seco" });
  T.andar("d6pj", "d6-pjw", t0, t0 + 1.4, { x0: -500, x1: 0, sonido: false });
  vidaPersonaje("d6pj", t0 + 1.4, t1, 3);
  const th = S("Si te acercas a una parada");
  A.mostrar("#d6-pa", th + 0.6, 0.35, "opacity:0, scale:0.5"); sfx("whoosh", th + 0.6);
  pose("d6pj", th + 0.6, { bD: -95, aD: -10 });
  latido("#d6-pa .hora", th + 2.2, 1.12);
  const tr = S("Y además te enseña el recorrido");
  pose("d6pj", tr, { bD: 0, aD: 0 });
  [1, 2, 3].forEach((k) => { A.mostrar(`#d6-ru${k - 1}`, tr + 0.4 + (k - 1) * 0.7, 0.25, "opacity:0, x:-30"); sfx("clic", tr + 0.4 + (k - 1) * 0.7); });
  A.mostrar("#d6-mapa", tr + 0.3, 0.3, "opacity:0, y:30");
  [1, 2, 3].forEach((k) => add(`tl.fromTo("#d6-l${k}", {strokeDasharray:"0 900"}, {strokeDasharray:"900 0", duration:1.0, ease:"power1.inOut", immediateRender:false}, ${r3(tr + 0.4 + (k - 1) * 0.7)});`));
}

// ================================================================== 7 · viajar en autobús
{
  tar(6);
  const t0 = tIni(6), t1 = tFin(6);
  T.escena("d7a", `${A.cielo("#fde68a", "#fefce8")}${A.edificios(43, { top: 220, alto: 480, color: "#fcd34d", luces: "#fef9c3" })}${CALLE()}
    ${w("d7-buw", -1000, 470, K.autobus("d7-bu", { x: 0, y: 0, w: 920 }))}
    ${T.pj("d7-pjw", "d7pj", 1240, 280, 1, MASCOTA)}
    <div class="etq2" id="d7-ti" style="left:1180px; top:200px; background:#2563eb; display:flex; align-items:center; gap:10px">${icono("ticket", { size: 48, color: "#fff", stroke: 2.4 })} BILLETE PAGADO</div>`, { fondo: "#fde68a" });
  T.cortar("d7a", t0, { tipo: "seco" });
  vidaPersonaje("d7pj", t0, t1, 4);
  // llega y para justo donde estás (puerta en x≈700 del bus → 1240+... )
  const tl = t0 + 0.3, tp = t0 + 2.6;
  add(`tl.to("#d7-buw", {x:1633, duration:${r3(tp - tl)}, ease:"power2.out"}, ${r3(tl)});`);
  K.girarRuedas("d7-bu", [["r1", 150, 250], ["r2", 720, 250]], tl, tp, 6);
  sfx("whoosh", tl);
  const ts = S("Te subes, y te cobran");
  T.andar("d7pj", "d7-pjw", ts, ts + 0.6, { x0: 0, x1: 20, sonido: false });
  add(`tl.to("#d7-pjw", {y:-40, scale:0.92, opacity:0, duration:0.35, ease:"power1.in"}, ${r3(ts + 0.6)});`);
  A.mostrar("#d7-ti", ts + 1.0, 0.3, "opacity:0, scale:0.4"); sfx("monedas", ts + 1.0);
  // dentro: buscar asiento y hablar
  const ta = S("Luego tienes que buscar un asiento");
  const asiento = (x) => `<div class="asiento" style="left:${x}px"></div>`;
  T.escena("d7b", `<div class="pared" style="background:#fef3c7"></div>
    ${[0, 1, 2, 3].map((k) => `<div class="ventana-c" style="left:${120 + k * 360}px; top:150px; width:280px; height:200px"></div>`).join("")}
    <div id="d7-fuera" style="position:absolute; left:0; top:0; width:1920px; height:1080px"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#78716c; border-top:8px solid #0a0a0a"></div>
    ${[160, 520, 880, 1240].map(asiento).join("")}
    ${T.pj("d7-p1w", "d7p1", 160, 390, 0.9, { camiseta: "#a855f7", pantalon: "#1e293b", pelo: "#111827", melena: true })}
    ${T.pj("d7-p2w", "d7p2", 1240, 390, 0.9, { camiseta: "#14b8a6", pantalon: "#334155", pelo: "#78350f" })}
    ${T.pj("d7-pj2w", "d7pj2", -200, 280, 1, MASCOTA)}
    ${B.bocadillo("d7-b1", "¡HOLA!", { x: 560, y: 150, w: 240, size: 60 })}
    ${B.bocadillo("d7-b2", "¡BUENAS!", { x: 1020, y: 170, w: 280, size: 60, cola: "der" })}`, { fondo: "#fef3c7" });
  T.cortar("d7b", ta, { tipo: "seco" });
  add(`tl.to(".asiento", {y:4, duration:0.25, yoyo:true, repeat:${Math.floor((t1 - ta) / 0.25)}, ease:"sine.inOut"}, ${r3(ta)});`);
  vidaPersonaje("d7p1", ta, t1, 6); vidaPersonaje("d7p2", ta, t1, 7);
  T.andar("d7pj2", "d7-pj2w", ta + 0.2, ta + 1.8, { x0: 0, x1: 720, sonido: false });
  add(`tl.to(["#d7pj2-piernaI","#d7pj2-piernaD"], {scaleY:0.45, svgOrigin:"110 300", duration:0.3}, ${r3(ta + 2.0)});`);
  add(`tl.to("#d7-pj2w", {y:100, duration:0.3}, ${r3(ta + 2.0)});`);
  vidaPersonaje("d7pj2", ta + 2, t1, 8);
  const th = S("puedes hablar con los demás");
  B.decir("d7-b1", th + 0.6, th + 2.4); T.hablar("d7pj2", th + 0.6, th + 1.4, { cerrada: BOCA.sonrisa });
  pose("d7pj2", th + 0.6, { bD: -150, aD: -30 });
  B.decir("d7-b2", th + 1.8, t1 - 0.1); T.hablar("d7p2", th + 1.8, th + 2.6, { cerrada: BOCA.sonrisa });
}

// ================================================================== 8 · trenes y metro
{
  tar(7);
  const t0 = tIni(7), t1 = tFin(7);
  T.escena("d8a", `${A.cielo("#ddd6fe", "#f5f3ff")}${A.edificios(51, { top: 220, alto: 420, color: "#c4b5fd", luces: "#ede9fe" })}
    <div style="position:absolute; left:0; right:0; top:640px; bottom:0; background:#57534e; border-top:8px solid #0a0a0a"></div>
    <div style="position:absolute; left:0; right:0; top:752px; height:12px; background:#a8a29e; border-top:4px solid #0a0a0a; border-bottom:4px solid #0a0a0a"></div>
    <div style="position:absolute; left:0; right:0; top:764px; height:30px; background:repeating-linear-gradient(90deg,#78350f 0 26px,transparent 26px 70px)"></div>
    ${w("d8-trw", -1500, 520, K.tren("d8-tr", { x: 0, y: 0, w: 1400 }))}
    ${A.rotulo("d8-r", "TRENES DE PASAJEROS", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#ddd6fe" });
  T.cortar("d8a", t0, { tipo: "seco" });
  const tt = S("Hay varios trenes de pasajeros");
  add(`tl.fromTo("#d8-trw", {x:0}, {x:3500, duration:${r3(S("Y en el centro de la ciudad hay un metro") - tt + 0.3)}, ease:"none", immediateRender:false}, ${r3(tt - 0.3)});`);
  K.girarRuedas("d8-tr", [["r1", 110, 226], ["r2", 560, 226], ["r3", 790, 226], ["r4", 1250, 226]], tt - 0.3, S("Y en el centro de la ciudad hay un metro"), 14);
  sfx("whoosh", tt); A.mostrar("#d8-r", tt + 0.3, 0.3, "opacity:0, y:-30");
  // el metro
  const tm = S("Y en el centro de la ciudad hay un metro");
  T.escena("d8b", `<div class="pared" style="background:linear-gradient(180deg,#1e293b,#334155)"></div>
    <div style="position:absolute; left:0; right:0; top:120px; height:60px; background:repeating-linear-gradient(90deg,#fde68a 0 140px,#0f172a 140px 300px); opacity:.7"></div>
    <div class="cartel-m">${icono("train-front", { size: 60, color: "#fff", stroke: 2.4 })} METRO · CENTRO</div>
    ${w("d8-mew", 2000, 470, K.tren("d8-me", { x: 0, y: 0, w: 1400, color: "#dc2626" }))}
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#94a3b8; border-top:10px solid #facc15"></div>
    ${T.pj("d8-pjw", "d8pj", 860, 330, 0.9, MASCOTA)}`, { fondo: "#1e293b" });
  T.cortar("d8b", tm, { tipo: "seco" });
  add(`tl.to("#d8-mew", {x:180, duration:2.4, ease:"power2.out"}, ${r3(tm + 0.3)});`);
  K.girarRuedas("d8-me", [["r1", 110, 226], ["r2", 560, 226], ["r3", 790, 226], ["r4", 1250, 226]], tm + 0.3, tm + 2.7, -6);
  sfx("whoosh", tm + 0.3);
  vidaPersonaje("d8pj", tm, t1, 3);
}

// ================================================================== 9 · el ferry
{
  tar(8);
  const t0 = tIni(8), t1 = tFin(8);
  T.escena("d9", `${A.cielo("#99f6e4", "#f0fdfa")}${A.sol(220, 90, 140)}${A.agua(600, "#0d9488")}
    <div style="position:absolute; left:-80px; top:560px; width:560px; height:200px; background:#a8a29e; border:8px solid #0a0a0a; border-radius:0 40px 0 0"></div>
    <div style="position:absolute; left:1300px; top:560px; width:700px; height:180px; background:#fcd34d; border:8px solid #0a0a0a; border-radius:200px 0 0 0"></div>
    ${A.arbol("d9-p1", { x: 1440, y: 240, s: 0.8, copa: "#16a34a" })}${A.arbol("d9-p2", { x: 1620, y: 280, s: 0.7, copa: "#15803d" })}
    ${w("d9-cow", 90, 430, A.coche("d9-co", { x: 0, y: 0, w: 320, color: "#3b82f6" }))}
    ${B.signo("d9-x", "circle-x", { x: 520, y: 360, size: 110, color: "#ef4444" })}
    ${w("d9-few", -1200, 370, K.ferry("d9-fe", { x: 0, y: 0, w: 900 }))}
    ${billete("d9-bi", "$50", 700, 200)}
    <div class="etq2" id="d9-is" style="left:1400px; top:200px; background:#ca8a04">ISLA</div>`, { fondo: "#99f6e4" });
  T.cortar("d9", t0, { tipo: "seco" });
  A.mostrar("#d9-is", t0 + 0.4, 0.3, "opacity:0, y:-20");
  add(`tl.fromTo("#d9-cow", {x:-400}, {x:0, duration:1.0, ease:"power2.out", immediateRender:false}, ${r3(t0 + 0.6)});`);
  A.rodar("d9-co", RUEDAS_COCHE, t0 + 0.6, t0 + 1.6, 3);
  add(`tl.to("#d9-cow", {x:20, duration:0.1, yoyo:true, repeat:3}, ${r3(t0 + 1.7)});`);
  A.mostrar("#d9-x", t0 + 1.9, 0.25, "opacity:0, scale:0.3"); sfx("golpe-suave", t0 + 1.9);
  const tf = S("Para eso existe el ferry");
  A.ocultar("#d9-x", tf);
  add(`tl.to("#d9-few", {x:-300, duration:1.6, ease:"power2.out"}, ${r3(tf)});`);
  add(`tl.fromTo("#d9-few", {y:0}, {y:8, duration:0.8, yoyo:true, repeat:${Math.floor((t1 - tf) / 0.8)}, ease:"sine.inOut", immediateRender:false}, ${r3(tf)});`);
  const tp = S("Por solo cincuenta dólares");
  A.mostrar("#d9-bi", tp + 0.4, 0.3, "opacity:0, scale:0.4"); sfx("monedas", tp + 0.4);
  // sube el coche al ferry y viajan juntos
  add(`tl.to("#d9-cow", {x:300, y:-60, scale:0.7, duration:0.8, ease:"power1.inOut"}, ${r3(tp + 1.2)});`);
  A.ocultar("#d9-bi", tp + 1.4);
  add(`tl.to(["#d9-few"], {x:500, duration:3.0, ease:"power1.inOut"}, ${r3(tp + 2.1)});`);
  add(`tl.to(["#d9-cow"], {x:1100, duration:3.0, ease:"power1.inOut"}, ${r3(tp + 2.1)});`);
}

// ================================================================== 10 · comer sin bajarte del coche
{
  tar(9);
  const t0 = tIni(9), t1 = tFin(9);
  T.escena("d10", `${A.cielo("#fed7aa", "#fff7ed")}${CALLE()}
    ${K.restaurante("d10-re", { x: 520, y: 240, w: 900 })}
    <div style="position:absolute; left:1080px; top:270px; opacity:.9">${icono("hamburger", { size: 120, color: "#0a0a0a", stroke: 2.2 })}</div>
    ${w("d10-cow", -500, 600, A.coche("d10-co", { x: 0, y: 0, w: 400, color: "#0ea5e9" }))}
    ${B.bocadillo("d10-b1", "¡UNA HAMBURGUESA!", { x: 180, y: 260, w: 420, size: 50 })}
    ${w("d10-bow", 820, 470, `<div class="bolsa">${icono("shopping-bag", { size: 80, color: "#0a0a0a", stroke: 2.4 })}</div>`, " opacity:0")}
    ${A.boom("d10-b", "ÑAM", { x: 400, y: 330, s: 0.8, color: "#fde68a" })}
    <div id="d10-todos" style="position:absolute; left:500px; top:150px; display:flex; gap:28px; opacity:0">${["hamburger", "pizza", "sandwich", "cup-soda"].map((ic) => `<div class="caja-ic" style="padding:16px 22px">${icono(ic, { size: 80, color: "#0a0a0a", stroke: 2.4 })}${icono("circle-check", { size: 44, color: "#16a34a", stroke: 3 })}</div>`).join("")}</div>`, { fondo: "#fed7aa" });
  T.cortar("d10", t0, { tipo: "seco" });
  const tc = S("Pero también puedes pedir desde el coche");
  add(`tl.to("#d10-cow", {x:${520 + 60 - 300}, duration:1.4, ease:"power2.out"}, ${r3(tc)});`);
  A.rodar("d10-co", RUEDAS_COCHE, tc, tc + 1.4, 4);
  const th = S("Hay máquinas en las que hablas");
  latido("#d10-re-alt", th + 0.2, 1.1);
  B.decir("d10-b1", th + 0.5, th + 2.4);
  add(`tl.to("#d10-cow", {x:${520 + 395 - 300}, duration:1.0, ease:"power1.inOut"}, ${r3(th + 2.6)});`);
  A.rodar("d10-co", RUEDAS_COCHE, th + 2.6, th + 3.6, 3);
  add(`tl.to("#d10-bow", {opacity:1, duration:0.2}, ${r3(th + 3.7)});`);
  add(`tl.to("#d10-bow", {x:-100, y:120, scale:0.6, opacity:0, duration:0.6, ease:"power2.in"}, ${r3(th + 4.0)});`); sfx("pop", th + 4.3);
  const tco = S("Luego te lo vas comiendo");
  add(`tl.to("#d10-cow", {x:1500, duration:2, ease:"power2.in"}, ${r3(tco)});`); A.rodar("d10-co", RUEDAS_COCHE, tco, tco + 2, 6);
  A.estallar("d10-b", tco + 0.2, { sonido: "pop" });
  const tt = S("Y funciona en todos los restaurantes");
  A.mostrar("#d10-todos", tt + 0.2, 0.35, "opacity:0, y:-30"); sfx("whoosh", tt + 0.2);
}

// ================================================================== 11 · la excavadora
const OBRA = (id) => `${A.cielo("#fde68a", "#fefce8")}
  <div style="position:absolute; left:0; right:0; top:560px; height:200px; background:repeating-linear-gradient(90deg,#f97316 0 60px,#fff 60px 120px); opacity:.0"></div>
  <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#b45309; border-top:8px solid #0a0a0a"></div>`;
{
  tar(10);
  const t0 = tIni(10), t1 = tFin(10);
  const rocas = [[1240, 700, 40], [1300, 690, 50], [1360, 705, 36], [1280, 660, 34], [1340, 655, 30]].map(([x, y, r], k) => `<div class="roca" id="d11-k${k}" style="left:${x - r}px; top:${y - r}px; width:${2 * r}px; height:${2 * r}px"></div>`).join("");
  T.escena("d11", `${OBRA("d11")}
    ${K.excavadora("d11-ex", { x: 300, y: 340, w: 820 })}
    ${rocas}
    ${w("d11-nw", 0, 0, T.pj("d11-nw0", "d11n", 1300, 280, 0.8, { camiseta: "#e11d48", pantalon: "#334155", pelo: "#111827" }))}
    ${B.signo("d11-s", "circle-alert", { x: 1340, y: 240, size: 90, color: "#ef4444" })}
    ${A.rotulo("d11-r", "¡DE PASEO!", { y: 110, size: 120, color: "#fff" })}`, { fondo: "#fde68a" });
  T.cortar("d11", t0, { tipo: "seco" });
  add(`tl.set("#d11-nw", {opacity:0}, ${r3(t0)});`);
  const tm = S("Puedes moverla con total libertad");
  add(`tl.to("#d11-ex", {x:80, duration:1.2, ease:"power1.inOut", yoyo:true, repeat:1}, ${r3(tm)});`);
  add(`tl.to("#d11-ex-brazo", {rotation:16, svgOrigin:"315 190", duration:0.8, yoyo:true, repeat:1, ease:"sine.inOut"}, ${r3(tm + 0.4)});`);
  add(`tl.to("#d11-ex-ante", {rotation:-25, svgOrigin:"570 70", duration:0.7, yoyo:true, repeat:1, ease:"sine.inOut"}, ${r3(tm + 1.8)});`);
  add(`tl.to("#d11-ex-pala", {rotation:-50, svgOrigin:"620 300", duration:0.6, yoyo:true, repeat:1}, ${r3(tm + 3.0)});`);
  // recoge piedras
  const tr = S("Y con esa pala puedes recoger piedras");
  add(`tl.to("#d11-ex-brazo", {rotation:22, svgOrigin:"315 190", duration:0.6}, ${r3(tr)});`);
  add(`tl.to("#d11-ex-pala", {rotation:-60, svgOrigin:"620 300", duration:0.4}, ${r3(tr + 0.7)});`);
  [0, 1, 2, 3, 4].forEach((k) => add(`tl.to("#d11-k${k}", {x:${-300 + k * 6}, y:-60, opacity:0, duration:0.4}, ${r3(tr + 0.75 + k * 0.05)});`));
  sfx("golpe-suave", tr + 0.8);
  add(`tl.to("#d11-ex-brazo", {rotation:-10, svgOrigin:"315 190", duration:0.7}, ${r3(tr + 1.3)});`);
  // ...y a una persona
  const tp = tr + 2.6;
  add(`tl.set("#d11-nw", {opacity:1}, ${r3(tp - 0.6)});`);
  vidaPersonaje("d11n", tp - 0.6, t1, 3);
  add(`tl.to("#d11-ex-brazo", {rotation:20, svgOrigin:"315 190", duration:0.6}, ${r3(tp)});`);
  A.mostrar("#d11-s", tp + 0.4, 0.2, "opacity:0, scale:0.3"); pose("d11n", tp + 0.4, { bI: 150, bD: -150, aI: -30, aD: 30, boca: BOCA.oh, cejas: -8 });
  add(`tl.to("#d11-nw", {x:-260, y:-260, rotation:-10, duration:0.8, ease:"power2.out"}, ${r3(tp + 0.7)});`);
  add(`tl.to("#d11-ex-brazo", {rotation:-14, svgOrigin:"315 190", duration:0.8}, ${r3(tp + 0.7)});`);
  A.ocultar("#d11-s", tp + 0.9);
  add(`tl.to("#d11-nw", {y:-240, duration:0.3, yoyo:true, repeat:5}, ${r3(tp + 1.6)});`);
  A.mostrar("#d11-r", tp + 1.2, 0.3, "opacity:0, scale:1.4");
}

// ================================================================== 12 · el buldócer
{
  tar(11);
  const t0 = tIni(11), t1 = tFin(11);
  T.escena("d12a", `${OBRA("d12")}
    ${w("d12-buw", 60, 390, K.buldocer("d12-bu", { x: 0, y: 0, w: 700 }))}
    ${w("d12-pow", 980, 590, `${A.coche("d12-po", { x: 0, y: 0, w: 420, color: "#f8fafc" })}<div class="sirena"><i></i><i></i></div><div class="pol">POLICÍA</div>`)}
    ${A.boom("d12-b", "¡CRUNCH!", { x: 1000, y: 330, s: 1.2 })}`, { fondo: "#fde68a" });
  T.cortar("d12a", t0, { tipo: "seco" });
  add(`tl.to("#d12-bu-hoja", {y:-70, duration:0.5, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(t0 + 0.6)});`);
  A.parpadear("#d12-pow .sirena i", t0, 8);
  const ta = S("Y con ella puedes aplastar");
  add(`tl.to("#d12-buw", {x:380, duration:1.2, ease:"power1.in"}, ${r3(ta + 0.2)});`);
  const tc = ta + 1.4;
  A.estallar("d12-b", tc, { sonido: "impacto" });
  add(`tl.to("#d12-po", {scaleY:0.45, scaleX:1.1, transformOrigin:"50% 100%", duration:0.2}, ${r3(tc)});`);
  add(`tl.to("#d12-pow .sirena", {y:90, rotation:30, duration:0.25}, ${r3(tc)});`);
  add(`tl.to("#d12-pow .pol", {y:80, duration:0.25}, ${r3(tc)});`);
  A.T.temblor(tc, { amp: 14, veces: 8 });
  // combinar máquinas
  const tm = S("Además, puedes combinar las máquinas");
  T.escena("d12b", `${OBRA("d12b")}
    ${K.excavadora("d12-ex", { x: 80, y: 340, w: 760 })}
    ${A.volquete("d12-vo", { x: 900, y: 470, w: 620 })}
    ${A.rotulo("d12-r", "SIMULADOR DE CONSTRUCCIÓN", { y: 110, size: 96, color: "#fff" })}`, { fondo: "#fde68a" });
  T.cortar("d12b", tm, { tipo: "seco" });
  for (let k = 0; k < 2; k++) {
    const tk = tm + 0.6 + k * 1.8;
    add(`tl.to("#d12-ex-brazo", {rotation:-12, svgOrigin:"315 190", duration:0.6, yoyo:true, repeat:1}, ${r3(tk)});`);
    add(`tl.to("#d12-ex-pala", {rotation:40, svgOrigin:"620 300", duration:0.3, yoyo:true, repeat:1}, ${r3(tk + 0.6)});`);
    sfx("golpe-suave", tk + 0.7);
  }
  [1, 2, 3, 4, 5, 6].forEach((k) => A.mostrar(`#d12-vo-k${k}`, tm + 1.2 + (k > 3 ? 1.8 : 0) + (k % 3) * 0.08, 0.2, "opacity:0, y:-60"));
  add(`tl.set(["#d12-vo-k1","#d12-vo-k2","#d12-vo-k3","#d12-vo-k4","#d12-vo-k5","#d12-vo-k6"], {opacity:0}, ${r3(tm)});`);
  A.mostrar("#d12-r", S("Es prácticamente un simulador") + 0.2, 0.3, "opacity:0, scale:1.4");
  add(`tl.to("#d12-vo", {x:900, duration:2.5, ease:"power2.in"}, ${r3(S("Es prácticamente un simulador") + 1.2)});`);
}

// ================================================================== 13 · la grúa gigante
{
  tar(12);
  const t0 = tIni(12), t1 = tFin(12);
  const k = 1300 / 1500;
  T.escena("d13", `${A.cielo("#c7d2fe", "#eef2ff")}${A.edificios(61, { top: 300, alto: 400, color: "#a5b4fc", luces: "#e0e7ff" })}
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#475569; border-top:8px solid #0a0a0a"></div>
    ${K.grua("d13-gr", { x: 0, y: -20, w: 1300 })}
    ${w("d13-cow", 980, 600, K.contenedor("d13-con", { x: 0, y: 0, w: 360, color: "#dc2626" }))}
    ${A.rotulo("d13-r", "¡POR LOS AIRES!", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#c7d2fe" });
  T.cortar("d13", t0, { tipo: "seco" });
  const tb = S("Puedes subirte, bajar el gancho");
  const dx = 738, dy = 186;
  add(`tl.to("#d13-gr-carro", {x:${dx}, duration:1.4, ease:"power1.inOut"}, ${r3(tb)});`);
  add(`tl.to("#d13-gr-cable", {attr:{height:${300 + dy}}, duration:1.0, ease:"power1.inOut"}, ${r3(tb + 1.5)});`);
  add(`tl.to("#d13-gr-gancho", {y:${dy}, duration:1.0, ease:"power1.inOut"}, ${r3(tb + 1.5)});`);
  sfx("clic", tb + 2.6);
  // sube con el contenedor y se lo lleva
  const tl0 = S("Y luego llevarlos por el aire");
  const up = 260;
  add(`tl.to("#d13-gr-cable", {attr:{height:${300 + dy - up}}, duration:1.4, ease:"power1.inOut"}, ${r3(tl0)});`);
  add(`tl.to("#d13-gr-gancho", {y:${dy - up}, duration:1.4, ease:"power1.inOut"}, ${r3(tl0)});`);
  add(`tl.to("#d13-cow", {y:${-up * k}, duration:1.4, ease:"power1.inOut"}, ${r3(tl0)});`);
  add(`tl.to("#d13-gr-carro", {x:${dx - 420}, duration:1.6, ease:"power1.inOut"}, ${r3(tl0 + 1.5)});`);
  add(`tl.to("#d13-cow", {x:${-420 * k}, duration:1.6, ease:"power1.inOut"}, ${r3(tl0 + 1.5)});`);
  add(`tl.to("#d13-cow", {rotation:4, duration:0.5, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(tl0 + 1.5)});`);
  A.mostrar("#d13-r", tl0 + 0.8, 0.3, "opacity:0, y:-30");
}

// ================================================================== 14 · las cámaras de seguridad
{
  tar(13);
  const t0 = tIni(13), t1 = tFin(13);
  const X = 760, Y = 280;
  const [fx, fy] = P(X, Y, 1, 110, 140);
  const estante = (x) => `<div class="estante" style="left:${x}px">${[0, 1, 2].map((k) => `<div style="top:${40 + k * 110}px">${["#ef4444", "#22c55e", "#3b82f6", "#facc15", "#a855f7"].map((c, j) => `<i style="background:${c}; left:${20 + j * 60}px"></i>`).join("")}</div>`).join("")}</div>`;
  T.escena("d14a", `<div class="pared" style="background:#e0f2fe"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:repeating-linear-gradient(90deg,#cbd5e1 0 80px,#94a3b8 80px 160px); border-top:8px solid #0a0a0a"></div>
    ${estante(80)}${estante(1120)}
    ${K.camara("d14-ca", { x: 420, y: 120, w: 260 })}
    ${T.pj("d14-pjw", "d14pj", X, Y, 1, MASCOTA)}
    <div class="rec" id="d14-rec" style="left:1420px; top:40px">${icono("cctv", { size: 48, color: "#fff", stroke: 2.4 })} REC</div>`, { fondo: "#e0f2fe" });
  T.cortar("d14a", t0, { tipo: "seco" });
  vidaPersonaje("d14pj", t0, t1, 4);
  add(`tl.fromTo("#d14-ca-cab", {rotation:-10}, {rotation:18, svgOrigin:"40 40", duration:1.4, yoyo:true, repeat:5, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  A.parpadear("#d14-ca-led", t0 + 0.5, 6);
  A.mostrar("#d14-rec", t0 + 1.6, 0.3, "opacity:0, scale:0.4"); sfx("notificacion", t0 + 1.6);
  pose("d14pj", t0 + 1.8, { cejas: -7, boca: BOCA.oh });
  // la sala de grabaciones
  const ts = S("Si entras en la sala donde se guardan");
  T.escena("d14b", `<div class="pared" style="background:#334155"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#1e293b; border-top:8px solid #0a0a0a"></div>
    <div class="pantalla" id="d14-mon" style="left:840px; top:200px; width:600px; height:360px"><div id="d14-img" style="position:absolute; inset:0; background:repeating-linear-gradient(0deg,#1e3a8a 0 6px,#1e40af 6px 12px)">
      <div style="position:absolute; left:40px; top:30px; color:#ef4444; font-family:Anton; font-size:44px">● REC</div>${icono("user", { size: 200, color: "#93c5fd", stroke: 2 }).replace("<svg", '<svg style="position:absolute; left:200px; top:90px"')}</div></div>
    <div style="position:absolute; left:900px; top:600px; width:480px; height:140px; background:#0f172a; border:8px solid #0a0a0a; border-radius:14px"></div>
    ${T.pj("d14-pj2w", "d14pj2", 400, 280, 1, MASCOTA)}
    ${A.trozos("d14-cr", 16, { x: 1140, y: 380, color: "#93c5fd", tam: 26 })}
    ${A.boom("d14-b", "¡CRASH!", { x: 980, y: 140, s: 1.1 })}
    <div class="rec" id="d14-rec2" style="left:1420px; top:40px; opacity:1">${icono("cctv", { size: 48, color: "#fff", stroke: 2.4 })} REC</div>
    ${A.rotulo("d14-r", "SIN PRUEBAS", { y: 110, size: 120, color: "#86efac" })}`, { fondo: "#334155" });
  T.cortar("d14b", ts, { tipo: "seco" });
  vidaPersonaje("d14pj2", ts, S("Pero en sitios más profesionales"), 5);
  T.andar("d14pj2", "d14-pj2w", ts + 0.3, ts + 1.4, { x0: 0, x1: 360, sonido: false });
  const tg = ts + 1.8;
  pose("d14pj2", tg, { bD: -100, aD: -10, boca: BOCA.abierta, dur: 0.15 });
  A.estallar("d14-b", tg + 0.15, { sonido: "impacto" });
  A.lanzarTrozos("d14-cr", 16, tg + 0.15, { dy: -220, abre: 260 });
  add(`tl.to("#d14-img", {opacity:0, duration:0.1}, ${r3(tg + 0.15)});`);
  const ti = S("Y en cuanto lo haces");
  add(`tl.to("#d14-rec2", {opacity:0, scale:0.5, duration:0.4}, ${r3(ti + 1.2)});`); sfx("pop", ti + 1.2);
  A.mostrar("#d14-r", ti + 1.6, 0.3, "opacity:0, scale:1.4");
  pose("d14pj2", ti + 1.6, { bD: -150, aD: -30, boca: BOCA.sonrisa });
  // la joyería: grabación en la nube
  const tj = S("Pero en sitios más profesionales");
  const XJ = 420, YJ = 280;
  const [bx, by] = P(XJ, YJ, 1, 110, 140);
  T.escena("d14c", `<div class="pared" style="background:linear-gradient(180deg,#1e1b4b,#312e81)"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#0f172a; border-top:8px solid #0a0a0a"></div>
    ${[0, 1, 2].map((k) => `<div class="vitrina" style="left:${860 + k * 230}px">${icono("gem", { size: 90, color: "#a5f3fc", stroke: 2.2 })}</div>`).join("")}
    ${K.camara("d14-ca2", { x: 1240, y: 110, w: 240 })}
    ${T.pj("d14-pj3w", "d14pj3", XJ, YJ, 1, MASCOTA)}
    <div class="bandana" id="d14-ban" style="left:${bx - 72}px; top:${by - 22}px"></div>
    <div class="rec" id="d14-rec3" style="left:1300px; top:300px">${icono("cctv", { size: 48, color: "#fff", stroke: 2.4 })} ${icono("cloud-upload", { size: 52, color: "#fff", stroke: 2.4 })}</div>
    <div class="nube-sub" id="d14-nu">${icono("cloud", { size: 160, color: "#0a0a0a", stroke: 1.8 }).replace("<svg", '<svg style="fill:#fff"')}</div>
    <div class="flechas" id="d14-fl">${[0, 1, 2].map((k) => `<i style="top:${k * 50}px">${icono("arrow-up", { size: 50, color: "#facc15", stroke: 3 })}</i>`).join("")}</div>
    ${A.rotulo("d14-r2", "IMPOSIBLE DE BORRAR", { y: 110, size: 100, color: "#fca5a5" })}
    ${A.rotulo("d14-r3", "¡TÁPATE LA CARA!", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#1e1b4b" });
  T.cortar("d14c", tj, { tipo: "seco" });
  vidaPersonaje("d14pj3", tj, t1, 6);
  add(`tl.fromTo("#d14-ca2-cab", {rotation:-10}, {rotation:14, svgOrigin:"40 40", duration:1.4, yoyo:true, repeat:9, ease:"sine.inOut", immediateRender:false}, ${r3(tj)});`);
  const tn = S("Allí, junto al icono de la cámara");
  A.mostrar("#d14-rec3", tn + 0.5, 0.3, "opacity:0, scale:0.4"); sfx("notificacion", tn + 0.5);
  const tu = S("Eso significa que la grabación se sube");
  A.mostrar("#d14-nu", tu + 0.2, 0.3, "opacity:0, y:-30");
  A.mostrar("#d14-fl", tu + 0.4, 0.2);
  add(`tl.fromTo("#d14-fl i", {y:60, opacity:0}, {y:-40, opacity:1, duration:0.6, stagger:0.2, repeat:3, ease:"power1.out", immediateRender:false}, ${r3(tu + 0.4)});`);
  A.mostrar("#d14-r2", tu + 2.0, 0.3, "opacity:0, y:-30");
  const tc = S("La forma de evitar que te reconozcan");
  A.ocultar("#d14-r2", tc); A.ocultar("#d14-fl", tc);
  A.mostrar("#d14-ban", tc + 1.0, 0.3, "opacity:0, y:-60"); sfx("whoosh", tc + 1.0);
  A.mostrar("#d14-r3", tc + 1.4, 0.3, "opacity:0, scale:1.4");
}

// ================================================================== 15 · la primera persona escondida
{
  tar(14);
  const t0 = tIni(14), t1 = tFin(14);
  T.escena("d15a", `${A.cielo("#cbd5e1", "#f1f5f9")}${A.edificios(71, { top: 260, alto: 440, color: "#94a3b8", luces: "#e2e8f0" })}${CALLE()}
    ${w("d15-mw", 560, 0, `${A.moto("d15-mo", { x: 0, y: 590, w: 360, color: "#22c55e" })}${T.pj("d15-pjw", "d15pj", 70, 230, 0.75, MASCOTA)}`)}
    <div class="etq2" id="d15-e3" style="left:640px; top:180px; background:#475569">3ª PERSONA</div>`, { fondo: "#cbd5e1" });
  T.cortar("d15a", t0, { tipo: "seco" });
  A.mostrar("#d15-e3", t0 + 0.3, 0.3, "opacity:0, y:-20");
  add(`tl.fromTo("#d15-mw", {y:0}, {y:-6, duration:0.2, yoyo:true, repeat:${Math.floor((S("Solo lo puedes ver por momentos") - t0) / 0.2)}, immediateRender:false}, ${r3(t0)});`);
  // por momentos: cuando miras el móvil en la moto
  const tm = S("Solo lo puedes ver por momentos");
  T.escena("d15b", `<div id="d15-vista" style="position:absolute; inset:0">
      ${A.cielo("#7dd3fc", "#e0f2fe")}${A.edificios(73, { top: 220, alto: 320, color: "#94a3b8", luces: "#e2e8f0" })}
      <div style="position:absolute; left:0; right:0; top:540px; bottom:0; background:#16a34a"></div>
      <div style="position:absolute; left:0; right:0; top:540px; bottom:0; background:#334155; clip-path:polygon(46% 0, 54% 0, 100% 100%, 0 100%)"></div>
      <div id="d15-lin" style="position:absolute; left:930px; top:540px; width:60px; height:540px; clip-path:polygon(45% 0, 55% 0, 100% 100%, 0 100%); background:repeating-linear-gradient(180deg, #facc15 0 50px, transparent 50px 110px); background-size:100% 110px"></div>
    </div>
    <div class="manillar"><i class="pu1"></i><i class="pu2"></i><b></b></div>
    <div id="d15-mov" class="movil-g"><div>${icono("map-pin", { size: 90, color: "#fff", stroke: 2.4 })}</div></div>
    <div class="etq2" id="d15-e1" style="left:120px; top:150px; background:#16a34a">1ª PERSONA</div>
    <div id="d15-bug" class="etq2" style="left:120px; top:240px; background:#dc2626">BUG: ¡PARA SIEMPRE!</div>`, { fondo: "#7dd3fc" });
  T.cortar("d15b", tm + 0.3, { tipo: "glitch" });
  add(`tl.fromTo("#d15-lin", {backgroundPositionY:"0px"}, {backgroundPositionY:"${110 * 30}px", duration:${r3(S("Y está completamente terminada") - tm)}, ease:"none", immediateRender:false}, ${r3(tm + 0.3)});`);
  add(`tl.to("#d15-mov", {y:-520, rotation:-4, duration:0.5, ease:"back.out(1.6)"}, ${r3(tm + 2.0)});`); sfx("notificacion", tm + 2.2);
  A.mostrar("#d15-e1", tm + 0.6, 0.3, "opacity:0, y:-20");
  const tb = S("Y los jugadores han descubierto un fallo");
  add(`tl.to("#d15-mov", {y:0, duration:0.4, ease:"power2.in"}, ${r3(tb)});`);
  A.T.glitch(tb + 0.8); A.mostrar("#d15-bug", tb + 0.9, 0.3, "opacity:0, scale:1.4"); sfx("t-glitch", tb + 0.8);
  // interior del coche terminado
  const tc = S("Y está completamente terminada");
  T.escena("d15c", `<div id="d15-v2" style="position:absolute; inset:0">${A.cielo("#fde68a", "#fff7ed")}${A.edificios(75, { top: 200, alto: 300, color: "#fdba74", luces: "#fff7ed" })}
      <div style="position:absolute; left:0; right:0; top:500px; bottom:0; background:#475569"></div></div>
    <div class="parabrisas"></div>
    <div class="salpi"><i class="rel1"></i><i class="rel2"></i><i class="radio"></i></div>
    <div id="d15-vol" class="volante"><i></i><b></b><span class="mano m1"></span><span class="mano m2"></span></div>
    ${A.rotulo("d15-r", "INTERIOR CON TODO DETALLE", { y: 110, size: 90, color: "#fff" })}`, { fondo: "#fde68a" });
  T.cortar("d15c", tc, { tipo: "seco" });
  add(`tl.fromTo("#d15-vol", {rotation:-10}, {rotation:10, duration:1.1, yoyo:true, repeat:${Math.floor((t1 - tc) / 1.1)}, ease:"sine.inOut", immediateRender:false}, ${r3(tc)});`);
  add(`tl.fromTo("#d15-v2", {x:0}, {x:-40, duration:1.1, yoyo:true, repeat:${Math.floor((t1 - tc) / 1.1)}, ease:"sine.inOut", immediateRender:false}, ${r3(tc)});`);
  A.mostrar("#d15-r", tc + 0.8, 0.3, "opacity:0, y:-30");
}

// ================================================================== 16 · los mil botones del coche
{
  tar(15);
  const t0 = tIni(15), t1 = tFin(15);
  const BOT = [["lightbulb", "LUCES"], ["triangle-alert", "EMERGENCIA"], ["power", "MOTOR"], ["package-open", "MALETERO"], ["arrow-down-up", "VENTANILLAS"]];
  T.escena("d16", `${A.cielo("#1e293b", "#475569")}${A.edificios(81, { top: 240, alto: 420, color: "#0f172a", luces: "#fde68a" })}${CALLE()}
    <div id="d16-haz" style="position:absolute; left:1130px; top:610px; width:520px; height:150px; background:linear-gradient(90deg, rgba(253,224,71,.85), transparent); clip-path:polygon(0 30%, 100% 0, 100% 100%, 0 70%); opacity:0"></div>
    ${w("d16-cow", 420, 470, A.coche("d16-co", { x: 0, y: 0, w: 720, color: "#ef4444" }))}
    <div class="intermit" id="d16-i1" style="left:430px; top:610px"></div><div class="intermit" id="d16-i2" style="left:1110px; top:610px"></div>
    ${A.trozos("d16-hu", 10, { x: 420, y: 650, color: "#cbd5e1", tam: 50, forma: "humo" })}
    <div id="d16-bots" style="position:absolute; left:150px; top:130px; display:flex; gap:22px">${BOT.map(([ic, tx], k) => `<div class="boton-c" id="d16-b${k}" style="position:relative">${icono(ic, { size: 60, color: "#facc15", stroke: 2.4 })}${tx}</div>`).join("")}</div>`, { fondo: "#1e293b" });
  T.cortar("d16", t0, { tipo: "seco" });
  const tl0 = S("Puedes encender las luces cortas");
  A.mostrar("#d16-b0", tl0, 0.25, "opacity:0, scale:0.4"); sfx("clic", tl0);
  add(`tl.to("#d16-haz", {opacity:0.6, duration:0.2}, ${r3(tl0 + 0.4)});`);
  add(`tl.to("#d16-haz", {opacity:1, scaleX:1.5, transformOrigin:"0% 50%", duration:0.3}, ${r3(tl0 + 1.6)});`); sfx("clic", tl0 + 1.6);
  A.mostrar("#d16-b1", tl0 + 2.4, 0.25, "opacity:0, scale:0.4"); sfx("clic", tl0 + 2.4);
  add(`tl.fromTo(["#d16-i1","#d16-i2"], {opacity:0}, {opacity:1, duration:0.25, yoyo:true, repeat:9, immediateRender:false}, ${r3(tl0 + 2.6)});`);
  const tmo = S("Puedes apagar el motor");
  A.mostrar("#d16-b2", tmo, 0.25, "opacity:0, scale:0.4"); sfx("clic", tmo);
  A.lanzarTrozos("d16-hu", 10, tmo + 0.8, { dx: -160, dy: -60, abre: 80, grav: -80, dur: 1.6 });
  add(`tl.to("#d16-cow", {y:3, duration:0.06, yoyo:true, repeat:21}, ${r3(tmo + 0.8)});`);
  const tma = S("También puedes abrir el maletero");
  A.mostrar("#d16-b3", tma, 0.25, "opacity:0, scale:0.4"); sfx("clic", tma);
  A.mostrar("#d16-b4", tma + 1.4, 0.25, "opacity:0, scale:0.4"); sfx("clic", tma + 1.4);
  add(`tl.to("#d16-co-ven", {attr:{fill:"#334155"}, duration:0.6}, ${r3(tma + 1.6)});`);
  // la manivela de los coches antiguos
  const ta = S("Y en los coches antiguos");
  T.escena("d16b", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 50% 45%, #fef3c7, #d97706 80%)"></div>
    <div class="puerta-v"><div class="cristal" id="d16-cr"></div></div>
    <div class="manivela" id="d16-mv"><i></i><b></b></div>
    ${A.rotulo("d16-r", "A MANO, COMO ANTES", { y: 100, size: 100, color: "#fff" })}`, { fondo: "#d97706" });
  T.cortar("d16b", ta, { tipo: "seco" });
  add(`tl.to("#d16-mv", {rotation:1080, duration:2.6, ease:"none"}, ${r3(ta + 0.5)});`);
  add(`tl.to("#d16-cr", {y:260, duration:2.6, ease:"none"}, ${r3(ta + 0.5)});`);
  for (let k = 0; k < 6; k++) sfx("clic", ta + 0.5 + k * 0.43);
  A.mostrar("#d16-r", ta + 1.0, 0.3, "opacity:0, y:-30");
}

// ================================================================== 17 · el motor por dentro
{
  tar(16);
  const t0 = tIni(16), t1 = tFin(16);
  T.escena("d17", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 45% 45%, #e2e8f0, #64748b 80%)"></div>
    ${K.motor("d17-mo", { x: 380, y: 230, w: 800 })}
    <div class="capo" id="d17-ca"></div>
    ${[["p1", 650, 210], ["p2", 400, 200], ["p3", 1000, 180], ["p4", 650, 470], ["p5", 1000, 420]].map(([p, x, y]) => A.senal(`d17-f${p}`, { x, y: y - 110, ic: "arrow-down", size: 80 })).join("")}
    ${A.trozos("d17-br", 14, { x: 780, y: 420, color: "#fde047", tam: 18, forma: "chispa" })}
    ${caja("d17-ll", "wrench", "MEJORA", 1260, 220, 90)}
    ${A.rotulo("d17-r", "NIVEL ABSURDO", { y: 100, size: 110, color: "#fff" })}`, { fondo: "#64748b" });
  T.cortar("d17", t0, { tipo: "seco" });
  add(`tl.to("#d17-ca", {rotationX:85, transformOrigin:"50% 0%", transformPerspective:1400, duration:0.9, ease:"power2.inOut"}, ${r3(t0 + 0.5)});`);
  add(`tl.to("#d17-ca", {opacity:0, duration:0.2}, ${r3(t0 + 1.3)});`);
  sfx("whoosh", t0 + 0.5);
  const tp = S("Y está detallado a un nivel absurdo");
  ["p1", "p2", "p3", "p4", "p5"].forEach((p, k) => {
    const tk = tp + 0.8 + k * 0.45;
    A.mostrar(`#d17-f${p}`, tk, 0.2, "opacity:0, y:-30"); A.ocultar(`#d17-f${p}`, tk + 0.6, 0.2);
    sfx("pop", tk);
  });
  A.mostrar("#d17-r", tp + 0.3, 0.3, "opacity:0, scale:1.4");
  const tm = S("si mejoras el coche, esas piezas");
  A.ocultar("#d17-r", tm);
  A.mostrar("#d17-ll", tm + 0.2, 0.3, "opacity:0, scale:0.4"); sfx("monedas", tm + 0.4);
  const NUEVO = { p1: "#dc2626", p2: "#facc15", p3: "#2563eb", p5: "#16a34a" };
  Object.entries(NUEVO).forEach(([p, c], k) => add(`tl.to("#d17-mo-${p}", {attr:{fill:"${c}"}, duration:0.3}, ${r3(tm + 1.0 + k * 0.35)});`));
  add(`tl.to("#d17-mo-p4", {attr:{stroke:"#e5e7eb"}, duration:0.3}, ${r3(tm + 2.4)});`);
  A.lanzarTrozos("d17-br", 14, tm + 1.2, { dy: -200, abre: 300, grav: 300, dur: 1.0, sonido: "monedas" });
}

// ================================================================== 18 · los códigos QR
{
  tar(17);
  const t0 = tIni(17), t1 = tFin(17);
  const X = 980, Y = 280;
  const [mx, my] = P(X, Y, 1, 20, 300);
  T.escena("d18", `<div class="pared" style="background:repeating-linear-gradient(0deg,#d6d3d1 0 60px,#a8a29e 60px 64px)"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#57534e; border-top:8px solid #0a0a0a"></div>
    ${K.qr("d18-qr", { x: 300, y: 260, d: 300, semilla: 9 })}
    <div id="d18-laser" style="position:absolute; left:290px; top:250px; width:330px; height:8px; background:#ef4444; box-shadow:0 0 16px #ef4444; opacity:0"></div>
    ${T.pj("d18-pjw", "d18pj", X, Y, 1, MASCOTA)}
    <div class="tel" id="d18-tel" style="left:${mx - 140}px; top:${my - 300}px"><div class="tel-p" id="d18-p0">${icono("scan-qr-code", { size: 110, color: "#fff", stroke: 2.2 })}</div>
      <div class="tel-p" id="d18-p1" style="background:#7f1d1d; opacity:0">${icono("lock", { size: 90, color: "#fff", stroke: 2.4 })}<b>BLOQUEADA</b><small>GOBIERNO DE LEONIDA</small></div>
      <div class="tel-p" id="d18-p2" style="background:#14532d; opacity:0">${icono("lock-open", { size: 90, color: "#fff", stroke: 2.4 })}<b>PERMITIDA</b></div>
      <div class="tel-p" id="d18-p3" style="background:#312e81; opacity:0">${icono("search", { size: 100, color: "#facc15", stroke: 2.4 })}<b>???</b></div></div>
    ${A.rotulo("d18-r", "EL GRAN MISTERIO", { y: 100, size: 120, color: "#fff" })}`, { fondo: "#d6d3d1" });
  T.cortar("d18", t0, { tipo: "seco" });
  vidaPersonaje("d18pj", t0, t1, 3);
  add(`tl.set("#d18-tel", {opacity:0}, ${r3(t0)});`);
  pose("d18pj", t0 + 1.0, { bI: 60, aI: 70 });
  A.mostrar("#d18-tel", t0 + 1.1, 0.3, "opacity:0, scale:0.5");
  add(`tl.fromTo("#d18-laser", {opacity:1, y:0}, {opacity:1, y:310, duration:0.8, yoyo:true, repeat:3, ease:"sine.inOut", immediateRender:false}, ${r3(t0 + 1.4)});`);
  add(`tl.to("#d18-laser", {opacity:0, duration:0.2}, ${r3(t0 + 4.6)});`);
  sfx("notificacion", t0 + 4.4);
  const tb = S("Algunos te llevan a una página");
  add(`tl.to("#d18-p1", {opacity:1, duration:0.2}, ${r3(tb + 0.6)});`); sfx("golpe-suave", tb + 0.6);
  pose("d18pj", tb + 0.8, { cejas: 7, boca: BOCA.triste });
  const tf = S("Pero otros funcionan");
  add(`tl.to("#d18-p1", {opacity:0, duration:0.2}, ${r3(tf + 0.2)});`);
  add(`tl.to("#d18-p2", {opacity:1, duration:0.2}, ${r3(tf + 0.3)});`); sfx("monedas", tf + 0.3);
  pose("d18pj", tf + 0.3, { cejas: 0, boca: BOCA.sonrisa });
  const tmi = S("Y uno de ellos es el comienzo");
  add(`tl.to("#d18-p3", {opacity:1, duration:0.2}, ${r3(tmi + 0.4)});`); sfx("subida", tmi + 0.3);
  A.mostrar("#d18-r", tmi + 0.8, 0.3, "opacity:0, scale:1.4");
  pose("d18pj", tmi + 0.8, { cejas: -7, boca: BOCA.oh });
}

// ================================================================== 19 · la cueva submarina
{
  tar(18);
  const t0 = tIni(18), t1 = tOut;
  T.escena("d19a", `${A.cielo("#bae6fd", "#f0f9ff")}${A.agua(700, "#0284c7")}
    <div style="position:absolute; left:820px; top:240px; width:900px; height:520px; background:#57534e; border:10px solid #0a0a0a; border-radius:300px 300px 0 0"></div>
    <div style="position:absolute; left:1080px; top:470px; width:380px; height:300px; background:#020617; border:10px solid #0a0a0a; border-radius:190px 190px 0 0"></div>
    ${T.pj("d19-pjw", "d19pj", 300, 240, 1, MASCOTA)}
    <div class="etq2" id="d19-e" style="left:1110px; top:380px; background:#0e7490">CENTRO DEL MAPA</div>`, { fondo: "#bae6fd" });
  T.cortar("d19a", t0, { tipo: "seco" });
  A.mostrar("#d19-e", t0 + 0.4, 0.3, "opacity:0, y:-20");
  T.andar("d19pj", "d19-pjw", t0 + 0.6, S("Dentro te pones un equipo") - 0.2, { x0: 0, x1: 900, s1: 0.7, y1: -40, sonido: false });
  // bajo el agua: buceador
  const tb = S("Dentro te pones un equipo");
  const E = 0.9;
  const buzo = `${T.pj("d19-bzp", "d19bz", 0, 0, E, MASCOTA)}
    <div class="botella" style="left:${P(0, 0, E, 150, 180)[0]}px; top:${P(0, 0, E, 150, 180)[1]}px"></div>
    <div class="gafas" style="left:${P(0, 0, E, 70, 92)[0]}px; top:${P(0, 0, E, 70, 92)[1]}px"></div>`;
  const rocas = [[0, 0, 1920, 120], [0, 880, 1920, 200]].map(([x, y, ww, h]) => `<div class="roca-c" style="left:${x}px; top:${y}px; width:${ww}px; height:${h}px"></div>`).join("");
  T.escena("d19b", `<div class="agua-cueva"></div>${rocas}
    <div class="cuerda" id="d19-cu" style="left:0; top:620px; width:1920px"></div>
    ${Array.from({ length: 10 }, (_, k) => `<i class="burbuja" id="d19-bu${k}" style="left:${300 + (k * 137) % 1200}px; top:${700 - (k % 3) * 40}px; width:${18 + (k % 4) * 8}px; height:${18 + (k % 4) * 8}px"></i>`).join("")}
    ${w("d19-bzw", 0, 0, `<div class="w" id="d19-bzr" style="left:200px; top:180px; transform-origin:110px 300px">${buzo}</div>`)}
    <div id="d19-det" class="det"><i></i><i></i><i></i></div>
    ${w("d19-tew", 1260, 640, `<div class="tesoro">${icono("gem", { size: 80, color: "#facc15", stroke: 2.4 })}</div>`, " opacity:0")}
    <div class="legend" id="d19-leg">${icono("pocket-knife", { size: 110, color: "#0a0a0a", stroke: 2.2 })}<div><small>OBJETO LEGENDARIO</small><b>CUCHILLO DE EXPLORADOR</b></div></div>`, { fondo: "#082f49" });
  T.cortar("d19b", tb, { tipo: "negro" });
  add(`tl.set("#d19-bzr", {rotation:-75}, ${r3(tb)});`);
  add(`tl.fromTo("#d19-bzw", {y:-200, x:-200}, {y:150, x:200, duration:2.2, ease:"power1.out", immediateRender:false}, ${r3(tb)});`);
  add(`tl.fromTo("#d19-bzr", {y:0}, {y:14, duration:0.9, yoyo:true, repeat:${Math.floor((t1 - tb) / 0.9)}, ease:"sine.inOut", immediateRender:false}, ${r3(tb)});`);
  add(`tl.fromTo(["#d19bz-piernaI"], {rotation:-12}, {rotation:12, svgOrigin:"93 305", duration:0.35, yoyo:true, repeat:${Math.floor((t1 - tb) / 0.35)}, immediateRender:false}, ${r3(tb)});`);
  add(`tl.fromTo(["#d19bz-piernaD"], {rotation:12}, {rotation:-12, svgOrigin:"127 305", duration:0.35, yoyo:true, repeat:${Math.floor((t1 - tb) / 0.35)}, immediateRender:false}, ${r3(tb)});`);
  for (let k = 0; k < 10; k++) add(`tl.fromTo("#d19-bu${k}", {opacity:0, y:0}, {opacity:0.9, y:-600, duration:3, repeat:${Math.floor((t1 - tb) / 3.5)}, repeatDelay:0.5, ease:"none", immediateRender:false}, ${r3(tb + (k % 5) * 0.6)});`);
  add(`tl.set("#d19-cu", {opacity:0}, ${r3(tb)});`);
  // la cuerda guía
  const tc = S("Hay una cuerda que tienes que seguir");
  add(`tl.fromTo("#d19-cu", {opacity:1, clipPath:"inset(0 100% 0 0)"}, {clipPath:"inset(0 0% 0 0)", duration:1.2, ease:"power1.out", immediateRender:false}, ${r3(tc)});`);
  add(`tl.to("#d19-bzw", {x:800, duration:${r3(S("Y con un detector de metales") - tc)}, ease:"none"}, ${r3(tc + 0.4)});`);
  // detector de metales
  const td = S("Y con un detector de metales");
  add(`tl.set("#d19-det", {x:1150, y:420}, ${r3(td)});`);
  add(`tl.fromTo("#d19-det i", {scale:0.3, opacity:1}, {scale:2.2, opacity:0, duration:0.6, stagger:0.2, repeat:4, ease:"power1.out", immediateRender:false}, ${r3(td + 0.3)});`);
  for (let k = 0; k < 5; k++) sfx("notificacion", td + 0.3 + k * 0.5);
  A.mostrar("#d19-tew", td + 2.4, 0.3, "opacity:0, scale:0.3, y:40"); sfx("monedas", td + 2.4);
  const tl0 = S("Incluso objetos legendarios");
  A.mostrar("#d19-leg", tl0 + 0.2, 0.35, "opacity:0, scale:0.5"); sfx("golpe", tl0 + 0.2);
  A.ocultar("#d19-leg", S("Además, la cueva tiene varias"));
  A.ocultar("#d19-tew", S("Además, la cueva tiene varias"));
  // mapa de la cueva: varias entradas y salidas
  const tm = S("Además, la cueva tiene varias");
  T.escena("d19c", `<div style="position:absolute; inset:0; background:#0c4a6e"></div>
    <div style="position:absolute; left:0; right:0; top:0; height:200px; background:#a8a29e; border-bottom:8px solid #0a0a0a"></div>
    <svg class="obj" style="left:240px; top:120px; width:1400px" viewBox="0 0 1400 660">
      <path id="d19-tunel" d="M120 80 L160 300 Q220 480 520 420 Q760 360 860 520 Q980 640 1160 480 L1220 80" fill="none" stroke="#020617" stroke-width="90" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M520 420 L600 80" fill="none" stroke="#020617" stroke-width="70" stroke-linecap="round"/>
      <path id="d19-ruta" d="M120 80 L160 300 Q220 480 520 420 Q760 360 860 520 Q980 640 1160 480 L1220 80" fill="none" stroke="#facc15" stroke-width="12" stroke-dasharray="24 18" stroke-linecap="round"/>
    </svg>
    <div class="etq2" id="d19-en" style="left:290px; top:90px; background:#16a34a">ENTRADA</div>
    <div class="etq2" id="d19-sa" style="left:1330px; top:90px; background:#dc2626">SALIDA</div>
    <div class="etq2" id="d19-ot" style="left:760px; top:90px; background:#2563eb">OTRA SALIDA</div>
    ${A.rotulo("d19-r", "CASI NADIE LA VISITA", { y: 330, size: 110, color: "#fff" })}`, { fondo: "#0c4a6e" });
  T.cortar("d19c", tm, { tipo: "seco" });
  A.mostrar("#d19-en", tm + 0.3, 0.3, "opacity:0, y:-20"); A.mostrar("#d19-ot", tm + 0.9, 0.3, "opacity:0, y:-20"); A.mostrar("#d19-sa", tm + 1.5, 0.3, "opacity:0, y:-20");
  add(`tl.fromTo("#d19-ruta", {strokeDashoffset:2400, opacity:1}, {strokeDashoffset:0, opacity:1, duration:3, ease:"none", immediateRender:false}, ${r3(tm + 0.6)});`);
  A.mostrar("#d19-r", S("Es tan detallada") + 0.3, 0.35, "opacity:0, scale:1.4");
}

// ================================================================== final
A.outro(tOut);
{
  const tq = S("¿Cuál te sorprendió más?");
  T.CAPAS.push(`<div id="coment" data-layout-ignore>${icono("message-circle", { size: 64, color: "#0a0a0a", stroke: 2.6 })} ¿CUÁL TE SORPRENDIÓ MÁS?</div>`);
  add(`tl.fromTo("#coment", {opacity:0, y:40}, {opacity:1, y:0, duration:0.3, ease:"back.out(2)", immediateRender:false}, ${r3(tq)});`);
  add(`tl.to("#coment", {opacity:0, duration:0.25}, ${r3(S("Síguenos para más"))});`);
}

T.escribirTerror({
  css: A.CSS + A.CSS2 + B.CSS + K.CSS + `
#coment { position:absolute; left:190px; top:690px; display:flex; align-items:center; gap:18px; padding:16px 40px; border-radius:60px; background:#fff; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:58px; opacity:0; z-index:35; box-shadow:0 10px 0 rgba(0,0,0,.3); }
.caja-ic { display:flex; flex-direction:column; align-items:center; gap:10px; background:#fff; border:8px solid #0a0a0a; border-radius:30px; padding:24px 30px; box-shadow:0 10px 0 rgba(0,0,0,.25); }
.caja-ic b { font-family:"Anton", sans-serif; font-weight:400; font-size:46px; color:#0a0a0a; }
#intro-ics { position:absolute; left:1650px; top:90px; display:flex; flex-direction:column; gap:18px; z-index:30; }
#intro-ics .caja-ic { opacity:0; padding:10px 18px; }
#intro-ics .caja-ic b { font-size:32px; }
.etq2 { position:absolute; padding:8px 24px; border-radius:30px; background:#16a34a; border:6px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:44px; opacity:0; white-space:nowrap; }
.etq-c { position:absolute; padding:6px 20px; border-radius:24px; border:6px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:40px; white-space:nowrap; }
.total { position:absolute; left:1300px; top:130px; padding:10px 28px; border-radius:24px; background:#0f172a; border:7px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:54px; opacity:0; }
.total b { color:#f87171; font-weight:400; }
.ficha3 { position:absolute; left:1100px; top:170px; display:flex; align-items:center; gap:20px; padding:20px 30px; border-radius:24px; background:#fff; border:8px solid #0a0a0a; opacity:0; box-shadow:0 10px 0 rgba(0,0,0,.3); }
.ficha3 small { display:block; font-family:"Anton", sans-serif; font-size:30px; color:#64748b; }
.ficha3 b { display:block; font-family:"Anton", sans-serif; font-weight:400; font-size:52px; color:#0a0a0a; }
.asiento { position:absolute; top:560px; width:220px; height:200px; background:#2563eb; border:8px solid #0a0a0a; border-radius:30px 30px 10px 10px; }
.cartel-m { position:absolute; left:640px; top:220px; display:flex; align-items:center; gap:16px; padding:14px 34px; border-radius:16px; background:#1d4ed8; border:8px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:60px; }
.bolsa { padding:10px; border-radius:16px; background:#fde68a; border:6px solid #0a0a0a; }
.roca { position:absolute; border-radius:46% 54% 40% 60%; background:#a8a29e; border:6px solid #0a0a0a; }
.sirena { position:absolute; left:150px; top:-26px; width:110px; height:30px; display:flex; border:5px solid #0a0a0a; border-radius:10px 10px 0 0; overflow:hidden; }
.sirena i { flex:1; } .sirena i:nth-child(1) { background:#ef4444; } .sirena i:nth-child(2) { background:#3b82f6; }
.pol { position:absolute; left:120px; top:80px; font-family:"Anton", sans-serif; font-size:40px; color:#1e3a8a; }
.estante { position:absolute; top:260px; width:340px; height:500px; background:#a16207; border:8px solid #0a0a0a; }
.estante div { position:absolute; left:0; right:0; height:90px; border-bottom:8px solid #0a0a0a; }
.estante div i { position:absolute; bottom:0; width:44px; height:70px; border:4px solid #0a0a0a; border-radius:8px; }
.vitrina { position:absolute; top:520px; width:190px; height:240px; display:flex; align-items:flex-start; justify-content:center; padding-top:30px; background:rgba(186,230,253,.25); border:8px solid #0a0a0a; border-radius:12px; }
.bandana { position:absolute; width:144px; height:52px; border-radius:16px 16px 70px 70px; background:#dc2626; border:6px solid #0a0a0a; background-image:radial-gradient(circle, #fff 0 5px, transparent 6px); background-size:28px 28px; opacity:0; }
.nube-sub { position:absolute; left:1320px; top:40px; opacity:0; filter:drop-shadow(0 8px 0 #0a0a0a); }
.flechas { position:absolute; left:1375px; top:210px; width:60px; height:150px; opacity:0; }
.flechas i { position:absolute; left:0; }
.manillar { position:absolute; left:360px; top:820px; width:1200px; height:260px; }
.manillar b { position:absolute; left:40px; right:40px; top:60px; height:40px; background:#1f2937; border:8px solid #0a0a0a; border-radius:20px; }
.manillar i { position:absolute; top:30px; width:180px; height:100px; background:#0a0a0a; border-radius:40px; }
.manillar .pu1 { left:0; } .manillar .pu2 { right:0; }
.movil-g { position:absolute; left:780px; top:1100px; width:320px; height:520px; border-radius:44px; background:#0a0a0a; border:8px solid #374151; }
.movil-g div { position:absolute; inset:18px; border-radius:30px; background:linear-gradient(180deg,#22c55e,#0ea5e9); display:flex; align-items:center; justify-content:center; }
.parabrisas { position:absolute; left:0; right:0; top:0; height:540px; border:30px solid #111827; border-bottom:none; border-radius:0 0 30px 30px; }
.salpi { position:absolute; left:0; right:0; top:540px; bottom:0; background:#1f2937; border-top:10px solid #0a0a0a; }
.salpi .rel1, .salpi .rel2 { position:absolute; top:40px; width:140px; height:140px; border-radius:50%; background:#0f172a; border:8px solid #475569; }
.salpi .rel1 { left:700px; } .salpi .rel2 { left:870px; }
.salpi .radio { position:absolute; left:1150px; top:60px; width:220px; height:110px; border-radius:14px; background:#0f172a; border:6px solid #475569; }
.volante { position:absolute; left:560px; top:640px; width:560px; height:560px; border-radius:50%; border:44px solid #111827; box-shadow:0 0 0 8px #0a0a0a, inset 0 0 0 8px #0a0a0a; }
.volante i { position:absolute; left:50%; top:50%; width:150px; height:150px; margin:-75px; border-radius:50%; background:#111827; }
.volante b { position:absolute; left:0; right:0; top:50%; height:40px; margin-top:-20px; background:#111827; }
.mano { position:absolute; top:60px; width:110px; height:110px; border-radius:50%; background:#f2c7a5; border:7px solid #0a0a0a; }
.mano.m1 { left:-60px; } .mano.m2 { right:-60px; }
.intermit { position:absolute; width:40px; height:40px; border-radius:50%; background:#fbbf24; box-shadow:0 0 40px 20px rgba(251,191,36,.8); opacity:0; }
.puerta-v { position:absolute; left:460px; top:200px; width:800px; height:560px; background:#b91c1c; border:10px solid #0a0a0a; border-radius:40px 120px 20px 20px; overflow:hidden; }
.puerta-v .cristal { position:absolute; left:60px; top:40px; width:640px; height:230px; background:#bae6fd; border:8px solid #0a0a0a; border-radius:20px 90px 10px 10px; }
.manivela { position:absolute; left:1100px; top:540px; width:24px; height:24px; }
.manivela i { position:absolute; left:-26px; top:-26px; width:76px; height:76px; border-radius:50%; background:#d1d5db; border:7px solid #0a0a0a; }
.manivela b { position:absolute; left:6px; top:0; width:140px; height:26px; background:#9ca3af; border:6px solid #0a0a0a; border-radius:12px; }
.capo { position:absolute; left:360px; top:210px; width:840px; height:440px; background:#ef4444; border:10px solid #0a0a0a; border-radius:30px; }
.tel { position:absolute; width:280px; height:440px; border-radius:40px; background:#0a0a0a; border:8px solid #374151; padding:16px; }
.tel-p { position:absolute; inset:16px; border-radius:28px; background:#0f172a; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; text-align:center; }
.tel-p b { font-family:"Anton", sans-serif; font-weight:400; font-size:42px; color:#fff; }
.tel-p small { font-family:"Anton", sans-serif; font-size:28px; color:#fecaca; padding:0 10px; }
.roca-c { position:absolute; background:#292524; border:8px solid #0a0a0a; border-radius:60px; }
.botella { position:absolute; width:46px; height:110px; margin-left:-6px; background:#facc15; border:6px solid #0a0a0a; border-radius:22px; }
.gafas { position:absolute; width:80px; height:40px; background:rgba(34,211,238,.55); border:6px solid #0a0a0a; border-radius:18px; }
.det { position:absolute; left:0; top:0; width:20px; height:20px; }
.det i { position:absolute; left:-40px; top:-40px; width:100px; height:100px; border-radius:50%; border:6px solid #facc15; opacity:0; }
.tesoro { padding:16px; border-radius:20px; background:#78350f; border:8px solid #0a0a0a; }
.legend { position:absolute; left:400px; top:170px; display:flex; align-items:center; gap:22px; padding:22px 34px; border-radius:26px; background:linear-gradient(135deg,#fde68a,#f59e0b); border:8px solid #0a0a0a; opacity:0; box-shadow:0 0 50px rgba(250,204,21,.7); }
.legend small { display:block; font-family:"Anton", sans-serif; font-size:32px; color:#7c2d12; }
.legend b { display:block; font-family:"Anton", sans-serif; font-weight:400; font-size:56px; color:#0a0a0a; }
`,
  clave: ["GTA", "6", "diecinueve", "peajes", "peaje", "dólares", "robas", "puentes", "barco", "operarios", "botón", "alarma", "autobús", "billete", "pasajeros", "trenes", "metro", "ferry",
    "cincuenta", "coche", "restaurantes", "excavadora", "pala", "buldócer", "policía", "construcción", "grúa", "contenedores", "cámaras", "grabaciones", "joyería", "nube", "máscara", "pañuelo",
    "primera", "persona", "fallo", "luces", "motor", "maletero", "ventanillas", "manivela", "capó", "piezas", "QR", "censurada", "Leonida", "misterio", "cueva", "buceo", "cuerda", "detector",
    "tesoros", "legendarios", "cuchillo", "comentarios"],
});
