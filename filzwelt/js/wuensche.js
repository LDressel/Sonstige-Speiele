// Wünsche der Puppen: höchstens einer, laufen nie ab, nur erfüllbare. Dazu die kleine Freude-Szene.
import { ctx, klang, sage, spricht, stand, speichere, sicht, B, H } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, maleMittig, zufall, gibMuenzen, verdiene, muenzenUnterwegs } from './effekte.js';
import { kreis, maleStueck, maleKopf } from './ankleide.js';
import { maleEis, eisHoehe, bestellung } from './eis.js';
import { WUENSCHE, HOECHSTENS, ERSTER, PAUSE } from '../daten/wuensche.js';
import { KLEIDUNG } from '../daten/kleidung.js';
import { heim } from './heim.js';

const WER = ['helena', 'lewin', 'lotte'];
export function maleWunsch(w, x, y, gross) {
  const W = WUENSCHE[w.id]; if (W.art === 'eis') { const s = gross / Math.max(eisHoehe(w.eis, true), 1); return maleEis(w.eis, x, y + gross / 2, s, true); }
  if (W.art === 'kleid') return maleStueck(W.stueck, x, y, gross * .95); maleMittig(W.bild, x, y, gross);
}
export function baueWuensche(welt) {
  let uhr = ERSTER, zeit = 0, gewaehlt = null, gewaehltT = 0; const f = [new Feder(1, 220, 10), new Feder(1, 220, 10)];
  const ort = i => [Math.max(104, (B - sicht.breite) / 2 + 104), 222 + i * 142];
  const sichtbar = () => !['zauber', 'eis', 'backen', 'kochen', 'ball', 'bambus'].includes(welt.szene.name);
  const moeglich = id => { const W = WUENSCHE[id]; return (!W.insel || !!stand.inseln[W.insel]) && (!W.moebel || heim(W.ort).m.some(e => e.n === W.moebel)); };
  const geht = (id, wer) => { const W = WUENSCHE[id]; if (!moeglich(id)) return false; if (W.art === 'eis') return !!stand.orte.eisstand; if (W.art === 'kleid') return (KLEIDUNG[W.platz].includes(W.stueck) || stand.besitz.includes(W.stueck)) && welt.puppen.find(p => p.wer === wer).kleidung[W.platz] !== W.stueck; return true; };
  const zuletzt = []; stand.wuensche = stand.wuensche.filter(w => WUENSCHE[w.id] && WER.includes(w.wer) && moeglich(w.id)).slice(0, HOECHSTENS);
  function neu(ruf = true) {
    const frei = WER.filter(w => !stand.wuensche.some(q => q.wer === w)), wer = frei[Math.floor(Math.random() * frei.length)], l = Object.keys(WUENSCHE).filter(id => !stand.wuensche.some(q => q.id === id) && !zuletzt.includes(id) && geht(id, wer)); if (!wer || !l.length) return null;
    const id = l[Math.floor(Math.random() * l.length)], w = { id, wer }; if (id === 'eis') w.eis = bestellung(); zuletzt.push(id); if (zuletzt.length > 3) zuletzt.shift(); stand.wuensche.push(w); speichere(); f[stand.wuensche.length - 1].w = 0;
    if (ruf) { klang.glitzer(); sage(satz(w), true); } return w;
  }
  const satz = w => ['wunsch_' + w.wer, 'w_' + w.id];
  const freude = {
    an: false, w: null, n: 0, t: 0, auf: 0, get offen() { return this.auf > .02; }, puppe() { return welt.puppen.find(p => p.wer === this.w.wer); },
    zeige(w, n) { this.w = w; this.n = n; this.t = 0; this.an = true; this.dann = false; klang.fanfare(); const p = this.puppe(); p.ziel = null; p.froh = 9; sage(['erfuellt_' + (1 + Math.floor(Math.random() * 3))]).then(() => { gibMuenzen(n, 800, 330); this.dann = true; this.t = 0; }); },
    tick(dt) {
      this.auf += ((this.an ? 1 : 0) - this.auf) * Math.min(1, dt * 7); if (!this.w || !this.offen) return; this.t += dt; const p = this.puppe(); if (p.wer !== 'helena') p.tick(dt); if (this.an && p.hoehe <= 0 && Math.random() < dt * 2.2) p.huepf(zufall(380, 600));
      if (this.an && Math.random() < dt * 9) streue(Math.random() < .6 ? 'herz' : 'stern', zufall(380, 1220), zufall(250, 800), 1, { v: 60, hoch: 90, g: 60, dauer: 1.9 }); if (this.an && this.dann && this.t > this.n * .9 + 1.6) this.an = false;
    },
    male() {
      const p = this.puppe(), q = { x: p.x, y: p.y, s: p.sicht, d: p.dreh, an: p.an, platz: p.platz }; p.an = null; p.platz = null; ctx.save(); ctx.globalAlpha = this.auf; ctx.fillStyle = 'rgba(255,238,226,.86)'; ctx.fillRect(-400, 0, B + 800, H); schatten(800, 1000, 190, .3); Object.assign(p, { x: 800, y: 1000, sicht: 'vorn', dreh: 1 }); p.male(); Object.assign(p, { x: q.x, y: q.y, sicht: q.s, dreh: q.d, an: q.an, platz: q.platz });
      for (const v of [-1, 1]) { ctx.save(); ctx.translate(800 + v * 330, 620 + Math.sin(zeit * 2.6 + v) * 26); ctx.rotate(Math.sin(zeit * 2 + v) * .08); kreis(0, 0, 128, { an: true }); maleWunsch(this.w, 0, 0, 165); ctx.restore(); } ctx.restore();
    },
    ab(x, y) { streue('herz', x, y, 6); klang.kichern(); return 'freude'; }, zieh() {}, los() {}, hinweis() { return null; }, schliesse() { this.an = false; },
  };
  const offene = [];                                                             // erfüllt, Freude-Szene folgt, sobald nichts anderes läuft
  return {
    freude, ort, neu, satz, get liste() { return stand.wuensche; },
    tick(dt, ruhig, wechsel) {
      zeit += dt; gewaehltT -= dt; f.forEach(g => g.tick(dt)); freude.tick(dt);
      if (stand.wuensche.length && !moeglich(stand.wuensche[0].id)) stand.wuensche.shift();
      if (offene.length && !freude.an && !wechsel && !welt.szene.mittendrin && !(offene[0].warte && (spricht() || muenzenUnterwegs()))) { const o = offene[0]; if ((o.t -= dt) <= 0) { offene.shift(); freude.zeige(o.w, o.n); } }
      if (!ruhig || !sichtbar() || freude.an || offene.length || !stand.gesehen.haus || stand.wuensche.length >= HOECHSTENS) return; if ((uhr -= dt) < 0 && !spricht()) { uhr = zufall(...PAUSE); neu(); }
    },
    /** Etwas wurde getan. Passt es zu einem Wunsch, wird er erfüllt. */
    getan(art, a, b) {
      const i = stand.wuensche.findIndex(w => { const W = WUENSCHE[w.id]; if (W.art !== art) return false; return art === 'ding' ? W.ort === a && W.ding.includes(b) : art === 'kleid' ? W.stueck === a && w.wer === b : art === 'eis' ? w.wer === a : art === 'essen' ? W.gericht === a && (!W.form || W.form === b) : true; }); if (i < 0) return false;
      const [w] = stand.wuensche.splice(i, 1), n = WUENSCHE[w.id].muenzen; f[0].v = 3; uhr = zufall(...PAUSE); verdiene(n); offene.push({ w, n, t: art === 'eis' ? .9 : 1.5, warte: !!WUENSCHE[w.id].insel }); return true;
    },
    male() {
      if (!sichtbar()) return; stand.wuensche.forEach((w, i) => { const [x, y] = ort(i), s = f[i].w * (1 + Math.sin(zeit * 2 + i) * .02); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); kreis(0, 0, 64, { an: gewaehlt === w && gewaehltT > 0 }); maleWunsch(w, 2, -2, 84); kreis(48, 42, 31); maleKopf(w.wer, 48, 42, 25); ctx.restore(); });
    },
    /** Sprechblase mit Bild neben dem Kopf einer Puppe. */
    maleBlase(p, k = 1) {
      const w = stand.wuensche.find(w => w.wer === p.wer); if (!w || p.ziel) return; const [kx, ky] = p.kopf, m = p.mass * k, x = kx + 150 * m, y = ky - p.hoehe * p.mass - 130 * m; ctx.save(); ctx.fillStyle = '#fff8ee'; for (const [a, b, r] of [[-78, 74, 13], [-56, 52, 19]]) { ctx.beginPath(); ctx.arc(x + a * m, y + b * m, r * m, 0, 7); ctx.fill(); } ctx.translate(x, y); ctx.scale(m, m); kreis(0, 0, 70); maleWunsch(w, 0, 0, 92); ctx.restore(); p.blase = [x, y, 74 * m];
    },
    tipp(x, y, kamera = 0) {
      if (!sichtbar()) return null; let w = stand.wuensche.find((w, i) => Math.hypot(x - ort(i)[0], y - ort(i)[1]) < 72);
      if (!w && !welt.szene.eigen) w = stand.wuensche.find(w => { const p = welt.puppen.find(p => p.wer === w.wer); return (p === welt.helena || welt.szene.gaeste?.includes(p)) && !p.ziel && p.blase && Math.hypot(x + kamera - p.blase[0], y - p.blase[1]) < p.blase[2]; }); if (!w) return null;
      f[stand.wuensche.indexOf(w)].v = 4; klang.knopf(); const z = WUENSCHE[w.id].ort;
      if (gewaehlt === w && gewaehltT > 0 && welt.szene.name !== z) { gewaehltT = 0; welt.oeffne(z); return 'wunsch_los'; }
      gewaehlt = w; gewaehltT = 14; sage(welt.szene.name === z ? satz(w) : [...satz(w), 'wunsch_hin']); return 'wunsch';
    },
  };
}
