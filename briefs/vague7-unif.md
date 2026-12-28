# Brief commun · refonte de l'université (BA1), vague 7 (25/12/2026)

Priorité donnée par Enzo le 25/12 à 22 h 15 : « target vraiment la partie unif ». Tu refais un lot de simulations de BA1 classées
« à refaire » par l'audit du 11/12 (`audit/qualite-2026-12-11/universite-*.md`, colonne « Raison »). Le chef te donne ton lot, ton
dossier (worktree) et ton port. Tu ne travailles que dans ton dossier ; tu ne commites rien, tu ne pousses rien.

## À lire d'abord
- `CLAUDE.md` du dépôt, en entier (règles d'Enzo, §2 style du 12/12, §3 où sont les choses, §4 méthode).
- Les planches de style : `audit/styles-2026-12-12/1-labo-epure.png` et `3-schema-2d.png`.
- Le niveau attendu, déjà validé : physique BA1 `gaz-piston`, `harmoniques-tuyaux`, `reflexion-obstacle`, `ph-torricelli-trois-trous`,
  `fils-paralleles-3d` ; maths `um-c11-monty-hall` (`universite/maths/sims-11.js`) ; chimie `uc-L15-isomeres-alcanes-3d`
  (`universite/chimie/sims-L15.js`) et, pour les montages de labo, `secondaire/chimie/6e/sims-07.js`, `sims-08.js`, `sims-09.js`.
- Cours à moteur : `secondaire/_lib/GUIDE.md`, `kit/GUIDE-COURS.md`. Physique BA1 : pages autonomes (`<section class="sfa-sim">`).

## Public et niveau
Étudiants de BA1 en Belgique : **français de Belgique, notations du cours de BA1** (la règle 10 sur le programme français ne vaut que
pour le lycée). On tutoie. Virgule décimale, unités SI. Ce sont des étudiants d'université : précis, sobre, rien d'enfantin.
On garde la notion et le niveau de la simulation actuelle ; on refait le rendu et ce qu'on y voit.

## Ce qu'on attend de chaque simulation
1. **Style 1** (labo épuré clair) dès qu'il y a un instrument, un montage, un objet réel ; **style 3** (schéma 2D plat animé) pour
   l'abstrait, les graphes, les vecteurs, les particules. Une molécule, un cristal, une orbitale : en 3D qu'on fait tourner.
2. **Un graphe seul ne suffit jamais** : la courbe se trace pendant que l'objet ou le phénomène bouge à côté, et les deux se répondent.
   En maths, montrer l'idée en mouvement (la sécante qui devient tangente, l'aire qui se remplit, le vecteur qui tourne).
3. **Chiffre-clé en grand** dans le canevas (carte en haut), jamais en avance sur l'image, jamais révélé avant que la démo l'ait montré.
4. **Démo automatique en boucle dès l'ouverture** (moment clé avant 15-18 s, action avant 0,4 s), arrêtée par toute action de l'élève,
   avec un bouton « Relancer la démo » qui marche depuis n'importe quel réglage. On agit à la souris dans le canevas.
5. L'objet principal occupe au moins la moitié du cadre. Canevas ≤ 620 px de haut sur téléphone.
6. Textes du canevas ≥ 11 px partout ; ≥ 14 px pour tout ce qu'Enzo nommera (le canevas fait 472 px dans la fenêtre de 538).
7. Pas de « Défi », de score ni d'étoiles en chimie (règle 7).
8. `id`, `ch`, dossier et URL inchangés (règle 4). Pas d'`alert`, `confirm`, `console.log`, aucune ressource externe, rien de PhET.
9. Mode studio (`?studio`) lisible : `k.canvas(h, {studio:true})` ou `S.studioDark(c)` ; les couleurs déjà claires se dessinent dans
   `D.raw` (sinon elles sont traduites deux fois et deviennent illisibles).

## Les défauts trouvés à la vague 6 : à éviter dès ta version 1
- étiquettes ou objets hors du cadre à **1280 px**, à 420 px, ou **aux bornes des curseurs** (regarde les deux bornes de chaque curseur
  et chaque option de chaque liste, pas seulement les réglages par défaut) ;
- étiquettes dessinées sous les points et les courbes : les dessiner en dernier, avec un liseré blanc ;
- échelle d'un graphe qui change pendant qu'on glisse dessus : la figer pendant le geste ;
- deux nombres qui se contredisent sur une image figée (arrondis en cascade, en-tête en avance, pivot arrondi autrement) ;
- « 10,0·10⁻³ », « τ = < 0,1 % », « le aluminium », « n_f » écrit en brut (écrire `n<sub>f</sub>`) ;
- objets qui se traversent, molécules coupées par le bord, trait de rappel qui passe sur un autre atome ;
- textes trop affirmatifs (« aucune molécule connue », « ne réagit pas », « disparaît ») ;
- un script de vérification qui recopie les formules ou les arrondis de la page ne voit rien : recalcule à partir des lois,
  avec un code indépendant, sur au moins deux réglages non par défaut.

