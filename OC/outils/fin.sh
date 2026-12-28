python3 balai.py 538,360,393 configuration-electronique,tendances-periodiques tout > ../verif/balai4.txt 2>&1
python3 clics.py 2>&1 | cut -c1-600 > ../verif/clics.txt
python3 soak.py 45 > ../verif/soak.txt 2>&1
python3 rythme.py "" 360 50 > ../verif/rythme50.txt 2>&1
echo FINI >> ../verif/soak.txt
