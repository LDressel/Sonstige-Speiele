// Zimmer, die man selbst einrichtet: das eigene Zimmer im Baumhaus und die drei Schlosszimmer. Gespeichert: { w: Wand, b: Boden, m: Möbel }
import { stand } from './kern.js';
import { SCHLOSSZIMMER, SCHLOSSREGAL } from '../daten/schloss.js';
import { REGAL } from '../daten/moebel.js';
export const istSchlosszimmer = n => n in SCHLOSSZIMMER, istSchloss = n => n === 'schlosshalle' || istSchlosszimmer(n), istHeim = n => n === 'eigenes' || istSchlosszimmer(n);
export function heim(n) {
  if (!istSchlosszimmer(n)) return stand.eigenes; const S = SCHLOSSZIMMER[n];
  return stand.schloss[n] ||= { w: S.w, b: S.b, m: S.m.map(([n, x, y]) => ({ n, x, y, d: 1, g: 1 })) };
}
export const regalIn = n => istSchlosszimmer(n) ? SCHLOSSREGAL : REGAL;
