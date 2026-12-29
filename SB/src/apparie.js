/* refonte vague 7 (29/12/2026) : 12 patients côte à côte, chacun avec sa flèche avant → après ; on les confond en deux groupes (le test indépendant), puis on aligne leurs départs : il ne reste que les différences (le test apparié) */
var SIG = 15, GR = 14;   /* même tirage de départ que l'ancienne version de la page */
SFA.sim({
  id: "us-c08-student-apparie", ch: "c08", tag: "Classique · gain de puissance",
  titre: "Avant / après : l'avantage de l'appariement",
  resume: "Les mêmes patients mesurés deux fois : en alignant leurs départs, on ne garde que les différences, et l'erreur standard fond.",
  but: "Chaque colonne est un patient : sa tension avant (rond gris) et après traitement (rond bleu). Fais glisser un rond bleu à la souris ou au doigt, ou change la vue : par patient, deux groupes mélangés, départs alignés. Compare les deux intervalles du bas : même écart moyen, deux erreurs standard.",
  aRetenir: "Test apparié : on analyse les différences individuelles d<sub>i</sub> = après − avant, t = d̄/(s<sub>d</sub>/√n), ν = n − 1. Plus la corrélation avant/après est forte, plus s<sub>d</sub> est petit, plus le test est puissant. Condition : des différences à peu près normales, surtout si n est petit.",
  piege: "Données appariées analysées comme deux groupes indépendants : on perd de la puissance (dès que la corrélation est nettement positive). À l'inverse, deux groupes indépendants ne doivent jamais être « appariés » artificiellement.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31.8;
    var vue = k.seg("Vue", [["pat", "par patient"], ["gr", "deux groupes"], ["al", "départs alignés"]], "pat", function(){ stop(); });
    var d = k.slider("Vraie baisse moyenne", 0, 12, 0.5, 5, "mmHg", function(){ stop(); }), rho = k.slider("Corrélation avant/après ρ", 0, 0.95, 0.05, 0.8, "", function(){ stop(); }), n = k.slider("Nombre de patients n", 6, 40, 1, 12, "", function(){ stop(); tire(st.seed); });
    k.button("Nouveau tirage", function(){ stop(); tire(1 + Math.floor(Math.random() * 1e6)); }, true); k.button("Annuler mes gestes", function(){ stop(); st.dy = {}; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Écart moyen d̄ (après − avant)", "Écart-type des différences", "p, test apparié", "p, deux groupes indépendants"]), nt = D.note(k);
    var st = {z: [], dy: {}, a: 1, b: 1, g: 0, al: 0, ia: 1, ii: 1, fo: 0, T: 0, wake: 7, drag: -1, lo: 100, hi: 170, i0: -25, i1: 15};
    function tire(seed){ var r = ST.rng(seed * 9973 + n.value), i; st.seed = seed; st.z = []; st.dy = {}; for (i = 0; i < n.value; i++) st.z.push([ST.randn(r), ST.randn(r), ST.randn(r)]); }
    function calc(){ var N = st.z.length, sb = SIG * Math.sqrt(rho.value), sw = SIG * Math.sqrt(1 - rho.value), o = {n: N, x: [], y: [], d: []}, i; for (i = 0; i < N; i++){ var ba = 140 + sb * st.z[i][0]; o.x.push(ba + sw * st.z[i][1]); o.y.push(ba - d.value + sw * st.z[i][2] + (st.dy[i] || 0)); o.d.push(o.y[i] - o.x[i]); }
      o.m = ST.mean(o.d); o.s = ST.sd(o.d); o.es = o.s / Math.sqrt(N); o.t = o.m / o.es; o.p = 2 * ST.tcdf(-Math.abs(o.t), N - 1); o.h = ST.tppf(0.975, N - 1) * o.es; o.mx = ST.mean(o.x); o.my = ST.mean(o.y); o.sx = ST.sd(o.x); o.sy = ST.sd(o.y);
      var u = o.sx * o.sx / N, v = o.sy * o.sy / N; o.ei = Math.sqrt(u + v); o.nu = Math.pow(u + v, 2) / ((u * u + v * v) / (N - 1)); o.ti = o.m / o.ei; o.pi = 2 * ST.tcdf(-Math.abs(o.ti), o.nu); o.hi = ST.tppf(0.975, o.nu) * o.ei; o.bas = o.d.filter(function(q){ return q < 0; }).length; return o; }
    function borne(o, al){ var a = Math.min.apply(null, o.x.concat(o.y)), b = Math.max.apply(null, o.x.concat(o.y)); if (al){ a = Math.min(a, o.mx + Math.min.apply(null, o.d)); b = Math.max(b, o.mx + Math.max.apply(null, o.d)); } return [Math.floor((a - 4) / 10) * 10, Math.ceil((b + 4) / 10) * 10]; }
    function stop(){ if (demo.on) rho.set(Math.round(rho.value * 20) / 20); demo.stop(); st.a = st.b = st.ia = st.ii = 1; st.fo = 0; }
    var X0 = null, X1 = null, R1 = 0.1;
    function start(){ d.set(5); n.set(12); rho.set(0.8); tire(GR); X0 = calc(); st.lo = borne(X0)[0]; st.hi = borne(X0)[1]; drive(0); }
    function cal(){ d.set(5); n.set(12); rho.set(R1); tire(GR); X1 = calc(); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var e = function(a, b){ return D.ease(D.u(t, a, b)); }; st.a = D.u(t, 0.05, 2); st.b = D.u(t, 2.4, 4.1); st.g = e(6.4, 7.6) - e(12, 13.1); st.al = e(14.2, 15.6) - e(24.2, 24.9); st.ii = D.u(t, 7.9, 8.8); st.ia = D.u(t, 16.1, 16.9); st.fo = D.u(t, 20, 20.4) - D.u(t, 23.8, 24.1);
      rho.set(D.lerp(0.8, R1, e(25.1, 27.3))); vue.set(t > 6.4 && t < 12 ? "gr" : t > 14.2 && t < 24.2 ? "al" : "pat"); }
    function pt(p){ return "p" + D.pv(p); }
    function titre(t){ var m = "− " + D.fx(Math.abs(X0.m), 1); return D.titre(t, [[0, "La tension a-t-elle baissé ?", ["12 patients, mesurés avant puis après un traitement", "12 patients, avant et après"]],
        [2.3, "Puis après le traitement", ["un trait par patient, de l'avant à l'après", "un trait par patient"]],
        [4.2, "Après : " + X0.bas + " baisses sur 12", ["écart moyen : " + m + " mmHg. Hasard ou effet ?", "écart moyen : " + m + " mmHg"]],
        [6.4, "Comme deux groupes distincts ?", ["on oublie qui est qui, et on compare les moyennes", "on oublie qui est qui"]],
        [8.8, [[pt(X0.pi) + " : non significatif", D.OTX]], ["les patients diffèrent trop entre eux : l'écart s'y noie", "l'écart se noie entre les patients"]],
        [11.9, "Mais ce sont les mêmes !", ["chaque patient est son propre témoin", "chacun est son propre témoin"]],
        [14.1, "On aligne les départs", ["il ne reste que les différences après − avant", "il ne reste que les différences"]],
        [16.9, [[pt(X0.p) + " : significatif à 5 %", D.BLUE]], ["même écart moyen, erreur standard près de 3 fois plus petite", "erreur standard près de 3 fois plus petite", "erreur près de 3 fois plus petite"]],
        [20, "Tout est dans l'erreur standard", ["elle ne compte que la dispersion des différences", "seules les différences comptent"]],
        [24, "Patients moins réguliers ?", ["autre exemple : l'après suit moins bien l'avant (corrélation 0,1)", "autre exemple : corrélation 0,1 au lieu de 0,8", "autre exemple : corrélation 0,1"]],
        [27.1, [["L'avantage fond : " + pt(X1.p), D.OTX]], ["erreur standard " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, contre près de 3 fois avant", "erreur standard " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, contre près de 3", "erreur " + D.fx(X1.ei / X1.es, 1) + " fois plus petite, au lieu de " + D.fx(X0.ei / X0.es, 1)]],
        [29.5, "Mêmes patients ? Test apparié", ["c'est le plan de l'étude qui choisit le test, pas la p-valeur", "le plan de l'étude choisit le test"]]]); }
    /* ---- gestes : un rond bleu ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), j = -1, bd = 17; (G.pt || []).forEach(function(z, i){ var e = Math.hypot(z[0] - p.x, z[1] - p.y); if (e < bd){ bd = e; j = i; } });
      if (type === "move"){ c.cv.style.cursor = j >= 0 ? "ns-resize" : "default"; return; }
      if (type === "down" && j >= 0){ stop(); st.drag = j; st.off = G.pt[j][1] - p.y; }
      if (type === "drag" && st.drag >= 0){ var o = calc(), i = st.drag, v = G.inv(D.clamp(p.y + st.off, G.T, G.B)) + st.al * (o.x[i] - o.mx); st.dy[i] = (st.dy[i] || 0) + Math.round(v) - o.y[i]; }
      if (type === "up") st.drag = -1; k.redraw(); });
    /* ---- dessin ---- */
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = calc(), N = o.n, i, h, GA = "#6a7079", f1 = function(v){ return (v < -0.05 ? "− " : v > 0.05 ? "+ " : "") + D.fx(Math.abs(v), 1); };
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["Apparié : " + pt(o.p), D.BLUE]], ["en deux groupes indépendants (à tort) : " + pt(o.pi) + " ; même écart moyen " + f1(o.m) + " mmHg", "deux groupes (à tort) : " + pt(o.pi) + " ; écart " + f1(o.m), "deux groupes (à tort) : " + pt(o.pi)]);
      /* ---- les patients ---- */
      var y0 = 90, hA = 302, L = 54, R = W - 26, T = y0 + 42, B = y0 + hA - 74, Y = function(v){ return B - (v - st.lo) / (st.hi - st.lo) * (B - T); }, g = st.g, al = st.al, pas = (R - L) / N, X = function(q){ return L + (q + 0.5) * pas; }, rs = Math.min(9, pas / 3.7), rp = Math.min(6, Math.max(3, pas * 0.24)), xg = [L + (R - L) * 0.27, L + (R - L) * 0.73]; G.inv = function(y){ return st.lo + (B - y) / (B - T) * (st.hi - st.lo); }; G.T = T; G.B = B; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, al > 0.5 ? ["écart à la tension de départ (mmHg)", "écart au départ (mmHg)"] : ["tension systolique (mmHg)", "tension (mmHg)"], 22, y0 + 18, W * 0.5, {s: 13.5, w: 800, a: "left"});
      var lx = W - 22; [["après", D.BLUE], ["avant", GA]].forEach(function(q){ var w = D.T(ctx, q[0], lx, y0 + 18, {s: 13.5, w: 800, c: q[1], a: "right"}); D.disc(ctx, lx - w - 11, y0 + 18, 5, q[1]); lx -= w + 30; });
      /* graduations : tension, puis écart au départ (0 à la hauteur de la moyenne « avant ») */
      var gr = []; for (var pg = st.hi - st.lo > 81 ? 20 : 10, v = Math.ceil(st.lo / pg - 0.02) * pg; v <= st.hi + 0.1; v += pg) gr.push([v, String(v), 1 - D.u(al, 0, 0.4)]); for (v = -40; v <= 40; v += 10){ var yv = o.mx + v; if (yv >= st.lo && yv <= st.hi) gr.push([yv, v < 0 ? "−" + -v : v > 0 ? "+" + v : "0", D.u(al, 0.6, 1)]); }
      gr.forEach(function(q){ if (q[2] <= 0) return; ctx.save(); ctx.globalAlpha = q[2]; D.raw(ctx, function(){ D.line(ctx, [[L - 4, Y(q[0])], [R, Y(q[0])]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, q[1], L - 10, Y(q[0]), {s: 12.5, w: 600, c: D.MUT, a: "right"}); ctx.restore(); });
      if (al > 0){ ctx.save(); ctx.globalAlpha = al; D.trait(ctx, L - 4, Y(o.mx), R, Y(o.mx)); ctx.restore(); }
      G.pt = []; var ys = B + 23, dev = [];
      for (i = 0; i < N; i++){ var a = on ? D.u(st.a * N * 1.15 - i, 0, 1.6) : 1, b = on ? D.u(st.b * N * 1.15 - i, 0, 1.6) : 1, dec = al * (o.x[i] - o.mx), jx = ((i * 7) % 11 - 5) / 5 * Math.min(34, (R - L) * 0.09), xa = D.lerp(X(i), xg[0] + jx, g), xb = D.lerp(X(i), xg[1] + jx, g), ya = Y(o.x[i] - dec), yb = Y(o.y[i] - dec), col = o.d[i] < 0 ? D.BLUE : D.mix(D.BLUE, D.RED, (on ? D.u(t, 4.2, 4.5) : 1) * (1 - D.u(g, 0.2, 0.6))); if (a <= 0) continue;
        D.pion(ctx, X(i), ys, rs, i === st.drag ? D.ORANGE : D.TONS[i % 4], D.u(a, 0, 0.3) * (1 - D.u(g, 0, 0.5))); dev.push([xa, ya, xb, yb, a, b, col]);
        if (g < 1) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.5 * (1 - g) * a; D.line(ctx, [[X(i), Math.max(ya, yb) + rp + 3], [X(i), ys - rs - 3]], dk ? "rgba(150,175,215,.35)" : "rgba(95,115,145,.35)", 1, [2, 3]); ctx.restore(); });
        if (b > 0 && g < 1){ ctx.save(); ctx.globalAlpha = 1 - g; var ye = D.lerp(ya, yb, D.ease(b)), le = Math.abs(ye - ya); if (le > rp * 2 + 1) D.line(ctx, [[xa, ya + (ye > ya ? 1 : -1) * rp], [xb, ye]], col, Math.max(2, rp * 0.62)); ctx.restore(); } }
      dev.forEach(function(q, z){ D.disc(ctx, q[0], D.lerp(q[1] - 14, q[1], D.ease(q[4])), (rp + 1.8) * D.u(q[4], 0, 0.6), GA); if (q[5] > 0){ var ye = D.lerp(q[1], q[3], D.ease(q[5])); D.raw(ctx, function(){ D.disc(ctx, q[2], ye, rp + 0.9, dk ? D.N.card : "#ffffff"); }); D.disc(ctx, q[2], ye, rp, q[6]); } G.pt[z] = [q[2], q[3]]; });
      if (!on && st.drag < 0 && G.pt.length) D.appel(ctx, G.pt[0][0], G.pt[0][1], rp + 1, D.BLUE, st.T);
      if (st.drag >= 0){ var pj = G.pt[st.drag], tj = al > 0.5 ? f1(o.d[st.drag]) + " mmHg" : D.fx(o.y[st.drag], 0) + " mmHg", wj = D.tagW(ctx, tj, 13.5); D.tag(ctx, tj, D.clamp(pj[0], L + wj / 2, R - wj / 2), Math.max(T, pj[1] - 22), {s: 13.5, c: D.BLUE}); }
      /* deux groupes : moyenne ± écart-type de chacun */
      if (g > 0.4){ ctx.save(); ctx.globalAlpha = D.u(g, 0.5, 1); [[xg[0], o.mx, o.sx, "avant", GA, -1], [xg[1], o.my, o.sy, "après", D.BLUE, 1]].forEach(function(q){ var xx = q[0] + q[5] * Math.min(52, (R - L) * 0.13), ec = 7; D.line(ctx, [[xx, Y(q[1] - q[2])], [xx, Y(q[1] + q[2])]], q[4], 4); D.line(ctx, [[xx - ec, Y(q[1] - q[2])], [xx + ec, Y(q[1] - q[2])]], q[4], 3); D.line(ctx, [[xx - ec, Y(q[1] + q[2])], [xx + ec, Y(q[1] + q[2])]], q[4], 3); D.losange(ctx, xx, Y(q[1]), 8, 8, D.RED);
          if (mob){ D.T(ctx, q[3], q[0], ys - 2, {s: 14.5, w: 800, c: q[4]}); D.T(ctx, D.fx(q[1], 1) + " ± " + D.fx(q[2], 1), q[0], ys + 17, {s: 14.5, w: 800, c: q[4]}); } else D.fit(ctx, [q[3] + " : " + D.fx(q[1], 1) + " ± " + D.fx(q[2], 1)], q[0], ys + 8, (R - L) / 2 - 12, {s: 14.5, w: 800, c: q[4]}); }); ctx.restore(); }
      /* départs alignés : écart moyen */
      if (al > 0.5){ ctx.save(); ctx.globalAlpha = D.u(al, 0.6, 1); D.line(ctx, [[L, Y(o.my)], [R, Y(o.my)]], D.RED, 2.6, [7, 4]); ctx.restore(); }
      if (g < 0.5){ if (al > 0.5) D.fit(ctx, ["pointillé : écart moyen d̄ = " + f1(o.m) + " mmHg", "écart moyen d̄ : " + f1(o.m) + " mmHg"], (L + R) / 2, y0 + hA - 14, W - 60, {s: 13.5, w: 800, c: D.RED});
        else if (on && t < 4.2) D.T(ctx, "un patient par colonne", (L + R) / 2, y0 + hA - 14, {s: 13.5, w: 800, c: D.MUT}); else D.seg(ctx, mob ? [["bleu : baisse", D.BLUE], ["  ·  ", D.MUT], ["rouge : hausse", D.RED]] : [["trait bleu : la tension baisse", D.BLUE], ["  ·  ", D.MUT], ["rouge : elle monte", D.RED]], (L + R) / 2, y0 + hA - 14, 13.5, "center"); }
      /* ---- les deux tests, sur la même échelle ---- */
      var yb2 = y0 + hA + 8, hB = 610 - yb2, L2 = 30, R2 = W - 30, a0 = on ? -25 : st.i0, a1 = on ? 15 : st.i1, XX = function(v){ return L2 + (v - a0) / (a1 - a0) * (R2 - L2); }, ax = 610 - 27, fo = st.fo; D.card(ctx, 10, yb2, W - 20, hB);
      if (fo < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * fo; D.fit(ctx, ["écart moyen et son IC à 95 % (mmHg)", "écart moyen, IC à 95 % (mmHg)"], 22, yb2 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
        for (v = Math.ceil(a0 / 10) * 10; v <= a1; v += 10) if (v !== 0 && XX(v) > 34 && XX(v) < W - 34) D.T(ctx, (v < 0 ? "−" : "+") + Math.abs(v), XX(v), ax + 13, {s: 12.5, w: 600, c: D.MUT}); D.T(ctx, "0", XX(0), ax + 13, {s: 13, w: 800});
        D.line(ctx, [[XX(0), yb2 + 32], [XX(0), ax]], D.INK, 1.6, [5, 4]); D.trait(ctx, L2 - 6, ax, R2 + 6, ax);
        if (!on || t >= 6.4) ligne(yb2 + 48, !on || t >= 11.9 ? ["deux groupes (à tort)", "2 groupes (à tort)"] : ["deux groupes"], o.hi, o.pi, D.ORANGE, D.OTX, st.ii); if (!on || t >= 14.1) ligne(yb2 + 109, ["test apparié"], o.h, o.p, D.BLUE, D.BLUE, st.ia);
        if (on && t < 6.4){ ctx.save(); ctx.globalAlpha = 1 - D.u(t, 6.2, 6.4); if (t < 4.2) D.T(ctx, "écart moyen : ?", XX(0) - 12, yb2 + 72, {s: 15, w: 800, c: D.MUT, a: "right"}); else { var e0 = D.ease(D.u(t, 4.2, 4.7)); D.T(ctx, "écart moyen " + f1(o.m), XX(0) - 12, yb2 + 66, {s: 15, w: 800, c: D.RED, a: "right"}); D.line(ctx, [[XX(0), yb2 + 92], [XX(o.m * e0), yb2 + 92]], D.RED, 2.4); D.losange(ctx, XX(o.m * e0), yb2 + 92, 8, 8, D.RED); } ctx.restore(); } ctx.restore(); }
      function ligne(y, T1, hh, p, col, ct, av){ if (av <= 0){ D.fit(ctx, T1, 22, y, W * 0.5, {s: 14, w: 800, c: D.MUT, a: "left", halo: true}); D.T(ctx, "p = ?", W - 22, y, {s: 15, w: 800, c: D.MUT, a: "right", halo: true}); return; }
        var e = D.ease(av); D.fit(ctx, T1, 22, y, W * 0.5, {s: 14, w: 800, c: ct, a: "left", halo: true}); if (av < 0.999) D.T(ctx, "p = ?", W - 22, y, {s: 15, w: 800, c: D.MUT, a: "right", halo: true}); else D.T(ctx, pt(p), W - 22, y, {s: 16, w: 800, c: ct, a: "right", halo: true}); D.barre(ctx, XX(o.m - hh * e), XX(o.m + hh * e), y + 21, 20, W - 20, col, 5.5, 7); D.raw(ctx, function(){ D.losange(ctx, D.clamp(XX(o.m), 26, W - 26), y + 21, 9, 9, dk ? D.N.card : "#ffffff"); }); D.losange(ctx, D.clamp(XX(o.m), 26, W - 26), y + 21, 6.8, 6.8, D.RED); }
      /* le calcul : t = écart moyen / erreur standard */
      if (fo > 0.5){ ctx.save(); ctx.globalAlpha = 2 * fo - 1; var fs = mob ? 14.5 : 17, m1 = "− " + D.fx(Math.abs(o.m), 2); D.fit(ctx, ["t = écart moyen / erreur standard"], 22, yb2 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
        D.T(ctx, "deux groupes (à tort) :", 22, yb2 + 48, {s: 13.5, w: 800, c: D.OTX, a: "left"}); formule(["t = ", {f: [[m1], [{q: ["s_{1}²/n + s_{2}²/n"]}]]}, " = ", {f: [[m1], [D.fx(o.ei, 3)]]}, " ≈ − " + D.fx(Math.abs(o.ti), 2)], W / 2, yb2 + 78, D.OTX, D.fx(o.ei, 3));
        D.T(ctx, "apparié :", 22, yb2 + 122, {s: 13.5, w: 800, c: D.BLUE, a: "left"}); formule(["t = ", {f: [["d̄"], ["s_{d}/", {q: ["n"]}]]}, " = ", {f: [[m1], [D.fx(o.es, 3)]]}, " ≈ − " + D.fx(Math.abs(o.t), 2)], W / 2 + (mob ? 20 : 0), yb2 + 156, D.BLUE, D.fx(o.es, 3)); ctx.restore(); }
      function formule(E, x, y, col, den){ var s = fs; while (s > 12.2 && D.eqW(ctx, E, s) > W - 48) s -= 0.2; var x0 = x - D.eqW(ctx, E, s) / 2 + D.eqW(ctx, E.slice(0, 3), s), wf = D.eqW(ctx, [E[3]], s), wd = D.tw(ctx, den, s, 800) + 12; D.eq(ctx, E, x, y, {s: s, c: D.INK, a: "center"}); ctx.strokeStyle = col; ctx.lineWidth = 2; D.rr(ctx, x0 + (wf - wd) / 2, y + s * 0.64 + 1.5 - s * 0.62, wd, s * 1.24, 6); ctx.stroke(); }
      V.end();
      ro.set(0, !on || t >= 4.2 ? f1(o.m) + " mmHg" : "—"); ro.set(1, !on || t >= 14.1 ? D.fx(o.s, 1) + " mmHg" : "—"); ro.set(2, st.ia >= 0.999 ? pt(o.p).replace(/^p ≈ /, "").replace(/^p /, "").replace("<", "&lt;").replace(">", "&gt;") : "—"); ro.set(3, st.ii >= 0.999 ? pt(o.pi).replace(/^p ≈ /, "").replace(/^p /, "").replace("<", "&lt;").replace(">", "&gt;") : "—");
      var def = "La p-valeur est la probabilité, si H₀ est vraie (aucun effet en moyenne), d'obtenir un |t| au moins aussi grand que celui-ci."; if (on) nt("Données fictives, aucun traitement réel. Dans la démo, le tirage est toujours le même, et il est favorable. " + (t < 8.8 ? "" : "Avec 12 patients, une corrélation de 0,8 et une vraie baisse de 5 mmHg, le test apparié n'est significatif qu'environ 4 fois sur 10, et le test indépendant environ 2 fois sur 100. ") + (t < 24 ? t < 16.9 ? "" : "Significatif ne veut pas dire « dû au traitement » : sans groupe témoin, la régression vers la moyenne peut aussi faire baisser la tension. " : "Corrélation 0,1 : celle du modèle ; dans ce petit échantillon, elle vaut environ " + D.fx(corr2(o), 1) + ". ") + def + " Test indépendant : version de Welch.");
      else nt(Object.keys(st.dy).length ? "Tu as modifié des mesures à la main. Écart-type des différences : " + D.fx(o.s, 1) + " mmHg ; test apparié : t ≈ " + D.fx(o.t, 2) + " à " + (N - 1) + " ddl. " + rapport(o) + " " + def + " Données fictives." : "Écart-type des différences : " + D.fx(o.s, 1) + " mmHg, contre " + D.fx(o.sx, 1) + " (avant) et " + D.fx(o.sy, 1) + " (après) entre patients. " + (rho.value >= 0.7 ? "Chaque patient se ressemble avant et après : ses différences sont serrées. " : "") + rapport(o) + " Le test se choisit d'après le plan de l'étude, pas d'après la p-valeur : mêmes patients, donc test apparié. " + (o.p < 0.05 ? "Significatif ne veut pas dire « dû au traitement » : sans groupe témoin, la régression vers la moyenne peut aussi jouer." : "Non significatif ne veut pas dire « sans effet ».") + " Données fictives.", o.p < 0.05 ? "ok" : "warn");
    }
    function corr2(o){ var i, a = 0; for (i = 0; i < o.n; i++) a += (o.x[i] - o.mx) * (o.y[i] - o.my); return a / (o.n - 1) / o.sx / o.sy; }
    /* ce que l'appariement apporte dans cet échantillon-ci : rapport des deux erreurs standard */
    function rapport(o){ var r = o.ei / o.es; return r > 1.05 ? "Ici, l'erreur standard du test apparié est " + D.fx(r, 1) + " fois plus petite." : r > 0.95 ? "Ici, les deux erreurs standard sont presque égales : apparier n'apporte rien." : "Ici, l'erreur standard du test apparié est plus grande : par hasard, avant et après varient en sens contraire."; }
    cal(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var va = (vue.value === "al") - st.al, vg = (vue.value === "gr") - st.g, s = dt / 0.9; if (st.g > 0 && vue.value === "al") va = 0; if (st.al > 0 && vue.value === "gr") vg = 0; st.al = D.clamp(st.al + D.clamp(va, -s, s), 0, 1); st.g = D.clamp(st.g + D.clamp(vg, -s, s), 0, 1);
        if (st.drag < 0){ var oc = calc(), mh = Math.max(oc.h, oc.hi); g = borne(oc, st.al > 0 || vue.value === "al").concat([Math.min(-25, Math.floor((oc.m - mh - 2) / 5) * 5), Math.max(15, Math.ceil((oc.m + mh + 2) / 5) * 5)]); [["lo", 0], ["hi", 1], ["i0", 2], ["i1", 3]].forEach(function(q){ var e = g[q[1]] - st[q[0]]; st[q[0]] += Math.abs(e) < 0.05 ? e : e * Math.min(1, dt * 7); }); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
