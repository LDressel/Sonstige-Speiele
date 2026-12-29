// Alle Kleidungsstücke. Bilder: werkzeuge/filzwelt/kleider.py. Jedes Stück passt allen drei Puppen.
// platz: wo es sitzt. Ein Kleid ersetzt Oberteil und Hose und umgekehrt. KLEIDUNG gehört von Anfang an dazu, SORTIMENT gibt es in der Boutique zu kaufen.
export const KLEIDUNG = {
  kleid: ['kleid_punkte', 'kleid_karo', 'kleid_sonne', 'kleid_bunt', 'kleid_blumen', 'kleid_ringel'],
  oben: ['oben_ringel', 'oben_herz', 'oben_gruen', 'oben_stern', 'oben_marine'],
  unten: ['unten_latz', 'unten_lang', 'unten_rock', 'unten_kurz', 'unten_jeans'],
  schuhe: ['schuhe_rot', 'schuhe_lila', 'schuhe_braun', 'schuhe_stiefel', 'schuhe_turn'],
  kopf: ['hut_stroh', 'hut_krone', 'hut_zauber', 'haar_schleife', 'haar_blume', 'haar_stern', 'haar_gelb', 'hut_schirm'],
};
export const SORTIMENT = {
  kleid: ['kleid_herz', 'kleid_erdbeer', 'kleid_biene', 'kleid_nacht', 'kleid_stufen', 'kleid_regenbogen', 'kleid_meer', 'kleid_prinzessin', 'kleid_ball', 'kleid_winter'],
  oben: ['oben_punkte', 'oben_bunt', 'oben_karo', 'oben_erdbeere', 'oben_blume', 'oben_katze', 'oben_jacke', 'oben_strick'],
  unten: ['unten_rot', 'unten_blatt', 'unten_rockgelb', 'unten_rockrot', 'unten_rockblau', 'unten_latzrosa', 'unten_latzgruen', 'unten_tuell'],
  schuhe: ['schuhe_turnblau', 'schuhe_regen', 'schuhe_stiefelrosa', 'schuhe_rosa', 'schuhe_mint', 'schuhe_hase', 'schuhe_gold'],
  kopf: ['haar_rot', 'haar_lila', 'hut_muetze', 'hut_regen', 'hut_ohren', 'hut_baer', 'hut_hase', 'hut_baske', 'hut_erdbeer', 'hut_koch', 'hut_pirat', 'hut_kranz', 'hut_einhorn'],
};
export const PREISE = {
  kleid_herz: 10, kleid_erdbeer: 10, kleid_biene: 10, kleid_nacht: 12, kleid_stufen: 12, kleid_regenbogen: 12, kleid_meer: 14, kleid_prinzessin: 15, kleid_ball: 15, kleid_winter: 15,
  oben_punkte: 5, oben_bunt: 6, oben_karo: 5, oben_erdbeere: 6, oben_blume: 6, oben_katze: 7, oben_jacke: 8, oben_strick: 8,
  unten_rot: 5, unten_blatt: 5, unten_rockgelb: 6, unten_rockrot: 6, unten_rockblau: 6, unten_latzrosa: 7, unten_latzgruen: 7, unten_tuell: 8,
  schuhe_turnblau: 5, schuhe_regen: 6, schuhe_stiefelrosa: 6, schuhe_rosa: 7, schuhe_mint: 7, schuhe_hase: 8, schuhe_gold: 10,
  haar_rot: 3, haar_lila: 3, hut_muetze: 4, hut_regen: 4, hut_ohren: 5, hut_baer: 5, hut_hase: 5, hut_baske: 6, hut_erdbeer: 7, hut_koch: 6, hut_pirat: 8, hut_kranz: 8, hut_einhorn: 10,
};
// Gibt es für Scheine aus der Filzschule. Preis in Scheinen.
export const SCHULWARE = {
  kleid_melone: 4, kleid_wolken: 4, kleid_kirsche: 4, kleid_konfetti: 5, kleid_fee: 6, kleid_lavendel: 5, kleid_sterne: 6,
  oben_regenbogen: 3, oben_rosastern: 3, oben_mintkatze: 3, oben_regenjacke: 4, oben_punktjacke: 4,
  unten_karo: 3, unten_sterne: 3, unten_latzherz: 4, unten_rocklila: 3, unten_rockmint: 3,
  schuhe_baer: 3, schuhe_turnlila: 2, schuhe_silber: 3, schuhe_frosch: 3,
  hut_schule: 3, hut_frosch: 3, hut_kaefer: 3, hut_biene: 3, hut_fuchs: 4, hut_drache: 4, hut_kapitaen: 4, hut_blumentopf: 3, haar_mint: 2,
};
for (const s in SCHULWARE) { const p = s.split('_')[0]; SORTIMENT[{ hut: 'kopf', haar: 'kopf' }[p] || p].unshift(s); PREISE[s] = SCHULWARE[s]; }
// Südsee-Kleidung aus der Bambus-Boutique (Bilder: werkzeuge/filzwelt/insel_kleider.py). Preise stehen gleich daneben. Gekauftes liegt danach auch zu Hause in der Ankleide.
export const INSELPREISE = {
  kleid: { kleid_muschel: 12, kleid_suedsee: 14, kleid_koralle: 15 },
  oben: { oben_blueten: 6, oben_muschel: 6, oben_palmweste: 7, oben_prinz: 8, oben_koralle: 8 },
  unten: { unten_bast: 6, unten_palmrock: 7, unten_bastbunt: 8, unten_palmhose: 6, unten_prinz: 8 },
  schuhe: { schuhe_sandale: 4, schuhe_sandblume: 5, schuhe_muschel: 7 },
  kopf: { hut_hibiskus: 5, hut_palmkranz: 5, hut_blueten: 7, hut_prinz: 8, hut_muschel: 10, hut_perlen: 10, hut_korallen: 12 },
  schmuck: { kette_blumen: 3, kette_muschel: 5, arm_blumen: 3, arm_perlen: 4, umhang_meer: 10, umhang_bluete: 10 },
};
export const INSELWARE = Object.fromEntries(Object.entries(INSELPREISE).map(([p, l]) => [p, Object.keys(l)])); for (const l of Object.values(INSELPREISE)) Object.assign(PREISE, l);
/** Willkommensgeschenke auf der Prinzessinneninsel. */
export const GESCHENKE = { lewin: ['oben_palmweste', 'unten_palmhose', 'hut_palmkranz'], helena: ['kleid_muschel', 'hut_muschel'], lotte: ['oben_blueten', 'unten_bast', 'kette_blumen'] };
export const PLAETZE = Object.keys(KLEIDUNG);
/** Wo ein Stück sitzt, steht in seinem Namen. Umhang, Kette und Armband lassen sich mit allem kombinieren. */
export const platzVon = s => { const p = s.split('_')[0]; return p === 'hut' || p === 'haar' ? 'kopf' : p; };
export const VERDRAENGT = { kleid: ['oben', 'unten'], oben: ['kleid'], unten: ['kleid'], schuhe: [], kopf: [], umhang: [], kette: [], arm: [] };
export const TEILE = ['umhang', 'rumpf', 'kleid', 'bast', 'bund', 'spange', 'kette', 'band_l', 'hose_l', 'hose_r', 'aermel', 'schuh_l', 'schuh_r', 'hut'];
