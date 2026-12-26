// Largo 06 · 18 datos curiosos de la historia de PlayStation (1920×1080, ~8 min).
// Datos: prensa especializada (VGC, TechRadar, Kotaku, Gematsu), Sony (ventas), Heritage Auctions (prototipo).
// Arte propio: consolas y mandos genéricos dibujados por nosotros, sin logos de Sony ni de Nintendo.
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
const TOTAL = 18;
const NUM = ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho"];
const D = [
  ["El chip secreto", "cpu", "#93c5fd", "A finales de los años ochenta"],
  ["La Play Station de Nintendo", "disc-3", "#c4b5fd", "Después, Sony y Nintendo"],
  ["La traición", "swords", "#fca5a5", "Pero al día siguiente"],
  ["La venganza", "flame", "#fdba74", "Ken Kutaragi convenció"],
  ["El prototipo perdido", "package", "#fde68a", "De aquella Play Station de Nintendo"],
  ["El gran estreno", "rocket", "#a5f3fc", "La primera PlayStation salió"],
  ["El discurso más corto", "mic", "#fecaca", "En 1995, en una feria"],
  ["Botones con significado", "gamepad-2", "#bbf7d0", "Los símbolos de los botones"],
  ["Los discos negros", "disc-3", "#cbd5e1", "Los juegos de la primera PlayStation venían"],
  ["La primera en 100 millones", "trophy", "#facc15", "La primera PlayStation fue un éxito"],
  ["Consola y DVD", "film", "#93c5fd", "En el año 2000 llegó"],
  ["La más vendida", "trending-up", "#86efac", "La PlayStation 2 vendió"],
  ["El precio que nadie olvidó", "badge-dollar-sign", "#fca5a5", "En 2006 llegó la PlayStation 3"],
  ["El superordenador", "server", "#a5b4fc", "El procesador de la PlayStation 3 era"],
  ["PlayStation en el bolsillo", "smartphone", "#f0abfc", "En 2004, Sony lanzó"],
  ["La revancha", "rotate-ccw", "#7dd3fc", "En 2013 llegó la PlayStation 4"],
  ["La consola que nadie encontraba", "search", "#e2e8f0", "La PlayStation 5 salió"],
  ["La cifra de locos", "sparkles", "#facc15", "Y llegamos al último dato"],
];
const tTar = (k) => S(`Dato número ${NUM[k]}:`);
const tIni = (k) => S(D[k][3]);
const tOut = S("Y estos fueron dieciocho");
const tFin = (k) => (k + 1 < D.length ? tTar(k + 1) : tOut);
const tar = (k) => A.tarjeta(k + 1, D[k][0], tTar(k), { color: D[k][2], icono: D[k][1] });
const { w, caja } = P;
const KEN = { camiseta: "#f8fafc", pantalon: "#1e293b", pelo: "#1c1917" };
const JEFE = { camiseta: "#1e3a8a", pantalon: "#0f172a", pelo: "#a8a29e" };
const DIRECTIVO = { camiseta: "#0f172a", pantalon: "#0f172a", pelo: "#78350f" };
const PUB = [{ camiseta: "#ef4444", pantalon: "#1e293b", pelo: "#0a0a0a" }, { camiseta: "#22c55e", pantalon: "#334155", pelo: "#78350f", melena: true }, { camiseta: "#f59e0b", pantalon: "#1f2937", pelo: "#1c1917" }];
const REPOSO = { bI: 0, bD: 0, aI: 0, aD: 0, cejas: 0, boca: BOCA.sonrisa };
const HABLA = { bD: -95, aD: -25, boca: BOCA.abierta };
const BRAZOS_ARRIBA = { bI: 150, bD: -150, aI: -30, aD: 30, boca: BOCA.abierta };
const TRISTE = { bI: 25, bD: -25, aI: -150, aD: 150, cejas: 8, boca: BOCA.triste };
const salon = (c1 = "#1e3a8a", c2 = "#3b82f6") => `<div class="cielo" style="background:linear-gradient(180deg,${c1},${c2})"></div><div class="papel"></div><div class="tit-rayos" style="opacity:.06"></div><div class="tarima"></div>`;

T.CAPAS.push(A.PROG);
// ------------------------------------------------------------------ intro
A.intro("18 datos de PlayStation", "nació por una traición", tTar(0));
{
  const t = S("Pero casi nadie sabe");
  const ics = [["swords", "TRAICIÓN", t + 1.6], ["gamepad-2", "CONSOLAS", t + 3.4], ["trophy", "RÉCORDS", S("Hoy te traigo") + 1.0]];
  T.CAPAS.push(`<div id="intro-ics" data-layout-ignore>${ics.map(([ic, tx], k) => `<div class="caja-ic" id="iic${k}">${icono(ic, { size: 70, color: "#0a0a0a", stroke: 2.4 })}<b>${tx}</b></div>`).join("")}</div>`);
  ics.forEach(([, , tk], k) => { A.mostrar(`#iic${k}`, tk, 0.3, "opacity:0, y:-40, scale:0.6"); sfx("pop", tk); });
  A.ocultar("#intro-ics", S("Y quédate hasta el final"));
}
D.forEach(([tit], k) => A.marcador(k + 1, TOTAL, tit, tIni(k), tFin(k)));
A.presentador(tIni(0) - 0.2, tOut);

