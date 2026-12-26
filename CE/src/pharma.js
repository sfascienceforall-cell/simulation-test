/* ---------- 4. Pharmacocinétique : doses répétées, un seul compartiment ---------- */
/* silhouette (planche sobre) : moitié droite en courbes de Bézier, unité = 1/100 de la hauteur tête-hanches ; mise en polygone une seule fois */
var SILH = (function(){ var P = [], c = [3.7, 21], B = [[3.9, 25, 4.6, 28.6, 9, 29.6], [16, 31, 24.6, 31.6, 26, 43], [27, 54, 28.6, 60, 29.6, 68], [30.6, 76, 31.6, 82, 32, 88], [32.6, 93.5, 31.6, 97, 29.2, 97], [27, 97, 26.8, 92, 26.4, 88], [25.4, 80, 24.4, 73, 23, 66], [21.8, 58, 20.8, 52, 19.8, 45.5], [18.8, 54, 16.9, 60, 16.5, 66], [16.2, 74, 18.8, 82, 19.4, 92], [19.6, 95, 19.7, 98, 19.7, 100]];
  B.forEach(function(b){ for (var i = 1; i <= 12; i++){ var t = i / 12, u = 1 - t; P.push([u * u * u * c[0] + 3 * u * u * t * b[0] + 3 * u * t * t * b[2] + t * t * t * b[4], u * u * u * c[1] + 3 * u * u * t * b[1] + 3 * u * t * t * b[3] + t * t * t * b[5]]); } c = [b[4], b[5]]; });
  var H = [], a; for (a = 0; a <= 22; a++){ var q = 2.7 - 2.7 * a / 22; H.push([8.1 * Math.sin(q), 11.4 - 10.6 * Math.cos(Math.PI - q) * -1]); }
  /* tête : de la nuque (droite) au sommet */
  H = []; for (a = 0; a <= 24; a++){ var z = 0.47 + (Math.PI - 0.47) * a / 24; H.push([Math.sin(z) * 8, 11.5 + Math.cos(z) * 10.7]); }
  var R = P.slice().reverse().concat([[3.7, 21]], H), L = R.map(function(p){ return [-p[0], p[1]]; }).reverse(); return R.concat(L); })();   /* départ à la hanche droite, tour complet jusqu'à la hanche gauche */
