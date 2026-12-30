// Bootsfahrt: Preise, Belohnungen und Plätze auf der Seekarte. Reihenfolge = Reihenfolge beim Freikaufen.
export const INSELN = [
  { n: 'palmeninsel', szene: 'palmeninsel', preis: 10, x: 330, y: 745 },
  { n: 'kroneninsel', szene: 'kroneninsel', preis: 15, x: 805, y: 655 },
  { n: 'cafeinsel', szene: 'cafeinsel', preis: 20, x: 1285, y: 745 },
];
export const BELOHNUNG = { hoechstens: 3 };                 // Münzen je Runde in jedem Inselspiel
export const BOOT = { start: [800, 965], x: [250, 1420], y: [715, 975] };
// Tiere und Funde im Meer: Platz, Klang, Satz
export const MEER = {
  delfin: { x: 560, y: 885, klang: 'quietsch', satz: ['meer_delfin'] },
  wal: { x: 1140, y: 905, g: .85, klang: 'wasser', satz: ['meer_wal'] },
  schildkroete: { x: 1450, y: 985, klang: 'blubb', satz: ['meer_schildkroete'] },
  flasche: { x: 640, y: 770, g: .62, klang: 'papier', satz: ['meer_post1', 'meer_post2'] },
  moewe: { x: 1130, y: 330, klang: 'vogel', satz: ['meer_moewe'] },
  fisch: { x: 1045, y: 735, g: 1.5, klang: 'blubb', satz: null }, fisch2: { x: 300, y: 930, g: 1.5, klang: 'blubb', satz: null },
};
// ---------- Palmeninsel: Strand
export const PALMEN = [                                       // Fuß der Palme, Versatz bis zur Krone
  { n: 'palme1', x: 130, y: 885, g: .87, dx: 170, dy: -500 }, { n: 'palme2', x: 385, y: 920, dx: 182, dy: -430 }, { n: 'palme3', x: 665, y: 935, dx: 138, dy: -288 },
];
export const SPRUENGE = ['bombe', 'dreh', 'stern'];            // abwechselnd
export const FAENGE = [                                        // tier: kommt in den Eimer und wird wieder freigelassen; oft: Häufigkeit
  { n: 'fisch_orange', tier: 1, oft: 3 }, { n: 'fisch_blau', tier: 1, oft: 3 }, { n: 'fisch_rosa', tier: 1, oft: 3 }, { n: 'kugelfisch', tier: 1, oft: 2 }, { n: 'krebs', tier: 1, oft: 2 }, { n: 'seestern', tier: 1, oft: 2 },
  { n: 'stiefel', oft: 2 }, { n: 'muschel', oft: 2 }, { n: 'kiste', oft: 1 },
];
export const ANGELN = { runde: 5, warten: [1.4, 3.6], wackeln: 3.6 };
/** 1 bis 3 Münzen: je bunter der Fang, desto mehr. */
export const angelLohn = verschieden => Math.min(BELOHNUNG.hoechstens, Math.max(1, verschieden - 1));
// ---------- Palmeninsel: Camp. max: so viele davon, farben: antippen wechselt, sitz: [Höhe der Füße, Schnitt] für Puppen, licht: leuchtet abends
export const CAMP = {
  zelt: { max: 2, farben: 4 }, feuer: { max: 1 }, stamm: { max: 4, sitz: [16, -58] }, haengematte: { max: 1, sitz: [-52, -96], vorn: 'haengematte_v' }, lichterkette: { max: 3, licht: 1 }, fahne: { max: 3, farben: 4 }, laterne: { max: 4, licht: 1 }, kissen: { max: 5, farben: 3, flach: 1 }, decke: { max: 2, flach: 1 },
};
