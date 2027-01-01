// Shorts del 1-ene-2027. Uso: node shorts-fn/escenas-2027-01-01.mjs [carpeta…]
// Ilustraciones verticales propias en <carpeta>/img (Z-Image-Turbo en local).
import { short, svg, Y, N, R, G } from "./motor.mjs";
const platano = (w) => svg(w, w * .8, `<g transform="scale(${w / 200})"><path d="M30 20c-4 60 40 118 120 122 14 0 26-4 30-12-50-6-96-44-106-112 0-8-10-14-22-12-10 2-20 4-22 14z" fill="${Y}" stroke="${N}" stroke-width="8" stroke-linejoin="round"/><path d="M46 24c4 54 40 96 92 108" fill="none" stroke="#ca8a04" stroke-width="6" stroke-linecap="round"/><path d="M32 18l4-16 18 0 2 14" fill="#78350f" stroke="${N}" stroke-width="7" stroke-linejoin="round"/></g>`);
const op = (id, t) => `<div id="${id}" style="background:#161b2e;border:7px solid ${N};border-radius:30px;padding:16px 30px;margin-bottom:22px;font-size:88px;line-height:1.3;box-shadow:10px 12px 0 rgba(0,0,0,.5)">${t}</div>`;
const T = {
  "09-banana": (a) => {
    const { S, P } = a, I = (n) => `b${n}.jpg`;
    const b = P(0, "banana");
    a.plano(I(1), 0, b - .1, [.5, .45, 1.05], [.5, .5, 1.3]); a.k(.02, "impacto");
    a.titulo(.05, b - .1, "GTA 6 robber", "his weapon?", { efecto: "arriba", sonido: null });
    a.plano(I(2), b - .1, S(1), [.5, .5, 1.5], [.5, .5, 1.05]); a.destello(b - .1, "#fef08a"); a.temblor(b - .1, 10, 20);
    a.tarjeta(b, S(1), `<div class="t1 am" style="font-size:250px;transform:rotate(-5deg)">BANANA</div>`, { clase: "", efecto: "pop", sonido: "golpe" });
    a.plano(I(1), S(1), S(2), [.5, .7, 1.5], [.5, .45, 1.1]);
    a.tarjeta(P(1, "gun") - .25, S(2), `<div class="fila">${platano(250)}<div class="t1">= GUN?</div></div>`, { efecto: "giro", sonido: "notificacion" });
    a.plano(I(1), S(2), S(4), [.5, .4, 1.2], [.5, .5, 1.5]);
    const m = a.tarjeta(S(2) + .2, S(4), op("o1", "1. CALL HIS BLUFF") + op("o2", "2. CHEER HIM ON") + op("o3", "3. KNOCK HIM OUT"), { clase: "", top: 320, efecto: "lado", sonido: "golpe-suave" });
    for (const [o, t, f] of [["o1", P(3, "call"), P(3, "cheer")], ["o2", P(3, "cheer"), P(3, "knock")], ["o3", P(3, "knock"), S(4)]]) {
      a.tl(`tl.to("#${o}",{backgroundColor:"${Y}",color:"${N}",scale:1.07,duration:.12},${t});`); a.k(t, "pop");
      if (o !== "o3") a.tl(`tl.to("#${o}",{backgroundColor:"#161b2e",color:"#fff",scale:1,duration:.12},${f});`);
    }
    a.plano(I(6), S(4), S(5), [.5, .6, 1.5], [.5, .5, 1.15]); a.k(S(4) + .05, "subida");
    a.tarjeta(P(4, "really") - .1, S(5), `<div style="display:inline-block;background:${R};color:#fff;border:9px solid ${N};border-radius:26px;padding:6px 48px;transform:rotate(4deg);font-size:118px;line-height:1.3">IT HAPPENED!</div>`, { clase: "", efecto: "giro", sonido: "golpe" });
    a.plano(I(3), S(5), S(6), [.5, .3, 1.35], [.5, .4, 1.15]);
    a.tarjeta(S(5) + .05, S(6), `<div class="p">NORTH CAROLINA, USA</div><div class="t1 am" style="font-size:230px">2009</div>`, { efecto: "arriba", sonido: "golpe-suave" });
    a.plano(I(3), S(6), S(7), [.5, .5, 1], [.5, .55, 1.45]);
    a.tarjeta(P(6, "banana") - .15, S(7), `<div class="fila">${platano(200)}<div class="g">UNDER HIS<br>SHIRT</div></div>`, { efecto: "pop" });
    a.plano(I(4), S(7), S(8), [.5, .45, 1.4], [.5, .5, 1.02]); a.temblor(P(7, "jump"), 14, 24); a.k(P(7, "jump"), "impacto");
    a.tarjeta(P(7, "jump"), S(8), `<div class="t1" style="font-size:210px;transform:rotate(-6deg);color:${Y}">GOT HIM!</div>`, { clase: "", efecto: "pop", sonido: null });
    const e = P(8, "he");
    a.plano(I(5), S(8), e, [.5, .6, 1.0], [.5, .55, 1.15]);
    a.plano(I(5), e, S(9), [.5, .5, 1.6], [.5, .5, 1.25]); a.destello(e, "#fff7ed");
    a.tarjeta(e, S(9), `<div class="t1">HE ATE THE</div><div class="t1 am">EVIDENCE!</div>`, { clase: "", efecto: "giro", sonido: "golpe" });
    const f = P(9, "photos");
    a.plano(I(6), S(9), S(10), [.5, .5, 1], [.5, .65, 1.4]);
    a.destello(f, "#fff"); a.destello(f + .45, "#fff"); a.k(f, "pop");
    a.tarjeta(f - .1, S(10), `<div class="p">CASE NO. 1</div><div class="g">ONE EMPTY PEEL</div>`, { efecto: "arriba", sonido: "notificacion" });
    a.plano(I(1), S(10), a.dur, [.5, .5, 1.35], [.5, .45, 1.05]);
    a.titulo(S(10), P(10, "bluff"), "What would", "you do?", { efecto: "pop", sonido: "golpe" });
    a.tarjeta(P(10, "bluff"), a.dur, `<div class="t1" id="v1">BLUFF</div><div class="t1 am" id="v2">CHEER</div><div class="t1" id="v3" style="color:${R}">PUNCH?</div>`, { clase: "", top: 290, efecto: "pop", sonido: null });
    a.sale("#v1", P(10, "bluff")); a.sale("#v2", P(10, "cheer")); a.sale("#v3", P(10, "punch"), "golpe");
  },
};
const solo = process.argv.slice(2);
for (const [d, f] of Object.entries(T)) if (!solo.length || solo.includes(d)) short(d, f);
