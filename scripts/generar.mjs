// Generador del vídeo «Los récords de GTA 6».
// Lee los tiempos de la voz (transcript.json) y escribe la composición de HyperFrames en video/.
// Uso:  node scripts/generar.mjs            -> vídeo completo
//       node scripts/generar.mjs --hasta 9.8 -> solo los primeros segundos (prueba)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const _args = process.argv.slice(2);
const IDIOMA = _args.includes("--idioma") ? _args[_args.indexOf("--idioma") + 1] : "es";
const OUT = path.join(RAIZ, IDIOMA === "es" ? "video" : `video-${IDIOMA}`);
const DIR_VOZ = IDIOMA === "es" ? RAIZ : path.join(RAIZ, IDIOMA);
const ICONOS = path.join(RAIZ, "lib/node_modules/lucide-static/icons");
const args = process.argv.slice(2);
const HASTA = args.includes("--hasta") ? parseFloat(args[args.indexOf("--hasta") + 1]) : null;

// ------------------------------------------------------------------ tiempos de la voz
let palabras = JSON.parse(fs.readFileSync(path.join(DIR_VOZ, "transcript.json"), "utf8"));
if (!Array.isArray(palabras)) palabras = palabras.words;
// Correcciones de lo que whisper escribe mal (solo texto; los tiempos son los suyos).
const CORRECCIONES = { TAKETW: "Take-Two", TAKETWO: "Take-Two", queeest: "craziest" };
const limpio = [];
for (const w of palabras) {
  let t = CORRECCIONES[w.text.replace(/[.,]/g, "")] ?? w.text;
  if (/[.,]$/.test(w.text) && !/[.,]$/.test(t)) t += w.text.slice(-1);
  // whisper a veces pega dos palabras: «5,¿cuál» -> «5,» + «¿cuál»
  const m = t.match(/^(.+?[,.])(¿.+)$/);
  if (m) {
    const mitad = w.start + Math.min(0.25, (w.end - w.start) / 2);
    limpio.push({ text: m[1], start: w.start, end: mitad });
    limpio.push({ text: m[2], start: mitad + 0.02, end: w.end });
  } else limpio.push({ text: t, start: w.start, end: w.end });
}
palabras = limpio;
const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9.\-]/g, "").replace(/\.$/, "");
const DURACION_VOZ = +parseFloat(execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 "${path.join(OUT, "assets/voz.wav")}"`).toString()).toFixed(3);

/** Momento en que EMPIEZA la n-ésima vez que se dice `palabra` (n empieza en 1). */
// Cada momento del vídeo está anclado a una palabra del guion en español; en otro idioma se traduce el ancla.
// Formato: "palabra|n" -> [palabra en el idioma, n, desfase en segundos]
const ANCLAS = {
  en: {
    "3.790|1": ["3.79"], "millones|1": ["billion"], "dólares|1": ["billion", 1, 0.55], "un|1": ["a"], "día|1": ["day"],
    "ingresó|1": ["made"], "gta|1": ["gta"], "estreno|1": ["launch"], "según|1": ["according"], "y|1": ["and"], "récord|1": ["record"],
    "aquí|1": ["here"], "van|1": ["are"], "cuatro|1": ["four"], "número|1": ["number", 1], "número|2": ["number", 2], "número|3": ["number", 3], "número|4": ["number", 4],
    "tráiler|1": ["trailer", 1], "primero|1": ["first", 1], "sumó|1": ["got"], "90|1": ["90"], "24|1": ["24"], "horas|1": ["hours"], "guinness|1": ["guinness"],
    "visto|1": ["viewed"], "encima|1": ["even"], "antes|1": ["came"], "filtrado|1": ["leaked"],
    "segundo|1": ["second"], "tráiler|3": ["trailer", 3], "llegó|1": ["went"], "lejos|1": ["further"], "rockstar|1": ["rockstar"], "475|1": ["475"],
    "millones|3": ["million", 2], "sumando|1": ["across"], "todas|1": ["all"], "las|1": ["all", 1, 0.15], "plataformas|1": ["platforms"],
    "reservas|1": ["pre-orders"], "antes|2": ["before"], "salir|1": ["launch", 2], "habían|1": ["had", 2], "vendido|1": ["sold"], "unos|1": ["around"],
    "medio|1": ["million", 3], "copias|1": ["copies"], "bestia|1": ["craziest"], "gta|2": ["gta", 2], "ganó|1": ["made", 2], "800|1": ["800"], "2013|1": ["2013"],
    "gta|3": ["gta", 3], "multiplicó|1": ["multiplied"], "5|2": ["5", 2], "¿cuál|1": ["which"], "récords|1": ["records"], "escríbelo|1": ["tell"],
    "comentarios|1": ["comments"], "olvide|1": ["forget"], "seguirme|1": ["follow"], "datos|1": ["fun"],
  },
};
function P(palabra, n = 1) {
  if (IDIOMA !== "es") {
    const a = ANCLAS[IDIOMA][`${palabra}|${n}`];
    if (!a) throw new Error(`Falta el ancla "${palabra}|${n}" para el idioma ${IDIOMA}`);
    return Pbase(a[0], a[1] ?? 1) + (a[2] ?? 0);
  }
  return Pbase(palabra, n);
}
function Pbase(palabra, n = 1) {
  const k = norm(palabra);
  let vistos = 0;
  for (const w of palabras) if (norm(w.text) === k && ++vistos === n) return w.start;
  throw new Error(`P("${palabra}", ${n}): no está en la transcripción`);
}
const FIN = HASTA ?? DURACION_VOZ;

// ------------------------------------------------------------------ textos en pantalla por idioma
const TEXTOS = {
  es: { cifraG: "3.790", etiquetaG: 'MILLONES DE <span id="g-dolares">DÓLARES</span>', fuente: "Fuente: Take-Two", estreno: "ESTRENO", dia: "DÍA",
    t1: "EL TRÁILER", rep: "GTA VI · TRÁILER 1", sello: "RÉCORD GUINNESS<small>MÁS VISTO EN 24 H</small>", notif: "¡FILTRADO!<small>Salió antes de tiempo</small>", vistas: "90.421.491",
    t2: "SEGUNDO TRÁILER", tr1: "TRÁILER 1", tr2: "TRÁILER 2", rockstar: "Dato de Rockstar", plats: ["Vídeo", "TV", "Móvil", "PC"],
    t3: "LAS RESERVAS", tienda: "TIENDA", edicion: "Edición estándar", reservar: "RESERVAR", pedido: "Pedido confirmado", n: ["×1", "×1.000", "×1 M"], copias: "32,5", copiasTxt: "COPIAS ANTES DE SALIR",
    t4: "EL MÁS BESTIA", cifraB4: "3.790", sufB4: " M", multi: "×4,7",
    comentarios: "Comentarios", tu: "TÚ", frase: "¡El de las reservas!", canal: "El Rincón del Dato", canalSub: "@ElRinconDelDatoYT", seguir: "SEGUIR", siguiendo: "SIGUIENDO" },
  en: { cifraG: "3.79", etiquetaG: 'BILLION <span id="g-dolares">DOLLARS</span>', fuente: "Source: Take-Two", estreno: "LAUNCH", dia: "DAY",
    t1: "THE TRAILER", rep: "GTA VI · TRAILER 1", sello: "GUINNESS RECORD<small>MOST VIEWED IN 24 H</small>", notif: "LEAKED!<small>Released early</small>", vistas: "90,421,491",
    t2: "SECOND TRAILER", tr1: "TRAILER 1", tr2: "TRAILER 2", rockstar: "Rockstar data", plats: ["Video", "TV", "Mobile", "PC"],
    t3: "PRE-ORDERS", tienda: "STORE", edicion: "Standard Edition", reservar: "PRE-ORDER", pedido: "Order confirmed", n: ["×1", "×1,000", "×1 M"], copias: "32.5", copiasTxt: "COPIES BEFORE LAUNCH",
    t4: "THE CRAZIEST", cifraB4: "3.79", sufB4: " B", multi: "×4.7",
    comentarios: "Comments", tu: "YOU", frase: "Pre-orders for sure!", canal: "Fact Nook", canalSub: "@FactNookYT", seguir: "FOLLOW", siguiendo: "FOLLOWING" },
};
const T = (k) => TEXTOS[IDIOMA][k];

// ------------------------------------------------------------------ utilidades
const r3 = (x) => Math.round(x * 1000) / 1000;
function icono(nombre, { size = 64, color = "currentColor", stroke = 2.4, id = "", cls = "" } = {}) {
  const f = path.join(ICONOS, `${nombre}.svg`);
  if (!fs.existsSync(f)) throw new Error(`Icono ${nombre} no existe en Lucide`);
  let svg = fs.readFileSync(f, "utf8").replace(/<!--.*?-->\s*/s, "");
  svg = svg
    .replace(/width="24"/, `width="${size}"`).replace(/height="24"/, `height="${size}"`)
    .replace(/stroke="currentColor"/, `stroke="${color}"`).replace(/stroke-width="2"/, `stroke-width="${stroke}"`)
    .replace(/class="([^"]*)"/, `class="$1 ${cls}"${id ? ` id="${id}"` : ""}`);
  return svg.replace(/\n\s*/g, " ");
}
// Generador pseudoaleatorio con semilla (render determinista).
function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

// ------------------------------------------------------------------ personajes SVG articulados
function personaje(id, { camiseta, pantalon, pelo, piel = "#f2c7a5", zapato = "#1b1f2a", gorra = null, suela = "#f8fafc" }) {
  const L = 'stroke="#141821" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  const sombraPiel = "rgba(160,80,40,.22)";
  const brazo = (lado, cx) => {
    const x = cx - 15, pulgarX = lado === "I" ? cx + 11 : cx - 11;
    return `<g id="${id}-brazo${lado}">
      <rect x="${x}" y="180" width="30" height="68" rx="15" fill="${camiseta}" ${L}/>
      <g id="${id}-ante${lado}">
        <rect x="${x + 1}" y="232" width="28" height="62" rx="14" fill="${camiseta}" ${L}/>
        <rect x="${x}" y="282" width="30" height="16" rx="7" fill="rgba(0,0,0,.28)" ${L}/>
        <ellipse cx="${pulgarX}" cy="300" rx="6.5" ry="10" fill="${piel}" ${L}/>
        <circle cx="${cx}" cy="308" r="15" fill="${piel}" ${L}/>
        <path d="M${cx - 7} 314 Q${cx} 318 ${cx + 7} 314" stroke="${sombraPiel}" stroke-width="3" fill="none"/>
      </g>
    </g>`;
  };
  const pierna = (lado, x, punta) => `<g id="${id}-pierna${lado}">
      <rect x="${x}" y="298" width="28" height="152" rx="13" fill="${pantalon}" ${L}/>
      <path d="M${x + 6} 372 Q${x + 14} 378 ${x + 22} 372" stroke="rgba(0,0,0,.35)" stroke-width="3" fill="none"/>
      <path d="M${x + 14 - 22 * punta} 450 C${x + 14 - 22 * punta} 438 ${x + 14} 436 ${x + 14} 438 L${x + 14 + 30 * punta} 444 C${x + 14 + 40 * punta} 448 ${x + 14 + 40 * punta} 462 ${x + 14 + 32 * punta} 464 L${x + 14 - 22 * punta} 464 Z" fill="${zapato}" ${L}/>
      <rect x="${Math.min(x + 14 - 24 * punta, x + 14 + 42 * punta)}" y="460" width="66" height="10" rx="5" fill="${suela}" ${L}/>
      <path d="M${x + 14 + 4 * punta} 444 l${8 * punta} 4 M${x + 14 + 12 * punta} 446 l${8 * punta} 4" stroke="${suela}" stroke-width="3" stroke-linecap="round"/>
    </g>`;
  return `
<svg id="${id}" class="pj" viewBox="0 0 220 480" width="220" height="480" overflow="visible">
  <ellipse id="${id}-sombra" cx="110" cy="472" rx="78" ry="11" fill="rgba(0,0,0,.45)"/>
  ${pierna("I", 80, -1)}
  ${pierna("D", 112, 1)}
  <g id="${id}-arriba">
    ${brazo("I", 59)}
    <path d="M70 182 C70 150 150 150 150 182 Z" fill="${camiseta}" ${L}/>
    <path d="M78 180 C80 162 140 162 142 180 Z" fill="rgba(0,0,0,.3)"/>
    <path d="M58 202 C58 180 76 170 110 170 C144 170 162 180 162 202 L164 302 C164 314 156 320 146 320 L74 320 C64 320 56 314 56 302 Z" fill="${camiseta}" ${L}/>
    <path d="M140 176 C154 182 160 192 160 204 L162 302 C162 312 156 318 146 318 L138 318 Z" fill="rgba(0,0,0,.14)"/>
    <rect x="58" y="302" width="104" height="16" rx="7" fill="rgba(0,0,0,.25)"/>
    <path d="M110 184 L110 302" stroke="rgba(0,0,0,.45)" stroke-width="3"/>
    <path d="M80 262 L140 262 L150 298 L70 298 Z" fill="rgba(0,0,0,.14)" stroke="rgba(0,0,0,.35)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M102 184 L98 222 M118 184 L122 222" stroke="#f8fafc" stroke-width="4" stroke-linecap="round"/>
    <circle cx="98" cy="226" r="4.5" fill="#f8fafc"/><circle cx="122" cy="226" r="4.5" fill="#f8fafc"/>
    ${brazo("D", 161)}
    <g id="${id}-cabeza">
      <rect x="97" y="150" width="26" height="28" rx="9" fill="${piel}" ${L}/>
      <rect x="99" y="152" width="22" height="10" fill="${sombraPiel}"/>
      <circle cx="53" cy="110" r="14" fill="${piel}" ${L}/><path d="M50 104 Q56 110 50 116" stroke="${sombraPiel}" stroke-width="3" fill="none"/>
      <circle cx="167" cy="110" r="14" fill="${piel}" ${L}/><path d="M170 104 Q164 110 170 116" stroke="${sombraPiel}" stroke-width="3" fill="none"/>
      <path d="M54 100 C54 60 80 44 110 44 C140 44 166 60 166 100 C166 140 142 164 110 164 C78 164 54 140 54 100 Z" fill="${piel}" ${L}/>
      ${gorra
        ? `<path d="M56 86 L56 120 L64 120 L66 88 Z M164 86 L164 120 L156 120 L154 88 Z" fill="${pelo}"/>
           <path d="M50 88 C50 46 80 30 112 30 C144 30 170 46 170 86 Z" fill="${gorra}" ${L}/>
           <path d="M110 32 C104 50 102 68 104 86 M110 32 C126 48 134 66 136 86" stroke="rgba(255,255,255,.18)" stroke-width="3" fill="none"/>
           <circle cx="110" cy="31" r="5" fill="${gorra}" ${L}/>
           <path d="M112 78 C140 72 186 74 202 88 C186 96 140 94 112 90 Z" fill="${gorra}" ${L}/>`
        : `<path d="M52 104 C46 58 78 34 112 36 C150 34 174 62 166 104 C160 84 150 74 136 70 L140 84 L120 70 L118 84 L100 70 L94 86 L84 72 C70 78 58 90 52 104 Z" fill="${pelo}" ${L}/>`}
      <g id="${id}-cejas">
        <path d="M76 96 Q89 88 102 94" stroke="#141821" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M118 94 Q131 88 144 96" stroke="#141821" stroke-width="6" fill="none" stroke-linecap="round"/>
      </g>
      <g id="${id}-ojos">
        <ellipse cx="90" cy="110" rx="12" ry="14" fill="#fff" stroke="#141821" stroke-width="4"/>
        <ellipse cx="130" cy="110" rx="12" ry="14" fill="#fff" stroke="#141821" stroke-width="4"/>
        <circle cx="92" cy="112" r="7" fill="#141821"/><circle cx="132" cy="112" r="7" fill="#141821"/>
        <circle cx="94.5" cy="108.5" r="2.6" fill="#fff"/><circle cx="134.5" cy="108.5" r="2.6" fill="#fff"/>
      </g>
      <path d="M110 118 Q117 128 108 131" stroke="${sombraPiel}" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path id="${id}-boca" d="M96 141 Q111 153 126 141" stroke="#141821" stroke-width="5.5" fill="none" stroke-linecap="round"/>
      <circle cx="74" cy="132" r="9" fill="rgba(255,110,110,.32)"/><circle cx="146" cy="132" r="9" fill="rgba(255,110,110,.32)"/>
    </g>
  </g>
</svg>`;
}

// ------------------------------------------------------------------ el mundo (un único lienzo 2D)
// Cada bloque es un «encuadre» de 1080×1920 dentro del mundo; su origen es su esquina superior izquierda.
const MUNDO = { w: 2600, h: 7600 };
const ORIGEN = { gancho: [760, 0], b1: [160, 1440], b2: [1360, 2240], b3: [160, 3040], b4: [1360, 3840], fin: [760, 5500] };
const CENTRO = Object.fromEntries(Object.entries(ORIGEN).map(([k, [x, y]]) => [k, [x + 540, y + 940]]));

const html = []; // marcado del mundo
const js = [];   // tweens (tiempos absolutos, en segundos)
const add = (s) => js.push(s);

// --- cámara: transforma #cam; el fondo se mueve a un 30 % (paralaje)
let camActual = { x: -ORIGEN.gancho[0], y: -ORIGEN.gancho[1], s: 1 };
function camara(t, objetivo, dur = 0.9, { ease = "power3.inOut", desenfoque = 0 } = {}) {
  let x, y, s;
  if (objetivo.origen) { s = 1; [x, y] = [-objetivo.origen[0], -objetivo.origen[1]]; }
  else { s = objetivo.s; x = 540 - objetivo.x * s; y = 960 - objetivo.y * s; }
  add(`tl.to("#cam", {x:${r3(x)}, y:${r3(y)}, scale:${r3(s)}, duration:${dur}, ease:"${ease}"}, ${r3(t)});`);
  add(`tl.to("#fondo", {x:${r3(x * 0.3)}, y:${r3(y * 0.3)}, scale:${r3(1 + (s - 1) * 0.25)}, duration:${dur}, ease:"${ease}"}, ${r3(t)});`);
  if (desenfoque) {
    add(`tl.to("#cam", {filter:"blur(${desenfoque}px)", duration:${r3(dur * 0.45)}, ease:"power2.in"}, ${r3(t)});`);
    add(`tl.to("#cam", {filter:"blur(0px)", duration:${r3(dur * 0.5)}, ease:"power2.out"}, ${r3(t + dur * 0.5)});`);
    add(`tl.set("#whoosh-marca", {attr:{"data-t":${r3(t)}}}, ${r3(t)});`);
  }
  camActual = { x, y, s };
}
const SONIDOS = []; // [{tipo, t}] -> los usa la fase de sonido
const sfx = (tipo, t) => SONIDOS.push({ tipo, t: r3(t) });

// --- vida constante: respiración, parpadeo y flotación (repeticiones finitas, sin repeat:-1)
function vidaPersonaje(id, desde, hasta, semilla) {
  const per = 1.6, n = Math.ceil((hasta - desde) / per) * 2;
  add(`tl.fromTo("#${id}-arriba", {scaleY:1}, {scaleY:1.025, transformOrigin:"50% 100%", duration:${per / 2}, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(desde)});`);
  add(`tl.fromTo("#${id}-cabeza", {rotation:-2, svgOrigin:"110 170"}, {rotation:2, svgOrigin:"110 170", duration:${per * 1.3}, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil(n / 1.3)}}, ${r3(desde)});`);
  add(`tl.fromTo("#${id}-anteI", {rotation:-4, svgOrigin:"59 240"}, {rotation:4, svgOrigin:"59 240", duration:1.7, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil((hasta - desde) / 1.7)}, immediateRender:false}, ${r3(desde + 0.3)});`);
  add(`tl.fromTo("#${id}-anteD", {rotation:3, svgOrigin:"161 240"}, {rotation:-5, svgOrigin:"161 240", duration:2.1, ease:"sine.inOut", yoyo:true, repeat:${Math.ceil((hasta - desde) / 2.1)}, immediateRender:false}, ${r3(desde + 0.7)});`);
  const rnd = rng(semilla);
  for (let t = desde + 0.6 + rnd(); t < hasta; t += 2.2 + rnd() * 1.8) {
    add(`tl.to("#${id}-ojos", {scaleY:0.1, svgOrigin:"110 110", duration:0.07, ease:"power1.in", yoyo:true, repeat:1}, ${r3(t)});`);
  }
}
function flotar(sel, desde, hasta, { amp = 14, per = 2.4, rot = 0 } = {}) {
  const n = Math.floor((hasta - desde) / (per / 2)) - 1;
  if (n < 0) return;
  add(`tl.fromTo("${sel}", {y:0${rot ? ", rotation:" + -rot : ""}}, {y:${-amp}${rot ? ", rotation:" + rot : ""}, duration:${per / 2}, ease:"sine.inOut", yoyo:true, repeat:${n}, immediateRender:false}, ${r3(desde)});`);
}
function aparecer(sel, t, { desde = "scale:0.4", dur = 0.45, ease = "back.out(2.2)", sonido = "pop" } = {}) {
  add(`tl.fromTo("${sel}", {opacity:0, ${desde}}, {opacity:1, scale:1, x:0, y:0, rotation:0, duration:${dur}, ease:"${ease}"}, ${r3(t)});`);
  if (sonido) sfx(sonido, t);
}
// Rodillo de números: cada cifra gira hasta su valor.
function rodillo(id, texto, fontPx) {
  let cols = "";
  [...texto].forEach((c, i) => {
    if (/\d/.test(c)) {
      const tira = Array.from({ length: 30 }, (_, k) => `<span style="height:${fontPx}px; line-height:${fontPx}px">${k % 10}</span>`).join("");
      cols += `<span class="rod-col" data-layout-ignore style="height:${fontPx}px"><span class="rod-tira" id="${id}-c${i}">${tira}</span></span>`;
    } else cols += `<span class="rod-sep" style="line-height:${fontPx}px">${c}</span>`;
  });
  return cols;
}
function girarRodillo(id, texto, t, dur) {
  [...texto].forEach((c, i) => {
    if (!/\d/.test(c)) return;
    const vueltas = 20 + +c;
    add(`tl.fromTo("#${id}-c${i}", {yPercent:${r3((-+c / 30) * 100)}}, {yPercent:${r3((-vueltas / 30) * 100)}, duration:${r3(dur + i * 0.08)}, ease:"power3.out"}, ${r3(t)});`);
  });
}

// ================================================================== BLOQUE 0 · GANCHO
{
  const [ox, oy] = ORIGEN.gancho;
  html.push(`
