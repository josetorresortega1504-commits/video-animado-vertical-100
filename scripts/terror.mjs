// Motor de las series de terror interactivas (Shorts 1080×1920).
// Reutiliza de motor.mjs la voz, los tiempos por palabra, los iconos y los personajes; aquí cambia el mundo:
// escenas a pantalla completa con cortes (no un mundo con cámara), oscuridad, linterna, grano, parpadeos y sustos,
// subtítulos blancos con palabras clave en rojo y una tarjeta final de votación A / B.
import fs from "node:fs";
import path from "node:path";
import * as M from "./motor.mjs";
export const { P, Pf, add, sfx, r3, norm, icono, rng, BOCA, pose, sacudir, flotar, vidaPersonaje, latido } = M;

let EP = null, PAL = [], FIN = 0, SEGS = [], ESTILO = "terror";
export let W = 1080, H = 1920;
const ETQ = [];
export const CAPAS = [];   // capas fijas por encima de las escenas (p. ej. presentador)
const ESC = [];        // [{id, html}]
export const ESCENAS = ESC;
export const CORTES = [];   // [{id, t}] en orden de llamada
let activa = null;     // escena visible
export const ROJO = "#dc2626", HUESO = "#e7e5e4", LUNA = "#a5b4fc";

export function iniciarTerror(dir, opts = {}) {
  EP = dir; ESTILO = opts.estilo || "terror"; W = opts.ancho || 1080; H = opts.alto || 1920;
  const r = M.iniciar(dir, opts);
  PAL = r.palabras; FIN = r.FIN;
  const fs_ = path.join(dir, "segmentos.json");
  SEGS = fs.existsSync(fs_) ? JSON.parse(fs.readFileSync(fs_, "utf8")) : [];
  return { FIN };
}
export const fin = () => FIN;

/** Una escena a pantalla completa. El contenido va dentro de .cuadro, que es lo que se acerca (empuje). */
export function escena(id, contenido, { fondo = "#05060a" } = {}) {
  ESC.push({ id, html: `<div class="escena" id="${id}" style="background:${fondo}"><div class="cuadro" id="${id}-c">${contenido}</div></div>` });
}

/** Cambia a la escena `id` en el instante t. tipo: glitch | negro | seco. */
export function cortar(id, t, { tipo = "glitch" } = {}) {
  const prev = activa; activa = id;
  CORTES.push({ id, t });
  if (tipo === "negro") {
    add(`tl.to("#negro", {opacity:1, duration:0.22, ease:"power2.in"}, ${r3(t - 0.22)});`);
    if (prev) add(`tl.set("#${prev}", {opacity:0}, ${r3(t)});`);
    add(`tl.set("#${id}", {opacity:1}, ${r3(t)});`);
    add(`tl.to("#negro", {opacity:0, duration:0.35, ease:"power2.out"}, ${r3(t + 0.02)});`);
    sfx("t-whoosh", t - 0.25);
    return;
  }
  if (prev) add(`tl.set("#${prev}", {opacity:0}, ${r3(t)});`);
  add(`tl.set("#${id}", {opacity:1}, ${r3(t)});`);
  if (tipo === "glitch") glitch(t - 0.04);
}

/** Interferencia: franjas, desplazamiento lateral y estática. */
export function glitch(t, { dur = 0.18 } = {}) {
  add(`tl.fromTo("#franjas", {opacity:0.85, y:0}, {opacity:0, y:-60, duration:${dur}, ease:"steps(4)", immediateRender:false}, ${r3(t)});`);
  add(`tl.fromTo("#escenas", {x:-26}, {x:0, duration:${dur}, ease:"steps(3)", immediateRender:false}, ${r3(t)});`);
  sfx("t-glitch", t);
}

/** Acercamiento lento de una escena entre t0 y t1. */
export function empuje(id, t0, t1, { de = 1, a = 1.1, x = 0, y = 0, origen = "50% 50%" } = {}) {
  add(`tl.fromTo("#${id}-c", {scale:${de}, x:0, y:0, transformOrigin:"${origen}"}, {scale:${a}, x:${x}, y:${y}, duration:${r3(Math.max(0.3, t1 - t0))}, ease:"none"}, ${r3(t0)});`);
}

/** Parpadeo de una luz (opacidad irregular). */
export function parpadeo(sel, t, { veces = 4, min = 0.15 } = {}) {
  const r = rng(Math.round(t * 1000));
  let k = t;
  for (let i = 0; i < veces; i++) {
    const d = 0.04 + r() * 0.08;
    add(`tl.to("${sel}", {opacity:${min}, duration:0.02}, ${r3(k)});`);
    add(`tl.to("${sel}", {opacity:1, duration:0.02}, ${r3(k + d)});`);
    k += d + 0.05 + r() * 0.1;
  }
}

