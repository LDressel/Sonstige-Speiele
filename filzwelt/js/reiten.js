// Einhornreiten: ein befreites Einhorn wählen, dann galoppiert es von selbst. Tippen = springen, länger halten = höher. Es gibt kein Verlieren.
import { PUNKTE, imRaum, ctx, male, lage, klang, sage, spricht, stand, speichere, sicht, B, H } from './kern.js';
import { Feder, schatten } from './figuren.js';
import { streue, steige, maleTeilchen, maleMittig, klemme, zufall, glatt, verdiene, gibMuenzen } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { maleEinhorn } from './einhorn.js';
import { HINDERNISSE, STUFEN, RUNDE, SPRUNG, HILFE, WEGRAND, reitLohn } from '../daten/reiten.js';

const pre = 'reit_d_', BODEN = 950, X = 430, M = .95, NOCHMAL = [1130, 640], ZURUECK = [830, 640], KNOPF = 118;
export function baueReiten(welt) {
  const r = stand.reiten ||= { runde: 0, hand: 0 }, h = welt.helena, f = {}, feder = k => f[k] ||= new Feder(0, 160, 7);
  let phase = 'wahl', t = 0, zeit = 0, wer = null, weg = 0, tempo = 0, langsam = 1, uhr = 0, hoehe = 0, v = 0, haelt = 0, gemerkt = 0, lauf = 0, schwung = 0, stolper = 0, streck = 0, gewartet = 0, schonung = 0, huf = 0;
  let stufe = STUFEN[0], hilfe = 0, patzer = 0, gut = 0, danebenGes = 0, gesamt = 0, geholt = 0, lohn = 0, naechstes = 0, ziel = null, zeigt = null, letzteArt = null, halten = false, lobUhr = 0; const dinge = [], sterne = [], rand = [], kopf = new Feder(0, 80, 9), stauch = new Feder(0, 230, 11), schweif = new Feder(0, 50, 4), wiege = new Feder(0, 90, 7);
  const kante = () => 800 + sicht.breite / 2, wechsle = p => { phase = p; t = 0; welt.leisteWeg(p !== 'wahl' && p !== 'ende'); };
  const platz = i => { const n = stand.frei.length, s = n <= 3 ? n : n <= 6 ? 3 : 4, z = Math.ceil(n / s), g = n <= 3 ? 150 : n <= 8 ? 134 : 112, dx = g * 2.36, dy = g * 2.3, reihe = Math.floor(i / s), inReihe = reihe === z - 1 ? n - reihe * s : s; return [800 + (i % s - (inReihe - 1) / 2) * dx, 560 + (reihe - (z - 1) / 2) * dy, g]; };
  /* ---------- Runde ---------- */
  function waehle(w) {
    wer = w; feder('w_' + w).v = 5; klang.wiehern(); const [x, y] = platz(stand.frei.indexOf(w)); streue('herz', x, y, 9); sage(['eh_' + w, 'reit_los']); imRaum(starte, 1100); wechsle('gewaehlt');
  }
  function starte() {
    stufe = STUFEN[Math.min(r.runde, STUFEN.length - 1)]; hilfe = 0; patzer = gut = danebenGes = gesamt = geholt = lohn = 0; weg = uhr = tempo = 0; hoehe = v = 0; ziel = null; zeigt = null; dinge.length = sterne.length = rand.length = 0; naechstes = 3.4; letzteArt = null; langsam = 1;
    rand.push({ n: 'startbogen', x: X + 90, y: 905, g: 1.08 }); for (let x = 900, i = 0; x < 2300; x += zufall(330, 520), i++) amRand(x, i); wechsle('ritt'); klang.galopp(); klang.fanfare();
  }
  let randNr = Math.floor(Math.random() * 10); const amRand = x => { const [n, g, y] = WEGRAND[randNr++ % WEGRAND.length]; rand.push({ n, x, y, g }); };
  /** Setzt das nächste Hindernis und die Sterne dazu: im Bogen darüber und auf dem Weg dahinter. */
  function setze() {
    const topf = stufe.arten.length > 1 ? stufe.arten.filter(a => a !== letzteArt) : stufe.arten, art = letzteArt = topf[Math.floor(Math.random() * topf.length)], x = weg + kante() + 260, hoch = Math.random() < stufe.hoch; if (hoch && !r.halten && !spricht()) { r.halten = 1; sage('reit_halten'); } dinge.push({ art, x, f: new Feder(0, 150, 5), d: HINDERNISSE[art] });
    const s = (x, y) => { sterne.push({ x, y, f: zufall(0, 6) }); gesamt++; }; for (const q of [-1, 0, 1]) s(x + q * 115, BODEN - (hoch ? 780 : 670) + Math.abs(q) * 45);
    const a = zufall(...stufe.abstand) * (1 + hilfe * HILFE.abstand); for (const q of [0, 1, 2]) s(x + (a * .5) * tempoSoll() + (q - 1) * 120, BODEN - 150); naechstes = uhr + a;
  }
  const tempoSoll = () => stufe.tempo * (1 - hilfe * HILFE.tempo);
  function springe() {
    if (hoehe > 0) { gemerkt = SPRUNG.merken; return; } hoehe = .1; v = SPRUNG.v; haelt = halten ? SPRUNG.halten : 0; gemerkt = 0; stauch.v = -2.4; klang.huepf(.8); h.froh = Math.max(h.froh, 1); streue('punkt', X - 60, BODEN - 10, 4, { v: 120, gross: .5 });
    if (zeigt) { zeigt.gezeigt = 1; zeigt = null; r.hand++; speichere(); }
  }
  function getroffen(o) {
    o.war = 1; o.f.v = 9; stolper = 1; schonung = 1.5; tempo *= .42; patzer++; gut = 0; danebenGes++; kopf.v = 5; wiege.v = 3.2; if (o.d.nass) { klang.platsch(); for (let i = 0; i < 12; i++) steige('tropfen', X + zufall(-130, 130), BODEN - 30); } else { klang.klopf(); klang.quietsch(); streue(o.art === 'ballen' ? 'punkt' : 'stern', X + 90, BODEN - 90, 8); } klang.kichern(); h.froh = 2;
    if (!spricht()) sage(o.d.nass ? 'reit_platsch' : 'reit_huch_' + (1 + danebenGes % 2)); if (patzer >= HILFE.nach && hilfe < HILFE.hoechstens) { hilfe++; patzer = 0; naechstes += 1; zeigeWieder = 2; }
  }
  let zeigeWieder = 0;
  function geschafft(o) { o.war = 1; gut++; patzer = 0; if (gut % HILFE.zurueck === 0 && hilfe) hilfe--; klang.punkt(gut); streue('stern', X, BODEN - 40, 5); if (lobUhr <= 0 && !spricht()) { lobUhr = 9; sage('reit_lob_' + (1 + Math.floor(Math.random() * 3))); } }
  function amZiel() { wechsle('ziel'); lohn = reitLohn(gesamt ? geholt / gesamt : 0); r.runde++; verdiene(lohn); klang.fanfare(); imRaum(() => klang.tanz(), 900); h.froh = 9; const nr = r.runde; sage('reit_ziel').then(() => { if (welt.szene !== sz || r.runde !== nr) return; gibMuenzen(lohn, 800, 380); imRaum(() => { if (welt.szene === sz && phase === 'ziel') { wechsle('ende'); sage('reit_nochmal'); } }, lohn * 1100 + 1300); }); }
  /** Ist jetzt der richtige Moment zum Tippen? Dann zeigt die Hand darauf und die Welt wartet. */
  function hilfeZeigen() {
    if (hoehe > 0 || zeigt || !(r.hand < 3 || zeigeWieder > 0)) return; const o = dinge.find(o => !o.war && !o.gezeigt && o.x - weg > X); if (!o) return; const d = o.x - weg - X, soll = tempo * .6; if (d > soll || d < soll * .7) return;
    zeigt = o; gewartet = 0; if (r.hand >= 3) zeigeWieder--; if (r.hand < 3) sage('reit_tipp'); klang.glitzer();
  }
  const sz = {
    name: 'reiten', eigen: true, jederFinger: true, dinge: [], get mittendrin() { return phase === 'gewaehlt' || phase === 'ritt' || phase === 'ziel'; }, get phase() { return phase; }, get wer() { return wer; }, get lohn() { return lohn; }, get hilfe() { return hilfe; }, get geholt() { return [geholt, gesamt]; }, get uhr() { return uhr; }, get hoehe() { return hoehe; }, get tempo() { return tempo; }, get zeigt() { return zeigt; }, get daneben() { return danebenGes; }, hindernisse: dinge, get weg() { return weg; }, X, platz, orte: { NOCHMAL, ZURUECK },
    betritt() { wechsle('wahl'); sage(!stand.frei.length ? 'wiese_leer' : stand.gesehen.reiten ? 'reit_wahl_kurz' : 'reit_wahl'); stand.gesehen.reiten = 1; if (!stand.frei.length) imRaum(() => welt.oeffne('einhornwiese'), 6500); },
    verlasse() { h.an = null; h.platz = null; h.wende('vorn'); welt.leisteWeg(false); speichere(); },
    tick(dt) {
      zeit += dt; t += dt; lobUhr -= dt; for (const k in f) f[k].tick(dt); if (phase === 'wahl' || phase === 'gewaehlt') { weg += dt * 40; return; }
      const warten = zeigt ? .04 : 1; langsam += (warten - langsam) * Math.min(1, dt * (zeigt ? 14 : 9)); const d = dt * langsam;
      if (phase === 'ritt') { uhr += d; tempo += (tempoSoll() - tempo) * Math.min(1, d * 1.7); } else { const rest = ziel ? ziel.x - weg - X - 60 : 0; tempo = phase === 'ziel' ? Math.max(0, Math.min(tempo, rest * 1.6)) : 0; if (tempo < 12) tempo = 0; }
      weg += tempo * d; stolper = Math.max(0, stolper - d * 1.1); schonung -= d; lauf += ((tempo > 30 && hoehe <= 0 ? 1.25 * Math.min(1, tempo / 300) : 0) - lauf) * Math.min(1, d * 10); streck += ((hoehe > 0 ? 1 : 0) - streck) * Math.min(1, d * 9); schwung += d * (hoehe > 0 ? 3.5 : 6 + tempo / 42);
      if (hoehe > 0) { const g = halten && haelt > 0 && v > 0 ? SPRUNG.gHalten : SPRUNG.g; haelt -= d; hoehe += v * d; v -= g * d; if (hoehe <= 0) { hoehe = 0; v = 0; stauch.v = 2.8; klang.schritt(); streue('punkt', X, BODEN - 8, 5, { v: 130, gross: .5 }); if (gemerkt > 0) springe(); } } gemerkt -= d;
      if (tempo > 60 && hoehe <= 0 && (huf -= d * tempo) < 0) { huf = 150; klang.schritt(); if (Math.random() < .5) steige('punkt', X - 110, BODEN - 12); }
      kopf.ziel = hoehe > 0 ? klemme(-v / 4200, -.2, .2) : Math.sin(schwung) * .07 * lauf; schweif.ziel = -.25 * lauf + Math.sin(zeit * 6) * .1 - (hoehe > 0 ? .25 : 0); wiege.ziel = hoehe > 0 ? klemme(-v / 3600, -.24, .2) : Math.sin(schwung) * .02 * lauf; for (const q of [kopf, stauch, schweif, wiege]) q.tick(d);
      if (phase === 'ritt') {
        if (uhr >= naechstes && uhr < RUNDE) setze(); if (uhr >= RUNDE && !ziel && uhr > naechstes - 1) { ziel = { x: weg + kante() + 900 }; for (let i = rand.length - 1; i >= 0; i--) if (rand[i].x > ziel.x - 850) rand.splice(i, 1); }
        if (zeigt && (gewartet += dt) > 5) { zeigt.gezeigt = 1; zeigt = null; springe(); }   // niemand tippt: das Einhorn macht es selbst vor
        hilfeZeigen(); if (ziel && weg + X > ziel.x - 330) amZiel();
      }
      const schmal = 1 - hilfe * HILFE.schmaler; for (const o of dinge) { o.f.tick(d); const a = o.x - weg - X; if (o.war || phase !== 'ritt') continue; const b = (o.d.b + 38) * schmal; if (Math.abs(a) < b && hoehe < o.d.h * schmal && schonung <= 0) getroffen(o); else if (a < -b) geschafft(o); }
      for (const s of sterne) { if (s.weg) { s.weg += d * 2.2; continue; } const a = s.x - weg - X; if (Math.abs(a) < 120 && s.y > BODEN - hoehe - 530 && s.y < BODEN - hoehe + 30) { s.weg = .001; geholt++; s.x0 = a + X; feder('zahl').v = 5; klang.punkt(geholt % 8); streue('stern', a + X, s.y, 5); if (geholt === 1 && r.runde === 0 && !spricht()) sage('reit_sterne'); } }
      for (const l of [dinge, sterne, rand]) for (let i = l.length - 1; i >= 0; i--) if (l[i].x - weg < 800 - sicht.breite / 2 - 700 || l[i].weg > 1) l.splice(i, 1);
      const letzter = rand[rand.length - 1]; if (!ziel && (!letzter || letzter.x - weg < kante() + 200)) amRand(Math.max(letzter?.x || 0, weg + kante()) + zufall(330, 560));
      if (phase === 'ziel' || phase === 'ende') { if (Math.random() < dt * 9) streue(['herz', 'stern', 'punkt'][Math.floor(Math.random() * 3)], zufall(100, 1500), zufall(120, 620), 3); if (tempo === 0 && hoehe <= 0 && t > 1.4 && phase === 'ziel' && Math.random() < dt * 1.6) { hoehe = .1; v = 520; } }
      sitz();
    },
    male(dt) {
      landschaft(); const l = []; for (const o of rand) l.push([o.y, () => { const x = o.x - weg; ctx.save(); ctx.translate(x, o.y); ctx.scale(o.g, o.g); male(pre + o.n); ctx.restore(); }]);
      if (ziel) regenbogen(ziel.x - weg); l.sort((a, b) => a[0] - b[0]).forEach(e => e[1]());
      if (phase === 'wahl' || phase === 'gewaehlt') { vorne(); auswahl(); maleTeilchen(dt); return; }
      if (ziel) { ctx.save(); ctx.translate(ziel.x - weg, 905); ctx.scale(1.08, 1.08); male(pre + 'startbogen'); ctx.restore(); }
      const flach = o => o.d.nass; for (const o of dinge) if (flach(o)) hindernis(o); for (const o of dinge) if (!flach(o) && o.x - weg > X + 20) hindernis(o); reiter(); for (const o of dinge) if (!flach(o) && o.x - weg <= X + 20) hindernis(o);
      for (const s of sterne) { const e = s.weg || 0, x = s.weg ? s.x0 + (800 - s.x0) * glatt(e) : s.x - weg, y = (s.weg ? s.y + (86 - s.y) * glatt(e) : s.y) + (s.weg ? 0 : Math.sin(zeit * 3 + s.f) * 9), g = 1 - e * .45; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(zeit * 2 + s.f) * .12 + e * 5); ctx.scale(g, g); male(pre + 'stern'); ctx.restore(); }
      vorne(); maleTeilchen(dt); anzeige(); if (zeigt) zeigeHand(); if (phase === 'ende') knoepfe();
    },
    ab(x, y) {
      if (phase === 'ritt') { halten = true; springe(); return 'sprung'; }
      if (phase === 'wahl') { const i = stand.frei.findIndex((w, i) => { const [a, b, g] = platz(i); return Math.hypot(x - a, y - b) < g + 14; }); if (i >= 0) { waehle(stand.frei[i]); return 'wahl_' + wer; } streue('punkt', x, y, 4); return null; }
      if (phase === 'ende') { for (const [k, o] of [['nochmal', NOCHMAL], ['zurueck', ZURUECK]]) if (Math.hypot(x - o[0], y - o[1]) < KNOPF + 16) { feder('k_' + k).v = -5; klang.knopf(); if (k === 'zurueck') welt.oeffne('einhornwiese'); else { wechsle('wahl'); sage('reit_wahl_kurz'); h.an = null; h.platz = null; dinge.length = sterne.length = 0; ziel = null; } return k; } }
      streue(phase === 'wahl' ? 'punkt' : 'stern', x, y, 6); if (phase === 'ziel') { klang.glitzer(); return 'jubel'; } return null;
    },
    zieh() {}, los() { halten = false; haelt = 0; },
    hinweis(n) { if (phase === 'wahl' && stand.frei.length) { const [a, b] = platz(n % stand.frei.length); return { ort: [a, b], satz: 'reit_wahl_kurz' }; } if (phase === 'ende') return n % 2 ? { ort: ZURUECK, satz: 'reit_zurueck' } : { ort: NOCHMAL, satz: 'reit_nochmal' }; return null; },
  };
  /* ---------- Zeichnen ---------- */
  /** Streifen, abwechselnd richtig und gespiegelt, damit es nie eine Naht gibt. */
  function band(namen, k) {
    const a = lage(namen[0]), z = lage(namen[namen.length - 1]), w = z.x + z.w - a.x - 1, x0 = 800 - sicht.breite / 2, off = weg * k + 400; for (let i = Math.floor(off / w); i * w - off < sicht.breite; i++) { const x = x0 + i * w - off; ctx.save(); if (i % 2) { ctx.translate(x + w, 0); ctx.scale(-1, 1); } else ctx.translate(x, 0); ctx.translate(-a.x, 0); for (const n of namen) { const l = lage(n), p = l.x - a.x, s = i % 2 ? x + w - p - l.w : x + p; if (s < x0 + sicht.breite && s + l.w > x0) male(n); } ctx.restore(); }
  }
  const WAND = [0, 1, 2, 3].map(i => 'einhornwiese_wand_' + i); function landschaft() { band(WAND, .1); band(['reit_huegel'], .42); band(['reit_boden_0', 'reit_boden_1'], 1); }
  /** Ganz vorn ziehen Blumen und Pilze schneller vorbei. */
  function vorne() { const w = 1500, off = weg * 1.35; for (let i = Math.floor((off - 700) / w); i * w - off < 2100; i++) { ctx.save(); ctx.translate(i * w - off + 300, 1235); male(pre + (i % 2 ? 'vorn_pilz' : 'vorn_blumen')); ctx.restore(); } }
  function hindernis(o) { const x = o.x - weg; if (x < -700 || x > 2300) return; if (!o.d.nass) schatten(x, BODEN - 2, 130, .4); ctx.save(); ctx.translate(x, BODEN); if (!o.d.nass) { ctx.rotate(o.f.w * .06); ctx.scale(1 + o.f.w * .02, 1 - o.f.w * .03); } male(pre + o.art); ctx.restore(); }
  function regenbogen(x) { ctx.save(); ctx.translate(x, 810); ctx.scale(.86, .86); male(pre + 'regenbogen'); ctx.restore(); }
  function sitz() { h.ziel = null; h.hoehe = 0; h.vh = 0; h.hand && (h.hand.halter = h); h.an ||= { n: 'reiten', t: 0, i: 0, klangT: 0, leise: true, s: { pose: 'sitz', arme: phase === 'ritt' ? 'vor' : 'hoch' } }; h.an.t += 1 / 60; h.an.s.arme = phase === 'ritt' && hoehe <= 90 ? 'vor' : 'hoch'; h.platz ||= { x: 0, y: 0, tiefe: 0, m: 1 }; h.wende('seite', 1); }
  function reiter() {
    const P = PUNKTE.einhorn_gelenke, wipp = Math.abs(Math.sin(schwung * .5)) * 14 * lauf, wackelt = Math.sin(stolper * 16) * stolper * .13, [bx, by] = P.ruecken; schatten(X, BODEN - 4, 165 * M * (1 - Math.min(.5, hoehe / 700)), .5 * Math.max(.25, 1 - hoehe / 420));
    ctx.save(); ctx.translate(X, BODEN - hoehe + stolper * 10); ctx.rotate(wiege.w * .6 + wackelt); const s = stauch.w * .3; ctx.scale(M * (1 + s), M * (1 - s)); ctx.save(); ctx.scale(-1, 1); maleEinhorn(wer, { lauf, phase: schwung, kopf: kopf.w, schweif: schweif.w, streck, zu: stolper > .35 || phase !== 'ritt' && Math.sin(zeit * 1.4) > 0, wipp }); ctx.restore();
    const hand = h.hand; h.hand = null; Object.assign(h.platz, { x: -bx + 4, y: by + 4 - wipp, m: .84 }); h.male(); h.hand = hand; ctx.restore();
  }
  /** Oben: gesammelte Sterne und wie weit es noch bis zum Regenbogen ist. */
  function anzeige() {
    const a = 560, w = 480, y = 86, q = klemme(ziel ? 1 - Math.max(0, ziel.x - weg - X - 330) / 9000 : uhr / (RUNDE + 4), 0, 1); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(120,80,60,.25)'; ctx.lineWidth = 30; ctx.beginPath(); ctx.moveTo(a, y + 4); ctx.lineTo(a + w, y + 4); ctx.stroke(); ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(a + w, y); ctx.stroke(); ctx.strokeStyle = '#f4c95e'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(a + Math.max(1, w * q), y); ctx.stroke();
    maleMittig('haus_d_regenbogen', a + w + 34, y - 4, 118); ctx.translate(a + w * q, y - 8 - Math.abs(Math.sin(zeit * 7)) * 5); const g = 1 + feder('zahl').w * .05; ctx.scale(-g, g); maleMittig('ganz_' + wer, 0, 0, 92); ctx.restore();
  }
  function zeigeHand() { const q = Math.abs(Math.sin(zeit * 5)), x = 1090, y = 640 + q * 34; ctx.save(); ctx.globalAlpha = .55 + q * .3; ctx.strokeStyle = '#fff8ee'; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(1090, 672, 66 + (1 - q) * 40, 38 + (1 - q) * 22, 0, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; ctx.translate(x, y); ctx.rotate(-.22); ctx.scale(1.15, 1.15); male(pre + 'hand'); ctx.restore(); }
  function auswahl() {
    const n = stand.frei.length; if (!n) return; const [, y0, g] = platz(0), o = platz(n - 1), breit = Math.max(...stand.frei.map((_, i) => Math.abs(platz(i)[0] - 800))) + g + 60, a = Math.min(1, t * 4); ctx.save(); if (phase === 'wahl') ctx.globalAlpha = a; papier(800 - breit, y0 - g - 55, breit * 2, o[1] - y0 + g * 2 + 110, 60);
    stand.frei.forEach((w, i) => { const [x, y, g] = platz(i), an = wer === w && phase === 'gewaehlt', s = 1 + feder('w_' + w).w * .06 + (an ? .06 : 0), m = g / 215; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); kreis(0, 0, g, { an }); ctx.translate(-g * .02, g * .74); ctx.scale(-m, m); maleEinhorn(w, { kopf: Math.sin(zeit * 1.3 + i) * .06, schweif: Math.sin(zeit * 2 + i) * .13, zu: an || Math.sin(zeit * .9 + i * 2) > .97 }); ctx.restore(); }); ctx.restore();
  }
  function knoepfe() { for (const [k, [x, y]] of [['nochmal', NOCHMAL], ['zurueck', ZURUECK]]) { const s = Math.min(1, t * 4) * (1 + feder('k_' + k).w * .06 + (k === 'nochmal' ? Math.sin(zeit * 4) * .03 : 0)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); kreis(0, 0, KNOPF, { an: k === 'nochmal' }); maleMittig(k === 'nochmal' ? pre + 'nochmal' : 'symbol_stall', 0, -2, k === 'nochmal' ? 140 : 170); ctx.restore(); } }
  return sz;
}
