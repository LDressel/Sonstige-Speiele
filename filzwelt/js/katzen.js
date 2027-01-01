// Gekaufte Katzen leben im Haus: sitzen, hüpfen, mit Wolle spielen, schlafen, gestreichelt werden
import { imRaum, ctx, male, klang, stand, XL, XR } from './kern.js';
import { Katze, Feder, schatten } from './figuren.js';
import { streue, steige, zufall, klemme } from './effekte.js';
import { KATZEN, KATZENPLAETZE, KATZENZIMMER } from '../daten/katzen.js';
import { SCHLOSSZIMMER, HOECHSTENS_KATZEN } from '../daten/schloss.js';

/** Schlosszimmer mit den wenigsten Katzen, damit sich alle zehn gut verteilen. */
export function schlossplatz(ort) { const zahl = z => Object.values(ort).filter(o => o === z).length, l = Object.keys(SCHLOSSZIMMER).sort(() => Math.random() - .5).sort((a, b) => zahl(a) - zahl(b)); return l.find(z => zahl(z) < HOECHSTENS_KATZEN) || l[0]; }
/** Welche Katze ist gerade in welchem Zimmer? Wird bei jedem Besuch im Haus neu verteilt, höchstens zwei je Zimmer. */
export function verteile(ort) {
  const voll = {}; for (const k in ort) delete ort[k];
  for (const k of stand.katzen) { if (stand.wo[k]) { ort[k] = stand.wo[k].o; voll[ort[k]] = (voll[ort[k]] || 0) + 1; } }
  for (const k of stand.katzen) { if (ort[k]) continue; if (KATZEN[k]?.ort) { ort[k] = schlossplatz(ort); continue; } let z; do z = KATZENZIMMER[Math.floor(Math.random() * KATZENZIMMER.length)]; while ((voll[z] || 0) >= 2); voll[z] = (voll[z] || 0) + 1; ort[k] = z; }
}
/** Freie Plätze, nicht dort, wo schon jemand steht. */
export function plaetze(n, besetzt, orte = KATZENPLAETZE) { const l = orte.filter(([x, y]) => besetzt.every(([a, b]) => Math.abs(a - x) > 165 || Math.abs(b - y) > 95)).sort(() => Math.random() - .5); return l.slice(0, n); }

