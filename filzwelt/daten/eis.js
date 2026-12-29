// Eisstand: Sorten, Gäste, Schwierigkeit
export const SORTEN = ['erdbeer', 'vanille', 'schoko', 'minze', 'beere', 'himmel'];
export const SOSSEN = ['rot', 'schoko'];
// Gibt es für Scheine aus der Filzschule: Name in der Theke -> Preis
export const EISNEU = { wanne_melone: 2, wanne_zitrone: 2, wanne_waldmeister: 2, wanne_lavendel: 3, wanne_cookie: 3, wanne_regenbogen: 4, flasche_karamell: 2, flasche_blau: 2, dose_gummi: 3 };
export const GAESTE = ['lewin', 'lotte', 'hase', 'igel', 'pinguin', 'eule'];
// Eine Stufe höher nach je zwei Runden. reihe: die Kugeln müssen von unten nach oben stimmen
export const EISSTUFEN = [
  { gaeste: 3, kugeln: [1, 2], extra: 0, reihe: false, muenzen: 3 },
  { gaeste: 3, kugeln: [1, 3], extra: 1, reihe: false, muenzen: 4 },
  { gaeste: 4, kugeln: [2, 3], extra: 1, reihe: true, muenzen: 5 },
  { gaeste: 4, kugeln: [2, 3], extra: 2, reihe: true, muenzen: 6 },
];
