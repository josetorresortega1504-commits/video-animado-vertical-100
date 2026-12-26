// Dato 03 · La miel casi nunca se estropea (tarros de miles de años en tumbas egipcias)
// Fuente: Smithsonian «The Science Behind Honey's Eternal Shelf Life» (poca agua, pH 3–4,5, enzima que produce
// peróxido de hidrógeno; solo si está cerrada: abierta en ambiente húmedo puede estropearse).
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
const { T, P, add, sfx, r3, BOCA, pose, vidaPersonaje, latido, frase: F, MASCOTA } = A;

A.iniciar(path.dirname(fileURLToPath(import.meta.url)), { "cerrado.¿Lo": ["cerrado.", "¿Lo"] });
const t = (s, n) => F(s, n).ini;
const tTumba = t("En tumbas") - 0.1, tBien = t("seguía en buen") - 0.1, tSecreto = t("El secreto") - 0.1, tAgua = t("poca agua") - 0.1;
const tAcida = t("muy ácida") - 0.1, tAbejas = t("las abejas") - 0.1, tMicrobio = t("ningún microbio") - 0.1, tCerrado = t("Eso sí") - 0.1, tOut = t("Lo sabías") - 0.1;

const tarro = (id, x, y, s = 1, tapa = true) => `<div class="tarro" id="${id}" style="left:${x}px; top:${y}px; width:${Math.round(260 * s)}px; height:${Math.round(320 * s)}px">
  ${tapa ? `<i class="tapa" id="${id}-tapa"></i>` : ""}<i class="miel" id="${id}-miel"></i><i class="brillo"></i><b class="etq-t">MIEL</b></div>`;

// E1 · un tarro de miel con un reloj que corre muy rápido… y no le pasa nada
T.escena("e1", `<div class="cocina-c"></div>${tarro("e1-t", 360, 720, 1.4)}
  <div class="calendario" id="e1-cal"><b>AÑO</b><span id="e1-n">2026</span></div>`, { fondo: "#fef3c7" });
T.cortar("e1", 0, { tipo: "seco" });
A.contador("e1-n", 0.4, tTumba - 0.3, 2026, 9999, { ease: "power2.in" });
add(`tl.fromTo("#e1-t", {rotation:-3}, {rotation:3, transformOrigin:"50% 100%", duration:0.4, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil(tTumba / 0.4)}, immediateRender:false}, 0);`);
T.etiqueta("CASI NUNCA CADUCA", 0.1, tTumba);

// E2 · tumba egipcia: la mascota con una linterna encuentra un tarro antiguo
T.escena("e2", `<div class="tumba"><i class="jer j1"></i><i class="jer j2"></i><i class="jer j3"></i></div>
  <div class="haz-lint" id="e2-haz"></div>
  ${tarro("e2-t", 640, 850, 0.9)}
  ${T.pj("e2-pj", "pj2", 200, 700, 1.3, MASCOTA)}`, { fondo: "#1c1206" });
T.cortar("e2", tTumba, { tipo: "negro" });
T.colocar("e2-pj", -300, 0);
const tLlega = T.andar("pj2", "e2-pj", tTumba, tTumba + 1.4, { x0: -300, x1: 0, paso: 0.3, sonido: false });
pose("pj2", tLlega, { bD: -70, aD: -10, dur: 0.25 });
add(`tl.fromTo("#e2-haz", {opacity:0, rotation:-20}, {opacity:1, rotation:0, transformOrigin:"0% 50%", duration:0.6, ease:"power2.out", immediateRender:false}, ${r3(tLlega)});`);
T.aparecer("#e2-t", T.Pdesde("tarros", tTumba) - 0.1, { desde: "scale:0.6", dur: 0.3, ease: "back.out(2)", sonido: "pop" });
pose("pj2", T.Pdesde("miles", tTumba), { cejas: 6, boca: BOCA.oh });
T.etiqueta("ANTIGUO EGIPTO", tTumba + 0.1, tBien);
T.empuje("e2", tTumba, tBien, { de: 1, a: 1.12, origen: "65% 65%" });

