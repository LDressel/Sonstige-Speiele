// Einhörner: bewegte Figur, Käfige in den Zimmern und das Leben auf der Einhornwiese
import { imRaum, ctx, male, lage, klang, sage, spricht, stand, speichere, PUNKTE, XL, XR } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, klemme, zufall } from './effekte.js';
import { EINHOERNER, FORMEN_S, SCHMUCK } from '../daten/einhoerner.js';

const um = ([x, y], w) => { ctx.translate(x, y); ctx.rotate(w); ctx.translate(-x, -y); };
export const frei = wer => stand.frei.includes(wer), kaefigIn = raum => Object.keys(EINHOERNER).find(w => EINHOERNER[w].o === raum && !frei(w));
export const schluesselZahl = () => FORMEN_S.reduce((n, f) => n + (stand.bund[f] || 0), 0);
/** Welche Schlüsselformen fehlen noch? Zuerst die für schon entdeckte Käfige. So reichen die Schlüssel immer. */
export function fehlende() { const zu = Object.keys(EINHOERNER).filter(w => !frei(w)), n = l => FORMEN_S.filter(f => l.filter(w => EINHOERNER[w].form === f).length > (stand.bund[f] || 0)), a = n(zu.filter(w => stand.entdeckt[w])); return a.length ? a : n(zu); }

/** Zeichnet ein Einhorn um den Nullpunkt (Füße), Blick nach links. */
export function maleEinhorn(wer, { lauf = 0, phase = 0, kopf = 0, schweif = 0, zu = false, wipp = 0, streck = 0, schmuck = stand.schmuck[wer] } = {}) {
  const P = PUNKTE.einhorn_gelenke, e = wer + '_e_', bein = (i, d) => { ctx.save(); um(P['bein' + i], Math.sin(phase + d) * .5 * lauf + (i < 2 ? .58 - i * .16 : -.75 + (i - 2) * .2) * streck); ctx.translate(0, -Math.max(0, Math.cos(phase + d)) * 16 * lauf); male(e + 'bein' + i); ctx.restore(); }, s = schmuck || {};
  ctx.save(); ctx.translate(0, -wipp); ctx.save(); um(P.schweif, schweif); male(e + 'schweif'); ctx.restore(); bein(0, 0); bein(2, 2.6); male(e + 'koerper'); bein(3, 3.4); bein(1, .8); if (s.ruecken) male('einhorn_s_' + s.ruecken);
  um(P.hals, kopf); male(e + (zu ? 'kopf_zu' : 'kopf_offen')); if (s.hals) male('einhorn_s_' + s.hals); if (s.kopf) male('einhorn_s_' + s.kopf); ctx.restore();
}
/** Käfig um den Nullpunkt (Boden). tuer 0 = zu, 1 = offen. innen(): malt, was drin sitzt. */
export function maleKaefig(form, { tuer = 0, schloss = 0, innen } = {}) {
  const P = PUNKTE.kaefig_gelenke, p = 'einhorn_d_'; male(p + 'kaefig_hinten'); innen?.(); male(p + 'kaefig_vorne'); ctx.save(); const k = 1 - tuer * 1.32; ctx.translate(P.tuer[0], 0); ctx.scale(k, 1); ctx.translate(-P.tuer[0], tuer * 6); male(p + 'kaefig_tuer'); ctx.restore();
  if (schloss < 1) { ctx.save(); ctx.globalAlpha = 1 - schloss * schloss; ctx.translate(P.schloss[0], P.schloss[1] + schloss * schloss * 260); ctx.rotate(schloss * .9); male(p + 'schloss_' + form); ctx.restore(); }
}

