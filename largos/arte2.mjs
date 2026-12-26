// Piezas extra para el largo 02 (personajes y animales): animales, comida, interiores, gimnasio, móvil.
// Todo SVG propio, mirando a la derecha. Usa el mismo estilo de trazo negro grueso que arte.mjs.
import { T, add, r3, icono } from "./arte.mjs";
const L = 'stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';

/** Perro de perfil. Partes: -cola (pivote 62 92), -boca (mandíbula, pivote 262 86), -pd/-pt (patas delanteras/traseras),
 *  -cuerpo. viewBox 0 0 320 220; collar en (228,96). */
export const perro = (id, { x, y, w = 300, color = "#d97706", mancha = "#92400e", espejo = false } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 320 220" style="left:${x}px; top:${y}px; width:${w}px;${espejo ? " transform:scaleX(-1)" : ""}">
    <ellipse cx="160" cy="206" rx="120" ry="10" fill="rgba(0,0,0,.3)"/>
    <g id="${id}-cola"><path d="M70 96 Q30 70 36 30" fill="none" stroke="#0a0a0a" stroke-width="22" stroke-linecap="round"/><path d="M70 96 Q30 70 36 30" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/></g>
    <g id="${id}-pt"><rect x="76" y="130" width="28" height="74" rx="12" fill="${color}" ${L}/><rect x="110" y="130" width="28" height="74" rx="12" fill="${mancha}" ${L}/></g>
    <g id="${id}-pd"><rect x="190" y="130" width="28" height="74" rx="12" fill="${mancha}" ${L}/><rect x="222" y="130" width="28" height="74" rx="12" fill="${color}" ${L}/></g>
    <g id="${id}-cuerpo">
      <ellipse cx="160" cy="124" rx="100" ry="46" fill="${color}" ${L}/>
      <ellipse cx="120" cy="112" rx="34" ry="20" fill="${mancha}" opacity=".8"/>
      <rect x="216" y="86" width="24" height="18" rx="4" fill="#ef4444" ${L}/>
      <g id="${id}-cab">
        <circle cx="250" cy="70" r="44" fill="${color}" ${L}/>
        <path d="M218 44 Q200 60 208 104 Q226 96 232 54 Z" fill="${mancha}" ${L}/>
        <path d="M268 74 Q306 70 306 88 Q300 100 270 98 Z" fill="${color}" ${L}/>
        <g id="${id}-boca"><path d="M270 98 Q296 104 300 98 L298 112 Q282 116 266 104 Z" fill="${mancha}" ${L}/></g>
        <circle cx="304" cy="84" r="8" fill="#0a0a0a"/>
        <circle cx="262" cy="58" r="8" fill="#0a0a0a"/><circle cx="264.5" cy="55.5" r="2.5" fill="#fff"/>
        <path id="${id}-ceja" d="M250 44 L274 50" stroke="#0a0a0a" stroke-width="6" stroke-linecap="round" opacity="0"/>
      </g>
    </g>
  </svg>`;

/** Gato sentado de perfil. Partes: -cola (pivote 60 170), -cab (pivote 190 110), -ojos. viewBox 0 0 260 260. */
export const gato = (id, { x, y, w = 220, color = "#94a3b8", raya = "#475569" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 260 260" style="left:${x}px; top:${y}px; width:${w}px">
    <ellipse cx="130" cy="246" rx="96" ry="9" fill="rgba(0,0,0,.3)"/>
    <g id="${id}-cola"><path d="M70 220 Q10 210 20 150 Q26 120 50 116" fill="none" stroke="#0a0a0a" stroke-width="22" stroke-linecap="round"/><path d="M70 220 Q10 210 20 150 Q26 120 50 116" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"/></g>
    <path d="M60 240 Q50 150 120 130 Q170 120 180 170 L184 240 Z" fill="${color}" ${L}/>
    <path d="M90 160 Q110 150 130 162 M84 190 Q108 178 132 192" stroke="${raya}" stroke-width="8" fill="none" stroke-linecap="round"/>
    <rect x="150" y="190" width="24" height="54" rx="10" fill="${color}" ${L}/><rect x="120" y="196" width="24" height="48" rx="10" fill="${color}" ${L}/>
    <g id="${id}-cab">
      <path d="M150 70 L156 20 L184 54 Z M206 54 L232 20 L236 72 Z" fill="${color}" ${L}/>
      <circle cx="194" cy="96" r="54" fill="${color}" ${L}/>
      <g id="${id}-ojos"><ellipse cx="176" cy="88" rx="9" ry="12" fill="#0a0a0a"/><ellipse cx="216" cy="88" rx="9" ry="12" fill="#0a0a0a"/>
        <circle cx="179" cy="84" r="3" fill="#fff"/><circle cx="219" cy="84" r="3" fill="#fff"/></g>
      <path d="M190 108 L198 108 L194 114 Z" fill="#f472b6" stroke="#0a0a0a" stroke-width="3"/>
      <path d="M184 120 Q194 128 194 116 Q194 128 204 120" stroke="#0a0a0a" stroke-width="4" fill="none" stroke-linecap="round"/>
      <path d="M150 108 L120 102 M150 116 L120 120 M238 108 L266 102 M238 116 L266 120" stroke="#0a0a0a" stroke-width="3"/>
    </g>
  </svg>`;

/** Cerdito de perfil. Partes: -pd -pt (patas). viewBox 0 0 260 180. */
export const cerdo = (id, { x, y, w = 220 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 260 180" style="left:${x}px; top:${y}px; width:${w}px">
    <ellipse cx="130" cy="170" rx="96" ry="8" fill="rgba(0,0,0,.3)"/>
    <path d="M36 92 Q14 86 22 70 Q30 62 34 74" fill="none" stroke="#0a0a0a" stroke-width="6" stroke-linecap="round"/>
    <g id="${id}-pt"><rect x="58" y="118" width="24" height="48" rx="10" fill="#f9a8d4" ${L}/></g>
    <g id="${id}-pd"><rect x="166" y="118" width="24" height="48" rx="10" fill="#f9a8d4" ${L}/></g>
    <ellipse cx="120" cy="100" rx="90" ry="52" fill="#f9a8d4" ${L}/>
    <path d="M168 52 L176 26 L196 50 Z" fill="#f472b6" ${L}/>
    <circle cx="196" cy="86" r="42" fill="#f9a8d4" ${L}/>
    <ellipse cx="236" cy="94" rx="18" ry="22" fill="#f472b6" ${L}/><circle cx="232" cy="88" r="4" fill="#0a0a0a"/><circle cx="240" cy="100" r="4" fill="#0a0a0a"/>
    <g id="${id}-ojo"><circle cx="208" cy="70" r="7" fill="#0a0a0a"/></g>
  </svg>`;

/** Gallina con jersey. Partes: -cab (pivote 170 70), -pi -pd (patas). Punto de la correa en (150,104). viewBox 0 0 240 240. */
export const gallina = (id, { x, y, w = 200, jersey = "#3b82f6" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 240 240" style="left:${x}px; top:${y}px; width:${w}px">
    <ellipse cx="120" cy="230" rx="70" ry="8" fill="rgba(0,0,0,.3)"/>
    <g id="${id}-pi"><path d="M100 180 L96 224 M96 224 L82 228 M96 224 L108 228" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" fill="none"/></g>
    <g id="${id}-pd"><path d="M136 180 L140 224 M140 224 L126 228 M140 224 L152 228" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" fill="none"/></g>
    <path d="M40 120 Q20 70 60 80 Q50 100 70 110 Z" fill="#fff" ${L}/>
    <ellipse cx="116" cy="140" rx="74" ry="56" fill="#fff" ${L}/>
    <path d="M52 132 Q60 96 116 92 Q172 96 184 132 Q182 176 116 190 Q54 178 52 132 Z" fill="${jersey}" ${L}/>
    <path d="M60 150 L176 150 M66 168 L168 168" stroke="#fff" stroke-width="7" stroke-dasharray="14 10"/>
    <g id="${id}-cab">
      <circle cx="170" cy="70" r="34" fill="#fff" ${L}/>
      <path d="M150 40 Q156 18 168 34 Q176 14 184 36 Q196 24 192 46 Z" fill="#ef4444" ${L}/>
      <path d="M200 66 L224 74 L200 84 Z" fill="#f59e0b" ${L}/>
      <path d="M196 88 Q204 104 192 106 Q186 96 192 88 Z" fill="#ef4444" stroke="#0a0a0a" stroke-width="4"/>
      <circle cx="182" cy="62" r="6" fill="#0a0a0a"/><circle cx="184" cy="60" r="2" fill="#fff"/>
    </g>
  </svg>`;

/** Porción de pizza con mordiscos: -k0..-k3 trozos que se van comiendo desde la punta. viewBox 0 0 200 200. */
export const pizza = (id, { x, y, w = 150 } = {}) => {
  const tri = (k) => { const a = 20 + k * 40, b = a + 40, xa = 100 - (a / 180) * 80, xb = 100 - (b / 180) * 80;
    return `<path id="${id}-k${3 - k}" d="M${xa} ${a} L${200 - xa} ${a} L${200 - xb} ${b} L${xb} ${b} Z" fill="#fcd34d" stroke="#0a0a0a" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="${100 - 12 + k * 6}" cy="${a + 20}" r="8" fill="#dc2626" stroke="#0a0a0a" stroke-width="3" id="${id}-q${3 - k}"/>`; };
  return `<svg class="obj" id="${id}" viewBox="0 0 200 200" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    ${[0, 1, 2, 3].map(tri).join("")}
    <rect x="12" y="176" width="176" height="20" rx="10" fill="#b45309" stroke="#0a0a0a" stroke-width="5"/>
  </svg>`;
};
/** Perrito caliente. */
export const hotdog = (id, { x, y, w = 170 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 200 90" style="left:${x}px; top:${y}px; width:${w}px">
    <rect x="10" y="30" width="180" height="40" rx="20" fill="#f59e0b" ${L}/><rect x="4" y="34" width="192" height="24" rx="12" fill="#b91c1c" ${L}/>
    <path d="M24 44 Q40 34 56 44 T88 44 T120 44 T152 44 T178 44" stroke="#facc15" stroke-width="6" fill="none"/>
  </svg>`;
/** Lata de refresco. */
export const lata = (id, { x, y, w = 70, color = "#ef4444" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 70 120" style="left:${x}px; top:${y}px; width:${w}px">
    <rect x="6" y="8" width="58" height="106" rx="10" fill="${color}" ${L}/><rect x="6" y="46" width="58" height="26" fill="#fff" opacity=".85"/><rect x="14" y="2" width="42" height="10" rx="4" fill="#cbd5e1" ${L}/>
  </svg>`;
/** Papelera. */
export const papelera = (id, { x, y, w = 140 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 140 180" style="left:${x}px; top:${y}px; width:${w}px">
    <path d="M14 30 L126 30 L114 176 L26 176 Z" fill="#475569" ${L}/><rect x="4" y="16" width="132" height="22" rx="8" fill="#334155" ${L}/>
    <path d="M50 60 L54 150 M70 60 L70 150 M90 60 L86 150" stroke="#1e293b" stroke-width="6"/>
  </svg>`;
/** Golosina de mascota (hueso/galleta). */
export const golosina = (id, { x, y, w = 70 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 100 50" style="left:${x}px; top:${y}px; width:${w}px">
    <path d="M18 10 Q4 4 4 18 Q4 26 14 25 Q4 26 4 34 Q4 46 18 40 L82 40 Q96 46 96 34 Q96 26 86 25 Q96 26 96 18 Q96 4 82 10 Z" fill="#fde68a" ${L}/>
  </svg>`;
/** Cargador de pistola con balas visibles (-balas) o vacío. */
export const cargador = (id, { x, y, w = 70, lleno = true } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 60 140" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <path d="M10 4 L50 4 L54 126 Q54 136 44 136 L16 136 Q6 136 6 126 Z" fill="#334155" ${L}/>
    <rect x="18" y="20" width="24" height="96" rx="6" fill="#0f172a"/>
    <g id="${id}-balas" opacity="${lleno ? 1 : 0}">${[0, 1, 2, 3, 4].map((k) => `<rect x="20" y="${24 + k * 18}" width="20" height="14" rx="7" fill="#fbbf24" stroke="#0a0a0a" stroke-width="2"/>`).join("")}</g>
  </svg>`;
/** Pistola táser (cartoon, amarilla). */
export const taser = (id, { x, y, w = 200 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 200 120" style="left:${x}px; top:${y}px; width:${w}px">
    <path d="M10 20 L170 20 Q190 20 190 40 L190 56 L80 56 L70 110 L30 110 L36 56 L10 56 Z" fill="#facc15" ${L}/>
    <rect x="150" y="28" width="30" height="20" rx="4" fill="#0a0a0a"/>
  </svg>`;
/** Rayo eléctrico (para la descarga). */
export const rayo = (id, { x, y, w = 120, rot = 0 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 120 120" style="left:${x}px; top:${y}px; width:${w}px; opacity:0; transform:rotate(${rot}deg)">
    <path d="M70 0 L20 66 L56 66 L40 120 L102 44 L64 44 L84 0 Z" fill="#fde047" stroke="#0a0a0a" stroke-width="6" stroke-linejoin="round"/>
  </svg>`;
/** Barra de pesas: discos según el peso. -barra. */
export const pesas = (id, { x, y, w = 520, discos = 3, color = "#ef4444" } = {}) => {
  const d = (cx, k) => `<rect x="${cx - 12}" y="${40 - 10 * (3 - k)}" width="22" height="${80 + 20 * (3 - k)}" rx="6" fill="${color}" ${L}/>`;
  let iz = "", de = "";
  for (let k = 0; k < discos; k++) { iz += d(70 + k * 26, k); de += d(450 - k * 26, k); }
  return `<svg class="obj" id="${id}" viewBox="0 0 520 160" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="6" y="72" width="508" height="16" rx="8" fill="#9ca3af" ${L}/>${iz}${de}</svg>`;
};
/** Sofá. */
export const sofa = (id, { x, y, w = 520, color = "#0ea5e9" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 520 240" style="left:${x}px; top:${y}px; width:${w}px">
    <rect x="40" y="20" width="440" height="130" rx="30" fill="${color}" ${L}/><rect x="10" y="90" width="80" height="130" rx="26" fill="${color}" ${L}/>
    <rect x="430" y="90" width="80" height="130" rx="26" fill="${color}" ${L}/><rect x="80" y="130" width="360" height="70" rx="18" fill="${color}" ${L}/>
    <rect x="70" y="210" width="20" height="26" fill="#0a0a0a"/><rect x="430" y="210" width="20" height="26" fill="#0a0a0a"/>
  </svg>`;
/** Silla de jardín de frente (para sentarse frente al agua). */
export const tumbona = (id, { x, y, w = 260, color = "#f97316" } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 260 200" style="left:${x}px; top:${y}px; width:${w}px">
    <path d="M30 40 L230 40 L230 120 L30 120 Z" fill="${color}" ${L}/><path d="M30 70 L230 70 M30 96 L230 96" stroke="#fff" stroke-width="8"/>
    <path d="M40 120 L30 196 M220 120 L230 196" stroke="#0a0a0a" stroke-width="10" stroke-linecap="round"/>
  </svg>`;
/** Estrella de «se busca». */
export const estrella = (id, { x, y, d = 110 } = {}) =>
  `<div id="${id}" style="position:absolute; left:${x}px; top:${y}px; opacity:0">${icono("star", { size: d, color: "#0a0a0a", stroke: 2.4 }).replace("<svg", '<svg style="fill:#facc15"')}</div>`;
/** Bocadillo de diálogo (texto corto). Oculto al inicio. */
export const bocadillo = (id, texto, { x, y, w = 420, size = 44, color = "#fff", cola = "izq" } = {}) =>
  `<div class="boc" id="${id}" style="left:${x}px; top:${y}px; width:${w}px; font-size:${size}px; background:${color}"><span>${texto}</span><i class="boc-${cola}" style="border-top-color:${color}"></i></div>`;
/** Interrogación / exclamación / corazón flotando sobre una cabeza. */
export const signo = (id, ic, { x, y, size = 90, color = "#facc15" } = {}) =>
  `<div class="signo" id="${id}" style="left:${x}px; top:${y}px">${icono(ic, { size, color, stroke: 3 })}</div>`;

/** Mueve las patas de un animal (trote) entre t0 y t1. */
export function trotar(id, t0, t1, { per = 0.16, ang = 14, piv = ["90 130", "236 130"] } = {}) {
  const n = Math.max(2, Math.round((t1 - t0) / per));
  add(`tl.fromTo("#${id}-pt", {rotation:${-ang}, svgOrigin:"${piv[0]}"}, {rotation:${ang}, svgOrigin:"${piv[0]}", duration:${per}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.fromTo("#${id}-pd", {rotation:${ang}, svgOrigin:"${piv[1]}"}, {rotation:${-ang}, svgOrigin:"${piv[1]}", duration:${per}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.to(["#${id}-pt","#${id}-pd"], {rotation:0, duration:0.1}, ${r3(t0 + n * per)});`);
}
/** Mueve la cola (contento) entre t0 y t1. */
export function menearCola(id, t0, t1, { piv = "70 96", ang = 22, per = 0.14 } = {}) {
  const n = Math.max(2, Math.round((t1 - t0) / per));
  add(`tl.fromTo("#${id}-cola", {rotation:${-ang}, svgOrigin:"${piv}"}, {rotation:${ang}, svgOrigin:"${piv}", duration:${per}, ease:"sine.inOut", yoyo:true, repeat:${n - 1}, immediateRender:false}, ${r3(t0)});`);
  add(`tl.to("#${id}-cola", {rotation:0, duration:0.1}, ${r3(t0 + n * per)});`);
}
/** Ladrido: abre y cierra la boca del perro n veces. */
export function ladrar(id, t, veces = 3) {
  add(`tl.to("#${id}-boca", {rotation:24, svgOrigin:"270 98", duration:0.09, yoyo:true, repeat:${veces * 2 - 1}}, ${r3(t)});`);
  for (let k = 0; k < veces; k++) T.sfx("pop", t + k * 0.18);
}
/** Muestra un bocadillo y lo esconde. */
export function decir(id, t0, t1) {
  add(`tl.fromTo("#${id}", {opacity:0, scale:0.5}, {opacity:1, scale:1, duration:0.25, ease:"back.out(2.4)", immediateRender:false}, ${r3(t0)});`);
  add(`tl.to("#${id}", {opacity:0, scale:0.8, duration:0.2}, ${r3(t1 - 0.2)});`);
  T.sfx("pop", t0);
}

export const CSS = `
.boc { position:absolute; opacity:0; padding:18px 28px; border:7px solid #0a0a0a; border-radius:34px; color:#0a0a0a; text-align:center;
  font-family:"Anton", sans-serif; line-height:1.05; text-transform:uppercase; transform-origin:20% 100%; box-shadow:0 8px 0 rgba(0,0,0,.25); z-index:6; }
.boc i { position:absolute; bottom:-40px; filter:drop-shadow(0 6px 0 #0a0a0a); width:0; height:0; border-left:20px solid transparent; border-right:20px solid transparent; border-top:34px solid #fff; }
.boc i.boc-izq { left:40px; } .boc i.boc-der { right:40px; }
.signo { position:absolute; opacity:0; filter:drop-shadow(0 6px 0 #0a0a0a); z-index:6; }
.pared { position:absolute; left:0; right:0; top:0; height:760px; }
.ventana-c { position:absolute; border:10px solid #0a0a0a; background:linear-gradient(180deg,#7dd3fc,#e0f2fe); }
.ventana-c::before { content:""; position:absolute; left:50%; top:0; bottom:0; width:10px; margin-left:-5px; background:#0a0a0a; }
.w { position:absolute; }
.correa { position:absolute; height:6px; background:#0a0a0a; transform-origin:0 50%; border-radius:3px; }
`;
/** Persona desmayada en horizontal (gris, ojos en X) para llevarla al hombro. viewBox 0 0 300 110. */
export const cuerpo = (id, { x, y, w = 300 } = {}) =>
  `<svg class="obj" id="${id}" viewBox="0 0 300 110" style="left:${x}px; top:${y}px; width:${w}px; overflow:visible">
    <rect x="20" y="62" width="110" height="24" rx="12" fill="#64748b" ${L}/><rect x="20" y="30" width="110" height="24" rx="12" fill="#64748b" ${L}/>
    <rect x="110" y="22" width="120" height="72" rx="26" fill="#94a3b8" ${L}/>
    <rect x="160" y="84" width="24" height="26" rx="10" fill="#94a3b8" ${L}/>
    <circle cx="262" cy="58" r="34" fill="#e2e8f0" ${L}/>
    <path d="M250 46 l12 12 m0 -12 l-12 12 M270 46 l12 12 m0 -12 l-12 12" stroke="#0a0a0a" stroke-width="4"/>
  </svg>`;
