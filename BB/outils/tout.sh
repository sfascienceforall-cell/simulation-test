#!/bin/bash
# balayage complet : démo, options, bornes, à toutes les largeurs, puis studio. Résultat dans verif/balayage.txt
cd /home/claude/vague7/BB/outils; : > ../verif/balayage.txt
for w in ${1:-360 375 390 393 420 538 1280}; do python3 balaie.py $w ${2:--} tout >> ../verif/balayage.txt 2>&1; done
python3 balaie.py 538 ${2:--} tout studio >> ../verif/balayage.txt 2>&1; echo FINI >> ../verif/balayage.txt
