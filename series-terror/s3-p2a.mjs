// Serie 3 · «El pueblo que no sale en el mapa» · Parte 2 · ganó la A (entrega el paquete)
// Versión con resumen de la parte 1, voz propia de Dani, la anciana y la camarera, y más acción y suspenso.
import * as T from "../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido, frase, seg } = T;

const DANI = { camiseta: "#9a3412", pantalon: "#292524", pelo: "#1c1917", piel: "#d9a77f", gorra: "#1c1917" };
const ANCIANA = { camiseta: "#44403c", pantalon: "#292524", pelo: "#e7e5e4", piel: "#e0b896", melena: true };
const CAMARERA = { camiseta: "#7f1d1d", pantalon: "#1c1917", pelo: "#44403c", piel: "#d6a682", melena: true };

const conObjeto = (pjHtml, objeto) => pjHtml.replace(/<\/svg><\/div><\/div>$/, `</svg>${objeto}</div></div>`);
const PAQ = (id, x = 62, y = 236) => `<div class="paq-mano" id="${id}" style="left:${x}px; top:${y}px">${T.icono("package", { size: 60, color: "#78350f", stroke: 2.2 })}</div>`;
const casas = (semilla) => {
  const r = T.rng(semilla); let s = "";
  for (let i = 0; i < 6; i++) { const w = 150 + Math.round(r() * 90), h = 180 + Math.round(r() * 160); s += `<div class="casa" style="width:${w}px; height:${h}px"><i class="tejado"></i>${r() > 0.75 ? '<i class="ventanita"></i>' : ""}</div>`; }
  return s;
};
const reloj = (id, { x, y, d = 260, marco = "#57534e" } = {}) => `<svg id="${id}" class="reloj-a" style="left:${x}px; top:${y}px" width="${d}" height="${d}" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="46" fill="#e7e5e4" stroke="${marco}" stroke-width="6"/>
  ${Array.from({ length: 12 }, (_, i) => `<line x1="50" y1="9" x2="50" y2="15" stroke="#292524" stroke-width="2.4" transform="rotate(${i * 30} 50 50)"/>`).join("")}
  <line x1="50" y1="50" x2="50" y2="26" stroke="#1c1917" stroke-width="5" stroke-linecap="round" transform="rotate(182 50 50)"/>
  <line x1="50" y1="50" x2="50" y2="14" stroke="#1c1917" stroke-width="3.2" stroke-linecap="round" transform="rotate(24 50 50)"/>
  <circle cx="50" cy="50" r="3.5" fill="${T.ROJO}"/></svg>`;
const htmlVapor = (id, x, y, esc = 1) => `<svg class="vapor" style="left:${x}px; top:${y}px; transform:scale(${esc})" viewBox="0 0 120 160" width="120" height="160" overflow="visible">
  ${[0, 1, 2].map((k) => `<path id="${id}-v${k}" d="M${30 + k * 30} 150 C${10 + k * 30} 110 ${50 + k * 30} 80 ${30 + k * 30} 40" stroke="#e7e5e4" stroke-width="10" stroke-linecap="round" fill="none" opacity="0"/>`).join("")}</svg>`;
function vapor(id, t0, t1) {
  const vueltas = Math.max(1, Math.floor((t1 - t0) / 1.4));
  [0, 1, 2].forEach((k) => add(`tl.fromTo("#${id}-v${k}", {opacity:0, y:0}, {opacity:0.7, y:-90, duration:0.7, ease:"sine.out", yoyo:true, repeat:${vueltas * 2 - 1}, immediateRender:false}, ${r3(t0 + k * 0.35)});`));
}
function llamar(pj, t) {
  pose(pj, t, { bD: -60, aD: -80, dur: 0.2 });
  for (let k = 0; k < 3; k++) { add(`tl.to("#${pj}-anteD", {rotation:-50, svgOrigin:"161 240", duration:0.09, yoyo:true, repeat:1}, ${r3(t + 0.25 + k * 0.22)});`); sfx("t-puerta", t + 0.3 + k * 0.22); }
}
const dSeg = (re) => { const x = T.segs("dani").find((s) => re.test(s.texto)); if (!x) throw new Error("dani: " + re); return x; };

