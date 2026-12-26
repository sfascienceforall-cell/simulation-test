/* ---------- 4. Tension superficielle : Jurin et Laplace (refonte lot CB, 26/12/2026 : tubes capillaires, loupes, alvéoles) ---------- */
/* [clé, nom, γ (N/m), ρ (kg/m³), angle de contact sur le verre (°), couleurs du liquide, nom avec article] */
var SURF = [["eau", "eau (25 °C)", 0.0720, 997, 0, "#8fc3ee", "#4f94d4", "l'eau"], ["etoh", "éthanol (20 °C)", 0.0223, 789, 0, "#d6e6c9", "#a3c58c", "l'éthanol"], ["hg", "mercure (25 °C)", 0.485, 13534, 140, "#d5dbe3", "#8f9aa8", "le mercure"], ["surf", "eau + surfactant (20 °C)", 0.025, 998, 0, "#b9d3ee", "#7ea6cf", "l'eau"]];
SFA.sim({
  id:"uc-c04-tension-superficielle", ch:"c04", tag:"Liquides",
  titre:"Tension superficielle : capillarité et alvéole pulmonaire",
  resume:"L'eau grimpe toute seule dans un tube fin, le mercure y descend : ménisque, angle de contact et loi de Jurin. Puis deux alvéoles reliés : ΔP = 2γ/r montre pourquoi le petit se vide dans le grand, et ce que change le surfactant.",
  but:"Regarde le liquide monter dans les trois tubes : deux fois plus fin, deux fois plus haut. Tire la poignée orange pour changer le rayon du tube du milieu, change le liquide, et observe les deux loupes : l'angle de contact sur le verre, et les molécules de surface, attirées vers l'intérieur. Passe ensuite en mode Alvéole.",
  aRetenir:"Une molécule de surface (un atome, pour le mercure) a moins de voisines : le liquide réduit sa surface, d'où la tension superficielle γ (N/m = J/m²). Loi de Jurin : h = 2γ·cos θ/(ρ·g·r) : plus le tube est fin, plus le liquide monte ; si θ > 90° (mercure sur verre), il descend. Laplace pour une sphère à une seule interface (alvéole) : ΔP = 2γ/r : à γ égale, le plus petit alvéole est à la plus haute pression et se vide dans le grand ; le surfactant abaisse γ.",
  piege:"Ne confonds pas tension superficielle (N/m) et pression (Pa) : ΔP = 2γ/r vaut pour une seule interface ; une bulle de savon a deux faces, ΔP = 4γ/r. La loi de Jurin suppose un tube étroit (r petit devant la longueur capillaire, ≈ 2,7 mm pour l'eau) et θ ≈ 0° suppose un verre propre. Dans le poumon, le surfactant est plus concentré dans un petit alvéole : γ y est encore plus basse, ce que ce modèle (même γ partout) ne montre pas. La largeur des tubes est agrandie sur le dessin.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 600 : 610; });
    var md = k.seg("Mode", [["cap", "Capillarité"], ["alv", "Alvéole"]], "cap", function(){ demo.stop(); vis(); });
    var ls = k.select("Liquide", SURF.map(function(s){ return [s[0], s[1] + " (γ = " + S.fmt(s[2] * 1000, 1) + " mN/m)"]; }), "eau", function(){ demo.stop(); });
    var rr = k.slider("Rayon du tube du milieu", 0.1, 2, 0.01, 0.5, "mm", function(){ demo.stop(); });
    var ga = k.slider("Tension superficielle γ dans les alvéoles", 5, 72, 1, 50, "mN/m", function(){ demo.stop(); });
    var ra = k.slider("Rayon de l'alvéole 1", 20, 300, 5, 100, "µm", function(){ demo.stop(); });
    var rb = k.slider("Rayon de l'alvéole 2", 20, 300, 5, 150, "µm", function(){ demo.stop(); });
    var fl = k.toggle("Ouvrir le passage entre les alvéoles", false, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.dt = 0; st.q = -1; md.set("cap"); ls.set("eau"); rr.set(0.5); ga.set(50); ra.set(100); rb.set(150); fl.set(false); st.h = [0, 0, 0]; vis(); });
    var ro = k.readouts(["Hauteur h", "Angle de contact θ", "Tension superficielle γ"]), RL = ro.el.querySelectorAll("small");
    var nt = k.note("", "");
    var G0 = 9.81, REF = [1, null, 0.25], st = {T:0, dt:0, q:-1, h:[0, 0, 0], sc:60, y0:0.78, drag:null, liq:"eau", mol:[]}, G = {}, tick = clock(), i;
    function box(q){ return q.el ? q.el.parentNode : null; }
    function vis(){ var cap = md.value === "cap"; [ls, rr].forEach(function(q){ box(q).style.display = cap ? "" : "none"; }); [ga, ra, rb].forEach(function(q){ box(q).style.display = cap ? "none" : ""; }); fl.box.style.display = cap ? "none" : "";
      ["Hauteur h", "Angle de contact θ", "Tension superficielle γ"].forEach(function(t, j){ RL[j].textContent = cap ? t : ["ΔP dans l'alvéole 1", "ΔP dans l'alvéole 2", "Écart de pression"][j]; }); }
    fl.box = (function(){ var L = k.ctrl.querySelectorAll(".ctl.tg"); return L[L.length - 1]; })(); vis();
    function liq(){ return SURF.filter(function(s){ return s[0] === ls.value; })[0]; }
    function H(s, r){ return 2 * s[2] * Math.cos(s[4] * Math.PI / 180) / (s[3] * G0 * r / 1000) * 1000; }   /* mm, r en mm */
    function rad(j){ return j === 1 ? rr.value : REF[j]; }
    /* largeur dessinée : agrandie, proportionnelle au rayon (plus l'épaisseur minimale pour rester visible) */
    function tubeW(r, mob){ return mob ? 7 + 22 * r : 8 + 26 * r; }
    c.pointer(function(type, p){
      var g = G.grip, on = md.value === "cap" && g && Math.hypot(p.x - g[0], p.y - g[1]) < 20, ha = -1; if (md.value === "alv" && G.al) G.al.forEach(function(a, j){ if (Math.abs(Math.hypot(p.x - a.x, p.y - a.y) - a.r) < 14) ha = j; });
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : ha >= 0 ? "nwse-resize" : "default"; return; }
      if (type === "up"){ st.drag = null; return; }
      if (type === "down"){ if (on){ demo.stop(); st.drag = {k:"r", x:p.x, r:rr.value}; } else if (ha >= 0){ demo.stop(); fl.set(false); st.drag = {k:"a", j:ha}; } }
      if (!st.drag) return;
      if (st.drag.k === "r"){ rr.set(D.clamp(Math.round(st.drag.r * Math.exp((p.x - st.drag.x) / 42) * 100) / 100, 0.1, 2)); }
      else { var a = G.al[st.drag.j]; (st.drag.j ? rb : ra).set(D.clamp(Math.round(Math.hypot(p.x - a.x, p.y - a.y) / G.pm / 5) * 5, 20, Math.min(300, Math.floor((c.W - 20) * 0.245 / G.pm / 5) * 5))); }
      k.redraw();
    });
    function lens(ctx, x, y, r, title, fn){ var dk = D.dk(ctx); ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; cardFill(ctx); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); fn(); ctx.restore(); ctx.save(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, title, x, y - r - 11, {s:12, w:800}); }
    function capil(ctx, W, H0, mob, dk){
      var s = liq(), r = rr.value, h = H(s, r), hs = st.h, th = s[4], up = h >= 0, i, wait = Math.abs(hs[1] - h) > Math.abs(h) * 0.03 + 0.05;
      var hv = hs[1], fixe = Math.abs(hs[1] - h) < 1e-6, ask = demo.on && st.ask && st.T < st.ask[1] ? st.ask[0] : null;
      var nomL = s[0] === "surf" ? [["avec surfactant : ", D.INK], [fx(hv, 1) + " mm", D.BLUE]] : [[s[7] + (up ? " monte de " : " descend de "), D.INK], [fx(Math.abs(hv), 1) + " mm", up ? D.BLUE : D.RED]], h5 = H(s, 0.5), demi = Math.abs(r - 0.25) < 0.004;
      var y0 = headCard(ctx, W, ask ? [[ask, D.BLUE]] : nomL, !fixe || ask ? [s[1] + ", r = " + fx(r, 2) + " mm" + (Math.abs(hv) < Math.abs(h) - 0.05 ? " : la colonne " + (up ? "monte" : "descend") : ""), s[1] + ", r = " + fx(r, 2) + " mm"] : s[0] === "surf" ? ["γ = 25 mN/m au lieu de 72 : la colonne monte moins, r = " + fx(r, 2) + " mm", "γ = 25 mN/m au lieu de 72, r = " + fx(r, 2) + " mm"] : demi ? ["deux fois plus fin, deux fois plus " + (up ? "haut" : "bas")] : ["h = 2γ·cos θ/(ρ·g·r) = " + fx(h, 1) + " mm, pour r = " + fx(r, 2) + " mm", "h = 2γ·cos θ/(ρ·g·r), r = " + fx(r, 2) + " mm"], null);
      var cx0 = 10, cw = W - 20, ch = H0 - y0 - 10; D.card(ctx, cx0, y0, cw, ch, {fill:"rgba(255,255,255,.92)"});
      var rw = mob ? 122 : 166, bx = cx0 + (mob ? 40 : 44), bw = cw - rw - (mob ? 42 : 50), by1 = y0 + ch - 34, base = y0 + 40 + (by1 - y0 - 40) * st.y0, mm = st.sc, Y = function(v){ return base - v * mm; };
      /* cuve de verre et liquide */
      var dt = Math.max(base - 46, y0 + 30); D.shadow(ctx, bx + bw / 2, by1 + 12, bw * 0.55, 9, 0.24);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, base, bw, by1 - base + 6, 10); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, base, 0, by1, [[0, D.rgba(s[5], dk ? 0.7 : 0.92)], [1, D.rgba(s[6], dk ? 0.85 : 1)]]); ctx.fillRect(bx, base, bw, by1 - base + 8); ctx.restore(); });
      /* règle graduée : 0 au niveau libre */
      var top = y0 + 26, vmax = (base - top) / mm, vmin = -(by1 - 14 - base) / mm, stp = [2, 5, 10, 20, 50].filter(function(q){ return q * mm > 24; })[0] || 100; D.line(ctx, [[bx - 9, top], [bx - 9, by1 - 14]], D.MUT, 1.4);
      for (i = Math.ceil(vmin / stp) * stp; i <= vmax; i += stp){ D.line(ctx, [[bx - 14, Y(i)], [bx - 9, Y(i)]], D.MUT, 1.4); D.T(ctx, String(i).replace("-", "−"), bx - 17, Y(i), {s:11, w:700, a:"right", c:D.MUT}); } D.T(ctx, "mm", bx - 9, top - 10, {s:11, w:800, c:D.MUT});
      /* trois tubes plongés dans la cuve */
      var pos = [0.17, 0.5, 0.83], yB = Math.min(by1 - 12, base + (up ? 0.72 : 0.95) * (by1 - base)); G.tubes = [];
      var lr = mob ? 51 : 70, lx = cx0 + cw - rw / 2 - 1, l1 = y0 + 34 + lr, l2 = l1 + 2 * lr + (mob ? 64 : 60), xm = bx + bw * 0.5, ymm = Math.min(yB - 10, Math.max(top + 2, Y(hs[1])));
      D.line(ctx, [[xm, ymm - 5], [lx - lr * 0.8, l1 - lr * 0.6]], "rgba(95,107,122,.38)", 1.1); D.line(ctx, [[xm, ymm + 5], [lx - lr * 0.85, l1 + lr * 0.55]], "rgba(95,107,122,.38)", 1.1);
      [0, 2, 1].forEach(function(j){ var x = bx + bw * pos[j], rj = rad(j), w = tubeW(rj, mob), hj = hs[j], ym = Math.min(yB - 10, Math.max(top + 2, Y(hj))), tt = Math.max(top - 6, Math.min(Y(Math.max(0, H(s, rj))) - 46, base - 60)), main = j === 1, wall = main ? 4 : 3; if (!main) tt = Math.min(tt, base - 60);
        /* ménisque : demi-ellipse tangente aux parois si θ ≈ 0° ; arc de cercle qui rencontre la paroi à 140° pour le mercure (h se lit au creux ou au sommet) */
        var f50 = (th - 90) * Math.PI / 180, Rc = up ? 0 : w / 2 / Math.sin(f50), dp = up ? Math.min(w / 2, 15) : Rc * (1 - Math.cos(f50)), yct = up ? ym - dp : ym + dp;
        ctx.save(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#101a2a" : "#fbfcfd"; ctx.fillRect(x - w / 2, tt, w, yB - tt); ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, [[0, D.shade(s[6], -0.12)], [0.4, s[5]], [1, D.shade(s[6], -0.05)]]); ctx.beginPath(); ctx.moveTo(x - w / 2, yB);
          ctx.lineTo(x - w / 2, yct); if (up) ctx.ellipse(x, ym - dp, w / 2, dp, 0, Math.PI, 0, true); else ctx.arc(x, ym + Rc, Rc, -Math.PI / 2 - f50, -Math.PI / 2 + f50); ctx.lineTo(x + w / 2, yB); ctx.closePath(); ctx.fill(); }); ctx.restore();
        /* parois de verre */
        [-1, 1].forEach(function(z){ var xx = x + z * (w / 2 + wall / 2); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, xx - wall / 2, 0, xx + wall / 2, 0, dk ? [[0, "#5f7390"], [0.5, "#a9bdd8"], [1, "#4d5f7a"]] : [[0, "#9fb2c6"], [0.5, "#eef4fa"], [1, "#8198b0"]]); ctx.fillRect(xx - wall / 2, tt, wall, yB - tt); }); D.line(ctx, [[xx + z * wall / 2, tt], [xx + z * wall / 2, yB]], dk ? "#8a97aa" : "#6d8098", 0.9); });
        var hw = w / 2 + wall; G.tubes[j] = {x:x, w:w, hw:hw, ym:ym, tt:tt, yc:yct};
        var lb = main ? "r = " + fx(rj, 2) : fx(rj, 2) + " mm"; if (D.tw(ctx, "r = 0,50", 13, 800) / 2 + D.tw(ctx, "1,00 mm", 12, 800) / 2 > bw * 0.33 - 5 && !main) lb = fx(rj, 2); D.T(ctx, lb, x, by1 + 22, {s:main ? 13 : 12, w:800, c:main ? D.ORANGE : D.MUT});
        D.T(ctx, fx(hs[j], 1), x, tt - 10, {s:main ? 14 : 12, w:800, c:main ? D.RED : D.MUT, halo:"rgba(255,255,255,.95)"}); });
      D.line(ctx, [[bx, base], [bx + bw, base]], D.shade(s[6], -0.25), 2);
      ctx.save(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(bx, dt); ctx.lineTo(bx, by1 - 4); ctx.arcTo(bx, by1 + 6, bx + 10, by1 + 6, 10); ctx.lineTo(bx + bw - 10, by1 + 6); ctx.arcTo(bx + bw, by1 + 6, bx + bw, by1 - 4, 10); ctx.lineTo(bx + bw, dt); ctx.stroke(); ctx.restore();
      /* forces sur la colonne du milieu : tension au bord, poids */
      var t1 = G.tubes[1], sg = up ? -1 : 1, fl2 = up ? 26 : 22, gapR = G.tubes[2].x - G.tubes[2].hw - t1.x - t1.hw, gapL = t1.x - t1.hw - G.tubes[0].x - G.tubes[0].hw;
      [-1, 1].forEach(function(z){ D.arrow(ctx, t1.x + z * (t1.w / 2 - 1), t1.yc, t1.x + z * (t1.w / 2 - 1), t1.yc + sg * fl2, D.GREEN, 3, 8); });
      if (Math.abs(base - t1.ym) > 50){ var yp = (t1.ym + base) / 2 - 12, y5 = Y(h5); if (Math.abs(r - 0.5) > 0.02 && y5 > Math.min(yp, yp + (up ? 30 : -30)) - 10 && y5 < Math.max(yp, yp + (up ? 30 : -30)) + 10) yp = y5 + (up ? 14 : 48); D.arrow(ctx, t1.x, yp, t1.x, yp + (up ? 30 : -30) , "#7b3fa8", 3.4, 9); }
      /* cote h */
      /* liseré clair le jour, sombre en mode studio (traduit) : lisible aussi sur le mercure */
      var hx = t1.x + t1.hw + 11, hl = "rgba(255,255,255,.95)"; if (Math.abs(base - t1.ym) > 8){ if (!up) D.line(ctx, [[hx, base], [hx, t1.ym]], "rgba(255,255,255,.8)", 6); D.arrow(ctx, hx, base, hx, t1.ym, D.RED, 2.2, 8); D.line(ctx, [[t1.x + t1.hw, t1.ym], [hx + 5, t1.ym]], D.RED, 1.2, [3, 3]); D.T(ctx, "h", gapR > 34 ? hx + 14 : hx, (base + t1.ym) / 2, {s:16, w:800, c:D.RED, halo:hl, hw:5}); }
      /* repère : hauteur pour r = 0,50 mm, pour comparer quand on change le rayon */
      if (Math.abs(r - 0.5) > 0.02 && gapL > 26 && Math.abs(Y(h5) - t1.ym) > 9 && Y(h5) > t1.tt + 6 && Y(h5) < yB - 6){ D.line(ctx, [[t1.x - t1.hw - 8, Y(h5)], [t1.x + t1.hw, Y(h5)]], D.ORANGE, 2.4); D.T(ctx, fx(h5, 1), t1.x - t1.hw - 4, Y(h5) - 9, {s:12, w:800, a:"right", c:D.ORANGE, halo:hl}); }
      /* poignée du rayon */
      G.grip = [t1.x + t1.hw + 2, Math.max(t1.tt + 6, y0 + 36)]; D.line(ctx, [[t1.x + t1.hw, G.grip[1]], [G.grip[0] + 6, G.grip[1]]], D.ORANGE, 2.4); D.grip(ctx, G.grip[0] + 8, G.grip[1], D.ORANGE, 7); G.grip[0] += 8; if (gapR > 34) D.T(ctx, "↔", G.grip[0] + 11, G.grip[1], {s:14, w:800, a:"left", c:D.ORANGE});
      /* ---- loupes ---- */
      lens(ctx, lx, l1, lr, "au bord du verre", function(){
        var gx = lx - lr * 0.42, a = th * Math.PI / 180, yc = l1 + (up ? 0 : -lr * 0.05); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#0f1828" : "#fbfcfd"; ctx.fillRect(lx - lr, l1 - lr, 2 * lr, 2 * lr); });
        /* surface du liquide : tangente à la paroi (θ ≈ 0°), ou à 140° dans le mercure, puis horizontale */
        var pts = [], n = 40, z; for (z = 0; z <= n; z++){ var f = z / n, m1 = 1 - f; if (up) pts.push([gx + 3 * m1 * f * f * 0.24 * lr + f * f * f * 1.05 * lr, l1 + lr * (m1 * m1 * m1 * -0.42 + 3 * m1 * m1 * f * 0.16 + 3 * m1 * f * f * 0.3 + f * f * f * 0.3)]); else { var sl = 1 / Math.tan(Math.PI - a), k2 = lr * 0.42, x = gx + f * 2 * lr; pts.push([x, yc + sl * k2 * Math.exp(-(x - gx) / k2) - sl * k2 + lr * 0.25]); } }
        pts.push([lx + lr + 2, pts[n][1]]);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, l1 - lr, 0, l1 + lr, [[0, s[5]], [1, s[6]]]); ctx.beginPath(); ctx.moveTo(gx, l1 + lr); pts.forEach(function(p){ ctx.lineTo(p[0], p[1]); }); ctx.lineTo(lx + lr, l1 + lr); ctx.closePath(); ctx.fill(); });
        D.line(ctx, pts, D.shade(s[6], -0.4), 2.2);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, lx - lr, 0, gx, 0, dk ? [[0, "#33445e"], [1, "#7f95b5"]] : [[0, "#c3d2e1"], [0.8, "#eaf1f8"], [1, "#a9bccf"]]); ctx.fillRect(lx - lr, l1 - lr, gx - lx + lr, 2 * lr); }); D.line(ctx, [[gx, l1 - lr], [gx, l1 + lr]], dk ? "#a9bdd8" : "#6d8098", 1.6);
        /* γ : force qui tire le liquide au bord, le long de sa surface, comme sur le tube (vers le haut pour l'eau, vers le bas pour le mercure) */
        var P0 = pts[0], len = lr * 0.56; if (up){ D.arrow(ctx, gx + 2, P0[1] + 3, gx + 2, P0[1] - len * 0.72, D.GREEN, 3.6, 10); D.T(ctx, "γ", gx + 14, P0[1] - len * 0.36, {s:16, w:800, c:D.GREEN, halo:hl}); D.T(ctx, "θ ≈ 0°", gx + lr * 0.62, l1 + lr * 0.62, {s:14, w:800, c:D.INK}); }
        else { ctx.save(); ctx.strokeStyle = D.RED; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(gx, P0[1], lr * 0.3, Math.PI / 2 - a, Math.PI / 2, false); ctx.stroke(); ctx.restore(); var ex = gx - len * Math.sin(Math.PI - a), ey = P0[1] + len * Math.cos(Math.PI - a); D.arrow(ctx, gx, P0[1], ex, ey, D.GREEN, 3.6, 10); D.T(ctx, "γ", ex + 1, ey + 11, {s:16, w:800, c:D.GREEN, halo:hl}); D.T(ctx, "θ = 140°", gx + lr * 0.6, l1 + lr * 0.64, {s:14, w:800, c:D.INK, halo:"rgba(255,255,255,.7)"}); }
        D.T(ctx, "verre", lx - lr * 0.66 + (mob ? 2 : 0), l1 - lr * (up ? -0.1 : 0.4), {s:11, w:800, c:D.INK});
      });
      D.T(ctx, up ? "il mouille le verre" : "il ne mouille pas", lx, l1 + lr + 15, {s:12, w:800, c:up ? D.GREEN : "#b4560c"});
      /* molécules : en surface, moins de voisines, donc une attraction dirigée vers l'intérieur */
      lens(ctx, lx, l2, lr, "à la surface", function(){
        var ys = l2 - lr * 0.36, d = lr * 0.5, br = lr * 0.2, row, q, col = {eau:"#7fb2e2", etoh:"#a9c795", hg:"#b4bdc9", surf:"#8fb3da"}[s[0]], wo = "rgba(255,255,255,.95)"; D.raw(ctx, function(){ ctx.fillStyle = dk ? "#0f1828" : "#fbfcfd"; ctx.fillRect(lx - lr, l2 - lr, 2 * lr, 2 * lr); ctx.fillStyle = D.lin(ctx, 0, ys, 0, l2 + lr, [[0, D.rgba(s[5], 0.45)], [1, D.rgba(s[6], 0.6)]]); ctx.fillRect(lx - lr, ys - br, 2 * lr, 2 * lr); });
        function P(rw2, q2){ return [lx - d * 0.55 + (q2 + (rw2 % 2 ? 0.5 : 0)) * d + Math.sin(st.T * 5 + q2 * 3 + rw2) * 1.2, ys + rw2 * d * 0.87 + Math.cos(st.T * 4.4 + q2 * 2 + rw2 * 2) * 1.2]; }
        for (row = 0; row < 4; row++) for (q = -3; q <= 4; q++){ var p = P(row, q), sf = row === 0 && q === 0, bk = row === 2 && q === 1; D.raw(ctx, function(){ D.ball(ctx, p[0], p[1], br, sf ? "#e08a1e" : bk ? "#1a5fa8" : col); }); }
        if (s[0] === "surf") for (q = -3; q <= 4; q += 2){ var p3 = P(0, q - 1 + (q === 1 ? 1 : 0)); if (Math.abs(p3[0] - P(0, 0)[0]) < 4) continue; D.line(ctx, [[p3[0], p3[1] - br], [p3[0] - 3 + Math.sin(st.T * 2 + q) * 2, p3[1] - br - d * 0.6]], "#b06a10", 3); D.ball(ctx, p3[0], p3[1] - br * 0.5, br * 0.85, "#f0b429"); }
        function pull(C, an){ var c1 = Math.cos(an), s1 = Math.sin(an); D.arrow(ctx, C[0] + c1 * br * 0.7, C[1] + s1 * br * 0.7, C[0] + c1 * d * 1.02, C[1] + s1 * d * 1.02, wo, 5.4, 10); D.arrow(ctx, C[0] + c1 * br * 0.8, C[1] + s1 * br * 0.8, C[0] + c1 * d * 0.98, C[1] + s1 * d * 0.98, D.INK, 2.2, 7); }
        var A = P(0, 0), B = P(2, 1); for (q = 0; q < 4; q++) pull(A, q * Math.PI / 3); for (q = 0; q < 6; q++) pull(B, q * Math.PI / 3);
        D.arrow(ctx, A[0], A[1] - 1, A[0], A[1] + d * 1.32, wo, 8, 15); D.arrow(ctx, A[0], A[1], A[0], A[1] + d * 1.26, D.RED, 4.6, 12);
      });
      var at0 = s[0] === "hg", vi = at0 ? "attiré vers l'intérieur" : "attirée vers l'intérieur"; D.T(ctx, mob ? vi : at0 ? "atome de surface :" : "molécule de surface :", lx, l2 + lr + 14, {s:mob ? 11 : 12, w:700, c:D.RED}); if (!mob) D.T(ctx, vi, lx, l2 + lr + 29, {s:12, w:700, c:D.RED});
      if (!mob && l2 + lr + 66 < y0 + ch){ var ky = l2 + lr + 56; D.line(ctx, [[lx - 78, ky], [lx - 62, ky]], D.GREEN, 3.4); D.T(ctx, "tension", lx - 57, ky, {s:12, w:700, a:"left", c:D.MUT}); D.line(ctx, [[lx + 6, ky], [lx + 22, ky]], "#7b3fa8", 3.4); D.T(ctx, up ? "poids" : "pression", lx + 27, ky, {s:12, w:700, a:"left", c:D.MUT}); }
      ro.set(0, fixe ? fx(h, 1) + " mm" : "…"); ro.set(1, th === 0 ? "≈ 0°" : th + "°"); ro.set(2, S.fmt(s[2] * 1000, 1) + " mN/m");
      nt.set("h = 2 × " + S.fmt(s[2], 4) + " × cos " + th + "° / (" + S.fmt(s[3], 0) + " × 9,81 × " + S.sci(r / 1000, 2) + ") = " + S.fmt(+h.toFixed(1) / 1000, 4) + " m, soit " + fx(h, 1) + " mm" + (up ? " (θ ≈ 0°, donc cos θ ≈ 1). " : ". ") + (up ? "La tension tire sur le bord du ménisque (longueur 2πr), le poids à porter grandit avec la section (πr²) : deux fois plus fin, deux fois plus haut." : "Angle de contact supérieur à 90° : le mercure ne mouille pas le verre, le ménisque est bombé et le niveau descend.") + (r > 1.5 ? " Pour un tube aussi large, la formule n'est plus qu'une approximation (r doit rester petit devant la longueur capillaire)." : ""), r > 1.5 ? "warn" : "");
    }
    function alveo(ctx, W, H0, mob, dk){
      var g = ga.value / 1000, A = Math.round(ra.value), B = Math.round(rb.value), RP = function(v){ return v < 99.95 ? Math.round(v * 10) / 10 : Math.round(v); }, Pa = RP(2 * g / (A * 1e-6)), Pb = RP(2 * g / (B * 1e-6)), dir = A === B ? 0 : A < B ? 1 : -1, i, op = fl.value, small = dir >= 0 ? 0 : 1;
      var P3 = function(v){ return S.fmt(v, 1).replace(/^(\d+)(\d{3})(,\d+)?$/, "$1 $2$3"); };
      var ask = demo.on && st.ask && st.T < st.ask[1] ? st.ask[0] : null, vide = op && dir !== 0 && Math.min(A, B) <= 20, X5 = function(gm){ return P3(RP(Math.abs(2 * gm / (A * 1e-6) - 2 * gm / (B * 1e-6)))); }, ec = X5(g), hp = P3(Math.max(Pa, Pb)), bp = P3(Math.min(Pa, Pb)), deux = "ΔP = 2γ/r : " + hp + " Pa contre " + bp + " Pa";
      var y0 = headCard(ctx, W, ask ? [[ask, D.BLUE]] : dir === 0 ? [["mêmes rayons : ", D.INK], ["l'air ne bouge pas", D.GREEN]] : vide ? [["le petit s'est vidé dans le grand", D.RED]] : op ? [["le petit se vide dans le grand", D.RED]] : ga.value <= 30 ? [["avec surfactant : ", D.INK], ["écart de " + ec + " Pa", D.GREEN]] : [["plus petit, ", D.INK], ["plus haute pression", D.RED]],
        ask ? ["même γ = " + S.fmt(ga.value, 0) + " mN/m des deux côtés, rayons différents", "même γ = " + S.fmt(ga.value, 0) + " mN/m, rayons différents"] : dir === 0 ? ["ΔP = " + P3(Pa) + " Pa des deux côtés"] : vide ? ["un seul alvéole reste gonflé : ΔP = " + bp + " Pa"] : !op && ga.value <= 30 ? ["au lieu de " + X5(0.05) + " Pa sans surfactant (γ = 50 mN/m)", "au lieu de " + X5(0.05) + " Pa sans surfactant"] : [deux], null);
      var cx0 = 10, cw = W - 20, ch = H0 - y0 - 10; D.card(ctx, cx0, y0, cw, ch, {fill:"rgba(255,255,255,.93)"});
      var pm = st.drag && G.pm ? G.pm : Math.min(cw * 0.232 - 9, (ch - 190) / 2) / Math.max(130, A, B); G.pm = pm;
      var yc = y0 + ch * 0.545, xs = [cx0 + cw * 0.27, cx0 + cw * 0.73], rs = [Math.max(16, A * pm), Math.max(16, B * pm)], ym = y0 + 92; G.al = [{x:xs[0], y:yc, r:rs[0]}, {x:xs[1], y:yc, r:rs[1]}];
      /* bronchiole en Y */
      var cxm = cx0 + cw / 2, tw = 12, edge = dk ? "#c98f98" : "#c98a86"; function tube(P, w, c2){ ctx.save(); ctx.strokeStyle = c2; ctx.lineWidth = w; ctx.lineJoin = "round"; ctx.lineCap = "butt"; ctx.beginPath(); P.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); }
      var L = [[xs[0], yc - rs[0] + 6], [xs[0], ym], [xs[1], ym], [xs[1], yc - rs[1] + 6]], up2 = [[cxm, ym], [cxm, y0 + 32]]; [[L, 0], [up2, 0]].forEach(function(q){ tube(q[0], tw + 5, edge); }); D.raw(ctx, function(){ [[L, 0], [up2, 0]].forEach(function(q){ tube(q[0], tw, dk ? "#1c2a40" : "#fdf5f4"); }); });
      D.box(ctx, cxm - tw / 2 - 5, y0 + 40, tw + 10, 8, "#aeb7c3", 2); D.T(ctx, "bouché", cxm + tw / 2 + 10, y0 + 44, {s:12, w:700, a:"left", c:D.MUT});
      /* robinet entre les deux */
      var va = op ? 0 : Math.PI / 2; ctx.save(); ctx.translate(cxm + (dir >= 0 ? 0 : 0), ym); D.raw(ctx, function(){ D.ball(ctx, 0, 0, 14, "#c9d1dc"); }); ctx.rotate(va); D.rr(ctx, -13, -3.5, 26, 7, 3); ctx.fillStyle = op ? D.GREEN : D.RED; ctx.fill(); ctx.restore(); D.T(ctx, op ? "ouvert" : "fermé", cxm, ym + 26, {s:13, w:800, c:op ? D.GREEN : D.RED});
      /* alvéoles : paroi rose, capillaires, film d'eau, surfactant */
      [0, 1].forEach(function(j){ var x = xs[j], r = rs[j], c3 = j ? D.BLUE : D.RED, P = j ? Pb : Pa, z;
        D.shadow(ctx, x, yc + r + 16, r * 0.8 + 4, 7, 0.16);
        ctx.save(); ctx.beginPath(); ctx.arc(x, yc, r + 8, 0, 6.2832); ctx.fillStyle = D.rad(ctx, x - r * 0.3, yc - r * 0.3, r * 0.2, r + 8, [[0, dk ? "#7a4d58" : "#fbe3e0"], [1, dk ? "#5a3640" : "#e9a9a3"]]); ctx.fill(); ctx.restore();
        
        D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, yc, r + 3, 0, 6.2832); ctx.fillStyle = "#7db8ea"; ctx.fill(); ctx.beginPath(); ctx.arc(x, yc, Math.max(1, r - 2), 0, 6.2832); ctx.fillStyle = dk ? "#1c2a40" : D.rad(ctx, x - r * 0.3, yc - r * 0.35, 0, r * 1.1, [[0, "#ffffff"], [1, "#e6f0fa"]]); ctx.fill(); });
        /* ouverture vers le tube */
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "#1c2a40" : "#fdf5f4"; ctx.fillRect(x - tw / 2, yc - r - 10, tw, 16); });
        /* surfactant : d'autant plus dense que γ est basse */
        var ns = Math.round((72 - ga.value) / 67 * r * 0.42); for (z = 0; z < ns; z++){ var a2 = z / ns * 6.2832 - Math.PI / 2 + 0.04; if (Math.cos(a2 + Math.PI / 2) > 0 && Math.abs(Math.cos(a2)) * r < tw / 2 + 3) continue; var ca = Math.cos(a2), sa = Math.sin(a2); D.line(ctx, [[x + ca * (r - 2), yc + sa * (r - 2)], [x + ca * (r - 10), yc + sa * (r - 10)]], "#b06a10", 1.6); D.ball(ctx, x + ca * (r - 1), yc + sa * (r - 1), 3, "#f0b429"); }
        /* pression : flèches vers l'extérieur, longueur ∝ ΔP */
        var pl = D.clamp(P / 2000 * 46, 3, r * 0.55), vd = vide && (j ? B <= 20 : A <= 20); for (z = 0; z < 8; z++){ var a4 = z * Math.PI / 4 + Math.PI / 8; if (r > 24 && !vd) D.arrow(ctx, x + Math.cos(a4) * r * 0.3, yc + Math.sin(a4) * r * 0.3, x + Math.cos(a4) * (r * 0.3 + pl), yc + Math.sin(a4) * (r * 0.3 + pl), c3, 2.4, 7); }
        var yl = Math.min(y0 + ch - 58, yc + Math.max(rs[0], rs[1]) + 38); D.tag(ctx, vd ? "vidé" : "ΔP = " + P3(P) + " Pa", x, yl, {s:14, c:vd ? D.MUT : c3}); if (!vd) D.T(ctx, "r = " + S.fmt(j ? B : A, 0) + " µm", x, yl + 24, {s:13, w:800, c:D.MUT}); D.grip(ctx, x + (j ? 1 : -1) * r * 0.7071, yc + r * 0.7071, D.ORANGE, 6); });
      if (op && dir && Math.min(A, B) > 20){ for (i = 0; i < 9; i++){ var f = ((i / 9 + st.T * D.clamp(Math.abs(Pa - Pb) / 900, 0.12, 0.6)) % 1), q3 = D.along(dir > 0 ? L : L.slice().reverse(), f); D.raw(ctx, function(){ D.ball(ctx, q3[0], q3[1], 3.6, "#4f94d4"); }); } D.arrow(ctx, cxm - dir * 24, ym - 22, cxm + dir * 24, ym - 22, D.BLUE, 3.4, 10); D.T(ctx, "air", cxm - dir * 40, ym - 21, {s:13, w:800, c:D.BLUE}); }
      D.T(ctx, mob ? "surfactant" : "surfactant : têtes dans le film d'eau", cx0 + 26, y0 + ch - 14, {s:11, w:700, a:"left", c:D.MUT}); D.ball(ctx, cx0 + 17, y0 + ch - 14, 4, "#f0b429"); D.T(ctx, "↔ tire une poignée", cx0 + cw - 14, y0 + ch - 14, {s:11, w:700, a:"right", c:D.MUT});
      var v1 = vide && A <= 20, v2 = vide && B <= 20, An = v1 ? B : A, Pn = v1 ? Pb : Pa; ro.set(0, v1 ? "vidé" : P3(Pa) + " Pa"); ro.set(1, v2 ? "vidé" : P3(Pb) + " Pa"); ro.set(2, vide ? "—" : ec + " Pa");
      nt.set("ΔP = 2γ/r = 2 × " + S.fmt(g, 3) + " / " + S.sci(An * 1e-6, 2) + " = " + P3(Pn) + " Pa ≈ " + S.fmt(Pn / 98.07, 1) + " cmH₂O dans l'alvéole " + (v1 ? 2 : 1) + ". " + (vide ? "Le petit alvéole s'est vidé dans le grand (le modèle s'arrête à 20 µm)." : dir ? "Le plus petit est à la plus haute pression : si le passage est ouvert, il se vide dans le grand." : "Rayons égaux : pressions égales.") + " Diminuer γ (surfactant) diminue toutes les pressions dans le même rapport, donc aussi l'écart entre les deux.", "");
    }
    function render(){ var ctx = c.ctx, W = c.W, H0 = c.H, mob = W < 420, dk = D.dk(ctx); c.clear(); D.bg(ctx, W, H0, 24); if (md.value === "cap") capil(ctx, W, H0, mob, dk); else alveo(ctx, W, H0, mob, dk); }
    k.draw(render);
    /* démo : [début (s), action] */
    function q0(t){ st.ask = [t, st.T + 2.5]; }
    var SEQ = [[0, function(){ md.set("cap"); ls.set("eau"); rr.set(0.5); st.h = [0, 0, 0]; vis(); q0("jusqu'où l'eau monte-t-elle ?"); }], [6.0, 0.25], [14.2, function(){ ls.set("hg"); rr.set(0.5); q0("et le mercure ?"); }], [22.0, function(){ ls.set("surf"); q0("et avec du surfactant ?"); }], [29.8, function(){ md.set("alv"); ga.set(50); ra.set(100); rb.set(150); fl.set(false); vis(); q0("lequel se vide dans l'autre ?"); }], [33.5, function(){ fl.set(true); }], [41.5, function(){ fl.set(false); ra.set(100); rb.set(150); st.g = [st.T, 50, 5]; q0("et avec du surfactant ?"); }], [49.1, "fin"]];
    var lp = k.loop(function(){
      var dt = tick(), q; st.T += dt;
      if (demo.on){ st.dt += dt; for (q = st.q + 1; q < SEQ.length && st.dt >= SEQ[q][0]; q++){ st.q = q; if (SEQ[q][1] === "fin"){ st.dt = 0; st.q = -1; st.g = null; break; } if (typeof SEQ[q][1] === "function") SEQ[q][1](); }
        if (st.q === 1) rr.set(Math.round(D.lerp(0.5, 0.25, D.ease(D.clamp((st.dt - 6.0) / 1.6, 0, 1))) * 100) / 100); if (st.g && st.q === 6) ga.set(Math.round(D.lerp(st.g[1], st.g[2], D.ease(D.clamp((st.T - st.g[0] - 0.4) / 1.8, 0, 1))))); } else st.g = null;
      if (md.value === "cap"){ if (st.liq !== ls.value){ st.liq = ls.value; st.h = [0, 0, 0]; }   /* autre liquide : les tubes sont replongés */
        var s = liq(), tg = [0, 1, 2].map(function(j){ return H(s, rad(j)); }), mx = Math.max.apply(null, tg), mn = Math.min.apply(null, tg), kk = 1 - Math.pow(0.03, dt);
        for (q = 0; q < 3; q++){ var df = tg[q] - st.h[q], stp = Math.max(Math.abs(df) * (1 - Math.pow(0.12, dt)), Math.max(2, Math.abs(tg[q]) * 0.12) * dt); st.h[q] += Math.abs(df) <= stp ? df : (df > 0 ? stp : -stp); }
        /* échelle verticale (figée pendant qu'on tire la poignée) et niveau de la cuve */
        var ph = c.H - 92 - 10 - 40 - 34, y0t = mx > 0 ? 0.76 : 0.22, sct = mx > 0 ? (ph * 0.76 - 46) / Math.max(62, mx) : (ph * 0.78 - 40) / Math.max(20, -mn); if (!st.drag){ st.sc += (sct - st.sc) * (st.ini ? kk : 1); } st.y0 += (y0t - st.y0) * (st.ini ? kk : 1); st.ini = 1; }
      else if (fl.value){ var A = ra.value, B = rb.value; if (Math.abs(A - B) > 1){ /* le volume total d'air est conservé ; le petit s'arrête à 20 µm (vidé), le grand à 300 µm */
        var pt = A < B ? A : B, gd = A < B ? B : A, Vp = pt * pt * pt, Vt = Vp + gd * gd * gd, dV = Math.min((1 / pt - 1 / gd) * 2.2e8 * dt * ga.value / 50, Vp * 2.4 * dt), np = Math.cbrt(Math.max(8000, Vp - dV)), ng = Math.cbrt(Vt - np * np * np); if (pt > 20 && ng <= 300){ ra.set(A < B ? np : ng); rb.set(A < B ? ng : np); } } }
      render();
    });
    lp.play();
  }
});
