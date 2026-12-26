// Miniaturas verticales 1080x1920 de las series de terror (parte 1).
// Uso: node series-terror/miniaturas.mjs  → series-terror/miniaturas/*.png
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { icono, silueta, relojDigital } from "../scripts/terror.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const DIR = "/home/user/video-animado/series-terror";
const OUT = path.join(DIR, "miniaturas");
fs.mkdirSync(OUT, { recursive: true });
const fuente = (w) => `data:font/woff2;base64,${fs.readFileSync(`/home/user/video-animado/banners/inter-latin-${w}-normal.woff2`).toString("base64")}`;

const MINIS = [
  {
    id: "s1-llamada-p1", l1: "TE LLAMAS", l2: "A TI MISMA", l3: "A LAS 3:00",
    escena: `
      <div class="movil"><div class="pant"><div class="hora">03:00</div><div class="av">A</div><div class="nom">Ana</div><div class="det">Tu número</div>
      <div class="bot"><span class="r">${icono("phone-off", { size: 60, color: "#fff" })}</span><span class="v">${icono("phone", { size: 60, color: "#fff" })}</span></div></div></div>
      <div class="sombra-mano">${silueta("sm", 0, 0, 1.3, { ojos: "#ef4444" })}</div>`,
  },
  {
    id: "s2-piso-p1", l1: "NO EXISTE", l2: "EL PISO 13", l3: "…PERO LLAMAN",
    escena: `
      <div class="panel"><div class="b">14</div><div class="b rojo">13</div><div class="b">12</div></div>
      ${relojDigital("rd", "3:13", { x: 640, y: 1000, size: 140 })}
      <div class="pies"><i></i><i></i></div><div class="rendija"></div>`,
  },
  {
    id: "s3-pueblo-p1", l1: "ESTE PUEBLO", l2: "NO SALE", l3: "EN EL MAPA",
    escena: `
      <svg class="reloj" viewBox="0 0 100 100" width="300" height="300"><circle cx="50" cy="50" r="46" fill="#e7e5e4" stroke="#78716c" stroke-width="6"/>
      <line x1="50" y1="50" x2="50" y2="26" stroke="#1c1917" stroke-width="5" stroke-linecap="round" transform="rotate(182 50 50)"/>
      <line x1="50" y1="50" x2="50" y2="14" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" transform="rotate(24 50 50)"/><circle cx="50" cy="50" r="3.5" fill="#dc2626"/></svg>
      <div class="nino">${silueta("ni", 0, 0, 1.6, { ojos: "#e0f2fe", nino: true })}</div>
      <div class="pin">${icono("map-pin", { size: 150, color: "#ef4444", stroke: 2.4 })}<b>?</b></div>`,
  },
  // ---------------- parte 2 (una por rama)
  { id: "s1-llamada-p2a", parte: 2, gano: "a", l1: "UNA SOMBRA", l2: "SE PARA", l3: "EN SU PUERTA",
    escena: `<div class="puerta2"><i class="pomo2"></i></div><div class="rendija" style="left:250px;right:250px;top:1500px"></div>
      <div class="pies" style="left:390px;top:1484px"><i></i><i></i></div>
      <div class="ojos2" style="left:380px;top:1330px"><i></i><i></i></div>` },
  { id: "s1-llamada-p2b", parte: 2, gano: "b", l1: "LA MESA", l2: "PUESTA", l3: "PARA DOS",
    escena: `<div class="taza2"><i class="asa2"></i><i class="labios2"></i></div><div class="taza2 peq"><i class="asa2"></i></div>
      <div class="vapor2"><i></i><i></i><i></i></div>` },
  { id: "s2-piso-p2a", parte: 2, gano: "a", l1: "UNA LLAVE", l2: "13-B", l3: "HUELLAS DE NIÑO",
    escena: `<div class="llave2">${icono("key", { size: 420, color: "#ca8a04", stroke: 1.8 })}</div><div class="etq2">13-B</div>
      ${[0, 1, 2, 3].map((k) => `<div class="huella2" style="left:${200 + k * 170}px;top:${1460 - k * 50}px;transform:rotate(${k % 2 ? 8 : -8}deg) scale(${1 - k * 0.12})"></div>`).join("")}` },
  { id: "s2-piso-p2b", parte: 2, gano: "b", l1: "UNA PUERTA", l2: "SIN NÚMERO", l3: "ENTRE EL 12 Y 14",
    escena: `<div class="puerta2"><i class="pomo2"></i><i class="placa2">?</i></div><div class="rendija" style="left:250px;right:250px;top:1500px"></div>
      <div class="notas2">${icono("music", { size: 120, color: "#c7d2fe" })}${icono("music-2", { size: 100, color: "#c7d2fe" })}</div>` },
  { id: "s3-pueblo-p2a", parte: 2, gano: "a", l1: "EL PAQUETE", l2: "ES PARA ÉL", l3: "FECHADO AYER",
    escena: `<div class="caja2"><div class="et3"><div><span>PARA:</span> DANI</div><div><span>FECHA:</span> <b>AYER</b></div><i class="cod"></i></div></div>` },
  { id: "s3-pueblo-p2b", parte: 2, gano: "b", l1: "DA VUELTAS", l2: "EN CÍRCULO", l3: "SIN PODER SALIR",
    escena: `<svg class="circ2" viewBox="0 0 600 600" width="640" height="640"><circle cx="300" cy="300" r="230" fill="none" stroke="#1e293b" stroke-width="70"/><circle cx="300" cy="300" r="230" fill="none" stroke="#38bdf8" stroke-width="18" stroke-dasharray="40 30"/></svg>
      <div class="giro2">${icono("rotate-ccw", { size: 240, color: "#ef4444", stroke: 2.6 })}</div>
      <div class="cartel2"><small>BIENVENIDO A</small>SAN ALBINO</div>` },
];

