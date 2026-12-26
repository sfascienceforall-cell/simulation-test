/* ---------- 1. Addition électrophile : les deux carbocations côte à côte, profil d'énergie qui se trace (refonte vague 7, 26/12/2026) ---------- */
/* d = degré du cation si le + est sur Cb ou sur Ca ; al = groupes alkyle voisins ; p = produits [formule, nom] pour HBr et H₂O : Cb porte le nucléophile, puis Ca */
var AE = {
  pr:{d:[2, 1], hbr:[["CH₃–CHBr–CH₃", "2-bromopropane"], ["CH₃–CH₂–CH₂Br", "1-bromopropane"]], h2o:[["CH₃–CHOH–CH₃", "propan-2-ol"], ["CH₃–CH₂–CH₂OH", "propan-1-ol"]]},
  ib:{d:[3, 1], hbr:[["(CH₃)₃C–Br", "2-bromo-2-méthylpropane"], ["(CH₃)₂CH–CH₂Br", "1-bromo-2-méthylpropane"]], h2o:[["(CH₃)₃C–OH", "2-méthylpropan-2-ol"], ["(CH₃)₂CH–CH₂OH", "2-méthylpropan-1-ol"]]},
  b1:{d:[2, 1], rac:1, hbr:[["CH₃–CHBr–CH₂–CH₃", "2-bromobutane"], ["CH₃–(CH₂)₂–CH₂Br", "1-bromobutane"]], h2o:[["CH₃–CHOH–CH₂–CH₃", "butan-2-ol"], ["CH₃–(CH₂)₂–CH₂OH", "butan-1-ol"]]},
  ch:{d:[2, 2], hbr:[["C₆H₁₁–Br", "bromocyclohexane"], ["C₆H₁₁–Br", "bromocyclohexane"]], h2o:[["C₆H₁₁–OH", "cyclohexanol"], ["C₆H₁₁–OH", "cyclohexanol"]]},
  mb2:{d:[3, 2], hbr:[["(CH₃)₂CBr–CH₂–CH₃", "2-bromo-2-méthylbutane"], ["(CH₃)₂CH–CHBr–CH₃", "2-bromo-3-méthylbutane"]], h2o:[["(CH₃)₂COH–CH₂–CH₃", "2-méthylbutan-2-ol"], ["(CH₃)₂CH–CHOH–CH₃", "3-méthylbutan-2-ol"]]},
  mb1:{d:[2, 1], tr:1, hbr:[["(CH₃)₂CBr–CH₂–CH₃", "2-bromo-2-méthylbutane"], ["(CH₃)₂CH–CH₂–CH₂Br", "1-bromo-3-méthylbutane"]], h2o:[["(CH₃)₂COH–CH₂–CH₃", "2-méthylbutan-2-ol"], ["(CH₃)₂CH–CH₂–CH₂OH", "3-méthylbutan-1-ol"]]}
};
var DEG = ["", "primaire", "secondaire", "tertiaire"], NIV = {1:190, 2:120, 3:70}, NBA = ["", "1 groupe alkyle donneur", "2 groupes alkyle donneurs", "3 groupes alkyle donneurs"], NBS = ["", "1 alkyle donneur", "2 alkyles donneurs", "3 alkyles donneurs"];
/* profil : énergie (échelle libre) le long des images clés ; bosse = état de transition */
function profil(q, deg, tr, s0){ var F = q.F, E = [], W = [], H = [], e = 20, i, n = F.length; F.forEach(function(f, j){ if (f.k === "cation") e = NIV[deg]; if (f.k === "transpose") e = NIV[deg + 1]; if (f.k === "oxonium") e = -2; if (f.k === "produit") e = -34; E.push(e); });
  for (i = 0; i < n - 1; i++){ var k = F[i + 1].k; W.push(k === "pres" ? 0.10 : k === "cation" ? 0.9 : k === "aligne" ? 0.06 : k === "transpose" ? 0.5 : k === "Nu" ? 0.16 : k === "base" ? 0.12 : k === "oxonium" ? 0.55 : F[i].k === "base" ? 0.45 : 0.72); H.push(k === "cation" ? 45 : k === "transpose" ? 22 : (k === "oxonium" || (k === "produit" && F[i].k === "Nu")) ? 24 : k === "produit" ? 20 : 0); }
  var X0 = [0], s = 0; W.forEach(function(w){ s += w; X0.push(s); }); if (s0) s = s0; return {E:E, W:W, H:H, s:s, X:X0.map(function(x){ return x / s; })}; }
