// Serie 3 · «El pueblo que no sale en el mapa» · Parte 1
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as T from "../../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, flotar, vidaPersonaje, latido } = T;

T.iniciarTerror(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { ni: "Dani", Danny: "Dani", "Danny?": "Dani?", Ytodos: ["Y", "todos"] } });
const FIN = T.fin();
const DANI = { camiseta: "#9a3412", pantalon: "#292524", pelo: "#1c1917", piel: "#d9a77f", gorra: "#1c1917" };

const tEsta = P("esta") - 0.15;
const tEse = P("ese") - 0.15;
const tNadie = P("hay") - 0.35;
const tTodos = P("todos") - 0.3;
const tEntonces = P("entonces") - 0.2;
const tPregunta = P("¿qué") - 0.1;

// reloj de agujas parado en las 6:04
const reloj = (id, { x, y, d = 260, marco = "#57534e" } = {}) => `<svg id="${id}" class="reloj-a" style="left:${x}px; top:${y}px" width="${d}" height="${d}" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="46" fill="#e7e5e4" stroke="${marco}" stroke-width="6"/>
  ${Array.from({ length: 12 }, (_, i) => `<line x1="50" y1="9" x2="50" y2="15" stroke="#292524" stroke-width="2.4" transform="rotate(${i * 30} 50 50)"/>`).join("")}
  <line x1="50" y1="50" x2="50" y2="26" stroke="#1c1917" stroke-width="5" stroke-linecap="round" transform="rotate(182 50 50)"/>
  <line x1="50" y1="50" x2="50" y2="14" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" transform="rotate(24 50 50)"/>
  <circle cx="50" cy="50" r="3.5" fill="${T.ROJO}"/></svg>`;
const casas = (semilla) => {
  const r = T.rng(semilla); let s = "";
  for (let i = 0; i < 6; i++) { const w = 150 + Math.round(r() * 90), h = 180 + Math.round(r() * 160); s += `<div class="casa" style="width:${w}px; height:${h}px"><i class="tejado"></i>${r() > 0.75 ? '<i class="ventanita"></i>' : ""}</div>`; }
  return s;
};

// ------------------------------------------------ E1 · Dani, repartidor, al anochecer
T.escena("e1", `
  <div class="atardecer"></div><div class="carretera"></div>
  <div class="furgo" style="left:520px; top:1000px"><i class="cabina"></i><i class="rueda r1"></i><i class="rueda r2"></i><i class="faro" id="e1-faro"></i></div>
  ${T.pj("e1-dani", "dani", 230, 900, 1.25, DANI)}
  <div class="paquete" id="e1-paq" style="left:300px; top:1170px">${T.icono("package", { size: 90, color: "#78350f", stroke: 2.2 })}</div>`);
T.cortar("e1", 0, { tipo: "seco" });
vidaPersonaje("dani", 0, tEsta, 2);
pose("dani", 0.01, { bI: 20, aI: -60, dur: 0.01 });
T.empuje("e1", 0, tEsta, { de: 1, a: 1.15, origen: "40% 60%" });

