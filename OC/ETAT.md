# Lot OC (vague 7) : quatre anciennes pages de chimie (atome, molécules organiques), 28/12/2026
Dossier : `/home/claude/sim-v7-OC` (branche v7-unif-OC), port 8793 (`cd /home/claude/sim-v7-OC && python3 -m http.server 8793`, pid dans `server.pid`). Pas de commit, pas de push.
Sources `src/`, assemblage `python3 /home/claude/vague7/OC/build.py [id…]` → `chimie/<id>/scene.js` (ne jamais l'éditer à la main).
| Page (source) | Scène |
|---|---|
| configuration-electronique (`elem.js`, `config.js`) | l'électron part de la case du tableau et rejoint sa sous-couche ; Pauli, Hund, 4s avant 3d, Cr, Fe²⁺, Cu ; tableau cliquable jusqu'à Z = 36, ions usuels |
| tendances-periodiques (`elem.js`, `tend.js`) | 28 atomes à la même échelle, Z_eff (Slater) qui serre le nuage, deux courbes qui se tracent ; Na → Na⁺, Cl → Cl⁻ |
| nomenclature-organique (`dataNO.js`, `nomen.js`) | la chaîne s'allume, numérotée dans les deux sens, le nom s'écrit morceau par morceau ; 8 molécules |
| isomerie-constitution (`dataIS.js`, `isom.js`) | les atomes se réassemblent : C₄H₁₀, C₄H₁₀O, C₃H₈O ; position, chaîne, fonction ; températures d'ébullition |
## Contrôle final (REMARQUES-verif.md, 8 points) : corrigé le 29/12/2026, 13 h 30
- 1 : `m_{ℓ}` dans l'étiquette des cases. 2 : `perdant`, `ditPerd`, `perdu`, `it`, `ut` dans `nomen.js` : sens perdant touché = titre ramené à l'étape 3 (trous), « dans ce sens : 3 et 4, il perd », numéros sur pastille grise, case « Nom » vide. Avec une fonction ou deux halogènes, la phrase dit ce qui départage (« cétone en 4 », « bromo en 4 »), car les deux sens peuvent donner les mêmes chiffres.
- 3 : « À toi : … » en tête de la seconde note (quatre pages). 4 : `if(b.closest('.sfa-studio-bar'))return;` dans l'habillage des pages configuration et tendances (une ligne de `index.html`). 5 : `elan` (v²) : étiquette au plus 0,07 s après que le nuage est à 5 % de sa taille finale. 6 : barres de C₄H₁₀ sur −25 à 5 °C (les autres : −25 à 120 °C). 7 : vignette d'isomérie = butan-1-ol et liste des sept C₄H₁₀O. 8 : He sort par la droite, Be, Mg et Ca par la gauche.
- Outils : `sens.py` (1 272 clics), `etiq.py` (18 cases × 4 affichages), `barre.py` (barre du studio image par image), `ions.py`, `refus.py`, `fin3.sh` (tout en série). Résultats : `verif/sens.txt`, `etiq.txt`, `barre.txt`, `ions.txt`, `balai-v3.txt`, `clics-v3.txt`, `test-v3.txt`, `calc-v3.txt`.
- Captures `v2/` des quatre pages et `v2/refus.png` faites après la dernière modification ; trois vignettes inchangées, celle d'isomérie refaite. Sources d'avant : `src-v2b/`. Serveur 8793 arrêté.
- Hors lot : le même habillage (`button:not(.btn)`) existe dans une dizaine d'autres pages `chimie/`, la barre du studio y est sans doute blanche aussi (non vérifié).
## Retouches de la v2 : 29/12/2026 (spectateur 2 points, directeur artistique 5 points), rendues
- Configuration : majuscule après le point dans les trois notes d'ion ; l'électron d'une case de la colonne 1 (H, Li, Na, K) sort par la gauche, passe entre les deux cartes et entre dans la case par le dessous (`traj` dans `vols`).
- Tendances : titre, carte du bas, étiquette sous l'atome et cases de valeurs changent à la même image. Le point avance pendant les 0,45 s qui finissent une étape (`w`, `fp`) ; « Période 2 : de Li à F », puis « F, le plus électronégatif » quand le point arrive (`pas`, `tv`) ; ions : départ de l'électron et changement de taille finissent ensemble à `tv` (`ok1`, `ok2`). « Vers le bas » : numéros cachés (`muet`), flèche à leur place, pour tous les groupes.
- Nomenclature : la pastille compte les carbones verts (`Math.ceil(lit)`). Isomérie : `Q.dv` garde la dernière molécule dans les cases ; vides seulement au début de la boucle (7,7 % ; tendances 5,2 %). Ions : cases ionisation, électronégativité et Z_eff = valeurs des deux atomes.
- Nouveaux outils : `outils/synchro.py [largeur]` (titre contre bas, image par image, 16,7 et 50 ms, boucle et 15 parcours : 0 désaccord), `cases.py` (cases vides, valeurs en avance, pastille), `vol.py` (électrons qui passent sur le nom de l'élément).
- Laissé : hors colonnes 1, 2 et He, quelques électrons passent encore brièvement derrière la ligne « Élément : période, groupe » (`vol.py`).
- Contrôles : `verif/balai-v2c.txt`, `synchro.txt`, `cases.txt`, `clics-v2c.txt`, `libre-v2c.txt`, `calculs.py`, `noms.js`, `test_sims --only` (4 pages). Vignettes inchangées (comparées pixel à pixel). Captures `v2/` des quatre pages refaites après la dernière modification. Sources d'avant ces retouches : `src-v2/`. Serveur 8793 arrêté.
## Version 2 : rendue le 28/12/2026 (REMARQUES-v1.md, points 1 à 14 tous faits)
- Sources de la v1 : `src-v1/`. Captures : `v2/` (faites après la dernière modification). Quatre vignettes refaites.
- Boucles : configuration 28,6 s ; tendances 29,0 s ; nomenclature 32,1 s ; isomères 28,7 s. Aucun titre sous 1 s (hors morceaux de nom en vol).
- Choix faits : la demande « deux flèches » cache les numéros de groupe et de période pendant cette étape ; les nombres du graphe sont ceux du dernier point atteint (pas de valeur interpolée, qui serait fausse sur une image figée) ; dans la liste des isomères, « ? » est suivi de la famille ; molécule sans substituant : étape 4/5 « aucun substituant à citer ».
- « → » n'est pas dans la police : dessiné par `D.T` (`aid.js`).
- Pages : sous-titres complétés, et dans l'outil de configuration « octet externe s² p⁶ » ou « couche n = 1 pleine » (l. 382).
- Contrôles : `verif/balai-v2.txt`, `balai-v2b.txt` (360 à 1280 px et studio), `corps.txt` (phrases du titre : 12 px au moins à 390 et 360), `clics-v2.txt` (0 KO), `soak-v2.txt` (25 s par page et par largeur), `calculs.py` et `noms.js` (0 écart), `test_sims --only` (0 problème). Serveur 8793 arrêté.
## Version 1 : rendue le 28/12/2026
- Quatre scènes écrites, posées (`scene-pose.py`), règles locales des pages (`style-local.py`, idempotent), vignettes, captures `v1/` (538, studio, 390, 360, pages entières, `planche.png`), `avant/`.
- Boucles : configuration 27,3 s ; tendances 28 s ; nomenclature 30 s (deux molécules) ; isomères 28 s (deux formules).
- `verif/gen.py` (RDKit, MMFF94) → `dataNO.js`, `dataIS.js` ; `verif/noms.js` (noms et relations contre le moteur de la page) ; `verif/dump.js` puis `/home/claude/venv-chem/bin/python verif/calculs.py` (table NIST, 30 ions, Slater, 120 données de la page, 20 noms lus par OPSIN, locants, 50 passages, températures) : 0 écart.
- Balayages (`verif/balai*.txt`) : 360, 375, 390, 393, 420, 538, 1280 px et studio. Restent des passages d'objets en mouvement : le morceau de nom qui s'envole traverse la petite ligne du titre (0,2 s), un électron part de la case Fe.
- `clics.py`, `soak.py 45` (420, 538, 1280), `test_sims --only` : 0 erreur. Dessin : 1 ms par image en médiane, 33 ms au plus.
- Dans `clics.txt`, les « KO case » viennent du test (il attendait « Nom, Symbole : » alors que le nom est retiré faute de place) ; contrôle repris : 36 cases sur 36.
## Reste
- vérificateur (2 pages refusées à revoir), publication (chef)
## Pièges
- `.stage`, `.ctl`, `.card`, `.note` existent à la fois dans les vieilles pages et dans `sfa-sec.css` : voir `style-local.py`.
- Une ligne « plus de O–H » se lit dans les deux sens : écrire « sans O–H ».
- Titre de la démo « configuration » : l'élément affiché est celui de l'électron déjà posé (`w` dans `etatA`), jamais celui de l'électron en vol.
- `STATE`/`hd` des outils : une ligne de titre avec p, g ou y descend jusqu'à 56 px.
- `Deroule` calcule les cases à l'avance, `etatA(o, T)` relit l'état à l'instant T (curseur possible).
