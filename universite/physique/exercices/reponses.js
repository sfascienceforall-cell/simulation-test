/* Réponses chiffrées des exercices de physique, corrigées automatiquement par kit/sfa-progress.js — novembre 2026.
   Clé = titre exact de l'exercice. Chaque partie : q (ce qu'on demande), v (valeur attendue), u (unité imposée),
   tol (marge relative, 0,02 par défaut), p (pièges : valeur fausse typique → type d'erreur, voir SFAPROG.ERR).
   Valeurs recalculées à partir des énoncés de la page (chapitre « Circuits électriques (R, C, L) »). */
window.SFA_NUM = Object.assign(window.SFA_NUM || {}, {
  "Loi d’Ohm et puissance": [
    { q: "Courant I", v: 22.7, u: "mA", p: { 0.0227: "unites", 1100: "formule" } },
    { q: "Puissance P", v: 0.114, u: "W", p: { 114: "unites", 5500: "formule" } }
  ],
  "Série et parallèle": [
    { q: "(a) R_éq en série", v: 790, u: "Ω" },
    { q: "(b) R₁ ∥ R₂", v: 68.75, u: "Ω", p: { 320: "formule", 0.01455: "formule" } }
  ],
  "Diviseur de tension": [
    { q: "Courant I", v: 3, u: "mA", p: { 0.003: "unites", 12: "formule" } },
    { q: "Tension U₂", v: 9, u: "V", p: { 3: "formule" } }
  ],
  "Loi des mailles : deux sources": [
    { q: "Piles en opposition : I", v: 20, u: "mA", p: { 60: "signe", 0.02: "unites" } },
    { q: "Piles dans le même sens : I", v: 60, u: "mA", p: { 20: "signe", 0.06: "unites" } }
  ],
  "Charge et énergie d’un condensateur": [
    { q: "Charge Q", v: 1200, u: "μC", p: { 1.2: "unites", 0.0012: "unites" } },
    { q: "Énergie W", v: 7.2, u: "mJ", p: { 14.4: "formule", 0.0072: "unites" } }
  ],
  "Condensateurs en série et en parallèle": [
    { q: "(a) C_éq en série", v: 3, u: "μF", p: { 16: "formule" } },
    { q: "(b) C_éq en parallèle", v: 16, u: "μF", p: { 3: "formule" } }
  ],
  "Circuit RC : constante de temps": [
    { q: "(a) τ", v: 0.47, u: "s", p: { 470: "unites" } },
    { q: "(b) U après 1 s", v: 10.6, u: "V", tol: 0.015 },
    { q: "(c) temps pour 90 %", v: 1.08, u: "s" }
  ],
  "Bobine : f.e.m. induite et énergie": [
    { q: "(a) |ℰ|", v: 100, u: "V", p: { 0.0025: "formule" } },
    { q: "(b) Énergie W", v: 2.25, u: "J", p: { 4.5: "formule", 0.75: "formule" } }
  ],
  "Circuit RL à la fermeture": [
    { q: "(a) τ", v: 4, u: "ms", p: { 250: "formule", 0.004: "unites" } },
    { q: "(a) courant final I₀", v: 0.2, u: "A" },
    { q: "(b) I après τ", v: 0.126, u: "A", p: { 0.074: "formule", 0.2: "concept" } }
  ],
  "LC, RLC et résonance (examen)": [
    { q: "(a) ω₀", v: 1e7, u: "rad/s", p: { 1.59e6: "formule" } },
    { q: "(a) f₀", v: 1.59, u: "MHz", p: { 1590000: "unites", 10000000: "formule" } },
    { q: "(b) Z à la résonance", v: 10, u: "Ω", p: { 0: "concept", 50: "concept" } }
  ]
});

