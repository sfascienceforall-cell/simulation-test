/* ---------- 5. Complexation : l'ammoniac dissout un halogénure d'argent ---------- */
var HAL = {AgCl:{Ks:1.8e-10, M:143.32, n:"AgCl", x:"Cl⁻", k:"Cl", d:"d'AgCl", sol:"#eceff3", nom:"blanc", ct:"#1a5fa8"}, AgBr:{Ks:5.0e-13, M:187.77, n:"AgBr", x:"Br⁻", k:"Br", d:"d'AgBr", sol:"#ebe1b2", nom:"jaune pâle", ct:"#c26a0c"}, AgI:{Ks:8.5e-17, M:234.77, n:"AgI", x:"I⁻", k:"I", d:"d'AgI", sol:"#ead45c", nom:"jaune", ct:"#6236c4"}};
var KFAG = 1.7e7, CSOL = 0.100, VBEC = 0.100;   /* 10 mmol de solide dans 100 mL */
/* solution saturée : s = [Ag⁺] + [Ag(NH₃)₂⁺] = [X⁻], avec NH₃ libre = C − 2·[complexe] */
function solAg(Ks, C){ var a = Math.sqrt(Ks), b = a + C / 2 + 1e-12, i, s, ag, cx, nh; if (C <= 0) return {s:a, ag:a, cx:0, nh:0};
  for (i = 0; i < 200; i++){ s = (a + b) / 2; ag = Ks / s; cx = s - ag; nh = Math.max(0, C - 2 * cx); if (KFAG * ag * nh * nh > cx) a = s; else b = s; }
  s = (a + b) / 2; ag = Ks / s; return {s:s, ag:ag, cx:s - ag, nh:C - 2 * (s - ag)}; }
