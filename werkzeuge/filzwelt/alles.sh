#!/bin/sh
# Rendert alles nacheinander (nie zwei zugleich, sonst reicht der Grafikspeicher nicht). Dauert etwa eine halbe Stunde.
cd "$(dirname "$0")"
for r in ${*:-kueche bad wohnzimmer esszimmer katzenzimmer dachboden ankleide}; do
  python raeume.py $r alles 2>&1 | grep "fertig\|Error\|line"; K=.6 N=24 python raeume.py $r haus 2>&1 | grep "fertig\|Error\|line"
done
echo ENDE
