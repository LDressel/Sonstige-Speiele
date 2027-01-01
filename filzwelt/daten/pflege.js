// Katzenpflege: Bedürfnisse, Schwierigkeit und Belohnung
/** Jedes Bedürfnis hat Schritte nacheinander. ding: was man dafür nimmt ('hand' = streicheln).
 *  art: gib = hinbringen | giess, dusch = darüber halten (dauer in Sekunden) | reib = hin und her streichen (weg in Bühnenpunkten) | wirf = loslassen oder werfen */
export const BEDUERFNISSE = {
  hunger: [{ ding: 'leckerli', art: 'gib' }],
  durst: [{ ding: 'kanne', art: 'giess', dauer: 2 }],
  zottel: [{ ding: 'buerste', art: 'reib', weg: 1300 }],
  spiel: [{ ding: 'wolle', art: 'wirf' }],
  schmutz: [{ ding: 'schwamm', art: 'reib', weg: 1000 }, { ding: 'brause', art: 'dusch', dauer: 2 }, { ding: 'handtuch', art: 'reib', weg: 900 }],
  muede: [{ ding: 'korb', art: 'gib' }, { ding: 'decke', art: 'gib' }, { ding: 'hand', art: 'reib', weg: 900 }],
};
/** Eine Zeile je Runde, die letzte bleibt. Jede Art kommt mindestens einmal vor. */
export const STUFEN = [
  ['hunger', 'durst'],
  ['hunger', 'durst', 'zottel'],
  ['spiel', 'hunger', 'zottel'],
  ['schmutz', 'durst', 'spiel'],
  ['muede', 'hunger', 'zottel'],
  ['hunger', 'durst', 'zottel', 'spiel', 'schmutz', 'muede'],
];
/** Diese Arten dauern länger: höchstens einmal je Runde. */
export const LANG = ['schmutz', 'muede'];
/** Hilfe nach so vielen Sekunden Warten: das passende Ding leuchtet, danach zeigt eine Hand den Weg. Nach falschen Versuchen sofort. */
export const HILFE = { leuchten: 7, hand: 14, falsch: 2 };
/** 1 bis 3 Münzen, nie 0: je weniger falsche Versuche, desto mehr. */
export const pflegeLohn = falsch => falsch <= 3 ? 3 : falsch <= 8 ? 2 : 1;