/** Susto: destello rojo, sacudida de la imagen y golpe grave. */
export function susto(t, { color = ROJO, fuerza = 1 } = {}) {
  add(`tl.fromTo("#destello", {opacity:${0.55 * fuerza}, backgroundColor:"${color}"}, {opacity:0, duration:0.5, ease:"power2.out", immediateRender:false}, ${r3(t)});`);
  temblor(t, { amp: 22 * fuerza, veces: 8 });
  sfx("t-golpe", t);
}
export function temblor(t, { amp = 14, veces = 6 } = {}) {
  add(`tl.fromTo("#escenas", {y:0}, {y:${amp}, duration:0.04, yoyo:true, repeat:${veces}, immediateRender:false, ease:"none"}, ${r3(t)});`);
  add(`tl.set("#escenas", {y:0}, ${r3(t + 0.04 * (veces + 1) + 0.01)});`);
}
/** La oscuridad se cierra (viñeta más fuerte) hasta `nivel` (0 = normal, 1 = casi negro). */
export const oscurecer = (t, nivel, dur = 1.2) => add(`tl.to("#vineta", {opacity:${0.75 + 0.25 * nivel}, scale:${1 - 0.25 * nivel}, duration:${dur}, ease:"sine.inOut"}, ${r3(t)});`);

export function aparecer(sel, t, { desde = "opacity:0", dur = 0.6, ease = "power2.out", sonido = null } = {}) {
  add(`tl.fromTo("${sel}", {opacity:0, ${desde.replace(/^opacity:0,?\s*/, "")}}, {opacity:1, scale:1, x:0, y:0, rotation:0, duration:${dur}, ease:"${ease}"}, ${r3(t)});`);
  if (sonido) sfx(sonido, t);
}
export const desaparecer = (sel, t, dur = 0.4) => add(`tl.to("${sel}", {opacity:0, duration:${dur}, ease:"power2.in"}, ${r3(t)});`);

/** Texto escrito letra a letra (para mensajes inquietantes). */
export function escribirTexto(id, t, texto, { cps = 22 } = {}) {
  [...texto].forEach((_, i) => add(`tl.set("#${id}-l${i}", {opacity:1}, ${r3(t + i / cps)});`));
  return `<span id="${id}">${[...texto].map((c, i) => `<span id="${id}-l${i}" style="opacity:0">${c}</span>`).join("")}</span>`;
}

// ------------------------------------------------------------------ piezas de decorado
/** Personaje del canal en versión terror: sin coloretes y en penumbra (la luz la pone la escena). */
export function pj(idWrap, idPj, x, y, escala, colores, { espejo = false, cls = "" } = {}) {
  const svg = M.personaje(idPj, colores).replace(/rgba\(255,110,110,\.32\)/g, "transparent");
  return `<div class="pj-esc ${cls}" style="left:${x}px; top:${y}px; transform:scale(${espejo ? -escala : escala}, ${escala})"><div class="pj-wrap" id="${idWrap}">${svg}</div></div>`;
}
/** Silueta negra con ojos que brillan (para lo que no se ve bien). */
export function silueta(id, x, y, escala = 1, { ojos = "#f8fafc", nino = false } = {}) {
  const s = nino ? 0.72 : 1;
  return `<svg id="${id}" class="silueta" style="left:${x}px; top:${y}px; transform:scale(${escala * s}); transform-origin:50% 100%" viewBox="0 0 220 480" width="220" height="480" overflow="visible">
    <defs><radialGradient id="${id}-g"><stop offset="0" stop-color="${ojos}"/><stop offset="1" stop-color="${ojos}" stop-opacity="0"/></radialGradient></defs>
    <path d="M110 40 C150 40 168 70 166 104 C164 140 146 160 128 166 L160 180 C176 190 180 210 180 240 L184 330 L162 334 L156 260 L152 460 L118 460 L110 330 L102 460 L68 460 L64 260 L58 334 L36 330 L40 240 C40 210 44 190 60 180 L92 166 C74 160 56 140 54 104 C52 70 70 40 110 40 Z" fill="#000"/>
    <g id="${id}-ojos"><circle cx="90" cy="108" r="16" fill="url(#${id}-g)"/><circle cx="130" cy="108" r="16" fill="url(#${id}-g)"/>
    <circle cx="90" cy="108" r="5" fill="${ojos}"/><circle cx="130" cy="108" r="5" fill="${ojos}"/></g>
  </svg>`;
}
/** Móvil con pantalla de llamada entrante. */
export function movil(id, { x, y, w = 420, nombre = "Ana", detalle = "Llamada entrante", rojo = false, extra = "" } = {}) {
  const h = Math.round(w * 2.05);
  return `<div class="movil" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px">
    <div class="movil-pant" id="${id}-pant">
      <div class="movil-hora">03:00</div>
      <div class="movil-avatar" style="width:${w * 0.42}px; height:${w * 0.42}px; font-size:${w * 0.2}px">${nombre[0]}</div>
      <div class="movil-nombre" style="font-size:${Math.round(w * 0.15)}px">${nombre}</div>
      <div class="movil-detalle ${rojo ? "rojo" : ""}" id="${id}-det" style="font-size:${Math.max(46, Math.round(w * 0.11))}px">${detalle}</div>
      ${extra}
      <div class="movil-botones"><span class="colgar">${icono("phone-off", { size: w * 0.13, color: "#fff" })}</span><span class="contestar">${icono("phone", { size: w * 0.13, color: "#fff" })}</span></div>
    </div></div>`;
}
/** Reloj digital rojo (mesilla). */
export const relojDigital = (id, texto, { x, y, size = 150 } = {}) =>
  `<div class="reloj-dig" id="${id}" style="left:${x}px; top:${y}px; font-size:${size}px">${texto}</div>`;
