// Dato 01 · En Venus un día dura más que un año (y el Sol sale por el oeste)
// Fuentes: NASA Space Place «All About Venus» (día 243 días terrestres, año 225; gira al revés: el Sol sale por el oeste).
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
const { T, P, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, frase: F, MASCOTA } = A;

const FIN = A.iniciar(path.dirname(fileURLToPath(import.meta.url)), {});
const t = (s, n) => F(s, n).ini;
const tEs = t("Es Venus") - 0.1, tTarda = t("tarda doscientos") - 0.1, tSol = t("Pero solo") - 0.1, tOsea = t("O sea") - 0.1;
const tMas = t("hay más") - 0.1, tOeste = t("Por eso allí") - 0.1, tOut = t("Lo sabías") - 0.1;

// planeta con bandas que se desplazan (parece girar)
const venus = (id, d, x, y) => `<div class="venus" id="${id}" style="left:${x}px; top:${y}px; width:${d}px; height:${d}px"><div class="bandas" id="${id}-b"></div><div class="luzp"></div></div>`;
const girar = (id, t0, t1, px, rev = false) => add(`tl.fromTo("#${id}-b", {x:0}, {x:${rev ? px : -px}, duration:${r3(t1 - t0)}, ease:"none", immediateRender:false}, ${r3(t0)});`);

// E1 · gancho: un planeta se acerca desde las estrellas
T.escena("e1", `${A.estrellas(140, 3)}${venus("e1-v", 520, 280, 620)}`, { fondo: "#020617" });
T.cortar("e1", 0, { tipo: "seco" });
add(`tl.fromTo("#e1-v", {scale:0.15, rotation:-20}, {scale:1, rotation:0, duration:${r3(tEs)}, ease:"power2.in", immediateRender:false}, 0);`);
girar("e1-v", 0, tEs, 300);
T.etiqueta("?", 0.1, tEs);
sfx("whoosh", 0.1);

// E2 · «Es Venus»
T.escena("e2", `${A.estrellas(140, 3)}${venus("e2-v", 860, 110, 470)}<div class="rot" id="e2-n" style="left:0; right:0; top:330px; font-size:150px">VENUS</div>`, { fondo: "#020617" });
T.cortar("e2", tEs, { tipo: "seco" });
girar("e2-v", tEs, tTarda, 120);
T.aparecer("#e2-n", tEs + 0.15, { desde: "scale:1.6", dur: 0.25, ease: "back.out(2)", sonido: "golpe" });
T.etiqueta("2º PLANETA DESDE EL SOL", tEs + 0.1, tTarda);

// E3 · 243 días en girar sobre sí mismo: el planeta gira con una bandera clavada que da la vuelta
T.escena("e3", `${A.estrellas(100, 9)}${venus("e3-v", 760, 160, 540)}
  <div class="eje" id="e3-eje"><i class="bandera"></i></div>
  <div class="num" style="left:0; right:380px; top:1420px; font-size:190px"><span id="e3-n">0</span></div>
  <div class="rot" style="left:0; right:380px; top:1640px; font-size:80px">DÍAS TERRESTRES</div>`, { fondo: "#020617" });
T.cortar("e3", tTarda, { tipo: "seco" });
girar("e3-v", tTarda, tSol, 900);
add(`tl.fromTo("#e3-eje", {rotation:0}, {rotation:360, transformOrigin:"50% 100%", duration:${r3(tSol - tTarda)}, ease:"none", immediateRender:false}, ${r3(tTarda)});`);
A.contador("e3-n", tTarda + 0.4, tSol - 0.6, 0, 243);
T.etiqueta("1 DÍA EN VENUS", tTarda + 0.1, tSol);
T.empuje("e3", tTarda, tSol, { de: 1, a: 1.08 });

// E4 · 225 días en dar la vuelta al Sol: Venus recorre su órbita
T.escena("e4", `${A.estrellas(100, 5)}
  <div class="orbita"></div><div class="sol" id="e4-sol"></div>
  <div class="orb-g" id="e4-orb">${venus("e4-v", 150, 0, 0)}</div>
  <div class="num" style="left:0; right:380px; top:1420px; font-size:190px"><span id="e4-n">0</span></div>
  <div class="rot" style="left:0; right:380px; top:1640px; font-size:80px">DÍAS TERRESTRES</div>`, { fondo: "#020617" });
