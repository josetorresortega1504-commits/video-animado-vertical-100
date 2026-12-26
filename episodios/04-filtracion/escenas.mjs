// Episodio 4 · La filtración de GTA 6 en 2022
// Uso: node episodios/04-filtracion/escenas.mjs [--sin-subtitulos] [--hasta N]
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as M from "../../scripts/motor.mjs";
const { P, add, html, sfx, r3, icono, aparecer, desaparecer, flotar, sello, latido, sacudir, personajeEn, correr, pose, saltar,
  vidaPersonaje, girarRodillo, rodillo, cajaJuego, BOCA, VERDE } = M;

M.iniciar(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { Lapsus$: "Lapsus", "Lapsus.": "Lapsus", Yera: ["Y", "era"] } });
const FIN = M.FIN;
M.disenar(5);
const O = M.ORIGEN;

// ================================================================== GANCHO: septiembre de 2022, 90 vídeos filtrados
{
  const [ox, oy] = O.gancho;
  const tiles = Array.from({ length: 9 }, (_, j) => `<div class="mini-vid" id="g-v${j}"><div class="mv-sol"></div><div class="mv-mar"></div>${icono("play", { size: 54, color: "#fff", stroke: 2.6 })}</div>`).join("");
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  <div id="g-cal" class="tarjeta calendario" style="left:90px; top:450px; width:420px; height:330px"><div class="cal-cabeza">${icono("calendar", { size: 40, color: "#fff" })} SEPTIEMBRE</div><div class="cal-num" style="font-size:140px; line-height:1.6">2022</div></div>
  <div id="g-cont" class="contador-g"><span class="rod">${rodillo("g-rod", "90", 210)}</span><small>VÍDEOS</small></div>
  <div class="mosaico">${tiles}</div>
  <div id="g-sello" class="sello" style="left:230px; top:1080px">FILTRADOS</div>
</div>`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#g-cal", {opacity:1, scale:1.15, rotation:-4}, {opacity:1, scale:1, rotation:0, duration:0.5, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  latido("#g-cal", P(["2022", "veintidós"]) - 0.1, 1.08);
  // «Aparecen en internet noventa vídeos»: el mosaico se llena muy rápido y el contador gira
  const tAp = P("aparecen");
  Array.from({ length: 9 }).forEach((_, j) => aparecer(`#g-v${j}`, tAp + j * 0.12, { desde: "scale:0", sonido: j % 3 ? null : "pop" }));
  aparecer("#g-cont", P(["noventa", "90"]) - 0.3, { desde: "y:40", sonido: null });
  girarRodillo("g-rod", "90", P(["noventa", "90"]) - 0.3, 0.8);
  // «que nadie debía ver»: sello rojo
  sello("#g-sello", P("nadie") + 0.15, { rot: -8, sonido: "impacto" });
  M.temblor(P("nadie") + 0.18, { amp: 14, veces: 5 });
  flotar("#g-cal", 1.5, P("era") + 1, { amp: 8, per: 2.8, rot: 1.2 });
}
M.camino();