/** Ventana con luna y cortina. */
export const ventana = (id, { x, y, w = 360, h = 460 } = {}) =>
  `<div class="ventana" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px"><div class="luna"></div><i class="marco-v"></i><i class="marco-h"></i></div>`;
/** Puerta con rendija de luz por debajo. */
export const puerta = (id, { x, y, w = 360, h = 760, luz = true, color = "#1c1917" } = {}) =>
  `<div class="puerta" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; height:${h}px; background:${color}">
    <i class="pomo"></i>${luz ? `<div class="rendija" id="${id}-luz"></div>` : ""}</div>`;

// ------------------------------------------------------------------ tarjeta final de votación A / B
/** Escena final: pregunta, opción A, opción B y llamada a votar. Devuelve nada; registra la escena y su animación. */
export function tarjetaVoto({ pregunta, a, b, tPregunta, tA, tB, tVota, parte = 2 }) {
  const op = (k, o) => `<div class="opcion" id="voto-${k}"><div class="letra">${k.toUpperCase()}</div><div class="op-txt">${o.txt}</div>${icono(o.icono, { size: 84, color: HUESO, stroke: 2.2 })}</div>`;
  escena("voto", `
    <div class="voto-fondo"></div>
    <div class="voto-preg" id="voto-preg">${pregunta}</div>
    ${op("a", a)}${op("b", b)}
    <div class="voto-pie" id="voto-pie">${icono("message-circle", { size: 64, color: "#fff", stroke: 2.4 })} VOTA EN COMENTARIOS</div>
    <div class="voto-pie2" id="voto-pie2">La más votada decide la parte ${parte}</div>`, { fondo: "#0a0303" });
  cortar("voto", tPregunta - 0.15, { tipo: "glitch" });
  aparecer("#voto-preg", tPregunta - 0.1, { desde: "scale:1.4", dur: 0.4, ease: "power3.out" });
  sfx("t-golpe", tPregunta);
  aparecer("#voto-a", tA - 0.1, { desde: "x:-140", dur: 0.45, ease: "power3.out", sonido: "t-whoosh" });
  aparecer("#voto-b", tB - 0.1, { desde: "x:140", dur: 0.45, ease: "power3.out", sonido: "t-whoosh" });
  aparecer("#voto-pie", tVota - 0.1, { desde: "y:40", dur: 0.4 });
  aparecer("#voto-pie2", tVota + 0.6, { desde: "y:20", dur: 0.4 });
  latido("#voto-pie", tVota + 0.5, 1.08);
  // la letra A y B laten alternándose hasta el final
  for (let t = tVota + 1.2, k = 0; t < FIN - 0.3; t += 0.8, k++) latido(`#voto-${k % 2 ? "b" : "a"} .letra`, t, 1.15);
}

// ------------------------------------------------------------------ portada de la parte N: «GANÓ LA A/B»
export function introParte({ parte, rama, titulo, t0 = 0 }) {
  escena("intro", `
    <div class="voto-fondo"></div>
    <div class="intro-tit" id="intro-tit">${titulo}</div>
    <div class="intro-parte" id="intro-parte">PARTE ${parte}</div>
    <div class="intro-gano" id="intro-gano">GANÓ LA</div>
    <div class="intro-letra ${rama}" id="intro-letra">${rama.toUpperCase()}</div>`, { fondo: "#0a0303" });
  cortar("intro", t0, { tipo: t0 ? "glitch" : "seco" });
  aparecer("#intro-tit", t0, { desde: "y:-30", dur: 0.4 });
  aparecer("#intro-parte", t0 + 0.1, { desde: "scale:1.4", dur: 0.35, ease: "power3.out" });
  aparecer("#intro-gano", P(["ganó", "gano"]) - 0.05, { desde: "y:30", dur: 0.3 });
  aparecer("#intro-letra", P(["opción", "opcion"], 1) + 0.3, { desde: "scale:2.2", dur: 0.3, ease: "power4.out" });
  sfx("t-golpe", P(["opción", "opcion"], 1) + 0.3);
  latido("#intro-letra", P(["opción", "opcion"], 1) + 0.8, 1.1);
}

