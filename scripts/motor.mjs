// Motor compartido de los episodios de «El Rincón del Dato».
// Cada episodio (episodios/NN-tema/escenas.mjs) importa estas piezas, define sus bloques y llama a escribir().
// Mismo estilo que el primer vídeo: un único mundo 2D, una cámara, personajes SVG articulados,
// subtítulos palabra a palabra arriba y tarjeta final con el canal.
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

export const RAIZ = "/home/user/video-animado";
const ICONOS = path.join(RAIZ, "lib/node_modules/lucide-static/icons");
const args = process.argv.slice(2);
const HASTA = args.includes("--hasta") ? parseFloat(args[args.indexOf("--hasta") + 1]) : null;
export const CON_SUBS = !args.includes("--sin-subtitulos");

// ------------------------------------------------------------------ estado del episodio
let EP = null;           // carpeta del episodio
let palabras = [];
export let FIN = 0;
export const html = [];  // marcado del mundo
export const js = [];    // tweens
export const add = (s) => js.push(s);
export const SONIDOS = [];
export const sfx = (tipo, t) => SONIDOS.push({ tipo, t: r3(t) });
export const r3 = (x) => Math.round(x * 1000) / 1000;
export const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.\-$]/g, "").replace(/\.$/, "");

/** Prepara el episodio: lee la voz y sus tiempos, copia los recursos del proyecto base. */
export function iniciar(dirEpisodio, { correcciones = {} } = {}) {
  EP = dirEpisodio;
  const V = path.join(EP, "video");
  fs.mkdirSync(path.join(V, "compositions"), { recursive: true });
  fs.mkdirSync(path.join(V, "assets"), { recursive: true });
  for (const d of ["fonts", "js"]) fs.cpSync(path.join(RAIZ, "video/assets", d), path.join(V, "assets", d), { recursive: true });
  if (!fs.existsSync(path.join(V, "hyperframes.json"))) fs.copyFileSync(path.join(RAIZ, "video/hyperframes.json"), path.join(V, "hyperframes.json"));
  fs.copyFileSync(path.join(EP, "voz.wav"), path.join(V, "assets/voz.wav"));
  let w = JSON.parse(fs.readFileSync(path.join(EP, "transcript.json"), "utf8"));
  if (!Array.isArray(w)) w = w.words;
  palabras = [];
  for (const x of w) {
    const base = x.text.replace(/[.,]$/, "");
    const fijo = { Yel: ["Y", "el"], Yno: ["Y", "no"], Yla: ["Y", "la"], Yen: ["Y", "en"], Yya: ["Y", "ya"], Yel_: null, ...correcciones };
    let t = fijo[base] ?? base;
    if (Array.isArray(t)) { // whisper pegó dos palabras: se reparte el tiempo
      const d = (x.end - x.start) / t.length;
      t.forEach((p, j) => palabras.push({ text: p + (j === t.length - 1 && /[.,]$/.test(x.text) ? x.text.slice(-1) : ""), start: x.start + d * j, end: x.start + d * (j + 1) }));
      continue;
    }
    if (/[.,]$/.test(x.text)) t += x.text.slice(-1);
    // whisper a veces pega dos palabras: «5,¿cuál» -> «5,» + «¿cuál»
    const m = t.match(/^(.+?[,.])(¿.+)$/);
    if (m) {
      const mitad = x.start + Math.min(0.25, (x.end - x.start) / 2);
      palabras.push({ text: m[1], start: x.start, end: mitad }, { text: m[2], start: mitad + 0.02, end: x.end });
    } else palabras.push({ text: t, start: x.start, end: x.end });
  }
  const dur = +parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${path.join(V, "assets/voz.wav")}"`).toString()).toFixed(3);
  FIN = HASTA ?? dur;
  return { palabras, FIN };
}

/** Momento en que EMPIEZA la n-ésima vez que se dice `palabra` (n empieza en 1). */
export function P(palabra, n = 1) {
  if (Array.isArray(palabra)) { for (const x of palabra) { try { return P(x, n); } catch {} } throw new Error(`P(${JSON.stringify(palabra)}, ${n}): ninguna está en la transcripción`); }
  const k = norm(palabra);
  let vistos = 0;
  for (const w of palabras) if (norm(w.text) === k && ++vistos === n) return w.start;
  throw new Error(`P("${palabra}", ${n}): no está en la transcripción`);
}
/** Momento en que TERMINA la n-ésima aparición de `palabra`. */
export function Pf(palabra, n = 1) {
  if (Array.isArray(palabra)) { for (const x of palabra) { try { return Pf(x, n); } catch {} } throw new Error(`Pf(${JSON.stringify(palabra)}, ${n}): ninguna está en la transcripción`); }
  const k = norm(palabra);
  let vistos = 0;
  for (const w of palabras) if (norm(w.text) === k && ++vistos === n) return w.end;
  throw new Error(`Pf("${palabra}", ${n}): no está en la transcripción`);
}

