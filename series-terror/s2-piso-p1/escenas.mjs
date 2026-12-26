// Serie 2 · «El piso que no existe» · Parte 1
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as T from "../../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido } = T;

T.iniciarTerror(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { Bsube: ["B,", "sube"] } });
const FIN = T.fin();
const LUCAS = { camiseta: "#3f3f46", pantalon: "#1f2937", pelo: "#292524", piel: "#e2b896" };
const TRECE = (n) => P(["trece", "13"], n);

const tAscensor = P("ascensor") - 0.25;
const tEsta = P("esta", 1) - 0.15;
const tMira = P("mira") - 0.5;
const tPantalla = P("pantalla") - 0.2;
const tVuelven = P("vuelven") - 0.15;
const tPregunta = P("¿qué") - 0.1;

// ------------------------------------------------ E1 · el edificio de noche: falta una planta
const plantas = Array.from({ length: 16 }, (_, i) => 16 - i); // 16 … 1
T.escena("e1", `
  <div class="cielo"></div><div class="luna-g"></div>
  <div class="edificio">${plantas.map((n) => `<div class="planta ${n === 13 ? "hueco" : ""}" id="e1-p${n}">${[0, 1, 2, 3].map((k) => `<i class="${(n * 7 + k * 3) % 5 === 0 ? "luz" : ""}"></i>`).join("")}</div>`).join("")}</div>`);
T.cortar("e1", 0, { tipo: "seco" });
T.empuje("e1", 0, tAscensor, { de: 1, a: 1.25, origen: "50% 40%" });

// ------------------------------------------------ E2 · el panel del ascensor: del 12 al 14
const boton = (n, extra = "") => `<div class="boton ${extra}" id="e2-b${n}">${n}</div>`;
T.escena("e2", `
  <div class="panel-asc">
    ${boton(16)}${boton(15)}${boton(14)}
    <div class="boton hueco" id="e2-b13">?</div>
    ${boton(12)}${boton(11)}${boton(10)}
  </div>`, { fondo: "#0c0c0e" });
T.cortar("e2", tAscensor, { tipo: "glitch" });
T.empuje("e2", tAscensor, tEsta, { de: 1, a: 1.15 });
add(`tl.to("#e2-b12", {backgroundColor:"#fbbf24", color:"#111", boxShadow:"0 0 60px rgba(251,191,36,.8)", duration:0.15}, ${r3(P(["doce", "12"]) - 0.05)});`);
sfx("clic", P(["doce", "12"]) - 0.05);
add(`tl.to("#e2-b14", {backgroundColor:"#fbbf24", color:"#111", boxShadow:"0 0 60px rgba(251,191,36,.8)", duration:0.15}, ${r3(P(["catorce", "14"]) - 0.05)});`);
sfx("clic", P(["catorce", "14"]) - 0.05);
add(`tl.to("#e2-b13", {borderColor:"${T.ROJO}", color:"${T.ROJO}", boxShadow:"0 0 70px rgba(220,38,38,.9)", duration:0.2}, ${r3(TRECE(1) - 0.1)});`);
latido("#e2-b13", TRECE(1), 1.2);
sfx("t-latido", TRECE(1));
T.glitch(P("nunca") - 0.05);
T.parpadeo("#e2-b13", P("habido") - 0.2, { veces: 3 });

// ------------------------------------------------ E3 · 3:13 en el piso de Lucas: llaman a la puerta
T.escena("e3", `
  ${T.puerta("e3-puerta", { x: 330, y: 560, w: 420, h: 900, luz: true })}
  ${T.relojDigital("e3-reloj", "3:13", { x: 410, y: 420, size: 110 })}
  <div class="mirilla" style="left:518px; top:800px"></div>`);
T.cortar("e3", tEsta, { tipo: "negro" });
T.empuje("e3", tEsta, tMira, { de: 1, a: 1.18, origen: "50% 55%" });
latido("#e3-reloj", P(["tres", "3"]) + 0.1, 1.15);
sfx("t-puerta", P("llaman") - 0.05);
sacudir("#e3-puerta", P("llaman"), { x: 5, veces: 5 });
T.parpadeo("#e3-puerta-luz", P("llaman") + 0.6, { veces: 2 });

// ------------------------------------------------ E4 · Lucas va al telefonillo… y la pantalla
T.escena("e4", `
  <div class="pared-luz" style="left:340px; top:600px; width:700px; height:900px"></div>
  <div class="telefonillo" style="left:720px; top:830px"><div class="tel-pant mini" id="e4-mini"></div></div>
  ${T.pj("e4-lucas", "lucas", 250, 820, 1.4, LUCAS)}`);
T.cortar("e4", tMira, { tipo: "seco" });
vidaPersonaje("lucas", tMira, tPantalla, 4);
pose("lucas", tMira + 0.3, { bD: -70, aD: -30, cejas: -4, boca: BOCA.oh, dur: 0.5 });
T.empuje("e4", tMira, tPantalla, { de: 1, a: 1.2, origen: "60% 50%" });
T.parpadeo("#e4-mini", tMira + 0.4, { veces: 3 });

T.escena("e5", `
  <div class="telefonillo grande"><div class="tel-pant" id="e5-pant">
    <div class="estatica" id="e5-est"></div>
    <div class="tel-txt" id="e5-t1">LLAMADA DESDE</div>
    <div class="tel-piso" id="e5-t2">PISO 13</div>
  </div><div class="tel-botones"><i></i><i></i><i></i></div></div>`, { fondo: "#0a0a0c" });
