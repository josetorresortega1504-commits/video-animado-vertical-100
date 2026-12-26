// Piezas compartidas de los vídeos de datos curiosos (formato rápido: escenas a pantalla completa,
// cápsula de contexto arriba y subtítulos grandes en Anton con la palabra clave en amarillo).
import * as T from "../scripts/terror.mjs";
export { T };
export const { P, add, sfx, r3, BOCA, pose, sacudir, vidaPersonaje, latido, frase, icono, rng } = T;
export const MASCOTA = { camiseta: "#22c55e", pantalon: "#1e3a8a", pelo: "#3b2416", gorra: "#0f172a" };

/** Arranca un vídeo de datos. */
export function iniciar(dir, correcciones = {}) {
  T.iniciarTerror(dir, { estilo: "dato", correcciones });
  return T.fin();
}

/** Cielo de estrellas (determinista). */
export function estrellas(n = 120, semilla = 7) {
  const r = rng(semilla);
  return `<div class="estrellas">${Array.from({ length: n }, () => {
    const s = 2 + Math.round(r() * 4);
    return `<i style="left:${Math.round(r() * 1080)}px; top:${Math.round(r() * 1920)}px; width:${s}px; height:${s}px; opacity:${(0.3 + r() * 0.7).toFixed(2)}"></i>`;
  }).join("")}</div>`;
}

/** Número que cuenta de `desde` a `hasta` entre t0 y t1 (con separador de miles). */
export function contador(id, t0, t1, desde, hasta, { ease = "power2.out", sonido = true } = {}) {
  add(`(function(){ const o = {v:${desde}}; const el = document.querySelector("#${id}");
    tl.to(o, {v:${hasta}, duration:${r3(Math.max(0.3, t1 - t0))}, ease:"${ease}", onUpdate:function(){ el.textContent = Math.round(o.v).toLocaleString("es-ES"); }}, ${r3(t0)});
  })();`);
  if (sonido) sfx("rodillo", t0);
}

/** Escena final: tarjeta del canal y la mascota saludando. */
export function outro(t0, { canal = "EL RINCÓN DEL DATO", texto = "SÍGUENOS PARA MÁS" } = {}) {
  presentador(t0);
  T.escena("outro", `
    <div class="outro-fondo"></div>
    ${T.pj("outro-pj", "pjout", 430, 1420, 1.2, MASCOTA)}
    <div class="outro-canal" id="outro-canal">${canal}</div>
    <div class="outro-boton" id="outro-boton">${icono("bell", { size: 56, color: "#0a0a0a", stroke: 2.6 })} ${texto}</div>`, { fondo: "#0f172a" });
  T.cortar("outro", t0, { tipo: "seco" });
  T.aparecer("#outro-canal", t0 + 0.05, { desde: "scale:1.3", dur: 0.3, ease: "back.out(2)" });
  T.aparecer("#outro-boton", t0 + 0.35, { desde: "y:40", dur: 0.3, ease: "back.out(2)", sonido: "pop" });
  pose("pjout", t0 + 0.1, { bD: -150, aD: -30, boca: BOCA.abierta, dur: 0.25 });
  add(`tl.to("#pjout-anteD", {rotation:-30, svgOrigin:"161 240", duration:0.2, yoyo:true, repeat:5, ease:"sine.inOut"}, ${r3(t0 + 0.35)});`);
  vidaPersonaje("pjout", t0, T.fin(), 3);
  latido("#outro-boton", t0 + 1.2, 1.08);
}

/** El muñeco del canal como presentador: abre el vídeo en grande saludando y luego se queda abajo a la derecha,
 *  en su recuadro, hablando con la narración y gesticulando como si lo explicara. Se va al llegar el final (t1). */
