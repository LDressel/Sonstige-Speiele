// Filzschule: Runden mit Stempeln, Lernspiele zum Antippen, Verbinden, Sortieren und Schwingen
import { imRaum, ctx, male, lage, gibt, klang, sage, spricht, stand, speichere, sicht, ladeBilder, ladeStimme, B, H, stille } from './kern.js';
import { Feder } from './figuren.js';
import { streue, steige, maleMittig, glatt, klemme, zufall } from './effekte.js';
import { kreis, papier } from './ankleide.js';
import { maleKnopf } from './kaufen.js';
import { AUFGABEN, mische } from './aufgaben.js';
import { STATIONEN, STEMPEL } from '../daten/lernen.js';

const GARN = ['#e0788a', '#6fa8cc', '#e9b64a', '#8cbf78', '#a48fd0', '#e8955a'], ATLANTEN = ['worte', 'worte2', 'zeichen'];
const katzeDa = () => 'ganz_' + (stand.katzen[stand.schule.runden % Math.max(1, stand.katzen.length)] || 'tiger');
/** Anordnung von n Dingen in Fünferreihen, damit man die Anzahl gut sieht. */
function plaetze(n, w, h) { const r = Math.ceil(n / 5) || 1, je = Math.min(5, n), s = Math.min(w / Math.max(je, 1), h / r, 130); return { s, l: Array.from({ length: n }, (_, i) => { const z = i / 5 | 0, inR = Math.min(5, n - z * 5); return [(i % 5 - (Math.min(5, n) - 1) / 2) * s * (n > 5 ? 1 : 1) + (n <= 5 ? 0 : 0) * inR, (z - (r - 1) / 2) * s]; }) }; }
const boegen = (n, x, y, w, voll = n, dick = 13) => { for (let i = 0; i < n; i++) { const b = Math.min(w / n, 120), cx = x + (i - (n - 1) / 2) * b; ctx.save(); ctx.lineCap = 'round'; ctx.lineWidth = dick; ctx.strokeStyle = i < voll ? GARN[i % GARN.length] : '#e6d3c4'; ctx.beginPath(); ctx.arc(cx, y - b * .3, b * .42, .25, Math.PI - .25); ctx.stroke(); ctx.restore(); } };
function herzForm(x, y, g, farbe) { maleMittig('wo_herz_' + farbe, x, y, g); }

