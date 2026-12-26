f='src/cryo.js'; s=open('src-v1/cryo.js',encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
R('L:334, sol:','L:334, bm:2, sol:'); R('L:127, sol:','L:127, bm:1, sol:'); R('L:195, sol:','L:195, bm:0.45, sol:')
R('DT0 = 6,','DT0 = 3,')
R('Elle ne dépend que du nombre de particules dissoutes, pas de leur nature.','Pour un solvant donné, ΔT<sub>f</sub> ne dépend que du nombre de particules dissoutes, pas de leur nature.')
R('st = {t:0, T:0,','st = {M:{}, F:true, g:1, t:0, T:0,')
R('demo.stop(); st.play = false; st.mot = null; });','demo.stop(); st.play = false; st.mot = null; st.g = 1; st.F = true; });')
R('demo.stop(); st.mot = null; if (tS.value','demo.stop(); st.mot = null; st.F = true; if (tS.value')
R('if (ok.indexOf(so.value) < 0) so.set(ok[0]); }','if (ok.indexOf(so.value) < 0) so.set(ok[0]);\n      bS.el.max = SLV[sl.value].bm; bS.set(bS.value); }   /* au-delà de bm, le soluté cristallise avant le solvant */')
R('st.mem = {}; st.play = false; tS.set(100); }','st.mem = {}; st.play = false; st.g = 1; st.F = true; tS.set(100); }')
R('/* film : descente en 2,1 s, premiers cristaux de la solution à 3,4 s, court arrêt pour lire ΔT_f, puis congélation jusqu\'à 11,5 s */','/* film : descente en 2,1 s, premiers cristaux de la solution à 3,4 s, arrêt sur T_f pendant 1,8 s, puis congélation jusqu\'à 12,2 s */')
R('[4.6, M.tB + 0.015 * (M.tE - M.tB)], [11.5, M.tE]], i; if (w >= 11.5)','[5.2, M.tB + 1e-6], [12.2, M.tE]], i; if (w >= 12.2)')
R('b = 11.5, m, i;','b = 12.2, m, i;')
R('st.play = false; st.drag = true; }','st.play = false; st.g = 1; st.drag = true; } if (st.drag) st.F = true;')
R('pas de soluté : les deux tubes gèlent à " + net(sv.Tf, 1) + " °C"]','pas de soluté : les deux tubes gèlent à " + net(sv.Tf, 1) + " °C", "les deux tubes gèlent à " + net(sv.Tf, 1) + " °C"]')
R('"gèle à " + dg(Tfs) + " °C, pas à " + net(sv.Tf, 1) + " °C"]','"elle gèle à " + dg(Tfs) + " °C, pas à " + net(sv.Tf, 1) + " °C", "gèle à " + dg(Tfs) + " °C, pas à " + net(sv.Tf, 1) + " °C"]')
R('big = [[sv.p.charAt(0).toUpperCase() + sv.p.slice(1) + " : gèle à " + net(sv.Tf, 1) + " °C"]];','var Pn = sv.p.charAt(0).toUpperCase() + sv.p.slice(1), gl = net(sv.Tf, 1) + " °C"; big = {a:[[[Pn + " : gèle à " + gl]], [[Pn + " : " + gl]], [["Solvant pur : " + gl]]]};')
R('big = [[eau ? "Eau pure ou " + nom + " ?" : "Pur ou en solution ?"]];','big = {a:[[[eau ? "Eau pure ou " + nom + " ?" : "Pur ou en solution ?"]], [["Pure ou en solution ?"]]]};')
R('var sh = 262;','var sh = 260, un = ps && xs < 0.0027;   /* un : premiers cristaux, T affichée = T_f */')
cut('      var msg = st.mot ||','      var bx = 24, bw','''      var msg = st.mot || (nul ? ["Deux tubes identiques : même palier", "Deux tubes identiques"] : !pr ? ["Les deux tubes refroidissent dans le bain", "Les deux tubes refroidissent"] : !ps ? [(eau ? "L’eau pure gèle" : "Le solvant pur gèle") + " : palier à " + net(sv.Tf, 1) + " °C", "Le solvant pur gèle"] : un ? ["Premiers cristaux dans la solution"] : ["Les cristaux sont purs : la solution se concentre", "Cristaux purs, solution concentrée", "La solution se concentre"]);
      X.msg(ctx, st.M, msg, W, sy + 20, D.INK, st.T, st.F); st.F = false;
''')
R('tB = bB - 9, rb = tw / 2','tB = bB - 9, CR2 = [[], []], yp = D.lerp(tT + 30, tB, 0.62), rb = tw / 2')
R('var nb = f * L.length; for (i = 0; i < L.length && i < nb; i++) cristal(ctx, L[i][0], L[i][1], d * 0.60 * Math.min(1, D.ease((nb - i) / 1.6) + (f > 0 && i < 2 ? 0.35 : 0)), X.hs(i, 31 + z), dk); G["n" + z] = [L.length, nb];','var nb = Math.max(f * L.length, z ? (ps ? 3.4 * st.g : 0) : (pr && f > 0 ? 1.6 : 0)); for (i = 0; i < L.length && i < nb; i++){ var rc = d * 0.60 * D.ease((nb - i) / 1.6); cristal(ctx, L[i][0], L[i][1], rc, X.hs(i, 31 + z), dk); if (rc > d * 0.4) CR2[z].push([L[i][0], L[i][1], rc]); }')
R('hw = demiL(yy) - re - 4, xx = x + (h1 - 0.5) * 2 * hw + Math.cos(st.T * 0.9 + id * 1.7) * 2.4, m0','hw = demiL(yy) - re - 4, li = yy < yp + re + 3 ? re + 5.5 : 0, sg = h1 < 0.5 ? -1 : 1, xx = x + sg * (li + Math.abs(h1 - 0.5) * 2 * Math.max(0, hw - li)) + Math.cos(st.T * 0.9 + id * 1.7) * 2.4, m0')
R('e.x = D.clamp(e.x, x - hw, x + hw); });','e.x = D.clamp(e.x, x - hw, x + hw); if (e.y < yp + re + 2 && Math.abs(e.x - x) < re + 4.6) e.x = x + (e.x < x ? -1 : 1) * (re + 4.6); });   /* rien derrière la sonde */')
R('D.raw(ctx, function(){ var yp = D.lerp(lv, tB, 0.62); ctx.fillStyle','D.raw(ctx, function(){ ctx.fillStyle')
R('z && ps && xs < 0.05 ? "#ffd27a"','z && un ? "#ffd27a"')
cut('      if (ps || pr){ var yc = sv.haut','      /* étiquettes sous le bain */','''      if (CR2[0].length){ var yc = sv.haut ? lv + 18 : tB - 24, lab = sv.haut && eau ? "glace" : "cristaux", lf = mob ? 12.5 : 14, hw2 = D.tw(ctx, lab, lf, 800) / 2 + 5; D.T(ctx, lab, W / 2, yc, {s:lf, w:800, c:"#3d6a96"});
        /* le trait finit sur le cristal le plus proche */
        [-1, 1].forEach(function(g, z){ var L = CR2[z]; if (!L.length) return; var q = L.slice().sort(function(p, r){ return (g * (p[0] - r[0])) + 1.4 * (Math.abs(p[1] - yc) - Math.abs(r[1] - yc)); })[0], ex = q[0] - g * q[2] * 0.35; D.line(ctx, [[W / 2 + g * hw2, yc], [ex, q[1]]], "rgba(61,106,150,.75)", 1.4); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#cfe0f5" : "#3d6a96"; ctx.beginPath(); ctx.arc(ex, q[1], 2.2, 0, 6.2832); ctx.fill(); }); }); }
''')
R('D.T(ctx, sv.p, cxs[0], ly, {s:X.fit2(ctx, sv.p, W * 0.4, fz), w:800, c:CPu});','var tp = X.pick(ctx, [sv.p, sv.s + " pur"], fz - 1, 800, W * 0.41); D.T(ctx, tp, cxs[0], ly, {s:X.fit2(ctx, tp, W * 0.41, fz), w:800, c:CPu});')
R('kz = 1; while (kz > 0.72 && (wt + wl) * kz > W * 0.46) kz -= 0.03;','kz = 1; if (!nul && (wt + wl) * 0.85 > W * 0.46){ lt = "+ "; wt = D.tw(ctx, lt, fz, 800); } while (kz > 0.72 && (wt + wl) * kz > W * 0.46) kz -= 0.03;')
i=s.index('      var gy = sy + sh + 8, gh'); j=s.index('      /* calculs */',i)
s=s[:i]+'''      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      /* à droite des courbes, une bande libre où ΔT_f reste écrite : les points n’y passent jamais ; fa = courbe de l’essai précédent (démo) */
      var fa = st.fant, pw = W - 76, lr = dg(dT) + " K", LB = fa ? [[sx.s + " : " + lr, sx.s + " " + lr, lr], [fa.n + " : " + dg(fa.dT) + " K", fa.n + " " + dg(fa.dT) + " K", dg(fa.dT) + " K"]] : [["ΔT_{f} = " + lr, lr]], fr = mob ? 13 : 14, mr = pw * (fa ? 0.36 : 0.30), ta = X.pick(ctx, LB[0], fr, 800, mr), tb = fa ? X.pick(ctx, LB[1], fr - 1, 800, mr) : "", zr = nul ? 0 : Math.max(D.tw(ctx, ta, fr, 800), fa ? D.tw(ctx, tb, fr - 1, 800) : 0) + (fa ? 40 : 30);
      var tm = Math.max(M.tE, fa ? fa.m.tE : 0), dr = Math.max(dT, fa ? fa.dT : 0), lo = sv.Tf - Math.max(3.2, 1.72 * dr), hi = sv.Tf + DT0 + 0.5, x1 = tm / 60 / (1 - zr / pw), a = X.plot(ctx, {L:48, R:W - 28, T:gy + 32, B:gy + gh - 82, x0:0, x1:x1, y0:lo, y1:hi, xt:X.ticks(0, x1, mob ? 5 : 8), yt:X.ticks(lo, hi, 6), yl:"T (°C)", ylx:22, xl:"t (min)"}); G.ax = a; G.plot = [a.L, a.T, a.X(tm / 60) + 6, a.B];
      function P(f, t1, n){ var L = []; for (i = 0; i <= n; i++){ var tt = t1 * i / n; L.push([a.X(tt / 60), a.Y(f(tt))]); } return L; }
      var yA = a.Y(sv.Tf), yB = a.Y(Tfs), yG = fa ? a.Y(sv.Tf - fa.dT) : 0, GF = dk ? "#8a97aa" : "#8f9bab";
      X.clipFn(ctx, a, function(){ if (pr) D.line(ctx, [[a.L, yA], [a.R, yA]], D.rgba("#5f6b7a", 0.55), 1.2, [3, 4]); if (ps) D.line(ctx, [[a.L, yB], [a.R, yB]], D.rgba("#1a5fa8", 0.6), 1.2, [3, 4]); if (fa){ D.line(ctx, P(fa.m.Ts, fa.m.tE, 160), GF, 2.4, [7, 5]); D.line(ctx, [[a.X(fa.m.tB / 60), yG], [a.R, yG]], GF, 1.1, [3, 4]); } D.line(ctx, P(M.Tp, t, 160), CPu, 3); if (!nul) D.line(ctx, P(M.Ts, t, 160), CSo, 3.2); });
      var hal = {halo:X.halo(ctx), hw:4.5}, xl = a.X(tm / 60 * 0.74); function et(t, x, y, z, col, al){ D.T(ctx, t, x, y, {s:z, w:800, c:col, a:al, halo:hal.halo, hw:hal.hw}); }
      if (pr) et(X.pick(ctx, [sv.p, "solvant pur", "pur"], 13.5, 800, (a.X(tm / 60) - a.X(M.tB / 60)) * 0.8), xl, yA - 13, 13.5, CPu, "center"); if (ps && !fa) { var ws = D.tw(ctx, "solution", 13.5, 800), xs0 = a.X(M.tB / 60) + 16; et("solution", xs0, Math.min(a.B - 7, a.Y(M.Ts((a.ix(xs0 + ws)) * 60)) + 14), 13.5, CSo, "left"); }
      var xq = a.X(tm / 60) + (fa ? 24 : 16); function fl(x, y, col){ if (y - yA < 6) return; var h = Math.min(7, (y - yA) * 0.4); D.arrow(ctx, x, yA + 1, x, y, col, 2.2, h); D.arrow(ctx, x, y - 1, x, yA, col, 2.2, h); }
      if (fa){ fl(xq - 11, yG, GF); et(tb, xq + 9, ps ? (Math.max(yB, yA + 14) + yG) / 2 + 2 : (yA + yG) / 2, fr - 1, D.MUT, "left"); }
      if (ps && dT > 0.02){ fl(xq, yB, CR); et(ta, xq + 9, yB - yA > 15 ? (yA + yB) / 2 : fa ? yA - 9 : yB + 13, fr, CR, "left"); }
      if (pr) X.dot(ctx, a.X(t / 60), a.Y(Tp), CPu, 5.5); X.dot(ctx, a.X(t / 60), a.Y(Ts), nul ? CPu : CSo, 6.5);
'''+s[j:]
cut('      var LL; if (nul)','      X.lines(ctx, LL','''      var LL, l1 = sx.i + " × " + dg(sv.Kf) + " × " + dg(b) + " = ", rK = [dg(dT) + " K", CR], bc = X.sg(b / (1 - xs), 3) + " mol/kg", pg = X.fx(xs * 100, 1) + " %"; if (nul) LL = [[["b = 0 : ΔT_{f} = 0 K", D.MUT]], {a:[[["ajoute du soluté pour abaisser le point de congélation", D.MUT]], [["ajoute du soluté pour abaisser T_{f}", D.MUT]]]}]; else if (!ps) LL = [[["ΔT_{f} = i·K_{f}·b", D.MUT]], {a:[[["i : particules par formule ; K_{f} : solvant ; b : molalité", D.MUT]], [["i : particules ; K_{f} : solvant ; b : molalité", D.MUT]], [["i : particules ; b : molalité", D.MUT]]]}];
      else LL = [{a:[[["ΔT_{f} = i·K_{f}·b = " + l1], rK], [["ΔT_{f} = " + l1], rK]]}, st.mot2 ? {a:st.mot2.map(function(q){ return [[q, CSo]]; })} : un ? {a:[[["T_{f} = " + net(sv.Tf, 1) + " − " + dg(dT) + " = " + dg(Tfs) + " °C au premier cristal", CSo]], [["1^{er} cristal à " + dg(Tfs) + " °C", CSo]]]} : {a:[[[pg + " du solvant gelé : b vaut " + bc + ", la solution est à " + dg(Ts) + " °C", CSo]], [[pg + " du solvant gelé : b vaut " + bc + ", T = " + dg(Ts) + " °C", CSo]], [[pg + " gelé : b vaut " + bc + ", T = " + dg(Ts) + " °C", CSo]], [[pg + " gelé : b = " + bc, CSo]]]}];
''')
cut('      var wa = (b > 1','      nt.set("Modèle','''      var wa = !nul && sx.i > 1 ? " Pour un électrolyte, l’écart à cette loi existe dès les faibles concentrations : les ions s’attirent, et l’i mesuré est un peu plus petit que " + sx.i + "." : "", wb = b > 1 ? " Au-delà d’environ 1 mol/kg, l’écart devient notable pour tous les solutés." : "";
''')
R('" Dans le tube : une entité dissoute dessinée pour 0,1 mol/kg de chaque." + wa, wa ? "warn" : "ok");','(eau ? "" : " b est limitée à " + net(sv.bm, 2) + " mol/kg : au-delà, le soluté cristalliserait avant le solvant.") + " Dans le tube : une entité dissoute dessinée pour 0,1 mol/kg de chaque." + wa + wb, wb ? "warn" : "ok");')
i=s.index('    accorde(); k.draw(render);')
s=s[:i]+'''    accorde(); k.draw(render);
    var SEL = refroidir(SLV.eau, 1.86, -20);   /* essai au NaCl, gardé en gris pendant l’essai au glucose */
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.fant = null; st.mot2 = null;
      if (demo.on){ st.t += dt; if (st.t > 30.4) st.t = 0; var u = st.t, q = u < 14.4 ? 0 : 1, w = Math.max(0, u - (q ? 15.2 : 0.25)); if (st.cfg !== q){ st.cfg = q; st.F = true; sl.set("eau"); accorde(); so.set(q ? "glu" : "nacl"); bS.set(0.5); st.mem = {}; } tS.set(film(w)); st.g = X.u(w, 3.4, 4.5);
        st.mot = q ? (w < 2.1 ? ["Même molalité, mais du glucose : i = 1", "Et avec du glucose (i = 1) ?"] : w < 3.4 ? ["Le glucose abaissera-t-il autant T_{f} ?", "T_{f} baissera-t-elle autant ?"] : w < 8 ? ["Deux fois moins de particules : ΔT_{f} ÷ 2", "Moitié moins de particules : ΔT_{f} ÷ 2", "2 fois moins de particules"] : null) : null; st.fant = q ? {m:SEL, dT:1.86, n:"NaCl"} : null;
        st.mot2 = q && w < 8 ? ["NaCl : i = 2, ΔT_{f} = 1,86 K ; glucose : i = 1, la moitié", "NaCl : i = 2 ; glucose : i = 1, la moitié"] : null; }
      else if (st.play){ st.w += dt; st.g = X.u(st.w, 3.4, 4.5); tS.set(film(st.w)); if (tS.value >= 100) st.play = false; }
      render(); }).play();
  }
});
'''
open(f,'w',encoding='utf-8').write(s)
