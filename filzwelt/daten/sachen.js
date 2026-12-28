// Sachen, die man ziehen, kombinieren und den Figuren geben kann.
// iss: Bissen | trink: kann gefüllt werden, offen: [x, y, Breite] der Öffnung im Bild | tut: was die Figur damit macht (TUN) | gr: Größe in der Hand
export const TUN = {                                                              // [Klang, Teilchen, Sekunden, Satz]
  kuscheln: ['schnurren', 'herz', 2.2, 'tu_kuscheln'], schrubben: ['quietsch', 'blase', 2.4, 'tu_schrubben'], lesen: ['papier', 'stern', 2.4, 'tu_lesen'], zaubern: ['zauber', 'stern', 2, null],
  winken: ['wusch', 'stern', 1.6, null], riechen: ['blume', 'herz', 2, 'tu_riechen'], schuetteln: ['klimper', 'punkt', 1.6, null], musik: ['ring', 'note', 1.8, null], auspacken: ['papier', 'herz', 1.8, null], feiern: ['fanfare', 'herz', 2, null],
};
const TASSE = { trink: 1, tut: 'schuetteln', offen: [.4, .16, .62] }, KANNE = { tut: 'schuetteln', gr: 130 };
export const SACHEN = {
  kinderzimmer: { teddy: { tut: 'kuscheln', gr: 130 } },
  kueche: { tasse: TASSE, tasse2: TASSE, kessel: KANNE, topf: { tut: 'schuetteln', gr: 120 } },
  bad: { ente: { tut: 'kuscheln' }, schwamm: { tut: 'schrubben' }, seife: { tut: 'schrubben', gr: 80 }, becher: { trink: 1, tut: 'schuetteln', offen: [.5, .16, .72], gr: 90 }, waage: { tut: 'musik' } },
  wohnzimmer: { kissen: { tut: 'kuscheln', gr: 130 }, kissen2: { tut: 'kuscheln', gr: 130 }, vase: { tut: 'riechen', gr: 130 } },
  esszimmer: { teekanne: KANNE, tasse: TASSE, kerze: { tut: 'zaubern', gr: 120 }, kerze2: { tut: 'zaubern', gr: 120 }, geschenk: { tut: 'auspacken', gr: 130 } },
  katzenzimmer: { wolle: { tut: 'winken' }, napf: { tut: 'schuetteln', gr: 110 }, napf2: { tut: 'schuetteln', gr: 110 }, maus: { tut: 'kuscheln' }, kissen: { tut: 'kuscheln', gr: 140 } },
  dachboden: { stab: { tut: 'zaubern', gr: 130 }, buch: { tut: 'lesen', gr: 130 }, kugel: { tut: 'zaubern', gr: 120 }, hut: { tut: 'zaubern', gr: 130 }, besen: { tut: 'winken', gr: 190 } },
  ankleide: { garn: { tut: 'winken' }, schachtel: { tut: 'auspacken', gr: 120 }, schachtel2: { tut: 'auspacken', gr: 120 }, schachtel3: { tut: 'auspacken', gr: 120 }, schmuck: { tut: 'zaubern', gr: 110 }, hocker: { tut: 'schuetteln', gr: 130 } },
  boutique: { tasche: { tut: 'winken', gr: 130 }, vase: { tut: 'riechen', gr: 120 }, schachtel: { tut: 'auspacken', gr: 120 }, schachtel2: { tut: 'auspacken', gr: 120 }, hocker: { tut: 'schuetteln', gr: 130 } },
  katzenkorb: { ball: { tut: 'musik' }, maus: { tut: 'kuscheln' }, napf: { tut: 'schuetteln', gr: 110 }, napf2: { tut: 'schuetteln', gr: 110 }, kanne: KANNE },
  eisstand: { igel: { tut: 'kuscheln', gr: 120 } },
};
// Aus diesen Dingen zieht man etwas heraus (Bild in sachen_d_*)
export const QUELLEN = {
  kueche: { keksdose: ['keks'], obst: ['banane', 'apfel', 'orange', 'kiwi', 'birne'], kuehlschrank: ['erdbeere', 'blaubeere', 'stueck'], toaster: ['toast'] }, esszimmer: { kuchen: ['stueck'], vitrine: ['keks'], vase: ['blume'] }, wohnzimmer: { tisch: ['keks'] },
  katzenzimmer: { glas: ['fischkeks'] }, katzenkorb: { glas: ['fischkeks'] }, eisstand: { baum: ['apfel'], ballons: ['ballon', 'ballon2'], blumen: ['blume'], blumen2: ['blume'] }, bad: { pflanze: ['blume'] }, dachboden: { truhe: ['pilz', 'sternchen', 'blume', 'federchen'], eule: ['federchen'] },
};
export const LOSES = { torte: { tut: 'feiern', gr: 190 }, eis: { iss: 4, gr: 150 }, keks: { iss: 3 }, apfel: { iss: 3 }, erdbeere: { iss: 2, gr: 80 }, banane: { iss: 3 }, orange: { iss: 3 }, kiwi: { iss: 2 }, birne: { iss: 3 }, blaubeere: { iss: 1, gr: 60 }, pilz: { tut: 'riechen' }, sternchen: { tut: 'zaubern' }, federchen: { tut: 'winken', gr: 110 }, smoothie: { trink: 1, gr: 150 }, trank: { trink: 1, gr: 120 }, suppe: { iss: 4, gr: 130 }, plueschhase: { tut: 'kuscheln', gr: 150 }, plueschbaer: { tut: 'kuscheln', gr: 150 }, plueschfisch: { tut: 'kuscheln', gr: 130 }, stueck: { iss: 4, gr: 130 }, fischkeks: { iss: 2, gr: 80, katze: 1 }, ballon: { tut: 'winken', gr: 250 }, ballon2: { tut: 'winken', gr: 250 }, blume: { tut: 'riechen', gr: 130 }, toast: { iss: 3, offen: [.5, .5, .7] } };

