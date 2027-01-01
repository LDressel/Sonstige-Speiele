// Zauberwerkstatt: Formen nachmalen, aus Gruseligem wird Schönes. Es gibt kein Falsch, man malt einfach weiter.
import { imRaum, ctx, male, lage, PUNKTE, klang, sage, stand, speichere, spricht } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, klemme, zufall, glatt, gibMuenzen, verdiene, mitFeder } from './effekte.js';
import { FORMEN, VERZAUBERN, STUFEN } from '../daten/formen.js';

const MX = 780, MY = 560, R = 218, ZIEL = [1330, 930];
const mische = a => { a = [...a]; for (let i = a.length - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/** Punkte in gleichen Abständen auf einem Linienzug. */
export function teile(p, n) {
  const l = [0]; for (let i = 1; i < p.length; i++) l.push(l[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const g = l.at(-1), r = []; let k = 1;
  for (let i = 0; i < n; i++) { const s = g * i / (n - 1); while (k < p.length - 1 && l[k] < s) k++; const q = (s - l[k - 1]) / (l[k] - l[k - 1] || 1); r.push([p[k - 1][0] + (p[k][0] - p[k - 1][0]) * q, p[k - 1][1] + (p[k][1] - p[k - 1][1]) * q]); } return r;
}
const nah = (a, b, r) => a.filter(p => b.some(q => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 < r * r)).length / (a.length || 1);
const kastenVon = p => { const x = p.map(q => q[0]), y = p.map(q => q[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y)]; };
/** Großzügig prüfen: direkt auf der Vorlage oder irgendwo in anderer Größe gemalt. */
export function pruefe(striche, vorlage, stufe) {
  const alle = striche.flatMap(s => s.length > 1 ? teile(s, Math.max(8, Math.round(s.length))) : s); if (alle.length < 8) return { ok: false, deck: 0, genau: 0 };
  const messe = p => ({ deck: nah(vorlage, p, stufe.naeh), genau: nah(p, vorlage, stufe.naeh) }); let e = messe(alle);
  const [a, b, c, d] = kastenVon(alle), [x0, y0, x1, y1] = kastenVon(vorlage); if (Math.max(c - a, d - b) > 150) { const sx = (x1 - x0) / Math.max(60, c - a), sy = (y1 - y0) / Math.max(60, d - b); const f = messe(alle.map(([x, y]) => [x0 + (x - a) * sx, y0 + (y - b) * sy])); if (sx > .7 && sy > .7 && sx < 1.6 && sy < 1.6 && Math.min(f.deck, f.genau) > Math.min(e.deck, e.genau)) e = f; }
  return { ...e, ok: e.deck >= stufe.deck && e.genau >= stufe.genau };
}
export function baueZauber(welt) {
  const P = PUNKTE.zauber_punkte, pre = 'zauber_d_', h = welt.helena, stufeNr = STUFEN.reduce((n, s, i) => stand.zauber >= s.ab ? i : n, 0), S = STUFEN[stufeNr];
  const wesen = mische(VERZAUBERN), formen = mische(Object.keys(FORMEN)); if (!stufeNr) formen.sort((a, b) => ['kreis', 'zickzack', 'herz', 'spirale', 'stern'].indexOf(a) - ['kreis', 'zickzack', 'herz', 'spirale', 'stern'].indexOf(b));
  const folge = wesen.map((w, i) => ({ w, f: i >= 5 - S.doppelt ? [formen[i], formen[(i + 2) % 5]] : [formen[i]] })), fertige = [];
  let zeit = 0, nr = -1, teilNr = 0, phase = 'gruss', t = 0, vorlage = [], striche = [], strich = null, hilfe = 0, versuche = 0, tafel = 0, zeiger = 0, spitze = [380, 640], stab = new Feder(0, 90, 9); const hops = new Feder(0, 200, 7), extra = {};
  const setze = f => { vorlage = teile(FORMEN[f].map(([x, y]) => [MX + x * R, MY + y * R]), 72); striche = []; strich = null; daneben = 0; weg = null; hilfe = stufeNr === 2 ? 0 : 1; versuche = 0; phase = 'malen'; t = 0; zeiger = 0; sage('zauber_' + f); };
  const naechstes = () => { nr++; teilNr = 0; if (nr >= folge.length) return ende(); phase = 'auftritt'; t = 0; klang.huepf(.7); };
  const ende = () => { phase = 'ende'; t = 0; stand.zauber++; speichere(); klang.fanfare(); const n = Math.min(6, 3 + stufeNr + (stand.zauber % 2 ? 0 : 1)); verdiene(n); h.froh = 9; sage('zauber_ende').then(() => { if (welt.szene !== sz) return; gibMuenzen(n, 800, 520); imRaum(() => { if (welt.szene === sz) { sage('zauber_wieder'); phase = 'nochmal'; } }, n * 1100 + 1800); }); }; let zuruck;
  function verwandle() {
    phase = 'zauber'; t = 0; klang.zauber(); h.froh = 3; stab.v = 9; h.huepf(430); for (let i = 0; i < 22; i++) { const p = vorlage[Math.floor(i / 22 * 72)]; streue('stern', p[0], p[1], 1, { v: 60, hoch: 40 }); }
  }
  function geschafft() { teilNr++; if (teilNr < folge[nr].f.length) { klang.zauber(); streue('stern', MX, MY, 14, { v: 330 }); hops.v = 3; phase = 'pause'; t = 0; sage('zauber_nochmal'); } else verwandle(); }
  const mass = () => ({ ...S, naeh: S.naeh * (1 + .12 * Math.min(3, Math.floor(daneben / 3))) });   // wer es oft versucht, bekommt etwas mehr Spielraum
  const fehlt = () => vorlage.filter(p => !striche.some(s => s.some(q => Math.hypot(p[0] - q[0], p[1] - q[1]) < 45))); let daneben = 0, weg = null;
  const pruf = nurKlar => { const e = pruefe(strich ? [...striche, strich] : striche, vorlage, mass()); if (e.ok && (!nurKlar || e.deck > .985)) { striche = strich ? [...striche, strich] : striche; strich = null; geschafft(); return true; } return false; };
  const wesenBild = (n, i, x, y, s, st = 0) => { const l = lage(`${pre}${n}_${i}`); ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + st * .5), s * (1 - st)); male(`${pre}${n}_${i}`); ctx.restore(); return l; };
  const dinge = { mond: ['wackel', 'glitzer', 'stern'], stern: ['wackel', 'zauber', 'stern'], pilz: ['wackel', 'huepf', 'punkt'] }; for (const n in dinge) extra[n] = new Feder(0, 150, 6);
  const sz = {
    name: 'zauber', eigen: true, get mittendrin() { return phase !== 'nochmal'; }, get phase() { return phase; }, get vorlage() { return vorlage; }, get folge() { return folge; }, stufeNr,
    betritt() { Object.assign(h, { x: 270, y: 985, ziel: null, sicht: 'vorn', dreh: 1 }); sage('zauber_start').then(() => { if (welt.szene === sz && nr < 0) naechstes(); }); imRaum(() => { if (welt.szene === sz && nr < 0) naechstes(); }, 7000); },
    verlasse() {},
    tick(dt) {
      zeit += dt; t += dt; stab.tick(dt); hops.tick(dt); for (const n in extra) extra[n].tick(dt); const malen = phase === 'malen'; tafel += ((malen || phase === 'pause' ? 1 : 0) - tafel) * Math.min(1, dt * 8); if (malen) zeiger += dt * .32;
      if (phase === 'auftritt' && t > 1) setze(folge[nr].f[0]); if (phase === 'pause' && t > 1.7) setze(folge[nr].f[teilNr]);
      if (phase === 'zauber') { if (t < .9) { const p = t / .9; steige('stern', MX + (ZIEL[0] - MX) * p + zufall(-20, 20), MY + (ZIEL[1] - 200 - MY) * p - Math.sin(p * 3.14) * 130); } else if (!sz.neu) { sz.neu = true; hops.v = 4; klang.fanfare(); streue('stern', ZIEL[0], ZIEL[1] - 170, 18, { v: 380 }); streue('herz', ZIEL[0], ZIEL[1] - 170, 7, { v: 260 }); sage('zauber_' + folge[nr].w); } if (t > 4.2) { sz.neu = false; fertige.push(folge[nr].w); naechstes(); } }
      if (weg && (weg.t -= dt) <= 0) weg = null;
      if (malen && !strich && striche.length && Math.random() < dt * 14) { const f = fehlt(); if (f.length) steige('stern', ...f[Math.floor(Math.random() * f.length)]); }
    },
    male(dt) {
      male('zauber_himmel'); for (const n of ['mond', 'stern']) { const l = lage(pre + n); mitFeder(l.x + l.w / 2, l.y + l.h / 2, 0, extra[n].w * .2 + Math.sin(zeit * .8 + l.x) * .05, () => male(pre + n)); } male('zauber_wiese');
      fertige.forEach((w, i) => { const x = 545 + i * 205, y = 748 - Math.abs(i - 2) * -8, s = .34; schatten(x, y, 70, .3); wesenBild(w, 1, x, y - Math.abs(Math.sin(zeit * 2 + i)) * 5, s, phase === 'ende' ? Math.sin(zeit * 9 + i) * .05 : 0); });
      { const l = lage(pre + 'pilz'); mitFeder(l.x + l.w / 2, l.y + l.h, extra.pilz.w * .1, 0, () => male(pre + 'pilz')); }
      if (nr >= 0 && nr < folge.length) { const w = folge[nr].w, ein = phase === 'auftritt' ? glatt(Math.min(1, t)) : 1, weg = phase === 'zauber' && t > 3.7 ? glatt((t - 3.7) / .5) : 0, neu = phase === 'zauber' && sz.neu ? 1 : 0, zit = phase === 'zauber' && !neu ? Math.sin(zeit * 50) * 5 : 0; const x = ZIEL[0] + (1 - ein) * 500 + zit, y = ZIEL[1] - Math.abs(Math.sin(zeit * (neu ? 5 : 2))) * (neu ? 16 : 7), s = .8 * (1 - weg * .55); schatten(ZIEL[0] + (1 - ein) * 500, ZIEL[1], 170 * s, .4); wesenBild(w, neu, x, y - weg * 160, s, hops.w * .12); }
      h.male(); maleStab();
      if (tafel > .02) maleTafel(); maleTeilchen(dt);
      if (phase === 'nochmal') { const s = 1.5 + Math.sin(zeit * 3) * .06; ctx.save(); ctx.fillStyle = '#fff8ee'; ctx.shadowColor = 'rgba(94,56,40,.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8; ctx.beginPath(); ctx.arc(800, 520, 170, 0, 7); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.strokeStyle = '#e3b3a8'; ctx.lineWidth = 4; ctx.setLineDash([14, 9]); ctx.beginPath(); ctx.arc(800, 520, 156, 0, 7); ctx.stroke(); ctx.translate(800, 520); ctx.rotate(.4); { const l = lage(pre + 'stab'), g = 215 / Math.max(l.w, l.h) * s / 1.5; ctx.scale(g, g); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); } male(pre + 'stab'); ctx.restore(); if (Math.random() < dt * 4) steige('stern', 800 + zufall(-90, 90), 540); }
    },
    ab(x, y) {
      if (phase === 'nochmal') { if (Math.hypot(x - 800, y - 520) < 200) { klang.zauber(); welt.oeffne('zauber'); return 'nochmal'; } }
      if (phase === 'malen' && (Math.hypot(x - MX, y - MY) < 330)) { strich = [[x, y]]; t = 0; return 'malen'; }
      if (h.trifft(x, y)) return welt.tippHelena(); if (nr >= 0 && nr < 5 && Math.abs(x - ZIEL[0]) < 190 && y > ZIEL[1] - 380 && y < ZIEL[1] + 20) { hops.v = 3; klang.quietsch(); streue('punkt', ZIEL[0], ZIEL[1] - 200, 6); return 'wesen'; }
      for (let i = 0; i < fertige.length; i++) if (Math.hypot(x - 545 - i * 205, y - 690) < 75 && tafel < .5) { klang.kichern(); streue('herz', 545 + i * 205, 650, 5); return fertige[i]; }
      for (const n in dinge) { const l = lage(pre + n); if (x > l.x - 15 && x < l.x + l.w + 15 && y > l.y - 15 && y < l.y + l.h + 15) { extra[n].v = 2.4; klang[dinge[n][1]](); streue(dinge[n][2], l.x + l.w / 2, l.y + l.h / 2, 7); return n; } }
      klang.glitzer(); streue('stern', x, y, 4, { gross: .5 }); return null;
    },
    zieh(x, y) {
      if (!strich) return; const [a, b] = strich.at(-1), d = Math.hypot(x - a, y - b); if (d < 7) return; const n = Math.ceil(d / 14); for (let i = 1; i <= n; i++) strich.push([a + (x - a) * i / n, b + (y - b) * i / n]);
      if (Math.random() < .3) steige('stern', x, y); if (strich.length % 12 < n) klang.punkt(Math.floor(strich.length / 12)); pruf(true);
    },
    los() {
      if (!strich) return; const neu = strich; strich = null; t = 0; if (neu.length < 6) return; striche.push(neu); if (pruf(false)) return;
      versuche++; if (pruefe([neu], vorlage, mass()).genau < S.genau) {                 // daneben gemalt: dieser Strich verschwindet, gute Striche bleiben
        striche.pop(); weg = { q: neu, t: .6 }; daneben++; hilfe = 1; zeiger = 0; klang.huepf(.7); sage(daneben % 3 === 2 ? 'zauber_hilfe' : 'zauber_neu');
      } else sage(versuche % 2 ? 'zauber_fast' : 'zauber_weiter', true);                   // richtig, aber noch nicht fertig: die fehlenden Stellen glitzern
    },
    hinweis() { hilfe = 1; zeiger = 0; const p = vorlage[0] || [MX, MY]; return { ort: phase === 'nochmal' ? [800, 520] : p, satz: phase === 'nochmal' ? 'zauber_wieder' : phase === 'malen' ? 'zauber_hilfe' : null }; },
  };
  const linie = (p, w, f, strichelt) => { if (p.length < 2) return; ctx.lineWidth = w; ctx.strokeStyle = f; ctx.setLineDash(strichelt || []); ctx.beginPath(); p.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke(); };
  function maleTafel() {
    ctx.save(); ctx.globalAlpha = Math.min(1, tafel * 1.2); const l = lage(pre + 'tafel'), s = 660 / l.w * (.8 + .2 * tafel); ctx.translate(MX, MY); ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y - l.h / 2); ctx.shadowColor = 'rgba(70,40,80,.35)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12; male(pre + 'tafel'); ctx.restore();
    ctx.save(); ctx.globalAlpha = tafel; ctx.lineCap = ctx.lineJoin = 'round';
    if (phase === 'malen') {
      const stark = Math.max(S.spur, hilfe * (stufeNr === 2 && !versuche ? .3 : .8)); ctx.globalAlpha = tafel * stark; linie(vorlage, 40, '#f6d9d6'); linie(vorlage, 9, '#d9808e', [2, 24]); ctx.globalAlpha = tafel;
      const [sx, sy] = vorlage[0]; if (!striche.length && !strich) { const p = zeiger % 1.35; if (p < 1) { const [x, y] = vorlage[Math.floor(p * 71)]; maleSpitze(x, y); if (Math.random() < .5) steige('stern', x, y); } else maleSpitze(sx, sy); }
    }
    if (weg) { ctx.globalAlpha = tafel * weg.t / .6; linie(weg.q, 26, '#d9b3c4'); ctx.globalAlpha = tafel; }
    for (const q of [...striche, strich || []]) { linie(q, 30, 'rgba(120,80,30,.25)'); linie(q, 26, '#eeb73f'); linie(q, 12, '#ffdf83'); linie(q, 3, 'rgba(255,255,255,.65)', [3, 11]); } ctx.setLineDash([]); if (strich) maleSpitze(...strich.at(-1)); ctx.restore();
  }
  function maleSpitze(x, y) { ctx.save(); ctx.translate(x, y); ctx.rotate(-.5 + Math.sin(zeit * 6) * .06); ctx.scale(.62, .62); ctx.translate(0, 18); male(pre + 'stab'); ctx.restore(); }
  function maleStab() { const m = h.mass, x = h.x + 122 * m, y = h.y - h.hoehe * m - 205 * m; ctx.save(); ctx.translate(x, y); ctx.rotate(.35 + stab.w * .16 + Math.sin(zeit * 2) * .04); ctx.scale(.62, .62); ctx.translate(0, -90); male(pre + 'stab'); ctx.restore(); }
  return sz;
}
