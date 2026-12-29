# Lot OB, remarques sur la version 2 (29/12/2026)
## Directeur artistique : aromaticite 9 (1 texte), effets 8,5 prêt, conformations 8,5 prêt, SN/E 8,5 prêt, carbonyles 8 (1 bloquant)
BLOQUANT
1. CARBONYLES 2,6-3,8 s, toutes largeurs (pire en studio et 360 px) : la flèche de N ne finit pas sur C (éthanal : pointe au milieu de H–C, on lit « N attaque H » ; chlorure : sur CH₃–C) : arrêter la pointe à 3-4 px du bord de C, du côté de N, courbe moins bombée. La flèche C=O → O est bonne.
2. AROMATICITE 26-28,5 s, étroit et studio : « une p par C, qui ne sont plus parallèles » → « les orbitales p ne sont plus parallèles ».
DÉTAILS
3. AROMATICITE 19-21,4 s : le trait de rappel barre le « ≈ » de « ≈ 156 pm » : partir du bord de la pastille.
4. EFFETS : case « Effet » coupe « hyperconjugais/on » (1280 et 390) : « +I et hyperconj. » ou case pleine largeur ; 12,2 s : « δδδ+ » touche l'anneau vert de C3 : 6 px plus loin.
5. CONFORMATIONS 0-13 s, studio, 390, 360 px : étiquette « C3 » 5 px à droite (le « C » est mangé par C2).
6. SN/E : 5,0 s : « Inversion : propan-1-ol » 0,5 s trop tôt (vers 5,5 s) ; 6,4 s : un H du carbone attaqué caché derrière O : tourner d'environ 15° à la fin ; studio et 360 px : la courbe la plus raide touche « énergie » : l'arrêter 8 px plus bas ; ancien outil : légende « mélange racémique » pour le secondaire contre « excès d'inversion » (texte exact : relecteur).
7. CARBONYLES, studio et téléphones : vide au-dessus et au-dessous du duel : +10 %.
## Spectateur : 5 sur 5 prêtes (9, 9, 9, 8,5, 8). Détails en plus :
8. CARBONYLES 2,7-3,5 s : même flèche que 1 (bloquant du directeur artistique) ; 23,1-26,1 s : l'amine arrive au-dessus du CH₃ de l'amide, pas du carbone δ+ : tourner l'amide pour que C soit face à N ; cases de valeurs vides un tiers du temps : garder la dernière valeur jusqu'à la suivante.
9. SN/E 22,6-24,8 s : « sur un carbone stéréogène : mélange racémique » alors que le carbone montré ne l'est pas : « si le carbone était stéréogène : mélange racémique ».
10. EFFETS 8,2-9,7 s, 538 px : 66 caractères en 1,4 s : version courte « C3 manque d'électrons, C2 presque pas ».
11. CONFORMATIONS, 390 et studio : « croisé » seul → « bateau croisé » sur deux lignes.
## Relecteur scientifique (lignes : scene.js, à corriger dans src/ ; index.html pour les anciens outils)
### Scènes, FAUX
12. AROMATICITE l. 526 : « 4n, plan : antiaromatique » faux pour le cyclopentadiène : « 4n, plan, conjugué : antiaromatique » (partout où la légende paraît).
13. EFFETS l. 558 : « de moins en moins loin » → « de moins en moins fort quand on s'éloigne ».
### Scènes, À PRÉCISER
14. SN/E l. 555 : échelle du graphe variable (primaire + H₂O dessinée aussi haute que secondaire + H₂O) : `EM = 176` fixe ; revoir les captures, et vérifier que les étiquettes tiennent dans les 16 cas.
15. SN/E l. 566 : enlever « léger » quand `Q.s === "S"`.
16. CARBONYLES l. 543 (note du duel), amine : ajouter « En milieu légèrement acide, l'addition continue : l'eau part et on obtient l'imine. »
17. CONFORMATIONS l. 488 et 490 (conf.js 48-49) : titre « Gauche : 3,8 kJ/mol » encore affiché quand l'angle repart (96°, 169°) : le changer dès que l'écart dépasse 7° (« On continue à tourner »), sans titre sous 1 s.
18. EFFETS l. 474 (phénol) : « trois des écritures possibles : la molécule réelle est intermédiaire entre toutes » ; l. 558 (case Résultat) : « les électrons sont attirés vers Cl ».
### Anciens outils (index.html)
19. SN/E l. 409 : remplacer `(S.chiral?' Les deux faces sont attaquées aussi souvent : mélange racémique.':` par `(s==='S'?' Sur ce carbone secondaire, la face opposée à Br est attaquée plus souvent : mélange (R) et (S), avec un excès d\'inversion.':S.chiral?' Les deux faces sont attaquées presque aussi souvent : mélange proche du racémique.':` ; l. 210 : « on obtient un mélange des deux énantiomères, racémique en théorie ; sur un carbone secondaire, l'inversion l'emporte » ; l. 219 : « souvent un excès du produit d'inversion, plus net sur un carbone secondaire ».
20. AROMATICITE l. 237 : « Les orbitales p de deux doubles liaisons voisines ne sont plus parallèles et se recouvrent mal : non aromatique. » ; l. 340 : « Vue de profil très simplifiée : le cycle n'est plus plan, donc les orbitales p de deux doubles liaisons voisines ne sont plus parallèles. »
21. CONFORMATIONS l. 291 : « ≈ » devant toutes les énergies sauf 0, 3,8 et 12, comme la scène.
22. CARBONYLES l. 379 et 387 : « hémiaminal (carbinolamine) ».
23. Couleurs des charges : + bleu, − rouge partout (convention du cours et des scènes) : échanger `#a32d2d` et `#185fa5` dans aromaticite l. 294, effets-electroniques l. 268, substitution-elimination l. 509, carbonyles-derives l. 284 (vérifier chaque ligne avant : seulement les charges).
24. Hors lot, deux textes : `universite/chimie/sims-10.js` l. 911 « (HCN : pKa = 9,31) » et l. 947 « HCN (pKa = 9,31) ».