<div class="bloque" id="gancho" style="left:${ox}px; top:${oy}px">
  <div id="g-cifra" class="cifra" data-layout-allow-overflow><span class="dolar">$</span>${rodillo("g-rod", T("cifraG"), 230)}</div>
  <div id="g-millones" class="etiqueta">${T("etiquetaG")}</div>
  <div id="g-trofeo" class="medalla">${icono("trophy", { size: 76, color: "#0b0d12", stroke: 2.6 })}</div>
  <div id="g-fuente" class="chip">${icono("badge-check", { size: 44, color: "#22c55e" })} ${T("fuente")}</div>
  <div id="g-billetes">${[0, 1, 2, 3, 4, 5].map((i) => `<div class="billete" id="g-bill${i}">${icono("banknote", { size: 86, color: "#22c55e", stroke: 2 })}</div>`).join("")}</div>
  <div id="g-calendario" class="tarjeta calendario">
    <div class="cal-cabeza">${icono("calendar", { size: 40, color: "#fff" })} ${T("estreno")}</div>
    <div class="cal-num">1</div><div class="cal-txt" id="g-dia">${T("dia")}</div>
  </div>
  <div id="g-caja" class="caja-juego">
    <div class="caja-portada"><div class="caja-sol"></div><div class="caja-titulo">GTA<br>VI</div></div>
    <div id="g-cinta" class="cinta">${T("estreno")}</div>
  </div>
  <div id="g-pj" class="pj-wrap" style="left:790px; top:960px">${personaje("pjA", { camiseta: "#22c55e", pantalon: "#1e3a8a", pelo: "#3b2416", gorra: "#0f172a" })}</div>
