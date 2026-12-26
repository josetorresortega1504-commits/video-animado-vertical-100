// Serie 2 · «El piso que no existe» · Parte 2 · ganó la B (sube por las escaleras)
// Versión con resumen de la parte 1, voz propia de Lucas y de la vecina, y más acción y suspenso.
import * as T from "../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido, frase, seg } = T;

const LUCAS = { camiseta: "#3f3f46", pantalon: "#1f2937", pelo: "#292524", piel: "#e2b896" };
const PORTERO = { camiseta: "#1e3a8a", pantalon: "#1e293b", pelo: "#a8a29e", piel: "#d6a682", gorra: "#1e3a8a" };
const VECINA = { camiseta: "#581c87", pantalon: "#3b0764", pelo: "#d6d3d1", piel: "#e8c0a0", melena: true };

export function construir(dir, correcciones = {}) {
  T.iniciarTerror(dir, { correcciones });
  const F = (s, n) => frase(s, n);
  const tGano = F("Ganó").ini - 0.25;
  const tL1 = seg("lucas", 1).ini - 0.35;
  const tSale = F("sale al pasillo").ini;
  const tEsc = seg("lucas", 2).ini - 0.35;            // «Piso doce.»
  const tTramo = F("Entre el doce").ini + 1.2;          // corte al tramo desconocido
  const tPuerta = F("Al final").ini - 0.2;
  const tComun = F("Al día siguiente").ini - 0.35;
  const tNadie = F("ahí no vive").ini + 0.9;
  const tLucasC = T.segs("lucas").find((x) => /escuché/i.test(x.texto)).ini - 0.3; // «Pero yo lo escuché.»
  const tVecina = F("Entonces la vecina").ini - 0.3;
  const tPregunta = F("Qué hace").ini - 0.1;

  // ================================================ RESUMEN DE LA PARTE 1 (tono de recuerdo)
  const tPanel = P("ascensor") - 0.25;
  const tAnoche = F("anoche").ini - 0.2;
  const tTel = F("telefonillo").ini - 0.1;
  const plantas = Array.from({ length: 16 }, (_, i) => 16 - i);
  T.escena("r1", `
    <div class="cielo"></div><div class="luna-g"></div>
    <div class="edificio">${plantas.map((n) => `<div class="planta ${n === 13 ? "hueco" : ""}">${[0, 1, 2, 3].map((k) => `<i class="${(n * 7 + k * 3) % 5 === 0 ? "luz" : ""}"></i>`).join("")}</div>`).join("")}</div>`);
  T.cortar("r1", 0, { tipo: "seco" });
  T.empuje("r1", 0, tPanel, { de: 1, a: 1.25, origen: "50% 40%" });

  const boton = (n) => `<div class="boton" id="r2-b${n}">${n}</div>`;
  T.escena("r2", `<div class="panel-asc">${boton(16)}${boton(15)}${boton(14)}<div class="boton hueco" id="r2-b13">?</div>${boton(12)}${boton(11)}${boton(10)}</div>`, { fondo: "#0c0c0e" });
  T.cortar("r2", tPanel, { tipo: "glitch" });
  T.empuje("r2", tPanel, tAnoche, { de: 1, a: 1.15 });
  const enc = (id, t) => { add(`tl.to("${id}", {backgroundColor:"#fbbf24", color:"#111", boxShadow:"0 0 60px rgba(251,191,36,.8)", duration:0.15}, ${r3(t)});`); sfx("clic", t); };
  enc("#r2-b12", P(["doce", "12"]) - 0.05);
  enc("#r2-b14", P(["catorce", "14"]) - 0.05);
  const tNoHay = F("No hay piso").ini;
  add(`tl.to("#r2-b13", {borderColor:"${T.ROJO}", color:"${T.ROJO}", boxShadow:"0 0 70px rgba(220,38,38,.9)", duration:0.2}, ${r3(tNoHay + 0.5)});`);
  latido("#r2-b13", tNoHay + 0.6, 1.2); sfx("t-latido", tNoHay + 0.6);

  T.escena("r3", `
    ${T.puerta("r3-puerta", { x: 330, y: 560, w: 420, h: 900, luz: true })}
    ${T.relojDigital("r3-reloj", "3:13", { x: 410, y: 420, size: 110 })}`);
  T.cortar("r3", tAnoche, { tipo: "negro" });
  T.empuje("r3", tAnoche, tTel, { de: 1, a: 1.18, origen: "50% 55%" });
  const tLlaman = P("llamaron");
  sfx("t-puerta", tLlaman - 0.05); sacudir("#r3-puerta", tLlaman, { x: 6, veces: 5 });
  sfx("t-puerta", tLlaman + 0.5); sacudir("#r3-puerta", tLlaman + 0.55, { x: 6, veces: 5 });

  T.escena("r4", `
    <div class="telefonillo grande"><div class="tel-pant"><div class="estatica" id="r4-est"></div>
      <div class="tel-txt" id="r4-t1">LLAMADA DESDE</div><div class="tel-piso" id="r4-t2">PISO 13</div></div>
      <div class="tel-botones"><i></i><i></i><i></i></div></div>`, { fondo: "#0a0a0c" });
  T.cortar("r4", tTel, { tipo: "glitch" });
  T.empuje("r4", tTel, tGano, { de: 1, a: 1.12 });
  sfx("t-estatica", tTel);
  const tLlamada = F("llamada desde").ini;
  add(`tl.to("#r4-est", {opacity:0.25, duration:0.3}, ${r3(tLlamada - 0.2)});`);
  T.aparecer("#r4-t1", tLlamada - 0.05, { dur: 0.2 });
  T.aparecer("#r4-t2", F("llamada desde").fin - 0.6, { desde: "scale:1.6", dur: 0.25, ease: "power4.out" });
  T.susto(F("llamada desde").fin - 0.5, { fuerza: 0.6 });
  T.resumen(0, tGano);

  // ================================================ «GANÓ LA B»
  T.introParte({ parte: 2, rama: "b", titulo: "EL PISO QUE NO EXISTE", t0: tGano });

  // ================================================ L1 · en su piso: Lucas se decide, abre y sale al pasillo
  T.escena("l1", `
    <div class="pared-piso"></div>
    <div class="marco"><div class="rellano"><i class="fluor" id="l1-luz"></i><i class="suelo-r"></i></div>
      <div class="hoja3d" id="l1-hoja"><i class="manija" id="l1-manija"></i><i class="mirilla2"></i></div></div>
    ${T.relojDigital("l1-reloj", "3:16", { x: 90, y: 420, size: 80 })}
    ${T.pj("l1-lucas", "lucas", 120, 980, 1.5, LUCAS)}`, { fondo: "#0c0c10" });
  T.cortar("l1", tL1, { tipo: "negro" });
  T.colocar("l1-lucas", 0, 0);
  vidaPersonaje("lucas", tL1, tSale, 3);
  pose("lucas", tL1 + 0.2, { bI: 20, bD: -20, aI: -60, aD: 60, cejas: -6, boca: BOCA.triste, dur: 0.3 }); // puños cerrados
  T.voz("lucas", "lucas", tL1, tSale);
  add(`tl.to("#lucas-cabeza", {rotation:8, svgOrigin:"110 170", duration:0.3, yoyo:true, repeat:1}, ${r3(seg("lucas", 1).ini + 0.6)});`);
  pose("lucas", tSale - 0.2, { bI: 0, bD: 0, aI: 0, aD: 0, dur: 0.2 });
  const tJunto = T.andar("lucas", "l1-lucas", tSale - 0.1, tSale + 1.1, { x0: 0, x1: 130, paso: 0.28 });
  pose("lucas", tJunto, { bD: -70, aD: -20, dur: 0.2 });
  T.girarManija("#l1-manija", tJunto + 0.1);
  T.abrirPuerta("#l1-hoja", tJunto + 0.35, { dur: 0.8 });
  T.parpadeo("#l1-luz", tJunto + 0.8, { veces: 3 });
  pose("lucas", tJunto + 0.9, { bD: 0, aD: 0, dur: 0.2 });
  T.andar("lucas", "l1-lucas", tJunto + 1.0, tEsc, { x0: 130, x1: 250, y0: 0, y1: -60, s0: 1, s1: 0.7, paso: 0.3 });
  add(`tl.to("#l1-lucas", {opacity:0, duration:0.4}, ${r3(tEsc - 0.5)});`);
  T.empuje("l1", tL1, tEsc, { de: 1, a: 1.1, origen: "55% 55%" });

  // ================================================ L2 · la escalera a oscuras: sube con la linterna del móvil, pasa el 12
  const escalones = Array.from({ length: 9 }, (_, i) => `<i style="left:${60 + i * 90}px; top:${1500 - i * 90}px"></i>`).join("");
  const tArribaFin = T.Pdesde(["catorce", "14"], F("Entre el doce").ini) - 0.1;
  T.escena("l2", `
    <div class="escalera">${escalones}</div>
    <div class="placa" id="l2-12" style="left:90px; top:1080px">12</div>
    <div class="placa" id="l2-14" style="left:800px; top:440px">14</div>
    ${T.pj("l2-lucas", "lucasb", 40, 1020, 1.0, LUCAS)}
    <div class="barandilla"></div>
    <div class="linterna" id="l2-lint"></div>`, { fondo: "#0d0d10" });
  T.cortar("l2", tEsc, { tipo: "negro" });
  T.colocar("l2-lucas", 0, 0);
  pose("lucasb", tEsc, { bD: -50, aD: -70, dur: 0.01 });  // el móvil delante, alumbrando
  const tSubeFin = Math.min(tArribaFin, tTramo - 0.2);
  // andar() mueve los brazos: aquí solo piernas y cuerpo, para que el brazo siga alumbrando
  add(`tl.fromTo("#l2-lucas", {x:0, y:0}, {x:560, y:-560, duration:${r3(tSubeFin - tEsc)}, ease:"none", immediateRender:false}, ${r3(tEsc)});`);
  add(`tl.fromTo("#l2-lint", {x:0, y:0}, {x:560, y:-560, duration:${r3(tSubeFin - tEsc)}, ease:"none", immediateRender:false}, ${r3(tEsc)});`);
  {
    const paso = 0.4, n = Math.max(2, Math.round((tSubeFin - tEsc) / paso));
    add(`tl.fromTo("#lucasb-piernaI", {rotation:22, svgOrigin:"93 305"}, {rotation:-22, svgOrigin:"93 305", duration:${paso}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(tEsc)});`);
    add(`tl.fromTo("#lucasb-piernaD", {rotation:-22, svgOrigin:"127 305"}, {rotation:22, svgOrigin:"127 305", duration:${paso}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(tEsc)});`);
    add(`tl.fromTo("#lucasb", {y:0}, {y:-16, duration:${paso / 2}, ease:"sine.out", yoyo:true, repeat:${2 * n - 1}, immediateRender:false}, ${r3(tEsc)});`);
    add(`tl.to(["#lucasb-piernaI", "#lucasb-piernaD"], {rotation:0, duration:0.15}, ${r3(tEsc + n * paso)});`);
    for (let k = 0; k < n; k += 1) sfx("t-crujido", tEsc + k * paso);
  }
  T.voz("lucasb", "lucas", tEsc, tTramo);
  pose("lucasb", seg("lucas", 4).ini, { cejas: -6, boca: BOCA.triste });          // «Esto es una locura.»
  add(`tl.to("#lucasb-cabeza", {rotation:-14, svgOrigin:"110 170", duration:0.35, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(seg("lucas", 4).ini)});`);
  latido("#l2-12", seg("lucas", 2).ini, 1.18);
  latido("#l2-14", tArribaFin - 0.05, 1.15);
  T.parpadeo("#l2-lint", seg("lucas", 3).ini, { veces: 3, min: 0.6 });
  T.empuje("l2", tEsc, tTramo, { de: 1.05, a: 1.2, origen: "50% 45%" });

  // ================================================ L3 · un tramo que nunca había visto: se para, mira, tiembla
  const tramo = Array.from({ length: 12 }, (_, i) => `<i style="width:${900 - i * 60}px; left:${90 + i * 30}px; top:${1600 - i * 70}px; opacity:${(1 - i * 0.07).toFixed(2)}"></i>`).join("");
  const sL3 = seg("lucas", 5);  // «Esto no estaba aquí.»
  T.escena("l3", `
    <div class="luz-roja" id="l3-luz"></div>
    <div class="tramo">${tramo}</div>
    <div class="placa hueco" id="l3-placa" style="left:430px; top:520px">?</div>
    ${T.pj("l3-lucas", "lucasc", 430, 1180, 1.3, LUCAS)}`, { fondo: "#050304" });
  T.cortar("l3", tTramo, { tipo: "glitch" });
  T.colocar("l3-lucas", 0, 0);
  T.andar("lucasc", "l3-lucas", tTramo, sL3.ini - 0.1, { y1: -200, s1: 0.8, paso: 0.42, bote: 14 });
  T.parpadeo("#l3-luz", P("nunca") - 0.1, { veces: 3 });
  T.aparecer("#l3-placa", P("visto") - 0.1, { desde: "scale:1.4", dur: 0.25, ease: "power4.out" });
  sfx("t-latido", P("visto"));
  add(`tl.set("#l3-lucas", {y:-200, scale:0.8}, ${r3(sL3.ini - 0.05)});`);
  pose("lucasc", sL3.ini, { bI: -30, bD: 30, cejas: -8, boca: BOCA.oh, dur: 0.3 });
  T.voz("lucasc", "lucas", sL3.ini - 0.1, tPuerta, { cerrada: BOCA.oh });
  add(`tl.to("#lucasc-cabeza", {rotation:-16, svgOrigin:"110 170", duration:0.5, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(sL3.ini + 0.1)});`);
  T.miedo("lucasc", sL3.ini, tPuerta);
  sfx("t-latido", seg("lucas", 6).ini);
  T.oscurecer(sL3.ini, 0.35, 1.5);
  T.empuje("l3", tTramo, tPuerta, { de: 1, a: 1.18, origen: "50% 55%" });

  // ================================================ L4 · la puerta sin número: pega la oreja… alguien tararea
  const notas = [0, 1, 2, 3].map((k) => `<div class="nota-m" id="l4-n${k}" style="left:${560 + (k % 2) * 110}px; top:${720 + k * 30}px">${T.icono(k % 2 ? "music-2" : "music", { size: 90, color: "#c7d2fe", stroke: 2 })}</div>`).join("");
  const sHay = T.segs("lucas").find((x) => /alguien ahí/i.test(x.texto));
  T.escena("l4", `
    ${T.puerta("l4-puerta", { x: 420, y: 560, w: 520, h: 1100, luz: true, color: "#1a1412" })}
    <div class="placa hueco" style="left:605px; top:640px; width:150px; height:90px; font-size:60px; opacity:1"></div>
    ${notas}
    ${T.pj("l4-lucas", "lucasd", 150, 1180, 1.35, LUCAS)}`, { fondo: "#050304" });
  T.cortar("l4", tPuerta, { tipo: "seco" });
  T.oscurecer(tPuerta, 0, 0.4);
  T.colocar("l4-lucas", -200, 0);
  const tJ = T.andar("lucasd", "l4-lucas", tPuerta, P("detrás") - 0.2, { x0: -200, x1: 110, paso: 0.36 });
  T.inclinar("lucasd", tJ + 0.1, 12, 0.6);
  pose("lucasd", tJ + 0.1, { bD: -40, aD: -60, cejas: -6, boca: BOCA.oh });
  sfx("t-susurro", P("tararea") - 0.2);
  [0, 1, 2, 3].forEach((k) => add(`tl.fromTo("#l4-n${k}", {opacity:0, y:40, x:0}, {opacity:0.85, y:-120, x:${k % 2 ? 60 : -40}, duration:1.3, ease:"sine.out", immediateRender:false}, ${r3(P("tararea") - 0.1 + k * 0.3)});`));
  T.parpadeo("#l4-puerta-luz", P("cuna") - 0.1, { veces: 3 });
  T.voz("lucasd", "lucas", sHay.ini - 0.1, tComun, { cerrada: BOCA.oh });
  [0, 1, 2, 3].forEach((k) => add(`tl.fromTo("#l4-n${k}", {opacity:0, y:40, x:0}, {opacity:0.7, y:-120, x:${k % 2 ? -50 : 50}, duration:1.3, ease:"sine.out", immediateRender:false}, ${r3(sHay.ini + 0.3 + k * 0.35)});`));
  T.miedo("lucasd", sHay.ini, tComun);
  T.susto(tComun - 0.45, { fuerza: 0.7 });
  T.inclinar("lucasd", tComun - 0.45, -6, 0.2);
  sfx("t-puerta", tComun - 0.5);
  T.empuje("l4", tPuerta, tComun, { de: 1, a: 1.14, origen: "55% 60%" });

  // ================================================ C1 · al día siguiente: el portero (Lucas escucha)
  T.escena("c1", `
    <div class="porteria"><i class="buzones"></i></div>
    ${T.pj("c1-portero", "portero", 640, 760, 1.4, PORTERO, { espejo: true })}
    <div class="mostrador"></div>
    ${T.pj("c1-lucas", "lucas2", 40, 900, 1.45, LUCAS)}
    <div class="ficha" id="c1-ficha"><div class="ficha-t">PISO 13</div><div class="ficha-sello" id="c1-sello">TAPIADO</div>
      <div class="ficha-l">${T.icono("flame", { size: 70, color: "#f97316" })} INCENDIO · 1987</div></div>`, { fondo: "#141210" });
  T.cortar("c1", tComun, { tipo: "negro" });
  vidaPersonaje("portero", tComun, tNadie, 8);
  vidaPersonaje("lucas2", tComun, tNadie, 12);
  const tTrece = T.Pdesde(["trece", "13"], tComun);
  T.hablar("portero", F("Al día siguiente").ini + 0.9, F("ahí no vive").fin);
  pose("portero", tTrece - 0.2, { bD: -60, aD: -40, dur: 0.35 });
  pose("portero", P(["tapió", "tapio"]) + 0.3, { bD: 0, aD: 0, dur: 0.35 });
  pose("portero", P("incendio") - 0.2, { cejas: -5, boca: BOCA.triste });
  pose("lucas2", P("incendio"), { cejas: -6, boca: BOCA.oh });
  add(`tl.to("#lucas2-cabeza", {rotation:-8, svgOrigin:"110 170", duration:0.4}, ${r3(P("incendio"))});`);
  T.empuje("c1", tComun, tNadie, { de: 1, a: 1.08 });
  T.aparecer("#c1-ficha", tTrece - 0.2, { desde: "y:60, rotation:-4", dur: 0.4, ease: "back.out(1.6)" });
  T.aparecer("#c1-sello", P(["tapió", "tapio"]) - 0.05, { desde: "scale:2", dur: 0.2, ease: "power4.out", sonido: "t-golpe" });
  add(`tl.to("#c1-ficha .ficha-l", {color:"#f97316", duration:0.2}, ${r3(P("incendio") - 0.1)});`);
  latido("#c1-ficha .ficha-l", P("incendio"), 1.12);

  T.escena("c1b", `<div class="texto-miedo" style="top:780px; font-size:100px">AHÍ NO VIVE</div>
    <div class="texto-miedo rojo" id="c1b-t" style="top:900px; font-size:170px">NADIE</div>`, { fondo: "#000" });
  T.cortar("c1b", tNadie - 0.6, { tipo: "glitch" });
  T.aparecer("#c1b-t", T.Pdesde("nadie", tComun) - 0.05, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });

  // ================================================ C1c · primer plano de Lucas: «Pero yo lo escuché»
  T.escena("c1c", `
    <div class="pared-luz" style="left:90px; top:500px; width:900px; height:1100px"></div>
    ${T.pj("c1c-lucas", "lucas3", 430, 1180, 2.6, LUCAS)}`, { fondo: "#141210" });
  T.cortar("c1c", tLucasC, { tipo: "seco" });
  pose("lucas3", tLucasC, { cejas: -8, boca: BOCA.triste, bI: 25, bD: -25, aI: -50, aD: 50, dur: 0.01 });
  T.voz("lucas3", "lucas", tLucasC, tVecina);
  add(`tl.to("#lucas3-cabeza", {rotation:6, svgOrigin:"110 170", duration:0.25, yoyo:true, repeat:3}, ${r3(tLucasC + 0.3)});`);
  T.empuje("c1c", tLucasC, tVecina, { de: 1, a: 1.12, origen: "50% 30%" });

  // ================================================ C2 · la vecina abre, sale, le agarra del brazo y le susurra (con su voz)
  const sV = seg("vecina", 1);
  const txtV = "No le digas al portero que lo oíste.";
  T.escena("c2", `
    <div class="pared-luz" style="left:140px; top:560px; width:900px; height:1000px"></div>
    <div class="marco-v"><div class="casa-v"></div>
      ${T.pj("c2-vecina", "vecina", 160, 360, 1.35, VECINA, { espejo: true })}
      <div class="hoja3d" id="c2-hoja" style="background:#292524"><i class="manija" style="left:auto; right:30px"></i></div></div>
    ${T.pj("c2-lucas", "lucas4", 170, 880, 1.45, LUCAS)}
    <div class="texto-miedo" id="c2-txt" style="top:1440px; font-size:58px">«${T.escribirTexto("c2-t", sV.ini, txtV, { cps: txtV.length / Math.max(0.8, sV.fin - sV.ini) })}»</div>`, { fondo: "#0c0a0a" });
  T.cortar("c2", tVecina, { tipo: "negro" });
  vidaPersonaje("lucas4", tVecina, tPregunta, 9);
  T.abrirPuerta("#c2-hoja", P("vecina") - 0.2, { dur: 0.8, angulo: 82, origen: "100% 50%" });
  T.colocar("c2-vecina", 0, 0);
  const tAg = P("agarra");
  const tFuera = T.andar("vecina", "c2-vecina", P("vecina") + 0.3, tAg - 0.1, { x0: 0, x1: 150, paso: 0.28 });
  vidaPersonaje("vecina", tFuera, tPregunta, 10);
  add(`tl.to("#lucas4-cabeza", {rotation:10, svgOrigin:"110 170", duration:0.4}, ${r3(P("vecina"))});`);
  pose("vecina", tAg - 0.1, { bD: -80, aD: -10, cejas: -6, boca: BOCA.oh, dur: 0.2 });
  pose("lucas4", tAg, { cejas: -6, boca: BOCA.oh });
  sacudir("#c2-lucas", tAg, { x: 6, veces: 4 });
  T.inclinar("vecina", sV.ini - 0.4, -10, 0.4);
  T.voz("vecina", "vecina", sV.ini - 0.1, sV.fin + 0.1);
  sfx("t-susurro", sV.ini - 0.1);
  T.oscurecer(sV.ini - 0.3, 0.45, 0.8);
  T.empuje("c2", tVecina, tPregunta, { de: 1, a: 1.15, origen: "55% 55%" });
  T.aparecer("#c2-txt", sV.ini - 0.05, { dur: 0.2 });
  sfx("t-subida", tPregunta - 1.4);

  T.oscurecer(tPregunta - 0.2, 0, 0.2);
  T.tarjetaVoto({
    pregunta: "¿QUÉ HACE LUCAS?",
    a: { txt: "Pregunta a la vecina qué pasó", icono: "message-circle-question" },
    b: { txt: "Revisa las cámaras de seguridad", icono: "cctv" },
    tPregunta, tA: F("Opción a").ini - 0.1, tB: F("Opción be").ini - 0.1, tVota: F("Vota").ini, parte: 3,
  });

  T.escribirTerror({
    rojas: ["nadie", "trece", "13", "nunca", "número", "cuna", "tapió", "incendio", "1987", "oíste", "locura", "cantando", "escuché"],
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
.telefonillo { position:absolute; width:200px; height:320px; border-radius:20px; background:#d6d3d1; border:6px solid #78716c; padding:20px; }
.telefonillo.grande { left:140px; top:450px; width:800px; height:1150px; border-radius:50px; padding:60px; border-width:12px; }
.tel-pant { position:relative; width:100%; height:640px; border-radius:24px; background:#04121c; overflow:hidden; box-shadow:inset 0 0 80px rgba(14,165,233,.5); display:flex; flex-direction:column; align-items:center; justify-content:center; gap:20px; }
.estatica { position:absolute; inset:0; background:repeating-linear-gradient(0deg, rgba(255,255,255,.25) 0 3px, transparent 3px 7px); opacity:.8; }
.tel-txt { position:relative; font-size:66px; font-weight:900; color:#7dd3fc; opacity:0; }
.tel-piso { position:relative; font-size:150px; font-weight:900; color:#ef4444; text-shadow:0 0 50px rgba(239,68,68,.9); opacity:0; }
.tel-botones { display:flex; justify-content:center; gap:60px; margin-top:80px; }
.tel-botones i { width:120px; height:120px; border-radius:50%; background:#a8a29e; border:8px solid #78716c; }
.pared-piso { position:absolute; inset:0; background:linear-gradient(180deg,#18181f,#0c0c10); }
.marco { position:absolute; left:470px; top:560px; width:440px; height:900px; background:#0c0a09; border:14px solid #3f3f46; border-bottom:none; }
.rellano { position:absolute; inset:0; background:linear-gradient(180deg,#1a1a20,#08080a); overflow:hidden; }
.fluor { position:absolute; left:110px; top:40px; width:200px; height:18px; border-radius:9px; background:#e0f2fe; box-shadow:0 0 90px 40px rgba(224,242,254,.3); }
.suelo-r { position:absolute; left:0; right:0; bottom:0; height:260px; background:linear-gradient(180deg,#141418,#050506); }
.hoja3d { position:absolute; inset:0; background:#3b2a20; border:10px solid #1c1410; }
.manija { position:absolute; left:30px; top:50%; width:110px; height:24px; border-radius:12px; background:#a8a29e; transform-origin:12% 50%; }
.mirilla2 { position:absolute; left:50%; top:30%; width:36px; height:36px; margin-left:-18px; border-radius:50%; background:#57534e; border:6px solid #a8a29e; }
.escalera { position:absolute; inset:0; }
.escalera i { position:absolute; width:260px; height:90px; background:linear-gradient(180deg,#3f3f46,#27272a); border-top:8px solid #52525b; }
.barandilla { position:absolute; left:60px; top:1430px; width:1300px; height:12px; background:#71717a; transform:rotate(-45deg); transform-origin:0 0; }
.linterna { position:absolute; left:-950px; top:-80px; width:2400px; height:2400px; pointer-events:none;
  background:radial-gradient(circle at 50% 50%, transparent 0 230px, rgba(0,0,0,.55) 330px, rgba(0,0,0,.93) 520px); }
.placa { position:absolute; width:190px; height:130px; border-radius:16px; background:#e7e5e4; color:#1c1917; font-size:90px; font-weight:900; display:flex; align-items:center; justify-content:center; }
.placa.hueco { background:#0c0a09; border:6px dashed #57534e; color:${T.ROJO}; opacity:0; }
.tramo { position:absolute; inset:0; }
.tramo i { position:absolute; height:70px; background:linear-gradient(180deg,#2a1414,#140808); border-top:6px solid #3f1d1d; }
.luz-roja { position:absolute; left:140px; top:300px; width:800px; height:700px; border-radius:50%; background:radial-gradient(closest-side, rgba(220,38,38,.45), transparent); }
.nota-m { position:absolute; opacity:0; }
.porteria { position:absolute; inset:0; background:linear-gradient(180deg,#2a2520,#141210); }
.buzones { position:absolute; left:560px; top:420px; width:420px; height:360px; background:repeating-linear-gradient(0deg,#57534e 0 8px,#78716c 8px 100px), #78716c; border:10px solid #44403c; }
.mostrador { position:absolute; left:500px; top:1060px; width:640px; height:700px; background:linear-gradient(180deg,#5b3a1e,#3b2412); border-top:20px solid #7c4a24; }
.ficha { position:absolute; left:300px; top:1390px; width:720px; height:380px; border-radius:20px; background:#f5f5f4; padding:30px 40px; opacity:0; box-shadow:0 20px 50px rgba(0,0,0,.6); }
.ficha-t { font-size:96px; font-weight:900; color:#1c1917; }
.ficha-l { display:flex; align-items:center; gap:16px; font-size:56px; font-weight:900; color:#57534e; margin-top:110px; white-space:nowrap; }
.ficha-sello { position:absolute; right:30px; top:150px; padding:6px 26px; border:8px solid ${T.ROJO}; color:${T.ROJO}; font-size:66px; font-weight:900; transform:rotate(-10deg); opacity:0; }
.pared-luz { position:absolute; border-radius:50%; background:radial-gradient(closest-side, rgba(253,230,138,.16), transparent); }
.marco-v { position:absolute; left:560px; top:520px; width:440px; height:900px; border:14px solid #3f3f46; border-bottom:none; background:#0c0a09; }
.casa-v { position:absolute; inset:0; background:linear-gradient(180deg,#fde68a,#b45309); opacity:.55; }
`,
  });
}
