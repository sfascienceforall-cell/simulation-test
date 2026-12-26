/* ---------- 1. Forces intermoléculaires et températures d'ébullition (refonte lot CB, 26/12/2026 : tubes dans une enceinte qu'on réchauffe) ---------- */
/* composé : [formule, nom, Téb (°C), Tfus (°C), électrons, M (g/mol), force dominante H / D / L, dessin] */
var EB = (function(){
  var X = {C:"#4b5563", Si:"#8a8f99", Ge:"#6f8796", Sn:"#9aa0a6", N:"#2f5fd0", P:"#e08a1e", As:"#8a6ab0", Sb:"#6f7d8c", O:"#d63a2f", S:"#d9b92b", Se:"#c87a3a", Te:"#9a7a5a", F:"#6cbf4f", Cl:"#2fa84f", Br:"#a33a2a", I:"#7b3fa8"};
  function hy(f, n, t, m, e, M, k, el, nh){ return {f:f, n:n, t:t, m:m, e:e, M:M, k:k, el:el, nh:nh}; }
  var H = {
    "14":[hy("CH₄", "méthane", -161.5, -182.5, 10, 16.0, "L", "C", 4), hy("SiH₄", "silane", -111.9, -185, 18, 32.1, "L", "Si", 4), hy("GeH₄", "germane", -88.5, -165, 36, 76.7, "L", "Ge", 4), hy("SnH₄", "stannane", -52, -146, 54, 122.7, "L", "Sn", 4)],
    "15":[hy("NH₃", "ammoniac", -33.3, -77.7, 10, 17.0, "H", "N", 3), hy("PH₃", "phosphine", -87.7, -133, 18, 34.0, "D", "P", 3), hy("AsH₃", "arsine", -62.5, -116, 36, 77.9, "D", "As", 3), hy("SbH₃", "stibine", -17, -88, 54, 124.8, "D", "Sb", 3)],
    "16":[hy("H₂O", "eau", 100, 0, 10, 18.0, "H", "O", 2), hy("H₂S", "sulfure d'hydrogène", -60.3, -85.5, 18, 34.1, "D", "S", 2), hy("H₂Se", "séléniure d'hydrogène", -41.3, -65.7, 36, 81.0, "D", "Se", 2), hy("H₂Te", "tellurure d'hydrogène", -2, -49, 54, 129.6, "D", "Te", 2)],
    "17":[hy("HF", "fluorure d'hydrogène", 19.5, -83.6, 10, 20.0, "H", "F", 1), hy("HCl", "chlorure d'hydrogène", -85, -114.2, 18, 36.5, "D", "Cl", 1), hy("HBr", "bromure d'hydrogène", -66.4, -86.9, 36, 80.9, "D", "Br", 1), hy("HI", "iodure d'hydrogène", -35.4, -50.8, 54, 127.9, "D", "I", 1)]
  };
  /* squelettes (longueur de liaison = 1) */
  function zig(n){ var P = [], i; for (i = 0; i < n; i++) P.push([i * 0.866, i % 2 ? 0.5 : 0]); return P; }
  function sk(n, br){ var P = zig(n), B = [], i; for (i = 1; i < n; i++) B.push([i - 1, i]); (br || []).forEach(function(b){ P.push([b[1], b[2]]); B.push([b[0], P.length - 1]); }); return {P:P.map(function(p){ return ["C", p[0], p[1]]; }), B:B}; }
  var neo = {P:[["C", 0, 0], ["C", 1, 0], ["C", -1, 0], ["C", 0, 1], ["C", 0, -1]], B:[[0, 1], [0, 2], [0, 3], [0, 4]]};
  function al(f, n, t, m, e, M, s){ return {f:f, n:n, t:t, m:m, e:e, M:M, k:"L", s:s}; }
  var CH = [["CH₄", "méthane", -161.5, -182.5], ["C₂H₆", "éthane", -88.6, -182.8], ["C₃H₈", "propane", -42.1, -187.7], ["C₄H₁₀", "butane", -0.5, -138.3], ["C₅H₁₂", "pentane", 36.1, -129.7], ["C₆H₁₄", "hexane", 68.7, -95.3], ["C₇H₁₆", "heptane", 98.4, -90.6], ["C₈H₁₈", "octane", 125.7, -56.8]].map(function(a, i){ return al(a[0], a[1], a[2], a[3], 8 * (i + 1) + 2, +(12.011 * (i + 1) + 1.008 * (2 * i + 4)).toFixed(1), sk(i + 1)); });
  var IS = [al("C₅H₁₂", "pentane", 36.1, -129.7, 42, 72.2, sk(5)), al("C₅H₁₂", "2-méthylbutane", 27.8, -159.9, 42, 72.2, sk(4, [[1, 0.866, 1.5]])), al("C₅H₁₂", "2,2-diméthylpropane", 9.5, -16.6, 42, 72.2, neo),
    al("C₆H₁₄", "hexane", 68.7, -95.3, 50, 86.2, sk(6)), al("C₆H₁₄", "3-méthylpentane", 63.3, -163, 50, 86.2, sk(5, [[2, 1.732, -1]])), al("C₆H₁₄", "2-méthylpentane", 60.3, -153.7, 50, 86.2, sk(5, [[1, 0.866, 1.5]])), al("C₆H₁₄", "2,3-diméthylbutane", 58.0, -128.5, 50, 86.2, sk(4, [[1, 0.866, 1.5], [2, 1.732, -1]])), al("C₆H₁₄", "2,2-diméthylbutane", 49.7, -99.8, 50, 86.2, sk(4, [[1, 0.366, 1.366], [1, 1.366, 1.366]]))];
  /* masses voisines : seconde molécule placée par rot (degrés) et translation ; hb = [molécule, atome, molécule, atome] */
  var MM = [al("C₄H₁₀", "butane", -0.5, -138.3, 34, 58.1, sk(4)),
    {f:"C₃H₆O", n:"propanone", t:56, m:-94.7, e:32, M:58.1, k:"D", s:{P:[["C", 0, 0], ["O", 0, 1.05], ["C", -0.87, -0.5], ["C", 0.87, -0.5]], B:[[0, 1, 2], [0, 2], [0, 3]], rot:180, tr:[1.95, 0.9], ds:[[0, "δ+"], [1, "δ−"]]}},
    {f:"C₃H₈O", n:"propan-1-ol", t:97, m:-126, e:34, M:60.1, k:"H", s:{P:[["C", 0, 0], ["C", 0.866, 0.5], ["C", 1.732, 0], ["O", 2.598, 0.5], ["H", 3.4, 0.12]], B:[[0, 1], [1, 2], [2, 3], [3, 4]], Q:[["C", 7, 0.14], ["C", 6.14, -0.36], ["C", 5.27, 0.14], ["O", 4.41, -0.36], ["H", 4.41, -1.22]], hb:[[0, 4, 1, 3]], go:0}},
    {f:"C₂H₄O₂", n:"acide éthanoïque", t:118, m:16.6, e:32, M:60.1, k:"H", s:{P:[["C", -1, 0], ["C", 0, 0], ["O", 0.55, 1.05], ["O", 0.6, -1.05], ["H", 1.5, -1.12]], B:[[0, 1], [1, 2, 2], [1, 3], [3, 4]], rot:180, tr:[3.75, 0], hb:[[0, 4, 1, 2], [1, 4, 0, 2]]}}];
  var TEN = [H["14"][0], H["15"][0], H["17"][0], H["16"][0]];
  /* seconde molécule d'un hydrocarbure : décalée vers le bas jusqu'au contact (distance minimale 1,5) ; contacts = paires proches */
  CH.concat(IS, MM).forEach(function(q){ var s = q.s, P = s.P; if (s.Q) s.rot = 0; else if (s.rot === undefined){ var d = 0; P.forEach(function(a){ P.forEach(function(b){ var dx = a[1] - b[1], r = 1.5 * 1.5 - dx * dx; if (r > 0) d = Math.max(d, a[2] - b[2] + Math.sqrt(r)); }); }); s.tr = [0, d]; s.rot = 0; s.ct = []; P.forEach(function(a, i){ P.forEach(function(b, j){ var D2 = Math.hypot(a[1] - b[1], b[2] + d - a[2]); if (D2 < 1.62) s.ct.push([i, j]); }); }); }
    var c = Math.cos(s.rot * Math.PI / 180), z = Math.sin(s.rot * Math.PI / 180); if (!s.Q) s.Q = P.map(function(a){ return [a[0], a[1] * c - a[2] * z + s.tr[0], a[1] * z + a[2] * c + s.tr[1]]; });
    var xs = P.concat(s.Q).map(function(a){ return a[1]; }), ys = P.concat(s.Q).map(function(a){ return a[2]; }); s.cx = (Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2; s.cy = (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2; s.R = 0; P.concat(s.Q).forEach(function(a){ s.R = Math.max(s.R, Math.hypot(a[1] - s.cx, a[2] - s.cy)); }); });
  /* μ (D) : tables de moments en phase gazeuse (NIST CCCBDB), null = très faible ; nh4 = liaisons H par molécule dans le liquide */
  var MUH = {"NH₃":1.47, "PH₃":0.58, "AsH₃":0.20, "SbH₃":0.12, "H₂O":1.85, "H₂S":0.98, "H₂Se":0.63, "H₂Te":null, "HF":1.83, "HCl":1.11, "HBr":0.83, "HI":0.45}, NHB = {"H₂O":4, "HF":2, "NH₃":2};
  Object.keys(H).forEach(function(g){ H[g].forEach(function(q){ q.mu = g === "14" ? 0 : MUH[q.f]; q.hb = NHB[q.f] || 0; }); }); CH.concat(IS).forEach(function(q){ q.mu = 0; q.hb = 0; }); [[0, 0], [2.88, 0], [1.58, 2], [1.70, 2]].forEach(function(v, i){ MM[i].mu = v[0]; MM[i].hb = v[1]; });
  return {X:X, H:H, ch:CH, is:IS, mm:MM, ten:TEN};
})();
SFA.sim({
  id:"uc-c04-forces-ebullition", ch:"c04", tag:"Forces",
  titre:"Forces intermoléculaires et température d'ébullition",
  resume:"Réchauffe une rangée de tubes : chaque liquide bout à son tour. Hydrures des groupes 14 à 17, molécules à 10 électrons, chaînes d'alcanes, isomères, masses voisines : la température d'ébullition révèle la force des interactions entre molécules.",
  but:"La température de l'enceinte monte : dès qu'un liquide atteint sa température d'ébullition, il bout, et son point s'inscrit sur le graphe, juste sous son tube. La loupe montre ce qui retenait ses molécules : liaisons hydrogène, dipôles, ou forces de London seules. Choisis une série, clique sur un tube, ou règle toi-même la température.",
  aRetenir:"London (toutes les molécules ; croît avec le nombre d'électrons, donc avec la polarisabilité du nuage, et avec la surface de contact) &lt; dipôle–dipôle (molécules polaires) &lt; liaison hydrogène (X–H···Y avec X, Y = F, O, N), à tailles comparables. Dans un groupe sans liaison hydrogène, T<sub>éb</sub> croît avec le nombre d'électrons ; NH₃, H₂O et HF sortent de la série à cause des liaisons H.",
  piege:"Quand un liquide bout, on sépare les molécules les unes des autres : on ne casse pas leurs liaisons covalentes. HF (19,5 °C) bout plus bas que H₂O bien que sa liaison H soit plus forte : il en forme environ 2 par molécule, contre 4 au plus pour H₂O (2 H donneurs et 2 doublets accepteurs). Le nombre de liaisons H compte autant que leur force. La tendance tracée est une droite sur trois points : un repère, pas une loi.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 600 : 610; });
    var md = k.seg("Série", [["hyd", "Hydrures"], ["ten", "10 électrons"], ["ch", "Chaînes"], ["is", "Isomères"], ["mm", "Même M"]], "hyd", function(){ demo.stop(); run(); });
    var gp = k.seg("Groupe des hydrures", [["14", "14"], ["15", "15"], ["16", "16"], ["17", "17"]], "16", function(){ demo.stop(); md.set("hyd"); run(); });
    var ts = k.slider("Température de l'enceinte", -190, 135, 1, -95, "°C", function(){ demo.stop(); st.run = false; st.cool = 0; st.hold = 9; });
    var tend = k.toggle("Tendance des périodes 3 à 5 (hydrures)", true, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.step = 0; tend.set(true); md.set("hyd"); gp.set("16"); run(); });
    k.button("Réchauffer à nouveau", function(){ demo.stop(); run(); });
    var ro = k.readouts(["Composé", "T d'ébullition", "Électrons · masse molaire", "Force qui domine", "Écart à la tendance"]);
    var nt = k.note("", "");
    var SEQ = [["hyd", "16", 5.4], ["ten", "", 7.6], ["is", "", 7.6], ["ch", "", 7.6], ["mm", "", 9.3], ["hyd", "17", 5.4]], KC = {L:"#5f6b7a", D:"#e08a1e", H:"#1a5fa8"};
    var st = {T:0, u:0, run:true, sel:-1, lv:[], seen:[], step:0, hold:0, bub:[], last:null}, G = {tb:[]}, tick = clock(), i;
    for (i = 0; i < 12; i++) st.bub.push([Math.random(), Math.random(), 0.7 + Math.random() * 0.6]);
    /* force qui fixe l'ordre : pour les hydrures des périodes 3 à 5, c'est London, même s'ils sont un peu polaires */
    function dom(q){ return q.k === "H" ? "H" : q.k === "D" && !q.el ? "D" : "L"; }
    function kname(q){ return q.k === "H" ? "liaisons hydrogène" : q.el && q.k === "D" ? "London (molécule un peu polaire)" : q.k === "D" ? "dipôle–dipôle" : "London"; }
    /* série figée au départ : dans la démo, seulement les trois isomères de C₅H₁₂ */
    function list(){ return st.L; }
    function serie(){ return md.value === "hyd" ? EB.H[gp.value] : md.value === "is" && demo.on ? EB.is.slice(0, 3) : EB[md.value]; }
    function rng(){ var a = list().map(function(q){ return q.t; }); return [Math.max(-190, Math.min.apply(null, a) - (md.value === "is" ? 14 : 26)), Math.max.apply(null, a)]; }
    function run(){ st.L = serie(); var r = rng(); st.u = 0; st.run = true; st.hold = 0; st.sel = -1; st.auto = -1; st.last = null; st.wait = 0; st.cool = 0; st.pre = 2.4; st.seen = list().map(function(){ return 0; }); st.lv = list().map(function(){ return 1; }); st.at = list().map(function(){ return -9; }); st.Tx = Math.max(-190, r[0] - 20); ts.set(st.Tx); }
    run();
    function fit(L){ var xs = [3, 4, 5], y = [L[1].t, L[2].t, L[3].t], my = (y[0] + y[1] + y[2]) / 3, a = (y[2] - y[0]) / 2; return {a:a, b:my - 4 * a, at:function(x){ return a * x + my - 4 * a; }}; }
    c.pointer(function(type, p){
      var h = -1; G.tb.forEach(function(q, j){ if (p.x > q.x - q.s / 2 && p.x < q.x + q.s / 2 && p.y > q.y0 && p.y < G.yb) h = j; });
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "pointer" : "default"; return; }
      if (type === "down" && h >= 0){ demo.stop(); st.sel = h; if (st.cool > 0) st.cool = 0, st.hold = 9; render(); }
    });
    function ball2(ctx, x, y, r, el){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, el === "H" ? "#eef1f5" : EB.X[el]); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
    /* loupe : ce qui retient les molécules ; phase = 0 liquide (ou solide), 1 ébullition, 2 gaz */
    function loupe(ctx, q, x, y, r, phase, cyc){
      var dk = D.dk(ctx), u = r / 74, i, vib = phase ? 1.6 : 0.9;
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; cardFill(ctx); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = phase === 2 ? (dk ? "rgba(120,160,220,.05)" : "#fbfcfe") : dk ? "rgba(110,160,230,.18)" : "#e8f2fb"; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); });
      /* liaison hydrogène : dessinée seulement si le H pointe vers l'atome voisin (angle X–H···Y > 150°) à la bonne distance, sinon elle est rompue */
      function hbok(d, h, a, d0){ var ux = d[0] - h[0], uy = d[1] - h[1], vx = a[0] - h[0], vy = a[1] - h[1], L = Math.hypot(vx, vy); return L < d0 * 1.25 && L > d0 * 0.65 && (ux * vx + uy * vy) / (Math.hypot(ux, uy) * L || 1) < -0.8660; }
      function hb(a, b, str){ D.line(ctx, [a, b], str ? D.ORANGE : "#1f6fd1", 3, [4, 4]); }
      function osc(j){ return [Math.sin(st.T * 5 + j * 2.1) * vib, Math.cos(st.T * 4.3 + j * 1.7) * vib]; }
      var out = phase === 1 ? D.ease(D.clamp(cyc * 1.35 - 0.2, 0, 1)) * 1.7 * r : 0;
      if (q.el){   /* hydrure : trois molécules */
        var big = q.el === "N" || q.el === "O" || q.el === "F", rc = (big ? 15 : q.el === "C" ? 16 : 19) * u, rh = 8.2 * u, M = [], ds = (q.k === "H" ? 37 : 32) * u;
        for (i = 0; i < 3; i++){ var a = (90 + 120 * i) * Math.PI / 180 + 0.12 * Math.sin(st.T * 0.6), o = osc(i), px = x + Math.cos(a) * ds + o[0], py = y - Math.sin(a) * ds + 4 * u + o[1], lx0 = px, ly0 = py; if (phase === 1 && i === 0) py -= out; if (phase === 2){ var g = 0.55 + 0.35 * Math.sin(st.T * 0.9 + i * 2); px = x + Math.cos(a + st.T * 0.25) * r * g * 1.15; py = y - Math.sin(a + st.T * 0.25) * r * g * 1.15; } M.push({x:px, y:py, lx:lx0, ly:ly0}); }
        /* orientation : dans le liquide, un H de chaque molécule pointe vers la suivante ; elle la garde quand une molécule s'en va */
        M.forEach(function(m, j){ var n = M[(j + 1) % 3], base = phase === 2 ? j * 2.1 + 0.9 + st.T * 0.5 : Math.atan2(-(n.ly - m.ly), n.lx - m.lx), spread = q.nh === 1 ? [0] : q.nh === 2 ? [0, -104.5] : q.nh === 3 ? [0, -115, 125] : [0, -90, 90, 180]; m.h = spread.map(function(s){ var b = base + s * Math.PI / 180; return [m.x + Math.cos(b) * (rc + rh * 0.5), m.y - Math.sin(b) * (rc + rh * 0.5), Math.cos(b), -Math.sin(b)]; }); });
        if (q.k !== "H") M.forEach(function(m, j){ cloudL(ctx, m.x, m.y, rc * 1.75, j, q.k, dk); });
        if (q.k === "H" && phase < 2) M.forEach(function(m, j){ var n = M[(j + 1) % 3], h = m.h[0], vx = n.x - h[0], vy = n.y - h[1], L = Math.hypot(vx, vy) || 1; if (!hbok([m.x, m.y], h, [n.x, n.y], ds * 1.7321 - rc - rh * 0.5)) return; hb([h[0] + vx / L * rh, h[1] + vy / L * rh], [n.x - vx / L * (rc + 1), n.y - vy / L * (rc + 1)], phase === 1 && j !== 1 && out > 3); });
        M.forEach(function(m){ m.h.forEach(function(h){ ball2(ctx, h[0], h[1], rh, "H"); }); ball2(ctx, m.x, m.y, rc, q.el); if (rc > 11.5) D.raw(ctx, function(){ D.T(ctx, q.el, m.x, m.y + 0.5, {s:Math.max(11, rc * 0.85), w:800, c:"#ffffff"}); }); });
      } else {     /* molécule carbonée : deux molécules face à face */
        var s = q.s, sc = Math.min(26 * u, (r - 12 * u) / (s.R + 0.35)), br = sc * 0.5, A = [s.P, s.Q].map(function(P, j){ var o = osc(j), dx = o[0], dy = o[1]; if (phase === 1 && j === (s.go === 0 ? 0 : 1)) dy -= out; if (phase === 2){ dx += (j ? 1 : -1) * r * (0.25 + 0.2 * Math.sin(st.T * 0.7)); dy += (j ? -1 : 1) * r * (0.62 + 0.2 * Math.cos(st.T * 0.6)); } return P.map(function(a){ return [a[0], x + (a[1] - s.cx) * sc + dx, y - (a[2] - s.cy) * sc + dy]; }); });
        if (s.ct && phase < 2 && out < 14 * u) s.ct.forEach(function(p){ var a = A[0][p[1]], b = A[1][p[0]]; a = A[0][p[0]]; b = A[1][p[1]]; D.line(ctx, [[a[1], a[2]], [b[1], b[2]]], dk ? "rgba(255,190,90,.75)" : "rgba(224,138,30,.75)", Math.max(4, br * 0.9)); });
        A.forEach(function(P){ s.B.forEach(function(b){ var a = P[b[0]], d = P[b[1]]; if (b[2] === 2){ var L = Math.hypot(d[1] - a[1], d[2] - a[2]) || 1, nx = -(d[2] - a[2]) / L * 3 * u, ny = (d[1] - a[1]) / L * 3 * u; stick3(ctx, a[1] + nx, a[2] + ny, d[1] + nx, d[2] + ny, 4 * u); stick3(ctx, a[1] - nx, a[2] - ny, d[1] - nx, d[2] - ny, 4 * u); } else stick3(ctx, a[1], a[2], d[1], d[2], 5.5 * u); }); });
        if (s.hb && phase < 2) s.hb.forEach(function(h){ var a = A[h[0]][h[1]], b = A[h[2]][h[3]], dn = s.B.filter(function(w){ return w[1] === h[1]; })[0][0], d = A[h[0]][dn], a0 = (h[0] ? s.Q : s.P)[h[1]], b0 = (h[2] ? s.Q : s.P)[h[3]]; if (!hbok([d[1], d[2]], [a[1], a[2]], [b[1], b[2]], Math.hypot(a0[1] - b0[1], a0[2] - b0[2]) * sc)) return; var vx = b[1] - a[1], vy = b[2] - a[2], L = Math.hypot(vx, vy) || 1; hb([a[1] + vx / L * br * 0.7, a[2] + vy / L * br * 0.7], [b[1] - vx / L * (br + 1), b[2] - vy / L * (br + 1)], out > 3); });
        A.forEach(function(P){ P.forEach(function(a){ ball2(ctx, a[1], a[2], a[0] === "H" ? br * 0.6 : br, a[0]); if (br > 9 && (a[0] === "O")) D.raw(ctx, function(){ D.T(ctx, a[0], a[1], a[2] + 0.5, {s:11, w:800, c:"#ffffff"}); }); }); if (s.ds) s.ds.forEach(function(d){ var a = P[d[0]]; D.T(ctx, d[1], a[1] + (P === A[0] ? -1 : 1) * br * 1.7, a[2], {s:13, w:800, c:d[1] === "δ+" ? "#1f6fbf" : "#c0321d", halo:dk ? null : "#e8f2fb"}); }); });
      }
      ctx.restore(); ctx.save(); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore();
    }
    /* nuage : dipôle permanent (D) ou instantané, qui change de sens (L) */
    function cloudL(ctx, x, y, r, j, kd, dk){ var a = kd === "D" ? 0.6 : 0.6 + st.T * 0.5, f = kd === "D" ? 1 : Math.sin(st.T * 3.2), ox = Math.cos(a) * r * 0.45 * f, oy = -Math.sin(a) * r * 0.45 * f; ctx.save(); ctx.globalAlpha = dk ? 0.16 : 0.2; ctx.fillStyle = dk ? "#9fb3d6" : "#5f6b7a"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); var al = kd === "D" ? 0.42 : 0.42 * Math.abs(f); D.glow(ctx, x + ox, y + oy, r * 0.95, "#e0452f", al); D.glow(ctx, x - ox, y - oy, r * 0.95, "#2f7fd1", al); }
    function mini(ctx, s, x, y, w, col){ var xs = s.P.map(function(p){ return p[1]; }), ys = s.P.map(function(p){ return p[2]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys), sc = Math.min(w / Math.max(4.33, x1 - x0), 9); s.B.forEach(function(b){ var A = s.P[b[0]], B = s.P[b[1]]; D.line(ctx, [[x + (A[1] - (x0 + x1) / 2) * sc, y - (A[2] - (y0 + y1) / 2) * sc], [x + (B[1] - (x0 + x1) / 2) * sc, y - (B[2] - (y0 + y1) / 2) * sc]], col, 1.8); }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), L = list(), n = L.length, T = st.run || st.cool > 0 ? st.Tx : ts.value, hyd = md.value === "hyd", F = fit(hyd ? L : EB.H[gp.value]), i;
      var allSeen = st.seen.every(function(v){ return v; }), fin = !st.run, tol = st.run ? 1e-6 : 0.5;
      var sel = st.sel >= 0 ? st.sel : st.auto >= 0 ? st.auto : 0, q = L[sel];
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var big, small, chip = null, g2 = gp.value, trd = Math.round(F.at(2) * 10) / 10, gap = hyd ? Math.round((L[0].t - trd) * 10) / 10 : 0, tt2 = fx(T, 1) + " °C", T1 = function(v){ return S.fmt(v, 1); }, nomq = function(o){ return md.value === "is" ? o.n : o.f; };
      var bas = Math.min.apply(null, L.slice(0, md.value === "is" ? 3 : n).map(function(o){ return o.t; })), haut = Math.max.apply(null, L.slice(0, md.value === "is" ? 3 : n).map(function(o){ return o.t; }));
      var ASK = {hyd:g2 === "14" ? "CH₄ bout-il le plus bas ?" : g2 === "15" ? "NH₃ bout-il le plus bas ?" : "lequel bout en dernier ?", ten:"10 électrons : même T_{éb} ?", ch:"plus long : bout plus haut ?", is:"même formule : même T_{éb} ?", mm:"même masse : même T_{éb} ?"}[md.value];
      var DESC = {hyd:["hydrures du groupe " + g2 + " : chaque liquide bout à son tour", "hydrures du groupe " + g2], ten:["quatre molécules à 10 électrons chacune", "10 électrons chacune"], ch:["alcanes linéaires, de C₁ à C₈"], is:n === 3 ? ["trois isomères de formule C₅H₁₂"] : ["isomères de C₅H₁₂ et de C₆H₁₄"], mm:["masses molaires voisines : 58 à 60 g/mol", "M ≈ 58 à 60 g/mol"]}[md.value];
      if (st.sel >= 0 && (st.seen[st.sel] || fin)){ big = [[nomq(q) + " bout à ", D.INK], [T1(q.t) + " °C", D.RED]]; small = [q.n + " · " + q.e + " électrons · M = " + S.fmt(q.M, 1) + " g/mol", q.e + " électrons · M = " + S.fmt(q.M, 1) + " g/mol"]; }
      else if (st.run || !allSeen){ var bo = st.run && st.wait > 0 && st.last !== null ? L[st.last] : null; big = st.run && st.pre > 0 ? [[ASK, D.BLUE]] : bo ? [[nomq(bo) + " bout à ", D.INK], [T1(bo.t) + " °C", D.RED]] : [["on réchauffe : ", D.INK], [tt2, D.RED]]; small = DESC; }
      else {   /* réponse à la question ; la phrase suit la molécule montrée dans la loupe */
        big = hyd ? (g2 === "14" ? [["oui : CH₄ bout à ", D.INK], [T1(L[0].t) + " °C", D.RED]] : g2 === "15" ? [["non : NH₃ bout à ", D.INK], [T1(L[0].t) + " °C", D.RED]] : [["en dernier : ", D.INK], [L[0].f + ", à " + T1(L[0].t) + " °C", D.RED]]) : [[md.value === "ch" ? "oui : " : md.value === "is" && n > 3 ? "C₅H₁₂ : " : "non : ", D.INK], ["de " + T1(bas) + " à " + T1(haut) + " °C", D.RED]];
        small = hyd ? (gap > 30 ? [S.fmt(gap, 0) + " K au-dessus de la tendance du groupe : liaisons hydrogène", S.fmt(gap, 0) + " K au-dessus de la tendance : liaisons H"] : ["il suit la tendance (écart : " + S.fmt(Math.abs(gap), 1) + " K) : pas de liaison hydrogène", "il suit la tendance (écart " + S.fmt(Math.abs(gap), 1) + " K)"]) : [nomq(q) + ", " + T1(q.t) + " °C : " + (md.value === "is" ? {"pentane":"allongé, beaucoup de contact", "2-méthylbutane":"un peu ramifié", "2,2-diméthylpropane":"compact, peu de contact", "hexane":"allongé, beaucoup de contact"}[q.n] || "ramifié" : md.value === "ch" ? q.e + " électrons, London" : {H:"liaisons hydrogène", D:"dipôle–dipôle", L:"London seul"}[dom(q)])]; }
      var y0 = headCard(ctx, W, big, small, chip);
      /* ---- carte : à gauche l'enceinte et le graphe (alignés), à droite la loupe ---- */
      var cx0 = 10, cw = W - 20, ch = H - y0 - 10; D.card(ctx, cx0, y0, cw, ch, {fill:"rgba(255,255,255,.94)"});
      var rw = mob ? 122 : 172, ax = cx0 + (mob ? 38 : 44), aw = cw - rw - (mob ? 50 : 62), slot = aw / n, eh = mob ? 198 : 222, ey = y0 + 12, ex = cx0 + 10, ew = ax + aw - ex + 12;
      /* enceinte thermostatée vitrée */
      var w01 = D.clamp((T + 190) / 325, 0, 1); D.box(ctx, ex, ey, ew, eh, "#d5dbe3", 9);
      D.raw(ctx, function(){ var a = [0.80, 0.88, 0.97], b = [1.0, 0.93, 0.84], m = dk ? 0.17 : 1; D.rr(ctx, ex + 6, ey + 6, ew - 12, eh - 42, 5); ctx.fillStyle = dk ? D.rgb([0.07 + 0.12 * w01, 0.12, 0.2 - 0.1 * w01]) : D.rgb([D.lerp(a[0], b[0], w01), D.lerp(a[1], b[1], w01), D.lerp(a[2], b[2], w01)]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); });
      D.lcd(ctx, ex + ew - 88, ey + eh - 30, 78, 23, tt2, 14); D.T(ctx, pick(ctx, ["enceinte thermostatée", "enceinte"], 12, 700, ew - 108), ex + 10, ey + eh - 18, {s:12, w:700, a:"left", c:D.MUT});
      /* tubes */
      var tw = Math.min(mob ? 26 : 34, slot * 0.64), t0 = ey + 22, th = eh - 42 - (mob ? 48 : 52); D.box(ctx, ex + 8, t0 + 4, ew - 16, 7, "#aeb7c3", 2); G.tb = [];
      L.forEach(function(o, j){ var x = ax + slot * (j + 0.5), on = j === sel, lv = st.lv[j] === undefined ? 1 : st.lv[j], sol = T < o.m, boil = T >= o.t - tol && lv > 0.02, yb = t0 + th, yl = yb - (th * 0.56) * lv; G.tb.push({x:x, s:slot, y0:t0 - 8});
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - tw / 2, t0); ctx.lineTo(x - tw / 2, yb - tw / 2); ctx.arc(x, yb - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(x + tw / 2, t0); ctx.closePath(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(200,220,250,.08)" : "rgba(255,255,255,.55)"; ctx.fill(); }); ctx.clip();
        D.raw(ctx, function(){ if (lv > 0.02){ ctx.fillStyle = sol ? D.lin(ctx, 0, yl, 0, yb, [[0, "#f4f8fc"], [1, "#cddbe9"]]) : D.lin(ctx, 0, yl, 0, yb, [[0, "#8fc3ee"], [1, "#5b9fdb"]]); ctx.fillRect(x - tw / 2, yl, tw, yb - yl + 2); ctx.fillStyle = sol ? "#aebfd1" : "#3c80c4"; ctx.fillRect(x - tw / 2, yl, tw, 1.6); }
          if (sol){ ctx.strokeStyle = "rgba(90,120,155,.45)"; ctx.lineWidth = 1; for (var z = 0; z < 5; z++){ var zx = x - tw / 2 + ((z * 0.37 + 0.13) % 1) * tw, zy = yl + 6 + z * (yb - yl - 12) / 5; ctx.beginPath(); ctx.moveTo(zx - 5, zy + 4); ctx.lineTo(zx + 2, zy - 2); ctx.lineTo(zx + 6, zy + 3); ctx.stroke(); } }
          if (boil){ st.bub.forEach(function(b){ var yy = yl + ((b[1] - st.T * b[2] * 1.2) % 1 + 1) % 1 * (yb - yl - 3); ctx.fillStyle = "rgba(255,255,255,.88)"; ctx.beginPath(); ctx.arc(x - tw / 2 + 4 + b[0] * (tw - 8), yy, 1.4 + 2 * (1 - (yy - yl) / (yb - yl + 1)), 0, 6.2832); ctx.fill(); }); }
          if (T >= o.t - tol) for (var v = 0; v < 7; v++){ var vy = ((v * 0.31 - st.T * 0.35 * (1 + v % 3 * 0.2)) % 1 + 1) % 1, vx = (v * 0.618) % 1; ctx.fillStyle = "rgba(224,138,30," + (0.75 * Math.min(1, (1 - lv) * 3 + 0.4)).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(x - tw / 2 + 4 + vx * (tw - 8), t0 + 4 + vy * (yl - t0 - 4), 2, 0, 6.2832); ctx.fill(); } });
        ctx.restore();
        ctx.save(); ctx.strokeStyle = on ? D.BLUE : dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = on ? 2.6 : 1.8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - tw / 2 - 2, t0); ctx.lineTo(x - tw / 2, t0); ctx.lineTo(x - tw / 2, yb - tw / 2); ctx.arc(x, yb - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(x + tw / 2, t0); ctx.lineTo(x + tw / 2 + 2, t0); ctx.stroke(); ctx.restore();
        if (on){ ctx.fillStyle = D.BLUE; ctx.beginPath(); ctx.moveTo(x - 6, t0 - 13); ctx.lineTo(x + 6, t0 - 13); ctx.lineTo(x, t0 - 4); ctx.closePath(); ctx.fill(); }   /* tube montré dans la loupe */
        var lb = o.f, ly = yb + 13, lc = boil ? D.RED : on ? D.BLUE : D.INK; if (md.value === "is") mini(ctx, o.s, x, ly + 1, slot * 0.8, lc); else { var fs = n > 4 ? 11 : 13, two = md.value === "mm" && L.some(function(z){ return D.tw(ctx, z.f, 11, 800) > slot - 4; }); if (two){ fs = 11; ly += j % 2 ? 7 : -5; } if (md.value === "ch" && D.tw(ctx, lb, fs, 800) > slot - 1) lb = "C" + "₀₁₂₃₄₅₆₇₈".charAt(o.s.P.length); while (!two && fs > 11 && D.tw(ctx, lb, fs, 800) > slot - 3) fs -= 0.5; D.T(ctx, lb, x, ly, {s:fs, w:800, c:lc}); }
      });
      /* graphe aligné sous les tubes */
      var gt = ey + eh + 30, gb = y0 + ch - (mob ? 34 : 36), y1 = 140, yy0 = -185; G.yb = gb + 20; function Y(v){ return gb - (v - yy0) / (y1 - yy0) * (gb - gt); } function X(j){ return ax + slot * (j + 0.5); }
      D.T(ctx, "T_{éb} (°C)", cx0 + 12, gt - 14, {s:12, w:800, a:"left"});
      for (i = -150; i <= 100; i += 50){ D.line(ctx, [[ax, Y(i)], [ax + aw, Y(i)]], i ? "rgba(19,35,58,.08)" : "rgba(19,35,58,.3)", 1); D.T(ctx, String(i).replace("-", "−"), ax - 5, Y(i), {s:11, w:700, a:"right", c:D.MUT}); }
      D.line(ctx, [[ax, gt - 4], [ax, gb], [ax + aw, gb]], "rgba(19,35,58,.4)", 1.3);
      var xl = {hyd:"période", ten:"", ch:"nombre de carbones", is:"", mm:""}[md.value]; L.forEach(function(o, j){ if (hyd) D.T(ctx, String(j + 2), X(j), gb + 11, {s:11, w:700, c:D.MUT}); else if (md.value === "ch") D.T(ctx, String(j + 1), X(j), gb + 11, {s:11, w:700, c:D.MUT}); }); if (xl) D.T(ctx, xl, ax + aw, gb + 24, {s:11, w:700, a:"right", c:D.MUT});
      if (md.value === "is"){ [["C₅H₁₂", 0, 2], ["C₆H₁₄", 3, 7]].slice(0, n > 3 ? 2 : 1).forEach(function(b){ D.line(ctx, [[X(b[1]) - slot * 0.35, gb + 6], [X(b[2]) + slot * 0.35, gb + 6]], D.MUT, 1.6); D.T(ctx, b[0], (X(b[1]) + X(b[2])) / 2, gb + 17, {s:12, w:800, c:D.MUT}); }); }
      if (md.value === "ten") D.T(ctx, "10 électrons chacun", ax + aw / 2, gb + 14, {s:12, w:700, c:D.MUT}); if (md.value === "mm") D.T(ctx, "M ≈ 58 à 60 g/mol", ax + aw / 2, gb + 14, {s:12, w:700, c:D.MUT});
      var hl = dk ? null : "rgba(255,255,255,.95)", yT = Y(D.clamp(T, yy0, y1)); D.line(ctx, [[ax, yT], [ax + aw, yT]], D.RED, 1.8, [6, 4]);
      if (md.value === "hyd" || md.value === "ch"){ var pts = []; L.forEach(function(o, j){ if (st.seen[j]) pts.push([X(j), Y(o.t)]); }); if (pts.length > 1 && (hyd ? st.seen[1] && st.seen[2] : 1)) D.line(ctx, pts, D.BLUE, 2.4); } else L.forEach(function(o, j){ if (st.seen[j]) D.line(ctx, [[X(j), gb], [X(j), Y(o.t)]], KC[dom(o)], Math.min(12, slot * 0.34)); });
      if (hyd && allSeen) Object.keys(EB.H).forEach(function(z){ if (z === g2) return; var O = EB.H[z], gc = dk ? "#7c8798" : "#c3cad4"; D.line(ctx, O.map(function(o, j){ return [X(j), Y(o.t)]; }), gc, 1.6); O.forEach(function(o, j){ ctx.fillStyle = gc; ctx.beginPath(); ctx.arc(X(j), Y(o.t), 3.4, 0, 6.2832); ctx.fill(); }); });
      if (hyd && tend.value && allSeen){ D.line(ctx, [[X(0), Y(F.at(2))], [X(3), Y(F.at(5))]], D.MUT, 1.8, [6, 5]); ctx.save(); cardFill(ctx); ctx.strokeStyle = D.MUT; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(X(0), Y(F.at(2)), 5, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); if (gap > 30) D.arrow(ctx, X(0) - 11, Y(F.at(2)), X(0) - 11, Y(L[0].t), D.RED, 3, 9); }
      L.forEach(function(o, j){ if (!st.seen[j]) return; var on = j === sel, y = Y(o.t), pop = D.ease(D.clamp((st.T - st.at[j]) / 0.3, 0, 1)); if (on) D.glow(ctx, X(j), y, 16, "#c8372d", 0.4); D.ball(ctx, X(j), y, (on ? 7 : 5.5) * pop + 0.01, on ? "#c8372d" : KC[dom(o)]); });
      L.forEach(function(o, j){ if (!st.seen[j]) return; var on = j === sel, y = Y(o.t), show = n <= 4 || on; if (!show) return; var tx = S.fmt(o.t, 1), up = hyd && j === 1 && L[0].t > L[1].t ? 1 : -1; D.T(ctx, tx, D.clamp(X(j), ax + 4 + D.tw(ctx, tx, on ? 13 : 12, 800) / 2, ax + aw - 10), y + up * 16, {s:on ? 13 : 12, w:800, c:on ? D.RED : D.INK, halo:hl, hw:4}); });
      if (hyd && allSeen) Object.keys(EB.H).forEach(function(z){ if (z !== g2) D.T(ctx, EB.H[z][0].f, X(0) + 7, Y(EB.H[z][0].t), {s:11, w:700, a:"left", c:D.MUT, halo:hl, hw:3}); });
      if (hyd && tend.value && allSeen && gap > 30){ D.tag(ctx, "+" + S.fmt(gap, 0) + " K", X(0) + 24, Y(L[0].t) - 7, {s:13, a:"left", c:D.RED}); D.T(ctx, fx(trd, 1), X(0) + 8, Y(trd) + 12, {s:12, w:800, a:"left", c:D.MUT, halo:hl, hw:4}); }
      /* loupe et échelle des forces */
      var lr = mob ? 54 : 76, lx = cx0 + cw - rw / 2 - 2, lyy = y0 + 18 + lr, tbx = X(sel) + tw / 2, tby = t0 + th - 18, ph = T < q.t - tol ? 0 : T < q.t + 3 ? 1 : 2; if (st.cool > 0 && st.sel < 0) ph = 0; if (st.run && st.wait > 0 && sel === st.last) ph = 1;
      loupe(ctx, q, lx, lyy, lr, ph, ((st.T - (st.at[sel] > 0 ? st.at[sel] : 0)) / 1.5) % 1);
      var yy = lyy + lr + 17, nw = rw - 14, nm = q.n, ns = mob ? 12 : 13; if (D.tw(ctx, nm, ns, 800) > nw){ var ct = nm.indexOf(" ") > 0 ? nm.indexOf(" ") + 1 : nm.lastIndexOf("-") + 1; if (ct > 1){ D.T(ctx, nm.slice(0, ct).trim(), lx, yy, {s:ns, w:800}); yy += 15; nm = nm.slice(ct); } } D.T(ctx, nm, lx, yy, {s:ns, w:800}); D.T(ctx, q.e + " électrons", lx, yy + 17, {s:12, w:700, c:D.MUT}); D.T(ctx, ph === 0 ? (T < q.m ? "solide" : "dans le liquide") : ph === 1 ? "il bout" : "gaz", lx, yy + 33, {s:12, w:800, c:ph === 1 ? D.RED : ph === 2 ? D.ORANGE : D.BLUE});
      var rh = mob ? 27 : 30, fx0 = cx0 + cw - rw + 2, fw = rw - 12, dq = dom(q), hb2 = q.hb ? (q.hb === 4 ? "donne 2, reçoit 2" : q.n === "acide éthanoïque" ? "en dimère" : "donne 1, reçoit 1") : "", bh = 22 + 3 * rh + (hb2 ? 15 : 0), fy = Math.min(y0 + ch - bh - 4, Math.max(yy + 64, y0 + ch - bh - (mob ? 60 : 70))); D.T(ctx, pick(ctx, ["ce qui les retient :", "elles tiennent par"], 12, 800, fw), fx0 + 4, fy, {s:12, w:800, a:"left"});
      [["L", ["London, " + q.e + " électrons", "London, " + q.e + " e⁻"]], ["D", q.mu === null ? ["dipôle, μ très faible", "dipôle, μ faible"] : q.mu ? ["dipôle, μ = " + fx(q.mu, 2) + " D"] : ["dipôle, μ ≈ 0"]], ["H", q.hb === 4 ? ["liaisons H : jusqu'à 4", "liaisons H : ≤ 4"] : q.hb ? ["liaisons H : " + (q.n === "acide éthanoïque" ? "2" : "≈ 2")] : ["liaison H : aucune"]]].forEach(function(f, j){ var fyy = fy + 22 + j * rh, act = f[0] === dq, hh2 = f[0] === "H" && hb2 ? 15 : 0;
        if (act){ D.rr(ctx, fx0, fyy - 11, fw, 22 + hh2, 7); ctx.fillStyle = D.rgba(KC[f[0]], 0.14); ctx.fill(); ctx.strokeStyle = KC[f[0]]; ctx.lineWidth = 1.6; ctx.stroke(); }
        var tt = pick(ctx, f[1], 12, act ? 800 : 700, fw - 12), ff = 12; while (ff > 11 && D.tw(ctx, tt, ff, act ? 800 : 700) > fw - 12) ff -= 0.5; D.T(ctx, tt, fx0 + 7, fyy + 0.5, {s:ff, w:act ? 800 : 700, a:"left", c:act ? D.INK : D.MUT}); if (hh2) D.T(ctx, hb2, fx0 + 7, fyy + 15, {s:11, w:700, a:"left", c:act ? D.INK : D.MUT}); });
      /* ---- lectures ---- */
      var kn = st.seen[sel] || st.sel >= 0; ro.set(0, q.f + " · " + q.n); ro.set(1, kn ? S.fmt(q.t, 1) + " °C" : "…"); ro.set(2, q.e + " e⁻ · " + S.fmt(q.M, 1) + " g/mol"); ro.set(3, kname(q)); ro.set(4, hyd && allSeen ? (gap >= 0 ? "+" : "") + S.fmt(gap, 1) + " K pour " + L[0].f : "—");
      nt.set({hyd:gp.value === "14" ? "Groupe 14 : molécules apolaires, forces de London seules. T<sub>éb</sub> monte avec le nombre d'électrons, et CH₄ est dans la tendance." : "Des périodes 3 à 5, T<sub>éb</sub> monte avec le nombre d'électrons (London). Sans liaison hydrogène, " + L[0].f + " bouillirait vers " + fx(trd, 1) + " °C ; " + (gp.value === "16" ? "avec 2 H donneurs et 2 doublets accepteurs, H₂O forme jusqu'à 4 liaisons H par molécule, d'où l'écart maximal." : gp.value === "15" ? "NH₃ n'a qu'un doublet pour recevoir : en moyenne ≈ 2 liaisons H par molécule (1 donnée + 1 reçue), plus faibles que celles de l'eau car N est moins électronégatif que O. L'écart est plus petit." : "HF forme des liaisons H fortes, mais en chaînes : ≈ 2 par molécule (1 donnée + 1 reçue)."),
        ten:"CH₄, NH₃, HF et H₂O ont tous 10 électrons : leurs forces de London sont faibles et du même ordre. L'écart de T<sub>éb</sub> vient surtout des liaisons hydrogène, de leur force et de leur nombre.", ch:"Chaque CH₂ ajoute 8 électrons et de la surface de contact : T<sub>éb</sub> monte de 73 K de CH₄ à C₂H₆, mais seulement de 27 K de C₇ à C₈, car l'effet relatif de chaque CH₂ diminue.", is:"Même formule, même nombre d'électrons : la ramification rend la molécule plus compacte, la surface de contact diminue, les forces de London baissent et T<sub>éb</sub> aussi.", mm:"À masse et taille voisines, la nature des forces fixe l'ordre : London &lt; dipôle–dipôle &lt; liaison hydrogène. L'acide éthanoïque forme des dimères tenus par deux liaisons H."}[md.value], "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = tick(), L = list(), r = rng(), q; st.T += dt;
      var n = L.length, hl = md.value !== "hyd" || gp.value === "14" || gp.value === "15", mn = Math.min.apply(null, L.map(function(o){ return o.t; }));
      if (st.run){ if (st.pre > 0){ st.pre -= dt; st.Tx = D.lerp(r[0], Math.max(-190, r[0] - 20), D.clamp(st.pre / 2.4, 0, 1)); } else if (st.wait > 0) st.wait -= dt; else { st.u = Math.min(1, st.u + dt / 4.6); st.Tx = D.lerp(r[0], r[1], st.u);
            /* palier : la température ne bouge plus tant que le liquide bout */
            var nb = null; L.forEach(function(o, j){ if (!st.seen[j] && st.Tx >= o.t - 1e-6 && (!nb || o.t < nb.t)) nb = o; }); if (nb){ st.Tx = nb.t; st.u = (nb.t - r[0]) / (r[1] - r[0]); st.wait = n > 4 ? 0.45 : 0.8; } }
        ts.set(st.Tx); if (st.u >= 1 && st.wait <= 0){ st.run = false; st.hold = 0; ts.set(r[1]); } }
      else { st.hold += dt; if (hl && st.sel < 0 && st.cool === 0 && st.hold > 1.3 && st.auto >= 0 && Math.abs(ts.value - r[1]) < 1) st.cool = 0.001;
        if (st.cool > 0){ st.cool += dt; st.Tx = D.lerp(r[1], Math.max(-188, mn - 8), D.ease(D.clamp(st.cool / 1.1, 0, 1))); ts.set(st.Tx); } }
      var T = st.run || st.cool > 0 ? st.Tx : ts.value; /* pendant le réchauffage, un liquide n'est « vu » qu'à sa température d'ébullition exacte ; à la main, le curseur va de degré en degré (tolérance 0,5 °C) */
      var tol = st.run ? 1e-6 : 0.5; L.forEach(function(o, j){ var b = T >= o.t - tol; if (b && !st.seen[j]){ st.seen[j] = 1; st.at[j] = st.T; st.last = j; } st.lv[j] = b ? Math.max(T < o.t + 3 ? 0.55 : 0, st.lv[j] - dt / (T < o.t + 3 ? 8 : 1.5)) : Math.min(1, st.lv[j] + dt * 1.5); });
      /* composé montré dans la loupe : celui qui bout, puis le prochain à bouillir */
      if (st.cool > 1.1){ var cy = {is:[0, 1, 2], mm:[0, 1, 2, 3], ten:[0, 2, 3], ch:[0, 3, 7]}[md.value] || [0]; st.auto = cy[Math.floor((st.cool - 1.1) / 1.7) % cy.length]; }
      else if (st.cool > 0){ /* refroidissement : la loupe garde la dernière molécule */ }
      else if (st.last !== null && st.run && st.wait > 0) st.auto = st.last; else { var nx = -1; L.forEach(function(o, j){ if (T < o.t - tol && (nx < 0 || o.t < L[nx].t)) nx = j; }); st.auto = nx >= 0 ? nx : {hyd:0, ten:3, ch:7, is:0, mm:3}[md.value]; }
      if (demo.on && !st.run && st.hold > SEQ[st.step][2]){ st.step = (st.step + 1) % SEQ.length; q = SEQ[st.step]; md.set(q[0]); if (q[1]) gp.set(q[1]); run(); }
      render();
    });
    lp.play();
  }
});
