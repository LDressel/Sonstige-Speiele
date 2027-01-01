// Backen: Zutaten in die Schüssel ziehen, rühren, in den Ofen, glasieren, frei schmücken, Stücke verteilen
import { imRaum, ctx, male, lage, klang, sage, stand, speichere, H, aufLeinwand, behalteBild } from './kern.js';
import { Feder, schatten, BISS0, BISS } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, glatt, klemme, zufall, gibMuenzen, verdiene } from './effekte.js';
import { kreis, maleKopf } from './ankleide.js';
import { ZUTATEN, TEIG, GESCHMACK, REGENBOGEN, HOECHSTENS, FORMEN, GUSS, SCHMUCK, UMDREHUNGEN, BACKZEIT } from '../daten/backen.js';

const toene = new Map(), GN = Object.keys(GUSS);
/** Weißen Filz einfärben: eine Farbe oder mehrere von unten nach oben, weich ineinander. */
function farbig(name, farben, x = 0, y = 0) {
  const k = name + farben, l = lage(name), q = 1.5; if (!toene.has(k)) { if (toene.size > 26) toene.delete(toene.keys().next().value); toene.set(k, aufLeinwand(Math.ceil(l.w * q), Math.ceil(l.h * q), () => { const m = () => { ctx.save(); ctx.scale(q, q); ctx.translate(-l.x, -l.y); male(name); ctx.restore(); }; m(); ctx.globalCompositeOperation = 'multiply'; let f = farben[0]; if (farben.length > 1) { f = ctx.createLinearGradient(0, l.h * q, 0, 0); farben.forEach((c, i) => { const a = i / farben.length, b = (i + 1) / farben.length; f.addColorStop(Math.min(1, a + (i ? .05 : 0)), c); f.addColorStop(Math.max(0, b - .05), c); }); } ctx.fillStyle = f; ctx.fillRect(0, 0, 9999, 9999); ctx.globalCompositeOperation = 'destination-in'; m(); })); }
  ctx.drawImage(toene.get(k), l.x + x, l.y + y, l.w, l.h);
}
const mittel = l => '#' + [1, 3, 5].map(i => Math.round(l.reduce((s, c) => s + parseInt(c.slice(i, i + 2), 16), 0) / l.length).toString(16).padStart(2, '0')).join('');

