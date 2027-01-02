// Largo en-09 · 10 random encounters de GTA 6 (1920×1080, 4 min) · estilo detallado, inglés
// Ilustraciones propias (img/) hechas en local con Z-Image-Turbo (Apache 2.0).
// Fuentes en PUBLICAR/en-09-random-encounters.md
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as A from "../arte.mjs";
import { IMG, ilu, circulo, dibujar, eti, ver, globo, flash, capaFlash, CSS } from "../detallado.mjs";
const { T, add, sfx, r3, icono } = A;

const DIR = path.dirname(fileURLToPath(import.meta.url));
process.env.MASCOTA3D = "1"; process.env.IDIOMA = "en";
A.iniciar(DIR, {});
fs.mkdirSync(path.join(DIR, "video/assets/img"), { recursive: true });
for (const f of fs.readdirSync(path.join(DIR, "img"))) { fs.copyFileSync(path.join(DIR, "img", f), path.join(DIR, "video/assets/img", f)); IMG[f.replace(/\.\w+$/, "")] = `assets/img/${f}`; }

const S = A.S;
const SEG = JSON.parse(fs.readFileSync(path.join(DIR, "segmentos.json"), "utf8")), PAL = JSON.parse(fs.readFileSync(path.join(DIR, "transcript.json"), "utf8"));
const lim = (x) => x.toLowerCase().replace(/[^a-z0-9 ]/g, "");
/** Instante exacto de una palabra (o varias) dentro de la frase que contiene `frase`. */
const Sw = (frase, palabra) => {
  const g = SEG.find((x) => x.texto.includes(frase)); if (!g) throw new Error(`Sw: ${frase}`);
  const w = PAL.filter((x) => x.start >= g.ini - 0.02 && x.start < g.fin), en = lim(palabra).split(" ");
  const k = w.findIndex((_, i) => en.every((e, m) => w[i + m] && lim(w[i + m].text) === e));
  if (k < 0) throw new Error(`Sw: «${palabra}» no está en «${g.texto}»`);
  return w[k].start;
};
const N = [["Number one", "Hungry alligator"], ["Number two", "Polar bear protest"], ["Number three", "Worst costume ever"], ["Number four", "Gene"], ["Number five", "The burned man"],
  ["Number six", "The fox on the run"], ["Number seven", "The hiker and the bear"], ["Number eight", "Worst boat trip ever"], ["Number nine", "The falling plane"], ["And number ten", "The swamp witch"]];
const tFin = S("And that's why you should stop"), tOut = S("Which one have you found"), ini = N.map(([a]) => S(a)), fin = (k) => ini[k + 1] ?? tFin;
T.CAPAS.push(A.PROG);
N.forEach(([, tit], k) => A.marcador(k + 1, N.length, tit, ini[k], fin(k)));
A.presentador(0.4, tOut);
const titular = (id, txt, k, color, size = 100, mas = {}) => { ver(`#${id}`, ini[k] + 0.3, { fuera: ini[k] + 2.4, desde: "opacity:0, scale:1.5", sonido: "golpe" }); return A.rotulo(id, txt, { y: 170, size, color, ...mas }); };
/** Sello de consejo (verde = hazlo, rojo = no lo hagas). */
const sello = (id, txt, x, y, color, size = 100) => `<div class="sello" id="${id}" style="left:${x}px; top:${y}px; color:${color}; border-color:${color}; font-size:${size}px">${txt}</div>`;
const golpeSello = (id, t, fuera) => { ver(`#${id}`, t, { fuera, desde: "opacity:0, scale:2.4", sonido: "impacto" }); };
const SI = "#4ade80", NO = "#f87171", AM = "#facc15";

