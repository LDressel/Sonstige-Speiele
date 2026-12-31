// Strandcafé: Jedes Gericht besteht nur aus Daten. js/kochen.js kennt die Arten von Schritten, hier steht, welches Gericht welche braucht.
// Bilder heißen koch_d_…, {f} wird durch die gewählte Form ersetzt.
import { BELOHNUNG } from './inseln.js';
export const GAESTE_JE_RUNDE = 3;
/** Zutaten. art: stueck = einzeln ablegen, streu = streuen, soße = mit dem Finger auftragen. zahl: darf in genauer Menge gewünscht werden. */
export const ZUTATEN = {
  sahne: { zahl: 1, gross: 1.15 }, erdbeere: { zahl: 1, gross: 1.35 }, banane: { zahl: 1, gross: 1.4 }, blaubeere: { zahl: 1, gross: 1.2 }, schoko: { art: 'sosse' }, streusel: { art: 'streu', bilder: 4, gross: 1.35 }, eis: {},
  ketchup: { art: 'sosse' }, senf: { art: 'sosse' }, gurke: { zahl: 1, gross: 1.2 }, zwiebel: { gross: 1.15 },
  bratling: {}, salat: { gross: 1.25 }, tomate: { zahl: 1, gross: 1.25 }, kaese: { bilder: 2, gross: 1.3 }, sosse: { art: 'sosse' },
  salami: { zahl: 1, gross: 1.15 }, pilz: { zahl: 1, gross: 1.2 }, paprika: { zahl: 1, gross: 1.3 }, olive: { zahl: 1, gross: 1.4 }, ananas: { zahl: 1, gross: 1.2 }, basilikum: { zahl: 1, gross: 1.1 },
  hack: { gross: 1.3 }, bohnen: { gross: 1.35 }, mais: { gross: 1.3 },
};
/** Gerichte. boden: worauf belegt wird; art: flach = von oben, stapel = Burger, falte = Taco; flaeche: Halbachsen des Belags; immer: gehört jedes Mal dazu. */
export const GERICHTE = {
  waffel: {
    art: 'flach', form: ['herz', 'stern'], falscheForm: 'koch_falsch_form', boden: ['teller', 'waffel_{f}'], flaeche: [172, 165], zutaten: ['sahne', 'erdbeere', 'banane', 'blaubeere', 'schoko', 'streusel', 'eis'],
    schritte: [
      { art: 'kreisen', satz: 'koch_ruehren', unter: ['schuessel_1'], danach: ['schuessel_2'], werkzeug: 'besen', mal: 4 },
      { art: 'form', satz: 'koch_form', bild: 'waffel_{f}' },
      { art: 'ziehen', satz: 'koch_giessen', unter: ['eisen_{f}_0'], offen: 'deckel_{f}', ding: 'kelle', ton: 'blubb' },
      { art: 'tippen', satz: 'koch_klappen', unter: ['eisen_{f}_1'], offen: 'deckel_{f}', ton: 'plumps' },
      { art: 'warten', satz: 'koch_backt', unter: ['eisen_{f}_1', 'deckel_{f}'], dauer: 4 },
      { art: 'tippen', satz: 'koch_oeffnen', unter: ['eisen_{f}_1', 'deckel_{f}'], dampf: true, ton: 'zauber' },
      { art: 'belegen', satz: 'koch_belegen' },
    ],
  },
  hotdog: {
    art: 'flach', boden: ['teller', 'brot', 'wurst_1'], flaeche: [205, 72], zutaten: ['ketchup', 'senf', 'gurke', 'zwiebel'],
    schritte: [
      { art: 'warten', satz: 'koch_wurst', unter: ['pfanne', 'wurst_0'], dauer: 3, brutzelt: true },
      { art: 'wenden', satz: 'koch_wenden', unter: ['pfanne'], ding: 'wurst_0', danach: 'wurst_1' },
      { art: 'warten', unter: ['pfanne', 'wurst_1'], dauer: 2.5, brutzelt: true },
      { art: 'ziehen', satz: 'koch_legen', unter: ['teller', 'brot'], ding: 'wurst_1', aus: 'pfanne', ton: 'plumps' },
      { art: 'belegen', satz: 'koch_belegen' },
    ],
  },
  burger: {
    art: 'stapel', boden: ['b_unten'], deckel: 'b_oben', reihe: true, immer: ['bratling'], zutaten: ['bratling', 'salat', 'tomate', 'kaese', 'gurke', 'sosse'], hoehe: { boden: 50, bratling: 42, salat: 17, tomate: 23, kaese: 11, gurke: 19, sosse: 13 },
    schritte: [
      { art: 'warten', satz: 'koch_bratling', unter: ['pfanne', 'brat_0'], dauer: 3, brutzelt: true },
      { art: 'wenden', satz: 'koch_wenden', unter: ['pfanne'], ding: 'brat_0', danach: 'brat_1' },
      { art: 'warten', unter: ['pfanne', 'brat_1'], dauer: 2.5, brutzelt: true },
      { art: 'belegen', satz: 'koch_stapeln' },
    ],
  },
  pizza: {
    art: 'flach', boden: ['brett', 'p_teig', 'p_sosse'], gebacken: ['brett', 'p_boden', 'p_sosse'], flaeche: [185, 180], immer: ['kaese'], streut: ['kaese'], zutaten: ['kaese', 'salami', 'pilz', 'paprika', 'olive', 'ananas', 'basilikum'],
    schritte: [
      { art: 'rollen', satz: 'koch_rollen', unter: ['brett'], ding: 'teigkugel', danach: 'p_teig', werkzeug: 'nudelholz', weg: 2100 },
      { art: 'streichen', satz: 'koch_streichen', unter: ['brett', 'p_teig'], ding: 'p_sosse' },
      { art: 'belegen', satz: 'koch_pizza', weiter: 'ofen_0', weiterSatz: 'koch_ofenknopf' },
      { art: 'ziehen', satz: 'koch_ofen', unter: ['ofen_2'], ding: 'gericht', ton: 'tuer' },
      { art: 'warten', satz: 'koch_backt', unter: ['ofen_1'], dauer: 4 },
      { art: 'tippen', satz: 'koch_raus', unter: ['ofen_1'], dampf: true, ton: 'ring', gebacken: true },
      { art: 'schneiden', satz: 'koch_schneiden', werkzeug: 'schneider', mal: 3 },
      { art: 'belegen', satz: 'koch_glocke' },
    ],
  },
  taco: {
    art: 'falte', form: ['hart', 'weich'], falscheForm: 'koch_falsch_schale', boden: ['teller'], hinten: 'taco_{f}_hinten', vorn: 'taco_{f}_vorn', flaeche: [185, 80], zutaten: ['hack', 'bohnen', 'mais', 'salat', 'tomate', 'kaese', 'sosse'],
    schritte: [
      { art: 'form', satz: 'koch_schale', bild: 'taco_{f}' },
      { art: 'belegen', satz: 'koch_fuellen' },
    ],
  },
};
/** Schwierigkeit nach gespielten Runden: Zahl der gewünschten Zutaten, Mengen („drei Erdbeeren“), Reihenfolge beim Burger. */
export const STUFEN = [{ n: 2 }, { n: 2 }, { n: 3 }, { n: 3 }, { n: 3, menge: 1 }, { n: 4, menge: 1 }, { n: 4, menge: 1, reihe: 1 }, { n: 5, menge: 2, reihe: 1 }];
export const stufe = runden => STUFEN[Math.min(runden, STUFEN.length - 1)], MENGEN = [2, 3, 4];
/** 1 bis 3 Münzen: je öfter es gleich beim ersten Mal stimmt, desto mehr. */
export const kochLohn = gleichRichtig => Math.min(BELOHNUNG.hoechstens, Math.max(1, gleichRichtig));
const zieh = l => l[Math.floor(Math.random() * l.length)], mische = l => l.map(v => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(v => v[1]);
/** Ein Wunsch: { g: Gericht, f: Form, z: [{ n, m }], reihe }. m = genaue Menge oder 0. */
export function wunsch(g, S) {
  const G = GERICHTE[g], fest = G.immer || [], z = mische([...fest, ...mische(G.zutaten.filter(n => !fest.includes(n))).slice(0, S.n - fest.length)]).map(n => ({ n, m: 0 }));
  if (S.menge && G.art !== 'stapel') mische(z.filter(q => ZUTATEN[q.n].zahl && !G.streut?.includes(q.n))).slice(0, S.menge).forEach(q => { q.m = zieh(MENGEN); });
  return { g, f: G.form ? zieh(G.form) : null, z, reihe: !!(G.reihe && S.reihe) };
}
/** Drei verschiedene Gerichte, in der allerersten Runde zuerst eine Waffel. zuerst = { gericht, form }: Wunsch aus der Sprechblase. */
export function speisekarte(runden, zuerst) { const l = mische(Object.keys(GERICHTE)); if (!runden) l.sort((a, b) => (b === 'waffel') - (a === 'waffel')); if (zuerst) l.sort((a, b) => (b === zuerst.gericht) - (a === zuerst.gericht)); const k = l.slice(0, GAESTE_JE_RUNDE).map(g => wunsch(g, stufe(runden))); if (zuerst?.form) k[0].f = zuerst.form; return k; }
/** Vergleicht das Essen mit dem Wunsch und nennt den ersten Unterschied, sonst null. */
export function pruefe(d, w) {
  const G = GERICHTE[w.g], zahl = n => d.belag.filter(b => b.n === n).length;
  if (d.f !== w.f) return { art: 'form' };
  for (const q of w.z) if (!zahl(q.n)) return { art: 'fehlt', n: q.n };
  for (const b of d.belag) if (!w.z.some(q => q.n === b.n)) return { art: 'zuviel', n: b.n };
  for (const q of w.z) if (q.m && zahl(q.n) !== q.m) return { art: 'menge', n: q.n, m: q.m, viel: zahl(q.n) > q.m };
  if (w.reihe && d.belag.map(b => b.n).filter((n, i, l) => n !== l[i - 1]).join() !== w.z.map(q => q.n).join()) return { art: 'reihe' };
  return null;
}
// ---------- Café-Insel draußen
export const CAFE = { haus: [600, 800, .92], tisch: [1185, 905, .82], tafel: [232, 905, .95], boje: [1455, 800, .7] };
