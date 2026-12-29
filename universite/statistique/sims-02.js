/* Biostatistique BA1 · chapitre 2 : probabilités */
(function(){
var P = SFA.draw.palette, F = SFA.fmt, ST = SFA.st;
var rng = ST.rng;
function frac(num, den){ return num + "/" + den; }

/* 1 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c02-frequence", ch: "c02", tag: "Loi des grands nombres",
  titre: "La fréquence se stabilise : jusqu'à quand les écarts durent-ils ?",
  resume: "Lance des essais de probabilité p : sept séries en parallèle, la fréquence converge, lentement et sans monotonie.",
  but: "Choisis p (par exemple la probabilité qu'un traitement guérisse) et lance l'animation : la série en rouge est la tienne, les six autres montrent que chaque série a sa propre trajectoire.",
  aRetenir: "La fréquence relative tend vers p quand n grandit (loi des grands nombres). Les fluctuations sont de l'ordre de √(p(1−p)/n) : 100 fois plus d'essais pour 10 fois moins d'écart.",
  piege: "La loi des grands nombres ne « rattrape » pas les écarts passés : après une série de succès, la probabilité du prochain essai reste p.",
  build: function(k, S){
    var c = ST.canvas(k, 330, .85, 460), N = 5000, NR = 7, runs, last, acc = 0, streak, bestStreak;
    function reset(){ runs = []; for (var i = 0; i < NR; i++) runs.push([0]); last = []; streak = 0; bestStreak = 0; acc = 0; }
    reset();
    var p = k.slider("Probabilité p de succès", 0.05, 0.95, 0.05, 0.3, "", function(){ reset(); });
    var speed = k.seg("Vitesse", [[15, "lent"], [150, "normal"], [1500, "rapide"]], 150);
    function step(m){ var pv = p.value;
      for (var i = 0; i < m && runs[0].length <= N; i++){
        runs.forEach(function(r, q){ var ok = Math.random() < pv ? 1 : 0; r.push(r[r.length - 1] + ok); if (q === 0){ last.push(ok); if (last.length > 60) last.shift(); streak = ok ? streak + 1 : 0; if (streak > bestStreak) bestStreak = streak; } });
      } }
    var ani = k.loop(function(dt){ acc += dt * speed.value; var m = Math.floor(acc); acc -= m; if (m) step(m); if (runs[0].length > N) ani.pause(); k.redraw(); });
    k.button("Lancer / pause", function(){ if (ani.running) ani.pause(); else if (runs[0].length <= N) ani.play(); }, true);
    k.button("+ 10 essais", function(){ step(10); }); k.button("+ 1000", function(){ step(1000); }); k.button("Recommencer", function(){ ani.pause(); reset(); });
    var ro = k.readouts(["Essais n", "Succès", "Fréquence f", "|f − p|"]);
    var nt = k.note("Lance l'animation : chaque série démarre à 0 ou 1 (la fréquence saute) puis se resserre autour de p.", "");
    k.draw(function(){
      c.clear();
      var L = 48, R = 14, T = 14, B = 62, W = c.W, H = c.H, ctx = c.ctx, pv = p.value;
      function X(n){ return L + Math.log(Math.max(1, n)) / Math.log(N) * (W - L - R); }
      function Y(f){ return H - B - f * (H - T - B); }
      ctx.save(); ctx.font = "600 11.5px Mulish, system-ui"; ctx.fillStyle = "#6b7685"; ctx.strokeStyle = P.grid; ctx.textAlign = "right"; ctx.textBaseline = "middle";
      for (var g = 0; g <= 1.0001; g += 0.2){ ctx.beginPath(); ctx.moveTo(L, Math.round(Y(g)) + .5); ctx.lineTo(W - R, Math.round(Y(g)) + .5); ctx.stroke(); ctx.fillText(F(g, 1), L - 7, Y(g)); }
      ctx.textAlign = "center"; ctx.textBaseline = "top";
      [1, 10, 100, 1000, 5000].forEach(function(n){ ctx.beginPath(); ctx.moveTo(Math.round(X(n)) + .5, T); ctx.lineTo(Math.round(X(n)) + .5, H - B); ctx.stroke(); ctx.fillText(n, X(n), H - B + 6); });
      ctx.restore();
      S.draw.text(c, "nombre d'essais n (échelle logarithmique)", W - R, H - B + 28, {size: 11.5, align: "right", color: "#3d4b5f"});
      /* couloir ±2√(p(1−p)/n) */
      ctx.save(); ctx.fillStyle = S.draw.tint(P.mat, .13); ctx.beginPath();
      var n, e, st = 1.12;
      for (n = 1; n <= N; n = Math.ceil(n * st)){ e = 2 * Math.sqrt(pv * (1 - pv) / n); var yy = Y(Math.min(1, pv + e)); if (n === 1) ctx.moveTo(X(n), yy); else ctx.lineTo(X(n), yy); }
      ctx.lineTo(X(N), Y(Math.min(1, pv + 2 * Math.sqrt(pv * (1 - pv) / N))));
      for (n = N; n >= 1; n = Math.floor(n / st)){ e = 2 * Math.sqrt(pv * (1 - pv) / n); ctx.lineTo(X(n), Y(Math.max(0, pv - e))); if (n === 1) break; }
      ctx.closePath(); ctx.fill(); ctx.restore();
      S.draw.line(c, L, Y(pv), W - R, Y(pv), P.ink, 1.5, [6, 4]);
      S.draw.label(c, "p = " + F(pv, 2), W - R - 4, Y(pv) - 12, {color: P.ink, align: "right", size: 11});
      var m = runs[0].length - 1;
      function path(r, col, w){
        var mm = r.length - 1; if (mm < 1) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.beginPath();
        var stp = Math.max(1, Math.floor(mm / 600)); for (var i = 1; i <= mm; i += stp){ var f = r[i] / i; if (i === 1) ctx.moveTo(X(i), Y(f)); else ctx.lineTo(X(i), Y(f)); } ctx.lineTo(X(mm), Y(r[mm] / mm)); ctx.stroke(); ctx.restore(); }
      for (var q = 1; q < NR; q++) path(runs[q], S.draw.tint(P.mat, .5), 1.4);
      path(runs[0], P.red, 2.4);
      if (m >= 1) S.draw.dot(c, X(m), Y(runs[0][m] / m), 5, P.red);
      S.draw.legend(c, [[P.red, "ta série"], [S.draw.tint(P.mat, .7), "6 autres séries"], [S.draw.tint(P.mat, .3), "couloir ± 2 écarts typiques"]], W - R - 4, T + 20, {align: "right"});
      /* bande des 60 derniers essais */
      var ty = H - 20, cw = Math.min(10, (W - L - R) / 60);
      S.draw.text(c, "derniers essais :", L, ty - 11, {size: 10.5, align: "left", color: "#6b7685"});
      last.forEach(function(o, i){ ctx.fillStyle = o ? P.green : S.draw.tint(P.grey, .45); S.draw.rrect(c, L + i * cw, ty - 3, cw - 1.5, 13, 3); ctx.fill(); });
      ro.set(0, m); ro.set(1, m ? runs[0][m] : "—"); ro.set(2, m ? F(runs[0][m] / m, 4) : "—"); ro.set(3, m ? F(Math.abs(runs[0][m] / m - pv), 4) : "—");
      if (m) nt.set("Après " + m + " essais : fréquence " + F(runs[0][m] / m, 3) + " pour p = " + F(pv, 2) + ". Écart typique attendu : " + F(Math.sqrt(pv * (1 - pv) / m), 4) + " (couloir = ± 2 écarts typiques). Plus longue série de succès : " + bestStreak + " — mais le prochain essai reste à p.", "ok");
    });
  }
});

