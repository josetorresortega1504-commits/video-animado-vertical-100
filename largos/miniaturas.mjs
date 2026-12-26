// Miniaturas 1280×720 de los vídeos largos de GTA 6 (El Rincón del Dato). Arte propio, sin capturas ni logos de Rockstar.
// Uso: node largos/miniaturas.mjs → largos/PUBLICAR/*-miniatura.jpg
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import * as A from "./arte.mjs";
import * as B from "./arte2.mjs";
import * as K from "./arte3.mjs";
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

const MINIS = [
  {
    id: "01-fisicas", fondo: "radial-gradient(ellipse at 70% 55%, #fb923c, #b91c1c 75%)",
    t1: "FÍSICAS", t2: "IMPOSIBLES", tag: "GTA 6", num: "19",
    escena: `${A.boom("bm1", "¡CRASH!", { x: 1130, y: 280, s: 1.3 })}
      <div style="position:absolute; left:720px; top:450px; transform:rotate(-6deg)">${A.coche("mc1", { x: 0, y: 0, w: 720, color: "#22c55e" }).replace('id="mc1-golpes" opacity="0"', 'id="mc1-golpes" opacity="1"')}</div>
      ${brazos(cara(pj("m1pj", 1520, 470, 1.25, MASCOTA), "m1pj", { boca: BOCA.oh, cejas: -8 }), "m1pj", { bI: 150, bD: -150, aI: -30, aD: 30 })}`,
  },
  {
    id: "02-npcs", fondo: "radial-gradient(ellipse at 70% 55%, #c084fc, #4c1d95 75%)",
    t1: "LOS NPCs", t2: "TE RECUERDAN", tag: "GTA 6", num: "18",
    escena: `${brazos(cara(pj("m2n", 860, 150, 1.15, { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" }), "m2n", { boca: BOCA.triste, cejas: 9 }), "m2n", { bI: 25, bD: -25, aI: -150, aD: 150 })}
      <div style="position:absolute; left:1090px; top:560px">${B.perro("m2p", { x: 0, y: 0, w: 230, color: "#78350f", mancha: "#451a03", espejo: true })}</div>
      ${B.bocadillo("m2b", "¡TÚ OTRA VEZ!", { x: 1060, y: 120, w: 420, size: 58 }).replace("style=\"left", "style=\"opacity:1; left")}
      ${brazos(cara(pj("m2pj", 1520, 470, 1.25, MASCOTA), "m2pj", { boca: BOCA.oh, cejas: -8 }), "m2pj", { bI: 150, bD: -150, aI: -30, aD: 30 })}`,
  },
  {
    id: "03-ciudad", fondo: "linear-gradient(180deg, #0ea5e9, #0c4a6e)",
    t1: "SECRETOS", t2: "DE LA CIUDAD", tag: "GTA 6", num: "19",
    escena: `<div style="position:absolute; left:0; right:0; top:560px; bottom:0; background:#0369a1; border-top:8px solid #0a0a0a"></div>
      <div style="position:absolute; left:640px; top:470px; width:300px; height:50px; background:#475569; border:6px solid #0a0a0a; transform-origin:0% 50%; transform:rotate(-68deg)"></div>
      <div style="position:absolute; left:940px; top:470px; width:300px; height:50px; background:#475569; border:6px solid #0a0a0a; transform-origin:100% 50%; transform:rotate(68deg)"></div>
      <div style="position:absolute; left:760px; top:150px">${K.velero("m3v", { x: 0, y: 0, w: 340, color: "#facc15" })}</div>
      <div style="position:absolute; left:1160px; top:120px; transform:rotate(8deg)">${K.qr("m3q", { x: 0, y: 0, d: 190, semilla: 4 })}</div>
      ${brazos(cara(pj("m3pj", 1520, 470, 1.25, MASCOTA), "m3pj", { boca: BOCA.abierta, cejas: -6 }), "m3pj", { bI: 100, aI: 10 })}`,
  },
];

const pagina = (m) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face { font-family:"Anton"; src:url("${f64("anton-latin-400-normal.woff2")}") format("woff2"); }
html,body { margin:0; width:1280px; height:720px; overflow:hidden; }
#lienzo { position:relative; width:1920px; height:1080px; transform:scale(${1280 / 1920}); transform-origin:0 0; background:${m.fondo}; overflow:hidden; }
${A.CSS}${B.CSS}
.pj-wrap { position:absolute; width:220px; height:480px; } .pj-esc { position:absolute; width:220px; height:480px; transform-origin:50% 100%; }
.boom { opacity:1; } .rayos { position:absolute; left:-500px; top:-920px; width:2920px; height:2920px; opacity:.12; background:repeating-conic-gradient(from 0deg at 50% 50%, #0a0a0a 0 7.5deg, transparent 7.5deg 15deg); }
.textos { position:absolute; left:60px; top:560px; z-index:20; }
.tag { position:absolute; left:60px; top:50px; padding:10px 34px 6px; border-radius:24px; background:#facc15; border:9px solid #0a0a0a; font-family:"Anton"; font-size:96px; color:#0a0a0a; z-index:20; box-shadow:0 12px 0 rgba(0,0,0,.4); transform:rotate(-4deg); }
.num { position:absolute; left:400px; top:10px; width:360px; text-align:center; font-family:"Anton"; font-size:260px; line-height:1; color:#fff; -webkit-text-stroke:22px #0a0a0a; paint-order:stroke fill; z-index:20; transform:rotate(-4deg); }
.t1, .t2 { font-family:"Anton"; line-height:.95; text-transform:uppercase; -webkit-text-stroke:20px #0a0a0a; paint-order:stroke fill; filter:drop-shadow(0 14px 0 rgba(0,0,0,.45)); }
.t1 { font-size:190px; color:#fff; } .t2 { font-size:170px; color:#facc15; }
</style></head><body><div id="lienzo"><div class="rayos"></div>${m.escena}
  <div class="tag">${m.tag}</div><div class="num">${m.num}</div>
  <div class="textos"><div class="t1">${m.t1}</div><div class="t2">${m.t2}</div></div></div></body></html>`;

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
