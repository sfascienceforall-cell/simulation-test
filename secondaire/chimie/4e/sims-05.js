/* Chimie 4e · chapitre 5 · Lire une équation */
SFA.sim({
  id:"c4-c05-avancement", ch:"c05", tag:"Classique",
  titre:"Tableau d'avancement visuel",
  resume:"Fais avancer la réaction : les réactifs diminuent, les produits augmentent, selon les coefficients.",
  but:"Choisis une réaction et les quantités initiales, puis fais glisser l'avancement ξ jusqu'à ce qu'un réactif soit épuisé.",
  aRetenir:"Quand la réaction avance de ξ (en mol), chaque espèce varie de « coefficient × ξ » : n(réactif) = n₀ − a·ξ ; n(produit) = b·ξ. L'avancement maximal est atteint quand un réactif est épuisé.",
  piege:"Les coefficients décrivent les variations de quantité de matière, pas les quantités présentes : on peut très bien avoir 10 mol d'un réactif et 3 mol d'un autre.",
  build:function(k, S){
    var c = k.canvas(300);
    var keys = ["eau","mgo","nh3","ch4","c3h8"];
    var rx = k.select("Réaction", keys.map(function(x){ return [x, C4.REAC[x].nom]; }), "eau");
    var a = k.slider("Quantité initiale du réactif 1", 0.5, 10, 0.5, 4, "mol");
    var b = k.slider("Quantité initiale du réactif 2", 0.5, 10, 0.5, 3, "mol");
    var xs = k.slider("Avancement ξ", 0, 10, 0.1, 0, "mol");
    var ro = k.readouts(["ξ réel", "ξ maximal", "Réactif limitant"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ xs.set(Math.min(10, xs.value + dt * 1.5)); var e = C4.REAC[rx.value], xm = Math.min(a.value / e.r[0][0], b.value / e.r[1][0]); if (xs.value >= xm){ lp.pause(); } k.redraw(); });
    k.button("▶ Lancer", function(){ xs.set(0); lp.play(); }, true); k.button("❚❚ Pause", function(){ lp.pause(); });
    k.draw(function(){
      var e = C4.REAC[rx.value], n0 = [a.value, b.value];
      var xm = Math.min(n0[0] / e.r[0][0], n0[1] / e.r[1][0]), x = Math.min(xs.value, xm);
      var sp = [];
      e.r.forEach(function(t, i){ sp.push({f:t[1], co:t[0], n0:n0[i], n:n0[i] - t[0] * x, r:true}); });
      e.p.forEach(function(t){ sp.push({f:t[1], co:t[0], n0:0, n:t[0] * x, r:false}); });
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx, base = 230, mx = 12, hs = 170 / mx, cw = (W - 30) / sp.length;
      C4.label(c, C4.eqU(rx.value), W / 2, 14, "#2c3a4e", 13);
      sp.forEach(function(s, i){
        var x0 = 15 + i * cw, bw = cw * 0.34;
        ctx.fillStyle = "#dfe4ea"; ctx.fillRect(x0 + cw * 0.1, base - s.n0 * hs, bw, s.n0 * hs);
        ctx.fillStyle = s.r ? "#c0321d" : "#24775a"; ctx.fillRect(x0 + cw * 0.1 + bw + 3, base - s.n * hs, bw, s.n * hs);
        C4.label(c, S.fmt(s.n, 2), x0 + cw * 0.1 + bw + 3 + bw / 2, base - s.n * hs - 9, "#0f1b2d", 12);
        C4.label(c, (s.co > 1 ? s.co + " " : "") + C4.uni(s.f), x0 + cw / 2, base + 16, "#0f1b2d", 13);
        C4.label(c, "coef. " + s.co, x0 + cw / 2, base + 34, "#5f6b7a", 11);
      });
      C4.label(c, "gris : début · couleur : maintenant (mol)", W / 2, 285, "#5f6b7a", 12);
      var lim = (n0[0] / e.r[0][0] < n0[1] / e.r[1][0]) ? 0 : (n0[0] / e.r[0][0] > n0[1] / e.r[1][0]) ? 1 : -1;
      ro.set(0, S.fmt(x, 2) + " mol"); ro.set(1, S.fmt(xm, 2) + " mol"); ro.set(2, lim < 0 ? "aucun (proportions parfaites)" : C4.sub(e.r[lim][1]));
      nt.set(xs.value >= xm - 1e-9 ? "Réaction terminée : " + (lim < 0 ? "les deux réactifs sont épuisés ensemble." : C4.sub(e.r[lim][1]) + " est épuisé, " + C4.sub(e.r[1 - lim][1]) + " reste en excès (" + S.fmt(sp[1 - lim].n, 2) + " mol).") : "En cours : chaque fois que ξ augmente de 1 mol, " + e.r.map(function(t){ return t[0] + " mol de " + C4.sub(t[1]); }).join(" et ") + " disparaissent.", "");
    });
  }
});

