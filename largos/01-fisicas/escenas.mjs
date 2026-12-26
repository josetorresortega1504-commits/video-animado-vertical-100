// Largo 01 · 19 detalles de físicas y realismo de GTA 6 (1920×1080, ~7:30).
// Datos: detalles mostrados en gameplay en «50 DETALLES INCREÍBLES de GTA 6» (Vista Gamer), reescritos y sin usar sus imágenes.
// Arte propio: el muñeco del canal hace de jugador; sin personajes, logos ni capturas de Rockstar.
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
const { T, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, MASCOTA, icono } = A;

const FIN = A.iniciar(path.dirname(fileURLToPath(import.meta.url)), {});
const G = T.segs("narrador");
const s = (i) => G[i].ini, f = (i) => G[i].fin;
const TOTAL = 19;
// [n, frase de la tarjeta, frase donde empieza el contenido, título, icono, color]
const D = [
  [1, 4, 6, "Las nubes", "cloud", "#7dd3fc"], [2, 10, 12, "El balón de básquet", "basketball", "#fb923c"],
  [3, 18, 20, "Camiones de carga", "truck", "#facc15"], [4, 25, 27, "Los choques", "car-front", "#f87171"],
  [5, 32, 34, "Ruedas que se gastan", "disc", "#a3a3a3"], [6, 37, 39, "Los pinchazos", "wind", "#93c5fd"],
  [7, 43, 45, "Abollar un coche", "footprints", "#c4b5fd"], [8, 51, 53, "Las hojas", "leaf", "#86efac"],
  [9, 57, 59, "Barcos que se hunden", "sailboat", "#38bdf8"], [10, 63, 65, "Rocas de montaña", "mountain", "#d6d3d1"],
  [11, 69, 71, "Los flotadores", "life-buoy", "#f9a8d4"], [12, 77, 79, "El barro", "droplets", "#d97706"],
  [13, 85, 87, "Atascado en la arena", "tent-tree", "#fcd34d"], [14, 90, 92, "El kayak", "waves", "#5eead4"],
  [15, 95, 97, "El camión volquete", "construction", "#fbbf24"], [16, 103, 105, "Las estrellas", "sparkles", "#a5b4fc"],
  [17, 109, 111, "Puertas del coche", "door-open", "#fca5a5"], [18, 117, 119, "El móvil al volante", "smartphone", "#67e8f9"],
  [19, 124, 126, "Las bebidas", "cup-soda", "#f472b6"],
];
const OUT = 132;
const finDetalle = (k) => (k + 1 < D.length ? s(D[k + 1][1]) : s(OUT));
const pjPunto = A.pjPunto;
const tar = (k) => { const [n, it, , tit, icn, col] = D[k]; A.tarjeta(n, tit, s(it), { color: col, icono: icn }); };

T.CAPAS.push(A.PROG);
// ------------------------------------------------------------------ intro
A.intro("19 detalles de físicas de GTA 6", "que parecen imposibles", s(4));

// tarjetas y marcador de cada detalle
D.forEach(([n, it, ic, tit, icn, col], k) => {
  A.marcador(n, TOTAL, tit, s(ic), finDetalle(k));
  A.clip(`d${String(n).padStart(2, "0")}`, s(ic) + 0.4, finDetalle(k) - 0.3);
});
A.presentador(s(6) - 0.2, s(OUT));

