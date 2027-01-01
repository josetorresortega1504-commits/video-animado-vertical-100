// Render. Uso: node datos-en/render.mjs datos-en/01-sneeze [--fotos 1,2.5,...]   (sin --fotos: vídeo completo con mezcla)
import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path"; import { spawn, execFileSync } from "node:child_process"; import { fileURLToPath } from "node:url";
let pw; const rq = createRequire(import.meta.url); try { pw = rq("playwright"); } catch { pw = createRequire(execFileSync("npm", ["root", "-g"]).toString().trim() + "/")("playwright"); }
const AQUI = path.dirname(fileURLToPath(import.meta.url)), D = path.resolve(process.argv[2]), FPS = 30;
const i = process.argv.indexOf("--fotos"), fotos = i > 0 ? process.argv[i + 1].split(",").map(Number) : null;
const br = await pw.chromium.launch();
const pagina = async () => { const p = await br.newPage({ viewport: { width: 1080, height: 1920 } }); p.on("pageerror", (e) => { console.error("ERROR", e.message); process.exit(1); });
  await p.goto("file://" + AQUI + "/index.html"); await p.evaluate((f) => (window.FRASES = f), JSON.parse(fs.readFileSync(D + "/tiempos.json"))); await p.addScriptTag({ path: D + "/escena.js" });
  await p.evaluate(() => Promise.all([document.fonts.load("900 40px Mont"), document.fonts.load("800 40px Mont")])); return p; };
const foto = async (p, t) => { await p.evaluate((t) => { _id = 0; document.getElementById("v").innerHTML = dibujar(t); }, t); return p.screenshot({ type: "jpeg", quality: 95 }); };
const p0 = await pagina(), DUR = await p0.evaluate(() => DURACION);
if (fotos) { fs.mkdirSync(D + "/fotos", { recursive: true }); for (const t of fotos) fs.writeFileSync(`${D}/fotos/${t.toFixed(2).padStart(5, "0")}.jpg`, await foto(p0, t)); await br.close(); process.exit(0); }
fs.mkdirSync(D + "/video/assets", { recursive: true }); fs.copyFileSync(D + "/voz.wav", D + "/video/assets/voz.wav");
fs.writeFileSync(D + "/video/sonidos.json", JSON.stringify(await p0.evaluate(() => SONIDOS)));
const N = Math.round(DUR * FPS), W = 4, partes = [];
await Promise.all(Array.from({ length: W }, async (_, w) => { const p = w ? await pagina() : p0, a = Math.floor((N * w) / W), b = Math.floor((N * (w + 1)) / W), f = `${D}/video/parte${w}.mp4`; partes[w] = f;
  const ff = spawn("ffmpeg", ["-v", "error", "-y", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-threads", "1", f], { stdio: ["pipe", "inherit", "inherit"] });
  const fin = new Promise((r, x) => ff.on("close", (c) => (c ? x(new Error("ffmpeg " + c)) : r())));
  for (let n = a; n < b; n++) if (!ff.stdin.write(await foto(p, n / FPS))) await new Promise((r) => ff.stdin.once("drain", r)); ff.stdin.end(); await fin; }));
await br.close(); fs.writeFileSync(D + "/video/lista.txt", partes.map((f) => `file '${f}'`).join("\n"));
execFileSync("ffmpeg", ["-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", D + "/video/lista.txt", "-c", "copy", D + "/video/mudo.mp4"]); console.log("frames", N);
