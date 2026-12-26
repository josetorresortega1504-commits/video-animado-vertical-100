// Miniaturas verticales 1080x1920 para los Shorts del canal en español.
// Uso: node banners/generar_miniaturas.mjs  → banners/miniaturas/NN-*.png
import fs from "fs";
import path from "path";
import { createRequire } from "module";
import { icono, personaje, BOCA, VERDE } from "../scripts/motor.mjs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const DIR = "/home/user/video-animado/banners";
const OUT = path.join(DIR, "miniaturas");
fs.mkdirSync(OUT, { recursive: true });
const fuente = (w) => `data:font/woff2;base64,${fs.readFileSync(path.join(DIR, `inter-latin-${w}-normal.woff2`)).toString("base64")}`;

// Muñeco del canal con cara de sorpresa y brazos en alto (o en otra pose)
function muneco({ x, y, escala = 1.35, boca = BOCA.abierta, brazos = "arriba", colores = VERDE, espejo = false }) {
  let svg = personaje("pj", colores);
  svg = svg.replace(/(id="pj-boca"[^>]*?) d="[^"]*"/, `$1 d="${boca}"`).replace(/ d="[^"]*"([^>]*id="pj-boca")/, ` d="${boca}"$1`);
  const rot = brazos === "arriba" ? [150, -150] : brazos === "cabeza" ? [165, -165] : brazos === "senala" ? [0, -120] : [0, 0];
  svg = svg.replace('id="pj-brazoI"', `id="pj-brazoI" transform="rotate(${rot[0]} 59 190)"`)
           .replace('id="pj-brazoD"', `id="pj-brazoD" transform="rotate(${rot[1]} 161 190)"`)
           .replace('id="pj-cejas"', 'id="pj-cejas" transform="translate(0 -9)"');
  return `<div class="pj" style="left:${x}px; top:${y}px; transform:scale(${espejo ? -escala : escala}, ${escala})">${svg}</div>`;
}
const caja = (x, y, esc = 1, extra = "") => `<div class="caja" style="left:${x}px; top:${y}px; transform:scale(${esc}) ${extra}"><div class="portada"><div class="sol"></div><div class="tit">GTA<br>VI</div></div></div>`;
const sello = (txt, x, y, { color = "#ef4444", rot = -8, size = 92 } = {}) =>
  `<div class="sello" style="left:${x}px; top:${y}px; transform:rotate(${rot}deg); color:${color}; border-color:${color}; font-size:${size}px">${txt}</div>`;
const disco = (ic, x, y, { fondo = "#fff", color = "#0b0d12", size = 240, icon = 140, rot = 0 } = {}) =>
  `<div class="disco" style="left:${x}px; top:${y}px; width:${size}px; height:${size}px; background:${fondo}; transform:rotate(${rot}deg)">${icono(ic, { size: icon, color, stroke: 2.4 })}</div>`;
const flot = (ic, x, y, size, color, rot = 0) => `<div class="flot" style="left:${x}px; top:${y}px; transform:rotate(${rot}deg)">${icono(ic, { size, color, stroke: 2.4 })}</div>`;