// ------------------------------------------------ E2 · el GPS lo manda a «San Albino»
T.escena("e2", `
  <div class="gps">
    <svg class="gps-mapa" viewBox="0 0 600 900" width="600" height="900">
      <rect width="600" height="900" fill="#0f172a"/>
      ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 110}" x2="600" y2="${i * 110 + 60}" stroke="#1e293b" stroke-width="18"/>`).join("")}
      ${Array.from({ length: 5 }, (_, i) => `<line x1="${i * 140}" y1="0" x2="${i * 140 - 40}" y2="900" stroke="#1e293b" stroke-width="18"/>`).join("")}
      <path id="e2-ruta" d="M300 860 L300 640 L180 520 L220 330 L360 230" fill="none" stroke="#38bdf8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <circle cx="300" cy="860" r="20" fill="#38bdf8"/>
    </svg>
    <div class="gps-pin" id="e2-pin">${T.icono("map-pin", { size: 110, color: "#ef4444", stroke: 2.4 })}</div>
    <div class="gps-dest" id="e2-dest">San Albino</div>
  </div>`, { fondo: "#05060a" });
T.cortar("e2", tEsta, { tipo: "glitch" });
T.empuje("e2", tEsta, tEse, { de: 1, a: 1.1 });
add(`tl.to("#e2-ruta", {attr:{"stroke-dashoffset":0}, duration:1.4, ease:"power1.inOut"}, ${r3(P(["gps", "gepeese"]) - 0.1)});`);
T.aparecer("#e2-pin", P("pueblo", 1) - 0.1, { desde: "y:-80", dur: 0.4, ease: "bounce.out" });
T.aparecer("#e2-dest", P("albino") - 0.2, { desde: "y:20", dur: 0.3, sonido: "notificacion" });

// ------------------------------------------------ E3 · no sale en ningún mapa
T.escena("e3", `
  <div class="mapa-papel"><div class="niebla" id="e3-niebla"></div>
    <div class="buscador">${T.icono("search", { size: 56, color: "#57534e" })} San Albino</div>
    <div class="sin-res" id="e3-sin">0 resultados</div></div>`, { fondo: "#0c0a09" });
T.cortar("e3", tEse, { tipo: "seco" });
T.empuje("e3", tEse, tNadie, { de: 1, a: 1.12 });
T.aparecer("#e3-niebla", P("aparece") - 0.2, { desde: "scale:0.5", dur: 0.9 });
T.aparecer("#e3-sin", P(["ningún", "ningun"]) - 0.1, { desde: "scale:1.4", dur: 0.25, ease: "power4.out" });
T.glitch(P("mapa") - 0.05);

// ------------------------------------------------ E4 · la calle vacía, una farola que parpadea
T.escena("e4", `
  <div class="cielo-n"></div>
  <div class="fila-casas izq">${casas(5)}</div><div class="fila-casas der">${casas(11)}</div>
  <div class="calle"></div>
  <div class="farola" style="left:760px; top:620px"><i class="foco" id="e4-foco"></i></div>
  <div class="cono-luz" id="e4-cono" style="left:600px; top:690px"></div>
  <div class="niebla-baja"></div>`, { fondo: "#050608" });
T.cortar("e4", tNadie, { tipo: "negro" });
T.empuje("e4", tNadie, tTodos, { de: 1, a: 1.18, origen: "50% 60%" });
T.parpadeo("#e4-foco, #e4-cono", P("calle") - 0.3, { veces: 5 });
sfx("t-crujido", P("nadie") + 0.2);

// ------------------------------------------------ E5 · todos los relojes marcan las 6:04
T.escena("e5", `
  ${reloj("e5-r1", { x: 330, y: 470, d: 420, marco: "#78716c" })}
  ${reloj("e5-r2", { x: 90, y: 960, d: 300 })}
  ${reloj("e5-r3", { x: 690, y: 960, d: 300 })}
  <div class="texto-miedo rojo" id="e5-hora" style="top:1330px; font-size:190px">6:04</div>`, { fondo: "#0a0807" });
T.cortar("e5", tTodos, { tipo: "glitch" });
T.empuje("e5", tTodos, tEntonces, { de: 1, a: 1.08 });
T.aparecer("#e5-r1", P("relojes") - 0.2, { desde: "scale:0.7", dur: 0.35, sonido: "clic" });
T.aparecer("#e5-r2", P("pueblo", 3) - 0.2, { desde: "scale:0.7", dur: 0.35, sonido: "clic" });
T.aparecer("#e5-r3", P("misma") - 0.2, { desde: "scale:0.7", dur: 0.35, sonido: "clic" });
T.aparecer("#e5-hora", P(["seis", "6"]) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
T.susto(P(["cuatro", "4"]) - 0.05, { fuerza: 0.6 });

// ------------------------------------------------ E6 · el niño: «llevas aquí desde ayer»
T.escena("e6", `
  <div class="cielo-n"></div>
  <div class="fila-casas izq">${casas(5)}</div><div class="fila-casas der">${casas(11)}</div>
  <div class="calle"></div><div class="niebla-baja"></div>
  <div class="nino" id="e6-nino">${T.silueta("e6-sil", 0, 0, 1, { ojos: "#e0f2fe", nino: true })}</div>
  <div class="texto-miedo" id="e6-txt" style="top:1440px; font-size:56px">«${T.escribirTexto("e6-t", P("llevas") - 0.1, "Llevas aquí desde ayer.", { cps: 24 })}»</div>`, { fondo: "#050608" });
T.cortar("e6", tEntonces, { tipo: "negro" });
add(`tl.fromTo("#e6-nino", {scale:0.45, y:-120, opacity:0}, {scale:0.6, y:-60, opacity:1, duration:1.2, ease:"sine.out"}, ${r3(P(["niño", "nino"]) - 0.3)});`);
add(`tl.to("#e6-nino", {scale:1.5, y:120, duration:1.6, ease:"power2.in"}, ${r3(P("acerca") - 0.2)});`);
sfx("t-crujido", P("acerca") - 0.2);
T.empuje("e6", P("mira") - 0.2, tPregunta, { de: 1, a: 1.3, origen: "50% 46%" });
latido("#e6-sil-ojos", P("fijamente") - 0.1, 1.4);
sfx("t-susurro", P("llevas") - 0.2);
T.aparecer("#e6-txt", P("llevas") - 0.15, { dur: 0.2 });
T.susto(P("ayer"));
sfx("t-subida", tPregunta - 1.8);

// ------------------------------------------------ E7 · votación
T.tarjetaVoto({
  pregunta: "¿QUÉ HACE DANI?",
  a: { txt: "Entrega el paquete", icono: "package" },
  b: { txt: "Da media vuelta y se va", icono: "undo-2" },
  tPregunta, tA: P(["opción", "opcion"], 1) - 0.1, tB: P(["opción", "opcion"], 2) - 0.1, tVota: P("vota"),
});

T.escribirTerror({
  rojas: ["albino", "ningún", "nadie", "relojes", "seis", "cuatro", "6", "4", "ayer"],
  clave: ["vota"],
  css: `
