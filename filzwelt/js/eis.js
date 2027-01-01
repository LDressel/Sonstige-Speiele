// Eisstand-Minispiel: Eis nach Bild bauen (Gäste) oder frei ausdenken
import { imRaum, ctx, male, lage, klang, sage, stand, speichere, B, H, aufLeinwand, merkeBild, behalteBild } from './kern.js';
import { baueEigenes } from './sachen.js';
import { Feder, BISS0, BISS } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, mitFeder, glatt, gibMuenzen, verdiene, zufall } from './effekte.js';
import { kreis, papier, maleKopf } from './ankleide.js';
import { maleSchild } from './kaufen.js';
import { SORTEN, SOSSEN, GAESTE, EISSTUFEN, EISNEU } from '../daten/eis.js';

const hab = n => !EISNEU[n] || stand.besitz.includes('e_' + n), neue = p => Object.keys(EISNEU).filter(n => n.startsWith(p) && hab(n)).map(n => n.slice(p.length));   // gekaufte Sorten und Soßen
const zieh = l => l[Math.floor(Math.random() * l.length)], mische = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
export const stufe = () => EISSTUFEN[Math.min(EISSTUFEN.length - 1, stand.eis >> 1)];
/** Eine Bestellung: { g: Waffel/Becher, k: Kugeln von unten nach oben, sosse, streusel } */
export function bestellung(S = stufe()) {
  const n = S.kugeln[0] + Math.floor(Math.random() * (S.kugeln[1] - S.kugeln[0] + 1)), e = { g: zieh(['waffel', 'becher']), k: Array.from({ length: n }, () => zieh([...SORTEN, ...neue('wanne_')])), sosse: null, streusel: false };
  if (S.extra === 2 || (S.extra && Math.random() < .5)) e.sosse = zieh([...SOSSEN, ...neue('flasche_')]); if (S.extra === 2 || (S.extra && !e.sosse)) e.streusel = hab('dose_gummi') && Math.random() < .5 ? 'gummi' : true; return e;
}
const ansatz = e => e.g === 'becher' ? .8 : 1.24;                                // Höhe der ersten Kugel in Bauklötzen (wie in laden.py)
/** Zeichnet ein Eis, unten auf (x, y). klein: aus dem Atlas der Wunschbilder. */
export function maleEis(e, x, y, s = 1, klein = false) {
  const pre = klein ? 'se_' : 'eis_d_', U = lage(pre + 'waffel').h / 1.12; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const teil = (n, h) => { ctx.save(); ctx.translate(0, -h * U); male(pre + n); ctx.restore(); };
  if (e.g) teil(e.g, 0); const h = i => ansatz(e) + i * .47; e.k.forEach((k, i) => teil('kugel_' + k, h(i))); const o = h(Math.max(0, e.k.length - 1)); if (e.sosse) teil('sosse_' + e.sosse, o); if (e.streusel) teil(e.streusel === 'gummi' ? 'gummi' : 'streusel', o); if (e.kirsche) teil('kirsche', o + .33); ctx.restore();
}
export const eisHoehe = (e, klein) => (ansatz(e) + e.k.length * .47 + .1) * lage((klein ? 'se_' : 'eis_d_') + 'waffel').h / 1.12;

