/* Chimie 4e · chapitre 3 · Masse molaire et calculs de masse */
SFA.sim({
  id:"c4-c03-calculateur", ch:"c03", tag:"Classique",
  titre:"Le calculateur de masse molaire",
  resume:"Écris une formule (même avec parenthèses ou hydrate) : la masse molaire et la composition s'affichent atome par atome.",
  but:"Choisis un exemple ou tape ta formule (Ca(OH)2, Al2(SO4)3, CuSO4.5H2O…), puis règle une masse pour trouver n.",
  aRetenir:"M = somme des masses de tous les atomes de la formule. Un indice multiplie l'atome ; un indice après une parenthèse multiplie tout le groupe. Puis n = m / M.",
  piege:"Dans Ca(OH)₂ il y a 2 O et 2 H : l'indice 2 s'applique au groupe entier. Dans un hydrate, le point « · » ajoute la masse de l'eau : CuSO₄·5H₂O.",
  build:function(k, S){
    var c = k.canvas(280);
    var ex = k.select("Exemples", [["Ca(OH)2","Ca(OH)₂ — hydroxyde de calcium"],["Al2(SO4)3","Al₂(SO₄)₃ — sulfate d'aluminium"],["C6H12O6","C₆H₁₂O₆ — glucose"],["CuSO4.5H2O","CuSO₄·5H₂O — sulfate de cuivre hydraté"],["(NH4)2SO4","(NH₄)₂SO₄ — sulfate d'ammonium"],["NaHCO3","NaHCO₃ — bicarbonate de sodium"],["Ca3(PO4)2","Ca₃(PO₄)₂ — phosphate de calcium"]], "Ca(OH)2", function(v){ f.set(v); });
    var f = k.input("Formule", "Ca(OH)2");
    var m = k.slider("Masse de l'échantillon", 0, 200, 1, 37, "g");
    var ro = k.readouts(["Masse molaire M", "n = m / M", "N molécules"]);
    var nt = k.note("", "");
    k.draw(function(){
      var cmp = C4.parse(f.value); c.clear(); C4.bg(c);
      if (!cmp){ nt.set("Formule non reconnue. Respecte les majuscules (Ca, pas CA) et utilise des parenthèses ( ). Éléments connus : H, C, N, O, Na, Mg, Al, S, Cl, K, Ca, Fe, Cu, Zn, Ag, Ba, Pb, P, F, Br, I, Li, Mn, Cr, Au.", "warn"); ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); return; }
      var els = Object.keys(cmp), Mt = C4.M(f.value);
      var y = 28; C4.label(c, C4.uni(f.value.replace(/\./g, "·")), c.W / 2, 22, "#0f1b2d", 20);
      var x0 = 20, wbar = c.W - 40, acc = 0, cols = ["#1f4b9e", "#c0321d", "#24775a", "#c26a0c", "#6236c4", "#0e7f96", "#8a95a3", "#c8a600"];
      els.forEach(function(e, i){
        var mm = cmp[e] * C4.MM[e], fr = mm / Mt;
        c.ctx.fillStyle = cols[i % cols.length]; c.ctx.fillRect(x0 + acc * wbar, 44, fr * wbar - 1, 26); acc += fr;
        var ty = 96 + i * 22;
        c.ctx.fillStyle = cols[i % cols.length]; c.ctx.fillRect(x0, ty - 7, 14, 14);
        C4.label(c, e + " : " + cmp[e] + " × " + S.fmt(C4.MM[e], 1) + " = " + S.fmt(mm, 1) + " g/mol  (" + S.fmt(100 * fr, 1) + " %)", x0 + 22, ty, "#2c3a4e", 13, "left");
      });
      C4.label(c, "M = " + S.fmt(Mt, 1) + " g/mol", c.W / 2, Math.min(c.H - 14, 100 + els.length * 22 + 12), "#1f4b9e", 16);
      var n = m.value / Mt;
      ro.set(0, S.fmt(Mt, 1) + " g/mol"); ro.set(1, S.fmt(n, 3) + " mol"); ro.set(2, S.sci(n * 6.02e23, 2));
      nt.set("Masses atomiques arrondies (H 1 ; C 12 ; N 14 ; O 16 ; Na 23 ; S 32 ; Cl 35,5 ; Ca 40 ; Cu 63,5…). Barre : part de chaque élément dans la masse.", "");
    });
  }
});

