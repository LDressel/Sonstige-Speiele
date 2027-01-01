// Schatzkiste: ein Tisch voller Sachen mit Preisen. Zeigt den Einhornschmuck; was schon gehört, kann man herausnehmen.
import { ctx, klang, sage, stand, speichere, B, H, stille } from './kern.js';
import { Feder } from './figuren.js';
import { streue, maleMittig } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { maleKnopf, maleSchild } from './kaufen.js';
import { SCHMUCK, SCHMUCKPREISE } from '../daten/einhoerner.js';

export const meinSchmuck = n => !SCHMUCKPREISE[n] || stand.besitz.includes('s_' + n);
export function baueSchatz(welt) {
  let auf = 0, zeit = 0; const druck = {}, f = k => druck[k] ||= new Feder(1, 260, 14), L = Object.keys(SCHMUCK).sort((a, b) => !!SCHMUCKPREISE[a] - !!SCHMUCKPREISE[b]);
  const orte = () => [...L.map((n, i) => ({ k: n, n, x: 800 + (i % 5 - (Math.min(5, L.length - (i / 5 | 0) * 5) - 1) / 2) * 216, y: 290 + (i / 5 | 0) * 238, r: 94 })), { k: 'zu', x: 1330, y: 905, r: 62 }];
  return {
    an: false, get offen() { return auf > .02; }, orte,
    zeige() { this.an = true; auf = .03; sage(stand.gesehen.schatz ? 'schatz_kurz' : 'schatz'); stand.gesehen.schatz = 1; }, schliesse() { if (this.an) stille(); this.an = false; },
    tick(dt) { zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); for (const k in druck) druck[k].tick(dt); },
    male() {
      ctx.save(); ctx.globalAlpha = Math.min(1, auf); ctx.fillStyle = 'rgba(255,240,230,.55)'; ctx.fillRect(-400, 0, B + 800, H); papier(205, 150, 1190, 850, 60);
      for (const o of orte()) { const q = f(o.k).w; ctx.save(); ctx.translate(o.x, o.y); ctx.scale(q, q); kreis(0, 0, o.r, { an: o.n && meinSchmuck(o.n) }); if (o.n) { maleMittig('einhorn_l_' + o.n, 0, -4, 132); if (!meinSchmuck(o.n)) maleSchild(welt, 0, o.r - 2, SCHMUCKPREISE[o.n], .95, true); } else maleKnopf('zu'); ctx.restore(); } ctx.restore();
    },
    ab(x, y) {
      const o = orte().find(o => Math.hypot(x - o.x, y - o.y) < o.r + 8); if (!o) { if (x < 205 || x > 1395 || y < 150 || y > 1000) { klang.knopf(); this.schliesse(); return 'neben'; } klang.glitzer(); streue('stern', x, y, 3); return 'kiste'; } f(o.k).v = -4; if (!o.n) { klang.knopf(); this.schliesse(); return 'zu'; }
      if (meinSchmuck(o.n)) { this.schliesse(); welt.gibSchmuck(o.n); return o.n; }
      welt.kaufe({ preis: SCHMUCKPREISE[o.n], schein: true, satz: [], bild() { maleMittig('einhorn_l_' + o.n, 0, -90, 330); }, kauf: () => { stand.besitz.push('s_' + o.n); speichere(); sage('gekauft'); } }); return 'kauf_' + o.n;
    },
    zieh() {}, los() {}, hinweis() { const o = orte()[Math.floor(Math.random() * 6)]; return { ort: [o.x, o.y], satz: 'schatz_kurz' }; },
  };
}
