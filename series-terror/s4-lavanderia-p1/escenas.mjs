// Serie 4 · «La lavadora siete» · Parte 1 (prueba de la fórmula: segunda persona + norma rara + A/B)
// Historia, lugar y personajes inventados.
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as T from "../../scripts/terror.mjs";
const { P, add, sfx, r3, latido, sacudir } = T;

T.iniciarTerror(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { Yla: ["Y", "la"], Yalguien: ["Y", "alguien"], "Despacio.¿Qué": ["Despacio.", "¿Qué"] } });
const FIN = T.fin();

const tNorma = P("solo") - 0.15;
const tHora = P("son") - 0.15;
const tEnciende = P(["siete", "7"], 2) - 0.6;
const tMiras = P("miras") - 0.4;
const tTambor = P("tambor") - 0.3;
const tGolpea = P("golpea") - 0.5;
const tPregunta = P("haces") - 0.4;
const tSus = P(["¡suscríbete", "suscríbete"]) - 0.15;

// fila de lavadoras (la siete en el centro)
const lavadora = (id, x, y, n, { s = 1, luz = false } = {}) => `
  <div class="lav" id="${id}" style="left:${x}px; top:${y}px; transform-origin:50% 50%; scale:${s}">
    <div class="lav-panel"><i class="lav-num">${n}</i><i class="lav-led" id="${id}-led"></i></div>
    <div class="lav-ojo"><div class="lav-cristal" id="${id}-cr"><div class="lav-espuma" id="${id}-esp"></div><div class="lav-sombra" id="${id}-sh"></div></div></div>
  </div>`;

// ------------------------------------------------ E1 · la lavandería de noche, fluorescentes, nadie
T.escena("e1", `
  <div class="lv-pared"></div>
  <div class="lv-escaparate"><i class="lv-calle"></i><div class="lv-rotulo" id="e1-rot">24 H</div></div>
  <div class="lv-tubo" id="e1-tubo" style="left:140px"></div><div class="lv-tubo" style="left:620px"></div>
  ${lavadora("e1-l6", 40, 1080, 6)}${lavadora("e1-l7", 370, 1080, 7)}${lavadora("e1-l8", 700, 1080, 8)}
  <div class="lv-suelo"></div>`);
T.cortar("e1", 0, { tipo: "seco" });
T.empuje("e1", 0, tNorma, { de: 1.15, a: 1, origen: "50% 60%" });
T.parpadeo("#e1-tubo", P("nunca") - 0.2, { veces: 3 });
T.parpadeo("#e1-rot", 0.4, { veces: 2 });

// ------------------------------------------------ E2 · la norma, escrita a mano junto a la caja
T.escena("e2", `
  <div class="lv-pared"></div>
  <div class="papel" id="e2-papel">
    <div class="papel-tit">NORMA</div>
    <div class="papel-txt">${T.escribirTexto("e2-t1", P("si") - 0.1, "Si la lavadora 7 se enciende sola")}</div>
    <div class="papel-no" id="e2-no">NO MIRES DENTRO</div>
  </div>
  <div class="celo" style="left:330px; top:520px; rotate:-12deg"></div><div class="celo" style="left:640px; top:520px; rotate:10deg"></div>`, { fondo: "#0c0a09" });
T.cortar("e2", tNorma, { tipo: "negro" });
T.empuje("e2", tNorma, tHora, { de: 1, a: 1.2, origen: "50% 55%" });
T.aparecer("#e2-no", P("mires") - 0.15, { desde: "scale:1.5", dur: 0.3, ease: "power4.out" });
T.susto(P("dentro") - 0.05, { fuerza: 0.5 });

// ------------------------------------------------ E3 · 3:10, local vacío
T.escena("e3", `
  <div class="lv-pared oscura"></div>
  ${T.relojDigital("e3-r", "3:10", { x: 290, y: 560, size: 190 })}
  <div class="lv-vacio">NO HAY NADIE</div>`, { fondo: "#030305" });
