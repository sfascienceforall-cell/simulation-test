cd /home/claude/vague7/CD/outils; O=../verif/v4
md5sum /home/claude/sim-v7-CD/universite/chimie/sims-06.js /home/claude/sim-v7-CD/universite/chimie/sims-L12.js > $O/md5.txt
python3 verif2.py ice,precip,solph,vh,ech 390 > $O/verif-390.txt 2>&1
python3 occl.py 390 solubilite tout > $O/occl-390-solubilite.txt 2>&1
python3 occl.py 360 solubilite,vant-hoff,dilution,echelle tout > $O/occl-360-suite.txt 2>&1
for w in 420 375 393; do python3 occl.py $w "" tout > $O/occl-$w.txt 2>&1; done
echo FIN > $O/fin1.txt
