// Dato 02 · El pulpo tiene tres corazones y sangre azul
// Fuentes: Smithsonian «Ten wild facts about octopuses», Live Science «How many hearts does an octopus have?»
// (dos corazones branquiales + uno sistémico; hemocianina con cobre; el sistémico se para brevemente al nadar a chorro).
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
const { T, P, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, frase: F, MASCOTA } = A;

A.iniciar(path.dirname(fileURLToPath(import.meta.url)), { Yel: ["Y", "el"], Ycuando: ["Y", "cuando"], emocianina: "hemocianina", "arrastrarse.¿Lo": ["arrastrarse.", "¿Lo"] });
const t = (s, n) => F(s, n).ini;
const tDos = t("Dos bombean") - 0.1, tTercero = t("el tercero") - 0.1, tRaro = t("lo más raro") - 0.1, tHierro = t("Nosotros usamos") - 0.1;
const tCobre = t("El pulpo usa cobre") - 0.1, tNada = t("cuando nada") - 0.1, tArrastra = t("Por eso prefiere") - 0.1, tOut = t("Lo sabías") - 0.1;

const burbujas = (n, s) => { const r = A.rng(s); return Array.from({ length: n }, (_, k) => `<i class="burb" id="bb${s}-${k}" style="left:${Math.round(r() * 1000)}px; top:${1500 + Math.round(r() * 400)}px; width:${10 + Math.round(r() * 26)}px; height:${10 + Math.round(r() * 26)}px"></i>`).join(""); };
const subirBurbujas = (s, n, t0, t1) => { for (let k = 0; k < n; k++) add(`tl.fromTo("#bb${s}-${k}", {y:0, opacity:.7}, {y:-1700, opacity:0, duration:${r3(3 + (k % 4))}, ease:"none", repeat:${Math.ceil((t1 - t0) / 3)}, immediateRender:false}, ${r3(t0 + k * 0.17)});`); };
// pulpo dibujado: cabeza (manto) y 8 brazos que ondulan
const pulpo = (id, { color = "#e11d48" } = {}) => `<svg id="${id}" class="pulpo" viewBox="0 0 400 520" width="400" height="520" overflow="visible">
  ${Array.from({ length: 8 }, (_, k) => `<path id="${id}-b${k}" d="M${120 + k * 22} 250 Q${60 + k * 40} ${380 + (k % 2) * 30} ${30 + k * 48} 500" stroke="${color}" stroke-width="30" stroke-linecap="round" fill="none"/>`).join("")}
  <ellipse cx="200" cy="170" rx="130" ry="150" fill="${color}"/>
  <ellipse cx="160" cy="200" rx="22" ry="26" fill="#fff"/><ellipse cx="240" cy="200" rx="22" ry="26" fill="#fff"/>
  <circle id="${id}-o1" cx="164" cy="206" r="11" fill="#0a0a0a"/><circle id="${id}-o2" cx="244" cy="206" r="11" fill="#0a0a0a"/>
  <ellipse cx="150" cy="110" rx="34" ry="18" fill="rgba(255,255,255,.25)"/></svg>`;
const ondular = (id, t0, t1) => { for (let k = 0; k < 8; k++) add(`tl.fromTo("#${id}-b${k}", {rotation:-8}, {rotation:8, svgOrigin:"${120 + k * 22} 250", duration:${0.5 + (k % 3) * 0.1}, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil((t1 - t0) / 0.5)}, immediateRender:false}, ${r3(t0)});`); };
const corazon = (id, x, y, s, color = "#ef4444") => `<div class="cor" id="${id}" style="left:${x}px; top:${y}px">${A.icono("heart", { size: s, color: "#000", stroke: 1.5 }).replace('fill="none"', `fill="${color}"`)}</div>`;
const latir = (id, t0, t1, per = 0.5) => add(`tl.fromTo("#${id}", {scale:1}, {scale:1.18, duration:${per / 2}, ease:"power2.out", yoyo:true, repeat:${Math.max(1, Math.floor((t1 - t0) / (per / 2)))}, immediateRender:false}, ${r3(t0)});`);

