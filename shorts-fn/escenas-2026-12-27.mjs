// Shorts del 27-dic-2026. Uso: node shorts-fn/escenas-2026-12-27.mjs [carpeta…]
import { short, svg, Y, N, R, G, GR } from "./motor.mjs";
const pin = svg(110, 130, `<path d="M55 8c-26 0-46 20-46 45 0 32 46 70 46 70s46-38 46-70c0-25-20-45-46-45z" fill="${R}" stroke="${N}" stroke-width="7"/><circle cx="55" cy="52" r="17" fill="#fff"/>`);
const lugar = (a, b) => `<div class="fila">${pin}<div><div class="g">${a}</div><div class="p">${b}</div></div></div>`;
const tick = (c = G) => svg(70, 70, `<circle cx="35" cy="35" r="31" fill="${c}" stroke="${N}" stroke-width="6"/><path d="M20 36l11 12 20-25" fill="none" stroke="${N}" stroke-width="8" stroke-linecap="round"/>`);
const T = {
  "01-parrot": (a) => {
    const { S, F, P } = a, loro = "loro.jpg";
    a.plano(loro, 0, S(1), [.5, .3, 1.1], [.505, .3, 1.35]);
    a.titulo(.05, S(1), "Broke in", "GTA 6?");
    a.plano(loro, S(1), S(2), [.1, .5, 1.05], [.4, .5, 1.05]);
    a.tarjeta(P(1, "key") - .1, S(2), lugar("KEY LENTO", "BEHIND THREE SHEETS LIQUOR"), { efecto: "arriba" });
    a.plano(loro, S(2), S(3), [.62, .4, 1.05], [.51, .3, 1.3]);
    a.tarjeta(S(2), S(3), ["DEAL WITH THE GUARDS", "FIND THE RED PARROT", "ASK ABOUT THE CASH"].map((x, i) => `<div class="fila m" style="justify-content:flex-start;margin:14px 0 14px 20px"><span id="ck${i}">${tick()}</span>${x}</div>`).join(""), { efecto: "lado", top: 300 });
    [P(2, "guards"), P(2, "parrot"), P(2, "cash")].forEach((t, i) => a.sale(`#ck${i}`, t, "clic"));
    a.plano(loro, S(3), S(4), [.51, .3, 1.35], [.515, .3, 1.7]);
    a.tarjeta(P(3, "generator") - .1, S(4), svg(900, 420, `<path d="M60 20h780q40 0 40 40v220q0 40-40 40H560l-70 88-30-88H60q-40 0-40-40V60q0-40 40-40z" fill="#fff" stroke="${N}" stroke-width="12"/><text x="450" y="218" text-anchor="middle" font-family="Anton" font-size="138" fill="${N}">GENERATOR!</text>`), { clase: "", efecto: "giro", sonido: "notificacion" });
    a.temblor(P(3, "generator"), 8, 12);
    const circ = `<svg style="position:absolute;left:59%;top:8%;width:15%;height:19%" viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse id="circ" cx="50" cy="50" rx="45" ry="45" fill="none" stroke="${Y}" stroke-width="5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"/></svg>`;
    a.plano(loro, S(4), S(6), [.58, .3, 1.1], [.66, .3, 1.3], circ);
    a.tl(`tl.to("#circ",{attr:{"stroke-dashoffset":0},duration:.5},${P(4, "vent")});`);
    a.tarjeta(S(4) + .1, S(5), `<div class="fila"><div>${svg(330, 230, `<rect x="20" y="40" width="290" height="150" rx="18" fill="${Y}" stroke="${N}" stroke-width="10"/><rect x="45" y="70" width="110" height="90" rx="10" fill="${N}"/><path d="M60 90h80M60 115h80M60 140h80" stroke="${Y}" stroke-width="8"/><circle cx="235" cy="115" r="38" fill="${N}"/><path d="M240 85l-22 34h18l-8 28 26-38h-19z" fill="${Y}"/><path d="M50 40V18h230v22" fill="none" stroke="${N}" stroke-width="12"/><path d="M60 190v24M270 190v24" stroke="${N}" stroke-width="18"/>`)}<div class="p">GENERATOR</div></div>
      <div>${svg(330, 230, `<rect x="40" y="25" width="250" height="180" rx="12" fill="#94a3b8" stroke="${N}" stroke-width="10"/>${[0, 1, 2, 3, 4].map((i) => `<path d="M70 ${58 + i * 29}h190" stroke="${N}" stroke-width="12"/>`).join("")}`)}<div class="p">CHECK HERE</div></div></div>`, { top: 620, efecto: "lado" });
    a.tarjeta(S(5) + .1, S(6), `<div class="m">PLAYERS REPORT</div><div class="t1" style="font-size:180px;color:${G}">$<span id="din">0</span></div><div class="p">UP TO ABOUT $1,400</div>`, { top: 560, sonido: "monedas" });
    a.tl(`{const o={v:0};tl.to(o,{v:1200,duration:.9,ease:"power2.out",onUpdate:()=>{document.getElementById("din").textContent=Math.round(o.v).toLocaleString("en-US")+"+"}},${S(5) + .3});}`);
    a.plano(loro, S(6), S(7), [.3, .5, 1.1], [.6, .5, 1]);
    a.tarjeta(P(6, "early") - .1, S(7), `<div class="g" style="color:${R}">MISSABLE!</div><div class="m">DO IT IN CHAPTER 1</div>`, { efecto: "arriba", sonido: "golpe-suave" });
    a.temblor(P(6, "miss"));
    a.plano(loro, S(7), a.dur, [.505, .3, 1.4], [.5, .3, 1.08]);
    a.titulo(S(7), a.dur, "Trust", "the parrot?");
  },
  "02-elevator": (a) => {
    const { S, P } = a, pay = "payaso.jpg";
    a.plano(pay, 0, S(1), [.48, .5, 1], [.48, .45, 1.25]);
    a.titulo(.05, S(1), "Don't take", "this elevator", { efecto: "arriba", sonido: "impacto" });
    a.plano("dexter.jpg", S(1), S(2), [.3, .5, 1], [.36, .35, 1.25]);
    a.tarjeta(P(1, "ocean") - .1, S(2), lugar("HAYMARKET", "OCEAN BEACH"), { efecto: "lado" });
    a.plano(pay, S(2), S(4), [.2, .5, 1.1], [.45, .5, 1.1]);
    const puerta = (id, luz) => `<rect x="10" y="10" width="300" height="400" rx="14" fill="${N}"/><rect x="28" y="28" width="264" height="382" fill="${luz}"/><g id="${id}i"><rect x="28" y="28" width="132" height="382" fill="#a16207" stroke="${N}" stroke-width="6"/></g><g id="${id}d"><rect x="160" y="28" width="132" height="382" fill="#a16207" stroke="${N}" stroke-width="6"/></g>`;
    const globo = (x, y, c, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 62q10 50-4 110" stroke="#fff" stroke-width="4" fill="none"/><ellipse rx="46" ry="58" fill="${c}" stroke="${N}" stroke-width="6"/><ellipse cx="-16" cy="-20" rx="9" ry="15" fill="#fff" opacity=".7"/></g>`;
    a.tarjeta(S(2) + .1, S(4), `<div class="fila" style="gap:60px"><div>${svg(320, 420, puerta("iz", "#111") + `<g id="gl">${globo(235, 190, R)}</g><path id="equis" d="M75 120l170 200M245 120L75 320" stroke="${R}" stroke-width="26" stroke-linecap="round"/>`)}<div class="p" style="color:${R}">BROKEN</div></div>
      <div>${svg(320, 420, puerta("de", "#fbbf24").replace('<g id="dei">', `<g id="glob">${globo(90, 110, "#3b82f6", .9)}${globo(230, 100, R, .9)}${globo(160, 190, "#22c55e", .9)}${globo(90, 270, "#facc15", .8)}${globo(235, 260, "#a855f7", .8)}</g><g id="dei">`))}<div class="p">THIS ONE</div></div></div>`, { top: 270 });
    a.sale("#gl", P(2, "balloon"), "pop"); a.sale("#equis", P(2, "broken"), "golpe");
    a.tl(`tl.to("#dei rect",{attr:{x:28,width:8},duration:.6},${P(3, "opens")});tl.to("#ded rect",{attr:{x:284,width:8},duration:.6},${P(3, "opens")});`); a.k(P(3, "opens"), "notificacion");
    a.plano(pay, S(4), S(5), [.48, .3, 1.1], [.5, .55, 1.15]);
    a.tarjeta(S(4), S(5) - .1, `<div class="fila"><svg width="120" height="120" viewBox="0 0 120 120"><path d="M60 14l48 82H12z" fill="${R}"/></svg><div class="t1" id="piso" style="color:${R}">1</div></div>`, { efecto: "arriba" });
    for (let i = 2; i < 8; i++) { const t = S(4) + .35 * i - .2; if (t < S(5) - .2) { a.tl(`tl.set("#piso",{textContent:"${i}"},${t});`); a.k(t, "clic"); } }
    a.parpadeo(P(4, "flicker") - .25, S(5));
    a.plano(pay, S(5), S(6), [.6, .5, 1.3], [.625, .42, 2.5]);
    a.destello(P(5, "he's"), "#b91c1c"); a.temblor(P(5, "he's"), 14, 22); a.k(P(5, "he's"), "impacto");
    a.plano(pay, S(6), S(7), [.62, .5, 1.2], [.45, .5, 1]);
    a.tarjeta(P(6, "surviving") - .5, S(7), `<div class="p">YOUR REWARD</div>${svg(760, 300, `<path d="M20 20h720v90a40 40 0 0 0 0 80v90H20v-90a40 40 0 0 0 0-80z" fill="#fde68a" stroke="${N}" stroke-width="10"/><path d="M190 30v240" stroke="${N}" stroke-width="6" stroke-dasharray="16 14"/><text x="465" y="196" text-anchor="middle" font-family="Anton" font-size="124" fill="${N}">1 TICKET</text><path d="M105 105l13 28 31 4-23 21 6 31-27-15-27 15 6-31-23-21 31-4z" fill="${R}" stroke="${N}" stroke-width="5"/>`)}`, { efecto: "giro", sonido: "notificacion" });
    a.plano(pay, S(7), a.dur, [.46, .4, 1.35], [.48, .5, 1]);
    a.titulo(S(7), a.dur, "Would you", "press it?", { top: 260 });
    a.tarjeta(S(7) + .3, a.dur, svg(230, 230, `<circle cx="115" cy="115" r="104" fill="#334155" stroke="${N}" stroke-width="10"/><circle id="btn" cx="115" cy="115" r="76" fill="${R}" stroke="${N}" stroke-width="8"/><path d="M115 75l36 62H79z" fill="#fff"/>`), { clase: "", top: 690 });
  },
  "03-jetski-dog": (a) => {
    const { S, F, P } = a, mar = "perro-mar.png", isla = "perro-isla.png";
    a.plano(mar, 0, S(1), [.72, .5, 1], [.64, .3, 1.35]);
    a.titulo(.05, S(1), "This dog", "is real?!", { top: 650, efecto: "lado" });
    a.plano(mar, S(1), S(2), [.1, .5, 1], [.22, .55, 1.2]);
    const g = P(1, "listen");
    a.tarjeta(S(1) + .2, g, `<div class="g">LOST AT SEA</div><div class="p">FAR FROM ANY LAND</div>`, { efecto: "arriba" });
    a.tarjeta(g, S(2), `<div class="fila" style="gap:50px"><div class="g am" id="wo1" style="transform:rotate(-8deg)">WOOF!</div><div class="g" id="wo2">WOOF!</div></div>`, { clase: "", top: 420 });
    a.sale("#wo2", P(1, "barking"), "pop");
    const c = P(2, "takes");
    a.plano(mar, S(2), c, [.9, .5, 1], [.64, .35, 1.2]);
    a.plano(isla, c, S(3), [.3, .5, 1], [.62, .5, 1.05]);
    a.tarjeta(c + .3, S(3), lugar("DOG ISLAND", "IT APPEARS NEAR YOU"), { efecto: "lado" });
    a.plano(isla, S(3), S(4), [.42, .55, 1.2], [.42, .5, 1.6]);
    a.titulo(S(3), S(4), "The wild", "part", { sonido: "subida" });
    a.plano(mar, S(4), S(5), [.7, .4, 1.1], [.62, .32, 1.35]);
    a.destello(S(4));
    a.tarjeta(P(4, "florida") - .7, S(5), `<div style="display:inline-block;background:${R};border-radius:16px;padding:4px 34px" class="m">REAL LIFE</div><div class="t1" id="loo">LOOSY</div><div class="p">GOLDEN RETRIEVER · FORT LAUDERDALE</div>`, { efecto: "giro", top: 560 });
    a.sale("#loo", P(4, "loosy"), "monedas");
    a.plano(mar, S(5), S(6) , [.66, .25, 1.5], [.63, .28, 1.7]);
    a.tarjeta(S(5) - .05, S(6), `<div class="fila p" style="justify-content:flex-end;gap:0"><div style="width:190px">GAME</div><div style="width:190px">LOOSY</div></div>` + ["GOGGLES", "LIFE VEST", "JET SKI"].map((x, i) => `<div class="fila m" style="gap:0"><div style="flex:1;text-align:left">${x}</div>${[0, 1].map(() => `<div class="v${i}" style="width:190px;margin:10px 0">${tick()}</div>`).join("")}</div>`).join(""), { top: 530 });
    [P(5, "goggles"), P(5, "life"), P(5, "everything")].forEach((t, i) => a.sale(`.v${i}`, t + .1, "clic"));
    a.plano(isla, S(6), S(7), [.75, .5, 1.1], [.45, .5, 1.1]);
    a.tarjeta(S(6) + .1, S(7), `<div class="fila"><div class="col"><div class="p">HER OWNER</div><div class="g" id="si" style="color:${G}">YES</div></div><div style="width:8px;height:230px;background:${GR}"></div><div class="col"><div class="p">ROCKSTAR</div><div class="g" id="nose">???</div></div></div>`);
    a.sale("#si", P(6, "says"), "pop"); a.sale("#nose", P(6, "rockstar"), "golpe-suave");
    a.plano(mar, S(7), a.dur, [.55, .3, 1], [.63, .2, 1.2]);
    a.titulo(S(7), a.dur, "Coincidence", "or tribute?", { efecto: "arriba", top: 650 });
  },
  "04-skunk-ape": (a) => {
    const { S, P } = a, sk = "skunk.jpg";
    a.plano(sk, 0, S(1), [.6, .4, 1], [.72, .2, 1.35]);
    a.titulo(.05, S(1), "Bigfoot is", "in GTA 6", { sonido: "impacto", top: 650 });
    a.plano(sk, S(1), S(2), [.72, .3, 1.7], [.7, .4, 1.15]);
    const ola = [0, 1, 2, 3, 4].map((i) => `<path class="olor" d="M${90 + i * 150} 150q-34-32 0-64t0-64" fill="none" stroke="#a3e635" stroke-width="14" stroke-linecap="round"/>`).join("");
    a.tarjeta(S(1), S(2), `<div class="p">FLORIDA CALLS HIM</div><div class="g" style="font-size:130px">SKUNK APE</div><div id="ol">${svg(780, 170, ola)}</div>`, { efecto: "arriba", sonido: "golpe" });
    a.sale("#ol", P(1, "smell") - .3, "pop");
    a.tl(`tl.to(".olor",{y:-14,duration:.35,yoyo:true,repeat:3,stagger:.06},${P(1, "smell")});`);
    a.plano(sk, S(2), S(3), [.95, .7, 1.25], [.8, .7, 1.1]);
    a.tarjeta(S(2) + .2, S(3), `<div style="display:inline-block;background:${R};border-radius:16px;padding:4px 34px" class="m">REAL PLACE</div><div class="g" style="font-size:92px;margin-top:14px">SKUNK APE<br>RESEARCH HQ</div><div class="p">OCHOPEE, FLORIDA</div>`, { efecto: "lado" });
    a.plano(sk, S(3), S(4), [.12, .5, 1.05], [.28, .5, 1.2]);
    a.tarjeta(P(3, "hunter") - .1, S(4), `<div style="background:#fef3c7;color:${N};border:8px solid ${N};width:640px;margin:0 auto;padding:34px;transform:rotate(-4deg) scale(.84);box-shadow:10px 12px 0 rgba(0,0,0,.5)"><div style="font-size:78px;line-height:1.2">HAVE YOU SEEN<br>THE SKUNK APE?</div>${svg(200, 190, `<path d="M40 185q-14-78 30-96-14-66 30-74 44 8 30 74 44 18 30 96z" fill="#3f2d1d"/><circle cx="88" cy="50" r="6" fill="${Y}"/><circle cx="112" cy="50" r="6" fill="${Y}"/>`)}<div style="font-size:62px;color:#b91c1c">CALL KIRK</div></div>`, { clase: "", efecto: "giro", top: 500 });
    a.plano(sk, S(4), S(5), [.48, .4, 1.5], [.6, .4, 1.1]);
    const ic = { m: `<text x="60" y="98" text-anchor="middle" font-family="Anton" font-size="104" fill="${Y}">3</text>`, d: `<path d="M20 40h30M70 40h30M35 40l18 20M85 40L67 60" stroke="${Y}" stroke-width="9" stroke-linecap="round"/><rect x="40" y="54" width="40" height="26" rx="9" fill="${Y}"/><circle cx="60" cy="88" r="8" fill="${Y}"/>`, e: `<path d="M60 12v96M28 42l32 18 32-18M34 104l26-30 26 30" stroke="${Y}" stroke-width="11" stroke-linecap="round" fill="none"/><circle cx="60" cy="24" r="15" fill="${Y}"/>`, c: `<path d="M60 108V66M60 66L26 26M60 66l34-40M14 44l10-22 22 8M106 44L96 22l-22 8" stroke="${Y}" stroke-width="11" fill="none" stroke-linecap="round"/>` };
    a.tarjeta(S(4), S(5), `<div style="display:grid;grid-template-columns:1fr 1fr;gap:26px">${[["m", "MISSIONS"], ["d", "DRONE"], ["e", "EFFIGIES"], ["c", "ONE CHOICE"]].map(([i, x], j) => `<div id="q${j}" style="background:#26304d;border-radius:28px;padding:18px">${svg(120, 120, ic[i])}<div style="font-size:52px">${x}</div></div>`).join("")}</div>`, { top: 290 });
    [P(4, "missions"), P(4, "drone"), P(4, "effigies"), P(4, "choice")].forEach((t, i) => a.sale(`#q${i}`, t - .1, "clic"));
    a.plano(sk, S(5), a.dur, [.4, .5, 1], [.55, .5, 1.02]);
    a.tarjeta(S(5), a.dur, `<div class="g" id="va">HELP KIRK</div><div class="m am" style="margin:8px 0">OR</div><div class="g" id="vb" style="color:#a3e635">PROTECT HIM?</div>`, { efecto: "pop" });
    a.sale("#vb", P(5, "protect"), "golpe-suave");
  },
};
const solo = process.argv.slice(2);
for (const [d, f] of Object.entries(T)) if (!solo.length || solo.includes(d)) short(d, f);
