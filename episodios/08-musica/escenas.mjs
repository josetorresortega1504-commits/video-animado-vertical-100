// Episodio 8 · La banda sonora de GTA 6: Justice y The Weeknd
// Uso: node episodios/08-musica/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, cajaJuego, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: {} });
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;

// Reproductor de música genérico (no imita ninguna app concreta)
const cancion = (id, { x, y, titulo, artista, color = "#22c55e", w = 900 }) => `<div id="${id}" class="tarjeta cancion" style="left:${x}px; top:${y}px; width:${w}px">
  <div class="can-portada" style="background:${color}">${icono("music", { size: 90, color: "#fff", stroke: 2.4 })}</div>
  <div class="can-info"><b>${titulo}</b><span>${artista}</span><div class="can-barra"><i id="${id}-prog"></i></div></div></div>`;
// Ondas de sonido que salen de un punto
const ondas = (id, x, y) => `<div id="${id}" class="ondas" style="left:${x}px; top:${y}px">${[0, 1, 2].map((j) => `<i id="${id}-${j}"></i>`).join("")}</div>`;
const lanzarOndas = (id, t, veces = 3) => [0, 1, 2].forEach((j) => add(`tl.fromTo("#${id}-${j}", {opacity:0.9, scale:0.3}, {opacity:0, scale:1.6, duration:1.1, ease:"power1.out", repeat:${veces - 1}, immediateRender:false}, ${r3(t + j * 0.35)});`));

