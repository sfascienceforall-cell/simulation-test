#!/bin/bash
# passage complet : tests, valeurs, gestes, rythme, balayage, vignettes, captures, endurance
cd /home/claude/vague7/OA/outils; O=../verif
for f in ph-metre predominance-pi stoechiometrie-labo le-chatelier; do node --check /home/claude/sim-v7-OA/chimie/$f/scene.js && echo "node ok $f"; done > $O/node.txt 2>&1
(cd /home/claude/sim-v7-OA && python3 kit/test_sims.py chimie --only ph-metre,predominance-pi,stoechiometrie-labo,le-chatelier) > $O/test_sims.txt 2>&1
python3 verif.py > $O/verif.txt 2>&1; python3 clics.py > $O/clics.txt 2>&1
python3 vignettes.py > $O/vign.txt 2>&1; python3 captures_v2.py > $O/capt.txt 2>&1; python3 pages.py ../v2 1280,390,360 > $O/pages.txt 2>&1
python3 ancien.py > $O/ancien.txt 2>&1
python3 balai.py 360,375,390,420,538,538s,1280 "" tout > $O/balai.txt 2>&1; python3 rythme.py "" 538 > $O/rythme.txt 2>&1; python3 rythme.py "" 360 50 >> $O/rythme.txt 2>&1; python3 geo.py 360,375,390,420,538,538s,1280 > $O/geo.txt 2>&1; python3 geo.py 360,390,538 opts >> $O/geo.txt 2>&1
python3 soak.py 45 > $O/soak.txt 2>&1
md5sum /home/claude/sim-v7-OA/chimie/{ph-metre,predominance-pi,stoechiometrie-labo,le-chatelier}/* > $O/md5.txt; echo fini > $O/fini.txt
