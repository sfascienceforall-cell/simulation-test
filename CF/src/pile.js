/* ---------- 2. Pile : Nernst, ΔG et constante d'équilibre (refonte vague 7, 26/12/2026) : la pile débite, Q augmente, E descend jusqu'à 0 quand Q = K ---------- */
var MET = {
  Zn:{e:-0.76, n:2, ion:"Zn²⁺", mc:"#9aa6b2", sc:null, b:"#7a8ca6", nm:"zinc"}, Fe:{e:-0.44, n:2, ion:"Fe²⁺", mc:"#7c7068", k:0.35, sc:[140, 192, 132], b:"#5f9a55", nm:"fer"},
  Ni:{e:-0.26, n:2, ion:"Ni²⁺", mc:"#a9a797", k:0.5, sc:[80, 170, 110], b:"#2f9a63", nm:"nickel"}, Pb:{e:-0.13, n:2, ion:"Pb²⁺", mc:"#6f7580", sc:null, b:"#7d7f9c", nm:"plomb"},
  Cu:{e:0.34, n:2, ion:"Cu²⁺", mc:"#c8743a", sc:[47, 127, 209], b:"#2f7fd1", nm:"cuivre"}, Ag:{e:0.80, n:1, ion:"Ag⁺", mc:"#d5dae0", sc:null, b:"#93a3b8", nm:"argent"}
};
/* pile écrite gauche | ion ‖ ion | droite : nombre d'électrons, E°, pente en V par décade, log K */
function pileDef(A, C, TK){ var n = A.n * C.n / gcd(A.n, C.n), pa = n / A.n, pc = n / C.n, E0 = Math.round((C.e - A.e) * 100) / 100, sl = arr(R * TK / F * Math.LN10, 4) / n;   /* 0,0592/n à 25 °C, comme dans le cours */  return {A:A, C:C, n:n, pa:pa, pc:pc, E0:E0, sl:sl, lk:E0 / sl}; }
/* état après une usure u (0 = neuve, 1 = équilibre). Le réactif limitant diminue ; tant qu'il en reste plus de 1 %, l'avancement est régulier, ensuite c'est log Q qui avance régulièrement */
function pileEtat(p, a0, c0, u){
  var lq0 = p.pa * Math.log10(a0) - p.pc * Math.log10(c0), f = p.lk >= lq0, r0 = f ? c0 : a0, kx = f ? p.pa / p.pc : p.pc / p.pa;
  function at(lr){ var r = Math.pow(10, lr), o = (f ? a0 : c0) + kx * (r0 - r); return {r:r, lr:lr, o:o, lq:f ? p.pa * Math.log10(o) - p.pc * lr : p.pa * lr - p.pc * Math.log10(o)}; }
  function solve(lq){ var lo = -95, hi = Math.log10(r0), m, i; for (i = 0; i < 70; i++){ m = (lo + hi) / 2; if ((at(m).lq > lq) === f) lo = m; else hi = m; } return (lo + hi) / 2; }
  var le = solve(p.lk), re = Math.pow(10, le), rare = re < 0.01 * r0, z, l1;
  if (!rare) z = at(u >= 1 ? le : Math.log10(r0 + (re - r0) * u)); else if (u <= 0.5) z = at(Math.log10(r0 * (1 - 1.98 * u))); else { l1 = at(Math.log10(0.01 * r0)).lq; z = at(u >= 1 ? le : solve(l1 + (p.lk - l1) * (u - 0.5) * 2)); }
  if (u >= 1) z.lq = p.lk; if (u <= 0) z.lq = lq0;
  return {f:f, r:z.r, lq0:lq0, lq:z.lq, a:f ? z.o : z.r, c:f ? z.r : z.o, la:f ? Math.log10(z.o) : z.lr, lc:f ? z.lr : Math.log10(z.o), E:p.E0 - p.sl * z.lq, rare:rare, x:(r0 - z.r) / r0, aM:f ? a0 + kx * r0 : a0, cM:f ? c0 : c0 + kx * r0, oe:at(le).o, re:re, r0:r0}; }
