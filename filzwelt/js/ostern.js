// Ostermarkt: versteckte Eier suchen. Was darin steckt, entscheidet fund.js.
import { imRaum, ctx, male, klang, sage, spricht } from './kern.js';
import { Feder } from './figuren.js';
import { streue, klemme, zufall } from './effekte.js';
import { VERSTECKE, EIFARBEN } from '../daten/einhoerner.js';
import { macheFund } from './fund.js';

const ZAHL = 8, misch = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
export function macheOstern(raum, welt) {
  const eier = [], fund = macheFund(raum, welt, { tier: 'fruehling_d_kueken2', tierKlang: 'piep', dinge: ['blume'], satz: { muenze: 'ei_muenze', tier: 'ei_kueken', ding: 'ei_blume' } }), P = 'fruehling_d_', mass = y => (y - raum.hz) / (raum.fy - raum.hz); let zeit = 0;
  function verstecke() { eier.length = 0; misch(VERSTECKE).slice(0, ZAHL).forEach(([x, y, t], i) => eier.push({ x, y, gras: t === 'gras', tiefe: t === 'gras' ? y : t, c: EIFARBEN[(i + Math.floor(zeit)) % 5], f: new Feder(0, 160, 6), t: 0, auf: 0, dreh: zufall(-.22, .22), stupsIn: zufall(1, 12) })); }
  verstecke();
  return {
    eier, verstecke, get uebrig() { return eier.filter(e => !e.auf).length; },
    tick(dt) {
      zeit += dt; for (const e of eier) { e.f.tick(dt); if (e.auf) { const v = e.auf; e.auf += dt; if (v < .55 && e.auf >= .55) { klang.knack(); streue('punkt', e.x, e.y - 60, 6, { gross: .5 }); fund.gib(e.x, e.y); if (!eier.some(q => q.auf < .55)) imRaum(() => { if (welt.szene === raum && !spricht()) sage('eier_alle'); }, 4200); } } else if ((e.stupsIn -= dt) < 0) { e.stupsIn = zufall(6, 14); e.f.v = 2.4; } }
      fund.tick(dt);
    },
    figuren() {
      return [...eier.filter(e => e.auf < 1.5).map(e => [e.tiefe + (e.auf ? 30 : 0), { male: () => maleEi(e) }]), ...fund.figuren()];
    },
    maleVorn() { fund.maleVorn(); },
    tipp(x, y) { const e = eier.filter(e => !e.auf).sort((a, b) => b.tiefe - a.tiefe).find(e => { const m = mass(e.y); return Math.abs(x - e.x) < 58 * m + 8 && y < e.y + 16 && y > e.y - 112 * m - 8; }); if (!e) return null; e.auf = .001; e.f.v = 4; klang.huepf(.9); streue('stern', e.x, e.y - 60, 6); return 'ei'; },
    huhn() { if (!this.uebrig) { verstecke(); klang.zauber(); for (const e of eier) streue('stern', e.x, e.y - 50, 4); sage('eier_neu'); return true; } return false; },
    hinweis(nr) { const l = eier.filter(e => !e.auf); return l.length ? { ort: [l[nr % l.length].x, l[nr % l.length].y - 50], satz: 'h_fruehling_ei' } : { ort: raum.nach.huhn.ort, satz: 'eier_alle' }; },
  };
  function maleEi(e) {
    const m = mass(e.y), a = e.auf, h = a ? Math.sin(Math.min(1, a / .5) * Math.PI) * 90 * m : 0, b = P + 'ei_' + e.c; ctx.save(); ctx.translate(e.x, e.y - h); ctx.rotate(e.dreh + e.f.w * .22); ctx.scale(m, m); if (a < .55) male(b + '_0'); else { const t = a - .55; ctx.globalAlpha = klemme((.95 - t) * 3, 0, 1); ctx.save(); ctx.translate(-t * 40, t * 10); ctx.rotate(-t * .5); male(b + '_1'); ctx.restore(); ctx.translate(t * 130, -Math.sin(Math.min(1, t) * 2.6) * 120); ctx.rotate(t * 2); male(b + '_2'); } ctx.restore();
    if (e.gras) { const s = .82 * m * (1 - klemme(a - .9, 0, .6) / .6); ctx.save(); ctx.translate(e.x, e.y + 10); ctx.rotate(e.f.w * .05); ctx.scale(s, s); male(P + 'gras'); ctx.restore(); }
  }
}
