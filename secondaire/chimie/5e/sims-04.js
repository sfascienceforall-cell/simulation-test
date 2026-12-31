/* Chapitre 4 · Eau, polarité, liaison hydrogène et solubilité */
/* LABC : aides de dessin du style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
C5.water = function(c, x, y, phi, sc){   /* phi : direction O → milieu des H (côté δ+) */
  var S = window.SFA, k = sc || 1;
  var h1 = [x + 11 * k * Math.cos(phi + 0.9), y + 11 * k * Math.sin(phi + 0.9)], h2 = [x + 11 * k * Math.cos(phi - 0.9), y + 11 * k * Math.sin(phi - 0.9)];
  S.draw.line(c, x, y, h1[0], h1[1], "#8a95a3", 1.5); S.draw.line(c, x, y, h2[0], h2[1], "#8a95a3", 1.5);
  C5.atom(c, h1[0], h1[1], 3.8 * k, "#ffffff"); C5.atom(c, h2[0], h2[1], 3.8 * k, "#ffffff");
  C5.atom(c, x, y, 6 * k, "#f19a9a");
  return [h1, h2];
};
C5.rng = function(seed){ var s = seed; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };

SFA.sim({
  id: "c5-c04-dissolution", ch: "c04", tag: "Niveau moléculaire",
  titre: "Dissolution à l'échelle des molécules",
  resume: "NaCl, glucose, huile dans l'eau : qui se dissout, et qui entoure qui ?",
  but: "Choisis un soluté et fais avancer le curseur « temps ». Regarde comment les molécules d'eau s'orientent autour des ions (δ⁻ vers Na⁺, δ⁺ vers Cl⁻) ou accrochent le glucose. Puis essaie l'huile.",
  aRetenir: "L'eau est polaire (O : δ⁻, H : δ⁺). Elle entoure les ions (interaction ion–dipôle) et fait des liaisons hydrogène avec les molécules polaires comme le glucose : c'est la solvatation (hydratation). L'huile, apolaire, ne peut pas s'y accrocher : « qui se ressemble s'assemble ».",
  piege: "Dissoudre n'est pas faire disparaître : les ions Na⁺ et Cl⁻ existent toujours, séparés et entourés d'eau. Et l'huile ne flotte pas parce qu'elle serait « plus légère » : elle ne se mélange pas parce que les molécules d'eau préfèrent rester liées entre elles. (Schéma simplifié : pas à l'échelle, peu de molécules.)",
  build: function(k, S){
    var pal = S.draw.palette;
    var c = k.canvas(310);
    var sol = k.seg("Soluté", [["nacl", "Sel NaCl (ionique)"], ["glu", "Glucose (polaire)"], ["huile", "Huile (apolaire)"]], "nacl");
    var p = k.slider("Avancement de la dissolution", 0, 100, 1, 40, "%");
    var ro = k.readouts(["Particules dissoutes", "Interaction avec l'eau"]);
    var nt = k.note("", "");
    var r = C5.rng(7), N = 12, tx = [], ty = [], wx = [], wy = [], wp = [], i;
    for (i = 0; i < N; i++){ tx.push(0.36 + r() * 0.6); ty.push(0.1 + r() * 0.8); }
    for (i = 0; i < 26; i++){ wx.push(r()); wy.push(r()); wp.push(r() * 6.28); }
    var tm = 0, lp = k.loop(function(dt, t){ tm = t; k.redraw(); }); lp.play();
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, kind = sol.value, prog = p.value / 100; c.clear();
      ctx.fillStyle = "#e8f2fb"; ctx.fillRect(8, 24, W - 16, H - 34); ctx.strokeStyle = pal.grey; ctx.strokeRect(8, 24, W - 16, H - 34);
      S.draw.text(c, "eau (les « H₂O » flottent et tournent)", 14, 12, {size: 12, align: "left", color: pal.grey});
      var cx0 = 52, cy0 = H / 2 - 20, sp = 22, cols = 3, rows = 4, ranks = [], ions = [], j;
      var regX = function(f){ return 20 + f * (W - 40); }, regY = function(f){ return 40 + f * (H - 80); };
      var dissolved = 0, hb = 0;
      if (kind === "nacl"){
        for (j = 0; j < N; j++){ var qx = j % cols, qy = Math.floor(j / cols); ions.push({x: cx0 + qx * sp, y: cy0 + qy * sp, q: ((qx + qy) % 2 ? -1 : 1), rank: Math.hypot(qx - 1, qy - 1.5)}); }
        var order = ions.map(function(o, ix){ return ix; }).sort(function(a, b){ return ions[b].rank - ions[a].rank; });
        order.forEach(function(ix, pos){ ions[ix].pos = pos; });
        ions.forEach(function(o, ix){
          var t = Math.max(0, Math.min(1, prog * (N + 1) - o.pos)), tgx = regX(0.3 + tx[ix] * 0.7), tgy = regY(ty[ix]);
          var x = o.x + (tgx - o.x) * t, y = o.y + (tgy - o.y) * t + Math.sin(tm * 1.3 + ix) * 2 * t;
          o.t = t; o.dx = x; o.dy = y; if (t >= 1) dissolved++;
        });
        ions.forEach(function(o){
          if (o.t >= 1){   /* cortège d'eau : 4 molécules */
            for (var a = 0; a < 4; a++){
              var ang = a * Math.PI / 2 + 0.6 + Math.sin(tm + a) * 0.15, wx2 = o.dx + 24 * Math.cos(ang), wy2 = o.dy + 24 * Math.sin(ang);
              C5.water(c, wx2, wy2, o.q > 0 ? ang : ang + Math.PI, 0.9);
            }
          }
        });
        ions.forEach(function(o){ C5.atom(c, o.dx, o.dy, 9, o.q > 0 ? "#f6c6c6" : "#c6d6f6", o.q > 0 ? "+" : "−"); });
        S.draw.text(c, "+ Na⁺    − Cl⁻", W - 12, H - 20, {size: 12, align: "right", color: pal.grey});
        ro.set(0, dissolved + " ions sur " + N); ro.set(1, "ion–dipôle (hydratation)");
        nt.set(prog < 0.02 ? "Cristal intact. Avance le curseur : l'eau arrache les ions de la surface." : prog >= 1 ? "Tous les ions sont séparés et entourés d'eau : la solution conduit le courant." : "Les O (δ⁻) se tournent vers Na⁺, les H (δ⁺) vers Cl⁻.", "");
      } else if (kind === "glu"){
        var mols = [];
        for (j = 0; j < 6; j++){ var gx = cx0 + (j % 2) * 28, gy = cy0 + Math.floor(j / 2) * 26; mols.push({x: gx, y: gy, pos: 5 - j}); }
        mols.forEach(function(o, ix){ var t = Math.max(0, Math.min(1, prog * 7 - o.pos)), tgx = regX(0.3 + tx[ix] * 0.7), tgy = regY(ty[ix]); o.dx = o.x + (tgx - o.x) * t; o.dy = o.y + (tgy - o.y) * t + Math.sin(tm * 1.1 + ix) * 2 * t; o.t = t; if (t >= 1) dissolved++; });
        mols.forEach(function(o){
          if (o.t >= 1){ for (var a = 0; a < 3; a++){ var ang = a * 2.1 + 0.4, X = o.dx + 28 * Math.cos(ang), Y = o.dy + 28 * Math.sin(ang), hs = C5.water(c, X, Y, ang + Math.PI, 0.9);
            S.draw.line(c, o.dx + 12 * Math.cos(ang), o.dy + 12 * Math.sin(ang), hs[0][0], hs[0][1], pal.acc, 1.5, [2, 3]); hb++; } }
        });
        mols.forEach(function(o){ ctx.fillStyle = "#f6d9a8"; ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(o.dx, o.dy, 13, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); S.draw.text(c, "OH", o.dx, o.dy, {size: 12}); });
        S.draw.text(c, "··· liaison hydrogène", W - 12, H - 20, {size: 12, align: "right", color: pal.acc});
        ro.set(0, dissolved + " molécules sur 6"); ro.set(1, "liaisons hydrogène avec les groupes –OH (" + hb + " tracées)");
        nt.set("Le glucose est neutre mais porte des groupes –OH polaires : l'eau s'y accroche par liaisons hydrogène. Il se dissout sans former d'ions : la solution ne conduit pas le courant.", "");
      } else {
        for (j = 0; j < 8; j++){ var ox = cx0 + (j % 4) * 26 - 6 + Math.sin(tm + j) * 1.5, oy = cy0 + 20 + Math.floor(j / 4) * 20; ctx.fillStyle = "#f4e08c"; ctx.strokeStyle = pal.amber; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(ox, oy, 12, 6, -0.3, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); }
        S.draw.text(c, "gouttelette d'huile (reste groupée)", cx0 + 36, cy0 + 56, {size: 12, color: pal.amber});
        ro.set(0, "0 % : aucune"); ro.set(1, "aucune : pas de liaison possible avec l'eau");
        nt.set("Les molécules d'huile (apolaires) n'ont ni δ⁺ ni δ⁻ à offrir. Pour les insérer, l'eau devrait rompre ses propres liaisons hydrogène sans rien gagner : elle les garde. L'avancement du curseur ne change rien.", "warn");
      }
      /* eau libre (au-delà de l'hydratation) */
      for (i = 0; i < wx.length; i++){
        var wxp = 20 + wx[i] * (W - 40), wyp = 36 + wy[i] * (H - 76);
        if (kind !== "huile" && wxp < 110 && wyp > cy0 - 30 && wyp < cy0 + 100) continue;
        if (kind === "huile" && wxp < 140 && wyp > cy0 - 10 && wyp < cy0 + 70) continue;
        C5.water(c, wxp + Math.sin(tm + wp[i]) * 3, wyp + Math.cos(tm * 0.8 + wp[i]) * 3, wp[i] + tm * 0.4, 0.8);
      }
    });
  }
});