T.cortar("e3", tHora, { tipo: "seco" });
latido("#e3-r", P(["diez", "10"]) - 0.05, 1.1);
sfx("t-latido", P(["diez", "10"]) - 0.05);
T.aparecer("#e3 .lv-vacio", P("nadie") - 0.3, { dur: 0.3 });
T.empuje("e3", tHora, tEnciende, { de: 1, a: 1.15 });

// ------------------------------------------------ E4 · la siete se enciende sola
T.escena("e4", `
  <div class="lv-pared oscura"></div>
  ${lavadora("e4-l7", 380, 620, 7, { s: 2 })}
  <div class="lv-suelo"></div>`, { fondo: "#030305" });
T.cortar("e4", tEnciende, { tipo: "glitch" });
add(`tl.set("#e4-l7-led", {background:"#7f1d1d", boxShadow:"none"}, ${r3(tEnciende)});`);
add(`tl.to("#e4-l7-led", {background:"#ef4444", boxShadow:"0 0 40px 14px rgba(239,68,68,.8)", duration:0.08}, ${r3(P("enciende", 2) - 0.1)});`);
add(`tl.fromTo("#e4-l7-esp", {rotation:0}, {rotation:900, duration:${r3(tMiras - P("enciende", 2))}, ease:"power1.in"}, ${r3(P("enciende", 2))});`);
sacudir("#e4-l7", P("enciende", 2), { x: 4, veces: 12 });
sfx("t-golpe", P("enciende", 2) - 0.05);
T.empuje("e4", tEnciende, tMiras, { de: 1, a: 1.12 });

// ------------------------------------------------ E5 · no miras: de espaldas, solo se oye
T.escena("e5", `
  <div class="lv-pared oscura"></div>
  <div class="ojos-cerrados" id="e5-ojos"><i></i><i></i></div>
  <div class="texto-miedo" id="e5-t1" style="top:1180px; font-size:96px">NO MIRAS</div>
  <div class="ondas" id="e5-ondas"><i></i><i></i><i></i></div>
  <div class="texto-miedo rojo" id="e5-t2" style="top:1380px; font-size:78px">DEL TAMAÑO DE<br>UNA PERSONA</div>`, { fondo: "#020203" });
T.cortar("e5", tMiras, { tipo: "negro" });
T.aparecer("#e5-t1", tMiras + 0.1, { dur: 0.3 });
T.aparecer("#e5-ondas", P("oyes") - 0.1, { dur: 0.5 });
add(`tl.to("#e5-ondas i", {scale:1.6, opacity:0, duration:1.1, stagger:0.35, repeat:3, ease:"sine.out"}, ${r3(P("oyes"))});`);
T.desaparecer("#e5-t1", P("tamaño") - 0.4, 0.2);
T.aparecer("#e5-t2", P("tamaño") - 0.2, { desde: "scale:1.4", dur: 0.3, ease: "power4.out" });
T.susto(P("persona") - 0.05, { fuerza: 0.7 });
T.empuje("e5", tMiras, tTambor, { de: 1, a: 1.2 });

// ------------------------------------------------ E6 · el tambor se para… y golpean desde dentro
T.escena("e6", `
  <div class="lv-pared oscura"></div>
  ${lavadora("e6-l7", 380, 420, 7, { s: 2.9 })}
  <div class="mano" id="e6-mano"></div>
  <div class="golpe-txt" id="e6-g1">TOC</div><div class="golpe-txt" id="e6-g2">TOC</div><div class="golpe-txt" id="e6-g3">TOC</div>`, { fondo: "#020203" });
