// Alle Kleidungsstücke. Bilder: werkzeuge/filzwelt/kleider.py. Jedes Stück passt allen drei Puppen.
// platz: wo es sitzt. Ein Kleid ersetzt Oberteil und Hose und umgekehrt. (Preise kommen mit der Boutique.)
export const KLEIDUNG = {
  kleid: ['kleid_punkte', 'kleid_karo', 'kleid_sonne', 'kleid_bunt'],
  oben: ['oben_ringel', 'oben_herz', 'oben_gruen'],
  unten: ['unten_latz', 'unten_lang', 'unten_rock'],
  schuhe: ['schuhe_rot', 'schuhe_lila', 'schuhe_braun', 'schuhe_stiefel'],
  kopf: ['hut_stroh', 'hut_krone', 'hut_zauber', 'haar_schleife', 'haar_blume', 'haar_stern'],
};
export const PLAETZE = Object.keys(KLEIDUNG);
export const VERDRAENGT = { kleid: ['oben', 'unten'], oben: ['kleid'], unten: ['kleid'], schuhe: [], kopf: [] };
export const TEILE = ['rumpf', 'kleid', 'bund', 'hose_l', 'hose_r', 'aermel', 'schuh_l', 'schuh_r', 'hut'];
