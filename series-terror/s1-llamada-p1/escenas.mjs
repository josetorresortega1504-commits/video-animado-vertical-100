// Serie 1 · «La llamada de las 3:00» · Parte 1
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as T from "../../scripts/terror.mjs";
const { P, Pf, add, sfx, r3, BOCA, pose, sacudir, flotar, vidaPersonaje, latido } = T;

T.iniciarTerror(path.dirname(fileURLToPath(import.meta.url)), { correcciones: { Yentonces: ["Y", "entonces"], Yla: ["Y", "la"], Yescucha: ["Y", "escucha"], "unos.¿Qué": ["uno.", "¿Qué"] } });
const FIN = T.fin();
const ANA = { camiseta: "#64748b", pantalon: "#334155", pelo: "#1c1917", piel: "#e8c0a0", melena: true };
const T3 = (w, n = 1) => P(w, n);

// tiempos clave
const tLlamada = P("llamada") - 0.1;
const tEsta = P("esta") - 0.15;
const tElla = P("ella") - 0.1;
const tVive = P("vive") - 0.35;
const tEntonces = P("entonces") - 0.2;
const tPregunta = P("¿qué") - 0.1;

// ------------------------------------------------ E1 · dormitorio: el reloj llega a las 3:00 y el móvil suena
T.escena("e1", `
  ${T.ventana("e1-ven", { x: 90, y: 470, w: 380, h: 480 })}
  <div class="pared-luz" style="left:60px; top:900px; width:520px; height:600px"></div>
  <div class="cama" style="left:520px; top:1080px; width:620px; height:330px"><i class="almohada"></i><i class="manta"></i></div>
  <div class="mesilla" style="left:100px; top:1220px; width:500px; height:340px"></div>
  ${T.relojDigital("e1-r1", "2:59", { x: 130, y: 1110, size: 100 })}
  ${T.relojDigital("e1-r2", "3:00", { x: 130, y: 1110, size: 100 })}
  <div class="movil-mesa" id="e1-mov" style="left:420px; top:1178px"><div class="movil-mesa-luz" id="e1-movluz"></div></div>
  <div class="halo" id="e1-halo" style="left:255px; top:960px"></div>`);
T.cortar("e1", 0, { tipo: "seco" });
add(`tl.set("#e1-r2", {opacity:0}, 0);`);
add(`tl.set("#e1-r1", {opacity:0}, ${r3(P(["tres", "3"]) + 0.1)}); tl.set("#e1-r2", {opacity:1}, ${r3(P(["tres", "3"]) + 0.1)});`);
latido("#e1-r2", P(["tres", "3"]) + 0.1, 1.12);
sfx("t-latido", P(["tres", "3"]) + 0.1);
add(`tl.set(["#e1-movluz", "#e1-halo"], {opacity:0}, 0);`);
add(`tl.to(["#e1-movluz", "#e1-halo"], {opacity:1, duration:0.15}, ${r3(P("suena") - 0.25)});`);
sacudir("#e1-mov", P("suena") - 0.25, { x: 8, veces: 15 });
sfx("t-telefono", P("suena") - 0.3);
T.empuje("e1", 0, tLlamada, { de: 1, a: 1.22, origen: "35% 62%" });

// ------------------------------------------------ E2 · la pantalla: llama «Ana»… desde su propio número
T.escena("e2", `
  ${T.movil("e2-m", { x: 290, y: 470, w: 500, nombre: "Ana", detalle: "Llamada entrante" })}
  <div class="aviso" id="e2-aviso">${T.icono("triangle-alert", { size: 64, color: "#fff" })} ES TU NÚMERO</div>`);
T.cortar("e2", tLlamada, { tipo: "glitch" });
T.empuje("e2", tLlamada, tEsta, { de: 1.05, a: 1.15 });
sacudir("#e2-m", tLlamada, { x: 6, veces: 9 });
T.aparecer("#e2-aviso", P("propio") - 0.1, { desde: "scale:1.6", dur: 0.3, ease: "power4.out" });
T.susto(P(["número", "numero"]) - 0.05, { fuerza: 0.6 });

