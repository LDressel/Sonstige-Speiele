// Backen: Zutaten in die Schüssel ziehen, rühren, in den Ofen, glasieren, frei schmücken, Stücke verteilen
import { ctx, male, lage, klang, sage, stand, speichere, H, aufLeinwand, behalteBild, gibt } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, glatt, klemme, zufall, gibMuenzen, verdiene } from './effekte.js';
import { kreis, maleKopf } from './ankleide.js';
import { ZUTATEN, GUSS, SCHMUCK, UMDREHUNGEN, BACKZEIT } from '../daten/backen.js';

export function baueBacken(welt) {
  const T = 806, M = 800, SK = 1.25, TK = 1.2, h = welt.helena, f = { schuessel: new Feder(0, 200, 8), form: new Feder(0, 200, 8), ofen: new Feder(0, 200, 8), torte: new Feder(0, 200, 8) };
  const LEUTE = [['helena', 250], ['lewin', 1225], ['lotte', 1475]], puppe = w => welt.puppen.find(p => p.wer === w);
  let zeit = 0, t = 0, phase = 'zutat', laeuft = true, zug = null, drin = [], teig = 0, winkel = null, runden = 0, form = { x: 1230, y: T, z: 0, wo: 'tisch' }, ofen = 2, guss = null, gussT = 1, deko = [], satt = {}, guss2 = null, fall = [], arten = new Set();
  const wechsle = (p, satz) => { phase = p; t = 0; if (satz) sage(satz); }, bild = (n, x, y, s = 1, dreh = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(dreh); ctx.scale(s, s); male('back_d_' + n); ctx.restore(); };
  const federn = (g, x, y, z) => { ctx.save(); ctx.translate(x, y); ctx.scale(1 + g.w * .04, 1 - g.w * .08); z(); ctx.restore(); }, plaetze = () => SCHMUCK.map((n, i) => ({ n, x: 100 + i * 127.3, y: 985 }));
  const kasten = (n, x, y, s) => { const l = lage('back_d_' + n); return [x + l.x * s, y + l.y * s, l.w * s, l.h * s]; }, inK = ([a, b, c, d], x, y, r = 0) => x > a - r && x < a + c + r && y > b - r && y < b + d + r;
  const tortenK = () => { const [a, b, c, d] = kasten('torte', M, T, TK); return [a + 60, b - 45, c - 120, d - 20]; }, ofenK = () => kasten('ofen_1', 400, T, 1), kX = w => { const p = puppe(w); return [LEUTE.find(l => l[0] === w)[1], 560]; };
  const wirfZutat = n => { drin.push(n); f.schuessel.v = 3; klang.plumps(.6); streue(n === 'mehl' ? 'punkt' : 'stern', M, 640, 9, { gross: .6 }); teig = drin.length > 1 ? 2 : 1; h.froh = 1.5; if (drin.length === ZUTATEN.length) setTimeout(() => laeuft && wechsle('ruehren', 'back_ruehren'), 700); };
  function fertig() {
    behalteTorte(); wechsle('ende'); klang.fanfare(); for (const [w] of LEUTE) puppe(w).froh = 3; for (let i = 0; i < 5; i++) streue('stern', M + zufall(-250, 250), 420, 6, { v: 260 }); sage('back_ende').then(() => { if (laeuft && phase === 'ende') wechsle('essen', 'back_essen'); });
  }
  function isst(w) {
    satt[w] = { t: 0, n: 0 }; const p = puppe(w); p.froh = 4;
  }
  const alleSatt = () => { wechsle('satt'); stand.torten++; const n = Math.min(6, 3 + Math.floor(arten.size / 2)); verdiene(n); klang.fanfare(); sage('back_satt').then(() => { if (!laeuft) return; gibMuenzen(n, 800, 330); setTimeout(() => { if (laeuft) wechsle('nochmal', 'back_mit'); }, n * 1100 + 1800); }); };
  const sz = {
    name: 'backen', eigen: true, get phase() { return phase; }, get deko() { return deko; }, get ofen() { return ofen; }, get runden() { return runden; }, plaetze, tortenK, get guss() { return guss; }, get satt() { return satt; },
    betritt() { sage('raum_backen'); }, verlasse() { laeuft = false; },
    tick(dt) {
      zeit += dt; t += dt; for (const k in f) f[k].tick(dt); gussT = Math.min(1, gussT + dt * 1.6); for (const [w] of LEUTE) if (w !== 'helena') puppe(w).tick(dt);
      if (phase === 'backt') { if (Math.floor(t) !== Math.floor(t - dt)) { klang.ticktack(); f.ofen.v = 1; } if (Math.random() < dt * 4) steige('dampf', 400 + zufall(-90, 90), 430); if (t > BACKZEIT) { ofen = 2; form.z = 2; klang.ring(); streue('stern', 400, 600, 12); wechsle('raus', 'back_raus'); } }
      for (const q of fall) { q.vy += 1900 * dt; q.y += q.vy * dt; q.x += q.vx * dt; } fall = fall.filter(q => q.y < 1350);
      for (const w in satt) { const q = satt[w]; if (q.fertig) continue; q.t += dt; const n = Math.floor(q.t / .55); if (n > q.n) { q.n = n; const [x, y] = kX(w); if (n > 3) { q.fertig = true; puppe(w).huepf(420); streue('herz', x, y - 80, 10); if (LEUTE.every(l => satt[l[0]]?.fertig)) alleSatt(); else sage('lecker_' + (1 + Math.floor(Math.random() * 3)), true); } else { klang.mampf(); streue('punkt', x, y + 10, 4, { gross: .4 }); } } }
    },
    male(dt) {
      male('kueche_haus'); ctx.fillStyle = 'rgba(255,240,226,.42)'; ctx.fillRect(-300, 0, 2200, H);
      const alle = ['ende', 'essen', 'satt', 'nochmal'].includes(phase), wer = alle ? LEUTE : [['helena', phase === 'guss' || phase === 'deko' ? 1330 : 1290]]; for (const [w, x] of wer) { const p = puppe(w), q = { x: p.x, y: p.y, s: p.sicht, d: p.dreh, a: p.hand }; Object.assign(p, { x, y: 1010, sicht: 'vorn', dreh: 1, hand: null }); p.male(); Object.assign(p, { x: q.x, y: q.y, sicht: q.s, dreh: q.d, hand: q.a }); }
      male('eis_d_theke'); const gezogen = n => zug && zug.n === n;
      if (phase === 'zutat') for (const [n, x] of ZUTATEN) if (!drin.includes(n) && !gezogen(n)) { schatten(x, T - 4, 70, .3); bild(n, x, T, n === 'ei' ? 1.35 : 1.15); }
      if (['zutat', 'ruehren', 'form'].includes(phase)) { const g = gezogen('schuessel'), x = g ? zug.x : M, y = g ? zug.y + 90 : T; if (!g) schatten(x, y - 4, 170, .35); federn(f.schuessel, x, y, () => bild('schuessel_' + teig, 0, 0, SK, g ? klemme((zug.x - M) / 900, -.3, .5) : 0)); if (phase === 'ruehren') { const a = winkel ?? zeit * 1.6; bild('schneebesen', M + Math.cos(a) * 85, 712 + Math.sin(a) * 22, 1.05, Math.cos(a) * .18); } }
      if (['form', 'ofen', 'backt', 'raus'].includes(phase)) {
        if (phase !== 'form') { schatten(400, T - 4, 260, .3); federn(f.ofen, 400, T, () => bild('ofen_' + ofen, 0, 0)); }
        if (!gezogen('form') && phase !== 'backt') { if (form.wo === 'ofen') bild('form_' + form.z, 400, 742, .95); else { schatten(form.x, T - 4, 120, .32); federn(f.form, form.x, T, () => bild('form_' + form.z, 0, 0, 1.15)); } }
      }
      if (['guss', 'deko', 'ende', 'essen', 'satt', 'nochmal'].includes(phase)) {
        const klein = 1 - .1 * Object.keys(satt).length; schatten(M, T - 2, 300, .35); ctx.save(); ctx.translate(M, T); ctx.scale(klein, klein); ctx.translate(-M, -T); maleTorte(); ctx.restore();
      }
      if (phase === 'guss' || phase === 'deko') GUSS.forEach((g, i) => { ctx.save(); ctx.translate(112, 270 + i * 152); if (phase === 'guss') { const s = 1 + Math.sin(zeit * 3 + i) * .03; ctx.scale(s, s); } kreis(0, 0, 70, { an: guss === g }); maleMittig('eis_d_wanne_' + g, 0, 0, 112); ctx.restore(); });
      if (phase === 'deko') { for (const p of plaetze()) maleDeko(p.n, p.x, p.y, 1.2); ctx.save(); ctx.translate(1488, 520); const s = 1 + Math.sin(zeit * 3) * .04; ctx.scale(s, s); kreis(0, 0, 76, { an: deko.length > 0 }); maleMittig('zimmer_p_herz', 0, 2, 84); ctx.restore(); }
      for (const w in satt) if (!satt[w].fertig) { const [x, y] = kX(w); bild('stueck_' + guss, x + 6, y + 62, .8 * (1 - .24 * satt[w].n)); }
      if (phase === 'nochmal') { const p = 1 + Math.sin(zeit * 3) * .04; if (gibt('eigen_torte')) { ctx.save(); ctx.translate(980, 330); ctx.scale(p, p); kreis(0, 0, 130, { an: true }); maleMittig('eigen_torte', 0, -14, 190); maleKopf('helena', 84, 84, 42); ctx.restore(); } ctx.save(); ctx.translate(620, 330); ctx.scale(p, p); kreis(0, 0, 130, { an: true }); const l = lage('back_d_torte'), s = 190 / l.w; ctx.translate(0, 62); ctx.scale(s, s); male('back_d_torte'); male('back_d_guss_erdbeer'); ctx.restore(); }
      for (const q of fall) maleDeko(q.n, q.x, q.y, 1);
      if (zug && !zug.ruehr && zug.n !== 'schuessel') { if (zug.n === 'form') bild('form_' + form.z, zug.x, zug.y + 50, 1.15); else if (zug.n === 'stueck') bild('stueck_' + guss, zug.x, zug.y + 70, 1.15); else if (zug.deko) maleDeko(zug.n, zug.x, zug.y + 40, 1.25); else bild(zug.n, zug.x, zug.y + 70, 1.25, inK(kasten('schuessel_0', M, T, SK), zug.x, zug.y + 200, 40) ? .5 : 0); }
      maleTeilchen(dt);
    },
    ab(x, y) {
      if (phase === 'zutat') { const z = ZUTATEN.find(([n, zx]) => !drin.includes(n) && Math.abs(x - zx) < 90 && y > 590 && y < T + 40); if (z) { zug = { n: z[0], x, y, x0: x, y0: y }; klang.huepf(.8); return z[0]; } }
      if (phase === 'ruehren' && Math.hypot(x - M, (y - 720) * 1.2) < 330) { zug = { n: 'ruehren', x, y, ruehr: true }; winkel = Math.atan2((y - 712) * 2, x - M); klang.wusch(); return 'ruehren'; }
      if (phase === 'form' && inK(kasten('schuessel_3', M, T, SK), x, y, 25)) { zug = { n: 'schuessel', x, y }; klang.huepf(.8); return 'schuessel'; }
      if ((phase === 'ofen' && Math.abs(x - form.x) < 130 && y > 660 && y < T + 40) || (phase === 'raus' && Math.abs(x - 400) < 220 && y > 420 && y < T + 30)) { zug = { n: 'form', x, y }; klang.huepf(.8); return 'form'; }
      if (phase === 'guss' || phase === 'deko') {
        const i = GUSS.findIndex((g, i) => Math.hypot(x - 112, y - 270 - i * 152) < 76); if (i >= 0) { guss2 = guss; guss = GUSS[i]; gussT = 0; klang.blubb(); f.torte.v = 2; streue('stern', M, 480, 10); if (phase === 'guss') setTimeout(() => laeuft && phase === 'guss' && wechsle('deko', 'back_deko'), 900); return guss; }
        if (phase === 'deko') {
          if (Math.hypot(x - 1488, y - 520) < 84) { fertig(); return 'herz'; }
          const d = [...deko].sort((a, b) => b.y - a.y).find(d => Math.abs(x - d.x) < 42 && y > d.y - 85 && y < d.y + 16); if (d) { zug = { n: d.n, x, y: y, d, deko: true }; klang.huepf(.8); return d.n; }
          const p = plaetze().find(p => Math.abs(x - p.x) < 63 && y > 870 && y < 1030); if (p) { zug = { n: p.n, x, y, deko: true }; klang.huepf(.9); return p.n; }
        }
      }
      if (phase === 'essen' && inK(kasten('torte', M, T, TK), x, y, 20)) { zug = { n: 'stueck', x, y }; klang.stoff(); f.torte.v = 2; return 'stueck'; }
      if (phase === 'nochmal' && Math.hypot(x - 980, y - 330) < 145) { klang.knopf(); welt.oeffne('kueche'); return 'mitnehmen'; }
      if (phase === 'nochmal' && Math.hypot(x - 620, y - 330) < 145) { klang.knopf(); welt.oeffne('backen'); return 'nochmal'; }
      const leute = ['ende', 'essen', 'satt', 'nochmal'].includes(phase) ? LEUTE : [['helena', phase === 'guss' || phase === 'deko' ? 1330 : 1290]], w = leute.find(l => Math.abs(x - l[1]) < 100 && y > 420 && y < 700); if (w) { puppe(w[0]).huepf(380); puppe(w[0]).froh = 1.5; klang.kichern(); streue('herz', w[1], 480, 5); return w[0]; }
      for (const k of ['schuessel', 'torte']) f[k].v = 1.6; klang.glitzer(); streue('stern', x, y, 4, { gross: .5 }); return null;
    },
    zieh(x, y) {
      if (!zug) return; zug.x = x; zug.y = y; if (!zug.ruehr) return; const a = Math.atan2((y - 712) * 2, x - M); let d = a - winkel; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; if (Math.abs(d) > 1.6) d = 0; winkel = a; const vor = Math.floor(runden); runden += Math.abs(d) / 6.283;
      if (Math.floor(runden) > vor) { klang.punkt(Math.floor(runden)); f.schuessel.v = 1.5; streue('punkt', M, 660, 4, { gross: .5 }); } if (runden > UMDREHUNGEN * .55 && teig < 3) { teig = 3; klang.glitzer(); } if (runden >= UMDREHUNGEN) { zug = null; winkel = null; klang.zauber(); streue('stern', M, 620, 14); h.froh = 2; wechsle('form', 'back_form'); }
    },
    los(x, y) {
      const z = zug; zug = null; if (!z || z.ruehr) return;
      if (phase === 'zutat') { if (inK(kasten('schuessel_0', M, T, SK), x, y + 40, 70)) wirfZutat(z.n); else klang.huepf(.5); }
      else if (z.n === 'schuessel') { if (Math.abs(x - form.x) < 210 && y > 380) { form.z = 1; f.form.v = 3; klang.blubb(); streue('punkt', form.x, 680, 10); teig = 0; setTimeout(() => laeuft && wechsle('ofen', 'back_ofen'), 500); } else klang.huepf(.5); }
      else if (z.n === 'form') {
        if (phase === 'ofen' && inK(ofenK(), x, y, 50)) { form.wo = 'ofen'; ofen = 1; klang.tuer(true); f.ofen.v = 3; wechsle('backt', 'back_warten'); }
        else if (phase === 'raus' && x > 600) { klang.zauber(); streue('stern', M, 560, 18, { v: 320 }); f.torte.v = 4; wechsle('guss', 'back_guss'); } else klang.huepf(.5);
      } else if (z.deko) { const ok = inK(tortenK(), x, y + 40); if (z.d) deko.splice(deko.indexOf(z.d), 1); if (ok) { deko.push({ n: z.n, x, y: y + 40 }); arten.add(z.n); if (deko.length > 70) deko.shift(); klang.punkt(deko.length); f.torte.v = .8; streue(z.n === 'herz' ? 'herz' : 'stern', x, y + 10, 4, { gross: .45 }); } else { fall.push({ n: z.n, x, y: y + 40, vx: zufall(-60, 60), vy: -150 }); klang.huepf(.5); } }
      else if (z.n === 'stueck') { const w = LEUTE.find(l => Math.abs(x - l[1]) < 135 && y > 330 && y < 800); if (w && !satt[w[0]]) isst(w[0]); else klang.huepf(.5); }
    },
    hinweis() {
      const z = ZUTATEN.find(q => !drin.includes(q[0])), offen = LEUTE.find(l => !satt[l[0]]);
      return { zutat: z && { ort: [z[1], 700], satz: 'back_zutat' }, ruehren: { ort: [M, 690], satz: 'back_ruehren' }, form: { ort: [M, 700], satz: 'back_form' }, ofen: { ort: [form.x, 730], satz: 'back_ofen' }, raus: { ort: [400, 690], satz: 'back_raus' }, guss: { ort: [112, 420], satz: 'back_guss' }, deko: { ort: deko.length > 4 ? [1488, 520] : [420, 940], satz: 'back_deko' }, essen: offen && { ort: [offen[1], 540], satz: 'back_essen' }, nochmal: { ort: [980, 330], satz: 'back_mit' } }[phase] || null;
    },
  };
  function maleTorte() {
    federn(f.torte, M, T, () => { bild('torte', 0, 0, TK); if (guss2 && gussT < 1) bild('guss_' + guss2, 0, 0, TK); if (guss) { ctx.globalAlpha = Math.min(1, gussT * 2); bild('guss_' + guss, 0, -(1 - glatt(gussT)) * 220, TK); ctx.globalAlpha = 1; } });
    [...deko].sort((a, b) => a.y - b.y).forEach(d => { if (d !== zug?.d) maleDeko(d.n, d.x, d.y, 1); });
  }
  /** Die fertige Torte als Ding für die Küche und alle anderen Zimmer. */
  function behalteTorte() {
    const w = 780, hh = 660, q = .72, c = aufLeinwand(w * q, hh * q, () => { ctx.scale(q, q); ctx.translate(w / 2 - M, hh - 54 - T); maleTorte(); }); for (const p of welt.puppen) if (p.hand?.eigen === 'torte') { p.hand = null; p.tut = null; }
    stand.eigen.torte = { o: 'kueche', p: [1010, 985, 985], n: 8, l: [w * .42, hh * .42] }; behalteBild('torte', c, w * .42, hh * .42); speichere();
  }
  const maleDeko = (n, x, y, s) => { bild(n, x, y, s * (n === 'sahne' ? 1.15 : .95)); if (n === 'kerze' && Math.random() < .02) steige('funke', x, y - 110); };
  return sz;
}
