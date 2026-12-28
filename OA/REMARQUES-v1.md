# Lot OA : remarques sur la version 1, fusionnées et tranchées par le chef, 28/12 21 h
Notes (directeur / spectateur) : ph-metre 8,5/7,5 prêt ; predominance-pi 7,5/8,5 ; stoechiometrie-labo 7,5/7 ; le-chatelier 8,5/9 prêt. Science juste, points à compléter. Version 2 : captures dans /home/claude/vague7/OA/v2 après la dernière modification, compte rendu court.
Lignes de scene.js (assemblé) : corriger dans /home/claude/vague7/OA/src/, puis build.py.

BLOQUANT
1. PREDOMINANCE-PI, lysine, studio et 360 px : 16,2 s : le H⁺ part derrière la pastille « COOH » ; 21,5-24,8 s : « COO⁻ » mord sur un O : pastille 20 px plus haut, H⁺ dessiné après les étiquettes.
2. STOECHIOMETRIE, filtration (14,8-16 s) : le bécher verse alors qu'il est vide et se redresse en versant : incliner de 30° à 75°, surface du liquide au niveau du bec, vider sur toute la durée du jet, jet coupé au dernier volume, fond arrondi.
3. STOECHIOMETRIE, 12,65-14,2 s : tout arrive ensemble : 11,4 s n(BaCl₂) seule ; 13,4 s « limitant / en excès » et message ; 15,4 s « attendu », titre et barre ; 17,4 s filtre. Temps repris sur la fin (5,4 → 3,2), le filtre (4 → 3,4), l'étuve (3 → 2,6) : boucle 30,4 s.

SCIENCE, à corriger
4. Stoechiométrie l. 325 : « SO₄²⁻, limitant : il est entièrement consommé » (idem Ba²⁺) ; l. 276 et 325 : « Solide perdu (verre, transferts) », « Le reste est resté sur le verre ou a traversé le filtre » (le filtre est taré et pesé) ; l. 315 : écart < 0,5 % entre les deux quantités : « proportions stœchiométriques », sans « en trop » à la filtration ; ajouter le rinçage du précipité.
5. Predominance-pi l. 336 : pour Asp « ici, ce sont les deux premiers » ; l. 297 : « Zwitterion : une charge + et une charge − » ; l. 294 : « charge moyenne nulle » ; « 0,00 » dès pH 4,65 : « ≈ 0 » jusqu'au pI.
6. pH-mètre l. 387 : si pH < 4 : « La mesure est sous 4,00 : on prolonge la droite. Pour un acide plus fort, ajoute un tampon plus acide (pH 1,68). » ; l. 333 : « Étalonné : tu peux lire le pH » ; note : tension mesurée entre l'électrode de verre et une référence dans la même sonde, les H⁺ ne traversent pas le verre.
7. Le Chatelier l. 251 : température arrondie (K = 21,4 correspond à 329,2 K, pas 329) : T.set(Math.round(…)), aussi dans l'animation du bouton « Chauffer » ; l. 302 « temps (ralenti) » ; l. 305 « K sans unité, concentrations en mol/L (c° = 1 mol/L) » ; l. 250 : « 2 NO₂ → N₂O₄ libère de la chaleur » et, à la compression, « vers le côté qui a le moins de moles de gaz » ; 12,07 s : « Q = K = 173 » ne passe plus à 172 avant de chauffer.

RYTHME ET IMAGE, à corriger
8. pH-mètre : 15,5-28,6 s presque figé : « la tension monte » à 13,9 s (U de 148,6 à 182,9 mV), couper la fin ; « enregistré : … » 1,5 s ; « pH = ? » 1 s au moins ; studio : « +148,6 » hors de la droite ; béchers 15 % plus grands.
9. Predominance-pi : question 1,6 s ; étroit : « 96 % Gly⁺ » ; « Gly± » et « Lys± » seulement si la bande est assez large ; « force électrique » gardé en studio.
10. Stoechiométrie : 390 px : « Combien de BaSO₄ aura-t-on ? » ; « 2+ » hors de la bille ; studio : nom de l'étape active ; « 0,200 mol/L » 1 s au moins.
11. Le Chatelier : studio : « incolore » sous N₂O₄ ; disques NO₂ plus foncés à chaud ; dernière image plus courte ; page : trait vert du curseur et valeurs « 40 mL », « 298 K » mal placés pendant la démo (1280 et 390 px).
12. Sous-titre de chaque page : ajouter une phrase courte sur la scène (le titre ne change pas ; ph-metre : « Étalonne la sonde avec deux tampons, puis mesure. »).
