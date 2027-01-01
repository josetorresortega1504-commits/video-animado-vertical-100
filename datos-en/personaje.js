// Personaje de perfil, radiografía y fondos comunes. Cada escena puede cambiar la paleta (PIEL, ROPA, PELO…) y el peinado (PELOd).
let PIEL = "#f6b98f", PIEL2 = "#d98b64", ROPA = "#35a86b", ROPA2 = "#1f7a50", PELO = "#c9562a", PELO2 = "#8f3618";

// ---------- el hombre de perfil (mira a la derecha) ----------
let CUELLO = "#4cc585", CUELLO_BRILLO = "#f08a55";
const cara = (m, h, p, nz = 0) => `M 318 1250 C ${325 - h * 85} 1190, ${322 - h * 40} 1070, 290 1000 C 205 930, 180 800, 212 690 C 245 540, 400 470, 540 478 C 660 488, 730 556, 736 650 C 738 690, 726 704, 736 728 C ${752 - nz * 6} 775, ${806 - nz * 42} ${836 - nz * 4}, ${814 - nz * 40} 862 C ${818 - nz * 38} 892, ${786 - nz * 14} 902, 756 900 C 748 914, 756 924, 776 936 C 790 950, 776 964, ${748 - m * 30} 966 C ${778 - m * 8} ${972 + m * 52}, ${780 - m * 8} ${994 + m * 52}, ${758 - m * 10} ${1006 + m * 50} C 746 ${1018 + m * 46}, 754 ${1032 + m * 44}, ${757 - m * 8} ${1052 + m * 40} C ${758 + p * 6} ${1096 + m * 32}, 702 ${1114 + m * 24}, 652 ${1110 + m * 14} C ${612 + h * 110} ${1112 + h * 16}, ${588 + h * 170} 1120, ${584 + h * 176} 1172 C ${582 + h * 176} 1225, ${592 + h * 90} 1262, 606 1250 C 540 1335, 400 1335, 318 1250 Z`;
let TORSO = "M 300 1235 C 190 1290, 110 1360, 90 1500 C 60 1680, 60 1900, 60 2300 L 60 3400 L 850 3400 L 850 2300 C 850 2000, 850 1700, 800 1500 C 770 1390, 700 1300, 618 1240 C 560 1330, 380 1340, 300 1235 Z";
let PELOd = "M 268 985 C 175 920, 150 770, 190 660 C 200 560, 300 440, 470 420 C 560 380, 720 400, 790 470 C 815 510, 780 545, 742 560 C 750 600, 735 620, 722 625 C 690 590, 620 585, 575 600 C 560 650, 560 690, 545 735 C 530 720, 515 715, 500 740 C 470 700, 420 740, 435 800 C 440 850, 420 900, 380 905 C 350 940, 310 960, 268 985 Z";
const barba = (m) => `M 520 905 C 560 960, 620 965, 668 ${940 + m * 10} C 700 915, 745 905, 772 934 C 745 942, 725 958, 742 ${968 + m * 25} C 735 ${985 + m * 45}, 742 ${1000 + m * 48}, 757 ${1010 + m * 46} C 752 ${1030 + m * 44}, 768 ${1040 + m * 44}, 765 ${1060 + m * 40} C 762 ${1112 + m * 32}, 700 ${1130 + m * 24}, 650 ${1122 + m * 14} C 570 1095, 515 1010, 520 905 Z`;
function hombre(t, { m = 0, rojo = 0, hinch = 0, puff = 0, ojo = 1, ceja = 0, mira = 0, conBarba = true, rizos = false, nz = 0, gorra = false } = {}) {
  const pl = color(PIEL, "#f2604f", rojo), ps = color(PIEL2, "#b8352f", rojo); if ((t * 1000 | 0) % 3700 < 110) ojo = Math.min(ojo, 0.05);
  const ab = 30 * ojo; // párpado
  let ojoS;
  if (ojo < 0.12) ojoS = linea("M 640 742 Q 676 762 708 738", TINTA, 9) + linea("M 636 752 L 622 760 M 640 764 L 628 776", TINTA, 6);
  else { const e = `M 632 745 Q 668 ${745 - ab * 1.5} 706 740 Q 700 ${745 + ab * 1.2} 664 ${745 + ab * 1.1} Q 642 ${745 + ab * 0.6} 632 745 Z`; ojoS = `<clipPath id="oj"><path d="${e}"/></clipPath><path d="${e}" fill="#fff"/><g clip-path="url(#oj)">${circ(684 + mira * 10, 744, 19, "#3f7fa8")}${circ(688 + mira * 10, 744, 10, TINTA)}${circ(692 + mira * 10, 737, 4.5, "#fff")}</g><path d="${e}" fill="none" ${TT}/>` + linea(`M 628 742 Q 668 ${740 - ab * 1.55} 710 738`, TINTA, 11); }
  return toon(TORSO, ROPA, ROPA2, { dx: 60, dy: 0, dentro: linea("M 120 1560 C 150 1700, 140 1900, 150 2200 M 700 1420 C 730 1560, 735 1700, 730 1900", ROPA2, 9) })
    + toon(cara(m, hinch, puff, nz), pl, ps, { dx: 46, dy: -18, dentro: circ(640, 860, 62, color("#ef8a6c", "#d5362f", rojo), `opacity=".55"`) })
    + linea("M 300 1238 C 380 1335, 560 1330, 618 1242", TINTA, 40) + linea("M 300 1238 C 380 1335, 560 1330, 618 1242", CUELLO, 26)
    + (conBarba ? toon(barba(m), PELO, PELO2, { dx: 18, dy: -12, w: 6 }) : "")
    + (puff > 0 ? toon(`M 560 ${960} C 560 ${900 - puff * 20}, 640 ${860 - puff * 20}, 705 ${890 - puff * 10} C 745 ${915}, 745 ${985 + puff * 10}, 700 ${1010 + puff * 10} C 640 ${1040 + puff * 10}, 565 1020, 560 960 Z`, pl, ps, { dx: 20, dy: -18, w: 6, dentro: `<ellipse cx="672" cy="925" rx="26" ry="14" fill="#fff" opacity=".55" transform="rotate(-24 672 925)"/>` }) : "")
    + (m > 0.15 ? `<path d="M 752 966 C 715 ${972}, 690 ${985 + m * 8}, 688 ${995 + m * 20} C 700 ${1015 + m * 36}, 735 ${1018 + m * 44}, 756 ${1004 + m * 46} Z" fill="#6d1420" ${TT}/>` : linea("M 772 962 C 745 968, 722 970, 704 962", TINTA, 7))
    + g(`translate(${-nz * 22} 0)`, linea("M 772 888 C 752 876, 738 884, 742 900", TINTA, 6))
    + toon("M 418 770 C 405 715, 475 700, 498 745 C 512 790, 488 850, 455 858 C 430 860, 425 820, 418 770 Z", pl, ps, { dx: 14, dy: -8, w: 7 }) + linea("M 445 765 C 455 740, 482 752, 474 785 C 470 800, 455 800, 458 822", ps, 8)
    + ojoS + linea(`M 618 ${684 + ceja * 10} C 650 ${656 - ceja * 4}, 690 ${656 + ceja * 26}, 722 ${676 + ceja * 34}`, PELO2, 21)
    + (rizos ? linea("M 626 724 L 608 712 M 634 716 L 620 700", TINTA, 7) + circ(452, 880, 15, "#ffd23f", TT) + toon(PELOd, PELO, PELO2, { dx: 30, dy: -30, dentro: RIZOS() }) : toon(PELOd, PELO, PELO2, { dx: 26, dy: -26, dentro: linea("M 260 900 C 200 800, 230 640, 330 560 M 330 880 C 270 780, 310 660, 420 590 M 480 480 C 560 430, 680 440, 750 490", PELO2, 8) + linea("M 330 540 C 400 480, 480 460, 560 462", CUELLO_BRILLO, 14) }))
    + (gorra ? toon("M 205 640 C 200 430, 400 350, 520 372 C 690 372, 830 420, 822 560 C 800 590, 770 580, 745 560 C 600 500, 380 520, 205 640 Z", "#e8453c", "#a82620", { dx: 26, dy: -20, dentro: `<path d="M 400 340 C 360 440, 350 520, 345 600 L 560 560 C 560 470, 540 400, 520 340 Z" fill="#ffd23f"/>` }) + toon("M 770 520 C 850 520, 925 560, 930 594 C 870 600, 800 596, 762 574 Z", "#3f7fd6", "#2a5aa0", { dx: 10, dy: -8 }) + g("translate(492 372)", linea("M 0 0 V -44", TINTA, 12) + g(`scale(${Math.cos(t * 9).toFixed(3)} 1)`, toon("M 0 -50 C 40 -84, 120 -78, 130 -52 C 120 -28, 40 -30, 0 -50 C -40 -84, -120 -78, -130 -52 C -120 -28, -40 -30, 0 -50 Z", "#4fc46a", "#2f9148", { dx: 6, dy: -6 }))) : "")
    + (gorra ? [[615, 838], [645, 822], [672, 845], [640, 862]].map(([x, y]) => circ(x, y, 6, PIEL2)).join("") : "");
}
// mano que pellizca la nariz, con su brazo. k: 0 abajo → 1 en la nariz
function manoPinza(k, t, parte = "") {
  const x = mez(1120, 0, k), y = mez(640, 0, k), ded = (d, w = 46) => tubo(d, w, PIEL, PIEL2, TINTA, 7);
  return g(`translate(${x} ${y})`, (parte === "mano" ? "" : tubo("M 936 1120 L 916 1030", 96, PIEL, PIEL2) + tubo("M 400 1500 C 640 1760, 900 1660, 985 1420 L 928 1110", 168, ROPA, ROPA2) + (parte ? "" : circ(372, 1478, 104, ROPA))) + (parte === "brazo" ? "" : toon("M 852 930 C 850 870, 930 840, 985 872 C 1035 905, 1030 1000, 985 1050 C 945 1085, 880 1070, 862 1030 C 845 1000, 850 960, 852 930 Z", PIEL, PIEL2, { dx: -14, dy: -12 })
    + ded("M 985 905 C 950 880, 925 905, 935 932", 44) + ded("M 1000 950 C 965 930, 930 950, 942 975", 44) + ded("M 995 998 C 962 980, 930 995, 940 1018", 42)
    + ded("M 925 885 C 885 838, 850 834, 806 846", 46) + ded("M 890 985 C 870 940, 850 912, 812 893", 48) + linea("M 812 838 Q 800 846 806 856", PIEL2, 5)));
}
// ---------- radiografía ----------
const VIA_N = "M 768 896 C 745 850, 660 812, 590 838 C 530 860, 508 920, 505 1000 C 503 1060, 512 1110, 522 1160", VIA_B = "M 742 966 C 680 948, 590 950, 512 985", TRAQ = "M 522 1160 C 528 1250, 510 1340, 470 1440";
const PULMON = (k) => { const e = k * 34; return `M 448 ${1420 - e * 0.5} C 350 ${1390 - e}, ${215 - e} ${1500 - e}, ${190 - e} 1700 C ${178 - e} 1830, ${210 - e} ${1900 + e}, ${290} ${1880 + e} C 400 ${1850 + e}, 560 ${1850 + e}, ${640 + e} ${1890 + e} C ${715 + e} ${1890 + e}, ${715 + e} 1760, ${680 + e} 1640 C ${640 + e} ${1510 - e}, 560 ${1400 - e}, 498 ${1430 - e * 0.5} C 480 1470, 462 1470, 448 ${1420 - e * 0.5} Z`; };
const RUTA = [[380, 1700], [450, 1520], [485, 1400], [522, 1240], [520, 1130], [504, 1030], [515, 930], [590, 845], [690, 840], [768, 892]], RUTAB = [[380, 1700], [450, 1520], [485, 1400], [522, 1240], [520, 1130], [506, 1040], [530, 980], [640, 952], [745, 966]];
const HOYO = [540, 1108];
function radio(t, { pres = 0, aire = 0, hinch = 0, m = 0, puff = 0, hoyo = 0, pulmon = 0, vias = true, brazo = 0, flujo = null } = {}) {
  const PS = [[0, "#9fe9ff"], [0.28, "#ffe680"], [0.6, "#ffa030"], [1, "#ff4a3d"]], ip = pres >= 0.6 ? 2 : pres >= 0.28 ? 1 : 0, A1 = color(PS[ip][1], PS[ip + 1][1], (pres - PS[ip][0]) / (PS[ip + 1][0] - PS[ip][0])), w = 40 + pres * 22 + Math.sin(t * 40) * pres * 4;
  const B = "#123a6b", B2 = "#0d2b54", L = "#8fe4ff", HU = "#eaf4f7", HU2 = "#a9c6d6";
  const q = (d) => toon(d, B, B2, { dx: 50, dy: -14, tinta: L, w: 8 });
  let s = q(TORSO) + q(cara(m, hinch, puff)) + `<path d="${PELOd}" fill="${B2}" stroke="${L}" stroke-width="6" opacity=".9"/>`;
  // cráneo, mandíbula, dientes
  s += toon("M 300 890 C 225 800, 240 640, 330 570 C 440 500, 620 510, 690 590 C 720 640, 712 690, 716 730 C 730 760, 742 800, 738 835 C 715 850, 720 890, 712 915 L 600 918 C 560 900, 540 880, 500 905 C 440 935, 350 930, 300 890 Z", HU, HU2, { dx: 24, dy: -18, w: 6 }) + `<path d="M 612 735 C 615 690, 690 690, 695 735 C 695 785, 625 790, 612 735 Z" fill="${B2}" ${TT}/><path d="M 722 800 C 738 815, 736 840, 712 842 C 700 830, 705 810, 722 800 Z" fill="${B2}"/>`;
  s += g(`translate(0 ${m * 40})`, toon("M 560 925 C 545 1000, 590 1070, 660 1085 C 710 1095, 742 1080, 738 1045 C 734 1020, 728 1005, 722 992 L 615 1000 C 600 980, 590 950, 590 925 Z", HU, HU2, { dx: 14, dy: -10, w: 6 }) + [0, 1, 2, 3, 4].map((i) => rect(622 + i * 20, 974, 18, 24, "#fff", 5, `stroke="${TINTA}" stroke-width="4"`)).join(""));
  s += [0, 1, 2, 3, 4].map((i) => rect(620 + i * 19, 912, 17, 24, "#fff", 5, `stroke="${TINTA}" stroke-width="4"`)).join("");
  for (let i = 0; i < 16; i++) { const y = 960 + i * 62, x = 395 - Math.sin(i * 0.36) * 42 - i * 9; s += `<rect x="${x - 38}" y="${y}" width="76" height="46" rx="14" fill="${i % 2 ? HU : "#dcebf1"}" ${TT}/><path d="M ${x - 38} ${y + 14} l -34 18 l 34 6 Z" fill="${HU2}" stroke="${TINTA}" stroke-width="5"/>`; }
  s += toon(PULMON(pulmon), "#ff8fa6", "#cf4f72", { dx: 30, dy: -24, w: 8, dentro: linea("M 470 1440 C 400 1500, 340 1600, 300 1740 M 470 1440 C 530 1520, 580 1620, 610 1740 M 380 1540 C 330 1560, 280 1590, 250 1640 M 545 1560 C 590 1570, 630 1610, 650 1650 M 335 1650 C 370 1700, 380 1760, 380 1800 M 585 1650 C 550 1700, 540 1760, 545 1800", "#a93356", 13) });
  for (let i = 0; i < 6; i++) s += linea(`M ${205 - i * 8} ${1480 + i * 78} C 330 ${1410 + i * 76}, 590 ${1430 + i * 78}, ${730 + i * 8} ${1560 + i * 74}`, TINTA, 27, `opacity=".55"`) + linea(`M ${205 - i * 8} ${1480 + i * 78} C 330 ${1410 + i * 76}, 590 ${1430 + i * 78}, ${730 + i * 8} ${1560 + i * 74}`, HU, 15, `opacity=".8"`);
  // vías respiratorias
  if (!vias) return s;
  for (const [c, e] of [[TINTA, 20], [A1, 0]]) s += linea(TRAQ, c, w + 8 + e) + linea(VIA_B, c, w - 2 + e) + linea(VIA_N, c, w + e);
  s += linea(TRAQ, "#ffffff", 9, `opacity=".55" transform="translate(-14 0)"`) + linea(VIA_N, "#ffffff", 8, `opacity=".5" transform="translate(-8 -8)"`);
  for (let i = 0; i < 9; i++) s += linea(`M ${506 - Math.max(0, i - 4) * 6} ${1190 + i * 26} q 22 9 40 0`, TINTA, 6, `opacity=".45"`);
  // aire: partículas que suben desde los pulmones
  if (aire > 0) for (let i = 0; i < 46; i++) { const ruta = i % 3 ? RUTA : RUTAB, v = flujo ?? 0.9, f = (azar(i) + t * v) % 1, tope = pres > 0 ? 0.97 : 1, [x, y] = enRuta(ruta, f * tope), j = (azar(i + 99) - 0.5) * (f < 0.2 ? 200 : 26); s += circ(x + j + Math.sin(t * 50 + i) * pres * 6, y + (azar(i + 50) - 0.5) * 22, 7 + azar(i + 7) * 6, "#fff", `opacity="${aire * 0.95}" stroke="${pres > 0.5 ? "#a11" : "#1d7fb0"}" stroke-width="4"`); }
  if (hoyo > 0) { const [x, y] = HOYO; s += g(`translate(${x} ${y}) scale(${hoyo}) translate(${-x} ${-y})`, `<path d="M ${x - 12} ${y - 46} L ${x + 16} ${y - 28} L ${x + 12} ${y - 10} L ${x + 34} ${y + 2} L ${x + 12} ${y + 14} L ${x + 20} ${y + 34} L ${x - 8} ${y + 46} L ${x - 20} ${y + 16} L ${x - 10} ${y} L ${x - 24} ${y - 20} Z" fill="#5b0712" ${TT}/>`); }
  return s;
}
const conRadio = (r, x, y, normal, rx) => r <= 0 ? normal : `${normal}<clipPath id="rx"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#rx)">${rx}</g>` + (r < 1700 ? `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#bff4ff" stroke-width="16" opacity=".9"/>` : "");
// ---------- fondos ----------
const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
const nube = (x, y, s) => g(`translate(${x} ${y}) scale(${s})`, `<path d="M 0 60 C -50 60, -50 0, 5 5 C 15 -45, 90 -45, 100 0 C 150 -15, 175 60, 120 60 Z" fill="#fff" ${TT}/>`);
function calle(t) {
  let s = `<defs>${grad("ci", "#6fc3ee", "#d8f1fb")}</defs>` + rect(-900, -400, 3000, 2000, "url(#ci)") + nube(40 + t * 9, 330, 1.5) + nube(820 + t * 6, 480, 1.1) + nube(-420 + t * 7, 560, 1.3);
  // torre del reloj
  s += g("translate(960 560)", rect(-70, 0, 140, 900, "#d9a94e", 0, TT) + `<path d="M -84 0 L 84 0 L 0 -190 Z" fill="#4b6a8a" ${TT}/>` + circ(0, 85, 52, "#fff8e6", TT) + linea("M 0 85 L 0 50 M 0 85 L 26 98", TINTA, 7) + [0, 1, 2, 3].map((i) => rect(-38, 180 + i * 110, 26, 74, "#8a6427", 10) + rect(12, 180 + i * 110, 26, 74, "#8a6427", 10)).join(""));
  const cs = ["#c8553d", "#e8dcc4", "#b5483a", "#d98a5b", "#c8553d", "#e8dcc4", "#b5483a"];
  cs.forEach((c, i) => { const x = -760 + i * 330; s += rect(x, 1010, 330, 700, c, 0, TT) + `<path d="M ${x - 12} 1010 L ${x + 165} 860 L ${x + 342} 1010 Z" fill="#55607a" ${TT}/>` + rect(x + 235, 850, 46, 110, "#9c4a36", 0, TT); for (const [a, b] of [[50, 1070], [195, 1070], [195, 1310]]) s += rect(x + a, b, 86, 130, "#bfe6f5", 4, TT) + linea(`M ${x + a + 43} ${b} v 130 M ${x + a} ${b + 65} h 86`, TINTA, 5); s += rect(x + 48, 1310, 94, 210, ["#1d5fa8", "#c22f2f", "#1f7a50"][i % 3], 6, TT) + circ(x + 126, 1420, 7, "#ffd23f"); });
  s += rect(-900, 1520, 3000, 120, "#c9ccd6", 0, TT) + rect(-900, 1640, 3000, 900, "#5b6072", 0, TT);
  // autobús de dos pisos
  const bx = 1500 - (t - 3.8) * 300; s += g(`translate(${bx} 1180)`, rect(0, 0, 720, 400, "#d9262e", 34, TT) + rect(0, 330, 720, 70, "#a5161f", 20) + [0, 1, 2, 3, 4].map((i) => rect(34 + i * 134, 34, 112, 110, "#c9eefb", 12, TT) + rect(34 + i * 134, 196, 112, 110, "#c9eefb", 12, TT)).join("") + [140, 570].map((x) => circ(x, 405, 62, "#23242e", TT) + circ(x, 405, 26, "#b9bdc9")).join(""));
  return s;
}
function sala(t, a = "#f2b134", b = "#d98b1f") {
  let s = rect(-900, -600, 3000, 3200, a); for (let i = -6; i < 16; i++) s += rect(i * 150, -600, 74, 2100, b, 0, `opacity=".28"`);
  s += g("translate(70 520)", rect(-20, -20, 300, 420, "#fff", 8, TT) + rect(10, 10, 240, 360, "#8ad0ee", 0, TT) + nube(40, 90, 0.8) + linea("M 130 10 V 370 M 10 190 H 250", "#fff", 14)) + g("translate(850 560)", rect(0, 0, 250, 210, "#7a4a21", 6, TT) + rect(22, 22, 206, 166, "#e6f4d8") + `<path d="M 22 188 L 90 90 L 140 150 L 175 110 L 228 188 Z" fill="#5aa469"/>`);
  return s + rect(-900, 1460, 3000, 60, "#fff3d6", 0, TT) + rect(-900, 1520, 3000, 1300, "#b5651d", 0, TT);
}
function rayosX(t, c1 = "#0b1f45", c2 = "#163a78") { // fondo de laboratorio con cuadrícula
  let s = `<defs><radialGradient id="rf" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient></defs>` + rect(-1400, -900, 4200, 4200, "url(#rf)"), d = ""; for (let i = -8; i < 20; i++) d += `M ${i * 130} -900 V 3200 M -1200 ${i * 130 + 200} H 2400 `;
  return s + linea(d, "#5fb7ff", 3, `opacity=".16"`);
}
const parque = (t) => `<defs>${grad("pq", "#58c4f2", "#d3f5ff")}</defs>` + rect(-900, -600, 3000, 2400, "url(#pq)") + circ(900, 560, 110, "#ffd23f", TT) + nube(60 + t * 4, 480, 1.4) + nube(600 + t * 3, 640, 1) + `<path d="M -900 1420 C -300 1200, 200 1300, 600 1400 C 1000 1480, 1500 1280, 2100 1400 V 2600 H -900 Z" fill="#62b84e" ${TT}/>` + [[-120, 1290, 1], [985, 1330, 1.15], [1250, 1300, 0.9]].map(([x, y, s]) => g(`translate(${x} ${y}) scale(${s})`, rect(-24, -60, 48, 220, "#8a5a2b", 8, TT) + `<path d="M 0 -330 C 120 -330, 170 -190, 110 -130 C 120 -40, -120 -40, -110 -130 C -170 -190, -120 -330, 0 -330 Z" fill="#3f9142" ${TT}/>`)).join("");
// manómetro
function manometro(x, y, k, esc, t) { const a = mez(-120, 118, k) + Math.sin(t * 45) * k * 5, ar = (a0, a1, c) => { const p = (q) => [Math.sin((q * Math.PI) / 180) * 122, -Math.cos((q * Math.PI) / 180) * 122].map((v) => v.toFixed(1)).join(" "); return linea(`M ${p(a0)} A 122 122 0 0 1 ${p(a1)}`, c, 30).replaceAll('"round"', '"butt"'); };
  return g(`translate(${x} ${y}) scale(${esc})`, circ(0, 0, 172, "#dfe7ef", `stroke="${TINTA}" stroke-width="10"`) + circ(0, 0, 148, "#fff", TT) + ar(-120, -40, "#4fc46a") + ar(-40, 40, "#ffc531") + ar(40, 120, "#f0453a") + g(`rotate(${a})`, `<path d="M -11 16 L 0 -112 L 11 16 Z" fill="${TINTA}"/>`) + circ(0, 0, 20, "#f0453a", TT)); }