// ------------------------------------------------------------------ utilidades
export function icono(nombre, { size = 64, color = "currentColor", stroke = 2.4, id = "", cls = "" } = {}) {
  const f = path.join(ICONOS, `${nombre}.svg`);
  if (!fs.existsSync(f)) throw new Error(`Icono ${nombre} no existe en Lucide`);
  let svg = fs.readFileSync(f, "utf8").replace(/<!--.*?-->\s*/s, "");
  svg = svg
    .replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
    .replace(/stroke="currentColor"/, `stroke="${color}"`).replace(/stroke-width="2"/, `stroke-width="${stroke}"`)
    .replace(/class="([^"]*)"/, `class="$1 ${cls}"${id ? ` id="${id}"` : ""}`);
  return svg.replace(/\n\s*/g, " ");
}
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// ------------------------------------------------------------------ personajes SVG articulados
export function personaje(id, { camiseta, pantalon, pelo, piel = "#f2c7a5", zapato = "#1b1f2a", gorra = null, suela = "#f8fafc", melena = false }) {
  const L = 'stroke="#141821" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const sombraPiel = "rgba(160,80,40,.22)";
  const brazo = (lado, cx) => {
    const x = cx - 15, pulgarX = lado === "I" ? cx + 11 : cx - 11;
    return `<g id="${id}-brazo${lado}">
      <rect x="${x}" y="180" width="30" height="68" rx="15" fill="${camiseta}" ${L}/>
      <g id="${id}-ante${lado}">
        <rect x="${x + 1}" y="232" width="28" height="62" rx="14" fill="${camiseta}" ${L}/>
        <rect x="${x}" y="282" width="30" height="16" rx="7" fill="rgba(0,0,0,.28)" ${L}/>
        <ellipse cx="${pulgarX}" cy="300" rx="6.5" ry="10" fill="${piel}" ${L}/>
        <circle cx="${cx}" cy="308" r="15" fill="${piel}" ${L}/>
        <path d="M${cx - 7} 314 Q${cx} 318 ${cx + 7} 314" stroke="${sombraPiel}" stroke-width="3" fill="none"/>
      </g>
    </g>`;
  };
  const pierna = (lado, x, punta) => `<g id="${id}-pierna${lado}">
      <rect x="${x}" y="298" width="28" height="152" rx="13" fill="${pantalon}" ${L}/>
      <path d="M${x + 6} 372 Q${x + 14} 378 ${x + 22} 372" stroke="rgba(0,0,0,.35)" stroke-width="3" fill="none"/>
      <path d="M${x + 14 - 22 * punta} 450 C${x + 14 - 22 * punta} 438 ${x + 14} 436 ${x + 14} 438 L${x + 14 + 30 * punta} 444 C${x + 14 + 40 * punta} 448 ${x + 14 + 40 * punta} 462 ${x + 14 + 32 * punta} 464 L${x + 14 - 22 * punta} 464 Z" fill="${zapato}" ${L}/>
      <rect x="${Math.min(x + 14 - 24 * punta, x + 14 + 42 * punta)}" y="460" width="66" height="10" rx="5" fill="${suela}" ${L}/>
      <path d="M${x + 14 + 4 * punta} 444 l${8 * punta} 4 M${x + 14 + 12 * punta} 446 l${8 * punta} 4" stroke="${suela}" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  return `
<svg id="${id}" class="pj" viewBox="0 0 220 480" width="220" height="480" overflow="visible">
  <ellipse id="${id}-sombra" cx="110" cy="472" rx="78" ry="11" fill="rgba(0,0,0,.45)"/>
  ${pierna("I", 80, -1)}
  ${pierna("D", 112, 1)}
  <g id="${id}-arriba">
    ${melena ? `<path d="M48 100 C40 150 46 196 60 214 L160 214 C174 196 180 150 172 100 Z" fill="${pelo}" ${L}/>` : ""}
    ${brazo("I", 59)}
    <path d="M70 182 C70 150 150 150 150 182 Z" fill="${camiseta}" ${L}/>
    <path d="M78 180 C80 162 140 162 142 180 Z" fill="rgba(0,0,0,.3)"/>
    <path d="M58 202 C58 180 76 170 110 170 C144 170 162 180 162 202 L164 302 C164 314 156 320 146 320 L74 320 C64 320 56 314 56 302 Z" fill="${camiseta}" ${L}/>
    <path d="M140 176 C154 182 160 192 160 204 L162 302 C162 312 156 318 146 318 L138 318 Z" fill="rgba(0,0,0,.14)"/>
    <rect x="58" y="302" width="104" height="16" rx="7" fill="rgba(0,0,0,.25)"/>
    <path d="M110 184 L110 302" stroke="rgba(0,0,0,.45)" stroke-width="3"/>
    <path d="M80 262 L140 262 L150 298 L70 298 Z" fill="rgba(0,0,0,.14)" stroke="rgba(0,0,0,.35)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M102 184 L98 222 M118 184 L122 222" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
    <circle cx="98" cy="226" r="4.5" fill="#f8fafc"/><circle cx="122" cy="226" r="4.5" fill="#f8fafc"/>
    ${brazo("D", 161)}
    <g id="${id}-cabeza">
      <rect x="97" y="150" width="26" height="28" rx="9" fill="${piel}" ${L}/>
      <rect x="99" y="152" width="22" height="10" fill="${sombraPiel}"/>
      <circle cx="53" cy="110" r="14" fill="${piel}" ${L}/><path d="M50 104 Q56 110 50 116" stroke="${sombraPiel}" stroke-width="3" fill="none"/>
      <circle cx="167" cy="110" r="14" fill="${piel}" ${L}/><path d="M170 104 Q164 110 170 116" stroke="${sombraPiel}" stroke-width="3" fill="none"/>
      <path d="M54 100 C54 60 80 44 110 44 C140 44 166 60 166 100 C166 140 142 164 110 164 C78 164 54 140 54 100 Z" fill="${piel}" ${L}/>
      ${gorra
        ? `<path d="M56 86 L56 120 L64 120 L66 88 Z M164 86 L164 120 L156 120 L154 88 Z" fill="${pelo}"/>
           <path d="M50 88 C50 46 80 30 112 30 C144 30 170 46 170 86 Z" fill="${gorra}" ${L}/>
           <path d="M110 32 C104 50 102 68 104 86 M110 32 C126 48 134 66 136 86" stroke="rgba(255,255,255,.18)" stroke-width="3" fill="none"/>
           <circle cx="110" cy="31" r="5" fill="${gorra}" ${L}/>
           <path d="M112 78 C140 72 186 74 202 88 C186 96 140 94 112 90 Z" fill="${gorra}" ${L}/>`
        : `<path d="M52 104 C46 58 78 34 112 36 C150 34 174 62 166 104 C160 84 150 74 136 70 L140 84 L120 70 L118 84 L100 70 L94 86 L84 72 C70 78 58 90 52 104 Z" fill="${pelo}" ${L}/>`}
      <g id="${id}-cejas">
        <path d="M76 96 Q89 88 102 94" stroke="#141821" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M118 94 Q131 88 144 96" stroke="#141821" stroke-width="6" fill="none" stroke-linecap="round"/>
      </g>
      <g id="${id}-ojos">
        <ellipse cx="90" cy="110" rx="12" ry="14" fill="#fff" stroke="#141821" stroke-width="4"/>
        <ellipse cx="130" cy="110" rx="12" ry="14" fill="#fff" stroke="#141821" stroke-width="4"/>
        <circle cx="92" cy="112" r="7" fill="#141821"/><circle cx="132" cy="112" r="7" fill="#141821"/>
        <circle cx="94.5" cy="108.5" r="2.6" fill="#fff"/><circle cx="134.5" cy="108.5" r="2.6" fill="#fff"/>
      </g>
      <path d="M110 118 Q117 128 108 131" stroke="${sombraPiel}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path id="${id}-boca" d="M96 141 Q111 153 126 141 Q111 153 96 141" stroke="#141821" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <circle cx="74" cy="132" r="9" fill="rgba(255,110,110,.32)"/><circle cx="146" cy="132" r="9" fill="rgba(255,110,110,.32)"/>
    </g>
  </g>
</svg>`;
}
export const BOCA = { sonrisa: "M96 141 Q111 153 126 141 Q111 153 96 141", abierta: "M94 138 Q111 166 128 138 Q111 146 94 138", oh: "M102 140 Q111 128 120 140 Q111 156 102 140", triste: "M96 148 Q111 136 126 148 Q111 136 96 148" };
export const VERDE = { camiseta: "#22c55e", pantalon: "#1e3a8a", pelo: "#3b2416", gorra: "#0f172a" };

// ------------------------------------------------------------------ el mundo
// Gancho arriba en el centro, bloques en zigzag y el final abajo. Cada bloque es un encuadre de 1080×1920.
export let ORIGEN = {}, CENTRO = {}, BL = [], MUNDO = { w: 2600, h: 7600 };
export function disenar(nBloques) {
  ORIGEN = { gancho: [760, 0] };
  BL = [];
  for (let i = 0; i < nBloques; i++) { const k = `b${i + 1}`; BL.push(k); ORIGEN[k] = [i % 2 ? 1360 : 160, 1440 + i * 800]; }
  const ultimoY = ORIGEN[BL[BL.length - 1]][1];
  ORIGEN.fin = [760, ultimoY + 1660];
  MUNDO = { w: 2600, h: ORIGEN.fin[1] + 2100 };
  CENTRO = Object.fromEntries(Object.entries(ORIGEN).map(([k, [x, y]]) => [k, [x + 540, y + 940]]));
  camActual = { x: -ORIGEN.gancho[0], y: -ORIGEN.gancho[1], s: 1 };
}

let camActual = { x: 0, y: 0, s: 1 };
export function camara(t, objetivo, dur = 0.9, { ease = "power3.inOut", desenfoque = 0 } = {}) {
  let x, y, s;
  if (objetivo.origen) { s = 1; [x, y] = [-objetivo.origen[0], -objetivo.origen[1]]; }
  else { s = objetivo.s; x = 540 - objetivo.x * s; y = 960 - objetivo.y * s; }
  add(`tl.to("#cam", {x:${r3(x)}, y:${r3(y)}, scale:${r3(s)}, duration:${dur}, ease:"${ease}"}, ${r3(t)});`);
  add(`tl.to("#fondo", {x:${r3(x * 0.3)}, y:${r3(y * 0.3)}, scale:${r3(1 + (s - 1) * 0.25)}, duration:${dur}, ease:"${ease}"}, ${r3(t)});`);
  if (desenfoque) {
    add(`tl.to("#cam", {filter:"blur(${desenfoque}px)", duration:${r3(dur * 0.45)}, ease:"power2.in"}, ${r3(t)});`);
    add(`tl.to("#cam", {filter:"blur(0px)", duration:${r3(dur * 0.5)}, ease:"power2.out"}, ${r3(t + dur * 0.5)});`);
  }
  camActual = { x, y, s };
}
/** Temblor de cámara alrededor de su posición actual. */
export function temblor(t, { amp = 16, veces = 6 } = {}) {
  add(`tl.fromTo("#cam", {y:${r3(camActual.y)}}, {y:${r3(camActual.y + amp)}, duration:0.05, yoyo:true, repeat:${veces}, immediateRender:false}, ${r3(t)});`);
}

// --- vida constante
export function vidaPersonaje(id, desde, hasta, semilla) {
  if (hasta <= desde) return;
  const per = 1.6, n = Math.ceil((hasta - desde) / per) * 2;
  add(`tl.fromTo("#${id}-arriba", {scaleY:1}, {scaleY:1.025, transformOrigin:"50% 100%", duration:${per / 2}, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(desde)});`);
  add(`tl.fromTo("#${id}-cabeza", {rotation:-2, svgOrigin:"110 170"}, {rotation:2, svgOrigin:"110 170", duration:${per * 1.3}, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil(n / 1.3)}}, ${r3(desde)});`);
  const rnd = rng(semilla);
  for (let t = desde + 0.6 + rnd(); t < hasta; t += 2.2 + rnd() * 1.8) {
    add(`tl.to("#${id}-ojos", {scaleY:0.1, svgOrigin:"110 110", duration:0.07, ease:"power1.in", yoyo:true, repeat:1}, ${r3(t)});`);
  }
}
export function flotar(sel, desde, hasta, { amp = 14, per = 2.4, rot = 0 } = {}) {
  const n = Math.floor((hasta - desde) / (per / 2)) - 1;
  if (n < 0) return;
  add(`tl.fromTo("${sel}", {y:0${rot ? ", rotation:" + -rot : ""}}, {y:${-amp}${rot ? ", rotation:" + rot : ""}, duration:${per / 2}, ease:"sine.inOut", yoyo:true, repeat:${n}, immediateRender:false}, ${r3(desde)});`);
}
export function aparecer(sel, t, { desde = "scale:0.4", dur = 0.45, ease = "back.out(2.2)", sonido = "pop" } = {}) {
  add(`tl.fromTo("${sel}", {opacity:0, ${desde}}, {opacity:1, scale:1, x:0, y:0, rotation:0, duration:${dur}, ease:"${ease}"}, ${r3(t)});`);
  if (sonido) sfx(sonido, t);
}
export function desaparecer(sel, t, { dur = 0.3, hacia = "scale:0.6" } = {}) {
  add(`tl.to("${sel}", {opacity:0, ${hacia}, duration:${dur}, ease:"power2.in"}, ${r3(t)});`);
}
/** Golpe de sello: entra grande y girado, cae de golpe. */
export function sello(sel, t, { rot = -8, sonido = "golpe" } = {}) {
  add(`tl.fromTo("${sel}", {opacity:0, scale:2.6, rotation:${rot - 22}}, {opacity:1, scale:1, rotation:${rot}, duration:0.32, ease:"power4.in"}, ${r3(t - 0.28)});`);
  if (sonido) sfx(sonido, t);
}
export const latido = (sel, t, s = 1.15) => add(`tl.to("${sel}", {scale:${s}, duration:0.14, yoyo:true, repeat:1}, ${r3(t)});`);
export const sacudir = (sel, t, { x = 12, veces = 5 } = {}) => add(`tl.fromTo("${sel}", {x:0}, {x:${x}, duration:0.05, yoyo:true, repeat:${veces}, immediateRender:false}, ${r3(t)});`);

// Rodillo de números
export function rodillo(id, texto, fontPx) {
  let cols = "";
  [...texto].forEach((c, i) => {
    if (/\d/.test(c)) {
      const tira = Array.from({ length: 30 }, (_, k) => `<span style="height:${fontPx}px; line-height:${fontPx}px">${k % 10}</span>`).join("");
      cols += `<span class="rod-col" data-layout-ignore style="height:${fontPx}px"><span class="rod-tira" id="${id}-c${i}">${tira}</span></span>`;
    } else cols += `<span class="rod-sep" style="line-height:${fontPx}px">${c}</span>`;
  });
  return cols;
}
export function girarRodillo(id, texto, t, dur) {
  [...texto].forEach((c, i) => {
    if (!/\d/.test(c)) return;
    const vueltas = 20 + +c;
    add(`tl.fromTo("#${id}-c${i}", {yPercent:${r3((-+c / 30) * 100)}}, {yPercent:${r3((-vueltas / 30) * 100)}, duration:${r3(dur + i * 0.08)}, ease:"power3.out"}, ${r3(t)});`);
  });
  sfx("rodillo", t);
}

// --- personajes en escena
export function personajeEn(idWrap, idPj, x, y, escala, colores, espejo = false) {
  return `<div class="pj-esc" style="left:${x}px; top:${y}px; transform:scale(${espejo ? -escala : escala}, ${escala})"><div class="pj-wrap" id="${idWrap}">${personaje(idPj, colores)}</div></div>`;
}
export function correr(pj, wrap, t, desdeX, dur = 0.7, hastaX = 0) {
  add(`tl.fromTo("#${wrap}", {x:${desdeX}, opacity:1}, {x:${hastaX}, opacity:1, duration:${dur}, ease:"power2.out"}, ${r3(t)});`);
  const n = Math.max(3, Math.round(dur / 0.12) | 1);
  add(`tl.fromTo("#${pj}-piernaI", {rotation:28, svgOrigin:"93 305"}, {rotation:-28, svgOrigin:"93 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.fromTo("#${pj}-piernaD", {rotation:-28, svgOrigin:"127 305"}, {rotation:28, svgOrigin:"127 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.to(["#${pj}-piernaI","#${pj}-piernaD"], {rotation:0, svgOrigin:"110 305", duration:0.15}, ${r3(t + dur + 0.02)});`);
  add(`tl.fromTo("#${pj}-brazoI", {rotation:-30, svgOrigin:"59 190"}, {rotation:30, svgOrigin:"59 190", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.fromTo("#${pj}-brazoD", {rotation:30, svgOrigin:"161 190"}, {rotation:-30, svgOrigin:"161 190", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.to(["#${pj}-brazoI","#${pj}-brazoD"], {rotation:0, svgOrigin:"110 190", duration:0.2}, ${r3(t + dur + 0.02)});`);
  sfx("whoosh", t);
}
export const pose = (pj, t, { bI = null, bD = null, aI = null, aD = null, cejas = null, boca = null, dur = 0.25 } = {}) => {
  if (bI !== null) add(`tl.to("#${pj}-brazoI", {rotation:${bI}, svgOrigin:"59 190", duration:${dur}, ease:"back.out(2)"}, ${r3(t)});`);
  if (bD !== null) add(`tl.to("#${pj}-brazoD", {rotation:${bD}, svgOrigin:"161 190", duration:${dur}, ease:"back.out(2)"}, ${r3(t + 0.05)});`);
  if (aI !== null) add(`tl.to("#${pj}-anteI", {rotation:${aI}, svgOrigin:"59 240", duration:${dur}}, ${r3(t + 0.04)});`);
  if (aD !== null) add(`tl.to("#${pj}-anteD", {rotation:${aD}, svgOrigin:"161 240", duration:${dur}}, ${r3(t + 0.08)});`);
  if (cejas !== null) add(`tl.to("#${pj}-cejas", {y:${cejas}, duration:0.2, ease:"back.out(3)"}, ${r3(t)});`);
  if (boca) add(`tl.to("#${pj}-boca", {attr:{d:"${boca}"}, duration:0.18}, ${r3(t)});`);
};
/** Saltito de celebración (el envoltorio sube y baja). */
export const saltar = (wrap, t, veces = 1) => add(`tl.to("#${wrap}", {y:-40, duration:0.16, ease:"power2.out", yoyo:true, repeat:${veces * 2 - 1}}, ${r3(t)});`);

// ------------------------------------------------------------------ camino entre bloques
export function camino() {
  const pts = [[CENTRO.gancho[0], 1520], ...BL.map((k) => CENTRO[k]), CENTRO.fin];
  const segs = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x1, y1] = i === 0 ? pts[0] : [pts[i][0], pts[i][1] + 330];
    const fin = i + 1 === pts.length - 1;
    const [x2, y2] = [pts[i + 1][0], pts[i + 1][1] - (fin ? 420 : 330)];
    segs.push(`M ${x1} ${y1} C ${x1} ${y1 + 360}, ${x2} ${y2 - 260}, ${x2} ${y2}`);
  }
  html.push(`<svg id="camino" width="${MUNDO.w}" height="${MUNDO.h}" viewBox="0 0 ${MUNDO.w} ${MUNDO.h}" overflow="visible">
  ${segs.map((d, i) => `<path id="cam-base${i}" d="${d}" pathLength="1" stroke="rgba(255,255,255,.14)" stroke-width="34" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1" opacity="0"/>`).join("")}
  ${segs.map((d, i) => `<path id="cam-luz${i}" d="${d}" pathLength="1" stroke="#22c55e" stroke-width="34" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1" opacity="0"/>`).join("")}
</svg>`);
}

/** Viaje a un bloque: cámara con desenfoque, el camino se ilumina, aparece la insignia y el título. */
export function llegarBloque(i, t, titulo, tTitulo, { color = "#fff", insignia = String(i + 1), colorInsignia = "#22c55e" } = {}) {
  const k = BL[i], [ox, oy] = ORIGEN[k];
  add(`tl.to("#cam-base${i}", {strokeDashoffset:0, opacity:1, duration:0.3}, ${r3(t)});`);
  add(`tl.to("#cam-luz${i}", {strokeDashoffset:0, opacity:1, duration:0.8, ease:"power2.inOut"}, ${r3(t)});`);
  camara(t, { origen: ORIGEN[k] }, 0.95, { ease: "power3.inOut", desenfoque: 8 });
  sfx("whoosh", t);
  add(`tl.fromTo("#pan-${k}", {opacity:0, scale:0.92}, {opacity:1, scale:1, duration:0.6, ease:"power2.out"}, ${r3(t + 0.35)});`);
  html.push(`<div class="insignia" id="ins-${k}" style="left:${ox + 80}px; top:${oy + 405}px; background:${colorInsignia}">${insignia}</div>`);
  html.push(`<div class="titulo-bloque" id="tit-${k}" style="left:${ox + 240}px; top:${oy + 432}px; color:${color}">${titulo}</div>`);
  aparecer(`#ins-${k}`, t + 0.55, { desde: "scale:0, rotation:-90", ease: "back.out(2.4)" });
  aparecer(`#tit-${k}`, Math.max(tTitulo, t + 0.6), { desde: "x:-60", ease: "power3.out", sonido: null });
}
export function alejarBloque(i, t) {
  const [ox, oy] = ORIGEN[BL[i]];
  camara(t, { x: ox + 540, y: oy + 940, s: 0.82 }, 0.55, { ease: "power2.inOut" });
}
/** Abre el contenedor de un bloque; devuelve [ox, oy]. Cerrar con html.push("</div>"). */
export function bloque(k, contenido) {
  const [ox, oy] = ORIGEN[k];
  html.push(`<div class="bloque" id="${k}" style="left:${ox}px; top:${oy}px"><div class="panel" id="pan-${k}"></div>${contenido}</div>`);
}

