// Miniatura 1280×720. Uso: node largos/en-07-easter-eggs/miniatura.mjs
import fs from "node:fs"; import path from "node:path"; import { createRequire } from "node:module"; import { fileURLToPath } from "node:url";
const { chromium } = createRequire(import.meta.url)("playwright");
const D = path.dirname(fileURLToPath(import.meta.url)), b = (f) => fs.readFileSync(f).toString("base64");
const fuente = path.join(D, "../shorts-es/fonts/Anton.ttf");
const nav = await chromium.launch(), p = await nav.newPage({ viewport: { width: 1280, height: 720 } });
await p.setContent(`<style>@font-face{font-family:Anton;src:url(data:font/ttf;base64,${b(fuente)})}
body{margin:0;width:1280px;height:720px;overflow:hidden;position:relative;font-family:Anton;background:#000}
img{position:absolute;width:1540px;left:130px;top:-20px;filter:saturate(1.25) brightness(1.12)}
.f{position:absolute;inset:0;background:linear-gradient(90deg,#050b1e 12%,rgba(5,11,30,.82) 38%,transparent 58%)}
div.t{position:absolute;left:44px;-webkit-text-stroke:16px #0a0a0a;paint-order:stroke fill;line-height:1;white-space:nowrap}
.c{position:absolute;left:735px;top:190px;width:240px;height:350px;border:11px solid #facc15;border-radius:50%;box-shadow:0 0 0 5px #0a0a0a,inset 0 0 0 5px #0a0a0a}
</style><img src="data:image/jpeg;base64,${b(path.join(D, "../07-easter-eggs/img/ovni.jpg"))}"><div class="f"></div><div class="c"></div>
<div class="t" style="top:20px;font-size:290px;color:#facc15">13</div><div class="t" style="top:318px;font-size:150px;color:#fff">SECRETS</div>
<div style="position:absolute;left:44px;top:520px;background:#ef4444;color:#fff;font-size:104px;line-height:1;padding:14px 34px 20px;border:9px solid #0a0a0a;border-radius:22px;transform:rotate(-3deg)">IN GTA 6</div>`);
await p.evaluate(() => document.fonts.ready.then(() => 1)); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(D, "../PUBLICAR/en-07-easter-eggs-thumbnail.jpg"), type: "jpeg", quality: 92 }); await nav.close();
