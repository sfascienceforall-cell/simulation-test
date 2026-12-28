# Lot OA (vague 7) : quatre anciennes pages de chimie, solutions et équilibres
Dossier : `/home/claude/sim-v7-OA`, port 8791. Pages : ph-metre, predominance-pi, stoechiometrie-labo, le-chatelier. Aucun commit de l'agent (les « WIP » sont du chef).

## Fait (version 2, 28/12 au soir)
- Les 12 points de `REMARQUES-v1.md` sont traités. Sources de la version 1 gardées dans `src-v1/`.
- Boucles : pH-mètre 23,8 s ; acide aminé 29,7 s ; précipitation 30,4 s ; seringue 24 s.
- Retouches ajoutées en relisant les captures : charges centrées dans les billes, « Na₂SO₄ » dans l'étiquette du flacon, « +182,9 mV » moins serré, graduation « +1 » dégagée, « pKa₁ » décollé du trait du pI en étroit.
- Contrôles sur la version finale (`verif/*.txt`, empreintes `verif/md5.txt`) : `node --check` ; `test_sims.py` 4 pages, 0 problème ; `verif.py` 1 696 valeurs, 0 écart ; `clics.py` 70 sur 70 ; `geo.py` aucune étiquette sur un atome ni sur un H⁺ (360 à 1280 px, studio) ; `balai.py` à 360, 375, 390, 420, 538, studio et 1280 ; `soak.py` 45 s, 0 erreur ; `ancien.py` : anciens outils, 14 états à 2 largeurs, mêmes styles et mêmes dimensions.
- Restes du balayage : le point du graphe effleure « pI 5,97 » en repartant (375 et 390 px, moins de 2 s) ; à 1280 px, le « 7 » signalé est une graduation de l'ancien outil, déjà traversée par son curseur.
- Captures : `v2/` (planche : `v2/planche-lot.png`) ; vignettes refaites.

## Reste
- relecture de la version 2 (chef)

## Commandes (depuis `/home/claude/vague7/OA/outils`, serveur `cd /home/claude/sim-v7-OA && python3 -m http.server 8791`)
- Tout refaire : `./fin.sh` (environ 30 min ; fin signalée par `verif/fini.txt`)
- Assembler : `python3 ../build.py [ids]` ; planche : `python3 shot.py <id> <largeurs> <instants> /tmp/x.png`
- `balai.py 360,390,538,538s "" tout` ; `verif.py` ; `clics.py` ; `geo.py 360,390,538 [opts]` ; `rythme.py "" 538` et `rythme.py "" 360 50` ; `soak.py 45` ; `ancien.py` ; `plein.py`
- Captures : `captures_v2.py [ids]`, `pages.py ../v2 1280,390,360` ; vignettes : `vignettes.py`
- `cd /home/claude/sim-v7-OA && python3 kit/test_sims.py chimie --only ph-metre,predominance-pi,stoechiometrie-labo,le-chatelier`

## Pièges
- `le-chatelier` avait déjà un `id="scene"` (petit schéma SVG) : renommé `scene-sys`, sinon l'ancien outil écrit dans la nouvelle scène.
- Trois pages ajoutent les classes `btn sfa-n` à tous les boutons au chargement et effacent l'état « on » des `k.seg` : réparé par `propre([…])` (`src/com.js`), qui remet aussi curseurs et valeurs à leur place pendant la démo. Utile aux autres lots.
- `D.T0` (texte sans taille minimale) doit mesurer avec `D.tw0`, sinon les lettres sont décalées à gauche dans les billes.
- `.vis` de `le-chatelier` déformait aussi la barre du studio (`.sfa-studio-bar.vis`) : règle limitée.
- `sfa-sec.css` chargée après le style de `le-chatelier` changeait l'interligne et `.note` : règles locales ajoutées.
- Ne jamais éditer `chimie/<id>/scene.js` à la main (écrasé par build.py). Police Mulish des tests : `/tmp/mulish`.
- Géométries des acides aminés : `verif/gen.py` (RDKit, MMFF94) puis `verif/aa2js.py` → `src/aa.js`.
