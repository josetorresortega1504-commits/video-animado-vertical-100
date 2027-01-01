// Motor de dibujo «toon»: contorno de tinta, sombra plana y radiografía. Todo es función del tiempo t (determinista).
const TINTA = "#1a1420";
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mez = (a, b, k) => a + (b - a) * k;
const suave = (k) => k * k * (3 - 2 * k);
const tr = (t, a, b) => suave(cl((t - a) / (b - a)));           // 0→1 suave entre a y b
const rebote = (t, a, d = 0.35) => { const k = cl((t - a) / d); return k <= 0 ? 0 : k >= 1 ? 1 : 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2; };
const pulso = (t, a, d) => (t < a || t > a + d ? 0 : Math.sin(((t - a) / d) * Math.PI));
const azar = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const color = (a, b, k) => { const h = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)); const A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(mez(v, B[i], cl(k))).toString(16).padStart(2, "0")).join(""); };
let _id = 0;
// forma con sombra plana: la base es el color oscuro y encima va la misma forma desplazada, recortada
const toon = (d, luz, sombra, { dx = 34, dy = -14, w = 8, tinta = TINTA, dentro = "" } = {}) => { const c = "c" + _id++; return `<clipPath id="${c}"><path d="${d}"/></clipPath><g clip-path="url(#${c})"><path d="${d}" fill="${sombra}"/><path d="${d}" fill="${luz}" transform="translate(${dx} ${dy})"/>${dentro}</g><path d="${d}" fill="none" stroke="${tinta}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`; };
const g = (tf, s, extra = "") => `<g transform="${tf}" ${extra}>${s}</g>`;
const linea = (d, c = TINTA, w = 7, extra = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const circ = (x, y, r, f, extra = "") => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}" fill="${f}" ${extra}/>`;
const rect = (x, y, w, h, f, r = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
const TT = `stroke="${TINTA}" stroke-width="7" stroke-linejoin="round"`;
// tubo (brazo, conducto): contorno, sombra y luz
const tubo = (d, w, luz, sombra, tinta = TINTA, b = 8) => linea(d, tinta, w + 2 * b) + linea(d, sombra, w) + g(`translate(${-w * 0.1} ${-w * 0.12})`, linea(d, luz, w * 0.7));
const texto = (s, x, y, px, f = "#fff", { borde = TINTA, w = px * 0.2, rot = 0, esc = 1, extra = "" } = {}) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${esc})"><text text-anchor="middle" font-family="Mont" font-weight="900" font-size="${px}" fill="${f}" stroke="${borde}" stroke-width="${w}" stroke-linejoin="round" paint-order="stroke" ${extra}>${s}</text></g>`;
const estallido = (x, y, r, f, n = 12, giro = 0) => { let d = ""; for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * 2 * Math.PI + giro, R = i % 2 ? r * 0.55 : r * (0.85 + 0.3 * azar(i)); d += (i ? "L" : "M") + (x + Math.cos(a) * R).toFixed(1) + " " + (y + Math.sin(a) * R).toFixed(1); } return `<path d="${d}Z" fill="${f}" ${TT}/>`; };
const burbuja = (x, y, r) => circ(x, y, r, "rgba(190,240,255,.55)", `stroke="#e9fbff" stroke-width="5"`) + circ(x - r * 0.35, y - r * 0.35, r * 0.22, "#fff");
// cámara: punto del mundo (x, y) al centro de la pantalla, con zoom z y giro
const camara = ({ x, y, z = 1, rot = 0 }, s) => `<g transform="translate(540 960) scale(${z}) rotate(${rot}) translate(${-x} ${-y})">${s}</g>`;
const clave = (t, ks) => { if (t <= ks[0].t) return ks[0]; for (let i = 1; i < ks.length; i++) if (t < ks[i].t) { const a = ks[i - 1], b = ks[i], k = suave((t - a.t) / (b.t - a.t)), r = {}; for (const q of ["x", "y", "z", "rot"]) r[q] = mez(a[q] ?? (q === "z" ? 1 : 0), b[q] ?? (q === "z" ? 1 : 0), k); return r; } return ks[ks.length - 1]; };
// punto a lo largo de una polilínea suavizada
const enRuta = (ps, k) => { k = cl(k) * (ps.length - 1); const i = Math.min(ps.length - 2, Math.floor(k)), f = k - i, p = (j) => ps[cl(j, 0, ps.length - 1)]; const cr = (a, b, c, d) => 0.5 * (2 * b + (c - a) * f + (2 * a - 5 * b + 4 * c - d) * f * f + (3 * b - a - 3 * c + d) * f ** 3); return [0, 1].map((q) => cr(p(i - 1)[q], p(i)[q], p(i + 1)[q], p(i + 2)[q])); };

// subtítulos: 2-3 palabras, blanco con borde, palabra clave en color
function trozos(frases, claves) {
  const out = []; for (const f of frases) { let a = []; const cierra = () => { if (a.length) out.push({ ini: a[0].ini, fin: a[a.length - 1].fin, ws: a }); a = []; };
    for (const w of f.palabras) { if (a.length && (a.map((x) => x.w).join(" ") + " " + w.w).length > 15) cierra(); a.push(w); if (/[,.?!]$/.test(w.w)) cierra(); } cierra(); }
  out.forEach((c, i) => (c.hasta = i + 1 < out.length ? out[i + 1].ini : c.fin + 0.3)); return out;
}
function subtitulo(t, tz, claves) {
  const c = tz.find((c) => t >= c.ini && t < c.hasta); if (!c) return "";
  const k = 0.82 + 0.18 * rebote(t, c.ini - 0.03, 0.16);
  const sp = c.ws.map((w) => { const col = claves[w.w.toLowerCase().replace(/[^a-z]/g, "")]; return `<tspan fill="${col || "#fff"}">${w.w.replace(/\.$/, "")}</tspan>`; }).join(" ");
  return texto(sp, 540, 330, 84, "#fff", { esc: k, w: 20 });
}
