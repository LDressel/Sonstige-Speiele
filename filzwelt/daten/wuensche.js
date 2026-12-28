// Wünsche der Puppen. art: ding (etwas in einem Zimmer antippen) | katze (streicheln) | kleid (der Puppe anziehen) | eis (am Eisstand machen)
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
};
export const HOECHSTENS = 1, ERSTER = 90, PAUSE = [150, 270];                     // Wünsche gleichzeitig, Sekunden bis zum ersten und dann ohne Wunsch bis zum nächsten