function dansSilh(x, y){ var c = false, i, j, P = SILH; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
/* 60 places bien réparties dans le corps, à distance du contour et des reins */
var PLACES = (function(){ var L = [], i, dm = 7.2, n = 0; for (i = 0; i < 6000 && L.length < 60; i++){ if (i && i % 1500 === 0) dm *= 0.85; var x = (X.hs(i, 1) - 0.5) * 62, y = 3 + X.hs(i, 2) * 93; if (![[0, 0], [2.4, 0], [-2.4, 0], [0, 2.4], [0, -2.4]].every(function(d){ return dansSilh(x + d[0], y + d[1]); })) continue; if (Math.hypot(Math.abs(x) - 7, y - 63) < 6.5 || Math.hypot(x, y - 90) < 5 || Math.hypot(x - 1.5, y - 43) < 6) continue; if (L.some(function(q){ return Math.hypot(q[0] - x, q[1] - y) < dm; })) continue; L.push([x, y]); } return L; })();
SFA.sim({
  id:"uc-c07-pharmacocinetique", ch:"c07", tag:"Cinétique d’ordre 1 et médecine",
  titre:"Doses répétées : accumulation et état d’équilibre",
  resume:"Élimination d’ordre 1, accumulation, plateau après ≈ 5 demi-vies, dose de charge.",
  but:"On injecte un médicament imaginaire X à intervalles réguliers. Chaque dose fait monter la concentration C d’un coup, puis les reins l’éliminent selon une cinétique d’ordre 1. Règle la dose, l’intervalle, la demi-vie et le volume : C reste-t-elle entre le seuil d’efficacité et le seuil de toxicité ? Essaie une dose de charge, et glisse sur la courbe pour revenir en arrière.",
  aRetenir:"k = ln 2/t<sub>½</sub>. Après n injections rapides : C = (D/V)Σ e<sup>−k(t−tᵢ)</sup>. À l’état d’équilibre : C<sub>max</sub> = (D/V)/(1 − e<sup>−kτ</sup>) et C<sub>min</sub> = C<sub>max</sub>·e<sup>−kτ</sup>, avec e<sup>−kτ</sup> = 2<sup>−τ/t½</sup>. Facteur d’accumulation 1/(1 − e<sup>−kτ</sup>) ; plateau après ≈ 4 à 5 t<sub>½</sub>.",
  piege:"Modèle à un seul compartiment, injection instantanée, élimination d’ordre 1 (pas de saturation). Une substance éliminée selon un ordre 0 (l’alcool, par exemple) s’accumule sans plateau si l’apport dépasse l’élimination. Médicament et valeurs imaginaires : c’est un exercice de cinétique, pas un conseil médical.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var Do = k.slider("Dose D (unités arbitraires u)", 100, 1000, 50, 750, "u", man);
    var V = k.slider("Volume de distribution V", 10, 100, 5, 60, "L", man);
    var th = k.slider("Demi-vie t<sub>½</sub>", 1, 24, 0.5, 6, "h", man);
    var tau = k.slider("Intervalle τ entre deux doses", 2, 24, 1, 8, "h", man);
    var mi = k.slider("Seuil d’efficacité", 1, 20, 0.5, 8, "u/L", function(){ man(); if (ma.value <= mi.value) ma.set(Math.floor(mi.value) + 1); });
    var ma = k.slider("Seuil de toxicité", 10, 60, 1, 25, "u/L", function(){ man(); if (mi.value >= ma.value) mi.set(ma.value - 1); });
    var load = k.toggle("Dose de charge (1<sup>re</sup> dose × facteur d’accumulation)", false, function(){ demo.stop(); st.w = 0; st.play = true; st.F = true; });
    k.button("Relancer les injections", function(){ demo.stop(); st.w = 0; st.play = true; st.F = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["C<sub>max</sub> à l’équilibre", "C<sub>min</sub> à l’équilibre", "Facteur d’accumulation", "Plateau atteint vers"]);
    var nt = k.note("", "");
    var st = {pz:-1, wt:0, M:{}, F:true, t:0, w:0, T:0, cfg:-1, play:true, drag:false, X:[], dt:0, id:0, hh:0}, G = {}, tick = X.clock();
    function man(){ demo.stop(); st.w = 1e6; st.play = false; st.F = true; }
    function af(v){ return v < 9.95 ? X.rd(v, 2) : +v.toFixed(1); }   /* valeur telle qu’affichée */
    function mod(){ var e = Math.pow(2, -tau.value / th.value), F = 1 / (1 - e), nd = Math.max(6, Math.ceil(5.5 * th.value / tau.value) + 1), c0 = Do.value / V.value, n1 = -1, M0 = {e:e, F:F, c0:c0}, ch = load.value, j; if (af(c0 * F) <= ma.value && af(c0 * F * e) >= mi.value) for (j = 0; j < 90; j++) if (af(av(M0, j + 1, ch)) >= mi.value){ n1 = j; break; } if (n1 >= 0) nd = Math.max(nd, n1 + 2); var cy = D.clamp(12.6 / nd, 0.16, 1.9); return {n1:n1, e:e, F:F, nd:nd, c0:c0, c1:load.value ? c0 * F : c0, cy:cy, ij:Math.min(0.4, 0.25 * cy), cM:c0 * F, cm:c0 * F * e}; }
    /* juste avant la dose n (n = 0, 1, …), puis pendant l'intervalle qui suit ; ch = 1re dose de charge ou non */
    function av(M, n, ch){ var s = 0, q = Math.pow(M.e, n), f = ch ? M.c0 * M.F : M.c0; if (n <= 0) return 0; s = f * q + M.c0 * (M.e - q) / (1 - M.e); return s; }
    function Ct(M, t, ch){ var n = Math.min(M.nd - 1, Math.floor(t / tau.value + 1e-9)), f = ch && n === 0 ? M.c0 * M.F : M.c0; return (av(M, n, ch) + f) * Math.pow(2, -(t - n * tau.value) / th.value); }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ demo.stop(); st.drag = true; st.play = false; } if (st.drag) st.F = true; if (st.drag && type !== "up"){ var M = mod(), h = D.clamp(G.ax.ix(p.x), 0.001, M.nd * tau.value - 0.001), n = Math.floor(h / tau.value); st.w = n * M.cy + M.ij + (h - n * tau.value) / tau.value * (M.cy - M.ij); render(); } if (type === "up") st.drag = false; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), M = mod(), i, ch = load.value, tot = M.nd * M.cy, w = Math.min(st.w, tot), n = Math.min(M.nd - 1, Math.floor(w / M.cy)), u = w - n * M.cy, inj = D.clamp(u / M.ij, 0, 1), h = w >= tot ? M.nd * tau.value : (n + (inj < 1 ? 0 : (u - M.ij) / (M.cy - M.ij))) * tau.value, add = n === 0 && ch ? M.c1 : M.c0;
      var C = w >= tot ? av(M, M.nd, ch) : inj < 1 ? av(M, n, ch) + D.ease(inj) * add : Ct(M, h, ch), lo = mi.value, hi = ma.value, okw = M.cM <= hi && M.cm >= lo, mx = 1 / M.e, poss = hi / lo >= mx;   /* mx = C_max/C_min, imposé par τ et t½ : si la fenêtre est plus étroite, aucune dose ne convient */
      var AM = dk ? "#ffb35c" : "#b4600a", GR = dk ? "#4fd0a0" : "#0f7a5c", RE = dk ? "#ff8a7e" : "#c8372d", BL = dk ? "#7fb2ff" : "#1a5fa8", et = 0, SC = [AM, GR, RE], SN = ["trop faible", "efficace", "toxique"];
      function zc(v){ return v > hi ? RE : v < lo ? AM : GR; }
      /* première dose à partir de laquelle C ne sort plus de la fenêtre */
      var n1 = Math.max(0, M.n1); okw = okw && M.n1 >= 0;
      var fin = w >= tot, vu = okw && w >= (n1 + 1) * M.cy - 0.02;
      c.clear(); D.bg(ctx, W, H, 24);
      function u1(v){ return v < 0.05 ? "≈ 0" : v < 9.95 ? X.sg(v, 2) : v < 999.5 ? X.fx(v, 1) : X.th(Math.round(v)); }
      function val(t){ return +t.replace("≈ ", "").replace(/\u202f/g, "").replace(",", "."); }
      /* valeur de plateau : un chiffre de plus si l’arrondi la fait changer de côté d’un seuil */
      function u2(v){ var t = u1(v), d; for (d = 2; d < 6; d++){ var q = val(t); if ((q > hi) === (v > hi) && (q < lo) === (v < lo)) break; t = X.fx(v, d); } return t; }
      var C1 = C < 0.05 ? 0 : val(u1(C)); et = C1 > hi ? 2 : C1 >= lo ? 1 : 0;
      var rg = function(q){ return q > 1 ? q + "^{e}" : "1^{re}"; }, F1 = null, d1; for (d1 = 0; d1 < 5; d1++){ F1 = X.rd(+(Do.value * M.F).toFixed(d1), 12); if (u2(F1 / V.value) === u2(M.cM)) break; } var DC = X.th(d1 ? F1.toFixed(d1) : F1);   /* dose de charge : la division écrite redonne C_max */
      var big = fin ? [["C entre "], [u2(M.cm), zc(M.cm)], [" et "], [u2(M.cM) + " u/L", zc(M.cM)]] : [["C = " + (C < 0.05 ? "0" : u1(C)) + " u/L", h === 0 && inj === 0 ? D.INK : SC[et]]];
      var lof = X.fx(lo, lo % 1 ? 1 : 0), nr = n + (inj > 0.5 ? 1 : 0), small = fin ? (okw ? ["C reste dans la fenêtre " + lof + " à " + hi + " u/L dès la " + rg(n1 + 1) + " dose", "C reste dans la fenêtre dès la " + rg(n1 + 1) + " dose", "dans la fenêtre dès la " + rg(n1 + 1) + " dose"] : ["au plateau, C sort de la fenêtre " + lof + " à " + hi + " u/L", "au plateau, C sort de la fenêtre"]) : (function(){ function tx(hh, q, long){ return "t = " + hh + " h · " + q + " dose" + (q > 1 ? "s" : "") + " reçue" + (q > 1 ? "s" : "") + (long ? " · une toutes les " + tau.value + " h" : ""); } var lg = D.tw(ctx, tx(M.nd * tau.value, M.nd, true), mob ? 13 : 14, 600) <= W - 46; return [tx(X.fx(h, 0), nr, lg)]; })();
      var sy = X.head(ctx, W, big, small, fin ? {t:okw ? "dans la fenêtre" : M.cM > hi && M.cm < lo ? "hors fenêtre" : M.cM > hi ? "toxique" : "trop faible", c:okw ? GR : M.cM > hi ? RE : AM} : inj > 0.6 || n ? {t:SN[et], c:SC[et]} : null);
      /* ---- scène ---- */
      var sh = 250; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      /* un message par dose, écrit d’après ce que l’on vient de voir (creux précédent, pic atteint) */
      function pk(j){ return av(M, j, ch) + (j === 0 && ch ? M.c1 : M.c0); }
      var j0 = inj >= 1 ? n : Math.max(0, n - 1), msg = fin ? (okw ? ["Au plateau : X éliminé = X injecté", "Au plateau : entrée = sortie"] : !poss ? ["Aucune dose ne convient : raccourcis τ", "Il faut raccourcir τ"] : M.cM > hi ? ["Il faut une dose plus petite"] : ["Il faut une dose plus grande"])
        : pk(j0) > hi ? ["Dose " + (j0 + 1) + " : C dépasse le seuil toxique", "C dépasse le seuil toxique"] : j0 === 0 ? (ch ? ["Dose de charge : la 1^{re} dose est plus forte", "Dose de charge d’abord"] : ["Une dose toutes les " + tau.value + " h : est-ce assez ?", "Toutes les " + tau.value + " h : est-ce assez ?", "Est-ce assez ?"]) : okw && j0 > n1 ? ["C reste dans la fenêtre dès la " + rg(n1 + 1) + " dose", "Dans la fenêtre dès la " + rg(n1 + 1) + " dose"]
        : j0 === 1 && av(M, 1, ch) < lo ? ["Avant la dose 2, C était trop faible", "C était trop faible"] : pk(j0) > 1.02 * pk(j0 - 1) ? ["Les doses s’accumulent : C monte plus haut", "Les doses s’accumulent"] : ["C redescend encore trop bas"];
      X.msg(ctx, st.M, msg, W, sy + 21, D.INK, st.T, st.F); st.F = false;
      var z = 1.94, bx = sm ? 130 : mob ? 146 : D.clamp(W * 0.40, 180, 230), by = sy + 34, PX = function(p){ return [bx + p[0] * z, by + p[1] * z]; }, f = D.clamp(C / Math.max(M.cM, hi), 0, 1);
      function corps(){ ctx.beginPath(); SILH.forEach(function(p, j){ var q = PX(p); if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); }
      D.raw(ctx, function(){
        ctx.save(); corps(); ctx.closePath(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } ctx.fillStyle = dk ? "#22324a" : "#eef2f7"; ctx.fill(); ctx.restore();
        ctx.save(); corps(); ctx.closePath(); ctx.clip(); var cg = D.lin(ctx, bx - 60, 0, bx + 60, 0, dk ? [[0, "rgba(150,175,215,.16)"], [0.5, "rgba(150,175,215,.05)"], [1, "rgba(0,0,0,.2)"]] : [[0, "rgba(255,255,255,.8)"], [0.5, "rgba(255,255,255,0)"], [1, "rgba(120,140,170,.26)"]]); ctx.fillStyle = cg; ctx.fillRect(bx - 70, by - 4, 140, 210); ctx.fillStyle = dk ? "rgba(90,150,240," + (0.42 * f).toFixed(3) + ")" : "rgba(70,130,210," + (0.42 * f).toFixed(3) + ")"; ctx.fillRect(bx - 70, by - 4, 140, 210);
        /* vaisseaux, cœur, reins, vessie : traits fins */
        ctx.lineCap = "round"; ctx.lineJoin = "round"; var ve = dk ? "rgba(224,140,150,.55)" : "rgba(190,86,98,.42)"; ctx.strokeStyle = ve; ctx.lineWidth = 2.6;
        function tr(L){ ctx.beginPath(); L.forEach(function(q, j){ var a = PX(q); if (!j) ctx.moveTo(a[0], a[1]); else if (q.length > 2){ var b = PX([q[2], q[3]]); ctx.quadraticCurveTo(a[0], a[1], b[0], b[1]); } else ctx.lineTo(a[0], a[1]); }); ctx.stroke(); }
        tr([[-26, 60], [-24.5, 46, -20, 37.5], [-14, 32.5, -3, 37]]); tr([[1, 36], [1, 63]]); tr([[1, 59], [-6, 62]]); tr([[1, 59], [8, 62]]); tr([[1, 37], [0.6, 18]]);
        ctx.strokeStyle = dk ? "rgba(230,200,120,.5)" : "rgba(176,132,40,.45)"; ctx.lineWidth = 1.8; tr([[-7, 67], [-6, 80, -1.6, 88]]); tr([[8, 67], [7, 80, 2, 88]]);
        [[-7.4, 63, 1], [8, 63, -1]].forEach(function(q){ var a = PX(q); ctx.save(); ctx.translate(a[0], a[1]); ctx.scale(q[2], 1); ctx.beginPath(); ctx.moveTo(3, -10); ctx.bezierCurveTo(-8, -13, -10, 11, 2, 10.5); ctx.bezierCurveTo(8, 9, 3, 4, 2.5, 0); ctx.bezierCurveTo(3, -4, 8, -8, 3, -10); ctx.fillStyle = D.lin(ctx, -8, 0, 7, 0, [[0, dk ? "#c98a82" : "#c4837a"], [1, dk ? "#8f5a54" : "#9d5c54"]]); ctx.fill(); ctx.restore(); });
        var hc = PX([1.6, 42.5]), bat = 1 + 0.05 * Math.sin(st.T * 7); ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(-0.25); ctx.scale(bat, bat); ctx.strokeStyle = "#b4525d"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(1, -5); ctx.bezierCurveTo(1, -13, 8, -13, 8, -7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-6.5, -5); ctx.bezierCurveTo(-3, -9, 5, -8.5, 7.5, -4.5); ctx.bezierCurveTo(10.5, 1, 9.5, 7.5, 5, 11); ctx.bezierCurveTo(-1, 10.5, -9.5, 3, -6.5, -5); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -8, -8, 9, 10, [[0, "#d0757f"], [1, "#9a3b47"]]); ctx.fill(); ctx.restore();
        var vs = PX([0, 90.5]); ctx.fillStyle = dk ? "#a98f4e" : "#e3cd8d"; ctx.beginPath(); ctx.ellipse(vs[0], vs[1], 7.5, 6, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(140,110,40,.5)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        corps(); ctx.strokeStyle = dk ? "#8a97aa" : "#7a8aa0"; ctx.lineWidth = 1.7; ctx.stroke(); });
      /* médicament X : billes ; une bille = q0 unités */
      var qM = Math.max(M.cM, M.c1) * V.value, q0 = (function(r){ var p = Math.pow(10, Math.floor(Math.log(r) / LN10 + 1e-9)); return [1, 2, 2.5, 5, 10].filter(function(v){ return v * p >= r * 0.9999; })[0] * p; })(qM / 52), want = Math.min(PLACES.length, Math.round(C * V.value / q0)), L = st.X, act = L.filter(function(d){ return d.s < 2; }), gi = 0;
      function libre(){ var us = {}; L.forEach(function(d){ if (d.s < 2) us[d.p] = 1; }); for (var j = 0; j < PLACES.length; j++) if (!us[j]) return j; return 0; }
      if (Math.abs(h - st.hh) > tau.value * 0.75 + 0.01 || h < st.hh || st.dt === 0 || !st.play && !demo.on){ L.length = 0; for (i = 0; i < want; i++) L.push({p:i, s:1, u:1}); act = L.slice(); } st.hh = h;
      var um = 0.056; L.forEach(function(d){ if (d.s === 0) um = Math.min(um, d.u); }); for (i = act.length; i < want; i++){ um -= 0.056; L.push({p:libre(), s:0, u:um}); }
      if (act.length > want){ for (i = act.length; i > want; i--){ var cand = L.filter(function(d){ return d.s === 1; }), d0 = cand[Math.floor(X.hs(st.id++, 11) * cand.length)] || L.filter(function(d){ return d.s < 2; })[0]; if (d0){ var ue = 0.045; L.forEach(function(d){ if (d.s === 2) ue = Math.min(ue, d.u); }); d0.s = 2; d0.u = Math.min(0, ue - 0.045); } } }
      var sxE = bx - 26.5 * z - 7, syE = by + 60 * z, vit = Math.max(1, 1.9 / M.cy) * (demo.on && ch ? 1.35 : 1);
      st.X = L.filter(function(d){ d.u += st.dt * vit / (d.s === 0 ? 0.75 : 0.95); if (d.s === 0 && d.u >= 1) d.s = 1; return !(d.s === 2 && d.u >= 1); });
      st.X.forEach(function(d){ var g = PLACES[d.p], P = PX(g), wx = Math.sin(st.T * 1.2 + d.p * 2.1) * 1.8, wy = Math.cos(st.T + d.p * 1.7) * 1.8, a = 1, Q;
        if (d.s === 0){ if (d.u < 0) return; Q = [[sxE, syE], PX([-26, 60]), PX([-23.5, 46]), PX([-18, 36.5]), PX([-4, 36]), [P[0] + wx, P[1] + wy]]; Q = D.along(Q, Math.min(0.999, d.u)); }
        else if (d.s === 1) Q = [P[0] + wx, P[1] + wy];
        else { var r2 = g[0] < 0 ? -1 : 1; Q = D.along([[P[0] + wx, P[1] + wy], PX([r2 * 7.4, 62]), PX([r2 * 5.4, 77]), PX([0, 90.5])], D.clamp(d.u, 0, 0.999)); a = d.u > 0.88 ? (1 - d.u) / 0.12 : 1; }   /* l’élimination s’arrête dans la vessie */
        ctx.save(); ctx.globalAlpha = D.clamp(a, 0, 1); X.ball(ctx, Q[0], Q[1], 3.5, "#2f6fc4"); ctx.restore(); });
      /* seringue : le piston avance pendant l'injection, se recharge entre deux doses */
      var sl = sxE - 24, pi = w >= tot ? 1 : inj < 1 ? inj : D.clamp((u - M.ij) / (M.cy - M.ij), 0, 1) < 0.35 ? 1 : 1 - D.ease(((u - M.ij) / (M.cy - M.ij) - 0.35) / 0.5), bl = Math.max(22, sl * 0.62), x1 = sxE - 12, x0 = x1 - bl, hS = n === 0 && ch ? 20 : 15;
      D.raw(ctx, function(){ var gl = dk ? "#8a97aa" : "#5b6e86"; ctx.strokeStyle = gl; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1 + 4, syE); ctx.lineTo(sxE + 9, syE); ctx.stroke(); ctx.fillStyle = gl; ctx.fillRect(x1, syE - 2.5, 5, 5);
        var xp = D.lerp(x0 + 3, x1 - 4, pi); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(222,232,243,.8)"; D.rr(ctx, x0, syE - hS / 2, bl, hS, 3); ctx.fill(); ctx.fillStyle = dk ? "rgba(90,150,240,.75)" : "rgba(70,130,210,.7)"; ctx.fillRect(xp, syE - hS / 2 + 1.5, x1 - 1.5 - xp, hS - 3); ctx.fillStyle = "#4b5768"; ctx.fillRect(xp - 3.5, syE - hS / 2 + 1, 4, hS - 2);
        ctx.strokeStyle = dk ? "#9fb0c8" : "#7a8aa0"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(xp - 3, syE); ctx.lineTo(Math.max(17, xp - bl * 0.6), syE); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(Math.max(17, xp - bl * 0.6), syE - 6); ctx.lineTo(Math.max(17, xp - bl * 0.6), syE + 6); ctx.stroke();
        ctx.strokeStyle = gl; ctx.lineWidth = 1.5; D.rr(ctx, x0, syE - hS / 2, bl, hS, 3); ctx.stroke(); ctx.lineWidth = 1; for (i = 1; i < 5; i++){ ctx.beginPath(); ctx.moveTo(x0 + bl * i / 5, syE - hS / 2 + 1); ctx.lineTo(x0 + bl * i / 5, syE - hS / 2 + 5); ctx.stroke(); } });
      var nx = inj >= 1 && w < tot && n + 1 < M.nd && (u - M.ij) / (M.cy - M.ij) >= 0.82 ? n + 1 : n, lx = 24, lm = sxE - 18, dT = nx === 0 && ch ? DC + " u" : X.th(Do.value) + " u", lt = "dose " + (nx + 1);   /* le numéro change dès que la seringue est de nouveau pleine */
      D.T(ctx, lt, lx, syE - 42, {s:X.fit2(ctx, lt, lm, mob ? 13 : 15), w:800, a:"left"}); D.T(ctx, dT, lx, syE - 23, {s:X.fit2(ctx, dT, lm, mob ? 13 : 15), w:800, c:BL, a:"left"});
      /* jauge de concentration : zones colorées, niveau bleu */
      var ymx = Math.max(hi * 1.18, M.cM * 1.12), gx = bx + 32 * z + (sm ? 12 : mob ? 20 : 34), gw = sm ? 16 : 24, gT = sy + 44, gB = sy + sh - 30, gY = function(v){ return gB - D.clamp(v / ymx, 0, 1) * (gB - gT); }, yh = gY(hi), yl = gY(lo), yc = gY(C);
      D.raw(ctx, function(){ D.rr(ctx, gx, gT, gw, gB - gT, 7); ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "rgba(255,120,110,.30)" : "#f6cfca"; ctx.fillRect(gx, gT, gw, yh - gT); ctx.fillStyle = dk ? "rgba(79,208,160,.28)" : "#c9e8da"; ctx.fillRect(gx, yh, gw, yl - yh); ctx.fillStyle = dk ? "rgba(255,179,92,.22)" : "#f7e3c4"; ctx.fillRect(gx, yl, gw, gB - yl); ctx.fillStyle = D.lin(ctx, gx, 0, gx + gw, 0, [[0, "rgba(47,111,196,.95)"], [0.4, "rgba(110,165,235,.95)"], [1, "rgba(30,80,155,.95)"]]); ctx.fillRect(gx + gw * 0.22, yc, gw * 0.56, gB - yc + 2); ctx.restore(); D.rr(ctx, gx, gT, gw, gB - gT, 7); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); });
      D.line(ctx, [[gx - 5, yc], [gx + gw + 5, yc]], BL, 2.6);
      var tx = gx + gw + (sm ? 8 : 12), fz = sm ? 12 : mob ? 13 : 15, mw = W - 18 - tx, a1 = Math.max(gT + 7, Math.min((gT + yh) / 2, yh - 9)), a3 = Math.min(gB - 6, Math.max((yl + gB) / 2, yl + 9)), a2 = (yh + yl) / 2; if (a2 - a1 < 17) a2 = a1 + 17; if (a3 - a2 < 17) a3 = a2 + 17; a3 = Math.min(gB - 6, a3); a2 = Math.min(a2, a3 - 17); a1 = Math.min(a1, a2 - 17);
      [["toxique", a1, RE, 2], ["efficace", a2, GR, 1], [mw < 74 ? "faible" : "trop faible", a3, AM, 0]].forEach(function(q){ var on = et === q[3] && (n || inj > 0.6); D.T(ctx, q[0], tx, q[1], {s:X.fit2(ctx, q[0], mw, fz), w:on ? 800 : 600, c:on ? q[2] : D.MUT, a:"left"}); });
      var fb = mob ? 13 : 14, qt = "● = " + X.th(q0) + " u de X", qx = Math.min(gx - 4, W - 24 - D.tw(ctx, qt, fb, 700)); D.T(ctx, qt, qx, sy + sh - 14, {s:fb, w:700, c:BL, a:"left"});
      var et2 = " t_{½} = " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h"; D.T(ctx, X.pick(ctx, ["élimination :" + et2, "élim. :" + et2], fb, 700, qx - lx - 10), lx, sy + sh - 14, {s:fb, w:700, c:D.MUT, a:"left"});
      /* ---- courbe C(t) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10, AV = ["X imaginaire, u = unité arbitraire : calcul, pas un conseil médical"]; if (D.tw(ctx, AV[0], 14, 600) > W - 44) AV = ["X imaginaire, u = unité arbitraire :", "calcul, pas un conseil médical"]; var na = AV.length, yl2 = gy + gh - 20 - 17 * na; D.card(ctx, 10, gy, W - 20, gh);
      AV.forEach(function(t, j){ D.T(ctx, t, 24, gy + gh - 13 - 17 * (na - 1 - j), {s:14, w:600, c:D.MUT, a:"left"}); }); D.line(ctx, [[24, gy + gh - 7 - 17 * na], [W - 24, gy + gh - 7 - 17 * na]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.12)", 1);
      var tm = M.nd * tau.value, dx = tau.value * ([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].filter(function(v){ return M.nd / v <= (mob ? 6.01 : 8.01); })[0] || 20), xt = []; for (i = 0; i <= tm + 1e-9; i += dx) xt.push([i, String(i)]);
      var a = X.plot(ctx, {L:50, R:W - 26, T:gy + 32, B:yl2 - 67, x0:0, x1:tm, y0:0, y1:ymx, xt:xt, yt:X.ticks(0, ymx, 4), yl:"C (u/L)", ylx:22, xl:"t (h)"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(79,208,160,.15)" : "rgba(15,122,92,.10)"; ctx.fillRect(a.L, a.Y(hi), a.R - a.L, a.Y(lo) - a.Y(hi)); ctx.fillStyle = dk ? "rgba(255,120,110,.10)" : "rgba(200,55,45,.06)"; ctx.fillRect(a.L, a.T, a.R - a.L, a.Y(hi) - a.T); });
      D.line(ctx, [[a.L, a.Y(lo)], [a.R, a.Y(lo)]], GR, 1.6, [6, 5]); D.line(ctx, [[a.L, a.Y(hi)], [a.R, a.Y(hi)]], RE, 1.6, [6, 5]);
      function dents(hx, chg, end){ var P = [[a.X(0), a.Y(0)]], j, q; for (j = 0; j < M.nd; j++){ var t0 = j * tau.value; if (t0 > hx + 1e-9) break; P.push([a.X(t0), a.Y(av(M, j, chg))]); if (t0 >= hx - 1e-9 && end != null){ P.push([a.X(t0), a.Y(end)]); break; } for (q = 0; q <= 14; q++){ var t = t0 + tau.value * q / 14; if (t > hx) t = hx; P.push([a.X(t), a.Y((av(M, j, chg) + (j === 0 && chg ? M.c0 * M.F : M.c0)) * Math.pow(2, -(t - t0) / th.value))]); if (t >= hx) break; } } return P; }
      X.clipFn(ctx, a, function(){ if (ch) D.line(ctx, dents(tm, false), "#7f8b9a", 1.7, [4, 4]); D.line(ctx, dents(h, ch, inj < 1 && w < tot ? C : null), BL, 3); });
      for (i = 0; i < M.nd; i++) if (i <= n) (function(xx){ ctx.fillStyle = BL; ctx.beginPath(); ctx.moveTo(xx, a.B - 1); ctx.lineTo(xx - 4.5, a.B + 6); ctx.lineTo(xx + 4.5, a.B + 6); ctx.closePath(); if (M.nd <= 14) ctx.fill(); })(a.X(i * tau.value));
      /* noms des seuils : là où la courbe complète passe le moins */
      var FP = dents(tm, ch, null), oc = []; function seuil(t, yz, col, ds, gau, mxn){ var tw = D.tw(ctx, t, 12.5, 800), best = 1e9, bq = null; ds.forEach(function(d){ (gau ? [a.L + 6, a.L + (a.R - a.L) * 0.3 - tw / 2, (a.L + a.R) / 2 - tw / 2] : [a.R - 12 - tw, a.L + (a.R - a.L) * 0.62 - tw / 2, (a.L + a.R) / 2 - tw / 2, a.L + (a.R - a.L) * 0.3 - tw / 2, a.L + 6]).forEach(function(x, j){ var y = yz + d, n = j * 0.4 + (d === ds[0] ? 0 : 0.5), e; if (y < a.T + 5 || y > a.B - 7) n += 2000; oc.forEach(function(o){ if (Math.abs(o[1] - y) < 14 && x < o[2] && x + tw > o[0]) n += 500; }); if (Math.abs(y - (yz === a.Y(hi) ? a.Y(lo) : a.Y(hi))) < 8) n += 60; if (Math.abs(y - a.Y(Math.min(M.cm, ymx))) < 14 && x + tw > a.R - 10) n += 200; for (e = 1; e < FP.length; e++) for (var g = 0; g < 1; g += 0.25){ var fx = D.lerp(FP[e - 1][0], FP[e][0], g), fy = D.lerp(FP[e - 1][1], FP[e][1], g); if (fx > x - 3 && fx < x + tw + 3 && Math.abs(fy - y) < (gau ? 6.5 : 9)) n++; } if (n < best){ best = n; bq = [x, y]; } }); }); if (best > (mxn || 400)) return;   /* pas de place près de la ligne : la jauge porte déjà le nom */ oc.push([bq[0], bq[1], bq[0] + tw]); D.T(ctx, t, bq[0], bq[1], {s:12.5, w:800, c:col, a:"left", halo:X.halo(ctx)}); }
      seuil("seuil toxique", a.Y(hi), RE, [-9, 10]); seuil("seuil d’efficacité", a.Y(lo), GR, [11, -9]); if (a.Y(lo) - a.Y(hi) > 28) seuil("fenêtre thérapeutique", a.Y(hi), GR, [10, 24], true, 7);
      X.dot(ctx, a.X(h), a.Y(Math.min(C, ymx)), SC[et], 6);
      /* calculs */
      /* D/V et 2^(−τ/t½) : juste assez de chiffres, cherchés ensemble, pour que les deux opérations écrites redonnent C_max et C_min */
      var ts = u2(M.cM), ti = u2(M.cm), nc = 3, ne = 2, tq, ok3 = false, es, cs;
      function ecr(){ es = M.e < 0.0005 ? "0" : X.fx(X.rd(M.e, ne), Math.max(2, ne - 1 - X.ex(M.e))); cs = X.sg(M.c0, nc); var E = val(es), K = +cs.replace(",", "."); return E < 1 && fmt(K / (1 - E), ts) === ts && fmt(K * E / (1 - E), ti) === ti; }
      function fmt(v, t){ var z = (t.split(",")[1] || "").length; return t.charAt(0) === "≈" ? (v < 0.05 ? t : "") : v >= 999.5 ? X.th(X.fx(v, z)) : X.fx(v, z); }
      for (tq = 5; tq < 14 && !ok3; tq++) for (nc = 3; nc <= 7 && !ok3; nc++){ ne = tq - nc; if (ne >= 2 && ne <= 7) ok3 = ecr(); } nc--; ecr();
      var LL, uM = [ts + " u/L", zc(M.cM)], um = [ti + " u/L", zc(M.cm)], dn = "÷ (1 − " + es + ")", eg = ti.charAt(0) === "≈" ? " " : " = ";
      if (demo.on ? st.cal : fin) LL = [{mi:15, a:[[["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], uM], [["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], [ts, zc(M.cM)]], [["C_{max} = " + cs + " " + dn + " = "], uM]]}, {mi:15, a:[[["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], um], [["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], [ti, zc(M.cm)]], [["C_{min} = " + cs + " × " + es + " " + dn + eg], um], [["C_{min} = " + cs + " × " + es + " " + dn + eg], [ti, zc(M.cm)]]]}];
      else if (ch) LL = [[["1^{re} dose : " + DC + " ÷ " + V.value + " = "], uM], [["directement le maximum du plateau", D.MUT]]];
      else LL = [{a:[[["Chaque dose ajoute D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]], [["une dose : D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]], [["D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]]]}, {a:[[["puis C est divisée par 2 toutes les " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h", D.MUT]], [["puis C ÷ 2 toutes les " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h", D.MUT]]]}];
      X.lines(ctx, LL, 24, yl2 - 23, 23, W - 48, mob ? 14 : 15.5);
      /* ---- lectures ---- */
      ro.set(0, ts + " u/L"); ro.set(1, ti + " u/L"); ro.set(2, "× " + X.sg(M.F, 3)); ro.set(3, "≈ " + X.fx(4 * th.value, 0) + " à " + X.fx(5 * th.value, 0) + " h");
      var rt = " (C<sub>max</sub>/C<sub>min</sub> = 2<sup>τ/t½</sup> = " + X.sg(mx, 3) + ", plus que " + X.sg(hi / lo, 3) + ", le rapport des deux seuils)";
      var m = !okw && !poss ? "Entre deux doses, C varie trop pour cette fenêtre" + (mx < 1000 ? rt : "") + " : aucune dose D ne convient, il faut raccourcir τ." : M.cM > hi ? "À l’équilibre, C<sub>max</sub> dépasse le seuil de toxicité : il faut une dose D plus petite." : M.cm < lo ? "À l’équilibre, C<sub>min</sub> passe sous le seuil d’efficacité : il faut une dose D plus grande." : "À l’équilibre, C reste dans la fenêtre thérapeutique" + (ch ? ", et la dose de charge y mène dès la première injection." : n1 ? " ; une dose de charge permettrait d’y rester dès la première injection." : " dès la première injection.");
      nt.set(m + " Hypothèse : X est éliminé par les reins seuls ; beaucoup de médicaments le sont aussi par le foie. <b>Médicament X et valeurs imaginaires (u = unité arbitraire) : ceci est un exercice de cinétique, pas un conseil médical.</b>", okw ? "ok" : "warn");
    }
    k.draw(render); if (demo.on) st.w = 0;
    /* le film avance ; il marque un temps au creux quand C est passée sous le seuil, pour qu’on ait 1,1 s pour le voir */
    function avance(dt){ var M = mod(), n = Math.floor(st.w / M.cy + 1e-9), fin = (n + 1) * M.cy - 1e-3, tr = av(M, n + 1, load.value);
      if (M.cy > 1 && n < M.nd - 1 && st.pz !== n && st.w + dt >= fin && tr < mi.value * 0.995){ var vu = Math.min(1, th.value * Math.log(mi.value / tr) / Math.LN2 / tau.value) * (M.cy - M.ij); st.w = fin; st.wt += dt; if (st.wt + vu < 1.1) return; st.pz = n; st.wt = 0; }
      st.w = Math.min(M.nd * M.cy, st.w + dt); if (st.w < 0.05){ st.pz = -1; st.wt = 0; } }
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ st.t += dt; if (st.t > 31) st.t = 0; var t = st.t, b = t >= 18; if (st.cfg !== (b ? 1 : 0)){ st.cfg = b ? 1 : 0; st.F = true; Do.set(750); V.set(60); th.set(6); tau.set(8); mi.set(8); ma.set(25); load.set(b); st.w = 0; st.pz = -1; st.wt = 0; } st.play = true; if (t > (b ? 18.8 : 0.3)) avance(dt * (b ? 1.35 : 1)); st.cal = st.w >= mod().nd * mod().cy; }
      else if (st.play){ var M = mod(); avance(dt); if (st.w >= M.nd * M.cy && st.X.every(function(d){ return d.s === 1; })) st.play = false; }
      render(); st.dt = 0.016; }).play();
  }
});
