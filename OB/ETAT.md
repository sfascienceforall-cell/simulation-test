# Lot OB (cinq anciennes pages de chimie organique) : état au 29/12/2026
Dossier : `/home/claude/sim-v7-OB` (branche v7-unif-OB), port 8792 (`cd /home/claude/sim-v7-OB && python3 -m http.server 8792`, pid dans `server.pid`). Aucun commit de ma part (le « WIP » est du chef).
Sources : `src/` ; assemblage : `python3 /home/claude/vague7/OB/build.py [id…]` → `chimie/<id>/scene.js` (ne jamais l'éditer à la main). Captures : `avant/`, `v1/`, `v2/`.

| Page (source) | Scène (durée de la boucle) |
|---|---|
| aromaticite (`arom.js`, `dataAR.js`) | benzène : deux Kekulé, six orbitales p, nuage, 139 pm ; cyclobutadiène ; cyclooctatétraène qui se plie ; quatre critères cochés, électrons π comptés ; 13 molécules (31 s) |
| effets-electroniques (`effets.js`, `dataEF.js`) | −I et −M l'un au-dessus de l'autre ; hyperconjugaison ; escalier de stabilité (29 s) |
| conformations (`conf.js`) | butane en 3D + Newman + E(θ) ; bascule de la chaise et son profil (25 s) |
| substitution-elimination (`sne.js`, `dataSE.js`) | SN2, E2, SN1, E1 en 3D ; trois barrières comparées (32 s) |
| carbonyles-derives (`acyl.js`, `dataAC.js`) | éthanal contre chlorure d'éthanoyle ; échelle des dérivés ; une réaction au choix (29 s) |

Aides communes : `labc.js`, `aid.js`, `mol.js`, `rxb.js`, `draw.js`, `com.js` (reprises de CH ; ajouts : `puces`, `lobesDe`, `points`, `fige`, `arcE`, `profil`, `lectures` ; couleur propre à une liaison `o.bc` et à un atome `o.ac` ; longueur imposée `m.L0` ; liaison d'ordre 0,5 en pointillé).
Chaque `scene.js` est autonome (110 Ko environ), sans variable globale.

## Commandes
- géométries : `/home/claude/venv-chem/bin/python verif/gen.py`
- contrôle indépendant : `cd verif && node dump.js && /home/claude/venv-chem/bin/python molec.py` (noms, R/S, E/Z, angles, longueurs, énergies, Hückel) ; `python3 regle.py` (règle de la scène SN/E contre l'outil de la page)
- dans `outils/` : `balai.py <largeurs[s]> "" demo|opts|tout`, `atomes.py <largeurs> substitution-elimination,carbonyles-derives`, `rythme.py "" 538`, `clics.py`, `soak.py 45`, `anciens.py` (outils de la page avant et après), `page.py ../v1 1280,390,360 tout 12500`, `captures_v1.py ../v1`, `vignettes.py`, `cas.py <id> <largeur> <sortie> 0:val,1:val@durée …`, `shot.py`
- `python3 kit/test_sims.py chimie --only aromaticite,effets-electroniques,conformations,substitution-elimination,carbonyles-derives`

## Pièges
- `id="scene"` existait déjà (dessin SVG des outils) dans effets-electroniques et substitution-elimination : renommé `sceneMeca` dans ces deux pages (id, CSS et script), sinon la scène et l'outil se confondent. À vérifier dans les autres anciennes pages avant `scene-pose.py`.
- Police Mulish des tests dans `/tmp/mulish`. Les scripts écrivent dans `/tmp/ob`.
- `balai.py`, `clics.py` et `cas.py` désignent les commandes par leur ordre dans la page.

## Version 1 : terminée le 28/12/2026 (md5 dans `md5-v1.txt`, sources figées dans `src-v1/`)
- `molec.py` : 1 017 contrôles, 0 écart ; `regle.py` : 20 cas, 0 écart avec l'outil de la page.
- `balai.py` : démos et toutes les options à 360, 375, 390, 393, 420, 538, 1280 px et studio, 0 défaut (page SN/E reprise ensuite à 360, 420 et studio ; aromaticité à 360, 390, 538 et studio).
- `atomes.py` (538 et 360 px) : 1 défaut hors démo (anhydride + CH₃OH : un O visible à 68 % pendant 0,5 s). `rythme.py` : aucun message sous 1,1 s. `clics.py`, `soak.py 45` (420, 538, 1280 px), `test_sims.py --only` : 0 erreur.
- `anciens.py` : les outils des cinq pages gardent leur aspect et leurs boutons marchent.
- Dessin : 1 à 4 ms par image en moyenne ; une image de 40 à 80 ms au changement de réaction (recherche de l'angle de vue).
## Version 2 : les 18 points de REMARQUES-v1.md (29/12/2026 ; md5 dans `md5-v2.txt`, sources figées dans `src-v2/`)
- aromaticite : légende « 4n, plan : antiaromatique », disque et nombre orange quand le verdict est « non », seul le critère qui tranche est entouré, longueurs reliées par un trait et sorties des carbones, textes 10 et 11.
- effets-electroniques : comptage des C–H un par un, vue figée ; escalier marche par marche, cation du moment en grand en haut à droite ; « énergie (allure) » ; réponses affichées quand les barres sont arrivées.
- conformations : butane agrandi, halos entiers, « en 3D » hors du halo, titres à l'arrivée, « ≈ » partout, 3e case « ≈ 70 % anti, 30 % gauche (25 °C) » (Boltzmann : 69,8 / 30,2).
- substitution-elimination : graphe des barrières (une étiquette, ligne des raisons sous les onglets, courbes perdantes arrêtées après leur sommet), H₃O⁺ à trois H visibles, vues SN2 fixes, signe + hors du passage des flèches, secondaire + H₂O « excès d'inversion » (scène et index.html l. 334). Hauteurs (allure) : pénalité de H₂O comme nucléophile 45 → 60, pour que les cas « presque rien » (≥ 90) soient tous plus hauts que les cas qui marchent (≤ 78).
- carbonyles-derives : duel avec CH₃ en une boule, escalier qui part de quatre marches égales, groupe partant qui s'écarte, textes 9 et 14 ; éthanal : H et CH₃ restent visibles jusqu'à la fin.
- Cinq pages : une phrase « Dans la scène, … » dans le sous-titre ; cases de valeurs remplies pendant la démo.
### Aides ajoutées
`V.rr` (rayon propre à un atome), `V.ha` (halo compté dans le cadrage), `libreDe` et `o.obs` (signe placé du côté libre, obstacles [x, y, r]), `M.oriente(q, f, w)` (H de l'eau et de H₃O⁺ tournés vers l'observateur), `tb` (délai propre à une étape : `t0` et `t1` sont écrasés par `scen`), `VUD` (vues fixes du duel), `verif/vues.js` (recherche d'angles).
### Contrôles
Tous refaits le 29/12 sur les fichiers finis :
- `molec.py` 1 021 contrôles, 0 écart ; `regle.py` 20 cas, 0 écart avec l'outil de la page.
- `balai.py` démos et toutes les options à 360, 375, 390, 393, 420, 538, 1280 px et studio : 0 défaut, sauf une image isolée (conformations, 8,3 s, 390 et 393 px : le « 0 » de la courbe recouvert à 7 % par le point).
- `atomes.py` 538 et 360 px : 1 cas hors démo (anhydride + CH₃OH, un O visible à 68 % pendant 0,5 s).
- `rythme.py` à 16,7 et 50 ms : aucun message sous 1 s, à part des lettres H et CH₃ de Newman qui se croisent. Boucles : 31,1 ; 30,0 ; 25,3 ; 31,9 ; 29,0 s.
- `clics.py`, `soak.py 45` (420, 538, 1280 px), `test_sims.py --only` : 0 erreur. `anciens.py` : outils inchangés, boutons sans erreur.
### Limites connues
- Forme courte « une p par C, qui ne sont plus parallèles » : le « plus parallèles » demandé pouvait se lire « davantage ».
- Anciens outils, signalé sans corriger : la légende de l'animation de substitution-elimination dit encore « mélange racémique » pour le secondaire ; étiquettes de Newman sur les graduations (conformations) ; pKa de HCN 9,31 et 9,2 (carbonyles).
## Version 2b : les 24 points de REMARQUES-v2.md (29/12/2026 ; md5 dans `md5-v2b.txt`, sources figées dans `src-v2b/`)
- carbonyles-derives : flèche N → C du duel (`M.vers(…, plat)` : peu bombée, pointe à 3,5 px de C, sur la ligne N–C), attaque arrêtée à 2,75 Å au lieu de 2,3 ; duel + 11 à 13 % en studio et sur téléphone (Cl⁻ part vers le haut) ; amide et ester tournés (`fixe:[-1.4, 0.9]`), l'amine arrive face à C ; cases toujours remplies avec la valeur de l'étape ; note sur l'imine ; chlorure et anhydride + CH₃OH : vue choisie sur l'attaque et l'intermédiaire.
- substitution-elimination : échelle du graphe fixe (`EM = 176`), « Inversion » 0,6 s plus tard (`big0`, `sm0`, `c0`, `tb` ; `avt` dans render), vue de fin du primaire tournée de 12°, courbes raides arrêtées sous « énergie », textes. Outil : l. 210, 219, 409, et l. 410 (deprot écrasait la légende des deux faces : elle est gardée).
- conformations : titre « On continue à tourner » dès 7° d'écart (boucle de 25,3 à 26,2 s ; éthane aussi), étiquette de derrière décalée de 5 px (`o.ldx`), « bateau croisé » en entier à 360 px, « ≈ » dans l'outil.
- effets-electroniques, aromaticite : textes, étiquettes δδδ+ et δ+ de C3 hors de l'anneau, trait de rappel au bord de la pastille, légende « 4n, plan, conjugué ».
- Charges des anciens outils : + bleu, − rouge (aromaticite, effets-electroniques l. 268 et 338, substitution-elimination, carbonyles-derives).
- Hors lot : `universite/chimie/sims-10.js`, deux textes (HCN : pKa = 9,31). La source du lot CH (`/home/claude/vague7/CH/src/carbonyles.js`) garde « ≈ 9,2 » : à corriger aussi, sinon un nouvel assemblage de CH effacerait la retouche.
### Contrôles de la version 2b
- `molec.py` 1 021, 0 écart ; `regle.py` 0 écart ; `balai.py` 360, 390, 538, 1280 px et studio, démo et options : 0 défaut ; `atomes.py` 538 et 360 px : 0 défaut ; `rythme.py` 16,7 et 50 ms : aucun message sous 1 s (hors lettres de Newman qui se croisent) ; `clics.py`, `soak.py 45`, `anciens.py`, `test_sims.py --only` (5 pages et uc-c10-reactivite-carbonyles) : 0 erreur.
- Captures refaites dans `v2/` ; `outils/fleche.py` donne `v2/fleche.png`. Les captures de conformations aux anciens instants sont dans `v2/instants-precedents/`.
- La limite « mélange racémique » de l'outil, citée plus haut, est levée ; celle du pKa de HCN aussi.
## Version 3 : les 10 points de REMARQUES-verif.md (29/12/2026 ; md5 dans `md5-v3.txt`, sources figées dans `src-v3/`)
- aromaticite : « Combien d'électrons π ? » pendant tout le comptage (`big0`, `sm0`, `tb`), nombre au titre seulement à la fin ; « 0 compté », « 1 compté » ; molécule, lobes et étiquette du bas gardés dans la carte sous tous les angles. Boucle 31,1 → 31,8 s.
- effets-electroniques : chaque molécule tenue dans sa moitié, hors du titre ; cation et escalier tournés sans débordement ; cases à leur heure (primaire, allyle, méthyle) ; δ− de para éloigné du méta. Ancien outil : règle locale `.sfa-sim .tag` (casse, espacement, quatre couleurs).
- substitution-elimination : « presque rien, même à chaud », case « SN2 ? » au lieu de « pas une SN2 » pour les cas lents, « le cation serait trop instable ».
- carbonyles-derives : chlorure + CH₃OH, CH₃ placé à l'opposé du départ de Cl⁻ (`tw`, `VUD.ol.chl`) ; anhydride, flèche C=O → O courbée vers le haut (`fuit` dans `M.liaison`) ; échelle tournée sans contact.
- conformations : numéros C1, C3, C5 glissés dans leur boule vers l'endroit dégagé (`numeros`) ; œil tenu entre « en 3D » et « avant : … ».
### Aides ajoutées (com.js)
`tient(v, P, e, R, o)` : la molécule rétrécit et se décale juste ce qu'il faut pour rester dans R, hors des rectangles `o.z` ; `separe(N, R)` : petites molécules sur des marches ; `numeros(v, m, K, mem, dt)`.
### Nouveaux contrôles (outils/)
- `tourne.py <largeurs> [ids]` : tous les réglages, glissés de 60, 110, 160 et 2 × 160 px en 8 directions, atomes projetés contre le cadre de leur zone, contre les textes et contre l'autre molécule.
- `accord.py [largeur] -t` : 13 aromatiques (titre contre compteur), 20 cas SN/E, 10 cas carbonyles et les deux duels (titre, étiquettes, cases, note, groupe partant) ; `-t` donne la transcription.
- `ligne.py [ids] [largeurs]` : ancien outil contre la version en ligne (origin/main), onglet par onglet, styles calculés et textes.
- `refus.py <sortie>` : planche des dix points.
### Résultats, sur les fichiers finis
- `tourne.py` 360, 390, 538, 1280 px : 0 défaut (72 à 538 px avant correction). `accord.py` 390 et 538 px : 0 contradiction ; Br⁻ finit à 2 px d'un H sans le toucher (tertiaire + HO⁻).
- `ligne.py` 1280 px (et 390 px pour effets et carbonyles) : seuls écarts, les couleurs des charges (demandées), les textes demandés, 2 px de hauteur sur les libellés d'aromaticité et la police de repli de `code`.
- `balai.py` 360, 390, 538, 1280 px et studio 0 défaut ; `rythme.py` aucun message sous 1 s (hors lettres de Newman) ; `clics.py`, `atomes.py`, `molec.py` (1 021), `regle.py`, `test_sims.py --only` : 0 erreur. `soak.py` non refait sur cette version.
## Reste au chef
- commentateurs, relecteur, vérificateur, publication (`build_search_index.js` si le texte des pages est indexé). Serveur 8792 : arrêté le 29/12 (relancer avec la commande du haut)

## 28/12, 23 h : pause (reprise et version 2 terminée le 29/12)
v2 arrêtée en cours de route (redémarrage) : acyl, arom, com, conf, draw, effets, sne modifiés entre 22 h 01 et 22 h 16. Reprendre avec REMARQUES-v1.md, vérifier point par point.
