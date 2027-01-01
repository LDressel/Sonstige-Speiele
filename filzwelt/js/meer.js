// Seekarte: mit dem Boot über das Wollmeer fahren, Inseln freikaufen, Meerestiere antippen.
import { imRaum, ctx, male, lage, klang, sage, stand, speichere, B, H, RAND } from './kern.js';
import { Feder } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, mitFeder, klemme, zufall, glatt } from './effekte.js';
import { maleSchild } from './kaufen.js';
import { maleBoot, maleWellen } from './boot.js';
import { INSELN, BOOT, MEER } from '../daten/inseln.js';

const pre = 'meer_d_', STEG = [70, 1000], WEG = [165, 985];
export function baueMeer(welt) {
  const leute = ['lewin', 'helena', 'lotte'].map(w => welt.puppen.find(p => p.wer === w));
  const von = INSELN.find(i => i.szene && [i.szene, 'camp'].includes(welt.szene?.name));
  const boot = { x: von ? von.x + 60 : 330, y: von ? von.y + 95 : 960, zx: BOOT.start[0], zy: BOOT.start[1], hin: null, f: new Feder(0, 120, 5), jubel: 0, seite: 1 };
  const inseln = INSELN.map(d => ({ ...d, f: new Feder(0, 160, 7), nebel: stand.inseln[d.n] ? 0 : 1, weg: 0 })), tiere = Object.entries(MEER).map(([n, d], i) => ({ n, d, x: d.x, y: d.y, t: 0, f: new Feder(0, 160, 7), i, nr: 0 }));
  const steg = new Feder(0, 160, 7), wolken = [['wolke', 'wolke'], ['wolke2', 'wolke'], ['sonne', 'sonne']].map(([n, bild]) => ({ n, bild, f: new Feder(0, 150, 6) })), orte = { wolke: [430, 190, 250], wolke2: [1190, 160, 300], sonne: [760, 150, 190] };
  let zeit = 0, zug = null, ruf = 6;
  const naechste = () => inseln.find(i => !stand.inseln[i.n]), platz = i => [klemme(i.x + (i.n === 'palmeninsel' ? 60 : i.n === 'cafeinsel' ? -60 : 0), ...BOOT.x), i.y + 95];
  const fahre = (x, y, hin = null) => { boot.zx = klemme(x, ...BOOT.x); boot.zy = klemme(y, ...BOOT.y); boot.hin = hin; };
  /** Insel ist erreicht oder angetippt: landen, kaufen oder freundlich vertrösten. */
  function besuche(i) {
    if (stand.inseln[i.n]) { boot.jubel = 2.2; klang.fanfare(); klang.kichern(); streue('herz', boot.x, boot.y - 150, 12, { v: 260 }); i.f.v = 3; const hin = Promise.all([sage('da_' + i.n), new Promise(f => imRaum(f, 1300))]); welt.getan('boot'); if (i.szene) hin.then(() => { if (welt.szene === sz) welt.oeffne(i.szene); }); return i.n; }
    if (i !== naechste()) { i.f.v = 3; naechste().f.v = 4; klang.fluester(); sage('insel_spaeter'); return 'spaeter_' + i.n; }
    const ware = { preis: i.preis, satz: ['n_' + i.n], bild() { maleMittig(pre + 'insel_' + i.n, 0, -130, 430); }, kauf() { stand.inseln[i.n] = 1; speichere(); i.weg = .01; boot.jubel = 5; sage(i.n + '_auf'); } };
    if (stand.muenzen >= i.preis) welt.beutel.zeige(ware); else welt.kaufe({ ...ware, hilfe: true }); return 'kaufen_' + i.n;
  }
  const inselBei = (x, y) => inseln.find(i => Math.abs(x - i.x) < 215 && y > i.y - 330 && y < i.y + 45);
  const heim = () => { steg.v = 3; klang.knopf(); sage('meer_heim'); welt.oeffne('haus'); return 'heim'; };
  function tippeTier(t) {
    t.f.v = 3; klang[t.d.klang](); if (!t.t) t.t = .001; const [x, y] = [t.x, t.y];
    if (t.n === 'wal') { for (let k = 0; k < 3; k++) imRaum(() => { if (welt.szene === sz) for (let i = 0; i < 7; i++) steige('tropfen', x + zufall(-60, 40), y - 190); }, k * 260); }
    else if (t.n === 'flasche') streue('herz', x, y - 80, 8); else if (t.n !== 'moewe') { klang.platsch(); for (let i = 0; i < 6; i++) steige('tropfen', x + zufall(-60, 60), y - 60); }
    if (t.d.satz) sage(t.d.satz[t.nr++ % t.d.satz.length]); return t.n;
  }
  /** Wo das Tier gerade ist: [x, y, Drehung, sichtbar über Wasser]. */
  function lebt(t) {
    const s = zeit * .8 + t.i * 1.7, q = t.t ? Math.min(1, t.t / 1.5) : 0, h = Math.sin(q * Math.PI);
    if (t.n === 'delfin' || t.n.startsWith('fisch')) { const w = t.n === 'delfin' ? 230 : 110, gr = t.n === 'delfin' ? 210 : 130; return [t.d.x + (.5 - q) * w - (q ? 0 : w * .5) + (t.t ? 0 : Math.sin(s) * 14), t.d.y - h * gr + (t.t ? 0 : 12 + Math.sin(s * 1.4) * 8), (q - .5) * -1.5 * (t.t ? 1 : 0)]; }
    if (t.n === 'moewe') return [t.d.x + Math.sin(zeit * .22) * 330, t.d.y + Math.sin(zeit * .9) * 26 - h * 90, Math.sin(s) * .08];
    if (t.n === 'schildkroete') return [t.d.x + Math.sin(zeit * .3) * 40, t.d.y + Math.sin(s) * 5, Math.sin(s) * .04];
    return [t.d.x + Math.sin(s * .5) * 10, t.d.y + Math.sin(s) * 6 - (t.n === 'wal' ? h * 22 : 0), Math.sin(s) * (t.n === 'flasche' ? .16 : .03)];
  }
  function maleTier(t) {
    const [x, y, w] = lebt(t), g = t.d.g || 1; t.x = x; t.y = y; const l = lage(pre + t.n), taucht = ['wal', 'schildkroete', 'flasche'].includes(t.n) || (!t.t && t.n !== 'moewe');
    ctx.save(); if (taucht) { ctx.beginPath(); ctx.rect(x - 400, y - 600, 800, 602); ctx.clip(); } ctx.translate(x, y); ctx.scale(g, g);
    const tief = taucht ? l.h * (t.n === 'flasche' ? .22 : t.n === 'delfin' ? .22 : t.n === 'wal' ? -.04 : .14) : 0; ctx.translate(0, tief);
    if (t.n === 'moewe') ctx.scale(Math.cos(zeit * .22) > 0 ? -1 : 1, 1 + Math.sin(zeit * 5) * .05); mitFeder(0, -l.h / 2, t.f.w * .12, w, () => male(pre + t.n)); ctx.restore();
    if (t.n === 'wal' && t.t) { const h = Math.sin(Math.min(1, t.t / 1.8) * Math.PI) ** .5; ctx.save(); ctx.translate(x - 22, y - l.h * g * .74); ctx.scale(h, h); male(pre + 'fontaene'); ctx.restore(); }
    if (taucht) { const b = l.w * g / lage('boot_d_gischt').w; ctx.save(); ctx.translate(x, y - 14 * b); ctx.scale(b, b); male('boot_d_gischt'); ctx.restore(); }
  }
  function maleInsel(i) {
    ctx.save(); ctx.translate(i.x, i.y); mitFeder(0, 0, i.f.w * .08, 0, () => male(pre + 'insel_' + i.n));
    if (i.nebel > 0) {
      const e = glatt(Math.min(1, i.weg)); ctx.globalAlpha = 1 - e;
      for (const [dx, dy, s, r] of [[-30, -112, .6, -1], [40, -52, .7, 1], [-12, 14, .78, -1]]) { ctx.save(); ctx.translate(dx + Math.sin(zeit * .5 + dy) * 16 + r * e * 420, dy - e * 60); ctx.scale(s * (1 + e * .3), s * (1 + e * .3)); male(pre + 'nebel'); ctx.restore(); }
      if (i === naechste() && !i.weg) { const p = 1 + Math.sin(zeit * 3) * .04; ctx.save(); ctx.translate(0, -52); ctx.scale(p, p); maleMittig('einhorn_l_schleife', 0, -58, 118); maleSchild(welt, 0, 30, i.preis, 1.25); ctx.restore(); }
    }
    ctx.restore();
  }
  const sz = {
    name: 'meer', eigen: true, boot, inseln, tiere, steg: WEG,
    betritt() { const neu = !stand.gesehen.seekarte; stand.gesehen.seekarte = 1; sage(neu ? ['boot_los', 'meer_hallo'] : 'meer_kurz'); klang.wasser(); leute[1].winke(2.5); },
    tick(dt) {
      zeit += dt; for (const p of leute) if (p !== welt.helena) p.tick(dt); for (const o of [boot, ...inseln, ...tiere, ...wolken]) o.f.tick(dt); steg.tick(dt); boot.jubel = Math.max(0, boot.jubel - dt);
      const dx = boot.zx - boot.x, dy = boot.zy - boot.y, d = Math.hypot(dx, dy), v = zug?.los ? 900 : 420;
      if (d > 4) { const s = Math.min(d, v * dt, d * dt * (zug?.los ? 9 : 3) + 60 * dt); boot.x += dx / d * s; boot.y += dy / d * s; if (Math.abs(dx) > 30) boot.seite = Math.sign(dx); if (Math.random() < dt * 5) steige('tropfen', boot.x - boot.seite * 150, boot.y - 10); }
      else if (boot.hin && !zug) { const i = boot.hin; boot.hin = null; besuche(i); }
      for (const t of tiere) if (t.t) { t.t += dt; if (t.t > 1.8) t.t = 0; }
      if ((ruf -= dt) < 0) { ruf = zufall(5, 9); const t = tiere[[0, 5, 6][Math.random() * 3 | 0]]; if (!t.t) t.t = .001; }
      for (const i of inseln) if (i.weg) { i.weg += dt / 2.6; if (Math.random() < dt * 14) streue(Math.random() < .5 ? 'stern' : 'herz', i.x + zufall(-200, 200), i.y - zufall(40, 300), 2); if (i.weg >= 1) { i.nebel = 0; i.weg = 0; i.f.v = 4; klang.fanfare(); } }
    },
    male(dt) {
      maleWellen(zeit, () => { for (const w of wolken) { const [x, y, g] = orte[w.n], n = pre + w.bild; maleMittig(n, x + (w.n === 'sonne' ? 0 : Math.sin(zeit * .1 + y) * 60), y - Math.abs(w.f.w) * 14, g, w.n === 'sonne' ? Math.sin(zeit * .5) * .06 + w.f.w * .3 : w.f.w * .05); } });
      const l = [...inseln.map(i => [i.y, () => maleInsel(i)]), ...tiere.filter(t => t.n !== 'moewe').map(t => [t.d.y, () => maleTier(t)]),
        [985, () => { ctx.save(); ctx.translate(...STEG); ctx.scale(.62, .62); male(pre + 'steg'); ctx.restore(); ctx.save(); ctx.translate(...WEG); mitFeder(0, 0, 0, steg.w * .1, () => male(pre + 'wegweiser')); ctx.restore(); }],
        [boot.y, () => { const s = .5 + (boot.y - 650) / 325 * .34; ctx.save(); ctx.translate(boot.x, boot.y + Math.sin(zeit * 1.7) * 5); ctx.rotate(Math.sin(zeit * 1.2) * .022 + klemme((boot.zx - boot.x) / 5000, -.05, .05) + boot.f.w * .06); ctx.scale(s, s); maleBoot(leute, k => boot.jubel > 0 ? Math.abs(Math.sin(zeit * 7 + k * .9)) * 34 : Math.sin(zeit * 1.7 + k) * 2); ctx.restore(); }]];
      l.sort((a, b) => a[0] - b[0]).forEach(e => e[1]()); maleTier(tiere.find(t => t.n === 'moewe')); maleTeilchen(dt);
    },
    ab(x, y) {
      if (Math.hypot(x - WEG[0], y - WEG[1] + 130) < 105 || (x < 240 && y > 940)) return heim();
      if (Math.abs(x - boot.x) < 165 && y > boot.y - 260 && y < boot.y + 30) { zug = { x: x - boot.x, y: y - boot.y, sx: x, sy: y }; boot.f.v = 2; return 'boot'; }
      const t = [...tiere].reverse().find(t => { const l = lage(pre + t.n), g = t.d.g || 1; return Math.abs(x - t.x) < Math.max(58, l.w * g * .5) && y > t.y - Math.max(90, l.h * g) && y < t.y + 34; }); if (t) return tippeTier(t);
      const i = inselBei(x, y); if (i) { i.f.v = 2; if (stand.inseln[i.n]) { klang.wusch(); fahre(...platz(i), i); return 'fahrt_' + i.n; } if (i === naechste()) fahre(...platz(i)); return besuche(i); }
      const w = wolken.find(w => Math.hypot(x - orte[w.n][0], y - orte[w.n][1]) < orte[w.n][2] * .55); if (w) { w.f.v = 5; if (w.n === 'sonne') { klang.glitzer(); streue('stern', x, y, 7); } else { klang.wasser(); for (let k = 0; k < 9; k++) steige('tropfen', x + zufall(-80, 80), y + 40); } return w.n; }
      if (y > 500) { klang.platsch(); for (let k = 0; k < 6; k++) steige('tropfen', x + zufall(-40, 40), y - 20); fahre(x, y); return 'wasser'; } streue('punkt', x, y, 3); return null;
    },
    zieh(x, y) { if (!zug) return; if (!zug.los) { if (Math.hypot(x - zug.sx, y - zug.sy) < 18) return; zug.los = true; klang.wusch(); } fahre(x - zug.x, y - zug.y); boot.finger = [x, y]; },
    los(x, y) {
      if (!zug) return; const z = zug; zug = null; if (!z.los) { const vor = inselBei(z.sx, z.sy); if (vor && Math.hypot(boot.x - platz(vor)[0], boot.y - platz(vor)[1]) < 60) { besuche(vor); return; } boot.jubel = 1.6; klang.kichern(); klang.tuut(); streue('herz', boot.x, boot.y - 170, 7); return; }
      if (x < 230 && y > 850) return heim(); const i = inselBei(x, y) || inseln.find(i => { const [a, b] = platz(i); return Math.hypot(boot.zx - a, boot.zy - b) < 105; }); if (i) fahre(...platz(i), i);
    },
    hinweis(nr) { const i = naechste(); if (nr % 3 === 2) return { ort: [WEG[0], WEG[1] - 130], satz: 'h_meer_steg' }; if (i && nr % 3 === 0) return { ort: [i.x, i.y - 60], satz: 'h_meer_insel' }; return { ort: [boot.x, boot.y - 100], satz: 'meer_hallo' }; },
  };
  return sz;
}
