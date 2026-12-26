f='src/arrhenius.js'; s=open('src-v1/arrhenius.js',encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R('Catalyseur (E<sub>a</sub> − 30 kJ/mol)", false, function(){ demo.stop(); st.r = 0; st.avant = false; })','Catalyseur dissous (E<sub>a</sub> − 15 kJ/mol)", false, function(){ demo.stop(); st.r = 0; st.avant = false; st.F = true; })')
R('k.button("Relancer la réaction", function(){ demo.stop(); st.r = 0; st.avant = false; }, true);','k.button("Relancer la réaction", function(){ demo.stop(); st.r = 0; st.avant = false; st.F = true; }, true);')
R('D.demo(k, function(){ st.t = 0; });','D.demo(k, function(){ st.t = 0; st.F = true; });')
R('RH = 2.2, RL = 1.7, RP = 3.2, RE = 5.2, st = {','RH = 2.65, RL = 1.3, CAT = 15, st = {M:{}, F:true, ')
R('function man(){ demo.stop(); st.r = 99; st.avant = false; }','function man(){ demo.stop(); st.r = 99; st.avant = false; st.F = true; }')
R('(b ? 30 : 0)','(b ? CAT : 0)')
R('st.drag = null; st.r = 0; }','st.drag = null; st.r = 0; st.F = true; }')
R('RT = 6.2,','RT = 7.2,')
R('rl = b ? 1.3 : RH + RL','rl = b ? 3.2 : RH + RL')
R('gain = K0.map(function(v, j){ return KK[j] / v; })[0];','gain = X.rd(KK[0], 3) / X.rd(K0[0], 3), dc = [cold, hot].map(function(z){ return Math.round(TT[z] - 273.15); }), vite = th[0] < 0.1 && th[1] < 0.1;')
R('small = ["change une température pour obtenir une pente"]','small = ["change une température pour obtenir une pente", "change T₁ ou T₂ pour obtenir une pente"]')
R('" kJ/mol : pente moins raide", "au lieu de "','" kJ/mol : pente moins raide", "au lieu de " + X.fx(E(false), 0) + " kJ/mol : pente moins raide", "au lieu de "')
R('{t:"− 30 kJ/mol", c:CL}','{t:["− " + CAT + " kJ/mol", "− " + CAT], c:CL}')
R('''small = ["de " + TT[cold] + " K à " + TT[hot] + " K, la réaction va " + facteur(rk) + " fois plus vite", "de " + TT[cold] + " K à " + TT[hot] + " K : " + facteur(rk) + " fois plus vite"]''','''small = ["de " + dc[0] + " à " + dc[1] + " °C (" + TT[cold] + " à " + TT[hot] + " K) : " + facteur(rk) + " fois plus vite", "de " + dc[0] + " à " + dc[1] + " °C : " + facteur(rk) + " fois plus vite", "de " + dc[0] + " à " + dc[1] + " °C"]''')
R('small = ["mêmes solutions, mêmes bains"]','small = ["dissous dans les mêmes solutions, mêmes bains", "mêmes solutions, mêmes bains"]')
i=s.index('      var msg = same'); j=s.index('      var gap = mob ? 60')
s=s[:i]+'''      var msg = same ? ["Deux bains à la même température"] : st.avant ? ["Et avec un catalyseur ?"] : b ? (r < rl ? (vite ? ["Trop rapide pour un chronomètre", "Trop rapide à chronométrer"] : ["Avec un catalyseur, tout va plus vite", "Avec catalyseur : plus vite"]) : ["E_{a} plus petite : pente moins raide", "Pente moins raide"]) : r < 0.75 || !ms[hot] ? ["La même solution dans deux bains"] : !both ? ["À chaud, la moitié a déjà réagi"] : r < rl ? ["Chaque k donne un point"] : r < rl + 1.5 ? ["À d’autres températures, tout s’aligne", "D’autres températures : aligné"] : ["La pente donne E_{a}"];
      X.msg(ctx, st.M, msg, W, sy + 21, D.INK, st.T, st.F); st.F = false;
'''+s[j:]
i=s.index('if (b || st.avant) for (i = 0; i < 9'); j=s.index('/* lectures sous la plaque */')
s=s[:i]+'''/* catalyseur dissous : trois gouttes, puis une étiquette sur la solution */
          var cx = x + tw / 2; if (st.avant) for (i = 0; i < 3; i++){ var fa = D.clamp(st.chute * 2 - i * 0.45, 0, 1); if (fa <= 0 || fa >= 1) continue; var gy1 = ty + tH - 6 - (tH + 14) * 0.52, yy = D.lerp(ty - 16, gy1, fa * fa); ctx.fillStyle = "#1f9a72"; ctx.beginPath(); ctx.moveTo(cx, yy - 7); ctx.quadraticCurveTo(cx + 4.4, yy, cx, yy + 4); ctx.quadraticCurveTo(cx - 4.4, yy, cx, yy - 7); ctx.fill(); } }); });
        if (b || (st.avant && st.chute > 0.35)) D.tag(ctx, "+ cat.", x + tw / 2, ty + tH - 28, {s:sm ? 11 : mob ? 12 : 13, c:dk ? "#4fd0a0" : "#0f7a5c", stroke:dk ? "#4fd0a0" : "#0f7a5c"});
        '''+s[j:]
R('"t_{½} : pas encore"','(st.avant ? "t_{½} = ?" : "t_{½} : pas encore")')
i=s.index('var tt = ts < 0.0995'); j=s.index('      /* ---- graphe ln k')
s=s[:i]+'''var tm = RT / RH * thr, te = tm >= 1 && tm < 999 ? 0 : X.ex(tm), tt = (st.avant ? "0,0" : te ? X.fx(ts / Math.pow(10, te), 1) : X.fx(ts, tm < 99.5 ? 1 : 0)) + (te ? "·10" + X.sup(te) : "") + " s";   /* même écriture du début à la fin du film */
      D.T(ctx, tt, W / 2, ty + (mob ? 72 : 84), {s:X.fit2(ctx, tt, gap - 6, mob ? 14 : 17), w:800});
'''+s[j:]
R('ylx:22, xl:"1\\u202f000/T (K⁻¹)"}); G.ax = a;','ylx:22, xl:"1\\u202f000/T (K⁻¹)"}); G.ax = a; if (!demo.on && !same && G.p1 && G.p2) D.T(ctx, X.pick(ctx, ["↔ glisse T₁ ou T₂ sur la droite", "↔ glisse T₁ ou T₂"], 12.5, 700, W - 90), W - 24, gy + 17, {s:12.5, w:700, c:D.MUT, a:"right"});')
i=s.index('      if (rat && !fin && !same){ var Lr'); j=s.index('      if (fin && !same){')
s=s[:i]+'''      if (rat && !fin && !same){ var Lr = b ? ["avec ÷ sans", "à " + TT[0] + " K :", X.sg(KK[0], 3), "÷ " + X.sg(K0[0], 3), "= " + facteur(gain)] : ["k" + (hot ? "₂ ÷ k₁" : "₁ ÷ k₂"), "= " + X.sg(KK[hot], 3), "÷ " + X.sg(KK[cold], 3), "= " + facteur(rk)]; Lr.forEach(function(q, j){ D.T(ctx, q, rx, a.T + (b ? 8 : 14) + j * (b ? 24 : 25), {s:X.fit2(ctx, q, rw, mob ? 14 : 16), w:800, a:"left", c:j === Lr.length - 1 ? (b ? CL : ch) : b && j < 2 ? D.MUT : D.INK}); }); }
'''+s[j:]
R('D.T(ctx, "E_{a} = " + X.fx(E(b), 0), tx, by - hgt(E(b ? false : false)) - 11, {s:mob ? 13 : 14.5, w:800, c:CL, halo:X.halo(ctx)});','''if (b){ D.T(ctx, X.fx(E(false), 0), tx, by - hgt(E(false)) - 11, {s:mob ? 13 : 14.5, w:800, c:D.MUT, halo:X.halo(ctx)}); D.T(ctx, X.fx(E(b), 0), tx + 6, by - Math.max(10, hgt(E(b)) * 0.36), {s:mob ? 13 : 14.5, w:800, c:CL, a:"left", halo:X.halo(ctx), hw:4}); } else D.T(ctx, "E_{a} = " + X.fx(E(b), 0), tx, by - hgt(E(b)) - 11, {s:mob ? 13 : 14.5, w:800, c:CL, halo:X.halo(ctx)});''')
i=s.index('      if (same) LL[0] = '); j=s.index('      X.lines(ctx, LL, 24')
s=s[:i]+'''      if (same) LL[0] = {a:[[["Deux points confondus : il faut deux températures", D.MUT]], [["il faut deux températures différentes", D.MUT]]]};
      else { var pq = X.sg(dL, nl) + " ÷ (" + X.sci(dT, nl) + ") = ", pf = [X.sci(sl, n) + " K", CL], ej = X.sci(-sl, n) + " × 8,314 = "; if (pe) LL[0] = {a:[[["pente = Δ(ln k) ÷ Δ(1/T) = " + pq], pf], [["pente = " + pq], pf], [[pq], pf]]}; if (fin) LL[1] = {a:[[["E_{a} = " + ej + X.sci(E(b) * 1000, 3) + " J/mol = "], [E(b) + " kJ/mol", CL]], [["E_{a} = " + ej], [X.sci(E(b) * 1000, 3) + " J/mol", CL]]]}; if (!pe) LL[0] = {a:[[["ln k = ln A − (E_{a}/R) × 1/T : pente = −E_{a}/R", D.MUT]], [["pente = −E_{a}/R", D.MUT]]]}; }
'''+s[j:]
R('Catalyseur : E<sub>a</sub> baisse de 30 kJ/mol, A est supposé inchangé (en pointillés gris : sans catalyseur).','Catalyseur dissous : E<sub>a</sub> baisse de " + CAT + " kJ/mol, A est supposé inchangé (en gris : sans catalyseur).')
R('var T0 = 0.35, TC = 11.8;','var T0 = 0.35, TC = 11.4;'); R('if (st.t > 22.5) st.t = 0;','if (st.t > 23.6){ st.t = 0; st.F = true; }')

# rapports : assez de chiffres pour que la division écrite redonne le rapport exact affiché
R('rk = X.rd(KK[hot], 3) / X.rd(KK[cold], 3);','rk = KK[hot] / KK[cold];')
R('gain = X.rd(KK[0], 3) / X.rd(K0[0], 3),','gain = KK[0] / K0[0],')
R('      /* ---- bandeau ---- */','      function divi(u, v){ for (var p = 3; p < 7; p++) for (var q = 3; q <= p; q++) if (facteur(X.rd(u, p) / X.rd(v, q)) === facteur(u / v)) return [X.sg(u, p), X.sg(v, q)]; return [X.sg(u, 6), X.sg(v, 6)]; }\n      /* ---- bandeau ---- */')
R('var Lr = b ?','var dv = b ? divi(KK[0], K0[0]) : divi(KK[hot], KK[cold]), Lr = b ?')
R('X.sg(KK[0], 3), "÷ " + X.sg(K0[0], 3), "= "','dv[0], "÷ " + dv[1], "= "')
R('"= " + X.sg(KK[hot], 3), "÷ " + X.sg(KK[cold], 3), "= "','"= " + dv[0], "÷ " + dv[1], "= "')
R('/ 0.155, 2)','/ 0.18, 2)')
R('D.T(ctx, X.fx(E(b), 0), tx + 6, by - Math.max(10, hgt(E(b)) * 0.36), {s:mob ? 13 : 14.5, w:800, c:CL, a:"left", halo:X.halo(ctx), hw:4});','D.T(ctx, X.fx(E(b), 0), tx - rw * 0.135 - 5, by - hgt(E(b)) + 3, {s:mob ? 13 : 14.5, w:800, c:CL, a:"right", halo:X.halo(ctx), hw:4});')
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('(st.avant ? "t_{½} = ?" : "t_{½} : pas encore")','(st.avant || (b && r < 0.2) ? "t_{½} = ?" : "t_{½} : pas encore")')
open(f,'w',encoding='utf-8').write(s)
