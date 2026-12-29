/* ---------- pH-mètre : étalonner (tampons 7,00 et 4,00), rincer, mesurer ; ce que mesure la sonde, c'est une tension ---------- */
/* modèle de l'électrode : U = U7 + s·(7 − pH) ; électrode un peu usée : U7 = −20,0 mV au lieu de 0, s = 56,2 mV par unité de pH au lieu de 59,16 (2,303·RT/F à 25 °C) */
var U7 = -20.0, SL = 56.2, NER = 2.302585 * 8.314462 * 298.15 / 96485.33 * 1000;
/* solutions à 0,010 mol/L : mêmes pKa et même calcul exact (électroneutralité, Kw = 1,0·10⁻¹⁴) que les outils de la page */
var SOL = {ac:{n:"CH₃COOH", pK:[4.76], z0:0}, hcl:{n:"HCl", an:1}, nh4:{n:"NH₄Cl", pK:[9.25], z0:1, an:1}, bic:{n:"NaHCO₃", pK:[6.35, 10.33], z0:0, cat:1}, nh3:{n:"NH₃", pK:[9.25], z0:1}};
function parts10(pH, pK){ var l = [0], a = 0, s = 0; pK.forEach(function(p){ a += pH - p; l.push(a); }); var m = Math.max.apply(null, l), t = l.map(function(v){ var e = Math.pow(10, v - m); s += e; return e; }); return t.map(function(e){ return e / s; }); }
function pHsol(o, C){ var lo = -1, hi = 15; for (var i = 0; i < 60; i++){ var m = (lo + hi) / 2, h = Math.pow(10, -m), q = h - 1e-14 / h + (o.cat || 0) * C - (o.an || 0) * C; if (o.pK) parts10(m, o.pK).forEach(function(f, j){ q += C * f * (o.z0 - j); }); if (q > 0) lo = m; else hi = m; } return (lo + hi) / 2; }
Object.keys(SOL).forEach(function(q){ SOL[q].pH = pHsol(SOL[q], 0.010); });

