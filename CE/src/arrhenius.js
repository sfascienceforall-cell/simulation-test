/* ---------- 3. Arrhenius : deux bains, deux vitesses, une droite ---------- */
SFA.sim({
  id:"uc-c07-arrhenius-lineaire", ch:"c07", tag:"Énergie d’activation",
  titre:"Arrhenius : la droite ln k contre 1/T",
  resume:"La même réaction dans un bain tiède et dans un bain chaud : mesure k deux fois et lis Eₐ sur la pente.",
  but:"La même solution, incolore, devient violette dans deux bains de températures différentes. Le temps de demi-réaction donne k (ordre 1 : k = ln 2/t<sub>½</sub>), chaque k donne un point, et la pente de la droite ln k contre 1/T donne E<sub>a</sub>. Glisse les points T₁ et T₂ sur la droite, change E<sub>a</sub>, puis ajoute un catalyseur : la pente devient moins raide.",
  aRetenir:"k = A·e<sup>−E<sub>a</sub>/RT</sup> ; ln k = ln A − (E<sub>a</sub>/R)(1/T) : pente = −E<sub>a</sub>/R ; ln(k₂/k₁) = (E<sub>a</sub>/R)(1/T₁ − 1/T₂). Une grande E<sub>a</sub> rend la vitesse très sensible à T. Un catalyseur abaisse E<sub>a</sub>.",
  piege:"E<sub>a</sub> en kJ/mol mais R en J/(mol·K) : convertir. T en kelvins. « Ça double tous les 10 K » n’est qu’une règle empirique (valable pour E<sub>a</sub> ≈ 50 kJ/mol vers 300 K).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var ea = k.slider("Énergie d’activation E<sub>a</sub>", 40, 200, 5, 60, "kJ/mol", man);
    var la = k.slider("log₁₀ A (A en s<sup>−1</sup>)", 5, 16, 0.5, 10, "", man);
    var t1 = k.slider("Température T₁", 275, 365, 1, 298, "K", man);
    var t2 = k.slider("Température T₂", 275, 365, 1, 323, "K", man);
    var cat = k.toggle("Catalyseur dissous (E<sub>a</sub> − 15 kJ/mol)", false, function(){ demo.stop(); st.r = 0; st.avant = false; st.F = true; });
    k.button("Relancer la réaction", function(){ demo.stop(); st.r = 0; st.avant = false; st.F = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.F = true; });
    var ro = k.readouts(["k(T₁)", "k(T₂)", "k₂/k₁", "k : × par +10 K à T₁"]);
    var nt = k.note("", "");
    /* RH : instant où le bain le plus froid est à moitié transformé ; puis rapport, droite, pente, Ea */
    var RH = 2.65, RL = 1.3, CAT = 15, st = {M:{}, F:true, t:0, r:0, T:0, drag:null, avant:false}, G = {}, tick = X.clock();
    function man(){ demo.stop(); st.r = 99; st.avant = false; st.F = true; }
    function E(b){ return ea.value - (b ? CAT : 0); }
    function lnk(T, b){ return la.value * LN10 - E(b) * 1000 / (R * T); }
    c.pointer(function(type, p){
      var d1 = G.p1 ? Math.hypot(p.x - G.p1[0], p.y - G.p1[1]) : 99, d2 = G.p2 ? Math.hypot(p.x - G.p2[0], p.y - G.p2[1]) : 99, h = d1 < 26 && d1 <= d2 ? t1 : d2 < 26 ? t2 : null;
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : "default"; return; }
      if (type === "down" && h){ man(); st.drag = h; }
      if (st.drag && type === "drag"){ st.drag.set(Math.round(D.clamp(1000 / D.clamp(G.ax.ix(p.x), 2.6, 3.8), 275, 365))); render(); }
      if (type === "up" && st.drag){ st.drag = null; st.r = 0; st.F = true; }
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), r = st.r, b = cat.value, TT = [t1.value, t2.value], same = TT[0] === TT[1], hot = TT[1] >= TT[0] ? 1 : 0, cold = 1 - hot, i;
      var KK = TT.map(function(T){ return Math.exp(lnk(T, b)); }), K0 = TT.map(function(T){ return Math.exp(lnk(T, false)); }), th = KK.map(function(v){ return Math.LN2 / v; }), thr = Math.LN2 / K0[cold], RT = 7.2, ts = Math.min(r, RT) / RH * thr;   /* temps filmé : calé sur le bain le plus froid sans catalyseur */
      var ms = th.map(function(v){ return ts >= v * (1 - 1e-9); }), both = ms[0] && ms[1], rat = both && r >= (b ? 0.6 : RH + 0.45), rl = b ? 3.2 : RH + RL, L1 = D.ease(X.u(r, rl, rl + 0.8)), pe = r >= rl + 1.5, fin = r >= rl + 3.5, rk = KK[hot] / KK[cold];
      var CT = [cold, hot], cc = dk ? "#7fb2ff" : "#1a5fa8", ch = dk ? "#ff8a7e" : "#c8372d", COL = [same || cold === 0 ? cc : ch, same ? cc : cold === 1 ? cc : ch], CL = b ? (dk ? "#4fd0a0" : "#0f7a5c") : D.INK, cp = dk ? "#cf9cf0" : "#7b3fa8";
      c.clear(); D.bg(ctx, W, H, 24);
      function facteur(v){ return v < 1.095 ? X.sg(v, 3) : v < 9.95 ? X.sg(v, 2) : v < 995000 ? X.th(+v.toPrecision(2)) : X.sci(v, 2); }
      function divi(u, v){ for (var p = 3; p < 7; p++) for (var q = 3; q <= p; q++) if (facteur(X.rd(u, p) / X.rd(v, q)) === facteur(u / v)) return [X.sg(u, p), X.sg(v, q)]; return [X.sg(u, 6), X.sg(v, 6)]; }
      /* ---- bandeau ---- */
      var big, small, chip = null, gain = KK[0] / K0[0], dc = [cold, hot].map(function(z){ return Math.round(TT[z] - 273.15); }), vite = th[0] < 0.1 && th[1] < 0.1;
      if (same){ big = [["T₁ = T₂ : même k"]]; small = ["change une température pour obtenir une pente", "change T₁ ou T₂ pour obtenir une pente"]; }
      else if (b && rat && !fin){ big = [["k × " + facteur(gain), CL]]; small = ["à " + TT[0] + " K, avec le catalyseur : même solution, même bain", "à " + TT[0] + " K, avec le catalyseur"]; }
      else if (fin){ big = [["E_{a} = " + X.fx(E(b), 0) + " kJ/mol", CL]]; small = b ? ["avec le catalyseur, au lieu de " + X.fx(E(false), 0) + " kJ/mol : pente moins raide", "au lieu de " + X.fx(E(false), 0) + " kJ/mol : pente moins raide", "au lieu de " + X.fx(E(false), 0) + " : pente moins raide"] : ["lue sur la pente de la droite ln k contre 1/T", "lue sur la pente de ln k contre 1/T"]; chip = b ? {t:["− " + CAT + " kJ/mol", "− " + CAT], c:CL} : {t:"k × " + facteur(rk), c:ch}; }
      else if (rat){ big = [["k × " + facteur(rk), ch]]; small = ["de " + dc[0] + " à " + dc[1] + " °C (" + TT[cold] + " à " + TT[hot] + " K) : " + facteur(rk) + " fois plus vite", "de " + dc[0] + " à " + dc[1] + " °C : " + facteur(rk) + " fois plus vite", "de " + dc[0] + " à " + dc[1] + " °C"]; }
      else if (st.avant || b){ big = [["+ catalyseur"]]; small = ["dissous dans les mêmes solutions, mêmes bains", "mêmes solutions, mêmes bains"]; }
      else { big = [[Math.round(TT[cold] - 273.15) + " °C ou " + Math.round(TT[hot] - 273.15) + " °C ?"]]; small = ["la même réaction : combien de fois plus vite à chaud ?", "combien de fois plus vite à chaud ?"]; }
      var sy = X.head(ctx, W, big, small, chip);
      /* ---- scène : deux bains ---- */
      var sh = 254; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = same ? ["Deux bains à la même température"] : st.avant ? ["Et avec un catalyseur ?"] : b ? (r < rl ? (vite ? ["Trop rapide pour un chronomètre", "Trop rapide à chronométrer"] : ["Avec un catalyseur, tout va plus vite", "Avec catalyseur : plus vite"]) : ["E_{a} plus petite : pente moins raide", "Pente moins raide"]) : r < 0.75 || !ms[hot] ? ["La même solution dans deux bains"] : !both ? ["À chaud, la moitié a déjà réagi"] : r < rl ? ["Chaque k donne un point"] : r < rl + 1.5 ? ["À d’autres températures, tout s’aligne", "D’autres températures : aligné"] : ["La pente donne E_{a}"];
      X.msg(ctx, st.M, msg, W, sy + 21, D.INK, st.T, st.F); st.F = false;
      var gap = mob ? 60 : 84, tw = Math.min(200, (W - 20 - 28 - gap) / 2), ty = sy + 64, tH = 100, ph = 34, xs = [W / 2 - gap / 2 - tw, W / 2 + gap / 2];
      [0, 1].forEach(function(z){ var T = TT[z], f = st.avant ? 0 : 1 - Math.exp(-KK[z] * ts), x = xs[z], g = Math.pow(f, 0.85), col = D.rgba("rgb(" + [0, 1, 2].map(function(v){ return Math.round(D.lerp((dk ? [120, 150, 190] : [236, 243, 250])[v], [128, 52, 170][v], g)); }).join(",") + ")", dk ? 0.35 + 0.6 * g : 0.95);
        bain(ctx, x, ty, tw, tH, ph, T, st.T, function(){ erlen(ctx, x + tw / 2, ty + tH - 6, Math.min(tw * 0.64, 104), tH + 14, col, 0.52, st.T, function(){ /* catalyseur dissous : trois gouttes, puis une étiquette sur la solution */
          var cx = x + tw / 2; if (st.avant) for (i = 0; i < 3; i++){ var fa = D.clamp(st.chute * 2 - i * 0.45, 0, 1); if (fa <= 0 || fa >= 1) continue; var gy1 = ty + tH - 6 - (tH + 14) * 0.52, yy = D.lerp(ty - 16, gy1, fa * fa); ctx.fillStyle = "#1f9a72"; ctx.beginPath(); ctx.moveTo(cx, yy - 7); ctx.quadraticCurveTo(cx + 4.4, yy, cx, yy + 4); ctx.quadraticCurveTo(cx - 4.4, yy, cx, yy - 7); ctx.fill(); } }); });
        if (b || (st.avant && st.chute > 0.35)) D.tag(ctx, "+ cat.", x + tw / 2, ty + tH - 28, {s:sm ? 11 : mob ? 12 : 13, c:dk ? "#4fd0a0" : "#0f7a5c", stroke:dk ? "#4fd0a0" : "#0f7a5c"});
        /* lectures sous la plaque */
        var n = X.fit(function(q){ return X.rd(Math.LN2 / X.rd(th[z], q), 3) === X.rd(KK[z], 3); }, 3, 5), ly = ty + tH + ph + 19, sx = z ? "₂" : "₁", tw2 = tw + (mob ? 24 : 18), l1 = ms[z] && !st.avant ? "t_{½} = " + X.sg(th[z], n) + " s" : (st.avant || (b && r < 0.2) ? "t_{½} = ?" : "t_{½} : pas encore"), l2 = mob ? "k" + sx + " = " + X.sg(KK[z], 3) + " s⁻¹" : "k" + sx + " = ln 2 ÷ t_{½} = " + X.sg(KK[z], 3) + " s⁻¹";
        D.T(ctx, l1, x + tw / 2, ly, {s:X.fit2(ctx, l1, tw2, mob ? 13 : 14.5), w:ms[z] && !st.avant ? 800 : 700, c:ms[z] && !st.avant ? D.INK : D.MUT}); if (ms[z] && !st.avant) D.T(ctx, l2, x + tw / 2, ly + 20, {s:X.fit2(ctx, l2, tw2, mob ? 13.5 : 14.5), w:800, c:COL[z]}); });
      X.chrono(ctx, W / 2, ty + 34, mob ? 22 : 30, Math.min(1, r / RT)); var tm = RT / RH * thr, te = tm >= 1 && tm < 999 ? 0 : X.ex(tm), tt = (st.avant ? "0,0" : te ? X.fx(ts / Math.pow(10, te), 1) : X.fx(ts, tm < 99.5 ? 1 : 0)) + (te ? "·10" + X.sup(te) : "") + " s";   /* même écriture du début à la fin du film */
      D.T(ctx, tt, W / 2, ty + (mob ? 72 : 84), {s:X.fit2(ctx, tt, gap - 6, mob ? 14 : 17), w:800});
      /* ---- graphe ln k = f(1/T) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var ext = [lnk(275, false), lnk(365, false)]; if (b || st.avant) ext.push(lnk(275, true), lnk(365, true)); var lo = Math.min.apply(null, ext), hi = Math.max.apply(null, ext), sp = X.step125(hi - lo, 4); lo = Math.floor(lo / sp) * sp; hi = Math.ceil(hi / sp) * sp;
      var pr = W - (sm ? 112 : mob ? 124 : 166), a = X.plot(ctx, {L:50, R:pr, T:gy + 34, B:gy + gh - 84, x0:2.7, x1:3.7, y0:lo, y1:hi, xt:(mob ? [2.8, 3.0, 3.2, 3.4, 3.6] : [2.8, 3.0, 3.2, 3.4, 3.6]).map(function(v){ return [v, X.fx(v, 1)]; }), yt:X.ticks(lo, hi, 5), yl:"ln k", ylx:22, xl:"1\u202f000/T (K⁻¹)"}); G.ax = a; if (!demo.on && !same && G.p1 && G.p2) D.T(ctx, X.pick(ctx, ["↔ glisse T₁ ou T₂ sur la droite", "↔ glisse T₁ ou T₂"], 12.5, 700, W - 90), W - 24, gy + 17, {s:12.5, w:700, c:D.MUT, a:"right"});
      var F = function(q){ return function(v){ return lnk(1000 / v, q); }; }, px = TT.map(function(T){ return a.X(1000 / T); }), py = TT.map(function(T, z){ return a.Y(lnk(T, b)); });
      X.clipFn(ctx, a, function(){
        if (b) D.line(ctx, X.pts(a, F(false), 2.7, 3.7, 1), "#7a8695", 2, [6, 5]);
        if (!same && L1 > 0){ var xa = 1000 / TT[cold], xb = 1000 / TT[hot]; D.line(ctx, X.pts(a, F(b), D.lerp(xa, 3.7, L1), D.lerp(xa, 2.7, L1), 1), CL, 3); if (pe && Math.abs(px[0] - px[1]) > 6) D.line(ctx, [[px[cold], py[cold]], [px[hot], py[cold]], [px[hot], py[hot]]], D.MUT, 1.6, [4, 4]); } });
      if (b && r > 0.2) D.T(ctx, "sans catalyseur", a.X(2.74), Math.min(a.B - 9, a.Y(lnk(1000 / a.ix(a.X(2.74) + D.tw(ctx, "sans catalyseur", 12.5, 800)), false)) + 11), {s:12.5, w:800, c:D.MUT, halo:X.halo(ctx), a:"left"});
      /* autres températures : les points tombent sur la même droite */
      if (L1 > 0 && !same) [280, 289, 310, 337, 350, 360].forEach(function(T){ if (Math.abs(T - TT[0]) < 5 || Math.abs(T - TT[1]) < 5) return; var v = 1000 / T, x0 = 1000 / TT[cold]; if (v > x0 ? v > D.lerp(x0, 3.7, L1) : v < D.lerp(x0, 2.7, L1)) return; X.ball(ctx, a.X(v), a.Y(lnk(T, b)), 3.8, b ? "#2f9e78" : "#5b6e86"); });
      [cold, hot].forEach(function(z){ if (!ms[z] || st.avant) return; X.dot(ctx, px[z], py[z], COL[z], 6.5); }); G.p1 = ms[0] && !st.avant ? [px[0], py[0]] : null; G.p2 = ms[1] && !st.avant ? [px[1], py[1]] : null;
      [cold, hot].forEach(function(z, o){ if (!ms[z] || st.avant) return; if (same && o) return; var t = same ? "T₁ = T₂" : (z ? "T₂" : "T₁"); var bas = !same && z === cold && (Math.abs(px[0] - px[1]) < 30 || px[z] + 32 > a.R); D.T(ctx, t, px[z] + (bas ? -8 : 10), bas ? Math.min(a.B - 8, py[z] + 15) : py[z] - 13, {s:14, w:800, c:COL[z], a:bas ? "right" : "left", halo:X.halo(ctx), hw:4.5}); });
      /* à droite : rapport des k, puis profil d'énergie */
      var rx = pr + (mob ? 12 : 22), rw = W - 22 - rx, tx = rx + rw / 2;
      if (!rat && !same && !st.avant) D.T(ctx, "k" + (hot ? "₂ ÷ k₁" : "₁ ÷ k₂") + " = ?", rx, a.T + 14, {s:mob ? 14 : 16, w:800, a:"left", c:D.MUT});
      if (rat && !fin && !same){ var dv = b ? divi(KK[0], K0[0]) : divi(KK[hot], KK[cold]), Lr = b ? ["avec ÷ sans", "à " + TT[0] + " K :", dv[0], "÷ " + dv[1], "= " + facteur(gain)] : ["k" + (hot ? "₂ ÷ k₁" : "₁ ÷ k₂"), "= " + dv[0], "÷ " + dv[1], "= " + facteur(rk)]; Lr.forEach(function(q, j){ D.T(ctx, q, rx, a.T + (b ? 8 : 14) + j * (b ? 24 : 25), {s:X.fit2(ctx, q, rw, mob ? 14 : 16), w:800, a:"left", c:j === Lr.length - 1 ? (b ? CL : ch) : b && j < 2 ? D.MUT : D.INK}); }); }
      if (fin && !same){ var top = ea.value <= 80 ? 80 : ea.value <= 130 ? 130 : 200, by = a.B - 22, hm = by - a.T - 16, al = X.u(r, rl + 3.5, rl + 4.1), hgt = function(e){ return hm * e / top; };
        function hill(e){ var P = []; for (i = 0; i <= 44; i++){ var u = i / 44, base = u < 0.5 ? 0 : -14 * D.ease((u - 0.5) * 2); P.push([rx + u * rw, by - base - 0 - (hgt(e) - (u < 0.5 ? 0 : 0)) * Math.exp(-Math.pow((u - 0.5) / 0.18, 2)) * 1]); } return P; }
        ctx.save(); ctx.globalAlpha = al; if (b) D.line(ctx, hill(E(false)), "#7a8695", 2, [6, 5]); D.line(ctx, hill(E(b)), CL, 3); D.line(ctx, [[rx, by], [tx + 4, by]], D.MUT, 1.2, [4, 4]); D.arrow(ctx, tx, by, tx, by - hgt(E(b)) + 1, CL, 2, 7); if (hgt(E(b)) > 26) D.arrow(ctx, tx, by - hgt(E(b)) + 6, tx, by - 1, CL, 2, 7);
        if (b){ D.T(ctx, X.fx(E(false), 0), tx, by - hgt(E(false)) - 11, {s:mob ? 13 : 14.5, w:800, c:D.MUT, halo:X.halo(ctx)}); D.T(ctx, X.fx(E(b), 0), tx - rw * 0.135 - 5, by - hgt(E(b)) + 3, {s:mob ? 13 : 14.5, w:800, c:CL, a:"right", halo:X.halo(ctx), hw:4}); } else D.T(ctx, "E_{a} = " + X.fx(E(b), 0), tx, by - hgt(E(b)) - 11, {s:mob ? 13 : 14.5, w:800, c:CL, halo:X.halo(ctx)}); D.T(ctx, "réactifs", rx - 2, by + 13, {s:12, w:700, c:D.MUT, a:"left"}); D.T(ctx, "produits", rx + rw, by + 27, {s:12, w:700, c:D.MUT, a:"right"}); ctx.restore(); }
      /* pente, puis Ea : les nombres écrits redonnent le résultat écrit */
      var sl = -E(b) * 1000 / R, dL = lnk(TT[hot], b) - lnk(TT[cold], b), dT = 1 / TT[hot] - 1 / TT[cold], n = X.fit(function(q){ var v = Math.abs(X.rd(sl, q)) * R; return Math.round(v / 1000) === E(b) && X.sci(v, 3) === X.sci(E(b) * 1000, 3); }, 3, 6), nl = X.fit(function(q){ return !same && X.rd(X.rd(dL, q) / X.rd(dT, q), n) === X.rd(sl, n); }, 3, 7), mw = W - 48, fs = mob ? 14 : 15.5, LL = [null, null];
      if (same) LL[0] = {a:[[["Deux points confondus : il faut deux températures", D.MUT]], [["il faut deux températures différentes", D.MUT]]]};
      else { var pq = X.sg(dL, nl) + " ÷ (" + X.sci(dT, nl) + ") = ", pf = [X.sci(sl, n) + " K", CL], ej = X.sci(-sl, n) + " × 8,314 = "; if (pe) LL[0] = {a:[[["pente = Δ(ln k) ÷ Δ(1/T) = " + pq], pf], [["pente = " + pq], pf], [[pq], pf]]}; if (fin) LL[1] = {a:[[["E_{a} = " + ej + X.sci(E(b) * 1000, 3) + " J/mol = "], [E(b) + " kJ/mol", CL]], [["E_{a} = " + ej], [X.sci(E(b) * 1000, 3) + " J/mol", CL]]]}; if (!pe) LL[0] = {a:[[["ln k = ln A − (E_{a}/R) × 1/T : pente = −E_{a}/R", D.MUT]], [["pente = −E_{a}/R", D.MUT]]]}; }
      X.lines(ctx, LL, 24, gy + gh - 36, 22, mw, fs);
      /* ---- lectures ---- */
      function rs(v){ return X.htm(X.sg(v, 3)) + " s<sup>−1</sup>"; }
      ro.set(0, ms[0] && !st.avant ? rs(KK[0]) : "—"); ro.set(1, ms[1] && !st.avant ? rs(KK[1]) : "—"); ro.set(2, rat ? "× " + X.htm(same ? "1" : hot ? facteur(rk) : X.sg(1 / rk, 2)) : "—"); ro.set(3, rat ? "× " + X.htm(X.sg(Math.exp(lnk(TT[0] + 10, b) - lnk(TT[0], b)), 3)) : "—");
      var age = th[cold] > 4e17 ? " À " + TT[cold] + " K, t<sub>½</sub> dépasse l’âge de l’Univers : la réaction ne se voit pas." : th[cold] > 3.2e7 ? " À " + TT[cold] + " K, il faudrait plus d’un an pour voir la moitié réagir." : "";
      nt.set((b ? "Catalyseur dissous : E<sub>a</sub> baisse de " + CAT + " kJ/mol, A est supposé inchangé (en gris : sans catalyseur)." : "Réaction d’ordre 1 imaginaire, k = A·e<sup>−E<sub>a</sub>/RT</sup> avec R = 8,314 J/(mol·K).") + " Le chronomètre indique le temps réel de la réaction ; le film est réglé sur le bain le plus froid." + age, age ? "warn" : "");
    }
    k.draw(render);
    var T0 = 0.35, TC = 11.4;
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ st.t += dt; if (st.t > 23.6){ st.t = 0; st.F = true; } var t = st.t; ea.set(60); la.set(10); t1.set(298); t2.set(323); if (t < TC){ cat.set(false); st.avant = false; st.r = Math.max(0, t - T0); } else { st.avant = t < TC + 1.5; st.chute = X.u(t, TC + 0.3, TC + 1.4); cat.set(!st.avant); st.r = Math.max(0, t - TC - 1.5); } }
      else if (!st.drag) st.r += dt;
      render(); }).play();
  }
});
