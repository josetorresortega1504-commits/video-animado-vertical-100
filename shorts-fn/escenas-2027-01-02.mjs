// Short del 2-ene-2027. Uso: node shorts-fn/escenas-2027-01-02.mjs
// Ilustraciones verticales propias en <carpeta>/img (Z-Image-Turbo en local).
// Ojo: no usar ids b0, b1, b2 (son las bocas de la mascota en motor.mjs).
import { short, svg, Y, N, R, G, GR } from "./motor.mjs";
const reloj = svg(190, 190, `<circle cx="95" cy="95" r="82" fill="#fff" stroke="${N}" stroke-width="12"/><path d="M95 95V38M95 95V52" stroke="${N}" stroke-width="13" stroke-linecap="round"/><circle cx="95" cy="95" r="10" fill="${R}"/>`);
const cora = (w) => svg(w, w * .9, `<path transform="scale(${w / 200})" d="M100 168C20 110 14 62 40 36c22-20 48-10 60 14 12-24 38-34 60-14 26 26 20 74-60 132z" fill="${R}" stroke="${N}" stroke-width="12" stroke-linejoin="round"/>`);
const paso = (n, t) => `<div class="fila" style="gap:26px"><div style="background:${Y};color:${N};border:7px solid ${N};border-radius:50%;width:130px;height:130px;line-height:112px;font-size:86px;flex:none">${n}</div><div class="g">${t}</div></div>`;
const barra = (id, cab) => `<div class="p" style="color:#fff;font-size:58px">${cab}</div><div style="position:relative;height:96px;border:8px solid ${N};border-radius:24px;background:#020617;overflow:hidden;margin-top:12px"><i id="${id}" style="position:absolute;inset:0;background:${GR};transform-origin:0 50%"></i></div>`;
const T = {
  "10-satan": (a) => {
    const { S, P } = a, I = (n) => `s${n}.jpg`;
    const d = P(0, "devil");
    a.plano(I(1), 0, d - .1, [.5, .75, 1.7], [.5, .6, 1.25]); a.k(.02, "subida");
    a.titulo(.05, d - .1, "GTA 6", "goes to hell", { efecto: "arriba", sonido: null });
    a.plano(I(5), d - .1, S(1), [.5, .45, 1.5], [.5, .45, 1.05]); a.destello(d - .1, "#f97316"); a.temblor(d - .1, 14, 26); a.k(d - .1, "impacto");
    a.plano(I(2), S(1), S(2), [.5, .3, 1.35], [.5, .45, 1.1]);
    a.tarjeta(S(1) + .1, P(1, "alone") - .2, `<div class="fila">${reloj}<div><div class="p">PORT GELLHORN</div><div class="g">MIDNIGHT</div></div></div>`, { efecto: "lado", sonido: "golpe-suave" });
    a.tarjeta(P(1, "alone") - .15, S(2), `<div style="display:inline-block;background:${R};color:#fff;border:9px solid ${N};border-radius:26px;padding:6px 60px;transform:rotate(-4deg);font-size:150px;line-height:1.3">GO ALONE</div>`, { clase: "", efecto: "giro", sonido: "golpe" });
    a.plano(I(2), S(2), S(4), [.5, .55, 1.15], [.5, .58, 1.65]);
    a.tarjeta(S(2) + .15, P(3, "rock") - .15, paso(1, "FIND THE GARAGE"), { efecto: "pop" });
    a.tarjeta(P(3, "rock") - .1, S(4), `<div class="t1 am" style="font-size:200px;transform:rotate(-6deg)">ROCK ON!</div>`, { clase: "", efecto: "giro", sonido: "golpe" }); a.temblor(P(3, "rock"), 12, 18);
    const st = P(4, "stare");
    a.plano(I(3), S(4), st, [.5, .5, 1], [.5, .45, 1.2]); a.plano(I(3), st, S(5), [.5, .42, 1.3], [.5, .36, 2.3]);
    a.tarjeta(st - .1, S(5) - .05, paso(2, "STARE AT THE FIRE"), { efecto: "arriba", sonido: "notificacion" }); a.k(S(5) - 1, "subida");
    a.plano(I(4), S(5), S(6), [.5, .5, 1.55], [.5, .5, 1.02]); a.destello(S(5), "#fff7ed"); a.temblor(S(5), 16, 28); a.k(S(5), "impacto");
    a.tarjeta(S(5) + .1, S(6), `<div class="t1" style="font-size:190px;color:${R}">WELCOME</div><div class="t1 am" style="font-size:190px">TO HELL</div>`, { clase: "", top: 280, efecto: "pop", sonido: null });
    const no = P(6, "red");
    a.plano(I(1), S(6), S(7), [.5, .5, 1.05], [.5, .4, 1.4]);
    a.tarjeta(S(6) + .2, S(7), barra("vida1", "THE DEVIL") + `<div class="g" id="nd" style="margin-top:22px">NO DAMAGE!</div>`, { efecto: "arriba", sonido: "golpe-suave" }); a.sale("#nd", no + .35, "golpe");
    const sh = P(7, "shoot");
    a.plano(I(4), S(7), sh - .1, [.5, .7, 1.4], [.5, .65, 1.15]);
    a.plano(I(5), sh - .1, S(8), [.5, .45, 1.1], [.5, .45, 1.45]); a.destello(sh, "#fca5a5"); a.temblor(sh, 16, 26);
    a.tarjeta(S(7) + .05, S(8), barra("vida2", "THE DEVIL") + `<div class="g" id="sn" style="margin-top:22px;color:${Y}">SHOOT NOW!</div>`, { efecto: "pop", sonido: "pop" });
    a.tl(`tl.to("#vida2",{backgroundColor:"${R}",duration:.12},${(sh - .25).toFixed(3)});`); a.tl(`tl.to("#vida2",{scaleX:.08,duration:.7,ease:"power2.in"},${sh.toFixed(3)});`); a.sale("#sn", sh - .2, "golpe");
    a.plano(I(6), S(8), S(9), [.5, .5, 1.3], [.5, .5, 1.05]);
    a.tarjeta(P(8, "maximum") - .2, S(9), `<div class="fila">${cora(190)}<div><div class="g" style="color:${G}">MAX HEALTH +</div><div class="m" id="fv">FOREVER</div></div></div>`, { efecto: "lado", sonido: "notificacion" }); a.sale("#fv", P(8, "forever"));
    a.plano(I(6), S(9), S(10), [.5, .6, 1.15], [.5, .62, 1.9]);
    a.tarjeta(P(9, "shotgun") - .15, S(10), `<div class="p">HELLSPAWN SHOTGUN</div><div class="g">PICK IT UP!</div>`, { efecto: "giro", sonido: "golpe" });
    a.plano(I(1), S(10), a.dur, [.5, .4, 1.5], [.5, .6, 1.1]);
    a.titulo(S(10), a.dur, "Would you", "go alone?", { efecto: "pop", sonido: "golpe" });
  },
};
const solo = process.argv.slice(2);
for (const [d, f] of Object.entries(T)) if (!solo.length || solo.includes(d)) short(d, f);
