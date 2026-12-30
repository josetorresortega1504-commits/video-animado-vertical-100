// Miniatura 1280×720. Uso: node largos/en-08-real-florida/miniatura.mjs
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
let pw; try { pw = createRequire(import.meta.url)("playwright"); } catch { pw = createRequire("/opt/node22/lib/node_modules/")("playwright"); }
const D = path.dirname(fileURLToPath(import.meta.url)), b = (f) => fs.readFileSync(f).toString("base64");
const nav = await pw.chromium.launch(), p = await nav.newPage({ viewport: { width: 1280, height: 720 } });
await p.setContent(`<style>@font-face{font-family:Anton;src:url(data:font/ttf;base64,${b(path.join(D, "../shorts-es/fonts/Anton.ttf"))})}
body{margin:0;width:1280px;height:720px;overflow:hidden;position:relative;font-family:Anton;background:#000}
img{position:absolute;width:1560px;left:-150px;top:-140px;filter:saturate(1.2) brightness(1.08) contrast(1.05)}
.f{position:absolute;inset:0;background:linear-gradient(180deg,rgba(5,11,30,.55),transparent 45%)}
div.t{position:absolute;-webkit-text-stroke:18px #0a0a0a;paint-order:stroke fill;line-height:1;white-space:nowrap}</style>
<img src="data:image/jpeg;base64,${b(path.join(D, "img/tienda.jpg"))}"><div class="f"></div>
<div class="t" style="left:40px;top:14px;font-size:190px;color:#fff">THIS IS</div>
<div style="position:absolute;left:640px;top:36px;background:#0a0a0a;color:#4ade80;border:14px solid #4ade80;border-radius:26px;font-size:170px;line-height:1;padding:4px 44px 18px;transform:rotate(-4deg)">REAL</div>
<div style="position:absolute;left:40px;top:568px;background:#facc15;color:#0a0a0a;font-size:92px;line-height:1;padding:12px 32px 18px;border:9px solid #0a0a0a;border-radius:22px;transform:rotate(-2deg)">GTA 6 vs FLORIDA</div>`);
await p.evaluate(() => document.fonts.ready.then(() => 1)); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(D, "../PUBLICAR/en-08-real-florida-thumbnail.jpg"), type: "jpeg", quality: 92 }); await nav.close();
