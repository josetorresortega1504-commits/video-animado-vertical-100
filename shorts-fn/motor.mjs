// Motor de los Shorts de Fact Nook (1080×1920): ilustración a pantalla completa, tarjetas, subtítulos y mascota.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const r = (x) => Math.round(x * 1000) / 1000;
export const Y = "#facc15", N = "#0a0a0a", R = "#ff4d4d", G = "#4ade80", GR = "#64748b";
export const svg = (w, h, c, st = "") => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="${st}">${c}</svg>`;
export function short(dir, construir) {
  const D = path.join(RAIZ, "shorts-fn", dir), V = path.join(D, "video"), leer = (f) => JSON.parse(fs.readFileSync(path.join(D, f)));
  const seg = leer("segmentos.json"), W = leer("transcript.json"), boca = leer("boca.json");
  const dur = r(seg.at(-1).fin + 0.7);
  fs.mkdirSync(path.join(V, "assets"), { recursive: true });
  const cp = (a, b) => fs.copyFileSync(path.join(RAIZ, a), path.join(V, "assets", b));
  cp("largos/shorts-es/fonts/Anton.ttf", "Anton.ttf"); cp("muestras/detalle-01/video/assets/js/gsap.min.js", "gsap.min.js");
  ["cerrada", "media", "abierta"].forEach((b) => cp(`largos/boca3d/${b}.png`, `${b}.png`));
  const html = [], js = [], sfx = []; let id = 0;
  const S = (i) => seg[i].ini, F = (i) => (seg[i + 1] ? seg[i + 1].ini : dur);
  const k = (t, tipo) => sfx.push({ t: r(t), tipo });
  const api = {
    S, F, dur, js, k,
    /** Momento en que se dice una palabra dentro de la frase i. */
    P(i, palabra) {
      const w = W.find((x) => x.start >= S(i) - .05 && x.start < F(i) && x.text.toLowerCase().replace(/[^a-z0-9']/g, "") === palabra);
      if (!w) throw new Error(`${dir}: «${palabra}» no está en la frase ${i}`); return w.start;
    },
    /** Plano: a/b = [foco x, foco y, zoom] al empezar y al acabar. extra = html sobre la imagen (en % de la imagen). */
    plano(img, t0, t1, a, b, extra = "") {
      const f = path.basename(img), n = `p${id++}`, prop = path.join(D, "img", f), v = fs.existsSync(prop), A0 = v ? 1080 : 3413; cp(v ? `shorts-fn/${dir}/img/${f}` : `largos/07-easter-eggs/img/${img}`, f); // v: ilustración vertical propia del Short
      const pos = ([fx, fy, z]) => { const w = A0 * z, h = 1920 * z; return { x: r(Math.min(0, Math.max(1080 - w, 540 - fx * w))), y: r(Math.min(0, Math.max(1920 - h, 960 - fy * h))), scale: z }; };
      html.push(`<div id="${n}" class="plano"${v ? ' style="width:1080px"' : ""}><img src="assets/${f}" alt="">${extra}</div>`);
      js.push(`tl.set("#${n}",{autoAlpha:1},${r(t0)});`, `tl.fromTo("#${n}",${JSON.stringify(pos(a))},{...${JSON.stringify(pos(b))},duration:${r(t1 - t0)},ease:"sine.inOut"},${r(t0)});`);
      if (t1 < dur - .05) js.push(`tl.set("#${n}",{autoAlpha:0},${r(t1)});`);
      if (t0 > .1) k(t0 - .08, "whoosh");
      return n;
    },
    /** Tarjeta oscura (o suelta si clase="") con entrada elástica. */
    tarjeta(t0, t1, cont, { clase = "card", top = 330, efecto = "pop", sonido = "pop" } = {}) {
      const n = `c${id++}`, E = { pop: "scale:.4,y:60", lado: "x:-1000", arriba: "y:-900", giro: "scale:.2,rotation:-25" }[efecto];
      html.push(`<div id="${n}" class="cont ${clase}" style="top:${top}px">${cont}</div>`);
      js.push(`tl.fromTo("#${n}",{autoAlpha:0,${E}},{autoAlpha:1,scale:1,x:0,y:0,rotation:0,duration:.38,ease:"back.out(1.7)"},${r(t0)});`);
      if (t1 < dur - .05) js.push(`tl.to("#${n}",{autoAlpha:0,scale:.85,duration:.14},${r(t1 - .14)});`);
      k(t0, sonido); return n;
    },
    titulo(t0, t1, a, b, o = {}) { return api.tarjeta(t0, t1, `<div class="t1">${a}</div><div class="t1 am">${b}</div>`, { clase: "", top: 300, efecto: "giro", sonido: "golpe-suave", ...o }); },
    /** Muestra un elemento interior con un golpe elástico. */
    sale(sel, t, tipo = "pop") { js.push(`tl.fromTo("${sel}",{autoAlpha:0,scale:.3},{autoAlpha:1,scale:1,duration:.3,ease:"back.out(2.2)"},${r(t)});`); if (tipo) k(t, tipo); },
    tl(s) { js.push(s); },
    parpadeo(t0, t1) { for (let t = t0, i = 0; t < t1; t += [.09, .16, .06, .22][i % 4], i++) js.push(`tl.set("#negro",{opacity:${i % 2 ? 0 : .72}},${r(t)});`); js.push(`tl.set("#negro",{opacity:0},${r(t1)});`); },
    destello(t, color = "#fff") { js.push(`tl.set("#luz",{background:"${color}"},${r(t)});`, `tl.fromTo("#luz",{opacity:.85},{opacity:0,duration:.4,immediateRender:false},${r(t)});`); },
    temblor(t, n = 8, a = 16) { for (let i = 0; i < n; i++) js.push(`tl.to("#mundo",{x:${i === n - 1 ? 0 : (i % 2 ? a : -a)},duration:.045},${r(t + i * .045)});`); },
  };
  construir(api);
  // subtítulos: grupos de hasta 3 palabras, cortados en la puntuación
  const gr = []; let g = [];
  for (const w of W) { g.push(w); if (g.length === 3 || /[.,?!:]$/.test(w.text)) { gr.push(g); g = []; } } if (g.length) gr.push(g);
  gr.forEach((g, i) => {
    html.push(`<div class="sub" id="s${i}">${g.map((w, j) => `<span id="s${i}w${j}">${w.text}</span>`).join(" ")}</div>`);
    js.push(`tl.set("#s${i}",{autoAlpha:1},${r(g[0].start)});`, `tl.fromTo("#s${i}",{scale:.86},{scale:1,duration:.12},${r(g[0].start)});`);
    g.forEach((w, j) => { js.push(`tl.set("#s${i}w${j}",{color:"${Y}"},${r(w.start)});`); if (g[j + 1]) js.push(`tl.set("#s${i}w${j}",{color:"#fff"},${r(g[j + 1].start)});`); });
    js.push(`tl.set("#s${i}",{autoAlpha:0},${r(gr[i + 1] ? gr[i + 1][0].start : dur)});`);
  });
  let ant = -1; boca.forEach((b, i) => { if (b !== ant) { js.push(`tl.set(".boca",{opacity:0},${r(i / 12)});`, `tl.set("#b${b}",{opacity:1},${r(i / 12)});`); ant = b; } });
  let s = 7; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 26; i++) { html.push(`<i class="mota" id="m${i}" style="left:${r(rnd() * 1080)}px;top:${r(300 + rnd() * 1600)}px;opacity:${r(.25 + rnd() * .5)}"></i>`); js.push(`tl.fromTo("#m${i}",{x:0,y:0},{x:${r((rnd() - .5) * 260)},y:${r(-250 - rnd() * 500)},duration:${dur},ease:"none"},0);`); }
  const doc = `<!doctype html><html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=1080, height=1920"><script src="assets/gsap.min.js"></script><style>
