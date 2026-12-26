// Episodio 3 · El truco para jugar GTA 6 en primera persona
// Uso: node episodios/03-primera-persona/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, flotar, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, calendario, tarjetaParche, cursor, clicCursor, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)));
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;
const NARANJA = { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" };

// Teléfono del juego (dibujo propio)
const telefono = (id, { x, y, escala = 1 }) => `<div id="${id}" class="telefono" style="left:${x}px; top:${y}px; transform:scale(${escala})">
  <div class="tel-notch"></div>
  <div class="tel-apps">${["map", "camera", "message-circle", "phone", "music", "car", "settings", "globe", "wallet"].map((ic, j) =>
    `<i style="background:${["#22c55e", "#0ea5e9", "#a78bfa", "#22c55e", "#f97316", "#ef4444", "#64748b", "#38bdf8", "#facc15"][j]}">${icono(ic, { size: 50, color: "#fff", stroke: 2.4 })}</i>`).join("")}</div></div>`;
// Vista en primera persona: carretera, volante y manos
const vistaPrimera = (id, { x, y }) => `<div id="${id}" class="tarjeta vista" style="left:${x}px; top:${y}px">
<svg viewBox="0 0 860 700" width="860" height="700">
  <defs><linearGradient id="${id}-cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4fa3"/><stop offset=".55" stop-color="#ff8a3d"/><stop offset="1" stop-color="#5b2bff"/></linearGradient></defs>
  <rect width="860" height="700" rx="26" fill="url(#${id}-cielo)"/>
  <circle cx="430" cy="300" r="110" fill="rgba(255,236,160,.8)"/>
  <rect y="330" width="860" height="370" fill="#1a0b3d"/>
  <path d="M380 330 L480 330 L800 700 L60 700 Z" fill="#334155"/>
  <g id="${id}-lineas">${[0, 1, 2, 3].map((j) => `<rect x="${425 - j * 6}" y="${350 + j * 90}" width="${10 + j * 12}" height="${30 + j * 20}" fill="#facc15"/>`).join("")}</g>
  <path d="M0 560 Q430 470 860 560 L860 700 L0 700 Z" fill="#0b0d12"/>
  <g id="${id}-volante">
    <circle cx="430" cy="700" r="230" fill="none" stroke="#141821" stroke-width="44"/>
    <circle cx="430" cy="700" r="230" fill="none" stroke="#334155" stroke-width="30"/>
    <circle cx="230" cy="610" r="42" fill="#f2c7a5" stroke="#141821" stroke-width="6"/>
    <circle cx="630" cy="610" r="42" fill="#f2c7a5" stroke="#141821" stroke-width="6"/>
  </g>
</svg></div>`;

// ================================================================== GANCHO: no existe… pero lo activaron
{
  const [ox, oy] = O.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  <div id="g-menu" class="tarjeta menu">
    <div class="menu-cab">${icono("settings", { size: 52, color: "#fff" })} AJUSTES · CÁMARA</div>
    <div class="menu-fila sel">${icono("user", { size: 54, color: "#16a34a", stroke: 2.6 })} Tercera persona ${icono("check", { size: 54, color: "#16a34a", stroke: 3, cls: "der" })}</div>
    <div class="menu-fila" id="g-fila2">${icono("eye", { size: 54, color: "#9ca3af", stroke: 2.6 })} <span>Primera persona</span>
      <span class="der candados">${icono("lock", { size: 54, color: "#ef4444", stroke: 2.6, id: "g-lock" })}${icono("lock-open", { size: 54, color: "#16a34a", stroke: 2.6, id: "g-open" })}</span></div>
  </div>
  <div id="g-no" class="sello" style="left:250px; top:860px">NO EXISTE</div>
  <div id="g-idea" class="idea">${icono("lightbulb", { size: 130, color: "#facc15", stroke: 2.4 })}</div>
  ${personajeEn("g-pj", "pjA", 430, 990, 0.95, VERDE)}
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-menu", {opacity:1, scale:1.1}, {opacity:1, scale:1, duration:0.5, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  // «no tiene modo primera persona»
  add(`tl.to("#g-fila2", {backgroundColor:"#fee2e2", duration:0.2}, ${r3(P("no") - 0.05)});`);
  sacudir("#g-fila2", P("no"), { x: 14, veces: 5 });
  sello("#g-no", P("persona", 1) + 0.2, { rot: -7 });
  // «los jugadores encontraron la forma de activarlo»
  correr("pjA", "g-pj", P("jugadores") - 0.4, -520, 0.6);
  aparecer("#g-idea", P("encontraron") - 0.05, { desde: "y:60, scale:0", sonido: "notificacion" });
  pose("pjA", P("encontraron"), { bD: -150, aD: 20, cejas: -6, boca: BOCA.abierta });
  desaparecer("#g-no", P("activarlo") - 0.2);
  add(`tl.set("#g-lock", {opacity:0}, ${r3(P("activarlo"))}); tl.fromTo("#g-open", {opacity:0}, {opacity:1, duration:0.01}, ${r3(P("activarlo"))});`);
  add(`tl.to("#g-fila2", {backgroundColor:"#dcfce7", color:"#16a34a", duration:0.25}, ${r3(P("activarlo"))});`);
  latido("#g-fila2", P("activarlo"), 1.06);
  sfx("clic", P("activarlo"));
  vidaPersonaje("pjA", P("jugadores") + 0.3, P("primer") + 1, 7);
  flotar("#g-idea", P("encontraron") + 0.5, P("primer") + 1, { amp: 12, per: 2 });
}
M.camino();

// ================================================================== B1 · TRUCO 1: el teléfono
{
  const k = "b1", t = P("primer") - 0.12;
  M.bloque(k, `
  ${telefono("b1-tel", { x: 110, y: 580 })}
  ${personajeEn("b1-pj", "pjB", 640, 650, 0.95, NARANJA, true)}
  <div id="b1-camara" class="cam-icono">${icono("video", { size: 110, color: "#0b0d12", stroke: 2.6 })}</div>
  <div id="b1-timing" class="timing"><div class="t-zona"></div><div class="t-marca" id="b1-marca"></div><span>EL MOMENTO JUSTO</span></div>
  <div id="b1-sello" class="sello verde" style="left:150px; top:1000px">¡ATASCADA!<small>en sus ojos</small></div>`);
  M.llegarBloque(0, t, "TRUCO 1: EL MÓVIL", t + 0.6);
  aparecer("#b1-tel", P("teléfono") - 0.15, { desde: "y:120, rotation:-10" });
  aparecer("#b1-pj", P("sacabas") - 0.2, { desde: "x:300", sonido: "whoosh" });
  aparecer("#b1-timing", P("momento") - 0.3, { desde: "y:40" });
  add(`tl.fromTo("#b1-marca", {x:0}, {x:540, duration:${r3(P("justo") + 0.1 - P("momento") + 0.2)}, ease:"none"}, ${r3(P("momento") - 0.2)});`);
  add(`tl.to("#b1-timing .t-zona", {backgroundColor:"#22c55e", scaleY:1.3, duration:0.12, yoyo:true, repeat:1}, ${r3(P("justo") + 0.1)});`);
  sfx("clic", P("justo") + 0.1);
  // la cámara vuela y se mete en los ojos del personaje
  aparecer("#b1-camara", P("cámara") - 0.1, { desde: "scale:0" });
  add(`tl.to("#b1-camara", {x:${400}, y:${210}, scale:0.15, opacity:0, duration:0.55, ease:"power3.in"}, ${r3(P("atascada") - 0.1)});`);
  sfx("whoosh", P("atascada") - 0.1);
  add(`tl.to("#pjB-ojos", {scale:1.35, svgOrigin:"110 110", duration:0.15, yoyo:true, repeat:3}, ${r3(P("ojos") - 0.1)});`);
  pose("pjB", P("ojos"), { cejas: -8, boca: BOCA.oh, bI: 120, aI: -40 });
  sello("#b1-sello", P("personaje") + 0.1, { rot: -6 });
  vidaPersonaje("pjB", P("sacabas"), P("rockstar") + 1, 3);
  flotar("#b1-tel", P("teléfono") + 0.4, P("rockstar") + 1, { amp: 8, per: 2.6, rot: 1.5 });
  M.alejarBloque(0, P("rockstar") - 0.7);
}

// ================================================================== B2 · EL PARCHE… y en un día, otro truco
{
  const k = "b2", t = P("rockstar") - 0.12;
  M.bloque(k, `
  ${tarjetaParche("b2-parche", "Actualización", "30 de noviembre", { x: 90, y: 580 })}
  <div id="b2-tachado" class="tachado">${icono("smartphone", { size: 130, color: "#0b0d12", stroke: 2.4 })}<i></i></div>
  <div id="b2-reloj" class="reloj"><svg width="260" height="260" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" stroke="rgba(255,255,255,.15)" stroke-width="14" fill="none"/>
    <circle id="b2-aro" cx="75" cy="75" r="62" stroke="#22c55e" stroke-width="14" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" transform="rotate(-90 75 75)"/></svg><span>1 DÍA</span></div>
  <div id="b2-nuevo" class="notif verde" style="top:1200px">${icono("lightbulb", { size: 70, color: "#04130a", stroke: 2.6 })}<div>¡NUEVO TRUCO!</div></div>`);
  M.llegarBloque(1, t, "EL PARCHE", t + 0.6);
  aparecer("#b2-parche", P("arregló") - 0.2, { desde: "y:80" });
  add(`tl.to("#b2-parche-prog", {scaleX:1, duration:0.9, ease:"power1.inOut"}, ${r3(P("arregló"))});`);
  aparecer("#b2-tachado", P("actualización") - 0.1, { desde: "scale:0.3" });
  add(`tl.fromTo("#b2-tachado i", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:0.25, ease:"power3.out"}, ${r3(P(["treinta", "30"]))});`);
  sfx("golpe", P(["treinta", "30"]));
  aparecer("#b2-reloj", P("cuestión") - 0.1, { desde: "scale:0" });
  add(`tl.to("#b2-aro", {strokeDashoffset:0, duration:${r3(P("apareció") - P("cuestión"))}, ease:"none"}, ${r3(P("cuestión"))});`);
  aparecer("#b2-nuevo", P("apareció") - 0.05, { desde: "y:-200", ease: "bounce.out", sonido: "notificacion" });
  flotar("#b2-reloj", P("apareció") + 0.4, P("garaje") + 1, { amp: 8, per: 2.2 });
  M.alejarBloque(1, P("este") - 0.6);
}

// ================================================================== B3 · TRUCO 2: el garaje
{
  const k = "b3", t = P("este") - 0.12;
  const pasos = ["Aparca", "Súbete al otro", "Saca el móvil", "Sal conduciendo"];
  M.bloque(k, `
  <div class="garaje" id="b3-garaje">
    <svg class="garaje-techo" viewBox="0 0 900 140" width="900" height="140"><path d="M20 130 L450 20 L880 130 Z" fill="#334155" stroke="#0b0d12" stroke-width="10" stroke-linejoin="round"/></svg>
    <div class="garaje-cuerpo"><div class="garaje-puerta" id="b3-puerta">${Array.from({ length: 6 }, () => "<i></i>").join("")}</div></div>
  </div>
  <div id="b3-coche1" class="coche">${icono("car", { size: 200, color: "#38bdf8", stroke: 2.2 })}</div>
  <div id="b3-coche2" class="coche">${icono("car", { size: 200, color: "#22c55e", stroke: 2.2 })}</div>
  <div id="b3-mini" class="mini-pj">${icono("user", { size: 90, color: "#facc15", stroke: 3 })}</div>
  <div id="b3-tel" class="mini-tel">${icono("smartphone", { size: 80, color: "#fff", stroke: 2.6 })}</div>
  <div class="pasos">${pasos.map((p, j) => `<div class="paso" id="b3-p${j}"><b>${j + 1}</b>${p}</div>`).join("")}</div>`);
  M.llegarBloque(2, t, "TRUCO 2: EL GARAJE", P("garaje") - 0.1);
  aparecer("#b3-garaje", P("garaje") - 0.1, { desde: "y:80" });
  add(`tl.to("#b3-puerta", {scaleY:0.08, transformOrigin:"50% 0", duration:0.4, ease:"power2.inOut"}, ${r3(P("garaje") + 0.3)});`);
  add(`tl.set("#b3-coche2", {opacity:1}, ${r3(P("garaje") + 0.5)});`);
  // 1 · aparcas un coche
  add(`tl.fromTo("#b3-coche1", {opacity:1, x:-700}, {x:0, duration:0.6, ease:"power2.out"}, ${r3(P("aparcas") - 0.1)});`);
  sfx("whoosh", P("aparcas") - 0.1);
  // 2 · te subes al que ya está dentro
  add(`tl.fromTo("#b3-mini", {opacity:0, x:-120, y:0}, {opacity:1, x:0, duration:0.3}, ${r3(P("subes") - 0.15)});`);
  add(`tl.to("#b3-mini", {x:330, y:-60, duration:0.45, ease:"power2.inOut"}, ${r3(P("subes") + 0.2)});`);
  add(`tl.to("#b3-mini", {y:40, scale:0.3, opacity:0, duration:0.25, ease:"power2.in"}, ${r3(P("dentro") - 0.05)});`);
  latido("#b3-coche2", P("dentro") + 0.2, 1.08);
  // 3 · sacas el teléfono
  aparecer("#b3-tel", P("sacas") + 0.05, { desde: "y:60, scale:0" });
  // 4 · sales conduciendo
  add(`tl.to("#b3-tel", {opacity:0, duration:0.2}, ${r3(P("conduciendo") - 0.1)});`);
  add(`tl.to("#b3-coche2", {x:700, opacity:0, duration:0.7, ease:"power2.in"}, ${r3(P("conduciendo") - 0.1)});`);
  sfx("subida", P("conduciendo") - 0.2);
  [P("aparcas"), P("subes"), P("sacas"), P("sales")].forEach((tp, j) => {
    aparecer(`#b3-p${j}`, tp - 0.05, { desde: "x:-40", sonido: null });
    add(`tl.to("#b3-p${j} b", {backgroundColor:"#22c55e", duration:0.2}, ${r3(tp)});`);
  });
  M.alejarBloque(2, P("cambiar") - 0.7);
}

// ================================================================== B4 · ¡PRIMERA PERSONA!
{
  const k = "b4", t = P("cambiar") - 0.15;
  M.bloque(k, `
  ${vistaPrimera("b4-vista", { x: 90, y: 580 })}
  <div id="b4-cambio" class="chip oscuro" style="left:250px; top:1310px">${icono("arrow-left-right", { size: 50, color: "#fff" })} cambio de coche</div>
  <div id="b4-ok" class="sello verde" style="left:200px; top:820px">1ª PERSONA</div>`);
  M.llegarBloque(3, t, "PRIMERA PERSONA", t + 0.6);
  aparecer("#b4-cambio", P("coche", 2) - 0.1, { desde: "y:40" });
  aparecer("#b4-vista", P("cámara", 2) - 0.1, { desde: "scale:1.3", ease: "expo.out", sonido: "whoosh" });
  add(`tl.fromTo("#b4-vista-lineas", {y:0}, {y:90, duration:0.3, ease:"none", repeat:${Math.max(1, Math.floor((P("eso") - P("cámara", 2)) / 0.3))}}, ${r3(P("cámara", 2))});`);
  add(`tl.fromTo("#b4-vista-volante", {rotation:-6, svgOrigin:"430 700"}, {rotation:6, svgOrigin:"430 700", duration:0.6, ease:"sine.inOut", yoyo:true, repeat:3}, ${r3(P("cámara", 2) + 0.2)});`);
  sello("#b4-ok", P("persona", 2) + 0.1, { rot: -6, sonido: "impacto" });
  M.alejarBloque(3, P("eso") - 0.6);
}

// ================================================================== B5 · OJO: difícil volver atrás
{
  const k = "b5", t = P("eso") - 0.15;
  M.bloque(k, `
  <div id="b5-boton" class="deshacer">${icono("undo-2", { size: 170, color: "#0b0d12", stroke: 2.8 })}<span>VOLVER</span></div>
  ${cursor("b5-cursor", { x: 520, y: 900 })}
  <div id="b5-error" class="notif" style="top:1150px">${icono("triangle-alert", { size: 70, color: "#fff", stroke: 2.6 })}<div>DIFÍCIL VOLVER ATRÁS</div></div>
  ${personajeEn("b5-pj", "pjC", 790, 1000, 0.7, VERDE, true)}`);
  M.llegarBloque(4, t, "OJO", t + 0.6, { insignia: "!", colorInsignia: "#facc15", color: "#facc15" });
  aparecer("#b5-boton", P("activado") - 0.2, { desde: "scale:0.3" });
  correr("pjC", "b5-pj", P("activado") - 0.3, 500, 0.6);
  clicCursor("b5-cursor", P("difícil"));
  add(`tl.to("#b5-cursor", {opacity:1, duration:0.01}, ${r3(P("difícil") + 0.45)}); tl.to("#b5-cursor", {scale:0.85, duration:0.07, yoyo:true, repeat:1}, ${r3(P("volver"))}); tl.to("#b5-cursor", {opacity:0, duration:0.3}, ${r3(P("atrás") + 0.4)});`);
  sfx("clic", P("volver"));
  sacudir("#b5-boton", P("volver") + 0.05, { x: 16, veces: 7 });
  add(`tl.to("#b5-boton", {backgroundColor:"#fecaca", duration:0.15}, ${r3(P("volver") + 0.05)});`);
  aparecer("#b5-error", P("atrás") - 0.1, { desde: "y:-200", ease: "bounce.out", sonido: "golpe" });
  pose("pjC", P("atrás"), { bI: 140, bD: -140, aI: -100, aD: 100, cejas: -8, boca: BOCA.oh, dur: 0.2 });
  vidaPersonaje("pjC", P("activado") + 0.4, FIN, 5);
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿quieres"), frase: "¡Que lo pongan ya!" });

M.escribir({
  clave: ["gta", "6", "primera", "persona", "jugadores", "activarlo", "truco", "teléfono", "justo", "cámara", "atascada", "ojos", "rockstar", "arregló",
    "treinta", "30", "noviembre", "día", "otro", "garaje", "aparcas", "subes", "sacas", "conduciendo", "cambiar", "oficial"],
  rojas: ["no", "difícil"],
  css: `
.menu { left:90px; top:450px; width:900px; height:400px; overflow:hidden; }
.menu-cab { height:100px; background:#0b0d12; color:#fff; display:flex; align-items:center; gap:18px; padding:0 34px; font-size:50px; font-weight:900; }
.menu-fila { position:relative; height:140px; display:flex; align-items:center; gap:22px; padding:0 34px; font-size:56px; font-weight:900; border-top:3px solid #e5e7eb; color:#9ca3af; }
.menu-fila.sel { color:#0b0d12; background:#f0fdf4; }
.menu-fila .der { position:absolute; right:34px; }
.candados { width:54px; height:54px; } .candados svg { position:absolute; left:0; top:0; }
#g-open { opacity:0; }
.idea { position:absolute; left:470px; top:880px; opacity:0; filter:drop-shadow(0 0 30px rgba(250,204,21,.8)); z-index:4; }
.telefono { position:absolute; width:380px; height:700px; border-radius:56px; background:#0b0d12; border:14px solid #e5e7eb; opacity:0; transform-origin:50% 50%; box-shadow:0 30px 60px rgba(0,0,0,.5); }
.tel-notch { width:130px; height:28px; border-radius:14px; background:#e5e7eb; margin:20px auto 40px; }
.tel-apps { display:grid; grid-template-columns:repeat(3, 90px); gap:24px; justify-content:center; }
.tel-apps i { width:90px; height:90px; border-radius:24px; display:flex; align-items:center; justify-content:center; }
.cam-icono { position:absolute; left:250px; top:440px; width:180px; height:180px; border-radius:50%; background:#facc15; display:flex; align-items:center; justify-content:center; opacity:0; z-index:6; }
.timing { position:absolute; left:90px; top:1310px; width:900px; height:90px; border-radius:45px; background:#1f2937; opacity:0; }
.timing span { position:absolute; left:0; right:0; top:110px; text-align:center; font-size:46px; font-weight:900; }
.t-zona { position:absolute; left:560px; top:0; width:140px; height:90px; background:rgba(34,197,94,.5); }
.t-marca { position:absolute; left:70px; top:-15px; width:24px; height:120px; border-radius:12px; background:#fff; }
.tachado { position:absolute; left:400px; top:950px; width:280px; height:280px; border-radius:50%; background:#fff; display:flex; align-items:center; justify-content:center; opacity:0; }
.tachado i { position:absolute; left:20px; right:20px; top:130px; height:22px; border-radius:11px; background:#ef4444; transform:rotate(-40deg) scaleX(0); }
.reloj { position:absolute; left:110px; top:920px; width:260px; height:260px; opacity:0; }
.reloj span { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size:50px; font-weight:900; }
.tachado { left:640px; }
.garaje { position:absolute; left:90px; top:560px; width:900px; height:640px; opacity:0; }
.garaje-techo { position:absolute; left:0; top:0; }
.garaje-cuerpo { position:absolute; left:40px; right:40px; top:130px; bottom:0; background:#1f2937; border:10px solid #0b0d12; border-top:none; }
.garaje-puerta { position:absolute; left:40px; right:40px; top:30px; bottom:0; background:#cbd5e1; display:flex; flex-direction:column; justify-content:space-evenly; z-index:3; }
.garaje-puerta i { display:block; height:10px; background:#94a3b8; margin:0 20px; }
.coche { position:absolute; top:880px; opacity:0; filter:drop-shadow(0 10px 10px rgba(0,0,0,.5)); }
#b3-coche1 { left:170px; } #b3-coche2 { left:600px; }
.mini-pj { position:absolute; left:300px; top:830px; opacity:0; z-index:5; }
.mini-tel { position:absolute; left:660px; top:740px; width:120px; height:120px; border-radius:30px; background:#0b0d12; display:flex; align-items:center; justify-content:center; opacity:0; z-index:5; }
.pasos { position:absolute; left:90px; top:1240px; width:900px; display:grid; grid-template-columns:1fr 1fr; gap:20px; }
.paso { height:110px; border-radius:24px; background:#fff; color:#0b0d12; display:flex; align-items:center; gap:16px; padding:0 22px; font-size:46px; font-weight:900; opacity:0; white-space:nowrap; letter-spacing:-1px; }
.paso b { flex:none; width:64px; height:64px; border-radius:50%; background:#9ca3af; color:#04130a; display:flex; align-items:center; justify-content:center; }
.vista { left:90px; top:580px; width:900px; height:740px; padding:20px; opacity:0; overflow:hidden; }
.deshacer { position:absolute; left:250px; top:600px; width:400px; height:400px; border-radius:50%; background:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:10px; font-size:56px; font-weight:900; color:#0b0d12; opacity:0; }
`,
});
