// Episodio 6 · Los dos retrasos de GTA 6
// Uso: node episodios/06-retrasos/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, flotar, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, girarRodillo, rodillo, cajaJuego, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { Vlos: ["V", "los"] } });
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;
const fecha = (id, mes, dia, anio, { x, y, color = "#ef4444" }) => `<div id="${id}" class="tarjeta fecha" style="left:${x}px; top:${y}px">
  <div class="f-cab" style="background:${color}">${icono("calendar", { size: 40, color: "#fff" })} ${mes}</div><div class="f-dia"${String(dia).length > 2 ? ' style="font-size:92px; line-height:2.2"' : ""}>${dia}</div><div class="f-anio">${anio}</div></div>`;

// ================================================================== GANCHO: tenía que salir en 2025… y lo retrasaron dos veces
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  ${cajaJuego("g-caja", { x: 380, y: 450 })}
  <div id="g-cinta" class="cinta-g">OTOÑO 2025</div>
  <div id="g-sello" class="sello" style="left:200px; top:1000px">RETRASADO</div>
  <div id="g-x2" class="x2">×2</div>
  ${personajeEn("g-pj", "pjA", 760, 1030, 0.8, VERDE, true)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-caja", {opacity:1, scale:1.15}, {opacity:1, scale:1, duration:0.5, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  aparecer("#g-cinta", P("otoño") - 0.1, { desde: "scale:2.2, rotation:-20", ease: "back.out(1.4)" });
  correr("pjA", "g-pj", P("salir") - 0.4, 500, 0.6);
  pose("pjA", P(["2025", "veinticinco"]), { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  // «lo retrasaron»: sello y la cinta se tacha
  sello("#g-sello", P("retrasaron") + 0.2, { rot: -8, sonido: "impacto" });
  add(`tl.to("#g-cinta", {backgroundColor:"#6b7280", duration:0.2}, ${r3(P("retrasaron") + 0.2)});`);
  pose("pjA", P("retrasaron") + 0.2, { bI: 0, bD: 0, aI: 0, aD: 0, cejas: 6, boca: BOCA.triste, dur: 0.2 });
  aparecer("#g-x2", P("dos") - 0.05, { desde: "scale:0, rotation:-90", ease: "back.out(2.4)", sonido: "golpe" });
  M.temblor(P("veces") , { amp: 12, veces: 5 });
  vidaPersonaje("pjA", P("salir") + 0.3, P("mayo", 1) + 1, 7);
}
M.camino();

// ================================================================== B1 · PRIMER RETRASO: a mayo de 2026
{
  const k = "b1", t = P("mayo", 1) - 0.3;
  M.bloque(k, `
  ${fecha("b1-anuncio", "ANUNCIO", "MAYO", "2025", { x: 90, y: 600, color: "#64748b" })}
  <div id="b1-flecha" class="flecha">${icono("arrow-right", { size: 120, color: "#facc15", stroke: 3 })}</div>
  ${fecha("b1-nueva", "MAYO", "26", "2026", { x: 640, y: 600 })}
  <div id="b1-txt" class="notif" style="top:1150px">${icono("clock", { size: 70, color: "#fff", stroke: 2.6 })}<div>PRIMER RETRASO<small>de 2025 a 2026</small></div></div>`);
  M.llegarBloque(0, t, "RETRASO 1", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b1-anuncio", P("mayo", 1) + 0.1, { desde: "y:80" });
  aparecer("#b1-txt", P("primer") - 0.1, { desde: "y:-200", ease: "bounce.out", sonido: "notificacion" });
  aparecer("#b1-flecha", P(["veintiséis", "26"], 1) - 0.4, { desde: "x:-60", sonido: "whoosh" });
  aparecer("#b1-nueva", P(["veintiséis", "26"], 1) - 0.15, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  latido("#b1-nueva", P(["veintiséis", "26"], 1) + 0.9, 1.1);
  M.alejarBloque(0, P(["6", "seis"], 1) - 0.75);
}

// ================================================================== B2 · SEGUNDO RETRASO: 6 meses más, al 19 de noviembre
{
  const k = "b2", t = P(["6", "seis"], 1) - 0.3;
  M.bloque(k, `
  ${fecha("b2-anuncio", "ANUNCIO", "6 NOV", "2025", { x: 90, y: 600, color: "#64748b" })}
  <div id="b2-meses" class="meses"><b>+<span class="rod">${rodillo("b2-rod", "6", 200)}</span></b><span>MESES</span></div>
  ${fecha("b2-nueva", "NOVIEMBRE", "19", "2026", { x: 640, y: 1040 })}
  <div id="b2-flecha" class="flecha" style="top:1200px; left:430px">${icono("arrow-right", { size: 120, color: "#facc15", stroke: 3 })}</div>
  ${fecha("b2-vieja", "MAYO", "26", "2026", { x: 90, y: 1040, color: "#64748b" })}`);
  M.llegarBloque(1, t, "RETRASO 2", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b2-anuncio", P("noviembre", 1) - 0.2, { desde: "y:80" });
  aparecer("#b2-vieja", P("segundo") - 0.1, { desde: "y:80" });
  add(`tl.to("#b2-vieja", {opacity:0.45, rotation:-4, duration:0.3}, ${r3(P("meses") + 0.1)});`);
  aparecer("#b2-meses", P("meses") - 0.35 - 0.25, { desde: "scale:0.3", sonido: null });
  girarRodillo("b2-rod", "6", P("meses") - 0.35 - 0.25, 0.7);
  aparecer("#b2-flecha", P("hasta") - 0.1, { desde: "x:-60", sonido: "whoosh" });
  aparecer("#b2-nueva", P(["diecinueve", "19"], 1) - 0.15, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)", sonido: "golpe" });
  M.alejarBloque(1, P("rockstar") - 0.7);
}

// ================================================================== B3 · PERDÓN… y a pulir el juego
{
  const k = "b3", t = P("rockstar") - 0.15;
  M.bloque(k, `
  <div id="b3-msg" class="tarjeta mensaje">
    <div class="msg-cab"><i>${icono("megaphone", { size: 54, color: "#fff" })}</i><b>Rockstar</b></div>
    <div class="msg-txt">Pide perdón por la espera</div>
  </div>
  ${cajaJuego("b3-caja", { x: 200, y: 1000, escala: 0.75 })}
  <div id="b3-brillo" class="brillo-barra"></div>
  ${[0, 1, 2].map((j) => `<div class="chispa" id="b3-ch${j}" style="left:${[560, 640, 520][j]}px; top:${[1000, 1130, 1260][j]}px">${icono("sparkles", { size: 90, color: "#facc15", stroke: 2.4 })}</div>`).join("")}
  <div id="b3-pulir" class="chip verde" style="left:560px; top:1380px">${icono("sparkles", { size: 50, color: "#04130a", stroke: 2.6 })} PULIR</div>`);
  M.llegarBloque(2, t, "PERDÓN", t + 0.6, { insignia: "!", colorInsignia: "#facc15", color: "#facc15" });
  aparecer("#b3-msg", P("perdón") - 0.2, { desde: "y:80", sonido: "notificacion" });
  aparecer("#b3-caja", P("necesitaba") - 0.1, { desde: "scale:0.4" });
  add(`tl.fromTo("#b3-brillo", {opacity:0, x:0}, {opacity:1, x:260, duration:0.6, ease:"power2.inOut"}, ${r3(P("pulir") - 0.1)});`);
  add(`tl.to("#b3-brillo", {opacity:0, duration:0.2}, ${r3(P("pulir") + 0.5)});`);
  [0, 1, 2].forEach((j) => aparecer(`#b3-ch${j}`, P("pulir") + j * 0.1, { desde: "scale:0, rotation:-90", sonido: j ? null : "monedas" }));
  aparecer("#b3-pulir", P("pulir") + 0.1, { desde: "x:-40", sonido: null });
  M.alejarBloque(2, P("desde") - 0.7);
}

// ================================================================== B4 · MÁS DE 13 AÑOS esperando
{
  const k = "b4", t = P("desde") - 0.15;
  M.bloque(k, `
  <div class="linea-t"><i id="b4-linea"></i></div>
  <div id="b4-a1" class="anio-t" style="left:90px">2013<small>GTA V</small></div>
  <div id="b4-a2" class="anio-t verde" style="left:740px">2026<small>GTA VI</small></div>
  <div id="b4-num" class="grande-num" style="top:560px; font-size:220px; color:#facc15; line-height:1">+<span class="rod">${rodillo("b4-rod", "13", 220)}</span></div>
  <div id="b4-anios" class="grande-num" style="top:790px; font-size:70px">AÑOS DE ESPERA</div>
  ${personajeEn("b4-pj", "pjB", 430, 1010, 0.7, { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" })}`);
  M.llegarBloque(3, t, "LA ESPERA", t + 0.6);
  aparecer("#b4-a1", P("gta", 2) - 0.1, { desde: "y:40" });
  add(`tl.fromTo("#b4-linea", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:${r3(Math.max(0.6, P(["trece", "13"]) - P("fans")))}, ease:"none"}, ${r3(P("fans"))});`);
  aparecer("#b4-a2", P(["trece", "13"]) - 0.1, { desde: "y:40" });
  aparecer("#b4-num", P(["trece", "13"]) - 0.35, { desde: "scale:0.4", sonido: null });
  girarRodillo("b4-rod", "13", P(["trece", "13"]) - 0.35, 0.8);
  aparecer("#b4-anios", P("años") - 0.05, { desde: "y:30" });
  correr("pjB", "b4-pj", P("fans") - 0.3, -500, 0.6);
  // espera aburrida: se apoya y bosteza
  pose("pjB", P("esperaron"), { bI: 60, bD: -60, aI: -120, aD: 120, cejas: 4, boca: BOCA.oh });
  add(`tl.to("#b4-pj", {rotation:-4, duration:0.6, ease:"sine.inOut", yoyo:true, repeat:2}, ${r3(P("esperaron") + 0.2)});`);
  vidaPersonaje("pjB", P("fans") + 0.3, P("fin") + 1, 3);
  M.alejarBloque(3, P("fin") - 0.7);
}

// ================================================================== B5 · ¡POR FIN!
{
  const k = "b5", t = P("fin") - 0.35;
  M.bloque(k, `
  ${fecha("b5-fecha", "NOVIEMBRE", "19", "2026", { x: 90, y: 600, color: "#22c55e" })}
  ${cajaJuego("b5-caja", { x: 560, y: 560, escala: 0.9 })}
  <div id="b5-cinta" class="cinta-g" style="left:520px; top:900px; width:430px">¡YA SALIÓ!</div>
  ${personajeEn("b5-pj", "pjC", 330, 1000, 0.8, VERDE)}
  ${Array.from({ length: 14 }, (_, j) => `<i class="confeti" id="b5-c${j}" style="left:${100 + j * 62}px; background:${["#22c55e", "#facc15", "#ef4444", "#38bdf8"][j % 4]}"></i>`).join("")}`);
  M.llegarBloque(4, t, "¡POR FIN!", t + 0.6, { insignia: "✓" });
  aparecer("#b5-fecha", P(["diecinueve", "19"], 2) - 0.1, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  aparecer("#b5-caja", P("noviembre", 3) - 0.1, { desde: "y:120, rotation:10", ease: "back.out(1.7)" });
  correr("pjC", "b5-pj", P("noviembre", 3) - 0.2, -500, 0.6);
  const tS = P("salió");
  aparecer("#b5-cinta", tS - 0.05, { desde: "scale:2.2, rotation:-20", ease: "back.out(1.4)", sonido: "impacto" });
  Array.from({ length: 14 }).forEach((_, j) => add(`tl.fromTo("#b5-c${j}", {opacity:1, y:-200, rotation:0}, {y:1500, rotation:${(j % 2 ? 1 : -1) * 540}, duration:${1.6 + (j % 4) * 0.2}, ease:"power1.in", immediateRender:false}, ${r3(tS + (j % 5) * 0.06)});`));
  pose("pjC", tS, { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -7, boca: BOCA.abierta, dur: 0.2 });
  saltar("b5-pj", tS + 0.05, 2);
  vidaPersonaje("pjC", tS, FIN, 5);
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿tú"), frase: "¡Sí, el primer día!" });

M.escribir({
  clave: ["gta", "6", "otoño", "2025", "veinticinco", "dos", "veces", "mayo", "veintiséis", "26", "2026", "seis", "6", "meses", "diecinueve", "19", "noviembre",
    "rockstar", "perdón", "pulir", "5", "fans", "trece", "13", "años", "fin", "salió", "primer"],
  rojas: ["retrasaron", "retraso"],
  css: `
.cinta-g { position:absolute; left:340px; top:820px; width:400px; height:90px; border-radius:16px; background:#22c55e; color:#04130a; font-size:56px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:4; box-shadow:0 10px 24px rgba(0,0,0,.4); }
.x2 { position:absolute; left:780px; top:860px; width:200px; height:160px; border-radius:30px; background:#facc15; color:#0b0d12; font-size:110px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:6; }
.fecha { width:350px; height:400px; overflow:hidden; text-align:center; opacity:0; }
.f-cab { height:84px; color:#fff; display:flex; align-items:center; justify-content:center; gap:10px; font-size:46px; font-weight:900; }
.f-dia { font-size:120px; font-weight:900; line-height:1.6; }
.f-anio { font-size:70px; font-weight:900; color:#6b7280; }
.flecha { position:absolute; left:450px; top:740px; opacity:0; }
.meses { position:absolute; left:500px; top:580px; width:500px; display:flex; flex-direction:column; align-items:center; opacity:0; }
.meses b { display:flex; font-size:200px; font-weight:900; color:#ef4444; line-height:1; }
.meses .rod { display:inline-flex; }
.meses > span { font-size:70px; font-weight:900; }
.mensaje { left:90px; top:580px; width:900px; height:330px; padding:34px; opacity:0; }
.msg-cab { display:flex; align-items:center; gap:20px; font-size:58px; font-weight:900; }
.msg-cab i { width:100px; height:100px; border-radius:50%; background:#0b0d12; display:flex; align-items:center; justify-content:center; }
.msg-txt { margin-top:30px; font-size:60px; font-weight:900; background:#f1f5f9; border-radius:24px; padding:24px 30px; }
.brillo-barra { position:absolute; left:200px; top:990px; width:70px; height:330px; background:linear-gradient(90deg,transparent,rgba(255,255,255,.9),transparent); transform:skewX(-20deg); opacity:0; z-index:5; }
.chispa { position:absolute; opacity:0; z-index:5; }
.linea-t { position:absolute; left:180px; right:180px; top:1000px; height:16px; border-radius:8px; background:rgba(255,255,255,.15); }
.linea-t i { display:block; width:100%; height:100%; border-radius:8px; background:#facc15; transform:scaleX(0); }
.anio-t { position:absolute; top:880px; width:250px; height:100px; border-radius:24px; background:#fff; color:#0b0d12; font-size:60px; font-weight:900; display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; line-height:1; }
.anio-t small { position:absolute; top:150px; font-size:46px; color:#9ca3af; }
.anio-t.verde { background:#22c55e; color:#04130a; } .anio-t.verde small { color:#22c55e; }
#b4-num .rod { display:inline-flex; }
.confeti { position:absolute; top:0; width:26px; height:40px; border-radius:6px; opacity:0; z-index:6; }
`,
});
