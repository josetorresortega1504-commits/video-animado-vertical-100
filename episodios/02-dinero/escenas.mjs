// Episodio 2 · El glitch del dinero infinito de GTA 6
// Uso: node episodios/02-dinero/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, Pf, add, html, sfx, r3, icono, aparecer, desaparecer, flotar, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, girarRodillo, rodillo, calendario, tarjetaParche, bolsa, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: {} });
const FIN = M.FIN;
M.disenar(6);
const O = M.ORIGEN;

// ================================================================== GANCHO: soltar, recoger… y vale más
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  <div class="suelo" style="top:1350px"></div>
  <div id="g-titulo" class="g-titulo" data-layout-allow-overflow><span id="g-glitch" class="glitch" data-text="GLITCH">GLITCH</span></div>
  <div id="g-sub" class="g-sub">DEL DINERO <span id="g-inf">${icono("infinity", { size: 120, color: "#22c55e", stroke: 3 })}</span></div>
  <div id="g-gta" class="chip oscuro" style="left:390px; top:770px">GTA VI</div>
  ${personajeEn("g-pj", "pjA", 260, 870, 1, VERDE)}
  ${bolsa("g-bolsa", { x: 620, y: 1070 })}
  <div id="g-mas" class="mas">${icono("trending-up", { size: 150, color: "#04130a", stroke: 3 })}<span>+$</span></div>
</div>`);
  // fotograma 0: la bolsa ya está en el aire y la cámara entra con zoom
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.set("#g-bolsa", {opacity:1, y:-430, rotation:-8}, 0);`);
  add(`tl.set("#pjA-brazoD", {rotation:-100, svgOrigin:"161 190"}, 0);`);
  // «Soltabas una bolsa»: cae al suelo
  const tSuelta = P("soltabas") + 0.15;
  add(`tl.to("#pjA-brazoD", {rotation:-20, svgOrigin:"161 190", duration:0.25}, ${r3(tSuelta)});`);
  add(`tl.to("#g-bolsa", {y:0, rotation:0, duration:0.5, ease:"bounce.out"}, ${r3(tSuelta)});`);
  sfx("golpe", tSuelta + 0.35);
  // «La recogías»: se agacha y la levanta
  const tRec = P("recogías") - 0.1;
  add(`tl.to("#g-pj", {y:70, scaleY:0.88, transformOrigin:"50% 100%", duration:0.2, ease:"power2.in"}, ${r3(tRec)});`);
  pose("pjA", tRec, { bD: -40, aD: 30 });
  add(`tl.to("#g-pj", {y:0, scaleY:1, duration:0.25, ease:"back.out(2)"}, ${r3(tRec + 0.3)});`);
  add(`tl.to("#g-bolsa", {y:-300, rotation:6, duration:0.3, ease:"back.out(1.6)"}, ${r3(tRec + 0.3)});`);
  pose("pjA", tRec + 0.3, { bD: -110, aD: 0 });
  sfx("whoosh", tRec + 0.3);
  // «Y valía más»: la bolsa brilla y sale el «+$»
  const tMas = P("valía");
  add(`tl.fromTo("#g-bolsa", {filter:"drop-shadow(0 0 0px #22c55e)"}, {filter:"drop-shadow(0 0 40px #22c55e)", duration:0.3}, ${r3(tMas)});`);
  aparecer("#g-mas", tMas, { desde: "y:60, scale:0.3", sonido: "monedas" });
  pose("pjA", tMas, { bI: 120, aI: -30, cejas: -7, boca: BOCA.abierta });
  latido("#g-bolsa", P("más") + 0.05, 1.12);
  // «Así funcionaba el glitch del dinero infinito de GTA 6»
  const tGl = P("glitch");
  add(`tl.to("#g-mas", {opacity:0, y:-120, scale:0.6, duration:0.25, ease:"power2.in"}, ${r3(tGl - 0.3)});`);
  add(`tl.fromTo("#g-titulo", {opacity:0, scale:1.4}, {opacity:1, scale:1, duration:0.25, ease:"power4.out"}, ${r3(tGl - 0.05)});`);
  sfx("impacto", tGl);
  // efecto glitch: saltos bruscos de posición y corte de color
  [0, 0.07, 0.14, 0.24, 0.33].forEach((d, j) => add(`tl.set("#g-glitch", {x:${[18, -22, 10, -8, 0][j]}, skewX:${[12, -10, 6, 0, 0][j]}}, ${r3(tGl + d)});`));
  add(`tl.fromTo("#cam", {rotation:0}, {rotation:0.8, duration:0.05, yoyo:true, repeat:5, immediateRender:false}, ${r3(tGl)});`);
  aparecer("#g-sub", P("dinero") - 0.05, { desde: "y:40" });
  add(`tl.fromTo("#g-inf", {rotation:-180, scale:0}, {rotation:0, scale:1, duration:0.45, ease:"back.out(2)"}, ${r3(P("infinito") - 0.05)});`);
  aparecer("#g-gta", P("gta") - 0.05, { desde: "y:30" });
  [1.2, 2.4].forEach((d) => [0, 0.06, 0.12].forEach((e, j) => add(`tl.set("#g-glitch", {x:${[14, -12, 0][j]}}, ${r3(tGl + d + e)});`)));
  vidaPersonaje("pjA", 0.2, M.P("paso", 1), 7);
  flotar("#g-mas", tMas + 0.5, tGl - 0.35, { amp: 10, per: 1.8 });
}
M.camino();