export class Heimkatze extends Katze {
  constructor(...a) { super(...a); this.laune = zufall(3, 9); this.schlaf = Math.random() < .35 ? zufall(12, 24) : 0; this.wolle = null; this.stups = 0; this.auf = null; this.getragen = null; this.faellt = false; this.vh = 0; }
  get mass() { return this.auf ? this.auf.m : super.mass; }
  get tiefe() { return this.getragen ? 2000 : this.auf ? this.auf.tiefe : this.y; }
  /** Vom Möbel herunterspringen. */
  runter() { if (!this.auf) return; const y = this.y; this.auf = null; this.y = Math.max(888, y); this.hoehe = (this.y - y) / this.mass; this.vh = 0; this.faellt = true; }
  spring(x, y, da) { this.runter(); this.faellt = false; super.spring(x, y, da); }
  tick(dt) {
    super.tick(dt); if (this.getragen) return; if (this.faellt) { this.hoehe += this.vh * dt; this.vh -= 2300 * dt; if (this.hoehe <= 0) { this.hoehe = 0; this.faellt = false; this.f.stauch.v = 3; klang.plumps(.2); } return; } if (this.wolle) this.rolle(dt); if (this.schlaf > 0) { this.schlaf -= dt; if (this.schlaf <= 0) this.f.stauch.v = 3; return; }
    this.laune -= dt; if (this.laune > 0 || this.hops || this.wolle || this.zu > 0) return; this.laune = zufall(5, 11); const r = Math.random(); if (this.auf && r > .28) { this.runter(); this.laune = 1.6; return; }
    if (r < .28) { this.schlaf = zufall(13, 25); this.f.stauch.v = -2; }
    else if (r < .62) this.spring(klemme(this.x + zufall(-260, 260), XL + 40, XR), klemme(this.y + zufall(-60, 60), 880, 1000));
    else this.spiele();
  }
  spiele() { const d = this.x > 800 ? -1 : 1; this.wolle = { x: this.x + d * 90, y: this.y + 6, z: 0, vx: d * 260, vz: 380, n: 0, t: 0, w: 0 }; }
  rolle(dt) {
    const b = this.wolle; b.t += dt; b.x = klemme(b.x + b.vx * dt, XL - 20, XR + 20); b.w += b.vx * dt / 38; b.z += b.vz * dt; b.vz -= 1700 * dt; if (b.z <= 0) { b.z = 0; b.vz = b.vz < -90 ? b.vz * -.5 : 0; b.vx *= Math.exp(-dt * 1.6); }
    if (b.weg) { if ((b.weg -= dt) <= 0) this.wolle = null; return; }
    if (Math.abs(b.vx) < 60 && !this.hops && this.schlaf <= 0) { const d = Math.sign(b.x - this.x) || 1; this.spring(b.x - d * 95, this.y, () => { if (!this.wolle) return; if (++b.n > 2) { b.weg = .6; return; } b.vx = (b.x > XR - 170 ? -1 : b.x < XL + 180 ? 1 : d) * zufall(230, 330); b.vz = 420; }); }
  }
  tipp() {
    streue('herz', this.x, this.y - 170 * this.mass, 6, { v: 90, hoch: 130, g: 40, dauer: 1.7 }); klang.schnurren(); this.laune = Math.max(this.laune, 4);
    if (this.schlaf > 0) { this.f.stauch.v = 1.4; if (++this.stups > 1) { this.stups = 0; this.schlaf = 0; this.f.stauch.v = 3; klang.miau(); } } else { this.streicheln(); if (Math.random() < .4) imRaum(klang.miau, 800); }
  }
  male() {
    if (this.getragen) { this.zu = 0; ctx.save(); const [x, y] = this.getragen; ctx.translate(x, y); ctx.rotate(Math.sin(this.uhr * 7) * .1); ctx.translate(-x, -y); super.male(); ctx.restore(); return; }
    const m = this.mass, b = this.wolle; if (b && this.schlaf > 0) b.weg ||= .6;
    if (this.schlaf > 0) { const a = Math.sin(this.uhr * 1.7) * .018 + this.f.stauch.w * .3; schatten(this.x, this.y - 6, 125 * m, .5); ctx.save(); ctx.translate(this.x, this.y); ctx.scale(m * (1 - a * .4), m * (1 + a)); male(this.wer + '_schlaf'); ctx.restore(); } else super.male();
    if (b) { const s = m * .8 * (b.weg ? b.weg / .6 : Math.min(1, b.t * 6)); schatten(b.x, b.y - 4, 48 * s, .35); ctx.save(); ctx.translate(b.x, b.y - b.z - 34 * s); ctx.rotate(b.w); ctx.scale(s, s); ctx.translate(0, 38); male('spiel_wolle'); ctx.restore(); }
  }
}
/** Eine Katze hochheben: auf den Boden, auf ein Möbel oder zu einer Figur setzen. */
export function greifKatze(k, raum, welt, x, y) {
  const zx = x, zy = y; let bewegt = false; const S = raum.stellen.S; return {
    get bewegt() { return bewegt; }, get katze() { return k; },
    zieh(x, y) { if (!bewegt) { if (Math.hypot(x - zx, y - zy) < 28) return; bewegt = true; k.runter(); k.hops = null; k.wolle = null; k.schlaf = 0; k.faellt = false; k.hoehe = 0; klang.miau(); } k.getragen = [x, y - 90]; k.x = x; k.y = 930; k.hoehe = (930 - y - 95) / k.mass; if (Math.random() < .08) steige('herz', x, y - 100); },
    los(x, y) {
      if (!bewegt) return false; k.getragen = null; k.laune = 5; const p = [welt.helena, ...raum.gaeste].filter(p => p.trifft(x, y)).sort((a, b) => b.tiefe - a.tiefe)[0];
      if (p) { const [px, py] = p.fussort, r = px > XR - 170 ? -1 : 1; k.x = px + r * 112; k.y = klemme(py + 10, 885, 1002); k.hoehe = 70; k.vh = 0; k.faellt = true; k.zu = 3; p.froh = 3; p.wende('vorn'); klang.schnurren(); streue('herz', (px + k.x) / 2, py - 250, 9, { v: 110, hoch: 130, g: 40, dauer: 1.7 }); return 'katze'; }
      const n = raum.stellen.wo(x, y), s = n && S[n]; if (n && ['wanne', 'dusche', 'brunnen', 'waschbecken', 'spuele'].includes(n)) { const q = raum.stellen.kasten(n); klang.platsch(); klang.miau(); for (let i = 0; i < 14; i++) steige('tropfen', x + zufall(-80, 80), y - 40); k.x = klemme(q[0] + q[2] / 2, XL, XR); k.y = 890; k.hoehe = 0; k.spring(klemme(k.x + (k.x > 800 ? -330 : 330), XL, XR), 950); return 'katze'; }
      if (s && ['sitz', 'liegt', 'rein'].includes(s.pose) && !s.auf) { const q = raum.stellen.kasten(n), t = raum.stellen.tiefe(n), voll = [welt.helena, ...raum.gaeste].some(p => p.an?.n === n); k.x = s.ort ? s.ort[0] + 90 : q[0] + q[2] * (voll ? .22 : s.x ?? .5); k.y = s.ort ? s.ort[1] + 40 : q[1] + q[3] * (s.y ?? .6); k.auf = { n, tiefe: (s.ort ? s.ort[2] : t) + (s.pose === 'rein' ? -.4 : s.vor || .7), m: (Math.max(t, 800) - raum.hz) / (raum.fy - raum.hz) }; k.hoehe = 0; k.f.stauch.v = 3; k.zu = 2.5; klang.schnurren(); streue('herz', k.x, k.y - 130, 7, { v: 90, hoch: 130, g: 40, dauer: 1.7 }); if (s.pose !== 'rein') k.schlaf = 14; return 'katze'; }
      k.x = klemme(x, XL, XR); const f = y + 95; k.y = klemme(f, 885, 1002); k.hoehe = Math.max(0, k.y - f) / k.mass; k.vh = 0; k.faellt = true; return 'katze';
    },
  };
}
/** Katze auf einem Kissen im Katzenkorb. */
export class Kaufkatze extends Katze {
  constructor(wer, [x, y, tiefe], horizont, fussY) { super(wer, x, y, horizont, fussY); this.fest = (tiefe - horizont) / (fussY - horizont) * .92; this.tiefe = tiefe + 1; this.y = y - 14 * this.fest; this.uhr = Math.random() * 9; }
  get mass() { return this.fest || super.mass; }
}
export const preisVon = k => KATZEN[k].preis, fuerSchein = k => !!KATZEN[k].schein;