// ================================================================== 1 · nubes
{
  tar(0);
  const t0 = s(6), t1 = finDetalle(0);
  T.escena("d1", `${A.cielo("#38bdf8", "#e0f2fe")}${A.sol(1350, 90)}
    ${A.nube("d1-n1", 1500, 120, 1.1)}${A.nube("d1-n2", 2200, 300, 1.6)}${A.nube("d1-n3", 2700, 80, 1.2)}
    <div id="d1-avw" style="position:absolute; left:380px; top:300px">${A.avion("d1-av", { x: 0, y: 0, w: 700 })}</div>
    <div id="d1-niebla" style="position:absolute; inset:0; background:radial-gradient(ellipse at 50% 50%, #f8fafc, #cbd5e1); opacity:0"></div>
    ${A.boom("d1-b", "¡TURBULENCIAS!", { x: 760, y: 120, s: 1.3, color: "#f87171" })}
    ${A.rotulo("d1-r", "VUELO SUAVE", { y: 110, size: 100, color: "#fff" })}`, { fondo: "#38bdf8" });
  T.cortar("d1", t0, { tipo: "seco" });
  A.mostrar("#d1-r", t0 + 0.3, 0.3, "opacity:0, y:-30");
  A.ocultar("#d1-r", s(7) - 0.2);
  add(`tl.fromTo("#d1-avw", {y:0}, {y:-16, duration:1.2, yoyo:true, repeat:${Math.floor((s(7) - t0) / 1.2)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  // las nubes se acercan (el avión «avanza»)
  add(`tl.fromTo(["#d1-n1","#d1-n2","#d1-n3"], {x:0}, {x:-1500, duration:${r3(s(8) - t0)}, ease:"power1.in", immediateRender:false}, ${r3(t0)});`);
  // dentro de la nube: niebla y sacudidas
  add(`tl.to("#d1-niebla", {opacity:0.93, duration:1.2, ease:"power2.in"}, ${r3(s(7) + 1)});`);
  add(`tl.fromTo("#d1-avw", {rotation:0, y:0}, {keyframes:[{rotation:-4, y:-30, duration:0.18},{rotation:5, y:24, duration:0.2},{rotation:-3, y:-18, duration:0.16},{rotation:4, y:30, duration:0.22},{rotation:-5, y:-26, duration:0.18},{rotation:2, y:10, duration:0.2}], repeat:4, transformOrigin:"50% 50%", immediateRender:false}, ${r3(s(8))});`);
  A.estallar("d1-b", s(8) + 0.1);
  A.T.temblor(s(8) + 0.2, { amp: 10, veces: 10 });
  // sale de la nube
  add(`tl.to("#d1-niebla", {opacity:0, duration:1.0, ease:"power2.out"}, ${r3(s(9))});`);
  add(`tl.to("#d1-avw", {rotation:0, y:0, duration:0.6, ease:"power2.out", overwrite:"auto"}, ${r3(s(9) + 0.3)});`);
  add(`tl.fromTo("#d1-avw", {x:0}, {x:160, duration:${r3(t1 - s(9))}, ease:"none", immediateRender:false}, ${r3(s(9))});`);
  sfx("whoosh", s(7) + 1);
}

// ================================================================== 2 · balón de básquet
{
  tar(1);
  const t0 = s(12), t1 = finDetalle(1);
  const [vx, vy] = [940 + 230 * 1.1, 470 + 46 * 1.1]; // ventanilla trasera del coche
  T.escena("d2a", `${A.cielo("#7dd3fc", "#f0f9ff")}${A.edificios(5, { top: 260, alto: 460, color: "#cbd5e1", luces: "#94a3b8" })}${A.suelo(760)}
    ${A.canasta("d2-can", { x: 120, y: 240 })}
    ${A.coche("d2-co", { x: 940, y: 560, w: 470, color: "#22c55e" })}
    ${T.pj("d2-pjw", "d2pj", 420, 300, 1.0, MASCOTA)}
    ${A.balon("d2-bal", { x: 600, y: 610, d: 70 })}
    <div id="d2-roto" style="position:absolute; left:${vx}px; top:${vy}px; width:90px; height:44px; opacity:0">${icono("x", { size: 60, color: "#0a0a0a", stroke: 4 })}</div>
    ${A.trozos("d2-cr", 16, { x: vx + 30, y: vy + 20 })}
    ${A.boom("d2-b", "¡CRASH!", { x: vx - 120, y: vy - 260 })}`, { fondo: "#7dd3fc" });
  T.cortar("d2a", t0, { tipo: "seco" });
  // bota el balón
  const nb = Math.floor((s(13) - t0) / 0.5);
  add(`tl.fromTo("#d2-bal", {y:0}, {y:110, duration:0.25, yoyo:true, repeat:${nb * 2 - 1}, ease:"power2.in", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#d2pj-anteD", {rotation:0}, {rotation:-25, svgOrigin:"161 240", duration:0.25, yoyo:true, repeat:${nb * 2 - 1}, immediateRender:false}, ${r3(t0)});`);
  vidaPersonaje("d2pj", t0, t1, 4);
  // lanza contra la ventanilla
  const tl0 = s(13) + 1.8;
  pose("d2pj", tl0 - 0.3, { bD: -110, aD: -20, boca: BOCA.abierta, dur: 0.2 });
  add(`tl.to("#d2-bal", {keyframes:[{x:${vx - 600 + 10}, y:${vy - 610 - 160}, duration:0.3, ease:"power1.out"},{x:${vx - 600 + 10}, y:${vy - 610 + 4}, duration:0.18, ease:"power2.in"}]}, ${r3(tl0)});`);
  sfx("whoosh", tl0);
  const tc = tl0 + 0.5;
  add(`tl.to("#d2-co-ven", {attr:{fill:"#1e293b"}, duration:0.05}, ${r3(tc)});`);
  A.lanzarTrozos("d2-cr", 16, tc, { dx: 60, dy: -160, abre: 220, grav: 380 });
  A.estallar("d2-b", tc);
  A.mostrar("#d2-roto", tc, 0.1);
  A.sacudir("#d2-co", tc, { x: 8, veces: 5 });
  add(`tl.to("#d2-bal", {scale:0.8, opacity:0.85, duration:0.3}, ${r3(tc + 0.1)});`);
  pose("d2pj", tc + 0.3, { bI: -140, bD: -140, aI: -30, aD: 30, cejas: 7, boca: BOCA.oh, dur: 0.25 });
  // parte B: caja de la camioneta
  T.escena("d2b", `${A.cielo("#7dd3fc", "#f0f9ff")}
    <div id="d2-fondo" style="position:absolute; left:0; top:0; width:5000px; height:1080px">${A.edificios(9, { top: 300, alto: 420, color: "#94a3b8", luces: "#e2e8f0" }).replace('class="ciudad"', 'class="ciudad" style="width:5000px"')}</div>
    ${A.suelo(760)}
    ${A.camioneta("d2-cam", { x: 560, y: 500, w: 720 })}
    ${A.balon("d2-b2", { x: 900, y: 180, d: 80 })}
    ${A.rotulo("d2-r", "¡INERCIA!", { x: 300, y: 140, w: 1100, size: 120 })}`, { fondo: "#7dd3fc" });
  T.cortar("d2b", s(16), { tipo: "seco" });
  // el balón cae en la caja (centro de la caja ≈ x 560+115*1.64, suelo de la caja y ≈ 500+64*1.64)
  add(`tl.fromTo("#d2-b2", {x:0, y:-200, rotation:0}, {x:-150, y:${500 + 64 * 1.64 - 80 - 180}, rotation:200, duration:0.6, ease:"bounce.out", immediateRender:false}, ${r3(s(16) + 0.6)});`);
  sfx("golpe-suave", s(16) + 1.0);
  // acelera: el fondo se va, el balón rueda hacia atrás y rebota en la pared trasera
  add(`tl.fromTo("#d2-fondo", {x:0}, {x:-2600, duration:${r3(t1 - s(17))}, ease:"power2.in", immediateRender:false}, ${r3(s(17))});`);

  A.rodar("d2-cam", [["r1", 85, 128], ["r2", 340, 128]], s(17), t1, 14);
  add(`tl.to("#d2-b2", {keyframes:[{x:-290, rotation:-300, duration:0.6, ease:"power2.in"},{x:-230, rotation:-200, duration:0.35, ease:"power2.out"},{x:-290, rotation:-300, duration:0.4, ease:"power2.in"},{x:-260, duration:0.3}]}, ${r3(s(17) + 0.4)});`);
  sfx("golpe-suave", s(17) + 1.0); sfx("golpe-suave", s(17) + 1.75);
  A.mostrar("#d2-r", s(17) + 1.0, 0.3, "opacity:0, scale:1.5");
  sfx("whoosh", s(17));
}

// ================================================================== 3 · camión de carga
{
  tar(2);
  const t0 = s(20), t1 = finDetalle(2);
  T.escena("d3", `${A.cielo("#93c5fd", "#eff6ff")}
    <div id="d3-mont" style="position:absolute; left:0; top:400px; width:3800px; height:400px; background:repeating-linear-gradient(90deg, #86efac 0 300px, #4ade80 300px 600px); clip-path:polygon(0 100%, 5% 40%, 12% 70%, 20% 20%, 30% 60%, 40% 30%, 52% 75%, 62% 25%, 75% 65%, 85% 35%, 100% 70%, 100% 100%)"></div>
    ${A.suelo(760)}
    <div id="d3-lin" style="position:absolute; left:0; top:760px; width:4000px; height:200px"><i class="linea-c" style="position:absolute; left:0; right:0; top:60px"></i></div>
    ${A.camionCarga("d3-cam", { x: 360, y: 440, w: 1000 })}
    ${A.coche("d3-co", { x: -600, y: 610, w: 360, color: "#3b82f6" })}
    ${A.senal("d3-f1", { x: 440, y: 300, ic: "arrow-down" })}${A.senal("d3-f2", { x: 670, y: 300, ic: "arrow-down" })}${A.senal("d3-f3", { x: 900, y: 300, ic: "arrow-down" })}
    ${A.boom("d3-b", "¡PUM!", { x: 140, y: 380, s: 0.9 })}
    ${A.rotulo("d3-r", "CADA PIEZA CON SU FÍSICA", { y: 120, size: 90 })}`, { fondo: "#93c5fd" });
  T.cortar("d3", t0, { tipo: "seco" });
  add(`tl.fromTo("#d3-lin", {x:0}, {x:-170*12, duration:${r3(s(21) - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#d3-mont", {x:0}, {x:-500, duration:${r3(s(21) - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  A.rodar("d3-cam", [["r1", 110, 166], ["r2", 420, 166], ["r3", 660, 166]], t0, s(21), 10);
  // cuerdas señaladas
  ["d3-f1", "d3-f2", "d3-f3"].forEach((id, k) => { A.mostrar(`#${id}`, s(21) + 0.4 + k * 0.2, 0.25, "opacity:0, y:-40"); add(`tl.to("#${id}", {y:20, duration:0.3, yoyo:true, repeat:5}, ${r3(s(21) + 1 + k * 0.2)});`); });
  ["d3-cam-c1", "d3-cam-c2", "d3-cam-c3"].forEach((id) => A.parpadear(`#${id}`, s(21) + 0.6, 3));
  // se rompen una a una
  [0, 1, 2].forEach((k) => {
    const tk = s(22) + 0.5 + k * 0.8;
    A.ocultar(`#d3-f${k + 1}`, tk - 0.1, 0.15);
    add(`tl.to("#d3-cam-c${k + 1}", {opacity:0, scaleY:0.2, transformOrigin:"50% 0%", duration:0.15}, ${r3(tk)});`);
    sfx("pop", tk);
  });
  // golpecito: el coche azul toca la parte de atrás
  const tg = s(23) + 2.2;
  add(`tl.fromTo("#d3-co", {x:0}, {x:950, duration:1.2, ease:"power2.in", immediateRender:false}, ${r3(tg - 1.2)});`);
  A.rodar("d3-co", [["r1", 95, 128], ["r2", 325, 128]], tg - 1.2, tg, 3);
  add(`tl.to("#d3-co", {x:900, duration:0.3, ease:"power2.out"}, ${r3(tg)});`);
  A.estallar("d3-b", tg);
  A.sacudir("#d3-cam", tg, { x: 10, veces: 5 });
  // la carga se cae pieza a pieza
  const caidas = [[-260, 330, -80], [-120, 360, 50], [40, 340, -30], [-320, 300, 120], [-60, 320, -140], [120, 310, 90]];
  caidas.forEach(([dx, dy, rot], k) => {
    const tk = tg + 0.15 + k * 0.12;
    add(`tl.to("#d3-cam-p${k + 1}", {keyframes:[{x:${dx * 0.4}, y:-60, rotation:${rot * 0.3}, duration:0.3, ease:"power2.out"},{x:${dx}, y:${dy}, rotation:${rot}, duration:0.45, ease:"power2.in"},{y:${dy - 40}, rotation:${rot * 1.2}, duration:0.18, ease:"power2.out"},{y:${dy}, duration:0.18, ease:"power2.in"}], transformOrigin:"50% 50%", transformBox:"fill-box"}, ${r3(tk)});`);
    sfx("golpe-suave", tk + 0.75);
  });
  A.mostrar("#d3-r", s(24) + 0.3, 0.3, "opacity:0, y:-30");
}

// ================================================================== 4 · choques
{
  tar(3);
  const t0 = s(27), t1 = finDetalle(3);
  T.escena("d4a", `${A.cielo("#a5b4fc", "#eef2ff")}${A.suelo(760)}
    <div style="position:absolute; left:1330px; top:300px; width:150px; height:470px; background:repeating-linear-gradient(0deg, #78716c 0 50px, #57534e 50px 56px); border:8px solid #0a0a0a"></div>
    ${A.coche("d4-co", { x: -200, y: 560, w: 470, color: "#ef4444" })}
    ${A.trozos("d4-hu", 10, { x: 1300, y: 600, color: "#9ca3af", tam: 50, forma: "humo" })}
    ${A.boom("d4-b", "¡CRASH!", { x: 1060, y: 330, s: 1.2 })}
    ${A.rotulo("d4-r", "CAPÓ · PARACHOQUES · FRENTE", { y: 120, size: 84 })}`, { fondo: "#a5b4fc" });
  T.cortar("d4a", t0, { tipo: "seco" });
  const tc = s(28) + 0.6;
  add(`tl.fromTo("#d4-co", {x:0}, {x:1070, duration:${r3(tc - t0)}, ease:"power2.in", immediateRender:false}, ${r3(t0)});`);
  A.rodar("d4-co", [["r1", 95, 128], ["r2", 325, 128]], t0, tc, 9);
  A.estallar("d4-b", tc, { sonido: "impacto" });
  A.T.temblor(tc, { amp: 18, veces: 8 });
  add(`tl.to("#d4-co-capo", {scaleX:0.45, transformOrigin:"0% 50%", transformBox:"fill-box", duration:0.12}, ${r3(tc)});`);
  add(`tl.to("#d4-co-chapa", {attr:{d:"M18 128 L18 92 Q20 74 40 72 L112 66 L150 24 Q158 16 172 16 L278 16 Q292 16 302 26 L330 60 L352 50 L340 80 L362 96 L344 128 Z"}, duration:0.12}, ${r3(tc)});`);
  add(`tl.to("#d4-co-golpes", {opacity:1, duration:0.1}, ${r3(tc)});`);
  add(`tl.to("#d4-co-ven", {attr:{fill:"#64748b"}, duration:0.1}, ${r3(tc)});`);
  add(`tl.to("#d4-co", {x:1030, rotation:-2, duration:0.3, ease:"power2.out"}, ${r3(tc + 0.05)});`);
  A.lanzarTrozos("d4-hu", 10, tc + 0.1, { dy: -260, abre: 140, grav: -100, dur: 1.6 });
  A.mostrar("#d4-r", tc + 0.8, 0.3, "opacity:0, y:-30");
  // el personaje también sufre: primer plano con raspones
  const X = 760, Y = 330, E = 1.1;
  const [bx, by] = pjPunto(X, Y, E, 40, 250), [cx, cy] = pjPunto(X, Y, E, 92, 110), [bx2, by2] = pjPunto(X, Y, E, 180, 250);
  const rasp = (id, x, y, rot) => `<div id="${id}" style="position:absolute; left:${x - 30}px; top:${y - 12}px; width:60px; height:24px; opacity:0; transform:rotate(${rot}deg); background:repeating-linear-gradient(90deg, #dc2626 0 6px, transparent 6px 12px); border-radius:8px"></div>`;
  T.escena("d4b", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 45% 50%, #475569, #0f172a 70%)"></div>
    ${T.pj("d4-pjw", "d4pj", X, Y, E, MASCOTA)}
    ${rasp("d4-r1", bx, by, -20)}${rasp("d4-r2", bx2, by2, 25)}${rasp("d4-r3", cx, cy, -10)}
    ${A.rotulo("d4-r4", "RASPONES Y GOLPES", { y: 110, size: 100, color: "#f87171" })}`, { fondo: "#0f172a" });
  T.cortar("d4b", s(29), { tipo: "glitch" });
  pose("d4pj", s(29) + 0.2, { bI: 20, bD: -20, cejas: 6, boca: BOCA.triste, dur: 0.3 });
  vidaPersonaje("d4pj", s(29), s(31), 6);
  ["d4-r1", "d4-r2", "d4-r3"].forEach((id, k) => { A.mostrar(`#${id}`, s(30) + 0.6 + k * 0.7, 0.2, "opacity:0, scale:0.3"); sfx("pop", s(30) + 0.6 + k * 0.7); });
  A.mostrar("#d4-r4", s(30) + 0.3, 0.3, "opacity:0, y:-30");
  // moto: sale despedida y se arrastra con chispas
  T.escena("d4c", `${A.cielo("#fca5a5", "#fff1f2")}${A.suelo(760)}
    ${A.moto("d4-mo", { x: -400, y: 610, w: 320 })}
    ${T.pj("d4-pmw", "d4pm", -300, 300, 0.75, MASCOTA)}
    ${A.trozos("d4-ch", 18, { x: 900, y: 790, color: "#fbbf24", tam: 14, forma: "chispa" })}
    ${A.boom("d4-b2", "¡AY!", { x: 1000, y: 260, color: "#fb923c" })}`, { fondo: "#fca5a5" });
  T.cortar("d4c", s(31), { tipo: "seco" });
  const tm = s(31) + 2.2;
  add(`tl.fromTo("#d4-mo", {x:0}, {x:1100, duration:2.2, ease:"power1.in", immediateRender:false}, ${r3(s(31))});`);
  add(`tl.fromTo("#d4-pmw", {x:0, y:100}, {x:1100, y:100, duration:2.2, ease:"power1.in", immediateRender:false}, ${r3(s(31))});`);
  add(`tl.to("#d4-mo", {x:1300, rotation:-80, y:60, duration:0.9, ease:"power2.out", transformOrigin:"50% 100%"}, ${r3(tm)});`);
  add(`tl.to("#d4-pmw", {keyframes:[{x:1250, y:-60, rotation:-120, duration:0.4, ease:"power2.out"},{x:1380, y:260, rotation:-270, duration:0.4, ease:"power2.in"},{x:1460, y:260, rotation:-270, duration:0.8, ease:"power3.out"}]}, ${r3(tm)});`);
  A.lanzarTrozos("d4-ch", 18, tm + 0.3, { dx: -80, dy: -120, abre: 200, grav: 200, dur: 0.7 });
  A.estallar("d4-b2", tm + 0.1, { sonido: "impacto" });
  pose("d4pm", tm, { bI: -150, bD: -150, aI: -40, aD: 40, boca: BOCA.oh, dur: 0.2 });
}

// ================================================================== 5 · ruedas que se gastan
{
  tar(4);
  const t0 = s(34), t1 = finDetalle(4);
  T.escena("d5", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 40% 50%, #64748b, #1e293b 70%)"></div>
    ${A.suelo(860, "#1f2937", { linea: false })}
    ${A.ruedaGrande("d5-w", { x: 390, y: 260, d: 600 })}
    ${A.trozos("d5-hu", 16, { x: 560, y: 820, color: "#e5e7eb", tam: 90, forma: "humo" })}
    ${A.trozos("d5-ch", 24, { x: 690, y: 820, color: "#fbbf24", tam: 16, forma: "chispa" })}
    ${A.boom("d5-b", "¡PUM!", { x: 520, y: 120, s: 1.4 })}
    <div class="medidor" id="d5-m" style="position:absolute; left:1150px; top:300px; width:340px; height:60px; border:7px solid #0a0a0a; border-radius:30px; background:#1f2937; overflow:hidden">
      <i id="d5-mi" style="position:absolute; left:0; top:0; bottom:0; width:100%; background:#22c55e"></i></div>
    ${A.rotulo("d5-mt", "DIBUJO DEL NEUMÁTICO", { x: 1100, y: 220, w: 440, size: 46, color: "#fff" })}
    ${A.rotulo("d5-r", "¡SOBRE LA LLANTA!", { y: 110, size: 110, color: "#fbbf24" })}`, { fondo: "#1e293b" });
  T.cortar("d5", t0, { tipo: "seco" });
  A.mostrar("#d5-mt", t0 + 0.8, 0.3, "opacity:0, y:-20");
  add(`tl.fromTo("#d5-w", {rotation:0}, {rotation:${360 * 40}, duration:${r3(t1 - t0)}, ease:"none", transformOrigin:"50% 50%", immediateRender:false}, ${r3(t0)});`);
  A.lanzarTrozos("d5-hu", 16, t0 + 0.3, { dx: -300, dy: -120, abre: 200, grav: -200, dur: 2.2 });
  A.lanzarTrozos("d5-hu", 16, t0 + 3.2, { dx: -300, dy: -120, abre: 200, grav: -200, dur: 2.2 });
  // se va quedando liso
  add(`tl.to("#d5-w-dib", {opacity:0, duration:${r3(s(35) - t0 - 1)}, ease:"none"}, ${r3(t0 + 1)});`);
  add(`tl.to("#d5-mi", {width:"8%", backgroundColor:"#ef4444", duration:${r3(s(35) - t0 - 1)}, ease:"none"}, ${r3(t0 + 1)});`);
  // revienta
  const tr = s(35) + 1.8;
  A.estallar("d5-b", tr, { sonido: "impacto" });
  add(`tl.to("#d5-w-neu", {opacity:0, scale:1.15, transformOrigin:"50% 50%", transformBox:"fill-box", duration:0.15}, ${r3(tr)});`);
  add(`tl.to("#d5-w", {y:110, duration:0.2, ease:"power2.in"}, ${r3(tr)});`);
  A.ocultar("#d5-m", tr); A.ocultar("#d5-mt", tr);
  for (let k = 0; k < 4; k++) A.lanzarTrozos("d5-ch", 24, s(36) + k * 0.9, { dx: -260, dy: -150, abre: 160, grav: 260, dur: 0.8 });
  A.mostrar("#d5-r", s(36) + 0.3, 0.3, "opacity:0, scale:1.4");
  sfx("subida", t0 + 0.5);
}

// ================================================================== 6 · pinchazos
{
  tar(5);
  const t0 = s(39), t1 = finDetalle(5);
  T.escena("d6", `${A.cielo("#bfdbfe", "#eff6ff")}${A.suelo(760)}
    <div id="d6-cw" style="position:absolute; left:640px; top:520px">${A.coche("d6-co", { x: 0, y: 0, w: 560, color: "#a855f7" })}</div>
    ${A.rotulo("d6-p1", "PSSSS…", { x: 1050, y: 470, w: 400, size: 80, color: "#bae6fd" })}
    ${A.trozos("d6-ai", 10, { x: 1050, y: 700, color: "#e0f2fe", tam: 40, forma: "humo" })}
    ${A.rotulo("d6-r", "NO EXPLOTA: SE DESINFLA", { y: 120, size: 96 })}`, { fondo: "#bfdbfe" });
  T.cortar("d6", t0, { tipo: "seco" });
  A.mostrar("#d6-r", t0 + 1.4, 0.3, "opacity:0, y:-30");
  // la rueda delantera se aplasta poco a poco y el coche se inclina
  add(`tl.to("#d6-co-r2", {scaleY:0.62, transformOrigin:"50% 100%", transformBox:"fill-box", duration:${r3(s(41) - s(40))}, ease:"none"}, ${r3(s(40))});`);
  add(`tl.to("#d6-cw", {rotation:2.6, y:10, transformOrigin:"10% 100%", duration:${r3(s(41) - s(40))}, ease:"none"}, ${r3(s(40))});`);
  A.mostrar("#d6-p1", s(40) + 0.3, 0.3); add(`tl.to("#d6-p1", {opacity:0.4, duration:0.4, yoyo:true, repeat:5}, ${r3(s(40) + 0.7)});`);
  A.lanzarTrozos("d6-ai", 10, s(40) + 0.4, { dx: 160, dy: -80, abre: 100, grav: -80, dur: 2 });
  A.ocultar("#d6-p1", s(41));
  // conduce torcido
  add(`tl.fromTo("#d6-cw", {x:0}, {x:-260, duration:${r3(t1 - s(41))}, ease:"power1.in", immediateRender:false}, ${r3(s(41))});`);
  add(`tl.to("#d6-cw", {rotation:4.5, duration:0.35, yoyo:true, repeat:${Math.floor((t1 - s(41)) / 0.35) - 1}, ease:"sine.inOut"}, ${r3(s(42))});`);
  A.rodar("d6-co", [["r1", 95, 128]], s(41), t1, -6);
}

// ================================================================== 7 · abollar un coche (y aviso de suscribirse)
{
  tar(6);
  const t0 = s(45), t1 = finDetalle(6);
  const X = 860, Y = 120, E = 0.8;
  T.escena("d7", `${A.cielo("#ddd6fe", "#f5f3ff")}${A.suelo(760)}
    ${A.coche("d7-co", { x: 560, y: 470, w: 700, color: "#0ea5e9" })}
    ${T.pj("d7-pjw", "d7pj", X, Y, E, MASCOTA)}
    <div id="d7-ok" style="position:absolute; left:870px; top:420px; opacity:0">${icono("shield-check", { size: 110, color: "#22c55e", stroke: 2.6 })}</div>
    ${A.rotulo("d7-r", "¡COMO GRANIZO!", { y: 110, size: 110, color: "#c4b5fd" })}`, { fondo: "#ddd6fe" });
  T.cortar("d7", t0, { tipo: "seco" });
  T.CAPAS.push(A.suscribete());
  // camina y salta sobre el techo
  const n = Math.floor((s(47) - t0 - 0.6) / 0.62);
  add(`tl.fromTo("#d7-pjw", {x:-160}, {x:200, duration:${r3(n * 0.62)}, ease:"none", immediateRender:false}, ${r3(t0 + 0.6)});`);
  for (let k = 0; k < n; k++) {
    const tk = t0 + 0.6 + k * 0.62;
    add(`tl.to("#d7-pjw", {y:-90, duration:0.28, ease:"power2.out", yoyo:true, repeat:1}, ${r3(tk)});`);
    add(`tl.to("#d7-co-cuerpo", {scaleY:0.95, transformOrigin:"50% 100%", duration:0.06, yoyo:true, repeat:1}, ${r3(tk + 0.56)});`);
    sfx("golpe-suave", tk + 0.56);
  }
  add(`tl.to("#d7-co-golpes", {opacity:0.65, duration:${r3(n * 0.62)}, ease:"none"}, ${r3(t0 + 0.6)});`);
  add(`tl.to("#d7-co-chapa", {attr:{d:"M18 128 L18 92 Q20 74 40 72 L112 66 L150 30 Q158 22 172 24 L200 30 L230 22 L262 30 L278 24 Q292 22 302 30 L338 66 L384 76 Q404 80 404 98 L404 128 Z"}, duration:${r3(n * 0.62)}, ease:"none"}, ${r3(t0 + 0.6)});`);
  vidaPersonaje("d7pj", t0, t1, 7);
  // el parabrisas aguanta
  A.mostrar("#d7-ok", s(47) + 0.2, 0.3, "opacity:0, scale:0.3"); sfx("pop", s(47) + 0.2);
  A.ocultar("#d7-ok", s(48));
  add(`tl.to("#d7-co-golpes", {opacity:1, duration:0.6}, ${r3(s(48))});`);
  A.mostrar("#d7-r", s(48) + 1.2, 0.3, "opacity:0, scale:1.4");
  pose("d7pj", s(48), { bI: -140, bD: -140, aI: -30, aD: 30, boca: BOCA.abierta, dur: 0.3 });
  // suscríbete
  add(`tl.fromTo("#suscr", {opacity:0, y:-60, scale:0.8}, {opacity:1, y:0, scale:1, duration:0.35, ease:"back.out(2.2)", immediateRender:false}, ${r3(s(50))});`);
  latido("#suscr", s(50) + 2, 1.1); latido("#suscr", s(50) + 4, 1.1);
  add(`tl.to("#suscr", {opacity:0, y:-60, duration:0.25}, ${r3(t1 - 0.4)});`);
  sfx("notificacion", s(50));
  A.ocultar("#d7-r", s(50));
}

// ================================================================== 8 · hojas
{
  tar(7);
  const t0 = s(53), t1 = finDetalle(7);
  T.escena("d8", `${A.cielo("#bbf7d0", "#f0fdf4")}${A.suelo(760, "#334155", { cesped: "#16a34a" })}
    ${A.arbol("d8-ar", { x: 1050, y: 300, s: 1.0, n: 18 })}
    ${A.coche("d8-co", { x: -200, y: 610, w: 380, color: "#f97316" })}
    ${A.arbol("d8-a2", { x: 1700, y: 300, s: 1.0, copa: "#65a30d", fruta: "#f97316", n: 10 })}`, { fondo: "#bbf7d0" });
  T.cortar("d8", t0, { tipo: "seco" });
  const caer = (arbol, ks, t, { lejos = 1 } = {}) => ks.forEach((k, j) => {
    const dx = ((j * 37) % 120) - 60, dy = 330 + ((j * 53) % 90);
    add(`tl.to("#${arbol}-h${k}", {keyframes:[{x:${dx * 0.5 * lejos}, y:${dy * 0.4}, rotation:120, duration:0.6, ease:"sine.inOut"},{x:${dx * lejos}, y:${dy}, rotation:280, duration:0.9, ease:"sine.inOut"}]}, ${r3(t + j * 0.05)});`);
  });
  // choque suave
  const tc1 = s(53) + 2.2;
  add(`tl.fromTo("#d8-co", {x:0}, {x:1000, duration:2.0, ease:"power1.out", immediateRender:false}, ${r3(tc1 - 2.0)});`);
  A.rodar("d8-co", [["r1", 95, 128], ["r2", 325, 128]], tc1 - 2.0, tc1, 4);
  A.sacudir("#d8-ar-copa", tc1, { x: 8, veces: 5 }); sfx("golpe-suave", tc1);
  caer("d8-ar", [1, 2, 3, 4, 5], tc1);
  // choque fuerte
  const tc2 = s(54) + 1.2;
  add(`tl.to("#d8-co", {x:700, duration:0.5, ease:"power2.out"}, ${r3(tc2 - 1.2)});`);
  add(`tl.to("#d8-co", {x:1010, duration:0.5, ease:"power3.in"}, ${r3(tc2 - 0.5)});`);
  A.sacudir("#d8-ar-copa", tc2, { x: 20, veces: 9 }); sfx("golpe", tc2); A.T.temblor(tc2, { amp: 8, veces: 5 });
  caer("d8-ar", [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], tc2, { lejos: 2 });
  // otro árbol con frutas: la cámara pasa al segundo árbol
  add(`tl.to("#d8-c", {x:-700, duration:0.9, ease:"power2.inOut"}, ${r3(s(55))});`);
  const tc3 = s(56) + 1.4;
  A.sacudir("#d8-a2-copa", tc3, { x: 16, veces: 7 }); sfx("golpe", tc3);
  caer("d8-a2", [1, 2, 3, 4, 5, 6], tc3);
  [1, 2, 3, 4].forEach((k) => { add(`tl.to("#d8-a2-f${k}", {y:${300 - k * 4}, duration:0.6, ease:"bounce.out"}, ${r3(tc3 + 0.2 + k * 0.15)});`); sfx("pop", tc3 + 0.6 + k * 0.15); });
}

// ================================================================== 9 · barcos que se hunden
{
  tar(8);
  const t0 = s(59), t1 = finDetalle(8);
  T.escena("d9", `${A.cielo("#7dd3fc", "#e0f2fe")}${A.sol(260, 100)}
    ${A.agua(640, "#0284c7")}
    <div id="d9-bw" style="position:absolute; left:640px; top:470px">${A.bote("d9-bo", { x: 0, y: 0, w: 620 })}</div>
    <div style="position:absolute; left:0; right:0; top:700px; bottom:0; background:rgba(2,132,199,.72)"></div>
    ${A.trozos("d9-go", 12, { x: 980, y: 640, color: "#e0f2fe", tam: 20, forma: "humo" })}
    ${A.boom("d9-b", "¡PAM!", { x: 870, y: 240, s: 0.9 })}
    ${A.rotulo("d9-r", "SE HUNDE POCO A POCO", { y: 110, size: 100 })}`, { fondo: "#7dd3fc" });
  T.cortar("d9", t0, { tipo: "seco" });
  add(`tl.fromTo("#d9-bw", {y:0, rotation:0}, {y:10, rotation:1.5, duration:1.1, yoyo:true, repeat:${Math.floor((s(60) - t0) / 1.1)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  const td = s(59) + 1.6;
  A.estallar("d9-b", td);
  add(`tl.to("#d9-bo-agujero", {attr:{r:14}, duration:0.15}, ${r3(td)});`);
  A.lanzarTrozos("d9-go", 12, s(60) + 0.3, { dx: -40, dy: -90, abre: 60, grav: 150, dur: 1.1 });
  A.lanzarTrozos("d9-go", 12, s(60) + 1.6, { dx: -40, dy: -90, abre: 60, grav: 150, dur: 1.1 });
  A.mostrar("#d9-r", s(60) + 0.5, 0.3, "opacity:0, y:-30");
  add(`tl.to("#d9-bw", {y:70, rotation:6, duration:${r3(s(61) - s(60))}, ease:"none", overwrite:"auto"}, ${r3(s(60))});`);
  add(`tl.to("#d9-bw", {y:140, rotation:14, duration:2.0, ease:"sine.in"}, ${r3(s(61) + 0.2)});`);
  add(`tl.to("#d9-bw", {y:520, rotation:22, duration:2.6, ease:"power1.in"}, ${r3(s(61) + 2.6)});`);
  sfx("whoosh", s(61) + 2.6);
}

// ================================================================== 10 · rocas
{
  tar(9);
  const t0 = s(65), t1 = finDetalle(9);
  const M = { x: 180, y: 160, w: 1300 }, k = M.w / 1500;
  const P = (px, py) => [M.x + px * k, M.y + py * k];
  const [ex, ey] = P(470, 150);
  T.escena("d10", `${A.cielo("#fde68a", "#fef9c3")}
    ${A.montana("d10-m", M)}
    ${A.boom("d10-b", "¡BUM!", { x: ex - 150, y: ey - 150, s: 1.2, color: "#fb923c" })}
    ${A.trozos("d10-po", 16, { x: ex, y: ey, color: "#d6d3d1", tam: 60, forma: "humo" })}
    ${A.rotulo("d10-r", "REACCIÓN EN CADENA", { y: 100, size: 110, color: "#fff" })}`, { fondo: "#fde68a" });
  T.cortar("d10", t0, { tipo: "seco" });
  [1, 2, 3, 4, 5].forEach((j) => A.sacudir(`#d10-m-k${j}`, t0 + 1 + j * 0.3, { x: 3, veces: 3 }));
  const tb = s(66) + 1.6;
  A.estallar("d10-b", tb, { sonido: "impacto" });
  A.lanzarTrozos("d10-po", 16, tb, { dy: -150, abre: 160, grav: -40, dur: 1.4 });
  const rodarRoca = (j, t, dx, dy, vueltas) => add(`tl.to("#d10-m-k${j}", {x:${dx}, y:${dy}, rotation:${360 * vueltas}, transformOrigin:"50% 50%", transformBox:"fill-box", duration:1.6, ease:"power2.in"}, ${r3(t)});`);
  rodarRoca(2, tb + 0.1, 520, 470, 3); sfx("golpe-suave", tb + 1.7);
  rodarRoca(3, tb + 0.2, 580, 520, 3.5);
  rodarRoca(1, s(67) + 0.8, 600, 400, 3); sfx("golpe", s(67) + 0.8);
  rodarRoca(4, s(67) + 1.2, 520, 330, 2.5);
  rodarRoca(5, s(67) + 1.6, 640, 300, 2.5); sfx("golpe-suave", s(67) + 2.6);
  A.T.temblor(s(67) + 1.2, { amp: 6, veces: 8 });
  A.mostrar("#d10-r", s(68), 0.3, "opacity:0, scale:1.4");
}

// ================================================================== 11 · flotadores y pelota de yoga
{
  tar(10);
  const t0 = s(71), t1 = finDetalle(10);
  const X = 700, Y = 60, E = 0.75;
  T.escena("d11a", `<div style="position:absolute; inset:0; background:#e2e8f0"></div>
    <div style="position:absolute; left:120px; right:120px; top:480px; bottom:120px; border:14px solid #f8fafc; outline:8px solid #0a0a0a; background:linear-gradient(180deg,#38bdf8,#0369a1)"></div>
    <div id="d11-fw" style="position:absolute; left:640px; top:520px">${A.flotador("d11-fl", { x: 0, y: 0, w: 420 })}</div>
    ${T.pj("d11-pjw", "d11pj", X, Y, E, MASCOTA)}
    ${A.flotador("d11-co", { x: 1150, y: 560, w: 300, color: "#facc15" })}
    ${A.rotulo("d11-r", "SE HUNDE… Y VUELVE A SUBIR", { y: 110, size: 90 })}`, { fondo: "#e2e8f0" });
  T.cortar("d11a", t0, { tipo: "seco" });
  add(`tl.fromTo(["#d11-fw","#d11-co"], {y:0}, {y:8, duration:1, yoyo:true, repeat:${Math.floor((t1 - t0) / 1) - 1}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  add(`tl.set("#d11-pjw", {opacity:0}, ${r3(t0)});`);
  const ts = s(72) + 0.8;
  add(`tl.fromTo("#d11-pjw", {opacity:1, y:-300}, {y:110, duration:0.5, ease:"power2.in", immediateRender:false}, ${r3(ts)});`);
  add(`tl.to("#d11-fl", {y:60, duration:0.5, ease:"power2.out"}, ${r3(ts + 0.5)});`);
  add(`tl.to("#d11-pjw", {y:170, duration:0.5, ease:"power2.out"}, ${r3(ts + 0.5)});`);
  sfx("golpe-suave", ts + 0.5);
  pose("d11pj", ts + 0.5, { bI: -60, bD: 60, boca: BOCA.oh, dur: 0.2 });
  const tb = s(73) + 0.3;
  add(`tl.to("#d11-pjw", {x:-500, y:-120, duration:0.6, ease:"power2.out"}, ${r3(tb)});`);
  add(`tl.to("#d11-pjw", {opacity:0, duration:0.2}, ${r3(tb + 0.5)});`);
  add(`tl.to("#d11-fl", {y:0, duration:0.8, ease:"back.out(2)"}, ${r3(tb + 0.2)});`);
  A.mostrar("#d11-r", tb + 0.4, 0.3, "opacity:0, y:-30");
  A.sacudir("#d11-co", s(74) + 0.2, { x: 6, veces: 5 });
  // pelota de yoga
  T.escena("d11b", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 45% 50%, #fae8ff, #e9d5ff)"></div>${A.suelo(800, "#a78bfa", { linea: false })}
    ${A.pelotaYoga("d11-y", { x: 620, y: 360, d: 440 })}
    ${A.rotulo("d11-p", "PSSSSS…", { x: 1050, y: 420, w: 500, size: 100, color: "#e0f2fe" })}
    ${A.boom("d11-b", "¡PAM!", { x: 700, y: 120, s: 0.9 })}`, { fondo: "#fae8ff" });
  T.cortar("d11b", s(75), { tipo: "seco" });
  const tp = s(76) + 1.4;
  A.estallar("d11-b", tp);
  add(`tl.to("#d11-y", {scaleY:0.25, scaleX:1.25, duration:${r3(t1 - tp - 0.4)}, ease:"power1.in"}, ${r3(tp + 0.2)});`);
  A.mostrar("#d11-p", tp + 0.3, 0.3); add(`tl.to("#d11-p", {opacity:0.4, duration:0.35, yoyo:true, repeat:5}, ${r3(tp + 0.6)});`);
}

// ================================================================== 12 · barro y camión de bomberos
{
  tar(11);
  const t0 = s(79), t1 = finDetalle(11);
  T.escena("d12", `${A.cielo("#fde68a", "#fffbeb")}${A.suelo(760, "#92400e", { linea: false })}
    <div style="position:absolute; left:500px; top:740px; width:700px; height:60px; border-radius:50%; background:#78350f; border:6px solid #0a0a0a"></div>
    <div id="d12-cw" style="position:absolute; left:-500px; top:560px">${A.coche("d12-co", { x: 0, y: 0, w: 470, color: "#f8fafc" })}</div>
    ${A.trozos("d12-sa", 16, { x: 760, y: 760, color: "#78350f", tam: 26, forma: "humo" })}
    <div id="d12-lav" style="position:absolute; left:1290px; top:160px; opacity:0; display:flex; flex-direction:column; align-items:center; gap:6px">${icono("car", { size: 130, color: "#0ea5e9", stroke: 2.6 })}${icono("droplets", { size: 80, color: "#0ea5e9", stroke: 2.6 })}</div>
    ${A.bomberos("d12-bo", { x: 2000, y: 440, w: 620 })}
    <div id="d12-ch" style="position:absolute; left:1330px; top:470px; width:0; height:46px; border-radius:23px; background:linear-gradient(90deg,#bae6fd,#e0f2fe); border:5px solid #0a0a0a; transform-origin:100% 50%; transform:rotate(-8deg); opacity:0"></div>
    ${A.rotulo("d12-r", "SIEMPRE QUEDA UN POCO", { y: 110, size: 96, color: "#fde68a" })}`, { fondo: "#fde68a" });
  T.cortar("d12", t0, { tipo: "seco" });
  const tp = s(79) + 1.6;
  add(`tl.fromTo("#d12-cw", {x:0}, {x:700, duration:${r3(s(80) + 2 - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  A.rodar("d12-co", [["r1", 95, 128], ["r2", 325, 128]], t0, s(80) + 2, 10);
  A.lanzarTrozos("d12-sa", 16, tp, { dx: -200, dy: -140, abre: 160, grav: 220 });
  A.lanzarTrozos("d12-sa", 16, tp + 1.4, { dx: -200, dy: -140, abre: 160, grav: 220 });
  add(`tl.to("#d12-co-barro", {opacity:0.5, duration:1.5}, ${r3(tp)});`);
  add(`tl.to("#d12-co-barro", {opacity:1, duration:2}, ${r3(s(80))});`);
  add(`tl.to("#d12-co-chapa", {attr:{fill:"#a16207"}, duration:2}, ${r3(s(80))});`);
  add(`tl.to("#d12-co-capo", {attr:{fill:"#a16207"}, duration:2}, ${r3(s(80))});`);
  A.mostrar("#d12-lav", s(81) + 0.3, 0.3, "opacity:0, scale:0.3"); sfx("pop", s(81) + 0.3);
  A.ocultar("#d12-lav", s(82));
  // llega el camión de bomberos y dispara el chorro
  add(`tl.to("#d12-bo", {x:-1000, duration:1.2, ease:"power2.out"}, ${r3(s(82) + 0.2)});`);
  A.rodar("d12-bo", [["r1", 110, 184], ["r2", 330, 184], ["r3", 540, 184]], s(82) + 0.2, s(82) + 1.4, 3);
  const tw = s(83) + 0.6;
  add(`tl.set("#d12-ch", {opacity:1}, ${r3(tw)});`);
  add(`tl.fromTo("#d12-ch", {width:0, x:0}, {width:650, x:-650, duration:0.35, ease:"power2.out", immediateRender:false}, ${r3(tw)});`);
  add(`tl.to("#d12-ch", {opacity:0.75, duration:0.12, yoyo:true, repeat:${Math.floor((t1 - tw - 1) / 0.12)}}, ${r3(tw + 0.4)});`);
  sfx("whoosh", tw);
  add(`tl.to("#d12-co-barro", {opacity:0.22, duration:3}, ${r3(tw + 0.4)});`);
  add(`tl.to(["#d12-co-chapa","#d12-co-capo"], {attr:{fill:"#e7e5e4"}, duration:3}, ${r3(tw + 0.4)});`);
  A.sacudir("#d12-co", tw + 0.4, { x: 4, veces: 9 });
  A.mostrar("#d12-r", s(84) + 1.2, 0.3, "opacity:0, y:-30");
}

// ================================================================== 13 · atascado en la arena
{
  tar(12);
  const t0 = s(87), t1 = finDetalle(12);
  const X = 560, Y = 300, E = 0.85;
  T.escena("d13", `${A.cielo("#67e8f9", "#ecfeff")}${A.agua(600, "#06b6d4")}${A.arena(720)}
    <div id="d13-cw" style="position:absolute; left:700px; top:560px">${A.coche("d13-co", { x: 0, y: 0, w: 470, color: "#ef4444" })}</div>
    ${A.trozos("d13-ar", 18, { x: 800, y: 730, color: "#fbbf24", tam: 22, forma: "humo" })}
    ${T.pj("d13-pjw", "d13pj", X, Y, E, MASCOTA)}
    ${A.rotulo("d13-r", "¡A EMPUJAR!", { y: 110, size: 120 })}`, { fondo: "#67e8f9" });
  T.cortar("d13", t0, { tipo: "seco" });
  add(`tl.set("#d13-pjw", {opacity:0}, ${r3(t0)});`);
  add(`tl.set("#d13-cw", {y:26}, ${r3(t0)});`);
  // ruedas girando en vacío
  A.rodar("d13-co", [["r1", 95, 128], ["r2", 325, 128]], t0, s(88), 14);
  for (let k = 0; k < 3; k++) A.lanzarTrozos("d13-ar", 18, t0 + 0.4 + k * 1.5, { dx: -220, dy: -160, abre: 150, grav: 250 });
  A.sacudir("#d13-cw", t0 + 0.4, { x: 4, veces: 21 });
  // baja y empuja desde atrás
  add(`tl.fromTo("#d13-pjw", {opacity:0, x:250, y:0}, {opacity:1, x:0, duration:0.5, immediateRender:false}, ${r3(s(88) + 0.3)});`);
  pose("d13pj", s(88) + 1, { bI: -80, bD: -80, aI: -10, aD: -10, cejas: 6, boca: BOCA.abierta, dur: 0.3 });
  A.mostrar("#d13-r", s(88) + 1.2, 0.3, "opacity:0, scale:1.5");
  add(`tl.to("#d13-pjw", {rotation:14, transformOrigin:"50% 100%", duration:0.3}, ${r3(s(88) + 1)});`);
  add(`tl.to(["#d13-cw","#d13-pjw"], {x:"+=60", duration:0.5, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(s(88) + 1.3)});`);
  add(`tl.to("#d13-cw", {x:900, y:0, duration:2.4, ease:"power2.in"}, ${r3(s(89) - 0.6)});`);
  A.rodar("d13-co", [["r1", 95, 128], ["r2", 325, 128]], s(89) - 0.6, s(89) + 1.8, 5);
  add(`tl.to("#d13-pjw", {rotation:0, duration:0.3}, ${r3(s(89))});`);
  pose("d13pj", s(89) + 0.3, { bI: -150, bD: -150, aI: -30, aD: 30, cejas: 0, boca: BOCA.sonrisa, dur: 0.3 });
  vidaPersonaje("d13pj", s(88), t1, 9);
}

// ================================================================== 14 · kayak
{
  tar(13);
  const t0 = s(92), t1 = finDetalle(13);
  const X = 650, Y = 230, E = 0.8;
  const [mx, my] = pjPunto(X, Y, E, 40, 330);
  T.escena("d14", `${A.cielo("#99f6e4", "#f0fdfa")}
    <div id="d14-fondo" style="position:absolute; left:0; top:700px; width:5000px; height:400px; background:linear-gradient(90deg, #a16207 0 1100px, #0d9488 1700px)"></div>
    <div id="d14-ag" style="position:absolute; left:0; right:0; top:690px; height:30px; background:rgba(45,212,191,.6)"></div>
    <div id="d14-prof" style="position:absolute; left:0; right:0; top:560px; bottom:0; background:rgba(13,148,136,.85); opacity:0"></div>
    <div id="d14-kw" style="position:absolute; left:0; top:0">
      ${T.pj("d14-pjw", "d14pj", X, Y, E, MASCOTA)}
      ${A.kayak("d14-ka", { x: 520, y: 600, w: 520 })}
      <div id="d14-remo" style="position:absolute; left:${mx + 40}px; top:${my - 230}px; width:22px; height:380px; background:#facc15; border:5px solid #0a0a0a; border-radius:10px; opacity:0; transform-origin:50% 50%"></div>
    </div>
    <div id="d14-mano" style="position:absolute; left:${mx - 40}px; top:${my + 40}px; opacity:0">${icono("hand", { size: 90, color: "#fde68a", stroke: 3 })}</div>
    ${A.rotulo("d14-r1", "POCA AGUA: CON LA MANO", { y: 110, size: 96, color: "#fde68a" })}
    ${A.rotulo("d14-r2", "AGUA PROFUNDA: A REMAR", { y: 110, size: 96, color: "#5eead4" })}`, { fondo: "#99f6e4" });
  T.cortar("d14", t0, { tipo: "seco" });
  A.mostrar("#d14-r1", t0 + 1, 0.3, "opacity:0, y:-30");
  // empujones con la mano: avance a tirones
  const n = Math.floor((s(94) - s(93)) / 0.9);
  for (let k = 0; k < n; k++) {
    const tk = s(93) + k * 0.9;
    pose("d14pj", tk, { bI: 60, aI: 10, dur: 0.2 });
    pose("d14pj", tk + 0.35, { bI: 10, aI: 0, dur: 0.3 });
    add(`tl.to("#d14-fondo", {x:"-=90", duration:0.4, ease:"power2.out"}, ${r3(tk + 0.2)});`);
    sfx("golpe-suave", tk + 0.2);
  }
  A.mostrar("#d14-mano", s(93), 0.3); A.ocultar("#d14-mano", s(94));
  A.ocultar("#d14-r1", s(94));
  // agua profunda: el agua sube y rema
  add(`tl.to("#d14-prof", {opacity:1, duration:1.2}, ${r3(s(94))});`);
  add(`tl.to("#d14-kw", {y:-40, duration:1.2}, ${r3(s(94))});`);
  add(`tl.set("#d14-remo", {opacity:1}, ${r3(s(94) + 1.6)});`);
  add(`tl.fromTo("#d14-remo", {rotation:-50}, {rotation:50, duration:0.55, yoyo:true, repeat:${Math.floor((t1 - s(94) - 2) / 0.55)}, ease:"sine.inOut", immediateRender:false}, ${r3(s(94) + 1.6)});`);
  add(`tl.to("#d14-fondo", {x:"-=900", duration:${r3(t1 - s(94) - 1.6)}, ease:"none"}, ${r3(s(94) + 1.6)});`);
  A.mostrar("#d14-r2", s(94) + 1.6, 0.3, "opacity:0, y:-30");
  vidaPersonaje("d14pj", t0, t1, 14);
}

// ================================================================== 15 · camión volquete
{
  tar(14);
  const t0 = s(97), t1 = finDetalle(14);
  T.escena("d15", `${A.cielo("#fde68a", "#fefce8")}${A.suelo(800, "#a16207", { linea: false })}
    ${A.volquete("d15-v", { x: 640, y: 400, w: 860 })}
    ${A.rotulo("d15-r", "SIMULADOR DE CONSTRUCCIÓN", { y: 110, size: 96 })}
    <div id="d15-ex" style="position:absolute; left:230px; top:260px; opacity:0; display:flex; align-items:center; gap:30px">
      <span class="caja-ic">${icono("construction", { size: 130, color: "#0a0a0a", stroke: 2.4 })}<b>EXCAVADORA</b></span>
      ${icono("plus", { size: 90, color: "#0a0a0a", stroke: 3 })}
      <span class="caja-ic">${icono("truck", { size: 130, color: "#0a0a0a", stroke: 2.4 })}<b>CAMIÓN</b></span></div>`, { fondo: "#fde68a" });
  T.cortar("d15", t0, { tipo: "seco" });
  const tl0 = s(97) + 2.6;
  add(`tl.to("#d15-v-caja", {rotation:-32, svgOrigin:"30 140", duration:1.4, ease:"power2.inOut"}, ${r3(tl0)});`);
  sfx("subida", tl0);
  const caidas = [[-260, 380, -540], [-200, 360, -420], [-320, 390, -600], [-160, 370, -380], [-380, 340, -700], [-230, 350, -480]];
  caidas.forEach(([dx, dy, rot], k) => {
    const tk = s(98) + 0.2 + k * 0.25;
    add(`tl.to("#d15-v-k${k + 1}", {keyframes:[{x:${dx * 0.5}, y:${dy * 0.3}, duration:0.35, ease:"power1.in"},{x:${dx}, y:${dy}, duration:0.45, ease:"power2.in"},{x:${dx - 60}, y:${dy - 40}, duration:0.2, ease:"power2.out"},{x:${dx - 110}, y:${dy}, duration:0.25, ease:"power2.in"}], rotation:${rot}, transformOrigin:"50% 50%", transformBox:"fill-box"}, ${r3(tk)});`);
    sfx("golpe-suave", tk + 0.8);
  });
  add(`tl.to("#d15-v-caja", {rotation:0, svgOrigin:"30 140", duration:1.2, ease:"power2.inOut"}, ${r3(s(100) - 0.4)});`);
  A.mostrar("#d15-ex", s(101) - 0.2, 0.4, "opacity:0, scale:0.6"); sfx("pop", s(101));
  A.ocultar("#d15-ex", s(102));
  A.mostrar("#d15-r", s(102) + 0.1, 0.3, "opacity:0, scale:1.4");
}

// ================================================================== 16 · estrellas
{
  tar(15);
  const t0 = s(105), t1 = finDetalle(15);
  T.escena("d16", `<div id="d16-pan" style="position:absolute; left:0; top:0; width:3840px; height:1080px">
      <div style="position:absolute; left:0; top:0; width:1920px; height:1080px; background:linear-gradient(180deg,#312e81,#7c2d12)">
        ${A.estrellas(10, 3, { alto: 380 })}${A.edificios(11, { top: 260, alto: 560, color: "#0f172a", luces: "#fbbf24" })}${A.suelo(820, "#0f172a", { linea: false })}
        <div style="position:absolute; left:0; right:0; top:300px; height:400px; background:radial-gradient(ellipse at 50% 100%, rgba(251,146,60,.55), transparent 70%)"></div>
      </div>
      <div style="position:absolute; left:1920px; top:0; width:1920px; height:1080px; background:linear-gradient(180deg,#020617,#1e1b4b)">
        <div id="d16-est">${A.estrellas(260, 21, { alto: 720 })}</div>
        <div style="position:absolute; left:0; right:0; top:560px; bottom:0; background:#166534; clip-path:polygon(0 40%, 8% 10%, 16% 38%, 26% 0, 38% 36%, 50% 8%, 62% 40%, 74% 5%, 86% 35%, 100% 12%, 100% 100%, 0 100%)"></div>
      </div>
    </div>
    ${A.rotulo("d16-ci", "CIUDAD", { x: 120, y: 120, w: 700, size: 110, color: "#fbbf24" })}
    ${A.rotulo("d16-b", "BOSQUE Y MONTAÑA", { x: 120, y: 120, w: 1300, size: 110, color: "#a5b4fc" })}
    ${A.rotulo("d16-l", "CONTAMINACIÓN LUMÍNICA", { y: 420, size: 110, color: "#fde68a" })}`, { fondo: "#020617" });
  T.cortar("d16", t0, { tipo: "seco" });
  A.mostrar("#d16-ci", t0 + 0.3, 0.3, "opacity:0, y:-30");
  A.ocultar("#d16-ci", s(106));
  add(`tl.to("#d16-pan", {x:-1920, duration:1.4, ease:"power2.inOut"}, ${r3(s(106))});`);
  sfx("whoosh", s(106));
  A.mostrar("#d16-b", s(106) + 1.2, 0.3, "opacity:0, y:-30");
  add(`tl.fromTo("#d16-est .est", {opacity:0}, {opacity:1, duration:0.5, stagger:{each:0.01, from:"random"}, immediateRender:false}, ${r3(s(106) + 1)});`);
  add(`tl.to("#d16-est .est:nth-child(3n)", {opacity:0.3, duration:0.6, yoyo:true, repeat:${Math.floor((t1 - s(106) - 4) / 0.6)}, ease:"sine.inOut"}, ${r3(s(106) + 3.6)});`);
  A.ocultar("#d16-b", s(107));
  add(`tl.to("#d16-pan", {x:0, duration:1.2, ease:"power2.inOut"}, ${r3(s(107) + 0.2)});`);
  A.mostrar("#d16-l", s(107) + 0.6, 0.35, "opacity:0, scale:1.5");
}

// ================================================================== 17 · puertas del coche
{
  tar(16);
  const t0 = s(111), t1 = finDetalle(16);
  // vista desde arriba: dos coches aparcados muy juntos
  const top = (id, x, y, color) => `<div class="cv" id="${id}" style="left:${x}px; top:${y}px; background:${color}"><i class="cv-par"></i><i class="cv-tra"></i><i class="cv-tec"></i></div>`;
  T.escena("d17", `<div style="position:absolute; inset:0; background:#475569"></div>
    <div style="position:absolute; left:0; right:0; top:180px; height:12px; background:repeating-linear-gradient(90deg,#f8fafc 0 6px, transparent 6px 340px); opacity:.0"></div>
    ${[0, 1, 2, 3, 4].map((k) => `<i style="position:absolute; left:${260 + k * 300}px; top:150px; width:10px; height:640px; background:#f8fafc"></i>`).join("")}
    ${top("d17-a", 420, 230, "#3b82f6")}
    <div id="d17-pu" style="position:absolute; left:640px; top:452px; width:150px; height:20px; background:#3b82f6; border:6px solid #0a0a0a; border-radius:6px; transform-origin:0% 50%"></div>
    ${top("d17-b", 420, 500, "#f97316")}
    <div id="d17-yo" class="yo-top" style="left:600px; top:400px"><i></i></div>
    ${A.boom("d17-bo", "¡PUF!", { x: 820, y: 180, s: 0.9, color: "#c4b5fd" })}
    ${A.rotulo("d17-r1", "ABRE SOLO UN POCO", { y: 70, size: 90 })}
    ${A.rotulo("d17-r2", "¿TELETRANSPORTE?", { y: 70, size: 100, color: "#c4b5fd" })}`, { fondo: "#475569" });
  T.cortar("d17", t0, { tipo: "seco" });
  add(`tl.set("#d17-yo", {opacity:0}, ${r3(t0)});`);
  A.mostrar("#d17-r1", s(112) + 0.3, 0.3, "opacity:0, y:-30");
  // la puerta se abre un poco y el personaje sale de lado
  const ta = s(112) + 0.8;
  add(`tl.to("#d17-pu", {rotation:24, duration:0.5, ease:"power2.out"}, ${r3(ta)});`); sfx("clic", ta);
  add(`tl.fromTo("#d17-yo", {opacity:1, x:0, y:0, scaleY:0.6}, {x:120, y:40, scaleY:0.6, duration:1.4, ease:"power1.inOut", immediateRender:false}, ${r3(ta + 0.6)});`);
  add(`tl.to("#d17-yo", {x:330, y:40, scaleY:1, duration:1, ease:"power1.out"}, ${r3(ta + 2.0)});`);
  add(`tl.to("#d17-pu", {rotation:0, duration:0.4}, ${r3(ta + 2.4)});`); sfx("golpe-suave", ta + 2.8);
  // y para entrar, igual
  const te = s(114) + 0.4;
  add(`tl.to("#d17-pu", {rotation:24, duration:0.4}, ${r3(te)});`);
  add(`tl.to("#d17-yo", {keyframes:[{x:120, y:40, scaleY:0.6, duration:0.9},{x:0, y:0, duration:0.8},{opacity:0, duration:0.2}]}, ${r3(te + 0.2)});`);
  add(`tl.to("#d17-pu", {rotation:0, duration:0.4}, ${r3(te + 2.0)});`);
  // hueco más pequeño: aparece fuera de golpe
  A.ocultar("#d17-r1", s(115));
  add(`tl.to("#d17-b", {y:-50, duration:0.6, ease:"power2.inOut"}, ${r3(s(115) + 0.3)});`);
  A.mostrar("#d17-r2", s(116) - 0.3, 0.3, "opacity:0, scale:1.5");
  add(`tl.set("#d17-yo", {opacity:1, x:620, y:-40, scaleY:1}, ${r3(s(116) + 0.6)});`);
  A.estallar("d17-bo", s(116) + 0.5, { sonido: "pop" });
  add(`tl.fromTo("#d17-yo", {scale:0.2}, {scale:1, duration:0.3, ease:"back.out(3)", immediateRender:false}, ${r3(s(116) + 0.6)});`);
}

// ================================================================== 18 · el móvil al volante
{
  tar(17);
  const t0 = s(119), t1 = finDetalle(17);
  T.escena("d18", `<div id="d18-vista" style="position:absolute; inset:0">
      ${A.cielo("#7dd3fc", "#e0f2fe")}${A.edificios(13, { top: 220, alto: 320, color: "#94a3b8", luces: "#e2e8f0" })}
      <div style="position:absolute; left:0; right:0; top:540px; bottom:0; background:#16a34a"></div>
      <div style="position:absolute; left:0; right:0; top:540px; bottom:0; background:#334155; clip-path:polygon(46% 0, 54% 0, 100% 100%, 0 100%)"></div>
      <div id="d18-lin" style="position:absolute; left:930px; top:540px; width:60px; height:540px; clip-path:polygon(45% 0, 55% 0, 100% 100%, 0 100%); background:repeating-linear-gradient(180deg, #facc15 0 50px, transparent 50px 110px); background-size:100% 110px"></div>
    </div>
    <div style="position:absolute; left:0; right:0; top:760px; bottom:0; background:#1f2937; border-top:10px solid #0a0a0a; border-radius:60px 60px 0 0"></div>
    <div id="d18-vol" style="position:absolute; left:560px; top:620px; width:560px; height:560px; border-radius:50%; border:44px solid #111827; box-shadow:0 0 0 8px #0a0a0a, inset 0 0 0 8px #0a0a0a">
      <i style="position:absolute; left:50%; top:50%; width:150px; height:150px; margin:-75px; border-radius:50%; background:#111827"></i>
      <i style="position:absolute; left:0; right:0; top:50%; height:40px; margin-top:-20px; background:#111827"></i></div>
    <div id="d18-movil" style="position:absolute; left:1080px; top:1100px; width:250px; height:470px; border-radius:40px; background:#0a0a0a; border:8px solid #374151">
      <div style="position:absolute; inset:16px; border-radius:28px; background:linear-gradient(180deg,#22c55e,#0ea5e9); display:flex; align-items:center; justify-content:center">${icono("message-circle", { size: 110, color: "#fff", stroke: 2.4 })}</div></div>
    ${A.rotulo("d18-r", "EL TELÉFONO Y EL VOLANTE NO SE MEZCLAN", { y: 130, size: 72 })}`, { fondo: "#7dd3fc" });
  T.cortar("d18", t0, { tipo: "seco" });
  add(`tl.fromTo("#d18-lin", {backgroundPositionY:"0px"}, {backgroundPositionY:"${110 * Math.round((t1 - t0) * 3)}px", duration:${r3(t1 - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#d18-vol", {rotation:-4}, {rotation:4, duration:1.2, yoyo:true, repeat:${Math.floor((s(122) - t0) / 1.2)}, ease:"sine.inOut", immediateRender:false}, ${r3(t0)});`);
  // saca el móvil: todo se desenfoca
  const tm = s(119) + 1.6;
  add(`tl.to("#d18-movil", {y:-560, rotation:-6, duration:0.5, ease:"back.out(1.6)"}, ${r3(tm)});`); sfx("notificacion", tm + 0.3);
  add(`tl.fromTo("#d18-vista", {filter:"blur(0px)"}, {filter:"blur(14px)", duration:1.2, ease:"power2.out", immediateRender:false}, ${r3(tm + 0.4)});`);
  // cuesta más de controlar: el volante da bandazos
  add(`tl.to("#d18-vol", {keyframes:[{rotation:-22, duration:0.35},{rotation:18, duration:0.4},{rotation:-14, duration:0.35},{rotation:20, duration:0.4},{rotation:-8, duration:0.3}], ease:"sine.inOut"}, ${r3(s(122) + 0.3)});`);
  add(`tl.to("#d18-vista", {keyframes:[{x:-40, duration:0.35},{x:40, duration:0.4},{x:-30, duration:0.35},{x:30, duration:0.4},{x:0, duration:0.3}]}, ${r3(s(122) + 0.3)});`);
  // guarda el móvil
  add(`tl.to("#d18-movil", {y:0, duration:0.4, ease:"power2.in"}, ${r3(s(123))});`);
  add(`tl.to("#d18-vista", {filter:"blur(0px)", duration:0.6}, ${r3(s(123) + 0.2)});`);
  A.mostrar("#d18-r", s(123) + 0.4, 0.35, "opacity:0, scale:1.4");
}

// ================================================================== 19 · bebidas
{
  tar(18);
  const t0 = s(126), t1 = finDetalle(18);
  const X = 360, Y = 200, E = 1.05;
  T.escena("d19", `<div style="position:absolute; inset:0; background:radial-gradient(ellipse at 50% 50%, #fbcfe8, #f472b6 80%)"></div>
    ${T.pj("d19-pjw", "d19pj", X, Y, E, MASCOTA)}
    ${A.vaso("d19-v", { x: 760, y: 260, w: 300, color: "#ef4444" })}
    ${A.boom("d19-b", "¡SLUURP!", { x: 1000, y: 180, s: 1.2, color: "#a5f3fc" })}
    <div id="d19-ic" style="position:absolute; left:620px; top:300px; opacity:0; display:flex; gap:70px">
      <span class="caja-ic">${icono("milk", { size: 150, color: "#0a0a0a", stroke: 2.4 })}<b>BOTELLAS</b></span>
      <span class="caja-ic">${icono("cup-soda", { size: 150, color: "#0a0a0a", stroke: 2.4 })}<b>VASOS</b></span>
      <span class="caja-ic">${icono("coffee", { size: 150, color: "#0a0a0a", stroke: 2.4 })}<b>TAZAS</b></span></div>
    ${A.rotulo("d19-r", "HASTA EL REFRESCO", { y: 110, size: 120, color: "#fff" })}`, { fondo: "#f472b6" });
  T.cortar("d19", t0, { tipo: "seco" });
  vidaPersonaje("d19pj", t0, t1, 17);
  // tragos: el líquido baja por escalones
  const tragos = [s(126) + 2.5, s(127) + 0.2, s(127) + 1.4, s(128) + 0.5];
  tragos.forEach((tk, k) => {
    pose("d19pj", tk, { bD: -70, aD: -60, boca: BOCA.oh, dur: 0.2 });
    pose("d19pj", tk + 0.7, { bD: -20, aD: 0, boca: BOCA.sonrisa, dur: 0.2 });
    add(`tl.to("#d19-v-liq", {attr:{y:${90 + (k + 1) * 75}}, duration:0.6, ease:"power1.inOut"}, ${r3(tk + 0.1)});`);
  });
  const tsorbe = s(128) + 2.6;
  add(`tl.to("#d19-v-liq", {attr:{y:420}, duration:0.4}, ${r3(tsorbe - 0.3)});`);
  A.estallar("d19-b", tsorbe, { sonido: "whoosh" });
  pose("d19pj", tsorbe, { boca: BOCA.oh, cejas: 7, dur: 0.15 });
  // todo tipo de recipientes
  add(`tl.to(["#d19-v","#d19-pjw"], {opacity:0, duration:0.3}, ${r3(s(129))});`);
  A.mostrar("#d19-ic", s(130) - 0.2, 0.4, "opacity:0, scale:0.6"); sfx("pop", s(130));
  A.ocultar("#d19-ic", s(131));
  A.mostrar("#d19-r", s(131) + 0.1, 0.35, "opacity:0, scale:1.5");
}

// ================================================================== final
A.outro(s(OUT));
{
  const tq = s(133);
  T.CAPAS.push(`<div id="coment" data-layout-ignore>${icono("message-circle", { size: 64, color: "#0a0a0a", stroke: 2.6 })} ¿CUÁL TE SORPRENDIÓ MÁS?</div>`);
  add(`tl.fromTo("#coment", {opacity:0, y:40}, {opacity:1, y:0, duration:0.3, ease:"back.out(2)", immediateRender:false}, ${r3(tq)});`);
  add(`tl.to("#coment", {opacity:0, duration:0.25}, ${r3(s(135))});`);
}

T.escribirTerror({
  css: A.CSS + A.CSS2 + `
.cv { position:absolute; width:440px; height:200px; border:8px solid #0a0a0a; border-radius:60px 90px 90px 60px; }
.cv-par { position:absolute; left:250px; top:14px; width:90px; height:156px; border-radius:30px 50px 50px 30px; background:#bae6fd; border:6px solid #0a0a0a; }
.cv-tra { position:absolute; left:40px; top:20px; width:60px; height:146px; border-radius:20px; background:#bae6fd; border:6px solid #0a0a0a; }
.cv-tec { position:absolute; left:120px; top:20px; width:120px; height:146px; border-radius:16px; background:rgba(0,0,0,.18); }
.yo-top { position:absolute; width:110px; height:110px; border-radius:50%; background:#22c55e; border:7px solid #0a0a0a; }
.yo-top i { position:absolute; left:18px; top:18px; width:60px; height:60px; border-radius:50%; background:#0f172a; }
#coment { position:absolute; left:190px; top:690px; display:flex; align-items:center; gap:18px; padding:16px 40px; border-radius:60px; background:#fff; color:#0a0a0a; font-family:"Anton", sans-serif; font-size:58px; opacity:0; z-index:35; box-shadow:0 10px 0 rgba(0,0,0,.3); }
.caja-ic { display:flex; flex-direction:column; align-items:center; gap:10px; background:#fff; border:8px solid #0a0a0a; border-radius:30px; padding:24px 30px; box-shadow:0 10px 0 rgba(0,0,0,.25); }
.caja-ic b { font-family:"Anton", sans-serif; font-weight:400; font-size:46px; color:#0a0a0a; }
`,
  clave: ["GTA", "6", "diecisiete", "Rockstar", "físicas", "nubes", "turbulencias", "básquet", "cristal", "inercia", "cuerdas", "choque", "raspones", "moto", "llanta", "chispas",
    "desinfla", "abolladuras", "granizo", "suscríbete", "hojas", "frutas", "agujero", "hundido", "explosión", "cadena", "flotadores", "yoga", "barro", "bomberos", "arena", "empujarlo",
    "kayak", "remo", "puerta", "teletransportara", "teléfono", "borroso", "móvil", "volquete", "construcción", "estrellas", "lumínica", "bebida", "líquido", "sorber", "refresco", "comentarios"],
});
// la barra de progreso va por encima de todo
