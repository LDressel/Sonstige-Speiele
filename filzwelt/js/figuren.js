// Puppen und Katzen aus Einzelteilen, bewegt mit Federn
import { WEIT, aufLeinwand, ctx, male, lage, PUNKTE, gibt, stand, speichere } from './kern.js';
import { PUPPEN, EBENEN, REIFEN, SCHLEIFEN, SITZ } from '../daten/puppen.js';
import { VERDRAENGT } from '../daten/kleidung.js';
import { maleInHand, maleAmMund } from './sachen.js';
import { steige } from './effekte.js';
const G = Math.PI / 180;
/** Takt beim Essen: erster Bissen nach BISS0 Sekunden, dann alle BISS Sekunden einer. */
export const BISS0 = .6, BISS = .85;
/** Gedämpfte Feder: läuft weich und leicht überschwingend zum Ziel. */
export class Feder {
  constructor(w = 0, haerte = 170, daempfung = 15) { this.w = this.ziel = w; this.v = 0; this.k = haerte; this.d = daempfung; }
  tick(dt) { this.v += ((this.ziel - this.w) * this.k - this.v * this.d) * dt; this.w += this.v * dt; return this.w; }
}
let FLECK = null;
export function schatten(x, y, rx, a = .3) {                                            // einmal vorgezeichnet, dann nur noch verkleinert
  FLECK ||= aufLeinwand(256, 256, () => { const g = ctx.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(88,48,28,1)'); g.addColorStop(.55, 'rgba(88,48,28,.55)'); g.addColorStop(1, 'rgba(88,48,28,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256); });
  if (!(rx > 0) || a <= 0) return; const v = ctx.globalAlpha; ctx.globalAlpha = v * Math.min(1, a); ctx.drawImage(FLECK, x - rx, y - rx * .24, rx * 2, rx * .48); ctx.globalAlpha = v;
}
const um = ([x, y], w) => { ctx.translate(x, y); ctx.rotate(w); ctx.translate(-x, -y); };

