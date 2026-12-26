// Piezas extra para el largo 03 (ciudad, transportes y secretos). SVG propio, trazo negro grueso, mirando a la derecha.
import { add, r3, icono, rng, L as idioma } from "./arte.mjs";
const L = 'stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
const rueda = (id, cx, cy, r = 34) => `<g id="${id}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="#111827" stroke="#0a0a0a" stroke-width="5"/><circle cx="${cx}" cy="${cy}" r="${r * 0.45}" fill="#9ca3af"/><rect x="${cx - 3}" y="${cy - r * 0.42}" width="6" height="${r * 0.84}" fill="#4b5563"/><rect x="${cx - r * 0.42}" y="${cy - 3}" width="${r * 0.84}" height="6" fill="#4b5563"/></g>`;

/** Caseta de peaje con barrera (-barra, pivote 250 222) y cartel de precio. viewBox 0 0 760 420. */
export const peaje = (id, { x, y, w = 760, precio = "$5" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 760 420" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="40" y="20" width="240" height="60" rx="10" fill="#dc2626" ${L}/>
    <text x="160" y="66" text-anchor="middle" font-family="Anton" font-size="46" fill="#fff">${idioma("PEAJE", "TOLL")}</text>
    <rect x="60" y="80" width="200" height="330" fill="#e2e8f0" ${L}/>
    <rect x="90" y="110" width="140" height="110" rx="8" fill="#bae6fd" ${L}/>
    <rect id="${id}-precio" x="296" y="40" width="130" height="80" rx="14" fill="#facc15" ${L}/>
    <text x="361" y="98" text-anchor="middle" font-family="Anton" font-size="50" fill="#0a0a0a">${precio}</text>
    <rect x="236" y="200" width="30" height="210" fill="#475569" ${L}/>
    <g id="${id}-barra"><rect x="250" y="210" width="480" height="26" rx="12" fill="#fff" ${L}/>
      ${[0, 1, 2, 3, 4].map((k) => `<rect x="${290 + k * 90}" y="213" width="45" height="20" fill="#ef4444"/>`).join("")}</g>
    <circle cx="251" cy="223" r="16" fill="#0a0a0a"/>
  </svg>`;

/** Torre de control del puente (con ventana -luz). */
export const torre = (id, { x, y, w = 220, color = "#64748b" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 220 520" style="left:${x}px; top:${y}px; width:${w}px">
    <rect x="30" y="120" width="160" height="400" fill="${color}" ${L}/>
    <path d="M10 120 L110 30 L210 120 Z" fill="#b91c1c" ${L}/>
    <rect id="${id}-luz" x="60" y="160" width="100" height="80" rx="8" fill="#fde68a" ${L}/>
    <rect x="60" y="290" width="100" height="40" rx="6" fill="#334155" ${L}/><rect x="60" y="360" width="100" height="40" rx="6" fill="#334155" ${L}/>
  </svg>`;

/** Hoja del puente levadizo (calzada con barandilla). Gira desde un extremo. */
export const hojaPuente = (id, { x, y, w = 520, lado = "izq" } = {}) =>
  `<div class="w" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; height:70px; transform-origin:${lado === "izq" ? "0% 50%" : "100% 50%"}">
    <svg viewBox="0 0 520 70" style="width:100%; height:100%; overflow:visible"><rect x="0" y="20" width="520" height="44" fill="#475569" ${L}/>
    <path d="M10 42 L510 42" stroke="#facc15" stroke-width="5" stroke-dasharray="30 20"/>
    ${Array.from({ length: 11 }, (_, k) => `<rect x="${10 + k * 50}" y="-14" width="8" height="34" fill="#0a0a0a"/>`).join("")}<rect x="0" y="-18" width="520" height="8" fill="#0a0a0a"/></svg></div>`;

/** Barco alto (yate con mástil). viewBox 0 0 520 560; casco abajo (y≈470..560). */
export const velero = (id, { x, y, w = 420, color = "#f8fafc" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 520 560" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="252" y="20" width="14" height="440" fill="#78350f" ${L}/>
    <path d="M240 40 L240 430 L60 430 Z" fill="#fff" ${L}/><path d="M276 70 L276 430 L440 430 Z" fill="#fde68a" ${L}/>
    <path d="M10 450 L510 450 L460 540 L60 540 Z" fill="${color}" ${L}/><path d="M30 478 L490 478" stroke="#2563eb" stroke-width="12"/>
    <path d="M266 20 L320 34 L266 48 Z" fill="#ef4444" ${L}/>
  </svg>`;

/** Panel de mandos con botón (-bt) y palanca (-pal, pivote 300 200). viewBox 0 0 420 260. */
export const panel = (id, { x, y, w = 420 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 420 260" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <path d="M20 80 L400 80 L380 250 L40 250 Z" fill="#334155" ${L}/>
    <rect x="50" y="100" width="150" height="80" rx="10" fill="#0f172a" ${L}/><path d="M64 150 L94 120 L124 160 L154 124 L186 146" stroke="#22c55e" stroke-width="5" fill="none"/>
    <g id="${id}-bt"><ellipse cx="120" cy="220" rx="44" ry="16" fill="#7f1d1d" stroke="#0a0a0a" stroke-width="5"/><ellipse cx="120" cy="210" rx="40" ry="16" fill="#ef4444" stroke="#0a0a0a" stroke-width="5"/></g>
    <g id="${id}-pal"><rect x="294" y="80" width="14" height="120" rx="6" fill="#9ca3af" ${L}/><circle cx="301" cy="78" r="22" fill="#facc15" ${L}/></g>
    <rect x="270" y="196" width="62" height="30" rx="8" fill="#1f2937" ${L}/>
  </svg>`;

/** Autobús urbano. Partes: -puerta, -r1 (150,250) -r2 (720,250). viewBox 0 0 900 290. */
export const autobus = (id, { x, y, w = 900, color = "#f59e0b", linea = "12" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 900 290" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <path d="M20 250 L20 40 Q20 14 46 14 L840 14 Q880 14 884 54 L890 250 Z" fill="${color}" ${L}/>
    ${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${60 + k * 110}" y="44" width="90" height="90" rx="10" fill="#bae6fd" ${L}/>`).join("")}
    <rect x="740" y="44" width="130" height="110" rx="12" fill="#bae6fd" ${L}/>
    <g id="${id}-puerta"><rect x="760" y="160" width="0" height="0"/><rect x="672" y="44" width="60" height="196" rx="6" fill="#93c5fd" ${L}/><path d="M702 50 L702 236" stroke="#0a0a0a" stroke-width="5"/></g>
    <rect x="760" y="170" width="110" height="40" rx="6" fill="#0f172a" ${L}/><text x="815" y="202" text-anchor="middle" font-family="Anton" font-size="32" fill="#facc15">${linea}</text>
    <rect x="20" y="180" width="640" height="18" fill="rgba(0,0,0,.18)"/>
    ${rueda(`${id}-r1`, 150, 250, 40)}${rueda(`${id}-r2`, 720, 250, 40)}
  </svg>`;

/** Tren de pasajeros (locomotora + vagón). viewBox 0 0 1400 260. Ruedas -r1..-r4. */
export const tren = (id, { x, y, w = 1400, color = "#2563eb" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 1400 260" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="20" y="40" width="640" height="180" rx="20" fill="#e2e8f0" ${L}/>
    ${[0, 1, 2, 3, 4].map((k) => `<rect x="${50 + k * 120}" y="70" width="90" height="70" rx="10" fill="#bae6fd" ${L}/>`).join("")}
    <rect x="20" y="160" width="640" height="20" fill="${color}"/>
    <path d="M690 220 L690 40 L1200 40 Q1370 40 1385 220 Z" fill="#e2e8f0" ${L}/>
    <path d="M1200 52 Q1330 60 1350 150 L1210 150 Z" fill="#bae6fd" ${L}/>
    ${[0, 1, 2, 3].map((k) => `<rect x="${720 + k * 120}" y="70" width="90" height="70" rx="10" fill="#bae6fd" ${L}/>`).join("")}
    <rect x="690" y="160" width="690" height="20" fill="${color}"/>
    <rect x="660" y="120" width="30" height="40" fill="#334155"/>
    ${[110, 560, 790, 1250].map((cx, k) => rueda(`${id}-r${k + 1}`, cx, 226, 30)).join("")}
  </svg>`;

/** Ferry con coches en cubierta. viewBox 0 0 1100 420. */
export const ferry = (id, { x, y, w = 1100 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 1100 420" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="560" y="60" width="300" height="140" rx="16" fill="#f8fafc" ${L}/>
    ${[0, 1, 2, 3].map((k) => `<rect x="${585 + k * 66}" y="90" width="46" height="46" rx="8" fill="#bae6fd" ${L}/>`).join("")}
    <rect x="770" y="10" width="40" height="60" fill="#ef4444" ${L}/>
    <rect x="120" y="150" width="130" height="60" rx="14" fill="#ef4444" ${L}/><rect x="280" y="150" width="130" height="60" rx="14" fill="#22c55e" ${L}/><rect x="440" y="150" width="100" height="60" rx="14" fill="#a855f7" ${L}/>
    <path d="M20 210 L1080 210 L1000 330 L90 330 Z" fill="#1d4ed8" ${L}/>
    <path d="M60 250 L1040 250" stroke="#fff" stroke-width="12"/>
    <text x="560" y="310" text-anchor="middle" font-family="Anton" font-size="48" fill="#fff">FERRY</text>
  </svg>`;

/** Restaurante de comida rápida con ventanilla (-ven) y poste del autoservicio (-alt). viewBox 0 0 900 520. */
export const restaurante = (id, { x, y, w = 900 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 900 520" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="300" y="120" width="560" height="400" fill="#fef3c7" ${L}/>
    <path d="M280 120 L880 120 L860 50 L300 50 Z" fill="#dc2626" ${L}/>
    <path d="M300 120 ${Array.from({ length: 14 }, (_, k) => `Q${320 + k * 40} 160 ${340 + k * 40} 120`).join(" ")}" fill="#fff" stroke="#0a0a0a" stroke-width="5"/>
    <rect id="${id}-ven" x="320" y="250" width="150" height="130" rx="10" fill="#bae6fd" ${L}/>
    <rect x="540" y="220" width="280" height="300" rx="8" fill="#7c2d12" ${L}/>
    <g id="${id}-alt"><rect x="60" y="300" width="22" height="220" fill="#475569" ${L}/><rect x="20" y="200" width="110" height="140" rx="14" fill="#1f2937" ${L}/>
      <circle cx="75" cy="250" r="26" fill="#334155" stroke="#0a0a0a" stroke-width="4"/>${[0, 1, 2].map((k) => `<path d="M60 ${242 + k * 8} L90 ${242 + k * 8}" stroke="#94a3b8" stroke-width="3"/>`).join("")}
      <rect x="36" y="290" width="80" height="34" rx="6" fill="#facc15" ${L}/></g>
  </svg>`;

/** Excavadora. Partes: -brazo (pivote 300 150), -ante (pivote 560 60), -pala, -orugas. viewBox 0 0 820 420. */
export const excavadora = (id, { x, y, w = 820 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 820 420" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <g id="${id}-orugas"><rect x="40" y="320" width="400" height="90" rx="45" fill="#1f2937" ${L}/>${[0, 1, 2, 3, 4].map((k) => `<circle cx="${90 + k * 75}" cy="365" r="22" fill="#6b7280" stroke="#0a0a0a" stroke-width="4"/>`).join("")}</g>
    <rect x="60" y="200" width="360" height="120" rx="16" fill="#facc15" ${L}/>
    <rect x="230" y="110" width="150" height="120" rx="14" fill="#facc15" ${L}/><rect x="250" y="128" width="110" height="80" rx="8" fill="#bae6fd" ${L}/>
    <rect x="70" y="170" width="120" height="40" rx="8" fill="#ca8a04" ${L}/>
    <g id="${id}-brazo"><path d="M300 170 L560 50 L580 90 L330 210 Z" fill="#eab308" ${L}/>
      <g id="${id}-ante"><path d="M550 60 L590 60 L640 300 L610 308 Z" fill="#eab308" ${L}/>
        <g id="${id}-pala"><path d="M600 290 L700 300 Q720 360 660 390 L600 380 Z" fill="#a16207" ${L}/><path d="M612 386 L620 404 M636 388 L644 406 M660 388 L668 406" stroke="#0a0a0a" stroke-width="6"/></g></g>
      <circle cx="570" cy="70" r="14" fill="#0a0a0a"/></g>
    <circle cx="315" cy="190" r="16" fill="#0a0a0a"/>
  </svg>`;

/** Buldócer. Partes: -hoja (sube/baja), -orugas. viewBox 0 0 760 380. */
export const buldocer = (id, { x, y, w = 760 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 760 380" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="40" y="270" width="460" height="100" rx="50" fill="#1f2937" ${L}/>${[0, 1, 2, 3, 4, 5].map((k) => `<circle cx="${90 + k * 72}" cy="320" r="24" fill="#6b7280" stroke="#0a0a0a" stroke-width="4"/>`).join("")}
    <rect x="60" y="150" width="420" height="130" rx="14" fill="#f59e0b" ${L}/>
    <rect x="150" y="40" width="180" height="120" rx="14" fill="#f59e0b" ${L}/><rect x="170" y="60" width="140" height="80" rx="8" fill="#bae6fd" ${L}/>
    <rect x="80" y="100" width="20" height="60" fill="#0a0a0a"/>
    <g id="${id}-hoja"><path d="M480 220 L560 230" stroke="#0a0a0a" stroke-width="16"/><path d="M560 120 Q640 230 560 360 L610 362 Q690 240 610 118 Z" fill="#facc15" ${L}/></g>
  </svg>`;

/** Grúa torre. Partes: -carro (se mueve en x), -cable (rect, height), -gancho (sigue al cable). viewBox 0 0 1500 900 (pluma en y≈120). */
export const grua = (id, { x, y, w = 1500 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 1500 900" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="200" y="120" width="70" height="780" fill="#facc15" ${L}/>
    ${Array.from({ length: 13 }, (_, k) => `<path d="M206 ${140 + k * 58} L264 ${190 + k * 58}" stroke="#0a0a0a" stroke-width="5"/>`).join("")}
    <rect x="40" y="96" width="1440" height="44" fill="#facc15" ${L}/>
    ${Array.from({ length: 24 }, (_, k) => `<path d="M${60 + k * 58} 100 L${90 + k * 58} 136" stroke="#0a0a0a" stroke-width="4"/>`).join("")}
    <rect x="40" y="140" width="120" height="90" fill="#6b7280" ${L}/>
    <path d="M235 96 L235 20 L60 96 M235 20 L1400 96" stroke="#0a0a0a" stroke-width="5" fill="none"/>
    <rect x="270" y="150" width="90" height="70" rx="8" fill="#bae6fd" ${L}/>
    <g id="${id}-carro"><rect x="560" y="136" width="80" height="26" fill="#334155" ${L}/>
      <rect id="${id}-cable" x="596" y="160" width="8" height="300" fill="#0a0a0a"/>
      <g id="${id}-gancho"><path d="M576 460 L624 460 L616 490 Q636 520 610 540 Q586 548 580 524" fill="none" stroke="#0a0a0a" stroke-width="12" stroke-linecap="round"/><rect x="570" y="448" width="60" height="22" rx="6" fill="#ef4444" ${L}/></g></g>
  </svg>`;

/** Contenedor de carga. */
export const contenedor = (id, { x, y, w = 420, color = "#2563eb" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 420 180" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="6" y="20" width="408" height="154" fill="${color}" ${L}/>${Array.from({ length: 12 }, (_, k) => `<path d="M${36 + k * 31} 30 L${36 + k * 31} 164" stroke="rgba(0,0,0,.3)" stroke-width="8"/>`).join("")}
    <path d="M210 20 L210 -10 M100 20 L210 -10 L320 20" stroke="#0a0a0a" stroke-width="5" fill="none"/>
  </svg>`;

/** Cámara de seguridad en la pared (-cab, pivote 40 40; -led). */
export const camara = (id, { x, y, w = 260 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 260 160" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="0" y="10" width="40" height="70" rx="6" fill="#475569" ${L}/>
    <g id="${id}-cab"><path d="M40 40 L80 40" stroke="#0a0a0a" stroke-width="12"/>
      <rect x="70" y="10" width="160" height="70" rx="16" fill="#e2e8f0" ${L}/><rect x="210" y="22" width="40" height="46" rx="8" fill="#334155" ${L}/>
      <circle id="${id}-led" cx="100" cy="30" r="9" fill="#ef4444"/></g>
  </svg>`;

/** Código QR (patrón determinista con esquinas). */
export function qr(id, { x, y, d = 320, semilla = 5 } = {}) {
  const n = 21, c = d / n, r = rng(semilla); let cel = "";
  const esq = (i, j) => (i < 7 && j < 7) || (i < 7 && j >= n - 7) || (i >= n - 7 && j < 7);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!esq(i, j) && r() > 0.5) cel += `<rect x="${j * c}" y="${i * c}" width="${c + 0.5}" height="${c + 0.5}"/>`;
  const fin = (i, j) => `<rect x="${j * c}" y="${i * c}" width="${7 * c}" height="${7 * c}"/><rect x="${(j + 1) * c}" y="${(i + 1) * c}" width="${5 * c}" height="${5 * c}" fill="#fff"/><rect x="${(j + 2) * c}" y="${(i + 2) * c}" width="${3 * c}" height="${3 * c}"/>`;
  return `<svg class="obj" id="${id}" viewBox="-${c * 2} -${c * 2} ${d + c * 4} ${d + c * 4}" style="left:${x}px; top:${y}px; width:${d}px; overflow:visible">
    <rect x="-${c * 2}" y="-${c * 2}" width="${d + c * 4}" height="${d + c * 4}" rx="${c}" fill="#fff" stroke="#0a0a0a" stroke-width="8"/>
    <g fill="#0a0a0a">${cel}${fin(0, 0)}${fin(0, n - 7)}${fin(n - 7, 0)}</g></svg>`;
}

/** Motor visto desde arriba con piezas (-p1..-p5) que cambian de color al mejorar. viewBox 0 0 700 420. */
export const motor = (id, { x, y, w = 700 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 700 420" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="10" y="10" width="680" height="400" rx="30" fill="#1f2937" ${L}/>
    <rect id="${id}-p1" x="200" y="80" width="300" height="200" rx="20" fill="#6b7280" ${L}/>
    ${[0, 1, 2, 3].map((k) => `<rect x="${225 + k * 70}" y="100" width="44" height="160" rx="10" fill="#9ca3af" stroke="#0a0a0a" stroke-width="4"/>`).join("")}
    <circle id="${id}-p2" cx="110" cy="130" r="60" fill="#9ca3af" ${L}/><circle cx="110" cy="130" r="22" fill="#374151"/>
    <rect id="${id}-p3" x="540" y="60" width="110" height="140" rx="14" fill="#475569" ${L}/>
    <path id="${id}-p4" d="M200 320 Q350 380 500 320" stroke="#9ca3af" stroke-width="28" fill="none" stroke-linecap="round"/>
    <rect id="${id}-p5" x="540" y="250" width="120" height="120" rx="14" fill="#0f172a" ${L}/><path d="M560 300 L640 300 M600 270 L600 330" stroke="#ef4444" stroke-width="8"/>
    <path d="M110 190 L110 320 L200 320" stroke="#0a0a0a" stroke-width="10" fill="none"/>
  </svg>`;

/** Buceador (el muñeco del canal con gafas, tubo y botella): usar sobre T.pj con estos añadidos. */
export const equipoBuceo = (id) =>
  `<g id="${id}"><rect x="150" y="180" width="40" height="120" rx="18" fill="#facc15" stroke="#0a0a0a" stroke-width="5"/>
    <rect x="70" y="92" width="80" height="40" rx="18" fill="#22d3ee" fill-opacity=".55" stroke="#0a0a0a" stroke-width="6"/>
    <path d="M150 112 L176 112 L176 160" stroke="#0a0a0a" stroke-width="8" fill="none"/></g>`;

/** Gira las ruedas de un SVG con ruedas -rN en centros dados. */
export function girarRuedas(id, ruedas, t0, t1, vueltas = 4) {
  ruedas.forEach(([rid, cx, cy]) => add(`tl.fromTo("#${id}-${rid}", {rotation:0}, {rotation:${360 * vueltas}, svgOrigin:"${cx} ${cy}", duration:${r3(Math.max(0.2, t1 - t0))}, ease:"none", immediateRender:false}, ${r3(t0)});`));
}

export const CSS = `
.billete { position:absolute; display:flex; align-items:center; gap:12px; padding:10px 26px; border-radius:20px; background:#22c55e; border:7px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:64px; -webkit-text-stroke:6px #0a0a0a; paint-order:stroke fill; opacity:0; box-shadow:0 8px 0 rgba(0,0,0,.3); }
.parada { position:absolute; width:380px; padding:18px; border-radius:22px; background:#1e3a8a; border:8px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; box-shadow:0 10px 0 rgba(0,0,0,.3); }
.parada h4 { margin:0; font-weight:400; font-size:44px; display:flex; align-items:center; gap:10px; }
.parada .hora { margin:10px 0; padding:8px 14px; border-radius:12px; background:#0f172a; color:#facc15; font-size:52px; text-align:center; }
.parada .ruta { display:flex; align-items:center; gap:8px; font-size:30px; margin-top:8px; opacity:0; }
.parada .ruta i { width:46px; height:34px; border-radius:8px; border:4px solid #0a0a0a; font-style:normal; text-align:center; line-height:28px; font-size:28px; }
.pantalla { position:absolute; border-radius:20px; background:#0f172a; border:10px solid #0a0a0a; overflow:hidden; box-shadow:0 12px 0 rgba(0,0,0,.35); }
.rec { position:absolute; display:flex; align-items:center; gap:10px; padding:6px 18px; border-radius:30px; background:#dc2626; color:#fff; font-family:"Anton", sans-serif; font-size:44px; border:6px solid #0a0a0a; opacity:0; }
.ico-c { position:absolute; display:flex; align-items:center; gap:6px; padding:16px 22px; border-radius:26px; background:#fff; border:8px solid #0a0a0a; opacity:0; box-shadow:0 8px 0 rgba(0,0,0,.3); }
.boton-c { position:absolute; display:flex; flex-direction:column; align-items:center; gap:6px; width:190px; padding:16px 0; border-radius:24px; background:#1f2937; border:7px solid #0a0a0a; color:#fff; font-family:"Anton", sans-serif; font-size:30px; opacity:0; }
.agua-cueva { position:absolute; inset:0; background:radial-gradient(ellipse at 50% 30%, #0e7490, #082f49 60%, #020617); }
.burbuja { position:absolute; border-radius:50%; border:4px solid rgba(255,255,255,.7); opacity:0; }
.cuerda { position:absolute; height:8px; background:repeating-linear-gradient(90deg,#facc15 0 26px,#ca8a04 26px 40px); border:3px solid #0a0a0a; border-radius:6px; }
`;
