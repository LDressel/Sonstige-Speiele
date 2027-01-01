// Das große Drehrad: Jahreszeit nach oben drehen, dann in die Mitte tippen.
import { ctx, klang, sage, stand, B, H, stille } from './kern.js';
import { Feder } from './figuren.js';
import { streue, maleMittig } from './effekte.js';
import { kreis } from './ankleide.js';
import { maleKnopf, maleSchild } from './kaufen.js';
import { JAHR } from '../daten/jahr.js';
import { ORTE } from '../daten/orte.js';

const X = 800, Y = 545, R = 372, VIERTEL = Math.PI / 2, rest = w => ((w % (4 * VIERTEL)) + 4 * VIERTEL) % (4 * VIERTEL);
export function baueJahr(welt) {
  let auf = 0, zeit = 0, w = 0, ziel = 0, zug = null, war = 0; const f = { mitte: new Feder(1, 260, 12), zu: new Feder(1, 260, 12), zeiger: new Feder(0, 220, 6) };
  const oben = (a = ziel) => Math.round(rest(-a) / VIERTEL) % 4, frei = n => !ORTE[n] || !!stand.orte[n];
  /** Auf dem kürzesten Weg zu Jahreszeit i drehen. */
  const drehe = i => { let d = rest(-i * VIERTEL - ziel); if (d > 2 * VIERTEL + .01) d -= 4 * VIERTEL; ziel += d; };
  const ansage = () => sage(['jz_' + JAHR[oben()].n, ...(frei(JAHR[oben()].n) ? [] : ['kostet_' + ORTE[JAHR[oben()].n].preis])]);
  return {
    an: false, get offen() { return auf > .02; }, get oben() { return JAHR[oben()].n; },
    zeige() { this.an = true; zug = null; auf = Math.max(auf, .03); const i = JAHR.findIndex(j => j.n === welt.szene.name); if (i >= 0) { ziel = -i * VIERTEL; w = ziel - 1.4; } else w = ziel - 1.4; war = oben(w); klang.wusch(); sage('jahr_rad'); },
    schliesse() { if (this.an) stille(); this.an = false; zug = null; },
    tick(dt) { zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); if (!zug) w += (ziel - w) * Math.min(1, dt * 6); for (const k in f) f[k].tick(dt); const o = oben(w); if (o !== war) { war = o; f.zeiger.v = 5; if (this.an) klang.klick(1); } },
    male() {
      ctx.save(); ctx.globalAlpha = Math.min(1, auf); ctx.fillStyle = 'rgba(255,240,230,.6)'; ctx.fillRect(-400, 0, B + 800, H); const s = .8 + .2 * auf; ctx.translate(X, Y); ctx.scale(s, s);
      kreis(0, 0, R + 34); ctx.save(); ctx.rotate(w);
      JAHR.forEach((j, i) => { const a = i * VIERTEL - VIERTEL; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, R, a - VIERTEL / 2, a + VIERTEL / 2); ctx.closePath(); ctx.fillStyle = j.farbe; ctx.fill(); ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 14; ctx.stroke(); ctx.save(); ctx.setLineDash([15, 12]); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(150,96,70,.35)'; ctx.beginPath(); ctx.arc(0, 0, R - 24, a - VIERTEL / 2 + .07, a + VIERTEL / 2 - .07); ctx.stroke(); ctx.restore(); });
      ctx.restore();
      JAHR.forEach((j, i) => { const a = i * VIERTEL - VIERTEL + w, da = i === oben(w), x = Math.cos(a) * 246, y = Math.sin(a) * 246, g = da ? 186 + Math.sin(zeit * 3) * 6 : 146; ctx.save(); if (!da) ctx.globalAlpha *= .85; maleMittig(j.bild, x, y, g, Math.sin(zeit * 1.8 + i) * .05); ctx.restore(); if (!frei(j.n)) maleSchild(welt, x, y + 84, ORTE[j.n].preis, .9); });
      ctx.save(); ctx.translate(0, -R - 40); ctx.rotate(f.zeiger.w * .25); ctx.fillStyle = '#d9697c'; ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 7; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-34, -26); ctx.lineTo(34, -26); ctx.lineTo(0, 42); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      { const q = f.mitte.w * (1 + Math.sin(zeit * 4) * .03); ctx.save(); ctx.scale(q, q); kreis(0, 0, 98, { an: true }); if (frei(this.oben)) { ctx.strokeStyle = '#d9697c'; ctx.lineWidth = 20; ctx.lineCap = ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-18, -36); ctx.lineTo(24, 0); ctx.lineTo(-18, 36); ctx.stroke(); } else maleKnopf('kaufen'); ctx.restore(); }
      ctx.restore(); if (auf > .02) { ctx.save(); ctx.globalAlpha = Math.min(1, auf); ctx.translate(290, 900); const q = f.zu.w; ctx.scale(q, q); kreis(0, 0, 66); maleKnopf('zu'); ctx.restore(); }
    },
    los_() { const n = this.oben; f.mitte.v = -4; if (!frei(n)) { klang.knopf(); welt.tor(n); return 'kaufen_' + n; } klang.zauber(); streue('stern', X, Y, 14, { v: 320 }); this.schliesse(); if (welt.szene.name !== n) welt.oeffne(n); else sage('raum_' + n); return 'hin_' + n; },
    ab(x, y) {
      if (Math.hypot(x - 290, y - 900) < 78) { f.zu.v = -3; klang.knopf(); this.schliesse(); return 'zu'; } const d = Math.hypot(x - X, y - Y);
      if (d < 104) return this.los_(); if (d > R + 60) { this.schliesse(); return 'neben'; } zug = { a: Math.atan2(y - Y, x - X), w0: w, weg: 0 }; return 'rad';
    },
    zieh(x, y) { if (!zug) return; const a = Math.atan2(y - Y, x - X); let d = a - zug.a; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; zug.a = a; zug.weg += Math.abs(d); w += d; },
    los() {
      if (!zug) return; const z = zug; zug = null;
      if (z.weg < .08) { const i = Math.round(rest(z.a + VIERTEL - w) / VIERTEL) % 4; if (i === oben()) { this.los_(); return; } w = z.w0; drehe(i); } else ziel = Math.round(w / VIERTEL) * VIERTEL;
      ansage();
    },
    hinweis() { return { ort: [X, Y], satz: 'jahr_tipp' }; },
  };
}
