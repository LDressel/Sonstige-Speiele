// Denkt sich die Aufgaben der Filzschule aus. Jede Aufgabe ist ein einfaches Objekt, gezeichnet und bedient wird sie in lernen.js.
// art: waehle (Frage und Karten) | verbinde (Paare) | sortiere (in Körbe oder Waggons) | schwing | gib (genaue Anzahl)
// Karte: { t: 'wort', n } | { t: 'zeichen', z } | { t: 'menge', n, von } | { t: 'bogen', n } | { t: 'herz', z }
import { stand } from './kern.js';
import { WOERTER, REIME, ANLAUTE, NUR_HOEREN, TABELLE, AEHNLICH, ZAEHLBAR, MIT_ARTIKEL } from '../daten/woerter.js';

const ganz = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), zieh = l => l[Math.floor(Math.random() * l.length)];
export const mische = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
const MERKE = 60;
/** Merkt sich, was zuletzt dran war. Solange es geht, kommt etwas anderes. */
export function gesehen(...n) { const z = stand.schule.zuletzt; for (const k of n) { const i = z.indexOf(k); if (i >= 0) z.splice(i, 1); z.push(k); } while (z.length > MERKE) z.shift(); }
/** n Stück aus l, am längsten nicht Gesehenes zuerst, sonst zufällig. */
export function frisch(l, n = 1, tun = true) { const z = stand.schule.zuletzt, a = mische(l).sort((a, b) => Math.max(-1, z.indexOf(a) - 12) - Math.max(-1, z.indexOf(b) - 12)).slice(0, n); if (tun) gesehen(...a); return n === 1 ? a[0] : a; }
const wort = n => ({ t: 'wort', n }), zahl = z => ({ t: 'zeichen', z: String(z), sagt: 'zahl_' + z }), buchstabe = b => ({ t: 'zeichen', z: b, sagt: 'laut_' + b.toLowerCase() }), menge = (n, von) => ({ t: 'menge', n, von, sagt: 'zahl_' + n });
const reimt = (a, b) => WOERTER[a].r && WOERTER[a].r === WOERTER[b].r, alle = Object.keys(WOERTER), einzeln = alle.filter(k => !MIT_ARTIKEL.includes(k));
/** Wörter, die sich weder auf das Wort noch untereinander reimen. */
function fremde(ausser, n, pool = alle) { const aus = []; for (const k of frisch(pool, pool.length, false)) { if (ausser.includes(k) || aus.includes(k) || [...ausser, ...aus].some(q => reimt(q, k))) continue; aus.push(k); if (aus.length === n) break; } gesehen(...aus); return aus; }
const gruppen = min => Object.keys(REIME).filter(r => REIME[r].length >= min), waehleGruppe = (min, n = 1) => { const g = frisch(gruppen(min).map(r => '~' + r), n); return n === 1 ? g.slice(1) : g.map(r => r.slice(1)); };
const auswahl = (richtig, falsch) => { const k = mische([{ ...richtig, ok: true }, ...falsch]); return k; };
/* ---------- Anlaute ---------- */
const passt = (a, b, st) => a !== b && (st > 1 || !AEHNLICH.includes([a, b].sort().join('')) && !AEHNLICH.includes([b, a].sort().reverse().join('')));
const vorrat = (b, st, sehen = true) => ANLAUTE[b].filter(n => (st > 0 || WOERTER[n].leicht) && (!sehen || !NUR_HOEREN.includes(n)));
/** n Buchstaben, die gut zu unterscheiden sind und je mindestens min Wörter haben. */
function buchstaben(n, st, min = 1) { const aus = []; for (const b of frisch(Object.keys(TABELLE).filter(b => vorrat(b, st).length >= min).map(b => '#' + b), 99, false).map(b => b.slice(1))) { if (aus.every(a => passt(a, b, st))) aus.push(b); if (aus.length === n) break; } gesehen(...aus.map(b => '#' + b)); return aus; }
const mit = (b, st, n = 1) => frisch(vorrat(b, st), n);
/** Wörter mit gleichem Anlaut, die sich nicht auch noch reimen. */
const gleiche = (b, st) => { const a = mit(b, st), l = vorrat(b, st).filter(k => k !== a && !reimt(a, k)); return [a, frisch(l.length ? l : vorrat(b, st).filter(k => k !== a))]; };
/* ---------- Zahlen ---------- */
const nahe = (r, n, a = 0, b = 10) => { const l = []; for (let d = 1; l.length < n && d < 11; d++) for (const z of mische([r - d, r + d])) if (z >= a && z <= b && l.length < n) l.push(z); return l; };
const zahlen = (r, st, a = 0) => { const k = [r, ...nahe(r, st ? 3 : 2, a)].sort((x, y) => x - y); return k.map(z => ({ ...zahl(z), ok: z === r })); };
/** Zahl, die nicht gerade eben dran war. */
const zahlVon = (a, b, was) => +frisch(Array.from({ length: b - a + 1 }, (_, i) => was + (a + i))).slice(was.length);

