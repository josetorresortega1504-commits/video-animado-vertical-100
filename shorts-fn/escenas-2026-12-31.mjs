// Shorts del 31-dic-2026. Uso: node shorts-fn/escenas-2026-12-31.mjs [carpeta…]
// Ilustraciones verticales propias en <carpeta>/img (Z-Image-Turbo en local).
import { short, svg, Y, N, R, G, GR } from "./motor.mjs";
const pin = svg(110, 130, `<path d="M55 8c-26 0-46 20-46 45 0 32 46 70 46 70s46-38 46-70c0-25-20-45-46-45z" fill="${R}" stroke="${N}" stroke-width="7"/><circle cx="55" cy="52" r="17" fill="#fff"/>`);
const lugar = (a, b, t = 104) => `<div class="fila">${pin}<div><div class="g" style="font-size:${t}px">${a}</div><div class="p">${b}</div></div></div>`;
const tnt = (w) => svg(w, w * 1.5, `<g transform="scale(${w / 100})"><rect x="22" y="40" width="56" height="104" rx="10" fill="#ef4444" stroke="${N}" stroke-width="7"/><path d="M22 76h56M22 108h56" stroke="${N}" stroke-width="5"/><path d="M50 40q0-22 20-26" fill="none" stroke="#e2e8f0" stroke-width="6"/><circle cx="73" cy="13" r="10" fill="${Y}"/></g>`);
const T = {
  "08-whale": (a) => {
    const { S, F, P } = a, I = (n) => `w${n}.jpg`;
    a.plano(I(2), 0, S(1), [.5, .4, 1.35], [.5, .5, 1.05]);
    a.destello(.02, "#fff7ed"); a.temblor(.05, 12, 18); a.k(.02, "impacto");
    a.titulo(.05, P(0, "looks") - .05, "GTA 6 whale", "goes boom", { efecto: "pop", sonido: null });
    a.tarjeta(P(0, "looks"), S(1), `<div style="display:inline-block;background:${G};color:${N};border:9px solid ${N};border-radius:26px;padding:6px 48px;transform:rotate(-4deg);font-size:130px;line-height:1.25">TRUE STORY</div>`, { clase: "", efecto: "giro", sonido: "golpe" });
    a.plano(I(1), S(1), S(2), [.5, .6, 1.3], [.5, .5, 1.02]);
    a.tarjeta(S(1) + .1, S(2), `<div class="p">IN THE GAME</div>` + lugar("PORT GELLHORN", "ON THE BEACH", 88), { efecto: "arriba" });
    const b = P(2, "boom");
    a.plano(I(1), S(2), b, [.5, .55, 1.1], [.5, .55, 1.9]); a.k(S(2) + .1, "subida");
    a.plano(I(2), b, S(3), [.5, .4, 1.6], [.5, .5, 1]);
    a.destello(b, "#fff"); a.temblor(b, 16, 24); a.k(b, "impacto");
    a.tarjeta(b, S(3), `<div class="t1" style="font-size:300px;color:${Y};transform:rotate(-6deg)">BOOM!</div>`, { clase: "", top: 380, efecto: "pop", sonido: null });
    a.plano(I(3), S(3), S(4), [.3, .4, 1.3], [.6, .45, 1.15]);
    a.tarjeta(S(3) + .1, S(4), `<div class="p">OREGON, USA</div><div class="t1 am" style="font-size:230px" id="anio">2026</div>`, { efecto: "lado", sonido: "golpe-suave" });
    a.tl(`{const o={v:2026};tl.to(o,{v:1970,duration:1.1,ease:"power2.inOut",onUpdate:()=>{document.getElementById("anio").textContent=Math.round(o.v)}},${S(3) + .5});}`);
    a.plano(I(3), S(4), S(5), [.5, .55, 1.25], [.5, .5, 1]);
    a.tarjeta(P(4, "nobody"), S(5), `<div class="fila"><div class="t1 am" id="q1">?</div><div class="g">HOW DO WE<br>MOVE IT</div><div class="t1 am" id="q2">?</div></div>`, { efecto: "pop" });
    a.plano(I(6), S(5), S(6), [.5, .35, 1.05], [.5, .6, 1.35]);
    a.tarjeta(P(5, "twenty") - .1, S(6), `<div class="fila">${tnt(190)}<div><div class="t1 am" style="font-size:230px">20</div><div class="m">CASES OF<br>DYNAMITE</div></div></div>`, { efecto: "giro", sonido: "golpe" });
    const h = P(6, "one");
    a.plano(I(2), S(6), h, [.4, .3, 1.5], [.6, .5, 1.2]);
    a.destello(S(6), "#fff"); a.temblor(S(6), 14, 22); a.k(S(6), "impacto");
    a.tarjeta(P(6, "rained"), h, `<div class="t1">IT RAINED</div><div class="t1 am">WHALE!</div>`, { clase: "", efecto: "arriba" });
    a.plano(I(4), h, S(7), [.5, .6, 1.35], [.5, .5, 1.02]);
    a.temblor(P(6, "crushed"), 10, 20); a.k(P(6, "crushed"), "impacto");
    a.tarjeta(P(6, "crushed"), S(7), `<div class="g" style="color:${R}">CAR: DESTROYED</div>`, { efecto: "pop", sonido: null });
    a.plano(I(5), S(7), S(8), [.5, .4, 1.3], [.5, .5, 1.02]);
    a.tarjeta(P(7, "exploding") - .1, S(8), `<div style="background:#7c4a1e;border:11px solid ${N};border-radius:26px;padding:26px 20px;font-size:100px;line-height:1.3;color:#fef3c7">EXPLODING WHALE<br>MEMORIAL PARK</div><div class="p" style="margin-top:14px;-webkit-text-stroke:12px ${N};paint-order:stroke fill">A REAL PLACE</div>`, { clase: "", efecto: "arriba", sonido: "notificacion" });
    a.plano(I(1), S(8), S(9), [.6, .5, 1.2], [.45, .5, 1.1]);
    a.tarjeta(S(8) + .1, S(9), `<div class="fila" id="ro" style="justify-content:flex-start"><div class="m" style="width:560px;text-align:left">ROCKSTAR CONFIRMED</div><div class="g" style="color:${R}">NO</div></div><div class="fila" id="ju" style="justify-content:flex-start;margin-top:20px"><div class="m" style="width:560px;text-align:left">PLAYERS NOTICED</div><div class="g" style="color:${G}">YES</div></div>`, { efecto: "lado" });
    a.sale("#ju", P(8, "players"), "pop");
    a.plano(I(6), S(9), a.dur, [.5, .6, 1.5], [.5, .45, 1.1]);
    a.titulo(S(9), a.dur, "Light", "the fuse?", { efecto: "pop", sonido: "golpe" });
  },
};
const solo = process.argv.slice(2);
for (const [d, f] of Object.entries(T)) if (!solo.length || solo.includes(d)) short(d, f);
