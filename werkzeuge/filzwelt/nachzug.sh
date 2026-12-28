#!/bin/sh
# Kinderzimmer mit einzeln beweglichem Teddy und Bildern
cd "$(dirname "$0")"; while pgrep -f "schlange.sh" >/dev/null; do sleep 3; done
z(){ "$@" 2>&1 | grep --line-buffered "fertig\|Error\|line"; }
z python zimmer.py wand,mitte,teddy,bild_0,bild_1; z env K=.6 N=24 python zimmer.py haus; z python raeume.py bad d_schaum
z python raeume.py kueche 'd_*'
z python raeume.py bad d_waschbecken; z python raeume.py wohnzimmer d_sofa,'d_kamin*',d_klavier,d_tisch; z python raeume.py esszimmer d_esstisch; z python raeume.py katzenzimmer d_regal; z python raeume.py dachboden d_tisch; z python raeume.py ankleide d_regal,d_kommode
for r in kueche bad wohnzimmer esszimmer katzenzimmer dachboden ankleide; do z python raeume.py $r punkte; done; echo ENDE
