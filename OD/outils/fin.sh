#!/bin/bash
# passage complet : fin.sh [1|2|3] (trois parties de moins de 10 min)
cd /home/claude/vague7/OD/outils; O=../verif; I=cinetique,thermochimie,proprietes-colligatives,diagramme-phases
case ${1:-1} in
1) for f in ${I//,/ }; do node --check /home/claude/sim-v7-OD/chimie/$f/scene.js && echo "node ok $f"; done > $O/node.txt 2>&1
   (cd /home/claude/sim-v7-OD && python3 kit/test_sims.py chimie --only $I) > $O/test_sims.txt 2>&1
   python3 verif.py > $O/verif.txt 2>&1; python3 clics.py > $O/clics.txt 2>&1; python3 rythme.py "" 538 > $O/rythme.txt 2>&1; python3 rythme.py "" 360 50 > $O/rythme50.txt 2>&1;;
2) python3 balai.py 360,375,393,420,1280 "" demo > $O/balai-demo.txt 2>&1; python3 balai.py 360,390,538s "" opts > $O/balai-opts.txt 2>&1; python3 balai.py 375,393,420,538,1280 "" opts >> $O/balai-opts.txt 2>&1; python3 balai.py 390,538,538s "" demo > $O/balai-tout.txt 2>&1;;
3) python3 vignettes.py > $O/vign.txt 2>&1; python3 captures_v2.py > $O/capt.txt 2>&1; python3 pages.py ../v2 1280,390,360 > $O/pages.txt 2>&1; python3 ancien.py > $O/ancien.txt 2>&1; python3 plein.py > $O/plein.txt 2>&1;;
4) python3 soak.py 45 > $O/soak.txt 2>&1; md5sum /home/claude/sim-v7-OD/chimie/{cinetique,thermochimie,proprietes-colligatives,diagramme-phases}/* > $O/md5.txt;;
esac
echo "partie ${1:-1} finie"
