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
## Version 3 terminée le 29/12/2026 (12 points de `REMARQUES-v2.md`, tous faits ; les 25 points de `REMARQUES-v1.md` aussi)
- Boucles inchangées : cinétique 31,1 s ; thermochimie 27,9 s ; globule 26 s ; diagramme 27,7 s. Sources figées `src-v3/` (v1, v2 : `src-v1/`, `src-v2/`), empreintes `md5-v3.txt`, captures refaites dans `v2/`, vignettes refaites.
- Axe des températures de l'eau : nœuds (−40, 0), (0,01, 0,24), (100, 0,53), (373,946, 0,87), (450, 1). Mesuré sur les traits dessinés (`triple.py`) : gaz à 178° au point triple, 179,8° au plus sur 8 px, aucun coude ailleurs, valeurs lues au clic justes (111 contrôles, 0 écart). Avec 0,25 et 0,86 (proposition du relecteur), le gaz passait à 180,5° sur 8 px à 360 px.
- Cohérence après un geste (`coherence.py`, 10 142 règles à 538 px, autant à 390 px : 0 incohérence ; le même crible sur la v2 en trouvait 801) : pendant la démo, la liste, l'ordre et les curseurs suivent ce qui est montré ; diagramme : choix « Démonstration » et « Réglage libre » dans la liste ; boutons Chauffer, Refroidir, Comprimer, Détendre : le palier part des proportions affichées, à la valeur exacte de la courbe (`seuil`) ; globule : un globule neuf à chaque réglage ; cabines et four : l'avancement suit le geste (`cale`).
- Résultats dans `verif/` : `verif.py` 529 valeurs, 0 écart ; `clics.py` 150 sur 150 ; `test_sims` 0 problème ; `rythme.py` aucun message du bandeau sous 1 s ; `balai.py` 360, 390, 538 px et studio, démo et options : 0 défaut (sauf un « 2 » caché à 7 % pendant un croisement, thermochimie à 360 px) ; `soak.py` 0 erreur.
## Version 4 terminée le 29/12/2026 (refus du contrôle final sur le diagramme, et petits points)
- Diagramme, réglage libre : plus de tolérance en pixels. Doigt : `pose()` aimante sur la valeur exacte de la courbe (moins de 5 px ; 8 px pour le point triple). Curseurs : `regle("T")` et `regle("P")`, deux phases seulement si la courbe passe dans le pas du curseur déplacé (± 0,25 °C ; ± 0,005 en log P). `lib.eq` porte l'équilibre, `pres()` n'existe plus.
- `outils/pas.py` : curseurs au pas près, clics, glissés et piston autour de chaque courbe, à 360, 390, 538, 1280 px et studio, 4 085 contrôles, 0 écart. `coherence.py` : règle « équilibre annoncé, point sur la courbe ». `outils/refus.py` : `v2/refus.png`.
- Sources figées `src-v4/`, empreintes `md5-v4.txt`. `v2/` : captures du diagramme et pages du diagramme et des colligatives refaites ; celles de la cinétique et de la thermochimie datent de la version 3.
## Reste
- vérificateur du diagramme (chef)
## Commandes (dans `outils/`, serveur lancé)
- passage complet : `fin.sh 1` (tests, valeurs, gestes, rythme), `2` (balayages), `3` (vignettes, captures, pages, anciens outils), `4` (endurance)
- planche : `python3 shot.py <id> <largeurs> <instants> /tmp/od/x.png` (nom avec « studio » = mode studio) ; réglages : `python3 cas.py <id> <largeur> <sortie> 0:val,1:val@durée …`
- `triple.py` (angles au point triple, clics sur le diagramme), `coherence.py "" 538` (titre, image, cases, note et réglages après un geste ; `ANC=<dossier>` rejoue sur d'anciens scene.js), `apres.py` (planche de douze états après un geste)
- `verif.py [ids]`, `clics.py`, `ancien.py`, `balai.py 360,390,538,538s "" demo|opts|tout`, `rythme.py "" 538` et `rythme.py "" 360 50`, `soak.py 45`, `plein.py`, `pages.py ../v2 1280,390,360`, `captures_v2.py`, `vignettes.py`
- `cd /home/claude/sim-v7-OD && python3 kit/test_sims.py chimie --only cinetique,thermochimie,proprietes-colligatives,diagramme-phases`
## Pièges
- `ancien.py` compare avec le commit 2a76061 (pages sans scène).
- `balai.py`, `clics.py`, `verif.py` et `cas.py` désignent les commandes par leur ordre dans la page.
- Police Mulish des tests dans `/tmp/mulish`. Les scripts écrivent dans `/tmp/od`.
- Le curseur « Pression » porte log₁₀(P) ; son affichage est réécrit à chaque image dans `lire()`.
