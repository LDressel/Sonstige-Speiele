// Ball auf der Prinzessinneninsel: Schmuckstellen, Tanzschritte, Gäste und Belohnung.
import { BELOHNUNG } from './inseln.js';
/** Feste Stellen für den Schmuck. Gezogenes rastet an der nächsten freien Stelle seiner Art ein. */
export const STELLEN = {
  girlande: [[353, 228], [800, 228], [1247, 228]],
  laterne: [[353, 322], [800, 322], [1247, 322]],
  fackel: [[262, 772], [1338, 772], [212, 1000], [1388, 1000]],
};
export const PFOSTEN = [130, 577, 1023, 1470], TANZPLATZ = [800, 900, 1.33];
export const PLATZ = { lewin: [560, 905], helena: [800, 945], lotte: [1040, 905] };
/** Tippen wechselt zwischen diesen Schritten ab, Wischen und Kreisen haben eigene. */
export const TIPPSCHRITTE = ['klatsch', 'huefte', 'sprung'], DAUER = { klatsch: 1.9, huefte: 2.4, sprung: 1, links: 1.3, rechts: 1.3, dreh: 1.5, welle: 2.2, knicks: 1 };
export const BLUETEN = [[420, 860], [680, 1015], [930, 1015], [1180, 860], [680, 800], [920, 800], [390, 960], [1210, 960]];
export const TIERPLATZ = { katze: [[1492, 868], [560, 1096], [1040, 1096], [1568, 825], [680, 1102], [920, 1102], [1440, 800], [800, 1104], [30, 742], [118, 738], [1655, 880], [-65, 790]], einhorn: [[470, 700], [1130, 700], [640, 690], [960, 690], [800, 685], [330, 690], [1270, 690], [555, 655], [1045, 655], [720, 650], [880, 650], [410, 652]] };
/** 1 bis 3 Münzen: je mehr verschiedene Tanzschritte, desto mehr. */
export const ballLohn = arten => Math.min(BELOHNUNG.hoechstens, 1 + (arten >= 2) + (arten >= 4));
