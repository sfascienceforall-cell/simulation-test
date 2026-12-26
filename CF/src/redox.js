/* ---------- 1. Équilibrage redox : deux demi-équations pesées sur deux balances, puis les électrons passent de l'une à l'autre (refonte vague 7, 26/12/2026) ---------- */
/* espèces : t = formule, at = atomes, q = charge, s = atomes dessinés [élément, x, y], b = liaisons */
var EL = {Mn:"#2c7c93", Cr:"#5a6f9c", Fe:"#b5652f", O:"#d63a2f", H:"#eef1f5", Cl:"#2fa84f", I:"#7b3fa8"}, ERA = {Mn:0.44, Cr:0.42, Fe:0.47, O:0.34, H:0.23, Cl:0.44, I:0.5};
var NOM = {Mn:"manganèse", Cr:"chrome", Fe:"fer", O:"oxygène", Cl:"chlore", I:"iode"};
var SPC = {
  MnO4:{t:"MnO₄⁻", at:{Mn:1, O:4}, q:-1, s:[["O", 0, -0.76], ["O", -0.74, 0.24], ["O", 0.74, 0.24], ["Mn", 0, 0], ["O", 0.06, 0.52]], b:[[0, 3], [1, 3], [2, 3]], c:[0.62, -0.62]},
  Mn2:{t:"Mn²⁺", at:{Mn:1}, q:2, s:[["Mn", 0, 0]]}, MnO2:{t:"MnO₂", at:{Mn:1, O:2}, q:0, s:[["O", -0.76, 0], ["O", 0.76, 0], ["Mn", 0, 0]], b:[[0, 2], [1, 2]]},
  Cr2O7:{t:"Cr₂O₇²⁻", at:{Cr:2, O:7}, q:-2, s:[["O", -1.46, -0.2], ["O", 1.46, -0.2], ["O", -0.66, -0.68], ["O", 0.66, -0.68], ["Cr", -0.74, 0.04], ["Cr", 0.74, 0.04], ["O", 0, -0.12], ["O", -0.96, 0.7], ["O", 0.96, 0.7]], b:[[0, 4], [2, 4], [7, 4], [6, 4], [1, 5], [3, 5], [8, 5], [6, 5]], c:[1.42, -0.86]},
  Cr3:{t:"Cr³⁺", at:{Cr:1}, q:3, s:[["Cr", 0, 0]]}, Fe2:{t:"Fe²⁺", at:{Fe:1}, q:2, s:[["Fe", 0, 0]]}, Fe3:{t:"Fe³⁺", at:{Fe:1}, q:3, s:[["Fe", 0, 0]]},
  H2O2:{t:"H₂O₂", at:{H:2, O:2}, q:0, s:[["H", -0.62, -0.4], ["H", 0.62, 0.4], ["O", -0.34, 0], ["O", 0.34, 0]]}, O2:{t:"O₂", at:{O:2}, q:0, s:[["O", -0.32, 0], ["O", 0.32, 0]]},
  I1:{t:"I⁻", at:{I:1}, q:-1, s:[["I", 0, 0]]}, I2:{t:"I₂", at:{I:2}, q:0, s:[["I", -0.46, 0], ["I", 0.46, 0]]},
  Cl2:{t:"Cl₂", at:{Cl:2}, q:0, s:[["Cl", -0.4, 0], ["Cl", 0.4, 0]]}, Cl1:{t:"Cl⁻", at:{Cl:1}, q:-1, s:[["Cl", 0, 0]]}, ClO:{t:"ClO⁻", at:{Cl:1, O:1}, q:-1, s:[["Cl", -0.3, 0], ["O", 0.42, 0]], c:[0.86, -0.4]},
  OH:{t:"OH⁻", at:{O:1, H:1}, q:-1, s:[["H", 0.36, 0.12], ["O", -0.1, 0]], c:[0.5, -0.34]}, H2O:{t:"H₂O", at:{H:2, O:1}, q:0, s:[["H", -0.4, 0.24], ["H", 0.4, 0.24], ["O", 0, -0.08]]},
  H1:{t:"H⁺", at:{H:1}, q:1, s:[["H", 0, 0]]}, e:{t:"e⁻", at:{}, q:-1, s:[["e", 0, 0]]}
};
ERA.e = 0.21;
Object.keys(SPC).forEach(function(z){ var p = SPC[z], a = 9, b = -9, c = 9, d = -9; p.s.forEach(function(q){ var r = ERA[q[0]]; a = Math.min(a, q[1] - r); b = Math.max(b, q[1] + r); c = Math.min(c, q[2] - r); d = Math.max(d, q[2] + r); }); p.ion = p.q !== 0 && p.s.length > 1; if (p.ion){ b = Math.max(b, p.c[0] + 0.16); c = Math.min(c, p.c[1] - 0.14); } p.cx = (a + b) / 2; p.cy = (c + d) / 2; p.w = b - a; p.h = d - c; });
/* réactions : demi-équations r (réduction) et o (oxydation) = [forme de gauche, coef., forme de droite, coef., élément central, H₂O, H⁺, e⁻], m = multiplicateurs */
var RXS = {
  fe:{n:"MnO₄⁻ + Fe²⁺ (acide)", q:"MnO₄⁻ + Fe²⁺ → ?", r:["MnO4", 1, "Mn2", 1, "Mn", 4, 8, 5], o:["Fe2", 1, "Fe3", 1, "Fe", 0, 0, 1], m:[1, 5]},
  cr:{n:"Cr₂O₇²⁻ + Fe²⁺ (acide)", q:"Cr₂O₇²⁻ + Fe²⁺ → ?", r:["Cr2O7", 1, "Cr3", 2, "Cr", 7, 14, 6], o:["Fe2", 1, "Fe3", 1, "Fe", 0, 0, 1], m:[1, 6]},
  h2o2:{n:"MnO₄⁻ + H₂O₂ (acide)", q:"MnO₄⁻ + H₂O₂ → ?", r:["MnO4", 1, "Mn2", 1, "Mn", 4, 8, 5], o:["H2O2", 1, "O2", 1, "O", 0, 2, 2], m:[2, 5]},
  i:{n:"MnO₄⁻ + I⁻ (basique)", q:"MnO₄⁻ + I⁻ → ?", b:1, r:["MnO4", 1, "MnO2", 1, "Mn", 2, 4, 3], o:["I1", 2, "I2", 1, "I", 0, 0, 2], m:[2, 3]},
  cl:{n:"Cl₂ + OH⁻ (basique)", q:"Cl₂ + OH⁻ → ?", b:1, r:["Cl2", 1, "Cl1", 2, "Cl", 0, 0, 2], o:["Cl2", 1, "ClO", 2, "Cl", 2, 4, 2], m:[1, 1]}
};
/* termes d'une demi-équation à l'étape v : −1 couple brut, 0 élément central, 1 + H₂O, 2 + H⁺, 3 + e⁻, 4 + OH⁻ des deux côtés, 5 simplifiée */
function demiEq(h, red, v){
  var A = [[v < 0 ? 1 : h[1], h[0]]], B = [[v < 0 ? 1 : h[3], h[2]]], w = h[5], p = h[6], e = h[7], C = red ? A : B, O = red ? B : A;   /* C : côté des H⁺ et des e⁻ écrits (gauche en réduction, droite en oxydation) ; O : côté de l'eau */
  if (v >= 4 && p){ if (v === 4){ C.push([p, "H2O"]); if (w) O.push([w, "H2O"]); O.push([p, "OH"]); } else { if (p > w) C.push([p - w, "H2O"]); O.push([p, "OH"]); } }
  else { if (v >= 1 && w) O.push([w, "H2O"]); if (v >= 2 && p) C.push([p, "H1"]); }
  if (v >= 3) C.push([e, "e"]);
  return [A, B];
}
function foisEq(E, k){ return E.map(function(T){ return T.map(function(t){ return [t[0] * k, t[1]]; }); }); }
function compte(T){ var o = {at:{}, q:0}; T.forEach(function(t){ var s = SPC[t[1]]; for (var a in s.at) o.at[a] = (o.at[a] || 0) + t[0] * s.at[a]; o.q += t[0] * s.q; }); return o; }
/* bilan : somme, simplification des espèces présentes des deux côtés, puis division par le plus grand diviseur commun */
function bilanEq(r, o){ var L = {}, R = {}, ord = [], can = {}, g = 0;
  function add(M, T){ T.forEach(function(t){ M[t[1]] = (M[t[1]] || 0) + t[0]; if (ord.indexOf(t[1]) < 0) ord.push(t[1]); }); } add(L, r[0].slice(0, 1)); add(L, o[0]); add(L, r[0].slice(1)); add(R, r[1].slice(0, 1)); add(R, o[1]); add(R, r[1].slice(1));
  ord.forEach(function(s){ var m = Math.min(L[s] || 0, R[s] || 0); if (m){ can[s] = m; L[s] -= m; R[s] -= m; } });
  function lst(M){ return ord.filter(function(s){ return M[s] > 0; }).map(function(s){ return [M[s], s]; }); } var a = lst(L), b = lst(R); a.concat(b).forEach(function(t){ g = gcd(t[0], g); });
  return {tot:[a, b], can:can, g:g, fin:foisEq([a, b], 1 / g)}; }
