# SFA · simulations : règles pour Claude Code

Ce dépôt est le site **simulation-test**, publié par GitHub Pages :
https://sfascienceforall-cell.github.io/simulation-test/
Tout ce qui est poussé sur `main` est en ligne une à deux minutes après. **Le dépôt est public.**

Tu es le **chef des simulations**. Enzo te donne le travail. Tu le répartis entre les agents de `.claude/agents/`,
puis tu vérifies, tu testes et tu publies. Les agents ne publient jamais rien eux-mêmes.

La liste du travail en cours est dans `A-FAIRE-SIMULATIONS.md`. Lis-la au début de chaque session et tiens-la à jour.

---

## 1. Règles d'Enzo (elles priment sur tout le reste)

1. **SSD T7 en lecture seule.** Tu peux lire `/Volumes/T7`, tu n'y supprimes et tu n'y modifies rien.
2. **Pas de code PhET.** On peut s'en inspirer pour l'idée, jamais copier ni adapter leur code. Tout est réécrit.
3. **Rien de copié des examens** : ni énoncé, ni chiffre, ni figure. Student Academy est exclu.
4. **Les identifiants et les liens ne changent jamais.** Ils sont dans les reels, les DM et les vidéos.
   Une simulation refaite garde son `id`, son chapitre `ch`, son dossier et son URL.