// ------------------------------------------------ E3 · Ana contesta en la cama, con la luz del móvil
T.escena("e3", `
  <div class="pared-luz azul" id="e3-luz" style="left:140px; top:520px; width:800px; height:900px"></div>
  ${T.ventana("e3-ven", { x: 640, y: 470, w: 320, h: 420 })}
  <div class="cabecero"></div>
  ${T.pj("e3-ana", "ana", 430, 860, 1.55, ANA)}
  <div class="cama" style="left:-40px; top:1130px; width:1160px; height:420px"><i class="manta grande"></i></div>
  <div class="susurro texto-miedo" id="e3-txt" style="top:1560px; font-size:64px">«${T.escribirTexto("e3-t", P("salgas") - 0.35, "No salgas del cuarto.")}»</div>`);
T.cortar("e3", tEsta, { tipo: "negro" });
vidaPersonaje("ana", tEsta, tElla, 3);
pose("ana", tEsta, { boca: BOCA.triste, cejas: -3, dur: 0.01 });
pose("ana", P("contesta") - 0.1, { bD: -135, aD: -70, dur: 0.4 });
pose("ana", P("escucha") - 0.1, { cejas: -6, boca: BOCA.oh });
sfx("t-susurro", P("susurrando") - 0.2);
T.oscurecer(P("susurrando") - 0.2, 0.5, 1.2);
T.empuje("e3", tEsta, tElla, { de: 1, a: 1.35, origen: "50% 55%" });
T.aparecer("#e3-txt", P("salgas") - 0.4, { dur: 0.2 });

// ------------------------------------------------ E4 · «ELLA YA ESTÁ EN LA COCINA»
T.escena("e4", `
  <div class="texto-miedo rojo" id="e4-t1" style="top:760px; font-size:120px">ELLA</div>
  <div class="texto-miedo" id="e4-t2" style="top:900px; font-size:86px">YA ESTÁ EN</div>
  <div class="texto-miedo rojo" id="e4-t3" style="top:1010px; font-size:120px">LA COCINA</div>`, { fondo: "#000" });
