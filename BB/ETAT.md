# Lot BB (vague 7) : quatre simulations de biologie BA1 (ch. 8 et 9), 29/12/2026
Dossier `/home/claude/sim-v7-BB` (branche v7-unif-BB), port 8788 (`cd /home/claude/sim-v7-BB && python3 -m http.server 8788`, pid dans `server.pid`). Pas de commit, pas de push.
Sources `src/`, assemblage `python3 build.py` → `universite/biologie/sims-08.js, sims-09.js` (ne jamais les éditer à la main).
**État : version 2 prête (29/12, 18 h) : les 21 points de `REMARQUES-v1.md` traités. v1 figée dans `src-v1/`. Contrôles de la v2 dans `verif/v2/` (empreintes dans `version.txt`), captures dans `v2/`.**
| Simulation (source) | Contenu |
|---|---|
| ub-c08-gametogenese-embryon (`gameto.js`, `data8.js` ← `verif/embryon.py`) | spermatogenèse, ovogenèse (loupe), embryon 3D à volume constant, implantation, gastrulation ; ADN et nombre de cellules |
| ub-c08-caryotype (`caryotype.js`) | paire suivie dans les 2 divisions, 4 gamètes cliquables, fécondation, caryotype à l'échelle |
| ub-c09-liaison-trois-points (`liaison.js`) | tétrade, chiasmas, 8 tubes, vrai tirage, carte mystère avec indices |
| ub-c09-risque-heredite (`risque.js`) | échiquier de cellules, arbre, 100 naissances, frère atteint = un couple par point, 4 défis |
Aides : `aides.js` (dérivé de BA/base.js, var D locale), `cellule.js` (var G : cellules qui se divisent, chromosomes, fuseau, spermatozoïde). `build.py` les met dans une fonction immédiate de chaque fichier.
Commandes (serveur lancé) : `./go.sh shot.py <id> <largeurs> <instants> /tmp/bb/x.png` (« studio » dans le nom = mode studio) ; `./go.sh cas.py <id> <largeur> /tmp/bb/x.png "0=val;@ms" "b:bouton" "c:x,y" "d:x,y,x2,y2"`.
## Pièges
Pièges : `ctx.font` ignore « 0px » (ne pas cacher un texte par un corps nul) ; `studioDark` redéfinit `createLinearGradient` sur le contexte (instrumenter l'instance, pas le prototype) ; graine de la démo « trois points » trouvée par `verif/graine.js` (effectifs 710, 716, 100, 114, 174, 160, 14, 12) ; positions de l'embryon par `verif/embryon.py`.
## Reprise du 29/12 à 15 h 17 (après redémarrage de la machine)
Corrigé depuis : chromosomes qui dépassaient des cellules (spermatides, transition vers la métaphase II, fécondations), cases d'allèles vides au croisement des chromatides, résultat d'une case affiché avant la fécondation, trois textes. Nouveaux outils : `outils/pendant.py` (clic en pleine démo), `outils/dedans.py [largeur]` (chaque chromosome reste dans sa cellule ; instrumente le fichier servi ; validé sur l'ancien défaut : 7,2 px détectés).
**Chaîne complète : `outils/final.sh`** (journaux `verif/v2/*.txt` depuis la v2, reprend où elle s'est arrêtée ; après une modification du code, repartir d'un dossier `verif/final` neuf). Ensuite `outils/captures.py` puis `outils/vignettes.py`.
Lecture des journaux : `balaie-360/375/390/393` portent un défaut de « risque » corrigé ensuite ; « risque » a été refait à ces largeurs (`balaie-risque`, 0 défaut) et « trois points » à toutes les largeurs après sa dernière retouche (0 défaut), avec verif, clics, rythme et endurance (`*-final.txt`).
`inter.py` affiche « DÉMO NON ARRÊTÉE ← Filière » : fausse alerte, la filière choisie se lit seule jusqu'à 100 % (`outils/filiere.py` le confirme).
Reste au chef : commentateurs, relecture scientifique, `node kit/build_search_index.js` si l'index reprend les résumés, commit. Serveur 8788 laissé en marche (pid dans `server.pid`).
## Version 2 (29/12, 17 h à 18 h)
- Gamétogenèse : ovocyte en pause à 35 µm parmi des follicules en réserve, puis croissance de 35 à 120 µm à échelle fixe ; J0 à J3 en un seul titre ; J4 = 16 à 32 ; J5–J6 = blastocyste ; courbe 64 à J5, 90 à J6, 125 à J7.
- Caryotype : « cellules » au lieu de « gamètes », une seule devient l'ovule, case 21 agrandie 2,5 fois.
- Trois points : règle cachée jusqu'à 17,2 s, « ? cM » ; pendant la démo, `voile()` masque aussi la valeur écrite à côté des curseurs et la note ; copies vers les tubes, chromatides en place ; doubles attendus calculés avec les distances MESURÉES.
- Hérédité : cases remplies de droite à gauche en commençant par le bas (aucun gamète ne passe sur une case pleine) ; 3 atteints sur 8 ; quatre enfants possibles quand le gène est sur l'X.
- Nouveaux outils : `outils/coherence.py [ids|-] [largeur]` (titre, image, cases, curseurs, note ; démo, combinaisons, gestes au hasard ; un témoin mélange les cases et doit être détecté) ; `outils/tourne.py <largeurs[s]>` (embryon tourné à fond, contrôle au pixel, témoin intégré).
- `clics.txt` du dossier `verif/v2` montre 3 écarts « nouvelle famille » : le test attendait l'ancien libellé ; corrigé, 82 gestes sur 82 à 390 px.
## Version 3 (29/12, 18 h 30) : points 1 à 10 de `REMARQUES-v2.md`, rien d'autre
- v2 figée dans `src-v2/`. La v3 n'est PAS dans `/home/claude/sim-v7-BB` (gelé pour le vérificateur) : elle est dans `/tmp/BBdev` (port 8789), assemblée par `build-dev.py` (`go-dev.sh`, outils dans `outils-dev/`). Pour livrer : `python3 build.py` (mêmes sources, donc mêmes fichiers) ou copier `/tmp/BBdev/universite/biologie/sims-08.js` et `sims-09.js` ; empreintes dans `verif/v3/version.txt`. Vignettes inchangées.
- Contrôles dans `verif/v3/`, captures dans `v3/`.
- Défaut trouvé, présent depuis la v1 et NON corrigé (hors liste) : « carte mystère », effectifs arrondis un par un (`liaison.js`, `R` et `g2` dans `render`) : pour 1 104 cartes sur 2 367 un total de paire diffère de ses deux tubes, et pour 53 la somme fait 2 004 au lieu de 2 000. Le crible tolérait 3 unités, d'où le « 0 incohérence » de la v2.