// ------------------------------------------------------------------ FINAL común: pregunta, comentario, seguir
export function finalComun({ tPregunta, frase, colorPj = VERDE }) {
  const [ox, oy] = ORIGEN.fin;
  const nSeg = BL.length; // índice del último tramo de camino
  // vista de todo el camino iluminado
  camara(tPregunta - 0.1, { x: 1300, y: MUNDO.h / 2 - 300, s: Math.min(0.24, 1800 / MUNDO.h) }, 1.0, { ease: "power3.inOut", desenfoque: 6 });
  sfx("whoosh", tPregunta - 0.1);
  BL.forEach((k, j) => add(`tl.to("#ins-${k}", {scale:1.5, duration:0.25, ease:"back.out(2)", yoyo:true, repeat:1}, ${r3(tPregunta + 0.3 + j * 0.12)});`));
  html.push(`
<div class="bloque" id="fin" style="left:${ox}px; top:${oy}px"><div class="panel" id="pan-fin"></div>
  <div id="fin-com" class="tarjeta comentario">
    <div class="com-cab">${icono("message-circle", { size: 48, color: "#0b0d12" })} Comentarios</div>
    <div class="com-fila"><div class="avatar">TÚ</div><div class="com-input"><span id="fin-texto"></span><i id="fin-caret"></i></div>
      <div id="fin-enviar" class="enviar">${icono("send", { size: 44, color: "#fff" })}</div></div>
  </div>
  <div id="fin-perfil" class="tarjeta perfil">
    <div class="avatar grande">${icono("lightbulb", { size: 76, color: "#facc15", stroke: 2.6 })}</div>
    <div class="perfil-info"><b>El Rincón del Dato</b><span>@ElRinconDelDatoYT</span></div>
    <div id="fin-seguir" class="boton-seguir"><span id="fin-seg1">${icono("user-plus", { size: 44, color: "#fff" })} SEGUIR</span><span id="fin-seg2">${icono("check", { size: 44, color: "#04130a", stroke: 3 })} SIGUIENDO</span></div>
  </div>
  <div id="fin-campana" class="campana">${icono("bell", { size: 70, color: "#0b0d12" })}</div>
  <div id="fin-cursor" class="cursor">${icono("mouse-pointer-2", { size: 84, color: "#0b0d12", stroke: 2 })}</div>
  ${personajeEn("fin-pj", "pjFin", 790, 1010, 0.72, colorPj, true)}
</div>`);
  const tCom = P("comentarios");
  const tViaje = Math.min(tCom - 1.1, tPregunta + 1.6);
  camara(tViaje, { origen: ORIGEN.fin }, 0.9, { ease: "power3.inOut", desenfoque: 8 });
  sfx("whoosh", tViaje);
  add(`tl.to("#cam-luz${nSeg}", {strokeDashoffset:0, opacity:1, duration:0.8, ease:"power2.inOut"}, ${r3(tViaje)});`);
  add(`tl.to("#cam-base${nSeg}", {strokeDashoffset:0, opacity:1, duration:0.5}, ${r3(tPregunta)});`);
  add(`tl.fromTo("#pan-fin", {opacity:0, scale:0.92}, {opacity:1, scale:1, duration:0.6, ease:"power2.out"}, ${r3(tViaje + 0.35)});`);
  add(`tl.to(["#cam-luz${nSeg}","#cam-base${nSeg}"], {opacity:0.2, duration:0.4}, ${r3(tViaje + 0.9)});`);
  aparecer("#fin-com", tViaje + 0.5, { desde: "y:80" });
  const tIni = tCom - 0.45, tFin = Math.min(tCom + 0.75, P("olvide") - 0.2);
  add(`(function(){ const s = ${JSON.stringify(frase)}; const el = document.querySelector("#fin-texto"); const o = {n:0};
    tl.to(o, {n:s.length, duration:${r3(tFin - tIni)}, ease:"none", onUpdate:()=>{ el.textContent = s.slice(0, Math.round(o.n)); }}, ${r3(tIni)});
    tl.set(o, {n:0, onComplete:null}, 0); })();`);
  sfx("teclado", tIni);
  add(`tl.to("#fin-caret", {opacity:0, duration:0.01, yoyo:true, repeat:9, repeatDelay:0.25}, ${r3(tViaje + 0.6)});`);
  add(`tl.to("#fin-enviar", {scale:0.85, backgroundColor:"#16a34a", duration:0.08, yoyo:true, repeat:1}, ${r3(tFin + 0.05)});`);
  sfx("clic", tFin + 0.05);
  aparecer("#fin-perfil", P("olvide") - 0.1, { desde: "y:80" });
  correr("pjFin", "fin-pj", P("olvide") - 0.4, 520, 0.6);
  const tSeg = P("seguirme");
  add(`tl.fromTo("#fin-cursor", {opacity:0, x:300, y:300}, {opacity:1, x:0, y:0, duration:0.45, ease:"power2.out"}, ${r3(tSeg - 0.45)});`);
  add(`tl.to(["#fin-cursor","#fin-seguir"], {scale:0.88, duration:0.07, yoyo:true, repeat:1}, ${r3(tSeg)});`);
  sfx("clic", tSeg);
  add(`tl.to("#fin-seguir", {backgroundColor:"#22c55e", duration:0.2}, ${r3(tSeg + 0.05)});`);
  add(`tl.to("#fin-seg1", {opacity:0, y:-40, duration:0.18}, ${r3(tSeg + 0.05)});`);
  add(`tl.fromTo("#fin-seg2", {opacity:0, y:40}, {opacity:1, y:0, duration:0.25, ease:"back.out(2)"}, ${r3(tSeg + 0.1)});`);
  aparecer("#fin-campana", P("datos") - 0.1, { desde: "scale:0, rotation:-40", sonido: "notificacion" });
  add(`tl.to("#fin-campana", {rotation:16, duration:0.08, yoyo:true, repeat:9}, ${r3(P("datos") + 0.3)});`);
  pose("pjFin", tSeg + 0.1, { bI: 150, aI: -20, bD: -40, cejas: -6, boca: BOCA.abierta });
  add(`tl.to("#pjFin-brazoI", {rotation:120, svgOrigin:"59 190", duration:0.22, ease:"sine.inOut", yoyo:true, repeat:5}, ${r3(tSeg + 0.4)});`);
  add(`tl.to("#fin-cursor", {opacity:0, duration:0.3}, ${r3(tSeg + 0.6)});`);
  vidaPersonaje("pjFin", P("olvide") + 0.3, FIN, 17);
  flotar("#fin-com", tFin + 0.5, FIN, { amp: 6, per: 2.4 });
}

