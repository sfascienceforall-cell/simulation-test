/* ---------- 4. K(T), Van 't Hoff : ballon de NO₂ / N₂O₄ dans un bain, ln K contre 1/T ---------- */
SFA.sim({
  id:"uc-c06-vant-hoff", ch:"c06", tag:"Température",
  titre:"K en fonction de T : relation de Van ’t Hoff",
  resume:"ln K contre 1/T est une droite de pente −ΔH°/R : lis le signe de ΔH° et prédis K à une autre température.",
  but:"Chauffe le bain (curseur, ou glisse le point du graphe) : le ballon contient N₂O₄, incolore, et NO₂, brun. La couleur montre l’équilibre qui se déplace, et les points de ln K s’alignent. La pente de la droite donne ΔH°. Tu peux aussi régler toi-même ΔH° et ΔS° pour une réaction A ⇌ B.",
  aRetenir:"ln K = −ΔH°/(RT) + ΔS°/R, soit ln(K₂/K₁) = −(ΔH°/R)(1/T₂ − 1/T₁). ΔG° = −RT ln K. Chauffer favorise le sens endothermique (Le Chatelier).",
  piege:"ΔH° est en kJ/mol, R en J/(mol·K) : convertir. Utiliser des kelvins. Au premier instant, changer T ne modifie pas les concentrations, donc pas Q<sub>c</sub> : c’est K qui change, puis le système évolue jusqu’à ce que Q rejoigne la nouvelle valeur de K (un ajout de réactif, lui, change Q sans changer K).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var R = 8.314, SY = {endo:[57.2, 175.8], exo:[-57.2, -175.8], libre:[-50, -150]};
    var sys = k.select("Réaction", [["endo", "N₂O₄ ⇌ 2 NO₂"], ["exo", "2 NO₂ ⇌ N₂O₄"], ["libre", "A ⇌ B, ΔH° et ΔS° au choix"]], "endo", function(v){ stop(); dh.set(SY[v][0]); ds.set(SY[v][1]); });
    var T = k.slider("Température du bain", 273, 373, 1, 298, "K", stop);
    var dh = k.slider("ΔH°", -100, 100, 0.1, 57.2, "kJ/mol", free);
    var ds = k.slider("ΔS°", -300, 300, 0.1, 175.8, "J/(mol·K)", free);
    var demo = D.demo(k, function(){ st.t = 0; });
    var ro = k.readouts(["K à cette température", "ΔG°", "K à 298 K", "Pente −ΔH°/R"]);
    var nt = k.note("", "");
    var st = {t:0, T:0, msg:null, drag:false, lo:273, hi:273, slope:1, rev:1, mem:{}, b:[0, 0, 0, 0, 0, 0, 0, 0], dt:0}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); st.msg = null; st.slope = 1; st.rev = 1; st.lo = 273; st.hi = 373; }
    function free(){ stop(); sys.set("libre"); }
    c.pointer(function(type, p){ var on = X.inBox(G.plot, p, 10); if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = true; } if (st.drag && type !== "up"){ T.set(Math.round(D.clamp(1000 / G.ax.ix(p.x), 273, 373))); render(); } if (type === "up") st.drag = false; });
    function lnK(t){ return -dh.value * 1000 / (R * t) + ds.value / R; }
    /* démo : on chauffe (N₂O₄ ⇌ 2 NO₂), pente ; puis on lit la réaction inverse en refroidissant */
    var TD = 31.5;
    function drive(t){ var a = t < 17.5; if (sys.value !== (a ? "endo" : "exo")){ sys.set(a ? "endo" : "exo"); } dh.set(SY[sys.value][0]); ds.set(SY[sys.value][1]);
      var q = a ? 273 + 100 * X.u(t, 2.6, 9.6) : 373 - 100 * X.u(t, 20.3, 25.3); T.set(q); st.lo = a ? 273 : q; st.hi = a ? q : 373; st.slope = a ? X.u(t, 11, 11.6) : X.u(t, 26, 26.6); st.rev = a ? X.u(t, 9.7, 10) : X.u(t, 25.4, 25.7);
      st.msg = a ? (t < 2.6 ? "On chauffe : K augmente ou diminue ?" : t < 9.6 ? "On chauffe : le ballon brunit" : ["K augmente avec T : réaction endothermique", "K augmente avec T : endothermique"]) : t < 20.3 ? "Et la réaction inverse, si on refroidit ?" : t < 25.3 ? "On refroidit : le ballon pâlit" : "On refroidit et K augmente : exothermique"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = Math.round(T.value), tr = T.value, H0 = dh.value, S0 = ds.value, L = lnK(t), K = Math.exp(L), gaz = sys.value !== "libre", i;
      var Kd = Math.exp(sys.value === "exo" ? -L : L), Kc = Kd / (0.08314 * t), c0 = 0.010, al = gaz ? 2 * Kc / (Kc + Math.sqrt(Kc * Kc + 16 * Kc * c0)) : K / (1 + K); if (!isFinite(al)) al = 1;   /* 4α²c₀/(1 − α) = Kc */
      var dG = H0 - t * S0 / 1000, endo = H0 > 0, col = H0 > 0 ? (dk ? "#ff8a7e" : "#c8372d") : H0 < 0 ? (dk ? "#7fb2ff" : "#1a5fa8") : D.MUT;
      c.clear(); D.bg(ctx, W, H, 24);
      function sgn(v, d){ var s = X.fx(v, d); return v > 0 && +v.toFixed(d) !== 0 ? "+" + s : s; }
      var rx = sys.value === "endo" ? "N₂O₄ ⇌ 2 NO₂" : sys.value === "exo" ? "2 NO₂ ⇌ N₂O₄" : "A ⇌ B";
      var kT = L > 60 || L < -60 ? X.sci(K, 1) : X.sg(K, 2);
      var sy = X.head(ctx, W, [["K = " + kT]], [rx + " · T = " + t + " K · ΔG° = " + sgn(dG, 1) + " kJ/mol"], st.rev > 0.5 && H0 !== 0 ? {t:endo ? "endothermique" : "exothermique", c:col} : null);
      /* ---- scène : bain, ballon, plaque ---- */
      var sh = 272; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      X.step(ctx, st.msg || (gaz ? (sys.value === "endo" ? "N₂O₄ ⇌ 2 NO₂ : bain à " : "2 NO₂ ⇌ N₂O₄ : bain à ") + t + " K" : "A ⇌ B : bain à " + t + " K"), 24, sy + 21, W - 46, D.INK, mob ? 15 : 17);
      var ox = Math.max(0, (W - 472) / 2) * 0.55, tx = 24 + ox, tw = mob ? 172 : 252, ph = 40, pyy = sy + sh - 16 - ph, ty = sy + 70, th = pyy - ty - 2, heat = X.u(tr, 273, 373), yw = ty + 16, fr = Math.min(th * 0.40, tw * 0.27), fx = tx + tw / 2, fy = ty + th - fr - 12;
      D.shadow(ctx, tx + tw / 2, pyy + ph + 4, tw * 0.55, 6, 0.22); D.box(ctx, tx - 2, pyy, tw + 4, ph, "#e6eaf0", 8);
      D.raw(ctx, function(){ ctx.fillStyle = D.rgba(heat > 0.5 ? "#e2552f" : "#6aa6dc", 0.35 + 0.55 * Math.abs(heat - 0.5)); D.rr(ctx, tx + 10, pyy + 1.5, tw - 20, 4, 2); ctx.fill(); });
      D.lcd(ctx, tx + 8, pyy + 9, mob ? 66 : 92, 25, t + " K", mob ? 16 : 18); D.T(ctx, (t - 273) + " °C", tx + (mob ? 81 : 114), pyy + 22, {s:mob ? 14 : 16, w:800, a:"left"});
      D.raw(ctx, function(){ var kx = tx + tw - (mob ? 17 : 22), ky = pyy + 22, ka = -2.2 + 4.4 * heat; ctx.fillStyle = D.rad(ctx, kx - 2, ky - 2, 1, 12, [[0, "#ffffff"], [1, "#8a95a3"]]); ctx.beginPath(); ctx.arc(kx, ky, 10, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#3c4652"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(kx + Math.sin(ka) * 8, ky - Math.cos(ka) * 8); ctx.stroke(); });
      /* ballon et gaz (brun = NO₂), puis eau du bain par-dessus, très transparente */
      var nw = mob ? 18 : 22, ntop = ty - 20, a0 = Math.asin(nw / 2 / fr), gA = gaz ? 0.05 + 0.80 * Math.pow(al, 0.9) : 0.75 * al;
      function bal(){ ctx.beginPath(); ctx.moveTo(fx - nw / 2, ntop); ctx.lineTo(fx - nw / 2, fy - fr * Math.cos(a0)); ctx.arc(fx, fy, fr, -Math.PI / 2 - a0, -Math.PI / 2 + a0, true); ctx.lineTo(fx + nw / 2, ntop); }
      D.raw(ctx, function(){
        ctx.fillStyle = D.lin(ctx, 0, yw, 0, ty + th, dk ? [[0, "rgba(70,130,200,.30)"], [1, "rgba(50,100,170,.42)"]] : [[0, "rgba(190,219,243,.75)"], [1, "rgba(160,200,235,.85)"]]); D.rr(ctx, tx + 2, yw, tw - 4, ty + th - yw, 6); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(tx + 3, yw, tw - 6, 1.6);
        ctx.save(); bal(); ctx.closePath(); ctx.fillStyle = dk ? "#22324a" : "#f7fafd"; ctx.fill(); ctx.clip(); var gc = gaz ? "#9a4a12" : "#c9701a"; ctx.fillStyle = D.rad(ctx, fx - fr * 0.3, fy - fr * 0.35, fr * 0.1, fr * 1.5, [[0, D.rgba(gc, gA * 0.72)], [1, D.rgba(gc, Math.min(1, gA * 1.1))]]); ctx.fillRect(fx - fr - 4, ntop, 2 * fr + 8, fy + fr - ntop + 4);
        ctx.restore(); bal(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.18 : 0.6) + ")"; ctx.beginPath(); ctx.ellipse(fx - fr * 0.5, fy - fr * 0.42, fr * 0.12, fr * 0.3, 0.62, 0, 6.2832); ctx.fill();
        ctx.fillStyle = D.lin(ctx, fx - nw / 2, 0, fx + nw / 2, 0, [[0, "#3c4652"], [0.5, "#76818f"], [1, "#2e3640"]]); D.rr(ctx, fx - nw / 2 - 3, ntop - 8, nw + 6, 14, 3); ctx.fill();
        /* pince qui tient le col */
        ctx.fillStyle = D.lin(ctx, 0, ty - 6, 0, ty + 2, [[0, "#dfe5ec"], [1, "#8a95a3"]]); D.rr(ctx, fx - nw / 2 - 5, ty - 7, tw / 2 + nw / 2 + 11, 8, 3); ctx.fill(); ctx.fillStyle = "#6d7a8c"; D.rr(ctx, tx + tw - 3, ty - 12, 9, 22, 3); ctx.fill();
        /* glace ou bulles */
        if (tr < 281){ var gi = X.u(281 - tr, 0, 6); ctx.globalAlpha = gi; [[0.10, 0.05], [0.24, -0.1], [0.80, 0.08], [0.92, -0.06]].forEach(function(q, j){ var sx = tx + q[0] * tw, yy = yw + 5 + Math.sin(st.T * 1.1 + j) * 1.2, z = mob ? 13 : 17; ctx.save(); ctx.translate(sx, yy); ctx.rotate(q[1] * 3 + Math.sin(st.T * 0.7 + j) * 0.05); ctx.fillStyle = D.lin(ctx, -z / 2, -z / 2, z / 2, z / 2, [[0, "#ffffff"], [1, "#b9d8f0"]]); D.rr(ctx, -z / 2, -z / 2, z, z, 4); ctx.fill(); ctx.strokeStyle = "rgba(80,130,180,.6)"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore(); }); ctx.globalAlpha = 1; }
        if (tr > 345){ var bi = X.u(tr, 345, 370); for (i = 0; i < 26; i++){ if (X.hs(i, 9) > 0.25 + bi) continue; var bu = (st.T * (0.45 + 0.3 * X.hs(i, 7)) + X.hs(i, 8)) % 1, bxp = tx + 12 + X.hs(i, 6) * (tw - 24), byp = ty + th - 6 - bu * (th - 24); if (Math.hypot(bxp - fx, byp - fy) < fr + 5) continue; ctx.strokeStyle = dk ? "rgba(220,235,255,.6)" : "rgba(255,255,255,.95)"; ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(bxp, byp, 1.6 + 2.4 * bu, 0, 6.2832); ctx.fill(); ctx.stroke(); } }
        ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + th - 7); ctx.quadraticCurveTo(tx, ty + th, tx + 7, ty + th); ctx.lineTo(tx + tw - 7, ty + th); ctx.quadraticCurveTo(tx + tw, ty + th, tx + tw, ty + th - 7); ctx.lineTo(tx + tw, ty); ctx.stroke(); });
      /* loupe : 8 molécules N₂O₄ ; une fraction α est rompue en deux NO₂ bien séparés (liaison N–N dessinée tant qu'elle tient) */
      var nz0 = X.nar(W), lr = mob ? 62 - 8 * nz0 : 72, lx = W - 10 - (mob ? 8 : 18) - lr - ox, ly = sy + 46 + lr, q1 = lr * 0.056, rN = q1 * 2.7, dN = q1 * 3.6;
      function no2(x, y, a, b){ if (b > 0.02) D.raw(ctx, function(){ ctx.fillStyle = "rgba(178,88,24," + (0.42 * b).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(x, y, rN + 1, 0, 6.2832); ctx.fill(); }); [-1, 1].forEach(function(z){ boule(ctx, x + Math.cos(a + z * 1.12) * q1 * 1.75, y + Math.sin(a + z * 1.12) * q1 * 1.75, q1 * 0.95, EC.O); }); boule(ctx, x, y, q1, EC.N); }
      X.lens(ctx, lx, ly, lr, function(){
        var P8 = [[-0.34, -0.64], [0.34, -0.64], [-0.47, -0.21], [0.47, -0.21], [-0.47, 0.21], [0.47, 0.21], [-0.34, 0.64], [0.34, 0.64]], ord = [2, 5, 0, 7, 3, 4, 1, 6], M = st.mem, M2 = {}, E = [], kr = 1 - Math.exp(-6 * st.dt);
        function pos(id, x, y, z){ var g = M[id] || z || [x, y]; return [D.lerp(g[0], x, kr), D.lerp(g[1], y, kr)]; }
        P8.forEach(function(p, j){ var px = lx + p[0] * lr + Math.sin(st.T * 1.1 + j * 2) * 2, py = ly + p[1] * lr + Math.cos(st.T * 0.9 + j * 1.6) * 2, an = 0.28 * Math.sin(j * 2.3 + st.T * 0.35), P;
          if (!gaz){ [-1, 1].forEach(function(sd, i2){ P = pos("a" + j + sd, px + sd * lr * 0.18, py + sd * 2); E.push({id:"a" + j + sd, x:P[0], y:P[1], m:1, c:[[0, 0, lr * 0.105]], k:3, col:2 * ord[j] + i2 < Math.round(16 * al) ? "#e0862a" : "#2f6fc4"}); }); return; }
          st.b[j] = D.clamp(st.b[j] + (ord[j] < Math.round(8 * al) ? 1 : -1) * st.dt / 0.55, 0, 1); var b = st.b[j], hx = Math.cos(an) * dN / 2, hy = Math.sin(an) * dN / 2;
          if (b <= 0.3){ var u = M["n" + j + -1], v = M["n" + j + 1]; P = pos("m" + j, px, py, u && v && [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2]); var s = 1 + b * 0.8; E.push({id:"m" + j, x:P[0], y:P[1], m:1, c:[[-hx * s, -hy * s, rN], [hx * s, hy * s, rN]], k:1, a:an, b:b}); }
          else { var m0 = M["m" + j], sp = D.lerp(0.13, 0.2, b) * lr; [-1, 1].forEach(function(sd){ P = pos("n" + j + sd, px + sd * sp, py + sd * (j % 2 ? 0.05 : -0.05) * lr * b, m0 && [m0[0] + sd * hx * 1.24, m0[1] + sd * hy * 1.24]); E.push({id:"n" + j + sd, x:P[0], y:P[1], m:1, c:[[0, 0, rN + 1]], k:2, a:(sd > 0 ? 0 : Math.PI) + an + b * (0.7 * Math.sin(st.T * 0.7 + j * 1.3 + sd) + sd * 0.4), b:b}); }); } });
        X.sep(E, 4, 30, X.inDisk(lx, ly, lr - 3));
        E.forEach(function(e){ M2[e.id] = [e.x, e.y]; if (e.k === 3) boule(ctx, e.x, e.y, lr * 0.105, e.col); else if (e.k === 2) no2(e.x, e.y, e.a, e.b); else { D.raw(ctx, function(){ ctx.lineCap = "round"; [[5, "#22344f"], [3, "#8fa6c8"]].forEach(function(z){ ctx.strokeStyle = z[1]; ctx.lineWidth = z[0] * lr / 72; ctx.globalAlpha = 1 - 2 * e.b; ctx.beginPath(); ctx.moveTo(e.x + e.c[0][0], e.y + e.c[0][1]); ctx.lineTo(e.x + e.c[1][0], e.y + e.c[1][1]); ctx.stroke(); }); ctx.globalAlpha = 1; }); no2(e.x + e.c[0][0], e.y + e.c[0][1], Math.PI + e.a, e.b); no2(e.x + e.c[1][0], e.y + e.c[1][1], e.a, e.b); } }); st.mem = M2; st.E = E;
      }, [fx + fr * 0.5, fy - fr * 0.2], [fx, fy, fr]);
      var cy = ly + lr + 16, duo = W < 362;   /* téléphone étroit : légende sur deux lignes, à droite de la plaque */
      var a1 = gaz ? "N₂O₄ dissocié" : "part de B", a2 = al > 0.9995 ? "≈ 100 %" : al < 0.0005 ? "≈ 0 %" : X.sg(al * 100, 2) + " %";
      D.T(ctx, a1, lx, cy, {s:14, w:700, c:D.MUT}); D.T(ctx, a2, lx, cy + 22, {s:20, w:800, c:gaz ? (dk ? "#f0a060" : "#9a4a12") : D.ORANGE});
      if (gaz){ var ly3 = cy + (duo ? 47 : 48), e1 = duo ? lx - 32 : lx - (mob ? 65 : 64), e2 = duo ? lx - 31 : lx + (mob ? 9 : 14); D.line(ctx, [[e1 + 4, ly3], [e1 + 16, ly3]], dk ? "#c5d2e6" : "#4a5f80", 3); [-1, 1].forEach(function(sd){ [-1, 1].forEach(function(b){ boule(ctx, e1 + 10 + sd * 10, ly3 + b * 5.5, 3.6, EC.O); }); boule(ctx, e1 + 10 + sd * 6.5, ly3, 3.8, EC.N); }); D.T(ctx, "N₂O₄", e1 + 27, ly3, {s:13, w:700, a:"left"}); if (duo) ly3 += 23;
        D.raw(ctx, function(){ ctx.fillStyle = "rgba(178,88,24,.42)"; ctx.beginPath(); ctx.arc(e2 + 9, ly3, 10.5, 0, 6.2832); ctx.fill(); }); boule(ctx, e2 + 3, ly3 + 4, 3.6, EC.O); boule(ctx, e2 + 15, ly3 + 4, 3.6, EC.O); boule(ctx, e2 + 9, ly3 - 1.5, 3.8, EC.N); D.T(ctx, "NO₂", e2 + (duo ? 26 : 23), ly3, {s:13, w:700, a:"left"}); }
      else { boule(ctx, lx - 40, cy + 48, 6, "#2f6fc4"); D.T(ctx, "A", lx - 30, cy + 48, {s:14, w:800, a:"left"}); boule(ctx, lx + 18, cy + 48, 6, "#e0862a"); D.T(ctx, "B", lx + 28, cy + 48, {s:14, w:800, a:"left"}); }
      /* ---- graphe ln K = f(1/T) ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh); var Lm = Math.max(Math.abs(lnK(273)), Math.abs(lnK(373))), ym = gaz ? 6 : [6, 10, 20, 40, 90].filter(function(v){ return v >= Lm; })[0] || 90, ys = {6:2, 10:5, 20:10, 40:20, 90:45}[ym], yt = []; for (i = -ym; i <= ym; i += ys) yt.push(i);
      var a = X.plot(ctx, {L:48, R:W - 28, T:gy + 34, B:gy + gh - 78, x0:2.6, x1:3.8, y0:-ym, y1:ym, xt:[2.6, 2.8, 3.0, 3.2, 3.4, 3.6, 3.8].map(function(v){ return [v, X.fx(v, 1)]; }), yt:yt.map(function(v){ return [v, String(v).replace("-", "−")]; }), yl:"ln K", ylx:22, xl:"1\u202f000/T (K⁻¹)"}); G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      D.line(ctx, [[a.L, a.Y(0)], [a.R, a.Y(0)]], dk ? "rgba(200,210,230,.5)" : "rgba(19,35,58,.35)", 1.2, [4, 4]);
      D.T(ctx, "← on chauffe", mob ? 78 : 92, gy + 18, {s:12, w:700, c:D.MUT, a:"left"});
      var f = function(v){ return lnK(1000 / v); };
      X.clipFn(ctx, a, function(){ if (st.slope > 0) D.line(ctx, X.pts(a, f, 2.6, 3.8, 2), D.rgba(col === D.MUT ? "#5f6b7a" : col, 0.4 * st.slope), 1.8); if (st.hi > st.lo) D.line(ctx, X.pts(a, f, 1000 / st.hi, 1000 / st.lo, 2), col, 3.4);
        if (st.slope > 0 && H0 !== 0){ var u1 = 2.9, u2 = 3.6, xa = a.X(u1), xb = a.X(u2), yA = a.Y(f(u1)), yB = a.Y(f(u2)); ctx.save(); ctx.globalAlpha = st.slope; D.line(ctx, [[xa, yA], [xa, yB], [xb, yB]], D.INK, 1.6, [5, 4]); ctx.restore(); } });

      [273, 293, 313, 333, 353, 373].forEach(function(q){ if (q < st.lo - 0.5 || q > st.hi + 0.5) return; var y = lnK(q); if (Math.abs(y) > ym) return; D.raw(ctx, function(){ D.ball(ctx, a.X(1000 / q), a.Y(y), 4.4, dk && H0 > 0 ? "#ff8a7e" : dk ? "#7fb2ff" : col === D.MUT ? "#5f6b7a" : col); }); });
      var out = Math.abs(L) > ym; X.dot(ctx, a.X(1000 / tr), a.Y(D.clamp(lnK(tr), -ym, ym)), D.INK, 7);
      if (out) D.tag(ctx, "ln K = " + X.fx(L, 1) + " : hors du graphe", D.clamp(a.X(1000 / tr), a.L + 90, a.R - 90), L > 0 ? a.T + 20 : a.B - 20, {s:12, c:D.RED});
      /* lecture de la pente : Δ(ln K) et Δ(1/T) sur le triangle, puis ΔH° ; assez de chiffres pour que chaque opération redonne son résultat */
      var pe = -H0 * 1000 / R, n = X.fit(function(q){ return (Math.abs(X.rd(pe, q)) * R / 1000).toFixed(1) === Math.abs(H0).toFixed(1); }, 3, 7), fs = mob ? 13.5 : 16, pT = H0 === 0 ? "0" : X.sci(pe, n), dl = pe * 7e-4, nl = X.fit(function(q){ return X.rd(X.rd(dl, q) / 7e-4, n) === X.rd(pe, n); }, 3, 8);
      if (st.slope > 0 && H0 !== 0){ var tA = a.Y(f(2.9)), tB = a.Y(f(3.6)), sg = tB > tA ? 1 : -1, txA = a.X(2.9), tm = (tA + tB) / 2;   /* Δ(ln K) contre le trait vertical, Δ(1/T) contre le trait horizontal, hors du triangle : la courbe et ses points restent dégagés */
        if (Math.abs(tB - tA) > 34 && tB > a.T + 19 && tB < a.B - 19 && tA > a.T - 2 && tA < a.B + 2){ ctx.save(); ctx.globalAlpha = st.slope; D.T(ctx, "Δ(ln K)", txA - 7, tm - 8, {s:13.5 - 0.5 * nz0, w:800, a:"right", halo:X.halo(ctx), c:col}); D.T(ctx, "= " + X.sg(dl, nl), txA - 7, tm + 9, {s:13.5 - 0.5 * nz0, w:800, a:"right", halo:X.halo(ctx), c:col}); D.T(ctx, "Δ(1/T) = 7,0·10⁻⁴ K⁻¹", txA + 4, tB + sg * 12, {s:13.5, w:800, a:"left", halo:X.halo(ctx)}); ctx.restore(); } }
      ctx.save(); ctx.globalAlpha = st.slope;
      if (st.slope > 0){ X.seg(ctx, [["pente = −ΔH°\u202f/R = "], [pT + " K", col]], 24, gy + gh - 37, fs, "left");
        var L2 = [[H0 === 0 ? "ΔH° = 0 : K ne dépend pas de T" : "ΔH° = " + (pe < 0 ? "" : "−") + (pe < 0 ? X.sci(-pe, n) : X.sci(pe, n)) + " × 8,314 = " + (H0 < 0 ? "−" : "") + X.sci(Math.abs(H0) * 1000, String(Math.round(Math.abs(H0) * 10)).length) + " J/mol = "], [H0 === 0 ? "" : sgn(H0, 1) + " kJ/mol", col]], z = fs; if (H0 !== 0 && X.segW(ctx, L2, 11.5) > W - 50) L2 = [["ΔH° = " + (pe < 0 ? X.sci(-pe, n) : "−" + X.sci(pe, n)) + " × 8,314 J/mol = "], L2[1]]; while (z > 11 && X.segW(ctx, L2, z) > W - 50) z -= 0.5; X.seg(ctx, L2, 24, gy + gh - 15, z, "left"); }
      ctx.restore(); if (st.slope <= 0) D.T(ctx, "ln K = −ΔH°\u202f/(RT) + ΔS°\u202f/R", 24, gy + gh - 26, {s:fs, w:800, c:D.MUT, a:"left"});
      /* ---- lectures ---- */
      ro.set(0, X.htm(kT)); ro.set(1, sgn(dG, 1) + " kJ/mol"); ro.set(2, X.htm(X.sg(Math.exp(lnK(298)), 2))); ro.set(3, st.slope > 0 ? X.htm(pT) + " K" : "—");
      nt.set((st.rev < 0.5 ? "Suis K et la couleur du ballon quand la température change." : H0 > 0 ? "ΔH° &gt; 0 (endothermique) : K augmente quand T augmente." : H0 < 0 ? "ΔH° &lt; 0 (exothermique) : K diminue quand T augmente." : "ΔH° = 0 : K ne dépend pas de T.") + (gaz ? " Données pour N₂O₄ ⇌ 2 NO₂ : ΔH° = +57,2 kJ/mol et ΔS° = +175,8 J/(mol·K), supposés constants. K est ici K<sub>p</sub> (p° = 1 bar) ; K<sub>c</sub> = K<sub>p</sub>/(RT) ≈ 5,8·10<sup>−3</sup> à 298 K. Ballon fermé de volume constant, 0,010 mol/L de N₂O₄ au départ. Pour la réaction inverse, les signes changent et K devient 1/K." : " La couleur du ballon suit la part de B, K/(1 + K)."), "");
    }
    k.draw(render); stop(); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); } render(); }).play();
  }
});