/* ---------- températures d'ébullition des hydrures : molécules, liaisons hydrogène et graphe (refonte lot J, 25/12/2026 : schéma 2D animé) ---------- */
SFA.sim({
  id: "c5-c04-ebullition", ch: "c04", tag: "Graphe",
  titre: "Les températures d'ébullition qui trahissent la liaison H",
  resume: "Hydrures des colonnes 14 à 17 : dans le liquide, les molécules de H₂O, HF et NH₃ s'accrochent par des liaisons hydrogène. Leur température d'ébullition est bien plus haute que prévu.",
  but: "Regarde les molécules dans le liquide : en pointillés bleus, les liaisons hydrogène qui se font et se défont. Compare H₂O et H₂S, puis lis sur le graphe l'écart entre la température d'ébullition réelle et la tendance de la famille. Tire une molécule à la souris pour sentir ce qui la retient ; clique sur un point du graphe pour changer de composé.",
  aRetenir: "Dans une famille, la température d'ébullition augmente avec la taille des molécules (interactions de van der Waals plus fortes). Pour H₂O, HF et NH₃, elle est BEAUCOUP plus haute que prévu : un H lié à un atome très électronégatif (O, N, F) s'accroche à un doublet non liant d'un O, N ou F d'une molécule voisine. Ces liaisons hydrogène sont à vaincre pour séparer les molécules, d'où l'ébullition tardive.",
  piege: "La liaison hydrogène est une interaction entre molécules, bien plus faible qu'une liaison covalente O–H : quand l'eau bout, on ne casse pas les molécules H₂O. CH₄ n'en forme pas : C n'est pas assez électronégatif. La tendance est une droite tracée sur trois points : c'est un repère, pas une loi. Masses molaires arrondies.",
  build: function(k, S){
    var D = LABC, c = k.canvas(610, {studio:true});
    D.adapt(c, function(w){ return w < 420 ? 590 : 620; });
    var FAM = {
      "14": {m:["CH₄", "SiH₄", "GeH₄", "SnH₄"], X:["C", "Si", "Ge", "Sn"], M:[16, 32, 77, 123], t:[-162, -112, -88, -52], col:"#0f7a5c", nH:4, ang:[45, 135, 225, 315], xc:["#3b4452", "#8a8f99", "#6f8796", "#9aa0a6"]},
      "15": {m:["NH₃", "PH₃", "AsH₃", "SbH₃"], X:["N", "P", "As", "Sb"], M:[17, 34, 78, 125], t:[-33, -88, -62, -17], col:"#6d4fc4", nH:3, ang:[90, 210, 330], xc:["#2f5fd0", "#e08a1e", "#8a6ab0", "#6f7d8c"]},
      "16": {m:["H₂O", "H₂S", "H₂Se", "H₂Te"], X:["O", "S", "Se", "Te"], M:[18, 34, 81, 130], t:[100, -60, -41, -2], col:"#1a5fa8", nH:2, ang:[38, 142], xc:["#d63a2f", "#d9b92b", "#c87a3a", "#9a7a5a"]},
      "17": {m:["HF", "HCl", "HBr", "HI"], X:["F", "Cl", "Br", "I"], M:[20, 36.5, 81, 128], t:[20, -85, -67, -35], col:"#c8372d", nH:1, ang:[0], xc:["#7cc95a", "#2fa84f", "#a33a2a", "#7b3fa8"]}
    };
    var fam = k.seg("Famille (colonne)", [["14", "14"], ["15", "15"], ["16", "16"], ["17", "17"]], "16", function(){ demo.stop(); reset(); });
    var per = k.slider("Période du composé", 2, 5, 1, 2, "", function(){ demo.stop(); reset(); });
    var ext = k.toggle("Montrer la tendance attendue sans liaison H", true, function(){ demo.stop(); }), all = k.toggle("Superposer les 4 familles", false, function(){ demo.stop(); });
    var demo = D.demo(k, function(){ st.dt = 0; fam.set("16"); per.set(2); reset(); });
    var ro = k.readouts(["Composé", "Masse molaire", "T d'ébullition réelle", "Tendance attendue", "Écart"]);
    var nt = k.note("", "");
    function fit(g){ var xs = [3, 4, 5], ys = [g.t[1], g.t[2], g.t[3]], mx = 4, my = (ys[0] + ys[1] + ys[2]) / 3, num = 0, den = 0, i; for (i = 0; i < 3; i++){ num += (xs[i] - mx) * (ys[i] - my); den += (xs[i] - mx) * (xs[i] - mx); } var a = num / den; return {a:a, b:my - a * mx}; }
    function hbOK(){ return +per.value === 2 && fam.value !== "14"; }
    /* molécules du liquide */
    var st = {T:0, dt:0, mol:[], drag:null, G:{}}, seed = 7;
    function rnd(){ seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    /* placement en désordre dès le départ, sur toute la largeur : tirage au hasard avec une distance minimale (pas de rangées) */
    function reset(){ st.mol = []; seed = 7 + 13 * (+per.value) + 5 * (+fam.value); var n = 18, asp = st.G.box ? st.G.box.w / st.G.box.h : 2.6, dmin = Math.sqrt(asp / n) * 0.82, i, tries;
      for (i = 0; i < n; i++){ var best = null, bd = -1;
        for (tries = 0; tries < 160; tries++){ var x = 0.06 + 0.88 * rnd(), y = 0.1 + 0.8 * rnd(), md = 9;
          st.mol.forEach(function(m){ md = Math.min(md, Math.hypot((m.x - x) * asp, m.y - y)); }); if (md > bd){ bd = md; best = [x, y]; } if (md > dmin) break; }
        st.mol.push({x:best[0], y:best[1], vx:0, vy:0, a:rnd() * 6.28, va:0}); }
      st.drag = null; }
    reset();
    function geo(m, R, i){   /* positions écran : centre, H */
      var g = FAM[fam.value], p = +per.value - 2, rc = R.rc, hs = [], q;
      for (q = 0; q < g.nH; q++){ var an = m.a + g.ang[q] * Math.PI / 180; hs.push([m.px + Math.cos(an) * (rc + R.rh * 0.55), m.py + Math.sin(an) * (rc + R.rh * 0.55)]); }
      return hs; }
    c.pointer(function(type, p){
      var G = st.G;
      if (G.gr && p.y > G.gr.y0 && p.y < G.gr.y1){ if (type === "move"){ c.cv.style.cursor = "pointer"; return; }
        if (type === "down"){ demo.stop(); var best = 2, bd = 1e9; for (var q = 2; q <= 5; q++){ var dd = Math.abs(G.gr.X(q) - p.x); if (dd < bd){ bd = dd; best = q; } } per.set(best); reset(); render(); } return; }
      var hit = -1, bd2 = 1e9; st.mol.forEach(function(m, i){ var dd = Math.hypot(m.px - p.x, m.py - p.y); if (dd < (G.R ? G.R.rc + 14 : 20) && dd < bd2){ bd2 = dd; hit = i; } });
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : hit >= 0 ? "grab" : "default"; return; }
      if (type === "down" && hit >= 0){ demo.stop(); st.drag = {i:hit, held:st.mol[hit].bonds ? st.mol[hit].bonds.slice() : []}; }
      else if (type === "drag" && st.drag && G.box){ var m = st.mol[st.drag.i]; m.x = D.clamp((p.x - G.box.x) / G.box.w, 0.02, 0.98); m.y = D.clamp((p.y - G.box.y) / G.box.h, 0.04, 0.96); m.vx = 0; m.vy = 0; }
      else if (type === "up") st.drag = null;
    });
    function step(dt){
      var G = st.G; if (!G.box) return; var n = st.mol.length, hb = hbOK(), i, j, R = G.R, W = G.box.w, H = G.box.h, dm = 2 * R.rc + (hb ? R.gap + 2 : R.rh * 1.3), tgt = [];
      var kick = hb ? 0.05 : 0.09;
      for (i = 0; i < n; i++){ var m = st.mol[i]; if (st.drag && st.drag.i === i) continue;
        m.vx += (Math.sin(st.T * 1.3 + i * 2.1) + (rnd() - 0.5) * 1.6) * kick * dt; m.vy += (Math.cos(st.T * 1.1 + i * 1.7) + (rnd() - 0.5) * 1.6) * kick * dt;
        m.va += (rnd() - 0.5) * (hb ? 2 : 4) * dt; }
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){ var A = st.mol[i], B = st.mol[j], dx = (B.x - A.x) * W, dy = (B.y - A.y) * H, d = Math.hypot(dx, dy) || 1;
        var f = 0; if (d < dm) f = -(dm - d) * 1.6; else if (d < dm * 1.4) f = (d - dm) * (hb ? 0.06 : 0.03);
        var fx = dx / d * f * dt / W, fy = dy / d * f * dt / H; if (!(st.drag && st.drag.i === i)){ A.vx += fx; A.vy += fy; } if (!(st.drag && st.drag.i === j)){ B.vx -= fx; B.vy -= fy; } }
      for (i = 0; i < n; i++){ var m2 = st.mol[i]; if (st.drag && st.drag.i === i) continue;
        /* chaque molécule reste près de sa place : un liquide sans trou */
        if (m2.hx === undefined){ m2.hx = m2.x; m2.hy = m2.y; } m2.vx += (m2.hx - m2.x) * 0.9 * dt; m2.vy += (m2.hy - m2.y) * 0.9 * dt;
        /* orientation : pour les liaisons H, un H se tourne vers le voisin le plus proche */
        if (hb){ var nb = i ? 0 : 1, nd = 1e9; for (j = 0; j < n; j++) if (j !== i && tgt[j] !== i){   /* deux voisines ne se visent pas l'une l'autre */ var d2 = Math.hypot((st.mol[j].x - m2.x) * W, (st.mol[j].y - m2.y) * H); if (d2 < nd){ nd = d2; nb = j; } } tgt[i] = nb;
          var g = FAM[fam.value], want = Math.atan2((st.mol[nb].y - m2.y) * H, (st.mol[nb].x - m2.x) * W) - g.ang[i % g.nH] * Math.PI / 180, df = Math.atan2(Math.sin(want - m2.a), Math.cos(want - m2.a)); m2.va += df * 5 * dt; }
        m2.vx *= Math.pow(0.35, dt); m2.vy *= Math.pow(0.35, dt); m2.va *= Math.pow(0.3, dt);
        m2.x += m2.vx * dt; m2.y += m2.vy * dt; m2.a += m2.va * dt;
        var mx = (R.rc + R.rh * 1.7) / W, my = (R.rc + R.rh * 1.7) / H;
        if (m2.x < mx){ m2.x = mx; m2.vx = Math.abs(m2.vx); } if (m2.x > 1 - mx){ m2.x = 1 - mx; m2.vx = -Math.abs(m2.vx); }
        if (m2.y < my){ m2.y = my; m2.vy = Math.abs(m2.vy); } if (m2.y > 1 - my){ m2.y = 1 - my; m2.vy = -Math.abs(m2.vy); } }
      var dh = 2 * R.rc + (hb ? R.gap - 3 : 2);
      for (var it = 0; it < 3; it++) for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){ var A2 = st.mol[i], B2 = st.mol[j], ddx = (B2.x - A2.x) * W, ddy = (B2.y - A2.y) * H, dd = Math.hypot(ddx, ddy) || 0.01;
        if (dd < dh){ var push = (dh - dd) / 2, ux2 = ddx / dd, uy2 = ddy / dd, fA = st.drag && st.drag.i === i ? 0 : 1, fB = st.drag && st.drag.i === j ? 0 : 1, tot = fA + fB || 1;
          A2.x -= ux2 * push * 2 * fA / tot / W; A2.y -= uy2 * push * 2 * fA / tot / H; B2.x += ux2 * push * 2 * fB / tot / W; B2.y += uy2 * push * 2 * fB / tot / H; } }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), fk = fam.value, g = FAM[fk], p = +per.value - 2, f = fit(g), pred = f.a * per.value + f.b, real = g.t[p], hb = hbOK(), i;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var hh = 72; D.card(ctx, 10, 10, W - 20, hh);
      var big = g.m[p] + " bout à " + S.fmt(real, 0) + " °C", bs = mob ? 23 : 27; D.T(ctx, big, 26, 10 + hh * 0.4, {s:bs, w:800, a:"left"});
      var chip = hb ? "liaisons hydrogène" : "van der Waals seulement"; if (26 + D.tw(ctx, big, bs, 800) + 26 + D.tagW(ctx, chip, {s:12}) < W - 24) D.tag(ctx, chip, W - 26, 10 + hh * 0.4, {s:12, a:"right", c:hb ? D.BLUE : D.MUT});
      var gap = real - pred, small = p === 0 ? (gap > 60 ? S.fmt(gap, 0) + " °C de plus que la tendance de sa famille" : "suit la tendance de sa famille (écart " + (gap >= 0 ? "+" : "") + S.fmt(gap, 0) + " °C)") : "M = " + S.fmt(g.M[p], 1) + " g/mol · plus la molécule est grosse, plus elle bout tard";
      var ss = mob ? 11.5 : 13; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5; if (D.tw(ctx, small, ss, 600) > W - 50) small = p === 0 && gap > 60 ? "+" + S.fmt(gap, 0) + " °C au-dessus de la tendance" : "M = " + S.fmt(g.M[p], 1) + " g/mol";
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* ---- le liquide, à l'échelle des molécules ---- */
      var my0 = 10 + hh + 10, mh = mob ? 224 : 240, cx0 = 10, cw = W - 20; D.card(ctx, cx0, my0, cw, mh);
      var box = {x:cx0 + 12, y:my0 + 30, w:cw - 24, h:mh - 56}; st.G.box = box;
      var cell = Math.sqrt(box.w * box.h / 18), sz = [1, 1.08, 1.15, 1.22][p], R = {rc:cell * (hb ? 0.25 : 0.3) * sz, rh:cell * (hb ? 0.112 : 0.125)}; R.gap = hb ? R.rh * 1.55 + 10 : 0;   /* liaisons H : place pour voir O–H···O */ st.G.R = R;
      ctx.save(); D.rr(ctx, box.x, box.y, box.w, box.h, 8); ctx.fillStyle = dk ? "rgba(120,160,220,.07)" : "rgba(230,240,250,.6)"; ctx.fill(); ctx.restore();
      st.mol.forEach(function(m){ m.px = box.x + m.x * box.w; m.py = box.y + m.y * box.h; m.hs = geo(m, R); m.bonds = []; });
      /* liaisons hydrogène : H d'une molécule près de l'atome central d'une autre */
      var rhb = R.rc + R.rh + 18, hbl = [];
      /* au plus UNE liaison par atome H (O–H···O), avec le voisin le plus proche et à peu près dans l'axe ; un accepteur en reçoit au plus autant qu'il a de doublets non liants */
      if (hb){ var prop = [], LPN = {"15":1, "16":2, "17":3}[fk], got = st.mol.map(function(){ return 0; }), used = {};
        st.mol.forEach(function(m, i2){ m.hs.forEach(function(hp, ih){ st.mol.forEach(function(o, j){ if (j === i2) return; var vx = o.px - hp[0], vy = o.py - hp[1], d = Math.hypot(vx, vy), held = st.drag && (st.drag.i === i2 || st.drag.i === j) && (m.bonds0 || []).indexOf(j) >= 0;
          var ux = hp[0] - m.px, uy = hp[1] - m.py, cs = (vx * ux + vy * uy) / ((Math.hypot(ux, uy) || 1) * (d || 1)); if (d > R.rc + 1 && d < (held ? rhb * 1.9 : rhb) && (held || cs > 0.6)) prop.push({m:m, i:i2, ih:ih, j:j, d:d, h:held, hp:hp, o:o}); }); }); });
        prop.sort(function(a, b){ return (b.h ? 1 : 0) - (a.h ? 1 : 0) || a.d - b.d; }).forEach(function(q){ var id = q.i + "-" + q.ih, pr = Math.min(q.i, q.j) + "/" + Math.max(q.i, q.j); if (used[id] || used[pr] || got[q.j] >= LPN) return; used[id] = used[pr] = 1; got[q.j]++; q.m.bonds.push(q.j);
          var stretch = q.d > rhb, ex = q.o.px + (q.hp[0] - q.o.px) / q.d * (R.rc + 2), ey = q.o.py + (q.hp[1] - q.o.py) / q.d * (R.rc + 2); hbl.push([[q.hp[0] + (q.o.px - q.hp[0]) / q.d * R.rh, q.hp[1] + (q.o.py - q.hp[1]) / q.d * R.rh], [ex, ey], stretch]); }); }
      /* molécules */
      st.mol.forEach(function(m, i2){
        if (!hb){ ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = dk ? "#9fb3d6" : "#5f6b7a"; ctx.beginPath(); ctx.arc(m.px, m.py, R.rc * 1.25, 0, 6.2832); ctx.fill(); ctx.restore(); }
        m.hs.forEach(function(hp){ D.line(ctx, [[m.px, m.py], [hp[0], hp[1]]], dk ? "#8a97aa" : "#9aa6b5", 2.4); });
        m.hs.forEach(function(hp){ if (dk) D.raw(ctx, function(){ D.ball(ctx, hp[0], hp[1], R.rh, "#dfe5ee"); }); else D.ball(ctx, hp[0], hp[1], R.rh, "#eef1f5"); ctx.save(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(hp[0], hp[1], R.rh, 0, 6.2832); ctx.stroke(); ctx.restore(); });
        D.ball(ctx, m.px, m.py, R.rc, g.xc[p]);
        if (st.drag && st.drag.i === i2){ ctx.save(); ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(m.px, m.py, R.rc + 6, 0, 6.2832); ctx.stroke(); ctx.restore(); }
        if (R.rc >= 12.2) D.raw(ctx, function(){ D.T(ctx, g.X[p], m.px, m.py + 0.5, {s:Math.max(11, Math.min(13, R.rc * 0.9)), w:800, c:"rgba(255,255,255,.95)"}); });
      });
      hbl.forEach(function(L){ D.line(ctx, [L[0], L[1]], L[2] ? D.ORANGE : (dk ? "#7cb6ff" : "#1f6fd1"), 3, [4, 3]); });
      if (st.drag) st.mol.forEach(function(m){ m.bonds0 = m.bonds.slice(); });
      D.T(ctx, "dans le liquide : " + g.m[p], cx0 + 14, my0 + 16, {s:13, w:800, a:"left", c:D.INK});
      var lgs = hb ? ["- - - liaison H : un H pointe vers un doublet non liant d'un O, N ou F voisin", "- - - liaison H : H vers un doublet de O, N ou F", "- - - liaison hydrogène"] : ["anneau gris : interactions de van der Waals (plus fortes si la molécule est grosse)", "anneau gris : interactions de van der Waals", "anneau : van der Waals"];
      var hint = st.drag ? "" : "↔ tire une molécule", hw = hint ? D.tw(ctx, hint, 11, 700) + 16 : 0, lg = lgs[0]; for (var li = 0; li < lgs.length && D.tw(ctx, lgs[li], 11, 700) > cw - 28 - hw; li++) lg = lgs[Math.min(li + 1, lgs.length - 1)];
      D.T(ctx, lg, cx0 + 14, my0 + mh - 13, {s:11, w:700, a:"left", c:hb ? D.BLUE : D.MUT});
      if (hint && D.tw(ctx, lg, 11, 700) + hw < cw - 28) D.T(ctx, hint, cx0 + cw - 14, my0 + mh - 13, {s:11, w:700, a:"right", c:D.MUT});
      /* ---- graphe ---- */
      var gy0 = my0 + mh + 10, gh = H - gy0 - 10; D.card(ctx, cx0, gy0, cw, gh);
      var gl = cx0 + 46, gr = cx0 + cw - 16, gt = gy0 + 26, gb = gy0 + gh - 30, y0 = -180, y1 = 120;
      function X(q){ return gl + (q - 1.3) / 4.15 * (gr - gl); } function Y(v){ return gb - (v - y0) / (y1 - y0) * (gb - gt); }
      st.G.gr = {X:X, y0:gy0, y1:gy0 + gh};
      D.T(ctx, "T d'ébullition (°C)", cx0 + 14, gy0 + 13, {s:11, w:800, a:"left", c:D.INK});
      for (var v = -160; v <= 120; v += 40){ D.line(ctx, [[gl, Y(v)], [gr, Y(v)]], v === 0 ? "rgba(19,35,58,.28)" : "rgba(19,35,58,.07)", 1); D.T(ctx, String(v).replace("-", "−"), gl - 6, Y(v), {s:11, w:700, a:"right", c:D.MUT}); }
      for (var q = 2; q <= 5; q++){ D.T(ctx, "période " + q, X(q), gb + 15, {s:11, w:q === +per.value ? 800 : 700, c:q === +per.value ? D.INK : D.MUT}); }
      D.line(ctx, [[X(+per.value), gt], [X(+per.value), gb]], "rgba(19,35,58,.18)", 1.5, [3, 3]);
      var keys = all.value ? ["14", "15", "16", "17"] : [fk];
      /* 1. droites, 2. points, 3. écart, 4. étiquettes (toujours au-dessus, avec liseré) */
      var ord = keys.slice().sort(function(a, b){ return (a === fk) - (b === fk); }), dots = [], halo = dk ? null : "rgba(255,255,255,.95)";
      ord.forEach(function(qk){ var gg = FAM[qk], ff = fit(gg); if (ext.value) D.line(ctx, [[X(2), Y(ff.a * 2 + ff.b)], [X(5), Y(ff.a * 5 + ff.b)]], gg.col, 1.5, [6, 5]); D.line(ctx, gg.t.map(function(tv, ii){ return [X(ii + 2), Y(tv)]; }), gg.col, qk === fk ? 2.6 : 1.8); });
      ord.forEach(function(qk){ var gg = FAM[qk], ff = fit(gg), sel = qk === fk; if (ext.value){ var yh = Y(ff.a * 2 + ff.b); ctx.save(); ctx.fillStyle = "#ffffff"; ctx.strokeStyle = gg.col; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(X(2), yh, 5, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); dots.push([X(2), yh]); }
        gg.t.forEach(function(tv, ii){ var on = sel && ii === p, px = X(ii + 2), py = Y(tv); if (on) D.glow(ctx, px, py, 16, gg.col, 0.35); D.ball(ctx, px, py, on ? 7.5 : 5.5, gg.col); dots.push([px, py]); }); });
      /* écart à la tendance (période 2) : la pastille se place dans le plus grand intervalle libre, sans cacher un point */
      if (ext.value && p === 0){ var ya = Y(pred), yr = Y(real), xa = X(2) - 13; if (Math.abs(yr - ya) > 18){ D.arrow(ctx, xa, ya, xa, yr + (yr < ya ? 6 : -6), gap > 60 ? D.RED : D.MUT, 2.2, 8);
          if (Math.abs(yr - ya) > 40){ var ys = dots.filter(function(q){ return Math.abs(q[0] - X(2)) < 1 && q[1] >= Math.min(ya, yr) - 1 && q[1] <= Math.max(ya, yr) + 1; }).map(function(q){ return q[1]; }).sort(function(a, b){ return a - b; }), bg = 0, ym = (ya + yr) / 2;
            for (i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > bg + 0.5){ bg = ys[i] - ys[i - 1]; ym = (ys[i] + ys[i - 1]) / 2; }
            D.tag(ctx, (gap >= 0 ? "+" : "") + S.fmt(gap, 0) + " °C", xa, ym, {s:bg < 38 ? 12 : 14, c:gap > 60 ? D.RED : D.MUT}); } } }
      ord.forEach(function(qk){ var gg = FAM[qk], sel = qk === fk; gg.t.forEach(function(tv, ii){ if (!sel && ii) return; var on = sel && ii === p, fsL = on ? 13 : 12, px = X(ii + 2), py = Y(tv), lw = D.tw(ctx, gg.m[ii], fsL, 800);
        if (ii === 0){ D.T(ctx, gg.m[ii], px + 12, py, {s:fsL, w:800, a:"left", c:gg.col, halo:halo, hw:4}); return; }
        var ly = py + (ii === 1 ? 18 : -16);
        if (all.value){   /* familles superposées : au-dessus ou au-dessous de la pile de points de cette période */
          var col = dots.filter(function(q){ return Math.abs(q[0] - px) < 1; }).map(function(q){ return q[1]; }), up = Math.min.apply(null, col) - 16, dn = Math.max.apply(null, col) + 18;
          ly = py - up <= dn - py ? up : dn; }
        D.T(ctx, gg.m[ii], px, ly, {s:fsL, w:800, c:gg.col, halo:halo, hw:4}); }); });
      /* lectures */
      ro.set(0, g.m[p] + " (période " + per.value + ")"); ro.set(1, S.fmt(g.M[p], 1) + " g/mol"); ro.set(2, S.fmt(real, 0) + " °C"); ro.set(3, S.fmt(pred, 0) + " °C"); ro.set(4, (gap >= 0 ? "+" : "") + S.fmt(gap, 0) + " °C");
      var anom = p === 0 && gap > 60;
      nt.set(anom ? g.m[0] + " bout " + S.fmt(gap, 0) + " °C plus haut que la tendance (" + S.fmt(pred, 0) + " °C) : les liaisons hydrogène entre molécules doivent être vaincues pour qu'il passe à l'état gazeux." : (p === 0 && fk === "14") ? "CH₄ suit la tendance (écart faible) : pas de liaison hydrogène, car C n'est pas assez électronégatif." : "Des périodes 3 à 5, pas de liaison hydrogène : plus la molécule est grosse, plus les interactions de van der Waals sont fortes, plus elle bout tard.", anom ? "warn" : "");
    }
    k.draw(render);
    var SEQ = [["16", 2, 4.5], ["16", 3, 4], ["16", 4, 2], ["16", 5, 2], ["17", 2, 4], ["17", 3, 3], ["15", 2, 4], ["15", 3, 3], ["14", 2, 4]], SEQT = 0; SEQ.forEach(function(q2){ SEQT += q2[2]; });
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    var lp = k.loop(function(){
      var rdt = rt(), dt = Math.min(rdt, 0.05); st.T += rdt;
      if (demo.on){ st.dt += rdt; var tt2 = st.dt % SEQT, idx = 0; while (tt2 >= SEQ[idx][2]){ tt2 -= SEQ[idx][2]; idx++; } var sq = SEQ[idx]; if (fam.value !== sq[0] || +per.value !== sq[1]){ fam.set(sq[0]); per.set(sq[1]); reset(); } }
      for (var sub = rdt; sub > 1e-6; sub -= 0.05) step(Math.min(sub, 0.05)); render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "c5-c04-miscibilite", ch: "c04", tag: "Expérience virtuelle",
  titre: "Miscible ou non ? Le tube à essais",
  resume: "Deux liquides, un tube : ils se mélangent ou ils se séparent, et le plus dense est dessous.",
  but: "Choisis deux liquides et la proportion de B, puis appuie sur « Agiter ». Observe si le mélange devient homogène, ou quelle couche est dessus. Essaie eau + huile, eau + éthanol, huile + cyclohexane.",
  aRetenir: "Qui se ressemble s'assemble : deux liquides polaires se mélangent (eau, éthanol, glycérol), deux liquides apolaires aussi (huile, cyclohexane) ; un polaire et un apolaire non. Quand ils ne se mélangent pas, le plus DENSE se place au fond.",
  piege: "La couche du dessus n'est pas toujours l'huile : le glycérol (1,26 g/cm³) tombe au fond sous l'eau et le cyclohexane (0,78) flotte sur tout. L'éthanol a une partie apolaire (–C₂H₅) : sa miscibilité avec l'huile ou le cyclohexane n'est que partielle et dépend de la température (simplification ici).",
  build: function(k, S){
    var pal = S.draw.palette;
    var L = {
      eau: {n: "Eau", pol: 1, rho: 1.00, col: [96, 160, 235]}, glyc: {n: "Glycérol", pol: 1, rho: 1.26, col: [92, 200, 140]},
      eth: {n: "Éthanol", pol: 1, rho: 0.79, col: [190, 140, 235]}, huile: {n: "Huile végétale", pol: 0, rho: 0.92, col: [240, 200, 60]}, cyc: {n: "Cyclohexane", pol: 0, rho: 0.78, col: [240, 140, 100]}
    };
    var opts = Object.keys(L).map(function(x){ return [x, L[x].n]; });
    var c = k.canvas(380);
    var A = k.select("Liquide A", opts, "eau"), B = k.select("Liquide B", opts, "huile");
    var vb = k.slider("Part de B dans le mélange", 10, 90, 10, 40, "%");
    var shaken = false, tm = 0, shakeT = 99;
    k.button("Agiter le tube", function(){ shaken = true; shakeT = 0; }, true);
    k.button("Laisser reposer / remettre à zéro", function(){ shaken = false; shakeT = 99; });
    var ro = k.readouts(["Nature de A", "Nature de B", "Résultat", "Couche du haut"]);
    var nt = k.note("", "");
    function result(a, b){
      if (a === b) return "même liquide";
      var A1 = L[a], B1 = L[b];
      if (A1.pol === B1.pol) return "miscibles";
      if (a === "eth" || b === "eth") return "partiellement";
      return "non miscibles";
    }
    var rnd = C5.rng(5), N = 90, dots = [], i;
    for (i = 0; i < N; i++) dots.push({u: rnd(), v: rnd(), w: rnd(), x: rnd(), y: rnd(), r: 2.5 + rnd() * 3.5});
    k.loop(function(dt, t){ tm = t; if (shaken) shakeT += dt; k.redraw(); }).play();
    A.el.addEventListener("change", function(){ shaken = false; shakeT = 99; }); B.el.addEventListener("change", function(){ shaken = false; shakeT = 99; });
    var rgb = function(col, al){ return "rgba(" + Math.round(col[0]) + "," + Math.round(col[1]) + "," + Math.round(col[2]) + "," + al + ")"; };
    var lerpc = function(p, q, m){ return [p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m, p[2] + (q[2] - p[2]) * m]; };
    function glyph(x, y, liq, rot, sc){
      var ctx = c.ctx, col = "rgb(" + liq.col.join(",") + ")";
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
      if (liq.pol){ S.draw.line(c, 0, 0, -5, 5, "#6b7686", 1.2); S.draw.line(c, 0, 0, 5, 5, "#6b7686", 1.2); C5.atom(c, 0, 0, 5.5, C5.shade(col, 0), "");
        C5.atom(c, -5.5, 5.5, 3, "#f4f6fa", ""); C5.atom(c, 5.5, 5.5, 3, "#f4f6fa", ""); }
      else { var pts = [[-9, 3], [-3, -3], [3, 3], [9, -3]]; for (var q = 0; q < 3; q++) S.draw.line(c, pts[q][0], pts[q][1], pts[q + 1][0], pts[q + 1][1], "#6b7686", 1.6); pts.forEach(function(p){ C5.atom(c, p[0], p[1], 3.4, col, ""); }); }
      ctx.restore();
    }
    k.draw(function(){
      var a = A.value, b = B.value, la = L[a], lb = L[b], res = result(a, b), ctx = c.ctx; c.clear();
      var fb = vb.value / 100, fa = 1 - fb, heavyA = la.rho >= lb.rho, bot = heavyA ? la : lb, top = heavyA ? lb : la, fBot = heavyA ? fa : fb, fTop = 1 - fBot;
      /* mélange m : 0 = couches, 1 = homogène / émulsion */
      var t = shakeT, shaking = shaken && t < 1.6, m = 0, e = 0, mm = 0;
      if (shaken){
        if (res === "miscibles" || res === "même liquide"){ mm = Math.min(1, Math.max(0, (t - 0.2) / 2.6)); m = mm; }
        else { e = t < 1.6 ? Math.min(1, t / 0.4) : Math.max(res === "partiellement" ? 0.45 : 0, 1 - (t - 1.6) / 6); m = e; }
      }
      var tw = 96, tx = 22, ty = 36, th = 300, sh = shaking ? Math.sin(tm * 40) * 4 : 0, y0 = ty + 22, hh = th - 70;
      C5.bench(c, ty + th + 6);
      ctx.save(); ctx.translate(sh, 0);
      /* liquides */
      ctx.save(); ctx.beginPath(); ctx.moveTo(tx + 2, ty); ctx.lineTo(tx + 2, ty + th - tw / 2); ctx.arc(tx + tw / 2, ty + th - tw / 2, tw / 2 - 2, Math.PI, 0, true); ctx.lineTo(tx + tw - 2, ty); ctx.clip();
      var mixc = [la.col[0] * fa + lb.col[0] * fb, la.col[1] * fa + lb.col[1] * fb, la.col[2] * fa + lb.col[2] * fb], yb = y0 + hh * fTop, yEnd = ty + th;
      var cTop = lerpc(top.col, mixc, mm), cBot = lerpc(bot.col, mixc, mm);
      ctx.fillStyle = rgb(cTop, 0.55 + 0.1 * mm); ctx.fillRect(tx, y0, tw, yb - y0 + 1);
      ctx.fillStyle = rgb(cBot, 0.72); ctx.fillRect(tx, yb, tw, yEnd - yb);
      if (e > 0.02){   /* émulsion : gouttelettes des deux liquides, qui regagnent leur couche */
        for (i = 0; i < N; i++){
          var d = dots[i], isTop = d.u < fTop, ly = isTop ? y0 + 4 + d.v * (yb - y0 - 8) : yb + 4 + d.v * (yEnd - yb - 30);
          var layered = isTop ? ly : ly, free = y0 + d.w * (yEnd - y0 - 30), py = layered + (free - layered) * e + Math.sin(tm * 3 + d.x * 9) * 3 * e, px = tx + 8 + d.y * (tw - 16) + Math.cos(tm * 2.6 + d.v * 9) * 4 * e;
          ctx.fillStyle = rgb(isTop ? top.col : bot.col, 0.95); ctx.beginPath(); ctx.arc(px, py, d.r * (0.6 + 0.4 * e), 0, 6.3); ctx.fill();
        }
      }
      ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.fillRect(tx, y0, tw, 3);
      if (m < 0.6 && !(res === "miscibles" && shaken && mm > 0.6)){ ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.fillRect(tx, yb - 1, tw, 2); }
      ctx.restore();
      /* verre */
      ctx.strokeStyle = "#51627a"; ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx, ty + th - tw / 2); ctx.arc(tx + tw / 2, ty + th - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(tx + tw, ty); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(tx + 9, ty + 12); ctx.lineTo(tx + 9, ty + th - tw / 2 - 6); ctx.stroke();
      ctx.restore();
      var mixed = (res === "miscibles" || res === "même liquide") && shaken && mm > 0.95, layersVis = !mixed && !shaking && !(e > 0.4);
      if (layersVis){
        S.draw.text(c, top.n, tx + tw / 2, y0 + (yb - y0) / 2 - 7, {size: 12, color: "#0f1b2d"}); S.draw.text(c, "ρ = " + S.fmt(top.rho, 2), tx + tw / 2, y0 + (yb - y0) / 2 + 8, {size: 11, color: "#33415a", weight: 600});
        S.draw.text(c, bot.n, tx + tw / 2, yb + (yEnd - 28 - yb) / 2 - 7, {size: 12, color: "#0f1b2d"}); S.draw.text(c, "ρ = " + S.fmt(bot.rho, 2), tx + tw / 2, yb + (yEnd - 28 - yb) / 2 + 8, {size: 11, color: "#33415a", weight: 600});
      } else if (mixed) S.draw.label(c, "homogène", tx + tw / 2, y0 + hh / 2, {color: pal.green, size: 12});
      else S.draw.label(c, shaking ? "on agite…" : "émulsion : ça se sépare", tx + tw / 2, y0 + hh / 2, {color: pal.amber, size: 11.5});
      /* vue moléculaire (zoom) */
      var zx = tx + tw + 34, zw = c.W - zx - 12, zy = 44, zh = 250;
      S.draw.panel(c, zx, zy - 10, zw, zh + 20, {title: "Zoom moléculaire", shadow: false});
      ctx.save(); ctx.beginPath(); ctx.rect(zx + 6, zy + 16, zw - 12, zh - 12); ctx.clip();
      var mols = 26, fh = Math.max(0.12, 0.2 + 0.1 * 0);
      for (i = 0; i < mols; i++){
        var q = dots[i], isT = i / mols < fTop, ly2 = isT ? (zy + 24 + q.v * ((zh - 12) * fTop - 18)) : (zy + 20 + (zh - 12) * fTop + q.v * ((zh - 12) * fBot - 22)),
            free2 = zy + 26 + q.w * (zh - 44), mz = Math.max(mm, e * 0.9), py2 = ly2 + (free2 - ly2) * mz + Math.sin(tm * 2 + q.x * 8) * 4, px2 = zx + 18 + q.y * (zw - 36) + Math.cos(tm * 1.7 + q.u * 8) * 5;
        glyph(px2, py2, isT ? top : bot, Math.sin(tm * 1.3 + q.x * 9) * 0.7, 1);
      }
      ctx.restore();
      S.draw.legend(c, [[rgb(la.col, 1), la.n + (la.pol ? " (polaire)" : " (apolaire)")], [rgb(lb.col, 1), lb.n + (lb.pol ? " (polaire)" : " (apolaire)")]], zx, zy + zh + 14);
      S.draw.text(c, "V = polaire · chaîne = apolaire", zx, zy + zh + 64, {size: 11, color: pal.grey, align: "left"});
      ro.set(0, la.pol ? "polaire" : "apolaire"); ro.set(1, lb.pol ? "polaire" : "apolaire");
      var shown = shaken && shakeT >= 2.2 ? res : (shaken ? "en cours…" : "à tester (agite)");
      ro.set(2, shown); ro.set(3, res === "miscibles" || res === "même liquide" ? (mixed ? "— (homogène)" : top.n + " (au repos)") : top.n);
      var msg = res === "même liquide" ? "Tu as choisi deux fois le même liquide." : res === "miscibles" ? "Même nature (" + (la.pol ? "polaire" : "apolaire") + ") : les molécules se mélangent." : res === "partiellement" ? "L'éthanol se dissout un peu dans les deux : mélange partiel, trouble (modèle simplifié)." : "Nature différente : les molécules polaires préfèrent rester entre elles. Après l'agitation, les gouttelettes se regroupent et le plus dense (" + bot.n + ") retourne au fond.";
      nt.set(msg, res === "miscibles" ? "ok" : "");
    });
  }
});

SFA.sim({
  id: "c5-c04-tension", ch: "c04", tag: "Pour aller plus loin",
  titre: "L'aiguille qui coule dès qu'on ajoute du savon",
  resume: "La tension superficielle de l'eau porte l'aiguille ; le savon la fait chuter.",
  but: "Pose l'aiguille sur l'eau : elle flotte grâce à la tension superficielle. Augmente la concentration en savon jusqu'à ce qu'elle coule. Trouve la concentration minimale pour une aiguille donnée.",
  aRetenir: "Les liaisons hydrogène tirent chaque molécule de surface vers l'intérieur : la surface se comporte comme une peau tendue de tension γ (eau pure à 20 °C : 72,8 mN/m). Une aiguille légère est portée si son poids est inférieur à 2·γ·L (deux lignes de contact). Le savon fait chuter γ (≈ 38 mN/m au-delà de la CMC).",
  piege: "L'aiguille d'acier est 8 fois plus dense que l'eau : ce n'est PAS la poussée d'Archimède qui la porte mais la tension superficielle. Le modèle F = 2·γ·L est une borne idéale (angle de contact ignoré) ; une vraie aiguille coule un peu avant. La courbe γ(c) est un modèle simplifié.",
  build: function(k, S){
    var pal = S.draw.palette, G = 9.81, CMC = 8;
    var c = k.canvas(330), g = k.canvas(170);
    var Ls = k.slider("Longueur de l'aiguille", 1, 6, 0.5, 3, "cm");
    var ms = k.slider("Masse de l'aiguille", 0.02, 0.6, 0.01, 0.3, "g");
    var cs = k.slider("Savon dissous", 0, 12, 0.5, 0, "mmol/L");
    k.button("Déposer l'aiguille sur l'eau", function(){ nd.y = -90; nd.v = 0; nd.sunk = false; }, true);
    var ro = k.readouts(["Tension superficielle γ", "Force max 2·γ·L", "Poids de l'aiguille", "Verdict"]);
    var nt = k.note("", "");
    function gam(x){ var cc = Math.min(x, CMC); return 72.8 - 35 * (1 - Math.exp(-cc / 2)) / (1 - Math.exp(-CMC / 2)); }
    var nd = {y: 0, v: 0, sunk: false}, geo = {wl: 100, bot: 280}, T = 0;
    function forces(){ var gm = gam(cs.value); return {gm: gm, Fm: 2 * gm / 1000 * Ls.value / 100, Wt: ms.value / 1000 * G}; }
    k.loop(function(dt, t){
      T = t; var f = forces(), floatsNow = f.Wt <= f.Fm;
      if (nd.y < 0){ nd.v += 900 * dt; nd.y += nd.v * dt; if (nd.y >= 0){ if (floatsNow){ nd.y = 0; nd.v = nd.v * -0.12; } else { nd.sunk = true; } } }
      else if (nd.sunk){ nd.v += 700 * dt; nd.v = Math.min(nd.v, 160); nd.y = Math.min(geo.bot - geo.wl - 12, nd.y + nd.v * dt); }
      else { if (!floatsNow){ nd.sunk = true; nd.v = 20; } else { var a = (0 - nd.y) * 80 - nd.v * 7; nd.v += a * dt; nd.y += nd.v * dt; } }
      k.redraw();
    }).play();
    k.draw(function(){
      var f = forces(), gm = f.gm, Fm = f.Fm, Wt = f.Wt, floats = !nd.sunk, ctx = c.ctx; c.clear(); g.clear();
      var bw = Math.min(330, c.W - 30), bx = (c.W - bw) / 2, by = 34, bh = 270;
      C5.bench(c, by + bh + 2);
      var gl = C5.beaker(c, bx, by, bw, bh, "#bde0f6", 0.72, {taper: 0}); geo.wl = gl.top; geo.bot = by + bh;
      var wl = gl.top, ncx = c.W / 2, nl = Math.min(c.W - 150, 30 * Ls.value + 10), nh = 7, dent = floats ? Math.min(16, 16 * Wt / Math.max(Fm, 1e-9)) : 0, ny = wl - nh + nd.y + (floats && nd.y >= -1 ? dent * 0.6 : 0);
      /* surface : peau tendue creusée sous l'aiguille */
      ctx.save(); ctx.strokeStyle = "#2f6fb5"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(bx + 2, wl);
      if (nd.y > -4 && floats && nd.y < 3){ ctx.quadraticCurveTo(ncx - nl / 2 - 40, wl, ncx - nl / 2, wl + dent); ctx.lineTo(ncx + nl / 2, wl + dent); ctx.quadraticCurveTo(ncx + nl / 2 + 40, wl, bx + bw - 2, wl); }
      else ctx.lineTo(bx + bw - 2, wl);
      ctx.stroke(); ctx.restore();
      /* molécules de savon à la surface (têtard : tête dans l'eau, queue vers l'air) */
      var nsoap = Math.round(cs.value * 2.5), rr = C5.rng(3);
      for (var i = 0; i < nsoap; i++){ var sx = bx + 14 + rr() * (bw - 28); if (Math.abs(sx - ncx) < nl / 2 + 4 && nd.y > -4 && nd.y < 3){ continue; } var sy = wl + 4; S.draw.line(c, sx, sy, sx - 2, sy - 11, "#c26a0c", 1.8); S.draw.dot(c, sx, sy + 2, 3.4, pal.red); }
      /* aiguille */
      var gn = ctx.createLinearGradient(0, ny, 0, ny + nh); gn.addColorStop(0, "#d7dde6"); gn.addColorStop(1, "#6b7686");
      ctx.fillStyle = gn; S.draw.rrect(c, ncx - nl / 2, ny, nl, nh, 3); ctx.fill(); ctx.strokeStyle = "#3a4558"; ctx.lineWidth = 1; ctx.stroke();
      /* forces (diagramme des forces) */
      var sc = 13, resting = floats && nd.y > -4 && nd.y < 3;
      if (resting){
        var up = Math.min(Fm, Fm) * sc * 1000 / 2;   /* mN → px */
        var upL = Math.max(Fm * 1000 * sc / 2, 3), dnL = Math.max(Wt * 1000 * sc, 3);
        S.draw.arrow(c, ncx - nl / 2, ny + dent * 0.4, ncx - nl / 2 - 6, ny + dent * 0.4 - upL, pal.green, 3.2); S.draw.arrow(c, ncx + nl / 2, ny + dent * 0.4, ncx + nl / 2 + 6, ny + dent * 0.4 - upL, pal.green, 3.2);
        S.draw.arrow(c, ncx, ny + nh, ncx, ny + nh + dnL, pal.red, 3.2);
        S.draw.label(c, "P = " + S.fmt(Wt * 1000, 1) + " mN", ncx + 10, ny + nh + dnL + 14, {color: pal.red, size: 12, align: "left"});
        S.draw.label(c, "2·γ·L = " + S.fmt(Fm * 1000, 1) + " mN", Math.min(c.W - 70, ncx + nl / 2 + 12), ny - upL - 8, {color: pal.green, size: 12});
      }
      S.draw.label(c, floats ? (resting ? "l'aiguille flotte" : "elle tombe…") : "elle a coulé : dépose-la à nouveau", c.W / 2, 16, {color: floats ? pal.green : pal.red, size: 13});
      var ax = S.draw.axes(g, {x0: 0, x1: 12, y0: 0, y1: 80, xl: "savon (mmol/L)", yl: "γ (mN/m)", stepX: 2, stepY: 20, l: 50});
      S.draw.fn(g, ax, gam, pal.acc, 2.6); S.draw.line(g, ax.X(CMC), ax.T, ax.X(CMC), ax.B, pal.grey, 1, [4, 4]); S.draw.text(g, "CMC ≈ 8", ax.X(CMC) + 4, ax.T + 14, {size: 12, color: pal.grey, align: "left"});
      S.draw.dot(g, ax.X(cs.value), ax.Y(gm), 7, pal.red);
      var ok = Wt <= Fm;
      ro.set(0, S.fmt(gm, 1) + " mN/m"); ro.set(1, S.fmt(Fm * 1000, 2) + " mN"); ro.set(2, S.fmt(Wt * 1000, 2) + " mN"); ro.set(3, ok ? "peut flotter (marge " + S.fmt((Fm / Wt - 1) * 100, 0) + " %)" : "ne peut pas flotter");
      nt.set(ok ? "Il faut que le poids reste sous 2·γ·L. Ajoute du savon avec le curseur : γ baisse, l'aiguille finit par percer la surface." : "Le poids dépasse la force de tension superficielle maximale : l'aiguille perce la surface. Une fois coulée, elle ne remonte pas : dépose-la à nouveau après avoir allégé l'aiguille ou retiré du savon.", ok ? "ok" : "warn");
    });
  }
});
