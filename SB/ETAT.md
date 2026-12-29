# Lot SB (statistique BA1, ch. 4, 5, 8, 9, 10) : état au 29/12/2026
Dossier `/home/claude/sim-v7-SB` (branche `v7-unif-SB`), port 8786. Rien n'est commité. `kit/` non modifié.

## Simulations
| id | source | idée | boucle |
|---|---|---|---|
| us-c04-log-qq | src/henry.js | 24 patients empilés sur leur dosage + leurs 24 tubes rangés, puis écartés selon la loi normale (droite de Henry) ; le logarithme fait glisser les graduations, les niveaux s'alignent | 25,6 s |
| us-c05-regression-moyenne | src/regres.js | 100 patients, deux piles sur le même axe ; les 10 retenus retombent ; carte du bas : nuage, ou « habitude + écart du jour » | 31,4 s |
| us-c05-biais-selection | src/biais.js | quartier de 16 rues, salle de sport, enquêteur à glisser ; quatre méthodes sur la même échelle | 30,5 s |
| us-c08-student-apparie | src/apparie.js | 12 patients, flèche avant → après ; deux groupes mélangés, puis départs alignés ; deux IC sur la même échelle | 31,8 s |
| us-c09-fisher-effectifs-faibles | src/fisher.js | tableau 2 × 2 fait de patients ; 1 000 mélanges des groupes sous H₀ ; loupe sur la barre que le χ² coupe en deux | 31,6 s |
| us-c10-correlation-contre-causalite | src/cause.js | 200 personnes, schéma causal à boutons ; observer, à tabac égal, café tiré au sort | 30,5 s |

## Reprendre
- Sources dans `src/`. `base.js` et `plus.js` (aides du lot SA, plus `pion`, `losange`, `zone`, `trait`, `pv`) sont copiés dans CHAQUE fichier sims-NN.js, juste avant le premier bloc refait : variable `LX` locale au fichier, aucun nom global, aucune dépendance à `SFA.st.LX` de SA. `orig-NN.js` = fichiers d'origine.
- Assembler : `python3 /home/claude/vague7/SB/build.py` (ne jamais modifier les sims-NN.js à la main ; le script vérifie que les autres blocs restent identiques au caractère près).
- Serveur : `cd /home/claude/sim-v7-SB && python3 -m http.server 8786`. Outils, à lancer depuis `outils/` :
  - `COLS=5 python3 shot.py <id> 538 2,5,10 /tmp/x.png` (« studio » dans le nom de sortie = mode studio) ; `COLS=6 python3 vues.py <id> 538 /tmp/x.png` : 12 réglages variés ;
  - `python3 balaie.py 360,375,390,393,420,538,1280 - demo` puis `opt` (ou `tout`, avec `studio`) ; `python3 surobjet.py 360,538` ; `python3 rythme_exact.py` (4 min) ; `python3 gestes.py` (6 min) ; `python3 soak.py 45 420,538,1280` (15 min) ; `python3 verif.py` (1 min) ;
  - `python3 vignettes.py`, `python3 captures.py /home/claude/vague7/SB/v1` ; `ed.py` : remplacements vérifiés dans les sources ; `graines*.py` : choix des tirages de la démo ; `alea.py` : générateur du site refait en Python.

