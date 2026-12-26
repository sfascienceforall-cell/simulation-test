/* ---------- 2. Moment dipolaire : la somme vectorielle se construit (refonte lot CB, 26/12/2026 : molécule 3D + addition bout à bout) ---------- */
/* géométries réelles (Å) ; bd = [atome δ+, atome δ−, moment de liaison en D (0 = liaison prise apolaire), ordre] */
var MU = (function(){
  var r3 = Math.sqrt(3), q9 = Math.sqrt(8) / 3, h3 = 1 / r3, k3 = Math.sqrt(2) * h3,
    /* tétraèdre posé sur trois sommets (T) ou, pour CH₂Cl₂, sur son axe vertical (T2) : μ est vertical, aucune liaison n'est vue de bout */
    T = [[0, 1, 0], [0, -1 / 3, q9], [-q9 * r3 / 2, -1 / 3, -q9 / 2], [q9 * r3 / 2, -1 / 3, -q9 / 2]], T2 = [[0, -h3, k3], [0, -h3, -k3], [k3, h3, 0], [-k3, h3, 0]], LG = {H:1.09, Cl:1.77}, PI = Math.PI;
  function tetra(L, T1){ var at = [["C", 0, 0, 0]], bd = []; L.forEach(function(s, i){ at.push([s].concat((T1 || T)[i].map(function(x){ return x * LG[s]; }))); bd.push([0, i + 1, s === "Cl" ? 1.5 : 0, 1]); }); return {at:at, bd:bd}; }
  function ring(sub, off){ var at = [], bd = [], i, a0 = PI / 2 + (off || 0) * PI / 180; for (i = 0; i < 6; i++){ var a = a0 - i * PI / 3; at.push(["C", 1.39 * Math.cos(a), 1.39 * Math.sin(a), 0]); } for (i = 0; i < 6; i++) bd.push([i, (i + 1) % 6, 0, i % 2 ? 1 : 2]);
    for (i = 0; i < 6; i++){ var b = a0 - i * PI / 3, cl = sub.indexOf(i) >= 0, r = 1.39 + (cl ? 1.74 : 1.09); at.push([cl ? "Cl" : "H", r * Math.cos(b), r * Math.sin(b), 0]); bd.push([i, 6 + i, cl ? 1.5 : 0, 1]); } return {at:at, bd:bd}; }
  function dce(trans){ var a = 56 * PI / 180, h = 57 * PI / 180, x = 0.665, cl = [Math.cos(a) * 1.72, Math.sin(a) * 1.72], hy = [Math.cos(h) * 1.09, Math.sin(h) * 1.09], s = trans ? -1 : 1;
    return {at:[["C", -x, 0, 0], ["C", x, 0, 0], ["Cl", -x - cl[0], cl[1], 0], ["Cl", x + cl[0], s * cl[1], 0], ["H", -x - hy[0], -hy[1], 0], ["H", x + hy[0], -s * hy[1], 0]], bd:[[0, 1, 0, 2], [0, 2, 1.5, 1], [1, 3, 1.5, 1], [0, 4, 0, 1], [1, 5, 0, 1]]}; }
  function deg(d){ return d * PI / 180; }
  var hw = deg(52.25), cn = Math.sqrt((1 + 2 * Math.cos(deg(107))) / 3), sn = Math.sqrt(1 - cn * cn), M = {
    h2o:{f:"H₂O", n:"H₂O (eau)", exp:1.85, l:"O–H", at:[["O", 0, 0, 0], ["H", -0.957 * Math.sin(hw), 0.957 * Math.cos(hw), 0], ["H", 0.957 * Math.sin(hw), 0.957 * Math.cos(hw), 0]], bd:[[1, 0, 1.51, 1], [2, 0, 1.51, 1]], v:[0.42, 0.16]},
    co2:{f:"CO₂", n:"CO₂", exp:0, l:"C=O", at:[["C", 0, 0, 0], ["O", -1.16, 0, 0], ["O", 1.16, 0, 0]], bd:[[0, 1, 2.3, 2], [0, 2, 2.3, 2]], v:[0.35, 0.25]},
    nh3:{f:"NH₃", n:"NH₃ (ammoniac)", exp:1.47, l:"N–H", at:[["N", 0, 0, 0], ["H", 1.012 * sn, -1.012 * cn, 0], ["H", -0.506 * sn, -1.012 * cn, 1.012 * sn * 0.8660], ["H", -0.506 * sn, -1.012 * cn, -1.012 * sn * 0.8660]], bd:[[1, 0, 1.31, 1], [2, 0, 1.31, 1], [3, 0, 1.31, 1]], v:[0.35, 0.32]},
    bf3:{f:"BF₃", n:"BF₃", exp:0, l:"B–F", at:[["B", 0, 0, 0], ["F", 0, 1.31, 0], ["F", -1.1345, -0.655, 0], ["F", 1.1345, -0.655, 0]], bd:[[0, 1, 1.5, 1], [0, 2, 1.5, 1], [0, 3, 1.5, 1]], v:[0.3, 0.3]},
    ccl4:Object.assign({f:"CCl₄", n:"CCl₄", exp:0, l:"C–Cl", v:[0.46, 0.3]}, tetra(["Cl", "Cl", "Cl", "Cl"])),
    chcl3:Object.assign({f:"CHCl₃", n:"CHCl₃ (chloroforme)", exp:1.04, l:"C–Cl", v:[0.46, 0.3]}, tetra(["H", "Cl", "Cl", "Cl"])),
    ch2cl2:Object.assign({f:"CH₂Cl₂", n:"CH₂Cl₂", exp:1.60, l:"C–Cl", v:[0.12, 0.24]}, tetra(["H", "H", "Cl", "Cl"], T2)),
    ch3cl:Object.assign({f:"CH₃Cl", n:"CH₃Cl", exp:1.87, l:"C–Cl", v:[0.12, 0.24]}, tetra(["Cl", "H", "H", "H"])),
    ch2o:{f:"H₂C=O", n:"H₂C=O (méthanal)", exp:2.33, l:"C=O", at:[["C", 0, 0, 0], ["O", 0, 1.21, 0], ["H", 0.94, -0.58, 0], ["H", -0.94, -0.58, 0]], bd:[[0, 1, 2.3, 2], [0, 2, 0, 1], [0, 3, 0, 1]], v:[0.4, 0.2]},
    cis:Object.assign({f:"cis-C₂H₂Cl₂", n:"cis-1,2-dichloroéthène", exp:1.90, l:"C–Cl", v:[0.3, 0.25]}, dce(false)),
    trans:Object.assign({f:"trans-C₂H₂Cl₂", n:"trans-1,2-dichloroéthène", exp:0, l:"C–Cl", v:[0.3, 0.25]}, dce(true)),
    ortho:Object.assign({f:"ortho-C₆H₄Cl₂", n:"ortho-dichlorobenzène", exp:2.50, l:"C–Cl", v:[0.3, 0.3]}, ring([0, 1], 30)),
    meta:Object.assign({f:"méta-C₆H₄Cl₂", n:"méta-dichlorobenzène", exp:1.72, l:"C–Cl", v:[0.3, 0.3]}, ring([0, 2], 60)),
    para:Object.assign({f:"para-C₆H₄Cl₂", n:"para-dichlorobenzène", exp:0, l:"C–Cl", v:[0.3, 0.3]}, ring([0, 3])),
    xef4:{f:"XeF₄", n:"XeF₄ (plan carré)", exp:0, l:"Xe–F", at:[["Xe", 0, 0, 0], ["F", 1.95, 0, 0], ["F", 0, 1.95, 0], ["F", -1.95, 0, 0], ["F", 0, -1.95, 0]], bd:[[0, 1, 1, 1], [0, 2, 1, 1], [0, 3, 1, 1], [0, 4, 1, 1]], v:[0.35, 0.45]}
  };
  Object.keys(M).forEach(function(q){ var m = M[q], c = [0, 0, 0], R = 0, s = [0, 0, 0]; m.at.forEach(function(a){ for (var i = 0; i < 3; i++) c[i] += a[i + 1] / m.at.length; }); m.at = m.at.map(function(a){ return {e:a[0], p:[a[1] - c[0], a[2] - c[1], a[3] - c[2]], q:0}; });
    m.at.forEach(function(a){ R = Math.max(R, Math.hypot(a.p[0], a.p[1], a.p[2])); }); m.R = R; m.V = [];
    m.bd.forEach(function(b){ if (!b[2]) return; var A = m.at[b[0]].p, B = m.at[b[1]].p, L = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]), v = [0, 1, 2].map(function(i){ return b[2] * (B[i] - A[i]) / L; }); m.V.push({a:b[0], b:b[1], v:v, m:b[2]}); m.at[b[0]].q += b[2]; m.at[b[1]].q -= b[2]; for (var i = 0; i < 3; i++) s[i] += v[i]; });
    m.S = s; m.mu = Math.hypot(s[0], s[1], s[2]); if (m.mu < 1e-3){ m.mu = 0; m.S = [0, 0, 0]; }
    /* demi-hauteur apparente (vue de départ), pour cadrer la molécule au plus grand */
    m.hy = m.hx = 0; [-0.34, -0.17, 0, 0.17, 0.34].forEach(function(da){ m.at.forEach(function(a){ var q = rot3(a.p, m.v[0] + da, m.v[1]); m.hy = Math.max(m.hy, Math.abs(q[1])); m.hx = Math.max(m.hx, Math.abs(q[0])); }); }); });
  return M;
})();
SFA.sim({
  id:"uc-c03-moment-dipolaire", ch:"c03", tag:"Polarité",
  titre:"Moment dipolaire : somme vectorielle des dipôles de liaison",
  resume:"Fais tourner la molécule : les dipôles de liaison s'envolent et s'additionnent bout à bout. CO₂, BF₃ et CCl₄ reviennent au point de départ (μ = 0), H₂O et NH₃ non. 15 molécules, comparées à la valeur mesurée.",
  but:"Regarde les flèches orange (dipôles de liaison, de δ+ vers δ−) quitter la molécule et se mettre bout à bout : la flèche rouge qui ferme le trajet est le moment dipolaire μ. Attrape la molécule pour la faire tourner : l'addition tourne avec elle. Choisis ensuite une autre molécule dans la liste.",
  aRetenir:"μ = Σ des moments de liaison (grandeurs vectorielles) : une molécule est polaire si cette somme n'est pas nulle. Des liaisons polaires peuvent donner une molécule apolaire quand les vecteurs se compensent : CO₂, BF₃, CCl₄, trans-C₂H₂Cl₂, para-C₆H₄Cl₂, XeF₄. Unité : le debye, 1 D = 3,336·10⁻³⁰ C·m.",
  piege:"L'addition des dipôles de liaison est un modèle simplifié : les liaisons C–H sont prises apolaires, les doublets non liants ne sont pas ajoutés (leur effet est compris dans les moments O–H et N–H choisis), et chaque dipôle est supposé indépendant des autres. Il prédit bien « polaire » ou « apolaire », mais seulement l'ordre de grandeur de μ : pour CHCl₃, il donne 1,5 D alors qu'on mesure 1,04 D.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 590 : 610; });
    var ms = k.select("Molécule", Object.keys(MU).map(function(q){ return [q, MU[q].n]; }), "h2o", function(){ demo.stop(); go(ms.value); });
    var tq = k.toggle("Montrer les charges partielles δ+ et δ−", true, function(){ demo.stop(); }), tr = k.toggle("Rotation lente", true, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.step = 0; ms.set(SEQ[0]); go(SEQ[0]); });
    k.button("Refaire l'addition", function(){ demo.stop(); st.t = 0.2; });
    var ro = k.readouts(["μ calculé (modèle)", "μ mesuré", "Polaire ?"]);
    var nt = k.note("", "");
    var SEQ = ["h2o", "co2", "nh3", "bf3", "cis", "trans"], st = {key:"h2o", t:0, T:0, step:0, lag:2.5, a:MU.h2o.v[0], b:MU.h2o.v[1], drag:null, idle:9, sc:0}, G = {}, tick = clock();
    var RAD = {H:0.30, C:0.42, N:0.42, O:0.44, F:0.40, Cl:0.56, B:0.42, Xe:0.60};
    /* démo : 2,5 s pour lire la question avant l'envol des flèches */
    function go(q){ st.key = q; st.t = 0; st.lab = -1; st.lag = demo.on ? 2.5 : 1.3; st.a = MU[q].v[0]; st.b = MU[q].v[1]; st.phi = 0; }
    c.pointer(function(type, p){
      var inn = G.sc && p.y > G.sc.y && p.y < G.sc.y + G.sc.h + 200;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : inn ? "grab" : "default"; return; }
      if (type === "down" && inn){ demo.stop(); st.drag = {x:p.x, y:p.y}; }
      else if (type === "drag" && st.drag){ st.a += (p.x - st.drag.x) * 0.011; st.b = D.clamp(st.b + (p.y - st.drag.y) * 0.011, -1.5, 1.5); st.drag = {x:p.x, y:p.y}; st.idle = 0; render(); }
      else if (type === "up") st.drag = null;
    });
    /* calendrier : flèches sur la molécule (0,25 à 0,9 s), envol une à une, puis la somme */
    function cal(m){ var n = m.V.length, d = n > 2 ? 0.62 : 0.85; return {on:0.25, fly:st.lag, d:d, sum:st.lag + n * d + 0.1, end:st.lag + n * d + 0.95}; }
    /* flèche de dipôle : barre transversale côté δ+, pointe côté δ− */
    function dip(ctx, x, y, vx, vy, col, w, al){ var L = Math.hypot(vx, vy); if (L < 3 || al <= 0) { if (al > 0 && L > 0.5){ ctx.save(); ctx.globalAlpha = al; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 2.5, 0, 6.2832); ctx.fill(); ctx.restore(); } return; } var ux = vx / L, uy = vy / L, dk = D.dk(ctx);
      ctx.save(); ctx.globalAlpha = al; if (!dk) D.arrow(ctx, x - ux * 1.5, y - uy * 1.5, x + vx + ux * 2.5, y + vy + uy * 2.5, "rgba(255,255,255,.95)", w + 4, 6 + w * 2.6 + 4); D.arrow(ctx, x, y, x + vx, y + vy, col, w, 5 + w * 2.6); var q = Math.min(9, L * 0.22), h = 4 + w * 0.8; if (L > 16) D.line(ctx, [[x + ux * q - uy * h, y + uy * q + ux * h], [x + ux * q + uy * h, y + uy * q - ux * h]], col, w * 0.85); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, m = MU[st.key], K = cal(m), t = st.t, n = m.V.length, a = st.a + (tr.value ? 0.34 * Math.sin(st.phi || 0) : 0), b = st.b, i;
      var su = D.ease(D.clamp((t - K.sum) / 0.75, 0, 1)), done = t >= K.end, pol = m.mu > 0;
      c.clear(); D.bg(ctx, W, H, 24);
      var y0 = headCard(ctx, W, [[m.f + " : ", D.INK], done ? [pol ? (Math.abs(m.mu - m.exp) > 0.4 ? "polaire" : "polaire, μ = " + fx(m.mu, 2) + " D") : "apolaire, μ = 0", pol ? D.RED : D.GREEN] : t < K.fly ? ["polaire ou apolaire ?", D.BLUE] : ["μ = …", D.MUT]],
        t < K.fly ? [n + " dipôle" + (n > 1 ? "s" : "") + " de liaison " + m.l + " de " + fx(m.V[0].m, 2) + " D" + (n > 1 ? " chacun" : "") + ", de δ+ vers δ−", n + " dipôle" + (n > 1 ? "s" : "") + " " + m.l + " de " + fx(m.V[0].m, 2) + " D"] : !done ? n > 1 ? ["on met les vecteurs bout à bout"] : ["un seul dipôle : la somme est ce dipôle"] :
        pol && Math.abs(m.mu - m.exp) > 0.4 ? ["μ : " + fx(m.mu, 2) + " D calculé, " + fx(m.exp, 2) + " D mesuré (le modèle est trop simple)", "μ : " + fx(m.mu, 2) + " D calculé, " + fx(m.exp, 2) + " D mesuré"] :
        [pol ? "calculé avec les dipôles de liaison · mesuré : " + fx(m.exp, 2) + " D" : "les dipôles se compensent · mesuré : 0 D", pol ? "calculé · mesuré : " + fx(m.exp, 2) + " D" : "les dipôles se compensent"], null);
      /* ---- la molécule en 3D ---- */
      /* PD : pixels par debye, la même échelle pour toutes les flèches et toutes les molécules */
      var chH = mob ? 202 : 214, PD = mob ? 54 : 58, sh = H - y0 - chH - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, sh, {fill:"rgba(255,255,255,.93)"}); G.sc = {y:y0, h:sh};
      var pad = 0.5, scT = Math.min((cw / 2 - (mob ? 48 : 76)) / (m.hx + pad), (sh / 2 - 23) / (m.hy + pad), 165), ccx = cx0 + cw / 2, ccy = y0 + sh / 2 + 9; st.sc = scT; var sc = scT;
      D.shadow(ctx, ccx, y0 + sh - 20, sc * (m.R * 0.8 + 0.2), 9, 0.16);
      var P = m.at.map(function(at){ var r = rot3(at.p, a, b), s = 1 / (1 - r[2] * 0.045); return {x:ccx + r[0] * sc * s, y:ccy - r[1] * sc * s, z:r[2], s:s, e:at.e, q:at.q, r:RAD[at.e] * sc * s}; });
      var it = []; m.bd.forEach(function(q){ it.push({z:Math.max(P[q[0]].z, P[q[1]].z) - 0.01, b:q}); }); P.forEach(function(q, j){ it.push({z:q.z, a:q}); }); it.sort(function(p, q){ return p.z - q.z; });
      if (tq.value){ ctx.save(); D.rr(ctx, cx0 + 1, y0 + 1, cw - 2, sh - 2, 12); ctx.clip(); P.forEach(function(q){ if (q.q) D.glow(ctx, q.x, q.y, q.r * 2, q.q < 0 ? "#e0452f" : "#2f7fd1", 0.26); }); ctx.restore(); }
      it.forEach(function(o){ if (o.a) atom3(ctx, o.a.x, o.a.y, o.a.r, o.a.e, o.a.e, Math.max(12, Math.min(20, o.a.r * 0.72))); else { var A = P[o.b[0]], B = P[o.b[1]], pa = m.at[o.b[0]].p, pb = m.at[o.b[1]].p, L3 = Math.hypot(pa[0] - pb[0], pa[1] - pb[1], pa[2] - pb[2]), f0 = RAD[A.e] * 0.9 / L3, f1 = 1 - RAD[B.e] * 0.9 / L3; A = {x:D.lerp(P[o.b[0]].x, P[o.b[1]].x, f0), y:D.lerp(P[o.b[0]].y, P[o.b[1]].y, f0)}; B = {x:D.lerp(P[o.b[0]].x, P[o.b[1]].x, f1), y:D.lerp(P[o.b[0]].y, P[o.b[1]].y, f1)}; var w = sc * 0.13, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ox = -dy / L * w * 0.75, oy = dx / L * w * 0.75; if (o.b[3] === 2){ stick3(ctx, A.x + ox, A.y + oy, B.x + ox, B.y + oy, w * 0.75); stick3(ctx, A.x - ox, A.y - oy, B.x - ox, B.y - oy, w * 0.75); } else stick3(ctx, A.x, A.y, B.x, B.y, w); } });
      /* ---- addition bout à bout ---- */
      var ay = y0 + sh + 10; D.card(ctx, cx0, ay, cw, chH);
      D.T(ctx, "addition bout à bout", cx0 + 14, ay + 16, {s:13, w:800, a:"left"});
      var ch = [[0, 0, 0]], mid = [0, 0, 0]; m.V.forEach(function(v){ var l = ch[ch.length - 1]; ch.push([l[0] + v.v[0], l[1] + v.v[1], l[2] + v.v[2]]); }); for (i = 0; i < 3; i++){ var lo = 1e9, hi = -1e9; ch.forEach(function(q){ lo = Math.min(lo, q[i]); hi = Math.max(hi, q[i]); }); mid[i] = (lo + hi) / 2; }
      var s2 = PD, ox = cx0 + cw / 2, oy = ay + 24 + (chH - 50) / 2, C = ch.map(function(q){ var r = rot3([q[0] - mid[0], q[1] - mid[1], q[2] - mid[2]], a, b); return [ox + r[0] * s2, oy - r[1] * s2]; });
      /* deux vecteurs opposés sur la même droite : on écarte un peu l'aller et le retour pour les voir tous les deux */
      var flat = n === 2 && !pol, nx = 0, ny = 0; if (flat){ var fx0 = C[1][0] - C[0][0], fy0 = C[1][1] - C[0][1], fl = Math.hypot(fx0, fy0) || 1; nx = -fy0 / fl * 7; ny = fx0 / fl * 7; if (ny > 0){ nx = -nx; ny = -ny; } }
      /* échelle : 1 D */
      var xs = cx0 + 16, ys = ay + chH - 16; D.line(ctx, [[xs, ys], [xs + s2, ys]], D.MUT, 2); D.line(ctx, [[xs, ys - 4], [xs, ys + 4]], D.MUT, 2); D.line(ctx, [[xs + s2, ys - 4], [xs + s2, ys + 4]], D.MUT, 2); D.T(ctx, "1 D", xs + s2 + 7, ys, {s:12, w:800, a:"left", c:D.MUT}); D.T(ctx, pick(ctx, ["échelle vraie dans le plan de l'écran", "échelle vraie, plan de l'écran", "échelle vraie"], 11, 700, cw - 66 - s2), cx0 + cw - 14, ys, {s:11, w:700, a:"right", c:D.MUT});
      if (t > K.fly){ ctx.save(); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(C[0][0], C[0][1], 5, 0, 6.2832); ctx.stroke(); ctx.restore(); }
      var redA = null, arr = []; m.V.forEach(function(v, j){
        var A = P[v.a], B = P[v.b], r = rot3(v.v, a, b), dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, mxx = (A.x + B.x) / 2, myy = (A.y + B.y) / 2, pxx = -dy / L, pyy = dx / L; if (pxx * (mxx - ccx) + pyy * (myy - ccy) < -0.5 || (Math.abs(pxx * (mxx - ccx) + pyy * (myy - ccy)) <= 0.5 && pyy > 0)){ pxx = -pxx; pyy = -pyy; }
        var off = sc * 0.13 / 2 + 13, vx = r[0] * PD, vy = -r[1] * PD, tx = mxx + pxx * off - vx / 2, ty = myy + pyy * off - vy / 2, ap = D.clamp((t - K.on - j * 0.12) / 0.3, 0, 1);
        /* deux vecteurs opposés partant du même atome (CO₂) : au-dessus des atomes, écartés de part et d'autre du carbone */
        if (flat && m.V[0].a === m.V[1].a){ var lv = Math.hypot(vx, vy) || 1, rm = Math.max(P[0].r, P[1].r, P[2].r) + 13; if (pyy > 0){ pxx = -pxx; pyy = -pyy; } tx = A.x + pxx * rm + vx / lv * 13; ty = A.y + pyy * rm + vy / lv * 13; }
        arr.push({x:tx, y:ty, vx:vx * D.ease(ap), vy:vy * D.ease(ap), al:ap, r:r, j:j}); });
      arr.forEach(function(q){ var u = D.ease(D.clamp((t - K.fly - q.j * K.d) / (K.d * 0.9), 0, 1)), e = q.j === 1 ? 1 : 0; dip(ctx, q.x, q.y, q.vx, q.vy, D.ORANGE, 3.2, q.al * (u > 0 ? 0.55 : 1));
        if (u > 0){ var X = C[q.j][0] + (flat ? (e ? nx : -nx) * 0.5 : 0), Y = C[q.j][1] + (flat ? (e ? ny : -ny) * 0.5 : 0); dip(ctx, D.lerp(q.x, X, u), D.lerp(q.y, Y, u) - Math.sin(u * Math.PI) * 14, D.lerp(q.vx, q.r[0] * s2, u), D.lerp(q.vy, -q.r[1] * s2, u), D.ORANGE, 3.4, 1); } });
      /* la somme : flèche rouge dans l'addition, puis sur la molécule ; ou retour au départ */
      if (su > 0 && pol){ var e2 = C[n]; if (n > 1) dip(ctx, C[0][0], C[0][1], (e2[0] - C[0][0]) * su, (e2[1] - C[0][1]) * su, D.RED, 4.6, 1); else { var pl = Math.hypot(e2[0] - C[0][0], e2[1] - C[0][1]) || 1, ex9 = -(e2[1] - C[0][1]) / pl * 9, ey9 = (e2[0] - C[0][0]) / pl * 9; dip(ctx, C[0][0] + ex9, C[0][1] + ey9, (e2[0] - C[0][0]) * su, (e2[1] - C[0][1]) * su, D.RED, 4.6, 1); }
        var rs = rot3(m.S, a, b), qx = rs[0] * PD * su, qy = -rs[1] * PD * su, ql = Math.hypot(qx, qy) || 1, sx = cx0 + (mob ? 38 : Math.max(44, cw / 2 - (m.hx + 0.5) * sc - 34)), sy = ccy - qy / 2, nxl = Math.abs(qy / ql) > 0.2 ? -Math.abs(qy / ql) : 0, nyl = qx * qy > 0 ? Math.abs(qx / ql) : -Math.abs(qx / ql); sx = Math.max(cx0 + 38 + Math.max(0, -qx), sx - qx / 2); dip(ctx, sx, sy, qx, qy, D.RED, 5, 1); redA = {x:sx, y:sy, vx:qx, vy:qy}; if (su > 0.4) D.T(ctx, "μ", sx + qx / 2 + nxl * 19, sy + qy / 2 + nyl * 19, {s:17, w:800, c:D.RED, halo:D.dk(ctx) ? null : "rgba(255,255,255,.95)"});
        /* étiquette de la somme : à côté de la flèche rouge, jamais sur un vecteur du trajet */
        if (done){ var txt = "μ = " + fx(m.mu, 2) + " D", tw = D.tagW(ctx, txt, {s:14}), mx = (C[0][0] + e2[0]) / 2, my = (C[0][1] + e2[1]) / 2, seg = [], cand = []; for (i = 0; i < n; i++) seg.push([C[i], C[i + 1]]); seg.push([C[0], e2]);
          [0, -26, 26, -48, 48].forEach(function(dy){ [14, 40, 70, 100].forEach(function(dx){ [1, -1].forEach(function(z){ cand.push([mx + z * (tw / 2 + dx), my + dy]); }); }); });
          var free = function(q){ if (!q || q[0] - tw / 2 < cx0 + 8 || q[0] + tw / 2 > cx0 + cw - 8 || q[1] < ay + 42 || q[1] > ay + chH - 40) return false; return !seg.some(function(z){ for (var f = 0; f <= 1.001; f += 0.05) if (Math.abs(D.lerp(z[0][0], z[1][0], f) - q[0]) < tw / 2 + 7 && Math.abs(D.lerp(z[0][1], z[1][1], f) - q[1]) < 19) return true; return false; }); };
          var ci = st.lab >= 0 && free(cand[st.lab]) ? st.lab : -1; if (ci < 0) for (i = 0; i < cand.length; i++) if (free(cand[i])){ ci = i; break; } st.lab = ci; var lp0 = ci >= 0 ? cand[ci] : [cx0 + cw - 12 - tw / 2, ay + 44]; D.tag(ctx, txt, lp0[0], lp0[1], {s:14, c:D.RED}); } }
      if (su > 0 && !pol){ ctx.save(); ctx.globalAlpha = su; ctx.strokeStyle = D.GREEN; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(C[0][0], C[0][1], 9 + 14 * (1 - su), 0, 6.2832); ctx.stroke(); ctx.restore(); if (done) D.tag(ctx, pick(ctx, ["retour au départ : somme nulle", "somme nulle"], 13, 800, cw - 180), cx0 + cw - 12, ay + 18, {s:13, a:"right", c:D.GREEN}); }
      /* étiquettes δ+ et δ−, vers l'extérieur de la molécule, jamais sur un autre atome */
      if (redA) arr.push(redA);
      if (tq.value){ var used = []; P.slice().sort(function(p, q){ return q.z - p.z; }).forEach(function(q){ if (!q.q) return; var base = Math.atan2(q.y - ccy, q.x - ccx); if (Math.hypot(q.x - ccx, q.y - ccy) < 6) base = Math.PI / 2; var ok = null;
          /* jamais sur une liaison ; si l'atome est entouré, un peu plus loin de lui */
          [[0, 1], [9, 1], [18, 1], [0, 0]].some(function(z){ return [0, 0.4, -0.4, 0.8, -0.8, 1.2, -1.2, 1.6, -1.6, 2, -2, 2.6, -2.6, 3.1].some(function(d){ var X = q.x + Math.cos(base + d) * (q.r + 12 + z[0]), Y = q.y + Math.sin(base + d) * (q.r + 11 + z[0]), bad = (z[1] && m.bd.some(function(o){ var A = P[o[0]], B = P[o[1]], vx = B.x - A.x, vy = B.y - A.y, l2 = vx * vx + vy * vy || 1, f = D.clamp(((X - A.x) * vx + (Y - A.y) * vy) / l2, 0, 1); return Math.hypot(X - A.x - vx * f, Y - A.y - vy * f) < 15; })) || X < cx0 + 14 || X > cx0 + cw - 14 || Y < y0 + 28 || Y > y0 + sh - 10 || P.some(function(o){ return o !== q && Math.hypot(o.x - X, o.y - Y) < o.r + 11; }) || used.some(function(o){ return Math.hypot(o[0] - X, o[1] - Y) < 22; }) || arr.some(function(o){ var L4 = Math.hypot(o.vx, o.vy); if (L4 < 2) return false; var f = D.clamp(((X - o.x) * o.vx + (Y - o.y) * o.vy) / L4 / L4, 0, 1); return Math.hypot(X - o.x - o.vx * f, Y - o.y - o.vy * f) < 13; }); if (!bad){ ok = [X, Y]; return true; } return false; }); });
          if (ok){ used.push(ok); D.T(ctx, q.q < 0 ? "δ−" : "δ+", ok[0], ok[1], {s:15, w:800, c:q.q < 0 ? "#c0321d" : "#1f6fbf", halo:D.dk(ctx) ? null : "rgba(255,255,255,.95)"}); } }); }
      D.T(ctx, m.n, cx0 + 14, y0 + 17, {s:13, w:800, a:"left"}); D.T(ctx, "↻ fais tourner", cx0 + cw - 14, y0 + 17, {s:11, w:700, a:"right", c:D.MUT});
      ro.set(0, done ? (pol ? fx(m.mu, 2) + " D" : "0 D") : "…"); ro.set(1, !done ? "…" : m.exp ? fx(m.exp, 2) + " D" : "0 D"); ro.set(2, done ? (pol ? "oui" : "non") : "…");
      var df = Math.abs(m.mu - m.exp);
      nt.set(!done ? "Chaque flèche va de δ+ vers δ− (l'atome le plus électronégatif) ; sa longueur est proportionnelle au moment de la liaison (même échelle pour toutes les molécules)." : pol ? "Les dipôles de liaison ne se compensent pas : " + fx(m.mu, 2) + " D calculés, " + fx(m.exp, 2) + " D mesurés." + (df > 0.4 ? " L'écart vient du modèle : dipôles supposés indépendants, liaisons C–H prises apolaires." : "") : "Les liaisons " + m.l + " sont polaires, mais leurs vecteurs se compensent par symétrie : la molécule est apolaire.", done && pol && df > 0.4 ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(); st.T += dt; st.t += dt; st.idle += dt; if (!st.drag && tr.value && st.idle > 1.5) st.phi = (st.phi || 0) + dt * 0.55;
      if (demo.on && st.t > cal(MU[st.key]).end + 5.0){ st.step = (st.step + 1) % SEQ.length; ms.set(SEQ[st.step]); go(SEQ[st.step]); }
      render();
    });
    lp.play();
  }
});