// ------------------------------------------------------------------ estilos
const CSS = `
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-800-normal.woff2") format("woff2"); font-weight:800; }
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-900-normal.woff2") format("woff2"); font-weight:900; }
#root { position:absolute; inset:0; overflow:hidden; background:#000; font-family:"InterG", Inter, sans-serif; font-weight:800; color:${HUESO}; }
#escenas { position:absolute; inset:0; }
.escena { position:absolute; inset:0; opacity:0; overflow:hidden; }
.cuadro { position:absolute; inset:0; }
#vineta { position:absolute; left:-540px; top:-960px; width:2160px; height:3840px; pointer-events:none; opacity:.75;
  background:radial-gradient(ellipse 50% 50% at 50% 50%, transparent 30%, rgba(0,0,0,.55) 45%, rgba(0,0,0,.97) 62%); }
#grano { position:absolute; left:0; top:0; width:2160px; height:3840px; opacity:.09; pointer-events:none; mix-blend-mode:screen; }
#franjas { position:absolute; inset:-80px 0; opacity:0; pointer-events:none;
  background:repeating-linear-gradient(0deg, rgba(255,255,255,.18) 0 6px, transparent 6px 34px, rgba(220,38,38,.25) 34px 40px, transparent 40px 90px); }
#destello { position:absolute; inset:0; opacity:0; pointer-events:none; mix-blend-mode:screen; }
#negro { position:absolute; inset:0; background:#000; opacity:0; pointer-events:none; }
#recuerdo { position:absolute; inset:0; opacity:0; pointer-events:none; background:#7c5a2e; mix-blend-mode:color; }
#resumen-tag { position:absolute; left:50%; top:120px; transform:translateX(-50%); display:flex; align-items:center; gap:14px; padding:12px 30px; border-radius:40px;
  background:#fbbf24; color:#0a0303; font-size:44px; font-weight:900; letter-spacing:2px; opacity:0; white-space:nowrap; }
.pj-wrap { position:absolute; width:220px; height:480px; }
.pj-esc { position:absolute; width:220px; height:480px; transform-origin:50% 100%; }
.silueta { position:absolute; }
.movil { position:absolute; border-radius:60px; background:#0b0b0f; border:10px solid #27272a; box-shadow:0 0 120px rgba(165,180,252,.35); }
.movil-pant { position:absolute; inset:14px; border-radius:46px; background:linear-gradient(180deg,#1e1b4b,#0b0b18); display:flex; flex-direction:column; align-items:center; padding-top:60px; gap:18px; overflow:hidden; }
.movil-hora { font-size:46px; color:#c7d2fe; font-weight:800; }
.movil-avatar { border-radius:50%; background:#334155; color:#fff; display:flex; align-items:center; justify-content:center; font-weight:900; margin-top:20px; }
.movil-nombre { color:#fff; font-weight:900; }
.movil-detalle { color:#c7d2fe; font-weight:800; text-align:center; padding:0 20px; line-height:1.1; }
.movil-detalle.rojo { color:#fecaca; background:${ROJO}; border-radius:20px; padding:6px 22px; }
.movil-botones { position:absolute; bottom:60px; left:0; right:0; display:flex; justify-content:space-around; }
.movil-botones span { border-radius:50%; padding:26px; display:flex; }
.colgar { background:${ROJO}; } .contestar { background:#16a34a; }
.reloj-dig { position:absolute; color:#ef4444; font-weight:900; letter-spacing:4px; text-shadow:0 0 30px rgba(239,68,68,.9), 0 0 80px rgba(239,68,68,.5); font-variant-numeric:tabular-nums; }
.ventana { position:absolute; background:linear-gradient(180deg,#0f1630,#070b18); border:14px solid #1f1f23; overflow:hidden; }
.luna { position:absolute; right:40px; top:40px; width:110px; height:110px; border-radius:50%; background:#e0e7ff; box-shadow:0 0 80px rgba(224,231,255,.7); }
.marco-v { position:absolute; left:50%; top:0; bottom:0; width:12px; margin-left:-6px; background:#1f1f23; }
.marco-h { position:absolute; top:50%; left:0; right:0; height:12px; margin-top:-6px; background:#1f1f23; }
.puerta { position:absolute; border:12px solid #0c0a09; box-shadow:inset 0 0 60px rgba(0,0,0,.8); }
.pomo { position:absolute; right:40px; top:50%; width:34px; height:34px; border-radius:50%; background:#a8a29e; }
.rendija { position:absolute; left:-12px; right:-12px; bottom:-26px; height:16px; background:#fde68a; box-shadow:0 0 50px 18px rgba(253,230,138,.55); }
.texto-miedo { position:absolute; left:60px; right:60px; text-align:center; font-weight:900; color:${HUESO}; line-height:1.05; text-shadow:0 0 30px rgba(0,0,0,.9); }
.texto-miedo.rojo { color:#ef4444; text-shadow:0 0 40px rgba(220,38,38,.8); }
.voto-fondo { position:absolute; inset:0; background:radial-gradient(ellipse 80% 55% at 50% 55%, rgba(127,29,29,.55), transparent 70%); }
.voto-preg { position:absolute; left:40px; right:40px; top:440px; text-align:center; font-size:96px; font-weight:900; color:#fff; line-height:1; opacity:0; text-shadow:0 0 40px rgba(220,38,38,.7); }
.opcion { position:absolute; left:70px; width:940px; min-height:250px; border-radius:36px; background:rgba(12,10,10,.92); border:5px solid rgba(231,229,228,.25);
  display:flex; align-items:center; gap:34px; padding:26px 40px; opacity:0; }
#voto-a { top:640px; } #voto-b { top:950px; }
.letra { flex:none; width:150px; height:150px; border-radius:30px; background:${ROJO}; color:#fff; font-size:110px; font-weight:900; display:flex; align-items:center; justify-content:center; }
#voto-b .letra { background:${HUESO}; color:#0a0303; }
.op-txt { flex:1; font-size:62px; font-weight:900; color:#fff; line-height:1.05; }
.voto-pie { position:absolute; left:0; right:0; top:1290px; display:flex; align-items:center; justify-content:center; gap:20px; font-size:66px; font-weight:900; color:#fff; opacity:0; }
.intro-tit { position:absolute; left:60px; right:60px; top:470px; text-align:center; font-size:62px; font-weight:900; color:#a8a29e; letter-spacing:2px; opacity:0; }
.intro-parte { position:absolute; left:0; right:0; top:570px; text-align:center; font-size:130px; font-weight:900; color:#fff; opacity:0; text-shadow:0 0 50px rgba(220,38,38,.7); }
.intro-gano { position:absolute; left:0; right:0; top:830px; text-align:center; font-size:90px; font-weight:900; color:${HUESO}; opacity:0; }
.intro-letra { position:absolute; left:365px; top:970px; width:350px; height:350px; border-radius:60px; background:${ROJO}; color:#fff; font-size:280px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; box-shadow:0 0 120px rgba(220,38,38,.6); }
.intro-letra.b { background:${HUESO}; color:#0a0303; box-shadow:0 0 120px rgba(231,229,228,.4); }
.voto-pie2 { position:absolute; left:0; right:0; top:1390px; text-align:center; font-size:48px; font-weight:800; color:#a8a29e; opacity:0; }
`;

