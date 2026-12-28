// Wer ist gerade in welchem Zimmer? Gespeichert in stand.wo: { wer: { o: Zimmer, x, y, n: Stelle } }
import { stand, speichere } from './kern.js';
const HEIM = { lewin: 'wohnzimmer', lotte: 'kueche' };
export const IMHAUS = ['kinderzimmer', 'kueche', 'bad', 'wohnzimmer', 'esszimmer', 'katzenzimmer', 'dachboden', 'ankleide'];
const zuletzt = {};                                                              // vom Kind gesetzt: bleibt dann eine Weile dort
export const woIst = w => stand.wo[w]?.o || HEIM[w];
export function setzeWo(w, o, mehr = {}, vomKind = false) { stand.wo[w] = { o, ...mehr }; if (vomKind) zuletzt[w] = performance.now(); speichere(); }
export const darfWeg = w => !zuletzt[w] || performance.now() - zuletzt[w] > 180000;
/** Figuren, die in einem Zimmer wohnen, an ihren Platz stellen. */
export function gaesteIn(name, welt, erster) {
  const l = welt.puppen.filter(p => p.wer !== 'helena' && woIst(p.wer) === name), frei = [erster, [430, 905], [1180, 905], [880, 885]].filter(Boolean);
  for (const p of l) { const g = stand.wo[p.wer] || {}, [x, y] = g.x ? [g.x, g.y] : frei.shift(); if (g.x) frei.sort((a, b) => Math.abs(b[0] - g.x) - Math.abs(a[0] - g.x)); Object.assign(p, { x, y, ziel: null, sicht: 'vorn', dreh: 1, an: null, platz: null, getragen: null, hoehe: 0 }); }
  return l;
}
/** Beim Verlassen merken, wo alle stehen oder sitzen. */
export function merkeOrte(raum) { if (!IMHAUS.includes(raum.name) && raum.name !== 'eigenes') return; for (const p of raum.gaeste) if (p.x > 150 && p.x < 1450) stand.wo[p.wer] = { o: raum.name, x: Math.round(p.x), y: Math.round(p.y), ...(p.an && p.an.s.pose !== 'flug' ? { n: p.an.n } : {}) }; speichere(); }