{ // ======================= intro
  const t1 = ini[0], tM = S("Most players"), tG = S("GTA 6 is full"), tI = S("No icon"), tH = S("Here are ten"), tL = S("Let's go");
  ilu("intro", "intro", 0, t1, {
    cam: [[0, 1.5, 300, -260], [2.6, 1.25, 180, -120], [tM, 1.28, 180, -120], [tM + 1, 1.3, -220, -180], [tG, 1.3, -230, -180], [tG + 1.2, 1.03, 0, 0], [tI, 1.05, 0, 0], [tI + 1.2, 1.28, 0, 130], [tH, 1.28, 0, 130], [tH + 1, 1.03, 0, 0], [tL, 1.06, 0, 0], [t1, 1.3, -200, -160]],
    luces: [[430, 460, 600, 420, "rgba(255,190,110,.5)"]], dentro: globo("i-g", "HEEELP!", 640, 590, { size: 64 }) + capaFlash("intro"),
    fuera: sello("i-s", "BIG MISTAKE", 560, 260, NO, 150) + `<div class="intro-tit t9" id="i-tit">10 WEIRD<br>ENCOUNTERS<br><em>YOU'LL DRIVE PAST</em></div>`
      + eti("i-e1", "map", "NO ICON", 80, 190, { size: 60, color: NO }) + eti("i-e2", "phone-off", "NO PHONE CALL", 80, 310, { size: 60, color: NO }) + eti("i-e3", "ear", "LISTEN", 80, 430, { size: 60, color: SI }) + eti("i-e4", "eye", "LOOK", 430, 430, { size: 60, color: SI }),
  });
  ver("#i-g", Sw("You're driving", "screaming") - 0.2, { fuera: tM - 0.1 }); golpeSello("i-s", Sw("Most players", "Big"), tG - 0.1);
  ver("#i-e1", tI, { fuera: tH - 0.1 }); ver("#i-e2", Sw("No icon", "phone") - 0.1, { fuera: tH - 0.1 }); ver("#i-e3", Sw("No icon", "hear"), { fuera: tH - 0.1 }); ver("#i-e4", Sw("No icon", "see"), { fuera: tH - 0.1 });
  ver("#i-tit", tH + 0.3, { fuera: t1 - 0.15, desde: "opacity:0, scale:1.6", sonido: "golpe" });
}
{ // ======================= 1 · Jumbo
  const t0 = ini[0], t1 = fin(0), tJ = S("This is Jumbo"), tE = S("Everybody panics"), tD = S("Don't! Grab"), tT = S("He takes his snack"), tB = S("And you get a boost");
  ilu("e1a", "jumbo", t0, tT, {
    cam: [[t0, 1.3, 120, -60], [t0 + 2, 1.03, 0, 0], [tE, 1.06, 0, 0], [tE + 1, 1.3, -330, 130], [tD, 1.32, -330, 130], [tD + 1, 1.06, 0, 0], [tT, 1.1, -40, 0]], luces: [[1500, 90, 900, 120, "rgba(255,255,240,.5)"]],
    dentro: circulo("e1-o", 1690, 460, 190, { ry: 190 }) + globo("e1-g", "NICE GATOR...", 1180, 60),
    fuera: titular("e1-r", "HUNGRY ALLIGATOR", 0, "#bef264") + eti("e1-a", "map-pin", "JUMBO · PORT GELLHORN", 80, 190, { color: NO }) + sello("e1-s", "DON'T SHOOT", 110, 300, NO),
  });
  ver("#e1-a", Sw("This is Jumbo", "Jumbo") + 0.2, { fuera: tT - 0.1 }); ver("#e1-g", tE + 0.3, { fuera: tD - 0.1 }); golpeSello("e1-s", tD, tT - 0.1); dibujar("e1-o", Sw("Don't! Grab", "hot"), { fuera: tT - 0.1 });
  ilu("e1b", "jumbo2", tT, t1, { corte: "seco", cam: [[tT, 1.25, 0, 0], [tT + 1.6, 1.03, 0, 0], [tB, 1.06, 0, 0], [t1, 1.18, -80, 40]],
    fuera: eti("e1-b", "star", "★★★★★ GOOD CUSTOMER", 80, 190) + eti("e1-f", "zap", "FOCUS BOOST", 80, 190, { size: 76, color: SI }) });
  ver("#e1-b", Sw("He takes his snack", "good"), { fuera: tB - 0.1 }); ver("#e1-f", Sw("And you get a boost", "Focus"), { fuera: t1 - 0.15, sonido: "subida" });
}
{ // ======================= 2 · oso polar
  const t0 = ini[1], t1 = fin(1), tY = S("Yes, a polar bear"), tL = S("He's locked"), tC = S("You can help them"), tI = S("It's a polar bear"), tX = S("It goes exactly");
  ilu("e2", "polar", t0, t1, {
    cam: [[t0, 1.25, 0, 0], [t0 + 1.8, 1.03, 0, 0], [tY, 1.05, 0, 0], [tY + 1, 1.35, -170, 60], [tL, 1.36, -170, 60], [tL + 1.2, 1.03, 0, 0], [tC, 1.06, 0, 0], [tI, 1.1, 0, 0], [tI + 1, 1.3, 250, -130], [tX, 1.32, 260, -130], [tX + 0.7, 1.42, -230, 90], [t1, 1.55, -290, 120]], polvo: "rgba(255,255,255,.8)",
    dentro: globo("e2-g", "FREE THE BEAR!", 250, 250) + capaFlash("e2", "#ef4444"),
    fuera: titular("e2-r", "POLAR BEAR PROTEST", 1, "#7dd3fc") + eti("e2-t", "thermometer", "FLORIDA WEATHER: HOT", 80, 190, { color: "#fb923c" }) + eti("e2-a", "door-open", "OPEN THE DOOR?", 80, 190, { size: 60 }) + eti("e2-b", "utensils", "CLOSEST SNACK: THE PROTESTERS", 80, 190, { color: NO }) + sello("e2-s", "BAD IDEA", 110, 300, NO, 130),
  });
  ver("#e2-t", Sw("Yes, a polar bear", "Florida"), { fuera: tL - 0.1 }); ver("#e2-g", Sw("He's locked", "group"), { fuera: tC - 0.1 }); ver("#e2-a", Sw("You can help them", "open"), { fuera: tI - 0.1 }); ver("#e2-b", Sw("It's a polar bear", "protesters"), { fuera: t1 - 0.15 });
  golpeSello("e2-s", Sw("It goes exactly", "badly"), t1 - 0.15); flash("e2", Sw("It goes exactly", "badly"));
}
{ // ======================= 3 · ciervo
  const t0 = ini[2], t1 = fin(2), tG = S("You hear a gunshot"), tH = S("It's a hunter"), tD = S("Drive them both"), tR = S("If he makes it"), tW = S("He clearly");
  ilu("e3", "ciervo", t0, t1, {
    cam: [[t0, 1.25, 0, -60], [t0 + 1.8, 1.05, 0, 0], [tG, 1.06, 0, 0], [tH, 1.1, 0, 0], [tH + 1, 1.28, -90, 70], [tD, 1.3, -100, 70], [tD + 1, 1.03, 0, 0], [tR, 1.06, 0, 0], [tW, 1.1, 0, 0], [t1, 1.3, 60, -120]],
    dentro: globo("e3-g", "SORRY, BUDDY!", 1430, 330, { size: 44 }) + capaFlash("e3"),
    fuera: titular("e3-r", "WORLD'S WORST COSTUME", 2, "#fdba74") + eti("e3-a", "volume-2", "BANG! ... “OOOW!”", 80, 190, { size: 60, color: NO }) + eti("e3-b", "rabbit", "HUNTER DRESSED AS A DEER", 80, 190, { color: "#fdba74" }) + eti("e3-h", "ambulance", "DRIVE THEM TO THE HOSPITAL. FAST!", 80, 190, { color: SI }) + eti("e3-w", "gift", "REWARD: HIS HUNTING RIFLE", 80, 290),
  });
  const tb = Sw("You hear a gunshot", "gunshot"); sfx("golpe", tb); flash("e3", tb); ver("#e3-a", tb, { fuera: tH - 0.1, sonido: "impacto" }); ver("#e3-b", Sw("It's a hunter", "dressed"), { fuera: tD - 0.1 }); ver("#e3-g", Sw("It's a hunter", "friend"), { fuera: tD - 0.1 });
  ver("#e3-h", Sw("Drive them both", "hospital"), { fuera: t1 - 0.15 }); ver("#e3-w", Sw("If he makes it", "rifle") - 0.2, { fuera: t1 - 0.15, sonido: "monedas" });
}
{ // ======================= 4 · Gene
  const t0 = ini[3], t1 = fin(3), tR = S("He says he was robbed"), tC = S("So you drive him"), tW = S("Then you meet"), tT = S("Tell her the truth"), tV = S("Cover for Gene");
  ilu("e4a", "gene", t0, tW, {
    cam: [[t0, 1.3, -160, 0], [t0 + 1.6, 1.03, 0, 0], [tR, 1.07, 0, 0], [tR + 1, 1.3, -200, 110], [tC, 1.32, -200, 110], [tC + 0.8, 1.08, 0, 0], [tW, 1.14, 0, 0]], luces: [[260, 430, 700, 500, "rgba(255,90,190,.35)", "neon"], [1750, 350, 500, 400, "rgba(255,90,190,.3)", "neon"]],
    dentro: globo("e4-g", "TAXI?", 860, 50, { size: 64 }),
    fuera: titular("e4-r", "GENE", 3, "#f9a8d4", 230, { x: 40, w: 640 }) + eti("e4-a", "map-pin", "OCEAN BEACH · NIGHT", 80, 190, { color: NO }) + eti("e4-b", "shirt", "CLOTHES: ZERO", 80, 290, { color: "#f9a8d4" }) + eti("e4-c2", "car", "ANGRY CAR BEHIND YOU", 80, 390, { color: NO }),
  });
  ver("#e4-a", Sw("Gene is standing", "Ocean") + 0.4, { fuera: tW - 0.1 }); ver("#e4-b", Sw("Gene is standing", "no"), { fuera: tW - 0.1 }); ver("#e4-g", tR + 0.5, { fuera: tC - 0.1 }); ver("#e4-c2", Sw("So you drive him", "angry"), { fuera: tW - 0.1, sonido: "whoosh" });
  ilu("e4b", "gene2", tW, t1, { corte: "seco", cam: [[tW, 1.35, 250, -60], [tW + 1.8, 1.05, 0, 0], [tT, 1.06, 0, 0], [tV, 1.1, 0, 0], [t1, 1.2, -120, -40]],
    dentro: globo("e4-h", "WELL?", 560, 70, { size: 64 }),
    fuera: eti("e4-t", "x", "THE TRUTH: $0", 80, 560, { size: 60, color: NO }) + eti("e4-v", "watch", "COVER FOR HIM: LUXURY WATCH", 80, 680, { size: 60, color: SI }) });
  ver("#e4-h", Sw("Then you meet", "she"), { fuera: tT - 0.1 }); ver("#e4-t", Sw("Tell her the truth", "nothing"), { fuera: t1 - 0.15 }); ver("#e4-v", Sw("Cover for Gene", "luxury"), { fuera: t1 - 0.15, sonido: "monedas" });
}
{ // ======================= 5 · quemado
  const t0 = ini[4], t1 = fin(4), tA = S("A delivery truck"), tP = S("You pull"), tX = S("And then... he walks"), tY = S("Why? Because"), tO = S("He offers you money"), tW = S("Wait, and you'll"), tK = S("Now you can blackmail");
  ilu("e5a", "quemado", t0, tO, {
    cam: [[t0, 1.25, 180, -60], [t0 + 1.8, 1.05, 30, 0], [tA, 1.06, 30, 0], [tP, 1.1, 60, 0], [tX, 1.12, 60, 0], [tX + 1, 1.36, -60, -60], [tY, 1.38, -50, -60], [tY + 0.9, 1.08, 40, 0], [tO, 1.14, 60, 0]], luces: [[480, 480, 800, 620, "rgba(255,140,40,.5)", "neon"]], polvo: "rgba(255,150,50,.95)", nPolvo: 40,
    fuera: titular("e5-r", "THE BURNED MAN", 4, "#fb923c") + eti("e5-a", "shield-check", "YOU SAVED HIM. HERO!", 80, 190, { color: SI, size: 56 }) + sello("e5-s", "WAIT, WHAT?", 110, 300, NO, 120) + eti("e5-b", "scale", "WORSE BURNS = BIGGER LAWSUIT", 80, 190, { size: 56 }),
  });
  ver("#e5-a", tP + 0.6, { fuera: tX - 0.1 }); golpeSello("e5-s", Sw("And then... he walks", "fire"), tY - 0.1); ver("#e5-b", Sw("Why? Because", "worse"), { fuera: tO - 0.1 });
  ilu("e5b", "quemado2", tO, t1, { corte: "seco", cam: [[tO, 1.3, -40, 80], [tO + 1.6, 1.03, 0, 0], [tW, 1.05, 0, 0], [tW + 1, 1.45, 430, 200], [tK - 1, 1.45, 100, 200], [tK, 1.3, 0, 120], [tK + 1, 1.03, 0, 0], [t1, 1.1, 0, 0]],
    dentro: globo("e5-g", "I FAKED IT ALL!", 1240, 190),
    fuera: eti("e5-o", "handshake", "BE HIS WITNESS?", 80, 450, { size: 56 }) + eti("e5-w", "ear", "DON'T LEAVE. LISTEN!", 80, 560, { size: 56, color: SI }) + `<div class="cifra" id="e5-c">$18,000+<small>SAY PLAYERS</small></div>` });
  ver("#e5-o", Sw("He offers you money", "witness"), { fuera: tK - 0.1 }); ver("#e5-w", Sw("He offers you money", "don't"), { fuera: tK - 0.1 }); ver("#e5-g", Sw("Wait, and you'll", "admitting"), { fuera: tK - 0.1 });
  ver("#e5-c", Sw("Now you can blackmail", "eighteen"), { fuera: t1 - 0.15, desde: "opacity:0, scale:0.3", sonido: "monedas" });
}
{ // ======================= 6 · zorro
  const t0 = ini[5], t1 = fin(5), tL = S("In this game, the state"), tV = S("So one night"), tH = S("Help him escape"), tT = S("Take the gun");
  ilu("e6", "zorro", t0, t1, {
    cam: [[t0, 1.3, -60, 120], [t0 + 1.8, 1.03, 0, 0], [tL, 1.05, 0, 0], [tV, 1.12, -40, 0], [tV + 1, 1.3, -60, 150], [tH, 1.32, -60, 150], [tH + 1, 1.04, 0, 0], [tT, 1.06, 0, 0], [t1, 1.2, -50, 60]],
    luces: [[220, 530, 520, 400, "rgba(60,110,255,.6)", "alarma"], [340, 530, 520, 400, "rgba(255,50,60,.6)", "alarma"], [1560, 560, 520, 400, "rgba(60,110,255,.6)", "alarma"], [1780, 560, 520, 400, "rgba(255,50,60,.6)", "alarma"]],
    dentro: globo("e6-g", "JUST A COSTUME!", 1290, 170, { size: 44 }),
    fuera: titular("e6-r", "THE FOX ON THE RUN", 5, "#fb923c") + sello("e6-s", "ILLEGAL IN LEONIDA", 90, 220, NO, 100) + `<div class="duelo" id="e6-d"><div class="op" id="e6-op1">${icono("banknote", { size: 120, color: SI, stroke: 2.2 })}<b>CASH</b></div><em>OR</em><div class="op" id="e6-op2">${icono("crosshair", { size: 120, color: "#fb923c", stroke: 2.2 })}<b>FURRY GUN</b></div></div>`,
  });
  golpeSello("e6-s", Sw("In this game, the state", "illegal"), tV - 0.1); ver("#e6-g", Sw("So one night", "surrounded"), { fuera: tH - 0.1 }); ver("#e6-d", Sw("Help him escape", "pile") - 0.3, { fuera: t1 - 0.15 });
  add(`tl.to("#e6-op2", {scale:1.12, backgroundColor:"rgba(22,101,52,.95)", borderColor:"${SI}", duration:0.3, ease:"back.out(2)"}, ${r3(tT + 0.1)}); tl.to("#e6-op1", {opacity:0.4, duration:0.3}, ${r3(tT + 0.1)});`); sfx("subida", tT + 0.1);
}
{ // ======================= 7 · oso negro
  const t0 = ini[6], t1 = fin(6), tU = S("Up around Mount"), tA = S("He asks you"), tP = S("Play dead?"), tD = S("If you say play dead"), tS = S("Tell him to scare"), tR = S("And that's close to");
  ilu("e7a", "oso", t0, tD, {
    cam: [[t0, 1.25, 0, 0], [t0 + 1.8, 1.03, 0, 0], [tU, 1.05, 0, 0], [tU + 2, 1.16, -60, 40], [tA, 1.18, -60, 40], [tA + 1, 1.28, 260, 0], [tP, 1.28, 260, 0], [tP + 0.8, 1.03, 0, 0], [tD, 1.08, 0, 0]], luces: [[1000, 300, 900, 400, "rgba(255,230,160,.35)"]],
    fuera: titular("e7-r", "HIKER vs BEAR", 6, "#86efac", 120) + eti("e7-k", "map-pin", "MOUNT KALAGA", 80, 190, { color: NO }) + eti("e7-o1", "bed", "PLAY DEAD?", 80, 300, { size: 64 }) + eti("e7-o2", "megaphone", "SCARE IT AWAY?", 80, 420, { size: 64 }),
  });
  ver("#e7-k", Sw("Up around Mount", "Mount") + 0.2, { fuera: tD - 0.1 }); ver("#e7-o1", tP, { fuera: tD - 0.1 }); ver("#e7-o2", Sw("Play dead?", "scare"), { fuera: tD - 0.1 });
  ilu("e7b", "oso2", tD, tS, { corte: "seco", cam: [[tD, 1.2, 0, 0], [tD + 1.4, 1.05, 0, 0], [tS, 1.3, 300, -160]], dentro: capaFlash("e7b", "#ef4444"), fuera: sello("e7-s", "WRONG ANSWER", 110, 210, NO, 120) });
  golpeSello("e7-s", Sw("If you say play dead", "won't"), tS - 0.1); flash("e7b", Sw("If you say play dead", "won't"));
  ilu("e7c", "oso", tS, t1, { corte: "seco", cam: [[tS, 1.3, 250, 150], [tS + 1.2, 1.12, 100, 64], [tR, 1.06, 0, 0], [t1, 1.14, -60, 0]],
    dentro: globo("e7-g", "AAAAAAH!", 560, 40, { size: 72 }), fuera: sello("e7-s2", "CORRECT!", 110, 260, SI, 120) + eti("e7-n", "badge-check", "REAL ADVICE: NEVER PLAY DEAD WITH A BLACK BEAR", 80, 720, { color: SI, size: 50 }) });
  ver("#e7-g", Sw("Tell him to scare", "screams"), { fuera: tR - 0.1, sonido: "impacto" }); ver("#e7-s2", Sw("Tell him to scare", "runs"), { fuera: tR - 0.1, desde: "opacity:0, scale:2.4", sonido: "subida" }); ver("#e7-n", Sw("And that's close to", "Experts"), { fuera: t1 - 0.15 });
}
{ // ======================= 8 · lancha y tiburón
  const t0 = ini[7], t1 = fin(7), tO = S("Out near the Keys"), tE = S("Then it explodes"), tP = S("His packages"), tJ = S("Just don't park"), tR = S("And remember, the shark");
  ilu("e8", "tiburon", t0, t1, {
    cam: [[t0, 1.25, 0, 0], [t0 + 1.8, 1.03, 0, 0], [tO, 1.05, 0, 0], [tO + 1.2, 1.35, 320, -60], [tE, 1.36, 320, -60], [tE + 1.6, 1.3, -220, 60], [tP, 1.3, -220, 60], [tP + 1, 1.3, 280, -160], [tJ, 1.3, 280, -160], [tJ + 1, 1.05, 0, 0], [tR, 1.08, 0, 0], [tR + 1, 1.4, -290, 80], [t1, 1.46, -310, 90]],
    luces: [[580, 520, 620, 560, "rgba(255,140,40,.5)", "neon"]], polvo: "rgba(255,170,80,.9)",
    dentro: circulo("e8-o", 515, 932, 120, { ry: 100 }) + globo("e8-g", "HI.", 1560, 190, { size: 72 }) + capaFlash("e8", "#fb923c"),
    fuera: titular("e8-r", "WORST BOAT TRIP EVER", 7, "#67e8f9") + eti("e8-a", "map-pin", "NEAR THE KEYS", 80, 190, { color: NO }) + eti("e8-b", "package", "SELL THE PACKAGES", 80, 190, { size: 56, color: SI }) + eti("e8-d", "flame", "KEEP YOUR BOAT AWAY FROM THE FIRE", 80, 190, { color: "#fb923c" }) + eti("e8-e", "triangle-alert", "STILL HUNGRY", 80, 290, { size: 60, color: NO }),
  });
  ver("#e8-a", tO + 0.4, { fuera: tP - 0.1 }); const te = Sw("Then it explodes", "explodes"); flash("e8", te); sfx("impacto", te); ver("#e8-g", Sw("Then it explodes", "shark"), { fuera: tP - 0.1 });
  dibujar("e8-o", tP + 0.9, { fuera: tJ - 0.1 }); ver("#e8-b", Sw("His packages", "sell"), { fuera: tJ - 0.1, sonido: "monedas" }); ver("#e8-d", Sw("Just don't park", "close"), { fuera: t1 - 0.15 }); ver("#e8-e", Sw("And remember, the shark", "hungry"), { fuera: t1 - 0.15 });
}
{ // ======================= 9 · avioneta
  const t0 = ini[8], t1 = fin(8), tY = S("You hear an engine"), tA = S("A small plane"), tI = S("It was full"), tB = S("Because about a minute");
  const cuenta = Array.from({ length: 5 }, (_, k) => `<b id="e9-t${k}">${["1:00", "0:45", "0:30", "0:15", "0:00"][k]}</b>`).join("");
  ilu("e9", "avioneta", t0, t1, {
    cam: [[t0, 1.35, -120, 150], [t0 + 1.8, 1.05, 0, 0], [tY, 1.06, 0, 0], [tY + 1, 1.4, -230, 170], [tA, 1.42, -230, 170], [tA + 2, 1.15, 60, -60], [tI, 1.05, 0, 0], [tB, 1.08, 0, 0], [tB + 1, 1.28, 0, -140], [t1, 1.34, 0, -160]], luces: [[500, 400, 900, 600, "rgba(255,210,130,.35)"]], polvo: "rgba(90,90,90,.8)", nPolvo: 34,
    fuera: titular("e9-r", "THE FALLING PLANE", 8, "#fde68a") + eti("e9-a", "ear", "SPUTTER... COUGH...", 80, 190, { size: 60 }) + eti("e9-b", "package-open", "GRAB WHAT YOU CAN", 80, 190, { size: 60, color: SI }) + `<div class="reloj" id="e9-k">${cuenta}</div>` + eti("e9-e", "siren", "THE OWNERS ARE COMING. ARMED!", 80, 500, { size: 56, color: NO }),
  });
  ver("#e9-a", Sw("You hear an engine", "engine"), { fuera: tA - 0.1 }); ver("#e9-b", Sw("It was full", "Grab"), { fuera: t1 - 0.15 }); ver("#e9-k", Sw("It was full", "quick"), { fuera: t1 - 0.15 });
  const tc = Sw("It was full", "quick"), te = Sw("Because about a minute", "armed"); for (let k = 0; k < 5; k++) { const a = tc + ((te - tc) * k) / 4; add(`tl.set("#e9-t${k}", {opacity:1}, ${r3(a)});`); if (k < 4) add(`tl.set("#e9-t${k}", {opacity:0}, ${r3(tc + ((te - tc) * (k + 1)) / 4)});`); }
  ver("#e9-e", Sw("Because about a minute", "owners"), { fuera: t1 - 0.15, sonido: "impacto" });
}
{ // ======================= 10 · bruja
  const t0 = ini[9], t1 = fin(9), tN = S("At night, on Longneck"), tS = S("Stop the car, and"), tW = S("There's a woman"), tR = S("You can offer"), tB = S("But if you come back"), tP = S("There's no prize");
  ilu("e10", "bruja", t0, t1, {
    cam: [[t0, 1.5, 300, 220], [t0 + 2, 1.35, 230, 170], [tN, 1.35, 230, 170], [tS, 1.3, 0, 120], [tW, 1.03, 0, 0], [tW + 1.8, 1.05, 0, 0], [tW + 2.6, 1.55, 0, -20], [tR, 1.56, 0, -20], [tR + 1, 1.05, 0, 0], [tB, 1.08, 0, 0], [tP, 1.16, 0, 0], [tP + 1, 1.03, 0, 0], [t1, 1.1, 0, 0]],
    luces: [[490, 120, 500, 400, "rgba(220,235,255,.45)"], [1730, 930, 260, 260, "rgba(170,255,60,.5)"]], polvo: "rgba(190,255,90,.95)", nPolvo: 44,
    dentro: globo("e10-g", "NO, THANKS.", 1180, 120), fuera: titular("e10-r", "THE SWAMP WITCH", 9, "#a3e635") + eti("e10-a", "moon", "LONGNECK TRAIL · AT NIGHT", 80, 190, { color: "#c4b5fd" }) + eti("e10-h", "ear", "AWOOOOO!", 80, 290, { size: 60, color: "#c4b5fd" }) + sello("e10-s", "...WHAT?", 110, 260, "#a3e635", 130)
      + eti("e10-d", "calendar", "A FEW DAYS LATER...", 80, 190) + eti("e10-k", "cup-soda", "FREE DRINK?", 80, 290, { size: 60, color: "#a3e635" }) + eti("e10-p", "trophy", "PRIZE: A GREAT STORY", 80, 190, { size: 60 }),
  });
  ver("#e10-a", Sw("At night, on Longneck", "Longneck"), { fuera: tW - 0.1 }); ver("#e10-h", Sw("At night, on Longneck", "howling"), { fuera: tW - 0.1 }); golpeSello("e10-s", Sw("There's a woman", "toads"), tR - 0.1); ver("#e10-g", Sw("You can offer", "no") - 0.2, { fuera: tB - 0.1 });
  ver("#e10-d", Sw("But if you come back", "few"), { fuera: tP - 0.1 }); ver("#e10-k", Sw("But if you come back", "drink"), { fuera: tP - 0.1 }); ver("#e10-p", Sw("There's no prize", "story") - 0.3, { fuera: t1 - 0.15, sonido: "subida" });
}
{ // ======================= cierre
  const tS = S("Some of these may");
  ilu("fin", "fin", tFin, tOut, { cam: [[tFin, 1.3, 120, -100], [tFin + 1.6, 1.05, 0, 0], [tS, 1.07, 0, 0], [tOut, 1.28, -260, -40]], luces: [[1780, 760, 500, 400, "rgba(255,245,200,.4)", "neon"]], polvo: "rgba(190,255,90,.9)",
    fuera: A.rotulo("fin-r", "STOP THE CAR!", { y: 190, size: 150, color: AM }) + eti("fin-e", "save", "SAVE YOUR GAME BEFORE YOU CHOOSE", 80, 190, { size: 60, color: SI }) });
  ver("#fin-r", Sw("And that's why you should stop", "stop"), { fuera: tS - 0.1, desde: "opacity:0, scale:1.6", sonido: "golpe" }); ver("#fin-e", Sw("Some of these may", "save"), { fuera: tOut - 0.1 });
}
A.outro(tOut);
T.CAPAS.push(`<div id="coment" data-layout-ignore>${icono("message-circle", { size: 56, color: "#0a0a0a", stroke: 2.6 })} WHICH ONE HAVE YOU FOUND?</div>`);
A.mostrar("#coment", tOut + 0.6, 0.3, "opacity:0, y:40"); A.ocultar("#coment", T.fin() - 0.6);