// E1 · el pulpo aparece nadando y salen tres corazones
T.escena("e1", `<div class="mar"></div>${burbujas(14, 1)}<div class="pul-w" id="e1-p" style="left:340px; top:720px">${pulpo("p1")}</div>
  ${corazon("e1-c1", 250, 520, 150)}${corazon("e1-c2", 465, 440, 150)}${corazon("e1-c3", 680, 520, 150)}`, { fondo: "#082f49" });
T.cortar("e1", 0, { tipo: "seco" });
subirBurbujas(1, 14, 0, tDos);
ondular("p1", 0, tDos);
add(`tl.fromTo("#e1-p", {y:500}, {y:0, duration:1.0, ease:"power2.out", immediateRender:false}, 0);`);
["#e1-c1", "#e1-c2", "#e1-c3"].forEach((c, k) => T.aparecer(c, P(["tres", "3"]) + k * 0.15, { desde: "scale:0", dur: 0.3, ease: "back.out(3)", sonido: "pop" }));
[1, 2, 3].forEach((k) => latir(`e1-c${k}`, P(["tres", "3"]) + 0.6, tDos));
T.etiqueta("PULPO", 0.1, tDos);

// E2 · anatomía: dos corazones en las branquias…
T.escena("e2", `<div class="mar"></div><div class="silueta-p">${pulpo("p2", { color: "rgba(244,63,94,.35)" })}</div>
  ${corazon("e2-c1", 300, 760, 130)}${corazon("e2-c2", 650, 760, 130)}${corazon("e2-c3", 470, 600, 170, "#b91c1c")}
  <div class="rot" id="e2-l1" style="left:170px; top:950px; width:380px; font-size:56px">BRANQUIAS</div>
  <div class="rot" id="e2-l2" style="left:530px; top:950px; width:380px; font-size:56px">BRANQUIAS</div>
  <div class="rot" id="e2-l3" style="left:250px; top:470px; width:580px; font-size:60px">TODO EL CUERPO</div>
  <svg class="flujo" viewBox="0 0 1080 1920" width="1080" height="1920"><path id="e2-flujo" d="M520 700 C 300 560, 150 900, 360 1100 S 760 1300, 860 900 S 700 520, 560 680" stroke="#38bdf8" stroke-width="14" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg>`, { fondo: "#082f49" });
T.cortar("e2", tDos, { tipo: "seco" });
T.aparecer("#e2-c1", tDos + 0.1, { desde: "scale:0", dur: 0.3, ease: "back.out(3)", sonido: "pop" });
T.aparecer("#e2-c2", tDos + 0.25, { desde: "scale:0", dur: 0.3, ease: "back.out(3)", sonido: "pop" });
T.aparecer("#e2-l1", T.Pdesde("branquias", tDos) - 0.1, { dur: 0.2 }); T.aparecer("#e2-l2", T.Pdesde("branquias", tDos), { dur: 0.2 });
latir("e2-c1", tDos + 0.4, tRaro); latir("e2-c2", tDos + 0.45, tRaro);
T.aparecer("#e2-c3", tTercero, { desde: "scale:0", dur: 0.35, ease: "back.out(3)", sonido: "golpe" });
latir("e2-c3", tTercero + 0.4, tRaro, 0.6);
T.aparecer("#e2-l3", tTercero + 0.5, { dur: 0.2 });
add(`tl.to("#e2-flujo", {attr:{"stroke-dashoffset":0}, duration:${r3(Math.max(0.6, tRaro - tTercero - 0.4))}, ease:"none"}, ${r3(tTercero + 0.3)});`);
T.etiqueta("2 + 1 CORAZONES", tDos + 0.1, tRaro);