T.cortar("e4", tSol, { tipo: "glitch" });
add(`tl.fromTo("#e4-orb", {rotation:0}, {rotation:-360, transformOrigin:"50% 50%", duration:${r3(tOsea - tSol)}, ease:"none", immediateRender:false}, ${r3(tSol)});`);
A.contador("e4-n", tSol + 0.4, tOsea - 0.5, 0, 225);
latido("#e4-sol", tSol + 0.3, 1.08);
T.etiqueta("1 AÑO EN VENUS", tSol + 0.1, tOsea);

// E5 · comparación: la barra del AÑO se llena antes que la del DÍA
T.escena("e5", `
  <div class="barra-c"><b>AÑO</b><div class="tubo"><i id="e5-a"></i></div><span>225</span></div>
  <div class="barra-c" style="top:960px"><b>DÍA</b><div class="tubo"><i id="e5-d" style="background:#f97316"></i></div><span>243</span></div>
  ${T.pj("e5-pj", "pj5", 140, 1400, 1.2, MASCOTA)}`, { fondo: "#1e1b4b" });
T.cortar("e5", tOsea, { tipo: "seco" });
const tLleno = T.Pdesde("antes", tOsea);
add(`tl.fromTo("#e5-a", {width:"0%"}, {width:"100%", duration:${r3(tLleno - tOsea)}, ease:"none", immediateRender:false}, ${r3(tOsea + 0.2)});`);
add(`tl.fromTo("#e5-d", {width:"0%"}, {width:"92%", duration:${r3(tLleno - tOsea)}, ease:"none", immediateRender:false}, ${r3(tOsea + 0.2)});`);
add(`tl.to("#e5-a", {backgroundColor:"#facc15", duration:0.1, yoyo:true, repeat:3}, ${r3(tLleno + 0.2)});`);
sfx("golpe", tLleno + 0.2);
vidaPersonaje("pj5", tOsea, tMas, 4);
pose("pj5", tLleno + 0.2, { bI: -150, bD: 150, aI: -30, aD: 30, cejas: 6, boca: BOCA.oh, dur: 0.25 });   // manos a la cabeza
T.etiqueta("AÑO < DÍA", tOsea + 0.1, tMas);

// E6 · gira al revés: la Tierra y Venus con flechas opuestas
T.escena("e6", `${A.estrellas(100, 11)}
  <div class="tierra" id="e6-t"><i></i><i></i></div>${venus("e6-v", 380, 600, 760)}
  <div class="flecha" id="e6-ft" style="left:110px; top:640px">${A.icono("rotate-ccw", { size: 140, color: "#22c55e", stroke: 2.6 })}</div>
  <div class="flecha" id="e6-fv" style="left:690px; top:640px">${A.icono("rotate-cw", { size: 140, color: "#ef4444", stroke: 2.6 })}</div>
  <div class="rot" style="left:60px; top:420px; width:380px; font-size:70px">TIERRA</div>
  <div class="rot" style="left:600px; top:420px; width:380px; font-size:70px">VENUS</div>`, { fondo: "#020617" });
T.cortar("e6", tMas, { tipo: "glitch" });
add(`tl.fromTo("#e6-t i", {x:0}, {x:-260, duration:${r3(tOeste - tMas)}, ease:"none", immediateRender:false}, ${r3(tMas)});`);
girar("e6-v", tMas, tOeste, 260, true);
add(`tl.fromTo("#e6-ft", {rotation:0}, {rotation:-360, transformOrigin:"50% 50%", duration:1.6, ease:"none", repeat:3, immediateRender:false}, ${r3(tMas)});`);
add(`tl.fromTo("#e6-fv", {rotation:0}, {rotation:360, transformOrigin:"50% 50%", duration:1.6, ease:"none", repeat:3, immediateRender:false}, ${r3(tMas)});`);
T.etiqueta("GIRA AL REVÉS", t("Venus gira") , tOeste);

// E7 · amanecer en Venus: la mascota mira cómo sale el Sol… por el OESTE
T.escena("e7", `
  <div class="cielo-v"></div><div class="sol-v" id="e7-sol"></div>
  <div class="suelo-v"></div>
  ${T.pj("e7-pj", "pj7", 400, 1360, 1.3, MASCOTA, { espejo: true })}
  <div class="brujula"><b id="e7-o">O</b><span>E</span></div>`, { fondo: "#7c2d12" });
