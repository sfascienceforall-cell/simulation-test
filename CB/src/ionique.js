/* ---------- 3. Pourcentage ionique : le nuage de la liaison se déforme (refonte lot CB, 26/12/2026 : schéma 2D animé) ---------- */
/* [formule, μ mesuré (D), distance (pm), Δχ, atome δ+, atome δ−, position de l'étiquette sur le graphe] ; molécules isolées, en phase gazeuse */
var HX = {
  h2:["H₂", 0, 74.1, 0, "H", "H", [12, -11, "left"]], hi:["HI", 0.45, 160.9, 0.46, "H", "I", [0, -14, "center"]], hbr:["HBr", 0.83, 141.4, 0.76, "H", "Br", [9, 10, "left"]], hcl:["HCl", 1.11, 127.4, 0.96, "H", "Cl", [-7, -13, "right"]],
  hf:["HF", 1.83, 91.7, 1.78, "H", "F", [11, 12, "left"]], nacl:["NaCl", 9.00, 236.1, 2.23, "Na", "Cl", [-10, -11, "right"]], kcl:["KCl", 10.27, 266.7, 2.34, "K", "Cl", [4, 17, "left"]], lif:["LiF", 6.33, 156.4, 3.00, "Li", "F", [4, 17, "center"]]
};
SFA.sim({
  id:"uc-c03-pourcentage-ionique", ch:"c03", tag:"Polarité",
  titre:"Caractère ionique d'une liaison : μ = δ·e·d",
  resume:"Regarde le nuage d'électrons de la liaison glisser vers l'atome le plus électronégatif quand Δχ augmente. De μ mesuré et de la distance d, on déduit le pourcentage ionique, comparé à la courbe de Pauling.",
  but:"De H₂ à LiF, l'écart d'électronégativité Δχ augmente et le nuage de la liaison se déforme : partagé, puis penché, puis presque tout entier sur un seul atome. Compare la flèche rouge (μ mesuré) à la flèche grise e·d, le moment qu'on aurait si un électron entier était passé d'un atome à l'autre : leur rapport est le pourcentage ionique. Glisse sur le graphe pour choisir Δχ.",
  aRetenir:"μ = δ·e·d, donc δ = μ/(e·d) : le pourcentage ionique est δ × 100 %. Pour une liaison 100 % ionique, μ = e·d (≈ 4,8 D par Å). Le caractère ionique grandit avec Δχ ; la formule de Pauling 100·(1 − e<sup>−Δχ²/4</sup>) en donne la tendance. Exemple HCl : 1,11 D mesurés pour e·d = 6,12 D, soit 18 % (Pauling : 21 %).",
  piege:"Ne confonds pas un moment dipolaire élevé (grand μ, qui peut venir d'une grande distance d) et un caractère ionique élevé (δ proche de 1). HI est moins polaire que HF non parce que d serait plus petit, mais parce que δ est plus faible. Le seuil Δχ ≈ 1,7 n'est qu'indicatif : HF (Δχ = 1,78) reste une molécule covalente très polaire. Aucune de ces liaisons n'est ionique à 100 %, même LiF. Les valeurs de NaCl, KCl et LiF sont celles de molécules isolées en phase gazeuse, pas des cristaux ; le nuage dessiné est un modèle.",
  build:function(k, S){
    var c = k.canvas(600, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 585 : 600; });
    var ms = k.select("Molécule diatomique", Object.keys(HX).map(function(q){ var h = HX[q]; return [q, h[0] + (h[4] === "H" ? "" : " (gaz)") + " · Δχ = " + S.fmt(h[3], 2)]; }).concat([["libre", "Δχ au choix (formule de Pauling)"]]), "h2", function(){ demo.stop(); if (ms.value !== "libre") go(ms.value); else free(st.x); });
    var sl = k.slider("Différence d'électronégativité Δχ", 0, 3.3, 0.01, 0, "", function(v){ demo.stop(); free(v); });
    var demo = D.demo(k, function(){ st.step = 0; st.t0 = st.T; st.seen = {}; st.trace = 0; st.x = 0; st.p = 0; st.d = 74.1; st.key = st.pk = "h2"; go(SEQ[0]); });
    var ro = k.readouts(["μ mesuré", "e·d (100 % ionique)", "Charge partielle δ", "% ionique (mesuré)", "% ionique (Pauling)"]);
    var nt = k.note("", "");
    var E = 1.602e-19, SEQ = ["h2", "hcl", "hf", "nacl", "lif"], HOLD = [2.8, 2.8, 2.0, 5.2, 5.2];
    function ed(h){ return E * h[2] * 1e-12 / DEBYE; }
    function pct(h){ return h[1] / ed(h) * 100; }
    function paul(x){ return 100 * (1 - Math.exp(-x * x / 4)); }
    var st = {key:"h2", pk:"h2", x:0, p:0, d:74.1, x0:0, p0:0, d0:74.1, u:1, t:0, T:0, t0:0, step:0, seen:{}, trace:0, drag:false}, G = {}, tick = clock();
    var dots = []; for (var i0 = 0; i0 < 110; i0++) dots.push({l:Math.random(), v:0.6 + Math.random() * 0.9, w:Math.random(), n:null});
    function go(q){ st.pk = st.u < 1 ? st.pk : st.key; st.key = q; st.dur = demo.on && q === "nacl" ? 2 : 1; st.x0 = st.x; st.p0 = st.p; st.d0 = st.d; st.u = 0; st.f = 0; st.t = 0; ms.set(q); }
    function free(v){ v = Math.round(v * 100) / 100; st.key = st.pk = "libre"; st.d = 150; st.x = v; st.p = paul(v); st.u = 1; st.t = 9; st.trace = Math.max(st.trace, v); ms.set("libre"); sl.set(v); }
    c.pointer(function(type, p){
      var g = G.gr, inn = g && p.x > g.x0 - 12 && p.x < g.x1 + 12 && p.y > g.y1 - 14 && p.y < g.y0 + 18;
      if (type === "move"){ c.cv.style.cursor = inn ? "ew-resize" : "default"; return; }
      if (type === "up"){ st.drag = false; return; }
      if (type === "down" && inn){ st.drag = true; demo.stop(); var hit = null; Object.keys(HX).forEach(function(q){ var h = HX[q]; if (Math.hypot(g.X(h[3]) - p.x, g.Y(pct(h)) - p.y) < 13) hit = q; }); if (hit){ st.drag = false; go(hit); return; } }
      if (st.drag){ free(D.clamp((p.x - g.x0) / (g.x1 - g.x0) * 3.3, 0, 3.3)); render(); }
    });
    /* nuage de la paire liante : ψ = cA·φA + cB·φB (gaussiennes) → trois taches : sur A, sur B et entre les deux */
    function cloud(p, sep, smax){ var q = D.clamp(p / 100, 0, 1), cA = Math.sqrt((1 - q) / 2), cB = Math.sqrt((1 + q) / 2), s = Math.min(smax || 99, sep * 0.33), ov = Math.exp(-sep * sep / (4 * s * s)), w = [cA * cA, cB * cB, 2 * cA * cB * ov], n = w[0] + w[1] + w[2]; return {w:w.map(function(v){ return v / n; }), s:s}; }
    function gauss(){ var u = Math.random() || 1e-9; return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * Math.random()); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), ar = st.u >= 1, kd = ar || st.f >= 0.27 ? st.key : st.pk, fr = st.key === "libre", h = fr ? null : HX[st.key], i;
      var x = st.x, p = st.p, fd = kd === "libre", at = fd ? ["A", "B"] : [HX[kd][4], HX[kd][5]];
      c.clear(); D.paper(ctx, W, H);
      var pt = Math.round(p), type = fr ? (x < 0.4 ? "covalente apolaire" : x < 1.5 ? "covalente polaire" : x <= 2.1 ? "entre les deux" : "plutôt ionique") : p < 4 ? "covalente apolaire" : p < 35 ? "covalente polaire" : p < 51.5 ? "covalente très polaire" : "plutôt ionique", tc = /apolaire/.test(type) ? D.GREEN : /ionique/.test(type) ? D.RED : D.ORANGE;
      var ask = demo.on && st.step === 0 && st.T - st.t0 < 2.5, y0 = headCard(ctx, W, ask ? [["covalente ou ionique ?", D.BLUE]] : !ar ? [["Δχ = " + fx(x, 2), D.INK]] : [[(fr ? "Δχ = " + fx(x, 2) : h[0]) + " : ", D.INK], [type + ", " + pt + " %", tc]],
        ask ? ["cela dépend de l'écart d'électronégativité Δχ entre les deux atomes", "cela dépend de l'écart d'électronégativité Δχ"] : !ar ? ["l'écart d'électronégativité augmente"] : fr ? ["caractère ionique selon Pauling : 100·(1 − exp(−Δχ²/4)) = " + pt + " %", "Pauling : 100·(1 − exp(−Δχ²/4)) = " + pt + " %"] : st.key === "h2" ? ["deux atomes identiques : la paire est partagée à égalité, 0 % ionique", "deux atomes identiques : 0 % ionique"] : ["caractère ionique : μ/(e·d) = " + fx(h[1], 2) + " / " + fx(ed(h), 2) + " = " + pt + " %", "ionique : μ/(e·d) = " + fx(h[1], 2) + " / " + fx(ed(h), 2) + " = " + pt + " %"], null);
      /* ---- les deux atomes et le nuage de la liaison ---- */
      var gh = mob ? 206 : 214, sh = H - y0 - gh - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, sh);
      var sep = (mob ? 112 : 136) + (st.d - 74) / 193 * (mob ? 34 : 46), cx = cx0 + cw / 2, cy = y0 + 32 + (sh - 100) / 2, xA = cx - sep / 2, xB = cx + sep / 2, C = cloud(p, sep, (sh - 100) / 2 / 2.12), ctrs = [xA, xB, cx];
      var tr0 = !ar ? (st.pk === "libre" ? "A–B" : HX[st.pk][0]) + " → " + h[0] : fr ? ["atomes A et B quelconques", "A et B quelconques", "A–B"] : h[4] === "H" ? h[0] : [h[0] + " en phase gazeuse", h[0] + " (gaz)"], tl0 = "nuage de la paire liante"; D.T(ctx, tl0, cx0 + 14, y0 + 17, {s:13, w:800, a:"left"}); D.T(ctx, pick(ctx, [].concat(tr0), 12, 700, cw - 40 - D.tw(ctx, tl0, 13, 800)), cx0 + cw - 14, y0 + 17, {s:12, w:700, a:"right", c:D.MUT});
      ctx.save(); D.rr(ctx, cx0 + 1, y0 + 28, cw - 2, sh - 29, 10); ctx.clip();
      var base = dk ? "#6aa8ff" : "#2f6fc4"; D.raw(ctx, function(){
        C.w.forEach(function(w, q){ if (w < 0.004) return; var R = C.s * 2.15; ctx.fillStyle = D.rad(ctx, ctrs[q], cy, 0, R, [0, 0.2, 0.4, 0.6, 0.8, 1].map(function(f){ return [f, D.rgba(base, (Math.min(0.62, w * 1.05) * Math.exp(-f * f * R * R / (2 * C.s * C.s)) * (f === 1 ? 0 : 1)).toFixed(3))]; })); ctx.beginPath(); ctx.arc(ctrs[q], cy, R, 0, 6.2832); ctx.fill(); });
        /* contour : vraie ligne de niveau de la densité (marching squares, interpolation sur les arêtes) ; elle peut se couper en deux */
        var lev = 0.13, gs = 5, x0g = xA - C.s * 2.6, y0g = cy - C.s * 2.4, nxg = Math.ceil((sep + C.s * 5.2) / gs), nyg = Math.ceil(C.s * 4.8 / gs), RO = [], ex = [], q0, u0;
        for (i = 0; i <= nxg; i++){ var xx = x0g + i * gs; ex.push(C.w.map(function(w, q){ return w * Math.exp(-(xx - ctrs[q]) * (xx - ctrs[q]) / (2 * C.s * C.s)); }).reduce(function(a, b){ return a + b; }, 0)); }
        for (q0 = 0; q0 <= nyg; q0++){ var yy = y0g + q0 * gs, ey = Math.exp(-(yy - cy) * (yy - cy) / (2 * C.s * C.s)); RO.push(ex.map(function(v){ return v * ey - lev; })); }
        /* nuage détaché : le petit reste de contour autour de A n'est pas tracé s'il est plus petit que l'atome */
        var rA = Math.sqrt(Math.max(0, -2 * C.s * C.s * Math.log(lev / Math.max(1e-6, C.w[0])))), cut = rA < 32 && ctrs.length && (function(){ for (var z = 0; z <= 20; z++){ var xx = xA + sep * z / 20, v = C.w.reduce(function(a, w, q){ return a + w * Math.exp(-(xx - ctrs[q]) * (xx - ctrs[q]) / (2 * C.s * C.s)); }, 0); if (v < lev) return true; } return false; })();
        ctx.strokeStyle = D.rgba(base, 0.75); ctx.lineWidth = 1.8; ctx.lineCap = "round"; ctx.beginPath();
        for (q0 = 0; q0 < nyg; q0++) for (i = 0; i < nxg; i++){ var v0 = RO[q0][i], v1 = RO[q0][i + 1], v2 = RO[q0 + 1][i + 1], v3 = RO[q0 + 1][i], E4 = []; if ((v0 > 0) === (v1 > 0) && (v1 > 0) === (v2 > 0) && (v2 > 0) === (v3 > 0)) continue;
          var X0 = x0g + i * gs, Y0 = y0g + q0 * gs; if ((v0 > 0) !== (v1 > 0)) E4.push([X0 + gs * v0 / (v0 - v1), Y0]); if ((v1 > 0) !== (v2 > 0)) E4.push([X0 + gs, Y0 + gs * v1 / (v1 - v2)]); if ((v2 > 0) !== (v3 > 0)) E4.push([X0 + gs * v3 / (v3 - v2), Y0 + gs]); if ((v3 > 0) !== (v0 > 0)) E4.push([X0, Y0 + gs * v0 / (v0 - v3)]);
          for (u0 = 0; u0 + 1 < E4.length; u0 += 2){ if (cut && E4[u0][0] < xA + sep * 0.3) continue; ctx.moveTo(E4[u0][0], E4[u0][1]); ctx.lineTo(E4[u0 + 1][0], E4[u0 + 1][1]); } }
        ctx.stroke();
        /* scintillement : positions possibles des deux électrons de la liaison */
        dots.forEach(function(q){ if (!q.n) return; var X = ctrs[q.n[0]] + q.n[1] * C.s, Y = cy + q.n[2] * C.s, al = Math.sin(Math.PI * q.l); ctx.globalAlpha = 0.75 * al; ctx.fillStyle = dk ? "#cfe2ff" : "#123f7d"; ctx.beginPath(); ctx.arc(X, Y, 1.7, 0, 6.2832); ctx.fill(); }); ctx.globalAlpha = 1;
      });
      ctx.restore();
      /* noyaux (avec leurs électrons internes) */
      var big = {H:15, F:19, Cl:23, Br:25, I:27, Li:18, Na:22, K:25, A:21, B:21};
      [[xA, at[0], 0], [xB, at[1], 1]].forEach(function(q){ var r = big[q[1]] || 21; if (fd) D.raw(ctx, function(){ D.ball(ctx, q[0], cy, r, q[2] ? "#5b6e86" : "#9aa6b5"); D.T(ctx, q[1], q[0], cy + 0.5, {s:17, w:800, c:"#ffffff"}); }); else atom3(ctx, q[0], cy, r, q[1], q[1], 16); });
      /* charges partielles : leur taille suit δ */
      if (p > 1){ var fs = 15 + 9 * p / 100, dl = ar ? "0," + ("0" + pt).slice(-2) : ""; if (pt >= 100) dl = "1,00";
        D.T(ctx, "δ+", xA - (big[at[0]] || 21) - 20, cy - 24, {s:fs, w:800, c:D.BLUE, halo:dk ? null : "rgba(255,255,255,.95)"}); D.T(ctx, "δ−", xB + (big[at[1]] || 21) + 20, cy - 24, {s:fs, w:800, c:D.RED, halo:dk ? null : "rgba(255,255,255,.95)"});
      }
      /* moments comparés : e·d (de noyau à noyau) et μ, à la même échelle */
      var yq = y0 + sh - 54, yr = y0 + sh - 24, len = sep * p / 100, ga = "#8a97a8";
      [xA, xB].forEach(function(q){ D.line(ctx, [[q, cy + 30], [q, yq - 6]], "rgba(95,107,122,.4)", 1.2, [3, 4]); });
      D.arrow(ctx, xA, yq, xB, yq, ga, 5, 14); D.line(ctx, [[xA + 9, yq - 8], [xA + 9, yq + 8]], ga, 3.4);
      if (len > 2){ D.arrow(ctx, xA, yr, xA + len, yr, D.RED, 5, Math.min(14, len * 0.7)); if (len > 24) D.line(ctx, [[xA + 9, yr - 8], [xA + 9, yr + 8]], D.RED, 3.4); } else { ctx.fillStyle = D.RED; ctx.beginPath(); ctx.arc(xA, yr, 4, 0, 6.2832); ctx.fill(); }
      var lm = ar && !fr ? (h[1] ? "μ = " + fx(h[1], 2) + " D" : "μ = 0") : "μ", le = ar && !fr ? "e·d = " + fx(ed(h), 2) + " D" : "e·d", rx = xB + 12, room = cx0 + cw - 12 - rx, ls = mob ? 13 : 14, crt = D.tw(ctx, le, 12, 800) > room; if (crt) le = fx(ed(h), 2) + " D";   /* trop étroit : « e·d » passe à gauche de la flèche */
      D.T(ctx, le, rx, yq, {s:D.tw(ctx, le, ls, 800) > room ? 12 : ls, w:800, a:"left", c:D.MUT}); D.T(ctx, lm, Math.max(xA + len + 12, mob ? 0 : 0), yr, {s:ls, w:800, a:"left", c:D.RED, halo:dk ? null : "#ffffff"});
      var lft = xA - 12 - cx0 - 14; if (crt) D.T(ctx, "e·d", xA - 12, yq, {s:ls, w:800, a:"right", c:D.MUT}); else if (lft > 60){ D.T(ctx, pick(ctx, ["100 % ionique", "si 100 %"], 12, 700, lft), xA - 12, yq, {s:12, w:700, a:"right", c:D.MUT}); D.T(ctx, pick(ctx, [fr ? "Pauling" : "mesuré", ""], 12, 700, lft), xA - 12, yr, {s:12, w:700, a:"right", c:D.RED}); }
      /* ---- courbe : pourcentage ionique en fonction de Δχ ---- */
      var gy = y0 + sh + 10; D.card(ctx, cx0, gy, cw, gh);
      var gx0 = cx0 + 42, gx1 = cx0 + cw - 18, gt = gy + 32, gb = gy + gh - 38, X = function(v){ return gx0 + v / 3.3 * (gx1 - gx0); }, Y = function(v){ return gb - v / 100 * (gb - gt); }; G.gr = {X:X, Y:Y, x0:gx0, x1:gx1, y0:gb, y1:gt};
      [[0, 0.4, "#e6f3ee"], [0.4, 1.5, "#fdf3e4"], [2.1, 3.3, "#fbeceb"]].forEach(function(z){ ctx.fillStyle = z[2]; ctx.fillRect(X(z[0]), gt, X(z[1]) - X(z[0]), gb - gt); });
      /* pas de frontière nette : passage en fondu entre 1,5 et 2,1 (HF s'y trouve) */
      ctx.fillStyle = D.lin(ctx, X(1.5), 0, X(2.1), 0, [[0, "#fdf3e4"], [1, "#fbeceb"]]); ctx.fillRect(X(1.5) - 0.5, gt, X(2.1) - X(1.5) + 1, gb - gt);
      for (i = 0; i <= 100; i += 25){ D.line(ctx, [[gx0, Y(i)], [gx1, Y(i)]], i ? "rgba(19,35,58,.08)" : "rgba(19,35,58,.45)", i ? 1 : 1.4); D.T(ctx, String(i), gx0 - 7, Y(i), {s:11, w:700, a:"right", c:D.MUT}); }
      for (i = 0; i <= 3; i++) D.T(ctx, String(i), X(i), gb + 13, {s:11, w:700, c:D.MUT});
      D.T(ctx, "% ionique", cx0 + 14, gy + 16, {s:12, w:800, a:"left"}); D.T(ctx, "Δχ", gx1, gb + 27, {s:13, w:800, a:"right"}); D.T(ctx, "↔ glisse sur le graphe", gx0, gb + 27, {s:11, w:700, a:"left", c:D.MUT});
      var lgs = mob ? 11 : 12, lgx = cx0 + cw - 14 - D.tw(ctx, "points : mesurés", lgs, 700); D.T(ctx, "points : mesurés", lgx, gy + 16, {s:lgs, w:700, a:"left", c:D.INK}); D.ball(ctx, lgx - 9, gy + 16, 4.6, "#5f6b7a"); lgx -= (mob ? 24 : 32) + D.tw(ctx, "courbe : Pauling", lgs, 700); D.T(ctx, "courbe : Pauling", lgx, gy + 16, {s:lgs, w:700, a:"left", c:D.BLUE}); D.line(ctx, [[lgx - 20, gy + 16], [lgx - 5, gy + 16]], D.BLUE, 3);
      D.T(ctx, "polaire", X(1.05), gt + 11, {s:12, w:800, c:"#b06a10"}); D.T(ctx, "plutôt ionique", X(2.68), gb - 12, {s:12, w:800, c:D.RED});
      function curve(a, b2, col, w, dash){ var P = [], v; for (v = a; v < b2; v += 0.04) P.push([X(v), Y(paul(v))]); P.push([X(b2), Y(paul(b2))]); D.line(ctx, P, col, w, dash); }
      curve(0, 3.3, "rgba(95,107,122,.55)", 1.6, [4, 5]); if (st.trace > 0.02) curve(0, Math.min(3.3, st.trace), D.BLUE, 3);
            /* repère du réglage actuel, puis points mesurés et étiquettes au-dessus */
      D.line(ctx, [[X(x), gb], [X(x), Y(Math.max(p, paul(x)))]], "rgba(19,35,58,.35)", 1.4, [3, 3]);
      ctx.save(); cardFill(ctx); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(X(x), Y(paul(x)), 5.5, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore();
      Object.keys(HX).forEach(function(q){ var hh = HX[q], on = q === st.key && ar, vis = st.seen[q] || !demo.on; if (!vis && !on) return; var px = X(hh[3]), py = Y(pct(hh)); if (on) D.glow(ctx, px, py, 17, "#c8372d", 0.4); D.ball(ctx, px, py, on ? 7 : 4.6, on ? "#c8372d" : "#5f6b7a"); });
      Object.keys(HX).forEach(function(q){ var hh = HX[q], on = q === st.key && ar, vis = st.seen[q] || !demo.on; if (!vis && !on) return; var o = hh[6]; D.T(ctx, hh[0], X(hh[3]) + o[0], Y(pct(hh)) + o[1], {s:on ? 14 : 12, w:800, a:o[2], c:on ? D.RED : D.INK, halo:dk ? null : "rgba(255,255,255,.95)"}); });
      /* ---- lectures ---- */
      ro.set(0, fr ? "—" : h[1] ? fx(h[1], 2) + " D" : "0 D"); ro.set(1, fr ? "—" : fx(ed(h), 2) + " D"); ro.set(2, fr ? fx(p / 100, 2) : fx(pct(h) / 100, 2)); ro.set(3, fr ? "—" : Math.round(pct(h)) + " %"); ro.set(4, Math.round(paul(fr ? x : h[3])) + " %");
      nt.set(fr ? "Avec Δχ = " + fx(x, 2) + ", la formule de Pauling donne " + pt + " % de caractère ionique : une tendance, pas une mesure. Clique sur un point pour voir une vraie molécule." : st.key === "h2" ? "Δχ = 0 : la paire liante est partagée à égalité, la liaison est covalente apolaire et μ = 0." :
        h[0] + " : δ = μ/(e·d) = " + fx(h[1], 2) + " / " + fx(ed(h), 2) + " = " + fx(pct(h) / 100, 2) + ", soit " + Math.round(pct(h)) + " % ionique. La formule de Pauling donne " + Math.round(paul(h[3])) + " %" + (Math.abs(paul(h[3]) - pct(h)) > 9.5 ? " : l'écart rappelle que ce n'est qu'une tendance." : "."), "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(), r, q; st.T += dt; st.t += dt;
      if (st.u < 1){ st.u = Math.min(1, st.u + dt / (0.9 * (st.dur || 1))); var h = HX[st.key], e = D.ease(st.u); st.f = e; /* les atomes changent au premier quart du passage (Δχ ≈ 1,9 de HF à NaCl), avant que le nuage ne se détache */ st.x = D.lerp(st.x0, h[3], e); st.p = D.lerp(st.p0, pct(h), e); st.d = D.lerp(st.d0, h[2], e); sl.set(st.x); if (st.u >= 1){ st.x = h[3]; st.p = pct(h); st.d = h[2]; } }
      if (st.u >= 1 && st.key !== "libre") st.seen[st.key] = 1; st.trace = Math.max(st.trace, st.x);
      var C = cloud(st.p, 200); dots.forEach(function(o){ o.l += dt * o.v; if (o.l >= 1 || !o.n){ o.l = o.n ? 0 : o.l % 1; r = Math.random(); q = r < C.w[0] ? 0 : r < C.w[0] + C.w[1] ? 1 : 2; do { o.n = [q, gauss(), gauss()]; } while (Math.hypot(o.n[1], o.n[2]) > 2.3); } });
      if (demo.on && st.u >= 1 && st.t > 0.9 + HOLD[st.step]){ st.step = (st.step + 1) % SEQ.length; if (!st.step){ st.t0 = st.T; st.seen = {}; st.trace = 0; st.x = 0; st.p = 0; st.d = 74.1; st.key = st.pk = "h2"; } go(SEQ[st.step]); }
      render();
    });
    lp.play();
  }
});
