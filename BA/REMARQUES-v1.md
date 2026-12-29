# Lot BA, remarques sur la version 1 (29/12/2026)
## Relecteur scientifique (lignes de src/) : un bloquant (couplage), le reste solide
FAUX
1. couplage.js l. 29, 24,3-30,6 s : sous « ΔG = +6,8 : elle s'arrête » l'enzyme fabrique P et libère ADP et Pi ; sous « elle repart » le phosphate retourne sur l'ATP : `st.ty = t > T6 && t < T7 - 0.1 ? "non" : "oui"` (à revoir en capture).
2. maturation.js l. 30 et 35 : coiffe trop tardive (1,5 s, 2 900 nt copiés ; en réalité après 20 à 30 nt) : l. 30 `st.cap = D.u(t, 0.2, 0.7)` ; l. 35 `D.u(q, -5.2, -4.6)`.
3. surface.js l. 98 : « plus petites que les plus petites bactéries connues » → « à la limite des plus petites bactéries connues ».
À PRÉCISER
4. couplage.js l. 69 : après le transfert : « glutamyl-phosphate » tant que le phosphate est fixé.
5. couplage.js l. 51 : « c'est ce rapport (et Pi) qui décide, pas l'ATP seul ».
6. couplage.js l. 94 : « ΔG calculé à [P]/[R] = 1 et NH₄⁺ à 1 mol/L ».
7. surface.js l. 65 : « Surface × 20, presque le même volume » ; « son centre est à 62 % du dehors », et « 62 % » marqué sur le pointillé du graphe (l. 121).
8. surface.js l. 98, 64 cellules : « on suppose que le liquide circule entre les petites cellules ».
9. condensation.js l. 130 : pendant l'hydrolyse, compteur « H₂O consommées : 8 » (pas « 0 H₂O libérée »).
10. condensation.js l. 149 : « Formes neutres dessinées ; à pH 7, un acide aminé libre porte NH₃⁺ et COO⁻. »
11. condensation.js l. 7 : « comme dans le glycogène et l'amidon ».
12. maturation.js l. 98 : « ARN polymérase ».
13. pcr.js l. 58 : « 1 000 × 2³⁰ donnerait 1,1·10¹² : le plateau approche ».
## Directeur artistique : 8 ; 8 ; 7 ; 7,5 ; 8 : aucune prête, 7 bloquants
BLOQUANT
14. CONDENSATION 20,9 s à la fin (= point 9) : dès l'hydrolyse, compter « 1, 2… 8 H₂O consommées ».
15. SURFACE 9,6-16,2 s (= point 7) : écrire sur le pointillé « centre servi : 62 % ».
16. COUPLAGE 7-8,5 s : le moment clé est caché (couvercle bleu, molécules minuscules) : de 6,2 à 10,2 s, zoom d'environ 1,8 sur la fente et couvercle à 35 % d'opacité.
17. COUPLAGE 18,4 s à la fin : « P » se lit « phosphate » : « réactif » et « produit ».
18. MATURATION : réponse avant la question : 17,4-21,3 s (« 3 × 159 + 2, tout se décale ») et 24,6-27,9 s (« 163 codons » pendant « multiple de 3 ? ») : « ? » et tuiles grises jusqu'au verdict.
19. MATURATION vers 19,2 et 26,4 s (studio), 19,2 s (360 px) : « 2 500 nt » et « 1 800 nt » à côté d'une boucle de 3 500 puis 4 390 : dès que l'exon est pris dedans, une seule étiquette avec le total.
20. PCR 23,4 s à la fin : loupe figée contraire au titre (« petit » en haut, « grand » en bas) : petit en bas, grand en haut.
DÉTAILS
21. CONDENSATION : 9,6-15 s liaisons vertes deux fois plus épaisses ; 23,6 s : compteur 6, 4 molécules d'eau en réserve ; cercle : R orange caché derrière le violet : tourner un peu.
22. SURFACE : 13,4-16,2 s, studio et 360 px : le trait de 667 ms traverse « r = 20 µm » : étiquette à gauche ; 22,5 s : volume 33 510 → 4 189 avant « même volume » : annoncer « une autre cellule, r = 10 µm ».
23. COUPLAGE : 13,4 s, version courte : « −30,5 : conditions standard ; ici 10 ATP pour 1 ADP » ; 24,3 s : « +6,8 » écrit sous zéro dans la zone verte : le remonter ; 3,2 s, studio : « NH₄⁺ » à côté d'un ATP.
24. MATURATION : 1,2-14 s, fond clair : E1 à E5 en blanc sur couleurs pâles illisibles : texte foncé (le plus utile) ; 3-5 s « coiffe » posée sur la double hélice ; coiffe et exon 5 même orange ; studio et téléphones, jusqu'à 9,4 s : tiers haut vide, premier intron raccourci dès 3 s.
25. PCR : 0-17 s, studio et téléphones : bloc chauffant hors du bord gauche : 6 px de moins ; gel : « 3 000 » chevauche le bord, bande 100 posée sur le bord du bas ; bande bleue : « colorant ».
## Spectateur : condensation 8,5 prêt ; surface 8, couplage 7, maturation 7,5, PCR 8 : pas prêts, 4 bloquants
BLOQUANT
26. COUPLAGE 24,4-26,4 s (= point 1) : pendant « elle s'arrête », R et l'ATP entrent puis ressortent sans réagir ; P n'apparaît pas.
27. MATURATION 17,4-27,9 s (l. 123-126, avec le point 18) : on lit « tous les codons changent » sans avoir vu les codons normaux : pendant la question, seulement la lecture normale « GAU CGG ACU : Asp, Arg, Thr » ; au verdict, la nouvelle lecture dessous ; « 3 × 159 + 2 » et « 163 codons » à ce moment-là.
28. PCR 1,0-2,8 s (l. 60) : les brins se séparent sous « 1 000 copies d'ADN : invisibles » : lancer la séparation avec son titre et rester à 95 °C jusqu'à 2,9 s ; reprendre le temps sur la fin figée (24-31 s).
29. SURFACE 19,8-22,5 s : « centre en 42 ms » mais le chrono continue jusqu'à 72 ms : l'arrêter à 42 ms.
DÉTAILS
30. SURFACE : titre d'ouverture « Pourquoi des cellules si petites ? » ; 4,5 s « Surface × 16, volume × 64 » (S/V en sous-titre) ; 16,2 s : surface et graphe donnent le résultat avant la découpe.
31. COUPLAGE 13,4-18,4 s : à mi-temps, titre « 10 ATP pour 1 ADP : −50,1 ».
32. PCR : 18-23,4 s bande bleue sans nom dans le « témoin » (on croit à une contamination) : « colorant » ; 26,9 s « La droite donne la taille ».
33. MATURATION 3-5,8 s : « coiffe » à gauche de la bille, pas sur l'hélice.
34. CONDENSATION 9,7-15,1 s : 1 s de moins ; titre « Chaîne : M ≈ 898 g/mol ».
