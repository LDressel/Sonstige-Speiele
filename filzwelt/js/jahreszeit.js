// Sommer: Blumen gießen. Herbst: Laubhaufen wegwischen. Winter: Eis antippen, bis es bricht. Gleicher Aufbau wie ostern.js
import { ctx, male, lage, klang, sage, spricht, sicht, XL, XR, B, H } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, klemme, zufall, glatt } from './effekte.js';
import { SPIELE_J, PLAETZE_J, IM_EIS } from '../daten/jahr.js';
import { macheFund } from './fund.js';

const ZAHL = 7, SCHLAEGE = 6, misch = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const BLAETTER = ['herbst_d_blatt_orange', 'herbst_d_blatt_rot', 'herbst_d_blatt_gelb'];
export const istJahr = n => !!SPIELE_J[n];
export function macheJahreszeit(raum, welt) {
  const art = raum.name, S = SPIELE_J[art], P = art + '_d_', stellen = [], fund = macheFund(raum, welt, S.fund), mass = y => (y - raum.hz) / (raum.fy - raum.hz), blatt = () => BLAETTER[Math.floor(Math.random() * 3)];
  const kanne = { x: 655, y: 940, neig: 0, hand: false, auto: null, f: new Feder(0, 190, 8), ton: 0 }, wetter = art === 'sommer' ? [] : Array.from({ length: art === 'winter' ? 70 : 9 }, () => ({ x: zufall(-400, 2000), y: zufall(-100, H), v: zufall(45, 105), p: zufall(0, 6), r: zufall(3, 8), b: blatt() })); let zeit = 0, wischTon = 0;
  /** wert: 0 = unberührt, 1 = geschafft; auf: Sekunden seither */
  function verstecke() { const im = misch(IM_EIS); stellen.length = 0; misch(PLAETZE_J).slice(0, ZAHL).forEach(([x, y], i) => stellen.push({ x, y, wert: 0, auf: 0, schlag: 0, inhalt: im[i], f: new Feder(0, 170, 7), dreh: zufall(-.05, .05), stupsIn: zufall(1, 10) })); }
  verstecke();
  const offen = () => stellen.filter(e => !e.auf), bei = (x, y, r = 0) => offen().sort((a, b) => b.y - a.y).find(e => { const m = mass(e.y); return Math.abs(x - e.x) < (art === 'herbst' ? 100 : 72) * m + r && y < e.y + 20 + r && y > e.y - (art === 'sommer' ? 165 : art === 'winter' ? 150 : 85) * m - r; });
  function geschafft(e) {
    e.wert = 1; e.auf = .001; e.f.v = 4;
    if (art === 'sommer') { klang.blume(); streue('stern', e.x, e.y - 130, 12, { v: 240 }); }
    else if (art === 'herbst') { klang.wusch(); for (let i = 0; i < 3; i++) streue(BLAETTER[i], e.x, e.y - 40, 4, { v: 330, hoch: 210, gross: .55, dauer: 1.5 }); }
    else { klang.knack(); klang.kristall(4); streue(P + 'scherbe', e.x, e.y - 70, 12, { v: 330, hoch: 190, g: 620, gross: .8 }); const o = raum.sachen.neuesDing(e.inhalt, e.x, e.y - 40); raum.sachen.lege(o, e.x, Math.max(890, e.y)); o.h = 40; o.vh = 420; }
    raum.freude(1.3); setTimeout(() => { if (welt.szene === raum) fund.gib(e.x, e.y); }, 420);
    if (!offen().length) setTimeout(() => { if (welt.szene === raum && !offen().length && !spricht()) sage(art + '_alle'); }, 4600);
  }
  function giesse(e, dt) { if (kanne.ton <= 0) { kanne.ton = 1.9; klang.wasser(); } const vor = stufe(e); e.wert += dt * .6; if (stufe(e) !== vor) { e.f.v = 3; klang.huepf(.8 + e.wert * .5); } if (Math.random() < dt * 26) { const [a, b] = tuelle(); steige('tropfen', a + zufall(-12, 12), b); } if (e.wert >= 1) { geschafft(e); kanne.auto = null; } }
  const stufe = e => e.wert >= 1 ? 2 : e.wert >= .5 ? 1 : 0, km = () => mass(klemme(kanne.y, 885, 1000)), tuelle = () => { const m = km(); return [kanne.x - 84 * m, kanne.y - (62 - 40 * kanne.neig) * m]; };
  function wische(x, y, weg, dx) { const e = bei(x, y, 25); if (!e) return; e.wert += weg / 620; e.f.w += klemme(dx / 90, -.3, .3); if (Math.random() < weg / 28) streue(blatt(), x, Math.min(y, e.y - 20), 1, { v: 210, hoch: 150, gross: .5, dauer: 1.3 }); if (wischTon <= 0) { wischTon = .32; klang.stoff(); } if (e.wert >= 1) geschafft(e); }
  return {
    eier: stellen, stellen, kanne, verstecke, get uebrig() { return offen().length; },
    tick(dt) {
      zeit += dt; fund.tick(dt); wischTon -= dt; kanne.ton -= dt; kanne.f.tick(dt); for (const w of wetter) { w.y += w.v * dt; w.x += Math.sin(zeit * 1.1 + w.p) * 34 * dt - (art === 'herbst' ? 26 * dt : 0); if (w.y > H + 30) { w.y = -40; w.x = welt.kamera + zufall(-300, 1900); } }
      for (const e of stellen) { e.f.tick(dt); if (e.auf) e.auf += dt; else if ((e.stupsIn -= dt) < 0) { e.stupsIn = zufall(6, 14); e.f.v = 1.6; } }
      if (art !== 'sommer') return; const rad = raum.nach.fluegel; if (rad) { const s = rad.spiel ||= { t: 0, v: 0, w: 0, a: 0, h: 0, n: 0 }; s.v = Math.max(s.v, .55); }
      let e = null; const a = kanne.auto;
      if (kanne.hand) { const [tx, ty] = tuelle(); e = offen().filter(e => Math.abs(tx - e.x) < 85 && ty < e.y - 10 && ty > e.y - 470).sort((p, q) => Math.abs(tx - p.x) - Math.abs(tx - q.x))[0]; }
      else if (a) { const m = mass(a.e.y), zx = a.e.x + 84 * m, zy = a.e.y - 170 * m, k = Math.min(1, dt * 7); kanne.x += (zx - kanne.x) * k; kanne.y += (zy - kanne.y) * k; if (Math.abs(zx - kanne.x) < 14) e = a.e; }
      else if (kanne.y < 885) kanne.y = Math.min(925, kanne.y + 620 * dt);
      kanne.neig += ((e ? 1 : 0) - kanne.neig) * Math.min(1, dt * 9); if (e && kanne.neig > .6) giesse(e, dt);
    },
    figuren() { const l = [...stellen.filter(e => art === 'sommer' || !e.auf).map(e => [e.y, { male: () => maleStelle(e) }]), ...fund.figuren()]; if (art === 'sommer' && !kanne.hand && !kanne.auto) l.push([kanne.y, { male: maleKanne }]); return l; },
    maleVorn() {
      if (kanne.hand || kanne.auto) maleKanne(); const l = welt.kamera + (B - sicht.breite) / 2 - 40, r = l + sicht.breite + 80;
      if (art === 'winter') { ctx.save(); ctx.fillStyle = '#ffffff'; ctx.globalAlpha = .85; ctx.beginPath(); for (const w of wetter) { const x = l + ((w.x - l) % (r - l) + (r - l)) % (r - l); ctx.moveTo(x + w.r, w.y); ctx.arc(x, w.y, w.r, 0, 6.3); } ctx.fill(); ctx.restore(); }
      else for (const w of wetter) { if (w.x < l || w.x > r) continue; ctx.save(); ctx.translate(w.x, w.y); ctx.rotate(Math.sin(zeit * 1.4 + w.p) * 1.1); ctx.scale(.5 * Math.cos(zeit * 1.9 + w.p) || .1, .5); const g = lage(w.b); ctx.translate(-g.x - g.w / 2, -g.y - g.h / 2); male(w.b); ctx.restore(); }
      fund.maleVorn();
    },
    tipp(x, y) {
      const e = bei(x, y, 8); if (!e) { if (art === 'sommer' && stellen.some(q => q.auf && Math.abs(x - q.x) < 60 && y < q.y && y > q.y - 175 && (q.f.v = 3))) { klang.huepf(1.1); streue('herz', x, y, 4); return 'blume'; } return null; }
      if (art === 'sommer') { if (!kanne.hand) { kanne.auto = { e }; klang.huepf(.8); } return 'blume'; }
      if (art === 'herbst') { e.f.v = 3; klang.stoff(); streue(blatt(), x, y, 4, { v: 230, hoch: 170, gross: .5, dauer: 1.3 }); e.wert += .34; if (e.wert >= 1) geschafft(e); return 'laub'; }
      e.schlag++; e.wert = e.schlag / SCHLAEGE; e.f.v = 3.4; klang.knack(); streue(P + 'scherbe', x, y, 3, { v: 200, g: 520, gross: .45 }); if (e.schlag >= SCHLAEGE) geschafft(e); return 'eis';
    },
    /** Gießkanne ziehen oder Laub wischen. */
    greif(x, y) {
      if (art === 'sommer') {
        const m = km(); if (Math.abs(x - kanne.x) > 105 * m || y > kanne.y + 20 || y < kanne.y - 125 * m) return null; const ab = [x, y];
        return { bewegt: false, zieh(a, b) { if (!this.bewegt && Math.hypot(a - ab[0], b - ab[1]) < 14) return; if (!this.bewegt) { this.bewegt = true; kanne.auto = null; kanne.hand = true; klang.huepf(.7); } kanne.x = klemme(a, XL - 40, XR + 60); kanne.y = klemme(b + 45, 200, 1010); }, los() { kanne.hand = false; kanne.f.v = 2; if (kanne.y >= 885) klang.plumps(.3); return 'kanne'; } };
      }
      if (art !== 'herbst' || !bei(x, y, 8)) return null; let v = [x, y];
      return { bewegt: false, zieh(a, b) { const d = Math.hypot(a - v[0], b - v[1]); if (!this.bewegt && d < 14) return; this.bewegt = true; const n = Math.max(1, Math.ceil(d / 45)); for (let i = 1; i <= n; i++) wische(v[0] + (a - v[0]) * i / n, v[1] + (b - v[1]) * i / n, d / n, a - v[0]); v = [a, b]; }, los() { return 'laub'; } };
    },
    tippKanne(x, y) { if (art !== 'sommer') return null; const m = km(); if (Math.abs(x - kanne.x) > 105 * m || y > kanne.y + 20 || y < kanne.y - 125 * m) return null; kanne.f.v = 3; klang.klimper(); sage('so_kanne'); return 'kanne'; },
    huhn() { if (offen().length) return false; verstecke(); klang.zauber(); for (const e of stellen) streue('stern', e.x, e.y - 50, 4); sage(art + '_neu'); return true; },
    hinweis(nr) { const l = offen(); return l.length ? { ort: [l[nr % l.length].x, l[nr % l.length].y - 60], satz: 'h_' + art + '_spiel' } : { ort: raum.nach[S.neu].ort, satz: art + '_alle' }; },
  };
  function maleKanne() { const m = km(), l = lage(P + 'kanne'); if (!kanne.hand && !kanne.auto) schatten(kanne.x, kanne.y - 4, 62 * m, .4); ctx.save(); ctx.translate(kanne.x, kanne.y); ctx.scale(m, m); ctx.translate(0, -l.h / 2); ctx.rotate(-.55 * glatt(klemme(kanne.neig, 0, 1)) + kanne.f.w * .1); ctx.translate(0, l.h / 2); male(P + 'kanne'); ctx.restore(); }
  function maleStelle(e) {
    const m = mass(e.y), w = e.f.w; ctx.save(); ctx.translate(e.x, e.y); ctx.rotate(e.dreh + w * (art === 'sommer' ? .12 : .06)); ctx.scale(m * (1 + w * .05), m * (1 - w * .07));
    if (art === 'sommer') { const q = 1 + (e.auf && e.auf < .6 ? Math.sin(e.auf / .6 * Math.PI) * .22 : 0); ctx.scale(q, q); male(P + 'blume_' + stufe(e)); }
    else if (art === 'herbst') { const k = e.wert < .55 ? 0 : 1, q = k ? 1.15 - (e.wert - .55) * .7 : 1 - e.wert * .3; ctx.scale(q, q); male(P + 'laub_' + k); }
    else { const n = 'sachen_d_' + e.inhalt, l = lage(n), g = 100 / Math.max(l.w, l.h); ctx.save(); ctx.translate(0, -62); ctx.scale(g, g); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); male(n); ctx.restore(); ctx.globalAlpha *= .5; male(P + 'eis_' + [0, 1, 1, 2, 2, 3][Math.min(5, e.schlag)]); }
    ctx.restore();
  }
}