export class Puppe {
  constructor(wer, x, y, horizont, fussY) {
    Object.assign(this, { wer, x, y, horizont, fussY, ziel: null, sicht: 'vorn', dreh: 1, phase: 0, uhr: 0, blinzelIn: 2, blinzel: 0, froh: 0, winkt: 0, an: null, platz: null, getragen: null, hand: null, tut: null, probe: null, hoehe: 0, vh: 0, blick: 0, wuchs: 1, schweb: 0, zauber: null, schritt: () => {}, da: null });
    this.f = { kopf: new Feder(0, 120, 11), stauch: new Feder(0, 260, 13), neig: new Feder(0, 120, 13), oal: new Feder(), oar: new Feder(), ual: new Feder(), uar: new Feder(), zopf: new Feder(0, 75, 5), schwung: new Feder(0, 60, 4), kipp: new Feder(1, 300, 22) };
  }
  get mass() { return this.wuchs * PUPPEN[this.wer].gross * (this.platz ? this.platz.m : (this.y - this.horizont) / (this.fussY - this.horizont)); }
  /** Was die Puppe anhat: { platz: stueck }, wird gespeichert. */
  get kleidung() { return this.probe || (stand.kleidung[this.wer] ||= { ...PUPPEN[this.wer].kleidung }); }
  zieheAn(platz, stueck) { const k = this.kleidung; if (k[platz] === stueck) delete k[platz]; else { k[platz] = stueck; for (const v of VERDRAENGT[platz]) delete k[v]; } this.f.stauch.v = 3; speichere(); return k[platz] === stueck; }
  stoff(teil) { const k = this.kleidung; for (const st of [...Object.values(k), k.schuhe ? null : 'schuhe_socken']) if (st) { const n = `k_${st}_${this.sicht}_${teil}`; if (gibt(n)) return n; } return null; }
  get tiefe() { return this.platz ? this.platz.tiefe : this.y; }
  geh(x, y, da = null) { if (this.an?.reitet) { this.an.reitet(x, y, da); return; } if (this.an) { this.y = Math.max(870, Math.min(1000, this.platz.tiefe + 40)); this.x = this.platz.x; this.an = null; this.platz = null; } this.ziel = [x, y]; this.da = da; this.winkt = 0; }
  winke(t = 2.2) { this.ziel = null; this.winkt = t; this.froh = Math.max(this.froh, t); this.wende('vorn'); }
  huepf(v = 620) { if (this.hoehe <= 0) { this.vh = v; this.f.stauch.v = -2; } }
  wende(s, d = 1) { if (s !== this.sicht || d !== this.dreh) { this.sicht = s; this.dreh = d; this.f.kipp.w = .8; } }
  tick(dt) {
    const f = this.f; this.uhr += dt; this.froh -= dt; this.winkt -= dt;
    { const z = this.zauber; if (z && (z.t -= dt) <= 0) { this.zauber = null; this.huepf(300); } const a = this.zauber?.art, k = Math.min(1, dt * 3.5); this.wuchs += ((a === 'gross' ? 1.32 : a === 'klein' ? .5 : 1) - this.wuchs) * k; if (Math.abs(this.wuchs - 1) < .002) this.wuchs = 1; this.schweb += ((a === 'schweben' ? 105 + Math.sin(this.uhr * 2) * 22 : 0) - this.schweb) * k; if (this.schweb < .3) this.schweb = 0; if (a && Math.random() < dt * (a === 'glitzer' ? 16 : 2.5)) steige('stern', this.fussort[0] + (Math.random() - .5) * 220 * this.mass, this.fussort[1] - Math.random() * 430 * this.mass); }
    let laeuft = false;
    if (this.ziel && !this.tut?.von) {
      const dx = this.ziel[0] - this.x, dy = this.ziel[1] - this.y, d = Math.hypot(dx, dy * 1.8), v = PUPPEN[this.wer].tempo * (WEIT > 600 && d > 500 ? 1.8 : 1) * this.mass * dt;
      if (d <= v) { this.x = this.ziel[0]; this.y = this.ziel[1]; this.ziel = null; this.wende('vorn'); f.stauch.v = 1.6; this.da?.(); this.da = null; }
      else { laeuft = true; this.x += dx / d * v; this.y += dy / d * v; this.wende('seite', Math.abs(dx) < 12 ? this.dreh : Math.sign(dx)); }
    }
    const vor = Math.sin(this.phase);
    if (laeuft) { this.phase += dt * 10.5; if (Math.sign(vor) !== Math.sign(Math.sin(this.phase))) this.schritt(); } else this.phase = 0;
    const s = Math.sin(this.phase), atem = Math.sin(this.uhr * 2.1);
    if (this.vh || this.hoehe > 0) { this.hoehe += this.vh * dt; this.vh -= 2300 * dt; if (this.hoehe <= 0) { this.hoehe = 0; this.vh = 0; f.stauch.v = 3; } }
    // Ziele der Federn
    f.neig.ziel = laeuft ? .06 : Math.sin(this.uhr * .9) * .008;
    f.kopf.ziel = laeuft ? s * .035 - .03 : this.blick * .13 + Math.sin(this.uhr * 1.1) * .018 + (this.winkt > 0 ? -.07 : 0);
    const luft = this.hoehe + this.schweb > 5 ? .75 : 0;
    f.oal.ziel = laeuft ? s * .55 : .04 * atem + luft; f.ual.ziel = laeuft ? -.25 - .2 * s : luft * .4;
    f.oar.ziel = laeuft ? -s * .55 : this.winkt > 0 ? -1.2 : -.04 * atem - luft; f.uar.ziel = laeuft ? -.25 + .2 * s : this.winkt > 0 ? -.8 + Math.sin(this.uhr * 13) * .38 : -luft * .4;
    if (this.getragen) { f.oal.ziel = .9 + Math.sin(this.uhr * 9) * .2; f.oar.ziel = -.9 - Math.sin(this.uhr * 9) * .2; f.ual.ziel = .5; f.uar.ziel = -.5; }
    if (this.an && this.winkt <= 0) {                                               // an einem Möbel beschäftigt
      const q = Math.sin(this.an.t * 9), a = this.an.t < 24 ? this.an.s.arme : null, [ol, ul] = { haende: [.05, -1.5 + q * .25], hoch: [1.1 + q * .22, .7 + q * .3], tasten: [.1, -1.2 + q * .3], rueren: [.1, -1.1 + q * .35], vor: [.1, -1.15] }[a] || [.02, -.35]; f.oal.ziel = ol; f.ual.ziel = ul; f.oar.ziel = -ol; f.uar.ziel = a === 'tasten' || a === 'rueren' ? 1.2 + q * .3 : -ul;
    }
    if (this.tanz) {                                                               // tanz: { art, s } mit s = -1 bis 1 im Takt der Musik
      const { art, s: q } = this.tanz, a = Math.abs(q), [ol, ul, or, ur, ne] = { klatsch: [.05, -1.55 + a * .5, -.05, 1.55 - a * .5, q * .02], huefte: [.6 + q * .4, .35 + q * .5, -.6 + q * .4, -.35 + q * .5, -q * .075], sprung: [1.35, .5, -1.35, -.5, 0], links: [1.25, .3, -.1, 1.1, -.09], rechts: [.1, -1.1, -1.25, -.3, .09], dreh: [1.05, .25, -1.05, -.25, 0], welle: [1.45 + q * .25, .45 + q * .35, -1.45 + q * .25, -.45 + q * .35, q * .05], knicks: [.75, .2, -.75, -.2, 0] }[art] || [.3 + q * .18, -.2, -.3 + q * .18, .2, q * .03];
      f.oal.ziel = ol; f.ual.ziel = ul; f.oar.ziel = or; f.uar.ziel = ur; f.neig.ziel = ne; f.kopf.ziel = -ne * .8 + q * .03;
    }
    if (this.hand) {                                                               // etwas in der Hand: halten, zum Mund führen oder damit wackeln
      const r = laeuft && this.sicht === 'seite' ? ['oal', 'ual'] : ['oar', 'uar'], isst = this.tut?.von, wackel = this.tut && !isst ? Math.sin(this.tut.t * 11) * .3 : 0; f[r[0]].ziel = isst ? -.3 : -.18 + (this.tut && !isst ? -.35 : 0); f[r[1]].ziel = isst ? -2.35 - (this.kaut > .6 ? .3 : 0) : -1.25 + wackel; if (isst) { if (this.sicht !== 'vorn') this.wende('vorn'); f.kopf.ziel = Math.sin(this.tut.t * 14) * (this.kaut < .6 ? .022 : 0); f.stauch.ziel = this.kaut < .6 ? Math.sin(this.tut.t * 14) * .008 : 0; }
    }
    f.stauch.ziel = this.tanz ? (this.tanz.art === 'knicks' ? .16 : .012 + Math.abs(this.tanz.s) * .03) : laeuft ? 0 : atem * .006;
    f.schwung.ziel = laeuft ? -.1 + s * .09 : this.tanz ? this.tanz.s * (this.tanz.art === 'huefte' ? .2 : .12) : Math.sin(this.uhr * 1.3) * .012; f.schwung.v += -f.neig.v * dt * 14;
    f.zopf.ziel = laeuft ? .16 + s * .06 : 0; f.zopf.v += -f.kopf.v * dt * 9 - this.vh * dt * .012; f.kipp.ziel = 1;
    for (const k in f) f[k].tick(dt);
    this.geht = laeuft; this.beine = laeuft ? s : 0; this.wipp = laeuft ? Math.abs(Math.cos(this.phase)) * 9 : 0;
    // Blinzeln
    this.blinzelIn -= dt; if (this.blinzelIn < 0) { this.blinzel = .19; this.blinzelIn = Math.random() < .2 ? .35 : 2 + Math.random() * 3; } this.blinzel -= dt;
  }
  /** Isst oder trinkt gerade: 0 = Mund weit offen vor dem Bissen, bis 1 = fertig gekaut. */
  /** Hinter einem Tisch reckt sich beim Essen hoch, wer isst, sonst verdeckt die Tischplatte das Essen. */
  get reckt() { const t = this.tut; return this.hand && t?.von ? Math.min(1, t.t / .4) : 0; }
  get kaut() { const t = this.tut; return t?.von ? (t.t < BISS0 ? 1 : ((t.t - BISS0) / BISS) % 1) : null; }
  gesicht() { if (this.miene) return this.miene; if (this.an?.s.pose === 'liegt') return 'kopf_zu'; if (this.tut?.von) { const q = this.kaut, m = q > .66 || this.tut.t < BISS0 || this.tut.art === 'trinken'; return m && this.tut.t > .15 ? 'kopf_mund' : this.blinzel > 0 ? 'kopf_zu' : 'kopf_kau'; } if (this.froh > 0) return 'kopf_froh'; const b = this.blinzel; return b > .15 || (b > 0 && b < .045) ? 'kopf_halb' : b > 0 ? 'kopf_zu' : 'kopf_offen'; }
  male() {
    const f = this.f, m = this.mass, P = PUNKTE[`${this.wer}_${this.sicht}_gelenke`], pre = `${this.wer}_${this.sicht}_`, seite = this.sicht === 'seite', b = this.beine;
    const pl = this.platz, sitzt = pl && this.an?.s.pose === 'sitz', gt = this.getragen, dreht = this.an?.s.dreht ? Math.cos(Math.min(this.an.t, 6) * Math.PI * 2 / 1.5) : 1;
    if (this.ohneSchatten) { /* fliegt, klettert, schwimmt */ } else if (!pl && !gt) schatten(this.x, this.y - 6 * m, 128 * m * Math.max(.2, 1 - (this.hoehe + this.schweb) / 500), .66 * Math.max(0, 1 - (this.hoehe + this.schweb) / 260)); else if (gt) schatten(gt[0], 960, 90, .3);
    ctx.save(); if (gt) { ctx.translate(gt[0], gt[1] + 330 * m); ctx.translate(0, -330 * m); ctx.rotate(Math.sin(this.uhr * 5) * .07); ctx.translate(0, 330 * m); } else if (pl) { ctx.translate(pl.x + (pl.dx || 0), pl.y + (pl.dy || 0) - (this.hoehe + this.schweb * .4) * m); if (sitzt) ctx.translate(0, 150 * m); if (this.an.s.pose === 'liegt') { if (this.an.s.flip) ctx.scale(-1, 1); ctx.rotate(-Math.PI / 2 + .06); ctx.translate(0, 190 * m); } if (pl.flug) ctx.translate(0, 150 * m); if (Math.abs(dreht) < 1) ctx.scale(Math.sign(dreht || 1) * Math.max(.12, Math.abs(dreht)), 1); } else ctx.translate(this.x, this.y - (this.hoehe + this.schweb) * m); ctx.scale(m * this.dreh * f.kipp.w * (1 + f.stauch.w * .5), m * (1 - f.stauch.w * .5));
    const winkt = !seite && (f.oar.w < -.7 || this.hand), folge = winkt ? [...EBENEN.vorn.filter(t => t !== 'unterarm_r' && t !== 'k:band_r'), 'unterarm_r', 'k:band_r'] : EBENEN[this.sicht];   // winkender Arm liegt vor dem Zopf
    const isst = !!(this.hand && this.tut?.von); for (let t of folge) {
      let b1 = null; if (t.startsWith('k:')) { t = t.slice(2); b1 = this.stoff(t); if (!b1) continue; } else if (!gibt(pre + (t === 'kopf' ? 'kopf_offen' : t))) continue;
      const n = t.slice(-1), links = n === 'l'; ctx.save();
      if (/^(bein|schuh|hose)/.test(t)) { if (sitzt || pl?.flug) { const hy = P['huefte_' + n][1]; ctx.translate(links ? -9 : 9, hy + 34); ctx.scale(1.06, .62); ctx.translate(0, -hy); um(P['huefte_' + n], Math.sin(this.uhr * 2.2 + (links ? 0 : 2)) * .06); } else if (gt) um(P['huefte_' + n], Math.sin(this.uhr * 7 + (links ? 0 : 2)) * .22); const w = (links ? b : -b); um(P['huefte_' + n], -w * .42); if (this.geht) ctx.translate(0, -Math.max(0, Math.cos(this.phase) * (links ? 1 : -1)) * 13); }
      else {
        ctx.translate(0, -this.wipp); um([0, 0], f.neig.w);
        if (/arm|band/.test(t)) { um(P['schulter_' + n], links ? f.oal.w : f.oar.w); if (t[0] === 'u' || t[0] === 'b') um(P['ellbogen_' + n], links ? f.ual.w : f.uar.w); }
        else if (/^(kopf|haar|zopf|schleife|hut)/.test(t)) { um(P.hals, f.kopf.w); if (t.startsWith('zopf')) um(P['zopf_' + n], f.zopf.w * (seite ? 1 : links ? 1 : -1) + Math.sin(this.uhr * 1.7 + (links ? 0 : 1)) * .015); }
      }
      if (t === 'bast' || t === 'umhang' || t === 'kette') { const y = lage(b1).y + 6, w = f.schwung.w * { bast: 1, umhang: 1.1, kette: .35 }[t]; ctx.transform(1, Math.abs(w) * .05, -w, 1 - Math.abs(w) * .1, w * y, Math.abs(w) * .1 * y); }   /* oben fest, unten schwingt es mit */
      if (t === 'hut') { const h = this.kleidung.kopf, s = SITZ[this.wer]; ctx.translate(0, REIFEN.includes(h) ? s.reif : SCHLEIFEN.includes(h) ? s.schleife : 0); }
      male(b1 || pre + (t === 'kopf' ? this.gesicht() : t));
      if (isst && t === 'unterarm_r') { ctx.restore(); ctx.save(); this.amMund(P, pre); }
      if (this.hand && !isst && t === (seite ? 'unterarm_l' : 'unterarm_r')) { const [x, y] = seite ? [-40, -116] : [122, -138], w = -f.neig.w - (seite ? f.oal.w + f.ual.w : f.oar.w + f.uar.w); ctx.save(); ctx.translate(x, y); ctx.rotate(w); maleInHand(this.hand, this); ctx.restore(); }
      ctx.restore();
    }
    ctx.restore();
  }
  /** Das Essen direkt vor dem Mund, im Takt der Bissen. */
  amMund(P, pre) {
    const f = this.f, l = lage(pre + 'kopf_offen'), q = this.kaut, t = this.tut.t, a = Math.min(1, t / .45), h = a * a * (3 - 2 * a); ctx.translate(0, -this.wipp); um([0, 0], f.neig.w); um(P.hals, f.kopf.w);
    const mx = l.x + l.w * .5, my = l.y + l.h * .83, weg = q > .66 ? 1 - (q - .66) / .34 : 1; ctx.translate(122 + (mx - 122) * h, -138 + (my + 7 + weg * 24 + 138) * h); maleAmMund(this.hand, this);
  }
  get fussort() { const p = this.platz, m = this.mass; return p ? [p.x + (p.dx || 0), p.y + (p.dy || 0) + (this.an.s.pose === 'sitz' || p.flug ? 110 * m : 0)] : [this.x, this.y - this.schweb * m]; }
  trifft(x, y) { const m = this.mass, [fx, fy] = this.fussort; if (this.an?.s.pose === 'liegt') return Math.abs(x - fx) < 230 && Math.abs(y - fy) < 90; return Math.abs(x - fx) < 125 * m && y < fy + 10 && y > fy - 520 * m; }
  get kopf() { const [x, y] = this.fussort; return this.an?.s.pose === 'liegt' ? [x + (this.an.s.flip ? 170 : -170), y - 40] : [x, y - 390 * this.mass]; }
}