export function construir(dir, correcciones = {}) {
  T.iniciarTerror(dir, { correcciones: { ni: "Dani", Danny: "Dani", "Danny?": "Dani?", "Danny.": "Dani.", ...correcciones } });
  const F = (s, n) => frase(s, n);
  const tGano = F("Ganó").ini - 0.25;
  const tL1 = seg("dani", 1).ini - 0.35;
  const tLlama = F("llama a la puerta").ini;
  const tMira = F("mira la etiqueta").ini - 0.3;
  const sNombre = dSeg(/Es mi nombre/);
  const tComun = F("No hay cobertura").ini - 0.3;
  const tReloj = F("reloj del móvil").ini - 0.2;
  const sSenal = dSeg(/raya de señal/);
  const tBar = F("En el bar").ini - 0.3;
  const sAqui = seg("camarera", 1);
  const sNoche = seg("camarera", 2);
  const sInv = dSeg(/Un invitado/);
  const tPregunta = F("Qué hace").ini - 0.1;

  // ================================================ RESUMEN DE LA PARTE 1
  const tGps = F("Su GPS").ini - 0.2;
  const tRelojes = F("Todos los relojes").ini - 0.2;
  const tNino = F("un niño").ini - 0.2;
  T.escena("r1", `
    <div class="atardecer"></div><div class="carretera"></div>
    <div class="furgo" style="left:520px; top:1000px"><i class="cabina"></i><i class="rueda r1"></i><i class="rueda r2"></i><i class="faro"></i></div>
    ${T.pj("r1-dani", "dani0", 230, 900, 1.25, DANI)}
    <div class="paquete" style="left:300px; top:1170px">${T.icono("package", { size: 90, color: "#78350f", stroke: 2.2 })}</div>`);
  T.cortar("r1", 0, { tipo: "seco" });
  vidaPersonaje("dani0", 0, tGps, 2);
  pose("dani0", 0.01, { bI: 20, aI: -60, dur: 0.01 });
  T.empuje("r1", 0, tGps, { de: 1, a: 1.15, origen: "40% 60%" });

  T.escena("r2", `
    <div class="gps">
      <svg class="gps-mapa" viewBox="0 0 600 900" width="600" height="900">
        <rect width="600" height="900" fill="#0f172a"/>
        ${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 110}" x2="600" y2="${i * 110 + 60}" stroke="#1e293b" stroke-width="18"/>`).join("")}
        <path id="r2-ruta" d="M300 860 L300 640 L180 520 L220 330 L360 230" fill="none" stroke="#38bdf8" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
        <circle cx="300" cy="860" r="20" fill="#38bdf8"/>
      </svg>
      <div class="gps-pin" id="r2-pin">${T.icono("map-pin", { size: 110, color: "#ef4444", stroke: 2.4 })}</div>
      <div class="gps-dest" id="r2-dest">San Albino</div>
      <div class="sin-res" id="r2-sin" style="top:auto; bottom:220px; font-size:64px">NO SALE EN EL MAPA</div>
    </div>`, { fondo: "#05060a" });
  T.cortar("r2", tGps, { tipo: "glitch" });
  T.empuje("r2", tGps, tRelojes, { de: 1, a: 1.1 });
  add(`tl.to("#r2-ruta", {attr:{"stroke-dashoffset":0}, duration:1.4, ease:"power1.inOut"}, ${r3(tGps + 0.3)});`);
  T.aparecer("#r2-pin", P("albino") - 0.3, { desde: "y:-80", dur: 0.4, ease: "bounce.out" });
  T.aparecer("#r2-dest", P("albino") - 0.2, { desde: "y:20", dur: 0.3, sonido: "notificacion" });
  T.aparecer("#r2-sin", P(["ningún", "ningun"]) - 0.1, { desde: "scale:1.4", dur: 0.25, ease: "power4.out" });
  T.glitch(P("mapa") - 0.05);

  T.escena("r3", `
    ${reloj("r3-r1", { x: 330, y: 470, d: 420, marco: "#78716c" })}
    ${reloj("r3-r2", { x: 90, y: 960, d: 300 })}
    ${reloj("r3-r3", { x: 690, y: 960, d: 300 })}
    <div class="texto-miedo rojo" id="r3-hora" style="top:1330px; font-size:190px">6:04</div>`, { fondo: "#0a0807" });
  T.cortar("r3", tRelojes, { tipo: "glitch" });
  T.empuje("r3", tRelojes, tNino, { de: 1, a: 1.08 });
  ["#r3-r1", "#r3-r2", "#r3-r3"].forEach((s, i) => T.aparecer(s, tRelojes + 0.2 + i * 0.35, { desde: "scale:0.7", dur: 0.35, sonido: "clic" }));
  T.aparecer("#r3-hora", T.Pdesde(["seis", "6"], tRelojes) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.susto(T.Pdesde(["cuatro", "4"], tRelojes) - 0.05, { fuerza: 0.5 });

  const sLlevas = F("llevas aquí");
  const tx = "Llevas aquí desde ayer.";
  T.escena("r4", `
    <div class="cielo-n"></div>
    <div class="fila-casas izq">${casas(5)}</div><div class="fila-casas der">${casas(11)}</div>
    <div class="calle"></div><div class="niebla-baja"></div>
    <div class="nino" id="r4-nino">${T.silueta("r4-sil", 0, 0, 1, { ojos: "#e0f2fe", nino: true })}</div>
    <div class="texto-miedo" id="r4-txt" style="top:1440px; font-size:56px">«${T.escribirTexto("r4-t", sLlevas.ini, tx, { cps: tx.length / Math.max(0.8, sLlevas.fin - sLlevas.ini) })}»</div>`, { fondo: "#050608" });
  T.cortar("r4", tNino, { tipo: "negro" });
  add(`tl.fromTo("#r4-nino", {scale:0.45, y:-120, opacity:0}, {scale:0.6, y:-60, opacity:1, duration:0.9, ease:"sine.out", immediateRender:false}, ${r3(tNino + 0.1)});`);
  add(`tl.to("#r4-nino", {scale:1.5, y:120, duration:1.4, ease:"power2.in"}, ${r3(sLlevas.ini - 0.2)});`);
  T.aparecer("#r4-txt", sLlevas.ini - 0.05, { dur: 0.2 });
  sfx("t-susurro", sLlevas.ini - 0.1);
  T.susto(sLlevas.fin - 0.3, { fuerza: 0.6 });
  T.resumen(0, tGano);

  // ================================================ «GANÓ LA A»
  T.introParte({ parte: 2, rama: "a", titulo: "EL PUEBLO QUE NO SALE EN EL MAPA", t0: tGano });

  // ================================================ A1 · Dani, decidido: camina con el paquete, llama… abre una anciana que sabe su nombre
  const sGracias = seg("anciana", 1);
  const sComo = dSeg(/Cómo sabe/);
  T.escena("a1", `
    <div class="fachada"></div>
    <div class="farolillo" id="a1-farol"></div>
    <div class="marco-c"><div class="interior"></div>
      ${T.pj("a1-anc", "anciana", 80, 330, 1.35, ANCIANA, { espejo: true })}
      <div class="hoja3d" id="a1-hoja"><i class="pomo-c"></i></div></div>
    ${conObjeto(T.pj("a1-dani", "dani", 120, 980, 1.4, DANI), PAQ("a1-paq"))}`, { fondo: "#07080c" });
  T.cortar("a1", tL1, { tipo: "negro" });
  pose("dani", 0.01, { bI: -30, bD: 30, aI: -70, aD: 70, dur: 0.01 });
  T.colocar("a1-dani", -320, 0);
  // habla mientras camina hacia la puerta
  const tLlega = T.andar("dani", "a1-dani", tL1, tLlama + 0.4, { x0: -320, x1: 60, paso: 0.34 });
  add(`tl.set(["#dani-brazoI", "#dani-brazoD"], {rotation:0}, ${r3(tL1)});`);
  pose("dani", tL1 + 0.02, { bI: -30, bD: 30, aI: -70, aD: 70, dur: 0.01 });
  T.voz("dani", "dani", tL1, tLlama);
  pose("dani", tLlega, { bI: -30, aI: -70, dur: 0.2 });
  llamar("dani", tLlega + 0.05);
  pose("dani", tLlega + 1.0, { bD: 30, aD: 70, dur: 0.25 });
  const tAbre = F("anciana abre").ini + 0.3;
  T.abrirPuerta("#a1-hoja", tAbre, { dur: 1.0 });
  T.parpadeo("#a1-farol", tAbre + 0.2, { veces: 3 });
  vidaPersonaje("anciana", tL1, tMira, 3);
  pose("anciana", sGracias.ini - 0.3, { cejas: 2, boca: BOCA.sonrisa, dur: 0.2 });
  T.voz("anciana", "anciana", sGracias.ini - 0.05, sGracias.fin + 0.05, { cerrada: BOCA.sonrisa });
  T.inclinar("anciana", sGracias.ini, -6, 0.5);
  sfx("t-susurro", sGracias.ini);
  pose("dani", sComo.ini - 0.2, { cejas: -7, boca: BOCA.oh, dur: 0.2 });
  T.voz("dani", "dani", sComo.ini - 0.05, tMira, { cerrada: BOCA.oh });
  add(`tl.to("#a1-dani", {x:10, duration:0.35, ease:"power2.out"}, ${r3(sComo.ini)});`);
  T.miedo("dani", sComo.ini, tMira);
  T.empuje("a1", tL1, tMira, { de: 1, a: 1.15, origen: "55% 50%" });

  // ================================================ A2 · la etiqueta: PARA DANI · FECHA AYER
  T.escena("a2", `
    <div class="caja-grande" id="a2-caja"><i class="cinta"></i>
      <div class="etiqueta-env">
        <div class="et-fila"><span>PARA:</span> <b id="a2-para">DANI</b></div>
        <div class="et-fila"><span>DIRECCIÓN:</span> <b>SAN ALBINO</b></div>
        <div class="et-fila"><span>FECHA:</span> <b class="sello-ayer" id="a2-ayer">AYER</b></div>
        <div class="codigo"></div>
      </div></div>
    <div class="mano-l"></div><div class="mano-r"></div>`, { fondo: "#0f0b07" });
  T.cortar("a2", tMira, { tipo: "seco" });
  add(`tl.fromTo("#a2-caja", {rotation:-14, scale:0.85, y:80}, {rotation:0, scale:1, y:0, duration:0.9, ease:"power2.out", immediateRender:false}, ${r3(tMira + 0.1)});`);
  T.empuje("a2", tMira, sNombre.ini - 0.3, { de: 1, a: 1.18, origen: "50% 45%" });
  const tMismo = T.Pdesde("mismo", tMira);
  add(`tl.to("#a2-para", {backgroundColor:"${T.ROJO}", color:"#fff", duration:0.15}, ${r3(tMismo - 0.1)});`);
  sfx("t-latido", tMismo); sacudir("#a2-caja", tMismo, { x: 5, veces: 5 });
  const tAyer = T.Pdesde("ayer", tMira);
  T.aparecer("#a2-ayer", tAyer - 0.05, { desde: "scale:2.2, rotation:-25", dur: 0.18, ease: "power4.out" });
  T.susto(tAyer + 0.05, { fuerza: 0.8 });

  // ================================================ A3 · Dani con la caja: «Es mi nombre. Es mi dirección. Yo no he pedido nada.»
  T.escena("a3", `
    <div class="fachada"></div><div class="farolillo" style="left:800px"></div>
    ${conObjeto(T.pj("a3-dani", "dani1", 430, 1180, 2.4, DANI), PAQ("a3-paq", 62, 236))}`, { fondo: "#07080c" });
  T.cortar("a3", sNombre.ini - 0.3, { tipo: "seco" });
  pose("dani1", sNombre.ini - 0.3, { bI: -30, bD: 30, aI: -70, aD: 70, cejas: -8, boca: BOCA.oh, dur: 0.01 });
  T.voz("dani1", "dani", sNombre.ini - 0.1, tComun, { cerrada: BOCA.oh });
  T.miedo("dani1", sNombre.ini, tComun);
  sacudir("#a3-paq", sNombre.ini + 0.2, { x: 3, veces: 30 });
  add(`tl.to("#dani1-cabeza", {rotation:-10, svgOrigin:"110 170", duration:0.4, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(sNombre.ini + 0.5)});`);
  T.oscurecer(sNombre.ini, 0.3, 1.2);
  T.empuje("a3", sNombre.ini - 0.3, tComun, { de: 1, a: 1.12, origen: "50% 35%" });

  // ================================================ C1 · sin cobertura: levanta el móvil buscando señal
  T.escena("c1", `
    <div class="cielo-n"></div>
    <div class="fila-casas izq">${casas(5)}</div><div class="fila-casas der">${casas(11)}</div>
    <div class="calle"></div>
    ${conObjeto(T.pj("c1-dani", "dani2", 430, 1000, 1.45, DANI), `<div class="movil-alto"></div>`)}
    <div class="sin-burbuja" id="c1-sin">${T.icono("signal-zero", { size: 56, color: "#fff" })} Sin servicio</div>`, { fondo: "#05060a" });
  T.cortar("c1", tComun, { tipo: "negro" });
  T.oscurecer(tComun, 0, 0.3);
  pose("dani2", tComun, { bD: -165, aD: -10, cejas: -4, dur: 0.4 });
  vidaPersonaje("dani2", tComun, tReloj, 14);
  const vueltas = (a, b) => Math.max(1, Math.floor((b - a) / 0.9));
  add(`tl.fromTo("#c1-dani", {x:-60}, {x:60, duration:0.9, ease:"sine.inOut", yoyo:true, repeat:${vueltas(tComun, tReloj)}, immediateRender:false}, ${r3(tComun + 0.3)});`);
  T.aparecer("#c1-sin", T.Pdesde("cobertura", tComun) - 0.1, { desde: "y:20", dur: 0.3, sonido: "t-estatica" });
  T.empuje("c1", tComun, tReloj, { de: 1, a: 1.1 });

  T.escena("c1b", `
    <div class="movil" style="left:240px; top:440px; width:600px; height:1180px">
      <div class="movil-pant sin-serv"><div class="sv-ico">${T.icono("signal-zero", { size: 130, color: "#94a3b8" })}</div>
        <div class="sv-t">Sin servicio</div>
        <div class="sv-hora" id="c1-hora">6:04</div></div></div>`, { fondo: "#0a0b10" });
  T.cortar("c1b", tReloj, { tipo: "seco" });
  T.empuje("c1b", tReloj, sSenal.ini - 0.3, { de: 1, a: 1.12 });
  T.aparecer("#c1-hora", T.Pdesde(["seis", "6"], tReloj) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.susto(T.Pdesde(["cuatro", "4", "6:04"], tReloj) - 0.05, { fuerza: 0.5 });

  // C1c · «Venga, una raya de señal. Solo una.» — sube el móvil más alto, de puntillas
  T.escena("c1c", `
    <div class="cielo-n"></div>
    <div class="fila-casas izq">${casas(7)}</div><div class="fila-casas der">${casas(13)}</div>
    <div class="calle"></div>
    ${conObjeto(T.pj("c1c-dani", "dani3", 430, 1100, 1.9, DANI), `<div class="movil-alto"></div>`)}`, { fondo: "#05060a" });
  T.cortar("c1c", sSenal.ini - 0.3, { tipo: "seco" });
  pose("dani3", sSenal.ini - 0.3, { bD: -165, aD: -10, cejas: -7, dur: 0.01 });
  T.voz("dani3", "dani", sSenal.ini - 0.1, tBar);
  add(`tl.fromTo("#c1c-dani", {y:0}, {y:-30, duration:0.35, ease:"sine.inOut", yoyo:true, repeat:${Math.max(1, Math.floor((tBar - sSenal.ini) / 0.35))}, immediateRender:false}, ${r3(sSenal.ini)});`);
  add(`tl.fromTo("#dani3-cabeza", {rotation:-8, svgOrigin:"110 170"}, {rotation:8, svgOrigin:"110 170", duration:0.5, ease:"sine.inOut", yoyo:true, repeat:${Math.max(1, Math.floor((tBar - sSenal.ini) / 0.5))}, immediateRender:false}, ${r3(sSenal.ini)});`);
  T.empuje("c1c", sSenal.ini - 0.3, tBar, { de: 1, a: 1.1, origen: "50% 30%" });

  // ================================================ C2 · el bar: entra, la camarera le desliza un café que no ha pedido
  T.escena("c2", `
    <div class="bar-fondo"><i class="estante"></i><i class="estante e2"></i><i class="lamp-bar"></i></div>
    ${T.pj("c2-cam", "camarera", 640, 760, 1.35, CAMARERA, { espejo: true })}
    <div class="barra"></div>
    ${T.pj("c2-dani", "dani4", 90, 960, 1.45, DANI)}
    <div class="taza-g" id="c2-taza" style="left:420px; top:1180px"><div class="taza-bar"><i class="asa-b"></i></div>${htmlVapor("c2", -10, -150, 0.9)}</div>`, { fondo: "#120c08" });
  T.cortar("c2", tBar, { tipo: "seco" });
  vidaPersonaje("camarera", tBar, sAqui.ini, 4);
  T.colocar("c2-dani", -300, 0);
  const tSent = T.andar("dani4", "c2-dani", tBar, T.Pdesde("mujer", tBar) + 0.1, { x0: -300, x1: 0, paso: 0.3 });
  vidaPersonaje("dani4", tSent, sAqui.ini, 5);
  const tCafe = T.Pdesde(["café", "cafe"], tBar) - 0.35;
  pose("camarera", tCafe - 0.2, { bD: -70, aD: -10, dur: 0.25 });
  add(`tl.set("#c2-taza", {opacity:0}, 0); tl.fromTo("#c2-taza", {x:300, opacity:1}, {x:0, opacity:1, duration:0.6, ease:"power3.out", immediateRender:false}, ${r3(tCafe)});`);
  sfx("t-platos", tCafe + 0.5);
  pose("camarera", tCafe + 0.7, { bD: 0, aD: 0, dur: 0.3 });
  vapor("c2", tCafe + 0.4, sAqui.ini + 0.3);
  const tPida = T.Pdesde("pida", tBar);
  pose("dani4", tPida - 0.2, { cejas: -6, boca: BOCA.oh });
  add(`tl.to("#dani4-cabeza", {rotation:8, svgOrigin:"110 170", duration:0.4}, ${r3(tPida - 0.2)});`);
  T.inclinar("camarera", sAqui.ini - 0.6, -8, 0.5);
  T.empuje("c2", tBar, sAqui.ini - 0.2, { de: 1, a: 1.1, origen: "50% 60%" });

  // ================================================ C3 · la camarera, en primer plano y con su voz: «Aquí nadie llega por casualidad.»
  const txC = "Aquí nadie llega por casualidad.";
  T.escena("c3", `
    <div class="bar-fondo"><i class="lamp-bar"></i></div>
    ${T.pj("c3-cam", "camarera2", 430, 1406, 2.8, CAMARERA)}
    <div class="texto-miedo" id="c3-txt" style="top:1500px; font-size:60px">«${T.escribirTexto("c3-t", sAqui.ini, txC, { cps: txC.length / Math.max(0.8, sAqui.fin - sAqui.ini) })}»</div>`, { fondo: "#120c08" });
  T.cortar("c3", sAqui.ini - 0.2, { tipo: "negro" });
  pose("camarera2", sAqui.ini - 0.2, { cejas: -4, boca: BOCA.sonrisa, dur: 0.01 });
  vidaPersonaje("camarera2", sAqui.ini, sNoche.ini, 6);
  T.voz("camarera2", "camarera", sAqui.ini - 0.05, sNoche.ini - 0.1, { cerrada: BOCA.sonrisa });
  T.aparecer("#c3-txt", sAqui.ini - 0.05, { dur: 0.2 });
  sfx("t-susurro", sAqui.ini);
  T.oscurecer(sAqui.ini, 0.4, 1);
  T.empuje("c3", sAqui.ini - 0.2, sNoche.ini - 0.2, { de: 1, a: 1.2, origen: "50% 40%" });

  // ================================================ C4 · la fiesta: los vecinos salen… «y la fiesta necesita un invitado»
  const banderines = Array.from({ length: 9 }, (_, i) => `<i style="left:${40 + i * 115}px; background:${["#b91c1c", "#ca8a04", "#15803d", "#1d4ed8"][i % 4]}"></i>`).join("");
  const VEC = [[-420, 40], [-300, 230], [420, 640], [300, 830], [0, 435]];
  const tInvitado = T.Pdesde("invitado", sNoche.ini);
  T.escena("c4", `
    <div class="cielo-n"></div>
    <div class="fila-casas izq">${casas(5)}</div><div class="fila-casas der">${casas(11)}</div>
    <div class="calle"></div>
    <div class="guirnalda" id="c4-g">${banderines}</div>
    ${VEC.map(([, x], k) => `<div class="vecino" id="c4-v${k}" style="left:${x}px">${T.silueta(`c4-s${k}`, 0, 0, 0.9 + (k % 2) * 0.15, { ojos: "#fde68a" })}</div>`).join("")}
    <div class="texto-miedo rojo" id="c4-t" style="top:1500px; font-size:96px">UN INVITADO</div>`, { fondo: "#05060a" });
  T.cortar("c4", sNoche.ini - 0.2, { tipo: "glitch" });
  T.oscurecer(sNoche.ini - 0.2, 0, 0.3);
  T.aparecer("#c4-g", sNoche.ini, { desde: "y:-60", dur: 0.5 });
  add(`tl.fromTo("#c4-g", {rotation:-2}, {rotation:2, transformOrigin:"50% 0", duration:0.8, ease:"sine.inOut", yoyo:true, repeat:5, immediateRender:false}, ${r3(sNoche.ini + 0.4)});`);
  VEC.forEach(([dx], k) => {
    const t0 = sNoche.ini + 0.2 + k * 0.35, t1 = tInvitado - 0.3;
    add(`tl.fromTo("#c4-v${k}", {x:${dx}, opacity:0}, {x:0, opacity:1, duration:${r3(t1 - t0)}, ease:"sine.out", immediateRender:false}, ${r3(t0)});`);
    add(`tl.fromTo("#c4-v${k}", {y:0}, {y:-10, duration:0.3, ease:"sine.inOut", yoyo:true, repeat:${Math.max(1, Math.floor((t1 - t0) / 0.3))}, immediateRender:false}, ${r3(t0)});`);
  });
  sfx("t-susurro", tInvitado - 1.2);
  add(`tl.to("#c4 .vecino circle", {fill:"${T.ROJO}", duration:0.1}, ${r3(tInvitado)});`);
  T.aparecer("#c4-t", tInvitado - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.susto(tInvitado + 0.1);
  T.empuje("c4", sNoche.ini - 0.2, sInv.ini - 0.3, { de: 1, a: 1.2, origen: "50% 60%" });

  // ================================================ C5 · Dani rodeado de ojos rojos: «¿Un invitado? ¿Por qué me miran todos así?»
  const RODEO = [[40, 980, 0.9], [230, 900, 0.75], [700, 900, 0.75], [880, 980, 0.9], [-60, 1150, 1.1], [960, 1150, 1.1]];
  T.escena("c5", `
    <div class="cielo-n"></div><div class="calle"></div>
    ${RODEO.map(([x, y, s], k) => `<div class="vecino" id="c5-v${k}" style="left:${x}px; top:${y}px; opacity:1">${T.silueta(`c5-s${k}`, 0, 0, s, { ojos: T.ROJO })}</div>`).join("")}
    ${T.pj("c5-dani", "dani5", 430, 1020, 1.6, DANI)}`, { fondo: "#05060a" });
  T.cortar("c5", sInv.ini - 0.3, { tipo: "seco" });
  pose("dani5", sInv.ini - 0.3, { cejas: -9, boca: BOCA.oh, bI: -25, bD: 25, dur: 0.01 });
  T.voz("dani5", "dani", sInv.ini - 0.1, tPregunta, { cerrada: BOCA.oh });
  T.miedo("dani5", sInv.ini, tPregunta);
  add(`tl.fromTo("#dani5-cabeza", {rotation:-14, svgOrigin:"110 170"}, {rotation:14, svgOrigin:"110 170", duration:0.45, ease:"sine.inOut", yoyo:true, repeat:${Math.max(1, Math.floor((tPregunta - sInv.ini) / 0.45))}, immediateRender:false}, ${r3(sInv.ini + 0.2)});`);
  RODEO.forEach((_, k) => add(`tl.to("#c5-v${k}", {x:${k % 2 ? -40 : 40}, duration:${r3(tPregunta - sInv.ini)}, ease:"sine.in"}, ${r3(sInv.ini)});`));
  latido("#c5 .vecino", sInv.fin, 1.06);
  T.oscurecer(sInv.ini, 0.4, 1.5);
  T.empuje("c5", sInv.ini - 0.3, tPregunta, { de: 1, a: 1.18, origen: "50% 50%" });
  sfx("t-subida", tPregunta - 1.4);

  T.oscurecer(tPregunta - 0.2, 0, 0.2);
  T.tarjetaVoto({
    pregunta: "¿QUÉ HACE DANI?",
    a: { txt: "Se queda a la fiesta", icono: "party-popper" },
    b: { txt: "Se esconde en la furgoneta hasta que amanezca", icono: "truck" },
    tPregunta, tA: F("Opción a").ini - 0.1, tB: F("Opción be").ini - 0.1, tVota: F("Vota").ini, parte: 3,
  });

  T.escribirTerror({
    rojas: ["albino", "ningún", "ayer", "mismo", "nombre", "cobertura", "seis", "cuatro", "6", "4", "6:04", "pida", "nadie", "casualidad", "fiesta", "invitado"],
    clave: ["vota"],
    css: `
.cielo-n { position:absolute; inset:0; background:linear-gradient(180deg,#0b1020,#05060a 60%); }
.luna-p { position:absolute; left:780px; top:480px; width:120px; height:120px; border-radius:50%; background:#e0e7ff; box-shadow:0 0 90px rgba(224,231,255,.6); }
.fila-casas { position:absolute; top:760px; display:flex; align-items:flex-end; gap:16px; height:520px; }
.fila-casas.izq { left:-80px; transform:skewY(10deg); } .fila-casas.der { right:-80px; transform:skewY(-10deg); flex-direction:row-reverse; }
.casa { position:relative; flex:none; background:#111115; border:4px solid #1c1c22; }
.tejado { position:absolute; left:-14px; right:-14px; top:-70px; height:70px; background:#0b0b0e; clip-path:polygon(50% 0, 100% 100%, 0 100%); }
.ventanita { position:absolute; left:30%; top:30%; width:44px; height:54px; background:#fcd34d; box-shadow:0 0 30px rgba(252,211,77,.6); }
.calle { position:absolute; left:0; right:0; top:1280px; bottom:0; background:linear-gradient(180deg,#141418,#08080a); clip-path:polygon(40% 0, 60% 0, 100% 100%, 0 100%); }
.fachada { position:absolute; inset:0; background:linear-gradient(180deg,#1c1917,#0c0a09); }
.farolillo { position:absolute; left:440px; top:520px; width:60px; height:80px; border-radius:10px; background:#fde68a; box-shadow:0 0 120px 50px rgba(253,230,138,.35); }
.marco-c { position:absolute; left:560px; top:620px; width:400px; height:860px; border:14px solid #57534e; border-bottom:none; background:#0c0a09; }
.interior { position:absolute; inset:0; background:linear-gradient(180deg,#fcd34d,#92400e); opacity:.75; }
.hoja3d { position:absolute; inset:0; background:#3b2412; border:10px solid #1c120a; }
.pomo-c { position:absolute; right:30px; top:50%; width:32px; height:32px; border-radius:50%; background:#a8a29e; }
.paq-mano { position:absolute; width:96px; height:86px; border-radius:10px; background:#d97706; border:4px solid #92400e; display:flex; align-items:center; justify-content:center; }
.caja-grande { position:absolute; left:90px; top:420px; width:900px; height:1180px; border-radius:20px; background:linear-gradient(135deg,#b45309,#92400e); }
.cinta { position:absolute; left:400px; top:0; bottom:0; width:100px; background:rgba(254,243,199,.35); }
.etiqueta-env { position:absolute; left:90px; top:300px; width:720px; padding:40px 44px; border-radius:16px; background:#fafaf9; color:#1c1917; box-shadow:0 20px 40px rgba(0,0,0,.4); }
.et-fila { font-size:52px; font-weight:800; margin-bottom:26px; display:flex; gap:20px; align-items:center; }
.et-fila span { color:#57534e; } .et-fila b { font-weight:900; padding:0 12px; border-radius:10px; }
.sello-ayer { color:${T.ROJO}; border:8px solid ${T.ROJO}; font-size:80px; transform:rotate(-8deg); opacity:0; }
.codigo { height:110px; margin-top:20px; background:repeating-linear-gradient(90deg,#1c1917 0 6px, transparent 6px 12px, #1c1917 12px 16px, transparent 16px 26px); }
.mano-l, .mano-r { position:absolute; top:1300px; width:220px; height:120px; border-radius:60px; background:#d9a77f; box-shadow:0 10px 20px rgba(0,0,0,.4); }
.mano-l { left:20px; } .mano-r { right:20px; }
.fondo-scroll { position:absolute; left:0; top:700px; display:flex; align-items:flex-end; gap:30px; height:560px; }
.carretera-l { position:absolute; left:0; right:0; top:1260px; height:300px; background:#141210; overflow:hidden; }
.lineas { position:absolute; left:0; top:140px; width:40000px; height:18px; background:repeating-linear-gradient(90deg,#e7e5e4 0 120px, transparent 120px 260px); opacity:.6; }
.furgo-l { position:absolute; left:300px; top:1060px; width:480px; height:250px; border-radius:30px 70px 16px 16px; background:#d6d3d1; border:6px solid #57534e; }
.cabina { position:absolute; right:24px; top:26px; width:130px; height:90px; border-radius:10px 40px 10px 10px; background:#1e293b; }
.rueda { position:absolute; bottom:-50px; width:100px; height:100px; border-radius:50%; background:#0c0a09; border:12px solid #44403c; }
.rueda b { position:absolute; left:50%; top:4px; width:8px; height:30px; margin-left:-4px; background:#a8a29e; }
.r1 { left:56px; } .r2 { right:66px; }
.faro { position:absolute; right:-6px; top:150px; width:30px; height:40px; border-radius:8px; background:#fde68a; }
.haz-l { position:absolute; left:470px; top:110px; width:420px; height:150px; background:linear-gradient(90deg, rgba(254,243,199,.35), transparent); clip-path:polygon(0 35%, 100% 0, 100% 100%, 0 65%); }
.reloj-coche { position:absolute; left:340px; top:480px; padding:10px 26px; border-radius:14px; background:#020617; color:#38bdf8; font-size:80px; font-weight:900; opacity:0; text-shadow:0 0 20px rgba(56,189,248,.8); }
.asfalto { position:absolute; left:0; right:0; top:900px; bottom:0; background:linear-gradient(180deg,#0c0c10,#1a1a20); clip-path:polygon(46% 0, 54% 0, 100% 100%, 0 100%); }
.haz { position:absolute; left:0; right:0; top:900px; bottom:0; background:radial-gradient(ellipse 60% 70% at 50% 100%, rgba(254,243,199,.22), transparent 70%); }
.salpicadero { position:absolute; left:-40px; right:-40px; top:1520px; height:500px; background:#0a0a0c; border-top:12px solid #1c1c22; border-radius:80px 80px 0 0; }
.volante { position:absolute; left:290px; top:-170px; width:440px; height:440px; border-radius:50%; border:44px solid #18181b; border-top-color:#27272a; }
.cartel { position:absolute; left:140px; top:620px; width:800px; height:340px; border-radius:24px; background:#166534; border:12px solid #f5f5f4; display:flex; flex-direction:column; align-items:center; justify-content:center; opacity:0; transform-origin:50% 100%; }
.cartel-t { font-size:62px; font-weight:900; color:#f5f5f4; } .cartel-n { font-size:110px; font-weight:900; color:#fff; }
.poste { position:absolute; top:330px; width:24px; height:420px; background:#a8a29e; } .poste.p1 { left:150px; } .poste.p2 { right:150px; }
.circuito { position:absolute; left:160px; top:480px; }
.orbita { position:absolute; left:160px; top:480px; width:760px; height:760px; }
.mini-furgo { position:absolute; left:325px; top:-6px; width:110px; height:110px; }
.pueblo-c { position:absolute; left:475px; top:795px; }
.movil-alto { position:absolute; left:163px; top:-30px; width:56px; height:96px; border-radius:12px; background:#0b0b0f; border:4px solid #27272a; box-shadow:0 0 40px rgba(165,180,252,.7); }
.sin-burbuja { position:absolute; left:250px; top:600px; padding:16px 30px; border-radius:24px; background:${T.ROJO}; color:#fff; font-size:56px; font-weight:900; display:flex; gap:16px; align-items:center; opacity:0; }
.sin-serv { justify-content:center; gap:40px; padding-top:0; }
.sv-t { font-size:78px; font-weight:900; color:#cbd5e1; }
.sv-hora { font-size:200px; font-weight:900; color:#ef4444; opacity:0; text-shadow:0 0 50px rgba(239,68,68,.8); }
.bar-fondo { position:absolute; inset:0; background:linear-gradient(180deg,#2a1a10,#120c08); }
.estante { position:absolute; left:80px; right:80px; top:560px; height:20px; background:#5b3a1e; }
.estante.e2 { top:760px; }
.lamp-bar { position:absolute; left:440px; top:300px; width:200px; height:90px; border-radius:100px 100px 10px 10px; background:#fbbf24; box-shadow:0 60px 200px 70px rgba(251,191,36,.25); }
.barra { position:absolute; left:-40px; right:-40px; top:1260px; height:660px; background:linear-gradient(180deg,#5b3a1e,#2a1a10); border-top:24px solid #7c4a24; }
.taza-g { position:absolute; width:110px; height:100px; }
.taza-bar { position:absolute; inset:0; border-radius:8px 8px 34px 34px; background:#f5f5f4; }
.asa-b { position:absolute; right:-40px; top:20px; width:50px; height:56px; border:14px solid #f5f5f4; border-left:none; border-radius:0 30px 30px 0; }
.vapor { position:absolute; transform-origin:50% 100%; }
.guirnalda { position:absolute; left:0; right:0; top:620px; height:120px; opacity:0; border-top:4px solid #57534e; }
.guirnalda i { position:absolute; top:0; width:80px; height:100px; clip-path:polygon(0 0, 100% 0, 50% 100%); opacity:.85; }
.vecino { position:absolute; top:1000px; width:220px; height:480px; opacity:0; }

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
}
