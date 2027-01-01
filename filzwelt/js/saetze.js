// Passt ein Satz zu dem, was gerade im Raum ist? Regeln in daten/saetze.js
import { stand, setzePruefer } from './kern.js';
import { PASST, DRAUSSEN } from '../daten/saetze.js';

export function baueSaetze(welt) {
  const passt = id => {
    const r = PASST[id]; if (!r) return true; const s = welt.szene, l = s?.dinge || [], hier = n => l.find(o => o.n === n && !o.halter && !o.amFinger), k = s?.katzen || [];
    if (r.da && !r.da.every(hier)) return false; if (r.eine && !r.eine.some(hier)) return false; if (r.zu && !(hier(r.zu) && !hier(r.zu).z)) return false; if (r.platz && hier(r.platz)?.neu) return false;
    if (r.wer && !s?.leute?.().some(p => p.wer === r.wer)) return false;
    if (r.katze && !k.some(c => r.katze === 'da' || !!c.fest === (r.katze === 'kauf'))) return false;
    if (r.einhorn && !s?.einhorn?.herde.some(e => !e.weg)) return false;
    if (r.offen && !stand.orte[r.offen]) return false; if (r.zuOrt && stand.orte[r.zuOrt]) return false;
    if (r.moebel && !l.some(o => o.moebel?.n === r.moebel)) return false; if (r.drinnen && DRAUSSEN.includes(s?.name)) return false;
    if (r.rest !== undefined && !!s?.ostern?.uebrig !== !!r.rest) return false;
    return true;
  };
  setzePruefer(id => { for (let i = 0; i < 3 && id; i++) { if (passt(id)) return id; id = PASST[id].sonst; } return null; });
  return passt;
}
