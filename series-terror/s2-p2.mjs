// Serie 2 · «El piso que no existe» · Parte 2 (rama a / b), con las acciones animadas.
import * as T from "../scripts/terror.mjs";
const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido } = T;

const LUCAS = { camiseta: "#3f3f46", pantalon: "#1f2937", pelo: "#292524", piel: "#e2b896" };
const PORTERO = { camiseta: "#1e3a8a", pantalon: "#1e293b", pelo: "#a8a29e", piel: "#d6a682", gorra: "#1e3a8a" };
const VECINA = { camiseta: "#581c87", pantalon: "#3b0764", pelo: "#d6d3d1", piel: "#e8c0a0", melena: true };
const OP = (n) => P(["opción", "opcion"], n);

export function construir(dir, rama, correcciones = {}) {
  T.iniciarTerror(dir, { correcciones });
  const tLucas = P("lucas", 1) - 0.15;
  const tComun = P(["día", "dia"], 1) - 0.45;
  const tVecina = P("vecina") - 0.9;
  const tPregunta = Math.max(T.Pantes("qué", P("hace") + 0.01), P("hace") - 0.45) - 0.1;

  T.introParte({ parte: 2, rama, titulo: "EL PISO QUE NO EXISTE" });

  if (rama === "a") {
    // A1 · Lucas va a la puerta, la abre y se asoma: el rellano está vacío
    const tSuelo = P("suelo") - 0.45;
    T.escena("a1", `
      <div class="pared-piso"></div>
      <div class="marco"><div class="rellano"><i class="fluor" id="a1-luz"></i><i class="suelo-r"></i></div>
        <div class="hoja3d" id="a1-hoja"><i class="manija" id="a1-manija"></i><i class="mirilla2"></i></div></div>
      ${T.pj("a1-lucas", "lucas", 80, 1000, 1.4, LUCAS)}`, { fondo: "#0c0c10" });
    T.cortar("a1", tLucas, { tipo: "negro" });
    T.colocar("a1-lucas", -120, 0);
    const tLlega = T.andar("lucas", "a1-lucas", tLucas, P("abre") - 0.1, { x0: -120, x1: 60, paso: 0.28 });
    pose("lucas", tLlega, { bD: -70, aD: -20, dur: 0.25 });
    T.girarManija("#a1-manija", tLlega + 0.12);
    T.abrirPuerta("#a1-hoja", P("abre") + 0.15, { dur: 1.0 });
    pose("lucas", P("puerta") + 0.4, { bD: 0, aD: 0, dur: 0.3 });
    T.andar("lucas", "a1-lucas", P("puerta") + 0.5, P("nadie", 1) - 0.4, { x0: 60, x1: 150, paso: 0.3 });
    T.inclinar("lucas", P("nadie", 1) - 0.4, 8);
    add(`tl.to("#lucas-cabeza", {rotation:-14, svgOrigin:"110 170", duration:0.35, ease:"sine.inOut", yoyo:true, repeat:3}, ${r3(P("nadie", 1) - 0.3)});`);
    T.parpadeo("#a1-luz", P("nadie", 1) - 0.2, { veces: 4 });
    T.empuje("a1", tLucas, tSuelo, { de: 1, a: 1.15, origen: "50% 50%" });

    // A2 · en el suelo, una llave vieja: la mano de Lucas la recoge y la etiqueta se balancea: «13-B»
    const tHuellas = P("huellas") - 0.5;
    T.escena("a2", `
      <div class="felpudo"></div>
      <div class="llave-g" id="a2-llg">
        <div class="llave">${T.icono("key", { size: 300, color: "#a16207", stroke: 1.8 })}</div>
        <div class="etiqueta" id="a2-etq"><i class="cordel"></i>13-B</div></div>
      <div class="mano-v" id="a2-mano"><i></i><i></i><i></i><i></i></div>`, { fondo: "#100d0a" });
    T.cortar("a2", tSuelo, { tipo: "seco" });
    T.aparecer("#a2-llg", tSuelo, { dur: 0.3 });
    const tCoge = P("llave") - 0.1;
    add(`tl.fromTo("#a2-mano", {y:-900}, {y:0, duration:0.55, ease:"power2.out", immediateRender:false}, ${r3(tCoge)});`);
    add(`tl.to(["#a2-mano", "#a2-llg"], {y:-330, duration:0.7, ease:"power2.inOut"}, ${r3(tCoge + 0.7)});`);
    sfx("clic", tCoge + 0.55);
    add(`tl.fromTo("#a2-etq", {rotation:22}, {rotation:-22, transformOrigin:"0% 30%", duration:0.55, ease:"sine.inOut", yoyo:true, repeat:${Math.max(3, Math.floor((tHuellas - tCoge - 1.4) / 0.55))}, immediateRender:false}, ${r3(tCoge + 1.4)});`);
    T.empuje("a2", tSuelo, tHuellas, { de: 1, a: 1.18, origen: "55% 45%" });
    T.susto(P(["trece", "13", "13b", "13-b"], 1) - 0.05, { fuerza: 0.7 });

    // A3 · huellas mojadas, pequeñas, que aparecen una a una hasta el ascensor… y las puertas se cierran
    const pasos = Array.from({ length: 6 }, (_, i) => {
      const f = i / 5, esc = 0.75 - f * 0.45, y = 1830 - f * 340, x = 540 + (i % 2 ? 70 : -70) * esc - 50;
      return `<div class="huella" id="a3-h${i}" style="left:${Math.round(x + 50 - 50 * esc)}px; top:${Math.round(y - 150 * esc)}px; width:${Math.round(100 * esc)}px; height:${Math.round(150 * esc)}px"></div>`;
    }).join("");
    T.escena("a3", `
      <div class="pasillo"><i class="pared-i"></i><i class="pared-d"></i><i class="suelo"></i></div>
      <div class="fondo-asc"><i class="cabina-osc"></i><i class="hoja-asc l" id="a3-hl"></i><i class="hoja-asc r" id="a3-hr"></i><b class="asc-num" id="a3-num">?</b></div>
      ${pasos}`, { fondo: "#07070a" });
    T.cortar("a3", tHuellas, { tipo: "glitch" });
    add(`tl.set("#a3-hl", {x:-170}, 0); tl.set("#a3-hr", {x:170}, 0);`);
    const tPasos = P("huellas") + 0.1, dt = Math.max(0.18, (P("ascensor") - tPasos) / 6);
    for (let i = 0; i < 6; i++) { T.aparecer(`#a3-h${i}`, tPasos + i * dt, { dur: 0.15 }); sfx("t-crujido", tPasos + i * dt); }
    add(`tl.to("#a3-hl", {x:0, duration:1.1, ease:"power1.inOut"}, ${r3(P("ascensor") - 0.2)}); tl.to("#a3-hr", {x:0, duration:1.1, ease:"power1.inOut"}, ${r3(P("ascensor") - 0.2)});`);
    add(`tl.to("#a3-num", {color:"${T.ROJO}", textShadow:"0 0 40px rgba(220,38,38,.9)", duration:0.2}, ${r3(P("ascensor") + 0.9)});`);
    latido("#a3-num", P("ascensor") + 0.9, 1.25);
    sfx("t-latido", P("ascensor") + 0.9);
    T.empuje("a3", tHuellas, tComun, { de: 1, a: 1.1, origen: "50% 50%" });
  } else {
    // B1 · Lucas sube las escaleras, escalón a escalón: pasa el 12… y el 14
    const tTramo = P("tramo") - 0.6;
    const escalones = Array.from({ length: 9 }, (_, i) => `<i style="left:${60 + i * 90}px; top:${1500 - i * 90}px"></i>`).join("");
    T.escena("b1", `
      <div class="escalera">${escalones}</div>
      <div class="placa" id="b1-12" style="left:90px; top:1080px">12</div>
      <div class="placa" id="b1-14" style="left:800px; top:440px">14</div>
      ${T.pj("b1-lucas", "lucasb", 40, 1020, 1.0, LUCAS)}
      <div class="barandilla"></div>`, { fondo: "#0d0d10" });
    T.cortar("b1", tLucas, { tipo: "negro" });
    T.colocar("b1-lucas", 0, 0);
    const tArriba = T.andar("lucasb", "b1-lucas", tLucas, P(["catorce", "14"]) - 0.2, { x0: 0, x1: 560, y0: 0, y1: -560, paso: 0.34, bote: 16 });
    latido("#b1-12", P(["doce", "12"]) - 0.05, 1.15);
    latido("#b1-14", P(["catorce", "14"]) - 0.05, 1.15);
    vidaPersonaje("lucasb", tArriba, tTramo, 6);
    add(`tl.to("#lucasb-cabeza", {rotation:-12, svgOrigin:"110 170", duration:0.4}, ${r3(P("hay") - 0.2)});`);
    pose("lucasb", P("hay") - 0.2, { cejas: -6, boca: BOCA.oh });
    T.empuje("b1", tLucas, tTramo, { de: 1, a: 1.12, origen: "45% 55%" });

    // B2 · un tramo que nunca había visto: Lucas sube hacia la oscuridad roja
    const tPuerta = P("puerta") - 0.55;
    const tramo = Array.from({ length: 12 }, (_, i) => `<i style="width:${900 - i * 60}px; left:${90 + i * 30}px; top:${1600 - i * 70}px; opacity:${(1 - i * 0.07).toFixed(2)}"></i>`).join("");
    T.escena("b2", `
      <div class="luz-roja" id="b2-luz"></div>
      <div class="tramo">${tramo}</div>
      <div class="placa hueco" id="b2-placa" style="left:430px; top:520px">?</div>
      ${T.pj("b2-lucas", "lucasc", 430, 1180, 1.3, LUCAS)}`, { fondo: "#050304" });
    T.cortar("b2", tTramo, { tipo: "glitch" });
    T.colocar("b2-lucas", 0, 0);
    T.andar("lucasc", "b2-lucas", tTramo, tPuerta + 0.2, { x0: 0, x1: 0, y0: 0, y1: -420, s0: 1, s1: 0.55, paso: 0.4, bote: 14 });
    T.parpadeo("#b2-luz", P("nunca") - 0.1, { veces: 3 });
    T.aparecer("#b2-placa", P("visto") - 0.1, { desde: "scale:1.4", dur: 0.25, ease: "power4.out" });
    sfx("t-latido", P("visto"));

    // B3 · la puerta sin número: Lucas se acerca y pega la oreja… alguien tararea dentro
    const notas = [0, 1, 2, 3].map((k) => `<div class="nota-m" id="b3-n${k}" style="left:${560 + (k % 2) * 110}px; top:${720 + k * 30}px">${T.icono(k % 2 ? "music-2" : "music", { size: 90, color: "#c7d2fe", stroke: 2 })}</div>`).join("");
    T.escena("b3", `
      ${T.puerta("b3-puerta", { x: 420, y: 560, w: 520, h: 1100, luz: true, color: "#1a1412" })}
      <div class="placa hueco" style="left:605px; top:640px; width:150px; height:90px; font-size:60px; opacity:1"></div>
      ${notas}
      ${T.pj("b3-lucas", "lucasd", 150, 1180, 1.35, LUCAS)}`, { fondo: "#050304" });
    T.cortar("b3", tPuerta, { tipo: "seco" });
    T.colocar("b3-lucas", -200, 0);
    const tJunto = T.andar("lucasd", "b3-lucas", tPuerta, P("detrás") - 0.3, { x0: -200, x1: 110, paso: 0.3 });
    T.inclinar("lucasd", tJunto + 0.1, 12, 0.6);
    pose("lucasd", tJunto + 0.1, { bD: -40, aD: -60, cejas: -6, boca: BOCA.oh });
    sfx("t-susurro", P("tararea") - 0.2);
    [0, 1, 2, 3].forEach((k) => add(`tl.fromTo("#b3-n${k}", {opacity:0, y:40, x:0}, {opacity:0.85, y:-120, x:${k % 2 ? 60 : -40}, duration:1.3, ease:"sine.out", immediateRender:false}, ${r3(P("tararea") - 0.1 + k * 0.3)});`));
    T.parpadeo("#b3-puerta-luz", P("cuna") - 0.1, { veces: 3 });
    T.susto(P("cuna") + 0.2, { fuerza: 0.6 });
    T.inclinar("lucasd", P("cuna") + 0.2, -6, 0.2);
    T.empuje("b3", tPuerta, tComun, { de: 1, a: 1.1, origen: "55% 60%" });
  }

  // ------------------------------------------------ C1 · el portero habla: «tapiado en 1987, tras un incendio»
  const tNadie = T.Pdesde("nadie", tComun) - 0.4;
  T.escena("c1", `
    <div class="porteria"><i class="buzones"></i></div>
    ${T.pj("c1-portero", "portero", 600, 760, 1.4, PORTERO, { espejo: true })}
    <div class="mostrador"></div>
    <div class="ficha" id="c1-ficha"><div class="ficha-t">PISO 13</div><div class="ficha-sello" id="c1-sello">TAPIADO</div>
      <div class="ficha-l">${T.icono("flame", { size: 70, color: "#f97316" })} INCENDIO · 1987</div></div>`, { fondo: "#141210" });
  T.cortar("c1", tComun, { tipo: "negro" });
  vidaPersonaje("portero", tComun, tNadie, 8);
  T.hablar("portero", P("dice") - 0.1, P("incendio") + 0.5);
  pose("portero", T.Pdesde(["trece", "13"], tComun) - 0.2, { bD: -60, aD: -40, dur: 0.35 });
  pose("portero", P(["tapió", "tapio"]) + 0.3, { bD: 0, aD: 0, dur: 0.35 });
  pose("portero", P("incendio") - 0.2, { cejas: -5, boca: BOCA.triste });
  T.empuje("c1", tComun, tNadie, { de: 1, a: 1.08 });
  T.aparecer("#c1-ficha", T.Pdesde(["trece", "13"], tComun) - 0.2, { desde: "y:60, rotation:-4", dur: 0.4, ease: "back.out(1.6)" });
  T.aparecer("#c1-sello", P(["tapió", "tapio"]) - 0.05, { desde: "scale:2", dur: 0.2, ease: "power4.out", sonido: "t-golpe" });
  add(`tl.to("#c1-ficha .ficha-l", {color:"#f97316", duration:0.2}, ${r3(P("incendio") - 0.1)});`);
  latido("#c1-ficha .ficha-l", P("incendio"), 1.12);

  T.escena("c1b", `<div class="texto-miedo" style="top:780px; font-size:100px">AHÍ NO VIVE</div>
    <div class="texto-miedo rojo" id="c1b-t" style="top:900px; font-size:170px">NADIE</div>`, { fondo: "#000" });
  T.cortar("c1b", tNadie, { tipo: "glitch" });
  T.aparecer("#c1b-t", T.Pdesde("nadie", tComun) - 0.05, { desde: "scale:1.5", dur: 0.25, ease: "power4.out" });

  // ------------------------------------------------ C2 · la vecina abre su puerta, sale, le agarra del brazo y le susurra
  T.escena("c2", `
    <div class="pared-luz" style="left:140px; top:560px; width:900px; height:1000px"></div>
    <div class="marco-v"><div class="casa-v"></div>
      ${T.pj("c2-vecina", "vecina", 160, 360, 1.35, VECINA, { espejo: true })}
      <div class="hoja3d" id="c2-hoja" style="background:#292524"><i class="manija" style="left:auto; right:30px"></i></div></div>
    ${T.pj("c2-lucas", "lucas2", 170, 880, 1.45, LUCAS)}
    <div class="texto-miedo" id="c2-txt" style="top:1440px; font-size:58px">«${T.escribirTexto("c2-t", P("digas") - 0.3, "No le digas al portero que lo oíste.", { cps: 24 })}»</div>`, { fondo: "#0c0a0a" });
  T.cortar("c2", tVecina, { tipo: "negro" });
  vidaPersonaje("lucas2", tVecina, tPregunta, 9);
  T.abrirPuerta("#c2-hoja", P("vecina") - 0.3, { dur: 0.9, angulo: 82, origen: "100% 50%" });
  T.colocar("c2-vecina", 0, 0);
  const tSale = T.andar("vecina", "c2-vecina", P("vecina") + 0.3, P("agarra") - 0.2, { x0: 0, x1: 150, paso: 0.32 });
  vidaPersonaje("vecina", tSale, tPregunta, 10);
  add(`tl.to("#lucas2-cabeza", {rotation:10, svgOrigin:"110 170", duration:0.4}, ${r3(P("vecina"))});`);
  pose("vecina", P("agarra") - 0.15, { bD: -80, aD: -10, cejas: -6, boca: BOCA.oh, dur: 0.25 });
  pose("lucas2", P("agarra"), { cejas: -6, boca: BOCA.oh });
  sacudir("#c2-lucas", P("agarra"), { x: 6, veces: 4 });
  T.inclinar("vecina", P("susurra") - 0.3, -10, 0.5);
  T.hablar("vecina", P("susurra") - 0.1, P("hace") - 0.6);
  sfx("t-susurro", P("susurra") - 0.1);
  T.oscurecer(P("susurra"), 0.45, 1);
  T.empuje("c2", tVecina, tPregunta, { de: 1, a: 1.15, origen: "55% 55%" });
  T.aparecer("#c2-txt", P("digas") - 0.35, { dur: 0.2 });
  sfx("t-subida", tPregunta - 1.6);

  T.oscurecer(tPregunta - 0.2, 0, 0.2);
  T.tarjetaVoto({
    pregunta: "¿QUÉ HACE LUCAS?",
    a: { txt: "Pregunta a la vecina qué pasó", icono: "message-circle-question" },
    b: { txt: "Revisa las cámaras de seguridad", icono: "cctv" },
    tPregunta, tA: OP(2) - 0.1, tB: OP(3) - 0.1, tVota: P("vota"), parte: 3,
  });

  T.escribirTerror({
    rojas: ["nadie", "llave", "trece", "13", "13b", "huellas", "niño", "nunca", "número", "cuna", "tapió", "incendio", "1987", "oíste"],
    clave: ["vota"],
    css: `
.pared-piso { position:absolute; inset:0; background:linear-gradient(180deg,#18181f,#0c0c10); }
.marco { position:absolute; left:330px; top:560px; width:440px; height:900px; background:#0c0a09; border:14px solid #3f3f46; border-bottom:none; }
.rellano { position:absolute; inset:0; background:linear-gradient(180deg,#1a1a20,#08080a); overflow:hidden; }
.fluor { position:absolute; left:110px; top:40px; width:200px; height:18px; border-radius:9px; background:#e0f2fe; box-shadow:0 0 90px 40px rgba(224,242,254,.3); }
.suelo-r { position:absolute; left:0; right:0; bottom:0; height:260px; background:linear-gradient(180deg,#141418,#050506); }
.hoja3d { position:absolute; inset:0; background:#3b2a20; border:10px solid #1c1410; }
.manija { position:absolute; left:30px; top:50%; width:110px; height:24px; border-radius:12px; background:#a8a29e; transform-origin:12% 50%; }
.mirilla2 { position:absolute; left:50%; top:30%; width:36px; height:36px; margin-left:-18px; border-radius:50%; background:#57534e; border:6px solid #a8a29e; }
.pasillo { position:absolute; inset:0; background:#07070a; }
.pared-i { position:absolute; left:0; top:300px; width:360px; height:1500px; background:linear-gradient(90deg,#16161b,#0b0b0e); clip-path:polygon(0 0, 100% 22%, 100% 78%, 0 100%); }
.pared-d { position:absolute; right:0; top:300px; width:360px; height:1500px; background:linear-gradient(270deg,#16161b,#0b0b0e); clip-path:polygon(0 22%, 100% 0, 100% 100%, 0 78%); }
.suelo { position:absolute; left:0; right:0; top:1470px; height:450px; background:linear-gradient(180deg,#121217,#050506); clip-path:polygon(33% 0, 67% 0, 100% 100%, 0 100%); }
.fondo-asc { position:absolute; left:360px; top:630px; width:360px; height:840px; background:#3f3f46; border:10px solid #52525b; overflow:hidden; }
.cabina-osc { position:absolute; left:0; right:0; top:60px; bottom:0; background:#020203; }
.hoja-asc { position:absolute; top:60px; bottom:0; width:50%; background:linear-gradient(90deg,#71717a,#52525b); }
.hoja-asc.l { left:0; border-right:3px solid #27272a; } .hoja-asc.r { right:0; }
.asc-num { position:absolute; left:0; right:0; top:0; height:60px; text-align:center; font-size:50px; line-height:60px; color:#fbbf24; background:#09090b; }
.felpudo { position:absolute; left:140px; top:900px; width:800px; height:700px; border-radius:20px; background:repeating-linear-gradient(90deg,#3f2a1a 0 14px,#2d1e12 14px 28px); box-shadow:0 0 0 20px #1a120b; }
.llave-g { position:absolute; left:290px; top:960px; width:600px; height:450px; opacity:0; }
.llave { position:absolute; left:0; top:0; filter:drop-shadow(0 10px 20px rgba(0,0,0,.6)); }
.etiqueta { position:absolute; left:270px; top:260px; width:300px; height:170px; border-radius:16px; background:#e7e5e4; color:#1c1917; font-size:100px; font-weight:900; display:flex; align-items:center; justify-content:center; }
.cordel { position:absolute; left:-70px; top:60px; width:90px; height:6px; background:#a8a29e; }
.mano-v { position:absolute; left:330px; top:520px; width:140px; height:520px; border-radius:60px 60px 30px 30px; background:linear-gradient(180deg,#3f3f46 0 55%,#e2b896 55%); }
.mano-v i { position:absolute; bottom:-50px; width:26px; height:80px; border-radius:13px; background:#e2b896; }
.mano-v i:nth-child(1) { left:6px; bottom:-30px; } .mano-v i:nth-child(2) { left:38px; } .mano-v i:nth-child(3) { left:72px; } .mano-v i:nth-child(4) { left:104px; bottom:-35px; }
.huella { position:absolute; width:100px; height:150px; opacity:0;
  background:radial-gradient(ellipse 34% 40% at 50% 62%, rgba(125,211,252,.55) 90%, transparent 100%), radial-gradient(circle at 28% 16%, rgba(125,211,252,.55) 12%, transparent 13%), radial-gradient(circle at 50% 10%, rgba(125,211,252,.55) 11%, transparent 12%), radial-gradient(circle at 72% 16%, rgba(125,211,252,.55) 10%, transparent 11%); }
.escalera { position:absolute; inset:0; }
.escalera i { position:absolute; width:260px; height:90px; background:linear-gradient(180deg,#3f3f46,#27272a); border-top:8px solid #52525b; }
.barandilla { position:absolute; left:60px; top:1430px; width:1300px; height:12px; background:#71717a; transform:rotate(-45deg); transform-origin:0 0; }
.placa { position:absolute; width:190px; height:130px; border-radius:16px; background:#e7e5e4; color:#1c1917; font-size:90px; font-weight:900; display:flex; align-items:center; justify-content:center; }
.placa.hueco { background:#0c0a09; border:6px dashed #57534e; color:${T.ROJO}; opacity:0; }
.tramo { position:absolute; inset:0; }
.tramo i { position:absolute; height:70px; background:linear-gradient(180deg,#2a1414,#140808); border-top:6px solid #3f1d1d; }
.luz-roja { position:absolute; left:140px; top:300px; width:800px; height:700px; border-radius:50%; background:radial-gradient(closest-side, rgba(220,38,38,.45), transparent); }
.nota-m { position:absolute; opacity:0; }
.porteria { position:absolute; inset:0; background:linear-gradient(180deg,#2a2520,#141210); }
.buzones { position:absolute; left:90px; top:480px; width:420px; height:420px; background:repeating-linear-gradient(0deg,#57534e 0 8px,#78716c 8px 100px), #78716c; border:10px solid #44403c; }
.mostrador { position:absolute; left:380px; top:1060px; width:760px; height:700px; background:linear-gradient(180deg,#5b3a1e,#3b2412); border-top:20px solid #7c4a24; }
.ficha { position:absolute; left:70px; top:1330px; width:720px; height:380px; border-radius:20px; background:#f5f5f4; padding:30px 40px; opacity:0; box-shadow:0 20px 50px rgba(0,0,0,.6); }
.ficha-t { font-size:96px; font-weight:900; color:#1c1917; }
.ficha-l { display:flex; align-items:center; gap:16px; font-size:56px; font-weight:900; color:#57534e; margin-top:110px; white-space:nowrap; }
.ficha-sello { position:absolute; right:30px; top:150px; padding:6px 26px; border:8px solid ${T.ROJO}; color:${T.ROJO}; font-size:66px; font-weight:900; transform:rotate(-10deg); opacity:0; }
.pared-luz { position:absolute; border-radius:50%; background:radial-gradient(closest-side, rgba(253,230,138,.16), transparent); }
.marco-v { position:absolute; left:560px; top:520px; width:440px; height:900px; border:14px solid #3f3f46; border-bottom:none; background:#0c0a09; }
.casa-v { position:absolute; inset:0; background:linear-gradient(180deg,#fde68a,#b45309); opacity:.55; }
`,
  });
}