// ================================================================== 1 · el chip secreto
{
  tar(0);
  const t0 = tIni(0), t1 = tFin(0);
  T.escena("d1", `${salon("#0f172a", "#1e3a8a")}<div class="suelo" style="top:800px; background:#0f172a"></div>
    <div class="mesa-t"></div>
    ${T.pj("d1-kw", "d1k", 260, 320, 1, KEN)}
    <svg class="chip" id="d1-ch" viewBox="0 0 300 300"><rect x="60" y="60" width="180" height="180" rx="14" fill="#1f2937" stroke="#0a0a0a" stroke-width="8"/>
      ${Array.from({ length: 6 }, (_, k) => `<rect x="${78 + k * 26}" y="20" width="14" height="40" fill="#facc15" stroke="#0a0a0a" stroke-width="4"/><rect x="${78 + k * 26}" y="240" width="14" height="40" fill="#facc15" stroke="#0a0a0a" stroke-width="4"/>`).join("")}
      <text x="150" y="168" text-anchor="middle" font-family="Anton" font-size="60" fill="#facc15">♪</text></svg>
    ${P.caja("d1-c1", "handshake", "SONY + NINTENDO<br>SOCIOS", 1180, 130, { size: 80, fondo: "#e0f2fe" })}
    ${P.caja("d1-c2", "volume-2", "CHIP DE SONIDO", 1180, 130, { size: 80, fondo: "#fde68a" })}
    ${P.caja("d1-c3", "eye-off", "A ESCONDIDAS DE<br>SUS JEFES", 1180, 460, { size: 80, fondo: "#fecaca" })}
    ${A.rotulo("d1-r", "EL PADRE DE PLAYSTATION", { y: 170, size: 100, color: "#facc15" })}`, { fondo: "#0f172a" });
  T.cortar("d1", t0, { tipo: "seco" });
  vidaPersonaje("d1k", t0, t1, 2);
  A.mostrar("#d1-c1", t0 + 0.4, 0.3, "opacity:0, scale:0.4"); sfx("pop", t0 + 0.4);
  const ti = S("Un ingeniero de Sony");
  A.ocultar("#d1-c1", ti);
  add(`tl.fromTo("#d1-ch", {opacity:0, scale:0.3, rotation:-30}, {opacity:1, scale:1, rotation:0, duration:0.45, ease:"back.out(2)", immediateRender:false}, ${r3(ti + 1.2)});`); sfx("golpe-suave", ti + 1.2);
  A.mostrar("#d1-c2", ti + 2.4, 0.3, "opacity:0, x:80"); sfx("pop", ti + 2.4);
  pose("d1k", ti + 1.2, HABLA);
  const te = S("Y lo hizo casi a escondidas");
  A.mostrar("#d1-c3", te + 0.8, 0.3, "opacity:0, x:80"); sfx("pop", te + 0.8);
  pose("d1k", te, { bI: 150, aI: -40, cejas: -4, boca: BOCA.oh }); // dedo a la boca
  const tp = S("Ese ingeniero acabaría");
  add(`tl.to(["#d1-c2","#d1-c3","#d1-ch"], {opacity:0, duration:0.25}, ${r3(tp)});`);
  A.mostrar("#d1-r", tp + 1.2, 0.35, "opacity:0, scale:1.4"); sfx("golpe", tp + 1.2);
  pose("d1k", tp + 1.2, BRAZOS_ARRIBA);
}

// ================================================================== 2 · la Play Station de Nintendo
{
  tar(1);
  const t0 = tIni(1), t1 = tFin(1);
  T.escena("d2", `${salon("#312e81", "#6d28d9")}
    ${P.consola("d2-co", "gris", { x: 300, y: 380, w: 560 })}
    <div class="cartucho" id="d2-ca"></div>
    ${P.disco("d2-di", { x: 1080, y: 300, d: 360 })}
    ${A.rotulo("d2-r", "PLAY STATION", { y: 170, size: 140, color: "#fff" })}
    ${P.caja("d2-c1", "calendar", "JUNIO 1991<br>GRAN FERIA EN EE. UU.", 90, 210, { size: 56, fondo: "#fde68a" })}`, { fondo: "#312e81" });
  T.cortar("d2", t0, { tipo: "seco" });
  A.mostrar("#d2-co", t0 + 0.3, 0.35, "opacity:0, y:100");
  const tc = S("Era un lector de discos");
  add(`tl.fromTo("#d2-ca", {opacity:0, y:-300}, {opacity:1, y:0, duration:0.4, ease:"bounce.out", immediateRender:false}, ${r3(tc + 2.2)});`); sfx("golpe-suave", tc + 2.2);
  add(`tl.fromTo("#d2-di", {opacity:0, x:400, rotation:-180}, {opacity:1, x:0, rotation:0, duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(tc + 1.2)});`); sfx("whoosh", tc + 1.2);
  add(`tl.to("#d2-di", {rotation:720, duration:4, ease:"none"}, ${r3(tc + 1.8)});`);
  const tn = S("Y su nombre era Play Station");
  A.mostrar("#d2-r", tn + 0.8, 0.35, "opacity:0, scale:1.4"); sfx("golpe", tn + 0.8);
  A.mostrar("#d2-c1", S("En junio de 1991"), 0.3, "opacity:0, y:60"); sfx("pop", S("En junio de 1991"));
}

// ================================================================== 3 · la traición
{
  tar(2);
  const t0 = tIni(2), t1 = tFin(2);
  T.escena("d3", `${salon("#7f1d1d", "#b91c1c")}<div class="escenario"></div>
    ${PUB.map((c, k) => T.pj(`d3-p${k}w`, `d3p${k}`, 900 + k * 220, 460, 0.8, c)).join("")}
    ${T.pj("d3-kw", "d3k", 260, 300, 1, KEN)}
    <div class="anuncio" id="d3-an"><b>NUEVO SOCIO</b><span>PHILIPS</span></div>
    ${A.rotulo("d3-r", "¡AL DÍA SIGUIENTE!", { y: 90, size: 120, color: "#fde68a" })}
    ${A.rotulo("d3-r2", "HUMILLACIÓN", { y: 90, size: 150, color: "#fff" })}`, { fondo: "#7f1d1d" });
  T.cortar("d3", t0, { tipo: "seco" });
  PUB.forEach((_, k) => vidaPersonaje(`d3p${k}`, t0, t1, k + 4));
  vidaPersonaje("d3k", t0, t1, 1);
  A.mostrar("#d3-r", t0 + 0.2, 0.3, "opacity:0, y:-30");
  const tn = S("Nintendo anunció que ya no");
  A.ocultar("#d3-r", tn);
  A.mostrar("#d3-an", tn + 2.6, 0.35, "opacity:0, scale:0.4"); sfx("golpe", tn + 2.6);
  PUB.forEach((_, k) => pose(`d3p${k}`, tn + 2.8, { bI: 150, aI: -30, boca: BOCA.oh, cejas: -6 }));
  const ts = S("Sony se enteró");
  pose("d3k", ts + 0.4, { cejas: -8, boca: BOCA.oh, bI: 150, bD: -150, aI: -120, aD: 120 });
  const th = S("Fue una humillación");
  A.ocultar("#d3-an", th);
  A.mostrar("#d3-r2", th + 0.5, 0.35, "opacity:0, scale:1.6"); sfx("impacto", th + 0.5);
  pose("d3k", th + 0.5, TRISTE);
  PUB.forEach((_, k) => pose(`d3p${k}`, th + 0.6, { bI: 0, aI: 0, boca: BOCA.abierta }));
}