/* 2 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c02-venn", ch: "c02", tag: "Événements",
  titre: "Union, intersection, incompatibles ou indépendants ?",
  resume: "Un carré d'aire 1 découpé en quatre zones : glisse les frontières, lis P(A∪B), P(A|B) et le verdict d'indépendance.",
  but: "Le carré est l'ensemble de tous les cas (aire 1). Glisse la frontière verticale (P(A)) et les deux frontières de B (P(B|A) à gauche, P(B|non A) à droite) : A et B sont indépendants quand les deux frontières sont à la même hauteur.",
  aRetenir: "P(A∪B) = P(A) + P(B) − P(A∩B). Incompatibles : P(A∩B) = 0. Indépendants : P(A∩B) = P(A)·P(B), c'est-à-dire P(B|A) = P(B|non A) : mêmes frontières.",
  piege: "Incompatibles et indépendants sont presque l'opposé : deux événements incompatibles de probabilités non nulles sont dépendants (si A arrive, B n'arrive pas).",
  build: function(k, S){
    var c = ST.canvas(k, 330, .82, 440);
    var pa = k.slider("P(A)", 0.05, 0.95, 0.01, 0.4, ""), b1 = k.slider("P(B | A)", 0, 1, 0.01, 0.5, ""), b0 = k.slider("P(B | non A)", 0, 1, 0.01, 0.5, "");
    k.button("Rendre A et B indépendants", function(){ b0.set(b1.value); }, true);
    k.button("Rendre A et B incompatibles", function(){ b1.set(0); });
    var ro = k.readouts(["P(A∩B)", "P(A∪B)", "P(A|B)", "P(A)·P(B)"]);
    var nt = k.note("", "");
    var lay = {};
    ST.drag(c, function(){ if (!lay.s) return [];
      var s = lay.s, a = pa.value;
      return [{id: "a", x: lay.X0 + a * s, y: lay.Y0 - 2, r: 16}, {id: "b1", x: lay.X0 + a * s / 2, y: lay.Y0 + b1.value * s, r: 16}, {id: "b0", x: lay.X0 + a * s + (1 - a) * s / 2, y: lay.Y0 + b0.value * s, r: 16}]; },
      function(id, p){ var s = lay.s;
        if (id === "a") pa.set(ST.clamp(Math.round((p.x - lay.X0) / s * 100) / 100, .05, .95));
        else if (id === "b1") b1.set(ST.clamp(Math.round((p.y - lay.Y0) / s * 100) / 100, 0, 1));
        else b0.set(ST.clamp(Math.round((p.y - lay.Y0) / s * 100) / 100, 0, 1)); k.redraw(); });
    k.draw(function(){
      c.clear();
      var a = pa.value, x1 = b1.value, x0 = b0.value, pab = a * x1, pb = pab + (1 - a) * x0, pu = a + pb - pab, ctx = c.ctx;
      var s = Math.min(c.W - 70, c.H - 70), X0 = (c.W - s) / 2, Y0 = 26; lay.s = s; lay.X0 = X0; lay.Y0 = Y0;
      var wA = a * s, hA = x1 * s, hN = x0 * s;
      function rect(xx, yy, w, h, col, lab){ ctx.fillStyle = col; ctx.fillRect(xx, yy, w, h); if (lab && w > 44 && h > 17) S.draw.text(c, lab, xx + w / 2, yy + h / 2, {size: 12, color: P.ink}); }
      rect(X0, Y0, wA, hA, S.draw.tint(P.violet, .55), "A∩B  " + F(pab, 2));
      rect(X0, Y0 + hA, wA, s - hA, S.draw.tint(P.mat, .34), "A seul  " + F(a - pab, 2));
      rect(X0 + wA, Y0, s - wA, hN, S.draw.tint(P.orange, .45), "B seul  " + F(pb - pab, 2));
      rect(X0 + wA, Y0 + hN, s - wA, s - hN, S.draw.tint(P.grey, .22), "ni A ni B  " + F(1 - pu, 2));
      /* niveau de B qui rendrait A et B indépendants (colonne non A) */
      S.draw.line(c, X0 + wA, Y0 + hA, X0 + s, Y0 + hA, P.violet, 1.6, [5, 4]);
      ctx.strokeStyle = P.ink; ctx.lineWidth = 2; ctx.strokeRect(X0, Y0, s, s); S.draw.line(c, X0 + wA, Y0, X0 + wA, Y0 + s, P.ink, 2);
      S.draw.label(c, "A  (" + F(a, 2) + ")", X0 + wA / 2, Y0 + s + 18, {color: P.mat, size: 12.5}); S.draw.label(c, "non A  (" + F(1 - a, 2) + ")", X0 + wA + (s - wA) / 2, Y0 + s + 18, {color: "#4a5a6e", size: 12.5});
      S.draw.label(c, "B", X0 - 18, Y0 + (Math.max(hA, hN)) / 2, {color: P.orange, size: 13});
      /* poignées */
      S.draw.dot(c, X0 + wA, Y0 - 2, 8, P.ink); S.draw.dot(c, X0 + wA / 2, Y0 + hA, 8, P.violet); S.draw.dot(c, X0 + wA + (s - wA) / 2, Y0 + hN, 8, P.orange);
      ST.hint(c, "glisse les poignées", c.W - 82, 12, P.mat);
      var indep = Math.abs(pab - a * pb) < 0.0051;
      ro.set(0, F(pab, 3)); ro.set(1, F(pu, 3)); ro.set(2, pb > 0 ? F(pab / pb, 3) : "—"); ro.set(3, F(a * pb, 3));
      if (pab === 0) nt.set("Incompatibles : A et B ne peuvent pas arriver ensemble (la zone violette disparaît). Ils sont dépendants, car P(A|B) = 0 ≠ P(A) = " + F(a, 2) + ".", "warn");
      else if (indep) nt.set("Indépendants : les deux frontières de B sont à la même hauteur, P(A|B) = P(A) = " + F(a, 2) + ". Savoir que B arrive ne change rien à la probabilité de A.", "ok");
      else nt.set("Dépendants : P(A|B) = " + F(pab / pb, 2) + (pab / pb > a ? " > " : " < ") + "P(A) = " + F(a, 2) + " (B " + (pab / pb > a ? "favorise" : "défavorise") + " A). Frontières à des hauteurs différentes : " + F(x1, 2) + " contre " + F(x0, 2) + ".", "warn");
    });
  }
});

