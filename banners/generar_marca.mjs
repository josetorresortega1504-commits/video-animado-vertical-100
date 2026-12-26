// Marca de agua de YouTube: PNG transparente 300x300 (mín. 150x150, < 1 MB)
import fs from "fs";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const bulb = fs.readFileSync("/home/user/video-animado/lib/node_modules/lucide-static/icons/lightbulb.svg","utf8")
  .replace('width="24"','width="150"').replace('height="24"','height="150"').replace('stroke="currentColor"','stroke="#facc15"').replace('stroke-width="2"','stroke-width="2.4"');
const html = (c, rgb) => `<!DOCTYPE html><html><head><style>
*{margin:0;padding:0}html,body{width:300px;height:300px;background:transparent;overflow:hidden}
.disco{position:absolute;left:6px;top:6px;width:288px;height:288px;border-radius:50%;background:radial-gradient(circle at 50% 46%,#1a1a0a,#05080d 70%);border:8px solid ${c};box-sizing:border-box}
.rincon{position:absolute;left:68px;top:66px;width:164px;height:164px;border-left:18px solid ${c};border-bottom:18px solid ${c};border-bottom-left-radius:16px;box-sizing:border-box}
.bulb{position:absolute;left:150px;top:140px;transform:translate(-50%,-50%);filter:drop-shadow(0 0 10px rgba(250,204,21,.8))}
</style></head><body><div class="disco"></div><div class="rincon"></div><div class="bulb">${bulb}</div></body></html>`;
const b = await chromium.launch(); const p = await b.newPage({ viewport:{width:300,height:300} });
for (const [k,c] of [["es","#22c55e"],["en","#3b82f6"]]) {
  await p.setContent(html(c)); await p.screenshot({ path:`marca-agua-${k}.png`, omitBackground:true });
}
// vista previa sobre un fotograma del vídeo, como la pone YouTube (esquina inferior derecha)
await b.close(); console.log("ok");