// ================================================================== B1 · PASO 1: llenar la bolsa
{
  const k = "b1", t = P("paso", 1) - 0.12;
  const items = [["gem", "JOYAS", "#38bdf8", "joyas"], ["pill", "DROGA", "#a78bfa", "droga"], ["banknote", "BILLETES<br>MARCADOS", "#22c55e", "billetes"]];
  M.bloque(k, `
  ${items.map(([ic, n, c], j) => `<div class="item" id="b1-it${j}" style="left:${120 + j * 290}px">${icono(ic, { size: 110, color: c, stroke: 2.4 })}${j === 2 ? `<i class="marca"></i>` : ""}<span>${n}</span></div>`).join("")}
  ${bolsa("b1-bolsa", { x: 300, y: 1070, escala: 1.25 })}
  <div id="b1-boca" class="boca-bolsa"></div>
  ${personajeEn("b1-pj", "pjB", 780, 1010, 0.72, { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" }, true)}`);
  M.llegarBloque(0, t, "LLENAS LA BOLSA", P("llenabas") - 0.1);
  aparecer("#b1-bolsa", P("bolsa", 2) - 0.1, { desde: "y:120, scale:0.5" });
  correr("pjB", "b1-pj", P("botín") - 0.3, 500, 0.6);
  items.forEach(([, , , w], j) => {
    const ti = P(w);
    aparecer(`#b1-it${j}`, ti - 0.08, { desde: "y:-80, scale:0.3" });
    // cae dentro de la bolsa
    add(`tl.to("#b1-it${j}", {x:${330 - (120 + j * 290)}, y:520, scale:0.25, opacity:0, duration:0.4, ease:"power2.in"}, ${r3(ti + 0.45)});`);
    latido("#b1-bolsa", ti + 0.8, 1.1);
    sfx("pop", ti + 0.8);
  });
  add(`tl.fromTo("#b1-it2 .marca", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:0.2}, ${r3(P("marcados") - 0.05)});`);
  pose("pjB", P("marcados"), { bD: -70, aD: 10, cejas: -4, boca: BOCA.sonrisa });
  vidaPersonaje("pjB", P("botín") + 0.4, P("paso", 2) + 1, 3);
  flotar("#b1-bolsa", P("marcados") + 1.1, P("paso", 2) + 1, { amp: 8, per: 2.2 });
  M.alejarBloque(0, P("paso", 2) - 0.75);
}