T.cortar("e5", tPantalla, { tipo: "glitch" });
T.empuje("e5", tPantalla, tVuelven, { de: 1, a: 1.12 });
sfx("t-estatica", tPantalla);
add(`tl.to("#e5-est", {opacity:0.25, duration:0.3}, ${r3(P("llamada") - 0.2)});`);
T.aparecer("#e5-t1", P("llamada") - 0.1, { dur: 0.2 });
T.aparecer("#e5-t2", TRECE(3) - 0.1, { desde: "scale:1.6", dur: 0.25, ease: "power4.out" });
T.susto(TRECE(3), { fuerza: 0.8 });

// ------------------------------------------------ E6 · vuelven a llamar, más fuerte; dos pies tapan la luz
T.escena("e6", `
  ${T.puerta("e6-puerta", { x: 140, y: 380, w: 800, h: 1300, luz: true })}
  <div class="pies" id="e6-pies"><i></i><i></i></div>`, { fondo: "#050506" });
T.cortar("e6", tVuelven, { tipo: "seco" });
T.empuje("e6", tVuelven, tPregunta, { de: 1.05, a: 1.25, origen: "50% 90%" });
sfx("t-puerta", P("llamar") - 0.05);
sacudir("#e6-puerta", P("llamar"), { x: 6, veces: 5 });
T.aparecer("#e6-pies", P("llamar") + 0.4, { dur: 0.8 });
sfx("t-puerta", P("fuerte") - 0.05);
T.susto(P("fuerte"));
sacudir("#e6-puerta", P("fuerte"), { x: 16, veces: 9 });
T.parpadeo("#e6-puerta-luz", P("fuerte") + 0.4, { veces: 4 });
sfx("t-subida", tPregunta - 1.8);

// ------------------------------------------------ E7 · votación
T.tarjetaVoto({
  pregunta: "¿QUÉ HACE LUCAS?",
  a: { txt: "Abre la puerta", icono: "door-open" },
  b: { txt: "Sube por las escaleras a buscar el piso 13", icono: "footprints" },
  tPregunta, tA: P(["opción", "opcion"], 1) - 0.1, tB: P(["opción", "opcion"], 2) - 0.1, tVota: P("vota"),
});

T.escribirTerror({
  rojas: ["trece", "13", "nunca", "llaman", "pantalla", "fuerte"],
  clave: ["vota"],
  css: `
.cielo { position:absolute; inset:0; background:linear-gradient(180deg,#0b1026,#05060a 70%); }
.luna-g { position:absolute; left:120px; top:470px; width:150px; height:150px; border-radius:50%; background:#e0e7ff; box-shadow:0 0 120px rgba(224,231,255,.6); }
.edificio { position:absolute; left:330px; top:460px; width:480px; padding:24px; background:#0d0d12; border:6px solid #18181f; display:flex; flex-direction:column; gap:14px; }
.planta { display:flex; gap:16px; height:52px; }
.planta i { flex:1; background:#15151c; border-radius:4px; }
.planta i.luz { background:#fcd34d; box-shadow:0 0 24px rgba(252,211,77,.6); }
.planta.hueco { background:#000; outline:4px solid rgba(220,38,38,.6); }
.planta.hueco i { background:#000; }
.panel-asc { position:absolute; left:340px; top:440px; width:400px; padding:44px 0; border-radius:30px; background:linear-gradient(180deg,#3f3f46,#27272a); border:6px solid #52525b; display:flex; flex-direction:column; align-items:center; gap:30px; }
.boton { width:150px; height:150px; border-radius:50%; background:#18181b; border:8px solid #71717a; color:#d4d4d8; font-size:70px; font-weight:900; display:flex; align-items:center; justify-content:center; }
.boton.hueco { background:#000; border-style:dashed; color:#3f3f46; }
.mirilla { position:absolute; width:44px; height:44px; border-radius:50%; background:#57534e; border:6px solid #a8a29e; }
.pared-luz { position:absolute; border-radius:50%; background:radial-gradient(closest-side, rgba(56,189,248,.18), transparent); }
.telefonillo { position:absolute; width:200px; height:320px; border-radius:20px; background:#d6d3d1; border:6px solid #78716c; padding:20px; }
.tel-pant.mini { width:100%; height:120px; border-radius:10px; background:#0ea5e9; box-shadow:0 0 50px rgba(14,165,233,.7); }
.telefonillo.grande { left:140px; top:450px; width:800px; height:1150px; border-radius:50px; padding:60px; border-width:12px; }
.tel-pant { position:relative; width:100%; height:640px; border-radius:24px; background:#04121c; overflow:hidden; box-shadow:inset 0 0 80px rgba(14,165,233,.5); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px; }
.estatica { position:absolute; inset:0; background:repeating-linear-gradient(0deg, rgba(255,255,255,.25) 0 3px, transparent 3px 7px); opacity:.8; }
.tel-txt { position:relative; font-size:66px; font-weight:900; color:#7dd3fc; opacity:0; }
.tel-piso { position:relative; font-size:150px; font-weight:900; color:#ef4444; text-shadow:0 0 50px rgba(239,68,68,.9); opacity:0; }
.tel-botones { display:flex; justify-content:center; gap:60px; margin-top:80px; }
.tel-botones i { width:120px; height:120px; border-radius:50%; background:#a8a29e; border:8px solid #78716c; }
.pies { position:absolute; left:400px; top:1676px; width:300px; height:30px; display:flex; justify-content:space-between; opacity:0; }
.pies i { width:110px; height:30px; background:#000; border-radius:12px; }
`,
});
