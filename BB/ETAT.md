# Lot BB (vague 7) : quatre simulations de biologie BA1 (ch. 8 et 9), 29/12/2026
Dossier `/home/claude/sim-v7-BB` (branche v7-unif-BB), port 8788 (`cd /home/claude/sim-v7-BB && python3 -m http.server 8788`, pid dans `server.pid`). Pas de commit, pas de push.
Sources `src/`, assemblage `python3 build.py` → `universite/biologie/sims-08.js, sims-09.js` (ne jamais les éditer à la main).
État : outils copiés de BA et adaptés (port, ids, /tmp/bb) ; captures d'origine dans `avant/`.
| Simulation (source) | Contenu | État |
|---|---|---|
| ub-c08-caryotype (`caryotype.js`) | paire suivie dans les 2 divisions, 4 gamètes, fécondation, caryotype à l'échelle (GRCh38) | écrite, vue à 538 et 360, reste balayage |
| ub-c08-gametogenese-embryon (`gameto.js`, `data8.js` ← `verif/embryon.py`) | sperme / ovule / embryon 3D à volume constant, ADN et nombre de cellules | écrite, vue, reste balayage |
| ub-c09-liaison-trois-points (`liaison.js`) | tétrade verticale, chiasmas, gamètes qui tombent dans 8 tubes | à faire |
| ub-c09-risque-heredite (`risque.js`) | échiquier vivant (ovules, spermatozoïdes, zygotes), famille, couples | à faire |
Aides : `aides.js` (dérivé de BA/base.js, var D locale), `cellule.js` (var G : cellules qui se divisent, chromosomes, fuseau, spermatozoïde). `build.py` les met dans une fonction immédiate de chaque fichier.
Commandes (serveur lancé) : `./go.sh shot.py <id> <largeurs> <instants> /tmp/bb/x.png` (« studio » dans le nom = mode studio) ; `./go.sh cas.py <id> <largeur> /tmp/bb/x.png "0=val;@ms" "b:bouton" "c:x,y" "d:x,y,x2,y2"`.
## État au 29/12, fin d'après-midi
Quatre simulations écrites. Passés : `outils/tout.sh` (balayage 360 à 1280 + studio), `outils/combos.py 360,538`, `outils/clics.py` (246 gestes), `outils/verif.py` (214 valeurs, 0 écart), `outils/rythme_exact.py` (boucles 31,2 à 31,7 s, aucun titre < 1 s), `kit/test_sims.py --only`, `kit/check-course.py`. En cours : endurance 45 s (`outils/soak.py`), puis vignettes (`outils/vignettes.py`), captures `v1/` (`outils/captures.py`).
Pièges : `ctx.font` ignore « 0px » (ne pas cacher un texte par un corps nul) ; `studioDark` redéfinit `createLinearGradient` sur le contexte (instrumenter l'instance, pas le prototype) ; graine de la démo « trois points » trouvée par `verif/graine.js` (effectifs 710, 716, 100, 114, 174, 160, 14, 12) ; positions de l'embryon par `verif/embryon.py`.
