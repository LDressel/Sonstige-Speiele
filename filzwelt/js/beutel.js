// Helenas Geldbeutel: Münzen (1), Fünfer (5) und Zehner (10) aufs Tablett legen, mit der Glocke bezahlen, an der Kasse wechseln.
// stand.muenzen bleibt der Gesamtbetrag; stand.geld merkt sich nur, wie er gestückelt ist.
import { ctx, male, lage, klang, sage, stand, speichere, B, H } from './kern.js';
import { Feder } from './figuren.js';
import { streue, maleMittig, glatt } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { maleKnopf } from './kaufen.js';

export const WERT = { m: 1, f: 5, z: 10 }, ARTEN = ['z', 'f', 'm'];
export const summe = g => ARTEN.reduce((s, a) => s + g[a] * WERT[a], 0);
/** Einen Betrag so aufteilen, dass immer auch einzelne Münzen da sind (für alte Spielstände). */
export function teileAuf(n) { const m = Math.min(n, 5 + n % 5), r = n - m, f = r % 10 ? 1 : r ? 2 : 0; return { m, f, z: (r - f * 5) / 10 }; }
/** Stückelung an den Gesamtbetrag angleichen: Verdientes kommt als Münzen dazu, Ausgegebenes geht zuerst von den Münzen ab. */
export function gleicheAus() {
  const g = stand.geld; if (!g || ARTEN.some(a => !Number.isInteger(g[a]) || g[a] < 0)) return stand.geld = teileAuf(stand.muenzen);
  let d = stand.muenzen - summe(g); if (d > 0) g.m += d;
  while (d < 0) { if (g.m) { const k = Math.min(g.m, -d); g.m -= k; d += k; } else if (g.f) { g.f--; g.m += 5; } else { g.z--; g.f += 2; } } return g;
}
const TAB = [745, 520], GLOCKE = [1395, 575], KASSE = [1330, 1090], STAPEL = { m: [420, 905], f: [650, 890], z: [890, 890] }, GR = { m: 92, f: 190, z: 190 };
const imTablett = (x, y) => Math.abs(x - TAB[0]) < 440 && y > 330 && y < 650, anKasse = (x, y) => Math.abs(x - KASSE[0]) < 175 && y > 780 && y < 1130, imBeutel = (x, y) => x > 150 && x < 1130 && y > 730;
export function baueBeutel(welt) {
  let w = null, auf = 0, zeit = 0, fertig = 0, lose = null, zug = null; const tab = [], kasse = [], flug = [], f = { glocke: new Feder(0, 200, 6), kasse: new Feder(0, 200, 7), beutel: new Feder(0, 200, 7), zu: new Feder(1, 260, 12) };
  const gelegt = () => tab.reduce((s, t) => s + WERT[t.a], 0), frei = a => stand.geld[a] - [...tab, ...kasse].filter(t => t.a === a).length - (zug?.a === a ? 1 : 0) - flug.filter(q => q.neu && q.a === a).length;
  /** Plätze auf dem Tablett: Scheine und Münzen in ordentlichen Reihen. */
  const ordne = () => { const s = tab.filter(t => t.a !== 'm'), m = tab.filter(t => t.a === 'm'), oben = s.length ? 455 : 520; s.forEach((t, i) => { t.zx = TAB[0] + (i - (s.length - 1) / 2) * Math.min(205, 640 / Math.max(1, s.length - 1 || 1)); t.zy = m.length ? oben - 8 : 520; }); const je = m.length > 8 ? Math.ceil(m.length / 2) : m.length; m.forEach((t, i) => { const r = i / je | 0, n = r ? m.length - je : je; t.zx = TAB[0] + (i % je - (n - 1) / 2) * Math.min(98, 700 / n); t.zy = (s.length ? 565 : 520) + (m.length > 8 ? (r - .5) * 62 : 0); }); kasse.forEach((t, i) => { t.zx = KASSE[0] + (i - (kasse.length - 1) / 2) * (t.a === 'm' ? 56 : 90); t.zy = 815; }); };
  const lege = (a, x, y) => {
    if (gelegt() >= w.preis) { zurueck({ a, x, y }); sage('glocke_tipp'); f.glocke.v = 5; return 'reicht'; } tab.push({ a, x, y }); ordne(); klang[a === 'm' ? 'muenze' : 'papier'](tab.length); streue('stern', x, y, 4, { gross: .5 }); const g = gelegt(); sage(g >= w.preis ? ['zahl_' + g, 'glocke_tipp'] : 'zahl_' + g); if (g >= w.preis) f.glocke.v = 6; return 'gelegt_' + a;
  };
  /** Ein Stück fliegt zurück in den Geldbeutel. neu: zählt im Beutel erst nach der Landung. */
  const zurueck = (t, neu = false, warte = 0) => { flug.push({ a: t.a, x: t.x, y: t.y, t: -warte, neu }); };
  const wechsle = (ab, dazu, satz) => { for (const a in ab) stand.geld[a] -= ab[a]; for (const a in dazu) stand.geld[a] += dazu[a]; speichere(); kasse.length = 0; f.kasse.v = 6; klang.ring(); klang.muenze(3); streue('stern', KASSE[0], KASSE[1] - 140, 12); let i = 0; for (const a in dazu) for (let k = 0; k < dazu[a]; k++) zurueck({ a, x: KASSE[0], y: KASSE[1] - 150 }, true, .25 + i++ * .14); sage(satz); return satz; };
  const inKasse = (a, x, y) => {
    if (a === 'z') { kasse.splice(0).forEach(t => zurueck(t)); return wechsle({ z: 1 }, { f: 2 }, 'wechsel_55'); }
    if (kasse.length && kasse[0].a !== a) kasse.splice(0).forEach(t => zurueck(t)); kasse.push({ a, x, y }); ordne(); f.kasse.v = 3; klang.muenze(kasse.length);
    if (a === 'm') { if (kasse.length === 5) return wechsle({ m: 5 }, { f: 1 }, 'wechsel_5'); sage('zahl_' + kasse.length); } else if (kasse.length === 2) return wechsle({ f: 2 }, { z: 1 }, 'wechsel_10'); else sage('wechsel_frage'); return 'kasse_' + a;
  };
  const tippKasse = () => { f.kasse.v = 4; if (kasse[0]?.a === 'f') return wechsle({ f: 1 }, { m: 5 }, 'wechsel_m'); if (kasse.length) { kasse.splice(0).forEach(t => zurueck(t)); klang.knopf(); return 'kasse_leer'; } klang.klimper(); sage('wechsel_tipp'); return 'kasse'; };
  function laeute() {
    f.glocke.v = 8; klang.ring(); const g = gelegt(); if (g < w.preis) { f.beutel.v = 4; sage('fehlt_' + (w.preis - g)); return 'zuwenig'; }
    const r = g - w.preis; for (const t of tab) stand.geld[t.a]--; const neu = { m: r % 5, f: r / 5 | 0 }; stand.geld.m += neu.m; stand.geld.f += neu.f; kasse.splice(0).forEach(t => zurueck(t)); tab.length = 0; welt.zahle(w.preis); klang.fanfare(); streue('stern', ...TAB, 18, { v: 380 }); streue('herz', ...TAB, 12, { v: 300 });
    let i = 0; for (const a of ['f', 'm']) for (let k = 0; k < neu[a]; k++) zurueck({ a, x: GLOCKE[0] - 60, y: GLOCKE[1] }, true, .4 + i++ * .3); fertig = r ? 3.4 : 1.6; const kauf = w.kauf; (r ? sage(['beutel_zurueck', 'zahl_' + r]) : Promise.resolve()).then(() => { if (!r) return; }); lose = () => { lose = null; kauf(); }; return r ? 'bezahlt_zurueck_' + r : 'bezahlt';
  }
  const maleGeld = (a, x, y, g = 1, dreh = 0) => { if (a === 'm') { const r = GR.m / 2 * g; ctx.save(); ctx.shadowColor = 'rgba(94,56,40,.3)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 5; ctx.drawImage(welt.muenze, x - r, y - r, r * 2, r * 2); ctx.restore(); } else maleMittig('geld_' + WERT[a], x, y, GR[a] * g, dreh); };
  const zahl = (n, x, y, g = 44) => { ctx.save(); ctx.font = `800 ${g}px ui-rounded,"SF Pro Rounded","Arial Rounded MT Bold",system-ui,sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const b = Math.max(g * 1.5, ctx.measureText(n).width + g * .8); papier(x - b / 2, y - g * .72, b, g * 1.44, g * .72); ctx.fillStyle = '#6b4336'; ctx.fillText(n, x, y + 3); ctx.restore(); };
  const o = {
    an: false, get offen() { return auf > .02; }, tab, kasse, get gelegt() { return gelegt(); }, stapel: STAPEL, orte: { tablett: TAB, glocke: GLOCKE, kasse: KASSE, zu: [120, 520] }, get unterwegs() { return flug.length; }, frei: a => frei(a),
    /** neu: { preis, bild(), satz: [..], kauf() } */
    zeige(neu) { w = neu; gleicheAus(); speichere(); this.an = true; fertig = 0; lose = null; tab.length = kasse.length = flug.length = 0; zug = null; auf = Math.max(auf, .03); f.beutel.v = 5; klang.klick(1); welt.leisteWeg(true); const neuling = !stand.gesehen.beutel; stand.gesehen.beutel = 1; sage([...w.satz, 'kostet_' + w.preis, ...(neuling ? ['beutel_auf'] : [])]); },
    schliesse() { if (!this.an) return; this.an = false; tab.length = kasse.length = 0; zug = null; if (lose) lose(); welt.leisteWeg(false); },
    tick(dt) {
      zeit += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 9); for (const k in f) f[k].tick(dt); for (const t of [...tab, ...kasse]) { t.x += (t.zx - t.x) * Math.min(1, dt * 12); t.y += (t.zy - t.y) * Math.min(1, dt * 12); }
      for (let i = flug.length - 1; i >= 0; i--) { flug[i].t += dt / .5; if (flug[i].t >= 1) { f.beutel.v = 2; klang.punkt(i); flug.splice(i, 1); } } if (fertig > 0 && (fertig -= dt) <= 0) this.schliesse();
    },
    male() {
      ctx.save(); ctx.globalAlpha = Math.min(1, auf); ctx.fillStyle = 'rgba(255,240,230,.72)'; ctx.fillRect(-400, 0, B + 800, H); ctx.translate(0, (1 - auf) * 160);
      papier(500, 40, 600, 300, 46); ctx.save(); ctx.translate(655, 190); const l = 250; ctx.save(); ctx.scale(.56, .56); ctx.translate(0, 130); w.bild(zeit); ctx.restore(); ctx.restore();
      zahl(w.preis, 1090, 60, 46); { const teile = teilePreis(w.preis); teile.forEach((a, i) => maleGeld(a, 930, 190 + (i - (teile.length - 1) / 2) * 118, 1.05)); }
      { const la = lage('geld_d_tablett'), s = 940 / la.w; ctx.save(); ctx.translate(TAB[0], TAB[1]); ctx.scale(s, s * 1.22); ctx.translate(-la.x - la.w / 2, -la.y - la.h / 2); male('geld_d_tablett'); ctx.restore(); }
      for (const t of tab) maleGeld(t.a, t.x, t.y); if (tab.length) zahl(gelegt(), 1130, 400, 52);
      { const s = 1.15, p = this.an && !fertig && gelegt() >= w.preis ? 1 + Math.sin(zeit * 7) * .05 : 1; ctx.save(); ctx.translate(GLOCKE[0], GLOCKE[1] + 75); ctx.rotate(f.glocke.w * .12); ctx.scale(s * p, s * p); if (p !== 1) { ctx.fillStyle = 'rgba(255,214,120,.55)'; ctx.beginPath(); ctx.arc(0, -65, 122 + Math.sin(zeit * 7) * 8, 0, 7); ctx.fill(); } male('geld_d_klingel'); ctx.restore(); }
      { ctx.save(); ctx.translate(KASSE[0], KASSE[1]); ctx.scale(1.12 * (1 + f.kasse.w * .05), 1.12 * (1 - f.kasse.w * .05)); male('geld_d_wechselkasse'); ctx.restore(); for (const t of kasse) maleGeld(t.a, t.x, t.y, .8); }
      { const s = 1.62; ctx.save(); ctx.translate(655, 1165); ctx.scale(s * (1 + f.beutel.w * .03), .92 * (1 - f.beutel.w * .04)); male('geld_d_beutel_hinten'); ctx.restore();
        for (const a of ['m', 'f', 'z']) { const n = frei(a), [x, y] = STAPEL[a], z = Math.min(n, a === 'm' ? 10 : 5); for (let i = z - 1; i >= 0; i--) a === 'm' ? maleGeld(a, x + (i % 5 - 2) * 34 * (z > 1), y + 26 - (i / 5 | 0) * 34 + (i % 2) * 8, .95) : maleGeld(a, x + (i % 2 ? 1 : -1) * i * 4, y + 28 - i * 15, 1.05, (i % 2 ? 1 : -1) * .03 * i); }
        ctx.save(); ctx.translate(655, 1190); ctx.scale(s * (1 + f.beutel.w * .03), 1.02 * (1 - f.beutel.w * .04)); male('geld_d_beutel_vorn'); ctx.restore(); for (const a of ['m', 'f', 'z']) if (frei(a) > 0) zahl(frei(a), STAPEL[a][0], 1010, 36); }
      for (const q of flug) if (q.t >= 0) { const e = glatt(Math.min(1, q.t)), [zx, zy] = STAPEL[q.a]; maleGeld(q.a, q.x + (zx - q.x) * e, q.y + (zy - q.y) * e - Math.sin(e * Math.PI) * 110); }
      if (zug) maleGeld(zug.a, zug.x, zug.y - 12, 1.15, .04);
      { const q = f.zu.w; ctx.save(); ctx.translate(120, 520); ctx.scale(q, q); kreis(0, 0, 66); maleKnopf('zu'); ctx.restore(); } ctx.restore();
    },
    ab(x, y) {
      if (fertig) return 'warte'; if (Math.hypot(x - 120, y - 520) < 80) { f.zu.v = -3; klang.knopf(); this.schliesse(); return 'zu'; } if (Math.hypot(x - GLOCKE[0], y - GLOCKE[1]) < 135) return laeute();
      const nimm = (l, r) => { for (let i = l.length - 1; i >= 0; i--) { const t = l[i]; if (Math.abs(x - t.x) < (t.a === 'm' ? 50 : 98) && Math.abs(y - t.y) < 54) { l.splice(i, 1); ordne(); zug = { a: t.a, x, y, sx: x, sy: y, von: r }; klang.stoff(); return r + '_' + t.a; } } return null; };
      const t = nimm(tab, 'tab') || nimm(kasse, 'kasse'); if (t) return t; if (anKasse(x, y)) return tippKasse();
      const a = ARTEN.find(a => frei(a) > 0 && Math.abs(x - STAPEL[a][0]) < (a === 'm' ? 118 : 108) && y > 780 && y < 1060); if (a) { zug = { a, x, y, sx: x, sy: y, von: 'beutel' }; klang[a === 'm' ? 'klick' : 'stoff'](1); return 'nimm_' + a; }
      if (imBeutel(x, y)) { f.beutel.v = 3; klang.klimper(); return 'beutel'; } streue('herz', x, y, 3); return null;
    },
    zieh(x, y) { if (zug) { if (Math.hypot(x - zug.sx, y - zug.sy) > 24) zug.weg = true; zug.x = x; zug.y = y; } },
    los(x, y) {
      if (!zug) return; const z = zug; zug = null; if (!this.an) return;
      if (!z.weg) { if (z.von === 'beutel') lege(z.a, z.x, z.y); else { zurueck(z); klang.wusch(); if (gelegt()) sage('zahl_' + gelegt()); } return; }                     // nur angetippt: Geld wechselt die Seite
      if (imTablett(x, y)) lege(z.a, x, y); else if (anKasse(x, y)) inKasse(z.a, x, y); else { zurueck(z); klang.wusch(); if (z.von === 'tab' && gelegt()) sage('zahl_' + gelegt()); }
    },
    hinweis(nr) { if (gelegt() >= w.preis) return { ort: GLOCKE, satz: 'glocke_tipp' }; if (nr % 2) return { ort: [KASSE[0], 960], satz: 'wechsel_tipp' }; return { ort: STAPEL[ARTEN.find(a => frei(a) > 0) || 'm'], satz: 'beutel_auf' }; },
  };
  return o;
}
/** Preis mit möglichst wenigen Stücken zeigen: 15 = ein Zehner und ein Fünfer. */
export function teilePreis(n) { const r = []; for (const a of ARTEN) while (n >= WERT[a]) { r.push(a); n -= WERT[a]; } return r; }