function txtEq(E){ return E.map(function(T){ return T.map(function(t){ return coef(t[0], SPC[t[1]].t); }).join(" + "); }).join(" → "); }
/* une entité en boules et bâtons ; k = échelle d'apparition */
function dessSp(ctx, id, x, y, u, k, vide, nu, pal){ var p = SPC[id], uu = u * k; if (uu < 1) return;
  if (id === "e"){ electron(ctx, x, y, ERA.e * uu, vide); return; } var dk = D.dk(ctx), ox = x - p.cx * uu, oy = y - p.cy * uu;
  if (p.b) D.raw(ctx, function(){ ctx.lineCap = "round"; p.b.forEach(function(b){ var a = p.s[b[0]], c = p.s[b[1]]; [[dk ? "#1d2737" : "rgba(40,48,60,.6)", uu * 0.17], [dk ? "#93a0b4" : "#a3adba", uu * 0.1]].forEach(function(z){ ctx.strokeStyle = z[0]; ctx.lineWidth = z[1]; ctx.beginPath(); ctx.moveTo(ox + a[1] * uu, oy + a[2] * uu); ctx.lineTo(ox + c[1] * uu, oy + c[2] * uu); ctx.stroke(); }); }); });
  var mono = p.s.length === 1; p.s.forEach(function(a){ var r = ERA[a[0]] * uu, op = pal ? pal(a[0]) : 1, g0 = ctx.globalAlpha; if (op < 0.98){ D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.beginPath(); ctx.arc(ox + a[1] * uu, oy + a[2] * uu, r, 0, 6.2832); ctx.fill(); }); ctx.globalAlpha = g0 * op; } boule(ctx, ox + a[1] * uu, oy + a[2] * uu, r, EL[a[0]], mono && p.q && k > 0.7 ? (Math.abs(p.q) > 1 ? Math.abs(p.q) : "") + (p.q > 0 ? "+" : "−") : null, id === "H1" ? Math.max(11, r * 1.35) : r < 9 ? Math.max(9.5, r * 1.2) : Math.max(11, Math.min(15, r * 0.85)), id === "H1" ? "#13233a" : "#ffffff"); ctx.globalAlpha = g0; });
  if (p.ion && k > 0.7 && !nu) D.T(ctx, (p.q < -1 ? -p.q : "") + "−", ox + p.c[0] * uu, oy + p.c[1] * uu, {s:Math.max(12, Math.min(16, uu * 0.5)), w:800, c:D.INK}); }
/* range les entités d'un plateau : groupes en colonnes posées sur le plateau (yb), échelle u ; renvoie null si ça ne tient pas */
function plateau(T, xc, w, yb, hm, u, keyf, haut){ var gx = 0.36, G = T.map(function(t){ var p = SPC[t[1]], cw = (p.w + (p.s.length > 1 ? 0.2 : 0.15)) * u, ch = (p.h + 0.15) * u, mr = Math.floor(hm / ch); if (mr && t[0] > 2) mr = Math.min(mr, haut ? t[0] : Math.ceil(t[0] / 2)); return {id:t[1], n:t[0], cw:cw, ch:ch, mr:mr, r:Math.max(1, Math.min(mr, Math.ceil(Math.sqrt(t[0] * cw / ch) - 0.01)))}; });
  if (G.some(function(g){ return !g.mr; })) return null;
  function wid(){ return G.reduce(function(a, g){ return a + Math.ceil(g.n / g.r) * g.cw; }, (G.length - 1) * gx * u); }
  while (wid() > w){ var b = null, bw = 0; G.forEach(function(g){ if (g.r < g.mr && Math.ceil(g.n / g.r) > 1){ var q = Math.ceil(g.n / g.r) * g.cw; if (q > bw){ bw = q; b = g; } } }); if (!b) return null; b.r++; }
  var x = xc - wid() / 2, out = []; G.forEach(function(g){ var c = Math.ceil(g.n / g.r); for (var i = 0; i < g.n; i++){ var ro = Math.floor(i / c), inr = Math.min(c, g.n - ro * c); out.push({k:keyf(g.id, i), id:g.id, x:x + c * g.cw / 2 + (i % c - (inr - 1) / 2) * g.cw, y:yb - (ro + 0.5) * g.ch, u:u}); } x += c * g.cw + gx * u; }); return out; }
