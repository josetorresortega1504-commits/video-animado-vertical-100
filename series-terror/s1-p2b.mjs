// Serie 1 · «La llamada de las 3:00» · Parte 2 · ganó la B (sale a la cocina)
// Versión con resumen de la parte 1, voz propia de Ana y más acción y suspenso.
import * as T from "../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido, frase, seg } = T;

const ANA = { camiseta: "#64748b", pantalon: "#334155", pelo: "#1c1917", piel: "#e8c0a0", melena: true };

const htmlVapor = (id, x, y, esc = 1) => `<svg class="vapor" style="left:${x}px; top:${y}px; transform:scale(${esc})" viewBox="0 0 120 160" width="120" height="160" overflow="visible">
  ${[0, 1, 2].map((k) => `<path id="${id}-v${k}" d="M${30 + k * 30} 150 C${10 + k * 30} 110 ${50 + k * 30} 80 ${30 + k * 30} 40" stroke="#e7e5e4" stroke-width="10" stroke-linecap="round" fill="none" opacity="0"/>`).join("")}</svg>`;
function vapor(id, t0, t1) {
  const vueltas = Math.max(1, Math.floor((t1 - t0) / 1.4));
  [0, 1, 2].forEach((k) => add(`tl.fromTo("#${id}-v${k}", {opacity:0, y:0}, {opacity:0.7, y:-90, duration:0.7, ease:"sine.out", yoyo:true, repeat:${vueltas * 2 - 1}, immediateRender:false}, ${r3(t0 + k * 0.35)});`));
}
const anaSeg = (re) => { const x = T.segs("ana").find((s) => re.test(s.texto)); if (!x) throw new Error("ana: " + re); return x; };

