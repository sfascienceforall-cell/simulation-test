/* refonte vague 7 (29/12/2026) : un quartier de 16 rues et 400 habitants, une salle de sport au bout des rues ; l'enquêteur interroge devant la salle ou tire au sort ; chaque sondage tombe sur la même échelle de 0 à 100 % */
var COLS = 25, ROWS = 16, POOL = 8, GR = {conv: 140, alea: 618};   /* graines de la démo, choisies pour être représentatives : moyennes et dispersions proches des valeurs théoriques, extrêmes ordinaires */
SFA.sim({
  id: "us-c05-biais-selection", ch: "c05", tag: "Biais",
  titre: "Comment on échantillonne compte plus que combien",
  resume: "400 habitants, une salle de sport : 100 personnes interrogées devant la salle renseignent moins bien que 40 tirées au sort.",
  but: "On cherche la part de sportifs dans un quartier ; ils sont plus nombreux près de la salle de sport. Clique une des quatre lignes du bas pour choisir la méthode de sondage, et fais glisser l'enquêteur le long des rues : chaque sondage tombe sur l'échelle, par rapport à la vraie proportion.",
  aRetenir: "Un échantillon aléatoire est sans biais ; sa précision augmente avec n. Un échantillon de convenance est biaisé : agrandir n ne supprime pas le biais. Un tirage systématique de pas égal à une période de la liste peut aussi être très mauvais.",
  piege: "Pas de formule qui répare un biais de sélection après coup : ce qu'on a oublié de mesurer reste invisible. Modèle simplifié : 16 rues de 25 habitants qui partent de la salle ; sur place, l'enquêteur ne rencontre que les habitants des 8 numéros les plus proches de lui.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 30.5, pop = [], i, j, tot = 0, r0 = ST.rng(3);
    for (j = 0; j < ROWS; j++) for (i = 0; i < COLS; i++){ var s0 = r0() < 0.78 - 0.56 * i / (COLS - 1) ? 1 : 0; pop.push(s0); tot += s0; } var pv = tot / 400;
    var MET = ["alea", "conv", "syst", "grap"];
    var me = k.select("Méthode", [["alea", "Au hasard : tirage au sort"], ["conv", "De convenance : là où se tient l'enquêteur"], ["syst", "Systématique : 1 adresse sur 25"], ["grap", "Par grappes : 4 rues entières"]], "alea", function(){ stop(); st.file = 0; un(); });
    var n = k.slider("Nombre de personnes n (au hasard, convenance)", 10, 100, 5, 40, "", function(){ stop(); st.file = 0; st.e.alea = []; st.e.conv = []; un(); });
    k.button("Un sondage", function(){ stop(); un(); }, true); k.button("200 sondages", function(){ stop(); st.file = 200; }); k.button("Effacer", function(){ stop(); vide(); st.cur = []; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Vraie proportion", "Moyenne des sondages", "Biais estimé", "Écart-type des sondages"]), nt = D.note(k);
    var st = {e: {}, cur: [], ck: 9, file: 0, pos: 0, xe: 0, T: 0, wake: 7, drag: 0, on: {}, tous: 0, vr: 1, lit: 1, dn: 40}, U = {};
    function vide(){ MET.forEach(function(q){ st.e[q] = []; }); st.file = 0; }
    /* tirage d'un échantillon : liste de numéros d'habitants, dans l'ordre où ils sont interrogés */
    function tirage(m, nb, r, x0){ var L = [], a = [], q, z, t;
      if (m === "alea" || m === "conv"){ for (q = 0; q < 400; q++) if (m === "alea" || q % COLS >= x0 && q % COLS < x0 + POOL) a.push(q); for (q = 0; q < nb; q++){ z = q + Math.floor(r() * (a.length - q)); t = a[q]; a[q] = a[z]; a[z] = t; L.push(a[q]); } }
      else if (m === "syst"){ z = Math.floor(r() * COLS); for (q = z; q < 400; q += COLS) L.push(q); }
      else { for (q = 0; q < ROWS; q++) a.push(q); for (q = 0; q < 4; q++){ z = q + Math.floor(r() * (ROWS - q)); t = a[q]; a[q] = a[z]; a[z] = t; for (t = 0; t < COLS; t++) L.push(a[q] * COLS + t); } }
      return L; }
    function part(L){ var s = 0; L.forEach(function(q){ s += pop[q]; }); return s / L.length; }
    function un(){ st.cur = tirage(me.value, n.value, Math.random, st.pos); st.ck = 0; st.du = me.value; ajoute(me.value, part(st.cur)); }
    function ajoute(m, v){ st.e[m].push(v); if (st.e[m].length > 5000) st.e[m].shift(); }
    function stop(){ if (demo.on){ vide(); st.cur = []; st.pos = 0; } demo.stop(); st.vr = 1; st.tous = 0; st.lit = 1; st.ck = Math.max(st.ck, 9); }
    /* ---- démo : tirages préparés une fois, tout l'état se déduit du temps t ---- */
    function prep(m, nb, g, q){ var r = ST.rng(g), L = [], z; for (z = 0; z < q; z++) L.push(tirage(m, nb, r, 0)); return L; }
    U.c40 = prep("conv", 40, GR.conv, 201); U.a40 = prep("alea", 40, GR.alea, 201); U.c100 = prep("conv", 100, GR.conv + 1, 200); U.a100 = prep("alea", 100, GR.alea + 1, 200);
    Object.keys(U).forEach(function(q){ U["p" + q] = U[q].map(part); });
    var T0 = {c: 2.6, t: 7.4, a: 11, r: 16, r2: 20.4};
    function start(){ vide(); me.set("conv"); n.set(40); st.pos = 0; drive(0); }
    function drive(t){ var a = t >= T0.a && t < T0.r, m = t < T0.a ? "conv" : "alea"; st.lit = 1; st.dn = t < T0.r2 ? 40 : 100;
      if (t < T0.r){ st.cur = t < T0.c ? [] : t < T0.a ? U.c40[0] : U.a40[0]; st.ck = t - (a ? T0.a + 0.3 : T0.c + 0.3); st.du = m; st.e.conv = t > T0.c + 2.5 ? [U.pc40[0]] : []; st.e.alea = t > T0.a + 2.5 ? [U.pa40[0]] : []; }
      else { var d = t >= T0.r2, q = Math.floor(D.ease(D.u(t, (d ? T0.r2 : T0.r) + 0.4, (d ? T0.r2 : T0.r) + 3.6)) * 200), P = d ? "100" : "40"; if (d){ st.e.conv = U.pc100.slice(0, q); st.e.alea = U.pa100.slice(0, q); } else { st.e.conv = U.pc40.slice(0, 1 + q); st.e.alea = U.pa40.slice(0, 1 + q); }
        var z = Math.min(199, Math.floor((t - T0.r) * 4)); m = z % 2 ? "alea" : "conv"; st.cur = U[(z % 2 ? "a" : "c") + P][Math.min(199, z % 100)]; st.du = m; st.ck = 9; if (q >= 200 && t > T0.r2 + 3.6){ st.cur = U.c100[199]; st.du = "conv"; } m = "conv"; if (t >= 27.2) st.e.alea = U.pa40; }
      st.na = t >= 27.2 ? 40 : st.dn; st.nc = st.dn;
      st.tous = Math.min(D.u(t, T0.t, T0.t + 0.5), 1 - D.u(t, T0.a - 0.4, T0.a)); st.vr = D.u(t, T0.t + 1.6, T0.t + 2.1); me.set(m); n.set(st.dn); st.pos = 0; }
    function titre(t){ var p = function(v, d){ return D.pc(v, d); }, m = function(L){ return ST.mean(L); }; return D.titre(t, [[0, "Quelle part fait du sport ?", ["400 habitants ; on ne peut en interroger que 40", "400 habitants, 40 interrogés"]],
        [T0.c - 0.2, [["Devant la salle de sport", D.OTX]], ["40 personnes prises au hasard, mais près de l'entrée", "40 personnes, près de l'entrée"]],
        [T0.c + 2.5, [[Math.round(U.pc40[0] * 40) + " sportifs sur 40 : " + p(U.pc40[0], 0 + (U.pc40[0] * 100 % 1 ? 1 : 0)), D.OTX]], ["et dans tout le quartier ?"]],
        [T0.t, [["Tout le quartier : " + p(pv, 1), D.GREEN]], [tot + " sportifs sur 400 habitants : la vraie proportion", tot + " sportifs sur 400 habitants"]],
        [T0.a, [["40 habitants tirés au sort", D.BLUE]], ["dans tout le quartier : chacun a la même chance", "chacun a la même chance"]],
        [T0.a + 2.5, [[Math.round(U.pa40[0] * 40) + " sportifs sur 40 : " + p(U.pa40[0], U.pa40[0] * 100 % 1 ? 1 : 0), D.BLUE]], ["plus près de " + p(pv, 1) + " : coup de chance ?", "coup de chance ?"]],
        [T0.r, "200 sondages de chaque sorte", ["chaque sondage tombe sur l'échelle", "chacun tombe sur l'échelle"]],
        [T0.r2, "Et avec 100 personnes ?", ["on refait 200 fois, avec n = 100", "200 fois, avec n = 100"]],
        [T0.r2 + 3.7, [["Plus serré, toujours à côté", D.RED]], ["devant la salle : " + p(m(U.pc100), 1) + " en moyenne, au lieu de " + p(pv, 1), "devant la salle : " + p(m(U.pc100), 1) + " en moyenne"]],
        [27.2, "40 au hasard valent mieux", ["que 100 devant la salle : le biais ne diminue pas avec n", "que 100 devant la salle"]]]); }
    /* ---- gestes : enquêteur, lignes de méthode ---- */
    c.pointer(function(type, z){ if (type !== "move") st.wake = 7; var p = V.pt(z), e = G.xe != null && Math.abs(p.x - G.xe) < 20 && p.y > G.ye - 24 && p.y < G.ye + 34 || p.y > G.ye - 14 && p.y < G.ye + 34 && p.x > G.x0, l = -1; (G.li || []).forEach(function(q, h){ if (p.y >= q[0] && p.y < q[1] && p.x > 10) l = h; });
      if (type === "move"){ c.cv.style.cursor = e ? "ew-resize" : l >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (e){ stop(); me.set("conv"); st.drag = 1; st.old = -1; } else if (l >= 0){ stop(); me.set(MET[l]); un(); } }
      if (st.drag && type !== "up"){ var v = D.clamp(Math.round((p.x - G.x0) / G.cw - POOL / 2), 0, COLS - POOL); if (v !== st.old){ st.old = v; st.pos = v; st.e.conv = []; st.cur = []; for (var q = 0; q < 200; q++) ajoute("conv", part(tirage("conv", n.value, Math.random, v))); st.cur = tirage("conv", n.value, Math.random, v); st.du = "conv"; st.ck = 9; } }
      if (type === "up") st.drag = 0; k.redraw(); });
    /* ---- dessin ---- */
    function taille(u){ return u === "syst" ? 16 : u === "grap" ? 100 : demo.on ? u === "alea" ? st.na || 40 : st.nc || 40 : n.value; }
    /* une barre par valeur possible (ou par groupe de valeurs), centrée sur sa valeur : pas de dents dues au découpage */
    function classes(p){ var d, b = p; for (d = 1; d <= p; d++) if (p % d === 0 && p / d <= 50){ b = p / d; break; } return b < 25 && p > 25 ? p : b; }
    var COL = {alea: D.BLUE, conv: D.ORANGE, syst: D.VI, grap: "#0e7f96"}, CTX = {alea: D.BLUE, conv: D.OTX, syst: D.VI, grap: "#0b6478"};
    function salle(ctx, x, y, w, h){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 8; ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 3; } D.rr(ctx, x, y, w, h, 4); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "#31466a"], [1, "#25364f"]] : [[0, "#dfe7f1"], [1, "#b9c7d9"]]); ctx.fill(); ctx.restore();
        ctx.fillStyle = dk ? "#3f5a88" : "#4a628a"; D.rr(ctx, x - 2, y - 4, w + 4, 11, 3); ctx.fill();
        /* vitrages, enseigne à haltère, porte à droite (vers les rues) */
        var q, wy, vh = 17; for (q = 0; q < 6; q++){ wy = y + 58 + q * (vh + 9); if (wy + vh > y + h - 56) break; ctx.fillStyle = dk ? "#f0d58a" : "#8fb4dc"; D.rr(ctx, x + 6, wy, w - 12, vh, 2); ctx.fill(); ctx.fillStyle = dk ? "rgba(20,30,48,.35)" : "rgba(255,255,255,.5)"; ctx.fillRect(x + w / 2 - 0.7, wy, 1.4, vh); }
        var cx = x + w / 2, cy = y + 32, l = w * 0.27; ctx.fillStyle = dk ? "#0f1a2c" : "#ffffff"; ctx.beginPath(); ctx.arc(cx, cy, w * 0.42, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#5b7196" : "#4a628a"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.fillStyle = dk ? "#ffc36b" : "#c26a0c"; ctx.fillRect(cx - l, cy - 1.6, 2 * l, 3.2); [-1, 1].forEach(function(z){ D.rr(ctx, cx + z * l * 0.72 - 2, cy - 7, 4, 14, 1.4); ctx.fill(); D.rr(ctx, cx + z * l * 1.08 - 1.7, cy - 4.6, 3.4, 9.2, 1.2); ctx.fill(); });
        ctx.fillStyle = dk ? "#1a2740" : "#3b4f70"; D.rr(ctx, x + w - 19, y + h - 42, 15, 42, 2); ctx.fill(); ctx.fillStyle = dk ? "#f0d58a" : "#dbe8f6"; ctx.fillRect(x + w - 16.5, y + h - 38, 10, 22); }); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, dk = D.dk(ctx), on = demo.on, t = demo.t, m = on ? st.du : me.value, h, enc = !on && st.file === 0 && st.cur.length && st.ck < 0.8, E = enc ? st.e[me.value].slice(0, -1) : st.e[me.value], mm = E.length ? ST.mean(E) : 0, sd = E.length > 1 ? ST.sd(E) : 0, q, z;
      var enq = Math.min(st.cur.length, on ? Math.floor(D.u(st.ck, 0, 2.2) * st.cur.length) : Math.floor(D.u(st.ck, 0, 0.8) * st.cur.length)), fini = st.cur.length > 0 && enq >= st.cur.length;
      if (on){ h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else if (enc) D.head(ctx, W, [["On interroge " + st.cur.length + " personnes", CTX[me.value]]], ["vraie proportion : " + D.pc(pv, 1)]);
      else if (!E.length) D.head(ctx, W, "Vraie proportion : " + D.pc(pv, 1), ["choisis une méthode, puis lance un sondage", "lance un sondage"]);
      else if (E.length === 1) D.head(ctx, W, [[Math.round(E[0] * st.cur.length) + " sportifs sur " + st.cur.length + " : " + D.pc(E[0], E[0] * 1000 % 10 > 0.01 && E[0] * 1000 % 10 < 9.99 ? 1 : 0), CTX[me.value]]], ["vraie proportion : " + D.pc(pv, 1) + " ; refais le sondage 200 fois", "vraie proportion : " + D.pc(pv, 1)]);
      else D.head(ctx, W, [["En moyenne " + D.pc(mm, 1), CTX[me.value]]], [E.length + " sondages de " + taille(me.value) + " personnes ; écart-type ≈ " + D.fx(sd * 100, 1) + " points", E.length + " sondages, n = " + taille(me.value) + " ; écart-type ≈ " + D.fx(sd * 100, 1)]);
      /* ---- le quartier ---- */
      var y0 = 90, hA = 310, bw = mob ? 34 : 50, gx = 20 + bw + (mob ? 7 : 12), cw = (W - 18 - gx) / COLS, ty = y0 + 36, rh = 14.1, r = Math.min(cw / 3.6, 3.95), sel = {}; G.x0 = gx; G.cw = cw; D.card(ctx, 10, y0, W - 20, hA);
      for (q = 0; q < enq; q++) sel[st.cur[q]] = 1;
      D.T(ctx, "400 habitants", 22, y0 + 18, {s: 13.5, w: 800, a: "left"}); var lx = W - 22; [["autres", "#8c9bb0", D.MUT], ["sportifs", D.GREEN, D.GREEN]].forEach(function(z){ var w = D.T(ctx, z[0], lx, y0 + 18, {s: 13, w: 800, c: z[2], a: "right"}); D.pion(ctx, lx - w - 11, y0 + 15, 4, z[1]); lx -= w + 30; });
      /* rues, et zone que l'enquêteur peut atteindre */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(150,175,215,.07)" : "rgba(95,120,155,.09)"; for (q = 0; q < ROWS; q++) if (q % 2 === 0) ctx.fillRect(gx - 4, ty + q * rh - 1, W - 14 - gx, rh); });
      var ye = ty + ROWS * rh + 15, za = m === "conv" ? on ? D.u(t, T0.c - 0.2, T0.c + 0.2) * (t < T0.t || t > T0.r ? 1 : 0) : 1 : 0, xe = gx + (st.xe + POOL / 2) * cw; G.ye = ye;
      if (za > 0) D.zone(ctx, gx + st.xe * cw, ty - 3, POOL * cw, ROWS * rh + 5, D.ORANGE, (dk ? 0.2 : 0.2) * za, 5);
      salle(ctx, 20, ty + 2, bw, ROWS * rh - 2);
      var base = st.cur.length && st.tous < 1 && (enq > 0) ? 1 : 0; for (q = 0; q < 400; q++){ var x = gx + (q % COLS + 0.5) * cw, y = ty + (Math.floor(q / COLS)) * rh + 4.2, s = sel[q], al = base ? s ? 1 : D.lerp(0.3, 1, st.tous) : 1; if (on && t < 1.6) al *= D.u(t, 0.02 + (q % COLS) * 0.045, 0.3 + (q % COLS) * 0.045); if (al <= 0) continue;
        if (s && st.tous < 0.5){ D.raw(ctx, function(){ ctx.fillStyle = D.nt(ctx, COL[st.du]); ctx.globalAlpha = 1; D.rr(ctx, x - r * 1.75 - 0.6, y - r * 1.2 - 0.6, r * 3.5 + 1.2, r * 3.75 + 1.2, 2.6); ctx.fill(); }); } D.pion(ctx, x, y + r * 0.12, s ? r * 0.98 : r * 0.94, pop[q] ? D.GREEN : "#8c9bb0", al); }
      /* l'enquêteur */
      if (za > 0 || !on || t < T0.c){ var xx = on && t < T0.c - 0.2 ? D.lerp(gx + COLS * cw - 14, xe, D.ease(D.u(t, 0, 1.9))) : xe, act = on || me.value === "conv"; G.xe = xx; D.pion(ctx, xx, ye - 2, 6.2, D.INK, act ? 1 : 0.45); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = act ? 1 : 0.45; ctx.translate(xx + 9, ye + 8); ctx.rotate(0.12); D.rr(ctx, -5, -6, 10, 13, 1.5); ctx.fillStyle = dk ? "#f0d58a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#8b6b1c" : "#5f6b7a"; ctx.lineWidth = 1.1; ctx.stroke(); [-2.5, 0.5, 3.5].forEach(function(v){ D.line(ctx, [[-2.8, v], [2.8, v]], "#5f6b7a", 1); }); ctx.restore(); }); if (!on && !st.drag) D.appel(ctx, xx, ye + 3, 15, D.ORANGE, st.T); } else G.xe = null;
      /* résultat du sondage en cours */
      var yr = ye + 6, tx = "", tc = CTX[st.du || "conv"]; if (st.tous > 0.5) tx = [tot + " sportifs sur 400", tot + " sur 400"]; else if (st.cur.length && enq > 0){ var sp = 0; for (q = 0; q < enq; q++) sp += pop[st.cur[q]]; tx = [sp + " sportifs sur " + enq + " interrogés", sp + " sportifs sur " + enq, sp + " sur " + enq]; }
      if (tx){ var gche = G.xe != null && G.xe > W * 0.56, l0 = gche ? 22 : W - 22, wd = G.xe == null ? W - 60 : gche ? G.xe - 44 : W - 44 - G.xe - 6; if (on && t > T0.r && t < T0.r2 + 3.7) tx = ["un sondage après l'autre", "sondage après sondage"]; D.fit(ctx, tx, l0, yr, wd, {s: 15, w: 800, c: st.tous > 0.5 ? D.GREEN : tc, a: gche ? "left" : "right"}); }
      /* ---- les sondages : quatre lignes, une même échelle ---- */
      var yb = y0 + hA + 8, hB = 610 - yb, RG = on ? MET.slice(0, 2) : MET, gl = mob ? on ? 112 : 92 : 134, X = function(v){ return gl + v * (W - 40 - gl); }, yh = yb + 34, lh = (hB - 34 - 26) / RG.length, NOM = {alea: ["au hasard"], conv: st.pos === 0 ? ["devant la salle", "à la salle"] : ["n° " + (st.pos + 1) + " à " + (st.pos + POOL)], syst: ["1 sur 25"], grap: ["4 rues entières", "4 rues"]}; D.card(ctx, 10, yb, W - 20, hB); G.li = [];
      if (!on) D.zone(ctx, 14, yh + MET.indexOf(me.value) * lh + 1, W - 28, lh - 2, COL[me.value], dk ? 0.16 : 0.09, 6);
      for (q = 0; q <= 10; q += mob ? 5 : 2){ D.raw(ctx, function(){ D.line(ctx, [[X(q / 10), yh], [X(q / 10), 610 - 26]], dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.09)", 1); }); D.T(ctx, q * 10 + (q === 10 || mob ? " %" : ""), X(q / 10), 610 - 13, {s: 12.5, w: 600, c: D.MUT}); }
      RG.forEach(function(u, z){ var y1 = yh + (z + 1) * lh - 3, L = enc && u === me.value ? E : st.e[u], cn = [], mx = 1, NB = classes(taille(u)), w = (X(1) - X(0)) / Math.max(25, NB); G.li.push([y1 - lh + 3, y1 + 3]); D.trait(ctx, gl - 4, y1, W - 32, y1); var vu = !on || u === "alea" && t > T0.a - 0.2 || u === "conv" && t > T0.c - 0.2; ctx.save(); if (!vu) ctx.globalAlpha = 0.3;
        D.fit(ctx, NOM[u], 20, on ? y1 - lh + 13 : L.length > 1 ? y1 - lh / 2 - 6 : y1 - lh / 2 + 2, gl - 30, {s: 13.5, w: 800, c: CTX[u], a: "left"}); if (on && vu) D.T(ctx, "n = " + taille(u), 20, y1 - lh + 30, {s: 13, w: 800, c: D.INK, a: "left"}); ctx.restore();
        if (on && L.length > 1){ D.T(ctx, (mob ? "moy. " : "moyenne ") + D.fx(ST.mean(L) * 100, mob ? 0 : 1) + " %", 20, y1 - lh + 46, {s: 12.8, w: 700, c: D.INK, a: "left"}); D.T(ctx, "écart-type " + D.fx(ST.sd(L) * 100, 1), 20, y1 - lh + 61, {s: 12.8, w: 700, c: D.INK, a: "left"}); }
        else if (L.length > 1) D.fit(ctx, [D.fx(ST.mean(L) * 100, 1) + " % ± " + D.fx(ST.sd(L) * 100, 1), D.fx(ST.mean(L) * 100, 0) + " % ± " + D.fx(ST.sd(L) * 100, 0)], 20, y1 - lh / 2 + 10, gl - 28, {s: 12.5, w: 700, c: D.INK, a: "left"});
        if (!L.length){ if (!on && !enc) D.fit(ctx, ["clique pour essayer", "clique ici"], X(0.76), y1 - lh / 2 + 1, X(1) - X(0.53), {s: 12.5, w: 700, c: D.MUT}); return; }
        if (L.length === 1 || !on && L.length < 6){ var vus = {}; L.forEach(function(v, a){ var nv = vus[v] = (vus[v] || 0) + 1, f = a === L.length - 1 ? D.ease(D.u(on ? (u === "conv" ? t - T0.c - 2.5 : t - T0.a - 2.5) : st.ck - 0.8, 0, 0.4)) : 1; if (f > 0) D.losange(ctx, X(v), D.lerp(y1 - lh - 6, y1 - 8 - (nv - 1) * 5, f), 6.5, 6.5, COL[u]); }); return; }
        var np = taille(u), g = np / NB; for (var b = 0; b <= NB; b++) cn.push(0); L.forEach(function(v){ var b = Math.floor(Math.round(v * np) / g + 1e-9); mx = Math.max(mx, ++cn[b]); }); var hu = Math.min(3, (lh - 8) / mx); D.raw(ctx, function(){ ctx.fillStyle = D.shade(D.nt(ctx, COL[u]), dk ? -0.1 : 0.12); cn.forEach(function(v, b){ if (v) ctx.fillRect(X((b * g + (g - 1) / 2) / np) - w / 2 + 0.5, y1 - v * hu, w - 1, v * hu); }); }); });
      if (st.vr > 0){ ctx.save(); ctx.globalAlpha = st.vr; D.line(ctx, [[X(pv), yh - 3], [X(pv), 610 - 26]], D.GREEN, 2.6); D.fit(ctx, ["vraie proportion : " + D.pc(pv, 1)], D.clamp(X(pv), 110, W - 110), yb + 18, W - 60, {s: 14, w: 800, c: D.GREEN}); ctx.restore(); } else D.T(ctx, "part de sportifs trouvée", X(0.5) - 20, yb + 18, {s: 13.5, w: 800});
      V.end();
      ro.set(0, !on || t >= T0.t ? D.pc(pv, 1) : "—"); ro.set(1, E.length ? D.pc(mm, 1) : "—"); ro.set(2, E.length > 1 && !enc ? (mm - pv < 0 ? "−" : "+") + D.fx(Math.abs(mm - pv) * 100, 1) + " pt" : "—"); ro.set(3, E.length > 1 ? D.fx(sd * 100, 1) + " pt" : "—");
      if (on) nt("Données fictives. Dans la démo, les tirages sont toujours les mêmes, choisis pour être représentatifs : le premier sondage de chaque méthode tombe tout près de sa moyenne. Au hasard, un sondage de 40 personnes s'en écarte de 5 à 6 points en moyenne. Après la démo, tes sondages sont vraiment tirés au hasard, et deux autres méthodes s'ajoutent.");
      else if (enc || !E.length) nt("Une ligne du bas = une méthode : clique dessus pour faire un sondage. « ± » : l'écart-type des sondages, en points de pourcentage. Données fictives.");
      else { var bi = mm - pv, gros = E.length >= 100 && Math.abs(bi) > 0.04; nt((E.length < 2 ? "Un seul sondage ne dit pas si la méthode est biaisée : refais-le 200 fois." : E.length < 100 ? "Avec " + E.length + " sondages, la moyenne bouge encore : lance-en 200 pour juger la méthode." : m === "conv" ? (gros ? "Les sondages sont centrés à " + D.pc(mm, 1) + " au lieu de " + D.pc(pv, 1) + " : biais d'environ " + D.fx(bi * 100, 1).replace("−", "− ") + " points. Augmenter n les resserre, sans les recentrer." : "Placé ici, l'enquêteur tombe à peu près juste, par chance : sans connaître la vraie valeur, tu ne pourrais pas le savoir.") : m === "syst" ? "Pas de 25 = longueur d'une rue : on interroge toujours le même numéro, donc 16 personnes toutes proches ou toutes éloignées de la salle. Pas de biais en moyenne, mais une dispersion énorme." : m === "grap" ? "Sans biais. Chaque rue entière couvre toutes les distances à la salle, mais les rues diffèrent entre elles : la dispersion dépend de ces différences." : "Tirage au sort : pas de biais, les sondages se dispersent autour de la vraie proportion, d'autant moins que n est grand. Tirage sans remise dans 400 habitants : un peu moins dispersé que la formule du cours.") + " Données fictives.", gros ? "bad" : "ok"); }
    }
    start(); k.draw(function(){ st.wake = 7; render(); });
    k.loop(function(){ var dt = tick(), g; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); st.xe = 0; }
      else { st.ck += dt; if (st.file > 0){ st.wake = Math.max(st.wake, 1); g = Math.min(st.file, Math.max(1, Math.round(dt * 130))); st.file -= g; while (g--) ajoute(me.value, part(tirage(me.value, n.value, Math.random, st.pos))); if (st.T - (st.tz || 0) > 0.22 || !st.file){ st.tz = st.T; st.cur = tirage(me.value, n.value, Math.random, st.pos); st.du = me.value; st.ck = 9; } } st.xe += (st.pos - st.xe) * Math.min(1, dt * 14); }
      if (demo.on || (st.wake -= dt) > 0) render(); }).play();
  }
});