/* tout est dissous : argent total = CSOL */
function dissAg(C){ var a = 0, b = CSOL, i, ag, nh; for (i = 0; i < 200; i++){ ag = (a + b) / 2; nh = C - 2 * (CSOL - ag); if (nh < 0 || ag + KFAG * ag * nh * nh < CSOL) a = ag; else b = ag; } return {ag:ag, cx:CSOL - ag, nh:nh}; }
SFA.sim({
  id:"uc-c06-complexation", ch:"c06", tag:"Complexation",
  titre:"AgCl, AgBr, AgI dans l’ammoniac",
  resume:"Un ligand dissout un halogénure d’argent : constante de formation et solubilité.",
  but:"Verse de l’ammoniac (maintiens la burette, ou glisse le point du graphe) sur 10 mmol de solide : deux molécules de NH₃ captent chaque ion Ag⁺ et le précipité se dissout. Pourquoi AgCl se dissout-il facilement, mais pas AgI ?",
  aRetenir:"AgX(s) + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺ + X⁻ a pour constante K = K<sub>s</sub>·K<sub>f</sub>. Plus K<sub>s</sub> est petit, plus il faut de ligand (ou un ligand plus fort).",
  piege:"La solubilité totale est [Ag⁺] + [Ag(NH₃)₂⁺], pas seulement [Ag⁺]. L’ammoniac libre est inférieur à la concentration introduite : 2 NH₃ sont pris par complexe.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var sel = k.seg("Halogénure d’argent", [["AgCl", "AgCl"], ["AgBr", "AgBr"], ["AgI", "AgI"]], "AgCl", stop);
    var C = k.slider("c(NH₃) introduite", 0, 6, 0.05, 1, "mol/L", stop);
    var demo = D.demo(k, function(){ st.t = 0; });
    var ro = k.readouts(["Solubilité s", "Rapport à l’eau pure", "[Ag⁺] libre", "[Ag(NH₃)₂⁺]", "Solide restant"]);
    var nt = k.note("", "");
    var st = {t:0, T:0, drag:null, pour:0, f:0, hint:true}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); }
    c.pointer(function(type, p){
      var onB = X.inBox(G.bur, p, 12), onG = X.inBox(G.plot, p, 10);
      if (type === "move"){ c.cv.style.cursor = onB ? "pointer" : onG ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (onB){ stop(); st.drag = "b"; st.hint = false; } else if (onG){ stop(); st.drag = "g"; st.hint = false; } }
      if (st.drag === "g" && type !== "up"){ C.set(Math.round(D.clamp(G.ax.ix(p.x), 0, 6) * 20) / 20); render(); }
      if (type === "up") st.drag = null;
    });
    /* démo : question, on verse NH₃ sur AgCl (tout se dissout), puis AgI résiste */
    var TD = 25.5, T2 = 13;
    function drive(t){ var a = t < T2, h = a ? "AgCl" : "AgI", v = a ? 2.4 * X.u(t, 2.4, 9.2) : 6 * X.u(t, 15.2, 20.2); if (sel.value !== h) sel.set(h); C.set(v); st.pour = (t > 2.4 && t < 9.2) || (t > 15.2 && t < 20.2) ? 1 : 0;
      st.msg = t < 2.4 ? ["AgCl, solide blanc : comment le dissoudre ?", "AgCl : comment le dissoudre ?"] : a ? null : t < 15.2 ? "Et AgI, beaucoup moins soluble ?" : null; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), h = HAL[sel.value], cn = C.value, r = solAg(h.Ks, cn), s0 = Math.sqrt(h.Ks), i;
      var dis = r.s >= CSOL, f = Math.min(1, r.s / CSOL), mr = Math.max(0, (CSOL - r.s) * VBEC * h.M), mi = CSOL * VBEC * h.M, B = dis ? dissAg(cn) : r;
      var ratio = r.s / s0, nC = Math.abs(cn * 10 - Math.round(cn * 10)) > 1e-6 ? 2 : 1, pcd = f >= 0.9995 ? "≈ 100" : f >= 0.995 ? X.fx(100 * f, 1) : X.sg(100 * f, 2);
      c.clear(); D.bg(ctx, W, H, 24);
      var sy = X.head(ctx, W, [["s = " + X.sg(r.s, 3) + " mol/L", dis ? D.GREEN : D.INK]], cn <= 0 ? ["solubilité " + h.d + " dans l'eau pure"] : dis ? ["solubilité " + h.d + " : ≈ " + X.fois(ratio) + " fois celle dans l'eau pure", "≈ " + X.fois(ratio) + " fois plus que dans l'eau pure"] : [pcd + " % du solide dissous, avec " + X.fx(cn, nC) + " mol/L de NH₃", pcd + " % du solide dissous"], {t:dis ? "tout est dissous" : "solide : " + X.fx(mr, 2) + " g", c:dis ? D.GREEN : D.ORANGE});
      /* ---- scène ---- */
      var sh = 304; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var bench = sy + sh - 38, nz0 = X.nar(W), bw = mob ? 146 - 8 * nz0 : 194, bh = 152, ox = Math.max(0, (W - 472) / 2) * 0.55, bx = (mob ? 22 : 30) + ox, by = bench - bh, bcx = bx + bw / 2;
      var msg = st.msg || (cn <= 0 ? h.n + " dans l'eau pure : à peine soluble" : dis ? "Tout est dissous : solution limpide" : f < 0.03 ? h.n + " reste au fond, même à " + X.fx(cn, nC) + " mol/L" : f < 0.2 && cn > 3 ? "Une partie seulement se dissout" : "NH₃ capte Ag⁺ : le solide se dissout");
      if (demo.on && !st.msg && h.k === "I" && cn < 5.9) msg = "On verse NH₃ sur AgI…";
      X.step(ctx, msg, 24, sy + 21, W - 46, dis ? D.GREEN : D.INK, mob ? 15 : 17);
      var liq = X.LIQ(dk), ly0 = by + bh - (bh - 4) * 0.72, bx1 = bcx - (mob ? 6 : 12), btop = sy + 40, btip = by - 4;
      X.burette(ctx, bx1, btop, btip, 0.95 - 0.8 * cn / 6, dk ? "rgba(120,160,255,.55)" : "rgba(90,130,225,.45)", st.pour > 0); G.bur = [bx1 - 34, btop, bx1 + 92, btip + 4];
      D.T(ctx, "NH₃", bx1 - 16, btop + 14, {s:15, w:800, c:dk ? "#8fb6ff" : "#2f5fd0", a:"right"}); D.T(ctx, X.fx(cn, nC) + " mol/L", bx1 + 16, btop + 14, {s:14, w:800, c:dk ? "#8fb6ff" : "#2f5fd0", a:"left", halo:X.halo(ctx)});
      if (st.hint && !demo.on && !st.drag) D.T(ctx, "maintiens ici", bx1 + 16, btop + 32, {s:12, w:700, c:D.MUT, a:"left"});
      D.shadow(ctx, bcx, bench + 3, bw * 0.55, 6, 0.2); X.bench(ctx, bx - 8, bx + bw + 12, bench + 1);
      var milk = dis || st.pour <= 0 || h.k === "I" ? 0 : 0.26 * X.u(cn, 0, 0.25) * (0.4 + 0.6 * (1 - f));   /* l'eau n'est trouble que pendant que le solide se défait */
      var ly = BKV.draw(ctx, D, bx, by, bw, bh, 0.72, liq, {shadow:false, inside:function(yl){
        D.raw(ctx, function(){ ctx.fillStyle = D.rgba(h.sol, milk); ctx.fillRect(bx, yl, bw, by + bh - yl); });
        X.heap(ctx, bx + 6, bx + bw - 6, by + bh - 3, 50, 1 - f, h.sol, 3);
        /* grains qui se détachent et fondent pendant le versement */
        if (!dis && f > 0.004 && st.pour > 0) D.raw(ctx, function(){ for (i = 0; i < 16; i++){ var u = (st.T * 0.5 + X.hs(i, 5)) % 1, gx = bx + 16 + X.hs(i, 6) * (bw - 32), gy = by + bh - 14 - 44 * (1 - f) * 0.8 - u * 44; ctx.globalAlpha = 0.85 * (1 - u); ctx.fillStyle = D.shade(h.sol, dk ? 0.1 : -0.22); ctx.beginPath(); ctx.arc(gx + Math.sin(u * 5 + i) * 5, gy, 2.4 * (1 - u) + 0.5, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; });
      }});
      if (st.pour > 0) X.drops(ctx, bx1, btip + 4, ly, st.T, dk ? "rgba(150,185,255,.9)" : "rgba(70,115,220,.8)");
      D.T(ctx, dis ? "limpide" : h.n + "(s)", bcx, ly + 17, {s:15, w:800, c:D.INK, halo:X.halo(ctx), hw:5});
      D.T(ctx, "100 mL", bx + bw - 10, by + 13, {s:12, w:700, c:D.MUT, a:"right"});
      /* loupe */
      var lr = mob ? 74 - 6 * nz0 : 86, lx = W - 10 - (mob ? 9 : 16) - lr - ox, lyC = sy + 46 + lr;
      X.lens(ctx, lx, lyC, lr, function(){ surface(ctx, lx, lyC, lr, f, st.T, {cat:EC.Ag, mode:"lig", k:h.k, free:cn <= 0 ? 0 : Math.min(6, 2 + Math.round(cn)), mem:st.mem, st:st}); }, [bx + bw * 0.74, by + bh - 6 - D.lerp(mob ? 30 : 9, 43, Math.pow(1 - f, 0.8))], bx + bw);   /* la visée descend avec la surface du tas */
      /* légende de la loupe */
      var cx3 = nh3P(-12, 0, 5, 0).concat(nh3P(12, 0, 5, Math.PI), [[0, 0, 6.5, EC.Ag, "+", 11]]);
      legende(ctx, [["Ag⁺", [[0, 0, 6.5, EC.Ag, "+", 11]], 7], [h.x, anionP(h.k, 7.5, 0), 8], ["NH₃", nh3P(0, 0, 5, Math.PI / 2), 8], ["[Ag(NH₃)₂]⁺", cx3, 22]].slice(0, cn > 0 ? 4 : 2), mob ? (bx + bw + W - 12) / 2 : lx, lyC + lr + (mob ? 30 : 25), mob ? W - bx - bw - 26 : 2 * lr + 8, mob ? 20 : 21, mob);
      D.T(ctx, h.n + "(s) + 2 NH₃ ⇌ [Ag(NH₃)₂]⁺ + " + h.x, W / 2, sy + sh - 17, {s:mob ? 14 : 16, w:800, c:D.INK});
      /* ---- constante et graphe ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var K = h.Ks * KFAG, ks = mob ? 13 : 15; X.seg(ctx, [["K = K_s·K_f = " + X.sci(h.Ks, 2) + " × " + X.sci(KFAG, 2) + " = "], [X.sci(K, 2), h.ct]], 24, gy + 18, ks, "left");
      var lg = !demo.on, Yv = function(s){ return lg ? Math.log10(s) : s; };   /* en mode libre, l'échelle logarithmique sépare AgBr et AgI */
      var a = X.plot(ctx, {L:54, R:W - 60, T:gy + 58, B:gy + gh - 38, x0:0, x1:6, y0:lg ? -9 : 0, y1:lg ? 0 : 0.3, xt:[[0, "0"], [1, "1"], [2, "2"], [3, "3"], [4, "4"], [5, "5"], [6, "6"]], yt:lg ? [[-9, "10⁻⁹"], [-6, "10⁻⁶"], [-3, "10⁻³"], [0, "1"]] : [[0, "0"], [0.1, "0,1"], [0.2, "0,2"], [0.3, "0,3"]], yl:lg ? (mob ? "s (mol/L), éch. log" : "s (mol/L), échelle logarithmique") : "s (mol/L)", ylx:22, xl:"c(NH₃) (mol/L)"});
      G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      D.line(ctx, [[a.L, a.Y(Yv(CSOL))], [a.R, a.Y(Yv(CSOL))]], D.ORANGE, 1.6, [6, 4]);
      var yb = [], hh; ["AgCl", "AgBr", "AgI"].forEach(function(n){ hh = HAL[n]; var on = n === sel.value, fn = function(v){ return Yv(solAg(hh.Ks, v).s); };
        function P(b){ var L = [], q; for (q = 0; q <= 48; q++){ var v = b * Math.pow(q / 48, lg ? 3 : 1); L.push([a.X(v), a.Y(fn(v))]); } return L; }
        D.line(ctx, P(6), D.rgba(hh.ct, on ? 0.35 : 0.4), on ? 2 : 1.8); if (on && cn > 0) D.line(ctx, P(cn), hh.ct, 3.6); yb.push([n, a.Y(fn(6)), hh.ct, on]); });
      if (!lg){ yb[1][1] -= 6; yb[2][1] += 8; } yb.forEach(function(q){ D.T(ctx, q[0], a.R + 11, q[1], {s:14, w:800, c:q[2], a:"left"}); });
      if (lg){ var tw0 = D.T(ctx, "tout le solide : 0,10", W - 24, a.T - 16, {s:12, w:700, c:D.ORANGE, a:"right"}); D.line(ctx, [[W - 48 - tw0, a.T - 16], [W - 30 - tw0, a.T - 16]], D.ORANGE, 1.6, [6, 4]); } else D.T(ctx, mob ? "tout le solide : 0,10" : "tout le solide dissous : 0,10 mol/L", a.R - 4, a.Y(CSOL) - 10, {s:12, w:700, c:D.ORANGE, a:"right", halo:X.halo(ctx)});
      X.dot(ctx, a.X(cn), a.Y(Yv(r.s)), h.ct);
      /* ---- lectures ---- */
      ro.set(0, X.htm(X.sg(r.s, 3)) + " mol/L"); ro.set(1, cn <= 0 ? "1" : "≈ " + X.htm(X.fois(ratio))); ro.set(2, X.htm(X.sg(B.ag, 2)) + " mol/L"); ro.set(3, X.htm(X.sg(B.cx, 3)) + " mol/L"); ro.set(4, X.fx(mr, 2) + " g sur " + X.fx(mi, 2) + " g");
      nt.set((dis ? "Tout le solide introduit (0,10 mol/L) est dissous : la solution n’est pas saturée ; s = " + X.htm(X.sg(r.s, 3)) + " mol/L est la quantité qui pourrait se dissoudre." : "Solution saturée : [Ag⁺][" + h.x + "] = K<sub>s</sub> = " + X.htm(X.sci(h.Ks, 2)) + ".") + " Constantes à 25 °C : K<sub>s</sub>(AgCl) = 1,8·10<sup>−10</sup> ; K<sub>s</sub>(AgBr) = 5,0·10<sup>−13</sup> ; K<sub>s</sub>(AgI) = 8,5·10<sup>−17</sup> ; K<sub>f</sub>([Ag(NH₃)₂]⁺) = 1,7·10<sup>7</sup>. Modèle simplifié : volume constant, seul le complexe [Ag(NH₃)₂]⁺ compte, activités ignorées. La loupe n’est pas à l’échelle.", dis ? "ok" : "");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); }
      else { st.msg = null; st.pour = st.drag === "b" && C.value < 6 ? 1 : 0; if (st.pour){ C.set(Math.min(6, C.value + dt * 0.8)); S.fillRange(C.el); } }
      render(); }).play();
  }
});
