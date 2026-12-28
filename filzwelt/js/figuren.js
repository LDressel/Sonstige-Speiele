// Puppen und Katzen aus Einzelteilen, bewegt mit Federn
import { ctx, male, PUNKTE, gibt, stand, speichere } from './kern.js';
import { PUPPEN, EBENEN } from '../daten/puppen.js';
import { VERDRAENGT } from '../daten/kleidung.js';
const G = Math.PI / 180;
/** Gedämpfte Feder: läuft weich und leicht überschwingend zum Ziel. */
export class Feder {
  constructor(w = 0, haerte = 170, daempfung = 15) { this.w = this.ziel = w; this.v = 0; this.k = haerte; this.d = daempfung; }
  tick(dt) { this.v += ((this.ziel - this.w) * this.k - this.v * this.d) * dt; this.w += this.v * dt; return this.w; }
}
export function schatten(x, y, rx, a = .3) {
  ctx.save(); ctx.translate(x, y); ctx.scale(1, .24); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, `rgba(88,48,28,${a})`); g.addColorStop(.55, `rgba(88,48,28,${a * .55})`); g.addColorStop(1, 'rgba(88,48,28,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
}
const um = ([x, y], w) => { ctx.translate(x, y); ctx.rotate(w); ctx.translate(-x, -y); };

