// Hoja de capturas para revisar. Uso: node shorts-fn/capturas.mjs CARPETA salida.png [tiempos,…]
import { createRequire } from "node:module"; import path from "node:path"; import fs from "node:fs"; import { execFileSync } from "node:child_process";
let pw; try { pw = createRequire(import.meta.url)("playwright"); } catch { pw = createRequire("/opt/node22/lib/node_modules/")("playwright"); }
const [d, out, ts] = process.argv.slice(2); const seg = JSON.parse(fs.readFileSync(`${d}/segmentos.json`));
const T = ts ? ts.split(",").map(Number) : seg.flatMap((s) => [s.ini + (s.fin - s.ini) * .35, s.fin - .25]);
const b = await pw.chromium.launch({ args: ["--allow-file-access-from-files"] }); const p = await b.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: .33 });
p.on("pageerror", (e) => console.log("ERROR", e.message)); await p.goto("file://" + path.resolve(d, "video/index.html")); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
const tmp = fs.mkdtempSync("/tmp/cap-");
for (const [i, t] of T.entries()) { await p.evaluate((t) => { window.__timelines.main.seek(t, false); }, t); await p.screenshot({ path: `${tmp}/${String(i).padStart(2, "0")}.png` }); }
await b.close(); const c = Math.min(8, T.length);
execFileSync("ffmpeg", ["-v", "error", "-y", "-i", `${tmp}/%02d.png`, "-vf", `tile=${c}x${Math.ceil(T.length / c)}`, "-frames:v", "1", out]); console.log(out, T.map((t) => t.toFixed(1)).join(" "));
