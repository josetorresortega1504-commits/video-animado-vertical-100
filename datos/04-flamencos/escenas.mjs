// Dato 04 · Los flamencos nacen grises: el rosa viene de lo que comen (carotenoides)
// Fuentes: Live Science «Why are flamingos pink?», Smithsonian «For some species, you really are what you eat».
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
const { T, P, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, frase: F, MASCOTA } = A;

A.iniciar(path.dirname(fileURLToPath(import.meta.url)), { "pálido.¿Lo": ["pálido.", "¿Lo"] });
const t = (s, n) => F(s, n).ini;
const tCrias = t("Las crías") - 0.1, tRosa = t("El rosa viene") - 0.1, tGuarda = t("Su cuerpo") - 0.1, tPalido = t("Por eso") - 0.1, tOut = t("Lo sabías") - 0.1;

// flamenco: cuerpo, cuello, cabeza, pico y una pata
const flamenco = (id, color = "#f472b6") => `<svg id="${id}" class="flam" viewBox="0 0 300 560" width="300" height="560" overflow="visible">
  <line x1="150" y1="300" x2="150" y2="540" stroke="#0a0a0a" stroke-width="12"/><line x1="150" y1="420" x2="110" y2="380" stroke="#0a0a0a" stroke-width="10"/>
  <ellipse id="${id}-c" cx="150" cy="260" rx="110" ry="70" fill="${color}" stroke="#0a0a0a" stroke-width="8"/>
  <path id="${id}-cu" d="M220 240 C 260 160, 180 120, 210 40" stroke="${color}" stroke-width="26" fill="none" stroke-linecap="round"/>
  <g id="${id}-ca"><circle id="${id}-cab" cx="214" cy="36" r="30" fill="${color}" stroke="#0a0a0a" stroke-width="7"/>
  <path d="M236 30 L 290 50 L 262 76 Z" fill="#0a0a0a"/><circle cx="216" cy="28" r="6" fill="#0a0a0a"/></g></svg>`;
const pintar = (id, color, t0, dur = 0.6) => {
  add(`tl.to(["#${id}-c", "#${id}-cab"], {attr:{fill:"${color}"}, duration:${dur}}, ${r3(t0)});`);
  add(`tl.to("#${id}-cu", {attr:{stroke:"${color}"}, duration:${dur}}, ${r3(t0)});`);
};

// E1 · un flamenco rosa… con un gran «NO» al lado de un bebé
T.escena("e1", `<div class="laguna"></div><div class="flw" id="e1-f" style="left:290px; top:330px; width:500px; height:933px">${flamenco("f1")}</div>`, { fondo: "#fce7f3" });
T.cortar("e1", 0, { tipo: "seco" });
add(`tl.fromTo("#e1-f", {rotation:-4}, {rotation:4, transformOrigin:"50% 100%", duration:0.6, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil(tCrias / 0.6)}, immediateRender:false}, 0);`);
T.etiqueta("FLAMENCOS", 0.1, tCrias);

// E2 · el huevo se rompe y sale una cría gris
T.escena("e2", `<div class="nido"></div><div class="huevo" id="e2-h"><i class="grieta" id="e2-g"></i></div>
  <div class="cria" id="e2-c"><i class="ojo"></i><i class="pico"></i></div>`, { fondo: "#e7e5e4" });
T.cortar("e2", tCrias, { tipo: "seco" });
add(`tl.fromTo("#e2-h", {rotation:-6}, {rotation:6, transformOrigin:"50% 100%", duration:0.12, yoyo:true, repeat:7, ease:"sine.inOut", immediateRender:false}, ${r3(tCrias + 0.1)});`);
T.aparecer("#e2-g", tCrias + 0.6, { dur: 0.1 });
const tSale = T.Pdesde("huevo", tCrias);
add(`tl.to("#e2-h", {y:300, opacity:0, duration:0.4, ease:"power2.in"}, ${r3(tSale)});`);
T.aparecer("#e2-c", tSale + 0.05, { desde: "y:120, scale:0.5", dur: 0.4, ease: "back.out(2.5)", sonido: "pop" });
latido("#e2-c", T.Pdesde("grises", tCrias), 1.15);
T.etiqueta("CRÍA = GRIS", tCrias + 0.1, tRosa);

// E3 · lo que comen: algas y gambitas con pigmento, el flamenco filtra con el pico
const comida = Array.from({ length: 10 }, (_, k) => `<i class="gamba" id="e3-g${k}" style="left:${80 + (k * 97) % 900}px; top:${1350 + (k * 53) % 260}px"></i>`).join("");
T.escena("e3", `<div class="laguna"></div><div class="agua"></div>${comida}<div class="flw" id="e3-f" style="left:400px; top:760px">${flamenco("f3", "#d6d3d1")}</div>
  <div class="rot" id="e3-car" style="left:0; right:0; top:540px; font-size:110px; color:#fb923c">CAROTENOIDES</div>`, { fondo: "#fce7f3" });
