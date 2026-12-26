/* ---------- 1. Vitesses initiales : deux béchers, deux tangentes, un ordre ---------- */
var REAC = {
  r1:{n:"I", m:2, n2:1, k:2.5},
  r2:{n:"II", m:1, n2:2, k:1.25},
  r3:{n:"III", m:1, n2:0, k:0.030},
  r4:{n:"IV", m:0, n2:2, k:0.125}
};
var EXP = [[0.08, 0.12], [0.08, 0.24], [0.16, 0.12], [0.20, 0.24]];
var NOISE = [1.000, 1.012, 0.991, 1.007];   /* dispersion des mesures : environ 1 % */
var UNK = ["mol/(L·s)", "s⁻¹", "L/(mol·s)", "L²/(mol²·s)", "L³/(mol³·s)"];
SFA.sim({
  id:"uc-c07-vitesses-initiales", ch:"c07", tag:"Méthode des vitesses initiales",
  titre:"Trouver les ordres partiels dans un tableau d’expériences",
  resume:"Deux béchers, une seule concentration qui change : compare les tangentes à l’origine et lis l’ordre.",
  but:"La réaction A + B → P colore la solution en violet : c’est la couleur de P. On lance deux expériences en même temps : la tangente à l’origine de chaque courbe donne la vitesse initiale v₀. Si une seule concentration a changé, le rapport des v₀ donne l’ordre. Clique deux colonnes du tableau pour choisir les expériences, puis teste ta loi de vitesse sur les quatre.",
  aRetenir:"Quand [A] est multipliée par r et que [B] ne change pas, v₀ est multipliée par r<sup>m</sup> : m = log(v₀₂/v₀₁)/log r. L’ordre se lit dans les mesures, JAMAIS dans l’équation bilan (sauf si la réaction est une étape élémentaire). k se calcule ensuite : k = v₀/([A]<sup>m</sup>[B]<sup>n</sup>).",
  piege:"Erreurs classiques : comparer deux expériences où DEUX concentrations ont changé (comme 1 et 4), ou déduire l’ordre des coefficients stœchiométriques. Une vitesse insensible à [B] signifie ordre 0 en B (pas « ordre 1 »).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var sc = k.seg("Réaction A + B → P (loi de vitesse cachée)", [["r1", "I"], ["r2", "II"], ["r3", "III"], ["r4", "IV"]], "r2", function(){ demo.stop(); st.cfg = -1; st.mes = [0, 0, 0, 0]; gm.set("x"); gn.set("x"); launch([0, 1]); });
    var gm = k.seg("Ton hypothèse : ordre m en A", [["x", "?"], ["0", "0"], ["1", "1"], ["2", "2"]], "x", hyp);
    var gn = k.seg("Ton hypothèse : ordre n en B", [["x", "?"], ["0", "0"], ["1", "1"], ["2", "2"]], "x", hyp);
    k.button("Refaire la mesure", function(){ demo.stop(); launch(st.q); }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cfg = -1; });
    var ro = k.readouts(["Rapport des v₀", "Ordre trouvé", "k calculé", "Écart maximal prédiction/mesure"]);
    var nt = k.note("", "");
    var RD = 4.2, FIN = RD + 5, st = {M:{}, F:true, t:0, cfg:-1, q:[0, 1], r:0, T:0, mes:[0, 0, 0, 0], play:true, drag:false, verif:false}, G = {cols:[]}, tick = X.clock(), PC = {};
    function launch(q){ st.q = q; st.r = 0; st.play = true; st.verif = false; st.kc = 0; st.F = true; }
    function hyp(){ if (demo.on){ demo.stop(); st.mes = [1, 1, 1, 1]; st.r = FIN; } }
    function v0(s, i){ return X.rd(s.k * Math.pow(EXP[i][0], s.m) * Math.pow(EXP[i][1], s.n2) * NOISE[i], 3); }   /* une mesure = la valeur lue, à 3 chiffres : tous les calculs partent d’elle */
    /* durée filmée pour une paire : le bécher le plus rapide consomme environ 60 % de son réactif limitant */
    function dur(s, q){ var t = Math.min.apply(null, q.map(function(i){ return 0.62 * Math.min(EXP[i][0], EXP[i][1]) / v0(s, i); })), L = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30, 40, 60, 80], j = 0; while (j < L.length - 1 && L[j] < t * 0.98) j++; return L[j]; }
    /* [P](t) : loi de vitesse intégrée pas à pas (Runge-Kutta 4), arrêtée quand un réactif est épuisé */
    function curve(key, i, T){ var id = key + i + "/" + T; if (PC[id]) return PC[id]; var s = REAC[key], A0 = EXP[i][0], B0 = EXP[i][1], N = 600, h = T / N, y = 0, Y = [0], lim = Math.min(A0, B0), kk = v0(s, i) / (Math.pow(A0, s.m) * Math.pow(B0, s.n2)), j;
      function f(p){ var a = A0 - p, b = B0 - p; return a <= 0 || b <= 0 ? 0 : kk * Math.pow(a, s.m) * Math.pow(b, s.n2); }
      for (j = 0; j < N; j++){ var k1 = f(y), k2 = f(y + h * k1 / 2), k3 = f(y + h * k2 / 2), k4 = f(y + h * k3); y = Math.min(lim, y + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6); Y.push(y); }
      return (PC[id] = Y); }
    function at(Y, u){ var x = D.clamp(u, 0, 1) * (Y.length - 1), j = Math.min(Y.length - 2, Math.floor(x)); return D.lerp(Y[j], Y[j + 1], x - j); }
    c.pointer(function(type, p){
      var col = -1; G.cols.forEach(function(z, i){ if (X.inBox(z, p, 0)) col = i; }); var on = X.inBox(G.plot, p, 8);
      if (type === "move"){ c.cv.style.cursor = col >= 0 ? "pointer" : on ? "ew-resize" : "default"; return; }
      if (type === "down" && col >= 0){ var l = demo.on || st.r > RD ? null : st.der; demo.stop();   /* deux clics rapprochés = la paire voulue ; un seul clic = comparer à l'expérience de gauche */
        launch(l != null && l !== col ? [l, col] : st.q.indexOf(col) >= 0 ? [col, st.q[0] === col ? st.q[1] : st.q[0]] : [st.q[0], col]); st.der = col; render(); return; }
      if (type === "down" && on){ demo.stop(); st.F = true; st.kc = 0; st.drag = true; st.play = false; st.verif = false; }
      if (st.drag && type !== "up"){ st.r = D.clamp(G.ax.ix(p.x) / G.ax.T1, 0.001, 1) * RD; render(); }
      if (type === "up" && st.drag){ st.drag = false; st.play = true; }
    });
    /* places des particules d'un bécher : grille lâche, mélangée ; chaque A est associée à une B voisine */
    var PL = {};
    function places(nA, nB, w, h){ var id = [nA, nB, Math.round(w), Math.round(h)].join("/"); if (PL[id]) return PL[id];
      var N = nA + nB, nc = Math.ceil(Math.sqrt(N * w / h)), nr = Math.ceil(N / nc), L = [], i, j; while (nc * nr < N) nc++;
      for (i = 0; i < nc * nr; i++) L.push([((i % nc) + 0.5 + (X.hs(i, 3) - 0.5) * 0.35) * w / nc, (Math.floor(i / nc) + 0.5 + (X.hs(i, 4) - 0.5) * 0.35) * h / nr, X.hs(i, 9)]);
      L.sort(function(a, b){ return a[2] - b[2]; }); var A = L.slice(0, nA), B = L.slice(nA, N), prs = [];
      for (i = 0; i < Math.min(nA, nB); i++){ var best = 1e9, bj = 0, src = nA <= nB ? A : B, dst = nA <= nB ? B : A; for (j = i; j < dst.length; j++){ var d = Math.hypot(src[i][0] - dst[j][0], src[i][1] - dst[j][1]); if (d < best){ best = d; bj = j; } } var z = dst[i]; dst[i] = dst[bj]; dst[bj] = z; }
      return (PL[id] = {A:A, B:B}); }
    var CA = "#2f6fc4", CB = "#e0862a", CP = "#8a3fa8";
    function particules(ctx, x, y, w, h, i, Y, u, r){
      var nA = Math.round(EXP[i][0] * 100), nB = Math.round(EXP[i][1] * 100), Z = places(nA, nB, w, h), n = Math.min(nA, nB), E = [], j, P = at(Y, u) * 100, du = 0.42 / RD;
      function wig(q, s){ return [x + q[0] + Math.sin(st.T * 1.3 + s * 2.1) * 2.6, y + q[1] + Math.cos(st.T * 1.1 + s * 1.7) * 2.6]; }
      for (j = 0; j < Math.max(nA, nB); j++){ var a = j < nA ? wig(Z.A[j], j) : null, b = j < nB ? wig(Z.B[j], j + 50) : null, e = 0;
        if (j < n && P > j + 0.5 - 1e-9){ var lo = 0, hi = u, q; for (q = 0; q < 14; q++){ var mi = (lo + hi) / 2; if (at(Y, mi) * 100 > j + 0.5) hi = mi; else lo = mi; } e = D.clamp((u - hi) / du, 0, 1); }
        if (e >= 0.999 || (e > 0 && u >= 1)){ E.push({x:(a[0] + b[0]) / 2, y:(a[1] + b[1]) / 2, m:1, k:2, c:[[0, 0, r * 1.18]]}); continue; }
        var ee = D.ease(e), mx = a && b ? (a[0] + b[0]) / 2 : 0, my = a && b ? (a[1] + b[1]) / 2 : 0;
        if (a) E.push({x:D.lerp(a[0], mx, ee), y:D.lerp(a[1], my, ee), m:1, k:0, c:[[0, 0, r]], g:e > 0 ? "p" + j : null}); if (b) E.push({x:D.lerp(b[0], mx, ee), y:D.lerp(b[1], my, ee), m:1, k:1, c:[[0, 0, r]], g:e > 0 ? "p" + j : null}); }
      X.sep(E, 2, 12, X.inRect(x, y, x + w, y + h)); E.forEach(function(q){ X.ball(ctx, q.x, q.y, q.c[0][2], [CA, CB, CP][q.k]); }); }
    function nz(x){ return X.sg(x, 2).replace(/,0$/, ""); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), key = sc.value, s = REAC[key], q = st.q, r = st.r, kc = st.verif ? st.kc : 0, T1 = dur(s, q), u = D.clamp(r / RD, 0, 1), ts = u * T1, i, j;
      var C0 = dk ? "#4fd0a0" : "#0f7a5c", C1 = dk ? "#ff8fb8" : "#b3246b", GR = dk ? "#4fd0a0" : D.GREEN, COL = [C0, C1], ca = dk ? "#7fb2ff" : "#1a5fa8", cb = dk ? "#ffb35c" : "#b4600a", cp = dk ? "#cf9cf0" : "#7b3fa8";
      var tg = D.ease(X.u(r, RD + 0.15, RD + 0.8)), rat = r >= RD + 1.2, ord = r >= RD + 3; if (tg >= 1) q.forEach(function(z){ st.mes[z] = 1; });
      var A = EXP[q[0]], B = EXP[q[1]], rA = B[0] / A[0], rB = B[1] / A[1], ch = Math.abs(rA - 1) > 1e-9 ? (Math.abs(rB - 1) > 1e-9 ? "AB" : "A") : "B", va = v0(s, q[0]), vb = v0(s, q[1]), rv = vb / va, rc = ch === "A" ? rA : rB, od = ch === "AB" ? null : Math.log(rv) / Math.log(rc), on = od == null ? null : Math.round(od), lt = ch === "B" ? "n" : "m", co = ch === "B" ? cb : ca;   /* l’ordre prend la couleur du réactif concerné */
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var sup = ["⁰", "", "²"], law = "v = k" + (s.m ? "[A]" + sup[s.m] : "") + (s.n2 ? "[B]" + sup[s.n2] : ""), hm = gm.value, hn = gn.value, ok = hm !== "x" && hn !== "x", ref = st.mes.indexOf(1), k0 = ok && ref >= 0 ? v0(s, ref) / (Math.pow(EXP[ref][0], +hm) * Math.pow(EXP[ref][1], +hn)) : null, em = 0, nm = 0;
      function pred(z){ return k0 * Math.pow(EXP[z][0], +hm) * Math.pow(EXP[z][1], +hn); }
      if (k0 != null) for (i = 0; i < 4; i++) if (st.mes[i]){ nm++; em = Math.max(em, Math.abs(pred(i) / v0(s, i) - 1)); }
      var good = k0 != null && nm >= 3 && em < 0.03, hl = "v = k" + (+hm ? "[A]" + sup[+hm] : "") + (+hn ? "[B]" + sup[+hn] : ""), un = k0 != null ? UNK[+hm + +hn] : "";
      var part = ch === "AB" ? "[A] × " + nz(rA) + ", [B] × " + nz(rB) : ch === "A" ? "[A] × " + nz(rA) : "[B] × " + nz(rB), rr = ch === "AB" ? X.sg(rv, 3) : nz(Math.pow(rc, on));
      var fini = good && (st.verif ? r >= RD + 1.2 : r >= RD + 0.8 && !demo.on);
      var tst = st.verif && k0 != null, kt = k0 != null ? X.sg(k0, 3) + " " + un : "", vt = rr === "1" ? "v₀ ne change pas" : "v₀ × " + rr, big = tst && !fini ? [[hl]] : fini ? [[hl, GR]] : rat ? (ch === "AB" ? [["[A] et [B] ont changé", D.RED]] : {a:[[[part, co], [" → "], [vt, C1]], [[part, co], [" → "], [rr === "1" ? "v₀ × 1" : vt, C1]]]}) : [[ch === "AB" ? "[A] et [B] changent" : part, ch === "AB" ? D.INK : co], [ch === "AB" ? "" : " : v₀ × ?"]];
      var small = tst && !fini ? (kc ? ["la loi est trouvée : il manque k"] : ["k = " + kt + " · test sur l’expérience 4", "k = " + kt]) : fini ? ["k = " + kt + " · ordre global " + (+hm + +hn), "k = " + kt] : ord && od != null ? [rr + " = " + nz(rc) + "^{" + on + "} : ordre " + lt + " = " + on + " en " + ch] : ["réaction " + s.n + " : A + B → P, vitesse mesurée à l’origine", "réaction " + s.n + " : A + B → P"];
      var sy = X.head(ctx, W, big, small, fini ? {t:["écart max des " + nm + " : " + X.fx(em * 100, 1) + " %", "max des " + nm + " : " + X.fx(em * 100, 1) + " %", "≤ " + X.fx(em * 100, 1) + " %"], c:GR} : ord && od != null ? {t:lt + " = " + on, c:co} : null);
      /* ---- scène : deux béchers et un chronomètre ---- */
      var sh = 222; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var msg = kc ? ["On calcule k avec l’expérience 1", "k, avec l’expérience 1"] : st.verif ? (r < RD + 1.2 ? ["La loi prévoit-elle l’expérience 4 ?", "Et l’expérience 4 ?"] : ["La loi prévoit bien l’expérience 4", "L’expérience 4 confirme"]) : r < RD ? (ch === "AB" ? ["On change [A] et [B] : que peut-on conclure ?", "On change [A] et [B] : que conclure ?", "On change [A] et [B]"] : ["On " + (rc === 2 ? "double [" + ch + "]" : "multiplie [" + ch + "] par " + nz(rc)) + " : et la vitesse ?", "Et la vitesse ?"]) : r < RD + 1.2 ? ["La pente à l’origine donne v₀"] : ch === "AB" ? ["Cette paire seule ne suffit pas"] : ord ? ["Ordre " + on + " en " + ch] : ["On compare les vitesses initiales", "On compare les deux v₀"];
      X.msg(ctx, st.M, msg, W, sy + 21, ord && !st.verif && ch !== "AB" ? co : D.INK, st.T, st.F); st.F = false;
      var gap = mob ? 62 : 92, bw = Math.min(210, (W - 20 - 32 - gap) / 2), bh = 118, by = sy + 62, xs = [W / 2 - gap / 2 - bw, W / 2 + gap / 2];
      X.bench(ctx, 20, W - 20, by + bh + 4);
      q.forEach(function(z, g){ var Y = curve(key, z, T1), p = at(Y, u), f = Math.pow(Math.min(1, p / 0.085), 0.8), x = xs[g], fill = D.rgba("rgb(" + [0, 1, 2].map(function(v){ return Math.round(D.lerp((dk ? [86, 132, 190] : [205, 226, 245])[v], (dk ? [150, 80, 200] : [168, 104, 206])[v], f)); }).join(",") + ")", dk ? 0.35 + 0.35 * f : 0.75);
        BKV.draw(ctx, D, x, by, bw, bh, 0.84, fill, {ticks:false, inside:function(ly){ particules(ctx, x + 9, ly + 7, bw - 31, by + bh - 9 - ly - 7, z, Y, u, mob ? 3.9 : 5); }});
        D.tag(ctx, "expérience " + (z + 1), x + bw / 2, by - 11, {s:mob ? 12 : 13, c:COL[g], stroke:COL[g]});
        var ly2 = by + bh + 23, sa = "[A] = " + X.fx(EXP[z][0], 2), sb = "[B] = " + X.fx(EXP[z][1], 2), fs = W < 330 ? 11 : mob ? 12.5 : 14.5, wa = D.tw(ctx, sa, fs, 800), wb = D.tw(ctx, sb, fs, 800), g2 = W < 330 ? 7 : mob ? 8 : 14, x0 = x + bw / 2 - (wa + wb + g2) / 2;
        [[sa, x0, wa, ca, g && ch !== "B"], [sb, x0 + wa + g2, wb, cb, g && ch !== "A"]].forEach(function(t){ if (t[4]) D.raw(ctx, function(){ D.rr(ctx, t[1] - 4, ly2 - 11, t[2] + 8, 22, 6); ctx.fillStyle = dk ? "rgba(255,200,90,.18)" : "#fdf0cf"; ctx.fill(); }); D.T(ctx, t[0], t[1], ly2, {s:fs, w:800, c:t[3], a:"left"}); }); });
      X.chrono(ctx, W / 2, by + 44, mob ? 23 : 32, u); D.T(ctx, X.fx(ts, 1) + " s", W / 2, by + (mob ? 82 : 92), {s:mob ? 15 : 18, w:800});
      var pw = D.tw(ctx, "P", 15, 800) + 16; X.ball(ctx, W / 2 - pw / 2 + 6, by + bh - 8, mob ? 5 : 6, CP); D.T(ctx, "P", W / 2 + pw / 2, by + bh - 7.5, {s:15, w:800, c:cp, a:"right"});
      /* ---- graphe [P](t) : courbes puis tangentes à l'origine ---- */
      var gy = sy + sh + 8, gh = 182; D.card(ctx, 10, gy, W - 20, gh);
      var V = function(z){ return X.sg(v0(s, z) * 1000, 3); };
      if (kc){   /* avant la prévision : k, calculé une fois la loi connue */
        var e1 = EXP[0], ft = "(" + (+hm ? X.fx(e1[0], 2) + sup[+hm] : "") + (+hm && +hn ? " × " : "") + (+hn ? X.fx(e1[1], 2) + sup[+hn] : "") + ")", va1 = X.sg(v0(s, 0) * 1000, 3) + "·10⁻³", KL = [[["loi trouvée : "], ["v₀ = " + hl.slice(4), GR]], [["k = v₀ ÷ (" + hl.slice(5) + ")"]], kc > 0.45 ? {a:[[["k = " + va1 + " ÷ " + ft]], [["= " + va1 + " ÷ " + ft]]]} : null, kc > 1.1 ? [["k = "], [kt, GR]] : null];
        X.lines(ctx, KL, 26, gy + 32, 38, W - 52, mob ? 16 : 19); G.plot = null; }
      else {
      var Ym = q.map(function(z){ return curve(key, z, T1)[600]; }), ym = Math.max(Ym[0], Ym[1]) * 1.18, dy = X.step125(ym, 4), pr = mob ? W * 0.53 : W * 0.56, yt = X.ticks(0, ym, 4), dd = Math.max(0, -Math.floor(Math.log(dy) / LN10 + 1e-9));
      var pa = Math.abs(vb / va - 1) < 0.1, a = X.plot(ctx, {L:mob ? 48 : 54, R:pr, T:gy + 36, B:gy + gh - 42, x0:0, x1:T1, y0:0, y1:ym, xt:X.ticks(0, T1, mob ? 4 : 5), yt:yt.map(function(t){ return [t[0], X.fx(t[0], dd)]; }), yl:null, xl:"t (s)"}); D.T(ctx, "[P] (mol/L)", 22, a.T - 16, {s:13, w:800, c:cp, a:"left"}); a.T1 = T1; G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      X.clipFn(ctx, a, function(){
        q.forEach(function(z, g){ var Y = curve(key, z, T1), v = v0(s, z), P = [], n = Math.max(1, Math.round(120 * u)); for (j = 0; j <= n; j++){ var uu = u * j / n; P.push([a.X(uu * T1), a.Y(at(Y, uu))]); }
          if (tg > 0){ var te = Math.min(T1, ym / v) * tg; D.line(ctx, [[a.X(0), a.Y(0)], [a.X(te), a.Y(v * te)]], COL[g], 1.8, [6, 5]); }
          if (u > 0) D.line(ctx, P, COL[g], pa && !g ? 5 : 3.2, pa && g ? [9, 8] : null);   /* courbes confondues : la seconde en tirets par-dessus la première */
          }); });
      q.forEach(function(z, g){ var p = at(curve(key, z, T1), u); if (u < 1) X.dot(ctx, a.X(ts), a.Y(p), COL[g], 5); });
      /* étiquettes v₀ au bout des tangentes */
      if (tg >= 1){ var LB = q.map(function(z, g){ return {v:v0(s, z), Y:curve(key, z, T1), g:g, z:z}; }).sort(function(m, n){ return n.v - m.v; });
        LB.forEach(function(l, o){ var t = "exp. " + (l.z + 1), tw = D.tw(ctx, t, 13, 800), te = Math.min(T1, ym / l.v), xx, yy;
          if (!o){ xx = a.X(te * 0.62) - tw - 8; yy = a.Y(l.v * te * 0.62) - 7; if (xx < a.L + 5){ xx = a.X(te) + 6; yy = a.T + 8; if (xx + tw > a.R) xx = a.R - tw - 2; } }
          else { xx = a.R - tw - 4; var cy = a.Y(at(l.Y, (xx - a.L) / (a.R - a.L))); yy = cy + 24 <= a.B ? cy + 15 : a.Y(l.v * T1) - 12; }
          D.T(ctx, t, xx, yy, {s:13, w:800, c:COL[l.g], a:"left", halo:X.halo(ctx), hw:4}); }); }
      /* à droite : le raisonnement, ligne après ligne */
      var rx = pr + (mob ? 13 : 24), mw = W - 24 - rx, fs2 = mob ? 13 : 15, L = [];
      if (st.verif){ if (k0 != null){ var pq = X.sg(k0, 3) + (+hm ? " × " + X.fx(EXP[3][0], 2) + sup[+hm] : "") + (+hn ? " × " + X.fx(EXP[3][1], 2) + sup[+hn] : ""); L.push({a:[[["prévu : v₀ = " + hl.slice(4)]], [["v₀ = " + hl.slice(4)]]]}); L.push([["= " + pq]]); L.push({a:[[["= " + X.sg(pred(3) * 1000, 3) + "·10⁻³ mol/(L·s)"]], [["= " + X.sg(pred(3) * 1000, 3) + "·10⁻³"]]]}); } if (rat){ L.push([["mesuré : "], [X.sg(vb * 1000, 3) + "·10⁻³", C1]]); if (k0 != null) L.push([["écart " + X.fx(Math.abs(pred(3) / vb - 1) * 100, 1) + " %", GR]]); } }
      else { if (tg < 1){ L.push([["v₀ = pente de la", D.MUT]], [["tangente à l’origine", D.MUT]]); } else { L.push([["v₀ en 10⁻³ mol/(L·s)", D.MUT]]); L.push([["exp. " + (q[0] + 1) + " : v₀ = " + V(q[0]), C0]], [["exp. " + (q[1] + 1) + " : v₀ = " + V(q[1]), C1]]); } if (rat) L.push([[V(q[1]) + " ÷ " + V(q[0]) + " = " + X.sg(rv, 3)]]);
        if (r >= RD + 2.1) L.push(ch === "AB" ? [["deux causes à la fois :", D.RED]] : [[nz(rc) + "^{" + lt + "} = " + X.sg(rv, 3)]]); if (ord) L.push(ch === "AB" ? {a:[[["cette paire ne suffit pas", D.RED]], [["paire insuffisante", D.RED]]]} : [[lt + " = " + X.fx(od, 2).replace(/^−0,00$/, "0,00") + " ≈ " + on, co]]); }
      X.lines(ctx, L, rx, gy + 24, st.verif ? 28 : 27, mw, fs2);
      }
      /* ---- tableau des expériences : une colonne par expérience, à cliquer ---- */
      var ty = gy + gh + 8, th = H - ty - 10; D.card(ctx, 10, ty, W - 20, th);
      var lw = mob ? 84 : 132, cw = (W - 20 - lw - 6) / 4, rows = k0 != null ? 5 : 4, y0 = ty + 14, rh = (th - 12) / rows, fr = mob ? 13 : 14.5; G.cols = [];
      for (i = 0; i < 4; i++){ var cx = 10 + lw + i * cw, g = q.indexOf(i); G.cols.push([cx, ty, cx + cw, ty + th]); if (g >= 0) (function(g, cx){ D.raw(ctx, function(){ D.rr(ctx, cx + 2, ty + 4, cw - 4, th - 8, 8); ctx.fillStyle = D.rgba(COL[g], dk ? 0.16 : 0.10); ctx.fill(); ctx.strokeStyle = D.rgba(COL[g], 0.75); ctx.lineWidth = 1.4; ctx.stroke(); }); })(g, cx); }
      var yy = y0 + rh * 0.5 - 8; [["expérience"], ["[A] (mol/L)", ca], ["[B] (mol/L)", cb], [mob ? "v₀ (10⁻³)" : "v₀ (10⁻³) mesurée"], [mob ? "v₀ prédite" : "v₀ (10⁻³) prédite"]].slice(0, rows).forEach(function(l, o){ D.T(ctx, l[0], 22, yy + o * rh, {s:mob ? 12 : 12.5, w:700, c:l[1] || D.MUT, a:"left"}); });
      for (i = 0; i < 4; i++){ var xx2 = 10 + lw + (i + 0.5) * cw, g2 = q.indexOf(i), cc = g2 >= 0 ? COL[g2] : D.INK; D.T(ctx, String(i + 1), xx2, yy, {s:fr + 1, w:800, c:cc}); D.T(ctx, X.fx(EXP[i][0], 2), xx2, yy + rh, {s:fr, w:800, c:ca}); D.T(ctx, X.fx(EXP[i][1], 2), xx2, yy + 2 * rh, {s:fr, w:800, c:cb}); D.T(ctx, st.mes[i] ? V(i) : "?", xx2, yy + 3 * rh, {s:fr, w:800, c:st.mes[i] ? cc : D.MUT});
        if (k0 != null){ var pv = pred(i) * 1000, e2 = Math.abs(pred(i) / v0(s, i) - 1); D.T(ctx, X.sg(pv, 3), xx2, yy + 4 * rh, {s:fr, w:800, c:!st.mes[i] ? D.MUT : e2 < 0.03 ? (dk ? "#4fd0a0" : D.GREEN) : D.RED}); } }
      /* ---- lectures ---- */
      ro.set(0, rat ? "× " + X.sg(rv, 3) : "—"); ro.set(1, ord ? (od == null ? "deux changements" : lt + " ≈ " + X.fx(od, 2).replace(/^−0,00$/, "0,00")) : "—"); ro.set(2, k0 != null ? X.htm(X.sg(k0, 3)) + " " + un.replace("s⁻¹", "s<sup>−1</sup>") : "—"); ro.set(3, k0 != null && nm > 1 ? X.fx(em * 100, 1) + " %" : "—");
      var base = " Dans les béchers : une bille pour 0,01 mol/L ; le film est accéléré ou ralenti selon la réaction. v₀ en 10<sup>−3</sup> mol/(L·s) dans le tableau, mesures à 1 % près environ.";
      if (k0 != null && nm >= 3) nt.set(em < 0.03 ? "Ta loi v = k[A]<sup>" + hm + "</sup>[B]<sup>" + hn + "</sup> reproduit les " + nm + " mesures faites (écart &lt; 3 %). Ordre global : " + (+hm + +hn) + ". k = v₀/(" + ((+hm ? "[A]" + (+hm > 1 ? "<sup>" + hm + "</sup>" : "") : "") + (+hn ? "[B]" + (+hn > 1 ? "<sup>" + hn + "</sup>" : "") : "") || "1") + ") = " + X.htm(kt).replace(/²/g, "<sup>2</sup>").replace(/³/g, "<sup>3</sup>").replace("s⁻¹", "s<sup>−1</sup>") + "." + (nm < 4 ? " Mesure aussi la dernière expérience pour la vérifier." : "") : "Ta loi ne reproduit pas toutes les mesures : revois l’ordre d’un des deux réactifs.", em < 0.03 ? "ok" : "warn");
      else if (rat && ch === "AB") nt.set("Entre ces deux expériences, [A] et [B] ont changé toutes les deux : le rapport des vitesses mélange deux effets. Choisis une paire où une seule concentration change (1 et 2, ou 1 et 3)." + base, "warn");
      else nt.set("Clique une colonne du tableau pour changer d’expérience ; glisse sur le graphe pour revenir au début." + base, "");
    }
    k.draw(render);
    /* démo : [B] × 2, [A] × 2, puis k (KC s) et l’expérience 4 */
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
