// Filzschule: welche Station welche Spiele hat. Aufgaben selbst: js/aufgaben.js, Bedienung: js/lernen.js
export const STEMPEL = 8;                                            // so viele Stempel ergeben einen Schein
// Reihenfolge der Spiele je Schwierigkeit. Eine Runde geht der Reihe nach durch, beim nächsten Mal wird anderswo angefangen.
export const STATIONEN = {
  reim: { bild: 'schule_d_theater', spiele: [['reim_was', 'reim_paare', 'reim_katze'], ['reim_was', 'reim_nicht', 'reim_paare', 'reim_katze', 'reim_korb'], ['reim_nicht', 'reim_paare', 'reim_katze', 'reim_korb', 'reim_was']] },
  silben: { bild: 'schule_d_lok', spiele: [['schwing', 'schwing', 'silben_zug'], ['schwing', 'silben_zug', 'silben_zahl', 'silben_lang'], ['silben_zug', 'schwing', 'silben_zahl', 'silben_lang']] },
  anlaut: { bild: 'schule_d_tafel', spiele: [['an_gleich', 'an_verbinde', 'an_buchstabe', 'an_korb'], ['an_verbinde', 'an_korb', 'an_paare', 'an_nicht', 'an_buchstabe', 'an_bild'], ['an_korb', 'an_paare', 'an_verbinde', 'an_nicht', 'an_bild', 'an_gleich']] },
  rechnen: { bild: 'schule_d_schieber', spiele: [['zaehl', 'gib', 'mehr', 'zahl_paare', 'plus'], ['plus', 'gib', 'reihe', 'minus', 'mehr', 'zahl_paare'], ['plus', 'minus', 'reihe', 'weniger', 'rechne', 'gib']] },
  lesen: { bild: 'schule_d_regal', spiele: [['les_bild', 'les_verbinde', 'les_ordne', 'les_wort'], ['les_wort', 'les_ordne', 'les_verbinde', 'les_bild', 'les_ordne'], ['les_ordne', 'les_wort', 'les_ordne', 'les_verbinde']] },   // Großbuchstaben, höchstens zwei Silben
  herzen: { bild: 'schule_d_herzbaum', spiele: [['ve_paare', 've_perlen', 've_luecke'], ['ve_paare', 've_luecke', 've_perlen'], ['ve_luecke', 've_perlen', 've_paare']] },
};