SFA.sim({
  id:"ph-metre", ch:"x", titre:"Calculer un pH", resume:"",
  but:"Un pH-mètre ne mesure pas un pH : il mesure une tension, et il la traduit. Attrape la sonde et plonge-la dans un bécher : tampon 7,00, tampon 4,00 (appuie sur CAL dans chacun), eau distillée pour rincer, puis ta solution. Compare avec et sans étalonnage.",
  build:function(k, S){
    var c = toile(k, 610), mode = k.note("<b>À toi :</b> glisse la sonde d’un bécher à l’autre, et appuie sur CAL dans chaque tampon.", ""), sol = k.select("Solution à mesurer (0,010 mol/L)", Object.keys(SOL).map(function(q){ return [q, SOL[q].n]; }), "ac", function(){ stop(); st.pH = SOL[sol.value].pH; va(3); });
    var ou = k.seg("Plonger la sonde dans", [["0", "tampon 7,00"], ["1", "tampon 4,00"], ["2", "rinçage"], ["3", "solution"]], "3", function(v){ stop(); va(+v); });
    k.button("CAL : étalonner sur ce tampon", function(){ stop(); cal(); }, true);
    k.button("Effacer l’étalonnage", function(){ stop(); st.cal = [null, null]; st.msg = null; });
    var demo = D.demo(k, function(){ st.t = 0; remise(); });
    var ro = k.readouts(["Affichage", "Tension U", "Pente de l’électrode", "Étalonnage"]), nt = k.note("", "");
    var st = {t:0, T:0, dt:0, x:3, dep:0, U:null, cal:[null, null], pH:SOL.ac.pH, cible:3, drag:false, propre:true, sale:false, msg:null, press:0, trait:0, lit:0}, G = {}, tick = X.clock();
    function remise(){ st.x = 3; st.dep = 0; st.U = null; st.cal = [null, null]; st.pH = SOL.ac.pH; sol.set("ac"); st.cible = 3; st.propre = true; st.sale = false; st.msg = null; st.press = 0; st.trait = 0; st.lit = 0; st.was = null; }
    function stop(){ demo.stop(); st.msg = null; }
    function va(i){ st.cible = i; ou.set(String(i)); }
    function Uof(i){ return i === 0 ? U7 : i === 1 ? U7 + 3 * SL : U7 + SL * (7 - st.pH); }
    function pente(){ return st.cal[0] != null && st.cal[1] != null ? (st.cal[1] - st.cal[0]) / 3 : NER; }
    function lire(U){ return st.cal[0] != null ? 7 - (U - st.cal[0]) / pente() : st.cal[1] != null ? 4 - (U - st.cal[1]) / NER : 7 - U / NER; }
    function station(){ return Math.abs(st.x - Math.round(st.x)) < 0.3 && st.dep > 0.6 ? Math.round(st.x) : -1; }
    function stable(){ var i = station(); return i >= 0 && i !== 2 && st.U != null && Math.abs(st.U - Uof(i)) < 0.12; }
    function cal(){ var i = station(); st.press = 1; if (i !== 0 && i !== 1){ st.msg = ["CAL ne sert que dans un tampon : son pH est connu", "CAL : seulement dans un tampon"]; return; } if (!stable()){ st.msg = ["Attends que l’affichage soit stable"]; return; } st.cal[i] = Uof(i); st.msg = null; }
    c.pointer(function(type, p){ var on = Math.hypot(p.x - G.ex, 0) < 26 && p.y > G.rail - 6 && p.y < G.by, bt = X.inBox(G.cal, p, 4);
      if (type === "move"){ c.cv.style.cursor = bt ? "pointer" : on ? "grab" : p.y > G.rail && p.y < G.by + 40 ? "pointer" : "default"; return; }
      if (type === "down"){ if (bt){ stop(); cal(); return; } if (p.y > G.rail - 6 && p.y < G.by + 44){ stop(); if (on) st.drag = true; else va(D.clamp(Math.round(XI(p.x)), 0, 3)); } }
      if (type === "drag" && st.drag) st.cible = D.clamp(XI(p.x), -0.2, 3.2);
      if (type === "up" && st.drag){ st.drag = false; va(D.clamp(Math.round(st.cible), 0, 3)); } });
    /* abscisse d’une station (0 à 3, valeurs intermédiaires pendant le trajet) et station d’une abscisse */
    function PX(v){ var c = G.cs, j = D.clamp(Math.floor(v), 0, 2); return c[j] + (v - j) * (c[j + 1] - c[j]); }
    function XI(x){ var c = G.cs, j = x < c[1] ? 0 : x < c[2] ? 1 : 2; return j + (x - c[j]) / (c[j + 1] - c[j]); }
    /* démo : visites [bécher, arrivée, départ] ; CAL aux instants CA */
    var V = [[3, 0.4, 2.9], [2, 3.7, 4.35], [0, 5.15, 7.75], [2, 8.55, 9.2], [1, 10, 12.55], [2, 13.35, 14], [3, 14.8, 99]], CA = [6.25, 11.05], TC = 20.2, TD = 23.8;
    var TX = [[0, "CH₃COOH 0,010 mol/L : quel est son pH ?"], [2.9, "La sonde n’est pas étalonnée : on rince"], [4.6, "Tampon 7,00 : son pH est connu"], [6.25, "CAL : −20,0 mV, c’est pH 7,00"], [7.9, "On rince"], [9.4, "Tampon 4,00 : second point"], [11.05, "CAL : la droite de la sonde est tracée"], [12.7, "On rince, puis on mesure"], [14.6, "Plus de H₃O⁺ dehors : la tension monte"], [17.1, "La droite traduit la tension en pH"], [TC, "Sans étalonnage, l’erreur est grande"]];
    function drive(t){ var i = 0; while (i < V.length - 1 && t >= V[i][2]) i++; var v = V[i], w = i ? V[i - 1] : null, d = v[0] === 2 ? 0.62 : 1;
      if (!w){ st.x = v[0]; st.dep = D.ease(t / v[1]); } else { var u = (t - w[2]) / (v[1] - w[2]), dw = w[0] === 2 ? 0.62 : 1; st.x = D.lerp(w[0], v[0], D.ease((u - 0.28) / 0.44)); st.dep = u < 0.28 ? dw * (1 - D.ease(u / 0.28)) : d * D.ease((u - 0.72) / 0.28); }
      CA.forEach(function(q, j){ if (t >= q && st.cal[j] == null){ st.cal[j] = Uof(j); st.press = 1; } }); st.propre = true; }
    function libre(dt){ var but = st.cible, dx = but - st.x; if (st.drag){ st.dep += (0 - st.dep) * Math.min(1, dt * 14); st.x += dx * Math.min(1, dt * 18); return; }
      if (Math.abs(dx) > 0.02){ st.dep = Math.max(0, st.dep - dt * 4.5); if (st.dep <= 0.02) st.x += D.clamp(dx, -dt * 4.2, dt * 4.2); } else { st.x = but; var d = but === 2 ? 0.62 : 1; st.dep = Math.min(d, st.dep + dt * 3.4); } }
    function electrode(ctx, x, y0, y1){ var dk = D.dk(ctx); D.raw(ctx, function(){
      var yc = y0 + 20; ctx.fillStyle = D.lin(ctx, x - 9, 0, x + 9, 0, dk ? [[0, "rgba(190,215,245,.42)"], [0.4, "rgba(230,240,255,.18)"], [1, "rgba(190,215,245,.42)"]] : [[0, "rgba(176,200,226,.95)"], [0.4, "rgba(244,249,254,.95)"], [1, "rgba(176,200,226,.95)"]]); D.rr(ctx, x - 8.5, yc - 2, 17, y1 - yc - 12, 3); ctx.fill(); ctx.strokeStyle = dk ? "#9fb0c8" : "#5b6e86"; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = "rgba(90,150,215,.40)"; ctx.fillRect(x - 7.2, yc + 12, 14.4, y1 - yc - 28); ctx.strokeStyle = "#7b8794"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(x, yc); ctx.lineTo(x, y1 - 12); ctx.stroke();
      ctx.fillStyle = D.rad(ctx, x - 4, y1 - 14, 1, 13, [[0, "#ffffff"], [0.5, "rgba(190,220,248,.97)"], [1, "rgba(120,165,212,.97)"]]); ctx.beginPath(); ctx.arc(x, y1 - 11, 11, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#c5d6ee" : "#44607f"; ctx.stroke();
      ctx.fillStyle = D.lin(ctx, x - 11, 0, x + 11, 0, [[0, "#1f3f6d"], [0.45, "#5d8bc4"], [1, "#19335a"]]); D.rr(ctx, x - 11, y0, 22, 25, 5); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x - 11, y0 + 17, 22, 1.6); }); }
    function laveuse(ctx, x, y, h, w, jet, tx, ty){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#b9c8dd" : "#7d8da3"; ctx.lineWidth = 2.6; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x, y - h + 2); ctx.lineTo(x, y - h - 16); ctx.quadraticCurveTo(x, y - h - 24, x - 8, y - h - 24); ctx.lineTo(tx + 14, y - h - 20); ctx.stroke();
      ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "#3c4d68"], [0.4, "#5a6f90"], [1, "#33435c"]] : [[0, "#dfe8f2"], [0.4, "#ffffff"], [1, "#cbd8e7"]]); D.rr(ctx, x - w / 2, y - h + 8, w, h - 8, 5); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#8394aa"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.fillStyle = "#c8372d"; D.rr(ctx, x - w * 0.34, y - h, w * 0.68, 10, 2.5); ctx.fill();
      if (jet > 0.05){ ctx.strokeStyle = "rgba(90,155,220,.85)"; ctx.lineWidth = 2.2; ctx.setLineDash([7, 4]); ctx.lineDashOffset = -st.T * 60; ctx.globalAlpha = jet; ctx.beginPath(); ctx.moveTo(tx + 14, y - h - 20); ctx.quadraticCurveTo(tx + 6, y - h - 18, tx + 3, ty); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; } }); }
    function render(){
      c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), t = st.t, on = demo.on, i = station(), dt = st.dt, sd = SOL[sol.value], cn = sd.n + " 0,010 mol/L";
      /* mesure : la tension rejoint sa valeur (stabilisation accélérée) */
      if (i >= 0 && i !== 2){ if (st.was !== i){ st.sale = !st.propre && st.was != null; st.was = i; } var Ut = Uof(i); st.U = st.U == null ? Ut - 40 : Ut + (st.U - Ut) * Math.exp(-dt / (on && i === 3 && st.cal[1] != null ? 0.42 : 0.135)); st.propre = false; if (Math.abs(st.U - Ut) < 0.05) st.U = Ut; } else { if (i === 2){ st.propre = true; st.was = 2; st.sale = false; } if (st.dep < 0.3 || i === 2) st.air = 1; }
      var mes = i >= 0 && i !== 2 && st.U != null, sb = stable(), two = st.cal[0] != null && st.cal[1] != null, one = !two && (st.cal[0] != null || st.cal[1] != null), aff = mes ? lire(st.U) : null, vrai = i === 0 ? 7 : i === 1 ? 4 : st.pH;
      st.press = Math.max(0, st.press - dt * 2.2); st.trait = D.clamp(st.trait + (two ? dt / 0.7 : -dt * 4), 0, 1); st.lit = D.clamp(st.lit + (sb && i === 3 ? dt / 1.5 : -dt * 4), 0, 1);
      var usine = 7 - Uof(3) / NER, fac = Math.pow(10, arr(usine, 2) - arr(st.pH, 2)), GR = tc(ctx, "#0f7a5c", "#4fd0a0"), RG = tc(ctx, "#c8372d", "#ff8a7e"), BL = tc(ctx, "#1a5fa8", "#7fb2ff"), OR = tc(ctx, "#b87400", "#ffc46b");
      /* ---- bandeau ---- */
      var big, sm, n2 = (st.cal[0] != null) + (st.cal[1] != null), chip = two ? {t:"étalonné", c:GR} : one ? {t:"1 tampon sur 2", c:OR} : {t:"non étalonné", c:RG};
      if (on && t < 1.5){ big = [["pH = ?"]]; sm = [cn + " : on plonge la sonde", cn]; }
      else if (mes && i === 3){ big = two ? [["pH = "], [X.fx(arr(aff, 2), 2), sb ? GR : D.MUT]] : [["pH affiché : "], [X.fx(arr(aff, 2), 2) + " ?", RG]];
        sm = !two ? [cn + (one ? " : un seul tampon, pente supposée" : " : le pH-mètre se trompe peut-être"), cn + (one ? ", un seul tampon" : ", sonde non étalonnée"), cn] : on && t >= TC ? ["sans étalonnage : " + X.fx(arr(usine, 2), 2) + ", soit [H₃O⁺] " + X.sg(fac, 2) + " fois trop petite", "sans étalonnage : " + X.fx(arr(usine, 2), 2) + ", [H₃O⁺] " + X.sg(fac, 2) + " fois trop petite", "sans étalonnage : " + X.fx(arr(usine, 2), 2)] : st.lit > 0.5 ? ["pH = 7,00 − (U − U₇) ÷ pente = 7,00 − (" + op(Uof(3)) + ") ÷ " + X.fx(SL, 1), "7,00 − (" + op(Uof(3)) + ") ÷ " + X.fx(SL, 1)] : [cn + ", sonde étalonnée", cn]; }
      else if (mes){ big = [["Tampon " + X.fx(vrai, 2) + " : "], [(st.U > 0 ? "+" : "") + X.fx(st.U, 1) + " mV", BL]]; sm = st.cal[i] != null ? ["enregistré : " + (Uof(i) > 0 ? "+" : "") + X.fx(Uof(i), 1) + " mV correspond à pH " + X.fx(vrai, 2), "enregistré : pH " + X.fx(vrai, 2)] : ["l’appareil affiche " + X.fx(arr(aff, 2), 2) + " : il faut lui apprendre " + X.fx(vrai, 2), "affiché : " + X.fx(arr(aff, 2), 2) + " au lieu de " + X.fx(vrai, 2)]; }
      else { big = [[i === 2 || st.cible === 2 || on ? "Rinçage à l’eau distillée" : "Choisis un bécher"]]; sm = ["sinon, un peu de la solution d’avant fausse la mesure", "pour ne rien transporter d’un bécher à l’autre", "on n’emporte rien dans le bécher suivant"]; }
      function op(u){ var d = X.fit(function(q){ return arr(7 - (arr(u, q) - U7) / SL, 2) === arr(st.pH, 2); }, 1, 3); return X.fx(arr(u, d), d) + (U7 < 0 ? " + " : " − ") + X.fx(Math.abs(U7), 1); }
      var sy = X.head(ctx, W, big, sm, chip, {sw:700, sc:D.INK});
      /* ---- scène ---- */
      var sh = 328, by = sy + 290, msg = st.msg || (on ? dit(TX, t) : st.sale ? ["Sonde non rincée : la mesure risque d’être faussée", "Sonde non rincée : mesure faussée"] : i === 2 ? "On rince la sonde" : !mes ? "Attrape la sonde, ou touche un bécher" : i < 2 ? (st.cal[i] != null ? "Tampon " + X.fx(vrai, 2) + " enregistré" : sb ? "Stable : appuie sur CAL" : "La tension se stabilise") : two ? "Étalonné : tu peux lire le pH" : "Pas étalonné sur 7,00 et 4,00 : lecture douteuse");
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"}); txt(ctx, msg, 24, sy + 19, mob ? 15 : 17, W - 48, {a:"left", c:st.sale && !on ? OR : D.INK});
      var mx = 24, my = sy + 32, mw = W - 48, mh = 62, bx = mob ? 62 : 84, l1 = (mw - bx - 34) * (mob ? 0.5 : 0.54), l2 = mw - bx - 34 - l1;
      D.box(ctx, mx, my, mw, mh, "#e6eaf0", 10);
      D.T(ctx, "pH", mx + 11, my + 11, {s:12, w:800, c:D.MUT, a:"left"}); D.T(ctx, "tension U", mx + 20 + l1, my + 11, {s:12, w:800, c:D.MUT, a:"left"});
      if (mes && sb) D.T(ctx, "stable", mx + 9 + l1 - 2, my + 11, {s:12, w:800, c:GR, a:"right"});
      D.lcd(ctx, mx + 10, my + 20, l1, mh - 29, mes ? X.fx(arr(aff, 2), 2) : "– –", mob ? 23 : 27, null); D.lcd(ctx, mx + 18 + l1, my + 20, l2, mh - 29, mes ? (st.U > 0 ? "+" : "") + X.fx(st.U, 1) + " mV" : "– –", mob ? 15 : 18, null);
      var cx0 = mx + mw - bx - 6, pr = D.ease(st.press), can = sb && i < 2 && st.cal[i] == null; G.cal = [cx0, my + 9, cx0 + bx, my + mh - 9];
      if (can) D.raw(ctx, function(){ ctx.strokeStyle = D.rgba("#e08a1e", 0.45 + 0.4 * Math.sin(st.T * 6)); ctx.lineWidth = 3; D.rr(ctx, cx0 - 3, my + 7, bx + 4, mh - 16, 9); ctx.stroke(); });
      D.box(ctx, cx0 + pr * 1.5, my + 10 + pr * 1.5, bx - 3 - pr * 3, mh - 22 - pr * 3, can || pr > 0.1 ? "#e08a1e" : "#c9d1dc", 7); D.raw(ctx, function(){ D.T(ctx, "CAL", cx0 + bx / 2 - 1, my + mh / 2 - 1, {s:mob ? 15 : 17, w:800, c:can || pr > 0.1 ? "#ffffff" : dk ? "#e8eef8" : "#2c3a4e"}); });
      /* portique, câble, sonde */
      var rail = my + mh + 8, bh = 103, byt = by - bh, g0 = 22, g1 = W - 18, bo = mob ? 18 : 24, bw = Math.min(112, (g1 - g0 - bo - 3 - 3 * 7) / 4), ge = (g1 - g0 - bo - 3 - 4 * bw) / 3, xb = [g0, g0 + bw + ge, g0 + 2 * (bw + ge), g1 - bw]; G.cs = xb.map(function(v){ return v + bw / 2; });
      var cx = PX(st.x), cap = D.lerp(rail + 1, rail + 90, st.dep), tip = cap + 86; G.ex = cx; G.rail = rail; G.by = by;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, rail - 3, 0, rail + 3, dk ? [[0, "#7f8ca1"], [1, "#46536a"]] : [[0, "#e3e8ee"], [0.5, "#aab5c3"], [1, "#7d8a9b"]]); D.rr(ctx, 18, rail - 3, W - 36, 6, 3); ctx.fill(); });
      X.bench(ctx, 18, W - 18, by + 1);
      var LQ = [D.dk(ctx) ? "rgba(214,190,70,.50)" : "rgba(240,221,120,.80)", D.dk(ctx) ? "rgba(225,110,140,.45)" : "rgba(244,168,186,.75)", X.LIQ(dk), X.LIQ(dk, 1.15)], act = Math.round(st.x);
      [0, 1, 2, 3].forEach(function(j){ var x = xb[j], here = act === j && st.dep > 0.02, xe = cx;
        BKV.draw(ctx, D, x, byt, bw, bh, j === 2 ? 0.26 : 0.66, LQ[j], {ticks:j !== 2, inside:here ? function(){ electrode(ctx, xe, cap, tip); } : null}); });
      /* partie de la sonde au-dessus des béchers, puis coulisse et câble */
      ctx.save(); ctx.beginPath(); ctx.rect(0, rail - 4, W, (st.dep > 0.02 ? byt + (bh - 4) * (act === 2 ? 0.74 : 0.34) : by) - rail + 4); ctx.clip(); electrode(ctx, cx, cap, tip); ctx.restore();
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#8793a4"; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(cx, rail); ctx.lineTo(cx, cap + 2); ctx.stroke(); ctx.fillStyle = D.lin(ctx, 0, rail - 7, 0, rail + 7, [[0, "#5d8bc4"], [1, "#1f3f6d"]]); D.rr(ctx, cx - 13, rail - 7, 26, 14, 4); ctx.fill();
        var px = mx + 20; ctx.strokeStyle = dk ? "#5d6b80" : "#2b333d"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(px, my + mh - 1); ctx.bezierCurveTo(px, rail + 42, cx - 24, rail - 8, cx - 10, cap + 9); ctx.stroke(); });
      laveuse(ctx, xb[2] + bw + 3 + bo / 2, by, bh - 18, bo, i === 2 ? 1 : 0, G.cs[2], byt + 24);
      var LB = [["tampon", "pH 7,00", OR], ["tampon", "pH 4,00", tc(ctx, "#b3365a", "#ff9db6")], ["eau", "distillée", D.MUT], [sd.n, "0,010 mol/L", BL]];
      LB.forEach(function(q, j){ var x = G.cs[j]; D.T(ctx, q[0], x, by + 14, {s:14, w:800, c:q[2]}); D.T(ctx, q[1], x, by + 30, {s:mob ? 12 : 14, w:j < 2 ? 800 : 700, c:j < 2 ? q[2] : D.MUT}); });
      if (st.cal[0] != null) coche(xb[0] + bw - 4); if (st.cal[1] != null) coche(xb[1] + bw - 4);
      function coche(x){ D.raw(ctx, function(){ ctx.fillStyle = "#0f7a5c"; ctx.beginPath(); ctx.arc(x, by - 8, 9, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x - 4, by - 8); ctx.lineTo(x - 1, by - 4.6); ctx.lineTo(x + 4.4, by - 11.6); ctx.stroke(); }); }
      /* ---- droite d'étalonnage et membrane ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10, lr = mob ? 38 : 50, lw = mob ? 100 : 136; D.card(ctx, 10, gy, W - 20, gh);
      var p0 = Math.floor(Math.min(4, st.pH) - 0.3), p1 = Math.ceil(Math.max(7, st.pH) + 0.3), u1 = U7 + SL * (7 - p0) + 14, u0 = U7 + SL * (7 - p1) - 4, xt = [], yt = [], q;
      for (q = p0; q <= p1; q++) xt.push([q, q === p1 ? "pH" : String(q)]); [-300, -200, -100, 0, 100, 200, 300].forEach(function(v){ if (v > u0 && v < u1) yt.push([v, v < 0 ? "−" + (-v) : v ? "+" + v : "0"]); });
      var cmp = two && on && t >= TC, lec = mes && i === 3 && (!two || st.lit > 0.95) ? (two ? 7 - (D.clamp(st.U, u0, u1) - U7) / SL : lire(D.clamp(st.U, u0, u1))) : null, pas = (W - 78 - lw) / (p1 - p0), ox = function(v){ return 58 + (v - p0) * pas; }, tg1 = lec == null ? null : cmp ? Math.min(ox(lec), ox(usine) - 34) - 5 : D.clamp(ox(lec), 52, W - 34 - lw), tg2 = cmp ? Math.max(ox(usine), ox(lec) + 34) + 5 : null; /* « pH » trop près de la lecture : il passe dans l’étiquette */
      var pl = tg1 != null && !cmp && Math.abs(ox(p1) - tg1) >= 28 && Math.abs(ox(p1) - tg1) < 40, un = one && !on; if (pl) xt[xt.length - 1][1] = null;
      xt.forEach(function(q){ if ((tg1 != null && Math.abs(ox(q[0]) - tg1) < (un ? 32 : 28)) || (tg2 != null && Math.abs(ox(q[0]) - tg2) < 28)) q[1] = null; });
      var a = X.plot(ctx, {L:58, R:W - 20 - lw, T:gy + 30, B:gy + gh - 30, x0:p0, x1:p1, y0:u0, y1:u1, xt:xt, yt:yt, yl:"U (mV)", ylx:20});
      /* droite supposée par l’appareil : pente théorique ; avec un seul tampon (hors démo), elle passe par le point enregistré */
      function us(p){ return !un ? NER * (7 - p) : st.cal[0] != null ? st.cal[0] + NER * (7 - p) : st.cal[1] + NER * (4 - p); } function ct(p){ return U7 + SL * (7 - p); }
      X.clipFn(ctx, a, function(){ D.line(ctx, X.pts(a, us, p0, p1, 2), tc(ctx, "#8a95a3", "#8a97aa"), 1.8, [5, 4]);
        if (st.trait > 0){ var m = 5.5, e = D.ease(st.trait); D.line(ctx, X.pts(a, ct, D.lerp(m, p0, e), D.lerp(m, p1, e), 2), BL, 3); } });
      /* lecture : de la tension vers le pH */
      if (mes && i === 3){ var f = two ? st.lit : 1, Uc = D.clamp(st.U, u0, u1), pv = two ? 7 - (Uc - U7) / SL : lire(Uc), xx = a.X(D.clamp(pv, p0, p1)), yy = a.Y(Uc), col = two ? GR : RG;
        X.clipFn(ctx, a, function(){ D.line(ctx, [[a.L, yy], [D.lerp(a.L, xx, Math.min(1, f * 2)), yy]], col, 2, [4, 3]); if (f > 0.5) D.line(ctx, [[xx, yy], [xx, D.lerp(yy, a.B, (f - 0.5) * 2)]], col, 2, [4, 3]); if (cmp){ var xu = a.X(usine); D.line(ctx, [[xx, yy], [xu, yy], [xu, a.B]], RG, 2, [4, 3]); } });
        X.dot(ctx, xx, yy, two && !sb ? D.MUT : col, 5.5); if (lec != null) D.raw(ctx, function(){ D.tag(ctx, (pl ? "pH " : "") + X.fx(arr(pv, 2), 2), tg1, a.B + 12, {s:13, c:"#ffffff", bg:two ? "#0f7a5c" : "#c8372d", stroke:"rgba(0,0,0,0)"}); });
        if (cmp){ X.dot(ctx, a.X(usine), yy, RG, 5.5); D.raw(ctx, function(){ D.tag(ctx, X.fx(arr(usine, 2), 2), tg2, a.B + 12, {s:13, c:"#ffffff", bg:"#c8372d", stroke:"rgba(0,0,0,0)"}); }); } }
      [0, 1].forEach(function(j){ if (st.cal[j] == null) return; var p = j ? 4 : 7, ht = j && a.Y(st.cal[1]) - 21 < a.T + 3; X.dot(ctx, a.X(p), a.Y(st.cal[j]), BL, 5.5); D.T(ctx, X.fx(st.cal[j], 1).replace(/^(?=\d)/, "+"), a.X(p) + (ht ? 15 : j ? 8 : -9), a.Y(st.cal[j]) + (ht ? -13 : j ? -21 : 9), {s:13, w:800, c:BL, a:j ? "left" : "right", halo:X.halo(ctx)}); });
      if (!two) D.T(ctx, X.pick(ctx, un ? ["pente supposée : 59,2 mV par unité", "supposée : 59,2 mV par unité", "supposée : 59,2 mV/pH", "supposée : 59,2"] : ["réglage d’usine : 59,2 mV par unité", "usine : 59,2 mV par unité", "usine : 59,2 mV/pH", "usine : 59,2"], 13, 700, a.R - 28 - D.tw(ctx, "U (mV)", 13, 800)), a.R, a.T - 16, {s:13, w:700, c:D.MUT, a:"right"}); else D.T(ctx, X.pick(ctx, [X.fx(SL, 1) + " mV par unité de pH", X.fx(SL, 1) + " mV par unité", X.fx(SL, 1) + " mV/pH"], 13.5, 800, a.R - 28 - D.tw(ctx, "U (mV)", 13, 800)), a.R, a.T - 16, {s:13.5, w:800, c:BL, a:"right"});
      /* loupe : membrane de verre ; plus la solution est acide, plus la face externe est positive */
      var lx = W - 12 - lw / 2, ly = gy + 30 + lr + (mob ? 6 : 0), ph = i === 2 || !mes ? null : vrai, nb = ph == null ? 0 : D.clamp(Math.round(4 + (7 - ph) * 1.1), 1, 9), dx0 = lr * 0.12;
      D.T(ctx, "paroi de verre", lx, gy + 15, {s:mob ? 12 : 12.5, w:800, c:D.MUT});
      X.lens(ctx, lx, ly, lr, function(){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(90,140,200,.35)" : "rgba(150,195,238,.55)"; ctx.fillRect(lx - lr, ly - lr, lr - dx0, 2 * lr); if (ph != null){ ctx.fillStyle = LQ[i]; ctx.fillRect(lx + dx0, ly - lr, lr, 2 * lr); } ctx.fillStyle = D.lin(ctx, lx - dx0, 0, lx + dx0, 0, dk ? [[0, "#53657f"], [0.5, "#8296b4"], [1, "#53657f"]] : [[0, "#9fb4cc"], [0.5, "#eaf2fa"], [1, "#9fb4cc"]]); ctx.fillRect(lx - dx0, ly - lr, 2 * dx0, 2 * lr); });
        var r = lr * 0.105; function hp(x, y){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, "#1a5fa8"); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - r * 0.5, y); ctx.lineTo(x + r * 0.5, y); ctx.moveTo(x, y - r * 0.5); ctx.lineTo(x, y + r * 0.5); ctx.stroke(); }); }
        [-0.6, -0.2, 0.2, 0.6].forEach(function(v, j){ hp(lx - dx0 - r - 2 - (j === 0 || j === 3 ? 0 : 0) + Math.sin(st.T * 1.7 + j) * 0.8, ly + v * lr); });
        var P = [-0.12, 0.12, -0.36, 0.36, -0.6, 0.6, -0.24, 0.24, 0]; for (var j = 0; j < nb; j++){ var col2 = j > 5 ? 1 : 0; hp(lx + dx0 + r + 2 + col2 * r * 2.6 + Math.sin(st.T * 1.9 + j * 2) * 0.8, ly + P[j] * lr * 1.05); } });
      D.T(ctx, "pH 7", lx - lr * 0.62, ly + lr + 13, {s:mob ? 12 : 13, w:800, c:D.MUT}); if (ph != null) D.T(ctx, i === 3 && !(two && sb) ? "pH ?" : "pH " + X.fx(arr(ph, mob ? 1 : 2), mob ? 1 : 2), lx + lr * 0.62, ly + lr + 13, {s:mob ? 12 : 13, w:800, c:D.INK});
      D.T(ctx, "dedans", lx - lr * 0.62, ly + lr + 28, {s:12, w:600, c:D.MUT}); D.T(ctx, "dehors", lx + lr * 0.62, ly + lr + 28, {s:12, w:600, c:D.MUT});
      c.fin();
      /* ---- lectures ---- */
      ro.set(0, mes ? "pH " + X.fx(arr(aff, 2), 2) : "—"); ro.set(1, mes ? X.fx(st.U, 1) + " mV" : "—"); ro.set(2, two ? X.fx(SL, 1) + " mV par unité" : "—"); ro.set(3, two ? "2 points" : one ? "1 point" : "aucun");
      nt.set((two ? "Pente mesurée : 56,2 mV par unité de pH, soit 95 % de la pente théorique (59,2 mV à 25 °C) : la sonde a un peu vieilli, l’étalonnage en tient compte." : one ? "Un seul tampon : la lecture est juste à pH " + (st.cal[0] != null ? "7,00" : "4,00") + ", mais l’appareil suppose encore la pente d’une sonde parfaite, 59,2 mV par unité de pH à 25 °C. Le second tampon donne la vraie pente." : "Sans étalonnage, l’appareil suppose une sonde parfaite : 0 mV à pH 7 et 59,2 mV par unité de pH à 25 °C.") + (sd.pH > 7.5 ? " Pour une solution basique, on étalonne plutôt avec 7,00 et 10,00, de part et d’autre de la mesure." : two && sd.pH < 4 ? " La mesure est sous 4,00 : on prolonge la droite. Pour un acide plus fort, ajoute un tampon plus acide (pH 1,68)." : "") + " <i>U est la tension entre l’électrode de verre et une référence logée dans la même sonde ; les H⁺ ne traversent pas le verre. Stabilisation accélérée. Dans la loupe, le nombre d’ions H⁺ est symbolique : en vrai, une unité de pH multiplie [H₃O⁺] par 10.</i>", two ? "ok" : "");
    }
    propre([ou]); k.draw(render); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; remise(); } drive(st.t); var w = Math.round(st.x); if (st.dep > 0.6 && ou.value !== String(w)) ou.set(String(w)); } else libre(st.dt); render(); }).play();
  }
});