/* 3 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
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
})();

/* 4 ---------------------------------------------------------------- */
SFA.sim({
  id: "us-c02-contingence", ch: "c02", tag: "Tableau de contingence",
  titre: "Dépendance ou indépendance dans un tableau 2×2",
  resume: "Exposition et maladie : un diagramme en mosaïque où les aires sont les effectifs, à comparer à l'indépendance.",
  but: "Chaque colonne est un groupe (largeur = effectif), la partie rouge est la part de malades. Glisse la frontière entre les groupes ou le haut de chaque zone rouge : à l'indépendance, les deux zones rouges ont la même hauteur.",
  aRetenir: "Indépendance : P(M|E) = P(M|non E) = P(M). Effectif attendu = (total de la ligne × total de la colonne) / N. Plus l'observé s'écarte de l'attendu, plus la dépendance est marquée.",
  piege: "P(M|E) et P(E|M) sont deux probabilités différentes : parmi les malades, 80 % d'exposés ne signifie pas que 80 % des exposés tombent malades.",
  build: function(k, S){
    var c = ST.canvas(k, 400, 1.02, 520);
    var nE = k.slider("Effectif des exposés", 50, 500, 10, 200, ""), nN = k.slider("Effectif des non-exposés", 50, 500, 10, 300, "");
    var rE = k.slider("Risque chez les exposés", 1, 60, 1, 30, "%"), rN = k.slider("Risque chez les non-exposés", 1, 60, 1, 10, "%");
    k.button("Rendre les risques égaux (indépendance)", function(){ var N = nE.value + nN.value; var a = Math.round(nE.value * rE.value / 100), cc = Math.round(nN.value * rN.value / 100); rN.set(Math.round((a + cc) / N * 100)); rE.set(Math.round((a + cc) / N * 100)); }, true);
    var ro = k.readouts(["P(M|E)", "P(M|non E)", "P(M)", "Risque relatif"]);
    var nt = k.note("", "");
    var lay = {}, YMAX = .7;
    ST.drag(c, function(){ if (!lay.s) return []; var tE = nE.value, tN = nN.value, N = tE + tN, wE = tE / N * lay.w;
      return [{id: "div", x: lay.x0 + wE, y: lay.y0 + lay.h + 4, r: 16}, {id: "rE", x: lay.x0 + wE / 2, y: lay.y0 + lay.h - lay.h * Math.min(1, rE.value / 100 / YMAX)},
        {id: "rN", x: lay.x0 + wE + (lay.w - wE) / 2, y: lay.y0 + lay.h - lay.h * Math.min(1, rN.value / 100 / YMAX)}]; },
      function(id, p){
        if (id === "div"){ var sh = ST.clamp((p.x - lay.x0) / lay.w, .1, .9), tN = nN.value, nv = Math.round(sh / (1 - sh) * tN / 10) * 10; nE.set(ST.clamp(nv, 50, 500)); }
        else { var rv = ST.clamp(Math.round((lay.y0 + lay.h - p.y) / lay.h * YMAX * 100), 1, 60); (id === "rE" ? rE : rN).set(rv); }
        k.redraw(); });
    k.draw(function(){
      c.clear();
      var tE = nE.value, tN = nN.value, a = Math.round(tE * rE.value / 100), b = tE - a, cc = Math.round(tN * rN.value / 100), d = tN - cc, N = tE + tN, nm = a + cc;
      var pE = a / tE, pN = cc / tN, pM = nm / N, ctx = c.ctx, W = c.W;
      /* mosaïque : hauteur 100 % = taux 70 % (zoom sur le bas) */
      var x0 = 44, w = W - x0 - 14, y0 = 26, h = Math.round(c.H * 0.46); lay.x0 = x0; lay.w = w; lay.y0 = y0; lay.h = h; lay.s = 1;
      var wE = tE / N * w, gap = 3;
      function col(x, wd, p, name, colr){
        var hp = h * Math.min(1, p / YMAX);
        ctx.fillStyle = S.draw.tint(P.green, .14); ctx.fillRect(x, y0, wd, h);
        ctx.fillStyle = S.draw.tint(P.red, .72); ctx.fillRect(x, y0 + h - hp, wd, hp);
        S.draw.text(c, F(p * 100, 1) + " % malades", x + wd / 2, y0 + h - hp - 24, {size: 12, color: P.red});
        S.draw.text(c, name, x + wd / 2, y0 + h + 16, {size: 12.5, color: colr});
      }
      col(x0, wE - gap, pE, "exposés (" + tE + ")", P.mat); col(x0 + wE + gap, w - wE - gap, pN, "non-exposés (" + tN + ")", P.orange);
      /* niveau attendu sous indépendance */
      S.draw.line(c, x0, y0 + h - h * Math.min(1, pM / YMAX), x0 + w, y0 + h - h * Math.min(1, pM / YMAX), P.ink, 1.8, [6, 4]);
      S.draw.label(c, "P(M) = " + F(pM * 100, 1) + " % : niveau si indépendants", x0 + w - 4, y0 + h - h * Math.min(1, pM / YMAX) - 26, {color: P.ink, align: "right", size: 10.5});
      S.draw.text(c, "% de malades", x0 - 6, y0 - 12, {size: 10.5, align: "left", color: "#6b7685"});
      /* poignées */
      S.draw.dot(c, x0 + wE, y0 + h + 4, 8, P.ink); S.draw.dot(c, x0 + wE / 2, y0 + h - h * Math.min(1, pE / YMAX), 8, P.red); S.draw.dot(c, x0 + wE + (w - wE) / 2, y0 + h - h * Math.min(1, pN / YMAX), 8, P.red);
      ST.hint(c, "glisse les poignées", W - 84, 12, P.mat);
      /* tableau observé / attendu */
      var ty = y0 + h + 44, cw = Math.min(104, (W - 28) / 4), tx = 14, rh = 28;
      var ex = [tE * nm / N, tE * (N - nm) / N, tN * nm / N, tN * (N - nm) / N];
      var head = ["", "Malades", "Sains", "Total"], rows = [["Exposés", a, b, tE, ex[0], ex[1]], ["Non-exp.", cc, d, tN, ex[2], ex[3]], ["Total", nm, N - nm, N]];
      ctx.save(); ctx.font = "800 11px Mulish, system-ui"; ctx.textBaseline = "middle"; ctx.textAlign = "center";
      head.forEach(function(hh, j){ ctx.fillStyle = "#6b7685"; ctx.fillText(hh.toUpperCase(), tx + cw * (j + .5), ty + rh / 2 - 4); });
      rows.forEach(function(rw, i){
        var yy = ty + rh * (i + 1) - 2; ctx.fillStyle = i < 2 ? "#f3f6fa" : "#e8edf3"; ctx.fillRect(tx, yy, cw * 4 - 4, rh - 3);
        ctx.fillStyle = P.ink; ctx.textAlign = "left"; ctx.font = "700 12px Mulish, system-ui"; ctx.fillText(rw[0], tx + 6, yy + rh / 2 - 1); ctx.textAlign = "center";
        for (var j = 1; j < 4; j++){ ctx.font = "700 13px Mulish, system-ui"; ctx.fillStyle = P.ink; ctx.fillText(rw[j], tx + cw * (j + .5), yy + rh / 2 - (i < 2 && j < 3 ? 4 : 1));
          if (i < 2 && j < 3){ ctx.font = "600 10px Mulish, system-ui"; ctx.fillStyle = P.teal; ctx.fillText("att. " + F(rw[3 + j], 1), tx + cw * (j + .5), yy + rh / 2 + 8); } }
      });
      ctx.restore();
      ro.set(0, F(pE, 3)); ro.set(1, F(pN, 3)); ro.set(2, F(pM, 3)); ro.set(3, F(pE / pN, 2));
      var same = Math.abs(pE - pN) < 0.005;
      nt.set(same ? "Risques égaux : les effectifs observés coïncident avec les attendus (en bleu-vert). M et E sont indépendants (aux arrondis près)." : "Les risques diffèrent (RR = " + F(pE / pN, 2) + ") : " + a + " exposés malades observés contre " + F(ex[0], 1) + " attendus sous indépendance. M et E sont dépendants dans cet échantillon ; savoir si l'écart est dû au hasard relève d'un test (chapitre 9).", same ? "ok" : "warn");
    });
  }
});

