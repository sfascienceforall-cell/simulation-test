var X = window.UCD, D = X.D;
/* petites entités dessinées en boules : ion avec sa charge, ammoniac, ion H⁺, anions polyatomiques */
var EC = {Ag:"#9fabba", Cl:"#2fa84f", Br:"#b0482f", I:"#7b3fa8", N:"#2f5fd0", H:"#eef1f5", O:"#d63a2f", C:"#4b5563", Ca:"#e0962a", Mg:"#5aa88a"};
function boule(ctx, x, y, r, col, t, ts, tc){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); }
/* entités = listes de boules [dx, dy, rayon, couleur, charge, corps, couleur du texte] : les mêmes listes servent à dessiner et à écarter les entités */
function trace(ctx, x, y, P, k){ k = k == null ? 1 : k; if (k <= 0.02) return; P.forEach(function(p){ boule(ctx, x + p[0] * k, y + p[1] * k, p[2] * k, p[3], k > 0.7 ? p[4] : null, p[5], p[6]); }); }
/* NH₃ : l'azote tourné vers l'angle a (doublet), trois H de l'autre côté */
function nh3P(x, y, r, a){ var L = []; for (var i = -1; i <= 1; i++){ var b = a + Math.PI + i * 0.95; L.push([x + Math.cos(b) * r * 1.25, y + Math.sin(b) * r * 1.25, r * 0.55, EC.H]); } L.push([x, y, r, EC.N]); return L; }
/* anions ; h = nombre de H⁺ captés ; OH⁻ : un seul ion (il en part deux par cation) */
function anionP(k, r, h){
  if (k === "Cl" || k === "Br" || k === "I") return [[0, 0, r, EC[k], "−", 13]];
  if (k === "OH"){ var L = [[r * 0.62, r * 0.42, r * 0.44, EC.H]]; if (h) L.push([-r * 0.62, r * 0.42, r * 0.44, EC.H]); L.push([0, 0, r * 0.7, EC.O]); return L; }
  r *= k === "CO3" ? 0.95 : 0.84; var O = k === "CO3" ? [[0, -0.75], [0.7, 0.42], [-0.7, 0.42]] : [[-0.95, -0.5], [-0.95, 0.5], [0.95, -0.5], [0.95, 0.5]], C = k === "CO3" ? [[0, 0]] : [[-0.36, 0], [0.36, 0]], Q = [];
  C.forEach(function(p){ Q.push([p[0] * r, p[1] * r, r * 0.42, EC.C]); }); O.forEach(function(p){ Q.push([p[0] * r, p[1] * r, r * 0.44, EC.O]); });
  var HP = k === "CO3" ? [[0.42, -1.12], [1.22, 0.62]] : [[-1.38, -0.8], [1.38, 0.8]]; for (var i = 0; i < h; i++) Q.push([HP[i][0] * r, HP[i][1] * r, r * 0.36, EC.H]); return Q;
}
function hpP(r){ return [[0, 0, r, EC.H, "+", 11, "#13233a"]]; }
/* loupe sur la surface du solide : 6 paires cation-anion (2 rangées) ; f = fraction dissoute (0 à 1) ; o = {cat, ct, k (anion), mode "lig" (2 NH₃ sur le cation) ou "ac" (H⁺ sur l'anion), nh(j) = H⁺ captés, free = réactifs libres visibles, mem = positions de l'image précédente, st = objet où les ranger}.
   Chaque entité a sa place et y glisse ; X.sep garde 2 px au moins entre deux entités, même en mouvement. */