// ================================================================== B2 · PASO 2: tirar, agacharse, recoger… y el valor sube hasta el tope
{
  const k = "b2", t = P("paso", 2) - 0.12;
  M.bloque(k, `
  <div class="suelo" style="top:1420px; left:90px; right:330px"></div>
  ${personajeEn("b2-pj", "pjC", 140, 940, 1, VERDE)}
  ${bolsa("b2-bolsa", { x: 380, y: 1140, escala: 1 })}
  <div id="b2-medidor" class="medidor"><div class="med-tope" id="b2-tope"><span>TOPE</span></div><div class="med-fill" id="b2-fill"></div><b>VALOR</b></div>
  <div id="b2-flecha" class="flecha-sube">${icono("arrow-big-up", { size: 120, color: "#22c55e", stroke: 2.4 })}</div>
  <div id="b2-rep" class="chip verde" style="left:110px; top:600px">${icono("repeat", { size: 50, color: "#04130a", stroke: 3 })} <span class="rep-n"><b id="b2-rn0">×1</b><b id="b2-rn1">×2</b><b id="b2-rn2">×3</b></span></div>`);
  M.llegarBloque(1, t, "SUELTA Y RECOGE", P("tirabas") - 0.1);
  add(`tl.set("#b2-bolsa", {opacity:1, y:-260}, ${r3(t + 0.3)});`);
  add(`tl.set("#pjC-brazoD", {rotation:-100, svgOrigin:"161 190"}, ${r3(t + 0.3)});`);
  aparecer("#b2-medidor", t + 0.8, { desde: "x:120" });
  add(`tl.fromTo("#b2-fill", {scaleY:0}, {scaleY:0.25, transformOrigin:"50% 100%", duration:0.4}, ${r3(t + 1.0)});`);
  // un ciclo completo: soltar, agacharse, recoger
  const ciclo = (tT, tA, tC, rapido = 1) => {
    add(`tl.to("#pjC-brazoD", {rotation:-20, svgOrigin:"161 190", duration:${0.2 * rapido}}, ${r3(tT)});`);
    add(`tl.to("#b2-bolsa", {y:0, duration:${0.4 * rapido}, ease:"bounce.out"}, ${r3(tT)});`);
    sfx("golpe-suave", tT + 0.25 * rapido);
    add(`tl.to("#b2-pj", {y:80, scaleY:0.86, transformOrigin:"50% 100%", duration:${0.2 * rapido}, ease:"power2.in"}, ${r3(tA)});`);
    add(`tl.to("#b2-pj", {y:0, scaleY:1, duration:${0.25 * rapido}, ease:"back.out(2)"}, ${r3(tC)});`);
    add(`tl.to("#b2-bolsa", {y:-260, duration:${0.3 * rapido}, ease:"back.out(1.6)"}, ${r3(tC)});`);
    add(`tl.to("#pjC-brazoD", {rotation:-100, svgOrigin:"161 190", duration:${0.25 * rapido}}, ${r3(tC)});`);
    sfx("whoosh", tC);
  };
  ciclo(P("tirabas"), P("agachabas") - 0.05, P("coger") - 0.05);
  // «el valor de lo que había dentro subía»
  const tSub = P("subía") - 0.1;
  add(`tl.to("#b2-fill", {scaleY:0.5, duration:0.4, ease:"back.out(1.6)"}, ${r3(tSub)});`);
  aparecer("#b2-flecha", P("valor") - 0.05, { desde: "y:60" });
  add(`tl.to("#b2-flecha", {y:-40, duration:0.3, ease:"power2.out", yoyo:true, repeat:1}, ${r3(tSub)});`);
  sfx("subida", P("valor"));
  pose("pjC", tSub, { cejas: -6, boca: BOCA.abierta });
  // «Repetías, y repetías»: dos ciclos rápidos, el contador sube
  aparecer("#b2-rep", P("repetías", 1) - 0.1, { desde: "x:-60" });
  [[P("repetías", 1), "×2", 0.72], [P("repetías", 2), "×3", 0.9]].forEach(([tr, n, nivel], j) => {
    ciclo(tr - 0.05, tr + 0.18, tr + 0.36, 0.6);
    add(`tl.to("#b2-rep svg", {rotation:${360 * (j + 1)}, duration:0.4}, ${r3(tr)});`);
    add(`tl.to("#b2-rn${j}", {opacity:0, y:-30, duration:0.12}, ${r3(tr + 0.2)});`);
    add(`tl.fromTo("#b2-rn${j + 1}", {opacity:0, y:30}, {opacity:1, y:0, duration:0.18, ease:"back.out(2)"}, ${r3(tr + 0.22)});`);
    add(`tl.to("#b2-fill", {scaleY:${nivel}, duration:0.35, ease:"back.out(1.6)"}, ${r3(tr + 0.4)});`);
  });
  // «aunque tenía un tope»: choca con la línea roja y no pasa de ahí
  const tTope = P("tope");
  add(`tl.fromTo("#b2-tope", {opacity:0, scaleX:0}, {opacity:1, scaleX:1, duration:0.25, ease:"back.out(2)"}, ${r3(tTope - 0.3)});`);
  add(`tl.to("#b2-fill", {scaleY:1, background:"#ef4444", duration:0.2, ease:"power3.in"}, ${r3(tTope - 0.05)});`);
  sacudir("#b2-medidor", tTope + 0.15, { x: 14, veces: 7 });
  sfx("golpe", tTope + 0.15);
  pose("pjC", tTope + 0.1, { cejas: 2, boca: BOCA.oh });
  vidaPersonaje("pjC", t + 0.8, P("rockstar") + 1, 5);
  M.alejarBloque(1, P("rockstar") - 0.75);
}