SFA.sim({
  id:"c4-c03-balance", ch:"c03", tag:"Graphe",
  titre:"La balance et la droite m = n·M",
  resume:"Deux balances, deux substances, le même nombre de moles : les masses sont différentes. Sur le graphe m(n), la pente est la masse molaire.",
  but:"Verse de la substance A sur la balance de gauche (glisse la cuillère ou le point du graphe). La balance de droite contient toujours la même quantité de matière de B. Compare les masses et les pentes. Défi : pèse exactement la quantité de matière demandée.",
  aRetenir:"n = m / M et m = n · M. Une même quantité de matière (donc le même nombre d'entités) de deux substances différentes n'a pas la même masse. Sur le graphique m(n), chaque substance donne une droite passant par l'origine, de pente M : plus M est grand, plus la droite est raide.",
  piege:"Ne confonds pas g (masse), mol (quantité) et g/mol (masse molaire). Si tu obtiens des « g/mol » au lieu de « mol », tu as multiplié au lieu de diviser. Et « 1 mol de fer » n'a pas la même masse que « 1 mol d'eau » : 56 g contre 18 g.",
  build:function(k, S){
    var c = k.canvas(280), g = k.canvas(200), P = S.draw.palette;
    var L = [["H2O","eau H₂O","liq","#8fc3ea"],["NaCl","sel NaCl","pow","#f4f6f8"],["CaCO3","calcaire CaCO₃","pow","#ece6da"],["C6H12O6","glucose C₆H₁₂O₆","pow","#fbfbf6"],["CuSO4","sulfate de cuivre CuSO₄","pow","#3d8fd1"],["S","soufre S","pow","#f2d43c"],["Fe","fer Fe","pow","#7c838c"],["Cu","cuivre Cu","pow","#c27a42"],["Au","or Au","pow","#e2b53a"]];
    function info(f){ return L.filter(function(x){ return x[0] === f; })[0]; }
    var A = k.select("Substance A (balance de gauche)", L.map(function(x){ return [x[0], x[1]]; }), "H2O", function(){ dfOk = false; });
    var B = k.select("Substance B (même n, à droite)", L.map(function(x){ return [x[0], x[1]]; }), "CaCO3");
    var mA = k.slider("Masse de A versée", 0, 600, 0.5, 18, "g", function(){ dfOk = false; });
    var ro = k.readouts(["M(A)", "n(A) = m/M", "M(B)", "m(B) pour le même n"]);
    var nt = k.note("", "");
    var dft = null, dfOk = false, won = 0, pour = 0;
    var TARG = [0.25, 0.5, 1.5, 0.1, 2, 0.75];
    k.button("Défi : pèse une quantité donnée", function(){ var t = TARG[Math.floor(Math.random() * TARG.length)], s = L[Math.floor(Math.random() * L.length)][0]; A.set(s); mA.set(0); dft = {n:t, f:s}; dfOk = false; }, true);
    var lp = k.loop(function(dt){ pour = Math.max(0, pour - dt * 2.5); k.redraw(); if (pour <= 0) lp.pause(); });
    var G = {}, gx = null;
    function setM(m){ var old = mA.value; mA.set(Math.round(Math.max(0, Math.min(600, m)) * 2) / 2); if (mA.value > old){ pour = 1; lp.play(); } dfOk = false; }
    /* cuillère : glisser vers le haut/bas au-dessus du plateau verse/retire de la substance */
    c.pointer(function(type, p){
      if (type === "down") G.drag = Math.abs(p.x - G.ax) < 70 && p.y < G.panY + 10 ? {y:p.y, m:mA.value} : null;
      if (type === "drag" && G.drag){ setM(G.drag.m + (G.drag.y - p.y) * 3 * C4.M(A.value) / 220); k.redraw(); }
      if (type === "up") G.drag = null;
    });
    g.pointer(function(type, p){ if (!gx || (type !== "down" && type !== "drag")) return; var n = Math.max(0, Math.min(3, gx.ix(p.x))); setM(n * C4.M(A.value)); k.redraw(); });
    function balance(cx, base, w, mass, sub, col, lbl){
      var ctx = c.ctx, inf = info(sub), h = Math.min(56, w * 0.36), panY = base - h - 6;
      ctx.save();
      ctx.fillStyle = P5c.lin(ctx, 0, base - h, 0, base, "#eef1f5", "#c5ccd6"); C4.rr(ctx, cx - w / 2, base - h, w, h, 8); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#9aa5b4"; ctx.fillRect(cx - 4, panY, 8, 8);
      ctx.fillStyle = "#d7dde5"; ctx.beginPath(); ctx.ellipse(cx, panY, w * 0.42, 6, 0, 0, 7); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.stroke();
      ctx.restore();
      S.draw.display(c, S.fmt(mass, mass < 100 ? 2 : 1) + " g", cx, base - h / 2 + 2, {w:Math.min(112, w * 0.7), h:Math.min(34, h * 0.68), size:Math.min(16, w * 0.1)});
      /* contenu : liquide dans un bécher, ou tas de poudre (volume ∝ masse / densité approximative) */
      var top = panY - 4;
      if (inf[2] === "liq"){ var bw = Math.min(w * 0.5, 64), bh = bw * 1.15, fr = Math.min(0.92, mass / 600 * 1.0 + (mass > 0 ? 0.03 : 0)); C4.beaker2(c, cx - bw / 2, top - bh, bw, bh, fr, "#5aa5de", {ticks:4}); }
      else if (mass > 0){ var hh = Math.min(w * 0.42, 6 + 7 * Math.cbrt(mass)), ww = Math.min(w * 0.8, hh * 2.4);
        ctx.save(); ctx.fillStyle = inf[3]; ctx.strokeStyle = "rgba(15,27,45,.3)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(cx - ww / 2, top + 2); ctx.quadraticCurveTo(cx, top - hh * 1.8, cx + ww / 2, top + 2); ctx.closePath(); ctx.fill(); ctx.stroke();
        var r = C4.rnd(5); ctx.fillStyle = "rgba(255,255,255,.55)"; for (var i = 0; i < 18; i++){ var u = r() - .5, vv = r(); ctx.fillRect(cx + u * ww * 0.8 * (1 - vv * .6), top - vv * hh * 0.8, 1.6, 1.6); } ctx.restore(); }
      C4.t(c, lbl, cx, base + 14, {size:12, color:col});
      return panY;
    }
    var P5c = {lin:function(ctx, x0, y0, x1, y1, a, b){ var gg = ctx.createLinearGradient(x0, y0, x1, y1); gg.addColorStop(0, a); gg.addColorStop(1, b); return gg; }};
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, MA = C4.M(A.value), MB = C4.M(B.value), m = mA.value, n = m / MA, mB = n * MB, small = W < 420;
      C4.bg(c, H - 26);
      var bw = Math.min(W * 0.42, 200), base = H - 28, xa = W * 0.27, xb = W * 0.73;
      G.ax = xa; G.panY = balance(xa, base, bw, m, A.value, "#1f4b9e", "A : " + C4.uni(A.value));
      balance(xb, base, bw, mB, B.value, "#c0321d", "B : " + C4.uni(B.value));
      /* cuillère et filet de poudre */
      var sy = Math.max(30, G.panY - 120), sx = xa - bw * 0.08;
      ctx.save(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(sx - 50, sy - 14); ctx.lineTo(sx - 8, sy); ctx.stroke();
      ctx.fillStyle = "#b8c0cc"; ctx.beginPath(); ctx.ellipse(sx, sy + 2, 12, 6, 0.3, 0, 7); ctx.fill(); ctx.restore();
      if (pour > 0){ var inf = info(A.value); for (var i = 0; i < 10; i++){ var yy = sy + 8 + ((i * 13 + (1 - pour) * 140) % (G.panY - sy - 10)); S.draw.dot(c, sx + Math.sin(i * 2.1) * 2.5, yy, 2.2, inf[2] === "liq" ? "#5aa5de" : C4.mix(inf[3], "#5f6b7a", 0.35)); } }
      C4.t(c, "glisse la cuillère ↑ pour verser", xa, 14, {size:11.5, color:"#5f6b7a", weight:600});
      /* même nombre d'entités */
      S.draw.label(c, "même n = " + S.fmt(n, 3) + " mol", W / 2, small ? 40 : 36, {color:P.violet, size:12});
      C4.t(c, "N = " + C4.sciU(n * 6.02e23, 2) + " entités", W / 2, small ? 60 : 56, {size:11.5, color:"#4b2a99", weight:600});
      /* graphe m(n) */
      g.clear();
      var ymax = Math.max(MA, MB) * 3 * 1.05;
      gx = S.draw.axes(g, {x0:0, x1:3, y0:0, y1:ymax, xl:"n (mol)", yl:"m (g)", stepX:0.5, l:48});
      S.draw.line(g, gx.X(0), gx.Y(0), gx.X(3), gx.Y(MA * 3), "#1f4b9e", 3); S.draw.line(g, gx.X(0), gx.Y(0), gx.X(3), gx.Y(MB * 3), "#c0321d", 3);
      C4.tag(g, "pente M(A) = " + S.fmt(MA, 1) + " g/mol", gx.X(0.55), 14, "#1f4b9e", 11, "left");
      C4.tag(g, "pente M(B) = " + S.fmt(MB, 1) + " g/mol", gx.X(0.55), 32, "#c0321d", 11, "left");
      if (dft && A.value === dft.f){ S.draw.line(g, gx.X(dft.n), gx.Y(0), gx.X(dft.n), gx.Y(ymax), P.amber, 1.8, [4, 4]); C4.tag(g, "cible " + S.fmt(dft.n, 2) + " mol", gx.X(dft.n) + 4, gx.Y(ymax * 0.55), "#8a5200", 11, "left"); }
      var nn = Math.min(n, 3);
      [[MA, "#1f4b9e"], [MB, "#c0321d"]].forEach(function(p){ S.draw.line(g, gx.X(nn), gx.Y(0), gx.X(nn), gx.Y(p[0] * nn), p[1], 1, [3, 3]); S.draw.line(g, gx.X(0), gx.Y(p[0] * nn), gx.X(nn), gx.Y(p[0] * nn), p[1], 1, [3, 3]); });
      C4.ion(g, gx.X(nn), gx.Y(MB * nn), 6, "#c0321d", "", {}); C4.ion(g, gx.X(nn), gx.Y(MA * nn), 8, "#1f4b9e", "", {});
      ro.set(0, S.fmt(MA, 1) + " g/mol"); ro.set(1, dft ? "?" : S.fmt(n, 3) + " mol"); ro.set(2, S.fmt(MB, 1) + " g/mol"); ro.set(3, S.fmt(mB, 1) + " g");
      if (dft){
        var need = dft.n * C4.M(dft.f), okk = A.value === dft.f && Math.abs(m - need) <= Math.max(0.5, need * 0.01);
        if (okk && !dfOk){ dfOk = true; won++; }
        nt.set("<b>Défi</b> : pèse " + S.fmt(dft.n, 2) + " mol de " + C4.uni(dft.f) + " (n est masqué). " + (A.value !== dft.f ? "Reprends la substance du défi." : okk ? "✅ Réussi : m = n × M = " + S.fmt(dft.n, 2) + " × " + S.fmt(C4.M(dft.f), 1) + " = " + S.fmt(need, 1) + " g. " + won + " défi(s) réussi(s)." : "La balance indique " + S.fmt(m, 1) + " g : " + (m < need ? "il en manque." : "il y en a trop.")), okk ? "ok" : "");
      } else nt.set(m === 0 ? "Balance vide : verse de la substance A." : "A : n = m / M = " + S.fmt(m, 1) + " / " + S.fmt(MA, 1) + " = " + S.fmt(n, 3) + " mol. Pour le même nombre d'entités, B pèse " + S.fmt(mB, 1) + " g : " + (MB > MA ? "plus lourd, car M(B) > M(A)." : MB < MA ? "plus léger, car M(B) < M(A)." : "pareil, même masse molaire."), "");
    });
  }
});

