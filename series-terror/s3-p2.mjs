// Serie 3 · «El pueblo que no sale en el mapa» · Parte 2 (rama a / b), con las acciones animadas.
import * as T from "../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido } = T;

const DANI = { camiseta: "#9a3412", pantalon: "#292524", pelo: "#1c1917", piel: "#d9a77f", gorra: "#1c1917" };
const ANCIANA = { camiseta: "#44403c", pantalon: "#292524", pelo: "#e7e5e4", piel: "#e0b896", melena: true };
const CAMARERA = { camiseta: "#7f1d1d", pantalon: "#1c1917", pelo: "#44403c", piel: "#d6a682", melena: true };
const OP = (n) => P(["opción", "opcion"], n);

/** Personaje con un objeto en las manos que se mueve con él (va dentro de su envoltorio). */
const conObjeto = (pjHtml, objeto) => pjHtml.replace(/<\/svg><\/div><\/div>$/, `</svg>${objeto}</div></div>`);
const PAQ = (id, x = 62, y = 236) => `<div class="paq-mano" id="${id}" style="left:${x}px; top:${y}px">${T.icono("package", { size: 60, color: "#78350f", stroke: 2.2 })}</div>`;

const casas = (semilla) => {
  const r = T.rng(semilla); let s = "";
  for (let i = 0; i < 6; i++) { const w = 150 + Math.round(r() * 90), h = 180 + Math.round(r() * 160); s += `<div class="casa" style="width:${w}px; height:${h}px"><i class="tejado"></i>${r() > 0.75 ? '<i class="ventanita"></i>' : ""}</div>`; }
  return s;
};
const htmlVapor = (id, x, y, esc = 1) => `<svg class="vapor" style="left:${x}px; top:${y}px; transform:scale(${esc})" viewBox="0 0 120 160" width="120" height="160" overflow="visible">
  ${[0, 1, 2].map((k) => `<path id="${id}-v${k}" d="M${30 + k * 30} 150 C${10 + k * 30} 110 ${50 + k * 30} 80 ${30 + k * 30} 40" stroke="#e7e5e4" stroke-width="10" stroke-linecap="round" fill="none" opacity="0"/>`).join("")}</svg>`;
function vapor(id, t0, t1) {
  const vueltas = Math.max(1, Math.floor((t1 - t0) / 1.4));
  [0, 1, 2].forEach((k) => add(`tl.fromTo("#${id}-v${k}", {opacity:0, y:0}, {opacity:0.7, y:-90, duration:0.7, ease:"sine.out", yoyo:true, repeat:${vueltas * 2 - 1}, immediateRender:false}, ${r3(t0 + k * 0.35)});`));
}
/** Llamar a la puerta: el brazo sube y golpea tres veces. */
function llamar(pj, t) {
  pose(pj, t, { bD: -60, aD: -80, dur: 0.2 });
  for (let k = 0; k < 3; k++) { add(`tl.to("#${pj}-anteD", {rotation:-50, svgOrigin:"161 240", duration:0.09, yoyo:true, repeat:1}, ${r3(t + 0.25 + k * 0.22)});`); sfx("t-puerta", t + 0.3 + k * 0.22); }
}