// tema: color de fondo; titular: líneas [texto, estilo] (estilo: blanco | caja-<color>)
const MINIS = [
  {
    id: "01-records", tema: "34,197,94",
    linea1: ["GTA 6 GANÓ", "blanco", 104], linea2: ["3.790", "caja-verde", 220], linea3: ["MILLONES", "blanco", 150],
    pie: "¡EN UN SOLO DÍA!", colorPie: "#facc15",
    escena: `
      ${caja(90, 860, 1.05, "rotate(-8deg)")}
      ${flot("banknote", 820, 790, 150, "#22c55e", -14)}
      ${flot("banknote", 740, 920, 150, "#4ade80", 12)}
      ${disco("trophy", 760, 1120, { fondo: "#facc15", size: 230, icon: 130, rot: 8 })}
      ${muneco({ x: 400, y: 1050 })}`,
  },
  {
    id: "02-dinero", tema: "34,197,94",
    linea1: ["EL GLITCH", "caja-roja", 150], linea2: ["QUE TE HACÍA", "blanco", 104], linea3: ["RICO", "caja-verde", 210],
    pie: "funcionó 19 días", colorPie: "#facc15",
    escena: `
      <div class="bolsa-g" style="left:90px; top:930px">${bolsaSVG()}</div>
      <div class="multi" style="left:330px; top:1290px">×3</div>
      ${flot("banknote", 850, 820, 150, "#22c55e", 16)}
      ${flot("banknote", 160, 800, 140, "#4ade80", -12)}
      ${muneco({ x: 560, y: 1050 })}`,
  },
  {
    id: "03-primera-persona", tema: "34,197,94",
    linea1: ["GTA 6", "blanco", 120], linea2: ["SIN PRIMERA", "blanco", 120], linea3: ["PERSONA", "caja-roja", 160],
    pie: "…pero hay un TRUCO", colorPie: "#4ade80",
    escena: `
      <div class="vista" style="left:80px; top:860px"><div class="cielo"></div><div class="suelo"></div><div class="via"></div><div class="volante"></div></div>
      ${disco("eye", 110, 1310, { size: 210, icon: 130 })}
      ${disco("lock-open", 340, 1370, { fondo: "#22c55e", color: "#fff", size: 170, icon: 100, rot: -10 })}
      ${muneco({ x: 640, y: 1050, brazos: "senala", espejo: true })}`,
  },
  {
    id: "04-filtracion", tema: "239,68,68",
    linea1: ["HACKEÓ", "caja-roja", 170], linea2: ["GTA 6", "blanco", 170], linea3: ["CON 17 AÑOS", "blanco", 112],
    pie: "desde un hotel 🏨", colorPie: "#facc15",
    escena: `
      <div class="pantalla" style="left:80px; top:880px">${Array.from({ length: 7 }, (_, i) => `<i style="width:${[78, 55, 88, 40, 70, 60, 82][i]}%"></i>`).join("")}</div>
      ${disco("skull", 440, 830, { fondo: "#0b0d12", color: "#ef4444", size: 220, icon: 140, rot: -10 })}
      ${sello("FILTRADO", 80, 1320, { rot: -7, size: 100 })}
      ${muneco({ x: 650, y: 1050, brazos: "cabeza", boca: BOCA.oh })}`,
  },
  {
    id: "05-bugs", tema: "239,68,68",
    linea1: ["LOS 4 BUGS", "caja-roja", 150], linea2: ["MÁS LOCOS", "blanco", 140], linea3: ["DE GTA 6", "blanco", 140],
    pie: "¿te pasó alguno?", colorPie: "#facc15",
    escena: `
      ${disco("siren", 80, 860, { fondo: "#ef4444", color: "#fff", size: 230, icon: 140, rot: -8 })}
      ${disco("snowflake", 330, 1080, { fondo: "#e0f2fe", color: "#0284c7", size: 200, icon: 120, rot: 8 })}
      ${disco("car", 90, 1300, { fondo: "#f97316", color: "#fff", size: 210, icon: 130, rot: 24 })}
      ${flot("bug", 400, 840, 150, "#ef4444", 18)}
      ${flot("bug", 360, 1390, 120, "#ef4444", -22)}
      ${flot("bug", 920, 860, 110, "#ef4444", 10)}
      ${muneco({ x: 600, y: 1050, brazos: "cabeza", boca: BOCA.oh })}`,
  },
  {
    id: "06-retrasos", tema: "239,68,68",
    linea1: ["GTA 6", "blanco", 150], linea2: ["RETRASADO", "caja-roja", 160], linea3: ["2 VECES", "blanco", 150],
    pie: "13 años de espera", colorPie: "#facc15",
    escena: `
      ${caja(110, 870, 1.05, "rotate(-6deg)")}
      ${sello("RETRASADO", 50, 1110, { rot: -12, size: 84 })}
      <div class="multi amarillo" style="left:440px; top:1300px">×2</div>
      ${disco("hourglass", 820, 820, { fondo: "#facc15", size: 200, icon: 120, rot: 10 })}
      ${muneco({ x: 640, y: 1050, boca: BOCA.triste, brazos: "cabeza" })}`,
  },
  {
    id: "07-trailers", tema: "239,68,68",
    linea1: ["EL TRÁILER", "blanco", 140], linea2: ["93 MILLONES", "caja-roja", 128], linea3: ["EN 24 HORAS", "blanco", 124],
    pie: "¡y se filtró antes!", colorPie: "#facc15",
    escena: `
      ${caja(90, 860, 1.0, "rotate(-8deg)")}
      ${disco("play", 420, 1220, { fondo: "#ef4444", color: "#fff", size: 220, icon: 120, rot: 0 })}
      ${disco("eye", 110, 1320, { size: 190, icon: 110, rot: -8 })}
      ${flot("flame", 860, 820, 150, "#f97316", 12)}
      ${muneco({ x: 650, y: 1050 })}`,
  },
  {
    id: "08-musica", tema: "34,197,94",
    linea1: ["GTA 6", "blanco", 150], linea2: ["+ THE WEEKND", "caja-verde", 100], linea3: ["CANCIÓN NUEVA", "blanco", 100],
    pie: "y la firma Justice 🎧", colorPie: "#facc15",
    escena: `
      ${disco("disc-3", 90, 860, { fondo: "#0b0d12", color: "#22c55e", size: 300, icon: 200, rot: -10 })}
      ${disco("headphones", 300, 1220, { fondo: "#22c55e", color: "#fff", size: 220, icon: 130, rot: 8 })}
      ${flot("music", 440, 1060, 130, "#4ade80", 14)}
      ${flot("music-2", 90, 1300, 120, "#facc15", -12)}
      ${muneco({ x: 650, y: 1050, brazos: "senala", espejo: true })}`,
  },
  {
    id: "09-mariah", tema: "239,68,68",
    linea1: ["MARIAH CAREY", "blanco", 104], linea2: ["Nº1", "caja-verde", 220], linea3: ["OTRA VEZ", "blanco", 150],
    pie: "102 semanas: récord", colorPie: "#facc15",
    escena: `
      ${disco("tree-pine", 90, 880, { fondo: "#16a34a", color: "#fff", size: 260, icon: 170, rot: -6 })}
      ${disco("gift", 330, 1230, { fondo: "#ef4444", color: "#fff", size: 220, icon: 130, rot: 10 })}
      ${flot("snowflake", 420, 1030, 120, "#e0f2fe", 10)}
      ${flot("music", 110, 1320, 130, "#facc15", -12)}
      ${flot("snowflake", 900, 900, 100, "#e0f2fe", -14)}
      ${muneco({ x: 650, y: 1050 })}`,
  },
  {
    id: "10-bad-bunny", tema: "34,197,94",
    linea1: ["BAD BUNNY", "blanco", 150], linea2: ["5 VECES", "caja-verde", 200], linea3: ["Nº1 DEL MUNDO", "blanco", 116],
    pie: "nadie lo había hecho", colorPie: "#facc15",
    escena: `
      ${disco("trophy", 90, 870, { fondo: "#facc15", size: 280, icon: 180, rot: -8 })}
      ${disco("headphones", 330, 1240, { fondo: "#22c55e", color: "#fff", size: 210, icon: 120, rot: 10 })}
      ${flot("crown", 440, 860, 140, "#facc15", 14)}
      ${flot("music", 100, 1330, 120, "#4ade80", -12)}
      ${muneco({ x: 650, y: 1050 })}`,
  },
  {
    id: "11-djo", tema: "239,68,68",
    linea1: ["LA CANCIÓN Nº1", "blanco", 112], linea2: ["ES DE 2022", "caja-roja", 150], linea3: ["¡Y CANTA UN ACTOR!", "blanco", 84],
    pie: "¿sabes quién es?", colorPie: "#facc15",
    escena: `
      ${disco("smartphone", 90, 870, { fondo: "#0b0d12", color: "#fff", size: 260, icon: 160, rot: -8 })}
      ${disco("clapperboard", 320, 1240, { fondo: "#ef4444", color: "#fff", size: 210, icon: 120, rot: 10 })}
      ${flot("heart", 420, 860, 130, "#ef4444", 12)}
      ${flot("heart", 110, 1330, 110, "#f472b6", -14)}
      ${flot("trending-up", 870, 810, 130, "#22c55e", 0)}
      ${muneco({ x: 650, y: 1050, boca: BOCA.oh, brazos: "cabeza" })}`,
  },
];