// ================================================================== 4 · la venganza
{
  tar(3);
  const t0 = tIni(3), t1 = tFin(3);
  T.escena("d4", `${salon("#7c2d12", "#ea580c")}<div class="suelo" style="top:800px; background:#431407"></div>
    <div class="despacho"></div>
    ${T.pj("d4-kw", "d4k", 360, 320, 1, KEN)}${T.pj("d4-jw", "d4j", 1000, 320, 1, JEFE, { espejo: true })}
    ${B.bocadillo("d4-b1", "¡NO NOS RENDIMOS!", { x: 340, y: 160, w: 520, size: 54 })}
    ${P.consola("d4-co", "gris", { x: 1260, y: 300, w: 520, etiqueta: "PROPIA" })}
    ${A.rotulo("d4-r", "¡SIN NINTENDO!", { y: 90, size: 130, color: "#fff" })}`, { fondo: "#7c2d12" });
  T.cortar("d4", t0, { tipo: "seco" });
  vidaPersonaje("d4k", t0, t1, 2); vidaPersonaje("d4j", t0, t1, 6);
  pose("d4k", t0 + 0.4, HABLA);
  B.decir("d4-b1", t0 + 0.6, S("En lugar de abandonar"));
  const tl = S("En lugar de abandonar");
  pose("d4j", tl, { bD: -150, aD: -30, boca: BOCA.abierta });
  A.mostrar("#d4-co", tl + 1.2, 0.35, "opacity:0, scale:0.4, y:80"); sfx("golpe-suave", tl + 1.2);
  A.mostrar("#d4-r", tl + 2.6, 0.35, "opacity:0, scale:1.4"); sfx("golpe", tl + 2.6);
  pose("d4k", S("Y así, de una traición"), BRAZOS_ARRIBA);
}

