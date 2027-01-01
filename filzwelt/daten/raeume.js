// Was in den Zimmern passiert. Aufbau und Aussehen: werkzeuge/filzwelt/raeume.py (gleiche Namen).
// art:    wackel | huepf | pendel (hängt oben) | dreh | schalter (wechselt durch die Bilder) | flug | still
// klang:  Name aus kern.js, bei schalter auch Liste je Zustand      p: Teilchen beim Antippen
// strom:  [Teilchen, x, y, Sekunden]  x/y als Anteil des Bildes      wirf: [Bild, x, y, Höhe] springt heraus und verschwindet wieder
// geheim: [Bild, x, y, ab wie vielen Tipps, Klang]  seltene Überraschung, beim ersten Mal gibt es eine Münze
// gib: springt beim Antippen heraus | tasten: Zahl der Tasten nebeneinander | puste: Seifenblasen | platzt: Tipps bis zum Bonbonregen | foto | schau: Puppen im Theater | ei | futter | sagt: Satz beim ersten Mal
// art auch: wippe | schaukel | rad | karussell | rakete (js/spielzeug.js)
import { SCHLOSSHALLE } from './schloss.js';
export const RAEUME = {
  schlosshalle: SCHLOSSHALLE,
  kinderzimmer: {
    pre: 'zimmer', gast: ['lewin', 1180, 930], katze: [1085, 905], start: [740, 930], boden: { x: [-390, 1990], y: [815, 1000], hindernis: { bisX: 500, abY: 925 } },   // links stehen Bett und Tisch, dort nur weiter vorne
    hinweise: { rutsche: 'rutsche', staffelei: 'staffelei', bausteine: 'kiste', trommel: 'trommel' },
    dinge: {
      teddy: { art: 'huepf', klang: 'quietsch', p: 'herz', bild: 'zimmer_teddy', y: 800 }, bild_0: { art: 'pendel', klang: 'klopf', p: 'herz', bild: 'zimmer_bild_0', y: 700 }, bild_1: { art: 'pendel', klang: 'miau', p: 'punkt', bild: 'zimmer_bild_1', y: 700 },
      rutsche: { art: 'wackel', klang: 'wusch', p: 'stern' }, baellebad: { art: 'wackel', klang: 'plumps', p: 'punkt' }, staffelei: { art: 'schalter', klang: ['papier', 'stoff', 'stoff', 'stoff'], p: 'stern', sagt: 'staffelei' }, tipi: { art: 'wackel', klang: 'stoff', p: 'herz' },
      kiste: { art: 'wackel', gib: ['baustein', 'baustein2', 'baustein3'], klang: 'klopf', sagt: 'bausteine' }, trommel: { art: 'huepf', klang: 'bumm', p: 'stern', strom: ['note', .5, .1, .4] },
    } },
  kueche: {
    gast: ['lotte', 1215, 905], start: [540, 950],
    hinweise: { mixer: 'mixer', backen: 'schuessel', keks: 'keksdose', kuehlschrank: 'kuehlschrank', herd: 'herd', loch: 'loch' },
    dinge: {
      vorrat: { art: 'wackel', klang: 'klopf', p: 'stern', sagt: 'vorrat' }, pfanne: { art: 'wackel', klang: 'klopf' }, hocker: { art: 'huepf', klang: 'quietsch', p: 'punkt' }, pizzaofen: { art: 'wackel', klang: 'klopf' }, popcornmaschine: { art: 'wackel', klang: 'klopf' }, bild2: { art: 'pendel', klang: 'glitzer', p: 'stern' },
      bild: { art: 'pendel', klang: 'klopf', p: 'herz' }, kuehlschrank: { art: 'schalter', klang: ['tuer', 'glitzer'], p: 'stern' },
      herd: { art: 'schalter', klang: ['klopf', 'feuer', 'fanfare'], satz: [null, null, 'kuchen_fertig'], p: 'herz' }, topf: { art: 'huepf', klang: 'blubb', strom: ['dampf', .5, .1, 2.5] }, kessel: { art: 'wackel', klang: 'dampf', strom: ['dampf', .95, .25, 3] },
      spuele: { art: 'wackel', klang: 'klopf', p: 'punkt' }, hahn: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .18, .45, 2.2] }, toaster: { art: 'huepf', klang: 'klick', wirf: ['toast', .5, .15, 190] },
      mixer: { art: 'wackel', klang: 'klick', p: 'herz' }, regal: { art: 'still' }, keksdose: { art: 'huepf', klang: 'klopf', wirf: ['keks', .5, .1, 150] }, tasse: { art: 'dreh', klang: 'klimper', p: 'punkt' }, tasse2: { art: 'huepf', klang: 'klimper', strom: ['dampf', .4, .1, 2] },
      uhr: { art: 'wackel', klang: 'kuckuck', wirf: ['kuckuck', .5, .42, 34] }, loch: { art: 'still', klang: 'klopf', geheim: ['maus', .5, 1, 3, 'piep'] },
      tisch: { art: 'wackel', klang: 'klopf' }, schuessel: { art: 'wackel', klang: 'klimper', p: 'stern', szene: 'backen', lockt: 1 }, obst: { art: 'wackel', klang: 'huepf', wirf: ['apfel', .4, .3, 170] }, lampe: { art: 'schalter', haengt: 1, klang: ['klick', 'klick'], p: 'punkt' },
    } },
  bad: {
    start: [980, 930], hinweise: { wanne: 'wanne', dusche: 'dusche', ente: 'ente' },
    dinge: {
      waschmaschine: { art: 'wackel', klang: 'klopf' }, waeschekorb: { art: 'wackel', gib: ['socke', 'muetze', 'socke'], klang: 'stoff', sagt: 'waesche' }, bord: { art: 'still' }, muetze_: { art: 'huepf', klang: 'plumps', p: 'herz' }, zahnbuerste: { art: 'huepf', klang: 'klimper', p: 'stern' }, blasen: { art: 'wackel', puste: 11, sagt: 'blasen' }, haarbuerste: { art: 'huepf', klang: 'klopf', p: 'stern' }, schraenkchen: { art: 'wackel', klang: 'tuer' }, rundspiegel: { art: 'pendel', klang: 'glitzer', p: 'herz' }, eimer: { art: 'huepf', klang: 'platsch', p: 'tropfen' }, hocker: { art: 'huepf', klang: 'quietsch', p: 'punkt' },
      dusche: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .16, .16, 2.6] }, wanne: { art: 'wackel', klang: 'platsch', strom: ['blase', .5, .05, 1.6], geheim: ['wal', .5, .16, 4, 'platsch'] }, schaum: { art: 'huepf', klang: 'blubb', strom: ['blase', .5, .3, 2.5], fuer: 'wanne' },
      ente: { art: 'huepf', imWasser: 1, klang: 'quak', p: 'tropfen' }, schwamm: { art: 'huepf', imWasser: 1, klang: 'quietsch', strom: ['blase', .5, .3, 1.5] }, spiegel: { art: 'pendel', klang: 'glitzer', p: 'stern' }, waschbecken: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .5, .1, 1.5] },
      becher: { art: 'huepf', klang: 'klimper', p: 'punkt' }, seife: { art: 'huepf', klang: 'quietsch', strom: ['blase', .3, .1, 2] }, handtuch: { art: 'pendel', klang: 'stoff', p: 'punkt' }, klo: { art: 'schalter', klang: ['klopf', 'wasser'] },
      waage: { art: 'huepf', klang: 'ring', p: 'stern' }, pflanze: { art: 'wackel', klang: 'fluester', p: 'punkt' }, foehn: { art: 'wackel', klang: 'wusch', strom: ['dampf', .05, .3, 1.4] }, haken: { art: 'still' },
    } },
  wohnzimmer: {
    gast: ['lewin', 690, 905], start: [1090, 950], hinweise: { klavier: 'klavier', kamin: 'kamin', sofa: 'sofa' },
    dinge: {
      theater: { art: 'wackel', schau: ['hase', 'igel'], sagt: 'theater' }, kiste: { art: 'wackel', gib: ['baustein', 'baustein2', 'baustein3'], klang: 'klopf', sagt: 'bausteine' }, trommel: { art: 'huepf', klang: 'bumm', p: 'stern', strom: ['note', .5, .1, .4] }, xylophon: { art: 'wackel', tasten: 7, klang: 'xylo', sagt: 'xylophon' }, gitarre: { art: 'huepf', klang: 'gitarre', strom: ['note', .5, .2, 1] }, schaukelpferd: { art: 'wippe', klang: 'klopf', sagt: 'pferd' }, lampe2: { art: 'schalter', haengt: 1, klang: ['klick', 'klick'], p: 'punkt' },
      bild: { art: 'pendel', klang: 'glitzer', p: 'stern' }, bild2: { art: 'pendel', klang: 'klopf', p: 'punkt' }, spiegel: { art: 'pendel', klang: 'klopf', p: 'herz' }, sofa: { art: 'wackel', klang: 'plumps', geheim: ['igel', .76, .32, 3, 'piep'], hinten: 1 },
      kissen: { art: 'huepf', klang: 'plumps', p: 'punkt' }, kissen2: { art: 'huepf', klang: 'plumps', p: 'herz' }, kamin: { art: 'schalter', klang: ['dampf', 'feuer'], dauer: ['funke', .5, .72, 1], p: 'punkt' }, globus: { art: 'dreh', klang: 'wusch', p: 'stern' }, vase: { art: 'wackel', klang: 'blume', p: 'herz' },
      standuhr: { art: 'wackel', klang: 'gong', p: 'stern' }, pendel: { art: 'pendel', klang: 'ticktack', immer: .16 }, klavier: { art: 'wackel', klang: 'taste', strom: ['note', .5, .2, .5] }, aquarium: { art: 'still', klang: 'blubb', strom: ['blase', .5, .6, 1.5], schwimmt: ['fisch', 'fisch2'] },
      tisch: { art: 'wackel', klang: 'klopf' }, platte: { art: 'wackel', klang: 'tanz', strom: ['note', .85, .1, 3.2], tanz: 3.2 }, lampe: { art: 'schalter', haengt: 1, klang: ['klick', 'klick'], p: 'punkt' },
    } },
  esszimmer: {
    start: [560, 950], hinweise: { tee: 'teekanne', kuchen: 'kuchen', geschenk: 'geschenk', kerze: 'kerze' },
    dinge: {
      teewagen: { art: 'wackel', gib: ['muffin', 'muffin', 'lolli'], klang: 'klimper', sagt: 'teewagen' }, pinata: { art: 'pendel', platzt: 4, sagt: 'pinata' }, bord: { art: 'still' }, lolliglas: { art: 'huepf', gib: ['lolli'], klang: 'klimper' }, trommel: { art: 'huepf', klang: 'bumm', p: 'stern', strom: ['note', .5, .1, .4] }, kaugummi: { art: 'wackel', gib: ['bonbon', 'bonbon2'], klang: 'klick', sagt: 'kaugummi' }, ballons: { art: 'huepf', klang: 'ballon', p: 'herz' }, schaukelpferd: { art: 'wippe', klang: 'klopf', sagt: 'pferd' },
      bild: { art: 'pendel', klang: 'blubb', p: 'punkt' }, bild2: { art: 'pendel', klang: 'klopf', p: 'herz' }, vitrine: { art: 'wackel', klang: 'klimper', p: 'stern' }, kommode: { art: 'wackel', klang: 'tuer' }, pudding: { art: 'wackel', klang: 'blubb', p: 'herz', unter: 'glocke' }, glocke: { art: 'huepf', hoch: 210, klang: 'ring', p: 'stern' },
      stuhl: { art: 'huepf', klang: 'klopf' }, stuhl2: { art: 'huepf', klang: 'klopf' }, esstisch: { art: 'wackel', klang: 'klopf' }, kuchen: { art: 'schalter', klang: ['fanfare', 'mampf', 'mampf', 'mampf', 'mampf'], satz: ['kuchen_leer'], p: 'herz' },
      kerze: { art: 'schalter', klang: ['dampf', 'glitzer'], p: 'stern' }, kerze2: { art: 'schalter', klang: ['dampf', 'glitzer'], p: 'stern' }, teekanne: { art: 'wackel', klang: 'dampf', strom: ['dampf', .05, .2, 2.4] }, tasse: { art: 'huepf', klang: 'klimper', p: 'punkt' },
      leuchter: { art: 'schalter', haengt: 1, klang: ['klick', 'klimper'], p: 'stern' }, geschenk: { art: 'schalter', klang: ['klopf', 'papier'], p: 'herz' }, vase: { art: 'wackel', klang: 'blume', p: 'stern', geheim: ['vogel', -.9, 1, 3, 'vogel'] },
    } },
  katzenzimmer: {
    katze: [1010, 920], start: [620, 950], hinweise: { vorhang: 'vorhang', karton: 'karton', kratzbaum: 'kratzbaum' },
    dinge: {
      laufrad: { art: 'rad', sagt: 'laufrad' }, laufradfuss: { art: 'still' }, futter: { art: 'wackel', futter: 1, sagt: 'futter' }, tipi: { art: 'wackel', klang: 'stoff', p: 'herz' }, haarbuerste: { art: 'huepf', klang: 'klopf', p: 'stern', sagt: 'buerste' }, schrank_: { art: 'wackel', klang: 'tuer' }, kissen2: { art: 'huepf', klang: 'plumps', p: 'herz' },
      vorhang: { art: 'zieh', klang: 'stoff', p: 'punkt' }, bild: { art: 'pendel', klang: 'blubb', p: 'punkt' }, bild2: { art: 'pendel', klang: 'klopf', p: 'herz' }, kratzbaum: { art: 'wackel', klang: 'stoff', p: 'punkt' }, kissen: { art: 'huepf', klang: 'plumps', p: 'herz' }, tunnel: { art: 'wackel', klang: 'quietsch', wirf: ['ball', .85, .75, 170] },
      korb: { art: 'wackel', klang: 'schnurren', p: 'herz' }, regal: { art: 'still' }, wolle: { art: 'huepf', klang: 'huepf', p: 'punkt' }, glas: { art: 'huepf', klang: 'klopf', p: 'stern' }, karton: { art: 'wackel', klang: 'papier', geheim: ['kaetzchen', .5, .42, 3, 'miau'], schnitt: .43 },
      napf: { art: 'huepf', klang: 'mampf', p: 'punkt' }, napf2: { art: 'huepf', klang: 'platsch', p: 'tropfen' }, maus: { art: 'huepf', klang: 'piep', p: 'herz' }, angel: { art: 'wackel', klang: 'wusch', p: 'stern' },
    } },
  dachboden: {
    start: [820, 950], hinweise: { stab: 'stab', kessel: 'kessel', truhe: 'truhe', eule: 'eule' },
    dinge: {
      rakete: { art: 'rakete' }, kristalle: { art: 'wackel', tasten: 5, klang: 'kristall', p: 'stern', sagt: 'kristalle' }, ei: { art: 'wackel', ei: 1, sagt: 'ei' }, zauberspiegel: { art: 'wackel', klang: 'zauber', p: 'stern', sagt: 'zauberspiegel' }, kiste: { art: 'wackel', gib: ['baustein', 'baustein2', 'baustein3'], klang: 'klopf', sagt: 'bausteine' }, bild: { art: 'pendel', klang: 'glitzer', p: 'stern' },
      eule: { art: 'schalter', klang: ['fluester', 'eule'], p: 'stern' }, brett: { art: 'still' }, truhe: { art: 'schalter', klang: ['klopf', 'klimper'], p: 'stern' }, kessel: { art: 'wackel', klang: 'blubb', strom: ['blase', .5, .05, 2.6] }, besen: { art: 'flug', klang: 'wusch', p: 'stern' }, tisch: { art: 'wackel', klang: 'klopf' },
      buch: { art: 'schalter', klang: ['papier', 'papier'], p: 'stern' }, kugel: { art: 'wackel', klang: 'zauber', p: 'stern' }, teleskop: { art: 'wackel', klang: 'glitzer', strom: ['stern', .05, .05, 1.6] }, mond: { art: 'schalter', haengt: 1, klang: ['klick', 'glitzer'], p: 'stern' },
      fledermaus: { art: 'flug', klang: 'piep', p: 'punkt', immer: .05 }, spinne: { art: 'faden', klang: 'huepf', p: 'herz' }, hut: { art: 'wackel', klang: 'klopf', geheim: ['hase', .5, .1, 3, 'zauber'] }, stab: { art: 'huepf', klang: 'zauber', p: 'stern', szene: 'zauber', lockt: 1 },
    } },
  ankleide: {
    start: [560, 960], hinweise: { podest: 'spiegel', naehen: 'naehmaschine', koffer: 'koffer', schmuck: 'schmuck' },
    dinge: {
      kamera: { art: 'wackel', foto: 1, sagt: 'kamera' }, staender: { art: 'wackel', gib: ['regenschirm', 'regenschirm2'], klang: 'stoff', sagt: 'schirme' }, hutstaender: { art: 'wackel', klang: 'klopf', szene: 'anziehen' }, haarbuerste: { art: 'huepf', klang: 'klopf', p: 'stern' }, muetze_: { art: 'huepf', klang: 'plumps', p: 'herz' }, tischchen: { art: 'wackel', klang: 'tuer' }, spiegel2: { art: 'pendel', klang: 'glitzer', p: 'herz' }, baellebad: { art: 'wackel', klang: 'plumps', p: 'punkt' },
      regal: { art: 'wackel', klang: 'stoff', szene: 'anziehen' }, schachtel: { art: 'huepf', klang: 'klopf', p: 'stern', geheim: ['maus', .5, .1, 3, 'piep'] }, schachtel2: { art: 'huepf', klang: 'klopf', p: 'herz' }, schachtel3: { art: 'huepf', klang: 'klopf', p: 'punkt' },
      spiegel: { art: 'wackel', klang: 'glitzer', p: 'stern', szene: 'anziehen', lockt: 1 }, glocke: { art: 'pendel', klang: 'ring', p: 'stern' }, bueste: { art: 'wackel', klang: 'stoff', p: 'herz' }, kommode: { art: 'wackel', klang: 'tuer' }, naehmaschine: { art: 'wackel', klang: 'naehen', p: 'punkt' }, garn: { art: 'huepf', klang: 'huepf', p: 'punkt' },
      schmuck: { art: 'schalter', klang: ['klopf', 'klimper'], p: 'stern' }, bild: { art: 'pendel', klang: 'klopf', p: 'herz' }, bild2: { art: 'pendel', klang: 'klopf', p: 'punkt' }, koffer: { art: 'schalter', klang: ['klopf', 'stoff'], p: 'punkt' }, hocker: { art: 'huepf', klang: 'quietsch', p: 'punkt' }, podest: { art: 'wackel', klang: 'glitzer', p: 'stern', szene: 'anziehen' },
    } },
  boutique: {
    start: [860, 975], hinweise: { stange: 'stange', schuhe: 'schuhregal', spiegel: 'spiegel' },
    dinge: {
      kaugummi: { art: 'wackel', gib: ['bonbon', 'bonbon2'], klang: 'klick', sagt: 'kaugummi' }, kamera: { art: 'wackel', foto: 1, sagt: 'kamera' }, staender: { art: 'wackel', gib: ['regenschirm', 'regenschirm2'], klang: 'stoff', sagt: 'schirme' }, sofa: { art: 'wackel', klang: 'plumps', p: 'herz' }, teewagen: { art: 'wackel', gib: ['muffin', 'lolli'], klang: 'klimper', sagt: 'teewagen' }, muetze_: { art: 'huepf', klang: 'plumps', p: 'herz' }, bord: { art: 'still' },
      stange: { art: 'wackel', klang: 'stoff', szene: 'laden:kleid' }, bild: { art: 'pendel', klang: 'klopf', p: 'herz' }, spiegel: { art: 'wackel', klang: 'glitzer', p: 'stern', szene: 'laden:kleid', lockt: 1 }, bueste: { art: 'wackel', klang: 'stoff', szene: 'laden:oben' }, regal: { art: 'wackel', klang: 'stoff', szene: 'laden:unten' },
      schachtel: { art: 'huepf', klang: 'klopf', p: 'herz', geheim: ['hase', .5, .1, 3, 'zauber'] }, schachtel2: { art: 'huepf', klang: 'klopf', p: 'stern' }, hutstaender: { art: 'wackel', klang: 'klopf', szene: 'laden:kopf' }, schuhregal: { art: 'wackel', klang: 'klopf', szene: 'laden:schuhe' }, theke: { art: 'wackel', klang: 'tuer', p: 'punkt' },
      kasse: { art: 'huepf', klang: 'ring', p: 'stern' }, vase: { art: 'wackel', klang: 'blume', p: 'herz' }, lampe: { art: 'schalter', haengt: 1, klang: ['klick', 'klick'], p: 'punkt' }, glocke: { art: 'pendel', klang: 'ring', p: 'stern' }, tasche: { art: 'huepf', klang: 'papier', p: 'herz' }, hocker: { art: 'huepf', klang: 'quietsch', p: 'punkt' },
    } },
  katzenkorb: {
    verkauf: 1, start: [1020, 985], hinweise: { pflege: 'pflegekorb', katze: 'polster5', glas: 'glas', korb: 'korb' },
    dinge: {
      laufrad: { art: 'rad', sagt: 'laufrad' }, laufradfuss: { art: 'still' }, futter: { art: 'wackel', futter: 1, sagt: 'futter' }, tipi: { art: 'wackel', klang: 'stoff', p: 'herz' }, aquarium: { art: 'still', klang: 'blubb', strom: ['blase', .5, .6, 1.5], schwimmt: ['fisch', 'fisch2'] }, schrank_: { art: 'wackel', klang: 'tuer' }, haarbuerste: { art: 'huepf', klang: 'klopf', p: 'stern', sagt: 'buerste' },
      pflegekorb: { art: 'huepf', klang: 'miau', p: 'herz', szene: 'pflege', lockt: 1 }, bank: { art: 'still' }, polster1: { art: 'wackel', klang: 'stoff', p: 'punkt' }, polster2: { art: 'wackel', klang: 'stoff', p: 'punkt' }, polster3: { art: 'wackel', klang: 'stoff', p: 'punkt' }, polster4: { art: 'wackel', klang: 'stoff', p: 'herz' }, polster5: { art: 'wackel', klang: 'stoff', p: 'herz' }, polster6: { art: 'wackel', klang: 'stoff', p: 'herz' }, polster7: { art: 'wackel', klang: 'stoff', p: 'herz' }, polster8: { art: 'wackel', klang: 'stoff', p: 'herz' }, polster9: { art: 'wackel', klang: 'stoff', p: 'herz' }, polster10: { art: 'wackel', klang: 'stoff', p: 'herz' }, polster11: { art: 'wackel', klang: 'stoff', p: 'herz' },
      kratzbaum: { art: 'wackel', klang: 'stoff', p: 'punkt' }, bild: { art: 'pendel', klang: 'blubb', p: 'punkt' }, regal: { art: 'still' }, glas: { art: 'huepf', klang: 'klopf', p: 'stern' }, kanne: { art: 'huepf', klang: 'platsch', p: 'tropfen' }, korb: { art: 'wackel', klang: 'huepf', p: 'punkt', geheim: ['igel', .5, .2, 3, 'piep'], schnitt: .45 },
      uhr: { art: 'wackel', klang: 'kuckuck', wirf: ['kuckuck', .5, .42, 34] }, napf: { art: 'huepf', klang: 'mampf', p: 'punkt' }, napf2: { art: 'huepf', klang: 'platsch', p: 'tropfen' }, maus: { art: 'huepf', klang: 'piep', p: 'herz' }, ball: { art: 'huepf', klang: 'ring', p: 'stern' }, lampe: { art: 'schalter', haengt: 1, klang: ['klick', 'klick'], p: 'punkt' },
    } },
  schule: {                                                            // szene 'lernen:…' öffnet ein Lernspiel (js/lernen.js)
    gast: ['lewin', 1310, 940], start: [800, 950], hinweise: { schule_tafel: 'tafel', schule_theater: 'theater', schule_lok: 'lok', schule_schieber: 'schieber', schule_herzbaum: 'herzbaum', schule_regal: 'regal' },
    dinge: {
      tafel: { art: 'wackel', klang: 'papier', p: 'stern', szene: 'lernen:anlaut', lockt: 1 }, theater: { art: 'wackel', klang: 'stoff', p: 'note', szene: 'lernen:reim', lockt: 1 }, lok: { art: 'huepf', klang: 'tuut', p: 'punkt', strom: ['dampf', .15, 0, 1.4], szene: 'lernen:silben', lockt: 1 }, schieber: { art: 'wackel', klang: 'klimper', p: 'stern', szene: 'lernen:rechnen', lockt: 1 }, herzbaum: { art: 'wackel', klang: 'fluester', p: 'herz', szene: 'lernen:herzen', lockt: 1 },
      wagon: { art: 'huepf', klang: 'klopf', p: 'punkt', szene: 'lernen:silben' }, wagon2: { art: 'huepf', klang: 'klopf', p: 'punkt', szene: 'lernen:silben' },
      uhr: { art: 'wackel', klang: 'kuckuck', wirf: ['kuckuck', .5, .42, 34] }, bild: { art: 'pendel', klang: 'glitzer', p: 'stern' }, schulglocke: { art: 'pendel', klang: 'ring', p: 'note' }, regal: { art: 'wackel', klang: 'papier', p: 'stern', szene: 'lernen:lesen', lockt: 1 }, pult: { art: 'wackel', klang: 'tuer', p: 'punkt', geheim: ['maus', .5, .98, 5, 'piep'] }, globus: { art: 'dreh', klang: 'wusch', p: 'stern' }, stifte: { art: 'huepf', klang: 'klimper', p: 'punkt' },
      bank1: { art: 'wackel', klang: 'klopf', p: 'punkt' }, bank2: { art: 'wackel', klang: 'klopf', p: 'punkt' }, hocker: { art: 'huepf', klang: 'quietsch', p: 'punkt' }, hocker2: { art: 'huepf', klang: 'quietsch', p: 'punkt' }, heft: { art: 'huepf', klang: 'papier', p: 'stern', sagt: 'schule_heft' }, staender_: { art: 'still' }, eule: { art: 'schalter', klang: ['fluester', 'eule'], p: 'stern', sagt: 'schule_eule' },
      ranzen: { art: 'huepf', gib: ['apfel', 'brot', 'banane'], klang: 'klick', sagt: 'schule_ranzen' }, tuete: { art: 'huepf', gib: ['bonbon', 'lolli', 'schokolade', 'bonbon2'], klang: 'papier', sagt: 'schule_tuete' }, ball: { art: 'huepf', klang: 'ring', p: 'stern' },
    } },
  einhornwiese: {
    // Vier Bereiche: Teich, Stall, Futterplatz, Reitplatz. weit: so weit reicht die Wiese über die Bühne hinaus, bereiche: Bildmitte je Pfeiltipp, vorne: Dinge ganz vorn (Bild, Kamerastand)
    weit: 3310, streifen: 1, bereiche: [-2190, -150, 2010, 3950], vorne: [['einhornwiese_vorne_pilz', -2990], ['einhornwiese_vorne_blumen', -950], ['einhornwiese_vorne_pilz', 1210], ['einhornwiese_vorne_blumen', 3150]],
    start: [-270, 985], startVon: { reiten: [3560, 985] }, hinweise: { album: 'album', stall: 'stall', bogen: 'startbogen', heu: 'heu', huerde: 'huerde' },
    dinge: {
      sonne: { art: 'dreh', klang: 'glitzer', p: 'stern' }, wolke: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, wolke2: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, baum: { art: 'wackel', klang: 'fluester', p: 'punkt' }, baum2: { art: 'wackel', klang: 'vogel', p: 'herz' },
      zaun: { art: 'wackel', klang: 'klimper', p: 'punkt' }, zaun2: { art: 'wackel', klang: 'klimper', p: 'stern' }, zaun3: { art: 'wackel', klang: 'klimper', p: 'punkt' }, stall: { art: 'tor', lockt: 1 }, album: { art: 'wackel', album: 1, lockt: 1 },
      buersten: { art: 'wackel', klang: 'stoff', p: 'stern', braucht: 1, sagt: 'buersten' }, schmuckstand: { art: 'wackel', klang: 'glitzer', p: 'herz', braucht: 1, schmuck: 1 }, trog: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .5, .2, 1.6] }, heu: { art: 'wackel', klang: 'stoff', p: 'punkt' }, beet: { art: 'wackel', klang: 'huepf', gib: ['karotte'], sagt: 'beet' }, tonne: { art: 'wackel', klang: 'klopf', gib: ['apfel'] },
      startbogen: { art: 'wackel', klang: 'fanfare', p: 'stern', lockt: 1 }, wolke3: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, baum3: { art: 'wackel', klang: 'vogel', p: 'punkt' }, schilf: { art: 'wackel', klang: 'fluester', p: 'punkt' }, huerde2: { art: 'wackel', klang: 'klopf', p: 'stern' },
      huerde: { art: 'wackel', klang: 'klopf', p: 'stern' }, teich: { art: 'wackel', klang: 'platsch', strom: ['tropfen', .5, .3, 1.4], geheim: ['seepferd', .5, .5, 4, 'platsch'], schnitt: .55 }, frosch: { art: 'huepf', hoch: 1, klang: 'quietsch', p: 'herz' }, pilz: { art: 'huepf', klang: 'huepf', p: 'punkt' }, blumen: { art: 'wackel', klang: 'blume', p: 'punkt' }, blumen2: { art: 'wackel', klang: 'blume', p: 'herz' },
    } },
  fruehling: {
    start: [860, 975], hinweise: { huhn: 'huhn', orgel: 'orgel', korb: 'korb' },
    dinge: {
      sonne: { art: 'dreh', klang: 'glitzer', p: 'stern' }, wolke: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, wolke2: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, baum: { art: 'wackel', klang: 'fluester', p: 'herz' }, baum2: { art: 'wackel', klang: 'vogel', p: 'punkt' }, zaun: { art: 'wackel', klang: 'klimper', p: 'punkt' }, zaun2: { art: 'wackel', klang: 'klimper', p: 'stern' },
      stand: { art: 'wackel', klang: 'ring', gib: ['schokolade'], sagt: 'osterstand' }, osterbaum: { art: 'wackel', klang: 'kristall', p: 'stern' }, orgel: { art: 'wackel', klang: 'tanz', tanz: 3.4, strom: ['note', .5, .1, 3.2] }, korb: { art: 'wackel', klang: 'papier', p: 'punkt', geheim: ['hase', .5, .55, 3, 'kichern'], schnitt: .55 }, huhn: { art: 'huepf', klang: 'gackern', p: 'punkt', huhn: 1 },
      ballons: { art: 'huepf', klang: 'ballon', p: 'herz' }, tulpen: { art: 'wackel', klang: 'blume', p: 'herz' }, karre: { art: 'wackel', klang: 'quietsch', p: 'punkt' }, blumen: { art: 'wackel', klang: 'blume', p: 'punkt' }, blumen2: { art: 'wackel', klang: 'blume', p: 'herz' }, kueken: { art: 'huepf', klang: 'piep', p: 'herz' }, kueken2: { art: 'huepf', klang: 'piep', p: 'herz' },
    } },
  sommer: {
    start: [800, 975], hinweise: { muehle: 'fluegel', stand: 'stand', huegel: 'huegel' },
    dinge: {
      sonne: { art: 'dreh', klang: 'glitzer', p: 'stern' }, wolke: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, wolke2: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, baum: { art: 'wackel', klang: 'fluester', p: 'punkt' }, zaun: { art: 'wackel', klang: 'klimper', p: 'punkt' }, reihe: { art: 'wackel', klang: 'blume', p: 'stern' }, reihe2: { art: 'wackel', klang: 'blume', p: 'stern' }, reihe3: { art: 'wackel', klang: 'blume', p: 'stern' },
      scheuche: { art: 'wackel', klang: 'kichern', p: 'herz', huhn: 1 }, stand: { art: 'wackel', klang: 'ring', gib: ['orange', 'erdbeere', 'banane'], sagt: 'obststand' }, bienen: { art: 'wackel', klang: 'fluester', p: 'stern', wirf: ['biene3', .5, .5, 120] }, schirm: { art: 'wackel', klang: 'wusch', p: 'stern' }, muehle: { art: 'wackel', klang: 'klopf', p: 'punkt' }, fluegel: { art: 'rad', klang: 'wusch' },
      teich: { art: 'wackel', klang: 'platsch', strom: ['tropfen', .5, .3, 1.4] }, frosch: { art: 'huepf', hoch: 1, klang: 'quak', p: 'herz' }, huegel: { art: 'wackel', klang: 'plumps', p: 'punkt', geheim: ['maulwurf', .5, .5, 3, 'kichern'], schnitt: .5 }, heu: { art: 'wackel', klang: 'stoff', p: 'punkt' }, biene: { art: 'flug', immer: 1, klang: 'vogel', p: 'stern' }, biene2: { art: 'flug', immer: 1, klang: 'vogel', p: 'stern' }, blumen: { art: 'wackel', klang: 'blume', p: 'herz' },
    } },
  herbst: {
    start: [800, 975], hinweise: { drachen: 'drachen', laterne: 'laterne', stamm: 'stamm' },
    dinge: {
      sonne: { art: 'dreh', klang: 'glitzer', p: 'stern' }, wolke: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, wolke2: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, baum: { art: 'wackel', klang: 'stoff', p: 'herbst_d_blatt_orange' }, baum2: { art: 'wackel', klang: 'stoff', p: 'herbst_d_blatt_rot' }, baum3: { art: 'wackel', klang: 'stoff', p: 'herbst_d_blatt_gelb' }, zaun: { art: 'wackel', klang: 'klimper', p: 'punkt' }, zaun2: { art: 'wackel', klang: 'klimper', p: 'stern' },
      drachen: { art: 'huepf', hoch: 1, klang: 'wusch', p: 'stern' }, vogelhaus: { art: 'wackel', klang: 'klopf', p: 'punkt' }, vogel: { art: 'huepf', klang: 'vogel', p: 'herz' }, holz: { art: 'wackel', klang: 'klopf', p: 'punkt' }, karre: { art: 'wackel', klang: 'quietsch', p: 'punkt' }, stamm: { art: 'wackel', klang: 'klopf', p: 'punkt', geheim: ['fuchs', .5, .1, 3, 'kichern'] },
      stumpf: { art: 'still' }, hoernchen: { art: 'huepf', klang: 'quietsch', p: 'herz', huhn: 1 }, korb: { art: 'wackel', klang: 'papier', gib: ['apfel', 'birne'], sagt: 'apfelkorb' }, laterne: { art: 'schalter', klang: ['klick', 'glitzer'], p: 'stern' }, kuerbisse: { art: 'huepf', klang: 'plumps', p: 'punkt' }, kastanien: { art: 'wackel', klang: 'klopf', gib: ['nuss'], sagt: 'kastanien' }, pilz: { art: 'huepf', klang: 'huepf', p: 'punkt' }, pilz2: { art: 'huepf', klang: 'huepf', p: 'punkt' },
    } },
  winter: {
    start: [800, 975], hinweise: { baum: 'baum', karussell: 'karussell', iglu: 'iglu' },
    dinge: {
      mond: { art: 'wackel', klang: 'glitzer', p: 'stern' }, wolke: { art: 'huepf', klang: 'glitzer', p: 'winter_d_flocke' }, wolke2: { art: 'huepf', klang: 'glitzer', p: 'winter_d_flocke' }, tanne: { art: 'wackel', klang: 'stoff', p: 'winter_d_flocke' }, tanne2: { art: 'wackel', klang: 'stoff', p: 'winter_d_flocke' }, tanne3: { art: 'wackel', klang: 'stoff', p: 'winter_d_flocke' },
      baum: { art: 'schalter', klang: ['klick', 'glitzer'], p: 'stern', sagt: 'weihnachtsbaum' }, haus: { art: 'wackel', klang: 'feuer', p: 'herz', strom: ['dampf', .72, .06, 2.6] }, stand: { art: 'wackel', klang: 'ring', gib: ['keks', 'apfel', 'schokolade'], sagt: 'winterstand' }, glocken: { art: 'wackel', klang: 'ring', p: 'note' }, karussell: { art: 'karussell', sagt: 'karussell' }, schneemann: { art: 'wackel', klang: 'kichern', p: 'herz', huhn: 1 },
      schlitten: { art: 'wackel', klang: 'papier', p: 'stern' }, iglu: { art: 'wackel', klang: 'klopf', p: 'winter_d_flocke', geheim: ['pinguin', .45, .1, 3, 'quietsch'] }, laterne: { art: 'schalter', klang: ['klick', 'klick'], p: 'stern' }, stangen: { art: 'wackel', klang: 'klimper', p: 'herz' }, voegelchen: { art: 'huepf', klang: 'vogel', p: 'herz' },
    } },
  eisstand: {
    start: [560, 965], hinweise: { wagen: 'wagen', ballon: 'ballons', brunnen: 'brunnen' },
    dinge: {
      gestell: { art: 'still' }, schaukel: { art: 'schaukel', klang: 'wusch', sagt: 'schaukel' }, sandkasten: { art: 'wackel', gib: ['eimerchen'], klang: 'rassel', sagt: 'sandkasten' }, karussell: { art: 'karussell', sagt: 'karussell' }, zuckerstand: { art: 'wackel', gib: ['zuckerwatte'], klang: 'wusch', sagt: 'zuckerwatte' }, blasen: { art: 'wackel', puste: 11, sagt: 'blasen' },
      sonne: { art: 'dreh', klang: 'glitzer', p: 'stern' }, wolke: { art: 'huepf', klang: 'wasser', strom: ['tropfen', .5, .9, 2] }, baum: { art: 'wackel', klang: 'fluester', p: 'punkt' }, baum2: { art: 'wackel', klang: 'vogel', p: 'herz' }, zaun: { art: 'wackel', klang: 'klimper', p: 'punkt' }, wagen: { art: 'tor', lockt: 1 }, schild: { art: 'wackel', klang: 'mampf', p: 'herz' },
      schirm: { art: 'wackel', klang: 'wusch', p: 'stern' }, brunnen: { art: 'wackel', klang: 'wasser', strom: ['tropfen', .5, .1, 2.4], geheim: ['pinguin', .5, .62, 3, 'platsch'], schnitt: .62 }, ballons: { art: 'huepf', klang: 'ballon', p: 'herz' }, blumen: { art: 'wackel', klang: 'blume', p: 'punkt' }, blumen2: { art: 'wackel', klang: 'blume', p: 'herz' }, igel: { art: 'huepf', klang: 'piep', p: 'herz' }, vogel: { art: 'huepf', klang: 'vogel', p: 'herz' },
    } },
};