export class Katze {
  constructor(wer, x, y, horizont, fussY) { Object.assign(this, { wer, x, y, horizont, fussY, uhr: 0, zu: 0, blinzelIn: 3, blinzel: 0, hops: null, schau: 0, dreh: 1, hoehe: 0 }); this.f = { kopf: new Feder(0, 90, 10), stauch: new Feder(0, 240, 11) }; }
  get mass() { return (this.y - this.horizont) / (this.fussY - this.horizont); }
  streicheln() { this.zu = 2.4; this.f.stauch.v = 2.4; }
  spring(x, y, da) { const n = Math.max(1, Math.round(Math.hypot(x - this.x, y - this.y) / 150)); this.hops = { x0: this.x, y0: this.y, x, y, n, t: 0, da }; }
  tick(dt) {
    this.uhr += dt; this.zu -= dt; const f = this.f;
    if (this.hops) {
      const h = this.hops, a = Math.floor(h.t); h.t += dt / .42; const p = Math.min(h.t / h.n, 1), i = h.t % 1; this.x = h.x0 + (h.x - h.x0) * p; this.y = h.y0 + (h.y - h.y0) * p; this.hoehe = p < 1 ? Math.sin(i * Math.PI) * 62 : 0;
      if (Math.floor(h.t) !== a) f.stauch.v = 2.6; if (p >= 1) { this.hops = null; h.da?.(); }
    }
    f.kopf.ziel = this.zu > 0 ? .13 : Math.max(-1, Math.min(1, this.schau)) * .11 + Math.sin(this.uhr * .7) * .03; f.stauch.ziel = this.zu > 0 ? .03 + Math.sin(this.uhr * 9) * .012 : Math.sin(this.uhr * 1.8) * .012; f.kopf.tick(dt); f.stauch.tick(dt);
    this.blinzelIn -= dt; if (this.blinzelIn < 0) { this.blinzel = .15; this.blinzelIn = 2.5 + Math.random() * 4; } this.blinzel -= dt;
  }
  male() {
    const m = this.mass, P = PUNKTE[this.wer + '_gelenke'], f = this.f; schatten(this.x + 6, this.y - 8 * m, 100 * m, .55 * (1 - this.hoehe / 180));
    ctx.save(); ctx.translate(this.x, this.y - this.hoehe * m); ctx.scale(m * (1 + f.stauch.w * .5), m * (1 - f.stauch.w * .5));
    ctx.save(); um(P.schwanz, Math.sin(this.uhr * (this.zu > 0 ? 3.2 : 1.5)) * .16 + Math.sin(this.uhr * .6) * .06); male(this.wer + '_schwanz'); ctx.restore();
    male(this.wer + '_koerper'); ctx.save(); um(P.hals, f.kopf.w); male(this.wer + (this.zu > 0 || this.blinzel > 0 ? '_kopf_zu' : '_kopf_offen')); ctx.restore(); ctx.restore();
  }
  trifft(x, y) { const m = this.mass; return Math.abs(x - this.x - 10) < 100 * m && y < this.y + 14 && y > this.y - 215 * m; }
}