SFA.sim({
  id:"c4-c05-niveaux", ch:"c05", tag:"Comparaison",
  titre:"Une équation, trois lectures",
  resume:"Moles, masses et volumes de gaz pour la même réaction : les coefficients valent pour les moles, pas pour les masses.",
  but:"Choisis une réaction et une quantité de réaction ξ. Compare les lignes « moles », « masses » et « volumes de gaz ».",
  aRetenir:"Les coefficients donnent les rapports de moles (et de volumes de gaz à T et p identiques). Les masses se calculent avec m = n·M. La masse totale se conserve (Lavoisier), pas le nombre de moles.",
  piege:"Dans 2 H₂ + O₂ → 2 H₂O, les coefficients sont 2 : 1 : 2, mais les masses sont 4 g : 32 g : 36 g.",
  build:function(k, S){
    var c = k.canvas(340);
    var keys = Object.keys(C4.REAC);
    var rx = k.select("Réaction", keys.map(function(x){ return [x, C4.REAC[x].nom]; }), "eau");
    var xi = k.slider("Avancement ξ (nombre de « fois » que la réaction a lieu)", 0.1, 5, 0.1, 1, "mol");
    var ro = k.readouts(["Σ m réactifs", "Σ m produits", "Σ n réactifs", "Σ n produits"]);
    var nt = k.note("", "");
    k.draw(function(){
      var e = C4.REAC[rx.value], x = xi.value, sp = [], Sm = [0, 0], Sn = [0, 0];
      e.r.forEach(function(t){ sp.push({f:t[1], co:t[0], r:1}); }); e.p.forEach(function(t){ sp.push({f:t[1], co:t[0], r:0}); });
      sp.forEach(function(s){ s.n = s.co * x; s.m = s.n * C4.M(s.f); s.v = C4.GAS[s.f] ? s.n * 24 : null; var q = s.r ? 0 : 1; Sm[q] += s.m; Sn[q] += s.n; });
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx, cw = (W - 70) / sp.length, rows = [["n (mol)", "n"], ["m (g)", "m"], ["V gaz (L)", "v"]];
      rows.forEach(function(rw, ri){
        var y0 = 20 + ri * 105, mx = Math.max.apply(0, sp.map(function(s){ return s[rw[1]] || 0; })) || 1;
        C4.label(c, rw[0], 8, y0 + 4, "#5f6b7a", 12, "left");
        sp.forEach(function(s, i){
          var xx = 70 + i * cw, val = s[rw[1]];
          if (val === null){ C4.label(c, "pas un gaz", xx + cw / 2, y0 + 60, "#8a95a3", 11); }
          else { var h = 62 * val / mx; ctx.fillStyle = s.r ? "#c0321d" : "#24775a"; ctx.fillRect(xx + cw * 0.18, y0 + 78 - h, cw * 0.64, h); C4.label(c, S.fmt(val, val < 10 ? 2 : 1), xx + cw / 2, y0 + 78 - h - 9, "#0f1b2d", 11); }
          if (ri === 2) C4.label(c, (s.co > 1 ? s.co + " " : "") + C4.uni(s.f), xx + cw / 2, y0 + 96, "#0f1b2d", 12);
        });
        ctx.strokeStyle = "#cfd6df"; ctx.beginPath(); ctx.moveTo(70, y0 + 78); ctx.lineTo(W - 4, y0 + 78); ctx.stroke();
      });
      var nr = e.r.length; S.draw.line(c, 70 + nr * cw, 16, 70 + nr * cw, 330, "#8a95a3", 1, [4, 4]);
      ro.set(0, S.fmt(Sm[0], 1) + " g"); ro.set(1, S.fmt(Sm[1], 1) + " g"); ro.set(2, S.fmt(Sn[0], 2) + " mol"); ro.set(3, S.fmt(Sn[1], 2) + " mol");
      nt.set(Math.abs(Sm[0] - Sm[1]) < 1e-6 ? "✅ La masse se conserve (" + S.fmt(Sm[0], 1) + " g des deux côtés)." + (Math.abs(Sn[0] - Sn[1]) > 1e-9 ? " Mais le nombre de moles change : " + S.fmt(Sn[0], 2) + " → " + S.fmt(Sn[1], 2) + " mol." : " Ici le nombre de moles ne change pas, mais ce n'est pas une règle.") : "Vérifie l'équilibrage.", "ok");
    });
  }
});

