#!/bin/bash
# retouches du 29/12 : contrôles ciblés, un navigateur à la fois
cd /home/claude/vague7/OA/outils; O=../verif; P=ph-metre,predominance-pi,stoechiometrie-labo; rm -f $O/fini.txt
for f in ph-metre predominance-pi stoechiometrie-labo le-chatelier; do node --check /home/claude/sim-v7-OA/chimie/$f/scene.js && echo "node ok $f"; done > $O/node.txt 2>&1
(cd /home/claude/sim-v7-OA && python3 kit/test_sims.py chimie --only $P,le-chatelier) > $O/test_sims.txt 2>&1
python3 verif.py > $O/verif.txt 2>&1; python3 clics.py > $O/clics.txt 2>&1
python3 captures_v2.py > $O/capt.txt 2>&1; python3 pages.py ../v2 1280,390,360 > $O/pages.txt 2>&1
python3 ancien.py le-chatelier > $O/ancien-lc.txt 2>&1
python3 geo.py 360,390,538,538s > $O/geo.txt 2>&1
python3 balai.py 360,390,538,538s $P tout > $O/balai.txt 2>&1
python3 rythme.py $P 538 > $O/rythme.txt 2>&1; python3 rythme.py $P 360 50 >> $O/rythme.txt 2>&1
md5sum /home/claude/sim-v7-OA/chimie/{ph-metre,predominance-pi,stoechiometrie-labo,le-chatelier}/* > $O/md5.txt; echo fini > $O/fini.txt
