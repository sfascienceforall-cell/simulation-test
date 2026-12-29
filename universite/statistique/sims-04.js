/* Biostatistique BA1 · chapitre 4 : lois binomiale, de Poisson et normale */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, ST = SFA.st, Phi = ST.Phi, rng = ST.rng, gauss = ST.gauss, binom = ST.binom, pois = ST.pois;
function pct(x, d){ return F(x * 100, d === undefined ? 1 : d) + " %"; }
function bars(c, ax, vals, k0, col, hi, hcol, wd){
  wd = wd || 0.42; vals.forEach(function(v, i){ var k = k0 + i, xa = ax.X(k - wd), xb = ax.X(k + wd); c.ctx.fillStyle = (hi && hi(k)) ? hcol : col; c.ctx.fillRect(xa, ax.Y(v), Math.max(1, xb - xa), ax.Y(0) - ax.Y(v)); });
}

/* 1 : planche de Galton ------------------------------------------- */
SFA.sim({
  id: "us-c04-binomiale", ch: "c04", tag: "Loi binomiale",
  titre: "Binomiale B(n ; p) : la planche de Galton",
  resume: "Chaque bille fait n choix gauche / droite : le nombre de « droite » suit une binomiale. Lâche des billes et vois la loi se dessiner.",
  but: "Fais varier n et p, lâche des billes : les barres orange (observé) épousent peu à peu les barres bleues (loi théorique). Choisis k en touchant une barre : les barres rouges sont les valeurs X ≤ k.",
  aRetenir: "E(X) = np ; Var(X) = np(1 − p) ; P(X = k) = C(n,k)·pᵏ·(1 − p)ⁿ⁻ᵏ. La loi est symétrique si p = 0,5 et s'étire à droite si p est petit.",
  piege: "La binomiale suppose des épreuves indépendantes et un même p : tirer sans remise dans une petite population la fausse (loi hypergéométrique).",
  build: function(k, S){
    var c = ST.canvas(k, 440, 1.05, 540), counts = [], tot = 0, balls = [], acc = 0;
    function reset(){ counts = []; for (var i = 0; i <= 60; i++) counts.push(0); tot = 0; balls = []; acc = 0; }
    reset();
    var n = k.slider("n (nombre d'épreuves)", 1, 60, 1, 12, "", reset), p = k.slider("p (probabilité de succès)", 0.01, 0.99, 0.01, 0.35, "", reset), kk = k.slider("k", 0, 60, 1, 4, "");
    var speed = k.seg("Vitesse de chute", [[4, "lent"], [20, "normal"], [400, "éclair"]], 20);
    function drop(){
      var N = n.value, pv = p.value, path = [0], s = 0;
      for (var i = 0; i < N; i++){ if (Math.random() < pv) s++; path.push(s); }
      if (speed.value >= 400){ counts[s]++; tot++; } else if (balls.length < 120) balls.push({path: path, t: 0});
    }
    var ani = k.loop(function(dt){
      acc += dt * speed.value * (speed.value >= 400 ? 1 : 1); var m = Math.floor(acc); acc -= m; for (var i = 0; i < m; i++) drop();
      var N = n.value, rate = 9 + 0 * N; balls.forEach(function(b){ b.t += dt * rate; });
      balls = balls.filter(function(b){ if (b.t >= N + 0.6){ counts[b.path[N]]++; tot++; return false; } return true; });
      if (tot > 3000 && !balls.length) ani.pause();
      k.redraw(); });
    k.button("Lancer / pause", function(){ if (ani.running) ani.pause(); else ani.play(); }, true);
    k.button("Lâcher 1 bille", function(){ var sv = speed.value; if (sv >= 400){ drop(); } else drop(); }); k.button("+ 500 billes", function(){ var N = n.value, pv = p.value; for (var j = 0; j < 500; j++){ var s = 0; for (var i = 0; i < N; i++) if (Math.random() < pv) s++; counts[s]++; tot++; } }); k.button("Recommencer", reset);
    ani.play();
    var ro = k.readouts(["P(X = k)", "P(X ≤ k)", "P(X ≥ k)", "E(X) ; σ"]);
    var nt = k.note("", "");
    var lay = {};
    c.pointer(function(type, q){ if ((type === "down" || type === "drag") && lay.cx){ var v = Math.round((q.x - lay.cx) / lay.pitch + n.value / 2); if (q.y > lay.hy0 - 6) { kk.set(ST.clamp(v, 0, n.value)); k.redraw(); } } });
    k.draw(function(){
      c.clear();
      var N = n.value, q = p.value, K = Math.min(kk.value, N), ctx = c.ctx, W = c.W, H = c.H;
      var mx = 16, pitch = (W - 2 * mx) / (N + 1), cx = W / 2, peg = N <= 16, boardH = peg ? Math.min(N * 20, H * 0.36) : H * 0.26, dy = boardH / N, top = 22;
      lay.cx = cx; lay.pitch = pitch; lay.hy0 = top + boardH + 10;
      var bx = function(j){ return cx + (j - N / 2) * pitch; };
      /* planche */
      if (peg){ for (var r = 0; r < N; r++) for (var i = 0; i <= r; i++){ var px = cx + (i - r / 2) * pitch, py = top + r * dy; ctx.beginPath(); ctx.arc(px, py, 2.6, 0, 6.2832); ctx.fillStyle = S.draw.tint(P.ink, .35); ctx.fill(); } }
      else { ctx.save(); ctx.strokeStyle = S.draw.tint(P.ink, .12); ctx.beginPath(); ctx.moveTo(cx, top); ctx.lineTo(bx(0), top + boardH); ctx.moveTo(cx, top); ctx.lineTo(bx(N), top + boardH); ctx.stroke(); ctx.restore(); }
      balls.forEach(function(b){ var t = Math.min(b.t, N), j = Math.min(N - 1, Math.floor(t)), f = t - j, x1 = cx + (b.path[j] - j / 2) * pitch, x2 = cx + (b.path[j + 1] - (j + 1) / 2) * pitch;
        var e = f * f * (3 - 2 * f), x = N === 0 ? cx : x1 + (x2 - x1) * e, y = top + (j + f) * dy; if (b.t > N) y += (b.t - N) * 30;
        S.draw.dot(c, x, y, Math.max(3, Math.min(5.5, pitch * .3)), P.orange); });
      /* histogramme */
      var v = [], j, mxv = 0; for (j = 0; j <= N; j++){ v.push(binom(N, q, j)); mxv = Math.max(mxv, v[j], tot ? counts[j] / tot : 0); }
      var hb = H - 40, ht = lay.hy0 + 14, ymax = mxv * 1.12;
      var Y = function(val){ return hb - val / ymax * (hb - ht); };
      ctx.fillStyle = S.draw.tint(P.mat, .06); ctx.fillRect(mx, ht - 6, W - 2 * mx, hb - ht + 6);
      v.forEach(function(val, i){ var xa = bx(i) - pitch * .42, wd = pitch * .84; ctx.fillStyle = i <= K ? S.draw.tint(P.red, .5) : S.draw.tint(P.mat, .42); ctx.fillRect(xa, Y(val), Math.max(1, wd), hb - Y(val)); });
      if (tot) v.forEach(function(val, i){ var o = counts[i] / tot, xa = bx(i) - pitch * .2, wd = pitch * .4; ctx.fillStyle = S.draw.tint(P.orange, .92); ctx.fillRect(xa, Y(o), Math.max(1.5, wd), hb - Y(o)); });
      S.draw.line(c, mx, hb + .5, W - mx, hb + .5, P.axis, 1.25);
      var step = N > 40 ? 5 : N > 20 ? 2 : 1;
      for (j = 0; j <= N; j += step) S.draw.text(c, j, bx(j), hb + 13, {size: 11, color: j === K ? P.red : "#6b7685"});
      S.draw.text(c, "nombre de succès k", W - mx, H - 8, {size: 11.5, align: "right", color: "#3d4b5f"});
      S.draw.dot(c, bx(K), hb + .5, 6, P.red);
      S.draw.legend(c, [[S.draw.tint(P.mat, .6), "loi théorique"], [P.orange, "billes tombées (" + tot + ")"], [S.draw.tint(P.red, .6), "X ≤ k"]], W - 10, ht, {align: "right"});
      S.draw.label(c, "touche une barre pour choisir k", mx + 90, ht + 8, {color: P.mat, size: 10.5});
      var le = 0; for (j = 0; j <= K; j++) le += v[j];
      var eq = v[K];
      ro.set(0, F(eq, 4)); ro.set(1, F(le, 4)); ro.set(2, F(1 - le + eq, 4)); ro.set(3, F(N * q, 2) + " ; " + F(Math.sqrt(N * q * (1 - q)), 2));
      nt.set((kk.value > N ? "k ramené à n = " + N + " (X ne peut pas dépasser n). " : "") + (tot ? "Sur " + tot + " billes, " + pct(counts[K] / tot, 1) + " sont tombées en k = " + K + " (calcul : " + pct(eq, 1) + "). " : "") + "P(X ≤ k) est la somme des barres rouges.", kk.value > N ? "warn" : "ok");
    });
  }
});

