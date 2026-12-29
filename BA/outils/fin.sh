#!/bin/bash
# passage complet après la dernière modification : résultats dans verif/, vignettes, captures dans v1/
cd /home/claude/vague7/BA/outils; V=../verif
{ python3 verif.py; python3 clics.py; } > $V/valeurs-gestes.txt 2>&1
python3 rythme_exact.py ub-c 538 > $V/rythme-538.txt 2>&1; python3 rythme_exact.py ub-c 360 > $V/rythme-360.txt 2>&1
python3 combos.py 360,390,538 > $V/combinaisons.txt 2>&1
./tout.sh
( cd /home/claude/sim-v7-BA && for n in 01 02 05 07; do node --check universite/biologie/sims-$n.js || echo KO $n; done; python3 kit/test_sims.py universite/biologie --only ub-c01-condensation,ub-c02-surface-volume,ub-c05-couplage-atp,ub-c07-maturation-arn,ub-c07-pcr-gel,$(cat /tmp/ba/autres.txt); python3 kit/check-course.py universite/biologie ) > $V/tests-kit.txt 2>&1
python3 vignettes.py > $V/captures.txt 2>&1; python3 captures.py ../v1 >> $V/captures.txt 2>&1
echo TERMINE >> $V/captures.txt
