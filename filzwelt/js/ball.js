// Ball am Strand: schmücken, anziehen, Musik wählen, tanzen, Blütenregen. Es gibt kein Falsch, jede Berührung ist ein Tanzschritt.
import { imRaum, ctx, aufLeinwand, male, lage, klang, sage, stand, speichere, B, H } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, mitFeder, klemme, zufall, glatt, verdiene, gibMuenzen, muenzenUnterwegs } from './effekte.js';
import { kreis, papier, maleStueck } from './ankleide.js';
import { malePuppe, maleWellen } from './boot.js';
import { spieleStueck } from './musik.js';
import { STELLEN, PFOSTEN, TANZPLATZ, PLATZ, TIPPSCHRITTE, DAUER, BLUETEN, TIERPLATZ, ballLohn } from '../daten/ball.js';

const pre = 'ball_d_', ARTEN = Object.keys(STELLEN), FACH = { girlande: [330, 1100], laterne: [690, 1100], fackel: [990, 1100] }, WEITER = [1330, 1098], SCHILD = [92, 1003], MOND = [1130, 118], G = .68, MUSIK = [['ukulele', 440], ['trommel', 800], ['mond', 1160]], MUSIKY = 560, MUSIKR = 142;
const RUHE = 'ruhe', MITTE = { girlande: 60, laterne: 82, fackel: -110 };
let SCHEIN = null;
/** Weicher Lichtschein, einmal vorgezeichnet: viel schneller als jedes Mal ein neuer Verlauf. */
const schein = () => SCHEIN ||= aufLeinwand(128, 128, () => { const q = ctx.createRadialGradient(64, 64, 0, 64, 64, 64); q.addColorStop(0, 'rgba(255,195,105,1)'); q.addColorStop(.35, 'rgba(255,182,96,.4)'); q.addColorStop(1, 'rgba(255,170,90,0)'); ctx.fillStyle = q; ctx.fillRect(0, 0, 128, 128); });
export function baueBall(welt) {
  const b = stand.ball ||= { tanz: 0 }; for (const a of ARTEN) b[a] = STELLEN[a].map((_, i) => b[a]?.[i] ? 1 : 0); const voll = a => b[a].every(Boolean), zahl = () => ARTEN.reduce((n, a) => n + b[a].filter(Boolean).length, 0), summe = ARTEN.reduce((n, a) => n + STELLEN[a].length, 0);
  const leute = ['lewin', 'helena', 'lotte'].map((w, i) => ({ wer: w, i, p: welt.puppen.find(p => p.wer === w), x: PLATZ[w][0], y: PLATZ[w][1], dx: new Feder(0, 60, 11), art: RUHE, t: 0, dreh: 0 }));
  const tiere = [...stand.katzen.slice(-12).map((k, i) => ({ n: 'ganz_' + k, g: 150, o: TIERPLATZ.katze[i % 12] })), ...stand.frei.map((k, i) => ({ n: 'ganz_' + k, g: 215, o: TIERPLATZ.einhorn[i % 12] }))].map((t, i) => ({ ...t, x: t.o[0], y: t.o[1], f: new Feder(0, 160, 7), i }));
  const gaeste = [{ n: 'krone_d_papagei', x: 577, y: 210, g: .6, f: new Feder(0, 160, 7), i: 1 }, { n: 'krone_d_krebs', x: 330, y: 1088, g: .95, f: new Feder(0, 160, 7), i: 2 }, { n: 'krone_d_kroete', x: 1262, y: 1092, g: .95, f: new Feder(0, 160, 7), i: 3 }];
  const f = {}, feder = k => f[k] ||= new Feder(0, 160, 7); let zeit = 0, phase = 'schmuck', t = 0, regal = 0, dunkel = .3, zug = null, musik = null, pfad = null, nr = 0, schritte = 0, lohn = 0, geklatscht = 0, weiter = 0; const arten = new Set(), blueten = [], regen = [];
  const schlag = () => musik ? musik.schlag : zeit * 1.1, imTakt = v => Math.sin(schlag() * Math.PI + v), wechsle = p => { phase = p; t = 0; };
  const leiste = () => welt.leisteWeg(phase !== 'wahl');
  function schmuckfertig() { klang.fanfare(); wechsle('anziehen'); leiste(); welt.oeffne('anziehen'); sage('ball_anziehen'); }
  function waehle(nochmal) { musik?.stopp(); musik = null; for (const l of leute) { l.p.tanz = null; l.art = RUHE; l.dreh = 0; l.dx.ziel = 0; } blueten.length = 0; wechsle('wahl'); leiste(); sage(nochmal ? 'ball_nochmal' : 'ball_musik'); }
  function starte(n) { musik?.stopp(); musik = spieleStueck(n); arten.clear(); schritte = 0; lohn = 0; wechsle('tanz'); leiste(); blueten.length = 0; for (let i = 0; i < 3; i++) neueBluete(); sage(['musik_' + n, 'ball_tanz']); }
  function neueBluete() { const frei = BLUETEN.filter(o => blueten.every(q => q.o !== o)), o = frei[Math.random() * frei.length | 0]; blueten.push({ o, x: o[0], y: o[1], t: 0, an: 0 }); }
  /** Alle drei machen denselben Schritt, kurz nacheinander. */
  function tanze(art) {
    schritte++; arten.add(art); for (const l of leute) imRaum(() => { if (phase !== 'tanz' && phase !== 'finale') return; l.art = art; l.t = 0; l.p.froh = 2.5; if (art === 'sprung') l.p.huepf(560); if (art === 'welle') l.p.huepf(420); if (art === 'dreh') l.p.huepf(260); if (art === 'links' || art === 'rechts') l.dx.ziel = klemme(l.dx.ziel + (art === 'links' ? -125 : 125), -125, 125); }, l.i * 70);
    if (art === 'klatsch') geklatscht = 3; else if (art === 'dreh') klang.wusch(); else if (art === 'sprung' || art === 'welle') klang.huepf(1.1); else if (art === 'huefte') klang.rassel(); else klang.stoff(); for (const q of [...tiere, ...gaeste]) if (Math.random() < .5) q.f.v = zufall(2, 4); return art;
  }
  function beruehre(x, y) { const q = blueten.find(q => !q.an && Math.hypot(x - q.x, (y - q.y) * 1.3) < 120); if (q) { q.an = .001; klang.punkt(nr); klang.punkt(nr + 2); streue(pre + 'petale_' + nr % 3, q.x, q.y - 20, 12, { v: 330, hoch: 260, g: 420, gross: .7 }); streue('stern', q.x, q.y - 30, 7); return true; } streue(pre + 'petale_' + nr % 3, x, y, 4, { v: 200, hoch: 160, g: 360, gross: .5 }); return false; }
  function finale() { wechsle('finale'); lohn = ballLohn(arten.size); b.tanz = (b.tanz || 0) + 1; verdiene(lohn); welt.getan('tanzen'); klang.fanfare(); for (const l of leute) { l.art = 'dreh'; l.t = 0; l.dx.ziel = 0; l.p.froh = 9; } for (const q of blueten) q.an ||= .001; for (let i = 0; i < 90; i++) regen.push({ x: zufall(-180, 1780), y: zufall(-1500, -30), v: zufall(210, 330), w: zufall(0, 6), d: zufall(-2, 2), n: i % 3, s: zufall(.6, 1.1) }); sage('ball_ende').then(() => { if (welt.szene === sz) gibMuenzen(lohn, 800, 400); }); }
  const naechste = (a, x, y) => STELLEN[a].map((o, i) => [i, Math.hypot(o[0] - x, o[1] + MITTE[a] - y)]).filter(([i]) => !b[a][i]).sort((p, q) => p[1] - q[1])[0]?.[0];
  function haenge(a, i) { b[a][i] = 1; const [x, y] = STELLEN[a][i]; feder(a + i).v = 6; klang.plopp(); klang.glitzer(); streue('stern', x, y + MITTE[a], 9); speichere(); if (zahl() === summe) sage('ball_voll'); else if (zahl() >= 3 && !weiter) { weiter = 1; sage('ball_weiter'); } if (zahl() >= 3) feder('weiter').v = 4; }
  const sz = {
    name: 'ball', eigen: true, get mittendrin() { return phase === 'tanz' || phase === 'finale'; }, leute, blueten, arten, orte: { FACH, WEITER, SCHILD, MUSIK, MUSIKY, STELLEN }, get phase() { return phase; }, get musik() { return musik; }, get lohn() { return lohn; }, get schritte() { return schritte; }, get zahl() { return zahl(); }, tiere,
    betritt() { stand.gesehen.ball = 1; leiste(); if (zahl() >= 3) { weiter = 1; feder('weiter').v = 4; } sage(zahl() === summe ? 'ball_voll' : zahl() >= 3 ? 'ball_weiter' : 'ball_hallo'); },
    verlasse() { musik?.stopp(); musik = null; for (const l of leute) l.p.tanz = null; welt.leisteWeg(false); speichere(); },
    tick(dt) {
      zeit += dt; t += dt; for (const k in f) f[k].tick(dt); for (const q of [...tiere, ...gaeste]) q.f.tick(dt); regal += ((phase === 'schmuck' ? 1 : 0) - regal) * Math.min(1, dt * 8); dunkel += klemme((phase === 'schmuck' || phase === 'anziehen' ? .35 : 1) - dunkel, -dt * .4, dt * .4); musik?.tick(dt);
      const zieht = welt.anziehen.offen; if (phase === 'anziehen' && t > .5 && !welt.anziehen.an && !zieht) waehle();
      for (const l of leute) {
        l.t += dt; if (l.p !== welt.helena && !zieht) l.p.tick(dt); l.dx.tick(dt); if (l.art !== RUHE && l.t > DAUER[l.art] && phase === 'tanz') { l.art = RUHE; l.dx.ziel = 0; }
        const tanzt = phase === 'tanz' || phase === 'finale'; l.p.tanz = tanzt && !zieht ? { art: l.art, s: imTakt(l.art === RUHE ? l.i * .4 : 0) } : null; l.dreh = l.art === 'dreh' ? (phase === 'finale' ? Math.min(1, t / 3.4) * 3 : glatt(Math.min(1, l.t / 1.2))) : 0;
      }
      if (geklatscht && musik && Math.floor(musik.schlag) !== Math.floor(musik.schlag - dt * 2)) { geklatscht--; klang.klopf(); }
      if (phase === 'tanz') { for (let i = blueten.length - 1; i >= 0; i--) { const q = blueten[i]; q.t += dt; if (q.an && (q.an += dt) > .7) { blueten.splice(i, 1); neueBluete(); } } if (Math.random() < dt * 1.6) steige('note', zufall(300, 1300), zufall(420, 560)); if (musik.zeit >= musik.dauer + .3) finale(); }
      if (phase === 'finale') { for (const p of regen) { p.y += p.v * dt; p.x += Math.sin(zeit * 1.6 + p.w) * 40 * dt; p.w += p.d * dt; } if (t > 3.5) for (const l of leute) if (l.art === 'dreh') { l.art = 'welle'; l.t = 0; } if (t > 8 && !muenzenUnterwegs()) { regen.length = 0; waehle(true); } }
    },
    male(dt) {
      maleWellen(zeit, () => {}); male('camp_sand'); const tanzt = phase === 'tanz' || phase === 'finale', stark = tanzt ? 1 : .35;
      const bild = (n, x, y, g, stauch = 0, dreh = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(g, g); mitFeder(0, 0, stauch, dreh, () => male(n)); ctx.restore(); };
      { const [x, y, g] = TANZPLATZ; bild(pre + 'platz', x, y, g); }
      ctx.strokeStyle = '#a9804a'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-300, 190); ctx.quadraticCurveTo(-90, 262, PFOSTEN[0], 228); for (let i = 1; i < 4; i++) ctx.quadraticCurveTo((PFOSTEN[i - 1] + PFOSTEN[i]) / 2, 292, PFOSTEN[i], 228); ctx.quadraticCurveTo(1690, 262, 1900, 190); ctx.stroke();
      for (const x of PFOSTEN) { schatten(x, 700, 50, .3); bild(pre + 'pfosten', x, 700, .8); }
      const l = []; for (const a of ARTEN) STELLEN[a].forEach(([x, y], i) => { const da = b[a][i], w = feder(a + i).w, k = a + '_' + (dunkel > .5 ? 1 : 0); l.push([a === 'fackel' ? y : a === 'laterne' ? 2 : 1, () => { if (!da) { if (phase === 'schmuck') maleStelle(a, x, y, i); return; } if (a === 'girlande') bild(pre + 'girlande', x, y, .98, w * .06, w * .02 + Math.sin(zeit * 1.1 + i) * .008); if (a === 'laterne') bild(pre + k, x, y - 4, .78, 0, w * .08 + Math.sin(zeit * 1.4 + i * 2) * .035 * (1 + stark)); if (a === 'fackel') { schatten(x, y, 55, .3); bild(pre + 'fackel', x, y, .86, w * .05, w * .02); flamme(x, y - 252, i); } }]); });
      for (const q of tiere) l.push([q.y, () => { const s = Math.abs(imTakt(q.i * .7)) * stark, c = lage(q.n), g = q.g / Math.max(c.w, c.h); schatten(q.x, q.y, q.g * .4, .28); ctx.save(); ctx.translate(q.x, q.y - s * 15 - Math.max(0, q.f.w) * 18); ctx.scale(q.x < 800 && q.g > 180 ? -g : g, g); ctx.rotate(imTakt(q.i) * .045 * stark); ctx.scale(1 + q.f.w * .03, 1 - q.f.w * .04); ctx.translate(-c.x - c.w / 2, -c.y - c.h); male(q.n); ctx.restore(); }]);
      for (const q of gaeste) l.push([q.i === 1 ? 3 : q.y, () => { const s = Math.abs(imTakt(q.i)) * stark; if (q.i > 1) schatten(q.x, q.y, 85, .28); bild(q.i === 1 ? q.n + '_' + (tanzt && imTakt(0) > .2 || q.f.w > .3 ? 1 : 0) : q.n, q.x, q.y - s * 13 - Math.max(0, q.f.w) * 20, q.g, q.f.w * .05 + s * .03, imTakt(q.i * .5) * .06 * stark); }]);
      l.push([SCHILD[1], () => { bild('krone_d_schild', ...SCHILD, 1, 0, feder('schild').w * .05); }]);
      for (const q of leute) l.push([q.y, () => { const s = tanzt ? Math.abs(imTakt(0)) * 10 : 0, x = q.x + q.dx.w, c = Math.cos(q.dreh * Math.PI * 2); if (welt.anziehen.offen && welt.anziehen.wer === q.wer) return; ctx.save(); ctx.translate(x, q.y - s); ctx.scale(Math.sign(c || 1) * Math.max(.14, Math.abs(c)), 1); malePuppe(q.p, 0, 0, G); ctx.restore(); }]);
      l.sort((a, c) => a[0] - c[0]); const boden = l.findIndex(e => e[0] > 790), maleBlueten = () => { for (const q of blueten) { const a = Math.min(1, q.t * 3), p = 1 + Math.sin(zeit * 5 + q.x) * .06, aus = q.an ? 1 - q.an / .7 : 1; ctx.save(); ctx.globalAlpha = Math.max(0, aus) * a; ctx.translate(q.x, q.y); ctx.drawImage(schein(), -165, -70, 330, 140); const g = .82 * p * (q.an ? 1 + q.an * 1.2 : a); ctx.scale(g, g); male(pre + 'bluete_1'); ctx.restore(); } };
      l.forEach((e, i) => { if (i === boden) maleBlueten(); e[1](); });
      ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .3 + dunkel * .5; const v = ctx.createLinearGradient(0, 0, 0, H); v.addColorStop(0, '#a58fc4'); v.addColorStop(.42, '#f3b59c'); v.addColorStop(1, '#d9a9b8'); ctx.fillStyle = v; ctx.fillRect(-400, 0, B + 800, H); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 1;
      const licht = (x, y, r, a) => { ctx.globalAlpha = Math.min(1, a); ctx.drawImage(schein(), x - r, y - r, r * 2, r * 2); };
      STELLEN.laterne.forEach(([x, y], i) => b.laterne[i] && licht(x, y + 80, 230, .42 * dunkel)); STELLEN.fackel.forEach(([x, y], i) => b.fackel[i] && licht(x, y - 290, 250 + Math.sin(zeit * 9 + i) * 10, .5 * dunkel)); for (const q of blueten) if (!q.an) licht(q.x, q.y, 135 + Math.sin(zeit * 5 + q.x) * 12, .36 * Math.min(1, q.t * 3)); if (tanzt) licht(800, 800, 620, .16 + Math.abs(imTakt(0)) * .05); ctx.restore();
      maleMittig(pre + 'mond', MOND[0], MOND[1], 150, Math.sin(zeit * .6) * .05); if (phase === 'finale') for (const p of regen) if (p.y > -40 && p.y < 1240) { ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.w); ctx.scale(p.s, p.s); male(pre + 'petale_' + p.n); ctx.restore(); }
      maleTeilchen(dt); if (regal > .02) maleRegal(); if (phase === 'schmuck' && zahl() >= 3) knopf(...WEITER, 82, 'weiter', () => maleStueck('kleid_muschel', 0, 0, 114));
      if (phase === 'wahl') { ctx.save(); ctx.globalAlpha = Math.min(1, t * 3); MUSIK.forEach(([n, x], i) => knopf(x, MUSIKY, MUSIKR, 'm_' + n, () => { ctx.rotate(Math.sin(zeit * 2.5 + i) * .05); maleMittig(pre + n, 0, 0, 205); })); ctx.restore(); }
      if (zug?.los) maleArt(zug.a, zug.x, zug.y, 1.05);
    },
    ab(x, y) {
      if (phase === 'finale') { beruehre(x, y); nr++; for (const l of leute) l.p.froh = 4; return 'jubel'; }
      if (phase === 'tanz') { const an = beruehre(x, y); nr++; pfad = { x0: x, y0: y, x, y, w: null, summe: 0, weit: 0, an, getan: false }; return an ? 'bluete' : 'tanz'; }
      if (Math.hypot(x - SCHILD[0], y - SCHILD[1] + 130) < 105) { feder('schild').v = 4; klang.knopf(); welt.oeffne('kroneninsel'); return 'schild'; }
      if (phase === 'wahl') { const m = MUSIK.find(([, a]) => Math.hypot(x - a, y - MUSIKY) < MUSIKR + 12); if (m) { feder('m_' + m[0]).v = -4; klang.knopf(); starte(m[0]); return 'musik_' + m[0]; } }
      if (phase === 'schmuck') {
        if (zahl() >= 3 && Math.hypot(x - WEITER[0], y - WEITER[1]) < 100) { feder('weiter').v = -4; schmuckfertig(); return 'weiter'; }
        if (y > 1012) { const a = ARTEN.find(a => Math.abs(x - FACH[a][0]) < (a === 'girlande' ? 205 : 140)); if (!a) return 'regal'; if (voll(a)) { klang.fluester(); feder('r_' + a).v = 3; return 'voll_' + a; } zug = { a, neu: true, x, y, sx: x, sy: y }; klang.stoff(); return 'nimm_' + a; }
        for (const a of ARTEN) { const i = STELLEN[a].findIndex(([p, q], i) => b[a][i] && Math.abs(x - p) < (a === 'girlande' ? 225 : 75) && y > q + (a === 'fackel' ? -330 : a === 'laterne' ? 0 : -25) && y < q + (a === 'fackel' ? 15 : a === 'laterne' ? 170 : 85)); if (i >= 0) { zug = { a, i, x, y, sx: x, sy: y }; return a; } }
      }
      const l = leute.find(l => Math.abs(x - l.x) < 90 && y > l.y - 350 && y < l.y + 10); if (l) { l.p.huepf(480); l.p.froh = 2; klang.kichern(); streue('herz', l.x, l.y - 270, 5); return l.wer; }
      const q = gaeste.find(q => Math.abs(x - q.x) < 90 && y > q.y - 130 && y < q.y + 20) || tiere.find(q => Math.abs(x - q.x) < q.g * .5 && y > q.y - q.g && y < q.y + 10); if (q) { q.f.v = 5; q.n.includes('papagei') ? klang.vogel() : q.g > 180 ? klang.wiehern() : q.g > 100 ? klang.miau() : klang.quietsch(); return q.n; }
      klang.glitzer(); streue('punkt', x, y, 4); return null;
    },
    zieh(x, y) {
      if (zug) { if (!zug.los) { if (Math.hypot(x - zug.sx, y - zug.sy) < 22) return; zug.los = true; if (!zug.neu) { b[zug.a][zug.i] = 0; klang.stoff(); } } zug.x = x; zug.y = y; return; }
      const p = pfad; if (!p || phase !== 'tanz') return; const dx = x - p.x, dy = y - p.y, d = Math.hypot(dx, dy); if (d < 20) return; const w = Math.atan2(dy, dx); if (p.w !== null) { let q = w - p.w; q = Math.atan2(Math.sin(q), Math.cos(q)); p.summe += q; } p.w = w; p.x = x; p.y = y; p.weit += d; if (Math.random() < .5) steige('stern', x, y);
      if (Math.abs(p.summe) > 5) { tanze('dreh'); p.summe = 0; p.getan = true; p.x0 = x; p.y0 = y; }
    },
    los(x, y) {
      if (zug) { const z = zug; zug = null; if (z.neu && !z.los) { const i = naechste(z.a, ...FACH[z.a]); if (i !== undefined) haenge(z.a, i); return; } if (!z.los) { feder(z.a + z.i).v = 5; if (z.a === 'fackel') klang.feuer(); else klang.klimper(); streue('stern', x, y, 5); return; } if (z.y > 1012) { klang.wusch(); speichere(); return; } const i = naechste(z.a, z.x, z.y); if (i !== undefined) haenge(z.a, i); return; }
      const p = pfad; pfad = null; if (!p || phase !== 'tanz' || p.getan) return; const dx = x - p.x0, dy = y - p.y0, d = Math.hypot(dx, dy); if (Math.abs(p.summe) > 3.4) { tanze('dreh'); return; } if (d < 45) { tanze(TIPPSCHRITTE[schritte % 3]); return; } tanze(Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'links' : 'rechts') : dy < 0 ? 'welle' : 'knicks');
    },
    hinweis(n) {
      if (phase === 'schmuck') { if (zahl() >= 3 && n % 2 === 0 || zahl() === summe) return { ort: WEITER, satz: zahl() === summe ? 'ball_voll' : 'ball_weiter' }; const a = ARTEN.filter(a => !voll(a))[n % Math.max(1, ARTEN.filter(a => !voll(a)).length)]; return { ort: FACH[a], satz: 'ball_schmuck' }; }
      if (phase === 'wahl') return n % 3 === 2 ? { ort: [SCHILD[0], SCHILD[1] - 130], satz: 'ball_schild' } : { ort: [MUSIK[n % 3][1], MUSIKY], satz: 'ball_musik' }; if (phase === 'tanz') { const q = blueten[0]; return n % 3 === 0 ? { ort: [q.x, q.y], satz: 'ball_bluete' } : { ort: [800, 700], satz: n % 3 === 1 ? 'ball_kreis' : 'ball_wisch' }; } return null;
    },
  };
  function maleArt(a, x, y, g) { ctx.save(); ctx.translate(x, y - MITTE[a] * g); ctx.scale(g * { girlande: .98, laterne: .78, fackel: .86 }[a], g * { girlande: .98, laterne: .78, fackel: .86 }[a]); male(pre + a + (a === 'laterne' ? '_1' : '')); ctx.restore(); }
  function flamme(x, y, i) { const s = 1 + Math.sin(zeit * 11 + i * 2) * .07; ctx.save(); ctx.translate(x, y); ctx.scale(.8, .8 * s); ctx.rotate(Math.sin(zeit * 5 + i) * .05); male(pre + 'flamme'); ctx.restore(); }
  /** Freie Stelle: gestrichelter Umriss, der stärker leuchtet, wenn das Passende gezogen wird. */
  function maleStelle(a, x, y, i) { const passt = zug?.a === a, w = passt ? .95 : .55 + Math.sin(zeit * 2.5 + i) * .12; ctx.save(); ctx.globalAlpha = w; ctx.translate(x, y + MITTE[a]); if (passt) { const q = 1 + Math.sin(zeit * 7) * .05; ctx.scale(q, q); } ctx.fillStyle = passt ? 'rgba(255,236,170,.6)' : 'rgba(255,248,238,.4)'; ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 7; ctx.setLineDash([16, 13]); ctx.lineCap = 'round'; ctx.beginPath(); if (a === 'girlande') ctx.ellipse(0, 4, 190, 38, 0, 0, 7); else if (a === 'laterne') ctx.ellipse(0, 0, 52, 70, 0, 0, 7); else ctx.ellipse(0, -20, 44, 125, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  function knopf(x, y, r, k, innen) { const s = 1 + feder(k).w * .06 + Math.sin(zeit * 3) * .02; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); kreis(0, 0, r, { an: k === 'weiter' }); innen(); ctx.restore(); }
  function maleRegal() { ctx.save(); ctx.translate(0, (1 - regal) * 220); papier(120, 1012, 1360, 176, 40); for (const a of ARTEN) { ctx.save(); ctx.globalAlpha = voll(a) ? .35 : 1; maleMittig(pre + a + (a === 'laterne' ? '_1' : ''), FACH[a][0], FACH[a][1] + feder('r_' + a).w * 6, a === 'girlande' ? 270 : 148); ctx.restore(); const n = STELLEN[a].length - b[a].filter(Boolean).length - (zug?.neu && zug.los && zug.a === a ? 1 : 0); for (let i = 0; i < n; i++) { ctx.fillStyle = '#e8826e'; ctx.beginPath(); ctx.arc(FACH[a][0] + (a === 'girlande' ? 165 : 75), 1060 + i * 26, 8, 0, 7); ctx.fill(); } } ctx.restore(); }
  return sz;
}
