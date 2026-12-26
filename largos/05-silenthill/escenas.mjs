// Largo 05 · 18 datos curiosos de Silent Hill (1920×1080, ~8 min).
// Datos: entrevistas y retrospectivas (GameSpot, Shacknews, LevelUp), Konami (ventas), Box Office Mojo (película 2026).
// Arte propio: personajes y monstruos genéricos, sin el parecido de ningún personaje de Konami, sin logos ni capturas.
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
  ["Un equipo de descartados", "users", "#94a3b8", "El primer Silent Hill salió"],
  ["La niebla tenía truco", "cloud-fog", "#e2e8f0", "La niebla es el símbolo"],
  ["La radio del miedo", "radio", "#fca5a5", "Al principio del juego encuentras"],
  ["Un padre y su hija", "footprints", "#cbd5e1", "El protagonista del primer juego"],
  ["Calles de escritores", "book-open", "#fde68a", "Las calles del pueblo tienen"],
  ["Hecho en Japón", "earth", "#fecaca", "Silent Hill parece un pueblo"],
  ["El músico jefe", "music", "#c4b5fd", "La música de Silent Hill"],
  ["Final extraterrestre", "rocket", "#a7f3d0", "Silent Hill tiene varios finales"],
  ["La carta imposible", "mail", "#fda4af", "Silent Hill 2 salió en 2001"],
  ["Monstruos de tu mente", "brain", "#d6d3d1", "En Silent Hill 2, los monstruos"],
  ["El perro de los mandos", "dog", "#fcd34d", "Silent Hill 2 también tiene"],
  ["No iba a ser Silent Hill", "door-open", "#a8a29e", "Silent Hill 4, The Room"],
  ["La película", "clapperboard", "#fca5a5", "En 2006, Silent Hill llegó"],
  ["La demo que desapareció", "ghost", "#94a3b8", "En 2014 apareció en PlayStation 4"],
  ["Silent Hill 2 vuelve", "rotate-ccw", "#bae6fd", "En 2024 salió un remake"],
  ["Silent Hill en Japón", "flower", "#fbcfe8", "En 2025 llegó Silent Hill f"],
  ["El creador que se fue", "log-out", "#bfdbfe", "Keiichiro Toyama, el director"],
  ["Más viva que nunca", "trending-up", "#facc15", "Y llegamos al último dato"],
];
const tTar = (k) => S(`Dato número ${NUM[k]}:`);
const tIni = (k) => S(D[k][3]);
const tOut = S("Y estos fueron dieciocho");
const tFin = (k) => (k + 1 < D.length ? tTar(k + 1) : tOut);
const tar = (k) => A.tarjeta(k + 1, D[k][0], tTar(k), { color: D[k][2], icono: D[k][1] });
const { w, caja } = P;
const PADRE = { camiseta: "#a16207", pantalon: "#1e3a8a", pelo: "#78350f" };
const HIJA = { camiseta: "#f8fafc", pantalon: "#0ea5e9", pelo: "#0a0a0a", melena: true };
const VIUDO = { camiseta: "#3f6212", pantalon: "#1f2937", pelo: "#a16207" };
const EQUIPO = [{ camiseta: "#334155", pantalon: "#1e293b", pelo: "#0a0a0a" }, { camiseta: "#7c2d12", pantalon: "#292524", pelo: "#1c1917", melena: true }, { camiseta: "#1e3a8a", pantalon: "#0f172a", pelo: "#0a0a0a" }, { camiseta: "#3f3f46", pantalon: "#1c1917", pelo: "#44403c" }];
const REPOSO = { bI: 0, bD: 0, aI: 0, aD: 0, cejas: 0, boca: BOCA.sonrisa };
const MIEDO = { bI: 150, bD: -150, aI: -30, aD: 30, cejas: -8, boca: BOCA.oh };
const BRAZOS_ARRIBA = { bI: 150, bD: -150, aI: -30, aD: 30, boca: BOCA.abierta };
/** Pueblo gris con niebla. */
const pueblo = (id, semilla = 3, { niebla = 0.85 } = {}) => `<div class="cielo" style="background:linear-gradient(180deg,#9ca3af,#e5e7eb)"></div>
  ${A.edificios(semilla, { top: 260, alto: 440, color: "#57534e", luces: "#78716c" })}${A.suelo(760, "#44403c", { linea: false })}${P.niebla(`${id}-ni`, { opacidad: niebla })}`;

T.CAPAS.push(A.PROG);
// ------------------------------------------------------------------ intro
A.intro("18 datos de Silent Hill", "la saga de terror más famosa", tTar(0));
{
  const t = S("Un pueblo cubierto de niebla");
  const ics = [["cloud-fog", "NIEBLA", t + 0.3], ["radio", "RADIO", t + 2.0], ["ghost", "MONSTRUOS", t + 4.2]];
  T.CAPAS.push(`<div id="intro-ics" data-layout-ignore>${ics.map(([ic, tx], k) => `<div class="caja-ic" id="iic${k}">${icono(ic, { size: 70, color: "#0a0a0a", stroke: 2.4 })}<b>${tx}</b></div>`).join("")}</div>`);
  ics.forEach(([, , tk], k) => { A.mostrar(`#iic${k}`, tk, 0.3, "opacity:0, y:-40, scale:0.6"); sfx("pop", tk); });
  A.ocultar("#intro-ics", S("Hoy te traigo"));
}
D.forEach(([tit], k) => A.marcador(k + 1, TOTAL, tit, tIni(k), tFin(k)));
A.presentador(tIni(0) - 0.2, tOut);