// E3 · abre el tarro: la miel sigue brillando
T.escena("e3", `<div class="tumba"></div>${tarro("e3-t", 280, 640, 2)}<div class="destellos" id="e3-d">✦ ✦ ✦</div>`, { fondo: "#1c1206" });
T.cortar("e3", tBien, { tipo: "seco" });
add(`tl.to("#e3-t-tapa", {y:-260, rotation:-25, duration:0.5, ease:"power2.out"}, ${r3(tBien + 0.1)});`);
sfx("clic", tBien + 0.1);
T.aparecer("#e3-d", tBien + 0.4, { desde: "scale:0.4", dur: 0.4, ease: "back.out(2)", sonido: "monedas" });
T.etiqueta("¡SIGUE BIEN!", tBien + 0.1, tSecreto);

// E4 · el secreto: tres claves que van apareciendo con iconos
const clave = (id, ico, txt, y) => `<div class="clave-c" id="${id}" style="top:${y}px">${A.icono(ico, { size: 110, color: "#0a0a0a", stroke: 2.6 })}<b>${txt}</b></div>`;
T.escena("e4", `<div class="panal"></div>${tarro("e4-t", 410, 240, 0.9, false)}
  ${clave("e4-k1", "droplet-off", "POCA AGUA", 580)}${clave("e4-k2", "flask-conical", "MUY ÁCIDA", 780)}${clave("e4-k3", "bug", "ENZIMA DE ABEJA", 980)}
  <div class="abeja" id="e4-ab">${A.icono("bug", { size: 90, color: "#0a0a0a", stroke: 2.4 })}</div>`, { fondo: "#facc15" });
T.cortar("e4", tSecreto, { tipo: "glitch" });
T.aparecer("#e4-k1", tAgua, { desde: "x:-200", dur: 0.3, ease: "back.out(2)", sonido: "whoosh" });
T.aparecer("#e4-k2", tAcida, { desde: "x:200", dur: 0.3, ease: "back.out(2)", sonido: "whoosh" });
T.aparecer("#e4-k3", tAbejas, { desde: "x:-200", dur: 0.3, ease: "back.out(2)", sonido: "whoosh" });
add(`tl.fromTo("#e4-ab", {x:-300, y:0, opacity:1}, {x:1300, duration:${r3(Math.max(1, tMicrobio - tAbejas))}, ease:"none", immediateRender:false}, ${r3(tAbejas)});`);
add(`tl.fromTo("#e4-ab", {y:-30}, {y:30, duration:0.2, yoyo:true, repeat:${Math.ceil((tMicrobio - tAbejas) / 0.2)}, ease:"sine.inOut", immediateRender:false}, ${r3(tAbejas)});`);
add(`tl.set("#e4-ab", {opacity:0}, 0); tl.set("#e4-ab", {opacity:1}, ${r3(tAbejas)});`);
T.etiqueta("EL SECRETO", tSecreto + 0.1, tMicrobio);

// E5 · los microbios intentan entrar y rebotan
const microbios = [0, 1, 2, 3, 4].map((k) => `<div class="microbio" id="e5-m${k}" style="left:${[90, 830, 140, 800, 470][k]}px; top:${[600, 640, 1300, 1280, 360][k]}px">${A.icono("bug", { size: 100, color: "#16a34a", stroke: 2.4 })}</div>`).join("");
T.escena("e5", `<div class="cocina-c"></div>${tarro("e5-t", 400, 760, 1.1, false)}${microbios}`, { fondo: "#fef3c7" });
T.cortar("e5", tMicrobio, { tipo: "seco" });
[0, 1, 2, 3, 4].forEach((k) => {
  const tk = tMicrobio + 0.2 + k * 0.18;
  add(`tl.fromTo("#e5-m${k}", {x:0, y:0, rotation:0, opacity:1}, {x:${[300, -300, 280, -260, 0][k]}, y:${[260, 240, -200, -180, 380][k]}, duration:0.45, ease:"power2.in", immediateRender:false}, ${r3(tk)});`);
  add(`tl.to("#e5-m${k}", {x:${[-200, 200, -200, 200, 0][k]}, y:${[-300, -300, 300, 300, -300][k]}, rotation:${k % 2 ? 360 : -360}, opacity:0, duration:0.6, ease:"power2.out"}, ${r3(tk + 0.45)});`);
  sfx("pop", tk + 0.45);
});
T.etiqueta("MICROBIOS: FUERA", tMicrobio + 0.1, tCerrado);