// E3 · su sangre es azul: una gota cae y se vuelve azul
T.escena("e3", `<div class="mar claro"></div><div class="gota" id="e3-g"></div><div class="rot" id="e3-azul" style="left:0; right:0; top:300px; font-size:170px; color:#38bdf8">AZUL</div>
  ${T.pj("e3-pj", "pj3", 120, 1180, 1.0, MASCOTA)}`, { fondo: "#e0f2fe" });
T.cortar("e3", tRaro, { tipo: "glitch" });
add(`tl.fromTo("#e3-g", {y:-700, backgroundColor:"#dc2626"}, {y:0, duration:0.7, ease:"power2.in", immediateRender:false}, ${r3(tRaro + 0.1)});`);
const tAzul = T.Pdesde("azul", tRaro);
add(`tl.to("#e3-g", {backgroundColor:"#2563eb", duration:0.35}, ${r3(tAzul - 0.3)});`);
T.aparecer("#e3-azul", tAzul - 0.05, { desde: "scale:1.6", dur: 0.25, ease: "back.out(2)", sonido: "golpe" });
vidaPersonaje("pj3", tRaro, tHierro, 3);
pose("pj3", tAzul, { cejas: 6, boca: BOCA.oh, bI: -150, aI: -40, dur: 0.25 });
T.etiqueta("SANGRE", tRaro + 0.1, tHierro);

// E4 · hierro contra cobre
T.escena("e4", `
  <div class="mitad izq"><div class="elem fe">Fe</div><div class="rot" style="left:0; right:0; top:1000px; font-size:70px">HIERRO</div><div class="gotita roja"></div><div class="rot" style="left:0; right:0; top:1440px; font-size:60px;color:#fff">NOSOTROS</div></div>
  <div class="mitad der"><div class="elem cu" id="e4-cu">Cu</div><div class="rot" style="left:0; right:0; top:1000px; font-size:70px">COBRE</div><div class="gotita azul"></div><div class="rot" style="left:0; right:0; top:1440px; font-size:60px;color:#fff">PULPO</div></div>`, { fondo: "#0f172a" });
T.cortar("e4", tHierro, { tipo: "seco" });
add(`tl.fromTo("#e4 .der", {opacity:0.25}, {opacity:1, duration:0.3, immediateRender:false}, ${r3(tCobre)});`);
add(`tl.fromTo("#e4 .izq", {opacity:1}, {opacity:0.35, duration:0.3, immediateRender:false}, ${r3(tCobre)});`);
T.aparecer("#e4-cu", tCobre + 0.1, { desde: "scale:1.4", dur: 0.3, ease: "back.out(2)", sonido: "golpe" });
T.etiqueta("HEMOCIANINA", T.Pdesde("hemocianina", tCobre) - 0.2, tNada);

// E5 · nada a chorro… y el corazón principal se para un instante
T.escena("e5", `<div class="mar"></div>${burbujas(10, 5)}<div class="pul-w" id="e5-p" style="left:340px; top:1100px">${pulpo("p5")}</div>
  <div class="monitor"><svg viewBox="0 0 600 160" width="600" height="160"><path id="e5-ecg" d="M0 80 L120 80 L140 30 L160 130 L180 80 L300 80 L320 30 L340 130 L360 80 L600 80" stroke="#22c55e" stroke-width="8" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></svg><b id="e5-pausa">PAUSA</b></div>`, { fondo: "#082f49" });
