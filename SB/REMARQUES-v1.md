# Lot SB, remarques sur la version 1 (29/12/2026)
## Chef
0. CAUSE, 0-20 s : le schéma causal affiche « aucun effet direct », « effet 0,7 » et le tabac dès l'ouverture, avant la question « Est-ce le café ? » : au début seulement X et Y et « ? » entre eux ; Z et ses flèches arrivent quand on compare à tabac égal ; « aucun effet direct » seulement au verdict.
## Relecteur scientifique (lignes de src/) : aucun bloquant de calcul
FAUX
1. apparie.js l. 41 : « ρ = 0,1 : apparier n'apporte presque plus rien » contredit l'image (p 0,24 → 0,12) : « l'erreur standard n'est plus que 1,4 fois plus petite, contre près de 3 fois avant » ; court : « l'avantage fond ».
2. henry.js l. 98 : « choisi pour être représentatif » : faux, tirage exceptionnel (voir 3).
PHRASES HONNÊTES
3. henry.js l. 98 : « Dans la démo, le tirage est toujours le même, choisi parce que ses logarithmes s'alignent presque parfaitement. Avec 24 patients au hasard, l'alignement est presque toujours moins net : clique pour le voir. »
4. apparie.js l. 89 : « Dans la démo, le tirage est toujours le même, et il est favorable. Avec 12 patients et une vraie baisse de 5 mmHg, le test apparié n'est significatif qu'environ 4 fois sur 10, et le test indépendant environ 2 fois sur 100. »
5. biais.js l. 102 : « Dans la démo, les tirages sont toujours les mêmes, choisis pour être représentatifs : le premier sondage de chaque méthode tombe tout près de sa moyenne. Au hasard, un sondage de 40 personnes s'en écarte de 5 à 6 points en moyenne. »
6. fisher.js l. 104 : « Dans la démo, les 1 000 mélanges sont toujours les mêmes, choisis pour tomber tout près du calcul (69 pour 69,8 attendus). Au hasard, tu obtiendras le plus souvent entre 54 et 86. »
7. regres.js l. 101, compléter : « … le résultat tombe tout près de la valeur attendue ; au hasard, il s'en écarte d'environ 3 mmHg en moyenne. »
À PRÉCISER
8. apparie.js l. 89 : « Significatif ne veut pas dire « dû au traitement » : sans groupe témoin, la régression vers la moyenne peut aussi faire baisser la tension. » ; l. 8 : « Condition : des différences à peu près normales, surtout si n est petit. » ; l. 90 : « ses différences sont serrées » seulement à partir de ρ = 0,7.
9. fisher.js l. 38 : « H₀ : chacun aurait eu le même résultat dans l'autre groupe » (d'où les totaux fixes) ; l. 44 : « la correction de Yates repart de 7,5 : p ≈ 0,072 » ; l. 104 : « Non significatif ne veut pas dire « sans effet » : 10 patients par groupe, c'est trop peu pour trancher. »
10. biais.js l. 18 : case « Biais estimé » ; l. 103 : « tirage sans remise dans 400 habitants : un peu moins dispersé que la formule du cours ».
11. henry.js l. 99 : « Il reste une asymétrie : avec 24 patients, le hasard peut suffire. » ; l. 8 : « des points alignés sont compatibles avec une loi normale ».
12. cause.js l. 81 : « 3,42 points par tasse ».
## Directeur artistique : 8 ; 8,5 ; 7 ; 7,5 ; 7 ; 7,5 : aucune prête, 10 bloquants (surtout des textes)
BLOQUANT
13. LOG-QQ 17,9 s à la fin : « Moyenne 2,07 » posée vers 8 mg/L alors que le « 2 » de l'axe est à gauche : « moyenne de ln : 2,07 (7,9 mg/L) », et 7,8 mg/L pour la médiane.
14. RÉGRESSION 23,1-27,1 s : titre « 125 + ρ × (m₁ − 125) » illisible : « Attendu : 141,3 ; obtenu : 141,2 », sous-titre « 125 + 0,6 × 27,1 ».
15. BIAIS 27,3-30,6 s : le titre compare 40 au hasard à 100 devant la salle, les deux courbes sont pour 100 : remettre la courbe « au hasard » de n = 40, étiquettes « n = 40 » et « n = 100 ».
16. BIAIS 16,1 s à la fin : histogrammes écrasés : cacher « 1 sur 25 » et « 4 rues » pendant la démo, doubler la hauteur des deux autres ; nommer le « ± » : « écart-type ».
17. APPARIÉ 24,1-31,1 s : « ρ = 0,1 : p ≈ 0,12 » se lit « p = 0,1 » : titres « Avant et après peu liés ? », puis « Peu liés : p ≈ 0,12 », sous-titre « corrélation 0,1 au lieu de 0,8 ».
18. APPARIÉ 0-12 s : « deux groupes (à tort) » dès l'ouverture : « (à tort) » seulement à « Mais ce sont les mêmes ! ».
19. FISHER 18,9 s à la fin, studio, 390, 360 px : « χ² ≈ 0,025 » faux (p = 0,025, χ² = 5,05) : ligne commençant par « p : » ou « p (χ²) ».
20. FISHER 8,2-16,9 s : les mille mélanges n'aboutissent à rien : « 69 mélanges sur 1 000 aussi rares », puis « calcul exact : p ≈ 0,070 » ; tirets bleus : « 1 000 mélanges ».
21. FISHER 27,4 s à la fin, studio, 390, 360 px : pas de conclusion : « Fisher : non significatif », sous-titre « 0,070 > 0,05 ; le χ² donnait 0,025 ».
22. CAUSE (= point 0) : au départ café et risque reliés par « ? » ; 6,5 s « tabac » apparaît ; 15,9 s les deux flèches et « aucun effet direct ».
DÉTAILS
23. LOG-QQ 10,3 s : trois patients orange : « les 3 plus hauts ».
24. RÉGRESSION 14,7-23,1 s : « écart à 125 » finit sur « 152,1 » : « + 27,1, soit 152,1 » ; 0-5,5 s : moitié basse vide.
25. BIAIS 18,6 s : un sondage « au hasard » à 80 % : 3 séries sur 1 000 seulement : vérifier le tirage, sinon changer de graine.
26. APPARIÉ : 2,4 s « un trait par patient » (pas de pointe) ; hausses en rouge dès 4,3 s, avec légende ; 20,1 s : entourer seulement 5,848 et 2,053.
27. FISHER : « Yates = ? » retiré de la démo (ou expliqué, voir 9) ; loupe, 390 et 360 px : la courbe traverse « compté par ».
28. CAUSE : « effet 0,7 » → « agit sur » dans la démo ; quart haut du nuage vide : le remonter.
## Spectateur : régression 8,5 et biais 8,5 prêts ; log-qq 7,5, apparié 7,5, Fisher 7,5, cause 7 : pas prêts
BLOQUANT
29. CAUSE (= 0 et 22) : 0 s café et risque avec « ? » ; 6,5 s tabac sans flèche ; 12,2 s « aucun effet direct » remplace « ? » ; 15,8 s les deux flèches avec « Le tabac agit sur les deux ». (Choix du chef : cette version.)
30. FISHER 13,1-27,4 s (l. 41, 43) : 13,1 s « p ≈ 0,070 : non significatif », sous-titre « Fisher, au seuil de 5 % » ; 18,9 s « χ² : p ≈ 0,025, significatif ! » ; 24,4 s « Trop peu de patients pour le χ² » (sous-titre : effectif théorique 4,5 < 5) ; fin = point 21.
31. APPARIÉ 24,1-31,0 s (avec 1 et 17) : 24,1 s « Patients moins réguliers ? », sous-titre « autre exemple : l'après ne suit plus l'avant (corrélation 0,1) » ; 27,1 s « L'avantage fond : p ≈ 0,12 » (PAS « apparier n'aide plus » : p passe de 0,24 à 0,12, il aide encore un peu) ; 29 s fin sur « Mêmes patients ? Test apparié ».
32. LOG-QQ 16,9-27,5 s (avec 13) : garder « mg/L » pour les graduations 2, 5, 10, 20 et ajouter dessous une ligne « ln(x) : 1, 2, 3 » ; 2,07 tombe juste après le 2.
DÉTAILS
33. BIAIS (= 15, 16) ; 16,1 s « 200 sondages de chaque sorte ».
34. RÉGRESSION : 23,1 s « Prévu 141,3, obtenu 141,2 mmHg », formule en sous-titre (ρ défini : « corrélation 0,6 ») ; 27,1 s « Il faut un groupe témoin » ; 14,7-30,4 s : estomper les 90 autres patients.
35. FISHER 27,4 s, studio : « observé : 8 » touche la courbe : le monter.
36. LOG-QQ : 0 s « 24 dosages : une loi normale ? » ; image figée de 17,9 à 27,5 s : 2 s de moins.
