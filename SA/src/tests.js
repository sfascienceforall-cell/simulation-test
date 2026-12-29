/* refonte vague 7 (29/12/2026) : 10 000 personnes passent au crible de trois tests ; seuls les positifs descendent ; en bas, la cote saute à chaque fois de la même longueur ; si le test se trompe toujours pour la même raison, elle ne bouge plus */
var N0 = 10000, SAIN = "#6d82a0";
function pp(p){ return p > 0.9995 ? "> 99,9\u00a0%" : p >= 0.985 ? D.pc(p, 1) : p < 0.1 ? D.nz(p * 100, 1) + "\u00a0%" : D.pc(p, 0); }
function rvt(v){ return D.nz(v, v < 10 ? 2 : 1); }
function cote(o){ o *= 1 + 1e-9; return o >= 1000 ? D.fx(o, 0) : o >= 100 ? D.fx(o, 0) : o >= 10 ? D.fx(o, 1) : o >= 1 ? D.fx(o, 2) : D.fx(o, Math.min(5, 2 - Math.floor(Math.log10(o) + 1e-9))); }
SFA.sim({
  id: "us-c03-tests-successifs", ch: "c03", tag: "Cumuler les résultats",
  titre: "Plusieurs tests positifs d'affilée : à quelles conditions ?",
  resume: "10 000 personnes, trois tests : seuls les positifs descendent. La part de vrais malades passe de 2 % à 49 %, puis 98 %… si les tests sont indépendants.",
  but: "Suis les personnes qui restent positives après 1, 2 puis 3 tests : la part de vrais malades (rouge), c'est-à-dire la VPP, grandit et le nombre de personnes fond. Glisse le point de départ sur l'échelle du bas pour changer la prévalence, clique un test pour t'arrêter là, puis essaie des erreurs identiques à chaque test.",
  aRetenir: "Si les tests sont indépendants chez le malade comme chez le sain, la cote est multipliée par RV+ à chaque test positif : cote finale = cote initiale × RV+<sup>k</sup>. La VPP après un premier positif devient la « prévalence » du test suivant.",
  piege: "Refaire le même test sur le même échantillon, ou un test qui se trompe pour la même raison (réaction croisée), n'apporte presque aucune information nouvelle : l'hypothèse d'indépendance est essentielle. Et exiger plusieurs positifs laisse échapper des malades : la sensibilité de la série baisse (Se × Se × Se).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 29, NT = 3;
    var pr = k.slider("Prévalence", 0.1, 20, 0.1, 2, "%", libre), se = k.slider("Sensibilité", 70, 99, 1, 95, "%", libre), sp = k.slider("Spécificité", 70, 99, 1, 98, "%", libre);
    var dep = k.toggle("Erreurs identiques à chaque test (non indépendants)", false, libre);
    k.button("Refaire passer les tests", function(){ libre(); st.nt = NT; st.go = 0; }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["RV+", "Après 1 positif", "Après 2 positifs", "Positifs pour dépasser 95 %"]), nt = D.note(k);
    var st = {s: [1, 1, 1], nt: NT, go: -1, T: 0, wake: 7, drag: false, img: null, cle: ""};
    function libre(){ if (demo.on) st.nt = NT; demo.stop(); st.s = [1, 1, 1]; st.go = -1; }
    /* rangs au hasard (graine fixe) : place de chacun dans la foule, et retard dans la chute */
    var ordre = [], alea = []; (function(){ var r = ST.rng(12), i, j, t; for (i = 0; i < N0; i++){ ordre.push(i); alea.push(r()); } for (i = N0 - 1; i > 0; i--){ j = Math.floor(r() * (i + 1)); t = ordre[i]; ordre[i] = ordre[j]; ordre[j] = t; } })();
    /* effectifs attendus, arrondis à l'unité : [malades, sains] encore positifs après j tests */
    function calc(){ var p = pr.value / 100, a = se.value / 100, b = 1 - sp.value / 100, M = Math.round(N0 * p), L = [], j, e, o0 = p / (1 - p), rv = a / b; for (j = 0; j <= NT; j++){ e = dep.value ? Math.min(j, 1) : j; var o = o0 * Math.pow(rv, e); L.push({m: Math.round(N0 * p * Math.pow(a, e) + 1e-7), s: j ? Math.round(N0 * (1 - p) * Math.pow(b, e) + 1e-7) : N0 - M, o: o, p: o / (1 + o)}); } return {L: L, M: M, rv: rv, o0: o0}; }
    /* ---- démo ---- */
    function start(){ pr.set(2); se.set(95); sp.set(98); dep.set(false); st.nt = NT; st.go = -1; drive(0); }
    function drive(t){ dep.set(t > 19.6); if (t < 19.6) st.s = [D.u(t, 2.2, 5.9), D.u(t, 9.8, 12.4), D.u(t, 14.6, 16.3)]; else st.s = [1, D.u(t, 20.8, 22.4), D.u(t, 22.4, 24.1)]; if (t > 19.6 && t < 20.8) st.s = [1, 0, 0]; }
    function titre(t){ return D.titre(t, [[0, "Test positif : malade ?", ["maladie peu fréquente : 200 malades (en rouge) sur 10 000", "200 malades (en rouge) sur 10 000"]],
        [2, "1er test, 10 000 personnes", ["les négatifs s'arrêtent, les positifs descendent", "seuls les positifs descendent"]],
        [5.9, [["1 test positif : 49 % de malades", D.RED]], ["190 malades, mais aussi 196 sains, sont positifs", "190 malades, mais aussi 196 sains"]],
        [9.6, "2e test, indépendant du 1er", ["on ne reteste que les 386 positifs", "on reteste les 386 positifs"]],
        [12.4, [["2 tests positifs : 98 % de malades", D.RED]], ["les faux positifs sont presque tous écartés", "presque plus de faux positifs"]],
        [14.4, "3e test, encore indépendant", ["on reteste les 185 positifs restants", "on reteste les 185 positifs"]],
        [16.3, [["3 tests positifs : plus de 99,9 %", D.RED]], ["mais 29 malades sur 200 ont été écartés en route", "mais 29 malades sur 200 écartés"]],
        [19.6, "Et si l'erreur se répète ?", ["même échantillon : les mêmes 196 sains sont positifs", "les mêmes 196 sains sont positifs"]],
        [24.1, [["3 tests positifs : toujours 49 %", D.RED]], ["répéter la même erreur n'apprend rien", "répéter l'erreur n'apprend rien"]]]); }
    /* ---- gestes ---- */
    function zone(p){ if (G.dep && Math.hypot(p.x - G.dep[0], p.y - G.dep[1]) < 22) return "p"; for (var j = 0; j < NT; j++) if (G.t && D.inBox(G.t[j], p, 3)) return j; return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), z = zone(p); if (type === "move"){ c.cv.style.cursor = z === "p" ? "ew-resize" : z !== null ? "pointer" : "default"; return; }
      if (type === "down" && z !== null){ var on = demo.on; libre(); if (z === "p") st.drag = true; else { st.nt = !on && st.nt === z + 1 ? NT : z + 1; } }
      if (type === "drag" && st.drag){ var o = Math.pow(10, G.ix(p.x)); pr.set(D.clamp(Math.round(1000 * o / (1 + o)) / 10, 0.1, 20)); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    /* la foule vue de loin : une image gardée en mémoire (10 000 personnes), refaite si la taille, la palette ou la prévalence change */
    function foule(ctx, x, y, w, h, M){ var dk = D.dk(ctx), z = c.cv.width / c.W * V.sc, nx = Math.round(Math.sqrt(N0 * w / h)), ny = Math.ceil(N0 / nx), pw = w / nx, ph = h / ny, cle = [w, h, z, dk, M].join("|"); if (st.cle !== cle){ var o = document.createElement("canvas"), g, i, q; o.width = Math.round(w * z); o.height = Math.round(h * z); g = o.getContext("2d"); g.scale(z, z); g.fillStyle = dk ? "#5f7698" : "#93a5be"; g.beginPath(); for (i = 0; i < N0; i++){ q = ordre[i]; g.rect((q % nx + 0.44 * alea[i]) * pw, (Math.floor(q / nx) + 0.44 * alea[N0 - 1 - i]) * ph, pw * 0.56, ph * 0.56); } g.fill();
        g.fillStyle = dk ? "#ff7a7a" : D.RED; g.strokeStyle = dk ? "#16243a" : "#ffffff"; g.lineWidth = 0.6; var r = Math.max(0.9, Math.sqrt(w * h / N0 * (M > 900 ? 0.36 : 0.56))); for (i = 0; i < M; i++){ q = ordre[i]; g.beginPath(); g.arc((q % nx + 0.5) * pw, (Math.floor(q / nx) + 0.5) * ph, r, 0, 6.2832); if (M <= 900) g.stroke(); g.fill(); } st.img = o; st.cle = cle; }
      ctx.drawImage(st.img, x, y, w, h); G.fo = function(i){ var q = ordre[i]; return [x + (q % nx + 0.5) * pw, y + (Math.floor(q / nx) + 0.5) * ph]; }; }
    /* rangement d'un étage : taille d'une silhouette, nombre de rangées, première colonne des sains */
    function grille(m, n, w, h, mx){ var a = mx, nl, cm; for (; a > 0.8; a *= 0.985){ nl = Math.max(1, Math.floor(h / a)); cm = Math.ceil(m / nl) + (a > 4.4 ? 0.7 : 2); if ((cm + Math.ceil(n / nl)) * a <= w) break; } return [a, nl, cm]; }
    function gens(ctx, P, a){ if (!P.length) return; var dk = D.dk(ctx); D.raw(ctx, function(){ [0, 1].forEach(function(t){ var col = D.nt(ctx, t ? D.RED : SAIN), r = a * 0.27; ctx.fillStyle = col; ctx.beginPath(); P.forEach(function(q){ if (q[2] !== t) return; if (a < 4.4){ ctx.rect(q[0] - a * 0.36, q[1] - a * 0.36, a * 0.72, a * 0.72); return; } ctx.moveTo(q[0] + r, q[1] - a * 0.17); ctx.arc(q[0], q[1] - a * 0.17, r, 0, 6.2832); ctx.moveTo(q[0] - r * 1.6, q[1] + a * 0.44); ctx.arc(q[0], q[1] + a * 0.44, r * 1.6, Math.PI, 0); ctx.closePath(); }); ctx.fill(); }); }); }
    /* test rapide posé en travers : puits, fenêtre avec les traits C et T */
    function cassette(ctx, x, y, w, h, txt, on, al){ var dk = D.dk(ctx); ctx.save(); ctx.globalAlpha = al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } D.rr(ctx, x, y, w, h, 6); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + h, dk ? [[0, "#3a4d70"], [1, "#28385a"]] : [[0, "#ffffff"], [1, "#e4ebf4"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#5b7196" : "#b4c3d6"; ctx.lineWidth = 1; D.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 6); ctx.stroke();
        D.rr(ctx, x + 8, y + 4.5, 46, h - 9, 3); ctx.fillStyle = dk ? "#dfe8f6" : "#f9fbfd"; ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#c3cedc"; ctx.stroke(); D.line(ctx, [[x + 22, y + 6.5], [x + 22, y + h - 6.5]], "#c8372d", 2.6); if (on > 0){ ctx.globalAlpha = al * on; D.line(ctx, [[x + 39, y + 6.5], [x + 39, y + h - 6.5]], "#c8372d", 2.6); ctx.globalAlpha = al; } }); D.fit(ctx, txt, x + 63, y + h / 2 + 0.5, w - 70, {s: 13.5, w: 800, a: "left"}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, Q = calc(), L = Q.L, j, i, s = st.s, nt1 = st.nt, dp = dep.value, der = Math.min(nt1, s[2] >= 1 ? 3 : s[1] >= 1 ? 2 : s[0] >= 1 ? 1 : 0);
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (!der) D.head(ctx, W, "Les tests passent…", ["prévalence " + D.nz(pr.value, 1) + " % : " + D.fx(Q.M, 0) + " malades sur 10 000", D.fx(Q.M, 0) + " malades sur 10 000"]);
      else D.head(ctx, W, [[der + (der > 1 ? " tests positifs : " : " test positif : "), D.INK], [pp(L[der].p) + " de malades", D.RED]], dp ? der > 1 ? ["erreurs identiques : comme après un seul test positif", "comme après un seul positif"] : ["avant tout test : " + pp(L[0].p) + " ; après ce premier positif, cote × " + rvt(Q.rv), "avant : " + pp(L[0].p) + " ; cote × " + rvt(Q.rv)] : ["avant tout test : " + pp(L[0].p) + " ; à chaque positif, cote × " + rvt(Q.rv), "avant : " + pp(L[0].p) + " ; cote × " + rvt(Q.rv)]);
      /* ---- la foule et les trois tests ---- */
      var y0 = 90, hA = 360, cR = mob ? 92 : 112, xg = 22, wT = W - 44, wg = wT - cR; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, ["10 000 personnes", "10 000 pers."], xg, y0 + 17, wT * 0.45, {s: 14, w: 800, a: "left"}); D.fit(ctx, ["dont " + D.fx(Q.M, 0) + " malade" + (Q.M > 1 ? "s" : "") + " (" + D.nz(pr.value, 1) + " %)", D.fx(Q.M, 0) + " malade" + (Q.M > 1 ? "s" : "") + " (" + D.nz(pr.value, 1) + " %)"], W - 22, y0 + 17, wT * 0.55, {s: 14, w: 800, a: "right", c: D.RED});
      foule(ctx, xg, y0 + 30, wT, 62, Q.M); if (on && t < 2){ ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * Math.cos(t * 7); ctx.strokeStyle = D.RED; ctx.lineWidth = 2; for (i = 0; i < 5; i++){ var z = G.fo(i); ctx.beginPath(); ctx.arc(z[0], z[1], 6, 0, 6.2832); ctx.stroke(); } ctx.restore(); }
      /* même taille de silhouette aux trois étages (celle du plus rempli) ; malades à gauche, sains à droite, chacun garde sa colonne : on voit la moitié droite se vider */
      var hs = 57, yt = [y0 + 97, y0 + 183, y0 + 269], prec = null, g1 = grille(L[1].m, L[1].s, wg - 4, hs - 6, 12.5), a = g1[0], nl = g1[1], cS = g1[2]; G.t = [];
      for (j = 0; j < NT; j++){ var ys = yt[j] + 26, act = j < nt1, sj = act ? s[j] : 0, e = L[j + 1], P = [], E = []; G.t.push([xg, yt[j], xg + wT, yt[j] + 22]);
        var cas = [j === 0 ? ["1er test : seuls les positifs descendent", "1er test : les positifs passent"] : dp ? [(j + 1) + "e test : mêmes erreurs que le 1er", (j + 1) + "e test : mêmes erreurs"] : [(j + 1) + "e test, indépendant : les positifs descendent", (j + 1) + "e test, indépendant"], sj > 0 ? 1 : 0, act ? 1 : 0.45];
        function place(q, ml, y){ return [xg + 3 + ((ml ? 0 : cS) + Math.floor(q / nl) + 0.5) * a, y + hs - 4 - (nl - q % nl - 0.5) * a]; }
        if (sj > 0) [1, 0].forEach(function(ml){ var nb = ml ? e.m : e.s, av = prec === null ? nb : ml ? L[j].m : L[j].s; for (i = 0; i < av; i++){ var u = D.u(sj * 1.55 - 0.55 * alea[(ml ? i : i + 5000) % N0], 0, 1), z0 = prec === null ? G.fo(ml ? i : Q.M + i) : place(i, ml, prec), z1 = place(i, ml, ys), v = u * u * (3 - 2 * u); if (u <= 0) continue;
            if (i < nb) P.push([D.lerp(z0[0], z1[0], v), D.lerp(z0[1], z1[1], v), ml]); else if (u < 1) E.push([z0[0], D.lerp(z0[1], yt[j] - 3, u), ml, 1 - u]); } });   /* E : résultat négatif, arrêté par le test */
        gens(ctx, P, a); if (E.length){ ctx.save(); ctx.globalAlpha = 0.75 * (1 - D.u(sj, 0.2, 0.9)); gens(ctx, E, a); ctx.restore(); }
        cassette(ctx, xg, yt[j], wT, 22, cas[0], cas[1], cas[2]);   /* devant : les gens passent derrière le test */
        D.raw(ctx, function(){ D.line(ctx, [[xg, ys + hs], [xg + wg, ys + hs]], dk ? "#3a4c6b" : "#b9c6d6", 1.8); });
        if (sj >= 1){ var xr = W - 22, ym = ys + hs / 2; D.T(ctx, pp(e.p), xr, ym - 14, {s: e.p > 0.9995 && mob ? 19 : 23, w: 800, c: D.RED, a: "right"}); D.fit(ctx, [D.fx(e.m, 0) + " malade" + (e.m > 1 ? "s" : "")], xr, ym + 5, cR - 6, {s: 13, w: 800, c: D.RED, a: "right"}); D.fit(ctx, [(e.s ? D.fx(e.s, 0) : "< 1") + " sain" + (e.s > 1 ? "s" : "")], xr, ym + 19, cR - 6, {s: 13, w: 800, c: "#566a87", a: "right"}); }
        else if (act) D.T(ctx, "?", W - 22 - cR / 2 + 8, ys + hs / 2, {s: 23, w: 800, c: D.MUT});
        else D.fit(ctx, ["clique le test pour continuer", "clique le test"], xg + wg / 2, ys + hs / 2, wg - 10, {s: 13, w: 700, c: D.MUT}); prec = ys; }
      /* ---- échelle des cotes : à chaque positif, le même saut ---- */
      var yb = y0 + hA + 8, hb = 610 - yb, a0 = -3.25, a1 = 5.5, XL = 30, XR = W - 30, ya = yb + 83; D.card(ctx, 10, yb, W - 20, hb); function X(l){ return XL + (D.clamp(l, a0, a1) - a0) / (a1 - a0) * (XR - XL); } G.ix = function(x){ return a0 + (x - XL) / (XR - XL) * (a1 - a0); };
      var x95 = X(Math.log10(19)), lm = Math.log10(L[Math.max(der, 1)].o), tz = D.pick(ctx, ["95 % et plus", "≥ 95 %"], 12.6, 800, XR - X(3.75)), libreZ = X(lm) + 12 < XR + 2 - D.tw(ctx, tz, 12.6, 800);
      D.fit(ctx, libreZ ? ["probabilité d'être malade (%), échelle log de la cote", "P(malade) en %, échelle log de la cote"] : ["probabilité d'être malade (%) ; en vert, 95 % et plus", "P(malade) en % ; vert : 95 % et plus"], 22, yb + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      D.raw(ctx, function(){ ctx.fillStyle = D.rgba(D.nt(ctx, D.GREEN), dk ? 0.16 : 0.1); ctx.fillRect(x95, ya - 44, XR + 6 - x95, 44); }); if (libreZ) D.T(ctx, tz, XR + 2, ya - 33, {s: 12.6, w: 800, c: D.GREEN, a: "right"});
      D.raw(ctx, function(){ D.line(ctx, [[XL - 6, ya], [XR + 6, ya]], dk ? "#8a97aa" : "#5f6b7a", 1.8); }); [[0.001, "0,1"], [0.01, "1"], [0.1, "10"], [0.5, "50"], [0.9, ""], [0.95, "95"], [0.99, "99"], [0.999, "99,9"], [0.9999, mob ? "" : "99,99"], [0.99999, ""]].forEach(function(z){ var x = X(Math.log10(z[0] / (1 - z[0]))); D.line(ctx, [[x, ya - 4], [x, ya + 4]], z[1] === "95" ? D.GREEN : D.MUT, z[1] === "95" ? 2 : 1.4); D.T(ctx, z[1], x, ya + 17, {s: 12.4, w: z[1] === "50" || z[1] === "95" ? 800 : 600, c: z[1] === "50" ? D.INK : z[1] === "95" ? D.GREEN : D.MUT}); });
      var lx = [], ds = 0; for (j = 0; j <= NT; j++) lx.push(Math.log10(L[j].o)); for (j = 1; j <= NT; j++){ if (j > nt1) break; var u2 = D.ease(D.u(s[j - 1], 0.55, 1)); if (u2 <= 0) continue; var xa = X(lx[j - 1]), xb = X(lx[j]), boucle = Math.abs(xb - xa) < 3, H1 = boucle ? 20 : Math.min(34, 14 + (xb - xa) * 0.25), q2, PT = []; for (i = 0; i <= 24 * u2; i++){ q2 = i / 24; PT.push(boucle ? [xa + Math.cos(1.571 + q2 * 6.2832) * 13, ya - 23 + Math.sin(1.571 + q2 * 6.2832) * 13] : [D.lerp(xa, xb, q2), ya - 7 - 4 * q2 * (1 - q2) * H1]); }
          if (boucle) D.raw(ctx, function(){ if (j === 2){ ctx.save(); ctx.globalAlpha *= Math.min(1, u2 * 3); D.disc(ctx, xa, ya - 23, 16, dk ? D.N.card : "#ffffff"); ctx.restore(); } D.line(ctx, PT, D.halo(ctx), 7); });   /* la boucle passe devant le premier saut */ D.line(ctx, PT, dp && !boucle && der > 1 ? D.rgba(D.RED, 0.4) : D.RED, 2.4); if (u2 >= 1 && !boucle){ D.arrow(ctx, xb - 5, ya - 15, xb - 0.5, ya - 7, dp && der > 1 ? D.rgba(D.RED, 0.4) : D.RED, 2.4, 8); if (xb - xa > 44) D.T(ctx, "× " + rvt(Q.rv), (xa + xb) / 2, ya - 7 - H1 - 10, {s: 13.5, w: 800, c: D.RED, halo: true}); } if (u2 >= 1 && boucle && j === 2) D.T(ctx, "× 1", xa + 19, ya - 25, {s: 13.5, w: 800, c: D.RED, halo: true, a: "left"}); }
      for (j = 0; j <= NT; j++){ if (j && (s[j - 1] < 1 || j > nt1)) break; D.dot(ctx, X(lx[j]), ya, j ? D.RED : D.BLUE, j ? 5.5 : 7); } G.dep = [X(lx[0]), ya]; if (!on) D.appel(ctx, X(lx[0]), ya, 9, D.BLUE, st.T);
      var ct = cote(L[0].o); for (j = 1; j <= der; j++) if (!dp || j === 1) ct += " → " + cote(L[j].o); if (dp && der > 1) ct += ", puis plus rien"; var cl = "cote (malades / sains) : ";
      /* sous l'axe : d'où vient le saut (démo), puis la cote */
      var ex = on && t >= 5.9 && t < 12.4 ? ["RV+ = Se ÷ (1 − Sp) = 0,95 ÷ 0,02 = 47,5", "RV+ = 0,95 ÷ 0,02 = 47,5"] : on && t >= 16.3 && t < 19.6 ? ["à chaque positif, la cote fait le même saut : × 47,5"] : null, une = D.tw(ctx, cl + ct, 13.5, 800) <= W - 44, l1 = une ? ex : ex && ex.length < 2 ? ["cote (malades / sains), même saut × 47,5 :", "cote (malades / sains), × 47,5 :"] : ["cote (malades / sains) :"];
      if (l1){ D.fit(ctx, l1, W / 2, yb + hb - 35, W - 44, {s: 13, w: 800, c: une ? D.RED : D.MUT}); D.fit(ctx, [une ? cl + ct : ct], W / 2, yb + hb - 16, W - 44, {s: 14.5, w: 800}); } else D.fit(ctx, [cl + ct], W / 2, yb + hb - 18, W - 44, {s: 14.5, w: 800});
      V.end();
      var need = 0; for (j = 1; j <= 40; j++){ var ox = Q.o0 * Math.pow(Q.rv, dp ? 1 : j); if (ox / (1 + ox) > 0.95){ need = j; break; } if (dp) break; }
      ro.set(0, rvt(Q.rv)); ro.set(1, der < 1 ? "?" : L[1].p > 0.9995 ? "> 99,9 %" : D.pc(L[1].p, 1)); ro.set(2, der < 2 ? "?" : L[2].p > 0.9995 ? "> 99,9 %" : D.pc(L[2].p, 1)); ro.set(3, (on || st.go >= 0) && der < (dp ? 3 : 2) ? "?" : need || "jamais");   /* une case ne donne que ce qui est déjà passé */
      var per = Q.M - L[der].m, en = (on || st.go >= 0) && der < nt1, fin = " Maladie et test fictifs ; effectifs attendus, arrondis à l'unité après le calcul des pourcentages.";
      nt(en ? (dp ? "Erreurs identiques : le 2e et le 3e test se trompent sur les mêmes personnes que le 1er." : "Tests indépendants : à chaque test, seuls les positifs descendent, malades ou non.") + fin : dp ? "Erreurs identiques : le 2e, le 3e test répètent le 1er et n'ajoutent rien. La probabilité plafonne à " + pp(L[1].p) + ", la valeur obtenue après un seul positif, et plus personne n'est écarté. En pratique, on est souvent entre les deux cas." + fin : "Tests indépendants : cote × " + rvt(Q.rv) + " à chaque positif, et il reste de moins en moins de faux positifs. Prix à payer après " + der + " test" + (der > 1 ? "s" : "") + " : " + (per > 1 ? D.fx(per, 0) + " malades sur " + D.fx(Q.M, 0) + " ont été écartés par un résultat négatif." : per === 1 ? "1 malade sur " + D.fx(Q.M, 0) + " a été écarté par un résultat négatif." : "moins d'un malade sur " + D.fx(Q.M, 0) + " est écarté par un résultat négatif.") + fin, dp ? "warn" : "ok");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.go >= 0){ st.go += dt; st.wake = 7; st.s = [D.u(st.go, 0.1, 2.4), D.u(st.go, 3, 4.8), D.u(st.go, 5.4, 7)]; if (st.go > 7) st.go = -1; }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
