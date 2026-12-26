/* ---- moteur moléculaire 3D (géométrie calculée ici, dessin en boules et bâtons sur le canevas 2D) ---- */
var M = (function(){
  var M = {}, PI = Math.PI, TET = 109.47;
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function dot(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; } function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function len(a){ return Math.sqrt(dot(a, a)); } function nrm(a){ var l = len(a) || 1; return mul(a, 1 / l); } function mix(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; }
  M.add = add; M.sub = sub; M.mul = mul; M.dot = dot; M.cross = cross; M.len = len; M.nrm = nrm; M.mix = mix;
  /* couleur, rayon dessiné (Å), rayon de contact (Å), mobilité */
  var EL = M.EL = {C:["#5a6577", 0.38, 1.7, 0.35], H:["#eef1f5", 0.25, 1.2, 1], O:["#d63a2f", 0.38, 1.5, 0.3], Br:["#a9502c", 0.54, 1.85, 0.12], I:["#7b3fa8", 0.6, 1.98, 0.1], B:["#d99a4e", 0.42, 1.7, 0.35], Hg:["#8f9bab", 0.56, 1.6, 0.08], Os:["#4b8a8f", 0.56, 1.6, 0.08], Pd:["#b4bdc9", 1.3, 1.6, 0]};
  var LB = {"C-C":1.54, "C-H":1.09, "Br-C":1.94, "C-O":1.43, "H-O":0.96, "B-C":1.58, "B-H":1.19, "C-Hg":2.08, "Hg-O":2.05, "C-I":2.14, "Br-Br":2.28, "Br-H":1.41, "H-H":0.74, "O-Os":1.9, "I-I":2.67, "H-Pd":1.7};
  function blen(m, b){ var a = m.e[b[0]], c = m.e[b[1]], h0 = m.hy[b[0]] > 116, h1 = m.hy[b[1]] > 116, L = LB[a < c ? a + "-" + c : c + "-" + a] || 1.5;
    if (a === "C" && c === "C") L = b[2] >= 2 ? 1.34 : b[2] === 1.5 ? 1.39 : h0 && h1 ? 1.47 : h0 || h1 ? 1.50 : 1.54;
    if (b[2] === 2 && (a === "Os" || c === "Os")) L = 1.71;
    if (m.pont != null && (b[0] === m.pont || b[1] === m.pont)) L += 0.14; return L; }
  /* ajoute un atome ; renvoie son numéro */
  function at(m, e, p, par, hy, o){ m.e.push(e); m.hy.push(hy || TET); m.P.push(p); var i = m.e.length - 1; if (par != null) m.b.push([par, i, o || 1]); return i; }
  M.atom = at;
  /* groupe R au bout d'une direction d ; ref = direction d'où l'on compte la torsion (le premier enfant est à l'opposé) */
  var KID = {Me:["H", "H", "H"], Et:["Me", "H", "H"], iPr:["H", "Me", "Me"], tBu:["Me", "Me", "Me"]};
  function grow(m, par, d, ref, g){ if (g === "H") return at(m, "H", add(m.P[par], mul(d, 1.09)), par); var i = at(m, "C", add(m.P[par], mul(d, 1.52)), par), e1 = nrm(sub(ref, mul(d, dot(ref, d)))), e2 = cross(d, e1);
    KID[g].forEach(function(q, j){ var f = [PI, PI / 3, -PI / 3][j]; grow(m, i, add(mul(d, 1 / 3), mul(add(mul(e1, Math.cos(f)), mul(e2, Math.sin(f))), 0.9428)), mul(d, -1), q); }); return i; }
  /* distances imposées par la géométrie : longueurs de liaison, angles de valence (distances 1-3), C=C plane (distances 1-4) */
  function cons(m){ var N = m.e.map(function(){ return []; }), C = [], B = {}, L = {}; m.C0 = N;
    m.b.forEach(function(b){ N[b[0]].push(b[1]); N[b[1]].push(b[0]); var l = blen(m, b); B[b[0] + "," + b[1]] = B[b[1] + "," + b[0]] = 1; L[b[0] + "," + b[1]] = L[b[1] + "," + b[0]] = l; C.push([b[0], b[1], l]); });
    function ang(j, i, k){ if (m.ang){ var v = m.ang(j, i, k); if (v) return v; } return m.hy[j]; }
    function d13(j, i, k){ var a = L[j + "," + i], b = L[j + "," + k]; return Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(ang(j, i, k) * PI / 180)); }
    N.forEach(function(Q, j){ for (var a = 0; a < Q.length; a++) for (var b = a + 1; b < Q.length; b++){ var i = Q[a], k = Q[b]; if (B[i + "," + k] || i === m.pont || k === m.pont || j === m.pont) continue; C.push([i, k, d13(j, i, k)]); } });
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
      var S = M.side(m, i, j), T = M.side(m, j, i), g = S.length <= T.length, w; function lourd(L){ return m.n0 && L.some(function(q){ return q >= m.n0 && m.e[q] !== "H"; }); } if (i < 2 && j < 2 && lourd(S) !== lourd(T)) g = !lourd(S);   /* on tourne le côté qui ne porte pas le groupe ajouté */ if (m.anti && i < 2 && j < 2){ w = diedre(m.P, m.anti[0], i, j, m.anti[1]); if (M.nb(m, i).indexOf(m.anti[0]) < 0) w = diedre(m.P, m.anti[1], i, j, m.anti[0]); w = PI - w; } else { w = diedre(m.P, A[0], i, j, B[0]); var q = PI * 2 / 3, r = ((w % q) + q) % q; w = PI / 3 - r; }
      if (g) M.turn(m.P, S.filter(function(x){ return x !== j; }), i, j, w); else M.turn(m.P, T.filter(function(x){ return x !== i; }), i, j, -w); }); }
  /* met la molécule en forme : les atomes non liés s'écartent un peu (conformation décalée), puis les distances imposées sont rétablies */
  function relax(m, n){ if (m.ring && m.hy[0] < 112 && m.hy[1] < 112 && !m.chaise){ m.chaise = 1; [[1, 0.35], [0, -0.35], [m.ring[2], -0.2], [m.ring[5], 0.2]].forEach(function(z){ [z[0]].concat(M.nb(m, z[0]).filter(function(j){ return m.ring.indexOf(j) < 0; })).forEach(function(j){ m.P[j][1] += z[1] * m.hel; }); }); }   /* la chaise part du bon côté du demi-siège */
    var C = cons(m), P = m.P, W = mob(m), N = m.C0, Q = [], i, j; n = n == null ? 260 : n;
    for (i = 0; i < P.length; i++){ var D = {}, F = [i], d = 0; D[i] = 0; while (F.length){ d++; var G = []; F.forEach(function(x){ N[x].forEach(function(y){ if (D[y] == null){ D[y] = d; G.push(y); } }); }); F = G; } for (j in D) if (+j > i && D[j] >= 3) Q.push([i, +j, (EL[m.e[i]][2] + EL[m.e[j]][2]) * (D[j] === 3 ? 1.22 : 1.05)]); }
    for (var it = 0; it < n; it++){ var k = 0.12 * (1 - it / n) + 0.01; Q.forEach(function(q){ var a = P[q[0]], b = P[q[1]], v = sub(b, a), d = len(v) || 1e-6; if (d >= q[2]) return; var s = k * (q[2] - d) / d / (W[q[0]] + W[q[1]]); P[q[0]] = add(a, mul(v, -s * W[q[0]])); P[q[1]] = add(b, mul(v, s * W[q[1]])); }); proj(C, P, W, 3); }
    proj(C, P, W, 160); m.C = C; if (n) decale(m); return m; }
  M.relax = relax; M.proj = proj; M.mob = mob;
  M.nb = function(m, i){ var r = []; m.b.forEach(function(b){ if (b[0] === i) r.push(b[1]); else if (b[1] === i) r.push(b[0]); }); return r; };
  /* normale au plan des voisins d'un atome trigonal, orientée vers +y (s = 1) ou −y (s = −1) */
  M.norm = function(m, i, s){ var N = M.nb(m, i).filter(function(j){ return j !== m.pont; }).slice(0, 3).map(function(j){ return m.P[j]; }), n = N.length > 2 ? nrm(cross(sub(N[1], N[0]), sub(N[2], N[0]))) : [0, 1, 0]; return mul(n, (n[1] < 0 ? -1 : 1) * (s || 1)); };
  /* fait tourner une partie de la molécule (set) autour de l'axe p → q */
  M.turn = function(P, set, p, q, w){ var o = P[p], k = nrm(sub(P[q], o)), c = Math.cos(w), s = Math.sin(w); set.forEach(function(i){ var v = sub(P[i], o); P[i] = add(o, add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c)))); }); };
  /* atomes du côté de j quand on coupe la liaison i-j */
  M.side = function(m, i, j){ var S = {}, F = [j]; S[i] = 2; S[j] = 1; while (F.length){ var x = F.pop(); M.nb(m, x).forEach(function(y){ if (!S[y]){ S[y] = 1; F.push(y); } }); } return Object.keys(S).filter(function(q){ return S[q] === 1; }).map(Number); };
  /* ---- alcènes : Ca à gauche, Cb à droite (Cb est le plus substitué), plan de la double liaison = xz, faces = +y et −y ---- */
  var AL = M.AL = {
    et:{n:"éthène", a:["H", "H"], b:["H", "H"], num:["C1", "C2"]}, pr:{n:"propène", a:["H", "H"], b:["Me", "H"], num:["C1", "C2"]}, b1:{n:"but-1-ène", a:["H", "H"], b:["Et", "H"], num:["C1", "C2"]},
    ib:{n:"2-méthylpropène", a:["H", "H"], b:["Me", "Me"], num:["C1", "C2"]}, mb2:{n:"2-méthylbut-2-ène", a:["Me", "H"], b:["Me", "Me"], num:["C3", "C2"]}, mb1:{n:"3-méthylbut-1-ène", a:["H", "H"], b:["iPr", "H"], num:["C1", "C2"]},
    dmb:{n:"3,3-diméthylbut-1-ène", a:["H", "H"], b:["tBu", "H"], num:["C1", "C2"]}, cb2:{n:"cis-but-2-ène", a:["H", "Me"], b:["H", "Me"], num:["C2", "C3"]}, tb2:{n:"trans-but-2-ène", a:["H", "Me"], b:["Me", "H"], num:["C2", "C3"]},
    dm2:{n:"2,3-diméthylbut-2-ène", a:["Me", "Me"], b:["Me", "Me"], num:["C2", "C3"]}, ch:{n:"cyclohexène", ring:1, a:["H", ""], b:["H", ""], num:["C1", "C2"]}, mch:{n:"1-méthylcyclohexène", ring:1, a:["H", ""], b:["Me", ""], num:["C2", "C1"]},
    d13:{n:"cyclohexa-1,3-diène", ring:1, di:3, a:["H", ""], b:["H", ""], num:["C1", "C2"]}, d14:{n:"cyclohexa-1,4-diène", ring:1, di:4, a:["H", ""], b:["H", ""], num:["C1", "C2"]}, bz:{n:"benzène", ring:1, di:6, a:["H", ""], b:["H", ""], num:["C1", "C2"]}
  };
  M.alk = function(id, hel, ang){ var s = AL[id], m = {e:[], hy:[], P:[], b:[], ch:{}, orb:{pi:1}, id:id}, i, X = [1, 0, 0]; at(m, "C", [-0.67, 0, 0], null, 120); at(m, "C", [0.67, 0, 0], 0, 120, s.di === 6 ? 1.5 : 2); if (ang) m.ang = ang;
    [[0, -1, s.a], [1, 1, s.b]].forEach(function(q){ [1, -1].forEach(function(z, j){ var g = q[2][j]; if (g) grow(m, q[0], [q[1] * 0.5, 0, z * 0.866], [-q[1], 0, 0], g); }); });
    if (s.ring){ var h = (hel || 1) * 0.34, sp = {3:[4, 5], 4:[3, 6].slice(0, 0), 6:[3, 4, 5, 6]}, R = [[1.5, 0, -1.3], [0.76, h, -2.55], [-0.76, -h, -2.55], [-1.5, 0, -1.3]], p = 1, ix = []; if (s.di) h = 0;
      R.forEach(function(r, j){ var pl = s.di === 6 || (s.di === 3 && j < 2) || (s.di === 4 && (j === 1 || j === 2)); if (s.di === 6) r = [[1.4, 0, -1.2], [0.7, 0, -2.4], [-0.7, 0, -2.4], [-1.4, 0, -1.2]][j]; if (s.di && s.di !== 6) r = [r[0], s.di === 3 && j > 1 ? (j === 2 ? 0.3 : 0.1) : 0, r[2]]; p = at(m, "C", r, p, pl ? 120 : 111, s.di === 6 ? 1.5 : (s.di === 3 && j === 1) || (s.di === 4 && j === 2) ? 2 : 1); ix.push(p); }); m.b.push([p, 0, s.di === 6 ? 1.5 : 1]); m.ring = [0, 1].concat(ix); m.hel = hel || 1; if (s.di !== 6) m.ang = function(j, i, k){ var R = this.ring, a = R.indexOf(i) >= 0 && R.indexOf(k) >= 0; return this.hy[j] > 119.5 && R.indexOf(j) >= 0 ? (a ? 123 : 118.5) : 0; };   /* C=C dans un cycle à six : angle interne ≈ 123° */
      ix.forEach(function(q){ var N = M.nb(m, q).filter(function(z){ return m.e[z] === "C"; }), out = nrm(sub(m.P[q], mul(add(m.P[N[0]], m.P[N[1]]), 0.5))); if (m.hy[q] > 116) at(m, "H", add(m.P[q], mul(out, 1.09)), q); else [1, -1].forEach(function(z){ at(m, "H", add(m.P[q], add(mul(out, 0.6), [0, z * 0.9, 0])), q); }); }); }
    m.n0 = m.e.length; relax(m, s.ring ? 200 : 260); m.ca = 0; m.cb = 1; if (id === "mb1" || id === "dmb"){ m.c3 = M.nb(m, 1).filter(function(q){ return q > 1 && m.e[q] === "C"; })[0]; } return m; };
  M.clone = function(m){ return {e:m.e.slice(), hy:m.hy.slice(), P:m.P.map(function(p){ return p.slice(); }), b:m.b.map(function(b){ return b.slice(); }), C:m.C, pont:m.pont, ch:Object.assign({}, m.ch), orb:Object.assign({}, m.orb), al:Object.assign({}, m.al || {}), lp:m.lp ? Object.assign({}, m.lp) : null, ring:m.ring}; };
  return M;
})();