// ================================================================== B1 · LO QUE SE VIO
{
  const k = "b1", t = P("era") - 0.12;
  M.bloque(k, `
  <div id="b1-dev" class="tarjeta desarrollo"><b>DESARROLLO</b><div class="dev-barra"><i id="b1-fill"></i></div><span>VERSIÓN TEMPRANA</span></div>
  ${personajeEn("b1-jason", "pjJ", 90, 860, 0.72, { camiseta: "#475569", pantalon: "#1f2937", pelo: "#111827" })}
  ${personajeEn("b1-lucia", "pjL", 300, 860, 0.72, { camiseta: "#ec4899", pantalon: "#1e3a8a", pelo: "#111827", melena: true })}
  <div id="b1-tj" class="nombre" style="left:105px">Jason</div>
  <div id="b1-tl" class="nombre" style="left:325px">Lucía</div>
  <div id="b1-vice" class="tarjeta vice"><div class="vice-cielo"><div class="vice-sol"></div>${icono("tree-palm", { size: 130, color: "#1a0b3d", stroke: 2.2 })}</div><b>Vice City</b></div>
  <div id="b1-atraco" class="chip rojo" style="left:600px; top:1180px">${icono("siren", { size: 50, color: "#fff" })} ATRACO</div>`);
  M.llegarBloque(0, t, "LO QUE SE VIO", t + 0.6);
  aparecer("#b1-dev", P("versión") - 0.1, { desde: "y:60" });
  add(`tl.fromTo("#b1-fill", {scaleX:0}, {scaleX:0.18, transformOrigin:"0 50%", duration:0.6, ease:"power2.out"}, ${r3(P("temprana") - 0.1)});`);
  latido("#b1-dev span", P("temprana") + 0.1, 1.1);
  correr("pjJ", "b1-jason", P("jason") - 0.5, -500, 0.55);
  aparecer("#b1-tj", P("jason"), { desde: "y:30", sonido: null });
  correr("pjL", "b1-lucia", P("lucía") - 0.45, -600, 0.55);
  aparecer("#b1-tl", P("lucía"), { desde: "y:30", sonido: null });
  aparecer("#b1-vice", P("vice") - 0.1, { desde: "x:100, rotation:6" });
  aparecer("#b1-atraco", P("atraco") - 0.1, { desde: "scale:2, rotation:-10", ease: "back.out(1.6)", sonido: "notificacion" });
  sacudir("#b1-atraco", P("atraco") + 0.3, { x: 8, veces: 5 });
  pose("pjJ", P("atraco"), { bD: -70, cejas: -5 });
  pose("pjL", P("atraco"), { bI: 70, cejas: -5 });
  vidaPersonaje("pjJ", P("jason") + 0.2, P("hacker") + 1, 3);
  vidaPersonaje("pjL", P("lucía") + 0.2, P("hacker") + 1, 4);
  M.alejarBloque(0, P("hacker") - 0.75);
}

