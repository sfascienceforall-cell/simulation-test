/* ---- moteur moléculaire 3D (géométrie calculée ici, dessin en boules et bâtons sur le canevas 2D) ---- */
var M = (function(){
  var M = {}, PI = Math.PI, TET = 109.47;
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a){ return Math.sqrt(dot(a, a)); } function nrm(a){ var l = len(a) || 1; return mul(a, 1 / l); } function mix(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  M.add = add; M.sub = sub; M.mul = mul; M.dot = dot; M.cross = cross; M.len = len; M.nrm = nrm; M.mix = mix;
  /* couleur, rayon dessiné (Å), rayon de contact (Å), mobilité */
  var EL = M.EL = {C:["#5a6577", 0.38, 1.7, 0.35], H:["#eef1f5", 0.25, 1.2, 1], O:["#d63a2f", 0.38, 1.5, 0.3], N:["#3566c4", 0.38, 1.55, 0.3], Cl:["#3f9a55", 0.5, 1.75, 0.12], Br:["#a9502c", 0.54, 1.85, 0.12], B:["#d99a4e", 0.42, 1.7, 0.35], Al:["#9aa3b0", 0.5, 1.8, 0.2], Mg:["#7f9a3c", 0.5, 1.7, 0.2], I:["#7a4fb8", 0.6, 1.98, 0.1], F:["#5f9f3a", 0.38, 1.47, 0.3], S:["#c79a1c", 0.48, 1.8, 0.2]};
  var LB = {"C-H":1.09, "Br-C":1.94, "C-Cl":1.77, "C-I":2.14, "C-F":1.39, "H-O":0.97, "H-N":1.01, "B-C":1.58, "B-H":1.20, "Al-H":1.60, "C-Mg":2.10, "Br-Mg":2.42, "H-H":0.74, "Br-H":1.41, "Mg-O":1.95, "Al-O":1.75};
  /* longueur d'une liaison (Å) : ordre 2 C=O 1,21 ; carboxylate 1,27 ; C–O d'un acide ou d'un ester 1,36 ; d'un alcool 1,43 ; C–N d'un amide 1,33 */
  function blen(m, b){ var w = m.L0 && (m.L0[b[0] + "," + b[1]] || m.L0[b[1] + "," + b[0]]); if (w) return w; var a = m.e[b[0]], c = m.e[b[1]], h0 = m.hy[b[0]] > 116, h1 = m.hy[b[1]] > 116, o = b[2], k = a < c ? a + "-" + c : c + "-" + a, sp2 = a === "C" ? h0 : h1;
    if (k === "C-C") return o >= 2 ? 1.34 : o === 1.5 ? 1.39 : h0 && h1 ? 1.48 : h0 || h1 ? 1.51 : 1.54;
    if (k === "C-O") return o >= 2 ? 1.21 : o === 1.5 ? 1.27 : sp2 ? 1.36 : 1.43;
    if (k === "C-N") return o >= 3 ? 1.16 : sp2 ? 1.33 : 1.47;
    return LB[k] || 1.5; }
  /* ajoute un atome ; renvoie son numéro */
  function at(m, e, p, par, hy, o){ m.e.push(e); m.hy.push(hy || TET); m.P.push(p); var i = m.e.length - 1; if (par != null) m.b.push([par, i, o || 1]); return i; }
  M.atom = at;
  /* distances imposées par la géométrie : longueurs de liaison, angles de valence (distances 1-3), C=C plane (distances 1-4) */
  function cons(m){ var N = m.e.map(function(){ return []; }), C = [], B = {}, L = {}; m.C0 = N;
    m.b.forEach(function(b){ N[b[0]].push(b[1]); N[b[1]].push(b[0]); var l = blen(m, b); B[b[0] + "," + b[1]] = B[b[1] + "," + b[0]] = 1; L[b[0] + "," + b[1]] = L[b[1] + "," + b[0]] = l; C.push([b[0], b[1], l]); });
    function ang(j, i, k){ if (m.ang){ var v = m.ang(j, i, k); if (v) return v; } return m.hy[j]; }
    function d13(j, i, k){ var a = L[j + "," + i], b = L[j + "," + k]; return Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(ang(j, i, k) * PI / 180)); }
    N.forEach(function(Q, j){ for (var a = 0; a < Q.length; a++) for (var b = a + 1; b < Q.length; b++){ var i = Q[a], k = Q[b]; if (B[i + "," + k]) continue; C.push([i, k, d13(j, i, k)]); } });
    m.b.forEach(function(b){ if (b[2] < 1.5) return; var i = b[0], j = b[1], ax = nrm(sub(m.P[j], m.P[i])), l0 = L[i + "," + j];
      N[i].forEach(function(p){ if (p === j) return; N[j].forEach(function(q){ if (q === i || p === q || B[p + "," + q]) return; var a = L[i + "," + p], c = L[j + "," + q], t1 = ang(i, p, j) * PI / 180, t2 = ang(j, q, i) * PI / 180, u = sub(m.P[p], m.P[i]), v = sub(m.P[q], m.P[j]); u = sub(u, mul(ax, dot(u, ax))); v = sub(v, mul(ax, dot(v, ax)));
        var s = dot(u, v) > 0 ? 1 : -1, X = -a * Math.cos(t1) - c * Math.cos(t2) + l0, Y = a * Math.sin(t1) - s * c * Math.sin(t2); C.push([p, q, Math.sqrt(X * X + Y * Y)]); }); }); });
    return C; }
  function proj(C, P, W, n){ for (var it = 0; it < n; it++) for (var k = 0; k < C.length; k++){ var c = C[k], a = P[c[0]], b = P[c[1]], x = b[0] - a[0], y = b[1] - a[1], z = b[2] - a[2], d = Math.sqrt(x * x + y * y + z * z) || 1e-6, wa = W[c[0]], wb = W[c[1]], s = (d - c[2]) / d * (c[3] == null ? 1 : c[3]) / (wa + wb || 1);
      a[0] += x * s * wa; a[1] += y * s * wa; a[2] += z * s * wa; b[0] -= x * s * wb; b[1] -= y * s * wb; b[2] -= z * s * wb; } }
  function mob(m){ return m.e.map(function(e){ return EL[e][3]; }); }
  /* conformation décalée : chaque liaison C–C entre carbones sp³ (hors cycle) tourne du plus petit angle qui met les groupes à 60° ; m.anti = [X, Y] : ces deux atomes à 180° */
  function diedre(P, a, b, c, d){ var u = sub(P[b], P[a]), v = sub(P[c], P[b]), w = sub(P[d], P[c]), n1 = cross(u, v), n2 = cross(v, w); return Math.atan2(dot(cross(n1, n2), nrm(v)), dot(n1, n2)); }
  M.diedre = diedre;
  function decale(m){ var R = m.ring || []; m.b.forEach(function(b){ var i = b[0], j = b[1]; if (m.e[i] !== "C" || m.e[j] !== "C" || b[2] > 1 || m.hy[i] > 112 || m.hy[j] > 112 || (R.indexOf(i) >= 0 && R.indexOf(j) >= 0)) return; var A = M.nb(m, i).filter(function(q){ return q !== j; }), B = M.nb(m, j).filter(function(q){ return q !== i; }); if (A.length < 3 || B.length < 3) return;
      var S = M.side(m, i, j), T = M.side(m, j, i), w = diedre(m.P, A[0], i, j, B[0]), q = PI * 2 / 3, r = ((w % q) + q) % q; w = PI / 3 - r;
      if (S.length <= T.length) M.turn(m.P, S.filter(function(x){ return x !== j; }), i, j, w); else M.turn(m.P, T.filter(function(x){ return x !== i; }), i, j, -w); }); }
  /* met la molécule en forme : les atomes non liés s'écartent un peu (conformation décalée), puis les distances imposées sont rétablies */
  function relax(m, n){     var C = cons(m), P = m.P, W = mob(m), N = m.C0, Q = [], i, j; n = n == null ? 260 : n;
    for (i = 0; i < P.length; i++){ var D = {}, F = [i], d = 0; D[i] = 0; while (F.length){ d++; var G = []; F.forEach(function(x){ N[x].forEach(function(y){ if (D[y] == null){ D[y] = d; G.push(y); } }); }); F = G; } for (j in D) if (+j > i && D[j] >= 3) Q.push([i, +j, (EL[m.e[i]][2] + EL[m.e[j]][2]) * (D[j] === 3 ? 1.22 : 1.05)]); }
    for (var it = 0; it < n; it++){ var k = 0.12 * (1 - it / n) + 0.01; Q.forEach(function(q){ var a = P[q[0]], b = P[q[1]], v = sub(b, a), d = len(v) || 1e-6; if (d >= q[2]) return; var s = k * (q[2] - d) / d / (W[q[0]] + W[q[1]]); P[q[0]] = add(a, mul(v, -s * W[q[0]])); P[q[1]] = add(b, mul(v, s * W[q[1]])); }); proj(C, P, W, 3); }
    proj(C, P, W, 160); m.C = C; if (n) decale(m); return m; }
  M.relax = relax; M.proj = proj; M.mob = mob;
  M.nb = function(m, i){ var r = []; m.b.forEach(function(b){ if (b[0] === i) r.push(b[1]); else if (b[1] === i) r.push(b[0]); }); return r; };
  /* normale au plan des trois premiers voisins de l'atome i, du côté de la direction d */
  M.norm = function(m, i, d){ var N = M.nb(m, i).slice(0, 3).map(function(j){ return m.P[j]; }), n = N.length > 2 ? nrm(cross(sub(N[1], N[0]), sub(N[2], N[0]))) : [0, 1, 0]; return dot(n, d || [0, 1, 0]) < 0 ? mul(n, -1) : n; };
  /* fait tourner une partie de la molécule (set) autour de l'axe p → q */
  M.turn = function(P, set, p, q, w){ var o = P[p], k = nrm(sub(P[q], o)), c = Math.cos(w), s = Math.sin(w); set.forEach(function(i){ var v = sub(P[i], o); P[i] = add(o, add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c)))); }); };
  /* atomes du côté de j quand on coupe la liaison i-j */
  M.side = function(m, i, j){ var S = {}, F = [j]; S[i] = 2; S[j] = 1; while (F.length){ var x = F.pop(); M.nb(m, x).forEach(function(y){ if (!S[y]){ S[y] = 1; F.push(y); } }); } return Object.keys(S).filter(function(q){ return S[q] === 1; }).map(Number); };
  M.clone = function(m){ return {e:m.e.slice(), hy:m.hy.slice(), P:m.P.map(function(p){ return p.slice(); }), b:m.b.map(function(b){ return b.slice(); }), C:m.C, ch:Object.assign({}, m.ch), orb:Object.assign({}, m.orb), al:Object.assign({}, m.al || {}), lp:m.lp ? Object.assign({}, m.lp) : null, ring:m.ring}; };
  return M;
})();