// ------------------------------------------------------------------ escribir el proyecto
export function escribirTerror({ css = "", clave = [], rojas = [] }) {
  const V = path.join(EP, "video");
  const grano = `<svg id="grano" data-layout-ignore viewBox="0 0 ${2*W} ${2*H}" width="${2*W}" height="${2*H}"><filter id="ruido"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 1.4 -0.2"/></filter><rect width="${2*W}" height="${2*H}" filter="url(#ruido)"/></svg>`;
  const pasos = Math.round(FIN * 12);
  const mundo = `<template>
<style>${CSS}
${ESTILO === "dato" || ESTILO === "largo" ? CSS_DATO : ""}
${css}</style>
<div id="root" data-composition-id="mundo" data-width="${W}" data-height="${H}">
  <div id="escenas" data-layout-allow-overflow data-layout-allow-overlap>
    ${ESC.map((e) => e.html).join("\n    ")}
  </div>
  <div id="vineta" data-layout-ignore></div>
  ${grano}
  <div id="franjas" data-layout-ignore></div>
  <div id="destello" data-layout-ignore></div>
  <div id="negro" data-layout-ignore></div>
  <div id="recuerdo" data-layout-ignore></div>
  ${CAPAS.join("\n  ")}
  ${ETQ.map((e, k) => `<div class="etq" id="etq${k}" data-layout-ignore>${e.texto}</div>`).join("")}
  <div id="resumen-tag" data-layout-ignore>${icono("rewind", { size: 44, color: "#0a0303", stroke: 2.6 })} ${process.env.IDIOMA === "en" ? "PREVIOUSLY" : "LO QUE PASÓ"}</div>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  ${M.js.join("\n  ")}
  tl.fromTo("#grano", {x:0, y:0}, {x:${-W}, y:${-H}, duration:${r3(FIN)}, ease:"steps(${pasos})"}, 0);
  tl.to({}, { duration: ${r3(FIN)} }, 0);
  window.__timelines["mundo"] = tl;
</script>
</template>`;
  fs.writeFileSync(path.join(V, "compositions/mundo.html"), mundo);

  // subtítulos: blancos, palabras clave en rojo, arriba
  const CLAVE = new Set([...clave, "comentarios"].map(norm));
  const ROJAS = new Set(rojas.map(norm));
  const grupos = [];
  const quienEn = (t) => (SEGS.find((x) => t >= x.ini - 0.12 && t <= x.fin + 0.12) || { quien: "narrador" }).quien;
  {
    let g = [];
    PAL.forEach((w, i) => {
      if (w.start >= FIN) return;
      g.push(w);
      const sig = PAL[i + 1];
      const largo = g.map((x) => x.text).join(" ").length;
      const maxP = ESTILO === "dato" ? 2 : ESTILO === "largo" ? 3 : 3, maxL = ESTILO === "dato" ? 13 : ESTILO === "largo" ? 22 : 18;
      const corte = /[.,?!:]$/.test(w.text) || g.length >= maxP || !sig || sig.start - w.end > 0.15 || largo + 1 + sig.text.length > maxL || quienEn(sig.start) !== quienEn(w.start);
      if (corte) { grupos.push(g); g = []; }
    });
    if (g.length) grupos.push(g);
  }
  const subHtml = [], subJs = [];
  grupos.forEach((g, gi) => {
    const ini = Math.max(0.1, g[0].start - 0.06);
    const sigIni = grupos[gi + 1] ? Math.max(0.1, grupos[gi + 1][0].start - 0.06) : FIN;
    const finG = Math.min(sigIni, g[g.length - 1].end + 0.6, FIN);
    const spans = g.map((w, wi) => {
      const k = norm(w.text).replace(/^¿/, "");
      const cls = ROJAS.has(k) ? "w clave" : CLAVE.has(k) ? "w clave blanca" : "w";
      return `<span class="${cls}" id="s${gi}w${wi}">${w.text.replace(/[.,:]$/, "")}</span>`;
    }).join(" ");
    const q = quienEn(g[0].start);
    subHtml.push(`<div class="grupo${q !== "narrador" ? " habla" : ""}" id="s${gi}"${q !== "narrador" ? ` style="--c:${COLOR_VOZ[q] || "#fde68a"}"` : ""}>${q !== "narrador" ? `<div class="quien">${q.toUpperCase()}</div>` : ""}${spans}</div>`);
    subJs.push(`tl.fromTo("#s${gi}", {opacity:0, y:10}, {opacity:1, y:0, duration:0.12, ease:"power2.out"}, ${r3(ini)});`);
    g.forEach((w, wi) => subJs.push(`tl.fromTo("#s${gi}w${wi}", {opacity:0.4}, {opacity:1, duration:0.08}, ${r3(w.start)});`));
    subJs.push(`tl.to("#s${gi}", {opacity:0, duration:0.08, ease:"power2.in"}, ${r3(finG - 0.08)});`);
    subJs.push(`tl.set("#s${gi}", {opacity:0, visibility:"hidden"}, ${r3(finG)});`);
  });
  const subtitulos = `<template>
<style>
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-900-normal.woff2") format("woff2"); font-weight:900; }
#root { position:absolute; inset:0; pointer-events:none; }
.grupo { position:absolute; left:0; width:${W}px; top:250px; text-align:center; font-family:"InterG", Inter, sans-serif; font-weight:900; font-size:72px; line-height:1.15;
  color:#fff; opacity:0; text-shadow:0 4px 0 rgba(0,0,0,.8), 0 0 24px rgba(0,0,0,.9); padding:0 70px; box-sizing:border-box; }
.w { display:inline-block; }
.clave { background:${ROJO}; color:#fff; text-shadow:none; padding:0 16px; border-radius:12px; }
.clave.blanca { background:${HUESO}; color:#0a0303; }
.grupo.habla { color:var(--c); font-style:italic; }
.grupo.habla .clave { background:var(--c); color:#0a0303; }
${ESTILO === "dato" ? `
@font-face { font-family:"Anton"; src:url("assets/fonts/anton-latin-400-normal.woff2") format("woff2"); }
.grupo { top:1160px; font-family:"Anton", sans-serif; font-weight:400; font-size:132px; line-height:1.02; text-transform:uppercase; letter-spacing:1px;
  -webkit-text-stroke:14px #000; paint-order:stroke fill; text-shadow:0 8px 0 rgba(0,0,0,.55); padding:0 60px; }
.clave, .clave.blanca { background:none; color:#facc15; padding:0; border-radius:0; text-shadow:0 8px 0 rgba(0,0,0,.55); }` : ""}
${ESTILO === "largo" ? `
@font-face { font-family:"Anton"; src:url("assets/fonts/anton-latin-400-normal.woff2") format("woff2"); }
.grupo { top:860px; font-family:"Anton", sans-serif; font-weight:400; font-size:92px; line-height:1.02; text-transform:uppercase; letter-spacing:1px;
  -webkit-text-stroke:12px #000; paint-order:stroke fill; text-shadow:0 7px 0 rgba(0,0,0,.55); padding:0 420px 0 120px; }
.clave, .clave.blanca { background:none; color:#facc15; padding:0; border-radius:0; text-shadow:0 7px 0 rgba(0,0,0,.55); }` : ""}
.quien { display:block; margin:0 auto 6px; width:max-content; padding:2px 18px; border-radius:10px; background:var(--c); color:#0a0303; font-size:34px; font-style:normal; letter-spacing:3px; text-shadow:none; }
</style>
<div id="root" data-composition-id="subtitulos" data-width="${W}" data-height="${H}">
  ${subHtml.join("\n  ")}
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  ${subJs.join("\n  ")}
  tl.to({}, { duration: ${r3(FIN)} }, 0);
  window.__timelines["subtitulos"] = tl;
</script>
</template>`;
  fs.writeFileSync(path.join(V, "compositions/subtitulos.html"), subtitulos);

  const index = `<!doctype html>
<html lang="es">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=${W}, height=${H}" />
<script src="assets/js/gsap.min.js"></script>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  html, body { width:${W}px; height:${H}px; overflow:hidden; background:#000; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${r3(FIN)}" data-width="${W}" data-height="${H}">
  <div id="mundo" data-composition-id="mundo" data-composition-src="compositions/mundo.html" data-start="0" data-duration="${r3(FIN)}" data-track-index="1" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>
  ${M.CON_SUBS ? `<div id="subtitulos" data-composition-id="subtitulos" data-composition-src="compositions/subtitulos.html" data-start="0" data-duration="${r3(FIN)}" data-track-index="2" data-track-kind="captions" data-width="${W}" data-height="${H}"></div>` : ""}
  <audio id="voz" class="clip" src="assets/voz.wav" data-start="0" data-duration="${r3(FIN)}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
  window.__timelines["main"] = gsap.timeline({ paused: true });
</script>
</body>
</html>`;
  fs.writeFileSync(path.join(V, "index.html"), index);
  fs.writeFileSync(path.join(V, "sonidos.json"), JSON.stringify(M.SONIDOS.filter((s) => s.t < FIN), null, 1));
  console.log(`OK · ${path.basename(EP)} · duración ${FIN}s · ${M.js.length} tweens · ${grupos.length} grupos de subtítulos · ${M.SONIDOS.length} sonidos`);
}

/** Inicio de la última aparición de `w` antes del instante tRef (p. ej. el «¿Qué» justo antes de «hace»). */
export function Pantes(w, tRef) {
  const k = norm(w).replace(/^¿/, "");
  const c = PAL.filter((x) => x.start < tRef && norm(x.text).replace(/^¿/, "").replace(/[.,?!:]+$/, "") === k);
  if (!c.length) throw new Error(`Pantes: no encuentro «${w}» antes de ${tRef}`);
  return c[c.length - 1].start;
}

/** Inicio de la primera aparición de alguna de las palabras `ws` a partir del instante t. */
export function Pdesde(ws, t) {
  const ks = (Array.isArray(ws) ? ws : [ws]).map((w) => norm(w).replace(/^¿/, ""));
  const c = PAL.find((x) => x.start >= t && ks.includes(norm(x.text).replace(/^¿/, "").replace(/[.,?!:]+$/, "")));
  if (!c) throw new Error(`Pdesde: no encuentro «${ws}» después de ${t}`);
  return c.start;
}

// ------------------------------------------------------------------ acciones de personajes (parte 2 en adelante)
/** Coloca el envoltorio de un personaje (px en su escala local) desde el inicio. */
export const colocar = (wrap, x = 0, y = 0, t = 0) => add(`tl.set("#${wrap}", {x:${x}, y:${y}}, ${r3(t)});`);

/** Caminar de (x0,y0) a (x1,y1) entre t0 y t1: piernas y brazos se balancean y el cuerpo sube y baja a cada paso.
 *  bote = altura del paso (más alto para escaleras). escala1 = escala final del envoltorio (alejarse/acercarse). */
export function andar(pj, wrap, t0, t1, { x0 = 0, x1 = 0, y0 = 0, y1 = 0, paso = 0.3, bote = 8, s0 = 1, s1 = 1, sonido = true } = {}) {
  const dur = Math.max(0.3, t1 - t0), n = Math.max(2, Math.round(dur / paso));
  add(`tl.fromTo("#${wrap}", {x:${x0}, y:${y0}, scale:${s0}}, {x:${x1}, y:${y1}, scale:${s1}, duration:${r3(dur)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${pj}-piernaI", {rotation:18, svgOrigin:"93 305"}, {rotation:-18, svgOrigin:"93 305", duration:${paso}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${pj}-piernaD", {rotation:-18, svgOrigin:"127 305"}, {rotation:18, svgOrigin:"127 305", duration:${paso}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${pj}-brazoI", {rotation:-14, svgOrigin:"59 190"}, {rotation:14, svgOrigin:"59 190", duration:${paso}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${pj}-brazoD", {rotation:14, svgOrigin:"161 190"}, {rotation:-14, svgOrigin:"161 190", duration:${paso}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${pj}", {y:0}, {y:${-bote}, duration:${r3(paso / 2)}, ease:"sine.out", yoyo:true, repeat:${2 * n - 1}, immediateRender:false}, ${r3(t0)});`);
  const tf = t0 + n * paso;
  add(`tl.to(["#${pj}-piernaI", "#${pj}-piernaD"], {rotation:0, duration:0.15}, ${r3(tf)});`);
  add(`tl.to(["#${pj}-brazoI", "#${pj}-brazoD"], {rotation:0, duration:0.2}, ${r3(tf)});`);
  add(`tl.set("#${pj}", {y:0}, ${r3(tf + 0.01)});`);
  if (sonido) for (let k = 0; k < n; k += 2) sfx("t-crujido", t0 + k * paso);
  return tf;
}

/** Hoja de puerta que gira en 3D sobre su bisagra (izquierda por defecto). */
export function abrirPuerta(sel, t, { dur = 1.1, angulo = -82, origen = "0% 50%", sonido = true } = {}) {
  add(`tl.fromTo("${sel}", {rotationY:0}, {rotationY:${angulo}, transformOrigin:"${origen}", transformPerspective:1600, duration:${dur}, ease:"power2.inOut", immediateRender:false}, ${r3(t)});`);
  if (sonido) sfx("t-crujido", t);
}

/** Manija que baja y vuelve (alguien la gira). */
export const girarManija = (sel, t, { veces = 1 } = {}) => add(`tl.to("${sel}", {rotation:28, transformOrigin:"12% 50%", duration:0.18, ease:"power2.in", yoyo:true, repeat:${veces * 2 - 1}}, ${r3(t)});`);

/** La boca se abre y cierra mientras habla. */
export function hablar(pj, t0, t1, { cerrada = BOCA.triste } = {}) {
  let k = 0;
  for (let t = t0; t < t1 - 0.1; t += 0.16, k++) add(`tl.to("#${pj}-boca", {attr:{d:"${k % 2 ? cerrada : BOCA.abierta}"}, duration:0.08}, ${r3(t)});`);
  add(`tl.to("#${pj}-boca", {attr:{d:"${cerrada}"}, duration:0.1}, ${r3(t1)});`);
}

/** Inclina el cuerpo entero (asomarse, acercar la oreja, agacharse un poco). */
export const inclinar = (pj, t, grados, dur = 0.5) => add(`tl.to("#${pj}", {rotation:${grados}, svgOrigin:"110 470", duration:${dur}, ease:"power2.inOut"}, ${r3(t)});`);

// ------------------------------------------------------------------ voces de personajes
export const COLOR_VOZ = { ana: "#f9a8d4", lucas: "#93c5fd", dani: "#fdba74", vecina: "#d8b4fe", anciana: "#d6d3d1", camarera: "#fde68a" };
/** Segmentos (frases) que dice `quien`, en orden. */
export const segs = (quien) => SEGS.filter((x) => x.quien === quien);
/** n-ésima frase de `quien` (1 = primera). */
export const seg = (quien, n = 1) => { const x = segs(quien)[n - 1]; if (!x) throw new Error(`seg: ${quien} no tiene frase ${n}`); return x; };
/** Mueve la boca de `pj` en cada frase de `quien` que empiece entre t0 y t1. */
export function voz(pj, quien, t0 = 0, t1 = 1e9, opts = {}) {
  segs(quien).filter((x) => x.ini >= t0 - 0.05 && x.ini < t1).forEach((x) => hablar(pj, x.ini, Math.min(x.fin, t1), opts));
}
/** Tono de recuerdo (resumen de la parte anterior) entre t0 y t1, con etiqueta «LO QUE PASÓ». */
export function resumen(t0, t1) {
  add(`tl.set("#recuerdo", {opacity:0.85}, ${r3(t0)});`);
  add(`tl.fromTo("#resumen-tag", {opacity:0, y:-20}, {opacity:1, y:0, duration:0.35, ease:"power2.out", immediateRender:false}, ${r3(t0 + 0.1)});`);
  add(`tl.to("#resumen-tag", {opacity:0, duration:0.25}, ${r3(t1 - 0.3)});`);
  add(`tl.to("#recuerdo", {opacity:0, duration:0.3}, ${r3(t1 - 0.3)});`);
}
/** Respiración agitada / temblor de miedo del personaje. */
export function miedo(pj, t0, t1) {
  const n = Math.max(1, Math.floor((t1 - t0) / 0.18));
  add(`tl.fromTo("#${pj}-arriba", {y:0}, {y:-4, duration:0.09, ease:"none", yoyo:true, repeat:${2 * n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.set("#${pj}-arriba", {y:0}, ${r3(t0 + n * 0.18 + 0.01)});`);
}
/** Frase (segmento) cuyo texto contiene `sub` (n-ésima coincidencia). Tiempos exactos del montaje de la voz. */
export function frase(sub, n = 1) {
  const k = norm(sub);
  const c = SEGS.filter((x) => norm(x.texto).includes(k) || x.texto.toLowerCase().includes(sub.toLowerCase()));
  if (!c[n - 1]) throw new Error(`frase: no encuentro «${sub}» (${n})`);
  return c[n - 1];
}

// ------------------------------------------------------------------ estilo «dato» (formato de datos curiosos)
const CSS_DATO = `
@font-face { font-family:"Anton"; src:url("assets/fonts/anton-latin-400-normal.woff2") format("woff2"); }
#vineta { display:none; }
#grano { opacity:.05; }
.etq { position:absolute; left:50%; top:130px; padding:10px 30px 8px; border-radius:40px; background:#0a0a0a; color:#facc15;
  font-family:"Anton", sans-serif; font-size:50px; letter-spacing:2px; text-transform:uppercase; white-space:nowrap; opacity:0; box-shadow:0 6px 20px rgba(0,0,0,.35); }
`;
/** Etiqueta de contexto (cápsula negra con letras amarillas arriba) visible de t0 a t1. */
export function etiqueta(texto, t0, t1) {
  const k = ETQ.length; ETQ.push({ texto });
  add(`tl.fromTo("#etq${k}", {opacity:0, y:-16, xPercent:-50, x:0}, {opacity:1, y:0, xPercent:-50, duration:0.2, ease:"back.out(2)", immediateRender:false}, ${r3(t0)});`);
  add(`tl.to("#etq${k}", {opacity:0, duration:0.12}, ${r3(t1 - 0.12)});`);
}