export function construir(dir, rama, correcciones = {}) {
  T.iniciarTerror(dir, { correcciones: { ni: "Dani", Danny: "Dani", "Danny?": "Dani?", ...correcciones } });
  const tDani = P("dani", 1) - 0.15;
  const tComun = P("cobertura") - 0.75;
  const tReloj = P("reloj") - 0.4;
  const tBar = P("bar") - 0.6;
  const tAqui = P(["aquí", "aqui"], 1) - 0.25;
  const tNoche = P("noche") - 0.5;
  const tPregunta = Math.max(T.Pantes("qué", P("hace") + 0.01), P("hace") - 0.45) - 0.1;

  T.introParte({ parte: 2, rama, titulo: "EL PUEBLO QUE NO SALE EN EL MAPA" });

  if (rama === "a") {
    // A1 · Dani camina hasta la casa con el paquete, llama, y la puerta se abre: una anciana
    const tMira = P("dani", 2) - 0.15;
    T.escena("a1", `
      <div class="fachada"></div>
      <div class="farolillo" id="a1-farol"></div>
      <div class="marco-c"><div class="interior"></div>
        ${T.pj("a1-anc", "anciana", 80, 330, 1.35, ANCIANA, { espejo: true })}
        <div class="hoja3d" id="a1-hoja"><i class="pomo-c"></i></div></div>
      ${conObjeto(T.pj("a1-dani", "dani", 120, 980, 1.4, DANI), PAQ("a1-paq"))}`, { fondo: "#07080c" });
    T.cortar("a1", tDani, { tipo: "negro" });
    pose("dani", 0.01, { bI: -30, bD: 30, aI: -70, aD: 70, dur: 0.01 });
    T.colocar("a1-dani", -320, 0);
    const tLlega = T.andar("dani", "a1-dani", tDani, P("paquete", 1) - 0.1, { x0: -320, x1: 60, paso: 0.28 });
    pose("dani", tLlega, { bI: -30, aI: -70, dur: 0.2 });
    llamar("dani", tLlega + 0.05);
    pose("dani", tLlega + 1.0, { bD: 30, aD: 70, dur: 0.25 });
    T.abrirPuerta("#a1-hoja", P("abre") - 0.2, { dur: 1.0 });
    vidaPersonaje("anciana", tDani, tMira, 3);
    pose("anciana", P("anciana") - 0.2, { cejas: -3, boca: BOCA.triste, dur: 0.01 });
    T.parpadeo("#a1-farol", P("puerta") - 0.1, { veces: 3 });
    pose("dani", P("puerta") + 0.2, { bI: -60, bD: 60, aI: -40, aD: 40, dur: 0.4 });
    T.empuje("a1", tDani, tMira, { de: 1, a: 1.12, origen: "55% 55%" });

    // A2 · Dani gira el paquete y lee la etiqueta: «PARA: DANI» «FECHA: AYER»
    T.escena("a2", `
      <div class="caja-grande" id="a2-caja"><i class="cinta"></i>
        <div class="etiqueta-env" id="a2-etq">
          <div class="et-fila"><span>PARA:</span> <b id="a2-para">DANI</b></div>
          <div class="et-fila"><span>DIRECCIÓN:</span> <b>SAN ALBINO</b></div>
          <div class="et-fila"><span>FECHA:</span> <b class="sello-ayer" id="a2-ayer">AYER</b></div>
          <div class="codigo"></div>
        </div></div>
      <div class="mano-l"></div><div class="mano-r"></div>`, { fondo: "#0f0b07" });
    T.cortar("a2", tMira, { tipo: "seco" });
    add(`tl.fromTo("#a2-caja", {rotation:-14, scale:0.85, y:80}, {rotation:0, scale:1, y:0, duration:0.9, ease:"power2.out", immediateRender:false}, ${r3(tMira + 0.1)});`);
    T.empuje("a2", tMira, tComun, { de: 1, a: 1.18, origen: "50% 45%" });
    add(`tl.to("#a2-para", {backgroundColor:"${T.ROJO}", color:"#fff", duration:0.15}, ${r3(P("mismo") - 0.1)});`);
    sfx("t-latido", P("mismo"));
    sacudir("#a2-caja", P("mismo"), { x: 5, veces: 5 });
    T.aparecer("#a2-ayer", P("ayer") - 0.05, { desde: "scale:2.2, rotation:-25", dur: 0.18, ease: "power4.out" });
    T.susto(P("ayer") + 0.05, { fuerza: 0.8 });
  } else {
    // B1 · Dani da media vuelta y conduce sin parar: la furgoneta avanza y el pueblo pasa de largo
    const tCartel = P("entonces") - 0.2;
    T.escena("b1", `
      <div class="cielo-n"></div><div class="luna-p"></div>
      <div class="fondo-scroll" id="b1-fondo">${casas(3)}${casas(9)}${casas(3)}${casas(9)}</div>
      <div class="carretera-l"><div class="lineas" id="b1-lin"></div></div>
      <div class="furgo-l" id="b1-furgo"><i class="cabina"></i><i class="rueda r1" id="b1-r1"><b></b></i><i class="rueda r2" id="b1-r2"><b></b></i><i class="faro"></i><i class="haz-l"></i></div>
      <div class="reloj-coche" id="b1-min">10 MIN</div>`, { fondo: "#05060a" });
    T.cortar("b1", tDani, { tipo: "negro" });
    const dur = r3(tCartel - tDani + 0.3);
    add(`tl.fromTo("#b1-fondo", {x:0}, {x:-1600, duration:${dur}, ease:"none", immediateRender:false}, ${r3(tDani)});`);
    add(`tl.fromTo("#b1-lin", {x:0}, {x:-${Math.round(dur * 900)}, duration:${dur}, ease:"none", immediateRender:false}, ${r3(tDani)});`);
    add(`tl.fromTo(["#b1-r1", "#b1-r2"], {rotation:0}, {rotation:${Math.round(dur * 900)}, duration:${dur}, ease:"none", immediateRender:false}, ${r3(tDani)});`);
    add(`tl.fromTo("#b1-furgo", {y:0}, {y:-6, duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${Math.round(dur / 0.12)}, immediateRender:false}, ${r3(tDani)});`);
    add(`tl.fromTo("#b1-furgo", {x:-500}, {x:0, duration:1.0, ease:"power2.out", immediateRender:false}, ${r3(tDani)});`);
    T.aparecer("#b1-min", P(["diez", "10"]) - 0.1, { desde: "scale:1.4", dur: 0.25 });
    sfx("t-subida", tDani);

    // B2 · el cartel aparece en los faros: «Bienvenido a San Albino»
    const tCirculo = P("dando") - 0.6;
    T.escena("b2", `
      <div class="cielo-n"></div>
      <div class="asfalto"></div><div class="haz" id="b2-haz"></div>
      <div class="cartel" id="b2-cartel"><div class="cartel-t">BIENVENIDO A</div><div class="cartel-n">SAN ALBINO</div><i class="poste p1"></i><i class="poste p2"></i></div>
      <div class="salpicadero"><div class="volante" id="b2-vol"></div></div>`, { fondo: "#05060a" });
    T.cortar("b2", tCartel, { tipo: "seco" });
    add(`tl.fromTo("#b2-cartel", {scale:0.3, y:-140}, {scale:1, y:0, duration:${r3(Math.max(0.6, tCirculo - tCartel))}, ease:"power1.in", immediateRender:false}, ${r3(tCartel)});`);
    T.aparecer("#b2-cartel", P("cartel") - 0.2, { dur: 0.4 });
    add(`tl.to("#b2-vol", {rotation:-40, duration:0.25, ease:"power2.out", yoyo:true, repeat:1}, ${r3(P("albino") - 0.1)});`);
    T.susto(P("albino") - 0.05, { fuerza: 0.6 });

    // B3 · está dando vueltas en círculo: la furgoneta gira y gira por la misma carretera
    T.escena("b3", `
      <svg class="circuito" viewBox="0 0 600 600" width="760" height="760">
        <circle cx="300" cy="300" r="230" fill="none" stroke="#1e293b" stroke-width="70"/>
        <circle id="b3-ruta" cx="300" cy="300" r="230" fill="none" stroke="#38bdf8" stroke-width="14" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" transform="rotate(-90 300 300)"/>
      </svg>
      <div class="orbita" id="b3-orb"><div class="mini-furgo">${T.icono("truck", { size: 110, color: "#f5f5f4", stroke: 2.2 })}</div></div>
      <div class="pueblo-c">${T.icono("house", { size: 130, color: "#a8a29e" })}</div>
      <div class="texto-miedo rojo" id="b3-t" style="top:1450px; font-size:110px">EN CÍRCULO</div>`, { fondo: "#05060a" });
    T.cortar("b3", tCirculo, { tipo: "glitch" });
    const dc = r3(Math.max(0.8, tComun - tCirculo));
    add(`tl.to("#b3-ruta", {attr:{"stroke-dashoffset":0}, duration:${dc}, ease:"none"}, ${r3(tCirculo)});`);
    add(`tl.fromTo("#b3-orb", {rotation:0}, {rotation:-720, transformOrigin:"50% 50%", duration:${dc}, ease:"none", immediateRender:false}, ${r3(tCirculo)});`);
    T.aparecer("#b3-t", P(["círculo", "circulo"]) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
    sfx("t-latido", P(["círculo", "circulo"]));
  }

  // ------------------------------------------------ C1 · sin cobertura: Dani levanta el móvil buscando señal
  T.escena("c1", `
    <div class="cielo-n"></div>
    <div class="fila-casas izq">${casas(5)}</div><div class="fila-casas der">${casas(11)}</div>
    <div class="calle"></div>
    ${conObjeto(T.pj("c1-dani", "dani2", 430, 1000, 1.45, DANI), `<div class="movil-alto" id="c1-mov"></div>`)}
    <div class="sin-burbuja" id="c1-sin">${T.icono("signal-zero", { size: 56, color: "#fff" })} Sin servicio</div>`, { fondo: "#05060a" });
  T.cortar("c1", tComun, { tipo: "negro" });
  pose("dani2", tComun, { bD: -165, aD: -10, cejas: -4, dur: 0.4 });
  vidaPersonaje("dani2", tComun, tReloj, 14);
  add(`tl.fromTo("#c1-dani", {x:-60}, {x:60, duration:0.9, ease:"sine.inOut", yoyo:true, repeat:${Math.max(1, Math.floor((tReloj - tComun) / 0.9))}, immediateRender:false}, ${r3(tComun + 0.3)});`);
  add(`tl.fromTo("#dani2-cabeza", {rotation:-10, svgOrigin:"110 170"}, {rotation:10, svgOrigin:"110 170", duration:0.9, ease:"sine.inOut", yoyo:true, repeat:${Math.max(1, Math.floor((tReloj - tComun) / 0.9))}, immediateRender:false}, ${r3(tComun + 0.3)});`);
  T.aparecer("#c1-sin", P("cobertura") - 0.1, { desde: "y:20", dur: 0.3, sonido: "t-estatica" });
  T.empuje("c1", tComun, tReloj, { de: 1, a: 1.1, origen: "50% 50%" });

  T.escena("c1b", `
    <div class="movil" style="left:240px; top:440px; width:600px; height:1180px">
      <div class="movil-pant sin-serv"><div class="sv-ico">${T.icono("signal-zero", { size: 130, color: "#94a3b8" })}</div>
        <div class="sv-t">Sin servicio</div>
        <div class="sv-hora" id="c1-hora">6:04</div></div></div>`, { fondo: "#0a0b10" });
  T.cortar("c1b", tReloj, { tipo: "seco" });
  T.empuje("c1b", tReloj, tBar, { de: 1, a: 1.12 });
  T.aparecer("#c1-hora", P(["seis", "6"]) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.susto(P(["cuatro", "4", "6:04"]) - 0.05, { fuerza: 0.5 });

  // ------------------------------------------------ C2 · el bar: Dani entra, la camarera le desliza un café que no ha pedido
  T.escena("c2", `
    <div class="bar-fondo"><i class="estante"></i><i class="estante e2"></i><i class="lamp-bar" id="c2-lamp"></i></div>
    ${T.pj("c2-cam", "camarera", 640, 760, 1.35, CAMARERA, { espejo: true })}
    <div class="barra"></div>
    ${T.pj("c2-dani", "dani3", 90, 960, 1.45, DANI)}
    <div class="taza-g" id="c2-taza" style="left:420px; top:1180px"><div class="taza-bar"><i class="asa-b"></i></div>${htmlVapor("c2", -10, -150, 0.9)}</div>`, { fondo: "#120c08" });
  T.cortar("c2", tBar, { tipo: "seco" });
  vidaPersonaje("camarera", tBar, tAqui, 4);
  T.colocar("c2-dani", -300, 0);
  const tSent = T.andar("dani3", "c2-dani", tBar, P("mujer") + 0.1, { x0: -300, x1: 0, paso: 0.3 });
  vidaPersonaje("dani3", tSent, tAqui, 5);
  const tCafe = P(["café", "cafe"]) - 0.35;
  pose("camarera", tCafe - 0.2, { bD: -70, aD: -10, dur: 0.25 });
  add(`tl.fromTo("#c2-taza", {x:300, opacity:1}, {x:0, opacity:1, duration:0.6, ease:"power3.out", immediateRender:false}, ${r3(tCafe)}); tl.set("#c2-taza", {opacity:0}, 0);`);
  sfx("t-platos", tCafe + 0.5);
  pose("camarera", tCafe + 0.7, { bD: 0, aD: 0, dur: 0.3 });
  vapor("c2", tCafe + 0.4, tAqui + 0.3);
  pose("dani3", P("pida") - 0.2, { cejas: -6, boca: BOCA.oh });
  add(`tl.to("#dani3-cabeza", {rotation:8, svgOrigin:"110 170", duration:0.4}, ${r3(P("pida") - 0.2)});`);
  T.empuje("c2", tBar, tAqui, { de: 1, a: 1.1, origen: "50% 60%" });

  // ------------------------------------------------ C3 · la camarera se inclina: «Aquí nadie llega por casualidad.»
  T.escena("c3", `
    <div class="bar-fondo"><i class="lamp-bar"></i></div>
    ${T.pj("c3-cam", "camarera2", 430, 1406, 2.8, CAMARERA)}
    <div class="texto-miedo" id="c3-txt" style="top:1500px; font-size:60px">«${T.escribirTexto("c3-t", P(["aquí", "aqui"], 1) - 0.05, "Aquí nadie llega por casualidad.", { cps: 22 })}»</div>`, { fondo: "#120c08" });
  T.cortar("c3", tAqui, { tipo: "negro" });
  pose("camarera2", tAqui, { cejas: -4, boca: BOCA.triste, dur: 0.01 });
  vidaPersonaje("camarera2", tAqui, tNoche, 6);
  T.hablar("camarera2", tAqui + 0.1, P("casualidad") + 0.5);
  T.aparecer("#c3-txt", tAqui, { dur: 0.2 });
  sfx("t-susurro", tAqui);
  T.oscurecer(tAqui, 0.4, 1);
  T.empuje("c3", tAqui, tNoche, { de: 1, a: 1.2, origen: "50% 40%" });

  // ------------------------------------------------ C4 · la fiesta: los vecinos van saliendo… y necesitan un invitado
  const banderines = Array.from({ length: 9 }, (_, i) => `<i style="left:${40 + i * 115}px; background:${["#b91c1c", "#ca8a04", "#15803d", "#1d4ed8"][i % 4]}"></i>`).join("");
  const VEC = [[-420, 40], [-300, 230], [420, 640], [300, 830], [0, 435]];
  T.escena("c4", `
    <div class="cielo-n"></div>
    <div class="fila-casas izq">${casas(5)}</div><div class="fila-casas der">${casas(11)}</div>
    <div class="calle"></div>
    <div class="guirnalda" id="c4-g">${banderines}</div>
    ${VEC.map(([, x], k) => `<div class="vecino" id="c4-v${k}" style="left:${x}px">${T.silueta(`c4-s${k}`, 0, 0, 0.9 + (k % 2) * 0.15, { ojos: "#fde68a" })}</div>`).join("")}
    <div class="texto-miedo rojo" id="c4-t" style="top:1500px; font-size:96px">UN INVITADO</div>`, { fondo: "#05060a" });
  T.cortar("c4", tNoche, { tipo: "glitch" });
  T.oscurecer(tNoche, 0, 0.3);
  T.aparecer("#c4-g", P("fiesta", 1) - 0.1, { desde: "y:-60", dur: 0.5 });
  add(`tl.fromTo("#c4-g", {rotation:-2}, {rotation:2, transformOrigin:"50% 0", duration:0.8, ease:"sine.inOut", yoyo:true, repeat:5, immediateRender:false}, ${r3(P("fiesta", 1) + 0.4)});`);
  VEC.forEach(([dx], k) => {
    const t0 = P("fiesta", 1) + 0.1 + k * 0.35, t1 = P("invitado") - 0.3;
    add(`tl.fromTo("#c4-v${k}", {x:${dx}, opacity:0}, {x:0, opacity:1, duration:${r3(t1 - t0)}, ease:"sine.out", immediateRender:false}, ${r3(t0)});`);
    add(`tl.fromTo("#c4-v${k}", {y:0}, {y:-10, duration:0.3, ease:"sine.inOut", yoyo:true, repeat:${Math.max(1, Math.floor((t1 - t0) / 0.3))}, immediateRender:false}, ${r3(t0)});`);
  });
  sfx("t-susurro", P("necesita") - 0.1);
  add(`tl.to(".vecino circle", {fill:"${T.ROJO}", duration:0.1}, ${r3(P("invitado"))});`);
  T.aparecer("#c4-t", P("invitado") - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.susto(P("invitado") + 0.1);
  T.empuje("c4", tNoche, tPregunta, { de: 1, a: 1.2, origen: "50% 60%" });
  sfx("t-subida", tPregunta - 1.6);

  T.tarjetaVoto({
    pregunta: "¿QUÉ HACE DANI?",
    a: { txt: "Se queda a la fiesta", icono: "party-popper" },
    b: { txt: "Se esconde en la furgoneta hasta que amanezca", icono: "truck" },
    tPregunta, tA: OP(2) - 0.1, tB: OP(3) - 0.1, tVota: P("vota"), parte: 3,
  });

  T.escribirTerror({
    rojas: ["anciana", "mismo", "ayer", "diez", "10", "6", "4", "albino", "círculo", "cobertura", "seis", "cuatro", "6:04", "pida", "nadie", "casualidad", "fiesta", "invitado"],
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
`,
  });
}
