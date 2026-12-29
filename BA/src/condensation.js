/* refonte vague 7 (29/12/2026) : les monomères, en vraies molécules, s'accrochent un par un ; chaque liaison libère une H₂O qui tombe dans le compte ; la chaîne se ferme, puis l'eau revient et la défait */
(function(){
var D = BIOX, NV = 10, NR = 6, FAR = 4.6, GAP = 3.4, CUT = 0.36;
var RC = ["#2f8a74", "#8b6cc0", "#c58a2c", "#4f86bd", "#b8607a", "#7a9440"], BC = {A: "#3c8f62", T: "#b8607a", G: "#c58a2c", C: "#4f86bd"}, SQ = "ATGCTAGC";
var TY = {
  aa: {m: 128, ex: 0, un: "acide aminé", pl: "acides aminés", li: "liaison peptidique", a: "H_{2}N", b: "COOH", roll: 0, rx: 0.42, rk: 1.12, note: "Masse moyenne d'un acide aminé libre : 128 g/mol. R : chaîne latérale, différente d'un acide aminé à l'autre. Formes neutres dessinées ; à pH 7, un acide aminé libre porte NH<sub>3</sub><sup>+</sup> et COO<sup>−</sup>."},
  glc: {m: 180.16, ex: 2, un: "glucose", pl: "glucoses", li: "liaison glycosidique", a: "bout réducteur", b: "bout non réducteur", roll: 1.5708, rx: 0.95, rk: 1.05, note: "Glucose α, liaisons α(1→4) comme dans le glycogène et l'amidon. La chaîne s'allonge par son bout non réducteur (OH du carbone 4). Fermée en cercle de 6 à 8 glucoses, c'est une cyclodextrine."},
  nuc: {m: 327, ex: 0, un: "nucléotide", pl: "nucléotides", li: "liaison phosphodiester", a: "5′", b: "3′", roll: -1.5708, rx: 0.2, rk: 1.2, note: "Masse moyenne d'un nucléotide d'ADN : 327 g/mol. Un seul brin, étiré ; il s'allonge par son bout 3′."}
};
SFA.sim({
  id:"ub-c01-condensation", ch:"c01", tag:"Macromolécules",
  titre:"Condensation et hydrolyse : compter les liaisons et l'eau",
  resume:"Les monomères s'accrochent un par un : à chaque liaison, une molécule d'eau s'en va. Combien de liaisons, combien d'eau, quelle masse ?",
  but:"Regarde la chaîne s'allonger : chaque liaison libère une H<sub>2</sub>O. Clique une liaison pour l'hydrolyser, clique encore pour la refaire, ferme la chaîne en cercle, change de monomère. Fais glisser la molécule pour la tourner. Défi : retrouve n à partir de la masse.",
  aRetenir:"Une chaîne linéaire de n monomères contient n − 1 liaisons ; sa formation libère n − 1 molécules d'eau (condensation) et son hydrolyse complète en consomme n − 1. Masse du polymère = n·M − (n − 1)·18,02. Une chaîne cyclique a n liaisons. En général : liaisons = monomères − nombre de chaînes ouvertes.",
  piege:"« n monomères, n liaisons » est faux pour une chaîne linéaire (n − 1), mais juste pour une chaîne circulaire (plasmide, peptide cyclique).",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}), V = D.view(c, 620), tick = D.clock(), GE = {}, st = {n: 8, P: [], pc: null, k: 0, kg: 0, sc: 0, cx: 0, cy: 0, rx: 0, ry: 0, fx: 99, T: 0, goal: null, fade: 1, hy: null, co: 0, ph: 0, tof: 0, ids: []};
    var tp = k.seg("Monomère", [["aa", "Acide aminé"], ["glc", "Glucose"], ["nuc", "Nucléotide"]], "aa", function(){ stop(); st.goal = null; pleine(+nn.value); });
    var nn = k.slider("Nombre de monomères n", 2, 300, 1, 8, "", function(v){ stop(); pleine(v); });
    var cy = k.toggle("Chaîne cyclique (circulaire)", false, function(v){ stop(); if (v){ if (st.n < NR) pleine(NR, false); st.hy = null; st.kg = 1; st.pc.g = 1; st.P.forEach(function(q){ q.g = 1; }); } else { if (st.pc.p >= 0.9) hydro(); st.kg = 0; st.pc.g = CUT; } cy.set(v); });
    k.button("＋ Un monomère (condensation)", function(){ stop(); purge(); if (st.n >= 300) return; if (cy.value){ pleine(st.n + 1, true); return; } st.hy = null; st.n++; st.ids.push(st.ids[st.ids.length - 1] + 1); st.P.push(bond(0, 1)); st.fx = 999; nn.set(st.n); }, true);
    k.button("− Un monomère (hydrolyse)", function(){ stop(); purge(); if (st.n <= (cy.value ? NR : 2)) return; if (cy.value){ pleine(st.n - 1, true); return; } hydro(); st.P[st.n - 2].g = 0; st.fx = 999; });
    k.button("Tout hydrolyser", function(){ stop(); purge(); hydro(); var ann = st.pc.p >= 0.9 ? 2 : 0; if (cy.value){ cy.set(false); st.kg = 0; st.pc.g = CUT; } st.P.forEach(function(q, i){ q.g = CUT; q.d = ann + Math.min(i * 0.25, 2.5); }); });
    k.button("Défi : retrouver n", function(){ stop(); var N = 3 + Math.floor(Math.random() * 40); st.goal = {n: N, t: tp.value}; pleine(2, false); });
    var demo = D.demo(k, prep), ro = k.readouts(["Liaisons formées", "H₂O libérées", "Masse du polymère (g/mol)", "Somme des monomères libres (g/mol)"]), nt = D.note(k);
    function bond(p, g){ return {p: p, g: g, w: p >= 1 ? 1 : 0, d: 0, z: 0}; }
    /* hydrolyse : chaque liaison qui se rompt compte une eau consommée */
    function hydro(){ if (st.hy === null){ st.hy = 1; st.co = 0; } }
    function pleine(n, on){ on = (on === undefined ? cy.value : on) && n >= NR; st.hy = null; st.n = n; st.P = []; st.ids = []; st.ph = st.tof = 0; for (var i = 0; i < n; i++){ st.ids.push(i); if (i < n - 1) st.P.push(bond(1, 1)); } cy.set(on); st.k = st.kg = on ? 1 : 0; st.pc = on ? bond(1, 1) : bond(CUT, CUT); st.fx = 999; st.snap = 1; nn.set(n); }
    /* un geste termine les départs en cours : le monomère qui s'en allait est parti */
    function parti(){ if (st.P.pop().p >= 0.9) st.co++; st.ids.pop(); st.n--; nn.set(st.n); }
    function purge(){ while (st.P.length > 1 && st.P[st.P.length - 1].g === 0) parti(); }
    function stop(){ if (demo.on){ var r = st.pc.p >= 0.9; demo.stop(); st.fade = 1; pleine(8, r); } st.wake = 9; }
    /* première coupure d'un anneau, à la liaison i : la chaîne est renumérotée à partir de là, sans que l'image saute (ph : rotation de l'anneau, tof : torsion) */
    function ouvre(i){ var n = st.n, m = i + 1, g = GEO1[tp.value], T = st.P.concat([st.pc]);
      if (m < n){ T = T.slice(m).concat(T.slice(0, m)); st.pc = T.pop(); st.P = T; st.ids = st.ids.slice(m).concat(st.ids.slice(0, m)); st.ph = tour(st.ph + m * 2 * Math.PI / n); st.tof = tour(st.tof - (Math.abs(g.tw) < 1 ? 0 : m * 2 * Math.PI * Math.round(n * Math.abs(g.tw) / 360) / n)); if (n > NV) st.f0 = st.fx = (((st.f0 - m) % n) + n) % n; }
      cy.set(false); st.kg = 0; st.pc.g = CUT; }
    function tour(a){ return a - 2 * Math.PI * Math.round(a / 2 / Math.PI); }
    /* ---- démo ---- */
    var N0 = 8, T1 = 0.1, D1 = 3.2, TL = 3.03, T2 = 4.7, DT = 0.62, DB = 1.15, TV = T2 + 5 * DT + 0.9 * DB, TM = TV + 2.1, TC = TM + 2.6, TW = TC + 2.35, TH = TW + 2.7, DH = 0.6, TI = TH + 1.75, TE = TI + 6 * DH + 0.55, TF = TE + 2.6;
    function prep(){ tp.set("aa"); cy.set(false); st.goal = null; pleine(N0); st.rx = st.ry = 0; st.drag = null; drive(0); st.snap = 1; }
    function deb(i){ return i ? T2 + (i - 1) * DT : T1; }
    function drive(t){ var i, q, b, d, h;
      for (i = 0; i < N0 - 1; i++){ q = st.P[i]; b = deb(i); d = i ? DB : D1; h = TI + i * DH;
        if (t < h){ q.p = i ? D.u(t, b, b + d) : D.keys(t, [[b, 0], [1.25, 0.35], [2, 0.5], [2.6, 0.72], [b + d, 1]]); q.w = D.u(t, i ? b + 0.72 * d : 2.6, (i ? b + 0.72 * d : 2.6) + 0.85); }
        else { q.w = 1 - D.u(t, h, h + 0.48); q.p = 1 - (1 - CUT) * D.u(t, h + 0.48, h + 0.9); } q.z = D.u(t, h + 0.85, h + 1.5); }
      st.k = t < TH ? D.e(t, TC + 0.2, TC + 1.7) : 1 - D.e(t, TH + 1, TH + 1.8); q = st.pc;
      if (t < TH){ q.p = CUT + (1 - CUT) * D.u(t, TC + 1.5, TC + 2.5); q.w = D.u(t, TC + 2.1, TC + 2.95); } else { q.w = 1 - D.u(t, TH + 0.25, TH + 0.85); q.p = 1 - (1 - CUT) * D.u(t, TH + 0.85, TH + 1.2); }
      st.fade = Math.min(D.u(t, -0.12, 0.25), 1 - D.u(t, TF - 0.3, TF)); cy.set(st.k > 0.5); return t > TF; }
    function vis(){ var v = 1; if (!demo.on || demo.t > TV) return st.n; while (v < st.n && st.P[v - 1].p > 0) v++; return v; }
    /* ---- hors démo : chaque liaison va vers son but ---- */
    function vie(dt){ var i, q, L = st.P.concat([st.pc]), p0; /* l'anneau ne s'ouvre qu'une fois la liaison rompue */ if (!(st.kg < st.k && st.pc.p > CUT)) st.k += D.clamp(st.kg - st.k, -dt / 1.3, dt / 1.3); if (Math.abs(st.kg - st.k) < 1e-3) st.k = st.kg;
      for (i = 0; i < L.length; i++){ q = L[i]; p0 = q.p; if (q === st.pc && q.g === 1 && st.k < 0.98) continue; if (q.d > 0){ q.d -= dt; continue; } if (q.g === CUT && q.p === CUT && q !== st.pc) q.z = Math.min(1, q.z + dt / 0.7); else if (q.z > 0){ q.z = Math.max(0, q.z - dt / 0.6); if (q.g === 1) continue; } if (q.g === 1){ if (q.p < 1) q.p = Math.min(1, q.p + dt / 1.6); if (q.p > 0.72) q.w = Math.min(1, q.w + dt / 0.8); } else if (q.w > 0) q.w = Math.max(0, q.w - dt / 0.7); else if (q.p !== q.g) q.p = q.p > q.g ? Math.max(q.g, q.p - dt / 0.8) : q.g; if (p0 >= 0.9 && q.p < 0.9) st.co++; }
      while (st.P.length > 1 && st.P[st.P.length - 1].g === 0 && st.P[st.P.length - 1].p <= 0) parti();
      if (st.hy !== null && !st.co && !L.some(function(q){ return q.g !== 1 && q.p >= 0.9; })) st.hy = null; }
    function compte(){ var o = {l: 0, w: 0, ch: 1}; st.P.forEach(function(q){ if (q.p >= 0.9) o.l++; else if (q.p > 0 || !demo.on) o.ch++; }); if (st.pc.p >= 0.9){ o.l++; o.ch--; } o.w = o.l; o.c = demo.on ? (demo.t >= TH ? N0 - o.l : null) : st.hy === null ? null : st.co; return o; }
    /* écart entre deux voisins selon l'avancement p : arrivée, attente, départ de l'eau, accrochage */
    function ecart(p){ return p >= 1 ? 0 : p > 0.72 ? GAP * (1 - D.ease((p - 0.72) / 0.28)) : p > 0.35 ? GAP : GAP + (FAR - GAP) * (1 - D.ease(p / 0.35)); }
    D.ptr(c, V, function(ty, p){ var i, h = null, S0 = GE.sc; if (ty !== "move") st.wake = 9;
      (GE.li || []).forEach(function(q){ if (Math.hypot(p.x - q[0], p.y - q[1]) < q[2]) h = q[3]; }); var inS = D.inBox(S0, p), inB = D.inBox(GE.co, p, 2) && st.n > NV;
      if (ty === "move"){ c.cv.style.cursor = h != null ? "pointer" : inS || inB ? "grab" : "default"; return; }
      if (ty === "down"){ st.drag = {x: p.x, y: p.y, h: h, m: 0, s: inS, b: inB}; if (h != null || inS || inB) stop(); }
      if (ty === "drag" && st.drag){ var q = st.drag, dx = p.x - q.x, dy = p.y - q.y; q.m += Math.abs(dx) + Math.abs(dy); if (q.b) st.fx = foc(p); else if (q.s && q.m > 4){ st.ry = D.clamp(st.ry + dx * 0.01, -1.3, 1.3); st.rx += dy * 0.012; } q.x = p.x; q.y = p.y; }
      if (ty === "up" && st.drag){ if (st.drag.m <= 5 && st.drag.h != null){ i = st.drag.h; purge(); var B = i >= st.n - 1 ? st.pc : st.P[i];
        if (st.pc.g === 1 && st.pc.p >= 0.9){ hydro(); ouvre(Math.min(i, st.n - 1)); }
        else if (B !== st.pc){ if (cy.value){ cy.set(false); st.kg = 0; st.pc.g = CUT; } if (B.g === 1){ if (B.p >= 0.9) hydro(); B.g = CUT; } else { st.hy = null; B.g = 1; } } } else if (st.drag.b && st.drag.m <= 5) st.fx = foc(p); st.drag = null; } });
    function foc(p){ var b = 1e9, j = 0; (GE.be || []).forEach(function(q, i){ var d = Math.hypot(p.x - q[0], p.y - q[1]); if (d < b){ b = d; j = i; } }); return j; }
    /* ---- la chaîne en 3D ---- */
    function chaine(ctx, X0, Y0, w, h, dt){
      function BP(j){ j = ((j % n) + n) % n; return j < n - 1 ? st.P[j] : st.pc; }
      var ty = tp.value, g = GEO1[ty], Y = TY[ty], n = st.n, nv = vis(), a = 0, b = nv - 1, win = n > NV, i, j, s = [0], gc = ecart(st.pc.p), A = [], B = [], R = [], LI = [], WA = [];
      var yy = [0], sg = 1; for (i = 1; i < nv; i++){ var zz = D.ease(st.P[i - 1].z); s.push(s[i - 1] + g.d + ecart(st.P[i - 1].p) * (1 - zz) + 0.6 * zz); yy.push(yy[i - 1] + sg * zz * (ty === "nuc" ? 15 : 10.5)); if (zz > 0) sg = -sg; }
      if (win){ var f = st.k > 0.5 ? D.clamp(st.fx, 0, n - 1) : D.clamp(st.fx, 3.5, n - 4.5); st.f0 = st.f0 == null || st.snap ? f : st.f0 + (f - st.f0) * (1 - Math.exp(-dt / 0.15)); a = Math.floor(st.f0 - 5); b = Math.ceil(st.f0 + 5); if (!(st.k > 0)){ a = Math.max(0, a); b = Math.min(n - 1, b); } s = []; yy = []; for (i = a; i <= b; i++){ zz = i > a ? BP(i - 1) : null; s[i] = zz ? s[i - 1] + g.d + ecart(zz.p) : 0; yy[i] = 0; } }
      var L = n * g.d + gc + (win ? 0 : (s[nv - 1] - (nv - 1) * g.d) * D.u(st.k, 0.17, 0.5)), K = Math.max(st.k, win ? 0 : 0.17) * 2 * Math.PI / L, s0 = win ? D.lerp(s[Math.floor(st.f0)], s[Math.min(b, Math.floor(st.f0) + 1)], st.f0 % 1) : (s[0] + s[nv - 1]) / 2, tn = g.tw, tc = -360 * Math.round(n * Math.abs(g.tw) / 360) / n, tw = (Math.abs(g.tw) < 1 ? 0 : D.lerp(tn, tc, st.k)) * Math.PI / 180;
      var sp = ty === "aa" ? {6: 0.64, 7: 0.12, 8: 0.54, 9: 0.14, 10: -0.16}[n] || 0 : 0, rx = st.rx + D.lerp(Y.rx, ty === "aa" && n % 2 === 0 ? 1.28 : Y.rk, win ? 0 : st.k) + 0.1 * Math.sin(st.T * 0.9), ry = st.ry - 0.14 + sp * (win ? 0 : st.k) + 0.07 * Math.sin(st.T * 0.6), roll = Y.roll * (win ? 0 : st.k) + st.tof * st.k, ph = win ? 0 : st.ph * st.k;
      function place(j, v){ var q = D.rx([v[0], v[1], v[2]], j * tw + roll), e = s[j] - s0, t = K * e + ph, C = Math.cos(t), N = Math.sin(t), cx = K > 1e-6 ? N / K : e, cz = K > 1e-6 ? (1 - C) / K : 0; var v3 = D.rx(D.ry([cx + q[0] * C - q[2] * N, q[1], cz + q[0] * N + q[2] * C], ry), rx); v3[1] += yy[j]; return v3; }
      for (j = a; j <= b; j++){ var jm = ((j % n) + n) % n, G = g.var ? g.var[SQ[st.ids[jm] % 8]] : g, base = A.length, pb = BP(j), pa = BP(j - 1), al = jm && pa.p < 0.3 ? pa.p / 0.3 : 1, cr = RC[(st.ids[jm] * 5 + 1) % 6];
        if (win) al *= D.clamp(5 - Math.abs(j - st.f0), 0, 1) * (j < 0 || j > n - 1 ? D.u(st.k, 0.05, 0.6) : 1); G.at.forEach(function(z, i){ A.push({e: z[0], q: place(j, [z[1], z[2], z[3]]), al: al, c: z[0] === "R" ? cr : null}); }); G.b.forEach(function(z){ B.push([base + z[0], base + z[1], z[2], 0]); });
        var liA = base + g.lien[0], liB = base + g.lien[1], x;
        R.push({j: jm, o: liA, i: liB, av: null, ap: null, base: base, al: al}); x = R[R.length - 1];
        if (pb.p < 0.5 || (jm === nv - 1 && jm < n - 1)){ x.av = g.av.map(function(z, i){ A.push({e: z[0], q: place(j, [z[1], z[2], z[3]]), al: al, g: 1}); return A.length - 1; }); B.push([liA, x.av[0], 1, 0]); if (x.av[1]) B.push([x.av[0], x.av[1], 1, 0]); }
        if (pa.p < 0.5){ x.ap = g.ap.map(function(z, i){ A.push({e: z[0], q: place(j, [z[1], z[2], z[3]]), al: al, g: 1}); return A.length - 1; }); B.push([liB, x.ap[0], 1, 0]); if (x.ap[1]) B.push([x.ap[0], x.ap[1], 1, 0]); } }
      /* cadrage : tous les atomes visibles (hors fenêtre : les monomères du milieu) */
      var ZM = 0; A.forEach(function(z){ ZM = Math.max(ZM, Math.abs(z.q[2])); }); var PD = Math.max(60, 4.2 * ZM), my = 30, B0 = X0 + 7, B1 = X0 + w - 7, C0 = Y0 + 31 + (st.k < 0.02 ? 4 : 0), C1 = Y0 + h - 9 - (win ? 20 : 0) - (st.k < 0.02 ? 6 : 0), gr = 1, se = 27, x0, x1, y0, y1, it, f = st.snap || !st.sc ? 1 : 1 - Math.exp(-dt / 0.17);
      function bornes(){ x0 = y0 = 1e9; x1 = y1 = -1e9; [1, 0].forEach(function(net){ var a0 = x0, a1 = x1, b0 = y0, b1 = y1; A.forEach(function(z){ if ((z.al > 0.99) !== !!net) return; var pf = PD / (PD - z.q[2]), R = (z.e === "R" ? 0.92 : D.RA[z.e]) * gr * pf, X = z.q[0] * pf, Y = z.q[1] * pf, u = net || a1 < a0 ? 1 : D.clamp(z.al / 0.55, 0, 1); x0 = Math.min(x0, u < 1 ? D.lerp(a0, X - R, u) : X - R); x1 = Math.max(x1, u < 1 ? D.lerp(a1, X + R, u) : X + R); y0 = Math.min(y0, u < 1 ? D.lerp(b0, Y - R, u) : Y - R); y1 = Math.max(y1, u < 1 ? D.lerp(b1, Y + R, u) : Y + R); }); }); }
      for (it = 0; it < 3; it++){ bornes(); se = Math.min((B1 - B0) / (x1 - x0), (C1 - C0) / (y1 - y0), 27); gr = D.clamp(17 / se, 1, 1.4); } bornes();
      if (demo.on && nv === 1) x1 += 9;
      /* assemblage : la caméra recule avant l'arrivée du troisième monomère, puis ne rezoome plus */
      if (demo.on && demo.t < TV){ if (demo.t < 3.7) st.s2 = st.sc || se; else se = Math.min(se, D.lerp(st.s2, Math.min(st.s2, (B1 - B0) / 26), D.e(demo.t, 3.7, 5.2))); if (demo.t > T2) se = Math.min(se, st.sc); }
      var ox = X0 + w / 2, oy = (C0 + C1) / 2; st.sc += (se - st.sc) * f; st.cx += ((x0 + x1) / 2 - st.cx) * f; st.cy += ((y0 + y1) / 2 - st.cy) * f; st.snap = 0;
      { st.sc = Math.min(st.sc, (B1 - B0) / (x1 - x0), (C1 - C0) / (y1 - y0)); var hx = (B1 - B0) / 2 / st.sc, hy = (C1 - C0) / 2 / st.sc; st.cx = D.clamp(st.cx, x1 - hx, x0 + hx); st.cy = D.clamp(st.cy, y1 - hy, y0 + hy); }
      var sc = st.sc; function scr(q){ var pf = PD / (PD - q[2]); return [ox + (q[0] * pf - st.cx) * sc, oy - (q[1] * pf - st.cy) * sc, pf]; }
      A.forEach(function(z){ z.s = scr(z.q); });
      var T = [];   /* tout trier par profondeur */
      B.forEach(function(z){ var p = A[z[0]], q = A[z[1]]; if (q.e === "R"){ var u = 1 - 0.8 * 0.92 * gr / 2; q = {e: "R", c: q.c, al: q.al, q: q.q, s: [D.lerp(p.s[0], q.s[0], u), D.lerp(p.s[1], q.s[1], u), q.s[2]]}; } T.push([(p.q[2] + q.q[2]) / 2 - 0.05, 1, p, q, z[2]]); });
      function lien(o, i, p, id){ var P1 = A[o], P2 = A[i], l = Math.hypot(P1.q[0] - P2.q[0], P1.q[1] - P2.q[1], P1.q[2] - P2.q[2]) / l0, u = D.u(p, 0.82, 1) * (1 - D.u(l, 1.35, 1.5)) * Math.min(P1.al, P2.al); if (u > 0) T.push([(P1.q[2] + P2.q[2]) / 2 + 0.05, 2, P1, P2, u]); LI.push([(P1.s[0] + P2.s[0]) / 2, (P1.s[1] + P2.s[1]) / 2, Math.max(9, sc * 0.9), id, l, u]); }
      /* longueur normale de la liaison : deux voisins sur une chaîne droite */ var l0; { var G0 = (g.var ? g.var[SQ[0]] : g).at, z1 = G0[g.lien[0]], z2 = G0[g.lien[1]], q2 = D.rx([z2[1], z2[2], z2[3]], (Math.abs(g.tw) < 1 ? 0 : g.tw) * Math.PI / 180); l0 = Math.hypot(z1[1] - q2[0] - g.d, z1[2] - q2[1], z1[3] - q2[2]); }
      for (i = 0; i < R.length - 1; i++) lien(R[i].o, R[i + 1].i, BP(R[i].j).p, R[i].j);
      if (!win && st.k > 0.6 && R.length === n) lien(R[n - 1].o, R[0].i, st.pc.p, n - 1);
      /* molécules d'eau : OH d'un côté + H de l'autre, puis chute vers le compte */
      function eau(q, r1, r2, id){ if (q.p < 0.5 || q.p <= CUT) return; if (q.w >= 1) return; var u = D.ease((q.p - 0.5) / 0.22), m1 = A[r1.o].s, m2 = A[r2.i].s, up = [(m1[0] + m2[0]) / 2, (m1[1] + m2[1]) / 2 + sc * 2.6 + 8]; WA.push({id: id, u: u, w: D.ease(q.w), m: up, at: [m1, m2]}); }
      for (i = 0; i < R.length - 1; i++) eau(BP(R[i].j), R[i], R[i + 1], R[i].j); if (!win && st.k > 0.6 && R.length === n) eau(st.pc, R[n - 1], R[0], n - 1);
      /* halo orange : les deux groupes qui vont partir */
      R.forEach(function(r, m){ var nx = R[m + 1] || (st.k > 0.9 && !win && m === n - 1 ? R[0] : null); if (!nx || !r.av || !nx.ap) return; var p = BP(r.j).p, gl = Math.min(D.u(p, 0.2, 0.34), 1) * (p < 0.5 && (demo.on ? demo.t < TH : BP(r.j).g === 1) ? 1 : 0); if (gl > 0) r.av.concat(nx.ap).forEach(function(q){ var z = A[q]; T.push([z.q[2] - 0.6, 3, z, gl]); }); r.gl = gl; });
      A.forEach(function(z){ T.push([z.q[2], 0, z]); }); if (g.cyc) R.forEach(function(r){ T.push([-90, 4, g.cyc.map(function(q){ return A[r.base + q].s; }), "#b9c4d6", 0.35 * r.al]); });
      if (g.var) R.forEach(function(r){ var kd = SQ[st.ids[r.j] % 8]; g.var[kd].cyc.forEach(function(cy2){ var P = cy2.map(function(q){ return A[r.base + q]; }), z = 0; P.forEach(function(q){ z += q.q[2]; }); T.push([z / P.length - 0.1, 4, P.map(function(q){ return q.s; }), BC[kd], 0.55 * r.al]); }); });
      T.sort(function(p, q){ return p[0] - q[0]; }); GE.li = LI; GE.at = A;
      D.clip(ctx, X0 + 1, Y0 + 1, w - 2, h - 2, 12, function(){ D.raw(ctx, function(){
        T.forEach(function(z){ var p = z[2], q = z[3], r;
          if (z[1] === 1){ var bw = Math.max(1.6, sc * 0.17 * gr), c1 = p.c || D.EL[p.e], c2 = q.c || D.EL[q.e]; ctx.save(); ctx.globalAlpha *= Math.min(p.al, q.al); if (z[4] === 2){ var dx = q.s[0] - p.s[0], dy = q.s[1] - p.s[1], l = Math.hypot(dx, dy) || 1, ex = -dy / l * bw * 0.75, ey = dx / l * bw * 0.75; D.bond(ctx, [p.s[0] + ex, p.s[1] + ey], [q.s[0] + ex, q.s[1] + ey], bw * 0.72, c1, c2); D.bond(ctx, [p.s[0] - ex, p.s[1] - ey], [q.s[0] - ex, q.s[1] - ey], bw * 0.72, c1, c2); } else D.bond(ctx, p.s, q.s, bw, c1, c2); ctx.restore(); }
          else if (z[1] === 2){ ctx.save(); ctx.globalAlpha *= z[4]; D.bond(ctx, p.s, q.s, Math.max(3.4, sc * 0.3) * (1 + D.u(sc, 21, 16)), "#1f9d6b", "#1f9d6b"); ctx.restore(); }
          else if (z[1] === 3){ ctx.save(); ctx.globalAlpha *= q * 0.95; D.disc(ctx, p.s[0], p.s[1], D.RA[p.e] * sc * gr * p.s[2] + Math.max(3.4, sc * 0.17), "#f0a432"); ctx.restore(); }
          else if (z[1] === 4){ ctx.save(); ctx.globalAlpha *= z[4]; ctx.fillStyle = z[3]; ctx.beginPath(); p.forEach(function(m, i){ if (i) ctx.lineTo(m[0], m[1]); else ctx.moveTo(m[0], m[1]); }); ctx.closePath(); ctx.fill(); ctx.restore(); }
          else { r = (p.e === "R" ? 0.92 : D.RA[p.e]) * sc * gr * p.s[2]; D.ball(ctx, p.s[0], p.s[1], r, p.c || D.EL[p.e], p.al); if (r > 7.4 || (p.e === "R" && r > 7)){ var ts = Math.min(r * 1.12, 15); if (ts >= 11) { ctx.save(); ctx.globalAlpha *= p.al; D.T(ctx, p.e, p.s[0], p.s[1] + 0.5, {s: ts, w: 800, c: p.e === "H" ? "#33415a" : "#ffffff"}); ctx.restore(); } } } }); }); });
      return {W: WA, R: R, A: A, sc: sc, nv: nv, win: win, a: a, b: b}; }
    /* molécule d'eau à l'écran : O rouge, deux H à 104,5° ; e = px par Å */
    function h2o(ctx, x, y, e, al, an){ an = an || 0; [[-0.912], [0.912]].forEach(function(q, i){ var a = Math.PI / 2 + q[0] + an; D.bond(ctx, [x, y], [x + Math.cos(a) * e * 0.96, y + Math.sin(a) * e * 0.96], Math.max(1.4, e * 0.2), D.EL.O, D.EL.H); D.ball(ctx, x + Math.cos(a) * e * 0.96, y + Math.sin(a) * e * 0.96, e * 0.34, D.EL.H, al); }); D.ball(ctx, x, y, e * 0.5, D.EL.O, al); }
    var LB1 = ro.el.querySelectorAll("small")[1]; function lab1(t){ if (LB1.textContent !== t) LB1.textContent = t; }
    function mas(v){ return D.fx(v, TY[tp.value].ex); }
    function num(j){ var n = st.n; return st.pc.p >= 0.9 ? ((j % n) + n) % n + 1 : D.clamp(j, 0, n - 1) + 1; }
    function render(dt){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, ty = tp.value, Y = TY[ty], n = st.n, t = demo.on ? demo.t : -1, o = compte(), eq = Y.ex ? "= " : "≈ ", cyc = st.pc.p >= 0.9, i, big, sm, chip = null, dk = D.dk(ctx);
      /* ---- bandeau ---- */
      var nl = N0 + " acides aminés";
      if (demo.on){ var H = D.at(t, [[0, "Relier 8 acides aminés", ["combien de molécules d'eau libérées ?"]], [1.55, "Un OH et un H s'en vont", ["un de chaque acide aminé"]], [TL, "Une H_{2}O est libérée", ["c'est la condensation : une liaison peptidique se forme", "condensation : une liaison se forme"]], [T2 + 0.35, "Une H_{2}O par liaison", ["chaque acide aminé ajouté en libère une"]], [TV, "7 liaisons, 7 H_{2}O", ["8 acides aminés en chaîne linéaire : n − 1"], "G"], [TM, "Chaîne : M ≈ 898 g/mol", ["8 × 128 − 7 × 18,02 : on retire l'eau partie", "8 × 128 − 7 × 18,02"], "B"], [TC, "Et si la chaîne se ferme ?", ["les deux bouts se relient à leur tour"]], [TW, "8 liaisons, 8 H_{2}O", ["chaîne cyclique : n monomères, n liaisons"], "G"], [TH, "Hydrolyse : l'eau revient", ["une H_{2}O consommée par liaison coupée"]], [TE, "8 H_{2}O consommées", ["hydrolyse complète : 8 acides aminés libres", "8 acides aminés libres"], "B"]]);
        big = [[H[1], H[3] === "G" ? D.GREEN : H[3] === "B" ? D.BLUE : D.INK]]; sm = H[2]; }
      else if (st.goal && st.goal.t === ty){ var ok = n === st.goal.n && o.l === n - 1, cib = st.goal.n * Y.m - (st.goal.n - 1) * 18.02; big = ok ? [["Réussi : n = " + n, D.GREEN]] : [["M " + eq + mas(cib) + " g/mol", D.OTX]]; sm = ok ? [(n - 1) + " liaisons, " + (n - 1) + " H_{2}O : la masse est la bonne", "la masse est la bonne"] : ["règle n : quelle chaîne linéaire a cette masse ?", "quel n donne cette masse ?"]; chip = {t: "défi", c: ok ? D.GREEN : D.OTX}; }
      else if (o.c !== null){ big = [[o.c + " H_{2}O consommée" + (o.c > 1 ? "s" : ""), D.BLUE]]; sm = o.l === 0 ? ["hydrolyse complète : " + n + " " + Y.pl + " libres", n + " " + Y.pl + " libres"] : [n + " monomères − " + o.ch + " morceau" + (o.ch > 1 ? "x" : "") + " = " + o.l + (o.l > 1 ? " liaisons" : " liaison") + " qui reste" + (o.l > 1 ? "nt" : ""), n + " − " + o.ch + " morceau" + (o.ch > 1 ? "x" : "") + " = " + o.l + (o.l > 1 ? " liaisons" : " liaison")]; if (cyc) sm = ["chaîne cyclique de " + n + " " + Y.pl + " : n liaisons", "chaîne cyclique : n liaisons"]; else if (o.l !== n - o.ch) sm = ["il reste " + o.l + (o.l > 1 ? " liaisons" : " liaison")]; }
      else { big = [[o.l + (o.l > 1 ? " liaisons, " : " liaison, ") + o.w + " H_{2}O", o.l ? D.GREEN : D.INK]]; sm = cyc ? ["chaîne cyclique de " + n + " " + Y.pl + " : n liaisons", "chaîne cyclique : n liaisons"] : o.l === n - 1 ? ["chaîne linéaire de " + n + " " + Y.pl + " : n − 1 liaisons", "chaîne linéaire : n − 1 liaisons"] : o.l === 0 ? [n + " " + Y.pl + " libres"] : [n + " monomères − " + o.ch + " morceaux = " + o.l + (o.l > 1 ? " liaisons" : " liaison"), n + " − " + o.ch + " = " + o.l]; if (o.ch > 1 && o.l && o.l !== n - o.ch) sm = [n + " " + Y.pl]; }
      D.head(ctx, W, big, sm, chip);
      /* ---- cartes ---- */
      var X0 = 10, w = W - 20, Y1 = 90, H1 = 272, Y2 = 370, H2 = 134, Y3 = 512, H3 = 98; D.card(ctx, X0, Y1, w, H1); D.card(ctx, X0, Y2, w, H2); D.card(ctx, X0, Y3, w, H3); GE.sc = [X0, Y1, X0 + w, Y1 + H1]; GE.co = [X0, Y2, X0 + w, Y2 + H2];
      ctx.save(); ctx.globalAlpha = st.fade; var Q = chaine(ctx, X0, Y1, w, H1, dt), L1 = GE.li.slice(); ctx.restore();
      /* ---- compte : monomères numérotés, une H₂O sous chaque liaison ---- */
      var vu = Q.nv, SL = [], BE = [], es = Math.min(13, (w - 32) / n * 0.25), yb = Y2 + 60, ys = Y2 + 108, cw = (w - 32) / n, r;
      function vol(){ ctx.save(); ctx.globalAlpha = st.fade; D.raw(ctx, function(){ Q.W.forEach(function(q){ var S1 = SL[q.id], x = D.lerp(q.m[0], S1[0], D.ease(Math.min(1, q.w * 1.8))), y = D.lerp(q.m[1], S1[1] - 3, q.w * q.w), e = D.lerp(Q.sc, n <= 12 ? es : 7, q.w); if (q.u < 1){ x = D.lerp((q.at[0][0] + q.at[1][0]) / 2, q.m[0], q.u); y = D.lerp((q.at[0][1] + q.at[1][1]) / 2, q.m[1], q.u); } h2o(ctx, x, y, e, 1); }); }); ctx.restore(); }
      if (n <= 12){ r = Math.min(16, cw * 0.33); for (i = 0; i < n; i++) BE.push([26 + cw * (i + 0.5), yb]); for (i = 0; i < n; i++) SL.push([26 + cw * (i + 1) - (i === n - 1 ? cw * 0.22 : 0), ys]); vol();
        D.raw(ctx, function(){ for (i = 0; i < n - 1; i++){ var p = st.P[i].p; if (i + 1 < vu && p >= 0.9) D.line(ctx, [[BE[i][0] + r, yb], [BE[i + 1][0] - r, yb]], "#1f9d6b", 5); else if (i + 1 < vu) D.line(ctx, [[BE[i][0] + r + 3, yb], [BE[i + 1][0] - r - 3, yb]], dk ? "#4a5a75" : "#c9d1dc", 1.6, [3, 3]); }
          if (cyc) D.line(ctx, [[BE[n - 1][0] + r, yb], [BE[n - 1][0] + r + 5, yb], [BE[n - 1][0] + r + 5, yb - r - 4], [BE[0][0] - r - 5, yb - r - 4], [BE[0][0] - r - 5, yb], [BE[0][0] - r, yb]], "#1f9d6b", 3.4); });
        for (i = 0; i < Math.min(n, vu); i++){ D.raw(ctx, function(){ D.ball(ctx, BE[i][0], BE[i][1], r, D.nt(ctx, ty === "aa" ? "#2c62a8" : ty === "glc" ? "#b0762a" : "#3c8f62")); }); if (r > 8) D.raw(ctx, function(){ D.T(ctx, "" + (i + 1), BE[i][0], BE[i][1] + 0.5, {s: r > 13 ? 15 : 12.5, w: 800, c: dk ? "#0d1421" : "#ffffff"}); }); }
        for (i = 0; i < n - 1; i++) if (st.P[i].p > 0.3) GE.li.push([(BE[i][0] + BE[i + 1][0]) / 2, yb, cw * 0.3, i]); if (cyc) GE.li.push([BE[n - 1][0] + r + 5, yb - r, 11, n - 1]); }
      else { var LP = serp(26, Y2 + 40, w - 32, 80, cyc && st.k > 0.5), sp = LP.L / (cyc ? n : n - 1); r = Math.min(8.5, sp * 0.4); for (i = 0; i < n; i++) BE.push(LP.at(i * sp)); for (i = 0; i < n; i++) SL.push([W - 60, Y2 + 17]); vol();
        D.raw(ctx, function(){ for (i = 0; i < n - 1; i++) if (st.P[i].p >= 0.9) D.line(ctx, [BE[i], BE[i + 1]], "#1f9d6b", Math.max(1.4, r * 0.7)); if (cyc) D.line(ctx, [BE[n - 1], BE[0]], "#1f9d6b", Math.max(1.4, r * 0.7)); var c0 = D.nt(ctx, ty === "aa" ? "#2c62a8" : ty === "glc" ? "#b0762a" : "#3c8f62"); for (i = 0; i < n; i++) D.ball(ctx, BE[i][0], BE[i][1], r, Math.abs((((i - st.f0) % n) + 1.5 * n) % n - n / 2) <= 4.3 ? "#f0a432" : c0); }); }
      GE.be = BE;
      /* eaux arrivées, puis eaux en route (elles passent d'une carte à l'autre) */
      if (n <= 12) D.raw(ctx, function(){ for (i = 0; i < n; i++){ var q = i < n - 1 ? st.P[i] : st.pc; if (q.w >= 1 && q.p > 0.5) h2o(ctx, SL[i][0], SL[i][1] - 3, es, 1); } });
      var ha = D.halo(ctx), ps = mob ? 13.5 : 15.5, t1 = o.c !== null && D.tw(ctx, n + " " + Y.pl, ps, 800) + D.tw(ctx, "10 liaisons" + "10 H_{2}O consommées", ps, 800) + 72 > W ? "n = " + vu : vu + " " + (vu > 1 ? Y.pl : Y.un), t2 = o.l + (o.l > 1 ? " liaisons" : " liaison"), w1 = D.tw(ctx, t1, ps, 800), w2 = D.tw(ctx, t2, ps, 800), hc = o.c !== null, nw = hc ? o.c : o.w, t3 = D.pick(ctx, [nw + " H_{2}O " + (hc ? "consommée" : "libérée") + (nw > 1 ? "s" : ""), nw + " H_{2}O"], ps, 800, W - 48 - w1 - w2 - 24), w3 = D.tw(ctx, t3, ps, 800);
      D.T(ctx, t1, 24, Y2 + 17, {s: ps, w: 800, a: "left", halo: ha}); D.T(ctx, t2, D.clamp(W / 2 + 10, 24 + w1 + 12 + w2 / 2, W - 24 - w3 - 12 - w2 / 2), Y2 + 17, {s: ps, w: 800, c: D.GREEN, halo: ha}); D.T(ctx, t3, W - 24, Y2 + 17, {s: ps, w: 800, c: hc ? D.BLUE : D.RED, a: "right", halo: ha});
      /* ---- masse ---- */
      var muet = demo.on && t < TM, nm = vu, tot = nm * Y.m, eauM = o.l * 18.02, pol = tot - eauM, bx = 24, bt = W - 48, bw = bt * nm / n, by = Y3 + 34, bh = 24, fr = eauM / tot, xw = bx + bw * (1 - fr);
      D.fit(ctx, [nm + " × " + D.fx(Y.m, Y.ex) + " = " + mas(tot) + " g/mol de monomères", nm + " × " + D.fx(Y.m, Y.ex) + " = " + mas(tot) + " g/mol"], bx, Y3 + 18, bt, {s: mob ? 13.5 : 14.5, w: 700, a: "left", c: D.MUT});
      D.raw(ctx, function(){ var cb = D.nt(ctx, D.BLUE), co = D.nt(ctx, D.RED); if (nm < n){ D.rr(ctx, bx, by, bt, bh, 6); ctx.fillStyle = dk ? "rgba(130,160,210,.12)" : "#eef1f5"; ctx.fill(); } D.rr(ctx, bx, by, bw, bh, 6); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, D.shade(cb, 0.2)], [1, D.shade(cb, -0.1)]]); ctx.fill(); if (fr > 0){ ctx.save(); D.rr(ctx, bx, by, bw, bh, 6); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, D.shade(co, 0.28)], [1, D.shade(co, -0.05)]]); ctx.fillRect(xw, by, bx + bw - xw, bh); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(xw - 1, by, 2, bh); ctx.restore(); } });
      var ec = o.l ? ["eau : " + o.l + " × 18,02 " + (o.l * 18.02 === +(o.l * 18.02).toFixed(Y.ex) || Y.ex ? "= " : "≈ ") + mas(eauM), "eau : " + mas(eauM)] : [""], lc = (o.l === 0 ? "monomères libres" : o.ch <= 1 ? "chaîne : " + (Y.ex ? "" : "≈ ") + mas(pol) + " g/mol" : "morceaux : " + (Y.ex ? "" : "≈ ") + mas(pol) + " g/mol"), ls = mob ? 13.5 : 14.5; if (muet && o.l) lc = "chaîne : ? g/mol"; var lw = D.T(ctx, lc, bx, by + bh + 17, {s: ls, w: 800, a: "left", c: D.BLUE});
      if (o.l) D.fit(ctx, ec, bx + bt, by + bh + 17, bt - lw - 14, {s: ls, w: 800, a: "right", c: D.RED});
      /* ---- étiquettes de la scène ---- */
      ctx.save(); ctx.globalAlpha = st.fade; var r0 = Q.R[0], rl = Q.R[Q.R.length - 1], ls2 = mob ? 13.5 : 15, one = Q.R.filter(function(r){ return r.gl > 0.5; })[0];
      if (one && Q.sc > 15){ var A1 = Q.A[one.av[0]].s, nx = Q.R[Q.R.indexOf(one) + 1] || r0, A2 = Q.A[nx.ap[0]].s, H1a = ty === "aa" ? "OH" : "H", H2a = ty === "aa" ? "H" : "OH"; var PG = D.poser(ctx, [X0 + 6, Y1 + 32, X0 + w - 6, Y1 + H1 - 8]); Q.A.forEach(function(z){ PG.dot(z.s[0], z.s[1], (z.e === "R" ? 0.92 : D.RA[z.e]) * Q.sc + 1); }); [[H1a, A1, ty === "aa" ? 1 : -1, "g1"], [H2a, A2, -1, "g2"]].forEach(function(z){ var d = Q.sc * 1.65, C = [[0, z[2] * d], [0, -z[2] * d], [d * 1.1, 0], [-d * 1.1, 0], [d, z[2] * d], [-d, z[2] * d], [d, -z[2] * d], [-d, -z[2] * d], [0, 1.4 * z[2] * d], [0, -1.4 * z[2] * d]].map(function(q){ return [z[1][0] + q[0], z[1][1] + q[1], "center"]; }); PG.put(z[0], C, {s: 16, c: D.OTX, halo: ha, mem: st, key: z[3]}); }); }
      var bas = Y1 + 17, ferme = st.k > 0.02;
      var lg = o.l && Q.nv > 1 ? Y.li : null, tf = Q.win ? "monomères " + num(Math.round(st.f0) - 4) + " à " + num(Math.round(st.f0) + 4) + " sur " + n : null, PR = [];
      if (lg){ var wl = D.tw(ctx, lg, mob ? 13 : 14, 800) / 2 + 14; PR.push([W / 2 - wl, Y1, W / 2 + wl, Y1 + 33]); } if (tf){ var wf = D.tw(ctx, tf, 13.5, 700) / 2 + 6; PR.push([W / 2 - wf, Y1 + H1 - 28, W / 2 + wf, Y1 + H1]); }
      /* nom d'un bout : la place libre la plus proche de lui, jamais sur la pastille, le texte du bas ou l'autre nom */
      function bout(cle, t, s0, u){ var tw = D.tw(ctx, t, ls2, 800), best = 1e9, bp = null, M = st[cle]; [u, 0, 35, -35, 70, -70].forEach(function(du, m){ var x = D.clamp(s0[0] + du, 24 + tw / 2, W - 24 - tw / 2); [1, -1].forEach(function(g){ for (var d = 20; d < 102; d += 9){ var y = s0[1] + g * d, co = d * 0.12 + Math.abs(du - u) * 0.12 + (M && M[0] === g && M[1] === m ? 0 : 6);
          if (y < Y1 + 14 || y > Y1 + H1 - 14 || PR.some(function(b){ return x + tw / 2 > b[0] && x - tw / 2 < b[2] && y + 9 > b[1] && y - 9 < b[3]; })) continue;
          Q.A.forEach(function(z){ var ex = Math.max(0, Math.abs(z.s[0] - x) - tw / 2), ey = Math.max(0, Math.abs(z.s[1] - y) - 9), rr = (z.e === "R" ? 1.35 : 0.6) * Q.sc + 1; if (ex * ex + ey * ey < rr * rr) co += 60; }); if (co < best){ best = co; bp = [x, y, g, m]; } } }); });
        if (!bp) return; st[cle] = [bp[2], bp[3]]; var V0 = st[cle + "y"], f = V0 && !(demo.on && demo.t < 0.1) ? 1 - Math.exp(-dt / 0.12) : 1, V1 = V0 ? [D.lerp(V0[0], bp[0] - s0[0], f), D.lerp(V0[1], bp[1] - s0[1], f)] : [bp[0] - s0[0], bp[1] - s0[1]]; st[cle + "y"] = V1; var xx = D.clamp(s0[0] + V1[0], 24 + tw / 2, W - 24 - tw / 2), y2 = D.clamp(s0[1] + V1[1], Y1 + 14, Y1 + H1 - 14); D.T(ctx, t, xx, y2, {s: ls2, w: 800, c: D.MUT, halo: ha}); PR.push([bp[0] - tw / 2 - 6, bp[1] - 9, bp[0] + tw / 2 + 6, bp[1] + 9]); }
      if (!ferme && Q.nv === n && o.ch === 1 && Q.sc < 21){ if (!Q.win || Q.a === 0) bout("ba", Y.a, Q.A[r0.ap ? r0.ap[0] : r0.i].s, ty === "glc" ? 30 : 0); if (!Q.win || Q.b === n - 1) bout("bb", Y.b, Q.A[rl.av ? rl.av[0] : rl.o].s, ty === "glc" ? -30 : 0); }
      if (lg) D.tag(ctx, lg, W / 2, bas, {s: mob ? 13 : 14, c: D.GREEN});
      if (tf) D.T(ctx, tf, W / 2, Y1 + H1 - 16, {s: 13.5, w: 700, c: D.MUT, halo: ha});
      ctx.restore(); V.end();
      /* ---- lectures ---- */
      ro.set(0, "" + o.l); ro.set(1, "" + nw); lab1(hc ? "H₂O consommées" : "H₂O libérées"); ro.set(2, muet ? "?" : o.l === 0 ? "—" : (Y.ex ? "" : "≈ ") + mas(pol)); ro.set(3, mas(tot));
      nt("Bilan d'une liaison : un OH et un H partent ensemble, en une H<sub>2</sub>O. " + Y.note + " Les H qui ne réagissent pas ne sont pas tous dessinés. Dans la cellule, les monomères arrivent activés (ARNt chargé, UDP-glucose, nucléoside triphosphate) : le bilan reste une liaison formée et une H<sub>2</sub>O en moins par monomère ajouté." + (cy.value ? " Chaîne fermée : à partir de " + NR + " monomères ici." : ""), ""); }
    /* longue chaîne : ligne en serpentin (ouverte) ou boucle fermée, paramétrée par la longueur parcourue */
    var SC = {}; function serp(x, y, w, h, cl){ var ke = [x, y, w, h, cl].map(Math.round).join(), P = [], i, a, r, m = 40; if (SC[ke]) return SC[ke];
      function arc(cx, cy, r, a0, a1){ for (var j = 1; j <= m; j++){ var a = a0 + (a1 - a0) * j / m; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } }
      if (!cl){ r = h / 6; P.push([x + r, y + r - r * 0.0]); P.push([x + w - 2 * r, y + r]); arc(x + w - 2 * r, y + 2 * r + r * 0, r, -Math.PI / 2, Math.PI / 2); P.push([x + 2 * r, y + 3 * r]); arc(x + 2 * r, y + 4 * r, r, -Math.PI / 2, -3 * Math.PI / 2); P.push([x + w - r, y + 5 * r]); }
      else { r = h / 2; var q = r * 0.34; P.push([x + r, y]); P.push([x + w - r, y]); arc(x + w - r, y + r, r, -Math.PI / 2, Math.PI / 2); P.push([x + w * 0.5 + q * 2, y + h]); arc(x + w * 0.5 + q * 2, y + h - q, q, Math.PI / 2, 3 * Math.PI / 2); P.push([x + w - r, y + h - 2 * q]); arc(x + w - r, y + r, r - 2 * q, Math.PI / 2, -Math.PI / 2); P.push([x + r, y + 2 * q]); arc(x + r, y + r, r - 2 * q, -Math.PI / 2, -3 * Math.PI / 2); P.push([x + w * 0.5 - q * 2, y + h - 2 * q]); arc(x + w * 0.5 - q * 2, y + h - q, q, -Math.PI / 2, Math.PI / 2); P.push([x + r, y + h]); arc(x + r, y + r, r, Math.PI / 2, 3 * Math.PI / 2); }
      var S = [0]; for (i = 1; i < P.length; i++) S.push(S[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
      return (SC[ke] = {L: S[S.length - 1], at: function(d){ var lo = 0, hi = S.length - 1; while (hi - lo > 1){ var md = (lo + hi) >> 1; if (S[md] <= d) lo = md; else hi = md; } var u = S[hi] > S[lo] ? D.clamp((d - S[lo]) / (S[hi] - S[lo]), 0, 1) : 0; return [D.lerp(P[lo][0], P[hi][0], u), D.lerp(P[lo][1], P[hi][1], u)]; }}); }
    prep(); k.draw(function(){ render(0); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (drive(demo.t)){ demo.t = 0; prep(); } } else vie(dt); render(dt); }).play();
  }
});
})();
