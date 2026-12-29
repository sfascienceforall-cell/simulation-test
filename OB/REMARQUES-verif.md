# Lot OB, contrôle final du 29/12/2026 : conformations publiable ; 4 refusées, corrections courtes (preuves : /tmp/verob/preuves/)
REFUS
1. AROMATICITE : nombre en avance : démo 15,5-17,1 s « 4 électrons π = 4n » avec « 0 comptés », 23,4-25,1 s « 8 électrons π = 4n », toutes les molécules sauf le benzène : « Combien d'électrons π ? » jusqu'à la fin du comptage (mécanisme `big0`/`sm0`/`tb`, l. 473 et étapes `k:"p"` de cbd et cot).
2. AROMATICITE : 538 et 1280 px : H coupés dès qu'on tourne la molécule (glissé 60 à 90 px vers le bas : benzène, COT, pyrrole, cyclopentadiénure, cycloheptatriénylium, pyridine) : cadrer avec `boite` et `vise` (l. 503).
3. EFFETS, ancien outil, onglet « Benzène substitué » : `.tag` de sfa-sec.css écrase les pastilles (majuscules, tout en vert, sans espace) : règle locale `.sfa-sim .tag{text-transform:none;letter-spacing:normal}` et couleurs de `.t-act`, `.t-des`, `.t-op`, `.t-m` rétablies.
4. EFFETS, vue « les deux effets », 360, 538, 1280 px : un glissé de 80 px en diagonale : la chaîne passe sur la molécule du bas et le titre, H et Cl coupés ; tert-butyle vu de dessus coupé : cadrer chaque molécule dans sa moitié (`deux`, l. 492) ou limiter l'inclinaison.
5. SN/E, méthyle ou primaire + H₂O : « à chaud » reste affiché sous « presque rien à 25 °C » : « presque rien, même à chaud » quand `r === "H2Oc"` (l. 520) ; case Mécanisme « pas une SN2 » (1,5-3,6 s) puis « SN2, très lente » : ne pas écrire « pas une SN2 » si `Q.is.lent` (l. 566).
6. CARBONYLES, duel avec CH₃OH : Cl⁻ s'arrête sur le CH₃ du méthanol jusqu'à la fin (on lit Cl–CH₃) : direction de départ propre à `r === "ol"` (l. 476) ou CH₃ tourné de l'autre côté ; anhydride + CH₃NH₂, 2,6-3,3 s : la flèche C=O → O arrive sur l'autre O : la courber vers le haut.
PETITS
7. AROMATICITE : « 0 compté », « 1 compté » au singulier.
8. EFFETS : cases en avance (primaire « la C–H prête ses électrons », allyle « charge + partagée sur 2 C » 3 s trop tôt) ; phénol : δ− de para trop près du carbone méta.
9. CONFORMATIONS : tert-butyle : « C1 » et « C5 » mangés ; après une forte rotation, l'œil mord sur « avant : bleu foncé ».
10. SN/E : « aucun cation possible » → « cation trop instable ».