T.cortar("e5", tNada, { tipo: "seco" });
subirBurbujas(5, 10, tNada, tArrastra);
ondular("p5", tNada, tArrastra);
add(`tl.fromTo("#e5-p", {y:0}, {y:-720, duration:${r3(tArrastra - tNada)}, ease:"power3.out", immediateRender:false}, ${r3(tNada + 0.3)});`);
sfx("whoosh", tNada + 0.3);
add(`tl.to("#e5-ecg", {attr:{"stroke-dashoffset":0}, duration:${r3(Math.max(0.6, (tArrastra - tNada) * 0.6))}, ease:"none"}, ${r3(tNada)});`);
const tPara = T.Pdesde(["pararse", "parar"], tNada);
add(`tl.to("#e5-ecg", {stroke:"#ef4444", duration:0.15}, ${r3(tPara - 0.1)});`);
T.aparecer("#e5-pausa", tPara, { desde: "scale:1.5", dur: 0.2, ease: "back.out(2)", sonido: "golpe" });
T.etiqueta("NADO A CHORRO", tNada + 0.1, tArrastra);

// E6 · por eso prefiere arrastrarse por el fondo
T.escena("e6", `<div class="mar"></div><div class="fondo-mar"></div><div class="roca"></div><div class="pul-w" id="e6-p" style="left:-80px; top:1150px"><div style="transform:scale(.8); transform-origin:50% 100%">${pulpo("p6")}</div></div>`, { fondo: "#082f49" });
T.cortar("e6", tArrastra, { tipo: "seco" });
add(`tl.fromTo("#e6-p", {x:0}, {x:360, duration:${r3(tOut - tArrastra)}, ease:"none", immediateRender:false}, ${r3(tArrastra)});`);
ondular("p6", tArrastra, tOut);
T.etiqueta("MODO AHORRO", tArrastra + 0.1, tOut);

A.outro(tOut);

T.escribirTerror({
  clave: ["tres", "3", "corazones", "branquias", "tercero", "azul", "cobre", "hierro", "hemocianina", "pararse", "arrastrarse"],
  css: A.CSS + `
.mar { position:absolute; inset:0; background:linear-gradient(180deg,#0369a1,#082f49 70%); }
.mar.claro { background:linear-gradient(180deg,#e0f2fe,#bae6fd); }
.burb { position:absolute; border-radius:50%; border:3px solid rgba(255,255,255,.6); }
.pul-w { position:absolute; width:400px; height:520px; transform-origin:50% 50%; }
.pulpo { position:absolute; left:0; top:0; }
.cor { position:absolute; filter:drop-shadow(0 8px 0 rgba(0,0,0,.35)); }
.silueta-p { position:absolute; left:140px; top:420px; transform:scale(2); transform-origin:0 0; }
.flujo { position:absolute; left:0; top:0; }
.gota { position:absolute; left:440px; top:600px; width:200px; height:260px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; background:#dc2626; border:8px solid #000; }
.mitad { position:absolute; top:0; bottom:0; width:540px; }
.mitad.izq { left:0; background:#7f1d1d; } .mitad.der { left:540px; background:#1e3a8a; }
.elem { position:absolute; left:120px; top:560px; width:300px; height:300px; border-radius:30px; border:10px solid #000; display:flex; align-items:center; justify-content:center; font-family:"Anton", sans-serif; font-size:170px; color:#0a0a0a; }
.elem.fe { background:#d6d3d1; } .elem.cu { background:#fb923c; }
.gotita { position:absolute; left:220px; top:1160px; width:100px; height:140px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; border:6px solid #000; }
.gotita.roja { background:#ef4444; } .gotita.azul { background:#3b82f6; }
.monitor { position:absolute; left:220px; top:380px; width:640px; height:260px; border-radius:30px; background:#020617; border:8px solid #000; padding:40px 20px; }
.monitor b { position:absolute; right:30px; top:14px; font-family:"Anton", sans-serif; font-weight:400; font-size:56px; color:#ef4444; opacity:0; }
.fondo-mar { position:absolute; left:0; right:0; top:1560px; bottom:0; background:#a16207; border-top:16px solid #ca8a04; }
.roca { position:absolute; left:470px; top:1400px; width:240px; height:160px; border-radius:120px 140px 20px 20px; background:#57534e; border:8px solid #000; }
`,
});
