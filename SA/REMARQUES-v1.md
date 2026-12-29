# Lot SA, remarques sur la version 1 (29/12/2026)
## Relecteur scientifique : aucun bloquant, lois et valeurs justes (lignes de src/)
FAUX
1. etes.js l. 41 : « la pile grandit, elle ne s'élargit pas » (l'étendue passe de 57 à 96 mmHg) → « les extrêmes s'écartent, mais l'écart-type reste stable » ; court : « l'écart-type reste stable ».
2. tests.js l. 29 : « maladie rare » pour 2 % → « maladie peu fréquente : 200 malades (en rouge) sur 10 000 ».
TIRAGES DE DÉMO : le dire honnêtement
3. anniv.js l. 94 : « Dans la démo, le groupe a été choisi : la première coïncidence y tombe juste à la 23e personne, ce qui n'arrive que dans 3 groupes sur 100 environ. Les 200 groupes sont toujours les mêmes et tombent tout près du calcul ; quand tu cliques, les tirages sont vraiment au hasard et s'en écartent davantage. »
4. etes.js l. 89 : « Dans la démo, les échantillons sont toujours les mêmes, choisis pour être représentatifs. Au hasard, avec 25 patients, s va le plus souvent de 11 à 19 mmHg : clique pour le voir. »
5. arbre.js l. 112 : « Dans la démo, les 500 tirages sont toujours les mêmes et tombent tout près du calcul ; quand tu cliques, ils sont vraiment au hasard : attends-toi à un écart d'un ou deux points. »
À PRÉCISER
6. tests.js l. 10-11 : terme du cours VPP : « la part de vrais malades (rouge), c'est-à-dire la VPP, grandit » ; « La VPP après un premier positif devient la « prévalence » du test suivant. »
7. tests.js l. 35 : sous « 3 positifs : plus de 99,9 % » : « mais 29 malades sur 200 ont été écartés en route ».
8. tests.js l. 88 : « ont été écartés par un résultat négatif » (accord au singulier).
9. tests.js l. 78 : « probabilité d'être malade (%), échelle log de la cote » ; zone verte sans légende : « plus de 95 % ».
10. arbre.js l. 41 : « 5/8 × 4/7 = 20/56 = 5/14 ».
11. arbre.js l. 112 : (6/10)² = 0,36 exact : `D.sg` comme pour P(2e rouge).
12. anniv.js l. 12 : « 365 jours équiprobables et des naissances indépendantes ».
13. aberrante.js l. 9 : « écart interquartile (EIQ) ».
IDÉES (si la place existe) : aberrante : 240 dépasse la barrière de Tukey (107,5) ; et-contre-es : barre ± ES de n = 25 en pâle ; anniversaire : « 253 paires, contre 23 avec toi ».
## Directeur artistique : 8 ; 7,5 ; 8 ; 8 ; 7,5 : aucune prête, 7 bloquants courts
BLOQUANT
14. ABERRANTE 5,5-18,7 s : réponse affichée trop tôt : la barre « moyenne ± s » est déjà centrée sur 58,5 (pivot encore à 43), « s ≈ 66,3 » se lit 10 s avant son titre : garder la barre d'origine (23,5) grisée, puis l'étirer à 18,7 s avec le titre.
15. ET/ES 7,5-10,2 s : texte faux (= point 1) : « l'écart-type, lui, reste vers 15 » ; la pile ne doit pas s'écraser quand les silhouettes deviennent des briques.
16. ET/ES 19,7-30 s : l'idée clé (12 moyennes) tient dans 30 px sous un graphe figé : masquer le graphe du bas et donner sa place à la pile des moyennes ; axe 80-160 (patients compris) ; accolade orange « ± 3,0 » sous la pile.
17. ARBRE 2,1-5,7 et 6,8-8,5 s : « 5 rouges sur 8 » : on compte 7 boules dont 4 rouges ; « 4 rouges sur 7 » : 6 dont 3 : laisser un rond pointillé rouge à la place de la boule sortie, pour compter 8 puis 7.
18. ANNIVERSAIRE, studio, 0-11 s : les 23 silhouettes sont toutes allumées dès n = 1 : absents à 25 % d'opacité sur fond sombre.
19. TESTS 9,7-19,7 s : on ne voit pas les faux positifs disparaître (les silhouettes changent de taille à chaque étage) : partout la taille de l'étage le plus serré, malades à gauche, la moitié droite se vide.
20. TESTS : zone verte sans nom (= point 9) : « 95 % et plus » dedans, ou la retirer.
DÉTAILS
21. ABERRANTE : 0-4 s tiers bas vide : masses 1,3 fois plus grandes, planche plus bas ; titre d'ouverture « Et si un patient attend 4 h ? » ; la barre finale descend sous 0 min (attente négative) : le dire en trois mots.
22. ET/ES : 5 s « une silhouette par patient » ; « s/√25 » : dessiner la barre de la racine.
23. ARBRE 26 s : les quatre barres touchent exactement leur trait (fait truqué) : graine avec un petit écart visible (1 à 2 points) ; pourcentages : « calcul : 35,7 % » et l'observé à part ; 0-8,5 s : carte du bas à moitié vide : la réduire, agrandir l'arbre.
24. ANNIVERSAIRE 20-28,6 s : 200 groupes dans une bande de 30 px sans légende : estomper les roues, doubler la bande, « 1 case = 1 groupe » ; studio : « cible : ta date, 1er mai » trop près du bord : version courte ; 11,3 s : date commune et deux personnes de la même couleur.
25. TESTS : foule de départ : points rouges = 9 à 10 % de la surface pour 2 % de malades : un tiers plus petits ; « × 47,5 » expliqué une fois « 0,95 ÷ 0,02 = 47,5 » ; 23,5 s : boucle « × 1 » décalée à droite du point.
## Spectateur : aberrante 8 prêt, et-contre-es 7 pas prêt, arbre 7,5 pas prêt, anniversaire 7 pas prêt, tests 8,5 prêt
BLOQUANT
26. ET/ES 10,2-19,6 s : « 4 fois plus de patients ? » ne reçoit jamais de réponse (`etes.js`, `titre`) : 10,1 s : « 4 fois plus : ES ÷ 2 environ », sous-titre « 100 patients : ES 3,0 → 1,5 ; s reste ≈ 15 » ; 15,1 s : « Encore 4 fois plus : encore ÷ 2 », sous-titre « 400 patients : ES ≈ 0,75 ; s ≈ 15,0 ».
27. ARBRE (= point 17) : 8 boules dès l'ouverture, puis cercle pointillé à la place de la boule sortie ; idem pour l'urne de 7.
28. ANNIVERSAIRE 12,9-20,1 s : le grand titre est un calcul, pas une réponse (`anniv.js`, `titre`) : « Un doublon : 50,7 % », sous-titre « 23 personnes : 1 − 0,493 » ; « Ta date : 6,1 % », sous-titre « une des 23 est née le même jour que toi : 1 − 0,939 » (attention : « au moins une des 23 »).
29. ANNIVERSAIRE, studio (= point 18).
DÉTAILS
30. ABERRANTE : 14,6 s « 8 sur 10 sous la moyenne » ; 23,1 s titre de fin « Valeur extrême : prends la médiane » ; l'image bouge peu de 10,8 à 27 s (réglé par le point 14).
31. ET/ES : 26,1 s « L'ES : l'écart-type des moyennes » ; 21-26 s : garder les noms « écart-type s » et « ES » sur les barres.
32. ARBRE vers 21,3 s : « tes 15 paires : tires-en plus pour comparer » : seulement en mode libre.
33. ANNIVERSAIRE : 4,6 s « De plus en plus de dates prises » ; gagner 1 s sur 4,6-11,2 s (réponse avant 12 s) ; les points lancés passent sur les textes et sur le nombre au centre : autre trajet.
34. TESTS : « 1 test positif : 49 % malades » (idem 2 et 3) ; garder « (malades / sains) » après « cote » à 390 px et en studio.
