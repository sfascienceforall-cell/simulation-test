# Lot OA (vague 7) : quatre anciennes pages de chimie, solutions et équilibres
Dossier : `/home/claude/sim-v7-OA`, port 8791. Pages : ph-metre, predominance-pi, stoechiometrie-labo, le-chatelier. Aucun commit de l'agent (les « WIP » sont du chef).

## Fait (version 2, 28/12 au soir)
- Les 12 points de `REMARQUES-v1.md` sont traités. Sources de la version 1 gardées dans `src-v1/`.
- Boucles : pH-mètre 23,8 s ; acide aminé 29,7 s ; précipitation 30,4 s ; seringue 24 s.
- Retouches ajoutées en relisant les captures : charges centrées dans les billes, « Na₂SO₄ » dans l'étiquette du flacon, « +182,9 mV » moins serré, graduation « +1 » dégagée, « pKa₁ » décollé du trait du pI en étroit.
- Contrôles sur la version finale (`verif/*.txt`, empreintes `verif/md5.txt`) : `node --check` ; `test_sims.py` 4 pages, 0 problème ; `verif.py` 1 696 valeurs, 0 écart ; `clics.py` 70 sur 70 ; `geo.py` aucune étiquette sur un atome ni sur un H⁺ (360 à 1280 px, studio) ; `balai.py` à 360, 375, 390, 420, 538, studio et 1280 ; `soak.py` 45 s, 0 erreur ; `ancien.py` : anciens outils, 14 états à 2 largeurs, mêmes styles et mêmes dimensions.
- Restes du balayage : le point du graphe effleure « pI 5,97 » en repartant (375 et 390 px, moins de 2 s) ; à 1280 px, le « 7 » signalé est une graduation de l'ancien outil, déjà traversée par son curseur.
- Captures : `v2/` (planche : `v2/planche-lot.png`) ; vignettes refaites.

## Retouches du 29/12 (`REMARQUES-v2.md`, 8 points faits ; dossier rebasé sur main)
- ph-metre : pH et point du graphe gris jusqu'à « stable », puis verts ; phrase « La mesure est sous 4,00 » seulement après les deux tampons.
- stoechiometrie-labo : titre « n(Na₂SO₄) = … » ; liquide versé blanc laiteux avec grains ; note « Le solide contient encore de l'eau… » si séchage 10 min et rendement affiché ≤ 100 %.
- predominance-pi : H⁺ opaque dès le départ, 10 px plus loin de l'atome qu'il quitte ; son trajet évite atomes, étiquettes et électrodes.
- le-chatelier (`index.html`) : tableau d'avancement en liste par espèce sous 570 px de large (règle locale `#tab`), plus rien de coupé. À 1280 px, rien n'a changé.
- Contrôles (`outils/fin3.sh`, environ 20 min) : test_sims 4 pages, 0 problème ; verif 1 696 valeurs, 0 écart ; clics 70 sur 70 ; geo 0 ; balai 360, 390, 538, studio : un seul reste, « pI 5,97 » effleuré à 390 px ; rythme inchangé ; ancien.py le-chatelier : seul le tableau change à 390 px (`verif/ancien-lc.txt`).
- Vignettes : refaites à part et comparées, identiques au pixel près, donc non touchées. Captures `v2/` refaites. Sources d'avant retouches : `src-v2/`.

## Corrections après le contrôle final du 29/12 (`REMARQUES-verif.md`, 5 points faits)
- ph-metre (refus) : avec un seul tampon, étiquette, point et droite pointillée du graphe suivent l'afficheur (`lire()`) ; droite passant par le point enregistré, légende « pente supposée », note « Un seul tampon… ». Hors démo seulement : entre 6,25 et 11,05 s, la démo garde la droite d'usine (canevas de la démo identique au pixel près).
- ph-metre (petits) : « pH 8,34 » dans l'étiquette quand elle toucherait le nom de l'axe ; « +148,6 » écarté du titre ; au moins un H⁺ dehors (NH₃).
- stoechiometrie-labo : en relisant une étape, réponses et barres reviennent à leur instant ; tas borné (102 px sur un filtre de 124).
- le-chatelier : sous 40 mL, le bouton devient « Comprimer à 20 mL (minimum) ».
- Contrôles (`outils/fin4.sh`, environ 16 min) : `untampon.py` (nouveau) 560 contrôles, 0 écart, et il signale bien l'ancienne version ; `demo_id.py` (nouveau) démos des trois pages identiques image par image à 360, 390, 538 px et studio (donc rythme et vignettes inchangés) ; verif 1 696 valeurs, 0 écart ; clics 76 sur 76 ; balai 360, 390, 538, studio : 0 défaut ; test_sims 4 pages, 0 problème.
- Captures `v2/` des trois pages refaites, planche `v2/refus.png` (`outils/refus.py`). Sources d'avant : `src-v3/`.
- Vu, non demandé, non touché : à 390 px avec NH₄Cl, l'étiquette « −20,0 » du graphe est posée sur le pointillé de lecture (lisible).

## Reste
- nouveau contrôle de ph-metre et publication (chef)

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