/* Chapitres « MRU / MRUA » et « MCU / MCUA » (valeurs recalculées le 13/11/2026) */
Object.assign(window.SFA_NUM, {
  "Train en MRU": [
    { q: "Vitesse", v: 30, u: "m/s", p: { 108: "unites", 388.8: "unites" } },
    { q: "Distance en 2 min", v: 3600, u: "m", p: { 60: "unites", 216: "unites", 3.6: "unites" } }
  ],
  "Voiture : 0 à 100 km/h": [
    { q: "Accélération a", v: 3.47, u: "m/s²", p: { 12.5: "unites" } },
    { q: "Distance parcourue", v: 111, u: "m", p: { 222: "formule", 400: "unites" } }
  ],
  "Distance de freinage": [
    { q: "Distance d'arrêt", v: 62.5, u: "m", p: { 125: "formule", 31.25: "formule" } },
    { q: "Durée d'arrêt", v: 5, u: "s", p: { 0.2: "formule" } }
  ],
  "Poursuite entre deux mobiles": [
    { q: "Instant de la rencontre (depuis le départ de A)", v: 25, u: "s", p: { 20: "concept" } },
    { q: "Position de la rencontre", v: 500, u: "m" }
  ],
  "Chute libre depuis un pont": [
    { q: "Hauteur du pont", v: 30.7, u: "m", p: { 61.3: "formule", 24.5: "concept" } },
    { q: "Vitesse d'impact", v: 24.5, u: "m/s", p: { 12.3: "formule" } }
  ],
  "Tir vertical (examen)": [
    { q: "(a) Hauteur maximale", v: 20.4, u: "m", p: { 40.8: "formule" } },
    { q: "(b) Temps de vol total", v: 4.08, u: "s", p: { 2.04: "concept" } },
    { q: "(c) Vitesse au retour (positive vers le haut)", v: -20, u: "m/s", p: { 20: "signe", 0: "concept" } }
  ],
  "L’aiguille des minutes": [
    { q: "Vitesse angulaire ω", v: 1.745e-3, u: "rad/s", p: { 0.1047: "unites", 6.283: "unites" } },
    { q: "Vitesse du bout de l'aiguille", v: 2.62e-4, u: "m/s", p: { 0.0262: "unites", 0.0157: "unites" } }
  ],
  "Disque en rotation": [
    { q: "Fréquence f", v: 2, u: "Hz", p: { 0.5: "formule" } },
    { q: "Vitesse angulaire ω", v: 12.57, u: "rad/s", p: { 2: "formule", 3.14: "formule" } }
  ],
  "Le manège": [
    { q: "Vitesse v", v: 4.71, u: "m/s", p: { 1.5: "formule", 0.75: "formule" } },
    { q: "Accélération centripète aₙ", v: 7.40, u: "m/s²", p: { 1.57: "formule" } }
  ],
  "Vitesse et accélération centripète": [
    { q: "Vitesse v", v: 4, u: "m/s", p: { 6.25: "formule" } },
    { q: "Accélération centripète aₙ", v: 20, u: "m/s²", p: { 4: "formule", 5: "formule" } }
  ],
  "Essorage de la machine à laver": [
    { q: "Vitesse angulaire ω", v: 125.7, u: "rad/s", p: { 20: "unites", 1200: "unites", 7540: "unites" } },
    { q: "Vitesse du linge", v: 27.6, u: "m/s", p: { 2760: "unites" } },
    { q: "Accélération centripète", v: 3474, u: "m/s²", p: { 27.6: "formule" } },
    { q: "En nombre de « g »", v: 354, u: "g", tol: 0.03 }
  ],
  "Roue en MCUA": [
    { q: "Accélération angulaire α", v: 5, u: "rad/s²", p: { 180: "formule" } },
    { q: "Nombre de tours", v: 14.3, u: "tours", p: { 90: "unites", 28.6: "formule" } }
  ],
  "La roue de vélo qui accélère": [
    { q: "Accélération tangentielle aₜ", v: 1.75, u: "m/s²", p: { 5: "formule" } },
    { q: "Accélération centripète aₙ", v: 140, u: "m/s²", p: { 7: "formule" } }
  ],
  "Le disque dur qui démarre": [
    { q: "Accélération angulaire α", v: 251.3, u: "rad/s²", p: { 2400: "unites", 40: "unites" } },
    { q: "Nombre de tours", v: 180, u: "tours", p: { 1131: "unites", 360: "formule" } }
  ],
  "Accélération totale (les deux à la fois)": [
    { q: "aₙ", v: 18, u: "m/s²", p: { 6: "formule" } },
    { q: "aₜ", v: 4, u: "m/s²" },
    { q: "Norme de a", v: 18.44, u: "m/s²", p: { 22: "formule" } },
    { q: "Angle avec le rayon", v: 12.53, u: "°", p: { 77.47: "trigo", 0.2187: "unites" } }
  ],
  "Satellite en orbite (examen)": [
    { q: "(a) Vitesse orbitale", v: 7675, u: "m/s", p: { 7.675: "unites", 5.9e7: "formule" } },
    { q: "(b) Période", v: 92.4, u: "min", p: { 5543: "unites" } }
  ]
});

