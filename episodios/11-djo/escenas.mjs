// Episodio 11 · La canción más escuchada del año la canta el actor de Steve (Stranger Things)
// Uso: node episodios/11-djo/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { Keity: "Keery", "Keity,": "Keery" } });
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;

const cancion = (id, { x, y, titulo, artista, color = "#22c55e", w = 900 }) => `<div id="${id}" class="tarjeta cancion" style="left:${x}px; top:${y}px; width:${w}px">
  <div class="can-portada" style="background:${color}">${icono("music", { size: 90, color: "#fff", stroke: 2.4 })}</div>
  <div class="can-info"><b>${titulo}</b><span>${artista}</span><div class="can-barra"><i id="${id}-prog"></i></div></div></div>`;
const STEVE = { camiseta: "#f8fafc", pantalon: "#1e3a8a", pelo: "#6b3f1d" };

// ================================================================== GANCHO: la canción más escuchada del año… no es nueva
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  ${cancion("g-can", { x: 90, y: 430, titulo: "¿?¿?¿?", artista: "Nº1 del mundo · 2026", color: "#facc15" })}
  <div id="g-n1" class="n1">Nº1</div>
  <div id="g-sello" class="sello" style="left:250px; top:1000px">NO ES NUEVA</div>
  ${personajeEn("g-pj", "pjA", 720, 1040, 0.8, VERDE, true)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-can", {opacity:1, scale:1.12}, {opacity:1, scale:1, duration:0.5, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-can-prog", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:3, ease:"none"}, 0.2);`);
  sfx("golpe", 0);
  aparecer("#g-n1", P("escuchada") - 0.1, { desde: "scale:0, rotation:-90", ease: "back.out(2.2)", sonido: "golpe" });
  correr("pjA", "g-pj", P("mundo") - 0.4, 500, 0.6);
  sello("#g-sello", P("nueva") - 0.1, { rot: -8, sonido: "impacto" });
  pose("pjA", P("nueva"), { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.oh, dur: 0.2 });
  vidaPersonaje("pjA", P("mundo") + 0.3, P("salió") + 1, 7);
}
M.camino();

// ================================================================== B1 · DE 2022: casi nadie la conocía
{
  const k = "b1", t = P("salió") - 0.3;
  M.bloque(k, `
  ${M.calendario("b1-cal", "SALIÓ", "2022", { x: 290, y: 570, w: 500 })}
  <div id="b1-nadie" class="notif" style="top:1080px; background:#334155">${icono("eye-off", { size: 74, color: "#fff", stroke: 2.6 })}<div>CASI NADIE<small>la conocía</small></div></div>`);
  M.llegarBloque(0, t, "DE 2022", t + 0.6);
  aparecer("#b1-cal", P(["veintidós", "2022"]) - 0.2, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  aparecer("#b1-nadie", P("nadie") - 0.1, { desde: "y:80", sonido: "whoosh" });
  M.alejarBloque(0, P("canta") - 0.7);
}

// ================================================================== B2 · QUIÉN LA CANTA: Djo… no es un cantante cualquiera
{
  const k = "b2", t = P("canta") - 0.15;
  M.bloque(k, `
  ${cancion("b2-can", { x: 90, y: 570, titulo: "End of Beginning", artista: "Djo" })}
  <div id="b2-mic" class="flota" style="left:120px; top:900px">${icono("mic-vocal", { size: 260, color: "#facc15", stroke: 2 })}</div>
  ${personajeEn("b2-pj", "pjB", 560, 900, 0.75, { camiseta: "#0b0d12", pantalon: "#0b0d12", pelo: "#0b0d12", piel: "#0b0d12", zapato: "#0b0d12", suela: "#0b0d12" })}
  <div id="b2-q" class="interroga">?</div>`);
  M.llegarBloque(1, t, "EL CANTANTE", t + 0.6, { insignia: "♪" });
  aparecer("#b2-can", P("canta") + 0.1, { desde: "y:80", sonido: "notificacion" });
  add(`tl.fromTo("#b2-can-prog", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:3, ease:"none"}, ${r3(P("canta") + 0.3)});`);
  aparecer("#b2-mic", P("cantante") - 0.2, { desde: "scale:0.3" });
  aparecer("#b2-pj", P("cantante") - 0.1, { desde: "y:60", sonido: null });
  aparecer("#b2-q", P("cualquiera") - 0.15, { desde: "scale:0, rotation:-60", ease: "back.out(2.4)", sonido: "golpe" });
  M.alejarBloque(1, P("actor") - 1.1);
}

// ================================================================== B3 · ES ACTOR: Joe Keery, Steve en Stranger Things
{
  const k = "b3", t = P("actor") - 0.6;
  M.bloque(k, `
  <div id="b3-tele" class="tele">${icono("clapperboard", { size: 150, color: "#fff", stroke: 2.2 })}<b>Stranger Things</b></div>
  ${personajeEn("b3-pj", "pjC", 660, 960, 0.8, STEVE, true)}
  <div id="b3-nombre" class="cinta-g">JOE KEERY</div>
  <div id="b3-papel" class="chip oscuro" style="left:110px; top:1360px">${icono("tv", { size: 50, color: "#facc15", stroke: 2.6 })} Es «Steve»</div>`);
  M.llegarBloque(2, t, "¡ES ACTOR!", t + 0.6, { insignia: "!", colorInsignia: "#facc15", color: "#facc15" });
  aparecer("#b3-nombre", P(["kíri", "keery", "kiri"]) - 0.15, { desde: "scale:2.2, rotation:-20", ease: "back.out(1.4)", sonido: "impacto" });
  correr("pjC", "b3-pj", P("actor") - 0.3, 500, 0.6);
  aparecer("#b3-papel", P(["estív", "steve", "estiv"]) - 0.1, { desde: "x:-60" });
  aparecer("#b3-tele", P(["stréinyer", "stranger", "streinyer"]) - 0.25, { desde: "scale:0.4", sonido: "golpe" });
  pose("pjC", P(["estív", "steve", "estiv"]) + 0.1, { bI: 0, bD: -150, aD: 20, cejas: -4, boca: BOCA.sonrisa, dur: 0.2 });
  vidaPersonaje("pjC", P("actor") + 0.4, P("viral") + 0.5, 3);
  M.alejarBloque(2, P(["veinticuatro", "2024"]) - 0.9);
}

// ================================================================== B4 · VIRAL: 2024 en redes y tras el final de la serie
{
  const k = "b4", t = P(["veinticuatro", "2024"]) - 0.35;
  M.bloque(k, `
  <div id="b4-movil" class="movil"><div class="mov-pant"><i class="mov-nota">${icono("music", { size: 120, color: "#fff", stroke: 2.2 })}</i></div></div>
  ${[0, 1, 2, 3, 4].map((j) => `<div class="corazon" id="b4-h${j}" style="left:${330 + (j % 3) * 50}px">${icono("heart", { size: 70, color: "#ef4444", stroke: 2.6 })}</div>`).join("")}
  <div id="b4-anio" class="chip verde" style="left:110px; top:580px">2024 · VIRAL</div>
  <div class="grafica" id="b4-graf"><svg viewBox="0 0 440 320" width="440" height="320"><path id="b4-linea" d="M10 300 L110 270 L180 280 L250 200 L320 220 L430 20" fill="none" stroke="#22c55e" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg></div>
  <div id="b4-fin" class="chip oscuro" style="left:560px; top:1380px">${icono("trending-up", { size: 50, color: "#22c55e", stroke: 2.6 })} TRAS LA SERIE</div>`);
  M.llegarBloque(3, t, "SE HIZO VIRAL", t + 0.6, { insignia: "↑" });
  aparecer("#b4-anio", P(["veinticuatro", "2024"]) - 0.1, { desde: "y:-40" });
  aparecer("#b4-movil", P("viral") - 0.3, { desde: "y:120" });
  [0, 1, 2, 3, 4].forEach((j) => add(`tl.fromTo("#b4-h${j}", {opacity:1, y:0, scale:0.5}, {opacity:0, y:-420, scale:1.1, duration:1.3, ease:"power1.out", immediateRender:false}, ${r3(P("viral") + j * 0.22)});`));
  sfx("pop", P("viral"));
  aparecer("#b4-graf", P("final") - 0.2, { desde: "scale:0.6" });
  add(`tl.to("#b4-linea", {attr:{"stroke-dashoffset":0}, duration:1.2, ease:"power2.in"}, ${r3(P("final"))});`);
  aparecer("#b4-fin", P("serie") - 0.1, { desde: "y:40" });
  latido("#b4-graf", P("dispararse"), 1.12);
  M.alejarBloque(3, P("curioso") - 0.7);
}

// ================================================================== B5 · LO CURIOSO: ni siquiera salió como sencillo
{
  const k = "b5", t = P("curioso") - 0.15;
  M.bloque(k, `
  <div id="b5-disco" class="flota" style="left:360px; top:570px">${icono("disc-3", { size: 360, color: "#e5e7eb", stroke: 1.6 })}</div>
  <div id="b5-sello" class="sello" style="left:130px; top:1000px">NO FUE SENCILLO<small>y aun así, Nº1</small></div>
  ${personajeEn("b5-pj", "pjD", 760, 1050, 0.7, VERDE, true)}`);
  M.llegarBloque(4, t, "LO CURIOSO", t + 0.6, { insignia: "?", colorInsignia: "#facc15", color: "#facc15" });
  aparecer("#b5-disco", P("curioso") + 0.2, { desde: "scale:0.4" });
  add(`tl.fromTo("#b5-disco svg", {rotation:0}, {rotation:540, transformOrigin:"50% 50%", duration:2.5, ease:"power1.out"}, ${r3(P("curioso") + 0.2)});`);
  sello("#b5-sello", P("sencillo") - 0.1, { rot: -6, sonido: "impacto" });
  correr("pjD", "b5-pj", P("siquiera") - 0.4, 500, 0.6);
  pose("pjD", P("sencillo"), { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  vidaPersonaje("pjD", P("sencillo") + 0.5, FIN, 5);
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿sabías"), frase: "¡No tenía ni idea!" });

M.escribir({
  clave: ["canción", "escuchada", "mundo", "2022", "actor", "steve", "stranger", "things", "2024", "viral", "tiktok", "dispararse", "curioso"],
  rojas: ["nueva", "nadie", "sencillo"],
  css: `
