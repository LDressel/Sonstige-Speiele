// Einhornreiten: Hindernisse, Schwierigkeit und Belohnung. Längen in Bühnenpunkten, Zeiten in Sekunden.
/** b: halbe Breite, die im Weg ist | h: so hoch müssen die Hufe sein | y: Lage auf dem Weg | nass: platscht */
export const HINDERNISSE = {
  huerde: { b: 34, h: 62 }, stamm: { b: 46, h: 52 }, ballen: { b: 44, h: 62 }, hecke: { b: 46, h: 62 }, pfuetze: { b: 74, h: 14, nass: 1 }, bach: { b: 84, h: 14, nass: 1 },
};
/** Eine Stufe je Runde, die letzte bleibt. tempo: Punkte je Sekunde | abstand: Sekunden zwischen zwei Hindernissen | hoch: Anteil der Sterne, die einen langen Sprung brauchen */
export const STUFEN = [
  { arten: ['huerde'], tempo: 430, abstand: [4.4, 5.2], hoch: 0 },
  { arten: ['huerde', 'stamm'], tempo: 450, abstand: [4, 4.8], hoch: .2 },
  { arten: ['huerde', 'stamm', 'pfuetze'], tempo: 470, abstand: [3.7, 4.5], hoch: .25 },
  { arten: ['stamm', 'pfuetze', 'ballen'], tempo: 490, abstand: [3.4, 4.2], hoch: .3 },
  { arten: ['huerde', 'pfuetze', 'ballen', 'hecke'], tempo: 510, abstand: [3.1, 4], hoch: .35 },
  { arten: ['huerde', 'stamm', 'pfuetze', 'ballen', 'hecke', 'bach'], tempo: 530, abstand: [2.8, 3.8], hoch: .4 },
];
export const RUNDE = 56;                                                            // danach kommt das Ziel in Sicht, zusammen etwa eine Minute
/** Sprung: Anfangstempo, Schwerkraft, solange der Finger hält (höchstens halten Sekunden) und danach. */
export const SPRUNG = { v: 900, g: 1750, gHalten: 950, halten: .42, merken: .22 };
/** Hilfe steigt nach zwei Berührungen hintereinander um eins und sinkt nach fünf guten Sprüngen: langsamer, mehr Abstand, noch großzügiger. */
export const HILFE = { hoechstens: 3, nach: 2, zurueck: 5, tempo: .09, abstand: .22, schmaler: .16 };
/** 1 bis 3 Münzen nach dem Anteil der eingesammelten Sterne, nie 0. */
export const reitLohn = anteil => anteil >= .8 ? 3 : anteil >= .4 ? 2 : 1;
/** Am Wegrand: Bild, Größe, Abstand vom Weg (y) */
export const WEGRAND = [['baum', .8, 735], ['zaun', .8, 760], ['blumen', .9, 800], ['baum3', .72, 725], ['pilz', .9, 815], ['heu', .75, 780], ['baum2', .78, 735], ['blumen2', .9, 805], ['schilf', .85, 770], ['zaun', .8, 755]];