// ================================================================== B3 · EL PARCHE DEL 30 DE NOVIEMBRE… y sobrevive
{
  const k = "b3", t = P("rockstar") - 0.12;
  M.bloque(k, `
  ${calendario("b3-cal", "NOV", "30", { x: 110, y: 600 })}
  ${bolsa("b3-bolsa", { x: 620, y: 640 })}
  ${tarjetaParche("b3-parche", "Actualización", "30 de noviembre", { x: 90, y: 1010 })}
  <div id="b3-ok" class="notif verde" style="top:1290px">${icono("circle-check", { size: 70, color: "#04130a", stroke: 2.6 })}<div>¡SIGUE FUNCIONANDO!</div></div>`);
  M.llegarBloque(2, t, "EL PARCHE", t + 0.6);
  aparecer("#b3-parche", P("parche", 1) - 0.05, { desde: "y:80" });
  add(`tl.to("#b3-parche-prog", {scaleX:1, duration:${r3(Math.max(0.6, P("glitch", 2) - P("parche", 1) - 0.2))}, ease:"power1.inOut"}, ${r3(P("parche", 1) + 0.3)});`);
  aparecer("#b3-cal", P(["treinta", "30"]) - 0.1, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  aparecer("#b3-bolsa", P("glitch", 2) - 0.05, { desde: "scale:0.3" });
  // el parche «golpea» la bolsa… y la bolsa sigue ahí
  sacudir("#b3-bolsa", P("glitch", 2) + 0.3, { x: 16, veces: 7 });
  aparecer("#b3-ok", P("sobrevivió") - 0.1, { desde: "y:-200", ease: "bounce.out", sonido: "notificacion" });
  add(`tl.to("#b3-bolsa", {y:-50, duration:0.18, yoyo:true, repeat:3, ease:"power2.out"}, ${r3(P("sobrevivió"))});`);
  flotar("#b3-cal", P(["treinta", "30"]) + 0.5, P("tardaron") + 1, { amp: 8, per: 2.6, rot: 1.5 });
  M.alejarBloque(2, P("tardaron") - 0.75);
}

// ================================================================== B4 · 19 DÍAS hasta el 8 de diciembre: candado
{
  const k = "b4", t = P("tardaron") - 0.12;
  M.bloque(k, `
  <div id="b4-num" class="grande-num" style="top:560px; font-size:300px; color:#facc15; line-height:1">${rodillo("b4-rod", "19", 300)}</div>
  <div id="b4-dias" class="grande-num" style="top:880px; font-size:80px">DÍAS</div>
  ${calendario("b4-cal", "DIC", "8", { x: 110, y: 1030 })}
  ${bolsa("b4-bolsa", { x: 600, y: 1080 })}
  <div id="b4-candado" class="candado">${icono("lock-open", { size: 150, color: "#ef4444", stroke: 2.6, id: "b4-abierto" })}${icono("lock", { size: 150, color: "#ef4444", stroke: 2.6, id: "b4-cerrado" })}</div>`);
  M.llegarBloque(3, t, "19 DÍAS", P("tardaron") + 0.5, { color: "#facc15", colorInsignia: "#facc15" });
  const tN = P(["diecinueve", "19"]);
  aparecer("#b4-num", tN - 0.25, { desde: "y:40", sonido: null });
  girarRodillo("b4-rod", "19", tN - 0.25, 0.8);
  aparecer("#b4-dias", P("días") - 0.05, { desde: "y:30" });
  aparecer("#b4-bolsa", P("cerrarlo") - 0.5, { desde: "scale:0.3" });
  aparecer("#b4-candado", P("cerrarlo") - 0.3, { desde: "y:-200", ease: "back.out(1.6)", sonido: null });
  add(`tl.set("#b4-abierto", {opacity:0}, ${r3(P("cerrarlo") + 0.1)}); tl.fromTo("#b4-cerrado", {opacity:0}, {opacity:1, duration:0.01}, ${r3(P("cerrarlo") + 0.1)});`);
  add(`tl.fromTo("#b4-candado", {scale:1}, {scale:1.25, duration:0.12, yoyo:true, repeat:1, immediateRender:false}, ${r3(P("cerrarlo") + 0.1)});`);
  sfx("clic", P("cerrarlo") + 0.1);
  add(`tl.to("#b4-bolsa", {filter:"grayscale(1) brightness(.6)", duration:0.3}, ${r3(P("cerrarlo") + 0.15)});`);
  aparecer("#b4-cal", P(["ocho", "8"]) - 0.1, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  latido("#b4-cal", P("diciembre"), 1.1);
  flotar("#b4-candado", P("cerrarlo") + 0.5, P("siquiera") + 1, { amp: 8, per: 2.2 });
  M.alejarBloque(3, P("siquiera") - 0.6);
}

// ================================================================== B5 · LAS NOTAS DEL PARCHE: ni rastro
{
  const k = "b5", t = P("siquiera") - 0.45;
  M.bloque(k, `
  <div id="b5-notas" class="tarjeta notas">
    <div class="notas-cab">${icono("file-text", { size: 52, color: "#0b0d12" })} Notas del parche</div>
    <div class="nota">${icono("check", { size: 46, color: "#16a34a", stroke: 3 })} Misiones que se bloqueaban</div>
    <div class="nota gris"><i style="width:520px"></i></div>
    <div class="nota gris"><i style="width:600px"></i></div>
    <div class="nota gris"><i style="width:440px"></i></div>
  </div>
  <div id="b5-lupa" class="lupa">${icono("search", { size: 170, color: "#facc15", stroke: 2.6 })}</div>
  <div id="b5-nada" class="sello" style="left:150px; top:1250px">NI RASTRO<small>del glitch</small></div>`);
  M.llegarBloque(4, t, "LAS NOTAS", t + 0.6);
  aparecer("#b5-notas", t + 0.75, { desde: "y:80" });
  add(`tl.fromTo("#b5-lupa", {opacity:0, x:-60, y:0}, {opacity:1, x:0, duration:0.3}, ${r3(P("notas"))});`);
  add(`tl.to("#b5-lupa", {x:520, duration:0.35, ease:"sine.inOut", yoyo:true, repeat:2}, ${r3(P("notas") + 0.3)});`);
  add(`tl.to("#b5-lupa", {y:200, duration:0.9, ease:"none"}, ${r3(P("notas") + 0.3)});`);
  sello("#b5-nada", P("parche", 2) + 0.45, { rot: -6 });
  M.alejarBloque(4, P("curioso") - 0.7);
}

// ================================================================== B6 · LO CURIOSO: el dinero se queda
{
  const k = "b6", t = P("curioso") - 0.4;
  M.bloque(k, `
  <div id="b6-cartera" class="tarjeta cartera">
    <div class="cart-cab">${icono("wallet", { size: 56, color: "#fff" })} Tu dinero</div>
    <div class="cart-fajos">${[0, 1, 2, 3, 4].map((j) => `<div class="fajo" id="b6-f${j}">${icono("banknote", { size: 120, color: "#16a34a", stroke: 2 })}</div>`).join("")}</div>
  </div>
  <div id="b6-escudo" class="sello verde" style="left:140px; top:1100px">SE QUEDA<small>no se lo quitaron</small></div>
  ${personajeEn("b6-pj", "pjD", 790, 1020, 0.7, { camiseta: "#facc15", pantalon: "#1f2937", pelo: "#3b2416", gorra: "#0f172a" }, true)}
  ${[0, 1, 2, 3, 4, 5].map((j) => `<div class="lluvia" id="b6-ll${j}" style="left:${120 + j * 150}px">${icono("banknote", { size: 90, color: "#22c55e", stroke: 2 })}</div>`).join("")}`);
  M.llegarBloque(5, t, "LO CURIOSO", P("curioso") + 0.2, { insignia: "!", colorInsignia: "#facc15" });
  aparecer("#b6-cartera", P("rico") - 0.4, { desde: "y:80" });
  [0, 1, 2, 3, 4].forEach((j) => aparecer(`#b6-f${j}`, P("rico") - 0.2 + j * 0.07, { desde: "y:-60, scale:0.3", sonido: j ? null : "monedas" }));
  correr("pjD", "b6-pj", P("rico") - 0.35, 500, 0.6);
  // lluvia de billetes en «rico»
  [0, 1, 2, 3, 4, 5].forEach((j) => {
    add(`tl.fromTo("#b6-ll${j}", {opacity:1, y:-300, rotation:${j * 30}}, {y:1500, rotation:${j * 30 + 260}, duration:${1.6 + (j % 3) * 0.2}, ease:"power1.in", immediateRender:false}, ${r3(P("rico") + j * 0.08)});`);
    add(`tl.set("#b6-ll${j}", {opacity:0}, ${r3(P("rico") + j * 0.08 + 2.0)});`);
  });
  // «no le quitaron el dinero»: un intento de quitarlo rebota y sale el sello verde
  sacudir("#b6-cartera", P("quitaron") - 0.1, { x: 18, veces: 5 });
  sello("#b6-escudo", P("dinero", 2) + 0.1, { rot: -6, sonido: "impacto" });
  pose("pjD", P("dinero", 2) + 0.1, { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -7, boca: BOCA.abierta, dur: 0.2 });
  saltar("b6-pj", P("dinero", 2) + 0.15, 2);
  vidaPersonaje("pjD", P("rico") + 0.3, FIN, 11);
  flotar("#b6-escudo", P("dinero", 2) + 0.6, FIN, { amp: 6, per: 2.4, rot: 1 });
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿tú"), frase: "¡Yo me hice rico, jaja!" });

M.escribir({
  clave: ["bolsa", "valía", "glitch", "dinero", "infinito", "gta", "6", "uno", "dos", "joyas", "droga", "billetes", "suelo", "agachabas", "coger", "valor", "subía",
    "repetías", "rockstar", "parche", "treinta", "30", "noviembre", "sobrevivió", "diecinueve", "19", "días", "ocho", "8", "diciembre", "notas", "rico", "quitaron"],
  rojas: ["tope", "cerrarlo", "siquiera"],
  css: `
.suelo { position:absolute; left:60px; right:60px; height:8px; border-radius:4px; background:rgba(255,255,255,.22); }
.g-titulo { position:absolute; left:0; width:1080px; top:420px; text-align:center; font-size:210px; font-weight:900; line-height:1; letter-spacing:-6px; opacity:0; }
.glitch { display:inline-block; color:#fff; text-shadow:8px 0 0 #ef4444, -8px 0 0 #22d3ee; }
.g-sub { position:absolute; left:0; width:1080px; top:640px; display:flex; align-items:center; justify-content:center; gap:20px; font-size:84px; font-weight:900; opacity:0; color:#22c55e; height:120px; }
#g-inf { display:inline-flex; }
.mas { position:absolute; left:300px; top:500px; width:480px; height:230px; border-radius:44px; background:#22c55e; color:#04130a; display:flex; align-items:center; justify-content:center; gap:14px; font-size:150px; font-weight:900; opacity:0; z-index:5; box-shadow:0 0 0 16px rgba(34,197,94,.25); }
.item { position:absolute; top:610px; width:250px; height:330px; border-radius:34px; background:#fff; color:#0b0d12; display:flex; flex-direction:column; align-items:center; justify-content:flex-start; padding-top:40px; gap:20px; font-size:46px; font-weight:900; text-align:center; line-height:1.05; opacity:0; z-index:4; }
.item .marca { position:absolute; left:40px; top:94px; width:170px; height:12px; border-radius:6px; background:#ef4444; transform:rotate(-18deg); }
.medidor { position:absolute; left:760px; top:600px; width:200px; height:800px; border-radius:30px; background:#fff; opacity:0; overflow:visible; }
.medidor b { position:absolute; bottom:-80px; left:-40px; right:-40px; text-align:center; font-size:46px; color:#fff; }
.med-fill { position:absolute; left:20px; right:20px; bottom:20px; height:640px; border-radius:18px; background:#22c55e; transform-origin:50% 100%; transform:scaleY(0); }
.med-tope { position:absolute; left:-20px; right:-20px; top:120px; height:10px; background:#ef4444; border-radius:5px; opacity:0; z-index:2; }
.med-tope span { position:absolute; right:-10px; top:-80px; font-size:46px; font-weight:900; color:#ef4444; background:#0b0d12; padding:4px 14px; border-radius:12px; }
.rep-n { position:relative; display:inline-block; width:90px; height:60px; }
.rep-n b { position:absolute; left:0; top:0; line-height:60px; opacity:0; }
#b2-rn0 { opacity:1; }
.flecha-sube { position:absolute; left:600px; top:760px; opacity:0; }
.candado { position:absolute; left:640px; top:940px; width:150px; height:150px; opacity:0; z-index:5; }
.candado svg { position:absolute; left:0; top:0; }
#b4-cerrado { opacity:0; }
.notas { left:90px; top:580px; width:900px; height:600px; padding:34px; opacity:0; }
.notas-cab { display:flex; align-items:center; gap:16px; font-size:56px; font-weight:900; margin-bottom:26px; }
.nota { display:flex; align-items:center; gap:16px; height:90px; font-size:46px; font-weight:800; border-top:3px solid #e5e7eb; }
.nota.gris i { display:block; height:26px; border-radius:13px; background:#e5e7eb; margin-left:62px; }
.lupa { position:absolute; left:120px; top:700px; opacity:0; z-index:5; filter:drop-shadow(0 10px 20px rgba(0,0,0,.6)); }
.cartera { left:90px; top:580px; width:640px; height:460px; opacity:0; overflow:hidden; }
.cart-cab { height:100px; background:#0b0d12; color:#fff; display:flex; align-items:center; gap:18px; padding:0 34px; font-size:52px; font-weight:900; }
.cart-fajos { display:flex; flex-wrap:wrap; gap:10px 20px; padding:40px; justify-content:center; }
.fajo { opacity:0; }
.lluvia { position:absolute; top:0; opacity:0; z-index:6; }
`,
});
