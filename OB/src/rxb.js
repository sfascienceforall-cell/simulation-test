/* ---- suites d’images clés : suites d'images clés {positions, liaisons, charges}, interpolées à l'écran en gardant les longueurs de liaison ---- */
(function(){
  var PI = Math.PI, TET = 109.47, add = M.add, sub = M.sub, mul = M.mul, nrm = M.nrm, dot = M.dot, cross = M.cross, HY = {t:TET, s:120, l:180};
  function snap(q, m, k){ var f = M.clone(m); f.k = k; if (!f.C) f.C = []; q.F.push(f); return f; }
  function rmb(m, i, j){ m.b = m.b.filter(function(b){ return !((b[0] === i && b[1] === j) || (b[0] === j && b[1] === i)); }); }
  function ord(m, i, j, o){ m.b.forEach(function(b){ if ((b[0] === i && b[1] === j) || (b[0] === j && b[1] === i)) b[2] = o; }); }
  function dirv(m, i, j){ return nrm(sub(m.P[j], m.P[i])); }
  function up(m, i, d, L){ return add(m.P[i], mul(d, L)); }
  function perp(d){ var r = Math.abs(d[2]) < 0.8 ? [0, 0, 1] : [1, 0, 0]; return nrm(sub(r, mul(d, dot(r, d)))); }
  function setal(m, L, a){ L.forEach(function(i){ m.al[i] = a; }); }
  function seal(q, m){ q.e = m.e.slice(); q.F.forEach(function(f){ f.ca = 0; }); return q; }
  /* molécule à partir des géométries de départ */
  M.de = function(g){ var e = g.e.split(" "), m = {e:e, hy:g.h.split("").map(function(c){ return HY[c]; }), P:[], b:[], ch:{}, orb:{}, al:{}, n0:e.length}, i; for (i = 0; i < e.length; i++) m.P.push([g.p[3 * i] / 100, g.p[3 * i + 1] / 100, g.p[3 * i + 2] / 100]); for (i = 0; i < g.b.length; i += 3) m.b.push([g.b[i], g.b[i + 1], g.b[i + 2]]); return m; };
  /* état immobile (une seule image) à partir d'une molécule */
  M.fixe = function(m){ if (!m.C) m.C = []; return {q:{e:m.e, F:[m]}, P:m.P, A:m, B:m, u:0, i:0, b:m.b.map(function(b){ return [b[0], b[1], b[2], b[2]]; }), e:m.e, ca:0}; };
  /* molécule d'eau : doublet vers d ; ion hydronium : trois H opposés à d */
  function eau(m, O, H, d){ var e = perp(d); m.P[H[0]] = add(m.P[O], mul(add(mul(d, -0.6), mul(e, 0.8)), 0.97)); m.P[H[1]] = add(m.P[O], mul(add(mul(d, -0.6), mul(e, -0.8)), 0.97)); }
  function newEau(m, al){ var O = M.atom(m, "O", [0, 9, 0]), a = M.atom(m, "H", [0, 9, 0], O), b = M.atom(m, "H", [0, 9, 0], O); setal(m, [O, a, b], al); return [O, a, b]; }
  function place(m, W, P, d){ m.P[W[0]] = P; eau(m, W[0], [W[1], W[2]], d); }
  M.rx = {snap:snap, rmb:rmb, ord:ord, dirv:dirv, up:up, perp:perp, setal:setal, seal:seal, eau:eau, newEau:newEau, place:place};

  /* ---- image à l'instant f (0 à n − 1) ---- */
  function key(b){ return b[0] < b[1] ? b[0] + "," + b[1] : b[1] + "," + b[0]; }
  function pair(q, i){ q.J = q.J || []; if (q.J[i]) return q.J[i]; var A = q.F[i], B = q.F[i + 1], C = {}, L = [], D = {}, bl = [], k, z; A.C.forEach(function(c){ C[key(c)] = [c[2], null]; }); B.C.forEach(function(c){ var k = key(c); if (C[k]) C[k][1] = c[2]; else C[k] = [null, c[2]]; }); for (k in C){ z = k.split(","); L.push([+z[0], +z[1], C[k][0], C[k][1]]); }
    A.b.forEach(function(b){ D[key(b)] = [b[2], 0]; }); B.b.forEach(function(b){ var k = key(b); if (D[k]) D[k][1] = b[2]; else D[k] = [0, b[2]]; }); for (k in D){ z = k.split(","); bl.push([+z[0], +z[1], D[k][0], D[k][1]]); } return (q.J[i] = {L:L, b:bl}); }
  M.at = function(q, f){ var n = q.F.length; if (n < 2) return M.fixe(q.F[0]); var i = Math.max(0, Math.min(n - 2, Math.floor(f))), u = Math.max(0, Math.min(1, f - i)), A = q.F[i], B = q.F[i + 1], J = pair(q, i), P = A.P.map(function(p, k){ return M.mix(p, B.P[k], u); });
    if (u > 0.001 && u < 0.999){ var C = []; J.L.forEach(function(c){ if (c[2] != null && c[3] != null) C.push([c[0], c[1], c[2] + (c[3] - c[2]) * u, 1]); }); M.proj(C, P, M.mob({e:q.e}), 8); }
    return {q:q, P:P, A:A, B:B, u:u, i:i, b:J.b, e:q.e, ca:0}; };
  M.rs = function(P, W){ var a = sub(P[W[0]], P[W[3]]), b = sub(P[W[1]], P[W[3]]), d = sub(P[W[2]], P[W[3]]); return dot(a, cross(b, d)) > 0 ? "S" : "R"; };
})();
