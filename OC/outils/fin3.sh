V=../verif; rm -f $V/fin3.txt
python3 balai.py 360,390,538,538s "" tout > $V/balai-v3.txt 2>&1
python3 synchro.py 538 > $V/synchro.txt 2>&1
python3 cases.py 538 > $V/cases.txt 2>&1
python3 etiq.py > $V/etiq.txt 2>&1
python3 clics.py 2>&1 | cut -c1-700 > $V/clics-v3.txt
(cd /home/claude/sim-v7-OC && python3 kit/test_sims.py chimie --only configuration-electronique,tendances-periodiques,nomenclature-organique,isomerie-constitution 2>&1 | tail -3) > $V/test-v3.txt
(cd $V && node dump.js && /home/claude/venv-chem/bin/python calculs.py | grep "ÉCARTS\|KO"; node noms.js | tail -1) > $V/calc-v3.txt 2>&1
echo FINI > $V/fin3.txt
