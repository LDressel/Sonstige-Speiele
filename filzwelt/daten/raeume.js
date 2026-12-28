// Was in den Zimmern passiert. Aufbau und Aussehen: werkzeuge/filzwelt/raeume.py (gleiche Namen).
// art:    wackel | huepf | pendel (hängt oben) | dreh | schalter (wechselt durch die Bilder) | flug | still
// klang:  Name aus kern.js, bei schalter auch Liste je Zustand      p: Teilchen beim Antippen
// strom:  [Teilchen, x, y, Sekunden]  x/y als Anteil des Bildes      wirf: [Bild, x, y, Höhe] springt heraus und verschwindet wieder
// geheim: [Bild, x, y, ab wie vielen Tipps, Klang]  seltene Überraschung, beim ersten Mal gibt es eine Münze
export const RAEUME = {
  kueche: {
    gast: ['lotte', 985, 905], start: [600, 950],
    hinweise: { kuehlschrank: 'kuehlschrank', herd: 'herd', loch: 'loch' },
    dinge: {
      bild: { art: 'pendel', klang: 'klopf', p: 'herz' }, kuehlschrank: { art: 'schalter', klang: ['tuer', 'glitzer'], p: 'stern' },
      herd: { art: 'schalter', klang: ['klopf', 'feuer', 'fanfare'], satz: [null, null, 'kuchen_fertig'], p: 'herz' }, topf: { art: 'huepf', klang: 'blubb', strom: ['dampf', .5, .1, 2.5] }, kessel: { art: 'wackel', klang: 'dampf', strom: ['dampf', .95, .25, 3] },
      spuele: { art: 'wackel', klang: 'klopf', p: 'punkt' }, hahn: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .18, .45, 2.2] }, toaster: { art: 'huepf', klang: 'klick', wirf: ['toast', .5, .15, 190] },
      regal: { art: 'still' }, keksdose: { art: 'huepf', klang: 'klopf', wirf: ['keks', .5, .1, 150] }, tasse: { art: 'dreh', klang: 'klimper', p: 'punkt' }, tasse2: { art: 'huepf', klang: 'klimper', strom: ['dampf', .4, .1, 2] },
      uhr: { art: 'wackel', klang: 'kuckuck', wirf: ['kuckuck', .5, .42, 34] }, loch: { art: 'still', klang: 'klopf', geheim: ['maus', .5, 1, 3, 'piep'] },
      tisch: { art: 'wackel', klang: 'klopf' }, obst: { art: 'wackel', klang: 'huepf', wirf: ['apfel', .4, .3, 170] }, lampe: { art: 'schalter', haengt: 1, klang: ['klick', 'klick'], p: 'punkt' },
    } },
  bad: {
    start: [980, 930], hinweise: { wanne: 'wanne', dusche: 'dusche', ente: 'ente' },
    dinge: {
      dusche: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .16, .16, 2.6] }, wanne: { art: 'wackel', klang: 'platsch', strom: ['blase', .5, .05, 1.6], geheim: ['wal', .5, .16, 4, 'platsch'] }, schaum: { art: 'huepf', klang: 'blubb', strom: ['blase', .5, .3, 2.5], fuer: 'wanne' },
      ente: { art: 'huepf', imWasser: 1, klang: 'quak', p: 'tropfen' }, schwamm: { art: 'huepf', imWasser: 1, klang: 'quietsch', strom: ['blase', .5, .3, 1.5] }, spiegel: { art: 'pendel', klang: 'glitzer', p: 'stern' }, waschbecken: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .5, .1, 1.5] },
      becher: { art: 'huepf', klang: 'klimper', p: 'punkt' }, seife: { art: 'huepf', klang: 'quietsch', strom: ['blase', .3, .1, 2] }, handtuch: { art: 'pendel', klang: 'stoff', p: 'punkt' }, klo: { art: 'schalter', klang: ['klopf', 'wasser'] },
      waage: { art: 'huepf', klang: 'ring', p: 'stern' }, pflanze: { art: 'wackel', klang: 'fluester', p: 'punkt' }, foehn: { art: 'wackel', klang: 'wusch', strom: ['dampf', .05, .3, 1.4] }, haken: { art: 'still' },
    } },
  wohnzimmer: {
    gast: ['lewin', 690, 905], start: [1090, 950], hinweise: { klavier: 'klavier', kamin: 'kamin', sofa: 'sofa' },
    dinge: {
      bild: { art: 'pendel', klang: 'glitzer', p: 'stern' }, bild2: { art: 'pendel', klang: 'klopf', p: 'punkt' }, spiegel: { art: 'pendel', klang: 'klopf', p: 'herz' }, sofa: { art: 'wackel', klang: 'plumps', geheim: ['igel', .76, .32, 3, 'piep'], hinten: 1 },
      kissen: { art: 'huepf', klang: 'plumps', p: 'punkt' }, kissen2: { art: 'huepf', klang: 'plumps', p: 'herz' }, kamin: { art: 'schalter', klang: ['dampf', 'feuer'], dauer: ['funke', .5, .72, 1], p: 'punkt' }, globus: { art: 'dreh', klang: 'wusch', p: 'stern' }, vase: { art: 'wackel', klang: 'blume', p: 'herz' },
      standuhr: { art: 'wackel', klang: 'gong', p: 'stern' }, pendel: { art: 'pendel', klang: 'ticktack', immer: .16 }, klavier: { art: 'wackel', klang: 'taste', strom: ['note', .5, .2, .5] }, aquarium: { art: 'still', klang: 'blubb', strom: ['blase', .5, .6, 1.5], schwimmt: ['fisch', 'fisch2'] },
      tisch: { art: 'wackel', klang: 'klopf' }, platte: { art: 'wackel', klang: 'tanz', strom: ['note', .85, .1, 3.2], tanz: 3.2 }, lampe: { art: 'schalter', haengt: 1, klang: ['klick', 'klick'], p: 'punkt' },
    } },
  esszimmer: {
    start: [560, 950], hinweise: { kuchen: 'kuchen', geschenk: 'geschenk', kerze: 'kerze' },
    dinge: {
      bild: { art: 'pendel', klang: 'blubb', p: 'punkt' }, bild2: { art: 'pendel', klang: 'klopf', p: 'herz' }, vitrine: { art: 'wackel', klang: 'klimper', p: 'stern' }, kommode: { art: 'wackel', klang: 'tuer' }, pudding: { art: 'wackel', klang: 'blubb', p: 'herz', unter: 'glocke' }, glocke: { art: 'huepf', hoch: 210, klang: 'ring', p: 'stern' },
      stuhl: { art: 'huepf', klang: 'klopf' }, stuhl2: { art: 'huepf', klang: 'klopf' }, esstisch: { art: 'wackel', klang: 'klopf' }, kuchen: { art: 'schalter', klang: ['fanfare', 'mampf', 'mampf', 'mampf', 'mampf'], satz: ['kuchen_leer'], p: 'herz' },
      kerze: { art: 'schalter', klang: ['dampf', 'glitzer'], p: 'stern' }, kerze2: { art: 'schalter', klang: ['dampf', 'glitzer'], p: 'stern' }, teekanne: { art: 'wackel', klang: 'dampf', strom: ['dampf', .05, .2, 2.4] }, tasse: { art: 'huepf', klang: 'klimper', p: 'punkt' },
      leuchter: { art: 'schalter', haengt: 1, klang: ['klick', 'klimper'], p: 'stern' }, geschenk: { art: 'schalter', klang: ['klopf', 'papier'], p: 'herz' }, vase: { art: 'wackel', klang: 'blume', p: 'stern', geheim: ['vogel', -.9, 1, 3, 'vogel'] },
    } },
  katzenzimmer: {
    katze: [1010, 920], start: [620, 950], hinweise: { vorhang: 'vorhang', karton: 'karton', kratzbaum: 'kratzbaum' },
    dinge: {
      vorhang: { art: 'zieh', klang: 'stoff', p: 'punkt' }, bild: { art: 'pendel', klang: 'blubb', p: 'punkt' }, bild2: { art: 'pendel', klang: 'klopf', p: 'herz' }, kratzbaum: { art: 'wackel', klang: 'stoff', p: 'punkt' }, kissen: { art: 'huepf', klang: 'plumps', p: 'herz' }, tunnel: { art: 'wackel', klang: 'quietsch', wirf: ['ball', .85, .75, 170] },
      korb: { art: 'wackel', klang: 'schnurren', p: 'herz' }, regal: { art: 'still' }, wolle: { art: 'huepf', klang: 'huepf', p: 'punkt' }, glas: { art: 'huepf', klang: 'klopf', p: 'stern' }, karton: { art: 'wackel', klang: 'papier', geheim: ['kaetzchen', .5, .42, 3, 'miau'], schnitt: .43 },
      napf: { art: 'huepf', klang: 'mampf', p: 'punkt' }, napf2: { art: 'huepf', klang: 'platsch', p: 'tropfen' }, maus: { art: 'huepf', klang: 'piep', p: 'herz' }, angel: { art: 'wackel', klang: 'wusch', p: 'stern' },
    } },
  dachboden: {
    start: [820, 950], hinweise: { stab: 'stab', truhe: 'truhe', eule: 'eule' },
    dinge: {
      eule: { art: 'schalter', klang: ['fluester', 'eule'], p: 'stern' }, brett: { art: 'still' }, truhe: { art: 'schalter', klang: ['klopf', 'klimper'], p: 'stern' }, kessel: { art: 'wackel', klang: 'blubb', strom: ['blase', .5, .05, 2.6] }, besen: { art: 'flug', klang: 'wusch', p: 'stern' }, tisch: { art: 'wackel', klang: 'klopf' },
      buch: { art: 'schalter', klang: ['papier', 'papier'], p: 'stern' }, kugel: { art: 'wackel', klang: 'zauber', p: 'stern' }, teleskop: { art: 'wackel', klang: 'glitzer', strom: ['stern', .05, .05, 1.6] }, mond: { art: 'schalter', haengt: 1, klang: ['klick', 'glitzer'], p: 'stern' },
      fledermaus: { art: 'flug', klang: 'piep', p: 'punkt', immer: .05 }, spinne: { art: 'faden', klang: 'huepf', p: 'herz' }, hut: { art: 'wackel', klang: 'klopf', geheim: ['hase', .5, .1, 3, 'zauber'] }, stab: { art: 'huepf', klang: 'zauber', p: 'stern', szene: 'zauber', lockt: 1 },
    } },
  ankleide: {
    start: [560, 960], hinweise: { podest: 'spiegel', koffer: 'koffer', schmuck: 'schmuck' },
    dinge: {
      regal: { art: 'wackel', klang: 'stoff', szene: 'anziehen' }, schachtel: { art: 'huepf', klang: 'klopf', p: 'stern', geheim: ['maus', .5, .1, 3, 'piep'] }, schachtel2: { art: 'huepf', klang: 'klopf', p: 'herz' }, schachtel3: { art: 'huepf', klang: 'klopf', p: 'punkt' },
      spiegel: { art: 'wackel', klang: 'glitzer', p: 'stern', szene: 'anziehen', lockt: 1 }, glocke: { art: 'pendel', klang: 'ring', p: 'stern' }, bueste: { art: 'wackel', klang: 'stoff', p: 'herz' }, kommode: { art: 'wackel', klang: 'tuer' }, naehmaschine: { art: 'wackel', klang: 'naehen', p: 'punkt' }, garn: { art: 'huepf', klang: 'huepf', p: 'punkt' },
      schmuck: { art: 'schalter', klang: ['klopf', 'klimper'], p: 'stern' }, bild: { art: 'pendel', klang: 'klopf', p: 'herz' }, bild2: { art: 'pendel', klang: 'klopf', p: 'punkt' }, koffer: { art: 'schalter', klang: ['klopf', 'stoff'], p: 'punkt' }, hocker: { art: 'huepf', klang: 'quietsch', p: 'punkt' }, podest: { art: 'wackel', klang: 'glitzer', p: 'stern', szene: 'anziehen' },
    } },
};