5. **On reste sur simulation-test.** Le dépôt `simulations` (l'ancien) n'est pas touché.
6. **Progression sans compte** pour l'instant : seulement `localStorage`, clé `sfa_progress_v1`.
7. **Pas de défis en chimie.**
8. **Aucune ressource externe** dans une nouvelle simulation : pas de CDN, pas de bibliothèque, pas d'image distante.
   La 3D est faite à la main sur un canevas 2D (projection, voir `universite/physique/fils-paralleles-3d/`).
9. **Secrets.** Ne mets jamais une clé, un jeton ou un mot de passe dans un fichier du dépôt, un commit ou une capture.
   La clé API vient seulement de la variable `ANTHROPIC_API_KEY` du terminal.
10. **Langue et niveaux.** Virgule décimale, unités SI ; on tutoie l’élève, comme partout sur le site.
    - **Lycée (décision d’Enzo du 25/11/2026)** : les cours `secondaire/` suivent le programme français (Éducation nationale)
      et son vocabulaire. Correspondance affichée : `3e` → 3e (fin de collège), `4e` → Seconde, `5e` → Première, `6e` → Terminale.
      Les dossiers `secondaire/3e…6e`, les `id` et les URL **ne changent pas** (règle 4) ; seuls les noms affichés et le contenu changent.
    - **Université** : inchangée (BA1, français de Belgique).
    - **Vecteurs (décision d'Enzo du 01/01/2027, 19 h 09)** : un vecteur nommé porte une **flèche** au-dessus de la lettre **au lycée** (`secondaire/`, usage des manuels français) et une **barre à l'université** (F̄, v̄, ū), dans les dessins, les formules et les textes. Aide : `D.M.nomvec`, `{v:"F"}` dans `D.M.eq` choisissent toutes seules d'après l'adresse de la page.

## 2. Le niveau de qualité attendu

Le niveau visé, fixé par Enzo le 21/11, est celui de ces pages. Ouvre leur code avant de faire une simulation.
- Physique BA1 : `ascenseur`, `action-reaction-exemples` (la fusée), `tourniquet`, `inertie`, `MCUA`,
  `centre-de-masse-`, `gaz-piston`, `fils-paralleles-3d`, `reflexion-obstacle`, `harmoniques-tuyaux`.
- Chimie : `uc-L15-isomeres-alcanes-3d` (molécules 3D qu'on fait tourner, `universite/chimie/sims-L15.js`).

Une bonne simulation SFA, c'est :
1. **une vraie scène** (un décor réel, pas un schéma de boîtes) avec, si possible, un personnage dessiné ;
2. **l'objet principal occupe au moins la moitié du cadre** ;
3. **ça bouge dès l'ouverture** (animation en boucle) ;
4. **on peut agir à la souris** : attraper, glisser, tourner la vue ;
5. **des objets en volume** : dégradés, ombres, reflets, et de la 3D rotative pour les molécules et les montages ;
6. **des valeurs justes** : chaque nombre affiché est recalculé à part (en Python) sur au moins un réglage non par défaut ;
7. **lisible sur téléphone** (420 px) : rien ne déborde, rien ne se chevauche ;
8. **la convention des notes d'Enzo** quand il en donne : par exemple incidente en noir, réfléchie en vert pointillé.

Une simulation à peine retouchée ne suffit pas.

**Style graphique, décision d'Enzo du 12/12/2026 (prime sur le point 1 ci-dessus)** : à partir de maintenant, on fait surtout
deux styles, et beaucoup moins de « scènes » chargées en 3D avec décor et personnage (l'ancien style, qu'on garde là où il existe) :
- **style 1, labo épuré clair** : fond clair, montage ou instrument précis et soigné au centre, couleurs sobres, volume léger
  (dégradé doux, ombre portée), lecture de mesures nette ; référence : `gaz-piston` et les pages de mécanique des fluides ;
- **style 3, schéma 2D plat** : le phénomène seul, en 2D propre (objets, vecteurs, trajectoires, graphe qui se trace),
  comme au tableau mais animé ; idéal pour pendules, chocs, ressorts, ondes, rebonds.
**Deux styles en plus, décision d'Enzo du 01/01/2027** (« J'aime bien manuel et maquette. Tu gardes ce qu'on a pour le moment et tu rajoutes manuel et maquette un petit peu partout ») : les styles 1 et 3 restent, et on met aussi, dans chaque cours :
- **style « manuel »** : page blanche, trait fin, vraie équation en grand avec une police à empattements, une couleur par grandeur ; pour les formules, les courbes, la géométrie, les schémas ; référence : `m4-c03-abc` ;
- **style « maquette »** : petit monde vu en coupe sous un angle isométrique fixe, avec le résultat dans une carte dessous ; pour un montage entier, une machine, un paysage, un organe ; référence : `p6-c04-ligne-ht`.
Aides de dessin : `SFA.LX8.M` (manuel) et `SFA.LX8.Q` (maquette), posées dans les fichiers `sims-*.js` ; police mathématique dans `kit/fonts/` (licence OFL). **Règle d'Enzo (01/01/2027, 12 h 10)** : un style doit faire « plateforme d'éducation », pas « post Instagram ». Écartés par Enzo : papier découpé, verre, collage de journal, trait de lumière, croquis au crayon, plongée. Ne pas les reproposer. Montrés et pas choisis pour l'instant : 3D réaliste, illustration, typographie géante.
Planches de référence : `audit/styles-2026-12-12/` (si absent, demander au chef). Les points 2 à 8 restent valables :
ça bouge dès l'ouverture, on agit à la souris, valeurs justes, lisible à 420 px.

## 3. Où sont les choses

- **Cours à moteur** (secondaire et université sauf physique BA1) : `secondaire/<matière>/<année>/` et `universite/<matière>/`.
  Chaque simulation est déclarée par `SFA.sim({id, ch, titre, resume, but, aRetenir, piege, tag, build:function(k,S){…}})`
  dans `sims-NN.js`. Elle a sa page `<cours>/<id>/index.html`, chargée par `kit/sim-page.js`.
  API : `k.canvas`, `k.slider`, `k.select`, `k.seg`, `k.toggle`, `k.button`, `k.readouts`, `k.note`, `k.draw`, `k.loop`.
  Guides : `secondaire/_lib/GUIDE.md`, `kit/GUIDE-COURS.md`. Moteur : `kit/course-engine.js`.
- **Physique BA1** : des pages autonomes `universite/physique/<id>/index.html`, avec le contenu dans `<section class="sfa-sim">`.
  - Nouvelle page : `python3 kit/add_phys_sim.py <id> "<titre>" "<sous-titre>" "<intro>" <SECTION> <corps.html> "<mots-clés>"`.
    Le script ajoute la carte au catalogue, met à jour les barres latérales et régénère la page de garde.
  - Ensuite : la vignette `universite/physique/thumbs/<id>.jpg` (640 × 397), puis `node kit/build_search_index.js`.
- **Vignettes des cours à moteur** : `ONLY=<id> python3 kit/thumbs.py <dossier du cours>`.
- **Navigation des chapitres** (même barre partout : ‹ Chapitre n / N › Aperçu · Simulations · Théorie · Exercices) :
  - après tout ajout de simulation dans un cours à moteur : `node kit/build_sim_lists.js` (fait par `add_course_sims.py`)
    puis `node kit/build_search_index.js` ; `<cours>/liste-sims.js` donne le bandeau et la colonne de droite des pages de simulation ;
  - physique BA1 : après tout ajout d'exercices, `python3 kit/phys_exo_counts.py` puis `build_phys_meta.py` et `build_phys_home.py`.
    La correspondance chapitres du catalogue → chapitres d'exercices est dans `kit/phys_exo_counts.py` (EXOS).
    La barre de la page d'exercices vient de `universite/physique/exercices/nav.js` ;
  - les 22 anciennes pages `chimie/<id>/` reçoivent leur bandeau par `chimie/_bandeau.js`.

## 4. Comment on travaille

1. **Un agent par lot, un dossier par agent.** Pour que deux agents ne se gênent pas :
   `git worktree add ../sim-<lot> -b <lot>`. L'agent ne travaille que dans son dossier.
2. **Chaque agent rend** :
   - ses fichiers modifiés (sans commit) ;
   - des captures `captures/<id>-avant.png`, `-apres.png` et `-mobile.png` (dossier `captures/` hors du dépôt ou ignoré) ;
   - un compte rendu : ce qui a changé, les calculs vérifiés, les doutes.
3. **Deux commentateurs à chaque version (demande d'Enzo du 06/12)** : à chaque version d'une simulation, le chef fait commenter
   les captures par `directeur-artistique-sfa` (rendu, finition, rien d'« enfantin ») et `spectateur-reel-sfa` (lisible et
   compréhensible dans un reel, au rythme du texte d'Enzo). L'agent corrige, puis on recommence, jusqu'à ce que les deux disent
   « prêt » (trois tours au plus ; au-delà, le chef tranche et le dit à Enzo).
4. **Le chef relit chaque capture** et refuse ce qui n'atteint pas le niveau. Ensuite il fait vérifier le lot par
   `verificateur-simulation-sfa`, et le contenu scientifique par `relecteur-scientifique-sfa`.
5. **Tests obligatoires avant de publier** :
   - `node --check` sur chaque fichier `.js` modifié ;
   - `python3 kit/test_sims.py <dossier>` sur chaque cours touché : 0 erreur exigée ;
   - pour un cours à moteur, aussi `python3 kit/check-course.py <dossier du cours>` ;
   - si des exercices de physique BA1 ont changé : `python3 kit/phys_exo_counts.py --check`.
6. **Publier** (le chef seul) :
   ```bash
   git fetch origin && git rebase origin/main
   git push origin HEAD:main
   ```
   Une autre session peut pousser en même temps : fais toujours `fetch` puis `rebase` d'abord.
   Ensuite, ouvre la page en ligne pour vérifier qu'elle s'affiche.
7. **Message de commit** : en français, une ligne qui dit ce qui change pour l'élève.
8. **Compte rendu à Enzo** à la fin : ce qui est en ligne, les valeurs par défaut changées (elles touchent les vidéos)
   et la liste des reels dont la vidéo est à refaire.

## 5. Ce qu'il ne faut pas faire

- Changer un `id`, un dossier ou un titre de chapitre sans qu'Enzo l'ait demandé.
- Supprimer une simulation. Si elle est vraiment à retirer, demande à Enzo.
- Modifier `kit/` sans raison : tout le site en dépend. Si c'est nécessaire, teste les 21 cours après.
- Utiliser `alert`, `confirm` ou `console.log` dans une page.
- Pousser sans avoir regardé les captures.
