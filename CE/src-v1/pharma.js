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
  piege:"Modèle à un seul compartiment, injection instantanée, élimination d’ordre 1 (pas de saturation). Une substance éliminée selon un ordre 0 (l’alcool, par exemple) s’accumule de façon bien plus dangereuse. Médicament et valeurs imaginaires : c’est un exercice de cinétique, pas un conseil médical.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var Do = k.slider("Dose D (unités arbitraires u)", 100, 1000, 50, 500, "u", man);
    var V = k.slider("Volume de distribution V", 10, 100, 5, 40, "L", man);
    var th = k.slider("Demi-vie t<sub>½</sub>", 1, 24, 0.5, 6, "h", man);
    var tau = k.slider("Intervalle τ entre deux doses", 2, 24, 1, 8, "h", man);
    var mi = k.slider("Seuil d’efficacité", 1, 20, 0.5, 8, "u/L", function(){ man(); if (ma.value <= mi.value) ma.set(Math.floor(mi.value) + 1); });
    var ma = k.slider("Seuil de toxicité", 10, 60, 1, 25, "u/L", function(){ man(); if (mi.value >= ma.value) mi.set(ma.value - 1); });
    var load = k.toggle("Dose de charge (1<sup>re</sup> dose × facteur d’accumulation)", false, function(){ demo.stop(); st.w = 0; st.play = true; });
    k.button("Relancer les injections", function(){ demo.stop(); st.w = 0; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["C<sub>max</sub> à l’équilibre", "C<sub>min</sub> à l’équilibre", "Facteur d’accumulation", "Plateau atteint vers"]);
    var nt = k.note("", "");
    var st = {t:0, w:0, T:0, cfg:-1, play:true, drag:false, X:[], dt:0, id:0, hh:0}, G = {}, tick = X.clock();
    function man(){ demo.stop(); st.w = 1e6; st.play = false; }
    function mod(){ var e = Math.pow(2, -tau.value / th.value), F = 1 / (1 - e), nd = Math.max(6, Math.ceil(5.5 * th.value / tau.value) + 1), c0 = Do.value / V.value, cy = D.clamp(12.6 / nd, 0.16, 1.9); return {e:e, F:F, nd:nd, c0:c0, c1:load.value ? c0 * F : c0, cy:cy, ij:Math.min(0.4, 0.25 * cy), cM:c0 * F, cm:c0 * F * e}; }
    /* juste avant la dose n (n = 0, 1, …), puis pendant l'intervalle qui suit ; ch = 1re dose de charge ou non */
    function av(M, n, ch){ var s = 0, q = Math.pow(M.e, n), f = ch ? M.c0 * M.F : M.c0; if (n <= 0) return 0; s = f * q + M.c0 * (M.e - q) / (1 - M.e); return s; }
    function Ct(M, t, ch){ var n = Math.min(M.nd - 1, Math.floor(t / tau.value + 1e-9)), f = ch && n === 0 ? M.c0 * M.F : M.c0; return (av(M, n, ch) + f) * Math.pow(2, -(t - n * tau.value) / th.value); }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ demo.stop(); st.drag = true; st.play = false; } if (st.drag && type !== "up"){ var M = mod(), h = D.clamp(G.ax.ix(p.x), 0.001, M.nd * tau.value - 0.001), n = Math.floor(h / tau.value); st.w = n * M.cy + M.ij + (h - n * tau.value) / tau.value * (M.cy - M.ij); render(); } if (type === "up") st.drag = false; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), M = mod(), i, ch = load.value, tot = M.nd * M.cy, w = Math.min(st.w, tot), n = Math.min(M.nd - 1, Math.floor(w / M.cy)), u = w - n * M.cy, inj = D.clamp(u / M.ij, 0, 1), h = w >= tot ? M.nd * tau.value : (n + (inj < 1 ? 0 : (u - M.ij) / (M.cy - M.ij))) * tau.value, add = n === 0 && ch ? M.c1 : M.c0;
      var C = w >= tot ? av(M, M.nd, ch) : inj < 1 ? av(M, n, ch) + D.ease(inj) * add : Ct(M, h, ch), lo = mi.value, hi = ma.value, okw = M.cM <= hi && M.cm >= lo;
      var AM = dk ? "#ffb35c" : "#b4600a", GR = dk ? "#4fd0a0" : "#0f7a5c", RE = dk ? "#ff8a7e" : "#c8372d", BL = dk ? "#7fb2ff" : "#1a5fa8", et = C > hi ? 2 : C >= lo ? 1 : 0, SC = [AM, GR, RE], SN = ["trop faible", "efficace", "toxique"];
      function zc(v){ return v > hi ? RE : v < lo ? AM : GR; }
      /* première dose à partir de laquelle C ne sort plus de la fenêtre */
      var n1 = 0; if (okw) for (n1 = 0; n1 < M.nd; n1++) if (av(M, n1 + 1, ch) >= lo && av(M, n1, ch) + (n1 === 0 && ch ? M.c1 : M.c0) <= hi) break;
      var fin = w >= tot, vu = okw && w >= (n1 + 1) * M.cy - 0.02;
      c.clear(); D.bg(ctx, W, H, 24);
      function u1(v){ return v < 0.05 ? "≈ 0" : v < 9.95 ? X.sg(v, 2) : v < 999.5 ? X.fx(v, 1) : X.fx(v, 0); }
      var big = fin ? [["C entre "], [u1(M.cm), zc(M.cm)], [" et "], [u1(M.cM) + " u/L", zc(M.cM)]] : [["C = " + (C < 0.05 ? "0" : u1(C)) + " u/L", h === 0 && inj === 0 ? D.INK : SC[et]]];
      var small = fin ? (okw ? ["plateau dans la fenêtre " + X.sg(lo, 3).replace(/,0+$/, "") + " à " + hi + " u/L, dès la " + (n1 ? n1 + 1 + "^{e}" : "1^{re}") + " dose", "plateau : dans la fenêtre dès la " + (n1 ? n1 + 1 + "^{e}" : "1^{re}") + " dose"] : ["au plateau, C sort de la fenêtre " + X.fx(lo, lo % 1 ? 1 : 0) + " à " + hi + " u/L", "au plateau, C sort de la fenêtre"]) : ["t = " + X.fx(h, 0) + " h · dose n° " + (n + 1) + " · une dose toutes les " + tau.value + " h", "t = " + X.fx(h, 0) + " h · dose n° " + (n + 1)];
      small = small.map(function(q){ return q.replace(/(\d),(\d)0(\D)/, "$1,$2$3"); });
      var sy = X.head(ctx, W, big, small, fin ? {t:okw ? "dans la fenêtre" : M.cM > hi ? "toxique" : "trop faible", c:okw ? GR : M.cM > hi ? RE : AM} : inj > 0.6 || n ? {t:SN[et], c:SC[et]} : null);
      /* ---- scène ---- */
      var sh = 252; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = fin ? (okw ? ["Au plateau, chaque dose remplace ce qui a été éliminé"] : ["Dose, intervalle : il faut changer un réglage"]) : ch && n < 2 ? ["Dose de charge : la première dose est plus forte", "Dose de charge : 1^{re} dose plus forte"] : vu ? ["Maintenant, C reste dans la fenêtre"] : n === 0 ? ["Une dose toutes les " + tau.value + " h : C reste-t-elle efficace ?", "Une dose toutes les " + tau.value + " h"] : et === 0 ? ["C repasse sous le seuil d’efficacité"] : ["Les doses s’accumulent"];
      msg = msg.concat(["Au plateau : entrée = sortie"].filter(function(){ return fin && okw; }), fin && !okw ? ["Change un réglage"] : []);
      X.step(ctx, X.pick(ctx, msg, mob ? 15 : 17, 800, W - 46), 24, sy + 21, W - 46, D.INK, mob ? 15 : 17);
      var z = 1.94, bx = sm ? 130 : mob ? 146 : D.clamp(W * 0.40, 180, 230), by = sy + 37, PX = function(p){ return [bx + p[0] * z, by + p[1] * z]; }, f = D.clamp(C / Math.max(M.cM, hi), 0, 1);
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
      var qM = Math.max(M.cM, M.c1) * V.value, q0 = X.step125(qM, 48), want = Math.min(PLACES.length, Math.round(C * V.value / q0)), L = st.X, act = L.filter(function(d){ return d.s < 2; }), gi = 0;
      function libre(){ var us = {}; L.forEach(function(d){ if (d.s < 2) us[d.p] = 1; }); for (var j = 0; j < PLACES.length; j++) if (!us[j]) return j; return 0; }
      if (Math.abs(h - st.hh) > tau.value * 0.75 + 0.01 || h < st.hh || st.dt === 0 || !st.play && !demo.on){ L.length = 0; for (i = 0; i < want; i++) L.push({p:i, s:1, u:1}); act = L.slice(); } st.hh = h;
      var um = 0.056; L.forEach(function(d){ if (d.s === 0) um = Math.min(um, d.u); }); for (i = act.length; i < want; i++){ um -= 0.056; L.push({p:libre(), s:0, u:um}); }
      if (act.length > want){ for (i = act.length; i > want; i--){ var cand = L.filter(function(d){ return d.s === 1; }), d0 = cand[Math.floor(X.hs(st.id++, 11) * cand.length)] || L.filter(function(d){ return d.s < 2; })[0]; if (d0){ var ue = 0.045; L.forEach(function(d){ if (d.s === 2) ue = Math.min(ue, d.u); }); d0.s = 2; d0.u = Math.min(0, ue - 0.045); } } }
      var sxE = bx - 26.5 * z - 7, syE = by + 60 * z, vit = Math.max(1, 1.9 / M.cy) * (demo.on && ch ? 1.35 : 1);
      st.X = L.filter(function(d){ d.u += st.dt * vit / (d.s === 0 ? 0.75 : 0.95); if (d.s === 0 && d.u >= 1) d.s = 1; return !(d.s === 2 && d.u >= 1); });
      st.X.forEach(function(d){ var g = PLACES[d.p], P = PX(g), wx = Math.sin(st.T * 1.2 + d.p * 2.1) * 1.8, wy = Math.cos(st.T + d.p * 1.7) * 1.8, a = 1, Q;
        if (d.s === 0){ if (d.u < 0) return; Q = [[sxE, syE], PX([-26, 60]), PX([-23.5, 46]), PX([-18, 36.5]), PX([-4, 36]), [P[0] + wx, P[1] + wy]]; Q = D.along(Q, Math.min(0.999, d.u)); }
        else if (d.s === 1) Q = [P[0] + wx, P[1] + wy];
        else { var r2 = g[0] < 0 ? -1 : 1; Q = D.along([[P[0] + wx, P[1] + wy], PX([r2 * 7.4, 62]), PX([r2 * 5.4, 77]), PX([0, 90]), PX([0, 104])], D.clamp(d.u, 0, 0.999)); a = d.u > 0.85 ? (1 - d.u) / 0.15 : 1; }
        ctx.save(); ctx.globalAlpha = D.clamp(a, 0, 1); X.ball(ctx, Q[0], Q[1], 3.5, "#2f6fc4"); ctx.restore(); });
      /* seringue : le piston avance pendant l'injection, se recharge entre deux doses */
      var sl = sxE - 24, pi = w >= tot ? 1 : inj < 1 ? inj : D.clamp((u - M.ij) / (M.cy - M.ij), 0, 1) < 0.35 ? 1 : 1 - D.ease(((u - M.ij) / (M.cy - M.ij) - 0.35) / 0.5), bl = Math.max(22, sl * 0.62), x1 = sxE - 12, x0 = x1 - bl, hS = n === 0 && ch ? 20 : 15;
      D.raw(ctx, function(){ var gl = dk ? "#8a97aa" : "#5b6e86"; ctx.strokeStyle = gl; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x1 + 4, syE); ctx.lineTo(sxE + 9, syE); ctx.stroke(); ctx.fillStyle = gl; ctx.fillRect(x1, syE - 2.5, 5, 5);
        var xp = D.lerp(x0 + 3, x1 - 4, pi); ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : "rgba(222,232,243,.8)"; D.rr(ctx, x0, syE - hS / 2, bl, hS, 3); ctx.fill(); ctx.fillStyle = dk ? "rgba(90,150,240,.75)" : "rgba(70,130,210,.7)"; ctx.fillRect(xp, syE - hS / 2 + 1.5, x1 - 1.5 - xp, hS - 3); ctx.fillStyle = "#4b5768"; ctx.fillRect(xp - 3.5, syE - hS / 2 + 1, 4, hS - 2);
        ctx.strokeStyle = dk ? "#9fb0c8" : "#7a8aa0"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(xp - 3, syE); ctx.lineTo(Math.max(17, xp - bl * 0.6), syE); ctx.stroke(); ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(Math.max(17, xp - bl * 0.6), syE - 6); ctx.lineTo(Math.max(17, xp - bl * 0.6), syE + 6); ctx.stroke();
        ctx.strokeStyle = gl; ctx.lineWidth = 1.5; D.rr(ctx, x0, syE - hS / 2, bl, hS, 3); ctx.stroke(); ctx.lineWidth = 1; for (i = 1; i < 5; i++){ ctx.beginPath(); ctx.moveTo(x0 + bl * i / 5, syE - hS / 2 + 1); ctx.lineTo(x0 + bl * i / 5, syE - hS / 2 + 5); ctx.stroke(); } });
      var lx = 24, lm = sxE - 18, dT = X.th(Math.round(n === 0 && ch ? Do.value * M.F : Do.value)) + " u", lt = "dose " + (n + 1); D.T(ctx, lt, lx, syE - 42, {s:X.fit2(ctx, lt, lm, mob ? 13 : 15), w:800, a:"left"}); D.T(ctx, dT, lx, syE - 23, {s:X.fit2(ctx, dT, lm, mob ? 13 : 15), w:800, c:BL, a:"left"});
      [["reins : t_{½}"], ["= " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h"]].forEach(function(q, j){ D.T(ctx, q[0], lx, syE + 34 + j * 18, {s:X.fit2(ctx, q[0], lm, mob ? 12 : 14), w:700, c:D.MUT, a:"left"}); });
      /* jauge de concentration : zones colorées, niveau bleu */
      var ymx = Math.max(hi * 1.18, M.cM * 1.12), gx = bx + 32 * z + (sm ? 12 : mob ? 20 : 34), gw = sm ? 16 : 24, gT = sy + 44, gB = sy + sh - 34, gY = function(v){ return gB - D.clamp(v / ymx, 0, 1) * (gB - gT); }, yh = gY(hi), yl = gY(lo), yc = gY(C);
      D.raw(ctx, function(){ D.rr(ctx, gx, gT, gw, gB - gT, 7); ctx.save(); ctx.clip(); ctx.fillStyle = dk ? "rgba(255,120,110,.30)" : "#f6cfca"; ctx.fillRect(gx, gT, gw, yh - gT); ctx.fillStyle = dk ? "rgba(79,208,160,.28)" : "#c9e8da"; ctx.fillRect(gx, yh, gw, yl - yh); ctx.fillStyle = dk ? "rgba(255,179,92,.22)" : "#f7e3c4"; ctx.fillRect(gx, yl, gw, gB - yl); ctx.fillStyle = D.lin(ctx, gx, 0, gx + gw, 0, [[0, "rgba(47,111,196,.95)"], [0.4, "rgba(110,165,235,.95)"], [1, "rgba(30,80,155,.95)"]]); ctx.fillRect(gx + gw * 0.22, yc, gw * 0.56, gB - yc + 2); ctx.restore(); D.rr(ctx, gx, gT, gw, gB - gT, 7); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); });
      D.line(ctx, [[gx - 5, yc], [gx + gw + 5, yc]], BL, 2.6);
      var tx = gx + gw + (sm ? 8 : 12), fz = sm ? 12 : mob ? 13 : 15, mw = W - 18 - tx, a1 = Math.max(gT + 7, Math.min((gT + yh) / 2, yh - 9)), a3 = Math.min(gB - 6, Math.max((yl + gB) / 2, yl + 9)), a2 = (yh + yl) / 2; if (a2 - a1 < 17) a2 = a1 + 17; if (a3 - a2 < 17) a3 = a2 + 17; a3 = Math.min(gB - 6, a3); a2 = Math.min(a2, a3 - 17); a1 = Math.min(a1, a2 - 17);
      [["toxique", a1, RE, 2], ["efficace", a2, GR, 1], [mw < 74 ? "faible" : "trop faible", a3, AM, 0]].forEach(function(q){ var on = et === q[3] && (n || inj > 0.6); D.T(ctx, q[0], tx, q[1], {s:X.fit2(ctx, q[0], mw, fz), w:on ? 800 : 600, c:on ? q[2] : D.MUT, a:"left"}); });
      D.T(ctx, "● = " + X.th(q0) + " u de X", Math.min(gx - 4, W - 24 - D.tw(ctx, "● = " + X.th(q0) + " u de X", mob ? 12 : 13, 700)), gB + 13, {s:mob ? 12 : 13, w:700, c:BL, a:"left"});
      /* ---- courbe C(t) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var tm = M.nd * tau.value, dx = tau.value * ([1, 2, 3, 4, 5, 6, 8, 10, 12, 15, 20].filter(function(v){ return M.nd / v <= (mob ? 6.01 : 8.01); })[0] || 20), xt = []; for (i = 0; i <= tm + 1e-9; i += dx) xt.push([i, String(i)]);
      var a = X.plot(ctx, {L:50, R:W - 26, T:gy + 34, B:gy + gh - 84, x0:0, x1:tm, y0:0, y1:ymx, xt:xt, yt:X.ticks(0, ymx, 4), yl:"C (u/L)", ylx:22, xl:"t (h)"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(79,208,160,.15)" : "rgba(15,122,92,.10)"; ctx.fillRect(a.L, a.Y(hi), a.R - a.L, a.Y(lo) - a.Y(hi)); ctx.fillStyle = dk ? "rgba(255,120,110,.10)" : "rgba(200,55,45,.06)"; ctx.fillRect(a.L, a.T, a.R - a.L, a.Y(hi) - a.T); });
      D.line(ctx, [[a.L, a.Y(lo)], [a.R, a.Y(lo)]], GR, 1.6, [6, 5]); D.line(ctx, [[a.L, a.Y(hi)], [a.R, a.Y(hi)]], RE, 1.6, [6, 5]);
      function dents(hx, chg, end){ var P = [[a.X(0), a.Y(0)]], j, q; for (j = 0; j < M.nd; j++){ var t0 = j * tau.value; if (t0 > hx + 1e-9) break; P.push([a.X(t0), a.Y(av(M, j, chg))]); if (t0 >= hx - 1e-9 && end != null){ P.push([a.X(t0), a.Y(end)]); break; } for (q = 0; q <= 14; q++){ var t = t0 + tau.value * q / 14; if (t > hx) t = hx; P.push([a.X(t), a.Y((av(M, j, chg) + (j === 0 && chg ? M.c0 * M.F : M.c0)) * Math.pow(2, -(t - t0) / th.value))]); if (t >= hx) break; } } return P; }
      X.clipFn(ctx, a, function(){ if (ch) D.line(ctx, dents(tm, false), "#7f8b9a", 1.7, [4, 4]); D.line(ctx, dents(h, ch, inj < 1 && w < tot ? C : null), BL, 3); });
      for (i = 0; i < M.nd; i++) if (i <= n) (function(xx){ ctx.fillStyle = BL; ctx.beginPath(); ctx.moveTo(xx, a.B - 1); ctx.lineTo(xx - 4.5, a.B + 6); ctx.lineTo(xx + 4.5, a.B + 6); ctx.closePath(); if (M.nd <= 14) ctx.fill(); })(a.X(i * tau.value));
      /* noms des seuils : là où la courbe complète passe le moins */
      var FP = dents(tm, ch, null), oc = []; function seuil(t, yl2, col, ds){ var tw = D.tw(ctx, t, 12.5, 800), best = 1e9, bq = null; ds.forEach(function(d){ [a.R - 3 - tw, a.L + (a.R - a.L) * 0.62 - tw / 2, (a.L + a.R) / 2 - tw / 2, a.L + (a.R - a.L) * 0.3 - tw / 2, a.L + 6].forEach(function(x, j){ var y = yl2 + d, n = j * 0.4 + (d === ds[0] ? 0 : 0.5), e; if (y < a.T + 5 || y > a.B - 6) n += 300; oc.forEach(function(o){ if (Math.abs(o[1] - y) < 14 && x < o[2] && x + tw > o[0]) n += 500; }); if (Math.abs(y - (yl2 === a.Y(hi) ? a.Y(lo) : a.Y(hi))) < 8) n += 60; for (e = 1; e < FP.length; e++) for (var g = 0; g < 1; g += 0.25){ var fx = D.lerp(FP[e - 1][0], FP[e][0], g), fy = D.lerp(FP[e - 1][1], FP[e][1], g); if (fx > x - 3 && fx < x + tw + 3 && Math.abs(fy - y) < 9) n++; } if (n < best){ best = n; bq = [x, y]; } }); }); oc.push([bq[0], bq[1], bq[0] + tw]); D.T(ctx, t, bq[0], bq[1], {s:12.5, w:800, c:col, a:"left", halo:X.halo(ctx)}); }
      seuil("seuil toxique", a.Y(hi), RE, [-9, 10]); seuil("seuil d’efficacité", a.Y(lo), GR, [10, -9]);
      X.dot(ctx, a.X(h), a.Y(Math.min(C, ymx)), SC[et], 6);
      D.T(ctx, sm ? "X : imaginaire" : "X : médicament et valeurs imaginaires", W - 24, gy + 17, {s:12, w:600, c:D.MUT, a:"right"});
      /* calculs */
      var ne = X.fit(function(q){ return u1(X.rd(M.c0, 3) / (1 - X.rd(M.e, q))) === u1(M.cM) && u1(X.rd(M.cM, 3) * X.rd(M.e, q)) === u1(M.cm); }, 2, 6), es = M.e < 0.0005 ? "0" : X.fx(X.rd(M.e, ne), Math.max(2, ne - 1 - X.ex(M.e))), c0s = u1(M.c0).replace(/,0$/, ""), LL = [null, null];
      if (demo.on ? st.cal : fin){ LL = [[["C_{max} = " + (mob ? "" : "(D/V) ÷ (1 − 2^{−τ/t½}) = ") + X.sg(M.c0, 3) + " ÷ (1 − " + es + ") = "], [u1(M.cM) + " u/L", zc(M.cM)]], [["C_{min} = C_{max} × " + (mob ? "" : "2^{−τ/t½} = " + u1(M.cM) + " × ") + es + (M.cm < 0.05 ? " " : " = ")], [u1(M.cm) + " u/L", zc(M.cm)]]]; }
      else LL = [[["Chaque dose ajoute D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]], [["puis C est divisée par 2 toutes les " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h", D.MUT]]];
      X.lines(ctx, LL, 24, gy + gh - 37, 23, W - 48, mob ? 14 : 15.5);
      /* ---- lectures ---- */
      ro.set(0, u1(M.cM) + " u/L"); ro.set(1, u1(M.cm) + " u/L"); ro.set(2, "× " + X.sg(M.F, 3)); ro.set(3, "≈ " + X.fx(4 * th.value, 0) + " à " + X.fx(5 * th.value, 0) + " h");
      var m = M.cM > hi && M.cm < lo ? "Fenêtre trop étroite pour ce réglage : C<sub>max</sub> dépasse le seuil toxique ET C<sub>min</sub> passe sous le seuil d’efficacité. Il faut fractionner : τ plus court et D plus petite." : M.cM > hi ? "À l’équilibre, C<sub>max</sub> dépasse le seuil de toxicité : D plus petite ou τ plus long." : M.cm < lo ? "À l’équilibre, C<sub>min</sub> passe sous le seuil d’efficacité : D plus grande ou τ plus court." : "À l’équilibre, C reste dans la fenêtre thérapeutique" + (ch ? ", et la dose de charge y mène dès la première injection." : " ; une dose de charge permettrait d’y entrer dès la première injection.");
      nt.set(m + " <b>Médicament X et valeurs imaginaires (u = unité arbitraire) : ceci est un exercice de cinétique, pas un conseil médical.</b>", okw ? "ok" : "warn");
    }
    k.draw(render); if (demo.on) st.w = 0;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ st.t += dt; if (st.t > 26.5) st.t = 0; var t = st.t, b = t >= 15.6; if (st.cfg !== (b ? 1 : 0)){ st.cfg = b ? 1 : 0; Do.set(500); V.set(40); th.set(6); tau.set(8); mi.set(8); ma.set(25); load.set(b); st.w = 0; } st.play = true; st.w = Math.max(0, (b ? t - 16.4 : t - 0.3)) * (b ? 1.35 : 1); st.cal = st.w >= mod().nd * mod().cy; }
      else if (st.play){ var M = mod(); st.w = Math.min(M.nd * M.cy, st.w + dt); if (st.w >= M.nd * M.cy && st.X.every(function(d){ return d.s === 1; })) st.play = false; }
      render(); st.dt = 0.016; }).play();
  }
});
