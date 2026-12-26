// Largo 02 · 18 detalles de los personajes y los animales de GTA 6 (1920×1080, ~8:10).
// Datos: detalles mostrados en gameplay en «50 DETALLES INCREÍBLES de GTA 6» (Vista Gamer), reescritos y sin usar sus imágenes.
// Arte propio: el muñeco del canal hace de jugador; los demás son personajes genéricos (sin Jason, Lucía ni logos de Rockstar).
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
import * as B from "../arte2.mjs";
const { T, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, MASCOTA, icono } = A;

A.iniciar(path.dirname(fileURLToPath(import.meta.url)), {});
const S = A.S, Sf = A.Sf;
const TOTAL = 18;
const NUM = ["uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve", "diez", "once", "doce", "trece", "catorce", "quince", "dieciséis", "diecisiete", "dieciocho"];
// [título, icono, color, primera frase del contenido]
const D = [
  ["La gente tiene memoria", "brain", "#fca5a5", "Si te pones a pelear"],
  ["No sigas a la gente", "footprints", "#c4b5fd", "Si te pones detrás"],
  ["Los testigos", "siren", "#93c5fd", "Si pasas delante"],
  ["Las casas ajenas", "house", "#fcd34d", "En GTA 6 puedes entrar"],
  ["La gente también come", "pizza", "#fdba74", "Por la ciudad te puedes cruzar"],
  ["Perros y gatos", "cat", "#f9a8d4", "Todos los perros y gatos"],
  ["No regañes al perro", "megaphone", "#fde68a", "Si le gritas"],
  ["El perro defiende", "shield", "#86efac", "Y al revés también"],
  ["Animales asustados", "rabbit", "#a5f3fc", "Si un perro se pone agresivo"],
  ["El parque abandonado", "ferris-wheel", "#d8b4fe", "En el mapa hay un parque"],
  ["La pistola táser", "zap", "#fde047", "Si le disparas a alguien con una táser"],
  ["Fuera de combate", "heart-pulse", "#fca5a5", "Si dejas a alguien fuera"],
  ["Lucía se impacienta", "hourglass", "#f0abfc", "Si estás con Lucía"],
  ["El modo cine", "clapperboard", "#94a3b8", "Si te quedas quieto en un sitio"],
  ["Las dos manos", "sandwich", "#fdba74", "En las tiendas puedes comprar dos"],
  ["El gimnasio", "dumbbell", "#67e8f9", "Jason y Lucía no levantan"],
  ["Cada uno recarga", "repeat", "#cbd5e1", "Jason y Lucía no usan"],
  ["Mascotas muy raras", "egg", "#bef264", "Por la calle verás gente"],
];
const tTar = (k) => S(`Detalle número ${NUM[k]}:`);
const tIni = (k) => S(D[k][3]);
const tOut = S("Y estos fueron dieciocho");
const tFin = (k) => (k + 1 < D.length ? tTar(k + 1) : tOut);
const tar = (k) => A.tarjeta(k + 1, D[k][0], tTar(k), { color: D[k][2], icono: D[k][1] });
const P = A.pjPunto;
const w = (id, x, y, inner, extra = "") => `<div class="w" id="${id}" style="left:${x}px; top:${y}px;${extra}">${inner}</div>`;
// colores de los personajes de la calle
const C = {
  naranja: { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" },
  morada: { camiseta: "#a855f7", pantalon: "#1e293b", pelo: "#7c2d12", melena: true },
  roja: { camiseta: "#ef4444", pantalon: "#0f172a", pelo: "#facc15" },
  azul: { camiseta: "#0ea5e9", pantalon: "#334155", pelo: "#292524" },
  amarillo: { camiseta: "#facc15", pantalon: "#1e3a8a", pelo: "#78350f", melena: true },
  turquesa: { camiseta: "#14b8a6", pantalon: "#1f2937", pelo: "#0a0a0a" },
  rosa: { camiseta: "#ec4899", pantalon: "#312e81", pelo: "#451a03", melena: true },
  gris: { camiseta: "#92400e", pantalon: "#57534e", pelo: "#d6d3d1", piel: "#e0b48c" },
};
// poses útiles
const PUNOS = { bI: 25, bD: -25, aI: -150, aD: 150, cejas: 8, boca: BOCA.triste };
const REPOSO = { bI: 0, bD: 0, aI: 0, aD: 0, cejas: 0, boca: BOCA.sonrisa };
const SENALA = { bD: -95, aD: -10 };
const ASUSTADO = { bI: 150, bD: -150, aI: -30, aD: 30, cejas: -8, boca: BOCA.oh };
/** Gira a un personaje (mira al otro lado). */
const girar = (pj, t, lado = -1) => add(`tl.to("#${pj}", {scaleX:${lado}, transformOrigin:"50% 50%", duration:0.15}, ${r3(t)});`);
/** Sentarse: baja el cuerpo y encoge las piernas. */
function sentar(pj, wrap, t, baja = 110) {
  add(`tl.to(["#${pj}-piernaI","#${pj}-piernaD"], {scaleY:0.35, svgOrigin:"110 300", duration:0.3}, ${r3(t)});`);
  add(`tl.to("#${wrap}", {y:"+=${baja}", duration:0.3, ease:"power2.out"}, ${r3(t)});`);
}

T.CAPAS.push(A.PROG);
// ------------------------------------------------------------------ intro
const tEmp = S("Empezamos.");
A.intro("18 detalles de los NPCs de GTA 6", "y de sus animales", tTar(0));
{ // la intro enseña de qué va: gente que recuerda, se asusta, mascotas que defienden
  const ics = [["brain", "RECUERDAN", S("Se acuerdan de lo que")], ["angry", "SE ENFADAN", S("Se acuerdan de lo que") + 1.6], ["dog", "MASCOTAS", S("Se acuerdan de lo que") + 3.4]];
  T.CAPAS.push(`<div id="intro-ics" data-layout-ignore>${ics.map(([ic, tx], k) => `<div class="caja-ic" id="iic${k}">${icono(ic, { size: 90, color: "#0a0a0a", stroke: 2.4 })}<b>${tx}</b></div>`).join("")}</div>`);
  ics.forEach(([, , t], k) => { A.mostrar(`#iic${k}`, t, 0.3, "opacity:0, y:40, scale:0.6"); sfx("pop", t); });
  A.ocultar("#intro-ics", S("Hoy te traigo"));
}
D.forEach(([tit], k) => {
  A.marcador(k + 1, TOTAL, tit, tIni(k), tFin(k));
  A.clip(`d${String(k + 1).padStart(2, "0")}`, tIni(k) + 0.4, tFin(k) - 0.3);
});
A.presentador(tIni(0) - 0.2, tOut);

// ================================================================== 1 · la gente tiene memoria
{
  tar(0);
  const t0 = tIni(0), t1 = tFin(0);
  const calle = (n) => `${A.cielo("#7dd3fc", "#e0f2fe")}${A.edificios(n, { top: 260, alto: 460, color: "#cbd5e1", luces: "#94a3b8" })}${A.suelo(760, "#64748b", { linea: false })}`;
  T.escena("d1a", `${calle(4)}
    ${T.pj("d1-pjw", "d1pj", 420, 280, 1, MASCOTA)}
    ${T.pj("d1-nw", "d1n", 860, 280, 1, C.naranja)}
    ${A.boom("d1-b", "¡PAF!", { x: 620, y: 220, s: 0.9 })}
    ${B.signo("d1-s", "circle-alert", { x: 920, y: 160, size: 100, color: "#ef4444" })}
    ${A.rotulo("d1-r", "SE DEFIENDE", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#7dd3fc" });
  T.cortar("d1a", t0, { tipo: "seco" });
  vidaPersonaje("d1pj", t0, t1, 3); vidaPersonaje("d1n", t0, t1, 4);
  const tp = t0 + 1.0;
  add(`tl.to("#d1-pjw", {x:180, duration:0.25, ease:"power2.in"}, ${r3(tp)});`);
  pose("d1pj", tp, { bD: -95, aD: -5, boca: BOCA.abierta, dur: 0.2 });
  A.estallar("d1-b", tp + 0.25);
  add(`tl.to("#d1-nw", {x:60, rotation:6, duration:0.2, ease:"power2.out"}, ${r3(tp + 0.25)});`);
  add(`tl.to("#d1-nw", {rotation:0, duration:0.3}, ${r3(tp + 0.5)});`);
  add(`tl.to("#d1-pjw", {x:60, duration:0.4}, ${r3(tp + 0.5)});`);
  pose("d1pj", tp + 0.5, REPOSO);
  A.mostrar("#d1-s", tp + 0.5, 0.25, "opacity:0, scale:0.3");
  pose("d1n", tp + 0.6, PUNOS);
  A.mostrar("#d1-r", tp + 1.2, 0.3, "opacity:0, y:-30");
  add(`tl.to("#d1-nw", {x:20, duration:0.18, yoyo:true, repeat:7}, ${r3(tp + 1.0)});`);
  // noche: te vas y duermes
  T.escena("d1b", `<div class="cielo" style="background:linear-gradient(180deg,#0f172a,#312e81)"></div>${A.estrellas(140, 3)}
    <div style="position:absolute; left:1250px; top:110px; width:170px; height:170px; border-radius:50%; background:#fef9c3; box-shadow:0 0 70px 20px rgba(254,249,195,.35)"></div>
    ${A.edificios(4, { top: 260, alto: 460, color: "#1e293b", luces: "#fde68a" })}${A.suelo(760, "#1e293b", { linea: false })}
    ${w("d1-zw", 560, 200, `<div class="zzz" id="d1-z">Z<small>Z</small><small>z</small></div>`)}
    ${A.rotulo("d1-r2", "AL DÍA SIGUIENTE…", { y: 520, size: 110, color: "#fde68a" })}`, { fondo: "#0f172a" });
  const tn = S("Si te vas, duermes");
  T.cortar("d1b", tn, { tipo: "negro" });
  add(`tl.fromTo("#d1-z", {opacity:0, y:40, scale:0.6}, {opacity:1, y:-30, scale:1.1, duration:1.2, ease:"sine.out", immediateRender:false}, ${r3(tn + 0.2)});`);
  A.mostrar("#d1-r2", tn + 1.6, 0.35, "opacity:0, scale:1.4");
  sfx("whoosh", tn + 1.6);
  // vuelve: le reconoce
  T.escena("d1c", `${calle(4)}
    ${T.pj("d1-pj2w", "d1pj2", 120, 280, 1, MASCOTA)}
    ${T.pj("d1-n2w", "d1n2", 900, 280, 1, C.naranja)}
    ${B.signo("d1-s2", "circle-alert", { x: 960, y: 160, size: 100, color: "#ef4444" })}
    ${B.bocadillo("d1-bo", "¡TÚ OTRA VEZ!", { x: 1080, y: 140, w: 400, size: 54 })}
    ${A.rotulo("d1-r3", "TE RECUERDAN", { y: 110, size: 120, color: "#fca5a5" })}`, { fondo: "#7dd3fc" });
  const tv = S("Y en cuanto te ve");
  T.cortar("d1c", tv - 1.2, { tipo: "seco" });
  T.andar("d1pj2", "d1-pj2w", tv - 1.1, tv + 0.6, { x0: -200, x1: 320, sonido: false });
  vidaPersonaje("d1n2", tv - 1.2, t1, 8); vidaPersonaje("d1pj2", tv + 0.6, t1, 9);
  A.mostrar("#d1-s2", tv + 0.5, 0.25, "opacity:0, scale:0.3"); sfx("golpe-suave", tv + 0.5);
  B.decir("d1-bo", tv + 1.0, S("rencorosos") + 0.3);
  pose("d1n2", tv + 0.9, PUNOS);
  pose("d1pj2", tv + 1.1, { ...ASUSTADO, dur: 0.2 });
  add(`tl.to("#d1-n2w", {x:-150, duration:${r3(S("rencorosos") - tv - 1)}, ease:"power1.in"}, ${r3(tv + 1.2)});`);
  A.mostrar("#d1-r3", S("rencorosos"), 0.3, "opacity:0, scale:1.5"); sfx("golpe", S("rencorosos"));
  // piénsatelo: tu barrio
  A.ocultar("#d1-r3", S("piénsatelo") - 0.2);
  T.andar("d1pj2", "d1-pj2w", S("piénsatelo"), t1 - 0.2, { x0: 0, x1: -500, sonido: false });
  pose("d1pj2", S("piénsatelo"), REPOSO);
}

// ================================================================== 2 · no sigas a la gente
{
  tar(1);
  const t0 = tIni(1), t1 = tFin(1);
  T.escena("d2", `${A.cielo("#c4b5fd", "#f5f3ff")}
    <div id="d2-fondo" style="position:absolute; left:0; top:0; width:3000px; height:1080px">${A.edificios(11, { top: 260, alto: 460, color: "#a78bfa", luces: "#ede9fe" }).replace('class="ciudad"', 'class="ciudad" style="width:3000px"')}</div>
    ${A.suelo(760, "#6d28d9", { linea: false })}
    ${T.pj("d2-pjw", "d2pj", 260, 280, 1, MASCOTA)}
    ${T.pj("d2-nw", "d2n", 860, 280, 1, C.morada)}
    ${w("d2-relw", 600, 150, `<div class="reloj" id="d2-rel">${icono("timer", { size: 80, color: "#0a0a0a", stroke: 2.6 })}<b>1 MIN</b></div>`)}
    ${B.signo("d2-s", "eye", { x: 920, y: 150, size: 100, color: "#fff" })}
    ${B.bocadillo("d2-bo", "¡DEJA DE SEGUIRME!", { x: 1060, y: 130, w: 470, size: 52 })}
    <div class="medidor" id="d2-m" style="left:1120px; top:330px"><i id="d2-mi"></i></div>
    ${A.rotulo("d2-mt", "ENFADO", { x: 1120, y: 260, w: 380, size: 54, color: "#fff" })}
    ${A.boom("d2-b", "¡CUCHILLO!", { x: 1000, y: 220, s: 1.1, color: "#f87171" })}
    ${A.rotulo("d2-r", "COMO EN LA VIDA REAL", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#c4b5fd" });
  T.cortar("d2", t0, { tipo: "seco" });
  // caminan los dos; la ciudad pasa
  const tg = S("Primero se gira");
  add(`tl.fromTo("#d2-fondo", {x:0}, {x:-900, duration:${r3(tg - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  T.andar("d2n", "d2-nw", t0, tg, { sonido: false }); T.andar("d2pj", "d2-pjw", t0, tg, { sonido: false, paso: 0.32 });
  A.mostrar("#d2-rel", t0 + 0.6, 0.3, "opacity:0, scale:0.4");
  add(`tl.fromTo("#d2-rel svg", {rotation:0}, {rotation:360, transformOrigin:"50% 50%", duration:${r3(tg - t0 - 1)}, ease:"none", immediateRender:false}, ${r3(t0 + 0.9)});`);
  A.ocultar("#d2-relw", tg);
  // se gira y mira fijamente
  girar("d2n", tg, -1); sfx("whoosh", tg);
  A.mostrar("#d2-s", tg + 0.2, 0.25, "opacity:0, scale:0.3");
  pose("d2n", tg + 0.2, { cejas: 8, boca: BOCA.triste });
  pose("d2pj", tg + 0.4, { cejas: -6, boca: BOCA.oh });
  vidaPersonaje("d2n", tg, t1, 3); vidaPersonaje("d2pj", tg, t1, 5);
  const ta = S("Luego te avisa");
  A.ocultar("#d2-s", ta);
  B.decir("d2-bo", ta, S("se va enfadando"));
  pose("d2n", ta, { ...SENALA, bD: 95 }); // señala hacia atrás (está girada)
  // el enfado sube
  const te = S("se va enfadando");
  A.mostrar("#d2-m", te, 0.3, "opacity:0, scale:0.5"); A.mostrar("#d2-mt", te, 0.3, "opacity:0, y:-20");
  add(`tl.fromTo("#d2-mi", {width:"10%"}, {width:"100%", backgroundColor:"#dc2626", duration:${r3(S("Algunas, incluso") - te)}, ease:"power1.in", immediateRender:false}, ${r3(te)});`);
  pose("d2n", te + 0.6, PUNOS);
  add(`tl.to("#d2-nw", {x:-150, duration:${r3(S("Algunas, incluso") - te - 0.6)}, ease:"power1.in"}, ${r3(te + 0.6)});`);
  add(`tl.to("#d2-pjw", {x:-120, duration:${r3(S("Algunas, incluso") - te - 0.6)}, ease:"power1.in"}, ${r3(te + 0.6)});`);
  // cuchillo: huye
  const tk = S("Algunas, incluso");
  A.ocultar("#d2-m", tk); A.ocultar("#d2-mt", tk);
  A.estallar("d2-b", tk + 0.6, { sonido: "impacto" });
  pose("d2pj", tk + 0.6, ASUSTADO);
  T.andar("d2pj", "d2-pjw", tk + 1.0, tk + 2.4, { x0: -120, x1: -700, paso: 0.16, sonido: false });
  const tr = S("O sea, exactamente");
  A.mostrar("#d2-r", tr, 0.3, "opacity:0, y:-30");
}

// ================================================================== 3 · los testigos
{
  tar(2);
  const t0 = tIni(2), t1 = tFin(2);
  const [hx, hy] = P(0, 280, 1, 110, 180);
  T.escena("d3", `${A.cielo("#93c5fd", "#eff6ff")}${A.edificios(6, { top: 260, alto: 460, color: "#bfdbfe", luces: "#60a5fa" })}${A.suelo(760, "#475569", { linea: false })}
    ${w("d3-yow", 0, 0, `${T.pj("d3-pjw", "d3pj", 0, 280, 1, MASCOTA)}
      <div id="d3-cu" style="position:absolute; left:${hx - 200}px; top:${hy - 80}px">${B.cuerpo("d3-cue", { x: 0, y: 0, w: 360 })}</div>`)}
    ${T.pj("d3-n1w", "d3n1", 980, 280, 0.95, C.azul)}
    ${T.pj("d3-n2w", "d3n2", 1240, 280, 0.95, C.amarillo)}
    ${B.signo("d3-s1", "circle-help", { x: 1030, y: 170, size: 90 })}${B.signo("d3-s2", "circle-help", { x: 1290, y: 170, size: 90 })}
    ${w("d3-movw", 1340, 420, `<div class="movil-p" id="d3-mov">${icono("phone-call", { size: 60, color: "#fff", stroke: 2.6 })}<b>POLICÍA</b></div>`)}
    ${B.bocadillo("d3-bo", "¡HAY ALGO RARO!", { x: 1080, y: 110, w: 420, size: 50, cola: "der" })}
    <div id="d3-est" style="position:absolute; left:860px; top:120px; opacity:0; display:flex; gap:12px">${B.estrella("d3-e1", { x: 0, y: 0, d: 110 }).replace("opacity:0", "opacity:1; position:relative")}${[0, 1, 2, 3].map(() => `<span class="est-vacia">${icono("star", { size: 110, color: "rgba(255,255,255,.6)", stroke: 2 })}</span>`).join("")}</div>
    <div class="ficha" id="d3-fi"><h4>${icono("siren", { size: 50, color: "#dc2626", stroke: 2.6 })} SOSPECHOSO</h4>
      <p><i style="background:#22c55e"></i>CAMISETA VERDE</p><p><i style="background:#1e3a8a"></i>PANTALÓN AZUL</p><p><i style="background:#0f172a"></i>GORRA NEGRA</p></div>
    ${A.rotulo("d3-r", "¡CÁMBIATE DE ROPA!", { y: 110, size: 100, color: "#fff" })}`, { fondo: "#93c5fd" });
  T.cortar("d3", t0, { tipo: "seco" });
  T.andar("d3pj", "d3-yow", t0, S("Notan que algo raro"), { x0: -400, x1: 330, sonido: false });
  vidaPersonaje("d3n1", t0, t1, 3); vidaPersonaje("d3n2", t0, t1, 6);
  const tn = S("Notan que algo raro");
  A.mostrar("#d3-s1", tn, 0.25, "opacity:0, scale:0.3"); A.mostrar("#d3-s2", tn + 0.2, 0.25, "opacity:0, scale:0.3");
  pose("d3n1", tn, { cejas: -7, boca: BOCA.oh }); pose("d3n2", tn + 0.2, { cejas: -7, boca: BOCA.oh });
  const tm = tn + 1.6;
  A.ocultar("#d3-s2", tm);
  pose("d3n2", tm, { bD: -40, aD: 130 });
  A.mostrar("#d3-mov", tm + 0.1, 0.3, "opacity:0, scale:0.4"); sfx("notificacion", tm + 0.2);
  add(`tl.to("#d3-mov", {rotation:8, duration:0.1, yoyo:true, repeat:9}, ${r3(tm + 0.5)});`);
  B.decir("d3-bo", tm + 0.5, S("En ese momento te cae"));
  // la estrella
  const tes = S("En ese momento te cae");
  A.ocultar("#d3-s1", tes);
  A.mostrar("#d3-est", tes + 0.3, 0.3, "opacity:0, scale:1.6"); sfx("golpe", tes + 0.3);
  latido("#d3-e1", tes + 0.9, 1.25);
  pose("d3pj", tes + 0.3, { cejas: -8, boca: BOCA.oh });
  // ficha con tu ropa
  const tf = S("Pero lo mejor es que la policía");
  A.mostrar("#d3-fi", tf + 0.4, 0.35, "opacity:0, x:200");
  sfx("whoosh", tf + 0.4);
  [0, 1, 2].forEach((k) => { A.mostrar(`#d3-fi p:nth-of-type(${k + 1})`, tf + 1.2 + k * 0.5, 0.25, "opacity:0, x:-30"); sfx("clic", tf + 1.2 + k * 0.5); });
  // cambiarse de ropa
  const tc = S("si quieres pasar desapercibido");
  A.ocultar("#d3-fi", tc); A.ocultar("#d3-est", tc);
  add(`tl.to("#d3pj [fill='#22c55e']", {attr:{fill:"#f43f5e"}, duration:0.01}, ${r3(tc + 1.0)});`);
  add(`tl.fromTo("#d3-yow", {scale:1}, {scale:1.08, duration:0.12, yoyo:true, repeat:3, transformOrigin:"50% 100%", immediateRender:false}, ${r3(tc + 0.8)});`);
  sfx("whoosh", tc + 0.9);
  A.mostrar("#d3-r", tc + 0.2, 0.3, "opacity:0, y:-30");
  pose("d3pj", tc + 1.2, { bD: -150, aD: -30, cejas: 0, boca: BOCA.sonrisa });
}

// ================================================================== 4 · las casas ajenas
{
  tar(3);
  const t0 = tIni(3), t1 = tFin(3);
  T.escena("d4a", `${A.cielo("#fde68a", "#fff7ed")}${A.sol(1200, 120, 150)}${A.agua(560, "#0ea5e9")}
    <div style="position:absolute; left:0; right:0; top:700px; height:380px; background:#a16207; border-top:8px solid #0a0a0a"></div>
    <div style="position:absolute; left:0; right:0; top:700px; height:380px; background:repeating-linear-gradient(90deg, transparent 0 150px, rgba(0,0,0,.25) 150px 158px)"></div>
    ${B.tumbona("d4-t1", { x: 560, y: 560 })}${B.tumbona("d4-t2", { x: 860, y: 560, color: "#0ea5e9" })}
    ${T.pj("d4-nw", "d4n", 880, 250, 0.95, C.turquesa)}
    ${T.pj("d4-pjw", "d4pj", 580, 250, 0.95, MASCOTA)}
    ${w("d4-vw", 1020, 470, B.lata("d4-la", { x: 0, y: 0, w: 46, color: "#22c55e" }))}
    ${B.signo("d4-c1", "heart", { x: 820, y: 300, size: 110, color: "#f472b6" })}
    ${A.rotulo("d4-r", "¡AMIGO NUEVO!", { y: 110, size: 120, color: "#fff" })}`, { fondo: "#fde68a" });
  T.cortar("d4a", t0, { tipo: "seco" });
  sentar("d4n", "d4-nw", t0, 120); add(`tl.set("#d4-nw", {y:120}, ${r3(t0)});`);
  vidaPersonaje("d4n", t0, t1, 5);
  add(`tl.fromTo("#d4-vw", {y:0}, {y:-30, duration:0.5, yoyo:true, repeat:5, immediateRender:false}, ${r3(t0 + 1)});`);
  const ts = S("Puedes sentarte a su lado");
  T.andar("d4pj", "d4-pjw", t0 + 0.5, ts, { x0: -700, x1: 0, sonido: false });
  sentar("d4pj", "d4-pjw", ts + 0.1, 120);
  vidaPersonaje("d4pj", ts, t1, 6);
  pose("d4n", ts + 0.7, { bI: 40, aI: -60, boca: BOCA.sonrisa });
  A.mostrar("#d4-c1", S("Acabas de hacer"), 0.3, "opacity:0, scale:0.3"); latido("#d4-c1", S("Acabas de hacer") + 0.6, 1.2);
  A.mostrar("#d4-r", S("Acabas de hacer") + 0.3, 0.3, "opacity:0, scale:1.4"); sfx("pop", S("Acabas de hacer"));
  // otra casa: te echan
  const to = S("Pero en otras casas");
  T.escena("d4b", `<div class="pared" style="background:repeating-linear-gradient(90deg,#fef3c7 0 120px,#fde68a 120px 240px)"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#92400e; border-top:8px solid #0a0a0a"></div>
    <div class="ventana-c" style="left:640px; top:140px; width:300px; height:240px"></div>
    <div style="position:absolute; left:80px; top:300px; width:220px; height:460px; background:#7c2d12; border:10px solid #0a0a0a; border-bottom:none"><i style="position:absolute; right:24px; top:220px; width:22px; height:22px; border-radius:50%; background:#facc15; border:4px solid #0a0a0a"></i></div>
    ${B.sofa("d4-so", { x: 900, y: 520, w: 560 })}
    ${T.pj("d4-yo2w", "d4pj2", 420, 280, 1, MASCOTA)}
    ${T.pj("d4-duw", "d4du", 1060, 280, 1, C.roja)}
    ${B.bocadillo("d4-bo", "¡PROPIEDAD PRIVADA!", { x: 1060, y: 120, w: 480, size: 52, cola: "izq" })}
    ${A.boom("d4-b", "¡FUERA!", { x: 600, y: 200, s: 1.1, color: "#f87171" })}`, { fondo: "#fef3c7" });
  T.cortar("d4b", to, { tipo: "seco" });
  vidaPersonaje("d4du", to, t1, 4); vidaPersonaje("d4pj2", to, t1, 7);
  pose("d4du", to + 0.4, { cejas: 8, boca: BOCA.triste });
  const tp = S("Te dicen que es propiedad");
  B.decir("d4-bo", tp, tp + 2.6);
  pose("d4du", tp + 0.1, { bI: 95, aI: 10 }); // señala la puerta
  T.andar("d4du", "d4-duw", tp + 1.2, tp + 2.4, { x0: 0, x1: -260, sonido: false });
  pose("d4pj2", tp + 1.2, ASUSTADO);
  T.andar("d4pj2", "d4-yo2w", tp + 1.6, tp + 2.6, { x0: 0, x1: -260, paso: 0.18, sonido: false });
  add(`tl.to("#d4-yo2w", {opacity:0, duration:0.2}, ${r3(tp + 2.6)});`);
  pose("d4du", tp + 2.6, PUNOS);
  A.estallar("d4-b", tp + 2.8, { sonido: "golpe" });
}

// ================================================================== 5 · la gente también come
{
  tar(4);
  const t0 = tIni(4), t1 = tFin(4);
  const X = 760, Y = 230, E = 1.15;
  const [mx, my] = P(X, Y, E, 110, 140);
  T.escena("d5", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 45% 45%, #fed7aa, #fb923c 75%)"></div>
    ${A.suelo(860, "#9a3412", { linea: false })}
    ${T.pj("d5-nw", "d5n", X, Y, E, C.turquesa)}
    ${w("d5-pzw", mx + 40, my - 10, B.pizza("d5-pz", { x: 0, y: 0, w: 170 }), " transform-origin:50% 100%")}
    ${A.boom("d5-b", "ÑAM", { x: mx + 160, y: my - 240, s: 0.8, color: "#fde68a" })}
    ${A.vaso("d5-v", { x: 300, y: 300, w: 240, color: "#f97316" })}
    ${A.rotulo("d5-r", "SE LA TERMINA", { y: 110, size: 120, color: "#fff" })}`, { fondo: "#fb923c" });
  T.cortar("d5", t0, { tipo: "seco" });
  add(`tl.set("#d5-v", {opacity:0}, ${r3(t0)});`);
  vidaPersonaje("d5n", t0, t1, 9);
  pose("d5n", t0 + 0.2, { bD: -20, aD: 120 });
  // mordiscos: cada uno quita un trozo desde la punta
  const tb = S("Por ejemplo, un chico comiéndose");
  const tq = S("Con las bebidas");
  const paso = (tq - tb - 0.5) / 4;
  for (let k = 0; k < 4; k++) {
    const tk = tb + 0.4 + k * paso;
    add(`tl.to("#d5-pzw", {x:-60, y:-30, rotation:-20, duration:0.18, yoyo:true, repeat:1}, ${r3(tk)});`);
    add(`tl.to("#d5n-boca", {attr:{d:"${BOCA.abierta}"}, duration:0.08, yoyo:true, repeat:3}, ${r3(tk)});`);
    add(`tl.to(["#d5-pz-k${k}","#d5-pz-q${k}"], {opacity:0, duration:0.05}, ${r3(tk + 0.2)});`);
    sfx("pop", tk + 0.2);
    if (k === 1) A.estallar("d5-b", tk + 0.2, { sonido: null });
  }
  A.mostrar("#d5-r", tq - 0.4, 0.3, "opacity:0, scale:1.4");
  // bebida
  add(`tl.to("#d5-pzw", {opacity:0, duration:0.2}, ${r3(tq - 0.3)});`);
  A.ocultar("#d5-r", tq);
  A.mostrar("#d5-v", tq, 0.3, "opacity:0, scale:0.6");
  add(`tl.to("#d5-v-liq", {attr:{y:410}, duration:${r3(t1 - tq - 0.8)}, ease:"steps(5)"}, ${r3(tq + 0.6)});`);
  pose("d5n", tq, { bD: -20, aD: 0, bI: 30, aI: -110 });
}

// ================================================================== 6 · perros y gatos
{
  tar(5);
  const t0 = tIni(5), t1 = tFin(5);
  const X = 560, Y = 280, E = 1;
  T.escena("d6", `${A.cielo("#fbcfe8", "#fdf2f8")}${A.suelo(760, "#86efac", { linea: false })}
    ${A.arbol("d6-ar", { x: 1180, y: 260, s: 1.0 })}
    ${T.pj("d6-pjw", "d6pj", X, Y, E, MASCOTA)}
    ${w("d6-pew", 690, 590, B.perro("d6-pe", { x: 0, y: 0, w: 250, espejo: true }))}
    ${w("d6-gaw", 400, 590, B.gato("d6-ga", { x: 0, y: 0, w: 190 }))}
    ${B.signo("d6-c1", "heart", { x: 800, y: 450, size: 80, color: "#f472b6" })}${B.signo("d6-c2", "heart", { x: 440, y: 450, size: 80, color: "#f472b6" })}
    <div id="d6-tienda" class="caja-ic" style="position:absolute; left:1120px; top:160px; opacity:0">${icono("shopping-bag", { size: 100, color: "#0a0a0a", stroke: 2.4 })}<b>GOLOSINAS</b></div>
    ${w("d6-gow", 0, 0, B.golosina("d6-go", { x: 0, y: 0, w: 70 }), " opacity:0")}
    ${A.rotulo("d6-r", "MÁS VIVO", { y: 110, size: 130, color: "#fff" })}`, { fondo: "#fbcfe8" });
  T.cortar("d6", t0, { tipo: "seco" });
  vidaPersonaje("d6pj", t0, t1, 4);
  B.menearCola("d6-pe", t0 + 0.3, S("Pero hay más."));
  // acaricia al perro (a su derecha)
  for (let k = 0; k < 4; k++) pose("d6pj", t0 + 0.6 + k * 0.5, { bD: k % 2 ? -50 : -35, aD: k % 2 ? -20 : 10, dur: 0.22 });
  A.mostrar("#d6-c1", t0 + 1.0, 0.3, "opacity:0, scale:0.3, y:30"); sfx("pop", t0 + 1.0);
  // y al gato (a su izquierda)
  for (let k = 0; k < 4; k++) pose("d6pj", t0 + 2.8 + k * 0.5, { bI: k % 2 ? 50 : 35, aI: k % 2 ? 20 : -10, bD: 0, aD: 0, dur: 0.22 });
  add(`tl.to("#d6-ga-cab", {rotation:-10, svgOrigin:"194 150", duration:0.4, yoyo:true, repeat:3}, ${r3(t0 + 2.8)});`);
  A.mostrar("#d6-c2", t0 + 3.2, 0.3, "opacity:0, scale:0.3, y:30"); sfx("pop", t0 + 3.2);
  // golosinas
  const tg = S("En las tiendas puedes comprar golosinas");
  A.ocultar("#d6-c1", tg); A.ocultar("#d6-c2", tg);
  A.mostrar("#d6-tienda", tg + 0.2, 0.3, "opacity:0, scale:0.5"); sfx("monedas", tg + 0.4);
  pose("d6pj", tg, REPOSO);
  // el gatito come de tu mano
  const tc = S("Y el gatito se las come");
  A.ocultar("#d6-tienda", tc);
  const [hx, hy] = P(X, Y, E, 20, 330);
  add(`tl.set("#d6-gow", {x:${hx - 40}, y:${hy - 10}}, ${r3(tc)});`);
  pose("d6pj", tc, { bI: 60, aI: 10 });
  A.mostrar("#d6-gow", tc + 0.25, 0.2);
  add(`tl.to("#d6-ga-cab", {rotation:-14, svgOrigin:"194 150", duration:0.2, yoyo:true, repeat:5}, ${r3(tc + 0.7)});`);
  add(`tl.to("#d6-go", {scale:0.2, opacity:0, transformOrigin:"50% 50%", duration:1.2, ease:"steps(3)"}, ${r3(tc + 0.7)});`);
  B.menearCola("d6-ga", tc + 0.7, tc + 2.4, { piv: "70 220" });
  A.mostrar("#d6-c2", tc + 1.6, 0.3, "opacity:0, scale:0.3, y:30"); sfx("pop", tc + 1.6);
  A.mostrar("#d6-r", S("Es uno de esos detalles"), 0.3, "opacity:0, y:-30");
}

// ================================================================== 7 · no regañes al perro
{
  tar(6);
  const t0 = tIni(6), t1 = tFin(6);
  T.escena("d7", `${A.cielo("#fde68a", "#fefce8")}${A.edificios(8, { top: 260, alto: 460, color: "#fcd34d", luces: "#fef3c7" })}${A.suelo(760, "#a16207", { linea: false })}
    ${T.pj("d7-pjw", "d7pj", 260, 280, 1, MASCOTA)}
    ${w("d7-grw", 0, 0, `${T.pj("d7-duw", "d7du", 1000, 280, 1, C.amarillo)}
      ${w("d7-pew", 700, 600, B.perro("d7-pe", { x: 0, y: 0, w: 230, color: "#f5f5f4", mancha: "#78716c", espejo: true }))}
      <svg class="obj" style="left:0; top:0; width:1920px; height:1080px; pointer-events:none" viewBox="0 0 1920 1080"><path d="M${P(1000, 280, 1, 59, 310).join(" ")} Q 980 700 ${700 + 230 - 228 * 230 / 320} ${600 + 96 * 230 / 320}" fill="none" stroke="#0a0a0a" stroke-width="6"/></svg>`)}
    ${B.bocadillo("d7-bo1", "¡FUERA, CHUCHO!", { x: 380, y: 120, w: 400, size: 50 })}
    ${B.bocadillo("d7-bo2", "¡OYE! ¡NO LE HABLES ASÍ!", { x: 1040, y: 110, w: 470, size: 46, cola: "izq" })}
    ${A.rotulo("d7-r", "MEJOR SER AMABLE", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#fde68a" });
  T.cortar("d7", t0, { tipo: "seco" });
  // entran paseando
  T.andar("d7du", "d7-grw", t0, t0 + 1.6, { x0: 500, x1: 0, sonido: false });
  B.trotar("d7-pe", t0, t0 + 1.6);
  vidaPersonaje("d7pj", t0, t1, 3); vidaPersonaje("d7du", t0 + 1.6, t1, 4);
  const tg = t0 + 1.9;
  pose("d7pj", tg, { bD: -95, aD: -10, cejas: 8, boca: BOCA.abierta });
  B.decir("d7-bo1", tg, tg + 2.2);
  add(`tl.to("#d7-pe-cola", {rotation:50, svgOrigin:"70 96", duration:0.3}, ${r3(tg + 0.5)});`);
  add(`tl.to("#d7-pe-cab", {y:14, duration:0.3}, ${r3(tg + 0.5)});`);
  // el dueño se molesta
  const tm = S("Se molesta contigo");
  pose("d7pj", tm - 0.3, REPOSO);
  pose("d7du", tm, { cejas: 8, boca: BOCA.triste, ...SENALA, bD: 95 });
  B.decir("d7-bo2", tm, tm + 2.4);
  pose("d7du", tm + 1.6, PUNOS);
  add(`tl.to("#d7-duw", {x:-180, duration:0.6, ease:"power2.in"}, ${r3(tm + 1.8)});`);
  pose("d7pj", tm + 2.0, ASUSTADO);
  A.mostrar("#d7-r", S("Con las mascotas ajenas"), 0.3, "opacity:0, y:-30");
}

// ================================================================== 8 · el perro defiende a su dueño
{
  tar(7);
  const t0 = tIni(7), t1 = tFin(7);
  T.escena("d8", `${A.cielo("#bbf7d0", "#f0fdf4")}${A.arbol("d8-ar", { x: 80, y: 240, s: 1 })}${A.suelo(760, "#16a34a", { linea: false })}
    ${T.pj("d8-pjw", "d8pj", 420, 280, 1, MASCOTA)}
    ${T.pj("d8-duw", "d8du", 1180, 280, 1, C.rosa)}
    ${w("d8-pew", 880, 600, `${B.perro("d8-pe", { x: 0, y: 0, w: 230, color: "#78350f", mancha: "#451a03", espejo: true })}
      <div class="correa" id="d8-co" style="left:${230 - 228 * 230 / 320}px; top:${96 * 230 / 320}px; width:250px; transform:rotate(-38deg)"></div>`)}
    ${A.boom("d8-b", "¡PAF!", { x: 820, y: 200, s: 0.9 })}
    ${A.boom("d8-b2", "¡GUAU!", { x: 760, y: 360, s: 1.0, color: "#fb923c" })}
    ${A.rotulo("d8-r", "¡CON LA CORREA PUESTA!", { y: 110, size: 100, color: "#fff" })}`, { fondo: "#bbf7d0" });
  T.cortar("d8", t0, { tipo: "seco" });
  vidaPersonaje("d8pj", t0, t1, 5); vidaPersonaje("d8du", t0, t1, 6);
  B.menearCola("d8-pe", t0, t0 + 2.2);
  const ta = S("Si atacas a una persona");
  add(`tl.to("#d8-pjw", {x:520, duration:0.5, ease:"power2.in"}, ${r3(ta + 0.4)});`);
  pose("d8pj", ta + 0.8, { bD: -95, aD: -5, boca: BOCA.abierta, dur: 0.15 });
  A.estallar("d8-b", ta + 0.95);
  add(`tl.to("#d8-duw", {x:60, rotation:8, duration:0.2}, ${r3(ta + 0.95)});`);
  add(`tl.to("#d8-duw", {rotation:0, duration:0.3}, ${r3(ta + 1.2)});`);
  pose("d8du", ta + 1.0, { cejas: -8, boca: BOCA.oh });
  // el perro sale a defenderla
  const tl1 = S("Te ladra");
  pose("d8pj", tl1 - 0.4, REPOSO);
  add(`tl.to("#d8-pe-cab", {y:-6, duration:0.2}, ${r3(tl1 - 0.4)});`);
  B.ladrar("d8-pe", tl1, 4); A.estallar("d8-b2", tl1, { sonido: null });
  add(`tl.to("#d8-pew", {x:-220, duration:0.5, ease:"power2.in"}, ${r3(tl1 + 0.9)});`);
  B.trotar("d8-pe", tl1 + 0.9, tl1 + 1.4, { per: 0.1 });
  pose("d8pj", tl1 + 0.9, ASUSTADO);
  add(`tl.to("#d8-pjw", {x:300, duration:0.4, ease:"power2.out"}, ${r3(tl1 + 1.2)});`);
  add(`tl.to("#d8-pew", {y:-60, duration:0.16, yoyo:true, repeat:3}, ${r3(tl1 + 1.5)});`);
  B.ladrar("d8-pe", tl1 + 1.5, 3);
  // suelta la correa: el perro va con ella puesta
  const tc = S("Y si el dueño suelta la correa");
  add(`tl.set("#d8-pew", {x:0, y:0}, ${r3(tc)});`);
  add(`tl.set("#d8-pjw", {x:0}, ${r3(tc)});`);
  pose("d8pj", tc, REPOSO);
  add(`tl.to("#d8-co", {rotation:0, width:200, duration:0.35, ease:"bounce.out"}, ${r3(tc + 0.6)});`);
  sfx("golpe-suave", tc + 0.7);
  pose("d8du", tc + 0.5, { bI: 0, aI: 0, bD: -40, aD: -40 });
  add(`tl.to("#d8-pew", {x:-330, duration:0.8, ease:"power1.in"}, ${r3(tc + 1.1)});`);
  B.trotar("d8-pe", tc + 1.1, tc + 1.9, { per: 0.1 });
  B.ladrar("d8-pe", tc + 1.9, 4);
  T.andar("d8pj", "d8-pjw", tc + 1.6, tc + 2.6, { x0: 0, x1: -620, paso: 0.16, sonido: false });
  add(`tl.to("#d8-pew", {x:-950, duration:1.0, ease:"power1.in"}, ${r3(tc + 2.3)});`);
  B.trotar("d8-pe", tc + 2.3, tc + 3.3, { per: 0.1 });
  A.mostrar("#d8-r", tc + 1.4, 0.3, "opacity:0, scale:1.4");
}

// ================================================================== 9 · los disparos asustan a los animales
{
  tar(8);
  const t0 = tIni(8), t1 = tFin(8);
  T.escena("d9a", `${A.cielo("#a5f3fc", "#ecfeff")}${A.edificios(12, { top: 260, alto: 460, color: "#67e8f9", luces: "#cffafe" })}${A.suelo(760, "#0e7490", { linea: false })}
    ${T.pj("d9-pjw", "d9pj", 360, 280, 1, MASCOTA)}
    ${w("d9-pew", 860, 600, B.perro("d9-pe", { x: 0, y: 0, w: 240, color: "#1f2937", mancha: "#0a0a0a", espejo: true }))}
    ${A.boom("d9-b1", "¡BANG!", { x: 420, y: 60, s: 1.0 })}${A.boom("d9-b2", "¡BANG!", { x: 700, y: 130, s: 0.8 })}
    ${B.signo("d9-s", "circle-alert", { x: 960, y: 440, size: 90, color: "#ef4444" })}
    ${A.rotulo("d9-r", "SIN HACERLE DAÑO", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#a5f3fc" });
  T.cortar("d9a", t0, { tipo: "seco" });
  vidaPersonaje("d9pj", t0, t1, 3);
  add(`tl.to("#d9-pe-cab", {y:-6, duration:0.2}, ${r3(t0)});`);
  B.ladrar("d9-pe", t0 + 0.3, 4); B.ladrar("d9-pe", t0 + 1.6, 3);
  add(`tl.to("#d9-pew", {x:-40, duration:0.2, yoyo:true, repeat:5}, ${r3(t0 + 0.3)});`);
  pose("d9pj", t0 + 0.3, { cejas: -7, boca: BOCA.oh });
  A.mostrar("#d9-r", S("no hace falta hacerle daño") + 0.3, 0.3, "opacity:0, y:-30");
  // disparos al aire (solo el ruido) y el perro huye
  const tb = S("Basta con usar tu arma");
  A.ocultar("#d9-r", tb);
  pose("d9pj", tb + 0.4, { bD: -170, aD: 0, cejas: 0, boca: BOCA.abierta });
  A.estallar("d9-b1", tb + 0.9, { sonido: "impacto" }); A.estallar("d9-b2", tb + 1.4, { sonido: "impacto" });
  A.mostrar("#d9-s", tb + 1.0, 0.2, "opacity:0, scale:0.3");
  add(`tl.to("#d9-pew", {y:-80, duration:0.18, yoyo:true, repeat:1, ease:"power2.out"}, ${r3(tb + 1.0)});`);
  add(`tl.to("#d9-pew", {scaleX:-1, transformOrigin:"50% 50%", duration:0.1}, ${r3(tb + 1.5)});`);
  A.ocultar("#d9-s", tb + 1.6);
  add(`tl.to("#d9-pew", {x:900, duration:1.0, ease:"power1.in"}, ${r3(tb + 1.7)});`);
  B.trotar("d9-pe", tb + 1.7, tb + 2.7, { per: 0.09 });
  pose("d9pj", tb + 2.0, REPOSO);
  // el cerdito
  const tc = S("Hasta un cerdito");
  T.escena("d9b", `${A.cielo("#fbcfe8", "#fff1f2")}${A.suelo(760, "#a3e635", { linea: false })}
    <div style="position:absolute; left:0; right:0; top:640px; height:20px; background:repeating-linear-gradient(90deg,#92400e 0 30px, transparent 30px 160px)"></div>
    <div style="position:absolute; left:0; right:0; top:660px; height:14px; background:#92400e; border:4px solid #0a0a0a"></div>
    ${T.pj("d9-pj2w", "d9pj2", 300, 280, 1, MASCOTA)}
    ${w("d9-cew", 860, 600, B.cerdo("d9-ce", { x: 0, y: 0, w: 240 }))}
    ${A.boom("d9-b3", "¡BANG!", { x: 400, y: 70, s: 1.0 })}
    ${B.signo("d9-s2", "circle-alert", { x: 1020, y: 440, size: 90, color: "#ef4444" })}
    ${A.rotulo("d9-r2", "TODOS TIENEN MIEDO", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#fbcfe8" });
  T.cortar("d9b", tc, { tipo: "seco" });
  vidaPersonaje("d9pj2", tc, t1, 8);
  add(`tl.to("#d9-cew", {x:-30, duration:0.4, yoyo:true, repeat:3}, ${r3(tc + 0.2)});`);
  pose("d9pj2", tc + 0.8, { bD: -170, aD: 0, boca: BOCA.abierta });
  A.estallar("d9-b3", tc + 1.2, { sonido: "impacto" });
  A.mostrar("#d9-s2", tc + 1.3, 0.2, "opacity:0, scale:0.3");
  add(`tl.to("#d9-cew", {y:-90, duration:0.2, yoyo:true, repeat:1, ease:"power2.out"}, ${r3(tc + 1.3)});`);
  add(`tl.to("#d9-cew", {x:900, duration:1.0, ease:"power1.in"}, ${r3(tc + 1.9)});`);
  B.trotar("d9-ce", tc + 1.9, tc + 2.9, { per: 0.09, piv: ["70 118", "178 118"] });
  pose("d9pj2", tc + 2.0, REPOSO);
  A.mostrar("#d9-r2", S("Cada animal tiene miedo"), 0.3, "opacity:0, y:-30");
}

// ================================================================== 10 · el perro del parque abandonado
{
  tar(9);
  const t0 = tIni(9), t1 = tFin(9);
  const radios = Array.from({ length: 12 }, (_, k) => `<line x1="300" y1="300" x2="${300 + 270 * Math.cos((k * Math.PI) / 6)}" y2="${300 + 270 * Math.sin((k * Math.PI) / 6)}" stroke="#57534e" stroke-width="8"/>`).join("");
  const cabinas = Array.from({ length: 8 }, (_, k) => { const a = (k * Math.PI) / 4; return `<rect x="${300 + 270 * Math.cos(a) - 28}" y="${300 + 270 * Math.sin(a) - 10}" width="56" height="48" rx="10" fill="${["#b91c1c", "#a16207", "#1d4ed8", "#15803d"][k % 4]}" stroke="#0a0a0a" stroke-width="5" opacity=".8"/>`; }).join("");
  T.escena("d10", `<div class="cielo" id="d10-cielo" style="background:linear-gradient(180deg,#7c3aed,#f0abfc)"></div>
    <div id="d10-noche" style="position:absolute; inset:0; background:linear-gradient(180deg,#020617,#1e1b4b); opacity:0"></div>
    <div id="d10-sol" style="position:absolute; left:1250px; top:120px; width:150px; height:150px; border-radius:50%; background:#fde047; box-shadow:0 0 70px 20px rgba(253,224,71,.5)"></div>
    <div id="d10-luna" style="position:absolute; left:1250px; top:120px; width:140px; height:140px; border-radius:50%; background:#fef9c3; opacity:0"></div>
    <svg class="obj" style="left:120px; top:80px; width:640px" viewBox="0 0 600 700">
      <path d="M300 300 L160 690 M300 300 L440 690" stroke="#44403c" stroke-width="18"/>
      <g id="d10-rueda"><circle cx="300" cy="300" r="270" fill="none" stroke="#57534e" stroke-width="14"/><circle cx="300" cy="300" r="200" fill="none" stroke="#78716c" stroke-width="6"/>${radios}${cabinas}<circle cx="300" cy="300" r="30" fill="#44403c" stroke="#0a0a0a" stroke-width="6"/></g>
    </svg>
    ${A.suelo(760, "#57534e", { linea: false })}
    <div style="position:absolute; left:820px; top:560px; width:720px; height:200px; background:repeating-linear-gradient(90deg,#44403c 0 12px, transparent 12px 60px); border-top:12px solid #44403c"></div>
    <div class="cinta" style="left:760px; top:590px">CERRADO · PELIGRO · CERRADO · PELIGRO</div>
    <div class="cartel" id="d10-car"><b>CERRADO</b><span>ACCIDENTE MORTAL<br>CERRADO POR SEGURIDAD</span></div>
    ${w("d10-pew", 1120, 610, B.perro("d10-pe", { x: 0, y: 0, w: 220, color: "#a8a29e", mancha: "#57534e", espejo: true }))}
    ${B.signo("d10-s", "map-pin", { x: 1200, y: 460, size: 100, color: "#facc15" })}
    ${A.rotulo("d10-r", "SIEMPRE ESTÁ AHÍ", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#7c3aed" });
  T.cortar("d10", t0, { tipo: "negro" });
  add(`tl.fromTo("#d10-rueda", {rotation:0}, {rotation:12, svgOrigin:"300 300", duration:${r3(t1 - t0)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  const ti = S("Dentro puedes encontrar información");
  A.mostrar("#d10-car", ti, 0.35, "opacity:0, scale:0.5"); sfx("golpe-suave", ti);
  const tp = S("Pero lo más curioso");
  A.ocultar("#d10-car", tp);
  A.mostrar("#d10-s", tp + 0.3, 0.3, "opacity:0, y:-40"); sfx("pop", tp + 0.3);
  add(`tl.to("#d10-s", {y:20, duration:0.3, yoyo:true, repeat:5}, ${r3(tp + 0.7)});`);
  B.menearCola("d10-pe", tp, tp + 2);
  // día / noche, el perro no se mueve
  const td = S("Da igual el día");
  A.ocultar("#d10-s", td);
  for (let k = 0; k < 3; k++) {
    const tk = td + k * 1.4;
    add(`tl.to("#d10-noche", {opacity:1, duration:0.5}, ${r3(tk)});`); add(`tl.to("#d10-sol", {opacity:0, y:200, duration:0.5}, ${r3(tk)});`); add(`tl.to("#d10-luna", {opacity:1, duration:0.5}, ${r3(tk + 0.2)});`);
    add(`tl.to("#d10-noche", {opacity:0, duration:0.5}, ${r3(tk + 0.7)});`); add(`tl.to("#d10-sol", {opacity:1, y:0, duration:0.5}, ${r3(tk + 0.7)});`); add(`tl.to("#d10-luna", {opacity:0, duration:0.4}, ${r3(tk + 0.7)});`);
  }
  A.mostrar("#d10-r", S("De día o de noche"), 0.3, "opacity:0, scale:1.4");
  // esperando a alguien
  const te = S("Como si estuviera esperando");
  add(`tl.to("#d10-noche", {opacity:0.6, duration:1}, ${r3(te)});`);
  add(`tl.to("#d10-pe-cab", {y:12, rotation:6, svgOrigin:"250 100", duration:0.8}, ${r3(te)});`);
  A.ocultar("#d10-r", te);
}

// ================================================================== 11 · la táser
{
  tar(10);
  const t0 = tIni(10), t1 = tFin(10);
  const X = 980, Y = 280;
  T.escena("d11", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 55% 45%, #fef9c3, #facc15 80%)"></div>${A.suelo(760, "#a16207", { linea: false })}
    ${w("d11-tw", 160, 470, B.taser("d11-ta", { x: 0, y: 0, w: 220 }))}
    <svg class="obj" id="d11-cables" style="left:0; top:0; width:1920px; height:1080px; opacity:0" viewBox="0 0 1920 1080"><path d="M380 500 Q 680 420 ${X + 90} 540 M380 512 Q 680 470 ${X + 120} 600" fill="none" stroke="#0a0a0a" stroke-width="4" stroke-dasharray="14 8"/></svg>
    ${w("d11-nw0", 0, 0, T.pj("d11-nw", "d11n", X, Y, 1, C.naranja))}
    ${B.rayo("d11-z1", { x: X - 60, y: 300, w: 110, rot: -20 })}${B.rayo("d11-z2", { x: X + 180, y: 380, w: 100, rot: 25 })}${B.rayo("d11-z3", { x: X + 40, y: 560, w: 90, rot: 10 })}
    ${A.rotulo("d11-r", "¡BZZZT!", { y: 110, size: 150, color: "#fff" })}`, { fondo: "#facc15" });
  T.cortar("d11", t0, { tipo: "seco" });
  vidaPersonaje("d11n", t0, t0 + 1, 4);
  const tz = t0 + 1.4;
  A.mostrar("#d11-cables", tz, 0.1); sfx("whoosh", tz);
  pose("d11n", tz + 0.1, { bI: 120, bD: -120, aI: -40, aD: 40, cejas: -8, boca: BOCA.abierta, dur: 0.1 });
  add(`tl.fromTo("#d11-nw0", {x:0}, {x:10, duration:0.05, yoyo:true, repeat:31, immediateRender:false}, ${r3(tz + 0.1)});`);
  ["d11-z1", "d11-z2", "d11-z3"].forEach((id, k) => add(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.06, yoyo:true, repeat:15, immediateRender:false}, ${r3(tz + 0.1 + k * 0.05)});`));
  A.mostrar("#d11-r", tz + 0.2, 0.25, "opacity:0, scale:1.6"); sfx("t-estatica", tz + 0.1);
  // al suelo, y sigue temblando
  const ts = S("Y si le vuelves a disparar");
  A.ocultar("#d11-r", ts - 0.3);
  add(`tl.to("#d11n", {rotation:-90, transformOrigin:"50% 97%", duration:0.5, ease:"power2.in"}, ${r3(ts - 0.6)});`);
  sfx("golpe-suave", ts - 0.1);
  pose("d11n", ts - 0.6, { bI: 20, bD: -20, aI: 0, aD: 0, cejas: 6, boca: BOCA.oh });
  const tz2 = ts + 1.4;
  add(`tl.fromTo("#d11-nw0", {y:0}, {y:-10, duration:0.05, yoyo:true, repeat:39, immediateRender:false}, ${r3(tz2)});`);
  add(`tl.set(["#d11-z1","#d11-z2","#d11-z3"], {y:220, x:-120}, ${r3(tz2 - 0.1)});`);
  ["d11-z1", "d11-z2", "d11-z3"].forEach((id, k) => add(`tl.fromTo("#${id}", {opacity:0}, {opacity:1, duration:0.06, yoyo:true, repeat:19, immediateRender:false}, ${r3(tz2 + k * 0.05)});`));
  sfx("t-estatica", tz2);
}

// ================================================================== 12 · fuera de combate, pero vivos
{
  tar(11);
  const t0 = tIni(11), t1 = tFin(11);
  T.escena("d12", `${A.cielo("#fecaca", "#fff1f2")}${A.edificios(14, { top: 260, alto: 460, color: "#fca5a5", luces: "#fee2e2" })}${A.suelo(760, "#7f1d1d", { linea: false })}
    ${w("d12-nw", 0, 0, T.pj("d12-nw0", "d12n", 780, 280, 1, C.azul))}
    <div id="d12-mareo" style="position:absolute; left:470px; top:560px; width:200px; height:80px; opacity:0">${[0, 1, 2].map((k) => `<span class="mareo-e" style="left:${k * 60}px">${icono("star", { size: 46, color: "#0a0a0a", stroke: 2 }).replace("<svg", '<svg style="fill:#facc15"')}</span>`).join("")}</div>
    <div class="ecg" id="d12-ecg"><svg viewBox="0 0 600 160"><path id="d12-lin" d="M0 80 L150 80 L180 30 L210 130 L240 80 L330 80 L360 30 L390 130 L420 80 L600 80" fill="none" stroke="#22c55e" stroke-width="10" stroke-linejoin="round"/></svg><b>${icono("heart-pulse", { size: 60, color: "#ef4444", stroke: 2.6 })} SIGUE VIVO</b></div>`, { fondo: "#fecaca" });
  T.cortar("d12", t0, { tipo: "seco" });
  // cae al suelo
  pose("d12n", t0 + 0.3, { cejas: -6, boca: BOCA.oh });
  add(`tl.to("#d12n", {rotation:-90, transformOrigin:"50% 97%", duration:0.5, ease:"bounce.out"}, ${r3(t0 + 0.6)});`);
  sfx("golpe", t0 + 0.9);
  const tq = S("Se queda tirado");
  pose("d12n", tq, { cejas: 7, boca: BOCA.triste });
  A.mostrar("#d12-mareo", tq + 0.2, 0.3);
  add(`tl.fromTo("#d12-mareo", {rotation:0}, {rotation:360, transformOrigin:"50% 50%", duration:2, repeat:2, ease:"none", immediateRender:false}, ${r3(tq + 0.2)});`);
  add(`tl.to("#d12-nw", {y:-8, duration:0.6, yoyo:true, repeat:${Math.floor((t1 - tq) / 0.6)}, ease:"sine.inOut"}, ${r3(tq)});`);
  // se mueve: da señales de vida
  const tv = S("Pero si lo miras bien");
  A.ocultar("#d12-mareo", tv);
  add(`tl.to("#d12n-brazoD", {rotation:-40, svgOrigin:"161 190", duration:0.4, yoyo:true, repeat:5}, ${r3(tv + 0.4)});`);
  add(`tl.to("#d12n-piernaD", {rotation:-20, svgOrigin:"127 305", duration:0.5, yoyo:true, repeat:3}, ${r3(tv + 0.8)});`);
  A.mostrar("#d12-ecg", tv + 0.8, 0.35, "opacity:0, y:-40"); sfx("t-latido", tv + 1.2);
  add(`tl.fromTo("#d12-lin", {strokeDasharray:"0 2000"}, {strokeDasharray:"2000 0", duration:1.4, repeat:1, ease:"none", immediateRender:false}, ${r3(tv + 1)});`);
}

// ================================================================== 13 · Lucía se impacienta
{
  tar(12);
  const t0 = tIni(12), t1 = tFin(12);
  T.escena("d13", `${A.cielo("#f5d0fe", "#fdf4ff")}${A.edificios(15, { top: 260, alto: 460, color: "#e879f9", luces: "#fae8ff" })}${A.suelo(760, "#86198f", { linea: false })}
    ${T.pj("d13-pjw", "d13pj", 480, 280, 1, MASCOTA)}
    ${T.pj("d13-luw", "d13lu", 900, 280, 1, C.rosa)}
    ${w("d13-relw", 470, 120, `<div class="reloj" id="d13-rel">${icono("clock", { size: 90, color: "#0a0a0a", stroke: 2.4 })}<b>…</b></div>`)}
    ${B.bocadillo("d13-s", "…", { x: 1020, y: 120, w: 200, size: 90 })}
    ${A.rotulo("d13-r", "SE ABURRE", { y: 110, size: 130, color: "#fff" })}`, { fondo: "#f5d0fe" });
  T.cortar("d13", t0, { tipo: "seco" });
  vidaPersonaje("d13lu", t0, t1, 4);
  A.mostrar("#d13-rel", t0 + 0.6, 0.3, "opacity:0, scale:0.4");
  add(`tl.fromTo("#d13-rel svg", {rotation:0}, {rotation:720, transformOrigin:"50% 50%", duration:3, ease:"none", immediateRender:false}, ${r3(t0 + 0.9)});`);
  pose("d13lu", S("ella empieza a perder") , { bI: 45, bD: -45, aI: -130, aD: 130, cejas: 6, boca: BOCA.triste });
  A.mostrar("#d13-s", S("ella empieza a perder") + 0.3, 0.3, "opacity:0, scale:0.3");
  // se mueve por el sitio
  const tm = S("Se mueve por el sitio");
  A.ocultar("#d13-relw", tm);
  T.andar("d13lu", "d13-luw", tm, tm + 1.2, { x0: 0, x1: 280, sonido: false });
  girar("d13lu", tm + 1.3, -1);
  T.andar("d13lu", "d13-luw", tm + 1.4, tm + 2.6, { x0: 280, x1: 60, sonido: false });
  girar("d13lu", tm + 2.7, 1);
  // mueve la pierna
  const tp = tm + 3.0;
  add(`tl.to("#d13lu-piernaD", {rotation:-14, svgOrigin:"127 305", duration:0.12, yoyo:true, repeat:${Math.max(3, Math.floor((t1 - tp) / 0.12) - 2)}}, ${r3(tp)});`);
  A.mostrar("#d13-r", tp, 0.3, "opacity:0, y:-30");
}

// ================================================================== 14 · el modo cine
{
  tar(13);
  const t0 = tIni(13), t1 = tFin(13);
  T.escena("d14", `<div id="d14-mundo" style="position:absolute; left:0; top:0; width:1920px; height:1080px; transform-origin:50% 60%">
      <div class="cielo" style="background:linear-gradient(180deg,#f97316,#fde68a)"></div>${A.sol(1300, 380, 220)}
      ${A.edificios(21, { top: 300, alto: 420, color: "#7c2d12", luces: "#fdba74" })}${A.agua(700, "#ea580c")}
      <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#57534e; border-top:8px solid #0a0a0a"></div>
      ${T.pj("d14-pjw", "d14pj", 760, 280, 1, MASCOTA)}
    </div>
    <div class="banda" id="d14-b1" style="top:0"></div><div class="banda" id="d14-b2" style="bottom:0"></div>
    <div id="d14-cam" class="caja-ic" style="position:absolute; left:120px; top:140px; opacity:0">${icono("clapperboard", { size: 90, color: "#0a0a0a", stroke: 2.4 })}<b>MODO CINE</b></div>
    ${A.rotulo("d14-r", "¡CAPTURA!", { y: 130, size: 120, color: "#fff" })}
    <div id="d14-flash" style="position:absolute; inset:0; background:#fff; opacity:0"></div>`, { fondo: "#f97316" });
  T.cortar("d14", t0, { tipo: "seco" });
  vidaPersonaje("d14pj", t0, t1, 5);
  // la pose
  pose("d14pj", S("tu personaje se pone en una pose"), { bI: 60, bD: -60, aI: -120, aD: 120, boca: BOCA.sonrisa });
  // modo cinemático: bandas y planos
  const tc = S("se activa un modo cinemático");
  add(`tl.fromTo(["#d14-b1","#d14-b2"], {height:0}, {height:120, duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(tc)});`);
  A.mostrar("#d14-cam", tc + 0.3, 0.3, "opacity:0, scale:0.5"); sfx("whoosh", tc + 0.2);
  A.ocultar("#d14-cam", tc + 2.2);
  const tp = S("La cámara empieza a mostrar");
  add(`tl.to("#d14-mundo", {scale:1.6, x:300, y:-100, duration:2.4, ease:"sine.inOut"}, ${r3(tp)});`);
  add(`tl.to("#d14-mundo", {scale:1.3, x:-420, y:60, duration:2.6, ease:"sine.inOut"}, ${r3(tp + 2.6)});`);
  add(`tl.to("#d14-mundo", {scale:1, x:0, y:0, duration:1.6, ease:"sine.inOut"}, ${r3(tp + 5.4)});`);
  // capturas
  const tk = S("Es perfecto para sacar capturas");
  add(`tl.fromTo("#d14-flash", {opacity:0.9}, {opacity:0, duration:0.4, immediateRender:false}, ${r3(tk + 0.4)});`); sfx("clic", tk + 0.4);
  A.mostrar("#d14-r", tk + 0.5, 0.3, "opacity:0, scale:1.4");
  add(`tl.to(["#d14-b1","#d14-b2"], {height:0, duration:0.5}, ${r3(t1 - 0.6)});`);
}

// ================================================================== 15 · comer con las dos manos
{
  tar(14);
  const t0 = tIni(14), t1 = tFin(14);
  const X = 640, Y = 240, E = 1.1;
  const [ix, iy] = P(X, Y, E, 59, 308), [dx, dy] = P(X, Y, E, 161, 308), [bx, by] = P(X, Y, E, 110, 150);
  T.escena("d15", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 40% 45%, #ffedd5, #fdba74 80%)"></div>${A.suelo(800, "#9a3412", { linea: false })}
    ${T.pj("d15-pjw", "d15pj", X, Y, E, MASCOTA)}
    ${w("d15-hdw", ix - 150, iy - 40, B.hotdog("d15-hd", { x: 0, y: 0, w: 160 }))}
    ${w("d15-law", dx + 10, dy - 70, B.lata("d15-la", { x: 0, y: 0, w: 60 }))}
    ${B.papelera("d15-pa", { x: 160, y: 620, w: 150 })}
    ${A.boom("d15-b1", "ÑAM", { x: bx - 380, y: by - 200, s: 0.7, color: "#fde68a" })}${A.boom("d15-b2", "GLUP", { x: bx + 60, y: by - 200, s: 0.7, color: "#a5f3fc" })}
    ${A.boom("d15-b3", "¡CANASTA!", { x: 160, y: 300, s: 1.1 })}
    ${A.rotulo("d15-r", "SIN MIRAR", { y: 110, size: 120, color: "#fff" })}`, { fondo: "#fdba74" });
  T.cortar("d15", t0, { tipo: "seco" });
  add(`tl.set(["#d15-hdw","#d15-law"], {opacity:0}, ${r3(t0)});`);
  vidaPersonaje("d15pj", t0, t1, 3);
  const te = S("Por ejemplo, un perrito caliente");
  A.mostrar("#d15-hdw", te + 0.2, 0.3, "opacity:0, scale:0.3"); sfx("pop", te + 0.2);
  A.mostrar("#d15-law", te + 1.4, 0.3, "opacity:0, scale:0.3"); sfx("pop", te + 1.4);
  // bocado y trago
  const tb = S("Y puedes ir dando un bocado");
  add(`tl.to("#d15-hdw", {x:${bx - ix + 60}, y:${by - iy - 40}, rotation:-20, duration:0.3, yoyo:true, repeat:1, repeatDelay:0.4}, ${r3(tb + 0.3)});`);
  pose("d15pj", tb + 0.3, { bI: 30, aI: -140, boca: BOCA.abierta, dur: 0.3 }); pose("d15pj", tb + 1.0, { bI: 0, aI: 0, boca: BOCA.sonrisa, dur: 0.3 });
  add(`tl.to("#d15-hd", {scaleX:0.65, transformOrigin:"0% 50%", duration:0.1}, ${r3(tb + 0.7)});`);
  A.estallar("d15-b1", tb + 0.6, { sonido: "pop" });
  add(`tl.to("#d15-law", {x:${bx - dx - 50}, y:${by - dy + 20}, rotation:-60, duration:0.3, yoyo:true, repeat:1, repeatDelay:0.6}, ${r3(tb + 1.6)});`);
  pose("d15pj", tb + 1.6, { bD: -30, aD: 140, dur: 0.3 }); pose("d15pj", tb + 2.5, { bD: 0, aD: 0, dur: 0.3 });
  A.estallar("d15-b2", tb + 1.9, { sonido: "pop" });
  // tirar la lata de espaldas
  const tt = S("Y cuando terminas");
  add(`tl.to("#d15-hdw", {opacity:0, duration:0.2}, ${r3(tt)});`);
  girar("d15pj", tt + 0.2, 1);
  pose("d15pj", tt + 0.9, { bD: -170, aD: -10, dur: 0.2 });
  add(`tl.to("#d15-law", {keyframes:[{x:-250, y:-420, rotation:-300, duration:0.5, ease:"power1.out"},{x:${200 - dx}, y:${640 - dy + 60}, rotation:-700, duration:0.55, ease:"power2.in"}]}, ${r3(tt + 1.0)});`);
  sfx("whoosh", tt + 1.0);
  add(`tl.to("#d15-law", {opacity:0, duration:0.1}, ${r3(tt + 1.6)});`);
  const tc = S("Y aun así, la encesta");
  A.estallar("d15-b3", tc + 0.1, { sonido: "golpe" });
  A.mostrar("#d15-r", tc + 0.3, 0.3, "opacity:0, scale:1.4");
  pose("d15pj", tc + 0.3, { bD: -150, bI: 150, aI: -30, aD: 30, boca: BOCA.abierta });
}

// ================================================================== 16 · el gimnasio
{
  tar(15);
  const t0 = tIni(15), t1 = tFin(15);
  const XJ = 380, XL = 1080, Y = 300;
  T.escena("d16", `<div class="pared" style="background:linear-gradient(180deg,#164e63,#155e75)"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#0f172a; border-top:8px solid #0a0a0a"></div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:repeating-linear-gradient(90deg, transparent 0 200px, rgba(255,255,255,.06) 200px 206px)"></div>
    ${w("d16-jw", 0, 0, `${T.pj("d16-jpw", "d16j", XJ, Y, 1, MASCOTA)}${B.pesas("d16-pj", { x: XJ - 200, y: Y + 30, w: 620, discos: 5, color: "#ef4444" })}`)}
    ${w("d16-lw", 0, 0, `${T.pj("d16-lpw", "d16l", XL, Y, 1, C.rosa)}${B.pesas("d16-pl", { x: XL - 120, y: Y + 50, w: 460, discos: 1, color: "#22c55e" })}`)}
    <div class="peso" id="d16-p1" style="left:${XJ - 60}px; top:150px"><small>JASON</small>225 LB<i>≈ 102 KG</i></div>
    <div class="peso" id="d16-p2" style="left:${XL - 20}px; top:150px; background:#22c55e"><small>LUCÍA</small>85 LB<i>≈ 38 KG</i></div>
    ${A.rotulo("d16-r", "EN TODOS LOS EJERCICIOS", { y: 110, size: 96, color: "#fff" })}`, { fondo: "#164e63" });
  T.cortar("d16", t0, { tipo: "seco" });
  add(`tl.set("#d16-lw", {opacity:0}, ${r3(t0)});`);
  vidaPersonaje("d16j", t0, t1, 3); vidaPersonaje("d16l", t0, t1, 7);
  ["d16j", "d16l"].forEach((p) => pose(p, t0, { bI: 120, bD: -120, aI: 120, aD: -120, dur: 0.01 }));
  const sentadilla = (wrap, pj, ta, tb, prof = 70, per = 1.2) => {
    const n = Math.max(1, Math.floor((tb - ta) / per));
    add(`tl.to("#${wrap}", {y:${prof}, duration:${per / 2}, yoyo:true, repeat:${n * 2 - 1}, ease:"sine.inOut"}, ${r3(ta)});`);
    add(`tl.to(["#${pj}-piernaI","#${pj}-piernaD"], {scaleY:0.8, svgOrigin:"110 450", duration:${per / 2}, yoyo:true, repeat:${n * 2 - 1}, ease:"sine.inOut"}, ${r3(ta)});`);
  };
  const tj = S("Jason es más alto");
  A.mostrar("#d16-p1", tj + 1.2, 0.3, "opacity:0, scale:0.4"); sfx("golpe", tj + 1.2);
  sentadilla("d16-jw", "d16j", tj, S("Pero si juegas con Lucía"), 60, 1.6);
  pose("d16j", tj, { cejas: 8, boca: BOCA.triste });
  const tl0 = S("Pero si juegas con Lucía");
  A.mostrar("#d16-lw", tl0, 0.3);
  A.mostrar("#d16-p2", tl0 + 1.2, 0.3, "opacity:0, scale:0.4"); sfx("golpe-suave", tl0 + 1.2);
  sentadilla("d16-lw", "d16l", tl0 + 0.2, t1, 80, 1.1);
  A.mostrar("#d16-r", S("Y lo mismo pasa en todos"), 0.3, "opacity:0, y:-30");
  A.ocultar("#d16-r", S("Cada personaje tiene su propio"));
}

// ================================================================== 17 · cada uno recarga a su manera
{
  tar(16);
  const t0 = tIni(16), t1 = tFin(16);
  T.escena("d17", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 50% 45%, #f1f5f9, #94a3b8 80%)"></div>${A.suelo(800, "#334155", { linea: false })}
    ${T.pj("d17-pjw", "d17pj", 360, 280, 1, MASCOTA)}
    <div class="vel" id="d17-vel">${icono("timer", { size: 70, color: "#0a0a0a", stroke: 2.6 })}<b>TÁCTICA · RÁPIDA</b></div>
    ${w("d17-m1w", 780, 320, B.cargador("d17-m1", { x: 0, y: 0, w: 110, lleno: true }))}
    ${w("d17-m2w", 1040, 320, B.cargador("d17-m2", { x: 0, y: 0, w: 110, lleno: false }))}
    <div class="caja-ic" id="d17-bol" style="position:absolute; left:560px; top:580px; opacity:0; padding:14px 22px">${icono("backpack", { size: 70, color: "#0a0a0a", stroke: 2.4 })}<b>SE LO GUARDA</b></div>
    <div class="etq2" id="d17-e1" style="left:740px; top:250px">CON BALAS</div><div class="etq2" id="d17-e2" style="left:1010px; top:250px; background:#ef4444">VACÍO</div>
    ${A.rotulo("d17-r", "CASI NADIE LO NOTA", { y: 110, size: 110, color: "#fff" })}`, { fondo: "#94a3b8" });
  T.cortar("d17", t0, { tipo: "seco" });
  add(`tl.set(["#d17-m1w","#d17-m2w"], {opacity:0}, ${r3(t0)});`);
  vidaPersonaje("d17pj", t0, t1, 4);
  const tr = S("Jason lo hace de forma mucho más profesional");
  A.mostrar("#d17-vel", tr + 0.4, 0.3, "opacity:0, x:-60"); sfx("whoosh", tr + 0.4);
  for (let k = 0; k < 3; k++) pose("d17pj", tr + 0.6 + k * 0.5, { bD: k % 2 ? -40 : -80, aD: k % 2 ? 90 : 40, dur: 0.15 });
  // guarda el que tiene balas, tira el vacío
  const tg = S("Además, se guarda");
  A.ocultar("#d17-vel", tg);
  A.mostrar("#d17-m1w", tg + 0.2, 0.25, "opacity:0, scale:0.3"); A.mostrar("#d17-m2w", tg + 0.5, 0.25, "opacity:0, scale:0.3");
  A.mostrar("#d17-e1", tg + 0.3, 0.25, "opacity:0, y:-20"); A.mostrar("#d17-e2", tg + 0.6, 0.25, "opacity:0, y:-20");
  add(`tl.to("#d17-m1w", {x:-160, y:300, scale:0.6, duration:0.6, ease:"power2.in"}, ${r3(tg + 2.0)});`);
  add(`tl.to("#d17-m1w", {opacity:0, duration:0.15}, ${r3(tg + 2.6)});`);
  A.mostrar("#d17-bol", tg + 2.4, 0.3, "opacity:0, scale:0.4"); sfx("pop", tg + 2.6);
  A.ocultar("#d17-e1", tg + 2.0);
  add(`tl.to("#d17-m2w", {y:330, rotation:80, duration:0.5, ease:"bounce.out"}, ${r3(tg + 3.2)});`);
  add(`tl.to("#d17-e2", {y:330, duration:0.5, ease:"bounce.out"}, ${r3(tg + 3.2)});`);
  sfx("golpe-suave", tg + 3.6);
  // comparación: vacío por dentro vs con balas
  const tc = S("Y los cargadores son realistas");
  A.ocultar("#d17-bol", tc);
  add(`tl.set("#d17-m1w", {x:0, y:0, scale:1, opacity:0}, ${r3(tc)});`);
  add(`tl.set(["#d17-m2w","#d17-e2"], {y:0, rotation:0}, ${r3(tc)});`);
  A.mostrar("#d17-m1w", tc + 0.3, 0.3, "opacity:0, scale:0.3"); A.mostrar("#d17-e1", tc + 0.3, 0.3, "opacity:0, y:-20");
  add(`tl.to(["#d17-m1w","#d17-m2w"], {scale:1.25, duration:0.3, yoyo:true, repeat:1}, ${r3(S("Los que caen al suelo") + 0.3)});`);
  A.parpadear("#d17-m1-balas", S("Los que caen al suelo") + 1.6, 3);
  A.mostrar("#d17-r", S("Un detalle que casi nadie"), 0.3, "opacity:0, y:-30");
}

// ================================================================== 18 · mascotas muy raras (la gallina)
{
  tar(17);
  const t0 = tIni(17), t1 = tOut;
  const [hx, hy] = P(900, 280, 1, 161, 310);
  T.escena("d18", `${A.cielo("#d9f99d", "#f7fee7")}${A.edificios(17, { top: 260, alto: 460, color: "#a3e635", luces: "#ecfccb" })}${A.suelo(760, "#4d7c0f", { linea: false })}
    ${w("d18-g1", 0, 0, `${T.pj("d18-n1w", "d18n1", 700, 280, 0.9, C.azul)}${w("d18-pew", 950, 620, B.perro("d18-pe", { x: 0, y: 0, w: 200 }))}
      <svg class="obj" style="left:0; top:0; width:1920px; height:1080px" viewBox="0 0 1920 1080"><path d="M${P(700, 280, 0.9, 161, 310).join(" ")} Q 900 700 ${950 + 228 * 200 / 320} ${620 + 96 * 200 / 320}" fill="none" stroke="#0a0a0a" stroke-width="5"/></svg>`)}
    ${w("d18-g2", 0, 0, `${T.pj("d18-n2w", "d18n2", 900, 280, 1, C.gris)}${w("d18-gaw", 1130, 560, B.gallina("d18-ga", { x: 0, y: 0, w: 200 }))}
      <svg class="obj" style="left:0; top:0; width:1920px; height:1080px" viewBox="0 0 1920 1080"><path d="M${hx} ${hy} Q 1110 680 ${1130 + 150 * 200 / 240} ${560 + 104 * 200 / 240}" fill="none" stroke="#dc2626" stroke-width="6"/></svg>`)}
    ${A.senal("d18-f1", { x: 1180, y: 380, ic: "arrow-down", size: 100 })}
    <div class="etq2" id="d18-e1" style="left:1080px; top:300px">CON CORREA</div>
    <div class="etq2" id="d18-e2" style="left:1320px; top:520px; background:#3b82f6">Y CON ROPA</div>
    ${A.rotulo("d18-r", "¿QUIÉN PASEA UNA GALLINA?", { y: 110, size: 96, color: "#fff" })}`, { fondo: "#d9f99d" });
  T.cortar("d18", t0, { tipo: "seco" });
  add(`tl.set("#d18-g2", {opacity:0}, ${r3(t0)});`);
  // primero, alguien normal con su perro
  T.andar("d18n1", "d18-g1", t0, t0 + 3.5, { x0: -1200, x1: 200, sonido: false });
  B.trotar("d18-pe", t0, t0 + 3.5);
  B.menearCola("d18-pe", t0 + 3.5, t0 + 5.5);
  vidaPersonaje("d18n1", t0 + 3.5, t1, 3);
  const tx = S("Pero también te puedes encontrar");
  add(`tl.to("#d18-g1", {x:1700, duration:1.2, ease:"power1.in"}, ${r3(tx)});`);
  // el señor y la gallina
  const tg = S("Por ejemplo, un señor paseando");
  add(`tl.set("#d18-g2", {opacity:1}, ${r3(tg - 0.6)});`);
  T.andar("d18n2", "d18-g2", tg - 0.6, tg + 1.6, { x0: -1300, x1: -150, sonido: false });
  add(`tl.fromTo("#d18-ga-pi", {rotation:-14, svgOrigin:"100 180"}, {rotation:14, svgOrigin:"100 180", duration:0.15, yoyo:true, repeat:13, immediateRender:false}, ${r3(tg - 0.6)});`);
  add(`tl.fromTo("#d18-ga-pd", {rotation:14, svgOrigin:"136 180"}, {rotation:-14, svgOrigin:"136 180", duration:0.15, yoyo:true, repeat:13, immediateRender:false}, ${r3(tg - 0.6)});`);
  add(`tl.to("#d18-ga-cab", {rotation:12, svgOrigin:"170 100", duration:0.2, yoyo:true, repeat:${Math.floor((t1 - tg) / 0.2) - 1}}, ${r3(tg + 1.6)});`);
  vidaPersonaje("d18n2", tg + 1.6, t1, 9);
  const tc = S("Con correa.");
  add(`tl.set(["#d18-f1","#d18-e1"], {x:-150}, ${r3(tc - 0.1)});`);
  A.mostrar("#d18-e1", tc, 0.25, "opacity:0, scale:0.4"); sfx("pop", tc);
  const tr = S("Y con ropa puesta");
  A.mostrar("#d18-e2", tr, 0.25, "opacity:0, scale:0.4"); sfx("pop", tr);
  add(`tl.to("#d18-gaw", {scale:1.25, transformOrigin:"50% 100%", duration:0.25, yoyo:true, repeat:1}, ${r3(tr + 0.1)});`);
  const tq = S("Porque, seamos sinceros");
  A.ocultar("#d18-e1", tq); A.ocultar("#d18-e2", tq);
  A.mostrar("#d18-r", tq + 0.3, 0.35, "opacity:0, scale:1.4"); sfx("golpe", tq + 0.3);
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
  css: A.CSS + A.CSS2 + B.CSS + `
#coment { position:absolute; left:190px; top:690px; display:flex; align-items:center; gap:18px; padding:16px 40px; border-radius:60px; background:#fff; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:58px; opacity:0; z-index:35; box-shadow:0 10px 0 rgba(0,0,0,.3); }
.caja-ic { display:flex; flex-direction:column; align-items:center; gap:10px; background:#fff; border:8px solid #0a0a0a; border-radius:30px; padding:24px 30px; box-shadow:0 10px 0 rgba(0,0,0,.25); }
.caja-ic b { font-family:"Anton", sans-serif; font-weight:400; font-size:46px; color:#0a0a0a; }
#intro-ics { position:absolute; left:1640px; top:120px; display:flex; flex-direction:column; gap:24px; z-index:30; }
#intro-ics .caja-ic { opacity:0; padding:14px 22px; }
#intro-ics .caja-ic b { font-size:36px; }
.zzz { font-family:"Anton", sans-serif; font-size:180px; color:#fde68a; -webkit-text-stroke:10px #0a0a0a; paint-order:stroke fill; opacity:0; }
.zzz small { font-size:.6em; margin-left:10px; }
.reloj { display:flex; align-items:center; gap:12px; padding:10px 24px; border-radius:40px; background:#fff; border:7px solid #0a0a0a; opacity:0; box-shadow:0 8px 0 rgba(0,0,0,.25); }
.reloj b { font-family:"Anton", sans-serif; font-weight:400; font-size:54px; color:#0a0a0a; }
.medidor { position:absolute; width:380px; height:60px; border:7px solid #0a0a0a; border-radius:30px; background:#1f2937; overflow:hidden; opacity:0; }
.medidor i { position:absolute; left:0; top:0; bottom:0; width:10%; background:#f59e0b; }
.movil-p { display:flex; flex-direction:column; align-items:center; gap:8px; width:120px; padding:20px 0; border-radius:22px; background:#0f172a; border:7px solid #0a0a0a; opacity:0; }
.movil-p b { font-family:"Anton", sans-serif; font-weight:400; font-size:30px; color:#fff; }
.est-vacia { display:inline-block; }
.ficha { position:absolute; left:1080px; top:250px; width:470px; padding:20px 30px; border-radius:24px; background:#fff; border:8px solid #0a0a0a; opacity:0; box-shadow:0 12px 0 rgba(0,0,0,.3); }
.ficha h4 { margin:0 0 10px; display:flex; align-items:center; gap:12px; font-family:"Anton", sans-serif; font-weight:400; font-size:54px; color:#dc2626; }
.ficha p { margin:8px 0; display:flex; align-items:center; gap:16px; font-family:"Anton", sans-serif; font-size:40px; color:#0a0a0a; opacity:0; }
.ficha p i { width:46px; height:46px; border-radius:10px; border:5px solid #0a0a0a; }
.cinta { position:absolute; width:820px; padding:8px 0; background:repeating-linear-gradient(45deg,#facc15 0 30px,#0a0a0a 30px 60px); color:#fff; font-family:"Anton", sans-serif; font-size:34px; text-align:center; -webkit-text-stroke:6px #0a0a0a; paint-order:stroke fill; transform:rotate(-4deg); }
.cartel { position:absolute; left:860px; top:220px; width:560px; padding:24px; border-radius:20px; background:#fef3c7; border:8px solid #0a0a0a; text-align:center; opacity:0; box-shadow:0 12px 0 rgba(0,0,0,.35); }
.cartel b { display:block; font-family:"Anton", sans-serif; font-weight:400; font-size:96px; color:#dc2626; line-height:1; }
.cartel span { display:block; margin-top:10px; font-family:"Anton", sans-serif; font-size:44px; color:#0a0a0a; line-height:1.1; }
.mareo-e { position:absolute; top:0; }
.ecg { position:absolute; left:1000px; top:250px; width:540px; padding:20px; border-radius:24px; background:#0f172a; border:8px solid #0a0a0a; opacity:0; box-shadow:0 12px 0 rgba(0,0,0,.35); }
.ecg svg { width:100%; height:150px; display:block; }
.ecg b { display:flex; align-items:center; justify-content:center; gap:14px; font-family:"Anton", sans-serif; font-weight:400; font-size:56px; color:#fff; }
.banda { position:absolute; left:0; right:0; height:0; background:#000; z-index:4; }
.peso { position:absolute; width:300px; padding:14px 0 10px; border-radius:26px; background:#ef4444; border:8px solid #0a0a0a; text-align:center; opacity:0; font-family:"Anton", sans-serif; font-size:76px; line-height:1; color:#fff; -webkit-text-stroke:8px #0a0a0a; paint-order:stroke fill; box-shadow:0 10px 0 rgba(0,0,0,.35); }
.peso small { display:block; font-size:34px; -webkit-text-stroke:0; color:#0a0a0a; }
.peso i { display:block; font-style:normal; font-size:40px; margin-top:4px; }
.vel { position:absolute; left:760px; top:300px; display:flex; align-items:center; gap:16px; padding:16px 34px; border-radius:40px; background:#facc15; border:8px solid #0a0a0a; opacity:0; font-family:"Anton", sans-serif; }
.vel b { font-weight:400; font-size:62px; color:#0a0a0a; }
.etq2 { position:absolute; padding:8px 24px; border-radius:30px; background:#16a34a; border:6px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:44px; opacity:0; white-space:nowrap; }
`,
  clave: ["GTA", "6", "dieciocho", "memoria", "rencorosos", "seguir", "cuchillo", "testigos", "policía", "estrella", "ropa", "casas", "amigo", "propiedad", "privada", "pizza", "mordisco",
    "perros", "gatos", "golosinas", "gatito", "dueño", "correa", "defenderla", "disparos", "cerdito", "miedo", "parque", "noria", "perro", "táser", "descarga", "vivo", "Lucía", "paciencia",
    "pierna", "cinemático", "película", "capturas", "perrito", "refresco", "lata", "encesta", "gimnasio", "libras", "kilos", "Jason", "recarga", "cargadores", "balas", "gallina", "vestida", "comentarios"],
});