T.cortar("e6", tTambor, { tipo: "seco" });
add(`tl.set("#e6-l7-led", {background:"#ef4444", boxShadow:"0 0 40px 14px rgba(239,68,68,.8)"}, ${r3(tTambor)});`);
add(`tl.fromTo("#e6-l7-esp", {rotation:0}, {rotation:240, duration:1.2, ease:"power2.out"}, ${r3(tTambor)});`);
T.oscurecer(P("para") , 0.45, 0.6);
T.aparecer("#e6-l7-sh", tGolpea, { dur: 0.8 });
const golpes = [P("golpea") + 0.1, P("tres") + 0.05, P("despacio") + 0.1];
golpes.forEach((t, i) => {
  T.aparecer(`#e6-g${i + 1}`, t, { desde: "scale:1.8", dur: 0.18, ease: "power4.out" });
  add(`tl.fromTo("#e6-mano", {opacity:1, scale:1.15}, {scale:1, duration:0.18, ease:"power4.out"}, ${r3(t)});`);
  sacudir("#e6-l7", t, { x: 10, veces: 4 });
  sfx("t-golpe", t);
});
add(`tl.set("#e6-mano", {opacity:0}, 0);`);
T.empuje("e6", tTambor, tPregunta, { de: 1, a: 1.25, origen: "50% 45%" });

// ------------------------------------------------ E7 · votación
T.oscurecer(tPregunta - 0.2, 0, 0.2);
T.tarjetaVoto({
  pregunta: "¿QUÉ HACES TÚ?",
  a: { txt: "Abres la puerta de la lavadora", icono: "door-open" },
  b: { txt: "Sales corriendo a la calle", icono: "footprints" },
  tPregunta, tA: P(["opción", "opcion"], 1) - 0.1, tB: P(["opción", "opcion"], 2) - 0.1, tVota: P("vota"),
});

// ------------------------------------------------ E8 · gancho final: suscríbete
T.escena("sus", `
  <div class="voto-fondo"></div>
  <div class="sus-btn" id="sus-btn">${T.icono("bell", { size: 90, color: "#fff", stroke: 2.6 })} SUSCRÍBETE</div>
  <div class="sus-txt" id="sus-txt">Y SÍGUEME PARA<br>MÁS CONTENIDO</div>
  <div class="sus-parte" id="sus-parte">PARTE 2 MUY PRONTO</div>`, { fondo: "#0a0303" });
T.cortar("sus", tSus, { tipo: "glitch" });
T.aparecer("#sus-btn", tSus + 0.05, { desde: "scale:1.6", dur: 0.35, ease: "back.out(2)" });
T.aparecer("#sus-txt", P(["sígueme", "sigueme"]) - 0.1, { desde: "y:40", dur: 0.35 });
T.aparecer("#sus-parte", P("contenido") + 0.2, { dur: 0.3 });
latido("#sus-btn", P("contenido"), 1.1);

