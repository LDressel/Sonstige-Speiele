// Palmeninsel, Strand: auf Palmen klettern, ins Wasser springen, angeln.
import { imRaum, ctx, male, lage, klang, sage, stand, speichere } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, mitFeder, klemme, zufall, glatt, gibMuenzen, verdiene } from './effekte.js';
import { maleBoot, malePuppe, maleWellen } from './boot.js';
import { PALMEN, SPRUENGE, FAENGE, ANGELN, angelLohn } from '../daten/inseln.js';

const pre = 'strand_d_', G = .56, SCHILD = [104, 1005], BOOT = [1430, 668], EIMER = [985, 985], ANGEL = [905, 960], PLATZ = { lewin: [245, 985], lotte: [560, 1000], helena: [795, 1000] }, ABLAGE = [[655, 1020], [742, 1012], [480, 870], [765, 880]];
const imWasser = (x, y) => x > 1040 && y > 560 && y < 1035;
export function baueStrand(welt) {
  const leute = ['lewin', 'lotte', 'helena'].map(w => ({ p: welt.puppen.find(p => p.wer === w), wer: w, x: PLATZ[w][0], y: PLATZ[w][1], z: 'steht', t: 0, k: 0, dreh: 0 })), h = leute[2];
  const palmen = PALMEN.map(d => ({ ...d, f: new Feder(0, 90, 5), wer: null })), dinge = { burg: [402, 1012, new Feder(0, 160, 7)], ball: [318, 830, new Feder(0, 160, 7)] }, boot = new Feder(0, 120, 5), schild = new Feder(0, 160, 7), eimerF = new Feder(0, 160, 7);
  const eimer = [], abgelegt = [], fluege = [], ringe = [], runde = [], nuesse = []; let zeit = 0, zug = null, sprung = 0, letzte = null;
  const a = { z: 'aus', t: 0, x: 0, y: 0, f: new Feder(0, 140, 6), verpasst: 0 };                        // Angel: aus, bereit, wartet, wackelt, zieht
  const punkt = (p, t) => [p.x + p.dx * t * t, p.y + p.dy * t], weg = f => { if (f.palme) { f.palme.wer = null; f.palme = null; } f.p.getragen = null; };
  const geh = (f, x, y, da) => { weg(f); f.z = 'geht'; f.ziel = [x, y]; f.da = da; };
  const steht = f => { f.z = 'steht'; f.dreh = 0; f.da = null; };
  /* ---------- Klettern und Springen ---------- */
  function zurPalme(f, p) {
    if (p.wer && p.wer !== f) return false; if (f === h && a.z !== 'aus') angelWeg(); p.wer = f; f.z = 'geht'; f.ziel = [p.x + 30, p.y + 12]; f.p.getragen = null; f.palme = p;
    f.da = () => { f.z = 'klettert'; f.k = .04; f.p.getragen = [0, 0]; klang.stoff(); if (f === h) sage('klettern_los', true); }; return true;
  }
  function kletter(f, d) { const v = f.k; f.k = Math.min(1, f.k + d); if (Math.floor(f.k * 7) !== Math.floor(v * 7)) { klang.punkt(Math.floor(f.k * 7)); f.palme.f.v += .5; } if (f.k >= 1) { f.z = 'oben'; f.t = 0; f.p.getragen = null; f.p.froh = 3; f.p.winke(2); klang.kichern(); streue('stern', ...punkt(f.palme, 1), 8); if (f === h) sage('oben_da'); } }
  function spring(f, x, y) {
    const [x0, y0] = ort(f); f.hoch = -f.palme.dy; f.palme.f.v = 4; weg(f); f.z = 'fliegt'; f.t = 0; f.von = [x0, y0]; f.nach = [klemme(x, 1110, 1500), klemme(y, 700, 965)]; f.art = SPRUENGE[sprung++ % SPRUENGE.length]; f.dauer = .75 + f.hoch / 1100; f.p.froh = 4; klang.wusch(); sage('sprung_' + f.art);
  }
  function platsch(f) { const [x, y] = f.nach, n = Math.round(12 + f.hoch / 22); klang.platsch(); klang.bumm(); for (let i = 0; i < n; i++) steige('tropfen', x + zufall(-130, 130), y - zufall(20, 130)); streue('tropfen', x, y - 40, n, { v: 330, hoch: 330, g: 700, gross: 1 }); ringe.push({ x, y, t: 0 }, { x, y, t: -.25 }); f.z = 'taucht'; f.t = 0; welt.getan('springen'); }
  /* ---------- Angeln ---------- */
  const angelWeg = () => { a.z = 'aus'; if (h.z === 'angelt') steht(h); };
  const spitze = () => { const w = .72 + a.f.w * .1 + (a.z === 'wackelt' ? .12 + Math.sin(zeit * 22) * .03 : 0), [x, y] = [h.x + 44, h.y - 104]; return { x, y, w, sx: x + Math.sin(w) * 322, sy: y - Math.cos(w) * 322 }; };
  function anAngel() { if (h.z === 'angelt') { sage('angel_los'); return; } if (!['steht', 'geht'].includes(h.z)) return; klang.klick(1); geh(h, ANGEL[0] - 40, ANGEL[1] + 10, () => { h.z = 'angelt'; a.z = 'bereit'; const s = spitze(); a.x = s.sx; a.y = s.sy + 150; if (runde.length === 0 && eimer.length) allesFrei(); sage('angel_los'); }); }
  const auswerfen = (x, y) => { a.x = klemme(x, 1090, 1540); a.y = klemme(y, 640, 985); a.z = 'wartet'; a.t = zufall(...ANGELN.warten); a.verpasst = 0; klang.plopp(); ringe.push({ x: a.x, y: a.y, t: 0, klein: 1 }); if (!stand.gesehen.angelwarten) { stand.gesehen.angelwarten = 1; sage('angel_warte'); } };
  function fange() {
    const topf = FAENGE.flatMap(f => f.n === letzte || runde.filter(r => r === f.n).length > 1 ? [] : Array(f.oft).fill(f)), f = topf[Math.random() * topf.length | 0]; letzte = f.n; runde.push(f.n); welt.getan('angeln'); a.z = 'zieht'; a.t = 1.5; a.f.v = -7; klang.platsch(); ringe.push({ x: a.x, y: a.y, t: 0, klein: 1 }); for (let i = 0; i < 8; i++) steige('tropfen', a.x + zufall(-50, 50), a.y - 40);
    if (!f.tier && abgelegt.length >= ABLAGE.length) abgelegt.shift(); const frei = ABLAGE.find(p => !abgelegt.some(o => o.x === p[0])) || ABLAGE[0]; fluege.push({ n: f.n, t: 0, von: [a.x, a.y], nach: f.tier ? [EIMER[0], EIMER[1] - 120] : frei, tier: f.tier }); sage('fang_' + f.n); if (runde.length >= ANGELN.runde) imRaum(() => { if (welt.szene === sz) fertig(); }, 2600);
  }
  function fertig() { const n = angelLohn(new Set(runde).size); runde.length = 0; verdiene(n); h.p.froh = 4; klang.fanfare(); angelWeg(); geh(h, ...PLATZ.helena); sage(['angel_fertig']).then(() => { if (welt.szene !== sz) return; gibMuenzen(n, 700, 420); imRaum(() => { if (welt.szene === sz && eimer.length) sage('angel_eimer', true); }, n * 1100 + 1500); }); }
  function frei() { const o = eimer.pop(); if (!o) return; eimerF.v = 4; klang.plopp(); fluege.push({ n: o.n, t: 0, von: [EIMER[0], EIMER[1] - 120], nach: [zufall(1200, 1480), zufall(740, 930)], weg: 1 }); }
  function allesFrei() { while (eimer.length) frei(); }
  const sz = {
    name: 'palmeninsel', eigen: true, get mittendrin() { return a.z !== 'aus' || !['steht', 'geht'].includes(h.z); }, leute, palmen, angel: a, eimer, abgelegt, runde, orte: { SCHILD, BOOT, EIMER, ANGEL },
    betritt() { const neu = !stand.gesehen.palmeninsel; stand.gesehen.palmeninsel = 1; h.p.winke(2.5); klang.wasser(); sage(neu ? 'palm_hallo' : 'palm_kurz'); },
    verlasse() { for (const f of leute) f.p.getragen = null; },
    tick(dt) {
      zeit += dt; for (const q of [boot, schild, eimerF, a.f, ...palmen.map(p => p.f), ...Object.values(dinge).map(d => d[2])]) q.tick(dt);
      for (const f of leute) {
        if (f !== h) f.p.tick(dt); f.t += dt;
        if (f.z === 'geht') { const dx = f.ziel[0] - f.x, dy = f.ziel[1] - f.y, d = Math.hypot(dx, dy), s = 430 * dt; if (d <= s) { [f.x, f.y] = f.ziel; const da = f.da; steht(f); da?.(); } else { f.x += dx / d * s; f.y += dy / d * s; if (Math.floor(zeit * 5.5) !== Math.floor((zeit - dt) * 5.5)) klang.schritt(); } }
        else if (f.z === 'klettert' && f !== h) kletter(f, dt * .55); else if (f.z === 'oben' && f !== h && f.t > .9) spring(f, zufall(1130, 1480), zufall(720, 940));
        else if (f.z === 'fliegt') { if (f.t >= f.dauer) platsch(f); }
        else if (f.z === 'taucht') { [f.x, f.y] = f.nach; if (Math.random() < dt * 9) steige('blase', f.x + (Math.random() < .5 ? -1 : 1) * zufall(95, 140), f.y); if (f.t > .95) { f.z = 'schwimmt'; f.t = 0; f.dreh = 0; f.p.froh = 4; f.p.winke(2); klang.plopp(); klang.kichern(); for (let i = 0; i < 6; i++) steige('tropfen', f.x + (i % 2 ? 1 : -1) * zufall(95, 150), f.y - 60); if (f === h) sage('sprung_lacht', true); } }
        else if (f.z === 'schwimmt' && f.t > 2) { const s = 260 * dt, dx = 1040 - f.x, dy = 965 - f.y, d = Math.hypot(dx, dy); if (d <= s) geh(f, ...PLATZ[f.wer]); else { f.x += dx / d * s; f.y += dy / d * s; if (Math.random() < dt * 6) steige('tropfen', f.x + 100, f.y - 10); } }
      }
      a.t -= dt; if (a.z === 'wartet' && a.t <= 0) { a.z = 'wackelt'; a.t = ANGELN.wackeln; klang.plopp(); klang.klimper(); sage('angel_jetzt', a.verpasst > 0); }
      else if (a.z === 'wackelt') { if (Math.random() < dt * 7) ringe.push({ x: a.x, y: a.y, t: 0, klein: 1 }); if (a.t <= 0) { a.z = 'wartet'; a.t = zufall(...ANGELN.warten); a.verpasst++; sage('angel_nochmal', true); } }
      else if (a.z === 'zieht' && a.t <= 0) { const s = spitze(); a.z = 'bereit'; a.x = s.sx; a.y = s.sy + 150; if (runde.length && runde.length < ANGELN.runde) sage('zahl_' + runde.length, true); }
      for (let i = fluege.length - 1; i >= 0; i--) { const q = fluege[i]; q.t += dt / 1.15; if (q.t < 1) continue; fluege.splice(i, 1); if (q.weg) { klang.platsch(); ringe.push({ x: q.nach[0], y: q.nach[1], t: 0, klein: 1 }); } else if (q.tier) { eimer.push({ n: q.n, i: zeit }); if (eimer.length > 5) eimer.shift(); eimerF.v = 4; klang.blubb(); } else { abgelegt.push({ n: q.n, x: q.nach[0], y: q.nach[1], f: new Feder(0, 160, 7), auf: 0 }); klang.plumps(.4); } }
      for (let i = ringe.length - 1; i >= 0; i--) if ((ringe[i].t += dt) > 1.3) ringe.splice(i, 1);
      for (let i = nuesse.length - 1; i >= 0; i--) { const n = nuesse[i]; n.t += dt; n.y += n.v * dt; n.v += 1700 * dt; if (n.y > n.b) { n.y = n.b; n.v *= -.45; n.x += 14; klang.plumps(.3); if (Math.abs(n.v) < 60) n.v = 0; } if (n.t > 3.2) nuesse.splice(i, 1); }
      for (const o of abgelegt) o.f.tick(dt);
    },
    male(dt) {
      maleWellen(zeit); for (const r of ringe) if (r.t > 0) { const e = r.t / 1.3, g = (r.klein ? .16 : .38) * (.4 + e * 1.1); ctx.save(); ctx.globalAlpha = (1 - e) * .85; ctx.strokeStyle = '#fbf8f2'; ctx.lineWidth = 16 * (1 - e) + 4; ctx.beginPath(); ctx.ellipse(r.x, r.y, 420 * g, 130 * g, 0, 0, 7); ctx.stroke(); ctx.restore(); }
      ctx.save(); ctx.translate(BOOT[0], BOOT[1] + Math.sin(zeit * 1.6) * 4); ctx.rotate(Math.sin(zeit * 1.1) * .02 + boot.w * .06); ctx.scale(.52, .52); maleBoot(); ctx.restore();
      ctx.save(); ctx.translate(Math.sin(zeit * .5) * 3, 0); male('strand_sand'); ctx.restore();
      const l = [];
      for (const p of palmen) l.push([p.y, () => { ctx.save(); ctx.translate(p.x, p.y); schatten(0, 0, 90, .3); ctx.rotate(Math.sin(zeit * .8 + p.x) * .008 + p.f.w * .02); if (p.g) ctx.scale(p.g, p.g); male(pre + p.n); ctx.restore(); }]);
      l.push([SCHILD[1], () => { ctx.save(); ctx.translate(...SCHILD); mitFeder(0, 0, 0, schild.w * .1, () => male(pre + 'schild_camp')); ctx.restore(); }]);
      for (const n in dinge) { const [x, y, f] = dinge[n]; l.push([y, () => { schatten(x, y, n === 'ball' ? 60 : 110, .25); ctx.save(); ctx.translate(x, y - (n === 'ball' ? Math.abs(f.w) * 120 : 0)); if (n === 'ball') { ctx.translate(0, -38); ctx.rotate(f.w * 2); ctx.translate(0, 38); } mitFeder(0, 0, n === 'ball' ? 0 : f.w * .1, 0, () => male(pre + n)); ctx.restore(); }]); }
      for (const o of abgelegt) l.push([o.y, () => { schatten(o.x, o.y, 60, .22); ctx.save(); ctx.translate(o.x, o.y); mitFeder(0, 0, o.f.w * .12, 0, () => male(pre + (o.n === 'kiste' ? 'kiste_' + o.auf : o.n))); ctx.restore(); }]);
      l.push([EIMER[1], () => { schatten(...EIMER, 80, .28); ctx.save(); ctx.translate(...EIMER); eimer.forEach((o, i) => { ctx.save(); ctx.translate([-34, 32, -4, -44, 44][i], -58 - (i > 2 ? 22 : 0) + Math.sin(zeit * 2.4 + i * 2) * 5); ctx.rotate([-.5, .5, 0, -.7, .7][i] + Math.sin(zeit * 2 + i) * .08); ctx.scale(.72, .72); male(pre + o.n); ctx.restore(); }); mitFeder(0, 0, eimerF.w * .08, 0, () => male(pre + 'eimer')); ctx.restore(); }]);
      if (h.z !== 'angelt') l.push([ANGEL[1] - 8, () => { ctx.save(); ctx.translate(ANGEL[0] + 20, ANGEL[1]); ctx.rotate(.3); male(pre + 'rute'); ctx.restore(); }]);
      for (const f of leute) if (f.z === 'taucht' && f.t < .55) l.push([f.y, () => maleFontaene(f)]);
      for (const f of leute) if (f.z !== 'taucht') l.push([['klettert', 'oben', 'fliegt'].includes(f.z) ? 2000 : f.z === 'schwimmt' ? f.y - 400 : f.y, () => maleFigur(f)]);
      for (const n of nuesse) l.push([n.b + 1, () => { ctx.save(); ctx.translate(n.x, n.y); male(pre + 'nuss'); ctx.restore(); }]);
      l.sort((p, q) => p[0] - q[0]).forEach(e => e[1]()); if (h.z === 'angelt') maleAngel();
      for (const q of fluege) { const e = Math.min(1, q.t), x = q.von[0] + (q.nach[0] - q.von[0]) * e, y = q.von[1] + (q.nach[1] - q.von[1]) * e - Math.sin(e * Math.PI) * (q.weg ? 230 : 330), g = 1 + Math.sin(e * Math.PI) * (q.weg ? .1 : .75); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(e * 9) * .3); ctx.scale(g, g); male(pre + (q.n === 'kiste' ? 'kiste_0' : q.n)); ctx.restore(); }
      if (a.z !== 'aus' || runde.length) for (let i = 0; i < ANGELN.runde; i++) { const x = 1110 + i * 74, y = 90; ctx.save(); ctx.globalAlpha = i < runde.length ? 1 : .35; ctx.fillStyle = '#fff8ee'; ctx.beginPath(); ctx.arc(x - 180, y, 32, 0, 7); ctx.fill(); if (i < runde.length) { const n = runde[i] === 'kiste' ? 'kiste_0' : runde[i], b = lage(pre + n), s = 48 / Math.max(b.w, b.h); ctx.translate(x - 180, y); ctx.scale(s, s); ctx.translate(-b.x - b.w / 2, -b.y - b.h / 2); male(pre + n); } ctx.restore(); }
      maleTeilchen(dt);
    },
    ab(x, y) {
      const ha = h.z === 'angelt';
      if (h.z === 'klettert') { const [hx, hy] = ort(h); if (Math.abs(x - hx) < 95 && y > hy - 285 && y < hy + 25) { zug = { art: 'kletter', y, y0: y }; return 'klettern'; } }
      if (Math.hypot(x - SCHILD[0], y - SCHILD[1] + 125) < 95) { schild.v = 4; klang.knopf(); welt.oeffne('camp'); return 'camp'; }
      if (ha && a.z === 'wackelt') { zug = { art: 'angel', y }; return 'angel_halten'; }
      if (ha && a.z === 'bereit' && x > 940 && y > 560) { zug = { art: 'wurf' }; if (Math.hypot(x - a.x, y - a.y) > 160) { if (imWasser(x, y)) { zug.los = true; a.x = x; a.y = y; } } return 'schwimmer'; }
      if (ha && a.z === 'wartet' && imWasser(x, y)) { zug = { art: 'angel', y }; sage('angel_warte', true); return 'warten'; }
      if (Math.abs(x - EIMER[0]) < 85 && y > EIMER[1] - 175 && y < EIMER[1] + 25) { eimerF.v = 3; if (eimer.length) { sage('angel_frei'); frei(); return 'frei'; } klang.wasser(); return 'eimer'; }
      if (!ha && x > 860 && x < 1090 && y > ANGEL[1] - 330 && y < ANGEL[1] + 40 && h.z !== 'oben' && h.z !== 'klettert') { anAngel(); return 'angel'; }
      const o = abgelegt.find(o => Math.abs(x - o.x) < 62 && y > o.y - 120 && y < o.y + 20); if (o) { o.f.v = 4; if (o.n === 'kiste') { o.auf = 1 - o.auf; klang.tuer(!o.auf); if (o.auf) { klang.glitzer(); streue('stern', o.x, o.y - 70, 12); sage('kiste_auf'); } } else if (o.n === 'stiefel') { klang.quietsch(); klang.kichern(); } else { klang.glitzer(); sage('fang_muschel', true); } return o.n; }
      const f = [...leute].reverse().find(f => { const [fx, fy] = ort(f); return f.z !== 'taucht' && Math.abs(x - fx) < 82 && y > fy - 285 && y < fy + 15; });
      if (f && f !== h && f.z === 'steht') { f.p.huepf(420); klang.kichern(); const p = [...palmen].sort(() => Math.random() - .5).find(p => !p.wer); if (p) zurPalme(f, p); return f.wer; }
      if (f && f === h && h.z === 'steht') { h.p.winke(); klang.kichern(); streue('herz', h.x, h.y - 250, 6); return 'helena'; }
      if (h.z === 'oben' && imWasser(x, y)) { spring(h, x, y); return 'sprung'; }
      const p = [...palmen].reverse().find(p => { const t = klemme((p.y - y) / -p.dy, 0, 1.25), [px] = punkt(p, Math.min(1, t)); return y < p.y + 20 && t < 1.25 && Math.abs(x - px) < (t > .78 ? 165 : 75); });
      if (p) { if (h.palme === p && h.z === 'klettert') { zug = { art: 'kletter', y, y0: y }; return 'klettern'; } if (h.palme === p && h.z === 'oben') { h.p.huepf(300); klang.kichern(); sage('oben_da', true); return 'oben'; } if (h.palme !== p && (h.palme || !p.wer) && ['steht', 'geht', 'angelt', 'klettert', 'oben'].includes(h.z) && !p.wer) { const zuvor = h.palme; if (zuvor) weg(h); zurPalme(h, p); if (y < p.y + p.dy * .7) nuss(p); return p.n; } nuss(p); return 'nuss'; }
      for (const n in dinge) if (Math.abs(x - dinge[n][0]) < 95 && y > dinge[n][1] - 170 && y < dinge[n][1] + 15) { dinge[n][2].v = n === 'ball' ? 7 : 4; n === 'ball' ? klang.huepf(1) : klang.glitzer(); streue(n === 'ball' ? 'punkt' : 'stern', dinge[n][0], dinge[n][1] - 90, 7); return n; }
      if (Math.abs(x - BOOT[0]) < 150 && y > BOOT[1] - 235 && y < BOOT[1] + 25) { boot.v = 4; klang.tuut(); welt.oeffne('meer'); return 'boot'; }
      if (imWasser(x, y)) { klang.plopp(); ringe.push({ x, y, t: 0, klein: 1 }); for (let i = 0; i < 5; i++) steige('tropfen', x + zufall(-30, 30), y - 30); return 'wasser'; }
      if (y > 760 && x < 1010) { if (['steht', 'geht', 'klettert', 'oben', 'angelt'].includes(h.z)) { if (ha) angelWeg(); geh(h, klemme(x, 60, 960), klemme(y, 860, 1005)); } streue('punkt', x, y, 3, { gross: .5 }); return 'sand'; }
      streue('punkt', x, y, 3, { gross: .5 }); return null;
    },
    zieh(x, y) {
      if (!zug) return; if (zug.art === 'kletter') { const d = zug.y - y; if (d > 0 && h.z === 'klettert') { zug.weg = (zug.weg || 0) + d; kletter(h, d / -h.palme.dy); } zug.y = y; }
      else if (zug.art === 'wurf') { zug.los = true; a.x = x; a.y = y; } else if (zug.art === 'angel' && a.z === 'wackelt') { zug.y = Math.max(zug.y, y); if (zug.y - y > 55) { zug = null; fange(); } }
    },
    los(x, y) {
      if (!zug) return; const z = zug; zug = null; if (z.art === 'kletter' && !z.weg && h.z === 'klettert') kletter(h, .16);
      if (z.art === 'wurf' && a.z === 'bereit') { if (z.los && imWasser(a.x, a.y)) auswerfen(a.x, a.y); else { const s = spitze(); a.x = s.sx; a.y = s.sy + 150; if (z.los) sage('angel_los', true); } }
    },
    hinweis(nr) {
      if (h.z === 'klettert') return { ort: ort(h), satz: 'klettern_los' }; if (h.z === 'oben') return { ort: [1280, 820], satz: 'oben_da' }; if (h.z === 'angelt') return a.z === 'bereit' ? { ort: [a.x, a.y], satz: 'angel_los' } : null;
      const l = [[[palmen[1].x, 700], 'h_palme'], [[ANGEL[0] + 50, ANGEL[1] - 160], 'h_angel'], [[SCHILD[0], SCHILD[1] - 125], 'h_camp'], [[BOOT[0], BOOT[1] - 60], 'h_strandboot']]; if (eimer.length) l.unshift([[EIMER[0], EIMER[1] - 80], 'angel_eimer']); const [o, satz] = l[nr % l.length]; return { ort: o, satz };
    },
  };
  function nuss(p) { p.f.v = 5; klang.fluester(); const [x, y] = punkt(p, 1); if (nuesse.length < 3) nuesse.push({ x: x + zufall(-40, 70), y: y + 40, v: 0, b: p.y + zufall(10, 40), t: 0 }); }
  /** Große Wasserkrone aus weißer Wolle beim Eintauchen, je höher die Palme, desto größer. */
  function maleFontaene(f) {
    const e = f.t / .55, h = Math.sin(Math.min(1, e * .9 + .12) * Math.PI), g = .5 + f.hoch / 1700; ctx.save(); ctx.translate(f.x, f.y);
    ctx.scale(g * (.75 + e * .5), g * Math.max(.05, h) * 1.25); ctx.globalAlpha = Math.min(1, (1 - e) * 4); male(pre + 'platsch'); ctx.restore();
  }
  /** Wo jemand gerade ist (Füße). */
  function ort(f) {
    if (f.z === 'klettert' || f.z === 'oben') { const [x, y] = punkt(f.palme, f.k); return [x + 8, y + 20 + f.k * f.k * 25]; }
    if (f.z === 'fliegt') { const e = Math.min(1, f.t / f.dauer), [x0, y0] = f.von, [x1, y1] = f.nach; return [x0 + (x1 - x0) * e, y0 + (y1 - y0) * e * e - Math.sin(e * Math.PI) * 120 * (1 - e * .4) + e * 60]; } return [f.x, f.y];
  }
  function maleFigur(f) {
    const [x, y] = ort(f); ctx.save();
    if (f.z === 'fliegt') { const e = f.t / f.dauer, w = f.art === 'dreh' ? glatt(Math.min(1, e)) * Math.PI * 4 : f.art === 'stern' ? Math.sin(e * 6) * .25 + e * 1.2 : e * .5, k = f.art === 'bombe' ? Math.sin(Math.min(1, e * 1.6) * Math.PI / 2) : 0; f.p.getragen = f.art === 'bombe' ? null : [0, 0]; ctx.translate(x, y - 140); ctx.rotate(w); ctx.scale(1 + k * .16, 1 - k * .3); malePuppe(f.p, 0, 140, G, true); if (f.z !== 'fliegt') f.p.getragen = null; }
    else if (f.z === 'schwimmt') { f.p.getragen = null; ctx.beginPath(); ctx.rect(x - 200, y - 500, 400, 502); ctx.clip(); malePuppe(f.p, x, y + 128 + Math.sin(zeit * 3) * 5, G, true); ctx.restore(); ctx.save(); ctx.translate(x, y - 6); ctx.scale(.42, .5); male('boot_d_gischt'); }
    else if (f.z === 'klettert') { const s = Math.sin(f.k * 44); ctx.translate(x + s * 5, y); ctx.rotate(.1 * f.k + s * .05); malePuppe(f.p, 0, 0, G, true); }
    else { const b = f.z === 'geht' ? Math.abs(Math.sin(zeit * 11)) * 16 : 0, n = f.z === 'geht' ? Math.sin(zeit * 11) * .05 : 0; ctx.translate(x, y - b); ctx.rotate(n); malePuppe(f.p, 0, 0, G, f.z === 'oben'); }
    ctx.restore();
  }
  function maleAngel() {
    const s = spitze(), z = a.z === 'zieht', by = a.y + (a.z === 'wackelt' ? 10 + Math.sin(zeit * 24) * 9 : a.z === 'wartet' ? Math.sin(zeit * 2) * 4 : 0); if (a.z === 'bereit' && !zug) { a.x += (s.sx + Math.sin(zeit * 1.6) * 14 - a.x) * .2; a.y += (s.sy + 150 - a.y) * .2; }
    ctx.save(); ctx.strokeStyle = '#fffaf0'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.shadowColor = 'rgba(60,60,70,.35)'; ctx.shadowBlur = 5; ctx.beginPath(); ctx.moveTo(s.sx, s.sy); const ex = z ? s.sx + 20 : a.x, ey = z ? s.sy + 60 : by - 52; ctx.quadraticCurveTo((s.sx + ex) / 2, Math.max(s.sy, ey) - Math.abs(ey - s.sy) * .15 + 30, ex, ey); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.w); ctx.translate(0, 40); male(pre + 'rute'); ctx.restore(); if (z) return;
    ctx.save(); ctx.translate(a.x, by); if (a.z === 'wackelt') ctx.rotate(Math.sin(zeit * 20) * .35); const g = a.z === 'wackelt' ? 1.15 : 1; ctx.scale(g, g); if (a.z === 'wartet' || a.z === 'wackelt') { ctx.beginPath(); ctx.rect(-80, -120, 160, 122); ctx.clip(); } male(pre + 'schwimmer'); ctx.restore();
  }
  return sz;
}
