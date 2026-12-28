# Lot OB (cinq anciennes pages de chimie organique) : état au 28/12/2026
Dossier : `/home/claude/sim-v7-OB` (branche v7-unif-OB), port 8792 (`cd /home/claude/sim-v7-OB && python3 -m http.server 8792`, pid dans `server.pid`). Aucun commit de ma part (le « WIP » est du chef).
Sources : `src/` ; assemblage : `python3 /home/claude/vague7/OB/build.py [id…]` → `chimie/<id>/scene.js` (ne jamais l'éditer à la main). Captures : `avant/`, `v1/`.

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
## Reste au chef
- commentateurs, relecteur, vérificateur, publication (`build_search_index.js` si le texte des pages est indexé). Serveur 8792 arrêté.