// ================================================================== B2 · EL HACKEO: el chat interno y la amenaza
{
  const k = "b2", t = P("hacker") - 0.25;
  const msgs = [[420, "#0ea5e9"], [560, "#a78bfa"], [360, "#f97316"]];
  M.bloque(k, `
  <div id="b2-chat" class="tarjeta chat">
    <div class="chat-cab">${icono("hash", { size: 50, color: "#fff" })} chat interno de Rockstar</div>
    ${msgs.map(([w, c], j) => `<div class="msg" id="b2-m${j}"><i style="background:${c}"></i><div><b style="width:${w * 0.4}px"></b><span style="width:${w}px"></span></div></div>`).join("")}
    <div class="msg intruso" id="b2-intruso"><i>${icono("venetian-mask", { size: 52, color: "#fff", stroke: 2.4 })}</i><div><em>HACKER</em><span style="width:440px"></span></div></div>
  </div>
  <div id="b2-codigo" class="tarjeta codigo">${icono("code-xml", { size: 80, color: "#22c55e", stroke: 2.6 })}<div>${[480, 360, 520, 300].map((w) => `<i style="width:${w}px"></i>`).join("")}</div></div>
  <div id="b2-amenaza" class="notif" style="top:1300px">${icono("triangle-alert", { size: 66, color: "#fff", stroke: 2.6 })}<div>AMENAZA<small>publicar el código</small></div></div>`);
  M.llegarBloque(1, t, "EL HACKEO", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b2-chat", P("colado") - 0.2, { desde: "y:80" });
  msgs.forEach((_, j) => aparecer(`#b2-m${j}`, P("colado") + j * 0.15, { desde: "x:-40", sonido: null }));
  // el intruso entra en el chat
  aparecer("#b2-intruso", P("slack", 1) - 0.05, { desde: "x:-80", sonido: "notificacion" });
  add(`tl.to("#b2-intruso", {backgroundColor:"#fee2e2", duration:0.2, yoyo:true, repeat:3}, ${r3(P("slack", 1) + 0.3)});`);
  latido("#b2-chat .chat-cab", P("interno"), 1.04);
  // «amenazó con publicar el código del juego»
  aparecer("#b2-codigo", P("amenazó") - 0.05, { desde: "scale:0.4" });
  add(`tl.fromTo("#b2-codigo div i", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:0.25, stagger:0.08}, ${r3(P("publicar") - 0.1)});`);
  aparecer("#b2-amenaza", P("código") - 0.05, { desde: "y:-200", ease: "bounce.out", sonido: "golpe" });
  M.alejarBloque(1, P("loco") - 0.75);
}

// ================================================================== B3 · ¿DESDE DÓNDE? Un hotel, una tele, un móvil y un Fire Stick
{
  const k = "b3", t = P("loco") - 0.45;
  M.bloque(k, `
  <div id="b3-letrero" class="letrero">${icono("hotel", { size: 70, color: "#f472b6", stroke: 2.4 })} HOTEL</div>
  <div id="b3-cama" class="cama"><i class="almohada"></i><i class="manta"></i></div>
  <div id="b3-tele" class="tele"><div class="tele-pant" id="b3-pant"></div><div class="tele-pie"></div></div>
  <div id="b3-stick" class="stick"><span>Fire Stick</span></div>
  <div id="b3-movil" class="movil-mini">${icono("smartphone", { size: 120, color: "#0b0d12", stroke: 2.2 })}</div>
  <div id="b3-teclas" class="chip oscuro" style="left:110px; top:1370px">tele</div>
  <div id="b3-teclas2" class="chip oscuro" style="left:330px; top:1370px">móvil</div>
  <div id="b3-teclas3" class="chip oscuro" style="left:580px; top:1370px">Fire Stick</div>`);
  M.llegarBloque(2, t, "¿DESDE DÓNDE?", t + 0.6, { insignia: "?", colorInsignia: "#facc15", color: "#facc15" });
  aparecer("#b3-letrero", P("habitación") - 0.1, { desde: "y:-60", sonido: "notificacion" });
  add(`tl.to("#b3-letrero", {opacity:0.55, duration:0.06, yoyo:true, repeat:5}, ${r3(P("hotel") + 0.1)});`);
  aparecer("#b3-cama", P("hotel") - 0.1, { desde: "y:80" });
  aparecer("#b3-tele", P("tele") - 0.1, { desde: "scale:0.3" });
  aparecer("#b3-teclas", P("tele"), { desde: "y:30", sonido: null });
  aparecer("#b3-movil", P("móvil") - 0.1, { desde: "y:60, rotation:-20" });
  aparecer("#b3-teclas2", P("móvil"), { desde: "y:30", sonido: null });
  const tFS = P(["fire", "firestick"]);
  add(`tl.fromTo("#b3-stick", {opacity:0, x:120}, {opacity:1, x:0, duration:0.35, ease:"back.out(1.8)"}, ${r3(tFS - 0.15)});`);
  sfx("clic", tFS + 0.2);
  aparecer("#b3-teclas3", tFS, { desde: "y:30", sonido: null });
  // la tele se enciende con código verde
  add(`tl.to("#b3-pant", {backgroundColor:"#052e16", boxShadow:"inset 0 0 60px #22c55e", duration:0.25}, ${r3(tFS + 0.25)});`);
  M.alejarBloque(2, P("chaval") - 0.6);
}

// ================================================================== B4 · EL HACKER: 17 años, grupo Lapsus
{
  const k = "b4", t = P("chaval") - 0.35;
  M.bloque(k, `
  <div id="b4-ficha" class="tarjeta ficha">
    <div class="ficha-cab">${icono("id-card", { size: 56, color: "#fff" })} FICHA</div>
    <div class="ficha-cuerpo"><div class="ficha-foto">${icono("user", { size: 160, color: "#94a3b8", stroke: 2 })}<i>?</i></div>
      <div class="ficha-datos"><span>EDAD</span><b id="b4-edad"><span class="rod">${rodillo("b4-rod", "17", 130)}</span> AÑOS</b><span>GRUPO</span><b id="b4-grupo" class="rojo">LAPSUS$</b></div></div>
  </div>`);
  M.llegarBloque(3, t, "EL HACKER", t + 0.6, { colorInsignia: "#ef4444" });
  aparecer("#b4-ficha", P("chaval") + 0.1, { desde: "y:80, rotation:4" });
  const tE = P(["diecisiete", "17"]);
  girarRodillo("b4-rod", "17", tE - 0.3, 0.8);
  latido("#b4-edad", tE + 0.4, 1.12);
  aparecer("#b4-grupo", P("grupo") + 0.1, { desde: "scale:2.2, rotation:-12", ease: "power4.in", sonido: "golpe" });
  flotar("#b4-ficha", P("grupo") + 0.6, P("costó") + 1, { amp: 6, per: 2.6 });
  M.alejarBloque(3, P("costó") - 0.85);
}

// ================================================================== B5 · EL COSTE… y aun así, récords
{
  const k = "b5", t = P("costó") - 0.5;
  M.bloque(k, `
  <div id="b5-cifra" class="grande-num" style="top:570px; font-size:124px; color:#ef4444; line-height:1">$${rodillo("b5-rod", "5.000.000", 124)}</div>
  <div id="b5-txt" class="grande-num" style="top:730px; font-size:50px; color:#fca5a5">COSTE PARA ROCKSTAR</div>
  ${cajaJuego("b5-caja", { x: 140, y: 880, escala: 0.9 })}
  <div id="b5-trofeo" class="trofeo">${icono("trophy", { size: 150, color: "#0b0d12", stroke: 2.4 })}</div>
  <div id="b5-rec" class="sello verde" style="left:470px; top:1260px">RÉCORDS</div>`);
  M.llegarBloque(4, t, "EL COSTE", t + 0.6, { insignia: "$", colorInsignia: "#ef4444" });
  const tC = P(["cinco", "5"]);
  aparecer("#b5-cifra", tC - 0.35, { desde: "y:40", sonido: null });
  girarRodillo("b5-rod", "5.000.000", tC - 0.35, 1.0);
  aparecer("#b5-txt", P("dólares") - 0.1, { desde: "y:30" });
  sacudir("#b5-cifra", P("dólares") + 0.2, { x: 10, veces: 5 });
  // «Aun así, el juego salió, y batió todos los récords»
  aparecer("#b5-caja", P("salió") - 0.15, { desde: "y:120, rotation:10", ease: "back.out(1.7)" });
  aparecer("#b5-trofeo", P("batió") - 0.05, { desde: "scale:0, rotation:-180", ease: "back.out(2)", sonido: "monedas" });
  sello("#b5-rec", P("récords") + 0.15, { rot: -6, sonido: "impacto" });
  flotar("#b5-trofeo", P("batió") + 0.5, FIN, { amp: 10, per: 2.2 });
}

// ================================================================== FINAL
M.finalComun({ tPregunta: P("¿tú"), frase: "¡Sí, los vi todos!" });

M.escribir({
  clave: ["septiembre", "2022", "veintidós", "internet", "noventa", "90", "gta", "6", "temprana", "jason", "lucía", "vice", "city", "atraco",
    "slack", "rockstar", "chat", "interno", "hotel", "tele", "móvil", "fire", "stick", "amazon", "diecisiete", "17", "lapsus", "salió", "récords"],
  rojas: ["nadie", "hacker", "amenazó", "código", "loco", "cinco", "5", "millones", "dólares", "costó"],
  css: `
.contador-g { position:absolute; left:540px; top:440px; width:460px; display:flex; flex-direction:column; align-items:center; font-size:210px; font-weight:900; color:#ef4444; opacity:0; line-height:1; }
.contador-g .rod { display:inline-flex; }
.contador-g small { font-size:60px; color:#fff; margin-top:6px; }
.mosaico { position:absolute; left:90px; top:850px; width:900px; display:grid; grid-template-columns:repeat(3, 280px); gap:30px; }
.mini-vid { position:relative; height:170px; border-radius:20px; overflow:hidden; background:linear-gradient(180deg,#ff4fa3,#ff8a3d 60%,#3b1d8f); opacity:0; display:flex; align-items:center; justify-content:center; border:5px solid #fff; }
.mv-sol { position:absolute; left:50%; top:70px; width:80px; height:80px; margin-left:-40px; border-radius:50%; background:rgba(255,236,160,.8); }
.mv-mar { position:absolute; left:0; right:0; bottom:0; height:50px; background:#1a0b3d; }
.mini-vid svg { position:relative; background:rgba(0,0,0,.5); border-radius:50%; padding:12px; box-sizing:content-box; }
.desarrollo { left:90px; top:570px; width:900px; height:230px; padding:26px 34px; opacity:0; }
.desarrollo b { font-size:46px; font-weight:900; }
.dev-barra { margin-top:16px; height:40px; border-radius:20px; background:#e5e7eb; overflow:hidden; }
.dev-barra i { display:block; width:100%; height:100%; background:#f97316; transform-origin:0 50%; transform:scaleX(0); }
.desarrollo span { display:inline-block; margin-top:16px; font-size:46px; font-weight:900; color:#f97316; }
.nombre { position:absolute; top:1360px; width:180px; height:76px; border-radius:20px; background:#fff; color:#0b0d12; font-size:46px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; }
.vice { left:600px; top:860px; width:380px; height:290px; padding:14px; opacity:0; text-align:center; }
.vice-cielo { position:relative; height:200px; border-radius:20px; overflow:hidden; background:linear-gradient(180deg,#ff4fa3,#ff8a3d 70%,#5b2bff); display:flex; align-items:flex-end; justify-content:center; }
.vice-sol { position:absolute; left:50%; top:60px; width:120px; height:120px; margin-left:-60px; border-radius:50%; background:rgba(255,236,160,.85); }
.vice-cielo svg { position:relative; }
.vice b { display:block; font-size:50px; font-weight:900; margin-top:10px; }
.chat { left:90px; top:560px; width:900px; height:620px; overflow:hidden; opacity:0; }
.chat-cab { height:100px; background:#1e293b; color:#fff; display:flex; align-items:center; gap:14px; padding:0 30px; font-size:48px; font-weight:900; }
.msg { display:flex; gap:20px; padding:20px 30px; align-items:center; opacity:0; }
.msg > i { flex:none; width:84px; height:84px; border-radius:20px; display:flex; align-items:center; justify-content:center; }
.msg b { display:block; height:24px; border-radius:12px; background:#0b0d12; margin-bottom:12px; }
.msg span { display:block; height:22px; border-radius:11px; background:#d1d5db; }
.msg.intruso > i { background:#ef4444; }
.msg.intruso em { display:block; font-style:normal; font-size:46px; font-weight:900; color:#ef4444; margin-bottom:8px; }
.codigo { left:90px; top:1000px; width:600px; height:260px; background:#0b0d12; border:4px solid #22c55e; display:flex; align-items:center; gap:20px; padding:30px; opacity:0; z-index:4; }
.codigo div { display:flex; flex-direction:column; gap:18px; }
.codigo div i { display:block; height:20px; border-radius:10px; background:#22c55e; opacity:.8; }
.letrero { position:absolute; left:250px; top:560px; width:580px; height:130px; border-radius:30px; border:6px solid #f472b6; color:#f472b6; display:flex; align-items:center; justify-content:center; gap:20px; font-size:90px; font-weight:900; opacity:0; text-shadow:0 0 30px #f472b6; box-shadow:0 0 40px rgba(244,114,182,.5); }
.cama { position:absolute; left:90px; top:1050px; width:520px; height:250px; opacity:0; }
.cama .almohada { position:absolute; left:20px; top:0; width:160px; height:80px; border-radius:30px; background:#f1f5f9; }
.cama .manta { position:absolute; left:0; right:0; top:60px; bottom:0; border-radius:30px; background:#6366f1; border-bottom:30px solid #4338ca; }
.tele { position:absolute; left:640px; top:760px; width:350px; height:300px; opacity:0; }
.tele-pant { position:absolute; left:0; right:0; top:0; height:230px; border-radius:20px; background:#1f2937; border:12px solid #0b0d12; }
.tele-pie { position:absolute; left:140px; top:230px; width:70px; height:60px; background:#0b0d12; }
.stick { position:absolute; left:820px; top:1000px; width:120px; height:46px; border-radius:12px; background:#0b0d12; border:4px solid #f97316; opacity:0; z-index:4; }
.stick span { display:none; }
.movil-mini { position:absolute; left:640px; top:1120px; width:170px; height:170px; border-radius:40px; background:#fff; display:flex; align-items:center; justify-content:center; opacity:0; }
.ficha { left:90px; top:580px; width:900px; height:640px; overflow:hidden; opacity:0; }
.ficha-cab { height:110px; background:#ef4444; color:#fff; display:flex; align-items:center; gap:18px; padding:0 34px; font-size:56px; font-weight:900; }
.ficha-cuerpo { display:flex; gap:40px; padding:40px; }
.ficha-foto { position:relative; flex:none; width:300px; height:380px; border-radius:24px; background:#1f2937; display:flex; align-items:center; justify-content:center; }
.ficha-foto i { position:absolute; font-style:normal; font-size:140px; font-weight:900; color:#facc15; right:20px; top:0; }
.ficha-datos { display:flex; flex-direction:column; gap:6px; }
.ficha-datos > span { font-size:46px; color:#6b7280; font-weight:800; }
.ficha-datos b { font-size:110px; font-weight:900; line-height:1.1; display:inline-flex; align-items:center; gap:14px; }
.ficha-datos b .rod { display:inline-flex; }
.ficha-datos b.rojo { color:#ef4444; font-size:96px; opacity:0; }
.trofeo { position:absolute; left:560px; top:900px; width:260px; height:260px; border-radius:50%; background:#facc15; display:flex; align-items:center; justify-content:center; opacity:0; box-shadow:0 0 0 16px rgba(250,204,21,.25); }
#b5-cifra .rod-col, #b5-cifra .rod-sep { vertical-align:top; }
`,
});