var LSC = [[-0.10, -0.74], [-0.50, -0.42], [0.50, -0.42], [-0.30, -0.10], [0.60, -0.10], [-0.10, 0.22]], LSA = [[0.42, -0.72], [0.0, -0.42], [-0.78, -0.10], [0.16, -0.10], [-0.58, 0.22], [0.44, 0.22]], LYS = [0.11, 0.11, 0.11, 0.33, 0.33, 0.33, 0.66];
function surface(ctx, x, y, r, f, T, o){
  var p = r * 0.243, poly = !/^(Cl|Br|I)$/.test(o.k), ag = r * 0.089, an = r * (o.k === "OH" ? 0.071 : poly ? 0.106 : 0.113), rn = r * 0.064, rh = r * 0.056, n = 6, E = [], j, q, lig = o.mode === "lig", OH = o.k === "OH", M = o.mem || {}, M2 = {}, dt = D.clamp(T - (M.T == null ? T : M.T), 0, 0.1), kr = 1 - Math.exp(-9 * dt);
  function lat(row, c){ return [x + (c - 2.5) * p + Math.sin(T * 5.1 + 2.3 * row + 1.7 * c) * r * 0.004, y + r * (0.385 + row * 0.235) + Math.cos(T * 4.7 + 1.9 * row + 2.9 * c) * r * 0.004]; }
  function w(i){ return [Math.sin(T * 0.9 + i * 2.3) * r * 0.014, Math.cos(T * 0.8 + i * 1.7) * r * 0.014]; }
  function at(s, i){ var a = w(i); return [x + s[0] * r + a[0], y + s[1] * r + a[1]]; }
  function mix(a, b, e){ return [D.lerp(a[0], b[0], e), D.lerp(a[1], b[1], e)]; }
  function put(id, P, a, m, k){ if (k == null || k > 0.55) E.push({id:id, x:a[0], y:a[1], c:k == null ? P : P.map(function(z){ return [z[0] * k, z[1] * k, z[2] * k, z[3], k > 0.7 ? z[4] : null, z[5], z[6]]; }), m:m}); }
  function pos(id, a){ var q = M[id]; return q ? [D.lerp(q[0], a[0], kr), D.lerp(q[1], a[1], kr)] : a; }
  function wait(j, s){ return at([s * (j > 5 ? 0.27 : 0.38), LYS[Math.min(j, 6)] - 0.03], 30 + s); }
  var catP = [[0, 0, ag, o.cat, o.ct || "+", o.ct === "2+" ? 11 : 12]], cur = 0, dc = 0;
  for (j = 0; j < n; j++){
    var d = D.clamp((n * f - j - 0.1) / 0.8, 0, 1), row = j < 3 ? 0 : 1, c0 = 2 * [1, 0, 2][j % 3], sw = row, cp = lat(row, c0 + (sw ? 1 : 0)), ap = lat(row, c0 + (sw ? 0 : 1)); if (d >= 1) cur = j + 1; else if (d > 0) dc = d;
    if (d <= 0){ put("c" + j, catP, cp, 0); if (OH) [-1, 1].forEach(function(s){ put("a" + j + s, anionP("OH", an, 0), [ap[0], ap[1] + s * an * 0.98], 0); }); else put("a" + j, anionP(o.k, an, 0), ap, 0); continue; }
    /* la paire se détache, monte au-dessus du solide ; le réactif la rejoint ; elle gagne sa place */
    var e1 = D.ease(X.u(d, 0, 0.35)), kk = D.ease(X.u(d, 0.15, 0.55)), e2 = D.ease(X.u(d, 0.5, 1)), stC = [cp[0], y + LYS[j] * r], stA = [ap[0], y + (LYS[j] - 0.04) * r], C = mix(mix(cp, stC, e1), at(LSC[j], 2 * j), e2), A = mix(mix(ap, stA, e1), at(LSA[j], 2 * j + 1), e2);
    if (lig){ var P = [], b = ag + r * 0.076; C = pos("c" + j, C); [-1, 1].forEach(function(s){ var W = wait(j, s), tx = D.lerp(W[0] - C[0], s * b, kk), ty = D.lerp(W[1] - C[1], 0, kk) - Math.sin(Math.PI * kk) * r * 0.2; P = P.concat(nh3P(tx, ty, rn, s > 0 ? Math.PI : 0)); }); put("c" + j, P.concat(catP), C, 1); put("a" + j, anionP(o.k, an, 0), pos("a" + j, A), 1); }
    else { put("c" + j, catP, pos("c" + j, C), 1); var h = o.nh(j);
      if (OH) [-1, 1].forEach(function(s, i){ var L = anionP("OH", an, h && kk >= 1 ? 1 : 0), a2 = pos("a" + j + s, [A[0] + s * an * D.lerp(0, 1.45, e1), A[1] + s * an * D.lerp(0.98, 0.35, e1)]); if (h && kk < 1){ var W = wait(j, s); L = L.concat([[D.lerp(W[0] - a2[0], -an * 0.62, kk), D.lerp(W[1] - a2[1], an * 0.42, kk), D.lerp(rh, an * 0.44, kk), EC.H]]); } put("a" + j + s, L, a2, 1); });
      else { A = pos("a" + j, A); var L2 = anionP(o.k, an, h), nb = L2.length - h; for (q = 0; q < h; q++) if (kk < 1){ var W2 = wait(j, q ? 1 : -1), z = L2[nb + q]; L2[nb + q] = [D.lerp(W2[0] - A[0], z[0], kk), D.lerp(W2[1] - A[1], z[1], kk), D.lerp(rh, z[2], kk), EC.H]; } put("a" + j, L2, A, 1); } }
  }
  /* réactifs libres : deux attendent près de la surface (relayés quand ils sont captés), les autres dans les places encore vides du haut */
  if (o.free > 0){ var nx = Math.min(n, cur + 1), us = lig ? 2 : dc > 0 ? o.nh(cur) : 0;
    [-1, 1].forEach(function(s, i){ var used = dc > 0 && i < us, a = used || dc >= 1 ? wait(nx, s) : mix(wait(cur, s), wait(nx, s), D.ease(X.u(dc, 0.6, 1))), kz = used ? D.ease(X.u(dc, 0.7, 1)) : 1; id = "w" + i + (used ? nx : cur); if (!(o.free === 1 && i)) put(id, lig ? nh3P(0, 0, rn, T * 0.5 + 2 * i) : hpP(rh), pos(id, a), 1, kz); });
    var ex = [[2, LSC[2]], [1, LSC[1]], [0, LSC[0]], [1, LSA[1]]]; for (q = 0; q < Math.min(4, o.free - 2); q++) put("x" + q, lig ? nh3P(0, 0, rn, T * 0.4 + q * 1.7) : hpP(rh), pos("x" + q, at(ex[q][1], 40 + q)), 1, D.clamp((ex[q][0] - n * f - 0.1) / 0.15, 0, 1)); }
  X.sep(E, 2.6, 40, X.inDisk(x, y, r - 3.5));
  E.forEach(function(e){ trace(ctx, e.x, e.y, e.c); M2[e.id] = [e.x, e.y]; }); M2.T = T; if (o.st) o.st.mem = M2;
  return E;
}
/* légende sous une loupe : entrées [texte, boules, demi-largeur] réparties en lignes centrées, largeur mw au plus (mw0 pour la première) ; renvoie le nombre de lignes */
function legende(ctx, G, x, y, mw, dy, mob, mw0){ var s = mob ? 12.5 : 13, gp = mob ? 8 : 11, L = [[]], w = 0; function wd(q){ return q[2] * 2 + 4 + D.tw(ctx, q[0], s, 700); }
  G.forEach(function(q){ var z = wd(q); if (w && w + gp + z > (L.length === 1 && mw0 || mw)){ L.push([]); w = 0; } L[L.length - 1].push(q); w += (w ? gp : 0) + z; });
  L.forEach(function(R, i){ var tot = R.reduce(function(v, q){ return v + wd(q) + gp; }, -gp), xx = x - tot / 2; R.forEach(function(q){ trace(ctx, xx + q[2], y + i * dy, q[1]); D.T(ctx, q[0], xx + q[2] * 2 + 4, y + i * dy, {s:s, w:700, c:D.INK, a:"left"}); xx += wd(q) + gp; }); }); return L.length; }