export class Einhorn {
  constructor(wer, x, y, hz, fy) { Object.assign(this, { wer, x, y, hz, fy, dir: Math.random() < .5 ? 1 : -1, wx: 1, ziel: null, da: null, tempo: 230, phase: 0, uhr: zufall(0, 9), froh: 0, plan: zufall(1, 7), grast: 0, hoehe: 0, vh: 0, getragen: null, reiter: null, blinzelIn: 3, blinzel: 0, glanz: 0, weg: false, wuchs: 1 }); this.wx = this.dir; this.f = { kopf: new Feder(0, 80, 9), stauch: new Feder(0, 230, 11), schweif: new Feder(0, 50, 4) }; }
  get mass() { return this.wuchs * .95 * (this.y - this.hz) / (this.fy - this.hz); }
  get tiefe() { return this.getragen ? 2000 : this.y; }
  geh(x, y, da, schnell = false) { this.ziel = [x, y]; this.da = da; this.tempo = schnell ? 620 : 210; this.grast = 0; }
  huepf(v = 560) { if (this.hoehe <= 0) { this.vh = v; this.hoehe = .1; this.f.stauch.v = -2; } }
  tick(dt) {
    const f = this.f; this.uhr += dt; this.froh -= dt; this.grast -= dt; this.glanz -= dt; this.wuchs += ((this.reiter ? 1.34 : 1) - this.wuchs) * Math.min(1, dt * 5); let lauf = 0;
    if (this.ziel && !this.getragen) { const dx = this.ziel[0] - this.x, dy = this.ziel[1] - this.y, d = Math.hypot(dx, dy * 1.6), v = this.tempo * dt; if (d <= v) { [this.x, this.y] = this.ziel; this.ziel = null; const g = this.da; this.da = null; g?.(); } else { this.x += dx / d * v; this.y += dy / d * v; if (Math.abs(dx) > 8) this.dir = Math.sign(dx); lauf = this.tempo > 400 ? 1.25 : .8; } }
    this.lauf = (this.lauf || 0) + (lauf - (this.lauf || 0)) * Math.min(1, dt * 9); if (lauf) this.phase += dt * (this.tempo > 400 ? 17 : 10); this.wx += (this.dir - this.wx) * Math.min(1, dt * 11);
    if (this.vh || this.hoehe > 0) { this.hoehe += this.vh * dt; this.vh -= 1900 * dt; if (this.hoehe <= 0) { this.hoehe = 0; this.vh = 0; f.stauch.v = 2.6; } }
    f.kopf.ziel = this.grast > 0 && !lauf ? -.62 + Math.sin(this.uhr * 9) * .05 : lauf ? Math.sin(this.phase) * .06 : Math.sin(this.uhr * .9) * .05 + (this.froh > 0 ? Math.sin(this.uhr * 9) * .09 : 0); f.schweif.ziel = Math.sin(this.uhr * (this.froh > 0 ? 6 : 1.6)) * .14 - lauf * .25; for (const k in f) f[k].tick(dt);
    this.blinzelIn -= dt; if (this.blinzelIn < 0) { this.blinzel = .16; this.blinzelIn = zufall(2, 5); } this.blinzel -= dt; if (this.glanz > 0 && Math.random() < dt * 6) steige('stern', this.x + zufall(-130, 130) * this.mass, this.y - zufall(80, 330) * this.mass);
  }
  male() {
    const m = this.mass, g = this.getragen, x = g ? g[0] : this.x, y = g ? g[1] + 200 * m : this.y - this.hoehe * m; schatten(this.x, g ? 965 : this.y - 6 * m, 170 * m, g ? .25 : .5 * Math.max(0, 1 - this.hoehe / 320));
    ctx.save(); ctx.translate(x, y); if (g) ctx.rotate(Math.sin(this.uhr * 6) * .06); const s = this.f.stauch.w * .3, w = Math.abs(this.wx) < .12 ? .12 * Math.sign(this.wx || 1) : this.wx; ctx.scale(-w * m * (1 + s), m * (1 - s));
    maleEinhorn(this.wer, { lauf: g ? .7 : this.lauf || 0, phase: g ? this.uhr * 9 : this.phase, kopf: this.f.kopf.w, schweif: this.f.schweif.w, zu: this.froh > 0 || this.blinzel > 0, wipp: Math.abs(Math.sin(this.phase * .5)) * 14 * (this.lauf || 0) }); ctx.restore();
  }
  /** Punkt am Körper, aus den Gelenken gerechnet. */
  punkt(n) { const [a, b] = PUNKTE.einhorn_gelenke[n], m = this.mass; return [this.x - this.dir * a * m, this.y + (b - this.hoehe) * m]; }
  trifft(x, y, r = 0) { const m = this.mass; return Math.abs(x - this.x) < 165 * m + r && y < this.y + 12 + r && y > this.y - 370 * m - r; }
}

