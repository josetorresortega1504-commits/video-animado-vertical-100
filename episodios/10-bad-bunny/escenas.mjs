// Episodio 10 · Bad Bunny, el más escuchado del mundo por quinta vez
// Uso: node episodios/10-bad-bunny/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, girarRodillo, rodillo, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { Ysu: ["Y", "su"] } });
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;

const ondas = (id, x, y) => `<div id="${id}" class="ondas" style="left:${x}px; top:${y}px">${[0, 1, 2].map((j) => `<i id="${id}-${j}"></i>`).join("")}</div>`;
const lanzarOndas = (id, t, veces = 3) => [0, 1, 2].forEach((j) => add(`tl.fromTo("#${id}-${j}", {opacity:0.9, scale:0.3}, {opacity:0, scale:1.6, duration:1.1, ease:"power1.out", repeat:${veces - 1}, immediateRender:false}, ${r3(t + j * 0.35)});`));

// ================================================================== GANCHO: Bad Bunny lo ha vuelto a hacer
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  ${ondas("g-ondas", 540, 640)}
  <div id="g-mic" class="flota" style="left:390px; top:470px">${icono("mic-vocal", { size: 300, color: "#facc15", stroke: 2 })}</div>
  <div id="g-nombre" class="cinta-g">BAD BUNNY</div>
  <div id="g-otra" class="sello verde" style="left:300px; top:1050px">¡OTRA VEZ!</div>
  ${personajeEn("g-pj", "pjA", 760, 1040, 0.8, VERDE, true)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  aparecer("#g-mic", 0.05, { desde: "scale:1.6", sonido: null });
  lanzarOndas("g-ondas", 0.2, 2);
  aparecer("#g-nombre", P(["bóni", "bunny", "boni"], 1) - 0.25, { desde: "scale:2.2, rotation:-20", ease: "back.out(1.4)", sonido: "impacto" });
  correr("pjA", "g-pj", P("vuelto") - 0.5, 500, 0.6);
  sello("#g-otra", P("hacer") - 0.1, { rot: -8 });
  pose("pjA", P("hacer"), { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  vidaPersonaje("pjA", P("vuelto") + 0.2, P("artista") + 1, 7);
}
M.camino();

// ================================================================== B1 · EL MÁS ESCUCHADO del mundo en 2026
{
  const k = "b1", t = P("artista") - 0.3;
  M.bloque(k, `
  <div id="b1-globo" class="flota" style="left:330px; top:560px">${icono("globe", { size: 420, color: "#38bdf8", stroke: 1.6 })}</div>
  <div id="b1-n1" class="n1">Nº1</div>
  <div id="b1-txt" class="notif verde" style="top:1080px">${icono("headphones", { size: 74, color: "#04130a", stroke: 2.6 })}<div>MÁS ESCUCHADO<small>del mundo · 2026</small></div></div>`);
  M.llegarBloque(0, t, "EL Nº1 DEL MUNDO", t + 0.6, { insignia: "1" });
  aparecer("#b1-globo", P("escuchado", 1) - 0.2, { desde: "scale:0.4" });
  add(`tl.fromTo("#b1-globo svg", {rotation:0}, {rotation:40, transformOrigin:"50% 50%", duration:2.5, ease:"sine.inOut"}, ${r3(P("escuchado", 1))});`);
  aparecer("#b1-n1", P("mundo", 1) - 0.1, { desde: "scale:0, rotation:-90", ease: "back.out(2.2)", sonido: "golpe" });
  aparecer("#b1-txt", P(["espotifái", "spotify", "espotifai"], 1) - 0.1, { desde: "y:-200", ease: "bounce.out", sonido: "notificacion" });
  M.alejarBloque(0, P(["cinco", "5"], 1) - 0.8);
}

// ================================================================== B2 · CINCO VECES: 2020, 21, 22, 25 y 26
{
  const k = "b2", t = P(["cinco", "5"], 1) - 0.25;
  const anios = ["2020", "2021", "2022", "2025", "2026"];
  const pal = [["veinte", "2020"], ["veintiuno", "21"], ["veintidós", "22"], ["veinticinco", "25"], ["veintiséis", "26"]];
  M.bloque(k, `
  <div id="b2-num" class="grande-num" style="top:560px; font-size:210px; color:#facc15; line-height:1">×5</div>
  <div class="trofeos">${anios.map((a, j) => `<div class="trofeo" id="b2-t${j}">${icono("trophy", { size: 130, color: "#facc15", stroke: 2.2 })}<b>${a}</b></div>`).join("")}</div>`);
  M.llegarBloque(1, t, "CINCO VECES", t + 0.6, { insignia: "5" });
  aparecer("#b2-num", P("veces", 1) - 0.1, { desde: "scale:0.3", sonido: "impacto" });
  pal.forEach((w, j) => {
    let tj; try { tj = P(w); } catch { tj = P("veces", 1) + 0.6 + j * 0.5; }
    aparecer(`#b2-t${j}`, tj - 0.1, { desde: "y:80, scale:0.4", sonido: j % 2 ? "pop" : "monedas" });
  });
  M.alejarBloque(1, P("nadie") - 0.7);
}

// ================================================================== B3 · NADIE lo ha conseguido tantas veces
{
  const k = "b3", t = P("nadie") - 0.15;
  M.bloque(k, `
  <div id="b3-podio" class="podio"><div class="pd p2"><b>2</b></div><div class="pd p1"><b>1</b></div><div class="pd p3"><b>3</b></div></div>
  <div id="b3-corona" class="flota" style="left:440px; top:560px">${icono("crown", { size: 200, color: "#facc15", stroke: 2.2 })}</div>
  <div id="b3-sello" class="sello verde" style="left:150px; top:1300px">RÉCORD EN SPOTIFY<small>nadie tiene tantos</small></div>`);
  M.llegarBloque(2, t, "EL RÉCORD", t + 0.6, { insignia: "★", colorInsignia: "#facc15" });
  aparecer("#b3-podio", P("nadie") + 0.2, { desde: "y:120" });
  aparecer("#b3-corona", P("conseguido") - 0.1, { desde: "y:-200, rotation:-20", ease: "bounce.out" });
  sello("#b3-sello", P("tantas") - 0.05, { rot: -5, sonido: "impacto" });
  M.alejarBloque(2, P("sumó") - 0.8);
}

// ================================================================== B4 · LOS NÚMEROS: más de 19.500 millones y el disco más escuchado
{
  const k = "b4", t = P("sumó") - 0.3;
  M.bloque(k, `
  <div id="b4-num" class="grande-num" style="top:570px; font-size:100px; color:#22c55e; line-height:1">+<span class="rod">${rodillo("b4-rod", "19.500.000.000", 100)}</span></div>
  <div id="b4-rep" class="grande-num" style="top:720px; font-size:64px">REPRODUCCIONES</div>
  <div id="b4-disco" class="tarjeta album">
    <div class="alb-cara">${icono("disc-3", { size: 150, color: "#fff", stroke: 1.8 })}</div>
    <div class="alb-info"><b>DeBÍ TiRAR MáS FOToS</b><span>Disco más escuchado</span></div>
  </div>
  <div id="b4-n1" class="chip verde" style="left:330px; top:1290px">${icono("trophy", { size: 54, color: "#04130a", stroke: 2.6 })} Nº1 MUNDIAL</div>`);
  M.llegarBloque(3, t, "LOS NÚMEROS", t + 0.6, { insignia: "#" });
  const tN = P(["diecinueve", "19.500", "19"]) - 0.4;
  aparecer("#b4-num", tN, { desde: "scale:0.4", sonido: null });
  girarRodillo("b4-rod", "19.500.000.000", tN, 1.2);
  aparecer("#b4-rep", P("reproducciones") - 0.1, { desde: "y:30" });
  aparecer("#b4-disco", P("disco") - 0.15, { desde: "y:80", sonido: "notificacion" });
  aparecer("#b4-n1", P("mundo", 2) - 0.1, { desde: "scale:0.4", sonido: "golpe" });
  M.alejarBloque(3, P("detrás") - 0.7);
}

// ================================================================== B5 · DETRÁS: Drake, Taylor Swift y The Weeknd
{
  const k = "b5", t = P("detrás") - 0.15;
  const fila = (id, pos, nombre, y, color) => `<div id="${id}" class="tarjeta puesto" style="top:${y}px"><i style="background:${color}">${pos}</i><b>${nombre}</b></div>`;
  M.bloque(k, `
  ${fila("b5-f1", "1", "Bad Bunny", 570, "#22c55e")}
  ${fila("b5-f2", "2", "Drake", 790, "#64748b")}
  ${fila("b5-f3", "3", "Taylor Swift", 1010, "#64748b")}
  ${fila("b5-f4", "4", "The Weeknd", 1230, "#64748b")}
  <div id="b5-corona" class="flota" style="left:820px; top:560px">${icono("crown", { size: 120, color: "#facc15", stroke: 2.4 })}</div>`);
  M.llegarBloque(4, t, "EL TOP DEL AÑO", t + 0.6, { insignia: "4" });
  aparecer("#b5-f1", P("detrás") + 0.1, { desde: "x:-80" });
  aparecer("#b5-corona", P("detrás") + 0.3, { desde: "scale:0, rotation:-60", ease: "back.out(2.4)", sonido: "golpe" });
  aparecer("#b5-f2", P(["dreik", "drake"]) - 0.1, { desde: "x:-80", sonido: "whoosh" });
  aparecer("#b5-f3", P(["téilor", "taylor", "teilor"]) - 0.1, { desde: "x:-80", sonido: "whoosh" });
  aparecer("#b5-f4", P(["uíquend", "weeknd", "uiquend"]) - 0.15, { desde: "x:-80", sonido: "whoosh" });
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿cuál"), frase: "¡Todas, jaja!" });

M.escribir({
  clave: ["bad", "bunny", "artista", "escuchado", "mundo", "spotify", "2026", "cinco", "veces", "nadie", "diecinueve", "millones",
    "reproducciones", "disco", "fotos"],
  rojas: [],
  css: `
.cinta-g { position:absolute; left:220px; top:880px; width:640px; height:110px; border-radius:22px; background:#22c55e; color:#04130a; font-size:76px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:4; box-shadow:0 10px 24px rgba(0,0,0,.4); }
.flota { position:absolute; opacity:0; filter:drop-shadow(0 10px 20px rgba(0,0,0,.5)); }
.ondas { position:absolute; width:0; height:0; }
.ondas i { position:absolute; left:-260px; top:-260px; width:520px; height:520px; border-radius:50%; border:8px solid rgba(250,204,21,.6); opacity:0; }
.n1 { position:absolute; left:640px; top:860px; width:330px; height:200px; border-radius:36px; background:#facc15; color:#0b0d12; font-size:140px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; box-shadow:0 30px 60px rgba(0,0,0,.45); z-index:3; }
.trofeos { position:absolute; left:90px; top:850px; width:900px; display:flex; flex-wrap:wrap; justify-content:center; gap:30px 30px; }
.trofeo { width:270px; height:270px; border-radius:36px; background:rgba(250,204,21,.12); border:4px solid rgba(250,204,21,.4); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; opacity:0; }
.trofeo b { font-size:58px; font-weight:900; }
.podio { position:absolute; left:140px; top:800px; width:800px; height:440px; display:flex; align-items:flex-end; gap:20px; opacity:0; }
.pd { flex:1; border-radius:24px 24px 0 0; display:flex; justify-content:center; padding-top:20px; }
.pd b { font-size:110px; font-weight:900; color:#0b0d12; }
.p1 { height:440px; background:#facc15; } .p2 { height:320px; background:#cbd5e1; } .p3 { height:240px; background:#f59e0b; }
#b4-num .rod { display:inline-flex; }
.album { left:90px; top:860px; width:900px; height:300px; padding:30px; display:flex; gap:30px; align-items:center; opacity:0; }
.alb-cara { width:240px; height:240px; border-radius:26px; background:linear-gradient(160deg,#16a34a,#0ea5e9); display:flex; align-items:center; justify-content:center; flex:none; }
.alb-info b { display:block; font-size:54px; font-weight:900; line-height:1.1; }
.alb-info span { display:block; font-size:46px; color:#6b7280; margin-top:10px; }
.puesto { left:90px; width:900px; height:180px; padding:20px 26px; display:flex; align-items:center; gap:30px; opacity:0; }
.puesto i { width:130px; height:130px; border-radius:28px; color:#fff; display:flex; align-items:center; justify-content:center; font-style:normal; font-size:86px; font-weight:900; flex:none; }
.puesto b { font-size:66px; font-weight:900; white-space:nowrap; }
`,
});
