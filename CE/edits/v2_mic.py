f='src/michaelis.js'; s=open('src-v1/michaelis.js',encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
R('D.demo(k, function(){ st.t = 0; });','D.demo(k, function(){ st.t = 0; st.F0 = true; });')
R('st = {t:0, T:0, F:0.03','st = {M:{}, F0:true, t:0, T:0, F:0.03')
R('st.msg = null; st.key = null; }','st.msg = null; st.key = null; st.F0 = true; }')
# inhibiteur compétitif : même hexagone que S, barré d'un trait clair
cut('    function hexa(','    function tri(','''    function hexa(ctx, x, y, r, col, a, bar){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= a == null ? 1 : D.clamp(a, 0, 1); ctx.beginPath(); for (var i = 0; i < 6; i++){ var g = i * Math.PI / 3; ctx[i ? "lineTo" : "moveTo"](x + Math.cos(g) * r, y + Math.sin(g) * r); } ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, D.shade(col, 0.4)], [0.5, col], [1, D.shade(col, -0.25)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.42); ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke();
      if (bar){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = Math.max(1.8, r * 0.3); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y); ctx.lineTo(x + r * 0.42, y); ctx.stroke(); } ctx.restore(); }); }
''')
R('Tp = TB / th, dk2 = dk;','Tp = TB / th, mc = io > 0 ? 3 : 1;   /* avec un inhibiteur compétitif : trois tours pour un séjour de I, trois fois plus long (mêmes parts de temps) */')
R('st.F = fr(st.F + st.dt / Tp);','st.F = fr(st.F + st.dt / Tp / mc);')
cut('      function n1(x){','      c.clear();','''      function net(t){ return t.indexOf(",") < 0 ? t : t.replace(/0+$/, "").replace(/,$/, ""); } function n1(x){ return x > 0 && x < 0.95 ? X.sg(x, 2) : net(X.fx(x, 1)); } function n2(x){ return net(X.fx(x, 2)); }
      var dV, sV; for (dV = 1; dV < 6; dV++){ sV = net(X.fx(Va, dV)); if (Math.abs(+sV.replace(",", ".") - Va) < 0.02 && n1(+sV.replace(",", ".") * Sv / (Ka + Sv)) === n1(v)) break; }   /* V_max′ : assez de chiffres pour que l’opération écrite redonne v */
''')
cut('      for (i = 0; i < N; i++){ var ph = fr(','      var demi = ','''      for (i = 0; i < N; i++){ var pz = fr(st.Z + PZ[i] / N), x = fr(st.F + PM[i] / N) * mc, c1 = 1 - io, fi = mc * c1, e = {A:pz < i2, pz:pz, S:false, I:false, tl:0, ts:9, tb:9, ti:9, tr:9};
        if (x < fi){ var kc = Math.min(mc - 1, Math.floor(x / c1)), y = x - kc * c1; e.S = y < th; e.tl = y * Tp; if (!e.S) e.ts = (y - th) * Tp; e.tb = (c1 - y + (kc === mc - 1 ? mc * io : 0)) * Tp; } else { e.I = io > 0; e.ti = (x - fi) * Tp; e.tr = (mc - x) * Tp; e.ts = li * Tp + e.ti; e.tb = e.tr; }
        e.Ar = fr(pz - e.ts / 7) < i2; if (e.S) nl++; EN.push(e); }
''')
R('- Ka) < 0.051 && !(I0 && md === "n" && false), sature','- Ka) < 0.051, sature')
R('small = md === "c" ? [','small = md === "c" ? (th > 1.5 * io ? ["µmol/(L·min) · V_{max} inchangée, K_{m}′ = " + n2(Ka) + " mmol/L", "V_{max} inchangée, K_{m}′ = " + n2(Ka) + " mmol/L", "V_{max} inchangée, K_{m}′ = " + n2(Ka)] : [')
R('"I prend la place de S : K_{m}′ = " + n2(Ka)] :','"I prend la place de S : K_{m}′ = " + n2(Ka) + " mmol/L", "I prend la place de S : K_{m}′ = " + n2(Ka)]) :')
R('enzymes bloquées : V_{max}′ = " + n1(Va), "enzymes bloquées : V_{max}′ = " + n1(Va)]','enzymes bloquées : V_{max}′ = " + sV, "enzymes bloquées : V_{max}′ = " + sV]')
R(': presque tous les sites occupés"]',': presque tous les sites occupés", "v = " + n1(v) + " : sites presque tous pris"]')
R(' + " : " + nl + " sites sur 12 occupés"]',' + " : " + nl + " sites sur 12 occupés", "v = V_{max}/2 = " + n1(v) + " : " + nl + " sites sur 12"]')
cut('      var msg = st.msg ||','      var nS = ','''      var msg = st.msg || (I0 ? (md === "c" ? (th > 1.5 * io ? ["Beaucoup de substrat : S l’emporte sur I", "S l’emporte sur I"] : ["L’inhibiteur occupe le site actif", "I occupe le site actif"]) : ["L’inhibiteur se fixe ailleurs et bloque l’enzyme", "I se fixe ailleurs et bloque l’enzyme", "I se fixe ailleurs et bloque"]) : demi ? ["La moitié des sites sont occupés", "Moitié des sites occupés"] : th > 0.9 ? ["Enzymes saturées : S fait la queue", "Saturation : S fait la queue"] : ["Plus de substrat, plus de sites occupés", "Plus de S, plus de sites occupés"]);
      X.msg(ctx, st.M, msg, W, sy + 20, D.INK, st.T, st.F0); st.F0 = false;
''')
cut('        if (e.S){ var cvr','        if (e.A) tri(','''        var LV = 0.25, tx = e.S ? e.tl - (TB - LV) : e.ts + LV, sort = tx > 0 && tx < 1.05;   /* le produit quitte le site avant que le substrat suivant n’y entre */
        if (e.S && tx <= 0){ var cvr = e.A ? 0 : D.ease(X.u(e.tl, TB * 0.48, TB * 0.76)); if (cvr > 0 && cvr < 1) D.raw(ctx, function(){ D.glow(ctx, sx, sY, Rr * 0.95, "#ffcf6b", 0.8 * Math.sin(Math.PI * cvr)); }); hexa(ctx, sx, sY, rs, cvr > 0.5 ? CP : CS, 1); }
        if (e.I){ var ui = D.ease(e.ti / 0.3), uo2 = D.ease(X.u(0.3 - e.tr, 0, 0.3)); hexa(ctx, D.lerp(w0[0] + 4, sx, ui) - Rr * 0.7 * uo2, D.lerp(w0[1], sY, ui) - Rr * 1.1 * uo2, rs, CI, Math.min(1, 0.3 + e.ti / 0.3) * (1 - uo2), true); }
''')
cut('        if (e.tb < 0.5 && !(io > 0','      /* légende */','''        if (e.tb < 0.5){ u = 1 - e.tb / 0.5; var p0 = e.sl != null ? wp(e.sl) : [w0[0] + Rr * 0.12, w0[1] - 3], ap = e.sl != null ? 1 : Math.min(1, u * 3), Q = u < 0.76 ? [D.lerp(p0[0], w0[0], D.ease(u / 0.76)), D.lerp(p0[1], w0[1], D.ease(u / 0.76))] : [D.lerp(w0[0], sx, (u - 0.76) / 0.24), D.lerp(w0[1], sY, (u - 0.76) / 0.24)]; hexa(ctx, Q[0], Q[1], rs, CS, ap); }
        if (sort){ u = tx / 1.05; var uo = 1 - Math.pow(1 - u, 2.6); hexa(ctx, sx - Rr * 0.8 * uo, sY - Rr * 1.22 * uo, rs, (e.S ? e.A : e.Ar) ? CS : CP, 1 - Math.pow(u, 3)); } });
''')
cut('      var ly = sy + sh - 16, lx = 24','      /* ---- graphe ---- */','''      var ly = sy + sh - 16, lx = 24, fz = mob ? 12.5 : 14, LS = I0 ? [["enzyme", "substrat S", "produit P", "inhibiteur I"], ["enzyme", "S", "P", "inhibiteur I"], ["enz.", "S", "P", "inhib. I"]] : [["enzyme", "substrat S", "produit P"]], tw = 0, LG = null;
      LS.some(function(g){ LG = g; tw = g.reduce(function(m, q){ return m + D.tw(ctx, q, fz, 700) + 20; }, 0); return tw + 9 * (g.length - 1) <= W - 50; });   /* libellés complets s’ils tiennent à la largeur mesurée */
      var gp = Math.min(24, (W - 50 - tw) / Math.max(1, LG.length - 1));
      LG.forEach(function(g, j){ if (j === 0) enzyme(ctx, lx + 7, ly, 8, false, 0); else if (j === 3 && md === "n") tri(ctx, lx + 7, ly, 7); else hexa(ctx, lx + 7, ly, 7, [0, CS, CP, CI][j], 1, j === 3); D.T(ctx, g, lx + 19, ly, {s:fz, w:700, a:"left"}); lx += 20 + D.tw(ctx, g, fz, 700) + gp; });
''')
R('yl:mob ? "v" : "v (µmol/(L·min))"','yl:"v (µmol/(L·min))"')
R('"V_{max}′ = " + n1(Va), a.R - 2','"V_{max}′ = " + sV, a.R - 2')
R('if (st.km > 0.01 && Ka <= 30){','var OB = [[a.X(Sv) - 9, a.Y(v) - 9, a.X(Sv) + 9, a.Y(v) + 9]]; if (st.km > 0.01 && Ka <= 30){')
R('D.T(ctx, tl, kx, a.B - a.Y(Va / 2) < 26','OB.push([kx, a.B - 40, kx + D.tw(ctx, tl, 14, 800), a.B], [a.X(Ka) - 8, a.Y(Va / 2) - 6, a.X(Ka) + 8, a.B]); D.T(ctx, tl, kx, a.B - a.Y(Va / 2) < 26')
R('if (a.B - a.Y(Va / 2) > 42){','if (a.B - a.Y(Va / 2) > 42){ OB.push(hx + hw > a.R ? [a.X(Ka) - 10 - hw, a.Y(Va / 2) - 20, a.X(Ka) - 10, a.Y(Va / 2)] : [hx, a.Y(Va / 2) + 3, hx + hw, a.Y(Va / 2) + 24]);')
cut('        if (I0){ var gxs = 9.5','        X.dot(ctx, a.X(Sv), a.Y(v), D.INK, 7); }','''        if (I0){ var tsi = "sans inhibiteur", wsi = D.tw(ctx, tsi, 12.5, 800), CSI = [], px; for (px = a.L + 30; px < a.R - wsi; px += 12) [15, -13, 20, -17].forEach(function(dy){ CSI.push([px, a.Y(f0(a.ix(px + wsi / 2))) + dy]); }); CSI.sort(function(p, q){ return Math.abs(p[0] - a.X(9)) - Math.abs(q[0] - a.X(9)); }); for (px = a.L + 6; px < a.X(9); px += 6) CSI.push([px, a.Y(VM) + 11]);
          OB.push([a.R - 95, a.Y(VM) - 20, a.R, a.Y(VM) + 1], [a.L, a.Y(VM) - 2, a.R, a.Y(VM) + 2]); if (md === "n") OB.push([a.R - 95, a.Y(Va) - 20, a.R, a.Y(Va) + 1], [a.L, a.Y(Va) - 2, a.R, a.Y(Va) + 2]);
          var ps = X.place(CSI, wsi, 12.5, [X.pts(a, f0, 0, 30, 60), X.pts(a, f1, 0, 30, 60)], OB, [a.L, a.T - 4, a.R, a.B]); D.T(ctx, tsi, ps[0], ps[1], {s:12.5, w:800, c:D.MUT, a:"left", halo:hal, hw:4}); }
''')
R('x0 = -Math.max(1.35 / KM, 0.24 * x1), g0','x0 = -Math.max(1.35 / KM, 0.1 * x1), g0')
cut('        D.T(ctx, "1/V_{max}" +','      /* calculs */','''        /* étiquettes : −1/K_m à gauche du point et au-dessus de l’axe, 1/V_max plus haut */
        var t1 = "−1/K_{m}" + (md === "c" && I0 ? "′" : ""), w1 = D.tw(ctx, t1, 14, 800), xk = a.X(-1 / Ka) - 7, y1k = a.Y(0) - 12, t2 = "1/V_{max}" + (md === "n" && I0 ? "′" : ""), w2 = D.tw(ctx, t2, 14, 800), y2k = Math.min(a.Y(1 / Va) - 10, y1k - (a.X(0) - 9 - w2 < xk ? 19 : 0)), OI = [[xk - w1, y1k - 9, xk, y1k + 9], [a.X(0) - 9 - w2, y2k - 9, a.X(0) - 9, y2k + 9]];
        D.T(ctx, t1, xk, y1k, {s:14, w:800, c:co, a:"right", halo:hal, hw:5}); D.T(ctx, t2, a.X(0) - 9, y2k, {s:14, w:800, c:cr, a:"right", halo:hal, hw:5});
        if (I0){ var ti2 = "sans inhibiteur", wi = D.tw(ctx, ti2, 12.5, 800), CI2 = [], qx; for (qx = a.R - wi - 6; qx > a.X(0) + 8; qx -= 12) [15, 20, -14, -19].forEach(function(dy){ CI2.push([qx, a.Y(g0(a.ix(qx + wi / 2))) + dy]); });
          var pi2 = X.place(CI2, wi, 12.5, [X.pts(a, g0, -1 / KM, x1, 20), X.pts(a, g1, -1 / Ka, x1, 20), [[a.L, a.Y(0)], [a.R, a.Y(0)]]], OI.concat([[a.X(1 / Sv) - 9, a.Y(1 / v) - 9, a.X(1 / Sv) + 9, a.Y(1 / v) + 9]]), [a.L, a.T - 4, a.R, a.B]); D.T(ctx, ti2, pi2[0], pi2[1], {s:12.5, w:800, c:D.MUT, a:"left", halo:hal, hw:4}); } }
''')
R('a = X.plot(ctx, {L:58, R:W - 28, T:gy + 34, B:gy + gh - 84, x0:x0','x0 = Math.min(x0, -(1 / KM) - (D.tw(ctx, "−1/K_{m}", 14, 800) + 14) / (W - 86) * (x1 + 1.6 / KM)); y0 = -0.07 * yt; a = X.plot(ctx, {L:58, R:W - 28, T:gy + 34, B:gy + gh - 84, x0:x0')
cut('      var LL = [[["v = "','      X.lines(ctx, LL','''      var vf = "V_{max}" + (md === "n" && I0 ? "′" : "") + "[S] ÷ (K_{m}" + (md === "c" && I0 ? "′" : "") + " + [S]) = ", vo = sV + " × " + n1(Sv) + " ÷ (" + n2(Ka) + " + " + n1(Sv) + ") = ", vr = [n1(v), I0 ? cr : cv], LL = [{a:[[["v = " + vf + vo], vr], [["v = " + vo], vr]]}, null], ko = n1(KM) + " × (1 + " + n2(I) + ") = ", vk = n1(VM) + " ÷ (1 + " + n2(I) + ") = ";
      LL[1] = I0 ? (md === "c" ? {a:[[["K_{m}′ = K_{m}(1 + [I]/K_{i}) = " + ko], [n2(Ka) + " mmol/L", co]], [["K_{m}′ = " + ko], [n2(Ka) + " mmol/L", co]]]} : {a:[[["V_{max}′ = V_{max} ÷ (1 + [I]/K_{i}) = " + vk], [sV, cr]], [["V_{max}′ = " + vk], [sV, cr]]]}) : demi ? [["[S] = K_{m} : v est la moitié de V_{max}", co]] : th < 0.12 ? {a:[[["[S] petite devant K_{m} : v ≈ proportionnelle à [S]", D.MUT]], [["[S] ≪ K_{m} : v ≈ proportionnelle à [S]", D.MUT]], [["[S] ≪ K_{m} : v proportionnelle à [S]", D.MUT]]]} : sature || th > 0.9 ? {a:[[["[S] grande devant K_{m} : v ne dépend presque plus de [S]", D.MUT]], [["[S] ≫ K_{m} : v ne dépend presque plus de [S]", D.MUT]], [["[S] ≫ K_{m} : v presque constante", D.MUT]]]} : {a:[[["part des sites occupés : [S] ÷ (K_{m} + [S]) = " + X.fx(th * 100, 0) + " %", D.MUT]], [["sites occupés : [S] ÷ (K_{m} + [S]) = " + X.fx(th * 100, 0) + " %", D.MUT]], [["sites occupés : " + X.fx(th * 100, 0) + " %", D.MUT]]]};
''')
R('ro.set(0, X.fx(v, 1) + ','ro.set(0, (v < 0.95 ? n1(v) : X.fx(v, 1)) + '); R('X.fx(Va, 1) + " µmol','(net(X.fx(Va, 1)) === sV ? X.fx(Va, 1) : sV) + " µmol')
R('Non compétitif : I se fixe sur un autre site, avec ou sans S.','Non compétitif (cas idéal : même K<sub>i</sub> avec ou sans S) : I se fixe sur un autre site.')
i=s.index('    function drive(t){')
s=s[:i]+'''    /* démo : monter au plafond (V_max), revenir à la moitié (K_m), puis inhibiteur compétitif, non compétitif et double inverse */
    var TD = 31.6;
    function drive(t){ var x, m = null; vm.set(60); km.set(2); ci.set(2); mode.set(t < 27 ? "d" : "i"); inh.set(t < 14.2 ? "0" : t < 22.8 ? "c" : "n"); st.tr = 0; st.hit = 30; st.sat = X.u(t, 4.7, 5.3); st.km = X.u(t, 8.6, 9.1); st.key = null;
      if (t < 7.4){ x = g(0.2, 30, Math.pow(X.u(t, 0.2, 5), 1.7)); st.hit = x; st.key = t < 4.9 ? "monte" : "sat"; m = t < 2 ? ["Plus de substrat : toujours plus vite ?", "Plus de S : toujours plus vite ?"] : t < 4.8 ? ["Les sites actifs se remplissent"] : ["Enzymes saturées : v plafonne"]; }
      else if (t < 12.2){ x = g(30, 2, X.u(t, 7.4, 8.5)); st.key = t < 8.6 ? "monte" : null; m = t < 8.8 ? ["Et pour la moitié de V_{max} ?"] : ["6 sites sur 12 : la moitié de V_{max}"]; }
      else if (t < 14.2){ x = g(2, 4, X.u(t, 12.2, 12.8)); st.key = "monte"; m = ["Sans inhibiteur, à [S] = 4 mmol/L", "Sans inhibiteur, [S] = 4 mmol/L"]; }
      else if (t < 22.8){ x = g(4, 30, X.u(t, 18.4, 20.2)); m = t < 18.4 ? ["Inhibiteur compétitif : I occupe le site actif", "Compétitif : I occupe le site actif"] : ["Beaucoup de substrat : S l’emporte sur I", "S l’emporte sur I"]; }
      else if (t < 27){ x = 30; m = ["Non compétitif : I se fixe ailleurs et bloque", "Non compétitif : I se fixe ailleurs"]; }
      else { x = 2; m = ["En double inverse : des droites"]; }
      s.set(x); st.msg = m; }
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; st.F0 = true; } drive(st.t); } else { st.km = 1; st.sat = 1; } render(); st.dt = 0; }).play();
  }
});
'''
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('small = ["[S] = " + n1(Sv) + " mmol/L · " + nl + " site" + (nl > 1 ? "s" : "") + " sur 12 occupé" + (nl > 1 ? "s" : "")];','small = ["[S] = " + n1(Sv) + " mmol/L · sites occupés : " + nl + " sur 12"];')
R(': demi ? [["[S] = K_{m} : v est la moitié',': demi && st.key !== "monte" ? [["[S] = K_{m} : v est la moitié'); R(': th < 0.12 ? {a:',': th < 0.12 && st.key !== "monte" ? {a:'); R(': sature || th > 0.9 ? {a:',': (sature || th > 0.9) && st.key !== "monte" ? {a:')
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('var dV, sV;','var sS = net(X.fx(Sv, 1)), dV, sV;')
s=s.replace('n1(Sv)','sS'); R('sS = net(X.fx(Sv, 1))','sS = net(X.fx(Sv, 1))')
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('if (kx + D.tw(ctx, tl, 14, 800) > a.R) kx','var hau = a.B - a.Y(Va / 2) < 26 && a.B - a.Y(Va) < 40, xm = hau && I0 && md === "n" ? a.R - 14 - D.tw(ctx, "V_{max}′ = " + sV, 14, 800) : a.R;   /* ne pas passer sous « V_max′ » */ if (kx + D.tw(ctx, tl, 14, 800) > xm) kx')
R('D.T(ctx, tl, kx, a.B - a.Y(Va / 2) < 26 && a.B - a.Y(Va) < 40 ? a.Y(Va) - 12 : a.B - 11,','D.T(ctx, tl, Math.max(a.L + 4, kx), hau ? a.Y(Va) - 12 : a.B - 11,')
R('yl:"v (µmol/(L·min))", ylx:22','tx:11, yl:"v (µmol/(L·min))", ylx:22')
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('x > 0 && x < 0.95 ? X.sg(x, 2)','x > 0 && x < 0.995 ? X.sg(x, 2)'); R('v < 0.95 ? n1(v)','v < 0.995 ? n1(v)')
R('tx:11, yl:"v (µmol','tx:11, ty:14, yl:"v (µmol')
# aucune place de S libre sur la sortie du produit
R('q[1] > e[1] - Rr * 1.7 - rs); })) continue;','q[1] > e[1] - Rr * 1.7 - rs) || (fR > 0.8 && Math.hypot(e[0] - Rr * 0.8 - q[0], e[1] - Rr * 1.7 - q[1]) < 1.7 * rs); })) continue;')
s=s.replace('      function wp(j){ return','      window.__NP = [nP, L.R, L.rs];\n      function wp(j){ return',1)
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read(); s=s.replace('      window.__NP = [nP, L.R, L.rs];\n',''); open(f,'w',encoding='utf-8').write(s)
