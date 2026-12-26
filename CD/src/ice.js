/* ---------- 2. Tableau ICE : le réacteur avance jusqu'à Q = K, le tableau se remplit ---------- */
SFA.sim({
  id:"uc-c06-ice-kc-kp", ch:"c06", tag:"Calcul d’équilibre",
  titre:"Tableau ICE : résolution exacte ou approximation ?",
  resume:"Compare x exact et x approché, teste la règle des 5 %, et passe de Kc à Kp.",
  but:"Dans le réacteur, A se transforme jusqu’à ce que Q rejoigne K<sub>c</sub>. Le tableau ICE (initial, changement, équilibre) se remplit et donne x. Peut-on négliger x devant c₀ ? Change K<sub>c</sub> et c₀, ou glisse le trait K<sub>c</sub> de la jauge.",
  aRetenir:"On néglige x devant c₀ seulement si x/c₀ &lt; 5 %. K<sub>p</sub> = K<sub>c</sub>·(RT)<sup>Δn</sup> avec R = 0,0821 L·atm/(mol·K) quand K<sub>c</sub> est en mol/L et K<sub>p</sub> en atm.",
  piege:"Approximer quand K<sub>c</sub> est grande ou c₀ petite : l’erreur devient énorme (x ne peut pas dépasser c₀). Oublier le facteur 2 de « 2x » dans K<sub>c</sub> = (2x)²/(c₀ − x).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var ty = k.seg("Équilibre (gaz)", [["A2B", "A ⇌ 2 B"], ["ABC", "A ⇌ B + C"]], "A2B", man);
    var lc = k.slider("log₁₀ c₀ (mol/L)", -3, 0.5, 0.1, -1, "", man);
    var lk = k.slider("log₁₀ K<sub>c</sub>", -6, 1, 0.1, -3, "", man);
    var T = k.slider("Température (pour K<sub>p</sub>)", 250, 600, 1, 298, "K", function(){ man(); st.kp = true; });
    k.button("Refaire la réaction", function(){ demo.stop(); st.msg = null; st.kp = false; st.r = 0; st.tl = TA; st.play = true; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; st.kp = false; });
    var ro = k.readouts(["x exact", "x approché", "Écart", "x / c₀", "K<sub>p</sub> (atm)"]);
    var nt = k.note("", "");
    /* déroulement : I, C, E posés, réaction (r0 → r1), palier visible, puis une ligne de calcul toutes les 2 s ; TA = premier cas et « Refaire la réaction », TB = second cas de la démo */
    var TA = {C:0.1, E:0.6, r0:1.3, r1:3.8, x:5.3, l1:5.3, l2:7.3, l4:9.3, chip:9.3, fin:11.4}, TB = {C:0, E:0, r0:0.1, r1:1.6, x:1.8, l1:3.1, l2:5.1, l4:7.1, chip:1.8, fin:10.2};
    var st = {t:0, cfg:-1, r:0, play:false, T:0, drag:false, sh:0, tl:TA, b:[], mem:{}, dt:0, kp:false}, G = {}, tick = X.clock(), N = 40, NC = 8, NR = 5;
    var PERM = []; (function(){ for (var i = 0; i < N; i++){ PERM.push((i * 27 + 7) % N); st.b.push(0); } })();
    function man(){ demo.stop(); st.msg = null; st.kp = false; st.r = 99; st.tl = TA; st.play = false; }
    c.pointer(function(type, p){
      var on = X.inBox(G.g, p, 12); if (type === "move"){ c.cv.style.cursor = on ? "ns-resize" : "default"; return; }
      if (type === "down" && on){ st.k0 = lk.value; st.y0 = p.y; man(); st.drag = true; }
      if (st.drag && type === "drag"){ lk.set(Math.round(D.clamp(st.k0 + (st.y0 - p.y) / 22, -6, 1) * 10) / 10); render(); }
      if (type === "up") st.drag = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), A2 = ty.value === "A2B", r = st.r, TL = st.tl, i, n;
      var c0 = X.rd(Math.pow(10, lc.value), 2), K = X.rd(Math.pow(10, lk.value), 2), m = A2 ? 4 : 1, x = 2 * K * c0 / (K + Math.sqrt(K * K + 4 * m * K * c0));   /* m·x² + K·x − K·c₀ = 0 */
      var xa = Math.sqrt(K * c0 / m), nb = A2 ? 2 : 1, frac = x / c0;
      /* chiffres de [A] = c₀ − x : pas plus que la soustraction n'en garde */
      function nA(q){ var a = X.rd(x, q), e = X.rd(c0 - a, 9); return e > 0 ? D.clamp(X.ex(e) - X.ex(a) + q, 0, q) : 0; }
      /* 3 ou 4 chiffres sur x et sur x approché ; l'écart, à 2 chiffres (1 sous 1 %), est celui des deux nombres affichés, et 3 chiffres ne suffisent que s'il coïncide avec l'écart exact */
      var ec = (xa / x - 1) * 100; function e1(g){ return g < 0.095 ? 0 : X.rd(g, g < 0.95 ? 1 : 2); } function ecT(g){ g = e1(g); return g === 0 ? (ec < 0.095 ? "< 0,1 %" : "≈ 0,1 %") : "+" + (g >= 10 ? X.th(g) : X.fx(g, 1)) + " %"; }
      function gq(q){ return (X.rd(xa, q) / X.rd(x, q) - 1) * 100; }
      function bonK(q){ var a = X.rd(x, q), b = X.rd(nb * a, q), z = nA(q); for (; z > 0; z--) if (X.rd(c0 - a, z) === X.rd(c0 - x, z) && X.sci(b * b / X.rd(c0 - a, z), 2) === X.sci(K, 2)) return z; return 0; }   /* nombre de chiffres de [A] pour lequel l'opération écrite redonne K_c */
      n = bonK(3) && (xa >= c0 || e1(gq(3)) === e1(ec)) ? 3 : bonK(4) ? 4 : bonK(3) ? 3 : 4;
      /* réaction presque totale : x arrondi vaut presque c₀, la soustraction ne garde rien ; [A] vient alors de x non arrondi et s'écrit telle quelle */
      var tot = !bonK(n), xd = X.rd(x, n), Bd = X.rd(nb * xd, n), zA = tot ? X.fit(function(z){ return X.sci(Bd * Bd / X.rd(c0 - x, z), 2) === X.sci(K, 2); }, 2, 4) : bonK(n), Ad = X.rd(tot ? c0 - x : c0 - xd, zA), na = xa >= c0 ? 3 : n, xad = X.rd(xa, na), gd = (xad / xd - 1) * 100;
      var u = X.u(r, TL.r0, TL.r1), pr = u >= 1 ? 1 : (1 - Math.exp(-4.2 * u)) / (1 - Math.exp(-4.2)), xn = x * pr, Q = (nb * xn) * (nb * xn) / (c0 - xn), eqd = r >= TL.r1 || (Q > 0 && X.sg(Q, 2) === X.sg(K, 2));
      var CA = dk ? "#7fb2ff" : "#1a5fa8", CB = dk ? "#ffb35c" : "#c26a0c", CC = dk ? "#4fd0a0" : "#0f7a5c", ok5 = frac < 0.05;
      c.clear(); D.bg(ctx, W, H, 24);
      var kt = "K_c = " + X.sg(K, 2), eqn = A2 ? "A ⇌ 2 B" : "A ⇌ B + C";
      var sy = X.head(ctx, W, r >= TL.x ? [["x = " + X.sg(xd, n) + " mol/L"]] : eqd ? [["Q = K_c = " + X.sg(K, 2), D.GREEN]] : [["Q = " + X.sg(Q, 2), D.INK], [" < K_c", D.ORANGE]], [eqn + " · " + kt + " · c₀ = " + X.sg(c0, 2) + " mol/L"], r >= TL.chip ? {t:"x/c₀ " + (pc(frac).charAt(0) === "≈" ? "" : "= ") + pc(frac) + " %", c:ok5 ? D.GREEN : D.RED} : null);
      function pc(f){ var q = f * 100, z = X.fit(function(b){ return (X.rd(q, b) < 5) === (q < 5) && X.rd(q, b) !== 5; }, 2, 5); return X.rd(q, z) >= 100 ? "≈\u202f100" : X.sg(q, z); }
      /* ---- réacteur ---- */
      var sh = 262; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = st.msg || (r < TL.r0 ? "On part de A seul : Q = 0" : !eqd ? "Q < K_c : A se transforme" : "Q = K_c : équilibre atteint");
      X.step(ctx, msg, 24, sy + 21, W - 46, eqd ? D.GREEN : D.INK, mob ? 15 : 17);
      var vx = 24, vy = sy + 42, vw = mob ? Math.min(206, W - 144) : D.clamp(W - 180, 292, 470), vh = sh - 42 - 46, fl = 12;
      D.shadow(ctx, vx + vw / 2, vy + vh + 5, vw * 0.5, 6, 0.2);
      D.raw(ctx, function(){ D.rr(ctx, vx + 4, vy + 5, vw - 8, vh - 10, 10); ctx.fillStyle = D.lin(ctx, 0, vy, 0, vy + vh, dk ? [[0, "rgba(160,190,230,.20)"], [0.18, "rgba(160,190,230,.07)"], [0.8, "rgba(160,190,230,.07)"], [1, "rgba(160,190,230,.18)"]] : [[0, "#d5e2ef"], [0.18, "#f2f7fc"], [0.8, "#f2f7fc"], [1, "#d5e2ef"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); });
      /* 40 molécules A au départ ; celles qui ont réagi montrent leurs deux entités séparées ; à l'équilibre, elles se relaient */
      var ix = vx + fl + 3, iw = vw - 2 * fl - 6, iy = vy + 8, ih = vh - 16, cw = iw / NC, chh = ih / NR, rb = mob ? 4.8 : 6, nF = Math.round(N * frac), nR = Math.min(nF, Math.max(Math.round(N * xn / c0), r >= TL.r0 ? 1 : 0)), E = [], M = st.mem, M2 = {}, kr = 1 - Math.exp(-7 * st.dt), HL = [];
      function pos(id, tx, ty2, x0, y0){ var q = M[id] || [x0 == null ? tx : x0, y0 == null ? ty2 : y0]; return [D.lerp(q[0], tx, kr), D.lerp(q[1], ty2, kr)]; }
      for (i = 0; i < N; i++){ var s = ((PERM[i] - Math.floor(st.sh)) % N + N) % N, goal = s < nR ? 1 : 0; st.b[i] = r >= 90 && st.dt === 0 ? goal : D.clamp(st.b[i] + (goal ? 1 : -1) * st.dt / 0.4, 0, 1);
        var b = st.b[i], col = i % NC, row = Math.floor(i / NC), bxx = ix + (col + 0.5) * cw + (X.hs(i, 3) - 0.5) * 5, byy = iy + (row + 0.5) * chh + (X.hs(i, 4) - 0.5) * 5, w1 = Math.sin(st.T * 1.1 + i * 2.4) * 2.4, w2 = Math.cos(st.T * 0.9 + i * 1.7) * 2.4, an = i * 2.4 + 0.5 * Math.sin(st.T * 0.5 + i * 1.9), hx = Math.cos(an) * rb * 0.86, hy = Math.sin(an) * rb * 0.86;
        if (b > 0.3){ var q0 = M["m" + i]; [1, -1].forEach(function(sg){ var id = "b" + i + sg, P = pos(id, bxx + sg * (cw * 0.25 + w1 * 0.6), byy + sg * chh * (i % 2 ? 0.24 : -0.24) + w2 * sg, q0 && q0[0] + sg * hx, q0 && q0[1] + sg * hy); E.push({id:id, x:P[0], y:P[1], m:1, c:[[0, 0, rb]], k:sg > 0 || A2 ? 1 : 2}); }); if (b < 1 && goal) HL.push([bxx, byy, 1 - b]); }
        else { var qa = M["b" + i + 1], qb = M["b" + i + -1], P = pos("m" + i, bxx + w1, byy + w2, qa && qb && (qa[0] + qb[0]) / 2, qa && qb && (qa[1] + qb[1]) / 2); E.push({id:"m" + i, x:P[0], y:P[1], m:1, c:[[hx, hy, rb], [-hx, -hy, rb]], k:0}); } }
      X.sep(E, 2.4, 16, X.inRect(vx + fl + 2, vy + 4, vx + vw - fl - 2, vy + vh - 4));
      if (nR <= 4 || r < TL.r0 + 1) HL.forEach(function(h){ D.glow(ctx, h[0], h[1], 26, "#ffb040", 0.75 * Math.sin(Math.PI * Math.min(1, h[2] * 1.4))); });
      var i0 = PERM.indexOf(0), hq = r - TL.r0; if (nR && hq > 0 && hq < 1.1) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = Math.sin(Math.PI * Math.min(1, hq / 1.1)); ctx.strokeStyle = "#e08a1e"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(ix + (i0 % NC + 0.5) * cw, iy + (Math.floor(i0 / NC) + 0.5) * chh, 15 + 6 * D.ease(hq / 0.6), 0, 6.2832); ctx.stroke(); ctx.restore(); });
      E.forEach(function(e){ M2[e.id] = [e.x, e.y]; e.c.forEach(function(z){ boule(ctx, e.x + z[0], e.y + z[1], z[2], ["#2f6fc4", "#e0862a", "#1f9a72"][e.k]); }); }); st.mem = M2; st.E = E;
      [vx, vx + vw - fl].forEach(function(fx2){ D.box(ctx, fx2, vy - 5, fl, vh + 10, "#cdd5df", 4); D.raw(ctx, function(){ [0.12, 0.5, 0.88].forEach(function(q){ ctx.fillStyle = "#7d8a9b"; ctx.beginPath(); ctx.arc(fx2 + fl / 2, vy - 5 + (vh + 10) * q, 2.6, 0, 6.2832); ctx.fill(); }); }); });
      /* équation avec les entités */
      var ey = sy + sh - 20, ex = vx + (mob ? 20 : 48); function ent(kind, x0){ if (kind === "A"){ boule(ctx, x0, ey, 6.5, "#2f6fc4"); boule(ctx, x0 + 11, ey, 6.5, "#2f6fc4"); return 24; } boule(ctx, x0, ey, 6.5, kind === "B" ? "#e0862a" : "#1f9a72"); return 13; }
      ex += ent("A", ex) - 2; ex += D.T(ctx, "A", ex, ey, {s:16, w:800, c:CA, a:"left"}) + 9; ex += D.T(ctx, "⇌", ex, ey, {s:19, w:800, a:"left"}) + 10; if (A2) ex += D.T(ctx, "2", ex, ey, {s:16, w:800, a:"left"}) + 11; else ex += 5; ex += ent("B", ex) - 3; ex += D.T(ctx, "B", ex, ey, {s:16, w:800, c:CB, a:"left"}) + 8; if (!A2){ ex += D.T(ctx, "+", ex, ey, {s:16, w:800, a:"left"}) + 14; ex += ent("C", ex) - 3; D.T(ctx, "C", ex, ey, {s:16, w:800, c:CC, a:"left"}); }
      /* jauge verticale : Q monte vers Kc (échelle logarithmique) */
      var gx0 = vx + vw + (mob ? 20 - 4 * X.nar(W) : 30), gyb = sy + sh - 26, gyt = sy + 50, yK = gyt + 26; function yQ(l){ return D.clamp(yK - l / 4 * (gyb - yK), gyt, gyb); }
      G.g = [gx0 - 9, gyt, W - 20, yK + 14];
      D.raw(ctx, function(){ D.rr(ctx, gx0 - 6, gyt, 12, gyb - gyt, 6); ctx.fillStyle = dk ? "#1f2a3a" : "#e4e9f0"; ctx.fill(); });
      var yq = Q > 0 ? yQ(Math.log10(Q / K)) : gyb - 4, qc = eqd ? D.GREEN : D.ORANGE; D.raw(ctx, function(){ D.rr(ctx, gx0 - 6, yq, 12, gyb - yq, 6); ctx.fillStyle = eqd ? (dk ? "#2f9e78" : "#8fd0b7") : (dk ? "#b57a2a" : "#f3c98a"); ctx.fill(); });
      D.line(ctx, [[gx0 - 12, yK], [gx0 + 14, yK]], D.INK, 2.6); D.T(ctx, "K_c", gx0 + 18, yK - 9, {s:16, w:800, a:"left"}); D.T(ctx, X.sg(K, 2), gx0 + 18, yK + 9, {s:14, w:700, a:"left", c:D.MUT});
      X.dot(ctx, gx0, yq, qc, 7); var qty = Math.max(yq, yK + 36); D.T(ctx, "Q", gx0 + 18, Math.min(qty, gyb - 14), {s:16, w:800, a:"left", c:qc}); D.T(ctx, eqd ? "= K_c" : X.sg(Q, 2), gx0 + 18, Math.min(qty, gyb - 14) + 18, {s:14, w:700, a:"left", c:qc});
      /* ---- tableau ICE ---- */
      var ty0 = sy + sh + 8, th = 104; D.card(ctx, 10, ty0, W - 20, th);
      var cols = A2 ? [0.55, 0.83] : mob ? [0.40, 0.63, 0.86] : [0.44, 0.66, 0.88], X1 = function(q){ return 10 + (W - 20) * q; }, y0 = ty0 + 15, dy = 25, ts = mob ? 14 : 16, hd = A2 ? [["[A]", CA], ["[B]", CB]] : [["[A]", CA], ["[B]", CB], ["[C]", CC]];
      D.T(ctx, "en mol/L", 24, y0, {s:12, w:700, c:D.MUT, a:"left"}); hd.forEach(function(q, j){ D.T(ctx, q[0], X1(cols[j]), y0, {s:ts, w:800, c:q[1]}); });
      ["Initial", "Changement", "Équilibre"].forEach(function(l, j){ var yy = y0 + 23 + j * dy; D.raw(ctx, function(){ if (j === 2){ D.rr(ctx, 16, yy - 12, W - 32, 24, 6); ctx.fillStyle = dk ? "rgba(79,208,160,.14)" : "#e8f5ef"; ctx.fill(); } }); var s2 = mob ? (A2 ? 13 : 12) : 14; D.T(ctx, l.charAt(0), 24, yy, {s:s2 + 2, w:800, c:D.INK, a:"left"}); D.T(ctx, l.slice(1), 24 + D.tw(ctx, l.charAt(0), s2 + 2, 800), yy + 0.5, {s:s2, w:600, c:D.MUT, a:"left"}); });
      var sx = X.sg(xd, n), sB = X.sg(Bd, n), cz = X.sg(c0, 2), num = r >= TL.x, RW = [[cz].concat(A2 ? ["0"] : ["0", "0"]), r >= TL.C ? (num && !tot ? ["−" + sx].concat(A2 ? ["+" + sB] : ["+" + sx, "+" + sx]) : ["− x"].concat(A2 ? ["+ 2x"] : ["+ x", "+ x"])) : [], r >= TL.E ? (num ? [X.sg(Ad, zA)].concat(A2 ? [sB] : [sx, sx]) : [cz + " − x"].concat(A2 ? ["2x"] : ["x", "x"])) : []];
      RW.forEach(function(R, j){ R.forEach(function(v, q){ var z = ts, mx = (W - 20) * (A2 ? 0.27 : mob ? 0.205 : 0.21); while (z > 11 && D.tw(ctx, v, z, 800) > mx) z -= 0.5; D.T(ctx, v, X1(cols[q]), y0 + 23 + j * dy, {s:z, w:800, c:j === 2 ? hd[q][1] : D.INK}); }); });
      /* ---- calculs ---- */
      var gy = ty0 + th + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var fs = mob ? 13 : 15, L = [], ph = A2 ? "(2x)²" : "x²", Kp = K * 0.0821 * T.value;
      function l1(d){ return [["K_c = " + ph + " ÷ " + d + " = (" + (A2 ? sB : sx) + ")² ÷ " + X.sg(Ad, zA) + " = "], [X.sg(K, 2), D.GREEN]]; }
      if (r >= TL.l1) L.push(l1(tot || X.segW(ctx, l1("(c₀ − x)"), 11) > W - 48 ? "[A]" : "(c₀ − x)"));
      if (r >= TL.l2) L.push([["en négligeant x : x ≈ " + (A2 ? "½" : "") + "√(K_c·c₀) = " + X.sg(xad, na)]]);
      if (r >= TL.l4) L.push(ok5 ? [["x/c₀ < 5 % : approximation permise, écart " + ecT(gd), D.GREEN]] : [[xad >= c0 ? "x/c₀ > 5 % : interdite, on trouve x " + (xad > c0 ? "> c₀ !" : "= c₀ !") : "x/c₀ > 5 % : approximation interdite, écart " + ecT(gd), D.RED]]);
      L.forEach(function(q, j){ var z = fs; while (z > 11 && X.segW(ctx, q, z) > W - 48) z -= 0.5; X.seg(ctx, q, 24, gy + 19 + j * 25, z, "left"); });
      /* part de A transformée : x/c₀ sur une barre de longueur c₀, limite des 5 % */
      if (st.kp && r >= TL.l4 && !demo.on) [[["K_p = K_c·(RT)^{Δn}, avec Δn = 2 − 1 = 1"]], [["= " + X.sg(K, 2) + " × (0,0821 × " + T.value + ")¹ = "], [X.sg(Kp, 2) + " atm", D.BLUE]]].forEach(function(q, j){ var z = fs; while (z > 11 && X.segW(ctx, q, z) > W - 48) z -= 0.5; X.seg(ctx, q, 24, gy + 98 + j * 23, z, "left"); });
      else if (L.length && r >= TL.chip) D.raw(ctx, function(){ var bl = 24, br = W - 24, yy = gy + gh - 40, x5 = D.lerp(bl, br, 0.05), cc = ok5 ? (dk ? "#4fd0a0" : D.GREEN) : (dk ? "#ff8a7e" : D.RED);
        D.rr(ctx, bl, yy, br - bl, 12, 6); ctx.fillStyle = dk ? "#1f2a3a" : "#e4e9f0"; ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = cc; ctx.fillRect(bl, yy, (br - bl) * frac, 12); ctx.restore();
        var ink = dk ? "#e6edf7" : D.INK, mu = dk ? "#a9b6c9" : D.MUT; D.line(ctx, [[x5, yy - 5], [x5, yy + 17]], ink, 2.2); D.T(ctx, "limite 5 %", Math.max(bl, x5 - 8), yy + 25, {s:13, w:800, c:ink, a:"left"}); D.T(ctx, "c₀ (100 %)", br, yy + 25, {s:13, w:700, c:mu, a:"right"}); var xw = D.lerp(bl, br, frac); D.T(ctx, "x", Math.max(bl + 5, (bl + xw) / 2) + (Math.abs((bl + xw) / 2 - x5) < 9 ? (xw > x5 + 12 ? 10 : -4) : 0), yy - 9, {s:14, w:800, c:cc}); });
      if (r < Math.max(TL.l1, TL.chip) && !(L.length && TL.chip < TL.l1)){   /* pendant la réaction : les concentrations se tracent ; le graphe se réduit quand le calcul commence */
        var tf = (TL.r1 - TL.r0) / (TL.l1 - TL.r0), ut = X.u(r, TL.r0, TL.l1), gr = D.ease(X.u(r, TL.l1, TL.l1 + 0.5)), LR = function(a, b){ return D.lerp(a, b, gr); }, ym = Math.max(1.08, 1.1 * nb * frac), g = X.plot(ctx, {L:LR(50, W * 0.5), R:W - (A2 ? 62 : 72), T:LR(gy + 32, gy + 66), B:gy + gh - LR(24, 16), x0:0, x1:1, y0:0, y1:ym, xt:[0.25, 0.5, 0.75, 1].map(function(v){ return [v]; }), yt:[[0, "0"], [1, "c₀"]], yl:gr > 0 ? null : "concentrations", ylx:24});
        function av(q){ q = Math.min(1, q / tf); return (1 - Math.exp(-4.2 * q)) / (1 - Math.exp(-4.2)); }
        if (eqd){ D.line(ctx, [[g.X(tf), g.T], [g.X(tf), g.B]], D.GREEN, 1.3, [4, 4]); if (gr <= 0) D.T(ctx, "équilibre : palier", g.R, g.T - 14, {s:13, w:800, c:D.GREEN, a:"right"}); }
        if (gr <= 0) D.T(ctx, "temps", g.R, g.B + 13, {s:13, w:700, c:D.INK, a:"right"});
        [[CA, function(q){ return 1 - frac * q; }, "[A]"], [CB, function(q){ return nb * frac * q; }, A2 ? "[B]" : "[B], [C]"]].forEach(function(q){ var P = []; for (var j = 0; j <= 50; j++){ var uu = ut * j / 50; P.push([g.X(uu), g.Y(Math.min(ym, q[1](av(uu))))]); } if (ut > 0) D.line(ctx, P, q[0], 3); var e2 = P[50]; X.dot(ctx, e2[0], e2[1], q[0], 5); q.y = e2[1]; q.x = e2[0]; });
        var yA = g.Y(1 - frac * pr), yB = g.Y(Math.min(ym, nb * frac * pr)), xe = g.X(ut); if (Math.abs(yA - yB) < 17){ var md = (yA + yB) / 2, sg = yA <= yB ? 1 : -1; yA = md - 8.5 * sg; yB = md + 8.5 * sg; }
        D.T(ctx, "[A]", xe + 11, yA, {s:14, w:800, c:CA, a:"left", halo:X.halo(ctx)}); D.T(ctx, A2 ? "[B]" : "[B]=[C]", xe + 11, Math.min(yB, g.B - 8), {s:A2 ? 14 : 12, w:800, c:CB, a:"left", halo:X.halo(ctx)}); }
      /* ---- lectures ---- */
      ro.set(0, r >= TL.x ? X.htm(sx) + " mol/L" : "—"); ro.set(1, r >= TL.l2 ? X.htm(X.sg(xad, na)) + " mol/L" : "—"); ro.set(2, r >= TL.l4 ? ecT(gd) : "—"); ro.set(3, r >= TL.chip ? pc(frac) + " %" : "—"); ro.set(4, r >= TL.l4 ? X.htm(X.sg(Kp, 2)) : "—");
      if (r < TL.l4) nt.set(eqd ? "À l’équilibre, Q = K<sub>c</sub>. On peut calculer x, puis comparer x à c₀." : "Q &lt; K<sub>c</sub> : A se transforme. Le tableau donne les concentrations en fonction de x.", "");
      else nt.set((ok5 ? "x/c₀ &lt; 5 % : l’approximation c₀ − x ≈ c₀ est valable (" + (A2 ? "x ≈ ½√(K<sub>c</sub>·c₀)" : "x ≈ √(K<sub>c</sub>·c₀)") + ")." : "x/c₀ ≥ 5 % : l’approximation n’est plus valable, on résout l’équation du second degré " + (A2 ? "4x² + K<sub>c</sub>·x − K<sub>c</sub>·c₀ = 0" : "x² + K<sub>c</sub>·x − K<sub>c</sub>·c₀ = 0") + "." + (frac > 0.9 ? " La réaction est presque totale." : "")) + " Le réacteur montre 40 molécules A au départ" + (nF === 0 ? ", trop peu pour en voir une transformée (moins de 1 sur 40)" : "") + " (Δn = 1 pour ces deux équilibres). K<sub>p</sub> = K<sub>c</sub>·(RT)<sup>Δn</sup> = " + X.htm(X.sg(K, 2)) + " × (0,0821 × " + T.value + ")<sup>1</sup> = " + X.htm(X.sg(Kp, 2)) + ", pressions en atm. K<sub>c</sub> et T se règlent séparément ici ; en réalité, K<sub>c</sub> dépend de T." + (tot ? " x est si proche de c₀ que [A] est calculée avec x non arrondi." : ""), ok5 ? "ok" : "warn");
    }
    k.draw(render);
    var CF = [[-1, -3], [-1, -1]], Q0 = [1.6, 1.2], DUR = [13, 11.4];
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (st.r >= st.tl.r1) st.sh += dt * 0.3; else st.sh = 0;
      if (demo.on){ st.t += dt; var i = st.t < DUR[0] ? 0 : 1, u = i ? st.t - DUR[0] : st.t; if (i && u > DUR[1]){ st.t = 0; i = 0; u = 0; } if (st.cfg !== i){ st.cfg = i; ty.set("A2B"); lc.set(CF[i][0]); lk.set(CF[i][1]); T.set(298); }
        st.tl = i ? TB : TA; st.r = Math.max(0, u - Q0[i]); st.msg = u < Q0[i] ? (i ? "Et si K_c est 100 fois plus grande ?" : "A ⇌ 2 B : combien de A réagit ?") : null; }
      else if (st.play){ st.r += dt; if (st.r > TA.fin) st.play = false; }
      render(); }).play();
  }
});