// Kombinieren: a auf b ziehen. tu: giessen (a füllt b) | fuellen (b füllt a) | leeren (volle Tasse auf b) | rein (a verschwindet in b) | auf (a färbt b) | drauf (a bleibt an b stehen) | zauber | los (b macht etwas)
const TASSEN = ['tasse', 'tasse2', 'becher'], OBST = ['apfel', 'erdbeere', 'banane', 'orange', 'kiwi', 'birne', 'blaubeere'];
export const KOMBI = [
  { a: ['teekanne', 'kessel'], b: TASSEN, tu: 'giessen', inhalt: 'tee', satz: 'k_tee' }, { a: ['kanne'], b: ['napf', 'napf2', ...TASSEN], tu: 'giessen', inhalt: 'milch', satz: 'k_milch' },
  { a: TASSEN, b: ['kuehlschrank'], tu: 'fuellen', inhalt: 'milch', satz: 'k_milch' }, { a: TASSEN, b: ['hahn', 'spuele', 'waschbecken', 'dusche', 'brunnen'], tu: 'fuellen', inhalt: 'wasser', satz: 'k_wasser' }, { a: TASSEN, b: ['topf'], tu: 'fuellen', inhalt: 'kakao', satz: 'k_kakao' },
  { a: TASSEN, b: ['pflanze', 'vase', 'blumen', 'blumen2', 'baum'], tu: 'leeren', satz: 'k_blume' }, { a: TASSEN, b: ['kamin'], tu: 'leeren', klang: 'dampf', teil: 'dampf' }, { a: TASSEN, b: ['wanne', 'spuele', 'aquarium', 'kessel'], tu: 'leeren', klang: 'platsch', teil: 'tropfen' },
  { a: ['keks'], b: TASSEN, tu: 'los', klang: 'platsch', teil: 'tropfen', satz: 'k_tunken', voll: 1 }, { a: ['erdbeere'], b: ['toast'], tu: 'auf', inhalt: 'marmelade', satz: 'k_marmelade' }, { a: ['toast'], b: ['toaster'], tu: 'rein', klang: 'klick', wieder: 'toast' },
  { a: [...OBST, 'keks'], b: ['kessel'], tu: 'rein', klang: 'blubb', teil: 'blase', satz: 'k_topf' }, { a: ['fischkeks', 'keks'], b: ['napf', 'napf2'], tu: 'rein', klang: 'klimper', teil: 'punkt', futter: 1, satz: 'k_napf' },
  { a: ['fischkeks', 'keks'], b: ['aquarium'], tu: 'rein', klang: 'blubb', teil: 'blase', satz: 'k_fische' }, { a: ['blume'], b: ['vase'], tu: 'drauf', klang: 'blume', teil: 'herz', satz: 'k_vase' },
  { a: ['ente', 'schwamm', 'seife'], b: ['wanne', 'schaum', 'waschbecken'], tu: 'los', klang: 'platsch', teil: 'blase', satz: 'k_schaum', heim: 1 }, { a: ['kerze', 'kerze2'], b: ['kuchen', 'torte'], tu: 'los', klang: 'lied', teil: 'note', satz: 'k_geburtstag', heim: 1 },
  { a: ['wolle', 'maus', 'ball'], b: ['tunnel', 'korb', 'karton', 'kratzbaum'], tu: 'los', klang: 'kichern', teil: 'stern', heim: 1 },
  { a: ['besen'], b: ['truhe', 'tisch', 'brett', 'eule'], tu: 'los', klang: 'wusch', teil: 'stern', heim: 1 },
  { a: ['apfel', 'keks'], b: ['igel'], tu: 'rein', klang: 'mampf', teil: 'herz', satz: 'k_igel' }, { a: ['apfel', 'igel', 'blume'], b: ['brunnen'], tu: 'los', klang: 'platsch', teil: 'tropfen' }, { a: ['ballon', 'ballon2'], b: ['wagen', 'zaun', 'schirm', 'schild', 'baum2'], tu: 'drauf', klang: 'ballon', teil: 'herz' }, { a: ['blume'], b: ['wagen', 'schirm', 'zaun'], tu: 'drauf', klang: 'blume', teil: 'herz' },
  { a: ['kissen', 'kissen2', 'vase'], b: ['klavier'], tu: 'los', klang: 'taste', teil: 'note' }, { a: ['kissen', 'kissen2'], b: ['sofa', 'korb', 'karton'], tu: 'los', klang: 'plumps', teil: 'herz' }, { a: ['kissen', 'kissen2', 'vase', 'keks'], b: ['globus', 'platte'], tu: 'los', klang: 'wusch', teil: 'stern', heim: 1 },
  { a: ['schachtel', 'schachtel2', 'schachtel3', 'garn', 'schmuck'], b: ['koffer'], tu: 'los', klang: 'plumps', teil: 'stern', satz: 'k_packen', heim: 1 }, { a: ['schmuck', 'garn', 'vase'], b: ['bueste'], tu: 'los', klang: 'glitzer', teil: 'herz', heim: 1 }, { a: ['tasche', 'schachtel', 'schachtel2', 'hocker', 'vase'], b: ['kasse'], tu: 'los', klang: 'ring', teil: 'stern', satz: 'k_kasse', heim: 1 },
  { a: ['schachtel', 'schachtel2'], b: ['tasche'], tu: 'los', klang: 'papier', teil: 'herz', satz: 'k_packen', heim: 1 }, { a: ['geschenk'], b: ['kuchen', 'esstisch', 'torte'], tu: 'los', klang: 'fanfare', teil: 'herz', heim: 1 }, { a: ['stab'], b: '*', tu: 'zauber', satz: 'k_zauber' },
];
