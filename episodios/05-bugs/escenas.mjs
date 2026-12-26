// Episodio 5 · Los bugs más locos del lanzamiento de GTA 6
// Uso: node episodios/05-bugs/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, flotar, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, calendario, cajaJuego, bolsa, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)));
const FIN = M.FIN;
M.disenar(6);
const O = M.ORIGEN;
const NARANJA = { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" };
const bugN = (n) => P("bug", n);

// ================================================================== GANCHO: salió el 19 de noviembre… con sorpresas
{
  const [ox, oy] = O.gancho;
  const bichos = [[180, 860, -20], [820, 430, 25], [560, 790, 10], [930, 960, -35], [120, 470, 40], [420, 420, -10]];
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  ${calendario("g-cal", "NOV", "19", { x: 90, y: 470 })}
  ${cajaJuego("g-caja", { x: 600, y: 440, escala: 0.9 })}
  ${bichos.map(([x, y, r], j) => `<div class="bicho" id="g-b${j}" style="left:${x}px; top:${y}px; transform:rotate(${r}deg)">${icono("bug", { size: 110, color: "#ef4444", stroke: 2.4 })}</div>`).join("")}
  ${personajeEn("g-pj", "pjA", 430, 980, 0.95, VERDE)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-caja", {opacity:1, scale:1.1}, {opacity:1, scale:0.9, duration:0.5, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  aparecer("#g-cal", P(["diecinueve", "19"]) - 0.1, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  latido("#g-cal", P("noviembre"), 1.08);
  correr("pjA", "g-pj", P("jugadores") - 0.4, -520, 0.6);
  // «se llevaron sorpresas»: los bichos invaden la pantalla
  const tS = P("sorpresas");
  bichos.forEach((_, j) => {
    aparecer(`#g-b${j}`, tS - 0.3 + j * 0.08, { desde: "scale:0", sonido: j % 2 ? null : "pop" });
    add(`tl.to("#g-b${j}", {x:${(j % 2 ? -1 : 1) * 40}, y:${(j % 3 - 1) * 30}, duration:0.5, ease:"sine.inOut", yoyo:true, repeat:5}, ${r3(tS + 0.3)});`);
  });
  pose("pjA", tS, { bI: 150, bD: -150, aI: -110, aD: 110, cejas: -8, boca: BOCA.oh, dur: 0.2 });
  sacudir("#g-caja", tS, { x: 12, veces: 7 });
  vidaPersonaje("pjA", P("jugadores") + 0.3, bugN(1) + 1, 7);
}
M.camino();

// ================================================================== B1 · BUG 1: el clima congelado
{
  const k = "b1", t = bugN(1) - 0.12;
  M.bloque(k, `
  <div id="b1-clima" class="tarjeta clima">
    <div class="clima-ic">${icono("cloud-sun", { size: 260, color: "#f59e0b", stroke: 2 })}</div>
    <div class="clima-txt" data-layout-allow-overlap><b>CLIMA</b><span>siempre igual</span></div>
    <div id="b1-hielo" class="hielo" data-layout-allow-overlap>${icono("snowflake", { size: 130, color: "#e0f2fe", stroke: 2.4 })}<span>CONGELADO</span></div>
  </div>
  <div id="b1-reloj" class="reloj-ag"><svg viewBox="0 0 200 200" width="260" height="260"><circle cx="100" cy="100" r="88" fill="#fff" stroke="#0b0d12" stroke-width="10"/>
    <g id="b1-aguja"><rect x="96" y="30" width="8" height="74" rx="4" fill="#0b0d12"/></g><g id="b1-aguja2"><rect x="96" y="56" width="10" height="48" rx="5" fill="#ef4444"/></g><circle cx="100" cy="100" r="10" fill="#0b0d12"/></svg></div>
  <div id="b1-horas" class="chip oscuro" style="left:620px; top:1380px">${icono("clock", { size: 50, color: "#fff" })} HORAS</div>`);
  M.llegarBloque(0, t, "BUG 1: EL CLIMA", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b1-clima", P("tiempo") - 0.1, { desde: "y:80" });
  add(`tl.to("#b1-clima", {backgroundColor:"#bae6fd", duration:0.3}, ${r3(P("congelado") - 0.05)});`);
  aparecer("#b1-hielo", P("congelado") - 0.05, { desde: "scale:2, rotation:-30", ease: "power4.in", sonido: "golpe" });
  // el reloj corre a toda velocidad… y el clima no cambia
  const tH = P("mismo");
  aparecer("#b1-reloj", tH - 0.2, { desde: "scale:0" });
  add(`tl.fromTo("#b1-aguja", {rotation:0, svgOrigin:"100 100"}, {rotation:${360 * 8}, svgOrigin:"100 100", duration:${r3(P(["dos", "2"]) - tH)}, ease:"none"}, ${r3(tH)});`);
  add(`tl.fromTo("#b1-aguja2", {rotation:0, svgOrigin:"100 100"}, {rotation:360, svgOrigin:"100 100", duration:${r3(P(["dos", "2"]) - tH)}, ease:"none"}, ${r3(tH)});`);
  aparecer("#b1-horas", P("horas") - 0.1, { desde: "y:40" });
  M.alejarBloque(0, bugN(2) - 0.7);
}

// ================================================================== B2 · BUG 2: la policía no te deja en paz
{
  const k = "b2", t = bugN(2) - 0.12;
  M.bloque(k, `
  <div id="b2-sirena" class="sirena"><i class="rojo"></i><i class="azul"></i>${icono("siren", { size: 130, color: "#fff", stroke: 2.4 })}</div>
  <div class="estrellas">${[0, 1, 2, 3, 4].map((j) => `<div class="estrella" id="b2-e${j}">${icono("star", { size: 130, color: "#facc15", stroke: 2.4 })}</div>`).join("")}</div>
  <div id="b2-busq" class="grande-num" style="top:900px; font-size:52px">NIVEL DE BÚSQUEDA</div>
  ${personajeEn("b2-pj", "pjB", 430, 990, 0.85, NARANJA)}
  <div id="b2-nunca" class="sello" style="left:150px; top:1180px">NUNCA SE IBA</div>`);
  M.llegarBloque(1, t, "BUG 2: LA POLICÍA", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b2-sirena", P("policía") - 0.1, { desde: "scale:0", sonido: "notificacion" });
  add(`tl.to("#b2-sirena .rojo", {opacity:0.15, duration:0.18, yoyo:true, repeat:${Math.floor((P("comentarios") - P("policía")) / 0.18) | 0 || 1}}, ${r3(P("policía"))});`);
  add(`tl.fromTo("#b2-sirena .azul", {opacity:0.15}, {opacity:1, duration:0.18, yoyo:true, repeat:30}, ${r3(P("policía"))});`);
  correr("pjB", "b2-pj", P("paz") - 0.6, -500, 0.6);
  // carrera en el sitio: no consigue escapar
  add(`tl.fromTo("#pjB-piernaI", {rotation:28, svgOrigin:"93 305"}, {rotation:-28, svgOrigin:"93 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${Math.round((P("nunca") + 0.6 - P("paz")) / 0.12)}, immediateRender:false}, ${r3(P("paz"))});`);
  add(`tl.fromTo("#pjB-piernaD", {rotation:-28, svgOrigin:"127 305"}, {rotation:28, svgOrigin:"127 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${Math.round((P("nunca") + 0.6 - P("paz")) / 0.12)}, immediateRender:false}, ${r3(P("paz"))});`);
  pose("pjB", P("paz"), { cejas: -6, boca: BOCA.oh });
  [0, 1, 2, 3, 4].forEach((j) => aparecer(`#b2-e${j}`, P("nivel") - 0.2 + j * 0.08, { desde: "scale:0, rotation:-90", sonido: j ? null : "pop" }));
  aparecer("#b2-busq", P("búsqueda") - 0.1, { desde: "y:30", sonido: null });
  // intentan apagarse… y vuelven
  add(`tl.to(".estrella", {opacity:0.25, duration:0.25, yoyo:true, repeat:3, stagger:0.05}, ${r3(P("iba") - 0.1)});`);
  sello("#b2-nunca", P("nunca") + 0.15, { rot: -6 });
  vidaPersonaje("pjB", P("paz"), bugN(3) + 1, 3);
  M.alejarBloque(1, bugN(3) - 0.7);
}

// ================================================================== B3 · BUG 3: el autoguardado falla
{
  const k = "b3", t = bugN(3) - 0.12;
  M.bloque(k, `
  <div id="b3-guardar" class="tarjeta guardar">
    <div class="g-fila"><span id="b3-spin">${icono("loader-circle", { size: 90, color: "#0b0d12", stroke: 2.6 })}</span><b>Guardando…</b></div>
    <div id="b3-error" class="g-error">${icono("circle-x", { size: 90, color: "#fff", stroke: 2.6 })} ERROR AL GUARDAR</div>
  </div>
  <div id="b3-prog" class="tarjeta progreso"><b>TU PROGRESO</b><div class="p-barra"><i id="b3-fill"></i></div><span id="b3-pct">0 %</span></div>`);
  M.llegarBloque(2, t, "BUG 3: EL GUARDADO", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b3-guardar", P("autoguardado") - 0.2, { desde: "y:80" });
  add(`tl.to("#b3-spin svg", {rotation:720, duration:1.2, ease:"none"}, ${r3(P("autoguardado"))});`);
  aparecer("#b3-error", P("fallaba") - 0.05, { desde: "scaleY:0", ease: "back.out(2)", sonido: "golpe" });
  sacudir("#b3-guardar", P("fallaba") + 0.1, { x: 14, veces: 7 });
  aparecer("#b3-prog", P("fallaba") + 0.3, { desde: "y:60", sonido: null });
  add(`tl.fromTo("#b3-fill", {scaleX:1}, {scaleX:0, transformOrigin:"0 50%", duration:0.8, ease:"power2.in", immediateRender:false}, ${r3(P("perdías"))});`);
  add(`tl.fromTo("#b3-pct", {opacity:0}, {opacity:1, duration:0.2}, ${r3(P("progreso") + 0.2)});`);
  sfx("subida", P("perdías"));
  M.alejarBloque(2, bugN(4) - 0.7);
}

// ================================================================== B4 · BUG 4: el compañero no te da la bolsa
{
  const k = "b4", t = bugN(4) - 0.12;
  M.bloque(k, `
  ${personajeEn("b4-yo", "pjC", 110, 840, 0.95, VERDE)}
  ${personajeEn("b4-comp", "pjD", 640, 840, 0.95, { camiseta: "#6366f1", pantalon: "#1f2937", pelo: "#3b2416" }, true)}
  ${bolsa("b4-bolsa", { x: 780, y: 1060, escala: 0.75 })}
  <div id="b4-no" class="chip rojo" style="left:520px; top:600px">${icono("x", { size: 56, color: "#fff", stroke: 3 })} NO TE LA DA</div>
  <div id="b4-mano" class="chip oscuro" style="left:110px; top:600px">${icono("hand", { size: 50, color: "#fff" })} dámela</div>`);
  M.llegarBloque(3, t, "BUG 4: TU COMPAÑERO", t + 0.6, { colorInsignia: "#ef4444" });
  correr("pjC", "b4-yo", P("compañero") - 0.5, -500, 0.55);
  correr("pjD", "b4-comp", P("compañero") - 0.3, 500, 0.55);
  aparecer("#b4-bolsa", P("compañero") + 0.2, { desde: "scale:0.3" });
  // pides la bolsa: brazo extendido
  pose("pjC", P("darte") - 0.1, { bD: -80, aD: 0 });
  aparecer("#b4-mano", P("darte") - 0.1, { desde: "y:30" });
  // se niega: la cabeza dice que no
  add(`tl.fromTo("#pjD-cabeza", {rotation:-12, svgOrigin:"110 170"}, {rotation:12, svgOrigin:"110 170", duration:0.14, yoyo:true, repeat:7, immediateRender:false}, ${r3(P("negaba"))});`);
  pose("pjD", P("negaba"), { cejas: 6, boca: BOCA.triste });
  aparecer("#b4-no", P("negaba") + 0.05, { desde: "scale:2, rotation:-10", ease: "power4.in", sonido: "golpe" });
  pose("pjC", P("botín"), { bI: 140, bD: -140, aI: -100, aD: 100, cejas: -8, boca: BOCA.oh, dur: 0.2 });
  vidaPersonaje("pjC", P("compañero"), P("redes") + 1, 5);
  vidaPersonaje("pjD", P("compañero"), P("redes") + 1, 6);
  M.alejarBloque(3, P("redes") - 0.75);
}

// ================================================================== B5 · EN REDES: coches que salen volando
{
  const k = "b5", t = P("redes") - 0.4;
  M.bloque(k, `
  <div id="b5-post" class="tarjeta post">
    <div class="post-cab"><i></i><div><b></b><span></span></div></div>
    <div class="post-video"><div class="pv-suelo"></div>
      <div id="b5-coche" class="pv-coche">${icono("car", { size: 200, color: "#38bdf8", stroke: 2.2 })}</div>
      <div id="b5-otro" class="pv-otro">${icono("car", { size: 200, color: "#f97316", stroke: 2.2 })}</div>
      <div id="b5-choque" class="pv-choque">${icono("zap", { size: 140, color: "#facc15", stroke: 2.4 })}</div></div>
    <div class="post-pie">${icono("heart", { size: 50, color: "#ef4444" })}${icono("message-circle", { size: 50, color: "#0b0d12" })}${icono("share-2", { size: 50, color: "#0b0d12" })}</div>
  </div>
  <div id="b5-viral" class="chip verde" style="left:300px; top:1370px">${icono("trending-up", { size: 50, color: "#04130a", stroke: 3 })} CLIPS VIRALES</div>`);
  M.llegarBloque(4, t, "EN REDES", t + 0.6, { insignia: "!", colorInsignia: "#facc15", color: "#facc15" });
  aparecer("#b5-post", P("circularon") - 0.1, { desde: "y:80" });
  aparecer("#b5-viral", P("clips") - 0.05, { desde: "y:40" });
  add(`tl.fromTo("#b5-coche", {x:-260}, {x:0, duration:0.6, ease:"power2.in"}, ${r3(P("coches") - 0.1)});`);
  add(`tl.fromTo("#b5-otro", {x:260}, {x:0, duration:0.6, ease:"power2.in"}, ${r3(P("coches") - 0.1)});`);
  const tCh = Math.min(P("choque"), P("volando") + 0.2) - 0.1;
  aparecer("#b5-choque", P("coches") + 0.5, { desde: "scale:0", sonido: "impacto" });
  add(`tl.to("#b5-coche", {x:-120, y:-420, rotation:-540, duration:1.1, ease:"power2.out"}, ${r3(P("coches") + 0.5)});`);
  add(`tl.to("#b5-choque", {opacity:0, duration:0.3}, ${r3(P("coches") + 0.9)});`);
  sfx("whoosh", P("saliendo"));
  latido("#b5-post .post-pie svg:first-child", tCh + 0.2, 1.5);
  M.alejarBloque(4, P("rockstar") - 0.7);
}

// ================================================================== B6 · EL PARCHE: 4 días después
{
  const k = "b6", t = P("rockstar") - 0.12;
  const arreglos = ["Clima congelado", "Nivel de búsqueda", "Autoguardado", "Bolsas del botín"];
  M.bloque(k, `
  ${calendario("b6-cal", "NOV", "23", { x: 90, y: 570, w: 280 })}
  <div id="b6-dias" class="chip verde" style="left:400px; top:660px">${icono("timer", { size: 50, color: "#04130a", stroke: 2.6 })} 4 DÍAS DESPUÉS</div>
  <div id="b6-notas" class="tarjeta notas6">${arreglos.map((a, j) => `<div class="arreglo" id="b6-a${j}">${icono("circle-check", { size: 56, color: "#16a34a", stroke: 2.6 })} ${a}</div>`).join("")}</div>
  <div class="pila" data-layout-allow-overlap>${[0, 1, 2].map((j) => `<div class="act" id="b6-act${j}">${icono("download", { size: 44, color: "#fff" })} Actualización</div>`).join("")}</div>`);
  M.llegarBloque(5, t, "EL PARCHE", t + 0.6);
  aparecer("#b6-cal", P(["veintitrés", "23"]) - 0.1, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  aparecer("#b6-dias", P(["cuatro", "4"]) - 0.05, { desde: "x:-60" });
  aparecer("#b6-notas", P("parche") - 0.1, { desde: "y:80" });
  arreglos.forEach((_, j) => aparecer(`#b6-a${j}`, P("parche") + 0.2 + j * 0.25, { desde: "x:-40", sonido: "clic" }));
  [0, 1, 2].forEach((j) => aparecer(`#b6-act${j}`, P("varias") - 0.1 + j * 0.18, { desde: "y:80", sonido: "notificacion" }));
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("ha") - 0.2, frase: "¡A mí el de la policía!" });

M.escribir({
  clave: ["gta", "6", "diecinueve", "19", "noviembre", "uno", "dos", "tres", "cuatro", "1", "2", "3", "4", "tiempo", "clima", "horas", "policía", "nivel", "búsqueda",
    "autoguardado", "progreso", "compañero", "bolsa", "redes", "clips", "volando", "rockstar", "parche", "veintitrés", "23", "días", "actualizaciones"],
  rojas: ["sorpresas", "bug", "congelado", "nunca", "fallaba", "perdías", "negaba", "choque"],
  css: `
.bicho { position:absolute; opacity:0; z-index:5; filter:drop-shadow(0 6px 10px rgba(0,0,0,.6)); }
.clima { left:90px; top:570px; width:900px; height:560px; opacity:0; overflow:hidden; display:flex; align-items:center; gap:30px; padding:0 50px; }
.clima-txt b { display:block; font-size:90px; font-weight:900; }
.clima-txt span { display:block; font-size:50px; color:#6b7280; }
.hielo { position:absolute; inset:0; background:rgba(14,116,144,.78); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; font-size:90px; font-weight:900; color:#fff; opacity:0; }
.reloj-ag { position:absolute; left:110px; top:1170px; width:260px; height:260px; opacity:0; }
.sirena { position:absolute; left:390px; top:560px; width:300px; height:200px; border-radius:100px 100px 30px 30px; background:#1f2937; display:flex; align-items:center; justify-content:center; opacity:0; overflow:hidden; }
.sirena i { position:absolute; top:0; bottom:0; width:50%; }
.sirena .rojo { left:0; background:#ef4444; } .sirena .azul { right:0; background:#3b82f6; opacity:.15; }
.sirena svg { position:relative; }
.estrellas { position:absolute; left:90px; top:780px; width:900px; display:flex; justify-content:space-between; }
.estrella { opacity:0; } .estrella svg { fill:#facc15; }
.guardar { left:90px; top:580px; width:900px; height:420px; opacity:0; overflow:hidden; }
.g-fila { display:flex; align-items:center; gap:30px; padding:50px; font-size:80px; }
.g-fila span { display:inline-flex; }
.g-error { position:absolute; left:0; right:0; bottom:0; height:180px; background:#ef4444; color:#fff; display:flex; align-items:center; justify-content:center; gap:20px; font-size:66px; font-weight:900; opacity:0; transform-origin:50% 100%; }
.progreso { left:90px; top:1080px; width:900px; height:300px; padding:34px; opacity:0; }
.progreso b { font-size:56px; font-weight:900; }
.p-barra { margin-top:24px; height:70px; border-radius:35px; background:#e5e7eb; overflow:hidden; }
.p-barra i { display:block; width:100%; height:100%; background:#22c55e; transform-origin:0 50%; }
.progreso span { position:absolute; right:40px; top:34px; font-size:56px; font-weight:900; color:#ef4444; opacity:0; }
.post { left:90px; top:560px; width:900px; height:780px; opacity:0; overflow:hidden; }
.post-cab { display:flex; align-items:center; gap:20px; padding:26px 30px; }
.post-cab i { width:80px; height:80px; border-radius:50%; background:linear-gradient(135deg,#f97316,#ec4899); }
.post-cab b { display:block; width:280px; height:26px; border-radius:13px; background:#0b0d12; margin-bottom:12px; }
.post-cab span { display:block; width:180px; height:22px; border-radius:11px; background:#d1d5db; }
.post-video { position:relative; height:520px; background:linear-gradient(180deg,#38bdf8,#bae6fd 70%); overflow:hidden; }
.pv-suelo { position:absolute; left:0; right:0; bottom:0; height:130px; background:#334155; }
.pv-coche, .pv-otro { position:absolute; bottom:90px; }
.pv-coche { left:220px; } .pv-otro { left:470px; transform:scaleX(-1); }
.pv-otro svg { transform:scaleX(-1); }
.pv-choque { position:absolute; left:380px; bottom:200px; opacity:0; }
.post-pie { display:flex; gap:40px; padding:30px 34px; }
.notas6 { left:90px; top:820px; width:900px; height:460px; padding:20px 34px; opacity:0; }
.arreglo { display:flex; align-items:center; gap:20px; height:105px; font-size:52px; font-weight:900; border-bottom:3px solid #e5e7eb; opacity:0; }
.arreglo:last-child { border-bottom:none; }
.pila { position:absolute; left:400px; top:1300px; width:560px; height:200px; }
.act { position:absolute; left:0; width:520px; height:100px; border-radius:24px; background:#1f2937; border:3px solid #22c55e; color:#fff; display:flex; align-items:center; justify-content:center; gap:14px; font-size:46px; font-weight:900; opacity:0; }
#b6-act0 { top:0; left:0; } #b6-act1 { top:30px; left:20px; } #b6-act2 { top:60px; left:40px; }
`,
});
