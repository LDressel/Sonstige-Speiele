// Wünsche der Puppen. art: ding (etwas in einem Zimmer antippen) | katze (streicheln) | kleid (der Puppe anziehen) | eis (am Eisstand machen)
//   boot, springen, angeln, marsh, tanzen: auf den Inseln | essen: Gericht (und Form) in der Strandküche, dort kommt der Wunsch als erster Gast
// insel: erst, wenn diese Insel freigekauft ist | moebel: nur, solange dieses Möbel im Schlosszimmer steht
// Ein Wunsch taucht nur auf, wenn man ihn schon erfüllen kann.
export const WUENSCHE = {
  baden: { art: 'ding', ort: 'bad', ding: ['wanne', 'schaum'], bild: 'symbol_baden', muenzen: 2 },
  schlafen: { art: 'ding', ort: 'kinderzimmer', ding: ['lampe'], bild: 'symbol_schlafen', muenzen: 2 },
  kuchen: { art: 'ding', ort: 'esszimmer', ding: ['kuchen'], bild: 'symbol_kuchen', muenzen: 3 },
  musik: { art: 'ding', ort: 'wohnzimmer', ding: ['platte'], bild: 'symbol_musik', muenzen: 2 },
  katze: { art: 'katze', ort: 'katzenzimmer', bild: 'ganz_tiger', muenzen: 2 },
  krone: { art: 'kleid', ort: 'ankleide', stueck: 'hut_krone', platz: 'kopf', muenzen: 3 },
  sonnenhut: { art: 'kleid', ort: 'ankleide', stueck: 'hut_stroh', platz: 'kopf', muenzen: 3 },
  muetze: { art: 'kleid', ort: 'ankleide', stueck: 'hut_muetze', platz: 'kopf', muenzen: 4 },
  eis: { art: 'eis', ort: 'eis', muenzen: 5 },
  boot: { art: 'boot', ort: 'meer', insel: 'palmeninsel', bild: 'wunsch_boot', muenzen: 2 },
  springen: { art: 'springen', ort: 'palmeninsel', insel: 'palmeninsel', bild: 'wunsch_springen', muenzen: 2 },
  angeln: { art: 'angeln', ort: 'palmeninsel', insel: 'palmeninsel', bild: 'wunsch_angeln', muenzen: 3 },
  marsh: { art: 'marsh', ort: 'camp', insel: 'palmeninsel', bild: 'wunsch_marsh', muenzen: 3 },
  muschelkrone: { art: 'kleid', ort: 'ankleide', insel: 'kroneninsel', stueck: 'hut_muschel', platz: 'kopf', muenzen: 3 },
  tanzen: { art: 'tanzen', ort: 'ball', insel: 'kroneninsel', bild: 'wunsch_tanzen', muenzen: 3 },
  thron: { art: 'ding', ort: 'schlosssaal', insel: 'kroneninsel', ding: ['perlthron'], moebel: 'perlthron', bild: 'wunsch_thron', muenzen: 2 },
  herzwaffel: { art: 'essen', ort: 'kochen', insel: 'cafeinsel', gericht: 'waffel', form: 'herz', bild: 'wunsch_waffel', muenzen: 3 },
  hotdog: { art: 'essen', ort: 'kochen', insel: 'cafeinsel', gericht: 'hotdog', bild: 'wunsch_hotdog', muenzen: 3 },
  burger: { art: 'essen', ort: 'kochen', insel: 'cafeinsel', gericht: 'burger', bild: 'wunsch_burger', muenzen: 3 },
  pizza: { art: 'essen', ort: 'kochen', insel: 'cafeinsel', gericht: 'pizza', bild: 'wunsch_pizza', muenzen: 3 },
  taco: { art: 'essen', ort: 'kochen', insel: 'cafeinsel', gericht: 'taco', bild: 'wunsch_taco', muenzen: 3 },
};
export const HOECHSTENS = 1, ERSTER = 90, PAUSE = [150, 270];                     // Wünsche gleichzeitig, Sekunden bis zum ersten und dann ohne Wunsch bis zum nächsten