SFA.sim({
  id:"c4-c05-lavoisier", ch:"c05", tag:"Expérience",
  titre:"La balance de Lavoisier : où est passée la masse ?",
  resume:"Ouvert ou fermé, le flacon ne donne pas la même pesée : la masse totale, elle, se conserve.",
  but:"Choisis une expérience, ouvre ou ferme le flacon, lance la réaction et regarde l'affichage de la balance.",
  aRetenir:"Dans un système fermé, la masse totale est constante. Dans un système ouvert, la balance peut indiquer plus (un gaz de l'air a été capté) ou moins (un gaz s'est échappé).",
  piege:"« La masse a disparu » ou « la masse a augmenté » signifie en réalité qu'un gaz est parti ou arrivé sans être pesé.",
  build:function(k, S){
    var c = k.canvas(300);
    var X = {
      mg:{nom:"Magnésium qui brûle : 2 Mg + O₂ → 2 MgO", fn:function(m){ return {gain:m / 24 * 16, gas:"O₂"}; }, solidName:"Mg → MgO"},
      fe:{nom:"Laine d'acier qui rouille : 4 Fe + 3 O₂ → 2 Fe₂O₃", fn:function(m){ return {gain:m / 56 * 0.75 * 32, gas:"O₂"}; }, solidName:"Fe → Fe₂O₃"},
      caco3:{nom:"Calcaire + acide : CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂", fn:function(m){ return {gain:-m / 100 * 44, gas:"CO₂"}; }, solidName:"flacon et contenu"}
    };
    var ex = k.select("Expérience", Object.keys(X).map(function(x){ return [x, X[x].nom]; }), "mg");
    var m = k.slider("Masse du solide de départ", 1, 10, 0.5, 2.4, "g");
    var cl = k.seg("Flacon", [["ouvert","Ouvert"],["ferme","Fermé"]], "ouvert");
    var ro = k.readouts(["Balance au début", "Balance à la fin", "Variation"]);
    var nt = k.note("", "");
    var st = {p:0}, lp = k.loop(function(dt){ st.p = Math.min(1, st.p + dt / 3); if (st.p >= 1) lp.pause(); k.redraw(); });
    [ex.el, m.el].forEach(function(e){ e.addEventListener("input", function(){ st.p = 0; }); e.addEventListener("change", function(){ st.p = 0; }); });
    k.button("▶ Lancer", function(){ st.p = 0; lp.play(); }, true); k.button("↺ Remettre à zéro", function(){ lp.pause(); st.p = 0; });
    k.draw(function(){
      var e = X[ex.value], r = e.fn(m.value), open = cl.value === "ouvert", isCa = ex.value === "caco3";
      var base = isCa ? m.value + 60 : m.value;                         /* masse initiale pesée */
      var ch = r.gain, wasClosed = !open;
      var reading = (wasClosed ? base : base + ch * st.p), r0 = base;
      if (!isCa && wasClosed) reading = base + 0;                       /* flacon fermé : le solide + l'air sont pesés ensemble */
      if (!isCa && wasClosed) { reading = base; }
      c.clear(); C4.bg(c); var W = c.W, ctx = c.ctx, cx = W * 0.35;
      /* balance */
      ctx.fillStyle = "#e3e7ed"; C4.rr(ctx, cx - 90, 220, 180, 50, 8); ctx.fill(); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 2; ctx.stroke();
      ctx.fillStyle = "#13233a"; ctx.fillRect(cx - 60, 232, 120, 28); C4.label(c, S.fmt(reading, 2) + " g", cx, 246, "#7CFC98", 17);
      /* flacon */
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3; ctx.fillStyle = "rgba(200,225,240,.35)";
      ctx.beginPath(); ctx.moveTo(cx - 14, 90); ctx.lineTo(cx - 14, 120); ctx.lineTo(cx - 48, 214); ctx.lineTo(cx + 48, 214); ctx.lineTo(cx + 14, 120); ctx.lineTo(cx + 14, 90); ctx.fill(); ctx.stroke();
      if (!open){ ctx.fillStyle = "#c26a0c"; ctx.fillRect(cx - 18, 78, 36, 14); C4.label(c, "bouchon", cx, 66, "#5f6b7a", 11); }
      ctx.fillStyle = isCa ? "rgba(244,197,66,.45)" : "#6c7d90"; if (isCa) ctx.fillRect(cx - 40, 190, 80, 22); else ctx.fillRect(cx - 24, 204, 48, 8);
      /* flèches de gaz */
      if (open && st.p > 0 && st.p < 1){
        var up = isCa; for (var i = 0; i < 3; i++){ var yy = up ? 100 - ((st.p * 100 + i * 20) % 60) : 40 + ((st.p * 100 + i * 20) % 60); S.draw.arrow(c, cx + (i - 1) * 24 + 90, up ? yy + 20 : yy, cx + (i - 1) * 24 + 90, up ? yy : yy + 20, "#0e7f96", 2); }
        C4.label(c, r.gas + (up ? " s'échappe" : " entre"), cx + 110, 130, "#0e7f96", 12, "left");
      }
      if (!open) C4.label(c, "rien n'entre ni ne sort", cx + 62, 130, "#24775a", 12, "left");
      var fin = (wasClosed ? base : base + ch);
      ro.set(0, S.fmt(r0, 2) + " g"); ro.set(1, S.fmt(wasClosed ? base : fin, 2) + " g"); ro.set(2, S.fmt((wasClosed ? 0 : ch), 2) + " g");
      nt.set(wasClosed ? "Flacon fermé : toute la masse est pesée (solides, liquides, gaz). Variation nulle : la masse se conserve." : isCa ? "Flacon ouvert : le CO₂ (" + S.fmt(-ch, 2) + " g) s'échappe, la balance indique moins. Ce n'est pas une destruction de masse : le gaz est parti." : "Flacon ouvert : le solide capte " + S.fmt(ch, 2) + " g de O₂ pris dans l'air. La balance indique plus : le dioxygène est compté dans le solide formé.", "ok");
    });
  }
});

