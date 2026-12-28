// Eisstand: Sorten, Gäste, Schwierigkeit
export const SORTEN = ['erdbeer', 'vanille', 'schoko', 'minze', 'beere', 'himmel'];
export const SOSSEN = ['rot', 'schoko'];
export const GAESTE = ['lewin', 'lotte', 'hase', 'igel', 'pinguin', 'eule'];
// Eine Stufe höher nach je zwei Runden. reihe: die Kugeln müssen von unten nach oben stimmen
export const EISSTUFEN = [
  { gaeste: 3, kugeln: [1, 2], extra: 0, reihe: false, muenzen: 3 },
  { gaeste: 3, kugeln: [1, 3], extra: 1, reihe: false, muenzen: 4 },
  { gaeste: 4, kugeln: [2, 3], extra: 1, reihe: true, muenzen: 5 },
  { gaeste: 4, kugeln: [2, 3], extra: 2, reihe: true, muenzen: 6 },
];