export class Puppe {
  constructor(wer, x, y, horizont, fussY) {
    Object.assign(this, { wer, x, y, horizont, fussY, ziel: null, sicht: 'vorn', dreh: 1, phase: 0, uhr: 0, blinzelIn: 2, blinzel: 0, froh: 0, winkt: 0, hoehe: 0, vh: 0, blick: 0, schritt: () => {}, da: null });
    this.f = { kopf: new Feder(0, 120, 11), stauch: new Feder(0, 260, 13), neig: new Feder(0, 120, 13), oal: new Feder(), oar: new Feder(), ual: new Feder(), uar: new Feder(), zopf: new Feder(0, 75, 5), kipp: new Feder(1, 300, 22) };
  }
  get mass() { return (this.y - this.horizont) / (this.fussY - this.horizont) * PUPPEN[this.wer].gross; }
  /** Was die Puppe anhat: { platz: stueck }, wird gespeichert. */
  get kleidung() { return stand.kleidung[this.wer] ||= { ...PUPPEN[this.wer].kleidung }; }
  zieheAn(platz, stueck) { const k = this.kleidung; if (k[platz] === stueck) delete k[platz]; else { k[platz] = stueck; for (const v of VERDRAENGT[platz]) delete k[v]; } this.f.stauch.v = 3; speichere(); return k[platz] === stueck; }
  stoff(teil) { const k = this.kleidung; for (const st of [...Object.values(k), k.schuhe ? null : 'schuhe_socken']) if (st) { const n = `k_${st}_${this.sicht}_${teil}`; if (gibt(n)) return n; } return null; }
  geh(x, y, da = null) { this.ziel = [x, y]; this.da = da; this.winkt = 0; }
  winke(t = 2.2) { this.ziel = null; this.winkt = t; this.froh = Math.max(this.froh, t); this.wende('vorn'); }
  huepf(v = 620) { if (this.hoehe <= 0) { this.vh = v; this.f.stauch.v = -2; } }
  wende(s, d = 1) { if (s !== this.sicht || d !== this.dreh) { this.sicht = s; this.dreh = d; this.f.kipp.w = .8; } }
  tick(dt) {
    const f = this.f; this.uhr += dt; this.froh -= dt; this.winkt -= dt;
    let laeuft = false;
    if (this.ziel) {
      const dx = this.ziel[0] - this.x, dy = this.ziel[1] - this.y, d = Math.hypot(dx, dy * 1.8), v = PUPPEN[this.wer].tempo * this.mass * dt;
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
    const luft = this.hoehe > 5 ? .75 : 0;
    f.oal.ziel = laeuft ? s * .55 : .04 * atem + luft; f.ual.ziel = laeuft ? -.25 - .2 * s : luft * .4;
    f.oar.ziel = laeuft ? -s * .55 : this.winkt > 0 ? -1.2 : -.04 * atem - luft; f.uar.ziel = laeuft ? -.25 + .2 * s : this.winkt > 0 ? -.8 + Math.sin(this.uhr * 13) * .38 : -luft * .4;
    f.stauch.ziel = laeuft ? 0 : atem * .006;
    f.zopf.ziel = laeuft ? .16 + s * .06 : 0; f.zopf.v += -f.kopf.v * dt * 9 - this.vh * dt * .012; f.kipp.ziel = 1;
    for (const k in f) f[k].tick(dt);
    this.geht = laeuft; this.beine = laeuft ? s : 0; this.wipp = laeuft ? Math.abs(Math.cos(this.phase)) * 9 : 0;
    // Blinzeln
    this.blinzelIn -= dt; if (this.blinzelIn < 0) { this.blinzel = .19; this.blinzelIn = Math.random() < .2 ? .35 : 2 + Math.random() * 3; } this.blinzel -= dt;
  }
  gesicht() { if (this.froh > 0) return 'kopf_froh'; const b = this.blinzel; return b > .15 || (b > 0 && b < .045) ? 'kopf_halb' : b > 0 ? 'kopf_zu' : 'kopf_offen'; }
  male() {
    const f = this.f, m = this.mass, P = PUNKTE[`${this.wer}_${this.sicht}_gelenke`], pre = `${this.wer}_${this.sicht}_`, seite = this.sicht === 'seite', b = this.beine;
    schatten(this.x, this.y - 6 * m, 128 * m * (1 - this.hoehe / 500), .66 * (1 - this.hoehe / 260));
    ctx.save(); ctx.translate(this.x, this.y - this.hoehe * m); ctx.scale(m * this.dreh * f.kipp.w * (1 + f.stauch.w * .5), m * (1 - f.stauch.w * .5));
    const winkt = !seite && f.oar.w < -.7, folge = winkt ? [...EBENEN.vorn.filter(t => t !== 'unterarm_r'), 'unterarm_r'] : EBENEN[this.sicht];   // winkender Arm liegt vor dem Zopf
    for (let t of folge) {
      let b1 = null; if (t.startsWith('k:')) { t = t.slice(2); b1 = this.stoff(t); if (!b1) continue; } else if (!gibt(pre + (t === 'kopf' ? 'kopf_offen' : t))) continue;
      const n = t.slice(-1), links = n === 'l'; ctx.save();
      if (/^(bein|schuh|hose)/.test(t)) { const w = (links ? b : -b); um(P['huefte_' + n], -w * .42); if (this.geht) ctx.translate(0, -Math.max(0, Math.cos(this.phase) * (links ? 1 : -1)) * 13); }
      else {
        ctx.translate(0, -this.wipp); um([0, 0], f.neig.w);
        if (/arm/.test(t)) { um(P['schulter_' + n], links ? f.oal.w : f.oar.w); if (t[0] === 'u') um(P['ellbogen_' + n], links ? f.ual.w : f.uar.w); }
        else if (/^(kopf|haar|zopf|schleife|hut)/.test(t)) { um(P.hals, f.kopf.w); if (t.startsWith('zopf')) um(P['zopf_' + n], f.zopf.w * (seite ? 1 : links ? 1 : -1) + Math.sin(this.uhr * 1.7 + (links ? 0 : 1)) * .015); }
      }
      male(b1 || pre + (t === 'kopf' ? this.gesicht() : t)); ctx.restore();
    }
    ctx.restore();
  }
  trifft(x, y) { const m = this.mass; return Math.abs(x - this.x) < 125 * m && y < this.y + 10 && y > this.y - 520 * m; }
  get kopf() { return [this.x, this.y - 390 * this.mass]; }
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
