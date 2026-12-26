/* ---------- 1. Précipitation : on verse, Q monte, et le solide tombe si Q dépasse Ks ---------- */
var SALTS = {
  AgCl:{d:"d'AgCl", n:"AgCl", a:1, b:1, Ks:1.8e-10, M:143.32, cat:"Ag⁺", an:"Cl⁻", src1:"AgNO₃", src2:"NaCl", sol:"#eceff3"},
  BaSO4:{d:"de BaSO₄", n:"BaSO₄", a:1, b:1, Ks:1.1e-10, M:233.39, cat:"Ba²⁺", an:"SO₄²⁻", src1:"BaCl₂", src2:"Na₂SO₄", sol:"#eceff3"},
  CaF2:{d:"de CaF₂", n:"CaF₂", a:1, b:2, Ks:3.9e-11, M:78.08, cat:"Ca²⁺", an:"F⁻", src1:"CaCl₂", src2:"NaF", sol:"#eceff3"},
  PbI2:{d:"de PbI₂", n:"PbI₂", a:1, b:2, Ks:9.8e-9, M:461.0, cat:"Pb²⁺", an:"I⁻", src1:"Pb(NO₃)₂", src2:"KI", sol:"#f0c22e"},
  MgOH2:{d:"de Mg(OH)₂", n:"Mg(OH)₂", a:1, b:2, Ks:5.6e-12, M:58.32, cat:"Mg²⁺", an:"OH⁻", src1:"MgCl₂", src2:"NaOH", sol:"#eceff3"}
};
SFA.sim({
  id:"uc-c06-precipitation", ch:"c06", tag:"Précipitation",
  titre:"Mélanger deux solutions : Q contre Ks",
  resume:"Deux solutions, un solide possible : Q dépasse-t-il Ks ? Combien de solide se forme ?",
  but:"Choisis un sel peu soluble, les concentrations et les volumes des deux solutions, puis mélange. Q change pendant qu’on verse : dès qu’il dépasse K<sub>s</sub>, le précipité apparaît ; quand il s’est déposé, Q est revenu à K<sub>s</sub>. Tu peux glisser Q sur l’échelle : la concentration de l’anion s’adapte.",
  aRetenir:"Après mélange, chaque quantité d’ions se retrouve dans le volume total : on recalcule les concentrations. Il y a précipitation si Q = [M]<sup>a</sup>[X]<sup>b</sup> &gt; K<sub>s</sub> ; à l’équilibre, Q est retombé exactement à K<sub>s</sub>.",
  piege:"Erreur classique : comparer Q à K<sub>s</sub> avec les concentrations AVANT mélange (il faut tenir compte de la dilution). Ne pas oublier non plus que, pour CaF₂, PbI₂ ou Mg(OH)₂, la concentration de l’anion est élevée au carré.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var sel = k.select("Sel peu soluble", [["AgCl", "AgCl"], ["BaSO4", "BaSO₄"], ["CaF2", "CaF₂"], ["PbI2", "PbI₂"], ["MgOH2", "Mg(OH)₂"]], "PbI2", man);
    var p1 = k.slider("log₁₀ c(cation) avant mélange", -5, -1, 0.1, -2, "", man);
    var p2 = k.slider("log₁₀ c(anion) avant mélange", -5, -1, 0.1, -2, "", man);
    var v1 = k.slider("Volume solution du cation", 10, 200, 5, 50, "mL", man);
    var v2 = k.slider("Volume solution de l’anion", 10, 200, 5, 50, "mL", man);
    k.button("Refaire le mélange", function(){ demo.stop(); st.msg = null; st.r = 0; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["[cation] juste après mélange", "[anion] juste après mélange", "Q", "K<sub>s</sub>", "Solide formé"]);
    var nt = k.note("", "");
    /* déroulement d'un mélange : TL = [on soulève, on verse goutte à goutte, le filet, fin du versement, bécher retiré, dépôt formé] */
    var TL = [0.05, 1.5, 3.5, 5.4, 6.5, 9.0], VG = 0.15, NG = 6, st = {t:0, cfg:-1, r:0, play:false, T:0, drag:false, mem:{}, dt:0}, G = {}, tick = X.clock();
    function man(){ demo.stop(); st.msg = null; st.r = TL[5] + 1; st.play = false; }
    /* fraction versée : goutte à goutte (15 % en 2 s), puis filet */
    function verse(r){ var w = X.u(r, TL[1], TL[2]) * NG, k = Math.min(NG, Math.floor(w)); return r < TL[2] ? VG * (k + D.ease((w - k - 0.62) / 0.38)) / NG : VG + (1 - VG) * X.u(r, TL[2], TL[3]); }
    var CF = [["PbI2", -2, -2, 50, 50], ["AgCl", -4.8, -4.8, 50, 50]], Q0 = [0.9, 1.2], DUR = [13.4, 12.6];
    function apply(i){ var q = CF[i]; sel.set(q[0]); p1.set(q[1]); p2.set(q[2]); v1.set(q[3]); v2.set(q[4]); }
    c.pointer(function(type, p){
      var on = X.inBox(G.g, p, 14); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : X.inBox(G.b2, p, 0) ? "pointer" : "default"; return; }
      if (type === "down"){ if (on){ man(); st.drag = true; } else if (X.inBox(G.b2, p, 0)){ demo.stop(); st.msg = null; st.r = 0; st.play = true; } }
      /* pendant le geste : Q juste après mélange ; au lâcher, le solide se dépose et Q revient à K_s */
      if (st.drag && type !== "up"){ var s = SALTS[sel.value], cM = X.rd(Math.pow(10, p1.value), 2) * v1.value / (v1.value + v2.value), lq = G.iq(p.x), lx = (lq - s.a * Math.log10(cM)) / s.b - Math.log10(v2.value / (v1.value + v2.value)); p2.set(Math.round(D.clamp(lx, -5, -1) * 10) / 10); st.r = TL[4]; st.play = false; render(); }
      if (type === "up" && st.drag){ st.drag = false; st.r = TL[4]; st.play = true; }
    });
    function eq(s, cM, cX){ var Q = Math.pow(cM, s.a) * Math.pow(cX, s.b), lo = 0, hi, i, m; if (Q <= s.Ks) return 0; hi = Math.min(cM / s.a, cX / s.b); for (i = 0; i < 200; i++){ m = (lo + hi) / 2; if (Math.pow(cM - s.a * m, s.a) * Math.pow(cX - s.b * m, s.b) > s.Ks) lo = m; else hi = m; } return (lo + hi) / 2; }
    function mgTxt(m){ return m < 0.1 ? X.sg(m * 1000, 2) + " µg" : m >= 1000 ? X.fx(m / 1000, 2) + " g" : X.fx(m, m < 10 ? 2 : m < 100 ? 1 : 0) + " mg"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), s = SALTS[sel.value], i, r = st.r;
      var cA = X.rd(Math.pow(10, p1.value), 2), cB = X.rd(Math.pow(10, p2.value), 2), V1 = v1.value, V2 = v2.value, V = V1 + V2;
      var v = verse(r), vol = V1 + v * V2, end = r >= TL[3], fM = cA * V1 / V, fX = cB * V2 / V, QF = Math.pow(fM, s.a) * Math.pow(fX, s.b), prec = QF > s.Ks, x = eq(s, fM, fX), mg = x * V * s.M;
      function Qv(w){ return Math.pow(cA * V1 / (V1 + w * V2), s.a) * Math.pow(cB * w * V2 / (V1 + w * V2), s.b); }
      var pass = false, redis = false; if (!prec) for (i = 1; i < 100; i++) if (Qv(i / 100) > s.Ks){ pass = true; if (i / 100 < v) redis = true; }   /* précipité passager : Q dépasse K_s en cours de route, puis repasse dessous */
      /* dépôt : le solide se forme, les ions restants redescendent jusqu'à Q = K_s */
      var set = prec ? X.u(r, TL[4], TL[5]) : 0, gs = set >= 1 ? 1 : 1 - Math.pow(1 - set, 2.4), depot = set >= 0.97;
      var Q = !end ? Qv(v) : set > 0 ? Math.pow(fM - s.a * x * gs, s.a) * Math.pow(fX - s.b * x * gs, s.b) : QF, eg = depot || (Q > 0 && X.sci(Q, 2) === X.sci(s.Ks, 2)), over = !eg && Q > s.Ks;
      var mgv = end ? mg : eq(s, cA * V1 / vol, cB * v * V2 / vol) * vol * s.M, trouble = mgv > 0 ? D.clamp((Math.log10(Math.max(mgv, 1e-4)) + 2.6) / 4.4, 0.1, 1) * (1 - set) : 0;
      var CC = dk ? "#7fb2ff" : "#1a5fa8", CX = dk ? "#ffb35c" : "#c26a0c", RED = D.RED;
      c.clear(); D.bg(ctx, W, H, 24);
      var ks2 = X.sci(s.Ks, 2), rap = QF / s.Ks, nf = rap < 10 ? 2 : rap < 1000 ? Math.floor(Math.log10(rap)) + 1 : 2, fD = X.rd(rap, nf), nq = X.fit(function(q){ return X.rd(X.rd(QF, q) / s.Ks, nf) === fD; }, 2, 5), q2 = X.sci(QF, prec ? nq : 2), qt = Q <= 0 ? "0" : eg ? ks2 : X.sci(Q, 2), kst = s.n + " : K_s = " + ks2, ftx = fD < 1000 ? X.fx(fD, rap < 10 ? 1 : 0) : X.fois(fD);   /* rapport calculé avant arrondi ; Q s'écrit avec assez de chiffres pour le redonner */
      var sy = X.head(ctx, W, eg ? [["Q = K_s = " + ks2, D.GREEN]] : [["Q = " + qt, D.INK], [over ? " > K_s" : " < K_s", over ? RED : D.GREEN]],
        depot ? ["juste après mélange : " + q2 + ", " + ftx + " fois K_s"] : end && prec ? (set > 0 ? [kst + " · le solide se forme, Q diminue", kst + " · Q diminue"] : [kst + " · Q vaut " + ftx + " fois K_s", kst]) : end && pass ? [kst + " · Q l'a dépassé un moment", kst] : v > 0 && !end ? [kst + " · Q change pendant qu'on verse", kst] : [kst],
        depot ? {t:"solide : " + mgTxt(mg), c:RED} : end && !prec ? {t:"limpide", c:D.GREEN} : null);
      /* ---- scène : deux béchers de même contenance ---- */
      var sh = 370; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = st.msg || (depot ? s.n + " s'est déposé : Q = K_s" : end && prec ? "Le solide se dépose, Q revient à K_s" : end ? (pass ? "Q est repassé sous K_s : solution limpide" : demo.on && st.cfg === 1 ? "On a dilué en mélangeant : Q < K_s, limpide" : "Q < K_s : la solution reste limpide") : over && !prec ? "Un précipité passager " + s.d + " peut apparaître" : over ? "Q dépasse K_s : " + (prec ? s.n + " précipite !" : "") : redis ? "Q repasse sous K_s : rien ne reste au fond" : v > 0 ? (r < TL[2] ? "Goutte à goutte : compare Q à K_s" : "On verse : compare Q à K_s") : "On verse " + s.src2 + " dans " + s.src1);
      X.step(ctx, msg, 24, sy + 21, W - 46, over || (end && prec && !depot) ? RED : end ? D.GREEN : D.INK, mob ? 15 : 17);
      var bench = sy + sh - 32, bw = mob ? 112 : 138, bh = mob ? 142 : 150, xL = 26 + Math.max(0, (W - 472) / 2) * 0.7, bx = W - 10 - (mob ? 14 : 20) - bw - xL + 26, by = bench - bh, cap = V <= 110 ? 150 : V <= 220 ? 300 : 500, lv = 0.86 * vol / cap, f0 = 0.86 * V2 / cap;
      var px0 = xL + bw, px1 = bx + 18, up = r < TL[3] ? X.u(r, TL[0], TL[1]) : 1 - X.u(r, TL[3] + 0.1, TL[4]), rem = f0 * (1 - v), aB = angBec(bw, bh, Math.max(0.004, rem));
      var back = r >= TL[3], tilt = aB * D.ease(back ? X.u(up, 0, 0.8) : X.u(up, 0.3, 1)), px = D.lerp(px0, px1, D.ease(X.u(up, 0.2, 1))), py = back ? by - 6 - 0.5 * bw * (1 - Math.sin(Math.min(tilt, Math.PI / 2))) : by - 16 * D.ease(up) - 46 * Math.sin(Math.PI * D.ease(up)) + 10 * D.ease(X.u(v, 0.55, 1));   /* le bécher descend en se vidant : vide et couché, il reste sous le titre */
      /* cadrage : au repos, les deux béchers en gros ; pendant le versement, le plan s'élargit ; le mélange fait, le receveur seul, agrandi au centre */
      var z0 = mob ? Math.min(1.28, (W - 62) / (2 * bw)) : 1.34, zi = 1 - D.ease(X.u(up, 0, 0.4)), zf = r < TL[3] ? 0 : D.ease(X.u(r, TL[3] + 0.3, TL[4])), z1 = r < TL[3] ? D.lerp(1, z0, zi) : D.lerp(1, 1.72, zf), ax = r < TL[3] ? bx + bw - bw * z1 / 2 : D.lerp(bx + bw / 2, W / 2, zf), fade = r < TL[3] ? 1 : 1 - X.u(r, TL[3] + 0.35, TL[4] - 0.2);
      function zx(q){ return ax + (q - bx - bw / 2) * z1; } function zy(q){ return bench + (q - bench) * z1; }
      X.bench(ctx, 22, W - 22, bench + 1); D.shadow(ctx, ax, bench + 3, bw * 0.6 * z1, 6, 0.2); if (r < TL[3]) D.shadow(ctx, xL + bw * z0 / 2, bench + 3, bw * 0.6 * z0, 6, 0.2 * (1 - X.u(up, 0, 0.3)));
      /* bécher receveur : solution du cation, puis mélange */
      var liq = X.LIQ(dk), nT = 20, nM = Math.round(D.clamp(nT * cA * V1 / (cA * V1 + cB * V2), 3, nT - 3)), nX = nT - nM, hs = Math.min(50 * D.clamp((Math.log10(Math.max(mg, 1e-4)) + 2.2) / 5, 0.12, 1), 0.5 * lv * bh);
      var restM = 1 - s.a * x / fM, restX = 1 - s.b * x / fX, aM = Math.max(1, Math.round(nM * (1 - (1 - restM) * gs))), aX = Math.round(nX * v * (1 - (1 - restX) * gs)); if (end) aX = Math.max(1, aX);
      ctx.save(); ctx.translate(ax, bench); ctx.scale(z1, z1); ctx.translate(-bx - bw / 2, -bench);
      var lyv = BKV.draw(ctx, D, bx, by, bw, bh, lv, liq, {shadow:false, inside:function(yl){
        if (trouble > 0) D.raw(ctx, function(){ ctx.fillStyle = D.rgba(s.sol === "#eceff3" && !dk ? "#ffffff" : s.sol, 0.72 * trouble); ctx.fillRect(bx, yl, bw, by + bh - yl); });
        var yb = by + bh - 4, hh = Math.max(4, yb - yl), E = [], M = st.mem, M2 = {}, kr = 1 - Math.exp(-5 * st.dt);
        function ions(n, z, col, sd){ for (var q = 0; q < n; q++){ var id = z + q, ux = ((q + sd) * 0.75488 + 0.13) % 1, uy = ((q + sd) * 0.56984 + 0.37) % 1, tx = bx + 10 + ux * (bw - 20) + Math.sin(st.T * 0.9 + q + sd) * 4, ty = D.lerp(yl + 9, Math.max(yl + 10, yb - hs * Math.pow(gs, 0.8) * (prec ? 0.8 : 0) - 8), uy) + Math.cos(st.T * 0.8 + 2 * q + sd) * 2, p = M[id] || [z === "X" && !end ? px + 12 : tx, z === "X" && !end ? yl + 8 : ty]; E.push({id:id, x:D.lerp(p[0], tx, kr), y:D.lerp(p[1], ty, kr), m:1, c:[[0, 0, 4.8]], k:col}); } }
        ions(aM, "M", "#2f6fc4", 1); ions(aX, "X", "#e0862a", 30);
        var tasY = prec && gs > 0 ? yb - hs * Math.pow(gs, 0.8) : yb; X.sep(E, 2.4, 14, X.inRect(bx + 6, yl + 3, bx + bw - 6, Math.max(yl + 16, tasY)));
        if (trouble > 0) D.raw(ctx, function(){ var ng = Math.round(12 + 34 * trouble); for (i = 0; i < ng; i++){ var ph = (st.T * 0.42 + X.hs(i, 21)) % 1, gx = bx + 8 + X.hs(i, 22) * (bw - 16) + Math.sin(st.T * 2 + i) * 3, gy = yl + 5 + ph * (hh - 8); ctx.globalAlpha = Math.min(1, trouble * 1.6); D.ball(ctx, gx, gy, 1.8 + 1.6 * X.hs(i, 23), D.shade(s.sol, s.sol === "#eceff3" ? -0.14 : -0.08)); } ctx.globalAlpha = 1; });
        if (prec) X.heap(ctx, bx + 5, bx + bw - 5, by + bh - 3, hs, gs, s.sol, 7);
        E.forEach(function(e){ M2[e.id] = [e.x, e.y]; boule(ctx, e.x, e.y, 4.8, e.k); }); st.mem = M2; }}); ctx.restore();
      D.T(ctx, v >= 1 ? X.fx(V, 0) + " mL" : v > 0 ? "" : X.fx(V1, 0) + " mL", zx(bx + bw) - 12, Math.max(zy(by) + 13, zy(lyv) - 13), {s:15, w:800, c:D.INK, a:"right", halo:X.halo(ctx)});
      /* gouttes, puis filet ; bécher de l'anion */
      var gxp = px + 9; if (r > TL[1] && r < TL[2]) D.raw(ctx, function(){ var w = X.u(r, TL[1], TL[2]) * NG, f = (w % 1) / 0.72, yg; if (f < 1){ yg = D.lerp(py + 4, lyv, f * f); ctx.fillStyle = dk ? "#9cc6f2" : "#6fa9da"; ctx.beginPath(); ctx.moveTo(gxp, yg - 8); ctx.quadraticCurveTo(gxp + 5, yg, gxp, yg + 4); ctx.quadraticCurveTo(gxp - 5, yg, gxp, yg - 8); ctx.fill(); } else { ctx.strokeStyle = dk ? "rgba(200,225,250,.7)" : "rgba(80,130,180,.7)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.ellipse(gxp, lyv + 1, 5 + 16 * (f - 1), 1.5 + 2 * (f - 1), 0, 0, 6.2832); ctx.stroke(); } });
      if (r >= TL[2] && r < TL[3]) D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(150,195,245,.8)" : "rgba(120,172,220,.9)"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(px + 2, py + 1); ctx.quadraticCurveTo(gxp, py + 5, gxp, Math.min(lyv, py + 34)); ctx.lineTo(gxp, lyv + 2); ctx.stroke(); });
      if (fade > 0.01){ ctx.save(); ctx.globalAlpha = fade; ctx.translate(xL, bench); ctx.scale(r < TL[3] ? z1 : 1, r < TL[3] ? z1 : 1); ctx.translate(-xL, -bench); becher2(ctx, px, py, bw, bh, tilt, rem, liq, {n:Math.round(nX * (1 - v)), col:"#e0862a"}); ctx.restore(); }
      G.b2 = v <= 0 ? [xL, bench - bh * z0, xL + bw * z0, bench] : [zx(bx), zy(by), zx(bx + bw), bench];
      var full = !mob || r >= TL[4], n1 = (full ? s.src1 + " : " : "") + s.cat, w1 = D.tw(ctx, n1, 14, 800), w3 = v > 0 ? D.tw(ctx, "+ " + s.an, 14, 800) + 6 : 0, xl = D.clamp(ax - (w1 + w3) / 2, 24, W - 20 - w1 - w3);
      if (v > 0 && r >= TL[4]) D.T(ctx, "mélange : " + s.cat + ", " + s.an + (prec && set > 0 ? " et " + s.n + "(s)" : ""), W / 2, bench + 17, {s:14, w:800, c:D.INK}); else { D.T(ctx, n1, xl, bench + 17, {s:14, w:800, c:CC, a:"left"}); if (v > 0) D.T(ctx, "+ " + s.an, xl + w1 + 6, bench + 17, {s:14, w:800, c:CX, a:"left"}); }
      if (v <= 0 && up < 0.12){ ctx.save(); ctx.globalAlpha = 1 - up / 0.12; D.T(ctx, (mob ? "" : s.src2 + " : ") + s.an, xL + bw * z0 / 2, bench + 17, {s:14, w:800, c:CX}); D.T(ctx, X.fx(V2, 0) + " mL", xL + bw * z1 - 12, Math.max(zy(by) + 13, bench - (bh - 4) * f0 * z1 - 13), {s:15, w:800, c:D.INK, a:"right", halo:X.halo(ctx)}); ctx.restore(); }
      /* ---- calcul ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var n = X.fit(function(q){ return X.sci(Math.pow(X.rd(fM, q), s.a) * Math.pow(X.rd(fX, q), s.b), prec ? nq : 2) === q2; }, 2, 7), fs = mob ? 13 : 15, L1, L2, L3, L4 = null, sc = X.sg;
      if (end){ L1 = [["[" + s.cat + "] = " + sc(cA, 2) + " × " + V1 + " ÷ " + V + " = "], [sc(fM, n), CC], [mob ? "" : " mol/L", CC]]; L2 = [["[" + s.an + "] = " + sc(cB, 2) + " × " + V2 + " ÷ " + V + " = "], [sc(fX, n), CX], [mob ? "" : " mol/L", CX]];
        var sy2 = "[" + s.cat + "][" + s.an + "]" + (s.b > 1 ? "²" : ""), op = sc(fM, n) + " × " + (s.b > 1 ? "(" + sc(fX, n) + ")²" : sc(fX, n)), rs = [[q2, prec ? RED : D.GREEN], [prec ? " > K_s" : " < K_s", prec ? RED : D.GREEN]];
        if (mob){ L3 = [["Au mélange : ", D.MUT], ["Q = " + sy2]]; L4 = [["= " + op + " = "]].concat(rs); } else L3 = [["Au mélange : ", D.MUT], ["Q = " + sy2 + " = " + op + " = "]].concat(rs); }
      else if (demo.on && st.cfg === 1){ var q0 = Math.pow(cA, s.a) * Math.pow(cB, s.b); L1 = [["Avant mélange : [" + s.cat + "] = [" + s.an + "] = " + sc(cA, 2) + (mob ? "" : " mol/L")]]; L2 = [["leur produit vaut " + X.sci(q0, 2) + " > K_s"]]; L3 = [["mais le mélange dilue chaque ion", D.MUT]]; }
      else { L1 = [["Avant mélange :", D.MUT]]; L2 = [["[" + s.cat + "] = " + sc(cA, 2) + " mol/L", CC], [" · " + X.fx(V1, 0) + " mL", D.MUT]]; L3 = [["[" + s.an + "] = " + sc(cB, 2) + " mol/L", CX], [" · " + X.fx(V2, 0) + " mL", D.MUT]]; }
      [L1, L2, L3, L4].forEach(function(L, j){ if (!L) return; var z = fs; while (z > 11 && X.segW(ctx, L, z) > W - 48) z -= 0.5; X.seg(ctx, L, 24, gy + 18 + j * (mob ? 17 : 21), z, "left"); });
      /* ---- échelle de Q ---- */
      var gL = 33, gR = W - (mob ? 27 : 33), gb = gy + gh - 34, lk = Math.log10(s.Ks); function X0(l){ return gL + (D.clamp(l, -16, -2) + 16) / 14 * (gR - gL); } G.iq = function(p){ return (p - gL) / (gR - gL) * 14 - 16; }; G.g = [gL, gb - 20, gR, gb + 16];
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, gL, gb - 8, gR - gL, 16, 8); ctx.clip(); ctx.fillStyle = dk ? "#1f4a3c" : "#cfe9dd"; ctx.fillRect(gL, gb - 8, X0(lk) - gL, 16); ctx.fillStyle = dk ? "#5a2a2c" : "#f6cfca"; ctx.fillRect(X0(lk), gb - 8, gR - X0(lk), 16); ctx.restore(); });
      var xk = X0(lk), xq = depot ? xk : X0(Q > 0 ? Math.log10(Q) : -16), xs = X0(Math.log10(QF)), dep = end && prec && set > 0;
      /* noms des deux zones : ils se décalent pour laisser passer Q */
      /* arc : flèche de retour sous la barre, quand « précipité » ne tient ni entre les deux cercles, ni à droite */
      var wp = D.tw(ctx, "précipité", 13, 800) * 11 / 13, arc = dep && (xs - xq < 44 || (xs - xq - 58 < wp && gR - xs - 14 < wp));
      function zone(t, a, b, col){ var w0 = D.tw(ctx, t, 13, 800), nd = w0 * 11 / 13, P = [xk].concat([xq], dep ? [xs] : []).filter(function(v){ return v >= a - 1 && v <= b + 1; }).concat([a - 6, b + 6]).sort(function(p, q){ return p - q; }), best = null, nb = 0, z = 13;
        for (var j = 1; j < P.length; j++){ var l0 = P[j - 1], h0 = P[j], g2 = h0 - l0 - 20 - (dep && !arc && l0 >= xq - 0.5 && h0 <= xs + 0.5 ? 38 : 0); if (g2 > nb + 0.5){ nb = g2; best = (l0 + h0) / 2; } }
        if (nb < nd && dep && col === RED && xs - xk - 16 >= nd){ best = (xk + xs) / 2; nb = xs - xk - 16; }   /* le point Q passe un instant devant le mot */
        if (nb < nd){ var rt = xq + 14 + w0 < W - 18; D.T(ctx, t, xq + (rt ? 14 : -14), gb - 20, {s:13, w:800, c:col, a:rt ? "left" : "right", halo:X.halo(ctx)}); return null; }   /* pas de place dans la barre : à côté de Q */
        while (z > 11 && w0 * z / 13 > nb) z -= 0.5; D.T(ctx, t, best, gb, {s:z, w:800, c:col}); return [best - w0 * z / 26 - 3, best + w0 * z / 26 + 3]; }
      zone("limpide", gL, xk, D.GREEN); var zp = zone("précipité", xk, gR, RED);
      [-16, -14, -12, -10, -8, -6, -4, -2].forEach(function(e){ if (Math.abs(X0(e) - xk) < 32) return; D.line(ctx, [[X0(e), gb + 9], [X0(e), gb + 13]], dk ? "#8a97aa" : "#8a95a3", 1.2); if (!(arc && X0(e) > xk && X0(e) < xs + 18)) D.T(ctx, "10" + X.sup(e), X0(e), gb + 23, {s:12, w:600, c:D.MUT}); });
      D.line(ctx, [[xk, gb - 13], [xk, gb + 13]], D.INK, 2.4); D.T(ctx, "K_s", dep && xs - xk < 44 ? xk - 3 : xk, gb + 25, {s:15, w:800, c:D.INK});
      if (dep){   /* départ (juste après mélange) : cercle vide ; flèche du retour à K_s */
        if (arc && xs - xq > 14){ ctx.save(); ctx.strokeStyle = RED; ctx.fillStyle = RED; ctx.lineWidth = 2.4; ctx.lineCap = "round"; var xe = xq + 5; ctx.beginPath(); ctx.moveTo(xs, gb + 9); ctx.quadraticCurveTo((xs + xe) / 2 + 3, gb + 22, xe + 4, gb + 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(xe - 1, gb + 8.5); ctx.lineTo(xe + 8.5, gb + 11); ctx.lineTo(xe + 2, gb + 18); ctx.closePath(); ctx.fill(); ctx.restore(); }
        else if (!arc){ var xa0 = xs - 8; if (zp && zp[0] > xq + 20 && zp[1] < xs - 6){ D.line(ctx, [[xa0, gb], [zp[1] + 3, gb]], RED, 2.2); xa0 = zp[0] - 3; } D.arrow(ctx, xa0, gb, xq + 9, gb, RED, 2.2, 9); }
        ctx.strokeStyle = RED; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(xs, gb, 6.5, 0, 6.2832); ctx.stroke(); var ta = xs + D.tw(ctx, "au mélange", 12, 700) < W - 18 ? "left" : "right"; if (ta === "left" ? xs - 7 > xq + 11 : xs + 7 - D.tw(ctx, "au mélange", 12, 700) > xq + 11) D.T(ctx, "au mélange", xs + (ta === "left" ? -7 : 7), gb - 19, {s:12, w:700, c:RED, a:ta, halo:X.halo(ctx)}); }
      var cq = over ? RED : D.GREEN; ctx.fillStyle = cq; ctx.beginPath(); ctx.arc(xq, gb, 7, 0, 6.2832); ctx.fill(); D.raw(ctx, function(){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(xq, gb, 7, 0, 6.2832); ctx.stroke(); });
      D.T(ctx, "Q", D.clamp(xq, gL + 4, gR - 4), gb - 20, {s:16, w:800, c:cq, halo:X.halo(ctx)});
      /* ---- lectures ---- */
      /* pas en avance sur l'image : le résultat s'écrit une fois le mélange fini, la masse une fois le dépôt formé */
      ro.set(0, end ? X.htm(X.sg(fM, 2)) + " mol/L" : "—"); ro.set(1, end ? X.htm(X.sg(fX, 2)) + " mol/L" : "—"); ro.set(2, (eg ? "K<sub>s</sub> = " : "") + X.htm(qt)); ro.set(3, X.htm(ks2)); ro.set(4, !end || (prec && !depot) ? "—" : prec ? X.htm(mgTxt(mg)) : "aucun");
      if (!end || (prec && !depot)) nt.set(over ? (prec ? "Q dépasse K<sub>s</sub> : le précipité se forme." : "Q dépasse K<sub>s</sub> : un précipité passager peut apparaître.") : "Q change pendant qu’on verse : compare-le à K<sub>s</sub>.", "");
      else if (prec) nt.set("Juste après mélange, Q = " + X.htm(q2) + " &gt; K<sub>s</sub> : " + s.n + " précipite. À l’équilibre il reste [" + s.cat + "] = " + X.htm(X.sg(fM - s.a * x, 2)) + " mol/L et [" + s.an + "] = " + X.htm(X.sg(fX - s.b * x, 2)) + " mol/L : le produit " + (s.b > 1 ? "[" + s.cat + "][" + s.an + "]²" : "[" + s.cat + "][" + s.an + "]") + " vaut de nouveau K<sub>s</sub>. L’épaisseur du dépôt n’est pas à l’échelle.", "warn");
      else nt.set((pass ? "Pendant le versement, Q dépasse K<sub>s</sub> un moment, puis la dilution le fait redescendre : un précipité passager peut apparaître, puis se redissoudre. " : "") + (QF > 0.5 * s.Ks ? "Q &lt; K<sub>s</sub>, mais proche : solution limpide, presque saturée." : "Q &lt; K<sub>s</sub> : la solution " + (pass ? "finale est" : "reste") + " limpide."), "ok");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ st.t += dt; var i = st.t < DUR[0] ? 0 : 1, u = i ? st.t - DUR[0] : st.t; if (i && u > DUR[1]){ st.t = 0; i = 0; u = 0; } if (st.cfg !== i){ st.cfg = i; apply(i); }
        st.r = Math.max(0, u - Q0[i]); st.msg = u < Q0[i] + 1.3 ? (i ? "AgCl, le piège : on dilue en mélangeant" : "Pb²⁺ + I⁻ : est-ce que PbI₂ précipite ?") : null; }
      else if (st.play){ st.r += dt; if (st.r > TL[5] + 1) st.play = false; }
      render(); }).play();
  }
});