function surProfil(p, f){ var n = p.W.length, i = Math.min(n - 1, Math.max(0, Math.floor(f))), u = Math.min(1, f - i), a = p.E[i], b = p.E[i + 1], x = p.X[i] + (p.X[i + 1] - p.X[i]) * u; if (!p.H[i]) return [x, a + (b - a) * u];
  /* sommet en us, demi-cosinus de part et d'autre : la courbe passe par les deux niveaux et par le sommet */
  var t = Math.max(a, b) + p.H[i], r = Math.sqrt((t - a) / Math.max(1, t - b)), us = r / (1 + r); us = D.clamp(us, 0.3, 0.7); return [x, u < us ? a + (t - a) * (1 - Math.cos(Math.PI * u / us)) / 2 : b + (t - b) * (1 - Math.cos(Math.PI * (1 - u) / (1 - us))) / 2]; }

SFA.sim({
  id:"uc-c09-addition-electrophile", ch:"c09", tag:"Markovnikov",
  titre:"Additions sur un alcène : produit, cation et mécanisme",
  resume:"H⁺ se fixe sur l’un ou l’autre carbone de C=C : les deux carbocations en 3D, côte à côte, et leur profil d’énergie. Le plus stable gagne (Markovnikov).",
  but:"H⁺ peut se fixer sur l’un ou l’autre carbone de la double liaison : les deux carbocations se forment côte à côte, pendant que leurs profils d’énergie se tracent. Le plus stable l’emporte, puis Br⁻ ou H₂O s’y fixe. Glisse sur une molécule pour la tourner, touche l’autre cation pour suivre sa voie, glisse sur le profil pour avancer ou reculer.",
  aRetenir:"Cation : 3° &gt; 2° &gt; 1° (hyperconjugaison, effet inductif donneur des groupes alkyle). Markovnikov : H va sur le carbone le plus hydrogéné, le nucléophile sur le carbone le plus substitué, car on passe par le cation le plus stable. Un carbocation peut se transposer (glissement d’un H ou d’un CH₃ voisin) vers un cation plus stable. H⁺ est rendu à la fin de l’hydratation : c’est un catalyseur.",
  piege:"Réciter « H va où il y a déjà des H » sans regarder le cation : c’est la stabilité du cation qui décide. Oublier la transposition quand le carbone voisin peut donner un cation plus stable. Chercher un cation avec Br₂ : il donne un ion bromonium ponté.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true}); D.adapt(c, function(){ return 610; });
    var V = {a:0.18, b:0.48}, G = {}, Q = null;
    var st = banc(k, {fin:function(){ return Q ? Q.T : 10; }, hold:3.6, cas:[["pr", "hbr"], ["ib", "h2o"], ["mb1", "hbr"]], pose:function(z){ al.set(z[0]); re.set(z[1]); vo.set("s"); prep(); }});
    var al = k.select("Alcène", Object.keys(AE).map(function(z){ return [z, M.AL[z].n]; }), "pr", function(){ st.stop(); prep(); st.go(); });
    var re = k.seg("Réactif", [["hbr", "HBr"], ["h2o", "H₂O / H⁺"]], "hbr", function(){ st.stop(); prep(); st.go(); });
    var vo = k.seg("Voie suivie jusqu’au produit", [["s", "cation le plus stable"], ["a", "l’autre cation"]], "s", function(){ st.stop(); prep(); if (st.t > 5.6) st.t = 5.6; st.play = true; });
    st.mk();
    var ro = k.readouts(["Cation le plus stable", "Produit majoritaire", "Autre produit"]), nt = k.note("", "");
    function prep(){ var id = al.value, r = re.value, z = AE[id]; Q = {id:id, r:r, z:z, w:vo.value === "s" ? 0 : 1, eq:z.d[0] === z.d[1], q:[M.get(id + r + "0", function(){ return M.R[r](id, 0); }), M.get(id + r + "1", function(){ return M.R[r](id, 1); })]};
      Q.p = [profil(Q.q[0], z.d[0], z.tr), profil(Q.q[1], z.d[1])]; Q.p[1 - Q.w] = profil(Q.q[1 - Q.w], z.d[1 - Q.w], Q.w ? z.tr : 0, Q.p[Q.w].s);
      /* horaire de la voie suivie : approche, flèches, protonation, comparaison, (transposition), attaque, (déprotonation) */
      var F = Q.q[Q.w].F, K = [[0, 0], [1.3, 1], [2.9, 1], [3.9, 2], [6.3, 2]], t = 6.3, i, A = {}; Q.A = A; for (i = 3; i < F.length; i++){ var n = F[i].k, d = n === "aligne" ? 0.7 : n === "transpose" ? 1 : n === "Nu" ? 1.1 : n === "base" ? 0.8 : 0.9; t += d; K.push([t, i]); A[n] = t; var w = n === "aligne" ? 0.8 : n === "transpose" ? 1.3 : n === "Nu" ? 0.8 : n === "base" ? 0.9 : n === "oxonium" ? 0.5 : 0; if (w){ t += w; K.push([t, i]); } } Q.K = K; Q.T = t + 0.2;
      Q.K2 = K.slice(0, 5);
      ro.set(0, Q.eq ? "les deux sont secondaires" : DEG[z.d[0]] + (z.tr ? ", puis tertiaire" : "")); ro.set(1, z[r][0][1] + (z.rac ? " (racémique)" : "")); ro.set(2, Q.eq ? "aucun" : z[r][1][1] + " (traces)");
      var nu = r === "hbr" ? "Br⁻" : "H₂O"; nt.set("<b>" + maj(M.AL[id].n) + " + " + (r === "hbr" ? "HBr" : "H₂O, catalyse H⁺") + ".</b> Étape 1, lente : la liaison π prend H⁺" + (r === "hbr" ? " à HBr" : " à H₃O⁺") + ", un carbocation se forme. " + (Q.eq ? "Les deux carbones de C=C portent les mêmes groupes : un seul cation possible, donc un seul produit. " : "Le cation " + DEG[z.d[0]] + " est plus stable que le cation " + DEG[z.d[1]] + " : sa barrière est plus basse, il se forme bien plus vite. ") + (z.tr ? "Transposition : l’H voisin glisse avec ses deux électrons, le cation secondaire devient tertiaire (l’attaque directe, minoritaire, donne le " + (r === "hbr" ? "2-bromo-3-méthylbutane" : "3-méthylbutan-2-ol") + "). " : "") + "Étape suivante, rapide : " + nu + " donne un doublet au carbone chargé" + (r === "h2o" ? ", puis une molécule d’eau reprend H⁺ : le catalyseur est rendu." : ".") + " Profil schématique : seules les hauteurs relatives comptent."); }
    gestes(c, st, V, {zone:function(p){ return G.pf && p.y > G.pf[1] ? "pf" : "vue"; }, cur:function(p){ return G.pf && p.y > G.pf[1] ? "ew-resize" : "grab"; },
      drag:function(z, p){ var P = Q.p[Q.w], u = D.clamp((p.x - G.pf[0]) / (G.pf[2] - G.pf[0]), 0, 1), f = 0, i; for (i = 0; i < 200; i++) if (surProfil(P, (P.W.length) * i / 200)[0] <= u) f = P.W.length * i / 200; st.play = false; var b = 0; for (i = 0; i <= 600; i++){ var t = Q.T * i / 600; if (tf(Q.K, t) <= f + 0.004) b = t; } st.t = b; st.av.set(b / Q.T * 100); },
      tap:function(p, z){ if (z !== "vue" || !G.div || p.y < 90 || st.t < 3) return; var w = p.x < G.div ? 0 : 1; if (w !== Q.w && !Q.eq){ vo.set(w ? "a" : "s"); var t = st.t; prep(); st.t = Math.min(t, 5.6); st.play = true; } }});
    function moins(p){ return Q.r === "hbr" ? "Br⁻" : "H₂O"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), t = st.t, z = Q.z, r = Q.r, w = Q.w, GR = D.GREEN, OR = "#b3661a", nu = moins();
      if (st.play && !st.zone) V.a += (0.18 + 0.15 * Math.sin(st.T * 0.5) - V.a) * Math.min(1, st.dt * 1.2) * (st.demo.on ? 1 : 0);
      c.clear(); D.bg(ctx, W, H, 24);
      var f = tf(Q.K, t), f2 = Math.min(2, f), cat = f >= 1.95, comp = t > 4.7, fin = t >= Q.A.produit - 0.15, sp = D.ease(X.u(t, 2.3, 3.0)), gr = Q.eq ? 0 : D.ease(X.u(t, 5.5, 6.3)), P = z[r];
      /* ---- bandeau ---- */
      var big, sm, bc = D.INK, chip = null, nm = M.AL[Q.id].n, cw = w === 0 ? GR : OR, tr = z.tr && !w;
      if (t >= 1.55 && t < 2.9){ big = "La liaison π attaque H⁺"; sm = ["ses deux électrons vont vers H" + (r === "hbr" ? ", Br⁻ s’en va" : ", H₂O s’en va"), "ses deux électrons vont vers H"]; }
      else if (t < 2.9){ big = X.pick(ctx, [maj(nm) + " + " + (r === "hbr" ? "HBr" : "H₂O (H⁺)") + " → ?", maj(nm) + " + " + (r === "hbr" ? "HBr" : "H₂O")], mob ? 20 : 23, 800, W - 50); sm = Q.eq ? "où va H⁺ ?" : ["H⁺ se fixe sur " + M.AL[Q.id].num[0] + " ou sur " + M.AL[Q.id].num[1] + " ?"]; }
      else if (!comp){ big = Q.eq ? "Deux cations identiques" : X.pick(ctx, ["Deux carbocations possibles", "Deux cations possibles"], mob ? 21 : 25, 800, W - 50); sm = ["H⁺ prend les deux électrons de la liaison π", "H⁺ prend les électrons π"]; }
      else if (f <= 2.02){ big = Q.eq ? "Un seul cation possible" : X.pick(ctx, ["Cation " + DEG[z.d[0]] + " : le plus stable", DEG[z.d[0]].charAt(0).toUpperCase() + DEG[z.d[0]].slice(1) + " : le plus stable"], mob ? 20 : 23, 800, W - 50); bc = GR; sm = Q.eq ? ["H⁺ sur C1 ou C2 : même cation secondaire", "même cation secondaire"] : [z.d[0] + " groupes alkyle donneurs contre " + z.d[1] + " : barrière plus basse", z.d[0] + " alkyles donneurs contre " + z.d[1]]; }
      else if (tr && t < Q.A.transpose + 1.1){ big = t < Q.A.transpose - 0.1 ? "Le cation se transpose" : X.pick(ctx, ["Cation tertiaire : plus stable", "Cation tertiaire"], mob ? 20 : 23, 800, W - 50); bc = GR; sm = ["l’H voisin glisse avec ses deux électrons", "l’H voisin glisse avec 2 e⁻"]; }
      else if (!fin && !(r === "h2o" && t > Q.A.oxonium - 0.1)){ big = nu + (w ? " attaque aussi l’autre" : " attaque le cation"); bc = cw; sm = ["un doublet de " + nu + " vers l’orbitale vide du C⁺", "un doublet vers l’orbitale vide"]; }
      else if (!fin){ big = X.pick(ctx, ["H₂O reprend un H⁺", "H₂O reprend H⁺"], 23, 800, W - 50); bc = cw; sm = ["le catalyseur H₃O⁺ est rendu", "H₃O⁺ est rendu"]; }
      else { big = maj(P[w][1]); bc = cw; var nl = M.AL[Q.id].num; sm = Q.eq ? ["un seul produit : les deux carbones sont équivalents", "un seul produit possible"] : w ? ["voie minoritaire : seulement des traces", "voie minoritaire : des traces"] : tr ? ["majoritaire, après transposition du cation", "majoritaire, après transposition"] : ["Markovnikov : H sur " + nl[0] + ", " + (r === "hbr" ? "Br" : "OH") + " sur " + nl[1] + (z.rac ? " ; racémique" : ""), "H sur " + nl[0] + ", " + (r === "hbr" ? "Br" : "OH") + " sur " + nl[1]]; if (!mob && !Q.eq) chip = {t:w ? "traces" : "majoritaire", c:cw}; }
      X.head(ctx, W, [[big, bc]], sm, chip, {sw:700, sc:D.INK});
      /* ---- scène : deux volets ---- */
      var y0 = 90, y1 = 390, x0 = 10, x1 = W - 10, wide = mob ? 0.66 : 0.64, md = D.lerp((x0 + x1) / 2, w ? x0 + (x1 - x0) * (1 - wide) : x0 + (x1 - x0) * wide, gr); G.div = sp > 0.5 ? md : null;
      D.card(ctx, x0, y0, x1 - x0, y1 - y0);
      if (sp > 0.02) D.raw(ctx, function(){ D.line(ctx, [[md, y0 + 14], [md, y1 - 14]], dk ? "rgba(150,180,230," + 0.3 * sp + ")" : "rgba(19,35,58," + 0.16 * sp + ")", 1.4); });
      [0, 1].forEach(function(i){ if (i && sp <= 0.02) return; var a0 = D.lerp(x0, i ? md : x0, sp), a1 = D.lerp(x1, i ? x1 : md, sp), S0 = M.at(Q.q[i], i === w ? f : f2), q = Q.q[i], lose = i !== w, yb = y1 - D.lerp(12, 76, sp), yt = y0 + D.lerp(24, 16, sp), A1 = lose ? 1 - 0.5 * gr : 1, last = q.F.length - 1;
        var R = [a0 + 12, yt, a1 - 12, yb], NG = r === "hbr" ? [q.Nu] : [q.Nu, q.Nu + 1, q.Nu + 2], v = {a:V.a, b:V.b, o:[0, 0, 0]}, big1 = D.lerp(1, 0, sp);
        M.fit(q, v, R, {from:1, to:i === w ? last : 2, max:mob ? 46 : 56, inc:function(z){ return z === "pres" ? [q.H].concat(NG) : z === "cation" || z === "aligne" || z === "transpose" || z === "Nu" ? NG : []; }}); if (!lose && r === "h2o"){ var uz = D.ease(X.u(t, Q.A.oxonium, Q.A.base)); if (uz > 0){ var v2 = {a:V.a, b:V.b, o:[0, 0, 0]}; M.fit(q, v2, R, {from:1, max:mob ? 46 : 56, inc:[q.W, q.W + 1, q.W + 2, q.hp]}); v.sc = D.lerp(v.sc, v2.sc, uz); v.cx = D.lerp(v.cx, v2.cx, uz); v.cy = D.lerp(v.cy, v2.cy, uz); } } var hi = null, C1 = q.F[2].orb.vide;
        if (comp && f < 2.4 && !Q.eq){ hi = {}; M.nb(q.F[2], C1).forEach(function(j){ if (q.e[j] === "C") hi[j] = i ? OR : GR; }); }
        ctx.save(); ctx.beginPath(); ctx.rect(a0, y0, a1 - a0, y1 - y0); ctx.clip();
        var pr = M.draw(ctx, v, S0, {al:A1 * (i ? X.u(sp, 0.3, 0.9) : 1), num:M.AL[Q.id].num, numA:1 - X.u(t, 3.4, 3.9), hi:hi, clip:[a0 + 2, y0 + 2, a1 - 2, y1 - 2], lab:(function(){ var L = {}; L[q.H] = "H"; if (q.hp != null && t > Q.A.oxonium - 0.4) L[q.hp] = "H"; return L; })()});
        /* flèches courbes */
        var N = q.Nu, aa = win(t, 1.35, 1.5, 2.75, 3.1) * (i ? sp : 1); if (aa > 0){ var pi = M.pr(v, [i ? 0.25 : -0.25, 0.72, 0]); M.arc(ctx, pi, pr[q.H], 0.45, X.u(t, 1.4, 1.95), aa, pr[q.H].r + 2); M.arc(ctx, M.pm(pr[q.H], pr[N], 0.45), pr[N], -2.3, X.u(t, 1.75, 2.25), aa, pr[N].r + 1); }
        if (!lose){ if (tr && Q.A.aligne){ var a2 = win(t, Q.A.aligne + 0.05, Q.A.aligne + 0.2, Q.A.transpose - 0.35, Q.A.transpose - 0.05); if (a2 > 0) M.arc(ctx, M.pm(pr[q.c3], pr[q.mig], 0.62), pr[1], 0.55, X.u(t, Q.A.aligne + 0.1, Q.A.aligne + 0.6), a2, pr[1].r + 2); }
          var tn = Q.A.Nu, a3 = win(t, tn - 0.5, tn - 0.3, tn + 0.85, tn + 1.2); if (a3 > 0){ var pd = M.dbl(ctx, pr[N], pr[q.C], a3); M.arc(ctx, pd, pr[q.C], 0.35, X.u(t, tn, tn + 0.5), a3, pr[q.C].r + 2); }
          if (r === "h2o"){ var tb = Q.A.base, a4 = win(t, tb - 0.3, tb - 0.1, tb + 0.95, tb + 1.25); if (a4 > 0){ var p2 = M.dbl(ctx, pr[q.W], pr[q.hp], a4); M.arc(ctx, p2, pr[q.hp], 0.5, X.u(t, tb, tb + 0.4), a4, pr[q.hp].r + 1); M.arc(ctx, M.pm(pr[q.hp], pr[N], 0.45), pr[N], 0.9, X.u(t, tb + 0.3, tb + 0.7), a4, pr[N].r + 1); } } }
        ctx.restore();
        /* textes du volet */
        if (sp > 0.05){ var mx = a1 - a0 - 20, xm = (a0 + a1) / 2, col = i ? OR : GR, NL = M.AL[Q.id].num, deg = z.d[i], th = i === w && tr && t > Q.A.transpose - 0.1 ? 3 : deg; ctx.save(); ctx.globalAlpha = X.u(sp, 0.7, 1) * (lose ? 1 - 0.35 * gr : 1); txt(ctx, ["H⁺ sur " + NL[i]], xm, y1 - 60, 15, mx, {c:D.INK}); ctx.restore();
          var la = X.u(t, 3.7, 4.1); if (la > 0){ ctx.save(); ctx.globalAlpha = la * (lose ? 1 - 0.35 * gr : 1); var fi = i === w && fin; var co = D.tw(ctx, "cation secondaire", 14.5, 800) <= (x1 - x0) / 2 - 20; txt(ctx, fi ? [P[i][0]] : lose && gr > 0.4 && mob || !co && gr < 0.5 ? [DEG[th]] : ["cation " + DEG[th], DEG[th]], xm, y1 - 39, 17, mx, {c:Q.eq ? GR : col}); if (fi) txt(ctx, Q.eq ? ["un seul produit"] : [w ? "minoritaire (traces)" : "majoritaire"], xm, y1 - 18, 14, mx, {c:D.MUT, w:700}); else if (comp || Q.eq) txt(ctx, lose && gr > 0.5 ? ["minoritaire"] : gr < 0.5 && Math.max(D.tw(ctx, NBA[z.d[0]], 13, 700), D.tw(ctx, NBA[z.d[1]], 13, 700)) > (x1 - x0) / 2 - 20 ? [NBS[th]] : [NBA[th], NBS[th]], xm, y1 - 18, 14, mx, {c:D.MUT, w:700}); ctx.restore(); } } });
      /* ---- profil d'énergie ---- */
      var py = 398, pb = 600, L = 34, Rr = W - 26, T = py + 16, B = pb - 26; D.card(ctx, 10, py, W - 20, pb - py); G.pf = [L + 8, py, Rr - 14, pb]; axesAllure(ctx, L, T, Rr, B, "énergie", "avancement");
      function PX(u){ return L + 10 + u * (Rr - 14 - L - 10); } function PY(e){ return B - 12 - (e + 40) / 285 * (B - T - 34); }
      var od = w ? [0, 1] : [1, 0]; od.forEach(function(i){ var p = Q.p[i], ff = i === w ? f : f2, col = Q.eq ? GR : i ? OR : GR, pts = [], n = 160, j; if (Q.eq && i !== w) return; for (j = 0; j <= n; j++){ var q = surProfil(p, ff * j / n); pts.push([PX(q[0]), PY(q[1])]); } ctx.save(); if (i !== w) ctx.globalAlpha = 1 - 0.45 * gr; D.line(ctx, pts, col, i === w ? 3.6 : 3, i === w ? null : [7, 5]);
        ctx.restore(); });
      var lb = X.u(t, 3.9, 4.3); if (lb > 0){ ctx.save(); ctx.globalAlpha = lb; var hl = X.halo(ctx), xc = PX(Q.p[0].X[2]); if (Q.eq) D.T(ctx, "cation secondaire", xc, PY(NIV[2]) + 17, {s:14, w:800, c:GR, halo:hl}); else { var xo = PX(Q.p[1].X[2]); ctx.save(); ctx.globalAlpha = lb * (w ? 1 : 1 - 0.3 * gr); D.T(ctx, DEG[z.d[1]], xo + (w && f > 2.2 ? 0 : 13), PY(NIV[z.d[1]]) + (w && f > 2.2 ? -28 : -2), {s:14, w:800, c:OR, halo:hl, a:w && f > 2.2 ? "center" : "left"}); ctx.restore(); ctx.save(); ctx.globalAlpha = lb * (w ? 1 - 0.3 * gr : 1); D.T(ctx, DEG[z.d[0]], xc, PY(NIV[z.d[0]]) + 17, {s:14, w:800, c:GR, halo:hl}); ctx.restore(); }
        if (tr && t > Q.A.transpose - 0.1) D.T(ctx, "tertiaire", PX(Q.p[0].X[4]), PY(NIV[3]) + 17, {s:14, w:800, c:GR, halo:hl}); if (fin) D.T(ctx, "produit", PX(1) - 13, PY(-34) + 1, {s:14, w:800, c:cw, a:"right", halo:hl}); ctx.restore(); }
      D.T(ctx, X.pick(ctx, ["alcène + " + (r === "hbr" ? "HBr" : "H₃O⁺")], 13, 700, 200), PX(0) - 2, PY(20) + 17, {s:13, w:700, c:D.MUT, a:"left", halo:X.halo(ctx)});
      od.forEach(function(i){ if (Q.eq && i !== w) return; var q = surProfil(Q.p[i], i === w ? f : f2); if (i !== w && t < 2.9) return; X.dot(ctx, PX(q[0]), PY(q[1]), Q.eq ? GR : i ? OR : GR, 7); });
    }
    prep(); k.draw(render); st.run();
  }
});