## Pièges
- `/tmp/mulish` doit exister, sinon les largeurs de texte mesurées sont fausses.
- Graines de la démo (les changer change les nombres des titres) : henry 1859 ; régression 196276 (arrondis cohérents : 152,1 − 141,2 = 10,9 ; 125 + 16,6 + 10,5 = 152,1) ; biais 140/141 (devant la salle) et 618/619 (au hasard ; 226 en v1, qui donnait un sondage à 80 %) ; apparié 14 (celle de l'ancienne page) ; Fisher 417 (69 tableaux rares sur 1 000) ; café 5142.
- Dans les fichiers 08 à 10, `ST` est local (`ST.rng`, `ST.randn`, `ST.tcdf`…) et `UI` = `SFA.st` ; dans 04 et 05, `ST` = `SFA.st`.
- Toute la démo se déduit du temps t (`drive(t)`). Hors démo, on ne redessine que 7 s après un geste (`st.wake`). Échelles : elles glissent vers leur nouvelle borne, jamais pendant un glissé.
- Couleurs de nuit : un gris bleuté devient bleu en studio ; pour « avant » il faut un vrai gris (`#6a7079`).

## Contrôles de la version 1 (empreintes dans md5-v1.txt ; sources figées dans src-v1/)
- `verif.py` : 656 valeurs recalculées (scipy.stats : skew, quantiles normaux, ttest_rel, Welch, IC, fisher_exact, chi2_contingency, hypergeom, pearsonr, corrélation partielle par résidus ; tirages refaits avec la même graine), 0 écart.
- `gestes.py` à 360, 538 et 1280 px : 24 tubes sur 24, seuil, patients, 4 lignes de méthode, enquêteur en 5 places, 12 ronds sur 12 dans deux vues, patients du tableau, 3 boutons de flèche, personnes : tout répond juste.
- `balaie.py` : démo et options à 360, 375, 390, 393, 420, 538, 1280 px, studio à 538, 390 et 360 : 0 défaut. `surobjet.py` : rien (sauf le bouton mg/L pendant son glissement, 0,1 s).
- `temoin.py` : trois défauts injectés (texte hors cadre, superposé, recouvert), tous trois trouvés par le balayage.
- `rythme_exact.py` : aucun message de moins de 1 s, mêmes titres à 16,7 et 50 ms. `soak.py` : 18 × 45 s, 0 erreur, aucun débordement.
- `node --check` (5 fichiers), `test_sims.py --only` (6 + 18 autres pages des fichiers modifiés), `check-course.py` : 0 erreur.
- Captures : `avant/`, `v1/` (planche-lot, 538, suite, studio, 390, 360, pc, mobile). Vignettes refaites (640 × 400).

## Version 2 (29/12/2026) : REMARQUES-v1.md, points 0 à 36, tous traités
- Choix : schéma causal selon le point 29 (chef) ; ln(x) selon le point 32 (axe mg/L + ligne « ln(x) : 1, 2, 3 ») plutôt que « (7,9 mg/L) » du point 13 ; fin de l'apparié selon le point 31 ; Yates expliqué et chiffré à 21,8 s (points 9 et 27).
- En plus : lectures (cases sous la page) à « — » tant que la démo ne les a pas montrées ; « Mélange », « 71 sur 1 001 aussi rares » en titre quand l'élève refait les groupes ; un sondage n'est compté qu'une fois fini ; ρ arrondi au pas si on clique pendant qu'il glisse ; échelle du score de risque ajustée aux données.
- Phrases chiffrées des notes (4 fois sur 10, 2 sur 100, 5 à 6 points, 3 mmHg, 54 à 86) : recalculées par `outils/claims.py`.
- Nouveaux outils : `coherence.py [largeur]` (action à 10 instants de la démo : l'état final ne dépend pas de l'instant), `textes.py` (titre, lectures, note aux réglages inhabituels), `avance.py` (aucun nombre avant son titre), `claims.py`.
- /tmp est partagé avec les autres agents : scripts et images de travail dans `/home/claude/vague7/SB/tmp/`.

## Contrôles de la version 2 (empreintes dans md5-v2.txt)
- Refaits après la dernière modification : `verif.py`, balayage de la démo de l'apparié et du café (sept largeurs et studio), cohérence à 360 px, tests du kit, endurance, vignettes, captures. Faits juste avant les trois dernières retouches (un sous-titre et des instants d'affichage dans apparie.js, des instants dans cause.js) : gestes, options, rythme, démo des quatre autres pages. `surobjet.py` n'a pas été relancé sur la v2.
- `verif.py` : 670 valeurs, 0 écart. `gestes.py` à 360, 538, 1280 px : tout répond juste. `coherence.py` à 538 et 360 px : 0 écart. `avance.py` : seuls des rappels.
- `balaie.py` : démo et options aux sept largeurs, studio à 538, 390 et 360 px : 0 défaut ; `temoin.py` : les trois défauts injectés sont trouvés.
- `rythme_exact.py` : boucles 25,6 / 31,4 / 30,5 / 31,8 / 31,6 / 30,5 s, aucun message de moins de 1 s, mêmes titres à 16,7 et 50 ms.
- `node --check`, `test_sims.py --only` (6 + 18 pages), `check-course.py` : 0 erreur. `soak.py` : 18 × 45 s après la dernière modification, 0 erreur, aucun débordement.
- Captures : `v2/` (538, suite aux instants des bloquants, studio, 390, 360, pc, mobile, planche-lot). Vignettes refaites.

## Dernières retouches (29/12/2026, 16 h 55) : REMARQUES-v2.md, points 1 à 10, tous faits ; v2 précédente figée dans src-v2/, empreintes dans md5-v3.txt
- Refaits après ces retouches : `node --check`, balayage de la démo des six pages à 360, 390, 538 px et en studio (538, 390), options de log-qq, apparié et café à 360, 390, 538 px, `surobjet.py`, gestes et rythme d'apparié et café, `verif.py` (670 valeurs), `test_sims.py --only` : 0 défaut. Vignettes et captures `v2/` refaites.
- Pas refait : endurance de 45 s, `check-course.py`.

## Reste (chef)
- Deux commentateurs et relecteur scientifique sur `v2/`, puis vérificateur ; `node kit/build_search_index.js` (les `resume` ont changé) ; `test_sims.py universite/statistique` en entier.
- Serveur 8786 arrêté en fin de travail : le relancer pour les outils.