function bolsaSVG() {
  return `<svg viewBox="0 0 260 280" width="340" height="366" overflow="visible">
  <path d="M86 70 C70 40 100 20 130 34 C160 20 190 40 174 70 Z" fill="#a16207" stroke="#141821" stroke-width="7" stroke-linejoin="round"/>
  <path d="M80 72 L180 72 L176 92 L84 92 Z" fill="#713f12" stroke="#141821" stroke-width="7" stroke-linejoin="round"/>
  <path d="M84 92 C20 130 18 262 130 266 C242 262 240 130 176 92 Z" fill="#ca8a04" stroke="#141821" stroke-width="7" stroke-linejoin="round"/>
  <text x="130" y="215" text-anchor="middle" font-family="G" font-weight="900" font-size="120" fill="#141821">$</text></svg>`;
}

const linea = ([txt, estilo, size]) => {
  if (estilo === "blanco") return `<div class="l blanco" style="font-size:${size}px">${txt}</div>`;
  const color = { "caja-roja": "#ef4444", "caja-verde": "#22c55e" }[estilo];
  return `<div class="l"><span class="caja-t" style="font-size:${size}px; background:${color}">${txt}</span></div>`;
};

const pagina = (m) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:G;src:url(${fuente(800)}) format("woff2");font-weight:800}
@font-face{font-family:G;src:url(${fuente(900)}) format("woff2");font-weight:900}
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1920px;overflow:hidden;font-family:G;font-weight:900;color:#fff;position:relative;
 background:radial-gradient(ellipse 900px 800px at 50% 62%,rgba(${m.tema},.42),rgba(${m.tema},.08) 55%,transparent 75%),
 linear-gradient(rgba(255,255,255,.05) 2px,transparent 2px) 0 0/90px 90px,
 linear-gradient(90deg,rgba(255,255,255,.05) 2px,transparent 2px) 0 0/90px 90px,#07090d}