T.escribirTerror({
  rojas: ["7", "nunca", "norma", "mires", "dentro", "siete", "sola", "persona", "golpea", "despacio", "cristal"],
  clave: ["vota", "suscríbete", "¡suscríbete"],
  css: `
.lv-pared { position:absolute; inset:0; background:linear-gradient(180deg,#1f2a2e 0%,#141b1e 60%,#0b0f11 100%); }
.lv-pared.oscura { background:radial-gradient(70% 55% at 50% 40%, #1a2326, #050607 80%); }
.lv-escaparate { position:absolute; left:80px; top:300px; width:920px; height:560px; border:16px solid #0e1416; background:#04070a; overflow:hidden; }
.lv-calle { position:absolute; left:0; right:0; bottom:0; height:120px; background:linear-gradient(180deg,#0b1220,#020408); }
.lv-rotulo { position:absolute; right:60px; top:60px; font-family:"Anton", sans-serif; font-size:110px; color:#f43f5e; text-shadow:0 0 30px #f43f5e, 0 0 80px #be123c; }
.lv-tubo { position:absolute; top:200px; width:320px; height:26px; border-radius:13px; background:#e0f2fe; box-shadow:0 0 70px 24px rgba(186,230,253,.45); }
.lv-suelo { position:absolute; left:0; right:0; top:1560px; bottom:0; background:repeating-linear-gradient(90deg,#1b2326 0 120px,#151c1f 120px 240px); }
.lav { position:absolute; width:320px; height:460px; border-radius:22px; background:linear-gradient(180deg,#e5e7eb,#9ca3af); box-shadow:0 20px 40px rgba(0,0,0,.6); }
.lav-panel { position:absolute; left:16px; right:16px; top:16px; height:70px; border-radius:12px; background:#374151; }
.lav-num { position:absolute; left:20px; top:6px; font-family:"Anton", sans-serif; font-size:52px; color:#f9fafb; font-style:normal; }
.lav-led { position:absolute; right:22px; top:22px; width:26px; height:26px; border-radius:50%; background:#14532d; }
.lav-ojo { position:absolute; left:40px; top:120px; width:240px; height:240px; border-radius:50%; background:#4b5563; border:14px solid #d1d5db; overflow:hidden; }
.lav-cristal { position:absolute; inset:10px; border-radius:50%; background:radial-gradient(circle at 35% 30%, #4b6a7a, #0f1a20 70%); overflow:hidden; }
.lav-espuma { position:absolute; inset:-10px; background:conic-gradient(from 0deg, rgba(255,255,255,.75) 0 40deg, transparent 40deg 120deg, rgba(255,255,255,.6) 120deg 170deg, transparent 170deg 250deg, rgba(255,255,255,.7) 250deg 300deg, transparent 300deg); border-radius:50%; filter:blur(4px); }
.lav-sombra { position:absolute; left:20%; top:12%; width:60%; height:80%; border-radius:45% 45% 30% 30%; background:#000; opacity:0; filter:blur(5px); }
.papel { position:absolute; left:170px; top:560px; width:740px; height:760px; background:#fef3c7; rotate:-2deg; box-shadow:0 30px 60px rgba(0,0,0,.7); padding:60px 56px; color:#1c1917; }
.papel-tit { font-family:"Anton", sans-serif; font-size:96px; letter-spacing:6px; text-align:center; border-bottom:6px solid #1c1917; padding-bottom:16px; }
.papel-txt { margin-top:50px; font-size:70px; line-height:1.15; font-weight:800; font-family:"InterG", sans-serif; font-style:italic; }
.papel-no { margin-top:50px; font-family:"Anton", sans-serif; font-size:84px; color:${T.ROJO}; text-align:center; opacity:0; }
.celo { position:absolute; width:150px; height:50px; background:rgba(254,249,195,.55); }
.lv-vacio { position:absolute; left:0; right:0; top:1050px; text-align:center; font-family:"Anton", sans-serif; font-size:90px; color:#a8a29e; letter-spacing:6px; opacity:0; }
.ojos-cerrados { position:absolute; left:240px; top:900px; width:600px; display:flex; justify-content:space-between; }
.ojos-cerrados i { width:240px; height:120px; border-bottom:14px solid #e7e5e4; border-radius:0 0 140px 140px; }
.ondas { position:absolute; left:540px; top:600px; opacity:0; }
.ondas i { position:absolute; left:-160px; top:-160px; width:320px; height:320px; border-radius:50%; border:8px solid rgba(239,68,68,.7); }
.texto-miedo { opacity:0; }
.mano { position:absolute; left:410px; top:760px; width:260px; height:300px; border-radius:46% 46% 40% 40%; background:radial-gradient(circle at 50% 40%, rgba(226,232,240,.85), rgba(148,163,184,.3) 70%, transparent); filter:blur(3px); }
.golpe-txt { position:absolute; font-family:"Anton", sans-serif; font-size:150px; color:#fff; text-shadow:0 0 30px ${T.ROJO}; opacity:0; }
#e6-g1 { left:90px; top:1450px; } #e6-g2 { left:400px; top:1520px; } #e6-g3 { left:720px; top:1450px; }
.sus-btn { position:absolute; left:110px; top:700px; width:860px; height:200px; border-radius:40px; background:${T.ROJO}; color:#fff; display:flex; align-items:center; justify-content:center; gap:30px; font-family:"Anton", sans-serif; font-size:130px; opacity:0; box-shadow:0 0 80px rgba(220,38,38,.6); }
.sus-txt { position:absolute; left:0; right:0; top:980px; text-align:center; font-family:"Anton", sans-serif; font-size:96px; line-height:1.1; color:#fde047; opacity:0; }
.sus-parte { position:absolute; left:0; right:0; top:1260px; text-align:center; font-family:"Anton", sans-serif; font-size:60px; color:#e7e5e4; letter-spacing:4px; opacity:0; }
`,
});