export function presentador(t1) {
  const N = T.segs("narrador").filter((x) => x.ini < t1);
  if (!N.length) return;
  T.CAPAS.push(`<div id="pres" data-layout-ignore>
    <div class="pres-fondo"><i class="pres-luz"></i><div class="pres-escala">${T.pj("pres-pj", "pjp", 0, 0, 1, MASCOTA)}</div></div>
    <div class="pres-nombre">EL RINCÓN DEL DATO</div>
  </div>
  <div id="pres-cartel" data-layout-ignore>¡DATO CURIOSO!</div>`);
  const tIntro = Math.min(N[0].fin + 0.1, 3.2);
  // entrada: grande y centrado, saludando
  add(`tl.set("#pres", {x:-330, y:0, scale:1.2, transformOrigin:"50% 100%"}, 0);`);
  add(`tl.fromTo("#pres", {opacity:0, yPercent:40}, {opacity:1, yPercent:0, duration:0.35, ease:"back.out(1.8)", immediateRender:false}, 0.02);`);
  add(`tl.fromTo("#pres-cartel", {opacity:0, scale:1.6, rotation:-8, xPercent:-50}, {opacity:1, scale:1, rotation:-4, xPercent:-50, duration:0.3, ease:"back.out(2.4)", immediateRender:false}, 0.2);`);
  add(`tl.to("#pres-cartel", {opacity:0, y:-40, duration:0.2}, ${r3(tIntro - 0.2)});`);
  sfx("golpe", 0.2);
  pose("pjp", 0.1, { bD: -150, aD: -30, boca: BOCA.abierta, dur: 0.2 });
  add(`tl.to("#pjp-anteD", {rotation:-30, svgOrigin:"161 240", duration:0.2, yoyo:true, repeat:3, ease:"sine.inOut"}, 0.35);`);
  // a su sitio: abajo a la derecha
  add(`tl.to("#pres", {x:0, y:0, scale:1, duration:0.45, ease:"power3.inOut"}, ${r3(tIntro)});`);
  sfx("whoosh", tIntro);
  pose("pjp", tIntro, { bD: 0, aD: 0, bI: 0, aI: 0, dur: 0.3 });
  // habla con la narración y gesticula en cada frase
  T.voz("pjp", "narrador", 0, t1, { cerrada: BOCA.sonrisa });
  const GESTOS = [
    { bD: -150, aD: -40 },                       // dedo arriba: «fíjate»
    { bI: 35, bD: -35, aI: -75, aD: 75 },        // manos abiertas explicando
    { bD: -95, aD: -25 },                        // señala la escena
    { bI: 60, bD: -60, aI: -40, aD: 40 },        // «¡imagínate!»
  ];
  N.forEach((x, k) => {
    if (k === 0) return;
    const g = GESTOS[k % GESTOS.length], pregunta = /[¿?]/.test(x.texto);
    pose("pjp", x.ini + 0.05, { ...g, cejas: pregunta ? 7 : 0, dur: 0.25 });
    add(`tl.fromTo("#pres", {y:0}, {y:-14, duration:0.12, yoyo:true, repeat:1, ease:"power1.out", immediateRender:false}, ${r3(x.ini + 0.05)});`);
    if (x.fin - x.ini > 1.4) pose("pjp", x.fin - 0.35, { bI: 0, bD: 0, aI: 0, aD: 0, cejas: 0, dur: 0.3 });
  });
  vidaPersonaje("pjp", tIntro + 0.4, t1, 11);
  add(`tl.to("#pres", {opacity:0, y:120, duration:0.25, ease:"power2.in"}, ${r3(t1 - 0.25)});`);
}

export const CSS = `
#pres { position:absolute; left:690px; top:1440px; width:360px; height:440px; opacity:0; z-index:40; }
.pres-fondo { position:absolute; inset:0; border-radius:40px; overflow:hidden; border:9px solid #0a0a0a; box-shadow:0 14px 0 rgba(0,0,0,.35);
  background:radial-gradient(ellipse 80% 70% at 50% 40%, #fde047, #f59e0b 75%); }
.pres-luz { position:absolute; left:-40px; top:-60px; width:260px; height:260px; border-radius:50%; background:rgba(255,255,255,.35); }
.pres-escala { position:absolute; left:15px; top:16px; width:220px; height:480px; transform:scale(1.5); transform-origin:0 0; }
.pres-nombre { position:absolute; left:-6px; right:-6px; bottom:-6px; height:62px; border-radius:0 0 40px 40px; background:#0a0a0a; color:#facc15;
  font-family:"Anton", sans-serif; font-size:36px; line-height:62px; text-align:center; letter-spacing:1px; }
#pres-cartel { position:absolute; left:540px; top:1310px; padding:10px 34px 6px; border-radius:24px; background:#facc15; color:#0a0a0a; border:8px solid #0a0a0a;
  font-family:"Anton", sans-serif; font-size:64px; opacity:0; z-index:41; box-shadow:0 10px 0 #a16207; }

.estrellas { position:absolute; inset:0; }
.estrellas i { position:absolute; border-radius:50%; background:#fff; }
.outro-fondo { position:absolute; inset:0; background:radial-gradient(ellipse 70% 50% at 50% 55%, #1e3a8a, #0f172a 70%); }
.outro-canal { position:absolute; left:40px; right:40px; top:420px; text-align:center; font-family:"Anton", sans-serif; font-size:120px; line-height:1; color:#fff; opacity:0;
  -webkit-text-stroke:10px #000; paint-order:stroke fill; }
.outro-boton { position:absolute; left:190px; width:700px; top:640px; height:130px; border-radius:70px; background:#facc15; color:#0a0a0a; display:flex; align-items:center; justify-content:center; gap:18px;
  font-family:"Anton", sans-serif; font-size:62px; opacity:0; box-shadow:0 10px 0 #a16207; }
.num { font-family:"Anton", sans-serif; color:#fff; -webkit-text-stroke:10px #000; paint-order:stroke fill; text-align:center; position:absolute; }
.rot { position:absolute; font-family:"Anton", sans-serif; color:#facc15; -webkit-text-stroke:8px #000; paint-order:stroke fill; text-align:center; }
`;