/* 5 ---------------------------------------------------------------- */
(function(){
var D = ST.LX;
/* refonte vague 7 (29/12/2026) : la même file de personnes, deux questions ; roue de gauche : la cible (dates déjà prises) grandit ; roue de droite : la cible reste un seul jour, le tien ; on multiplie les chances d'éviter la cible, puis 1 − produit */
var NX = 80, ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], FL = 0.55;
var QA = [1], QB = [1]; (function(){ for (var i = 1; i <= NX; i++){ QA.push(QA[i - 1] * (366 - i) / 365); QB.push(QB[i - 1] * 364 / 365); } })();   /* aucune coïncidence après i personnes : à gauche entre elles, à droite avec toi */
function jour(d){ var m = 0; while (d >= ML[m]) d -= ML[m++]; return (d ? d + 1 : "1er") + " " + MN[m]; }
function q3(q){ return D.fx(q, q < 0.0005 ? 5 : 3); } function pct1(p){ return D.pc(p, p > 0.9995 ? 2 : 1); }
SFA.sim({
  id: "us-c02-anniversaire", ch: "c02", tag: "Contre-intuitif",
  titre: "Le paradoxe des anniversaires",
  resume: "Les mêmes 23 personnes, deux questions : deux d'entre elles ont-elles la même date (50,7 %) ? L'une d'elles a-t-elle TA date (6,1 %) ? Tout vient de la taille de la cible.",
  but: "Chaque personne lance sa date sur deux roues de l'année. À gauche, elle doit éviter toutes les dates déjà prises ; à droite, seulement la tienne. Clique la roue de droite pour choisir ta date, celle de gauche pour ajouter quelqu'un né ce jour-là, et glisse sur le graphique pour changer n.",
  aRetenir: "On passe par l'événement contraire : P(au moins un doublon) = 1 − P(toutes différentes) = 1 − (365·364·…·(365 − n + 1))/365<sup>n</sup>. Les facteurs diminuent, car les dates prises s'accumulent ; il y a n(n − 1)/2 paires, pas n. Pour ta date, le facteur reste 364/365 : P = 1 − (364/365)<sup>n</sup>. Même logique : le risque d'au moins un « faux positif » parmi de nombreuses comparaisons croît vite.",
  piege: "« Au moins deux » ≠ « quelqu'un a mon anniversaire » : le second exige 253 autres personnes pour dépasser 50 %. On suppose ici 365 jours équiprobables et des naissances indépendantes (modèle simplifié, 29 février ignoré).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.2, GR = 6613;
    var nn = k.slider("Taille du groupe n (sans toi)", 2, NX, 1, 23, "personnes", function(v){ stop(); vise(v); });
    k.button("Tirer un groupe", function(){ stop(); fini(); st.vue = 0; tire(Math.random); st.att = true; for (var i = 0; i < NX; i++) st.a[i] = i < nn.value ? st.ck + i * Math.min(0.12, 1.2 / nn.value) : 1e9; }, true);
    k.button("Tirer 200 groupes", function(){ stop(); fini(); st.base = [st.tries, st.hits, st.mine]; lot(Math.random); st.q = 0; st.vue = 1; st.tg = st.ck + 0.3; });
    k.button("Effacer les tirages", function(){ stop(); zero(); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Paires dans le groupe", "P(au moins un doublon)", "P(quelqu'un a ta date)", "Observé : doublon / ta date"]), nt = D.note(k);
    var st = {D: [], a: [], ck: 0, my: 120, T: 0, wake: 7, drag: "", vue: 0, vz: 0, tg: -9, lot: [], tries: 0, hits: 0, mine: 0, att: false, q: 200, base: [0, 0, 0]};   /* att : un groupe est en train d'être tiré ; q : groupes déjà montrés parmi les 200 */
    function zero(){ st.tries = st.hits = st.mine = 0; st.lot = []; st.vue = 0; st.vz = 0; st.att = false; st.q = 200; }
    /* on ne compte un groupe que lorsqu'il est montré */
    function revele(q){ var b = st.base, i; st.q = q; st.tries = b[0] + q; st.hits = b[1]; st.mine = b[2]; for (i = 0; i < q; i++){ st.hits += st.lot[i][0]; st.mine += st.lot[i][1]; } }
    function fini(){ if (st.att){ st.att = false; compte(st.D); } if (st.lot.length && st.q < 200) revele(200); }
    function tire(r){ st.D = []; for (var i = 0; i < NX; i++) st.D.push(Math.floor(r() * 365)); }
    function juge(A, n){ var s = {}, d = 0, m = 0; for (var i = 0; i < n; i++){ if (s[A[i]]) d = 1; s[A[i]] = 1; if (A[i] === st.my) m = 1; } return [d, m]; }
    function compte(A){ var j = juge(A, nn.value); st.tries++; st.hits += j[0]; st.mine += j[1]; }
    function lot(r){ st.lot = []; for (var g = 0; g < 200; g++){ var A = []; for (var i = 0; i < nn.value; i++) A.push(Math.floor(r() * 365)); st.lot.push(juge(A, nn.value)); } }
    function stop(){ if (demo.on){ var n = nn.value; for (var i = 0; i < NX; i++) st.a[i] = i < n ? Math.min(st.a[i], st.ck) - 9 : 1e9; zero(); } demo.stop(); st.focus = 0; }
    function vise(n){ zero(); var o = 0, i; while (o < NX && st.a[o] < 1e8) o++; var d = Math.min(0.12, 1.2 / Math.max(1, n - o)); for (i = 0; i < NX; i++) if (i >= n) st.a[i] = 1e9; else if (i >= o) st.a[i] = st.ck + (i - o) * d; }
    /* ---- démo ---- */
    var A23 = []; (function(){ var t = 0.12, i; for (i = 0; i < 23; i++){ A23.push(t); t += i === 0 ? 1.9 : i < 3 ? 0.8 : i < 6 ? 0.5 : i === 21 ? 0.8 : 0.23; } })(); var TD = A23[22] + FL, LD = null;
    function start(){ st.my = 120; nn.set(23); tire(ST.rng(GR)); if (!LD){ lot(ST.rng(88)); LD = st.lot; } zero(); drive(0); }
    function drive(t){ st.ck = t; for (var i = 0; i < NX; i++) st.a[i] = i < 23 ? A23[i] : 1e9; var t1 = TD + 8.8; st.vue = t > t1 ? 1 : 0; st.tg = t1 + 0.3; st.lot = t > t1 ? LD : []; st.tries = st.hits = st.mine = 0;
      if (t > t1){ var q = Math.floor(200 * D.u(t, st.tg, st.tg + 3.1)); for (i = 0; i < q; i++){ st.tries++; st.hits += LD[i][0]; st.mine += LD[i][1]; } } st.vz = D.u(t, t1, t1 + 0.5); st.focus = t > TD + 1.2 && t < TD + 5 ? 1 : t >= TD + 5 && t < t1 ? 2 : 0; nn.set(Math.max(2, poses())); if (t > TD) nn.set(23); }
    function titre(t){ return D.titre(t, [[0, "Même anniversaire ?", ["deux des 23 personnes… ou l'une d'elles et toi ?", "deux des 23… ou une et toi ?"]],
        [2, "Chacun lance sa date", ["à gauche, éviter les dates prises ; à droite, la tienne", "éviter les dates prises… ou la tienne"]],
        [A23[4], "De plus en plus de dates prises", ["à droite, la cible reste un seul jour : le tien", "à droite, toujours un seul jour"]],
        [TD, "La 23e tombe sur une date prise", [jour(st.D[22]) + " : deux personnes du groupe", jour(st.D[22]) + " : deux personnes"]],
        [TD + 1.6, [["Un doublon : ", D.INK], ["50,7 %", D.OTX]], ["au moins deux des 23 : 1 − 0,493 ≈ 50,7 %", "au moins deux des 23 : 1 − 0,493"]],
        [TD + 5, [["Ta date : ", D.INK], ["6,1 %", D.GREEN]], ["au moins une des 23 a ta date : 1 − 0,939 ≈ 6,1 %", "au moins une des 23 : 1 − 0,939"]],
        [TD + 8.8, "200 groupes de 23, au hasard", ["combien ont un doublon ? combien ont ta date ?", "un doublon ? ta date ?"]],
        [TD + 12.2, [["Doublon : " + st.hits + "/200", D.OTX], [" · toi : " + st.mine + "/200", D.GREEN]], ["253 paires entre eux, contre 23 avec toi"]]]); }
    function poses(){ var i = 0; while (i < NX && st.ck - st.a[i] >= FL) i++; return i; }
    /* ---- gestes ---- */
    function roue(p){ for (var i = 0; i < 2; i++){ var q = G.r && G.r[i]; if (!q) continue; var dx = p.x - q[0], dy = p.y - q[1], h = Math.hypot(dx, dy); if (h > q[2] - 24 && h < q[2] + 13) return [i, Math.floor((((Math.atan2(dy, dx) + Math.PI / 2) / 6.283185 + 1) % 1) * 365)]; } return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = D.inBox(G.gr, p, 8), h = roue(p), gl = !!G.gl && D.inBox(G.gl, p); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : h || gl ? "pointer" : "default"; return; }
      if (type === "down"){ if (gl){ stop(); fini(); st.vue = 0; } else if (g){ stop(); st.drag = "n"; } else if (h && h[0]){ stop(); st.drag = "my"; } else if (h){ stop(); var n = Math.min(NX - 1, nn.value); zero(); st.D.splice(n, 0, h[1]); st.D.pop(); nn.set(n + 1); st.a[n] = st.ck; } }
      if (type !== "up" && st.drag === "n"){ var v = D.clamp(Math.round(G.ax.ix(p.x)), 2, NX); if (v !== nn.value){ nn.set(v); vise(v); } }
      if (type !== "up" && st.drag === "my" && G.r){ var b = G.r[1], u = Math.floor((((Math.atan2(p.y - b[1], p.x - b[0]) + Math.PI / 2) / 6.283185 + 1) % 1) * 365); if (u !== st.my){ st.my = Math.min(364, u); zero(); } }
      if (type === "up") st.drag = ""; k.redraw(); });
    /* ---- dessin ---- */
    function pt(q, d, r){ var a = (d + 0.5) / 365 * 6.283185 - Math.PI / 2; return [q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r]; }
    function trait(ctx, q, d, r0, r1, col, w){ var a = pt(q, d, r0), b = pt(q, d, r1); D.line(ctx, [a, b], col, w); }
    function anneau(ctx, q, R, dk){ D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.arc(q[0], q[1], R, 0, 6.2832); ctx.fillStyle = D.rad(ctx, q[0], q[1], R * 0.2, R, dk ? [[0, "#1d2c46"], [1, "#22324f"]] : [[0, "#ffffff"], [1, "#eef3f9"]]); ctx.fill(); ctx.restore();
        ctx.strokeStyle = dk ? "#33476a" : "#d3deeb"; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(q[0], q[1], R - 7.5, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = dk ? "#5b7196" : "#aebdd0"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(q[0], q[1], R, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(q[0], q[1], R - 15, 0, 6.2832); ctx.stroke();
        for (var m = 0, d = 0; m < 12; d += ML[m++]) trait(ctx, q, d - 0.5, R - 15, R, dk ? "#1a2740" : "#ffffff", 1.6); }); }
    function mois(ctx, q, R){ for (var m2 = 0, d2 = 0; m2 < 12; d2 += ML[m2++]){ var z = pt(q, d2 + ML[m2] / 2, R - 25); D.T(ctx, "JFMAMJJASOND"[m2], z[0], z[1], {s: 12.2, w: 700, c: D.MUT}); } }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, np = poses(), tir = !on && (st.att || np < 2), n = tir ? nn.value : np, pa = 1 - QA[n], pb = 1 - QB[n], cib = {}, dbl = {}, nd = 0, moi = 0, foc = st.focus || 0;
      for (i = 0; i < np; i++){ var dd = st.D[i]; cib[dd] = (cib[dd] || 0) + 1; if (cib[dd] === 2) nd++; if (dd === st.my) moi++; }
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (tir) D.head(ctx, W, "Un groupe de " + n + " personnes", ["chacun lance sa date sur les deux roues", "chacun lance sa date"]);
      else D.head(ctx, W, [[n + " personnes : ", D.INK], [pct1(pa), D.OTX], [" ; toi : ", D.INK], [pct1(pb), D.GREEN]], st.tries > 1 ? [(st.vz > 0.5 && st.tries !== st.q ? "en tout, " : "observé sur ") + D.fx(st.tries, 0) + " groupes : " + D.pc(st.hits / st.tries, 1) + " et " + D.pc(st.mine / st.tries, 1), "observé : " + D.pc(st.hits / st.tries, 1) + " et " + D.pc(st.mine / st.tries, 1)] : ["deux du groupe ont la même date ; quelqu'un a la tienne", "doublon dans le groupe ; quelqu'un a ta date", "doublon ; ta date"]);
      /* ---- file des personnes, ou 200 groupes ---- */
      var y0 = 90, hA = 344; D.card(ctx, 10, y0, W - 20, hA);
      G.gl = st.vz > 0.5 ? [22, 90, W - 22, 434] : null; var vz = D.ease(st.vz), rz = 1 - D.u(vz, 0, 0.5), gz = D.u(vz, 0.5, 1);
      if (gz > 0 && st.lot.length) grille(gz); G.pp = [];
      function grille(al){ var q0 = on ? st.tries : st.q, cw = (W - 44) / 20, ch = 20, yg0 = y0 + 34, d1 = 0, m1 = 0; ctx.save(); ctx.globalAlpha = al; D.fit(ctx, ["1 case = 1 groupe de " + nn.value + " personnes tirées au hasard", "1 case = 1 groupe de " + nn.value + " au hasard"], 22, y0 + 18, W - 44, {s: 14, w: 800, a: "left"});
        D.raw(ctx, function(){ var co = D.nt(ctx, D.ORANGE), cv = D.nt(ctx, D.GREEN); for (i = 0; i < 200; i++){ var x = 22 + (i % 20) * cw, y = yg0 + Math.floor(i / 20) * ch, z = st.lot[i]; ctx.fillStyle = i >= q0 ? (dk ? "#1b2a42" : "#f0f3f7") : z[0] ? co : dk ? "#33476a" : "#c9d5e3"; D.rr(ctx, x + 1, y + 1, cw - 2, ch - 2, 3); ctx.fill(); if (i < q0){ d1 += z[0]; m1 += z[1]; if (z[1]){ D.disc(ctx, x + cw / 2, y + ch / 2, 6.4, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, x + cw / 2, y + ch / 2, 4.8, cv); } } }
          D.rr(ctx, 22, y0 + 259, 15, 15, 3); ctx.fillStyle = co; ctx.fill(); D.disc(ctx, 29.5, y0 + 296, 5.4, cv); });
        D.fit(ctx, ["au moins deux ont la même date : " + d1 + " sur " + q0, "un doublon : " + d1 + " sur " + q0], 46, y0 + 267, W - 70, {s: 15, w: 800, c: D.OTX, a: "left"}); D.fit(ctx, ["quelqu'un a ta date : " + m1 + " sur " + q0, "ta date : " + m1 + " sur " + q0], 46, y0 + 296.5, W - 70, {s: 15, w: 800, c: D.GREEN, a: "left"});
        D.fit(ctx, on ? ["calcul : " + pct1(pa) + " et " + pct1(pb)] : ["calcul : " + pct1(pa) + " et " + pct1(pb) + " ; clique ici pour revoir les roues", "calcul : " + pct1(pa) + " et " + pct1(pb) + " ; clique : les roues"], 46, y0 + 324, W - 70, {s: 13.5, w: 700, c: D.MUT, a: "left"}); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = rz;
      if (rz > 0){ var nv = Math.max(on ? 23 : nn.value, 1), rgs = nv > 30 ? 2 : 1, col = Math.ceil(nv / rgs), px = Math.min(20, (W - 44 - 58) / col), r = Math.min(px * 0.32, rgs > 1 ? 4.2 : 8); D.T(ctx, "n = " + n, 22, y0 + 28, {s: 15, w: 800, a: "left"}); for (i = 0; i < nv; i++){ var xx = 22 + 58 + (i % col + 0.5) * px, yy = y0 + (rgs > 1 ? 17 + Math.floor(i / col) * 17 : 23), pr = st.ck >= st.a[i]; G.pp.push([xx, yy]); D.perso(ctx, xx, yy, r, i < np && st.D[i] === st.my ? D.GREEN : i < np && cib[st.D[i]] > 1 ? D.RED : D.TONS[i % 4], {nu: r < 3.2, al: pr ? 1 : 0.24}); } }
      /* ---- deux roues de l'année ---- */
      var dx = (W - 20) / 2, R = Math.min(88, dx / 2 - 13), pt0 = R < 80, cy = y0 + 74 + R, yf = cy + R + (pt0 ? 52 : 27), yc = yf + (pt0 ? 37 : 33), C = [[10 + dx / 2, cy], [10 + dx * 1.5, cy]]; G.r = rz > 0.5 ? [[C[0][0], cy, R], [C[1][0], cy, R]] : null; if (rz > 0){
      [0, 1].forEach(function(j){ var q = C[j], cc = j ? D.GREEN : D.ORANGE; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35;
        anneau(ctx, q, R, dk); for (i = 0; i < np; i++) trait(ctx, q, st.D[i], R - 15, R, j ? D.MUT : cib[st.D[i]] > 1 ? D.RED : D.ORANGE, j ? 1.6 : cib[st.D[i]] > 1 ? 3.6 : 2.6); if (j) trait(ctx, q, st.my, R - 17, R + 5, D.GREEN, 4); ctx.restore(); });
      /* dates lancées : une bille roule sur l'anneau et s'arrête sur la date (elle ne passe sur aucun texte) */
      if (rz >= 1) for (i = Math.max(0, np - 1); i < NX; i++){ var u = (st.ck - st.a[i]) / FL; if (u < 0) break; if (u >= 1) continue; [0, 1].forEach(function(j){ var z = pt(C[j], st.D[i] - 210 * Math.pow(1 - u, 2.2), R - 7.5); D.raw(ctx, function(){ D.disc(ctx, z[0], z[1], 6, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, z[0], z[1], 4.6, D.nt(ctx, j ? D.MUT : D.ORANGE)); }); }); }
      /* textes des roues, par-dessus les dates en vol */
      [0, 1].forEach(function(j){ var q = C[j], ct = j ? D.GREEN : D.OTX, Q = j ? QB : QA; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35; mois(ctx, q, R);
        D.T(ctx, q3(Q[n]), q[0], q[1] - (pt0 ? 0 : 8), {s: Q[n] < 0.0005 ? 18 : mob ? 20 : 23, w: 800, c: D.INK}); if (pt0) D.fit(ctx, [j ? "personne n'a ta date" : "toutes différentes"], q[0], cy + R + 18, dx - 10, {s: 13, w: 700, c: D.MUT}); else { D.T(ctx, j ? "personne" : "toutes", q[0], q[1] + 12, {s: 12.4, w: 700, c: D.MUT}); D.T(ctx, j ? "n'a ta date" : "différentes", q[0], q[1] + 26, {s: 12.4, w: 700, c: D.MUT}); }
        /* produit écrit sous la roue */
        var F = function(a){ return {f: [String(a), "365"]}; }, L; if (j) L = n < 3 ? (n ? [F(364)].concat(n > 1 ? [" · ", F(364)] : []) : ["1"]) : [{p: [F(364)], e: String(n)}]; else L = n < 4 ? [F(365)].concat(n > 1 ? [" · ", F(364)] : [], n > 2 ? [" · ", F(363)] : []) : mob ? ["1 · ", F(364), " · … · ", F(366 - n)] : [F(365), " · ", F(364), " · … · ", F(366 - n)]; D.eq(ctx, L, q[0], yf, {s: mob ? 14 : 14.5, a: "center", mx: dx - 14, c: ct});
        /* conclusion */
        if (!on || foc === j + 1 || t > TD + (j ? 5 : 1.6)) D.fit(ctx, ["1 − " + q3(Q[n]) + " ≈ " + pct1(1 - Q[n])], q[0], yc, dx - 16, {s: mob ? 15 : 17, w: 800, c: ct});
        if (n > 1 && (!on || foc === j + 1 || t > TD + (j ? 5 : 1.6))) D.fit(ctx, j ? [n + " paires avec toi"] : [D.fx(n * (n - 1) / 2, 0) + (n > 2 ? " paires entre eux" : " paire entre eux")], q[0], yc + 21, dx - 16, {s: 13, w: 700, c: D.MUT}); ctx.restore(); });
      [0, 1].forEach(function(j){ var q = C[j], ct = j ? D.GREEN : D.OTX; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35;
        D.fit(ctx, j ? ["cible : ta date, " + jour(st.my), "ta date, " + jour(st.my), jour(st.my)] : [(mob ? "" : "cible : ") + Object.keys(cib).length + (Object.keys(cib).length > 1 ? " dates prises" : " date prise")], q[0], y0 + 60, dx - 34, {s: 14, w: 800, c: ct}); ctx.restore(); });
      /* éclat sur une coïncidence */
      for (i = 0; i < np; i++){ var ag = st.ck - st.a[i] - FL; if (ag < 0 || ag > 1.4) continue; var s0 = st.D.slice(0, i).indexOf(st.D[i]) >= 0; [0, 1].forEach(function(j){ if (j ? st.D[i] !== st.my : !s0) return; var z = pt(C[j], st.D[i], R - 7.5), g = (ag * 1.5) % 1; ctx.strokeStyle = D.rgba(j ? D.GREEN : D.RED, 1 - g); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(z[0], z[1], 5 + 6 * g, 0, 6.2832); ctx.stroke(); }); }
      if (!on && !st.tries && rz >= 1 && st.T % 6 < 2.4){ var zz = pt(C[1], st.my, R - 6); D.appel(ctx, zz[0], zz[1], 9, D.GREEN, st.T); }
      } ctx.restore();
      /* ---- graphique : ce qui reste (toutes différentes) et son contraire ---- */
      var yg = y0 + hA + 8, hg = 610 - yg, ax; D.card(ctx, 10, yg, W - 20, hg); D.fit(ctx, ["probabilité d'au moins une coïncidence, selon n", "P(au moins une coïncidence), selon n"], 22, yg + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      ax = D.plot(ctx, {L: 65, R: W - 26, T: yg + 36, B: 610 - 24, x0: 0, x1: NX, y0: 0, y1: 1, xt: [10, 20, 30, 40, 50, 60, 70].map(function(z){ return [z, z]; }), yt: [[0, "0"], [0.5, "50\u00a0%"], [1, "100\u00a0%"]]}); G.ax = ax; G.gr = [ax.L, ax.T - 6, ax.R, ax.B + 16]; D.T(ctx, "n", ax.R, ax.B + 11, {s: 13, w: 800, a: "right"});
      var lw = (ax.R - ax.L) / NX; D.raw(ctx, function(){ var c0 = dk ? "rgba(130,160,210,.16)" : "rgba(26,95,168,.09)", co = D.nt(ctx, D.ORANGE), cv = D.nt(ctx, D.GREEN); for (i = 1; i <= n; i++){ var x = ax.X(i) - lw / 2 + 0.4, w = Math.max(1, lw - 0.8); ctx.fillStyle = c0; ctx.fillRect(x, ax.T, w, ax.B - ax.T); ctx.fillStyle = co; ctx.fillRect(x, ax.Y(1 - QA[i]), w, ax.B - ax.Y(1 - QA[i])); ctx.fillStyle = cv; ctx.fillRect(x, ax.Y(1 - QB[i]), w, ax.B - ax.Y(1 - QB[i])); } });
      if (!on || t > TD){ var P1 = [], P2 = []; for (i = Math.max(1, n); i <= NX; i++){ P1.push([ax.X(i), ax.Y(1 - QA[i])]); P2.push([ax.X(i), ax.Y(1 - QB[i])]); } D.line(ctx, P1, D.rgba(D.ORANGE, 0.55), 2.2); D.line(ctx, P2, D.rgba(D.GREEN, 0.55), 2.2); } D.line(ctx, [[ax.L, ax.Y(0.5)], [ax.R, ax.Y(0.5)]], D.MUT, 1.6, [6, 4]);
      if (n > 1 && (!on || t > TD + 1.6)){ var dr = n > 52, xl = ax.X(n) + (dr ? -9 : 9), yA = ax.Y(pa), yB = ax.Y(pb); if (dr){ D.tag(ctx, pct1(pa), xl, ax.T + 24, {s: 14, c: D.OTX, a: "right"}); D.tag(ctx, pct1(pb), xl, yB - 17, {s: 14, c: D.GREEN, a: "right"}); } else { D.T(ctx, pct1(pa), xl, D.clamp(yA + (pa < 0.4 ? -6 : 12), ax.T + 9, ax.B - 34), {s: 14.5, w: 800, c: D.OTX, a: "left", halo: true}); if (!on || t > TD + 5) D.T(ctx, pct1(pb), xl, Math.min(yB - 14, ax.B - 14), {s: 14.5, w: 800, c: D.GREEN, a: "left", halo: true}); } }
      if (st.tries > 1 && (!on || t > TD + 12.2)){ [[st.hits, pa], [st.mine, pb]].forEach(function(z, j){ D.dot(ctx, ax.X(n), ax.Y(z[0] / st.tries), j ? D.GREEN : D.OTX, 5); }); }
      V.end();
      ro.set(0, D.fx(n * (n - 1) / 2, 0)); ro.set(1, on && t < TD + 1.6 ? "?" : pct1(pa)); ro.set(2, on && t < TD + 5 ? "?" : pct1(pb));   /* la démo ne donne pas la réponse avant son titre */ ro.set(3, st.tries ? st.hits + " / " + st.mine + " sur " + D.fx(st.tries, 0) : "—");
      nt(on ? "Chaque personne tire sa date au hasard parmi 365 jours équiprobables. Tu ne fais pas partie du groupe. Dans la démo, le groupe a été choisi : la première coïncidence y tombe juste à la 23e personne, ce qui n'arrive que dans 3 groupes sur 100 environ. Les 200 groupes sont toujours les mêmes et tombent tout près du calcul ; quand tu cliques, les tirages sont vraiment au hasard et s'en écartent souvent davantage." : tir ? "On tire " + n + " personnes au hasard : chacune lance sa date. À gauche, elle doit éviter les dates déjà prises ; à droite, la tienne." : st.tries > 1 ? "Observé sur " + D.fx(st.tries, 0) + " groupes : " + D.pc(st.hits / st.tries, 1) + " avec un doublon (calcul : " + pct1(pa) + ") ; ta date y apparaît dans " + D.pc(st.mine / st.tries, 1) + " des groupes (calcul : " + pct1(pb) + "). Les points du graphique sont ces fréquences observées." : "Avec " + n + " personnes, il y a " + D.fx(n * (n - 1) / 2, 0) + (n > 2 ? " paires" : " paire") + " dans le groupe" + (n > 3 ? ", mais seulement " : " et ") + n + " paires avec toi. " + (nd ? "Dans ce groupe : " + nd + " date" + (nd > 1 ? "s" : "") + " partagée" + (nd > 1 ? "s" : "") + " (en rouge)." : "Dans ce groupe, aucune date partagée.") + (moi ? " " + (moi > 1 ? moi + " personnes ont" : "Une personne a") + " ta date." : ""), "");
    }
    tire(ST.rng(GR)); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { st.ck += dt; if (st.att && poses() >= nn.value) fini(); if (st.vue && st.lot.length && st.q < 200) revele(Math.floor(200 * D.u(st.ck, st.tg, st.tg + 1.4))); st.vz = D.clamp(st.vz + (st.vue ? 1 : -1) * dt / 0.4, 0, 1); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
})();
})();
