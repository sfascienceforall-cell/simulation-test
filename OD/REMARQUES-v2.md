# Lot OD, remarques sur la version 2 (29/12/2026)
## Relecteur scientifique (lignes de src/) : points 6 à 13 corrigés ; à corriger avant publication
FAUX
1. diagramme-phases.js l. 8, axe T de l'eau : l'échelle change d'un facteur 10 à 0 °C : au point triple, la courbe solide-gaz arrive presque à plat (6°) et la liquide-gaz repart à 44° : le gaz s'ouvre à 218° (doit rester sous 180° ; la courbe solide-gaz est la plus raide). Remplacer `f:axeEau()` par `f:axeT([[-40, 0], [0.01, 0.25], [100, 0.53], [373.946, 0.86], [450, 1]])` (34° et 31°, gaz 177°), sans nœud à −10 °C. Vérifier la place de « SOLIDE » à 360 px, le clic, et l'absence de coude ailleurs qu'au point triple.
2. diagramme-phases.js l. 85, montée à 5,11 atm : la plaque affiche « chauffage » alors que du gaz redevient solide : c'est la compression qui fait monter T : `if (s.k === "mc") return 0;` ; l. 51 : « on comprime : le point suit la courbe entre solide et gaz » (le directeur artistique le signale aussi : plaque neutre, garder les flèches du piston).
À PRÉCISER
3. thermochimie.js : « ΔG° > 0 : rien ne se passe » trop fort (ΔG° > 0 veut dire K < 1) : l. 16 « ΔG° > 0 : le calcaire est stable » ; l. 19 « ΔG° > 0 : O₂ est stable » ; l. 31, ajouter « ΔG° > 0 veut dire K < 1 : très peu de produits, pas forcément zéro. »
4. Calcaire : O²⁻ plus grand que Ca²⁺ (1,40 contre 1,00 Å ; mol2.js l. 10) ; après la décomposition, étiquette « il reste Ca²⁺ et O²⁻ (CaO) » (thermochimie.js l. 109).
5. diagramme-phases.js l. 10 : graduation −10 °C (si elle tient avec le nouvel axe ; sinon −20).
6. diagramme-phases.js l. 140 : « près de 0 °C, la comprimer la fait fondre ».
## Directeur artistique : 4 sur 4 prêtes (9 ; 8,5 ; 9 ; 8,5). Détails :
7. DIAGRAMME, 390 et 360 px : le reflet du verre à droite efface à moitié les molécules : derrière elles ou plus transparent.
8. CINÉTIQUE, ordre 2, 390 et 360 px : « 10,0 s » collé sous « [A] en mol/L » : 4 px plus bas ; studio : 3 px à droite.
9. COLLIGATIVES, 360 px : « ne traversent pas (osmol/L) » sans sujet : « dehors, sans traverser (osmol/L) » si la largeur suffit ; 8 et 22 s, studio, 390 et 360 px : la flèche d'eau en haut à gauche passe sous l'étiquette de concentration : 15 px à droite.
10. THERMOCHIMIE, studio, 390 et 360 px : « départ » et « arrivée » à 4-5 px du bord : 6 px vers l'intérieur.
## Spectateur : 4 sur 4 prêtes (9, 9, 9, 8,5). Détails :
11. DIAGRAMME 24,0-24,5 s : à « plus de limite », les molécules se tassent en paquet au centre avant de se disperser (on dirait une condensation) : les faire partir de leur place ; 13,2-13,4 s : « solide + gaz » alors qu'il n'y a plus de solide à l'image : garder un morceau de solide (sublimation arrêtée vers 90 %).
12. CINÉTIQUE 20,9-23,3 s, 390 px (= point 8) : masquer « en mol/L » pendant cette étape si besoin.
