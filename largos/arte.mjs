// Piezas de los vídeos largos (1920×1080) de «El Rincón del Dato»: datos curiosos de GTA 6.
// Escenas a pantalla completa dibujadas por nosotros (sin arte ni logos de Rockstar), el muñeco del canal
// narrando abajo a la derecha, tarjeta «DETALLE #N» al empezar cada dato y subtítulos grandes abajo.
import fs from "node:fs";
import path from "node:path";
import * as T from "../scripts/terror.mjs";
export { T };
export const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido, frase, icono, rng } = T;
export const MASCOTA = { camiseta: "#22c55e", pantalon: "#1e3a8a", pelo: "#3b2416", gorra: "#0f172a" };
export const W = 1920, H = 1080;
/** Texto según idioma (IDIOMA=en en el entorno o process.env puesto por escenas.mjs antes de generar). */
export const L = (es, en) => (process.env.IDIOMA === "en" ? en : es);
let DIR = null;

let ES = null; // versión inglesa: frases del guion español, en paralelo 1:1 con las inglesas
export function iniciar(dir, correcciones = {}) {
  DIR = dir;
  T.iniciarTerror(dir, { estilo: "largo", ancho: W, alto: H, correcciones });
  if (process.env.IDIOMA === "en" || process.env.MASCOTA3D === "1") {
    // Fact Nook: la mascota del canal es la 3D del logo; en las escenas actúa un personaje genérico
    fs.mkdirSync(path.join(dir, "video", "assets"), { recursive: true });
    for (const k of [1, 2, 3]) fs.copyFileSync(new URL(`./boca3d-${k}.png`, import.meta.url), path.join(dir, "video", "assets", `boca3d-${k}.png`));
    fs.copyFileSync(new URL("./mascota3d.png", import.meta.url), path.join(dir, "video", "assets", "mascota3d.png"));
    Object.assign(MASCOTA, { camiseta: "#3b82f6", pantalon: "#334155", pelo: "#1f2937" }); delete MASCOTA.gorra;
  }
  if (process.env.IDIOMA === "en" && process.env.ES_DIR) {
    ES = JSON.parse(fs.readFileSync(path.join(process.env.ES_DIR, "segmentos.json"), "utf8"));
    const en = T.segs("narrador");
    if (ES.length !== en.length) throw new Error(`guion inglés: ${en.length} frases, el español tiene ${ES.length}`);
  }
  return T.fin();
}
const normEs = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
/** Frase que contiene `sub` (n-ésima). En la versión inglesa `sub` sigue siendo español y se toma la frase inglesa paralela. */
function fr(sub, n) {
  if (!ES) return T.frase(sub, n);
  const k = normEs(sub);
  const idx = ES.map((x, i) => (normEs(x.texto).includes(k) ? i : -1)).filter((i) => i >= 0);
  if (idx[n - 1] === undefined) throw new Error(`frase: no encuentro «${sub}» (${n})`);
  return T.segs("narrador")[idx[n - 1]];
}
export const S = (sub, n = 1) => fr(sub, n).ini;
export const Sf = (sub, n = 1) => fr(sub, n).fin;

