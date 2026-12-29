/* refonte vague 7 (29/12/2026) : la file d'attente (la médiane est au milieu) et la planche en équilibre (la moyenne est le pivot) ; un patient oublié attend 4 h */
var BASE = [10, 18, 25, 32, 38, 44, 50, 58, 70, 85], MX = 240, N = 10, OUB = 9;
var f1 = function(v){ return D.nz(v, 1); };
SFA.sim({
  id: "us-c01-aberrante", ch: "c01", tag: "Centre et dispersion",
  titre: "Une valeur extrême : qui bouge, qui résiste ?",
  resume: "Un patient oublié 4 h aux urgences : la planche bascule et la moyenne le suit, la médiane reste au milieu de la file.",
  but: "Dix temps d'attente aux urgences, en minutes. Attrape une masse à la souris ou au doigt et fais-la glisser sur la planche : la moyenne est le point d'équilibre, la médiane le milieu de la file. Clique un patient : il attend 30 min de plus.",
  aRetenir: "La médiane et l'écart interquartile (EIQ = Q3 − Q1) sont résistants à une valeur extrême ; la moyenne et l'écart-type ne le sont pas. Distribution asymétrique ou valeurs atypiques : médiane [Q1 ; Q3].",
  piege: "Moyenne et médiane proches ne prouvent pas que la distribution soit symétrique, mais un grand écart entre elles est un signal d'asymétrie. Et résistante ne veut pas dire immobile : si un patient passe de l'autre côté du milieu de la file, la médiane change un peu.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.5;
    var ref = stats(BASE), st = {v: BASE.slice(), piv: ref.m, arr: [], rg: [], ec1: [], sous: 0, iq: 0, ec: 1, et: 1, bar: 1, bas: 0, med: 1, moved: {}, T: 0, wake: 7, drag: -1, hold: 0, sel: -1};
    for (var z0 = 0; z0 < N; z0++){ st.arr.push(1); st.rg.push(z0); }
    var sl = k.slider("Attente du dixième patient", 0, MX, 1, BASE[OUB], "min", function(v){ stop(); st.v[OUB] = v; st.moved[OUB] = v !== BASE[OUB]; st.sel = OUB; });
    k.button("Remettre les valeurs d'origine", function(){ stop(); st.v = BASE.slice(); st.moved = {}; st.sel = -1; sl.set(BASE[OUB]); }, true);
    var demo = D.demo(k, start);
    var ro = k.readouts(["Moyenne", "Médiane", "Écart-type s", "Q1 – Q3"]), nt = D.note(k);
    function stats(a){ var d = ST.asc(a), q = ST.quart(d); return {d: d, m: ST.mean(d), q: q, s: ST.sd(d)}; }
    function stop(){ if (demo.on){ for (var i = 0; i < N; i++) st.arr[i] = 1; st.v = st.v.map(Math.round); st.moved[OUB] = st.v[OUB] !== BASE[OUB]; } demo.stop(); st.sous = 0; st.iq = 1; st.ec = 1; st.et = 1; st.bar = 1; st.bas = 0; st.med = 1; }
    function start(){ st.v = BASE.slice(); st.moved = {}; st.sel = -1; for (var i = 0; i < N; i++) st.rg[i] = i; drive(0); }
    /* ---- démo : tout l'état se déduit du temps t ---- */
    function drive(t){ var i, w = BASE[OUB] + (MX - BASE[OUB]) * D.ease(D.u(t, 5.6, 8.2)), nm = (BASE.reduce(function(a, b){ return a + b; }, 0) - BASE[OUB] + MX) / N;
      for (i = 0; i < N; i++) st.arr[i] = D.u(t, 0.12 + i * 0.16, 0.6 + i * 0.16);
      st.v[OUB] = w; st.moved[OUB] = t > 5.6; sl.set(Math.round(w)); st.piv = D.lerp(ref.m, nm, D.ease(D.u(t, 9, 10.7)));
      st.med = D.u(t, 2.1, 2.5); st.sous = Math.min(D.u(t, 14.6, 15), 1 - D.u(t, 18.2, 18.5)); st.iq = D.u(t, 19.7, 20.2); st.bas = 1 - D.ease(D.u(t, 1.7, 2.4)); st.ec = D.u(t, 2.2, 2.6); st.et = D.ease(D.u(t, 18.5, 19.7)); st.bar = D.u(t, 23.6, 24); }
    var fin4 = stats(BASE.slice(0, 9).concat([MX]));
    function titre(t){ return D.titre(t, [[0, "Et si un patient attend 4 h ?", ["la moyenne, la médiane : laquelle va bouger ?", "moyenne ou médiane : qui bouge ?"]],
        [2, "Moyenne 43, médiane 41 min", ["dix patients : la planche est en équilibre sur la moyenne", "la planche est en équilibre", "en équilibre sur la moyenne"]],
        [5.4, "Un patient est oublié", ["sa masse glisse, la planche penche de son côté", "sa masse glisse, la planche penche"]],
        [8.9, "Où est le nouvel équilibre ?", ["il faut déplacer le pivot vers le patient oublié", "il faut déplacer le pivot"]],
        [10.7, [["Moyenne : 43 → 58,5 min", D.RED]], ["médiane : 41 min, elle n'a pas bougé"], D.GREEN],
        [14.5, "8 sur 10 sous la moyenne", ["elle ne décrit plus un patient typique", "elle ne décrit plus un patient typique"]],
        [18.4, "Et l'écart-type ?", ["la barre « moyenne ± s » suit la valeur extrême", "la barre « moyenne ± s » s'étire"]],
        [19.7, [["Écart-type : " + D.fx(ref.s, 1) + " → " + D.fx(fin4.s, 1) + " min", D.RED]], ["Q1 et Q3 n'ont pas bougé : 25 et 58 min"], D.OTX],
        [23.4, "Valeur extrême : prends la médiane", ["et les quartiles : 41 min [25 ; 58]", "41 min [25 ; 58]"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), i, h = -1, g = -1, bd = 1e9;
      (G.ms || []).forEach(function(m, j){ var d = Math.hypot(p.x - m[0], p.y - m[1]); if (d < 20 && d < bd){ bd = d; h = j; } });
      (G.pat || []).forEach(function(m, j){ if (Math.abs(p.x - m[0]) < G.pas / 2 && p.y > G.qy[0] && p.y < G.qy[1]) g = j; });
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "ew-resize" : g >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (h >= 0){ stop(); st.drag = h; st.sel = h; st.off = st.v[h] - G.ix(p.x); } else if (g >= 0){ stop(); st.sel = g; pose(g, Math.min(MX, st.v[g] + 30)); } }
      if (type === "drag" && st.drag >= 0) pose(st.drag, D.clamp(Math.round(G.ix(p.x) + st.off), 0, MX));
      if (type === "up") st.drag = -1; if (type !== "move") k.redraw(); });
    function pose(i, v){ st.v[i] = v; st.moved[i] = v !== BASE[i]; if (i === OUB) sl.set(v); }
    /* ---- dessin ---- */
    function siege(ctx, x, y, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x - r * 1.72, y - r * 0.2, r * 3.44, r * 3.5, r * 0.5); ctx.fillStyle = D.lin(ctx, 0, y, 0, y + r * 3.3, dk ? [[0, "#2a3b57"], [1, "#1f2d45"]] : [[0, "#e3eaf3"], [1, "#cdd8e6"]]); ctx.fill(); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), s = stats(st.v), i, on = demo.on, t = demo.t, fin = Math.abs(st.piv - s.m) < 0.05, pv = fin ? s.m : st.piv, vu = 0;
      for (i = 0; i < N; i++) if (st.arr[i] >= 1) vu++;
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else { var dm = s.m - ref.m, bg = st.v.some(function(v, j){ return v !== BASE[j]; }); D.head(ctx, W, [["Moyenne ", D.INK], [f1(s.m), D.RED], [" · médiane ", D.INK], [f1(s.q[1]), D.GREEN], [" min", D.INK]], !bg ? ["les dix valeurs : glisse une masse sur la planche", "glisse une masse sur la planche"] : fin ? ["par rapport au départ : moyenne " + sg(dm) + ", médiane " + sg(s.q[1] - ref.q[1]), "moyenne " + sg(dm) + ", médiane " + sg(s.q[1] - ref.q[1])] : ["la planche penche, le pivot cherche l'équilibre", "le pivot cherche l'équilibre"]); }
      /* ---- file d'attente : la médiane est au milieu ---- */
      var y0 = 90, hq = 170, pas = (W - 40) / N, r = Math.min(11.5, pas * 0.262), yp = y0 + 82, xs = function(q){ return 20 + (q + 0.5) * pas; }, yb = yp + r * 3.3 + 6; D.card(ctx, 10, y0, W - 20, hq); G.pas = pas; G.qy = [y0 + 40, yb]; G.pat = [];
      D.fit(ctx, ["10 patients, rangés par temps d'attente (min)", "10 patients, rangés par attente (min)"], 22, y0 + 18, W - 44, {s: 13.5, w: 800, a: "left"});
      if (st.iq > 0){ ctx.save(); ctx.globalAlpha = st.iq; D.raw(ctx, function(){ D.rr(ctx, xs(2) - pas / 2 + 1, y0 + 33, pas * 6 - 2, yb - y0 - 30, 8); ctx.fillStyle = dk ? "rgba(244,197,66,.13)" : "rgba(224,138,30,.14)"; ctx.fill(); }); ctx.restore(); }
      D.raw(ctx, function(){ D.line(ctx, [[20, yb], [W - 20, yb]], dk ? "#3a4c6b" : "#b9c6d6", 2); }); for (i = 0; i < N; i++) siege(ctx, xs(i), yp, r);
      if (st.med > 0){ var xm = xs(4.5), ym = D.lerp(y0 + 34, yb + 8, D.ease(st.med)); D.line(ctx, [[xm, y0 + 34], [xm, ym]], D.GREEN, 3); ctx.save(); ctx.globalAlpha = st.med; D.fit(ctx, ["médiane = (" + nb(s.d[4]) + " + " + nb(s.d[5]) + ")/2 = " + f1(s.q[1]) + " min", "médiane = " + f1(s.q[1]) + " min"], xm, y0 + hq - 14, W * (st.iq > 0 ? 0.52 : 0.8), {s: 15, w: 800, c: D.GREEN}); ctx.restore(); }
      if (st.iq > 0){ ctx.save(); ctx.globalAlpha = st.iq; D.T(ctx, "Q1 = " + f1(s.q[0]), 22, y0 + hq - 14, {s: 13.5, w: 800, c: D.OTX, a: "left"}); D.T(ctx, "Q3 = " + f1(s.q[2]), W - 22, y0 + hq - 14, {s: 13.5, w: 800, c: D.OTX, a: "right"}); ctx.restore(); }
      for (i = 0; i < N; i++){ var a = st.arr[i], x = xs(st.rg[i]), e = D.ease(a), sousM = st.v[i] < s.m, col = st.moved[i] ? D.ORANGE : st.sous > 0 && sousM ? D.mix("#7186a3", D.RED, st.sous) : D.TONS[i % 4]; G.pat.push([x, yp + r]); if (a <= 0) continue;
        D.perso(ctx, D.lerp(W - 24, x, e), yp, r, col, {al: Math.min(1, a * 3)}); if (a >= 0.9 && !(st.moved[i] && st.ec1[i] > 0.12)) D.T(ctx, nb(st.v[i]), x, yp - r - 12, {s: mob ? 14 : 16, w: 800, c: st.moved[i] ? D.OTX : st.sous > 0.5 && sousM ? D.RED : D.INK}); }
      /* ---- planche en équilibre ---- */
      var yc = y0 + hq + 8, hc = 610 - yc, L = mob ? 36 : 46, R = W - 34, ec = (R - L) / MX, X = function(v){ return L + v * ec; }, PT = 24, yt = yc + 188 + 46 * st.bas, sol = yt + 50, px = X(st.piv), bras = Math.max(px - L, R - px) + 14, tq = 0; D.card(ctx, 10, yc, W - 20, hc);
      for (i = 0; i < N; i++) tq += D.ease(D.u(st.arr[i], 0.7, 1)) * (st.v[i] - st.piv) / N;
      var mxa = Math.min(0.115, Math.asin(Math.min(1, 41 / bras))), th = D.clamp(tq * 0.0072, -mxa, mxa), ct = Math.cos(th), sn = Math.sin(th); if (vu === N && fin && !on) th = 0;
      function P(v, h){ var dx = (v - st.piv) * ec; return [px + dx * ct + h * sn, yt + dx * sn - h * ct]; } G.ix = function(q){ return st.piv + (q - px) / ec; };
      D.fit(ctx, ["une masse par patient, posée sur son temps d'attente", "une masse par patient, sur sa valeur", "une masse par patient"], 22, yc + 18, W - 44, {s: 13.5, w: 800, a: "left"});
      /* sol et pivot */
      D.raw(ctx, function(){ D.line(ctx, [[22, sol], [W - 22, sol]], dk ? "#3a4c6b" : "#b9c6d6", 2); });
      var bouge = Math.abs(st.piv - ref.m) > 0.4, x0 = X(ref.m); if (bouge){ ctx.save(); ctx.globalAlpha = 0.45; ctx.strokeStyle = D.RED; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x0, yt + 3); ctx.lineTo(x0 - 19, sol - 1); ctx.lineTo(x0 + 19, sol - 1); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      D.raw(ctx, function(){ var cr = D.nt(ctx, D.RED); ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 7; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.moveTo(px, yt); ctx.lineTo(px - 20, sol); ctx.lineTo(px + 20, sol); ctx.closePath(); ctx.lineJoin = "round"; ctx.fillStyle = D.lin(ctx, px - 20, 0, px + 20, 0, [[0, D.shade(cr, 0.25)], [0.5, cr], [1, D.shade(cr, -0.22)]]); ctx.fill(); ctx.restore(); });
      /* planche graduée : une règle de 0 à 240 min */
      ctx.save(); ctx.translate(px, yt); ctx.rotate(th); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3; } D.rr(ctx, L - 16 - px, -PT, R - L + 32, PT, 5); ctx.fillStyle = D.lin(ctx, 0, -PT, 0, 0, dk ? [[0, "#43577a"], [1, "#2b3b58"]] : [[0, "#f7efe0"], [1, "#e2d2b4"]]); ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#5b7196" : "#b99f74"; ctx.lineWidth = 1; D.rr(ctx, L - 15.5 - px, -PT + 0.5, R - L + 31, PT - 1, 5); ctx.stroke();
          for (i = 0; i <= MX; i += 10) D.line(ctx, [[X(i) - px, -PT + 1], [X(i) - px, -PT + (i % 30 ? 4 : 7)]], dk ? "#a9b8d0" : "#7d6741", i % 30 ? 1 : 1.5);
          for (i = 0; i <= MX; i += mob ? 60 : 30) D.T(ctx, i, X(i) - px, -8.5, {s: 12.2, w: 700, c: dk ? "#dfe8f6" : "#4c3d22"}); });
      /* masses empilées */
      var ord = []; for (i = 0; i < N; i++) ord.push(i); ord.sort(function(a, b){ return st.v[a] - st.v[b] || a - b; }); var bw = mob ? 16 : 25, lv = [], niv = [], mxl = 0; ord.forEach(function(j){ var q = X(st.v[j]), l = 0; while (lv[l] !== undefined && q - lv[l] < bw + 0.6) l++; lv[l] = q; niv[j] = l; mxl = Math.max(mxl, l + 1); }); var bh = Math.min(mob ? 16 : 25, 96 / mxl); G.ms = [];
      var xmed = P(s.q[1], PT), ytop = yc + 50;
      ctx.restore();
      if (st.med > 0){ ctx.save(); ctx.globalAlpha = st.med; D.line(ctx, [[xmed[0], xmed[1]], [xmed[0], ytop]], D.GREEN, 2.6); ctx.restore(); }
      ctx.save(); ctx.translate(px, yt); ctx.rotate(th);
      ord.forEach(function(j){ var a = st.arr[j]; if (a <= 0) return; var x = X(st.v[j]) - px, yy = -PT - (niv[j] + 1) * bh - 90 * (1 - Math.pow(D.u(a, 0, 0.75), 2)), cm = st.moved[j] ? D.ORANGE : "#5b6f8c", cn; ctx.save(); ctx.globalAlpha = D.u(a, 0.1, 0.5);
        D.raw(ctx, function(){ cn = D.nt(ctx, cm); ctx.save(); if (!dk && a >= 0.75){ ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 3; ctx.shadowOffsetY = 1; } D.rr(ctx, x - bw / 2, yy + 0.6, bw, bh - 1.2, 3); ctx.fillStyle = D.lin(ctx, x - bw / 2, 0, x + bw / 2, 0, [[0, D.shade(cn, -0.12)], [0.35, D.shade(cn, 0.35)], [1, D.shade(cn, -0.2)]]); ctx.fill(); ctx.restore(); });
        if (j === st.sel && !on){ ctx.strokeStyle = D.INK; ctx.lineWidth = 1.6; D.rr(ctx, x - bw / 2 - 1.5, yy - 0.9, bw + 3, bh + 1.8, 4); ctx.stroke(); } ctx.restore(); G.ms[j] = P(st.v[j], PT + (niv[j] + 0.5) * bh); });
      ctx.restore();
      if (st.med > 0){ var tm = "médiane " + f1(s.q[1]), wm = D.tagW(ctx, tm, 14); ctx.save(); ctx.globalAlpha = st.med; D.tag(ctx, tm, D.clamp(xmed[0], 18 + wm / 2, W - 18 - wm / 2), ytop - 4, {s: 14, c: D.GREEN}); ctx.restore(); }
      /* valeur de la masse déplacée */
      var jm = st.moved[OUB] && on ? OUB : st.sel >= 0 && !on ? st.sel : -1; if (jm >= 0){ var tl = nb(st.v[jm]) + " min", dl = D.tw(ctx, tl, 14, 800) / 2, xl = D.clamp(P(st.v[jm], PT)[0], 22 + dl, W - 22 - dl), nx = niv[jm]; for (i = 0; i < N; i++) if (Math.abs(P(st.v[i], PT)[0] - xl) < dl + bw / 2 + 2) nx = Math.max(nx, niv[i]); var pm = P(st.v[jm], PT + (nx + 1) * bh); if (pm[1] > ytop + 25 || Math.abs(xl - xmed[0]) > dl + 52) D.T(ctx, tl, xl, pm[1] - 13, {s: 14, w: 800, c: st.moved[jm] ? D.OTX : D.INK, halo: true}); }
      else if (!on && !st.moved[OUB]) D.appel(ctx, G.ms[OUB][0], G.ms[OUB][1], 11, D.ORANGE, st.T);
      /* moyenne : sous le pivot */
      if (vu === N || !on){ var tv = (fin && !(on && t > 5.6 && t < 10.7) ? "moyenne " : "pivot à ") + f1(pv) + " min", wt = D.tw(ctx, tv, 16, 800), xt = D.clamp(px, 24 + wt / 2, W - 24 - wt / 2); D.T(ctx, tv, xt, sol + 17, {s: 16, w: 800, c: D.RED}); if (bouge && fin){ var dv = s.m - ref.m, ta = dv > 0 ? 1 : -1, xa = x0 + ta * 24, xb = px - ta * 24; if ((xb - xa) * ta > 8) D.arrow(ctx, xa, sol - 9, xb, sol - 9, D.RED, 2.2, 9); } }
      /* dispersion, sur la même échelle que la planche : ± s autour de la moyenne, et de Q1 à Q3 */
      if (st.ec > 0){ ctx.save(); ctx.globalAlpha = st.ec; var y1 = sol + 44, y2 = y1 + 32, e2 = st.et, depl = Math.abs(s.s - ref.s) > 0.05, gr = on && (depl || t > 5.6) && e2 <= 0, lo = D.lerp(ref.m - ref.s, s.m - s.s, e2), hi = D.lerp(ref.m + ref.s, s.m + s.s, e2), neg = lo < -0.05 && e2 >= 1, bt = s.q[2] + 1.5 * (s.q[2] - s.q[0]), aty = st.v.some(function(v){ return v > bt; });
        D.raw(ctx, function(){ D.line(ctx, [[22, y1 - 13], [W - 22, y1 - 13]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); });
        if (depl && e2 > 0) D.barre(ctx, X(ref.m - ref.s), X(ref.m + ref.s), y1 + 15, 22, W - 22, D.rgba(D.RED, 0.28), 5, 6);
        D.barre(ctx, X(lo), X(hi), y1 + 15, 22, W - 22, gr ? "#98a5b6" : D.RED, 4.5, 6); D.barre(ctx, X(s.q[0]), X(s.q[2]), y2 + 15, 22, W - 22, D.ORANGE, 4.5, 6);
        D.fit(ctx, gr ? ["avant l'oubli : moyenne ± s, s ≈ " + D.fx(ref.s, 1) + " min", "avant : ± s, s ≈ " + D.fx(ref.s, 1) + " min"] : e2 < 1 && depl ? ["moyenne ± s"] : ["moyenne ± s : écart-type s ≈ " + D.fx(s.s, 1) + " min", "± s : écart-type " + D.fx(s.s, 1) + " min"], W - 22, y1, W - (neg ? 160 : 60), {s: 14, w: 800, c: gr ? D.MUT : D.RED, a: "right"});
        if (neg) D.T(ctx, "attente négative ?", 22, y1, {s: 12.6, w: 800, c: D.RED, a: "left"});
        D.fit(ctx, ["de Q1 à Q3 : " + f1(s.q[0]) + " à " + f1(s.q[2]) + " min"], W - 22, y2, W - 60, {s: 14, w: 800, c: D.OTX, a: "right"});
        /* barrière de Tukey, quand une valeur la dépasse */
        var lb = D.pick(ctx, ["Q3 + 1,5·EIQ = " + f1(bt), "barrière " + f1(bt)], 12.6, 800, W - 22 - X(bt) - 7); if (!mob && aty && st.bar > 0 && X(bt) + 7 + D.tw(ctx, lb, 12.6, 800) <= W - 22){ ctx.globalAlpha = st.ec * st.bar; D.line(ctx, [[X(s.q[2]) + 4, y2 + 15], [X(bt), y2 + 15]], D.ORANGE, 1.6, [3, 4]); D.line(ctx, [[X(bt), y2 + 9], [X(bt), y2 + 21]], D.OTX, 2.2); D.T(ctx, lb, X(bt) + 7, y2 + 16, {s: 12.6, w: 800, c: D.OTX, a: "left"}); }
        ctx.restore(); }
      V.end();
      var deb = on && t < 2; ro.set(0, deb || on && t > 5.6 && t < 10.7 ? "?" : f1(s.m) + " min"); ro.set(1, deb ? "?" : f1(s.q[1]) + " min"); ro.set(2, deb || on && t > 5.6 && t < 19.7 ? "?" : D.fx(s.s, 1) + " min");   /* la démo ne donne pas la réponse avant l'image */ ro.set(3, deb ? "?" : f1(s.q[0]) + " – " + f1(s.q[2]));
      var eiq = s.q[2] - s.q[0], lim = s.q[2] + 1.5 * eiq, lib = s.q[0] - 1.5 * eiq, hau = s.d.filter(function(v){ return v > lim; }), bas = s.d.filter(function(v){ return v < lib; }), aty2 = (hau.length ? liste(hau) + " min dépasse" + (hau.length > 1 ? "nt" : "") + " Q3 + 1,5·EIQ = " + f1(lim) + " min : valeur" + (hau.length > 1 ? "s atypiques" : " atypique") + " (barrière de Tukey). " : "") + (bas.length ? liste(bas) + " min " + (bas.length > 1 ? "sont" : "est") + " sous Q1 − 1,5·EIQ = " + f1(lib) + " min : valeur" + (bas.length > 1 ? "s atypiques" : " atypique") + " (barrière de Tukey). " : ""), nm = 0, j1 = -1; for (i = 0; i < N; i++) if (st.moved[i]){ nm++; j1 = i; } var ds = s.m - ref.m, dd = s.q[1] - ref.q[1], sb = st.v.filter(function(v){ return v < s.m; }).length;
      if (on && t > 5.6 && t < 19.7) nt("Données fictives. Le dixième patient est oublié : il attend 4 h au lieu de 85 min. Le triangle pointillé garde la place de la moyenne d'origine, la barre grise l'écart-type d'avant.");
      else if (!nm) nt("Données fictives. Essaie : déplace une seule masse pour faire monter la moyenne de plus de 15 min. Que devient la médiane ? Le triangle pointillé garde la place de la moyenne d'origine.");
      else if (nm === 1 && ds > 15) nt("Un seul patient (" + nb(st.v[j1]) + " min) a déplacé la moyenne de " + sg(ds) + " min ; la médiane : " + mn(dd) + ". " + sb + " patients sur 10 ont attendu moins que la moyenne : elle ne décrit plus un patient « typique ». " + (s.m - s.s < 0 ? "Autre signal : moyenne − s est négatif, impossible pour une attente. " : "") + aty2 + "Données fictives.", "warn");
      else nt("Par rapport au départ, moyenne : " + mn(ds) + " ; médiane : " + mn(dd) + ". Quartiles : médiane de chaque moitié de la file. " + aty2 + "Données fictives.", "ok");
    }
    function liste(L){ var q = L.map(nb); return q.length > 1 ? q.slice(0, -1).join(", ") + " et " + q[q.length - 1] : q[0]; }
    function nb(v){ return String(Math.round(v)); }
    function mn(v){ return sg(v) + (Math.abs(v) < 0.05 ? "" : " min"); }
    function sg(v){ return Math.abs(v) < 0.05 ? "inchangée" : (v > 0 ? "+ " : "− ") + f1(Math.abs(v)); }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), i; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { var m = ST.mean(st.v), d = m - st.piv, e = Math.min(1, dt * (st.drag >= 0 ? 2.4 : 4.4)); st.piv = Math.abs(d) < 0.04 ? m : st.piv + d * e; if (st.piv !== m) st.wake = Math.max(st.wake, 0.3); }
      /* chacun regagne son rang dans la file */
      var o = []; for (i = 0; i < N; i++) o.push(i); o.sort(function(a, b){ return st.v[a] - st.v[b] || a - b; }); o.forEach(function(j, q){ var g = q - st.rg[j]; st.ec1[j] = Math.abs(g); st.rg[j] = Math.abs(g) < 0.01 ? q : st.rg[j] + g * Math.min(1, dt * 9); });
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
