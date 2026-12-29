# Lot SA (statistique BA1, ch. 1 à 3) : état au 29/12/2026
Dossier `/home/claude/sim-v7-SA` (branche `v7-unif-SA`), port 8785. Rien n'est commité. `kit/` non modifié.

## Simulations
| id | source | idée | boucle |
|---|---|---|---|
| us-c01-aberrante | src/aberrante.js | file de 10 patients (médiane au milieu) + planche en équilibre (moyenne = pivot) ; un patient oublié 4 h | 27 s |
| us-c01-et-contre-es | src/etes.js | les patients s'empilent sur l'axe ; ± s, ± ES, IC sur le même axe ; puis 12 échantillons et la pile de leurs moyennes | 30 s |
| us-c02-arbre | src/arbre.js | les urnes sont les nœuds de l'arbre ; multiplier, additionner, 500 paires qui tombent | 30 s |
| us-c02-anniversaire | src/anniv.js | deux roues de l'année : à gauche la cible (dates prises) grandit, à droite elle reste un seul jour (ta date) ; 1 − produit | 28,5 s |
| us-c03-tests-successifs | src/tests.js | 10 000 personnes, trois tests en travers, seuls les positifs descendent ; saut constant sur l'échelle des cotes ; erreurs identiques | 29 s |

