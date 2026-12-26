/* ---------- 5. Michaelis-Menten : douze enzymes, leurs sites et la courbe v([S]) ---------- */
SFA.sim({
  id:"uc-c07-michaelis-menten", ch:"c07", tag:"Enzymes",
  titre:"Michaelis-Menten et inhibiteurs",
  resume:"Des sites actifs qui se remplissent, la saturation, K<sub>m</sub>, l’inhibition compétitive ou non compétitive, le double inverse.",
  but:"Douze enzymes transforment le substrat S en produit P. Augmente [S] (curseur, ou glisse le point du graphe) : les sites se remplissent, la vitesse monte, puis plafonne. Quand la moitié des sites sont occupés, [S] = K<sub>m</sub>. Ajoute ensuite un inhibiteur, et compare la courbe directe au tracé de Lineweaver-Burk.",
  aRetenir:"v = V<sub>max</sub>[S]/(K<sub>m</sub> + [S]). v = V<sub>max</sub>/2 quand [S] = K<sub>m</sub>. Compétitif : K<sub>m</sub>′ = K<sub>m</sub>(1 + [I]/K<sub>i</sub>), V<sub>max</sub> inchangée. Non compétitif : V<sub>max</sub>′ = V<sub>max</sub>/(1 + [I]/K<sub>i</sub>), K<sub>m</sub> inchangée. Lineweaver-Burk : 1/v = (K<sub>m</sub>/V<sub>max</sub>)(1/[S]) + 1/V<sub>max</sub>.",
  piege:"V<sub>max</sub> n’est jamais « atteinte » : v tend vers V<sub>max</sub>. Le tracé 1/v amplifie l’erreur des faibles concentrations. Pour [S] ≪ K<sub>m</sub>, la cinétique est d’ordre 1 ; pour [S] ≫ K<sub>m</sub>, d’ordre 0.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var mode = k.seg("Tracé", [["d", "v contre [S]"], ["i", "1/v contre 1/[S]"]], "d", man);
    var s = k.slider("Substrat [S]", 0.1, 30, 0.1, 4, "mmol/L", man);
    var inh = k.seg("Inhibiteur", [["0", "aucun"], ["c", "compétitif"], ["n", "non compétitif"]], "0", man);
    var ci = k.slider("[I] (K<sub>i</sub> = 1 mmol/L)", 0, 5, 0.25, 2, "mmol/L", man);
    var vm = k.slider("V<sub>max</sub>", 10, 100, 5, 60, "µmol/(L·min)", man);
    var km = k.slider("K<sub>m</sub>", 0.2, 10, 0.2, 2, "mmol/L", man);
    var demo = D.demo(k, function(){ st.t = 0; st.F0 = true; });
    var ro = k.readouts(["v à cette [S]", "v / V<sub>max</sub>", "K<sub>m</sub> apparent", "V<sub>max</sub> apparent"]);
    var nt = k.note("", "");
    var N = 12, TB = 1.5, st = {M:{}, F0:true, t:0, T:0, F:0.03, Z:0, dt:0, hit:30, tr:1, msg:null, sat:0, drag:false}, G = {}, tick = X.clock(), PM = [0, 7, 3, 10, 5, 1, 8, 4, 11, 2, 9, 6], PZ = [4, 9, 1, 6, 11, 3, 8, 0, 5, 10, 2, 7], LAY = {};
    var CS = "#ea8a24", CP = "#8a3fa8", CI = "#c8372d", CE = "#7fa6d2";
    function man(){ demo.stop(); st.hit = 30; st.tr = 1; st.msg = null; st.key = null; st.F0 = true; }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ man(); st.drag = true; G.fx = G.ax; } if (st.drag && type !== "up"){ var x = G.fx.ix(p.x); if (mode.value === "i") x = x <= 1 / 30 ? 30 : 1 / x; s.set(Math.round(D.clamp(x, 0.1, 30) * 10) / 10); render(); } if (type === "up"){ st.drag = false; G.fx = null; } });
    /* disposition : enzymes en rangées, places du substrat et de l'inhibiteur dans les couloirs */
    function lay(W, x0, y0, w, h){ var id = W + "/" + h; if (LAY[id]) return LAY[id]; var nx = W < 420 ? 4 : 6, ny = N / nx, cw = w / nx, chh = h / ny, fR, E = [], P, i, j, dm, q, Rr, rs;
      for (i = 0; i < N; i++) E.push([x0 + (i % nx + 0.5) * cw + (Math.floor(i / nx) % 2 ? 1 : -1) * cw * 0.05, y0 + (Math.floor(i / nx) + 0.5) * chh + chh * 0.12]);
      for (fR = 1; fR > 0.7; fR -= 0.03){ Rr = Math.min(cw * 0.375, chh * 0.335) * fR; rs = Rr * 0.355; P = []; dm = 30;   /* enzymes un peu plus petites si les 36 places ne tiennent pas dans les couloirs */
        for (j = 0; j < 9000 && P.length < 36; j++){ if (j && j % 900 === 0) dm *= 0.92; q = [x0 + rs + X.hs(j, 21) * (w - 2 * rs), y0 + rs + X.hs(j, 22) * (h - 2 * rs)];
          if (E.some(function(e){ return Math.hypot(e[0] - q[0], e[1] - q[1]) < Rr * 1.05 + rs + 3 || (Math.abs(q[0] - e[0]) < rs * 2.1 + 2 && q[1] < e[1] && q[1] > e[1] - Rr * 1.7 - rs) || (fR > 0.8 && Math.hypot(e[0] - Rr * 0.8 - q[0], e[1] - Rr * 1.7 - q[1]) < 1.7 * rs); })) continue; if (P.some(function(p){ return Math.hypot(p[0] - q[0], p[1] - q[1]) < Math.max(dm, 2 * rs + 4.5); })) continue; P.push(q); }
        if (P.length >= 36) break; }
      /* les cinq places les plus éloignées des couloirs d’arrivée vont à l’inhibiteur (fin de liste) */
      P.forEach(function(p){ p[2] = Math.min.apply(null, E.map(function(e){ return Math.hypot(e[0] + Rr * 0.4 - p[0], e[1] - Rr * 1.3 - p[1]); })); }); var F5 = P.slice().sort(function(a, b){ return b[2] - a[2]; }).slice(0, 5); P = P.filter(function(p){ return F5.indexOf(p) < 0; }).concat(F5);
      return (LAY[id] = {E:E, P:P, R:Rr, rs:rs}); }
    function hexa(ctx, x, y, r, col, a, bar){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= a == null ? 1 : D.clamp(a, 0, 1); ctx.beginPath(); for (var i = 0; i < 6; i++){ var g = i * Math.PI / 3; ctx[i ? "lineTo" : "moveTo"](x + Math.cos(g) * r, y + Math.sin(g) * r); } ctx.closePath(); ctx.fillStyle = D.lin(ctx, x - r, y - r, x + r, y + r, [[0, D.shade(col, 0.4)], [0.5, col], [1, D.shade(col, -0.25)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, -0.42); ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke();
      if (bar){ ctx.strokeStyle = "#ffffff"; ctx.lineWidth = Math.max(1.8, r * 0.3); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - r * 0.42, y); ctx.lineTo(x + r * 0.42, y); ctx.stroke(); } ctx.restore(); }); }
    function tri(ctx, x, y, r, a){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= a == null ? 1 : a; ctx.translate(x, y); ctx.beginPath(); ctx.moveTo(-r * 0.95, 0); ctx.lineTo(r * 0.75, -r * 0.92); ctx.lineTo(r * 0.75, r * 0.92); ctx.closePath(); ctx.fillStyle = D.lin(ctx, -r, -r, r, r, [[0, D.shade(CI, 0.35)], [1, D.shade(CI, -0.15)]]); ctx.fill(); ctx.strokeStyle = D.shade(CI, -0.42); ctx.lineWidth = 1; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); }); }
    function enzyme(ctx, x, y, Rr, off, def){ var dk = D.dk(ctx), q = def * 0.09, col = off ? (dk ? "#5d6b80" : "#b4bfcd") : (dk ? "#4f7fb8" : CE);
      D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); ctx.scale(Rr, Rr); ctx.beginPath(); ctx.moveTo(0.45 - q, -0.86); ctx.bezierCurveTo(0.86, -0.78, 1.08, -0.42, 1.06, 0.04); ctx.lineTo(0.70, 0.22); ctx.lineTo(1.0, 0.42); ctx.bezierCurveTo(0.86, 0.86, 0.42, 1.02, 0, 1); ctx.bezierCurveTo(-0.62, 1.0, -1.06, 0.56, -1.05, 0); ctx.bezierCurveTo(-1.04, -0.44, -0.84, -0.78, -0.45 + q, -0.86); ctx.lineTo(-0.40 + q, -0.50); ctx.lineTo(-0.205, -0.155); ctx.lineTo(0.205, -0.155); ctx.lineTo(0.40 - q, -0.50); ctx.closePath();
        if (!dk){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; } ctx.fillStyle = D.rad(ctx, -0.35, -0.3, 0.05, 1.6, [[0, D.shade(col, 0.5)], [0.55, col], [1, D.shade(col, -0.3)]]); ctx.fill(); ctx.shadowColor = "transparent"; ctx.strokeStyle = D.shade(col, -0.45); ctx.lineWidth = 1.4 / Rr; ctx.lineJoin = "round"; ctx.stroke(); ctx.restore(); }); }
    function fr(x){ return x - Math.floor(x); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, sm = W < 330, dk = D.dk(ctx), Sv = Math.round(s.value * 10) / 10, VM = vm.value, KM = Math.round(km.value * 10) / 10, md = inh.value, I = md === "0" ? 0 : ci.value, kI = 1 + I, Ka = md === "c" ? KM * kI : KM, Va = md === "n" ? VM / kI : VM, v = Va * Sv / (Ka + Sv), v00 = VM * Sv / (KM + Sv), i;
      var th = Sv / (Ka + Sv), io = md === "c" ? KM * I / (Ka + Sv) : 0, li = 1 - th - io, i2 = md === "n" ? I / kI : 0, Tp = TB / th, mc = io > 0 ? 3 : 1;   /* avec un inhibiteur compétitif : trois tours pour un séjour de I, trois fois plus long (mêmes parts de temps) */
      st.F = fr(st.F + st.dt / Tp / mc); st.Z = fr(st.Z + st.dt / 7);
      var cv = dk ? "#7fb2ff" : "#1a5fa8", cr = dk ? "#ff8a7e" : "#c8372d", co = dk ? "#ffb35c" : "#b4600a", cg = dk ? "#4fd0a0" : "#0f7a5c", hal = X.halo(ctx), I0 = I > 0;
      function net(t){ return t.indexOf(",") < 0 ? t : t.replace(/0+$/, "").replace(/,$/, ""); } function n1(x){ return x > 0 && x < 0.995 ? X.sg(x, 2) : net(X.fx(x, 1)); } function n2(x){ return net(X.fx(x, 2)); }
      var sS = net(X.fx(Sv, 1)), dV, sV; for (dV = 1; dV < 6; dV++){ sV = net(X.fx(Va, dV)); if (Math.abs(+sV.replace(",", ".") - Va) < 0.02 && n1(+sV.replace(",", ".") * Sv / (Ka + Sv)) === n1(v)) break; }   /* V_max′ : assez de chiffres pour que l’opération écrite redonne v */
      c.clear(); D.bg(ctx, W, H, 24);
      /* état des douze enzymes : cycle lié → libre → (inhibiteur) → libre ; la part du cycle passée liée vaut exactement [S]/(Km′ + [S]) */
      var sy = 90, sh = 250, L = lay(W, 22, sy + 40, W - 44, sh - 40 - 34), nl = 0, EN = [];
      for (i = 0; i < N; i++){ var pz = fr(st.Z + PZ[i] / N), x = fr(st.F + PM[i] / N) * mc, c1 = 1 - io, fi = mc * c1, e = {A:pz < i2, pz:pz, S:false, I:false, tl:0, ts:9, tb:9, ti:9, tr:9};
        if (x < fi){ var kc = Math.min(mc - 1, Math.floor(x / c1)), y = x - kc * c1; e.S = y < th; e.tl = y * Tp; if (!e.S) e.ts = (y - th) * Tp; e.tb = (c1 - y + (kc === mc - 1 ? mc * io : 0)) * Tp; } else { e.I = io > 0; e.ti = (x - fi) * Tp; e.tr = (mc - x) * Tp; e.ts = li * Tp + e.ti; e.tb = e.tr; }
        e.Ar = fr(pz - e.ts / 7) < i2; if (e.S) nl++; EN.push(e); }
      var demi = Math.abs(Sv - Ka) < 0.051, sature = Sv >= 14.9 * Ka || st.key === "sat";
      var big, small, chip = {t:X.fx(th * 100, 0) + " % des sites", c:co};
      if (I0){ big = [["v = " + n1(v), cr], [" au lieu de " + n1(v00)]]; small = md === "c" ? (th > 1.5 * io ? ["µmol/(L·min) · V_{max} inchangée, K_{m}′ = " + n2(Ka) + " mmol/L", "V_{max} inchangée, K_{m}′ = " + n2(Ka) + " mmol/L", "V_{max} inchangée, K_{m}′ = " + n2(Ka)] : ["µmol/(L·min) · I prend la place de S : K_{m}′ = " + n2(Ka) + " mmol/L", "I prend la place de S : K_{m}′ = " + n2(Ka) + " mmol/L", "I prend la place de S : K_{m}′ = " + n2(Ka)]) : ["µmol/(L·min) · enzymes bloquées : V_{max}′ = " + sV, "enzymes bloquées : V_{max}′ = " + sV]; chip = null; }
      else if (demi && st.key !== "monte"){ big = [["[S] = K_{m} = " + n1(KM) + " mmol/L", co]]; small = ["v = V_{max}/2 = " + n1(v) + " µmol/(L·min) : " + nl + " sites sur 12 occupés", "v = V_{max}/2 = " + n1(v) + " : " + nl + " sites sur 12 occupés", "v = V_{max}/2 = " + n1(v) + " : " + nl + " sites sur 12"]; chip = null; }
      else if (sature){ big = [["v tend vers V_{max} = " + n1(VM), cr]]; small = ["v = " + n1(v) + " µmol/(L·min) : presque tous les sites sont occupés", "v = " + n1(v) + " : presque tous les sites occupés", "v = " + n1(v) + " : sites presque tous pris"]; chip = null; }
      else { big = [["v = " + n1(v) + " µmol/(L·min)"]]; small = ["[S] = " + sS + " mmol/L · sites occupés : " + nl + " sur 12"]; }
      X.head(ctx, W, big, small, chip);
      /* ---- scène ---- */
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"}); D.raw(ctx, function(){ D.rr(ctx, 18, sy + 36, W - 36, sh - 36 - 32, 10); ctx.fillStyle = dk ? "rgba(90,140,200,.16)" : "#eaf3fb"; ctx.fill(); });
      var msg = st.msg || (I0 ? (md === "c" ? (th > 1.5 * io ? ["Beaucoup de substrat : S l’emporte sur I", "S l’emporte sur I"] : ["L’inhibiteur occupe le site actif", "I occupe le site actif"]) : ["L’inhibiteur se fixe ailleurs et bloque l’enzyme", "I se fixe ailleurs et bloque l’enzyme", "I se fixe ailleurs et bloque"]) : demi ? ["La moitié des sites sont occupés", "Moitié des sites occupés"] : th > 0.9 ? ["Enzymes saturées : S fait la queue", "Saturation : S fait la queue"] : ["Plus de substrat, plus de sites occupés", "Plus de S, plus de sites occupés"]);
      X.msg(ctx, st.M, msg, W, sy + 20, D.INK, st.T, st.F0); st.F0 = false;
      var nS = Math.max(1, Math.round(Sv)), nI = I0 ? Math.max(1, Math.round(I)) : 0, Rr = L.R, rs = L.rs, used = {}, P = L.P, nP = P.length; nS = Math.min(nS, nP - nI);
      function wp(j){ return [P[j][0] + Math.sin(st.T * 0.9 + j * 2.3) * 2.2, P[j][1] + Math.cos(st.T * 0.8 + j * 1.7) * 2.2]; }
      /* chaque enzyme puise dans la place libre la plus proche de son site */
      EN.forEach(function(e, j){ var a = L.E[j], best = 1e9, q; e.x = a[0]; e.y = a[1]; e.sl = null; for (q = 0; q < nS; q++){ if (used[q] || P[q][1] > a[1] - Rr * 0.7) continue; var d = Math.hypot(P[q][0] - a[0], P[q][1] - a[1] + Rr); if (d < best){ best = d; e.sl = q; } } if (best > Rr * 3.2) e.sl = null; if (e.sl != null) used[e.sl] = 1; best = 1e9; e.sI = null; for (q = nP - nI; q < nP; q++){ d = Math.hypot(P[q][0] - a[0], P[q][1] - a[1]); if (d < best){ best = d; e.sI = q; } } });
      var al = {}; EN.forEach(function(e){ if (e.sl == null) return; var t = e.S ? e.tl : -1; if (e.tb < 0.5) al[e.sl] = 0; else if (t >= 0) al[e.sl] = Math.min(1, t / 0.5); });
      for (i = 0; i < nS; i++){ var q = wp(i), aa = al[i] == null ? 1 : al[i]; if (aa > 0.02) hexa(ctx, q[0], q[1], rs, CS, aa); }
      for (i = nP - nI; i < nP; i++){ q = wp(i); if (md === "c") hexa(ctx, q[0], q[1], rs, CI, 1, true); else tri(ctx, q[0], q[1], rs * 0.95); }
      EN.forEach(function(e){ enzyme(ctx, e.x, e.y, Rr, e.A || e.I, e.A ? 1 : 0); });
      EN.forEach(function(e){ var sx = e.x, sY = e.y - Rr * 0.485, w0 = [e.x + Rr * 0.55, e.y - Rr * 1.42], u;
        var LV = 0.25, tx = e.S ? e.tl - (TB - LV) : e.ts + LV, sort = tx > 0 && tx < 1.05;   /* le produit quitte le site avant que le substrat suivant n’y entre */
        if (e.S && tx <= 0){ var cvr = e.A ? 0 : D.ease(X.u(e.tl, TB * 0.48, TB * 0.76)); if (cvr > 0 && cvr < 1) D.raw(ctx, function(){ D.glow(ctx, sx, sY, Rr * 0.95, "#ffcf6b", 0.8 * Math.sin(Math.PI * cvr)); }); hexa(ctx, sx, sY, rs, cvr > 0.5 ? CP : CS, 1); }
        if (e.I){ var ui = D.ease(e.ti / 0.3), uo2 = D.ease(X.u(0.3 - e.tr, 0, 0.3)); hexa(ctx, D.lerp(w0[0] + 4, sx, ui) - Rr * 0.7 * uo2, D.lerp(w0[1], sY, ui) - Rr * 1.1 * uo2, rs, CI, Math.min(1, 0.3 + e.ti / 0.3) * (1 - uo2), true); }
        if (e.A) tri(ctx, e.x + Rr * 0.93, e.y + Rr * 0.22, rs * 0.9);
        /* substrat qui arrive, produit qui repart */
        if (e.tb < 0.5){ u = 1 - e.tb / 0.5; var p0 = e.sl != null ? wp(e.sl) : [w0[0] + Rr * 0.12, w0[1] - 3], ap = e.sl != null ? 1 : Math.min(1, u * 3), Q = u < 0.76 ? [D.lerp(p0[0], w0[0], D.ease(u / 0.76)), D.lerp(p0[1], w0[1], D.ease(u / 0.76))] : [D.lerp(w0[0], sx, (u - 0.76) / 0.24), D.lerp(w0[1], sY, (u - 0.76) / 0.24)]; hexa(ctx, Q[0], Q[1], rs, CS, ap); }
        if (sort){ u = tx / 1.05; var uo = 1 - Math.pow(1 - u, 2.6); hexa(ctx, sx - Rr * 0.8 * uo, sY - Rr * 1.22 * uo, rs, (e.S ? e.A : e.Ar) ? CS : CP, 1 - Math.pow(u, 3)); } });
      /* légende */
      var ly = sy + sh - 16, lx = 24, fz = mob ? 12.5 : 14, LS = I0 ? [["enzyme", "substrat S", "produit P", "inhibiteur I"], ["enzyme", "S", "P", "inhibiteur I"], ["enz.", "S", "P", "inhib. I"]] : [["enzyme", "substrat S", "produit P"]], tw = 0, LG = null;
      LS.some(function(g){ LG = g; tw = g.reduce(function(m, q){ return m + D.tw(ctx, q, fz, 700) + 20; }, 0); return tw + 9 * (g.length - 1) <= W - 50; });   /* libellés complets s’ils tiennent à la largeur mesurée */
      var gp = Math.min(24, (W - 50 - tw) / Math.max(1, LG.length - 1));
      LG.forEach(function(g, j){ if (j === 0) enzyme(ctx, lx + 7, ly, 8, false, 0); else if (j === 3 && md === "n") tri(ctx, lx + 7, ly, 7); else hexa(ctx, lx + 7, ly, 7, [0, CS, CP, CI][j], 1, j === 3); D.T(ctx, g, lx + 19, ly, {s:fz, w:700, a:"left"}); lx += 20 + D.tw(ctx, g, fz, 700) + gp; });
      /* ---- graphe ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var a, dir = mode.value === "d";
      if (dir){ var ym = VM * 1.14; a = X.plot(ctx, {L:50, R:W - 28, T:gy + 34, B:gy + gh - 84, x0:0, x1:30, y0:0, y1:ym, xt:X.ticks(0, 30, 6), yt:X.ticks(0, ym, 5), tx:11, ty:14, yl:"v (µmol/(L·min))", ylx:22, xl:"[S] (mmol/L)"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
        var f0 = function(x){ return VM * x / (KM + x); }, f1 = function(x){ return Va * x / (Ka + x); }, sh1 = st.sat > 0.01;
        if (sh1){ ctx.save(); ctx.globalAlpha = st.sat; D.line(ctx, [[a.L, a.Y(VM)], [a.R, a.Y(VM)]], cr, 1.7, [7, 5]); if (I0 && md === "n") D.line(ctx, [[a.L, a.Y(Va)], [a.R, a.Y(Va)]], cr, 1.7, [7, 5]); ctx.restore(); }
        X.clipFn(ctx, a, function(){ if (I0) D.line(ctx, X.pts(a, f0, 0, 30, 90), "#7f8b9a", 1.9, [5, 5]); if (st.tr) D.line(ctx, X.pts(a, f1, 0, 30, 90), D.rgba(cv, 0.35), 2); D.line(ctx, X.pts(a, f1, 0, demo.on ? st.hit : Sv, 90), cv, 3.4); });
        var OB = [[a.X(Sv) - 9, a.Y(v) - 9, a.X(Sv) + 9, a.Y(v) + 9]]; if (st.km > 0.01 && Ka <= 30){ ctx.save(); ctx.globalAlpha = st.km; D.line(ctx, [[a.L, a.Y(Va / 2)], [a.X(Ka), a.Y(Va / 2)], [a.X(Ka), a.B]], co, 2, [4, 4]); X.dot(ctx, a.X(Ka), a.B, co, 4.5); var pr = I0 && md === "c" ? "′" : "", kx = a.X(Ka) + 9, tl = "K_{m}" + pr + " = " + n2(Ka); var hau = a.B - a.Y(Va / 2) < 26 && a.B - a.Y(Va) < 40, xm = hau && I0 && md === "n" ? a.R - 14 - D.tw(ctx, "V_{max}′ = " + sV, 14, 800) : a.R;   /* ne pas passer sous « V_max′ » */ if (kx + D.tw(ctx, tl, 14, 800) > xm) kx = a.X(Ka) - 9 - D.tw(ctx, tl, 14, 800); OB.push([kx, a.B - 40, kx + D.tw(ctx, tl, 14, 800), a.B], [a.X(Ka) - 8, a.Y(Va / 2) - 6, a.X(Ka) + 8, a.B]); D.T(ctx, tl, Math.max(a.L + 4, kx), hau ? a.Y(Va) - 12 : a.B - 11, {s:14, w:800, c:co, a:"left", halo:hal, hw:5}); var hv = "V_{max}" + (I0 && md === "n" ? "′" : "") + "/2 = " + n1(Va / 2), hw = D.tw(ctx, hv, 14, 800), hx = a.X(Ka) + 10; if (a.B - a.Y(Va / 2) > 42){ OB.push(hx + hw > a.R ? [a.X(Ka) - 10 - hw, a.Y(Va / 2) - 20, a.X(Ka) - 10, a.Y(Va / 2)] : [hx, a.Y(Va / 2) + 3, hx + hw, a.Y(Va / 2) + 24]); if (hx + hw > a.R) D.T(ctx, hv, a.X(Ka) - 10, a.Y(Va / 2) - 12, {s:14, w:800, c:co, a:"right", halo:hal, hw:5}); else D.T(ctx, hv, hx, a.Y(Va / 2) + 13, {s:14, w:800, c:co, a:"left", halo:hal, hw:5}); } ctx.restore(); }
        if (sh1){ ctx.save(); ctx.globalAlpha = st.sat; D.T(ctx, "V_{max} = " + n1(VM), a.R - 2, a.Y(VM) - 10, {s:14, w:800, c:cr, a:"right", halo:hal, hw:5}); if (I0 && md === "n") D.T(ctx, "V_{max}′ = " + sV, a.R - 2, a.Y(Va) - 10, {s:14, w:800, c:cr, a:"right", halo:hal, hw:5}); ctx.restore(); }
        if (I0){ var tsi = "sans inhibiteur", wsi = D.tw(ctx, tsi, 12.5, 800), CSI = [], px; for (px = a.L + 30; px < a.R - wsi; px += 12) [15, -13, 20, -17].forEach(function(dy){ CSI.push([px, a.Y(f0(a.ix(px + wsi / 2))) + dy]); }); CSI.sort(function(p, q){ return Math.abs(p[0] - a.X(9)) - Math.abs(q[0] - a.X(9)); }); for (px = a.L + 6; px < a.X(9); px += 6) CSI.push([px, a.Y(VM) + 11]);
          OB.push([a.R - 95, a.Y(VM) - 20, a.R, a.Y(VM) + 1], [a.L, a.Y(VM) - 2, a.R, a.Y(VM) + 2]); if (md === "n") OB.push([a.R - 95, a.Y(Va) - 20, a.R, a.Y(Va) + 1], [a.L, a.Y(Va) - 2, a.R, a.Y(Va) + 2]);
          var ps = X.place(CSI, wsi, 12.5, [X.pts(a, f0, 0, 30, 60), X.pts(a, f1, 0, 30, 60)], OB, [a.L, a.T - 4, a.R, a.B]); D.T(ctx, tsi, ps[0], ps[1], {s:12.5, w:800, c:D.MUT, a:"left", halo:hal, hw:4}); }
        X.dot(ctx, a.X(Sv), a.Y(v), D.INK, 7); }
      else { var fx = st.drag && G.fx, x1 = fx ? fx.x1 : Math.max(2.2 / KM, Math.min(1.12 / Sv, 10)), x0 = -Math.max(1.35 / KM, 0.1 * x1), g0 = function(x){ return KM / VM * x + 1 / VM; }, g1 = function(x){ return Ka / Va * x + 1 / Va; }, yt = Math.max(g0(x1), g1(x1)) * 1.06, y0 = -0.17 * yt, d2 = X.step125(yt, 4), dg = Math.max(0, -Math.floor(Math.log(d2) / LN10 + 1e-9)), dx = X.step125(x1 - x0, 6), dn = Math.max(0, -Math.floor(Math.log(dx) / LN10 + 1e-9)), xt = [], yk = []; for (i = Math.ceil(x0 / dx); i * dx <= x1 + 1e-9; i++) xt.push([i * dx, X.fx(i * dx, dn)]); for (i = 0; i * d2 <= yt; i++) yk.push([i * d2, i ? X.fx(i * d2, dg) : "0"]);
        x0 = Math.min(x0, -(1 / KM) - (D.tw(ctx, "−1/K_{m}", 14, 800) + 14) / (W - 86) * (x1 + 1.6 / KM)); y0 = -0.07 * yt; a = X.plot(ctx, {L:58, R:W - 28, T:gy + 34, B:gy + gh - 84, x0:x0, x1:x1, y0:y0, y1:yt, xt:xt, yt:yk, yl:mob ? "1/v (L·min/µmol)" : "1/v (L·min/µmol)", ylx:22, xl:"1/[S] (L/mmol)"}); a.x1 = x1; G.ax = a; G.plot = [a.X(0), a.T, a.R, a.B];
        D.line(ctx, [[a.X(0), a.T - 5], [a.X(0), a.B]], D.INK, 1.3); D.line(ctx, [[a.L, a.Y(0)], [a.R, a.Y(0)]], D.INK, 1.3);
        X.clipFn(ctx, a, function(){ if (I0) D.line(ctx, X.pts(a, g0, -1 / KM, x1, 1), "#7f8b9a", 1.9, [5, 5]); D.line(ctx, X.pts(a, g1, -1 / Ka, x1, 1), cv, 3.2); });
        X.dot(ctx, a.X(0), a.Y(1 / Va), cr, 5.5); X.dot(ctx, a.X(-1 / Ka), a.Y(0), co, 5.5); if (1 / Sv <= x1) X.dot(ctx, a.X(1 / Sv), a.Y(1 / v), D.INK, 7);
        /* étiquettes : −1/K_m à gauche du point et au-dessus de l’axe, 1/V_max plus haut */
        var t1 = "−1/K_{m}" + (md === "c" && I0 ? "′" : ""), w1 = D.tw(ctx, t1, 14, 800), xk = a.X(-1 / Ka) - 7, y1k = a.Y(0) - 12, t2 = "1/V_{max}" + (md === "n" && I0 ? "′" : ""), w2 = D.tw(ctx, t2, 14, 800), y2k = Math.min(a.Y(1 / Va) - 10, y1k - (a.X(0) - 9 - w2 < xk ? 19 : 0)), OI = [[xk - w1, y1k - 9, xk, y1k + 9], [a.X(0) - 9 - w2, y2k - 9, a.X(0) - 9, y2k + 9]];
        D.T(ctx, t1, xk, y1k, {s:14, w:800, c:co, a:"right", halo:hal, hw:5}); D.T(ctx, t2, a.X(0) - 9, y2k, {s:14, w:800, c:cr, a:"right", halo:hal, hw:5});
        if (I0){ var ti2 = "sans inhibiteur", wi = D.tw(ctx, ti2, 12.5, 800), CI2 = [], qx; for (qx = a.R - wi - 6; qx > a.X(0) + 8; qx -= 12) [15, 20, -14, -19].forEach(function(dy){ CI2.push([qx, a.Y(g0(a.ix(qx + wi / 2))) + dy]); });
          var pi2 = X.place(CI2, wi, 12.5, [X.pts(a, g0, -1 / KM, x1, 20), X.pts(a, g1, -1 / Ka, x1, 20), [[a.L, a.Y(0)], [a.R, a.Y(0)]]], OI.concat([[a.X(1 / Sv) - 9, a.Y(1 / v) - 9, a.X(1 / Sv) + 9, a.Y(1 / v) + 9]]), [a.L, a.T - 4, a.R, a.B]); D.T(ctx, ti2, pi2[0], pi2[1], {s:12.5, w:800, c:D.MUT, a:"left", halo:hal, hw:4}); } }
      /* calculs */
      var vf = "V_{max}" + (md === "n" && I0 ? "′" : "") + "[S] ÷ (K_{m}" + (md === "c" && I0 ? "′" : "") + " + [S]) = ", vo = sV + " × " + sS + " ÷ (" + n2(Ka) + " + " + sS + ") = ", vr = [n1(v), I0 ? cr : cv], LL = [{a:[[["v = " + vf + vo], vr], [["v = " + vo], vr]]}, null], ko = n1(KM) + " × (1 + " + n2(I) + ") = ", vk = n1(VM) + " ÷ (1 + " + n2(I) + ") = ";
      LL[1] = I0 ? (md === "c" ? {a:[[["K_{m}′ = K_{m}(1 + [I]/K_{i}) = " + ko], [n2(Ka) + " mmol/L", co]], [["K_{m}′ = " + ko], [n2(Ka) + " mmol/L", co]]]} : {a:[[["V_{max}′ = V_{max} ÷ (1 + [I]/K_{i}) = " + vk], [sV, cr]], [["V_{max}′ = " + vk], [sV, cr]]]}) : demi && st.key !== "monte" ? [["[S] = K_{m} : v est la moitié de V_{max}", co]] : th < 0.12 && st.key !== "monte" ? {a:[[["[S] petite devant K_{m} : v ≈ proportionnelle à [S]", D.MUT]], [["[S] ≪ K_{m} : v ≈ proportionnelle à [S]", D.MUT]], [["[S] ≪ K_{m} : v proportionnelle à [S]", D.MUT]]]} : (sature || th > 0.9) && st.key !== "monte" ? {a:[[["[S] grande devant K_{m} : v ne dépend presque plus de [S]", D.MUT]], [["[S] ≫ K_{m} : v ne dépend presque plus de [S]", D.MUT]], [["[S] ≫ K_{m} : v presque constante", D.MUT]]]} : {a:[[["part des sites occupés : [S] ÷ (K_{m} + [S]) = " + X.fx(th * 100, 0) + " %", D.MUT]], [["sites occupés : [S] ÷ (K_{m} + [S]) = " + X.fx(th * 100, 0) + " %", D.MUT]], [["sites occupés : " + X.fx(th * 100, 0) + " %", D.MUT]]]};
      X.lines(ctx, LL, 24, gy + gh - 37, 23, W - 48, mob ? 14 : 15.5);
      /* ---- lectures ---- */
      ro.set(0, (v < 0.995 ? n1(v) : X.fx(v, 1)) + " µmol/(L·min)"); ro.set(1, X.fx(v / VM * 100, 0) + " %"); ro.set(2, n2(Ka) + " mmol/L"); ro.set(3, (net(X.fx(Va, 1)) === sV ? X.fx(Va, 1) : sV) + " µmol/(L·min)");
      nt.set((I0 ? (md === "c" ? "Compétitif : I et S se disputent le même site. V<sub>max</sub> ne change pas : avec assez de substrat, S l’emporte." : "Non compétitif (cas idéal : même K<sub>i</sub> avec ou sans S) : I se fixe sur un autre site. Une part [I]/(K<sub>i</sub> + [I]) des enzymes ne transforme plus rien : V<sub>max</sub> baisse, K<sub>m</sub> ne change pas, et ajouter du substrat n’y peut rien.") : "Chaque enzyme alterne entre « site occupé » et « site libre ».") + " Modèle simplifié (état quasi stationnaire) : 12 enzymes suivies ; une pastille libre pour 1 mmol/L. En réalité, S est bien plus abondant que l’enzyme." + (I0 ? " Pointillés gris : sans inhibiteur." : ""), "");
    }
    st.km = 1; st.sat = 1; k.draw(render);
    function g(a, b, u){ return Math.round(D.lerp(a, b, D.ease(u)) * 10) / 10; }
    /* démo : monter au plafond (V_max), revenir à la moitié (K_m), puis inhibiteur compétitif, non compétitif et double inverse */
    var TD = 31.6;
    function drive(t){ var x, m = null; vm.set(60); km.set(2); ci.set(2); mode.set(t < 27 ? "d" : "i"); inh.set(t < 14.2 ? "0" : t < 22.8 ? "c" : "n"); st.tr = 0; st.hit = 30; st.sat = X.u(t, 4.7, 5.3); st.km = X.u(t, 8.6, 9.1); st.key = null;
      if (t < 7.4){ x = g(0.2, 30, Math.pow(X.u(t, 0.2, 5), 1.7)); st.hit = x; st.key = t < 4.9 ? "monte" : "sat"; m = t < 2 ? ["Plus de substrat : toujours plus vite ?", "Plus de S : toujours plus vite ?"] : t < 4.8 ? ["Les sites actifs se remplissent"] : ["Enzymes saturées : v plafonne"]; }
      else if (t < 12.2){ x = g(30, 2, X.u(t, 7.4, 8.5)); st.key = t < 8.6 ? "monte" : null; m = t < 8.8 ? ["Et pour la moitié de V_{max} ?"] : ["6 sites sur 12 : la moitié de V_{max}"]; }
      else if (t < 14.2){ x = g(2, 4, X.u(t, 12.2, 12.8)); st.key = "monte"; m = ["Sans inhibiteur, à [S] = 4 mmol/L", "Sans inhibiteur, [S] = 4 mmol/L"]; }
      else if (t < 22.8){ x = g(4, 30, X.u(t, 18.4, 20.2)); m = t < 18.4 ? ["Inhibiteur compétitif : I occupe le site actif", "Compétitif : I occupe le site actif"] : ["Beaucoup de substrat : S l’emporte sur I", "S l’emporte sur I"]; }
      else if (t < 27){ x = 30; m = ["Non compétitif : I se fixe ailleurs et bloque", "Non compétitif : I se fixe ailleurs"]; }
      else { x = 2; m = ["En double inverse : des droites"]; }
      s.set(x); st.msg = m; }
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; st.F0 = true; } drive(st.t); } else { st.km = 1; st.sat = 1; } render(); st.dt = 0; }).play();
  }
});