T.cortar("e7", tOeste, { tipo: "seco" });
add(`tl.fromTo("#e7-sol", {y:300}, {y:-180, duration:${r3(tOut - tOeste)}, ease:"power1.out", immediateRender:false}, ${r3(tOeste)});`);
pose("pj7", tOeste + 0.5, { bD: -150, aD: -60, cejas: 4, boca: BOCA.oh, dur: 0.3 });   // se tapa del sol
vidaPersonaje("pj7", tOeste, tOut, 7);
add(`tl.to("#e7-o", {color:"#facc15", scale:1.4, duration:0.2}, ${r3(T.Pdesde("oeste", tOeste) - 0.05)});`);
sfx("golpe", T.Pdesde("oeste", tOeste));
T.etiqueta("AMANECER EN VENUS", tOeste + 0.1, tOut);

A.outro(tOut);

T.escribirTerror({
  clave: ["venus", "243", "225", "año", "día", "oeste", "revés", "doscientos"],
  css: A.CSS + `
.venus { position:absolute; border-radius:50%; overflow:hidden; background:#e8b86d; box-shadow:0 0 120px rgba(251,191,36,.35); }
.bandas { position:absolute; left:0; top:0; width:400%; height:100%;
  background:repeating-linear-gradient(170deg, #f3d398 0 60px, #d9a35a 60px 110px, #eec788 110px 190px, #c98d47 190px 230px); }
.luzp { position:absolute; inset:0; border-radius:50%; background:radial-gradient(circle at 35% 30%, rgba(255,255,255,.35), transparent 45%, rgba(0,0,0,.55) 85%); }
.eje { position:absolute; left:532px; top:540px; width:16px; height:380px; }
.bandera { position:absolute; left:0; top:-10px; width:14px; height:110px; background:#f8fafc; }
.bandera::after { content:""; position:absolute; left:14px; top:0; width:90px; height:56px; background:#ef4444; }
.orbita { position:absolute; left:140px; top:440px; width:800px; height:800px; border-radius:50%; border:6px dashed rgba(255,255,255,.25); }
.sol { position:absolute; left:410px; top:710px; width:260px; height:260px; border-radius:50%; background:radial-gradient(circle,#fde68a,#f59e0b 60%,#ea580c); box-shadow:0 0 160px 60px rgba(245,158,11,.5); }
.orb-g { position:absolute; left:140px; top:440px; width:800px; height:800px; }
.orb-g .venus { left:325px; top:-75px; }
.barra-c { position:absolute; left:70px; right:70px; top:620px; display:flex; align-items:center; gap:24px; font-family:"Anton", sans-serif; color:#fff; font-size:80px; }
.barra-c b { width:200px; font-weight:400; } .barra-c span { width:170px; text-align:right; }
.tubo { flex:1; height:110px; border-radius:20px; background:#312e81; overflow:hidden; border:6px solid #000; }
.tubo i { display:block; height:100%; width:0%; background:#22c55e; }
.tierra { position:absolute; left:80px; top:780px; width:360px; height:360px; border-radius:50%; overflow:hidden; background:#2563eb; box-shadow:0 0 80px rgba(37,99,235,.5); }
.tierra i { position:absolute; top:0; width:200%; height:100%; left:0; background:radial-gradient(ellipse 18% 14% at 20% 35%, #16a34a 90%, transparent 92%), radial-gradient(ellipse 14% 20% at 45% 65%, #16a34a 90%, transparent 92%), radial-gradient(ellipse 16% 12% at 70% 30%, #16a34a 90%, transparent 92%), radial-gradient(ellipse 12% 16% at 92% 60%, #16a34a 90%, transparent 92%); }
.tierra i:nth-child(2) { left:100%; }
.flecha { position:absolute; }
.cielo-v { position:absolute; inset:0; background:linear-gradient(180deg,#9a3412,#f59e0b 55%,#fde68a 70%); }
.sol-v { position:absolute; left:90px; top:980px; width:260px; height:260px; border-radius:50%; background:#fffbeb; box-shadow:0 0 200px 90px rgba(254,243,199,.7); }
.suelo-v { position:absolute; left:0; right:0; top:1360px; bottom:0; background:linear-gradient(180deg,#78350f,#451a03); }
.brujula { position:absolute; left:60px; right:60px; top:300px; display:flex; justify-content:space-between; font-family:"Anton", sans-serif; font-size:120px; color:#fff; -webkit-text-stroke:8px #000; paint-order:stroke fill; }
.brujula b { font-weight:400; display:inline-block; }
`,
});
