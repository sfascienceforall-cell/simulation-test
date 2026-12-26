/* ---------- 3. Pression de vapeur : Clausius–Clapeyron (refonte lot CB, 26/12/2026 : récipient fermé, manomètre, courbe puis droite) ---------- */
/* [clé, nom, ΔHvap (kJ/mol) et T d'ébullition (K) sous 101,325 kPa, couleur du liquide, nom avec article, T minimale du curseur (benzène : solide sous 5,5 °C)] */
var LIQ = [["h2o", "eau", 40.65, 373.15, "#7db8ea", "l'eau", 0], ["etoh", "éthanol", 38.6, 351.45, "#a9cfe0", "l'éthanol", 0], ["meoh", "méthanol", 35.2, 337.7, "#9fd3cf", "le méthanol", 0], ["ace", "propanone", 29.1, 329.2, "#c3cfe8", "la propanone", 0], ["eth", "éther diéthylique", 26.5, 307.7, "#d5d3ea", "l'éther diéthylique", 0], ["benz", "benzène", 30.8, 353.2, "#e6d9b0", "le benzène", 6]];
SFA.sim({
  id:"uc-c04-clausius-clapeyron", ch:"c04", tag:"Liquides",
  titre:"Pression de vapeur, ébullition et équation de Clausius–Clapeyron",
  resume:"Chauffe un récipient fermé : de plus en plus de molécules passent dans la vapeur, le manomètre monte, la courbe P(T) se trace. Passe en ln P et 1/T : la courbe devient une droite de pente −ΔH<sub>vap</sub>/R.",
  but:"À gauche, un récipient fermé, vidé de son air : liquide et vapeur sont en équilibre et le manomètre donne la pression de vapeur. À droite, le même liquide dans un bécher ouvert : il bout quand sa pression de vapeur atteint la pression extérieure. Glisse sur le graphe pour changer T, ou attrape la ligne rouge pour changer P<sub>ext</sub> (altitude, autocuiseur). Puis choisis ln P (1/T).",
  aRetenir:"À l'équilibre liquide ⇌ vapeur, autant de molécules s'évaporent que de molécules se condensent ; pour un liquide donné, la pression de vapeur ne dépend que de la température et croît exponentiellement avec elle. ln(P₂/P₁) = −(ΔH<sub>vap</sub>/R)(1/T₂ − 1/T₁) : ln P en fonction de 1/T est une droite de pente −ΔH<sub>vap</sub>/R. Un liquide bout dès que P<sub>vap</sub> atteint ou dépasse P<sub>ext</sub> : à température plus basse en altitude, plus haut dans un autocuiseur ou un autoclave.",
  piege:"T en kelvins dans la formule. Dans le récipient fermé, le liquide ne bout pas : la pression au-dessus de lui suit sa pression de vapeur. Ce récipient est vidé de son air : sinon, le manomètre indiquerait la pression totale, air compris. ΔH<sub>vap</sub> est supposée constante, prise à la température d'ébullition normale : loin de ce point, l'écart peut atteindre 10 à 20 % (l'eau à 25 °C : 3,8 kPa calculés, 3,17 kPa mesurés). Une bille représente un très grand nombre de molécules.",
  build:function(k, S){
    var c = k.canvas(610, {studio:true});
    adaptN(c, function(w){ return w < 420 ? 600 : 610; });
    function L(){ return LIQ.filter(function(x){ return x[0] === ls.value; })[0]; }
    function Pv(l, T){ return 101.325 * Math.exp(-l[2] * 1000 / R * (1 / T - 1 / l[3])); }
    function Tb(l, P){ return 1 / (1 / l[3] - R * Math.log(P / 101.325) / (l[2] * 1000)); }
    /* situation réelle de cette pression : altitude (atmosphère standard) ou autocuiseur */
    function lieu(P){ if (P >= 30 && P <= 95) return "en altitude (≈ " + S.fmt(Math.round((1 - Math.pow(P / 101.325, 1 / 5.25588)) / 2.25577e-5 / 100) * 100, 0).replace(/(\d)(\d{3})$/, "$1 $2") + " m)"; return P >= 150 && P <= 210 ? "dans un autocuiseur" : ""; }
    function tmax(l){ return Math.floor(Tb(l, 300) - 273.15); }   /* le manomètre va jusqu'à 300 kPa */
    var ls = k.select("Liquide", LIQ.map(function(l){ return [l[0], l[1] + " (ΔH = " + S.fmt(l[2], 2) + " kJ/mol, bout à " + S.fmt(Tb(l, 101.3) - 273.15, 1) + " °C)"]; }), "h2o", function(){ demo.stop(); var m = tmax(L()); tt.el.min = L()[6]; tt.el.max = m; tt.set(Math.min(tt.value, m)); });
    var md = k.seg("Graphe", [["pt", "P(T)"], ["ln", "ln P (1/T)"]], "pt", function(){ demo.stop(); });
    var tt = k.slider("Température T", 0, 133, 1, 20, "°C", function(){ demo.stop(); });
    var pp = k.slider("Pression extérieure P<sub>ext</sub>", 10, 300, 0.1, 101.3, "kPa", function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.dt = 0; st.tr = 20; st.m = 0; ls.set("h2o"); tt.el.min = 0; tt.el.max = tmax(L()); tt.set(20); pp.set(101.3); md.set("pt"); });
    var ro = k.readouts(["P<sub>vap</sub> à T", "T d'ébullition sous P<sub>ext</sub>", "Bécher ouvert", "Pente −ΔH<sub>vap</sub>/R"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, m:0, tr:20, mol:[], drag:null, nd:0, ev:0, co:0, bub:[]}, G = {}, tick = clock(), i;
    /* 60 billes dans le liquide (un réservoir immense) ; la vapeur a ses propres billes, en nombre proportionnel à P/T */
    var NC = 15, NR = 4, seed = 11; function rnd(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    st.vap = []; for (i = 0; i < NC * NR; i++) st.mol.push({sx:(i % NC + 0.5 + (rnd() - 0.5) * 0.35) / NC, sy:(Math.floor(i / NC) + 0.5 + (rnd() - 0.5) * 0.35) / NR, h:rnd() * 6.28, u:1, px:0});
    for (i = 0; i < 16; i++) st.bub.push({x:rnd(), y:rnd(), v:0.6 + rnd() * 0.7, s:rnd()});
    function target(l, T){ return Math.round(1 + 41 * (Pv(l, T) / T) / (300 / 407)); }
    c.pointer(function(type, p){
      var g = G.gr, inn = g && p.x > g.x0 - 10 && p.x < g.x1 + 10 && p.y > g.y1 - 10 && p.y < g.y0 + 16, near = inn && Math.abs(p.y - G.yp) < 10;
      if (type === "move"){ c.cv.style.cursor = near ? "ns-resize" : inn ? "ew-resize" : "default"; return; }
      if (type === "up"){ st.drag = null; return; }
      if (type === "down" && inn){ demo.stop(); st.drag = near && Math.abs(p.x - G.xt) > 14 ? "p" : "t"; }
      if (!st.drag) return;
      if (st.drag === "p"){ var f = D.clamp((g.y0 - p.y) / (g.y0 - g.y1), 0, 1), v = st.m > 0.5 ? Math.exp(-0.5 + f * 6.5) : f * 300; pp.set(D.clamp(Math.round(v), 10, 300)); }
      else { var q = D.clamp((p.x - g.x0) / (g.x1 - g.x0), 0, 1), tv = st.m > 0.5 ? 1000 / (2.4 + q * 1.3) - 273.15 : q * 140; tt.set(D.clamp(Math.round(tv), L()[6], tmax(L()))); }
      k.redraw();
    });
    function stepMol(dt, l, T){
      var B = G.ves; if (!B) return; var vap = st.vap, n = target(l, T), sp = 62 * Math.sqrt(T / 330), rate = 0.5 + 5 * Math.min(1, Pv(l, T) / 200), live = vap.filter(function(m){ return m.out === undefined; }).length;
      /* évaporation : pour rattraper l'équilibre, puis échanges à égalité ; la place laissée dans le liquide est aussitôt reprise */
      st.nd += dt * (live < n ? 16 : live > n ? 0 : rate);
      while (st.nd > 1){ st.nd -= 1; var m0 = st.mol[Math.floor(Math.random() * NC)]; m0.u = 0; vap.push({x:m0.px, y:B.ys - 3, vx:(Math.random() - 0.5) * sp, vy:-sp * (0.7 + 0.5 * Math.random())}); live++; st.ev += 1; }
      vap.forEach(function(m){ if (m.out !== undefined){ m.out += dt * 2.4; m.y += dt * 26; return; }
        var f = sp / (Math.hypot(m.vx, m.vy) || 1); m.vx *= 1 + (f - 1) * Math.min(1, dt * 2); m.vy *= 1 + (f - 1) * Math.min(1, dt * 2); m.x += m.vx * dt; m.y += m.vy * dt;
        if (m.x < B.x0 + 5){ m.x = B.x0 + 5; m.vx = Math.abs(m.vx); } if (m.x > B.x1 - 5){ m.x = B.x1 - 5; m.vx = -Math.abs(m.vx); } if (m.y < B.y0 + 6){ m.y = B.y0 + 6; m.vy = Math.abs(m.vy); }
        if (m.y > B.ys - 3){ if (m.vy > 0 && live >= n && live > 1){ m.out = 0; live--; st.co += 1; } else { m.y = B.ys - 3; m.vy = -Math.abs(m.vy); } } });
      st.vap = vap.filter(function(m){ return !(m.out > 1); });
      st.mol.forEach(function(m){ if (m.u < 1) m.u = Math.min(1, m.u + dt * 1.6); });
      var kf = Math.pow(0.25, dt); st.ev *= kf; st.co *= kf;
      st.bub.forEach(function(b){ b.y -= dt * b.v * 1.3; if (b.y < 0){ b.y = 1; b.x = Math.random(); } });
    }
    function glass(ctx, x, y, w, h, r){ var dk = D.dk(ctx); ctx.save(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h - r); ctx.arcTo(x, y + h, x + r, y + h, r); ctx.lineTo(x + w - r, y + h); ctx.arcTo(x + w, y + h, x + w, y + h - r, r); ctx.lineTo(x + w, y); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore(); D.line(ctx, [[x + 7, y + 10], [x + 7, y + h - 14]], dk ? "rgba(220,235,255,.2)" : "rgba(255,255,255,.85)", 3); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), l = L(), tc = tt.value, T = tc + 273.15, P = Pv(l, T), Pe = pp.value, tb = Tb(l, Pe) - 273.15, boil = tc >= tb - 0.05, e = D.ease(st.m), slope = l[2] * 1000 / R, tbs = S.fmt(tb, 1), i;
      c.clear(); D.bg(ctx, W, H, 24);
      var ask = demo.on ? ASK.filter(function(q){ return st.dt >= q[0] && st.dt < q[1]; })[0] : null, atb = Math.abs(tc - tb) < 0.75, pf = fx(P, P < 9.995 ? 2 : 1), li = l[0] === "h2o" ? lieu(Pe) : "", acu = /autocuiseur/.test(li) || (demo.on && st.dt >= 29.2), ln1 = md.value === "ln", y0;
      if (ask) y0 = headCard(ctx, W, [[ask[2], D.BLUE]], ask[3], null);
      else if (ln1) y0 = headCard(ctx, W, st.m < 1 ? [["ln P en fonction de 1/T", D.INK]] : [["une droite, de pente ", D.INK], ["−" + S.fmt(Math.round(slope), 0).replace(/(\d)(\d{3})$/, "$1 $2") + " K", D.BLUE]], ["pente = −ΔH_{vap}/R, donc ΔH_{vap} = " + S.fmt(l[2], 2) + " kJ/mol pour " + l[5], "pente = −ΔH_{vap}/R : ΔH_{vap} = " + S.fmt(l[2], 2) + " kJ/mol"], null);
      else if (boil) y0 = headCard(ctx, W, [[l[5] + " bout à ", D.INK], [tbs + " °C", D.RED]], !atb ? [(li ? li + " · " : "") + "à " + S.fmt(tc, 0) + " °C, P_{vap} = " + pf + " kPa dépasse P_{ext} = " + S.fmt(Pe, 1) + " kPa", "à " + S.fmt(tc, 0) + " °C, P_{vap} = " + pf + " kPa dépasse P_{ext} = " + S.fmt(Pe, 1) + " kPa", "à " + S.fmt(tc, 0) + " °C, P_{vap} = " + pf + " kPa dépasse P_{ext}"] : [(li ? li + " · " : "") + "P_{vap} = " + pf + " kPa atteint P_{ext} = " + S.fmt(Pe, 1) + " kPa", li ? li + " : P_{ext} = " + S.fmt(Pe, 1) + " kPa" : "P_{vap} = " + pf + " kPa, P_{ext} = " + S.fmt(Pe, 1) + " kPa"], null);
      else y0 = headCard(ctx, W, [["P = " + pf + " kPa", D.BLUE], ["  à " + S.fmt(tc, 0) + " °C", D.ORANGE]], [l[1] + " : pression de vapeur à l'équilibre, dans le récipient fermé", l[1] + " : pression de vapeur à l'équilibre"], null);
      /* ---- montage : plaque chauffante, récipient fermé avec manomètre, bécher ouvert ---- */
      var gh = mob ? 218 : 226, sh = H - y0 - gh - 20, cx0 = 10, cw = W - 20; D.card(ctx, cx0, y0, cw, sh, {fill:"rgba(255,255,255,.92)"});
      var py = y0 + sh - 46, hot = D.clamp((tc - 15) / 110, 0, 1), px0 = cx0 + 12, pw = cw - 24;
      D.shadow(ctx, cx0 + cw / 2, y0 + sh - 8, cw * 0.46, 8, 0.22); D.box(ctx, px0, py + 8, pw, 32, "#dfe4eb", 7);
      D.raw(ctx, function(){ D.rr(ctx, px0 + 6, py, pw - 12, 9, 3); ctx.fillStyle = D.rgb([D.lerp(0.32, 0.84, hot), D.lerp(0.36, 0.29, hot), D.lerp(0.42, 0.18, hot)]); ctx.fill(); });
      D.lcd(ctx, px0 + 10, py + 13, 74, 22, S.fmt(tc, 0) + " °C", 14); D.T(ctx, pick(ctx, boil ? (acu ? ["plaque chauffante · l'autocuiseur reste à " + tbs + " °C", "l'autocuiseur reste à " + tbs + " °C"] : ["plaque chauffante · le bécher ouvert reste à " + tbs + " °C", "le bécher ouvert reste à " + tbs + " °C", "bécher : " + tbs + " °C"]) : ["plaque chauffante : même température pour les deux", "même T pour les deux"], 12, 700, pw - 110), px0 + 94, py + 24.5, {s:12, w:700, a:"left", c:D.MUT});
      var vw = mob ? 138 : 190, vx = px0 + 12, vt = y0 + 40, vb = py - 1, vh = vb - vt, ys = vt + vh * 0.62; G.ves = {x0:vx + 2, x1:vx + vw - 2, y0:vt + 6, ys:ys, y1:vb};
      /* intérieur : vapeur légèrement teintée, liquide */
      ctx.save(); ctx.beginPath(); ctx.rect(vx, vt, vw, vh); ctx.clip(); D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(120,160,220,.08)" : "rgba(232,241,250," + (0.35 + 0.6 * Math.min(1, P / 300)).toFixed(3) + ")"; ctx.fillRect(vx, vt, vw, vh); ctx.fillStyle = D.lin(ctx, 0, ys, 0, vb, [[0, D.rgba(l[4], dk ? 0.5 : 0.62)], [1, D.rgba(l[4], dk ? 0.75 : 0.95)]]); ctx.fillRect(vx, ys, vw, vb - ys); ctx.fillStyle = D.rgba(D.shade(l[4], -0.3), 0.9); ctx.fillRect(vx, ys, vw, 1.6); }); ctx.restore();
      var br = mob ? 3.9 : 4.7, bc = "#1f6fd1"; st.mol.forEach(function(m){ var am = 1.2 + 1.6 * hot; var X = vx + 8 + m.sx * (vw - 16) + Math.sin(st.T * 7 + m.h) * am, Y = ys + 6 + m.sy * (vb - ys - 11) + Math.cos(st.T * 6 + m.h * 2) * am; m.px = X; if (m.u > 0.05) D.ball(ctx, X, Y, br * D.ease(m.u), bc); });
      st.vap.forEach(function(m){ ctx.save(); if (m.out !== undefined) ctx.globalAlpha = Math.max(0, 1 - m.out); D.ball(ctx, m.x, m.y, br, D.ORANGE); ctx.restore(); });
      glass(ctx, vx, vt, vw, vh, 10);
      /* couvercle métallique boulonné et manomètre */
      D.box(ctx, vx - 7, vt - 9, vw + 14, 12, "#aeb7c3", 3); [0.08, 0.92].forEach(function(f){ D.box(ctx, vx + vw * f - 5, vt - 14, 10, 6, "#8a95a3", 2); });
      var gr = mob ? 44 : 52, gxx = vx + vw + gr + (mob ? 8 : 4), gyy = y0 + 10 + gr; D.line(ctx, [[vx + vw + 4, vt - 3], [gxx - gr * 0.7, vt - 3]], "#8a95a3", 6);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; ctx.fillStyle = "#c3cad3"; ctx.beginPath(); ctx.arc(gxx, gyy, gr + 4, 0, 6.2832); ctx.fill(); ctx.restore(); cardFill(ctx); ctx.beginPath(); ctx.arc(gxx, gyy, gr, 0, 6.2832); ctx.fill();
      function ga(v){ return (135 + 270 * v / 300) * Math.PI / 180; }
      var an = ga(Math.min(300, P)); ctx.save(); ctx.lineWidth = 5; ctx.strokeStyle = "rgba(19,35,58,.10)"; ctx.beginPath(); ctx.arc(gxx, gyy, gr - 4.5, ga(0), ga(300)); ctx.stroke(); ctx.strokeStyle = D.BLUE; ctx.beginPath(); ctx.arc(gxx, gyy, gr - 4.5, ga(0), Math.max(ga(0) + 0.01, an)); ctx.stroke(); ctx.restore();
      for (i = 0; i <= 300; i += 50){ var a = ga(i), mj = i % 100 === 0; D.line(ctx, [[gxx + Math.cos(a) * (gr - (mj ? 11 : 9)), gyy + Math.sin(a) * (gr - (mj ? 11 : 9))], [gxx + Math.cos(a) * (gr - 2), gyy + Math.sin(a) * (gr - 2)]], mj ? D.INK : "#9aa6b5", mj ? 2 : 1.2); if (mj) D.T(ctx, String(i), gxx + Math.cos(a) * (gr - 21), gyy + Math.sin(a) * (gr - 19), {s:mob ? 11 : 12, w:800, c:D.INK}); }
      D.line(ctx, [[gxx - Math.cos(an) * 6, gyy - Math.sin(an) * 6], [gxx + Math.cos(an) * (gr - 31), gyy + Math.sin(an) * (gr - 31)]], D.RED, 3.4); D.ball(ctx, gxx, gyy, 4, "#2b3442");
      D.T(ctx, "kPa", gxx, gyy + gr - 9, {s:11, w:800, c:D.MUT}); if (!mob) D.T(ctx, "manomètre", gxx, gyy + gr + 16, {s:12, w:700, c:D.MUT});
      /* échanges à la surface */
      var ey = ys - (mob ? 0 : 0), l1 = 10 + Math.min(24, st.ev * 4), l2 = 10 + Math.min(24, st.co * 4), ex = vx + vw - 30;
      if (!mob || 1){ D.arrow(ctx, ex, ys - 5, ex, ys - 5 - l1 - 6, D.ORANGE, 3, 8); D.arrow(ctx, ex + 14, ys - 11 - l2, ex + 14, ys - 5, D.BLUE, 3, 8); }
      /* bécher ouvert */
      var bw = mob ? 74 : 104, bx = px0 + pw - bw - (mob ? 8 : 14), bt = py - (mob ? 76 : 88), bh = py - 1 - bt, bs = bt + bh * 0.32;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, bs, 0, py, [[0, D.rgba(l[4], dk ? 0.5 : 0.62)], [1, D.rgba(l[4], dk ? 0.75 : 0.95)]]); ctx.save(); D.rr(ctx, bx + 1, bs, bw - 2, py - 2 - bs, 8); ctx.fill(); ctx.restore(); });
      if (boil){ st.bub.forEach(function(b){ var yb = bs + b.y * (py - bs - 8), rb = 2 + 3.6 * (1 - b.y); D.raw(ctx, function(){ ctx.strokeStyle = "#ffffff"; ctx.fillStyle = dk ? "rgba(220,235,255,.45)" : "rgba(255,255,255,.6)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(bx + 9 + b.x * (bw - 18), yb, rb, 0, 6.2832); ctx.fill(); ctx.stroke(); }); });
        for (i = 0; i < 7; i++){ var ph = (st.T * 0.45 + i * 0.143) % 1, fx1 = bx + bw * (0.2 + 0.6 * ((i * 0.618) % 1)) + Math.sin(st.T * 1.3 + i * 2) * 5; D.glow(ctx, fx1, bs - 4 - ph * (bs - bt + 14), 8 + 9 * ph, "#9aa8ba", 0.34 * Math.sin(Math.PI * ph)); } }
      D.line(ctx, [[bx + 2, bs], [bx + bw - 2, bs]], D.shade(l[4], -0.3), 1.6); glass(ctx, bx, bt, bw, bh, 9);
      /* autocuiseur : couvercle à soupape */
      if (acu){ D.box(ctx, bx - 5, bt - 4, bw + 10, 8, "#aeb7c3", 3); D.box(ctx, bx + bw / 2 - 4, bt - 10, 8, 7, "#8a95a3", 2); }
      var bcx = bx + bw / 2, tg = boil ? "il bout à " + tbs + " °C" : "il ne bout pas", cl = function(w){ return Math.min(bcx, cx0 + cw - 8 - w / 2); }; D.tag(ctx, tg, cl(D.tagW(ctx, tg, {s:13})), bt - (mob ? 17 : 28), {s:13, c:boil ? D.RED : D.MUT});
      if (mob){ var ot = [[acu ? "autocuiseur, " : "ouvert, ", D.INK], [S.fmt(Pe, 1) + " kPa", D.RED]]; segT(ctx, ot, cl(segW(ctx, ot, 12)), bt - 37, 12, "center"); } else { if (acu) D.T(ctx, "dans l'autocuiseur", cx0 + cw - 9, bt - 65, {s:12, w:800, a:"right"}); else D.T(ctx, "bécher ouvert", bcx, bt - 65, {s:12, w:800}); D.T(ctx, S.fmt(Pe, 1) + " kPa", bcx, bt - 49, {s:12, w:800, c:D.RED}); }
      D.T(ctx, "fermé, sans air", vx - 4, y0 + 15, {s:12, w:800, a:"left"});
      /* ---- graphe : P(T), puis ln P (1/T), en fondu ---- */
      var gy = y0 + sh + 10; D.card(ctx, cx0, gy, cw, gh);
      var x0 = cx0 + 44, x1 = cx0 + cw - 20, yt = gy + 34, yb0 = gy + gh - 32; G.gr = {x0:x0, x1:x1, y0:yb0, y1:yt};
      function XA(t){ return x0 + t / 140 * (x1 - x0); } function YA(p){ return yb0 - p / 300 * (yb0 - yt); }
      function XB(t){ return x0 + (1000 / (t + 273.15) - 2.4) / 1.3 * (x1 - x0); } function YB(p){ return yb0 - (Math.log(p) + 0.5) / 6.5 * (yb0 - yt); }
      var aA = D.clamp(1 - e * 1.7, 0, 1), aB = D.clamp(e * 1.7 - 0.7, 0, 1);
      ctx.save(); ctx.globalAlpha = aA; if (aA > 0){ for (i = 0; i <= 300; i += 100){ D.line(ctx, [[x0, YA(i)], [x1, YA(i)]], "rgba(19,35,58," + (i ? 0.08 : 0.45) + ")", i ? 1 : 1.4); D.T(ctx, String(i), x0 - 7, YA(i), {s:11, w:700, a:"right", c:D.MUT}); } for (i = 0; i <= 140; i += 20) D.T(ctx, String(i), XA(i), yb0 + 13, {s:11, w:700, c:D.MUT}); D.T(ctx, "P_{vap} (kPa)", cx0 + 14, gy + 16, {s:12, w:800, a:"left"}); D.T(ctx, "T (°C)", x1, yb0 + 25, {s:11, w:800, a:"right"}); } ctx.restore();
      ctx.save(); ctx.globalAlpha = aB; if (aB > 0){ for (i = 0; i <= 6; i += 2){ D.line(ctx, [[x0, yb0 - (i + 0.5) / 6.5 * (yb0 - yt)], [x1, yb0 - (i + 0.5) / 6.5 * (yb0 - yt)]], "rgba(19,35,58,.08)", 1); D.T(ctx, String(i), x0 - 7, yb0 - (i + 0.5) / 6.5 * (yb0 - yt), {s:11, w:700, a:"right", c:D.MUT}); } D.line(ctx, [[x0, yb0], [x1, yb0]], "rgba(19,35,58,.45)", 1.4);
        [2.4, 2.7, 3.0, 3.3, 3.6].forEach(function(v){ D.T(ctx, fx(v, 1), x0 + (v - 2.4) / 1.3 * (x1 - x0), yb0 + 13, {s:11, w:700, c:D.MUT}); }); D.T(ctx, "ln P (P en kPa)", cx0 + 14, gy + 16, {s:12, w:800, a:"left"}); D.T(ctx, "1/T (10⁻³ K⁻¹)", x1, yb0 + 25, {s:11, w:800, a:"right"}); } ctx.restore();
      function plot(lnm, al){ if (al <= 0) return; var X = lnm ? XB : XA, Y = lnm ? YB : YA; ctx.save(); ctx.globalAlpha = al;
      ctx.save(); ctx.beginPath(); ctx.rect(x0 - 8, yt - 12, x1 - x0 + 16, yb0 - yt + 14); ctx.clip();
      /* courbe : tracée jusqu'à la température atteinte pendant la démo, entière ensuite */
      var tm = tmax(l), t1 = demo.on ? Math.min(tm, st.tr) : tm, t0 = demo.on ? 20 : l[6], pts = [], v2; for (v2 = t0; v2 < t1; v2 += 1.5) pts.push([X(v2), Y(Pv(l, v2 + 273.15))]); pts.push([X(t1), Y(Pv(l, t1 + 273.15))]);
      D.line(ctx, pts, D.BLUE, 3.2);
      var yp = Y(Pe); if (lnm === st.m > 0.5) G.yp = yp; D.line(ctx, [[x0, yp], [x1, yp]], D.RED, 1.8, [6, 5]);
      for (v2 = 20; v2 <= t1 + 0.01; v2 += 10){ ctx.save(); cardFill(ctx); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(X(v2), Y(Pv(l, v2 + 273.15)), 3.6, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
      ctx.restore();
      var bxp = X(tb), hl = dk ? null : "rgba(255,255,255,.95)"; if (tb <= t1 + 1 && tb >= 0){ D.line(ctx, [[bxp, yp], [bxp, yb0]], D.RED, 1.4, [3, 3]); D.ball(ctx, bxp, yp, 6, "#c8372d"); }
      var px = X(tc), pyy = Y(P); if (lnm === st.m > 0.5) G.xt = px; D.glow(ctx, px, pyy, 17, "#e08a1e", 0.45 * al); D.grip(ctx, px, pyy, D.ORANGE, 7);
      /* étiquettes P_ext et T_éb : la première paire de places libres, au plus près du point, sans toucher la courbe ni se recouvrir */
      var full = [], lE = "P_{ext} = " + S.fmt(Pe, 1) + " kPa", wE = D.tw(ctx, lE, 12, 800), tl = "T_{éb} = " + tbs + " °C", wT = D.tw(ctx, tl, 13, 800), vis = tb <= t1 + 1 && tb >= 0, bst = null; for (v2 = l[6]; v2 <= tm; v2 += 0.5) full.push([X(v2), Y(Pv(l, v2 + 273.15))]);
      function box(x, y, w, h){ return [x - 2, y - (h || 8), x + w + 2, y + (h || 8)]; } function meet(a, b){ return a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1]; }
      function bad(a){ return a[0] < x0 || a[2] > x1 + 8 || a[1] < yt - 10.5 || a[3] > yb0 + 1 ? 300 : full.some(function(p){ return p[0] > a[0] - 3 && p[0] < a[2] + 3 && p[1] > a[1] - 3 && p[1] < a[3] + 3; }) || (vis && meet(a, [bxp - 7, yp - 7, bxp + 7, yp + 7])) ? 60 : 0; }
      var CE = [[x0 + 8, yp - 11], [x1 - 4 - wE, yp - 11], [x0 + 8, yp + 13], [x1 - 4 - wE, yp + 13]], ts = tbs + " °C", wS = D.tw(ctx, ts, 13, 800), xs = Math.max(x0 + 4, bxp - 11 - wS), xl = Math.max(x0 + 4, bxp - 11 - wT), CT = [[bxp + 11, yp + 17], [xl, yp - 13], [xl, yp + 17], [bxp + 11, yp - 13], [xl, yp - 20], [xl, yp - 26], [bxp + 11, yp - 24], [xl, yp - 32], [bxp + 14, yp + 8], [bxp + 11, yp - 34], [xl, yp + 30], [bxp + 11, yp + 30], [xl - 12, yp + 17], [xl - 20, yp + 17], [xl - 12, yp - 13], [xl - 28, yp + 19], [xs, yp - 16, 1], [xs, yp - 20, 1], [xs, yp + 17, 1], [bxp + 11, yp + 17, 1], [xs - 12, yp + 17, 1], [xs, yp - 25, 1], [bxp + 36, yp + 17], [bxp + 48, yp + 17], [bxp + 60, yp + 17], [bxp + 60, yp + 17, 1], [bxp + 44, yp + 17, 1], [xs, yp + 26, 1], [xs - 20, yp + 19, 1]];   /* 1 : version courte, sans « T_éb = » */ if (lnm){ CE = [CE[1], CE[0], CE[3], CE[2]]; CT = [CT[2], CT[3], CT[1], CT[0]].concat(CT.slice(4), [[bxp + 8, yb0 - 13], [xl, yb0 - 13]]); }   /* en ln P, en dernier recours : au pied du trait pointillé, sur l'axe */
      CE.forEach(function(e, i1){ var a = box(e[0], e[1], wE, 6), s1 = i1 * 2.5 + bad(a); if (!vis){ if (!bst || s1 < bst[0]) bst = [s1, e, null]; return; } CT.forEach(function(t, i2){ var b = box(t[0], t[1], t[2] ? wS : wT), s2 = s1 + i2 + bad(b) + (meet(a, b) ? 60 : 0); if (!bst || s2 < bst[0]) bst = [s2, e, t]; }); });
      D.T(ctx, lE, bst[1][0], bst[1][1], {s:12, w:800, a:"left", c:D.RED, halo:hl}); if (bst[2]) D.T(ctx, bst[2][2] ? ts : tl, bst[2][0], bst[2][1], {s:13, w:800, a:"left", c:D.RED, halo:hl});
      ctx.restore(); }
      plot(false, aA); plot(true, aB);
      D.T(ctx, "↔ glisse : T   ↕ ligne rouge : P_{ext}", cx0 + cw - 14, gy + 16, {s:11, w:700, a:"right", c:D.MUT});
      /* ---- lectures ---- */
      ro.set(0, fx(P, P < 9.995 ? 2 : 1) + " kPa"); ro.set(1, S.fmt(tb, 1) + " °C"); ro.set(2, boil ? "il bout" : "il ne bout pas"); ro.set(3, "−" + S.fmt(Math.round(slope), 0).replace(/(\d)(\d{3})$/, "$1 $2") + " K");
      nt.set("À " + S.fmt(tc, 0) + " °C : P<sub>vap</sub> = 101,325·exp[−(" + S.fmt(l[2], 2) + "·10³/8,314)(1/" + fx(T, 2) + " − 1/" + fx(l[3], 2) + ")] = " + fx(P, 2) + " kPa. " + (boil ? "Elle atteint ou dépasse P<sub>ext</sub> : " + (acu ? "dans l'autocuiseur, l'eau" : "dans le bécher ouvert, le liquide") + " bout (dès " + S.fmt(tb, 1) + " °C)." : "Elle est inférieure à P<sub>ext</sub> : " + (acu ? "dans l'autocuiseur, l'eau" : "dans le bécher ouvert, le liquide") + " s'évapore seulement par sa surface.") + (Math.abs(T - l[3]) > 50 ? " Loin de la température d'ébullition normale, ΔH<sub>vap</sub> varie : résultat approché." : "") + (l[0] === "benz" ? " Le benzène est solide sous 5,5 °C : le curseur commence à 6 °C." : ""), "");
    }
    /* questions de la démo : [début, fin, question, phrase] */
    var ASK = [[0, 2.5, "quand l'eau bout-elle ?", ["on chauffe : de plus en plus de molécules passent dans la vapeur", "on chauffe : la vapeur se remplit de molécules"]], [14.0, 16.4, "et si on trace ln P ?", ["les mêmes mesures : ln P en fonction de 1/T"]], [21.6, 24.0, "et en altitude ?", ["la pression extérieure P_{ext} est plus basse"]], [29.2, 31.7, "et dans un autocuiseur ?", ["la pression extérieure P_{ext} est plus élevée"]]];
    k.draw(render);
    /* démo : [fin (s), T visée, Pext visée, graphe] */
    var SEQ = [[0.2, 20, 101.3, "pt"], [7.6, 100, 101.3, "pt"], [12.8, 100, 101.3, "pt"], [13.8, 120, 101.3, "pt"], [14.0, 120, 101.3, "pt"], [21.6, 120, 101.3, "ln"], [22.8, 84, 56.3, "pt"], [29.2, 84, 56.3, "pt"], [31.4, 121, 203.7, "pt"], [37.0, 121, 203.7, "pt"]];
    var lp = k.loop(function(){
      var dt = tick(), q; st.T += dt;
      if (demo.on){ st.dt += dt; if (st.dt >= SEQ[SEQ.length - 1][0]){ st.dt = 0; st.tr = 20; tt.set(20); pp.set(101.3); md.set("pt"); st.m = 0; }
        for (q = 0; st.dt >= SEQ[q][0]; q++); var s1 = SEQ[q], s0 = SEQ[q - 1] || [0, 20, 101.3, "pt"], u = (st.dt - s0[0]) / (s1[0] - s0[0]); tt.set(Math.round(D.lerp(s0[1], s1[1], u))); pp.set(Math.round(D.lerp(s0[2], s1[2], D.ease(u)) * 10) / 10); if (md.value !== s1[3]) md.set(s1[3]); st.tr = Math.max(st.tr, tt.value); }
      var g = md.value === "ln" ? 1 : 0; st.m = g ? Math.min(1, st.m + dt / 1.3) : Math.max(0, st.m - dt / 1.1);
      for (q = dt; q > 1e-6; q -= 0.05) stepMol(Math.min(q, 0.05), L(), tt.value + 273.15);
      render();
    });
    lp.play();
  }
});