/* ---------- Lesen: Großbuchstaben, nur lautgetreue Wörter (geschrieben, wie man sie hört), höchstens zwei Silben ---------- */
const GROSS = Object.fromEntries(alle.map(k => [k, WOERTER[k].wort.toUpperCase()])), NICHT_LAUTGETREU = /SCH|CH|CK|IE|EI|EU|^ST|^SP|PF|TZ|QU|NG|NK|[VCXYÄÖÜß]|(.)\1|[AEIOU]H|[BDG]$|ER$/;
const GLEICHES = [['taube', 'vogel', 'ente', 'huhn'], ['torte', 'kuchen'], ['tuch', 'decke', 'teppich'], ['hut', 'krone'], ['tonne', 'dose', 'eimer'], ['tanne', 'baum'], ['rose', 'blume'], ['sofa', 'bank', 'stuhl'], ['teddy', 'baer', 'puppe'], ['schuh', 'stiefel'], ['tasche', 'koffer', 'korb']];   // Bilder, die man verwechseln kann
const lesbar = (von, bis, silben = 2) => alle.filter(k => WOERTER[k].s <= silben && !NICHT_LAUTGETREU.test(GROSS[k]) && GROSS[k].length >= von && GROSS[k].length <= bis);
const lese = n => ({ t: 'lese', n, text: GROSS[n] });
/** n Wörter, die man an Bild und Schrift gut unterscheiden kann. Am Anfang fängt jedes mit einem anderen Buchstaben an. */
function leseWoerter(n, st) { const aus = []; for (const k of frisch(lesbar(3, 4 + st), 999, false)) { if (aus.some(a => GLEICHES.some(g => g.includes(a) && g.includes(k)) || (st < 2 && GROSS[a][0] === GROSS[k][0]))) continue; aus.push(k); if (aus.length === n) break; } gesehen(...aus); return aus; }
/** Bei der letzten Stufe sehen sich die falschen Wörter ähnlich: gleicher Anfang oder gleiches Ende. */
function leseAuswahl(st) { const w = leseWoerter(st ? 4 : 3, st); if (st < 2) return w; const a = GROSS[w[0]], nah = mische(lesbar(3, 6).filter(k => k !== w[0] && !GLEICHES.some(g => g.includes(k) && g.includes(w[0])) && (GROSS[k][0] === a[0] || GROSS[k].slice(-3) === a.slice(-3)))).slice(0, 2); return [w[0], ...new Set([...nah, ...w.slice(1)])].slice(0, 4); }

