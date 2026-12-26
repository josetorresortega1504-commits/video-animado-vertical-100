// Dato 05 · Los tiburones son más antiguos que los árboles
// Fuentes: Live Science «Are sharks really older than trees?» (escamas indiscutibles de tiburón ~420 millones de años;
// primeros árboles ~385–390 millones), Discover Wildlife (sobrevivieron a varias extinciones masivas).
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
const { T, P, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, frase: F, MASCOTA } = A;

A.iniciar(path.dirname(fileURLToPath(import.meta.url)), { Ydesde: ["Y", "desde"], "masivas.¿Lo": ["masivas.", "¿Lo"] });
const t = (s, n) => F(s, n).ini;
const tArboles = t("Los primeros árboles") - 0.1, tTib = t("Pero ya había") - 0.1, tOsea = t("O sea") - 0.1, tExt = t("han sobrevivido") - 0.1, tOut = t("Lo sabías") - 0.1;

const tiburon = (id, s = 1) => `<svg id="${id}" class="tib" viewBox="0 0 600 260" width="${600 * s}" height="${260 * s}" overflow="visible">
  <path d="M20 140 C 120 60, 360 50, 520 120 L 590 70 L 570 140 L 590 210 L 520 160 C 360 220, 140 210, 20 140 Z" fill="#64748b" stroke="#0a0a0a" stroke-width="10"/>
  <path d="M250 80 L 300 0 L 330 86 Z" fill="#64748b" stroke="#0a0a0a" stroke-width="10"/>
  <path d="M40 148 C 140 190, 330 200, 500 152" fill="#e2e8f0"/><circle cx="110" cy="122" r="12" fill="#0a0a0a"/>
  <path d="M170 130 l0 30 M190 128 l0 30 M210 126 l0 30" stroke="#0a0a0a" stroke-width="6"/></svg>`;
const arbol = (id, x, y, s = 1) => `<div class="arbol" id="${id}" style="left:${x}px; top:${y}px; transform:scale(${s})"><i class="tronco"></i><i class="copa"></i></div>`;

// E1 · un tiburón cruza la pantalla frente a un árbol
T.escena("e1", `<div class="mitad-cielo"></div><div class="mitad-mar"></div>${arbol("e1-a", 640, 360, 1)}<div class="tibw" id="e1-t" style="top:1220px">${tiburon("t1", 1.2)}</div>`, { fondo: "#bae6fd" });
T.cortar("e1", 0, { tipo: "seco" });
add(`tl.fromTo("#e1-t", {x:-760}, {x:1100, duration:${r3(Math.max(1.5, tArboles))}, ease:"none", immediateRender:false}, 0);`);
add(`tl.fromTo("#t1", {rotation:-3}, {rotation:3, duration:0.35, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil(tArboles / 0.35)}, immediateRender:false}, 0);`);
sfx("whoosh", 0.2);
T.etiqueta("¿QUIÉN LLEGÓ ANTES?", 0.1, tArboles);

// E2 · línea del tiempo: aparecen los primeros árboles (~390 millones de años)
T.escena("e2", `<div class="linea"><i id="e2-lin"></i></div>
  <div class="hito" id="e2-arb" style="left:620px">${arbol("e2-a", 30, -560, 0.7)}<b>390 M</b></div>
  <div class="hito" id="e2-tib" style="left:120px"><div style="position:absolute; left:-40px; top:-180px">${tiburon("t2", 0.5)}</div><b>420 M</b></div>
  <div class="rot" style="left:60px; top:1000px; font-size:60px">← HACE MÁS TIEMPO</div>`, { fondo: "#f1f5f9" });
T.cortar("e2", tArboles, { tipo: "seco" });
add(`tl.fromTo("#e2-lin", {width:"0%"}, {width:"100%", duration:0.8, ease:"power2.out", immediateRender:false}, ${r3(tArboles + 0.1)});`);
T.aparecer("#e2-arb", T.Pdesde(["trescientos", "390"], tArboles) - 0.2, { desde: "y:60", dur: 0.35, ease: "back.out(2)", sonido: "pop" });
T.aparecer("#e2-tib", T.Pdesde(["cuatrocientos", "420"], tTib) - 0.2, { desde: "y:60", dur: 0.35, ease: "back.out(2)", sonido: "golpe" });
T.etiqueta("PRIMEROS ÁRBOLES", tArboles + 0.1, tTib);
T.etiqueta("PRIMEROS TIBURONES", tTib + 0.1, tOsea);