// ================================================================== GANCHO: GTA 6 tiene su propia banda sonora original
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  ${cajaJuego("g-caja", { x: 380, y: 420 })}
  ${ondas("g-ondas", 540, 630)}
  <div id="g-cascos" class="flota" style="left:110px; top:520px">${icono("headphones", { size: 200, color: "#22c55e", stroke: 2.2 })}</div>
  <div id="g-nota" class="flota" style="left:780px; top:480px">${icono("music-2", { size: 170, color: "#facc15", stroke: 2.4 })}</div>
  <div id="g-chip" class="cinta-g">BANDA SONORA ORIGINAL</div>
  ${personajeEn("g-pj", "pjA", 430, 1030, 0.8, VERDE)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-caja", {opacity:1, scale:1.15}, {opacity:1, scale:1, duration:0.5, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  aparecer("#g-chip", P("banda") - 0.1, { desde: "scale:2.2, rotation:-20", ease: "back.out(1.4)", sonido: "impacto" });
  lanzarOndas("g-ondas", P("sonora"), 3);
  aparecer("#g-cascos", P("original") - 0.1, { desde: "x:-120, rotation:-30" });
  aparecer("#g-nota", P("original") + 0.1, { desde: "x:120, rotation:30" });
  M.flotar("#g-nota", P("original") + 0.6, P("entera") + 1.5, { amp: 14, per: 1.6, rot: 6 });
  correr("pjA", "g-pj", P("escucharla") - 0.5, -500, 0.6);
  // se pone a bailar
  pose("pjA", P("entera"), { bI: 150, bD: -150, aI: -30, aD: 30, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  saltar("g-pj", P("entera") + 0.1, 2);
  vidaPersonaje("pjA", P("escucharla") + 0.2, P("compuso") + 1, 7);
}
M.camino();

// ================================================================== B1 · QUIÉN LA HIZO: Justice, dúo francés de electrónica
{
  const k = "b1", t = P("compuso") - 0.3;
  M.bloque(k, `
  <div id="b1-nombre" class="grande-num" style="top:570px; font-size:150px; letter-spacing:14px">JUSTICE</div>
  <div id="b1-duo" class="chip oscuro" style="left:170px; top:780px">${icono("users", { size: 54, color: "#fff", stroke: 2.6 })} DÚO</div>
  <div id="b1-fr" class="chip bandera" style="left:470px; top:780px"><i></i><i></i><i></i> FRANCIA</div>
  ${personajeEn("b1-pj1", "pjB", 230, 920, 0.7, { camiseta: "#0f172a", pantalon: "#1f2937", pelo: "#111827" })}
  ${personajeEn("b1-pj2", "pjC", 640, 920, 0.7, { camiseta: "#0f172a", pantalon: "#1f2937", pelo: "#3b2416" }, true)}
  <div id="b1-piano" class="flota" style="left:420px; top:1150px">${icono("piano", { size: 220, color: "#38bdf8", stroke: 2 })}</div>
  <div id="b1-elec" class="chip verde" style="left:250px; top:1430px">${icono("audio-waveform", { size: 54, color: "#04130a", stroke: 2.6 })} ELECTRÓNICA</div>`);
  M.llegarBloque(0, t, "QUIÉN LA HIZO", t + 0.6);
  aparecer("#b1-nombre", P("compuso") + 0.3, { desde: "scale:0.4", sonido: "impacto" });
  aparecer("#b1-duo", P(["dúo", "duo"]) - 0.1, { desde: "y:40" });
  correr("pjB", "b1-pj1", P(["dúo", "duo"]) - 0.3, -500, 0.6);
  correr("pjC", "b1-pj2", P(["dúo", "duo"]) - 0.2, 500, 0.6);
  aparecer("#b1-fr", P("francés") - 0.1, { desde: "y:40" });
  aparecer("#b1-piano", P("música") - 0.1, { desde: "scale:0.3" });
  aparecer("#b1-elec", P("electrónica") - 0.1, { desde: "x:-60" });
  vidaPersonaje("pjB", P(["dúo", "duo"]) + 0.4, P("sorpresa") + 0.3, 2);
  vidaPersonaje("pjC", P(["dúo", "duo"]) + 0.5, P("sorpresa") + 0.3, 4);
  M.alejarBloque(0, P("sorpresa") - 0.7);
}

// ================================================================== B2 · LA SORPRESA: una canción con The Weeknd, escrita juntos
{
  const k = "b2", t = P("sorpresa") - 0.15;
  M.bloque(k, `
  <div id="b2-regalo" class="flota" style="left:400px; top:560px">${icono("gift", { size: 260, color: "#facc15", stroke: 2 })}</div>
  ${cancion("b2-can", { x: 90, y: 900, titulo: "My Only Vice", artista: "Justice · The Weeknd", color: "#ef4444" })}
  <div id="b2-feat" class="sello verde" style="left:250px; top:700px">+ THE WEEKND</div>
  <div id="b2-boli" class="chip oscuro" style="left:250px; top:1260px">${icono("pen-line", { size: 54, color: "#facc15", stroke: 2.6 })} ESCRITA JUNTOS</div>`);
  M.llegarBloque(1, t, "LA SORPRESA", t + 0.6, { insignia: "!", colorInsignia: "#facc15", color: "#facc15" });
  aparecer("#b2-regalo", P("sorpresa") + 0.4, { desde: "scale:0.3, rotation:-20" });
  sacudir("#b2-regalo", P("canción") - 0.2, { x: 10, veces: 5 });
  desaparecer("#b2-regalo", P(["uíquend", "weeknd", "uiquend"]) - 0.25);
  sello("#b2-feat", P(["uíquend", "weeknd", "uiquend"]) - 0.1, { rot: -6, sonido: "impacto" });
  aparecer("#b2-can", P("llama") - 0.2, { desde: "y:80", sonido: "notificacion" });
  add(`tl.fromTo("#b2-can-prog", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:3, ease:"none"}, ${r3(P("llama"))});`);
  aparecer("#b2-boli", P("escribieron") - 0.1, { desde: "x:-60" });
  M.alejarBloque(1, P("primera", 1) - 0.7);
}

// ================================================================== B3 · NO ES LA PRIMERA VEZ: ya colaboraron en 2025
{
  const k = "b3", t = P("primera", 1) - 0.15;
  M.bloque(k, `
  <div class="linea-t"><i id="b3-linea"></i></div>
  <div id="b3-a1" class="anio-t" style="left:90px">2025<small>1ª canción</small></div>
  <div id="b3-a2" class="anio-t verde" style="left:740px">2026<small>GTA VI</small></div>
  <div id="b3-disco" class="disco">${icono("disc-3", { size: 280, color: "#e5e7eb", stroke: 1.6 })}</div>
  <div id="b3-pista" class="chip verde" style="left:180px; top:1400px">${icono("play", { size: 50, color: "#04130a", stroke: 2.6 })} CANCIÓN Nº 1 DEL DISCO</div>`);
  M.llegarBloque(2, t, "NO ES LA PRIMERA", t + 0.6, { insignia: "2" });
  aparecer("#b3-disco", P("abre") - 0.3, { desde: "scale:0.3" });
  add(`tl.fromTo("#b3-disco svg", {rotation:0}, {rotation:720, transformOrigin:"50% 50%", duration:3.5, ease:"none"}, ${r3(P("abre") - 0.2)});`);
  aparecer("#b3-pista", P("abre") + 0.1, { desde: "y:40" });
  const tT = P(["trabajó", "trabajo"]) - 0.1, t25 = P(["veinticinco", "2025"]);
  aparecer("#b3-a2", t + 0.7, { desde: "y:40" });
  aparecer("#b3-a1", tT, { desde: "y:40" });
  add(`tl.fromTo("#b3-linea", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:${r3(Math.max(0.6, t25 - tT))}, ease:"none"}, ${r3(tT + 0.1)});`);
  latido("#b3-a1", t25, 1.15);
  M.alejarBloque(2, P("además") - 0.7);
}

// ================================================================== B4 · EN LA RADIO: suena una canción suya de 2013
{
  const k = "b4", t = P("además") - 0.15;
  M.bloque(k, `
  <div id="b4-radio" class="radio-c">
    <div class="radio-dial"><i id="b4-aguja"></i></div>
    <div class="radio-txt">${icono("radio", { size: 70, color: "#facc15", stroke: 2.4 })} RADIO DEL JUEGO</div>
  </div>
  ${ondas("b4-ondas", 540, 1150)}
  ${cancion("b4-can", { x: 90, y: 1160, titulo: "The Weeknd", artista: "canción de 2013", color: "#7c3aed" })}`);
  M.llegarBloque(3, t, "EN LA RADIO", t + 0.6, { insignia: "♪" });
  aparecer("#b4-radio", P("radios", 1) - 0.25, { desde: "y:80" });
  add(`tl.fromTo("#b4-aguja", {x:0}, {x:520, duration:1.2, ease:"power2.inOut"}, ${r3(P("radios", 1))});`);
  lanzarOndas("b4-ondas", P("suena"), 2);
  aparecer("#b4-can", P("suena") + 0.2, { desde: "y:80", sonido: "notificacion" });
  add(`tl.fromTo("#b4-can-prog", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:2.5, ease:"none"}, ${r3(P("suena") + 0.4)});`);
  latido("#b4-can", P(["trece", "2013"]), 1.06);
  M.alejarBloque(3, P("radios", 2) - 0.9);
}

// ================================================================== B5 · OTRO DISCO: las canciones de las radios, aparte
{
  const k = "b5", t = P("radios", 2) - 0.35;
  M.bloque(k, `
  <div id="b5-d1" class="album" style="left:110px; top:600px"><div class="alb-cara" style="background:linear-gradient(160deg,#ff4fa3,#5b2bff)">${icono("music", { size: 120, color: "#fff", stroke: 2.2 })}</div><b>Banda sonora</b><span>Justice</span></div>
  <div id="b5-d2" class="album" style="left:580px; top:600px"><div class="alb-cara" style="background:linear-gradient(160deg,#22c55e,#0ea5e9)">${icono("radio", { size: 120, color: "#fff", stroke: 2.2 })}</div><b>Las radios</b><span>otro disco</span></div>
  <div id="b5-mas" class="mas">+</div>
  ${personajeEn("b5-pj", "pjD", 430, 1060, 0.75, VERDE)}`);
  M.llegarBloque(4, t, "OTRO DISCO", t + 0.6, { insignia: "+" });
  aparecer("#b5-d1", P("radios", 2) + 0.1, { desde: "x:-120, rotation:-12" });
  aparecer("#b5-mas", P("otro") - 0.1, { desde: "scale:0", sonido: null });
  aparecer("#b5-d2", P("disco", 2) - 0.1, { desde: "x:120, rotation:12", sonido: "golpe" });
  correr("pjD", "b5-pj", P("otro") - 0.3, 500, 0.6);
  pose("pjD", P("aparte"), { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  saltar("b5-pj", P("aparte") + 0.05, 1);
  vidaPersonaje("pjD", P("aparte") + 0.5, FIN, 5);
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿qué", 2), frase: "¡La de The Weeknd!" });

M.escribir({
  clave: ["gta", "6", "banda", "sonora", "original", "entera", "compuso", "dúo", "francés", "electrónica", "sorpresa", "juntos",
    "primera", "2025", "veinticinco", "radios", "2013", "trece", "disco", "aparte"],
  rojas: [],
  css: `
.cinta-g { position:absolute; left:120px; top:900px; width:840px; height:100px; border-radius:20px; background:#22c55e; color:#04130a; font-size:60px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:4; box-shadow:0 10px 24px rgba(0,0,0,.4); }
.flota { position:absolute; opacity:0; filter:drop-shadow(0 10px 20px rgba(0,0,0,.5)); }
.ondas { position:absolute; width:0; height:0; }
.ondas i { position:absolute; left:-260px; top:-260px; width:520px; height:520px; border-radius:50%; border:8px solid rgba(34,197,94,.7); opacity:0; }
.chip.bandera i { display:inline-block; width:22px; height:50px; }
.chip.bandera i:nth-child(1) { background:#1d4ed8; } .chip.bandera i:nth-child(2) { background:#fff; outline:2px solid #e5e7eb; } .chip.bandera i:nth-child(3) { background:#ef4444; margin-right:8px; }
.cancion { height:240px; padding:26px; display:flex; gap:28px; align-items:center; opacity:0; }
.can-portada { width:188px; height:188px; border-radius:24px; display:flex; align-items:center; justify-content:center; flex:none; }
.can-info { flex:1; min-width:0; }
.can-info b { display:block; font-size:62px; font-weight:900; white-space:nowrap; }
.can-info span { display:block; font-size:46px; color:#6b7280; white-space:nowrap; }
.can-barra { margin-top:22px; height:16px; border-radius:8px; background:#e5e7eb; overflow:hidden; }
.can-barra i { display:block; width:100%; height:100%; background:#22c55e; transform:scaleX(0); transform-origin:0 50%; }
.linea-t { position:absolute; left:180px; right:180px; top:690px; height:16px; border-radius:8px; background:rgba(255,255,255,.15); }
.linea-t i { display:block; width:100%; height:100%; border-radius:8px; background:#facc15; transform:scaleX(0); }
.anio-t { position:absolute; top:570px; width:250px; height:100px; border-radius:24px; background:#fff; color:#0b0d12; font-size:60px; font-weight:900; display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; line-height:1; }
.anio-t small { position:absolute; top:150px; font-size:46px; color:#9ca3af; white-space:nowrap; }
.anio-t.verde { background:#22c55e; color:#04130a; } .anio-t.verde small { color:#22c55e; }
.disco { position:absolute; left:400px; top:990px; opacity:0; }
.radio-c { position:absolute; left:90px; top:580px; width:900px; height:330px; border-radius:40px; background:#1e293b; border:6px solid #334155; padding:40px; opacity:0; }
.radio-dial { position:relative; height:110px; border-radius:20px; background:#0b0d12; background-image:repeating-linear-gradient(90deg, rgba(255,255,255,.35) 0 4px, transparent 4px 40px); }
.radio-dial i { position:absolute; left:120px; top:6px; width:10px; height:98px; border-radius:5px; background:#ef4444; box-shadow:0 0 14px #ef4444; }
.radio-txt { margin-top:36px; display:flex; align-items:center; gap:20px; font-size:58px; font-weight:900; }
.album { position:absolute; width:390px; text-align:center; opacity:0; }
.alb-cara { width:390px; height:390px; border-radius:30px; display:flex; align-items:center; justify-content:center; box-shadow:0 30px 60px rgba(0,0,0,.5); }
.album b { display:block; margin-top:22px; font-size:56px; font-weight:900; white-space:nowrap; }
.album span { display:block; font-size:46px; color:#9ca3af; }
.mas { position:absolute; left:500px; top:720px; width:80px; text-align:center; font-size:120px; font-weight:900; color:#facc15; opacity:0; }
`,
});
