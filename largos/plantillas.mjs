// Piezas reutilizables para los largos de «historia y datos» (GTA 6 parte 4, Silent Hill, PlayStation).
// Todo es arte propio: fichas, mapas, líneas de tiempo, contadores, consolas genéricas sin logos.
import * as A from "./arte.mjs";
const { T, add, sfx, r3, icono } = A;

export const w = (id, x, y, inner, extra = "") => `<div class="w" id="${id}" style="left:${x}px; top:${y}px;${extra}">${inner}</div>`;

/** Ficha de personaje: nombre + líneas con icono. Las líneas aparecen una a una con mostrarFicha. */
export const ficha = (id, nombre, lineas, { x = 1000, y = 200, ancho = 620, color = "#facc15", ic = "id-card" } = {}) =>
  `<div class="fch" id="${id}" style="left:${x}px; top:${y}px; width:${ancho}px">
    <h4 style="background:${color}">${icono(ic, { size: 54, color: "#0a0a0a", stroke: 2.6 })}<span>${nombre}</span></h4>
    ${lineas.map(([li, tx], k) => `<p id="${id}-l${k}">${icono(li, { size: 44, color: "#0a0a0a", stroke: 2.4 })}<span>${tx}</span></p>`).join("")}
  </div>`;
export function mostrarFicha(id, t0, tiempos) {
  A.mostrar(`#${id}`, t0, 0.35, "opacity:0, x:160"); sfx("whoosh", t0);
  tiempos.forEach((tk, k) => { A.mostrar(`#${id}-l${k}`, tk, 0.3, "opacity:0, x:60"); sfx("pop", tk); });
}

/** Caja con icono y texto (oculta). */
export const caja = (id, ic, txt, x, y, { size = 90, fondo = "#fff" } = {}) =>
  `<div class="caja-ic" id="${id}" style="position:absolute; left:${x}px; top:${y}px; opacity:0; background:${fondo}">${icono(ic, { size, color: "#0a0a0a", stroke: 2.4 })}<b>${txt}</b></div>`;

/** Número grande que cuenta de `de` a `a` (texto con formato) entre t0 y t1. */
export const numero = (id, texto, { x = 0, y = 380, ancho = 1920, size = 200, color = "#facc15" } = {}) =>
  `<div class="num-g" id="${id}" style="left:${x}px; top:${y}px; width:${ancho}px; font-size:${size}px; color:${color}">${texto}</div>`;
export function contar(id, de, a, t0, t1, fmt = (v) => String(v), pasos = 24) {
  for (let k = 0; k <= pasos; k++) {
    const v = de + ((a - de) * k) / pasos;
    add(`tl.set("#${id}", {textContent:${JSON.stringify(fmt(k === pasos ? a : v))}}, ${r3(t0 + ((t1 - t0) * k) / pasos)});`);
  }
  sfx("monedas", t1);
}
export const mil = (v) => Math.round(v).toLocaleString("es-ES");

/** Línea de tiempo horizontal con hitos [[año, texto, color]]. */
export const lineaTiempo = (id, hitos, { y = 520, x0 = 160, x1 = 1760 } = {}) => {
  const paso = (x1 - x0) / Math.max(1, hitos.length - 1);
  return `<div class="lt" id="${id}" style="top:${y}px"><i class="lt-barra" id="${id}-barra" style="left:${x0}px; width:${x1 - x0}px"></i>
    ${hitos.map(([anio, tx, c], k) => `<div class="lt-h" id="${id}-h${k}" style="left:${Math.round(x0 + k * paso)}px"><b style="background:${c || "#facc15"}">${anio}</b><i></i><span>${tx}</span></div>`).join("")}</div>`;
};
export function mostrarHito(id, k, t) { A.mostrar(`#${id}-h${k}`, t, 0.35, "opacity:0, y:60, scale:0.6"); sfx("pop", t); }

/** Pantalla de vídeo genérica (tráiler, demo) con botón de play. */
export const pantalla = (id, { x = 460, y = 150, ancho = 1000, fondo = "linear-gradient(135deg,#f97316,#db2777 60%,#4c1d95)", contenido = "" } = {}) =>
  `<div class="pantalla" id="${id}" style="left:${x}px; top:${y}px; width:${ancho}px; height:${Math.round(ancho * 0.5625)}px">
    <div class="pantalla-in" style="background:${fondo}">${contenido}</div>
    <div class="pantalla-play" id="${id}-play">${icono("play", { size: 110, color: "#fff", stroke: 2.4 })}</div>
    <div class="pantalla-barra"><i id="${id}-prog"></i></div></div>`;

