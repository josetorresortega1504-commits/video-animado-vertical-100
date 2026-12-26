// Miniaturas 1280×720 de los vídeos largos de GTA 6 (El Rincón del Dato). Arte propio, sin capturas ni logos de Rockstar.
// Uso: node largos/miniaturas.mjs → largos/PUBLICAR/*-miniatura.jpg
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import * as A from "./arte.mjs";
import * as B from "./arte2.mjs";
import * as K from "./arte3.mjs";
import * as P from "./plantillas.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const { T, icono, MASCOTA } = A;
const RAIZ = "/home/user/video-animado/largos";
const OUT = path.join(RAIZ, "PUBLICAR");
fs.mkdirSync(OUT, { recursive: true });
const f64 = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(RAIZ, "01-fisicas/video/assets/fonts", f)).toString("base64")}`;
const pj = (id, x, y, s, colores, cara = {}) => {
  let svg = T.pj(`${id}w`, id, x, y, s, colores);
  return svg;
};
// caras: modificamos boca/cejas directamente en el SVG del personaje
const cara = (html, id, { boca = null, cejas = 0, brazos = "" } = {}) => {
  let h = html;
  if (boca) h = h.replace(new RegExp(`(id="${id}-boca" d=")[^"]*`), `$1${boca}`);
  if (cejas) h = h.replace(`<g id="${id}-cejas">`, `<g id="${id}-cejas" transform="translate(0 ${cejas})">`);
  return h;
};
const brazos = (html, id, { bI = 0, bD = 0, aI = 0, aD = 0 } = {}) => html
  .replace(`<g id="${id}-brazoI">`, `<g id="${id}-brazoI" transform="rotate(${bI} 59 190)">`)
  .replace(`<g id="${id}-brazoD">`, `<g id="${id}-brazoD" transform="rotate(${bD} 161 190)">`)
  .replace(`<g id="${id}-anteI">`, `<g id="${id}-anteI" transform="rotate(${aI} 59 240)">`)
  .replace(`<g id="${id}-anteD">`, `<g id="${id}-anteD" transform="rotate(${aD} 161 240)">`);
const BOCA = A.BOCA;

const M3D = `<img src="data:image/png;base64,${fs.readFileSync(path.join(RAIZ, "mascota3d.png")).toString("base64")}" style="position:absolute; left:1250px; top:330px; width:760px; z-index:15; filter:drop-shadow(0 18px 0 rgba(0,0,0,.35))">`;
const JASON = { camiseta: "#475569", pantalon: "#1e3a8a", pelo: "#3b2416" };
const LUCIA = { camiseta: "#db2777", pantalon: "#111827", pelo: "#1c1917", melena: true, piel: "#c68642" };
const MINIS = [
  {
    id: "04-personajes", fondo: "radial-gradient(ellipse at 60% 50%, #f472b6, #7c2d12 78%)",
    t1: "SECRETOS", t2: "DE SUS PERSONAJES", tag: "GTA 6", num: "19",
    escena: `${brazos(cara(pj("m4a", 780, 110, 0.95, JASON), "m4a", { boca: BOCA.oh, cejas: -6 }), "m4a", { bD: -120, aD: -20 })}
      ${brazos(cara(pj("m4b", 1000, 110, 0.95, LUCIA), "m4b", { boca: BOCA.sonrisa, cejas: -4 }), "m4b", { bI: 120, aI: 20 })}${M3D}`,
  },
  {
    id: "05-silenthill", fondo: "radial-gradient(ellipse at 55% 35%, #991b1b, #111827 72%)",
    t1: "DATOS DE", t2: "SILENT HILL", tag: "TERROR", num: "18", t2size: 150,
    escena: `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 50% 60%, rgba(229,231,235,.55), transparent 70%)"></div>
      ${P.sombra("m5s", { x: 760, y: 150, s: 1.1, color: "#0a0a0a" })}
      ${P.radio("m5r", { x: 1020, y: 380, w: 260 })}${M3D}`,
  },
  {
    id: "06-playstation", fondo: "radial-gradient(ellipse at 60% 50%, #60a5fa, #1e1b4b 78%)",
    t1: "NACIÓ POR", t2: "UNA TRAICIÓN", tag: "PLAYSTATION", num: "18", t2size: 160,
    escena: `${P.consola("m6c", "gris", { x: 560, y: 210, w: 720 })}${P.disco("m6d", { x: 1060, y: 60, d: 300, negro: true })}${M3D}`,
  },
];

const pagina = (m) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face { font-family:"Anton"; src:url("${f64("anton-latin-400-normal.woff2")}") format("woff2"); }
html,body { margin:0; width:1280px; height:720px; overflow:hidden; }
#lienzo { position:relative; width:1920px; height:1080px; transform:scale(${1280 / 1920}); transform-origin:0 0; background:${m.fondo}; overflow:hidden; }
${A.CSS}${B.CSS}${P.CSS}\n.cons,.disco,.sombra,.radio-b{opacity:1 !important}
.pj-wrap { position:absolute; width:220px; height:480px; } .pj-esc { position:absolute; width:220px; height:480px; transform-origin:50% 100%; }
.boom { opacity:1; } .rayos { position:absolute; left:-500px; top:-920px; width:2920px; height:2920px; opacity:.12; background:repeating-conic-gradient(from 0deg at 50% 50%, #0a0a0a 0 7.5deg, transparent 7.5deg 15deg); }
.textos { position:absolute; left:60px; top:560px; z-index:20; }
.cab { position:absolute; left:60px; top:50px; display:flex; align-items:center; gap:30px; z-index:20; } .tag { position:relative; padding:10px 34px 6px; border-radius:24px; background:#facc15; border:9px solid #0a0a0a; font-family:"Anton"; font-size:96px; color:#0a0a0a; z-index:20; box-shadow:0 12px 0 rgba(0,0,0,.4); transform:rotate(-4deg); }
.num { position:relative; margin-top:-40px; text-align:center; font-family:"Anton"; font-size:260px; line-height:1; color:#fff; -webkit-text-stroke:22px #0a0a0a; paint-order:stroke fill; z-index:20; transform:rotate(-4deg); }
.t1, .t2 { font-family:"Anton"; line-height:.95; text-transform:uppercase; -webkit-text-stroke:20px #0a0a0a; paint-order:stroke fill; filter:drop-shadow(0 14px 0 rgba(0,0,0,.45)); }
.t1 { font-size:190px; color:#fff; } .t2 { font-size:170px; color:#facc15; }
</style></head><body><div id="lienzo"><div class="rayos"></div>${m.escena}
  <div class="cab"><div class="tag">${m.tag}</div><div class="num">${m.num}</div></div>
  <div class="textos"><div class="t1">${m.t1}</div><div class="t2" style="${m.t2size ? `font-size:${m.t2size}px` : ""}">${m.t2}</div></div></div></body></html>`;

const nav = await chromium.launch();
const pag = await nav.newPage({ viewport: { width: 1280, height: 720 } });
for (const m of MINIS) {
  await pag.setContent(pagina(m), { waitUntil: "load" });
  await pag.waitForTimeout(300);
  const f = path.join(OUT, `${m.id}-miniatura.jpg`);
  await pag.screenshot({ path: f, type: "jpeg", quality: 92 });
  console.log(f);
}
await nav.close();
