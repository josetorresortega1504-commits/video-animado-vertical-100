// Episodio 9 · Mariah Carey vuelve al número 1 (otra Navidad más)
// Uso: node episodios/09-mariah/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, girarRodillo, rodillo, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: {} });
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;

const cancion = (id, { x, y, titulo, artista, color = "#ef4444", w = 900 }) => `<div id="${id}" class="tarjeta cancion" style="left:${x}px; top:${y}px; width:${w}px">
  <div class="can-portada" style="background:${color}">${icono("snowflake", { size: 100, color: "#fff", stroke: 2.4 })}</div>
  <div class="can-info"><b>${titulo}</b><span>${artista}</span></div></div>`;
const copos = (pref, n = 12) => Array.from({ length: n }, (_, j) => `<div class="copo" id="${pref}-${j}" style="left:${60 + j * 85}px">${icono("snowflake", { size: 40 + (j % 3) * 14, color: "#e0f2fe", stroke: 2.4 })}</div>`).join("");
const nevar = (pref, t, n = 12) => Array.from({ length: n }).forEach((_, j) => add(`tl.fromTo("#${pref}-${j}", {opacity:0.9, y:-120, rotation:0}, {y:1500, rotation:${(j % 2 ? 1 : -1) * 220}, duration:${3 + (j % 4) * 0.5}, ease:"none", immediateRender:false}, ${r3(t + (j % 6) * 0.25)});`));