SFA.sim({
  id:"uc-c08-nernst-deltag", ch:"c08", tag:"Nernst",
  titre:"Pile : E°, Nernst, ΔG et constante d’équilibre",
  resume:"Une vraie pile qui débite dans une lampe : les concentrations changent, E descend le long de la droite de Nernst et s’annule quand Q = K. Pile de concentration incluse.",
  but:"Laisse la pile débiter : le métal de l’anode s’oxyde, l’ion de la cathode se réduit, Q augmente et E suit la droite de Nernst jusqu’à E = 0 (Q = K), où la lampe s’éteint. Glisse le point du graphe pour avancer ou revenir. Glisse de bas en haut dans un bécher pour changer sa concentration, ou choisis d’autres métaux.",
  aRetenir:"E = E° − (RT/nF) ln Q ; à 25 °C : E = E° − (0,0592/n) log Q. ΔG = −nFE ; ΔG° = −nFE° = −RT ln K, donc log K = (n·E°) / 0,0592. E &gt; 0 : spontané. Même métal des deux côtés : E° = 0, seule la dilution fait la pile.",
  piege:"Multiplier E° par les coefficients (E° est intensif). Oublier n dans ΔG = −nFE. Dans Q, l’ion de l’anode est au numérateur et chaque concentration porte son exposant : pour Ni | Ni²⁺ || Ag⁺ | Ag, Q = [Ni²⁺]/[Ag⁺]².",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); D.adapt(c, function(){ return 620; });
    var OP = Object.keys(MET), an = k.select("Demi-pile de gauche (anode : oxydation)", OP.map(function(m){ return [m, MET[m].ion + "/" + m]; }), "Zn", neuf), ca = k.select("Demi-pile de droite (cathode : réduction)", OP.map(function(m){ return [m, MET[m].ion + "/" + m]; }), "Cu", neuf);
    var la = k.slider("log₁₀ [ion de l’anode] au départ", -4, 0.5, 0.1, 0, "", neuf), lc = k.slider("log₁₀ [ion de la cathode] au départ", -4, 0.5, 0.1, 0, "", neuf);
    var us = k.slider("Usure (0 : neuve, 100 : équilibre ; non proportionnelle)", 0, 100, 1, 0, "", function(){ stop(); }), tc = k.slider("Température", 0, 60, 5, 25, "°C", stop);
    k.button("Laisser débiter ▶", function(){ stop(); if (us.value >= 100) us.set(0); st.run = true; }, true);
    k.button("Pile neuve", function(){ stop(); us.set(0); });
    var demo = D.demo(k, function(){ st.t = 0; st.ac = 0; st.run = false; });
    var ro = k.readouts(["E° de la pile", "Q", "E", "ΔG", "log K"]), nt = k.note("", "");
    k.note("E° (V, 25 °C) : Zn²⁺/Zn −0,76 ; Fe²⁺/Fe −0,44 ; Ni²⁺/Ni −0,26 ; Pb²⁺/Pb −0,13 ; Cu²⁺/Cu +0,34 ; Ag⁺/Ag +0,80. Curseur « Usure » : il n’est pas proportionnel à la charge débitée. Quand la réaction est presque totale, 99 % du réactif limitant sont consommés entre 0 et 50, et les dernières traces entre 50 et 100. Modèle : E° pris constant avec T, concentrations au lieu des activités, mêmes volumes dans les deux béchers. F = 96 485 C/mol.", "");
    var st = {t:0, T:0, ac:0, run:false, ouv:false, ph:0, dt:0, eL:[], eR:[], snap:true, drag:null}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); st.run = false; } function neuf(){ stop(); us.set(0); st.snap = true; }
    function def(){ return pileDef(MET[an.value], MET[ca.value], tc.value + 273.15); }
    function etat(u){ return pileEtat(def(), Math.pow(10, la.value), Math.pow(10, lc.value), u == null ? us.value / 100 : u); }
    function drive(t){ var A = st.ac ? ["Cu", "Cu", -2, 0] : ["Zn", "Cu", 0, 0]; if (an.value !== A[0] || ca.value !== A[1] || la.value !== A[2] || lc.value !== A[3] || tc.value !== 25){ an.set(A[0]); ca.set(A[1]); la.set(A[2]); lc.set(A[3]); tc.set(25); st.snap = true; }
      us.set(st.ac ? 100 * D.ease(X.u(t, 1.6, 7.2)) : t < 5.4 ? 50 * X.u(t, 1.2, 5.4) : 50 + 50 * D.ease(X.u(t, 7.5, 10.3))); return t > (st.ac ? 12.5 : 14.5); }
    c.pointer(function(type, p){ var g = X.inBox(G.plot, p, 8), bL = X.inBox(G.bL, p), bR = X.inBox(G.bR, p);
      if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : bL || bR ? "ns-resize" : "default"; return; }
      if (type === "down"){ if (g){ stop(); st.drag = "g"; } else if (bL || bR){ stop(); st.drag = bL ? la : lc; st.y0 = p.y; st.v0 = st.drag.value; } }
      if (st.drag === "g" && type !== "up"){ var v = G.ax.ix(p.x), lo = 0, hi = 100, m, i, f = etat(0).f; for (i = 0; i < 22; i++){ m = (lo + hi) / 2; if ((etat(m / 100).lq < v) === f) lo = m; else hi = m; } us.set(Math.round((lo + hi) * 5) / 10); k.redraw(); }
      else if (st.drag && type === "drag"){ if (Math.abs(p.y - st.y0) > 3){ st.drag.set(Math.round((st.v0 + (st.y0 - p.y) / 36) * 10) / 10); us.set(0); st.snap = true; k.redraw(); } }
      if (type === "up") st.drag = null; });
    /* nombres écrits à l'écran : pente (5 décimales), log Q (2 décimales, plus si l'arrondi changeait le signe de E), puis E et ΔG calculés avec ces nombres-là */
    function ecrit(p, e){ var pt = arr(p.sl * p.n, 4), sw = arr(pt / p.n, 5), nd = X.fit(function(n){ var v = p.E0 - sw * arr(e.lq, n); return Math.abs(e.E) < 1e-9 || (Math.abs(v) >= 0.00005 && (v > 0) === (e.E > 0)); }, 2, 5), l = arr(e.lq, nd), v = p.E0 - sw * l, dE = Math.abs(v) < 0.0995 ? 4 : 3, E = arr(v, dE), k4 = pt, h = Math.abs(E) < 0.0995 ? 3 : 2;
      return {pt:pt, sw:sw, nd:nd, l:l, E:E, dE:dE, h:h, Eh:arr(E, h), G:-p.n * F * E / 1000, k4:k4, lk:arr(p.n * p.E0 / k4, 1)}; }
    function fG(g){ var v = Math.abs(g); return v < 0.005 ? "0" : (g > 0 ? "+" : "") + sfx(g, v >= 99.5 ? 0 : v >= 9.95 ? 1 : 2); }
    function sfx(v, d){ return X.fx(arr(v, d), d); } function pr(v, d){ return v < 0 && arr(v, d) ? "(" + sfx(v, d) + ")" : sfx(v, d); }
    function conc(l){ return X.sg(Math.pow(10, l), 2); }
    function qTx(l){ var e = Math.floor(l + 1e-9), m = X.rd(Math.pow(10, l - e), 2); if (m >= 10){ m = 1; e++; } return e >= -2 && e < 2 ? X.fx(m * Math.pow(10, e), Math.max(0, 1 - e)) : X.fx(m, 1) + "·10" + X.sup(e); }
    function lampe(ctx, x, y, b){ var dk = D.dk(ctx); if (b > 0.01) D.raw(ctx, function(){ D.glow(ctx, x, y - 17, 15 + 26 * b, "#ffd84a", 0.25 + 0.6 * b); });
      D.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y - 18, 12, Math.PI * 0.72, Math.PI * 2.28); ctx.quadraticCurveTo(x + 6, y - 7, x + 5.5, y - 4); ctx.lineTo(x - 5.5, y - 4); ctx.quadraticCurveTo(x - 6, y - 7, x - 7.8, y - 10.6); ctx.closePath(); ctx.fillStyle = b > 0.01 ? "rgba(255," + Math.round(238 - 14 * b) + "," + Math.round(205 - 120 * b) + ",.95)" : dk ? "#233349" : "#eef2f7"; ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.stroke();
        ctx.strokeStyle = b > 0.01 ? "#c2610c" : dk ? "#8a97aa" : "#7c8795"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(x - 3.2, y - 5); ctx.lineTo(x - 4.2, y - 17); ctx.lineTo(x - 1.4, y - 14); ctx.lineTo(x + 1.4, y - 17); ctx.lineTo(x + 4.2, y - 14); ctx.lineTo(x + 3.2, y - 5); ctx.stroke();
        ctx.fillStyle = D.lin(ctx, x - 7, 0, x + 7, 0, [[0, "#6f7a88"], [0.4, "#d3dae3"], [1, "#5c6776"]]); D.rr(ctx, x - 6.5, y - 5, 13, 11, 2); ctx.fill(); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), p = def(), u = us.value / 100, e = etat(u), i, eq = Math.abs(p.lk - e.lq0) < 1e-6, fin = u >= 1 || eq || Math.abs(e.E) < 6e-5, ouv = st.ouv = demo.on && st.ac === 1 && st.t < 1.6, dir = fin || ouv ? 0 : e.f ? 1 : -1, same = an.value === ca.value, w = ecrit(p, e), dG = w.G, E = fin ? 0 : w.E, HL = X.halo(ctx);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var rC = e.f ? p.C : p.A, w0 = ecrit(p, etat(0)), h2 = Math.max(w.h, w0.h), lost = sfx(Math.abs(arr(w0.E, h2)) - Math.abs(arr(w.E, h2)), h2), pct = Math.round(100 * (1 - X.rd(e.r, 2) / X.rd(e.r0, 2))), msg;
      if (eq) msg = ["deux demi-piles à l’équilibre : aucun courant", "à l’équilibre : aucun courant"];
      else if (fin) msg = same ? ["mêmes concentrations des deux côtés : plus aucun courant", "mêmes concentrations : aucun courant"] : ["Q = K : équilibre, plus aucun courant", "Q = K : plus aucun courant"];
      else if (ouv) msg = ["même métal des deux côtés : est-ce une pile ?"];
      else if (demo.on && st.t < 1.6) msg = ["la pile débite : que devient la tension ?", "que devient la tension ?"];
      else if (e.rare && u > 0.5) msg = ["presque plus de " + rC.ion + " : E " + (e.f ? "s’effondre" : "remonte vers 0"), "presque plus de " + rC.ion];
      else if (e.rare && u >= 0.4) msg = [pct + " % des " + rC.ion + " ont réagi : |E| " + (Math.abs(arr(w0.E, h2)) - Math.abs(arr(w.E, h2)) < 0.2 * Math.abs(arr(w0.E, h2)) ? "n’a perdu que " : "a perdu ") + lost + " V", pct + " % des " + rC.ion + " partis : −" + lost + " V"];
      else if (u > 0) msg = same ? ["la solution concentrée se dilue, l’autre se concentre", "les concentrations se rapprochent"] : [(e.f ? an.value : ca.value) + " s’oxyde, " + rC.ion + " se réduit : " + (e.f ? "Q augmente" : "Q diminue"), "Q " + (e.f ? "augmente" : "diminue") + ", E se rapproche de 0"];
      else msg = e.E < 0 ? ["E < 0 : la réaction écrite va dans l’autre sens", "E < 0 : réaction en sens inverse"] : ["(−) " + an.value + " | " + p.A.ion + " || " + p.C.ion + " | " + ca.value + " (+)"];
      if (e.f) msg = msg.map(function(z){ return z.replace("|E|", "E"); });
      X.head(ctx, W, ouv ? [["E = ?", D.INK]] : fin ? [["E = 0", D.RED], [eq ? "" : mob ? " : à plat" : " : pile à plat", D.INK]] : [["E = " + sfx(E, w.h) + " V", E < 0 ? D.RED : D.INK]], msg, ouv ? {t:"interrupteur ouvert", c:D.MUT} : {t:"ΔG = " + (fin ? "0" : fG(dG) + " kJ/mol"), c:fin ? D.MUT : dG < 0 ? D.GREEN : D.RED}, {sw:700, sc:D.INK, ss:mob ? 14 : 15});
      /* ---- montage ---- */
      var y0 = 90, hS = 314, gw = Math.min(W - 20, 520), gx = (W - gw) / 2, bw = Math.min(150, Math.round(gw * 0.36)), mg = mob ? 8 : 16, cL = gx + mg + bw / 2, cR = W - cL, wy = y0 + 42, yE = y0 + 58, yB = y0 + 122, bh = 121, xm = W / 2; D.card(ctx, 10, y0, W - 20, hS);
      function trait(P, col, w){ D.raw(ctx, function(){ D.line(ctx, P, col, w); }); }
      var fil = [[cL, yE], [cL, wy], [cR, wy], [cR, yE]], lit = fin || ouv ? 0 : D.clamp(Math.pow(Math.abs(E) / 1.1, 1.4), 0.07, 1), vw = Math.min(108, cR - cL - 58), vy = y0 + 56, vh = 44;
      /* voltmètre en parallèle sur la lampe */
      trait([[xm - vw / 2 - 9, wy], [xm - vw / 2 - 9, vy + 22], [xm - vw / 2, vy + 22]], dk ? "#8a97aa" : "#6b7686", 1.6); trait([[xm + vw / 2 + 9, wy], [xm + vw / 2 + 9, vy + 22], [xm + vw / 2, vy + 22]], dk ? "#8a97aa" : "#6b7686", 1.6);
      trait(fil, dk ? "#c9d3df" : "#2b333d", 2.8); lampe(ctx, xm, wy, lit);
      D.box(ctx, xm - vw / 2, vy, vw, vh, "#e6eaf0", 8); D.T(ctx, vw > 90 ? "voltmètre" : "tension", xm, vy + 10, {s:12, w:700, c:D.MUT}); D.lcd(ctx, xm - vw / 2 + 5, vy + 18, vw - 10, vh - 23, ouv ? "—" : (fin ? "0,00" : sfx(E, w.h)) + " V", mob ? 14 : 16);
      if (demo.on && st.ac === 1){ var x0 = cL, x1 = xm - vw / 2 - 9, xi = (x0 + x1) / 2, li = Math.min(15, (x1 - x0) / 2 - 3), ai = -0.62 * (1 - D.ease(X.u(st.t, 1.3, 1.6))); D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(xi - li, wy - 4, 2 * li, 8); ctx.strokeStyle = dk ? "#e3e9f3" : "#2b333d"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xi - li, wy); ctx.lineTo(xi - li + 2 * li * Math.cos(ai), wy + 2 * li * Math.sin(ai)); ctx.stroke(); [xi - li, xi + li].forEach(function(z){ ctx.fillStyle = "#c8743a"; ctx.beginPath(); ctx.arc(z, wy, 3.6, 0, 6.2832); ctx.fill(); }); }); }
      if (dir) for (i = 0; i < 7; i++){ var q = D.along(fil, st.ph + i / 7); if (Math.abs(q[0] - xm) < 12 && Math.abs(q[1] - wy) < 3) continue; electron(ctx, q[0], q[1], 5.2); }
      if (dir) D.T(ctx, dir > 0 ? "e⁻ →" : "← e⁻", (cL + xm - 12) / 2, wy - 15, {s:15, w:800, c:CE, halo:HL});
      /* places des billes dans un bécher, hors de l'électrode et du pont */
      var pw = mob ? 17 : 22, rb = mob ? 7 : 8.5, st2 = rb * 2 + 3.5, lyB = yB + bh * 0.24, bot = yB + bh - 6, gap = cR - cL - bw;
      function places(cx, s){ var C = [], P = [], x, y, i, leg = cx + s * bw * 0.36, lb = yB + bh * 0.56 + 11 + rb + 3, bx0 = cx - bw / 2 + rb + 6, bx1 = cx + bw / 2 - rb - 6; for (y = bot - rb - 2; y > lyB + rb + 3; y -= 2) for (x = bx0; x <= bx1; x += 2) if (Math.abs(x - cx) >= pw / 2 + rb + 7 && !(Math.abs(x - leg) < 12.5 + rb && y < lb)) C.push([x, y]);
        /* chaque nouvelle place est la plus éloignée des précédentes : quel que soit leur nombre, les billes occupent tout le bécher */
        while (P.length < 40){ var b0 = null, bd = P.length ? st2 : -1; C.forEach(function(q){ var d = 1e9; P.forEach(function(z){ d = Math.min(d, Math.hypot(z[0] - q[0], z[1] - q[1])); }); if (!P.length) d = -Math.hypot(q[0] - (cx - s * bw * 0.32), q[1] - (yB + bh * 0.62)) + 1e3; if (d > bd + 1e-6){ bd = d; b0 = q; } }); if (!b0) break; P.push([b0[0], b0[1]]); }
        P.forEach(function(q, i){ var sx = cx + (q[0] < cx ? -1 : 1) * (pw / 2 + 1), bs = -1; for (y = lyB + rb; y < bot - rb; y += 5){ var m = 1e9; for (var j = 0; j < i; j++) for (var f = 0; f <= 1; f += 0.125) m = Math.min(m, Math.hypot(P[j][0] - D.lerp(sx, q[0], f), P[j][1] - D.lerp(y, q[1], f))); m = Math.min(m, st2 + 1) - Math.abs(y - q[1]) * 0.01; if (m > bs){ bs = m; q[2] = y; } } }); return P; }
      if (!st.pl || st.pl.W !== W) st.pl = {W:W, L:places(cL, 1), R:places(cR, -1)};
      var cap = Math.min(st.pl.L.length, st.pl.R.length), mx = Math.max(e.aM, e.cM), un = Math.pow(10, Math.floor(Math.log10(mx / cap))), kq; [1, 2, 5, 10].some(function(z){ kq = z; return mx / (un * z) <= cap + 0.5; }); un *= kq;
      function half(cx, m, l, s, red, x, sel){ var M = m, C = Math.pow(10, l), al = M.sc ? 0.05 + (M.k || 0.62) * (1 - Math.exp(-C / 0.45)) : 0, base = X.LIQ(dk), ly, dep, w2 = red ? pw : pw * (1 - 0.3 * x), eb = bot - 8;
        BKV.draw(ctx, D, cx - bw / 2, yB, bw, bh, 0.76, base, {ticks:false, inside:function(y){ ly = y; if (M.sc) D.raw(ctx, function(){ ctx.fillStyle = "rgba(" + M.sc.join(",") + "," + (al * (dk ? 0.8 : 1)).toFixed(3) + ")"; ctx.fillRect(cx - bw / 2, y, bw, bh); }); }});
        dep = red ? Math.min(5, 6 * x) : 0; D.raw(ctx, function(){ var px = cx - w2 / 2; ctx.fillStyle = D.lin(ctx, cx - pw / 2, 0, cx + pw / 2, 0, [[0, D.shade(M.mc, -0.2)], [0.45, D.shade(M.mc, 0.35)], [1, D.shade(M.mc, -0.3)]]); D.rr(ctx, cx - pw / 2, yE - 4, pw, ly - yE + 6, 2); ctx.fill(); ctx.fillRect(px, ly + 1, w2, eb - ly - 1);
          if (!red && x > 0.02){ ctx.fillStyle = "rgba(30,38,50,.42)"; for (var j = 0; j < 26 * x; j++){ ctx.beginPath(); ctx.ellipse(px + 2 + X.hs(j, 4) * (w2 - 4), ly + 6 + X.hs(j, 3) * (eb - ly - 10), 1.1 + X.hs(j, 5), 0.9 + 0.7 * X.hs(j, 6), 0, 0, 6.2832); ctx.fill(); } }
          if (dep > 0.2){ ctx.fillStyle = D.lin(ctx, cx - pw / 2 - dep, 0, cx + pw / 2 + dep, 0, [[0, D.shade(M.mc, -0.14)], [0.5, D.shade(M.mc, 0.2)], [1, D.shade(M.mc, -0.2)]]); D.rr(ctx, cx - pw / 2 - dep, ly + 3, pw + 2 * dep, eb - ly - 3 + dep * 0.6, 3); ctx.fill(); for (var j2 = 0; j2 < 90 * x; j2++){ ctx.fillStyle = D.shade(M.mc, X.hs(j2, 10) * 0.45 - 0.2); ctx.beginPath(); ctx.arc(cx - pw / 2 - dep + X.hs(j2, 9) * (pw + 2 * dep), ly + 5 + X.hs(j2, 7) * (eb - ly - 6), 0.6 + X.hs(j2, 11) * 0.8, 0, 6.2832); ctx.fill(); } }
          ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(cx - pw / 2 - dep, ly - 0.5, pw + 2 * dep, 1.4);
          D.rr(ctx, cx - pw / 2 - 4, yE - 9, pw + 8, 9, 3); ctx.fillStyle = D.lin(ctx, 0, yE - 9, 0, yE, [[0, "#5b6675"], [1, "#2e3640"]]); ctx.fill(); });
        D.T(ctx, sel, cx - s * (pw / 2 + 8), yE + 14, {s:mob ? 16 : 18, w:800, a:s > 0 ? "right" : "left", c:D.INK}); return ly; }
      var lyL = half(cL, p.A, e.la, 1, !e.f, e.x, an.value); half(cR, p.C, e.lc, -1, e.f, e.x, ca.value); G.bL = [cL - bw / 2, yB, cL + bw / 2, yB + bh]; G.bR = [cR - bw / 2, yB, cR + bw / 2, yB + bh];
      /* billes : une par unité de concentration ; elles naissent à l'électrode qui s'oxyde et finissent sur celle qui réduit */
      [[st.eL, st.pl.L, Math.min(cap, Math.round(e.a / un)), cL, p.A], [st.eR, st.pl.R, Math.min(cap, Math.round(e.c / un)), cR, p.C]].forEach(function(z, h){ for (i = 0; i < cap; i++){ var on = i < z[2], v = z[0][i] == null || st.snap ? (on ? 1 : 0) : D.clamp(z[0][i] + (on ? 1 : -1) * st.dt / 1.1, 0, 1); z[0][i] = v; if (v <= 0) continue; var P = z[1][i], f = D.ease(v), sx = z[3] + (P[0] < z[3] ? -1 : 1) * (pw / 2 + 1), x = D.lerp(sx, P[0], f) + Math.sin(st.T * 1.3 + i * 2.1 + h) * 1.1 * f, y = D.lerp(P[2], P[1], f) + Math.cos(st.T * 1.1 + i * 1.7) * 1.1 * f; ctx.save(); ctx.globalAlpha = Math.min(1, v * 3); boule(ctx, x, y, rb * (0.55 + 0.45 * Math.min(1, v * 2)), z[4].b, v > 0.4 ? z[4].n > 1 ? "2+" : "+" : null, mob ? 10 : 11); ctx.restore(); } }); st.snap = false;
      /* pont salin : gel, cations vers la cathode, anions vers l'anode */
      var bA = cL + bw * 0.36, bZ = cR - bw * 0.36, yb = y0 + 113, yl = yB + bh * 0.56, br = [[bA, yl], [bA, yb], [bZ, yb], [bZ, yl]]; trait(br, dk ? "rgba(150,175,210,.8)" : "rgba(110,130,155,.85)", 22); trait(br, dk ? "#2a3950" : "#f6f0dc", 18.5);
      for (i = 0; i < 6; i++){ var vb = st.ph * 0.45, k1 = D.along(br, vb + i / 6), k3 = D.along(br, -vb + (i + 0.5) / 6), top = function(z){ return z[1] < yb + 0.6; }; boule(ctx, k1[0] + (top(k1) ? 0 : k1[0] < xm ? -4.7 : 4.7), k1[1] - (top(k1) ? 4.7 : 0), 4.2, "#6a4fc0"); boule(ctx, k3[0] + (top(k3) ? 0 : k3[0] < xm ? 4.7 : -4.7), k3[1] + (top(k3) ? 4.7 : 0), 4.2, "#0e7f96"); }
      var ty = yB + 20, ts = mob ? 12.5 : 14; D.T(ctx, "pont salin", xm, ty, {s:ts, w:800, c:D.MUT}); D.T(ctx, dir < 0 ? "← K⁺" : dir ? "K⁺ →" : "K⁺", xm, ty + 21, {s:ts, w:800, c:"#6a4fc0"}); D.T(ctx, dir < 0 ? "NO₃⁻ →" : dir ? "← NO₃⁻" : "NO₃⁻", xm, ty + 41, {s:ts, w:800, c:"#0e7f96"});
      if (gap > 86) D.T(ctx, "1 bille = ", xm, ty + 70, {s:13, w:700, c:D.MUT}); else D.T(ctx, "1 bille", xm, ty + 70, {s:12, w:700, c:D.MUT}); D.T(ctx, X.sg(un, 1) + " mol/L", xm, ty + 86, {s:gap > 86 ? 13 : 12, w:700, c:D.MUT});
      /* rôles, demi-équations, concentrations */
      var ya = yB + bh + 16, mw = Math.min(gw / 2 - 12, 230), cl2 = [cL, cR].map(function(x, h){ return h ? Math.min(x, W - 14 - mw / 2) : Math.max(x, 14 + mw / 2); });
      [[p.A, an.value, e.f, e.la], [p.C, ca.value, !e.f, e.lc]].forEach(function(z, h){ var x = cl2[h], ne = z[0].n > 1 ? z[0].n + " e⁻" : "e⁻", col = fin ? D.MUT : z[2] ? D.RED : D.BLUE, ar = fin ? " ⇌ " : " → ";
        if (ouv){ txt(ctx, ["demi-pile " + z[0].ion + "/" + z[1], z[0].ion + "/" + z[1]], x, ya + 10, 15, mw, {c:D.INK}); } else { txt(ctx, fin ? [z[2] ? "anode" : "cathode"] : [(z[2] ? "anode (−)" : "cathode (+)") + (D.tw(ctx, "cathode (+) : réduction", 13, 800) > mw ? "" : z[2] ? " : oxydation" : " : réduction")], x, ya, 15, mw, {c:col}); txt(ctx, z[2] ? z[1] + ar + z[0].ion + " + " + ne : z[0].ion + " + " + ne + ar + z[1], x, ya + 20, 15, mw, {c:col}); }
        txt(ctx, z[3] < -12 ? ["[" + z[0].ion + "] ≈ 10" + X.sup(Math.round(z[3])) + " mol/L (calcul)", "[" + z[0].ion + "] ≈ 10" + X.sup(Math.round(z[3])) + " (calcul)", "[" + z[0].ion + "] ≈ 10" + X.sup(Math.round(z[3]))] : ["[" + z[0].ion + "] = " + conc(z[3]) + " mol/L", "[" + z[0].ion + "] = " + conc(z[3])], x, ya + 40, 15, mw, {c:D.INK}); });
      /* ---- droite de Nernst ---- */
      var gy = y0 + hS + 8, gh = H - 10 - gy; D.card(ctx, 10, gy, W - 20, gh); var l1, l2, op = " / ";
      if (ouv){ l1 = ["E° = " + pr(p.C.e, 2) + " − " + pr(p.A.e, 2) + " = " + sfx(p.E0, 2) + " V : même couple des deux côtés", "E° = " + pr(p.C.e, 2) + " − " + pr(p.A.e, 2) + " = " + sfx(p.E0, 2) + " V"]; l2 = ["seules les concentrations diffèrent : " + conc(e.la) + " et " + conc(e.lc) + " mol/L", conc(e.la) + " et " + conc(e.lc) + " mol/L"]; }
      else if (fin && p.E0 === 0){ l1 = ["Q = K = 1 : E = E° = 0"]; l2 = ["ΔG = ΔG° = 0 : il fallait une différence de concentration", "ΔG = ΔG° = 0"]; }
      else if (fin){ var nE = p.n + " × " + pr(p.E0, 2), dd = op + sfx(w.k4, 4) + " = " + sfx(w.lk, 1), g0 = " × 96 485 × " + pr(p.E0, 2) + " = " + fG(-p.n * F * p.E0 / 1000) + " kJ/mol"; l1 = ["log K = (n·E°)" + op + sfx(w.k4, 4) + " = (" + nE + ")" + dd, "log K = (" + nE + ")" + dd]; l2 = ["ΔG° = −" + p.n + g0 + " : ne change pas", "ΔG° = −" + p.n + g0, "ΔG° = " + fG(-p.n * F * p.E0 / 1000) + " kJ/mol : ne change pas"]; }
      else { var nb = sfx(p.E0, 2) + " − " + sfx(w.sw, arr(w.sw, 4) === w.sw ? 4 : 5) + " × " + pr(w.l, w.nd) + " = " + sfx(w.E, w.dE) + " V"; l1 = ["E = E° − (" + sfx(w.pt, 4) + op + p.n + ")·log Q = " + nb, "E = " + nb]; l2 = ["ΔG = −nFE = −" + p.n + " × 96 485 × " + pr(w.E, w.dE) + " = " + fG(dG) + " kJ/mol", "ΔG = −" + p.n + " × 96 485 × " + pr(w.E, w.dE) + " = " + fG(dG) + " kJ/mol"]; }
      txt(ctx, l1, 22, gy + 18, 15, W - 44, {a:"left", c:D.BLUE}); txt(ctx, l2, 22, gy + 39, 15, W - 44, {a:"left", c:D.GREEN});
      var xa = Math.min(0, e.lq0, p.lk), xb = Math.max(0, e.lq0, p.lk), sp = Math.max(3, xb - xa); xa -= sp * 0.07; xb = Math.max(xb, xa + sp) + sp * 0.07;
      function nice(r, n){ var z = r / n, d = Math.pow(10, Math.floor(Math.log10(z))), m = z / d; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * d; } var EA = p.E0 - p.sl * xa, EB = p.E0 - p.sl * xb, ys = Math.max(EA, 0) - Math.min(EB, 0), y1 = Math.max(EA, 0) + ys * 0.06, yz = Math.min(EB, 0) - ys * 0.05, sx = nice(xb - xa, mob ? 5 : 7), sy = nice(y1 - yz, 3.2), xt = [], yt = [], v; if (sx < 1) sx = 1;
      for (v = Math.ceil(xa / sx) * sx; v <= xb + 1e-9; v += sx) xt.push([v, X.fx(X.rd(v, 3) || 0, 0)]); var dY = Math.max(0, -Math.floor(Math.log10(sy) + 1e-9)); for (v = Math.ceil(yz / sy - 1e-9) * sy; v <= y1 + 1e-9; v += sy) yt.push([v, X.fx(Math.abs(v) < 1e-9 ? 0 : v, dY)]);
      var g = X.plot(ctx, {L:58, R:W - 28, T:gy + 66, B:gy + gh - 33, x0:xa, x1:xb, y0:yz, y1:y1, xt:xt, yt:yt.map(function(z){ var y = gy + gh - 33 - (z[0] - yz) / (y1 - yz) * (gh - 99); return y < gy + 80 ? [z[0]] : z; }), xl:"log Q"}); G.ax = g; D.T(ctx, "E (V)", 20, g.T + 1, {s:13, w:800, c:D.INK, a:"left"}); G.plot = [g.L - 6, g.T - 6, g.R + 6, g.B + 14];
      trait([[g.L, g.Y(0)], [g.R, g.Y(0)]], dk ? "#8a97aa" : "#5f6b7a", 1.4); function L0(v){ return p.E0 - p.sl * v; }
      D.line(ctx, [[g.X(xa), g.Y(L0(xa))], [g.X(xb), g.Y(L0(xb))]], D.rgba("#1a5fa8", 0.32), 2.2); if (Math.abs(e.lq - e.lq0) > 1e-6) D.line(ctx, [[g.X(e.lq0), g.Y(L0(e.lq0))], [g.X(e.lq), g.Y(L0(e.lq))]], D.BLUE, 4);
      var xk = g.X(p.lk), hi = e.f, haut = hi || g.Y(0) + 32 > g.B, yk = g.Y(0) + (haut ? -22 : 22); if (!eq){ var kt = "Q = K", kw = D.tw(ctx, kt, 14, 800), kx = D.clamp(xk, g.L + kw / 2 + 4, g.R - kw / 2 - 2); D.line(ctx, [[xk, yk + (haut ? 9 : -9)], [xk, g.Y(0)]], D.ORANGE, 1.6, [4, 3]); D.T(ctx, kt, kx, yk, {s:14, w:800, c:CE, halo:HL, hw:4.5}); }
      if (e.rare && !eq && !ouv && (!demo.on || u >= 0.5)){ var l9 = etat(0.5).lq, x9 = g.X(l9), y9 = g.Y(L0(l9)), yl9 = hi ? Math.min(y9 - 5, g.T + 5) : Math.max(y9 + 5, g.B - 7), av = hi ? g.R - 4 - (x9 + 15) : x9 - 15 - (g.L + 4), tx; if (Math.abs(yl9 - yk) < 18) av = Math.min(av, Math.abs(kx - x9) - kw / 2 - 22); tx = ["99 % de " + rC.ion + " consommé", "99 % consommé"].filter(function(z){ return D.tw(ctx, z, 13, 800) <= av; })[0]; D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.strokeStyle = dk ? "#ffd27a" : "#b87400"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x9, y9, 4, 0, 6.2832); ctx.fill(); ctx.stroke(); }); if (tx) D.T(ctx, tx, x9 + (hi ? 15 : -15), yl9, {s:13, w:800, a:hi ? "left" : "right", c:CE, halo:HL, hw:4}); }
      D.raw(ctx, function(){ ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(xk, g.Y(0), 5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.stroke(); });
      if (!ouv) X.dot(ctx, g.X(e.lq), g.Y(L0(e.lq)), fin ? D.RED : D.BLUE, 7);
      /* ---- lectures et note ---- */
      ro.set(0, X.fx(p.E0, 2) + " V"); ro.set(1, fin && !same ? "10<sup>" + sfx(w.lk, 1) + "</sup> (= K)" : X.htm(qTx(e.lq))); ro.set(2, ouv ? "—" : (fin ? "0,000" : sfx(E, w.dE)) + " V"); ro.set(3, ouv ? "—" : (fin ? "0" : fG(dG)) + " kJ/mol"); ro.set(4, sfx(w.lk, 1));
      var bil = coef(p.pa, an.value) + " + " + coef(p.pc, p.C.ion) + " → " + coef(p.pa, p.A.ion) + " + " + coef(p.pc, ca.value) + " ; n = " + p.n + " électron" + (p.n > 1 ? "s" : "") + " échangé" + (p.n > 1 ? "s" : "") + ". ";
      if (same) nt.set("Pile de concentration : E° = 0, E = (RT/nF)·ln([droite]/[gauche]) ; elle s’arrête quand les deux concentrations sont égales. La même loi, E proportionnel au logarithme du rapport des concentrations, donne le potentiel de membrane. n = " + p.n + " électron" + (p.n > 1 ? "s" : "") + ".", eq ? "warn" : "");
      else if (fin) nt.set("Bilan : " + bil + "À l’équilibre, E = 0 et ΔG = 0 ; ΔG° et K, eux, ne changent pas." + (e.re < 1e-9 ? " Le calcul donne [" + rC.ion + "] = " + X.htm(X.sci(e.re, 1)) + " mol/L" + (e.re < 1 / 6.022e23 ? ", soit moins d’un ion par litre : le modèle sort de son domaine. En vrai, la pile s’arrête faute de " : " : en vrai, la pile s’arrête bien avant, faute de ") + rC.ion + " à l’électrode." : ""), "ok");
      else if (e.E < 0) nt.set("Bilan écrit : " + bil + "E &lt; 0 et ΔG &gt; 0 : la réaction va dans l’autre sens. L’électrode de droite est alors l’anode, celle de gauche la cathode.", "warn");
      else nt.set("Bilan : " + bil + "E &gt; 0 et ΔG &lt; 0 : réaction spontanée. La lampe laisse passer le courant ; le voltmètre, en dérivation, lit la tension (chute de tension interne négligée).", "ok");
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(), e; st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (drive(st.t)){ st.t = 0; st.ac = 1 - st.ac; drive(0); } } else if (st.run){ us.set(Math.min(100, us.value + dt * 12)); if (us.value >= 100) st.run = false; }
      e = etat(); if (us.value < 100 && !st.ouv) st.ph += dt * 0.17 * (e.E > 0 ? 1 : e.E < 0 ? -1 : 0) * Math.min(1, 0.35 + Math.sqrt(Math.abs(e.E))) * (Math.abs(e.E) < 1e-6 ? 0 : 1); render(); }).play();
  }
});
