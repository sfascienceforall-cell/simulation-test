# Lot BB, remarques sur la version 1 (29/12/2026)
## Directeur artistique : gamétogenèse 8, caryotype 8,5, trois points 7,5 : pas prêts (6 bloquants courts) ; hérédité 8,5 : prêt
BLOQUANT
1. GAMÉTO 9,1-11,7 s : « il grossit » mais l'ovocyte rapetisse à l'écran (seule l'échelle change) : échelle fixe, la cellule passe de 15 à 120 µm (8 fois plus large).
2. GAMÉTO 21-25,4 s : J0, J1, J2, J3 : un titre et un sous-titre toutes les 1,1 s : un seul titre « J0 à J3 : 1, 2, 4, 8 cellules », un seul sous-titre « l'embryon ne grossit pas ».
3. CARYOTYPE 6,2-14,2 s et 20,4 s à la fin : la mère semble produire 4 gamètes (la page voisine enseigne 1 ovule + 2 globules polaires) : à 6,2 s « un seul des 4 deviendra l'ovule », puis titre « L'ovule n + 1 est fécondé ».
4. TROIS POINTS 0-23,6 s : « 12 cM » et « 18 cM » affichés dès l'ouverture (calcul à 20,4 et 23,6 s) : « ? cM » jusqu'à chaque résultat.
5. TROIS POINTS vers 7 et 12,6 s : panneau des chromosomes vide 0,6 à 1 s sous « 2 gamètes recombinés sur 4 » : laisser les quatre chromatides, n'envoyer que des copies dans les tubes.
6. TROIS POINTS 26,8 s à la fin : « 26 doubles, pas 43 » jamais calculé : sous-titre « attendus : 0,12 × 0,18 × 2 000 ≈ 43 ».
DÉTAILS
7. GAMÉTO : 22,1 s cellule de derrière sans noyau visible : tourner un peu ; 15,4 s « spermatozoïde : + 1c » ; 13-21 s, studio et 360 px : « 25 µm » posé sur la zone pellucide : à droite.
8. CARYOTYPE : 10,8 s les trois 21 minuscules : agrandir la case 21 ; 3,8-5 s, studio : chromosomes trop près du bord : 10 % plus petits.
9. TROIS POINTS : 0-20 s, studio et 360 px : centrer les chromosomes ; 7-13 s : grain 3 fois plus gros tant qu'il y en a moins de 20 ; « coïncidence ≈ 0,60 » pas définie : garder « un chiasma gêne le voisin » dans le panneau.
10. HÉRÉDITÉ : 10,8-16,8 s : 2 atteints sur 8 = 25 % pile (on croit que c'est garanti) : tirage à 1 ou 3 sur 8 ; 7,5 et 26,1 s : le spermatozoïde passe derrière « porteur » : étiquette après son passage ; 21,4 s à la fin : carte du bas avec seulement une légende : y dessiner deux filles et deux garçons.
## Spectateur : gamétogenèse 8,5, caryotype 9, hérédité 8,5 : prêts ; trois points 7 : 2 bloquants
11. TROIS POINTS 0-23,6 s (= 4), solution retenue par le chef, dans la démo seulement (`liaison.js` l. 74) : règle cachée jusqu'à 17,2 s ; elle apparaît avec « il est au milieu » et deux « ? », puis « 12 cM » à 20,4 s et « 18 cM » à 23,6 s.
12. TROIS POINTS 26,8-31,2 s (= 6), solution retenue : 26,8 s « Moins de doubles que prévu », sous-titre « 26 au lieu de 43 (0,12 × 0,18 × 2 000) » ; 29,0 s « Un chiasma gêne le voisin », sous-titre « 26 / 43 ≈ 0,60 : c'est la coïncidence ».
DÉTAILS
13. GAMÉTO : 17,4 s « Fécondation : la méiose II finit » ; 6,0 s, 538 px : « 3 paires dessinées sur 23 » touche une cellule : version courte.
14. CARYOTYPE (avec 3) : « Aucune cellule normale sur 4 », puis « 2 cellules normales sur 4 », sous-titre « une seule deviendra l'ovule ».
15. HÉRÉDITÉ : 16,9 s « Non atteint : est-il porteur ? », puis « Non atteint : porteur 2 fois sur 3 » ; 0 s « Deux parents porteurs : quel risque ? » ; 25,9-27,1 s : le spermatozoïde passe derrière la cellule du haut : le faire passer entre les colonnes.
## Relecteur scientifique (lignes de src/)
FAUX
16. gameto.js l. 9, 29, 173 : « J5 : blastocyste, ≈ 100 cellules » : trop : titre « J5–J6 : blastocyste » ; « une soixantaine de cellules à J5, une centaine à J6 » ; case J5 « ≈ 60 à 100 » ; case J6 « ≈ 100 » ; cavitation « J5 », « 64, puis ≈ 100 » ; courbe ≈ 60 à J5, ≈ 90 à J6, ≈ 125 à J7 (`TJ` l. 10 décalé). Embryon dessiné inchangé.
17. gameto.js l. 8 et 28 : ordre inversé : l'ovocyte attend PETIT (≈ 35 µm), puis grossit dans les derniers mois : d'abord « Des années de pause », sous-titre « bloqué en prophase I depuis la vie fœtale, ≈ 35 µm », puis « Il grossit : de 35 à 120 µm », sous-titre « dans les mois avant l'ovulation » (remplace le point 1 : échelle fixe, la cellule grandit vraiment de 35 à 120 µm).
À PRÉCISER
18. gameto.js 9, 29 : J4 morula : « 16 à 32 cellules ».
19. liaison.js 45, 90 : « Interférence mesurée » : utiliser les distances mesurées pour les doubles attendus, ou le dire dans la note.
20. liaison.js 26 : « si les deux échanges touchent les deux mêmes chromatides » ; « crossing-over (chiasma) », « deux chromatides non sœurs ».
21. caryotype.js 12 : « les deux homologues du parent, l'un hérité de sa mère, l'autre de son père » ; « chromatides sœurs identiques, sauf aux endroits échangés par crossing-over » ; l. 115 : note sur l'âge de l'ovocyte seulement si l'erreur vient de la mère.