// ------------------------------------------------------------------ piezas de interfaz reutilizables
/** Calendario: cabecera roja con el mes y el número grande. */
export const calendario = (id, mes, num, { x, y, w = 300 } = {}) =>
  `<div id="${id}" class="tarjeta calendario" style="left:${x}px; top:${y}px; width:${w}px"><div class="cal-cabeza">${icono("calendar", { size: 40, color: "#fff" })} ${mes}</div><div class="cal-num">${num}</div></div>`;
/** Caja del juego GTA VI (dibujo propio, sin logotipos). */
export const cajaJuego = (id, { x, y, escala = 1 } = {}) =>
  `<div id="${id}" class="caja-juego" style="left:${x}px; top:${y}px; transform:scale(${escala})"><div class="caja-portada"><div class="caja-sol"></div><div class="caja-titulo">GTA<br>VI</div></div></div>`;
/** Cursor de ratón. */
export const cursor = (id, { x, y }) => `<div id="${id}" class="cursor" style="left:${x}px; top:${y}px">${icono("mouse-pointer-2", { size: 84, color: "#0b0d12", stroke: 2 })}</div>`;
export function clicCursor(id, t, { desdeX = 280, desdeY = 280 } = {}) {
  add(`tl.fromTo("#${id}", {opacity:0, x:${desdeX}, y:${desdeY}}, {opacity:1, x:0, y:0, duration:0.4, ease:"power2.out"}, ${r3(t - 0.45)});`);
  add(`tl.to("#${id}", {scale:0.85, duration:0.07, yoyo:true, repeat:1}, ${r3(t)});`);
  add(`tl.to("#${id}", {opacity:0, duration:0.25}, ${r3(t + 0.5)});`);
  sfx("clic", t);
}
/** Tarjeta de actualización (parche). */
export const tarjetaParche = (id, titulo, fecha, { x = 90, y = 600, w = 900 } = {}) =>
  `<div id="${id}" class="tarjeta parche" style="left:${x}px; top:${y}px; width:${w}px">
     <div class="parche-cab">${icono("download", { size: 54, color: "#fff" })}<div><b>${titulo}</b><span>${fecha}</span></div></div>
     <div class="parche-barra"><i id="${id}-prog"></i></div></div>`;
