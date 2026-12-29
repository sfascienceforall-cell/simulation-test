/* refonte vague 7 (29/12/2026) : la même file de personnes, deux questions ; roue de gauche : la cible (dates déjà prises) grandit ; roue de droite : la cible reste un seul jour, le tien ; on multiplie les chances d'éviter la cible, puis 1 − produit */
var NX = 80, ML = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], MN = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"], FL = 0.55;
var QA = [1], QB = [1]; (function(){ for (var i = 1; i <= NX; i++){ QA.push(QA[i - 1] * (366 - i) / 365); QB.push(QB[i - 1] * 364 / 365); } })();   /* aucune coïncidence après i personnes : à gauche entre elles, à droite avec toi */
function jour(d){ var m = 0; while (d >= ML[m]) d -= ML[m++]; return (d ? d + 1 : "1er") + " " + MN[m]; }
function q3(q){ return D.fx(q, q < 0.0005 ? 5 : 3); } function pct1(p){ return D.pc(p, p > 0.9995 ? 2 : 1); }
SFA.sim({
  id: "us-c02-anniversaire", ch: "c02", tag: "Contre-intuitif",
  titre: "Le paradoxe des anniversaires",
  resume: "Les mêmes 23 personnes, deux questions : deux d'entre elles ont-elles la même date (50,7 %) ? L'une d'elles a-t-elle TA date (6,1 %) ? Tout vient de la taille de la cible.",
  but: "Chaque personne lance sa date sur deux roues de l'année. À gauche, elle doit éviter toutes les dates déjà prises ; à droite, seulement la tienne. Clique la roue de droite pour choisir ta date, celle de gauche pour ajouter quelqu'un né ce jour-là, et glisse sur le graphique pour changer n.",
  aRetenir: "On passe par l'événement contraire : P(au moins un doublon) = 1 − P(toutes différentes) = 1 − (365·364·…·(365 − n + 1))/365<sup>n</sup>. Les facteurs diminuent, car les dates prises s'accumulent ; il y a n(n − 1)/2 paires, pas n. Pour ta date, le facteur reste 364/365 : P = 1 − (364/365)<sup>n</sup>. Même logique : le risque d'au moins un « faux positif » parmi de nombreuses comparaisons croît vite.",
  piege: "« Au moins deux » ≠ « quelqu'un a mon anniversaire » : le second exige 253 autres personnes pour dépasser 50 %. On suppose ici 365 jours équiprobables et des naissances indépendantes (modèle simplifié, 29 février ignoré).",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 27.2, GR = 6613;
    var nn = k.slider("Taille du groupe n (sans toi)", 2, NX, 1, 23, "personnes", function(v){ stop(); vise(v); });
    k.button("Tirer un groupe", function(){ stop(); fini(); st.vue = 0; tire(Math.random); st.att = true; for (var i = 0; i < NX; i++) st.a[i] = i < nn.value ? st.ck + i * Math.min(0.12, 1.2 / nn.value) : 1e9; }, true);
    k.button("Tirer 200 groupes", function(){ stop(); fini(); st.base = [st.tries, st.hits, st.mine]; lot(Math.random); st.q = 0; st.vue = 1; st.tg = st.ck + 0.3; });
    k.button("Effacer les tirages", function(){ stop(); zero(); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Paires dans le groupe", "P(au moins un doublon)", "P(quelqu'un a ta date)", "Observé : doublon / ta date"]), nt = D.note(k);
    var st = {D: [], a: [], ck: 0, my: 120, T: 0, wake: 7, drag: "", vue: 0, vz: 0, tg: -9, lot: [], tries: 0, hits: 0, mine: 0, att: false, q: 200, base: [0, 0, 0]};   /* att : un groupe est en train d'être tiré ; q : groupes déjà montrés parmi les 200 */
    function zero(){ st.tries = st.hits = st.mine = 0; st.lot = []; st.vue = 0; st.vz = 0; st.att = false; st.q = 200; }
    /* on ne compte un groupe que lorsqu'il est montré */
    function revele(q){ var b = st.base, i; st.q = q; st.tries = b[0] + q; st.hits = b[1]; st.mine = b[2]; for (i = 0; i < q; i++){ st.hits += st.lot[i][0]; st.mine += st.lot[i][1]; } }
    function fini(){ if (st.att){ st.att = false; compte(st.D); } if (st.lot.length && st.q < 200) revele(200); }
    function tire(r){ st.D = []; for (var i = 0; i < NX; i++) st.D.push(Math.floor(r() * 365)); }
    function juge(A, n){ var s = {}, d = 0, m = 0; for (var i = 0; i < n; i++){ if (s[A[i]]) d = 1; s[A[i]] = 1; if (A[i] === st.my) m = 1; } return [d, m]; }
    function compte(A){ var j = juge(A, nn.value); st.tries++; st.hits += j[0]; st.mine += j[1]; }
    function lot(r){ st.lot = []; for (var g = 0; g < 200; g++){ var A = []; for (var i = 0; i < nn.value; i++) A.push(Math.floor(r() * 365)); st.lot.push(juge(A, nn.value)); } }
    function stop(){ if (demo.on){ var n = nn.value; for (var i = 0; i < NX; i++) st.a[i] = i < n ? Math.min(st.a[i], st.ck) - 9 : 1e9; zero(); } demo.stop(); st.focus = 0; }
    function vise(n){ zero(); var o = 0, i; while (o < NX && st.a[o] < 1e8) o++; var d = Math.min(0.12, 1.2 / Math.max(1, n - o)); for (i = 0; i < NX; i++) if (i >= n) st.a[i] = 1e9; else if (i >= o) st.a[i] = st.ck + (i - o) * d; }
    /* ---- démo ---- */
    var A23 = []; (function(){ var t = 0.12, i; for (i = 0; i < 23; i++){ A23.push(t); t += i === 0 ? 1.9 : i < 3 ? 0.8 : i < 6 ? 0.5 : i === 21 ? 0.8 : 0.23; } })(); var TD = A23[22] + FL, LD = null;
    function start(){ st.my = 120; nn.set(23); tire(ST.rng(GR)); if (!LD){ lot(ST.rng(88)); LD = st.lot; } zero(); drive(0); }
    function drive(t){ st.ck = t; for (var i = 0; i < NX; i++) st.a[i] = i < 23 ? A23[i] : 1e9; var t1 = TD + 8.8; st.vue = t > t1 ? 1 : 0; st.tg = t1 + 0.3; st.lot = t > t1 ? LD : []; st.tries = st.hits = st.mine = 0;
      if (t > t1){ var q = Math.floor(200 * D.u(t, st.tg, st.tg + 3.1)); for (i = 0; i < q; i++){ st.tries++; st.hits += LD[i][0]; st.mine += LD[i][1]; } } st.vz = D.u(t, t1, t1 + 0.5); st.focus = t > TD + 1.2 && t < TD + 5 ? 1 : t >= TD + 5 && t < t1 ? 2 : 0; nn.set(Math.max(2, poses())); if (t > TD) nn.set(23); }
    function titre(t){ return D.titre(t, [[0, "Même anniversaire ?", ["deux des 23 personnes… ou l'une d'elles et toi ?", "deux des 23… ou une et toi ?"]],
        [2, "Chacun lance sa date", ["à gauche, éviter les dates prises ; à droite, la tienne", "éviter les dates prises… ou la tienne"]],
        [A23[4], "De plus en plus de dates prises", ["à droite, la cible reste un seul jour : le tien", "à droite, toujours un seul jour"]],
        [TD, "La 23e tombe sur une date prise", [jour(st.D[22]) + " : deux personnes du groupe", jour(st.D[22]) + " : deux personnes"]],
        [TD + 1.6, [["Un doublon : ", D.INK], ["50,7 %", D.OTX]], ["au moins deux des 23 : 1 − 0,493 ≈ 50,7 %", "au moins deux des 23 : 1 − 0,493"]],
        [TD + 5, [["Ta date : ", D.INK], ["6,1 %", D.GREEN]], ["au moins une des 23 a ta date : 1 − 0,939 ≈ 6,1 %", "au moins une des 23 : 1 − 0,939"]],
        [TD + 8.8, "200 groupes de 23, au hasard", ["combien ont un doublon ? combien ont ta date ?", "un doublon ? ta date ?"]],
        [TD + 12.2, [["Doublon : " + st.hits + "/200", D.OTX], [" · toi : " + st.mine + "/200", D.GREEN]], ["253 paires entre eux, contre 23 avec toi"]]]); }
    function poses(){ var i = 0; while (i < NX && st.ck - st.a[i] >= FL) i++; return i; }
    /* ---- gestes ---- */
    function roue(p){ for (var i = 0; i < 2; i++){ var q = G.r && G.r[i]; if (!q) continue; var dx = p.x - q[0], dy = p.y - q[1], h = Math.hypot(dx, dy); if (h > q[2] - 24 && h < q[2] + 13) return [i, Math.floor((((Math.atan2(dy, dx) + Math.PI / 2) / 6.283185 + 1) % 1) * 365)]; } return null; }
    c.pointer(function(type, q){ if (type !== "move") st.wake = 7; var p = V.pt(q), g = D.inBox(G.gr, p, 8), h = roue(p), gl = !!G.gl && D.inBox(G.gl, p); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : h || gl ? "pointer" : "default"; return; }
      if (type === "down"){ if (gl){ stop(); fini(); st.vue = 0; } else if (g){ stop(); st.drag = "n"; } else if (h && h[0]){ stop(); st.drag = "my"; } else if (h){ stop(); var n = Math.min(NX - 1, nn.value); zero(); st.D.splice(n, 0, h[1]); st.D.pop(); nn.set(n + 1); st.a[n] = st.ck; } }
      if (type !== "up" && st.drag === "n"){ var v = D.clamp(Math.round(G.ax.ix(p.x)), 2, NX); if (v !== nn.value){ nn.set(v); vise(v); } }
      if (type !== "up" && st.drag === "my" && G.r){ var b = G.r[1], u = Math.floor((((Math.atan2(p.y - b[1], p.x - b[0]) + Math.PI / 2) / 6.283185 + 1) % 1) * 365); if (u !== st.my){ st.my = Math.min(364, u); zero(); } }
      if (type === "up") st.drag = ""; k.redraw(); });
    /* ---- dessin ---- */
    function pt(q, d, r){ var a = (d + 0.5) / 365 * 6.283185 - Math.PI / 2; return [q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r]; }
    function trait(ctx, q, d, r0, r1, col, w){ var a = pt(q, d, r0), b = pt(q, d, r1); D.line(ctx, [a, b], col, w); }
    function anneau(ctx, q, R, dk){ D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 9; ctx.shadowOffsetY = 3; } ctx.beginPath(); ctx.arc(q[0], q[1], R, 0, 6.2832); ctx.fillStyle = D.rad(ctx, q[0], q[1], R * 0.2, R, dk ? [[0, "#1d2c46"], [1, "#22324f"]] : [[0, "#ffffff"], [1, "#eef3f9"]]); ctx.fill(); ctx.restore();
        ctx.strokeStyle = dk ? "#33476a" : "#d3deeb"; ctx.lineWidth = 15; ctx.beginPath(); ctx.arc(q[0], q[1], R - 7.5, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = dk ? "#5b7196" : "#aebdd0"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(q[0], q[1], R, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(q[0], q[1], R - 15, 0, 6.2832); ctx.stroke();
        for (var m = 0, d = 0; m < 12; d += ML[m++]) trait(ctx, q, d - 0.5, R - 15, R, dk ? "#1a2740" : "#ffffff", 1.6); }); }
    function mois(ctx, q, R){ for (var m2 = 0, d2 = 0; m2 < 12; d2 += ML[m2++]){ var z = pt(q, d2 + ML[m2] / 2, R - 25); D.T(ctx, "JFMAMJJASOND"[m2], z[0], z[1], {s: 12.2, w: 700, c: D.MUT}); } }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, i, np = poses(), tir = !on && (st.att || np < 2), n = tir ? nn.value : np, pa = 1 - QA[n], pb = 1 - QB[n], cib = {}, dbl = {}, nd = 0, moi = 0, foc = st.focus || 0;
      for (i = 0; i < np; i++){ var dd = st.D[i]; cib[dd] = (cib[dd] || 0) + 1; if (cib[dd] === 2) nd++; if (dd === st.my) moi++; }
      /* ---- bandeau ---- */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (tir) D.head(ctx, W, "Un groupe de " + n + " personnes", ["chacun lance sa date sur les deux roues", "chacun lance sa date"]);
      else D.head(ctx, W, [[n + " personnes : ", D.INK], [pct1(pa), D.OTX], [" ; toi : ", D.INK], [pct1(pb), D.GREEN]], st.tries > 1 ? [(st.vz > 0.5 && st.tries !== st.q ? "en tout, " : "observé sur ") + D.fx(st.tries, 0) + " groupes : " + D.pc(st.hits / st.tries, 1) + " et " + D.pc(st.mine / st.tries, 1), "observé : " + D.pc(st.hits / st.tries, 1) + " et " + D.pc(st.mine / st.tries, 1)] : ["deux du groupe ont la même date ; quelqu'un a la tienne", "doublon dans le groupe ; quelqu'un a ta date", "doublon ; ta date"]);
      /* ---- file des personnes, ou 200 groupes ---- */
      var y0 = 90, hA = 344; D.card(ctx, 10, y0, W - 20, hA);
      G.gl = st.vz > 0.5 ? [22, 90, W - 22, 434] : null; var vz = D.ease(st.vz), rz = 1 - D.u(vz, 0, 0.5), gz = D.u(vz, 0.5, 1);
      if (gz > 0 && st.lot.length) grille(gz); G.pp = [];
      function grille(al){ var q0 = on ? st.tries : st.q, cw = (W - 44) / 20, ch = 20, yg0 = y0 + 34, d1 = 0, m1 = 0; ctx.save(); ctx.globalAlpha = al; D.fit(ctx, ["1 case = 1 groupe de " + nn.value + " personnes tirées au hasard", "1 case = 1 groupe de " + nn.value + " au hasard"], 22, y0 + 18, W - 44, {s: 14, w: 800, a: "left"});
        D.raw(ctx, function(){ var co = D.nt(ctx, D.ORANGE), cv = D.nt(ctx, D.GREEN); for (i = 0; i < 200; i++){ var x = 22 + (i % 20) * cw, y = yg0 + Math.floor(i / 20) * ch, z = st.lot[i]; ctx.fillStyle = i >= q0 ? (dk ? "#1b2a42" : "#f0f3f7") : z[0] ? co : dk ? "#33476a" : "#c9d5e3"; D.rr(ctx, x + 1, y + 1, cw - 2, ch - 2, 3); ctx.fill(); if (i < q0){ d1 += z[0]; m1 += z[1]; if (z[1]){ D.disc(ctx, x + cw / 2, y + ch / 2, 6.4, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, x + cw / 2, y + ch / 2, 4.8, cv); } } }
          D.rr(ctx, 22, y0 + 259, 15, 15, 3); ctx.fillStyle = co; ctx.fill(); D.disc(ctx, 29.5, y0 + 296, 5.4, cv); });
        D.fit(ctx, ["au moins deux ont la même date : " + d1 + " sur " + q0, "un doublon : " + d1 + " sur " + q0], 46, y0 + 267, W - 70, {s: 15, w: 800, c: D.OTX, a: "left"}); D.fit(ctx, ["quelqu'un a ta date : " + m1 + " sur " + q0, "ta date : " + m1 + " sur " + q0], 46, y0 + 296.5, W - 70, {s: 15, w: 800, c: D.GREEN, a: "left"});
        D.fit(ctx, on ? ["calcul : " + pct1(pa) + " et " + pct1(pb)] : ["calcul : " + pct1(pa) + " et " + pct1(pb) + " ; clique ici pour revoir les roues", "calcul : " + pct1(pa) + " et " + pct1(pb) + " ; clique : les roues"], 46, y0 + 324, W - 70, {s: 13.5, w: 700, c: D.MUT, a: "left"}); ctx.restore(); }
      ctx.save(); ctx.globalAlpha = rz;
      if (rz > 0){ var nv = Math.max(on ? 23 : nn.value, 1), rgs = nv > 30 ? 2 : 1, col = Math.ceil(nv / rgs), px = Math.min(20, (W - 44 - 58) / col), r = Math.min(px * 0.32, rgs > 1 ? 4.2 : 8); D.T(ctx, "n = " + n, 22, y0 + 28, {s: 15, w: 800, a: "left"}); for (i = 0; i < nv; i++){ var xx = 22 + 58 + (i % col + 0.5) * px, yy = y0 + (rgs > 1 ? 17 + Math.floor(i / col) * 17 : 23), pr = st.ck >= st.a[i]; G.pp.push([xx, yy]); D.perso(ctx, xx, yy, r, i < np && st.D[i] === st.my ? D.GREEN : i < np && cib[st.D[i]] > 1 ? D.RED : D.TONS[i % 4], {nu: r < 3.2, al: pr ? 1 : 0.24}); } }
      /* ---- deux roues de l'année ---- */
      var dx = (W - 20) / 2, R = Math.min(88, dx / 2 - 13), pt0 = R < 80, cy = y0 + 74 + R, yf = cy + R + (pt0 ? 52 : 27), yc = yf + (pt0 ? 37 : 33), C = [[10 + dx / 2, cy], [10 + dx * 1.5, cy]]; G.r = rz > 0.5 ? [[C[0][0], cy, R], [C[1][0], cy, R]] : null; if (rz > 0){
      [0, 1].forEach(function(j){ var q = C[j], cc = j ? D.GREEN : D.ORANGE; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35;
        anneau(ctx, q, R, dk); for (i = 0; i < np; i++) trait(ctx, q, st.D[i], R - 15, R, j ? D.MUT : cib[st.D[i]] > 1 ? D.RED : D.ORANGE, j ? 1.6 : cib[st.D[i]] > 1 ? 3.6 : 2.6); if (j) trait(ctx, q, st.my, R - 17, R + 5, D.GREEN, 4); ctx.restore(); });
      /* dates lancées : une bille roule sur l'anneau et s'arrête sur la date (elle ne passe sur aucun texte) */
      if (rz >= 1) for (i = Math.max(0, np - 1); i < NX; i++){ var u = (st.ck - st.a[i]) / FL; if (u < 0) break; if (u >= 1) continue; [0, 1].forEach(function(j){ var z = pt(C[j], st.D[i] - 210 * Math.pow(1 - u, 2.2), R - 7.5); D.raw(ctx, function(){ D.disc(ctx, z[0], z[1], 6, dk ? "#0d1421" : "#ffffff"); D.disc(ctx, z[0], z[1], 4.6, D.nt(ctx, j ? D.MUT : D.ORANGE)); }); }); }
      /* textes des roues, par-dessus les dates en vol */
      [0, 1].forEach(function(j){ var q = C[j], ct = j ? D.GREEN : D.OTX, Q = j ? QB : QA; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35; mois(ctx, q, R);
        D.T(ctx, q3(Q[n]), q[0], q[1] - (pt0 ? 0 : 8), {s: Q[n] < 0.0005 ? 18 : mob ? 20 : 23, w: 800, c: D.INK}); if (pt0) D.fit(ctx, [j ? "personne n'a ta date" : "toutes différentes"], q[0], cy + R + 18, dx - 10, {s: 13, w: 700, c: D.MUT}); else { D.T(ctx, j ? "personne" : "toutes", q[0], q[1] + 12, {s: 12.4, w: 700, c: D.MUT}); D.T(ctx, j ? "n'a ta date" : "différentes", q[0], q[1] + 26, {s: 12.4, w: 700, c: D.MUT}); }
        /* produit écrit sous la roue */
        var F = function(a){ return {f: [String(a), "365"]}; }, L; if (j) L = n < 3 ? (n ? [F(364)].concat(n > 1 ? [" · ", F(364)] : []) : ["1"]) : [{p: [F(364)], e: String(n)}]; else L = n < 4 ? [F(365)].concat(n > 1 ? [" · ", F(364)] : [], n > 2 ? [" · ", F(363)] : []) : mob ? ["1 · ", F(364), " · … · ", F(366 - n)] : [F(365), " · ", F(364), " · … · ", F(366 - n)]; D.eq(ctx, L, q[0], yf, {s: mob ? 14 : 14.5, a: "center", mx: dx - 14, c: ct});
        /* conclusion */
        if (!on || foc === j + 1 || t > TD + (j ? 5 : 1.6)) D.fit(ctx, ["1 − " + q3(Q[n]) + " ≈ " + pct1(1 - Q[n])], q[0], yc, dx - 16, {s: mob ? 15 : 17, w: 800, c: ct});
        if (n > 1 && (!on || foc === j + 1 || t > TD + (j ? 5 : 1.6))) D.fit(ctx, j ? [n + " paires avec toi"] : [D.fx(n * (n - 1) / 2, 0) + (n > 2 ? " paires entre eux" : " paire entre eux")], q[0], yc + 21, dx - 16, {s: 13, w: 700, c: D.MUT}); ctx.restore(); });
      [0, 1].forEach(function(j){ var q = C[j], ct = j ? D.GREEN : D.OTX; ctx.save(); if (foc && foc !== j + 1) ctx.globalAlpha *= 0.35;
        D.fit(ctx, j ? ["cible : ta date, " + jour(st.my), "ta date, " + jour(st.my), jour(st.my)] : [(mob ? "" : "cible : ") + Object.keys(cib).length + (Object.keys(cib).length > 1 ? " dates prises" : " date prise")], q[0], y0 + 60, dx - 34, {s: 14, w: 800, c: ct}); ctx.restore(); });
      /* éclat sur une coïncidence */
      for (i = 0; i < np; i++){ var ag = st.ck - st.a[i] - FL; if (ag < 0 || ag > 1.4) continue; var s0 = st.D.slice(0, i).indexOf(st.D[i]) >= 0; [0, 1].forEach(function(j){ if (j ? st.D[i] !== st.my : !s0) return; var z = pt(C[j], st.D[i], R - 7.5), g = (ag * 1.5) % 1; ctx.strokeStyle = D.rgba(j ? D.GREEN : D.RED, 1 - g); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(z[0], z[1], 5 + 6 * g, 0, 6.2832); ctx.stroke(); }); }
      if (!on && !st.tries && rz >= 1 && st.T % 6 < 2.4){ var zz = pt(C[1], st.my, R - 6); D.appel(ctx, zz[0], zz[1], 9, D.GREEN, st.T); }
      } ctx.restore();
      /* ---- graphique : ce qui reste (toutes différentes) et son contraire ---- */
      var yg = y0 + hA + 8, hg = 610 - yg, ax; D.card(ctx, 10, yg, W - 20, hg); D.fit(ctx, ["probabilité d'au moins une coïncidence, selon n", "P(au moins une coïncidence), selon n"], 22, yg + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      ax = D.plot(ctx, {L: 65, R: W - 26, T: yg + 36, B: 610 - 24, x0: 0, x1: NX, y0: 0, y1: 1, xt: [10, 20, 30, 40, 50, 60, 70].map(function(z){ return [z, z]; }), yt: [[0, "0"], [0.5, "50\u00a0%"], [1, "100\u00a0%"]]}); G.ax = ax; G.gr = [ax.L, ax.T - 6, ax.R, ax.B + 16]; D.T(ctx, "n", ax.R, ax.B + 11, {s: 13, w: 800, a: "right"});
      var lw = (ax.R - ax.L) / NX; D.raw(ctx, function(){ var c0 = dk ? "rgba(130,160,210,.16)" : "rgba(26,95,168,.09)", co = D.nt(ctx, D.ORANGE), cv = D.nt(ctx, D.GREEN); for (i = 1; i <= n; i++){ var x = ax.X(i) - lw / 2 + 0.4, w = Math.max(1, lw - 0.8); ctx.fillStyle = c0; ctx.fillRect(x, ax.T, w, ax.B - ax.T); ctx.fillStyle = co; ctx.fillRect(x, ax.Y(1 - QA[i]), w, ax.B - ax.Y(1 - QA[i])); ctx.fillStyle = cv; ctx.fillRect(x, ax.Y(1 - QB[i]), w, ax.B - ax.Y(1 - QB[i])); } });
      if (!on || t > TD){ var P1 = [], P2 = []; for (i = Math.max(1, n); i <= NX; i++){ P1.push([ax.X(i), ax.Y(1 - QA[i])]); P2.push([ax.X(i), ax.Y(1 - QB[i])]); } D.line(ctx, P1, D.rgba(D.ORANGE, 0.55), 2.2); D.line(ctx, P2, D.rgba(D.GREEN, 0.55), 2.2); } D.line(ctx, [[ax.L, ax.Y(0.5)], [ax.R, ax.Y(0.5)]], D.MUT, 1.6, [6, 4]);
      if (n > 1 && (!on || t > TD + 1.6)){ var dr = n > 52, xl = ax.X(n) + (dr ? -9 : 9), yA = ax.Y(pa), yB = ax.Y(pb); if (dr){ D.tag(ctx, pct1(pa), xl, ax.T + 24, {s: 14, c: D.OTX, a: "right"}); D.tag(ctx, pct1(pb), xl, yB - 17, {s: 14, c: D.GREEN, a: "right"}); } else { D.T(ctx, pct1(pa), xl, D.clamp(yA + (pa < 0.4 ? -6 : 12), ax.T + 9, ax.B - 34), {s: 14.5, w: 800, c: D.OTX, a: "left", halo: true}); if (!on || t > TD + 5) D.T(ctx, pct1(pb), xl, Math.min(yB - 14, ax.B - 14), {s: 14.5, w: 800, c: D.GREEN, a: "left", halo: true}); } }
      if (st.tries > 1 && (!on || t > TD + 12.2)){ [[st.hits, pa], [st.mine, pb]].forEach(function(z, j){ D.dot(ctx, ax.X(n), ax.Y(z[0] / st.tries), j ? D.GREEN : D.OTX, 5); }); }
      V.end();
      ro.set(0, D.fx(n * (n - 1) / 2, 0)); ro.set(1, on && t < TD + 1.6 ? "?" : pct1(pa)); ro.set(2, on && t < TD + 5 ? "?" : pct1(pb));   /* la démo ne donne pas la réponse avant son titre */ ro.set(3, st.tries ? st.hits + " / " + st.mine + " sur " + D.fx(st.tries, 0) : "—");
      nt(on ? "Chaque personne tire sa date au hasard parmi 365 jours équiprobables. Tu ne fais pas partie du groupe. Dans la démo, le groupe a été choisi : la première coïncidence y tombe juste à la 23e personne, ce qui n'arrive que dans 3 groupes sur 100 environ. Les 200 groupes sont toujours les mêmes et tombent tout près du calcul ; quand tu cliques, les tirages sont vraiment au hasard et s'en écartent souvent davantage." : tir ? "On tire " + n + " personnes au hasard : chacune lance sa date. À gauche, elle doit éviter les dates déjà prises ; à droite, la tienne." : st.tries > 1 ? "Observé sur " + D.fx(st.tries, 0) + " groupes : " + D.pc(st.hits / st.tries, 1) + " avec un doublon (calcul : " + pct1(pa) + ") ; ta date y apparaît dans " + D.pc(st.mine / st.tries, 1) + " des groupes (calcul : " + pct1(pb) + "). Les points du graphique sont ces fréquences observées." : "Avec " + n + " personnes, il y a " + D.fx(n * (n - 1) / 2, 0) + (n > 2 ? " paires" : " paire") + " dans le groupe" + (n > 3 ? ", mais seulement " : " et ") + n + " paires avec toi. " + (nd ? "Dans ce groupe : " + nd + " date" + (nd > 1 ? "s" : "") + " partagée" + (nd > 1 ? "s" : "") + " (en rouge)." : "Dans ce groupe, aucune date partagée.") + (moi ? " " + (moi > 1 ? moi + " personnes ont" : "Une personne a") + " ta date." : ""), "");
    }
    tire(ST.rng(GR)); start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else { st.ck += dt; if (st.att && poses() >= nn.value) fini(); if (st.vue && st.lot.length && st.q < 200) revele(Math.floor(200 * D.u(st.ck, st.tg, st.tg + 1.4))); st.vz = D.clamp(st.vz + (st.vue ? 1 : -1) * dt / 0.4, 0, 1); } if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