/** Mapa estilizado de una península inventada (Leonida) con regiones marcables. */
export const PENINSULA = "M610 60 L1180 60 L1240 120 L1260 260 L1300 420 L1340 560 L1330 700 L1270 820 L1180 900 L1100 920 L1040 860 L990 760 L930 680 L880 560 L860 440 L800 330 L700 300 L560 280 L420 260 L300 230 L300 120 L420 90 Z";
export const mapa = (id, regiones = [], { escala = 1, x = 300, y = 60 } = {}) => `<svg class="mapa" id="${id}" viewBox="0 0 1600 1000" style="left:${x}px; top:${y}px; width:${1320 * escala}px">
  <path d="${PENINSULA}" fill="#86efac" stroke="#0a0a0a" stroke-width="10" stroke-linejoin="round"/>
  <ellipse cx="1080" cy="380" rx="90" ry="70" fill="#38bdf8" stroke="#0a0a0a" stroke-width="7"/>
  ${[[1110, 950, 26], [1030, 975, 20], [950, 990, 16], [880, 996, 12]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fde68a" stroke="#0a0a0a" stroke-width="6"/>`).join("")}
  ${regiones.map(([rid, cx, cy, rx, ry, c, txt]) => `<g id="${id}-${rid}" opacity="0"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}" fill-opacity=".75" stroke="#0a0a0a" stroke-width="7" stroke-dasharray="18 12"/>
    <text x="${cx}" y="${cy + 18}" text-anchor="middle" font-family="Anton" font-size="52" fill="#fff" stroke="#0a0a0a" stroke-width="10" paint-order="stroke">${txt}</text></g>`).join("")}
