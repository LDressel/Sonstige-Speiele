// Kleine Filzteilchen, Federn und die Münzen, die zum Zähler fliegen
import { aufLeinwand, ctx, male, lage, klang, sage, stand, speichere, sicht, B } from './kern.js';
export const zufall = (a, b) => a + Math.random() * (b - a), klemme = (x, a, b) => Math.max(a, Math.min(b, x));
export const glatt = t => t * t * (3 - 2 * t);
const teilchen = [];
const NAME = { herz: 'zimmer_p_herz', stern: 'zimmer_p_stern', punkt: 'zimmer_p_punkt' }, bild = art => NAME[art] || (art.includes('_d_') ? art : 'zauber_d_p_' + art);
export function streue(art, x, y, n = 6, { v = 170, hoch = 120, g = 260, gross = .8, dauer = 1.1 } = {}) {
  for (let i = 0; i < n; i++) { const a = zufall(0, 6.28), k = zufall(.4, 1) * v; teilchen.push({ art, x, y, vx: Math.cos(a) * k, vy: Math.sin(a) * k - hoch, g, w: zufall(-.6, .6), vw: zufall(-3, 3), s: zufall(.6, 1) * gross, t: 0, d: dauer * zufall(.8, 1.2) }); }
}
/** Ein einzelnes Teilchen mit fester Richtung: Dampf, Tropfen, Noten, Blasen. */
export function steige(art, x, y) {
  const o = { dampf: [18, -85, -8, 1.9, 1], blase: [30, -70, -10, 2.3, .8], tropfen: [14, 130, 520, .75, .8], note: [45, -110, 0, 2, 1], funke: [40, -120, 10, 1, .8], stern: [30, -80, 0, 1.6, .5], herz: [30, -80, 0, 1.6, .6], punkt: [40, -90, 60, 1.2, .5], pflege_d_milchtropfen: [5, 190, 560, .45, .9], pflege_d_kruemel: [60, -90, 560, .7, .9] }[art] || [30, -80, 0, 1.6, .6];
  teilchen.push({ art, x, y, vx: zufall(-o[0], o[0]), vy: o[1], g: o[2], w: 0, vw: art === 'tropfen' ? 0 : zufall(-.7, .7), s: zufall(.6, 1.1) * o[4], t: 0, d: o[3] * zufall(.8, 1.2) });
}
export function maleTeilchen(dt) {
  for (let i = teilchen.length - 1; i >= 0; i--) {
    const p = teilchen[i]; p.t += dt; if (p.t > p.d) { teilchen.splice(i, 1); continue; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.vy += p.g * dt; p.vx *= 1 - dt * 1.5; p.w += p.vw * dt; const q = p.t / p.d, s = p.s * Math.min(1, q * 7) * (q > .7 ? (1 - q) / .3 : 1);
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.w); ctx.scale(s, s); male(bild(p.art)); ctx.restore();
  }
}
export const raeumeAuf = () => { teilchen.length = 0; };
export const kasten = (n, rand = 0) => { const l = lage(n); return (x, y) => x > l.x - rand && x < l.x + l.w + rand && y > l.y - rand && y < l.y + l.h + rand; };
export const mitte = n => { const l = lage(n); return [l.x + l.w / 2, l.y + l.h / 2]; };
/** Alles um einen Punkt stauchen und drehen. */
export function mitFeder(px, py, stauch, dreh, f) { ctx.save(); ctx.translate(px, py); ctx.rotate(dreh); ctx.scale(1 + stauch * .5, 1 - stauch); ctx.translate(-px, -py); f(); ctx.restore(); }
/** Bild auf einen Mittelpunkt mit fester Größe zeichnen (für Karten und Knöpfe). */
export function maleMittig(name, x, y, gross, dreh = 0) { const l = lage(name), s = gross / Math.max(l.w, l.h); ctx.save(); ctx.translate(x, y); ctx.rotate(dreh); ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(name); ctx.restore(); }

/* ---------- Münzen: einzeln abzählbar, mit Stimme ---------- */
const muenzen = []; let zaehler = () => {};
export const beiMuenze = f => { zaehler = f; };
/** Raumwechsel: Was noch fliegt, ist längst gutgeschrieben. */
export const muenzenWeg = () => { muenzen.length = 0; };
export const muenzenUnterwegs = () => muenzen.length > 0;
/** n Münzen erscheinen in einer Reihe um (x, y), werden vorgezählt und fliegen zum Zähler. Gutgeschrieben wird sofort. */
/** Münzen sofort gutschreiben und speichern, damit nichts verloren geht, wenn das Kind weitergeht. gibMuenzen zeigt sie danach. */
export function verdiene(n) { stand.muenzen += n; speichere(); }
export function gibMuenzen(n, x, y, { zaehlen = true, abstand = 140 } = {}) {
  const takt = zaehlen ? .85 : .25;
  for (let i = 0; i < n; i++) muenzen.push({ i, x: klemme(x + (i - (n - 1) / 2) * abstand, 100, B - 100), y, t: -i * takt - .1, flug: (n - i) * takt + .7 + i * .22, da: false, zaehlen, letzter: i === n - 1 });
}
export function maleMuenzen(dt, bildMuenze) {
  const zx = Math.max(92, (B - sicht.breite) / 2 + 92), zy = 82;
  for (let i = muenzen.length - 1; i >= 0; i--) {
    const m = muenzen[i]; m.t += dt; if (m.t < 0) continue;
    if (!m.da) { m.da = true; klang.muenze(m.i); streue('stern', m.x, m.y, 4, { gross: .5 }); if (m.zaehlen) sage('zahl_' + (m.i + 1)); }
    const p = klemme((m.t - m.flug) / .6, 0, 1), e = glatt(p), pop = m.t < .3 ? Math.sin(m.t / .3 * 1.9) * 1.06 : 1, x = m.x + (zx - m.x) * e, y = m.y + (zy - m.y) * e - Math.sin(p * Math.PI) * 120, r = (62 - 29 * e) * pop;
    ctx.save(); ctx.translate(x, y); muenzeMitSchatten(bildMuenze, r); ctx.restore();
    if (p >= 1) { muenzen.splice(i, 1); klang.muenze(m.i); zaehler(); }
  }
}
let MUENZE = null;
/** Münze samt weichem Schatten, einmal vorgezeichnet. */
export function muenzeMitSchatten(bild, r) { if (!bild.naturalWidth) return; MUENZE ||= aufLeinwand(240, 240, () => { ctx.shadowColor = 'rgba(94,56,40,.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8; ctx.drawImage(bild, 30, 30, 180, 180); }); const s = r / 90; ctx.drawImage(MUENZE, -120 * s, -120 * s, 240 * s, 240 * s); }
