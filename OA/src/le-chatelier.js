/* ---------- 2 NO₂ (brun) ⇌ N₂O₄ (incolore) dans une seringue thermostatée : comprimer change Q, chauffer change K ---------- */
/* mêmes données que « K en fonction de T » (cours, ch. 10) : N₂O₄ ⇌ 2 NO₂, ΔH° = +57,2 kJ/mol, ΔS° = +175,8 J/(mol·K), p° = 1 bar ; ici la réaction est écrite dans l'autre sens et K est en concentrations (c° = 1 mol/L), comme dans les outils de la page */
var RG = 8.314, RB = 0.08314, NT = 1.5e-3;   /* NT : 1,5 mmol d'azote (NO₂ + 2 N₂O₄) dans la seringue */
function Kc(T){ return Math.exp(57200 / (RG * T) - 175.8 / RG) * RB * T; }
/* part a de l'azote sous forme NO₂ à l'équilibre : 2K·[NO₂]² + [NO₂] − c = 0 */
function aeq(V, T){ var c = NT / V, K = Kc(T); return (-1 + Math.sqrt(1 + 8 * K * c)) / (4 * K) / c; }
function etatG(V, T, a){ var c = NT / V, n = a * c, d = (1 - a) * c / 2; return {no2:n, n2o4:d, Q:d / (n * n), P:(n + d) * RB * T}; }
var BR = "#8a3f0d";
/* teinte du gaz : loi de Beer–Lambert canal par canal (NO₂ absorbe surtout le bleu, puis le vert), même épaisseur traversée (vue de côté) */
function teinte(c){ return "rgb(" + [255 * Math.exp(-22 * c), 250 * Math.exp(-50 * c), 244 * Math.exp(-85 * c)].map(Math.round).join(",") + ")"; }