export const AUFGABEN = {
  les_verbinde(st) { const w = leseWoerter(3 + (st > 0), st); return { art: 'verbinde', lesen: true, sagt: ['l_les_verbinde'], links: w.map((n, i) => ({ ...wort(n), p: i })), rechts: mische(w.map((n, i) => ({ ...lese(n), p: i }))) }; },
  les_wort(st) { const w = leseAuswahl(st); return { art: 'waehle', lesen: true, frage: [wort(w[0])], sagt: ['wort_' + w[0], 'l_les_wort'], karten: auswahl(lese(w[0]), w.slice(1).map(lese)), fertig: ['wort_' + w[0]] }; },
  les_bild(st) { const w = leseAuswahl(st); return { art: 'waehle', lesen: true, frage: [lese(w[0])], sagt: ['l_les_bild'], karten: auswahl(wort(w[0]), w.slice(1).map(wort)), fertig: ['wort_' + w[0]] }; },
  les_ordne(st) { const n = frisch(lesbar(st > 1 ? 5 : 4, 4 + st, 3)), text = GROSS[n]; let l; do l = mische([...text]); while (l.join('') === text); return { art: 'ordne', lesen: true, wort: n, text, dinge: l.map(z => ({ t: 'zeichen', z, sagt: TABELLE[z] ? 'laut_kurz_' + z.toLowerCase() : null })), sagt: ['wort_' + n, 'l_les_ordne'], fertig: ['wort_' + n] }; },
  reim_was(st) { const [a, b] = frisch(REIME[waehleGruppe(2)], 2); return { art: 'waehle', frage: [wort(a)], sagt: ['wort_' + a, 'l_reim_was'], karten: auswahl(wort(b), fremde([a, b], st ? 3 : 2).map(wort)), fertig: ['wort_' + a, 'wort_' + b] }; },
  reim_katze(st) { const [a, b] = frisch(REIME[waehleGruppe(2)], 2); return { art: 'waehle', katze: true, frage: [wort(a)], sagt: ['wort_' + a, 'l_reim_katze'], karten: auswahl(wort(b), fremde([a, b], st ? 3 : 2).map(wort)), fertig: ['wort_' + a, 'wort_' + b] }; },
  reim_nicht(st) { const drei = st > 1 && Math.random() < .5, g = frisch(REIME[waehleGruppe(drei ? 3 : 2)], drei ? 3 : 2), f = fremde(g, 1)[0]; return { art: 'waehle', frage: [], sagt: ['l_reim_nicht'], karten: auswahl(wort(f), g.map(wort)), fertig: g.map(n => 'wort_' + n), vorlesen: true }; },
  reim_paare(st) { const n = 3 + (st > 0), g = waehleGruppe(2, n).map(r => frisch(REIME[r], 2)); return { art: 'verbinde', sagt: ['l_reim_paare'], links: g.map(([a], i) => ({ ...wort(a), p: i })), rechts: mische(g.map(([, b], i) => ({ ...wort(b), p: i }))) }; },
  reim_korb(st) { const g = waehleGruppe(3, 2).map(r => frisch(REIME[r], 3)); return { art: 'sortiere', sagt: ['l_reim_korb'], koerbe: g.map(([a], i) => ({ ...wort(a), p: i })), dinge: mische(g.flatMap(([, b, c], i) => [{ ...wort(b), p: i }, { ...wort(c), p: i }])) }; },
  schwing(st) { const n = st ? ganz(1, 4) : ganz(1, 3), a = frisch(einzeln.filter(k => WOERTER[k].s === n)); return { art: 'schwing', wort: a, n, sagt: ['wort_' + a, 'l_schwing'] }; },
  silben_zug(st) { const z = st > 1 ? [1, 2, 3] : st ? mische([1, 2, 3]).slice(0, 2).sort() : zieh([[1, 2], [1, 3]]), je = st > 1 ? 2 : 2; return { art: 'sortiere', zug: true, sagt: ['l_silben_zug'], koerbe: z.map((n, i) => ({ t: 'bogen', n, p: i, sagt: 'silben_' + n })), dinge: mische(z.flatMap((n, i) => frisch(einzeln.filter(k => WOERTER[k].s === n), je).map(k => ({ ...wort(k), p: i })))) }; },
  silben_zahl(st) { const a = frisch(einzeln.filter(k => WOERTER[k].s <= (st > 1 ? 4 : 3))), s = WOERTER[a].s; return { art: 'waehle', frage: [wort(a)], sagt: ['wort_' + a, 'l_silben_zahl'], karten: Array.from({ length: st > 1 ? 4 : 3 }, (_, i) => ({ t: 'bogen', n: i + 1, sagt: 'silben_' + (i + 1), ok: i + 1 === s })), fertig: ['wort_' + a, 'silben_' + s] }; },
  silben_lang(st) { const s = st > 1 ? 3 : ganz(3, 4), a = frisch(einzeln.filter(k => WOERTER[k].s === s)), k = frisch(einzeln.filter(k => WOERTER[k].s <= (st > 1 ? 2 : 1)), st ? 3 : 2); return { art: 'waehle', frage: [], vorlesen: true, sagt: ['l_silben_lang'], karten: auswahl(wort(a), k.map(wort)), fertig: ['wort_' + a, 'silben_' + s] }; },
  an_gleich(st) { const [b] = buchstaben(1, st, 3), [a, c] = gleiche(b, st), f = buchstaben(st ? 5 : 4, st).filter(x => passt(b, x, st)).slice(0, st ? 3 : 2).map(x => mit(x, st)); return { art: 'waehle', frage: [wort(a)], sagt: ['wort_' + a, 'l_an_gleich'], karten: auswahl(wort(c), f.map(wort)), fertig: ['wort_' + a, 'wort_' + c] }; },
  an_nicht(st) { const [b] = buchstaben(1, st, 4), g = frisch(vorrat(b, st), st > 1 ? 3 : 2), [f] = buchstaben(6, st).filter(x => passt(b, x, st)).map(x => mit(x, st)); return { art: 'waehle', frage: [], vorlesen: true, sagt: ['l_an_nicht'], karten: auswahl(wort(f), g.map(wort)), fertig: g.map(n => 'wort_' + n) }; },
  an_buchstabe(st) { const B = buchstaben(st ? 4 : 3, st), a = mit(B[0], st); return { art: 'waehle', frage: [wort(a)], sagt: ['wort_' + a, 'l_an_buchstabe'], karten: auswahl(buchstabe(B[0]), B.slice(1).map(buchstabe)), fertig: ['wort_' + a, 'laut_' + B[0].toLowerCase()] }; },
  an_bild(st) { const B = buchstaben(st > 1 ? 4 : 3, st), k = B.map(b => mit(b, st)); return { art: 'waehle', frage: [buchstabe(B[0])], sagt: ['laut_' + B[0].toLowerCase(), 'l_an_bild'], karten: auswahl(wort(k[0]), k.slice(1).map(wort)), fertig: ['wort_' + k[0]] }; },
  an_verbinde(st) { const B = buchstaben(3 + (st > 0) + (st > 1), st); return { art: 'verbinde', sagt: ['l_an_verbinde'], links: B.map((b, i) => ({ ...wort(mit(b, st)), p: i })), rechts: mische(B.map((b, i) => ({ ...buchstabe(b), p: i }))) }; },
  an_korb(st) { const n = st > 1 ? 3 : 2, B = buchstaben(n, st, 3); return { art: 'sortiere', sagt: ['l_an_korb'], koerbe: B.map((b, i) => ({ ...buchstabe(b), p: i })), dinge: mische(B.flatMap((b, i) => mit(b, st, n > 2 ? 2 : 2 + (st > 0)).map(k => ({ ...wort(k), p: i })))) }; },
  an_paare(st) { const B = buchstaben(3 + (st > 1), st, 3).map(b => gleiche(b, st)); return { art: 'verbinde', sagt: ['l_an_paare'], links: B.map(([a], i) => ({ ...wort(a), p: i })), rechts: mische(B.map(([, b], i) => ({ ...wort(b), p: i }))) }; },
  zaehl(st) { const n = zahlVon(1, st ? 10 : 6, 'n'), v = frisch(ZAEHLBAR); return { art: 'waehle', frage: [menge(n, v)], sagt: ['l_zaehl'], karten: zahlen(n, st, 1), fertig: ['zahl_' + n], n }; },
  gib(st) { const n = zahlVon(st ? 3 : 2, st ? 10 : 5, 'n'), v = frisch(['fisch', 'keks', 'erdbeere', 'kaese', 'bonbon', 'maus', 'muffin_']).replace('muffin_', 'herz'); return { art: 'gib', n, von: v, vorrat: Math.min(12, n + ganz(2, 4)), sagt: ['gib_' + n] }; },
  mehr(st, weniger = false) { const v = frisch(ZAEHLBAR, 2), a = ganz(1, st ? 10 : 6); let b; do b = ganz(1, st ? 10 : 6); while (b === a || (!st && Math.abs(a - b) < 2)); const ok = weniger ? Math.min(a, b) : Math.max(a, b); return { art: 'waehle', gross: true, frage: [], sagt: [weniger ? 'l_weniger' : 'l_mehr'], karten: [a, b].map((n, i) => ({ ...menge(n, st > 1 ? v[i] : v[0]), ok: n === ok })), fertig: ['zahl_' + ok] }; },
  weniger(st) { return AUFGABEN.mehr(st, true); },
  zahl_paare(st) { const n = 3 + (st > 0), z = frisch(Array.from({ length: st ? 10 : 6 }, (_, i) => 'n' + (i + 1)), n).map(z => +z.slice(1)), v = frisch(ZAEHLBAR, n); return { art: 'verbinde', sagt: ['l_zahl_paare'], links: z.map((k, i) => ({ ...menge(k, v[i]), p: i })), rechts: mische(z.map((k, i) => ({ ...zahl(k), p: i }))) }; },
  plus(st) { const s = zahlVon(st ? 4 : 2, [5, 8, 10][st], 'n'), a = ganz(1, s - 1), v = frisch(ZAEHLBAR); return { art: 'waehle', frage: [menge(a, v), { t: 'zeichen', z: 'plus' }, menge(s - a, v)], sagt: ['l_plus'], karten: zahlen(s, st, 1), fertig: ['zahl_' + a, 'und', 'zahl_' + (s - a), 'sind', 'zahl_' + s] }; },
  minus(st) { const a = zahlVon(3, [5, 8, 10][st], 'n'), b = ganz(1, a - 1), v = frisch(ZAEHLBAR); return { art: 'waehle', frage: [{ ...menge(a, v), weg: b }], sagt: ['l_minus'], karten: zahlen(a - b, st, 0), fertig: ['zahl_' + (a - b)] }; },
  rechne(st) { const plus = Math.random() < .5, s = ganz(4, 10), a = ganz(1, s - 1); return { art: 'waehle', frage: plus ? [zahl(a), { t: 'zeichen', z: 'plus' }, zahl(s - a)] : [zahl(s), { t: 'zeichen', z: 'minus' }, zahl(a)], sagt: [plus ? 'l_rechne_plus' : 'l_rechne_minus'], karten: zahlen(plus ? s : s - a, st), fertig: ['zahl_' + (plus ? s : s - a)], hilfe: plus ? [a, s - a] : [s, -a] }; },
  reihe(st) { const l = st > 1 ? 5 : 4, a = ganz(st > 1 ? 0 : 1, 10 - l + 1), i = ganz(st ? 0 : 1, l - 1), ab = st > 1 && Math.random() < .4; let r = Array.from({ length: l }, (_, k) => a + k); if (ab) r.reverse(); const f = r[i]; return { art: 'waehle', frage: r.map((z, k) => k === i ? { t: 'zeichen', z: 'frage', luecke: String(f) } : zahl(z)), sagt: ['l_reihe'], karten: zahlen(f, st), fertig: r.map(z => 'zahl_' + z) }; },
  ve_paare(st) { const n = 3 + (st > 0), z = frisch(['v0', 'v1', 'v2', 'v3', 'v4', 'v5'].filter(k => st || k !== 'v0'), n).map(k => { const a = +k.slice(1); return Math.random() < .5 ? [a, 10 - a] : [10 - a, a]; }); return { art: 'verbinde', herzen: true, punkte: st === 0, sagt: ['l_ve_paare'], links: z.map(([a], i) => ({ t: 'herz', z: a, p: i, sagt: 'zahl_' + a, zehn: Math.min(a, 10 - a) })), rechts: mische(z.map(([, b], i) => ({ t: 'herz', z: b, p: i, sagt: 'zahl_' + b, zehn: Math.min(b, 10 - b) }))) }; },
  ve_luecke(st) { const a = zahlVon(st ? 0 : 1, st ? 10 : 9, 'v'); return { art: 'waehle', frage: [{ t: 'herz', z: a, sagt: 'zahl_' + a }, { t: 'herz', z: null, luecke: 10 - a }], perlen: st < 2 ? a : null, sagt: ['zahl_' + a, 'l_ve_luecke'], karten: zahlen(10 - a, st).map(k => ({ ...k, t: 'herz', z: +k.z })), fertig: ['zehn_' + Math.min(a, 10 - a)] }; },
  ve_perlen(st) { const a = zahlVon(st ? 1 : 3, 9, 'v'); return { art: 'waehle', frage: [{ t: 'kette', n: a }], sagt: ['l_ve_perlen'], karten: zahlen(10 - a, st), fertig: ['zehn_' + Math.min(a, 10 - a)] }; },
};
