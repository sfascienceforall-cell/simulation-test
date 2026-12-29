# Lot OA, contrôle final du 29/12/2026 : 3 publiables, ph-metre refusée (un point)
REFUS
1. PH-METRE, un seul tampon étalonné (« CAL » dans un seul tampon, puis la sonde dans la solution) : graphe 3,91 contre afficheur et titre 3,57 (tampon 7 seul) ou 3,42 (tampon 4 seul) ; NaHCO₃ : 8,61 contre 8,27. Titre et afficheur justes. Corriger dans src/ph-metre.js (scene.js l. 369, 371, 375) : un seul tampon : `lire(...)` pour `lec` et `pv`, droite pointillée `us` passant par le point enregistré (`st.cal[0] + NER*(7−p)` ou `st.cal[1] + NER*(4−p)`), texte « pente supposée » au lieu de « réglage d'usine », note « Sans étalonnage… » adaptée. Deux tampons : ne rien changer (la comparaison 3,91 en dépend). Recontrôler : 5 solutions × chaque tampon seul, 360, 390, 538 px, studio.
PETITS
2. STOECHIOMETRIE, relecture après un réglage libre : étape 6 : « rendement : 95 % » 1,6 s avant la balance ; étape 1 : la question reste posée alors que la réponse est affichée dessous : dans `deb()` (l. 337) `tout` → `tout && !st.play`.
3. STOECHIOMETRIE, réglages maximaux : le tas (2,300 g) recouvre presque tout le papier filtre : le borner.
4. PH-METRE : 538 px : « 8,34 » touche « pH » sur l'axe ; 390 px avec NH₃ : « +148,6 » collé au titre du graphe ; NH₃ : garder un H⁺ dehors dans la loupe.
5. LE-CHATELIER : « Comprimer de moitié » s'arrête à 20 mL : de 25 mL on ne passe qu'à 20 : adapter le texte du bouton ou du message (« au plus petit volume : 20 mL »).
