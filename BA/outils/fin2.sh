#!/bin/bash
# passage final de la v2, reprenable : chaque étape terminée est marquée dans verif/fait-<empreinte du code> ; relancer = continuer
cd /home/claude/vague7/BA/outils; V=../verif; S=/home/claude/sim-v7-BA/universite/biologie
H=$(cat $S/sims-01.js $S/sims-02.js $S/sims-05.js $S/sims-07.js | md5sum | cut -c1-8); F=$V/fait-$H; touch $F
pas(){ n=$1; shift; grep -qx "$n" $F && return; "$@" > $V/$n.txt 2>&1 && echo "$n" >> $F; }
pas valeurs python3 verif.py; pas gestes python3 clics.py
pas rythme-538 python3 rythme_exact.py ub-c 538; pas rythme-360 python3 rythme_exact.py ub-c 360
for f in condensation surface couplage maturation pcr; do pas coherence-$f python3 coherence.py $f 538; pas coherence-$f-390 python3 coherence.py $f 390; done
for w in 360 390 538 1280; do pas bords-$w python3 bords.py $w; done
for w in 360 390 538; do pas combos-$w python3 combos.py $w; done
for w in 360 375 390 393 420 538 1280; do pas balayage-$w python3 balaie.py $w - tout; done; pas balayage-studio python3 balaie.py 538 - tout studio
kit(){ local n; cd /home/claude/sim-v7-BA; for n in 01 02 05 07; do node --check universite/biologie/sims-$n.js || return 1; done; python3 kit/test_sims.py universite/biologie --only ub-c01-condensation,ub-c02-surface-volume,ub-c05-couplage-atp,ub-c07-maturation-arn,ub-c07-pcr-gel,$(cat /tmp/ba/autres.txt); python3 kit/check-course.py universite/biologie; cd /home/claude/vague7/BA/outils; }
pas tests-kit kit
for w in 420 538 1280; do pas endurance-$w python3 soak.py 45 $w; done
pas vignettes python3 vignettes.py; for i in ub-c01-condensation ub-c02-surface-volume ub-c05-couplage-atp ub-c07-maturation-arn ub-c07-pcr-gel; do pas captures-$i python3 captures.py ../v2 $i; done
echo TOUT >> $F