SFA.sim({
  id:"c4-c05-combustibles", ch:"c05", tag:"Comparaison",
  titre:"Brûler 1 kg : combien de CO₂ ?",
  resume:"Le combustible brûle sur une balance, la hotte envoie le CO₂ dans un grand ballon à côté d'une personne : 1 kg de méthane donne 2,75 kg de CO₂, soit environ 1 500 L.",
  but:"Choisis un combustible et une masse. Regarde la balance se vider pendant que le ballon de CO₂ se remplit et que l'eau se condense dans le bécher. Glisse le doigt ou la souris sur la scène pour avancer ou reculer la combustion. Les deux rails du bas comparent la masse qui entre (combustible + dioxygène) et celle qui sort (CO₂ + eau).",
  aRetenir:"La masse de CO₂ émise se calcule avec l'équation : m(CO₂) = n(CO₂) · 44 g/mol. Pour 1 kg de carbone pur, on obtient 44/12 ≈ 3,7 kg de CO₂ ; pour 1 kg de méthane, 2,75 kg. Le CO₂ pèse plus que le combustible brûlé car il contient aussi l'oxygène de l'air. La masse se conserve : combustible + dioxygène = CO₂ + eau.",
  piege:"Le carbone ne « disparaît » pas : 12 g de carbone + 32 g de O₂ donnent 44 g de CO₂. La balance baisse parce que les produits sont des gaz qui partent, pas parce que la masse est détruite. Modèle simplifié : on ne montre dans le ballon que le CO₂ (l'eau est condensée, le diazote de l'air n'est pas représenté) ; le volume est calculé à 20 °C avec V<sub>m</sub> = 24 L/mol.",
  build:function(k, S){
    var V3 = C4.v3, P = S.draw.palette;
    var FU = [["C", "carbone (charbon pur)"], ["CH4", "méthane (gaz naturel)"], ["C3H8", "propane"], ["C4H10", "butane"], ["C2H6O", "éthanol"], ["C6H12O6", "glucose (bilan de la respiration)"]];
    var EQ = {C:{f:1, o:1, co:1, h:0}, CH4:{f:1, o:2, co:1, h:2}, C3H8:{f:1, o:5, co:3, h:4}, C4H10:{f:2, o:13, co:8, h:10}, C2H6O:{f:1, o:3, co:2, h:3}, C6H12O6:{f:1, o:6, co:6, h:6}};
    var c = k.canvas(480); C4.v3.safe(c.ctx);
    C4.adaptH(c, function(w){ return w < 460 ? 600 : 580; });
    var fu = k.select("Combustible", FU, "CH4", function(){ st.p = 0; st.hold = 0; });
    var m = k.slider("Masse de combustible", 0.1, 20, 0.1, 1, "kg", function(){ st.p = 0; st.hold = 0; });
    var loopT = k.toggle("Combustion en boucle", true, function(v){ st.auto = v; });
    var ro = k.readouts(["O₂ consommé", "CO₂ émis", "H₂O formée", "Volume de CO₂"]);
    var nt = k.note("", "");
    var st = {p:0, hold:0, auto:true, t:0, scrub:0, dsc:0};
    function grp(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    function per(f){ var q = EQ[f], M = C4.M(f) * q.f; return {o2:q.o * 32 / M, co2:q.co * 44 / M, h2o:q.h * 18 / M}; }
    function eqTxt(f){ var q = EQ[f]; function n(a){ return a > 1 ? a + " " : ""; } return n(q.f) + C4.uni(f) + " + " + n(q.o) + "O₂ → " + n(q.co) + "CO₂" + (q.h ? " + " + n(q.h) + "H₂O" : ""); }
    c.pointer(function(type, p){
      if (type === "move"){ c.cv.style.cursor = "ew-resize"; return; }
      if (type === "down"){ st.sx = p.x; st.sp = st.p; st.scrub = 4; }
      if (type === "drag" && st.sx != null){ st.p = Math.max(0, Math.min(1, st.sp + (p.x - st.sx) / (c.W * .7))); st.hold = 0; st.scrub = 4; }
      if (type === "up") st.sx = null;
    });
    var lp = k.loop(function(dt){
      st.t += dt;
      if (st.scrub > 0) st.scrub -= dt;
      else if (st.auto){ if (st.p < 1) st.p = Math.min(1, st.p + dt / 9); else { st.hold += dt; if (st.hold > 2.8){ st.p = 0; st.hold = 0; } } }
      k.redraw();
    });
    function flame(ctx, x, y, h, w, blue){
      var f = 1 + .08 * Math.sin(st.t * 17) + .05 * Math.sin(st.t * 29);
      ctx.save();
      S.draw.glow({ctx:ctx}, x, y - h * .4, h * .9, blue ? "#6aa8ff" : "#ffb347", .22);
      var g = ctx.createLinearGradient(0, y, 0, y - h * f); g.addColorStop(0, blue ? "rgba(70,120,255,.95)" : "rgba(255,140,40,.95)"); g.addColorStop(.5, blue ? "rgba(120,170,255,.8)" : "rgba(255,190,60,.85)"); g.addColorStop(1, "rgba(255,240,180,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w, y); ctx.bezierCurveTo(x - w * 1.1, y - h * .5 * f, x - w * .2 + Math.sin(st.t * 9) * 2, y - h * .8 * f, x, y - h * f); ctx.bezierCurveTo(x + w * .2 + Math.sin(st.t * 11) * 2, y - h * .8 * f, x + w * 1.1, y - h * .5 * f, x + w, y); ctx.closePath(); ctx.fill();
      var g2 = ctx.createLinearGradient(0, y, 0, y - h * .5); g2.addColorStop(0, "rgba(40,90,240,.95)"); g2.addColorStop(1, "rgba(120,170,255,0)"); ctx.fillStyle = g2; ctx.beginPath(); ctx.ellipse(x, y - h * .18, w * .45, h * .25, 0, 0, 6.2832); ctx.fill();
      ctx.restore();
    }
    /* personne de 1,70 m : environ 7,5 têtes, vêtements en volume, visage simple */
    function person(ctx, x, yf, h){
      var hd = h / 7.5, sw = h * .24, hip = yf - h * .48, sh = yf - h * .82;
      V3.shadow(ctx, x, yf, h * .16, h * .025, .35);
      ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
      var gl = ctx.createLinearGradient(x - sw / 2, 0, x + sw / 2, 0); gl.addColorStop(0, "#1f2b40"); gl.addColorStop(.5, "#3d5070"); gl.addColorStop(1, "#1b2538");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.moveTo(x - sw * .4, hip); ctx.lineTo(x - sw * .36, yf - h * .03); ctx.lineTo(x - sw * .06, yf - h * .03); ctx.lineTo(x, hip + h * .06); ctx.lineTo(x + sw * .06, yf - h * .03); ctx.lineTo(x + sw * .36, yf - h * .03); ctx.lineTo(x + sw * .4, hip); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#141a24"; ctx.beginPath(); ctx.ellipse(x - sw * .25, yf - h * .015, sw * .2, h * .016, 0, 0, 6.2832); ctx.ellipse(x + sw * .25, yf - h * .015, sw * .2, h * .016, 0, 0, 6.2832); ctx.fill();
      var gb = ctx.createLinearGradient(x - sw / 2, 0, x + sw / 2, 0); gb.addColorStop(0, "#1d6553"); gb.addColorStop(.45, "#34977d"); gb.addColorStop(1, "#1a5a4a");
      ctx.fillStyle = gb; ctx.beginPath(); ctx.moveTo(x - sw * .42, hip + h * .01); ctx.lineTo(x - sw * .5, sh + h * .02); ctx.quadraticCurveTo(x - sw * .5, sh - h * .01, x - sw * .3, sh - h * .015); ctx.lineTo(x + sw * .3, sh - h * .015); ctx.quadraticCurveTo(x + sw * .5, sh - h * .01, x + sw * .5, sh + h * .02); ctx.lineTo(x + sw * .42, hip + h * .01); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#237361"; ctx.lineWidth = sw * .2; ctx.beginPath(); ctx.moveTo(x - sw * .46, sh + h * .02); ctx.lineTo(x - sw * .55, yf - h * .55); ctx.moveTo(x + sw * .46, sh + h * .02); ctx.lineTo(x + sw * .55, yf - h * .55); ctx.stroke();
      ctx.fillStyle = "#e2a882"; [-1, 1].forEach(function(sd){ ctx.save(); ctx.translate(x + sd * sw * .56, yf - h * .52); ctx.rotate(sd * .12); ctx.beginPath(); ctx.ellipse(0, 0, sw * .075, h * .04, 0, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.ellipse(-sd * sw * .06, -h * .012, sw * .035, h * .016, sd * .5, 0, 6.2832); ctx.fill(); ctx.restore(); });
      ctx.fillRect(x - hd * .16, sh - h * .045, hd * .32, h * .04);
      var hy = yf - h + hd / 2; V3.ball(ctx, x, hy, hd * .48, "#e2a882");
      ctx.fillStyle = "#3a2a20"; ctx.beginPath(); ctx.arc(x, hy - hd * .05, hd * .5, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
      ctx.fillStyle = "#2a2a2a"; ctx.beginPath(); ctx.arc(x - hd * .15, hy + hd * .02, Math.max(.9, hd * .045), 0, 6.2832); ctx.arc(x + hd * .15, hy + hd * .02, Math.max(.9, hd * .045), 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(120,60,40,.6)"; ctx.lineWidth = Math.max(.8, hd * .035); ctx.beginPath(); ctx.moveTo(x - hd * .09, hy + hd * .2); ctx.lineTo(x + hd * .09, hy + hd * .2); ctx.stroke();
      ctx.restore();
    }
    function fuelObj(ctx, f, x, yb, w, rem){
      /* x = centre, yb = dessus du plateau ; renvoie le point où brûle la flamme */
      ctx.save();
      if (f === "C" || f === "C6H12O6"){
        var dw = w * .9, dy = yb - 12, gd = ctx.createLinearGradient(x - dw / 2, 0, x + dw / 2, 0); gd.addColorStop(0, "#7d8796"); gd.addColorStop(.4, "#e3e8ee"); gd.addColorStop(1, "#6c7685");
        var hh = 26 * (.25 + .75 * rem), r = C4.rnd(f.length * 9);
        for (var i = 0; i < 14; i++){ var a = r(), bx = x + (r() - .5) * dw * .7, by = dy - hh * (1 - Math.abs(bx - x) / (dw * .5)) * r(); if (f === "C"){ V3.ball(ctx, bx, by, 6 + 4 * a, "#2b2f36"); if (rem < 1 && rem > 0 && a > .5){ ctx.fillStyle = "rgba(255," + Math.round(90 + 80 * Math.sin(st.t * 5 + i)) + ",20,.8)"; ctx.beginPath(); ctx.arc(bx, by, 2.5, 0, 6.2832); ctx.fill(); } } else { ctx.fillStyle = rem < 1 && rem > 0 ? "#c98b3a" : "#f6f4ee"; ctx.fillRect(bx - 5, by - 5, 10, 10); ctx.strokeStyle = "rgba(0,0,0,.15)"; ctx.strokeRect(bx - 5, by - 5, 10, 10); } }
        ctx.fillStyle = gd; ctx.beginPath(); ctx.moveTo(x - dw / 2, dy); ctx.lineTo(x + dw / 2, dy); ctx.lineTo(x + dw * .38, yb); ctx.lineTo(x - dw * .38, yb); ctx.closePath(); ctx.fill();
        ctx.restore(); return {x:x, y:dy - hh * .6, blue:false, w:dw * .13};
      }
      if (f === "C2H6O"){
        var lw = w * .62, lh = w * .55, ly = yb - lh;
        C4.vessel({ctx:ctx}, function(c2){ c2.beginPath(); c2.moveTo(x - lw * .2, ly); c2.lineTo(x - lw * .2, ly + lh * .2); c2.quadraticCurveTo(x - lw / 2, ly + lh * .3, x - lw / 2, ly + lh * .6); c2.quadraticCurveTo(x - lw / 2, yb, x, yb); c2.quadraticCurveTo(x + lw / 2, yb, x + lw / 2, ly + lh * .6); c2.quadraticCurveTo(x + lw / 2, ly + lh * .3, x + lw * .2, ly + lh * .2); c2.lineTo(x + lw * .2, ly); c2.closePath(); }, {x:x - lw / 2, y:ly, w:lw, h:lh}, .65 * (.1 + .9 * rem), "#9fc7f0");
        ctx.fillStyle = "#6b7788"; ctx.fillRect(x - lw * .22, ly - 6, lw * .44, 7); ctx.fillStyle = "#f3ead8"; ctx.fillRect(x - 2, ly - 14, 4, 9);
        ctx.restore(); return {x:x, y:ly - 14, blue:true, w:9};
      }
      /* bouteilles de gaz + brûleur */
      var cw = w * (f === "C4H10" ? .42 : .5), ch = w * (f === "C4H10" ? .7 : 1.0), cx = x - w * .22, col = f === "CH4" ? "#8fa0b6" : f === "C3H8" ? "#d9762b" : "#2f62b8";
      var gc = ctx.createLinearGradient(cx - cw / 2, 0, cx + cw / 2, 0); gc.addColorStop(0, V3.shade(col, -.35)); gc.addColorStop(.35, V3.shade(col, .4)); gc.addColorStop(1, V3.shade(col, -.45));
      ctx.fillStyle = gc; ctx.beginPath(); ctx.moveTo(cx - cw / 2, yb); ctx.lineTo(cx - cw / 2, yb - ch + cw * .35); ctx.quadraticCurveTo(cx, yb - ch - cw * .1, cx + cw / 2, yb - ch + cw * .35); ctx.lineTo(cx + cw / 2, yb); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#4c5767"; ctx.fillRect(cx - 5, yb - ch - 4, 10, 10);
      S.draw.text({ctx:ctx}, C4.uni(f), cx, yb - ch * .45, {size:12, color:"#fff", weight:800});
      var bx2 = x + w * .3, bh2 = w * .62;
      ctx.strokeStyle = "#2c3646"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx + 5, yb - ch + 1); ctx.bezierCurveTo(cx + 30, yb - ch - 10, bx2 - 20, yb - 10, bx2 - 6, yb - 8); ctx.stroke();
      var gbn = ctx.createLinearGradient(bx2 - 6, 0, bx2 + 6, 0); gbn.addColorStop(0, "#6c7685"); gbn.addColorStop(.5, "#dfe5ec"); gbn.addColorStop(1, "#5d6776"); ctx.fillStyle = gbn; ctx.fillRect(bx2 - 5, yb - bh2, 10, bh2); ctx.fillStyle = "#4c5767"; ctx.beginPath(); ctx.ellipse(bx2, yb - 3, 16, 5, 0, 0, 6.2832); ctx.fill();
      ctx.restore(); return {x:bx2, y:yb - bh2, blue:true, w:9};
    }
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, f = fu.value, q = per(f), mm = m.value, p = st.p, mob = W < 460;
      var co2 = mm * q.co2, o2 = mm * q.o2, h2o = mm * q.h2o, V = co2 * 1000 / 44 * 24;
      var topH = mob ? 116 : 108, railH = mob ? 112 : 96, yf = mob ? H - 14 : H - railH - 6, sTop = mob ? topH + railH : topH;
      c.clear();
      var gw = ctx.createLinearGradient(0, 0, 0, yf); gw.addColorStop(0, "#eef3f8"); gw.addColorStop(1, "#d9e2ec"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, yf);
      ctx.fillStyle = "rgba(120,140,165,.1)"; for (var yy = topH + 30; yy < yf; yy += 40) ctx.fillRect(0, yy, W, 1);
      var gf = ctx.createLinearGradient(0, yf, 0, H); gf.addColorStop(0, "#b9c2cd"); gf.addColorStop(.05, "#9aa4b1"); gf.addColorStop(1, "#7d8896"); ctx.fillStyle = gf; ctx.fillRect(0, yf, W, H - yf);
      if (mob){ var gr3 = ctx.createLinearGradient(0, topH, 0, topH + railH); gr3.addColorStop(0, "#8f9aa8"); gr3.addColorStop(1, "#7a8594"); ctx.fillStyle = gr3; ctx.fillRect(0, topH, W, railH); }
      /* ----- en haut : kg de CO₂ par kg brûlé, les six combustibles ----- */
      S.draw.panel(c, 8, 6, W - 16, topH - 10, {fill:"rgba(255,255,255,.9)"});
      S.draw.text(c, "kg de CO₂ par kg brûlé", 18, 18, {size:12, color:"#5f6b7a", align:"left"});
      var colW = (W - 32) / 6, base = topH - 30, maxV = 3.67;
      FU.slice().sort(function(a2, b2){ return per(b2[0]).co2 - per(a2[0]).co2; }).forEach(function(x, i){ var v = per(x[0]).co2, on = x[0] === f, bx = 16 + i * colW + colW * .28, bwc = colW * .44, bh = (base - 46) * v / maxV;
        var gg = ctx.createLinearGradient(bx, 0, bx + bwc, 0); var col = on ? "#24775a" : "#9aa5b4"; gg.addColorStop(0, V3.shade(col, .3)); gg.addColorStop(1, V3.shade(col, -.15)); ctx.fillStyle = gg; ctx.fillRect(bx, base - bh, bwc, bh);
        S.draw.text(c, v.toFixed(2).replace(".", ","), bx + bwc / 2, base - bh - 8, {size:12, color:on ? "#1d5e47" : "#5f6b7a", weight:on ? 800 : 700});
        S.draw.text(c, C4.uni(x[0]), bx + bwc / 2, base + 12, {size:mob ? 11.5 : 12, color:on ? "#1d5e47" : "#2c3a4e", weight:800}); });
      ctx.fillStyle = "#c3ccd7"; ctx.fillRect(14, base, W - 28, 1.5);
      /* ----- balance + combustible ----- */
      var zx = mob ? W * .2 : W * .17, bw = Math.min(130, W * (mob ? .34 : .25)), by = yf - 34, rem = 1 - p, burning = p > 0 && p < 1;
      V3.shadow(ctx, zx, yf, bw * .62, 8, .4);
      var gsc = ctx.createLinearGradient(0, by, 0, yf); gsc.addColorStop(0, "#e5eaf0"); gsc.addColorStop(1, "#8994a3"); ctx.fillStyle = gsc; C4.rr(ctx, zx - bw / 2, by + 6, bw, yf - by - 6, 6); ctx.fill();
      ctx.fillStyle = "#b7c0cc"; C4.rr(ctx, zx - bw * .46, by, bw * .92, 8, 3); ctx.fill();
      ctx.fillStyle = "#0b1f17"; C4.rr(ctx, zx - bw * .34, by + 11, bw * .68, 20, 3); ctx.fill();
      S.draw.text(c, S.fmt(mm * rem, mm * rem < 10 ? 2 : 1) + " kg", zx, by + 21.5, {size:13, color:"#7cf0a5", mono:true, weight:600});
      var fl = fuelObj(ctx, f, zx, by, bw, rem);
      if (burning) flame(ctx, fl.x, fl.y, Math.min(fl.blue ? 70 : 54, bw * .45), fl.w + 5, fl.blue);
      /* ----- hotte et tuyau ----- */
      var pipeY = sTop + 26, hx = fl.x, hy = Math.max(pipeY + 30, fl.y - 110), hw = Math.min(64, bw * .45);
      var bkW = Math.min(48, W * .11), bkH = 54, bkX = zx + bw / 2 + 10, bkY = by + 8 - bkH, bkc = bkX + bkW / 2, bagX0 = bkX + bkW + 12;
      var gh = ctx.createLinearGradient(hx - hw, 0, hx + hw, 0); gh.addColorStop(0, "#77818f"); gh.addColorStop(.5, "#e9edf2"); gh.addColorStop(1, "#6a7482");
      ctx.fillStyle = gh; ctx.beginPath(); ctx.moveTo(hx - hw, hy + 30); ctx.lineTo(hx - 9, hy); ctx.lineTo(hx + 9, hy); ctx.lineTo(hx + hw, hy + 30); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#8c96a4"; ctx.lineWidth = 12; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(hx, hy + 2); ctx.lineTo(hx, pipeY); ctx.lineTo(bagX0 + 20, pipeY); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.55)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(hx - 3, hy); ctx.lineTo(hx - 3, pipeY - 3); ctx.lineTo(bagX0 + 20, pipeY - 3); ctx.stroke();
      if (burning) for (var gI = 0; gI < 10; gI++){ var ph = (st.t * .9 + gI / 10) % 1, gx = hx + Math.sin(gI * 2.1 + st.t * 2) * 10 * (1 - ph), gy = fl.y - 40 - ph * (fl.y - 40 - hy - 20); if (gy > hy + 22){ ctx.fillStyle = "rgba(120,130,145," + (.35 * (1 - ph)) + ")"; ctx.beginPath(); ctx.arc(gx, gy, 5 + 6 * ph, 0, 6.2832); ctx.fill(); } }
      /* dioxygène de l'air : molécules O₂ qui entrent dans la flamme */
      if (burning) for (var oI = 0; oI < 3; oI++){ var po = (st.t * .5 + oI / 3) % 1, ox = fl.x - 14 - 34 * (1 - po), oy = fl.y - 6 + (oI % 2) * 9 - 6 * po; ctx.globalAlpha = Math.sin(po * Math.PI); V3.ball(ctx, ox - 5, oy, 6, "#d6392f"); V3.ball(ctx, ox + 5, oy, 6, "#d6392f"); ctx.globalAlpha = 1; }
      ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var o2w = ctx.measureText("O₂ de l'air").width + 12; ctx.restore();
      var o2x = Math.max(8, Math.min(W - 8 - o2w, hx - hw - 4 - o2w)); S.draw.text(c, "O₂ de l'air", o2x + 5, hy + 46, {size:12, color:"#b0302a", bg:"rgba(255,255,255,.85)", align:"left"});
      /* eau condensée : descend du tuyau dans un bécher */
      ctx.strokeStyle = "#8c96a4"; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(bkc, pipeY + 4); ctx.lineTo(bkc, bkY - 34); ctx.stroke();
      if (burning && h2o > 0){ var dp = (st.t * 1.6) % 1; ctx.fillStyle = "#3b8fd0"; ctx.beginPath(); ctx.arc(bkc, bkY - 32 + dp * 30, 2.8, 0, 6.2832); ctx.fill(); }
      V3.shadow(ctx, bkc, by + 8, bkW * .65, 4, .35);
      C4.beaker2({ctx:ctx, W:W, H:H}, bkX, bkY, bkW, bkH, h2o > 0 ? .08 + .8 * p * Math.min(1, h2o / Math.max(co2, 1e-9) * 1.3) : 0, "#4aa3df", {ticks:4});
      S.draw.text(c, h2o > 0 ? "H₂O " + S.fmt(h2o * p, h2o * p < 10 ? 2 : 1) + " L" : "pas d'eau", bkc, bkY - 14, {size:12, color:"#1f6fa8", bg:"rgba(255,255,255,.9)"});
      /* ----- ballon de CO₂ à l'échelle d'une personne : place réservée au volume final ----- */
      var d = Math.pow(6 * (V / 1000) / Math.PI, 1 / 3), dNow = d * Math.pow(Math.max(p, .001), 1 / 3), zoneW = W - bagX0 - 10, avail = yf - pipeY - 60;
      var pxm = Math.min(avail / Math.max(1.8, d * 1.02), (zoneW - 14) / (d + .78));
      st.dsc = st.dsc ? st.dsc + (pxm - st.dsc) * .2 : pxm; pxm = st.dsc;
      var ph2 = 1.7 * pxm, perX = W - 18 - .42 * pxm, bR = dNow * pxm / 2, bcx = bagX0 + d * pxm / 2, bcy = yf - bR - 1;
      ctx.strokeStyle = "#8c96a4"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(bagX0 + 16, pipeY); ctx.lineTo(bcx, pipeY); ctx.lineTo(bcx, Math.max(pipeY, bcy - bR)); ctx.stroke();
      ctx.save(); ctx.setLineDash([4, 4]); ctx.strokeStyle = "rgba(15,27,45,.22)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bcx, yf - d * pxm / 2 - 1, d * pxm / 2, 0, 6.2832); ctx.stroke(); ctx.restore();
      person(ctx, perX, yf, ph2);
      if (bR > 1){
        V3.shadow(ctx, bcx, yf, bR * .9, Math.max(3, bR * .12), .35);
        var gB = ctx.createRadialGradient(bcx - bR * .35, bcy - bR * .4, bR * .1, bcx, bcy, bR); gB.addColorStop(0, "rgba(255,255,255,.75)"); gB.addColorStop(.6, "rgba(200,215,228,.45)"); gB.addColorStop(1, "rgba(120,140,160,.55)");
        ctx.fillStyle = gB; ctx.beginPath(); ctx.arc(bcx, bcy, bR, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(80,95,115,.6)"; ctx.lineWidth = 1.5; ctx.stroke();
        var nM = Math.min(26, Math.round(4 + 22 * p)), rr = C4.rnd(5);
        ctx.save(); ctx.beginPath(); ctx.arc(bcx, bcy, Math.max(0, bR - 3), 0, 6.2832); ctx.clip();
        for (var i = 0; i < nM; i++){ var a0 = rr() * 6.2832, r0 = Math.sqrt(rr()) * .78, sp = (rr() - .5) * .5, ang = a0 + st.t * sp, mx = bcx + Math.cos(ang) * r0 * bR, my = bcy + Math.sin(ang) * r0 * bR, sz = Math.max(2.2, Math.min(5, bR / 14)), ta = rr() * 6.28 + st.t * (rr() - .5), sq = Math.cos(ta * .7);
          V3.ball(ctx, mx - Math.cos(ta) * sz * 1.7 * sq, my - Math.sin(ta) * sz * 1.7, sz * .9, "#d6392f"); V3.ball(ctx, mx, my, sz, "#3f4856"); V3.ball(ctx, mx + Math.cos(ta) * sz * 1.7 * sq, my + Math.sin(ta) * sz * 1.7, sz * .9, "#d6392f"); }
        ctx.restore();
        ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.beginPath(); ctx.ellipse(bcx - bR * .45, bcy - bR * .5, bR * .18, bR * .09, -.7, 0, 6.2832); ctx.fill();
      }
      var lbX = Math.max(70, Math.min(W - 74, bcx)), lbY = Math.max(pipeY + 30, yf - Math.max(d * pxm, ph2) - 40);
      S.draw.text(c, "CO₂ : " + S.fmt(co2 * p, co2 * p < 10 ? 2 : 1) + " kg", lbX, lbY, {size:mob ? 17 : 19, color:"#0f1b2d", bg:"rgba(255,255,255,.92)", weight:800});
      S.draw.text(c, "≈ " + grp(V * p) + " L", lbX, lbY + 24, {size:13, color:"#2c3a4e", bg:"rgba(255,255,255,.85)"});
      var scX = perX + ph2 * .17; ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(scX, yf); ctx.lineTo(scX, yf - ph2); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(scX - 4, yf - ph2); ctx.lineTo(scX + 4, yf - ph2); ctx.moveTo(scX - 4, yf - 1); ctx.lineTo(scX + 4, yf - 1); ctx.stroke(); ctx.restore();
      S.draw.text(c, "1,70 m", Math.min(W - 24, scX), yf - ph2 - 12, {size:12, color:"#2c3a4e"});
      /* ----- rails de Lavoisier : ce qui entre, ce qui sort ----- */
      var rx0 = mob ? 10 : 64, rx1 = W - 10, tot = mm + o2, ry = mob ? topH + 8 : yf + 12, rh = 22, gap = mob ? 52 : 44;
      function rail(y, segs, lab, txt){
        if (!mob) S.draw.text(c, lab, 10, y + rh / 2, {size:13, color:"#fff", align:"left", weight:800});
        var xx = rx0;
        segs.forEach(function(sg){ var w = sg[0] / tot * (rx1 - rx0); if (w <= 0) return; ctx.fillStyle = V3.rgba(sg[1], .3); ctx.fillRect(xx, y, w, rh); var gg = ctx.createLinearGradient(0, y, 0, y + rh); gg.addColorStop(0, V3.shade(sg[1], .35)); gg.addColorStop(1, sg[1]); ctx.fillStyle = gg; ctx.fillRect(xx, y, w * p, rh);
          ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 1; ctx.strokeRect(xx, y, w, rh);
          if (w > 40) S.draw.text(c, sg[2], xx + w / 2, y + rh / 2 + .5, {size:13, color:"#fff", weight:800}); xx += w; });
        S.draw.text(c, (mob ? lab + " : " : "") + txt, (rx0 + rx1) / 2, y + rh + 13, {size:13, color:"#fff", weight:700});
      }
      rail(ry, [[mm, "#3b4656", C4.uni(f)], [o2, "#2f6fd0", "O₂"]], "entre", S.fmt(mm, 2) + " + " + S.fmt(o2, 2) + " = " + S.fmt(tot, 2) + " kg");
      rail(ry + gap, [[co2, "#6f7c8a", "CO₂"], [h2o, "#2b98cc", "H₂O"]], "sort", S.fmt(co2, 2) + (h2o ? " + " + S.fmt(h2o, 2) : "") + " = " + S.fmt(co2 + h2o, 2) + " kg");
      S.draw.text(c, eqTxt(f), W / 2, sTop + 8, {size:13, color:"#2c3a4e", bg:"rgba(255,255,255,.85)"});
      ro.set(0, S.fmt(o2, 2) + " kg"); ro.set(1, S.fmt(co2, 2) + " kg"); ro.set(2, S.fmt(h2o, 2) + " kg"); ro.set(3, grp(V) + " L");
      nt.set("1 kg de " + FU.filter(function(x){ return x[0] === f; })[0][1] + " donne " + S.fmt(q.co2, 2) + " kg de CO₂. Pour " + S.fmt(mm, 1) + " kg : n(CO₂) = " + S.fmt(co2 * 1000 / 44, 1) + " mol, soit " + S.fmt(co2, 2) + " kg et " + grp(V) + " L à 20 °C (V = n × 24 L/mol). Eau condensée liquide : " + S.fmt(h2o, 2) + " kg ≈ " + S.fmt(h2o, 2) + " L (bécher et ballon ne sont pas à la même échelle). Les barres du haut comparent les combustibles à masse égale, pas à énergie égale.", "");
    });
    lp.play();
  }
});