/* Chapitres « Somme des forces », « Quantité de mouvement et impulsion », « Conservation de l'énergie » (13/11/2026) */
Object.assign(window.SFA_NUM, {
  "Caisse tirée avec frottement": [ { q: "Accélération a", v: 3, u: "m/s²", p: { 5: "formule", 7: "signe" } } ],
  "Deux caisses poussées ensemble": [
    { q: "Accélération a", v: 4, u: "m/s²", p: { 6.67: "formule", 10: "formule" } },
    { q: "Force de m₁ sur m₂", v: 8, u: "N", p: { 20: "concept", 12: "formule" } }
  ],
  "Plan incliné lisse": [ { q: "Accélération a", v: 4.9, u: "m/s²", p: { 8.5: "trigo", 9.81: "concept" } } ],
  "Angle limite de glissement": [ { q: "Angle limite θ", v: 21.8, u: "°", p: { 23.6: "trigo", 66.4: "trigo", 0.381: "unites" } } ],
  "Balance dans un ascenseur": [ { q: "Indication de la balance N", v: 827, u: "N", p: { 547: "signe", 687: "concept", 140: "concept" } } ],
  "Freinage d’urgence": [
    { q: "Décélération (valeur positive)", v: 8, u: "m/s²", p: { 0.8: "formule" } },
    { q: "Distance d'arrêt", v: 25, u: "m", p: { 50: "formule", 324: "unites" } },
    { q: "Durée du freinage", v: 2.5, u: "s", p: { 9: "unites" } }
  ],
  "Table + poulie": [
    { q: "Accélération a", v: 2.75, u: "m/s²", p: { 3.92: "formule", 6.54: "formule" } },
    { q: "Tension T", v: 14.1, u: "N", p: { 19.62: "concept", 8.24: "formule" } }
  ],
  "Pendule conique (examen)": [
    { q: "(a) Tension T", v: 2.13, u: "N", p: { 0.785: "concept", 0.054: "unites" } },
    { q: "(b) Angle θ avec la verticale", v: 68.4, u: "°", tol: 0.01, p: { 21.6: "trigo" } },
    { q: "(c) Vitesse v", v: 2.63, u: "m/s", p: { 2.83: "trigo", 0.418: "unites" } },
    { q: "(d) Rythme minimal", v: 54.6, u: "tours/min", tol: 0.02, p: { 0.91: "unites", 5.72: "unites" } }
  ],
  "Les patineurs qui se repoussent": [ { q: "Vitesse de Tom (positive vers la droite)", v: -2, u: "m/s", p: { 2: "signe", "-4.5": "formule", 4.5: "formule" } } ],
  "Le coup de pied : l’aire sous F(t)": [
    { q: "Impulsion J", v: 4, u: "N·s", p: { 8: "formule", 4000: "unites" } },
    { q: "Force moyenne", v: 400, u: "N", p: { 800: "concept" } },
    { q: "Vitesse du ballon", v: 10, u: "m/s", p: { 20: "formule" } }
  ],
  "La balle qui rebondit sur un mur": [
    { q: "Δp (axe + vers le mur)", v: -7.2, u: "kg·m/s", p: { "-0.8": "signe", 0.8: "signe", 7.2: "signe" } },
    { q: "Force moyenne du mur (axe + vers le mur)", v: -360, u: "N", p: { 360: "signe", "-40": "signe", 40: "signe" } }
  ],
  "Le casque : allonger la durée du choc": [
    { q: "Force moyenne sans casque", v: 15000, u: "N", p: { 15: "unites" } },
    { q: "Force moyenne avec casque", v: 2500, u: "N", p: { 2.5: "unites" } },
    { q: "Décélération sans casque", v: 300, u: "g", p: { 3000: "unites" } },
    { q: "Décélération avec casque", v: 50, u: "g", p: { 500: "unites" } }
  ],
  "Le recul du canon": [
    { q: "(a) Vitesse de recul (positive dans le sens de l'obus)", v: -3, u: "m/s", p: { 3: "signe", "-300": "concept" } },
    { q: "(b) Force moyenne du frein", v: 9000, u: "N", p: { 4500: "formule", 2250: "formule" } },
    { q: "(c) Rapport K(obus) / K(canon)", v: 100, u: "", p: { 1: "concept", 0.01: "formule" } }
  ],
  "Le choc mou de deux wagons": [
    { q: "(a) Vitesse commune", v: 2, u: "m/s", p: { 1.5: "formule", 3: "concept" } },
    { q: "(b) Énergie cinétique perdue", v: 30, u: "kJ", p: { 90: "concept", 60: "concept", 30000: "unites" } }
  ],
  "Le choc élastique de deux billes": [
    { q: "Vitesse de la bille de 1 kg", v: -2, u: "m/s", p: { 2: "signe" } },
    { q: "Vitesse de la bille de 2 kg", v: 4, u: "m/s", p: { 2: "formule", 3: "formule" } }
  ],
  "Le pendule balistique (examen)": [
    { q: "Vitesse de la balle", v: 200, u: "m/s", p: { 1: "concept", 2: "concept" } },
    { q: "Énergie cinétique perdue dans le choc", v: 99.5, u: "%", tol: 0.005, p: { 0.5: "concept", 50: "concept" } }
  ],
  "Vitesse en bas d’une chute": [ { q: "Vitesse en bas", v: 19.8, u: "m/s", p: { 392: "formule", 14: "formule", 196: "formule" } } ],
  "Pendule lâché": [ { q: "Vitesse au point bas", v: 3.13, u: "m/s", p: { 9.81: "formule", 2.21: "formule" } } ],
  "Ressort qui propulse": [ { q: "Vitesse de sortie", v: 2, u: "m/s", p: { 4: "formule", 20: "unites", 0.2: "formule" } } ],
  "Toboggan avec frottement": [ { q: "Énergie dissipée", v: 852, u: "J", tol: 0.01, p: { 1600: "concept", 2452: "concept", 4052: "signe" } } ],
  "Hauteur minimale d’un looping": [ { q: "Rapport h / R", v: 2.5, u: "", p: { 2: "concept", 3: "calcul" } } ],
  "Pendule inversé — la marche (examen)": [
    { q: "(a) Montée de la hanche h", v: 7.08, u: "cm", p: { 33.4: "trigo", 0.0708: "unites", 82.9: "concept" } },
    { q: "(b) Vitesse au sommet", v: 0.755, u: "m/s", p: { 0.57: "calcul", 0.221: "formule" } },
    { q: "(b) Vitesse minimale au double appui", v: 1.18, u: "m/s", p: { 1.39: "calcul", 11.8: "unites" } },
    { q: "(c) Vitesse maximale de marche", v: 2.97, u: "m/s", p: { 4.2: "formule", 10.7: "unites" } }
  ]
});