/* bécher incliné autour de son bec (px, py) : ang en radians vers la droite ; f = volume restant / volume du bécher ; renvoie le niveau (y) */
function bInc(px, py, w, h, ang, f){ var co = Math.cos(ang), si = Math.sin(ang), Q = [[0, 0], [w, 0], [w, h], [0, h]].map(function(q){ return [px + co * (q[0] - w) - si * q[1], py + si * (q[0] - w) + co * q[1]]; }), lo = Math.min.apply(null, Q.map(function(q){ return q[1]; })), hi = Math.max.apply(null, Q.map(function(q){ return q[1]; })), i, m;
  function area(y){ var R = [], j; for (j = 0; j < 4; j++){ var a = Q[j], b = Q[(j + 1) % 4], ia = a[1] >= y, ib = b[1] >= y; if (ia) R.push(a); if (ia !== ib){ var u = (y - a[1]) / (b[1] - a[1]); R.push([a[0] + u * (b[0] - a[0]), y]); } } var s = 0; for (j = 0; j < R.length; j++){ var c = R[j], d = R[(j + 1) % R.length]; s += c[0] * d[1] - d[0] * c[1]; } return Math.abs(s) / 2; }
  for (i = 0; i < 26; i++){ m = (lo + hi) / 2; if (area(m) > f * w * h) lo = m; else hi = m; } return (lo + hi) / 2; }
