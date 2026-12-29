# Lot BA (vague 7) : cinq simulations de biologie BA1 (ch. 1, 2, 5, 7) : version 1 terminée le 29/12/2026
Dossier `/home/claude/sim-v7-BA` (branche v7-unif-BA), port 8787 (arrêté à la fin de la v1 ; relancer : `cd /home/claude/sim-v7-BA && python3 -m http.server 8787`). Pas de commit, pas de push.
Sources `src/`, assemblage `python3 build.py` → `universite/biologie/sims-01, 02, 05, 07.js` (ne jamais les éditer à la main : `src/orig-NN.js` + blocs remplacés ; les 17 autres simulations restent identiques au caractère près, contrôlé par le build). Vignettes : `universite/biologie/thumbs/`.
| Simulation (source) | Contenu | Boucle |
|---|---|---|
| ub-c01-condensation (`condensation.js`, `data1.js`) | chaîne en vraies molécules 3D (peptide, amylose, brin d'ADN étiré), une H₂O par liaison, compte, masse, cercle, hydrolyse, défi | 29,2 s |
| ub-c02-surface-volume (`surface.js`) | cellule coupée à l'échelle, diffusion exacte dans une sphère, 1, 8 ou 64 cellules de même volume, microvillosités | 28,6 s |
| ub-c05-couplage-atp (`couplage.js`, `data5.js`) | enzyme et cytosol à la même échelle, réaction seule puis couplée, ΔG selon ATP/ADP, défi | 30,6 s |
| ub-c07-maturation-arn (`maturation.js`) | transcription, coiffe, queue, introns à l'échelle en boucles, splicéosome, lassos, saut d'exon, cadre lu sur des tuiles | 31,0 s |
| ub-c07-pcr-gel (`pcr.js`) | tube, un cycle vu de près, courbe à plateau, gel qui migre, droite d'étalonnage, témoin contaminé | 31,0 s |
Aides : `base.js` (objet BIOX : bandeau, textes, graphes, `surf` = protéines en volume, `poser` = étiquettes à la première place libre) ; elles entrent dans `sims-01.js`, que `kit/sim-page.js` charge toujours ; les fichiers 02, 05 et 07 en dépendent.
Géométries : `verif/geo.py` (→ `data1.js`), `verif/geo5.py` (→ `data5.js`), avec `/home/claude/venv-chem/bin/python`.
## Fait
- Captures `avant/` et `v1/` (538 aux instants clés, studio, 390, 360, pages 1280 et 390, `planche-lot.png`) ; sources figées `src-v1/`, empreintes `md5-v1.txt`. Résultats des contrôles dans `verif/`.
## Reste
- commentateurs, relecteur scientifique, vérificateur ; `build_sim_lists.js` et `build_search_index.js` à la publication (`resume` et `but` ont changé) (chef)
## Commandes (serveur lancé)
- `./go.sh shot.py <id> <largeurs> <instants> /tmp/ba/x.png` (assemble puis capture ; « studio » dans le nom de sortie = mode studio ; `COLS=6`)
- `./go.sh cas.py <id> <largeur> /tmp/ba/x.png "0=val;@ms" "b:bouton" "c:x,y" "d:x,y,x2,y2"` : réglages, une image par cas (commandes numérotées dans l'ordre de la page)
- `outils/fin.sh` : tout le passage final (valeurs, gestes, rythme, combinaisons, balayage, tests du kit, vignettes, captures), environ 25 min ; `outils/tout.sh ["largeurs"] [filtre]` : balayage seul
- `outils/verif.py [filtre]` (valeurs recalculées), `clics.py`, `rythme_exact.py ub-c 538`, `combos.py 360,538 [filtre]`, `soak.py 45 420,538,1280`, `perf.py`, `ou.py <id> <largeur> <texte>` (où un texte est recouvert), `node verif/echelle.js` (longueur des boucles, distances des liaisons)
## Pièges
- `/tmp/mulish` doit exister, sinon les largeurs de texte sont fausses sans message. Les scripts écrivent dans `/tmp/ba`.
- Les outils cherchent le bouton de la démo par « Relancer » : aucun autre bouton ne doit contenir ce mot.
- `poser` : hors cadre = 1000, sur un autre texte = 300, sur un trait = 4 par tronçon ; `mem` garde la place d'une image à l'autre ; `seul` = pas d'étiquette plutôt qu'une étiquette mal placée.
- Condensation : liaison `p` de 0 (loin) à 1 (formée), `CUT` = coupée, `w` = trajet de l'eau, `z` = dérive des morceaux ; la fermeture est `st.pc`. Au-delà de 10 monomères, on ne montre qu'une fenêtre de la chaîne.
- Maturation : les pétales gardent l'échelle `p0`, seule la ligne des exons s'agrandit (`pn`).
- Machine partagée : un seul navigateur à la fois ; ne pas arrêter de processus par un motif large (`pkill -f balaie.py` toucherait les autres lots).
- 29/12 14 h 26 : passage final sur le code livré : 6 075 images balayées (360 à 1 280 px et studio), 0 défaut ; 1 641 réglages croisés, 0 défaut ; 225 valeurs, 174 gestes, 0 écart ; 22 pages des quatre fichiers au test du kit, 0 problème ; endurance 45 s, 0 erreur.
## Version 2 : en cours (29/12, reprise à 15 h 18 après un redémarrage de la machine)
- Les 34 points de `REMARQUES-v1.md` sont faits dans `src/` (v1 figée dans `src-v1/`). Passage final lancé : `setsid nohup outils/fin2.sh > /tmp/ba/fin2.log 2>&1 &`. Il est reprenable : chaque étape finie est notée dans `verif/fait-<empreinte du code>` ; après une coupure, relancer la même commande. Terminé quand la dernière ligne est `TOUT`.
- Nouveaux outils : `coherence.py [filtre] [largeur]` (titre, image, cases et note disent la même chose, image par image, puis après un geste à chaque instant) ; `bords.py [largeurs]` (molécule tournée à fond, boucles d'introns : rien de coupé) ; `ANCIEN=/tmp/ba/v1js` devant un outil = témoin sur la v1.

## Points de REMARQUES-v2.md et REMARQUES-verif.md (soirée du 29/12, reprise à 19 h 35)
- Codés dans `src/` : les 12 points de v2, les 9 de verif. Contrôles à passer ou repasser : voir la suite, une ligne par étape finie.
- Nouvel outil : `anneau.py <largeur> <n min> <n max> [tout] [studio]` (`TY=0,1,2`), `refus.py` (→ `v2/refus.png`). `bords.py` lit maintenant la place réelle des étiquettes (la pastille est passée en haut).
- 19 h 50 : code figé après regard (copie `src-v2-fin/`) ; contrôles lancés par `outils/fin3.sh` (marques dans `verif/fin3.txt`).
- vignettes refaites (condensation, surface recadrées)
- 19 h 49 : balayages, cohérence, rythme, valeurs (232), gestes (180) : 0 écart ; restent bords, anneau, combos, puis tests du kit, endurance, captures.
- 20 h 05 : test_sims 5 pages 0 problème, check-course 0 erreur, bords 0 coupée ; en cours : anneau (538 tout, 390, studio), combos, endurance (`fin3.sh`) et captures v2.
- 20 h 14 : anneau peptide et glucose à 538 px, toutes les liaisons, 3 à 20 monomères : 5,5 millions de constats, 0 écart
