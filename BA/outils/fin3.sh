#!/bin/bash
# contrôles ciblés de la soirée, un navigateur à la fois, reprenable : chaque étape finie est notée dans verif/fin3.txt
cd /home/claude/vague7/BA/outils; F=../verif/fin3.txt; touch $F; export PYTHONUNBUFFERED=1
H=$(cat /home/claude/sim-v7-BA/universite/biologie/sims-0[1257].js | md5sum | cut -c1-8)
pas(){ n=$1; shift; grep -q "^$H $n " $F && return; "$@" > ../verif/fin3-$n.txt 2>&1; echo "$H $n $(date +%H:%M) $(grep -v 'proxy\|^- \|^If a\|^Allowed\|^Use the' ../verif/fin3-$n.txt | tail -1 | cut -c1-170)" >> $F; }
pas balaie-538 python3 balaie.py 538 - demo
pas balaie-360 python3 balaie.py 360,390 - demo
pas balaie-studio python3 balaie.py 360 - demo studio
pas opt python3 balaie.py 360,390,538 - opt
for f in condensation surface couplage maturation pcr; do pas coh-$f python3 coherence.py $f 538; done
pas coh-cond-390 python3 coherence.py condensation 390
pas rythme538 python3 rythme_exact.py ub-c 538
pas rythme360 python3 rythme_exact.py ub-c 360
pas verif python3 verif.py
pas clics python3 clics.py
pas bords python3 bords.py 360,390,538,1280
kit(){ ( cd /home/claude/sim-v7-BA; python3 kit/test_sims.py universite/biologie --only ub-c01-condensation,ub-c02-surface-volume,ub-c05-couplage-atp,ub-c07-maturation-arn,ub-c07-pcr-gel; python3 kit/check-course.py universite/biologie ); }
pas kit kit
for t in 0 1 2; do TY=$t pas anneau-$t python3 anneau.py 538 3 20 tout; done
pas anneau-390 python3 anneau.py 390 3 20
pas anneau-studio python3 anneau.py 360 6 12 studio
pas combos python3 combos.py 360,538
pas endurance python3 soak.py 30 420,538,1280
echo "$H TOUT $(date +%H:%M)" >> $F
