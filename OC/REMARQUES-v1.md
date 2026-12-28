# Lot OC : remarques sur la version 1, fusionnées et tranchées par le chef, 28/12 21 h
Notes (directeur / spectateur) : configuration-electronique 8/7 ; tendances-periodiques 8/7,5 ; nomenclature-organique 8,5/8,5 prêt ; isomerie-constitution 9/8,5 prêt. Science : un bloquant (tendances). Version 2 : captures dans /home/claude/vague7/OC/v2 après la dernière modification, compte rendu court.
Lignes de scene.js (assemblé) : corriger dans /home/claude/vague7/OC/src/, puis build.py.

BLOQUANT
1. TENDANCES l. 314, science : « une seule cause : Z_eff » est faux dans un groupe (Z_eff = 2,20 pour Na, K et Rb) : « Trois grandeurs, deux causes : la charge effective Z_eff, qui augmente vers la droite, et la distance au noyau (n), qui augmente vers le bas. »
2. TENDANCES, 21,9-23,0 et 24,6-25,8 s : le titre donne le rayon de l'ion avant que l'atome ait changé : « Na cède un électron » jusqu'à 23,0 s, « Cl gagne un électron » de 24,6 à 25,8 s, puis le résultat.
3. TENDANCES, 18-21 s, studio et 360 px : « F : 3,98, le maximum » → « F, le plus électronégatif » ; l. 325 : flèche vers le bas sans légende (on lit « l'électronégativité augmente vers le bas ») : la faire monter vers F, « électronégativité » sur les deux flèches ; le nombre suit le point.
4. CONFIGURATION, rythme : 25 titres sur 36 durent moins de 1 s : titres fixes : 3,8-5,9 s « Li → C : 2s, puis 2p » ; 9,6-11,5 s « F → K : 2p, 3s, 3p, 4s » ; 13,5-14,7 s « Sc → V : 3d se remplit » ; 22,8-24,2 s « Fe → Ni : 3d se remplit » ; H et Mn 1 s chacun ; pas de titre pour Fe⁺ ; « 4 électrons célibataires » à 18,7 s.
5. CONFIGURATION, 360 et 390 px : tableau périodique sans aucun symbole alors qu'il est cliquable : taille réduite (9 px) au lieu de tout masquer (config.js l. 87) ; symboles voisins de la case active masqués s'ils sont touchés.

SCIENCE, à corriger
6. Configuration l. 307 : électrons immobiles et « couches (schéma) » écrit sur le canevas (les cercles qui tournent contredisent « ce ne sont pas des trajectoires ») ; l. 375, et dans l'ancien outil index.html l. 382 : « octet externe s² p⁶ » au lieu de « couche externe complète » (n = 3 peut contenir 18 électrons), « couche n = 1 pleine » pour He.
7. Nomenclature l. 467 : avec une fonction : « la chaîne la plus longue qui porte la fonction ».
8. Isomérie l. 495 : « 7 isomères de constitution » (le butan-2-ol existe en R et S) ; l. 489 : « Éthers : l'oxygène compte dans le squelette » ; méthoxyéthane « ≈ 7 °C ».
9. Tendances, périodes 4 et 5 : « le nuage se resserre » à nuancer (120, 119, 120, 120 pm de Ge à Br).

RYTHME ET IMAGE, à corriger
10. Cases de valeurs à côté du canevas : « — » pendant toute la démo (configuration, tendances, isomérie) : les remplir avec ce que dit le titre.
11. Tendances : « rayon » écrit au moins une fois ; studio : « Cl plus petit que Na ? » ; repère « 3p¹ » au-dessus de l'axe.
12. Nomenclature : « 3-éthyl » part 0,6 s plus tard et passe sur un fond de pastille (idem « hydroxy » à 27,2 s) ; étapes « 1/5 », « 2/5 »…
13. Isomérie : « ? » dans la liste jusqu'à ce que la molécule soit assemblée (butane surligné dès 0,8 s) ; « Butane : bout à −0,5 °C » ; barres 8 px plus courtes ; sous-titres de 12 px au moins à 390 px.
14. Sous-titre de chaque page : ajouter une phrase courte sur la scène (le titre ne change pas).