export function baueLernen(welt) {
  let auf = 0, zeit = 0, st = null, A = null, spiele = [], nr = 0, fehler = 0, rundeF = 0, phase = 'aus', t = 0, zug = null, lob = 0, ende = null, lauf = 0, vorhin = '';
  const druck = {}, f = k => druck[k] ||= new Feder(1, 260, 13), S = stand.schule, stufe = () => S.stufe[st] || 0, stempel = () => S.stempel[st] || 0;
  const L = () => Math.max(20, (B - sicht.breite) / 2 + 20), R = () => B - L();
  const eule = () => [L() + 100, 1080, 84], zu = () => [R() - 92, 1090, 72];

  /* ---------- Karten zeichnen ---------- */
  function zeichen(z, x, y, g) { if (z === '10') { const w = lage('wo_z_10'), s = g / w.h; maleMittig('wo_z_10', x, y, Math.max(w.w, w.h) * s); return; } const n = 'wo_z_' + z, l = lage(n); maleMittig(n, x, y, z === 'plus' || z === 'minus' ? g * .62 : g * Math.max(l.w, l.h) / l.h); }
  function menge(k, x, y, w, h) { const { s, l } = plaetze(k.n, w, h), weg = k.weg ? klemme((t - 1.5) / 1.6, 0, 1) : 0; l.forEach(([a, b], i) => { const raus = k.weg && i >= k.n - k.weg ? glatt(weg) : 0; ctx.save(); ctx.globalAlpha *= 1 - raus * .8; maleMittig('wo_' + k.von, x + a + raus * 10, y + b - raus * 6, s * .86 * (1 - raus * .25)); ctx.restore(); if (raus > .6) { ctx.save(); ctx.globalAlpha *= .8; ctx.strokeStyle = '#d9697c'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + a - s * .22, y + b + s * .22); ctx.lineTo(x + a + s * .22, y + b - s * .22); ctx.stroke(); ctx.restore(); } }); }
  /** Ein Wort aus Filzbuchstaben, alle gleich hoch, passt immer in w x h. */
  function schrift(text, x, y, w, h) { const L_ = [...text].map(z => lage('wo_z_' + z)), summe = L_.reduce((a, l) => a + l.w / l.h, 0) + (text.length - 1) * .14, g = Math.min(h, w / summe); let px = x - summe * g / 2; L_.forEach((l, i) => { const s = g / l.h; ctx.save(); ctx.translate(px, y - g / 2); ctx.scale(s, s); ctx.translate(-l.x, -l.y); male('wo_z_' + text[i]); ctx.restore(); px += (l.w / l.h + .14) * g; }); }
  function inhalt(k, x, y, g, b = g) {
    if (k.t === 'lese') return schrift(k.text, x, y, b * .84, g * .52);
    if (k.t === 'wort') maleMittig('wo_' + k.n, x, y, g * .8);
    else if (k.t === 'zeichen') { if (k.luecke && k.voll) zeichen(k.luecke, x, y, g * .6); else zeichen(k.z, x, y, g * .6); }
    else if (k.t === 'menge') menge(k, x, y, g * 1.0, g * .72);
    else if (k.t === 'bogen') boegen(k.n, x, y + g * .1, g * .8);
    else if (k.t === 'herz') { herzForm(x, y, g * 1.02, k.farbe || 'a'); const z = k.voll ? k.luecke : k.z; if (z !== null) zeichen(String(z), x, y - g * .08, g * .42); else zeichen('frage', x, y - g * .08, g * .42); }
    else if (k.t === 'kette') { for (let i = 0; i < 10; i++) { const px = x + (i - 4.5) * 104, da = i < k.n; if (i < 9) { ctx.strokeStyle = '#d9b59a'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(px, y); ctx.lineTo(px + 104, y); ctx.stroke(); } if (da) maleMittig('wo_perle', px, y, 96); }
      if (!k.voll) { const a = x + (k.n - 5) * 104, w = (10 - k.n) * 104; papier(a, y - 92, w, 184, 46); zeichen('frage', a + w / 2, y, 110); } else for (let i = k.n; i < 10; i++) maleMittig('wo_perle2', x + (i - 4.5) * 104, y, 96); }
  }
  function karte(k, x, y, g, { an = false, blass = false, b = g } = {}) { const q = f(k.id).w; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); if (k.wackel > 0) ctx.rotate(Math.sin(k.wackel * 26) * .06 * k.wackel); if (blass) ctx.globalAlpha *= .4; if (k.t !== 'herz') { papier(-b / 2, -g / 2, b, g, Math.min(46, g * .2)); if (an) { ctx.strokeStyle = '#f0b84c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-b / 2 - 4, -g / 2 - 4, b + 8, g + 8, Math.min(50, g * .2)) : ctx.rect(-b / 2, -g / 2, b, g); ctx.stroke(); } } else if (an) { ctx.shadowColor = '#f0b84c'; ctx.shadowBlur = 40; } inhalt(k, 0, 0, k.t === 'menge' ? b * .82 : g, b); ctx.restore(); }

  /* ---------- Ablauf ---------- */
  const satz = () => [...A.sagt, ...(A.vorlesen ? A.karten.map(k => 'wort_' + k.n) : [])];
  const sprich = k => { if (k.t === 'lese') { if (A.hilfe_an) sage('wort_' + k.n); else klang.punkt(3); return; } const id = k.sagt || (k.t === 'wort' ? 'wort_' + k.n : null); if (id) sage(id); };
  /** Was in der Aufgabe vorkommt, schon vor dem ersten Antippen laden. */
  function tonVoraus(a) { const l = [...a.sagt, ...(a.fertig || [])]; for (const g of [a.frage, a.karten, a.links, a.rechts, a.koerbe, a.dinge]) for (const k of g || []) if (k.t === 'wort' || k.t === 'lese') l.push('wort_' + k.n); else if (k.sagt) l.push(k.sagt); return ladeStimme(l); }
  function naechste() {
    const s = spiele[nr++ % spiele.length]; A = AUFGABEN[s](stufe()); A.name = s; fehler = 0; t = 0; zug = null; phase = 'laedt'; lob = 0; let i = 0; for (const g of [A.frage, A.karten, A.links, A.rechts, A.koerbe, A.dinge]) for (const k of g || []) { k.id = 'k' + i++; druck[k.id] = new Feder(1, 200, 13); druck[k.id].w = .2; k.wackel = 0; }
    if (A.art === 'verbinde') { A.linien = []; [...A.links, ...A.rechts].forEach(k => k.fertig = false); if (A.herzen) { A.links.forEach(k => k.farbe = 'a'); A.rechts.forEach(k => k.farbe = 'c'); } }
    if (A.art === 'sortiere') A.dinge.forEach((k, i) => { k.platz = i; k.im = null; });
    if (A.art === 'ordne') { A.feld = [...A.text].map(() => null); A.dinge.forEach((k, i) => k.platz = i); }
    if (A.art === 'schwing') { A.hin = 0; A.pause = 0; A.winkel = new Feder(0, 60, 7); A.zeigt = 0; }
    if (A.art === 'gib') { A.drin = []; A.weg = Array.from({ length: A.vorrat }, (_, i) => i); A.flug = null; }
    if (A.art === 'waehle' && A.frage.some(k => k.t === 'herz')) A.frage.forEach((k, i) => k.farbe = i ? 'c' : 'a'); if (A.karten) A.karten.forEach((k, i) => { if (k.t === 'herz') k.farbe = 'b'; });
    const m = ++lauf; Promise.race([tonVoraus(A), new Promise(r => setTimeout(r, 2500))]).then(() => { if (m === lauf && phase === 'laedt') { phase = 'frage'; t = 0; const l = satz(); if (vorhin !== st + 'l_ve' && A.name.startsWith('ve_') && !stand.gesehen.verliebt) { stand.gesehen.verliebt = 1; l.unshift('l_ve_start'); } sage(l); } });
  }
  function falsch(k) { fehler++; rundeF++; if (k) { k.wackel = 1; k.war = true; } klang.huepf(.5); if (fehler === 2) { hilf(); return; } if (k?.t === 'wort') sage(['wort_' + k.n, 'l_nochmal_' + (1 + fehler % 3)]); else sage('l_nochmal_' + (1 + (fehler + nr) % 3)); }
  /** Nach zwei Versuchen zeigt das Spiel die Lösung freundlich an. */
  function hilf() { A.hilfe_an = true; klang.glitzer(); if (A.art === 'schwing') { A.zeigt = .01; A.hin = 0; sage(['l_zeig', 'wort_' + A.wort]); } else sage('l_zeig'); }
  function geschafft() {
    phase = 'richtig'; t = 0; const gut = fehler <= 2; klang.zauber(); streue('stern', 800, 480, 16, { v: 380 }); streue('herz', 800, 480, 8, { v: 260 }); for (const k of A.frage || []) if (k.luecke !== undefined || k.t === 'kette') k.voll = true;
    welt.helena.froh = 2; const m = ++lauf, l = [...(A.fertig || []), ...(gut ? [++lob && Math.random() < .55 ? 'l_lob_' + (1 + Math.floor(Math.random() * 8)) : null] : ['l_ohne_stempel'])].filter(Boolean);
    sage(l).then(() => { if (m !== lauf || phase !== 'richtig') return; setTimeout(() => { if (m !== lauf) return; if (!gut) return naechste(); S.stempel[st] = stempel() + 1; f('st' + (stempel() - 1)).v = 14; klang.stern(660 + stempel() * 60); streue('stern', stempelOrt(stempel() - 1), 1090, 6, { gross: .6 }); speichere(); if (stempel() >= STEMPEL) schein(); else naechste(); }, 350); });
  }
  function schein() {
    phase = 'schein'; t = 0; S.stempel[st] = 0; stand.scheine++; S.runden++; S.gut[st] = (S.gut[st] || 0) + (rundeF <= 3 ? 1 : 0); let mehr = false; const alt = stufe();
    if (rundeF <= 3 && alt < 2 && S.gut[st] >= 2) { S.stufe[st] = alt + 1; S.gut[st] = 0; mehr = true; } else if (rundeF >= 9 && alt > 0) { S.stufe[st] = alt - 1; S.gut[st] = 0; } rundeF = 0; speichere(); spiele = plan();
    klang.fanfare(); streue('stern', 800, 500, 26, { v: 460 }); const m = ++lauf; welt.zeigeScheine(true); sage([stand.scheine === 1 && !stand.gesehen.schein ? 'l_schein_erster' : 'l_schein_' + (1 + S.runden % 2), ...(mehr ? ['l_schwerer'] : []), 'l_weiter']).then(() => { if (m === lauf) phase = 'nochmal'; }); stand.gesehen.schein = 1; speichere(); ende = null;
  }
  const plan = () => { const l = STATIONEN[st].spiele[stufe()], a = S.runden % l.length; return [...l.slice(a), ...l.slice(0, a)]; };
  const stempelOrt = i => 800 + (i - (STEMPEL - 1) / 2) * 92;

  /* ---------- Orte ---------- */
  function kartenOrte() { if (A.karten[0].t === 'lese') { const n = A.karten.length, b = n > 3 ? 322 : 400; return A.karten.map((k, i) => ({ k, x: 800 + (i - (n - 1) / 2) * (b + 26), y: 800, g: 196, b })); } const n = A.karten.length, g = A.gross ? 460 : n > 4 ? 210 : n > 3 ? 240 : 270, y = A.gross ? 560 : A.frage.length || A.katze ? 800 : 560; return A.karten.map((k, i) => ({ k, x: 800 + (i - (n - 1) / 2) * (g + (A.gross ? 80 : 46)), y, g: A.gross ? 420 : A.frage.length || A.katze ? g : 300, b: A.gross ? 520 : A.frage.length || A.katze ? g : 300 })).map((o, i) => A.gross ? { ...o, x: 800 + (i ? 1 : -1) * 300 } : !(A.frage.length || A.katze) ? { ...o, x: 800 + (i - (n - 1) / 2) * 338 } : o); }
  const reiheY = (i, n) => 575 + (i - (n - 1) / 2) * (n > 4 ? 164 : n > 3 ? 202 : 252), kGr = n => n > 4 ? 152 : n > 3 ? 186 : 226;
  function paarOrte() { const n = A.links.length, g = kGr(n); return [...A.links.map((k, i) => ({ k, s: 0, x: 470, y: reiheY(i, n), g, b: k.t === 'menge' ? g * 1.7 : g })), ...A.rechts.map((k, i) => ({ k, s: 1, x: 1130, y: reiheY(i, n), g, b: k.t === 'menge' ? g * 1.7 : k.t === 'lese' ? 440 : g }))]; }
  const korbOrte = () => { const n = A.koerbe.length; return A.koerbe.map((k, i) => ({ k, x: 800 + (i - (n - 1) / 2) * (n > 2 ? (A.zug ? 375 : 400) : 520) + (A.zug ? 115 : 0), y: 800 })); };
  const dingOrte = () => { const n = A.dinge.length, je = {}; return A.dinge.map(k => { if (k.im !== null) { const o = korbOrte()[k.im], i = je[k.im] = (je[k.im] ?? -1) + 1; return { k, x: o.x + (i - 1) * 88 + (A.dinge.filter(q => q.im === k.im).length < 3 ? 44 : 0), y: o.y - (A.zug ? 128 : 112), g: 116, fest: true }; } return { k, x: 800 + (k.platz - (n - 1) / 2) * Math.min(214, 1290 / n), y: 340, g: Math.min(190, 1290 / n - 14) }; }); };
  const gibOrte = () => { const v = plaetze(A.vorrat, 1, 1); return Array.from({ length: A.vorrat }, (_, i) => { const drin = A.drin.indexOf(i); if (drin >= 0) return { i, x: 1010 + (drin % 5) * 92, y: 880 - (1 - (drin / 5 | 0)) * 0 + (drin / 5 | 0) * 84 - 40, g: 92, drin: true }; return { i, x: 300 + (i % 4) * 140, y: 420 + (i / 4 | 0) * 160, g: 128 }; }); };
  const ordneMass = () => Math.min(190, 1240 / A.text.length - 16), feldOrt = i => [800 + (i - (A.text.length - 1) / 2) * (ordneMass() + 16), 665];
  const ordneOrte = () => A.dinge.map(k => { const f = A.feld.indexOf(k), g = ordneMass(); if (f >= 0) return { k, f, x: feldOrt(f)[0], y: feldOrt(f)[1], g }; return { k, f: -1, x: feldOrt(k.platz)[0], y: 885, g }; });
  const gibFertig = () => [800, 890, 78];

  return {
    an: false, get offen() { return auf > .02; }, get aufgabe() { return A; }, get phase() { return phase; }, get station() { return st; }, get fehler() { return fehler; }, starte(s, stufe_) { S.stufe[st] = stufe_ ?? stufe(); spiele = [s]; nr = 0; naechste(); }, orte: () => !A ? [] : A.art === 'waehle' ? kartenOrte() : A.art === 'verbinde' ? paarOrte() : A.art === 'sortiere' ? [...dingOrte(), ...korbOrte().map(o => ({ ...o, korb: true }))] : A.art === 'ordne' ? ordneOrte() : A.art === 'gib' ? gibOrte() : [], gibFertig, zu, eule, stempelOrt,
    async zeige(name) {
      st = name; this.an = true; auf = .03; A = null; phase = 'laedt'; rundeF = 0; nr = 0; zug = null; spiele = plan(); welt.leisteWeg(true); klang.fanfare(); const neu = !stand.gesehen['st_' + st]; stand.gesehen['st_' + st] = 1; speichere(); const m = ++lauf;
      try { self.LADE?.warte(true); await ladeBilder(ATLANTEN); } catch (e) { console.error(e); this.schliesse(); return; } finally { self.LADE?.warte(false); } if (m !== lauf || !this.an) return;
      if (neu) { phase = 'gruss'; t = 0; await sage('st_' + st); if (m !== lauf || !this.an) return; } naechste();
    },
    schliesse() { if (!this.an) return; this.an = false; stille(); lauf++; phase = 'aus'; zug = null; welt.leisteWeg(false); speichere(); },
    tick(dt) {
      zeit += dt; t += dt; auf += ((this.an ? 1 : 0) - auf) * Math.min(1, dt * 8); if (!this.an && auf < .02) A = null; for (const k in druck) druck[k].tick(dt); if (!A) return; for (const g of [A.karten, A.links, A.rechts, A.dinge, A.koerbe]) for (const k of g || []) if (k.wackel > 0) k.wackel = Math.max(0, k.wackel - dt * 1.6);
      if (A.art === 'schwing') { A.winkel.tick(dt); if (phase === 'frage') { if (A.zeigt) { A.zeigt += dt; const i = Math.floor((A.zeigt - 1.6) / .62); if (i >= 0 && i < A.n && i >= A.hin) { A.hin = i + 1; A.winkel.v = i % 2 ? -7 : 7; klang.xylo(i * 2); } if (A.zeigt > 2.4 + A.n * .62) { A.zeigt = 0; A.hin = 0; if (fehler >= 2) sage('l_jetzt_du'); } } else if (A.hin && (A.pause += dt) > 1.25 && !zug) pruefeSchwung(); } }
      if (A.flug && (A.flug.t += dt * 3.4) >= 1) A.flug = null; if (A.hilfe_an && phase === 'frage' && Math.random() < dt * 4) { const o = this.richtig(); if (o) steige('stern', o.x + zufall(-60, 60), o.y - 40); }
    },
    /** Was als Nächstes stimmt (für Hilfe, Hinweis und Tests) */
    richtig() {
      if (!A) return null; if (A.art === 'waehle') return kartenOrte().find(o => o.k.ok); if (A.art === 'verbinde') { const o = paarOrte(), a = o.find(q => !q.s && !q.k.fertig); return a && { ...a, zu: o.find(q => q.s && q.k.p === a.k.p) }; }
      if (A.art === 'sortiere') { const a = dingOrte().find(o => o.k.im === null); return a && { ...a, zu: korbOrte().find(q => q.k.p === a.k.p) }; } if (A.art === 'ordne') { const i = A.feld.findIndex((k, i) => k?.z !== A.text[i]); if (i < 0) return null; const a = ordneOrte().find(o => o.k.z === A.text[i] && (o.f < 0 || o.k.z !== A.text[o.f])); return a && { ...a, zu: { x: feldOrt(i)[0], y: feldOrt(i)[1], i } }; } if (A.art === 'gib') { if (A.drin.length < A.n) return gibOrte().find(o => !o.drin); if (A.drin.length > A.n) return gibOrte().find(o => o.drin); const [x, y] = gibFertig(); return { x, y, fertig: true }; } return { x: 800, y: 420, schwing: A.n };
    },
    male() {
      ctx.save(); ctx.globalAlpha = auf; ctx.fillStyle = 'rgba(255,240,230,.72)'; ctx.fillRect(-400, 0, B + 800, H); const l = L(), r = R(); ctx.translate(0, (1 - glatt(auf)) * 90); papier(l + 60, 150, r - l - 120, 850, 70);
      if (A && !['laedt', 'gruss', 'schein', 'nochmal'].includes(phase)) { ctx.save(); if (phase === 'richtig') ctx.globalAlpha *= 1; ({ waehle: maleWaehle, verbinde: maleVerbinde, sortiere: maleSortiere, schwing: maleSchwing, gib: maleGib, ordne: maleOrdne })[A.art](); ctx.restore(); }
      if (phase === 'gruss') { const n = STATIONEN[st].bild, q = 1 + Math.sin(zeit * 2.5) * .02; ctx.save(); ctx.translate(800, 570); ctx.scale(q, q); maleMittig(n, 0, 0, 560); ctx.restore(); }
      if (phase === 'laedt') for (let i = 0; i < 3; i++) { ctx.fillStyle = GARN[i]; ctx.beginPath(); ctx.arc(740 + i * 60, 570 - Math.abs(Math.sin(zeit * 4 + i * .7)) * 34, 15, 0, 7); ctx.fill(); }
      if (phase === 'schein' || phase === 'nochmal') { const a = Math.min(1, t * 2), q = glatt(a) * (1 + Math.sin(zeit * 2.6) * .03); ctx.save(); ctx.translate(800, 470); ctx.rotate(Math.sin(zeit * 1.7) * .05); ctx.scale(q, q); maleMittig('wo_schein', 0, 0, 560); ctx.restore(); }
      if (phase === 'nochmal') for (const [k, x] of [['weiter', 960], ['genug', 640]]) { ctx.save(); ctx.translate(x, 840); const q = f(k).w * (k === 'weiter' ? 1 + Math.sin(zeit * 4) * .035 : 1); ctx.scale(q, q); kreis(0, 0, 104, { an: k === 'weiter' }); if (k === 'weiter') maleMittig(STATIONEN[st].bild, 0, 0, 140); else maleKnopf('zu'); ctx.restore(); }
      if (phase !== 'schein' && phase !== 'nochmal') { papier(stempelOrt(0) - 70, 1040, stempelOrt(STEMPEL - 1) - stempelOrt(0) + 300, 104, 52); for (let i = 0; i < STEMPEL; i++) { const x = stempelOrt(i); ctx.save(); ctx.strokeStyle = '#e3b3a8'; ctx.lineWidth = 4; ctx.setLineDash([8, 7]); ctx.beginPath(); ctx.arc(x, 1092, 31, 0, 7); ctx.stroke(); ctx.restore(); if (i < stempel()) { const q = f('st' + i).w; ctx.save(); ctx.translate(x, 1092); ctx.rotate((i * 1.7 % 1 - .5) * .5); ctx.scale(q, q); maleMittig('wo_stern', 0, 0, 72); ctx.restore(); } } ctx.save(); ctx.globalAlpha *= .5 + .5 * stempel() / STEMPEL; maleMittig('wo_schein', stempelOrt(STEMPEL) + 28, 1092, 132); ctx.restore(); }
      { const [x, y, g] = eule(), q = f('eule').w * (spricht() ? 1 + Math.abs(Math.sin(zeit * 9)) * .04 : 1); ctx.save(); ctx.translate(x, y); ctx.scale(q, q); kreis(0, 0, g); maleMittig('wo_eule', 0, 0, 132); ctx.restore(); } if (phase !== 'nochmal') { const [x, y, g] = zu(), q = f('zu').w; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); kreis(0, 0, g); maleKnopf('zu'); ctx.restore(); } ctx.restore();
    },
    ab(x, y) {
      { const [a, b, g] = zu(); if (phase !== 'nochmal' && Math.hypot(x - a, y - b) < g + 10) { f('zu').v = -4; klang.knopf(); this.schliesse(); return 'zu'; } } { const [a, b, g] = eule(); if (Math.hypot(x - a, y - b) < g + 8) { f('eule').v = -4; klang.eule(); if (phase === 'frage') sage(satz()); else if (phase === 'nochmal') sage('l_weiter'); return 'eule'; } }
      if (phase === 'nochmal') { if (Math.hypot(x - 960, y - 840) < 115) { f('weiter').v = -4; klang.knopf(); phase = 'laedt'; nr = 0; naechste(); return 'weiter'; } if (Math.hypot(x - 640, y - 840) < 115) { klang.knopf(); this.schliesse(); return 'genug'; } return 'schein'; }
      if (phase !== 'frage' || !A) { klang.glitzer(); streue('stern', x, y, 3, { gross: .5 }); return 'warte'; } return ({ waehle: abWaehle, verbinde: abVerbinde, sortiere: abSortiere, schwing: abSchwing, gib: abGib, ordne: abOrdne })[A.art](x, y);
    },
    zieh(x, y) { if (!zug) return; if (A?.art === 'schwing') { const d = x - zug.x; if (Math.abs(d) > 95 && Math.sign(d) !== zug.r) { zug.r = Math.sign(d); zug.x = x; schwung(zug.r); } else if (Math.sign(d) === zug.r || !zug.r) { if (zug.r) zug.x = zug.r > 0 ? Math.max(zug.x, x) : Math.min(zug.x, x); } return; } zug.x = x; zug.y = y; if (Math.hypot(x - zug.x0, y - zug.y0) > 26) zug.weit = true; },
    los(x, y) { const z = zug; zug = null; if (!z || !A || phase !== 'frage') return; if (A.art === 'verbinde') losVerbinde(z, x, y); else if (A.art === 'sortiere') losSortiere(z, x, y); else if (A.art === 'ordne') losOrdne(z, x, y); else if (A.art === 'schwing' && !z.r) schwung(A.hin % 2 ? -1 : 1); },
    hinweis() { if (phase === 'nochmal') return { ort: [960, 840], satz: 'l_weiter' }; if (phase !== 'frage') return null; const o = this.richtig(); if (!o) return null; sage(satz()); return { ort: A.hilfe_an ? [o.x, o.y] : [eule()[0], 1040], satz: null }; },
  };

  /* ---------- Aussuchen ---------- */
  function maleWaehle() {
    const n = A.frage.length, breit = A.frage.map(k => k.t === 'menge' ? Math.max(300, Math.min(5, k.n) * 104 + 40) : k.t === 'kette' ? 1080 : k.t === 'lese' ? 860 : k.t === 'zeichen' ? (k.z === 'plus' || k.z === 'minus' ? 110 : 190) : 300), summe = breit.reduce((a, b) => a + b, 0) + (n - 1) * 20; let x = 800 - summe / 2;
    if (A.katze) { x = 800 - 330; const l = lage(katzeDa()), s = 340 / l.h, kau = phase === 'richtig' ? Math.sin(t * 14) * .02 : 0; ctx.save(); ctx.translate(1020, 580); ctx.scale(s * (1 + kau), s * (1 - kau)); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male(katzeDa()); ctx.restore(); }
    A.frage.forEach((k, i) => { const w = breit[i], q = f(k.id).w, cy = A.perlen != null ? 350 : 410; ctx.save(); ctx.translate(x + w / 2, cy); ctx.scale(q, q); if (k.t === 'wort') { papier(-150, -165, 300, 330, 54); inhalt(k, 0, 0, 330); } else if (k.t === 'menge') { menge(k, 0, 0, w - 30, 330); } else if (k.t === 'lese') { papier(-w / 2, -140, w, 280, 56); schrift(k.text, 0, 0, w * .86, 165); } else inhalt(k, 0, 0, k.t === 'herz' ? 290 : k.t === 'zeichen' ? 300 : 300); ctx.restore(); x += w + 20; });
    if (A.perlen != null) for (let i = 0; i < 10; i++) maleMittig(i < A.perlen ? 'wo_perle' : 'wo_perle2', 800 + (i - 4.5) * 74, 568, 66), i >= A.perlen && !A.hilfe_an && phase === 'frage' && fehler < 1 && deckel(800 + (i - 4.5) * 74, 568);
    if (A.hilfe && (A.hilfe_an || phase === 'richtig')) { const [a, b] = A.hilfe; for (let i = 0; i < (b > 0 ? a + b : a); i++) { ctx.save(); if (b < 0 && i >= a + b) ctx.globalAlpha *= .3; maleMittig(b > 0 && i >= a ? 'wo_perle2' : 'wo_perle', 800 + (i - ((b > 0 ? a + b : a) - 1) / 2) * 76, 590, 68); ctx.restore(); } }
    for (const o of kartenOrte()) { const weg = phase === 'richtig' && o.k.ok && A.katze ? glatt(klemme(t * 1.6, 0, 1)) : 0; ctx.save(); if (weg) { ctx.translate(o.x + (1010 - o.x) * weg, o.y + (520 - o.y) * weg - Math.sin(weg * Math.PI) * 120); const q = 1 - weg * .75; ctx.scale(q, q); ctx.globalAlpha *= 1 - klemme((t - .75) * 4, 0, 1); ctx.translate(-o.x, -o.y); } karte(o.k, o.x, o.y, o.g, { b: o.b, an: o.k.ok && (phase === 'richtig' || A.hilfe_an), blass: phase === 'richtig' && !o.k.ok || o.k.war && !o.k.wackel }); ctx.restore(); }
  }
  function deckel(x, y) { ctx.save(); ctx.fillStyle = '#fff8ee'; ctx.strokeStyle = '#e3b3a8'; ctx.lineWidth = 3; ctx.setLineDash([6, 5]); ctx.beginPath(); ctx.arc(x, y, 33, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
  function abWaehle(x, y) {
    const o = kartenOrte().find(o => Math.abs(x - o.x) < o.b / 2 + 8 && Math.abs(y - o.y) < o.g / 2 + 8); if (!o) { if (y < 640 && A.frage.length) { const k = A.frage.find(k => k.sagt || k.t === 'wort'); if (k?.n || k?.sagt) { f(k.id).v = 4; if (k.t !== 'menge') sprich(k); } klang.punkt(2); return 'frage'; } return null; }
    f(o.k.id).v = -4; if (o.k.ok) { geschafft(); if (A.katze) imRaum(klang.mampf, 700); } else if (!o.k.war || !o.k.wackel) falsch(o.k); return o.k.ok ? 'richtig' : 'falsch';
  }
  /* ---------- Verbinden ---------- */
  function garn(x0, y0, x1, y1, c, wellen = 1) { ctx.save(); ctx.lineCap = 'round'; const d = Math.hypot(x1 - x0, y1 - y0), h = Math.min(60, d * .1) * wellen; const weg = () => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + (x1 - x0) * .35, y0 + h, x0 + (x1 - x0) * .65, y1 + h, x1, y1); ctx.stroke(); }; ctx.strokeStyle = 'rgba(94,56,40,.2)'; ctx.lineWidth = 20; ctx.translate(0, 6); weg(); ctx.translate(0, -6); ctx.strokeStyle = c; ctx.lineWidth = 16; weg(); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 5; ctx.setLineDash([7, 13]); weg(); ctx.restore(); }
  function maleVerbinde() {
    const O = paarOrte(), ort = k => O.find(o => o.k === k); for (const [a, b, c] of A.linien) { const p = ort(a), q = ort(b); garn(p.x + p.b / 2 - 14, p.y, q.x - q.b / 2 + 14, q.y, c); } if (zug) { const p = ort(zug.k), s = p.s ? -1 : 1; garn(p.x + s * (p.b / 2 - 14), p.y, zug.x, zug.y, GARN[A.linien.length % GARN.length]); ctx.fillStyle = GARN[A.linien.length % GARN.length]; ctx.beginPath(); ctx.arc(zug.x, zug.y, 17, 0, 7); ctx.fill(); }
    const hilfe = A.hilfe_an && phase === 'frage' ? O.find(q => !q.s && !q.k.fertig)?.k.p : -1; for (const o of O) { karte(o.k, o.x, o.y, o.g, { b: o.b, an: A.wahl === o.k || o.k === zug?.k || !o.k.fertig && o.k.p === hilfe }); if (A.punkte && o.k.t === 'herz') for (let i = 0; i < o.k.z; i++) { ctx.fillStyle = GARN[o.s ? 1 : 0]; ctx.beginPath(); ctx.arc(o.x + (o.s ? 1 : -1) * (o.g / 2 + 46 + (i % 2) * 26), o.y - 58 + (i >> 1) * 28, 10, 0, 7); ctx.fill(); } }
  }
  function beiPaar(x, y) { return paarOrte().find(o => Math.abs(x - o.x) < o.b / 2 + 14 && Math.abs(y - o.y) < o.g / 2 + 8); }
  function abVerbinde(x, y) { const o = beiPaar(x, y); if (!o) { A.wahl = null; return null; } f(o.k.id).v = -3; if (o.k.fertig) { sprich(o.k); return 'schon'; } if (A.wahl && A.wahl !== o.k && ort2(A.wahl).s !== o.s) { const w = A.wahl; A.wahl = null; paare(w, o.k); return 'paar'; } sprich(o.k); A.wahl = null; zug = { k: o.k, s: o.s, x, y, x0: x, y0: y }; return 'nimm'; }
  function ort2(k) { return paarOrte().find(o => o.k === k); }
  function losVerbinde(z, x, y) { const o = beiPaar(x, y); if (o && o.k !== z.k && o.s !== z.s && !o.k.fertig) return paare(z.k, o.k); if (!z.weit) A.wahl = z.k; else klang.huepf(.6); }
  function paare(a, b) {
    if (ort2(a).s) [a, b] = [b, a]; f(a.id).v = f(b.id).v = 4; if (a.p !== b.p) { b.wackel = a.wackel = 1; return falsch(null); } a.fertig = b.fertig = true; A.linien.push([a, b, GARN[A.linien.length % GARN.length]]); if (A.hilfe_an && A.linien.length < A.links.length) A.hilfe_an = fehler > 3; klang.stern(520 + A.linien.length * 90); const p = ort2(b); streue(A.herzen ? 'herz' : 'stern', p.x, p.y, 8);
    const l = A.lesen ? ['wort_' + a.n] : A.herzen ? ['zehn_' + a.zehn] : [a, b].map(k => k.sagt || 'wort_' + k.n), alle = A.links.every(k => k.fertig); if (alle) { A.fertig = l; geschafft(); } else sage(l);
  }
  /* ---------- Sortieren ---------- */
  function maleSortiere() {
    if (A.zug) { ctx.fillStyle = '#d9b59a'; ctx.fillRect(L() + 100, 906, R() - L() - 200, 10); const o = korbOrte()[0]; maleMittig('wo_lok', o.x - (A.koerbe.length > 2 ? 295 : 390), o.y - 8, 240); }
    const O = dingOrte(), rad = phase === 'richtig' ? t * 60 : 0; ctx.save(); if (A.zug) ctx.translate(-rad * 0, 0); for (const o of O) if (o.fest) maleMittig('wo_' + o.k.n, o.x, o.y, o.g); const hz = A.hilfe_an && phase === 'frage' ? O.find(o => !o.fest)?.k.p : -1;
    for (const o of korbOrte()) { const q = f(o.k.id).w; ctx.save(); ctx.translate(o.x, o.y); ctx.scale(q, q); if (o.k.p === hz) { ctx.shadowColor = '#f0b84c'; ctx.shadowBlur = 45; } maleMittig(A.zug ? 'wo_wagon' : 'wo_korb', 0, A.zug ? 0 : -14, A.zug ? 330 : 330); ctx.shadowColor = 'transparent'; if (A.zug) { papier(-105, -52, 210, 92, 30); boegen(o.k.n, 0, 4, 190, o.k.n, 11); } else { papier(-78, -18, 156, 156, 40); inhalt(o.k, 0, 60, o.k.t === 'wort' ? 150 : 190); } ctx.restore(); } ctx.restore();
    for (const o of O) if (!o.fest && zug?.k !== o.k) karte(o.k, o.x, o.y, o.g); if (zug) { papier(zug.x - 95, zug.y - 135, 190, 190, 40); maleMittig('wo_' + zug.k.n, zug.x, zug.y - 40, 160); }
  }
  function abSortiere(x, y) { const o = dingOrte().find(o => !o.fest && Math.abs(x - o.x) < o.g / 2 + 8 && Math.abs(y - o.y) < o.g / 2 + 14); if (o) { sprich(o.k); zug = { k: o.k, x, y, x0: x, y0: y }; f(o.k.id).v = 3; if (A.wahl && A.wahl !== o.k) A.wahl = null; return 'nimm'; } const k = beiKorb(x, y); if (k) { f(k.k.id).v = -3; if (A.wahl) { const w = A.wahl; A.wahl = null; leg(w, k); return 'leg'; } sprich(k.k); klang.klopf(); return 'korb'; } return null; }
  function beiKorb(x, y) { return korbOrte().find(o => Math.abs(x - o.x) < (A.koerbe.length > 2 ? 195 : 235) && y > 560 && y < 1010); }
  function losSortiere(z, x, y) { const k = beiKorb(x, y); if (z.weit && k) return leg(z.k, k); if (!z.weit) { A.wahl = z.k; z.k.wackel = .3; } else klang.huepf(.6); }
  function leg(k, o) { f(o.k.id).v = 4; if (k.p !== o.k.p) return falsch(k); const i = korbOrte().findIndex(q => q.k === o.k); k.im = i; klang.plumps(.5); streue('stern', o.x, o.y - 110, 7); if (A.hilfe_an) A.hilfe_an = fehler > 3; if (A.dinge.every(d => d.im !== null)) { if (A.zug) klang.tuut(); geschafft(); } else klang.stern(560 + A.dinge.filter(d => d.im !== null).length * 70); }
  /* ---------- Buchstaben in die richtige Reihenfolge bringen ---------- */
  function maleOrdne() {
    const g = ordneMass(), zeigt = A.hilfe_an && phase === 'frage' ? A.feld.findIndex((k, i) => k?.z !== A.text[i]) : -1, naechster = zeigt >= 0 ? ordneOrte().find(o => o.f < 0 && o.k.z === A.text[zeigt])?.k : null; { const q = 1 + (phase === 'richtig' ? Math.abs(Math.sin(t * 6)) * .05 : 0); ctx.save(); ctx.translate(800, 355); ctx.scale(q, q); papier(-165, -165, 330, 330, 54); maleMittig('wo_' + A.wort, 0, 0, 262); ctx.restore(); }
    for (let i = 0; i < A.text.length; i++) { const [x, y] = feldOrt(i); ctx.save(); ctx.fillStyle = i === zeigt ? 'rgba(240,184,76,.28)' : 'rgba(227,179,168,.16)'; ctx.strokeStyle = i === zeigt ? '#f0b84c' : '#e3b3a8'; ctx.lineWidth = i === zeigt ? 9 : 5; ctx.setLineDash([14, 11]); ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x - g / 2, y - g / 2, g, g, 34); else ctx.rect(x - g / 2, y - g / 2, g, g); ctx.fill(); ctx.stroke(); ctx.restore(); if (A.hilfe_an && !A.feld[i]) { ctx.save(); ctx.globalAlpha *= .22; zeichen(A.text[i], x, y, g * .6); ctx.restore(); } }
    for (const o of ordneOrte()) if (zug?.k !== o.k) { const huepf = phase === 'richtig' ? Math.max(0, Math.sin(t * 7 - o.f * .6)) * 26 : 0; karte(o.k, o.x, o.y - huepf, o.g - 12, { an: phase === 'richtig' || o.k === naechster }); } if (zug) karte(zug.k, zug.x, zug.y - 30, g);
  }
  function abOrdne(x, y) { const o = ordneOrte().find(o => Math.abs(x - o.x) < o.g / 2 + 8 && Math.abs(y - o.y) < o.g / 2 + 10); if (!o) { if (Math.abs(x - 800) < 175 && y < 530) { sage('wort_' + A.wort); return 'bild'; } return null; } if (o.k.sagt) sage(o.k.sagt); else klang.punkt(2); f(o.k.id).v = 3; zug = { k: o.k, x, y, x0: x, y0: y }; return 'nimm'; }
  /** Antippen legt den Buchstaben ins nächste freie Feld oder zurück, Ziehen genau dorthin, wo man loslässt. */
  function losOrdne(z, x, y) {
    const F = A.feld, von = F.indexOf(z.k); let i = -1; if (!z.weit) { if (von >= 0) { F[von] = null; klang.huepf(.6); return; } i = F.indexOf(null); } else if (y > 540 && y < 785) { let d = ordneMass() * .75; F.forEach((_, n) => { const e = Math.abs(x - feldOrt(n)[0]); if (e < d) { d = e; i = n; } }); }
    if (von >= 0) F[von] = null; if (i < 0) { klang.huepf(.6); return; } if (F[i] && von >= 0) F[von] = F[i]; F[i] = z.k; klang.plumps(.3); streue('punkt', ...feldOrt(i), 3, { gross: .5 }); if (F.includes(null)) return;
    if (F.every((k, n) => k.z === A.text[n])) return geschafft(); F.forEach((k, n) => { if (k.z !== A.text[n]) { k.wackel = 1; F[n] = null; } }); falsch(null);
  }
  /* ---------- Silben schwingen: Helena schwingt mit ---------- */
  function maleSchwing() {
    const h = welt.helena, q = { x: h.x, y: h.y, s: h.sicht, d: h.dreh }; ctx.save(); ctx.translate(1150, 1000); ctx.rotate(A.winkel.w * .09); ctx.translate(-1150, -1000); Object.assign(h, { x: 1150 + A.winkel.w * 34, y: 1000, sicht: 'vorn', dreh: 1 }); h.male(); ctx.restore(); Object.assign(h, { x: q.x, y: q.y, sicht: q.s, dreh: q.d });
    ctx.save(); ctx.translate(560, 400); ctx.rotate(A.winkel.w * .1); papier(-190, -190, 380, 380, 60); maleMittig('wo_' + A.wort, 0, 0, 310); ctx.restore(); if (phase === 'richtig') boegen(A.n, 560, 800, 620, A.n, 22); else if (A.hin) boegen(Math.max(A.hin, A.zeigt ? A.n : 0), 560, 800, 620, A.hin, 22);
    if (!A.hin && phase === 'frage' && !A.zeigt) { const a = Math.sin(zeit * 2.6); ctx.save(); ctx.strokeStyle = 'rgba(217,105,124,.35)'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.setLineDash([4, 24]); ctx.beginPath(); ctx.arc(560, 660, 170, .35, Math.PI - .35); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#d9697c'; ctx.beginPath(); ctx.arc(560 + 170 * Math.sin(a * 1.1), 660 + 170 * Math.cos(a * 1.1), 22, 0, 7); ctx.fill(); ctx.restore(); }
  }
  function abSchwing(x, y) { if (A.zeigt) return 'schau'; if (x < 760 && y < 600 && !A.hin) { sage('wort_' + A.wort); klang.punkt(1); } zug = { x, y, x0: x, y0: y, r: 0 }; return 'schwing'; }
  function schwung(r) { if (A.zeigt || phase !== 'frage' || A.hin >= 6) return; A.hin++; A.pause = 0; A.winkel.v = r * 8; klang.xylo((A.hin - 1) * 2 % 8); welt.helena.huepf?.(160); streue('punkt', 560 + r * 120, 760, 3, { gross: .5 }); }
  function pruefeSchwung() { if (A.hin === A.n) { A.fertig = ['wort_' + A.wort, 'silben_' + A.n]; return geschafft(); } A.hin = 0; A.pause = 0; fehler++; rundeF++; klang.huepf(.5); if (fehler >= 2) hilf(); else sage(['l_schwing_nochmal', 'wort_' + A.wort]); }
  /* ---------- Genau so viele geben ---------- */
  function maleGib() {
    papier(210, 300, 640, 520, 60); const l = lage(katzeDa()), s = 400 / l.h; ctx.save(); ctx.translate(1190, 720); if (phase === 'richtig') ctx.scale(1 + Math.sin(t * 13) * .02, 1 - Math.sin(t * 13) * .02); ctx.scale(s, s); ctx.translate(-l.x - l.w / 2, -l.y - l.h); male(katzeDa()); ctx.restore(); papier(930, 760, 520, 210, 60);
    papier(1270, 200, 170, 170, 46); zeichen(String(A.n), 1355, 285, 110); for (const o of gibOrte()) { let { x, y, g } = o; if (A.flug?.i === o.i) { const p = glatt(A.flug.t); x = A.flug.x + (x - A.flug.x) * p; y = A.flug.y + (y - A.flug.y) * p - Math.sin(p * Math.PI) * 90; } if (phase === 'richtig' && o.drin) { const p = klemme(t * 1.3 - A.drin.indexOf(o.i) * .09, 0, 1); x += (1190 - x) * p; y += (520 - y) * p; g *= 1 - p * .85; if (p >= 1) continue; } maleMittig('wo_' + A.von, x, y, g); }
    { const [x, y, g] = [gibFertig()[0] - 0, gibFertig()[1], gibFertig()[2]], q = f('gib').w * (A.drin.length === A.n && A.hilfe_an ? 1 + Math.sin(zeit * 6) * .05 : 1); ctx.save(); ctx.translate(x, y); ctx.scale(q, q); kreis(0, 0, g, { an: A.drin.length > 0 }); maleMittig('wo_herz', 0, 0, 96); ctx.restore(); }
  }
  function abGib(x, y) {
    const [a, b, g] = gibFertig(); if (Math.hypot(x - a, y - b) < g + 8) { f('gib').v = -4; if (!A.drin.length) { sage(satz()); return 'leer'; } if (A.drin.length === A.n) { A.fertig = ['zahl_' + A.n]; imRaum(klang.mampf, 300); imRaum(klang.schnurren, 900); geschafft(); return 'richtig'; } fehler++; rundeF++; klang.miau(); const zu_ = A.drin.length > A.n ? 'l_zu_viele' : 'l_zu_wenige'; if (fehler >= 2) A.hilfe_an = true; sage([zu_, 'gib_' + A.n]); return 'falsch'; }
    const o = gibOrte().filter(o => Math.hypot(x - o.x, y - o.y) < Math.max(62, o.g / 2 + 8)).sort((p, q) => Math.hypot(x - p.x, y - p.y) - Math.hypot(x - q.x, y - q.y))[0]; if (!o) { if (x > 1000 && y < 740) { klang.miau(); streue('herz', 1190, 500, 4); return 'katze'; } return null; }
    A.flug = { i: o.i, t: 0, x: o.x, y: o.y }; if (o.drin) { A.drin.splice(A.drin.indexOf(o.i), 1); klang.huepf(.6); } else if (A.drin.length < 10) { A.drin.push(o.i); klang.punkt(A.drin.length); sage('zahl_' + A.drin.length); } return o.drin ? 'zurueck' : 'gib';
  }
}
