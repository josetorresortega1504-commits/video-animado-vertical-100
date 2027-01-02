// Miniatura 1280×720. Uso: node largos/en-09-random-encounters/miniatura.mjs
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
let pw; try { pw = createRequire(import.meta.url)("playwright"); } catch { pw = createRequire("/opt/node22/lib/node_modules/")("playwright"); }
const D = path.dirname(fileURLToPath(import.meta.url)), b = (f) => fs.readFileSync(f).toString("base64");
const nav = await pw.chromium.launch(), p = await nav.newPage({ viewport: { width: 1280, height: 720 } });
await p.setContent(`<style>@font-face{font-family:Anton;src:url(data:font/ttf;base64,${b(path.join(D, "../shorts-es/fonts/Anton.ttf"))})}
body{margin:0;width:1280px;height:720px;overflow:hidden;position:relative;font-family:Anton;background:#000}
img{position:absolute;width:1660px;left:-20px;top:-60px;filter:saturate(1.3) brightness(1.35) contrast(1.05)}
.f{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,11,30,.5),transparent 50%)}
div.t{position:absolute;-webkit-text-stroke:18px #0a0a0a;paint-order:stroke fill;line-height:1;white-space:nowrap}</style>
<img src="data:image/jpeg;base64,${b(path.join(D, "img/bruja.jpg"))}"><div class="f"></div>
<div class="t" style="left:36px;top:22px;font-size:170px;color:#fff">DON'T</div>
<div class="t" style="left:36px;top:196px;font-size:170px;color:#facc15">DRIVE</div>
<div class="t" style="left:36px;top:370px;font-size:170px;color:#facc15">PAST!</div>
<div style="position:absolute;right:30px;top:34px;background:#f87171;color:#0a0a0a;font-size:96px;line-height:1;padding:12px 30px 18px;border:9px solid #0a0a0a;border-radius:22px;transform:rotate(4deg)">GTA 6</div>
<div style="position:absolute;left:36px;top:582px;background:#a3e635;color:#0a0a0a;font-size:78px;line-height:1;padding:10px 30px 16px;border:9px solid #0a0a0a;border-radius:22px;transform:rotate(-2deg)">10 WEIRD ENCOUNTERS</div>`);
await p.evaluate(() => document.fonts.ready.then(() => 1)); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(D, "../PUBLICAR/en-09-random-encounters-thumbnail.jpg"), type: "jpeg", quality: 92 }); await nav.close();
