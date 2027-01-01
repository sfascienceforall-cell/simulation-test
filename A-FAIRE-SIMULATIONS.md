# Simulations SFA : travail en cours

Tenu à jour par le chef des simulations. Mets à jour ce fichier à chaque publication.
Le plus récent est en haut de chaque section.

## REPRENDRE ICI (28/12/2026, 23 h, en pause à la demande d'Enzo)

- **État détaillé** : document `claude/reprise-simulations-universite.md` du projet SFA (copie : `/home/claude/vague7/REPRISE.md`), et `ETAT.md` dans
  `/home/claude/vague7/<lot>/` pour chaque lot.
- **Priorité** : université, simulations « à refaire ». Physique BA1, chimie BA1 (cours) et maths BA1 terminées. Total refait : 193. Il en reste 37.
- **À finir** : 17 anciennes pages `chimie/<id>/`, une scène animée neuve en tête et leurs outils gardés dessous :
  OC (configuration-electronique, tendances-periodiques, nomenclature-organique, isomerie-constitution) : version 2 jugée prête par le spectateur et le relecteur, reste
  le directeur artistique, deux majuscules et le vérificateur ; OA (ph-metre, predominance-pi, stoechiometrie-labo, le-chatelier) : version 2 faite, à relire ;
  OB (aromaticite, effets-electroniques, conformations, substitution-elimination, carbonyles-derives) : version 2 commencée ;
  OD (cinetique, thermochimie, proprietes-colligatives, diagramme-phases) : version 1 faite, à relire. Puis statistique (11), biologie (9), pas commencées.
- **Code sauvegardé sur GitHub** : branches `v7-unif-…` ; sources et outils dans `sauvegarde-v7` (à ne jamais fusionner dans `main`).

## 1. Décisions d'Enzo en attente (ne rien changer avant sa réponse)

- **Maths (26/11)** : noms des nouveaux chapitres c12 « Fondements : ensembles, preuves, nombres réels » et c13 « Suites et séries » ; titre de `ma-integrale-impropre` (proposé : « Une surface infinie peut avoir une aire finie »).
- **Valeurs par défaut changées le 21/11.** Elles changent ce qu'on voit dans les reels :
  - rotor (`p5-c06-rotor`) : 32 tr/min au lieu de 25 ;
  - fibre optique (`p4-c09-fibre`) : indice de gaine 1,32 au lieu de 1,44 ;
  - comprimé effervescent (`c5-c07-effervescent`) : n = 8 par défaut au lieu de 1 ;
  - Monty Hall (`m6-c09-monty-hall`) : le bouton principal lance les parties automatiques.
- **Questions du 18/11, sans réponse :**
  - faut-il retirer les objectifs « 🎯 Défi » intégrés aux simulations du secondaire ?
  - faut-il afficher les réglages de la physique à côté du canevas, hors plein écran ?
- **Doutes des agents à trancher :**
  - `Onde-progressive` et `Fonction-d-onde-f-x-vt-` sont passées en unités SI : l'échelle du dessin a changé ;
  - `c5-c07-profil-catalyseur` : énergies des molécules exagérées ×8 pour qu'on voie des passages (c'est dit à l'écran) ;
  - `c6-c07-rouille` : avec Zn ou Mg, il reste 6 à 9 % de rouille, alors que le texte dit « le clou reste intact » ;
  - `p6-c09-carbone14` : activité de référence 13,6 désintégrations par minute et par gramme, à confirmer.

## 2. À faire