.flota { position:absolute; opacity:0; filter:drop-shadow(0 10px 20px rgba(0,0,0,.5)); }
.n1 { position:absolute; left:640px; top:740px; width:330px; height:200px; border-radius:36px; background:#facc15; color:#0b0d12; font-size:140px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; box-shadow:0 30px 60px rgba(0,0,0,.45); z-index:3; }
.cancion { height:240px; padding:26px; display:flex; gap:28px; align-items:center; opacity:0; }
.can-portada { width:188px; height:188px; border-radius:24px; display:flex; align-items:center; justify-content:center; flex:none; }
.can-info { flex:1; min-width:0; }
.can-info b { display:block; font-size:60px; font-weight:900; white-space:nowrap; }
.can-info span { display:block; font-size:46px; color:#6b7280; white-space:nowrap; }
.can-barra { margin-top:22px; height:16px; border-radius:8px; background:#e5e7eb; overflow:hidden; }
.can-barra i { display:block; width:100%; height:100%; background:#22c55e; transform:scaleX(0); transform-origin:0 50%; }
.calendario .cal-num { font-size:170px; line-height:1.4; }
#b1-cal { height:360px; }
.interroga { position:absolute; left:620px; top:820px; width:180px; height:180px; border-radius:50%; background:#facc15; color:#0b0d12; font-size:140px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:4; }
.tele { position:absolute; left:110px; top:580px; width:520px; height:380px; border-radius:36px; background:#1e293b; border:10px solid #334155; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px; opacity:0; }
.tele b { font-size:56px; font-weight:900; color:#ef4444; white-space:nowrap; }
.cinta-g { position:absolute; left:110px; top:1040px; width:520px; height:110px; border-radius:22px; background:#22c55e; color:#04130a; font-size:70px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:4; box-shadow:0 10px 24px rgba(0,0,0,.4); }
.movil { position:absolute; left:110px; top:700px; width:400px; height:720px; border-radius:56px; background:#0b0d12; border:12px solid #334155; padding:18px; opacity:0; }
.mov-pant { width:100%; height:100%; border-radius:38px; background:linear-gradient(160deg,#7c3aed,#ec4899); display:flex; align-items:center; justify-content:center; }
.corazon { position:absolute; top:1180px; opacity:0; z-index:5; }
.grafica { position:absolute; left:560px; top:760px; width:440px; height:320px; border-radius:24px; background:rgba(34,197,94,.08); border:4px solid rgba(34,197,94,.3); opacity:0; }
`,
});