.titular{position:absolute;left:60px;right:60px;top:230px;display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}
.l{line-height:1;letter-spacing:-2px}
.blanco{text-shadow:0 10px 0 #000,0 0 40px rgba(0,0,0,.6)}
.caja-t{display:inline-block;padding:6px 34px 14px;border-radius:26px;transform:rotate(-3deg);box-shadow:0 14px 0 rgba(0,0,0,.55);color:#fff;-webkit-text-stroke:0}
.pie{position:absolute;left:60px;right:60px;top:1560px;text-align:center;font-size:84px;text-shadow:0 8px 0 #000}
.marca{position:absolute;left:0;right:0;top:1700px;text-align:center;font-size:46px;font-weight:800;color:rgba(255,255,255,.75)}
.pj{position:absolute;width:220px;height:480px;transform-origin:50% 100%;filter:drop-shadow(0 20px 30px rgba(0,0,0,.6))}
.pj svg{overflow:visible}
.caja{position:absolute;width:320px;height:420px;border-radius:26px;background:#fff;padding:14px;box-shadow:0 30px 60px rgba(0,0,0,.6);transform-origin:50% 50%}
.portada{position:relative;width:100%;height:100%;border-radius:16px;overflow:hidden;background:linear-gradient(160deg,#ff4fa3 0%,#ff8a3d 45%,#5b2bff 100%)}
.sol{position:absolute;left:50%;top:62%;width:220px;height:220px;margin:-110px 0 0 -110px;border-radius:50%;background:rgba(255,236,160,.75)}
.tit{position:absolute;left:0;right:0;top:40px;text-align:center;font-size:96px;line-height:.95;color:#1a0b3d}
.sello{position:absolute;padding:10px 34px;border:12px solid;border-radius:22px;background:rgba(255,255,255,.95);letter-spacing:2px;box-shadow:0 16px 40px rgba(0,0,0,.6)}
.disco{position:absolute;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 20px 50px rgba(0,0,0,.6),0 0 0 10px rgba(255,255,255,.12)}
.flot{position:absolute;filter:drop-shadow(0 10px 18px rgba(0,0,0,.7))}
.multi{position:absolute;font-size:170px;color:#22c55e;text-shadow:0 10px 0 #000;transform:rotate(-8deg)}
.multi.amarillo{color:#facc15}
.bolsa-g{position:absolute;filter:drop-shadow(0 24px 40px rgba(0,0,0,.6))}
.pantalla{position:absolute;width:420px;height:300px;border-radius:24px;background:#0b0d12;border:10px solid #334155;padding:30px;display:flex;flex-direction:column;gap:14px;box-shadow:0 30px 60px rgba(0,0,0,.6)}
.pantalla i{display:block;height:16px;border-radius:8px;background:#22c55e;box-shadow:0 0 14px rgba(34,197,94,.8)}
.vista{position:absolute;width:520px;height:420px;border-radius:30px;overflow:hidden;border:12px solid #fff;box-shadow:0 30px 60px rgba(0,0,0,.6)}
.cielo{position:absolute;inset:0 0 45% 0;background:linear-gradient(#ff4fa3,#ff8a3d)}
.suelo{position:absolute;inset:55% 0 0 0;background:#2a1b4d}
.via{position:absolute;left:50%;top:55%;width:0;height:0;margin-left:-180px;border-left:180px solid transparent;border-right:180px solid transparent;border-bottom:190px solid #334155}
.volante{position:absolute;left:50%;top:290px;width:420px;height:420px;margin-left:-210px;border-radius:50%;border:34px solid #111}
</style></head><body>
<div class="titular">${linea(m.linea1)}${linea(m.linea2)}${linea(m.linea3)}</div>
${m.escena}
<div class="pie" style="color:${m.colorPie}">${m.pie}</div>
<div class="marca">@ElRinconDelDatoYT</div>
</body></html>`;

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
const SOLO = process.argv[2] ? MINIS.filter((m) => m.id >= process.argv[2]) : MINIS;
for (const m of SOLO) {
  await p.setContent(pagina(m), { waitUntil: "load" });
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: path.join(OUT, `${m.id}.png`) });
  console.log("ok", m.id);
}
// hoja de contacto para revisar
const imgs = SOLO.map((m) => `<img src="data:image/png;base64,${fs.readFileSync(path.join(OUT, `${m.id}.png`)).toString("base64")}" style="width:360px">`).join("");
await p.setViewportSize({ width: 1110, height: 1300 });
await p.setContent(`<body style="margin:0;background:#222;display:flex;flex-wrap:wrap;gap:15px;padding:0;width:1110px">${imgs}</body>`);
await p.screenshot({ path: "/tmp/claude-0/s/162609388076/scratchpad/miniaturas-hoja.png", fullPage: true });
await b.close();
