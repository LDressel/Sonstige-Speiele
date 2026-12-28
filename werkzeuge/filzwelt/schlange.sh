#!/bin/sh
# Alles außer den Zimmern: Puppen, Kleidung, Zauberwerkstatt, Haus. Wartet, bis alles.sh fertig ist.
cd "$(dirname "$0")"; while pgrep -f "alles.sh" >/dev/null; do sleep 3; done
z(){ "$@" 2>&1 | grep --line-buffered "fertig\|Error\|line"; }
for p in helena lewin lotte; do for s in vorn seite; do z python puppen.py $p $s; done; done
z python kleider.py alles; z python haus.py zauber alles; z python haus.py haus alles; echo ENDE
