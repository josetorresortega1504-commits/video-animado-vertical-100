// Logo (800×800) y banner (2560×1440) de «Fact Nook», con la mascota del canal. Arte propio.
// Uso: node largos/marca-factnook.mjs → banners/factnook/*.png
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import * as A from "./arte.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const { T, icono, MASCOTA, BOCA } = A;
const RAIZ = "/home/user/video-animado/largos";
const OUT = "/home/user/video-animado/banners/factnook";
fs.mkdirSync(OUT, { recursive: true });
const f64 = (f) => `data:font/woff2;base64,${fs.readFileSync(path.join(RAIZ, "01-fisicas/video/assets/fonts", f)).toString("base64")}`;

const cara = (h, id, { boca = null, cejas = 0 } = {}) => {
  if (boca) h = h.replace(new RegExp(`(id="${id}-boca" d=")[^"]*`), `$1${boca}`);
  if (cejas) h = h.replace(`<g id="${id}-cejas">`, `<g id="${id}-cejas" transform="translate(0 ${cejas})">`);
  return h;
};
const brazos = (h, id, { bI = 0, bD = 0, aI = 0, aD = 0 } = {}) => h
  .replace(`<g id="${id}-brazoI">`, `<g id="${id}-brazoI" transform="rotate(${bI} 59 190)">`)
  .replace(`<g id="${id}-brazoD">`, `<g id="${id}-brazoD" transform="rotate(${bD} 161 190)">`)
  .replace(`<g id="${id}-anteI">`, `<g id="${id}-anteI" transform="rotate(${aI} 59 240)">`)
  .replace(`<g id="${id}-anteD">`, `<g id="${id}-anteD" transform="rotate(${aD} 161 240)">`);
const mascota = (id, x, y, s, pose = {}, gesto = {}) => brazos(cara(T.pj(`${id}w`, id, x, y, s, MASCOTA), id, gesto), id, pose);

const BASE = (w, h) => `
@font-face { font-family:"Anton"; src:url("${f64("anton-latin-400-normal.woff2")}") format("woff2"); }
@font-face { font-family:"Inter"; font-weight:900; src:url("${f64("inter-latin-900-normal.woff2")}") format("woff2"); }
html,body { margin:0; width:${w}px; height:${h}px; overflow:hidden; background:#0b1736; }
${A.CSS}
.pj-wrap { position:absolute; width:220px; height:480px; } .pj-esc { position:absolute; width:220px; height:480px; transform-origin:50% 100%; }
.abs { position:absolute; }
.puntos { position:absolute; inset:0; background-image:radial-gradient(rgba(255,255,255,.10) 2.2px, transparent 2.6px); background-size:26px 26px; }
.rayos { position:absolute; background:repeating-conic-gradient(from 0deg at 50% 50%, rgba(250,204,21,.10) 0 6deg, transparent 6deg 12deg); border-radius:50%; }
.chispa { position:absolute; width:var(--t); height:var(--t); background:#fde047; clip-path:polygon(50% 0, 61% 39%, 100% 50%, 61% 61%, 50% 100%, 39% 61%, 0 50%, 39% 39%); filter:drop-shadow(0 0 10px rgba(253,224,71,.8)); }
.pegatina { position:absolute; display:flex; align-items:center; justify-content:center; border-radius:50%; border:7px solid #0a0a0a; font-family:"Anton"; color:#0a0a0a; box-shadow:0 8px 0 rgba(0,0,0,.45); }
`;