const aspa = (x, y, k, r = 54) => k <= 0 ? "" : g(`translate(${x} ${y}) scale(${k})`, linea(`M ${-r} ${-r} L ${r} ${r} M ${r} ${-r} L ${-r} ${r}`, TINTA, 46) + linea(`M ${-r} ${-r} L ${r} ${r} M ${r} ${-r} L ${-r} ${r}`, "#ff3b30", 28));
const destello = (t, a, d = 0.16) => (t >= a && t < a + d ? rect(0, 0, 1080, 1920, "#fff", 0, `opacity="${0.95 * (1 - (t - a) / d)}"`) : "");
const temblor = (t, a) => `translate(${(Math.sin(t * 91) * a).toFixed(1)} ${(Math.cos(t * 77) * a).toFixed(1)})`;
const gotas = (t, x, y, cerr) => Array.from({ length: 7 }, (_, i) => { const a = -0.5 + i * 0.22, r = 60 + ((t * 2 + azar(i)) % 1) * 90; return linea(`M ${x + Math.cos(a) * r} ${y + Math.sin(a) * r} l ${Math.cos(a) * 28} ${Math.sin(a) * 28}`, "#fff", 9); }).join("");

const RIZOS = () => Array.from({ length: 46 }, (_, i) => { const x = 130 + azar(i) * 620, y = 370 + azar(i + 60) * 560; return linea(`M ${x} ${y} q 16 -26 36 -6 q 12 20 -10 26`, PELO2, 7); }).join("");
const AFRO = "M 300 985 C 180 1000, 90 900, 110 790 C 60 690, 110 560, 200 520 C 220 410, 350 340, 450 365 C 550 300, 700 340, 740 430 C 800 480, 790 560, 735 600 C 700 600, 640 600, 580 610 C 560 660, 560 700, 545 735 C 530 720, 515 715, 500 740 C 470 700, 420 740, 435 800 C 440 850, 420 900, 400 930 C 380 970, 340 990, 300 985 Z";