// E6 · eso sí: con el tarro cerrado. La mascota cierra la tapa
T.escena("e6", `<div class="cocina-c"></div><div class="mesa-c"></div>${tarro("e6-t", 560, 690, 1.0)}
  ${T.pj("e6-pj", "pj6", 160, 620, 1.35, MASCOTA)}`, { fondo: "#fef3c7" });
T.cortar("e6", tCerrado, { tipo: "seco" });
add(`tl.set("#e6-t-tapa", {y:-160, rotation:-20}, 0);`);
vidaPersonaje("pj6", tCerrado, tOut, 6);
pose("pj6", tCerrado + 0.3, { bD: -90, aD: -30, dur: 0.3 });
const tCierra = T.Pdesde("cerrado", tCerrado) - 0.2;
add(`tl.to("#e6-t-tapa", {y:0, rotation:0, duration:0.35, ease:"power2.in"}, ${r3(tCierra)});`);
sfx("clic", tCierra + 0.35);
pose("pj6", tCierra + 0.5, { bD: -150, aD: -40, boca: BOCA.abierta, dur: 0.25 });
T.etiqueta("BIEN CERRADO", tCerrado + 0.1, tOut);

A.outro(tOut);

T.escribirTerror({
  clave: ["miel", "egipto", "miles", "secreto", "agua", "ácida", "enzima", "microbio", "cerrado", "estropea"],
  css: A.CSS + `
.cocina-c { position:absolute; inset:0; background:radial-gradient(ellipse 70% 50% at 50% 45%, #fffbeb, #fde68a 80%); }
.tarro { position:absolute; border-radius:40px 40px 60px 60px; background:rgba(255,255,255,.35); border:10px solid #000; overflow:visible; }
.tarro .miel { position:absolute; left:8px; right:8px; bottom:8px; top:22%; border-radius:20px 20px 46px 46px; background:linear-gradient(180deg,#fbbf24,#d97706); }
.tarro .brillo { position:absolute; left:14%; top:28%; width:14%; height:45%; border-radius:20px; background:rgba(255,255,255,.45); }
.tarro .tapa { position:absolute; left:-4%; right:-4%; top:-14%; height:16%; border-radius:16px; background:#b45309; border:10px solid #000; z-index:2; }
.tarro .etq-t { position:absolute; left:16%; right:16%; top:52%; padding:4px 0; text-align:center; background:#fef3c7; border:6px solid #000; border-radius:12px; font-family:"Anton", sans-serif; font-weight:400; font-size:44px; color:#0a0a0a; }
.calendario { position:absolute; left:290px; top:300px; width:500px; height:280px; border-radius:30px; background:#fff; border:10px solid #000; text-align:center; font-family:"Anton", sans-serif; }
.calendario b { display:block; background:#ef4444; color:#fff; font-weight:400; font-size:60px; border-radius:18px 18px 0 0; }
.calendario span { font-size:150px; color:#0a0a0a; line-height:1.1; }
.tumba { position:absolute; inset:0; background:linear-gradient(180deg,#3f2a10,#1c1206); }
.jer { position:absolute; width:140px; height:380px; border:6px solid rgba(253,230,138,.25); border-radius:12px; }
.j1 { left:80px; top:420px; } .j2 { left:470px; top:380px; } .j3 { left:860px; top:420px; }
.haz-lint { position:absolute; left:470px; top:850px; width:520px; height:300px; background:linear-gradient(90deg, rgba(254,243,199,.65), rgba(254,243,199,0)); clip-path:polygon(0 42%, 100% 0, 100% 100%, 0 58%); opacity:0; }
.destellos { position:absolute; left:0; right:0; top:420px; text-align:center; font-size:140px; color:#fde68a; opacity:0; }
.panal { position:absolute; inset:0; background:radial-gradient(circle at 20% 30%, rgba(0,0,0,.06) 0 60px, transparent 61px) 0 0/180px 160px; }
.clave-c { position:absolute; left:110px; width:860px; height:160px; border-radius:30px; background:#fff; border:10px solid #000; display:flex; align-items:center; gap:30px; padding:0 34px; font-family:"Anton", sans-serif; font-size:76px; color:#0a0a0a; opacity:0; box-shadow:0 10px 0 rgba(0,0,0,.25); }
.clave-c b { font-weight:400; }
.abeja { position:absolute; left:0; top:300px; }
.microbio { position:absolute; }
.mesa-c { position:absolute; left:0; right:0; top:1010px; bottom:0; background:#92400e; border-top:20px solid #b45309; }
`,
});