T.cortar("e3", tRosa, { tipo: "glitch" });
for (let k = 0; k < 10; k++) add(`tl.fromTo("#e3-g${k}", {x:0}, {x:${k % 2 ? 60 : -60}, duration:0.7, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil((tGuarda - tRosa) / 0.7)}, immediateRender:false}, ${r3(tRosa)});`);
add(`tl.to("#f3-cu", {attr:{d:"M220 240 C 300 300, 300 420, 280 520"}, duration:0.5, ease:"power2.inOut"}, ${r3(tRosa + 0.6)});`);
add(`tl.to("#f3-ca", {x:68, y:484, rotation:60, svgOrigin:"214 36", duration:0.5, ease:"power2.inOut"}, ${r3(tRosa + 0.6)});`);
T.aparecer("#e3-car", T.Pdesde("carotenoides", tRosa) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "back.out(2)", sonido: "golpe" });
T.etiqueta("ALGAS Y CRUSTÁCEOS", tRosa + 0.1, tGuarda);

// E4 · poco a poco se vuelve rosa (pluma a pluma)
T.escena("e4", `<div class="laguna"></div><div class="flw" id="e4-f" style="left:290px; top:540px; width:500px">${flamenco("f4", "#e7e5e4")}</div>
  <div class="barra-r"><i id="e4-b"></i></div>`, { fondo: "#fce7f3" });
T.cortar("e4", tGuarda, { tipo: "seco" });
add(`tl.fromTo("#e4-f", {scale:1.6}, {scale:1.6, duration:0.01, immediateRender:true}, 0);`);
pintar("f4", "#fbcfe8", tGuarda + 0.6, 0.8);
pintar("f4", "#f9a8d4", tGuarda + 1.6, 0.8);
pintar("f4", "#ec4899", T.Pdesde("rosa", tGuarda + 0.5) - 0.2, 0.8);
add(`tl.fromTo("#e4-b", {width:"0%"}, {width:"100%", duration:${r3(tPalido - tGuarda - 0.3)}, ease:"none", immediateRender:false}, ${r3(tGuarda + 0.2)});`);
T.etiqueta("POCO A POCO", tGuarda + 0.1, tPalido);

// E5 · si come pocos carotenoides, se queda pálido: la mascota compara dos flamencos
T.escena("e5", `<div class="laguna"></div><div class="flw" style="left:40px; top:740px">${flamenco("f5a", "#ec4899")}</div><div class="flw" id="e5-p" style="left:700px; top:740px">${flamenco("f5b", "#ec4899")}</div>
  ${T.pj("e5-pj", "pj5", 420, 1340, 1.0, MASCOTA)}`, { fondo: "#fce7f3" });
T.cortar("e5", tPalido, { tipo: "seco" });
pintar("f5b", "#fdf2f8", T.Pdesde(["pálido", "palido"], tPalido) - 0.4, 0.6);
vidaPersonaje("pj5", tPalido, tOut, 8);
pose("pj5", T.Pdesde(["pálido", "palido"], tPalido), { bD: -100, aD: -20, cejas: 6, boca: BOCA.oh, dur: 0.25 });
add(`tl.to("#pj5-cabeza", {rotation:10, svgOrigin:"110 170", duration:0.3}, ${r3(T.Pdesde(["pálido", "palido"], tPalido))});`);
T.etiqueta("ERES LO QUE COMES", tPalido + 0.1, tOut);

A.outro(tOut);

T.escribirTerror({
  clave: ["rosas", "rosa", "grises", "carotenoides", "algas", "crustáceos", "plumas", "pálido"],
  css: A.CSS + `
.laguna { position:absolute; inset:0; background:linear-gradient(180deg,#fbcfe8,#fce7f3 50%,#bae6fd 70%,#7dd3fc); }
.agua { position:absolute; left:0; right:0; top:1300px; bottom:0; background:rgba(14,165,233,.45); }
.flw { position:absolute; width:300px; height:560px; }
.flw svg { width:100%; height:auto; }
.nido { position:absolute; left:220px; top:1220px; width:640px; height:220px; border-radius:50%; background:#a16207; border:10px solid #000; }
.huevo { position:absolute; left:400px; top:880px; width:280px; height:370px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; background:#fff; border:10px solid #000; }
.grieta { position:absolute; left:40px; top:160px; width:200px; height:40px; opacity:0; background:linear-gradient(135deg, transparent 45%, #000 45% 55%, transparent 55%) 0 0/50px 40px; }
.cria { position:absolute; left:370px; top:880px; width:340px; height:340px; border-radius:50%; background:#a8a29e; border:10px solid #000; opacity:0; }
.cria .ojo { position:absolute; left:200px; top:100px; width:40px; height:40px; border-radius:50%; background:#000; }
.cria .pico { position:absolute; left:280px; top:150px; width:110px; height:60px; background:#57534e; clip-path:polygon(0 0, 100% 50%, 0 100%); }
.gamba { position:absolute; width:60px; height:30px; border-radius:30px 30px 6px 30px; background:#fb923c; border:4px solid #000; }
.barra-r { position:absolute; left:80px; right:420px; top:1640px; height:60px; border-radius:30px; border:8px solid #000; background:#e7e5e4; overflow:hidden; }
.barra-r i { display:block; height:100%; width:0; background:linear-gradient(90deg,#fbcfe8,#ec4899); }
`,
});
