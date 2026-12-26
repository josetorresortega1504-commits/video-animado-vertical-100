// Episodio 7 · Los tráilers de GTA 6: la filtración y los récords
// Uso: node episodios/07-trailers/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, girarRodillo, rodillo, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: {} });
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;

// Reproductor de vídeo genérico con la portada del juego
const reproductor = (id, { x, y, w = 900, titulo = "TRÁILER 1", pixel = false }) => `<div id="${id}" class="repro${pixel ? " pixel" : ""}" style="left:${x}px; top:${y}px; width:${w}px; height:${Math.round(w * 0.5625) + 96}px">
  <div class="repro-img"><div class="repro-sol"></div><div class="repro-tit">GTA VI</div><div class="repro-play">${icono("play", { size: 90, color: "#fff", stroke: 2.6 })}</div></div>
  <div class="repro-pie"><b>${titulo}</b><i></i></div></div>`;

// ================================================================== GANCHO: el primer tráiler iba a salir el 5 de diciembre de 2023
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  ${reproductor("g-repro", { x: 90, y: 420, w: 900, titulo: "TRÁILER 1" })}
  ${M.calendario("g-cal", "DIC", "5", { x: 120, y: 1060, w: 300 })}
  <div id="g-anio" class="chip oscuro" style="left:120px; top:1420px">2023</div>
  ${personajeEn("g-pj", "pjA", 700, 1000, 0.8, VERDE, true)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-repro", {opacity:1, scale:1.12}, {opacity:1, scale:1, duration:0.5, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  correr("pjA", "g-pj", P("tráiler") - 0.2, 500, 0.6);
  aparecer("#g-cal", P(["cinco", "5"]) - 0.15, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  aparecer("#g-anio", P(["dos", "2023"]) - 0.1, { desde: "y:40" });
  pose("pjA", P(["cinco", "5"]) + 0.1, { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  vidaPersonaje("pjA", P("tráiler") + 0.5, P("noche") + 1, 7);
}
M.camino();

// ================================================================== B1 · LA FILTRACIÓN: la noche antes, en muy baja calidad
{
  const k = "b1", t = P("noche") - 0.3;
  M.bloque(k, `
  ${reproductor("b1-repro", { x: 130, y: 600, w: 820, titulo: "tráiler_filtrado.mp4", pixel: true })}
  <div id="b1-sello" class="sello" style="left:240px; top:860px">FILTRADO</div>
  <div id="b1-cal" class="chip rojo" style="left:130px; top:1240px">${icono("eye-off", { size: 50, color: "#fff", stroke: 2.6 })} BAJA CALIDAD</div>
  <div id="b1-luna" class="chip oscuro" style="left:620px; top:1240px">${icono("moon", { size: 50, color: "#facc15", stroke: 2.6 })} 4 DIC</div>`);
  M.llegarBloque(0, t, "LA FILTRACIÓN", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b1-luna", P("noche") + 0.1, { desde: "y:40" });
  aparecer("#b1-repro", P("filtró") - 0.3, { desde: "scale:0.6" });
  sello("#b1-sello", P("filtró") + 0.15, { rot: -8, sonido: "impacto" });
  aparecer("#b1-cal", P("baja") - 0.1, { desde: "x:-60" });
  sacudir("#b1-repro", P("calidad"), { x: 10, veces: 5 });
  M.alejarBloque(0, P("rockstar") - 0.7);
}

// ================================================================== B2 · ANTES DE TIEMPO: Rockstar lo sube más de 12 horas antes
{
  const k = "b2", t = P("rockstar") - 0.15;
  M.bloque(k, `
  <div id="b2-msg" class="tarjeta mensaje">
    <div class="msg-cab"><i>${icono("megaphone", { size: 54, color: "#fff" })}</i><b>Rockstar</b></div>
    <div class="msg-txt">«Se ha filtrado: ved el de verdad»</div>
  </div>
  <div id="b2-reloj" class="reloj">${icono("clock", { size: 260, color: "#facc15", stroke: 2 })}</div>
  <div id="b2-horas" class="horas"><b>+<span class="rod">${rodillo("b2-rod", "12", 190)}</span></b><span>HORAS ANTES</span></div>`);
  M.llegarBloque(1, t, "ANTES DE TIEMPO", t + 0.6);
  aparecer("#b2-msg", P("publicó") - 0.2, { desde: "y:80", sonido: "notificacion" });
  aparecer("#b2-reloj", P("tiempo") - 0.15, { desde: "scale:0.3" });
  add(`tl.fromTo("#b2-reloj svg", {rotation:0}, {rotation:-720, transformOrigin:"50% 50%", duration:1.2, ease:"power2.inOut"}, ${r3(P("tiempo"))});`);
  const tH = P(["doce", "12"]) - 0.35;
  aparecer("#b2-horas", tH, { desde: "scale:0.3", sonido: null });
  girarRodillo("b2-rod", "12", tH, 0.7);
  M.alejarBloque(1, P(["veinticuatro", "24"]) - 0.7);
}

// ================================================================== B3 · 24 HORAS: más de 93 millones de visitas
{
  const k = "b3", t = P(["veinticuatro", "24"]) - 0.15;
  M.bloque(k, `
  <div id="b3-24" class="chip oscuro" style="left:330px; top:580px">${icono("timer", { size: 54, color: "#fff", stroke: 2.6 })} EN 24 HORAS</div>
  <div id="b3-num" class="grande-num" style="top:750px; font-size:124px; color:#22c55e; line-height:1">+<span class="rod">${rodillo("b3-rod", "93.000.000", 124)}</span></div>
  <div id="b3-vis" class="grande-num" style="top:920px; font-size:64px">VISITAS EN YOUTUBE</div>
  <div id="b3-sello" class="sello verde" style="left:250px; top:1110px">RÉCORD<small>para un tráiler</small></div>
  ${personajeEn("b3-pj", "pjB", 760, 1010, 0.7, { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" })}`);
  M.llegarBloque(2, t, "24 HORAS", t + 0.6);
  aparecer("#b3-24", t + 0.3, { desde: "y:-40" });
  const tN = P(["noventa", "93"]) - 0.4;
  aparecer("#b3-num", tN, { desde: "scale:0.4", sonido: null });
  girarRodillo("b3-rod", "93.000.000", tN, 1.1);
  aparecer("#b3-vis", P("visitas") - 0.1, { desde: "y:30" });
  sello("#b3-sello", P("récord") - 0.05, { rot: -6, sonido: "impacto" });
  correr("pjB", "b3-pj", P("visitas") - 0.2, 500, 0.6);
  pose("pjB", P("récord"), { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -6, boca: BOCA.abierta, dur: 0.2 });
  saltar("b3-pj", P("récord") + 0.1, 1);
  vidaPersonaje("pjB", P("visitas") + 0.5, P("superó") + 0.3, 3);
  M.alejarBloque(2, P("superó") - 0.7);
}

// ================================================================== B4 · EL RANKING: superó a MrBeast, pero no a BTS
{
  const k = "b4", t = P("superó") - 0.15;
  const fila = (id, nombre, valor, ancho, color, y) => `<div id="${id}" class="fila" style="top:${y}px"><span>${nombre}</span><i style="width:${ancho}px; background:${color}"></i><b>${valor}</b></div>`;
  M.bloque(k, `
  <div class="cab-rank">VISITAS EN 24 H · YOUTUBE</div>
  ${fila("b4-f1", "BTS · Butter", "108 M", 520, "#a78bfa", 700)}
  ${fila("b4-f2", "Tráiler GTA VI", "93 M", 450, "#22c55e", 900)}
  ${fila("b4-f3", "MrBeast", "59 M", 285, "#64748b", 1100)}
  <div id="b4-corona" class="corona">${icono("crown", { size: 90, color: "#facc15", stroke: 2.4 })}</div>`);
  M.llegarBloque(3, t, "EL RANKING", t + 0.6, { insignia: "#" });
  const tB = P(["bist", "beast", "mrbeast", "mr"]);
  aparecer("#b4-f2", P("superó") + 0.1, { desde: "x:-80", sonido: "whoosh" });
  aparecer("#b4-f3", tB - 0.1, { desde: "x:-80" });
  add(`tl.to("#b4-f3", {opacity:0.5, duration:0.3}, ${r3(tB + 0.4)});`);
  const tBts = P(["bts", "ts", "es"], 1);
  aparecer("#b4-f1", P(["báter", "butter", "bater"]) - 0.1, { desde: "x:-80", sonido: "golpe" });
  aparecer("#b4-corona", tBts - 0.05, { desde: "scale:0, rotation:-60", ease: "back.out(2.4)", sonido: null });
  M.alejarBloque(3, P("segundo") - 0.7);
}

// ================================================================== B5 · TRÁILER 2: 475 millones en un día (todas las plataformas)
{
  const k = "b5", t = P("segundo") - 0.15;
  M.bloque(k, `
  ${reproductor("b5-repro", { x: 230, y: 570, w: 620, titulo: "TRÁILER 2" })}
  <div id="b5-num" class="grande-num" style="top:1010px; font-size:120px; color:#facc15; line-height:1"><span class="rod">${rodillo("b5-rod", "475.000.000", 120)}</span></div>
  <div id="b5-vis" class="grande-num" style="top:1170px; font-size:64px">VISITAS EN 1 DÍA</div>
  <div id="b5-plat" class="chip verde" style="left:170px; top:1300px">${icono("layers", { size: 50, color: "#04130a", stroke: 2.6 })} TODAS LAS PLATAFORMAS</div>
  ${Array.from({ length: 14 }, (_, j) => `<i class="confeti" id="b5-c${j}" style="left:${100 + j * 62}px; background:${["#22c55e", "#facc15", "#ef4444", "#38bdf8"][j % 4]}"></i>`).join("")}`);
  M.llegarBloque(4, t, "TRÁILER 2", t + 0.6, { insignia: "2" });
  aparecer("#b5-repro", P("segundo") + 0.2, { desde: "scale:0.5" });
  const tN = P(["cuatrocientos", "475"]) - 0.35;
  aparecer("#b5-num", tN, { desde: "scale:0.4", sonido: null });
  girarRodillo("b5-rod", "475.000.000", tN, 1.3);
  aparecer("#b5-vis", P("día") - 0.15, { desde: "y:30", sonido: "impacto" });
  M.temblor(P("día"), { amp: 12, veces: 5 });
  Array.from({ length: 14 }).forEach((_, j) => add(`tl.fromTo("#b5-c${j}", {opacity:1, y:-200, rotation:0}, {y:1500, rotation:${(j % 2 ? 1 : -1) * 540}, duration:${1.6 + (j % 4) * 0.2}, ease:"power1.in", immediateRender:false}, ${r3(P("día") + (j % 5) * 0.06)});`));
  aparecer("#b5-plat", P("plataformas") - 0.3, { desde: "y:40" });
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿cuántas"), frase: "¡Más de diez veces!" });

M.escribir({
  clave: ["gta", "6", "tráiler", "cinco", "5", "diciembre", "2023", "rockstar", "publicó", "doce", "12", "horas", "veinticuatro", "24",
    "noventa", "93", "millones", "visitas", "récord", "superó", "segundo", "475", "cuatrocientos", "día", "plataformas"],
  rojas: ["filtró", "baja", "calidad", "no"],
  css: `
.repro { position:absolute; border-radius:30px; background:#fff; color:#0b0d12; padding:14px; box-shadow:0 30px 60px rgba(0,0,0,.45); opacity:0; }
.repro-img { position:relative; width:100%; aspect-ratio:16/9; border-radius:18px; overflow:hidden; background:linear-gradient(160deg,#ff4fa3 0%,#ff8a3d 45%,#5b2bff 100%); }
.repro-sol { position:absolute; left:50%; top:70%; width:46%; aspect-ratio:1; transform:translate(-50%,-50%); border-radius:50%; background:rgba(255,236,160,.7); }
.repro-tit { position:absolute; left:0; right:0; top:12%; text-align:center; font-size:110px; font-weight:900; color:#1a0b3d; }
.repro-play { position:absolute; left:50%; top:58%; width:150px; height:150px; margin:-75px 0 0 -75px; border-radius:50%; background:rgba(11,13,18,.75); display:flex; align-items:center; justify-content:center; }
.repro-pie { height:82px; display:flex; align-items:center; gap:20px; padding:0 12px; }
.repro-pie b { font-size:46px; font-weight:900; white-space:nowrap; }
.repro-pie i { flex:1; height:14px; border-radius:7px; background:linear-gradient(90deg,#ef4444 35%,#e5e7eb 35%); }
.repro.pixel .repro-img { filter:blur(9px) saturate(.7); }
.repro.pixel .repro-pie b { color:#ef4444; }
.mensaje { left:90px; top:560px; width:900px; height:330px; padding:34px; opacity:0; }
.msg-cab { display:flex; align-items:center; gap:20px; font-size:58px; font-weight:900; }
.msg-cab i { width:100px; height:100px; border-radius:50%; background:#0b0d12; display:flex; align-items:center; justify-content:center; }
.msg-txt { margin-top:30px; font-size:46px; font-weight:900; background:#f1f5f9; border-radius:24px; padding:24px 30px; white-space:nowrap; }
.reloj { position:absolute; left:110px; top:980px; opacity:0; }
.horas { position:absolute; left:420px; top:990px; width:580px; display:flex; flex-direction:column; align-items:center; opacity:0; }
.horas b { display:flex; font-size:190px; font-weight:900; color:#facc15; line-height:1; }
.horas .rod { display:inline-flex; }
.horas > span { font-size:64px; font-weight:900; }
#b3-num .rod, #b5-num .rod { display:inline-flex; }
.cab-rank { position:absolute; left:0; width:1080px; top:580px; text-align:center; font-size:50px; color:#9ca3af; font-weight:900; }
.fila { position:absolute; left:110px; width:860px; height:160px; opacity:0; }
.fila span { display:block; font-size:50px; font-weight:900; margin-bottom:12px; }
.fila i { display:inline-block; height:70px; border-radius:16px; vertical-align:middle; }
.fila b { display:inline-block; margin-left:24px; font-size:66px; font-weight:900; vertical-align:middle; }
.corona { position:absolute; left:860px; top:620px; opacity:0; }
.confeti { position:absolute; top:0; width:26px; height:40px; border-radius:6px; opacity:0; z-index:6; }
`,
});
