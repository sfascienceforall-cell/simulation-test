/* refonte vague 7 (29/12/2026) : l'urne se vide sous les yeux ; les urnes sont les nœuds de l'arbre, on multiplie en descendant, on additionne les feuilles ; puis 500 paires tombent dans l'arbre */
var RG = "#c8372d", BL = "#1a5fa8";
SFA.sim({
  id: "us-c02-arbre", ch: "c02", tag: "Arbre",
  titre: "Arbre de probabilités : avec ou sans remise",
  resume: "Deux boules tirées d'une urne : le contenu de l'urne change après le premier tirage, l'arbre se construit, puis 500 tirages le vérifient.",
  but: "Clique une boule de l'urne pour la tirer, puis une boule de l'urne suivante : ta paire descend l'arbre. Clique une paire du bas pour revoir son calcul. Tire 500 paires et compare la fréquence observée au résultat du calcul.",
  aRetenir: "Le long d'un chemin, on multiplie les probabilités conditionnelles ; entre chemins, on additionne. Sans remise, la 2e probabilité dépend du 1er résultat.",
  piege: "Sans remise, la probabilité que la 2e boule soit rouge vaut quand même R/(R + B) tant qu'on n'a pas regardé la 1re : par symétrie, l'ordre ne compte pas.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 30, NB = 500;
    var R = k.slider("Boules rouges R", 1, 10, 1, 5, "", neuf), B = k.slider("Boules bleues B", 1, 10, 1, 3, "", neuf);
    var rem = k.toggle("Avec remise", false, neuf);
    k.button("Tirer 1 paire", function(){ libre(); lance(); }, true); k.button("Tirer 500 paires", function(){ libre(); flot(NB); }); k.button("Effacer", neuf);
    var demo = D.demo(k, start);
    var ro = k.readouts(["P(2 rouges)", "P(1 de chaque)", "P(2 bleues)", "P(2e rouge)"]), nt = D.note(k);
    /* g : croissance de l'arbre (0 à 4) ; p1, p2 : premier et second tirage en cours ; sel : chemin mis en avant ; cnt : paires observées */
    var st = {g: 4, sel: "", som: 0, cnt: {RR: 0, RB: 0, BR: 0, BB: 0}, tot: 0, fl: [], pas: null, ka: 0, T: 0, wake: 7, alea: Math.random, main: ""};
    function libre(){ demo.stop(); st.g = 4; st.ka = 0; st.som = 0; st.fl = st.fl.filter(function(f){ return f.libre; }); if (st.pas && !st.pas.libre) st.pas = null; }
    function neuf(){ libre(); st.cnt = {RR: 0, RB: 0, BR: 0, BB: 0}; st.tot = 0; st.fl = []; st.pas = null; st.sel = ""; st.main = ""; }
    /* contenu des urnes : racine, après une rouge, après une bleue */
    function U(q){ var r = R.value, b = B.value, w = rem.value; return q === "" ? [r, b] : q === "R" ? [w ? r : r - 1, b] : [r, w ? b : b - 1]; }
    function pr(q, x){ var u = U(q); return (x === "R" ? u[0] : u[1]) / (u[0] + u[1]); }
    function P2(x){ return pr("", x[0]) * pr(x[0], x[1]); }
    function hasard(q){ var u = U(q); return st.alea() * (u[0] + u[1]) < u[0] ? "R" : "B"; }
    function fr(q, x){ var u = U(q); return [String(x === "R" ? u[0] : u[1]), String(u[0] + u[1])]; }
    function lance(){ st.pas = {libre: 1, x: "", y: "", t: 0}; st.pas.x = hasard(""); st.pas.y = hasard(st.pas.x); st.main = ""; st.sel = ""; }
    /* pluie de m paires : chacune descend le long de son chemin, tirée au hasard */
    function flot(m){ st.main = ""; st.pas = null; var i, t0 = st.T, d = 3.4; for (i = 0; i < m; i++){ var x = hasard(""), y = hasard(x); st.fl.push({x: x, y: y, t0: t0 + d * i / m, j: st.alea(), libre: 1}); } st.sel = ""; }
    /* ---- démo ---- */
    var L4 = ["RR", "RB", "BR", "BB"], DF = null;
    function prep(){ var r = ST.rng(44), o = st.alea, i; st.alea = r; DF = []; for (i = 0; i < NB; i++){ var x = hasard(""), y = hasard(x); DF.push({x: x, y: y, t0: 20.2 + 4.7 * i / NB, j: r()}); } st.alea = o; }
    function start(){ st.cnt = {RR: 0, RB: 0, BR: 0, BB: 0}; st.tot = 0; st.fl = []; st.pas = null; st.main = ""; R.set(5); B.set(3); rem.set(false); if (!DF) prep(); drive(0); }
    function drive(t){ var K = [[0, 0], [1.9, 0], [2.6, 1], [5.4, 1], [6.2, 2], [11.4, 2], [12.4, 4]], i; st.g = 4; for (i = 1; i < K.length; i++) if (t < K[i][0]){ st.g = D.lerp(K[i - 1][1], K[i][1], D.u(t, K[i - 1][0], K[i][0])); break; }
      st.sel = t > 8.4 && t < 11.5 ? "RR" : t > 15.6 && t < 19.8 ? "1" : ""; st.som = 0;
      st.ka = 1 - D.ease(D.u(t, 11.6, 12.4)); st.pas = t < 11.5 ? {x: "R", y: "R", t: t < 5.8 ? Math.min(1, D.u(t, 0.9, 1.7) * 0.35 + D.u(t, 2, 3.4) * 0.65) : 1 + Math.min(1, D.u(t, 5.8, 6.4) * 0.35 + D.u(t, 6.5, 7.9) * 0.65)} : null;
      st.fl = []; st.cnt = {RR: 0, RB: 0, BR: 0, BB: 0}; st.tot = 0; if (t > 20.2) DF.forEach(function(f){ if (t >= f.t0 + 1){ st.cnt[f.x + f.y]++; st.tot++; } else if (t >= f.t0) st.fl.push({x: f.x, y: f.y, j: f.j, u: t - f.t0}); }); }
    function titre(t){ var ob = DF.filter(function(f){ return f.x + f.y === "RR"; }).length; return D.titre(t, [[0, "Deux rouges d'affilée ?", ["on tire 2 boules, sans remettre la première", "2 boules, sans remise"]],
        [2, [["1er tirage : 5 rouges sur 8", RG]], ["la boule rouge sort de l'urne et n'y revient pas", "la rouge sort et n'y revient pas"]],
        [5.6, [["2e tirage : 4 rouges sur 7", RG]], ["l'urne a changé : la probabilité aussi", "l'urne a changé"]],
        [8.4, [["P(2 rouges) ≈ " + D.pc(P2("RR"), 1), RG]], ["le long du chemin, on multiplie : 5/8 × 4/7 = 20/56 = 5/14", "on multiplie : 5/8 × 4/7 = 20/56 = 5/14", "5/8 × 4/7 = 20/56 = 5/14"]],
        [11.6, "Et si la 1re est bleue ?", ["il reste 5 rouges sur 7 : l'autre moitié de l'arbre", "il reste 5 rouges sur 7"]],
        [15.4, ["P(1 de chaque) ≈ " + D.pc(P2("RB") + P2("BR"), 1)][0], ["entre chemins, on additionne : 15/56 + 15/56", "on additionne : 15/56 + 15/56"]],
        [19.8, "On vérifie : 500 paires", ["chaque point est une paire tirée au hasard", "un point = une paire tirée"]],
        [25.9, [["2 rouges : " + ob + " fois sur 500", RG]], ["soit " + D.pc(ob / NB, 1) + " ; calcul : " + D.pc(P2("RR"), 1) + ", l'écart vient du hasard", D.pc(ob / NB, 1) + " observé, " + D.pc(P2("RR"), 1) + " calculé"]]]); }
    /* ---- gestes ---- */
    function vise(p){ var o = null; (G.b || []).forEach(function(b){ if (Math.hypot(p.x - b[0], p.y - b[1]) < Math.max(b[2] + 2, 9) && (!o || Math.hypot(p.x - b[0], p.y - b[1]) < o[5])) o = [b[0], b[1], b[2], b[3], b[4], Math.hypot(p.x - b[0], p.y - b[1])]; }); if (o) return {q: o[3], x: o[4]}; for (var i = 0; i < 4; i++) if (G.f && D.inBox(G.f[i], p)) return {f: L4[i]}; return null; }
    c.pointer(function(type, q){ var p = V.pt(q), h = vise(p); if (type === "move"){ c.cv.style.cursor = h ? "pointer" : "default"; return; } st.wake = 7; if (type !== "down" || !h) return; libre();
      if (h.f){ st.sel = st.sel === h.f ? "" : h.f; st.main = ""; st.pas = null; }
      else if (h.q === ""){ st.pas = {libre: 1, x: h.x, y: "", t: 0}; st.main = h.x; st.sel = ""; }
      else { st.pas = {libre: 1, x: h.q, y: h.x, t: 1}; st.main = ""; st.sel = ""; } k.redraw(); });
    /* ---- dessin ---- */
    function boule(ctx, x, y, r, t, al){ D.raw(ctx, function(){ var cb = D.nt(ctx, t === "R" ? RG : BL); ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.1, r * 1.25, [[0, D.shade(cb, 0.62)], [0.45, cb], [1, D.shade(cb, -0.35)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }); }
    function bocal(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x - w * 0.36, y - h); ctx.lineTo(x - w * 0.36, y - h * 0.9); ctx.bezierCurveTo(x - w * 0.5, y - h * 0.82, x - w * 0.5, y - h * 0.7, x - w * 0.5, y - h * 0.6); ctx.lineTo(x - w * 0.5, y - 9); ctx.quadraticCurveTo(x - w * 0.5, y, x - w * 0.5 + 9, y); ctx.lineTo(x + w * 0.5 - 9, y); ctx.quadraticCurveTo(x + w * 0.5, y, x + w * 0.5, y - 9); ctx.lineTo(x + w * 0.5, y - h * 0.6); ctx.bezierCurveTo(x + w * 0.5, y - h * 0.7, x + w * 0.5, y - h * 0.82, x + w * 0.36, y - h * 0.9); ctx.lineTo(x + w * 0.36, y - h); }
    /* bocal de verre : (x, y) = milieu du fond, w × h ; q = nom du nœud ; moins = couleur d'une boule qui vient d'en sortir */
    function urne(ctx, x, y, w, h, q, al, moins, act){ var u = U(q).slice(), dk = D.dk(ctx), n, i, L = [], r, lig, par; n = u[0] + u[1]; r = w * (n > 14 ? 0.072 : n > 10 ? 0.08 : n > 8 ? 0.089 : 0.1); par = Math.floor((w - 10) / (2 * r + 0.6));
      ctx.save(); ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.16)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; } bocal(ctx, x, y, w, h); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "#22324d"], [0.5, "#1b2940"], [1, "#22324d"]] : [[0, "#dfe9f4"], [0.45, "#f8fbfe"], [1, "#d8e4f0"]]); ctx.fill(); ctx.restore(); });
      D.raw(ctx, function(){ D.line(ctx, [[x - w * 0.43, y - h * 0.56], [x - w * 0.43, y - h * 0.2]], "rgba(255,255,255," + (dk ? 0.2 : 0.85) + ")", 3); });
      /* boules mélangées de façon régulière, en rangées décalées ; celle qui vient de sortir laisse un rond pointillé, pour qu'on puisse encore compter */
      for (i = 0; i < n; i++) L.push(Math.floor((i + 1) * u[1] / n) > Math.floor(i * u[1] / n) ? "B" : "R"); var kx = moins ? L.lastIndexOf(moins) : -1, py = y - 4 - r, row = 0, j = 0; for (i = 0; i < n; i++){ lig = par - (row % 2); var reste = Math.min(lig, n - (i - j)), bx = x - ((row ? lig : reste) - 1) * (r + 0.3) + (j + (row ? Math.floor((lig - reste) / 2) : 0)) * (2 * r + 0.6), by = py - row * r * 1.78 + (act ? Math.sin(st.T * 7 + i * 1.7) * 0.9 : 0); if (L[i] !== "x" && i === (moins ? kx : L.lastIndexOf("R"))) G.trou[q + (moins || "R")] = [bx, by]; if (i === kx){ ctx.save(); ctx.strokeStyle = moins === "R" ? RG : BL; ctx.lineWidth = 1.8; ctx.setLineDash([3.2, 3]); ctx.beginPath(); ctx.arc(bx, by, r - 1, 0, 6.2832); ctx.stroke(); ctx.restore(); } else { boule(ctx, bx, by, r, L[i]); G.b.push([bx, by, r, q, L[i]]); } if (++j >= reste){ j = 0; row++; } }
      D.raw(ctx, function(){ bocal(ctx, x, y, w, h); ctx.strokeStyle = dk ? "#7f97bd" : "#8ba3bf"; ctx.lineWidth = 2; ctx.stroke(); D.line(ctx, [[x - w * 0.4, y - h], [x + w * 0.4, y - h]], dk ? "#9fb4d6" : "#8ba3bf", 3.4); }); ctx.restore(); return r; }
    function pz(p){ return p ? D.pc(p, 1) : "0 %"; }
    function frac(ctx, f, x, y, s, col, al){ ctx.save(); ctx.globalAlpha *= al; D.eq(ctx, [{f: f}], x, y, {s: s, c: col, a: "center"}); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, g = st.g, tot = st.tot, a = D.ease; G.b = []; G.f = []; G.trou = {};
      /* ---- bandeau ---- */
      var nn = R.value + B.value, w = rem.value, d = w ? nn * nn : nn * (nn - 1), noms = {RR: "2 rouges", RB: "rouge puis bleue", BR: "bleue puis rouge", BB: "2 bleues"};
      function nx(q, x){ return +fr(q, x)[0]; } function num(l){ return nx("", l[0]) * nx(l[0], l[1]); }
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (st.sel){ D.head(ctx, W, [[noms[st.sel] + " : ", D.INK], [pz(P2(st.sel)), st.sel === "RR" ? RG : st.sel === "BB" ? BL : D.INK]], ["on multiplie : " + fr("", st.sel[0]).join("/") + " × " + fr(st.sel[0], st.sel[1]).join("/") + " = " + (num(st.sel) ? num(st.sel) + "/" + d : "0")]); }
      else if (st.main) D.head(ctx, W, "1re boule : " + (st.main === "R" ? "rouge" : "bleue"), ["clique maintenant une boule de l'urne suivante", "clique une boule de l'urne suivante"]);
      else if (tot >= 20) D.head(ctx, W, [["2 rouges : ", D.INK], [D.pc(st.cnt.RR / tot, 1), RG], [" observé", D.INK]], ["sur " + D.fx(tot, 0) + " paires ; le calcul donne " + pz(P2("RR")), D.fx(tot, 0) + " paires ; calcul : " + pz(P2("RR"))]);
      else D.head(ctx, W, [["P(2 rouges) = " + (num("RR") ? num("RR") + "/" + d : "0"), RG]], [(w ? "avec" : "sans") + " remise : clique une boule de l'urne", (w ? "avec" : "sans") + " remise : clique une boule"]);
      /* ---- arbre : trois urnes et quatre paires ---- */
      var y0 = 90, ka = st.ka, le = function(p, q){ return D.lerp(p, q, ka); }, hA = le(344, 462), xr = W / 2, dx = (W - 20) / 4, x1 = [10 + dx, W - 10 - dx], xf = [0, 1, 2, 3].map(function(j){ return 10 + dx * (j + 0.5); }), uw = mob ? le(110, 132) : le(130, 166), uh = mob ? le(78, 100) : le(88, 120), nw = mob ? le(86, 90) : le(102, 126), nh = mob ? le(66, 82) : le(73, 96), yr = y0 + 22 + uh, yn = y0 + le(234, 310), yf = y0 + le(302, 408); D.card(ctx, 10, y0, W - 20, hA);
      var fin = a(D.u(g, 0, 1)), g2 = a(D.u(g, 1, 2)), g3 = a(D.u(g, 2, 3)), g4 = a(D.u(g, 3, 4)), sel = st.sel; if (!on) fin = g2 = g3 = g4 = 1;
      function fort(l){ return !sel || sel === l || sel === "1" && l[0] !== l[1]; } function fort1(x){ return !sel || sel === "1" || sel[0] === x; }
      var pA = [xr, yr + 2], pN = [[x1[0], yn - nh - 5], [x1[1], yn - nh - 5]];
      function br(p, q, u, col, on1, p0){ if (u <= 0) return; ctx.save(); if (!on1) ctx.globalAlpha = 0.3; D.line(ctx, [p, [D.lerp(p[0], q[0], u), D.lerp(p[1], q[1], u)]], p0 ? col : D.MUT, on1 && sel ? 4.6 : 3, p0 ? null : [4, 5]); ctx.restore(); }
      /* esquisse de l'arbre pas encore parcouru */
      if (on && g < 4){ ctx.save(); ctx.globalAlpha = 0.5; [0, 1].forEach(function(j){ var u = j ? g3 : fin; if (u < 1) D.line(ctx, [pA, pN[j]], "#a9b6c7", 1.6, [4, 5]); if (u <= 0){ D.raw(ctx, function(){ bocal(ctx, x1[j], yn, nw, nh); ctx.strokeStyle = dk ? "#4c6187" : "#a9b6c7"; ctx.lineWidth = 1.5; ctx.stroke(); }); } }); L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4; if (u < 1) D.line(ctx, [[x1[j >> 1], yn + 2], [xf[j], yf - 14]], "#a9b6c7", 1.6, [4, 5]); }); ctx.restore(); }
      br(pA, pN[0], fin, RG, fort1("R"), 1); br(pA, pN[1], g3, BL, fort1("B"), 1);
      var bas = [[xf[0], yf - 14], [xf[1], yf - 14], [xf[2], yf - 14], [xf[3], yf - 14]]; L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4; br([x1[j >> 1], yn + 2], bas[j], u, l[1] === "R" ? RG : BL, fort(l), P2(l) > 0); });
      /* paires qui descendent */
      var ps = st.fl.filter(function(f){ return f.u != null || st.T >= f.t0; }); D.raw(ctx, function(){ ps.forEach(function(f){ var u = f.u != null ? f.u : st.T - f.t0, j = L4.indexOf(f.x + f.y), n1 = f.x === "R" ? 0 : 1, e = (f.j - 0.5) * 12, x, y, v; if (u < 0.5){ v = u / 0.5; x = D.lerp(pA[0], pN[n1][0], v) + e; y = D.lerp(pA[1], pN[n1][1], v); } else { v = D.u(u, 0.5, 1); x = D.lerp(x1[n1], bas[j][0], v) + e; y = D.lerp(yn, bas[j][1], v); } D.disc(ctx, x, y, 2.7, D.nt(ctx, (u < 0.5 ? f.x : f.y) === "R" ? RG : BL)); }); });
      /* urnes */
      var ps1 = st.pas, sort1 = ps1 && ps1.t > 0 && (ps1.t < 1 || !w && (on || ps1.libre)) ? ps1.x : "", sort2 = ps1 && ps1.t > 1 && ps1.y ? ps1.y : "";  urne(ctx, xr, yr, uw, uh, "", 1, sort1, on && t < 1.6 || ps1 && ps1.t > 0 && ps1.t < 0.35);
      if (fin > 0) urne(ctx, x1[0], yn, nw, nh, "R", (fort1("R") ? 1 : 0.35) * fin, ps1 && ps1.x === "R" ? sort2 : "", false); if (g3 > 0) urne(ctx, x1[1], yn, nw, nh, "B", (fort1("B") ? 1 : 0.35) * g3, ps1 && ps1.x === "B" ? sort2 : "", false);
      D.T(ctx, "2e tirage", xr, yn - nh * 0.42, {s: mob ? 12.4 : 13.5, w: 800, c: D.MUT});
      if (!mob || W > 380){ D.fit(ctx, [w ? "avec remise" : "sans remise"], W - 22, y0 + 18, 100, {s: 13.5, w: 800, c: D.MUT, a: "right"}); } else D.T(ctx, w ? "avec" : "sans", W - 22, y0 + 16, {s: 13, w: 800, c: D.MUT, a: "right"}), D.T(ctx, "remise", W - 22, y0 + 32, {s: 13, w: 800, c: D.MUT, a: "right"}); D.T(ctx, "1er tirage", 22, y0 + 18, {s: 13.5, w: 800, c: D.MUT, a: "left"});
      /* fractions sur les branches */
      var fs = mob ? le(15.5, 18) : le(17.5, 21); function pose(p, q, v){ var ax = q[0] - p[0], ay = q[1] - p[1], L = Math.hypot(ax, ay), sx = ax < 0 ? -1 : 1, nx = sx * ay / L, ny = -Math.abs(ax) / L, e = Math.abs(nx) * fs * 0.45 + Math.abs(ny) * fs * 1.12 + 6; return [p[0] + ax * v + nx * e, p[1] + ay * v + ny * e]; }
      var m0 = pose(pA, pN[0], 0.7), m1 = pose(pA, pN[1], 0.7); if (fin > 0) frac(ctx, fr("", "R"), m0[0], m0[1], fs, RG, fin * (fort1("R") ? 1 : 0.35)); if (g3 > 0) frac(ctx, fr("", "B"), m1[0], m1[1], fs, BL, g3 * (fort1("B") ? 1 : 0.35));
      L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4, q = pose([x1[j >> 1], yn + 2], bas[j], le(0.74, 0.62)); if (on && j === 0) u *= D.u(t, 7.5, 8);   /* la fraction s'écrit quand la boule est passée */ var pq = st.pas; if (!on && pq && pq.t > 1.3 && pq.t < 2 && pq.x + pq.y === l) u = 0; if (u > 0.3) frac(ctx, fr(l[0], l[1]), q[0], q[1], fs - 1, l[1] === "R" ? RG : BL, D.u(u, 0.3, 1) * (fort(l) ? 1 : 0.35)); });
      /* paires du bas */
      var rb = mob ? le(8, 9) : le(9.5, 12); L4.forEach(function(l, j){ var u = j === 0 ? g2 : j === 1 ? g3 : g4; G.f.push([xf[j] - dx / 2 + 2, yf - 14, xf[j] + dx / 2 - 2, 608]); if (u < 0.9 || on && j === 0 && t < 8.35) return; ctx.save(); if (!fort(l)) ctx.globalAlpha = 0.3; boule(ctx, xf[j] - rb - 1, yf, rb, l[0]); boule(ctx, xf[j] + rb + 1, yf, rb, l[1]); ctx.restore();
        if (!on || j === 0 && t > 8.4 || j > 0 && t > 13.2) D.fit(ctx, [num(l) ? num(l) + "/" + d : "0"], xf[j], yf + le(26, 31), dx - 8, {s: le(16, 18), w: 800, c: fort(l) ? D.INK : D.MUT}); });
      /* boule tirée */
      if (ps1 && ps1.t > 0.01){ var tt = ps1.t, n1 = ps1.x === "R" ? 0 : 1, sg = n1 ? 1 : -1, r1 = mob ? 10 : 12.5, cote = [x1[n1] + sg * (nw / 2 + r1 + 3), yn - r1], q0, v, haut0 = yr - uh - 12, j2 = L4.indexOf(ps1.x + (ps1.y || "R")), s2 = j2 % 2 ? 1 : -1;
        /* 1re boule : sort par le haut, puis se pose à côté de l'urne suivante (ou y retombe : avec remise) */
        var h1 = G.trou[ps1.x] || [xr, yr - 20], h2 = G.trou[ps1.x + ps1.y] || [x1[n1], yn - 18]; if (tt <= 0.35) q0 = [D.lerp(h1[0], xr, a(tt / 0.35)), D.lerp(h1[1], haut0, a(tt / 0.35))]; else if (tt <= 1){ v = a((tt - 0.35) / 0.65); q0 = w ? [D.lerp(xr, x1[n1], v) + sg * Math.sin(v * Math.PI) * 30, D.lerp(haut0, yn - nh * 0.55, v)] : [D.lerp(xr, cote[0], v) + sg * Math.sin(v * Math.PI) * 26, D.lerp(haut0, cote[1], v)]; } else if (!w){ v = a(D.u(tt, 1.1, 1.75)); q0 = [D.lerp(cote[0], xf[j2] - rb - 1, v), D.lerp(cote[1], yf, v)]; }
        if (q0) boule(ctx, q0[0], q0[1], D.lerp(r1, rb, D.u(tt, 1.1, 1.75)), ps1.x, w ? 1 - D.u(tt, 0.85, 1) : 1);
        if (tt > 1 && ps1.y){ v = tt - 1; q0 = v < 0.35 ? [D.lerp(h2[0], x1[n1], a(v / 0.35)), D.lerp(h2[1], yn - nh - 12, a(v / 0.35))] : [D.lerp(x1[n1], xf[j2] + rb + 1, a((v - 0.35) / 0.65)) + Math.sin(a((v - 0.35) / 0.65) * Math.PI) * s2 * (mob ? 44 : 64), D.lerp(yn - nh - 12, yf, a((v - 0.35) / 0.65))]; boule(ctx, q0[0], q0[1], D.lerp(r1, rb, D.u(v, 0.5, 1)), ps1.y); } }
      /* ---- fréquences observées et probabilités ---- */
      var yb = y0 + hA + 8, hb = 610 - yb, obs = tot >= 20, vis = on ? D.u(t, 13.2, 13.8) : 1, mxp = Math.max(0.01, P2("RR"), P2("RB"), P2("BR"), P2("BB")), fmx = obs ? Math.max(st.cnt.RR, st.cnt.RB, st.cnt.BR, st.cnt.BB) / tot : 0, ech = Math.max(mxp * 1.12, on || st.fl.length ? 0 : fmx), lg = D.tw(ctx, "observé 88,8 %", mob ? 12.4 : 13, 800) <= dx - 8, base = 610 - 44, H0 = base - yb - 38, bz = on ? D.u(t, 12.1, 12.5) : 1; D.card(ctx, 10, yb, W - 20, hb);
      var lgd = [[D.fx(on ? NB : tot, 0) + " paires : ", D.INK], ["observé (barres)", D.OTX], [", calcul (trait)", D.INK]]; if (D.segW(ctx, lgd, 13) > W - 44) lgd = [["observé (barres)", D.OTX], [", calcul (trait)", D.INK]];
      if (!lg && obs) D.seg(ctx, lgd, 22, yb + 17, 13, "left"); else D.fit(ctx, on && t < 8.4 ? ["quatre paires possibles : quelle probabilité ?", "quatre paires : quelle probabilité ?"] : on && t < 13.2 ? ["et les trois autres paires ?"] : on && tot < NB && t > 20 ? ["500 paires : barres = observé, trait = calcul", "barres = observé, trait = calcul"] : tot && !obs && !st.fl.length ? [tot > 1 ? "tes " + tot + " paires : tires-en plus pour comparer" : "ta 1re paire : tires-en plus pour comparer", tot > 1 ? tot + " paires : tires-en plus" : "1 paire : tires-en plus"] : tot ? ["sur " + D.fx(tot, 0) + " paires : barres = observé, trait = calcul", D.fx(tot, 0) + " paires (barres), calcul (trait)"] : ["probabilité calculée de chaque paire", "probabilité de chaque paire"], 22, yb + D.lerp(17, 25, ka), W - 44, {s: 13.5, w: 800, a: "left"});
      if (bz > 0){ ctx.save(); ctx.globalAlpha = bz; D.raw(ctx, function(){ D.line(ctx, [[20, base], [W - 20, base]], dk ? "#8a97aa" : "#5f6b7a", 1.5); }); ctx.restore();
      L4.forEach(function(l, j){ var p = P2(l), v = on && j === 0 ? 1 : vis, bw = Math.min(44, dx * 0.5), yy = base - p / ech * H0, f = obs ? st.cnt[l] / tot : 0, x = xf[j], al = bz * (fort(l) ? 1 : 0.35), hh = Math.min(f / ech * H0, H0 + 6), s2 = 12.5; if (v < 0.5){ ctx.save(); ctx.globalAlpha = bz * (1 - 2 * v); D.T(ctx, "?", x, base - 24, {s: 22, w: 800, c: D.MUT}); boule(ctx, x - 8, base + 15, 7, l[0]); boule(ctx, x + 8, base + 15, 7, l[1]); ctx.restore(); } v = D.u(v, 0.5, 1); if (v <= 0) return; ctx.save(); ctx.globalAlpha = v * al;
        D.raw(ctx, function(){ var c1 = D.nt(ctx, l[0] === "R" ? RG : BL), c2 = D.nt(ctx, l[1] === "R" ? RG : BL); [[yy, obs ? 0.1 : 0.24], [base - hh, 0.78]].forEach(function(z){ ctx.save(); ctx.globalAlpha *= z[1]; ctx.fillStyle = c1; ctx.fillRect(x - bw / 2, z[0], c1 === c2 ? bw : bw / 2, base - z[0]); if (c1 !== c2){ ctx.fillStyle = c2; ctx.fillRect(x, z[0], bw / 2, base - z[0]); } ctx.restore(); }); });
        D.line(ctx, [[x - bw / 2 - 9, yy], [x + bw / 2 + 9, yy]], D.INK, 2.8); if (tot && !obs && !on && !st.fl.length && st.cnt[l]) D.T(ctx, "× " + st.cnt[l], x, Math.min(yy - 12, base - 14), {s: 15, w: 800, c: D.OTX, halo: true});
        /* deux nombres distincts : le calcul, et ce qu'on a observé */
        var pt = p ? D.pc(p, 1) : "0 %"; if (obs){ D.fit(ctx, [(lg ? "observé " : "") + D.pc(f, 1)], x, base + 14, dx - 8, {s: lg ? s2 : 14, w: 800, c: D.OTX}); D.fit(ctx, [(lg ? "calcul " : "") + pt], x, base + 31, dx - 8, {s: lg ? s2 : 14, w: 800}); } else D.fit(ctx, [(lg ? "calcul " : "") + pt], x, base + 17, dx - 8, {s: lg ? s2 + 0.8 : 14, w: 800}); ctx.restore(); }); }
      V.end();
      function cas(i, v, t1){ ro.set(i, on && t < t1 ? "?" : v); } cas(0, D.fx(P2("RR"), 4), 8.4); cas(1, D.fx(P2("RB") + P2("BR"), 4), 15.4); cas(2, D.fx(P2("BB"), 4), 13.8); cas(3, D.fx(P2("RR") + P2("BR"), 4), 15.4);   /* la démo ne donne pas la réponse avant son titre */
      var u1 = U("R"), u2 = U("B"); nt((on && t < 15.4 ? "Sans remise : la première boule n'est pas remise dans l'urne, qui n'a donc plus le même contenu au 2e tirage. Les deux tirages sont dépendants." : w ? "Avec remise : la boule tirée est remise dans l'urne, les deux tirages sont indépendants et les urnes du 2e étage sont identiques. P(2 rouges) = (" + fr("", "R").join("/") + ")²" + D.sg(P2("RR"), 4) + D.nz(P2("RR"), 4) + "." : "Sans remise : après une rouge, il reste " + u1[0] + " rouge" + (u1[0] > 1 ? "s" : "") + " sur " + (u1[0] + u1[1]) + " ; après une bleue, " + u2[0] + " sur " + (u2[0] + u2[1]) + ". Les tirages sont dépendants. Pourtant P(2e rouge) = " + fr("", "R").join("/") + D.sg(P2("RR") + P2("BR"), 3) + D.fx(P2("RR") + P2("BR"), 3) + ", comme au 1er tirage.") + (on ? " Dans la démo, les 500 tirages sont toujours les mêmes ; quand tu cliques, ils sont vraiment au hasard : un écart d'un ou deux points avec le calcul est normal, parfois un peu plus." : ""), w ? "ok" : "");
    }
    prep(); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), p = st.pas; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { if (p && p.libre){ st.wake = Math.max(st.wake, 0.5); p.t += dt / 1.1; if (p.t >= 1 && !p.y) p.t = 1; else if (p.t >= 2){ var l = p.x + p.y; st.cnt[l]++; st.tot++; st.pas = null; st.sel = st.tot < 30 && !st.fl.length ? l : ""; } }
        if (st.fl.length){ st.wake = Math.max(st.wake, 0.5); st.fl = st.fl.filter(function(f){ if (st.T - f.t0 < 1) return true; st.cnt[f.x + f.y]++; st.tot++; return false; }); } }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