function echelleU(LT, w, hm, mx, haut){ for (var u = mx; u > 7; u -= 0.5) if (LT.every(function(T){ return plateau(T, 0, w, 0, hm, u, function(){ return ""; }, haut); })) return u; return 7; }

SFA.sim({
  id:"uc-c08-equilibrage-redox", ch:"c08", tag:"Équilibrage",
  titre:"Équilibrer une réaction redox, étape par étape",
  resume:"Deux demi-équations pesées sur deux balances : O, H, charges, puis les électrons passent de l’oxydation à la réduction et se simplifient. Milieu acide et milieu basique.",
  but:"Chaque demi-équation est posée sur une balance, à gauche et à droite de la flèche. À chaque étape, le pivot indique ce qu’on compare (un élément, puis la charge) : la balance penche, on ajoute H₂O, H⁺ ou e⁻, elle revient à l’équilibre. À la fin, les électrons cédés par l’oxydation remplissent les places vides de la réduction et disparaissent du bilan. Touche la scène pour passer à l’étape suivante, ou glisse sur la frise du bas.",
  aRetenir:"Ordre : (1) éléments autres que O et H, (2) O avec H₂O, (3) H avec H⁺, (4) charges avec e⁻, (5) égaliser les e⁻, (6) additionner. En milieu basique, on ajoute autant de OH⁻ que de H⁺ des deux côtés puis H⁺ + OH⁻ → H₂O.",
  piege:"Équilibrer les charges avant les atomes d’O et de H. Laisser des e⁻ dans le bilan final. Écrire des H⁺ dans une réaction en milieu basique.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var sel = k.select("Réaction", Object.keys(RXS).map(function(q){ return [q, RXS[q].n]; }), "fe", function(){ stop(); go(1); });
    var stp = k.slider("Étape", 1, 6, 1, 1, "/ 6", function(){ stop(); st.n = Math.round(stp.value); st.ts = 0; });
    k.button("Étape suivante ▶", function(){ stop(); next(); }, true);
    k.button("Recommencer", function(){ stop(); go(1); });
    var demo = D.demo(k, function(){ st.di = 0; start(); });
    var ro = k.readouts(["Atomes", "Charges", "Électrons échangés"]), nt = k.note("", "");
    var RT0 = 0.9, TO = 3, SEQ = ["fe", "cl"], DUR = {couple:1.3, O:2.4, H:2.2, e:2.3, OH:5, mult:1.9}, FIN = 7;
    var st = {n:1, ts:0, T:0, di:0, it:{}, tilt:[0, 0, 0], fresh:true, dt:0, pal:{}}, G = {}, tick = X.clock();
    function rx(){ return RXS[sel.value]; }
    function kinds(){ return ["couple", "O", "H", "e"].concat(rx().b ? ["OH"] : [], ["mult", "somme"]); }
    function stop(){ demo.stop(); }
    function go(n){ var K = kinds(); st.n = D.clamp(n, 1, K.length); st.ts = 0; if (n === 1){ st.it = {}; st.fresh = true; st.tilt = [0, 0, 0]; } if (+stp.el.max !== K.length){ stp.el.max = K.length; } stp.set(st.n); var i = stp.el.parentNode.querySelector("output i"); if (i) i.textContent = "/ " + K.length; }
    function start(){ sel.set(SEQ[st.di]); go(1); }
    function next(){ if (st.n < kinds().length) go(st.n + 1); else go(1); }
    c.pointer(function(type, p){ var f = G.fr && p.y > G.fr[1] - 6; if (type === "move"){ c.cv.style.cursor = "pointer"; return; }
      function at(){ var n = Math.floor((p.x - G.fr[0]) / (G.fr[2] - G.fr[0]) * kinds().length) + 1; n = D.clamp(n, 1, kinds().length); if (n !== st.n){ go(n); k.redraw(); } }
      if (type === "down"){ stop(); st.fz = f; if (f) at(); else if (p.y > 86){ next(); k.redraw(); } } else if (type === "drag" && st.fz) at(); else if (type === "up") st.fz = false; });
    /* équation en segments ; neu = termes nouveaux (fond jaune), barre = termes simplifiés (barrés) ; renvoie la taille */
    function eqn(ctx, E, x, y, mw, s, o){ o = o || {}; var P = []; E.forEach(function(T, side){ if (side) P.push(["→", D.MUT, 0]); T.forEach(function(t, i){ if (i) P.push(["+", D.MUT, 0]); var id = (side ? "R" : "L") + t[1]; P.push([coef(t[0], SPC[t[1]].t), t[1] === "e" ? CE : D.INK, 1, o.neu && o.neu[id], o.barre && o.barre[id]]); }); });
      function wd(z){ var w = 0; P.forEach(function(p, i){ w += D.tw(ctx, p[0], z, 800) + (i ? z * 0.32 : 0); }); return w; } while (s > 11 && wd(s) > mw) s -= 0.5; var xx = x - wd(s) / 2;
      P.forEach(function(p, i){ if (i) xx += s * 0.32; var w = D.tw(ctx, p[0], s, 800); if (p[3]) D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "rgba(244,197,66,.28)" : "rgba(244,197,66,.42)"; D.rr(ctx, xx - 3, y - s * 0.78, w + 6, s * 1.5, 5); ctx.fill(); }); if (p[4]) D.line(ctx, [[xx - 3, y + s * 0.40], [xx + (w + 4) * Math.min(1, p[4]) - 3, y + s * 0.40 - s * 0.46 * Math.min(1, p[4])]], D.RED, 2.4); D.T(ctx, p[0], xx, y, {s:s, w:800, a:"left", c:p[1]}); xx += w; }); return s; }
    function larg(ctx, E, s){ var w = 0; E.forEach(function(T){ T.forEach(function(t, i){ w += D.tw(ctx, coef(t[0], SPC[t[1]].t), s, 800) + (i ? D.tw(ctx, "+", s, 800) + s * 0.64 : 0); }); }); return w + (E.length > 1 ? D.tw(ctx, "→", s, 800) + s * 0.64 : 0); }
    function pick(L, s, mw){ return X.pick(c.ctx, L, s, 800, mw); }
    /* balance à deux plateaux : tl = inclinaison (−1 à 1, + = la droite descend) */
    function balance(ctx, yb, tw, tl, act, al, big){ var W = c.W, xm = W / 2, xl = W * 0.262, xr = W - xl, dy = tl * (big ? 13 : 9), yB = yb + (big ? 17 : 14), dk = D.dk(ctx); ctx.save(); ctx.globalAlpha *= al;
      D.shadow(ctx, xm, yB + (big ? 34 : 26), big ? 70 : 52, 4, 0.2);
      D.raw(ctx, function(){ var ST = dk ? ["#8f9db2", "#5c6a80"] : ["#aab5c4", "#6f7d90"], yf = yB + (big ? 32 : 25);
        ctx.fillStyle = D.lin(ctx, 0, yB, 0, yf, [[0, ST[0]], [1, ST[1]]]); ctx.beginPath(); ctx.moveTo(xm - 5, yB); ctx.lineTo(xm + 5, yB); ctx.lineTo(xm + (big ? 34 : 26), yf); ctx.lineTo(xm - (big ? 34 : 26), yf); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = ST[1]; ctx.lineWidth = 5.5; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xl, yB - dy); ctx.lineTo(xr, yB + dy); ctx.stroke(); ctx.strokeStyle = ST[0]; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(xl, yB - dy - 1); ctx.lineTo(xr, yB + dy - 1); ctx.stroke();
        [[xl, -dy], [xr, dy]].forEach(function(q){ ctx.fillStyle = ST[1]; ctx.fillRect(q[0] - 2.5, yb + q[1] + 3, 5, yB - yb - 3); ctx.fillStyle = D.lin(ctx, q[0] - tw / 2, 0, q[0] + tw / 2, 0, [[0, ST[1]], [0.25, dk ? "#c5cfdd" : "#e3e8ef"], [0.6, ST[0]], [1, ST[1]]]); D.rr(ctx, q[0] - tw / 2, yb + q[1], tw, 5, 2.5); ctx.fill(); }); });
      var col = act.t === "charge" ? "#7a5a00" : act.t === "H" ? "#7d8896" : EL[act.t] || D.MUT, r = big ? 16 : 14; D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(xm, yB, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.stroke(); D.T(ctx, act.t === "charge" ? "+/−" : act.t, xm, yB + 0.5, {s:act.t === "charge" ? 12 : 14, w:800, c:col}); });
      ctx.restore(); return dy; }
    /* comptage : une pastille par élément, puis la charge ; l'élément comparé est cerclé */
    function pastilles(ctx, E, act, y, x0, x1, fq, fa){ var a = compte(E[0]), b = compte(E[1]), els = [], e, mob = c.W < 420; for (e in a.at) els.push(e); for (e in b.at) if (els.indexOf(e) < 0) els.push(e); els.sort(function(p, q){ var r = {O:1, H:2}; return (r[p] || 0) - (r[q] || 0); });
      var L = els.map(function(z){ return [z, a.at[z] || 0, b.at[z] || 0, z]; }); L.push(["charge", sgn(a.q), sgn(b.q), "charge"]); var s = 14, gp = 6, pd = 14, W0 = x1 - x0;
      function T0(q, sh){ return (sh && q[0] === "charge" ? "ch." : q[0]) + " " + q[1] + (q[1] === q[2] ? (sh ? "=" : " = ") : sh ? "≠" : " ≠ ") + q[2]; } function wd(z, sh){ return L.reduce(function(m, q){ return m + D.tw(ctx, T0(q, sh), z, 800) + pd; }, (L.length - 1) * gp); }
      var sh = false; if (wd(12.5, false) > W0) sh = true; while (s > 11 && wd(s, sh) > W0) s -= 0.5; if (sh && wd(s, sh) > W0){ gp = 3; pd = 9; } var x = (x0 + x1 - wd(s, sh)) / 2;
      L.forEach(function(q){ var ok = q[1] === q[2], w = D.tw(ctx, T0(q, sh), s, 800) + pd, on = act === q[3], col = ok ? D.GREEN : D.RED, ga = ctx.globalAlpha; ctx.globalAlpha = ga * (q[3] === "charge" ? fq == null ? 1 : fq : fa == null ? 1 : fa); D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? (ok ? "rgba(62,207,154,.14)" : "rgba(255,122,122,.16)") : ok ? "#e6f3ee" : "#fbeae8"; D.rr(ctx, x, y - 12, w, 24, 8); ctx.fill(); }); if (on){ ctx.strokeStyle = col; ctx.lineWidth = 2; D.rr(ctx, x, y - 12, w, 24, 8); ctx.stroke(); } D.T(ctx, T0(q, sh), x + pd / 2, y + 0.5, {s:s, w:800, a:"left", c:col}); ctx.globalAlpha = ga; x += w + gp; });
      return L.every(function(q){ return q[1] === q[2]; }); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), r = rx(), K = kinds(), n = D.clamp(st.n, 1, K.length), kd = K[n - 1], ts = st.ts, last = r.b ? 5 : 3, T = st.T;
      var pr = {couple:-1, O:0, H:1, e:2, OH:3}[kd], on = ts >= RT0, v = pr == null ? last : kd === "OH" ? (ts < RT0 ? 3 : ts < TO ? 4 : 5) : on ? pr + 1 : pr, m = r.m, ne = r.r[7] * m[0];
      var mul = kd === "somme" || (kd === "mult" && on), HD = [[r.r, true], [r.o, false]].map(function(h, i){ return mul ? foisEq(demiEq(h[0], h[1], last), m[i]) : demiEq(h[0], h[1], v); }), B = bilanEq(foisEq(demiEq(r.r, true, last), m[0]), foisEq(demiEq(r.o, false, last), m[1]));
      /* étape finale : les électrons passent (0,3 → 1,9 s), les autres espèces communes se simplifient, puis tout se regroupe */
      var som = kd === "somme", oth = Object.keys(B.can).filter(function(s){ return s !== "e"; }), tE = 1.5, tS = tE + 0.35, tC = oth.length ? 0.9 : 0, t0 = tS + tC + 0.1, nf = ne / B.g, mg = som ? D.ease(X.u(ts, t0, t0 + 0.7)) : 0;
      function act(h, i){ return kd === "couple" ? h[4] : kd === "O" ? "O" : kd === "H" ? "H" : "charge"; }
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- bandeau ---- */
      var A0 = demiEq(r.r, true, pr == null ? last : pr), A1 = demiEq(r.o, false, pr == null ? last : pr), ce = function(E, z){ var a = compte(E[0]), b = compte(E[1]); return z === "charge" ? [sgn(a.q), sgn(b.q)] : [a.at[z] || 0, b.at[z] || 0]; };
      var big, sm, bc = D.INK, wm = W - 46, hh = r.r[5] || r.r[6] ? [r.r, A0] : [r.o, A1], q = ce(hh[1], act(hh[0]));
      if (kd === "couple"){ big = r.q; sm = demo.on ? "Combien d’électrons sont échangés ?" : pick(["Réduction de " + SPC[r.r[0]].t + ", oxydation de " + SPC[r.o[0]].t, "une réduction, une oxydation"], 13, wm); }
      else if (kd === "O"){ big = on ? "O : on ajoute " + coef(r.r[5] || r.o[5], "H₂O") : "O : " + q[0] + " à gauche, " + q[1] + " à droite"; bc = on ? D.GREEN : D.RED; sm = pick(["une molécule d’eau par oxygène manquant", "une H₂O par O manquant"], 13, wm); }
      else if (kd === "H"){ big = on ? "H : on ajoute " + [r.r[6], r.o[6]].filter(Boolean).map(function(z){ return z + " H⁺"; }).join(" et ") : "H : " + q[0] + " à gauche, " + q[1] + " à droite"; bc = on ? D.GREEN : D.RED; sm = pick(["un ion H⁺ par hydrogène manquant", "un H⁺ par H manquant"], 13, wm); }
      else if (kd === "e"){ q = ce(A0, "charge"); big = on ? r.r[7] + " e⁻ captés, " + r.o[7] + " e⁻ cédé" + (r.o[7] > 1 ? "s" : "") : X.pick(ctx, ["Charge : " + q[0] + " à gauche, " + q[1] + " à droite", "Charge : " + q[0] + " ≠ " + q[1]], 20, 800, wm); bc = on ? D.GREEN : D.RED; sm = on ? pick(["les électrons rééquilibrent la charge", "les e⁻ rééquilibrent la charge"], 13, wm) : "le côté le plus positif descend"; }
      else if (kd === "OH"){ var hh2 = r.r[6] || r.o[6]; big = ts < RT0 ? "Milieu basique : pas de H⁺" : ts < TO ? "+ " + hh2 + " OH⁻ de chaque côté" : "Plus aucun H⁺"; bc = ts < RT0 ? D.RED : D.GREEN; sm = ts < TO ? hh2 + " H⁺ + " + hh2 + " OH⁻ → " + hh2 + " H₂O" : pick(["l’eau présente des deux côtés se simplifie", "l’eau se simplifie"], 13, wm); }
      else if (kd === "mult"){ big = on || m[0] * m[1] === 1 ? ne + " e⁻ captés = " + ne + " e⁻ cédés" : r.r[7] + " e⁻ captés ≠ " + r.o[7] + " e⁻ cédé" + (r.o[7] > 1 ? "s" : ""); bc = on || m[0] * m[1] === 1 ? D.GREEN : D.RED; sm = m[0] * m[1] === 1 ? "déjà égaux : rien à multiplier" : m[0] === 1 ? "on multiplie l’oxydation par " + m[1] : pick(["on multiplie la réduction par " + m[0] + ", l’oxydation par " + m[1], "réduction × " + m[0] + ", oxydation × " + m[1]], 13, wm); }
      else { var sO = SPC[r.o[0]].t, sR = SPC[r.r[0]].t, wb = W - 50 - (mob ? 0 : D.tagW(ctx, "étape 6/6", {s:13}) + 10); big = ts >= tE ? "Les " + ne + " e⁻ se simplifient" : X.pick(ctx, sO === sR ? ["Les " + ne + " e⁻ passent d’un " + sO + " à l’autre", ne + " e⁻ : d’un " + sO + " à l’autre"] : ["Les " + ne + " e⁻ passent de " + sO + " à " + sR, ne + " e⁻ : " + sO + " → " + sR], 19, 800, wb); bc = CE; sm = ts < tE ? pick(["cédés par l’oxydation, captés par la réduction", "cédés, puis captés"], 13, wm) : ts < tS || !oth.length ? pick(["autant d’électrons cédés que captés", "autant de cédés que de captés"], 13, wm) : oth.map(function(z){ return B.can[z] + " " + SPC[z].t + " aussi se simplifient"; }).join(", "); }
      if (mg > 0.35){ var fe = B.g > 1 ? [ne + " e⁻ échangés, puis " + nf + " e⁻ après division par " + B.g, ne + " e⁻, puis " + nf + " e⁻ (÷ " + B.g + ")"] : [ne + " e⁻ cédés = " + ne + " e⁻ captés : ils n’apparaissent plus", ne + " e⁻ échangés, simplifiés"]; D.card(ctx, 10, 10, W - 20, 72, {stroke:"rgba(15,122,92,.5)"}); var es = 20; ctx.save(); ctx.font = D.font(20, 800); var ws = D.tw(ctx, txtEq(B.fin), 14.5, 800) * 1.06; ctx.restore();
        if (ws <= W - 40){ eqn(ctx, B.fin, W / 2, 36, W - 40, es); txt(ctx, fe, W / 2, 64, 15, W - 44, {c:D.GREEN}); }
        else { var tl = txtEq(B.fin).split(" → "); txt(ctx, tl[0], W / 2, 26, 18, W - 40, {}); txt(ctx, "→ " + tl[1], W / 2, 47, 18, W - 40, {}); txt(ctx, fe.slice(1), W / 2, 68, 13, W - 44, {c:D.GREEN}); } }
      else X.head(ctx, W, [[big, bc]], sm, mob ? null : {t:"étape " + n + "/" + K.length, c:D.MUT}, {sw:700, sc:D.INK, ss:mob ? 14 : 15});
      /* ---- deux demi-équations ---- */
      var y0 = 90, fh = 32, yF = H - 10 - fh, hp = (yF - 8 - y0 - 8) / 2, xl = W * 0.262, xr = W - xl, tw = Math.min(xl * 2 - (mob ? 36 : 44), 300), hm = hp - 142, yT = hp - 74, items = [], al = 1 - X.u(mg, 0, 0.45), au = X.u(mg, 0.45, 1);
      var full = [[r.r, true, 0], [r.o, false, 1]].map(function(h){ return kd === "mult" && on || som ? foisEq(demiEq(h[0], h[1], last), m[h[2]]) : demiEq(h[0], h[1], 3); });
      if (al < 1) D.card(ctx, 10, y0, W - 20, 2 * hp + 8);
      [0, 1].forEach(function(i){ var red = !i, h = red ? r.r : r.o, y = y0 + i * (hp + 8), col = red ? D.BLUE : D.RED, E = HD[i], hot = act(h), nul = (kd === "O" || kd === "H") && !(red ? h[kd === "O" ? 5 : 6] : h[kd === "O" ? 5 : 6]);
        if (al > 0){ ctx.save(); ctx.globalAlpha = al; if (al >= 1) D.card(ctx, 10, y, W - 20, hp);
          D.raw(ctx, function(){ ctx.fillStyle = dk ? D.nhex(col) : col; D.rr(ctx, 18, y + 12, 4, 18, 2); ctx.fill(); });
          var tt = pick(red ? ["Réduction : " + SPC[h[0]].t + " capte des électrons", "Réduction (+ e⁻)"] : ["Oxydation : " + SPC[h[0]].t + " cède des électrons", "Oxydation (− e⁻)"], 14, W - 130); D.T(ctx, tt, 29, y + 21, {s:mob ? 14 : 15, w:800, a:"left", c:col});
          if (mul || v >= 3){ var nh = h[7] * (mul ? m[i] : 1), tg = (mul && m[i] > 1 ? m[i] + " × " + h[7] + " = " : "") + nh + " e⁻"; D.tag(ctx, tg, W - 20, y + 21, {s:14, a:"right", c:CE, stroke:CE}); }
          var neu = {}, P0 = kd === "mult" ? demiEq(h, red, last) : pr != null ? demiEq(h, red, kd === "OH" && ts >= TO ? 4 : pr) : null; if (P0 && on && !som) [0, 1].forEach(function(s){ E[s].forEach(function(t){ if (!P0[s].some(function(z){ return z[0] === t[0] && z[1] === t[1]; })) neu[(s ? "R" : "L") + t[1]] = 1; }); });
          var bar = {}; if (som){ bar[(red ? "L" : "R") + "e"] = X.u(ts, tE, tS); oth.forEach(function(z){ if (B.can[z] === (E[red ? 0 : 1].filter(function(t){ return t[1] === z; })[0] || [0])[0]) bar[(red ? "L" : "R") + z] = X.u(ts, tS + tC - 0.3, tS + tC); }); }
          eqn(ctx, E, W / 2, y + 49, W - 44, mob ? 17 : 20, {neu:neu, barre:bar}); pastilles(ctx, E, som ? null : hot, y + hp - 16, 18, W - 18, som ? 1 - 0.75 * X.u(ts, 0.15, 0.5) : 1, som && oth.length ? 1 - 0.75 * X.u(ts, tS, tS + 0.3) : 1);
          if (kd === "e" && red && !mob && Math.abs(st.tilt[0]) > 0.04){ var g9 = ctx.globalAlpha; ctx.globalAlpha = g9 * D.clamp(Math.abs(st.tilt[0]) * 3, 0, 1); txt(ctx, ["le côté le plus positif descend", "le côté positif descend"], W / 2 + 44, y + yT + 37, 13, W / 2 - 66, {a:"left", c:"#7a5a00"}); ctx.globalAlpha = g9; } ctx.restore(); }
        /* inclinaison : nombre d'atomes comparé, ou charge (le plateau le plus positif descend) */
        var ca = ce(E, "x"), a0 = compte(E[0]), b0 = compte(E[1]), df = hot === "charge" || som ? b0.q - a0.q : (b0.at[hot] || 0) - (a0.at[hot] || 0), tg2 = D.clamp(df / 3, -1, 1); if (som) tg2 = 0; st.tilt[i] = st.fresh ? tg2 : st.tilt[i] + (tg2 - st.tilt[i]) * (1 - Math.exp(-7 * st.dt)); var wob = Math.abs(tg2 - st.tilt[i]) > 0.02 ? 0 : Math.sin(T * 1.6 + i) * 0.035;
        var dy = al > 0 ? balance(ctx, y + yT, tw, st.tilt[i] + wob, {t:hot}, al) : 0; if (nul && al >= 1) D.T(ctx, "rien à ajouter", W / 2, y + 71, {s:13, w:700, c:D.MUT, halo:X.halo(ctx)});
        var u = echelleU([full[i][0], full[i][1], E[0], E[1]], tw - 6, hm, mob ? 30 : 34); var fx = !mul && v <= 3, EP = fx ? full[i] : E; [0, 1].forEach(function(s){ var nb = {}; if (fx) E[s].forEach(function(t){ nb[t[1]] = t[0]; }); (plateau(EP[s], s ? xr : xl, tw - 6, y + yT + (s ? dy : -dy), hm + 4, u, function(id, j){ return i + (s ? "R" : "L") + id + "." + j; }) || []).forEach(function(z){ if (fx && +z.k.split(".")[1] >= (nb[z.id] || 0)) return; z.vide = red && z.id === "e"; z.i = i; z.cnt = (kd === "couple" || kd === "O" || kd === "H") ? hot : null; items.push(z); }); }); });
      /* ---- bilan sur une seule balance ---- */
      var by = {}; items.forEach(function(z){ by[z.k] = z; });
      if (som){ var hb = 2 * hp + 8, yTb = y0 + hb - (mob ? 150 : 142), twb = Math.min(xl * 2 - (mob ? 32 : 40), 340), L1 = foisEq(demiEq(r.r, true, last), m[0]), L2 = foisEq(demiEq(r.o, false, last), m[1]), b1 = {Le:1}, b2 = {Re:1}, mx = W - 40, RW = [], ey = y0 + (mob ? 48 : 52), ls = 20, dl; oth.forEach(function(z){ L2[1].forEach(function(t){ if (t[1] === z) b2["R" + z] = 1; }); });
        /* lignes de l'addition : une équation trop longue passe sur deux lignes ; sur téléphone la somme est déjà dans le bandeau */
        [[L1, b1], [L2, b2]].concat(mob && B.g === 1 ? [] : [[B.tot, null, 1]]).forEach(function(q){ var two = larg(ctx, q[0], mob ? 17 : 15) > mx; (two ? [[q[0][0]], [[], q[0][1]]] : [q[0]]).forEach(function(E2, h){ RW.push([E2, q[1], q[2] && !h]); while (ls > 13 && larg(ctx, E2, ls) > mx - (two && h ? ls * 1.6 : 0)) ls -= 0.5; }); }); dl = mob ? ls + 7 : 35;
        var extra = B.g > 1 ? ["tous les coefficients sont divisés par " + B.g, "on divise tout par " + B.g] : oth.length ? [oth.map(function(z){ var q1 = L1[0].filter(function(t){ return t[1] === z; })[0]; return q1[0] + " − " + B.can[z] + " = " + (q1[0] - B.can[z]) + " " + SPC[z].t; }).join(", ")] : null, yf = ey + (RW.length - 1) * dl + (extra ? dl : 0) + 12, hmb = yTb - yf - 26, ub = echelleU(B.fin, twb - 6, hmb, mob ? 44 : 50, mob);
        /* place libre entre l'addition et les entités : on écarte les lignes */
        var tp = 1e9; [0, 1].forEach(function(z){ (plateau(B.fin[z], 0, twb - 6, yTb, hmb + 4, ub, function(){ return ""; }, mob) || []).forEach(function(q){ tp = Math.min(tp, q.y - SPC[q.id].h / 2 * ub - 26); }); }); if (tp - yf > 26) dl += Math.min(mob ? 13 : 8, (tp - yf - 16) / (RW.length + (extra ? 1 : 0)));
        if (au > 0){ ctx.save(); ctx.globalAlpha = au; var lx = W / 2; D.T(ctx, "On additionne", 24, y0 + (mob ? 20 : 22), {s:16, w:800, a:"left", c:D.INK});
          RW.forEach(function(q, h){ var yy = ey + h * dl; if (q[2]) D.line(ctx, [[34, yy - dl * 0.53], [W - 34, yy - dl * 0.53]], D.MUT, 1.6); eqn(ctx, q[0], lx, yy, mx, ls, {barre:q[1]}); }); if (extra) txt(ctx, extra, lx, ey + RW.length * dl - 2, 15, mx, {c:D.GREEN}); ctx.restore();
          balance(ctx, yTb, twb, Math.sin(T * 1.6) * 0.03, {t:"charge"}, au, true); ctx.save(); ctx.globalAlpha = au; pastilles(ctx, B.fin, "charge", yTb + 74, 18, W - 18); txt(ctx, ["mêmes atomes et même charge des deux côtés", "mêmes atomes, même charge"], lx, yTb + 108, 15, W - 44, {c:D.GREEN}); ctx.restore(); }
        /* électrons et espèces communes : de l'oxydation (à droite) vers la réduction (à gauche) */
        var used = {}; Object.keys(B.can).forEach(function(id){ var N = B.can[id], ta = id === "e" ? 0.2 : tS, tb = id === "e" ? tE : tS + tC, d = id === "e" ? 0.75 : 0.5, eau = id === "e"; var VL = []; for (var j = 0; j < N; j++){ var a = by["1R" + id + "." + (N - 1 - j)], b = by["0L" + id + "." + j];   /* le haut du tas part en premier, le bas du tas d'arrivée se remplit en premier ; la file monte, puis passe entre les deux plateaux */ if (!a || !b) continue; var f = X.u(ts, ta + (tb - ta - d) * j / Math.max(1, N - 1), ta + (tb - ta - d) * j / Math.max(1, N - 1) + d), e = D.ease(f); used[a.k] = used[b.k] = 1; a.u = D.lerp(a.u, b.u, e); var e2 = 1 - e, k0 = e2 * e2 * e2, k1 = 3 * e * e2 * e2, k2 = 3 * e * e * e2, k3 = e * e * e; a.y = k0 * a.y + k1 * (a.y - (W > 600 ? 95 : 62)) + k2 * (y0 + yT + 46) + k3 * b.y; a.x = (k0 + k1) * a.x + k2 * (W / 2) + k3 * b.x; VL.push({z:a, x:a.x, y:a.y, c:[[0, 0, (id === "e" ? ERA.e : ERA.H) * a.u]], m:f > 0 && f < 1 ? 1 : 0}); a.top = 1; a.fix = 1; if (f >= 1){ a.gone = X.u(ts, tb, tb + 0.35); b.gone = eau ? 1 : a.gone; } if (eau && f >= 1) a.lit = 1 - X.u(ts, tb, tb + 0.3); } X.sep(VL, 1.5, 40); VL.forEach(function(q){ if (q.m){ q.z.x = q.x; q.z.y = q.y; } }); });
        /* places finales */
        var pool = {}, LG = {}, DS = {}; items.forEach(function(z){ if (used[z.k]) return; var q0 = z.k.charAt(1) + z.id; (pool[q0] = pool[q0] || []).push(z); });
        [0, 1].forEach(function(s){ (plateau(B.fin[s], s ? xr : xl, twb - 6, yTb, hmb + 4, ub, function(id){ return id; }, mob) || []).forEach(function(z){ var lb = (s ? "R" : "L") + z.id, g0 = LG[lb] = LG[lb] || {id:z.id, a:1e9, b:-1e9, y:1e9}, p0 = SPC[z.id]; g0.a = Math.min(g0.a, z.x - p0.w / 2 * z.u); g0.b = Math.max(g0.b, z.x + p0.w / 2 * z.u); g0.y = Math.min(g0.y, z.y - p0.h / 2 * z.u); (DS[lb] = DS[lb] || []).push(z); }); });
        Object.keys(DS).forEach(function(lb){ var P = pool[lb] || [], Z = DS[lb], n0 = Math.min(P.length, Z.length), ok = false, i, j, m0, cz; function mid(L){ var a = [0, 0]; L.forEach(function(q){ a[0] += q.x / L.length; a[1] += q.y / L.length; }); return a; } if (!n0) return; m0 = mid(P); cz = mid(Z); function dd(p, z){ var a = p.x - m0[0] - z.x + cz[0], b = p.y - m0[1] - z.y + cz[1]; return a * a + b * b; }
          while (!ok){ ok = true; for (i = 0; i < n0; i++) for (j = i + 1; j < Math.max(n0, P.length); j++){ var c0 = dd(P[i], Z[i]) + (j < n0 ? dd(P[j], Z[j]) : 0), c1 = dd(P[j], Z[i]) + (j < n0 ? dd(P[i], Z[j]) : 0); if (c1 < c0 - 1e-6){ var tm = P[i]; P[i] = P[j]; P[j] = tm; ok = false; } } }
          for (i = 0; i < n0; i++){ P[i].fx = Z[i].x; P[i].fy = Z[i].y; P[i].fu = Z[i].u; } });
        items.forEach(function(z){ if (used[z.k]) return; if (z.fx == null) z.gone = Math.max(z.gone || 0, X.u(mg, 0.2, 0.9)); else { z.x = D.lerp(z.x, z.fx, mg); z.y = D.lerp(z.y, z.fy, mg); z.u = D.lerp(z.u, z.fu, mg); z.fix = mg > 0 ? 1 : 0; } }); if (ts > t0 + 0.7){ ctx.save(); ctx.globalAlpha = X.u(ts, t0 + 0.7, t0 + 1); Object.keys(LG).forEach(function(q1){ var g1 = LG[q1]; D.T(ctx, SPC[g1.id].t, (g1.a + g1.b) / 2, g1.y - 14, {s:mob ? 12.5 : 15, w:800, c:D.MUT}); }); ctx.restore(); } }
      /* atomes non comptés à cette étape : estompés */
      [0, 1].forEach(function(i){ Object.keys(EL).forEach(function(el){ var h = i ? r.o : r.r, ct = kd === "couple" ? h[4] : kd === "O" || kd === "H" ? kd : null, g = ct && ct !== el ? 0.4 : 1, q = i + el; st.pal[q] = st.pal[q] == null || st.fresh ? g : st.pal[q] + (g - st.pal[q]) * (1 - Math.exp(-9 * st.dt)); }); });
      /* ---- entités : chacune glisse vers sa place, une nouvelle grandit ---- */
      var N2 = {}, kr = 1 - Math.exp(-11 * st.dt); items.forEach(function(z){ var o = st.it[z.k]; if (!o || o.id !== z.id) o = {id:z.id, x:z.x, y:z.y, u:z.u, k:st.fresh ? 1 : 0}; if (z.fix){ o.x = z.x; o.y = z.y; o.u = z.u; } else { o.x += (z.x - o.x) * kr; o.y += (z.y - o.y) * Math.max(kr, 0.35); o.u += (z.u - o.u) * kr; } o.k = Math.min(1, o.k + st.dt / 0.35); o.z = z; N2[z.k] = o; });
      st.it = N2; st.fresh = false; Object.keys(N2).map(function(z){ return N2[z]; }).sort(function(a, b){ return (a.z.top || 0) - (b.z.top || 0); }).forEach(function(o){ var g = 1 - (o.z.gone || 0), kk = D.ease(o.k) * (1 + 0.14 * Math.sin(o.k * Math.PI)); if (g <= 0.02) return; ctx.save(); ctx.globalAlpha = g; if (o.z.lit) D.raw(ctx, function(){ D.glow(ctx, o.x, o.y, o.u * 0.5, "#ffd35c", 0.8 * o.z.lit); }); dessSp(ctx, o.id, o.x, o.y, o.u, kk, o.z.vide, false, function(el){ var c0 = st.pal[o.z.i + el]; return c0 == null ? 1 : c0; }); ctx.restore(); });
      /* ---- frise des étapes ---- */
      G.fr = [10, yF, W - 10]; var LB = {couple:r.r[4] === r.o[4] ? r.r[4] : r.r[4] + ", " + r.o[4], O:"O", H:"H", e:"e⁻", OH:"OH⁻", mult:"× n", somme:"somme"}, bw = (W - 20) / K.length; K.forEach(function(z, j){ var x = 10 + j * bw, cur = j + 1 === n, dn = j + 1 < n; D.raw(ctx, function(){ D.rr(ctx, x + 2, yF, bw - 4, fh, 9); ctx.fillStyle = cur ? "#0f7a5c" : dn ? (dk ? "rgba(62,207,154,.18)" : "#dcefe8") : dk ? "#16243a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = cur || dn ? "rgba(15,122,92,.45)" : dk ? D.N.edge : "rgba(15,27,45,.14)"; ctx.lineWidth = 1; ctx.stroke(); }); var s0 = 14, l0 = z === "somme" && bw < 46 ? "Σ" : LB[z]; while (s0 > 11 && D.tw(ctx, l0, s0, 800) > bw - 8) s0 -= 0.5; if (cur) D.raw(ctx, function(){ D.T(ctx, l0, x + bw / 2, yF + fh / 2 + 0.5, {s:s0, w:800, c:"#ffffff"}); }); else D.T(ctx, l0, x + bw / 2, yF + fh / 2 + 0.5, {s:s0, w:800, c:dn ? D.GREEN : D.MUT}); });
      /* ---- lectures et note ---- */
      var fini = som && mg > 0.35, okA, okQ; function eqAt(E){ var a = compte(E[0]), b = compte(E[1]), z, ok = true; for (z in a.at) if (a.at[z] !== b.at[z]) ok = false; for (z in b.at) if (a.at[z] !== b.at[z]) ok = false; return [ok, a.q === b.q]; } var e1 = eqAt(HD[0]), e2 = eqAt(HD[1]); okA = e1[0] && e2[0]; okQ = e1[1] && e2[1];
      ro.set(0, okA ? "équilibrés" : "à équilibrer"); ro.set(1, okQ ? "équilibrées" : "à équilibrer"); ro.set(2, som && mg > 0.35 && B.g > 1 ? nf + " e⁻ (" + ne + " avant division)" : mul ? ne + " e⁻" : v >= 3 ? r.r[7] + " captés, " + r.o[7] + " cédé" + (r.o[7] > 1 ? "s" : "") : "—");
      var solid = r.r[2] === "MnO2" ? " MnO₂ est un solide brun : on dessine une unité MnO₂. En réalité, I₂ n’est pas stable en milieu basique : il s’y dismute (I⁻ et IO₃⁻). On s’arrête ici à I₂, pour l’exercice d’écriture." : "";
      if (!fini) nt.set(kd === "couple" ? "On écrit chaque couple séparément et on équilibre d’abord l’élément qui change de nombre d’oxydation (" + (r.r[4] === r.o[4] ? r.r[4] : r.r[4] + " et " + r.o[4]) + ")." + solid : kd === "O" || kd === "H" ? "Les pastilles rouges disent ce qu’il reste à équilibrer : O avec H₂O, puis H avec H⁺, puis les charges avec des électrons." : kd === "e" ? "Les électrons s’écrivent à gauche dans la réduction (captés, places en pointillé) et à droite dans l’oxydation (cédés). Le côté le plus positif descend." : kd === "OH" ? "En milieu basique, on ajoute autant de OH⁻ que de H⁺ de chaque côté : H⁺ + OH⁻ → H₂O, puis on simplifie l’eau." + solid : kd === "mult" ? "Les deux demi-équations doivent échanger le même nombre d’électrons : " + ne + "." : "Les électrons cédés par l’oxydation sont exactement ceux que capte la réduction.", "");
      else nt.set("<b>Bilan :</b> " + txtEq(B.fin) + "<br>" + (r.b ? "Milieu basique : aucun H⁺ dans le bilan." : "Milieu acide : les H⁺ restent dans le bilan.") + (r.r[0] === r.o[0] ? "<br>Dismutation : le même élément (Cl) est oxydé et réduit. Bilan divisé par " + B.g + " : " + nf + " électron échangé par Cl₂ consommé." : "") + solid, "ok");
    }
    go(1); k.draw(render);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; st.ts += dt;
      if (demo.on){ var kd = kinds()[st.n - 1]; if (kd === "somme"){ if (st.ts > FIN){ st.di = (st.di + 1) % SEQ.length; start(); } } else if (st.ts > DUR[kd]) go(st.n + 1); }
      render(); }).play();
  }
});
