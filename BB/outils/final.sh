#!/bin/bash
# chaîne complète des contrôles, un navigateur à la fois ; journaux dans verif/final/ ; reprend où elle s'était arrêtée (un journal terminé par FINI n'est pas refait)
cd /home/claude/vague7/BB/outils; J=/home/claude/vague7/BB/verif/v2; mkdir -p $J; md5sum ../../../sim-v7-BB/universite/biologie/sims-0[89].js > $J/version.txt
pas(){ n=$1; shift; tail -1 $J/$n.txt 2>/dev/null | grep -q ^FINI && return; "$@" > $J/$n.txt 2>&1; echo "FINI code $?" >> $J/$n.txt; }
for w in 360 390 538 1280; do pas balaie-$w python3 balaie.py $w - tout; done
pas balaie-studio python3 balaie.py 538 - tout studio
pas combos python3 combos.py 360,538
pas combos-studio python3 combos.py 390 - studio
pas clics python3 clics.py
pas verif python3 verif.py
pas rythme python3 rythme_exact.py
pas inter python3 inter.py 420
pas dedans python3 dedans.py 390
pas soak python3 soak.py 45
pas coherence python3 coherence.py - 390
pas tourne python3 tourne.py 360,1280,538s
pas perf python3 perf.py
cd /home/claude/sim-v7-BB
pas node bash -c 'node --check universite/biologie/sims-08.js && node --check universite/biologie/sims-09.js && echo syntaxe correcte'
pas test_sims python3 kit/test_sims.py universite/biologie --only ub-c08-gametogenese-embryon,ub-c08-caryotype,ub-c09-liaison-trois-points,ub-c09-risque-heredite
pas test_sims_autres python3 kit/test_sims.py universite/biologie --only ub-c08-mitose-meiose,ub-c08-cycle-controle,ub-c08-brassage,ub-c08-3d-mitose-fuseau,ub-c09-croisements-chi2,ub-c09-groupes-sanguins,ub-c09-polygenique
pas check_course python3 kit/check-course.py universite/biologie
echo tout > $J/FIN
