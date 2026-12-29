# Simulations SFA : état au 29/12/2026, 20 h 20 (vague 7 terminée)

**Consigne d'Enzo (29/12, 15 h 22) : « après ça arrête-toi ».** Tout est en ligne ; ne rien enchaîner sans nouvelle demande de sa part.

## 1. Où on en est
- **230 simulations refaites au total, toutes en ligne** (dernier commit de `simulation-test` : 2bbc1f0). Les 114 « à refaire » de l'université (audit du 11/12) sont finies : physique 6, chimie 45, anciennes pages de chimie 17, maths 26, statistique 11, biologie 9.
- Mises en ligne du 29/12 (37) : anciennes pages de chimie (17), statistique (11), biologie (9). Détail, réglages d'ouverture changés et vidéos à refaire : fin de `A-FAIRE-SIMULATIONS.md` dans le dépôt.
- Méthode, par lot : version 1, puis directeur artistique + spectateur + relecteur scientifique, version 2, vérificateur final, corrections, relecture du chef sur captures, test du cours entier, publication.

## 2. S'il faut continuer (seulement si Enzo le demande)
- Les 253 simulations « à améliorer » de l'université, ou le lycée : 29 « à refaire » en chimie, biologie et maths.
- Leçon du 29/12 : 12 pages sur 37 ont été refusées au contrôle final, le plus souvent pour la même raison : après un clic pendant la démo ou un réglage inhabituel, le titre, l'image, les cases et la note ne disaient plus la même chose. Faire tourner un contrôle de cohérence dès la version 1 (modèles : `SA/outils/coherence.py`, `OD/outils/coherence.py` ; `OB/outils/tourne.py` pour les molécules qu'on tourne).

## 3. Où sont les fichiers
- Machine de travail : `/home/claude/vague7/<lot>/` (sources, outils, captures, `ETAT.md` par lot), dossiers `/home/claude/sim-v7-<lot>`, briefs dans `/home/claude/briefs/`.
- GitHub : branche `sauvegarde-v7` (sources, outils, police Mulish des tests). Ne jamais la fusionner dans `main`. Les branches `v7-unif-…` ne servent plus ; leur suppression par `git push --delete` échouait.
- Publier : dans le dossier du lot, `git fetch`, `git rebase origin/main`, `node kit/build_sim_lists.js`, `node kit/build_search_index.js`, `python3 kit/test_sims.py <cours entier>`, `A-FAIRE-SIMULATIONS.md`, un commit en français, `git push origin HEAD:main`, vérifier le déploiement avec `gh api …/actions/runs`. Jamais sans le vérificateur.
- Briefs aussi dans le projet SFA : `claude/brief-simulations-universite-vague7.md`, `claude/brief-simulations-maths-vague7.md`, `claude/brief-simulations-anciennes-pages-vague7.md`, `claude/brief-simulations-stat-bio-vague7.md`.

## 4. En attente d'Enzo
- `deux-cubes-immerges` (physique BA1) affiche « Exercice 4 » : examen, TP ou exercice à lui ? Si examen ou TP : à réécrire (règle 3).
- Ensuite : les « à améliorer » de l'université, ou le lycée ?
- x ou ξ pour l'avancement et ΔH au lycée ; notions de Première dans le cours de Seconde ; noms des chapitres de maths c12 et c13 ; titre de p6-c08-spectre-em.

## 5. Petits défauts connus, à corriger un jour
- Onze autres anciennes pages de chimie ont sans doute la barre « Réglages » blanche en studio (non vérifié).
- Ancien outil de `diagramme-phases` : la courbe solide-gaz de l'eau arrive presque à plat au point triple (la scène du haut montre la bonne forme).
- « Défi » (règle 7) : `universite/chimie/sims-L15.js` ; chimie Première (flamme, delta-en, octet, vsepr, effervescent, horloge-iode, quotient, haber, nomenclature) et Seconde (airbag, sims-08, 09, 10).
- Chimie Première : `theo-07.js` l. 114 (pic chaud plus haut que le froid), `exos-08.js` l. 41 contre `exos-09.js` l. 55.
- BA1 : `theo-07.js` à 420 px (deux textes coupés) ; image d'en-tête du QCM du chapitre 8 (titre sur la formule).