## Contrôles avant de rendre (chaque version)
- `node --check` ; cours à moteur : `python3 kit/test_sims.py <dossier du cours> --only <id>` puis sur tout le cours,
  `python3 kit/check-course.py <dossier du cours>` ; physique BA1 : `python3 kit/test_sims.py universite/physique --only <id>` ;
- 45 s par page à 420, 538 et 1280 px avec clics et glissés : 0 `pageerror` ;
- vignettes : cours à moteur `ONLY=<id> python3 kit/thumbs.py <dossier>` ; physique BA1 `universite/physique/thumbs/<id>.jpg` (640 × 397) ;
- captures, avec la vraie police du site (Mulish) :
  `python3 /home/claude/briefs/capture_lot_mulish.py <ton dossier> <dossier du cours> /home/claude/vague7/<lot>/v<N> <id…>`,
  que tu regardes toi-même avant de rendre.
- La machine n'a que 2 processeurs, partagés avec d'autres agents : un seul navigateur à la fois.
- **Ne lance pas `test_sims.py` ni `check-course.py` sur tout le cours de chimie** (162 pages, il bloque la machine) : seulement tes simulations avec
  `--only`, et les autres simulations des fichiers que tu as modifiés. Le chef fait le test complet une seule fois, avant publication.

## Méthode
Ta version 1 passe devant les deux commentateurs (directeur artistique, spectateur de reel) et le relecteur scientifique en même temps ;
tu corriges tout en une fois, jusqu'à « prêt » (3 tours au plus), puis le vérificateur. Compte rendu court à chaque version : ce qui a
changé par simulation, valeurs vérifiées, valeurs par défaut qui changent (elles touchent les vidéos), doutes.

## Leçons des lots CA à CD (26/12) : à respecter dès ta version 1
- **La réponse en grand** : le gros titre répond à la question posée (« H₂O : polaire, μ = 1,85 D », « 630 fois plus de H₃O⁺ »), et l'image finale
  ne se contredit jamais (si le solide est déposé, on écrit Q = K_s, pas l'ancien Q ; plus de réactif : plus d'équilibre).
- **Rythme** : question 1,6 s au plus, le phénomène démarre avant 3 s, réponse avant 12 s, 2 s au moins par ligne de calcul ; pas de temps mort.
- **Exposants et indices** : vrais chiffres de Mulish surélevés ou abaissés, dessinés, pas les caractères Unicode (¹⁰ et ⁻³ viennent de deux polices).
- **Loupe** : elle dit ce qu'elle montre (« 100 molécules suivies ») ; chaque entité a sa place (2 px d'écart), aucune coupée par le bord ; légende qui
  suit les espèces présentes ; le trait de rappel ne passe jamais sur un texte.
- **Molécules** : liaisons dessinées, bonne géométrie, une liaison rompue se voit (les morceaux s'écartent), H toujours visibles s'ils réagissent.
- **Écarts et pourcentages** calculés sur les valeurs non arrondies, avec assez de chiffres à l'écran pour qu'on les retrouve.
- **Téléphones étroits** : à 390 et 360 px aussi, rien ne passe sous un bouton ni hors du cadre.
- Compare avec l'ancienne version : ce qu'elle montrait d'utile ne doit pas disparaître (dis-le dans ton compte rendu si tu l'enlèves).
- Captures : ajoute le studio et la seconde moitié de la démo, APRÈS ta dernière modification. Garde tes sources dans `/home/claude/vague7/<lot>/src/`.
- Outils réutilisables (à copier dans ton dossier, pas à modifier sur place) : `/home/claude/vague7/CD/outils/`, `/home/claude/vague7/CA/outils/`.
- **Téléphones étroits = premier motif de refus au contrôle final (26/12 : 12 pages refusées sur 27)**. Avant de rendre ta version 1 : balayage automatique à
  360, 375, 390, 393 et 420 px, sur TOUTES les options, les bornes et la démo entière, des textes hors du cadre ou recouverts par un texte ou un objet
  dessiné après. Version courte choisie d'après la largeur mesurée (`measureText`), pas un seuil fixe. Sous 330 px de canevas, on peut dessiner pour une
  largeur logique de 335 px et réduire l'ensemble (positions de la souris divisées par le même facteur). Balayage réutilisable : `scan.py` dans
  `/home/claude/vague7/CA/outils/` et `/home/claude/vague7/CC/outils/`.
- **Démos à vitesse réelle** : vérifie à 16,7 ms ET à 50 ms par image (des étapes sautaient) ; aucun message de moins de 1 s.
- **Clics** : teste chaque objet annoncé comme cliquable, un par un (une liaison sur deux ne répondait pas).
- Un serveur par agent, sur ton port ; n'arrête jamais un serveur que tu n'as pas lancé.