</div>`);
  // Golpe inicial: la cifra entra con zoom y empieza a girar ya en el primer fotograma.
  add(`tl.fromTo("#g-cifra", {scale:1.12, opacity:1}, {scale:1, opacity:1, duration:0.5, ease:"expo.out"}, 0);`);
  add(`tl.fromTo("#cam", {x:${-ox - 60}, y:${-oy - 40}, rotation:-2}, {x:${-ox}, y:${-oy}, rotation:0, duration:0.6, ease:"expo.out"}, 0);`);
  sfx("golpe", 0);
  girarRodillo("g-rod", T("cifraG"), P("3.790") - 0.02, 1.6);
  aparecer("#g-millones", P("millones") - 0.03, { desde: "y:40" });
  add(`tl.fromTo("#g-dolares", {color:"#ffffff"}, {color:"#22c55e", duration:0.25}, ${r3(P("dólares"))});`);
  [0, 1, 2, 3, 4, 5].forEach((i) => {
    const t = P("dólares") + i * 0.07;
    const xs = [-470, 470, -400, 400, -300, 300][i], ys = [-60, -80, 120, 100, 200, 180][i];
    add(`tl.fromTo("#g-bill${i}", {opacity:0, x:0, y:60, scale:0.3, rotation:0}, {opacity:1, x:${xs}, y:${ys}, scale:1, rotation:${(i % 2 ? 1 : -1) * (14 + i * 4)}, duration:0.45, ease:"back.out(1.6)"}, ${r3(t)});`);
    add(`tl.to("#g-bill${i}", {y:${ys + 1500}, rotation:${(i % 2 ? 1 : -1) * 220}, duration:1.4, ease:"power2.in"}, ${r3(t + 0.5)});`);
    add(`tl.to("#g-bill${i}", {opacity:0, duration:0.3}, ${r3(t + 1.6)});`);
  });
  sfx("monedas", P("dólares"));
  // «en un solo día»: el calendario cae y el «DÍA» se marca en rojo.
  aparecer("#g-calendario", P("un") - 0.05, { desde: "y:-140, rotation:-8", ease: "back.out(1.8)" });
  add(`tl.fromTo("#g-dia", {scale:1, color:"#0b0d12"}, {scale:1.25, color:"#ef4444", duration:0.18, ease:"power2.out", yoyo:true, repeat:1}, ${r3(P("día"))});`);
  add(`tl.to("#g-dia", {color:"#ef4444", duration:0.01}, ${r3(P("día") + 0.4)});`);
  sfx("clic", P("día"));
  // «ingresó GTA 6»: entra corriendo el personaje; aparece la caja del juego.
  const tCorre = P("ingresó") - 0.35;
  add(`tl.fromTo("#g-pj", {x:520}, {x:0, duration:0.7, ease:"power2.out"}, ${r3(tCorre)});`);
  add(`tl.fromTo("#pjA-piernaI", {rotation:28, svgOrigin:"93 305"}, {rotation:-28, svgOrigin:"93 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:5}, ${r3(tCorre)});`);
  add(`tl.fromTo("#pjA-piernaD", {rotation:-28, svgOrigin:"127 305"}, {rotation:28, svgOrigin:"127 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:5}, ${r3(tCorre)});`);
  add(`tl.to(["#pjA-piernaI","#pjA-piernaD"], {rotation:0, svgOrigin:"110 305", duration:0.15}, ${r3(tCorre + 0.72)});`);
  sfx("whoosh", tCorre);
  aparecer("#g-caja", P("gta") - 0.04, { desde: "y:120, rotation:10", ease: "back.out(1.7)" });
  // señala la caja
  add(`tl.to("#pjA-brazoI", {rotation:70, svgOrigin:"59 190", duration:0.3, ease:"back.out(2)"}, ${r3(P("gta") + 0.1)});`);
  add(`tl.to("#pjA-cejas", {y:-4, duration:0.2, ease:"back.out(3)"}, ${r3(P("gta") + 0.05)});`);
  // «estreno»: cinta sobre la caja y celebración
  aparecer("#g-cinta", P("estreno"), { desde: "scale:2.2, rotation:-30", ease: "back.out(1.4)", sonido: "golpe-suave" });
  add(`tl.to("#pjA-brazoI", {rotation:150, svgOrigin:"59 190", duration:0.25, ease:"back.out(2)"}, ${r3(P("estreno") + 0.1)});`);
  add(`tl.to("#pjA-brazoD", {rotation:-150, svgOrigin:"161 190", duration:0.25, ease:"back.out(2)"}, ${r3(P("estreno") + 0.16)});`);
  add(`tl.to("#g-pj", {y:-40, duration:0.18, ease:"power2.out", yoyo:true, repeat:1}, ${r3(P("estreno") + 0.1)});`);
  add(`tl.to("#pjA-boca", {attr:{d:"M94 138 Q111 166 128 138 Q111 146 94 138"}, fill:"#7f1d1d", duration:0.2}, ${r3(P("estreno") + 0.1)});`);
  add(`tl.to("#pjA-cejas", {y:-7, duration:0.2, ease:"back.out(3)"}, ${r3(P("estreno") + 0.08)});`);
  add(`tl.to("#pjA-cejas", {y:0, duration:0.3}, ${r3(P("según"))});`);
  add(`tl.to("#pjA-anteI", {rotation:-25, svgOrigin:"59 240", duration:0.25}, ${r3(P("estreno") + 0.12)});`);
  add(`tl.to("#pjA-anteD", {rotation:25, svgOrigin:"161 240", duration:0.25}, ${r3(P("estreno") + 0.16)});`);
  add(`tl.to(["#pjA-brazoI","#pjA-brazoD"], {rotation:0, duration:0.35, ease:"power2.inOut"}, ${r3(P("según") - 0.05)});`);
  // «según Take-Two»: etiqueta de la fuente
  aparecer("#g-fuente", P("según"), { desde: "y:30" });
  // «no es su único récord»: medalla con trofeo junto a la cifra; la cámara se aleja un poco.
  camara(P("y", 1) - 0.1, { x: ORIGEN.gancho[0] + 540, y: 900, s: 0.84 }, 1.0, { ease: "power2.inOut" });
  aparecer("#g-trofeo", P("récord") - 0.05, { desde: "scale:0, rotation:-180", ease: "back.out(2)" });
  add(`tl.to("#pjA-brazoD", {rotation:-80, svgOrigin:"161 190", duration:0.3, ease:"back.out(2)"}, ${r3(P("récord"))});`);
  vidaPersonaje("pjA", P("ingresó") + 0.4, FIN, 7);
  flotar("#g-calendario", P("día") + 0.6, FIN, { amp: 8, per: 3.0, rot: 1.5 });
  flotar("#g-caja", P("estreno") + 0.6, FIN, { amp: 10, per: 2.8, rot: 1.2 });
  flotar("#g-trofeo", P("récord") + 0.5, FIN, { amp: 8, per: 2.2 });
}

// ================================================================== CAMINO + 4 CASILLAS
{
  const c = CENTRO;
  const pIni = [ORIGEN.gancho[0] + 540, 1520];
  const segs = [
    `M ${pIni[0]} ${pIni[1]} C ${pIni[0]} 1950, ${c.b1[0]} 1900, ${c.b1[0]} ${c.b1[1] - 330}`,
    `M ${c.b1[0]} ${c.b1[1] + 330} C ${c.b1[0]} 3000, ${c.b2[0]} 2700, ${c.b2[0]} ${c.b2[1] - 330}`,
    `M ${c.b2[0]} ${c.b2[1] + 330} C ${c.b2[0]} 3800, ${c.b3[0]} 3500, ${c.b3[0]} ${c.b3[1] - 330}`,
    `M ${c.b3[0]} ${c.b3[1] + 330} C ${c.b3[0]} 4600, ${c.b4[0]} 4300, ${c.b4[0]} ${c.b4[1] - 330}`,
    `M ${c.b4[0]} ${c.b4[1] + 330} C ${c.b4[0]} 5300, ${c.fin[0]} 5000, ${c.fin[0]} ${c.fin[1] - 420}`,
  ];
  html.push(`<svg id="camino" width="${MUNDO.w}" height="${MUNDO.h}" viewBox="0 0 ${MUNDO.w} ${MUNDO.h}" overflow="visible">
  ${segs.map((d, i) => `<path id="cam-base${i}" d="${d}" pathLength="1" stroke="rgba(255,255,255,.16)" stroke-width="34" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1" opacity="0"/>`).join("")}
  ${segs.map((d, i) => `<path id="cam-luz${i}" d="${d}" pathLength="1" stroke="#22c55e" stroke-width="34" fill="none" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1" opacity="0"/>`).join("")}
</svg>`);
  ["b1", "b2", "b3", "b4"].forEach((k, i) => {
    html.push(`<div class="casilla" id="casilla${i + 1}" style="left:${c[k][0] - 300}px; top:${c[k][1] - 300}px"><span>${i + 1}</span></div>`);
  });
  // «aquí van cuatro»: la cámara se aleja hasta ver todo el camino; se dibuja y aparecen las 4 casillas.
  const tAqui = P("aquí");
  camara(tAqui - 0.15, { x: 1300, y: 2650, s: 0.215 }, 1.1, { ease: "power3.inOut", desenfoque: 6 });
  sfx("whoosh", tAqui - 0.15);
  segs.slice(0, 4).forEach((_, i) => add(`tl.to("#cam-base${i}", {strokeDashoffset:0, opacity:1, duration:0.45, ease:"power1.inOut"}, ${r3(tAqui + 0.1 + i * 0.22)});`));
  const tiempos = [tAqui + 0.25, P("van"), P("cuatro"), P("cuatro") + 0.28];
  tiempos.forEach((t, i) => aparecer(`#casilla${i + 1}`, t, { desde: "scale:0", ease: "back.out(2.4)" }));
  ["#casilla1", "#casilla2", "#casilla3", "#casilla4"].forEach((s, i) => flotar(s, tiempos[i] + 0.5, Math.min(FIN, P("número", i + 1) - 0.4), { amp: 22, per: 2.2 + i * 0.2 }));
}

// ================================================================== BLOQUES 1-4 + FINAL
const T_NUM = [P("número", 1), P("número", 2), P("número", 3), P("número", 4)];
const BL = ["b1", "b2", "b3", "b4"];
// Llegar a un bloque: viaje de cámara con desenfoque, el camino se ilumina y la casilla se convierte en el número de la esquina.
function llegarBloque(i, titulo, tTitulo, colorTitulo = "#fff") {
  const t = T_NUM[i] - 0.12, k = BL[i];
  camara(t, { origen: ORIGEN[k] }, 0.95, { ease: "power3.inOut", desenfoque: 8 });
  sfx("whoosh", t);
  add(`tl.to("#cam-luz${i}", {strokeDashoffset:0, opacity:1, duration:0.8, ease:"power2.inOut"}, ${r3(t)});`);
  add(`tl.to("#casilla${i + 1}", {x:-410, y:-460, scale:0.25, duration:0.7, ease:"power3.inOut"}, ${r3(t + 0.3)});`);
  const [ox, oy] = ORIGEN[k];
  add(`tl.fromTo("#pan${i + 1}", {opacity:0, scale:0.92}, {opacity:1, scale:1, duration:0.6, ease:"power2.out"}, ${r3(t + 0.35)});`);
  html.push(`<div class="titulo-bloque" id="tit${i + 1}" style="left:${ox + 230}px; top:${oy + 432}px; color:${colorTitulo}">${titulo}</div>`);
  aparecer(`#tit${i + 1}`, tTitulo, { desde: "x:-60", ease: "power3.out", sonido: null });
}
// Al acabar el bloque: la cámara se aleja para enseñarlo entero.
function alejarBloque(i, t) {
  const [ox, oy] = ORIGEN[BL[i]];
  camara(t, { x: ox + 540, y: oy + 940, s: 0.8 }, 0.55, { ease: "power2.inOut" });
}
// Personaje dentro de un envoltorio con escala fija (el envoltorio no se anima).
function personajeEn(idWrap, idPj, x, y, escala, colores, espejo = false) {
  return `<div class="pj-esc" style="left:${x}px; top:${y}px; transform:scale(${espejo ? -escala : escala}, ${escala})"><div class="pj-wrap" id="${idWrap}">${personaje(idPj, colores)}</div></div>`;
}
function correr(pj, wrap, t, desdeX, dur = 0.7) {
  add(`tl.fromTo("#${wrap}", {x:${desdeX}, opacity:1}, {x:0, opacity:1, duration:${dur}, ease:"power2.out"}, ${r3(t)});`);
  const n = Math.max(3, Math.round(dur / 0.12) | 1);
  add(`tl.fromTo("#${pj}-piernaI", {rotation:28, svgOrigin:"93 305"}, {rotation:-28, svgOrigin:"93 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.fromTo("#${pj}-piernaD", {rotation:-28, svgOrigin:"127 305"}, {rotation:28, svgOrigin:"127 305", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.to(["#${pj}-piernaI","#${pj}-piernaD"], {rotation:0, svgOrigin:"110 305", duration:0.15}, ${r3(t + dur + 0.02)});`);
  add(`tl.fromTo("#${pj}-brazoI", {rotation:-30, svgOrigin:"59 190"}, {rotation:30, svgOrigin:"59 190", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.fromTo("#${pj}-brazoD", {rotation:30, svgOrigin:"161 190"}, {rotation:-30, svgOrigin:"161 190", duration:0.12, ease:"sine.inOut", yoyo:true, repeat:${n}}, ${r3(t)});`);
  add(`tl.to(["#${pj}-brazoI","#${pj}-brazoD"], {rotation:0, svgOrigin:"110 190", duration:0.2}, ${r3(t + dur + 0.02)});`);
  sfx("pasos", t);
}
const pose = (pj, t, { bI = null, bD = null, aI = null, aD = null, cejas = null, boca = null, dur = 0.25 } = {}) => {
  if (bI !== null) add(`tl.to("#${pj}-brazoI", {rotation:${bI}, svgOrigin:"59 190", duration:${dur}, ease:"back.out(2)"}, ${r3(t)});`);
  if (bD !== null) add(`tl.to("#${pj}-brazoD", {rotation:${bD}, svgOrigin:"161 190", duration:${dur}, ease:"back.out(2)"}, ${r3(t + 0.05)});`);
  if (aI !== null) add(`tl.to("#${pj}-anteI", {rotation:${aI}, svgOrigin:"59 240", duration:${dur}}, ${r3(t + 0.04)});`);
  if (aD !== null) add(`tl.to("#${pj}-anteD", {rotation:${aD}, svgOrigin:"161 240", duration:${dur}}, ${r3(t + 0.08)});`);
  if (cejas !== null) add(`tl.to("#${pj}-cejas", {y:${cejas}, duration:0.2, ease:"back.out(3)"}, ${r3(t)});`);
  if (boca) add(`tl.to("#${pj}-boca", {attr:{d:"${boca}"}, duration:0.18}, ${r3(t)});`);
};
const BOCA = { sonrisa: "M96 141 Q111 153 126 141", abierta: "M94 138 Q111 166 128 138 Q111 146 94 138", oh: "M102 140 Q111 128 120 140 Q111 156 102 140", triste: "M96 148 Q111 136 126 148" };
const VERDE = { camiseta: "#22c55e", pantalon: "#1e3a8a", pelo: "#3b2416", gorra: "#0f172a" };

// ---------------------------------------------------------------- BLOQUE 1 · EL TRÁILER
{
  const [ox, oy] = ORIGEN.b1;
  llegarBloque(0, T("t1"), P("tráiler", 1));
  html.push(`
<div class="bloque" id="b1" style="left:${ox}px; top:${oy}px"><div class="panel" id="pan1"></div>
  <div id="b1-reloj" class="reloj"><svg width="150" height="150" viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" stroke="rgba(255,255,255,.15)" stroke-width="14" fill="none"/>
    <circle id="b1-aro" cx="75" cy="75" r="62" stroke="#22c55e" stroke-width="14" fill="none" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="0" transform="rotate(-90 75 75)"/></svg><span>24 H</span></div>
  <div id="b1-video" class="tarjeta reproductor">
    <div class="rep-pantalla"><div class="rep-sol"></div><div class="rep-mar"></div>
      <div class="rep-palma" style="left:70px">${icono("tree-palm", { size: 170, color: "#1a0b3d", stroke: 2.2 })}</div>
      <div class="rep-palma" style="left:650px">${icono("tree-palm", { size: 140, color: "#1a0b3d", stroke: 2.2 })}</div>
      <div class="rep-txt">${T("rep")}</div>
      <div id="b1-play" class="rep-play">${icono("play", { size: 80, color: "#fff", stroke: 2.6 })}</div>
    </div>
    <div class="rep-barra"><div id="b1-prog" class="rep-prog"></div></div>
  </div>
  <div id="b1-cursor" class="cursor">${icono("mouse-pointer-2", { size: 84, color: "#0b0d12", stroke: 2 })}</div>
  <div id="b1-sello" class="sello">${T("sello")}</div>
  <div id="b1-notif" class="notif">${icono("siren", { size: 58, color: "#fff" })}<div>${T("notif")}</div></div>
  <div id="b1-vistas" class="contador">${icono("eye", { size: 84, color: "#22c55e", stroke: 2.6 })}<span class="rod">${rodillo("b1-rod", T("vistas"), 96)}</span></div>
  ${personajeEn("b1-pj", "pjB", 800, 1000, 0.72, { camiseta: "#f97316", pantalon: "#334155", pelo: "#111827" }, true)}
</div>`);
  const tPlay = P("primero") - 0.1;
  aparecer("#b1-video", P("tráiler", 1) + 0.05, { desde: "y:80" });
  aparecer("#b1-reloj", P("tráiler", 1) + 0.2, { desde: "scale:0" });
  add(`tl.fromTo("#b1-cursor", {opacity:0, x:260, y:260}, {opacity:1, x:0, y:0, duration:0.45, ease:"power2.out"}, ${r3(tPlay - 0.35)});`);
  add(`tl.to("#b1-play", {scale:0.8, duration:0.08, yoyo:true, repeat:1}, ${r3(tPlay + 0.1)});`);
  sfx("clic", tPlay + 0.1);
  add(`tl.to("#b1-play", {opacity:0, scale:1.6, duration:0.3}, ${r3(tPlay + 0.3)});`);
  add(`tl.to("#b1-cursor", {opacity:0, duration:0.3}, ${r3(tPlay + 0.6)});`);
  add(`tl.fromTo("#b1-prog", {scaleX:0}, {scaleX:1, transformOrigin:"0 50%", duration:${r3(P("horas") - tPlay)}, ease:"none"}, ${r3(tPlay + 0.2)});`);
  aparecer("#b1-vistas", P("sumó"), { desde: "y:40" });
  girarRodillo("b1-rod", T("vistas"), P("90") - 0.25, 0.9);
  sfx("rodillo", P("90") - 0.25);
  add(`tl.fromTo("#b1-aro", {strokeDashoffset:0}, {strokeDashoffset:1, duration:${r3(P("horas") + 0.3 - P("24"))}, ease:"none"}, ${r3(P("24"))});`);
  add(`tl.to("#b1-reloj", {scale:1.15, duration:0.15, yoyo:true, repeat:1}, ${r3(P("horas"))});`);
  add(`tl.fromTo("#b1-sello", {opacity:0, scale:2.6, rotation:-30}, {opacity:1, scale:1, rotation:-9, duration:0.35, ease:"power4.in"}, ${r3(P("guinness") - 0.3)});`);
  add(`tl.fromTo("#b1-video", {x:0}, {x:14, duration:0.05, yoyo:true, repeat:5}, ${r3(P("guinness") + 0.05)});`);
  sfx("golpe", P("guinness") + 0.05);
  add(`tl.to("#b1-sello", {scale:1.08, duration:0.18, yoyo:true, repeat:1}, ${r3(P("visto"))});`);
  correr("pjB", "b1-pj", P("encima") - 0.3, -600, 0.7);
  pose("pjB", P("antes") , { bD: -70, aD: 0, cejas: -4 });
  aparecer("#b1-notif", P("filtrado") - 0.12, { desde: "y:-260", ease: "bounce.out", sonido: "notificacion" });
  add(`tl.to("#b1-notif", {rotation:-3, duration:0.06, yoyo:true, repeat:7}, ${r3(P("filtrado") + 0.4)});`);
  pose("pjB", P("filtrado"), { bI: 155, bD: -155, aI: -120, aD: 120, cejas: -9, boca: BOCA.oh, dur: 0.2 });
  vidaPersonaje("pjB", P("encima") + 0.5, T_NUM[1] + 1, 3);
  flotar("#b1-video", P("tráiler", 1) + 0.6, P("guinness") - 0.35, { amp: 6, per: 2.6 });
  flotar("#b1-reloj", P("horas") + 0.4, T_NUM[1] + 1, { amp: 8, per: 2.2 });
  flotar("#b1-sello", P("visto") + 0.4, T_NUM[1] + 1, { amp: 6, per: 2.4, rot: 1 });
  alejarBloque(0, T_NUM[1] - 0.75);
}

// ---------------------------------------------------------------- BLOQUE 2 · EL SEGUNDO TRÁILER
{
  const [ox, oy] = ORIGEN.b2;
  llegarBloque(1, T("t2"), P("segundo"));
  const H = 400, h1 = Math.round((90 / 475) * H);
  const plats = ["play", "tv", "smartphone", "monitor"].map((ic, j) => [ic, T("plats")[j]]);
  html.push(`
<div class="bloque" id="b2" style="left:${ox}px; top:${oy}px"><div class="panel" id="pan2"></div>
  <div id="b2-graf" class="tarjeta grafica">
    <div class="graf-linea" style="bottom:120px"></div>
    <div class="graf-col" style="left:110px"><div class="graf-val" id="b2-v1">90 M</div><div class="barra gris" id="b2-bar1" style="height:${h1}px"></div><div class="graf-eti">${T("tr1")}</div></div>
    <div class="graf-col" style="left:480px"><div class="graf-val verde" id="b2-v2">${rodillo("b2-rod", "475", 84)}<span> M</span></div><div class="barra" id="b2-bar2" style="height:${H}px"></div><div class="graf-eti">${T("tr2")}</div></div>
  </div>
  <div id="b2-chip" class="chip chip-b2">${icono("badge-check", { size: 44, color: "#22c55e" })} ${T("rockstar")}</div>
  <div class="plataformas">${plats.map(([ic, n], j) => `<div class="plat" id="b2-pl${j}">${icono(ic, { size: 50, color: "#0b0d12", stroke: 2.6 })}<span>${n}</span></div>`).join("")}</div>
</div>`);
  aparecer("#b2-graf", P("segundo") + 0.1, { desde: "y:80" });
  add(`tl.fromTo("#b2-bar1", {scaleY:0}, {scaleY:1, transformOrigin:"50% 100%", duration:0.4, ease:"back.out(1.6)"}, ${r3(P("tráiler", 3))});`);
  aparecer("#b2-v1", P("tráiler", 3) + 0.25, { desde: "y:20", sonido: null });
  // «llegó mucho más lejos»: la segunda barra sube hasta salirse de la tarjeta
  add(`tl.fromTo("#b2-bar2", {scaleY:0}, {scaleY:1.18, transformOrigin:"50% 100%", duration:${r3(P("lejos") + 0.3 - P("llegó"))}, ease:"power2.in"}, ${r3(P("llegó"))});`);
  add(`tl.to("#b2-bar2", {scaleY:1, duration:0.5, ease:"elastic.out(1,0.5)"}, ${r3(P("lejos") + 0.3)});`);
  sfx("subida", P("llegó"));
  aparecer("#b2-chip", P("rockstar"), { desde: "y:30" });
  aparecer("#b2-v2", P("475") - 0.3, { desde: "y:30", sonido: null });
  girarRodillo("b2-rod", "475", P("475") - 0.3, 0.8);
  sfx("rodillo", P("475") - 0.3);
  add(`tl.to("#b2-v2", {scale:1.2, duration:0.15, yoyo:true, repeat:1}, ${r3(P("millones", 3))});`);
  [P("sumando"), P("todas"), P("las", 1), P("plataformas")].forEach((t, j) => aparecer(`#b2-pl${j}`, t, { desde: "y:60, scale:0.3" }));
  flotar("#b2-graf", P("plataformas") + 0.5, T_NUM[2] + 1, { amp: 6, per: 2.6 });
  [0, 1, 2, 3].forEach((j) => flotar(`#b2-pl${j}`, P("plataformas") + 0.6, T_NUM[2] + 1, { amp: 10, per: 1.8 + j * 0.2 }));
  alejarBloque(1, T_NUM[2] - 0.7);
}

// ---------------------------------------------------------------- BLOQUE 3 · LAS RESERVAS
{
  const [ox, oy] = ORIGEN.b3;
  llegarBloque(2, T("t3"), P("reservas"));
  html.push(`
<div class="bloque" id="b3" style="left:${ox}px; top:${oy}px"><div class="panel" id="pan3"></div>
  <div id="b3-tienda" class="tarjeta tienda">
    <div class="tienda-cab">${icono("shopping-cart", { size: 48, color: "#fff" })} ${T("tienda")}</div>
    <div class="tienda-prod">
      <div class="mini-caja"><div class="caja-portada"><div class="caja-sol"></div><div class="caja-titulo mini">GTA<br>VI</div></div></div>
      <div class="tienda-info"><b>GTA VI</b><span>${T("edicion")}</span><div id="b3-boton" class="boton">${T("reservar")}</div></div>
    </div>
    <div id="b3-toast" class="toast">${icono("circle-check", { size: 50, color: "#22c55e" })} ${T("pedido")}
      <span class="pill"><b id="b3-n0">${T("n")[0]}</b><b id="b3-n1">${T("n")[1]}</b><b id="b3-n2">${T("n")[2]}</b></span></div>
  </div>
  <div id="b3-cursor" class="cursor">${icono("mouse-pointer-2", { size: 84, color: "#0b0d12", stroke: 2 })}</div>
  <div id="b3-cont" class="contador grande"><span class="rod">${rodillo("b3-rod", T("copias"), 130)}</span><span class="suf">M</span></div>
  <div id="b3-copias" class="etiqueta-b3">${T("copiasTxt")}</div>
</div>`);
  aparecer("#b3-tienda", P("reservas") + 0.1, { desde: "y:80" });
  const tClic = P("salir");
  add(`tl.fromTo("#b3-cursor", {opacity:0, x:300, y:300}, {opacity:1, x:0, y:0, duration:0.5, ease:"power2.out"}, ${r3(P("antes", 2) - 0.1)});`);
  [tClic, P("habían"), P("vendido")].forEach((t, j) => {
    add(`tl.to("#b3-boton", {scale:0.88, duration:0.07, yoyo:true, repeat:1}, ${r3(t)});`);
    add(`tl.to("#b3-cursor", {scale:0.85, duration:0.07, yoyo:true, repeat:1}, ${r3(t)});`);
    sfx("clic", t);
    if (j === 0) add(`tl.fromTo("#b3-toast", {opacity:0, y:60}, {opacity:1, y:0, duration:0.35, ease:"back.out(1.8)"}, ${r3(t + 0.12)});`);
    else add(`tl.to("#b3-toast", {scale:1.08, duration:0.1, yoyo:true, repeat:1}, ${r3(t + 0.12)});`);
    if (j > 0) add(`tl.to("#b3-n${j - 1}", {opacity:0, y:-30, duration:0.15}, ${r3(t + 0.12)});`);
    add(`tl.fromTo("#b3-n${j}", {opacity:0, y:30}, {opacity:1, y:0, duration:0.2, ease:"back.out(2)"}, ${r3(t + 0.14)});`);
    sfx("notificacion", t + 0.12);
  });
  add(`tl.to("#b3-boton", {backgroundColor:"#16a34a", duration:0.2}, ${r3(tClic)});`);
  add(`tl.to("#b3-cursor", {opacity:0, duration:0.3}, ${r3(P("vendido") + 0.5)});`);
  aparecer("#b3-cont", P("unos", 1) - 0.05, { desde: "y:40" });
  girarRodillo("b3-rod", T("copias"), P("unos", 1), 0.9);
  sfx("rodillo", P("unos", 1));
  add(`tl.to("#b3-cont", {scale:1.12, duration:0.15, yoyo:true, repeat:1}, ${r3(P("medio"))});`);
  aparecer("#b3-copias", P("copias") - 0.1, { desde: "y:30" });
  flotar("#b3-tienda", P("copias") + 0.4, T_NUM[3] + 1, { amp: 6, per: 2.6 });
  alejarBloque(2, T_NUM[3] - 0.6);
}

// ---------------------------------------------------------------- BLOQUE 4 · EL MÁS BESTIA (duelo GTA 5 contra GTA 6)
{
  const [ox, oy] = ORIGEN.b4;
  llegarBloque(3, T("t4"), P("bestia"), "#ef4444");
  const H6 = 520, H5 = Math.round((800 / 3790) * H6);
  html.push(`
<div class="bloque" id="b4" style="left:${ox}px; top:${oy}px"><div class="panel" id="pan4"></div>
  <div class="duelo-suelo"></div>
  <div class="duelo-col" style="left:150px"><div class="duelo-val" id="b4-v5">$${rodillo("b4-rod5", "800", 70)}<span> M</span></div><div class="barra gris" id="b4-bar5" style="height:${H5}px"></div></div>
  <div class="duelo-col" style="left:570px"><div class="duelo-val verde" id="b4-v6">$${rodillo("b4-rod6", T("cifraB4"), 70)}<span>${T("sufB4")}</span></div><div class="barra" id="b4-bar6" style="height:${H6}px"></div></div>
  <div class="duelo-tag" id="b4-tag5" style="left:150px">GTA V</div>
  <div class="duelo-tag verde" id="b4-tag6" style="left:570px">GTA VI</div>
  <div class="anio" id="b4-anio">2013</div>
  <div class="multi" id="b4-multi">${T("multi")}</div>
  ${personajeEn("b4-pj5", "pjC", 5, 875, 0.55, { camiseta: "#9ca3af", pantalon: "#4b5563", pelo: "#6b7280", gorra: "#374151" })}
  ${personajeEn("b4-pj6", "pjD", 840, 875, 0.55, VERDE, true)}
</div>`);
  add(`tl.fromTo("#cam", {rotation:0}, {rotation:1.2, duration:0.05, yoyo:true, repeat:5}, ${r3(P("bestia"))});`);
  sfx("golpe", P("bestia"));
  const t5 = P("gta", 2);
  correr("pjC", "b4-pj5", t5 - 0.4, -500, 0.6);
  aparecer("#b4-tag5", t5, { desde: "y:30" });
  add(`tl.fromTo("#b4-bar5", {scaleY:0}, {scaleY:1, transformOrigin:"50% 100%", duration:0.6, ease:"back.out(1.4)"}, ${r3(P("800") - 0.3)});`);
  aparecer("#b4-v5", P("800") - 0.3, { desde: "y:30", sonido: null });
  girarRodillo("b4-rod5", "800", P("800") - 0.3, 0.7);
  sfx("rodillo", P("800") - 0.3);
  pose("pjC", P("ganó"), { bD: -60, aD: -20, cejas: -3 });
  aparecer("#b4-anio", P("2013") - 0.05, { desde: "rotation:-20, scale:0.3" });
  const t6 = P("gta", 3);
  correr("pjD", "b4-pj6", t6 - 0.45, 520, 0.6);
  aparecer("#b4-tag6", t6, { desde: "y:30" });
  add(`tl.fromTo("#b4-bar6", {scaleY:0}, {scaleY:1, transformOrigin:"50% 100%", duration:${r3(P("5", 2) - P("multiplicó") + 0.05)}, ease:"power3.in"}, ${r3(P("multiplicó"))});`);
  aparecer("#b4-v6", P("multiplicó"), { desde: "y:30", sonido: null });
  girarRodillo("b4-rod6", T("cifraB4"), P("multiplicó"), r3(P("5", 2) - P("multiplicó")));
  sfx("subida", P("multiplicó"));
  // clímax en «cinco»: golpe, sello ×4,7, la cámara tiembla; GTA 5 se asusta, GTA 6 celebra.
  add(`tl.fromTo("#b4-multi", {opacity:0, scale:3, rotation:-25}, {opacity:1, scale:1, rotation:-8, duration:0.28, ease:"power4.in"}, ${r3(P("5", 2) - 0.2)});`);
  add(`tl.fromTo("#cam", {y:${-oy}}, {y:${-oy + 18}, duration:0.05, yoyo:true, repeat:7}, ${r3(P("5", 2) + 0.08)});`);
  sfx("impacto", P("5", 2) + 0.08);
  pose("pjC", P("5", 2) + 0.05, { bI: 150, bD: -150, aI: -110, aD: 110, cejas: -8, boca: BOCA.oh, dur: 0.2 });
  add(`tl.to("#b4-pj5", {x:-40, rotation:-6, duration:0.25, ease:"power2.out"}, ${r3(P("5", 2) + 0.05)});`);
  pose("pjD", P("5", 2) + 0.05, { bI: 150, bD: -150, aI: -20, aD: 20, cejas: -7, boca: BOCA.abierta, dur: 0.2 });
  add(`tl.to("#b4-pj6", {y:-40, duration:0.16, ease:"power2.out", yoyo:true, repeat:3}, ${r3(P("5", 2) + 0.05)});`);
  vidaPersonaje("pjC", t5 + 0.3, FIN, 11);
  vidaPersonaje("pjD", t6 + 0.3, FIN, 13);
  flotar("#b4-multi", P("5", 2) + 0.4, FIN, { amp: 8, per: 2.0, rot: 2 });
}

// ---------------------------------------------------------------- FINAL · visión de conjunto, comentario y seguir
{
  const [ox, oy] = ORIGEN.fin;
  const tCual = P("¿cuál");
  // vista de todo el camino ya iluminado
  camara(tCual - 0.1, { x: 1300, y: 2800, s: 0.2 }, 1.0, { ease: "power3.inOut", desenfoque: 6 });
  sfx("whoosh", tCual - 0.1);
  [1, 2, 3, 4].forEach((n, j) => add(`tl.to("#casilla${n}", {scale:0.42, duration:0.25, ease:"back.out(2)", yoyo:true, repeat:1}, ${r3(P("récords") + j * 0.12)});`));
  html.push(`
<div class="bloque" id="fin" style="left:${ox}px; top:${oy}px"><div class="panel" id="pan5"></div>
  <div id="fin-com" class="tarjeta comentario">
    <div class="com-cab">${icono("message-circle", { size: 48, color: "#0b0d12" })} ${T("comentarios")}</div>
    <div class="com-fila"><div class="avatar">${T("tu")}</div><div class="com-input"><span id="fin-texto"></span><i id="fin-caret"></i></div>
      <div id="fin-enviar" class="enviar">${icono("send", { size: 44, color: "#fff" })}</div></div>
  </div>
  <div id="fin-perfil" class="tarjeta perfil">
    <div class="avatar grande">${icono("sparkles", { size: 70, color: "#fff" })}</div>
    <div class="perfil-info"><b>${T("canal")}</b><span>${T("canalSub")}</span></div>
    <div id="fin-seguir" class="boton-seguir"><span id="fin-seg1">${icono("user-plus", { size: 44, color: "#fff" })} ${T("seguir")}</span><span id="fin-seg2">${icono("check", { size: 44, color: "#04130a", stroke: 3 })} ${T("siguiendo")}</span></div>
  </div>
  <div id="fin-campana" class="campana">${icono("bell", { size: 70, color: "#0b0d12" })}</div>
  <div id="fin-cursor" class="cursor">${icono("mouse-pointer-2", { size: 84, color: "#0b0d12", stroke: 2 })}</div>
  ${personajeEn("fin-pj", "pjE", 790, 1010, 0.72, VERDE, true)}
</div>`);
  const tEsc = P("escríbelo") - 0.15;
  camara(tEsc, { origen: ORIGEN.fin }, 0.9, { ease: "power3.inOut", desenfoque: 8 });
  sfx("whoosh", tEsc);
  add(`tl.to("#cam-luz4", {strokeDashoffset:0, opacity:1, duration:0.8, ease:"power2.inOut"}, ${r3(tEsc)});`);
  add(`tl.to("#cam-base4", {strokeDashoffset:0, opacity:1, duration:0.5}, ${r3(tCual)});`);
  add(`tl.fromTo("#pan5", {opacity:0, scale:0.92}, {opacity:1, scale:1, duration:0.6, ease:"power2.out"}, ${r3(tEsc + 0.35)});`);
  add(`tl.to(["#cam-luz4","#cam-base4"], {opacity:0.2, duration:0.4}, ${r3(tEsc + 0.9)});`);
  aparecer("#fin-com", P("escríbelo") + 0.3, { desde: "y:80" });
  // texto que se escribe letra a letra
  const frase = T("frase");
  const tIni = P("comentarios") - 0.2, tFin = P("comentarios") + 0.75;
  add(`(function(){ const s = ${JSON.stringify(frase)}; const el = document.querySelector("#fin-texto"); const o = {n:0};
    tl.to(o, {n:s.length, duration:${r3(tFin - tIni)}, ease:"none", onUpdate:()=>{ el.textContent = s.slice(0, Math.round(o.n)); }}, ${r3(tIni)});
    tl.set(o, {n:0, onComplete:null}, 0); })();`);
  sfx("teclado", tIni);
  add(`tl.to("#fin-caret", {opacity:0, duration:0.01, yoyo:true, repeat:9, repeatDelay:0.25}, ${r3(P("escríbelo") + 0.3)});`);
  add(`tl.to("#fin-enviar", {scale:0.85, backgroundColor:"#16a34a", duration:0.08, yoyo:true, repeat:1}, ${r3(tFin + 0.05)});`);
  sfx("clic", tFin + 0.05);
  aparecer("#fin-perfil", P("olvide") - 0.1, { desde: "y:80" });
  correr("pjE", "fin-pj", P("olvide") - 0.4, 520, 0.6);
  const tSeg = P("seguirme");
  add(`tl.fromTo("#fin-cursor", {opacity:0, x:300, y:300}, {opacity:1, x:0, y:0, duration:0.45, ease:"power2.out"}, ${r3(tSeg - 0.45)});`);
  add(`tl.to(["#fin-cursor","#fin-seguir"], {scale:0.88, duration:0.07, yoyo:true, repeat:1}, ${r3(tSeg)});`);
  sfx("clic", tSeg);
  add(`tl.to("#fin-seguir", {backgroundColor:"#22c55e", duration:0.2}, ${r3(tSeg + 0.05)});`);
  add(`tl.to("#fin-seg1", {opacity:0, y:-40, duration:0.18}, ${r3(tSeg + 0.05)});`);
  add(`tl.fromTo("#fin-seg2", {opacity:0, y:40}, {opacity:1, y:0, duration:0.25, ease:"back.out(2)"}, ${r3(tSeg + 0.1)});`);
  aparecer("#fin-campana", P("datos") - 0.1, { desde: "scale:0, rotation:-40", sonido: "notificacion" });
  add(`tl.to("#fin-campana", {rotation:16, duration:0.08, yoyo:true, repeat:9}, ${r3(P("datos") + 0.3)});`);
  pose("pjE", tSeg + 0.1, { bI: 150, aI: -20, bD: -40, cejas: -6, boca: BOCA.abierta });
  add(`tl.to("#pjE-brazoI", {rotation:120, svgOrigin:"59 190", duration:0.22, ease:"sine.inOut", yoyo:true, repeat:5}, ${r3(tSeg + 0.4)});`);
  add(`tl.to("#fin-cursor", {opacity:0, duration:0.3}, ${r3(tSeg + 0.6)});`);
  vidaPersonaje("pjE", P("olvide") + 0.3, FIN, 17);
  flotar("#fin-com", tFin + 0.5, FIN, { amp: 6, per: 2.4 });
}


// ------------------------------------------------------------------ fondo (rejilla con paralaje y puntos que flotan)
const puntos = (() => {
  const rnd = rng(42); let s = "";
  for (let i = 0; i < 110; i++) s += `<div class="punto" id="pt${i}" style="left:${Math.round(rnd() * 3400 - 400)}px; top:${Math.round(rnd() * 7600 - 400)}px; width:${6 + Math.round(rnd() * 8)}px; height:${6 + Math.round(rnd() * 8)}px; opacity:${(0.15 + rnd() * 0.35).toFixed(2)}"></div>`;
  return s;
})();
{ const rnd = rng(9); for (let i = 0; i < 110; i++) flotar(`#pt${i}`, 0, FIN, { amp: 20 + Math.round(rnd() * 40), per: 3 + rnd() * 3 }); }

// ------------------------------------------------------------------ escribir mundo.html
const css = `
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-800-normal.woff2") format("woff2"); font-weight:800; }
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-900-normal.woff2") format("woff2"); font-weight:900; }
#root { position:absolute; inset:0; overflow:hidden; background:#07090d; font-family:"InterG", Inter, sans-serif; font-weight:800; color:#fff; }
#fondo { position:absolute; left:-1200px; top:-1200px; width:3480px; height:8200px; transform-origin:0 0;
  background-image: linear-gradient(rgba(255,255,255,.055) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.055) 2px, transparent 2px);
  background-size: 90px 90px; }
.punto { position:absolute; border-radius:50%; background:#7dd3fc; }
#brillo { position:absolute; left:-200px; right:-200px; bottom:-520px; height:1100px; border-radius:50%;
  background: radial-gradient(closest-side, rgba(34,197,94,.30), rgba(56,189,248,.12) 55%, transparent 100%); }
#cam { position:absolute; left:0; top:0; width:${MUNDO.w}px; height:${MUNDO.h}px; transform-origin:0 0; }
#camino { position:absolute; left:0; top:0; }
.bloque { position:absolute; width:1080px; height:1920px; }
.cifra { position:absolute; left:0; width:1080px; top:430px; text-align:center; font-size:230px; font-weight:900; line-height:1; letter-spacing:-6px; white-space:nowrap; }
.cifra .dolar { color:#22c55e; margin-right:6px; }
.rod-col { display:inline-block; overflow:hidden; vertical-align:top; line-height:1; }
.rod-tira { display:flex; flex-direction:column; }
.rod-tira span { height:230px; line-height:230px; display:block; }
.rod-sep { display:inline-block; vertical-align:top; line-height:230px; }
.etiqueta { position:absolute; left:0; width:1080px; top:680px; text-align:center; font-size:62px; font-weight:900; letter-spacing:1px; }
.chip { position:absolute; left:0; right:0; margin:0 auto; width:470px; top:780px; height:76px; border-radius:38px; background:#fff; color:#0b0d12;
  display:flex; align-items:center; justify-content:center; gap:12px; font-size:46px; }
.medalla { position:absolute; left:650px; top:860px; width:130px; height:130px; z-index:3; border-radius:50%; background:#facc15;
  display:flex; align-items:center; justify-content:center; box-shadow:0 0 0 10px rgba(250,204,21,.25); }
#g-billetes { position:absolute; left:540px; top:560px; width:0; height:0; }
.billete { position:absolute; left:-43px; top:-43px; opacity:0; z-index:0; }
.cifra, .etiqueta { z-index:1; }
.tarjeta { position:absolute; background:#fff; color:#0b0d12; border-radius:34px; box-shadow:0 30px 60px rgba(0,0,0,.45); }
.calendario { left:80px; top:930px; width:300px; height:360px; overflow:hidden; text-align:center; }
.cal-cabeza { background:#ef4444; color:#fff; height:84px; display:flex; align-items:center; justify-content:center; gap:10px; font-size:46px; font-weight:900; }
.cal-num { font-size:170px; font-weight:900; line-height:1; margin-top:10px; }
.cal-txt { font-size:60px; font-weight:900; display:inline-block; }
.caja-juego { position:absolute; left:420px; top:900px; width:320px; height:420px; border-radius:26px; background:#fff; padding:14px; box-shadow:0 30px 60px rgba(0,0,0,.45); }
.caja-portada { position:relative; width:100%; height:100%; border-radius:16px; overflow:hidden;
  background: linear-gradient(160deg, #ff4fa3 0%, #ff8a3d 45%, #5b2bff 100%); }
.caja-sol { position:absolute; left:50%; top:62%; width:220px; height:220px; margin:-110px 0 0 -110px; border-radius:50%; background:rgba(255,236,160,.75); }
.caja-titulo { position:absolute; left:0; right:0; top:40px; text-align:center; font-size:96px; line-height:.95; font-weight:900; color:#1a0b3d; }
.cinta { position:absolute; left:-30px; right:-30px; bottom:46px; height:76px; background:#22c55e; color:#04130a; font-size:50px; font-weight:900;
  display:flex; align-items:center; justify-content:center; border-radius:12px; box-shadow:0 10px 24px rgba(0,0,0,.35); }
.pj-wrap { position:absolute; width:220px; height:480px; }
.panel { position:absolute; left:50px; top:390px; width:980px; height:1130px; border-radius:48px; background:rgba(10,12,18,.95); border:3px solid rgba(255,255,255,.08); opacity:0; }
.casilla { z-index:10; position:absolute; width:600px; height:600px; border-radius:50%; background:#fff; color:#0b0d12; display:flex; align-items:center; justify-content:center;
  font-size:380px; font-weight:900; box-shadow:0 0 0 40px rgba(34,197,94,.35); }

.titulo-bloque { z-index:3; position:absolute; font-size:70px; font-weight:900; letter-spacing:-1px; white-space:nowrap; opacity:0; }
.reloj { position:absolute; left:850px; top:395px; width:150px; height:150px; opacity:0; }
.reloj span { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; font-size:46px; font-weight:900; }
.reproductor { left:90px; top:580px; width:900px; height:560px; padding:18px; opacity:0; }
.rep-pantalla { position:relative; width:100%; height:470px; border-radius:20px; overflow:hidden; background:linear-gradient(180deg,#ff4fa3 0%,#ff8a3d 55%,#3b1d8f 100%); }
.rep-sol { position:absolute; left:50%; top:200px; width:260px; height:260px; margin-left:-130px; border-radius:50%; background:rgba(255,236,160,.8); }
.rep-mar { position:absolute; left:0; right:0; bottom:0; height:150px; background:linear-gradient(180deg,#5b2bff,#1a0b3d); }
.rep-palma { position:absolute; bottom:90px; }
.rep-txt { position:absolute; left:28px; top:22px; font-size:46px; font-weight:900; color:#fff; text-shadow:0 4px 0 rgba(0,0,0,.35); }
.rep-play { position:absolute; left:50%; top:50%; width:150px; height:150px; margin:-75px 0 0 -75px; border-radius:50%; background:rgba(11,13,18,.75); display:flex; align-items:center; justify-content:center; }
.rep-barra { margin-top:24px; height:22px; border-radius:11px; background:#e5e7eb; overflow:hidden; }
.rep-prog { width:100%; height:100%; background:#ef4444; transform-origin:0 50%; }
.cursor { position:absolute; left:560px; top:850px; opacity:0; filter:drop-shadow(0 6px 10px rgba(0,0,0,.5)); z-index:6; }
.cursor svg { fill:#fff; }
.sello { position:absolute; left:150px; top:720px; width:780px; padding:22px 0; border:12px solid #ef4444; border-radius:26px; background:rgba(255,255,255,.96); color:#ef4444;
  text-align:center; font-size:76px; font-weight:900; line-height:1; opacity:0; z-index:5; }
.sello small { display:block; font-size:46px; margin-top:12px; color:#0b0d12; }
.notif { position:absolute; left:110px; top:975px; width:860px; height:150px; border-radius:30px; background:#ef4444; color:#fff; display:flex; align-items:center; gap:26px; padding:0 34px;
  font-size:62px; font-weight:900; line-height:1.05; box-shadow:0 24px 50px rgba(0,0,0,.5); opacity:0; z-index:7; }
.notif small { display:block; font-size:46px; font-weight:800; opacity:.92; }
.contador { position:absolute; left:90px; top:1180px; display:flex; align-items:center; gap:20px; font-size:96px; font-weight:900; opacity:0; white-space:nowrap; }
.contador .rod, .graf-val, .duelo-val { display:inline-flex; }
.contador.grande { left:0; width:1080px; top:1285px; justify-content:center; font-size:130px; color:#22c55e; }
.contador.grande .suf { margin-left:14px; }
.etiqueta-b3 { position:absolute; left:0; width:1080px; top:1430px; text-align:center; font-size:58px; font-weight:900; opacity:0; }
.pj-esc { position:absolute; width:220px; height:480px; transform-origin:50% 100%; }
.grafica { left:90px; top:580px; width:900px; height:700px; opacity:0; }
.graf-linea { position:absolute; left:40px; right:40px; height:6px; background:#e5e7eb; border-radius:3px; }
.graf-col { position:absolute; bottom:126px; width:300px; display:flex; flex-direction:column; align-items:center; }
.graf-val { font-size:64px; font-weight:900; color:#6b7280; margin-bottom:10px; opacity:0; }
.graf-val.verde { color:#16a34a; font-size:84px; }
.graf-eti { position:absolute; bottom:-80px; font-size:46px; font-weight:900; color:#0b0d12; white-space:nowrap; }
.barra { width:220px; border-radius:22px 22px 6px 6px; background:linear-gradient(180deg,#4ade80,#16a34a); transform-origin:50% 100%; }
.barra.gris { background:linear-gradient(180deg,#d1d5db,#9ca3af); }
.chip-b2 { top:1300px; width:520px; }
.plataformas { position:absolute; left:90px; width:900px; top:1395px; display:flex; justify-content:space-between; }
.plat { width:214px; height:100px; border-radius:24px; background:#fff; color:#0b0d12; display:flex; align-items:center; justify-content:center; gap:6px; font-size:46px; letter-spacing:-1px; font-weight:900; opacity:0; }
.tienda { left:90px; top:580px; width:900px; height:680px; opacity:0; overflow:hidden; }
.tienda-cab { height:100px; background:#0b0d12; color:#fff; display:flex; align-items:center; gap:18px; padding:0 34px; font-size:52px; font-weight:900; border-radius:34px 34px 0 0; }
.tienda-prod { display:flex; gap:40px; padding:40px 40px; }
.mini-caja { width:230px; height:300px; border-radius:18px; background:#fff; padding:10px; box-shadow:0 10px 30px rgba(0,0,0,.25); }
.caja-titulo.mini { font-size:70px; top:30px; }
.tienda-info { display:flex; flex-direction:column; gap:10px; font-size:70px; font-weight:900; }
.tienda-info span { font-size:46px; color:#6b7280; font-weight:800; }
.boton { margin-top:40px; width:420px; height:110px; border-radius:24px; background:#22c55e; color:#04130a; font-size:58px; display:flex; align-items:center; justify-content:center; }
.toast { position:absolute; left:30px; top:560px; width:840px; height:96px; border-radius:24px; background:#0b0d12; color:#fff; display:flex; align-items:center; gap:14px; padding:0 22px; font-size:46px; font-weight:900; opacity:0; white-space:nowrap; }
.pill { position:relative; margin-left:auto; width:230px; height:70px; border-radius:35px; background:#22c55e; color:#04130a; }
.pill b { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; opacity:0; }
#b3-cursor { left:560px; top:950px; }
.duelo-suelo { position:absolute; left:80px; right:80px; top:1355px; height:8px; border-radius:4px; background:rgba(255,255,255,.25); }
.duelo-col { position:absolute; bottom:565px; width:330px; display:flex; flex-direction:column; align-items:center; }
.duelo-col .barra { width:260px; }
.duelo-val { font-size:70px; font-weight:900; color:#d1d5db; margin-bottom:12px; opacity:0; white-space:nowrap; }
.duelo-val.verde { color:#22c55e; }
.duelo-tag { position:absolute; top:1375px; width:330px; text-align:center; font-size:58px; font-weight:900; color:#d1d5db; opacity:0; }
.duelo-tag.verde { color:#22c55e; }
.anio { position:absolute; left:200px; top:1010px; width:290px; height:90px; border-radius:20px; background:#fff; color:#0b0d12; font-size:58px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; }
.multi { position:absolute; left:585px; top:1000px; width:300px; height:170px; border-radius:30px; background:#facc15; color:#0b0d12; font-size:110px; font-weight:900; display:flex; align-items:center; justify-content:center; opacity:0; z-index:5; box-shadow:0 0 0 14px rgba(250,204,21,.3); }
.comentario { left:90px; top:520px; width:900px; height:300px; opacity:0; padding:30px; }
.com-cab { display:flex; align-items:center; gap:16px; font-size:50px; font-weight:900; }
.com-fila { display:flex; align-items:center; gap:20px; margin-top:34px; }
.avatar { width:100px; height:100px; border-radius:50%; background:#22c55e; color:#04130a; display:flex; align-items:center; justify-content:center; font-size:40px; font-weight:900; flex:none; }
.avatar.grande { width:150px; height:150px; background:linear-gradient(135deg,#22c55e,#0ea5e9); }
.com-input { flex:1; height:100px; border-radius:50px; background:#f1f5f9; display:flex; align-items:center; padding:0 26px; font-size:46px; font-weight:800; white-space:nowrap; overflow:hidden; }
#fin-caret { display:inline-block; width:5px; height:56px; background:#0b0d12; margin-left:4px; }
.enviar { width:100px; height:100px; border-radius:50%; background:#0b0d12; display:flex; align-items:center; justify-content:center; flex:none; }
.perfil { left:90px; top:880px; width:660px; height:480px; opacity:0; padding:34px; display:flex; flex-direction:column; align-items:center; gap:16px; }
.perfil-info { text-align:center; font-size:58px; font-weight:900; }
.perfil-info span { display:block; font-size:46px; color:#6b7280; font-weight:800; }
.perfil { flex-direction:row; flex-wrap:wrap; justify-content:center; }
.boton-seguir { position:relative; width:560px; height:110px; border-radius:26px; background:#ef4444; overflow:hidden; }
.boton-seguir span { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; gap:14px; font-size:56px; font-weight:900; color:#fff; }
#fin-seg2 { color:#04130a; opacity:0; }
.campana { position:absolute; left:600px; top:830px; width:130px; height:130px; border-radius:50%; background:#facc15; display:flex; align-items:center; justify-content:center; opacity:0; z-index:5; }
#fin-cursor { left:470px; top:1190px; }
`;
const mundo = `<template>
<style>${css}</style>
<div id="root" data-composition-id="mundo" data-width="1080" data-height="1920">
  <div id="fondo" data-layout-ignore>${puntos}</div>
  <div id="brillo" data-layout-ignore></div>
  <div id="cam" data-layout-allow-overflow>
    ${html.join("\n")}
  </div>
  <i id="whoosh-marca" style="display:none"></i>
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  gsap.set("#cam", { x: ${-ORIGEN.gancho[0]}, y: ${-ORIGEN.gancho[1]}, scale: 1 });
  gsap.set("#fondo", { x: ${-ORIGEN.gancho[0] * 0.3}, y: ${-ORIGEN.gancho[1] * 0.3} });
  ${js.join("\n  ")}
  tl.to({}, { duration: ${r3(FIN)} }, 0);
  window.__timelines["mundo"] = tl;
</script>
</template>`;
fs.writeFileSync(path.join(OUT, "compositions/mundo.html"), mundo);

// ------------------------------------------------------------------ subtítulos palabra a palabra
const CLAVE = new Set(["3.790", "millones", "dolares", "dia", "gta", "6", "estreno", "take-two", "record", "cuatro", "1", "2", "3", "4", "trailer", "90", "24", "guinness", "filtrado", "475", "plataformas", "reservas", "32", "copias", "bestia", "800", "2013", "5", "multiplico", "comentarios", "seguirme", "curiosos", "rockstar", "lejos", "horas", "visitas"]);
["3.79", "billion", "dollars", "day", "launch", "take", "two", "record", "four", "number", "trailer", "leaked", "platforms", "pre-orders", "32.5", "copies", "craziest", "multiplied", "comments", "follow", "fun", "facts", "further", "hours", "views", "million"].forEach((k) => CLAVE.add(k));
const ROJAS = new Set(["filtrado", "bestia", "leaked", "craziest"]);
const grupos = [];
{
  let g = [];
  palabras.forEach((w, i) => {
    if (w.start >= FIN) return;
    g.push(w);
    const sig = palabras[i + 1];
    const largo = g.map((x) => x.text).join(" ").length;
    const corte = /[.,?!]$/.test(w.text) || g.length >= 3 || !sig || sig.start - w.end > 0.15 || largo + 1 + sig.text.length > 18;
    if (corte) { grupos.push(g); g = []; }
  });
  if (g.length) grupos.push(g);
}
const subHtml = [], subJs = [];
grupos.forEach((g, gi) => {
  const ini = Math.max(0.1, g[0].start - 0.06);
  const sigIni = grupos[gi + 1] ? Math.max(0.1, grupos[gi + 1][0].start - 0.06) : FIN;
  const fin = Math.min(sigIni, g[g.length - 1].end + 0.6, FIN);
  const spans = g.map((w, wi) => {
    const k = norm(w.text).replace(/^¿/, "");
    const cls = CLAVE.has(k) ? (ROJAS.has(k) ? "w clave roja" : "w clave") : "w";
    return `<span class="${cls}" id="s${gi}w${wi}">${w.text.replace(/[.,]$/, "").replace(/^¿|\?$/g, (m) => m)}</span>`;
  }).join(" ");
  subHtml.push(`<div class="grupo" id="s${gi}">${spans}</div>`);
  subJs.push(`tl.fromTo("#s${gi}", {opacity:0, scale:0.86, y:14}, {opacity:1, scale:1, y:0, duration:0.14, ease:"back.out(2)"}, ${r3(ini)});`);
  g.forEach((w, wi) => {
    subJs.push(`tl.fromTo("#s${gi}w${wi}", {opacity:0.45}, {opacity:1, duration:0.08}, ${r3(w.start)});`);
    if (CLAVE.has(norm(w.text))) subJs.push(`tl.fromTo("#s${gi}w${wi}", {scale:0.8}, {scale:1, duration:0.2, ease:"back.out(3)"}, ${r3(w.start)});`);
  });
  subJs.push(`tl.to("#s${gi}", {opacity:0, duration:0.08, ease:"power2.in"}, ${r3(fin - 0.08)});`);
  subJs.push(`tl.set("#s${gi}", {opacity:0, visibility:"hidden"}, ${r3(fin)});`);
});
const subtitulos = `<template>
<style>
@font-face { font-family:"InterG"; src:url("assets/fonts/inter-latin-900-normal.woff2") format("woff2"); font-weight:900; }
#root { position:absolute; inset:0; pointer-events:none; }
.grupo { position:absolute; left:0; width:1080px; top:250px; text-align:center; font-family:"InterG", Inter, sans-serif; font-weight:900; font-size:72px; line-height:1.15;
  color:#fff; opacity:0; text-shadow:0 5px 0 rgba(0,0,0,.55), 0 0 18px rgba(0,0,0,.6); padding:0 70px; box-sizing:border-box; }
.w { display:inline-block; }
.clave { background:#22c55e; color:#04130a; text-shadow:none; padding:0 16px; border-radius:14px; }
.clave.roja { background:#ef4444; color:#fff; }
</style>
<div id="root" data-composition-id="subtitulos" data-width="1080" data-height="1920">
  ${subHtml.join("\n  ")}
</div>
<script>
  const tl = gsap.timeline({ paused: true });
  ${subJs.join("\n  ")}
  tl.to({}, { duration: ${r3(FIN)} }, 0);
  window.__timelines["subtitulos"] = tl;
</script>
</template>`;
fs.writeFileSync(path.join(OUT, "compositions/subtitulos.html"), subtitulos);

// ------------------------------------------------------------------ index.html (raíz)
const conSubs = !args.includes("--sin-subtitulos");
const index = `<!doctype html>
<html lang="${IDIOMA}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=1080, height=1920" />
<script src="assets/js/gsap.min.js"></script>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  html, body { width:1080px; height:1920px; overflow:hidden; background:#07090d; }
</style>
</head>
<body>
<div id="root" data-composition-id="main" data-start="0" data-duration="${r3(FIN)}" data-width="1080" data-height="1920">
  <div id="mundo" data-composition-id="mundo" data-composition-src="compositions/mundo.html" data-start="0" data-duration="${r3(FIN)}" data-track-index="1" data-track-kind="graphics" data-width="1080" data-height="1920"></div>
  ${conSubs ? `<div id="subtitulos" data-composition-id="subtitulos" data-composition-src="compositions/subtitulos.html" data-start="0" data-duration="${r3(FIN)}" data-track-index="2" data-track-kind="captions" data-width="1080" data-height="1920"></div>` : ""}
  <audio id="voz" class="clip" src="assets/voz.wav" data-start="0" data-duration="${r3(FIN)}" data-track-index="3" data-volume="1"></audio>
</div>
<script>
  window.__timelines["main"] = gsap.timeline({ paused: true });
</script>
</body>
</html>`;
fs.writeFileSync(path.join(OUT, "index.html"), index);
fs.writeFileSync(path.join(OUT, "sonidos.json"), JSON.stringify(SONIDOS.filter((s) => s.t < FIN), null, 1));
console.log(`OK · duración ${FIN}s · ${js.length} tweens · ${grupos.length} grupos de subtítulos · ${SONIDOS.length} sonidos`);