@font-face{font-family:Anton;src:url(assets/Anton.ttf)}
*{margin:0;padding:0;box-sizing:border-box}html,body{width:1080px;height:1920px;overflow:hidden;background:#000}
#root{position:relative;width:1080px;height:1920px;overflow:hidden;font-family:Anton;color:#fff}
#mundo{position:absolute;inset:0}.plano{position:absolute;left:0;top:0;width:3413px;height:1920px;transform-origin:0 0;visibility:hidden}.plano>img{width:100%;height:100%;display:block}
#sombra{position:absolute;inset:0;background:linear-gradient(rgba(0,0,0,.38),transparent 45%,rgba(0,0,0,.3))}
#negro{position:absolute;inset:0;background:#000;opacity:0}#luz{position:absolute;inset:0;opacity:0}
.cont{position:absolute;left:90px;width:900px;text-align:center;visibility:hidden}
.card{background:#161b2e;border:7px solid ${N};border-radius:48px;box-shadow:12px 14px 0 rgba(0,0,0,.55);padding:44px 40px}
.t1{font-size:158px;line-height:1.2;text-transform:uppercase;white-space:nowrap}.g{font-size:104px;line-height:1.25;white-space:nowrap}.m{font-size:62px;line-height:1.35}.p{font-size:46px;line-height:1.4;color:${Y}}
.am{color:${Y}}.t1,.g,.sub,.borde{-webkit-text-stroke:18px ${N};paint-order:stroke fill;stroke-linejoin:round}
.fila{display:flex;align-items:center;justify-content:center;gap:34px}.col{flex:1}
.sub{position:absolute;left:0;right:0;top:1075px;text-align:center;font-size:96px;line-height:1.25;text-transform:uppercase;visibility:hidden;white-space:nowrap}
#masc{position:absolute;left:62px;top:1250px;width:304px;height:304px;border-radius:50%;overflow:hidden;border:7px solid ${N};box-shadow:inset 0 0 0 7px ${Y};background:repeating-conic-gradient(#facc15 0 15deg,#fde047 15deg 30deg)}
#masc div{position:absolute;inset:0}#masc img{position:absolute;width:480px;left:-114px;top:6px;opacity:0}
.mota{position:absolute;width:8px;height:8px;border-radius:50%;background:#ffe9b0;filter:blur(1px)}
</style></head><body><div id="root" data-composition-id="main" data-start="0" data-duration="${dur}" data-width="1080" data-height="1920">
<div id="mundo">${html.filter((h) => h.includes('class="plano"')).join("\n")}</div><div id="sombra"></div><div id="negro"></div>
${html.filter((h) => !h.includes('class="plano"')).join("\n")}
<div id="masc"><div id="mov"><img class="boca" id="b0" src="assets/cerrada.png" alt=""><img class="boca" id="b1" src="assets/media.png" alt=""><img class="boca" id="b2" src="assets/abierta.png" alt=""></div></div><div id="luz"></div></div>
<script>window.__timelines=window.__timelines||{};const tl=gsap.timeline({paused:true});
tl.fromTo("#mov",{rotation:-2.5,y:4},{rotation:2.5,y:-4,duration:.7,yoyo:true,repeat:${Math.floor(dur / .7) - 1},ease:"sine.inOut",transformOrigin:"50% 100%"},0);
${js.join("\n")}
window.__timelines["main"]=tl;</script></body></html>`;
  fs.writeFileSync(path.join(V, "index.html"), doc); fs.writeFileSync(path.join(V, "sonidos.json"), JSON.stringify(sfx));
  fs.writeFileSync(path.join(V, "hyperframes.json"), JSON.stringify({ paths: { assets: "assets" } }));
  console.log(dir, dur + "s");
}
