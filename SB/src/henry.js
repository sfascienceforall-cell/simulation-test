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
