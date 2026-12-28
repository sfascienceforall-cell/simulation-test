# Complément maths BA1 (vague 7, 28/12/2026) · à lire après `vague7-unif.md`

**Le reproche de l'audit est le même partout : « courbes sur un repère nu, rien ne bouge, aucune mise en scène ».** Refaire = montrer l'IDÉE en mouvement, pas
redessiner le même graphe plus joli.

- **Une question concrète à l'ouverture** (« jusqu'où peut-on s'approcher ? », « combien d'intérêts si on capitalise à chaque instant ? »), une réponse en grand.
- **Un objet qui porte l'idée**, à côté ou dans le graphe : machine à fonction (entrée → sortie), miroir y = x pour la réciproque, curseur qui zoome vraiment
  (loupe continue), aire qui se remplit en même temps que la primitive monte, réservoir ou café qui refroidit, compte en banque, gens dans une salle, polygones qui se resserrent
  sur un cercle, plan qui se déforme sous une matrice, vecteur qui tourne. Style 3 (schéma 2D plat, sobre), jamais de décor enfantin.
- **Deux vues liées** : ce que fait l'objet et ce que trace la courbe avancent ensemble, avec la même couleur pour la même grandeur.
- **Le raisonnement se lit** : 2 à 4 étapes nommées (« je choisis ε », « je trouve δ », « ça marche pour tout x de la bande »), pas une formule posée d'un coup.
- **Le cas qui casse** : montrer aussi quand la propriété échoue (fonction non injective, Newton qui diverge, discontinuité, matrice non inversible, discriminant négatif).
- **Rigueur** : définitions et hypothèses exactes (intervalle, continuité, dérivabilité), notations du cours de BA1 belge (theo-NN.js), valeurs exactes quand elles existent
  (√2, π/4) à côté des décimales ; « ≈ » et « = » employés justement.
- **Formules dessinées** : fractions avec barre, racines avec barre, exposants et indices en vrais chiffres de Mulish, lettres de variables en italique si le cours le fait.
- **Glisser** dans le canevas le point, la borne, le vecteur, la droite ; bornes honnêtes (pas de division par zéro, pas de courbe qui traverse une asymptote).
- Contrôles : valeurs recalculées avec sympy ou mpmath sur des réglages non par défaut ; balayage étroit 360 à 420 px ; clics un par un ; 16,7 et 50 ms par image.
- Aides de dessin réutilisables (à copier) : `/home/claude/vague7/CF/src/labc.js`, `aid.js`, `bkv.js` (cartes, bandeau, graphes, vrais exposants, balayage étroit)
  et `/home/claude/vague7/CF/build.py` comme modèle d'assemblage. Niveau attendu : `universite/chimie/uc-c08-nernst-deltag`, `uc-c06-vant-hoff`, `universite/maths/um-c11-monty-hall`.
- Tests : `python3 kit/test_sims.py universite/maths --only <ids>` ; le cours de maths entier (83 pages) seulement par le chef.