const pagina = (m) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:G;src:url(${fuente(900)}) format("woff2");font-weight:900}
@font-face{font-family:G;src:url(${fuente(800)}) format("woff2");font-weight:800}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;font-family:G;font-weight:900;color:#fff;position:relative;
 background:radial-gradient(ellipse 700px 900px at 50% 62%, rgba(127,29,29,.55), rgba(10,3,3,1) 70%), #050303}
body:after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 60% 55% at 50% 55%, transparent 40%, rgba(0,0,0,.85) 80%);pointer-events:none}
.tit{position:absolute;left:50px;right:50px;top:200px;text-align:center;z-index:5}
.tit div{line-height:1;letter-spacing:-2px;text-shadow:0 10px 0 #000,0 0 50px rgba(0,0,0,.8)}
.l1{font-size:120px}.l2{display:inline-block;margin:16px 0;padding:8px 36px 18px;background:#dc2626;border-radius:24px;font-size:132px;transform:rotate(-2deg);box-shadow:0 14px 0 rgba(0,0,0,.6)}.l3{font-size:110px;color:#e7e5e4}
.parte{position:absolute;left:60px;top:1560px;z-index:6;font-size:58px;padding:14px 30px;border:6px solid #e7e5e4;border-radius:20px;color:#e7e5e4}
.ab{position:absolute;right:60px;top:1540px;z-index:6;display:flex;gap:16px}
.ab span{width:130px;height:130px;border-radius:26px;display:flex;align-items:center;justify-content:center;font-size:96px}
.ab .a{background:#dc2626}.ab .b{background:#e7e5e4;color:#0a0303}
.pie{position:absolute;left:0;right:0;top:1740px;z-index:6;text-align:center;font-size:56px;font-weight:800;color:#a8a29e}
.silueta{position:absolute}
.movil{position:absolute;left:300px;top:760px;width:400px;height:780px;border-radius:56px;background:#0b0b0f;border:10px solid #27272a;box-shadow:0 0 140px rgba(165,180,252,.45);transform:rotate(-6deg)}
.pant{position:absolute;inset:14px;border-radius:42px;background:linear-gradient(180deg,#1e1b4b,#0b0b18);display:flex;flex-direction:column;align-items:center;gap:14px;padding-top:50px}
.hora{font-size:48px;color:#c7d2fe}.av{width:170px;height:170px;border-radius:50%;background:#334155;display:flex;align-items:center;justify-content:center;font-size:90px}
.nom{font-size:70px}.det{font-size:50px;background:#dc2626;border-radius:16px;padding:4px 20px}
.bot{position:absolute;bottom:50px;left:0;right:0;display:flex;justify-content:space-around}.bot span{border-radius:50%;padding:24px;display:flex}.r{background:#dc2626}.v{background:#16a34a}
.sombra-mano{position:absolute;left:720px;top:900px;width:220px;height:480px;opacity:.95}
.panel{position:absolute;left:150px;top:820px;width:330px;padding:40px 0;border-radius:30px;background:linear-gradient(180deg,#3f3f46,#27272a);border:6px solid #52525b;display:flex;flex-direction:column;align-items:center;gap:30px}
.b{width:170px;height:170px;border-radius:50%;background:#18181b;border:8px solid #71717a;color:#d4d4d8;font-size:84px;display:flex;align-items:center;justify-content:center}
.b.rojo{border-color:#dc2626;color:#ef4444;box-shadow:0 0 80px rgba(220,38,38,.9)}
.reloj-dig{position:absolute;color:#ef4444;font-weight:900;text-shadow:0 0 40px rgba(239,68,68,.9)}
.rendija{position:absolute;left:560px;right:60px;top:1420px;height:18px;background:#fde68a;box-shadow:0 0 60px 20px rgba(253,230,138,.5)}
.pies{position:absolute;left:640px;top:1404px;width:300px;display:flex;justify-content:space-between;z-index:2}.pies i{width:115px;height:34px;background:#000;border-radius:12px}
.reloj{position:absolute;left:110px;top:860px;filter:drop-shadow(0 20px 40px rgba(0,0,0,.8));transform:rotate(-8deg)}
.nino{position:absolute;left:560px;top:880px;width:220px;height:480px}
.pin{position:absolute;left:190px;top:1220px;display:flex;align-items:center;gap:6px}.pin b{font-size:150px;color:#ef4444;text-shadow:0 0 40px rgba(220,38,38,.8)}
.gano{position:absolute;right:60px;top:1545px;z-index:6;display:flex;align-items:center;gap:18px;font-size:58px}
.gano span{width:120px;height:120px;border-radius:24px;display:flex;align-items:center;justify-content:center;font-size:90px}.gano .a{background:#dc2626}.gano .b{background:#e7e5e4;color:#0a0303}
.puerta2{position:absolute;left:240px;top:760px;width:600px;height:740px;background:#1c1917;border:14px solid #0c0a09}
.pomo2{position:absolute;right:50px;top:360px;width:40px;height:40px;border-radius:50%;background:#a8a29e}
.placa2{position:absolute;left:220px;top:60px;width:150px;height:100px;border:6px dashed #57534e;color:#ef4444;font-style:normal;font-size:80px;display:flex;align-items:center;justify-content:center}
.ojos2{position:absolute;width:320px;display:flex;justify-content:space-between;z-index:2}.ojos2 i{width:70px;height:34px;border-radius:50%;background:#f8fafc;box-shadow:0 0 40px 14px rgba(248,250,252,.55)}
.taza2{position:absolute;left:250px;top:880px;width:440px;height:500px;border-radius:20px 20px 120px 120px;background:#f5f5f4}
.taza2.peq{left:760px;top:1150px;width:180px;height:200px;border-radius:10px 10px 50px 50px;opacity:.8}
.asa2{position:absolute;right:-120px;top:100px;width:160px;height:220px;border:40px solid #f5f5f4;border-left:none;border-radius:0 110px 110px 0}
.taza2.peq .asa2{right:-50px;top:40px;width:60px;height:90px;border-width:18px}
.labios2{position:absolute;left:110px;top:10px;width:220px;height:90px;background:radial-gradient(ellipse 48% 30% at 30% 40%,#b91c1c 70%,transparent 72%),radial-gradient(ellipse 48% 30% at 70% 40%,#b91c1c 70%,transparent 72%),radial-gradient(ellipse 50% 34% at 50% 66%,#991b1b 70%,transparent 72%)}
.vapor2{position:absolute;left:380px;top:700px;display:flex;gap:50px}.vapor2 i{width:16px;height:150px;border-radius:8px;background:rgba(231,229,228,.6)}
.llave2{position:absolute;left:220px;top:800px;transform:rotate(-20deg)}
.etq2{position:absolute;left:580px;top:1130px;width:300px;height:170px;border-radius:16px;background:#e7e5e4;color:#1c1917;font-size:100px;display:flex;align-items:center;justify-content:center;transform:rotate(8deg)}
.huella2{position:absolute;width:110px;height:160px;background:radial-gradient(ellipse 34% 40% at 50% 62%,rgba(125,211,252,.7) 90%,transparent 100%),radial-gradient(circle at 28% 16%,rgba(125,211,252,.7) 12%,transparent 13%),radial-gradient(circle at 50% 10%,rgba(125,211,252,.7) 11%,transparent 12%),radial-gradient(circle at 72% 16%,rgba(125,211,252,.7) 10%,transparent 11%)}
.notas2{position:absolute;left:330px;top:960px;display:flex;gap:80px;opacity:.9}
.caja2{position:absolute;left:140px;top:800px;width:800px;height:700px;border-radius:20px;background:linear-gradient(135deg,#b45309,#92400e)}
.et3{position:absolute;left:70px;top:120px;width:660px;padding:40px;border-radius:16px;background:#fafaf9;color:#1c1917;font-size:70px;transform:rotate(-3deg)}
.et3 div{margin-bottom:24px}.et3 span{color:#57534e;font-weight:800}.et3 b{color:#dc2626;border:8px solid #dc2626;padding:0 16px;display:inline-block;transform:rotate(-8deg)}
.cod{display:block;height:90px;background:repeating-linear-gradient(90deg,#1c1917 0 6px,transparent 6px 12px,#1c1917 12px 16px,transparent 16px 26px)}
.circ2{position:absolute;left:220px;top:800px}.giro2{position:absolute;left:420px;top:1000px}
.cartel2{position:absolute;left:100px;top:1340px;width:500px;padding:20px;border-radius:18px;background:#166534;border:8px solid #f5f5f4;text-align:center;font-size:66px;transform:rotate(-4deg)}.cartel2 small{display:block;font-size:36px}
</style></head><body>
<div class="tit"><div class="l1">${m.l1}</div><div class="l2">${m.l2}</div><div class="l3">${m.l3}</div></div>
${m.escena}
<div class="parte">PARTE ${m.parte || 1}</div>
${m.gano ? `<div class="gano">GANÓ LA <span class="${m.gano}">${m.gano.toUpperCase()}</span></div>` : `<div class="ab"><span class="a">A</span><span class="b">B</span></div>`}
<div class="pie">${m.gano ? "Tú decidiste · vota la parte 3" : "Tú decides qué pasa"}</div>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
for (const m of MINIS) {
  await p.setContent(pagina(m), { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(OUT, `${m.id}.png`) });
  console.log("ok", m.id);
}
const imgs = MINIS.filter((m) => m.parte === 2).map((m) => `<img src="data:image/png;base64,${fs.readFileSync(path.join(OUT, `${m.id}.png`)).toString("base64")}" style="width:270px">`).join("");
await p.setViewportSize({ width: 1710, height: 500 });
await p.setContent(`<body style="margin:0;background:#222;display:flex;gap:15px;width:1710px">${imgs}</body>`);
await p.screenshot({ path: "/tmp/claude-0/s/162609388076/scratchpad/miniaturas-terror.png", fullPage: true });
await b.close();
