// Foto de perfil 800x800 (YouTube la recorta en círculo)
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const bulb = fs.readFileSync("/home/user/video-animado/lib/node_modules/lucide-static/icons/lightbulb.svg","utf8")
  .replace('width="24"','width="400"').replace('height="24"','height="400"').replace('stroke="currentColor"','stroke="#facc15"').replace('stroke-width="2"','stroke-width="2.1"');
const plantilla = `<!DOCTYPE html><html><head><style>
*{margin:0;padding:0}body{width:800px;height:800px;overflow:hidden;background:#05080d}
.fondo{position:absolute;inset:0;background:
 radial-gradient(circle at 50% 50%,rgba(34,197,94,.35),rgba(34,197,94,.06) 45%,transparent 70%),
 linear-gradient(rgba(34,197,94,.16) 2px,transparent 2px) 0 0/80px 80px,
 linear-gradient(90deg,rgba(34,197,94,.16) 2px,transparent 2px) 0 0/80px 80px,#07110c}
/* el "rincón": una esquina en L que abraza la bombilla */
.rincon{position:absolute;left:150px;top:150px;width:500px;height:500px;border-left:46px solid #22c55e;border-bottom:46px solid #22c55e;border-bottom-left-radius:40px;
 filter:drop-shadow(0 0 26px rgba(34,197,94,.9))}
.halo{position:absolute;left:400px;top:375px;width:520px;height:520px;transform:translate(-50%,-50%);border-radius:50%;
 background:radial-gradient(circle,rgba(250,204,21,.45),rgba(250,204,21,.08) 55%,transparent 70%)}
.bulb{position:absolute;left:400px;top:375px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 30px #facc15)}
.chispa{position:absolute;width:26px;height:26px;border-radius:50%;background:#facc15;filter:drop-shadow(0 0 14px #facc15)}
</style></head><body><div class="fondo"></div><div class="halo"></div><div class="rincon"></div>
<div class="bulb">${bulb}</div>
<div class="chispa" style="left:560px;top:190px"></div><div class="chispa" style="left:610px;top:270px;width:16px;height:16px"></div>
</body></html>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:800,height:800} });
// es: verde · en: azul (#3b82f6 = 59,130,246)
const VERS = { es: plantilla, en: plantilla.replaceAll("#22c55e","#3b82f6").replaceAll("34,197,94","59,130,246").replace("#07110c","#070c16") };
for (const [k, html] of Object.entries(VERS)) {
  fs.writeFileSync(`perfil-${k}.html`, html);
  await p.goto("file://"+process.cwd()+`/perfil-${k}.html`); await p.screenshot({ path:`perfil-${k}.png` });
}
const img = (k,w)=>`<img src="data:image/png;base64,${fs.readFileSync(`perfil-${k}.png`).toString("base64")}" style="width:${w}px;border-radius:50%">`;
// vista previa: recorte circular como lo enseña YouTube
await p.setContent(`<body style="margin:0;background:#fff;width:800px;height:340px;display:flex;gap:30px;align-items:center;padding:30px;box-sizing:border-box">${img("es",280)}${img("es",64)}${img("en",280)}${img("en",64)}</body>`);
await p.screenshot({ path:"/tmp/claude-0/s/162609388076/scratchpad/perfil-circulo.png", clip:{x:0,y:0,width:800,height:340} });
await b.close(); console.log("ok");
