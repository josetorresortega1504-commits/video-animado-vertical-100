// Piezas del «estilo detallado» de los largos (ilustración a pantalla completa con cámara, luces, reflejos,
// partículas, círculos, flechas y etiquetas). Sacadas de 07-easter-eggs. Llenar IMG = {nombre: ruta} antes de usar ilu().
import * as A from "./arte.mjs";
import * as B from "./arte2.mjs";
import * as K from "./arte3.mjs";
import * as P from "./plantillas.mjs";
const { T, add, sfx, r3, icono } = A;
export const IMG = {};
let SEMILLA = 11;
const rnd = () => (SEMILLA = (SEMILLA * 9301 + 49297) % 233280) / 233280;

/**
 * Escena con ilustración a pantalla completa dentro de una «cámara» (#id-cam).
 * cam: lista de [t, escala, x, y] por la que pasa la cámara (se interpola con suavidad).
 * luces: [x, y, w, h, color, modo] modo = "pulso" | "neon" | "alarma".
 * brillo: [x, y, w, h] zona por la que pasa un reflejo; polvo: color de las partículas.
 * dentro: HTML extra dentro de la cámara (círculos, flechas…); fuera: HTML fijo (etiquetas).
 */
export function ilu(id, img, t0, t1, { origen = "50% 50%", cam = null, luces = [], brillo = null, polvo = "rgba(255,230,170,.85)", nPolvo = 26, sube = true, dentro = "", fuera = "", corte = "negro" } = {}) {
  const motas = Array.from({ length: nPolvo }, (_, k) => {
    const x = Math.round(rnd() * 1880), y = Math.round(120 + rnd() * 820), s = Math.round(4 + rnd() * 7), o = (0.35 + rnd() * 0.6).toFixed(2);
    return { k, x, y, s, o, dx: Math.round((rnd() - 0.5) * 160), dy: Math.round((sube ? -1 : 1) * (60 + rnd() * 160)) };
  });
  T.escena(id, `<div class="cam" id="${id}-cam" style="transform-origin:${origen}">
      <img class="ilu" src="${IMG[img]}" alt="">
      ${luces.map(([x, y, w, h, c], k) => `<i class="luz" id="${id}-l${k}" style="left:${x - w / 2}px; top:${y - h / 2}px; width:${w}px; height:${h}px; background:radial-gradient(ellipse, ${c}, transparent 70%)"></i>`).join("")}
      ${brillo ? `<div class="brillo" style="left:${brillo[0]}px; top:${brillo[1]}px; width:${brillo[2]}px; height:${brillo[3]}px"><i id="${id}-sh"></i></div>` : ""}
      ${motas.map((m) => `<i class="mota" id="${id}-m${m.k}" style="left:${m.x}px; top:${m.y}px; width:${m.s}px; height:${m.s}px; background:${polvo}; opacity:${m.o}"></i>`).join("")}
      ${dentro}
    </div>
    <div class="vig"></div>
    ${fuera}`, { fondo: "#000" });
  T.cortar(id, t0, { tipo: corte });
  const dur = t1 - t0;
  // cámara
  const [ox, oy] = origen.split(" ").map((v, i) => (parseFloat(v) / 100) * (i ? 1080 : 1920));
  const lim = (v, a, b) => Math.min(Math.max(v, Math.min(a, b)), Math.max(a, b));
  const C = (cam || [[t0, 1.16, 0, 0], [t0 + 1.6, 1.04, 0, 0], [t1, 1.12, -30, -10]]).map(([t, sc, x, y]) => {
    sc = Math.max(1, sc);
    return [t, sc, Math.round(lim(x, 1920 - ox - (1920 - ox) * sc, ox * (sc - 1))), Math.round(lim(y, 1080 - oy - (1080 - oy) * sc, oy * (sc - 1)))];
  });
  add(`tl.set("#${id}-cam", {scale:${C[0][1]}, x:${C[0][2]}, y:${C[0][3]}}, ${r3(t0)});`);
  for (let i = 1; i < C.length; i++) {
    const [ta, , ,] = C[i - 1], [tb, s, x, y] = C[i];
    const ease = i === 1 ? "power3.out" : tb - ta < 1.2 ? "power3.inOut" : "sine.inOut";
    add(`tl.to("#${id}-cam", {scale:${s}, x:${x}, y:${y}, duration:${r3(Math.max(0.1, tb - ta))}, ease:"${ease}"}, ${r3(ta)});`);
  }
  // luces
  luces.forEach(([, , , , , modo = "pulso"], k) => {
    const sel = `#${id}-l${k}`;
    if (modo === "pulso") {
      const p = 1.6 + (k % 3) * 0.4;
      add(`tl.fromTo("${sel}", {opacity:0.45, scale:0.9}, {opacity:1, scale:1.12, duration:${p}, yoyo:true, repeat:${Math.max(1, Math.floor(dur / p))}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
    } else if (modo === "alarma") {
      add(`tl.fromTo("${sel}", {opacity:0.1}, {opacity:1, duration:0.35, yoyo:true, repeat:${Math.max(1, Math.floor(dur / 0.35))}, ease:"steps(1)", immediateRender:false}, ${r3(t0 + (k % 2) * 0.35)});`);
    } else {
      for (let t = 0; t < dur; t += 0.3) {
        const v = (Math.sin(t * 7 + k * 3) + 1) / 2 > 0.15 ? (0.55 + 0.4 * (Math.cos(t * 5 + k) + 1) / 2).toFixed(2) : 0.08;
        add(`tl.set("${sel}", {opacity:${v}}, ${r3(t0 + t)});`);
      }
    }
  });
  // reflejo que barre
  if (brillo) for (let t = t0 + 0.8; t < t1 - 1; t += 6) add(`tl.fromTo("#${id}-sh", {x:-300}, {x:${brillo[2] + 300}, duration:1.1, ease:"power2.inOut", immediateRender:false}, ${r3(t)});`);
  // partículas
  motas.forEach((m) => add(`tl.fromTo("#${id}-m${m.k}", {x:0, y:0}, {x:${m.dx}, y:${m.dy}, duration:${r3(dur)}, ease:"none", immediateRender:false}, ${r3(t0)});`));
}

/** Círculo (o elipse) que se dibuja alrededor de algo, con etiqueta opcional y flecha. */
export function circulo(id, x, y, rx, { ry = rx, color = "#facc15", texto = "", lado = "arriba", flecha = true } = {}) {
  const per = Math.round(Math.PI * (3 * (rx + ry) - Math.sqrt((3 * rx + ry) * (rx + 3 * ry)))) + 10;
  const ex = { arriba: [x - 20, y - ry - 150], abajo: [x - 20, y + ry + 30], izq: [x - rx - 420, y - 60], der: [x + rx + 40, y - 60] }[lado];
  const fl = { arriba: "arrow-down", abajo: "arrow-up", izq: "arrow-right", der: "arrow-left" }[lado];
  return `<svg class="circ" id="${id}" style="left:${x - rx - 12}px; top:${y - ry - 12}px; width:${2 * rx + 24}px; height:${2 * ry + 24}px" viewBox="0 0 ${2 * rx + 24} ${2 * ry + 24}">
      <ellipse cx="${rx + 12}" cy="${ry + 12}" rx="${rx}" ry="${ry}" fill="none" stroke="#0a0a0a" stroke-width="18" stroke-dasharray="${per}" stroke-dashoffset="${per}" id="${id}-a"/>
      <ellipse cx="${rx + 12}" cy="${ry + 12}" rx="${rx}" ry="${ry}" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${per}" stroke-dashoffset="${per}" id="${id}-b"/></svg>
    ${texto ? `<div class="flecha ${lado}" id="${id}-t" style="left:${ex[0]}px; top:${ex[1]}px; color:${color}">${lado === "izq" || lado === "abajo" ? "" : ""}${lado === "abajo" && flecha ? icono(fl, { size: 70, color, stroke: 3.2 }) : ""}${lado === "der" && flecha ? icono(fl, { size: 70, color, stroke: 3.2 }) : ""}<b>${texto}</b>${(lado === "arriba" || lado === "izq") && flecha ? icono(fl, { size: 70, color, stroke: 3.2 }) : ""}</div>` : ""}`;
}
export function dibujar(id, t, { fuera = null, sonido = "whoosh" } = {}) {
  add(`tl.set("#${id}", {opacity:1}, ${r3(t)});`);
  add(`tl.to(["#${id}-a", "#${id}-b"], {attr:{"stroke-dashoffset":0}, duration:0.5, ease:"power2.out"}, ${r3(t)});`);
  add(`tl.fromTo("#${id}-t", {opacity:0, scale:0.5}, {opacity:1, scale:1, duration:0.35, ease:"back.out(2.2)", immediateRender:false}, ${r3(t + 0.25)});`);
  add(`tl.fromTo("#${id}", {scale:1}, {scale:1.06, duration:0.5, yoyo:true, repeat:3, ease:"sine.inOut", immediateRender:false}, ${r3(t + 0.55)});`);
  if (sonido) sfx(sonido, t);
  if (fuera) add(`tl.to(["#${id}", "#${id}-t"], {opacity:0, duration:0.3}, ${r3(fuera)});`);
}
/** Etiqueta (pastilla oscura con icono) fija en pantalla. */
export const eti = (id, ic, txt, x, y, { color = "#facc15", size = 46 } = {}) =>
  `<div class="eti" id="${id}" style="left:${x}px; top:${y}px; font-size:${size}px">${icono(ic, { size: size + 8, color, stroke: 2.6 })}<span>${txt}</span></div>`;
export function ver(sel, t, { fuera = null, sonido = "pop", desde = "opacity:0, y:-40, scale:0.6" } = {}) {
  A.mostrar(sel, t, 0.35, desde);
  if (sonido) sfx(sonido, t);
  if (fuera) A.ocultar(sel, fuera);
}
/** Bocadillo de diálogo dentro de la escena. */
export const globo = (id, txt, x, y, { size = 54 } = {}) => `<div class="bocad" id="${id}" style="left:${x}px; top:${y}px; font-size:${size}px">${txt}</div>`;
export const flash = (id, t, color = "#fff") => add(`tl.fromTo("#${id}-fl", {opacity:0.85}, {opacity:0, duration:0.45, ease:"power2.out", immediateRender:false}, ${r3(t)});`);
export const capaFlash = (id, color = "#fff") => `<i class="fl" id="${id}-fl" style="background:${color}"></i>`;
export const temblar = (id, t, amp = 18, veces = 6) => add(`tl.fromTo("#${id}-c", {x:0}, {x:${amp}, duration:0.04, yoyo:true, repeat:${veces * 2 - 1}, ease:"none", immediateRender:false}, ${r3(t)}); tl.set("#${id}-c", {x:0}, ${r3(t + veces * 0.08 + 0.01)});`);


export const CSS = A.CSS + A.CSS2 + A.CSS_VIVA + B.CSS + K.CSS + P.CSS + `
#coment { position:absolute; left:120px; top:690px; display:flex; align-items:center; gap:18px; padding:16px 40px; border-radius:60px; background:#fff; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:58px; opacity:0; z-index:35; box-shadow:0 10px 0 rgba(0,0,0,.3); }
.cam { position:absolute; left:0; top:0; width:1920px; height:1080px; }
.ilu { position:absolute; left:0; top:0; width:1920px; height:1080px; object-fit:cover; }
.luz { position:absolute; border-radius:50%; mix-blend-mode:screen; filter:blur(14px); }
.brillo { position:absolute; overflow:hidden; mix-blend-mode:screen; }
.brillo i { position:absolute; top:-200px; left:0; width:150px; height:1400px; transform:rotate(22deg); background:linear-gradient(90deg, transparent, rgba(255,255,255,.55), transparent); }
.mota { position:absolute; border-radius:50%; filter:blur(1px); }
.vig { position:absolute; inset:0; background:radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,.5)); pointer-events:none; }
.fl { position:absolute; left:-200px; top:-200px; width:2320px; height:1480px; opacity:0; mix-blend-mode:screen; }
.circ { position:absolute; opacity:0; overflow:visible; filter:drop-shadow(0 0 14px rgba(0,0,0,.4)); }
.flecha { position:absolute; opacity:0; display:flex; align-items:center; gap:10px; font-family:"Anton", sans-serif; font-size:56px; white-space:nowrap; -webkit-text-stroke:10px #0a0a0a; paint-order:stroke fill; filter:drop-shadow(0 6px 0 rgba(0,0,0,.45)); }
.flecha.arriba, .flecha.abajo { flex-direction:column; transform-origin:50% 50%; }
.flecha svg { filter:drop-shadow(0 0 0 #0a0a0a) drop-shadow(3px 3px 0 #0a0a0a) drop-shadow(-3px -3px 0 #0a0a0a); }
.eti { position:absolute; opacity:0; display:flex; align-items:center; gap:16px; padding:12px 30px 12px 18px; border-radius:60px; background:rgba(10,10,10,.88); border:4px solid rgba(255,255,255,.18); color:#fff; font-family:"Anton", sans-serif; white-space:nowrap; z-index:8; box-shadow:0 10px 0 rgba(0,0,0,.35); }
.bocad { position:absolute; opacity:0; padding:14px 30px; background:#fff; color:#0a0a0a; border:6px solid #0a0a0a; border-radius:40px; font-family:"Anton", sans-serif; white-space:nowrap; box-shadow:0 8px 0 rgba(0,0,0,.35); }
.bocad::after { content:""; position:absolute; left:40px; bottom:-30px; border:16px solid transparent; border-top:22px solid #0a0a0a; }
.num-m { position:absolute; opacity:0; min-width:84px; height:84px; padding:0 18px; border-radius:50px; background:#facc15; border:6px solid #0a0a0a; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:52px; line-height:72px; text-align:center; box-shadow:0 8px 0 rgba(0,0,0,.4); }
.num-m.rata { background:#fff; font-size:44px; }
.intro-tit { position:absolute; left:960px; top:170px; width:900px; opacity:0; text-align:center; font-family:"Anton", sans-serif; font-size:150px; line-height:.95; color:#facc15; -webkit-text-stroke:14px #0a0a0a; paint-order:stroke fill; filter:drop-shadow(0 12px 0 rgba(0,0,0,.45)); z-index:9; }
.intro-tit em { font-style:normal; color:#fff; font-size:120px; }
.trofeo { position:absolute; left:470px; top:600px; opacity:0; display:flex; align-items:center; gap:24px; padding:20px 40px 20px 26px; border-radius:30px; background:rgba(10,10,10,.9); border:6px solid #facc15; font-family:"Anton", sans-serif; z-index:9; box-shadow:0 0 50px rgba(250,204,21,.5); }
.trofeo small { display:block; color:#facc15; font-size:36px; }
.trofeo b { display:block; color:#fff; font-size:60px; font-weight:400; }
.disparo { position:absolute; width:160px; height:160px; margin:-80px 0 0 -80px; opacity:0; border-radius:50%; background:radial-gradient(circle, #fff 0%, #fde047 30%, rgba(249,115,22,.8) 55%, transparent 72%); mix-blend-mode:screen; }
.nivel { position:absolute; left:360px; width:760px; height:0; border-top:6px dashed #67e8f9; opacity:0; transform-origin:0 50%; }
.nivel b { position:absolute; left:0; top:-74px; font-family:"Anton", sans-serif; font-weight:400; font-size:44px; color:#67e8f9; white-space:nowrap; -webkit-text-stroke:8px #0a0a0a; paint-order:stroke fill; }
.agujero { position:absolute; width:34px; height:34px; margin:-17px 0 0 -17px; opacity:0; border-radius:50%; background:#0c4a6e; border:6px solid #67e8f9; box-shadow:0 0 18px #67e8f9; }
.anillo { position:absolute; left:560px; top:70px; width:840px; height:760px; opacity:0; border-radius:50%; border:16px dashed rgba(255,170,255,.55); filter:blur(2px); mix-blend-mode:screen; }
.pasos { position:absolute; left:80px; top:300px; opacity:0; display:flex; align-items:center; gap:16px; font-family:"Anton", sans-serif; z-index:8; }
.pasos b { opacity:0; font-weight:400; font-size:48px; padding:8px 26px; border-radius:40px; background:#f0abfc; color:#0a0a0a; border:5px solid #0a0a0a; }
.pasos i { font-style:normal; font-size:60px; color:#fff; -webkit-text-stroke:6px #0a0a0a; paint-order:stroke fill; }
`;