/** Bolsa de botín dibujada (saco con $). */
export const bolsa = (id, { x, y, escala = 1 } = {}) => `<div id="${id}" class="bolsa" style="left:${x}px; top:${y}px; transform:scale(${escala})">
<svg viewBox="0 0 260 280" width="260" height="280" overflow="visible">
  <path d="M86 70 C70 40 100 20 130 34 C160 20 190 40 174 70 Z" fill="#a16207" stroke="#141821" stroke-width="7" stroke-linejoin="round"/>
  <path d="M80 72 L180 72 L176 92 L84 92 Z" fill="#713f12" stroke="#141821" stroke-width="7" stroke-linejoin="round"/>
  <path d="M84 92 C20 130 18 262 130 266 C242 262 240 130 176 92 Z" fill="#ca8a04" stroke="#141821" stroke-width="7" stroke-linejoin="round"/>
  <path d="M190 120 C224 160 222 230 170 252" stroke="rgba(0,0,0,.18)" stroke-width="16" fill="none" stroke-linecap="round"/>
  <text x="130" y="212" text-anchor="middle" font-family="InterG" font-weight="900" font-size="104" fill="#141821">$</text>
</svg></div>`;

// ------------------------------------------------------------------ CSS base
const CSS_BASE = `
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-800-normal.woff2") format("woff2"); font-weight:800; }
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-900-normal.woff2") format("woff2"); font-weight:900; }
#root { position:absolute; inset:0; overflow:hidden; background:#07090d; font-family:"InterG", Inter, sans-serif; font-weight:800; color:#fff; }
#fondo { position:absolute; left:-1200px; top:-1200px; width:3480px; transform-origin:0 0;
  background-image: linear-gradient(rgba(255,255,255,.055) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.055) 2px, transparent 2px);
  background-size: 90px 90px; }
.punto { position:absolute; border-radius:50%; background:#7dd3fc; }
#brillo { position:absolute; left:-200px; right:-200px; bottom:-520px; height:1100px; border-radius:50%;
  background: radial-gradient(closest-side, rgba(34,197,94,.30), rgba(56,189,248,.12) 55%, transparent 100%); }
#cam { position:absolute; left:0; top:0; transform-origin:0 0; }
#camino { position:absolute; left:0; top:0; }
.bloque { position:absolute; width:1080px; height:1920px; }
.panel { position:absolute; left:50px; top:390px; width:980px; height:1130px; border-radius:48px; background:rgba(10,12,18,.95); border:3px solid rgba(255,255,255,.08); opacity:0; }
.insignia { z-index:4; position:absolute; width:130px; height:130px; border-radius:50%; color:#04130a; display:flex; align-items:center; justify-content:center; font-size:76px; font-weight:900; opacity:0; box-shadow:0 0 0 12px rgba(34,197,94,.25); }
.titulo-bloque { z-index:3; position:absolute; font-size:70px; font-weight:900; letter-spacing:-1px; white-space:nowrap; opacity:0; }
.rod-col { display:inline-block; overflow:hidden; vertical-align:top; line-height:1; }
.rod-tira { display:flex; flex-direction:column; }
.rod-tira span { display:block; }
.rod-sep { display:inline-block; vertical-align:top; }
.tarjeta { position:absolute; background:#fff; color:#0b0d12; border-radius:34px; box-shadow:0 30px 60px rgba(0,0,0,.45); }
.chip { position:absolute; height:80px; border-radius:40px; background:#fff; color:#0b0d12; display:flex; align-items:center; justify-content:center; gap:12px; font-size:46px; padding:0 30px; white-space:nowrap; opacity:0; }
.chip.verde { background:#22c55e; color:#04130a; } .chip.rojo { background:#ef4444; color:#fff; } .chip.oscuro { background:#0b0d12; color:#fff; border:3px solid rgba(255,255,255,.2); }
.calendario { width:300px; height:330px; overflow:hidden; text-align:center; opacity:0; }
.cal-cabeza { background:#ef4444; color:#fff; height:84px; display:flex; align-items:center; justify-content:center; gap:10px; font-size:46px; font-weight:900; }
.cal-num { font-size:170px; font-weight:900; line-height:1.3; }
.caja-juego { position:absolute; width:320px; height:420px; border-radius:26px; background:#fff; padding:14px; box-shadow:0 30px 60px rgba(0,0,0,.45); opacity:0; }
.caja-portada { position:relative; width:100%; height:100%; border-radius:16px; overflow:hidden; background: linear-gradient(160deg, #ff4fa3 0%, #ff8a3d 45%, #5b2bff 100%); }
.caja-sol { position:absolute; left:50%; top:62%; width:220px; height:220px; margin:-110px 0 0 -110px; border-radius:50%; background:rgba(255,236,160,.75); }
.caja-titulo { position:absolute; left:0; right:0; top:40px; text-align:center; font-size:96px; line-height:.95; font-weight:900; color:#1a0b3d; }
.pj-wrap { position:absolute; width:220px; height:480px; }
.pj-esc { position:absolute; width:220px; height:480px; transform-origin:50% 100%; }
.cursor { position:absolute; opacity:0; filter:drop-shadow(0 6px 10px rgba(0,0,0,.5)); z-index:8; }
.cursor svg { fill:#fff; }
.sello { position:absolute; padding:20px 34px; border:12px solid #ef4444; border-radius:26px; background:rgba(255,255,255,.96); color:#ef4444; text-align:center; font-size:76px; font-weight:900; line-height:1; opacity:0; z-index:6; white-space:nowrap; }
.sello.verde { border-color:#22c55e; color:#16a34a; }
.sello small { display:block; font-size:46px; margin-top:10px; color:#0b0d12; }
.notif { position:absolute; left:110px; width:860px; min-height:150px; border-radius:30px; background:#ef4444; color:#fff; display:flex; align-items:center; gap:26px; padding:20px 34px;
  font-size:58px; font-weight:900; line-height:1.05; box-shadow:0 24px 50px rgba(0,0,0,.5); opacity:0; z-index:7; }
.notif small { display:block; font-size:46px; font-weight:800; opacity:.92; }
.notif.verde { background:#22c55e; color:#04130a; }
.parche { opacity:0; padding:30px 34px; }
.parche-cab { display:flex; align-items:center; gap:24px; }
.parche-cab svg { background:#0b0d12; border-radius:24px; padding:18px; box-sizing:content-box; }
.parche-cab b { display:block; font-size:56px; font-weight:900; }
.parche-cab span { display:block; font-size:46px; color:#6b7280; }
.parche-barra { margin-top:28px; height:26px; border-radius:13px; background:#e5e7eb; overflow:hidden; }
.parche-barra i { display:block; width:100%; height:100%; background:#22c55e; transform-origin:0 50%; transform:scaleX(0); }
.bolsa { position:absolute; width:260px; height:280px; opacity:0; transform-origin:50% 100%; }
.grande-num { position:absolute; left:0; width:1080px; text-align:center; font-weight:900; white-space:nowrap; opacity:0; }
.comentario { left:90px; top:520px; width:900px; height:300px; opacity:0; padding:30px; }
.com-cab { display:flex; align-items:center; gap:16px; font-size:50px; font-weight:900; }
.com-fila { display:flex; align-items:center; gap:20px; margin-top:34px; }
.avatar { width:100px; height:100px; border-radius:50%; background:#22c55e; color:#04130a; display:flex; align-items:center; justify-content:center; font-size:40px; font-weight:900; flex:none; }
.avatar.grande { width:150px; height:150px; background:#0b0d12; box-shadow:inset 0 0 0 10px #22c55e; }
.com-input { flex:1; height:100px; border-radius:50px; background:#f1f5f9; display:flex; align-items:center; padding:0 26px; font-size:46px; font-weight:800; white-space:nowrap; overflow:hidden; }
#fin-caret { display:inline-block; width:5px; height:56px; background:#0b0d12; margin-left:4px; }
.enviar { width:100px; height:100px; border-radius:50%; background:#0b0d12; display:flex; align-items:center; justify-content:center; flex:none; }
.perfil { left:90px; top:880px; width:660px; height:480px; opacity:0; padding:34px; display:flex; flex-direction:column; align-items:center; gap:16px; }
.perfil-info { text-align:center; font-size:58px; font-weight:900; }
.perfil-info span { display:block; font-size:46px; color:#6b7280; font-weight:800; }
.boton-seguir { position:relative; width:560px; height:110px; border-radius:26px; background:#ef4444; overflow:hidden; }
.boton-seguir span { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:14px; font-size:56px; font-weight:900; color:#fff; }
#fin-seg2 { color:#04130a; opacity:0; }
.campana { position:absolute; left:600px; top:830px; width:130px; height:130px; border-radius:50%; background:#facc15; display:flex; align-items:center; justify-content:center; opacity:0; z-index:5; }
#fin-cursor { left:470px; top:1190px; }
`;

