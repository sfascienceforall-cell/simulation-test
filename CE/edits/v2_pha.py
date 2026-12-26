f='src/pharma.js'; s=open('src-v1/pharma.js',encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
def cut(a,b,new):
    global s
    i=s.index(a); j=s.index(b,i); s=s[:i]+new+s[j:]
R('Une substance éliminée selon un ordre 0 (l’alcool, par exemple) s’accumule de façon bien plus dangereuse.','Une substance éliminée selon un ordre 0 (l’alcool, par exemple) s’accumule sans plateau si l’apport dépasse l’élimination.')
R('100, 1000, 50, 500, "u", man)','100, 1000, 50, 750, "u", man)'); R('10, 100, 5, 40, "L", man)','10, 100, 5, 60, "L", man)')
R('demo.stop(); st.w = 0; st.play = true; });','demo.stop(); st.w = 0; st.play = true; st.F = true; });')
R('demo.stop(); st.w = 0; st.play = true; }, true);','demo.stop(); st.w = 0; st.play = true; st.F = true; }, true);')
R('st = {t:0, w:0,','st = {M:{}, F:true, t:0, w:0,')
R('function man(){ demo.stop(); st.w = 1e6; st.play = false; }','function man(){ demo.stop(); st.w = 1e6; st.play = false; st.F = true; }')
R('demo.stop(); st.drag = true; st.play = false; } if (st.drag','demo.stop(); st.drag = true; st.play = false; } if (st.drag) st.F = true; if (st.drag')
R('okw = M.cM <= hi && M.cm >= lo;','okw = M.cM <= hi && M.cm >= lo, mx = 1 / M.e, poss = hi / lo >= mx;   /* mx = C_max/C_min, imposé par τ et t½ : si la fenêtre est plus étroite, aucune dose ne convient */')
R('et = C > hi ? 2 : C >= lo ? 1 : 0,','et = 0,')
cut('      function u1(v){','      var big = fin','''      function u1(v){ return v < 0.05 ? "≈ 0" : v < 9.95 ? X.sg(v, 2) : v < 999.5 ? X.fx(v, 1) : X.fx(v, 0); }
      function val(t){ return +t.replace("≈ ", "").replace(",", "."); }
      /* valeur de plateau : un chiffre de plus si l’arrondi la fait changer de côté d’un seuil */
      function u2(v){ var t = u1(v), d; for (d = 2; d < 6; d++){ var q = val(t); if ((q > hi) === (v > hi) && (q < lo) === (v < lo)) break; t = X.fx(v, d); } return t; }
      var C1 = C < 0.05 ? 0 : val(u1(C)); et = C1 > hi ? 2 : C1 >= lo ? 1 : 0;
      var rg = function(q){ return q > 1 ? q + "^{e}" : "1^{re}"; }, F1 = null, d1; for (d1 = 0; d1 < 5; d1++){ F1 = X.rd(+(Do.value * M.F).toFixed(d1), 12); if (u2(F1 / V.value) === u2(M.cM)) break; } var DC = X.th(d1 ? F1.toFixed(d1) : F1);   /* dose de charge : la division écrite redonne C_max */
''')
cut('      var small = fin','      var sy = X.head','''      var lof = X.fx(lo, lo % 1 ? 1 : 0), nr = n + (inj > 0.5 ? 1 : 0), small = fin ? (okw ? ["C reste dans la fenêtre " + lof + " à " + hi + " u/L dès la " + rg(n1 + 1) + " dose", "C reste dans la fenêtre dès la " + rg(n1 + 1) + " dose", "dans la fenêtre dès la " + rg(n1 + 1) + " dose"] : ["au plateau, C sort de la fenêtre " + lof + " à " + hi + " u/L", "au plateau, C sort de la fenêtre"]) : ["t = " + X.fx(h, 0) + " h · " + nr + " dose" + (nr > 1 ? "s" : "") + " reçue" + (nr > 1 ? "s" : "") + " · une toutes les " + tau.value + " h", "t = " + X.fx(h, 0) + " h · " + nr + " dose" + (nr > 1 ? "s" : "") + " reçue" + (nr > 1 ? "s" : "")];
''')
R('[u1(M.cm), zc(M.cm)], [" et "], [u1(M.cM) + " u/L", zc(M.cM)]]','[u2(M.cm), zc(M.cm)], [" et "], [u2(M.cM) + " u/L", zc(M.cM)]]')
R('var sh = 252;','var sh = 250;')
cut('      var msg = fin ?','      var z = 1.94','''      /* un message par dose, écrit d’après ce que l’on vient de voir (creux précédent, pic atteint) */
      function pk(j){ return av(M, j, ch) + (j === 0 && ch ? M.c1 : M.c0); }
      var j0 = inj >= 1 ? n : Math.max(0, n - 1), msg = fin ? (okw ? ["Au plateau : X éliminé = X injecté", "Au plateau : entrée = sortie"] : !poss ? ["Aucune dose ne convient : raccourcis τ", "Il faut raccourcir τ"] : M.cM > hi ? ["Il faut une dose plus petite"] : ["Il faut une dose plus grande"])
        : pk(j0) > hi ? ["Dose " + (j0 + 1) + " : C dépasse le seuil toxique", "C dépasse le seuil toxique"] : j0 === 0 ? (ch ? ["Dose de charge : la 1^{re} dose est plus forte", "Dose de charge d’abord"] : ["Une dose toutes les " + tau.value + " h : est-ce assez ?", "Toutes les " + tau.value + " h : est-ce assez ?", "Est-ce assez ?"]) : okw && j0 > n1 ? ["C reste dans la fenêtre dès la " + rg(n1 + 1) + " dose", "Dans la fenêtre dès la " + rg(n1 + 1) + " dose"]
        : j0 === 1 && av(M, 1, ch) < lo ? ["Avant la dose 2, C était trop faible", "C était trop faible"] : pk(j0) > 1.02 * pk(j0 - 1) ? ["Les doses s’accumulent : C monte plus haut", "Les doses s’accumulent"] : ["C redescend encore trop bas"];
      X.msg(ctx, st.M, msg, W, sy + 21, D.INK, st.T, st.F); st.F = false;
''')
R('by = sy + 37, PX','by = sy + 34, PX')
R('q0 = X.step125(qM, 48),','q0 = (function(r){ var p = Math.pow(10, Math.floor(Math.log(r) / LN10 + 1e-9)); return [1, 2, 2.5, 5, 10].filter(function(v){ return v * p >= r * 0.9999; })[0] * p; })(qM / 52),')
R('PX([0, 90]), PX([0, 104])], D.clamp(d.u, 0, 0.999)); a = d.u > 0.85 ? (1 - d.u) / 0.15 : 1; }','PX([0, 90.5])], D.clamp(d.u, 0, 0.999)); a = d.u > 0.88 ? (1 - d.u) / 0.12 : 1; }   /* l’élimination s’arrête dans la vessie */')
cut('      var lx = 24, lm','      /* jauge de concentration','''      var nx = inj >= 1 && w < tot && n + 1 < M.nd && (u - M.ij) / (M.cy - M.ij) >= 0.82 ? n + 1 : n, lx = 24, lm = sxE - 18, dT = nx === 0 && ch ? DC + " u" : X.th(Do.value) + " u", lt = "dose " + (nx + 1);   /* le numéro change dès que la seringue est de nouveau pleine */
      D.T(ctx, lt, lx, syE - 42, {s:X.fit2(ctx, lt, lm, mob ? 13 : 15), w:800, a:"left"}); D.T(ctx, dT, lx, syE - 23, {s:X.fit2(ctx, dT, lm, mob ? 13 : 15), w:800, c:BL, a:"left"});
''')
R('gB = sy + sh - 34, gY','gB = sy + sh - 30, gY')
cut('      D.T(ctx, "● = " + X.th(q0)','      /* ---- courbe C(t) ---- */','''      var fb = mob ? 13 : 14, qt = "● = " + X.th(q0) + " u de X", qx = Math.min(gx - 4, W - 24 - D.tw(ctx, qt, fb, 700)); D.T(ctx, qt, qx, sy + sh - 14, {s:fb, w:700, c:BL, a:"left"});
      var et2 = " t_{½} = " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h"; D.T(ctx, X.pick(ctx, ["élimination :" + et2, "élim. :" + et2], fb, 700, qx - lx - 10), lx, sy + sh - 14, {s:fb, w:700, c:D.MUT, a:"left"});
''')
R('var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var tm','''var gy = sy + sh + 8, gh = H - gy - 10, AV = ["X imaginaire, u = unité arbitraire : calcul, pas un conseil médical"]; if (D.tw(ctx, AV[0], 14, 600) > W - 44) AV = ["X imaginaire, u = unité arbitraire :", "calcul, pas un conseil médical"]; var na = AV.length, yl2 = gy + gh - 20 - 17 * na; D.card(ctx, 10, gy, W - 20, gh);
      AV.forEach(function(t, j){ D.T(ctx, t, 24, gy + gh - 13 - 17 * (na - 1 - j), {s:14, w:600, c:D.MUT, a:"left"}); }); D.line(ctx, [[24, gy + gh - 7 - 17 * na], [W - 24, gy + gh - 7 - 17 * na]], dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.12)", 1);
      var tm''')
R('B:gy + gh - 84, x0:0, x1:tm','B:yl2 - 67, x0:0, x1:tm')
R('T:gy + 34, B:yl2','T:gy + 32, B:yl2')
R('function seuil(t, yl2, col, ds){ var','function seuil(t, yz, col, ds, gau, mxn){ var'); R('ds.forEach(function(d){ [a.R - 3 - tw,','ds.forEach(function(d){ (gau ? [a.L + 6, a.L + (a.R - a.L) * 0.3 - tw / 2, (a.L + a.R) / 2 - tw / 2] : [a.R - 12 - tw,')
R('a.L + (a.R - a.L) * 0.3 - tw / 2, a.L + 6].forEach(function(x, j){ var y = yl2 + d, n','a.L + (a.R - a.L) * 0.3 - tw / 2, a.L + 6]).forEach(function(x, j){ var y = yz + d, n')
R('if (Math.abs(y - (yl2 === a.Y(hi) ? a.Y(lo) : a.Y(hi))) < 8) n += 60;','if (Math.abs(y - (yz === a.Y(hi) ? a.Y(lo) : a.Y(hi))) < 8) n += 60; if (Math.abs(y - a.Y(Math.min(M.cm, ymx))) < 14 && x + tw > a.R - 10) n += 200;')
R('oc.push([bq[0], bq[1], bq[0] + tw]);','if (mxn && best > mxn) return; oc.push([bq[0], bq[1], bq[0] + tw]);')
R('seuil("seuil d’efficacité", a.Y(lo), GR, [10, -9]);','seuil("seuil d’efficacité", a.Y(lo), GR, [11, -9]); if (a.Y(lo) - a.Y(hi) > 28) seuil("fenêtre thérapeutique", a.Y(hi), GR, [10, 24], true, 7);')
R('Math.abs(fy - y) < 9) n++;','Math.abs(fy - y) < (gau ? 6.5 : 9)) n++;')
R('X.dot(ctx, a.X(h), a.Y(Math.min(C, ymx)), SC[et], 6);\n      D.T(ctx, sm ? "X : imaginaire" : "X : médicament et valeurs imaginaires", W - 24, gy + 17, {s:12, w:600, c:D.MUT, a:"right"});','X.dot(ctx, a.X(h), a.Y(Math.min(C, ymx)), SC[et], 6);')
cut('      var ne = X.fit(','      /* ---- lectures ---- */','''      /* D/V et 2^(−τ/t½) : juste assez de chiffres, cherchés ensemble, pour que les deux opérations écrites redonnent C_max et C_min */
      var ts = u2(M.cM), ti = u2(M.cm), nc = 3, ne = 2, tq, ok3 = false, es, cs;
      function ecr(){ es = M.e < 0.0005 ? "0" : X.fx(X.rd(M.e, ne), Math.max(2, ne - 1 - X.ex(M.e))); cs = X.sg(M.c0, nc); var E = val(es), K = +cs.replace(",", "."); return E < 1 && fmt(K / (1 - E), ts) === ts && fmt(K * E / (1 - E), ti) === ti; }
      function fmt(v, t){ var z = (t.split(",")[1] || "").length; return t.charAt(0) === "≈" ? (v < 0.05 ? t : "") : X.fx(v, z); }
      for (tq = 5; tq < 14 && !ok3; tq++) for (nc = 3; nc <= 7 && !ok3; nc++){ ne = tq - nc; if (ne >= 2 && ne <= 7) ok3 = ecr(); } nc--; ecr();
      var LL, uM = [ts + " u/L", zc(M.cM)], um = [ti + " u/L", zc(M.cm)], dn = "÷ (1 − " + es + ")", eg = ti.charAt(0) === "≈" ? " " : " = ";
      if (demo.on ? st.cal : fin) LL = [{a:[[["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], uM], [["C_{max} = " + cs + " " + dn + " = "], uM]]}, {a:[[["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], um], [["C_{min} = " + cs + " × " + es + " " + dn + eg], um], [["C_{min} = " + cs + " × " + es + " " + dn + eg], [ti, zc(M.cm)]]]}];
      else if (ch) LL = [[["1^{re} dose : " + DC + " ÷ " + V.value + " = "], uM], [["directement le maximum du plateau", D.MUT]]];
      else LL = [{a:[[["Chaque dose ajoute D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]], [["une dose : D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]], [["D/V = " + Do.value + " ÷ " + V.value + " = " + X.sg(M.c0, 3) + " u/L"]]]}, {a:[[["puis C est divisée par 2 toutes les " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h", D.MUT]], [["puis C ÷ 2 toutes les " + X.fx(th.value, th.value % 1 ? 1 : 0) + " h", D.MUT]]]}];
      X.lines(ctx, LL, 24, yl2 - 23, 23, W - 48, mob ? 14 : 15.5);
''')
R('ro.set(0, u1(M.cM) + " u/L"); ro.set(1, u1(M.cm) + " u/L");','ro.set(0, ts + " u/L"); ro.set(1, ti + " u/L");')
cut('      var m = M.cM > hi && M.cm < lo','      nt.set(m','''      var rt = " (C<sub>max</sub>/C<sub>min</sub> = 2<sup>τ/t½</sup> = " + X.sg(mx, 3) + ", plus que " + X.sg(hi / lo, 3) + ", le rapport des deux seuils)";
      var m = !okw && !poss ? "Entre deux doses, C varie trop pour cette fenêtre" + (mx < 1000 ? rt : "") + " : aucune dose D ne convient, il faut raccourcir τ." : M.cM > hi ? "À l’équilibre, C<sub>max</sub> dépasse le seuil de toxicité : il faut une dose D plus petite." : M.cm < lo ? "À l’équilibre, C<sub>min</sub> passe sous le seuil d’efficacité : il faut une dose D plus grande." : "À l’équilibre, C reste dans la fenêtre thérapeutique" + (ch ? ", et la dose de charge y mène dès la première injection." : n1 ? " ; une dose de charge permettrait d’y rester dès la première injection." : " dès la première injection.");
''')
R('nt.set(m + " <b>Médicament X','nt.set(m + " Hypothèse : X est éliminé par les reins seuls ; beaucoup de médicaments le sont aussi par le foie. <b>Médicament X')
R('if (st.t > 26.5) st.t = 0;','if (st.t > 28.5) st.t = 0;'); R('Do.set(500); V.set(40);','st.F = true; Do.set(750); V.set(60);')
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
i=s.index('    k.loop(function(){ var dt = tick(); st.dt')
s=s[:i]+'''    /* le film avance ; il marque un temps au creux quand C est passée sous le seuil, pour qu’on ait 1,1 s pour le voir */
    function avance(dt){ var M = mod(), n = Math.floor(st.w / M.cy + 1e-9), fin = (n + 1) * M.cy - 1e-3, tr = av(M, n + 1, load.value);
      if (M.cy > 1 && n < M.nd - 1 && st.pz !== n && st.w + dt >= fin && tr < mi.value * 0.995){ var vu = Math.min(1, th.value * Math.log(mi.value / tr) / Math.LN2 / tau.value) * (M.cy - M.ij); st.w = fin; st.wt += dt; if (st.wt + vu < 1.1) return; st.pz = n; st.wt = 0; }
      st.w = Math.min(M.nd * M.cy, st.w + dt); if (st.w < 0.05){ st.pz = -1; st.wt = 0; } }
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt;
      if (demo.on){ st.t += dt; if (st.t > 31) st.t = 0; var t = st.t, b = t >= 18; if (st.cfg !== (b ? 1 : 0)){ st.cfg = b ? 1 : 0; st.F = true; Do.set(750); V.set(60); th.set(6); tau.set(8); mi.set(8); ma.set(25); load.set(b); st.w = 0; st.pz = -1; st.wt = 0; } st.play = true; if (t > (b ? 18.8 : 0.3)) avance(dt * (b ? 1.35 : 1)); st.cal = st.w >= mod().nd * mod().cy; }
      else if (st.play){ var M = mod(); avance(dt); if (st.w >= M.nd * M.cy && st.X.every(function(d){ return d.s === 1; })) st.play = false; }
      render(); st.dt = 0.016; }).play();
  }
});
'''
s=s.replace('st = {M:{}, F:true, t:0, w:0,','st = {pz:-1, wt:0, M:{}, F:true, t:0, w:0,')
open(f,'w',encoding='utf-8').write(s)
# rang de la première dose qui garde C dans la fenêtre : cherché sur les valeurs telles qu'elles s'affichent, et assez de doses dessinées pour qu'on le voie
s=open(f,encoding='utf-8').read()
R('cy = D.clamp(12.6 / nd, 0.16, 1.9); return {e:e,','n1 = -1, M0 = {e:e, F:F, c0:c0}, ch = load.value, j; if (af(c0 * F) <= ma.value && af(c0 * F * e) >= mi.value) for (j = 0; j < 90; j++) if (af(av(M0, j + 1, ch)) >= mi.value){ n1 = j; break; } if (n1 >= 0) nd = Math.max(nd, n1 + 2); var cy = D.clamp(12.6 / nd, 0.16, 1.9); return {n1:n1, e:e,')
R('    function mod(){','    function af(v){ return v < 9.95 ? X.rd(v, 2) : +v.toFixed(1); }   /* valeur telle qu’affichée */\n    function mod(){')
i=s.index('      var n1 = 0; if (okw) for'); j=s.index('\n',i)
s=s[:i]+'      var n1 = Math.max(0, M.n1); okw = okw && M.n1 >= 0;'+s[j:]
open(f,'w',encoding='utf-8').write(s)
# la version longue ou courte de la ligne « t = … h » est choisie une fois pour toutes les doses (texte le plus large possible), pour qu'elle ne change pas en route
s=open(f,encoding='utf-8').read()
i=s.index(' : ["t = " + X.fx(h, 0) + " h · " + nr + " dose"'); j=s.index('\n',i)
s=s[:i]+''' : (function(){ function tx(hh, q, long){ return "t = " + hh + " h · " + q + " dose" + (q > 1 ? "s" : "") + " reçue" + (q > 1 ? "s" : "") + (long ? " · une toutes les " + tau.value + " h" : ""); } var lg = D.tw(ctx, tx(M.nd * tau.value, M.nd, true), mob ? 13 : 14, 600) <= W - 46; return [tx(X.fx(h, 0), nr, lg)]; })();'''+s[j:]
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('v < 999.5 ? X.fx(v, 1) : X.fx(v, 0); }','v < 999.5 ? X.fx(v, 1) : X.th(Math.round(v)); }')
R('t.replace("≈ ", "").replace(",", ".")','t.replace("≈ ", "").replace(/\\u202f/g, "").replace(",", ".")')
R('(v < 0.05 ? t : "") : X.fx(v, z); }','(v < 0.05 ? t : "") : v >= 999.5 ? X.th(X.fx(v, z)) : X.fx(v, z); }')
R('{t:okw ? "dans la fenêtre" : M.cM > hi ? "toxique" : "trop faible", c:okw ? GR : M.cM > hi ? RE : AM}','{t:okw ? "dans la fenêtre" : M.cM > hi && M.cm < lo ? "hors fenêtre" : M.cM > hi ? "toxique" : "trop faible", c:okw ? GR : M.cM > hi ? RE : AM}')
R('''LL = [{a:[[["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], uM], ''','''LL = [{mi:15, a:[[["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], uM], [["C_{max} = (D/V) ÷ (1 − 2^{−τ/t½}) = " + cs + " " + dn + " = "], [ts, zc(M.cM)]], ''')
R('''{a:[[["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], um], ''','''{mi:15, a:[[["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], um], [["C_{min} = C_{max} × 2^{−τ/t½} = " + cs + " × " + es + " " + dn + eg], [ti, zc(M.cm)]], ''')
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('y > a.B - 6) n += 300;','y > a.B - 7) n += 2000;')
R('seuil("seuil d’efficacité", a.Y(lo), GR, [11, -9]);','seuil("seuil d’efficacité", a.Y(lo), GR, [11, -9, -25, -41]);')
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R(', GR, [11, -9, -25, -41]);',', GR, [11, -9]);')
R('if (mxn && best > mxn) return;','if (best > (mxn || 400)) return;   /* pas de place près de la ligne : la jauge porte déjà le nom */')
open(f,'w',encoding='utf-8').write(s)
