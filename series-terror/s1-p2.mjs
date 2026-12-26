// Serie 1 · «La llamada de las 3:00» · Parte 2 (rama a / b), con las acciones animadas.
import * as T from "../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido } = T;

const ANA = { camiseta: "#64748b", pantalon: "#334155", pelo: "#1c1917", piel: "#e8c0a0", melena: true };
const OP = (n) => P(["opción", "opcion"], n);

const htmlVapor = (id, x, y, esc = 1) => `<svg class="vapor" style="left:${x}px; top:${y}px; transform:scale(${esc})" viewBox="0 0 120 160" width="120" height="160" overflow="visible">
  ${[0, 1, 2].map((k) => `<path id="${id}-v${k}" d="M${30 + k * 30} 150 C${10 + k * 30} 110 ${50 + k * 30} 80 ${30 + k * 30} 40" stroke="#e7e5e4" stroke-width="10" stroke-linecap="round" fill="none" opacity="0"/>`).join("")}</svg>`;
function vapor(id, t0, t1) {
  const vueltas = Math.max(1, Math.floor((t1 - t0) / 1.4));
  [0, 1, 2].forEach((k) => add(`tl.fromTo("#${id}-v${k}", {opacity:0, y:0}, {opacity:0.7, y:-90, duration:0.7, ease:"sine.out", yoyo:true, repeat:${vueltas * 2 - 1}, immediateRender:false}, ${r3(t0 + k * 0.35)});`));
}
/** Dormitorio con Ana en la cama (manta delante, mesilla con móvil a la derecha). */
const dormitorio = (p, pjId) => `
  <div class="pared-luz azul" style="left:60px; top:520px; width:900px; height:900px"></div>
  ${T.ventana(`${p}-ven`, { x: 80, y: 470, w: 300, h: 400 })}
  <div class="cabecero"></div>
  ${T.pj(`${p}-ana`, pjId, 430, 860, 1.55, ANA)}
  <div class="cama" style="left:-40px; top:1130px; width:1000px; height:420px"><i class="manta grande" id="${p}-manta"></i></div>
  <div class="mesilla" style="left:820px; top:1180px; width:300px; height:380px"></div>
  <div class="movil-mesa" id="${p}-mov" style="left:870px; top:1138px"><div class="movil-mesa-luz" id="${p}-movluz"></div></div>
  <div class="halo" id="${p}-halo" style="left:700px; top:920px"></div>`;