export function baueEis(welt) {
  const S = stufe(), h = welt.helena, leer = () => ({ g: null, k: [], sosse: null, streusel: false }), WUNSCH = [700, 640], MEIN = [1120, 640], TH = 868;
  const wunsch = stand.wuensche.find(w => w.id === 'eis'), warte = [...(wunsch ? [wunsch.wer] : []), ...mische([...GAESTE, ...stand.katzen]).filter(g => g !== wunsch?.wer)].slice(0, S.gaeste);
  const reihe = l => l.map((n, i) => ({ n, x: 92 + i * 141.6, y: TH, f: new Feder(0, 220, 9), g: n.startsWith('wanne') ? 134 : n === 'waffel' ? 146 : 132 })), REIHEN = [reihe(['waffel', 'becher', ...SORTEN.map(s => 'wanne_' + s), 'flasche_rot', 'flasche_schoko', 'dose']), reihe(['waffel', 'becher', ...Object.keys(EISNEU)])], DINGE = [...REIHEN[0]], WK = [1480, 330, 76];   // zweite Reihe: neue Sorten aus der Filzschule
  let zweite = 0, rutsch = 0; const wkf = new Feder(1, 260, 14); function tausche(z) { if (z === zweite) return; zweite = z; DINGE.splice(0, DINGE.length, ...REIHEN[z]); rutsch = 1; }
  const hole = n => { const z = REIHEN.findIndex(r => r.some(o => o.n === n)); return z; };
  let zeit = 0, nr = -1, phase = 'gruss', t = 0, e = null, b = leer(), flug = null, fehler = 0, frei = false, gast = null, laeuft = true, hoch = new Feder(0, 200, 9), gastF = new Feder(0, 160, 8), frf = new Feder(1, 260, 14);
  const FREI = { g: 'waffel', k: ['vanille', 'erdbeer', 'himmel'], sosse: 'schoko', streusel: true, kirsche: true }, FK = [120, 330, 76];
  const puppe = w => welt.puppen.find(p => p.wer === w);
  const folge = k => (S.reihe ? k : [...k].sort()).join();
  /** Genau wie auf dem Bild? Und: ist genug drauf, dass der Gast probiert (auch wenn etwas nicht stimmt)? */
  const stimmt = () => b.g === e.g && folge(b.k) === folge(e.k) && b.sosse === e.sosse && b.streusel === e.streusel;
  const genug = () => b.g && b.k.length >= e.k.length && (!e.sosse || b.sosse) && (!e.streusel || b.streusel);
  /** Welche Zutaten passen als Nächstes? */
  const offen = () => {
    if (!b.g) return [e.g]; const rest = [...e.k]; b.k.forEach(k => { const i = rest.indexOf(k); if (i >= 0) rest.splice(i, 1); }); if (b.k.length >= e.k.length) rest.length = 0; if (rest.length) return (S.reihe ? [e.k[b.k.length]] : [...new Set(rest)]).map(k => 'wanne_' + k);
    return [...(e.sosse && !b.sosse ? ['flasche_' + e.sosse] : []), ...(e.streusel && !b.streusel ? [e.streusel === 'gummi' ? 'dose_gummi' : 'dose'] : [])];
  };
  function naechster() {
    if (nr++ >= 0) tausche(0); b = leer(); fehler = 0; if (nr >= warte.length) return ende(); gast = warte[nr]; e = nr === 0 && wunsch ? wunsch.eis : bestellung(S); phase = 'kommt'; t = 0; klang.ring();
    const p = puppe(gast); if (p) { p.froh = 0; p.sicht = 'vorn'; }
  }
  function ende() { phase = 'ende'; t = 0; gast = null; stand.eis++; verdiene(S.muenzen); klang.fanfare(); h.froh = 8; sage('eis_ende').then(() => { if (!laeuft) return; gibMuenzen(S.muenzen, 800, 420); imRaum(() => { if (laeuft && !frei) { phase = 'nochmal'; sage('eis_wieder'); } }, S.muenzen * 1100 + 1800); }); }
  function lege(n) {                                                             // Zutat ist angekommen
    if (n === 'waffel' || n === 'becher') { b.g = n; klang.plumps(.4); } else if (n.startsWith('wanne')) { b.k.push(n.slice(6)); klang.plumps(.5); } else if (n.startsWith('dose')) { const s = n === 'dose' ? true : 'gummi'; b.streusel = b.streusel === s ? false : s; klang.klimper(); } else { const s = n.slice(8); b.sosse = b.sosse === s ? null : s; klang.blubb(); }
    hoch.v = 3; const y = spitze(); streue(n.startsWith('dose') ? 'punkt' : 'stern', MEIN[0], y, 6, { gross: .6 });
    if (frei) { b.kirsche = !!(b.sosse && b.streusel); return; } if (genug()) { phase = 'fertig'; t = 0; richtig = stimmt(); if (richtig) { klang.zauber(); h.froh = 2; } else klang.huepf(.6); }
  }
  const MK = [1120, 725, 62];                                                    // Knopf: Eis mitnehmen
  /** Helena nimmt das selbst gebaute Eis in die Hand, sie trägt es dann durch alle Zimmer. */
  function nimmMit() {
    const hh = eisHoehe(b) + 24, u = lage('eis_d_waffel'), w = Math.max(u.w, u.h) * 1.15, q = Math.min(1, 460 / hh), c = aufLeinwand(w * q, hh * q, () => { ctx.scale(q, q); maleEis(b, w / 2, hh - 4); }), g = 190 / hh; if (h.hand) { h.hand.halter = null; h.hand = null; }
    stand.eigen.eis = { o: 'eisstand', p: [1180, 960, 960], n: 1, l: [w * g, 190] }; behalteBild('eis', c, w * g, 190); const o = baueEigenes('eis'); o.herkunft = ['sachen_dinge']; o.halter = h; o.neu = null; o.gastDing = true; h.hand = o; h.tut = null; h.froh = 3; h.huepf(420); b = leer(); klang.fanfare(); streue('herz', 1380, 640, 12, { v: 240 }); speichere(); sage('eis_mit');
  }
  /** Helena isst das gebaute Eis selbst: vier Bissen, dann ist nur noch ein Krümel übrig. */
  let isst = null, richtig = true;
  function essen() {
    const hh = eisHoehe(b) + 24, u = lage('eis_d_waffel'), w = Math.max(u.w, u.h) * 1.15, q = Math.min(1, 460 / hh), g = 190 / hh, c = aufLeinwand(w * q, hh * q, () => { ctx.scale(q, q); maleEis(b, w / 2, hh - 4); });
    merkeBild('eigen_happen', c, w * g, 190); isst = { alt: h.hand }; h.hand = { n: 'eis', l: lage('eigen_happen'), bild: () => 'eigen_happen', zug: { iss: 4, gr: 190 } }; h.tut = { art: 'essen', t: 0, n: 0, von: 4 }; h.froh = 0; b = leer(); klang.huepf(1);
  }
  const satt_ = () => { if (!isst) return; h.hand = isst.alt; h.tut = null; isst = null; };
  function kaue(dt) { if (!isst || !h.tut) return; h.tut.t += dt; const n = Math.floor((h.tut.t - BISS0) / BISS) + 1; if (n <= h.tut.n || h.tut.t <= BISS0) return; h.tut.n = n; if (n > 4) { satt_(); h.froh = 3; h.huepf(420); streue('herz', 1430, 520, 12, { v: 260 }); sage('eis_lecker_' + (1 + Math.floor(Math.random() * 2)), true); } else { klang.mampf(); streue('punkt', 1430, 600, 6, { v: 90, gross: .35 }); } }
  const mund = () => puppe(gast) ? 775 : 690, nein = () => phase === 'falsch' && t > .5 && t < 2.2 ? Math.sin(t * 17) : 0;   // Eis vor dem Mund des Gasts | Kopfschütteln
  const spitze = () => MEIN[1] - (b.g ? eisHoehe({ ...b, k: b.k }) * MS() * .92 : 30), MS = () => Math.min(1, 400 / (eisHoehe({ g: 'waffel', k: [1, 1, 1] })));
  const bildVon = n => n.startsWith('wanne') ? 'eis_d_kugel_' + n.slice(6) : n === 'dose' ? 'eis_d_streusel' : n === 'dose_gummi' ? 'eis_d_gummi' : n.startsWith('flasche') ? 'eis_d_sosse_' + n.slice(8) : 'eis_d_' + n;
  function nimm(o) {
    o.f.v = 2.6; if (flug) return; if (!hab(o.n)) { welt.kaufe({ preis: EISNEU[o.n], schein: true, satz: [], bild() { maleMittig('eis_d_' + o.n, 0, -110, 330); }, kauf() { stand.besitz.push('e_' + o.n); speichere(); sage('gekauft'); } }); return; } let ok = true;
    if (frei) { const kugel = o.n.startsWith('wanne'), gefaess = o.n === 'waffel' || o.n === 'becher'; if (!gefaess && !b.g) { sage('eis_erst', true); ok = false; } else if (kugel && b.k.length >= 4) { sage('eis_voll', true); ok = false; } else if (!gefaess && !kugel && !b.k.length) ok = false; }
    else {
      if (phase !== 'bestellt') return klang.glitzer(); { const kugel = o.n.startsWith('wanne'), gefaess = o.n === 'waffel' || o.n === 'becher'; ok = gefaess ? !b.g : !!b.g && (kugel ? b.k.length < e.k.length : b.k.length > 0); }
      if (!ok) sage(b.g ? 'eis_schau' : 'eis_erst', true);                       // passt gerade nicht darauf; ob es das Richtige ist, merkt erst der Gast
    }
    klang.huepf(ok ? .8 : .5); flug = { o, n: o.n, ok, t: 0, x: o.x, y: o.y - 70, zx: MEIN[0], zy: b.g || o.n === 'waffel' || o.n === 'becher' ? spitze() : MEIN[1] - 80 };
  }
  const sz = {
    name: 'eis', eigen: true, get mittendrin() { return !frei && phase !== 'nochmal'; }, DINGE, offen: () => offen(), get phase() { return phase; }, get bestellung() { return e; }, get eis() { return b; }, get frei() { return frei; }, get gast() { return gast; }, FK,
    betritt() { sage(stand.gesehen.eis ? 'raum_eis' : ['raum_eis', 'eis_start']).then(() => { if (laeuft && phase === 'gruss' && !frei) naechster(); }); },
    verlasse() { laeuft = false; h.probeOrt = null; for (const p of welt.puppen) p.miene = null; satt_(); },
    tick(dt) {
      zeit += dt; t += dt; kaue(dt); hoch.tick(dt); gastF.tick(dt); frf.tick(dt); wkf.tick(dt); rutsch = Math.max(0, rutsch - dt * 3.4); for (const o of DINGE) o.f.tick(dt); const p = gast && puppe(gast); if (p) p.tick(dt);
      if (phase === 'gruss' && t > 9 && !frei) naechster();
      if (flug) { flug.t += dt / (flug.ok ? .42 : .7); if (flug.t >= 1) { const f = flug; flug = null; if (f.ok) lege(f.n); } }
      if (phase === 'kommt' && t > .9) { phase = 'bestellt'; t = 0; gastF.v = 2; const w = nr === 0 && wunsch; sage(w ? 'eis_wunsch' : S.reihe && !stand.gesehen.eisreihe ? 'eis_reihe' : 'eis_bitte_' + (1 + nr % 3)); if (S.reihe) { stand.gesehen.eisreihe = 1; speichere(); } }
      if (phase === 'fertig' && !richtig && t > .55 + .6) { phase = 'falsch'; t = 0; fehler++; klang.mampf(); if (p) { p.froh = 0; p.miene = 'kopf_kau'; imRaum(() => p.miene &&= 'kopf_zu', 500); imRaum(() => p.miene = null, 2300); } imRaum(() => { if (laeuft && phase === 'falsch') { klang.quietsch(); sage('eis_falsch_' + (1 + fehler % 3), true); } }, 500); }
      if (phase === 'falsch') { if (t > .5 && t < 2 && Math.random() < dt * 9) steige('dampf', 330 + zufall(-90, 90), 400); if (t > 2.6) { phase = 'bestellt'; t = 0; b = leer(); klang.plumps(.7); streue('punkt', 430, 760, 9); if (S.reihe && fehler > 1) sage('eis_reihe'); } }
      if (phase === 'fertig' && richtig && t > .55 + .6) { phase = 'dank'; t = 0; klang.mampf(); gastF.v = 3; if (p) { p.miene = 'kopf_kau'; imRaum(() => { p.miene = null; p.froh = 2.4; p.huepf(380); }, 1300); } streue('herz', 340, 420, 10, { v: 240 }); const w = nr === 0 && wunsch; if (!w) sage('eis_danke_' + (1 + nr % 3)); else welt.getan('eis', gast); }
      if (phase === 'dank' && t > 2.3) { phase = 'geht'; t = 0; }
      if (phase === 'geht' && t > .7) naechster();
      if (phase === 'bestellt' && fehler >= 2 && Math.random() < dt * 8) { const n0 = offen()[0]; if (n0 && !DINGE.some(o => o.n === n0) && hole(n0) >= 0) wkf.v = 2; const o = DINGE.find(o => o.n === n0); if (o) steige('stern', o.x + zufall(-50, 50), o.y - 90); }
    },
    male(dt) {
      ctx.save(); male('eisstand_wand'); male('eisstand_boden'); ctx.fillStyle = 'rgba(255,243,230,.28)'; ctx.fillRect(-300, 0, 2200, H); ctx.restore();
      const q = { x: h.x, y: h.y, s: h.sicht, d: h.dreh }; Object.assign(h, { x: 1430, y: 1010 - (isst ? h.reckt * 95 : 0), sicht: 'vorn', dreh: 1, blick: -.5 }); h.male(); Object.assign(h, { x: q.x, y: q.y, sicht: q.s, dreh: q.d });
      if (gast) { const r = phase === 'kommt' ? 1 - glatt(Math.min(1, t / .9)) : phase === 'geht' ? glatt(Math.min(1, t / .7)) : 0; maleGast(gast, 330 - r * 620 + nein() * 26, 1010 - Math.abs(Math.sin(r * 9)) * 26); }
      male('eis_d_theke');
      if (gast && ['bestellt', 'fertig', 'falsch', 'dank'].includes(phase)) { const a = phase === 'bestellt' ? Math.min(1, t * 4) : 1; ctx.save(); ctx.translate(560, 470); if (phase === 'falsch' && t > 1.3) { const q = 1 + Math.abs(Math.sin(t * 6)) * .07; ctx.scale(q, q); } ctx.scale(a, a); ctx.translate(-560, -470); papier(WUNSCH[0] - 145, 190, 290, 480, 50); for (const [x, y, r] of [[528, 500, 20], [496, 524, 12]]) { ctx.fillStyle = '#fff8ee'; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); } maleEis(e, WUNSCH[0], WUNSCH[1], MS()); ctx.restore(); }
      if (phase !== 'nochmal') {
        papier(MEIN[0] - 145, 190, 290, 480, 50); ctx.save(); ctx.strokeStyle = '#e3b3a8'; ctx.lineWidth = 4; ctx.setLineDash([12, 9]); if (!b.g) { ctx.beginPath(); ctx.moveTo(MEIN[0] - 55, 460); ctx.lineTo(MEIN[0] + 55, 460); ctx.lineTo(MEIN[0], 632); ctx.closePath(); ctx.stroke(); } ctx.restore();
        if (frei && b.g && b.k.length && !flug) { const s = 1 + Math.sin(zeit * 3) * .04; ctx.save(); ctx.translate(MK[0], MK[1]); ctx.scale(s, s); kreis(0, 0, MK[2], { an: true }); maleKopf('helena', 0, 0, 50); ctx.restore(); }
        const f = phase === 'fertig' ? glatt(Math.max(0, Math.min(1, (t - .55) / .6))) : phase === 'dank' || phase === 'geht' || phase === 'kommt' || phase === 'falsch' ? 2 : 0;
        if (f < 1.5) mitFeder(MEIN[0], MEIN[1], hoch.w * .1, 0, () => maleEis(b, MEIN[0] + (345 - MEIN[0]) * f, MEIN[1] - Math.sin(f * Math.PI) * 160 + (mund() - MEIN[1]) * f, MS() * (1 - .45 * f)));
      }
      if (phase === 'falsch') { const w = Math.max(0, t - 1.5); ctx.save(); ctx.translate(345 + w * 90, mund() + w * w * 330); ctx.rotate(w * 1.1); maleEis(b, 0, 0, MS() * .55); ctx.restore(); }
      if (phase === 'dank' && t < 1.7) maleEis(e, 345, mund(), MS() * .55 * (1 - t / 1.8));
      male('eis_d_markise');
      for (const o of DINGE) mitFeder(o.x + rutsch * rutsch * 500, o.y, o.f.w * .1, 0, () => { const l = lage('eis_d_' + o.n); maleMittig('eis_d_' + o.n, o.x, o.y - o.g / Math.max(l.w, l.h) * l.h / 2, o.g); if (!hab(o.n)) maleSchild(welt, o.x, o.y + 26, EISNEU[o.n], .8, true); });
      ctx.save(); ctx.translate(WK[0], WK[1]); { const q = wkf.w * (phase === 'bestellt' && offen()[0] && !DINGE.some(o => o.n === offen()[0]) ? 1 + Math.sin(zeit * 5) * .05 : 1); ctx.scale(q, q); } kreis(0, 0, WK[2], { an: zweite }); if (zweite) maleMittig('eis_d_wanne_erdbeer', 0, 0, 112); else { maleMittig('eis_d_wanne_regenbogen', 0, -6, 112); ctx.drawImage(welt.schein, 16, 16, 60, 60); } ctx.restore();
      if (flug) { const p = flug.ok ? glatt(flug.t) : Math.sin(flug.t * Math.PI) * .8, x = flug.x + (flug.zx - flug.x) * p, y = flug.y + (flug.zy - flug.y) * p - Math.sin(p * Math.PI) * 130; maleMittig(bildVon(flug.n), x, y, flug.n === 'waffel' || flug.n === 'becher' ? 190 : 120, flug.ok ? 0 : Math.sin(flug.t * 14) * .2); }
      ctx.save(); ctx.translate(FK[0], FK[1]); ctx.scale(frf.w, frf.w); kreis(0, 0, FK[2], { an: frei }); if (frei) maleMittig('eis_d_kunde_hase', 0, 0, 112); else maleEis(FREI, 0, 62, 112 / eisHoehe(FREI)); ctx.restore();
      if (phase === 'nochmal') { const p = 1 + Math.sin(zeit * 3) * .04; ctx.save(); ctx.translate(800, 440); ctx.scale(p, p); kreis(0, 0, 150, { an: true }); maleEis(FREI, 0, 122, 236 / eisHoehe(FREI)); ctx.restore(); }
      maleTeilchen(dt);
    },
    ab(x, y) {
      if (Math.hypot(x - FK[0], y - FK[1]) < FK[2] + 8) { frf.v = -3.5; klang.knopf(); if (flug) flug = null; frei = !frei; b = leer(); gast = null; if (frei) { phase = 'frei'; sage('eis_frei'); } else { nr = -1; naechster(); } return 'frei'; }
      if (Math.hypot(x - WK[0], y - WK[1]) < WK[2] + 8) { wkf.v = -3.5; klang.wusch(); tausche(1 - zweite); if (zweite && !stand.gesehen.eisneu) { stand.gesehen.eisneu = 1; sage('eis_neu'); } return 'reihe'; }
      if (phase === 'nochmal' && Math.hypot(x - 800, y - 440) < 165) { klang.knopf(); welt.oeffne('eis'); return 'nochmal'; }
      if (frei && b.g && b.k.length && !flug && !isst && Math.hypot(x - MK[0], y - MK[1]) < MK[2] + 6) { nimmMit(); return 'mitnehmen'; }
      const o = DINGE.find(o => Math.abs(x - o.x) < 71 && y > o.y - 165 && y < o.y + 45); if (o) { nimm(o); return o.n; }
      if (Math.abs(x - MEIN[0]) < 150 && y > 180 && y < 680) { if (frei && b.g && b.k.length && !flug && !isst) { essen(); return 'essen'; } hoch.v = 2; klang.quietsch(); return 'eis'; }
      if (x > 1300 && y > 380 && y < 740) { h.winke(1.5); h.huepf(380); klang.kichern(); streue('herz', 1430, 520, 6); return 'helena'; }
      if (gast && x < 500 && y > 380 && y < 740) { gastF.v = 3; puppe(gast)?.huepf(380); klang[stand.katzen.includes(gast) ? 'miau' : { eule: 'eule', igel: 'piep', pinguin: 'quak' }[gast] || 'kichern'](); streue('herz', 330, 470, 5); return 'gast'; }
      if (y < 170) { klang.wusch(); streue('punkt', x, 140, 6); return 'markise'; } klang.glitzer(); streue('stern', x, y, 4, { gross: .5 }); return null;
    },
    zieh() {}, los() {},
    hinweis() { if (phase === 'nochmal') return { ort: [800, 440], satz: 'eis_wieder' }; if (frei) return { ort: b.k.length ? [MEIN[0], 420] : [DINGE[b.g ? 3 : 0].x, TH - 60], satz: 'eis_frei' }; if (phase !== 'bestellt' || !offen().length) return null; fehler = 2; const o = DINGE.find(o => o.n === offen()[0]); if (!o) return { ort: WK.slice(0, 2), satz: 'eis_reihe' }; return { ort: [o.x, o.y - 60], satz: 'eis_schau' }; },
  };
  function maleGast(g, x, y) {
    const p = puppe(g); if (p) { const q = { x: p.x, y: p.y, s: p.sicht, d: p.dreh }; Object.assign(p, { x, y, sicht: 'vorn', dreh: 1, blick: .5 }); p.male(); Object.assign(p, { x: q.x, y: q.y, sicht: q.s, dreh: q.d }); return; }
    const n = stand.katzen.includes(g) ? 'ganz_' + g : 'eis_d_kunde_' + g, l = lage(n), s = 380 / Math.max(l.h, l.w * .8), f = gastF.w; ctx.save(); ctx.translate(x, 790 + (y - 1010)); ctx.rotate(Math.sin(zeit * 1.6) * .02 + nein() * .09); if (phase === 'falsch' && t > .5) ctx.scale(1.05, .93); ctx.scale(s * (1 + f * .05) * (g === 'igel' ? -1 : 1), s * (1 - f * .1)); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male(n); ctx.restore();
  }
  return sz;
}
