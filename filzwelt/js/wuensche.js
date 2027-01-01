// Wünsche der Puppen: höchstens einer, laufen nie ab, nur erfüllbare. Dazu die kleine Freude-Szene.
import { ctx, klang, male, sage, spricht, stand, speichere, sicht, B } from './kern.js';
import { Feder } from './figuren.js';
import { maleMittig, zufall, gibMuenzen, verdiene, muenzenUnterwegs } from './effekte.js';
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
  const sichtbar = () => !feier.an && !offene.length && !welt.szene.mittendrin && !['zauber', 'eis', 'backen', 'kochen', 'ball', 'bambus', 'camp', 'reiten', 'pflege'].includes(welt.szene.name);   // In Spielen ruhen die Wünsche
  const moeglich = id => { const W = WUENSCHE[id]; return (!W.insel || !!stand.inseln[W.insel]) && (!W.moebel || heim(W.ort).m.some(e => e.n === W.moebel)); };
  const geht = (id, wer) => { const W = WUENSCHE[id]; if (!moeglich(id)) return false; if (W.art === 'eis') return !!stand.orte.eisstand; if (W.art === 'kleid') return (KLEIDUNG[W.platz].includes(W.stueck) || stand.besitz.includes(W.stueck)) && welt.puppen.find(p => p.wer === wer).kleidung[W.platz] !== W.stueck; return true; };
  const zuletzt = []; stand.wuensche = stand.wuensche.filter(w => WUENSCHE[w.id] && WER.includes(w.wer) && moeglich(w.id)).slice(0, HOECHSTENS);
  function neu(ruf = true) {
    const frei = WER.filter(w => !stand.wuensche.some(q => q.wer === w)), wer = frei[Math.floor(Math.random() * frei.length)], l = Object.keys(WUENSCHE).filter(id => !stand.wuensche.some(q => q.id === id) && !zuletzt.includes(id) && geht(id, wer)); if (!wer || !l.length) return null;
    const id = l[Math.floor(Math.random() * l.length)], w = { id, wer }; if (id === 'eis') w.eis = bestellung(); zuletzt.push(id); if (zuletzt.length > 3) zuletzt.shift(); stand.wuensche.push(w); speichere(); f[stand.wuensche.length - 1].w = 0;
    if (ruf) { klang.glitzer(); sage(satz(w), true); } return w;
  }
  const satz = w => ['wunsch_' + w.wer, 'w_' + w.id];
  const platz = () => welt.szene.name === 'eis' ? [290, 222] : ort(0);              // am Eisstand ist links ein Knopf
  /** Kleine Feier am Rand: Das Bild hüpft an seinem Platz, Herzen steigen auf, die Münzen fliegen. Man spielt dabei weiter. */
  const feier = { an: false, w: null, t: 0, starte(w, n) { this.w = w; this.t = 0; this.an = true; const [x, y] = platz(), p = welt.puppen.find(p => p.wer === w.wer); p.froh = Math.max(p.froh, 3); klang.glitzer(); sage('erfuellt_' + (1 + Math.floor(Math.random() * 3)), true); gibMuenzen(n, x + 120 + n * 35, y, { zaehlen: false, abstand: 70 }); } };
  const offene = [];                                                             // erfüllt und schon bezahlt, gefeiert wird, wenn kein Spiel läuft
  return {
    feier, offene, ort, neu, sichtbar, satz, get liste() { return stand.wuensche; },
    tick(dt, ruhig, wechsel) {
      zeit += dt; gewaehltT -= dt; f.forEach(g => g.tick(dt)); if (feier.an && (feier.t += dt) > 3.8) feier.an = false;
      if (stand.wuensche.length && !moeglich(stand.wuensche[0].id)) stand.wuensche.shift();
      const o = offene[0]; if (o && !feier.an && ruhig && !wechsel && !welt.szene.mittendrin && (o.t -= dt) <= 0 && ((o.geduld -= dt) < 0 || (!spricht() && !muenzenUnterwegs()))) { offene.shift(); feier.starte(o.w, o.n); }
      if (!ruhig || !sichtbar() || !stand.gesehen.haus || stand.wuensche.length >= HOECHSTENS) return; if ((uhr -= dt) < 0 && !spricht()) { uhr = zufall(...PAUSE); neu(); }
    },
    /** Etwas wurde getan. Passt es zu einem Wunsch, wird er erfüllt. */
    getan(art, a, b) {
      const i = stand.wuensche.findIndex(w => { const W = WUENSCHE[w.id]; if (W.art !== art) return false; return art === 'ding' ? W.ort === a && W.ding.includes(b) : art === 'kleid' ? W.stueck === a && w.wer === b : art === 'eis' ? w.wer === a : art === 'essen' ? W.gericht === a && (!W.form || W.form === b) : true; }); if (i < 0) return false;
      const [w] = stand.wuensche.splice(i, 1), n = WUENSCHE[w.id].muenzen; f[0].v = 3; uhr = zufall(...PAUSE); verdiene(n); offene.push({ w, n, t: 1.2, geduld: 9 }); return true;
    },
    male() {
      if (feier.an) maleFeier(); if (!sichtbar()) return; stand.wuensche.forEach((w, i) => { const [x, y] = ort(i), s = f[i].w * (1 + Math.sin(zeit * 2 + i) * .02); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); kreis(0, 0, 64, { an: gewaehlt === w && gewaehltT > 0 }); maleWunsch(w, 2, -2, 84); kreis(48, 42, 31); maleKopf(w.wer, 48, 42, 25); ctx.restore(); });
    },
    /** Sprechblase mit Bild neben dem Kopf einer Puppe. */
    maleBlase(p, k = 1) {
      const w = stand.wuensche.find(w => w.wer === p.wer); if (!w || p.ziel || !sichtbar()) return; const [kx, ky] = p.kopf, m = p.mass * k, x = kx + 150 * m, y = ky - p.hoehe * p.mass - 130 * m; ctx.save(); ctx.fillStyle = '#fff8ee'; for (const [a, b, r] of [[-78, 74, 13], [-56, 52, 19]]) { ctx.beginPath(); ctx.arc(x + a * m, y + b * m, r * m, 0, 7); ctx.fill(); } ctx.translate(x, y); ctx.scale(m, m); kreis(0, 0, 70); maleWunsch(w, 0, 0, 92); ctx.restore(); p.blase = [x, y, 74 * m];
    },
    tipp(x, y, kamera = 0) {
      if (!sichtbar()) return null; let w = stand.wuensche.find((w, i) => Math.hypot(x - ort(i)[0], y - ort(i)[1]) < 72);
      if (!w && !welt.szene.eigen) w = stand.wuensche.find(w => { const p = welt.puppen.find(p => p.wer === w.wer); return (p === welt.helena || welt.szene.gaeste?.includes(p)) && !p.ziel && p.blase && Math.hypot(x + kamera - p.blase[0], y - p.blase[1]) < p.blase[2]; }); if (!w) return null;
      f[stand.wuensche.indexOf(w)].v = 4; klang.knopf(); const z = WUENSCHE[w.id].ort;
      if (gewaehlt === w && gewaehltT > 0 && welt.szene.name !== z) { gewaehltT = 0; welt.oeffne(z); return 'wunsch_los'; }
      gewaehlt = w; gewaehltT = 14; sage(welt.szene.name === z ? satz(w) : [...satz(w), 'wunsch_hin'], true); return 'wunsch';
    },
  };
  function maleFeier() {
    const { w, t } = feier, [x, y] = platz(), e = Math.min(1, t * 4, (3.8 - t) * 3), hops = Math.abs(Math.sin(t * 6.5)) * 34 * Math.max(0, 1 - t / 3.4); ctx.save(); ctx.globalAlpha = e;
    for (let i = 0; i < 7; i++) { const q = (t * .55 + i / 7) % 1, s = .62 * Math.sin(q * Math.PI); if (t < q * 1.8) continue; ctx.save(); ctx.translate(x + Math.sin(i * 2.4 + t * 2) * (34 + q * 40), y + 30 - q * 190); ctx.scale(s, s); male('zimmer_p_herz'); ctx.restore(); }
    ctx.translate(x, y - hops); ctx.rotate(Math.sin(t * 6.5) * .1); kreis(0, 0, 64, { an: true }); maleWunsch(w, 2, -2, 84); kreis(48, 42, 31); maleKopf(w.wer, 48, 42, 25); ctx.restore();
  }
}
