/* ---------- 3. Solubilité et pH : on acidifie, le solide se dissout ---------- */
var SPH = {
  MgOH2:{n:"Mg(OH)₂", M:58.32, Ks:5.6e-12, p0:11, cat:"Mg²⁺", cc:EC.Mg, ct:"2+", k:"OH", an:"OH⁻", hb:"H₂O", sol:"#eef1f4", d:"de Mg(OH)₂", col:"#0f7a5c"},
  CaCO3:{n:"CaCO₃", M:100.09, Ks:4.5e-9, K1:4.5e-7, K2:4.7e-11, p0:10, cat:"Ca²⁺", cc:EC.Ca, ct:"2+", k:"CO3", an:"CO₃²⁻", hb:"HCO₃⁻", h2:"H₂CO₃", sol:"#eceae4", d:"de CaCO₃", col:"#b45309"},
  CaC2O4:{n:"CaC₂O₄", M:146.11, Ks:2.3e-9, K1:5.6e-2, K2:5.4e-5, p0:7, cat:"Ca²⁺", cc:EC.Ca, ct:"2+", k:"C2O4", an:"C₂O₄²⁻", hb:"HC₂O₄⁻", h2:"H₂C₂O₄", sol:"#e9e2cf", d:"de CaC₂O₄", col:"#1a5fa8"},
  AgCl:{n:"AgCl", M:143.32, Ks:1.8e-10, p0:7, cat:"Ag⁺", cc:EC.Ag, ct:"+", k:"Cl", an:"Cl⁻", hb:"H⁺", sol:"#eceff3", d:"d'AgCl", col:"#5f6b7a"}
};
/* CaC₂O₄ : K_s et masse molaire du monohydrate, CaC₂O₄·H₂O, la forme stable à 25 °C */
var CSOL2 = 1.0e-3;   /* 1,0 mmol de solide dans 1,0 L */
/* part de l'anion restée sans H⁺ ; fractions des formes à 1 et 2 H⁺ */
function alph(d, p){ var h = Math.pow(10, -p); if (!d.K1) return [1, 0, 0]; var t = h * h + d.K1 * h + d.K1 * d.K2; return [d.K1 * d.K2 / t, d.K1 * h / t, h * h / t]; }
function solPh(d, p){ if (d.k === "OH"){ var oh = Math.pow(10, p - 14); return d.Ks / (oh * oh); } return Math.sqrt(d.Ks / alph(d, p)[0]); }
SFA.sim({
  id:"uc-c06-solubilite-ph", ch:"c06", tag:"Solubilité",
  titre:"Solubilité d’un sel et pH",
  resume:"Hydroxyde, carbonate, oxalate : à quel pH se dissolvent-ils ? (os, calculs rénaux)",
  but:"Impose le pH de la solution avec HNO₃ ou NaOH (curseur, ou glisse le point du graphe) et regarde le solide au fond du bécher : 1,0 mmol pour 1,0 L. En milieu acide, les ions H⁺ captent l’anion et le solide se dissout. L’AgCl sert de témoin.",
  aRetenir:"Si l’anion est une base (OH⁻, CO₃²⁻, C₂O₄²⁻…), un acide le consomme et déplace l’équilibre de dissolution : la solubilité augmente quand le pH diminue. Cl⁻, base conjuguée d’un acide fort, ne capte pas H⁺ : la solubilité d’AgCl ne dépend pas du pH.",
  piege:"Modèle simplifié : pH imposé (solution tamponnée), solution diluée, activités égales aux concentrations, pas de complexes ; pour CaCO₃, le CO₂ dissous n’est pas supposé s’échapper.",
  build:function(k, S){
    var c = k.canvas(620, {studio:true}); X.phone(k, c, 620);
    var sel = k.select("Sel", [["MgOH2", "Mg(OH)₂"], ["CaCO3", "CaCO₃"], ["CaC2O4", "CaC₂O₄ (oxalate de calcium)"], ["AgCl", "AgCl (témoin)"]], "CaC2O4", function(v){ stop(); ph.set(SPH[v].p0); });
    var ph = k.slider("pH imposé", 0, 14, 0.05, 7, "", stop);
    var demo = D.demo(k, function(){ st.t = 0; });
    var ro = k.readouts(["Solubilité s", "En g/L", "Rapport au pH de départ", "Solide restant"]);
    var nt = k.note("", "");
    var st = {t:0, T:0, drag:false, dir:-1, last:7, mv:0}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); st.msg = null; }
    c.pointer(function(type, p){
      var onG = X.inBox(G.plot, p, 10); if (type === "move"){ c.cv.style.cursor = onG ? "ew-resize" : "default"; return; }
      if (type === "down" && onG){ stop(); st.drag = true; }
      if (st.drag && type !== "up"){ ph.set(Math.round(D.clamp(G.ax.ix(p.x), 0, 14) * 20) / 20); render(); }
      if (type === "up") st.drag = false;
    });
    /* démo : pH 7 → 4 en 1,6 s (presque rien ne change), puis 4 → 1,5 en 5 s ; AgCl sert de témoin */
    var TD = 25.5, T2 = 13.6;
    function drive(t){ var a = t < T2, s = a ? "CaC2O4" : "AgCl", u = a ? t - 2.4 : t - T2 - 2; if (sel.value !== s) sel.set(s); ph.set(Math.round(20 * (7 - 3 * X.u(u, 0, 1.6) - 2.5 * X.u(u, 1.6, 6.6))) / 20);
      st.msg = u < 0 ? (a ? "CaC₂O₄ au bécher : et si on acidifie ?" : "Et AgCl, le témoin ?") : null; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), d = SPH[sel.value], p = ph.value, al = alph(d, p), s = solPh(d, p), s0 = solPh(d, d.p0), i;
      var big1 = s > 1, dis = s >= CSOL2, f = Math.min(1, s / CSOL2), mr = Math.max(0, (CSOL2 - s) * d.M * 1000), mi = CSOL2 * d.M * 1000, rt = s / s0, same = Math.abs(rt - 1) < 0.05;
      c.clear(); D.bg(ctx, W, H, 24);
      var np = demo.on || Math.abs(p * 10 - Math.round(p * 10)) > 1e-6 ? 2 : 1, at0 = Math.abs(p - d.p0) < 0.025, rtxt = d.k === "Cl" ? "la même qu'à pH 7" : same ? (at0 ? "" : "presque comme à pH " + d.p0) : (rt >= 1 ? X.fois(rt) + " fois plus soluble qu'à pH " + d.p0 : X.fois(1 / rt) + " fois moins soluble qu'à pH " + d.p0);
      var sub = "solubilité " + d.d + " à pH " + X.fx(p, np), sub2 = at0 || big1 ? "" : " · " + rtxt;
      var sy = X.head(ctx, W, [["s " + (big1 ? "> 1" : "= " + X.sg(s, 2)) + " mol/L", dis ? D.GREEN : D.INK]], [sub + sub2, "à pH " + X.fx(p, np) + sub2].concat(sub2 ? [rtxt] : [sub]), {t:dis ? "tout est dissous" : "solide : " + X.fx(mr, 0) + " mg", c:dis ? D.GREEN : D.ORANGE});
      /* ---- scène ---- */
      var sh = 304; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var bench = sy + sh - 38, nz0 = X.nar(W), bw = mob ? 150 - 10 * nz0 : 200, bh = 152, ox = Math.max(0, (W - 472) / 2) * 0.55, bx = (mob ? 22 : 30) + ox, by = bench - bh, bcx = bx + bw / 2;
      var acid = p < d.p0 - 0.024, basic = p > d.p0 + 0.024, msg = st.msg || (dis ? "Tout est dissous à pH " + X.fx(p, np) : d.k === "Cl" ? (acid ? "Cl⁻ ne capte pas H⁺ : AgCl reste au fond" : "AgCl : le pH ne change rien") : f > 0.12 ? "H⁺ capte " + d.an + " : le solide se dissout" : acid ? "À pH " + X.fx(p, np) + ", le solide tient encore" : basic && d.K1 ? "En milieu basique, " + d.n + " reste au fond" : d.n + " reste au fond");
      X.step(ctx, msg, 24, sy + 21, W - 46, dis ? D.GREEN : D.INK, mob ? 15 : 17);
      var acol = st.dir < 0 ? (dk ? "#ff8a7e" : "#c8372d") : (dk ? "#8fb6ff" : "#1a5fa8"), bx1 = bx + bw * (mob ? 0.29 : 0.26), btop = sy + 40, btip = by - 2, pour = st.mv > 0;
      X.burette(ctx, bx1, btop, btip, 0.35 + 0.5 * D.clamp(p / d.p0, 0, 1), D.rgba(acol, dk ? 0.5 : 0.35), pour);
      var mw = mob ? 96 - 6 * nz0 : 112, mx = bx + bw * (mob ? 0.42 : 0.42), my = sy + 38, mh = 62, ex = bx + bw * 0.8, dy1 = by + bh - 60;
      D.shadow(ctx, bcx, bench + 3, bw * 0.55, 6, 0.2); X.bench(ctx, 22, W - 22, bench + 1);
      var ly = BKV.draw(ctx, D, bx, by, bw, bh, 0.72, X.LIQ(dk), {shadow:false, behind:function(yl){ X.electrode(ctx, ex, by - 10, yl, dy1); }, inside:function(yl){
        if (!dis) D.raw(ctx, function(){ ctx.fillStyle = D.rgba(d.sol, pour && f > 0.06 ? 0.2 : 0); ctx.fillRect(bx, yl, bw, by + bh - yl); });
        X.heap(ctx, bx + 6, bx + bw - 6, by + bh - 3, 46, 1 - f, d.sol, 5);
        if (!dis && f > 0.06 && pour) D.raw(ctx, function(){ for (i = 0; i < 16; i++){ var u = (st.T * 0.5 + X.hs(i, 5)) % 1, gx = bx + 16 + X.hs(i, 6) * (bw - 32), gy = by + bh - 14 - 38 * (1 - f) * 0.8 - u * 44; ctx.globalAlpha = 0.85 * (1 - u); ctx.fillStyle = D.shade(d.sol, dk ? 0.1 : -0.22); ctx.beginPath(); ctx.arc(gx + Math.sin(u * 5 + i) * 5, gy, 2.4 * (1 - u) + 0.5, 0, 6.2832); ctx.fill(); } ctx.globalAlpha = 1; });
      }});
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(ex, by - 9); ctx.lineTo(ex, my + mh - 2); ctx.stroke(); });
      X.meter(ctx, mx, my, mw, mh, X.fx(p, 2), st.T);
      if (pour) X.drops(ctx, bx1, btip + 4, ly, st.T, D.rgba(acol, 0.85));
      D.T(ctx, st.dir < 0 ? "HNO₃" : "NaOH", bx1 - (mob ? 12 : 14), btop + 12, {s:mob ? 12 - 0.5 * nz0 : 14, w:800, c:acol, a:"right"});
      D.T(ctx, dis ? "limpide" : d.n + "(s)", bx + bw * 0.38, ly + 17, {s:15, w:800, c:D.INK, halo:X.halo(ctx), hw:5});
      D.T(ctx, "1,0 L", bx + bw * 0.5, by + 14, {s:12, w:700, c:D.MUT});
      /* loupe */
      var lr = mob ? 74 - 6 * nz0 : 84, lx = W - 10 - (mob ? 8 : 16) - lr - ox, lyC = sy + 42 + lr, NP = 6, nH = function(j){ if (d.k === "Cl") return 0; if (d.k === "OH") return p < 10.35 ? 1 : 0; var q = (j + 0.5) / NP; return q < al[2] ? 2 : q < al[2] + al[1] ? 1 : 0; }, fr = acid ? Math.round(D.clamp(2 + (d.p0 - p) * 0.5, 2, 5)) : 0;
      X.lens(ctx, lx, lyC, lr, function(){ surface(ctx, lx, lyC, lr, f, st.T, {cat:d.cc, ct:d.ct, mode:"ac", k:d.k, nh:nH, free:fr, mem:st.mem, st:st}); }, [bx + bw * 0.70, by + bh - (mob ? 46 : 34)], bx + bw);
      /* légende : seulement ce que la loupe montre à ce pH */
      var vu = [0, 0, 0], nd = 0; for (i = 0; i < NP; i++) if (NP * f - i - 0.1 > 0){ vu[nH(i)] = 1; nd++; } if (nd < NP) vu[0] = 1;
      var r8 = d.k === "Cl" ? 7.5 : d.k === "OH" ? 7.5 : mob ? 7.6 : 8.5, LG = [[d.cat, [[0, 0, 7, d.cc, d.ct, 11]], 8]]; if (fr) LG.push(["H⁺", hpP(5.5), 7]);
      if (vu[0]) LG.push([d.an, anionP(d.k, r8, 0), d.k === "Cl" ? 8 : d.k === "OH" ? 9 : mob ? 9.5 : 11]); if (vu[1]) LG.push([d.hb, anionP(d.k, r8, 1), d.k === "OH" ? 9 : mob ? 11.5 : 13]); if (vu[2]) LG.push([d.h2, anionP(d.k, r8, 2), 14]);
      legende(ctx, LG, mob ? (bx + bw + W - 8) / 2 : lx, lyC + lr + (mob ? 25 : 18), mob ? W - bx - bw - 22 : 2 * lr + 10, mob ? 19 : 20, mob, mob ? 2 * lr - 6 : 0);
      var eq = d.k === "Cl" ? "AgCl(s) ⇌ Ag⁺ + Cl⁻" : d.k === "OH" ? (p < 10.35 ? "Mg(OH)₂(s) + 2 H⁺ ⇌ Mg²⁺ + 2 H₂O" : "Mg(OH)₂(s) ⇌ Mg²⁺ + 2 OH⁻") : p > -Math.log10(d.K2) ? d.n + "(s) ⇌ Ca²⁺ + " + d.an : p > -Math.log10(d.K1) ? d.n + "(s) + H⁺ ⇌ Ca²⁺ + " + d.hb : d.k === "CO3" ? "CaCO₃(s) + 2 H⁺ ⇌ Ca²⁺ + CO₂ + H₂O" : d.n + "(s) + 2 H⁺ ⇌ Ca²⁺ + " + d.h2;
      D.T(ctx, eq, W / 2, sy + sh - 17, {s:mob ? 14 : 16, w:800, c:D.INK});
      /* ---- formule et graphe ---- */
      var gy = sy + sh + 8, gh = H - gy - 10; D.card(ctx, 10, gy, W - 20, gh);
      var F, n; if (d.k === "Cl") F = [["s = √(K_s) = √(" + X.sci(d.Ks, 2) + ") = "], [X.sg(s, 2), d.col]];
      else if (d.k === "OH"){ var oh = Math.pow(10, p - 14); n = X.fit(function(q){ return X.sg(d.Ks / Math.pow(X.rd(oh, q), 2), 2) === X.sg(s, 2); }, 2, 6); F = [["s = K_s ÷ [OH⁻]² = " + X.sci(d.Ks, 2) + " ÷ (" + X.sci(oh, n) + ")² " + (big1 ? "" : "= ")], [big1 ? "> 1" : X.sg(s, 2), d.col]]; }
      else { n = X.fit(function(q){ return X.sg(Math.sqrt(d.Ks / X.rd(al[0], q)), 2) === X.sg(s, 2); }, 2, 6); F = [["s = √(K_s ÷ α) = √(" + X.sci(d.Ks, 2) + " ÷ " + X.sg(al[0], n) + ") " + (big1 ? "" : "= ")], [big1 ? "> 1" : X.sg(s, 2), d.col]]; }
      var fs = mob ? 14 : 16; while (fs > 12 && X.segW(ctx, F, fs) > W - 48) fs -= 0.5; X.seg(ctx, F, 24, gy + 18, fs, "left");
      var a = X.plot(ctx, {L:58, R:W - 26, T:gy + 60, B:gy + gh - 38, x0:0, x1:14, y0:-8, y1:0, xt:[0, 2, 4, 6, 8, 10, 12, 14].map(function(v){ return [v, String(v)]; }), yt:[-8, -6, -4, -2, 0].map(function(v){ return [v, v ? "10" + X.sup(v) : "1"]; }), yl:"s (mol/L)", ylx:22, xl:"pH"});
      G.ax = a; G.plot = [a.L, a.T, a.R, a.B];
      if (d.k !== "OH" && d.k !== "Cl" ) D.T(ctx, mob ? "α : part de " + d.an : "α : part de l'anion restée " + d.an, W - 24, gy + 42, {s:12, w:700, c:D.MUT, a:"right"});
      /* domaines de prédominance de l'anion */
      if (d.K1){ var q1 = -Math.log10(d.K1), q2 = -Math.log10(d.K2); [q1, q2].forEach(function(v){ D.line(ctx, [[a.X(v), a.T], [a.X(v), a.B]], dk ? "rgba(200,210,230,.4)" : "rgba(19,35,58,.32)", 1.2, [4, 4]); });
        var bot = a.B - 11; [[0, q1, d.h2], [q1, q2, d.hb], [q2, 14, d.an]].forEach(function(z){ var w = a.X(z[1]) - a.X(z[0]); if (D.tw(ctx, z[2], 13, 800) < w - 6) D.T(ctx, z[2], (a.X(z[0]) + a.X(z[1])) / 2, bot, {s:13, w:800, c:D.MUT}); }); }
      D.line(ctx, [[a.L, a.Y(-3)], [a.R, a.Y(-3)]], D.ORANGE, 1.6, [6, 4]);
      var g = function(v){ return D.clamp(Math.log10(solPh(d, v)), -12, 6); };
      X.clipFn(ctx, a, function(){ D.line(ctx, X.pts(a, g, 0, 14, 90), D.rgba(d.col, 0.38), 2); var lo = Math.min(p, d.p0), hi = Math.max(p, d.p0); if (hi - lo > 0.02) D.line(ctx, X.pts(a, g, lo, hi, 50), d.col, 3.8); });
      var gau = Math.abs(a.Y(Math.log10(s)) - a.Y(-3) + 10) < 17 && a.X(p) > a.R - 94; D.T(ctx, "tout le solide", gau ? a.L + 6 : a.R - 4, a.Y(-3) - 10, {s:12, w:700, c:D.ORANGE, a:gau ? "left" : "right", halo:X.halo(ctx)});
      var ls = Math.log10(s); if (ls > 0 || ls < -8){ var ux = a.X(p), up2 = ls > 0; D.arrow(ctx, ux, up2 ? a.T + 26 : a.B - 26, ux, up2 ? a.T + 1 : a.B - 1, d.col, 3.2, 12); D.T(ctx, up2 ? "s > 1 mol/L" : "s < 10⁻⁸", ux + (p > 9 ? -10 : 10), up2 ? a.T + 16 : a.B - 46, {s:13, w:800, c:d.col, a:p > 9 ? "right" : "left", halo:X.halo(ctx)}); } else X.dot(ctx, a.X(p), a.Y(ls), d.col);
      /* ---- lectures ---- */
      ro.set(0, big1 ? "> 1 mol/L" : X.htm(X.sg(s, 2)) + " mol/L"); ro.set(1, big1 ? "—" : X.htm(X.sg(s * d.M, 2)) + " g/L"); ro.set(2, big1 ? "—" : at0 ? "départ : pH " + d.p0 : d.k === "Cl" ? "la même" : same ? "presque la même" : (rt >= 1 ? "× " + X.htm(X.fois(rt)) : "÷ " + X.htm(X.fois(1 / rt)))); ro.set(3, dis ? "0 mg" : X.fx(mr, 0) + " mg sur " + X.fx(mi, 0) + " mg");
      nt.set((d.k === "C2O4" ? "Solide : le monohydrate CaC₂O₄·H₂O (146 g/mol), présent dans beaucoup de calculs rénaux. Entre pH 8 et pH 4,5 (les pH de l’urine), sa solubilité n’augmente que d’environ un quart : cette expérience de bécher n’est pas un traitement. " : "") + (big1 ? "Au-delà de 1 mol/L, le modèle idéal n’a plus de sens : le sel est simplement très soluble. " : "") + "Constantes à 25 °C : K<sub>s</sub>(Mg(OH)₂) = 5,6·10<sup>−12</sup> ; K<sub>s</sub>(CaCO₃) = 4,5·10<sup>−9</sup> ; K<sub>s</sub>(CaC₂O₄) = 2,3·10<sup>−9</sup> ; K<sub>s</sub>(AgCl) = 1,8·10<sup>−10</sup> ; H₂CO₃ : K<sub>a1</sub> = 4,5·10<sup>−7</sup>, K<sub>a2</sub> = 4,7·10<sup>−11</sup> ; H₂C₂O₄ : K<sub>a1</sub> = 5,6·10<sup>−2</sup>, K<sub>a2</sub> = 5,4·10<sup>−5</sup>. Aux pH extrêmes, d’autres équilibres (hydroxydes, Ag₂O) ne sont pas pris en compte. Le dépôt et la loupe ne sont pas à l’échelle.", big1 ? "warn" : "");
      if (Math.abs(p - st.last) > 1e-4){ st.dir = p < st.last ? -1 : 1; st.last = p; st.mv = 0.3; }
    }
    k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; st.mv = Math.max(0, st.mv - dt); if (demo.on){ st.t += dt; if (st.t > TD) st.t = 0; drive(st.t); if (st.t < 0.2 || (st.t > T2 && st.t < T2 + 0.3)){ st.last = 7; st.dir = -1; st.mv = 0; } } render(); }).play();
  }
});
