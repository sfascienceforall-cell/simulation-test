/* refonte vague 7 (29/12/2026) : 100 patients empilés sur leur tension, deux fois ; les plus élevés de la 1re mesure retombent plus près de la moyenne à la 2e, sans traitement ; leur « écart du jour » ne se répète pas */
var MU = 125, SG = 15, N = 100, GR = 196276;   /* graine de la démo, choisie pour être représentative : corrélation observée 0,58, moyennes 125,6 et 125,4 */
SFA.sim({
  id: "us-c05-regression-moyenne", ch: "c05", tag: "Piège classique",
  titre: "Régression vers la moyenne : les extrêmes se « calment » tout seuls",
  resume: "On retient les 10 tensions les plus élevées sur 100 ; à la 2e mesure, elles baissent, sans aucun traitement.",
  but: "Chaque patient est mesuré deux fois (tension systolique). Glisse le seuil orange dans la 1re pile pour choisir combien de patients tu retiens, puis regarde où ils retombent à la 2e mesure. Clique un patient pour suivre ses deux mesures.",
  aRetenir: "Si la corrélation entre deux mesures est ρ < 1, les sujets extrêmes à la 1re mesure sont en moyenne moins extrêmes à la 2e : écart attendu ≈ ρ × (écart à la moyenne à la 1re). Une baisse « avant-après » sans groupe témoin ne prouve pas l'efficacité d'un traitement.",
  piege: "C'est un phénomène statistique, pas un effet du temps ou d'une intervention : si on retient les tensions les plus basses, elles remontent. Modèle : chaque mesure = tension habituelle du patient + écart du jour, arrondie au mmHg ; lois normales (moyenne 125, écart-type 15 mmHg), corrélation ρ entre les deux mesures.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31.4;
    var rho = k.slider("Corrélation ρ entre les 2 mesures", 0, 1, 0.05, 0.6, "", function(){ stop(); }), q = k.slider("Part retenue", 5, 50, 1, 10, "%", function(){ stop(); });
    var bas = k.seg("Patients retenus", [["haut", "les plus élevés"], ["bas", "les plus bas"]], "haut", function(){ stop(); st.sel = -1; }), vue = k.seg("Carte du bas", [["nuage", "nuage de points"], ["pourquoi", "pourquoi ?"]], "nuage", function(){ stop(); });
    k.button("Remesurer", function(){ stop(); var r = ST.rng(Math.floor(Math.random() * 4294967296)); for (var i = 0; i < N; i++) st.e2[i] = ST.gauss(r); st.ck = 0; }, true);
    k.button("Nouveaux patients", function(){ stop(); tire(Math.floor(Math.random() * 4294967296)); st.ck = 0; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Retenus, 1re mesure", "Retenus, 2e mesure", "Changement moyen", "Prévu : 125 + ρ(m₁ − 125)"]), nt = D.note(k);
    var st = {h: [], e1: [], e2: [], a: [], b: [], T: 0, wake: 7, ck: 9, drag: 0, sel: -1, se: 1, ret: 1, pq: 0, p1: 1, p2: 1, dr: 1};
    function tire(seed){ var r = ST.rng(seed), i; for (i = 0; i < N; i++){ st.h[i] = ST.gauss(r); st.e1[i] = ST.gauss(r); st.e2[i] = ST.gauss(r); } st.sel = -1; }
    function data(){ var a = SG * Math.sqrt(rho.value), b = SG * Math.sqrt(1 - rho.value), o = {h: [], x: [], y: [], ok: [], m: [0, 0, 0], tx: 0, ty: 0}, i, s = bas.value === "bas" ? 1 : -1, n = Math.round(q.value), L = []; for (i = 0; i < N; i++){ o.h.push(MU + a * st.h[i]); o.x.push(Math.round(o.h[i] + b * st.e1[i])); o.y.push(Math.round(o.h[i] + b * st.e2[i])); L.push(i); o.tx += o.x[i] / N; o.ty += o.y[i] / N; }
      L.sort(function(u, v){ return s * (o.x[u] - o.x[v]) || u - v; }); o.n = n; L.forEach(function(j, z){ o.ok[j] = z < n; if (z < n){ o.m[0] += o.x[j] / n; o.m[1] += o.y[j] / n; o.m[2] += o.h[j] / n; } }); o.cut = (o.x[L[n - 1]] + o.x[L[n]]) / 2; o.ord = L; return o; }
    function stop(){ if (demo.on) st.ck = 9; demo.stop(); st.se = st.ret = st.p1 = st.p2 = st.dr = 1; }
    function start(){ rho.set(0.6); q.set(10); bas.set("haut"); vue.set("nuage"); st.sel = -1; tire(GR); X0 = data(); drive(0); }
    var X0 = null;
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var i, rg = {}; X0.ord.forEach(function(j, z){ rg[j] = z; }); for (i = 0; i < N; i++){ st.a[i] = D.u(t, 0.05 + i * 0.019, 0.5 + i * 0.019); st.b[i] = rg[i] < 10 ? D.u(t, 5.6 + rg[i] * 0.13, 6.4 + rg[i] * 0.13) : D.u(t, 10.7 + (rg[i] - 10) * 0.009, 11.5 + (rg[i] - 10) * 0.009); }
      st.se = D.ease(D.u(t, 2.5, 3.1)); st.ret = D.u(t, 2.8, 3.2); st.pq = D.u(t, 14.7, 15.1) - D.u(t, 23.4, 23.8); st.p1 = D.ease(D.u(t, 15.4, 17.3)); st.p2 = D.ease(D.u(t, 19.9, 21)); st.dr = D.ease(D.u(t, 23.9, 24.8)); vue.set(t > 14.7 && t < 23.4 ? "pourquoi" : "nuage"); }
    function titre(t){ var m = X0.m, f = function(v){ return D.fx(v, 1); }; return D.titre(t, [[0, "Une baisse sans traitement ?", ["100 patients ; leur tension sera mesurée deux fois", "100 patients, mesurés deux fois"]],
        [2.5, [["On retient les 10 plus élevés", D.OTX]], ["à la 1re mesure : " + f(m[0]) + " mmHg en moyenne", "en moyenne " + f(m[0]) + " mmHg"]],
        [5.4, "On les remesure", ["aucun traitement entre les deux mesures", "aucun traitement entre les deux"]],
        [7.9, [["Ils ont baissé de " + f(m[0] - m[1]) + " mmHg", D.RED]], ["de " + f(m[0]) + " à " + f(m[1]) + " mmHg en moyenne, sans rien faire", "de " + f(m[0]) + " à " + f(m[1]) + " mmHg, sans rien faire"]],
        [10.5, "Et les 90 autres ?", ["on les remesure aussi"]],
        [12.4, "L'ensemble bouge à peine", ["les 100 patients : " + f(X0.tx) + " puis " + f(X0.ty) + " mmHg en moyenne", "les 100 : " + f(X0.tx) + " puis " + f(X0.ty) + " mmHg"]],
        [14.6, "Pourquoi cette baisse ?", ["une mesure = 125 + habitude du patient + écart du jour", "habitude du patient + écart du jour"]],
        [17.3, [["Ce jour-là : + " + f(m[0] - m[2]) + " mmHg", D.OTX]], ["les 10 retenus étaient au-dessus de leur habitude", "au-dessus de leur habitude"]],
        [19.8, [["L'écart du jour ne se répète pas", D.RED]], ["à la 2e mesure, il est proche de 0 en moyenne", "2e mesure : proche de 0 en moyenne"]],
        [23.8, "Prévu " + f(MU + 0.6 * (m[0] - MU)) + ", obtenu " + f(m[1]) + " mmHg", ["prévu : 125 + 0,6 × " + f(m[0] - MU) + " ; 0,6 est la corrélation", "125 + 0,6 × " + f(m[0] - MU) + " (corrélation 0,6)"]],
        [27.6, "Il faut un groupe témoin", ["sinon, cette baisse passerait pour l'effet d'un traitement", "sinon, on croirait à un effet"]]]); }
    /* ---- gestes : seuil, patients ---- */
    c.pointer(function(type, z){ if (type !== "move") st.wake = 7; var p = V.pt(z), s = G.X && p.y > G.y1 - 125 && p.y < G.y1 + 12 && Math.abs(p.x - G.xc) < 15, j = -1, bd = 12; if (!s && G.pt) G.pt.forEach(function(L){ L.forEach(function(u){ var d = Math.hypot(u[0] - p.x, u[1] - p.y); if (d < bd){ bd = d; j = u[2]; } }); });
      if (type === "move"){ c.cv.style.cursor = s ? "ew-resize" : j >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (s){ stop(); st.drag = 1; } else if (j >= 0){ stop(); st.sel = st.sel === j ? -1 : j; } }
      if (type === "drag" && st.drag){ var v = G.X.inv(p.x), o = data(), n = 0, up = bas.value === "haut"; o.x.forEach(function(x){ if (up ? x > v : x < v) n++; }); q.set(D.clamp(n, 5, 50)); }
      if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function piles(v, dedans, BW, mxb, A0){ var h = {}, o = [], m = 1, z = []; for (var i = 0; i < N; i++) z.push(i); z.sort(function(a, b){ return dedans[b] - dedans[a] || v[a] - v[b]; }); z.forEach(function(j){ var b = D.clamp(Math.floor((v[j] - A0) / BW), 0, mxb - 1); h[b] = h[b] || 0; o[j] = [b, h[b]++]; m = Math.max(m, h[b]); }); o.mx = m; return o; }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, o = data(), fl = on ? D.u(t, 14.6, 15.1) : D.clamp(st.pq, 0, 1), i, h, haut = bas.value === "haut", ds = o.m[1] - o.m[0], pre = MU + rho.value * (o.m[0] - MU), f1 = function(v){ return D.fx(v, 1); };
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (st.ck < 1) D.head(ctx, W, "On remesure les 100 patients", ["aucun traitement entre les deux mesures", "aucun traitement entre les deux"]);
      else D.head(ctx, W, [[Math.abs(ds) < 0.05 ? "Aucun changement en moyenne" : "Sans traitement : " + (ds < 0 ? "− " : "+ ") + f1(Math.abs(ds)) + " mmHg", Math.abs(ds) < 0.05 ? D.INK : D.RED]], [o.n + " patients retenus : " + f1(o.m[0]) + " puis " + f1(o.m[1]) + " mmHg en moyenne", o.n + " retenus : " + f1(o.m[0]) + " puis " + f1(o.m[1]) + " mmHg"]);
      /* ---- deux piles sur le même axe ---- */
      var A0 = mob ? 72.5 : 73.5, A1 = mob ? 176.5 : 175.5, y0 = 90, hA = 306, L = 28, R = W - 28, X = function(v){ return L + (D.clamp(v, A0 - 1, A1 + 1) - A0) / (A1 - A0) * (R - L); }, BW = mob ? 4 : 3, nb = mob ? 26 : 34, wb = (R - L) / nb, y1 = y0 + 142, y2 = y0 + hA - 30; X.inv = function(z){ return A0 + (z - L) / (R - L) * (A1 - A0); }; G.X = X; G.y1 = y1; D.card(ctx, 10, y0, W - 20, hA);
      var p1 = piles(o.x, o.ok, BW, nb, A0), p2 = piles(o.y, o.ok, BW, nb, A0), hb = Math.min(wb * 0.72, 84 / Math.max(p1.mx, p2.mx, 8)), r = Math.min(wb * 0.295, hb * 0.46), xc = X(o.cut);
      G.xc = xc; if (st.se > 0){ var xz0 = haut ? D.lerp(R + 10, xc, st.se) : D.lerp(L - 10, xc, st.se); G.xc = xz0; D.zone(ctx, haut ? xz0 : L - 10, y1 - 100, haut ? R + 10 - xz0 : xz0 - L + 10, 100, D.ORANGE, dk ? 0.14 : 0.13, 3); }
      D.line(ctx, [[X(MU), y0 + 34], [X(MU), y1]], D.MUT, 1.5, [5, 4]); D.line(ctx, [[X(MU), y1 + 34], [X(MU), y2]], D.MUT, 1.5, [5, 4]);
      G.pt = [[], []];
      function perso(j, pz, base, x, y, al){ D.pion(ctx, x, y, r, st.ret > 0.5 && o.ok[j] ? D.ORANGE : D.TONS[j % 4], al); }
      function place(pz, base, j){ return [X(A0 + (pz[j][0] + 0.5) * BW), base - pz[j][1] * hb - r * 2.5]; }
      /* une foule vue de face : le rang du bas passe devant */
      var or1 = [], or2 = []; for (i = 0; i < N; i++){ or1.push(i); or2.push(i); } or1.sort(function(a, b){ return p1[b][1] - p1[a][1]; }); or2.sort(function(a, b){ return p2[b][1] - p2[a][1]; });
      for (var zi = 0; zi < N; zi++){ i = or1[zi]; var a = on ? st.a[i] : 1; if (a <= 0) continue; var u = place(p1, y1, i), ys = D.lerp(y0 + 40, u[1], a * a); perso(i, p1, y1, u[0], ys, D.u(a, 0, 0.3) * (o.ok[i] ? 1 : 1 - 0.68 * fl)); G.pt[0].push([u[0], u[1], i]); }
      D.trait(ctx, L - 8, y1, R + 8, y1); D.trait(ctx, L - 8, y2, R + 8, y2);
      /* chaque patient va de sa 1re à sa 2e tension */
      for (zi = 0; zi < N; zi++){ i = or2[zi]; var b = on ? st.b[i] : D.clamp(st.ck * 1.3 - (i % 25) * 0.02, 0, 1); if (b <= 0) continue; var v0 = place(p1, y1, i), v1 = place(p2, y2, i), e = D.ease(b); perso(i, p2, y2, D.lerp(v0[0], v1[0], e), D.lerp(v0[1], v1[1], e), o.ok[i] ? 1 : 1 - 0.68 * fl); if (b >= 1) G.pt[1].push([v1[0], v1[1], i]); }
      for (i = 75; i <= 175; i += 25){ D.line(ctx, [[X(i), y2], [X(i), y2 + 5]], D.MUT, 1.2); D.T(ctx, i, X(i), y2 + 16, {s: 12.5, w: i === MU ? 800 : 600, c: i === MU ? D.INK : D.MUT}); D.line(ctx, [[X(i), y1], [X(i), y1 + 4]], D.MUT, 1.2); }
      D.fit(ctx, ["1re mesure (mmHg)", "1re mesure"], 22, y0 + 18, W * 0.42, {s: 14, w: 800, a: "left"}); D.fit(ctx, ["2e mesure, sans traitement", "2e mesure"], 22, y1 + 21, W * 0.48, {s: 14, w: 800, a: "left"});
      if (on && t < 5.8){ ctx.save(); ctx.globalAlpha = D.u(t, 0.2, 0.6) * (1 - D.u(t, 5.4, 5.8)); D.T(ctx, "pas encore faite", X(MU) + 12, y2 - 34, {s: 14, w: 700, c: D.MUT, a: "left"}); ctx.restore(); }
      /* moyennes des patients retenus */
      var tm2 = on ? D.u(t, 7.9, 8.2) : D.u(st.ck, 1, 1.2); if (st.ret > 0){ ctx.save(); ctx.globalAlpha = st.ret; D.T(ctx, "les " + o.n + " " + (mob ? "retenus" : haut ? "plus élevés" : "plus bas") + " : " + f1(o.m[0]), W - 22, y0 + 18, {s: 14, w: 800, c: D.OTX, a: "right"}); marque(o.m[0], y1, D.ORANGE); ctx.restore(); }
      if (tm2 > 0){ ctx.save(); ctx.globalAlpha = tm2; D.T(ctx, (mob ? "les " + o.n : "les mêmes " + o.n) + " : " + f1(o.m[1]), W - 22, y1 + 21, {s: 14, w: 800, c: D.OTX, a: "right"}); marque(o.m[1], y2, D.ORANGE);
        var xa = X(o.m[0]), xb = X(o.m[1]), yf = y1 + 43; D.line(ctx, [[xa, y1 + 33], [xa, yf]], D.RED, 1.8, [3, 3]); if (Math.abs(xb - xa) > 9) D.arrow(ctx, xa, yf, xb, yf, D.RED, 3, 10); D.line(ctx, [[xb, yf], [xb, y2 - 9]], D.RED, 1.8, [3, 3]); ctx.restore(); }
      function marque(v, y, col){ D.raw(ctx, function(){ D.losange(ctx, X(v), y, 9.5, 9.5, dk ? D.N.card : "#ffffff"); }); D.losange(ctx, X(v), y, 7.5, 7.5, D.RED); }
      if (st.se > 0){ D.line(ctx, [[G.xc, y1 - 102], [G.xc, y1]], D.ORANGE, 2.6); D.dot(ctx, G.xc, y1 - 102, D.ORANGE, 6); if (!on && !st.drag) D.appel(ctx, G.xc, y1 - 102, 7, D.ORANGE, st.T); }
      if (st.sel >= 0){ var s1 = place(p1, y1, st.sel), s2 = place(p2, y2, st.sel); [s1, s2].forEach(function(w){ ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(w[0], w[1], r * 1.7 + 1, 0, 6.2832); ctx.stroke(); }); D.line(ctx, [[s1[0], s1[1] + r * 1.7 + 1], [s2[0], s2[1] - r * 1.7 - 1]], D.INK, 1.5); }
      /* ---- carte du bas ---- */
      var yb = y0 + hA + 8, hB = 610 - yb, pq = st.pq; D.card(ctx, 10, yb, W - 20, hB);
      if (pq < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * pq; nuage(); ctx.restore(); } else if (pq > 0.5){ ctx.save(); ctx.globalAlpha = 2 * pq - 1; raison(); ctx.restore(); }
      function nuage(){ var wg = W * (mob ? 0.56 : 0.6), Lg = 54, Rg = Lg + wg - 44, Tg = yb + 30, Bg = 610 - 30, g = D.plot(ctx, {L: Lg, R: Rg, T: Tg, B: Bg, x0: 75, x1: 175, y0: 75, y1: 175, xt: [[75, "75"], [100, mob ? null : "100"], [125, "125"], [150, mob ? null : "150"], [175, "175"]], yt: [[75, "75"], [100, "100"], [125, "125"], [150, "150"], [175, "175"]]});
        D.T(ctx, "2e mesure (mmHg)", 22, yb + 15, {s: 12.5, w: 700, c: D.MUT, a: "left"}); D.T(ctx, "1re mesure", Rg + 20, Bg + 11, {s: 12.5, w: 700, c: D.MUT, a: "left"});
        ctx.save(); ctx.beginPath(); ctx.rect(Lg, Tg - 4, Rg - Lg + 4, Bg - Tg + 4); ctx.clip(); D.line(ctx, [[g.X(75), g.Y(75)], [g.X(175), g.Y(175)]], D.MUT, 1.6, [5, 4]);
        for (var w = 0; w < 2; w++) for (i = 0; i < N; i++) if ((w === 1) === o.ok[i] && (on ? st.a[i] : 1) >= 1){ var rt = st.ret > 0.5 && o.ok[i], mt = D.ease(on ? st.b[i] : D.clamp(st.ck * 1.3 - (i % 25) * 0.02, 0, 1)); D.disc(ctx, g.X(o.x[i]), D.lerp(Bg - 5, g.Y(o.y[i]), mt), rt ? 3.6 : 2.5, rt ? D.ORANGE : D.rgba("#5b6f8c", 0.62 - 0.32 * fl)); }
        if (st.dr > 0) D.line(ctx, [[g.X(75), g.Y(MU + rho.value * (75 - MU))], [g.X(D.lerp(75, 175, st.dr)), g.Y(MU + rho.value * (D.lerp(75, 175, st.dr) - MU))]], D.GREEN, 2.8); ctx.restore();
        if (on && t < 5.8){ ctx.save(); ctx.globalAlpha *= D.u(t, 0.2, 0.6) * (1 - D.u(t, 5.4, 5.8)); D.T(ctx, "2e mesure : ?", Lg + 9, Tg + 16, {s: 12.8, w: 700, c: D.MUT, a: "left", halo: true}); ctx.restore(); }
        if (tm2 > 0){ ctx.save(); ctx.globalAlpha *= tm2; if (Math.abs(g.Y(o.m[1]) - g.Y(o.m[0])) > 10) D.arrow(ctx, g.X(o.m[0]), g.Y(o.m[0]), g.X(o.m[0]), g.Y(o.m[1]) - (ds < 0 ? 7 : -7), D.RED, 2.6, 8); D.losange(ctx, g.X(o.m[0]), g.Y(o.m[1]), 6.5, 6.5, D.RED); ctx.restore(); }
        if (st.sel >= 0){ ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(g.X(o.x[st.sel]), g.Y(o.y[st.sel]), 6.5, 0, 6.2832); ctx.stroke(); }
        var xt = Rg + 18, wt = W - 22 - xt, y = yb + 34; function leg(col, dash, T1, T2, al){ ctx.save(); ctx.globalAlpha *= al; D.line(ctx, [[xt, y], [xt + 20, y]], col, 2.8, dash); D.fit(ctx, T1, xt + 27, y, wt - 26, {s: 13, w: 800, c: col, a: "left"}); if (T2) D.fit(ctx, T2, xt, y + 18, wt, {s: 12.5, w: 700, c: D.INK, a: "left"}); ctx.restore(); y += 46; }
        leg(D.MUT, [5, 4], ["aucun changement", "inchangé"], ["2e mesure = 1re", "2e = 1re"], 1); if (st.dr > 0) leg(D.GREEN, null, ["droite de régression", "régression"], ["pente ρ = " + D.nz(rho.value, 2)], D.clamp(st.dr * 3, 0, 1));
        else if (st.ret > 0 && (on || st.ck >= 1)){ ctx.save(); ctx.globalAlpha *= st.ret; D.fit(ctx, ["moyenne des " + o.n + " :", "les " + o.n + " :"], xt, y, wt, {s: 13, w: 800, c: D.OTX, a: "left"}); var sn = wt < 122 ? 13.2 : 17, lf = wt < 122 ? 13 : 18; D.T(ctx, f1(o.m[0]), xt, y + 21, {s: sn, w: 800, c: D.OTX, a: "left"}); if (tm2 > 0){ ctx.globalAlpha *= tm2; var wm = D.tw(ctx, f1(o.m[0]), sn, 800) + 5; D.arrow(ctx, xt + wm, y + 21, xt + wm + lf, y + 21, D.RED, 2.4, 8); D.T(ctx, f1(o.m[1]), xt + wm + lf + 5, y + 21, {s: sn, w: 800, c: D.OTX, a: "left"}); D.fit(ctx, [(ds < 0 ? "− " : "+ ") + f1(Math.abs(ds)) + " mmHg"], xt, y + 47, wt, {s: 17, w: 800, c: D.RED, a: "left"}); } ctx.restore(); }
        if (st.sel >= 0 && !on){ D.fit(ctx, ["patient cerclé :", "cerclé :"], xt, y, wt, {s: 13, w: 800, a: "left"}); D.fit(ctx, [o.x[st.sel] + " puis " + o.y[st.sel] + " mmHg", o.x[st.sel] + " puis " + o.y[st.sel]], xt, y + 18, wt, {s: 13, w: 700, a: "left"}); }
        else if (st.dr > 0){ ctx.save(); ctx.globalAlpha *= st.dr; D.fit(ctx, ["attendu pour les " + o.n + " :", "attendu :"], xt, y, wt, {s: 13, w: 800, a: "left"}); D.fit(ctx, ["125 + " + D.nz(rho.value, 2) + " × (" + f1(o.m[0]) + " − 125) ≈ " + f1(pre), "≈ " + f1(pre) + " mmHg", "≈ " + f1(pre)], xt, y + 18, wt, {s: 13, w: 800, c: D.GREEN, a: "left"}); ctx.restore(); } }
      /* pourquoi : moyenne des retenus = 125 + habitude + écart du jour */
      function raison(){ var P2 = on ? st.p2 : D.u(st.ck, 1, 1.4), hab = o.m[2] - MU, e1 = o.m[0] - o.m[2], e2 = o.m[1] - o.m[2], mx = Math.max(12, Math.abs(o.m[0] - MU)) * 1.12, sg = haut ? 1 : -1, La = 24, Ra = W - 96, XX = function(v){ return haut ? La + v / mx * (Ra - La) : Ra + 68 + v / mx * (Ra - La); }; D.fit(ctx, ["les " + o.n + " patients retenus : écart à 125 mmHg", "les " + o.n + " retenus : écart à 125"], 22, yb + 17, W - 44, {s: 13.5, w: 800, a: "left"});
        function barre(y, nom, e, av){ var u1 = D.u(av, 0, 0.5), u2 = D.u(av, 0.5, 1), xh = XX(hab * u1), xe = XX(hab + e * u2), x0 = XX(0); D.T(ctx, nom, 22, y - 26, {s: 13, w: 700, c: D.MUT, a: "left"}); D.raw(ctx, function(){ bloc(x0, xh, y, dk ? "#7a5bd0" : D.VI); if (u2 > 0) bloc(xh, xe, y, dk ? "#c98a2c" : "#c26a0c"); if (u1 >= 1) dans(["habitude " + sgn(hab), sgn(hab)], x0, u2 > 0 && e * hab < 0 ? xe : xh, y); if (u2 >= 1) dans(["écart du jour " + sgn(e), "du jour " + sgn(e), sgn(e)], xh, xe, y); });
            if (av >= 1){ var xf = haut ? Math.max(xh, xe, x0) + 9 : Math.min(xh, xe, x0) - 9; D.T(ctx, sgn(hab + e), xf, y - 8, {s: 16, w: 800, c: D.RED, a: haut ? "left" : "right"}); D.T(ctx, "soit " + f1(MU + hab + e), xf, y + 10, {s: 13, w: 800, c: D.INK, a: haut ? "left" : "right"}); } }
        function sgn(v){ return (v < -0.05 ? "− " : v > 0.05 ? "+ " : "") + f1(Math.abs(v)); }
        function dans(T, xa, xb, y){ var w = Math.abs(xb - xa) - 12, z = D.pick(ctx, T, 13, 800, w); if (D.tw(ctx, z, 13, 800) <= w) D.T(ctx, z, (xa + xb) / 2, y + 0.5, {s: 13, w: 800, c: "#ffffff"}); }
        function bloc(xa, xb, y, col){ var x = Math.min(xa, xb), w = Math.abs(xb - xa); if (w < 0.5) return; D.rr(ctx, x, y - 15, w, 30, 3); ctx.fillStyle = D.lin(ctx, 0, y - 15, 0, y + 15, [[0, D.shade(col, 0.22)], [1, D.shade(col, -0.08)]]); ctx.fill(); }
        barre(yb + 63, "1re mesure", e1, st.p1); if (P2 > 0) barre(yb + 123, "2e mesure", e2, P2);
        if (P2 <= 0 && st.p1 >= 1){ D.T(ctx, "2e mesure", 22, yb + 97, {s: 13, w: 700, c: D.MUT, a: "left"}); ctx.save(); ctx.globalAlpha *= 0.55; ctx.strokeStyle = D.MUT; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); D.rr(ctx, Math.min(XX(0), XX(o.m[0] - MU)), yb + 108, Math.abs(XX(o.m[0] - MU) - XX(0)), 30, 3); ctx.stroke(); ctx.restore(); D.T(ctx, "?", (XX(0) + XX(o.m[0] - MU)) / 2, yb + 123.5, {s: 17, w: 800, c: D.MUT}); }
        D.trait(ctx, XX(0), yb + 45, XX(0), yb + 81); if (P2 > 0) D.trait(ctx, XX(0), yb + 105, XX(0), yb + 141);
        if (st.p1 >= 1) D.fit(ctx, P2 >= 1 ? ["écart du jour moyen : " + sgn(e1) + " la 1re fois, " + sgn(e2) + " la 2e", "écart du jour : " + sgn(e1) + ", puis " + sgn(e2)] : ["1re mesure = 125 + habitude + écart du jour", "1re = 125 + habitude + écart du jour"], W / 2, yb + hB - 28, W - 48, {s: 14.5, w: 800, c: P2 >= 1 ? D.OTX : D.INK}); }
      V.end();
      ro.set(0, !on || t >= 2.5 ? f1(o.m[0]) + " mmHg" : "—"); ro.set(1, tm2 > 0 ? f1(o.m[1]) + " mmHg" : "—"); ro.set(2, tm2 > 0 ? (ds < -0.05 ? "−" : ds > 0.05 ? "+" : "") + f1(Math.abs(ds)) + " mmHg" : "—"); ro.set(3, !on || t >= 23.8 ? f1(pre) + " mmHg" : "—");
      var rr = rho.value; if (on) nt("Données fictives. Dans la démo, le tirage est toujours le même, choisi pour être représentatif : le résultat tombe tout près de la valeur attendue ; au hasard, il s'en écarte d'environ 3 mmHg en moyenne. Les boutons tirent vraiment au hasard. Losange rouge : moyenne des patients retenus. Pointillé : moyenne de la population, 125 mmHg.");
      else if (tm2 <= 0) nt("On remesure les patients : attends la fin de la chute. Données fictives.");
      else nt((rr > 0.97 ? "ρ = 1 : chaque 2e mesure répète la 1re, il n'y a aucun écart du jour, donc pas de régression vers la moyenne." : rr < 0.03 ? "ρ = 0 : la 1re mesure ne dit rien de la 2e. Les patients retenus " + (haut ? "retombent" : "remontent") + " autour de 125 mmHg." : (haut || ds < 0.05 ? "" : "Retenus parce qu'ils étaient bas, ils remontent : ce n'est donc pas une tendance à la baisse. ") + "Un essai sans groupe témoin attribuerait à tort ce changement au traitement. Prévu en moyenne : " + f1(pre) + " mmHg ; obtenu ici : " + f1(o.m[1]) + ". L'écart entre les deux vient du hasard, car il n'y a que " + o.n + " patients.") + " Données fictives.", rr > 0.97 ? "ok" : "warn");
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), i; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.ck += dt; st.pq = D.clamp(st.pq + (vue.value === "pourquoi" ? 1 : -1) * dt / 0.35, 0, 1); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