.atardecer { position:absolute; inset:0; background:linear-gradient(180deg,#1e1b4b 0%,#7c2d12 45%,#1c1917 62%); }
.carretera { position:absolute; left:0; right:0; top:1180px; bottom:0; background:#141210; }
.furgo { position:absolute; width:440px; height:250px; border-radius:30px 60px 16px 16px; background:#d6d3d1; border:6px solid #57534e; }
.cabina { position:absolute; right:20px; top:24px; width:120px; height:90px; border-radius:10px 40px 10px 10px; background:#1e293b; }
.rueda { position:absolute; bottom:-46px; width:96px; height:96px; border-radius:50%; background:#0c0a09; border:12px solid #44403c; }
.r1 { left:50px; } .r2 { right:60px; }
.faro { position:absolute; right:-6px; top:150px; width:30px; height:40px; border-radius:8px; background:#fde68a; box-shadow:0 0 60px 20px rgba(253,230,138,.5); }
.paquete { position:absolute; width:130px; height:120px; border-radius:12px; background:#d97706; display:flex; align-items:center; justify-content:center; }
.gps { position:absolute; left:220px; top:440px; width:640px; height:1180px; border-radius:60px; background:#0b0b0f; border:10px solid #27272a; overflow:hidden; box-shadow:0 0 120px rgba(56,189,248,.3); }
.gps-mapa { position:absolute; left:10px; top:40px; }
.gps-pin { position:absolute; left:308px; top:190px; opacity:0; }
.gps-dest { position:absolute; left:0; right:0; bottom:70px; text-align:center; font-size:72px; font-weight:900; color:#fff; opacity:0; }
.mapa-papel { position:absolute; left:90px; top:470px; width:900px; height:1100px; border-radius:30px; background:#d6d3d1; overflow:hidden;
  background-image:linear-gradient(#a8a29e 3px, transparent 3px), linear-gradient(90deg,#a8a29e 3px, transparent 3px); background-size:120px 120px; }
.niebla { position:absolute; left:200px; top:380px; width:520px; height:520px; border-radius:50%; background:radial-gradient(closest-side,#f5f5f4,#e7e5e4 60%, transparent); opacity:0; }
.buscador { position:absolute; left:40px; right:40px; top:40px; height:120px; border-radius:60px; background:#fff; display:flex; align-items:center; gap:20px; padding:0 40px; font-size:58px; color:#1c1917; font-weight:900; }
.sin-res { position:absolute; left:0; right:0; top:560px; text-align:center; font-size:96px; font-weight:900; color:${T.ROJO}; opacity:0; }
.cielo-n { position:absolute; inset:0; background:linear-gradient(180deg,#0b1020,#05060a 60%); }
.fila-casas { position:absolute; top:760px; display:flex; align-items:flex-end; gap:16px; height:520px; }
.fila-casas.izq { left:-80px; transform:skewY(10deg); } .fila-casas.der { right:-80px; transform:skewY(-10deg); flex-direction:row-reverse; }
.casa { position:relative; background:#111115; border:4px solid #1c1c22; }
.tejado { position:absolute; left:-14px; right:-14px; top:-70px; height:70px; background:#0b0b0e; clip-path:polygon(50% 0, 100% 100%, 0 100%); }
.ventanita { position:absolute; left:30%; top:30%; width:44px; height:54px; background:#fcd34d; box-shadow:0 0 30px rgba(252,211,77,.6); }
.calle { position:absolute; left:0; right:0; top:1280px; bottom:0; background:linear-gradient(180deg,#141418,#08080a); clip-path:polygon(40% 0, 60% 0, 100% 100%, 0 100%); }
.farola { position:absolute; width:16px; height:700px; background:#27272a; }
.foco { position:absolute; left:-30px; top:-20px; width:76px; height:40px; border-radius:20px; background:#fef3c7; box-shadow:0 0 80px 30px rgba(254,243,199,.5); }
.cono-luz { position:absolute; width:340px; height:640px; background:linear-gradient(180deg, rgba(254,243,199,.35), transparent); clip-path:polygon(42% 0, 58% 0, 100% 100%, 0 100%); }
.niebla-baja { position:absolute; left:-100px; right:-100px; top:1280px; height:400px; background:linear-gradient(180deg, transparent, rgba(148,163,184,.18) 50%, transparent); }
.reloj-a { position:absolute; filter:drop-shadow(0 20px 40px rgba(0,0,0,.7)); opacity:0; }
.nino { position:absolute; left:430px; top:940px; width:220px; height:480px; transform-origin:50% 100%; opacity:0; }
.nino .silueta { left:0; top:0; }
`,
});