/** Alles rund ums Einhorn in einem Zimmer oder auf der Wiese. */
export function macheEinhorn(raum, welt) {
  const { name, hz, fy } = raum, wiese = name === 'einhornwiese', wer = kaefigIn(name), E = wer && EINHOERNER[wer], herde = [], f = new Feder(0, 60, 2.6); let zeit = 0, tuchT = 0, offen = 0, laedt = false, fest = 0, strich = 0;
  if (wiese) { const n = stand.frei.length; if (n === 12 && !stand.gesehen.fest) fest = 1; }
  const leute = () => [welt.helena, ...raum.gaeste], bei = (x, y, r = 0) => herde.filter(e => !e.weg && e.trifft(x, y, r)).sort((a, b) => b.y - a.y)[0], naechstes = x => herde.filter(e => !e.reiter && !e.getragen && !e.weg).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
  /* ---------- Platz auf der Wiese: Keines steht vor einem anderen oder verdeckt etwas zum Antippen ---------- */
  const HINTEN = 690, REIHEN = [690, 715, 745, 780, 830, 880, 930, 965, 995], rahmen = (x, y, r = 0) => { const m = .95 * (y - hz) / (fy - hz); return [x - 165 * m - r, y - 378 * m - r, x + 165 * m + r, y + 8 + r]; }, stoesst = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
  const dinge_ = wiese ? raum.dinge.filter(o => o.d.art !== 'still' && o.l.y + o.l.h > 420).map(o => [o.l.x + 8, o.l.y + 8, o.l.x + o.l.w - 8, o.l.y + o.l.h - 8, o.y]) : [], ruht = o => o.ziel || [o.x, o.y];
  /** Hinter niedrigen Dingen (Teich, Trog, Zaun) darf eines stehen, wenn nur seine Beine verdeckt sind. */
  const wieseFrei = (x, y, r = 14) => { if (x < XL - 60 || x > XR + 60) return false; const k = rahmen(x, y, r), beine = y - .42 * (y - k[1] - r); return !dinge_.some(d => stoesst(k, d) && !(y < d[4] - 20 && d[1] > beine)); };
  function passt(x, y, e, r = 14) { const k = rahmen(x, y, r); return wieseFrei(x, y, r) && !herde.some(o => o !== e && !o.weg && !o.reiter && !o.getragen && stoesst(k, rahmen(...ruht(o)))); }
  /** Freier Platz in der Nähe mit möglichst viel Abstand zu den anderen; ruhig: nur, wenn der Weg dorthin niemanden streift. */
  function platzNah(e, weit, ruhig = false) {
    let best = null, wert = -9e9; for (let i = 0; i < 40; i++) {
      const x = klemme(e.x + (ruhig && i % 2 ? zufall(-190, 190) : zufall(-weit, weit)), XL, XR), y = REIHEN[Math.floor(Math.random() * REIHEN.length)] + zufall(-8, 6); if (!passt(x, y, e)) continue;
      if (ruhig && [.2, .4, .6, .8].some(t => { const k = rahmen(e.x + (x - e.x) * t, e.y + (y - e.y) * t, -30); return herde.some(o => o !== e && !o.weg && stoesst(k, rahmen(...ruht(o), -30))); })) continue;
      const w = Math.min(900, ...herde.filter(o => o !== e).map(o => Math.abs(ruht(o)[0] - x))) - Math.abs(x - e.x) * .25; if (w > wert) { wert = w; best = [x, y]; }
    } return best;
  }
  /** Für n Einhörner Plätze über die ganze Wiese: mehrere Aufstellungen auslosen, die mit den meisten Plätzen und dem größten Abstand nehmen. */
  let plaetze = null;
  function verteilung(n, freiX = null) {
    if (!plaetze) { plaetze = []; for (let x = XL; x <= XR; x += 24) for (const y of REIHEN) if (wieseFrei(x, y)) plaetze.push([x, y, rahmen(x, y, 7)]); }
    const l = freiX === null ? plaetze : plaetze.filter(q => !(q[1] > 800 && Math.abs(q[0] - freiX) < 330)), gern = [975, 700, 930, 760, 990, 720], orte = n <= 4 ? [480, -1500, 2700, -2900].slice(0, n) : Array.from({ length: n }, (_, i) => XL + (i + .5) * (XR - XL) / n);
    let best = [], wert = -1; for (let v = 0, gut = 0; v < 60 && gut < 6; v++) {
      const da = []; for (const i of orte.map((_, i) => i).sort(n <= 4 ? undefined : () => Math.random() - .5)) { let p = null, k0 = 9e9; const dy = gern[(i + v) % 6]; for (const q of l) { const k = Math.abs(q[0] - orte[i]) + .8 * Math.abs(q[1] - dy) + Math.random() * 60; if (k < k0 && !da.some(o => stoesst(o[2], q[2]))) { k0 = k; p = q; } } da.push(p || [orte[i], 960, [0, 0, 0, 0]]); }
      const xs = da.map(o => o[0]).sort((a, b) => a - b), k = da.filter(o => o[2][2] !== o[2][0]).length * 1000 + Math.min(600, ...xs.slice(2).map((x, i) => x - xs[i])); if (da.every(o => o[2][2] !== o[2][0])) gut++; if (k > wert) { wert = k; best = da; }
    } return best;
  }
  /** Alle, die gerade nichts anderes tun, gehen an neue freie Plätze: von links nach rechts zugeteilt, damit die Wege kurz sind. */
  function neuVerteilen() { const z = verteilung(herde.length).sort((a, b) => a[0] - b[0]); [...herde].sort((a, b) => a.x - b.x).forEach((e, i) => { if (e.getragen || e.reiter) return; e.geh(z[i][0], z[i][1]); if (Math.abs(z[i][0] - e.x) > 900) e.tempo = 520; e.eng = 0; e.plan = zufall(3, 9); }); }
  if (wiese) { const z = verteilung(stand.frei.length, raum.start[0]); stand.frei.forEach((w, i) => { const e = new Einhorn(w, z[i][0], z[i][1], hz, fy); e.plan = zufall(2, 12); if (Math.abs(e.x - raum.start[0]) < 1200) e.dir = e.x < raum.start[0] ? 1 : -1; herde.push(e); }); }   // die nahen schauen zu Helena
  const kiste = () => { const w = 205 * E.g, h = 600 * E.g; return [E.x - w, E.y - h, w * 2, h]; }, imKaefig = (x, y) => { if (!E || offen) return false; const [a, b, w, h] = kiste(); return x > a - 8 && x < a + w + 8 && y > b - 10 && y < b + h + 10; };
  function freuen(e, n = 6) { e.froh = 2.4; streue('herz', ...e.punkt('oben'), n, { v: 110, hoch: 130, g: 60, dauer: 1.6 }); }
  function steigAuf(p, e) {
    if (e.reiter && e.reiter !== p) absteigen(e); const id = 'einhorn_' + e.wer; p.ziel = null; p.hoehe = 0; p.vh = 0; p.an = { n: id, t: 0, i: 0, klangT: 0, leise: false, s: { pose: 'sitz', arme: 'vor' }, reitet: (x, y, da) => e.geh(klemme(x, XL, XR), klemme(y, 880, 1002), da, true) }; p.platz = { x: e.x, y: e.y - 200, tiefe: e.y + .3, m: e.mass }; p.wende('vorn'); e.reiter = p; e.getragen = null; freuen(e, 9); klang.wiehern(); if (!spricht()) sage('eh_reiten');
    e.geh(e.x > 800 ? e.x - 620 : e.x + 620, 940, null, true);
  }
  function absteigen(e) { const p = e.reiter; e.reiter = null; if (p?.an?.n === 'einhorn_' + e.wer) { p.an = null; p.platz = null; p.x = klemme(e.x + 130, XL, XR); p.y = klemme(e.y, 872, 1000); } }
  function iss(e, o) {
    const [mx, my] = e.punkt('maul'); o.neu = { x: mx, y: my + 45, tiefe: e.y + 1 }; o.h = 0; o.faellt = false; e.ziel = null; e.froh = 0; klang.mampf(); let n = 0; const beiss = () => { if (!raum.dinge.includes(o) || o.amFinger || o.halter) return; const [a, b] = e.punkt('maul'); o.neu.x = a; o.neu.y = b + 45; n++; o.gross *= .72; klang.mampf(); streue('punkt', a, b, 5, { v: 80, gross: .35 }); e.f.kopf.v = -2; if (n < 3) imRaum(beiss, 480); else { raum.sachen.weg(o); freuen(e, 9); e.huepf(420); if (!spricht()) sage('eh_lecker_' + (1 + Math.floor(Math.random() * 2))); } }; imRaum(beiss, 420);
  }
  const ich = {
    herde, get wer() { return offen ? null : wer; }, steigAuf, absteigen,
    ort: () => E && !offen ? [E.x, E.y - 260 * E.g] : null,
    /** Der Käfig in diesem Zimmer wurde aufgeschlossen: Das Einhorn springt heraus und läuft davon. */
    befreit() { offen = .01; const e = new Einhorn(wer, E.x, 930, hz, fy); e.hoehe = E.haengt ? 380 : 90; e.vh = 200; e.dir = E.x > 800 ? -1 : 1; herde.push(e); e.froh = 3; raum.freude(4); imRaum(() => { klang.wiehern(); klang.galopp(); e.geh(E.x > 800 ? -950 : 2550, 965, () => { e.weg = true; }, true); }, 1500); },
    tick(dt) {
      zeit += dt; f.tick(dt); if (tuchT > 0) tuchT += dt; if (offen) offen = Math.min(1, offen + dt * 1.6); strich -= dt; if (E && !offen && !stand.entdeckt[wer]) { if (Math.random() < dt * .22) f.v += zufall(-1.4, 1.4); if (Math.random() < dt * .8) steige('stern', E.x + zufall(-80, 80), E.y - zufall(60, 480) * E.g); }
      if (fest === 1 && !welt.still) { fest = 14; stand.gesehen.fest = 1; speichere(); klang.fanfare(); imRaum(() => klang.tanz(), 1500); sage('fest'); raum.freude(12); } if (fest > 1) { fest = Math.max(1.01, fest - dt); if (Math.random() < dt * 7) streue(['herz', 'stern', 'punkt'][Math.floor(Math.random() * 3)], welt.kamera + zufall(-300, 1900), zufall(150, 700), 3); }
      for (const e of herde) {
        const p = e.reiter; e.tick(dt); if (p) { if (p.an?.n !== 'einhorn_' + e.wer) e.reiter = null; else { const [x, y] = e.punkt('ruecken'); Object.assign(p.platz, { x: x + e.dir * -34 * e.mass, y: y + 4 - Math.abs(Math.sin(e.phase * .5)) * 14 * (e.lauf || 0) * e.mass, tiefe: e.y + .3, m: (e.y - hz) / (fy - hz) * .84 }); p.x = e.x; p.y = klemme(e.y, 872, 1000); if (e.ziel) { p.froh = .5; if (p === welt.helena) welt.blicke(e.x, 420); if (Math.random() < dt * 9) steige('stern', e.x - e.dir * 150, e.y - 60); } } }
        // Auf der Wiese: grasen, an einen freien Platz gehen (ist alles belegt, tauschen zwei die Plätze) oder hüpfen
        if (!wiese || e.ziel || e.getragen || e.reiter || e.froh > 0) continue; if ((e.plan -= dt) > 0) continue; e.plan = zufall(4, 10); const r = Math.random(); if (fest > 1.02) { e.huepf(500); e.froh = 2; e.plan = zufall(.4, 1.2); } else if (!passt(e.x, e.y, e, 0)) { const z = platzNah(e, 700) || platzNah(e, 2600); if (z) { e.geh(...z); e.eng = 0; } else if ((e.eng = (e.eng || 0) + 1) > 2) neuVerteilen(); e.plan = 1; } else if (r < .5) e.grast = zufall(2.5, 5); else if (r < .85) { const z = platzNah(e, 620, true); if (z) e.geh(...z); else { const o = Math.random() < .6 && herde.filter(o => o !== e && !o.ziel && !o.getragen && !o.reiter && o.grast <= 0 && Math.abs(o.x - e.x) < 900).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; if (o) { const a = [e.x, e.y]; e.geh(o.x, o.y); o.geh(...a); } else e.grast = 3; } } else { e.huepf(420); e.froh = 1; }
      }
    },
    figuren() { const l = herde.filter(e => !e.weg).map(e => [e.tiefe, e]); if (E) l.push([E.haengt ? 640 : E.y, { male: maleHier }]); return l; },
    maleHinten() { if (fest > 1.02) { const l = lage('haus_d_regenbogen'); ctx.save(); ctx.globalAlpha = Math.min(1, fest - 1); ctx.translate(800 + (wiese ? welt.kamera * .976 : 0), 640); ctx.scale(1900 / l.w, 900 / l.h); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male('haus_d_regenbogen'); ctx.restore(); } },
    tipp(x, y, vor = 0) {                                                          // vor: Tiefe des Dings, das dort liegt
      if (imKaefig(x, y) && !leute().some(p => p.trifft(x, y) && p.tiefe > E.y)) {
        f.v = 2.2; if (!stand.entdeckt[wer]) { stand.entdeckt[wer] = 1; speichere(); tuchT = .01; klang.stoff(); klang.wusch(); imRaum(() => klang.wiehern(), 700); streue('stern', E.x, E.y - 260 * E.g, 14, { v: 260 }); raum.freude(2.5); sage(['kaefig_oh', 'schloss_' + E.form]); } else if (!tuchT || tuchT > .9) { klang.klimper(); welt.kaefig.zeige(wer); } return 'kaefig';
      }
      const e = bei(x, y); if (!e || e.y < vor || leute().some(p => p.trifft(x, y) && p.tiefe > e.y)) return null; e.huepf(); freuen(e); klang.wiehern(); if (!spricht()) sage('eh_' + e.wer); return 'einhorn';
    },
    /** Einhorn hochheben und versetzen. */
    greif(x, y) {
      const e = bei(x, y); if (!e || !wiese || leute().some(p => p.trifft(x, y) && p.tiefe > e.y)) return null; const zx = x, zy = y; let bewegt = false; return {
        get bewegt() { return bewegt; }, zieh(x, y) { if (!bewegt) { if (Math.hypot(x - zx, y - zy) < 28) return; bewegt = true; absteigen(e); e.ziel = null; e.grast = 0; klang.wiehern(); } e.getragen = [x, y]; e.x = klemme(x, XL, XR); e.froh = .3; },
        los(x, y) { if (!bewegt) return false; e.getragen = null; e.y = klemme(y + 200 * e.mass, HINTEN, 1002); e.hoehe = Math.max(1, (e.y - y - 200 * e.mass) / e.mass); e.vh = 0; e.plan = 3; const h = [raum.nach.huerde, raum.nach.huerde2].find(h => h && raum.imKasten(h, x, y, 60)); if (h) springe(e, h); return 'einhorn'; } };
    },
    aufsteigen(p, x, y) { const e = bei(x, y + 60, 20) || bei(x, y + 160); if (!e || !wiese) return false; steigAuf(p, e); return true; },
    /** Mit der Bürste darüberstreichen. */
    streich(o, x, y) { if (o.n !== 'buerste') return; const e = bei(x, y, 10); if (!e || strich > 0) return; strich = .16; e.ziel = null; e.froh = .6; klang.stoff(); streue('stern', x, y, 2, { gross: .6, v: 90 }); e.striche = (e.striche || 0) + 1; if (e.striche >= 9) { e.striche = 0; e.glanz = 14; freuen(e, 10); klang.glitzer(); if (!spricht()) sage('eh_glanz'); } },
    /** Ein Ding wird auf einem Einhorn losgelassen. */
    nimm(o, x, y) {
      const e = bei(x, y, 14); if (!e || !wiese) return false; if (o.n === 'buerste') { if (!spricht() && !e.glanz) sage('eh_buersten'); raum.sachen.weg(o); return true; }
      if (SCHMUCK[o.n]) { const s = stand.schmuck[e.wer] ||= {}, pl = SCHMUCK[o.n], alt = s[pl]; s[pl] = o.n; speichere(); raum.sachen.weg(o); if (alt && alt !== o.n) { const a = raum.sachen.neuesDing(alt, e.x, e.y - 200); raum.sachen.lege(a, klemme(e.x - e.dir * 210, XL, XR), e.y - 60); } klang.glitzer(); freuen(e, 9); e.huepf(420); if (!spricht()) sage('eh_schick'); return true; }
      if (o.zug?.iss) { iss(e, o); return true; } return false;
    },
    /** Etwas auf der Wiese wurde angetippt: Das nächste Einhorn kommt. */
    ruf(n) {
      if (!wiese) return; const o = raum.nach[n]; if (n === 'huerde' || n === 'huerde2') { const e = naechstes(o.ort[0]); if (e) springe(e, o); return; } if (n === 'startbogen') { if (!herde.length) { sage('wiese_leer'); return; } streue('stern', o.ort[0], 420, 14, { v: 260 }); klang.fanfare(); imRaum(() => welt.oeffne('reiten'), 420); return; } if (!['heu', 'trog', 'beet'].includes(n)) return; const e = naechstes(o.ort[0]); if (!e) return; const s = e.x < o.ort[0] ? -1 : 1; e.plan = 3; e.geh(o.ort[0] + s * (o.l.w / 2 + 105), klemme(o.y + 26, 880, 990), () => { e.dir = -s; e.grast = 2.6; klang[n === 'trog' ? 'wasser' : 'mampf'](); imRaum(() => freuen(e), 2300); }, true);
    },
    parade() { if (!herde.length) { sage('wiese_leer'); return; } klang.fanfare(); klang.galopp(); const mx = klemme(800 + welt.kamera, XL + 1000, XR - 1000); let start = zeit + .8, zug = herde.filter(e => !e.reiter).length;       // Zug quer durchs Bild, danach verteilen sich alle wieder
      herde.forEach((e, i) => { if (e.reiter) return; const y = 890 + i * 9, eile = z => { e.tempo = klemme(Math.abs(z - e.x) / 2.2, 620, 1900); }; e.geh(mx - 1180, y, () => { const los = Math.max(zeit, start); start = los + .42; e.plan = 20; zug--; imRaum(() => { if (e.getragen || e.reiter) return; e.geh(mx + 1150, y, () => { e.froh = .4; e.plan = 3; if (zug <= 0 && !herde.some(o => o !== e && o.ziel && !o.reiter)) neuVerteilen(); }, true); }, (los - zeit) * 1000 + 30); }, true); eile(mx - 1180); }); if (!spricht()) sage('eh_parade'); },
    hinweis(nr) { if (!E || offen) return null; if (!stand.entdeckt[wer]) return nr % 3 === 1 ? { ort: ich.ort(), satz: 'h_tuch' } : null; return (stand.bund[E.form] || 0) && nr % 2 === 0 ? { ort: ich.ort(), satz: 'h_schluessel' } : null; },
  };
  function springe(e, h) { const s = e.x < h.ort[0] ? -1 : 1, y = klemme(h.y + 6, 880, 1000); e.geh(h.ort[0] + s * 300, y, () => { e.geh(h.ort[0] - s * 300, y, () => { freuen(e, 9); if (e.reiter) e.reiter.froh = 2; }, true); imRaum(() => { e.hoehe = 0; e.huepf(760); klang.huepf(.8); streue('stern', h.ort[0], h.l.y, 9); }, 150); }, true); }
  function maleHier() {
    const g = E.g, h = E.haengt, P = PUNKTE.kaefig_gelenke; ctx.save(); if (h) { ctx.translate(E.x, -60); ctx.rotate(f.w * .1 + Math.sin(zeit * 1.1) * .012); ctx.translate(-E.x, 60); ctx.strokeStyle = '#d9b48a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(E.x, -80); ctx.lineTo(E.x, E.y - 585 * g); ctx.stroke(); } else { schatten(E.x, E.y - 4, 250 * g, .5); ctx.translate(E.x, E.y); ctx.rotate(f.w * .035); ctx.translate(-E.x, -E.y); }
    ctx.translate(E.x, E.y); ctx.scale(g, g); const ab = stand.entdeckt[wer] || offen; if (ab) maleKaefig(E.form, { tuer: offen, schloss: offen, innen: offen ? null : () => { ctx.save(); ctx.translate(18, P.boden[1] + 32); ctx.scale(.84, .84); maleEinhorn(wer, { kopf: Math.sin(zeit * 1.3) * .07 + f.w * .1, schweif: Math.sin(zeit * 2) * .15, zu: Math.sin(zeit * .8) > .97 }); ctx.restore(); } });
    if (!ab || (tuchT && tuchT < 1)) { const t = ab ? tuchT : 0; ctx.globalAlpha = Math.max(0, 1 - t); ctx.translate(t * 420, -Math.sin(t * 2) * 330); ctx.rotate(t * 1.1); male('einhorn_d_tuch_' + E.tuch); } ctx.restore();
  }
  return ich;
}