/* 2 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c04-poisson", ch: "c04", tag: "Événements rares",
  titre: "Poisson : comptages rares et approximation de la binomiale",
  resume: "Nombre de colonies, de désintégrations, de mutations : Poisson(λ) contre binomiale(n ; λ/n).",
  but: "Fais varier λ (nombre moyen d'événements, aussi en glissant le repère sur l'axe) puis superpose la binomiale de même moyenne avec n croissant.",
  aRetenir: "P(X = k) = e^(−λ)·λᵏ/k! ; E(X) = Var(X) = λ. La binomiale B(n ; p) tend vers Poisson(np) quand n est grand et p petit.",
  piege: "Poisson impose variance = moyenne. Si la variance observée est bien plus grande que la moyenne (agrégats, contagion), le modèle de Poisson ne convient pas.",
  build: function(k, S){
    var c = ST.canvas(k, 300, .72, 400);
    var lam = k.slider("λ (événements attendus)", 0.2, 15, 0.1, 3, ""), tg = k.toggle("Superposer la binomiale B(n ; λ/n)", true), n = k.slider("n de la binomiale", 20, 500, 10, 40, "");
    var ro = k.readouts(["P(X = 0)", "P(X ≥ 1)", "Écart max Poisson–binomiale", "σ"]);
    var nt = k.note("", "");
    var lay = {};
    ST.drag(c, function(){ return lay.ax ? [{id: "l", x: lay.ax.X(lam.value), y: lay.ax.Y(0), r: 16}] : []; }, function(id, q){ lam.set(ST.clamp(Math.round(lay.ax.ix(q.x) * 10) / 10, 0.2, 15)); k.redraw(); });
    k.draw(function(){
      c.clear();
      var l = lam.value, N = n.value, kmax = Math.ceil(l + 4.5 * Math.sqrt(l) + 4), vp = [], vb = [], j, md = 0;
      for (j = 0; j <= kmax; j++){ vp.push(pois(l, j)); vb.push(binom(N, l / N, j)); md = Math.max(md, Math.abs(vp[j] - vb[j])); }
      var ymax = Math.max(Math.max.apply(null, vp), Math.max.apply(null, vb)) * 1.18;
      var ax = S.draw.axes(c, {x0: -1, x1: kmax + 1, y0: 0, y1: ymax, xl: "k", yl: "P(X = k)", stepX: kmax > 24 ? 4 : 2, t: 24}); lay.ax = ax;
      bars(c, ax, vp, 0, S.draw.tint(P.mat, .55));
      if (tg.value){ vb.forEach(function(v, i){ var xa = ax.X(i - 0.42), xb = ax.X(i + 0.42); c.ctx.strokeStyle = P.red; c.ctx.lineWidth = 2; c.ctx.strokeRect(xa, ax.Y(v), xb - xa, ax.Y(0) - ax.Y(v)); }); }
      S.draw.line(c, ax.X(l), ax.Y(0), ax.X(l), ax.T, S.draw.tint(P.ink, .5), 1.4, [4, 3]); S.draw.dot(c, ax.X(l), ax.Y(0), 7, P.ink);
      S.draw.legend(c, [[S.draw.tint(P.mat, .7), "Poisson(λ)"]].concat(tg.value ? [[P.red, "binomiale B(n ; λ/n)"]] : []), c.W - 10, 10, {align: "right"});
      ST.hint(c, "glisse λ", ax.X(l), ax.T + 10, P.ink);
      ro.set(0, F(Math.exp(-l), 4)); ro.set(1, F(1 - Math.exp(-l), 4)); ro.set(2, tg.value ? F(md, 4) : "—"); ro.set(3, F(Math.sqrt(l), 2));
      nt.set(tg.value ? (md < 0.005 ? "Les deux lois sont presque identiques (écart maximal " + F(md, 4) + ") : n grand et p petit." : "L'écart est visible : p = λ/n = " + F(l / N, 3) + " n'est pas assez petit. Augmente n.") : "E(X) = Var(X) = λ = " + F(l, 1) + ".", tg.value && md >= 0.005 ? "warn" : "ok");
    });
  }
});

/* 3 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c04-normale", ch: "c04", tag: "Loi normale",
  titre: "Loi normale : aires, scores z et règle 68–95–99,7",
  resume: "Une glycémie N(μ ; σ²) : glisse deux bornes, lis l'aire (proportion) et les scores z.",
  but: "Règle la moyenne μ et l'écart-type σ de la glycémie à jeun (mg/dL), puis glisse les deux bornes a et b à la souris : la zone colorée est la proportion d'individus entre a et b.",
  aRetenir: "z = (x − μ)/σ ramène à la loi N(0 ; 1). À peu près 68 % des valeurs sont à moins de 1σ de μ, 95 % à moins de 2σ (exactement 1,96σ), 99,7 % à moins de 3σ.",
  piege: "Pour une loi continue, P(X = a) = 0 : seules les aires entre deux bornes ont un sens. La règle 68–95–99,7 n'est valable que pour une distribution (approximativement) normale.",
  build: function(k, S){
    var c = ST.canvas(k, 320, .72, 400);
    var mu = k.slider("Moyenne μ", 70, 120, 1, 90, "mg/dL"), sg = k.slider("Écart-type σ", 4, 20, 1, 8, "mg/dL");
    var a = k.slider("Borne a", 40, 160, 1, 82, "mg/dL"), b = k.slider("Borne b", 40, 160, 1, 106, "mg/dL");
    k.button("μ ± 1σ", function(){ a.set(mu.value - sg.value); b.set(mu.value + sg.value); }, true); k.button("μ ± 2σ", function(){ a.set(mu.value - 2 * sg.value); b.set(mu.value + 2 * sg.value); }); k.button("μ ± 3σ", function(){ a.set(mu.value - 3 * sg.value); b.set(mu.value + 3 * sg.value); });
    var bd = k.toggle("Montrer μ ± 1σ, 2σ, 3σ", false);
    var ro = k.readouts(["z(a)", "z(b)", "Proportion entre a et b", "Hors de [a ; b]"]);
    var nt = k.note("", "");
    var lay = {};
    ST.drag(c, function(){ if (!lay.ax) return []; var ax = lay.ax, m = mu.value, s = sg.value, f = function(x){ return Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)); };
      return [{id: "a", x: ax.X(a.value), y: ax.Y(f(a.value)), r: 16}, {id: "b", x: ax.X(b.value), y: ax.Y(f(b.value)), r: 16}]; },
      function(id, q){ var v = ST.clamp(Math.round(lay.ax.ix(q.x)), 40, 160); (id === "a" ? a : b).set(v); k.redraw(); });
    k.draw(function(){
      c.clear();
      var m = mu.value, s = sg.value, lo = Math.min(a.value, b.value), hi = Math.max(a.value, b.value);
      function f(x){ return Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)); }
      var ax = S.draw.axes(c, {x0: 40, x1: 160, y0: 0, y1: 0.11, xl: "glycémie (mg/dL)", stepX: 10, stepY: 0.02, t: 22}); lay.ax = ax;
      S.draw.area(c, ax, f, lo, hi, P.mat, 0.32);
      if (bd.value){ [1, 2, 3].forEach(function(q){ [-1, 1].forEach(function(sgn){ S.draw.line(c, ax.X(m + sgn * q * s), ax.Y(0), ax.X(m + sgn * q * s), ax.Y(f(m + sgn * q * s)), P.amber, 1.5, [4, 3]); }); S.draw.label(c, q + "σ", ax.X(m + q * s), ax.Y(0) - 14, {color: P.amber, size: 11}); }); }
      S.draw.fn(c, ax, f, P.mat, 2.8);
      S.draw.line(c, ax.X(m), ax.Y(0), ax.X(m), ax.Y(f(m)), P.ink, 1.5, [4, 3]);
      var za = (lo - m) / s, zb = (hi - m) / s, area = Phi(zb) - Phi(za);
      [[lo, "a"], [hi, "b"]].forEach(function(q){ S.draw.line(c, ax.X(q[0]), ax.Y(0), ax.X(q[0]), ax.Y(f(q[0])), P.ink, 2); S.draw.dot(c, ax.X(q[0]), ax.Y(f(q[0])), 7, P.ink); S.draw.label(c, q[1] + " = " + q[0], ax.X(q[0]), ax.Y(f(q[0])) - 16, {color: P.ink, size: 11.5}); });
      S.draw.label(c, pct(area, 1), ax.X((lo + hi) / 2), Math.min(ax.Y(f(m)) + 60, ax.Y(0) - 40), {color: P.mat, size: 14});
      S.draw.label(c, "μ = " + m, ax.X(m), ax.Y(f(m)) - 14, {color: P.ink, size: 11});
      ST.hint(c, "glisse a et b", c.W - 70, 12, P.mat);
      ro.set(0, F(za, 2)); ro.set(1, F(zb, 2)); ro.set(2, pct(area, 2)); ro.set(3, pct(1 - area, 2));
      nt.set(Math.abs(za + 1.96) < 0.03 && Math.abs(zb - 1.96) < 0.03 ? "Bornes à ±1,96σ : 95 % des valeurs sont à l'intérieur." : "Aire sous la courbe entre a et b = proportion de la population. Calcul : Φ(" + F(zb, 2) + ") − Φ(" + F(za, 2) + ").", "ok");
    });
  }
});

/* 4 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c04-approx-normale", ch: "c04", tag: "Approximation",
  titre: "Approcher la binomiale par une normale : avec ou sans correction de continuité",
  resume: "Compare P(X ≤ k) exacte, approchée par la normale, avec et sans correction de continuité.",
  but: "Choisis n, p et k (touche une barre pour fixer k). Vérifie quand la courbe normale épouse les barres et quelle valeur (k ou k + 0,5) donne la meilleure approximation.",
  aRetenir: "B(n ; p) ≈ N(np ; np(1 − p)) si np et n(1 − p) sont suffisamment grands (règle usuelle ≥ 5, parfois ≥ 10). Correction de continuité : P(X ≤ k) ≈ Φ((k + 0,5 − np)/σ).",
  piege: "Sans correction, on perd une demi-barre : l'erreur est surtout visible pour n petit. Si p est proche de 0 ou 1, la normale est inadaptée : utilise la loi exacte ou Poisson.",
  build: function(k, S){
    var c = ST.canvas(k, 320, .72, 400);
    var n = k.slider("n", 5, 200, 1, 40, ""), p = k.slider("p", 0.02, 0.98, 0.01, 0.3, ""), kk = k.slider("k", 0, 200, 1, 10, "");
    var ro = k.readouts(["Exacte P(X ≤ k)", "Normale sans correction", "Normale avec correction", "Erreur avec correction"]);
    var nt = k.note("", "");
    var lay = {};
    c.pointer(function(type, q){ if ((type === "down" || type === "drag") && lay.ax){ kk.set(ST.clamp(Math.round(lay.ax.ix(q.x)), 0, n.value)); k.redraw(); } });
    k.draw(function(){
      c.clear();
      var N = n.value, q = p.value, K = Math.min(kk.value, N), m = N * q, s = Math.sqrt(N * q * (1 - q)), v = [], j, ex = 0;
      for (j = 0; j <= N; j++){ v.push(binom(N, q, j)); if (j <= K) ex += v[j]; }
      var x0 = Math.max(-1, m - 4.2 * s), x1 = Math.min(N + 1, m + 4.2 * s);
      var dens = function(x){ return Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)); };
      var ymax = Math.max(Math.max.apply(null, v), dens(m)) * 1.2;
      var ax = S.draw.axes(c, {x0: x0, x1: x1, y0: 0, y1: ymax, xl: "k", yl: "P(X = k)", stepX: Math.max(1, Math.round((x1 - x0) / 10)), t: 24}); lay.ax = ax;
      bars(c, ax, v, 0, S.draw.tint(P.mat, .42), function(t){ return t <= K; }, S.draw.tint(P.red, .55));
      S.draw.fn(c, ax, dens, P.green, 2.8);
      S.draw.line(c, ax.X(K + 0.5), ax.Y(0), ax.X(K + 0.5), ax.T, P.ink, 1.6, [5, 4]);
      S.draw.label(c, "k + 0,5", ax.X(K + 0.5), ax.T - 2, {color: P.ink, size: 11, base: "bottom"});
      S.draw.legend(c, [[S.draw.tint(P.mat, .7), "binomiale (X ≤ k en rouge)"], [P.green, "normale N(np ; np(1−p))"]], ax.L + 8, ax.T + 4);
      var a1 = Phi((K - m) / s), a2 = Phi((K + 0.5 - m) / s);
      ro.set(0, F(ex, 4)); ro.set(1, F(a1, 4)); ro.set(2, F(a2, 4)); ro.set(3, F(a2 - ex, 4));
      var okk = m >= 5 && N * (1 - q) >= 5;
      nt.set(okk ? "np = " + F(m, 1) + " et n(1 − p) = " + F(N * (1 - q), 1) + " : conditions usuelles remplies. La correction (k + 0,5) rapproche presque toujours de la valeur exacte." : "np = " + F(m, 1) + " ou n(1 − p) = " + F(N * (1 - q), 1) + " est inférieur à 5 : la loi est asymétrique, l'approximation normale est médiocre.", okk ? "ok" : "warn");
    });
  }
});

/* 5 ---------------------------------------------------------------- */
/* aides de dessin des simulations refaites en vague 7 (29/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode studio) ; propres à ce fichier */
var LX = (function(){
  var X = {}, FNT = "Mulish, system-ui, sans-serif";
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e"; X.OTX = "#a85a00";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + FNT; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  X.u = function(t, a, b){ return X.clamp((t - a) / (b - a), 0, 1); };
  X.inBox = function(R, p, m){ m = m || 0; return !!R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  /* cadre logique de hauteur VH : largeur bornée à [335 ; 600]. Sous 335 px on réduit l'ensemble, au-delà de 600 px on centre.
     begin() renvoie la largeur logique, end() referme, pt(p) convertit la position du pointeur */
  X.view = function(c, VH){
    var v = {sc:1, ox:0, W:335, H:VH};
    function dims(w){ v.sc = Math.min(1, w / 335); v.W = Math.min(600, w / v.sc); v.ox = (w / v.sc - v.W) / 2; return Math.round(VH * v.sc); }
    Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return dims(w) / w; }}); c.resize();
    v.begin = function(){ var ctx = c.ctx; dims(c.W); c.clear(); X.bg(ctx, c.W, c.H, 24); ctx.save(); ctx.scale(v.sc, v.sc); ctx.translate(v.ox, 0); return v.W; };
    v.end = function(){ c.ctx.restore(); };
    v.pt = function(p){ return {x:p.x / v.sc - v.ox, y:p.y / v.sc}; };
    return v; };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m) return [+m[1], +m[2], +m[3]]; var n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.rgba = function(h, a){ var q = hex(h); return "rgba(" + q[0] + "," + q[1] + "," + q[2] + "," + a + ")"; };
  X.shade = function(h, f){ return "rgb(" + hex(h).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  /* mode studio : dk dit si la palette de nuit est active ; raw dessine sans traduction des couleurs ; nt = couleur traduite, à employer dans raw */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.nt = function(ctx, col){ return X.dk(ctx) ? SFA.night(col, "f") : col; };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)"};
  X.bg = function(ctx, W, H, s){ var i, dk = X.dk(ctx); if (dk) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H); }
    X.raw(ctx, function(){ ctx.strokeStyle = dk ? X.N.grid : "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = s; i < W; i += s){ ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, i + 0.5); ctx.lineTo(W, i + 0.5); } ctx.stroke(); }); };
  X.card = function(ctx, x, y, w, h, r){ var dk = X.dk(ctx); r = r || 12;
    X.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.12)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } X.rr(ctx, x, y, w, h, r); ctx.fillStyle = dk ? X.N.card : "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? X.N.edge : "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.halo = function(ctx){ return X.dk(ctx) ? X.N.card : "rgba(255,255,255,.95)"; };
  X.line = function(ctx, P, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  X.disc = function(ctx, x, y, r, col){ if (r <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* point d'une courbe, poignée à glisser : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ X.raw(ctx, function(){ X.disc(ctx, x, y, r || 6.5, "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* textes : indices « p_{12} », exposants « 10^{4} », écrits avec les vrais chiffres de la police, abaissés ou surélevés */
  var KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : [m[2], 2]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) X.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo === true ? X.halo(ctx) : o.halo; pass(1); }); ctx.fillStyle = o.c || X.INK; pass(0); ctx.restore(); return tw; };
  /* la plus longue version qui tient dans la largeur mx (de la plus longue à la plus courte) */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte ajusté : version la plus longue possible, puis corps réduit jusqu'à 12,2 */
  X.fit = function(ctx, L, x, y, mx, o){ o = o || {}; var s = o.s || 13, t = X.pick(ctx, L, s, o.w || 700, mx), q = {}, k; for (k in o) q[k] = o[k]; while (s > 12.2 && X.tw(ctx, t, s, o.w || 700) > mx) s -= 0.2; q.s = s; return X.T(ctx, t, x, y, q); };
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += X.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, w){ var tw = X.segW(ctx, P, s, w), x0 = a === "right" ? x - tw : a === "center" ? x - tw / 2 : x; P.forEach(function(p){ x0 += X.T(ctx, p[0], x0, y, {s:s, w:w || 800, a:"left", c:p[1]}); }); return tw; };
  /* pastille : fond clair cerclé (ou bg plein) */
  X.tagW = function(ctx, t, s){ return X.tw(ctx, t, s || 12.5, 800) + 16; };
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12.5, w = X.tagW(ctx, t, s), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, col = o.c || X.INK;
    X.raw(ctx, function(){ X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || (X.dk(ctx) ? X.N.tag : "rgba(255,255,255,.95)"); ctx.fill(); }); if (!o.bg){ ctx.strokeStyle = col; ctx.lineWidth = 1.2; X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke(); }
    if (o.bg) X.raw(ctx, function(){ X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:"#ffffff", a:"left"}); }); else X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:col, a:"left"}); return w; };
  /* bandeau du haut : grande valeur (segments [texte, couleur]), phrase, pastille à droite (chip.t : un texte, ou plusieurs du plus long au plus court) ; al estompe la valeur et la phrase, pas la pastille : si la place manque, c'est alors l'ancienne valeur qui s'efface */
  X.head = function(ctx, W, big, small, chip, al, sc){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left", c:sc}); ctx.restore(); };
  /* formule en ligne. Morceaux : "texte" ou ["texte", couleur] ; {f:[haut, bas]} fraction avec barre ; {p:[morceaux], e:"12"} parenthèses et exposant ; {q:[morceaux]} racine carrée ; {l:"n → ∞"} limite. y = axe des barres de fraction */
  function eqGo(ctx, L, x, y, s, col, on){ var x0 = x; (Array.isArray(L) ? L : [L]).forEach(function(q){
      if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; if (on) X.T(ctx, t, x, y, {s:s, w:800, c:c, a:"left"}); x += X.tw(ctx, t, s, 800); return; }
      var cc = q.c || col, w, a, b, g, i0;
      if (q.f){ a = eqGo(ctx, q.f[0], 0, 0, s, cc, 0); b = eqGo(ctx, q.f[1], 0, 0, s, cc, 0); w = Math.max(a, b) + 5; g = s * 0.64;
        if (on){ eqGo(ctx, q.f[0], x + 1 + (w - a) / 2, y - g - 0.5, s, cc, 1); eqGo(ctx, q.f[1], x + 1 + (w - b) / 2, y + g + 1.5, s, cc, 1); X.line(ctx, [[x + 2, y], [x + w, y]], cc, Math.max(1.3, s * 0.1)); } x += w + 2; return; }
      if (q.l){ a = X.tw(ctx, "lim", s, 800); g = Math.max(12.2, s * 0.72); b = X.tw(ctx, q.l, g, 700); w = Math.max(a, b); if (on){ X.T(ctx, "lim", x + w / 2, y, {s:s, w:800, c:cc}); X.T(ctx, q.l, x + w / 2, y + s * 0.98, {s:g, w:700, c:cc}); } x += w + 5; return; }   /* limite : « lim », et dessous « n → ∞ » */
      var tall = q.tall || (q.p || q.q).some(function(z){ return z && z.f; }), h = s * (tall ? 1.28 : 0.66);
      if (q.p){ a = eqGo(ctx, q.p, 0, 0, s, cc, 0); i0 = s * 0.42;
        if (on){ ctx.save(); ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1.4, s * 0.12); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + i0, y - h); ctx.quadraticCurveTo(x - i0 * 0.1, y, x + i0, y + h); ctx.moveTo(x + i0 + a + 3, y - h); ctx.quadraticCurveTo(x + i0 * 2.1 + a + 3, y, x + i0 + a + 3, y + h); ctx.stroke(); ctx.restore(); eqGo(ctx, q.p, x + i0 + 1.5, y, s, cc, 1); }
        x += a + i0 * 2 + 4; if (q.e){ if (on) X.T(ctx, q.e, x, y - h + s * 0.32, {s:s * 0.82, w:800, c:q.ec || cc, a:"left"}); x += X.tw(ctx, q.e, s * 0.82, 800) + 2; } return; }
      a = eqGo(ctx, q.q, 0, 0, s, cc, 0); i0 = s * 0.62; h *= 1.14; x += 2; if (on){ X.line(ctx, [[x + 1, y + h * 0.1], [x + i0 * 0.35, y], [x + i0 * 0.66, y + h * 0.92], [x + i0, y - h], [x + i0 + a + 3, y - h]], cc, Math.max(1.3, s * 0.1)); eqGo(ctx, q.q, x + i0 + 2, y, s, cc, 1); } x += i0 + a + 7; }); return x - x0; }
  X.eqW = function(ctx, L, s){ return eqGo(ctx, L, 0, 0, s, X.INK, 0); };
  /* o = {s, c, a, mx} : corps réduit pour tenir dans mx */
  X.eq = function(ctx, L, x, y, o){ var s = o.s; while (s > 12.2 && o.mx && X.eqW(ctx, L, s) > o.mx) s -= 0.2; var w = X.eqW(ctx, L, s); eqGo(ctx, L, o.a === "right" ? x - w : o.a === "center" ? x - w / 2 : x, y, s, o.c || X.INK, 1); return w; };
  /* graphe : quadrillage léger, axes, graduations [[valeur, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var L = o.L, R = o.R, T = o.T, B = o.B, dk = X.dk(ctx), a = {L:L, R:R, T:T, B:B}, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    X.raw(ctx, function(){ o.xt.forEach(function(t){ X.line(ctx, [[a.X(t[0]), T], [a.X(t[0]), B]], g, 1); }); o.yt.forEach(function(t){ X.line(ctx, [[L, a.Y(t[0])], [R, a.Y(t[0])]], g, 1); }); });
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:12.2, w:600, c:X.MUT, a:"right"}); });
    X.raw(ctx, function(){ X.line(ctx, [[L, T - 4], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); return a; };
  /* nombres : d décimales, milliers séparés par une espace fine */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d).split("."), n = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 && +s.join(".") !== 0 ? "−" : "") + n + (s[1] ? "," + s[1] : ""); };
  X.pc = function(v, d){ return X.fx(v * 100, d == null ? 1 : d) + "\u00a0%"; };
  /* pas « rond » (1, 2 ou 5 fois une puissance de dix) */
  X.nice = function(z){ var d = Math.pow(10, Math.floor(Math.log10(z) + 1e-9)), m = z / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, start){ var d = {on:true, t:0, stop:function(){ d.on = false; }}; k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; start(); }); return d; };
  return X;
})();
/* aides propres à la statistique : personnes, flèches, titres de démo, accolades, poignées */
(function(X){
  X.VI = "#6236c4";
  /* silhouette sobre : tête et épaules ; (x, y) = centre de la tête, r = rayon de la tête ; hauteur totale 3,5 r, largeur 3,5 r */
  X.perso = function(ctx, x, y, r, col, o){ o = o || {}; var cn = X.nt(ctx, col), cd = X.dk(ctx) ? X.N.card : "#ffffff"; X.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.beginPath(); ctx.moveTo(x - r * 1.75, y + r * 2.5); ctx.bezierCurveTo(x - r * 1.75, y + r * 0.95, x - r * 0.9, y + r * 0.9, x, y + r * 0.9); ctx.bezierCurveTo(x + r * 0.9, y + r * 0.9, x + r * 1.75, y + r * 0.95, x + r * 1.75, y + r * 2.5); ctx.closePath();
      if (!o.nu){ ctx.lineJoin = "round"; ctx.strokeStyle = o.bord || cd; ctx.lineWidth = Math.min(2.4, r * 0.34); ctx.stroke(); } ctx.fillStyle = X.lin(ctx, 0, y + r * 0.9, 0, y + r * 2.5, [[0, X.shade(cn, 0.12)], [1, X.shade(cn, -0.14)]]); ctx.fill();
      if (!o.nu) X.disc(ctx, x, y, r + Math.min(1.2, r * 0.17), o.bord || cd); X.disc(ctx, x, y, r, X.shade(cn, 0.2)); if (r > 5) X.disc(ctx, x - r * 0.3, y - r * 0.32, r * 0.34, "rgba(255,255,255,.22)"); ctx.restore(); }); };
  X.TONS = ["#5b6f8c", "#7186a3", "#4c6180", "#8497b0"];
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, h){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); h = Math.min(h || 9, L); if (L < 0.5) return; X.line(ctx, [[x0, y0], [x1 - Math.cos(a) * h * 0.8, y1 - Math.sin(a) * h * 0.8]], col, w || 2.4); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  /* barre d'erreur horizontale, avec embouts ; hors du cadre [L ; R], une flèche remplace l'embout */
  X.barre = function(ctx, x0, x1, y, L, R, col, w, e){ var a = Math.max(L, x0), b = Math.min(R, x1); e = e || 7; X.line(ctx, [[a, y], [b, y]], col, w || 5); if (x0 >= L) X.line(ctx, [[a, y - e], [a, y + e]], col, 3); else X.arrow(ctx, a + 14, y, a - 6, y, col, w || 5, 13); if (x1 <= R) X.line(ctx, [[b, y - e], [b, y + e]], col, 3); else X.arrow(ctx, b - 14, y, b + 6, y, col, w || 5, 13); };
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
  /* silhouette rapide (image gardée en mémoire), pour les foules : mêmes proportions que X.perso */
  var SP = {}, SN = 0; X.pion = function(ctx, x, y, r, col, al){ var dk = X.dk(ctx), q = Math.max(1.5, Math.round(r * 4) / 4), key = col + (dk ? "n" : "j") + q, s = SP[key], z = 4;
    if (!s){ if (++SN > 300){ SP = {}; SN = 1; } s = SP[key] = document.createElement("canvas"); s.width = s.height = Math.ceil(q * 4 + 4) * z; var g = s.getContext("2d"); g.scale(z, z); X.perso(g, q * 2 + 2, q * 1.3 + 2, q, X.nt(ctx, col), {bord: dk ? X.N.card : "#ffffff"}); }
    var k = r / q, w = s.width / z * k; ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.drawImage(s, x - (q * 2 + 2) * k, y - (q * 1.3 + 2) * k, w, w); ctx.restore(); };
  X.losange = function(ctx, x, y, a, b, col){ ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x, y - b); ctx.lineTo(x + a, y); ctx.lineTo(x, y + b); ctx.lineTo(x - a, y); ctx.closePath(); ctx.fill(); };
  /* fond de zone, transparent, le même de jour et de nuit */
  X.zone = function(ctx, x, y, w, h, col, a, r){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, r || 0); ctx.fillStyle = X.rgba(X.nt(ctx, col), a); ctx.fill(); }); };
  X.trait = function(ctx, x0, y0, x1, y1){ X.raw(ctx, function(){ X.line(ctx, [[x0, y0], [x1, y1]], X.dk(ctx) ? "#8a97aa" : "#5f6b7a", 1.5); }); };
  /* p-valeur arrondie à deux chiffres significatifs au moins (trois décimales), jamais « 0,000 » ni « 1,000 » */
  X.pv = function(p){ return p < 0.0001 ? " < 0,0001" : p >= 0.9995 ? (p > 0.99995 ? " = 1" : " > 0,999") : " ≈ " + X.fx(p, p < 0.001 ? 4 : p < 0.1 ? 3 : 2); };
})(LX);

