# Complément « anciennes pages de chimie » (vague 7, 28/12/2026) · à lire après `vague7-unif.md`

Les pages `chimie/<id>/` sont autonomes (un seul fichier `index.html`, avec leurs propres outils). Raison de l'audit partout : « formulaire, texte, traits fins : rien ne bouge, aucune scène ».
**On ne jette rien** : la page garde son adresse, son titre, ses outils, ses cartes « Ce qu'il faut retenir » et « Pièges ». On ajoute en tête une **vraie simulation animée**, neuve, au niveau des
simulations de la vague 7. Les anciens outils restent dessous (ils servent à s'exercer).

## Comment
1. Écrire `chimie/<id>/scene.js` : une seule déclaration `SFA.sim({id:"<id>", ch:"x", titre:"<titre de la page>", resume:"", but:"…", build:function(k,S){…}})`, **sans** `aRetenir` ni `piege` (la page les a déjà),
   dans une fonction immédiate, avec les aides copiées dedans (aucune variable globale). Même API et mêmes conventions que les cours à moteur (canevas de 610 px, démo en boucle ≤ 32 s, clair et studio).
2. Poser la scène, une fois : depuis la racine du worktree, `python3 /home/claude/briefs/scene-pose.py <id> "<titre de la partie outils>"` (ex. « Exerce-toi : 13 molécules à classer »).
   Le script ajoute la feuille `sfa-sec.css`, la section `#scene`, le titre et les scripts. Le mécanisme est `chimie/_scene.js` (ne pas le modifier).
3. Sources dans `/home/claude/vague7/<lot>/src/<id>.js` + aides communes, assemblées par un `build.py` vers `chimie/<id>/scene.js`.
4. Vérifier que les anciens outils marchent encore comme avant (la feuille ajoutée peut toucher `.btn`, `.seg`, `.note`, `label`, `select` : compare avant/après à 1280 et 390 px) ; corriger seulement par une règle locale
   dans la page. Une petite retouche des outils est permise si elle est évidente (texte coupé, contraste), jamais leur contenu, sauf erreur scientifique : la signaler.
5. Vignette `chimie/thumbs/<id>.jpg` (même format que l'actuelle), prise au moment clé de la scène.

## Éviter les doublons
Le cours BA1 a déjà des simulations refaites sur ces sujets (`universite/chimie/sims-*.js`). Ouvre celles du même thème et montre **autre chose** : la vue d'ensemble, le geste de labo ou l'idée que la page exerce.
Tu peux copier les aides (molécules 3D, verrerie, graphes) des lots de la vague 7 : `/home/claude/vague7/<lot>/src/` (CF : verrerie et graphes ; CG et CH : molécules 3D ball-and-stick, flèches courbes ; CB : liaisons, VSEPR).

## Contrôles
Comme dans `vague7-unif.md`, plus : page entière à 1280, 390 et 360 px (scène + outils), plein écran, studio (seule la scène doit s'y voir), `python3 kit/test_sims.py chimie --only <ids>`.
Captures : `v1/<id>-538.png` aux instants clés, `-studio`, `-390`, `-360`, `-page-1280.png` et `-page-390.png` (page entière), planche du lot.
Pas de « Défi » en chimie ; pas de score. Les quiz existants des anciennes pages restent tels quels.

## Pièges trouvés par le lot OA (28/12)
- `id="scene"` : vérifie que l'ancienne page n'a pas déjà cet identifiant (c'était le cas de `le-chatelier`) ; sinon renomme l'ancien.
- Boutons à choix : certaines anciennes pages effacent l'état « sélectionné » de tous les `.seg button` au chargement : voir `propre()` dans `/home/claude/vague7/OA/src/com.js`.
- Ancien style `.vis` : il déformait la barre du studio (`le-chatelier`) ; la feuille ajoutée changeait l'interligne et les notes de l'ancien outil : corrigé par une règle locale.