SFA.sim({
  id:"c4-c03-hydrate", ch:"c03", tag:"Expérience",
  titre:"Chauffer un hydrate : trouver x",
  resume:"Un sel hydraté perd son eau quand on le chauffe : la perte de masse donne le nombre x de molécules d'eau.",
  but:"Choisis un hydrate et une masse, chauffe pendant plusieurs minutes, puis calcule x à partir des masses avant et après.",
  aRetenir:"x = n(H₂O) / n(sel anhydre), avec n(H₂O) = (m avant − m après) / 18 et n(anhydre) = m après / M(anhydre). Il faut chauffer jusqu'à masse constante.",
  piege:"Si tu arrêtes trop tôt, il reste de l'eau : la masse n'est pas constante et x calculé est trop petit.",
  build:function(k, S){
    var c = k.canvas(300);
    var H = [["CuSO4","5","CuSO₄·5H₂O"],["MgSO4","7","MgSO₄·7H₂O"],["Na2CO3","10","Na₂CO₃·10H₂O"],["CaCl2","2","CaCl₂·2H₂O"]];
    var h = k.select("Hydrate", H.map(function(x, i){ return [i, x[2]]; }), 0);
    var m0 = k.slider("Masse de départ", 5, 25, 0.5, 12.5, "g");
    var t = k.slider("Durée de chauffage", 0, 10, 0.5, 0, "min");
    var ro = k.readouts(["Masse mesurée", "Eau perdue", "x trouvé"]);
    var nt = k.note("", "");
    function frac(tt){ var u = Math.min(1, tt / 8); return u * u * (3 - 2 * u); }
    var lp = k.loop(function(dt){ var v = Math.min(10, t.value + dt * 1.2); t.set(v); if (v >= 10) lp.pause(); k.redraw(); });
    k.button("▶ Chauffer", function(){ if (t.value >= 10) t.set(0); lp.play(); }, true); k.button("❚❚ Pause", function(){ lp.pause(); }); k.button("↺ Refroidir", function(){ lp.pause(); t.set(0); });
    k.draw(function(){
      var hh = H[+h.value], x = +hh[1], Man = C4.M(hh[0]), Mh = Man + 18 * x, mi = m0.value;
      var mw = mi * 18 * x / Mh, f = frac(t.value), mnow = mi - f * mw;
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx;
      var ax = S.draw.axes(c, {x0:0, x1:10, y0:0, y1:Math.ceil(mi / 5) * 5, xl:"t (min)", yl:"m (g)", l:42});
      var pts = []; for (var i = 0; i <= 100; i++){ var tt = i / 10; pts.push([tt, mi - frac(tt) * mw]); }
      ctx.save(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = 3; ctx.beginPath(); pts.forEach(function(p, j){ if (j) ctx.lineTo(ax.X(p[0]), ax.Y(p[1])); else ctx.moveTo(ax.X(p[0]), ax.Y(p[1])); }); ctx.stroke(); ctx.restore();
      S.draw.dot(c, ax.X(t.value), ax.Y(mnow), 7, "#c0321d");
      var mfin = mi - mw; S.draw.line(c, ax.X(8), ax.Y(mfin), ax.X(10), ax.Y(mfin), "#24775a", 1.5, [4, 4]);
      var done = t.value >= 8, lost = mi - mnow, xe = (lost / 18) / (mnow / Man);
      /* creuset */
      var cx = W * 0.82, cy = 70, col = hh[0] === "CuSO4" ? "rgb(" + Math.round(47 + 200 * f) + "," + Math.round(111 + 130 * f) + "," + Math.round(208 + 30 * f) + ")" : "#f3f1ea";
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - 32, cy); ctx.lineTo(cx + 32, cy); ctx.lineTo(cx + 20, cy + 26); ctx.lineTo(cx - 20, cy + 26); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2; ctx.stroke();
      if (t.value > 0 && t.value < 8){ for (var q = 0; q < 4; q++) S.draw.dot(c, cx - 15 + q * 10 + Math.sin(t.value * 3 + q) * 4, cy - 10 - ((t.value * 20 + q * 9) % 30), 3, "rgba(120,160,200,.6)"); }
      C4.label(c, "creuset", cx, cy + 42, "#5f6b7a", 12);
      ro.set(0, S.fmt(mnow, 2) + " g"); ro.set(1, S.fmt(lost, 2) + " g"); ro.set(2, t.value > 0 ? S.fmt(xe, 2) : "—");
      if (t.value === 0) nt.set("Pèse l'hydrate, puis lance le chauffage.", "");
      else if (!done) nt.set("La masse diminue encore : l'eau n'est pas toute partie. Le x trouvé (" + S.fmt(xe, 2) + ") est trop petit. Continue jusqu'à masse constante.", "warn");
      else nt.set("Masse constante : " + S.fmt(mnow, 2) + " g de " + C4.sub(hh[0]) + ". n(eau) = " + S.fmt(lost / 18, 3) + " mol, n(anhydre) = " + S.fmt(mnow / Man, 3) + " mol, donc x = " + S.fmt(xe, 1) + " → " + C4.sub(hh[0]) + "·" + hh[1] + "H₂O.", "ok");
    });
  }
});