// ================================================================== 5 · el prototipo perdido
{
  tar(4);
  const t0 = tIni(4), t1 = tFin(4);
  T.escena("d5", `${salon("#78350f", "#d97706")}<div class="suelo" style="top:820px; background:#451a03"></div>
    <div class="caja-c" id="d5-cc"><i class="tapa" id="d5-ta"></i></div>
    ${P.consola("d5-co", "gris", { x: 680, y: 380, w: 520 })}
    <div class="martillo" id="d5-ma">${icono("gavel", { size: 200, color: "#0a0a0a", stroke: 2.2 })}</div>
    ${P.numero("d5-n", "0 $", { y: 120, size: 200, color: "#facc15" })}
    ${P.caja("d5-c1", "factory", "≈ 200<br>PROTOTIPOS", 1300, 200, { size: 80 })}
    ${P.caja("d5-c2", "search-x", "¿TODOS<br>DESAPARECIDOS?", 1300, 200, { size: 80, fondo: "#fecaca" })}`, { fondo: "#78350f" });
  T.cortar("d5", t0, { tipo: "seco" });
  A.mostrar("#d5-c1", t0 + 1.0, 0.3, "opacity:0, scale:0.4"); sfx("pop", t0 + 1.0);
  const td = S("Durante años se pensó");
  A.ocultar("#d5-c1", td);
  A.mostrar("#d5-c2", td + 0.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", td + 0.2);
  const ta = S("Pero uno apareció en una caja");
  A.ocultar("#d5-c2", ta);
  A.mostrar("#d5-cc", ta, 0.35, "opacity:0, y:100");
  add(`tl.to("#d5-ta", {rotation:-110, transformOrigin:"0% 100%", duration:0.4}, ${r3(ta + 1.0)});`);
  add(`tl.fromTo("#d5-co", {opacity:0, y:180, scale:0.6}, {opacity:1, y:0, scale:1, duration:0.5, ease:"back.out(2)", immediateRender:false}, ${r3(ta + 1.3)});`); sfx("monedas", ta + 1.4);
  const ts = S("En 2020 se subastó");
  A.mostrar("#d5-n", ts + 0.4, 0.3, "opacity:0, scale:0.6");
  P.contar("d5-n", 0, 360000, ts + 0.5, ts + 2.7, (v) => `${P.mil(v)} $`);
  add(`tl.fromTo("#d5-ma", {opacity:0, rotation:-40}, {opacity:1, rotation:20, duration:0.25, ease:"power4.in", immediateRender:false}, ${r3(ts + 2.6)});`); sfx("golpe", ts + 2.85);
}

// ================================================================== 6 · el gran estreno
{
  tar(5);
  const t0 = tIni(5), t1 = tFin(5);
  T.escena("d6", `${salon("#0e7490", "#22d3ee")}
    ${P.consola("d6-co", "gris", { x: 640, y: 330, w: 640, etiqueta: "3 DIC 1994 · JAPÓN" })}
    <div class="cartucho" id="d6-ca" style="left:260px; top:300px"></div>
    ${P.disco("d6-di", { x: 1350, y: 260, d: 320 })}
    ${P.caja("d6-c1", "badge-dollar-sign", "MÁS BARATOS", 140, 600, { size: 80, fondo: "#bbf7d0" })}${P.caja("d6-c2", "hard-drive", "MÁS ESPACIO", 1330, 640, { size: 80, fondo: "#e0f2fe" })}
    <div class="estudios" id="d6-es">${Array.from({ length: 6 }, (_, k) => `<i id="d6-e${k}">${icono("building-2", { size: 70, color: "#0a0a0a", stroke: 2.4 })}</i>`).join("")}</div>`, { fondo: "#0e7490" });
  T.cortar("d6", t0, { tipo: "seco" });
  A.mostrar("#d6-co", t0 + 0.2, 0.4, "opacity:0, scale:0.5"); sfx("golpe", t0 + 0.2);
  const tu = S("Usaba discos CD");
  add(`tl.fromTo("#d6-ca", {opacity:0}, {opacity:1, duration:0.3, immediateRender:false}, ${r3(tu + 0.6)});`);
  add(`tl.to("#d6-ca", {opacity:0.25, scale:0.8, duration:0.3}, ${r3(tu + 1.6)});`);
  A.mostrar("#d6-di", tu + 1.4, 0.35, "opacity:0, scale:0.4"); sfx("pop", tu + 1.4);
  A.mostrar("#d6-c1", tu + 2.6, 0.3, "opacity:0, y:60"); A.mostrar("#d6-c2", tu + 3.8, 0.3, "opacity:0, y:60"); sfx("pop", tu + 2.6); sfx("pop", tu + 3.8);
  const te = S("Y eso convenció a muchos");
  add(`tl.to(["#d6-c1","#d6-c2","#d6-ca"], {opacity:0, duration:0.25}, ${r3(te)});`);
  Array.from({ length: 6 }).forEach((_, k) => { A.mostrar(`#d6-e${k}`, te + 0.6 + k * 0.25, 0.25, "opacity:0, y:-60"); });
  sfx("pop", te + 0.6);
}

// ================================================================== 7 · el discurso más corto
{
  tar(6);
  const t0 = tIni(6), t1 = tFin(6);
  T.escena("d7", `<div class="cielo" style="background:radial-gradient(circle at 50% 30%,#334155,#020617)"></div><div class="foco"></div><div class="escenario"></div>
    ${T.pj("d7-sw", "d7s", 850, 300, 1, DIRECTIVO)}
    <div class="atril"></div>
    ${PUB.concat(PUB).slice(0, 4).map((c, k) => T.pj(`d7-p${k}w`, `d7p${k}`, [20, 200, 1260, 1420][k], 700, 0.75, c)).join("")}
    ${P.caja("d7-c1", "tag", "LA RIVAL<br>399 $", 1400, 160, { size: 80, fondo: "#e2e8f0" })}
    ${P.numero("d7-n", "299 $", { y: 120, size: 230, color: "#facc15" })}
    ${A.rotulo("d7-r", "¡100 $ MENOS!", { y: 390, size: 120, color: "#fff" })}`, { fondo: "#020617" });
  T.cortar("d7", t0, { tipo: "seco" });
  A.mostrar("#d7-c1", S("Sega acababa de anunciar") + 1.6, 0.3, "opacity:0, scale:0.4"); sfx("pop", S("Sega acababa de anunciar") + 1.6);
  const ts = S("Entonces subió al escenario");
  A.ocultar("#d7-c1", ts);
  T.andar("d7s", "d7-sw", ts, ts + 1.6, { x0: -700, x1: 0, sonido: false });
  const td = S("Dijo una sola cifra");
  pose("d7s", td + 1.0, HABLA);
  A.mostrar("#d7-n", td + 1.2, 0.3, "opacity:0, scale:2"); sfx("golpe", td + 1.2);
  const tf = S("Y se fue del escenario");
  pose("d7s", tf, REPOSO);
  T.andar("d7s", "d7-sw", tf + 0.1, tf + 1.4, { x0: 0, x1: 1100, sonido: false });
  const tl = S("El público se volvió loco");
  PUB.concat(PUB).slice(0, 4).forEach((_, k) => { pose(`d7p${k}`, tl + 0.1 + k * 0.05, BRAZOS_ARRIBA); add(`tl.fromTo("#d7-p${k}w", {y:0}, {y:-30, duration:0.2, yoyo:true, repeat:9, immediateRender:false}, ${r3(tl + 0.1 + k * 0.05)});`); });
  sfx("impacto", tl + 0.1);
  A.mostrar("#d7-r", tl + 1.4, 0.35, "opacity:0, scale:1.4");
}

// ================================================================== 8 · los botones con significado
{
  tar(7);
  const t0 = tIni(7), t1 = tFin(7);
  T.escena("d8", `${salon("#14532d", "#22c55e")}
    ${P.mando("d8-m", { x: 220, y: 300, w: 760 })}
    ${P.caja("d8-c0", "user", "TEIYU GOTO<br>EL DISEÑADOR", 1200, 130, { size: 80 })}
    ${P.caja("d8-c1", "eye", "△ PUNTO DE VISTA", 1150, 160, { size: 80, fondo: "#bbf7d0" })}
    ${P.caja("d8-c2", "file-text", "□ HOJA / MENÚ", 1150, 400, { size: 80, fondo: "#fbcfe8" })}
    ${P.caja("d8-c3", "check", "○ SÍ  ·  ✕ NO", 1150, 640, { size: 80, fondo: "#fecaca" })}`, { fondo: "#14532d" });
  T.cortar("d8", t0, { tipo: "seco" });
  A.mostrar("#d8-m", t0 + 0.2, 0.4, "opacity:0, scale:0.6, rotation:-10");
  A.mostrar("#d8-c0", t0 + 1.0, 0.3, "opacity:0, x:80"); sfx("pop", t0 + 1.0);
  const tt = S("El triángulo representa");
  A.ocultar("#d8-c0", tt);
  const brillo = (sel, t) => add(`tl.fromTo("${sel}", {scale:1}, {scale:1.5, transformOrigin:"50% 50%", duration:0.25, yoyo:true, repeat:3, immediateRender:false}, ${r3(t)});`);
  brillo("#d8-m-tri", tt); A.mostrar("#d8-c1", tt + 0.3, 0.3, "opacity:0, x:80"); sfx("pop", tt + 0.3);
  const tc = S("El cuadrado representa");
  brillo("#d8-m-cua", tc); A.mostrar("#d8-c2", tc + 0.3, 0.3, "opacity:0, x:80"); sfx("pop", tc + 0.3);
  const tx = S("Y el círculo y la equis");
  brillo("#d8-m-cir", tx); brillo("#d8-m-x", tx + 0.8); A.mostrar("#d8-c3", tx + 0.3, 0.3, "opacity:0, x:80"); sfx("pop", tx + 0.3);
}

// ================================================================== 9 · los discos negros
{
  tar(8);
  const t0 = tIni(8), t1 = tFin(8);
  T.escena("d9", `${salon("#1f2937", "#4b5563")}
    ${P.disco("d9-mu", { x: 340, y: 260, d: 440, etiqueta: "MÚSICA" })}
    ${P.disco("d9-ju", { x: 1140, y: 260, d: 440, negro: true, etiqueta: "JUEGO" })}
    ${A.senal("d9-se", { x: 1300, y: 90, ic: "arrow-down", size: 140 })}
    ${A.rotulo("d9-r", "¡SE NOTABA A SIMPLE VISTA!", { y: 170, size: 100, color: "#facc15" })}`, { fondo: "#1f2937" });
  T.cortar("d9", t0, { tipo: "seco" });
  A.mostrar("#d9-ju", t0 + 0.3, 0.4, "opacity:0, scale:0.4, rotation:-180"); sfx("whoosh", t0 + 0.3);
  add(`tl.to("#d9-ju", {rotation:540, duration:${r3(t1 - t0 - 1)}, ease:"none"}, ${r3(t0 + 0.8)});`);
  A.mostrar("#d9-se", t0 + 1.6, 0.3, "opacity:0, y:-60");
  const ts = S("Así se diferenciaban");
  A.mostrar("#d9-mu", ts + 0.2, 0.4, "opacity:0, scale:0.4, rotation:180"); sfx("whoosh", ts + 0.2);
  A.mostrar("#d9-r", ts + 1.6, 0.3, "opacity:0, y:40"); sfx("golpe-suave", ts + 1.6);
}

// ================================================================== 10 · la primera en llegar a cien millones
{
  tar(9);
  const t0 = tIni(9), t1 = tFin(9);
  T.escena("d10", `${salon("#713f12", "#ca8a04")}
    ${P.consola("d10-co", "gris", { x: 700, y: 380, w: 520 })}
    ${P.numero("d10-n", "0", { y: 220, size: 220, color: "#fff" })}
    ${A.rotulo("d10-r", "PRIMERA CONSOLA EN SUPERAR<br>LOS 100 MILLONES", { y: 520, size: 84, color: "#fef08a" })}
    ${P.caja("d10-c1", "car-front", "JUEGO MÁS VENDIDO:<br>GRAN TURISMO", 560, 200, { size: 90, fondo: "#fde68a" })}
    ${P.numero("d10-n2", "+10 MILLONES", { y: 560, size: 130, color: "#fff" })}`, { fondo: "#713f12" });
  T.cortar("d10", t0, { tipo: "seco" });
  const tp = S("Fue la primera consola de la historia");
  A.mostrar("#d10-co", t0 + 0.3, 0.35, "opacity:0, y:120, scale:0.7"); sfx("pop", t0 + 0.3);
  A.ocultar("#d10-co", tp - 0.1);
  A.mostrar("#d10-n", tp, 0.3, "opacity:0, scale:0.6");
  P.contar("d10-n", 0, 100000000, tp + 0.2, tp + 3.0, (v) => P.mil(v));
  A.mostrar("#d10-r", tp + 2.8, 0.35, "opacity:0, y:40"); sfx("golpe", tp + 3.0);
  const tg = S("Y su juego más vendido");
  add(`tl.to(["#d10-n","#d10-r"], {opacity:0, duration:0.25}, ${r3(tg)});`);
  A.mostrar("#d10-c1", tg + 0.4, 0.35, "opacity:0, scale:0.4"); sfx("pop", tg + 0.4);
  A.mostrar("#d10-n2", tg + 2.2, 0.3, "opacity:0, scale:1.5"); sfx("monedas", tg + 2.2);
}

// ================================================================== 11 · la consola que también era un DVD
{
  tar(10);
  const t0 = tIni(10), t1 = tFin(10);
  T.escena("d11", `<div class="cielo" style="background:linear-gradient(180deg,#1e1b4b,#312e81)"></div><div class="suelo" style="top:820px; background:#7c2d12"></div>
    ${B.sofa("d11-so", { x: 120, y: 600, w: 620, color: "#be123c" })}
    ${PUB.slice(0, 2).map((c, k) => T.pj(`d11-p${k}w`, `d11p${k}`, 200 + k * 260, 380, 0.85, c)).join("")}
    <div class="tele"><div class="tele-p" id="d11-tp"><span>${icono("film", { size: 120, color: "#fff", stroke: 2 })}</span></div></div>
    ${P.consola("d11-co", "negra", { x: 1100, y: 780, w: 460, etiqueta: "2000" })}
    ${P.disco("d11-dvd", { x: 1500, y: 160, d: 260, etiqueta: "DVD" })}
    ${P.caja("d11-c1", "gamepad-2", "JUEGOS", 820, 120, { size: 70 })}${P.caja("d11-c2", "clapperboard", "+ PELÍCULAS", 1080, 120, { size: 70, fondo: "#fde68a" })}`, { fondo: "#1e1b4b" });
  T.cortar("d11", t0, { tipo: "seco" });
  A.mostrar("#d11-co", t0 + 0.2, 0.35, "opacity:0, y:60");
  const ta = S("Además de juegos");
  A.mostrar("#d11-c1", ta, 0.3, "opacity:0, y:-40"); A.mostrar("#d11-c2", ta + 1.2, 0.3, "opacity:0, y:-40"); sfx("pop", ta); sfx("pop", ta + 1.2);
  A.mostrar("#d11-dvd", ta + 1.6, 0.35, "opacity:0, scale:0.4, rotation:-180");
  const tg = S("Así que mucha gente");
  PUB.slice(0, 2).forEach((_, k) => vidaPersonaje(`d11p${k}`, tg, t1, k + 3));
  add(`tl.fromTo("#d11-tp", {filter:"brightness(1)"}, {filter:"brightness(1.6)", duration:0.4, yoyo:true, repeat:5, immediateRender:false}, ${r3(tg + 0.3)});`);
  PUB.slice(0, 2).forEach((_, k) => pose(`d11p${k}`, tg + 1.2, { boca: BOCA.oh, cejas: -4 }));
}

// ================================================================== 12 · la más vendida
{
  tar(11);
  const t0 = tIni(11), t1 = tFin(11);
  T.escena("d12", `${salon("#14532d", "#16a34a")}
    ${P.consola("d12-co", "negra", { x: 140, y: 380, w: 560, etiqueta: "+160 MILLONES" })}
    ${P.caja("d12-c1", "trophy", "UNA DE LAS MÁS<br>VENDIDAS DE LA HISTORIA", 900, 160, { size: 80, fondo: "#fde68a" })}
    ${P.caja("d12-c2", "car", "SU JUEGO MÁS VENDIDO:<br>GTA SAN ANDREAS", 900, 160, { size: 80, fondo: "#fed7aa" })}
    ${P.lineaTiempo("d12-lt", [["2000", "LLEGA", "#fff"], ["2013", "DEJA DE<br>FABRICARSE", "#fecaca"]], { y: 640, x0: 980, x1: 1680 })}`, { fondo: "#14532d" });
  T.cortar("d12", t0, { tipo: "seco" });
  A.mostrar("#d12-co", t0 + 0.2, 0.35, "opacity:0, scale:0.5"); sfx("golpe", t0 + 0.2);
  const te = S("Es una de las consolas");
  A.mostrar("#d12-c1", te, 0.3, "opacity:0, x:80"); sfx("pop", te);
  const tj = S("Y su juego más vendido fue precisamente");
  A.ocultar("#d12-c1", tj);
  A.mostrar("#d12-c2", tj + 0.3, 0.3, "opacity:0, x:80"); sfx("monedas", tj + 2.2);
  const tf = S("Y se siguió fabricando");
  A.ocultar("#d12-c2", tf);
  add(`tl.fromTo("#d12-lt-barra", {scaleX:0}, {scaleX:1, transformOrigin:"0% 50%", duration:1.2, ease:"power1.inOut", immediateRender:false}, ${r3(tf + 0.4)});`);
  P.mostrarHito("d12-lt", 0, tf + 0.3); P.mostrarHito("d12-lt", 1, tf + 1.6);
}

// ================================================================== 13 · el precio que nadie olvidó
{
  tar(12);
  const t0 = tIni(12), t1 = tFin(12);
  T.escena("d13", `${salon("#450a0a", "#991b1b")}
    ${P.consola("d13-co", "curva", { x: 160, y: 380, w: 560, etiqueta: "2006" })}
    ${P.caja("d13-c1", "cpu", "PROCESADOR<br>«CELL»", 860, 140, { size: 80, fondo: "#e0e7ff" })}
    ${P.numero("d13-n", "599 $", { x: 760, y: 300, ancho: 1100, size: 250, color: "#fecaca" })}
    ${P.caja("d13-c2", "smile", "¡UN MEME<br>LEGENDARIO!", 1250, 560, { size: 80, fondo: "#fde68a" })}
    ${P.disco("d13-bd", { x: 1260, y: 560, d: 280, etiqueta: "BLU-RAY" })}
    ${A.rotulo("d13-r", "GANÓ LA GUERRA DE FORMATOS", { y: 880, size: 84, color: "#fff" })}`, { fondo: "#450a0a" });
  T.cortar("d13", t0, { tipo: "seco" });
  A.mostrar("#d13-co", t0 + 0.2, 0.35, "opacity:0, scale:0.5");
  A.mostrar("#d13-c1", t0 + 2.0, 0.3, "opacity:0, scale:0.4"); sfx("pop", t0 + 2.0);
  const tp = S("Pero su precio dio mucho");
  A.ocultar("#d13-c1", tp);
  A.mostrar("#d13-n", tp + 2.4, 0.3, "opacity:0, scale:2"); sfx("golpe", tp + 2.4);
  T.temblor(tp + 2.5, { amp: 10, veces: 4 });
  const tm = S("La forma en que se anunció");
  A.mostrar("#d13-c2", tm + 2.6, 0.3, "opacity:0, scale:0.4"); sfx("pop", tm + 2.6);
  add(`tl.to("#d13-n", {y:-200, scale:0.6, duration:0.4}, ${r3(tm + 2.4)});`);
  const tb = S("Eso sí, traía lector de Blu-ray");
  A.ocultar("#d13-c2", tb);
  A.mostrar("#d13-bd", tb + 0.6, 0.35, "opacity:0, scale:0.4, rotation:-180"); sfx("whoosh", tb + 0.6);
  A.mostrar("#d13-r", tb + 2.4, 0.3, "opacity:0, y:40"); sfx("golpe-suave", tb + 2.4);
}

// ================================================================== 14 · el superordenador
{
  tar(13);
  const t0 = tIni(13), t1 = tFin(13);
  const n = 40;
  T.escena("d14", `${salon("#1e1b4b", "#3730a3")}
    <div class="rejilla-c" id="d14-g">${Array.from({ length: n }, (_, k) => `<i id="d14-c${k}"></i>`).join("")}</div>
    ${P.numero("d14-n", "0", { y: 100, size: 170, color: "#fff" })}
    ${A.rotulo("d14-r", "CONSOLAS UNIDAS", { y: 290, size: 80, color: "#c7d2fe" })}
    <svg class="sat" id="d14-sa" viewBox="0 0 300 200"><rect x="110" y="70" width="80" height="60" rx="8" fill="#e2e8f0" stroke="#0a0a0a" stroke-width="7"/>
      <rect x="10" y="80" width="90" height="40" fill="#3b82f6" stroke="#0a0a0a" stroke-width="6"/><rect x="200" y="80" width="90" height="40" fill="#3b82f6" stroke="#0a0a0a" stroke-width="6"/></svg>
    ${P.caja("d14-c1", "shield", "FUERZA AÉREA<br>DE EE. UU.", 1300, 420, { size: 80, fondo: "#e0f2fe" })}`, { fondo: "#1e1b4b" });
  T.cortar("d14", t0, { tipo: "seco" });
  const tf = S("La Fuerza Aérea de Estados Unidos");
  A.mostrar("#d14-c1", tf, 0.3, "opacity:0, x:80"); sfx("pop", tf);
  Array.from({ length: n }).forEach((_, k) => add(`tl.fromTo("#d14-c${k}", {opacity:0, scale:0.3}, {opacity:1, scale:1, duration:0.2, immediateRender:false}, ${r3(tf + 0.5 + k * 0.06)});`));
  A.mostrar("#d14-n", tf + 0.5, 0.3, "opacity:0, scale:0.6");
  P.contar("d14-n", 0, 1760, tf + 0.6, tf + 3.0, (v) => P.mil(v));
  A.mostrar("#d14-r", tf + 1.0, 0.3, "opacity:0, y:30");
  const ts = S("Y con ellas creó");
  add(`tl.fromTo("#d14-g i", {background:"#334155"}, {background:"#22d3ee", duration:0.2, stagger:0.02, immediateRender:false}, ${r3(ts + 0.4)});`); sfx("subida", ts + 0.4);
  add(`tl.fromTo("#d14-sa", {opacity:0, x:300, y:-100}, {opacity:1, x:0, y:0, duration:0.8, ease:"power2.out", immediateRender:false}, ${r3(ts + 2.2)});`);
}

// ================================================================== 15 · PlayStation en el bolsillo
{
  tar(14);
  const t0 = tIni(14), t1 = tFin(14);
  T.escena("d15", `${salon("#701a75", "#c026d3")}
    ${P.consola("d15-co", "portatil", { x: 160, y: 330, w: 760, etiqueta: "2004" })}
    ${P.disco("d15-um", { x: 1050, y: 170, d: 200, etiqueta: "UMD" })}
    ${P.caja("d15-c1", "film", "PELÍCULAS", 1300, 170, { size: 70 })}${P.caja("d15-c2", "music", "MÚSICA", 1560, 170, { size: 70 })}
    ${P.numero("d15-n", "≈ 80 MILLONES", { x: 900, y: 520, ancho: 1000, size: 150, color: "#fff" })}`, { fondo: "#701a75" });
  T.cortar("d15", t0, { tipo: "seco" });
  A.mostrar("#d15-co", t0 + 0.2, 0.4, "opacity:0, scale:0.5, y:100"); sfx("golpe", t0 + 0.2);
  const tu = S("Usaba unos discos pequeñitos");
  A.mostrar("#d15-um", tu + 0.6, 0.35, "opacity:0, scale:0.3, rotation:-180"); sfx("pop", tu + 0.6);
  A.mostrar("#d15-c1", tu + 2.6, 0.3, "opacity:0, y:-40"); A.mostrar("#d15-c2", tu + 3.4, 0.3, "opacity:0, y:-40"); sfx("pop", tu + 2.6); sfx("pop", tu + 3.4);
  const tv = S("Y la PSP vendió");
  A.mostrar("#d15-n", tv + 0.6, 0.35, "opacity:0, scale:1.4"); sfx("monedas", tv + 0.6);
}

// ================================================================== 16 · la revancha de la PlayStation 4
{
  tar(15);
  const t0 = tIni(15), t1 = tFin(15);
  T.escena("d16", `${salon("#0c4a6e", "#0284c7")}
    ${P.consola("d16-co", "plana", { x: 140, y: 360, w: 620, etiqueta: "2013" })}
    <div class="precios"><div class="precio" id="d16-p1"><b>399 $</b><span>PS4</span></div><div class="precio gris" id="d16-p2"><b>499 $</b><span>RIVAL</span></div></div>
    ${P.numero("d16-n", "0", { x: 760, y: 560, ancho: 1100, size: 150, color: "#fff" })}
    ${P.caja("d16-c1", "share-2", "BOTÓN PARA<br>COMPARTIR", 1080, 140, { size: 80, fondo: "#bbf7d0" })}`, { fondo: "#0c4a6e" });
  T.cortar("d16", t0, { tipo: "seco" });
  A.mostrar("#d16-co", t0 + 0.2, 0.35, "opacity:0, scale:0.5");
  const tp = S("Salió a trescientos noventa");
  A.mostrar("#d16-p1", tp + 0.3, 0.3, "opacity:0, scale:0.4"); sfx("pop", tp + 0.3);
  A.mostrar("#d16-p2", tp + 1.8, 0.3, "opacity:0, scale:0.4"); sfx("golpe-suave", tp + 1.8);
  const tv = S("Y vendió más de ciento diecisiete");
  A.mostrar("#d16-n", tv, 0.3, "opacity:0, scale:0.6");
  P.contar("d16-n", 0, 117000000, tv + 0.2, tv + 2.8, (v) => P.mil(v));
  const tb = S("Además, su mando fue");
  add(`tl.to([".precios","#d16-n"], {opacity:0, duration:0.25}, ${r3(tb)});`);
  A.mostrar("#d16-c1", tb + 0.4, 0.35, "opacity:0, scale:0.4"); sfx("pop", tb + 0.4);
}

// ================================================================== 17 · la consola que nadie encontraba
{
  tar(16);
  const t0 = tIni(16), t1 = tFin(16);
  T.escena("d17", `${salon("#334155", "#94a3b8")}
    ${P.consola("d17-co", "blanca", { x: 180, y: 300, w: 520, etiqueta: "NOV 2020" })}
    <div class="web" id="d17-we"><div class="web-b"></div><b>AGOTADO</b><div class="cola">${Array.from({ length: 8 }, () => "<i></i>").join("")}</div><span id="d17-t">EN COLA: 0 h</span></div>
    ${P.mando("d17-m", { x: 1120, y: 300, w: 640, color: "#f8fafc" })}
    ${P.caja("d17-c1", "vibrate", "VIBRACIÓN<br>PRECISA", 1060, 720, { size: 70, fondo: "#e0f2fe" })}${P.caja("d17-c2", "gauge", "GATILLOS<br>QUE SE ENDURECEN", 1440, 720, { size: 70, fondo: "#fde68a" })}`, { fondo: "#334155" });
  T.cortar("d17", t0, { tipo: "seco" });
  A.mostrar("#d17-co", t0 + 0.2, 0.35, "opacity:0, scale:0.5");
  const tp = S("Había tan pocas unidades");
  A.mostrar("#d17-we", tp, 0.35, "opacity:0, x:120"); sfx("golpe-suave", tp + 0.6);
  P.contar("d17-t", 0, 6, S("La gente hacía cola") + 0.3, S("La gente hacía cola") + 3.0, (v) => `EN COLA: ${Math.round(v)} h`, 6);
  const tm = S("Y su mando trajo");
  add(`tl.to("#d17-we", {opacity:0, duration:0.25}, ${r3(tm)});`);
  A.mostrar("#d17-m", tm + 0.2, 0.35, "opacity:0, scale:0.6");
  add(`tl.fromTo("#d17-m", {x:0}, {x:8, duration:0.05, yoyo:true, repeat:15, immediateRender:false}, ${r3(tm + 1.4)});`);
  A.mostrar("#d17-c1", tm + 1.4, 0.3, "opacity:0, y:60"); A.mostrar("#d17-c2", tm + 3.2, 0.3, "opacity:0, y:60"); sfx("pop", tm + 1.4); sfx("pop", tm + 3.2);
}

// ================================================================== 18 · la cifra de locos
{
  tar(17);
  const t0 = tIni(17), t1 = tFin(17);
  T.escena("d18", `<div class="cielo" style="background:radial-gradient(circle at 50% 45%,#1d4ed8,#020617)"></div><div class="tit-rayos" style="opacity:.12"></div>
    ${P.numero("d18-n", "0", { y: 300, size: 230, color: "#fff" })}
    ${A.rotulo("d18-r", "PLAYSTATION 5 · NOVIEMBRE 2026", { y: 580, size: 84, color: "#bfdbfe" })}
    <div class="fila-c">${[["gris", "PS1"], ["negra", "PS2"], ["curva", "PS3"], ["plana", "PS4"], ["blanca", "PS5"]].map(([m, e], k) => P.consola(`d18-c${k}`, m, { x: 30 + k * 320, y: 520, w: 260, etiqueta: e })).join("")}</div>
    ${A.rotulo("d18-r2", "CIENTOS DE MILLONES", { y: 120, size: 140, color: "#facc15" })}`, { fondo: "#020617" });
  T.cortar("d18", t0, { tipo: "seco" });
  const tn = S("En noviembre de 2026, Sony");
  A.mostrar("#d18-n", tn + 0.4, 0.3, "opacity:0, scale:0.6");
  P.contar("d18-n", 0, 100000000, tn + 0.6, tn + 4.0, (v) => P.mil(v));
  A.mostrar("#d18-r", tn + 1.0, 0.3, "opacity:0, y:30");
  const ts = S("Y si sumamos todas sus consolas");
  add(`tl.to(["#d18-n","#d18-r"], {opacity:0, y:-200, duration:0.4}, ${r3(ts)});`);
  [0, 1, 2, 3, 4].forEach((k) => { A.mostrar(`#d18-c${k}`, ts + 0.4 + k * 0.4, 0.3, "opacity:0, y:120"); sfx("pop", ts + 0.4 + k * 0.4); });
  A.mostrar("#d18-r2", ts + 2.8, 0.35, "opacity:0, scale:1.4"); sfx("golpe", ts + 2.8);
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
.mesa-t { position:absolute; left:120px; top:740px; width:900px; height:60px; background:#78350f; border:8px solid #0a0a0a; }
.chip { position:absolute; left:640px; top:360px; width:360px; opacity:0; z-index:5; filter:drop-shadow(0 14px 0 rgba(0,0,0,.35)); }
.cartucho { position:absolute; left:440px; top:250px; width:220px; height:150px; background:#a8a29e; border:8px solid #0a0a0a; border-radius:14px 14px 0 0; opacity:0; z-index:4; }
.escenario { position:absolute; left:0; right:0; top:760px; bottom:0; background:#1c1917; border-top:10px solid #0a0a0a; }
.anuncio { position:absolute; left:780px; top:220px; width:760px; padding:24px; border-radius:30px; background:#fff; border:10px solid #0a0a0a; text-align:center; opacity:0; z-index:6; box-shadow:0 16px 0 rgba(0,0,0,.35); }
.anuncio b { display:block; font-family:"Anton", sans-serif; font-weight:400; font-size:70px; color:#dc2626; }
.anuncio span { display:block; font-family:"Anton", sans-serif; font-size:120px; color:#0a0a0a; line-height:1; }
.despacho { position:absolute; left:0; right:0; top:0; height:800px; background:repeating-linear-gradient(90deg,#9a3412 0 160px,#7c2d12 160px 320px); opacity:.6; }
.caja-c { position:absolute; left:640px; top:540px; width:600px; height:300px; background:#b45309; border:10px solid #0a0a0a; opacity:0; z-index:6; }
.caja-c .tapa { position:absolute; left:-10px; top:-60px; width:600px; height:60px; background:#d97706; border:10px solid #0a0a0a; }
.martillo { position:absolute; left:1340px; top:520px; opacity:0; transform-origin:80% 80%; z-index:7; }
.estudios { position:absolute; left:280px; top:120px; width:1360px; display:flex; justify-content:space-between; }
.estudios i { padding:16px; border-radius:20px; background:#fff; border:7px solid #0a0a0a; opacity:0; }
.foco { position:absolute; left:660px; top:0; width:600px; height:1080px; background:linear-gradient(180deg,rgba(254,249,195,.35),rgba(254,249,195,0)); clip-path:polygon(40% 0,60% 0,100% 100%,0 100%); }
.atril { position:absolute; left:820px; top:560px; width:280px; height:220px; background:#334155; border:9px solid #0a0a0a; border-radius:14px 14px 0 0; z-index:3; }
.tele { position:absolute; left:860px; top:300px; width:620px; height:400px; border-radius:24px; background:#0a0a0a; padding:20px; border:8px solid #374151; }
.tele-p { width:100%; height:100%; border-radius:12px; background:linear-gradient(135deg,#f97316,#7c3aed); display:flex; align-items:center; justify-content:center; }
.rejilla-c { position:absolute; left:160px; top:420px; width:1100px; display:grid; grid-template-columns:repeat(10,1fr); gap:14px; }
.rejilla-c i { height:70px; border-radius:10px; background:#334155; border:6px solid #0a0a0a; opacity:0; }
.sat { position:absolute; left:1400px; top:140px; width:360px; opacity:0; z-index:5; }
.precios { position:absolute; left:900px; top:180px; display:flex; gap:60px; }
.precio { width:400px; padding:24px; border-radius:30px; background:#facc15; border:10px solid #0a0a0a; text-align:center; opacity:0; box-shadow:0 14px 0 rgba(0,0,0,.35); }
.precio b { display:block; font-family:"Anton", sans-serif; font-weight:400; font-size:130px; line-height:1; color:#0a0a0a; }
.precio span { display:block; font-family:"Anton", sans-serif; font-size:56px; color:#0a0a0a; }
.precio.gris { background:#cbd5e1; }
.web { position:absolute; left:780px; top:150px; width:760px; height:640px; border-radius:30px; background:#fff; border:10px solid #0a0a0a; opacity:0; overflow:hidden; box-shadow:0 16px 0 rgba(0,0,0,.35); }
.web-b { height:70px; background:#e2e8f0; border-bottom:8px solid #0a0a0a; }
.web b { display:block; margin:40px auto 0; width:max-content; padding:10px 40px; border:10px solid #dc2626; border-radius:16px; transform:rotate(-6deg); font-family:"Anton", sans-serif; font-weight:400; font-size:120px; color:#dc2626; }
.cola { display:flex; justify-content:center; gap:16px; margin-top:40px; }
.cola i { width:60px; height:60px; border-radius:50%; background:#94a3b8; border:6px solid #0a0a0a; }
.web span { display:block; margin-top:30px; text-align:center; font-family:"Anton", sans-serif; font-size:70px; color:#0a0a0a; }
.fila-c .cons b { font-size:44px; }
.papel { position:absolute; inset:0; opacity:.10; background:repeating-linear-gradient(90deg,#fff 0 6px,transparent 6px 90px), radial-gradient(circle at 45px 45px,#fff 6px,transparent 7px) 0 0/90px 90px; }
.tarima { position:absolute; left:0; right:0; top:900px; bottom:0; background:repeating-linear-gradient(90deg,#78350f 0 236px,#0a0a0a 236px 240px), #92400e; border-top:10px solid #0a0a0a; }
`,
  clave: ["PlayStation", "Nintendo", "traición", "dieciocho", "Sony", "Ken", "Kutaragi", "chip", "sonido", "Play", "Station", "CD", "1991", "Philips", "humillación", "Ohga", "doscientos",
    "trescientos", "sesenta", "mil", "1994", "Japón", "discos", "1995", "Sega", "Steve", "Race", "doscientos", "noventa", "nueve", "Teiyu", "Goto", "triángulo", "cuadrado", "círculo", "equis",
    "negros", "cien", "millones", "Gran", "Turismo", "2000", "DVD", "ciento", "San", "Andreas", "2013", "2006", "Cell", "quinientos", "Blu-ray", "Fuerza", "Aérea", "superordenador",
    "PSP", "UMD", "ochenta", "diecisiete", "compartir", "2020", "pandemia", "gatillos", "2026", "comentarios"],
});