(function(){
var D = LX;
/* refonte vague 7 (29/12/2026) : 24 patients empilés sur leur dosage, et leurs 24 tubes rangés puis écartés comme le voudrait une loi normale (droite de Henry) ; le logarithme fait glisser les graduations, les niveaux se redressent */
var GR = 1859, M0 = Math.log(8), NB = 16;   /* graine de la démo, choisie parce que ses logarithmes s'alignent presque parfaitement (mieux que 99,8 % des tirages de 24) : la note le dit ; moyenne 9,9 et médiane 7,7 mg/L */
SFA.sim({
  id: "us-c04-log-qq", ch: "c04", tag: "Normalité",
  titre: "Reconnaître l'asymétrie : histogramme, droite de Henry, logarithme",
  resume: "24 dosages à queue droite : rangés comme une loi normale, leurs niveaux dessinent une courbe ; en logarithme, ils s'alignent.",
  but: "Chaque patient a un tube : la hauteur du liquide est son dosage. Rangés du plus faible au plus fort, puis écartés comme le voudrait une loi normale, les niveaux devraient suivre la droite de Henry. Passe en logarithme (bouton mg/L ou ln dans la scène) et tire un niveau à la souris ou au doigt pour créer une valeur extrême.",
  aRetenir: "Dans un diagramme quantile–quantile (droite de Henry), des points alignés sont compatibles avec une loi normale ; une courbure en « banane » indique une asymétrie. Le logarithme corrige une asymétrie à droite quand les valeurs sont positives.",
  piege: "Ces données sont simulées pour être log-normales : en pratique, aucun jeu de données n'est parfaitement normal ; on juge l'écart à l'œil, avec la taille de l'échantillon en tête. Pour des valeurs nulles, le logarithme n'est pas défini.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 25.6;
    var sg = k.slider("Dispersion de ln(x) : σ", 0.1, 1, 0.05, 0.7, "", function(){ stop(); st.ov = {}; });
    var nb = k.seg("Nombre de patients", [[24, "24 (tubes)"], [240, "240 (points)"]], 24, function(){ stop(); tire(st.seed); });
    var lg = k.toggle("Passer au logarithme", false, function(){ stop(); });
    k.button("Nouveaux patients", function(){ stop(); tire(Math.floor(Math.random() * 4294967296)); }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["Moyenne", "Médiane", "Asymétrie (g₁)", "Moyenne − 2s"]), nt = D.note(k);
    var st = {seed: GR, z: [], ov: {}, a: [], rg: [], u: 0, q1: 1, q2: 1, dr: 1, mm: 1, cl: 1, hi: 40, lw: 1.9, T: 0, wake: 7, drag: -1}, ZT = {};
    function tire(seed){ var r = ST.rng(seed), n = nb.value, i; st.seed = seed; st.z = []; st.ov = {}; for (i = 0; i < n; i++){ st.z.push(ST.gauss(r)); st.a[i] = 1; } st.rg = rangs(); st.hi = cible(); st.lw = largeur(); }
    function x(i){ return st.ov[i] != null ? st.ov[i] : Math.exp(M0 + sg.value * st.z[i]); }
    function rangs(){ var n = st.z.length, o = [], i, r = []; for (i = 0; i < n; i++) o.push(i); o.sort(function(a, b){ return x(a) - x(b) || a - b; }); o.forEach(function(j, q){ r[j] = q; }); return r; }
    function zt(n){ if (!ZT[n]){ ZT[n] = []; for (var i = 0; i < n; i++) ZT[n].push(ST.invPhi((i + 0.5) / n)); } return ZT[n]; }
    /* haut de l'axe en mg/L, et demi-largeur de l'axe en ln, selon les données */
    function cible(){ var m = 0; st.z.forEach(function(z, i){ m = Math.max(m, x(i)); }); return [12, 20, 40, 60, 80, 120, 160, 200, 300, 400].filter(function(v){ return m <= v * 0.97; })[0] || 600; }
    function largeur(){ var m = 0; st.z.forEach(function(z, i){ m = Math.max(m, Math.abs(Math.log(x(i)) - M0)); }); return Math.max(1, 1.2 * m); }
    function stop(){ if (demo.on){ for (var i = 0; i < st.z.length; i++) st.a[i] = 1; st.rg = rangs(); } demo.stop(); st.q1 = st.q2 = st.dr = st.mm = st.cl = 1; }
    function start(){ sg.set(0.7); nb.set(24); lg.set(false); tire(GR); st.hi = 40; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var i, e = function(a, b){ return D.ease(D.u(t, a, b)); }; for (i = 0; i < 24; i++) st.a[i] = D.u(t, 0.05 + i * 0.105, 0.5 + i * 0.105);
      st.mm = D.u(t, 3, 3.4); st.cl = D.u(t, 9.2, 10); st.q1 = e(5.8, 7.2); st.q2 = e(7.9, 9.1); st.dr = e(9.2, 10); st.u = e(14.8, 17.4); lg.set(t > 14.8); }
    var q0 = null; function cal(){ sg.set(0.7); nb.set(24); tire(GR); q0 = stats(0); q0.l = stats(1); }
    function stats(ln){ var d = [], i, n = st.z.length, m, s2 = 0, s3 = 0; for (i = 0; i < n; i++) d.push(ln ? Math.log(x(i)) : x(i)); m = ST.mean(d); d.forEach(function(v){ s2 += (v - m) * (v - m); s3 += Math.pow(v - m, 3); }); var o = ST.asc(d); return {m: m, md: ST.med(o), s: Math.sqrt(s2 / (n - 1)), g: s3 / n / Math.pow(s2 / n, 1.5)}; }
    function titre(t){ return D.titre(t, [[0, "24 dosages : une loi normale ?", ["un patient, un tube : la hauteur du liquide est son dosage", "un patient, un tube, un dosage"]],
        [3, [["Moyenne " + D.fx(q0.m, 1), D.RED], [" > ", D.INK], ["médiane " + D.fx(q0.md, 1), D.GREEN]], ["quelques dosages très hauts tirent la moyenne vers eux", "quelques dosages très hauts la tirent"]],
        [5.6, "On range les tubes", ["du dosage le plus faible au plus fort"]],
        [7.8, "Chacun à sa place « normale »", ["serrés au milieu, écartés aux deux bouts", "serrés au milieu, écartés aux bouts"]],
        [10.2, [["Courbés : pas une loi normale", D.RED]], ["au-dessus de la droite de Henry aux deux bouts, dessous au milieu", "ils s'écartent de la droite"]],
        [14.4, "On passe à ln(x)", ["les graduations glissent, les tubes restent les mêmes", "les graduations glissent"]],
        [17.8, [["Les niveaux s'alignent", D.GREEN]], ["ln(x) suit à peu près une loi normale : loi log-normale", "ln(x) : à peu près normal"]],
        [21.8, "Queue à droite ? Essaie ln(x)", ["moyenne et médiane de ln(x) se rejoignent : " + D.fx(q0.l.m, 2) + " et " + D.fx(q0.l.md, 2), "ln(x) : moyenne " + D.fx(q0.l.m, 2) + ", médiane " + D.fx(q0.l.md, 2)]]]); }
    /* ---- gestes : bouton d'échelle, niveau d'un tube ---- */
    function proche(p){ if (!G.tb || p.y < G.B2[1] || p.y > G.B2[3]) return -1; var b = -1, bd = 13; G.tb.forEach(function(q, i){ var d = st.z.length > 24 ? Math.hypot(q[0] - p.x, q[1] - p.y) : Math.abs(q[0] - p.x); if (d < bd){ bd = d; b = i; } }); return b; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = D.inBox(G.pill, p, 6), j = g ? -1 : proche(p);
      if (type === "move"){ c.cv.style.cursor = g ? "pointer" : j >= 0 ? "ns-resize" : "default"; return; }
      if (type === "down"){ if (g){ stop(); lg.set(p.x > (G.pill[0] + G.pill[2]) / 2); } else if (j >= 0){ stop(); st.drag = j; } }
      if (type === "drag" && st.drag >= 0){ var v = D.clamp((G.B2[3] - 43 - p.y) / G.hp, 0.004, 0.985); v = st.u > 0.5 ? Math.exp(M0 + (2 * v - 1) * st.lw) : v * st.hi; st.ov[st.drag] = Math.max(0.1, Math.round(v * 10) / 10); }
      if (type === "up") st.drag = -1; k.redraw(); });
    /* ---- dessin ---- */
    function pos(v){ var a = v / st.hi, b = (Math.log(v) - M0 + st.lw) / (2 * st.lw); return a + (b - a) * st.u; }
    function grad(mob){ var pas = st.hi <= 13 ? 2 : st.hi <= 20 ? 5 : st.hi <= 41 ? 10 : st.hi <= 81 ? 20 : st.hi <= 161 ? 40 : st.hi <= 301 ? 100 : 200, L = [], i, u = st.u, a = M0 - st.lw, b = M0 + st.lw, vu = {};
      for (i = 0; i <= st.hi + 0.01; i += pas) vu[i] = [1 - D.u(u, i ? 0.8 : 0, i ? 1 : 0.15), 0]; [0.2, 0.5, 1, 2, 5, 10, 20, 50, 100, 200].forEach(function(v){ var l = Math.log(v); if (l < a + 0.05 || l > b - 0.02 || mob && st.lw > 2.6 && (v === 0.5 || v === 5 || v === 50)) return; vu[v] = vu[v] || [0, 0]; vu[v][1] = D.u(u, 0.55, 0.95); });
      Object.keys(vu).forEach(function(v){ var al = Math.max(vu[v][0], vu[v][1]); if (vu[v].length && u > 0 && u < 1 && [10, 20, 50, 100, 200].indexOf(+v) >= 0 && vu[v][0] + vu[v][1] > 0 && +v % pas === 0 && Math.log(+v) < b - 0.02) al = 1; v = +v; if (al > 0) L.push([v, v > 0 ? pos(v) : u > 0 ? -1 : 0, al]); }); return L.filter(function(q){ return q[1] >= -0.001 && q[1] <= 1.001; }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, n = st.z.length, i, j, h, ln = st.u > 0.5, s = stats(ln), pat = n === 24;
      var P = [], vu = 0; for (i = 0; i < n; i++){ P.push(pos(x(i))); if (st.a[i] >= 1) vu++; } var mp = ST.mean(P), sp = ST.sd(P), md = ST.med(ST.asc(P)), fg = "g_{1} ≈ " + D.fx(s.g, 2);
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else D.head(ctx, W, [["Asymétrie " + fg, Math.abs(s.g) > 0.7 ? D.RED : D.GREEN]], [(ln ? "ln(x) : " : "") + "moyenne " + D.fx(s.m, ln ? 2 : 1) + ", médiane " + D.fx(s.md, ln ? 2 : 1) + (ln ? "" : " mg/L") + (Math.abs(s.g) > 0.7 ? " ; niveaux écartés de la droite" : " ; niveaux presque alignés"), "moyenne " + D.fx(s.m, ln ? 2 : 1) + ", médiane " + D.fx(s.md, ln ? 2 : 1) + (ln ? " (ln x)" : " mg/L")]);
      /* ---- les patients, empilés sur leur dosage ---- */
      var y0 = 90, hA = 240, L = mob ? 30 : 36, R = W - 30, base = y0 + hA - 50, haut = y0 + 72, wb = (R - L) / NB, X = function(p){ return L + p * (R - L); }; D.card(ctx, 10, y0, W - 20, hA);
      /* bouton d'échelle */
      var wp = 104, xp = W - 22 - wp, yp = y0 + 9; G.pill = [xp, yp, xp + wp, yp + 24];
      D.raw(ctx, function(){ D.rr(ctx, xp, yp, wp, 24, 12); ctx.fillStyle = dk ? "#22324c" : "#e6ecf4"; ctx.fill(); D.rr(ctx, xp + 2 + (wp / 2 - 1) * D.ease(st.u), yp + 2, wp / 2 - 3, 20, 10); ctx.fillStyle = dk ? "#2f6fbe" : D.BLUE; ctx.fill(); ["mg/L", "ln"].forEach(function(q, z){ var cv = D.ease(st.u); D.T(ctx, q, xp + wp * (z ? 0.75 : 0.25), yp + 12.5, {s: 13, w: 800, c: D.mix(dk ? "#b9c8de" : "#41526b", "#ffffff", 2 * (z ? cv : 1 - cv) - 0.6)}); }); });
      D.fit(ctx, [n + " patients, empilés sur leur dosage", n + " patients, par dosage", n + " patients"], 22, y0 + 21, W - 56 - wp, {s: 13.5, w: 800, a: "left"});
      var GT = grad(mob); GT.forEach(function(q){ ctx.save(); ctx.globalAlpha = q[2]; D.line(ctx, [[X(q[1]), base], [X(q[1]), base + 5]], D.MUT, 1.3); if (st.u < 0.5 || X(q[1]) < W - 64) D.T(ctx, D.nz(q[0], 1), X(q[1]), base + 16, {s: 12.5, w: 600, c: D.MUT}); ctx.restore(); });
      /* sous l'axe : l'unité, puis les valeurs de ln(x), pour lire « 2,07 » juste après le 2 */
      if (st.u < 0.5){ ctx.save(); ctx.globalAlpha = 1 - 2 * st.u; D.T(ctx, "dosage (mg/L)", (L + R) / 2, base + 35, {s: 12.8, w: 700, c: D.MUT}); ctx.restore(); }
      else { ctx.save(); ctx.globalAlpha = 2 * st.u - 1; var pl = st.lw < 1.25 ? 0.5 : 1, wn = D.T(ctx, "ln(x)", W - 20, base + 35, {s: 13.5, w: 800, c: D.VI, a: "right"}), v0 = Math.ceil((M0 - st.lw) / pl) * pl, xl; D.T(ctx, "mg/L", W - 20, base + 16, {s: 12.5, w: 700, c: D.MUT, a: "right"}); for (; v0 <= M0 + st.lw; v0 += pl){ xl = X((v0 - M0 + st.lw) / (2 * st.lw)); if (xl > 24 && xl < W - 34 - wn) D.T(ctx, v0 < 0 ? "−" + D.nz(-v0, 1) : D.nz(v0, 1), xl, base + 35, {s: 13.5, w: 800, c: D.VI}); } ctx.restore(); }
      /* piles dans les deux échelles : 16 classes égales, sur x ou sur ln(x) */
      function piles(f){ var h = [], q = [], z, m = 1; for (z = 0; z < NB; z++) h.push(0); for (z = 0; z < n; z++){ if (st.a[z] <= 0){ q.push(null); continue; } var b = D.clamp(Math.floor(f(x(z)) * NB), 0, NB - 1); q.push([b, h[b]]); m = Math.max(m, ++h[b]); } return {q: q, m: m}; }
      var A = piles(function(v){ return v / st.hi; }), B = piles(function(v){ return (Math.log(v) - M0 + st.lw) / (2 * st.lw); }), mx = Math.max(pat ? 5 : 1, D.lerp(A.m, B.m, st.u), st.cl > 0 ? n / NB / sp * 0.4 : 1), hb = Math.min(pat ? wb : 12, (base - haut) / mx), tri = rangs();
      var ord = []; for (i = 0; i < n; i++) if (st.a[i] > 0) ord.push(i);
      if (!pat) D.raw(ctx, function(){ ctx.fillStyle = D.shade(D.nt(ctx, D.BLUE), dk ? -0.12 : 0.18); ctx.beginPath(); ord.forEach(function(z){ var a = A.q[z], b = B.q[z]; ctx.rect(X((D.lerp(a[0], b[0], st.u)) / NB) + 1, base - (D.lerp(a[1], b[1], st.u) + 1) * hb, wb - 2, Math.max(0.7, hb - Math.min(0.8, hb * 0.3))); }); ctx.fill(); });
      else ord.forEach(function(z){ var a = A.q[z], b = B.q[z], e = D.u(st.a[z], 0, 0.8), yy = base - (D.lerp(a[1], b[1], st.u) + 1) * hb, ee = e * e, r = Math.min(hb, wb) * 0.27; D.pion(ctx, X((D.lerp(a[0], b[0], st.u) + 0.5) / NB), D.lerp(haut - 6, yy, ee) + hb - r * 2.55, r, tri[z] >= n - 3 && st.cl > 0.5 ? D.ORANGE : D.TONS[z % 4], D.u(e, 0, 0.25)); });
      D.trait(ctx, L - 6, base, R + 8, base);
      /* loi normale de même moyenne et de même écart-type */
      if (st.cl > 0 && sp > 0){ var C = []; for (i = 0; i <= 90; i++){ var pp = i / 90; C.push([X(pp), base - n / NB / sp * ST.phi((pp - mp) / sp) * hb]); } ctx.save(); ctx.globalAlpha = st.cl; ctx.beginPath(); ctx.rect(L - 2, y0 + 30, R - L + 4, base - y0 - 30); ctx.clip(); D.line(ctx, C, D.VI, 2.2, [6, 4]); ctx.restore(); }
      if (st.mm > 0){ var al = st.mm * Math.abs(2 * st.u - 1), xm = X(mp), xd = X(md), dr = xm >= xd, fm = ln ? D.fx(s.m, 2) : D.fx(s.m, 1), fd = ln ? D.fx(s.md, 2) : D.fx(s.md, 1);
        D.line(ctx, [[xm, base], [xm, y0 + (ln ? 55 : 42)]], D.RED, 2.4); D.line(ctx, [[xd, base], [xd, y0 + (ln ? 62 : 58)]], D.GREEN, 2.4); ctx.save(); ctx.globalAlpha = al;
        if (ln){ var tl = "moyenne de ln(x) : " + fm, wl0 = D.tw(ctx, tl, 14, 800) / 2; D.T(ctx, tl, D.clamp(xm, 18 + wl0, W - 18 - wl0), y0 + 47, {s: 14, w: 800, c: D.RED, halo: true}); } else etiq(["moyenne " + fm], xm, y0 + 42, dr ? 1 : -1, D.RED, Math.max(xm, xd)); etiq(["médiane " + fd, "méd. " + fd], xd, y0 + (ln ? 63 : 59), dr ? -1 : 1, D.GREEN, Math.max(xm, xd)); ctx.restore(); }
      /* étiquette à gauche du trait si elle y tient (au besoin abrégée), sinon à droite des deux traits */
      function etiq(Q, xx, y, sens, col, xmax){ var q = sens < 0 ? D.pick(ctx, Q, 14, 800, xx - 26) : Q[0], w = D.tw(ctx, q, 14, 800), x1 = sens > 0 ? xx + 7 : xx - 7 - w; if (x1 < 18){ q = Q[0]; x1 = xmax + 7; } w = D.tw(ctx, q, 14, 800); if (x1 + w > W - 18) x1 = Math.min(xm, xd) - 7 - w; D.T(ctx, q, D.clamp(x1, 18, W - 18 - w), y, {s: 14, w: 800, c: col, a: "left", halo: true}); }
      /* ---- les tubes : hauteur = dosage, place = quantile de la loi normale ---- */
      var yb = y0 + hA + 8, hB = 610 - yb, L2 = 50, R2 = W - 24, T2 = yb + 36, B2 = 610 - 43, hp = B2 - T2, zm = pat ? 2.3 : 3.1, zz = zt(n), Yv = function(p){ return B2 - p * hp; }, XZ = function(z){ return L2 + 6 + (z + zm) / (2 * zm) * (R2 - L2 - 12); }; G.hp = hp; G.B2 = [L2, T2 - 6, R2, 610]; D.card(ctx, 10, yb, W - 20, hB);
      D.fit(ctx, [(pat ? "hauteur du liquide = dosage" : "un point par patient : son dosage") + (ln ? ", échelle ln" : " (mg/L)"), "hauteur = dosage" + (ln ? " (éch. ln)" : " (mg/L)"), ln ? "dosage (éch. ln)" : "dosage (mg/L)"], 22, yb + 18, W - 44 - (st.dr > 0 ? 140 : 0), {s: 13.5, w: 800, a: "left"});
      if (st.dr > 0){ ctx.save(); ctx.globalAlpha = st.dr; var wl = D.T(ctx, "droite de Henry", W - 22, yb + 18, {s: 13.5, w: 800, c: D.VI, a: "right"}); D.line(ctx, [[W - 28 - wl, yb + 18], [W - 44 - wl, yb + 18]], D.VI, 2.6); var yn = y0 + (mp < md ? 76 : 59) + 4 * st.u; D.fit(ctx, ["loi normale"], W - 22, yn, 90, {s: 13.5, w: 800, c: D.VI, a: "right"}); if (pat){ var gd = X(mp) + 12 > W - 26 - D.tw(ctx, "les 3 plus hauts", 13.5, 800); D.T(ctx, "les 3 plus hauts", gd ? 22 : W - 22, yn + 17, {s: 13.5, w: 800, c: D.OTX, a: gd ? "left" : "right"}); } ctx.restore(); }
      GT.forEach(function(q){ ctx.save(); ctx.globalAlpha = q[2]; D.raw(ctx, function(){ D.line(ctx, [[L2, Yv(q[1])], [R2, Yv(q[1])]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, D.nz(q[0], 1), L2 - 8, Yv(q[1]), {s: 12.5, w: 600, c: D.MUT, a: "right"}); ctx.restore(); });
      function rk(f){ var a = Math.floor(f), b = Math.min(n - 1, a + 1); return zz[a] + (zz[b] - zz[a]) * (f - a); }
      G.tb = []; var pas = (R2 - L2) / n, tw = pat ? Math.min(10, (XZ(zz[12]) - XZ(zz[11])) * 0.84) : 0;
      if (pat) D.raw(ctx, function(){ D.rr(ctx, L2 - 4, B2 - 1, R2 - L2 + 8, 7, 3); ctx.fillStyle = dk ? "#2d3f5e" : "#c5d0de"; ctx.fill(); });
      for (i = 0; i < n; i++){ var f = st.rg[i], xe = L2 + (i + 0.5) * pas, xt = D.lerp(D.lerp(xe, L2 + (f + 0.5) * pas, st.q1), XZ(rk(f)), st.q2), a = st.a[i], yl = Yv(P[i] * D.ease(D.u(a, 0.4, 1))); G.tb.push([xt, Yv(D.clamp(P[i], 0, 1))]); if (a <= 0) continue; if (pat) tube(ctx, xt, tw, T2 - 4, B2, yl, tri[i] >= n - 3 && st.cl > 0.5 ? D.ORANGE : D.BLUE, D.u(a, 0, 0.3), i === st.drag); }
      /* droite de Henry : moyenne + écart-type × z */
      if (st.dr > 0){ var za = -zm, ze = D.lerp(-zm, zm, st.dr); ctx.save(); ctx.beginPath(); ctx.rect(L2, T2 - 8, R2 - L2, hp + 8); ctx.clip(); D.line(ctx, [[XZ(za), Yv(mp + sp * za)], [XZ(ze), Yv(mp + sp * ze)]], D.VI, 2.6); ctx.restore(); }
      for (i = 0; i < n; i++) if (st.a[i] >= 1 && (st.dr > 0 || !pat)){ var co = tri[i] >= n - 3 ? D.ORANGE : D.BLUE; if (pat) D.dot(ctx, G.tb[i][0], G.tb[i][1], co, 3.4 * D.u(st.dr, 0, 0.3)); else D.disc(ctx, G.tb[i][0], G.tb[i][1], 2.8, D.rgba(D.BLUE, 0.75)); }
      if (st.drag >= 0){ var q3 = G.tb[st.drag], tv = D.nz(x(st.drag), 1) + " mg/L", w3 = D.tagW(ctx, tv, 13.5); D.tag(ctx, tv, D.clamp(q3[0], L2 + w3 / 2, R2 - w3 / 2 + 6), Math.max(T2 + 6, q3[1] - 20), {s: 13.5, c: D.OTX}); }
      else if (!on && pat){ for (j = i = 0; i < n; i++) if (tri[i] === n - 1) j = i; D.appel(ctx, G.tb[j][0], G.tb[j][1], 6, D.ORANGE, st.T); }
      D.trait(ctx, L2, B2, R2, B2);
      if (st.q2 > 0){ ctx.save(); ctx.globalAlpha = D.u(st.q2, 0.4, 1); for (i = -3; i <= 3; i++) if (Math.abs(i) < zm) D.T(ctx, i < 0 ? "−" + -i : String(i), XZ(i), B2 + 15, {s: 12.5, w: 600, c: D.MUT}); ctx.restore(); }
      D.fit(ctx, st.q2 > 0.6 ? ["place = quantile z de la loi normale", "place = quantile z (loi normale)"] : st.q1 > 0.5 ? ["rangés du plus faible au plus fort"] : ["dans l'ordre d'arrivée"], (L2 + R2) / 2, B2 + (st.q2 > 0.6 ? 31 : 18), W - 90, {s: 12.5, w: 700, c: D.MUT});
      V.end();
      var v1 = !on || t >= 3, v2 = !on || t >= 10.2; ro.set(0, !v1 ? "—" : ln ? "ln : " + D.fx(s.m, 2) : D.fx(s.m, 1) + " mg/L"); ro.set(1, !v1 ? "—" : ln ? "ln : " + D.fx(s.md, 2) : D.fx(s.md, 1) + " mg/L"); ro.set(2, v2 ? D.fx(s.g, 2) : "—"); ro.set(3, !v2 ? "—" : ln ? "ln : " + D.fx(s.m - 2 * s.s, 2) : D.fx(s.m - 2 * s.s, 1) + " mg/L");
      var m2 = s.m - 2 * s.s; if (on) nt("Données fictives. Dans la démo, le tirage est toujours le même, choisi parce que ses logarithmes s'alignent presque parfaitement. Avec 24 patients au hasard, l'alignement est presque toujours moins net : clique « Nouveaux patients » pour le voir. Violet : la loi normale de même moyenne et de même écart-type (cloche en haut, droite en bas).");
      else if (ln) nt("Lectures en ln(mg/L). On revient en mg/L par l'exponentielle : exp(" + D.fx(s.m, 3) + ") ≈ " + D.fx(Math.exp(s.m), 1) + " mg/L, la moyenne géométrique. " + (Math.abs(s.g) > 0.7 ? (pat && !Object.keys(st.ov).length ? "Il reste une asymétrie : avec 24 patients, le hasard peut suffire." : "Il reste une asymétrie : le logarithme ne corrige pas tout, surtout une valeur isolée.") : "Niveaux à peu près alignés : ln(x) est compatible avec une loi normale.") + " Données fictives.", Math.abs(s.g) > 0.7 ? "warn" : "ok");
      else nt(s.g > 0.7 ? "Asymétrie à droite : la moyenne est au-dessus de la médiane et les niveaux s'écartent de la droite. " + (m2 < 0 ? "Autre signal : moyenne − 2s ≈ " + D.fx(m2, 1) + " mg/L, un dosage négatif, impossible. " : "") + "Essaie le logarithme. Données fictives." : s.g < -0.7 ? "Asymétrie à gauche : le logarithme ne la corrigerait pas, il l'accentuerait. Données fictives." : "Asymétrie faible : niveaux proches de la droite. Moyenne et écart-type sont alors un résumé raisonnable. Données fictives.", Math.abs(s.g) > 0.7 ? "warn" : "ok");
    }
    /* tube à essai : verre, liquide, ménisque */
    function tube(ctx, x, w, haut, bas, niv, col, al, sel){ var dk = D.dk(ctx), cn = D.nt(ctx, col), r = w / 2; niv = Math.min(bas - 1, niv); ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){
        function corps(y){ ctx.beginPath(); ctx.moveTo(x - r, y); ctx.lineTo(x - r, bas - r); ctx.arc(x, bas - r, r, Math.PI, 0, true); ctx.lineTo(x + r, y); ctx.closePath(); }
        corps(haut); ctx.fillStyle = dk ? "rgba(160,190,235,.07)" : "rgba(214,226,240,.42)"; ctx.fill();
        ctx.save(); corps(haut); ctx.clip(); ctx.fillStyle = D.lin(ctx, x - r, 0, x + r, 0, [[0, D.shade(cn, dk ? -0.15 : 0.12)], [0.35, D.shade(cn, 0.42)], [1, D.shade(cn, -0.12)]]); ctx.fillRect(x - r, niv, w, bas - niv); ctx.restore();
        corps(haut); ctx.strokeStyle = sel ? cn : dk ? "rgba(170,195,235,.32)" : "rgba(95,115,145,.38)"; ctx.lineWidth = sel ? 1.8 : 1; ctx.stroke(); }); ctx.restore(); }
    cal(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), i, r, g; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.u = D.clamp(st.u + (lg.value ? 1 : -1) * dt / 1.1, 0, 1); r = rangs(); for (i = 0; i < r.length; i++){ g = r[i] - st.rg[i]; st.rg[i] = Math.abs(g) < 0.01 ? r[i] : st.rg[i] + g * Math.min(1, dt * 10); }
        if (st.drag < 0){ g = cible() - st.hi; st.hi = Math.abs(g) < 0.05 ? st.hi + g : st.hi + g * Math.min(1, dt * 5); g = largeur() - st.lw; st.lw = Math.abs(g) < 0.002 ? st.lw + g : st.lw + g * Math.min(1, dt * 5); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
