// Schloss auf der Prinzessinneninsel. Bilder: werkzeuge/filzwelt/insel_schloss.py. Möbel verhalten sich wie in moebel.js, Türen und Dinge der Halle wie in raeume.js
const sitz = (x, y, klang = 'plumps') => ({ pose: 'sitz', x, y, klang, teil: 'herz', satz: 's_sofa' }), wackel = (klang, p = 'stern', mehr = {}) => ({ art: 'wackel', klang, p, ...mehr }), steh = (x, arme, klang, immer, teil, satz) => ({ pose: 'steh', x, arme, klang, immer, teil, satz });
const licht = { art: 'schalter', klang: ['klick', 'glitzer'], p: 'punkt', licht: 1 }, bett = (x, y) => ({ d: wackel('schnurren'), stelle: { pose: 'liegt', x, y, klang: 'schnurren', teil: 'stern', satz: 's_bett', frei: 1 } }), wand = (klang, p = 'stern') => ({ ort: 'wand', d: wackel(klang, p) }), teppich = { ort: 'teppich', d: { art: 'still' } };
export const SCHLOSSMOEBEL = {
  perlthron: { d: wackel('fanfare'), stelle: { ...sitz(.5, .56, 'fanfare'), satz: 's_thron', vor: 30 } }, muschelbett: bett(.62, .6), prinzessinnenbett: bett(.62, .7), samtsofa: { d: wackel('plumps', 'herz'), stelle: { ...sitz(.55, .58), vor: 30 } }, samthocker: { d: wackel('quietsch', 'punkt'), stelle: sitz(.5, .22, 'quietsch') },
  festtafel: { d: wackel('klopf', 'herz'), platte: .1 }, schminktisch: { d: wackel('glitzer'), stelle: steh(-.05, 'vor', 'glitzer', 2.2, 'stern', 's_model') }, goldkommode: { d: wackel('tuer'), platte: .08 }, schatztruhe: { d: { art: 'schalter', klang: ['klopf', 'klimper'], p: 'stern' }, stelle: steh(-.1, 'vor', 'klimper', 2.2, 'stern', 's_schatz') },
  kerzenstaender: { d: licht }, perlenleuchter: { ort: 'decke', d: licht }, wandfackel: { ort: 'wand', d: { ...licht, klang: ['klick', 'feuer'] } },
  buntglas: wand('glitzer'), seefenster: wand('vogel'), goldspiegel: wand('glitzer'), katzenbild: wand('miau', 'herz'), wappen: wand('fanfare'), banner_rot: wand('stoff', 'herz'), banner_blau: wand('stoff'),
  ritter: { d: wackel('klimper'), stelle: steh(-.25, 'hoch', 'klimper', 2.4, 'stern', 's_ritter') }, blumensaeule: { d: wackel('blume', 'herz') }, rosenbogen: { d: wackel('blume', 'herz'), stelle: steh(.5, 'hoch', 'blume', 2.4, 'herz', 's_model') }, springbrunnen: { d: { ...wackel('platsch', 'tropfen'), strom: ['tropfen', .5, .1, 2.5] }, stelle: { pose: 'rein', x: .5, y: .84, arme: 'hoch', klang: 'platsch', immer: 2.2, teil: 'tropfen', satz: 's_planschen' } },
  harfe: { d: { art: 'wackel', tasten: 7, klang: 'xylo', p: 'note' }, stelle: steh(-.1, 'tasten', 'xylo', .4, 'note', 's_harfe') }, kutsche: { d: wackel('klopf'), stelle: { pose: 'sitz', x: .47, y: .62, vor: 1, arme: 'hoch', klang: 'fanfare', immer: 2.4, teil: 'stern', satz: 's_kutsche' } },
  katzenschloss: { d: wackel('miau', 'herz'), stelle: { ...sitz(.5, .56, 'schnurren'), satz: 's_katzenkorb' } }, katzenbett: { d: wackel('schnurren', 'herz'), stelle: { ...sitz(.5, .86, 'schnurren'), satz: 's_katzenkorb' } },
  goldnapf: { zug: { tut: 'schuetteln', gr: 110 }, d: { art: 'huepf', klang: 'mampf', p: 'punkt' } }, kronenkissen: { zug: { tut: 'schuetteln', gr: 130 }, d: { art: 'huepf', klang: 'fanfare', p: 'stern' } }, drachenei: { zug: { tut: 'kuscheln', gr: 130 }, d: { art: 'huepf', klang: 'quietsch', p: 'stern' } },
  laeufer: teppich, pfotenteppich: teppich, muschelteppich: teppich,
};
// Regal beim Einrichten im Schloss: [Name, Bild für den Knopf, Inhalt]. Auch Möbel aus dem Baumhaus stehen bereit
export const SCHLOSSREGAL = [
  ['tapete', 'w_saal', ['w_saal', 'w_mond', 'w_katzen', 'w_herzen', 'w_wolken', 'w_sterne', 'w_blumen']], ['boden', 'b_lagune', ['b_marmor', 'b_lagune', 'b_bambus', 'laeufer', 'muschelteppich', 'pfotenteppich', 'b_rosa', 'b_lila', 'b_wiese', 'teppich_herz']],
  ['sitzen', 'perlthron', ['perlthron', 'muschelbett', 'prinzessinnenbett', 'samtsofa', 'samthocker', 'sofa_rosa', 'sitzkissen', 'stuhl_rosa']], ['schrank', 'schminktisch', ['festtafel', 'schminktisch', 'goldkommode', 'schatztruhe', 'schrank', 'buecherregal', 'tisch']],
  ['licht', 'perlenleuchter_1', ['perlenleuchter', 'kerzenstaender', 'wandfackel', 'leuchter', 'mond', 'kamin']], ['wand', 'buntglas', ['buntglas', 'seefenster', 'goldspiegel', 'katzenbild', 'wappen', 'banner_rot', 'banner_blau', 'girlande', 'wandsterne', 'regenbogen']],
  ['katzen', 'katzenschloss', ['katzenschloss', 'katzenbett', 'goldnapf', 'koerbchen', 'kratzbaum', 'tunnel', 'karton']], ['spielen', 'kutsche', ['kutsche', 'harfe', 'rutsche', 'baellebad', 'tipi', 'klavier', 'plattenspieler', 'teleskop', 'teddy', 'ball']],
  ['deko', 'ritter', ['ritter', 'rosenbogen', 'blumensaeule', 'springbrunnen', 'kronenkissen', 'drachenei', 'pflanze', 'vase', 'standuhr', 'kissen_rosa']],
];
/** Die drei Zimmer. w, b, m: so sehen sie beim ersten Besuch aus, danach gilt der Spielstand. */
export const SCHLOSSZIMMER = {
  schlosssaal: { w: 'saal', b: 'marmor', start: [560, 960], m: [['laeufer', 800, 900], ['perlthron', 800, 815], ['buntglas', 480, 400], ['buntglas', 1120, 400]] },
  schlossmond: { w: 'mond', b: 'lagune', start: [870, 960], m: [['muschelteppich', 800, 910], ['muschelbett', 560, 820], ['seefenster', 1090, 400]] },
  schlosskatzen: { w: 'katzen', b: 'bambus', start: [870, 960], m: [['pfotenteppich', 800, 915], ['katzenschloss', 520, 815], ['katzenbild', 1000, 360]] },
};
export const HOECHSTENS_KATZEN = 4;                                                  // je Schlosszimmer
export const SCHLOSSPLAETZE = [[1020, 995], [560, 1000], [1500, 990], [120, 990], [1600, 905], [60, 905], [-120, 985], [1760, 985]];
const kissen = {}; for (let i = 1; i <= 10; i++) { kissen['kissen' + i] = { art: 'wackel', klang: 'stoff', p: 'herz' }; kissen['sockel' + i] = { art: 'still' }; }
export const SCHLOSSHALLE = {
  verkauf: 1, start: [800, 965], hinweise: { katze: 'kissen4', saal: 'torsaal', mond: 'tormond', katzen: 'torkatzen', strand: 'strandtor', ritter: 'ritter' },
  dinge: {
    torsaal: { art: 'wackel', klang: 'tuer', p: 'stern', szene: 'schlosssaal', lockt: 1 }, tormond: { art: 'wackel', klang: 'tuer', p: 'stern', szene: 'schlossmond', lockt: 1 }, torkatzen: { art: 'wackel', klang: 'tuer', p: 'herz', szene: 'schlosskatzen', lockt: 1 }, strandtor: { art: 'wackel', klang: 'vogel', p: 'stern', szene: 'kroneninsel', lockt: 1 },
    fenster: { art: 'wackel', klang: 'glitzer', p: 'stern' }, ritter: { art: 'wackel', klang: 'klimper', p: 'stern', geheim: ['maus', .5, .98, 4, 'piep'] }, saeule: { art: 'wackel', klang: 'blume', p: 'herz' }, leuchter: { art: 'schalter', haengt: 1, klang: ['klick', 'glitzer'], p: 'punkt' }, banner: { art: 'wackel', klang: 'stoff', p: 'herz' }, banner2: { art: 'wackel', klang: 'stoff', p: 'stern' }, ...kissen,
  },
};
