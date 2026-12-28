# Brief commun · refonte de la chimie lycée, vague 6 (relance de la vague 5, 25/12/2026)

Tu refais un lot de 7 simulations de chimie du lycée classées « à refaire » par l'audit du 11/12
(`audit/qualite-2026-12-11/secondaire-chimie-*.md`, colonne « Raison »). Le chef te donne ton lot, ton dossier de travail
(worktree) et ton port. Tu ne travailles que dans ton dossier, tu ne commites rien, tu ne pousses rien.

## À lire d'abord
- `CLAUDE.md` du dépôt, en entier (règles d'Enzo ; **§2 style graphique du 12/12** ; §4 méthode).
- Les planches de style : `audit/styles-2026-12-12/1-labo-epure.png` et `3-schema-2d.png` (regarde-les).
- Une simulation de chimie déjà refaite et acceptée dans ce style, pour le niveau et les aides de dessin :
  `secondaire/chimie/6e/sims-07.js` (c6-c07-demi-equations) et `secondaire/chimie/6e/sims-09.js`.
- `secondaire/_lib/GUIDE.md` et `kit/GUIDE-COURS.md` (API : k.canvas, k.slider, k.seg, k.toggle, k.button, k.readouts, k.note, k.loop…).

## Ce qu'on attend de chaque simulation
1. **Style 1 (labo épuré clair)** pour tout ce qui a une verrerie, un instrument, une mesure : fond clair, montage précis et soigné
   au centre (bécher, burette, balance, creuset, colonne, spectrophotomètre…), couleurs sobres, volume léger (dégradé doux,
   ombre portée), lecture de mesure nette. **Style 3 (schéma 2D plat animé)** pour ce qui est microscopique ou abstrait
   (particules, liaisons, niveaux, avancement). Plus de grosses scènes 3D chargées ni de personnage obligatoire.
   Une molécule doit être en 3D qu'on fait tourner à la souris (comme `uc-L15-isomeres-alcanes-3d`).
2. **Le chiffre-clé en grand dans le canevas** (carte de résultat en haut, comme sur la planche 1), lisible à 538 px de large.
3. **Ça bouge dès l'ouverture** : une démo automatique en boucle qui montre le phénomène sans aucun clic ; toute action de l'élève
   l'arrête. On agit à la souris dans le canevas (verser, glisser, tourner) en plus des curseurs.
4. **L'objet principal occupe au moins la moitié du cadre.** Canevas ≤ 620 px de haut sur téléphone ; textes du canevas ≥ 11 px à 420 px.
5. **Rien de « défi », pas de score, pas d'étoiles, pas de « Défi » dans le tag** (règle 7 : pas de défis en chimie).
6. **Programme français** (lycée) et son vocabulaire : 3e, Seconde (dossier 4e), Première (5e), Terminale (6e).
   Ne fais pas entrer de notion d'une année supérieure. Si la simulation actuelle est hors programme, garde son contenu
   (décision d'Enzo du 12/12) et refais seulement le rendu.
7. **Valeurs justes** : recalcule en Python chaque nombre affiché, au moins sur un réglage non par défaut. Virgule décimale, unités SI.
8. **Mode studio** : la simulation doit rester belle en mode studio sombre (`?studio`) : utilise `k.canvas(h, {studio:true})`
   ou `S.studioDark(c)` comme dans sims-07.js de la Terminale.
9. Garde l'`id`, le `ch`, le dossier et l'URL (règle 4). Tu peux améliorer `titre`, `resume`, `but`, `aRetenir`, `piege` s'ils sont faux
   ou faibles. Pas de `alert`, `confirm`, `console.log`, aucune ressource externe.

## Contrôles avant de rendre (chaque version)
- `node --check` sur chaque fichier .js modifié ;
- `python3 kit/test_sims.py <dossier du cours> --only <id>` pour chacune (0 problème) et `python3 kit/check-course.py <dossier du cours>` ;
- chaque page tourne 45 s dans Playwright sans erreur JavaScript (écoute `pageerror` : des erreurs arrivent tard) ;
- vignettes : `ONLY=<id> python3 kit/thumbs.py <dossier du cours>` ;
- captures pour les commentateurs :
  `python3 /home/claude/briefs/capture_lot.py <ton dossier> <dossier du cours> /home/claude/vague6/<lot>/v<N> <id1> … <id7>`
  puis regarde toi-même `planche-lot.png` avant de rendre.

## Méthode
À chaque version, deux commentateurs (directeur artistique et spectateur de reel) commentent tes captures ; le chef te transmet
leurs remarques, tu corriges, et on recommence jusqu'à ce qu'ils disent « prêt » (3 tours au plus). Ensuite vérificateur et
relecteur scientifique. Rends à chaque fois un compte rendu court : ce qui a changé par simulation, valeurs vérifiées, valeurs par
défaut qui changent ce qu'on voit (elles touchent les vidéos), doutes.