// ------------------------------------------------------------------ escribir el proyecto
export function escribir({ css = "", clave = [], rojas = [], idioma = "es" }) {
  const V = path.join(EP, "video");
  // fondo: rejilla con paralaje y puntos que flotan
  const rnd = rng(42); let puntos = "";
  for (let i = 0; i < 110; i++) puntos += `<div class="punto" id="pt${i}" style="left:${Math.round(rnd() * 3400 - 400)}px; top:${Math.round(rnd() * (MUNDO.h * 0.3 + 2400) - 400)}px; width:${6 + Math.round(rnd() * 8)}px; height:${6 + Math.round(rnd() * 8)}px; opacity:${(0.15 + rnd() * 0.35).toFixed(2)}"></div>`;
  { const r = rng(9); for (let i = 0; i < 110; i++) flotar(`#pt${i}`, 0, FIN, { amp: 20 + Math.round(r() * 40), per: 3 + r() * 3 }); }
  const mundo = `<template>
<style>${CSS_BASE}
#fondo { height:${Math.round(MUNDO.h * 0.3 + 2400)}px; }
#cam { width:${MUNDO.w}px; height:${MUNDO.h}px; }
${css}</style>
<div id="root" data-composition-id="mundo" data-width="1080" data-height="1920">
  <div id="fondo" data-layout-ignore>${puntos}</div>
  <div id="brillo" data-layout-ignore></div>
  <div id="cam" data-layout-allow-overflow>
    ${html.join("\n")}
  </div>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  gsap.set("#cam", { x: ${-ORIGEN.gancho[0]}, y: ${-ORIGEN.gancho[1]}, scale: 1 });
  gsap.set("#fondo", { x: ${-ORIGEN.gancho[0] * 0.3}, y: ${-ORIGEN.gancho[1] * 0.3} });
  ${js.join("\n  ")}
  tl.to({}, { duration: ${r3(FIN)} }, 0);
  window.__timelines["mundo"] = tl;
</script>
</template>`;
  fs.writeFileSync(path.join(V, "compositions/mundo.html"), mundo);

  // subtítulos palabra a palabra: grupos de hasta 3 palabras / 18 caracteres; palabras clave en verde o rojo
  const CLAVE = new Set([...clave, "comentarios", "seguirme", "curiosos"].map(norm));
  const ROJAS = new Set(rojas.map(norm));
  const grupos = [];
  {
    let g = [];
    palabras.forEach((w, i) => {
      if (w.start >= FIN) return;
      g.push(w);
      const sig = palabras[i + 1];
      const largo = g.map((x) => x.text).join(" ").length;
      const corte = /[.,?!:]$/.test(w.text) || g.length >= 3 || !sig || sig.start - w.end > 0.15 || largo + 1 + sig.text.length > 18;
      if (corte) { grupos.push(g); g = []; }
    });
    if (g.length) grupos.push(g);
  }
  const subHtml = [], subJs = [];
  grupos.forEach((g, gi) => {
    const ini = Math.max(0.1, g[0].start - 0.06);
    const sigIni = grupos[gi + 1] ? Math.max(0.1, grupos[gi + 1][0].start - 0.06) : FIN;
    const fin = Math.min(sigIni, g[g.length - 1].end + 0.6, FIN);
    const spans = g.map((w, wi) => {
      const k = norm(w.text).replace(/^¿/, "");
      const cls = CLAVE.has(k) || ROJAS.has(k) ? (ROJAS.has(k) ? "w clave roja" : "w clave") : "w";
      return `<span class="${cls}" id="s${gi}w${wi}">${w.text.replace(/[.,:]$/, "")}</span>`;
    }).join(" ");
    subHtml.push(`<div class="grupo" id="s${gi}">${spans}</div>`);
    subJs.push(`tl.fromTo("#s${gi}", {opacity:0, scale:0.86, y:14}, {opacity:1, scale:1, y:0, duration:0.14, ease:"back.out(2)"}, ${r3(ini)});`);
    g.forEach((w, wi) => {
      subJs.push(`tl.fromTo("#s${gi}w${wi}", {opacity:0.45}, {opacity:1, duration:0.08}, ${r3(w.start)});`);
      const k = norm(w.text);
      if (CLAVE.has(k) || ROJAS.has(k)) subJs.push(`tl.fromTo("#s${gi}w${wi}", {scale:0.8}, {scale:1, duration:0.2, ease:"back.out(3)"}, ${r3(w.start)});`);
    });
    subJs.push(`tl.to("#s${gi}", {opacity:0, duration:0.08, ease:"power2.in"}, ${r3(fin - 0.08)});`);
    subJs.push(`tl.set("#s${gi}", {opacity:0, visibility:"hidden"}, ${r3(fin)});`);
  });
  const subtitulos = `<template>
<style>
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-900-normal.woff2") format("woff2"); font-weight:900; }
#root { position:absolute; inset:0; pointer-events:none; }
.grupo { position:absolute; left:0; width:1080px; top:250px; text-align:center; font-family:"InterG", Inter, sans-serif; font-weight:900; font-size:72px; line-height:1.15;
  color:#fff; opacity:0; text-shadow:0 5px 0 rgba(0,0,0,.55), 0 0 18px rgba(0,0,0,.6); padding:0 70px; box-sizing:border-box; }
.w { display:inline-block; }
.clave { background:#22c55e; color:#04130a; text-shadow:none; padding:0 16px; border-radius:14px; }
.clave.roja { background:#ef4444; color:#fff; }
</style>
<div id="root" data-composition-id="subtitulos" data-width="1080" data-height="1920">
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
<html lang="${idioma}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="assets/js/gsap.min.js"></script>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  html, body { width:1080px; height:1920px; overflow:hidden; background:#07090d; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${r3(FIN)}" data-width="1080" data-height="1920">
  <div id="mundo" data-composition-id="mundo" data-composition-src="compositions/mundo.html" data-start="0" data-duration="${r3(FIN)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
  ${CON_SUBS ? `<div id="subtitulos" data-composition-id="subtitulos" data-composition-src="compositions/subtitulos.html" data-start="0" data-duration="${r3(FIN)}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920"></div>` : ""}
  <audio id="voz" class="clip" src="assets/voz.wav" data-start="0" data-duration="${r3(FIN)}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
  window.__timelines["main"] = gsap.timeline({ paused: true });
</script>
</body>
</html>`;
  fs.writeFileSync(path.join(V, "index.html"), index);
  fs.writeFileSync(path.join(V, "sonidos.json"), JSON.stringify(SONIDOS.filter((s) => s.t < FIN), null, 1));
  console.log(`OK · ${path.basename(EP)} · duración ${FIN}s · ${js.length} tweens · ${grupos.length} grupos de subtítulos · ${SONIDOS.length} sonidos`);
}
