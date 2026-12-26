// Genera banner-es.png y banner-en.png (2560x1440, formato YouTube)
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const ICONOS = "/home/user/video-animado/lib/node_modules/lucide-static/icons/";
const ic = (n, size, color, sw = 1.6) => fs.readFileSync(ICONOS + n + ".svg", "utf8")
  .replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
  .replace(/stroke="currentColor"/, `stroke="${color}"`).replace(/stroke-width="2"/, `stroke-width="${sw}"`);

const TEXTOS = {
  es: { nombre: ["El Rincón", "del Dato"], lema: "Datos curiosos que no sabías", chips: ["Videojuegos", "Ciencia", "Historia", "Récords"] },
  en: { nombre: ["Fact", "Nook"], lema: "Curious facts you didn't know", chips: ["Gaming", "Science", "History", "Records"] },
};

// Iconos flotando en las paredes (fuera de la zona segura: se ven en ordenador y TV)
const FLOT = [
  ["gamepad-2", 300, 230, 150, "#22c55e", -12], ["globe", 120, 640, 120, "#60a5fa", 8],
  ["rocket", 380, 1080, 130, "#f59e0b", -20], ["brain", 2180, 240, 150, "#a78bfa", 10],
  ["trophy", 2350, 650, 125, "#facc15", -8], ["chart-column", 2120, 1060, 130, "#22c55e", 6],
  ["search", 720, 150, 90, "#94a3b8", 0], ["hourglass", 1760, 140, 90, "#94a3b8", 12],
  ["sparkles", 600, 1200, 80, "#22c55e", 0], ["atom", 1900, 1230, 90, "#60a5fa", 0],
];
const SIGNOS = [[520, 420, 70, "?"], [2010, 430, 80, "!"], [180, 960, 60, "?"], [2440, 980, 64, "?"], [1000, 1250, 54, "!"], [1500, 70, 56, "?"]];

const html = (k) => { const t = TEXTOS[k]; return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:Inter;font-weight:800;src:url(inter-latin-800-normal.woff2)}
@font-face{font-family:Inter;font-weight:900;src:url(inter-latin-900-normal.woff2)}
*{margin:0;padding:0;box-sizing:border-box}
body{width:2560px;height:1440px;overflow:hidden;background:#05080d;font-family:Inter}
.escena{position:absolute;inset:0;perspective:1100px;perspective-origin:1280px 560px;overflow:hidden}
.plano{position:absolute;background-color:#0a1018;
 background-image:linear-gradient(rgba(34,197,94,.20) 2px,transparent 2px),linear-gradient(90deg,rgba(34,197,94,.20) 2px,transparent 2px);
 background-size:110px 110px}
/* el rincón: dos paredes que se juntan en el centro y un suelo */
.izq{width:2600px;height:1650px;border-bottom:5px solid #22c55e;box-shadow:0 8px 40px rgba(34,197,94,.5);left:-1320px;top:-640px;transform-origin:100% 50%;transform:rotateY(55deg)}
.der{width:2600px;height:1650px;border-bottom:5px solid #22c55e;box-shadow:0 8px 40px rgba(34,197,94,.5);left:1280px;top:-640px;transform-origin:0% 50%;transform:rotateY(-55deg)}
.suelo{width:5200px;height:2600px;left:-1320px;top:1010px;transform-origin:50% 0%;transform:rotateX(78deg);
 background-image:linear-gradient(rgba(34,197,94,.28) 2px,transparent 2px),linear-gradient(90deg,rgba(34,197,94,.28) 2px,transparent 2px)}
.arista{position:absolute;left:1279px;top:0;width:3px;height:1012px;background:linear-gradient(#22c55e00,#22c55eee);box-shadow:0 0 24px #22c55e}
.luz{position:absolute;left:1280px;top:600px;width:2400px;height:1500px;transform:translate(-50%,-50%);
 background:radial-gradient(ellipse at center,rgba(34,197,94,.30),rgba(34,197,94,.08) 35%,transparent 62%)}
.vineta{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 45%,rgba(0,0,0,.75) 100%)}
.f{position:absolute;filter:drop-shadow(0 0 22px var(--c));opacity:.85}
.s{position:absolute;font-weight:900;color:#22c55e;opacity:.35;text-shadow:0 0 30px #22c55e}
/* zona segura de YouTube: 1546x423 centrada */
.seguro{position:absolute;left:507px;top:508px;width:1546px;height:423px;display:flex;align-items:center;justify-content:center;gap:48px}
.placa{position:absolute;left:470px;top:490px;width:1620px;height:460px;border-radius:48px;
 background:rgba(5,9,14,.78);border:3px solid rgba(34,197,94,.55);box-shadow:0 0 80px rgba(34,197,94,.35),inset 0 0 60px rgba(34,197,94,.08)}
.bombilla{width:220px;height:220px;border-radius:50%;display:grid;place-items:center;flex:none;
 background:radial-gradient(circle,rgba(250,204,21,.35),rgba(250,204,21,.05) 65%,transparent 72%);filter:drop-shadow(0 0 30px #facc15)}
.titulo{font-weight:900;font-size:124px;line-height:1;letter-spacing:-3px;white-space:nowrap;color:#f8fafc;text-shadow:0 6px 30px rgba(0,0,0,.6)}
.titulo b{color:#22c55e;text-shadow:0 0 40px rgba(34,197,94,.6)}
.lema{font-weight:800;font-size:46px;color:#cbd5e1;margin-top:14px}
.chips{display:flex;gap:16px;margin-top:20px}
.chip{font-weight:800;font-size:30px;color:#22c55e;border:2px solid rgba(34,197,94,.6);border-radius:40px;padding:8px 24px;background:rgba(34,197,94,.1)}
</style></head><body><div class="escena">
<div class="plano suelo"></div><div class="plano izq"></div><div class="plano der"></div>
</div><div class="arista"></div><div class="luz"></div>
${FLOT.map(([n,x,y,s,c,r])=>`<div class="f" style="left:${x}px;top:${y}px;--c:${c};transform:rotate(${r}deg)">${ic(n,s,c)}</div>`).join("")}
${SIGNOS.map(([x,y,s,g])=>`<div class="s" style="left:${x}px;top:${y}px;font-size:${s}px">${g}</div>`).join("")}
<div class="vineta"></div>
<div class="placa"></div>
<div class="seguro"><div class="bombilla">${ic("lightbulb",150,"#facc15",1.8)}</div>
<div><div class="titulo">${t.nombre[0]} <b>${t.nombre[1]}</b></div><div class="lema">${t.lema}</div>
<div class="chips">${t.chips.map(c=>`<span class="chip">${c}</span>`).join("")}</div></div></div>
</body></html>`; };

const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 2560, height: 1440 } });
for (const k of ["es", "en"]) {
  // en: azul (#3b82f6) para ir a juego con su foto de perfil
  const h = k === "en" ? html(k).replaceAll("#22c55e","#3b82f6").replaceAll("34,197,94","59,130,246").replace("background-color:#0a1018","background-color:#0a0f1c") : html(k);
  fs.writeFileSync(`banner-${k}.html`, h);
  await p.goto("file://" + process.cwd() + `/banner-${k}.html`); await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: `banner-${k}.png` });
  // vista de móvil (solo zona segura) para comprobar
  await p.screenshot({ path: `movil-${k}.png`, clip: { x: 507, y: 508, width: 1546, height: 423 } });
}
await b.close(); console.log("ok");
