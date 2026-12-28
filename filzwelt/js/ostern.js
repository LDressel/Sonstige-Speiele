// Ostermarkt: versteckte Eier suchen. Spätestens jedes dritte Ei enthält einen Schlüssel, der noch gebraucht wird.
import { ctx, male, lage, klang, sage, spricht, stand, speichere, sicht, B } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, klemme, zufall, gibMuenzen, verdiene, maleMittig, glatt } from './effekte.js';
import { VERSTECKE, EIFARBEN, EINHOERNER } from '../daten/einhoerner.js';
import { fehlende, kaefigIn } from './einhorn.js';

const ZAHL = 8, misch = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
export function macheOstern(raum, welt) {
  const eier = [], flug = [], kueken = [], P = 'fruehling_d_', mass = y => (y - raum.hz) / (raum.fy - raum.hz); let zeit = 0;
  function verstecke() { eier.length = 0; misch(VERSTECKE).slice(0, ZAHL).forEach(([x, y, t], i) => eier.push({ x, y, gras: t === 'gras', tiefe: t === 'gras' ? y : t, c: EIFARBEN[(i + Math.floor(zeit)) % 5], f: new Feder(0, 160, 6), t: 0, auf: 0, dreh: zufall(-.22, .22), stupsIn: zufall(1, 12) })); }
  verstecke();
  function inhalt(e) {
    const x = e.x, y = e.y - 60, l = fehlende(); stand.funde++; const k = l.length && (stand.funde >= 3 || Math.random() < .3);
    if (k) { const n = l[Math.floor(Math.random() * l.length)]; stand.funde = 0; stand.bund[n] = (stand.bund[n] || 0) + 1; speichere(); flug.push({ n, x, y, t: 0 }); klang.zauber(); streue('stern', x, y, 16, { v: 280 }); const o = Object.keys(EINHOERNER).find(w => stand.entdeckt[w] && !stand.frei.includes(w) && EINHOERNER[w].form === n); sage(o ? ['schluessel_' + n, 'wo_' + EINHOERNER[o].o] : 'schluessel_' + n); raum.freude(2.5); return; }
    speichere(); const r = Math.random(); if (r < .45) { verdiene(1); gibMuenzen(1, x - welt.kamera, y, { zaehlen: false }); if (!spricht()) sage('ei_muenze'); } else if (r < .75) { kueken.push({ x, y: e.y, t: 0, d: x > 800 ? -1 : 1 }); klang.piep(); if (!spricht()) sage('ei_kueken'); } else { const o = raum.sachen.neuesDing('blume', x, y); raum.sachen.lege(o, x + 60, Math.max(890, e.y)); klang.blume(); streue('herz', x, y, 8); if (!spricht()) sage('ei_blume'); }
  }
  return {
    eier, verstecke, get uebrig() { return eier.filter(e => !e.auf).length; },
    tick(dt) {
      zeit += dt; for (const e of eier) { e.f.tick(dt); if (e.auf) { const v = e.auf; e.auf += dt; if (v < .55 && e.auf >= .55) { klang.knack(); streue('punkt', e.x, e.y - 60, 6, { gross: .5 }); inhalt(e); if (!eier.some(q => q.auf < .55)) setTimeout(() => { if (welt.szene === raum && !spricht()) sage('eier_alle'); }, 4200); } } else if ((e.stupsIn -= dt) < 0) { e.stupsIn = zufall(6, 14); e.f.v = 2.4; } }
      for (let i = flug.length - 1; i >= 0; i--) if ((flug[i].t += dt) > 2.1) { flug.splice(i, 1); klang.klimper(); welt.schluesselNeu(); } for (let i = kueken.length - 1; i >= 0; i--) { const k = kueken[i]; k.t += dt; if (k.t > 1) k.x += k.d * 170 * dt; if (k.t > 7) kueken.splice(i, 1); }
    },
    figuren() {
      return [...eier.filter(e => e.auf < 1.5).map(e => [e.tiefe + (e.auf ? 30 : 0), { male: () => maleEi(e) }]), ...kueken.map(k => [k.y, { male() { const m = mass(k.y) * .62, h = Math.abs(Math.sin(k.t * 8)) * 34 * m; schatten(k.x, k.y - 3, 42 * m, .4); ctx.save(); ctx.globalAlpha = Math.min(1, 7 - k.t); ctx.translate(k.x, k.y - h); ctx.scale(m * -k.d, m); const l = lage(P + 'kueken2'); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male(P + 'kueken2'); ctx.restore(); } }])];
    },
    maleVorn() { for (const k of flug) { const e = glatt(klemme((k.t - 1.2) / .85, 0, 1)), zx = welt.kamera + Math.min(B - 92, (B + sicht.breite) / 2 - 92), x = k.x + (zx - k.x) * e, y = k.y - Math.min(1, k.t * 2) * 130 + (82 - k.y + 130) * e, s = Math.min(1, k.t * 3) * (150 - 85 * e); maleMittig('einhorn_d_schluessel_' + k.n, x, y, s, Math.sin(k.t * 5) * .25); } },
    tipp(x, y) { const e = eier.filter(e => !e.auf).sort((a, b) => b.tiefe - a.tiefe).find(e => { const m = mass(e.y); return Math.abs(x - e.x) < 58 * m + 8 && y < e.y + 16 && y > e.y - 112 * m - 8; }); if (!e) return null; e.auf = .001; e.f.v = 4; klang.huepf(.9); streue('stern', e.x, e.y - 60, 6); return 'ei'; },
    huhn() { if (!this.uebrig) { verstecke(); klang.zauber(); for (const e of eier) streue('stern', e.x, e.y - 50, 4); sage('eier_neu'); return true; } return false; },
    hinweis(nr) { const l = eier.filter(e => !e.auf); return l.length ? { ort: [l[nr % l.length].x, l[nr % l.length].y - 50], satz: 'h_fruehling_ei' } : { ort: raum.nach.huhn.ort, satz: 'eier_alle' }; },
  };
  function maleEi(e) {
    const m = mass(e.y), a = e.auf, h = a ? Math.sin(Math.min(1, a / .5) * Math.PI) * 90 * m : 0, b = P + 'ei_' + e.c; ctx.save(); ctx.translate(e.x, e.y - h); ctx.rotate(e.dreh + e.f.w * .22); ctx.scale(m, m); if (a < .55) male(b + '_0'); else { const t = a - .55; ctx.globalAlpha = klemme((.95 - t) * 3, 0, 1); ctx.save(); ctx.translate(-t * 40, t * 10); ctx.rotate(-t * .5); male(b + '_1'); ctx.restore(); ctx.translate(t * 130, -Math.sin(Math.min(1, t) * 2.6) * 120); ctx.rotate(t * 2); male(b + '_2'); } ctx.restore();
    if (e.gras) { const s = .82 * m * (1 - klemme(a - .9, 0, .6) / .6); ctx.save(); ctx.translate(e.x, e.y + 10); ctx.rotate(e.f.w * .05); ctx.scale(s, s); male(P + 'gras'); ctx.restore(); }
  }
}