// ================================================================== 1 · un equipo de descartados
{
  tar(0);
  const t0 = tIni(0), t1 = tFin(0);
  T.escena("d1", `<div class="cielo" style="background:linear-gradient(180deg,#1f2937,#374151)"></div><div class="suelo" style="top:800px; background:#111827"></div>
    ${EQUIPO.map((c, k) => T.pj(`d1-e${k}w`, `d1e${k}`, 220 + k * 230, 330, 0.95, c)).join("")}
    ${P.consola("d1-co", "gris", { x: 1200, y: 420, w: 520, etiqueta: "1999" })}
    ${A.rotulo("d1-r", "TEAM SILENT", { x: 0, y: 170, w: 1150, size: 130, color: "#e5e7eb" })}
    ${P.caja("d1-c1", "x", "PROYECTOS<br>FALLIDOS", 1250, 120, { size: 80, fondo: "#fecaca" })}
    ${P.caja("d1-c2", "hourglass", "ÚLTIMA<br>OPORTUNIDAD", 1250, 120, { size: 80, fondo: "#fde68a" })}
    ${P.caja("d1-c3", "trophy", "¡LA APROVECHARON!", 1180, 120, { size: 80, fondo: "#bbf7d0" })}`, { fondo: "#1f2937" });
  T.cortar("d1", t0, { tipo: "seco" });
  EQUIPO.forEach((_, k) => vidaPersonaje(`d1e${k}`, t0, t1, k + 2));
  A.mostrar("#d1-co", t0 + 0.6, 0.35, "opacity:0, y:80");
  const tl = S("Lo creó un pequeño grupo");
  A.mostrar("#d1-r", tl + 2.0, 0.35, "opacity:0, scale:1.4"); sfx("golpe", tl + 2.0);
  const tm = S("según contaron sus propios");
  add(`tl.to("#d1-co", {opacity:0, duration:0.25}, ${r3(tm)});`);
  A.mostrar("#d1-c1", tm + 1.6, 0.3, "opacity:0, scale:0.4"); sfx("golpe-suave", tm + 1.6);
  EQUIPO.forEach((_, k) => pose(`d1e${k}`, tm + 1.6, { cejas: 8, boca: BOCA.triste }));
  const tu = S("Silent Hill era casi su última");
  A.ocultar("#d1-c1", tu);
  A.mostrar("#d1-c2", tu + 0.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", tu + 0.2);
  const ta = S("Y la aprovecharon de sobra");
  A.ocultar("#d1-c2", ta);
  A.mostrar("#d1-c3", ta + 0.1, 0.3, "opacity:0, scale:0.4"); sfx("monedas", ta + 0.1);
  EQUIPO.forEach((_, k) => pose(`d1e${k}`, ta + 0.1, BRAZOS_ARRIBA));
}

// ================================================================== 2 · la niebla tenía truco
{
  tar(1);
  const t0 = tIni(1), t1 = tFin(1);
  T.escena("d2", `<div class="cielo" style="background:linear-gradient(180deg,#9ca3af,#e5e7eb)"></div>
    <div id="d2-lejos">${A.edificios(21, { top: 200, alto: 360, color: "#a8a29e", luces: "#d6d3d1" })}</div>
    <div class="reticula" id="d2-ret"></div>
    ${A.edificios(5, { top: 420, alto: 300, color: "#57534e", luces: "#78716c" }).replace('class="ciudad"', 'class="ciudad" style="z-index:2"')}${A.suelo(760, "#44403c", { linea: false })}
    ${P.niebla("d2-ni", { opacidad: 0 })}
    ${P.consola("d2-co", "gris", { x: 1240, y: 120, w: 420, etiqueta: "SIN POTENCIA" })}
    ${A.rotulo("d2-r", "NO VER LO QUE VIENE", { y: 110, size: 120, color: "#1f2937" })}`, { fondo: "#9ca3af" });
  T.cortar("d2", t0, { tipo: "seco" });
  const tp = S("La primera PlayStation no tenía");
  A.mostrar("#d2-co", tp + 0.2, 0.3, "opacity:0, y:-60");
  add(`tl.to("#d2-lejos", {opacity:0, duration:0.15, yoyo:true, repeat:5}, ${r3(tp + 1.2)});`);
  add(`tl.to("#d2-ret", {opacity:1, duration:0.3}, ${r3(tp + 1.2)});`);
  add(`tl.set("#d2-lejos", {opacity:0}, ${r3(tp + 2.2)});`); sfx("t-glitch", tp + 1.2);
  const tn = S("Así que los creadores lo taparon");
  A.ocultar("#d2-co", tn);
  add(`tl.to("#d2-ni", {opacity:0.95, duration:2.2, ease:"power1.inOut"}, ${r3(tn + 0.5)});`); sfx("t-whoosh", tn + 0.5);
  P.moverNiebla("d2-ni", tn, t1);
  A.mostrar("#d2-r", S("Y lo que era un límite") + 2.4, 0.35, "opacity:0, scale:1.3"); sfx("golpe-suave", S("Y lo que era un límite") + 2.4);
}

// ================================================================== 3 · la radio del miedo
{
  tar(2);
  const t0 = tIni(2), t1 = tFin(2);
  T.escena("d3", `${pueblo("d3", 7, { niebla: 0.7 })}
    ${P.radio("d3-ra", { x: 260, y: 380, w: 380 })}
    ${P.sombra("d3-so", { x: 1500, y: 340, s: 1.0 })}
    ${A.rotulo("d3-r", "LO OYES ANTES DE VERLO", { y: 180, size: 100, color: "#7f1d1d" })}`, { fondo: "#9ca3af" });
  T.cortar("d3", t0, { tipo: "seco" });
  P.moverNiebla("d3-ni", t0, t1);
  A.mostrar("#d3-ra", t0 + 0.4, 0.35, "opacity:0, y:100, rotation:-10");
  const tm = S("No pone música");
  add(`tl.fromTo("#d3-so", {x:400, opacity:0.3}, {x:0, opacity:1, duration:2.5, ease:"none", immediateRender:false}, ${r3(tm + 0.8)});`);
  P.ruidoRadio("d3-ra", tm + 1.0, S("Cuanto más cerca") + 0.2, 0.6); sfx("t-estatica", tm + 1.0);
  const tc = S("Cuanto más cerca");
  add(`tl.to("#d3-so", {x:-700, scale:1.3, transformOrigin:"50% 100%", duration:2.6, ease:"power1.in"}, ${r3(tc + 0.2)});`);
  P.ruidoRadio("d3-ra", tc + 0.2, t1 - 0.3, 1.6); sfx("t-estatica", tc + 0.3); sfx("t-latido", tc + 1.4);
  A.mostrar("#d3-r", S("Así que muchas veces oyes"), 0.35, "opacity:0, scale:1.3"); sfx("golpe-suave", S("Así que muchas veces oyes"));
}

// ================================================================== 4 · un padre buscando a su hija
{
  tar(3);
  const t0 = tIni(3), t1 = tFin(3);
  T.escena("d4", `${pueblo("d4", 11, { niebla: 0.8 })}
    ${w("d4-cw", 1250, 590, `<div style="transform:rotate(-14deg)">${A.coche("d4-co", { w: 420, color: "#64748b" })}</div>`)}
    ${T.pj("d4-pw", "d4p", 300, 280, 1, PADRE)}${T.pj("d4-hw", "d4h", 820, 400, 0.72, HIJA)}
    ${P.caja("d4-c1", "shield-off", "NI SOLDADO<br>NI POLICÍA", 1230, 140, { size: 80 })}
    <div class="medidor-e" id="d4-me"><span>ENERGÍA</span><i id="d4-mi"></i></div>`, { fondo: "#9ca3af" });
  T.cortar("d4", t0, { tipo: "seco" });
  P.moverNiebla("d4-ni", t0, t1);
  vidaPersonaje("d4p", t0, t1, 3);
  const ta = S("Después de un accidente");
  T.temblor(ta + 0.4, { amp: 16, veces: 5 }); sfx("impacto", ta + 0.4);
  add(`tl.fromTo("#d4-hw", {opacity:1}, {opacity:0, x:500, duration:2.2, ease:"power1.in", immediateRender:false}, ${r3(ta + 2.0)});`);
  T.andar("d4h", "d4-hw", ta + 2.0, ta + 4.2, { x0: 0, x1: 500, sonido: false });
  pose("d4p", ta + 2.4, { bD: -95, aD: -10, cejas: -6, boca: BOCA.oh });
  const tn = S("No es un soldado");
  pose("d4p", tn, MIEDO);
  A.mostrar("#d4-c1", tn + 0.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", tn + 0.2);
  A.mostrar("#d4-me", tn + 2.2, 0.3, "opacity:0, y:40");
  add(`tl.fromTo("#d4-mi", {width:"100%"}, {width:"8%", duration:2.4, ease:"power1.in", immediateRender:false}, ${r3(tn + 2.5)});`);
  add(`tl.fromTo("#d4-pw", {x:0}, {x:-40, duration:0.08, yoyo:true, repeat:9, immediateRender:false}, ${r3(S("Y eso lo hace todavía"))});`);
}

// ================================================================== 5 · las calles de los escritores
{
  tar(4);
  const t0 = tIni(4), t1 = tFin(4);
  const CALLES = [["BRADBURY ST.", 140, 220], ["KOONTZ ST.", 740, 160], ["MATHESON ST.", 1300, 240]];
  T.escena("d5", `${pueblo("d5", 15, { niebla: 0.45 })}
    ${CALLES.map(([n, x, y], k) => `<div class="placa" id="d5-p${k}" style="left:${x}px; top:${y}px"><b>${n}</b><i></i></div>`).join("")}
    <div class="placa amar" id="d5-pb" style="left:640px; top:200px"><b>BACHMAN RD.</b><i></i></div>
    ${P.caja("d5-c1", "book-open", "EL SEUDÓNIMO DE<br>STEPHEN KING", 620, 520, { size: 80, fondo: "#fde68a" })}
    ${A.rotulo("d5-r", "ESCRITORES DE TERROR", { y: 90, size: 110, color: "#1f2937" })}`, { fondo: "#9ca3af" });
  T.cortar("d5", t0, { tipo: "seco" });
  A.mostrar("#d5-r", S("Muchas se llaman como escritores") + 0.6, 0.3, "opacity:0, y:-30");
  const tp = S("Por ejemplo, hay calles");
  A.ocultar("#d5-r", tp);
  CALLES.forEach((_, k) => { add(`tl.fromTo("#d5-p${k}", {opacity:0, y:-300, rotation:-20}, {opacity:1, y:0, rotation:${(k - 1) * 4}, duration:0.45, ease:"bounce.out", immediateRender:false}, ${r3(tp + 1.8 + k * 1.1)});`); sfx("golpe-suave", tp + 1.9 + k * 1.1); });
  const tb = S("Y hasta hay una calle Bachman");
  add(`tl.to(["#d5-p0","#d5-p1","#d5-p2"], {opacity:0, duration:0.25}, ${r3(tb)});`);
  add(`tl.fromTo("#d5-pb", {opacity:0, scale:0.3}, {opacity:1, scale:1.2, duration:0.4, ease:"back.out(2)", immediateRender:false}, ${r3(tb + 0.3)});`); sfx("golpe", tb + 0.3);
  A.mostrar("#d5-c1", tb + 1.8, 0.3, "opacity:0, y:60"); sfx("pop", tb + 1.8);
}

// ================================================================== 6 · hecho en Japón
{
  tar(5);
  const t0 = tIni(5), t1 = tFin(5);
  T.escena("d6", `<div class="cielo" style="background:linear-gradient(180deg,#0c4a6e,#0369a1)"></div>
    <div class="globo"><div class="pais" id="d6-jp" style="left:520px; top:170px">JAPÓN</div><div class="pais" id="d6-us" style="left:-40px; top:250px">EE. UU.</div>
      <svg class="ruta" viewBox="0 0 640 420"><path id="d6-ar" d="M560 210 Q330 40 110 260" fill="none" stroke="#facc15" stroke-width="12" stroke-dasharray="26 18" stroke-linecap="round"/></svg></div>
    ${P.caja("d6-c1", "users", "EQUIPO<br>JAPONÉS", 1260, 150, { size: 80 })}
    ${P.caja("d6-c2", "earth", "PARA TODO<br>EL MUNDO", 1260, 470, { size: 80, fondo: "#bbf7d0" })}
    ${P.caja("d6-c3", "film", "CINE DE<br>TERROR", 1180, 260, { size: 80, fondo: "#fecaca" })}${P.caja("d6-c4", "book-open", "STEPHEN<br>KING", 1500, 260, { size: 80, fondo: "#fde68a" })}`, { fondo: "#0369a1" });
  T.cortar("d6", t0, { tipo: "seco" });
  add(`tl.fromTo(".globo", {scale:0.6, opacity:0}, {scale:1, opacity:1, duration:0.5, ease:"back.out(1.6)", immediateRender:false}, ${r3(t0)});`);
  A.mostrar("#d6-us", t0 + 0.8, 0.3, "opacity:0, scale:0.4"); sfx("pop", t0 + 0.8);
  const tj = S("pero lo hizo un equipo japonés");
  A.mostrar("#d6-jp", tj, 0.3, "opacity:0, scale:0.4"); sfx("pop", tj);
  A.mostrar("#d6-c1", tj + 0.3, 0.3, "opacity:0, x:80");
  const tq = S("Querían que el juego gustara");
  add(`tl.fromTo("#d6-ar", {strokeDashoffset:600, opacity:0}, {strokeDashoffset:0, opacity:1, duration:1.4, ease:"power1.inOut", immediateRender:false}, ${r3(tq)});`); sfx("whoosh", tq);
  A.mostrar("#d6-c2", tq + 0.6, 0.3, "opacity:0, x:80"); sfx("pop", tq + 0.6);
  const ti = S("Por eso se inspiraron");
  add(`tl.to(["#d6-c1","#d6-c2"], {opacity:0, duration:0.25}, ${r3(ti)});`);
  A.mostrar("#d6-c3", ti + 1.0, 0.3, "opacity:0, y:60"); sfx("pop", ti + 1.0);
  A.mostrar("#d6-c4", S("como las de Stephen King") - 0.2, 0.3, "opacity:0, y:60"); sfx("pop", S("como las de Stephen King") - 0.2);
}

// ================================================================== 7 · el músico que se volvió jefe
{
  tar(6);
  const t0 = tIni(6), t1 = tFin(6);
  T.escena("d7", `<div class="cielo" style="background:radial-gradient(circle at 50% 50%,#4c1d95,#0f0326)"></div>
    <div class="eq" id="d7-eq">${Array.from({ length: 16 }, (_, k) => `<i style="--k:${k}"></i>`).join("")}</div>
    <div class="nota" id="d7-n1">♪</div><div class="nota" id="d7-n2" style="left:1440px; top:200px">♫</div>
    ${A.boom("d7-b1", "¡CLANG!", { x: 1250, y: 520, s: 1, color: "#a8a29e" })}
    ${P.caja("d7-c1", "music", "MELODÍAS<br>TRISTES", 160, 140, { size: 80, fondo: "#c4b5fd" })}${P.caja("d7-c2", "factory", "RUIDOS<br>METÁLICOS", 160, 460, { size: 80, fondo: "#d6d3d1" })}
    ${P.caja("d7-c3", "crown", "COMPOSITOR<br>→ PRODUCTOR", 760, 140, { size: 90, fondo: "#fde68a" })}`, { fondo: "#0f0326" });
  T.cortar("d7", t0, { tipo: "seco" });
  add(`tl.fromTo("#d7-eq i", {scaleY:0.2}, {scaleY:1, transformOrigin:"50% 100%", duration:0.3, stagger:{each:0.05, from:"center"}, yoyo:true, repeat:${Math.floor((t1 - t0) / 0.6)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo(["#d7-n1","#d7-n2"], {y:40, opacity:0}, {y:-60, opacity:1, duration:1.4, stagger:0.5, repeat:2, ease:"sine.out", immediateRender:false}, ${r3(t0 + 0.4)});`);
  const tm = S("Mezclaba melodías tristes");
  A.mostrar("#d7-c1", tm + 0.3, 0.3, "opacity:0, x:-80"); sfx("pop", tm + 0.3);
  A.mostrar("#d7-c2", tm + 1.8, 0.3, "opacity:0, x:-80"); sfx("pop", tm + 1.8);
  A.estallar("d7-b1", tm + 2.2, { sonido: "impacto" });
  const tp = S("Su trabajo gustó tanto");
  add(`tl.to(["#d7-c1","#d7-c2"], {opacity:0, duration:0.25}, ${r3(tp)});`);
  A.mostrar("#d7-c3", tp + 1.4, 0.35, "opacity:0, scale:0.4"); sfx("golpe", tp + 1.4);
}

// ================================================================== 8 · el final de los extraterrestres
{
  tar(7);
  const t0 = tIni(7), t1 = tFin(7);
  T.escena("d8", `<div class="cielo" style="background:linear-gradient(180deg,#020617,#1e1b4b)"></div>${A.estrellas(140, 9)}${A.suelo(760, "#1f2937", { linea: false })}
    <svg class="ovni" id="d8-ov" viewBox="0 0 520 220"><ellipse cx="260" cy="90" rx="110" ry="80" fill="#a5f3fc" stroke="#0a0a0a" stroke-width="8"/>
      <ellipse cx="260" cy="140" rx="250" ry="60" fill="#94a3b8" stroke="#0a0a0a" stroke-width="8"/>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${100 + k * 80}" cy="145" r="16" fill="#facc15" stroke="#0a0a0a" stroke-width="5"/>`).join("")}</svg>
    <div class="rayo-ovni" id="d8-ra"></div>
    ${T.pj("d8-pw", "d8p", 850, 280, 1, PADRE)}
    ${A.rotulo("d8-r", "¡ABDUCIDO!", { y: 100, size: 130, color: "#4ade80" })}
    ${P.caja("d8-c1", "laugh", "FINAL DE<br>BROMA", 1400, 300, { size: 90, fondo: "#bbf7d0" })}`, { fondo: "#020617" });
  T.cortar("d8", t0, { tipo: "seco" });
  vidaPersonaje("d8p", t0, t1, 5);
  A.mostrar("#d8-c1", S("y uno de ellos es completamente") + 0.6, 0.3, "opacity:0, scale:0.4"); sfx("pop", S("y uno de ellos es completamente") + 0.6);
  const te = S("al final aparecen unos extraterrestres");
  A.ocultar("#d8-c1", te);
  add(`tl.fromTo("#d8-ov", {x:-1200, y:-200}, {x:0, y:0, duration:1.2, ease:"power2.out", immediateRender:false}, ${r3(te + 0.6)});`); sfx("subida", te + 0.6);
  add(`tl.fromTo("#d8-ov", {rotation:-3}, {rotation:3, duration:0.5, yoyo:true, repeat:12, ease:"sine.inOut", immediateRender:false}, ${r3(te + 1.8)});`);
  pose("d8p", te + 1.6, MIEDO);
  const tl = S("Y se llevan a Harry");
  add(`tl.fromTo("#d8-ra", {opacity:0, scaleX:0.2}, {opacity:0.85, scaleX:1, duration:0.4, immediateRender:false}, ${r3(tl)});`);
  add(`tl.to("#d8-pw", {y:-520, scale:0.3, duration:2.0, ease:"power2.in"}, ${r3(tl + 0.5)});`);
  add(`tl.to("#d8-ra", {opacity:0, duration:0.3}, ${r3(tl + 2.6)});`);
  A.mostrar("#d8-r", tl + 1.4, 0.35, "opacity:0, scale:1.5"); sfx("golpe", tl + 1.4);
  add(`tl.to("#d8-ov", {x:1600, y:-300, duration:1.0, ease:"power2.in"}, ${r3(tl + 2.8)});`); sfx("whoosh", tl + 2.8);
}

// ================================================================== 9 · la carta imposible
{
  tar(8);
  const t0 = tIni(8), t1 = tFin(8);
  T.escena("d9", `<div class="cielo" style="background:radial-gradient(circle at 50% 50%,#57534e,#1c1917)"></div>
    <div class="sobre" id="d9-so"><i class="sobre-t" id="d9-st"></i></div>
    <div class="carta" id="d9-ca"><p>Ven a buscarme<br>a Silent Hill.</p><b>— Mary</b></div>
    ${A.rotulo("d9-r", "MURIÓ HACE 3 AÑOS", { y: 160, size: 96, color: "#fca5a5" })}
    ${P.caja("d9-c1", "trophy", "PARA MUCHOS, EL<br>MEJOR DE LA HISTORIA", 1280, 400, { size: 80, fondo: "#fde68a" })}`, { fondo: "#1c1917" });
  T.cortar("d9", t0, { tipo: "seco" });
  A.mostrar("#d9-c1", S("y para muchos es el mejor") + 0.2, 0.3, "opacity:0, scale:0.4"); sfx("pop", S("y para muchos es el mejor") + 0.2);
  const tc = S("Empieza con James Sunderland");
  A.ocultar("#d9-c1", tc);
  A.mostrar("#d9-so", tc + 0.2, 0.35, "opacity:0, y:200, rotation:-15"); sfx("whoosh", tc + 0.2);
  add(`tl.to("#d9-st", {rotationX:180, transformOrigin:"50% 0%", duration:0.4}, ${r3(tc + 1.8)});`);
  add(`tl.fromTo("#d9-ca", {opacity:0, y:120}, {opacity:1, y:-90, duration:0.7, ease:"power2.out", immediateRender:false}, ${r3(tc + 2.1)});`); sfx("pop", tc + 2.1);
  const tm = S("El problema es que Mary murió");
  add(`tl.to(["#d9-so","#d9-ca"], {y:"+=50", scale:0.6, duration:0.4, ease:"power2.out"}, ${r3(tm + 0.1)});`);
  A.mostrar("#d9-r", tm + 0.4, 0.35, "opacity:0, scale:1.5"); sfx("t-golpe", tm + 0.4);
  add(`tl.to("#d9-ca", {rotation:-4, duration:0.08, yoyo:true, repeat:7}, ${r3(S("Y en la carta le pide"))});`);
}

// ================================================================== 10 · monstruos de tu mente
{
  tar(9);
  const t0 = tIni(9), t1 = tFin(9);
  T.escena("d10", `${pueblo("d10", 23, { niebla: 0.6 })}
    ${T.pj("d10-vw", "d10v", 360, 280, 1, VIUDO)}
    <div class="pensamiento" id="d10-pe">${P.sombra("d10-so1", { x: 40, y: 20, s: 0.55, color: "#450a0a" })}${P.sombra("d10-so2", { x: 220, y: 40, s: 0.45, color: "#1c1917" })}</div>
    ${P.caja("d10-c1", "frown", "MIEDOS", 1080, 520, { size: 80, fondo: "#e0e7ff" })}${P.caja("d10-c2", "scale", "CULPA", 1400, 520, { size: 80, fondo: "#fecaca" })}
    ${A.rotulo("d10-r", "EL TERROR ESTÁ EN SU CABEZA", { y: 170, size: 96, color: "#fff" })}`, { fondo: "#9ca3af" });
  T.cortar("d10", t0, { tipo: "seco" });
  P.moverNiebla("d10-ni", t0, t1);
  vidaPersonaje("d10v", t0, t1, 7);
  add(`tl.fromTo("#d10-pe", {opacity:0, scale:0.3}, {opacity:1, scale:1, duration:0.5, ease:"back.out(2)", immediateRender:false}, ${r3(t0 + 0.8)});`); sfx("t-susurro", t0 + 0.8);
  const tc = S("Cada criatura está relacionada");
  A.mostrar("#d10-c1", tc + 1.6, 0.3, "opacity:0, y:60"); A.mostrar("#d10-c2", tc + 2.4, 0.3, "opacity:0, y:60"); sfx("pop", tc + 1.6); sfx("pop", tc + 2.4);
  pose("d10v", tc + 1.6, { bI: 30, bD: -30, aI: -150, aD: 150, cejas: 8, boca: BOCA.triste });
  const tv = S("El verdadero terror");
  add(`tl.to(["#d10-c1","#d10-c2"], {opacity:0, duration:0.25}, ${r3(tv)});`);
  A.ocultar("#d10-pe", tv + 0.1); A.mostrar("#d10-r", tv + 0.3, 0.35, "opacity:0, scale:1.3"); sfx("t-golpe", tv + 0.3);
}

// ================================================================== 11 · el perro que lo controlaba todo
{
  tar(10);
  const t0 = tIni(10), t1 = tFin(10);
  T.escena("d11", `<div class="cielo" style="background:linear-gradient(180deg,#1e293b,#0f172a)"></div>
    <div class="consola-m">${Array.from({ length: 6 }, (_, k) => `<div class="mon" id="d11-m${k}"></div>`).join("")}<div class="botonera">${Array.from({ length: 14 }, (_, k) => `<i id="d11-b${k}"></i>`).join("")}</div></div>
    <div class="silla"></div>
    ${w("d11-pw", 720, 560, B.perro("d11-pe", { x: 0, y: 0, w: 300, color: "#f59e0b", mancha: "#fff7ed" }))}
    ${P.caja("d11-c1", "key-round", "LLAVE<br>ESPECIAL", 1480, 140, { size: 80, fondo: "#fde68a" })}
    ${A.rotulo("d11-r", "¡ERA UN PERRO!", { y: 90, size: 130, color: "#facc15" })}`, { fondo: "#0f172a" });
  T.cortar("d11", t0, { tipo: "seco" });
  Array.from({ length: 6 }).forEach((_, k) => add(`tl.fromTo("#d11-m${k}", {opacity:0.4}, {opacity:1, duration:0.2, yoyo:true, repeat:${Math.floor((t1 - t0) / 0.4)}, delay:${k * 0.07}, immediateRender:false}, ${r3(t0)});`));
  const tl = S("Si consigues una llave especial");
  A.mostrar("#d11-c1", tl + 0.4, 0.3, "opacity:0, scale:0.4"); sfx("monedas", tl + 0.4);
  const tq = S("Y quien está a los mandos");
  A.ocultar("#d11-c1", tq);
  add(`tl.fromTo("#d11-pw", {opacity:0, y:120}, {opacity:1, y:0, duration:0.45, ease:"back.out(2)", immediateRender:false}, ${r3(tq + 2.0)});`);
  B.menearCola("d11-pe", tq + 2.4, t1);
  A.mostrar("#d11-r", S("Sí, un perro"), 0.35, "opacity:0, scale:1.5"); sfx("golpe", S("Sí, un perro"));
  B.ladrar("d11-pe", S("Sí, un perro") + 0.6, 2);
  Array.from({ length: 14 }).forEach((_, k) => add(`tl.fromTo("#d11-b${k}", {y:0}, {y:8, duration:0.1, yoyo:true, repeat:1, immediateRender:false}, ${r3(S("Sí, un perro") + 1.0 + (k % 7) * 0.15)});`));
}

// ================================================================== 12 · el juego que no iba a ser Silent Hill
{
  tar(11);
  const t0 = tIni(11), t1 = tFin(11);
  T.escena("d12", `<div class="cielo" style="background:linear-gradient(180deg,#44403c,#292524)"></div><div class="suelo" style="top:820px; background:#1c1917"></div>
    <div class="puerta-c"><i class="cad1"></i><i class="cad2"></i><b class="candado">${icono("lock-keyhole", { size: 110, color: "#0a0a0a", stroke: 2.4 })}</b></div>
    <div class="banio"><div class="agujero" id="d12-ag"></div></div>
    ${T.pj("d12-hw", "d12h", 1000, 340, 1, { camiseta: "#e7e5e4", pantalon: "#1f2937", pelo: "#292524" })}
    ${P.caja("d12-c1", "folder", "OTRO<br>PROYECTO", 640, 120, { size: 80 })}
    ${P.caja("d12-c2", "users", "EL ÚLTIMO DEL<br>TEAM SILENT", 640, 120, { size: 80, fondo: "#fecaca" })}`, { fondo: "#292524" });
  T.cortar("d12", t0, { tipo: "seco" });
  vidaPersonaje("d12h", t0, t1, 4);
  A.mostrar("#d12-c1", t0 + 1.4, 0.3, "opacity:0, scale:0.4"); sfx("pop", t0 + 1.4);
  const tv = S("Va de un hombre que no puede");
  A.ocultar("#d12-c1", tv);
  pose("d12h", tv + 0.5, { bD: -95, aD: -10, cejas: 6, boca: BOCA.triste });
  const ta = S("y un día aparece un agujero");
  add(`tl.fromTo("#d12-ag", {scale:0, rotation:0}, {scale:1, rotation:180, duration:1.2, ease:"power2.out", immediateRender:false}, ${r3(ta)});`); sfx("t-whoosh", ta);
  add(`tl.to("#d12-ag", {rotation:540, duration:${r3(t1 - ta - 1.2)}, ease:"none"}, ${r3(ta + 1.2)});`);
  pose("d12h", ta + 0.6, MIEDO);
  A.mostrar("#d12-c2", S("Y fue el último que hizo"), 0.3, "opacity:0, scale:0.4"); sfx("golpe-suave", S("Y fue el último que hizo"));
}

// ================================================================== 13 · la película
{
  tar(12);
  const t0 = tIni(12), t1 = tFin(12);
  T.escena("d13", `<div class="cielo" style="background:#0a0a0a"></div><div class="telon izq"></div><div class="telon der"></div>
    ${P.pantalla("d13-p", { x: 360, y: 120, ancho: 1200, fondo: "linear-gradient(180deg,#9ca3af,#e5e7eb)", contenido: `${A.edificios(17, { top: 250, alto: 300, color: "#57534e", luces: "#78716c" }).replace('class="ciudad"', 'class="ciudad" style="width:1200px"')}${P.niebla("d13-ni", { opacidad: 0.8 })}` })}
    <div class="butacas">${Array.from({ length: 12 }, () => "<i></i>").join("")}</div>
    ${P.caja("d13-c1", "clapperboard", "CHRISTOPHE GANS<br>DIRECTOR Y FAN", 120, 180, { size: 80, fondo: "#fde68a" })}
    ${P.caja("d13-c2", "music", "MÚSICA DE<br>AKIRA YAMAOKA", 1440, 180, { size: 80, fondo: "#c4b5fd" })}
    ${A.rotulo("d13-r", "2006", { y: 60, size: 130, color: "#facc15" })}`, { fondo: "#0a0a0a" });
  T.cortar("d13", t0, { tipo: "seco" });
  A.mostrar("#d13-p", t0 + 0.2, 0.4, "opacity:0, scale:0.85");
  A.mostrar("#d13-r", t0 + 0.4, 0.3, "opacity:0, y:-30");
  add(`tl.to("#d13-p-play", {scale:0, opacity:0, duration:0.25}, ${r3(t0 + 1.2)});`);
  add(`tl.fromTo("#d13-p-prog", {width:"0%"}, {width:"100%", duration:${r3(t1 - t0 - 1.5)}, ease:"none", immediateRender:false}, ${r3(t0 + 1.2)});`);
  P.moverNiebla("d13-ni", t0, t1);
  A.ocultar("#d13-r", S("La dirigió el francés"));
  A.mostrar("#d13-c1", S("La dirigió el francés") + 0.3, 0.3, "opacity:0, x:-80"); sfx("pop", S("La dirigió el francés") + 0.3);
  A.mostrar("#d13-c2", S("Y para la música de la película") + 0.8, 0.3, "opacity:0, x:80"); sfx("pop", S("Y para la música de la película") + 0.8);
}

// ================================================================== 14 · la demo que desapareció
{
  tar(13);
  const t0 = tIni(13), t1 = tFin(13);
  T.escena("d14", `<div class="pasillo" id="d14-pa"><i></i><i></i><i></i><i></i><i></i></div><div class="bombilla" id="d14-bo"></div>
    ${A.rotulo("d14-r", "P.T.", { y: 120, size: 200, color: "#f8fafc" })}
    ${P.caja("d14-c1", "repeat", "UN PASILLO<br>QUE SE REPITE", 1360, 200, { size: 80 })}
    <div class="sello-r" id="d14-ca" style="left:620px; top:420px">CANCELADO</div>
    ${P.consola("d14-co", "negra", { x: 880, y: 380, w: 480, etiqueta: "¡VALE MÁS!" })}`, { fondo: "#0a0a0a" });
  T.cortar("d14", t0, { tipo: "seco" });
  add(`tl.fromTo("#d14-pa", {scale:1}, {scale:1.6, duration:${r3(t1 - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  A.parpadear("#d14-bo", t0 + 0.5, 4);
  A.mostrar("#d14-r", t0 + 1.4, 0.35, "opacity:0, scale:1.5"); sfx("t-golpe", t0 + 1.4);
  const tp = S("Era solo un pasillo");
  A.ocultar("#d14-r", tp);
  A.mostrar("#d14-c1", tp + 0.2, 0.3, "opacity:0, x:80"); sfx("pop", tp + 0.2);
  add(`tl.fromTo("#d14-pa i", {opacity:1}, {opacity:0.4, duration:0.4, stagger:0.2, yoyo:true, repeat:5, immediateRender:false}, ${r3(tp + 0.5)});`); sfx("t-latido", tp + 1.4);
  const tr = S("revelaba que era el anuncio");
  A.ocultar("#d14-c1", tr - 1.2);
  // pantalla de revelación
  T.escena("d14b", `<div class="cielo" style="background:radial-gradient(circle,#44403c,#0a0a0a)"></div>
    ${A.rotulo("d14-r2", "NUEVO SILENT HILL", { y: 200, size: 140, color: "#f8fafc" })}
    ${P.caja("d14-k", "gamepad-2", "HIDEO<br>KOJIMA", 480, 520, { size: 80 })}${P.caja("d14-g", "clapperboard", "GUILLERMO<br>DEL TORO", 1080, 520, { size: 80 })}
    <div class="sello-r" id="d14-ca2" style="left:600px; top:330px">CANCELADO</div>`, { fondo: "#0a0a0a" });
  T.cortar("d14b", tr - 1.0, { tipo: "glitch" });
  A.mostrar("#d14-r2", tr - 0.8, 0.35, "opacity:0, scale:1.3"); sfx("golpe", tr - 0.8);
  A.mostrar("#d14-k", tr + 1.6, 0.3, "opacity:0, y:60"); A.mostrar("#d14-g", tr + 2.6, 0.3, "opacity:0, y:60"); sfx("pop", tr + 1.6); sfx("pop", tr + 2.6);
  const tc = S("Pero el proyecto se canceló");
  add(`tl.fromTo("#d14-ca2", {opacity:0, scale:2.5, rotation:-30}, {opacity:1, scale:1, rotation:-12, duration:0.25, ease:"power4.in", immediateRender:false}, ${r3(tc + 0.8)});`); sfx("golpe", tc + 1.05);
  const tv = S("Y las consolas que todavía");
  T.cortar("d14", tv, { tipo: "seco" });
  add(`tl.set(["#d14-r","#d14-c1"], {opacity:0}, ${r3(tv)});`);
  A.mostrar("#d14-co", tv + 0.3, 0.35, "opacity:0, y:80"); sfx("monedas", tv + 1.6);
}

// ================================================================== 15 · Silent Hill 2 vuelve
{
  tar(14);
  const t0 = tIni(14), t1 = tFin(14);
  T.escena("d15", `<div class="cielo" style="background:linear-gradient(180deg,#0c4a6e,#082f49)"></div>
    <div class="caja-j" id="d15-a" style="left:260px"><b>2001</b><span>ORIGINAL</span></div>
    <div class="flecha-g" id="d15-fl">${icono("arrow-right", { size: 160, color: "#facc15", stroke: 3 })}</div>
    <div class="caja-j nueva" id="d15-b" style="left:1160px"><b>2024</b><span>REMAKE</span></div>
    ${P.caja("d15-c1", "map-pin", "BLOOBER TEAM<br>POLONIA", 760, 120, { size: 80 })}
    ${P.caja("d15-c2", "frown", "¿LO ESTROPEARÁN?", 700, 120, { size: 80, fondo: "#fecaca" })}
    ${P.numero("d15-n", "0", { y: 380, size: 220, color: "#fff" })}
    ${A.rotulo("d15-r", "COPIAS (ABRIL 2026)", { y: 640, size: 90, color: "#bae6fd" })}`, { fondo: "#082f49" });
  T.cortar("d15", t0, { tipo: "seco" });
  A.mostrar("#d15-a", t0 + 0.3, 0.35, "opacity:0, x:-120"); sfx("whoosh", t0 + 0.3);
  A.mostrar("#d15-fl", t0 + 1.0, 0.3, "opacity:0, x:-60");
  A.mostrar("#d15-b", t0 + 1.5, 0.35, "opacity:0, x:120"); sfx("golpe-suave", t0 + 1.5);
  A.mostrar("#d15-c1", S("hecho por el estudio polaco"), 0.3, "opacity:0, y:-40"); sfx("pop", S("hecho por el estudio polaco"));
  const tm = S("Muchos fans tenían miedo");
  A.ocultar("#d15-c1", tm);
  A.mostrar("#d15-c2", tm + 0.3, 0.3, "opacity:0, scale:0.4"); sfx("pop", tm + 0.3);
  const te = S("Pero fue un éxito enorme");
  add(`tl.to(["#d15-a","#d15-fl","#d15-b","#d15-c2"], {opacity:0, duration:0.3}, ${r3(te)});`);
  A.mostrar("#d15-n", te + 0.4, 0.3, "opacity:0, scale:0.6");
  P.contar("d15-n", 0, 6000000, te + 0.6, te + 3.8, (v) => P.mil(v));
  A.mostrar("#d15-r", te + 1.0, 0.3, "opacity:0, y:30");
}

// ================================================================== 16 · Silent Hill en Japón
{
  tar(15);
  const t0 = tIni(15), t1 = tFin(15);
  T.escena("d16", `<div class="cielo" style="background:linear-gradient(180deg,#d6d3d1,#f5f5f4)"></div>
    <div class="casas-j">${[0, 1, 2, 3].map((k) => `<div class="casa-j" style="left:${80 + k * 430}px"><i></i></div>`).join("")}</div>
    ${A.suelo(780, "#57534e", { linea: false })}
    <div class="flores">${Array.from({ length: 22 }, (_, k) => `<i id="d16-f${k}" style="left:${40 + k * 86}px; top:${700 + (k % 3) * 28}px"></i>`).join("")}</div>
    ${P.niebla("d16-ni", { opacidad: 0.55 })}
    ${A.rotulo("d16-r", "JAPÓN · AÑOS 60", { y: 170, size: 120, color: "#be123c" })}
    ${P.caja("d16-c1", "feather", "GUION DE<br>RYUKISHI07", 1340, 250, { size: 80, fondo: "#fbcfe8" })}
    ${P.numero("d16-n", "0", { y: 360, size: 220, color: "#fff" })}`, { fondo: "#d6d3d1" });
  T.cortar("d16", t0, { tipo: "seco" });
  P.moverNiebla("d16-ni", t0, t1);
  const tp = S("Por primera vez, la historia");
  Array.from({ length: 22 }).forEach((_, k) => add(`tl.fromTo("#d16-f${k}", {scale:0, opacity:0}, {scale:1, opacity:1, duration:0.3, ease:"back.out(2)", immediateRender:false}, ${r3(tp + 0.5 + k * 0.08)});`));
  A.mostrar("#d16-r", tp + 2.2, 0.35, "opacity:0, scale:1.3"); sfx("golpe-suave", tp + 2.2);
  const tg = S("El guion lo escribió");
  A.ocultar("#d16-r", tg);
  A.mostrar("#d16-c1", tg + 0.4, 0.3, "opacity:0, x:80"); sfx("pop", tg + 0.4);
  const te = S("Y también fue un éxito");
  A.ocultar("#d16-c1", te);
  A.mostrar("#d16-n", te + 0.3, 0.3, "opacity:0, scale:0.6");
  P.contar("d16-n", 0, 2000000, te + 0.5, te + 3.0, (v) => P.mil(v));
}

// ================================================================== 17 · el creador que se fue
{
  tar(16);
  const t0 = tIni(16), t1 = tFin(16);
  T.escena("d17", `${A.cielo("#bfdbfe", "#eff6ff")}${A.suelo(760, "#64748b")}
    <div class="edif-e" style="left:80px"><b>KONAMI</b><i></i></div><div class="edif-e azul" style="left:1300px"><b>SONY</b><i></i></div>
    ${T.pj("d17-tw", "d17t", 380, 280, 1, { camiseta: "#1e293b", pantalon: "#334155", pelo: "#0a0a0a" })}
    ${P.caja("d17-c1", "moon", "SIREN", 760, 120, { size: 80, fondo: "#fecaca" })}${P.caja("d17-c2", "orbit", "GRAVITY<br>RUSH", 1060, 120, { size: 80, fondo: "#e0e7ff" })}`, { fondo: "#bfdbfe" });
  T.cortar("d17", t0, { tipo: "seco" });
  vidaPersonaje("d17t", t0, S("se fue de Konami"), 3);
  const ts = S("Se unió a Sony");
  T.andar("d17t", "d17-tw", S("se fue de Konami") - 0.3, ts + 0.4, { x0: 0, x1: 640, sonido: false });
  A.mostrar("#d17-c1", ts + 1.6, 0.3, "opacity:0, scale:0.4"); sfx("pop", ts + 1.6);
  A.mostrar("#d17-c2", S("Y años después") + 0.8, 0.3, "opacity:0, scale:0.4"); sfx("pop", S("Y años después") + 0.8);
  pose("d17t", ts + 1.6, BRAZOS_ARRIBA);
}

// ================================================================== 18 · más viva que nunca
{
  tar(17);
  const t0 = tIni(17), t1 = tFin(17);
  T.escena("d18", `${pueblo("d18", 29, { niebla: 0.6 })}
    ${P.pantalla("d18-p", { x: 160, y: 190, ancho: 820, fondo: "linear-gradient(180deg,#44403c,#a8a29e)", contenido: `${P.niebla("d18-ni2", { opacidad: 0.7 })}` })}
    ${P.caja("d18-c1", "clapperboard", "RETURN TO<br>SILENT HILL · 2026", 1120, 200, { size: 80, fondo: "#fde68a" })}
    ${P.numero("d18-n", "0", { y: 330, size: 210, color: "#fff" })}
    ${A.rotulo("d18-r", "COPIAS DE LA SAGA", { y: 580, size: 90, color: "#1f2937" })}
    ${A.rotulo("d18-r2", "LA NIEBLA SIGUE<br>DANDO MIEDO", { y: 300, size: 140, color: "#f8fafc" })}`, { fondo: "#9ca3af" });
  T.cortar("d18", t0, { tipo: "seco" });
  P.moverNiebla("d18-ni", t0, t1);
  const tc = S("En 2026 se estrenó");
  A.mostrar("#d18-p", tc, 0.35, "opacity:0, scale:0.8");
  A.mostrar("#d18-c1", tc + 0.6, 0.3, "opacity:0, x:80"); sfx("pop", tc + 0.6);
  const tt = S("Y en total, la saga");
  add(`tl.to(["#d18-p","#d18-c1"], {opacity:0, duration:0.25}, ${r3(tt)});`);
  A.mostrar("#d18-n", tt + 0.2, 0.3, "opacity:0, scale:0.6");
  P.contar("d18-n", 0, 10000000, tt + 0.4, tt + 3.4, (v) => P.mil(v));
  A.mostrar("#d18-r", tt + 0.8, 0.3, "opacity:0, y:30");
  const tf = S("Más de veinticinco años");
  add(`tl.to(["#d18-n","#d18-r"], {opacity:0, duration:0.25}, ${r3(tf)});`);
  A.mostrar("#d18-r2", tf + 0.3, 0.4, "opacity:0, scale:1.3"); sfx("t-golpe", tf + 0.3);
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
.reticula { position:absolute; left:0; right:0; top:200px; height:360px; opacity:0; background:repeating-linear-gradient(90deg,transparent 0 58px,#0a0a0a 58px 62px), repeating-linear-gradient(0deg,transparent 0 58px,#0a0a0a 58px 62px); }
.medidor-e { position:absolute; left:1230px; top:520px; width:520px; height:90px; border-radius:20px; background:#1f2937; border:8px solid #0a0a0a; overflow:hidden; opacity:0; }
.medidor-e i { position:absolute; left:0; top:0; bottom:0; width:100%; background:#22c55e; }
.medidor-e span { position:absolute; left:20px; top:10px; z-index:2; font-family:"Anton", sans-serif; font-size:50px; color:#fff; -webkit-text-stroke:6px #0a0a0a; paint-order:stroke fill; }
.placa { position:absolute; width:520px; padding:16px 0; border-radius:16px; background:#15803d; border:8px solid #f8fafc; box-shadow:0 0 0 8px #0a0a0a, 0 16px 0 8px rgba(0,0,0,.3); text-align:center; opacity:0; z-index:6; }
.placa b { font-family:"Anton", sans-serif; font-weight:400; font-size:72px; color:#fff; }
.placa i { position:absolute; left:50%; top:100%; width:22px; height:500px; margin-left:-11px; background:#64748b; border:6px solid #0a0a0a; z-index:-1; }
.placa.amar { background:#ca8a04; width:620px; }
.globo { position:absolute; left:300px; top:180px; width:640px; height:640px; border-radius:50%; background:radial-gradient(circle at 35% 35%,#38bdf8,#0369a1); border:10px solid #0a0a0a; box-shadow:0 18px 0 rgba(0,0,0,.35); }
.globo .pais { position:absolute; padding:8px 22px; border-radius:20px; background:#fff; border:7px solid #0a0a0a; font-family:"Anton", sans-serif; font-size:56px; color:#0a0a0a; opacity:0; }
.globo .ruta { position:absolute; inset:0; overflow:visible; }
.eq { position:absolute; left:560px; top:420px; width:800px; height:380px; display:flex; align-items:flex-end; justify-content:space-between; }
.eq i { width:38px; height:calc(80px + (var(--k) * 37px) % 300px); border-radius:10px; background:linear-gradient(180deg,#f0abfc,#7c3aed); border:5px solid #0a0a0a; }
.nota { position:absolute; left:440px; top:260px; font-size:160px; color:#f0abfc; -webkit-text-stroke:6px #0a0a0a; opacity:0; }
.ovni { position:absolute; left:640px; top:60px; width:520px; overflow:visible; z-index:5; }
.rayo-ovni { position:absolute; left:760px; top:230px; width:300px; height:540px; background:linear-gradient(180deg,rgba(74,222,128,.9),rgba(74,222,128,.15)); clip-path:polygon(35% 0,65% 0,100% 100%,0 100%); opacity:0; z-index:4; }
.sobre { position:absolute; left:660px; top:420px; width:600px; height:380px; background:#fef3c7; border:9px solid #0a0a0a; border-radius:12px; opacity:0; z-index:6; }
.sobre-t { position:absolute; left:-9px; right:-9px; top:-9px; height:240px; background:#fde68a; border:9px solid #0a0a0a; clip-path:polygon(0 0,100% 0,50% 100%); }
.carta { position:absolute; left:700px; top:420px; width:520px; padding:40px; background:#fffbeb; border:8px solid #0a0a0a; border-radius:10px; opacity:0; z-index:5; box-shadow:0 14px 0 rgba(0,0,0,.3); }
.carta p { margin:0; font-family:"Anton", sans-serif; font-size:70px; line-height:1.1; color:#1c1917; }
.carta b { display:block; margin-top:20px; text-align:right; font-family:"Anton", sans-serif; font-weight:400; font-size:60px; color:#9f1239; }
.pensamiento { position:absolute; left:620px; top:120px; width:420px; height:300px; border-radius:50%; background:rgba(255,255,255,.85); border:8px solid #0a0a0a; opacity:0; overflow:hidden; z-index:6; }
.consola-m { position:absolute; left:200px; top:140px; width:1520px; height:520px; background:#334155; border:10px solid #0a0a0a; border-radius:24px; display:grid; grid-template-columns:repeat(3,1fr); gap:20px; padding:30px; }
.mon { height:150px; border-radius:14px; background:linear-gradient(135deg,#22c55e,#064e3b); border:7px solid #0a0a0a; }
.botonera { grid-column:1 / span 3; display:flex; justify-content:space-around; align-items:center; }
.botonera i { width:60px; height:60px; border-radius:50%; background:#ef4444; border:6px solid #0a0a0a; }
.botonera i:nth-child(3n) { background:#facc15; } .botonera i:nth-child(3n+1) { background:#3b82f6; }
.silla { position:absolute; left:700px; top:760px; width:340px; height:240px; background:#7c2d12; border:9px solid #0a0a0a; border-radius:30px 30px 0 0; }
.puerta-c { position:absolute; left:160px; top:160px; width:420px; height:660px; background:#57534e; border:10px solid #0a0a0a; }
.puerta-c .cad1, .puerta-c .cad2 { position:absolute; left:-40px; width:500px; height:30px; background:repeating-linear-gradient(90deg,#a8a29e 0 30px,#57534e 30px 40px); border:5px solid #0a0a0a; }
.puerta-c .cad1 { top:220px; transform:rotate(18deg); } .puerta-c .cad2 { top:220px; transform:rotate(-18deg); }
.candado { position:absolute; left:140px; top:180px; padding:10px; border-radius:20px; background:#facc15; border:7px solid #0a0a0a; }
.banio { position:absolute; left:1200px; top:160px; width:600px; height:660px; background:repeating-linear-gradient(0deg,#e7e5e4 0 60px,#d6d3d1 60px 64px), repeating-linear-gradient(90deg,transparent 0 60px,#d6d3d1 60px 64px); border:10px solid #0a0a0a; overflow:hidden; }
.agujero { position:absolute; left:160px; top:180px; width:280px; height:320px; border-radius:50%; background:radial-gradient(circle,#0a0a0a 30%,#450a0a 60%,#1c1917); border:8px solid #0a0a0a; box-shadow:0 0 0 14px rgba(28,25,23,.5); }
.telon { position:absolute; top:0; width:260px; height:1080px; background:repeating-linear-gradient(90deg,#7f1d1d 0 40px,#991b1b 40px 80px); }
.telon.izq { left:0; } .telon.der { right:0; }
.butacas { position:absolute; left:0; right:0; top:860px; height:220px; display:flex; justify-content:space-around; }
.butacas i { width:120px; height:200px; border-radius:40px 40px 0 0; background:#450a0a; border:7px solid #0a0a0a; }
.pasillo { position:absolute; inset:0; background:#1c1917; }
.pasillo i { position:absolute; left:50%; top:50%; border:10px solid #57534e; transform:translate(-50%,-50%); }
.pasillo i:nth-child(1) { width:1800px; height:1000px; } .pasillo i:nth-child(2) { width:1300px; height:740px; } .pasillo i:nth-child(3) { width:900px; height:520px; }
.pasillo i:nth-child(4) { width:600px; height:350px; } .pasillo i:nth-child(5) { width:360px; height:210px; background:#0a0a0a; }
.bombilla { position:absolute; left:930px; top:120px; width:60px; height:80px; border-radius:50% 50% 40% 40%; background:#fef9c3; box-shadow:0 0 80px 40px rgba(254,249,195,.35); }
.sello-r { position:absolute; padding:10px 30px; border:10px solid #dc2626; border-radius:16px; color:#dc2626; font-family:"Anton", sans-serif; font-size:100px; background:rgba(255,255,255,.88); opacity:0; z-index:8; }
.caja-j { position:absolute; top:260px; width:460px; height:560px; border-radius:20px; background:linear-gradient(180deg,#57534e,#1c1917); border:10px solid #0a0a0a; display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; box-shadow:0 18px 0 rgba(0,0,0,.35); }
.caja-j b { font-family:"Anton", sans-serif; font-weight:400; font-size:150px; color:#e7e5e4; line-height:1; }
.caja-j span { font-family:"Anton", sans-serif; font-size:64px; color:#fca5a5; }
.caja-j.nueva { background:linear-gradient(180deg,#9ca3af,#334155); }
.flecha-g { position:absolute; left:860px; top:460px; opacity:0; }
.casa-j { position:absolute; top:430px; width:360px; height:350px; background:#e7e5e4; border:9px solid #0a0a0a; }
.casa-j::before { content:""; position:absolute; left:-50px; right:-50px; top:-120px; height:130px; background:#44403c; border:9px solid #0a0a0a; clip-path:polygon(12% 0,88% 0,100% 100%,0 100%); }
.casa-j i { position:absolute; left:110px; top:120px; width:140px; height:230px; background:repeating-linear-gradient(90deg,#fef3c7 0 30px,#78350f 30px 36px); border:6px solid #0a0a0a; }
.flores i { position:absolute; width:60px; height:60px; border-radius:50%; background:radial-gradient(circle,#fca5a5 10%,#dc2626 40%,#7f1d1d 75%); border:5px solid #0a0a0a; opacity:0; z-index:5; }
.edif-e { position:absolute; top:300px; width:520px; height:460px; background:#e2e8f0; border:9px solid #0a0a0a; }
.edif-e b { display:block; margin:30px; padding:14px; border-radius:14px; background:#f8fafc; color:#0f172a; border:6px solid #0a0a0a; font-family:"Anton", sans-serif; font-weight:400; font-size:72px; text-align:center; }
.edif-e.azul b { background:#e2e8f0; }
.edif-e i { position:absolute; left:180px; bottom:0; width:160px; height:220px; background:#334155; border:7px solid #0a0a0a; border-bottom:none; }
`,
  clave: ["Silent", "Hill", "dieciocho", "1999", "PlayStation", "Konami", "Team", "niebla", "potencia", "radio", "ruido", "monstruo", "Harry", "Cheryl", "soldado", "calles", "escritores",
    "Bradbury", "Koontz", "Matheson", "Bachman", "Stephen", "King", "japonés", "Japón", "Akira", "Yamaoka", "productor", "extraterrestres", "broma", "carta", "Mary", "James", "tres", "años",
    "miedos", "culpa", "perro", "llave", "Room", "agujero", "2006", "Christophe", "Gans", "P.T.", "Kojima", "Guillermo", "Toro", "canceló", "2024", "remake", "Bloober", "seis", "millones",
    "2025", "sesenta", "Ryukishi07", "dos", "Toyama", "Sony", "Siren", "Gravity", "Rush", "2026", "diez", "comentarios"],
});