</svg>`;
export function marcarRegion(id, rid, t, { quedar = true, t1 = null } = {}) {
  add(`tl.fromTo("#${id}-${rid}", {opacity:0, scale:0.4, transformOrigin:"50% 50%"}, {opacity:1, scale:1, duration:0.35, ease:"back.out(2)", immediateRender:false}, ${r3(t)});`);
  sfx("pop", t);
  if (!quedar && t1) add(`tl.to("#${id}-${rid}", {opacity:0, duration:0.25}, ${r3(t1)});`);
}

/** Consola genérica (sin logos). modelo: "gris" (caja con tapa), "negra", "curva", "blanca", "portatil". */
export function consola(id, modelo, { x, y, w = 520, etiqueta = "" } = {}) {
  const cuerpos = {
    gris: `<rect x="10" y="60" width="500" height="170" rx="18" fill="#cbd5e1" stroke="#0a0a0a" stroke-width="8"/>
      <circle cx="190" cy="145" r="70" fill="#94a3b8" stroke="#0a0a0a" stroke-width="7"/><circle cx="190" cy="145" r="20" fill="#64748b" stroke="#0a0a0a" stroke-width="5"/>
      <rect x="320" y="110" width="40" height="26" rx="6" fill="#64748b" stroke="#0a0a0a" stroke-width="5"/><rect x="380" y="110" width="40" height="26" rx="6" fill="#64748b" stroke="#0a0a0a" stroke-width="5"/>
      <rect x="30" y="200" width="460" height="18" rx="6" fill="#94a3b8"/>`,
    negra: `<path d="M40 70 L480 70 L500 120 L480 170 L500 220 L40 220 L20 170 L40 120 Z" fill="#1f2937" stroke="#0a0a0a" stroke-width="8" stroke-linejoin="round"/>
      <path d="M40 145 L480 145" stroke="#4b5563" stroke-width="6"/><rect x="80" y="100" width="120" height="14" rx="5" fill="#111827"/><circle cx="440" cy="190" r="8" fill="#3b82f6"/>`,
    curva: `<path d="M30 220 L30 140 Q30 60 140 60 L380 60 Q490 60 490 140 L490 220 Z" fill="#111827" stroke="#0a0a0a" stroke-width="8"/>
      <path d="M60 120 Q260 90 460 120" stroke="#9ca3af" stroke-width="7" fill="none"/><rect x="200" y="160" width="120" height="14" rx="5" fill="#374151"/>`,
    plana: `<path d="M20 110 L470 90 L500 140 L50 165 Z" fill="#111827" stroke="#0a0a0a" stroke-width="8" stroke-linejoin="round"/>
      <path d="M50 165 L500 140 L500 175 L50 205 Z" fill="#1f2937" stroke="#0a0a0a" stroke-width="8" stroke-linejoin="round"/><path d="M250 100 L270 190" stroke="#60a5fa" stroke-width="5"/>`,
    blanca: `<path d="M120 20 Q60 120 80 240 L170 240 L170 30 Z" fill="#f8fafc" stroke="#0a0a0a" stroke-width="8" stroke-linejoin="round"/>
      <rect x="170" y="30" width="180" height="210" fill="#111827" stroke="#0a0a0a" stroke-width="8"/>
      <path d="M400 20 Q460 120 440 240 L350 240 L350 30 Z" fill="#f8fafc" stroke="#0a0a0a" stroke-width="8" stroke-linejoin="round"/>`,
    portatil: `<rect x="10" y="70" width="500" height="160" rx="80" fill="#111827" stroke="#0a0a0a" stroke-width="8"/>
      <rect x="140" y="90" width="240" height="120" rx="10" fill="#38bdf8" stroke="#0a0a0a" stroke-width="6"/>
      <circle cx="75" cy="150" r="30" fill="#374151"/><circle cx="445" cy="130" r="13" fill="#374151"/><circle cx="470" cy="160" r="13" fill="#374151"/><circle cx="420" cy="160" r="13" fill="#374151"/><circle cx="445" cy="185" r="13" fill="#374151"/>`,
  };
  return `<div class="cons" id="${id}" style="left:${x}px; top:${y}px; width:${w}px"><svg viewBox="0 0 520 260" width="${w}">${cuerpos[modelo]}</svg>${etiqueta ? `<b>${etiqueta}</b>` : ""}</div>`;
}

/** Mando genérico con cuatro botones de figuras (triángulo, círculo, equis, cuadrado). */
export const mando = (id, { x, y, w = 640, color = "#cbd5e1" } = {}) => `<svg class="mando" id="${id}" viewBox="0 0 640 380" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
  <path d="M120 80 L520 80 Q600 80 620 170 L640 300 Q645 360 590 360 Q550 360 520 300 L470 230 L170 230 L120 300 Q90 360 50 360 Q-5 360 0 300 L20 170 Q40 80 120 80 Z" fill="${color}" stroke="#0a0a0a" stroke-width="9" stroke-linejoin="round"/>
  <path d="M120 120 L140 120 L140 140 L160 140 L160 160 L140 160 L140 180 L120 180 L120 160 L100 160 L100 140 L120 140 Z" fill="#475569" stroke="#0a0a0a" stroke-width="5"/>
  <g id="${id}-tri"><circle cx="520" cy="110" r="30" fill="#1f2937"/><path d="M520 94 L536 122 L504 122 Z" fill="none" stroke="#34d399" stroke-width="6" stroke-linejoin="round"/></g>
  <g id="${id}-cir"><circle cx="570" cy="155" r="30" fill="#1f2937"/><circle cx="570" cy="155" r="14" fill="none" stroke="#f87171" stroke-width="6"/></g>
  <g id="${id}-x"><circle cx="520" cy="200" r="30" fill="#1f2937"/><path d="M508 188 L532 212 M532 188 L508 212" stroke="#60a5fa" stroke-width="6" stroke-linecap="round"/></g>
  <g id="${id}-cua"><circle cx="470" cy="155" r="30" fill="#1f2937"/><rect x="457" y="142" width="26" height="26" fill="none" stroke="#f472b6" stroke-width="6"/></g>