T.cortar("e4", tElla, { tipo: "glitch" });
T.oscurecer(tElla, 0, 0.1);
T.aparecer("#e4-t1", tElla, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
T.aparecer("#e4-t2", P("está") - 0.1, { dur: 0.25 });
T.aparecer("#e4-t3", P("cocina") - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
T.susto(P("cocina"));

// ------------------------------------------------ E5 · «Ana vive sola.» Primer plano, latido
T.escena("e5", `
  <div class="pared-luz azul" style="left:40px; top:300px; width:1000px; height:1200px"></div>
  ${T.pj("e5-ana", "ana2", 430, 1406, 2.8, ANA)}`);
T.cortar("e5", tVive, { tipo: "seco" });
pose("ana2", tVive, { cejas: -9, boca: BOCA.oh, dur: 0.01 });
vidaPersonaje("ana2", tVive, tEntonces, 5);
T.empuje("e5", tVive, tEntonces, { de: 1, a: 1.12, origen: "50% 40%" });
sfx("t-latido", P("sola") - 0.1); sfx("t-latido", P("sola") + 0.7);

// ------------------------------------------------ E6 · el pasillo: luz en la cocina, una sombra, los platos
T.escena("e6", `
  <div class="pasillo"><i class="pared-i"></i><i class="pared-d"></i><i class="suelo"></i></div>
  <div class="cocina-luz" id="e6-luz"></div>
  <div class="sombra-pared" id="e6-sombra">${T.silueta("e6-sil", 0, 0, 1, { ojos: "transparent" })}</div>
  ${T.puerta("e6-puerta", { x: -60, y: 420, w: 300, h: 1300, luz: false })}`);
T.cortar("e6", tEntonces, { tipo: "negro" });
T.empuje("e6", tEntonces, tPregunta, { de: 1, a: 1.3, origen: "58% 48%" });
T.parpadeo("#e6-luz", P("cocina", 2) - 0.2, { veces: 3 });
T.aparecer("#e6-sombra", P("alguien") - 0.2, { desde: "x:-60", dur: 1.2, ease: "sine.out" });
add(`tl.to("#e6-sombra", {x:40, duration:1.6, ease:"sine.inOut", yoyo:true, repeat:3}, ${r3(P("alguien") + 1)});`);
sfx("t-platos", P("platos") - 0.05);
sfx("t-platos", P("despacio") + 0.1);
sfx("t-platos", P("uno", 1) - 0.05);
sfx("t-platos", P("uno", 2) - 0.05);
T.oscurecer(P("despacio"), 0.6, 2);
sfx("t-subida", tPregunta - 2.0);

// ------------------------------------------------ E7 · votación
T.oscurecer(tPregunta - 0.2, 0, 0.2);
T.tarjetaVoto({
  pregunta: "¿QUÉ HACE ANA?",
  a: { txt: "Se queda quieta en el cuarto", icono: "bed" },
  b: { txt: "Sale a ver quién está en la cocina", icono: "door-open" },
  tPregunta, tA: P(["opción", "opcion"], 1) - 0.1, tB: P(["opción", "opcion"], 2) - 0.1, tVota: P("vota"),
});

T.escribirTerror({
  rojas: ["tres", "3", "propio", "número", "susurrando", "cocina", "sola", "platos", "despacio"],
  clave: ["vota"],
  css: `
.pared-luz { position:absolute; border-radius:50%; background:radial-gradient(closest-side, rgba(99,102,241,.22), transparent); }
.pared-luz.azul { background:radial-gradient(closest-side, rgba(129,140,248,.38), rgba(30,27,75,.2) 60%, transparent); }
.cama { position:absolute; border-radius:30px 30px 0 0; background:#1e1b2e; border-top:10px solid #2e2a44; }
.almohada { position:absolute; right:60px; top:-50px; width:220px; height:90px; border-radius:40px; background:#cbd5e1; opacity:.35; }
.manta { position:absolute; left:0; right:0; top:40px; bottom:0; background:linear-gradient(180deg,#312e81,#1e1b4b); border-radius:30px 30px 0 0; opacity:.9; }
.manta.grande { top:0; border-radius:60px 60px 0 0; opacity:1; }
.cabecero { position:absolute; left:250px; top:800px; width:580px; height:420px; border-radius:40px 40px 0 0; background:#1c1a2b; border:8px solid #2a2740; }
.mesilla { position:absolute; background:#1c1917; border-top:14px solid #292524; border-radius:10px; }
.movil-mesa { position:absolute; width:150px; height:46px; border-radius:12px; background:#0b0b0f; border:4px solid #27272a; }
.movil-mesa-luz { position:absolute; inset:4px; border-radius:6px; background:#a5b4fc; box-shadow:0 0 60px 20px rgba(165,180,252,.6); }
.halo { position:absolute; width:480px; height:480px; border-radius:50%; background:radial-gradient(closest-side, rgba(165,180,252,.35), transparent); }
.aviso { position:absolute; left:190px; top:1560px; width:700px; height:110px; border-radius:24px; background:${T.ROJO}; color:#fff; display:flex; align-items:center; justify-content:center; gap:18px; font-size:58px; font-weight:900; opacity:0; }
.susurro { opacity:0; color:#c7d2fe; font-style:italic; }
.pasillo { position:absolute; inset:0; background:#07070a; }
.pared-i { position:absolute; left:0; top:300px; width:360px; height:1500px; background:linear-gradient(90deg,#141418,#0b0b0e); clip-path:polygon(0 0, 100% 22%, 100% 78%, 0 100%); }
.pared-d { position:absolute; right:0; top:300px; width:360px; height:1500px; background:linear-gradient(270deg,#141418,#0b0b0e); clip-path:polygon(0 22%, 100% 0, 100% 100%, 0 78%); }
.suelo { position:absolute; left:0; right:0; top:1470px; height:330px; background:linear-gradient(180deg,#0e0e12,#050506); clip-path:polygon(33% 0, 67% 0, 100% 100%, 0 100%); }
.cocina-luz { position:absolute; left:360px; top:630px; width:360px; height:840px; background:linear-gradient(180deg,#fde68a,#f59e0b); box-shadow:0 0 140px 40px rgba(253,230,138,.35); }
.sombra-pared { position:absolute; left:400px; top:820px; width:220px; height:480px; opacity:0; filter:blur(6px); transform-origin:50% 100%; }
.sombra-pared .silueta { opacity:.85; }
`,
});