SFA.sim({
  id:"le-chatelier", ch:"x", titre:"Équilibre chimique et Le Chatelier", resume:"",
  but:"Une seringue bouchée contient NO₂, brun, en équilibre avec N₂O₄, incolore. Pousse le piston, puis chauffe le bain : regarde la couleur, compare Q à K et vois dans quel sens la réaction évolue.",
  build:function(k, S){
    var c = toile(k, 610), mode = k.note("<b>À toi :</b> pousse le piston, puis chauffe le bain.", ""), V = k.slider("Volume (glisse aussi le piston)", 20, 50, 1, 50, "mL", stop), T = k.slider("Température du bain", 298, 373, 1, 298, "K", stop);
    k.button("Comprimer de moitié", function(){ stop(); st.vb = Math.max(20, Math.round(V.value / 2)); }, true); k.button("Chauffer à 348 K", function(){ stop(); st.tb = 348; }); k.button("Revenir au départ", function(){ stop(); st.vb = 50; st.tb = 298; });
    var bC = k.ctrl.querySelector(".btns .btn"), demo = D.demo(k, function(){ st.t = 0; zero(); });
    var ro = k.readouts(["Q", "K à cette température", "[NO₂]", "[N₂O₄]", "Pression totale"]), nt = k.note("", "");
    var st = {t:0, T:0, dt:0, a:aeq(0.05, 298), H:[], th:0, sh:0, b:[], mem:{}, vb:null, tb:null, drag:false, c0:0}, G = {}, tick = X.clock(), NP = 12, PERM = [4, 9, 1, 11, 6, 2, 8, 0, 10, 5, 3, 7];
    function zero(){ V.set(50); T.set(298); st.a = aeq(0.05, 298); st.H = []; st.th = 0; st.sh = 0; st.b = PERM.map(function(p, i){ return PERM[i] < 3 ? 1 : 0; }); st.mem = {}; st.vb = st.tb = st.tf = null; } zero();
    function stop(){ if (demo.on){ st.H = st.H.slice(-60); } demo.stop(); st.vb = st.tb = st.tf = null; T.set(Math.round(T.value)); }
    c.pointer(function(type, p){ var on = X.inBox(G.pis, p, 8); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; } if (type === "down" && on){ stop(); st.drag = true; st.dx = p.x - G.xp; } if (st.drag && type === "drag") V.set(D.clamp(Math.round((p.x - st.dx - G.x0) / G.L * 50), 20, 50)); if (type === "up") st.drag = false; });
    var TD = 24, TX = [[0, "On comprime : le gaz fonce ou pâlit ?"], [1.5, "Volume divisé par 2 : [NO₂] double, il fonce"], [3.9, "Q < K : 2 NO₂ → N₂O₄, le gaz pâlit"], [5.9, ["Vers le côté qui a le moins de moles de gaz", "Vers le moins de moles de gaz"]], [7.9, "Il reste plus foncé qu’au départ"], [10.4, "Et si on chauffe le bain ?"], [12, ["2 NO₂ → N₂O₄ libère de la chaleur : K chute", "Réaction exothermique : K chute"]], [14, "Q > K : N₂O₄ → 2 NO₂, le gaz fonce"], [18.5, "Équilibre à chaud : bien plus de NO₂"], [21, "Comprimer change Q, chauffer change K"]];
    function drive(t){ V.set(tf([[1.5, 50], [2.2, 25]], t)); T.set(Math.round(tf([[12, 298], [14, 348]], t))); }
    function render(){
      /* la seringue s’arrête à 20 mL : sous 40 mL, on ne peut plus diviser le volume par 2 */
      var lb = V.value >= 40 ? "Comprimer de moitié" : "Comprimer à 20 mL (minimum)"; if (bC.textContent !== lb) bC.textContent = lb;
      c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), on = demo.on, t = st.t, dt = st.dt, v = V.value / 1000, te = T.value, K = Kc(te), ae = aeq(v, te), i, j;
      /* évolution ralentie vers l'équilibre ; dans la démo, on fige d'abord le mélange pour voir Q changer seul */
      if (!(on && (t < 3.9 || (t >= 12 && t < 14)))) st.a = ae + (st.a - ae) * Math.exp(-dt / 0.68);
      var e = etatG(v, te, st.a); if (Math.abs(Math.log(e.Q / K)) < 0.004){ st.a = ae; e = etatG(v, te, ae); } var eq = X.sg(e.Q, 3) === X.sg(K, 3), sens = eq ? 0 : e.Q < K ? 1 : -1;
      if (dt > 0){ st.th += dt; if (!st.H.length || st.th - st.H[st.H.length - 1][0] > 0.07) st.H.push([st.th, e.no2, e.n2o4]); while (st.H.length > 2 && st.H[1][0] < st.th - 14) st.H.shift(); }
      var OR = tc(ctx, "#b8620a", "#ffb35c"), GR = tc(ctx, "#0f7a5c", "#4fd0a0"), BN = tc(ctx, BR, "#f0a060"), GI = tc(ctx, "#4a5f80", "#a9bcd8"), BL = tc(ctx, "#1a5fa8", "#7fb2ff");
      var big = eq ? [["Q = K = " + X.sg(K, 3), GR]] : [["Q = " + X.sg(e.Q, 3), OR], [sens > 0 ? " < " : " > "], ["K = " + X.sg(K, 3), D.INK]], vt = X.fx(V.value, V.value % 1 ? 1 : 0) + " mL", tt = Math.round(te) + " K";
      var sy = X.head(ctx, W, big, ["2 NO₂ ⇌ N₂O₄ · V = " + vt + " · T = " + tt + " · Q = [N₂O₄] / [NO₂]²", "V = " + vt + " · T = " + tt + " · Q = [N₂O₄] / [NO₂]²", "V = " + vt + " · T = " + tt], {t:eq ? "équilibre" : sens > 0 ? "→ N₂O₄" : "→ NO₂", c:eq ? GR : OR}, {sw:700, sc:D.INK});
      /* ---- seringue dans son manchon d'eau ---- */
      var sh = 300; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      txt(ctx, on ? dit(TX, t) : eq ? "Q = K : la composition ne change plus" : sens > 0 ? "Q < K : 2 NO₂ → N₂O₄" : "Q > K : N₂O₄ → 2 NO₂", 24, sy + 19, mob ? 15 : 17, W - 48, {a:"left", c:eq && !on ? GR : D.INK});
      var hb = mob ? 92 : 106, x0 = 24 + 24, L = (W - 48 - 24 - 24) / 1.6, cy = sy + 40 + 16 + hb / 2, y0 = cy - hb / 2, y1 = cy + hb / 2, xp = x0 + L * V.value / 50, rod = 0.6 * L + 12, xe = xp + rod, jx0 = x0 - 12, jx1 = x0 + L + 8, jy0 = y0 - 15, jy1 = y1 + 15, heat = X.u(te, 298, 373); G.x0 = x0; G.L = L; G.xp = xp; G.pis = [xp - 4, cy - 34, xe + 12, cy + 34];
      D.shadow(ctx, (jx0 + jx1) / 2, jy1 + 7, (jx1 - jx0) * 0.5, 7, 0.22);
      /* thermostat et tuyaux d'eau */
      var bx = 24, bw = mob ? 118 : 158, byy = sy + sh - 72, bh = 58; D.raw(ctx, function(){ [[jx0 + 11, bx + 18], [jx0 + 27, bx + 34]].forEach(function(q, z){ var P = [[q[1], byy + 6], [q[1], byy - 16], [q[0], jy1 + 20], [q[0], jy1 - 2]]; [[9, dk ? "#33435c" : "#9fb0c4"], [5.4, mixc(dk ? "#4b83c4" : "#a9d0f2", dk ? "#c0553f" : "#f2a08a", heat)]].forEach(function(w){ ctx.strokeStyle = w[1]; ctx.lineWidth = w[0]; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); ctx.stroke(); }); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2; ctx.setLineDash([3, 13]); ctx.lineDashOffset = (z ? 1 : -1) * st.T * 26; ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); ctx.bezierCurveTo(P[1][0], P[1][1], P[2][0], P[2][1], P[3][0], P[3][1]); ctx.stroke(); ctx.setLineDash([]); }); });
      /* manchon : eau bleue à froid, rosée à chaud */
      D.raw(ctx, function(){ D.rr(ctx, jx0, jy0, jx1 - jx0, jy1 - jy0, 13); ctx.fillStyle = D.lin(ctx, 0, jy0, 0, jy1, [0, 0.5, 1].map(function(z){ return [z, D.rgba(D.dk(ctx) ? mixc("#3f77b8", "#b2503c", heat) : mixc(z === 0.5 ? "#d9ebfa" : "#b4d6f4", z === 0.5 ? "#fde2da" : "#f6b4a2", heat), dk ? 0.5 : 1)]; })); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
        for (i = 0; i < 14; i++){ var u = (st.T * (0.10 + 0.12 * heat) + X.hs(i, 3)) % 1, bxx = D.lerp(jx0 + 14, jx1 - 14, X.hs(i, 5)), top = i % 2; ctx.fillStyle = "rgba(255,255,255," + (0.35 + 0.5 * heat).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(D.lerp(jx0 + 10, jx1 - 10, (X.hs(i, 5) + u) % 1), top ? jy0 + 7.5 : jy1 - 7.5, 1.7, 0, 6.2832); ctx.fill(); } });
      /* corps de la seringue, embout bouché */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1a2940" : "#fbfdff"; D.rr(ctx, x0, y0, L, hb, 5); ctx.fill(); ctx.fillStyle = D.lin(ctx, 0, cy - 8, 0, cy + 8, [[0, "#e58a80"], [0.5, "#c8372d"], [1, "#8c2119"]]); D.rr(ctx, x0 - 30, cy - 9, 15, 18, 4); ctx.fill(); ctx.fillStyle = dk ? "#8fa0b8" : "#cfdae6"; ctx.fillRect(x0 - 16, cy - 6, 16, 12); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.strokeRect(x0 - 16, cy - 6, 16, 12);
        /* gaz : la teinte suit [NO₂] */
        ctx.save(); D.rr(ctx, x0, y0, L, hb, 5); ctx.clip(); ctx.fillStyle = teinte(e.no2); ctx.fillRect(x0, y0, xp - x0, hb); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, [[0, "rgba(255,255,255,.30)"], [0.22, "rgba(255,255,255,.02)"], [0.8, "rgba(0,0,0,0)"], [1, "rgba(20,10,0,.16)"]]); ctx.fillRect(x0, y0, L, hb); ctx.restore(); });
      molecules();
      /* légende des deux molécules, à droite du manchon, sous la tige */
      [["NO₂", " : brun", 1], ["N₂O₄", " : incolore", 0]].forEach(function(q, z){ var lx = jx1 + (mob ? 14 : 18), tient = lx + 28 + D.tw(ctx, "N₂O₄ : incolore", 14, 800) < W - 18, ly = cy + 47 + z * (tient ? 21 : 36); G.no2(q[2] ? lx + 11 : lx + 4.5, ly, q[2] ? 0 : Math.PI, q[2], 7.2); if (!q[2]){ G.no2(lx + 16.5, ly, 0, 0, 7.2); D.line(ctx, [[lx + 7, ly], [lx + 14, ly]], dk ? "#b9c8de" : "#4a5f80", 2.2); } D.T(ctx, tient ? q[0] + q[1] : q[0], lx + 28, ly, {s:14, w:800, c:q[2] ? BN : GI, a:"left"}); if (!tient) D.T(ctx, q[1].replace(" : ", ""), lx + 28, ly + 16, {s:13, w:700, c:q[2] ? BN : GI, a:"left"}); });
      /* piston, tige, graduations */
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, cy - 11, 0, cy + 11, dk ? [[0, "#7787a0"], [0.4, "#c3d0e2"], [1, "#566580"]] : [[0, "#c2ccd8"], [0.4, "#ffffff"], [1, "#9aa8b9"]]); ctx.fillRect(xp + 12, cy - 10, rod - 10, 20); ctx.strokeStyle = dk ? "#4a5a72" : "#7d8a9b"; ctx.lineWidth = 1.2; ctx.strokeRect(xp + 12, cy - 10, rod - 10, 20);
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, [[0, "#6b7787"], [0.25, "#4a5563"], [1, "#1f2731"]]); D.rr(ctx, xp, y0 + 1.5, 15, hb - 3, 4); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.2)"; [4, 9].forEach(function(z){ ctx.fillRect(xp + z, y0 + 3, 1.4, hb - 6); });
        ctx.fillStyle = D.lin(ctx, 0, cy - 30, 0, cy + 30, dk ? [[0, "#93a3bb"], [0.4, "#d5e0ee"], [1, "#5d6d87"]] : [[0, "#cfd8e2"], [0.4, "#ffffff"], [1, "#93a1b3"]]); D.rr(ctx, xe, cy - 29, 9, 58, 4); ctx.fill(); ctx.strokeStyle = dk ? "#4a5a72" : "#7d8a9b"; ctx.stroke();
        ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2; D.rr(ctx, x0, y0, L, hb, 5); ctx.stroke(); ctx.fillStyle = dk ? "#9fb0c8" : "#8ea0b5"; D.rr(ctx, x0 + L - 1, y0 - 12, 7, hb + 24, 3); ctx.fill();
        for (i = 0; i <= 10; i++){ var gx = x0 + L * i / 10; ctx.strokeStyle = dk ? "rgba(230,238,250,.75)" : "rgba(19,35,58,.6)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gx, y1); ctx.lineTo(gx, y1 - (i % 2 ? 6 : 11)); ctx.stroke(); } });
      for (i = 1; i <= 5; i++) D.T(ctx, i * 10 + (i === 5 && !mob ? " mL" : ""), x0 + L * i / 5, jy1 + 11, {s:13, w:700, c:D.MUT});
      if ((on && t > 1.2 && t < 2.6) || st.drag || st.vb != null) D.raw(ctx, function(){ D.arrow(ctx, Math.min(W - 16, xe + 30), cy - 42, Math.min(W - 16, xe + 30) - 40, cy - 42, "#e08a1e", 5, 14); });
      /* boîtier du thermostat */
      D.box(ctx, bx, byy, bw, bh, "#e6eaf0", 9); D.T(ctx, "bain thermostaté", bx + 10, byy + 13, {s:12, w:800, c:D.MUT, a:"left"}); D.lcd(ctx, bx + 9, byy + 24, mob ? 60 : 78, 26, tt, mob ? 17 : 19); D.T(ctx, Math.round(te - 273) + " °C", bx + (mob ? 74 : 96), byy + 37, {s:mob ? 13 : 15, w:800, a:"left", c:te > 300 ? tc(ctx, "#c8372d", "#ff8a7e") : D.INK});
      /* jauge Q / K, échelle logarithmique */
      var gl = bx + bw + (mob ? 24 : 34), gr = W - 34, yg = byy + 30; function xg(z){ return D.lerp(gl, gr, D.clamp(Math.log10(z) / 3, 0, 1)); } var xk = xg(K), xq = xg(e.Q);
      D.raw(ctx, function(){ D.rr(ctx, gl - 7, yg - 5, gr - gl + 14, 10, 5); ctx.fillStyle = dk ? "#1f2a3a" : "#e4e9f0"; ctx.fill(); if (!eq){ ctx.fillStyle = dk ? "rgba(255,179,92,.55)" : "#f3c98a"; ctx.fillRect(Math.min(xk, xq), yg - 5, Math.abs(xk - xq), 10); } });
      [1, 10, 100, 1000].forEach(function(z){ D.line(ctx, [[xg(z), yg + 5], [xg(z), yg + 9]], D.MUT, 1.2); });
      if (Math.abs(xq - gl) > 24) D.T(ctx, "1", gl, yg + 20, {s:12, w:600, c:D.MUT}); if (Math.abs(xq - gr) > 34) D.T(ctx, "1\u202f000", gr, yg + 20, {s:12, w:600, c:D.MUT});
      D.line(ctx, [[xk, yg - 13], [xk, yg + 12]], GR, 3.4); D.T(ctx, "K", xk, yg - 23, {s:17, w:800, c:GR}); X.dot(ctx, xq, yg, eq ? GR : OR, 7); D.T(ctx, "Q", xq, yg + 23, {s:17, w:800, c:eq ? GR : OR});
      if (!eq && Math.abs(xk - xq) > 26) D.arrow(ctx, xq + (xk > xq ? 11 : -11), yg, xk + (xk > xq ? -4 : 4), yg, tc(ctx, "#8a4a06", "#ffe0b5"), 2.4, 8);
      /* ---- concentrations et teinte au cours du temps ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10, ym = on ? 0.043 : 0.068, xs = Math.max(0, st.th - 14), yt = (on ? [0, 1, 2, 3, 4] : [0, 2, 4, 6]).map(function(z){ return [z / 100, String(z)]; }); D.card(ctx, 10, gy, W - 20, gh);
      var a = X.plot(ctx, {L:48, R:W - 38 - D.tw(ctx, "[N₂O₄]", 15, 800), T:gy + 34, B:gy + gh - 44, x0:xs, x1:xs + 14, y0:0, y1:ym, xt:[], yt:yt, yl:"concentration (10⁻² mol/L)", ylx:22});
      X.clipFn(ctx, a, function(){ [[2, GI], [1, BN]].forEach(function(q){ D.line(ctx, st.H.map(function(h){ return [a.X(h[0]), a.Y(h[q[0]])]; }).concat([[a.X(st.th), a.Y(q[0] === 1 ? e.no2 : e.n2o4)]]), q[1], 3); }); });
      var xn = a.X(st.th), ya = a.Y(e.no2), yb = a.Y(e.n2o4); X.dot(ctx, xn, yb, GI, 5); X.dot(ctx, xn, ya, BN, 5); if (Math.abs(ya - yb) < 17){ var md = (ya + yb) / 2, sg = ya <= yb ? 1 : -1; ya = md - 8.5 * sg; yb = md + 8.5 * sg; } if (Math.max(ya, yb) > a.B - 7){ var dz = Math.max(ya, yb) - a.B + 7; ya -= dz; yb -= dz; } D.T(ctx, "[NO₂]", xn + 10, ya, {s:15, w:800, c:BN, a:"left", halo:X.halo(ctx)}); D.T(ctx, "[N₂O₄]", xn + 10, yb, {s:15, w:800, c:GI, a:"left", halo:X.halo(ctx)});
      /* frise de couleur : la teinte du gaz à chaque instant */
      var fy = a.B + 8, fh = 16; D.raw(ctx, function(){ D.rr(ctx, a.L, fy, a.R - a.L, fh, 4); ctx.fillStyle = dk ? "#1a2940" : "#fbfdff"; ctx.fill(); ctx.save(); ctx.clip(); st.H.forEach(function(h, z){ var xa = Math.max(a.L, a.X(h[0])), nx = st.H[z + 1] ? a.X(st.H[z + 1][0]) : xn; ctx.fillStyle = teinte(h[1]); ctx.fillRect(xa, fy, Math.max(0, nx - xa) + 0.6, fh); }); ctx.restore(); ctx.strokeStyle = dk ? "#5d6b80" : "#b9c3cf"; ctx.lineWidth = 1; D.rr(ctx, a.L, fy, a.R - a.L, fh, 4); ctx.stroke(); });
      var ral = "temps (ralenti)", rw = D.tw(ctx, ral, 13, 700); D.T(ctx, ral, W - 24, fy + fh + 11, {s:13, w:700, c:D.INK, a:"right"}); D.T(ctx, X.pick(ctx, ["couleur du gaz au cours du temps", "couleur du gaz"], 13, 700, W - 24 - rw - 14 - a.L), a.L, fy + fh + 11, {s:13, w:700, c:D.MUT, a:"left"});
      c.fin();
      ro.set(0, X.sg(e.Q, 3)); ro.set(1, X.sg(K, 3)); ro.set(2, X.htm(X.sci(e.no2, 3)) + " mol/L"); ro.set(3, X.htm(X.sci(e.n2o4, 3)) + " mol/L"); ro.set(4, X.fx(e.P, 2) + " bar");
      nt.set((eq ? "Q = K : les deux réactions continuent, à la même vitesse." : sens > 0 ? "Q &lt; K : il se forme N₂O₄ jusqu’à ce que Q rejoigne K." : "Q &gt; K : N₂O₄ se dissocie jusqu’à ce que Q redescende à K.") + " K ne dépend que de T : le piston change Q, jamais K. <i>K sans unité, concentrations en mol/L (c° = 1 mol/L) ; ΔH° = −57,2 kJ/mol pour 2 NO₂ → N₂O₄ : K diminue quand on chauffe. 24 atomes N suivis, seringue vue de côté. Évolution très ralentie : en vrai, l’équilibre s’établit presque aussitôt et le gaz comprimé s’échauffe un peu.</i>", eq ? "ok" : "");
      /* molécules : 12 paires, une part a est dissociée en deux NO₂ ; les paires se relaient (équilibre dynamique) */
      function molecules(){ var w = xp - x0, nD = Math.round(NP * st.a), rN = D.clamp(Math.sqrt(0.4 * L * hb * 0.36 / (20 * Math.PI)), 4.6, 8.4), q1 = rN / 2.7, dN = q1 * 3.6, E = [], M = st.mem, M2 = {}, kr = 1 - Math.exp(-9 * dt), sp = 1 + 0.9 * heat;
        function no2(x, y, an, b, R0){ var rn = R0 || rN, q1 = rn / 2.7; D.raw(ctx, function(){ if (b > 0.02){ ctx.fillStyle = D.rgba(mixc(dk ? "#ffbe82" : "#ffd6aa", dk ? "#c77c42" : "#d58a4c", X.u(te, 300, 345)), 0.88 * b); ctx.beginPath(); ctx.arc(x, y, rn + 1, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.rgba(BR, 0.8 * b); ctx.lineWidth = 1.2; ctx.stroke(); } [-1, 1].forEach(function(z){ M_(x + Math.cos(an + z * 1.12) * q1 * 1.75, y + Math.sin(an + z * 1.12) * q1 * 1.75, q1 * 0.98, "#d63a2f"); }); M_(x, y, q1 * 1.02, "#2f5fd0"); }); }
        G.no2 = no2;
        function M_(x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, 0, r * 1.05, [[0, D.shade(col, 0.55)], [0.45, col], [1, D.shade(col, -0.4)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
        function pos(id, x, y, z){ var g = M[id] || z || [x, y]; return [D.lerp(g[0], x, kr), D.lerp(g[1], y, kr)]; }
        for (j = 0; j < NP; j++){ var goal = ((PERM[j] - Math.floor(st.sh)) % NP + NP) % NP < nD ? 1 : 0; st.b[j] = D.clamp((st.b[j] == null ? goal : st.b[j]) + (goal ? 1 : -1) * dt / 0.5, 0, 1);
          var b = st.b[j], ux = (j % 4 + 0.5) / 4 + (X.hs(j, 3) - 0.5) * 0.10, uy = (Math.floor(j / 4) + 0.5) / 3 + (X.hs(j, 4) - 0.5) * 0.12, px = x0 + ux * w + Math.sin(st.T * 1.3 * sp + j * 2.1) * w * 0.035, py = y0 + uy * hb + Math.cos(st.T * 1.1 * sp + j * 1.6) * 5, an = j * 1.3 + st.T * 0.25 * (j % 2 ? 1 : -1), P;
          var hx = Math.cos(an) * dN / 2, hy = Math.sin(an) * dN / 2;
          if (b <= 0.3){ var u1 = M["n" + j + -1], u2 = M["n" + j + 1]; P = pos("m" + j, px, py, u1 && u2 && [(u1[0] + u2[0]) / 2, (u1[1] + u2[1]) / 2]); E.push({id:"m" + j, x:P[0], y:P[1], m:1, c:[[-hx, -hy, rN], [hx, hy, rN]], k:1, a:an, b:b / 0.3}); }
          else { var m0 = M["m" + j]; [-1, 1].forEach(function(sd){ P = pos("n" + j + sd, px + sd * Math.max(rN * 1.5, w * 0.075), py + sd * (j % 2 ? 1 : -1) * hb * 0.10, m0 && [m0[0] + sd * hx, m0[1] + sd * hy]); E.push({id:"n" + j + sd, x:P[0], y:P[1], m:1, c:[[0, 0, rN + 1]], k:2, a:(sd > 0 ? 0 : Math.PI) + an + st.T * 0.4 * sd, b:X.u(b, 0.3, 0.9)}); }); } }
        X.sep(E, 2.4, 40, X.inRect(x0 + 4, y0 + 4, xp - 2, y1 - 11)); E.forEach(function(q){ M2[q.id] = [q.x, q.y]; if (q.k === 2) no2(q.x, q.y, q.a, q.b); else { D.raw(ctx, function(){ ctx.lineCap = "round"; [[4.6, "#22344f"], [2.6, "#b9c8de"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0] * rN / 7.5; ctx.globalAlpha = 1 - 0.7 * q.b; ctx.beginPath(); ctx.moveTo(q.x + q.c[0][0], q.y + q.c[0][1]); ctx.lineTo(q.x + q.c[1][0], q.y + q.c[1][1]); ctx.stroke(); }); ctx.globalAlpha = 1; }); no2(q.x + q.c[0][0], q.y + q.c[0][1], Math.PI + q.a, 0); no2(q.x + q.c[1][0], q.y + q.c[1][1], q.a, 0); } }); st.mem = M2; st.E = E; }
    }
    propre([]); k.draw(render); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.sh += dt * 0.35; if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; zero(); } drive(st.t); } else { if (st.vb != null){ var d = st.vb - V.value; if (Math.abs(d) < 0.5){ V.set(st.vb); st.vb = null; } else V.set(V.value + D.clamp(d, -st.dt * 40, st.dt * 40)); } if (st.tb != null){ if (st.tf == null) st.tf = T.value; var d2 = st.tb - st.tf; if (Math.abs(d2) < 0.6){ T.set(st.tb); st.tb = st.tf = null; } else { st.tf += D.clamp(d2, -st.dt * 28, st.dt * 28); T.set(Math.round(st.tf)); } } } render(); }).play();
  }
});