</svg>`;

/** Disco (CD/DVD) visto de frente; `negro` para los discos de la primera consola. */
export const disco = (id, { x, y, d = 360, negro = false, etiqueta = "" } = {}) => `<div class="disco" id="${id}" style="left:${x}px; top:${y}px; width:${d}px; height:${d}px; background:${negro ? "conic-gradient(#111827,#1f2937,#0f172a,#1f2937,#111827)" : "conic-gradient(#e2e8f0,#a5f3fc,#f0abfc,#fde68a,#e2e8f0)"}"><i></i>${etiqueta ? `<b>${etiqueta}</b>` : ""}</div>`;

/** Niebla que se mueve (capa). */
export const niebla = (id, { opacidad = 0.85 } = {}) => `<div class="niebla" id="${id}" style="opacity:${opacidad}"><i></i><i></i><i></i></div>`;
export function moverNiebla(id, t0, t1) {
  add(`tl.fromTo("#${id} i:nth-child(1)", {x:-200}, {x:200, duration:${r3(t1 - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${id} i:nth-child(2)", {x:240}, {x:-240, duration:${r3(t1 - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${id} i:nth-child(3)", {x:-120}, {x:160, duration:${r3(t1 - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
}

/** Monstruo genérico (sombra deforme con ojos), sin parecido a ningún personaje existente. */
export const sombra = (id, { x, y, s = 1, color = "#1c1917" } = {}) => `<svg class="sombra" id="${id}" viewBox="0 0 260 420" style="left:${x}px; top:${y}px; width:${260 * s}px; overflow:visible">
  <path d="M130 20 C190 20 214 70 206 120 C232 150 240 200 230 260 L250 400 L200 400 L180 300 L160 400 L100 400 L84 300 L60 400 L10 400 L32 260 C20 200 30 150 56 120 C46 70 70 20 130 20 Z" fill="${color}"/>
  <g id="${id}-ojos"><ellipse cx="104" cy="100" rx="14" ry="9" fill="#fecaca"/><ellipse cx="156" cy="100" rx="14" ry="9" fill="#fecaca"/></g></svg>`;

/** Radio de bolsillo con ondas de ruido. */
export const radio = (id, { x, y, w = 300 } = {}) => `<div class="radio-b" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; height:${Math.round(w * 0.7)}px">
  <i class="radio-ant"></i><div class="radio-rej"></div><b class="radio-luz" id="${id}-luz"></b>
  ${[1, 2, 3].map((k) => `<span class="radio-onda" id="${id}-o${k}" style="--k:${k}"></span>`).join("")}</div>`;
export function ruidoRadio(id, t0, t1, fuerza = 1) {
  const n = Math.max(1, Math.floor((t1 - t0) / 0.3));
  [1, 2, 3].forEach((k) => add(`tl.fromTo("#${id}-o${k}", {opacity:0, scale:0.6}, {opacity:${Math.min(1, 0.4 * fuerza + 0.2)}, scale:${1 + 0.25 * k * fuerza}, duration:0.3, repeat:${n - 1}, ease:"power1.out", immediateRender:false}, ${r3(t0 + k * 0.08)});`));
  add(`tl.set(["#${id}-o1","#${id}-o2","#${id}-o3"], {opacity:0}, ${r3(t1)});`);
  add(`tl.fromTo("#${id}-luz", {opacity:0.2}, {opacity:1, duration:0.1, yoyo:true, repeat:${2 * n - 1}, immediateRender:false}, ${r3(t0)});`);
}

export const CSS = `
.w { position:absolute; }
.fch { position:absolute; padding:0 0 18px; border-radius:26px; background:#fff; border:8px solid #0a0a0a; opacity:0; overflow:hidden; box-shadow:0 14px 0 rgba(0,0,0,.3); z-index:6; }
.fch h4 { margin:0 0 10px; display:flex; align-items:center; gap:16px; padding:14px 24px; border-bottom:7px solid #0a0a0a; font-family:"Anton", sans-serif; font-weight:400; font-size:62px; color:#0a0a0a; text-transform:uppercase; }
.fch p { margin:10px 24px; display:flex; align-items:center; gap:16px; font-family:"Anton", sans-serif; font-size:42px; line-height:1.1; color:#0a0a0a; opacity:0; }
.fch p svg { flex:none; }
.caja-ic { display:flex; flex-direction:column; align-items:center; gap:10px; border:8px solid #0a0a0a; border-radius:30px; padding:24px 30px; box-shadow:0 10px 0 rgba(0,0,0,.25); z-index:6; }
.caja-ic b { font-family:"Anton", sans-serif; font-weight:400; font-size:46px; color:#0a0a0a; text-align:center; line-height:1.05; }
.num-g { position:absolute; text-align:center; font-family:"Anton", sans-serif; line-height:1; -webkit-text-stroke:18px #0a0a0a; paint-order:stroke fill; opacity:0; z-index:6; }
.lt { position:absolute; left:0; width:1920px; height:10px; }
.lt-barra { position:absolute; top:0; height:16px; border-radius:8px; background:#0a0a0a; }
.lt-h { position:absolute; top:-120px; width:0; opacity:0; }
.lt-h b { position:absolute; left:-110px; width:220px; top:0; padding:8px 0; text-align:center; border-radius:20px; border:7px solid #0a0a0a; font-family:"Anton", sans-serif; font-weight:400; font-size:54px; color:#0a0a0a; }
.lt-h i { position:absolute; left:-18px; top:110px; width:36px; height:36px; border-radius:50%; background:#fff; border:7px solid #0a0a0a; }
.lt-h span { position:absolute; left:-170px; width:340px; top:170px; text-align:center; font-family:"Anton", sans-serif; font-size:44px; line-height:1.05; color:#fff; -webkit-text-stroke:9px #0a0a0a; paint-order:stroke fill; text-transform:uppercase; }
.pantalla { position:absolute; border-radius:30px; background:#0a0a0a; border:12px solid #0a0a0a; box-shadow:0 18px 0 rgba(0,0,0,.35); overflow:hidden; opacity:0; }
.pantalla-in { position:absolute; inset:0; overflow:hidden; }
.pantalla-play { position:absolute; left:50%; top:50%; width:190px; height:190px; margin:-95px; border-radius:50%; background:rgba(220,38,38,.92); display:flex; align-items:center; justify-content:center; }
.pantalla-barra { position:absolute; left:30px; right:30px; bottom:22px; height:14px; border-radius:7px; background:rgba(255,255,255,.35); }
.pantalla-barra i { position:absolute; left:0; top:0; bottom:0; width:0%; border-radius:7px; background:#dc2626; }
.mapa { position:absolute; overflow:visible; }
.cons { position:absolute; opacity:0; z-index:5; }
.cons svg { display:block; overflow:visible; filter:drop-shadow(0 14px 0 rgba(0,0,0,.3)); }
.cons b { display:block; margin:16px auto 0; width:max-content; padding:6px 26px; border-radius:20px; background:#0a0a0a; color:#facc15; font-family:"Anton", sans-serif; font-weight:400; font-size:52px; }
.mando { position:absolute; opacity:0; z-index:5; filter:drop-shadow(0 14px 0 rgba(0,0,0,.3)); }
.disco { position:absolute; border-radius:50%; border:8px solid #0a0a0a; opacity:0; box-shadow:0 14px 0 rgba(0,0,0,.3); z-index:5; }
.disco i { position:absolute; left:50%; top:50%; width:26%; height:26%; transform:translate(-50%,-50%); border-radius:50%; background:#f8fafc; border:7px solid #0a0a0a; }
.disco b { position:absolute; left:0; right:0; top:14%; text-align:center; font-family:"Anton", sans-serif; font-weight:400; font-size:44px; color:#fff; -webkit-text-stroke:7px #0a0a0a; paint-order:stroke fill; }
.niebla { position:absolute; inset:0; pointer-events:none; z-index:4; }
.niebla i { position:absolute; left:-300px; width:2520px; height:520px; border-radius:50%; background:radial-gradient(ellipse at center, rgba(226,232,240,.95), rgba(226,232,240,0) 70%); }
.niebla i:nth-child(1) { top:80px; } .niebla i:nth-child(2) { top:380px; } .niebla i:nth-child(3) { top:640px; }
.sombra { position:absolute; overflow:visible; z-index:3; }
.radio-b { position:absolute; border-radius:24px; background:#57534e; border:8px solid #0a0a0a; opacity:0; z-index:6; box-shadow:0 12px 0 rgba(0,0,0,.35); }
.radio-ant { position:absolute; right:30px; top:-90px; width:12px; height:100px; background:#0a0a0a; border-radius:6px; }
.radio-rej { position:absolute; left:24px; top:24px; width:55%; bottom:24px; border-radius:14px; background:repeating-linear-gradient(0deg,#292524 0 10px,#78716c 10px 18px); border:6px solid #0a0a0a; }
.radio-luz { position:absolute; right:40px; top:40px; width:40px; height:40px; border-radius:50%; background:#ef4444; border:6px solid #0a0a0a; opacity:.2; }
.radio-onda { position:absolute; right:-40px; top:50%; width:calc(var(--k) * 90px); height:calc(var(--k) * 90px); margin-top:calc(var(--k) * -45px); border-radius:50%; border:8px solid #fca5a5; border-left-color:transparent; border-bottom-color:transparent; transform:rotate(45deg); opacity:0; }
`;