// ---------------------------------------------------------------- LOGO 800×800
const logo = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE(800, 800)}
#l { position:relative; width:800px; height:800px; overflow:hidden; background:radial-gradient(circle at 50% 42%, #2563eb 0%, #1e3a8a 48%, #0b1736 78%); }
#disco { left:160px; top:110px; width:480px; height:480px; border-radius:50%; background:radial-gradient(circle at 38% 32%, #fef08a, #facc15 45%, #eab308 100%); border:12px solid #0a0a0a; box-shadow:0 0 0 14px #fff, 0 0 0 26px #0a0a0a, 0 0 80px 30px rgba(250,204,21,.35); }
#brillo { left:215px; top:160px; width:150px; height:80px; border-radius:50%; background:rgba(255,255,255,.55); transform:rotate(-30deg); filter:blur(2px); }
#cinta { left:70px; top:560px; width:660px; height:150px; }
#cinta .fondo { position:absolute; inset:0; background:#facc15; border:10px solid #0a0a0a; border-radius:28px; transform:rotate(-4deg); box-shadow:0 14px 0 rgba(0,0,0,.5); }
#cinta .txt { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:22px; font-family:"Anton"; font-size:112px; line-height:1; transform:rotate(-4deg); letter-spacing:2px; padding-top:6px; }
#cinta .a { color:#fff; -webkit-text-stroke:14px #0a0a0a; paint-order:stroke fill; }
#cinta .b { color:#2563eb; -webkit-text-stroke:14px #0a0a0a; paint-order:stroke fill; }
#bombilla { left:525px; top:100px; width:150px; height:150px; border-radius:50%; background:#fff; border:9px solid #0a0a0a; display:flex; align-items:center; justify-content:center; box-shadow:0 10px 0 rgba(0,0,0,.45), 0 0 50px rgba(253,224,71,.8); transform:rotate(12deg); }
</style></head><body><div id="l">
  <div class="rayos" style="left:-400px; top:-450px; width:1600px; height:1600px"></div>
  <div class="puntos"></div>
  <div class="abs" id="disco"></div><div class="abs" id="brillo"></div>
  <div class="abs" style="left:0; top:0; width:800px; height:800px; clip-path:circle(252px at 400px 350px)">
    ${mascota("lg", 290, 790, 2.45, { bD: -18 }, { boca: BOCA.abierta, cejas: -6 })}
  </div>
  <div class="abs" style="left:0; top:0; width:800px; height:350px; overflow:hidden">
    ${mascota("lg2", 290, 790, 2.45, {}, { boca: BOCA.abierta, cejas: -6 })}
  </div>
  <div class="abs" id="bombilla">${icono("lightbulb", { size: 100, color: "#eab308", stroke: 2.6 })}</div>
  <div class="pegatina" style="left:118px; top:180px; width:96px; height:96px; background:#38bdf8; font-size:64px; transform:rotate(-14deg)">?</div>
  <div class="chispa" style="--t:46px; left:190px; top:100px"></div>
  <div class="chispa" style="--t:30px; left:470px; top:60px"></div>
  <div class="chispa" style="--t:38px; left:680px; top:300px"></div>
  <div class="abs" id="cinta"><div class="fondo"></div><div class="txt"><span class="a">FACT</span><span class="b">NOOK</span></div></div>
