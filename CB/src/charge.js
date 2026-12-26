/* ---------- 5. Charges formelles : on partage les électrons, on compte (refonte lot CB, 26/12/2026 : schéma 2D animé) ---------- */
SFA.sim({
  id:"uc-c03-charge-formelle", ch:"c03", tag:"Lewis",
  titre:"Charges formelles : octet respecté ou liaisons doubles ?",
  resume:"On partage chaque liaison en deux, on compte les électrons de chaque atome, et la charge formelle apparaît. SO₄²⁻, PO₄³⁻, ClO₄⁻, CO₂, NCO⁻, N₂O : compare toutes les structures de Lewis possibles et repère la meilleure.",
  but:"Regarde le compte se faire : chaque liaison donne un électron à chacun de ses deux atomes, les doublets non liants restent à leur atome. Charge formelle = électrons de valence − électrons non liants − nombre de liaisons. Clique sur un atome pour refaire son compte, sur une liaison pour la changer, ou sur une petite structure en bas pour comparer.",
  aRetenir:"Charge formelle FC = électrons de valence − électrons non liants − nombre de liaisons (la moitié des électrons liants). La somme des FC vaut la charge de l'espèce. On retient la structure où les charges formelles sont les plus petites, puis, à égalité, celle où les charges − sont sur l'atome le plus électronégatif : SO₄²⁻ avec 2 liaisons doubles, PO₄³⁻ avec 1, ClO₄⁻ avec 3 ; O=C=O pour CO₂ ; N≡C–O⁻ pour l'ion cyanate ; N≡N–O pour N₂O.",
  piege:"La charge formelle n'est pas la charge réelle : c'est un compte qui partage chaque liaison moitié-moitié. Pour SO₄²⁻, la structure sans liaison double respecte l'octet ; les structures « à octet étendu » qui annulent la charge du soufre sont une convention d'enseignement discutée (les orbitales d ne participent guère). Les quatre liaisons S–O mesurées ont la même longueur : l'ion est décrit par plusieurs structures limites équivalentes. Le dessin est à plat : SO₄²⁻ est en réalité tétraédrique.",
  build:function(k, S){
    var c = k.canvas(600, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 590 : 600; });
    var VAL = {S:6, P:5, Cl:7, O:6, N:5, C:4}, CHI = {O:3.44, Cl:3.16, N:3.04, S:2.58, C:2.55, P:2.19};
    var SP = {
      so4:{n:"Sulfate SO₄²⁻", f:"SO₄²⁻", q:-2, X:"S", oxo:1}, po4:{n:"Phosphate PO₄³⁻", f:"PO₄³⁻", q:-3, X:"P", oxo:1}, clo4:{n:"Perchlorate ClO₄⁻", f:"ClO₄⁻", q:-1, X:"Cl", oxo:1},
      co2:{n:"Dioxyde de carbone CO₂", f:"CO₂", q:0, at:["O", "C", "O"], S:[[2, 2], [3, 1]], fn:["O=C=O", "O≡C–O"]},
      nco:{n:"Cyanate NCO⁻", f:"NCO⁻", q:-1, at:["N", "C", "O"], S:[[2, 2], [3, 1], [1, 3]], fn:["N=C=O", "N≡C–O", "N–C≡O"]},
      n2o:{n:"Protoxyde d'azote N₂O", f:"N₂O", q:0, at:["N", "N", "O"], S:[[2, 2], [3, 1], [1, 3]], fn:["N=N=O", "N≡N–O", "N–N≡O"]}
    };
    /* atomes, doublets et liaisons d'une structure ; O doublés dans l'ordre : haut, bas, droite, gauche */
    function make(key, i, mask){
      var s = SP[key], at = [], lp = [], bo = [], j;
      if (s.oxo){
        var th = [90, 270, 0, 180]; at.push({s:s.X, x:0, y:0, th:null});
        for (j = 0; j < 4; j++){ var d = mask ? mask[j] : j < i; at.push({s:"O", x:Math.cos(th[j] * Math.PI / 180), y:Math.sin(th[j] * Math.PI / 180), th:th[j], o:d ? 2 : 1}); bo.push([0, j + 1, d ? 2 : 1]); }
      } else {
        var o = s.S[i]; at = [{s:s.at[0], x:-1, y:0, th:180, o:o[0]}, {s:s.at[1], x:0, y:0, th:null}, {s:s.at[2], x:1, y:0, th:0, o:o[1]}]; bo = [[1, 0, o[0]], [1, 2, o[1]]];
      }
      at.forEach(function(a, q){ if (a.th === null) return; (a.o === 1 ? [0, 90, -90] : a.o === 2 ? [60, -60] : [0]).forEach(function(d){ lp.push({a:q, ang:a.th + d}); }); });
      at.forEach(function(a, q){ a.lp = 2 * lp.filter(function(l){ return l.a === q; }).length; a.nb = 0; bo.forEach(function(b){ if (b[0] === q || b[1] === q) a.nb += b[2]; }); a.fc = VAL[a.s] - a.lp - a.nb; });
      var P = []; lp.forEach(function(l){ P.push({t:0, a:l.a, ang:l.ang}); }); bo.forEach(function(b){ for (var m = 0; m < b[2]; m++) P.push({t:1, a:b[0], b:b[1], m:m, n:b[2]}); });
      /* groupes d'atomes équivalents, le central d'abord */
      var G = []; at.forEach(function(a, q){ var id = a.s + "/" + a.lp + "/" + a.nb + "/" + (s.oxo || a.th === null ? "" : q), g = G.filter(function(x){ return x.id === id; })[0]; if (!g){ g = {id:id, s:a.s, lp:a.lp, nb:a.nb, fc:a.fc, L:[], o:a.o}; G.push(g); } g.L.push(q); });
      if (s.oxo) G.sort(function(a, b){ return (a.L[0] === 0 ? 0 : a.o) - (b.L[0] === 0 ? 0 : b.o); });
      var sum = 0, abs = 0, neg = 0; at.forEach(function(a){ sum += a.fc; abs += Math.abs(a.fc); if (a.fc < 0) neg += -a.fc * CHI[a.s]; });
      return {at:at, bo:bo, P:P, G:G, sum:sum, abs:abs, neg:neg, c:at.filter(function(a){ return a.th === null; })[0]};
    }
    function count(key){ return SP[key].oxo ? 5 : SP[key].S.length; }
    /* meilleure structure : somme des |FC| minimale, puis charge − sur l'atome le plus électronégatif */
    var BEST = {}, ABS = {}; Object.keys(SP).forEach(function(key){ var L = [], i; for (i = 0; i < count(key); i++) L.push(make(key, i)); ABS[key] = L; var m = Math.min.apply(null, L.map(function(x){ return x.abs; })), b = -1; L.forEach(function(x, q){ if (x.abs === m && (b < 0 || x.neg > L[b].neg + 1e-9)) b = q; }); BEST[key] = {i:b, abs:m}; });
    var sp = k.select("Espèce", Object.keys(SP).map(function(q){ return [q, SP[q].n]; }), "so4", function(v){ demo.stop(); st.seen = {}; setRange(v); go(v, SP[v].oxo ? 0 : 0, true); });
    var kd = k.slider("Nombre de liaisons doubles", 0, 4, 1, 0, "", function(v){ demo.stop(); go(sp.value, SP[sp.value].oxo ? v : v - 1); });
    var kl = kd.el.parentNode.querySelector("label span");
    var demo = D.demo(k, function(){ st.seen = {}; st.step = 0; setRange("so4"); sp.set("so4"); go("so4", 0, true); st.ask = 1; st.dur = SEQ[0][4]; });
    k.button("Recompter", function(){ demo.stop(); st.t = 0; st.tr = 1; st.sel = -1; });
    var ro = k.readouts(["Charges formelles", "Somme des charges formelles", "Électrons autour de l'atome central", "Structure"]);
    var nt = k.note("", "");
    /* démo : [espèce, structure, rythme, tenue finale, durée du compte de chaque groupe d'atomes (0 = pas de recompte, la pastille s'affiche)] */
    var SEQ = [["so4", 0, 0.9, 1.1, [3.0, 2.5]], ["so4", 1, 0.6, 1.1, [0, 0, 0]], ["so4", 2, 0.6, 5.2, [1.6, 0, 0]], ["nco", 0, 0.9, 1.5, [1.8, 1.4, 1.8]], ["nco", 1, 0.9, 5.2, [1.7, 1.2, 1.7]], ["nco", 2, 0.75, 5.0, [1.7, 1.2, 1.7]]], KR = 0.5;
    var st = {key:"so4", i:0, cur:make("so4", 0), prev:null, tr:1, t:0, T:0, step:0, ask:1, dur:[3.0, 2.5], sel:-1, seen:{}, mask:null}, G = {at:[], bo:[], th:[], z:1}, tick = clock();
    function setRange(key){ var s = SP[key]; kd.el.min = s.oxo ? 0 : 1; kd.el.max = s.oxo ? 4 : s.S.length; kl.innerHTML = s.oxo ? "Nombre de liaisons doubles" : "Structure n°"; }
    function go(key, i, fresh, mask){ var n = make(key, i, mask); st.prev = fresh || st.key !== key ? null : st.cur; st.cur = n; st.key = key; st.i = i; st.tr = st.prev ? 0 : 1; st.t = 0; st.sel = -1; st.mask = mask || null; st.pace = 1; st.ask = 0; st.dur = null; kd.set(SP[key].oxo ? i : i + 1); }
    /* calendrier d'un compte : partage, puis chaque groupe d'atomes, puis la somme, puis le verdict */
    /* st.ask : début de démo, la question reste 2,5 s pendant que les liaisons se partagent */
    function cal(){ var p = st.pace || 1, d = st.dur, g = st.cur.G.length, no = d && !d.some(function(v){ return v; }), sh = st.ask ? 1.7 : no ? 0 : 0.5 * p, L = [], t = st.ask ? 2.5 : 0.15 + sh, i; for (i = 0; i < g; i++){ var q = d ? d[i] || 0 : i ? 1.6 : 1.8; L.push([t, t + q]); t += q; } return {sh:sh, G:L, sum:t, end:t + (d && !no && !st.ask ? 1.0 : 1.2)}; }
    c.pointer(function(type, p){
      var ha = -1, hb = -1, ht = -1;
      G.th.forEach(function(q, i){ if (p.x >= q.x && p.x <= q.x + q.w && p.y >= q.y && p.y <= q.y + q.h) ht = i; });
      G.at.forEach(function(q, i){ if (Math.hypot(p.x - q[0], p.y - q[1]) < 26) ha = i; });
      if (ha < 0) G.bo.forEach(function(q, i){ var vx = q[2] - q[0], vy = q[3] - q[1], L2 = vx * vx + vy * vy, u = D.clamp(((p.x - q[0]) * vx + (p.y - q[1]) * vy) / L2, 0, 1); if (Math.hypot(p.x - q[0] - vx * u, p.y - q[1] - vy * u) < 14) hb = i; });
      if (type === "move"){ c.cv.style.cursor = ha >= 0 || hb >= 0 || ht >= 0 ? "pointer" : "default"; return; }
      if (type !== "down") return;
      if (ht >= 0){ demo.stop(); if (ht !== st.i || st.mask) go(st.key, ht); else { st.t = 0; st.sel = -1; } }
      else if (ha >= 0){ demo.stop(); st.tr = 1; st.t = Math.max(st.t, cal().end); st.sel = st.cur.G.findIndex(function(g){ return g.L.indexOf(ha) >= 0; }); st.selT = 0; }
      else if (hb >= 0){ demo.stop(); if (SP[st.key].oxo){ var m = st.cur.bo.map(function(b){ return b[2] === 2; }); m[hb] = !m[hb]; go(st.key, m.filter(function(x){ return x; }).length, false, m); } else go(st.key, (st.i + 1) % count(st.key)); }
      render();
    });
    /* place d'un doublet à l'écran : deux électrons, et l'opacité du trait de liaison */
    function place(P, at, share){
      var A = at[P.a], z = G.z, r0 = 19 * z, u, v;
      if (!P.t){ u = [Math.cos(P.ang * Math.PI / 180), -Math.sin(P.ang * Math.PI / 180)]; v = [-u[1], u[0]]; var x = A.px + u[0] * (r0 + 11 * z), y = A.py + u[1] * (r0 + 11 * z), d6 = 6 * z; return {e:[[x + v[0] * d6, y + v[1] * d6], [x - v[0] * d6, y - v[1] * d6]], l:0}; }
      var B = at[P.b], L = Math.hypot(B.px - A.px, B.py - A.py) || 1; u = [(B.px - A.px) / L, (B.py - A.py) / L]; v = [-u[1], u[0]];
      var o = (P.m - (P.n - 1) / 2) * 11 * z, s = D.ease(share), f0 = D.lerp(L * 0.41, r0 + 8, s), f1 = D.lerp(L * 0.59, L - r0 - 8, s);
      return {e:[[A.px + u[0] * f0 + v[0] * o, A.py + u[1] * f0 + v[1] * o], [A.px + u[0] * f1 + v[0] * o, A.py + u[1] * f1 + v[1] * o]], l:1,
              a:[A.px + u[0] * r0 + v[0] * o, A.py + u[1] * r0 + v[1] * o], b:[B.px - u[0] * r0 + v[0] * o, B.py - u[1] * r0 + v[1] * o]};
    }
    /* correspondance entre les doublets de deux structures : mêmes doublets d'abord, puis le plus proche */
    function match(P0, P1){
      var used = {}, M = P1.map(function(){ return -1; });
      function key(p){ return p.t + "/" + p.a + "/" + (p.t ? p.b + "/" + p.m : Math.round(((p.ang % 360) + 360) % 360)); }
      P1.forEach(function(p, i){ P0.forEach(function(q, j){ if (M[i] < 0 && !used[j] && key(p) === key(q)){ M[i] = j; used[j] = 1; } }); });
      P1.forEach(function(p, i){ if (M[i] >= 0) return; var b = -1, bd = 1e9; P0.forEach(function(q, j){ if (used[j]) return; var same = (p.t ? [p.a, p.b] : [p.a]).some(function(z){ return z === q.a || (q.t && z === q.b); }); var d = (same ? 0 : 1000) + (p.t === q.t ? 0 : 100) + (p.t || q.t ? 0 : Math.abs(((p.ang - q.ang + 540) % 360) - 180)); if (d < bd){ bd = d; b = j; } }); M[i] = b; used[b] = 1; });
      return M;
    }
    /* convention du chapitre 3 : + en bleu, − en rouge, 0 en vert */
    function fcol(n){ return n === 0 ? D.GREEN : n > 0 ? D.BLUE : D.RED; }
    function badge(ctx, x, y, n, r, s){ D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = n === 0 ? "#0f7a5c" : n > 0 ? "#1a5fa8" : "#c8372d"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); if (s && r > 8) D.T(ctx, sg(n), x, y + 0.5, {s:s, w:800, c:"#ffffff"}); }); }
    function verdict(key, x){ var b = BEST[key], bs = ABS[key][b.i]; if (x.abs === b.abs && Math.abs(x.neg - bs.neg) < 1e-9) return 0; if (x.abs > b.abs) return 1; return 2; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), s = SP[st.key], cur = st.cur, K = cal(), t = st.tr < 1 ? -1 : st.t, i, j;
      var share = st.tr < 1 || !K.sh ? 0 : D.clamp((t - 0.15) / K.sh, 0, 1), gi = -1, gu = 0;
      for (i = 0; i < K.G.length; i++) if (t >= K.G[i][0] && t < K.G[i][1]){ gi = i; gu = (t - K.G[i][0]) / (K.G[i][1] - K.G[i][0]); }
      var done = t >= K.end, selG = st.sel >= 0 ? st.sel : gi, su = st.sel >= 0 ? D.clamp((st.selT || 0) / 2.4, 0, 1) : gu;
      if (st.sel >= 0){ gi = st.sel; gu = su; }
      function known(g){ return st.sel >= 0 ? (g !== st.sel || su > KR) : t >= 0 && K.G[g] && t >= K.G[g][0] + KR * (K.G[g][1] - K.G[g][0]); }
      if (t >= K.end){ st.seen[st.i] = 1;
        /* meilleure structure trouvée : le total des autres s'affiche aussi, une par une, pour justifier le choix */
        if (st.sel < 0 && verdict(st.key, cur) === 0){ var od = 0, later = function(z){ return demo.on && SEQ.some(function(q, n2){ return n2 > st.step && q[0] === st.key && q[1] === z; }); }; for (i = 0; i < count(st.key); i++) if (!st.seen[i] && !later(i)){ od++; if (t > K.end + 0.5 + 0.35 * od) st.seen[i] = 1; } } }
      c.clear(); D.paper(ctx, W, H);
      /* ---- bandeau ---- */
      var big, small, V = verdict(st.key, cur), chip = null;
      var dbl = cur.bo.filter(function(b){ return b[2] === 2; }).length, nm = s.oxo ? (dbl === 0 ? "aucune liaison double" : dbl + " liaison" + (dbl > 1 ? "s" : "") + " double" + (dbl > 1 ? "s" : "")) : s.fn[st.i];
      if (selG >= 0){ var g = cur.G[selG]; big = [[g.s + " : ", D.INK], [String(VAL[g.s]), su > 0.02 ? D.INK : "rgba(19,35,58,0)"]]; if (su > KR / 3) big.push([" − " + g.lp, D.ORANGE]); if (su > KR * 2 / 3) big.push([" − " + g.nb, D.BLUE]); if (su > KR) big.push([" = " + sg(g.fc), fcol(g.fc)]);
        small = ["électrons de valence − non liants − liaisons = charge formelle", "valence − non liants − liaisons = FC"]; if (g.L.length > 1) chip = {t:"× " + g.L.length + " atomes", c:D.MUT}; }
      else if (st.tr < 1){ big = [[s.f + " : " + nm, D.INK]]; var more = s.oxo && st.prev && cur.c.nb > st.prev.c.nb; small = s.oxo ? [more ? "un doublet non liant de O devient une liaison" : "un doublet de liaison redevient non liant sur O", more ? "un doublet de O devient liant" : "un doublet redevient non liant"] : ["mêmes atomes, mêmes électrons : seuls les doublets changent de place", "seuls les doublets changent de place"]; }
      else if (t < K.G[0][0]){ big = st.ask ? [[s.f + " : ", D.INK], ["quelle structure choisir ?", D.BLUE]] : [[s.f + " : " + nm, D.INK]]; small = ["on partage chaque liaison : un électron pour chaque atome", "une liaison = un électron pour chacun"]; }
      else if (!done){ big = [["Somme = ", D.INK]]; cur.G.forEach(function(q, z){ big.push([(z ? " + " : "") + (q.L.length > 1 ? q.L.length + "×(" + sg(q.fc) + ")" : q.fc < 0 && z ? "(" + sg(q.fc) + ")" : sg(q.fc).replace("+", z ? "" : "+")), fcol(q.fc)]); }); big.push([" = " + sg(cur.sum), D.INK]); small = ["c'est bien la charge de " + (s.q ? "l'ion " : "la molécule ") + s.f]; }
      else { var ng = function(X){ return X.at.filter(function(a){ return a.fc < 0; }).sort(function(p, q){ return CHI[p.s] - CHI[q.s]; })[0]; }, bad = ng(cur), bst = ng(ABS[st.key][BEST[st.key].i]), nn = [bad ? bad.s : ""];
        big = [[nm + " : ", D.INK], V === 0 ? ["la meilleure", D.GREEN] : ["écartée", D.ORANGE]];
        small = V === 0 ? (cur.abs === 0 ? ["selon les charges formelles : elles sont toutes nulles", "selon les FC : elles sont toutes nulles"] : ["selon les charges formelles : les plus petites, et le − sur " + nn[0] + ", très électronégatif", "selon les charges formelles : les plus petites, le − sur " + nn[0], "selon les FC : les plus petites, et le − est sur " + nn[0]]) : V === 1 ? ["total des charges : " + cur.abs + ", une autre structure descend à " + BEST[st.key].abs, "total : " + cur.abs + ", une autre descend à " + BEST[st.key].abs] : ["une charge − est sur " + bad.s + ", moins électronégatif que " + bst.s];
        small = small.concat([small[small.length - 1]]); }
      var y0 = headCard(ctx, W, big, small, chip);
      /* ---- la structure, en grand ---- */
      var thH = mob ? 140 : 144, mh = H - y0 - thH - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, mh);
      var ne = 2 * cur.c.nb + cur.c.lp, oct = ne === 8 ? "octet respecté" : cur.c.s + " : " + ne + " e⁻ (octet étendu)";
      var os = mob ? 11 : 12, tl = pick(ctx, [s.f + " · " + nm, s.f + " · " + nm.replace("aucune liaison double", "0 double").replace(/ liaisons? doubles?/, dbl > 1 ? " doubles" : " double"), s.f], 13, 800, cw - 34 - D.tagW(ctx, oct, {s:os})); D.T(ctx, tl, cx0 + 14, y0 + 17, {s:13, w:800, a:"left"}); D.tag(ctx, oct, cx0 + cw - 12, y0 + 17, {s:os, a:"right", c:ne === 8 ? D.GREEN : D.ORANGE});
      var led = 38, areaT = y0 + 32, areaB = y0 + mh - led - 4, zz = G.z = s.oxo ? 1 : mob ? 1.4 : 1.7, R = s.oxo ? Math.min((areaB - areaT) / 2 - 45, cw / 2 - 48) : Math.min(cw / 2 - 47 * zz - 10, 150), ccx = cx0 + cw / 2, ccy = (areaT + areaB) / 2;
      cur.at.forEach(function(a){ a.px = ccx + a.x * R; a.py = ccy - a.y * R; }); if (st.prev) st.prev.at.forEach(function(a){ a.px = ccx + a.x * R; a.py = ccy - a.y * R; });
      G.at = cur.at.map(function(a){ return [a.px, a.py]; }); G.bo = cur.bo.map(function(b){ var A = cur.at[b[0]], B = cur.at[b[1]]; return [A.px, A.py, B.px, B.py]; });
      /* zone de l'atome dont on fait le compte */
      if (gi >= 0) cur.G[gi].L.forEach(function(q){ var a = cur.at[q]; ctx.save(); ctx.globalAlpha = Math.min(1, gu * 6); ctx.fillStyle = "rgba(224,138,30,.13)"; ctx.beginPath(); ctx.arc(a.px, a.py, 41 * zz, 0, 6.2832); ctx.fill(); ctx.setLineDash([5, 5]); ctx.strokeStyle = "rgba(224,138,30,.75)"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore(); });
      /* doublets : traits bleus (liants), points orange (non liants) */
      var u = st.tr < 1 ? D.ease(D.clamp((st.tr - 0.28) / 0.72, 0, 1)) : 1, sh0 = st.tr < 1 ? 1 - D.clamp(st.tr / 0.28, 0, 1) : 0, M = st.prev ? (st.mm = st.mm && st.mm.c === cur ? st.mm : {c:cur, m:match(st.prev.P, cur.P)}).m : null, dots = [];
      cur.P.forEach(function(P, q){
        var B = place(P, cur.at, share), a = B, fl = B.l, off = 0;
        if (st.tr < 1 && M){ var P0 = st.prev.P[M[q]], A = place(P0, st.prev.at, sh0), e = [0, 1].map(function(z){ return [D.lerp(A.e[z][0], B.e[z][0], u), D.lerp(A.e[z][1], B.e[z][1], u)]; }); fl = D.lerp(A.l, B.l, u);
          a = {e:e, l:fl}; if (A.l && B.l){ a.a = [D.lerp(A.a[0], B.a[0], u), D.lerp(A.a[1], B.a[1], u)]; a.b = [D.lerp(A.b[0], B.b[0], u), D.lerp(A.b[1], B.b[1], u)]; } else if (B.l && u > 0.95){ a.a = B.a; a.b = B.b; } off = A.l !== B.l && u > 0 && u < 1 ? 1 : 0; }
        if (a.a){ var al = st.tr < 1 ? 1 - 0.8 * D.ease(sh0) : 1 - 0.8 * D.ease(share); ctx.save(); ctx.globalAlpha = al * (B.l ? 1 : 0.4); D.line(ctx, [a.a, a.b], D.BLUE, 3); ctx.restore(); }
        a.e.forEach(function(e, z){ var own = P.t ? (z ? P.b : P.a) : P.a, hot = gi >= 0 && cur.G[gi].L.indexOf(own) >= 0, pl = hot && ((!P.t && gu > KR / 3 && gu < KR * 2 / 3) || (P.t && gu > KR * 2 / 3 && gu < KR + 0.12)) ? 1 : 0; dots.push([e[0], e[1], fl > 0.5 ? D.BLUE : D.ORANGE, (pl ? 5.4 : off ? 4.6 : 3.7) * zz]); });
      });
      dots.forEach(function(d){ ctx.save(); ctx.fillStyle = d[2]; ctx.beginPath(); ctx.arc(d[0], d[1], d[3], 0, 6.2832); ctx.fill(); ctx.restore(); });
      cur.at.forEach(function(a){ D.T(ctx, a.s, a.px, a.py + 1, {s:29 * zz, w:800, c:D.INK}); });
      /* charge formelle posée à côté de l'atome dès qu'elle est calculée */
      cur.G.forEach(function(g2, q){ if (st.tr < 1 || !known(q)) return; var ap = st.sel >= 0 || t >= K.end ? 1 : D.clamp((t - K.G[q][0] - KR * (K.G[q][1] - K.G[q][0])) / 0.2, 0, 1);
        g2.L.forEach(function(z){ var a = cur.at[z], an, ds = 42; if (a.th === null) { an = s.oxo ? 45 : 90; ds = 34; } else if (a.o === 2){ an = a.th; ds = 34; } else { an = a.th + 45; if (Math.sin((a.th - 45) * Math.PI / 180) > Math.sin(an * Math.PI / 180) + 0.01) an = a.th - 45; }
          badge(ctx, a.px + Math.cos(an * Math.PI / 180) * ds * zz, a.py - Math.sin(an * Math.PI / 180) * ds * zz, a.fc, 12.5 * zz * D.ease(ap), 13 * zz); }); });
      /* registre : une pastille par groupe d'atomes déjà compté */
      var L = cur.G.map(function(g3, q){ var nb = g3.L.length, el = g3.s + (nb > 1 ? " (× " + nb + ")" : ""); return {q:q, l:el + " : " + VAL[g3.s] + " − " + g3.lp + " − " + g3.nb + " = " + sg(g3.fc), s:(nb > 1 ? nb + " " : "") + g3.s + " : " + sg(g3.fc), fc:g3.fc}; }), fsL = 12, wl = 0; L.forEach(function(o){ wl += D.tagW(ctx, o.l, {s:fsL}) + 8; }); var short = wl - 8 > cw - 24;
      wl = 0; L.forEach(function(o){ o.t = short ? o.s : o.l; o.w = D.tagW(ctx, o.t, {s:fsL}); wl += o.w + 8; }); var lx = cx0 + cw / 2 - (wl - 8) / 2, ly = y0 + mh - 21;
      L.forEach(function(o){ if (st.tr >= 1 && known(o.q)) D.tag(ctx, o.t, lx, ly, {s:fsL, a:"left", c:fcol(o.fc)}); lx += o.w + 8; });
      if (st.tr < 1 || !known(0)){ var hx = cx0 + cw / 2, lgw = 0; D.T(ctx, mob ? "●" : "●", hx - (mob ? 122 : 150), ly, {s:13, w:800, c:D.BLUE}); D.T(ctx, "liant", hx - (mob ? 112 : 140), ly, {s:12, w:700, a:"left", c:D.MUT}); D.T(ctx, "●", hx - (mob ? 66 : 90), ly, {s:13, w:800, c:D.ORANGE}); D.T(ctx, "non liant", hx - (mob ? 56 : 80), ly, {s:12, w:700, a:"left", c:D.MUT}); D.T(ctx, mob ? "clique un atome" : "clique un atome ou une liaison", hx + (mob ? 150 : 200), ly, {s:12, w:700, a:"right", c:D.MUT}); }
      /* ---- les structures possibles, à comparer ---- */
      var ty = y0 + mh + 10, n = count(st.key); D.card(ctx, cx0, ty, cw, thH);
      D.T(ctx, "les " + n + " structures possibles", cx0 + 14, ty + 16, {s:12, w:800, a:"left"}); D.T(ctx, pick(ctx, ["total des charges, sans signe : le plus petit gagne", "total des charges : le plus petit gagne", "le plus petit total gagne", "le plus petit gagne"], 11, 700, cw - 44 - D.tw(ctx, "les " + n + " structures possibles", 12, 800)), cx0 + cw - 14, ty + 16, {s:11, w:700, a:"right", c:D.MUT});
      var gp = 6, tw = Math.min((cw - 20 - gp * (n - 1)) / n, 128), tx = cx0 + (cw - tw * n - gp * (n - 1)) / 2, tyy = ty + 30, thh = thH - 40; G.th = [];
      for (i = 0; i < n; i++){
        var x = tx + i * (tw + gp), X = ABS[st.key][i], on = i === st.i, seen = st.seen[i], vb = seen ? verdict(st.key, X) : -1;
        D.rr(ctx, x, tyy, tw, thh, 8); ctx.fillStyle = on ? "#eef4fb" : "#f7f9fb"; ctx.fill(); ctx.strokeStyle = vb === 0 ? D.GREEN : on ? D.BLUE : "rgba(19,35,58,.12)"; ctx.lineWidth = vb === 0 || on ? 2 : 1; ctx.stroke(); G.th.push({x:x, y:tyy, w:tw, h:thh});
        var mx = x + tw / 2, my = tyy + 33, Rm = s.oxo ? 21 : Math.min(34, tw / 2 - 13);
        X.bo.forEach(function(b){ var A = X.at[b[0]], B = X.at[b[1]], ux = B.x - A.x, uy = -(B.y - A.y), L3 = Math.hypot(ux, uy); ux /= L3; uy /= L3; for (var m = 0; m < b[2]; m++){ var o = (m - (b[2] - 1) / 2) * 3.4; D.line(ctx, [[mx + A.x * Rm + ux * 6.5 - uy * o, my - A.y * Rm + uy * 6.5 + ux * o], [mx + B.x * Rm - ux * 6.5 - uy * o, my - B.y * Rm - uy * 6.5 + ux * o]], D.BLUE, 1.5); } });
        X.at.forEach(function(a){ D.T(ctx, a.s, mx + a.x * Rm, my - a.y * Rm + 0.5, {s:11, w:800, c:D.INK}); });
        var yb = tyy + thh - 27; D.T(ctx, seen ? String(X.abs) : "?", mx, yb, {s:16, w:800, c:!seen ? "#9aa6b5" : vb === 0 ? D.GREEN : vb === 1 ? D.MUT : D.ORANGE});
        if (seen) D.T(ctx, vb === 0 ? "✓" : vb === 2 ? "− sur " + X.at.filter(function(a){ return a.fc < 0; }).sort(function(p, q){ return CHI[p.s] - CHI[q.s]; })[0].s : "", mx, tyy + thh - 10, {s:13, w:800, c:vb === 0 ? D.GREEN : D.ORANGE});
      }
      /* ---- lectures ---- */
      var kn = t >= K.sum || st.sel >= 0;
      ro.set(0, kn ? cur.G.map(function(q){ return (q.L.length > 1 ? q.L.length + " " : "") + q.s + " : " + sg(q.fc); }).join(" · ") : "…"); ro.set(1, kn ? sg(cur.sum) + (s.q ? " (charge de l'ion)" : " (molécule neutre)") : "…"); ro.set(2, ne + (ne === 8 ? " (octet)" : " (octet étendu)")); ro.set(3, nm);
      nt.set(!done && st.sel < 0 ? "Chaque liaison est coupée en deux : un électron pour chaque atome. Les doublets non liants restent entiers à leur atome." :
        "Autour de " + cur.c.s + " : " + cur.c.nb + " liaisons, donc " + ne + " électrons" + (ne > 8 ? " (octet dépassé : hypervalence formelle)" : " (octet respecté)") + ". FC(" + cur.c.s + ") = " + VAL[cur.c.s] + " − " + cur.c.lp + " − " + cur.c.nb + " = " + sg(cur.c.fc) + ". Total des charges, sans leur signe : " + cur.abs + (V === 0 ? " : aucune autre structure de cette liste ne fait mieux." : V === 1 ? " : la meilleure structure descend à " + BEST[st.key].abs + "." : " : même total que la meilleure, mais une charge − est sur un atome moins électronégatif."), V === 0 && done ? "ok" : "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(); st.T += dt;
      if (demo.on){ var q = SEQ[st.step % SEQ.length]; st.pace = q[2]; if (st.tr >= 1 && st.t > cal().end + q[3]){ st.step = (st.step + 1) % SEQ.length; var n = SEQ[st.step]; if (n[0] !== st.key || st.step === 0){ st.seen = {}; setRange(n[0]); sp.set(n[0]); } var nw = n[0] !== st.key || st.step === 0; go(n[0], n[1], st.step === 0); st.pace = n[2]; st.ask = nw ? 1 : 0; st.dur = n[4]; } }
      if (st.tr < 1) st.tr = Math.min(1, st.tr + dt / (0.95 * (st.pace || 1) + 0.1)); else st.t += dt;
      if (st.sel >= 0) st.selT = (st.selT || 0) + dt;
      render();
    });
    lp.play();
  }
});