export function construir(dir, correcciones = {}) {
  T.iniciarTerror(dir, { correcciones });
  const F = (s, n) => frase(s, n);
  const tGano = F("Ganó").ini - 0.25;
  const tL1 = seg("ana", 1).ini - 0.35;
  const tPasillo = F("sale del cuarto").ini - 0.2;
  const tAbre = F("Ana abre la puerta").ini - 0.7;
  const tCocina = F("cocina está vacía").ini - 0.2;
  const tCaliente = F("tazas").ini - 0.2;
  const sPinta = anaSeg(/pintalabios/i);
  const tComun = F("mañana siguiente").ini - 0.35;
  const tRegistro = F("Las llamadas de las tres").ini - 0.3;
  const tHizo = F("Las hizo").ini - 0.3;
  const sDormida = anaSeg(/llamé/i);
  const tNevera = F("en la nevera").ini - 0.3;
  const tNota = F("no te creas").ini - 0.3;
  const sLetra = anaSeg(/mi letra/i);
  const tPregunta = F("Qué hace").ini - 0.1;

  // ================================================ RESUMEN DE LA PARTE 1
  const tLlamada = F("viene de su propio").ini - 0.1;
  const tContesta = F("Anoche").ini - 0.2;
  const tElla = F("Ella ya está").ini - 0.1;
  const tSola = F("vive sola").ini - 0.2;
  T.escena("r1", `
    ${T.ventana("r1-ven", { x: 90, y: 470, w: 380, h: 480 })}
    <div class="pared-luz" style="left:60px; top:900px; width:520px; height:600px"></div>
    <div class="cama" style="left:520px; top:1080px; width:620px; height:330px"><i class="almohada"></i><i class="manta"></i></div>
    <div class="mesilla" style="left:100px; top:1220px; width:500px; height:340px"></div>
    ${T.relojDigital("r1-r", "3:00", { x: 130, y: 1110, size: 100 })}
    <div class="movil-mesa" id="r1-mov" style="left:420px; top:1178px"><div class="movil-mesa-luz" id="r1-movluz"></div></div>
    <div class="halo" id="r1-halo" style="left:255px; top:960px"></div>`);
  T.cortar("r1", 0, { tipo: "seco" });
  add(`tl.set(["#r1-movluz", "#r1-halo"], {opacity:0}, 0);`);
  latido("#r1-r", P(["tres", "3"]) + 0.1, 1.12); sfx("t-latido", P(["tres", "3"]) + 0.1);
  add(`tl.to(["#r1-movluz", "#r1-halo"], {opacity:1, duration:0.15}, ${r3(P("suena") - 0.25)});`);
  sacudir("#r1-mov", P("suena") - 0.25, { x: 8, veces: 15 }); sfx("t-telefono", P("suena") - 0.3);
  T.empuje("r1", 0, tLlamada, { de: 1, a: 1.22, origen: "35% 62%" });

  T.escena("r2", `
    ${T.movil("r2-m", { x: 290, y: 470, w: 500, nombre: "Ana", detalle: "Llamada entrante" })}
    <div class="aviso" id="r2-aviso">${T.icono("triangle-alert", { size: 64, color: "#fff" })} ES TU NÚMERO</div>`);
  T.cortar("r2", tLlamada, { tipo: "glitch" });
  T.empuje("r2", tLlamada, tContesta, { de: 1.05, a: 1.15 });
  sacudir("#r2-m", tLlamada, { x: 6, veces: 9 });
  T.aparecer("#r2-aviso", P("propio") - 0.1, { desde: "scale:1.6", dur: 0.3, ease: "power4.out" });
  T.susto(P(["número", "numero"]) - 0.05, { fuerza: 0.5 });

  const sSalgas = F("no salgas");
  T.escena("r3", `
    <div class="pared-luz azul" style="left:140px; top:520px; width:800px; height:900px"></div>
    ${T.ventana("r3-ven", { x: 640, y: 470, w: 320, h: 420 })}
    <div class="cabecero"></div>
    ${T.pj("r3-ana", "ana0", 430, 860, 1.55, ANA)}
    <div class="cama" style="left:-40px; top:1130px; width:1160px; height:420px"><i class="manta grande"></i></div>
    <div class="susurro texto-miedo" id="r3-txt" style="top:1560px; font-size:64px">«${T.escribirTexto("r3-t", sSalgas.ini, "No salgas del cuarto.", { cps: 20 / Math.max(0.8, sSalgas.fin - sSalgas.ini) })}»</div>`);
  T.cortar("r3", tContesta, { tipo: "negro" });
  vidaPersonaje("ana0", tContesta, tElla, 3);
  pose("ana0", tContesta + 0.3, { bD: -135, aD: -70, dur: 0.4 });
  pose("ana0", P("escuchó") - 0.1, { cejas: -6, boca: BOCA.oh });
  sfx("t-susurro", sSalgas.ini - 0.1);
  T.empuje("r3", tContesta, tElla, { de: 1, a: 1.3, origen: "50% 55%" });
  T.aparecer("#r3-txt", sSalgas.ini - 0.05, { dur: 0.2 });

  T.escena("r4", `
    <div class="texto-miedo rojo" id="r4-t1" style="top:760px; font-size:120px">ELLA</div>
    <div class="texto-miedo" id="r4-t2" style="top:900px; font-size:86px">YA ESTÁ EN</div>
    <div class="texto-miedo rojo" id="r4-t3" style="top:1010px; font-size:120px">LA COCINA</div>`, { fondo: "#000" });
  T.cortar("r4", tElla, { tipo: "glitch" });
  T.aparecer("#r4-t1", tElla + 0.05, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.aparecer("#r4-t2", T.Pdesde(["está", "esta"], tElla) - 0.1, { dur: 0.25 });
  T.aparecer("#r4-t3", T.Pdesde("cocina", tElla) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  T.susto(T.Pdesde("cocina", tElla));

  T.escena("r5", `
    <div class="pared-luz azul" style="left:40px; top:300px; width:1000px; height:1200px"></div>
    ${T.pj("r5-ana", "ana1", 430, 1406, 2.8, ANA)}`);
  T.cortar("r5", tSola, { tipo: "seco" });
  pose("ana1", tSola, { cejas: -9, boca: BOCA.oh, dur: 0.01 });
  vidaPersonaje("ana1", tSola, tGano, 5);
  T.empuje("r5", tSola, tGano, { de: 1, a: 1.12, origen: "50% 40%" });
  sfx("t-latido", T.Pdesde("sola", tSola) - 0.1);
  T.resumen(0, tGano);

  // ================================================ «GANÓ LA B»
  T.introParte({ parte: 2, rama: "b", titulo: "LA LLAMADA DE LAS 3:00", t0: tGano });

  // ================================================ L1 · en la cama: Ana se convence… y aparta la manta
  T.escena("l1", `
    <div class="pared-luz azul" style="left:60px; top:520px; width:900px; height:900px"></div>
    ${T.ventana("l1-ven", { x: 80, y: 470, w: 300, h: 400 })}
    <div class="cabecero"></div>
    ${T.pj("l1-ana", "ana", 430, 860, 1.55, ANA)}
    <div class="cama" style="left:-40px; top:1130px; width:1000px; height:420px"><i class="manta grande" id="l1-manta"></i></div>
    <div class="mesilla" style="left:820px; top:1180px; width:300px; height:380px"></div>`);
  T.cortar("l1", tL1, { tipo: "negro" });
  add(`tl.set("#l1-manta", {y:-150}, 0);`);
  pose("ana", tL1, { bI: -25, bD: 25, aI: -120, aD: 120, cejas: -7, boca: BOCA.triste, dur: 0.01 });
  T.voz("ana", "ana", tL1, tPasillo);
  T.miedo("ana", tL1, seg("ana", 2).ini);
  add(`tl.to("#ana-cabeza", {rotation:-10, svgOrigin:"110 170", duration:0.4, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(seg("ana", 2).ini)});`);
  sfx("t-platos", seg("ana", 2).fin + 0.05);
  add(`tl.to("#l1-manta", {y:120, duration:0.6, ease:"power2.in"}, ${r3(tPasillo - 0.7)});`);
  pose("ana", tPasillo - 0.7, { bI: 0, bD: 0, aI: 0, aD: 0, dur: 0.4 });
  sfx("t-crujido", tPasillo - 0.6);
  T.empuje("l1", tL1, tPasillo, { de: 1, a: 1.15, origen: "50% 45%" });

  // ================================================ L2 · el pasillo a oscuras: camina hacia la luz de la cocina y llama
  const sHola = seg("ana", 4);  // «¿Hola?»
  T.escena("l2", `
    <div class="pasillo"><i class="pared-i"></i><i class="pared-d"></i><i class="suelo"></i></div>
    <div class="cocina-luz" id="l2-luz"></div>
    <div class="sombra-pared" id="l2-sombra">${T.silueta("l2-sil", 0, 0, 1, { ojos: "transparent" })}</div>
    ${T.pj("l2-ana", "ana2", 430, 1180, 1.5, ANA)}`);
  T.cortar("l2", tPasillo, { tipo: "negro" });
  T.colocar("l2-ana", 0, 0);
  // camina de espaldas a cámara, hacia el fondo (se hace pequeña)
  const tPara = T.andar("ana2", "l2-ana", tPasillo + 0.1, sHola.ini - 0.1, { y1: -140, s1: 0.72, paso: 0.38, bote: 6 });
  vidaPersonaje("ana2", tPara, tAbre, 6);
  T.voz("ana2", "ana", sHola.ini - 0.05, tAbre);
  pose("ana2", sHola.ini, { cejas: -6, boca: BOCA.oh });
  T.andar("ana2", "l2-ana", seg("ana", 5).fin + 0.15, tAbre, { y0: -140, y1: -300, s0: 0.72, s1: 0.48, paso: 0.4, bote: 5 });
  T.parpadeo("#l2-luz", sHola.ini - 0.3, { veces: 3 });
  T.aparecer("#l2-sombra", seg("ana", 5).ini, { desde: "x:-60", dur: 0.6, ease: "sine.out" });
  add(`tl.to("#l2-sombra", {x:120, opacity:0, duration:0.5, ease:"power2.in"}, ${r3(seg("ana", 5).fin + 0.2)});`);
  sfx("t-latido", seg("ana", 5).fin);
  T.oscurecer(tPasillo, 0.35, 1.5);
  T.empuje("l2", tPasillo, tAbre, { de: 1, a: 1.25, origen: "50% 45%" });

  // ================================================ L3 · abre la puerta de la cocina
  T.escena("l3", `
    <div class="pared-cuarto"></div>
    <div class="marco"><div class="pasillo-mini"><i class="cocina-mini"></i></div>
      <div class="hoja3d" id="l3-hoja"><i class="manija" id="l3-manija"></i></div></div>
    <div class="luz-suelo" id="l3-luzsuelo"></div>
    ${T.pj("l3-ana", "anab", 90, 990, 1.4, ANA)}`, { fondo: "#0b0b12" });
  T.cortar("l3", tAbre, { tipo: "seco" });
  T.oscurecer(tAbre, 0, 0.3);
  add(`tl.set("#l3-luzsuelo", {opacity:0}, 0);`);
  T.colocar("l3-ana", 0, 0);
  const tLl = T.andar("anab", "l3-ana", tAbre, tAbre + 0.6, { x0: 0, x1: 70, paso: 0.3 });
  pose("anab", tLl, { bD: -70, aD: -20, dur: 0.25 });
  T.girarManija("#l3-manija", tLl + 0.15);
  T.abrirPuerta("#l3-hoja", tLl + 0.5, { dur: 1.0 });
  add(`tl.to("#l3-luzsuelo", {opacity:1, duration:0.8}, ${r3(tLl + 0.7)});`);
  pose("anab", tLl + 1.1, { bD: 0, aD: 0, dur: 0.3 });
  T.andar("anab", "l3-ana", tLl + 1.3, tCocina + 0.1, { x0: 70, x1: 190, y0: 0, y1: -60, s0: 1, s1: 0.6, paso: 0.3 });
  add(`tl.to("#l3-ana", {opacity:0, duration:0.3}, ${r3(tCocina - 0.25)});`);

  // ================================================ L4 · la cocina vacía… mesa para dos
  T.escena("l4", `
    <div class="cocina-fondo"><i class="azulejos"></i><i class="lampara" id="l4-lamp"></i></div>
    ${T.pj("l4-ana", "anac", 120, 830, 1.3, ANA)}
    <div class="mesa"><i class="mantel"></i></div>
    <div class="plato" id="l4-p1" style="left:300px; top:1190px"></div>
    <div class="plato" id="l4-p2" style="left:640px; top:1190px"></div>
    <div class="taza" id="l4-t1" style="left:470px; top:1120px"></div>
    <div class="taza" id="l4-t2" style="left:810px; top:1120px"></div>
    <div class="silla" style="left:230px"></div><div class="silla" style="left:720px"></div>
    <div class="texto-miedo rojo" id="l4-dos" style="top:520px; font-size:130px">PARA DOS</div>`, { fondo: "#14100a" });
  T.cortar("l4", tCocina, { tipo: "seco" });
  T.colocar("l4-ana", -300, 0);
  T.andar("anac", "l4-ana", tCocina, P(["vacía", "vacia"]) + 0.2, { x0: -300, x1: 0, paso: 0.3 });
  vidaPersonaje("anac", P(["vacía", "vacia"]) + 0.3, tCaliente, 11);
  const tPero = T.Pdesde("pero", tCocina);
  pose("anac", tPero - 0.1, { cejas: -6, boca: BOCA.oh });
  T.inclinar("anac", T.Pdesde("mesa", tCocina) - 0.1, 6);
  T.parpadeo("#l4-lamp", P(["vacía", "vacia"]) - 0.1, { veces: 3 });
  ["#l4-p1", "#l4-p2", "#l4-t1", "#l4-t2"].forEach((s, i) => T.aparecer(s, T.Pdesde("mesa", tCocina) + i * 0.12, { desde: "y:-30", dur: 0.3 }));
  sfx("t-platos", T.Pdesde("mesa", tCocina));
  T.aparecer("#l4-dos", T.Pdesde("dos", tCocina) - 0.1, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });
  sfx("t-latido", T.Pdesde("dos", tCocina));
  T.empuje("l4", tCocina, tCaliente, { de: 1, a: 1.1, origen: "50% 65%" });

  // ================================================ L5 · la taza caliente con su pintalabios
  T.escena("l5", `
    <div class="pared-luz" style="left:40px; top:400px; width:1000px; height:1200px; background:radial-gradient(closest-side, rgba(253,230,138,.25), transparent)"></div>
    <div class="taza grande" id="l5-taza"><i class="asa"></i><i class="labios" id="l5-labios"></i></div>
    ${htmlVapor("l5", 440, 620, 2.2)}
    <div class="mano-ana" id="l5-mano"><i></i><i></i><i></i><i></i></div>`, { fondo: "#0f0b07" });
  T.cortar("l5", tCaliente, { tipo: "glitch" });
  vapor("l5", tCaliente, sPinta.ini);
  add(`tl.fromTo("#l5-mano", {x:-600}, {x:0, duration:1.4, ease:"power2.out", immediateRender:false}, ${r3(tCaliente + 0.2)});`);
  add(`tl.to("#l5-mano", {x:-140, duration:0.25, ease:"power3.out"}, ${r3(P("caliente") + 0.1)});`);
  sacudir("#l5-taza", P("caliente") + 0.1, { x: 4, veces: 3 });
  const tLab = T.Pdesde("pintalabios", tCaliente);
  T.aparecer("#l5-labios", tLab - 0.15, { desde: "scale:0.4", dur: 0.25, ease: "power4.out" });
  add(`tl.to("#l5-mano", {x:-700, duration:0.3, ease:"power3.in"}, ${r3(tLab + 0.1)});`);
  T.susto(tLab + 0.1, { fuerza: 0.8 });
  T.empuje("l5", tCaliente, sPinta.ini - 0.3, { de: 1, a: 1.2, origen: "50% 55%" });

  // ================================================ L6 · primer plano de Ana: «Ese es mi pintalabios…»
  T.escena("l6", `
    <div class="pared-luz" style="left:40px; top:300px; width:1000px; height:1200px; background:radial-gradient(closest-side, rgba(253,230,138,.28), transparent)"></div>
    ${T.pj("l6-ana", "ana3", 430, 1406, 2.8, ANA)}`, { fondo: "#14100a" });
  T.cortar("l6", sPinta.ini - 0.3, { tipo: "seco" });
  pose("ana3", sPinta.ini - 0.3, { cejas: -9, boca: BOCA.oh, dur: 0.01 });
  T.voz("ana3", "ana", sPinta.ini - 0.1, tComun, { cerrada: BOCA.oh });
  T.miedo("ana3", sPinta.ini, tComun);
  add(`tl.to("#ana3-cabeza", {rotation:-8, svgOrigin:"110 170", duration:0.5, yoyo:true, repeat:3, ease:"sine.inOut"}, ${r3(sPinta.ini + 0.4)});`);
  T.empuje("l6", sPinta.ini - 0.3, tComun, { de: 1, a: 1.15, origen: "50% 40%" });

  // ================================================ C1 · por la mañana: el móvil y el registro
  T.escena("c1", `
    <div class="manana"></div>
    ${T.pj("c1-ana", "anam", 430, 900, 1.6, ANA)}
    <div class="movil-mano" id="c1-movil"></div>`, { fondo: "#1e293b" });
  T.cortar("c1", tComun, { tipo: "negro" });
  vidaPersonaje("anam", tComun, tRegistro, 12);
  pose("anam", tComun, { bI: -20, bD: 20, aI: -115, aD: 115, dur: 0.01 });
  add(`tl.to("#anam-cabeza", {rotation:8, svgOrigin:"110 170", duration:0.5}, ${r3(tComun + 0.3)});`);
  T.empuje("c1", tComun, tRegistro, { de: 1, a: 1.25, origen: "50% 50%" });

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

  // ================================================ C2 · mientras dormía, el móvil llamaba solo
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
  T.empuje("c2", tHizo, sDormida.ini - 0.3, { de: 1, a: 1.15, origen: "30% 62%" });
  add(`tl.set(["#c2-luz", "#c2-halo"], {opacity:0}, 0);`);
  add(`tl.fromTo("#c2-bulto", {scaleY:1}, {scaleY:1.06, transformOrigin:"50% 100%", duration:1.1, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil((sDormida.ini - tHizo) / 1.1)}, immediateRender:false}, ${r3(tHizo)});`);
  T.aparecer("#c2-z", tHizo + 0.2, { dur: 0.5 });
  const tTel2 = T.Pdesde(["teléfono", "telefono"], tHizo) - 0.1;
  add(`tl.to(["#c2-luz", "#c2-halo"], {opacity:1, duration:0.15}, ${r3(tTel2)});`);
  sacudir("#c2-mov", tTel2, { x: 6, veces: 9 });
  sfx("t-telefono", tTel2);
  T.aparecer("#c2-burb", tTel2 + 0.3, { desde: "y:30, scale:0.8", dur: 0.35, ease: "back.out(2)" });
  latido("#c2-r", T.Pdesde(["dormía", "dormia"], tHizo), 1.12);

  // ================================================ C2b · Ana, con el móvil en la mano: «Me llamé a mí misma…»
  T.escena("c2b", `
    <div class="manana"></div>
    ${T.pj("c2b-ana", "anam2", 430, 1406, 2.8, ANA)}`, { fondo: "#1e293b" });
  T.cortar("c2b", sDormida.ini - 0.3, { tipo: "seco" });
  pose("anam2", sDormida.ini - 0.3, { cejas: -8, boca: BOCA.oh, dur: 0.01 });
  T.voz("anam2", "ana", sDormida.ini - 0.1, tNevera);
  T.miedo("anam2", sDormida.ini, tNevera);
  add(`tl.to("#anam2-cabeza", {rotation:10, svgOrigin:"110 170", duration:0.6, yoyo:true, repeat:1, ease:"sine.inOut"}, ${r3(sDormida.ini + 0.2)});`);
  T.empuje("c2b", sDormida.ini - 0.3, tNevera, { de: 1, a: 1.12, origen: "50% 40%" });

  // ================================================ C3 · la nevera y la nota
  T.escena("c3", `
    <div class="manana"></div>
    <div class="nevera" style="left:560px; width:460px"><i class="tirador" style="left:30px"></i><i class="raya"></i><i class="nota-mini" id="c3-mini"></i></div>
    ${T.pj("c3-ana", "anan", 220, 1000, 1.45, ANA)}`, { fondo: "#334155" });
  T.cortar("c3", tNevera, { tipo: "seco" });
  T.colocar("c3-ana", -300, 0);
  const tNotaP = T.Pdesde("nota", tNevera);
  const tPar = T.andar("anan", "c3-ana", tNevera, tNotaP - 0.1, { x0: -300, x1: 0, paso: 0.3 });
  vidaPersonaje("anan", tPar, tNota, 13);
  T.inclinar("anan", tNotaP - 0.05, 7);
  pose("anan", tNotaP, { cejas: -6, boca: BOCA.oh });
  latido("#c3-mini", tNotaP, 1.3);
  T.empuje("c3", tNevera, tNota, { de: 1, a: 1.15, origen: "70% 50%" });

  const sNota = F("no te creas");
  const txt = "Mañana no te creas a ti misma.";
  T.escena("c3b", `
    <div class="manana"></div>
    <div class="nevera"><i class="tirador"></i><i class="raya"></i></div>
    <div class="nota" id="c3-nota"><div class="nota-txt">${T.escribirTexto("c3-t", sNota.ini, txt, { cps: txt.length / Math.max(0.8, sNota.fin - sNota.ini) })}</div><div class="iman"></div></div>`, { fondo: "#334155" });
  T.cortar("c3b", tNota, { tipo: "seco" });
  add(`tl.fromTo("#c3-nota", {rotation:-3}, {rotation:3, transformOrigin:"50% 0", duration:0.9, ease:"sine.inOut", yoyo:true, repeat:3, immediateRender:false}, ${r3(tNota)});`);
  T.empuje("c3b", tNota, sLetra.ini - 0.3, { de: 1, a: 1.3, origen: "50% 45%" });
  sfx("t-susurro", sNota.ini - 0.1);
  T.susto(sNota.fin - 0.2, { fuerza: 0.7 });

  // ================================================ C3c · Ana junto a la nota: «Es mi letra. Yo no escribí eso.»
  T.escena("c3c", `
    <div class="manana"></div>
    <div class="nevera" style="left:540px; width:600px"><i class="raya"></i><div class="nota" style="left:60px; top:600px; width:420px; height:390px; padding:40px 30px"><div class="nota-txt" style="font-size:56px">Mañana no te creas a ti misma.</div><div class="iman" style="left:180px"></div></div></div>
    ${T.pj("c3c-ana", "anan2", 120, 1150, 2.0, ANA)}`, { fondo: "#334155" });
  T.cortar("c3c", sLetra.ini - 0.3, { tipo: "seco" });
  pose("anan2", sLetra.ini - 0.3, { cejas: -9, boca: BOCA.oh, bI: -20, bD: 20, dur: 0.01 });
  add(`tl.set("#anan2-cabeza", {rotation:10, svgOrigin:"110 170"}, ${r3(sLetra.ini - 0.3)});`);
  T.voz("anan2", "ana", sLetra.ini - 0.1, tPregunta);
  T.miedo("anan2", sLetra.ini, tPregunta);
  T.oscurecer(sLetra.ini, 0.4, 1.2);
  T.empuje("c3c", sLetra.ini - 0.3, tPregunta, { de: 1, a: 1.12, origen: "40% 40%" });
  sfx("t-subida", tPregunta - 1.4);

  T.oscurecer(tPregunta - 0.2, 0, 0.2);
  T.tarjetaVoto({
    pregunta: "¿QUÉ HACE ANA?",
    a: { txt: "Pone una cámara para grabarse mientras duerme", icono: "video" },
    b: { txt: "Apaga el teléfono y lo esconde fuera de casa", icono: "phone-off" },
    tPregunta, tA: F("Opción a").ini - 0.1, tB: F("Opción be").ini - 0.1, tVota: F("Vota").ini, parte: 3,
  });

  T.escribirTerror({
    rojas: ["dos", "caliente", "pintalabios", "salientes", "dormía", "letra", "misma", "número", "cocina", "sola", "dormida", "viento"],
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

.almohada { position:absolute; right:60px; top:-50px; width:220px; height:90px; border-radius:40px; background:#cbd5e1; opacity:.35; }
.aviso { position:absolute; left:190px; top:1560px; width:700px; height:110px; border-radius:24px; background:${T.ROJO}; color:#fff; display:flex; align-items:center; justify-content:center; gap:18px; font-size:58px; font-weight:900; opacity:0; }
.susurro { opacity:0; color:#c7d2fe; font-style:italic; }
.pasillo { position:absolute; inset:0; background:#07070a; }
.pared-i { position:absolute; left:0; top:300px; width:360px; height:1500px; background:linear-gradient(90deg,#141418,#0b0b0e); clip-path:polygon(0 0, 100% 22%, 100% 78%, 0 100%); }
.pared-d { position:absolute; right:0; top:300px; width:360px; height:1500px; background:linear-gradient(270deg,#141418,#0b0b0e); clip-path:polygon(0 22%, 100% 0, 100% 100%, 0 78%); }
.suelo { position:absolute; left:0; right:0; top:1470px; height:450px; background:linear-gradient(180deg,#0e0e12,#050506); clip-path:polygon(33% 0, 67% 0, 100% 100%, 0 100%); }
.cocina-luz { position:absolute; left:360px; top:630px; width:360px; height:840px; background:linear-gradient(180deg,#fde68a,#f59e0b); box-shadow:0 0 140px 40px rgba(253,230,138,.35); }
.sombra-pared { position:absolute; left:400px; top:820px; width:220px; height:480px; opacity:0; filter:blur(6px); transform-origin:50% 100%; }
.sombra-pared .silueta { opacity:.85; }
`,
  });
}