/* Chapitres « Les ondes », « Mécanique des fluides », « Électrostatique », « Magnétisme », « Optique » (13/11/2026) */
Object.assign(window.SFA_NUM, {
  "Longueur d’onde d’un son": [ { q: "Longueur d'onde λ", v: 0.773, u: "m", p: { 1.294: "formule", 149600: "formule" } } ],
  "Lire une équation d’onde": [
    { q: "Fréquence f", v: 2, u: "Hz", p: { 12.57: "formule", 4: "formule" } },
    { q: "Longueur d'onde λ", v: 4, u: "m", p: { 0.5: "formule", 1.571: "formule" } },
    { q: "Vitesse v", v: 8, u: "m/s", p: { 2: "formule" } }
  ],
  "Corde de guitare": [
    { q: "Vitesse v", v: 100, u: "m/s", p: { 10000: "formule", 1: "formule" } },
    { q: "Fréquence du fondamental f₁", v: 50, u: "Hz", p: { 100: "formule", 25: "formule" } }
  ],
  "Mode 3 d’une corde": [
    { q: "Nombre de nœuds (extrémités comprises)", v: 4, u: "", tol: 0.001, p: { 3: "concept", 2: "concept" } },
    { q: "Nombre de ventres", v: 3, u: "", tol: 0.001, p: { 4: "concept" } },
    { q: "Longueur d'onde λ₃", v: 0.8, u: "m", p: { 0.4: "formule", 3.6: "formule", 1.2: "formule" } }
  ],
  "Interférence de deux sources (examen)": [
    { q: "(a) Longueur d'onde λ", v: 300, u: "m", p: { 0.0033: "formule", 0.3: "unites" } },
    { q: "(a) Différence de marche δ", v: 50, u: "m", tol: 0.02, p: { 450: "concept", 2050: "concept" } },
    { q: "(b) Amplitude résultante (en multiple de A)", v: 1.73, u: "× A", tol: 0.02, p: { 1: "formule", 2: "concept", 0.866: "formule" } },
    { q: "(c) Distance P₁P₂ pour un minimum", v: 789, u: "m", tol: 0.01, p: { 150: "concept", 1136: "concept" } }
  ],
  "Pression en profondeur": [ { q: "Pression absolue", v: 199.4, u: "kPa", tol: 0.01, p: { 98.1: "concept", 199400: "unites", 111.1: "formule" } } ],
  "Presse hydraulique": [ { q: "Force sur S₂", v: 1000, u: "N", p: { 2.5: "formule", 250: "formule" } } ],
  "Continuité dans un tuyau": [ { q: "Vitesse dans la partie étroite", v: 4, u: "m/s", p: { 2: "formule", 0.25: "formule" } } ],
  "Trois pistons au mercure (examen)": [
    { q: "(a) Surpression sous A", v: 4905, u: "Pa", tol: 0.01, p: { 4.905: "unites", 490.5: "unites" } },
    { q: "(a) Surpression sous B", v: 7848, u: "Pa", tol: 0.01, p: { 7.848: "unites", 784.8: "unites" } },
    { q: "(b) Dénivellation entre A et B", v: 2.21, u: "cm", p: { 30: "concept", 0.0221: "unites" } },
    { q: "(c) Masse à poser sur C", v: 1.46, u: "kg", p: { 2: "concept", 2.54: "signe" } }
  ],
  "Réservoir sous air comprimé (examen)": [
    { q: "(a) Volume d'eau tiré", v: 24, u: "L", p: { 64: "concept", 25: "formule", 15: "formule", 40: "concept" } },
    { q: "(b) Pression relative au robinet, juste après l'arrêt", v: 2.41, u: "bar", tol: 0.01, p: { 3.41: "concept", 3: "concept" } },
    { q: "(b) Pression relative au robinet, juste avant le redémarrage", v: 0.911, u: "bar", tol: 0.01, p: { 1.91: "concept", 1.5: "concept" } },
    { q: "(c) Hauteur maximale au-dessus de l'eau du ballon", v: 15.3, u: "m", p: { 25.5: "concept" } }
  ],
  "Réseau vasculaire — Poiseuille (examen)": [
    { q: "(a) Résistance de la zone rétrécie", v: 3.93e8, u: "Pa·s/m³", tol: 0.02, p: { 3.93e-4: "unites" } },
    { q: "(a) Facteur par rapport au tronçon sain", v: 39.1, u: "×", tol: 0.02, p: { 6.25: "formule", 2.5: "formule" } },
    { q: "(b) Chute de pression dans la sténose, en Pa", v: 1572, u: "Pa", tol: 0.02, p: { 11.8: "unites", 1.57e9: "unites" } },
    { q: "(b) La même chute, en mmHg", v: 11.8, u: "mmHg", tol: 0.02, p: { 1572: "unites", 2.1e5: "unites" } },
    { q: "(c) Part du débit dans le pontage", v: 83.4, u: "%", tol: 0.01, p: { 16.6: "concept" } },
    { q: "(c) Nouvelle chute de pression entre les extrémités du pontage", v: 261, u: "Pa", tol: 0.02, p: { 1885: "concept", 1.96: "unites" } }
  ],
  "Compter les électrons": [ { q: "Nombre d'électrons", v: 3e13, u: "", p: { 3e19: "unites", 3e7: "unites", 7.68e-25: "formule" } } ],
  "Loi de Coulomb": [ { q: "Force F", v: 0.6, u: "N", p: { 0.18: "formule", 6e5: "unites", 6000: "unites" } } ],
  "Jouer avec r et q": [
    { q: "(a) Facteur sur F si r double", v: 0.25, u: "×", p: { 0.5: "formule", 4: "formule" } },
    { q: "(b) Facteur si une charge double", v: 2, u: "×" },
    { q: "(c) Facteur si les deux doublent", v: 4, u: "×", p: { 2: "formule" } }
  ],
  "Champ électrique d’une charge": [
    { q: "Champ E", v: 1.125e6, u: "N/C", tol: 0.025, p: { 2.25e5: "formule", 1.125e2: "unites" } },
    { q: "Force sur q", v: 1.125e-3, u: "N", tol: 0.025, p: { 1.125: "unites" } }
  ],
  "Point d’équilibre entre deux charges": [ { q: "Distance x / d depuis la charge 4q", v: 0.667, u: "", p: { 0.333: "concept", 0.8: "formule", 0.2: "formule" } } ],
  "Deux boules suspendues (examen)": [ { q: "Charge q", v: 24, u: "nC", tol: 0.03, p: { 0.024: "unites", 2.4e-8: "unites", 48: "formule" } } ],
  "Force de Lorentz": [ { q: "Force F", v: 1.6e-13, u: "N", p: { 6.4e-13: "formule", 1.6e-19: "concept" } } ],
  "Force de Laplace sur un fil": [ { q: "Force F", v: 0.6, u: "N", p: { 3.75: "formule", 2.4: "formule" } } ],
  "Angle et signe de la charge": [ { q: "Norme de F", v: 1.6e-14, u: "N", p: { 2.77e-14: "trigo", 3.2e-14: "trigo" } } ],
  "Champ créé par un fil": [ { q: "Champ B", v: 40, u: "μT", p: { 4e-5: "unites", 251: "formule", 2e-4: "formule" } } ],
  "Rayon cyclotron": [
    { q: "Rayon R", v: 4.18, u: "cm", tol: 0.02, p: { 0.0418: "unites", 418: "unites" } },
    { q: "Période", v: 1.31e-7, u: "s", tol: 0.02 }
  ],
  "Sélecteur de vitesse + spectromètre (examen)": [
    { q: "(a) Vitesse non déviée", v: 5e5, u: "m/s", p: { 8e4: "formule", 2e-6: "formule" } },
    { q: "(b) Masse de l'ion", v: 10, u: "u", tol: 0.03, p: { 1.66e-26: "unites" } }
  ],
  "Indice et vitesse": [ { q: "Vitesse dans le verre", v: 2e8, u: "m/s", p: { 4.5e8: "formule", 3e8: "concept" } } ],
  "Snell-Descartes air → eau": [ { q: "Angle de réfraction θ₂", v: 32.1, u: "°", p: { 70.1: "formule", 33.8: "trigo", 0.56: "unites" } } ],
  "Angle critique et fibre optique": [ { q: "Angle critique θc", v: 41.8, u: "°", p: { 48.2: "trigo", 33.7: "trigo", 0.73: "unites" } } ],
  "Lentille : image réelle": [
    { q: "Position de l'image dᵢ", v: 15, u: "cm", p: { 7.5: "formule", "-15": "signe", 20: "formule" } },
    { q: "Grandissement γ", v: -0.5, u: "", p: { 0.5: "signe", "-2": "formule" } }
  ],
  "Lentille : la loupe": [
    { q: "Position de l'image dᵢ (négative si virtuelle)", v: -15, u: "cm", p: { 15: "signe", 3.75: "formule" } },
    { q: "Grandissement γ", v: 2.5, u: "", p: { "-2.5": "signe" } }
  ],
  "Traversée d’une vitre (examen)": [
    { q: "(a) Angle dans le verre θ₂", v: 35.3, u: "°", p: { 60: "concept", 54.7: "trigo" } },
    { q: "(c) Décalage latéral d", v: 5.12, u: "mm", tol: 0.03, p: { 0.512: "unites", 0.00512: "unites" } }
  ]
});