0octies. **Audit de qualité des 1254 simulations (11/12)** : fait, résultats dans `audit/qualite-2026-12-11/` (un fichier par cours)
   et dans le Sheet « Audit des simulations SFA (11/12/2026) ». 213 correctes, 703 à améliorer, 338 à refaire.
   Le plus faible : le lycée (bio, chimie, physique), les anciennes pages `chimie/<id>/`, chimie BA1 uc-c01…c10.
   **Refonte, vague 1 : EN LIGNE le 11/12** (3 tours de commentateurs, vérificateur, relecteur scientifique). 21 simulations en trois lots
   (`refonte-bio-term` : b6-c05-profil, b6-c02-explosion, b6-c02-produit, b6-c08-domaine, b6-c10-perturbation, b6-c04-depistage, b6-c04-risque ;
   `refonte-bio-prem` : b5-c06-bandelette, b4-c08-genome, b5-c10-teratogenes, b5-c10-jumeaux, b5-c08-puberte, b5-c08-gametogenese, b5-c07-nondisjonction ;
   `refonte-chimie-a` : c3-c04-mystere, c3-c09-eaux, c3-c08-familles, c4-c01-atelier, c4-c03-centesimale, c4-c05-combustibles, c4-c07-rendement).
   Reels à refaire : les 21 (scènes entièrement nouvelles). Ce qui change à l'ouverture : démos automatiques (bandelette 3 cas → glycémie 3 g/L
   affichée au départ ; puberté 6 → 18 ans ; tératogènes semaines 1 → 16 ; jumeaux j2/j5/j10/j13 ; explosion n 1 → 23 puis retour à 4 ;
   domaine démo 1 indice ; perturbation 0,2 → 3 → 30 → 3 % ; mystère, familles, centésimale, eaux, atelier en défilement automatique) ;
   risque : seed de départ 4 ; produit : 4e gène = forme des graines ; atelier : Al³⁺ + SO₄²⁻ ; eaux : dilution ÷ 100 ; trisomie 21 : courbe lissée
   (35 ans → 1 sur 370) ; génome « tout ton corps » = cellules à noyau (≈ 3·10¹², ≈ 40 fois Terre–Soleil).
   Fait le 12/12 (décision d'Enzo) : « conductivité » dans tout le chapitre 9 de chimie 3e, titre compris (ids et URL inchangés).
   Titre proposé pour c3-c04-mystere : « Élément mystère : croise les indices pour le reconnaître ».
   **Vague 2 : EN LIGNE le 12/12** pour `refonte-chimie-defis` (6 défis de chimie devenus explorations) et `refonte-bio-b` (7 sims bio 3e/Seconde) ;
   reels de ces 13 simulations à refaire. Science corrigée en route : levures (optimum 35 °C, arrêt à 42 °C), chirurgie (le grêle restant compense,
   carences seulement fer/calcium au duodénum et B12 à l'iléon), altitude (≈ 60 % de saturation au sommet acclimaté), balance (même échelle pour
   les deux droites), burger (demi-pains et fromage par 2, limitant sans reste).
   **STYLE, décision d'Enzo du 12/12 à 16 h 32** : désormais surtout style 1 (labo épuré clair, comme gaz-piston / fluides) et style 3
   (schéma 2D plat animé : pendules, chocs, ressorts, ondes). Moins de scènes 3D chargées ; l'existant reste. Voir CLAUDE.md §2 et
   `audit/styles-2026-12-12/`. Les trois lots de la vague 3 sont repassés dans ces styles avant publication.
   **Bilan au 13/12 9 h 30** : sur les 338 « à refaire » de l'audit, 73 refaites et en ligne (vagues 1 à 4 : bio 21, chimie 13, physique 39),
   8 en vérification (lot D, physique 3e). Reste ≈ 258 : chimie lycée 65, bio lycée 45, maths lycée 34, chimie BA1 45, maths BA1 26,
   anciennes pages chimie 17, statistique 11, bio BA1 9, physique BA1 6. Les 703 « à améliorer » ne sont pas encore traitées.
   **Vague 5 LANCÉE le 13/12 9 h 35** : chimie lycée, 4 lots de 7 (H 3e, I Seconde, J Première, K Terminale), brief /home/claude/briefs/vague5-chimie.md.
   **Vague 4 : lots E (e5f8276) et F (73d6939) EN LIGNE le 13/12 nuit**, en plus du lot G. Titre de p6-c08-spectre-em : « c = λ·f » alors que la page
   écrit ν : à trancher par Enzo.
   **Vague 4, lot G EN LIGNE (13/12 nuit, commit 0643888)** : p5-c08-deux-charges, p5-c09-equipotentielles, p5-c10-pile, p5-c10-deux-mailles,
   p5-c10-wheatstone. Changements visibles pour les vidéos : démos qui font varier d, R, E₂, R_v et la sonde ; pile r et R min 0,5 Ω ;
   flèche « sens réel » rouge sur I₂ < 0 ; « microampèremètre à zéro central ». Lots D, E, F en fin de correction.
   **Vague 4 LANCÉE le 13/12 à 0 h 35** : les 26 dernières « à refaire » de physique lycée, styles 1/3 + thème sombre studio, brief commun
   /home/claude/briefs/vague4-commun.md. Lots D (3e, 8), E (Seconde 4 + Terminale 3), F (Première mécanique, 6), G (Première électricité, 5).
   **Vague 3 EN LIGNE le 12/12 vers 19 h 45 (commit d7cb165)** : les 21 simulations de physique lycée, styles 1 et 3, après 2 commentateurs,
   vérificateur (6 refus corrigés) et relecteur scientifique (2 bloquants corrigés : F des miroirs, limite 1 mSv des doses). Reels à refaire
   si elles y figurent : terre (silhouette, démo jusqu'au différentiel), deux-boules (écart min 6 cm), parallélogramme (N au lieu de kN),
   caisse 70 kg / 250 N, colinéaires F₁ 30 N, escalier ×4, miroirs (objet « F »), doses (démo avec scanner, comparaison à 2,4 mSv),
   mix (gaz 490 g/kWh : 60,1 kt), notations ΣF et E = m·g·h. À décider par Enzo : 8 simulations au-delà du programme de leur année
   (fil ρ, μ, a = R/m, al-Kashi, Archimède en 3e ; trois-graphes, escalier en Seconde ; condensateur en Première) : laissées telles quelles.
   **Mode studio v2 EN LIGNE le 12/12 vers 21 h (commit 1720d38)** : bouton « Réglages » (?studio=reglages), palette sombre pour 17 maths
   (k.canvas(h,{studio:true}) ou S.studioDark(c)) et 13 physique BA1 (universite/physique/studio-sombre.js). 21 cours testés : 0 erreur.
   Palette sombre des 21 physique lycée EN LIGNE aussi (12/12 soir).
   **Vague 3, lancée le 12/12 à 12 h 56 (« vasy ! »)** : physique lycée, 21 simulations en trois lots.
   `refonte-phys-a` : p3-c04-fil, p3-c04-lampe-resistance, p3-c06-facture, p3-c06-terre, p3-c01-deux-boules, p3-c07-ressort, p3-c09-presse ;
   `refonte-phys-b` : p3-c08-equilibre-plan, p3-c08-colineaires, p3-c08-parallelogramme, p3-c08-deux-fils, p3-c10-plongee, p4-c02-trois-graphes, p4-c05-puissance-escalier ;
   `refonte-phys-c` : p4-c06-mix-electrique, p4-c08-deux-miroirs, p4-c10-couleurs, p5-c09-flash, p5-c10-diviseur, p6-c10-doses, p6-c10-effet-serre.
   Hors programme gardés tels quels (décision du 12/12) : p3-c05-equivalente, p6-c04-redressement, p5-c10-wheatstone.
   **Mode studio : EN LIGNE le 12/12 à 9 h 35** (accord d'Enzo). Bouton « Studio » ou `?studio` ; palette sombre pour les surfaces um-c10.
   À faire : palette sombre pour d'autres simulations 3D (orbitales, molécules), meilleur cadrage en portrait pour les scènes larges.
   Reste un défi avec étoiles en chimie Seconde chapitre 10 (sims-10.js), à transformer.
   **Vague 2, lancée le 11/12 à 21 h 12 (« vas-y on y va »)** : lots `refonte-chimie-defis` (les 6 défis ci-dessous),
   `refonte-bio-b` (b3-c06-effort-energie, b3-c06-dette-oxygene, b3-c05-altitude, b3-c04-chirurgie, b3-c02-regime-surface,
   b3-c09-croissance-levures, b4-c10-chimio) et `mode-studio` (kit + palette sombre um-c10). Détail : les 6 défis restants en chimie (règle 7) : c3-c08-quiz, c3-c09-etalonnage, c4-c01-quiz, c4-c01-charges, c4-c03-balance,
   c4-c07-burger ; puis le reste des « à refaire » de bio et chimie lycée (122), la physique lycée (47), les maths lycée (45), les anciennes pages chimie (17).
   Leçons de la vague 1 : demander d'emblée le chiffre-clé en grand dans la scène, une démo dès l'ouverture, ≥ 11 px, canevas mobile ≤ 620 px,
   style planche médicale pour le corps humain ; faire tourner chaque page 45 s avant publication (erreurs tardives).
   **Hors programme français : Enzo décide le 12/12 de les GARDER TELLES QUELLES** (ne pas les réorienter) : c4-c03-hydrate, c5-c02-energie-liaison (Morse), c5-c06-hess,
   c6-c06-ion-commun, c6-c06-melange, c6-c06-selective, c6-c08-nernst, c4-c08-mer, b6-c09-competition.
   **Mode studio** (fond sombre, plein cadre, sans réglages, pour filmer des reels type « surface 3D ») : accepté par Enzo le 11/12, à faire
   dans `kit/` (tester les 21 cours), puis palette sombre pour les surfaces de `um-c10`.
   **Règle 8** : 12 pages chargent three.js depuis cdnjs (dont ascenseur, tourniquet, regle-main-droite, loi-de-lenz, lewis-vsepr,
   stereochimie-3d) ; les pages de chimie BA1 et les anciennes `chimie/<id>/` chargent Google Fonts. À remplacer par une copie locale.
   Corrigé le 11/12 : `p4-c03-astres` (plantage arcTo, rayon négatif) ; éthylotest `c6-c01-ethylotest` passé à la limite française
   0,25 mg/L (×2 vers le sang) au lieu de 0,22 (Belgique) : **valeur par défaut changée, reel à refaire s'il existe**.

0septies. **Monty Hall, version « plateau télé » (06/12)** : en ligne. Demande d'Enzo : moins enfantine et mieux faite. Refaite en 3 tours avec les
   deux nouveaux commentateurs (`directeur-artistique-sfa` 4 → 8/10, `spectateur-reel-sfa` 5 → 8,5/10, tous deux « prêt »), puis vérifiée.
   Studio bleu nuit, portes en noyer à liseré LED, présentateur adulte, berline, étiquettes façon bandeau télé, calage sur la voix d'Enzo
   (0–3 s portes ; 4,5–7 s porte 3 ; 9,5–14 s « ×2 ? » ; 14–22 s 1/3 et 2/3 ; 22–24 s voiture ; parties de 24,4 à 33,4 s ; boucle 36,85 s).
   Premier tour toujours 198 / 600 et 402 / 600 : enregistrer dès l'ouverture. Nouvelle règle de travail : CLAUDE.md §4.3.
   Restes non bloquants : pieds du présentateur sans reflet ; le « 2/3 » passe 0,2 s sur « CHANGER ? ».

0sexies. **Deux simulations pour des reels déjà tournés (06/12)** : en ligne.
   - `um-c11-monty-hall` (maths BA1) refaite : démo automatique de 36 s dès l'ouverture (plateau télé, présentateur, portes qui pivotent,
     1/3 et « 2/3 ensemble », voiture, puis 600 parties qui défilent et barres Garder/Changer vers 33,3 % et 66,7 %).
     Premier tour scripté à graine fixe (198 / 600 et 402 / 600) : enregistrer dès l'ouverture ; tours suivants au hasard.
     Canevas 6:5 au lieu de 300 px fixes ; « Simuler 1000 parties » devient « Lancer des centaines de parties » (600).
   - `ph-torricelli-trois-trous` (physique BA1, Fluides) créée : niveau H fixe, réservoir au sol, v, t, x par trou, gagnant mis en évidence,
     boucle de 16 s ; défaut H = 1 m, h = 0,15 / 0,50 / 0,75 m → 0,71 / 1,00 / 0,87 m. Avant d'enregistrer après des réglages :
     « Valeurs de départ », « Vue de départ », puis « Rejouer la démo ».
   - Idées du relecteur, non faites : bouton « présentateur qui ne sait pas » (50/50) et arbre de probabilités pour Monty Hall.
   - Les pages de physique BA1 (gabarit commun) chargent encore Google Fonts : à trancher (règle 8).

0quinquies. **Navigation des chapitres (02/12)** : en ligne. La même barre partout (« ‹ Chapitre n / N › Aperçu · Simulations · Théorie · Exercices »).
   Page d'exercices de physique BA1 numérotée comme le catalogue (19 chapitres, `exercices/nav.js`), rubrique « Révision » pour les 3 QCM,
   MCU/MCUA relié à Cinématique ; nombres d'exercices du catalogue calculés (`kit/phys_exo_counts.py`) ; bandeau sur les 22 anciennes pages
   `chimie/<id>/` (`chimie/_bandeau.js`) ; bandeau et colonne de droite des pages de simulation d'après `<cours>/liste-sims.js`
   (`node kit/build_sim_lists.js`) ; recherche : +148 entrées (chimie, maths et quantique BA1). Choix d'Enzo : quantique option A
   (« ‹ Simulation k / n › »), Oscillations option B (« bientôt »). Reste à décider : écrire le chapitre d'exercices Oscillations
   (option A, avec l'avocat), écrire théorie et exercices de la quantique (option B), passer un jour la physique BA1 sur le moteur commun.
0quater. **Seconde, ch. 3 chute libre (02/12)** : en ligne. Parachutiste refait (saut complet, voile, S à plat = 0,52 m² → 50 m/s comme l'exercice du chapitre), chute sur d'autres astres en 3D (décor par astre, graphe v(t), temps de chute), tube à vide en 2D style « inertie » (forces P, f, ΣF, v, graphe v(t)). Valeurs par défaut changées : reels à refaire. À nettoyer : `OBJ` et `drawObj` en haut de `secondaire/physique/4e/sims-03.js` ne servent plus ; faute « en en chute » dans exos-03.js.
0ter-bis. **Physique BA1 : 10 exercices d'analyse dimensionnelle (25/12)** : en ligne, fichier `exercices/dimensions-plus.js` (à compléter à la main, toujours à la fin), chapitre Outils mathématiques, `#c=1&e=32` à `e=41`. La simulation `analyse-dimensionnelle` y mène par un bouton. Relu par le relecteur scientifique.
0ter. **Physique BA1 : exercices type examen (02/12)** : en ligne. 153 exercices et QCM écrits par SFA d'après la compilation d'examens « Physique 1 » (13 sessions, modèles privés hors dépôt, avocat + prof), ajoutés à la fin des chapitres de `universite/physique/exercices/` (fichier `examens-plus.js`, généré depuis l'espace privé : ne pas l'éditer à la main). 7 exercices « (examen) » existants réécrits (ils reprenaient des données d'examen). À faire : `kit/test_sims.py universite/physique` signale 10 « pas de canevas » déjà présents (aimants-laplace, analyse-dimensionnelle, forces-magn-tique-sur-fils-, regle-main-droite, tourniquet).
0bis. **Maths BA1 d'après les cours M00–M14 d'Enzo** (26/11) : P1 fait et en ligne (13 simulations, nouveaux chapitres c12 Fondements et c13 Suites et séries avec théorie et 18 exercices chacun).
   Reste P2 et P3 (34 simulations), propositions dans `work/maths/ecarts-maths.json` (hors dépôt). Même processus : 4 vérificateurs (contenu, affichage, robustesse, pédagogie) puis correcteur.
   À valider par Enzo : noms de c12/c13, titre de `ma-integrale-impropre`, d'Alembert et Σ1/iᵖ en complément dans c13.
0. **Les 204 simulations manquantes par rapport aux canevas SFA et au cours de physique quantique** (analyse du 25/11) :
   liste détaillée dans `a-faire/canevas/`, méthode dans `a-faire/CONSIGNE-NUIT.md`. Ordre : P1, P2, P3, puis la quantique.
   La loi d'Ampère (point 1 ci-dessous) en fait partie (`ph-loi-ampere`, P1).
0. **Session du 25/11 : priorité 1 du rapport « matière du site et écarts avec les canevas »** (26 simulations).
   Lots en cours : `p1-magn` (Ampère, barre sur rails), `p1-rot` (ΣM = I·α, patineuse, avant-bras),
   `p1-flu-opt` (perfusion, Reynolds, miroirs), `p1-thermo` (transferts, dilatation, moteur-frigo-PAC, détente),
   `p1-chimie` (orbitales, de Broglie, piston, bombe, entropie + retrait des défis de uc-c01-bohr, uc-c04-types-solides,
   uc-c09-entraineur-additions), `p1-orga1` (halogénation, tension de cycle, polarimètre, sites Nu/E, triple liaison),
   `p1-orga2` (SEAr, aldolisation, amine et membrane, glucose).
   Ensuite : priorité 2 (88), priorité 3 (45), puis le cours de physique quantique (45 visuels).
0. **Passage au lycée (décision d'Enzo du 25/11)** : noms affichés 3e / Seconde / Première / Terminale et contenu
   aligné sur le programme français. Dossiers et URL inchangés. Lot `lycee` : renommage + plan d'écart au programme
   dans `audit/lycee-programme.md`, puis mise en conformité par lots.
1. **Loi d'Ampère** (physique BA1, chapitre Magnétisme, section `PH11`).
   Un contour fermé qu'on dessine autour d'un ou plusieurs fils (courants entrants et sortants). On voit B·dl s'additionner
   le long du contour jusqu'à μ₀·I_enc, quelle que soit la forme du contour. Puis les applications : fil (B = μ₀I/(2πr)),
   solénoïde, tore, câble coaxial.
2. **Audit de qualité des simulations hors reels.**
   La critique du 21/11 ne couvrait que les 128 simulations des reels. Les autres (environ 1 300) n'ont pas été jugées
   avec la liste de qualité de `CLAUDE.md`.
   - Passe cours par cours : capture de chaque simulation, puis classement « à refaire », « à améliorer » ou « correcte ».
   - Écris le résultat dans `audit/<cours>.md`. Refais ensuite par lots, en commençant par les cours de 5e et 6e
     et par la physique BA1.
3. **Vignettes des chapitres** sur l'accueil des 21 cours.
   Aujourd'hui, chaque chapitre montre la vignette de sa première simulation. Pour mettre la plus parlante, ajoute
   `chThumb: { "c01": "<id>", … }` dans `course-meta.js` (le moteur le lit déjà).
4. **Après chaque refonte d'une simulation qui apparaît dans un reel**, note le reel à refilmer dans le compte rendu à Enzo.
   La liste des simulations des reels se trouve dans le projet Claude « SFA » (`refonte-sims-reels-2026-11-21.md`).

## 3. Déjà fait (pour mémoire)

- **22/11** :
  - Ondes BA1 : `reflexion-obstacle`, `onde-stationnaire-somme`, `harmoniques-tuyaux` ;
  - diffraction jusqu'à a/λ = 150 ;
  - Magnétisme BA1 : `fils-paralleles-3d` (montage réaliste, limaille de fer, lignes de champ calculées).
- **21/11** :
  - refonte des 45 simulations des reels : 18 refaites, 26 améliorées, plus le tube à vide ;
  - nouveaux chapitres BA1 « Rappels de trigonométrie », « Projections dans les axes » et « Quantité de mouvement » ;
  - accueil des 21 cours au design de la page de garde de physique.

### 13/12, 13 h 50 : publication
- En ligne : **physique 3e, lot D** (8, commit 81ba57f) → la physique lycée est complète (47).
- En ligne : **chimie Terminale, lot K** (7, commit 4ccd71f).
- Total refait en ligne : **88**.
- Vidéos à refaire :
  - p3-c05-panne (mise en page et démo) ;
  - c6-c01-reconnaitre (8 familles au lieu de 6) ;
  - c6-c07-demi-equations (Al dans CuCl₂, une réaction par boucle) ;
  - c6-c09-eau (éprouvettes de 12 mL).
- Encore en cours : chimie H, I, J, O ; bio L, M, N, P ; maths Q, R, S, T, U.
- Hors lot, à traiter :
  - tags « Défi » encore présents en chimie Terminale (c6-c02-deplacer, c6-c02-aromes, c6-c05-indicateur, c6-c07-nombre-oxydation) ;
  - titre du chapitre 4 qui affiche « K<sub>a</sub> » brut ;
  - ρ encore utilisé dans c3-c06-balance ;
  - chapitre 3e « concentration massique ».
- À décider par Enzo :
  - notions de Première (avancement, M) présentes dans la chimie de Seconde ;
  - isotopes (hors programme de 3e).

### 25/12 : vague 6 (chimie lycée) et priorité à l'université
- **Priorité d'Enzo (25/12, 22 h 15)** : « target vraiment la partie unif ». Après la vague 6, on passe aux « à refaire » de BA1 :
  physique 6, chimie 45, maths 26, statistique 11, biologie 9. Brief : /home/claude/briefs/vague7-unif.md (vague 7). Lot PA (physique) lancé.
- Les lots en cours le 13/12 (chimie H, I, J, O ; bio ; maths) ont été perdus avec la machine : la vague 6 refait 28 simulations de chimie lycée.
- **En ligne : Première, lot J (7)** : c5-c01-remplissage, c5-c01-lewis, c5-c01-spectre, c5-c03-solides, c5-c04-ebullition, c5-c05-q-mc-dt,
  c5-c06-calorimetre. 3 à 5 versions, 2 commentateurs, relecteur scientifique et vérificateur « publiable ».
- **Vidéos à refaire** si elles montrent ces simulations : remplissage (s'ouvre sur Z = 1 et compte, au lieu de O fixe), Lewis (s'ouvre sur H₂O au lieu
  de l'atome O), spectre (nᵢ de 2 à 6 au lieu de 7), calorimètre (NaOH : ΔT lu 4,55 K, corrigé 4,95 K, ΔH −43,4 kJ/mol ; l'ancien calcul ajoutait
  1,6 % d'énergie), et toutes les autres (nouvelle scène, démo dès l'ouverture).
- Titres des chapitres 4 et 6 de chimie Terminale : Kₐ et Kₛ au lieu du code brut (commit 8f2d3c5).
- Reportées après l'université : 29 chimie lycée (3e 3, Seconde 9, Première 10, Terminale 7), puis bio et maths lycée.
- À traiter hors lot (règle 7) : « Défi » / « Bravo » encore en chimie Première (flamme, delta-en, octet, vsepr, effervescent, horloge-iode,
  quotient, haber, nomenclature) et en chimie Seconde (c4-c04-airbag, c4-c06-methane, c4-c06-fuite, sims-08, sims-09, sims-10).
- À décider par Enzo : le lycée français note l'avancement x (le cours de Seconde utilise ξ) et n'utilise pas ΔH (le cours de Première l'utilise partout) ;
  avancement, n = m/M et V_m sont au programme de Première alors qu'ils sont dans le cours de Seconde.

### 25/12, 23 h 45 : fin de la vague 6, reprise demain matin
- **En ligne ce soir : les 28 simulations de la vague 6** (total refait : 116).
  - 3e, lot H (7) : c3-c01-courbe-chauffe, c3-c03-balance, c3-c04-tableau, c3-c05-molecule, c3-c06-dilution, c3-c07-equilibrage, c3-c07-magnesium.
  - Seconde, lot I (7) : c4-c02-echelle, c4-c02-oleique, c4-c03-calculateur, c4-c05-avancement, c4-c05-lavoisier, c4-c05-niveaux, c4-c06-chaux.
  - Première, lot J (7) : voir plus haut.
  - Terminale, lot K2 (7) : c6-c01-ebullition, c6-c02-aromes, c6-c04-calcul-ph, c6-c04-predominance, c6-c05-sels, c6-c07-nombre-oxydation, c6-c08-echelle.
- Contrôles : 2 commentateurs, relecteur scientifique, vérificateur. Les défauts bloquants des lots H, I et K2 ont été corrigés puis recontrôlés
  par le chef sur captures (pas par un second passage du vérificateur) ; `test_sims` et `check-course` : 0 problème sur les 4 cours.
- Contenu changé en plus : 3e, chapitres 6 et 9, concentration massique notée C_m au lieu de ρ (théorie, exercices, QCM) ; Terminale, chapitre 4,
  « taux d'avancement final τ » au lieu de « taux de dissociation α » ; « Défi » retiré de toute la chimie Terminale, de c4-c02-souffle,
  c4-c06-methane, c4-c06-fuite et c5-c05-melange.
- Titres changés (id et URL identiques) : c6-c07-nombre-oxydation, c6-c08-echelle.
- **Vidéos à refaire** : toutes celles qui montrent une de ces 28 simulations. Valeurs changées : Lavoisier (flacon fermé par défaut, masse brute
  152,50 g au lieu de 2,50 g), oléique (diamètre 16,7 cm, N_A 4,95·10²³), courbe de chauffe (eau salée : 101,8 à 108,7 °C ; eau + éthanol dès 82 °C),
  magnésium en enceinte fermée (balance tarée : 3,00 g), dilution (pipettes et fioles jaugées au lieu de curseurs libres), balance (chlore 75,8 %).
- **À reprendre demain** : université, lot PA (physique BA1, 6 pages : analyse-dimensionnelle, projections-axes, vecteurs, venturi-aspiration, Doppler,
  tube-en-u). Version 1 écrite dans ../sim-v7-PA (branche locale v7-unif-PA, pas poussée), captures /home/claude/vague7/PA/v1 ; elle n'est passée devant
  aucun contrôle. Ensuite chimie BA1 par chapitres (1-2, 3-4, 5, 6, 7-8, 9, 10), maths, statistique, biologie.
- Petits défauts notés, non bloquants : ébullition Terminale (un trait du thermomètre passe sur « alcool »), sonde devant « 1266 mL » (Q = m·c·ΔT, 420 px).

### 26/12 : vague 7 (université), lot physique en ligne
- **En ligne : physique BA1, lot PA (6)** : analyse-dimensionnelle, projections-axes, vecteurs, venturi-aspiration, Doppler, tube-en-u.
  Trois versions, 2 commentateurs, relecteur scientifique, vérificateur (5 pages « publiables », analyse-dimensionnelle refusée : dimensions
  cachées sous 420 px). Le chef a corrigé ce défaut et trois petits, puis les a recontrôlés sur captures à 360, 390, 420, 538 et 1280 px
  (pas de second passage du vérificateur). `test_sims` : 6 pages, 0 problème. Il ne reste aucune simulation « à refaire » en physique BA1. Total refait : 122.
- **Vidéos à refaire** si elles montrent : analyse-dimensionnelle (démo à l'ouverture, exposants α β γ), projections-axes (s'ouvre sur le plan incliné,
  40 kg et 25°, au lieu des axes libres, 60 N et 35°), vecteurs (produit scalaire depuis 0°, 3D limitée à ± 3), venturi (l'air part de 0),
  Doppler (la source roule : v_s = 170 m/s, v = 340 m/s, f = 500 Hz ; micro et son ajoutés), tube-en-u (liquides et nombres nouveaux).
- **Question pour Enzo** : d'où vient la photo des exercices 3 et 4 (tube en U, et `deux-cubes-immerges`, « Exercice 4 ») ? Si c'est un examen ou une
  feuille de TP, règle 3 : tube-en-u a déjà des nombres écrits par SFA, `deux-cubes-immerges` serait à réécrire.
- En cours, pas en ligne : chimie BA1 ch. 1-2 (CA), 3-4 (CB), 5 + L01 + L06 (CC), 6 + L12 (CD). Ensuite ch. 7 + L08, 8, 9, 10, puis maths, statistique, biologie.
- Hors lot, à corriger : chimie Première, `exos-08.js` l. 41 (K ≈ 220 à 25 °C) ne s'accorde pas avec `exos-09.js` l. 55 (K_p = 0,148 bar, soit K ≈ 168).

### 26/12, 16 h : chimie BA1, chapitre 5 en ligne
- **En ligne : lot CC (6)** : uc-c05-born-haber, uc-c05-couplage-atp, uc-c05-deltag-k, uc-c05-energies-liaison, uc-L01-equilibrer, uc-L06-maxwell-boltzmann.
  Trois versions, 2 commentateurs (8,5 à 9,5), relecteur scientifique, vérificateur : 5 « publiables », energies-liaison refusée (la prochaine liaison
  ne répondait pas au clic). Corrigé par le chef et retesté au clic sur H₂ + Cl₂ et CH₄ ; pas de second passage du vérificateur.
  `test_sims` : cours de chimie entier, 140 pages, 0 problème. Total refait : 128.
- **Vidéos à refaire** si elles montrent ces six simulations. Ce qui change à l'ouverture : équilibrage sur le propane (avant : l'eau) ; ΔG et K à 300 K, à l'équilibre ;
  Maxwell-Boltzmann sans second gaz ni seuil ; couplage ATP : ΔG°′ = +13,8 kJ/mol, bilan −37,6 ; KF : ΔfH° = −567,3 au lieu de −568,6 kJ/mol (U = 826,5).
- Petits défauts notés : deltag-k : pendant ~1 s de la démo de l'eau, « 100 % évaporée » alors qu'il reste du liquide dessiné ; maxwell à 360-390 px avec H₂ vers
  1000 K : « 300 K » touche « v_q » ; couplage-atp : si A → B est déjà favorable, la note dit quand même que l'ATP apporte l'énergie qui manque.
- Hors lot, à corriger : chimie Première, `theo-07.js` l. 114 (courbe de Maxwell-Boltzmann : le pic chaud est plus haut que le froid, c'est l'inverse).

### 26/12, 18 h : chimie BA1, chapitres 1 et 2 en ligne
- **En ligne : lot CA (6)** : uc-c01-defaut-masse, uc-c01-equation-nucleaire, uc-c01-radiopharma, uc-c02-mesomerie, uc-c02-om-diatomiques,
  uc-c02-ordre-longueur-energie. Quatre versions, 2 commentateurs (8 à 9), relecteur scientifique, vérificateur : valeurs, gestes et 420 à 1280 px bons,
  mais textes coupés ou recouverts à 390 et 360 px. Corrigé (7 124 images balayées à 360, 375, 390 et 393 px, 0 défaut), puis revu par le chef sur captures ;
  pas de second passage du vérificateur. `test_sims` : 12 pages du chapitre et voisines, 0 problème (cours entier testé sur la version 3). Total refait : 134.
- **Vidéos à refaire** si elles montrent ces six simulations. Valeurs changées : radiotraceurs (temps à partir de 0 au lieu de 12 h ; ¹²³I 13,2 h, ²⁰¹Tl 3,04 j ;
  ²⁰¹Tl, ¹³¹I et ¹⁷⁷Lu en jours), éthanamide (poids 0,75 au lieu de 0,65), C≡O proposé (113 pm, 1 072 kJ/mol), ⁴He (E_L = 28,296 MeV).
- **Règle ajoutée pour les lots suivants** : contrôle automatique des textes à 360, 375, 390 et 393 px dès la version 1 (premier motif de refus au contrôle final).
- Hors lot (règle 7) : « Mode défi » encore dans `universite/chimie/sims-L15.js`.

### 26/12, 18 h 30 : chimie BA1, chapitres 3 et 4 en ligne, puis arrêt
- **En ligne : lot CB (7)** : uc-c03-charge-formelle, uc-c03-moment-dipolaire, uc-c03-pourcentage-ionique, uc-c04-clausius-clapeyron, uc-c04-forces-ebullition,
  uc-c04-tension-superficielle, uc-c04-types-solides. Et uc-c03-vsepr-3d : « Mode défi » retiré (règle 7), le reste inchangé.
- Contrôles : quatre versions, 2 commentateurs, relecteur scientifique. Le vérificateur avait refusé 6 pages sur 8 (version 3) : liaison hydrogène fausse dans la loupe
  de l'ébullition (O–H···H–O) et textes recouverts à 390 et 360 px. Corrigé en version 4 et recontrôlé par balayage (0 défaut à 360, 375, 390 et 393 px), par calcul
  (liaisons hydrogène sur tout le cycle ; 9 910 opérations, 0 fausse) et par le chef sur captures. **Le vérificateur n'est pas repassé sur la version 4.**
  `test_sims` : cours de chimie entier, 140 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces simulations. À l'ouverture : charge formelle sur SO₄²⁻ sans liaison double (avant : 2) ; % ionique sur H₂, curseur Δχ au lieu du
  pourcentage supposé ; Clapeyron à 20 °C et 101,3 kPa (avant : 60 °C), T jusqu'à 133 °C pour l'eau et P_ext jusqu'à 300 kPa ; tension : r de 0,1 à 2 mm ; solides : NaCl en premier.
- Couleurs du cours de chimie BA1 : + et δ+ en bleu, − et δ− en rouge, dans les simulations et dans la théorie des chapitres 2 et 3 (reste le chapitre 9, `theo-09.js` l. 40).
- Limite connue : le cristal de sucre est un modèle simplifié (c'est écrit dans la page).

### 28/12, 13 h : chimie BA1, chapitre 6 en ligne
- **En ligne : lot CD (7)** : uc-c06-complexation, uc-c06-ice-kc-kp, uc-c06-precipitation, uc-c06-solubilite-ph, uc-c06-vant-hoff, uc-L12-dilution-particules,
  uc-L12-echelle-ph. Quatre versions, 2 commentateurs (8 à 9), relecteur scientifique. Vérificateur (version 3) : aucune erreur de calcul, mais 6 pages refusées pour des
  textes coupés ou recouverts sur téléphone étroit ; corrigé en version 4, balayé à 360, 375, 390, 393 et 420 px (0 défaut) et revu par le chef sur captures ;
  pas de second passage du vérificateur. `test_sims` : cours de chimie entier, 140 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces sept simulations. À l'ouverture : précipitation sur PbI₂ à 0,010 mol/L (avant : BaSO₄ à 0,0010) ; Van 't Hoff sur N₂O₄ ⇌ 2 NO₂
  (ΔH° = +57,2 kJ/mol, avant : −90), T de 273 à 373 K (avant : 250 à 1000) ; échelle de pH sur citron et café (avant : pH 7 et sang) ; dilution : 100 molécules suivies (avant : 1000) ;
  tableau ICE : c₀ à partir de 10⁻³ et K_c à partir de 10⁻⁶ ; solubilité : la burette verse HNO₃ (HCl apportait un ion commun à AgCl).
- **Théorie et exercices du chapitre 6** : K_c = 4,6·10⁻³ de N₂O₄ donné « à 295 K (22 °C) » ; [N₂O₄] = 0,0157 au lieu de 0,0158.
- L'exemple de NH₃ à 700 K de la théorie ne peut plus se régler dans la simulation de Van 't Hoff.

### 28/12, 13 h 40 : chimie BA1, chapitre 8 en ligne
- **En ligne : lot CF (4)** : uc-c08-equilibrage-redox, uc-c08-nernst-deltag, uc-c08-dosage-redox, uc-c08-potentiel-membrane. Trois versions, 2 commentateurs, relecteur
  scientifique, vérificateur : les quatre « publiables ». Deux petites corrections du chef ensuite, revues sur captures (membrane : « perméabilité » sur le seul canal K⁺ ;
  « bien plus près de E_K » seulement quand c'est vrai). `test_sims` : cours entier, 140 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces quatre simulations. À l'ouverture : pile avec [Zn²⁺] = 1 mol/L, donc E = 1,10 V (avant : 0,1 mol/L et 1,13 V), température en °C ;
  dosage à 0 mL versé (avant : 10 mL) ; membrane avec tous les canaux fermés, V = 0.
- **Théorie, exercices et QCM du chapitre 8** : RT/F = 26,71 mV à 310 K partout, donc −78,2, −73,6 et +66,6 mV (avant : −78,1, −73,5 et +66,5 ; ces réponses restent acceptées).
- Petits défauts notés : quelques messages de moins d'une seconde (dosage, équilibrage) ; orange de Na⁺ peu contrasté ; pile à 360 px : une concentration perd son unité ;
  page du QCM du chapitre 8 : le titre passe sur la formule de l'image d'en-tête (ancien).

### 28/12, 15 h : chimie BA1, chapitre 7 et cryoscopie en ligne
- **En ligne : lot CE (5)** : uc-c07-vitesses-initiales, uc-c07-arrhenius-lineaire, uc-c07-pharmacocinetique, uc-c07-michaelis-menten, uc-L08-cryoscopie. Trois versions,
  2 commentateurs, relecteur scientifique, vérificateur : 4 « publiables », 1 refusée (pharmacocinétique : trop de billes dans le corps pour la concentration affichée),
  corrigée ensuite par le chef et revue sur captures : les billes déjà éliminées sont creuses. `test_sims` : cours entier, 140 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces cinq simulations. Réglages changés : vitesses initiales : réactions I à IV (avant : A à D), autres concentrations et autres k ;
  Arrhenius : T₂ = 323 K (avant : 310), T de 275 à 365 K, catalyseur −15 kJ/mol (avant : −30) ; pharmacocinétique : 750 u et 60 L (avant : 500 mg et 40 L ; même courbe,
  médicament imaginaire) ; Michaelis : V_max avant K_m ; cryoscopie : départ à +3 °C, molalité limitée à 1 mol/kg (benzène) et 0,45 (acide acétique).
- **Théorie du chapitre 7** (l. 25-30) : courbe et rapports de vitesse accordés à la simulation d'Arrhenius.
- Petits défauts notés : Michaelis : le point cache l'indice de V_max entre 21 et 29 mmol/L avec un petit K_m ; pharmacocinétique : message en retard quand t½ = 24 h et τ = 8 h ;
  théorie du chapitre 7 à 420 px : deux textes coupés à droite (ancien).

### 28/12, 16 h 40 : chimie BA1, chapitre 9 en ligne
- **En ligne : lot CG (5)** : uc-c09-addition-electrophile, uc-c09-stabilite-hydrogenation, uc-c09-stereochimie-addition, uc-c09-entraineur-additions, uc-c09-indice-iode.
  Deux versions, 2 commentateurs, relecteur scientifique, vérificateur : 4 « publiables », 1 refusée (exploration : nom recouvert, Br· caché, deux messages trop courts, bouton Pause),
  corrigée ensuite par le chef et revue à 360, 390 et 538 px. `test_sims` : cours entier, 140 pages, 0 problème.
- **Titre changé** : uc-c09-entraineur-additions devient « Explorer les additions : prévois le produit, puis regarde » (avant : « Entraîneur : prédire le produit (10 questions) »).
  L'identifiant et le lien ne changent pas. Le quiz A/B/C/D a disparu : l'élève touche sa prévision, puis regarde la réaction en 3D.
- **Vidéos à refaire** si elles montrent ces cinq simulations. À l'ouverture : exploration sur propène + H₂O/H⁺ (avant : propène + HBr) ; indice d'iode sur l'huile d'olive, 82,7 ;
  Br₂, HBr + peroxydes et H₂ ont quitté la première simulation pour l'exploration ; stéréochimie : parts exactes (plus de tirage au hasard) ; hydrogénation : cyclohexa-1,4-diène retiré.
- **Théorie du chapitre 9** : charges δ+ et Br⁺ en bleu, δ− et Br⁻ en rouge (convention du cours) ; chaîne oléique dessinée cis. Exercices : « Données de l'énoncé » → « Données ».

### 28/12, 19 h : chimie BA1, chapitre 10 en ligne (fin des « à refaire » du cours)
- **En ligne : lot CH (5)** : uc-c10-alcools-reactivite, uc-c10-acidite-carboxylique, uc-c10-esterification-equilibre, uc-c10-reactivite-carbonyles, uc-c10-liaison-peptidique.
  Trois versions, 2 commentateurs, relecteur scientifique, vérificateur : 3 « publiables », 2 refusées (acidité et peptide : lecture bloquée après un curseur), corrigées ensuite
  par le chef et retestées à 360 et 538 px. `test_sims` : cours entier, 140 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces cinq simulations. Seul réglage par défaut changé : alcools avec CrO₃/H₂SO₄ (avant : PCC), donc l'éthanol va jusqu'à l'acide éthanoïque.
  À l'ouverture : acidité sur la molécule qui cède H⁺ (la courbe de pH vient à 21 s) ; estérification sur le mécanisme, puis le graphe selon le temps ;
  carbonyles : profil d'énergie au lieu des barres ; peptide : condensation Gly + Ala, puis rotation autour de C–N.
- **Théorie et exercices du chapitre 10** : M(H₂O) = 18,02 ; pKa 4,05 (3-chlorobutanoïque) et 2,86 (2-chlorobutanoïque) ; SN1, SN2 et E2 précisés pour les alcools.
- Petits défauts notés : saponification : le graphe reste « selon le temps » ; quelques dipeptides (Asp-Ala, Ser-Val…) où un C est caché un instant ; `qcm-plus.js` l. 140-142 : 18,015.

### 28/12, 19 h : maths BA1, chapitre 11, quatre simulations en ligne
- **En ligne : lot MD (4)** : um-c11-anniversaires, um-c11-e-interets, um-c11-ulam, um-c11-archimede. Trois versions, 2 commentateurs, relecteur scientifique,
  vérificateur : les 4 « publiables ». `test_sims` : cours entier, 83 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces quatre simulations : elles s'ouvrent maintenant sur une démo. Anniversaires : la salle se remplit depuis 1 personne (avant : n = 23),
  curseur jusqu'à 60 (avant : 100), tirages de 1 000 salles ; nombre e : 1 € sur un an, n = 1 (avant : 1 000 €, n = 12, 5 ans) ;
  Ulam : la spirale part de 1 (avant : carré complet de 101) ; Archimède : toujours 6 côtés, avec règle, loupe et escalier « π = 4 ? ».
- **Erreur corrigée** dans la théorie et l'exercice : c'est le périmètre (et non le demi-périmètre) d'un cercle de diamètre 1 qui vaut π. L'exercice s'appelle maintenant
  « Archimède : de l'hexagone au polygone à 24 côtés » : la progression étant rangée par titre, un élève qui l'avait déjà réussi le verra « non fait ».
- Petits défauts notés : anniversaires : le cumul s'affiche avant la fin du remplissage ; nombre e à 360 px : étiquette « intérêts des intérêts » absente à la limite.

### 28/12, 21 h : maths BA1, chapitres 1 à 5, 14 simulations en ligne
- **En ligne : lots MA (7) et MB (7)** : um-c01-reciproque, um-c01-transformations, um-c02-approche-continuite, um-c02-asymptotes, um-c02-croissances-comparees,
  um-c02-epsilon-delta, um-c02-valeurs-intermediaires ; um-c03-tangente-secante, um-c03-f-fprime, um-c03-newton, um-c03-taylor, um-c04-theoreme-fondamental,
  um-c04-aire-entre-courbes, um-c05-relaxation. Trois versions, 2 commentateurs, relecteur scientifique, vérificateur : 11 « publiables », 3 refusées pour une ligne chacune
  (approche, Taylor, aire), corrigées ensuite par le chef et revues sur captures. `test_sims` : cours entier, 83 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces simulations : elles s'ouvrent toutes sur une démo en boucle (24 à 32 s). Réglages d'ouverture changés :
  réciproque : x² sans restriction, x = 2 ; transformations : x(3 − x)² (avant : x²) ; approche : f(2) non définie au départ ; asymptotes : (x² + 5)/(x − 1), pied à coulisse ;
  croissances : x¹⁰ contre eˣ (avant : x⁵) ; epsilon-delta : (x³ − x²)/(x − 1) en 1 ; valeurs intermédiaires : température d'un matin (avant : cos x − x) ;
  tangente : écart |h| = 10⁻ᵉ ; f et f′ : x³ ajoutée ; Newton : x₀ de 0,3 à 3 ; Taylor : départ à T₁ ; théorème fondamental : cuve et tranche Δx ;
  aire : f et g échangées, donc l'intégrale vaut +4,5 (avant : −4,5) ; relaxation : café avec τ = 20 min (avant : k = −0,3).
- **Défis retirés** : Newton et aire entre courbes. Ils restent dans transformations et asymptotes.
- **Théorie** : ch. 1 (injective, et non « strictement monotone »), ch. 2 (« quand x → 0 » pour les limites remarquables, 0⁰ et ∞⁰ indéterminées, conditions sur m et p), ch. 4 (f continue),
  ch. 5 (pulsation, et non fréquence) ; exercice du ch. 3 : majoration de l'erreur (série alternée).
- Petits défauts notés : f, f′, f″ : le cercle de courbure en option coupe des étiquettes ; relaxation à 100 °C : le nombre touche le bord de l'afficheur ;
  valeurs intermédiaires à n = 20 : plus de graduation sur l'axe des heures.

### 28/12, 23 h : maths BA1, chapitres 6, 8 et 9, 8 simulations en ligne (maths BA1 terminées)
- **En ligne : lot MC (8)** : um-c06-equation-second-degre, um-c06-multiplication-rotation, um-c06-plan-complexe, um-c08-gauss-pas-a-pas, um-c08-inverse-resolution,
  um-c08-systeme-2x2, um-c09-polynome-caracteristique, um-c09-puissances-diagonalisation. Trois versions, 2 commentateurs, relecteur scientifique, vérificateur :
  6 « publiables », 2 refusées pour une ligne chacune (système 2 × 2, polynôme), corrigées ensuite par le chef et revues sur captures. `test_sims` : 83 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces simulations : elles s'ouvrent toutes sur une démo en boucle. Réglages d'ouverture changés : second degré : c de −5 à 13
  (avant : z² − 4z + 13, curseur limité à 12) ; plan complexe : 4 + 3i puis −4 + 3i (avant : 3 + 2i) ; multiplication : (3 + i)·i, (2 + i)(1 + i), (1 + i)⁴ ;
  Gauss : x + 2y = 8 et 3x − y = 3, puis trois plans, puis un système impossible (avant : 3 inconnues) ; système 2 × 2 : 2x − y = 3 et x + y = 3 ;
  inverse : A = [2 −1 ; −1 3], b = (5 ; 5) ; polynôme : [2 1 ; 1 2] puis un quart de tour ; puissances : clients [0,7 0,2 ; 0,3 0,8], x₀ = (320 ; 0).
- **Théorie et exercices corrigés** : ch. 6 (argument défini pour z ≠ 0, e^(−4π/3) ≈ 0,0152), ch. 8 (rang), ch. 9 (Leslie, facteur de croissance et taux distingués).
- Petits défauts notés : système 2 × 2 : droites presque parallèles hors du cadre ; une dizaine de figures de théorie et d'exercices (ch. 6, 8, 9) coupées à 390 px (anciennes).

### 29/12, 14 h : anciennes pages de chimie, 8 pages avec une scène animée en tête
- **En ligne : lots OC (4) et OA (4)** : configuration-electronique, tendances-periodiques, nomenclature-organique, isomerie-constitution ; ph-metre, predominance-pi,
  stoechiometrie-labo, le-chatelier. Deux versions, 2 commentateurs, relecteur scientifique, vérificateur : 5 « publiables », 3 refusées pour un point chacune (indice m_ℓ,
  sens de numérotation perdant, étalonnage du pH-mètre avec un seul tampon), corrigées ensuite et revues par le chef sur captures. `test_sims` : 22 pages, 0 problème.
- **Rien de supprimé** : la page garde son adresse, son titre, ses outils et ses cartes ; la scène neuve est au-dessus. « Recommencer », « Plein écran » et « Studio » agissent maintenant sur la scène.
- **Vidéos à refaire** si elles montrent le haut de ces huit pages : elles s'ouvrent toutes sur une démo en boucle (24 à 33 s). Les réglages par défaut des anciens outils n'ont pas changé.
- Textes corrigés dans les anciens outils : « octet externe s² p⁶ » (configuration) ; tableau d'équilibre en liste sous 570 px (le-chatelier).
- Petits défauts notés : quelques électrons croisent brièvement la ligne « Élément : période, groupe » ; nomenclature : un morceau de nom en vol croise un numéro (0,2 s) ;
  pH-mètre à 390 px avec NH₄Cl : « −20,0 » posé sur le pointillé. Onze autres anciennes pages ont sans doute la barre « Réglages » blanche en studio (à vérifier).

### 29/12, 17 h : anciennes pages de chimie organique, 5 pages avec une scène animée en tête
- **En ligne : lot OB (5)** : aromaticite, effets-electroniques, conformations, substitution-elimination, carbonyles-derives. Deux versions, 2 commentateurs, relecteur scientifique,
  vérificateur : 1 « publiable », 4 refusées pour des points courts (nombre d'électrons π en avance, atomes coupés quand on tourne la molécule, couleurs d'un ancien outil écrasées,
  « à chaud » contre « à 25 °C », Cl⁻ posé sur un CH₃), corrigées ensuite et revues par le chef sur captures. `test_sims` : 22 pages, 0 problème.
- **Vidéos à refaire** si elles montrent le haut de ces pages : elles s'ouvrent sur une démo en boucle (26 à 32 s). Aucun réglage par défaut changé.
- **Textes corrigés dans les anciens outils** : SN/E sur carbone secondaire : excès d'inversion (avant : « mélange racémique ») ; aromaticité : ce sont les orbitales p, et non les doubles
  liaisons, qui cessent d'être parallèles ; énergies de Newman avec « ≈ » ; hémiaminal (carbinolamine) ; charges : + en bleu, − en rouge partout. Chimie BA1, chapitre 10 : pKa de HCN = 9,31.
- Petits défauts notés : E2 du tertiaire : Br⁻ finit à 2 px d'un H ; éthanal + méthanol : « H⁺ passe de O à O » (mieux : « d'un O à l'autre »).

### 29/12, 17 h : anciennes pages de chimie, énergie et solutions, 3 pages avec une scène animée en tête
- **En ligne : lot OD, 3 pages sur 4** : cinetique, thermochimie, proprietes-colligatives (deux versions, 2 commentateurs, relecteur scientifique, vérificateur : « publiables »).
  La quatrième, diagramme-phases, est refusée au contrôle final (réglage libre : équilibres annoncés à côté des courbes) : en correction.
- **Vidéos à refaire** si elles montrent le haut de ces pages : elles s'ouvrent sur une démo en boucle (26 à 31 s). Aucun réglage par défaut changé.
- Cartes « Ce qu'il faut retenir » et « Pièges » de proprietes-colligatives et stoechiometrie-labo : elles ne réagissent plus au survol comme des boutons.

### 29/12, 17 h 15 : statistique BA1, chapitres 1 à 3, 5 simulations en ligne
- **En ligne : lot SA (5)** : us-c01-aberrante, us-c01-et-contre-es, us-c02-arbre, us-c02-anniversaire, us-c03-tests-successifs. Deux versions, 2 commentateurs,
  relecteur scientifique, vérificateur : les 5 « publiables ». `test_sims` : cours entier, 48 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces simulations : elles s'ouvrent toutes sur une démo en boucle (27 à 31 s). Réglages d'ouverture changés :
  valeur extrême : 10 patients de 10 à 85 min, curseur de 0 à 240, 85 par défaut (avant : 32 à 60, 60 par défaut) ; écart-type et ES : tension de moyenne 120 mmHg
  (avant : 100, sans unité), σ de 5 à 20 ; tests successifs : trois tests (avant : quatre) sur 10 000 personnes (avant : 100 000). Arbre et anniversaires : mêmes valeurs.
- Les tirages des démos sont fixes et annoncés comme tels dans la note ; au clic, vrai hasard.
- Petits défauts notés : valeur extrême : « s ≈ 0,0 min » quand les dix valeurs sont égales ; anniversaires : rien ne bouge entre 0,7 et 2,0 s ; ES à n = 400 : pile des moyennes très fine.

### 29/12, 17 h 30 : diagramme de phases en ligne, fin des 17 anciennes pages de chimie
- **En ligne : diagramme-phases** (lot OD, 4e page). Corrigé après le refus du vérificateur : en réglage libre, deux phases ne sont annoncées que sur la courbe exacte
  (eau à 1 atm : liquide à 99,5 °C, équilibre à 100 °C, gaz à 100,5 °C) ; 4 085 contrôles, 0 écart ; revu par le chef sur captures. Boucle de 27,7 s.
- Retouches dans cinetique (arrondi 0,0438) et thermochimie (nombre blanc rogné sur la barre TΔS°).
- À savoir : dans l'ancien outil du bas (déjà en ligne avant), la courbe solide-gaz de l'eau arrive presque à plat au point triple ; la scène du haut montre la bonne forme.

### 29/12, 17 h 45 : statistique BA1, chapitres 4 à 10, 6 simulations en ligne (fin des « à refaire » du cours)
- **En ligne : lot SB (6)** : us-c04-log-qq, us-c05-regression-moyenne, us-c05-biais-selection, us-c08-student-apparie, us-c09-fisher-effectifs-faibles,
  us-c10-correlation-contre-causalite. Deux versions, 2 commentateurs, relecteur scientifique, vérificateur : les 6 « publiables ». `test_sims` : cours entier, 48 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces simulations : elles s'ouvrent toutes sur une démo en boucle (26 à 32 s). Réglages d'ouverture changés :
  log-qq : 24 patients (avant : 300 ; 240 en option) ; régression : 100 patients en mmHg entiers (avant : 300) ; biais : l'ouverture montre le sondage devant la salle de sport
  (avant : le tirage au sort) ; café : tabac à trois niveaux, X en tasses par jour. Student apparié et Fisher : mêmes valeurs.
- Les tirages des démos sont fixes et annoncés comme tels, favorables compris (droite de Henry, Student).
- Petits défauts notés : biais : « −0,0 pt », « 1201 sondages » sans espace ; régression : « Remesurer » montre la 2e valeur du patient cerclé avant la fin de la chute ;
  Fisher : cliquer un patient vers 10 à 12 s modifie le tableau observé ; apparié : un rond tiré tout en haut passe sous son étiquette.

### 29/12, 19 h 45 : biologie BA1, chapitres 8 et 9, 4 simulations en ligne
- **En ligne : lot BB (4)** : ub-c08-gametogenese-embryon, ub-c08-caryotype, ub-c09-liaison-trois-points, ub-c09-risque-heredite. Deux versions, 2 commentateurs, relecteur
  scientifique, vérificateur : 1 « publiable », 3 refusées pour des points courts (nombre de cellules et de globules au curseur, arrondis de la carte mystère, défi 1 qui refusait
  une bonne réponse, titre en retard sur la naissance), corrigées ensuite (1 383 contrôles par largeur, 2 367 cartes, 0 écart) et revues par le chef sur captures.
  `test_sims` : cours entier, 58 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces quatre simulations : elles s'ouvrent toutes sur une démo en boucle (31 à 32 s). Réglages d'ouverture inchangés. Disparaissent :
  caryotype : les deux zygotes X et Y côte à côte (on choisit le spermatozoïde) ; trois points : les barres d'effectifs théoriques (un vrai tirage, l'effectif moyen en trait orange).
- **Corrigé par rapport à l'ancienne page** : l'ovocyte attend petit (environ 35 µm), puis grossit avant l'ovulation ; blastocyste à J5–J6, une soixantaine de cellules à J5.
- Petits défauts notés : à 390 px, quatre cellules à J2 dont une cachée derrière ; caryotype à 360 px : l'anneau de la cellule choisie est à 4 px du bord.

### 29/12, 20 h 20 : biologie BA1, chapitres 1, 2, 5 et 7, 5 simulations en ligne : FIN DE LA VAGUE 7
- **En ligne : lot BA (5)** : ub-c01-condensation, ub-c02-surface-volume, ub-c05-couplage-atp, ub-c07-maturation-arn, ub-c07-pcr-gel. Deux versions, 2 commentateurs, relecteur
  scientifique, vérificateur : 4 « publiables », condensation refusée (anneau coupé : liaison étirée à travers le cadre), corrigée ensuite (5,5 millions de contrôles, 0 écart) et
  revue par le chef sur captures. `test_sims` : cours entier, 58 pages, 0 problème.
- **Vidéos à refaire** si elles montrent ces cinq simulations : elles s'ouvrent toutes sur une démo en boucle (27 à 31 s). Réglages changés :
  couplage : ΔG°′ = 14,2 kJ/mol à l'ouverture (avant : 20), le profil d'énergie à billes et le second défi ont disparu ; PCR : à 30 cycles, 7,9·10¹¹ copies (avant : 6,6·10¹¹),
  une bande se voit à partir de 5 ng (avant : 10¹⁰ copies).
- **Bilan de la vague 7** : les 230 simulations « à refaire » de l'audit du 11/12 traitées à ce jour sont en ligne ; toutes celles de l'université sont faites
  (physique 6, chimie 45 + 17 anciennes pages, maths 26, statistique 11, biologie 9). Restent, sur les 1 254 de l'audit : 108 « à refaire » au lycée
  (biologie 45, maths 34, chimie 29) et 703 « à améliorer » (université 258, lycée 445). Au niveau : 443 (213 correctes + 230 refaites).
- **Consigne d'Enzo (29/12, 15 h 22) : s'arrêter ici.** Ne rien enchaîner sans nouvelle demande.

## Vague 8 (31/12/2026, soir) : lycée, simulations « à refaire »

Demande d'Enzo : maximum d'agents ce soir. Contrôle allégé (essais automatiques et planches regardées par le chef, sans les deux commentateurs) :
une relecture par `directeur-artistique-sfa`, `spectateur-reel-sfa` et `relecteur-scientifique-sfa` reste à faire sur ces pages.

- En ligne à 23 h 10 : `b3-c04-glycemie`, `b3-c08-van-helmont`, `b3-c09-cycle-carbone`, `b4-c01-comparer`, `b6-c10-azote`, `c4-c03-hydrate`.
- En ligne à 23 h 20 : `b3-c02-bioaccumulation`, `b3-c02-pyramides`, `b3-c08-test-iode`, `b4-c03-bain`, `b4-c08-caryotype`, `b6-c04-caryotype`, `b6-c06-selection-dirigee`, `b6-c07-sequences`, `b6-c09-competition`, `b6-c10-climat`, `c3-c03-carte`, `c4-c08-mer`, `c4-c09-echelle`, `c5-c10-constructeur`, `m3-c05-graphe`, `m3-c06-combinaison`.
- En ligne à 23 h 32 : `b3-c04-surface-intestin`, `b4-c02-visite`, `b4-c08-meselson`, `b5-c02-arc`, `b6-c01-testcross`, `b6-c03-arbre`, `b6-c04-mutation`, `b6-c05-pcr`, `b6-c06-antibiotiques`, `c5-c02-energie-liaison`, `c5-c06-hess`, `c6-c06-ion-commun`, `c6-c06-melange`, `c6-c06-selective`, `c6-c10-chimie-verte`, `c6-c10-engrais`, `m3-c01-priorites`, `m3-c02-parking`.
- En ligne à 23 h 43 : `b3-c02-pyramide-energie`, `b3-c10-bioindicateur`, `b3-c09-lynx-lievre`, `b4-c09-mutation`, `b4-c02-secretion`, `b4-c07-plante`, `b5-c07-meiose`, `b5-c07-brassage`, `b6-c03-daltonisme`, `b6-c09-logistique`, `b6-c10-chaine`, `c3-c06-solubilite`, `c4-c06-guide`, `c4-c07-cloche`, `c4-c07-melange`, `c4-c09-fort-faible`, `c5-c09-temperature-pression`, `c5-c06-combustibles`, `m3-c04-graphe`, `m3-c06-troiscas`, `m3-c05-signe`.
- En ligne à 23 h 47 : `b3-c07-coupe-feuille`, `b6-c05-electrophorese`, `b6-c02-dihybride`, `b6-c09-niches`, `b6-c07-speciation`, `c4-c08-teinte`, `c5-c05-diagramme`, `c5-c10-raffinage`, `c5-c08-constante-k`, `m3-c06-intersection`.
- Mode cinéma (ancien mode studio, `kit/sfa-shell.js` et `.css`) en ligne le 01/01/2027 à 0 h 25 : `?cinema`, `?cinema=9x16` ; `?studio` marche toujours. Essayé sur 4 pages de chacun des 24 dossiers (96 pages, 0 problème), test complet des cours à faire. Fluidité de l'enregistrement à vérifier sur un vrai ordinateur ; Safari non testé. Reprises des lots B4, B7, B8, B9, B11, B15, B16, C8, C10, M2, M3 (dernières retouches et vignettes).
- En ligne à 0 h 28 : `b4-c02-specialisees`, `b6-c03-recombinaison`, `b6-c08-hominisation`, `c5-c05-melange`, `c5-c10-nomenclature`, `c4-c10-melange`, `c6-c10-etiquette`, `m3-c08-carres`, `m3-c09-thales`, `m4-c01-transformations`, `m4-c01-resolution`, `m4-c04-bicarree`, `m4-c10-classes`, `m4-c10-trompeur`, `m6-c07-anscombe`.
- En ligne à 0 h 40 le 01/01/2027 : `m3-c07-construction`, `m3-c07-paralleles`, `m4-c02-identification`, `m4-c02-polynome-graphe`, `m4-c05-distance-arret`, `m4-c05-parabole-signe`, `m4-c05-tableau-produit`, `m4-c05-domaine-racine`, `m4-c10-boites`, `m5-c02-credit`, `m6-c02-etude`, `m6-c06-gauss`, `m6-c08-pascal`, `m6-c09-arbre`, `b6-c07-arbre`, `c6-c08-nernst`.
- En ligne à 0 h 50 le 01/01/2027 : `m5-c07-appariement`, `m5-c08-ondes`.
- En ligne à 0 h 35 le 01/01/2027 : `m5-c05-regles` ; reprises finales des lots M8 et M10. Les 105 simulations du lot sont en ligne.
- Relecture scientifique biologie 3e à Première faite : 18 corrections en ligne ; reste, à trancher par Enzo : « consommateur I, II, III » (usage belge) ou « primaire, secondaire, tertiaire » dans tout le cours de 3e.
- Relectures scientifiques de la vague 8 faites (biologie, chimie, maths) : 80 corrections en ligne. Restent à trancher : HO⁻ ou OH⁻ dans tout le cours de Seconde ; définition des quartiles dans `4e/theo-10.js` et `exos-10.js` (médiane des moitiés) contre celle de `m4-c10-boites` ; titre `m4-c05-domaine-racine` (« Ensemble de définition »).
- 33 étiquettes internes « Niche utile » remplacées par « Pour aller plus loin » ; quatre étiquettes « Défi » de chimie remplacées (règle 7). Des boutons « Défi suivant » restent dans d'anciennes pages de chimie : à traiter avec les « à améliorer ».
- **Vidéos à refaire** si elles montrent ces 105 pages : elles s'ouvrent toutes sur une démo en boucle (24 à 32 s). Reel concerné connu (liste du 21/11) : **Reel 29** (`c5-c06-combustibles`) ;
  les reels 62 à 116 sont à vérifier avec leur PDF. Réglages d'ouverture changés :
  - Biologie : `b3-c04-glycemie` (départ à 0 min), `b3-c02-pyramides` (nouvelles données), `b3-c10-bioindicateur` (rejet de 80 % au point de rejet), `b4-c01-comparer` (les trois cellules),
    `b4-c08-caryotype` (46,XY puis 47,XY,+21), `b4-c08-meselson` (génération 0), `b5-c02-arc` (genou), `b5-c07-meiose` (crossing-over activé), `b6-c04-caryotype` (paire, parent, division, gamète),
    `b6-c05-pcr` (1 copie, 100 %), `b6-c06-selection-dirigee` (écart-type 1 mm, 8 générations), `b6-c06-antibiotiques` (2 résistantes sur 400), `b6-c07-sequences` (nouvelles séquences, v = 7·10⁻⁹),
    `b6-c07-speciation` (N = 20), `b6-c07-arbre` (lézard et pigeon), `b6-c08-hominisation` (7 Ma), `b6-c09-competition` (exclusion), `b6-c09-niches` (hauteurs), `b6-c10-climat` (nouveau modèle).
  - Chimie : `c3-c06-solubilite` (sel, 20 °C, 0 g), `c4-c08-mer` (1 L), `c4-c08-teinte` (g/L, 11,5), `c4-c09-echelle` (café et citron), `c5-c02-energie-liaison` (350 pm), `c5-c05-melange` (eau à 80 °C),
    `c5-c06-hess` et `c5-c06-combustibles` (1 g de chacun), `c5-c08-constante-k`, `c5-c09-temperature-pression` (N₂O₄, 25 °C, 1 bar), `c5-c10-raffinage` (four à 350 °C), `c5-c10-nomenclature` (3-méthylhexane),
    `c6-c06-ion-commun` et `c6-c06-melange` (PbI₂), `c6-c06-selective` (0 mL), `c6-c08-nernst` (pile Daniell, 1 mol/L), `c6-c10-chimie-verte` (rendement 100 %), `c6-c10-etiquette` (nouveaux flacons).
  - Maths : `m3-c01-priorites` (2 + 3 × 4), `m3-c02-parking` (3 h 30), `m3-c04-graphe`, `m3-c05-graphe`, `m3-c06-*`, `m3-c07-construction` (AB = 8, 40°), `m3-c09-thales` (escabeau), `m4-c01-*`, `m4-c04-bicarree` (c = 4),
    `m4-c10-*`, `m5-c02-credit` (200 000 € à 3 % sur 20 ans, mensualités), `m5-c05-regles` (x = 2), `m6-c02-etude` (médicament), `m6-c06-gauss` (nouveaux systèmes).
- Titres modifiés sur une trentaine de pages (les `id` et les URL ne changent pas).
- Palette de nuit automatique en mode cinéma (`secondaire/_lib/sfa-sec.js`, règle dans `GUIDE.md`) : 840 pages des cours à moteur sur 1 074 ; 39 gardent leurs couleurs, 191 ont déjà la leur. `{studio:false}` la refuse. Restent claires : `b6-c05-profil`, `b6-c02-explosion`, `b6-c08-domaine`, `b3-c02-regime-surface`, les pages de physique BA1 sans thème sombre.
- `b3-c09-cycle-carbone` : nouveau modèle (stock déjà absorbé), 608, 499 et 390 ppm en 2125 ; « modèle simplifié ».
- **Style : on garde le style actuel** (Enzo, 01/01/2027). Trois autres styles essayés à part (trait de lumière, croquis au crayon, plongée) sont écartés ; rien n'a été mis sur le site.
- Vague 9 (01/01/2027, demande d'Enzo de 1 h 09 : ne pas s'arrêter), améliorées et en ligne : d-riv-e, ph-reseau-vasculaire, labo-fonctions, longueur-onde-periode, energie_ressort, reflexion-miroir, us-c01-histogramme, us-c03-tableau, us-c06-interpretation-ic, uc-L01-reactif-limitant, ch-bombe-calorimetrique, org-rotation-liaison-pi.
- Vague 9, suite : ub-c01-gaz-sang, ub-c02-centrifugation, uc-c01-bohr, um-c01-cyclometriques, um-c04-auc-pharmaco, um-c06-racines-nieme, chaine-oscillateurs, charge-champ-uniforme, el-energie-assemblage.
- Vague 9, suite : ub-c02-voie-secretion, ub-c03-nernst, ub-c04-homeostasie-retroaction, ch-de-broglie, ch-especes-reactives-oxygene, potentiel-travail, Conducteur, frottement-coef ; retouche après commentaires : b6-c05-electrophorese.
- Vague 9, suite : ub-c03-goldman, stabilite-equilibre, deux-cubes-immerges, plan_incline, trigonometrie, us-c02-venn, us-c03-roc, us-c06-student-contre-normale ; retouche après commentaires : b6-c06-selection-dirigee.
- Vague 9, suite : uc-c02-electronegativite, um-c05-oscillateur, Travil, circuits-serie-parallele, ph-spectrometre-masse, MRUA ; retouches : um-c01-cyclometriques, b3-c02-bioaccumulation, b3-c02-pyramide-energie, b3-c04-glycemie. Essai automatique complet du site le 01/01 à 2 h 08 : 1 214 pages, 0 problème.
- Vague 9, suite : ub-c01-acides-gras-fluidite, uc-L06-piston-3d, ch-regle-gamma-ph, org-echelle-pka-organique, um-c06-euler-exponentielle, kepler, archimede, us-c04-binomiale, us-c05-tcl, us-c06-ic-largeur, us-c06-ic-proportion-sondage ; retouches après commentaires : b3-c09-cycle-carbone, b3-c09-lynx-lievre, b6-c01-testcross, b6-c02-dihybride, b6-c07-sequences.
- Vague 9, suite : ub-c04-cascade-amplification, forces-l-ctrostatique-, loupe-microscope, poiseuille, projectile, us-c04-poisson. Vague arrêtée par la limite d'utilisation dans la nuit du 01/01 : 60 pages améliorées sur 589, 10 retouches sur 56 au lycée. À reprendre : lots P1 à P12, C1 à C5, B1 à B4, S1, S2, S4, M1 à M3, R1 à R8 ; étiquettes superposées à la dernière scène de uc-c02-electronegativite ; relecture scientifique des 60 pages.
- Vague 10 (01/01/2027, décision d'Enzo : garder les styles actuels et ajouter « manuel » et « maquette » un peu partout), modèles en ligne : p6-c04-ligne-ht (maquette ; tension d'ouverture 400 kV au lieu de 380, « défi » remplacé par le bouton « Perdre exactement 1 % »), m4-c03-abc (manuel ; mêmes réglages).
- p6-c04-ligne-ht : la maquette se tourne et se penche (glisser), demande d'Enzo de 10 h 40 ; uc-c02-electronegativite : étiquettes séparées à la dernière scène.
- Vague 10, style manuel : c3-c08-ions, c5-c08-quotient, p5-c07-kepler. Relecture scientifique des pages de physique et de maths améliorées dans la nuit : 31 relues, 9 corrigées (loupe-microscope, chaine-oscillateurs, um-c04-auc-pharmaco, forces-l-ctrostatique-, deux-cubes-immerges, ph-reseau-vasculaire, longueur-onde-periode, frottement-coef, energie_ressort).
- Vague 10, style manuel : b5-c02-regle, ch-minimum-g, ub-c05-michaelis-menten, um-c07-produit-scalaire, m3-c03-pente, m5-c05-secante, b3-c03-surface-contact. Relecture scientifique des pages de chimie, biologie et statistique de la nuit : 29 relues, 9 corrigées (ch-bombe-calorimetrique, us-c01-histogramme, ub-c01-gaz-sang, uc-c02-electronegativite, ub-c01-acides-gras-fluidite, org-echelle-pka-organique, us-c06-ic-largeur, us-c06-ic-proportion-sondage, ub-c04-cascade-amplification).
- Vague 10, maquettes : c3-c01-distillation, c5-c09-haber, p5-c04-chocs, m3-c09-ombre ; manuel : champ-l-ctrostatique-, p3-c07-dessiner-force.
- Vague 10, maquettes : b5-c03-thermostat, ch-electrode-hydrogene, ub-c10-lotka-volterra, um-c05-logistique, p3-c03-hydraulique, m5-c06-sauveteur, b3-c10-eutrophisation.
- Vague 10 : son-decibels (maquette), c6-c02-equilibre, us-c10-droite-moindres-carres, p4-c02-profil, p6-c06-corde-onde, m4-c03-canonique, m6-c04-riemann (manuel).
- Vague 10 : c6-c05-titrage, p6-c06-ola, m4-c03-cloture (maquettes), b6-c02-khi2, c4-c01-neutralisation, pq-structure-fine-hyperfine-21cm, b4-c05-bilan (manuel).
- Vague 10 : b6-c08-miller, c4-c09-titrage, us-c03-prevalence, p4-c01-voiture, m6-c03-vitesse-trajet (maquettes), Relation-v-f, gaz-pressions-partielles (manuel). Aides : fond de page sans bande à 360 px, « glisse pour tourner » mieux écrit.
- Vague 10 finie (48 pages) : kirchhoff-deux-mailles, piles-electrolyse, pq-lorentz-horloges, b4-c05-facteurs ; réglage perdu au premier geste corrigé sur m4-c03-abc, ch-minimum-g, ub-c05-michaelis-menten, p5-c07-kepler.
- Relecture scientifique des 48 pages de la vague 10 : 30 pages corrigées (textes). secondaire/_lib/sfa-sec.js : pendant une démo, le premier geste sur un curseur n'est plus perdu (18 pages touchées). Style : aides v3, Q.cadre.
- Vague 11 : Travail-gravite (style 3) ; retouches b6-c02-khi2, b6-c08-miller, pq-lorentz-horloges, p4-c01-voiture. CLAUDE.md : règle « plateforme d'éducation », 3 styles écartés.
- Vague 11 : yung (maquette ; réglages en unités SI : d = 0,20 mm, λ = 650 nm, D = 2,0 m), onde-stationnaire-somme (manuel) ; retouches champ-l-ctrostatique-, c3-c08-ions, p5-c07-kepler, m5-c05-secante, m5-c06-sauveteur.
- Vague 11 : lentille-image (maquette), Amortissement (style 1), MCUA (scène gardée, démo) ; retouches yung, son-decibels, Relation-v-f, ub-c05-michaelis-menten, p5-c04-chocs.
- Vague 11 : el-interface-dielectrique, Bernouilli- (maquettes), diagramme-forces (manuel), oeil, potentiel-electronvolt (style 1) ; retouches c3-c01-distillation, p6-c06-corde-onde.
- Vague 11 : radioactivite, impulsion (maquettes), action-reaction (scène gardée) ; retouches kirchhoff-deux-mailles, ub-c10-lotka-volterra, p6-c06-ola, m6-c04-riemann.
- Vague 11 : pendule-2D-3D (maquette), resistance-pouillet-joule (manuel), bulles-laplace (style 1) ; retouches Amortissement, c4-c01-neutralisation, us-c10-droite-moindres-carres, m6-c03-vitesse-trajet.
- Vague 11 : condensateurs-serie-parallele, courant-alternatif (manuel), -n-rgies (style 1) ; retouches c4-c09-titrage, gaz-pressions-partielles, us-c03-prevalence, m3-c03-pente, b3-c03-surface-contact.
- Vague 11 : chariot-poulie (maquette), Oscilateur, ph-biceps-avant-bras, regle-main-droite (style 1) ; retouches c5-c08-quotient, piles-electrolyse, um-c07-produit-scalaire, b3-c10-eutrophisation.
- Vague 11 : Resonance (maquette), circuit-rc (manuel), el-dipole-loin, ph-astigmatisme, ph-puissance-corps (style 1) ; retouches c5-c09-haber, m3-c09-ombre, b4-c05-bilan.
- Vague 11 : ph-champ-g-interieur (manuel), centre-de-masse- (scène gardée) ; retouches c6-c02-equilibre, ch-minimum-g, um-c05-logistique, m4-c03-canonique, b4-c05-facteurs ; finitions de 8 pages publiées plus tôt.
- Vague 11 : ph-puissances-de-dix, ph-timbre (manuel), energie-exemples (style 1) ; retouches b5-c02-regle, c6-c02-equilibre, c6-c05-titrage, p3-c07-dessiner-force, m4-c03-canonique, m4-c03-cloture.
- Vague 11 : ph-diagramme-energie, refraction (maquettes) ; retouches b5-c03-thermostat, ch-electrode-hydrogene, p3-c03-hydraulique, m3-c03-pente.
- Vague 11 : lewis-vsepr (manuel), moment_de_force, uc-c03-dipole-champ (maquettes), org-aldolisation-3d (3D gardée) ; retouches pq-structure-fine-hyperfine-21cm, p4-c02-profil.
- Vague 11 : ch-corrosion-goutte (maquette), ch-charge-effective, org-ordre-synthese-aromatique, ph-dilatation (manuel), org-basicite-amines-3d, gaz-piston (scènes gardées). Les 48 retouches de la vague 10 sont finies. Test complet du site à 13 h 19 : 0 problème.
- Vague 11 : ph-irm-principe, loi-de-lenz, titrage-tampon (maquettes), uc-c07-mecanisme-etape-lente, ch-force-acide-structure (manuel), ub-c01-3d-helice-alpha (3D gardée).
- Vague 11 : pq-chambre-brouillard (maquette), ub-c01-capacite-tampon, org-tautomerie-ceto-enol (manuel), uc-L15-isomeres-alcanes-3d, org-ouverture-epoxyde-3d, org-chimioselectivite-reducteurs (3D gardée). pq-zoom-matiere-interactions refusée, à reprendre.
- Vague 11 : org-nad-hydrure-3d (maquette), ub-c05-allosterie, org-intermediaire-tetraedrique-3d (manuel), ch-echelle-atome, collisions (style 1).
- Vague 11 : ub-c03-transporteur-saturation (maquette), org-plan-amide-ramachandran (manuel), pq-zoom-matiere-interactions, stereochimie-3d, org-ozonolyse, ub-c05-inhibition-enzymatique (style 1).
- Vague 11 : ub-c04-propagation-myeline, org-polyalkylation-amines (maquettes), ch-kirchhoff, pq-masse-reduite-hydrogenoides (manuel), uc-L18-sn1-racemisation, ub-c02-3d-cellule-organites, ub-c06-jeune (style 1).
- Vague 11 : ub-c04-potentiel-action, forces-magn-tique-sur-fils- (manuel).
- Vague 11 : ub-c06-photosynthese (maquette), ub-c03-diffusion-fick (manuel), org-bromonium-3d, org-snar-meisenheimer, pq-helium-ortho-para, ub-c06-bilan-glucose (style 1).
- Vague 11 : ub-c06-chimiosmose (maquette), ub-c10-hardy-weinberg (manuel), org-polyosides-3d, ub-c04-synapse-sommation, ub-c08-3d-mitose-fuseau, us-c02-frequence (style 1).
- Vague 11 : org-grignard-preparation, ub-c10-derive (maquettes), ub-c06-vis-cycle-krebs, us-c07-test-conformite-moyenne (manuel). Relecture scientifique des 42 pages de physique BA1 : 15 corrections sur 9 pages.
- Vague 11, lots W16 à W27 : 37 pages (biologie, statistique, maths, condensat). Relectures scientifiques chimie (28 corrections, 21 pages) et biologie (37 corrections, 22 pages).
- Vague 11 : um-c10-gradient-directionnelle, um-c11-galton, um-c11-konigsberg, ma-series-sommes-partielles, p3-c07-balance-orbite (maquettes), p3-c09-atmosphere, p4-c01-moyenne (manuel), um-c11-mobius, um-c11-phyllotaxie, p3-c01-electroscope, p3-c02-microscope, p4-c01-rattrapage.
- Vague 11 : um-c10-lagrange, um-c11-logistique, ma-suite-bande-epsilon, p3-c01-polarisation (manuel), p3-c03-multimetre, p3-c09-liquide (style 1). Relecture scientifique statistique et maths : 57 corrections, 22 pages.
- Vague 11 : um-c11-brachistochrone, p3-c02-atelier, p4-c01-referentiel (maquettes), um-c11-taylor, p3-c03-points, p4-c05-valise (manuel), um-c11-jeu-du-chaos, ma-injective-surjective (style 1).
- Vague 11 : um-c11-buffon, ma-elasticite-demande, p3-c03-pile-citron, p3-c10-aile, p4-c03-astres, p4-c05-plan-incline ; retouche ph-astigmatisme.
- Vague 11 : ma-quantificateurs-ordre, ma-accroissements-finis, p3-c02-court-circuit, p3-c10-bateau, p4-c03-lancer-vertical ; retouches pendule-2D-3D, el-interface-dielectrique.
- Vague 11 : um-c11-collatz, um-c11-marche-aleatoire, p3-c04-code-couleur, p3-c10-ludion ; retouches potentiel-electronvolt, MCUA, circuit-rc.
- Vague 11 : ma-sup-plafond (manuel), p4-c02-freinage (maquette), p4-c02-dragsters, p4-c03-tube-vide, p4-c05-sankey ; retouches Oscilateur, Resonance, diagramme-forces.
- Vague 11 : p3-c06-joule, p4-c04-lancer-energie (maquettes), ma-integrale-impropre (manuel), um-c11-epicycles, p3-c02-materiaux, p4-c06-pendule-frottement ; retouche lentille-image.
- Vague 11 : p4-c04-pendule ; retouches org-plan-amide-ramachandran, ch-kirchhoff, oeil, impulsion, ph-biceps-avant-bras, ph-champ-g-interieur, ph-irm-principe, forces-magn-tique-sur-fils-. Université : toutes les pages à améliorer sont refaites.
- Vague 11 : p4-c06-perpetuel, p5-c01-cables, p5-c03-fusee ; retouches org-bromonium-3d, org-chimioselectivite-reducteurs, org-intermediaire-tetraedrique-3d, bulles-laplace, courant-alternatif, collisions.
- Vague 11 : p4-c06-rebonds, p4-c08-se-voir-entier ; retouches titrage-tampon, ph-diagramme-energie, ph-puissance-corps.
- Vague 11 : p4-c09-fenetre-snell (maquette), p5-c07-terre-lune (manuel), p5-c04-airbag ; retouches uc-c03-dipole-champ, el-dipole-loin.
- Vague 11 : p4-c07-ombre, p5-c01-remorqueurs, p5-c06-pierre, p6-c01-aimant-boussoles ; retouches uc-c07-mecanisme-etape-lente, Resonance, oeil, Oscilateur.
- Vague 11 : p5-c04-canon, p5-c06-rupture, p6-c01-fil-boussoles (maquettes), p4-c09-fibre, p5-c02-nappe, p5-c08-charge-essai ; retouche moment_de_force.
- Vague 11 : p4-c07-eclairement (maquette), p5-c02-poutre, p5-c08-condensateur, p6-c02-particule-champ (manuel) ; retouches org-grignard-preparation, org-ordre-synthese-aromatique, org-snar-meisenheimer, pq-zoom-matiere-interactions, pq-helium-ortho-para, org-chimioselectivite-reducteurs.
- Vague 11 : p4-c09-prisme, p5-c04-patineurs, p5-c08-millikan, p6-c01-solenoide (style 1) ; retouches uc-L18-sn1-racemisation, org-ouverture-epoxyde-3d, ub-c01-capacite-tampon, ub-c08-cycle-controle.
- Vague 11 : p5-c02-train, p5-c09-accelerateur (maquettes), p5-c06-virage (manuel) ; retouches org-tautomerie-ceto-enol, org-chimioselectivite-reducteurs, ub-c03-diffusion-fick, ub-c03-transporteur-saturation, ub-c09-groupes-sanguins. Lots T6, T7, T9 finis.
- Vague 11 : p4-c07-eclipses, p4-c10-oeil-lunettes, p6-c02-moteur-cc, p6-c01-boussole-terre, p6-c02-rail-laplace ; retouches ub-c04-potentiel-action, ub-c09-polygenique.
- Vague 11 : p5-c05-golf, p5-c06-rotor, p5-c09-rc ; retouches org-nad-hydrure-3d, ub-c04-synapse-sommation, ub-c10-derive, um-c11-collatz.
- Vague 11 : p4-c07-phases, p6-c02-spectrometre ; retouches ub-c10-selection, us-c09-paradoxe-de-simpson, um-c11-konigsberg, p5-c07-terre-lune, p5-c09-accelerateur, ub-c05-inhibition-enzymatique, p5-c03-fusee, p5-c04-airbag, p6-c01-solenoide.
- Vague 11 : p5-c05-tir, p5-c07-newton, p6-c03-aimant-bobine, -aimant-tube, -alternateur, -lenz, p6-c04-oscilloscope, -transformateur, p6-c05-amortissement, -masse-ressort, -pendule, -resonance, p6-c06-stationnaire, p6-c07-decibels, -doppler, -generateur, -tuyau, p6-c08-polariseurs, -young-reseau ; retouches finies des lots T10 à T13 (biologie, statistique, maths BA1).
- Décision d'Enzo (18 h 48) : barre sur les vecteurs (aide M.nomvec, p5-c02-train, p5-c08-charge-essai). Vague 11 : m3-c01-carre, m3-c06-poules, m3-c09-echelle, m4-c01-devine, m4-c04-formule, m4-c07-triangulation. Relecture scientifique de 89 pages de physique du lycée : 40 corrections, 25 pages.
- Vague 11 : p6-c09-bohr, m3-c08-dissection, m3-c09-semblables, m4-c08-somme (manuel), p6-c10-echographie, m3-c01-tuiles, m4-c01-lecture, m4-c06-manege (maquettes), p6-c09-decroissance, p6-c10-radiographie, m3-c07-pavage, m4-c04-nombre-or ; retouches p4-c05-valise, p3-c02-atelier.
- Vague 11 : m3-c02-machine, m3-c03-deuxpoints, m3-c04-levier, m3-c08-spirale, m3-c08-encadrement, m3-c10-cercle, m4-c02-ruffini ; retouche p3-c02-court-circuit.
- Décision d'Enzo (19 h 09) : flèche au lycée, barre à l'université (aide M.nomvec, choisie d'après l'adresse). Vague 11 : p6-c09-rayonnements, m3-c02-vase, m3-c04-magie, m3-c10-pente, m4-c06-cercle, m4-c08-translation ; retouche p4-c07-eclairement.
- Vague 11 : m3-c03-tarifs, m3-c05-tolerance, m4-c03-trois-points (maquettes), m3-c05-test ; retouche p3-c02-materiaux. Lots W49, W51, W52 finis.
- Vague 11 : m3-c03-ab, m3-c10-clinometre ; retouches p3-c09-atmosphere, p4-c07-eclipses, p5-c01-remorqueurs, p5-c07-terre-lune, p5-c08-millikan, p5-c09-rc, m4-c08-somme, m4-c08-translation. Lot W50 fini.
- Vague 11 : m3-c10-rapports, m4-c04-delta, m4-c06-enroulement, m4-c08-chasles (maquette), m4-c09-angle-inscrit (manuel) ; retouche p6-c02-rail-laplace. Lot W54 fini.
- Vague 11 : m5-c01-composee ; retouches p3-c10-ludion, p5-c03-fusee, p5-c04-airbag, p5-c04-patineurs, p6-c03-aimant-bobine, p6-c03-alternateur, m3-c09-echelle. Lots W53, W56, W57 finis.
- Vague 11 : m4-c06-angles-associes, m4-c07-triangle, m4-c07-equation-trigo (manuel), m4-c07-forces (maquette), m4-c07-cas-ambigu, m4-c08-colinearite ; retouche p6-c03-lenz.
- Vague 11 : m4-c09-ellipse, m5-c02-escalier-boule (maquettes), m5-c03-approche (manuel) ; retouches p4-c01-referentiel, p4-c07-eclipses, p5-c05-golf, p5-c05-tir, p6-c04-oscilloscope.
- Vague 11 : m5-c01-symetrie-reciproque, m5-c04-asymptotes (manuel) ; retouches p5-c06-rotor, p5-c08-charge-essai, p6-c01-aimant-boussoles, -fil-boussoles, -solenoide, -boussole-terre, p6-c02-moteur-cc, p6-c02-particule-champ, p6-c05-amortissement. Lot T16 fini. Site entier testé à 20 h : 0 problème.
- Vague 11 : m5-c01-restriction, m5-c04-continuite, m5-c06-boite (maquette) ; retouches p4-c02-freinage, p4-c03-astres, p6-c05-pendule, p6-c05-resonance. Lots W55 et T15 finis.
- Vague 11 : m5-c03-infini, m5-c09-section (maquettes), m5-c06-tangente-tourne (manuel), m4-c09-lieu ; retouches p4-c04-lancer-energie, p6-c07-generateur, p6-c07-tuyau.
- Vague 11 : m5-c04-croise, m5-c09-cavaliere (maquettes), m5-c03-indetermination, m5-c08-addition-cercle, m5-c08-equation, m5-c10-angle, m6-c02-exp-derivee, m4-c09-tangentes, m5-c01-homographique, m6-c01-famille (manuel), m4-c09-mediatrice, m5-c03-saut, m5-c06-cloture ; retouches p4-c05-sankey, p6-c03-alternateur, m5-c01-restriction, m5-c01-symetrie-reciproque. Lots W59 et T14 finis ; 143 démos jouées en entier : 0 erreur.
- Vague 11 : m5-c04-prolongement, m6-c03-famille (maquettes), m5-c07-famille (manuel), m5-c10-projection ; retouche p6-c08-young-reseau. Relecture scientifique de 64 pages de maths : 42 corrections, 29 pages. Lots W58, W60, T17 finis.
- Vague 11 : m4-c10-histogramme, m5-c09-cube-droites, m5-c09-gauches (maquette), m6-c03-reconstruire, m6-c04-aire-entre-courbes ; retouche m6-c03-famille.
- Vague 11 : m6-c04-revolution, m6-c06-melange (maquettes), m5-c05-vitesse, m5-c07-plan, m5-c10-distance, m6-c01-reciproque, m6-c09-grands-nombres. Lots W61, W62, W63 finis.
- Vague 11 : m6-c03-condition-initiale, m6-c05-droite-deux-points, m6-c06-parametre (manuel), m6-c09-test-medical (maquette), b3-c01-regimes (manuel).
- Vague 11 : m5-c10-travail, m6-c04-aire-algebrique, b3-c03-tube (maquettes), m6-c07-nuage-droite (manuel), b3-c05-air-inspire-expire. Lot W66 fini.
- Vague 11 : m6-c01-echelle-log, m6-c05-droite-plan, m6-c08-arrangement-combinaison (maquettes), m6-c10-binomiale (manuel), b3-c01-reseau, b3-c03-voyage-repas, b3-c05-effort. Lot W64 fini ; avis des deux commentateurs sur 70 pages de maths du lycée, 24 à retoucher (T18, T19).
- Vague 11 : m6-c01-demi-vie, b3-c01-retire-espece, b3-3d-villosite, b3-c05-thorax-modele (maquettes), b3-c07-comptage-stomates (manuel), m6-c05-plan-normal, m6-c08-galton, m6-c10-normale ; retouches m3-c03-ab, m5-c01-restriction, b3-c05-effort.
- Vague 11 : b4-c01-microscope (maquette), b3-c04-circuit, b3-c06-bilan, m6-c10-binom-normale (manuel), b3-c03-amylase, b3-c07-stomates ; retouche m5-c01-symetrie-reciproque. Lots W68, W70 finis.
- Vague 11 : b4-c03-pompe, b3-c07-transpiration (maquettes), b4-c01-zoom, m6-c05-plans-secants (manuel), m6-c02-croissance ; retouches m3-c03-tarifs, m3-c08-encadrement. Lots W65, W67 finis.
- Vague 11 : m6-c10-tcl, b3-c06-levures (maquettes), b3-c08-plante-aquatique, b4-c04-tph (manuel) ; retouches m3-c10-cercle, m5-c03-indetermination, m5-c03-saut, b3-c04-circuit. Lot W69 fini : les maths du lycée sont toutes refaites.
- Vague 11 : b3-3d-coeur, b4-c02-mito, b4-c04-substrat, b4-c05-spectre ; retouches m4-c01-lecture, m4-c04-delta, m5-c04-prolongement, b3-c04-circuit, b3-c06-levures. Lots W71, W72 finis.
- Vague 11 : b4-c03-diffusion, b4-c09-polysome (maquettes), b4-c07-cycle (manuel), b5-c01-seuil ; retouches m4-c04-nombre-or, m4-c06-manege, m5-c06-cloture.
- Vague 11 : b4-c05-phases, b4-3d-atp, b5-c01-myeline (maquettes), b3-c10-peche-durable (manuel), b4-c03-osmose, b4-c04-inhib, b4-c09-traduction ; retouche m4-c06-manege. Lot W73 fini : la biologie de 3e est toute refaite.
- Vague 11 : b4-c07-bilan (maquette), b4-c06-bilan, b4-c09-transcription (manuel), b5-c02-drogues, b5-c04-ectotherme ; retouches m4-c07-equation-trigo, m5-c07-famille, m5-c08-addition-cercle. Relecture scientifique des lots W58 à W69 : 32 corrections, 20 pages. Lot W74 fini.
- Vague 11 : b4-c04-lactase (maquette), b4-c10-adn, b5-c01-refractaire, b5-c04-fievre, b5-c05-vaccin (manuel) ; retouches m4-c08-translation, m4-c08-chasles, m3-c10-cercle, m4-c04-delta, m5-c01-composee, b4-c03-pompe. Lot W75 fini.
- Vague 11 : b4-c06-levures, b4-c07-mb, b5-c01-blocage, b5-c05-vih, b5-c08-gametes-age, b6-c01-abo ; retouche m5-c08-equation. Lot T18 fini.
- Vague 11 : b4-c06-effort, b4-c08-adn, b4-c10-cancer, b5-3d-synapse, b5-c03-diabete, b5-c04-temperature ; retouche m5-c09-cavaliere.
- Vague 11 : b4-c06-etapes, b5-c09-cycle, c3-c01-atelier (maquettes), b5-c05-collective, b6-c01-echiquier (manuel), b6-c03-ecaille ; retouches b4-c10-cancer, b5-c03-diabete, b4-3d-atp, b5-c01-refractaire. **Pause demandée par Enzo à 22 h 24, reprise demain** : agents arrêtés, lots en cours W78, W80 à W85 et T19.