</div></body></html>`;

// ---------------------------------------------------------------- BANNER 2560×1440 (zona segura 1546×423 centrada: x 507–2053, y 508–931)
const ICS = [["gamepad-2", 230, 250, 150, -14, "#38bdf8"], ["atom", 2250, 230, 150, 12, "#a78bfa"], ["landmark", 300, 1080, 140, 10, "#fb923c"],
  ["trophy", 2230, 1060, 140, -10, "#facc15"], ["rocket", 1200, 130, 120, 20, "#f472b6"], ["globe", 1500, 1200, 120, -8, "#34d399"],
  ["brain", 820, 1230, 120, 8, "#f472b6"], ["search", 1900, 170, 120, -12, "#e2e8f0"]];
const banner = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${BASE(2560, 1440)}
#b { position:relative; width:2560px; height:1440px; overflow:hidden; background:radial-gradient(ellipse at 50% 50%, #2563eb 0%, #1e3a8a 45%, #0b1736 85%); }
.ico { position:absolute; display:flex; align-items:center; justify-content:center; border-radius:36px; background:rgba(15,23,42,.55); border:6px solid rgba(255,255,255,.18); }
#marco { left:500px; top:500px; width:1560px; height:440px; border-radius:60px; background:linear-gradient(180deg, #0f1f4d, #0b1736); border:12px solid #0a0a0a; box-shadow:0 0 0 10px #facc15, 0 0 0 20px #0a0a0a, 0 30px 0 10px rgba(0,0,0,.45), 0 0 140px rgba(250,204,21,.25); overflow:hidden; }
#marco .puntos { opacity:.6; }
#tit { left:870px; top:528px; font-family:"Anton"; font-size:230px; line-height:1; letter-spacing:4px; white-space:nowrap; filter:drop-shadow(0 14px 0 rgba(0,0,0,.5)); }
#tit .a { color:#fff; -webkit-text-stroke:22px #0a0a0a; paint-order:stroke fill; }
#tit .b { color:#facc15; -webkit-text-stroke:22px #0a0a0a; paint-order:stroke fill; }
#lema { left:880px; top:770px; font-family:"Inter"; font-weight:900; font-size:58px; color:#e0f2fe; letter-spacing:1px; white-space:nowrap; }
#lema b { color:#facc15; }
#temas { left:880px; top:852px; display:flex; gap:20px; }
#temas span { padding:10px 26px 8px; border-radius:40px; border:5px solid #0a0a0a; font-family:"Anton"; font-size:40px; color:#0a0a0a; box-shadow:0 6px 0 rgba(0,0,0,.4); letter-spacing:1px; }
</style></head><body><div id="b">
  <div class="rayos" style="left:-220px; top:-780px; width:3000px; height:3000px; opacity:.9"></div>
  <div class="puntos"></div>
  ${ICS.map(([ic, x, y, s, r, c]) => `<div class="ico" style="left:${x}px; top:${y}px; width:${s + 60}px; height:${s + 60}px; transform:rotate(${r}deg)">${icono(ic, { size: s, color: c, stroke: 2 })}</div>`).join("")}
  ${[[700, 300, 50], [1750, 360, 36], [2420, 700, 44], [120, 700, 40], [1080, 1120, 34], [2000, 1250, 42]].map(([x, y, t]) => `<div class="chispa" style="--t:${t}px; left:${x}px; top:${y}px"></div>`).join("")}
  <div class="abs" id="marco"><div class="puntos"></div></div>
  <div class="abs" style="left:520px; top:470px; width:360px; height:480px; overflow:hidden; border-radius:0 0 50px 50px">
    ${mascota("bn", 560 - 520 + 30, 60, 1.25, { bI: 150, aI: -40 }, { boca: BOCA.abierta, cejas: -6 })}
  </div>
  <div class="abs" style="left:520px; top:200px; width:360px; height:320px; overflow:hidden">
    ${mascota("bn2", 560 - 520 + 30, 60 + 270, 1.25, { bI: 150, aI: -40 }, { boca: BOCA.abierta, cejas: -6 })}
  </div>
  <div class="abs" id="tit"><span class="a">FACT </span><span class="b">NOOK</span></div>
  <div class="abs" id="lema">Mind-blowing facts, <b>animated.</b></div>
  <div class="abs" id="temas"><span style="background:#38bdf8">GAMING</span><span style="background:#a78bfa">SCIENCE</span><span style="background:#fb923c">HISTORY</span><span style="background:#34d399">WEIRD FACTS</span></div>
</div></body></html>`;

const nav = await chromium.launch();
for (const [n, html, w, h] of [["logo-factnook", logo, 800, 800], ["banner-factnook", banner, 2560, 1440]]) {
  const p = await nav.newPage({ viewport: { width: w, height: h } });
  fs.writeFileSync(path.join(OUT, `${n}.html`), html);
  await p.setContent(html, { waitUntil: "load" });
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(OUT, `${n}.png`) });
  console.log(path.join(OUT, `${n}.png`));
  await p.close();
}
await nav.close();
