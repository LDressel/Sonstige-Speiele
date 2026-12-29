// Was in Ostereiern, unter Laub, in Blumen und im Eis steckt. Spätestens jeder dritte Fund enthält einen Schlüssel, der noch gebraucht wird.
import { ctx, male, lage, klang, sage, spricht, stand, speichere, sicht, B } from './kern.js';
import { schatten } from './figuren.js';
import { streue, klemme, zufall, gibMuenzen, verdiene, maleMittig, glatt } from './effekte.js';
import { EINHOERNER } from '../daten/einhoerner.js';
import { fehlende } from './einhorn.js';

/** art: { tier: Bild, tierKlang, dinge: [lose Sachen], satz: { muenze, tier, ding } }. Ohne tier gibt es nur Schlüssel oder Münze. */
export function macheFund(raum, welt, art) {
  const flug = [], tiere = [], mass = y => (y - raum.hz) / (raum.fy - raum.hz), leise = id => { if (id && !spricht()) sage(id); };
  return {
    gib(x, boden) {
      const y = boden - 60, l = fehlende(); stand.funde++;
      if (l.length && (stand.funde >= 3 || Math.random() < .3)) { const n = l[Math.floor(Math.random() * l.length)]; stand.funde = 0; stand.bund[n] = (stand.bund[n] || 0) + 1; speichere(); flug.push({ n, x, y, t: 0 }); klang.zauber(); streue('stern', x, y, 16, { v: 280 }); const o = Object.keys(EINHOERNER).find(w => stand.entdeckt[w] && !stand.frei.includes(w) && EINHOERNER[w].form === n); sage(o ? ['schluessel_' + n, 'wo_' + EINHOERNER[o].o] : 'schluessel_' + n); raum.freude(2.5); return 'schluessel'; }
      speichere(); const r = Math.random();
      if (r < .45 || (!art.tier && r < .7)) { verdiene(1); gibMuenzen(1, x - welt.kamera, y, { zaehlen: false }); leise(art.satz.muenze); return 'muenze'; }
      if (!art.tier) { leise(art.satz.ding); return null; }
      if (r < .75) { tiere.push({ x, y: boden, t: 0, d: x > 800 ? -1 : 1 }); klang[art.tierKlang](); leise(art.satz.tier); return 'tier'; }
      const o = raum.sachen.neuesDing(art.dinge[Math.floor(Math.random() * art.dinge.length)], x, y); raum.sachen.lege(o, x + 60, Math.max(890, boden)); klang.blume(); streue('herz', x, y, 8); leise(art.satz.ding); return 'ding';
    },
    tick(dt) {
      for (let i = flug.length - 1; i >= 0; i--) if ((flug[i].t += dt) > 2.1) { flug.splice(i, 1); klang.klimper(); welt.schluesselNeu(); }
      for (let i = tiere.length - 1; i >= 0; i--) { const k = tiere[i]; k.t += dt; if (k.t > 1) k.x += k.d * 170 * dt; if (k.t > 7) tiere.splice(i, 1); }
    },
    figuren: () => tiere.map(k => [k.y, { male() { const m = mass(k.y) * (art.tierGross || .62), h = Math.abs(Math.sin(k.t * 8)) * 34 * m + (art.fliegt ? 70 + 40 * Math.min(3, k.t) : 0); schatten(k.x, k.y - 3, 42 * m, .4); ctx.save(); ctx.globalAlpha = Math.min(1, 7 - k.t); ctx.translate(k.x, k.y - h); ctx.scale(m * -k.d, m); const l = lage(art.tier); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male(art.tier); ctx.restore(); } }]),
    maleVorn() { for (const k of flug) { const e = glatt(klemme((k.t - 1.2) / .85, 0, 1)), zx = welt.kamera + Math.min(B - 92, (B + sicht.breite) / 2 - 92), x = k.x + (zx - k.x) * e, y = k.y - Math.min(1, k.t * 2) * 130 + (82 - k.y + 130) * e, s = Math.min(1, k.t * 3) * (150 - 85 * e); maleMittig('einhorn_d_schluessel_' + k.n, x, y, s, Math.sin(k.t * 5) * .25); } },
  };
}
