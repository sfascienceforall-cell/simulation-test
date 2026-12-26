f='src/vitesses.js'; s=open('src-v1/vitesses.js',encoding='utf-8').read()
def R(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
R('''  r1:{n:"I", m:1, n2:1, k:0.50},
  r2:{n:"II", m:2, n2:1, k:1.2},
  r3:{n:"III", m:1, n2:0, k:0.030},
  r4:{n:"IV", m:0, n2:2, k:0.080}''','''  r1:{n:"I", m:2, n2:1, k:2.5},
  r2:{n:"II", m:1, n2:2, k:1.25},
  r3:{n:"III", m:1, n2:0, k:0.030},
  r4:{n:"IV", m:0, n2:2, k:0.125}''')
R('var EXP = [[0.10, 0.10], [0.20, 0.10], [0.10, 0.30], [0.30, 0.20]];','var EXP = [[0.08, 0.12], [0.08, 0.24], [0.16, 0.12], [0.20, 0.24]];')
R('La réaction A + B → P colore la solution en violet.','La réaction A + B → P colore la solution en violet : c’est la couleur de P.')
R('JAMAIS dans l’équation bilan.','JAMAIS dans l’équation bilan (sauf si la réaction est une étape élémentaire).')
R('st = {t:0, cfg:-1,','st = {M:{}, F:true, t:0, cfg:-1,')
R('function launch(q){ st.q = q; st.r = 0; st.play = true; st.verif = false; }','function launch(q){ st.q = q; st.r = 0; st.play = true; st.verif = false; st.kc = 0; st.F = true; }')
R('if (type === "down" && on){ demo.stop(); st.drag = true;','if (type === "down" && on){ demo.stop(); st.F = true; st.kc = 0; st.drag = true;')
R('r = st.r, T1 = dur(s, q)','r = st.r, kc = st.verif ? st.kc : 0, T1 = dur(s, q)')
R('C1 = dk ? "#ff8fb8" : "#b3246b", COL = [C0, C1]','C1 = dk ? "#ff8fb8" : "#b3246b", GR = dk ? "#4fd0a0" : D.GREEN, COL = [C0, C1]')
R('lt = ch === "B" ? "n" : "m";','lt = ch === "B" ? "n" : "m", co = ch === "B" ? cb : ca;   /* l’ordre prend la couleur du réactif concerné */')
i=s.index('      var tst = st.verif'); j=s.index('      /* ---- scène : deux béchers')
s=s[:i]+'''      var tst = st.verif && k0 != null, kt = k0 != null ? X.sg(k0, 3) + " " + un : "", vt = rr === "1" ? "v₀ ne change pas" : "v₀ × " + rr, big = tst && !fini ? [[hl]] : fini ? [[hl, GR]] : rat ? (ch === "AB" ? [["[A] et [B] ont changé", D.RED]] : {a:[[[part, co], [" → "], [vt, C1]], [[part, co], [" → "], [rr === "1" ? "v₀ × 1" : vt, C1]]]}) : [[ch === "AB" ? "[A] et [B] changent" : part, ch === "AB" ? D.INK : co], [ch === "AB" ? "" : " : v₀ × ?"]];
      var small = tst && !fini ? (kc ? ["la loi est trouvée : il manque k"] : ["k = " + kt + " · test sur l’expérience 4", "k = " + kt]) : fini ? ["k = " + kt + " · ordre global " + (+hm + +hn), "k = " + kt] : ord && od != null ? [rr + " = " + nz(rc) + "^{" + on + "} : ordre " + lt + " = " + on + " en " + ch] : ["réaction " + s.n + " : A + B → P, vitesse mesurée à l’origine", "réaction " + s.n + " : A + B → P"];
      var sy = X.head(ctx, W, big, small, fini ? {t:["écart max des " + nm + " : " + X.fx(em * 100, 1) + " %", "max des " + nm + " : " + X.fx(em * 100, 1) + " %", "≤ " + X.fx(em * 100, 1) + " %"], c:GR} : ord && od != null ? {t:lt + " = " + on, c:co} : null);
'''+s[j:]
R('var sh = 228;','var sh = 222;')
i=s.index('      var msg = st.verif'); j=s.index('      var gap = mob ? 62')
s=s[:i]+'''      var msg = kc ? ["On calcule k avec l’expérience 1", "k, avec l’expérience 1"] : st.verif ? (r < RD + 1.2 ? ["La loi prévoit-elle l’expérience 4 ?", "Et l’expérience 4 ?"] : ["La loi prévoit bien l’expérience 4", "L’expérience 4 confirme"]) : r < RD ? (ch === "AB" ? ["On change [A] et [B] : que peut-on conclure ?", "On change [A] et [B] : que conclure ?", "On change [A] et [B]"] : ["On " + (rc === 2 ? "double [" + ch + "]" : "multiplie [" + ch + "] par " + nz(rc)) + " : et la vitesse ?", "Et la vitesse ?"]) : r < RD + 1.2 ? ["La pente à l’origine donne v₀"] : ch === "AB" ? ["Cette paire seule ne suffit pas"] : ord ? ["Ordre " + on + " en " + ch] : ["On compare les vitesses initiales", "On compare les deux v₀"];
      X.msg(ctx, st.M, msg, W, sy + 21, ord && !st.verif && ch !== "AB" ? co : D.INK, st.T, st.F); st.F = false;
'''+s[j:]
R('''D.T(ctx, X.fx(ts, 1) + " s", W / 2, by + (mob ? 84 : 94), {s:mob ? 15 : 18, w:800});''','''D.T(ctx, X.fx(ts, 1) + " s", W / 2, by + (mob ? 82 : 92), {s:mob ? 15 : 18, w:800});
      var pw = D.tw(ctx, "P", 15, 800) + 16; X.ball(ctx, W / 2 - pw / 2 + 6, by + bh - 8, mob ? 5 : 6, CP); D.T(ctx, "P", W / 2 + pw / 2, by + bh - 7.5, {s:15, w:800, c:cp, a:"right"});''')
R('var gy = sy + sh + 8, gh = 176;','var gy = sy + sh + 8, gh = 182;')
R('''      var Ym = q.map''','''      if (kc){   /* avant la prévision : k, calculé une fois la loi connue */
        var e1 = EXP[0], ft = "(" + (+hm ? X.fx(e1[0], 2) + sup[+hm] : "") + (+hm && +hn ? " × " : "") + (+hn ? X.fx(e1[1], 2) + sup[+hn] : "") + ")", va1 = X.sg(v0(s, 0) * 1000, 3) + "·10⁻³", KL = [[["loi trouvée : "], ["v₀ = " + hl.slice(4), GR]], [["k = v₀ ÷ (" + hl.slice(5) + ")"]], kc > 0.45 ? {a:[[["k = " + va1 + " ÷ " + ft]], [["= " + va1 + " ÷ " + ft]]]} : null, kc > 1.1 ? [["k = "], [kt, GR]] : null];
        X.lines(ctx, KL, 26, gy + 32, 38, W - 52, mob ? 16 : 19); G.plot = null; }
      else {
      var Ym = q.map''')
R('B:gy + gh - 34, x0:0','B:gy + gh - 42, x0:0'); R('yl:"[P] (mol/L)", ylx:22, xl:"t (s)"}); a.T1','yl:null, xl:"t (s)"}); D.T(ctx, "[P] (mol/L)", 22, a.T - 16, {s:13, w:800, c:cp, a:"left"}); a.T1')
R('var a = X.plot','var pa = Math.abs(vb / va - 1) < 0.1, a = X.plot')
R('if (u > 0) D.line(ctx, P, COL[g], 3.2);','if (u > 0) D.line(ctx, P, COL[g], pa && !g ? 5 : 3.2, pa && g ? [9, 8] : null);   /* courbes confondues : la seconde en tirets par-dessus la première */\n         ')
i=s.index('      if (st.verif){ L.push'); j=s.index('      /* ---- tableau des expériences')
s=s[:i]+'''      if (st.verif){ if (k0 != null){ var pq = X.sg(k0, 3) + (+hm ? " × " + X.fx(EXP[3][0], 2) + sup[+hm] : "") + (+hn ? " × " + X.fx(EXP[3][1], 2) + sup[+hn] : ""); L.push({a:[[["prévu : v₀ = " + hl.slice(4)]], [["v₀ = " + hl.slice(4)]]]}); L.push([["= " + pq]]); L.push({a:[[["= " + X.sg(pred(3) * 1000, 3) + "·10⁻³ mol/(L·s)"]], [["= " + X.sg(pred(3) * 1000, 3) + "·10⁻³"]]]}); } if (rat){ L.push([["mesuré : "], [X.sg(vb * 1000, 3) + "·10⁻³", C1]]); if (k0 != null) L.push([["écart " + X.fx(Math.abs(pred(3) / vb - 1) * 100, 1) + " %", GR]]); } }
      else { if (tg < 1){ L.push([["v₀ = pente de la", D.MUT]], [["tangente à l’origine", D.MUT]]); } else { L.push([["v₀ en 10⁻³ mol/(L·s)", D.MUT]]); L.push([["exp. " + (q[0] + 1) + " : v₀ = " + V(q[0]), C0]], [["exp. " + (q[1] + 1) + " : v₀ = " + V(q[1]), C1]]); } if (rat) L.push([[V(q[1]) + " ÷ " + V(q[0]) + " = " + X.sg(rv, 3)]]);
        if (r >= RD + 2.1) L.push(ch === "AB" ? [["deux causes à la fois :", D.RED]] : [[nz(rc) + "^{" + lt + "} = " + X.sg(rv, 3)]]); if (ord) L.push(ch === "AB" ? {a:[[["cette paire ne suffit pas", D.RED]], [["paire insuffisante", D.RED]]]} : [[lt + " = " + X.fx(od, 2).replace(/^−0,00$/, "0,00") + " ≈ " + on, co]]); }
      X.lines(ctx, L, rx, gy + 24, st.verif ? 28 : 27, mw, fs2);
      }
'''+s[j:]
R('Dans les béchers : 10 billes pour 0,10 mol/L ;','Dans les béchers : une bille pour 0,01 mol/L ;')
R('" mesures faites (écart &lt; 3 %). Ordre global : " + (+hm + +hn) + "."','" mesures faites (écart &lt; 3 %). Ordre global : " + (+hm + +hn) + ". k = v₀/(" + ((+hm ? "[A]" + (+hm > 1 ? "<sup>" + hm + "</sup>" : "") : "") + (+hn ? "[B]" + (+hn > 1 ? "<sup>" + hn + "</sup>" : "") : "") || "1") + ") = " + X.htm(kt).replace(/²/g, "<sup>2</sup>").replace(/³/g, "<sup>3</sup>").replace("s⁻¹", "s<sup>−1</sup>") + "."')
i=s.index('    var PH = [')
s=s[:i]+'''    /* démo : [B] × 2, [A] × 2, puis k (KC s) et l’expérience 4 */
    var KC = 3.4, PH = [{q:[0, 1], p:0.35, d:11.4}, {q:[0, 2], p:0.4, d:10.8}, {q:[0, 3], p:KC + 0.9, d:13.6}];
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ st.t += dt; var t = st.t, i = 0; while (i < 3 && t > PH[i].d){ t -= PH[i].d; i++; } if (i > 2){ st.t = 0; t = 0; i = 0; }
        if (st.cfg !== i){ st.cfg = i; st.F = true; sc.set("r2"); if (!i){ st.mes = [0, 0, 0, 0]; } gn.set(i ? "2" : "x"); gm.set(i > 1 ? "1" : "x"); st.q = PH[i].q; st.verif = i === 2; }
        if (i === 0 && t > PH[0].p + RD + 3) gn.set("2"); if (i === 1 && t > PH[1].p + RD + 3 + 1.4) gm.set("1");
        st.kc = i === 2 && t < KC ? Math.max(0.01, t) : 0; st.r = Math.max(0, t - PH[i].p); }
      else if (st.play && !st.drag) st.r = Math.min(FIN, st.r + dt);
      render(); }).play();
  }
});
'''
open(f,'w',encoding='utf-8').write(s)
s=open(f,encoding='utf-8').read()
R('fs2 = mob ? 13 : 15, V = function(z){ return X.sg(v0(s, z) * 1000, 3); }, L = [];','fs2 = mob ? 13 : 15, L = [];')
R('      if (kc){   /* avant','      var V = function(z){ return X.sg(v0(s, z) * 1000, 3); };\n      if (kc){   /* avant')
open(f,'w',encoding='utf-8').write(s)