// E3 · 30 millones de años de ventaja: carrera tiburón contra árbol
T.escena("e3", `<div class="pista"></div><div class="meta"></div>
  <div class="tibw" id="e3-t" style="top:380px">${tiburon("t3", 0.8)}</div>
  ${arbol("e3-a", 60, 600, 0.7)}
  <div class="num" style="left:0; right:380px; top:1500px; font-size:170px">+<span id="e3-n">0</span> M</div>`, { fondo: "#dcfce7" });
T.cortar("e3", tOsea, { tipo: "glitch" });
add(`tl.fromTo("#e3-t", {x:-500}, {x:520, duration:${r3(tExt - tOsea)}, ease:"power2.out", immediateRender:false}, ${r3(tOsea)});`);
add(`tl.fromTo("#e3-a", {x:0}, {x:120, duration:${r3(tExt - tOsea)}, ease:"none", immediateRender:false}, ${r3(tOsea)});`);
A.contador("e3-n", tOsea + 0.3, tExt - 0.4, 0, 30);
T.etiqueta("VENTAJA", tOsea + 0.1, tExt);

// E4 · sobrevivieron a extinciones: meteorito, y el tiburón sigue nadando; la mascota alucina
T.escena("e4", `<div class="mar-osc"></div><div class="meteoro" id="e4-m"></div><div class="tibw" id="e4-t" style="top:820px">${tiburon("t4", 1)}</div>
  ${T.pj("e4-pj", "pj4", 760, 300, 0.8, MASCOTA, { espejo: true })}`, { fondo: "#0c4a6e" });
T.cortar("e4", tExt, { tipo: "seco" });
add(`tl.fromTo("#e4-m", {x:-400, y:-400, opacity:1}, {x:600, y:500, duration:0.8, ease:"power2.in", immediateRender:false}, ${r3(tExt + 0.2)});`);
T.susto(tExt + 1.0, { color: "#fb923c", fuerza: 0.6 });
add(`tl.fromTo("#e4-t", {x:-700}, {x:900, duration:${r3(Math.max(1.5, tOut - tExt))}, ease:"none", immediateRender:false}, ${r3(tExt)});`);
vidaPersonaje("pj4", tExt, tOut, 5);
pose("pj4", tExt + 1.1, { bI: -150, bD: 150, aI: -30, aD: 30, cejas: 6, boca: BOCA.oh, dur: 0.25 });
T.etiqueta("EXTINCIONES MASIVAS", tExt + 0.1, tOut);

A.outro(tOut);

T.escribirTerror({
  clave: ["tiburones", "árboles", "trescientos", "cuatrocientos", "treinta", "ventaja", "extinciones", "390", "420", "30"],
  css: A.CSS + `
.mitad-cielo { position:absolute; left:0; right:0; top:0; height:1150px; background:linear-gradient(180deg,#7dd3fc,#e0f2fe); }
.mitad-mar { position:absolute; left:0; right:0; top:1150px; bottom:0; background:linear-gradient(180deg,#0284c7,#075985); }
.arbol { position:absolute; width:320px; height:780px; transform-origin:0 0; }
.tronco { position:absolute; left:120px; top:380px; width:80px; height:400px; background:#78350f; border:8px solid #000; }
.copa { position:absolute; left:0; top:0; width:320px; height:420px; border-radius:50%; background:#16a34a; border:8px solid #000; }
.tibw { position:absolute; left:0; }
.linea { position:absolute; left:80px; right:80px; top:800px; height:24px; background:#e2e8f0; border:6px solid #000; border-radius:12px; overflow:hidden; }
.linea i { display:block; height:100%; width:0; background:#0f172a; }
.hito { position:absolute; top:800px; width:340px; height:200px; opacity:0; }
.hito b { position:absolute; left:0; top:60px; font-family:"Anton", sans-serif; font-weight:400; font-size:96px; color:#0a0a0a; }
.pista { position:absolute; inset:0; background:repeating-linear-gradient(0deg, transparent 0 300px, rgba(0,0,0,.08) 300px 310px); }
.meta { position:absolute; right:60px; top:400px; width:40px; height:1000px; background:repeating-linear-gradient(0deg,#000 0 40px,#fff 40px 80px); border:4px solid #000; }
.mar-osc { position:absolute; inset:0; background:linear-gradient(180deg,#0c4a6e,#082f49); }
.meteoro { position:absolute; left:0; top:300px; width:160px; height:160px; border-radius:50%; background:radial-gradient(circle,#fde68a,#f97316 60%,#7c2d12); box-shadow:0 0 120px 40px rgba(249,115,22,.6); opacity:0; }
`,
});