T.escribirTerror({ css: CSS + `
.intro-tit.t9 { left:210px; width:1500px; top:150px; font-size:210px; } .intro-tit.t9 em { font-size:130px; }
.sello { position:absolute; opacity:0; padding:6px 40px 12px; border:14px solid; border-radius:24px; background:rgba(10,10,10,.82); font-family:"Anton", sans-serif; line-height:1.15; rotate:-5deg; white-space:nowrap; z-index:9; box-shadow:0 12px 0 rgba(0,0,0,.35); }
.cifra { position:absolute; left:80px; top:480px; opacity:0; font-family:"Anton", sans-serif; font-size:200px; line-height:1; color:#4ade80; -webkit-text-stroke:18px #0a0a0a; paint-order:stroke fill; z-index:8; } .cifra small { display:block; font-size:70px; color:#fff; }
.duelo { position:absolute; left:70px; top:190px; opacity:0; display:flex; align-items:center; gap:28px; z-index:9; font-family:"Anton", sans-serif; } .duelo em { font-style:normal; font-size:80px; color:#fff; -webkit-text-stroke:12px #0a0a0a; paint-order:stroke fill; }
.op { width:270px; padding:26px 0 22px; text-align:center; border-radius:30px; background:rgba(10,10,10,.9); border:8px solid rgba(255,255,255,.25); } .op b { display:block; font-weight:400; font-size:58px; color:#fff; margin-top:8px; }
.reloj { position:absolute; left:80px; top:310px; width:420px; height:170px; opacity:0; border-radius:30px; background:rgba(10,10,10,.9); border:8px solid #f87171; z-index:9; } .reloj b { position:absolute; inset:0; opacity:0; text-align:center; font-family:"Anton", sans-serif; font-weight:400; font-size:130px; line-height:160px; color:#f87171; }
`, clave: ["alligator", "Jumbo", "hot", "dog", "polar", "bear", "deer", "rifle", "Gene", "watch", "fire", "lawsuit", "blackmail", "fox", "illegal", "gun", "scare", "shark", "explodes", "plane", "armed", "toads", "swamp", "encounters"] });
