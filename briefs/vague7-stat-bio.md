# Complément statistique et biologie BA1 (vague 7, 28/12/2026) · à lire après `vague7-unif.md`

Reproche de l'audit : « figé, aspect tableur, curseurs seulement, petit objet dans un cadre vide ». Refaire = montrer le phénomène en train de se produire, avec un objet concret.

## Leçons des lots de maths (elles valent ici)
- Une question concrète en grand à l'ouverture, une réponse à la fin du geste, au même instant dans le bandeau et dans la carte ; jamais avant.
- Aucune étiquette posée sur un trait, une courbe ou un objet ; 10 px d'air entre un texte et le bord de sa carte ; aucune carte à moitié vide, pas de barres grises « qui chargent ».
- Aucun titre de moins de 1 s (texte exact, nombres compris) ; un verdict tient 2 s, image immobile ; boucle ≤ 32 s ; quelque chose bouge dès 0,4 s.
- « = » seulement devant une valeur exacte ; un arrondi ne rend jamais fausse une égalité écrite. Tirages au hasard : graine fixe dans la démo, vrai hasard au clic, et le dire.
- Après un réglage libre, « Lecture » et « Avancement » doivent repartir (voir `rejoue()` dans `/home/claude/vague7/CH/src/com.js`).
- Défis existants : tous réalisables, message « Réussi » juste (sinon les retirer).

## Statistique (public : étudiants de BA1 santé)
- Personnes, patients, tubes dessinés sobrement (silhouettes comme `um-c11-anniversaires`), pas de nuage de points nu. Données inventées, dites « fictives » dans la note ; aucune conclusion médicale, aucun médicament réel.
- Rigueur : probabilité contre fréquence, p-valeur (probabilité d'un résultat au moins aussi extrême **si H₀ est vraie**), intervalle de confiance (méthode qui contient la vraie valeur 95 fois sur 100), indépendance, corrélation.
- Vérifier avec scipy/numpy (installer si besoin) : p-valeurs exactes, quantiles, tirages refaits avec la même graine.

## Biologie
- De vrais objets du vivant, en volume sobre (cellules, membranes, chromosomes, ARN, gel), à l'échelle ou avec l'échelle dite ; mouvement continu et plausible ; vocabulaire du cours (theo-NN.js), termes exacts (5′ → 3′, chromatides sœurs, centromère).
- Génétique humaine : ton neutre et respectueux pour les trisomies et les syndromes ; « atteint », « porteur » ; aucune image caricaturale. Ce n'est pas un avis médical : une phrase dans la note si la page calcule un risque.
- Valeurs : ordres de grandeur des manuels, sources nommées dans le compte rendu.

## Aides à copier
`/home/claude/vague7/MD/src` (silhouettes, calendrier, tirages), `/home/claude/vague7/MB/src/aid.js` (graphes, étiquettes sans collision `M.lab`), `/home/claude/vague7/CH/src/com.js` (déroulement), `/home/claude/vague7/CE/src/pharma.js` (silhouette du corps),
`/home/claude/vague7/CG/src` (molécules 3D). Niveau attendu : `universite/maths/um-c11-anniversaires`, `um-c05-relaxation`, `universite/chimie/uc-c07-pharmacocinetique`.
