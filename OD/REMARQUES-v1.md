# Lot OD, remarques sur la version 1 (29/12/2026)
## Spectateur : cinetique 9 prêt, thermochimie 8,5 prêt, proprietes-colligatives 8 PAS PRÊT, diagramme-phases 8,5 prêt
BLOQUANT
1. COLLIGATIVES, toute la démo : l'échelle du bas (0 ; 0,18 ; 0,30 ; 0,60) n'a ni nom ni unité et semble contredire l'étiquette du haut (NaCl 0,150 mol/L : repère sur 0,30 ; urée 0,300 : il glisse de 0,30 à 0 à 18,2 s). Titre fixe dans l'espace au-dessus des trois petits globules : « particules dehors qui ne traversent pas (osmol/L) » ; étroit : « ne traversent pas (osmol/L) ». Aujourd'hui « osmol/L » n'est dessiné que s'il reste de la place (l. 61).
DÉTAILS
2. COLLIGATIVES : légende « particules du globule » pour les billes dorées ; « pression osmotique Π » au-dessus des barres (à 390 px, Π disparaît de la formule) ; 18,9 s : les flèches d'eau partent avant qu'on voie l'urée dedans (19,2 s) : inverser.
3. DIAGRAMME : 13,3 s saut de 1 à 5,11 atm sans le dire : « on monte à 5,11 atm et −56,6 °C » ; 19,3 s : « ρ » pas expliqué : « Les deux densités se rejoignent » ; « SC » : « supercrit. » ou l'enlever ; eau vers −10 °C : coude net de la courbe solide-gaz : lisser ou faire valider.
4. CINÉTIQUE : 28,5-31 s, 538 px : « Une seule droite » au-dessus de trois droites : « Le graphe qui est droit donne l'ordre » ; 22,2 et 26,9 s : 1,6 s trop court, passer à 2,2 s pris sur les étapes d'avant.
5. THERMOCHIMIE : 16,3-22,9 s : même titre 6,7 s, rien ne bouge dans le four : « ΔG° > 0 : rien ne se passe » ou raccourcir à 5 s.
## Relecteur scientifique : valeurs et lois justes, trois phrases fausses (lignes du scene.js ; corriger dans src/)
FAUX
6. COLLIGATIVES l. 301 : urée avec C = 0 : l'écran dit « eau pure », la note « L'urée traverse la membrane… » : si C = 0, note « hypotonique » ordinaire.
7. DIAGRAMME l. 302 (démo) : glace qui fond : « l'énergie sépare les molécules » → « T ne bouge plus : l'énergie défait le cristal ».
8. DIAGRAMME l. 386 : une seule note pour tous les paliers, fausse dans plusieurs cas : piston bloqué (démo et parcours c5) : tester `E.lock` avant `E.eq`, phrase « Volume bloqué : le point suit la courbe… » ; compression à T fixée (e3, c3) : « À température fixée, P reste constante tant que les deux phases coexistent. » ; chauffage : « … l'énergie reçue rompt des interactions entre molécules au lieu de les agiter davantage » ; refroidissement : l'énergie est cédée, pas reçue.
À PRÉCISER
9. CINÉTIQUE l. 273 : case « Demi-vie t½ (la première) » aux ordres 0 et 2.
10. THERMOCHIMIE l. 275, NH₃ : ajouter « Le four montre le côté favorisé ; en réalité, un équilibre s'établit et les trois gaz coexistent. » ; l. 271 « 2 SO₃(g) » ; l. 268, 283, 296 : « l'enthalpie monte / descend » (pas « l'énergie ») ; l. 278 « À quelle température la glace fond-elle ? ».
11. COLLIGATIVES l. 257 : ajouter « Bande isotonique de ± 0,02 osmol/L : choix d'affichage. »
12. DIAGRAMME l. 285 : « des centaines de fois plus de place » → « des centaines à plus de mille fois plus de place ».
13. Sous-titre des quatre pages : ajouter une phrase courte qui annonce la scène (le titre ne change pas), comme dans le lot OA.
## Directeur artistique : cinétique 8, thermochimie 7,5, colligatives 8, diagramme 7,5 : PAS PRÊT
BLOQUANT
14. CINÉTIQUE : les réponses passent trop vite (« t½ = 6,93 s, toujours la même » 1,1 s à 17,5 s ; trios des ordres 2 et 0 : 1,6 s à 22,2 et 26,9 s) sans allonger la boucle : ordre 1 : « t½ = 6,93 s » 1,2 s puis « toujours la même » 2 s ; ordres 2 et 0 : tracé 2,5 s, réponse 2,4 s.
15. CINÉTIQUE 18,6 et 23,7 s : « k = 0,10 » sans unité : écrire l'unité (elle change avec l'ordre), ou « même valeur de k ».
16. THERMOCHIMIE, studio, 0-14,7 s : carbone presque invisible (gris foncé sur bleu nuit) : `EA` de mol2.js : gris clair en studio, comme isomerie-constitution (lot OC).
17. THERMOCHIMIE 22,9-29,4 s, studio, 390 et 360 px : le pointillé de 1 110 K traverse « ΔG° > 0 : ← réactifs » : l'arrêter sous l'étiquette.
18. COLLIGATIVES : nom de l'échelle du bas (= point 1).
19. DIAGRAMME 8-9,3 s : le gaz a l'air d'un liquide clairsemé (grappes) : écart d'au moins 1,5 molécule, piston plus haut.
20. DIAGRAMME 0-9,3 s, studio, 390, 360 px : « point critique » posé sur la courbe liquide-gaz de l'eau : seulement le point, le nom pour le CO₂.
DÉTAILS
21. CINÉTIQUE : « 10,0 s » absent de sa bande à 390 et 360 px, « 1,25 s » en studio (sous l'axe ou trait de rappel) ; 13,5 s, 390 et 360 px : « Δ = −2,80 » touche la droite : plus bas à gauche, « Δ ln[A] » ; loupe : « A : 26 sur 40 ».
22. THERMOCHIMIE : cabines 20 % plus larges (molécules petites, moitié droite vide 5 s) ; « départ » et « arrivée » alignés sur la fin des pointillés ; flèche de ΔG° sans nom en studio, 390 et 360 px ; CaCO₃ dessiné en molécules isolées avec une liaison Ca–O alors que c'est un solide ionique : dessiner Ca²⁺ et CO₃²⁻ côte à côte sans liaison (petit empilement si possible).
23. COLLIGATIVES : 13,8-16,4 s : le texte annonce Π dedans = Π dehors, on s'arrête à 14,7 contre 15,3 atm : égalité atteinte à 15,8 s puis flèches effacées ; mots « se plisse », « garde sa forme » 5 px plus haut (curseur) ; 10 et 25 s : billes d'hémoglobine en file : les disperser.
24. DIAGRAMME : « SC » → « supercrit. » si la place existe, sinon rien ; 18-22 s, studio : « plus dense que le gaz » touche la plaque : version courte de 390 px.
25. COMMUN : à 390 px, sous-titres trop petits (cinétique 4,5 s, thermochimie 2,5 s, colligatives 5,6 et 25 s) : version courte sous 12 px.