## Reprendre
- Sources dans `src/` ; `base.js` (objet LX du lot MD, servi par `SFA.st.LX`) et `plus.js` (personnes, barres d'erreur, titres) vont dans `sims-01.js`, chargé avant les autres chapitres ; `orig-NN.js` = fichiers d'origine.
- Assembler : `python3 /home/claude/vague7/SA/build.py` (ne jamais modifier `sims-01/02/03.js` à la main ; les autres blocs restent identiques au caractère près, le script le vérifie).
- Serveur : `cd /home/claude/sim-v7-SA && python3 -m http.server 8785`. Outils, à lancer depuis `outils/` :
  - `COLS=5 python3 shot.py <id> 538 2,5,10 /tmp/x.png` (« studio » dans le nom de sortie = mode studio) ; `COLS=6 python3 vues.py <id> 538 /tmp/x.png` : réglages variés ;
  - `python3 balaie.py 360,375,390,393,420,538,1280 - demo` puis `opt` (ajouter `studio`) ; `python3 rythme_exact.py` ; `python3 gestes.py` ; `python3 soak.py 45 420,538,1280` ; `python3 verif.py` ;
  - `python3 vignettes.py`, `python3 captures.py /home/claude/vague7/SA/v1` ; `outils/ed.py` : remplacements vérifiés dans les sources.

## Pièges
- `/tmp/mulish` doit exister, sinon les largeurs de texte mesurées sont fausses.
- Graines de la démo : etes `SEEDS` (1034, puis 1002 à 1012), arbre 7 (179 fois 2 rouges sur 500), anniversaire 6613 (1re coïncidence à la 23e personne, le 12 juin ; personne le 1er mai) et 88 (101 doublons et 12 fois ta date sur 200), tests 12 (place dans la foule). Les changer change les nombres des titres.
- Cadre logique : 335 à 600 px de large (`D.view`), réduit dessous ; positions du pointeur converties par `V.pt`.
- Hors démo, on ne redessine que 7 s après un geste (`st.wake`).
- Toute la démo se déduit du temps t (`drive(t)`) : aucune étape ne peut sauter à 50 ms par image.

## Contrôles de la version 1 (29/12/2026, tous passés sur les fichiers définitifs, empreintes dans md5-v1.txt)
- `verif.py` : 1 001 valeurs recalculées (numpy, scipy.stats, fractions, urne énumérée), 0 écart. `gestes.py` : 10 masses, 10 patients, boules, 4 paires, 12 dates, 3 tests, curseur de l'échelle.
- `balaie.py` démo à 360, 375, 390, 393, 420, 538, 1280 px et studio : 0 défaut ; options et bornes : restent des passages de moins de 0,3 s (deux patients qui se croisent dans la file, anneau « à glisser » sur une graduation).
- `rythme_exact.py` : aucun titre de moins de 1,6 s, mêmes titres à 16,7 et 50 ms ; boucles 27 / 30 / 30 / 28,5 / 29 s.
- `soak.py 45 420,538,1280` : 0 erreur (refait 14 s après les dernières retouches). `node --check`, `test_sims.py --only` (5 + 9 pages des trois fichiers), `check-course.py` : 0 erreur.
- Captures : `avant/`, `v1/` (planche-lot, 538, suite, studio, 390, 360, pc, mobile). Vignettes refaites.

## Reste (chef)
- Deux commentateurs et relecteur scientifique sur `v1/`, puis vérificateur ; `node kit/build_search_index.js` (les `resume` ont changé) ; `test_sims.py universite/statistique` en entier.
- Le serveur du port 8785 a été arrêté en fin de travail : le relancer pour les outils.
- Au moment de fusionner avec SB : les aides sont dans `SFA.st.LX` (sims-01.js), aucun autre nom global.

# VERSION 2 (29/12/2026, terminée) : les 34 points de REMARQUES-v1.md sont traités ; sources de la v1 figées dans `src-v1/`
Les remarques ci-dessus sur les graines et les durées valent pour la v1 ; en v2 :
- **Boucles** : aberrante 27,5 s ; et-contre-es 31 s ; arbre 30 s ; anniversaire 27,2 s ; tests 29 s. Aucun titre de moins de 1,3 s, mêmes titres à 16,7 et 50 ms.
- **Graines** : et-contre-es 1034 puis 9567 à 9577 (tous les patients entre 80 et 160 mmHg ; écart-type des 12 moyennes 3,03) ; arbre 44 (186 fois 2 rouges sur 500, soit 37,2 % contre 35,7 % calculés) ; anniversaire 6613 et 88 inchangées ; tests 12.
- **Ce qui a bougé dans le code** : `√{25}` dessine la racine (base.js, `X.T`) ; `X.accolade` (plus.js) ; aberrante : `st.et` étire la barre ± s avec son titre, `st.bas` abaisse la planche à l'ouverture ; et-contre-es : `st.pl` remplace le graphe par la pile des moyennes, `st.zo` resserre l'axe (démo seulement), colonnes de 5 mmHg (10 sur téléphone) ; arbre : `st.ka` agrandit l'arbre jusqu'à 11,6 s, `G.trou` = place de la boule sortie ; anniversaire : `st.vz` passe des roues à la grille des 200 groupes (clic sur la grille : retour aux roues) ; tests : même grille aux trois étages (`grille`, `place`).
- **Contrôles sur les fichiers définitifs (md5-v2.txt)** : verif.py 1 021 valeurs, 0 écart ; balaie.py démo + options à 360, 375, 390, 393, 420, 538, 1280 px et studio : 0 défaut ; surobjet.py 390 et 538 : 0 ; gestes.py : tout répond ; soak.py 45 s par page à 420, 538, 1280 : 0 erreur ; node --check, test_sims --only (5 + 9 pages), check-course : 0 erreur.
- **Captures** : `v2/` (planche-lot, 538 aux instants des bloquants = « suite », studio, 390, 360, pc, mobile) ; vignettes refaites.
- **Reste (chef)** : relectures v2, vérificateur, `node kit/build_search_index.js`, `test_sims.py universite/statistique` en entier. Serveur 8785 arrêté : à relancer pour les outils.

# FINITIONS DE LA VERSION 2 (29/12/2026, après-midi, terminées) : 9 points de REMARQUES-v2.md + crible de cohérence ; sources d'avant dans `src-v2/`
- **Fait** : les 9 points (4 : `X0.mx`, une seule taille de silhouette pour les 12 échantillons, `st.mxm` en mode libre ; 7 : calcul du RV+ sous l'axe, boucle « × 1 » au-dessus du point 50 ; 8 : pas de barrière sous 420 px de canevas).
- **Crible** : outil neuf `python3 coherence.py [ids|-] [largeur]` (KN = nombre d'interruptions, 26 par défaut ; TEMOIN=<dossier de sims-NN.js> l'essaie sur une autre version). À chaque image : titre = image = cases = note, et aucune case en avance sur son titre. Témoin : il trouve 19 types de fautes sur la v2 d'avant (arbre, anniversaire, tests). Résultat final : 0 sur les cinq pages, à 538 et 390 px.
- **Règles ajoutées dans le code** : pendant la démo, une case donne « ? » tant que son titre n'a pas parlé ; anniversaire : `st.att` et `revele()` ne comptent un groupe que lorsqu'il est montré ; et-contre-es : avec plusieurs échantillons, n est celui du curseur.
- **Contrôles** sur les fichiers définitifs (`md5-v2-finitions.txt`), détail dans `controles-finitions.txt` : verif.py 1 070 valeurs, 0 écart ; balayage 360, 390, 538, 1280 et studio, démo et options : 0 ; rythme, clics, endurance 45 s à 420, 538, 1280, test_sims --only, check-course : 0 erreur. verif.py, clics et rythme datent d'avant la dernière retouche (dessin de la boucle « × 1 » seulement).
- **Boucles inchangées** : 27,5 / 31 / 30 / 27,2 / 29 s. Captures `v2/` et vignettes refaites après la dernière modification.
- **Piège** : `D.halo(ctx)` donne une couleur déjà traduite pour le studio : ne l'employer que dans `D.raw`.
- **Reste (chef)** : vérificateur, `node kit/build_search_index.js`, `test_sims.py universite/statistique` en entier. Serveur 8785 arrêté.
