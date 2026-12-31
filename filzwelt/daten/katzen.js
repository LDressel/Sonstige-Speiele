// Katzen aus dem Katzenkorb. Aussehen: werkzeuge/filzwelt/tiere.py (gleiche Namen). platz: Kissen im Katzenkorb
export const KATZEN = {
  schnee: { preis: 10, platz: 'polster4' }, mohrle: { preis: 12, platz: 'polster1' }, woelkchen: { preis: 14, platz: 'polster2' },
  karamell: { preis: 16, platz: 'polster3' }, kruemel: { preis: 18, platz: 'polster5' }, watte: { preis: 20, platz: 'polster6' },
  // Schulkatzen: gibt es für Scheine aus der Filzschule
  pistazie: { preis: 8, schein: 1, platz: 'polster7' }, himmelblau: { preis: 9, schein: 1, platz: 'polster8' }, zimtstern: { preis: 10, schein: 1, platz: 'polster9' },
  minka: { preis: 11, schein: 1, platz: 'polster10' }, sternchen: { preis: 12, schein: 1, platz: 'polster11' },
  // Schlosskatzen: sitzen in der Schlosshalle (ort) und wohnen danach in den Schlosszimmern
  kroenchen: { preis: 20, ort: 'schlosshalle', platz: 'kissen1' }, graf: { preis: 18, ort: 'schlosshalle', platz: 'kissen2' }, roeschen: { preis: 10, ort: 'schlosshalle', platz: 'kissen3' }, bernstein: { preis: 16, ort: 'schlosshalle', platz: 'kissen4' }, saphir: { preis: 14, ort: 'schlosshalle', platz: 'kissen5' },
  koralle: { preis: 10, ort: 'schlosshalle', platz: 'kissen6' }, mondschein: { preis: 15, ort: 'schlosshalle', platz: 'kissen7' }, rubina: { preis: 14, ort: 'schlosshalle', platz: 'kissen8' }, samtpfote: { preis: 12, ort: 'schlosshalle', platz: 'kissen9' }, smaragd: { preis: 12, ort: 'schlosshalle', platz: 'kissen10' },
};
/** Noch nicht gekaufte Katzen in diesem Laden. */
export const zuKaufen = (ort, besitz) => Object.keys(KATZEN).filter(k => (KATZEN[k].ort || 'katzenkorb') === ort && !besitz.includes(k));
// Wo gekaufte Katzen im Haus gern sitzen
export const KATZENPLAETZE = [[270, 905], [430, 990], [1200, 992], [1345, 905], [1405, 990], [760, 880]];
export const KATZENZIMMER = ['kueche', 'bad', 'wohnzimmer', 'esszimmer', 'katzenzimmer', 'dachboden', 'ankleide'];