// ================================================================== GANCHO: cada diciembre, Mariah vuelve al número 1
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  ${copos("g-copo")}
  ${M.calendario("g-cal", "DIC", "25", { x: 110, y: 440, w: 300 })}
  <div id="g-n1" class="n1">Nº1</div>
  <div id="g-nombre" class="cinta-g">MARIAH CAREY</div>
  ${personajeEn("g-pj", "pjA", 430, 1050, 0.8, VERDE)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  nevar("g-copo", 0);
  aparecer("#g-cal", 0.05, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)", sonido: null });
  correr("pjA", "g-pj", P("mismo") - 0.5, -500, 0.6);
  aparecer("#g-nombre", P(["maráia", "mariah", "maraia"], 1) - 0.1, { desde: "scale:2.2, rotation:-20", ease: "back.out(1.4)", sonido: "impacto" });
  aparecer("#g-n1", P("número", 1) - 0.1, { desde: "scale:0, rotation:-90", ease: "back.out(2.2)", sonido: "golpe" });
  pose("pjA", P("número", 1), { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  M.temblor(P("número", 1) + 0.1, { amp: 10, veces: 4 });
  vidaPersonaje("pjA", P("mismo") + 0.2, P("canción") + 1, 7);
}
M.camino();

// ================================================================== B1 · LA CANCIÓN: de 1994
{
  const k = "b1", t = P("canción", 1) - 0.4;
  M.bloque(k, `
  ${cancion("b1-can", { x: 90, y: 580, titulo: "All I Want for Christmas Is You", artista: "Mariah Carey" })}
  <div id="b1-arbol" class="flota" style="left:140px; top:900px">${icono("tree-pine", { size: 330, color: "#22c55e", stroke: 2 })}</div>
  <div id="b1-anio" class="anio-big">1994</div>`);
  M.llegarBloque(0, t, "LA CANCIÓN", t + 0.6, { insignia: "♪" });
  aparecer("#b1-can", P("navidad", 1) - 0.25, { desde: "y:80", sonido: "notificacion" });
  aparecer("#b1-arbol", P("navidad", 1), { desde: "scale:0.3" });
  aparecer("#b1-anio", P(["mil", "1994"], 1) - 0.1, { desde: "scale:0.4", sonido: "golpe" });
  M.alejarBloque(0, P("llegó") - 0.9);
}

// ================================================================== B2 · 25 AÑOS DESPUÉS: su primer número 1 en EE. UU. (2019)
{
  const k = "b2", t = P("llegó") - 0.35;
  M.bloque(k, `
  <div class="linea-t"><i id="b2-linea"></i></div>
  <div id="b2-a1" class="anio-t" style="left:90px">1994<small>sale</small></div>
  <div id="b2-a2" class="anio-t verde" style="left:740px">2019<small>Nº1 EE. UU.</small></div>
  <div id="b2-num" class="grande-num" style="top:900px; font-size:230px; color:#facc15; line-height:1">+<span class="rod">${rodillo("b2-rod", "25", 230)}</span></div>
  <div id="b2-anios" class="grande-num" style="top:1150px; font-size:76px">AÑOS DESPUÉS</div>`);
  M.llegarBloque(1, t, "EL PRIMER Nº1", t + 0.6);
  aparecer("#b2-a1", P("llegó") + 0.1, { desde: "y:40" });
  const t19 = P(["diecinueve", "2019"]);
  add(`tl.fromTo("#b2-linea", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:${r3(Math.max(0.6, t19 - P("llegó") - 0.2))}, ease:"none"}, ${r3(P("llegó") + 0.2)});`);
  aparecer("#b2-a2", t19 - 0.1, { desde: "y:40", sonido: "golpe" });
  const tV = P(["veinticinco", "25"]) - 0.35;
  aparecer("#b2-num", tV, { desde: "scale:0.4", sonido: null });
  girarRodillo("b2-rod", "25", tV, 0.8);
  aparecer("#b2-anios", P("después", 1) - 0.1, { desde: "y:30" });
  M.alejarBloque(1, P("vuelto") - 0.8);
}

// ================================================================== B3 · OCTAVA NAVIDAD: 23 semanas en el número 1
{
  const k = "b3", t = P("vuelto") - 0.25;
  M.bloque(k, `
  <div class="arboles">${Array.from({ length: 8 }, (_, j) => `<div class="arbol" id="b3-ar${j}">${icono("tree-pine", { size: 150, color: "#22c55e", stroke: 2.2 })}<b>${j + 1}</b></div>`).join("")}</div>
  <div id="b3-oct" class="chip verde" style="left:250px; top:960px">${icono("sparkles", { size: 54, color: "#04130a", stroke: 2.6 })} 8ª NAVIDAD EN EL Nº1</div>
  <div id="b3-num" class="grande-num" style="top:1100px; font-size:200px; color:#facc15; line-height:1"><span class="rod">${rodillo("b3-rod", "23", 200)}</span></div>
  <div id="b3-sem" class="grande-num" style="top:1320px; font-size:64px">SEMANAS EN EL Nº1</div>`);
  M.llegarBloque(2, t, "OTRA NAVIDAD", t + 0.6, { insignia: "8" });
  const tO = P("octava");
  for (let j = 0; j < 8; j++) aparecer(`#b3-ar${j}`, tO - 0.6 + j * 0.1, { desde: "y:60, scale:0.4", sonido: j % 3 ? null : "pop" });
  aparecer("#b3-oct", P("navidad", 2) - 0.05, { desde: "y:40", sonido: "monedas" });
  const tV = P(["veintitrés", "23"]) - 0.35;
  aparecer("#b3-num", tV, { desde: "scale:0.4", sonido: null });
  girarRodillo("b3-rod", "23", tV, 0.8);
  aparecer("#b3-sem", P("semanas", 1) - 0.1, { desde: "y:30" });
  M.alejarBloque(2, P("quitó") - 0.8);
}

// ================================================================== B4 · LE QUITÓ EL PUESTO a una canción con un récord de 30 semanas
{
  const k = "b4", t = P("quitó") - 0.25;
  const fila = (id, pos, titulo, sub, y, color) => `<div id="${id}" class="tarjeta puesto" style="top:${y}px"><i style="background:${color}">${pos}</i><div><b>${titulo}</b><span>${sub}</span></div></div>`;
  M.bloque(k, `
  <div class="cab-rank">LISTA DE EE. UU.</div>
  ${fila("b4-otra", "1", "Choosin' Texas", "30 semanas en el Nº1", 680, "#64748b")}
  ${fila("b4-mar", "1", "All I Want for…", "Mariah Carey", 1060, "#22c55e")}
  <div id="b4-30" class="sello" style="left:300px; top:1300px">30 SEMANAS<small>récord</small></div>`);
  M.llegarBloque(3, t, "EL RELEVO", t + 0.6, { insignia: "↑" });
  aparecer("#b4-otra", P("quitó") + 0.05, { desde: "y:40" });
  aparecer("#b4-mar", P("puesto") - 0.1, { desde: "y:80" });
  // intercambio de puestos: Mariah sube, la otra baja
  add(`tl.to("#b4-mar", {y:-380, duration:0.55, ease:"back.out(1.6)"}, ${r3(P("puesto") + 0.3)});`);
  add(`tl.to("#b4-otra", {y:380, opacity:0.5, duration:0.55, ease:"power2.inOut"}, ${r3(P("puesto") + 0.3)});`);
  add(`tl.set("#b4-otra i", {textContent:"2"}, ${r3(P("puesto") + 0.6)});`);
  sfx("whoosh", P("puesto") + 0.3);
  sello("#b4-30", P(["treinta", "30"]) - 0.05, { rot: -8, sonido: "impacto" });
  M.alejarBloque(3, P(["artista"]) - 0.9);
}

// ================================================================== B5 · LA REINA: 102 semanas en el número 1, récord histórico
{
  const k = "b5", t = P("artista") - 0.35;
  M.bloque(k, `
  <div id="b5-corona" class="flota" style="left:400px; top:560px">${icono("crown", { size: 280, color: "#facc15", stroke: 2 })}</div>
  <div id="b5-num" class="grande-num" style="top:900px; font-size:220px; color:#facc15; line-height:1"><span class="rod">${rodillo("b5-rod", "102", 220)}</span></div>
  <div id="b5-sem" class="grande-num" style="top:1140px; font-size:64px">SEMANAS EN EL Nº1</div>
  <div id="b5-sello" class="sello verde" style="left:200px; top:1270px">RÉCORD HISTÓRICO</div>
  ${copos("b5-copo")}`);
  M.llegarBloque(4, t, "LA REINA", t + 0.6, { insignia: "★", colorInsignia: "#facc15" });
  aparecer("#b5-corona", P("artista") + 0.2, { desde: "y:-200, rotation:-20", ease: "bounce.out" });
  sello("#b5-sello", P("historia") - 0.05, { rot: -5, sonido: "impacto" });
  const tC = P(["ciento", "102"]) - 0.35;
  aparecer("#b5-num", tC, { desde: "scale:0.4", sonido: null });
  girarRodillo("b5-rod", "102", tC, 0.9);
  aparecer("#b5-sem", tC + 0.9, { desde: "y:30" });
  nevar("b5-copo", tC + 0.5);
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("empezaste") - 0.3, frase: "¡Desde noviembre!" });

M.escribir({
  clave: ["diciembre", "número", "uno", "navidad", "1994", "2019", "veinticinco", "25", "años", "octava", "veintitrés", "23",
    "semanas", "récord", "historia", "102", "ciento"],
  rojas: ["quitó", "treinta", "30"],
  css: `
.cinta-g { position:absolute; left:170px; top:900px; width:740px; height:100px; border-radius:20px; background:#ef4444; color:#fff; font-size:64px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:4; box-shadow:0 10px 24px rgba(0,0,0,.4); }
.n1 { position:absolute; left:520px; top:440px; width:450px; height:330px; border-radius:40px; background:#facc15; color:#0b0d12; font-size:200px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; box-shadow:0 30px 60px rgba(0,0,0,.45); }
.calendario .cal-num { font-size:150px; line-height:1.5; }
.copo { position:absolute; top:0; opacity:0; z-index:1; }
.flota { position:absolute; opacity:0; filter:drop-shadow(0 10px 20px rgba(0,0,0,.5)); }
.cancion { height:240px; padding:26px; display:flex; gap:28px; align-items:center; opacity:0; }
.can-portada { width:188px; height:188px; border-radius:24px; display:flex; align-items:center; justify-content:center; flex:none; }
.can-info { flex:1; min-width:0; }
.can-info b { display:block; font-size:50px; font-weight:900; line-height:1.1; }
.can-info span { display:block; font-size:46px; color:#6b7280; white-space:nowrap; margin-top:8px; }
.anio-big { position:absolute; left:500px; top:1000px; font-size:200px; font-weight:900; color:#facc15; opacity:0; }
.linea-t { position:absolute; left:180px; right:180px; top:690px; height:16px; border-radius:8px; background:rgba(255,255,255,.15); }
.linea-t i { display:block; width:100%; height:100%; border-radius:8px; background:#facc15; transform:scaleX(0); }
.anio-t { position:absolute; top:570px; width:250px; height:100px; border-radius:24px; background:#fff; color:#0b0d12; font-size:60px; font-weight:900; display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; line-height:1; }
.anio-t small { position:absolute; top:150px; font-size:46px; color:#9ca3af; white-space:nowrap; }
.anio-t.verde { background:#22c55e; color:#04130a; } .anio-t.verde small { color:#22c55e; }
#b2-num .rod, #b3-num .rod, #b5-num .rod { display:inline-flex; }
.arboles { position:absolute; left:90px; top:580px; width:900px; display:flex; flex-wrap:wrap; justify-content:center; gap:10px 40px; }
.arbol { position:relative; width:170px; text-align:center; opacity:0; }
.arbol b { position:absolute; left:0; right:0; top:62px; font-size:46px; font-weight:900; color:#fff; }
.cab-rank { position:absolute; left:0; width:1080px; top:570px; text-align:center; font-size:50px; color:#9ca3af; font-weight:900; }
.puesto { left:90px; width:900px; height:220px; padding:26px; display:flex; align-items:center; gap:30px; opacity:0; }
.puesto i { width:150px; height:150px; border-radius:30px; color:#fff; display:flex; align-items:center; justify-content:center; font-style:normal; font-size:100px; font-weight:900; flex:none; }
.puesto b { display:block; font-size:58px; font-weight:900; white-space:nowrap; }
.puesto span { display:block; font-size:46px; color:#6b7280; white-space:nowrap; }
`,
});
