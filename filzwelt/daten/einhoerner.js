// Die zwölf Einhörner: wo der Käfig steht (o = Zimmer), welches Schloss er hat und wo genau.
// x, y: Mitte und Boden des Käfigs | g: Größe | haengt: am Seil von der Decke | tuch: 0 bis 2
export const EINHOERNER = {
  rosalie: { o: 'kinderzimmer', form: 'herz', x: 1492, y: 792, g: .46, tuch: 1 },
  minze: { o: 'kueche', form: 'blume', x: 1585, y: 372, g: .5, haengt: 1, tuch: 0 },
  flocke: { o: 'bad', form: 'flocke', x: -165, y: 440, g: .52, haengt: 1, tuch: 1 },
  goldi: { o: 'wohnzimmer', form: 'stern', x: 1672, y: 440, g: .5, haengt: 1, tuch: 2 },
  zimt: { o: 'esszimmer', form: 'herz', x: -92, y: 420, g: .46, haengt: 1, tuch: 0 },
  klee: { o: 'katzenzimmer', form: 'blume', x: 92, y: 420, g: .5, haengt: 1, tuch: 2 },
  luna: { o: 'dachboden', form: 'stern', x: 1535, y: 420, g: .5, haengt: 1, tuch: 0 },
  perle: { o: 'ankleide', form: 'herz', x: 1770, y: 420, g: .52, haengt: 1, tuch: 1 },
  veilchen: { o: 'boutique', form: 'blume', x: 1672, y: 440, g: .52, haengt: 1, tuch: 0 },
  stella: { o: 'katzenkorb', form: 'stern', x: 1772, y: 400, g: .48, haengt: 1, tuch: 2 },
  pfirsich: { o: 'eisstand', form: 'flocke', x: 1640, y: 800, g: .5, tuch: 1 },
  regenbogen: { o: 'fruehling', form: 'flocke', x: -470, y: 800, g: .5, tuch: 0 },
};
export const FORMEN_S = ['herz', 'stern', 'blume', 'flocke'];
// Schmuck: Platz am Einhorn. Je Platz ein Stück.
export const SCHMUCK = { kranz: 'kopf', kranz2: 'kopf', schleife: 'hals', schleife2: 'hals', decke: 'ruecken', decke2: 'ruecken', krone: 'kopf', blumenkette: 'hals', gloeckchen: 'hals', schal: 'hals', decke3: 'ruecken', sattel: 'ruecken', fluegel: 'ruecken' };
// Gibt es für Scheine aus der Filzschule
export const SCHMUCKPREISE = { krone: 5, blumenkette: 3, gloeckchen: 2, schal: 2, decke3: 3, sattel: 4, fluegel: 6 };
// Eierverstecke auf dem Ostermarkt: x, y (Boden), Tiefe; gras = hinter einem Grasbüschel, sonst hinter dem Ding, das dort steht
export const VERSTECKE = [
  [-300, 925, 'gras'], [-130, 985, 'gras'], [70, 905, 'gras'], [290, 995, 'gras'], [460, 895, 'gras'], [1085, 965, 'gras'], [1270, 890, 'gras'], [1480, 985, 'gras'], [1740, 935, 'gras'], [1925, 990, 'gras'],
  [-75, 790, 770], [442, 785, 770], [992, 785, 760], [1408, 800, 780], [1712, 790, 770],
];
export const EIFARBEN = ['rosa', 'blau', 'gelb', 'lila', 'gruen'];
