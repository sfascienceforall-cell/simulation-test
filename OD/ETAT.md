# Lot OD (vague 7) : quatre anciennes pages de chimie (énergie, vitesse, états de la matière), 28/12/2026
Dossier : `/home/claude/sim-v7-OD` (branche v7-unif-OD), port 8794 (`cd /home/claude/sim-v7-OD && python3 -m http.server 8794`, pid dans `server.pid`). Pas de commit, pas de push.
Sources `src/`, assemblage `python3 /home/claude/vague7/OD/build.py [id…]` → `chimie/<id>/scene.js` (ne jamais l'éditer à la main).
| Page (source) | Scène |
|---|---|
| cinetique (`labo.js`, `cinetique.js`) | A bleu → produits : erlenmeyer qui pâlit, 40 molécules suivies, trois graphes en accordéon, règle posée dessus, pente = k, demi-vies (ordres 1, 2, 0) |
| thermochimie (`mol2.js`, `thermochimie.js`) | deux ascenseurs (loi de Hess, 4 réactions), puis four et ΔG°(T) (5 réactions) |
| proprietes-colligatives (`proprietes-colligatives.js`) | globule rouge coupé en 3D (profil d'Evans et Fung), solution hypo, iso, hyper, urée ; Π dehors et dedans |
| diagramme-phases (`diagramme-phases.js`) | cylindre, piston, plaque ; point sur le diagramme P–T ; eau et CO₂ ; point triple, point critique |
Aides communes : `labc.js`, `aid.js` (reprises de OA), `com.js` (banc, toile, scen, tete, lectures…).
## Fait (version 1 terminée le 28/12/2026)
- Boucles : cinétique 31 s, thermochimie 29,4 s, globule 26 s, diagramme 26,1 s. Captures `avant/`, `v1/` (538, studio, 390, 360, pages entières, `planche-lot.png`), vignettes refaites. Sources figées dans `src-v1/`, empreintes `md5-v1.txt`.
- Résultats dans `verif/` : `verif.py` 529 valeurs, 0 écart ; `clics.py` 150 gestes sur 150 ; `test_sims` 0 problème ; `soak.py` 45 s à 420, 538, 1280 px, 0 erreur ; `rythme.py` aucun message sous 1 s (16,7 et 50 ms) ; `ancien.py` anciens outils, 0 style changé.
- Reste connu : le point rouge posé dans le coin du diagramme (−40 °C, 0,0001 atm) effleure les deux graduations.
## Reste
- commentateurs, relecteur scientifique, vérificateur (chef)
## Commandes (dans `outils/`, serveur lancé)
- passage complet : `fin.sh 1` (tests, valeurs, gestes, rythme), `2` (balayages), `3` (vignettes, captures, pages, anciens outils), `4` (endurance)
- planche : `python3 shot.py <id> <largeurs> <instants> /tmp/od/x.png` (nom avec « studio » = mode studio) ; réglages : `python3 cas.py <id> <largeur> <sortie> 0:val,1:val@durée …`
- `verif.py [ids]`, `clics.py`, `ancien.py`, `balai.py 360,390,538,538s "" demo|opts|tout`, `rythme.py "" 538` et `rythme.py "" 360 50`, `soak.py 45`, `plein.py`, `pages.py ../v1 1280,390,360`, `captures_v1.py`, `vignettes.py`
- `cd /home/claude/sim-v7-OD && python3 kit/test_sims.py chimie --only cinetique,thermochimie,proprietes-colligatives,diagramme-phases`
## Pièges
- `balai.py`, `clics.py`, `verif.py` et `cas.py` désignent les commandes par leur ordre dans la page.
- Police Mulish des tests dans `/tmp/mulish`. Les scripts écrivent dans `/tmp/od`.
- Le curseur « Pression » porte log₁₀(P) ; son affichage est réécrit à chaque image dans `lire()`.
