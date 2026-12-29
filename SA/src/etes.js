/* refonte vague 7 (29/12/2026) : les patients tombent un par un sur l'axe et s'empilent ; ± s ne bouge pas, ± ES fond ; puis d'autres échantillons, dont les moyennes s'écartent d'environ une ES */
var MU = 120, NX = 400, A0 = 60, A1 = 180, CH = 0.42, NM = 60;
var SEEDS = [1034, 9567, 9568, 9569, 9570, 9571, 9572, 9573, 9574, 9575, 9576, 9577];   /* graines de la démo, choisies pour être représentatives : la première donne s ≈ 15 à n = 25, 100 et 400 ; les douze moyennes ont un écart-type de 3,0 et leurs patients tiennent tous entre 80 et 160 mmHg */
SFA.sim({
  id: "us-c01-et-contre-es", ch: "c01", tag: "Barres d'erreur",
  titre: "Écart-type, erreur standard, IC : trois barres, trois messages",
  resume: "Les patients s'ajoutent un par un : l'écart-type reste, l'erreur standard fond. Ne confonds pas les barres d'erreur d'un graphique.",
  but: "Chaque silhouette (une brique, quand ils sont nombreux) est un patient posé sur sa tension. Glisse sur le graphique du bas (ou utilise le curseur) pour changer n : l'écart-type reste à peu près le même, l'erreur standard fond. Puis tire d'autres échantillons : l'écart-type de leurs moyennes vaut environ une erreur standard.",
  aRetenir: "Écart-type s = dispersion des individus (ne diminue pas quand n augmente). Erreur standard ES = s/√n = précision de la moyenne : 4 fois plus de patients, ES 2 fois plus petite. IC à 95 % : moyenne ± t·ES.",
  piege: "Une barre d'erreur « ± ES » est toujours plus courte qu'une barre « ± s » (dès n = 2) : elle fait paraître les données moins dispersées qu'elles ne le sont. Lis toujours la légende. Et l'IC à 95 % n'est pas la zone où se trouvent 95 % des patients.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 31;
    var nn = k.slider("Nombre de patients n", 2, NX, 1, 25, "", function(v){ stop(); vise(v); });
    var sg = k.slider("Écart-type σ de la population", 5, 20, 1, 15, "mmHg", function(){ stop(); st.moy = []; st.mxm = 0; });
    k.button("Nouvel échantillon", function(){ stop(); st.moy.length || garde(); tire(Math.floor(Math.random() * 4294967296)); garde(); pluie(0.9); }, true);
    k.button("20 échantillons", function(){ stop(); st.moy.length || garde(); for (var i = 0; i < 20; i++){ tire(Math.floor(Math.random() * 4294967296)); garde(); } pluie(0.9); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Écart-type s", "Erreur standard (s/√n)", "IC à 95 %", "t (0,975 ; n − 1)"]), nt = D.note(k);
    var st = {z: [], a: [], ck: 0, moy: [], T: 0, wake: 7, drag: false, b: null, mv: 0, pl: 0, zo: 0, mxm: 0, but: 25};
    function tire(seed){ var r = ST.rng(seed), i, s1 = 0, s2 = 0; st.z = []; st.cm = [0]; st.cs = [0]; for (i = 0; i < NX; i++){ var z = ST.gauss(r); st.z.push(z); s1 += z; s2 += z * z; st.cm.push(s1 / (i + 1)); st.cs.push(i ? Math.sqrt(Math.max(0, (s2 - s1 * s1 / (i + 1)) / i)) : 0); } }
    /* moyenne et écart-type des n premiers patients */
    function M(n){ return MU + sg.value * st.cm[n]; } function SD(n){ return sg.value * st.cs[n]; }
    var tc = {}; function tq(n){ return tc[n] || (tc[n] = ST.tppf(0.975, n - 1)); }
    function garde(){ st.moy.push(M(nn.value)); if (st.moy.length > NM) st.moy.shift(); }
    function stop(){ if (demo.on){ var i, n = nn.value; for (i = 0; i < NX; i++) st.a[i] = i < n ? -9 : 1e9; st.but = n; } demo.stop(); }
    /* les n patients retombent ensemble, en d secondes */
    function pluie(d){ var n = nn.value; for (var i = 0; i < NX; i++) st.a[i] = i < n ? st.ck + d * (i / n) * 0.7 : 1e9; st.but = n; }
    function vise(n){ var o = st.but, i, m = Math.max(1, n - o), d = Math.min(0.08, 0.9 / m); st.moy = []; st.mxm = 0; for (i = 0; i < NX; i++) if (i >= n) st.a[i] = 1e9; else if (i >= o) st.a[i] = Math.min(st.a[i], st.ck + (i - o) * d); st.but = n; }
    /* ---- démo : heures d'arrivée des 400 patients (25, puis 100, puis 400), puis 12 échantillons de 25 ---- */
    var K = [[0, 0.15], [1, 0.15], [25, 4.6], [25, 7.4], [100, 9.6], [100, 12], [400, 14.6]], TE = 19, NE = 12, TS = [TE + 1.3]; [0.9, 0.7, 0.5].forEach(function(d){ TS.push(TS[TS.length - 1] + d); }); while (TS.length <= NE) TS.push(TS[TS.length - 1] + 0.4);   /* TS[j] : début du tirage n° j + 1 ; TS[12] : fin */
    function heure(i){ for (var j = 1; j < K.length; j++) if (i < K[j][0]) return D.lerp(K[j - 1][1], K[j][1], (i - K[j - 1][0]) / (K[j][0] - K[j - 1][0])); return 1e9; }
    function start(){ sg.set(15); st.moy = []; st.mxm = 0; st.ech = 0; st.pl = st.zo = 0; tire(SEEDS[0]); drive(0); }
    function drive(t){ var i, e = 0; while (e < NE && t >= TS[e]) e++; st.ck = t;
      if (t < TE){ if (st.ech !== 0){ st.ech = 0; tire(SEEDS[0]); st.moy = []; } for (i = 0; i < NX; i++) st.a[i] = heure(i); }
      else { if (st.ech !== e + 1){ st.ech = e + 1; tire(SEEDS[Math.max(0, e - 1)]); st.moy = []; for (var j = 0; j < e; j++){ tire(SEEDS[j]); st.moy.push(M(25)); } }
        for (i = 0; i < NX; i++) st.a[i] = i < 25 ? -9 : 1e9; if (e > 0 && t < TS[NE]) for (i = 0; i < 25; i++) st.a[i] = TS[e - 1] - CH * 0.7 + (i % 5) * 0.02; }
      nn.set(t < TE ? D.clamp(poses(), 2, NX) : 25); }
    function titre(t){ var T = [[0, "4 fois plus de patients ?", ["l'écart-type ou l'erreur standard : lequel diminue ?", "écart-type ou ES : qui diminue ?"]],
        [2, "Chaque patient compte", ["une silhouette par patient, posée sur sa tension", "une silhouette par patient"]],
        [5.1, [["25 patients : ", D.INK], ["ES ≈ " + D.fx(X0.e[0], 1), D.OTX]], ["écart-type s ≈ " + D.fx(X0.s[0], 1) + " mmHg ; ES = s/√{25}", "s ≈ " + D.fx(X0.s[0], 1) + " ; ES = s/√{25}"]],
        [7.4, "75 patients de plus", ["les extrêmes s'écartent, l'écart-type reste vers 15", "l'écart-type, lui, reste vers 15"]],
        [10.1, [["4 fois plus : ", D.INK], ["ES ÷ 2 environ", D.OTX]], ["100 patients : ES ≈ " + D.fx(X0.e[0], 1) + " → " + D.fx(X0.e[1], 1) + " ; s reste vers 15", "ES ≈ " + D.fx(X0.e[0], 1) + " → " + D.fx(X0.e[1], 1) + " ; s reste vers 15"]],
        [12, "300 patients de plus", ["la barre orange se resserre encore (en pâle : n = 25)", "barre orange (en pâle : n = 25)"]],
        [15.1, [["Encore 4 fois plus : ", D.INK], ["encore ÷ 2", D.OTX]], ["400 patients : ES ≈ " + D.fx(X0.e[2], 2) + " ; s ≈ " + D.fx(X0.s[2], 1) + " mmHg", "ES ≈ " + D.fx(X0.e[2], 2) + " ; s ≈ " + D.fx(X0.s[2], 1) + " mmHg"]],
        [TE, "Que mesure l'ES ?", ["on refait l'étude 12 fois, avec 25 patients", "l'étude refaite 12 fois, n = 25"]],
        [TS[NE], [["L'ES : l'écart-type des moyennes", D.OTX]], ["12 moyennes : ± " + D.fx(X0.sm, 1) + " mmHg ; les patients, eux : ± 15", "moyennes : ± " + D.fx(X0.sm, 1) + " ; patients : ± 15"]]]; return D.titre(t, T); }
    var X0 = null; function calcule(){ var s, i; sg.set(15); tire(SEEDS[0]); s = [25, 100, 400].map(function(n){ return SD(n); }); X0 = {s: s, e: [s[0] / 5, s[1] / 10, s[2] / 20]}; var m = [], q, h; X0.mx = 1; X0.es = []; for (i = 0; i < NE; i++){ tire(SEEDS[i]); m.push(M(25)); X0.es.push(SD(25) / 5); h = {}; for (q = 0; q < 25; q++){ s = Math.floor((MU + 15 * st.z[q]) / 5); h[s] = (h[s] || 0) + 1; X0.mx = Math.max(X0.mx, h[s]); } } X0.sm = ST.sd(m); tire(SEEDS[0]); X0.cs = st.cs; }
    function rac(n){ var r = Math.sqrt(n); return (r === Math.round(r) ? "" : "environ ") + D.nz(r, 1); }
    function poses(){ var i = 0; while (i < NX && st.ck - st.a[i] >= CH) i++; return i; }
    /* ---- gestes : glisser sur le graphique ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = !!G.gr && D.inBox(G.gr, p, 8); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : "default"; return; }
      if (type === "down" && g){ stop(); st.drag = true; } if (st.drag && type !== "up"){ var v = D.clamp(Math.round(Math.exp(G.ax.ix(p.x))), 2, NX); nn.set(v); vise(v); } if (type === "up") st.drag = false; k.redraw(); });
    /* ---- dessin ---- */
    /* pile : une unité par patient, même hauteur d'unité pour les silhouettes et les briques (rien ne s'écrase au changement de dessin) */
    function pile(ctx, X, BW, base, haut, al, sil, mx0){ var nb = Math.round((A1 - A0) / BW), h = [], pos = [], i, mx = 1; for (i = 0; i < nb; i++) h.push(0);
      for (i = 0; i < NX; i++){ if (st.a[i] > st.ck) break; var b = D.clamp(Math.floor((MU + sg.value * st.z[i] - A0) / BW), 0, nb - 1), pz = st.ck - st.a[i] >= CH; pos.push([b, h[b], pz]); h[b]++; } h.forEach(function(v){ mx = Math.max(mx, v); }); if (mx0){ mx = Math.max(mx, mx0, st.mxm); if (!demo.on) st.mxm = mx; }
      var w = X(A0 + BW) - X(A0), hb = Math.min(w * 1.02, (base - haut) / mx); if (!demo.on && st.hb && Math.abs(st.hb - hb) > 0.01) hb = st.hb + (hb - st.hb) * 0.25; st.hb = hb;
      ctx.save(); ctx.globalAlpha = al; var dk = D.dk(ctx), cb = D.nt(ctx, D.BLUE);
      if (!sil) D.raw(ctx, function(){ ctx.fillStyle = D.shade(cb, dk ? -0.12 : 0.18); ctx.beginPath(); pos.forEach(function(p){ if (p[2]) ctx.rect(X(A0 + p[0] * BW) + 0.7, base - (p[1] + 1) * hb, w - 1.4, hb < 1.5 ? hb + 0.3 : hb - 0.7); }); ctx.fill(); });
      pos.forEach(function(p, i){ if (p[2] && !sil) return; var u = D.u(st.ck - st.a[i], 0, CH), y = D.lerp(haut + 1, base - (p[1] + 1) * hb, u * u), x = X(A0 + (p[0] + 0.5) * BW); ctx.globalAlpha = al * D.u(u, 0, 0.25); if (sil) D.perso(ctx, x, y + hb * 0.29, hb * 0.27, D.TONS[i % 4]); else D.raw(ctx, function(){ ctx.fillStyle = cb; ctx.fillRect(x - w / 2 + 0.7, y, w - 1.4, Math.max(1.6, hb - 0.8)); }); }); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, act = on && t >= TS[0] && t < TS[NE], multi = on ? t >= TE : st.moy.length > 1, n = act ? 25 : !on && multi ? nn.value : Math.max(2, Math.min(NX, poses())), i, m = M(n), s = SD(n), se = s / Math.sqrt(n), tt = tq(n), prem = !act && !(multi && !on) && poses() < 2, h;
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); } else { h = m - tt * se > MU || m + tt * se < MU; D.head(ctx, W, [[n + " patients : ", D.INK], ["s ≈ " + D.fx(s, 1), D.BLUE], [" ; ", D.INK], ["ES ≈ " + D.fx(se, se < 1 ? 2 : 1), D.OTX]], st.moy.length > 1 ? [st.moy.length > 2 ? st.moy.length + " échantillons : écart-type des moyennes ≈ " + D.fx(ST.sd(st.moy), se < 1 ? 2 : 1) : "2 échantillons : 2 moyennes différentes", st.moy.length > 2 ? "écart-type des moyennes ≈ " + D.fx(ST.sd(st.moy), se < 1 ? 2 : 1) : "2 échantillons, 2 moyennes"] : ["ES = s/√{" + n + "} : " + rac(n) + " fois plus petite que l'écart-type", "ES : " + rac(n) + " fois plus petite que s"]); }
      /* ---- la pile de patients et les barres, sur le même axe ; plusieurs échantillons : la carte prend toute la hauteur ---- */
      var mo = st.moy.length, kz = D.ease(st.pl), zo = D.ease(st.zo), B0 = D.lerp(A0, 80, zo), B1 = D.lerp(A1, 160, zo);
      var y0 = 90, hA = D.lerp(340, 520, kz), L = 30, R = W - 30, X = function(v){ return L + (v - B0) / (B1 - B0) * (R - L); }, base = y0 + 152, haut = y0 + 38, yr = base + 40, pc = 37, bm = 512; D.card(ctx, 10, y0, W - 20, hA);
      D.fit(ctx, ["tension systolique (mmHg)", "tension (mmHg)"], 22, y0 + 18, W * 0.46, {s: 13.5, w: 800, a: "left"}); D.fit(ctx, act ? ["échantillon " + Math.max(1, mo) + " sur 12", "éch. " + Math.max(1, mo) + " sur 12"] : [prem ? "" : "n = " + n + " patients"], W - 22, y0 + 18, W * 0.38, {s: 15, w: 800, a: "right", c: D.BLUE});
      D.line(ctx, [[X(MU), y0 + 32], [X(MU), Math.min(y0 + hA - 12, bm)]], D.MUT, 1.5, [5, 4]);
      var bw = mob && !multi ? 10 : 5, mx0 = !multi ? 0 : on ? X0.mx : Math.ceil(n * bw / (sg.value * 2.5066) * 1.5) + 1, kk = D.u(st.mv, 0, 1);   /* plusieurs échantillons : la même taille de silhouette pour tous */ if (kk < 1) pile(ctx, X, bw, base, haut, 1 - kk, 1, mx0); if (kk > 0) pile(ctx, X, bw, base, haut, kk, 0, mx0);
      D.raw(ctx, function(){ D.line(ctx, [[L - 6, base], [R + 6, base]], dk ? "#8a97aa" : "#5f6b7a", 1.6); }); for (i = A0; i <= A1; i += 20){ if (i < B0 - 0.5 || i > B1 + 0.5) continue; D.line(ctx, [[X(i), base], [X(i), base + 4]], D.MUT, 1.2); if (!mob || i % 40 === 0) D.T(ctx, i, X(i), base + 14, {s: 12.2, w: i === MU ? 800 : 600, c: i === MU ? D.INK : D.MUT}); }
      function losange(x, y, a, b, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - b); ctx.lineTo(x + a, y); ctx.lineTo(x, y + b); ctx.lineTo(x - a, y); ctx.closePath(); ctx.fill(); }
      var rows = [["écart-type s", s, D.BLUE, D.BLUE, 1], ["erreur standard ES", se, D.ORANGE, D.OTX, se < 1 ? 2 : 1], ["IC à 95 %", tt * se, D.RED, D.RED, se < 1 ? 2 : 1]];
      if (!prem) rows.forEach(function(q, j){ var y = yr + j * pc, l = X(m + q[1]) - X(m - q[1]), al = j === 2 ? 1 - D.u(kz, 0, 0.5) : 1; if (al <= 0) return; ctx.save(); ctx.globalAlpha = al; D.T(ctx, q[0], 22, y, {s: 14, w: 800, c: q[3], a: "left", halo: true}); if (!act) D.T(ctx, "± " + D.fx(q[1], q[4]), W - 22, y, {s: 16, w: 800, c: q[3], a: "right", halo: true});
        if (j === 1 && on && n > 25 && t < TE) D.barre(ctx, X(m - X0.e[0]), X(m + X0.e[0]), y + 15, 20, W - 20, D.rgba(D.ORANGE, 0.35), 5, 6);   /* rappel : ± ES à 25 patients */
        D.barre(ctx, X(m - q[1]), X(m + q[1]), y + 15, 20, W - 20, q[2], 5, 6); if (l > 26 && !act){ D.raw(ctx, function(){ D.disc(ctx, X(m), y + 15, 4.6, dk ? "#0d1421" : "#ffffff"); }); D.disc(ctx, X(m), y + 15, 3.3, q[2]); } ctx.restore(); });
      if (!prem && kz < 0.5){ var ym = yr + 3 * pc; ctx.save(); ctx.globalAlpha = 1 - 2 * kz; D.fit(ctx, ["moyenne de cet échantillon", "sa moyenne"], 22, ym, W * 0.44, {s: 14, w: 800, c: D.INK, a: "left", halo: true}); D.T(ctx, D.fx(m, 1), W - 22, ym, {s: 16, w: 800, a: "right", halo: true}); losange(X(m), ym + 17, 6.4, 7.5, D.INK); ctx.restore(); }
      /* pile des moyennes : un losange par échantillon, sous la barre ± ES, à la même échelle */
      if (kz > 0.5){ var es0 = sg.value / Math.sqrt(on ? 25 : n), lw = D.clamp((X(es0) - X(0)) * 1.15, 6, 20) * (mob ? 4 / 3 : 1), bx = {}, hx = 1, L2 = []; ctx.save(); ctx.globalAlpha = 2 * kz - 1; st.moy.forEach(function(v){ var q = Math.round((X(v) - X(MU)) / lw); bx[q] = bx[q] || 0; L2.push([q, bx[q]++]); hx = Math.max(hx, bx[q]); }); var dh = Math.min(lw * 1.35, 140 / hx);
        D.line(ctx, [[L + (R - L) * 0.12, bm], [L + (R - L) * 0.88, bm]], D.MUT, 1.5); L2.forEach(function(q, j){ var der = act && j === mo - 1, u = der ? D.ease(D.u(t - TS[mo - 1], 0.02, 0.36)) : 1; losange(D.lerp(X(st.moy[j]), X(MU) + q[0] * lw, u), D.lerp(yr + pc + 15, bm - (q[1] + 0.5) * dh, u), lw * 0.5, Math.max(1.6, dh * 0.5), der || !on && j === mo - 1 ? D.ORANGE : D.INK); });
        D.fit(ctx, mo > 1 ? ["les " + mo + " moyennes", mo + " moyennes"] : ["les moyennes"], 22, yr + 2 * pc + 5, W * 0.36, {s: 14.5, w: 800, a: "left", halo: true});
        if (mo > 2 && !act){ var sm0 = ST.sd(st.moy), mm = ST.mean(st.moy), xa = X(mm - sm0), xb = X(mm + sm0); D.accolade(ctx, xa, xb, bm + 7, Math.min(16, Math.max(10, (xb - xa) / 2)), D.ORANGE, 2.6); D.fit(ctx, ["écart-type des " + mo + " moyennes : ± " + D.fx(sm0, se < 1 ? 2 : 1) + " mmHg", "écart-type des moyennes : ± " + D.fx(sm0, se < 1 ? 2 : 1)], W / 2, bm + 38, W - 44, {s: 16, w: 800, c: D.OTX}); D.fit(ctx, ["un seul échantillon l'estimait : ES = s/√{" + n + "} ≈ " + D.fx(se, se < 1 ? 2 : 1), "un seul échantillon : s/√{" + n + "} ≈ " + D.fx(se, se < 1 ? 2 : 1)], W / 2, bm + 65, W - 44, {s: 14.5, w: 700}); }
        ctx.restore(); }
      /* ---- s et ES en fonction de n ---- */
      G.gr = null; if (kz < 1){ ctx.save(); ctx.globalAlpha = 1 - D.u(kz, 0, 0.35); var yg = 438, hg = 172, sm = sg.value, tk = [2, 5, 10, 25, 50, 100, 200, 400].filter(function(v){ return !mob || [5, 50, 200].indexOf(v) < 0; }), ym1 = Math.ceil(sm * 1.35 / 5) * 5, pas = ym1 > 20 ? 10 : 5, yt = []; D.card(ctx, 10, yg, W - 20, hg); for (i = 0; i <= ym1; i += pas) yt.push([i, String(i)]);
      var ax = D.plot(ctx, {L: 52, R: W - 44, T: yg + 38, B: 610 - 25, x0: Math.log(1.55), x1: Math.log(NX), y0: 0, y1: ym1, xt: tk.map(function(v){ return [Math.log(v), String(v)]; }), yt: yt}); G.ax = ax; if (kz < 0.3) G.gr = [ax.L, ax.T - 6, ax.R, ax.B + 16];
      D.T(ctx, "mmHg", 22, yg + 16, {s: 13, w: 700, c: D.MUT, a: "left"}); D.fit(ctx, ["nombre de patients n (échelle logarithmique)", "nombre de patients n (éch. log.)", "patients n (éch. log.)"], W - 22, yg + 16, W - 100, {s: 13, w: 700, c: D.MUT, a: "right"});
      function th(f){ var P = []; for (var q = 0; q <= 60; q++){ var lx = Math.log(2) + (Math.log(NX) - Math.log(2)) * q / 60; P.push([ax.X(lx), ax.Y(f(Math.exp(lx)))]); } return P; }
      D.line(ctx, th(function(){ return sm; }), D.rgba(D.BLUE, 0.4), 1.8, [5, 4]); D.line(ctx, th(function(v){ return sm / Math.sqrt(v); }), D.rgba(D.ORANGE, 0.55), 1.8, [5, 4]);
      if (!prem){ var csn = st.cs, n1 = n, s1 = s, SD1 = function(v){ return sm * csn[v]; }, P1 = [], P2 = []; for (i = 2; i <= n1; i += i < 40 ? 1 : i < 120 ? 2 : 5){ P1.push([ax.X(Math.log(i)), ax.Y(Math.min(ym1 * 1.02, SD1(i)))]); P2.push([ax.X(Math.log(i)), ax.Y(Math.min(ym1 * 0.92, SD1(i) / Math.sqrt(i)))]); } P1.push([ax.X(Math.log(n1)), ax.Y(Math.min(ym1 * 1.02, s1))]); P2.push([ax.X(Math.log(n1)), ax.Y(Math.min(ym1 * 0.92, s1 / Math.sqrt(n1)))]);
        D.line(ctx, P1, D.BLUE, 3); D.line(ctx, P2, D.ORANGE, 3); var xn = ax.X(Math.log(n1)); D.dot(ctx, xn, ax.Y(Math.min(ym1, s1)), D.BLUE, 6); D.dot(ctx, xn, ax.Y(Math.min(ym1 * 0.92, s1 / Math.sqrt(n1))), D.ORANGE, 6); if (!on) D.appel(ctx, xn, ax.Y(Math.min(ym1, s1)), 8, D.BLUE, st.T); }
      var xs = ax.X(Math.log(150)); D.T(ctx, "σ", ax.R + 17, ax.Y(sm), {s: 14, w: 800, c: D.BLUE}); D.T(ctx, "σ/√{n}", xs, ax.Y(sm / Math.sqrt(150)) - 17, {s: 14, w: 800, c: D.OTX, halo: true}); ctx.restore(); }
      V.end();
      var lo = m - tt * se, hi = m + tt * se, inc = lo <= MU && MU <= hi, di = 1; while (!inc && di < 4 && +lo.toFixed(di) <= MU && MU <= +hi.toFixed(di)) di++;
      ro.set(0, prem ? "—" : D.fx(s, 1) + " mmHg"); ro.set(1, prem ? "—" : D.fx(se, 2) + " mmHg"); ro.set(2, prem ? "—" : D.fx(lo, di) + " à " + D.fx(hi, di)); ro.set(3, prem ? "—" : D.fx(tt, 3));
      var dehors = 0; for (i = 0; i < n; i++) if (Math.abs(sg.value * st.z[i]) > 60) dehors++; if (on) nt("Données fictives, tirées dans une population de moyenne μ = 120 mmHg (pointillé vertical) et d'écart-type σ = 15 mmHg. Dans la démo, les échantillons sont toujours les mêmes, choisis pour être représentatifs. Au hasard, avec 25 patients, s va le plus souvent de 11 à 19 mmHg : clique pour le voir." + (t < TE ? "" : " L'ES calculée sur un seul échantillon est une estimation : dans la démo, avec 25 patients, elle va de " + D.fx(Math.min.apply(null, X0.es), 1) + " à " + D.fx(Math.max.apply(null, X0.es), 1) + " selon l'échantillon."));
      else nt((n < 10 ? "Petit n : l'IC utilise le quantile de Student (" + D.fx(tt, 2) + ") et non 1,96. " : "Avec n = " + n + ", l'ES (" + D.fx(se, 2) + ") est " + rac(n) + " fois plus petite que l'écart-type : une barre ± ES donne une impression de faible dispersion. ") + (inc ? "Cet IC contient la vraie moyenne μ = 120." : "Cet IC ne contient pas μ = 120 : avec cette méthode, cela arrive en moyenne à 5 échantillons sur 100.") + (dehors ? " " + (dehors > 1 ? dehors + " patients sortent" : "Un patient sort") + " de l'axe (60 à 180) : " + (dehors > 1 ? "ils sont dessinés" : "il est dessiné") + " au bord." : "") + (mo > 1 ? " Change n pour revenir au graphique." : "") + " Données fictives.", n < 10 || !inc ? "warn" : "ok");
    }
    calcule(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); st.mv = demo.t < 5 ? 0 : demo.t < TE ? D.u(demo.t, 7.4, 7.9) : 1 - D.u(demo.t, TE, TE + 0.4); st.pl = D.u(demo.t, TE, TE + 0.7); st.zo = st.pl; } else { st.ck += dt; st.mv = D.clamp(st.mv + (nn.value > 40 ? 1 : -1) * dt / 0.4, 0, 1); st.pl = D.clamp(st.pl + (st.moy.length > 1 ? 1 : -1) * dt / 0.6, 0, 1); st.zo = Math.max(0, st.zo - dt / 0.6); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