/* Chapitres « Thermodynamique » et « Physique nucléaire » ajoutés le 13/11/2026 */
Object.assign(window.SFA_NUM, {
  "Pression d’un gaz parfait": [ { q: "Pression P", v: 4.99, u: "bar", p: { 499: "unites", 0.0499: "unites", 49.9: "unites" } } ],
  "Chauffage isobare de l’air": [
    { q: "Travail fourni W", v: 831, u: "J", p: { 2079: "formule", 2910: "formule" } },
    { q: "Chaleur reçue Q", v: 2910, u: "J", p: { 2079: "formule", 1247: "formule" } },
    { q: "Variation d'énergie interne ΔU", v: 2079, u: "J", p: { 3741: "signe", 1247: "formule" } }
  ],
  "Détente isotherme": [
    { q: "Travail fourni W", v: 2740, u: "J", p: { 4988: "formule", 1190: "formule" } },
    { q: "Chaleur reçue Q", v: 2740, u: "J", p: { 0: "concept", "-2740": "signe" } }
  ],
  "Compression adiabatique de l’air": [
    { q: "Pression finale P₂", v: 6.96, u: "bar", p: { 4: "concept", 0.144: "formule" } },
    { q: "Température finale T₂", v: 522, u: "K", p: { 1200: "concept", 300: "concept", 249: "unites" } }
  ],
  "Travail d’un cycle rectangulaire (examen)": [
    { q: "Travail net W", v: 4000, u: "J", p: { "-4000": "signe", 6000: "formule", 2000: "formule", 40: "unites" } },
    { q: "Chaleur nette reçue Q", v: 4000, u: "J", p: { 0: "concept", "-4000": "signe" } }
  ],
  "Activité d’un traceur au technétium": [ { q: "Activité après 24 h", v: 50, u: "MBq", p: { 200: "formule", 0: "concept", 100: "calcul" } } ],
  "Constante radioactive du fluor 18": [ { q: "λ", v: 1.05e-4, u: "s⁻¹", p: { 6.3e-3: "unites", 9.53e3: "formule", 1.52e-4: "formule" } } ],
  "Datation au carbone 14": [ { q: "Âge", v: 11460, u: "ans", p: { 5730: "formule", 17190: "formule", 2865: "formule" } } ],
  "Rayons X à travers l’os": [
    { q: "Pourcentage transmis", v: 33.3, u: "%", p: { 66.7: "concept", 1.1: "formule", 10: "formule" } },
    { q: "Couche de demi-atténuation", v: 1.26, u: "cm", p: { 0.79: "formule", 0.38: "formule" } }
  ],
  "Iode 131 : attendre la décroissance": [ { q: "Durée", v: 53.3, u: "jours", p: { 794: "formule", 36.9: "formule", 802: "formule" } } ]
});
/* Ajout du 13/11/2026 (vers 02 h 30) : exercices à valeurs fixes des chapitres Trigonométrie, Vecteurs, Décomposer une force et Moment de force.
   Les exercices dont l'énoncé dépend d'un curseur ne sont pas concernés. */
