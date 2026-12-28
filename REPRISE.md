# Simulations SFA : reprendre ici (état du 28/12/2026, 23 h, en pause à la demande d'Enzo)

Lire ce fichier suffit pour repartir : ne pas tout rechercher. Aucun agent ne tourne. Attendre qu'Enzo dise de reprendre.

## 1. Où on en est
- Priorité d'Enzo (25/12) : l'université (BA1), simulations classées « à refaire » par l'audit du 11/12. Ordre : physique, chimie, maths, statistique, biologie.
- Total refait : 193. Physique BA1 (6), chimie BA1 cours (45) et maths BA1 (26) : terminées. Il reste 37 simulations : 17 anciennes pages de chimie, 11 en statistique, 9 en biologie. Détail : fin de `A-FAIRE-SIMULATIONS.md`.

| Lot | Contenu | État au 28/12, 23 h | Première chose à faire |
|---|---|---|---|
| OC | configuration-electronique, tendances-periodiques, nomenclature-organique, isomerie-constitution | v2 finie ; spectateur 4/4 « prêt », science juste | configuration l. 381-382 : majuscules (« Il a », « Les électrons ») ; tendances : titre et schéma du bas en même temps ; directeur artistique sur `OC/v2`, puis vérificateur, publier |
| OA | ph-metre, predominance-pi, stoechiometrie-labo, le-chatelier | v2 finie (captures `OA/v2`), pas encore relue | 3 relectures v2, puis vérificateur, publier |
| OD | cinetique, thermochimie, proprietes-colligatives, diagramme-phases | v1 finie (captures `OD/v1`), pas encore relue | 3 relectures v1, puis v2 |
| OB | aromaticite, effets-electroniques, conformations, substitution-elimination, carbonyles-derives | v1 relue ; v2 arrêtée en cours de route (7 fichiers de `OB/src` modifiés le 28/12 entre 22 h 01 et 22 h 16 ; v1 figée dans `OB/src-v1`) | reprendre l'agent avec `OB/REMARQUES-v1.md` (18 points) : vérifier ce qui est fait, finir, captures `OB/v2` |
| SA, SB | statistique : SA = sims-01, 02, 03 (5) ; SB = sims-04, 05, 08, 09, 10 (6) | dossiers prêts, à lancer | brief `vague7-unif.md` + `vague7-stat-bio.md` |
| BA, BB | biologie : BA = sims-01, 02, 05, 07 (5) ; BB = sims-08, 09 (4) | dossiers prêts, à lancer | idem |

- Anciennes pages : scène animée neuve en tête (`chimie/<id>/scene.js`), outils gardés dessous ; méthode dans `claude/brief-simulations-anciennes-pages-vague7.md`.
- Ensuite : les 253 « à améliorer » de l'université, ou le lycée (29 chimie, bio, maths) : question posée à Enzo, sans réponse. Sans réponse : continuer l'université.

## 2. Où sont les fichiers
- Machine de travail : dossiers `/home/claude/sim-v7-<lot>` (branches `v7-unif-<lot>`), sources, outils et captures dans `/home/claude/vague7/<lot>/`, avec un `ETAT.md` par lot (commandes exactes, pièges). Briefs dans `/home/claude/briefs/` : `vague7-unif.md`, `vague7-maths.md`, `vague7-anciennes.md`, `vague7-stat-bio.md`, et `scene-pose.py` (copies dans `sauvegarde-v7/briefs`).
- Dans le projet SFA : ce fichier, `claude/brief-simulations-universite-vague7.md`, `claude/brief-simulations-maths-vague7.md`, `claude/brief-simulations-anciennes-pages-vague7.md`.
- Sur GitHub : branches `v7-unif-…` et `sauvegarde-v7` (sources, outils, police Mulish, `v.py`, `vign.py`). Ne jamais fusionner `sauvegarde-v7` dans `main`. Les branches `v7-unif-CD` à `v7-unif-MD` ne servent plus (tout est en ligne) ; la suppression par `git push --delete` échouait : à refaire ou à signaler à Enzo.
- Machine neuve : `git worktree add ../sim-v7-<lot> -b v7-unif-<lot> origin/main`, puis `git apply sauvegarde-v7/<lot>/pages.patch`, copier `sauvegarde-v7/<lot>/` vers `/home/claude/vague7/<lot>/`, et `outils-communs/mulish` vers `/tmp/mulish` (sinon les largeurs de texte mesurées sont fausses sans message).

## 3. Agents à reprendre (SendMessage avec l'identifiant ; sinon nouvel agent + ETAT.md + brief)
- Développeurs : OA `a859aa52a5a171d84`, OB `a374d318030c38d6d`, OC `af450eab3211a3f40`, OD `a3e96d12a2f61a3e0`. Relecteurs : directeur artistique `aea8eae100ae67014`, spectateur `afde4603b23f6e5a5`, science `a56d08a5f62704790`. Après un redémarrage, certains ne se reprennent plus : nouvel agent + ETAT.md.
- Si la plateforme refuse les agents en arrière-plan (« no background agent can be started right now »), les lancer directement (`run_in_background: false`), plusieurs dans le même message.
- Au plus 5 ou 6 agents à la fois (2 processeurs). Ports : SA 8785, SB 8786, BA 8787, BB 8788, OA 8791, OB 8792, OC 8793, OD 8794.

## 4. Publier un lot (le chef seul)
1. Dans le dossier du lot : `git add -A && git commit -m WIP`, `git fetch`, `git rebase origin/main`, `git reset --soft origin/main`.
2. Vignettes au moment clé, captures faites APRÈS la dernière correction.
3. `node kit/build_sim_lists.js`, `node kit/build_search_index.js`, `node --check`, `python3 kit/test_sims.py universite/<cours>` (anciennes pages : `test_sims.py chimie`, 22 pages ; cours entier, une seule fois : 4 min machine libre, 15 min machine chargée).
4. Compléter `A-FAIRE-SIMULATIONS.md` (en ligne, vidéos à refaire, valeurs changées), un seul commit en français, `git push origin HEAD:main`, vérifier le déploiement avec `gh api …/actions/runs`, prévenir Enzo avec les liens.
- Ne pas publier un lot qui n'est pas passé devant le vérificateur.

## 5. En attente d'Enzo
- `deux-cubes-immerges` (physique BA1) affiche « Exercice 4 » : examen, TP ou exercice à lui ? Si examen ou TP : à réécrire (règle 3).
- Après les « à refaire » : les 253 « à améliorer » de l'université, ou le lycée ?
- x ou ξ pour l'avancement et ΔH au lycée ; notions de Première dans le cours de Seconde ; noms des chapitres de maths c12 et c13 ; titre de p6-c08-spectre-em.

## 6. Hors lot, à corriger un jour
- « Défi » (règle 7) : `universite/chimie/sims-L15.js` ; chimie Première (flamme, delta-en, octet, vsepr, effervescent, horloge-iode, quotient, haber, nomenclature) et Seconde (airbag, sims-08, 09, 10).
- Chimie Première : `theo-07.js` l. 114 (pic chaud plus haut que le froid), `exos-08.js` l. 41 contre `exos-09.js` l. 55.
- BA1 : `theo-07.js` à 420 px (deux textes coupés) ; image d'en-tête du QCM du chapitre 8 (titre sur la formule).
