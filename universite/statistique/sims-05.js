/* Biostatistique BA1 · chapitre 5 : échantillonnage et théorème central limite */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, ST = SFA.st, rng = ST.rng, gauss = ST.gauss;
function pct(x, d){ return F(x * 100, d === undefined ? 1 : d) + " %"; }
function npdf(x, m, s){ return Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI)); }

/* 1 ---------------------------------------------------------------- */
var POP = {
  normale: {nom: "normale N(50 ; 10²)", m: 50, s: 10, draw: function(r){ return 50 + 10 * gauss(r); }, f: function(x){ return npdf(x, 50, 10); }},
  uniforme: {nom: "uniforme sur [0 ; 100]", m: 50, s: 100 / Math.sqrt(12), draw: function(r){ return 100 * r(); }, f: function(x){ return x >= 0 && x <= 100 ? 0.01 : 0; }},
  expo: {nom: "exponentielle de moyenne 50", m: 50, s: 50, draw: function(r){ return -50 * Math.log(1 - r()); }, f: function(x){ return x >= 0 ? Math.exp(-x / 50) / 50 : 0; }},
  bimodale: {nom: "bimodale (deux sous-populations)", m: 50, s: Math.sqrt(36 + 625), draw: function(r){ return (r() < 0.5 ? 25 : 75) + 6 * gauss(r); }, f: function(x){ return 0.5 * npdf(x, 25, 6) + 0.5 * npdf(x, 75, 6); }}
};
SFA.sim({
  id: "us-c05-tcl", ch: "c05", tag: "Théorème central limite",
  titre: "Distribution des moyennes : quelle que soit la population de départ",
  resume: "Population uniforme, exponentielle ou bimodale : l'histogramme des moyennes devient une cloche quand n grandit.",
  but: "Choisis la population (courbe du haut) et la taille n de l'échantillon, puis tire des échantillons : les points du haut sont le dernier échantillon, la barre qui tombe en bas est sa moyenne.",
  aRetenir: "Pour n assez grand, la moyenne X̄ suit approximativement N(μ ; σ²/n), quelle que soit la population (de variance finie). L'écart-type de X̄ vaut σ/√n. Plus la population est asymétrique, plus n doit être grand (souvent n ≥ 30, davantage si l'asymétrie est forte).",
  piege: "Le théorème central limite concerne la distribution des moyennes, pas celle des valeurs individuelles : les individus gardent la forme de la population, même avec n = 1000.",
  build: function(k, S){
    var c1 = ST.canvas(k, 170, .36, 220), c2 = ST.canvas(k, 250, .56, 330), means = [], last = null, lastMean = null;
    var pop = k.select("Population", [["normale", "Normale"], ["uniforme", "Uniforme"], ["expo", "Exponentielle (asymétrique)"], ["bimodale", "Bimodale"]], "expo", function(){ means = []; last = null; });
    var n = k.slider("Taille n de l'échantillon", 1, 100, 1, 5, "", function(){ means = []; last = null; });
    function tire(m){ var pp = POP[pop.value]; for (var j = 0; j < m; j++){ var t = 0, a = []; for (var i = 0; i < n.value; i++){ var v = pp.draw(Math.random); a.push(v); t += v; } means.push(t / n.value); if (j === m - 1){ last = a; lastMean = t / n.value; } } }
    var ani = k.loop(function(){ tire(4); if (means.length > 6000) ani.pause(); k.redraw(); });
    k.button("Tirer 1 échantillon", function(){ tire(1); }, true); k.button("+ 200", function(){ tire(200); }); k.button("+ 2000", function(){ tire(2000); }); k.button("Animation / pause", function(){ if (ani.running) ani.pause(); else ani.play(); }); k.button("Recommencer", function(){ means = []; last = null; });
    var ro = k.readouts(["Échantillons tirés", "Moyenne des moyennes", "Écart-type des moyennes", "σ/√n théorique"]);
    var nt = k.note("", "");
    tire(300);
    k.draw(function(){
      c1.clear(); c2.clear();
      var pp = POP[pop.value], N = n.value, se = pp.s / Math.sqrt(N);
      var ax1 = S.draw.axes(c1, {x0: 0, x1: 150, y0: 0, y1: pop.value === "uniforme" ? 0.02 : pop.value === "expo" ? 0.025 : 0.045, stepX: 25, stepY: 0.01, b: 32, t: 16, xl: "population (valeurs individuelles)"});
      S.draw.area(c1, ax1, pp.f, 0, 150, P.violet, 0.16); S.draw.fn(c1, ax1, pp.f, P.violet, 2.6);
      if (last){ var rj = rng(7); last.forEach(function(v, i){ if (v >= 0 && v <= 150) S.draw.dot(c1, ax1.X(v), ax1.Y(0) - 7 - (i % 5) * 5, 3.2, S.draw.tint(P.orange, .85)); });
        S.draw.line(c1, ax1.X(lastMean), ax1.Y(0), ax1.X(lastMean), ax1.T, P.orange, 2); S.draw.label(c1, "moyenne de l'échantillon " + F(lastMean, 1), ax1.X(lastMean) + (lastMean > 100 ? -6 : 6), ax1.T + 8, {color: P.orange, align: lastMean > 100 ? "right" : "left", size: 10.5}); }
      var x0 = Math.max(0, 50 - 4 * se), x1 = 50 + 4 * se, nb = 40, bw = (x1 - x0) / nb, cnt = [], j;
      for (j = 0; j < nb; j++) cnt.push(0);
      means.forEach(function(m){ var b = Math.floor((m - x0) / bw); if (b >= 0 && b < nb) cnt[b]++; });
      var tot = means.length, dmax = Math.max(npdf(50, 50, se), 1e-9);
      var ymax = Math.max(tot ? Math.max.apply(null, cnt) / (tot * bw) : 0, dmax) * 1.2;
      var ax = S.draw.axes(c2, {x0: x0, x1: x1, y0: 0, y1: ymax, stepY: ymax, b: 38, t: 22, xl: "moyenne X̄ de l'échantillon"});
      cnt.forEach(function(q, b){ var d = tot ? q / (tot * bw) : 0, xa = ax.X(x0 + b * bw), xb = ax.X(x0 + (b + 1) * bw); c2.ctx.fillStyle = S.draw.tint(P.mat, .6); c2.ctx.fillRect(xa + 0.5, ax.Y(d), xb - xa - 1, ax.Y(0) - ax.Y(d)); });
      S.draw.fn(c2, ax, function(x){ return npdf(x, 50, se); }, P.red, 2.8);
      if (last && lastMean >= x0 && lastMean <= x1){ S.draw.dot(c2, ax.X(lastMean), ax.Y(0) - 10, 6.5, P.orange); }
      S.draw.legend(c2, [[S.draw.tint(P.mat, .7), "histogramme des moyennes"], [P.red, "N(50 ; (σ/√n)²)"]], c2.W - 10, 8, {align: "right"});
      var mm = 0, sd = 0; if (tot){ means.forEach(function(m){ mm += m; }); mm /= tot; } if (tot > 1){ means.forEach(function(m){ sd += (m - mm) * (m - mm); }); sd = Math.sqrt(sd / (tot - 1)); }
      ro.set(0, tot); ro.set(1, tot ? F(mm, 2) : "—"); ro.set(2, tot > 1 ? F(sd, 2) : "—"); ro.set(3, F(se, 2));
      nt.set("Population " + pp.nom + " : μ = 50, σ = " + F(pp.s, 1) + ". " + (N < 10 && pop.value !== "normale" ? "Avec n = " + N + " petit, la forme de la population se voit encore dans l'histogramme des moyennes." : N >= 30 ? "n ≥ 30 : l'histogramme des moyennes est proche d'une cloche." : "Augmente n pour voir la cloche apparaître."), "ok");
    });
  }
});

