// Das Filzboot mit Helena, Lewin und Lotte: am Steg vor dem Haus, auf dem Meer und später am Strand.
import { ctx, male, B } from './kern.js';

/** Zeichnet eine Puppe von vorn mit den Füßen auf (0, 0), ohne ihren Platz im Zimmer zu verändern. */
export function malePuppe(p, x, y, g, ohneSchatten = false) {
  const q = { x: p.x, y: p.y, sicht: p.sicht, dreh: p.dreh, an: p.an, platz: p.platz, hand: p.hand, getragen: p.getragen, hoehe: p.hoehe, ohneSchatten: false };
  Object.assign(p, { x: 400, y: 930, sicht: 'vorn', dreh: 1, an: null, platz: null, hand: null, getragen: null, ohneSchatten });
  ctx.save(); ctx.translate(x, y); ctx.scale(g, g); ctx.translate(-400, -930); p.male(); ctx.restore(); Object.assign(p, q);
}
/** Himmel und sieben Wollwellen, die sich gegeneinander schieben. */
export function maleWellen(zeit, dazwischen = () => {}) {
  male('meer_himmel'); dazwischen();
  for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(B / 2 + Math.sin(zeit * (.32 + i * .035) + i * 2.1) * (10 + i * 4), Math.sin(zeit * .6 + i * 1.3) * (1 + i * .5)); ctx.scale(1.05, 1); ctx.translate(-B / 2, 0); male('meer_w' + i); ctx.restore(); }
}
/** Boot mit der Wasserlinie auf (0, 0). leute: Puppen von links nach rechts; huepf(i): wie hoch jemand gerade springt. */
export function maleBoot(leute = [], huepf = () => 0) {
  male('boot_d_hinten'); male('boot_d_mast');
  ctx.save(); ctx.beginPath(); ctx.rect(-400, -900, 800, 845); ctx.clip();
  leute.forEach((p, i) => malePuppe(p, [-104, 10, 124][i], [22, 29, 22][i] - huepf(i), [.39, .42, .39][i])); ctx.restore();
  male('boot_d_vorn'); male('boot_d_gischt');
}