export function baueBacken(welt) {
  const T = 806, M = 800, SK = 1.25, TK = 1.2, h = welt.helena, f = { schuessel: new Feder(0, 200, 8), form: new Feder(0, 200, 8), ofen: new Feder(0, 200, 8), torte: new Feder(0, 200, 8) };
  const LEUTE = [['helena', 250], ['lewin', 1225], ['lotte', 1475]], puppe = w => welt.puppen.find(p => p.wer === w);
  let zeit = 0, t = 0, phase = 'zutat', laeuft = true, zug = null, drin = [], teig = 0, winkel = null, runden = 0, form = { x: 1230, y: T, z: 0, wo: 'tisch' }, ofen = 2, guss = null, gussT = 1, deko = [], satt = {}, guss2 = null, fall = [], arten = new Set(), extra = [], gestalt = 'rund', wieder = 0; const gf = FORMEN.map(() => new Feder(1, 220, 10));
  const farben = () => extra.includes('bunt') ? REGENBOGEN : extra.length ? extra.map(n => GESCHMACK[n][1]) : [TEIG], roh = () => mittel([...farben(), '#fff1d2']), gs = () => Object.keys(GESCHMACK).map((n, i) => ({ n, bild: GESCHMACK[n][0], x: 125 + i * 150, y: 990 })), HERZ = [1500, 450];
  const wechsle = (p, satz) => { phase = p; t = 0; if (satz) sage(satz); }, bild = (n, x, y, s = 1, dreh = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(dreh); ctx.scale(s, s); male('back_d_' + n); ctx.restore(); };
  const federn = (g, x, y, z) => { ctx.save(); ctx.translate(x, y); ctx.scale(1 + g.w * .04, 1 - g.w * .08); z(); ctx.restore(); }, plaetze = () => SCHMUCK.map((n, i) => ({ n, x: 100 + i * 127.3, y: 985 }));
  const kasten = (n, x, y, s) => { const l = lage('back_d_' + n); return [x + l.x * s, y + l.y * s, l.w * s, l.h * s]; }, inK = ([a, b, c, d], x, y, r = 0) => x > a - r && x < a + c + r && y > b - r && y < b + d + r;
  const tortenK = () => { const [a, b, c, d] = kasten(gestalt + '_boden', M, T, TK); return [a - 5, b - 45, c + 10, d + 30]; }, ofenK = () => kasten('ofen_1', 400, T, 1), kX = w => { const p = puppe(w); return [LEUTE.find(l => l[0] === w)[1], 560]; };
  const wirfZutat = n => { drin.push(n); f.schuessel.v = 3; klang.plumps(.6); streue(n === 'mehl' ? 'punkt' : 'stern', M, 640, 9, { gross: .6 }); teig = drin.length > 1 ? 2 : 1; h.froh = 1.5; if (drin.length === ZUTATEN.length) imRaum(() => laeuft && wechsle('geschmack', 'back_geschmack'), 700); };
  function wirfExtra(n) { extra.push(n); f.schuessel.v = 3; klang.plumps(.6); klang.blubb(); streue(n === 'bunt' ? 'stern' : 'punkt', M, 640, 12, { gross: .6 }); h.froh = 1.5; sage('g_' + n); if (extra.length >= HOECHSTENS || n === 'bunt') imRaum(() => laeuft && phase === 'geschmack' && wechsle('ruehren', 'back_ruehren'), 1700); }
  function fertig() {
    behalteTorte(); wechsle('ende'); klang.fanfare(); for (const [w] of LEUTE) puppe(w).froh = 3; for (let i = 0; i < 5; i++) streue('stern', M + zufall(-250, 250), 420, 6, { v: 260 }); sage('back_ende').then(() => { if (laeuft && phase === 'ende') wechsle('essen', 'back_essen'); });
  }
  function isst(w) { const p = puppe(w); satt[w] = { alt: p.hand }; p.hand = { n: 'stueck', l: lage('eigen_stueck'), bild: () => 'eigen_stueck', zug: { iss: 4, gr: 165 } }; p.tut = { art: 'essen', t: 0, n: 0, von: 4 }; p.froh = 0; klang.huepf(1); }
  const gibZurueck = w => { const q = satt[w], p = puppe(w); if (!q || q.fertig) return; q.fertig = true; p.hand = q.alt; p.tut = null; };
  const alleSatt = () => { wechsle('satt'); stand.torten++; const n = Math.min(6, 3 + Math.floor(arten.size / 2)); verdiene(n); klang.fanfare(); sage('back_satt').then(() => { if (!laeuft) return; gibMuenzen(n, 800, 330); imRaum(() => { if (laeuft) wechsle('nochmal', 'back_mit'); }, n * 1100 + 1800); }); };
  const sz = {
    name: 'backen', eigen: true, get mittendrin() { return phase !== 'nochmal'; }, get phase() { return phase; }, get deko() { return deko; }, get ofen() { return ofen; }, get runden() { return runden; }, plaetze, tortenK, get guss() { return guss; }, get satt() { return satt; }, get extra() { return extra; }, get gestalt() { return gestalt; }, gs, HERZ,
    betritt() { sage('raum_backen'); }, verlasse() { laeuft = false; for (const w in satt) gibZurueck(w); toene.clear(); },
    tick(dt) {
      zeit += dt; t += dt; for (const k in f) f[k].tick(dt); gf.forEach(g => g.tick(dt)); gussT = Math.min(1, gussT + dt * 1.6); for (const [w] of LEUTE) if (w !== 'helena') puppe(w).tick(dt);
      if (phase === 'backt') { if (Math.floor(t) !== Math.floor(t - dt)) { klang.ticktack(); f.ofen.v = 1; } if (Math.random() < dt * 4) steige('dampf', 400 + zufall(-90, 90), 430); if (t > BACKZEIT) { ofen = 2; form.z = 2; klang.ring(); streue('stern', 400, 600, 12); wechsle('raus', 'back_raus'); } }
      for (const q of fall) { q.vy += 1900 * dt; q.y += q.vy * dt; q.x += q.vx * dt; } fall = fall.filter(q => q.y < 1350);
      for (const w in satt) { const q = satt[w], tu = puppe(w).tut; if (q.fertig || !tu) continue; tu.t += dt; const n = Math.floor((tu.t - BISS0) / BISS) + 1; if (n > tu.n && tu.t > BISS0) { tu.n = n; const [x, y] = kX(w); if (n > 4) { gibZurueck(w); puppe(w).froh = 4; puppe(w).huepf(420); streue('herz', x, y - 80, 10); if (LEUTE.every(l => satt[l[0]]?.fertig)) alleSatt(); else sage('lecker_' + (1 + Math.floor(Math.random() * 3)), true); } else { klang.mampf(); streue('punkt', x, y + 95, 6, { v: 90, gross: .35 }); } } }
    },
    male(dt) {
      male('kueche_haus'); ctx.fillStyle = 'rgba(255,240,226,.42)'; ctx.fillRect(-300, 0, 2200, H);
      const alle = ['ende', 'essen', 'satt', 'nochmal'].includes(phase), wer = alle ? LEUTE : [['helena', phase === 'guss' || phase === 'deko' ? 1330 : 1290]]; for (const [w, x] of wer) { const p = puppe(w), q = { x: p.x, y: p.y, s: p.sicht, d: p.dreh, a: p.hand }; Object.assign(p, { x, y: 1010 - (satt[w] && !satt[w].fertig ? p.reckt * 105 : 0), sicht: 'vorn', dreh: 1, hand: satt[w] && !satt[w].fertig ? p.hand : null }); p.male(); Object.assign(p, { x: q.x, y: q.y, sicht: q.s, dreh: q.d, hand: q.a }); }
      male('eis_d_theke'); const gezogen = n => zug && zug.n === n;
      if (phase === 'zutat') for (const [n, x] of ZUTATEN) if (!drin.includes(n) && !gezogen(n)) { schatten(x, T - 4, 70, .3); bild(n, x, T, n === 'ei' ? 1.35 : 1.15); }
      if (['zutat', 'geschmack', 'ruehren', 'formwahl', 'form'].includes(phase)) { const g = gezogen('schuessel'), x = g ? zug.x : M, y = g ? zug.y + 90 : T; if (!g) schatten(x, y - 4, 170, .35); federn(f.schuessel, x, y, () => { bild('schuessel_' + teig, 0, 0, SK, g ? klemme((zug.x - M) / 900, -.3, .5) : 0); if (teig > 1 && extra.length) { ctx.save(); ctx.rotate(g ? klemme((zug.x - M) / 900, -.3, .5) : 0); ctx.scale(SK, SK); farbig('back_d_teig_' + teig, [roh()]); ctx.restore(); } });
        if (phase === 'geschmack') { extra.forEach((n, i) => { const w = zeit * 1.1 + i * 6.28 / extra.length; maleMittig('back_d_' + GESCHMACK[n][0], M + Math.cos(w) * 120 * (extra.length > 1 ? 1 : 0), 575 + Math.sin(w) * 22 + Math.sin(zeit * 3 + i) * 5, 76); }); for (const q of gs()) if (!extra.includes(q.n) && !(zug && zug.n === q.n)) { schatten(q.x, q.y + 2, 60, .3); extraBild(q.n, q.x, q.y - 48, 104); } herzKnopf(extra.length > 0); }
        if (phase === 'formwahl') FORMEN.forEach((n, i) => { const s = gf[i].w * (1 + Math.sin(zeit * 3 + i) * .02), l = lage(`back_d_${n}_platte`), k = 205 / l.w; ctx.save(); ctx.translate(430 + i * 370, 330); ctx.scale(s, s); kreis(0, 0, 150, { an: gestalt === n }); ctx.translate(0, n === 'hoch' ? 100 : 78); ctx.scale(k, k); teile(n, farben()); ctx.restore(); }); if (phase === 'ruehren') { const a = winkel ?? zeit * 1.6; bild('schneebesen', M + Math.cos(a) * 85, 712 + Math.sin(a) * 22, 1.05, Math.cos(a) * .18); } }
      if (['form', 'ofen', 'backt', 'raus'].includes(phase)) {
        if (phase !== 'form') { schatten(400, T - 4, 260, .3); federn(f.ofen, 400, T, () => bild('ofen_' + ofen, 0, 0)); }
        if (!gezogen('form') && phase !== 'backt') { if (form.wo === 'ofen') formBild(400, 742, .95); else { schatten(form.x, T - 4, 120, .32); federn(f.form, form.x, T, () => formBild(0, 0, 1.15)); } }
      }
      if (['guss', 'deko', 'ende', 'essen', 'satt', 'nochmal'].includes(phase)) {
        const klein = 1 - .1 * Object.keys(satt).length; schatten(M, T - 2, 300, .35); ctx.save(); ctx.translate(M, T); ctx.scale(klein, klein); ctx.translate(-M, -T); maleTorte(); ctx.restore();
      }
      if (phase === 'guss' || phase === 'deko') GN.forEach((g, i) => { ctx.save(); ctx.translate(112, 214 + i * 113); if (phase === 'guss') { const s = 1 + Math.sin(zeit * 3 + i) * .03; ctx.scale(s, s); } kreis(0, 0, 58, { an: guss === g }); maleMittig('eis_d_wanne_' + g, 0, 0, 92); ctx.restore(); });
      if (phase === 'deko') { for (const p of plaetze()) maleDeko(p.n, p.x, p.y, 1.2); herzKnopf(deko.length > 0); }
      if (phase === 'nochmal') { const p = 1 + Math.sin(zeit * 3) * .04; { ctx.save(); ctx.translate(980, 330); ctx.scale(p, p); kreis(0, 0, 130, { an: true }); maleMittig('eigen_torte', 0, -14, 190); maleKopf('helena', 84, 84, 42); ctx.restore(); } ctx.save(); ctx.translate(620, 330); ctx.scale(p, p); kreis(0, 0, 130, { an: true }); const l = lage('back_d_schuessel_0'), s = 170 / l.w; ctx.translate(0, 58); ctx.scale(s, s); male('back_d_schuessel_0'); ctx.restore(); }
      for (const q of fall) maleDeko(q.n, q.x, q.y, 1);
      if (zug && !zug.ruehr && zug.n !== 'schuessel') { if (zug.n === 'form') formBild(zug.x, zug.y + 50, 1.15); else if (zug.n === 'stueck') maleMittig('eigen_stueck', zug.x, zug.y, 190); else if (zug.extra) extraBild(zug.n, zug.x, zug.y, 128); else if (zug.deko) maleDeko(zug.n, zug.x, zug.y + 40, 1.25); else bild(zug.n, zug.x, zug.y + 70, 1.25, inK(kasten('schuessel_0', M, T, SK), zug.x, zug.y + 200, 40) ? .5 : 0); }
      maleTeilchen(dt);
    },
    ab(x, y) {
      if (phase === 'zutat') { const z = ZUTATEN.find(([n, zx]) => !drin.includes(n) && Math.abs(x - zx) < 90 && y > 590 && y < T + 40); if (z) { zug = { n: z[0], x, y, x0: x, y0: y }; klang.huepf(.8); return z[0]; } }
      if (phase === 'geschmack') { if (Math.hypot(x - HERZ[0], y - HERZ[1]) < 88) { klang.knopf(); wechsle('ruehren', 'back_ruehren'); return 'herz'; } const q = gs().find(q => !extra.includes(q.n) && Math.abs(x - q.x) < 74 && y > 860 && y < 1060); if (q && extra.length < HOECHSTENS) { zug = { n: q.n, x, y, extra: true }; klang.huepf(.8); return q.n; } }
      if (phase === 'formwahl') { const i = FORMEN.findIndex((n, i) => Math.hypot(x - 430 - i * 370, y - 330) < 160); if (i >= 0) { gestalt = FORMEN[i]; gf[i].v = 5; klang.glitzer(); streue('stern', 430 + i * 370, 330, 12); imRaum(() => laeuft && phase === 'formwahl' && wechsle('form', 'back_form'), 700); return gestalt; } }
      if (phase === 'ruehren' && Math.hypot(x - M, (y - 720) * 1.2) < 330) { zug = { n: 'ruehren', x, y, ruehr: true }; winkel = Math.atan2((y - 712) * 2, x - M); klang.wusch(); return 'ruehren'; }
      if (phase === 'form' && inK(kasten('schuessel_3', M, T, SK), x, y, 25)) { zug = { n: 'schuessel', x, y }; klang.huepf(.8); return 'schuessel'; }
      if ((phase === 'ofen' && Math.abs(x - form.x) < 130 && y > 660 && y < T + 40) || (phase === 'raus' && Math.abs(x - 400) < 220 && y > 420 && y < T + 30)) { zug = { n: 'form', x, y }; klang.huepf(.8); return 'form'; }
      if (phase === 'guss' || phase === 'deko') {
        const i = GN.findIndex((g, i) => Math.hypot(x - 112, y - 214 - i * 113) < 62); if (i >= 0) { guss2 = guss; guss = GN[i]; gussT = 0; klang.blubb(); f.torte.v = 2; streue('stern', M, 480, 10); if (phase === 'guss') imRaum(() => laeuft && phase === 'guss' && wechsle('deko', 'back_deko'), 900); return guss; }
        if (phase === 'deko') {
          if (Math.hypot(x - HERZ[0], y - HERZ[1]) < 88) { fertig(); return 'herz'; }
          const d = [...deko].sort((a, b) => b.y - a.y).find(d => Math.abs(x - d.x) < 42 && y > d.y - 85 && y < d.y + 16); if (d) { zug = { n: d.n, x, y: y, d, deko: true }; klang.huepf(.8); return d.n; }
          const p = plaetze().find(p => Math.abs(x - p.x) < 63 && y > 870 && y < 1030); if (p) { zug = { n: p.n, x, y, deko: true }; klang.huepf(.9); return p.n; }
        }
      }
      if (phase === 'essen' && inK(kasten(gestalt + '_boden', M, T, TK), x, y, 30)) { zug = { n: 'stueck', x, y }; klang.stoff(); f.torte.v = 2; return 'stueck'; }
      if (phase === 'nochmal' && Math.hypot(x - 980, y - 330) < 145) { klang.knopf(); welt.oeffne('kueche'); return 'mitnehmen'; }
      if (phase === 'nochmal' && Math.hypot(x - 620, y - 330) < 145) { klang.knopf(); welt.oeffne('backen'); return 'nochmal'; }
      const leute = ['ende', 'essen', 'satt', 'nochmal'].includes(phase) ? LEUTE : [['helena', phase === 'guss' || phase === 'deko' ? 1330 : 1290]], w = leute.find(l => Math.abs(x - l[1]) < 100 && y > 420 && y < 700); if (w) { puppe(w[0]).huepf(380); puppe(w[0]).froh = 1.5; klang.kichern(); streue('herz', w[1], 480, 5); return w[0]; }
      for (const k of ['schuessel', 'torte']) f[k].v = 1.6; klang.glitzer(); streue('stern', x, y, 4, { gross: .5 }); return null;
    },
    zieh(x, y) {
      if (!zug) return; zug.x = x; zug.y = y; if (!zug.ruehr) return; const a = Math.atan2((y - 712) * 2, x - M); let d = a - winkel; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; if (Math.abs(d) > 1.6) d = 0; winkel = a; const vor = Math.floor(runden); runden += Math.abs(d) / 6.283;
      if (Math.floor(runden) > vor) { klang.punkt(Math.floor(runden)); f.schuessel.v = 1.5; streue('punkt', M, 660, 4, { gross: .5 }); } if (runden > UMDREHUNGEN * .55 && teig < 3) { teig = 3; klang.glitzer(); } if (runden >= UMDREHUNGEN) { zug = null; winkel = null; klang.zauber(); streue('stern', M, 620, 14); h.froh = 2; wechsle('formwahl', 'back_formwahl'); }
    },
    los(x, y) {
      const z = zug; zug = null; if (!z || z.ruehr) return;
      if (z.extra) { if (phase !== 'geschmack') return; if (inK(kasten('schuessel_0', M, T, SK), x, y + 40, 80)) wirfExtra(z.n); else klang.huepf(.5); }
      else if (phase === 'zutat') { if (inK(kasten('schuessel_0', M, T, SK), x, y + 40, 70)) wirfZutat(z.n); else klang.huepf(.5); }
      else if (z.n === 'schuessel') { if (Math.abs(x - form.x) < 210 && y > 380) { form.z = 1; f.form.v = 3; klang.blubb(); streue('punkt', form.x, 680, 10); teig = 0; imRaum(() => laeuft && wechsle('ofen', 'back_ofen'), 500); } else klang.huepf(.5); }
      else if (z.n === 'form') {
        if (phase === 'ofen' && inK(ofenK(), x, y, 50)) { form.wo = 'ofen'; ofen = 1; klang.tuer(true); f.ofen.v = 3; wechsle('backt', 'back_warten'); }
        else if (phase === 'raus' && x > 600) { klang.zauber(); streue('stern', M, 560, 18, { v: 320 }); f.torte.v = 4; wechsle('guss'); sage([extra.length === 1 ? 'torte_' + extra[0] : extra.length ? 'torte_bunt' : 'torte_vanille', 'back_guss']); } else klang.huepf(.5);
      } else if (z.deko) { const ok = inK(tortenK(), x, y + 40); if (z.d) deko.splice(deko.indexOf(z.d), 1); if (ok) { deko.push({ n: z.n, x, y: y + 40 }); arten.add(z.n); if (deko.length > 70) deko.shift(); klang.punkt(deko.length); f.torte.v = .8; streue(z.n === 'herz' ? 'herz' : 'stern', x, y + 10, 4, { gross: .45 }); } else { fall.push({ n: z.n, x, y: y + 40, vx: zufall(-60, 60), vy: -150 }); klang.huepf(.5); } }
      else if (z.n === 'stueck') { const w = LEUTE.find(l => Math.abs(x - l[1]) < 135 && y > 330 && y < 800); if (w && !satt[w[0]]) isst(w[0]); else klang.huepf(.5); }
    },
    hinweis() {
      const z = ZUTATEN.find(q => !drin.includes(q[0])), offen = LEUTE.find(l => !satt[l[0]]);
      return { zutat: z && { ort: [z[1], 700], satz: 'back_zutat' }, geschmack: { ort: extra.length > 1 ? HERZ : [420, 940], satz: 'back_geschmack' }, ruehren: { ort: [M, 690], satz: 'back_ruehren' }, formwahl: { ort: [800, 330], satz: 'back_formwahl' }, form: { ort: [M, 700], satz: 'back_form' }, ofen: { ort: [form.x, 730], satz: 'back_ofen' }, raus: { ort: [400, 690], satz: 'back_raus' }, guss: { ort: [112, 440], satz: 'back_guss' }, deko: { ort: deko.length > 4 ? HERZ : [420, 940], satz: 'back_deko' }, essen: offen && { ort: [offen[1], 540], satz: 'back_essen' }, nochmal: { ort: [980, 330], satz: 'back_mit' } }[phase] || null;
    },
  };
  const herzKnopf = an => { ctx.save(); ctx.translate(...HERZ); const s = 1 + Math.sin(zeit * 3) * .04; ctx.scale(s, s); kreis(0, 0, 78, { an }); maleMittig('zimmer_p_herz', 0, 2, 86); ctx.restore(); };
  function extraBild(n, x, y, g) { if (n !== 'bunt') return maleMittig('back_d_' + GESCHMACK[n][0], x, y, g); ['stern', 'linse', 'herz', 'linse2'].forEach((b, i) => maleMittig('back_d_' + b, x + [-.24, .24, .22, -.24][i] * g, y + [-.2, -.24, .24, .24][i] * g, g * .5)); }
  function formBild(x, y, s) { bild('form_' + form.z, x, y, s); if (form.z && extra.length) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); farbig('back_d_teig_' + (form.z + 3), form.z === 2 ? [mittel(farben())] : [roh()]); ctx.restore(); } }
  /** Platte, Böden in den Farben der Zutaten und Creme dazwischen. */
  function teile(g, f, ohne) { if (!ohne) male(`back_d_${g}_platte`); farbig(`back_d_${g}_boden`, f); male(`back_d_${g}_creme`); }
  function maleTorte() {
    federn(f.torte, M, T, () => { ctx.save(); ctx.scale(TK, TK); teile(gestalt, farben()); const g = `back_d_${gestalt}_guss`; if (guss2 && gussT < 1) farbig(g, [GUSS[guss2]]); if (guss) { ctx.globalAlpha = Math.min(1, gussT * 2); farbig(g, [GUSS[guss]], 0, -(1 - glatt(gussT)) * 180); ctx.globalAlpha = 1; } ctx.restore(); });
    [...deko].sort((a, b) => a.y - b.y).forEach(d => { if (d !== zug?.d) maleDeko(d.n, d.x, d.y, 1); });
  }
  /** Die fertige Torte als Ding für die Küche und alle anderen Zimmer. */
  function behalteTorte() {
    const w = 780, hh = 660, q = .72, c = aufLeinwand(w * q, hh * q, () => { ctx.scale(q, q); ctx.translate(w / 2 - M, hh - 54 - T); maleTorte(); }); for (const p of welt.puppen) if (p.hand?.eigen === 'torte') { p.hand = null; p.tut = null; }
    stand.eigen.torte = { o: 'kueche', p: [1010, 985, 985], n: 8, l: [w * .42, hh * .42], stueck: 1 }; behalteBild('torte', c, w * .42, hh * .42);
    const a = lage('back_d_keil_guss'), b = lage('back_d_keil_boden'), x0 = Math.min(a.x, b.x) - 4, y0 = a.y - 34, x1 = Math.max(a.x + a.w, b.x + b.w) + 4, y1 = b.y + b.h + 4, sw = x1 - x0, sh = y1 - y0, sq = 1.6;
    const st = aufLeinwand(Math.ceil(sw * sq), Math.ceil(sh * sq), () => { ctx.scale(sq, sq); ctx.translate(-x0, -y0); teile('keil', farben(), true); farbig('back_d_keil_guss', [GUSS[guss || 'vanille']]); const d = deko.length ? deko[deko.length - 1].n : 'kirsche'; maleMittig('back_d_' + (d === 'kerze' ? 'kirsche' : d), a.x + a.w * .62, a.y + 4, 46); });
    stand.eigen.stueck = { l: [sw, sh] }; behalteBild('stueck', st, sw, sh); speichere();
  }
  const maleDeko = (n, x, y, s) => { bild(n, x, y, s * (n === 'sahne' ? 1.15 : .95)); if (n === 'kerze' && Math.random() < .02) steige('funke', x, y - 110); };
  return sz;
}