SFA.sim({
  id:"c4-c03-centesimale", ch:"c03", tag:"Niche",
  titre:"Quel engrais, quel minerai est le plus riche ?",
  resume:"Pose un sac d'engrais ou une caisse de minerai sur la balance : la loupe fait tourner l'entité chimique en 3D (molécule ou ions du solide) et montre la part de la masse qui revient à l'élément.",
  but:"Choisis une famille, puis clique sur un produit de l'étagère : il se pose sur la balance. Dans la loupe, l'entité (molécule, ou ions du solide ionique) pivote (fais-la tourner à la souris) et les atomes de l'élément sont cerclés d'or ; la barre des masses donne à chaque atome une largeur proportionnelle à sa masse molaire. Règle la masse du sac pour lire la masse d'élément qu'il contient.",
  aRetenir:"Pourcentage massique d'un élément = (nombre d'atomes de l'élément × M(élément)) / M(composé) × 100. Masse d'élément dans un échantillon = masse de l'échantillon × pourcentage / 100. Le composé le plus riche n'est pas celui qui a le plus d'atomes de l'élément, mais celui où l'élément pèse le plus dans la masse totale : NH₃ (82 % d'azote) est plus riche que (NH₄)₂SO₄ (21 %), qui en contient pourtant deux.",
  piege:"Un engrais « 46 % d'azote » ne contient pas 46 % de diazote N₂ : 46 % de sa masse est due à l'élément azote, lié dans la molécule d'urée. Et compter les atomes ne suffit pas : une mole d'atomes H (1 g) pèse 14 fois moins qu'une mole d'atomes N (14 g). Masses molaires arrondies : H 1, C 12, N 14, O 16, Na 23, Mg 24, S 32, Cl 35,5, K 39, Ca 40, Fe 56 g/mol.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var MOL = {
      uree:{atoms:[{p:[0, .15, 0], el:"C"}, {p:[0, 1.4, 0], el:"O"}, {p:[-1.15, -.55, 0], el:"N"}, {p:[1.15, -.55, 0], el:"N"}, {p:[-2.1, -.1, 0], el:"H"}, {p:[-1.2, -1.55, 0], el:"H"}, {p:[2.1, -.1, 0], el:"H"}, {p:[1.2, -1.55, 0], el:"H"}], bonds:[[0, 1, 2], [0, 2], [0, 3], [2, 4], [2, 5], [3, 6], [3, 7]]},
      nh3:{atoms:[{p:[0, .3, 0], el:"N"}, {p:[.98, -.1, 0], el:"H"}, {p:[-.49, -.1, .85], el:"H"}, {p:[-.49, -.1, -.85], el:"H"}], bonds:[[0, 1], [0, 2], [0, 3]]},
      hcl:{atoms:[{p:[-.7, 0, 0], el:"H"}, {p:[.6, 0, 0], el:"Cl"}], bonds:[[0, 1]]}
    };
    var G = {
      N:{nom:"Azote (N) dans des engrais", el:"N", l:[
        {f:"CO(NH2)2", nom:"urée", mol:"uree", pk:"sac", col:"#eef1f5"},
        {f:"NH4NO3", nom:"nitrate d'ammonium", ions:[["NH4", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#dfe8f3"},
        {f:"(NH4)2SO4", nom:"sulfate d'ammonium", ions:[["NH4", 1, 2], ["SO4", -2, 1]], pk:"sac", col:"#efe4cc"},
        {f:"NaNO3", nom:"nitrate de sodium", ions:[["Na", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#e9e3d3"},
        {f:"KNO3", nom:"nitrate de potassium", ions:[["K", 1, 1], ["NO3", -1, 1]], pk:"sac", col:"#f1e8de"},
        {f:"NH3", nom:"ammoniac liquéfié", mol:"nh3", pk:"citerne", col:"#f4f6f8"}]},
      Fe:{nom:"Fer (Fe) dans des minerais", el:"Fe", l:[
        {f:"FeO", nom:"wüstite", ions:[["Fe", 2, 1], ["O", -2, 1]], pk:"caisse", col:"#40454d"},
        {f:"Fe3O4", nom:"magnétite", ions:[["Fe", 2, 1], ["Fe", 3, 2], ["O", -2, 4]], pk:"caisse", col:"#25282d"},
        {f:"Fe2O3", nom:"hématite", ions:[["Fe", 3, 2], ["O", -2, 3]], pk:"caisse", col:"#8e3b2a"},
        {f:"FeCO3", nom:"sidérite", ions:[["Fe", 2, 1], ["CO3", -2, 1]], pk:"caisse", col:"#a8865a"},
        {f:"FeS2", nom:"pyrite", ions:[["Fe", 2, 1], ["S2", -2, 1]], pk:"caisse", col:"#c9a83a"}]},
      Ca:{nom:"Calcium (Ca) dans des composés", el:"Ca", l:[
        {f:"CaO", nom:"chaux vive", ions:[["Ca", 2, 1], ["O", -2, 1]], pk:"sac", col:"#f2f1ec"},
        {f:"Ca(OH)2", nom:"chaux éteinte", ions:[["Ca", 2, 1], ["OH", -1, 2]], pk:"sac", col:"#e7ecef"},
        {f:"CaCl2", nom:"chlorure de calcium", ions:[["Ca", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#dde9f0"},
        {f:"CaCO3", nom:"calcaire", ions:[["Ca", 2, 1], ["CO3", -2, 1]], pk:"caisse", col:"#d9d2bf"},
        {f:"CaSO4", nom:"sulfate de calcium", ions:[["Ca", 2, 1], ["SO4", -2, 1]], pk:"sac", col:"#efe9dc"}]},
      Cl:{nom:"Chlore (Cl) dans des composés", el:"Cl", l:[
        {f:"HCl", nom:"chlorure d'hydrogène", mol:"hcl", pk:"bouteille", col:"#9fb0c4"},
        {f:"MgCl2", nom:"chlorure de magnésium", ions:[["Mg", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#e4edf2"},
        {f:"CaCl2", nom:"chlorure de calcium", ions:[["Ca", 2, 1], ["Cl", -1, 2]], pk:"sac", col:"#dde9f0"},
        {f:"NaCl", nom:"chlorure de sodium", ions:[["Na", 1, 1], ["Cl", -1, 1]], pk:"sac", col:"#f3f4f6"},
        {f:"KCl", nom:"chlorure de potassium", ions:[["K", 1, 1], ["Cl", -1, 1]], pk:"sac", col:"#ecc9bb"}]}
    };
    var c = k.canvas(480); C4.v3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 540; });
    var g = k.select("Famille", Object.keys(G).map(function(x){ return [x, G[x].nom]; }), "N", function(){ st.sel = 0; st.fly = null; st.land = 1; build(); });
    var m = k.slider("Masse du sac (ou de la caisse)", 1, 100, 1, 50, "kg");
    var autoT = k.toggle("Défilement automatique des produits", true, function(v){ st.auto = v; st.tt = 0; });
    var ro = k.readouts(["Sur la balance", "% massique", "Masse d'élément", "Le plus riche"]);
    var nt = k.note("", "");
    var st = {sel:0, v:{a:0, b:.12, k:.06, bmin:-.35, bmax:.35, user:0}, t:0, fly:null, land:0, cnt:0, slots:[], unit:null, auto:true, tt:0};
    function goTo(i, from){ st.fromP = st.dispP; st.fromK = st.dispK; st.fly = {from:from, t:0}; st.sel = i; st.land = 0; st.cnt = 0; build(); }
    function fam(){ return G[g.value]; }
    function pct(pr, el){ var cmp = C4.parse(pr.f); return 100 * cmp[el] * C4.MM[el] / C4.M(pr.f); }
    /* entité en 3D : ions placés par l'équilibre des charges, ou molécule */
    function build(){
      var pr = fam().l[st.sel], groups = [];
      if (pr.mol){ var gm = V3.ion({s:"mol", mol:MOL[pr.mol]}); groups.push({g:gm, pos:[0, 0, 0], ang:[0, 0]}); }
      else {
        var list = [];
        pr.ions.forEach(function(d){ for (var i = 0; i < d[2]; i++){ var gi = V3.ion({s:d[0]}); list.push({q:d[1], R:gi.R, g:gi}); } });
        var Pp;
        if (list.length === 2){ var dd = (list[0].R + list[1].R) / 2 + .45; Pp = [[-dd, 0, 0], [dd, 0, 0]]; }
        else Pp = V3.relax(list, 17 + list.length * 7).map(function(p){ return [p[0] * 1.18, p[1] * 1.18, p[2] * 1.18]; });
        list.forEach(function(it, i){ groups.push({g:it.g, pos:Pp[i], ang:[i * 1.7, i * .9]}); });
      }
      var ext = 1.5; groups.forEach(function(q){ ext = Math.max(ext, Math.sqrt(q.pos[0] * q.pos[0] + q.pos[1] * q.pos[1] + q.pos[2] * q.pos[2]) + q.g.R); });
      st.unit = {groups:groups, ext:ext};
    }
    function lay(){
      var W = c.W, H = c.H, mob = W < 460, n = fam().l.length, cols = mob ? 3 : n, rows = Math.ceil(n / cols), rowH = mob ? 112 : 116, yS = 4 + rows * rowH, yf = H - 24;
      var lx = W * .75, R = Math.min(W * .21, (yf - yS) * (mob ? .24 : .25)), ly = yS + 40 + R;
      return {mob:mob, cols:cols, rowH:rowH, yS:yS, yf:yf, sw:W / cols, lx:lx, ly:ly, R:R, bx0:W * .5 + 6, bx1:W - 10, by:ly + R + 34, half:W * .5};
    }
    function slotRect(i, L){ var col = i % L.cols, row = Math.floor(i / L.cols), w = Math.min(L.sw - 18, 78), h = L.rowH - 52; return {x:col * L.sw + (L.sw - w) / 2, y:4 + row * L.rowH + 8, w:w, h:h, row:row}; }
    function bigRect(L){ var w = Math.min(L.half * (L.mob ? .72 : .56), 150), h = Math.min(w * 1.25, (L.yf - L.yS) * .52); return {x:L.half * .58 - w / 2, y:L.yf - 16 - h, w:w, h:h}; }
    c.pointer(function(type, p){
      var L = lay();
      if (type === "move"){ var over = p.y < L.yS ? "pointer" : (Math.hypot(p.x - L.lx, p.y - L.ly) < L.R ? "grab" : "default"); c.cv.style.cursor = over; return; }
      if (type === "down" && p.y < L.yS){ var n = fam().l.length; for (var i = 0; i < n; i++){ var r = slotRect(i, L); if (p.x > r.x - 8 && p.x < r.x + r.w + 8 && p.y > r.y - 6 && p.y < r.y + r.h + 30 && i !== st.sel){ if (st.auto){ st.auto = false; autoT.set(false); } goTo(i, r); k.redraw(); return; } } return; }
      V3.orbit(st.v, type, p); st.v.a = Math.max(-.6, Math.min(.6, st.v.a));
    });
    build();
    var lp = k.loop(function(dt){ st.t += dt; if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.a = .6 * Math.sin(st.t * .55);
      if (st.fly){ st.fly.t += dt * 1.4; if (st.fly.t >= 1){ st.fly = null; st.land = 0; st.cnt = 0; } }
      else { if (st.land < 1) st.land = Math.min(1, st.land + dt * 1.5); if (st.land > .5) st.cnt = Math.min(1, st.cnt + dt / 1.3); }
      if (st.auto && !st.fly){ st.tt += dt; if (st.tt > 5.5){ st.tt = 0; var L = lay(), n = fam().l.length, nx = (st.sel + 1) % n; goTo(nx, slotRect(nx, L)); } }
      k.redraw(); });
    /* caillou irrégulier en volume */
    function rock(ctx, x, y, r, col, rnd){
      var n = 7, pts = []; for (var i = 0; i < n; i++){ var a = i / n * 6.2832 + rnd() * .5, rr = r * (.75 + .35 * rnd()); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr * .8]); }
      var g = ctx.createRadialGradient(x - r * .4, y - r * .45, r * .1, x, y, r * 1.1); g.addColorStop(0, V3.shade(col, .55)); g.addColorStop(.5, col); g.addColorStop(1, V3.shade(col, -.5));
      ctx.fillStyle = g; ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,.25)"; ctx.lineWidth = .8; ctx.stroke();
    }
    /* ---------- dessin des emballages ---------- */
    function pack(ctx, pr, x, y, w, h, big, ghost){
      ctx.save(); if (ghost) ctx.globalAlpha = .22;
      var col = pr.col;
      if (pr.pk === "sac"){
        var gr = ctx.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, V3.shade(col, -.28)); gr.addColorStop(.35, V3.shade(col, .25)); gr.addColorStop(.7, col); gr.addColorStop(1, V3.shade(col, -.35));
        ctx.fillStyle = gr; ctx.beginPath(); var t = y + h * .12;
        ctx.moveTo(x + w * .14, t); ctx.quadraticCurveTo(x + w * .5, t + h * .05, x + w * .86, t); ctx.quadraticCurveTo(x + w * 1.04, y + h * .55, x + w * .95, y + h * .94); ctx.quadraticCurveTo(x + w * .5, y + h * 1.03, x + w * .05, y + h * .94); ctx.quadraticCurveTo(x - w * .04, y + h * .55, x + w * .14, t); ctx.fill();
        ctx.strokeStyle = "rgba(60,70,85,.35)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = V3.shade(col, -.12); ctx.beginPath(); ctx.moveTo(x + w * .2, t + 1); ctx.lineTo(x + w * .32, y); ctx.lineTo(x + w * .68, y); ctx.lineTo(x + w * .8, t + 1); ctx.closePath(); ctx.fill();
        ctx.setLineDash([3, 3]); ctx.strokeStyle = "rgba(60,70,85,.45)"; ctx.beginPath(); ctx.moveTo(x + w * .2, t + 3); ctx.quadraticCurveTo(x + w * .5, t + h * .05 + 3, x + w * .8, t + 3); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(255,255,255,.93)"; C4.rr(ctx, x + w * (big ? .14 : .07), y + h * .34, w * (big ? .72 : .86), h * .4, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else if (pr.pk === "caisse"){
        var yb = y + h * .3, gw = ctx.createLinearGradient(0, yb, 0, y + h); gw.addColorStop(0, "#b98a52"); gw.addColorStop(1, "#80592f"); ctx.fillStyle = gw; ctx.fillRect(x, yb, w, h * .7);
        ctx.strokeStyle = "rgba(60,35,15,.5)"; ctx.lineWidth = 1; for (var i = 1; i < 4; i++){ ctx.beginPath(); ctx.moveTo(x, yb + h * .7 * i / 4); ctx.lineTo(x + w, yb + h * .7 * i / 4); ctx.stroke(); }
        ctx.fillStyle = "#6b4626"; ctx.fillRect(x, yb, w * .08, h * .7); ctx.fillRect(x + w * .92, yb, w * .08, h * .7);
        var r = C4.rnd(pr.f.length * 13 + 5);
        for (var j = 0; j < 9; j++){ var rx = x + w * (.12 + .76 * r()), ry = yb - h * .02 - h * .2 * r() * (1 - Math.abs(rx - x - w / 2) / w), rr = w * (.08 + .06 * r()); rock(ctx, rx, ry, rr, col, r); if (pr.f === "FeS2"){ ctx.fillStyle = "rgba(255,250,200," + (.4 + .4 * Math.sin(st.t * 3 + j)) + ")"; ctx.fillRect(rx - rr * .3, ry - rr * .5, 2, 2); } }
        ctx.fillStyle = "rgba(255,255,255,.92)"; C4.rr(ctx, x + w * .14, y + h * .5, w * .72, h * .3, 4); ctx.fill(); ctx.strokeStyle = "#5b3a1c"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else if (pr.pk === "citerne"){
        var cy = y + h * .45, rh = h * .26, gc = ctx.createLinearGradient(0, cy - rh, 0, cy + rh); gc.addColorStop(0, "#ffffff"); gc.addColorStop(.4, "#e9edf2"); gc.addColorStop(1, "#a6b1bf");
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x + w * .2, cy + rh * .6, w * .06, h * .55 - rh * .6); ctx.fillRect(x + w * .74, cy + rh * .6, w * .06, h * .55 - rh * .6);
        ctx.fillStyle = gc; ctx.beginPath(); ctx.moveTo(x + rh * .6, cy - rh); ctx.lineTo(x + w - rh * .6, cy - rh); ctx.ellipse(x + w - rh * .6, cy, rh * .6, rh, 0, -Math.PI / 2, Math.PI / 2); ctx.lineTo(x + rh * .6, cy + rh); ctx.ellipse(x + rh * .6, cy, rh * .6, rh, 0, Math.PI / 2, 3 * Math.PI / 2); ctx.fill();
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x + w * .46, cy - rh - 6, w * .08, 6);
        ctx.fillStyle = "rgba(255,255,255,.95)"; C4.rr(ctx, x + w * .16, cy - rh * .62, w * .68, rh * 1.24, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      } else {
        var bw = w * .5, bx = x + (w - bw) / 2, gb = ctx.createLinearGradient(bx, 0, bx + bw, 0); gb.addColorStop(0, V3.shade(col, -.35)); gb.addColorStop(.35, V3.shade(col, .4)); gb.addColorStop(1, V3.shade(col, -.45));
        ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(bx, y + h); ctx.lineTo(bx, y + h * .22); ctx.quadraticCurveTo(bx + bw / 2, y + h * .04, bx + bw, y + h * .22); ctx.lineTo(bx + bw, y + h); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#5d6a7c"; ctx.fillRect(bx + bw * .38, y, bw * .24, h * .1);
        ctx.fillStyle = "rgba(255,255,255,.93)"; C4.rr(ctx, x + w * .1, y + h * .4, w * .8, h * .32, 4); ctx.fill(); ctx.strokeStyle = "#1f4b9e"; ctx.lineWidth = big ? 2 : 1.2; ctx.stroke();
      }
      ctx.restore();
      if (ghost) return;
      var ly = pr.pk === "caisse" ? y + h * .65 : pr.pk === "citerne" ? y + h * .45 : pr.pk === "sac" ? y + h * .54 : y + h * .56;
      var fs = big ? Math.max(12, Math.min(20, w * (pr.f.length > 6 ? .14 : .2))) : 13; if (!big){ ctx.save(); ctx.font = "800 13px Mulish, system-ui, sans-serif"; var tw = ctx.measureText(C4.uni(pr.f)).width; ctx.restore(); fs = Math.max(11, Math.min(13, 13 * w * .76 / tw)); }
      S.draw.text(c, C4.uni(pr.f), x + w / 2, ly - (big ? h * .05 : 0), {size:fs, color:"#0f1b2d", weight:800});
      if (big){ ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var nw = ctx.measureText(pr.nom).width; ctx.restore(); var lw = w * (pr.pk === "bouteille" ? .8 : .7); if (nw <= lw) S.draw.text(c, pr.nom, x + w / 2, ly + h * .08, {size:12, color:"#5f6b7a", weight:700}); else if (nw * 11 / 12 <= lw) S.draw.text(c, pr.nom, x + w / 2, ly + h * .08, {size:11, color:"#5f6b7a", weight:700}); }
    }
    k.draw(function(){
      if (!st.unit) return;
      var ctx = c.ctx, W = c.W, H = c.H, L = lay(), F = fam(), el = F.el, n = F.l.length, pr = F.l[st.sel], p0 = pct(pr, el), mm = m.value;
      var best = 0; F.l.forEach(function(q, i){ if (pct(q, el) > pct(F.l[best], el)) best = i; });
      c.clear();
      /* entrepôt : mur de planches, sol */
      var gw = ctx.createLinearGradient(0, 0, 0, L.yf); gw.addColorStop(0, "#f3ede3"); gw.addColorStop(1, "#e2d6c2"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, L.yf);
      ctx.strokeStyle = "rgba(120,90,55,.13)"; ctx.lineWidth = 1; for (var px = 0; px < W; px += 46){ ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px, L.yf); ctx.stroke(); }
      var gf = ctx.createLinearGradient(0, L.yf, 0, H); gf.addColorStop(0, "#9aa3ad"); gf.addColorStop(1, "#6f7883"); ctx.fillStyle = gf; ctx.fillRect(0, L.yf, W, H - L.yf);
      /* étagère */
      for (var rI = 0; rI * L.cols < n; rI++){ var sy = 4 + (rI + 1) * L.rowH - 44; var gs = ctx.createLinearGradient(0, sy, 0, sy + 10); gs.addColorStop(0, "#a67a48"); gs.addColorStop(1, "#7a5631"); ctx.fillStyle = gs; ctx.fillRect(6, sy, W - 12, 10); ctx.fillStyle = "rgba(0,0,0,.12)"; ctx.fillRect(6, sy + 10, W - 12, 4); }
      F.l.forEach(function(q, i){
        var r = slotRect(i, L), on = i === st.sel, pc = pct(q, el), sy = 4 + (r.row + 1) * L.rowH - 44;
        V3.shadow(ctx, r.x + r.w / 2, sy, r.w * .5, 4, .25);
        pack(ctx, q, r.x, r.y, r.w, r.h, false, on);
        /* jauge du % sous chaque produit : on compare d'un coup d'œil */
        var gw2 = Math.min(L.sw - 12, 84), gx2 = r.x + r.w / 2 - gw2 / 2, gy2 = sy + 13;
        ctx.fillStyle = "rgba(255,255,255,.75)"; C4.rr(ctx, gx2, gy2, gw2, 7, 3); ctx.fill();
        ctx.fillStyle = i === best ? "#24775a" : on ? "#1f4b9e" : "#8d99aa"; C4.rr(ctx, gx2, gy2, Math.max(3, gw2 * pc / 100), 7, 3); ctx.fill();
        S.draw.text(c, S.fmt(pc, 1).replace(" ", "") + "\u00a0%", r.x + r.w / 2, sy + 31, {size:i === best ? 15 : 13, color:i === best ? "#1d5e47" : on ? "#1f4b9e" : "#2c3a4e", weight:800});
      });
      /* balance au sol */
      var b = bigRect(L), drop = st.land < 1 ? Math.sin(st.land * Math.PI) * 6 * (1 - st.land) : 0, px0 = L.half * .1, px1 = L.half * .96, py = L.yf - 14;
      V3.shadow(ctx, (px0 + px1) / 2, L.yf + 2, (px1 - px0) * .55, 7, .35);
      var gp = ctx.createLinearGradient(0, py, 0, py + 14); gp.addColorStop(0, "#d6dce4"); gp.addColorStop(.3, "#8d98a7"); gp.addColorStop(1, "#4f5a69"); ctx.fillStyle = gp; C4.rr(ctx, px0, py + drop * .3, px1 - px0, 14, 3); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 1; for (var q2 = px0 + 10; q2 < px1 - 6; q2 += 9){ ctx.beginPath(); ctx.moveTo(q2, py + 2 + drop * .3); ctx.lineTo(q2 + 4, py + 2 + drop * .3); ctx.stroke(); }
      var dw = Math.min(118, L.half * .5), dx = 10, dy = L.yS + 12;
      ctx.fillStyle = "#5d6a7c"; ctx.fillRect(dx + 14, dy + 58, 6, py - dy - 58);
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#1c2735"; C4.rr(ctx, dx, dy, dw, 62, 8); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#0b1f17"; C4.rr(ctx, dx + 6, dy + 6, dw - 12, 30, 4); ctx.fill();
      var shown = st.fly ? null : mm * (st.land < 1 ? 1 + .04 * Math.sin(st.land * 14) * (1 - st.land) : 1), cntE = C4.ease(st.cnt);
      var fP = st.fromP == null ? p0 : st.fromP, fK = st.fromK == null ? mm * p0 / 100 : st.fromK, dP = st.fly ? fP : C4.lerp(fP, p0, cntE), dK = st.fly ? fK : C4.lerp(fK, mm * p0 / 100, cntE);
      if (!st.fly && cntE >= 1){ dP = p0; dK = mm * p0 / 100; } st.dispP = dP; st.dispK = dK;
      S.draw.text(c, shown == null ? "– – – kg" : S.fmt(shown, 1) + " kg", dx + dw / 2, dy + 22, {size:Math.min(18, dw / 6), color:"#7cf0a5", mono:true, weight:600});
      S.draw.text(c, (L.mob ? "" : "dont ") + el + " : " + (st.fly ? "– – –" : S.fmt(dK, 1) + " kg"), dx + dw / 2, dy + 49, {size:12.5, color:"#ffd27a"});
      if (st.fly){ var e = C4.ease(st.fly.t), fr = st.fly.from; pack(ctx, pr, C4.lerp(fr.x, b.x, e), C4.lerp(fr.y, b.y, e) - Math.sin(e * Math.PI) * 30, C4.lerp(fr.w, b.w, e), C4.lerp(fr.h, b.h, e), e > .6, false); }
      else { V3.shadow(ctx, b.x + b.w / 2, py + 1, b.w * .5, 5, .35); pack(ctx, pr, b.x, b.y + drop, b.w, b.h, true, false); }
      /* loupe : entité en 3D */
      var lx = L.lx, ly = L.ly, R = L.R, sc = R * 1.02 / st.unit.ext;
      ctx.save(); ctx.strokeStyle = "#4f5a69"; ctx.lineWidth = Math.max(8, R * .1); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(lx - R * .72, ly + R * .72); ctx.lineTo(lx - R * 1.12, ly + R * 1.12); ctx.stroke();
      var gl = ctx.createRadialGradient(lx - R * .3, ly - R * .35, R * .1, lx, ly, R); gl.addColorStop(0, "#ffffff"); gl.addColorStop(1, "#dfe8f2"); ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, Math.max(0, R - 2), 0, 6.2832); ctx.clip();
      var items = [];
      st.unit.groups.forEach(function(q){ var pts = q.g.atoms.map(function(a){ var w = V3.spin(a.p, q.ang[0], q.ang[1]); return V3.proj([q.pos[0] + w[0], q.pos[1] + w[1], q.pos[2] + w[2]], st.v, sc, lx, ly); });
        q.g.bonds.forEach(function(bd){ items.push({z:(pts[bd[0]].z + pts[bd[1]].z) / 2 - .05, bond:[pts[bd[0]], pts[bd[1]]], n:bd[2]}); });
        q.g.atoms.forEach(function(a, j){ items.push({z:pts[j].z, p:pts[j], a:a}); }); });
      items.sort(function(x, y){ return x.z - y.z; }).forEach(function(it){
        if (it.bond){ V3.bondN(ctx, it.bond[0], it.bond[1], Math.max(2, sc * .2), "#9aa5b4", it.n); return; }
        var r = it.a.r * sc * it.p.s, hot = it.a.el === el;
        V3.ball(ctx, it.p.x, it.p.y, r, it.a.col);
        if (hot){ ctx.save(); ctx.strokeStyle = "rgba(224,168,0," + (.75 + .25 * Math.sin(st.t * 4)) + ")"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(it.p.x, it.p.y, r + 3, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      });
      ctx.restore();
      ctx.save(); var gr2 = ctx.createLinearGradient(lx - R, ly - R, lx + R, ly + R); gr2.addColorStop(0, "#c6ced8"); gr2.addColorStop(.5, "#6c788a"); gr2.addColorStop(1, "#2f3946"); ctx.strokeStyle = gr2; ctx.lineWidth = Math.max(6, R * .08); ctx.beginPath(); ctx.arc(lx, ly, R, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(lx, ly, R * .82, 3.6, 4.4); ctx.stroke(); ctx.restore();
      S.draw.text(c, "% " + el + " = " + (st.fly ? "…" : S.fmt(dP, 1) + "\u00a0%"), lx, ly - R - 18, {size:L.mob ? 18 : 22, color:"#1f4b9e", weight:800, bg:"rgba(255,255,255,.9)"});
      /* légende des couleurs (CPK) */
      var cmp0 = C4.parse(pr.f), keys = Object.keys(cmp0), lgx = lx - (keys.length - 1) * 21, lgy = ly + R + 12;
      keys.forEach(function(e3, i){ var xx3 = lgx + i * 42; V3.ball(ctx, xx3 - 9, lgy, 6, V3.COL[e3] || "#888"); if (e3 === el){ ctx.strokeStyle = "#e0a800"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xx3 - 9, lgy, 8.5, 0, 6.2832); ctx.stroke(); } S.draw.text(c, e3, xx3 + 1, lgy + .5, {size:12, color:"#2c3a4e", align:"left", weight:800}); });
      /* barre des masses : largeur de chaque atome ∝ sa masse molaire (les H sont regroupés) */
      var cmp = C4.parse(pr.f), M = C4.M(pr.f), x0 = L.bx0, x1 = L.bx1, by = L.by + 14, bh = 22, xx = x0, nEl = cmp[el], parts = [];
      Object.keys(cmp).forEach(function(e2){ var nn = e2 === "H" ? 1 : cmp[e2], mult = e2 === "H" ? cmp[e2] : 1; for (var i = 0; i < nn; i++) parts.push([e2, C4.MM[e2] * mult, mult]); });
      parts.forEach(function(pt){ var e2 = pt[0], wE = pt[1] / M * (x1 - x0), hot = e2 === el, cl = e2 === "H" ? "#cfd7e1" : (V3.COL[e2] || "#8a95a3");
        var fillW = hot ? wE * cntE : wE;
        var gg = ctx.createLinearGradient(0, by, 0, by + bh); gg.addColorStop(0, V3.shade(cl, .3)); gg.addColorStop(1, V3.shade(cl, -.15));
        if (hot){ ctx.fillStyle = V3.rgba(cl, .2); ctx.fillRect(xx, by, Math.max(.8, wE - 1), bh); ctx.fillStyle = gg; ctx.fillRect(xx, by, Math.max(.8, fillW - 1), bh); ctx.strokeStyle = "#e0a800"; ctx.lineWidth = 2.5; ctx.strokeRect(xx + 1, by - 1, Math.max(.8, wE - 3), bh + 2); }
        else { ctx.fillStyle = gg; ctx.fillRect(xx, by, Math.max(.8, wE - 1), bh); }
        ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.strokeRect(xx + .5, by + .5, Math.max(.8, wE - 2), bh - 1);
        if (wE <= 18 && e2 === "H") S.draw.text(c, "H", xx + wE / 2, by + bh + 9, {size:11, color:"#2c3a4e", weight:800});
        if (wE > 18) S.draw.text(c, pt[2] > 1 ? e2 + "×" + pt[2] : e2, xx + wE / 2, by + bh / 2 + 1, {size:12, color:hot || e2 === "C" || e2 === "N" || e2 === "O" || e2 === "Fe" || e2 === "K" || e2 === "Na" ? "#fff" : "#2c3a4e", weight:800}); xx += wE; });
      ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 1; ctx.strokeRect(x0, by, x1 - x0, bh);
      S.draw.text(c, L.mob ? "masse de chaque atome" : "masse de chaque atome dans " + C4.uni(pr.f), (x0 + x1) / 2, by - 11, {size:12, color:"#5f6b7a"});
      var shares = Object.keys(cmp).map(function(e2){ var one = C4.MM[e2] / M * 100; return e2 + "\u00a0" + (cmp[e2] > 1 ? cmp[e2] + "\u00a0×\u00a0" : "") + S.fmt(one, 1) + "\u00a0%"; }).join(" · ");
      var hh2 = 0;
      S.draw.text(c, el + " : " + (nEl > 1 ? nEl + " × " + S.fmt(C4.MM[el], 1) + " = " : "") + S.fmt(nEl * C4.MM[el], 1) + " sur " + S.fmt(M, 1) + " g/mol", (x0 + x1) / 2, by + bh + 26, {size:12.5, color:"#2c3a4e", weight:800});
      ro.set(0, C4.sub(pr.f)); ro.set(1, S.fmt(p0, 1) + "\u00a0%"); var smalls = ro.el.querySelectorAll("small"); if (smalls[1]) smalls[1].textContent = "% massique de " + el; if (smalls[2]) smalls[2].textContent = "Masse de " + el + " dans le sac"; ro.set(2, S.fmt(mm * p0 / 100, 1) + "\u00a0kg"); ro.set(3, C4.sub(F.l[best].f) + "\u00a0: " + S.fmt(pct(F.l[best], el), 1) + "\u00a0%");
      nt.set("Dans " + S.fmt(mm, 0) + " kg " + (/^[aeiouyéèh]/i.test(pr.nom) ? "d'" : "de ") + pr.nom + " (" + C4.sub(pr.f) + ") : " + S.fmt(mm, 0) + " × " + S.fmt(p0, 1) + " / 100 = <b>" + S.fmt(mm * p0 / 100, 1) + " kg</b> d'élément " + el + ". " + (st.sel === best ? "C'est le produit le plus riche de l'étagère." : "Le plus riche de l'étagère est " + C4.sub(F.l[best].f) + " (" + S.fmt(pct(F.l[best], el), 1) + " %) : à masse égale, il apporte " + S.fmt(mm * pct(F.l[best], el) / 100, 1) + " kg de " + el + "."), "");
    });
    lp.play();
  }
});