export function construir(dir, rama, correcciones = {}) {
  T.iniciarTerror(dir, { correcciones });
  const tAna = P("ana", 1) - 0.15;
  const tComun = P(["mañana", "manana"], 1) - 0.45;
  const tRegistro = P("registro") - 0.35;
  const tHizo = P("hizo") - 0.35;
  const tNevera = P("nevera") - 0.9;
  const tNota = P("propia") - 0.25;
  const tPregunta = Math.max(T.Pantes("qué", P("hace") + 0.01), P("hace") - 0.45) - 0.1;

  T.introParte({ parte: 2, rama, titulo: "LA LLAMADA DE LAS 3:00" });

  if (rama === "a") {
    // A1 · Ana no se mueve: se tapa con la manta y tiembla mientras los platos se callan
    const tDebajo = P("debajo", 1) - 0.35;
    T.escena("a1", dormitorio("a1", "ana"));
    T.cortar("a1", tAna, { tipo: "negro" });
    add(`tl.set(["#a1-movluz", "#a1-halo"], {opacity:0}, 0);`);
    pose("ana", tAna, { cejas: -6, boca: BOCA.oh, dur: 0.01 });
    vidaPersonaje("ana", tAna, tDebajo, 7);
    add(`tl.to("#a1-manta", {y:-150, duration:0.7, ease:"power2.out"}, ${r3(P("mueve") - 0.3)});`);
    pose("ana", P("mueve") - 0.3, { bI: -25, bD: 25, aI: -120, aD: 120, dur: 0.6 });
    sfx("t-crujido", P("mueve") - 0.3);
    sacudir("#a1-ana", P("mueve") + 0.5, { x: 3, veces: 40 });
    sfx("t-platos", P("platos") - 0.1);
    sfx("t-platos", P("platos") + 0.35);
    T.oscurecer(P("sonar", 1), 0.45, 0.8);
    T.empuje("a1", tAna, tDebajo, { de: 1, a: 1.2, origen: "50% 45%" });

    // A2 · por debajo de la puerta, unos pies se acercan y se paran; la manija baja sola
    const tTel = P(["teléfono", "telefono"], 1) - 0.3;
    T.escena("a2", `
      <div class="puerta-g" id="a2-puerta"><i class="manija" id="a2-manija"></i></div>
      <div class="rendija-g" id="a2-luz"></div>
      <div class="pies-g" id="a2-pies"><i id="a2-pI"></i><i id="a2-pD"></i></div>`, { fondo: "#050506" });
    T.cortar("a2", tDebajo, { tipo: "seco" });
    T.oscurecer(tDebajo, 0, 0.3);
    T.empuje("a2", tDebajo, tTel, { de: 1.05, a: 1.25, origen: "50% 88%" });
    const tPies = P("sombra") - 0.3;
    add(`tl.set(["#a2-pI", "#a2-pD"], {x:-560}, 0); tl.set("#a2-pies", {opacity:1}, ${r3(tPies)});`);
    [0, 1, 2, 3, 4, 5].forEach((k) => {
      const pie = k % 2 ? "#a2-pD" : "#a2-pI", x = -520 + (k + 1) * 90;
      add(`tl.to("${pie}", {x:${x + (k % 2 ? 40 : 0)}, duration:0.18, ease:"power2.inOut"}, ${r3(tPies + k * 0.24)});`);
      sfx("t-crujido", tPies + k * 0.24);
    });
    T.girarManija("#a2-manija", P("delante") - 0.1, { veces: 2 });
    T.susto(P("delante"), { fuerza: 0.6 });
    T.parpadeo("#a2-luz", P("delante") + 0.4, { veces: 3 });

    // A3 · vuelve a sonar: Ana alarga el brazo, coge el móvil y se lo lleva a la oreja. «Bien.»
    const tAhora = P("mires") - 0.45;
    T.escena("a3", dormitorio("a3", "ana3") + `
      <div class="texto-miedo rojo" id="a3-bien" style="top:1600px; font-size:120px">«BIEN.»</div>`);
    T.cortar("a3", tTel, { tipo: "glitch" });
    add(`tl.set("#a3-manta", {y:-150}, 0); tl.set(["#a3-movluz", "#a3-halo"], {opacity:0}, 0);`);
    pose("ana3", tTel, { cejas: -6, boca: BOCA.oh, dur: 0.01 });
    vidaPersonaje("ana3", tTel, tAhora, 8);
    add(`tl.to(["#a3-movluz", "#a3-halo"], {opacity:1, duration:0.12}, ${r3(tTel)});`);
    sacudir("#a3-mov", tTel, { x: 7, veces: 13 });
    sfx("t-telefono", tTel);
    const tCoge = P("sonar", 2) - 0.1;
    pose("ana3", tCoge, { bD: -75, aD: -10, dur: 0.45 });
    add(`tl.to("#a3-mov", {x:-250, y:-400, rotation:-75, scale:0.75, duration:0.5, ease:"power2.inOut"}, ${r3(tCoge + 0.45)});`);
    add(`tl.to("#a3-halo", {opacity:0, duration:0.3}, ${r3(tCoge + 0.45)});`);
    pose("ana3", tCoge + 0.45, { bD: -140, aD: -75, dur: 0.5 });
    T.aparecer("#a3-bien", P("bien") - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
    sfx("t-susurro", P("bien") - 0.1);
    pose("ana3", P("bien"), { cejas: -10, boca: BOCA.abierta });
    T.empuje("a3", tTel, tAhora, { de: 1, a: 1.25, origen: "60% 45%" });

    // A4 · debajo de la cama: dos ojos se abren y una mano sale de la oscuridad
    T.escena("a4", `
      <div class="bajo-cama"><i class="somier"></i><i class="pata p1"></i><i class="pata p2"></i><i class="suelo-c"></i></div>
      <div class="ojos-cama" id="a4-ojos"><i></i><i></i></div>
      <div class="mano-cama" id="a4-mano"><i></i><i></i><i></i><i></i></div>
      <div class="texto-miedo" id="a4-t" style="top:1520px; font-size:72px">NO MIRES DEBAJO<br>DE LA CAMA</div>`, { fondo: "#020203" });
    T.cortar("a4", tAhora, { tipo: "negro" });
    add(`tl.fromTo("#a4-c", {y:-260}, {y:0, duration:${r3(tComun - tAhora)}, ease:"power1.inOut", immediateRender:false}, ${r3(tAhora)});`);
    T.aparecer("#a4-t", P("mires") - 0.1, { dur: 0.3 });
    add(`tl.set("#a4-ojos", {opacity:1}, ${r3(P("debajo", 2))}); tl.fromTo("#a4-ojos i", {scaleY:0.05}, {scaleY:1, duration:0.9, ease:"power2.inOut", immediateRender:false}, ${r3(P("debajo", 2))});`);
    add(`tl.fromTo("#a4-mano", {x:-520, opacity:1}, {x:0, opacity:1, duration:0.35, ease:"power4.out", immediateRender:false}, ${r3(P("cama") + 0.1)});`);
    T.susto(P("cama") + 0.15);
  } else {
    // B1 · Ana camina hasta la puerta, gira la manija y la puerta se abre: la luz de la cocina entra
    const tCocina = P("cocina", 1) - 0.25;
    T.escena("b1", `
      <div class="pared-cuarto"></div>
      <div class="marco"><div class="pasillo-mini"><i class="cocina-mini" id="b1-cocina"></i></div>
        <div class="hoja3d" id="b1-hoja"><i class="manija" id="b1-manija"></i></div></div>
      <div class="luz-suelo" id="b1-luzsuelo"></div>
      ${T.pj("b1-ana", "anab", 90, 990, 1.4, ANA)}`, { fondo: "#0b0b12" });
    T.cortar("b1", tAna, { tipo: "negro" });
    add(`tl.set("#b1-luzsuelo", {opacity:0}, 0);`);
    T.colocar("b1-ana", 0, 0);
    const tLlega = T.andar("anab", "b1-ana", tAna, P("abre") - 0.15, { x0: 0, x1: 70, paso: 0.28 });
    pose("anab", tLlega, { bD: -70, aD: -20, dur: 0.25 });
    T.girarManija("#b1-manija", tLlega + 0.15);
    T.abrirPuerta("#b1-hoja", P("abre") + 0.1, { dur: 1.0 });
    add(`tl.to("#b1-luzsuelo", {opacity:1, duration:0.8}, ${r3(P("abre") + 0.3)});`);
    pose("anab", P("abre") + 0.7, { bD: 0, aD: 0, dur: 0.3 });
    T.andar("anab", "b1-ana", P("puerta") + 0.4, tCocina + 0.1, { x0: 70, x1: 190, y0: 0, y1: -60, s0: 1, s1: 0.6, paso: 0.3 });
    add(`tl.to("#b1-ana", {opacity:0, duration:0.3}, ${r3(tCocina - 0.25)});`);

    // B2 · la cocina vacía; Ana entra, se para, y la mesa está puesta para dos
    const tCaliente = P("tazas") - 0.4;
    T.escena("b2", `
      <div class="cocina-fondo"><i class="azulejos"></i><i class="lampara" id="b2-lamp"></i></div>
      ${T.pj("b2-ana", "anac", 120, 830, 1.3, ANA)}
      <div class="mesa"><i class="mantel"></i></div>
      <div class="plato" id="b2-p1" style="left:300px; top:1190px"></div>
      <div class="plato" id="b2-p2" style="left:640px; top:1190px"></div>
      <div class="taza" id="b2-t1" style="left:470px; top:1120px"></div>
      <div class="taza" id="b2-t2" style="left:810px; top:1120px"></div>
      <div class="silla" style="left:230px"></div><div class="silla" style="left:720px"></div>
      <div class="texto-miedo rojo" id="b2-dos" style="top:520px; font-size:130px">PARA DOS</div>`, { fondo: "#14100a" });
    T.cortar("b2", tCocina, { tipo: "seco" });
    T.colocar("b2-ana", -300, 0);
    T.andar("anac", "b2-ana", tCocina, P(["vacía", "vacia"]) + 0.2, { x0: -300, x1: 0, paso: 0.3 });
    vidaPersonaje("anac", P(["vacía", "vacia"]) + 0.3, tCaliente, 11);
    pose("anac", P("pero") - 0.1, { cejas: -6, boca: BOCA.oh });
    T.inclinar("anac", P("mesa") - 0.1, 6);
    T.parpadeo("#b2-lamp", P(["vacía", "vacia"]) - 0.1, { veces: 3 });
    ["#b2-p1", "#b2-p2", "#b2-t1", "#b2-t2"].forEach((s, i) => T.aparecer(s, P("mesa") + i * 0.12, { desde: "y:-30", dur: 0.3 }));
    sfx("t-platos", P("mesa"));
    T.aparecer("#b2-dos", P("dos") - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
    sfx("t-latido", P("dos"));
    T.empuje("b2", tCocina, tCaliente, { de: 1, a: 1.1, origen: "50% 65%" });

    // B3 · la mano de Ana se acerca a la taza caliente… con la marca de su pintalabios
    T.escena("b3", `
      <div class="pared-luz" style="left:40px; top:400px; width:1000px; height:1200px; background:radial-gradient(closest-side, rgba(253,230,138,.25), transparent)"></div>
      <div class="taza grande" id="b3-taza"><i class="asa"></i><i class="labios" id="b3-labios"></i></div>
      ${htmlVapor("b3", 440, 620, 2.2)}
      <div class="mano-ana" id="b3-mano"><i></i><i></i><i></i><i></i></div>`, { fondo: "#0f0b07" });
    T.cortar("b3", tCaliente, { tipo: "glitch" });
    vapor("b3", tCaliente, tComun);
    add(`tl.fromTo("#b3-mano", {x:-600}, {x:0, duration:1.4, ease:"power2.out", immediateRender:false}, ${r3(tCaliente + 0.2)});`);
    add(`tl.to("#b3-mano", {x:-140, duration:0.25, ease:"power3.out"}, ${r3(P("caliente") + 0.1)});`);
    sacudir("#b3-taza", P("caliente") + 0.1, { x: 4, veces: 3 });
    T.aparecer("#b3-labios", P("pintalabios") - 0.15, { desde: "scale:0.4", dur: 0.25, ease: "power4.out" });
    add(`tl.to("#b3-mano", {x:-700, duration:0.3, ease:"power3.in"}, ${r3(P("pintalabios") + 0.1)});`);
    T.susto(P("pintalabios") + 0.1, { fuerza: 0.8 });
    T.empuje("b3", tCaliente, tComun, { de: 1, a: 1.2, origen: "50% 55%" });
  }

  // ------------------------------------------------ C1 · por la mañana Ana mira el móvil…
  T.escena("c1", `
    <div class="manana"></div>
    ${T.pj("c1-ana", "anam", 430, 900, 1.6, ANA)}
    <div class="movil-mano" id="c1-movil"></div>`, { fondo: "#1e293b" });
  T.cortar("c1", tComun, { tipo: "negro" });
  T.oscurecer(tComun, 0, 0.3);
  vidaPersonaje("anam", tComun, tRegistro, 12);
  pose("anam", tComun, { bI: -20, bD: 20, aI: -115, aD: 115, dur: 0.01 });
  add(`tl.to("#anam-cabeza", {rotation:8, svgOrigin:"110 170", duration:0.5}, ${r3(tComun + 0.3)});`);
  T.empuje("c1", tComun, tRegistro, { de: 1, a: 1.25, origen: "50% 50%" });

  // … y el registro: las llamadas de las 3:00 no son recibidas, son SALIENTES
  const fila = (k) => `<div class="fila" id="c1-f${k}"><span class="ico-in">${T.icono("phone-incoming", { size: 56, color: "#16a34a" })}</span><span class="ico-out">${T.icono("phone-outgoing", { size: 56, color: "#fff" })}</span><b>Ana</b><em>03:00</em></div>`;
  T.escena("c1b", `
    <div class="manana"></div>
    <div class="movil" style="left:240px; top:440px; width:600px; height:1180px">
      <div class="movil-pant registro"><div class="reg-tit">Recientes</div><div class="lista" id="c1-lista">${[0, 1, 2].map(fila).join("")}</div>
      <div class="reg-sal" id="c1-sal">SALIENTES</div></div></div>
    <div class="dedo" id="c1-dedo"></div>`, { fondo: "#1e293b" });
  T.cortar("c1b", tRegistro, { tipo: "seco" });
  T.empuje("c1b", tRegistro, tHizo, { de: 1, a: 1.1 });
  add(`tl.fromTo("#c1-lista", {y:260}, {y:0, duration:0.7, ease:"power3.out", immediateRender:false}, ${r3(tRegistro + 0.3)});`);
  add(`tl.fromTo("#c1-dedo", {x:0, y:300, opacity:0}, {x:0, y:0, opacity:1, duration:0.4, immediateRender:false}, ${r3(tRegistro + 0.1)}); tl.to("#c1-dedo", {y:-260, duration:0.6, ease:"power2.inOut"}, ${r3(tRegistro + 0.4)}); tl.to("#c1-dedo", {opacity:0, duration:0.3}, ${r3(tRegistro + 1.1)});`);
  [0, 1, 2].forEach((k) => T.aparecer(`#c1-f${k}`, tRegistro + 0.3 + k * 0.1, { dur: 0.25 }));
  const tSal = P("salientes") - 0.1;
  [0, 1, 2].forEach((k) => {
    add(`tl.to("#c1-f${k} .ico-in", {opacity:0, duration:0.1}, ${r3(tSal + k * 0.08)});`);
    add(`tl.to("#c1-f${k} .ico-out", {opacity:1, duration:0.1}, ${r3(tSal + k * 0.08)});`);
    add(`tl.to("#c1-f${k}", {backgroundColor:"${T.ROJO}", color:"#fff", duration:0.15}, ${r3(tSal + k * 0.08)});`);
  });
  T.aparecer("#c1-sal", tSal, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.susto(tSal + 0.1, { fuerza: 0.6 });

  // ------------------------------------------------ C2 · mientras ella dormía: el móvil se enciende y llama solo
  T.escena("c2", `
    <div class="pared-luz azul" style="left:40px; top:600px; width:1000px; height:1000px"></div>
    <div class="cabecero" style="left:420px; top:860px; width:560px; height:360px"></div>
    <div class="cama" style="left:360px; top:1100px; width:680px; height:420px"><i class="manta grande"></i><i class="bulto" id="c2-bulto"></i></div>
    <div class="mesilla" style="left:40px; top:1220px; width:380px; height:340px"></div>
    <div class="movil-mesa" id="c2-mov" style="left:150px; top:1178px"><div class="movil-mesa-luz" id="c2-luz"></div></div>
    <div class="halo" id="c2-halo" style="left:-15px; top:960px"></div>
    <div class="burbuja" id="c2-burb">${T.icono("phone-outgoing", { size: 50, color: "#fff" })} Llamando… Ana</div>
    ${T.relojDigital("c2-r", "3:00", { x: 120, y: 1040, size: 100 })}
    <div class="zzz" id="c2-z">z z z</div>`);
  T.cortar("c2", tHizo, { tipo: "negro" });
  T.empuje("c2", tHizo, tNevera, { de: 1, a: 1.15, origen: "30% 62%" });
  add(`tl.set(["#c2-luz", "#c2-halo"], {opacity:0}, 0);`);
  add(`tl.fromTo("#c2-bulto", {scaleY:1}, {scaleY:1.06, transformOrigin:"50% 100%", duration:1.1, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil((tNevera - tHizo) / 1.1)}, immediateRender:false}, ${r3(tHizo)});`);
  T.aparecer("#c2-z", tHizo + 0.2, { dur: 0.5 });
  const tTel2 = T.Pdesde(["teléfono", "telefono"], tHizo) - 0.1;
  add(`tl.to(["#c2-luz", "#c2-halo"], {opacity:1, duration:0.15}, ${r3(tTel2)});`);
  sacudir("#c2-mov", tTel2, { x: 6, veces: 9 });
  sfx("t-telefono", tTel2);
  T.aparecer("#c2-burb", tTel2 + 0.3, { desde: "y:30, scale:0.8", dur: 0.35, ease: "back.out(2)" });
  latido("#c2-r", P(["dormía", "dormia"]), 1.12);

  // ------------------------------------------------ C3 · Ana va a la nevera y encuentra la nota
  T.escena("c3", `
    <div class="manana"></div>
    <div class="nevera" style="left:560px; width:460px"><i class="tirador" style="left:30px"></i><i class="raya"></i><i class="nota-mini" id="c3-mini"></i></div>
    ${T.pj("c3-ana", "anan", 220, 1000, 1.45, ANA)}`, { fondo: "#334155" });
  T.cortar("c3", tNevera, { tipo: "seco" });
  T.colocar("c3-ana", -300, 0);
  const tPara = T.andar("anan", "c3-ana", tNevera, P("nota") - 0.1, { x0: -300, x1: 0, paso: 0.3 });
  vidaPersonaje("anan", tPara, tNota, 13);
  T.inclinar("anan", P("nota") - 0.05, 7);
  pose("anan", P("nota"), { cejas: -6, boca: BOCA.oh });
  latido("#c3-mini", P("nota"), 1.3);
  T.empuje("c3", tNevera, tNota, { de: 1, a: 1.15, origen: "70% 50%" });

  T.escena("c3b", `
    <div class="manana"></div>
    <div class="nevera"><i class="tirador"></i><i class="raya"></i></div>
    <div class="nota" id="c3-nota"><div class="nota-txt">${T.escribirTexto("c3-t", P(["mañana", "manana"], 2) - 0.1, "Mañana no te creas a ti misma.", { cps: 22 })}</div><div class="iman"></div></div>`, { fondo: "#334155" });
  T.cortar("c3b", tNota, { tipo: "seco" });
  add(`tl.fromTo("#c3-nota", {rotation:-3}, {rotation:3, transformOrigin:"50% 0", duration:0.9, ease:"sine.inOut", yoyo:true, repeat:3, immediateRender:false}, ${r3(tNota)});`);
  T.empuje("c3b", tNota, tPregunta, { de: 1, a: 1.3, origen: "50% 45%" });
  sfx("t-susurro", P(["mañana", "manana"], 2) - 0.1);
  T.susto(P("misma") + 0.15, { fuerza: 0.7 });
  sfx("t-subida", tPregunta - 1.6);

  // ------------------------------------------------ votación (decide la parte 3)
  T.tarjetaVoto({
    pregunta: "¿QUÉ HACE ANA?",
    a: { txt: "Pone una cámara para grabarse mientras duerme", icono: "video" },
    b: { txt: "Apaga el teléfono y lo esconde fuera de casa", icono: "phone-off" },
    tPregunta, tA: OP(2) - 0.1, tB: OP(3) - 0.1, tVota: P("vota"), parte: 3,
  });

  T.escribirTerror({
    rojas: ["sombra", "delante", "bien", "cama", "dos", "caliente", "pintalabios", "salientes", "dormía", "letra", "misma"],
    clave: ["vota"],
    css: `
.pared-luz { position:absolute; border-radius:50%; background:radial-gradient(closest-side, rgba(99,102,241,.22), transparent); }
.pared-luz.azul { background:radial-gradient(closest-side, rgba(129,140,248,.38), rgba(30,27,75,.2) 60%, transparent); }
.cama { position:absolute; border-radius:30px 30px 0 0; background:#1e1b2e; border-top:10px solid #2e2a44; }
.manta { position:absolute; left:0; right:0; top:40px; bottom:0; background:linear-gradient(180deg,#312e81,#1e1b4b); border-radius:30px 30px 0 0; opacity:.9; }
.manta.grande { top:0; bottom:-200px; border-radius:60px 60px 0 0; opacity:1; }
.bulto { position:absolute; left:90px; top:-90px; width:480px; height:200px; border-radius:120px 120px 30px 30px; background:linear-gradient(180deg,#3730a3,#1e1b4b); }
.cabecero { position:absolute; left:250px; top:800px; width:580px; height:420px; border-radius:40px 40px 0 0; background:#1c1a2b; border:8px solid #2a2740; }
.mesilla { position:absolute; background:#1c1917; border-top:14px solid #292524; border-radius:10px; }
.movil-mesa { position:absolute; width:150px; height:46px; border-radius:12px; background:#0b0b0f; border:4px solid #27272a; }
.movil-mesa-luz { position:absolute; inset:4px; border-radius:6px; background:#a5b4fc; box-shadow:0 0 60px 20px rgba(165,180,252,.6); }
.halo { position:absolute; width:480px; height:480px; border-radius:50%; background:radial-gradient(closest-side, rgba(165,180,252,.35), transparent); }
.zzz { position:absolute; left:640px; top:820px; font-size:70px; color:#a5b4fc; opacity:0; font-style:italic; }
.burbuja { position:absolute; left:60px; top:880px; padding:16px 28px; border-radius:24px; background:${T.ROJO}; color:#fff; font-size:46px; font-weight:900; display:flex; gap:14px; align-items:center; opacity:0; }
.puerta-g { position:absolute; left:140px; top:380px; width:800px; height:1300px; background:#1c1917; border:12px solid #0c0a09; box-shadow:inset 0 0 60px rgba(0,0,0,.8); }
.manija { position:absolute; right:40px; top:50%; width:110px; height:24px; margin-left:-110px; border-radius:12px; background:#a8a29e; transform-origin:85% 50%; }
.hoja3d .manija { right:auto; left:30px; transform-origin:12% 50%; }
.rendija-g { position:absolute; left:128px; width:824px; top:1680px; height:18px; background:#fde68a; box-shadow:0 0 60px 20px rgba(253,230,138,.55); }
.pies-g { position:absolute; left:400px; top:1666px; width:300px; height:30px; opacity:0; }
.pies-g i { position:absolute; top:0; width:120px; height:32px; background:#000; border-radius:12px; }
#a2-pI { left:0; } #a2-pD { left:150px; }
.bajo-cama { position:absolute; inset:0; }
.somier { position:absolute; left:-40px; right:-40px; top:560px; height:180px; background:linear-gradient(180deg,#1e1b2e,#0c0a14); border-bottom:10px solid #2e2a44; }
.pata { position:absolute; top:740px; width:50px; height:560px; background:#16141f; }
.pata.p1 { left:60px; } .pata.p2 { right:60px; }
.suelo-c { position:absolute; left:0; right:0; top:1300px; height:900px; background:linear-gradient(180deg,#0d0c12,#030304); }
.ojos-cama { position:absolute; left:380px; top:960px; width:320px; display:flex; justify-content:space-between; opacity:0; }
.ojos-cama i { width:70px; height:34px; border-radius:50%; background:#f8fafc; box-shadow:0 0 40px 14px rgba(248,250,252,.55); }
.mano-cama { position:absolute; left:120px; top:1180px; width:420px; height:70px; border-radius:20px 40px 40px 20px; background:linear-gradient(90deg,#1c1917,#a8a29e); opacity:0; }
.mano-cama i { position:absolute; right:-60px; width:80px; height:16px; border-radius:8px; background:#a8a29e; }
.mano-cama i:nth-child(1) { top:-4px; } .mano-cama i:nth-child(2) { top:16px; right:-75px; } .mano-cama i:nth-child(3) { top:36px; right:-70px; } .mano-cama i:nth-child(4) { top:56px; right:-50px; }
.pared-cuarto { position:absolute; inset:0; background:linear-gradient(180deg,#151522,#0b0b12); }
.marco { position:absolute; left:330px; top:560px; width:440px; height:900px; background:#0c0a09; border:14px solid #292524; border-bottom:none; }
.pasillo-mini { position:absolute; inset:0; background:linear-gradient(180deg,#141418,#07070a); overflow:hidden; }
.cocina-mini { position:absolute; left:150px; top:300px; width:120px; height:300px; background:linear-gradient(180deg,#fde68a,#f59e0b); box-shadow:0 0 120px 40px rgba(253,230,138,.35); }
.hoja3d { position:absolute; inset:0; background:#2a211b; border:10px solid #1c1410; }
.luz-suelo { position:absolute; left:330px; top:1440px; width:440px; height:480px; background:linear-gradient(180deg, rgba(253,230,138,.35), transparent); clip-path:polygon(0 0, 100% 0, 130% 100%, -30% 100%); }
.cocina-fondo { position:absolute; inset:0; }
.azulejos { position:absolute; left:0; right:0; top:300px; height:800px; background:repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 2px, transparent 2px 90px), repeating-linear-gradient(0deg, rgba(255,255,255,.04) 0 2px, transparent 2px 90px), #2a2116; }
.lampara { position:absolute; left:440px; top:380px; width:240px; height:100px; border-radius:120px 120px 20px 20px; background:#fde68a; box-shadow:0 60px 220px 80px rgba(253,230,138,.35); }
.mesa { position:absolute; left:160px; top:1200px; width:880px; height:60px; background:#57351c; border-radius:10px; }
.mantel { position:absolute; left:40px; right:40px; top:-6px; height:30px; background:#e7e5e4; opacity:.25; border-radius:6px; }
.silla { position:absolute; top:1260px; width:200px; height:420px; border-left:24px solid #3b2412; border-right:24px solid #3b2412; }
.plato { position:absolute; width:220px; height:40px; border-radius:50%; background:#e7e5e4; box-shadow:inset 0 -8px 0 #a8a29e; opacity:0; }
.taza { position:absolute; width:80px; height:90px; border-radius:6px 6px 26px 26px; background:#f5f5f4; opacity:0; }
.taza.grande { left:290px; top:820px; width:500px; height:560px; border-radius:20px 20px 140px 140px; opacity:1; box-shadow:inset -40px 0 0 rgba(0,0,0,.12); }
.asa { position:absolute; right:-150px; top:110px; width:190px; height:260px; border:46px solid #f5f5f4; border-left:none; border-radius:0 130px 130px 0; }
.labios { position:absolute; left:110px; top:6px; width:230px; height:90px; opacity:0;
  background:radial-gradient(ellipse 48% 30% at 30% 40%, #b91c1c 70%, transparent 72%), radial-gradient(ellipse 48% 30% at 70% 40%, #b91c1c 70%, transparent 72%), radial-gradient(ellipse 50% 34% at 50% 66%, #991b1b 70%, transparent 72%); }
.mano-ana { position:absolute; left:-40px; top:1080px; width:360px; height:110px; border-radius:20px 60px 60px 20px; background:linear-gradient(90deg,#64748b 0 45%,#e8c0a0 45%); }
.mano-ana i { position:absolute; right:-50px; width:80px; height:24px; border-radius:12px; background:#e8c0a0; }
.mano-ana i:nth-child(1) { top:4px; } .mano-ana i:nth-child(2) { top:30px; right:-62px; } .mano-ana i:nth-child(3) { top:56px; right:-58px; } .mano-ana i:nth-child(4) { top:82px; right:-40px; }
.vapor { position:absolute; transform-origin:50% 100%; }
.manana { position:absolute; inset:0; background:radial-gradient(ellipse 70% 50% at 50% 30%, rgba(254,243,199,.25), transparent 70%); }
.movil-mano { position:absolute; left:500px; top:860px; width:90px; height:150px; border-radius:22px; background:#0b0b0f; border:6px solid #27272a; box-shadow:0 0 60px rgba(165,180,252,.5); }
.registro { justify-content:flex-start; padding-top:70px; gap:24px; background:linear-gradient(180deg,#f8fafc,#e2e8f0); }
.reg-tit { font-size:62px; font-weight:900; color:#0f172a; align-self:flex-start; margin-left:50px; margin-bottom:10px; }
.lista { display:flex; flex-direction:column; gap:24px; }
.fila { width:500px; height:120px; border-radius:24px; background:#cbd5e1; display:flex; align-items:center; gap:24px; padding:0 30px; color:#0f172a; font-size:52px; opacity:0; position:relative; }
.fila b { flex:1; font-weight:900; } .fila em { font-style:normal; font-weight:800; }
.fila span { width:56px; height:56px; display:flex; }
.fila .ico-out { position:absolute; left:30px; opacity:0; }
.reg-sal { margin-top:60px; padding:12px 34px; border-radius:20px; background:${T.ROJO}; color:#fff; font-size:72px; font-weight:900; opacity:0; }
.dedo { position:absolute; left:600px; top:1300px; width:90px; height:260px; border-radius:45px; background:#e8c0a0; opacity:0; box-shadow:0 10px 30px rgba(0,0,0,.4); }
.nevera { position:absolute; left:190px; top:300px; width:700px; height:1500px; border-radius:40px; background:linear-gradient(90deg,#94a3b8,#64748b); box-shadow:0 0 120px rgba(0,0,0,.5); }
.tirador { position:absolute; right:50px; top:520px; width:30px; height:320px; border-radius:15px; background:#475569; }
.raya { position:absolute; left:0; right:0; top:460px; height:10px; background:#475569; }
.nota-mini { position:absolute; left:150px; top:600px; width:160px; height:150px; background:#fde047; box-shadow:0 8px 16px rgba(0,0,0,.4); }
.nota { position:absolute; left:250px; top:700px; width:560px; height:520px; background:#fde047; box-shadow:0 20px 40px rgba(0,0,0,.4); padding:70px 46px; }
.nota-txt { font-size:78px; line-height:1.1; color:#1c1917; font-weight:800; font-style:italic; transform:rotate(-3deg); }
.iman { position:absolute; left:250px; top:-26px; width:60px; height:60px; border-radius:50%; background:${T.ROJO}; }
`,
  });
}