// ------------------------------------------------------------------ presentador (abajo a la derecha)
const EN3D = () => process.env.IDIOMA === "en" || process.env.MASCOTA3D === "1";
const IMG3D = (id, estilo) => `<div id="${id}" style="position:absolute; ${estilo}; aspect-ratio:1/1">${[1, 2, 3].map((k) => `<img id="${id}-b${k}" src="assets/boca3d-${k}.png" style="position:absolute; left:0; top:0; width:100%;${k === 3 ? "" : " opacity:0"}">`).join("")}</div>`;
/** Mueve la boca de una cara 3D (IMG3D) al ritmo de la voz del narrador entre t0 y t1. */
function bocaVoz(id, t0, t1) {
  const N = T.segs("narrador").filter((x) => x.fin > t0 && x.ini < t1);
  const env = envolvente(15), dentro = (t) => N.some((x) => t >= x.ini - 0.02 && t <= x.fin + 0.05);
  let actual = 3, ult = -1;
  for (let i = 0; i < env.length; i++) {
    const t = i / 15; if (t < t0 || t > t1 - 0.3) continue;
    const v = dentro(t) ? env[i] : 0;
    const nivel = v < 0.18 ? 1 : v < 0.55 ? 2 : 3;
    if (nivel !== actual && t - ult >= 0.06) {
      add([1, 2, 3].map((k) => `tl.set("#${id}-b${k}", {opacity:${nivel === k ? 1 : 0}}, ${r3(t)});`).join(" "));
      actual = nivel; ult = t;
    }
  }
  add([1, 2, 3].map((k) => `tl.set("#${id}-b${k}", {opacity:${k === 3 ? 1 : 0}}, ${r3(t1 - 0.25)});`).join(" "));
}
/** Volumen de la voz cada 1/15 s (0..1), leído de voz.wav (PCM 16 bits). */
function envolvente(hz = 15) {
  const f = path.join(DIR, "voz.wav");
  if (!fs.existsSync(f)) return [];
  const b = fs.readFileSync(f);
  let o = 12, sr = 24000, ch = 1, datos = null;
  while (o < b.length - 8) {
    const id = b.toString("ascii", o, o + 4), n = b.readUInt32LE(o + 4);
    if (id === "fmt ") { ch = b.readUInt16LE(o + 10); sr = b.readUInt32LE(o + 12); }
    if (id === "data") { datos = b.subarray(o + 8, o + 8 + n); break; }
    o += 8 + n + (n % 2);
  }
  if (!datos) return [];
  const paso = Math.round(sr / hz) * ch * 2, out = [];
  for (let i = 0; i + paso <= datos.length; i += paso) {
    let s = 0; for (let j = i; j < i + paso; j += 2 * ch) { const v = datos.readInt16LE(j) / 32768; s += v * v; }
    out.push(Math.sqrt(s / (paso / (2 * ch))));
  }
  const ord = [...out].filter((x) => x > 0.01).sort((a, b) => a - b), p90 = ord[Math.floor(ord.length * 0.9)] || 0.1;
  return out.map((x) => Math.min(1, x / p90));
}
function presentador3d(t0, t1, N) {
  T.CAPAS.push(`<div id="pres" data-layout-ignore>
    <div class="pres-fondo"><i class="pres-luz"></i>${IMG3D("pres3d", "left:-52px; top:38px; width:380px; transform-origin:50% 90%")}</div>
    <div class="pres-nombre">${L("EL RINCÓN DEL DATO", "FACT NOOK")}</div>
  </div>`);
  add(`tl.fromTo("#pres", {opacity:0, y:120}, {opacity:1, y:0, duration:0.4, ease:"back.out(1.8)", immediateRender:false}, ${r3(t0)});`);
  // respiración continua
  add(`tl.fromTo("#pres3d", {scale:1}, {scale:1.025, duration:1.6, yoyo:true, repeat:${Math.max(1, Math.floor((t1 - t0) / 1.6))}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  // al empezar cada frase: un pequeño gesto (inclinarse a un lado u otro y botar), como si hablara
  N.forEach((x, k) => {
    const r = [3, -3, 2, -2, 0][k % 5], pregunta = /[¿?]/.test(x.texto);
    add(`tl.to("#pres3d", {rotation:${pregunta ? 6 : r}, x:${pregunta ? 6 : r * 2}, duration:0.25, ease:"power2.out"}, ${r3(x.ini + 0.02)});`);
    add(`tl.fromTo("#pres", {y:0}, {y:-10, duration:0.12, yoyo:true, repeat:1, ease:"power1.out", immediateRender:false}, ${r3(x.ini + 0.05)});`);
  });
  // boca sincronizada con la voz: 1 = casi cerrada, 2 = media, 3 = abierta
  bocaVoz("pres3d", t0, t1);
  add(`tl.to("#pres", {opacity:0, y:140, duration:0.25, ease:"power2.in"}, ${r3(t1 - 0.25)});`);
}
export function presentador(t0, t1) {
  const N = T.segs("narrador").filter((x) => x.ini >= t0 - 0.05 && x.ini < t1);
  if (EN3D()) return presentador3d(t0, t1, N);
  T.CAPAS.push(`<div id="pres" data-layout-ignore>
    <div class="pres-fondo"><i class="pres-luz"></i><div class="pres-escala">${T.pj("pres-pj", "pjp", 0, 0, 1, MASCOTA)}</div></div>
    <div class="pres-nombre">${L("EL RINCÓN DEL DATO", "FACT NOOK")}</div>
  </div>`);
  add(`tl.fromTo("#pres", {opacity:0, y:120}, {opacity:1, y:0, duration:0.4, ease:"back.out(1.8)", immediateRender:false}, ${r3(t0)});`);
  T.voz("pjp", "narrador", t0, t1, { cerrada: BOCA.sonrisa });
  const GESTOS = [{ bD: -150, aD: -40 }, { bI: 35, bD: -35, aI: -75, aD: 75 }, { bD: -95, aD: -25 }, { bI: 60, bD: -60, aI: -40, aD: 40 }, { bI: -95, aI: 25 }];
  N.forEach((x, k) => {
    const g = GESTOS[k % GESTOS.length], pregunta = /[¿?]/.test(x.texto);
    pose("pjp", x.ini + 0.05, { ...g, cejas: pregunta ? 7 : 0, dur: 0.25 });
    add(`tl.fromTo("#pres", {y:0}, {y:-10, duration:0.12, yoyo:true, repeat:1, ease:"power1.out", immediateRender:false}, ${r3(x.ini + 0.05)});`);
    if (x.fin - x.ini > 1.6) pose("pjp", x.fin - 0.35, { bI: 0, bD: 0, aI: 0, aD: 0, cejas: 0, dur: 0.3 });
  });
  vidaPersonaje("pjp", t0 + 0.5, t1, 11);
  add(`tl.to("#pres", {opacity:0, y:140, duration:0.25, ease:"power2.in"}, ${r3(t1 - 0.25)});`);
}

// ------------------------------------------------------------------ marcador «DETALLE N/total» + barra de progreso
const MARCAS = [];
export function marcador(n, total, titulo, t0, t1) {
  const k = MARCAS.length; MARCAS.push(n);
  T.CAPAS.push(`<div class="marca" id="marca${k}" data-layout-ignore><b>#${n}</b><span>${titulo}</span></div>`);
  add(`tl.fromTo("#marca${k}", {opacity:0, x:-40}, {opacity:1, x:0, duration:0.3, ease:"back.out(2)", immediateRender:false}, ${r3(t0)});`);
  add(`tl.to("#marca${k}", {opacity:0, x:-40, duration:0.2}, ${r3(t1 - 0.2)});`);
  add(`tl.to("#prog i", {width:"${((n / total) * 100).toFixed(1)}%", duration:0.5, ease:"power2.out"}, ${r3(t0)});`);
}

/** Tarjeta grande de un detalle: número gigante + título. Escena propia; dura de t0 a t1. */
export function tarjeta(n, titulo, t0, { color = "#facc15", icono: ic = "sparkles" } = {}) {
  const id = `tit${n}`;
  T.escena(id, `<div class="tit-rayos"></div>
    <div class="tit-num" id="${id}-n">#${n}</div>
    <div class="tit-txt" id="${id}-t">${titulo}</div>
    <div class="tit-ic" id="${id}-i">${icono(ic, { size: 150, color: "#0a0a0a", stroke: 2.4 })}</div>`, { fondo: color });
  T.cortar(id, t0, { tipo: "seco" });
  add(`tl.fromTo("#${id}-n", {scale:3, opacity:0, rotation:-12}, {scale:1, opacity:1, rotation:-4, duration:0.3, ease:"power4.out", immediateRender:false}, ${r3(t0 + 0.02)});`);
  add(`tl.fromTo("#${id}-t", {y:80, opacity:0}, {y:0, opacity:1, duration:0.3, ease:"back.out(2)", immediateRender:false}, ${r3(t0 + 0.25)});`);
  add(`tl.fromTo("#${id}-i", {scale:0, rotation:-90}, {scale:1, rotation:0, duration:0.4, ease:"back.out(2.4)", immediateRender:false}, ${r3(t0 + 0.35)});`);
  add(`tl.fromTo("#${id} .tit-rayos", {rotation:0}, {rotation:40, duration:3, ease:"none", immediateRender:false}, ${r3(t0)});`);
  sfx("golpe", t0 + 0.05); sfx("whoosh", t0 + 0.25);
}

// ------------------------------------------------------------------ fondos
export const cielo = (a = "#7dd3fc", b = "#e0f2fe") => `<div class="cielo" style="background:linear-gradient(180deg, ${a}, ${b})"></div>`;
export const suelo = (top = 760, color = "#334155", { linea = true, cesped = null } = {}) =>
  `<div class="suelo" style="top:${top}px; background:${color}">${linea ? `<i class="linea-c"></i>` : ""}</div>${cesped ? `<div class="cesped" style="top:${top - 26}px; background:${cesped}"></div>` : ""}`;
export const sol = (x, y, d = 160) => `<div class="sol" style="left:${x}px; top:${y}px; width:${d}px; height:${d}px"></div>`;
export const nube = (id, x, y, s = 1, color = "#fff") =>
  `<div class="nube" id="${id}" style="left:${x}px; top:${y}px; transform:scale(${s}); --c:${color}"><i></i><i></i><i></i><i></i></div>`;
export function edificios(semilla = 3, { top = 380, alto = 380, color = "#1e293b", luces = "#fde68a", n = 14 } = {}) {
  const r = rng(semilla); let x = 0, out = "";
  while (x < W) {
    const w = 90 + Math.round(r() * 110), h = Math.round(alto * (0.45 + r() * 0.55));
    let v = "";
    for (let yy = 20; yy < h - 30; yy += 46) for (let xx = 16; xx < w - 30; xx += 34) if (r() > 0.45) v += `<i style="left:${xx}px; top:${yy}px; background:${luces}"></i>`;
    out += `<div class="edif" style="left:${x}px; top:${top + alto - h}px; width:${w}px; height:${h}px; background:${color}">${v}</div>`;
    x += w + 6;
  }
  return `<div class="ciudad">${out}</div>`;
}
export function estrellas(n = 160, semilla = 7, { alto = 700 } = {}) {
  const r = rng(semilla);
  return `<div class="estrellas">${Array.from({ length: n }, (_, k) => {
    const s = 2 + Math.round(r() * 4);
    return `<i class="est" style="left:${Math.round(r() * W)}px; top:${Math.round(r() * alto)}px; width:${s}px; height:${s}px; opacity:${(0.35 + r() * 0.65).toFixed(2)}"></i>`;
  }).join("")}</div>`;
}
export const agua = (top = 700, color = "#0ea5e9") => `<div class="agua" style="top:${top}px; background:linear-gradient(180deg, ${color}, #075985)"><i class="ola"></i></div>`;
export const arena = (top = 760) => `<div class="suelo" style="top:${top}px; background:linear-gradient(180deg,#fcd34d,#d97706)"></div>`;

// ------------------------------------------------------------------ vehículos (SVG, mirando a la derecha)
const rueda = (id, cx, cy, r = 34) => `<g id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#111827" stroke="#0a0a0a" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${r * 0.45}" fill="#9ca3af"/><rect x="${cx - 3}" y="${cy - r * 0.42}" width="6" height="${r * 0.84}" fill="#4b5563"/><rect x="${cx - r * 0.42}" y="${cy - 3}" width="${r * 0.84}" height="6" fill="#4b5563"/></g>`;
/** Coche turismo. Partes: -chapa -ven -capo -golpes -barro -r1 -r2 (centros 95,128 y 325,128). */
export const coche = (id, { x = 0, y = 0, w = 420, color = "#ef4444", espejo = false } = {}) =>
  `<svg class="veh" id="${id}" viewBox="0 0 420 170" style="left:${x}px; top:${y}px; width:${w}px;${espejo ? " transform:scaleX(-1)" : ""}">
    <g id="${id}-cuerpo">
      <path id="${id}-chapa" d="M18 128 L18 92 Q20 74 40 72 L112 66 L150 24 Q158 16 172 16 L278 16 Q292 16 302 26 L338 66 L384 72 Q404 76 404 96 L404 128 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
      <path id="${id}-ven" d="M158 32 Q164 26 176 26 L272 26 Q282 26 290 34 L320 66 L132 66 Z" fill="#bae6fd" stroke="#0a0a0a" stroke-width="5" stroke-linejoin="round"/>
      <line x1="226" y1="26" x2="226" y2="66" stroke="#0a0a0a" stroke-width="6"/>
      <path id="${id}-capo" d="M338 66 L384 72 Q404 76 404 96 L404 128 L340 128 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
      <rect x="392" y="84" width="14" height="14" rx="3" fill="#fde68a" stroke="#0a0a0a" stroke-width="3"/>
      <rect x="14" y="84" width="12" height="14" rx="3" fill="#f87171" stroke="#0a0a0a" stroke-width="3"/>
      <rect x="236" y="80" width="26" height="6" rx="3" fill="#0a0a0a" opacity=".6"/><rect x="150" y="80" width="26" height="6" rx="3" fill="#0a0a0a" opacity=".6"/>
      <g id="${id}-golpes" opacity="0" fill="none" stroke="#0a0a0a" stroke-width="5" stroke-linecap="round">
        <path d="M352 80 L366 92 L356 104 L374 118"/><path d="M380 78 L372 96 L390 108"/><path d="M190 18 Q205 34 222 18"/><path d="M240 18 Q256 32 272 18"/>
        <circle cx="200" cy="100" r="14" fill="rgba(0,0,0,.18)" stroke="none"/><circle cx="300" cy="96" r="18" fill="rgba(0,0,0,.18)" stroke="none"/><circle cx="90" cy="96" r="12" fill="rgba(0,0,0,.18)" stroke="none"/>
      </g>
      <g id="${id}-barro" opacity="0" fill="#78350f">
        <ellipse cx="80" cy="112" rx="50" ry="16"/><ellipse cx="190" cy="118" rx="70" ry="12"/><ellipse cx="320" cy="112" rx="60" ry="16"/><circle cx="130" cy="92" r="10"/><circle cx="260" cy="98" r="12"/><circle cx="370" cy="96" r="9"/><circle cx="60" cy="86" r="8"/><ellipse cx="240" cy="80" rx="22" ry="7"/>
      </g>
    </g>
    ${rueda(`${id}-r1`, 95, 128)}${rueda(`${id}-r2`, 325, 128)}
  </svg>`;
/** Camioneta con caja abierta. Partes: -chapa -ven -caja(abierta, 18..200) -r1 -r2 (85,128 / 330,128). */
export const camioneta = (id, { x = 0, y = 0, w = 460, color = "#3b82f6" } = {}) =>
  `<svg class="veh" id="${id}" viewBox="0 0 440 170" style="left:${x}px; top:${y}px; width:${w}px">
    <g id="${id}-cuerpo">
      <path d="M16 128 L16 64 L26 64 L26 70 L200 70 L200 64 L212 64 L212 128 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
      <path id="${id}-chapa" d="M206 128 L206 22 Q206 12 218 12 L300 12 Q312 12 320 22 L356 68 L404 74 Q422 78 422 96 L422 128 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
      <path id="${id}-ven" d="M222 24 L298 24 Q306 24 312 32 L340 68 L222 68 Z" fill="#bae6fd" stroke="#0a0a0a" stroke-width="5" stroke-linejoin="round"/>
      <rect x="410" y="84" width="14" height="14" rx="3" fill="#fde68a" stroke="#0a0a0a" stroke-width="3"/>
    </g>
    ${rueda(`${id}-r1`, 85, 128)}${rueda(`${id}-r2`, 340, 128)}
  </svg>`;
/** Camión plataforma con carga atada. Partes: -carga (tablones -p1..-p6), cuerdas -c1 -c2 -c3, cabina, ruedas -r1 -r2 -r3. */
export const camionCarga = (id, { x = 0, y = 0, w = 760, color = "#f59e0b" } = {}) => {
  const tab = [0, 1, 2, 3, 4, 5].map((k) => `<rect id="${id}-p${k + 1}" x="${40 + (k % 3) * 150}" y="${96 - Math.floor(k / 3) * 40}" width="146" height="38" rx="4" fill="${k % 2 ? "#b45309" : "#d97706"}" stroke="#0a0a0a" stroke-width="5"/>`).join("");
  return `<svg class="veh" id="${id}" viewBox="0 0 760 200" style="left:${x}px; top:${y}px; width:${w}px">
    <rect x="20" y="136" width="520" height="22" fill="#374151" stroke="#0a0a0a" stroke-width="6"/>
    <g id="${id}-carga">${tab}</g>
    <g stroke="#f8fafc" stroke-width="7" stroke-linecap="round">
      <line id="${id}-c1" x1="90" y1="50" x2="90" y2="140"/><line id="${id}-c2" x1="265" y1="50" x2="265" y2="140"/><line id="${id}-c3" x1="440" y1="50" x2="440" y2="140"/>
    </g>
    <path d="M550 158 L550 40 Q550 28 562 28 L650 28 Q664 28 672 40 L716 98 L736 104 Q748 108 748 124 L748 158 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M568 44 L646 44 Q654 44 660 52 L694 98 L568 98 Z" fill="#bae6fd" stroke="#0a0a0a" stroke-width="5" stroke-linejoin="round"/>
    ${rueda(`${id}-r1`, 110, 166, 30)}${rueda(`${id}-r2`, 420, 166, 30)}${rueda(`${id}-r3`, 660, 166, 30)}
  </svg>`;
};
/** Moto con piloto simple. */
export const moto = (id, { x = 0, y = 0, w = 300, color = "#22c55e" } = {}) =>
  `<svg class="veh" id="${id}" viewBox="0 0 300 180" style="left:${x}px; top:${y}px; width:${w}px">
    ${rueda(`${id}-r1`, 60, 140, 34)}${rueda(`${id}-r2`, 240, 140, 34)}
    <path d="M60 140 L120 96 L200 96 L240 140" fill="none" stroke="#0a0a0a" stroke-width="10" stroke-linecap="round"/>
    <path d="M110 92 Q150 62 206 82 L214 100 L112 104 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M206 82 L232 50" stroke="#0a0a0a" stroke-width="8" stroke-linecap="round"/>
  </svg>`;
/** Avión de pasajeros de lado. */
export const avion = (id, { x = 0, y = 0, w = 640 } = {}) =>
  `<svg class="veh" id="${id}" viewBox="0 0 640 220" style="left:${x}px; top:${y}px; width:${w}px">
    <path d="M70 70 L30 6 L80 6 L150 70 Z" fill="#60a5fa" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M40 120 Q40 70 110 70 L540 70 Q620 78 626 116 Q620 152 540 160 L110 160 Q40 160 40 120 Z" fill="#f8fafc" stroke="#0a0a0a" stroke-width="6"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => `<rect x="${150 + k * 40}" y="94" width="22" height="26" rx="8" fill="#38bdf8" stroke="#0a0a0a" stroke-width="3"/>`).join("")}
    <path d="M560 92 Q600 96 610 112 L566 112 Z" fill="#38bdf8" stroke="#0a0a0a" stroke-width="4"/>
    <path d="M250 132 L380 132 L300 214 L250 214 Z" fill="#60a5fa" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <rect x="40" y="134" width="580" height="10" fill="#60a5fa"/>
  </svg>`;
/** Ventanilla de avión vista desde dentro (para el «no ves nada»). */
export const ventanillaAvion = (id, { x, y, w = 420 }) =>
  `<div class="vent-av" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; height:${w * 1.3}px"><div class="vent-cielo" id="${id}-c"></div><div class="vent-niebla" id="${id}-n"></div></div>`;
/** Camión de bomberos con cañón de agua (-canon, chorro -chorro). */
export const bomberos = (id, { x = 0, y = 0, w = 640 } = {}) =>
  `<svg class="veh" id="${id}" viewBox="0 0 640 220" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <path d="M20 180 L20 70 L430 70 L430 180 Z" fill="#dc2626" stroke="#0a0a0a" stroke-width="6"/>
    <path d="M430 180 L430 40 Q430 28 442 28 L540 28 Q556 28 566 42 L610 104 L626 108 Q636 112 636 128 L636 180 Z" fill="#dc2626" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M448 44 L536 44 Q544 44 550 52 L584 104 L448 104 Z" fill="#bae6fd" stroke="#0a0a0a" stroke-width="5"/>
    <rect x="40" y="96" width="370" height="16" fill="#f8fafc"/><rect x="60" y="60" width="300" height="12" fill="#9ca3af" stroke="#0a0a0a" stroke-width="4"/>
    <g id="${id}-canon"><rect x="330" y="36" width="90" height="18" rx="6" fill="#9ca3af" stroke="#0a0a0a" stroke-width="5" transform="rotate(-10 330 45)"/></g>
    ${rueda(`${id}-r1`, 110, 184, 32)}${rueda(`${id}-r2`, 330, 184, 32)}${rueda(`${id}-r3`, 540, 184, 32)}
  </svg>`;
/** Camión volquete: caja -caja que bascula sobre (40,120); rocas -k1..-k6 dentro. */
export const volquete = (id, { x = 0, y = 0, w = 680 } = {}) => {
  const rocas = [[90, 62, 26], [150, 52, 30], [215, 60, 26], [275, 54, 28], [125, 24, 22], [235, 22, 24]].map(([cx, cy, r], k) => `<circle id="${id}-k${k + 1}" cx="${cx}" cy="${cy}" r="${r}" fill="#78716c" stroke="#0a0a0a" stroke-width="5"/>`).join("");
  return `<svg class="veh" id="${id}" viewBox="0 0 680 220" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="30" y="140" width="420" height="22" fill="#374151" stroke="#0a0a0a" stroke-width="6"/>
    <g id="${id}-caja">${rocas}<path d="M30 140 L30 40 L60 40 L60 50 L360 50 L360 40 L390 40 L390 140 Z" fill="none"/><path d="M30 40 L60 40 L60 122 L360 122 L360 40 L390 40 L390 140 L30 140 Z" fill="#eab308" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/></g>
    <path d="M460 162 L460 46 Q460 34 472 34 L560 34 Q574 34 582 46 L626 104 L646 110 Q656 114 656 130 L656 162 Z" fill="#eab308" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <path d="M478 50 L556 50 Q564 50 570 58 L604 104 L478 104 Z" fill="#bae6fd" stroke="#0a0a0a" stroke-width="5"/>
    ${rueda(`${id}-r1`, 110, 170, 32)}${rueda(`${id}-r2`, 360, 170, 32)}${rueda(`${id}-r3`, 570, 170, 32)}
  </svg>`;
};
/** Bote pequeño de motor (-casco) y kayak. */
export const bote = (id, { x = 0, y = 0, w = 420, color = "#f8fafc" } = {}) =>
  `<svg class="veh" id="${id}" viewBox="0 0 420 160" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <path d="M150 60 L150 20 L250 20 L280 60 Z" fill="#bae6fd" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <path id="${id}-casco" d="M10 60 L410 60 L360 140 L60 140 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
    <rect x="20" y="78" width="370" height="12" fill="#ef4444"/>
    <circle id="${id}-agujero" cx="230" cy="112" r="0" fill="#0a0a0a"/>
  </svg>`;
export const kayak = (id, { x = 0, y = 0, w = 460, color = "#f97316" } = {}) =>
  `<svg class="veh" id="${id}" viewBox="0 0 460 90" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <path d="M6 50 Q230 10 454 50 Q230 86 6 50 Z" fill="${color}" stroke="#0a0a0a" stroke-width="6"/>
    <ellipse cx="230" cy="44" rx="56" ry="12" fill="#1f2937"/>
  </svg>`;

// ------------------------------------------------------------------ objetos
/** Árbol: copa (-copa) y hojas sueltas (-h1..-hN) que pueden caer; frutas opcionales (-f1..). */
export function arbol(id, { x, y, s = 1, copa = "#16a34a", fruta = null, n = 14 } = {}) {
  const r = rng(id.length * 31 + n);
  const hojas = Array.from({ length: n }, (_, k) => `<ellipse id="${id}-h${k + 1}" cx="${60 + Math.round(r() * 220)}" cy="${60 + Math.round(r() * 150)}" rx="13" ry="7" fill="${k % 2 ? copa : "#22c55e"}" stroke="#0a0a0a" stroke-width="2.5" transform="rotate(${Math.round(r() * 180)} 0 0)" style="transform-box:fill-box; transform-origin:center"/>`).join("");
  const frutas = fruta ? [0, 1, 2, 3].map((k) => `<circle id="${id}-f${k + 1}" cx="${90 + k * 55}" cy="${150 + (k % 2) * 30}" r="13" fill="${fruta}" stroke="#0a0a0a" stroke-width="3"/>`).join("") : "";
  return `<svg class="obj" id="${id}" viewBox="0 0 340 460" style="left:${x}px; top:${y}px; width:${340 * s}px; overflow:visible">
    <rect x="150" y="210" width="40" height="250" fill="#92400e" stroke="#0a0a0a" stroke-width="6"/>
    <g id="${id}-copa"><circle cx="110" cy="150" r="90" fill="${copa}" stroke="#0a0a0a" stroke-width="6"/><circle cx="230" cy="150" r="90" fill="${copa}" stroke="#0a0a0a" stroke-width="6"/><circle cx="170" cy="90" r="96" fill="${copa}" stroke="#0a0a0a" stroke-width="6"/><circle cx="170" cy="170" r="80" fill="${copa}"/></g>
    ${frutas}${hojas}
  </svg>`;
}
/** Montaña con rocas sueltas (-k1..-k5) en la ladera. */
export const montana = (id, { x = 0, y = 0, w = 1500 } = {}) => {
  const rocas = [[330, 210, 34], [470, 150, 42], [610, 96, 30], [560, 250, 38], [410, 300, 30]].map(([cx, cy, r], k) => `<circle id="${id}-k${k + 1}" cx="${cx}" cy="${cy}" r="${r}" fill="#a8a29e" stroke="#0a0a0a" stroke-width="6"/>`).join("");
  return `<svg class="obj" id="${id}" viewBox="0 0 1500 640" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <path d="M0 640 L700 40 Q730 14 760 40 L1500 640 Z" fill="#57534e" stroke="#0a0a0a" stroke-width="8" stroke-linejoin="round"/>
    <path d="M640 96 L700 40 Q730 14 760 40 L820 92 L770 80 L730 110 L690 82 Z" fill="#f5f5f4"/>
    <path d="M0 640 L240 430 L1500 640 Z" fill="#44403c"/>
    ${rocas}
  </svg>`;
};
/** Flotador (dona) y colchoneta. */
export const flotador = (id, { x, y, w = 260, color = "#f472b6" }) =>
  `<svg class="obj" id="${id}" viewBox="0 0 260 90" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <ellipse cx="130" cy="45" rx="124" ry="40" fill="${color}" stroke="#0a0a0a" stroke-width="6"/><ellipse cx="130" cy="42" rx="52" ry="15" fill="#0369a1" stroke="#0a0a0a" stroke-width="5"/>
    <path d="M40 30 Q60 20 80 28" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".7"/>
  </svg>`;
export const pelotaYoga = (id, { x, y, d = 220, color = "#a855f7" }) =>
  `<div class="yoga" id="${id}" style="left:${x}px; top:${y}px; width:${d}px; height:${d}px; background:radial-gradient(circle at 35% 30%, #fff8 0 12%, transparent 13%), ${color}"></div>`;
/** Vaso con pajita y líquido (-liq, escala desde abajo). */
export const vaso = (id, { x, y, w = 260, color = "#ef4444" }) =>
  `<svg class="obj" id="${id}" viewBox="0 0 260 420" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <defs><clipPath id="${id}-cp"><path d="M30 60 L230 60 L200 410 L60 410 Z"/></clipPath></defs>
    <rect x="150" y="0" width="18" height="300" rx="8" fill="#f8fafc" stroke="#0a0a0a" stroke-width="5" transform="rotate(12 159 150)"/>
    <g clip-path="url(#${id}-cp)"><rect id="${id}-liq" x="20" y="90" width="230" height="330" fill="${color}"/><rect x="20" y="90" width="230" height="330" fill="url(#${id}-g)" opacity="0"/></g>
    <path d="M30 60 L230 60 L200 410 L60 410 Z" fill="rgba(255,255,255,.18)" stroke="#0a0a0a" stroke-width="7" stroke-linejoin="round"/>
    <rect x="20" y="44" width="220" height="26" rx="10" fill="#f8fafc" stroke="#0a0a0a" stroke-width="6"/>
  </svg>`;
export const balon = (id, { x, y, d = 90 }) =>
  `<svg class="obj" id="${id}" viewBox="0 0 100 100" style="left:${x}px; top:${y}px; width:${d}px; overflow:visible">
    <circle cx="50" cy="50" r="46" fill="#f97316" stroke="#0a0a0a" stroke-width="6"/><path d="M4 50 L96 50 M50 4 L50 96 M18 18 Q40 50 18 82 M82 18 Q60 50 82 82" stroke="#0a0a0a" stroke-width="4" fill="none"/>
  </svg>`;
export const canasta = (id, { x, y }) =>
  `<svg class="obj" id="${id}" viewBox="0 0 200 520" style="left:${x}px; top:${y}px; width:200px">
    <rect x="90" y="120" width="20" height="400" fill="#475569" stroke="#0a0a0a" stroke-width="5"/>
    <rect x="20" y="10" width="160" height="110" rx="6" fill="#f8fafc" stroke="#0a0a0a" stroke-width="6"/><rect x="70" y="50" width="60" height="44" fill="none" stroke="#ef4444" stroke-width="5"/>
    <ellipse cx="100" cy="122" rx="40" ry="8" fill="none" stroke="#ef4444" stroke-width="6"/><path d="M62 124 L76 170 L124 170 L138 124" fill="none" stroke="#f8fafc" stroke-width="4"/>
  </svg>`;

// ------------------------------------------------------------------ efectos
/** Estallido tipo cómic con texto (¡CRASH!, ¡PUM!) en (x,y). */
export const boom = (id, texto, { x, y, s = 1, color = "#facc15" }) =>
  `<div class="boom-w" style="left:${x}px; top:${y}px; transform:scale(${s})"><div class="boom" id="${id}" style="--c:${color}"><svg viewBox="0 0 300 220"><path d="M150 0 L180 60 L250 20 L230 90 L300 110 L230 140 L260 210 L180 170 L150 220 L120 170 L40 210 L70 140 L0 110 L70 90 L50 20 L120 60 Z" fill="var(--c)" stroke="#0a0a0a" stroke-width="8"/></svg><b>${texto}</b></div></div>`;
export function estallar(id, t, { sonido = "golpe" } = {}) {
  add(`tl.fromTo("#${id}", {opacity:0, scale:0.2, rotation:-20}, {opacity:1, scale:1, rotation:0, duration:0.22, ease:"back.out(3)", immediateRender:false}, ${r3(t)});`);
  add(`tl.to("#${id}", {opacity:0, scale:1.2, duration:0.25}, ${r3(t + 1.1)});`);
  if (sonido) sfx(sonido, t);
}
/** Trozos (cristal, chispas, humo): n piezas que salen de (x,y). */
export function trozos(id, n, { x, y, color = "#bae6fd", tam = 22, forma = "cristal" }) {
  const r = rng(id.length * 7 + n);
  return Array.from({ length: n }, (_, k) => {
    const s = Math.round(tam * (0.5 + r() * 0.8));
    const st = forma === "cristal" ? `clip-path:polygon(50% 0,100% 70%,20% 100%); background:${color}; border:none`
      : forma === "chispa" ? `background:${color}; border-radius:50%; box-shadow:0 0 14px ${color}`
      : `background:${color}; border-radius:50%; opacity:.85`;
    return `<i class="trozo" id="${id}${k}" style="left:${x}px; top:${y}px; width:${s}px; height:${s}px; ${st}"></i>`;
  }).join("");
}
export function lanzarTrozos(id, n, t, { dx = 0, dy = -200, abre = 260, grav = 420, dur = 0.9, sonido = null } = {}) {
  const r = rng(id.length * 13 + n);
  for (let k = 0; k < n; k++) {
    const vx = dx + (r() - 0.5) * 2 * abre, vy = dy * (0.5 + r()), rot = Math.round((r() - 0.5) * 720);
    add(`tl.fromTo("#${id}${k}", {opacity:1, x:0, y:0, rotation:0}, {x:${Math.round(vx)}, rotation:${rot}, duration:${dur}, ease:"power1.out", immediateRender:false}, ${r3(t)});`);
    add(`tl.fromTo("#${id}${k}", {y:0}, {keyframes:[{y:${Math.round(vy)}, duration:${r3(dur * 0.4)}, ease:"power2.out"},{y:${Math.round(vy + grav)}, duration:${r3(dur * 0.6)}, ease:"power2.in"}], immediateRender:false}, ${r3(t)});`);
    add(`tl.to("#${id}${k}", {opacity:0, duration:0.2}, ${r3(t + dur - 0.1)});`);
  }
  if (sonido) sfx(sonido, t);
}
/** Gira las ruedas de un vehículo entre t0 y t1 (vueltas). */
export function rodar(id, ruedas, t0, t1, vueltas = 4) {
  ruedas.forEach(([rid, cx, cy]) => add(`tl.fromTo("#${id}-${rid}", {rotation:0}, {rotation:${360 * vueltas}, svgOrigin:"${cx} ${cy}", duration:${r3(Math.max(0.2, t1 - t0))}, ease:"none", immediateRender:false}, ${r3(t0)});`));
}
/** Mueve un elemento (x/y relativos) entre t0 y t1. */
export const mover = (sel, t0, t1, hacia, { ease = "power1.inOut", desde = null } = {}) =>
  add(desde ? `tl.fromTo("${sel}", {${desde}}, {${hacia}, duration:${r3(Math.max(0.1, t1 - t0))}, ease:"${ease}", immediateRender:false}, ${r3(t0)});`
            : `tl.to("${sel}", {${hacia}, duration:${r3(Math.max(0.1, t1 - t0))}, ease:"${ease}"}, ${r3(t0)});`);
export const mostrar = (sel, t, dur = 0.3, desde = "opacity:0") => add(`tl.fromTo("${sel}", {${desde}}, {opacity:1, x:0, y:0, scale:1, duration:${dur}, ease:"back.out(2)", immediateRender:false}, ${r3(t)});`);
export const ocultar = (sel, t, dur = 0.25) => add(`tl.to("${sel}", {opacity:0, duration:${dur}}, ${r3(t)});`);
/** Rótulo grande (Anton) en una escena. */
export const rotulo = (id, texto, { x = 0, y = 120, w = W, size = 110, color = "#facc15" } = {}) =>
  `<div class="rotulo" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; font-size:${size}px; color:${color}">${texto}</div>`;
/** Flecha / indicador que señala (icono lucide). */
export const senal = (id, { x, y, ic = "arrow-down", size = 110, color = "#facc15" }) => `<div class="senal" id="${id}" style="left:${x}px; top:${y}px">${icono(ic, { size, color, stroke: 3 })}</div>`;
export const parpadear = (sel, t, veces = 3) => add(`tl.fromTo("${sel}", {opacity:1}, {opacity:0.25, duration:0.15, yoyo:true, repeat:${veces * 2 - 1}, immediateRender:false}, ${r3(t)});`);
/** Ventana de gameplay: si existe clips/<nombre>.mp4 se muestra el clip del usuario en un marco; si no, nada. */
export function clip(nombre, t0, t1) {
  const f = path.join(DIR, "clips", `${nombre}.mp4`);
  if (!fs.existsSync(f)) return false;
  fs.mkdirSync(path.join(DIR, "video/assets/clips"), { recursive: true });
  fs.copyFileSync(f, path.join(DIR, "video/assets/clips", `${nombre}.mp4`));
  T.CAPAS.push(`<div class="gp" id="gp-${nombre}" data-layout-ignore><video class="clip" id="gpv-${nombre}" src="assets/clips/${nombre}.mp4" muted playsinline data-start="${r3(t0)}" data-duration="${r3(t1 - t0)}" data-track-index="5"></video><b>GAMEPLAY</b></div>`);
  add(`tl.fromTo("#gp-${nombre}", {opacity:0, scale:0.8}, {opacity:1, scale:1, duration:0.3, ease:"back.out(2)", immediateRender:false}, ${r3(t0)});`);
  add(`tl.to("#gp-${nombre}", {opacity:0, duration:0.2}, ${r3(t1 - 0.2)});`);
  return true;
}

/** Posición en pantalla de un punto (px,py) del SVG del personaje colocado con T.pj(.., x, y, s). */
export const pjPunto = (x, y, s, px, py) => [Math.round(x + 110 + (px - 110) * s), Math.round(y + 480 + (py - 480) * s)];
/** Rueda grande en primer plano con dibujo (-dib) que se puede gastar. */
export const ruedaGrande = (id, { x, y, d = 520 }) => {
  const dib = Array.from({ length: 24 }, (_, k) => `<rect x="246" y="6" width="28" height="44" rx="5" fill="#374151" transform="rotate(${k * 15} 260 260)"/>`).join("");
  return `<svg class="obj" id="${id}" viewBox="0 0 520 520" style="left:${x}px; top:${y}px; width:${d}px; overflow:visible">
    <g id="${id}-neu"><circle cx="260" cy="260" r="250" fill="#111827" stroke="#0a0a0a" stroke-width="8"/><g id="${id}-dib">${dib}</g></g>
    <g id="${id}-llanta"><circle cx="260" cy="260" r="140" fill="#9ca3af" stroke="#0a0a0a" stroke-width="8"/>${[0, 72, 144, 216, 288].map((a) => `<rect x="248" y="130" width="24" height="120" rx="8" fill="#6b7280" transform="rotate(${a} 260 260)"/>`).join("")}<circle cx="260" cy="260" r="34" fill="#4b5563" stroke="#0a0a0a" stroke-width="6"/></g>
  </svg>`;
};
export const suscribete = () => `<div id="suscr" data-layout-ignore>${icono("bell", { size: 54, color: "#fff", stroke: 2.6 })} ${L("SUSCRÍBETE", "SUBSCRIBE")}</div>`;

// ------------------------------------------------------------------ intro y final
export function intro(titulo, sub, t1) {
  T.escena("intro", `<div class="tit-rayos" style="opacity:.25"></div>
    <div class="intro-cartel" id="intro-c">${L("¡DATO CURIOSO!", "FUN FACT!")}</div>
    <div class="intro-tit" id="intro-t">${titulo}</div>
    <div class="intro-sub" id="intro-s">${sub}</div>
    ${EN3D() ? IMG3D("intro3d", "left:1270px; top:420px; width:670px; transform-origin:50% 100%") : T.pj("intro-pj", "pji", 1340, 330, 1.3, MASCOTA)}`, { fondo: "#0f172a" });
  T.cortar("intro", 0, { tipo: "seco" });
  if (EN3D()) {
    add(`tl.fromTo("#intro3d", {y:500}, {y:0, duration:0.45, ease:"back.out(1.6)", immediateRender:false}, 0.05);`);
    add(`tl.fromTo("#intro3d", {rotation:-2}, {rotation:2, duration:0.6, yoyo:true, repeat:${Math.max(1, Math.floor(t1 / 0.6))}, ease:"sine.inOut", immediateRender:false}, 0.5);`);
    bocaVoz("intro3d", 0, t1);
  }
  add(`tl.fromTo("#intro .tit-rayos", {rotation:0}, {rotation:30, duration:${r3(t1)}, ease:"none", immediateRender:false}, 0);`);
  add(`tl.fromTo("#intro-c", {opacity:0, scale:1.8, rotation:-10}, {opacity:1, scale:1, rotation:-4, duration:0.3, ease:"back.out(2.4)", immediateRender:false}, 0.1);`);
  add(`tl.fromTo("#intro-t", {opacity:0, y:60}, {opacity:1, y:0, duration:0.35, ease:"back.out(2)", immediateRender:false}, 0.5);`);
  add(`tl.fromTo("#intro-s", {opacity:0, y:40}, {opacity:1, y:0, duration:0.35, ease:"back.out(2)", immediateRender:false}, 0.9);`);
  sfx("golpe", 0.1); sfx("whoosh", 0.5);
  if (EN3D()) return;
  pose("pji", 0.1, { bD: -150, aD: -30, boca: BOCA.abierta, dur: 0.2 });
  add(`tl.to("#pji-anteD", {rotation:-30, svgOrigin:"161 240", duration:0.2, yoyo:true, repeat:5, ease:"sine.inOut"}, 0.35);`);
  T.voz("pji", "narrador", 0, t1, { cerrada: BOCA.sonrisa });
  vidaPersonaje("pji", 0.3, t1, 5);
}
export function outro(t0) {
  T.escena("outro", `<div class="outro-fondo"></div>
    ${EN3D() ? IMG3D("outro3d", "left:1270px; top:420px; width:670px; transform-origin:50% 100%") : T.pj("outro-pj", "pjout", 1300, 300, 1.4, MASCOTA)}
    <div class="outro-canal" id="outro-canal">${L("EL RINCÓN DEL DATO", "FACT NOOK")}</div>
    <div class="outro-boton" id="outro-boton">${icono("bell", { size: 60, color: "#0a0a0a", stroke: 2.6 })} ${L("SUSCRÍBETE PARA MÁS", "SUBSCRIBE FOR MORE")}</div>`, { fondo: "#0f172a" });
  T.cortar("outro", t0, { tipo: "seco" });
  T.aparecer("#outro-canal", t0 + 0.05, { desde: "scale:1.3", dur: 0.3, ease: "back.out(2)" });
  T.aparecer("#outro-boton", t0 + 0.35, { desde: "y:40", dur: 0.3, ease: "back.out(2)", sonido: "pop" });
  if (EN3D()) {
    add(`tl.fromTo("#outro3d", {y:500}, {y:0, duration:0.45, ease:"back.out(1.6)", immediateRender:false}, ${r3(t0 + 0.05)});`);
    add(`tl.fromTo("#outro3d", {rotation:-2}, {rotation:2, duration:0.6, yoyo:true, repeat:${Math.max(1, Math.floor((T.fin() - t0) / 0.6))}, ease:"sine.inOut", immediateRender:false}, ${r3(t0 + 0.5)});`);
    bocaVoz("outro3d", t0, T.fin());
    latido("#outro-boton", t0 + 1.2, 1.08);
    return;
  }
  pose("pjout", t0 + 0.1, { bD: -150, aD: -30, boca: BOCA.abierta, dur: 0.25 });
  add(`tl.to("#pjout-anteD", {rotation:-30, svgOrigin:"161 240", duration:0.2, yoyo:true, repeat:7, ease:"sine.inOut"}, ${r3(t0 + 0.35)});`);
  T.voz("pjout", "narrador", t0, T.fin(), { cerrada: BOCA.sonrisa });
  vidaPersonaje("pjout", t0, T.fin(), 3);
  latido("#outro-boton", t0 + 1.2, 1.08);
}

export const CSS = `
#root { color:#fff; }
#pres { position:absolute; left:1600px; top:650px; width:290px; height:400px; opacity:0; z-index:40; }
.pres-fondo { position:absolute; inset:0; border-radius:34px; overflow:hidden; border:8px solid #0a0a0a; box-shadow:0 12px 0 rgba(0,0,0,.35);
  background:radial-gradient(ellipse 80% 70% at 50% 40%, #fde047, #f59e0b 75%); }
.pres-luz { position:absolute; left:-40px; top:-60px; width:220px; height:220px; border-radius:50%; background:rgba(255,255,255,.35); }
.pres-escala { position:absolute; left:8px; top:12px; width:220px; height:480px; transform:scale(1.22); transform-origin:0 0; }
.pres-nombre { position:absolute; left:-5px; right:-5px; bottom:-5px; height:52px; border-radius:0 0 34px 34px; background:#0a0a0a; color:#facc15;
  font-family:"Anton", sans-serif; font-size:28px; line-height:52px; text-align:center; letter-spacing:1px; }
.marca { position:absolute; left:40px; top:34px; display:flex; align-items:center; gap:16px; padding:8px 26px 8px 10px; border-radius:40px; background:#0a0a0a; opacity:0; z-index:30;
  font-family:"Anton", sans-serif; box-shadow:0 6px 18px rgba(0,0,0,.4); }
.marca b { background:#facc15; color:#0a0a0a; font-weight:400; font-size:40px; padding:2px 18px; border-radius:30px; }
.marca span { color:#fff; font-size:38px; letter-spacing:1px; text-transform:uppercase; white-space:nowrap; }
#prog { position:absolute; left:0; right:0; bottom:0; height:10px; background:rgba(0,0,0,.45); z-index:30; }
#prog i { position:absolute; left:0; top:0; bottom:0; width:0; background:#facc15; }
.tit-rayos { position:absolute; left:-500px; top:-920px; width:2920px; height:2920px; opacity:.18;
  background:repeating-conic-gradient(from 0deg at 50% 50%, #0a0a0a 0 7.5deg, transparent 7.5deg 15deg); }
.tit-num { position:absolute; left:0; right:0; top:130px; text-align:center; font-family:"Anton", sans-serif; font-size:380px; line-height:1; color:#fff; -webkit-text-stroke:22px #0a0a0a; paint-order:stroke fill; opacity:0; }
.tit-txt { position:absolute; left:100px; right:100px; top:560px; text-align:center; font-family:"Anton", sans-serif; font-size:130px; line-height:1; color:#0a0a0a; text-transform:uppercase; opacity:0; }
.tit-ic { position:absolute; left:220px; top:200px; }
.cielo { position:absolute; inset:0; }
.suelo { position:absolute; left:0; right:0; bottom:0; border-top:8px solid #0a0a0a; }
.linea-c { position:absolute; left:0; right:0; top:60px; height:12px; background:repeating-linear-gradient(90deg, #facc15 0 90px, transparent 90px 170px); }
.cesped { position:absolute; left:0; right:0; height:30px; }
.sol { position:absolute; border-radius:50%; background:#fde047; box-shadow:0 0 80px 20px rgba(253,224,71,.6); }
.nube { position:absolute; width:300px; height:150px; transform-origin:50% 50%; }
.nube i { position:absolute; border-radius:50%; background:var(--c); }
.nube i:nth-child(1) { left:0; top:60px; width:130px; height:90px; } .nube i:nth-child(2) { left:60px; top:10px; width:150px; height:140px; }
.nube i:nth-child(3) { left:160px; top:40px; width:140px; height:110px; } .nube i:nth-child(4) { left:30px; top:90px; width:250px; height:60px; border-radius:30px; }
.ciudad { position:absolute; inset:0; }
.edif { position:absolute; border:5px solid #0a0a0a; border-bottom:none; }
.edif i { position:absolute; width:18px; height:24px; }
.estrellas { position:absolute; inset:0; }
.est { position:absolute; border-radius:50%; background:#fff; }
.agua { position:absolute; left:0; right:0; bottom:0; border-top:8px solid #0a0a0a; overflow:hidden; }
.ola { position:absolute; left:0; width:4000px; top:12px; height:16px; background:repeating-linear-gradient(90deg, rgba(255,255,255,.55) 0 60px, transparent 60px 140px); }
.veh, .obj { position:absolute; overflow:visible; }
.vent-av { position:absolute; border-radius:44% 44% 44% 44% / 36%; border:26px solid #e2e8f0; outline:10px solid #0a0a0a; overflow:hidden; box-shadow:inset 0 0 0 8px #0a0a0a; }
.vent-cielo { position:absolute; inset:0; background:linear-gradient(180deg,#38bdf8,#bae6fd); }
.vent-niebla { position:absolute; inset:0; background:#f1f5f9; opacity:0; }
.yoga { position:absolute; border-radius:50%; border:7px solid #0a0a0a; transform-origin:50% 100%; }
.boom-w { position:absolute; width:300px; height:220px; z-index:5; transform-origin:50% 50%; }
.boom { position:absolute; inset:0; opacity:0; transform-origin:50% 50%; }
.boom svg { position:absolute; inset:0; }
.boom b { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-family:"Anton", sans-serif; font-weight:400; font-size:58px; color:#0a0a0a; }
.trozo { position:absolute; opacity:0; }
.rotulo { position:absolute; opacity:0; text-align:center; font-family:"Anton", sans-serif; line-height:1; -webkit-text-stroke:12px #0a0a0a; paint-order:stroke fill; text-transform:uppercase; }
.senal { position:absolute; opacity:0; filter:drop-shadow(0 6px 0 #0a0a0a); }
.gp { position:absolute; left:90px; top:120px; width:1080px; height:608px; border:10px solid #0a0a0a; border-radius:24px; overflow:hidden; background:#000; opacity:0; z-index:20; box-shadow:0 16px 0 rgba(0,0,0,.4); }
.gp video { width:100%; height:100%; object-fit:cover; }
.gp b { position:absolute; left:16px; top:14px; padding:4px 16px; border-radius:10px; background:#ef4444; color:#fff; font-family:"Anton", sans-serif; font-weight:400; font-size:30px; }
.intro-cartel { position:absolute; left:140px; top:140px; padding:12px 40px 8px; border-radius:26px; background:#facc15; color:#0a0a0a; border:8px solid #0a0a0a;
  font-family:"Anton", sans-serif; font-size:70px; opacity:0; box-shadow:0 10px 0 #a16207; }
.intro-tit { position:absolute; left:140px; width:1150px; top:330px; font-family:"Anton", sans-serif; font-size:150px; line-height:.98; color:#fff; -webkit-text-stroke:14px #0a0a0a; paint-order:stroke fill; text-transform:uppercase; opacity:0; }
.intro-sub { position:absolute; left:140px; width:1150px; top:660px; font-family:"Anton", sans-serif; font-size:70px; color:#facc15; -webkit-text-stroke:10px #0a0a0a; paint-order:stroke fill; text-transform:uppercase; opacity:0; }
.outro-fondo { position:absolute; inset:0; background:radial-gradient(ellipse 70% 60% at 40% 50%, #1e3a8a, #0f172a 70%); }
.outro-canal { position:absolute; left:100px; width:1150px; top:300px; text-align:center; font-family:"Anton", sans-serif; font-size:140px; line-height:1; color:#fff; opacity:0; -webkit-text-stroke:12px #000; paint-order:stroke fill; }
.outro-boton { position:absolute; left:290px; width:770px; top:520px; height:140px; border-radius:70px; background:#facc15; color:#0a0a0a; display:flex; align-items:center; justify-content:center; gap:18px;
  font-family:"Anton", sans-serif; font-size:66px; opacity:0; box-shadow:0 10px 0 #a16207; }
`;
export const CSS2 = `#suscr { position:absolute; left:640px; top:60px; display:flex; align-items:center; gap:16px; padding:14px 40px; border-radius:60px; background:#dc2626; color:#fff; font-family:"Anton", sans-serif; font-size:60px; opacity:0; z-index:35; box-shadow:0 10px 0 #7f1d1d; }`;
export const PROG = `<div id="prog" data-layout-ignore><i></i></div>`;

// ------------------------------------------------------------------ animación viva (más detalle en cada escena)
// Cámara que se mueve sola, entrada animada de cada escena, nubes o estrellas que se desplazan en el cielo
// y partículas flotando. Se llama una vez, justo antes de T.escribirTerror().
const lumHex = (h) => { const n = parseInt(h.slice(1).padEnd(6, h.slice(-1)), 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const NUBE = (id, x, y, s) => `<svg class="nube-v" id="${id}" viewBox="0 0 260 120" style="left:${x}px; top:${y}px; width:${260 * s}px"><path d="M40 100 C10 100 6 62 36 56 C34 26 72 14 92 34 C104 8 150 6 164 36 C188 18 226 30 222 62 C252 64 252 100 222 100 Z" fill="#fff" stroke="#0a0a0a" stroke-width="7" stroke-linejoin="round"/></svg>`;
export function animarEscenas({ excluir = /^(intro|outro|tit\d+)$/, camara = true, cielo = true, aire = true } = {}) {
  const C = T.CORTES.slice().sort((a, b) => a.t - b.t);
  const tramos = {};
  C.forEach((c, i) => { const t1 = i + 1 < C.length ? C[i + 1].t : T.fin(); (tramos[c.id] ||= []).push([c.t, t1]); });
  let k = 0;
  for (const e of T.ESCENAS) {
    const id = e.id, tr = tramos[id];
    if (!tr || excluir.test(id)) continue;
    const r = A_rng(id);
    let deco = "";
    // cielo: nubes de día, estrellas de noche
    const mc = cielo && e.html.match(/<div class="cielo"[^>]*><\/div>/);
    if (mc) {
      const cols = mc[0].match(/#[0-9a-fA-F]{3,6}\b/g) || ["#7dd3fc"];
      const lum = cols.reduce((s, h) => s + lumHex(h), 0) / cols.length;
      let extra = "";
      if (lum > 0.45) {
        for (let j = 0; j < 3; j++) extra += NUBE(`${id}-nb${j}`, Math.round(80 + j * 620 + r() * 200), Math.round(40 + r() * 160), 0.7 + r() * 0.6);
      } else if (lum < 0.26) {
        extra += `<div class="estrellas" id="${id}-es">${Array.from({ length: 26 }, () => `<i style="left:${Math.round(r() * 1900)}px; top:${Math.round(r() * 520)}px; width:${(3 + r() * 5).toFixed(1)}px; height:${(3 + r() * 5).toFixed(1)}px"></i>`).join("")}</div>`;
      }
      e.html = e.html.replace(mc[0], mc[0] + extra);
    }
    if (aire) deco += `<div class="aire" id="${id}-aire">${Array.from({ length: 10 }, (_, j) => `<i id="${id}-ai${j}" style="left:${Math.round(r() * 1880)}px; top:${Math.round(120 + r() * 780)}px; width:${Math.round(8 + r() * 18)}px; height:${Math.round(8 + r() * 18)}px"></i>`).join("")}</div>`;
    e.html = e.html.replace(/<\/div><\/div>$/, `${deco}</div></div>`);
    for (const [t0, t1] of tr) {
      const d = t1 - t0;
      if (d < 0.8) continue;
      const dx = [36, -36, 26, -26][k % 4], dy = [-16, 10, 16, -10][k % 4];
      if (camara) {
        T.empuje(id, t0, t1, { de: 1, a: 1 + Math.min(0.08, 0.012 * d), x: dx, y: dy });
        add(`tl.fromTo("#${id}", {scale:1.1, rotation:${k % 2 ? 1.2 : -1.2}}, {scale:1, rotation:0, duration:0.45, ease:"power3.out", immediateRender:false}, ${r3(t0)});`);
        sfx("whoosh", t0 - 0.06);
      }
      if (mc && e.html.includes(`${id}-nb0`)) for (let j = 0; j < 3; j++)
        add(`tl.fromTo("#${id}-nb${j}", {x:0}, {x:${Math.round((40 + j * 25) * d / 6)}, duration:${r3(d)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
      if (mc && e.html.includes(`${id}-es`)) {
        const n = Math.max(1, Math.floor(d / 0.9));
        add(`tl.fromTo("#${id}-es i", {opacity:0.25}, {opacity:1, duration:0.9, ease:"sine.inOut", yoyo:true, repeat:${n}, stagger:{each:0.13, from:"random"}, immediateRender:false}, ${r3(t0)});`);
      }
      if (aire) for (let j = 0; j < 10; j++) {
        const per = 3 + (j % 4) * 0.8, n = Math.max(0, Math.floor(d / (per / 2)) - 1);
        add(`tl.fromTo("#${id}-ai${j}", {y:0, x:0}, {y:${-40 - (j % 3) * 30}, x:${j % 2 ? 24 : -24}, duration:${r3(per / 2)}, ease:"sine.inOut", yoyo:true, repeat:${n}, immediateRender:false}, ${r3(t0)});`);
      }
      k++;
    }
  }
}
function A_rng(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
export const CSS_VIVA = `
.nube-v { position:absolute; opacity:.92; z-index:0; filter:drop-shadow(0 8px 0 rgba(0,0,0,.12)); }
.estrellas { position:absolute; inset:0; z-index:0; } .estrellas i { position:absolute; border-radius:50%; background:#fff; box-shadow:0 0 8px 2px rgba(255,255,255,.7); }
.aire { position:absolute; inset:0; pointer-events:none; z-index:2; } .aire i { position:absolute; border-radius:50%; background:rgba(255,255,255,.35); box-shadow:0 0 18px 6px rgba(255,255,255,.18); }
`;