/* angle auquel le liquide atteint le bec */
function angBec(w, h, f){ var a = 0, b = 1.75, i, m; for (i = 0; i < 24; i++){ m = (a + b) / 2; if (bInc(0, 0, w, h, m, f) > 0.5) a = m; else b = m; } return (a + b) / 2; }
function becher2(ctx, px, py, w, h, ang, f, col, dots){ var dk = D.dk(ctx), ly = f > 0.002 ? bInc(px, py, w, h, ang, f) : 1e4, co = Math.cos(ang), si = Math.sin(ang);
  function path(){ ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, h - 8); ctx.quadraticCurveTo(0, h, 8, h); ctx.lineTo(w - 8, h); ctx.quadraticCurveTo(w, h, w, h - 8); ctx.lineTo(w, 0); }
  D.raw(ctx, function(){ ctx.save(); ctx.translate(px, py); ctx.rotate(ang); ctx.translate(-w, 0); ctx.save(); path(); ctx.closePath(); ctx.clip();
    ctx.fillStyle = D.lin(ctx, 0, 0, w, 0, dk ? [[0, "rgba(160,190,230,.14)"], [0.5, "rgba(160,190,230,.05)"], [1, "rgba(160,190,230,.14)"]] : [[0, "rgba(206,220,236,.6)"], [0.5, "rgba(250,252,255,.35)"], [1, "rgba(206,220,236,.6)"]]); ctx.fillRect(0, 0, w, h);
    ctx.translate(w, 0); ctx.rotate(-ang); ctx.translate(-px, -py); if (ly < 9e3){ ctx.fillStyle = col; ctx.fillRect(px - 400, ly, 800, 800); ctx.fillStyle = dk ? "rgba(230,240,255,.35)" : "rgba(255,255,255,.85)"; ctx.fillRect(px - 400, ly - 0.5, 800, 1.6); }
    ctx.restore(); path(); ctx.moveTo(w, 0); ctx.lineTo(w + 5, -3); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; ctx.stroke();
    ctx.strokeStyle = dk ? "rgba(200,215,235,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; for (var i = 1; i <= 4; i++){ ctx.beginPath(); ctx.moveTo(6, h * i / 5); ctx.lineTo(i % 2 ? 12 : 17, h * i / 5); ctx.stroke(); } ctx.restore(); });
  /* ions du liquide, sur une grille lâche liée au bécher : deux ions ne se touchent jamais */
  if (dots){ var nc = Math.floor((w - 16) / 15), nl = Math.floor((h - 12) / 15), nb = 0, pas = 11; while (pas < 200 && (function(a, b){ while (b){ var z = a % b; a = b; b = z; } return a; })(pas, nc * nl) > 1) pas += 2; for (var j = 0; j < nc * nl && nb < dots.n; j++){ var q = (j * pas + 3) % (nc * nl), lx = 8 + (q % nc + 0.5) * (w - 16) / nc + (X.hs(q, 5) - 0.5) * 3, lz = h - 9 - Math.floor(q / nc) * 15 - 3 * X.hs(q, 6), wx = px + co * (lx - w) - si * lz, wy = py + si * (lx - w) + co * lz; if (wy > ly + 6){ boule(ctx, wx, wy, 4.8, dots.col); nb++; } } }
  return ly; }