window.SFA_NUM = Object.assign(window.SFA_NUM || {}, {
  "Conversion degrés ↔ radians": [{ q: "150° en radians", v: 2.618, u: "rad", tol: 0.01, p: { 8594: "unites" } }, { q: "3π/4 rad en degrés", v: 135, u: "°", tol: 0.005, p: { 2.356: "unites" } }],
  "Valeurs remarquables": [{ q: "cos 60°", v: 0.5, u: "", tol: 0.01, p: { 0.866: "trigo" } }, { q: "sin 30°", v: 0.5, u: "", tol: 0.01, p: { 0.866: "trigo" } }, { q: "tan 45°", v: 1, u: "", tol: 0.01 }],
  "L’échelle contre le mur": [{ q: "Hauteur sur le mur", v: 4.70, u: "m", tol: 0.01, p: { 1.71: "trigo" } }, { q: "Distance du pied au mur", v: 1.71, u: "m", tol: 0.015, p: { 4.70: "trigo" } }],
  "Norme et direction": [{ q: "Norme", v: 5, u: "", tol: 0.005, p: { 7: "formule", 25: "formule" } }, { q: "Angle avec l'axe x", v: 53.1, u: "°", tol: 0.005, p: { 36.9: "trigo" } }],
  "Somme de deux vecteurs": [{ q: "1re composante", v: 1, u: "", tol: 0.001, p: { 3: "signe" } }, { q: "2e composante", v: 4, u: "", tol: 0.001 }, { q: "Norme", v: 4.12, u: "", tol: 0.01, p: { 17: "formule", 5: "formule" } }],
  "Produit scalaire et travail": [{ q: "Travail W", v: 6, u: "J", tol: 0.01, p: { 10.39: "trigo", 12: "trigo" } }],
  "Trouver k pour que ā ⟂ b̄": [{ q: "k", v: 1, u: "", tol: 0.001, p: { "-1": "signe", "-4": "concept" } }],
  "Angle entre deux vecteurs": [{ q: "Angle θ", v: 36.9, u: "°", tol: 0.005, p: { 0.8: "trigo", 53.1: "trigo" } }],
  "Produit vectoriel et aire": [{ q: "Composante z de ā × b̄", v: 2, u: "", tol: 0.001, p: { "-2": "signe" } }, { q: "Norme (aire)", v: 2, u: "", tol: 0.001 }],
  "Projeter un vecteur sur un autre": [{ q: "Projection scalaire", v: 4, u: "", tol: 0.005, p: { 20: "formule", 4.47: "formule" } }, { q: "Vecteur projeté : x", v: 2.4, u: "", tol: 0.005 }, { q: "Vecteur projeté : y", v: 3.2, u: "", tol: 0.005 }],
  "Aire d’un triangle par le produit vectoriel": [{ q: "Aire du triangle", v: 5.5, u: "unités²", tol: 0.005, p: { 11: "formule" } }],
  "Produit vectoriel en composantes (3D)": [{ q: "c̄ : x", v: 2, u: "", tol: 0.001, p: { "-2": "signe" } }, { q: "c̄ : y", v: -4, u: "", tol: 0.001, p: { 4: "signe" } }, { q: "c̄ : z", v: 5, u: "", tol: 0.001, p: { "-5": "signe" } }, { q: "‖c̄‖", v: 6.71, u: "", tol: 0.01, p: { 45: "formule" } }],
  "Moment d’une force (examen)": [{ q: "M_z", v: -2.6, u: "N·m", tol: 0.01, p: { 2.6: "signe", "-1.4": "signe" } }, { q: "Bras de levier d", v: 0.52, u: "m", tol: 0.01 }],
  "Échauffement : force selon x": [{ q: "Fₓ", v: 10, u: "N", tol: 0.001 }, { q: "F_y", v: 0, u: "N", tol: 0.01 }],
  "Le poids": [{ q: "Pₓ", v: 0, u: "N", tol: 0.01 }, { q: "P_y", v: -20, u: "N", tol: 0.001, p: { 20: "signe" } }],
  "Force alignée": [{ q: "Moment M", v: 0, u: "N·m", tol: 0.01 }],
  "Force de travers": [{ q: "Moment M", v: 8.66, u: "N·m", tol: 0.01, p: { 5: "trigo", 10: "trigo" } }],
  "Force alignée avec le bras": [{ q: "Moment M", v: 0, u: "N·m", tol: 0.01, p: { 10: "concept" } }],
  "Clé tirée de travers": [{ q: "Moment M", v: 1.0, u: "N·m", tol: 0.01, p: { 1.73: "trigo", 2: "trigo" } }],
  "Balançoire": [{ q: "Distance de l'adulte", v: 0.75, u: "m", tol: 0.01, p: { 3: "formule" } }],
  "La balançoire": [{ q: "Distance de l'amie", v: 1.5, u: "m", tol: 0.01, p: { 2.67: "formule" } }],
  "Deux forces, sens opposés": [{ q: "Moment résultant (antihoraire +)", v: -0.5, u: "N·m", tol: 0.01, p: { 0.5: "signe", 8.5: "signe" } }],
  "Poutre chargée (examen)": [{ q: "Force F", v: 533, u: "N", tol: 0.01, p: { 500: "formule", 400: "formule" } }]
});