/* 2 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c05-erreur-standard", ch: "c05", tag: "Précision",
  titre: "L'erreur standard décroît en 1/√n : le prix d'une précision double",
  resume: "Pour diviser l'erreur par 2, il faut 4 fois plus de sujets ; par 10, il en faut 100 fois plus.",
  but: "Fixe σ puis glisse le point rouge le long de la courbe ES = σ/√n. Glisse aussi la ligne verte (erreur standard visée) : le graphique donne l'effectif nécessaire.",
  aRetenir: "ES = σ/√n. Pour atteindre une ES cible : n = (σ/ES)². Les premiers sujets apportent le plus : au-delà d'un certain effectif, chaque sujet supplémentaire rapporte peu.",
  piege: "L'ES mesure le hasard d'échantillonnage, pas les biais : doubler n ne corrige pas un échantillon non représentatif.",
  build: function(k, S){
    var c = ST.canvas(k, 320, .75, 420);
    var sg = k.slider("Écart-type σ de la grandeur", 5, 30, 1, 12, ""), n = k.slider("Effectif n", 2, 500, 1, 36, ""), cb = k.slider("Erreur standard visée", 0.5, 5, 0.1, 1.5, "");
    var ro = k.readouts(["ES actuelle", "ES avec 4n", "ES avec 100n", "n pour l'ES visée"]);
    var nt = k.note("", "");
    var lay = {};
    ST.drag(c, function(){ if (!lay.ax) return []; var ax = lay.ax, s = sg.value;
      return [{id: "n", x: ax.X(n.value), y: ax.Y(s / Math.sqrt(n.value)), r: 16}, {id: "t", x: ax.X(30), y: ax.Y(cb.value), r: 14, dist: function(q){ return Math.abs(q.y - ax.Y(cb.value)); }}]; },
      function(id, q){ if (id === "n") n.set(ST.clamp(Math.round(lay.ax.ix(q.x)), 2, 500)); else cb.set(ST.clamp(Math.round(lay.ax.iy(q.y) * 10) / 10, 0.5, 5)); k.redraw(); });
    k.draw(function(){
      c.clear();
      var s = sg.value, N = n.value, se = s / Math.sqrt(N), need = Math.ceil(Math.pow(s / cb.value, 2) - 1e-9);
      var ax = S.draw.axes(c, {x0: 0, x1: 500, y0: 0, y1: s / Math.sqrt(2) + 1, xl: "effectif n", yl: "erreur standard σ/√n", stepX: 100, t: 22}); lay.ax = ax;
      S.draw.area(c, ax, function(x){ return s / Math.sqrt(Math.max(x, 2)); }, 2, 500, P.mat, 0.08);
      S.draw.fn(c, ax, function(x){ return s / Math.sqrt(Math.max(x, 2)); }, P.mat, 3);
      S.draw.line(c, ax.X(0), ax.Y(cb.value), ax.X(500), ax.Y(cb.value), P.green, 2, [6, 4]);
      S.draw.dot(c, ax.X(30), ax.Y(cb.value), 7, P.green);
      S.draw.label(c, "ES visée " + F(cb.value, 1), ax.X(500) - 4, ax.Y(cb.value) - 14, {color: P.green, align: "right", size: 11.5});
      if (need <= 500){ S.draw.line(c, ax.X(need), ax.Y(cb.value), ax.X(need), ax.Y(0), S.draw.tint(P.green, .6), 1.4, [3, 3]); S.draw.label(c, "n = " + need, ax.X(need), ax.Y(0) - 14, {color: P.green, size: 11.5}); }
      S.draw.line(c, ax.X(N), ax.Y(se), ax.X(N), ax.Y(0), S.draw.tint(P.red, .5), 1.2, [3, 3]);
      if (4 * N <= 500){ S.draw.line(c, ax.X(N), ax.Y(se), ax.X(4 * N), ax.Y(se / 2), P.amber, 1.4, [3, 3]); S.draw.dot(c, ax.X(4 * N), ax.Y(se / 2), 6, P.amber); S.draw.label(c, "4n : ES ÷ 2", ax.X(4 * N), ax.Y(se / 2) + 16, {color: P.amber, size: 11.5}); }
      S.draw.dot(c, ax.X(N), ax.Y(se), 7.5, P.red);
      S.draw.label(c, "n = " + N + " : ES = " + F(se, 2), ax.X(N) + (N > 330 ? -12 : 12), ax.Y(se) - 16, {color: P.red, align: N > 330 ? "right" : "left", size: 11.5});
      ST.hint(c, "glisse le point et la ligne verte", c.W - 130, 12, P.mat);
      ro.set(0, F(se, 2)); ro.set(1, F(se / 2, 2)); ro.set(2, F(se / 10, 2)); ro.set(3, need);
      nt.set(need > 500 ? "Pour une ES de " + F(cb.value, 1) + " avec σ = " + s + ", il faut n = " + need + " sujets : au-delà de l'échelle du graphique, c'est le coût de la précision." : "Pour atteindre ES = " + F(cb.value, 1) + ", il faut au moins n = " + need + " sujets.", need > 500 ? "warn" : "ok");
    });
  }
});

/* 3 ---------------------------------------------------------------- */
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
/* refonte vague 7 (29/12/2026) : un quartier de 16 rues et 400 habitants, une salle de sport au bout des rues ; l'enquêteur interroge devant la salle ou tire au sort ; chaque sondage tombe sur la même échelle de 0 à 100 % */
var COLS = 25, ROWS = 16, POOL = 8, GR = {conv: 140, alea: 618};   /* graines de la démo, choisies pour être représentatives : moyennes et dispersions proches des valeurs théoriques, extrêmes ordinaires */
SFA.sim({
  id: "us-c05-biais-selection", ch: "c05", tag: "Biais",
  titre: "Comment on échantillonne compte plus que combien",
  resume: "400 habitants, une salle de sport : 100 personnes interrogées devant la salle renseignent moins bien que 40 tirées au sort.",
  but: "On cherche la part de sportifs dans un quartier ; ils sont plus nombreux près de la salle de sport. Clique une des quatre lignes du bas pour choisir la méthode de sondage, et fais glisser l'enquêteur le long des rues : chaque sondage tombe sur l'échelle, par rapport à la vraie proportion.",
  aRetenir: "Un échantillon aléatoire est sans biais ; sa précision augmente avec n. Un échantillon de convenance est biaisé : agrandir n ne supprime pas le biais. Un tirage systématique de pas égal à une période de la liste peut aussi être très mauvais.",
  piege: "Pas de formule qui répare un biais de sélection après coup : ce qu'on a oublié de mesurer reste invisible. Modèle simplifié : 16 rues de 25 habitants qui partent de la salle ; sur place, l'enquêteur ne rencontre que les habitants des 8 numéros les plus proches de lui.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 30.5, pop = [], i, j, tot = 0, r0 = ST.rng(3);
    for (j = 0; j < ROWS; j++) for (i = 0; i < COLS; i++){ var s0 = r0() < 0.78 - 0.56 * i / (COLS - 1) ? 1 : 0; pop.push(s0); tot += s0; } var pv = tot / 400;
    var MET = ["alea", "conv", "syst", "grap"];
    var me = k.select("Méthode", [["alea", "Au hasard : tirage au sort"], ["conv", "De convenance : là où se tient l'enquêteur"], ["syst", "Systématique : 1 adresse sur 25"], ["grap", "Par grappes : 4 rues entières"]], "alea", function(){ stop(); st.file = 0; un(); });
    var n = k.slider("Nombre de personnes n (au hasard, convenance)", 10, 100, 5, 40, "", function(){ stop(); st.file = 0; st.e.alea = []; st.e.conv = []; un(); });
    k.button("Un sondage", function(){ stop(); un(); }, true); k.button("200 sondages", function(){ stop(); st.file = 200; }); k.button("Effacer", function(){ stop(); vide(); st.cur = []; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Vraie proportion", "Moyenne des sondages", "Biais estimé", "Écart-type des sondages"]), nt = D.note(k);
    var st = {e: {}, cur: [], ck: 9, file: 0, pos: 0, xe: 0, T: 0, wake: 7, drag: 0, on: {}, tous: 0, vr: 1, lit: 1, dn: 40}, U = {};
    function vide(){ MET.forEach(function(q){ st.e[q] = []; }); st.file = 0; }
    /* tirage d'un échantillon : liste de numéros d'habitants, dans l'ordre où ils sont interrogés */
    function tirage(m, nb, r, x0){ var L = [], a = [], q, z, t;
      if (m === "alea" || m === "conv"){ for (q = 0; q < 400; q++) if (m === "alea" || q % COLS >= x0 && q % COLS < x0 + POOL) a.push(q); for (q = 0; q < nb; q++){ z = q + Math.floor(r() * (a.length - q)); t = a[q]; a[q] = a[z]; a[z] = t; L.push(a[q]); } }
      else if (m === "syst"){ z = Math.floor(r() * COLS); for (q = z; q < 400; q += COLS) L.push(q); }
      else { for (q = 0; q < ROWS; q++) a.push(q); for (q = 0; q < 4; q++){ z = q + Math.floor(r() * (ROWS - q)); t = a[q]; a[q] = a[z]; a[z] = t; for (t = 0; t < COLS; t++) L.push(a[q] * COLS + t); } }
      return L; }
    function part(L){ var s = 0; L.forEach(function(q){ s += pop[q]; }); return s / L.length; }
    function un(){ st.cur = tirage(me.value, n.value, Math.random, st.pos); st.ck = 0; st.du = me.value; ajoute(me.value, part(st.cur)); }
    function ajoute(m, v){ st.e[m].push(v); if (st.e[m].length > 5000) st.e[m].shift(); }
    function stop(){ if (demo.on){ vide(); st.cur = []; st.pos = 0; } demo.stop(); st.vr = 1; st.tous = 0; st.lit = 1; st.ck = Math.max(st.ck, 9); }
    /* ---- démo : tirages préparés une fois, tout l'état se déduit du temps t ---- */
    function prep(m, nb, g, q){ var r = ST.rng(g), L = [], z; for (z = 0; z < q; z++) L.push(tirage(m, nb, r, 0)); return L; }
    U.c40 = prep("conv", 40, GR.conv, 201); U.a40 = prep("alea", 40, GR.alea, 201); U.c100 = prep("conv", 100, GR.conv + 1, 200); U.a100 = prep("alea", 100, GR.alea + 1, 200);
    Object.keys(U).forEach(function(q){ U["p" + q] = U[q].map(part); });
    var T0 = {c: 2.6, t: 7.4, a: 11, r: 16, r2: 20.4};
    function start(){ vide(); me.set("conv"); n.set(40); st.pos = 0; drive(0); }
    function drive(t){ var a = t >= T0.a && t < T0.r, m = t < T0.a ? "conv" : "alea"; st.lit = 1; st.dn = t < T0.r2 ? 40 : 100;
      if (t < T0.r){ st.cur = t < T0.c ? [] : t < T0.a ? U.c40[0] : U.a40[0]; st.ck = t - (a ? T0.a + 0.3 : T0.c + 0.3); st.du = m; st.e.conv = t > T0.c + 2.5 ? [U.pc40[0]] : []; st.e.alea = t > T0.a + 2.5 ? [U.pa40[0]] : []; }
      else { var d = t >= T0.r2, q = Math.floor(D.ease(D.u(t, (d ? T0.r2 : T0.r) + 0.4, (d ? T0.r2 : T0.r) + 3.6)) * 200), P = d ? "100" : "40"; if (d){ st.e.conv = U.pc100.slice(0, q); st.e.alea = U.pa100.slice(0, q); } else { st.e.conv = U.pc40.slice(0, 1 + q); st.e.alea = U.pa40.slice(0, 1 + q); }
        var z = Math.min(199, Math.floor((t - T0.r) * 4)); m = z % 2 ? "alea" : "conv"; st.cur = U[(z % 2 ? "a" : "c") + P][Math.min(199, z % 100)]; st.du = m; st.ck = 9; if (q >= 200 && t > T0.r2 + 3.6){ st.cur = U.c100[199]; st.du = "conv"; } m = "conv"; if (t >= 27.2) st.e.alea = U.pa40; }
      st.na = t >= 27.2 ? 40 : st.dn; st.nc = st.dn;
      st.tous = Math.min(D.u(t, T0.t, T0.t + 0.5), 1 - D.u(t, T0.a - 0.4, T0.a)); st.vr = D.u(t, T0.t + 1.6, T0.t + 2.1); me.set(m); n.set(st.dn); st.pos = 0; }
    function titre(t){ var p = function(v, d){ return D.pc(v, d); }, m = function(L){ return ST.mean(L); }; return D.titre(t, [[0, "Quelle part fait du sport ?", ["400 habitants ; on ne peut en interroger que 40", "400 habitants, 40 interrogés"]],
        [T0.c - 0.2, [["Devant la salle de sport", D.OTX]], ["40 personnes prises au hasard, mais près de l'entrée", "40 personnes, près de l'entrée"]],
        [T0.c + 2.5, [[Math.round(U.pc40[0] * 40) + " sportifs sur 40 : " + p(U.pc40[0], 0 + (U.pc40[0] * 100 % 1 ? 1 : 0)), D.OTX]], ["et dans tout le quartier ?"]],
        [T0.t, [["Tout le quartier : " + p(pv, 1), D.GREEN]], [tot + " sportifs sur 400 habitants : la vraie proportion", tot + " sportifs sur 400 habitants"]],
        [T0.a, [["40 habitants tirés au sort", D.BLUE]], ["dans tout le quartier : chacun a la même chance", "chacun a la même chance"]],
        [T0.a + 2.5, [[Math.round(U.pa40[0] * 40) + " sportifs sur 40 : " + p(U.pa40[0], U.pa40[0] * 100 % 1 ? 1 : 0), D.BLUE]], ["plus près de " + p(pv, 1) + " : coup de chance ?", "coup de chance ?"]],
        [T0.r, "200 sondages de chaque sorte", ["chaque sondage tombe sur l'échelle", "chacun tombe sur l'échelle"]],
        [T0.r2, "Et avec 100 personnes ?", ["on refait 200 fois, avec n = 100", "200 fois, avec n = 100"]],
        [T0.r2 + 3.7, [["Plus serré, toujours à côté", D.RED]], ["devant la salle : " + p(m(U.pc100), 1) + " en moyenne, au lieu de " + p(pv, 1), "devant la salle : " + p(m(U.pc100), 1) + " en moyenne"]],
        [27.2, "40 au hasard valent mieux", ["que 100 devant la salle : le biais ne diminue pas avec n", "que 100 devant la salle"]]]); }
    /* ---- gestes : enquêteur, lignes de méthode ---- */
    c.pointer(function(type, z){ if (type !== "move") st.wake = 7; var p = V.pt(z), e = G.xe != null && Math.abs(p.x - G.xe) < 20 && p.y > G.ye - 24 && p.y < G.ye + 34 || p.y > G.ye - 14 && p.y < G.ye + 34 && p.x > G.x0, l = -1; (G.li || []).forEach(function(q, h){ if (p.y >= q[0] && p.y < q[1] && p.x > 10) l = h; });
      if (type === "move"){ c.cv.style.cursor = e ? "ew-resize" : l >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (e){ stop(); me.set("conv"); st.drag = 1; st.old = -1; } else if (l >= 0){ stop(); me.set(MET[l]); un(); } }
      if (st.drag && type !== "up"){ var v = D.clamp(Math.round((p.x - G.x0) / G.cw - POOL / 2), 0, COLS - POOL); if (v !== st.old){ st.old = v; st.pos = v; st.e.conv = []; st.cur = []; for (var q = 0; q < 200; q++) ajoute("conv", part(tirage("conv", n.value, Math.random, v))); st.cur = tirage("conv", n.value, Math.random, v); st.du = "conv"; st.ck = 9; } }
      if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function taille(u){ return u === "syst" ? 16 : u === "grap" ? 100 : demo.on ? u === "alea" ? st.na || 40 : st.nc || 40 : n.value; }
    /* une barre par valeur possible (ou par groupe de valeurs), centrée sur sa valeur : pas de dents dues au découpage */
    function classes(p){ var d, b = p; for (d = 1; d <= p; d++) if (p % d === 0 && p / d <= 50){ b = p / d; break; } return b < 25 && p > 25 ? p : b; }
    var COL = {alea: D.BLUE, conv: D.ORANGE, syst: D.VI, grap: "#0e7f96"}, CTX = {alea: D.BLUE, conv: D.OTX, syst: D.VI, grap: "#0b6478"};
    function salle(ctx, x, y, w, h){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 3; } D.rr(ctx, x, y, w, h, 4); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "#31466a"], [1, "#25364f"]] : [[0, "#dfe7f1"], [1, "#b9c7d9"]]); ctx.fill(); ctx.restore();
        ctx.fillStyle = dk ? "#3f5a88" : "#4a628a"; D.rr(ctx, x - 2, y - 4, w + 4, 11, 3); ctx.fill();
        /* vitrages, enseigne à haltère, porte à droite (vers les rues) */
        var q, wy, vh = 17; for (q = 0; q < 6; q++){ wy = y + 58 + q * (vh + 9); if (wy + vh > y + h - 56) break; ctx.fillStyle = dk ? "#f0d58a" : "#8fb4dc"; D.rr(ctx, x + 6, wy, w - 12, vh, 2); ctx.fill(); ctx.fillStyle = dk ? "rgba(20,30,48,.35)" : "rgba(255,255,255,.5)"; ctx.fillRect(x + w / 2 - 0.7, wy, 1.4, vh); }
        var cx = x + w / 2, cy = y + 32, l = w * 0.27; ctx.fillStyle = dk ? "#0f1a2c" : "#ffffff"; ctx.beginPath(); ctx.arc(cx, cy, w * 0.42, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#5b7196" : "#4a628a"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.fillStyle = dk ? "#ffc36b" : "#c26a0c"; ctx.fillRect(cx - l, cy - 1.6, 2 * l, 3.2); [-1, 1].forEach(function(z){ D.rr(ctx, cx + z * l * 0.72 - 2, cy - 7, 4, 14, 1.4); ctx.fill(); D.rr(ctx, cx + z * l * 1.08 - 1.7, cy - 4.6, 3.4, 9.2, 1.2); ctx.fill(); });
        ctx.fillStyle = dk ? "#1a2740" : "#3b4f70"; D.rr(ctx, x + w - 19, y + h - 42, 15, 42, 2); ctx.fill(); ctx.fillStyle = dk ? "#f0d58a" : "#dbe8f6"; ctx.fillRect(x + w - 16.5, y + h - 38, 10, 22); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, m = on ? st.du : me.value, h, enc = !on && st.file === 0 && st.cur.length && st.ck < 0.8, E = enc ? st.e[me.value].slice(0, -1) : st.e[me.value], mm = E.length ? ST.mean(E) : 0, sd = E.length > 1 ? ST.sd(E) : 0, q, z;
      var enq = Math.min(st.cur.length, on ? Math.floor(D.u(st.ck, 0, 2.2) * st.cur.length) : Math.floor(D.u(st.ck, 0, 0.8) * st.cur.length)), fini = st.cur.length > 0 && enq >= st.cur.length;
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (enc) D.head(ctx, W, [["On interroge " + st.cur.length + " personnes", CTX[me.value]]], ["vraie proportion : " + D.pc(pv, 1)]);
      else if (!E.length) D.head(ctx, W, "Vraie proportion : " + D.pc(pv, 1), ["choisis une méthode, puis lance un sondage", "lance un sondage"]);
      else if (E.length === 1) D.head(ctx, W, [[Math.round(E[0] * st.cur.length) + " sportifs sur " + st.cur.length + " : " + D.pc(E[0], E[0] * 1000 % 10 > 0.01 && E[0] * 1000 % 10 < 9.99 ? 1 : 0), CTX[me.value]]], ["vraie proportion : " + D.pc(pv, 1) + " ; refais le sondage 200 fois", "vraie proportion : " + D.pc(pv, 1)]);
      else D.head(ctx, W, [["En moyenne " + D.pc(mm, 1), CTX[me.value]]], [E.length + " sondages de " + taille(me.value) + " personnes ; écart-type ≈ " + D.fx(sd * 100, 1) + " points", E.length + " sondages, n = " + taille(me.value) + " ; écart-type ≈ " + D.fx(sd * 100, 1)]);
      /* ---- le quartier ---- */
      var y0 = 90, hA = 310, bw = mob ? 34 : 50, gx = 20 + bw + (mob ? 7 : 12), cw = (W - 18 - gx) / COLS, ty = y0 + 36, rh = 14.1, r = Math.min(cw / 3.6, 3.95), sel = {}; G.x0 = gx; G.cw = cw; D.card(ctx, 10, y0, W - 20, hA);
      for (q = 0; q < enq; q++) sel[st.cur[q]] = 1;
      D.T(ctx, "400 habitants", 22, y0 + 18, {s: 13.5, w: 800, a: "left"}); var lx = W - 22; [["autres", "#8c9bb0", D.MUT], ["sportifs", D.GREEN, D.GREEN]].forEach(function(z){ var w = D.T(ctx, z[0], lx, y0 + 18, {s: 13, w: 800, c: z[2], a: "right"}); D.pion(ctx, lx - w - 11, y0 + 15, 4, z[1]); lx -= w + 30; });
      /* rues, et zone que l'enquêteur peut atteindre */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(150,175,215,.07)" : "rgba(95,120,155,.09)"; for (q = 0; q < ROWS; q++) if (q % 2 === 0) ctx.fillRect(gx - 4, ty + q * rh - 1, W - 14 - gx, rh); });
      var ye = ty + ROWS * rh + 15, za = m === "conv" ? on ? D.u(t, T0.c - 0.2, T0.c + 0.2) * (t < T0.t || t > T0.r ? 1 : 0) : 1 : 0, xe = gx + (st.xe + POOL / 2) * cw; G.ye = ye;
      if (za > 0) D.zone(ctx, gx + st.xe * cw, ty - 3, POOL * cw, ROWS * rh + 5, D.ORANGE, (dk ? 0.2 : 0.2) * za, 5);
      salle(ctx, 20, ty + 2, bw, ROWS * rh - 2);
      var base = st.cur.length && st.tous < 1 && (enq > 0) ? 1 : 0; for (q = 0; q < 400; q++){ var x = gx + (q % COLS + 0.5) * cw, y = ty + (Math.floor(q / COLS)) * rh + 4.2, s = sel[q], al = base ? s ? 1 : D.lerp(0.3, 1, st.tous) : 1; if (on && t < 1.6) al *= D.u(t, 0.02 + (q % COLS) * 0.045, 0.3 + (q % COLS) * 0.045); if (al <= 0) continue;
        if (s && st.tous < 0.5){ D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, COL[st.du]); ctx.globalAlpha = 1; D.rr(ctx, x - r * 1.75 - 0.6, y - r * 1.2 - 0.6, r * 3.5 + 1.2, r * 3.75 + 1.2, 2.6); ctx.fill(); }); } D.pion(ctx, x, y + r * 0.12, s ? r * 0.98 : r * 0.94, pop[q] ? D.GREEN : "#8c9bb0", al); }
      /* l'enquêteur */
      if (za > 0 || !on || t < T0.c){ var xx = on && t < T0.c - 0.2 ? D.lerp(gx + COLS * cw - 14, xe, D.ease(D.u(t, 0, 1.9))) : xe, act = on || me.value === "conv"; G.xe = xx; D.pion(ctx, xx, ye - 2, 6.2, D.INK, act ? 1 : 0.45); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = act ? 1 : 0.45; ctx.translate(xx + 9, ye + 8); ctx.rotate(0.12); D.rr(ctx, -5, -6, 10, 13, 1.5); ctx.fillStyle = dk ? "#f0d58a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#8b6b1c" : "#5f6b7a"; ctx.lineWidth = 1.1; ctx.stroke(); [-2.5, 0.5, 3.5].forEach(function(v){ D.line(ctx, [[-2.8, v], [2.8, v]], "#5f6b7a", 1); }); ctx.restore(); }); if (!on && !st.drag) D.appel(ctx, xx, ye + 3, 15, D.ORANGE, st.T); } else G.xe = null;
      /* résultat du sondage en cours */
      var yr = ye + 6, tx = "", tc = CTX[st.du || "conv"]; if (st.tous > 0.5) tx = [tot + " sportifs sur 400", tot + " sur 400"]; else if (st.cur.length && enq > 0){ var sp = 0; for (q = 0; q < enq; q++) sp += pop[st.cur[q]]; tx = [sp + " sportifs sur " + enq + " interrogés", sp + " sportifs sur " + enq, sp + " sur " + enq]; }
      if (tx){ var gche = G.xe != null && G.xe > W * 0.56, l0 = gche ? 22 : W - 22, wd = G.xe == null ? W - 60 : gche ? G.xe - 44 : W - 44 - G.xe - 6; if (on && t > T0.r && t < T0.r2 + 3.7) tx = ["un sondage après l'autre", "sondage après sondage"]; D.fit(ctx, tx, l0, yr, wd, {s: 15, w: 800, c: st.tous > 0.5 ? D.GREEN : tc, a: gche ? "left" : "right"}); }
      /* ---- les sondages : quatre lignes, une même échelle ---- */
      var yb = y0 + hA + 8, hB = 610 - yb, RG = on ? MET.slice(0, 2) : MET, gl = mob ? on ? 112 : 92 : 134, X = function(v){ return gl + v * (W - 40 - gl); }, yh = yb + 34, lh = (hB - 34 - 26) / RG.length, NOM = {alea: ["au hasard"], conv: st.pos === 0 ? ["devant la salle", "à la salle"] : ["n° " + (st.pos + 1) + " à " + (st.pos + POOL)], syst: ["1 sur 25"], grap: ["4 rues entières", "4 rues"]}; D.card(ctx, 10, yb, W - 20, hB); G.li = [];
      if (!on) D.zone(ctx, 14, yh + MET.indexOf(me.value) * lh + 1, W - 28, lh - 2, COL[me.value], dk ? 0.16 : 0.09, 6);
      for (q = 0; q <= 10; q += mob ? 5 : 2){ D.raw(ctx, function(){ D.line(ctx, [[X(q / 10), yh], [X(q / 10), 610 - 26]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, q * 10 + (q === 10 || mob ? " %" : ""), X(q / 10), 610 - 13, {s: 12.5, w: 600, c: D.MUT}); }
      RG.forEach(function(u, z){ var y1 = yh + (z + 1) * lh - 3, L = enc && u === me.value ? E : st.e[u], cn = [], mx = 1, NB = classes(taille(u)), w = (X(1) - X(0)) / Math.max(25, NB); G.li.push([y1 - lh + 3, y1 + 3]); D.trait(ctx, gl - 4, y1, W - 32, y1); var vu = !on || u === "alea" && t > T0.a - 0.2 || u === "conv" && t > T0.c - 0.2; ctx.save(); if (!vu) ctx.globalAlpha = 0.3;
        D.fit(ctx, NOM[u], 20, on ? y1 - lh + 13 : L.length > 1 ? y1 - lh / 2 - 6 : y1 - lh / 2 + 2, gl - 30, {s: 13.5, w: 800, c: CTX[u], a: "left"}); if (on && vu) D.T(ctx, "n = " + taille(u), 20, y1 - lh + 30, {s: 13, w: 800, c: D.INK, a: "left"}); ctx.restore();
        if (on && L.length > 1){ D.T(ctx, (mob ? "moy. " : "moyenne ") + D.fx(ST.mean(L) * 100, mob ? 0 : 1) + " %", 20, y1 - lh + 46, {s: 12.8, w: 700, c: D.INK, a: "left"}); D.T(ctx, "écart-type " + D.fx(ST.sd(L) * 100, 1), 20, y1 - lh + 61, {s: 12.8, w: 700, c: D.INK, a: "left"}); }
        else if (L.length > 1) D.fit(ctx, [D.fx(ST.mean(L) * 100, 1) + " % ± " + D.fx(ST.sd(L) * 100, 1), D.fx(ST.mean(L) * 100, 0) + " % ± " + D.fx(ST.sd(L) * 100, 0)], 20, y1 - lh / 2 + 10, gl - 28, {s: 12.5, w: 700, c: D.INK, a: "left"});
        if (!L.length){ if (!on && !enc) D.fit(ctx, ["clique pour essayer", "clique ici"], X(0.76), y1 - lh / 2 + 1, X(1) - X(0.53), {s: 12.5, w: 700, c: D.MUT}); return; }
        if (L.length === 1 || !on && L.length < 6){ var vus = {}; L.forEach(function(v, a){ var nv = vus[v] = (vus[v] || 0) + 1, f = a === L.length - 1 ? D.ease(D.u(on ? (u === "conv" ? t - T0.c - 2.5 : t - T0.a - 2.5) : st.ck - 0.8, 0, 0.4)) : 1; if (f > 0) D.losange(ctx, X(v), D.lerp(y1 - lh - 6, y1 - 8 - (nv - 1) * 5, f), 6.5, 6.5, COL[u]); }); return; }
        var np = taille(u), g = np / NB; for (var b = 0; b <= NB; b++) cn.push(0); L.forEach(function(v){ var b = Math.floor(Math.round(v * np) / g + 1e-9); mx = Math.max(mx, ++cn[b]); }); var hu = Math.min(3, (lh - 8) / mx); D.raw(ctx, function(){ ctx.fillStyle = D.shade(D.nt(ctx, COL[u]), dk ? -0.1 : 0.12); cn.forEach(function(v, b){ if (v) ctx.fillRect(X((b * g + (g - 1) / 2) / np) - w / 2 + 0.5, y1 - v * hu, w - 1, v * hu); }); }); });
      if (st.vr > 0){ ctx.save(); ctx.globalAlpha = st.vr; D.line(ctx, [[X(pv), yh - 3], [X(pv), 610 - 26]], D.GREEN, 2.6); D.fit(ctx, ["vraie proportion : " + D.pc(pv, 1)], D.clamp(X(pv), 110, W - 110), yb + 18, W - 60, {s: 14, w: 800, c: D.GREEN}); ctx.restore(); } else D.T(ctx, "part de sportifs trouvée", X(0.5) - 20, yb + 18, {s: 13.5, w: 800});
      V.end();
      ro.set(0, !on || t >= T0.t ? D.pc(pv, 1) : "—"); ro.set(1, E.length ? D.pc(mm, 1) : "—"); ro.set(2, E.length > 1 && !enc ? (mm - pv < 0 ? "−" : "+") + D.fx(Math.abs(mm - pv) * 100, 1) + " pt" : "—"); ro.set(3, E.length > 1 ? D.fx(sd * 100, 1) + " pt" : "—");
      if (on) nt("Données fictives. Dans la démo, les tirages sont toujours les mêmes, choisis pour être représentatifs : le premier sondage de chaque méthode tombe tout près de sa moyenne. Au hasard, un sondage de 40 personnes s'en écarte de 5 à 6 points en moyenne. Après la démo, tes sondages sont vraiment tirés au hasard, et deux autres méthodes s'ajoutent.");
      else if (enc || !E.length) nt("Une ligne du bas = une méthode : clique dessus pour faire un sondage. « ± » : l'écart-type des sondages, en points de pourcentage. Données fictives.");
      else { var bi = mm - pv, gros = E.length >= 100 && Math.abs(bi) > 0.04; nt((E.length < 2 ? "Un seul sondage ne dit pas si la méthode est biaisée : refais-le 200 fois." : E.length < 100 ? "Avec " + E.length + " sondages, la moyenne bouge encore : lance-en 200 pour juger la méthode." : m === "conv" ? (gros ? "Les sondages sont centrés à " + D.pc(mm, 1) + " au lieu de " + D.pc(pv, 1) + " : biais d'environ " + D.fx(bi * 100, 1).replace("−", "− ") + " points. Augmenter n les resserre, sans les recentrer." : "Placé ici, l'enquêteur tombe à peu près juste, par chance : sans connaître la vraie valeur, tu ne pourrais pas le savoir.") : m === "syst" ? "Pas de 25 = longueur d'une rue : on interroge toujours le même numéro, donc 16 personnes toutes proches ou toutes éloignées de la salle. Pas de biais en moyenne, mais une dispersion énorme." : m === "grap" ? "Sans biais. Chaque rue entière couvre toutes les distances à la salle, mais les rues diffèrent entre elles : la dispersion dépend de ces différences." : "Tirage au sort : pas de biais, les sondages se dispersent autour de la vraie proportion, d'autant moins que n est grand. Tirage sans remise dans 400 habitants : un peu moins dispersé que la formule du cours.") + " Données fictives.", gros ? "bad" : "ok"); }
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); st.xe = 0; }
      else { st.ck += dt; if (st.file > 0){ st.wake = Math.max(st.wake, 1); g = Math.min(st.file, Math.max(1, Math.round(dt * 130))); st.file -= g; while (g--) ajoute(me.value, part(tirage(me.value, n.value, Math.random, st.pos))); if (st.T - (st.tz || 0) > 0.22 || !st.file){ st.tz = st.T; st.cur = tirage(me.value, n.value, Math.random, st.pos); st.du = me.value; st.ck = 9; } } st.xe += (st.pos - st.xe) * Math.min(1, dt * 14); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();

/* 4 ---------------------------------------------------------------- */
(function(){
var D = LX;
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
})();
})();
