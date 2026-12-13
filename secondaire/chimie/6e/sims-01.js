/* Chapitre 1 · Alcools, aldéhydes, cétones et acides carboxyliques */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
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
/* MOL3 : molécules en boules et bâtons, 3D faite à la main sur un canevas 2D (lot refonte-chim-k, 13/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.MOL3 = window.MOL3 || (function(){
  var M = {};
  M.COL = {C:"#3b4452", H:"#eef1f5", O:"#d63a2f", N:"#2f5fd0", Cl:"#2fa84f", F:"#7cc95a", Na:"#8a5cd6", S:"#d9b92b"};
  M.NCOL = {C:"#7d889a", H:"#e9edf3", O:"#ff6b5e", N:"#6f9bff", Cl:"#4fd07a", F:"#9be27c", Na:"#b69cff", S:"#f0d45a"};   /* teintes du mode studio */
  M.RAD = {C:0.38, H:0.24, O:0.40, N:0.38, Cl:0.56, F:0.36, Na:0.5, S:0.5};
  M.add = function(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; };
  M.sub = function(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; };
  M.mul = function(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; };
  M.dot = function(a, b){ return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; };
  M.cross = function(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; };
  M.len = function(a){ return Math.sqrt(M.dot(a, a)); };
  M.nrm = function(a){ var l = M.len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  M.lerp = function(a, b, u){ return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]; };
  /* rotation de la vue : a autour de l'axe vertical, b autour de l'axe horizontal ; perspective légère */
  M.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  M.proj = function(p, v, sc, cx, cy){ var r = M.rot(p, v.a, v.b), s = 1 / (1 - r[2] * 0.04); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; };
  function shade(h, f){ var n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255]; return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; }
  M.shade = shade;
  /* atomes {el, p:[x,y,z], hl (couleur d'anneau), a (opacité), r (rayon imposé, Å)} ; liaisons {i, j, o (ordre), a} ; o : {sc, cx, cy, night, bond} */
  M.draw = function(ctx, atoms, bonds, v, o){
    var sc = o.sc, pr = atoms.map(function(at){ return M.proj(at.p, v, sc, o.cx, o.cy); }), items = [], night = !!o.night, BC = night ? "#8a97aa" : (o.bond || "#7d8796");
    bonds.forEach(function(b){
      var p = pr[b.i], q = pr[b.j]; if (!p || !q) return;
      items.push({z:Math.min(p.z, q.z) - 0.05, f:function(){
        var dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l, w = Math.max(2, sc * 0.11), offs = b.o === 2 ? [-w * 0.85, w * 0.85] : b.o === 3 ? [-w * 1.4, 0, w * 1.4] : [0];
        ctx.save(); ctx.globalAlpha = (b.a == null ? 1 : b.a) * (o.alpha == null ? 1 : o.alpha); ctx.lineCap = "round";
        offs.forEach(function(of){
          var lw = b.o > 1 ? w * 0.62 : w;
          ctx.strokeStyle = night ? "#2a3446" : "rgba(40,48,60,.55)"; ctx.lineWidth = lw + 1.6; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
          ctx.strokeStyle = b.col || BC; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(p.x + ox * of, p.y + oy * of); ctx.lineTo(q.x + ox * of, q.y + oy * of); ctx.stroke();
        });
        ctx.restore(); }});
    });
    atoms.forEach(function(at, i){
      var p = pr[i]; at._r = Math.max(at.el === "H" ? 3.2 : 5, (at.r || M.RAD[at.el] || 0.4) * sc * 0.9 * p.s); p.r = at._r;
      items.push({z:p.z, f:function(){
        var r = at._r, col = (night ? M.NCOL : M.COL)[at.el] || at.col || "#888888";
        ctx.save(); ctx.globalAlpha = (at.a == null ? 1 : at.a) * (o.alpha == null ? 1 : o.alpha);
        var g = ctx.createRadialGradient(p.x - r * 0.38, p.y - r * 0.42, r * 0.06, p.x, p.y, r * 1.04);
        g.addColorStop(0, shade(col, 0.7)); g.addColorStop(0.45, col); g.addColorStop(1, shade(col, -0.5));
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = night ? "rgba(0,0,0,.35)" : "rgba(20,28,40,.28)"; ctx.lineWidth = 1; ctx.stroke();
        if (at.hl){ ctx.globalAlpha = 1; ctx.strokeStyle = at.hl; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(p.x, p.y, r + 3.5, 0, 6.2832); ctx.stroke(); }
        if (at.lab){ ctx.globalAlpha = 1; ctx.fillStyle = at.el === "H" ? "#1c2533" : "#ffffff"; ctx.font = "800 " + Math.round(Math.max(11, Math.min(15, r * 0.8))) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(at.lab, p.x, p.y + 0.5); }
        ctx.restore(); }});
    });
    items.sort(function(a, b){ return a.z - b.z; }).forEach(function(it){ it.f(); });
    return pr;
  };
  /* rayon englobant (Å) autour de l'origine */
  M.extent = function(atoms){ var r = 0; atoms.forEach(function(at){ r = Math.max(r, M.len(at.p) + (M.RAD[at.el] || 0.4)); }); return r; };
  M.center = function(atoms){ var c = [0, 0, 0], n = 0; atoms.forEach(function(at){ if (at.el !== "H"){ c = M.add(c, at.p); n++; } }); c = M.mul(c, 1 / Math.max(1, n)); atoms.forEach(function(at){ at.p = M.sub(at.p, c); }); return atoms; };
  /* directions tétraédriques : deux liaisons e1, e2 déjà posées → deux directions libres (au-dessus / au-dessous du plan) */
  M.tet2 = function(e1, e2){ var b = M.nrm(M.mul(M.add(e1, e2), -1)), n = M.nrm(M.cross(e1, e2)), h = 54.75 * Math.PI / 180; return [M.add(M.mul(b, Math.cos(h)), M.mul(n, Math.sin(h))), M.add(M.mul(b, Math.cos(h)), M.mul(n, -Math.sin(h)))]; };
  return M;
})();













/* ---------- aides de dessin partagées par les simulations de chimie 6e (window.C6) ---------- */
(function(){
var S = window.SFA, P = S.draw.palette, C6 = window.C6 = {};
C6.CPK = {C: "#4a5568", H: "#f4f6fa", O: "#d9382b", N: "#3b6fd6", Br: "#9c2f1a", Cl: "#3aa860", Na: "#8a5cd6", Cu: "#c8743a", Zn: "#8e9db0", Fe: "#7c6a5c", Mn: "#8e3fa8", Ag: "#b9c2cc", F: "#6bbf59", S: "#d9b92b"};
C6.mix = function(a, b, t){ t = Math.max(0, Math.min(1, t)); var r = []; for (var i = 0; i < 3; i++) r.push(Math.round(a[i] + (b[i] - a[i]) * t)); return "rgb(" + r.join(",") + ")"; };
C6.rgba = function(a, al){ return "rgba(" + a[0] + "," + a[1] + "," + a[2] + "," + al + ")"; };
/* fond de scène : léger dégradé arrondi + paillasse facultative */
C6.bg = function(c, opt){
  opt = opt || {}; var ctx = c.ctx, g = ctx.createLinearGradient(0, 0, 0, c.H);
  g.addColorStop(0, opt.top || "#f8fafc"); g.addColorStop(1, opt.bottom || "#e9eef5");
  ctx.save(); S.draw.rrect(c, 0, 0, c.W, c.H, 12); ctx.fillStyle = g; ctx.fill(); ctx.restore();
  if (opt.bench){ var y = opt.bench; ctx.save(); var gb = ctx.createLinearGradient(0, y, 0, c.H); gb.addColorStop(0, "#d9dfe8"); gb.addColorStop(1, "#c9d1dc");
    ctx.beginPath(); ctx.rect(0, y, c.W, c.H - y); ctx.clip(); ctx.fillStyle = gb; ctx.fillRect(0, y, c.W, c.H - y); ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(0, y, c.W, 2); ctx.restore(); }
};
/* atome en boule (dégradé radial) */
C6.ball = function(c, x, y, r, col, label, opt){
  opt = opt || {}; var ctx = c.ctx; col = C6.CPK[col] || col;
  ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = r * 0.5; ctx.shadowOffsetY = r * 0.18;
  var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, "#ffffff"); g.addColorStop(0.25, col); g.addColorStop(1, shade(col, -0.32));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.restore();
  if (label) S.draw.text(c, label, x, y + 0.5, {size: opt.size || Math.max(10, r * 0.95), color: opt.color || (col === C6.CPK.H || col === "#f4f6fa" ? P.ink : "#fff"), weight: 800});
};
function shade(col, f){
  var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col); if (!m) return col;
  var v = [1, 2, 3].map(function(i){ var x = parseInt(m[i], 16); x = f < 0 ? x * (1 + f) : x + (255 - x) * f; return Math.max(0, Math.min(255, Math.round(x))); });
  return "rgb(" + v.join(",") + ")";
}
C6.shade = shade;
/* liaison simple / double / triple */
C6.bond = function(c, x1, y1, x2, y2, order, col, w){
  order = order || 1; w = w || 3; col = col || "#5b6674";
  var dx = x2 - x1, dy = y2 - y1, l = Math.sqrt(dx * dx + dy * dy) || 1, nx = -dy / l, ny = dx / l, sp = w * 1.6, i;
  for (i = 0; i < order; i++){ var o = (i - (order - 1) / 2) * sp; S.draw.line(c, x1 + nx * o, y1 + ny * o, x2 + nx * o, y2 + ny * o, col, w); }
};
/* récipients : kind = "beaker" | "tube" | "flask" ; opt : {level 0-1, color [r,g,b] ou css, alpha, ticks, label, shine} */
C6.glass = function(c, kind, x, y, w, h, opt){
  opt = opt || {}; var ctx = c.ctx, lv = opt.level == null ? 0.6 : opt.level, i;
  function path(){
    ctx.beginPath();
    if (kind === "tube"){ var r = w / 2; ctx.moveTo(x, y); ctx.lineTo(x, y + h - r); ctx.arc(x + r, y + h - r, r, Math.PI, 0, true); ctx.lineTo(x + w, y); }
    else if (kind === "flask"){ var nw = w * 0.3, nx0 = x + (w - nw) / 2, ny = y + h * 0.32; ctx.moveTo(nx0, y); ctx.lineTo(nx0, ny); ctx.lineTo(x, y + h - 6); ctx.quadraticCurveTo(x, y + h, x + 8, y + h); ctx.lineTo(x + w - 8, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 6); ctx.lineTo(nx0 + nw, ny); ctx.lineTo(nx0 + nw, y); }
    else { ctx.moveTo(x, y); ctx.lineTo(x, y + h - 8); ctx.quadraticCurveTo(x, y + h, x + 8, y + h); ctx.lineTo(x + w - 8, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 8); ctx.lineTo(x + w, y); }
  }
  ctx.save();
  /* verre (fond translucide) */
  path(); ctx.fillStyle = "rgba(255,255,255,.55)"; if (kind !== "beaker" && kind !== "tube") ctx.closePath(); ctx.fill();
  /* liquide */
  if (lv > 0){
    ctx.save(); path(); ctx.clip();
    var top, col = opt.color || [120, 175, 230];
    if (kind === "flask"){ top = y + h - (h * 0.68) * lv - 4; } else top = y + h - (h - 6) * lv;
    var rgb = Array.isArray(col) ? col : null, al = opt.alpha == null ? 0.78 : opt.alpha;
    var g = ctx.createLinearGradient(0, top, 0, y + h);
    if (rgb){ g.addColorStop(0, C6.rgba(rgb, al * 0.85)); g.addColorStop(1, C6.rgba(rgb.map(function(v){ return Math.round(v * 0.8); }), Math.min(1, al + 0.12))); } else { g.addColorStop(0, col); g.addColorStop(1, col); }
    ctx.fillStyle = g; ctx.fillRect(x - 2, top, w + 4, y + h - top + 2);
    ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x, top, w, 2);
    if (opt.inside) opt.inside(top);
    ctx.restore();
  }
  /* graduations */
  if (opt.ticks){ ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.lineWidth = 1; for (i = 1; i <= opt.ticks; i++){ var ty = y + h - (h - 6) * i / (opt.ticks + 1) * (kind === "flask" ? 0.6 : 1) ; if (kind === "flask") continue; ctx.beginPath(); ctx.moveTo(x + w, ty); ctx.lineTo(x + w - (i % 2 ? 9 : 14), ty); ctx.stroke(); } }
  /* contour + reflets */
  path(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2.2; ctx.lineJoin = "round"; ctx.stroke();
  if (opt.shine !== false){ ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath();
    if (kind === "flask"){ ctx.moveTo(x + w * 0.2, y + h * 0.62); ctx.lineTo(x + w * 0.16, y + h * 0.84); } else { ctx.moveTo(x + 7, y + h * 0.2); ctx.lineTo(x + 7, y + h * 0.7); } ctx.stroke(); }
  if (kind === "beaker"){ ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + w + 4, y); ctx.stroke(); }
  ctx.restore();
  if (opt.label) S.draw.text(c, opt.label, x + w / 2, y + h + 16, {size: 12, color: opt.labelColor || P.grey});
};
/* particule animée : position en fonction du temps, sans état (graine i) */
C6.rnd = function(i, k){ var s = Math.sin(i * 127.1 + (k || 0) * 311.7) * 43758.5453; return s - Math.floor(s); };
/* texte à la ligne */
C6.wrap = function(c, txt, x, y, maxW, opt){
  var ctx = c.ctx, size = opt.size || 13, words = String(txt).split(" "), line = "", lines = [], i;
  ctx.save(); ctx.font = (opt.weight || 700) + " " + size + "px Mulish, system-ui, sans-serif";
  for (i = 0; i < words.length; i++){ var t = line ? line + " " + words[i] : words[i]; if (ctx.measureText(t).width > maxW && line){ lines.push(line); line = words[i]; } else line = t; }
  lines.push(line); ctx.restore();
  lines.forEach(function(l, j){ S.draw.text(c, l, x, y + j * (size + 4), opt); });
  return lines.length;
};
/* échelle de pH (indicateur universel) */
C6.phColor = function(pH){
  var st = [[0, [220, 40, 40]], [3, [235, 110, 40]], [5, [240, 200, 50]], [7, [90, 170, 90]], [9, [60, 150, 170]], [11, [70, 90, 190]], [14, [110, 50, 150]]];
  for (var i = 1; i < st.length; i++) if (pH <= st[i][0]) return C6.mix(st[i - 1][1], st[i][1], (pH - st[i - 1][0]) / (st[i][0] - st[i - 1][0]));
  return C6.mix(st[6][1], st[6][1], 0);
};
/* particule qui erre dans [0,1]² (position en fonction du temps, sans état) */
C6.wander = function(i, t, sp){
  sp = sp || 1; var a = C6.rnd(i, 1) * 6.28, b = C6.rnd(i, 2) * 6.28, f1 = 0.45 + C6.rnd(i, 3) * 0.9, f2 = 0.4 + C6.rnd(i, 4) * 0.9;
  return [0.5 + 0.47 * Math.sin(t * sp * f1 + a + 1.1 * Math.sin(t * sp * 0.31 + b)), 0.5 + 0.47 * Math.sin(t * sp * f2 + b + 0.9 * Math.sin(t * sp * 0.27 + a))];
};
/* étiquette d'atome sur fond clair */
C6.at = function(c, txt, x, y, col, size){ S.draw.text(c, txt, x, y, {size: size || 14, color: col || P.red, bg: "rgba(255,255,255,.88)", weight: 800}); };
/* formule topologique (ligne brisée) : o = {n, p (1..n), form: "ane|ol|al|one|oic", x, y (centre), dx, a, alpha, branch (indice de C portant un méthyle), col}
   renvoie {X, Y (fonctions), fx, fy (carbone fonctionnel), s (sens du substituant)} */
C6.skel = function(c, o){
  var n = o.n, dx = o.dx || 34, a = o.a || dx * 0.3, j = (o.p || 1) - 1, form = o.form || "ane", ctx = c.ctx, col = o.col || "#2c3a4e", L = dx * 0.82, i;
  var x0 = o.x - dx * (n - 1) / 2, yc = o.y, w = o.w || 2.6;
  function X(k){ return x0 + k * dx; } function Y(k){ return yc + (k % 2 === 0 ? a : -a); }
  ctx.save(); ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
  for (i = 0; i < n - 1; i++) S.draw.line(c, X(i), Y(i), X(i + 1), Y(i + 1), col, w);
  var s = (j % 2 === 0) ? 1 : -1, fx = X(j), fy = Y(j), R = P.red;
  if (o.branch != null){ var bj = o.branch, bs = (bj % 2 === 0) ? 1 : -1; S.draw.line(c, X(bj), Y(bj), X(bj), Y(bj) - bs * L * 0.8, col, w); }
  if (form === "ol"){ S.draw.line(c, fx, fy, fx, fy + s * L, col, w); C6.at(c, "OH", fx, fy + s * (L + 11), R); }
  if (form === "one"){ C6.bond(c, fx, fy, fx, fy + s * L, 2, R, w - 0.4); C6.at(c, "O", fx, fy + s * (L + 10), R); }
  if (form === "al" || form === "oic"){ C6.bond(c, fx, fy, fx - dx * 0.72, fy - L * 0.62, 2, R, w - 0.4); C6.at(c, "O", fx - dx * 0.72 - 3, fy - L * 0.62 - 10, R);
    if (form === "oic"){ S.draw.line(c, fx, fy, fx, fy + L, col, w); C6.at(c, "OH", fx, fy + L + 11, R); } else { S.draw.line(c, fx, fy, fx, fy + L * 0.62, "#9aa6b5", 1.6); C6.at(c, "H", fx, fy + L * 0.62 + 9, "#6b7686", 12); } }
  ctx.restore();
  return {X: X, Y: Y, fx: fx, fy: fy, s: s};
};
/* pastille « n H » : nombre de H portés par le carbone fonctionnel */
C6.hcount = function(c, x, y, nH, col){
  var ctx = c.ctx; ctx.save(); S.draw.rrect(c, x - 22, y - 10, 44, 20, 10); ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.fill(); ctx.strokeStyle = col || P.amber; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
  S.draw.text(c, nH + " H", x - 7, y, {size: 12, color: col || P.amber, weight: 800});
  for (var i = 0; i < 2; i++) S.draw.dot(c, x + 8 + i * 7, y, 2.6, i < nH ? (col || P.amber) : "#d6dce5");
};
})();
(function(){
function wrap(c, S, txt, x, y, maxW, opt){
  var ctx = c.ctx, size = opt.size || 13, words = String(txt).split(" "), line = "", lines = [], i;
  ctx.save(); ctx.font = (opt.weight || 700) + " " + size + "px " + (opt.math ? "'STIX Two Text', serif" : "Mulish, system-ui, sans-serif");
  for (i = 0; i < words.length; i++){ var t = line ? line + " " + words[i] : words[i]; if (ctx.measureText(t).width > maxW && line){ lines.push(line); line = words[i]; } else line = t; }
  lines.push(line); ctx.restore();
  lines.forEach(function(l, j){ S.draw.text(c, l, x, y + j * (size + 4), opt); });
  return lines.length;
}
var RAC = ["", "méth", "éth", "prop", "but", "pent", "hex", "hept"];
function sub(n){ return "<sub>" + n + "</sub>"; }
function canon(p, n){ return Math.min(p, n + 1 - p); }
/* description d'une molécule de la famille choisie */
function mol(fam, n, p){
  var m = {fam: fam, n: n, ok: true, msg: ""};
  if (fam === "alcane"){ m.nom = RAC[n] + "ane"; m.H = 2 * n + 2; m.O = 0; m.fn = "aucune (hydrocarbure saturé)"; m.cl = "—"; }
  if (fam === "alcool"){
    p = Math.max(1, Math.min(n, p)); m.p = p; var q = canon(p, n);
    m.nom = n <= 2 ? RAC[n] + "anol" : RAC[n] + "an-" + q + "-ol"; m.H = 2 * n + 2; m.O = 1; m.fn = "alcool (–OH)";
    m.cl = (p === 1 || p === n) ? "primaire (C–OH lié à 1 seul autre C)" : "secondaire (C–OH lié à 2 autres C)";
  }
  if (fam === "aldehyde"){ m.nom = RAC[n] + "anal"; m.H = 2 * n; m.O = 1; m.fn = "aldéhyde (–CHO, en bout de chaîne)"; m.cl = "—"; }
  if (fam === "cetone"){
    if (n < 3){ m.ok = false; m.msg = "Une cétone a besoin d'au moins 3 carbones : le C=O doit être entouré de deux C."; return m; }
    p = Math.max(2, Math.min(n - 1, p)); m.p = p; var q2 = canon(p, n);
    m.nom = n === 3 ? "propanone" : n === 4 ? "butanone" : RAC[n] + "an-" + q2 + "-one"; m.H = 2 * n; m.O = 1; m.fn = "cétone (C=O au milieu de la chaîne)"; m.cl = "—";
  }
  if (fam === "acide"){ m.nom = "acide " + RAC[n] + "anoïque"; m.H = 2 * n; m.O = 2; m.fn = "acide carboxylique (–COOH, en bout de chaîne)"; m.cl = "—"; }
  if (fam === "ester"){ m.nom = RAC[n] + "anoate de méthyle"; m.H = 2 * n + 2; m.O = 2; m.fn = "ester (–COO–)"; m.cl = "—"; }
  if (fam === "amine"){ p = Math.max(1, Math.min(n, p)); m.p = p; var q3 = canon(p, n); m.nom = n <= 2 ? RAC[n] + "anamine" : RAC[n] + "an-" + q3 + "-amine"; m.H = 2 * n + 3; m.O = 0; m.fn = "amine (–NH₂)"; m.cl = "—"; }
  if (fam === "amide"){ m.nom = RAC[n] + "anamide"; m.H = 2 * n + 1; m.O = 1; m.fn = "amide (–CONH₂, en bout de chaîne)"; m.cl = "—"; }
  m.formule = "C" + sub(n) + "H" + sub(m.H) + (m.O ? "O" + (m.O > 1 ? sub(m.O) : "") : "");
  m.M = 12 * n + m.H + 16 * m.O;
  return m;
}
/* ---------- reconnaître le groupe caractéristique : molécule 3D (refonte lot K, 13/12/2026) ---------- */
var FAM = {
  alcane:  {lab:"alcane",   grp:"aucun groupe",          gf:"C–C, C–H",  col:"#5f6b7a", suf:"-ane"},
  alcool:  {lab:"alcool",   grp:"groupe hydroxyle",      gf:"–OH",       col:"#1a5fa8", suf:"-ol"},
  aldehyde:{lab:"aldéhyde", grp:"groupe carbonyle",      gf:"–CHO",      col:"#b45309", suf:"-al"},
  cetone:  {lab:"cétone",   grp:"groupe carbonyle",      gf:"C=O",       col:"#6236c4", suf:"-one"},
  acide:   {lab:"acide",    grp:"groupe carboxyle",      gf:"–COOH",     col:"#0f7a5c", suf:"acide …-oïque"},
  ester:   {lab:"ester",    grp:"groupe ester",          gf:"–COO–",     col:"#a16207", suf:"…-oate de …-yle"},
  amine:   {lab:"amine",    grp:"groupe amino",          gf:"–NH₂",      col:"#0e7490", suf:"-amine"},
  amide:   {lab:"amide",    grp:"groupe amide",          gf:"–CONH₂",    col:"#be185d", suf:"-amide"}
};
var FAMK = ["alcane", "alcool", "aldehyde", "cetone", "acide", "ester", "amine", "amide"];
var MMC = {C:12.0, H:1.0, O:16.0, N:14.0};   /* masses molaires atomiques usuelles au lycée (g/mol) */
/* molécule 3D à chaîne linéaire : n carbones, famille, position p du groupe (chaîne numérotée de gauche à droite) */
function mol3(fam, n, p){
  var M3 = window.MOL3, A = [], B = [], k, i, dx = 1.258, dy = 0.888, Z = [0, 0, 1];
  function at(el, pp, g){ A.push({el:el, p:pp, g:!!g}); return A.length - 1; }
  function bd(a, b, o){ B.push({i:a, j:b, o:o || 1}); }
  var P = [];   /* positions de la chaîne, avec deux carbones virtuels aux bouts (prolongement du zigzag) */
  for (k = 0; k <= n + 1; k++) P.push([k * dx, k % 2 ? dy / 2 : -dy / 2, 0]);
  var cI = [null];
  for (k = 1; k <= n; k++) cI.push(at("C", P[k], false));
  for (k = 1; k < n; k++) bd(cI[k], cI[k + 1], 1);
  var TRI = fam === "aldehyde" || fam === "acide" || fam === "ester" || fam === "amide";
  var gC = TRI ? 1 : fam === "alcool" || fam === "cetone" || fam === "amine" ? p : 0;
  function tet3(u){ var e1 = M3.nrm(M3.cross(u, Math.abs(u[2]) < 0.9 ? Z : [1, 0, 0])), e2 = M3.cross(u, e1), out = [];
    [0, 2.094, 4.189].forEach(function(ph){ out.push(M3.add(M3.mul(u, -1 / 3), M3.mul(M3.add(M3.mul(e1, Math.cos(ph)), M3.mul(e2, Math.sin(ph))), Math.sqrt(8) / 3))); }); return out; }
  for (k = 1; k <= n; k++){
    var e1 = M3.nrm(M3.sub(P[k - 1], P[k])), e2 = M3.nrm(M3.sub(P[k + 1], P[k])), c = cI[k], tt = M3.tet2(e1, e2), bis = M3.nrm(M3.mul(M3.add(e1, e2), -1));
    var slots = [];   /* directions libres : bout(s) de chaîne puis dessus / dessous */
    if (k === 1) slots.push(e1);
    if (k === n) slots.push(e2);
    var isG = k === gC;
    if (isG && TRI){
      /* carbone trigonal en bout de chaîne : O double dans le plan, H ou OH dans le prolongement */
      var dO = M3.nrm(M3.add(M3.mul(bis, 1), M3.mul(e1, 0.15))), dX = M3.nrm(M3.add(e1, M3.mul(bis, -0.35)));
      if (n === 1){ dO = [0.5, 0.866, 0]; dX = [-1, 0, 0]; }
      var o1 = at("O", M3.add(P[k], M3.mul(dO, 1.22)), true); bd(c, o1, 2); A[c].g = true;
      if (fam === "aldehyde"){ var h1 = at("H", M3.add(P[k], M3.mul(dX, 1.10)), true); bd(c, h1); }
      else if (fam === "amide"){ var np = M3.add(P[k], M3.mul(dX, 1.35)), ni = at("N", np, true); bd(c, ni);
        var uA = M3.mul(dX, -1), wA = M3.nrm(M3.sub(dO, M3.mul(uA, M3.dot(dO, uA))));
        [1, -1].forEach(function(sg){ var hdA = M3.add(M3.mul(uA, Math.cos(2.09)), M3.mul(wA, sg * Math.sin(2.09))), hA = at("H", M3.add(np, M3.mul(hdA, 1.01)), true); bd(ni, hA); }); }
      else { var o2p = M3.add(P[k], M3.mul(dX, 1.34)), o2 = at("O", o2p, true); bd(c, o2);
        var uu = M3.mul(dX, -1), ww = M3.nrm(M3.sub(dO, M3.mul(uu, M3.dot(dO, uu)))), hd = M3.add(M3.mul(uu, Math.cos(1.85)), M3.mul(ww, Math.sin(1.85)));
        if (fam === "acide"){ var h2 = at("H", M3.add(o2p, M3.mul(hd, 0.96)), true); bd(o2, h2); }
        else { var mp = M3.add(o2p, M3.mul(hd, 1.43)), mc = at("C", mp, false); bd(o2, mc); tet3(M3.mul(hd, -1)).forEach(function(dh){ var hm = at("H", M3.add(mp, M3.mul(dh, 1.09)), false); bd(mc, hm); }); } }
      if (k === n && n > 1){}   /* n = 1 non utilisé */
      continue;
    }
    if (isG && fam === "cetone"){ var o3 = at("O", M3.add(P[k], M3.mul(bis, 1.22)), true); bd(c, o3, 2); A[c].g = true; continue; }
    slots = slots.concat(tt);
    var used = 0;
    if (isG && fam === "amine"){
      var dn = tt[0], npp = M3.add(P[k], M3.mul(dn, 1.47)), nI = at("N", npp, true); bd(c, nI);
      var cand = tet3(M3.mul(dn, -1)).map(function(dh){ var hp = M3.add(npp, M3.mul(dh, 1.01)), m = 99; A.forEach(function(a2, ai){ if (a2.el === "C") m = Math.min(m, M3.len(M3.sub(a2.p, hp))); }); return {p:hp, m:m}; }).sort(function(u1, u2){ return u2.m - u1.m; });
      [0, 1].forEach(function(q){ var hN = at("H", cand[q].p, true); bd(nI, hN); });
      slots = slots.filter(function(s2){ return s2 !== dn; });
    }
    if (isG && fam === "alcool"){
      var dd = tt[0], op = M3.add(P[k], M3.mul(dd, 1.43)), oi = at("O", op, true); bd(c, oi);
      var pp2 = M3.nrm(M3.cross(dd, Z)); if (M3.len(M3.cross(dd, Z)) < 1e-3) pp2 = [1, 0, 0];
      var best = null, bdist = -1;
      [pp2, M3.mul(pp2, -1)].forEach(function(q){ var hp = M3.add(op, M3.mul(M3.nrm(M3.add(M3.mul(dd, 0.33), M3.mul(q, 0.94))), 0.96)), m = 99; A.forEach(function(a2, ai){ if (ai !== oi && a2.el === "C"){ m = Math.min(m, M3.len(M3.sub(a2.p, hp))); } }); if (m > bdist){ bdist = m; best = hp; } });
      var hi = at("H", best, true); bd(oi, hi);
      slots = slots.filter(function(s){ return s !== dd; }); used = 0;
    }
    for (i = used; i < slots.length; i++){ var hh = at("H", M3.add(P[k], M3.mul(slots[i], 1.09)), false); bd(c, hh); }
  }
  M3.center(A);
  var cnt = {C:0, H:0, O:0, N:0}; A.forEach(function(a2){ cnt[a2.el]++; });
  return {atoms:A, bonds:B, cI:cI, cnt:cnt, M:cnt.C * MMC.C + cnt.H * MMC.H + cnt.O * MMC.O + cnt.N * MMC.N};
}
SFA.sim({
  id: "c6-c01-reconnaitre", ch: "c01", tag: "Classique",
  titre: "Reconnaître et nommer le groupe fonctionnel",
  resume: "Une molécule en 3D qu'on fait tourner : son groupe caractéristique est cerclé, la famille, le nom et la formule brute s'affichent.",
  but: "Fais tourner la molécule à la souris. Choisis la famille (boutons ou étiquettes sous la molécule), le nombre de carbones et la position du groupe. Repère le groupe caractéristique cerclé, la numérotation de la chaîne et le lien avec la formule topologique.",
  aRetenir: "Le groupe caractéristique donne la famille et le suffixe du nom : hydroxyle –OH (alcool, -ol), carbonyle C=O en bout de chaîne –CHO (aldéhyde, -al) ou au milieu (cétone, -one), carboxyle –COOH (acide carboxylique, acide …-oïque), ester –COO– (…-oate de …-yle), amino –NH₂ (amine, -amine), amide –CONH₂ (amide, -amide). On numérote la chaîne pour que le carbone du groupe ait le plus petit numéro. Un alcool est primaire si le carbone qui porte –OH est lié à un seul autre carbone, secondaire s'il est lié à deux.",
  piege: "Le –OH d'un alcool n'est pas l'ion hydroxyde HO⁻ : l'alcool est une molécule neutre. Un aldéhyde a toujours son C=O en bout de chaîne (le carbone porte un H), une cétone jamais. Dans la formule topologique, les atomes de carbone et les H qu'ils portent ne sont pas écrits : la molécule 3D les montre tous.",
  build: function(k, S){
    var D = LABC, M3 = MOL3, c = k.canvas(560, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 330 + 10 + 86 + 10 + 96 + 10 : 10 + 64 + 10 + 420 + 10 + 104 + 10; });
    function stop(){ demo.stop(); }
    var fam = k.seg("Famille", [["alcane","Alcane"],["alcool","Alcool"],["aldehyde","Aldéhyde"],["cetone","Cétone"],["acide","Acide"],["ester","Ester"],["amine","Amine"],["amide","Amide"]], "alcool", function(){ stop(); fix(); });
    var nn = k.slider("Carbones dans la chaîne", 2, 7, 1, 4, "", function(){ stop(); fix(); });
    var pp = k.slider("Position du groupe (alcool, cétone, amine)", 1, 7, 1, 2, "", function(){ stop(); fix(); });
    var hs = k.toggle("Montrer les atomes d'hydrogène", true, stop);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["Nom", "Groupe caractéristique", "Formule brute", "Masse molaire", "Classe (alcool)"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, v:{a:-0.55, b:0.32}, a0:-0.25, ph:-0.4, drag:null, idle:9, hint:true, key:"", mol:null, sw:0}, G = {};
    var DEMO = [["alcool", 4, 2], ["aldehyde", 4, 1], ["cetone", 4, 2], ["acide", 4, 1], ["ester", 3, 1], ["amine", 4, 2], ["amide", 3, 1], ["alcane", 4, 1]];
    /* garde des réglages cohérents : cétone ≥ 3 carbones, position dans la chaîne */
    var msg = "";
    function fix(){
      msg = "";
      var f = fam.value;
      if (f === "cetone" && nn.value < 3){ nn.set(3); msg = "Une cétone a besoin d'au moins 3 carbones (le C=O est entre deux C) : chaîne passée à 3 carbones."; }
      if (pp.value > nn.value){ pp.set(nn.value); }
      if (f === "cetone"){ if (pp.value < 2) pp.set(2); if (pp.value > nn.value - 1) pp.set(nn.value - 1); }
    }
    c.pointer(function(type, pt){
      if (type === "move"){ var onChip = G.chips && G.chips.some(function(q){ return pt.x > q.x && pt.x < q.x + q.w && pt.y > q.y && pt.y < q.y + q.h; }); c.cv.style.cursor = onChip ? "pointer" : (pt.y > G.my && pt.y < G.my + G.mh ? "grab" : "default"); return; }
      if (type === "down"){
        var hit = G.chips && G.chips.filter(function(q){ return pt.x > q.x && pt.x < q.x + q.w && pt.y > q.y && pt.y < q.y + q.h; })[0];
        if (hit){ stop(); fam.set(hit.k); fix(); render(); return; }
        if (pt.y > G.my && pt.y < G.my + G.mh){ st.drag = {x:pt.x, y:pt.y}; st.hint = false; c.cv.style.cursor = "grabbing"; }
      }
      if (type === "drag" && st.drag){ st.v.a += (pt.x - st.drag.x) * 0.012; st.v.b = D.clamp(st.v.b + (pt.y - st.drag.y) * 0.012, -1.4, 1.4); st.drag = {x:pt.x, y:pt.y}; st.idle = 0; render(); }
      if (type === "up"){ st.drag = null; c.cv.style.cursor = "default"; }
    });
    function name(f, n, p){ var m = mol(f, n, p); return m; }
    /* formule topologique : zigzag, groupe en couleur */
    function skel(ctx, f, n, p, x, y, w, h, col){
      var dxs = Math.min(30, (w - 50) / Math.max(1, n - 1 + (f === "aldehyde" || f === "acide" || f === "amide" ? 0.8 : f === "ester" ? 1.6 : 0))), a = Math.min(11, h * 0.12), x0 = x + w / 2 - dxs * (n - 1) / 2 + (f === "aldehyde" || f === "acide" || f === "amide" ? dxs * 0.4 : f === "ester" ? dxs * 0.8 : 0), yc = y + h / 2 + (f === "alcool" || f === "cetone" || f === "amine" ? ((p - 1) % 2 ? 14 : -14) : -2);
      function X(i){ return x0 + i * dxs; } function Y(i){ return yc + (i % 2 ? -a : a); }
      var pts = []; for (var i = 0; i < n; i++) pts.push([X(i), Y(i)]);
      D.line(ctx, pts, D.INK, 2.4);
      var gx, gy, s;
      if (f === "alcool" || f === "cetone" || f === "amine"){ var j = p - 1; s = j % 2 ? -1 : 1; gx = X(j); gy = Y(j);
        if (f === "alcool" || f === "amine"){ D.line(ctx, [[gx, gy], [gx, gy + s * 18]], col, 2.4); D.T(ctx, f === "amine" ? "NH_2" : "OH", gx, gy + s * 27, {s:13, w:800, c:f === "amine" ? D.BLUE : D.RED}); }
        else { D.line(ctx, [[gx - 2.5, gy], [gx - 2.5, gy + s * 18]], col, 2); D.line(ctx, [[gx + 2.5, gy], [gx + 2.5, gy + s * 18]], col, 2); D.T(ctx, "O", gx, gy + s * 27, {s:13, w:800, c:D.RED}); } }
      if (f === "aldehyde" || f === "acide" || f === "amide" || f === "ester"){ gx = X(0); gy = Y(0); var ox = gx - dxs * 0.75, oy = gy - 16;
        var ux = (ox - gx), uy = (oy - gy), ul = Math.hypot(ux, uy), nx = -uy / ul * 2.5, ny = ux / ul * 2.5;
        D.line(ctx, [[gx + nx, gy + ny], [ox + nx, oy + ny]], col, 2); D.line(ctx, [[gx - nx, gy - ny], [ox - nx, oy - ny]], col, 2); D.T(ctx, "O", ox - 6, oy - 7, {s:13, w:800, c:D.RED});
        if (f === "acide"){ D.line(ctx, [[gx, gy], [gx - dxs * 0.75, gy + 16]], col, 2.4); D.T(ctx, "OH", gx - dxs * 0.75 - 12, gy + 22, {s:13, w:800, c:D.RED}); }
        else if (f === "amide"){ D.line(ctx, [[gx, gy], [gx - dxs * 0.75, gy + 16]], col, 2.4); D.T(ctx, "NH_2", gx - dxs * 0.75 - 14, gy + 23, {s:13, w:800, c:D.BLUE}); }
        else if (f === "ester"){ var eox = gx - dxs * 0.75, eoy = gy + 16; D.line(ctx, [[gx, gy], [eox + 4, eoy - 3]], col, 2.4); D.T(ctx, "O", eox, eoy + 2, {s:13, w:800, c:D.RED}); D.line(ctx, [[eox - 6, eoy - 2], [eox - dxs * 0.75, eoy - 14]], D.INK, 2.4); }
        else { D.line(ctx, [[gx, gy], [gx - dxs * 0.6, gy + 13]], "#9aa6b5", 1.6); D.T(ctx, "H", gx - dxs * 0.6 - 7, gy + 17, {s:12, w:700, c:D.MUT}); } }
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var f = fam.value, n = nn.value, p = pp.value, F = FAM[f], info = name(f, n, p);
      var key = f + n + "_" + p; if (key !== st.key){ st.key = key; st.mol = mol3(f, n, p); st.sw = 0;
        /* vue de départ : le groupe caractéristique tourné vers l'élève, un peu de biais */
        var gg = [0, 0, 0], gk = 0; st.mol.atoms.forEach(function(a2){ if (a2.g){ gg = M3.add(gg, a2.p); gk++; } });
        if (gk){ gg = M3.mul(gg, 1 / gk); var aa = Math.atan2(-gg[0], gg[2]) + (gg[0] > 0 ? -0.55 : 0.55); while (aa - st.v.a > Math.PI) aa -= 2 * Math.PI; while (aa - st.v.a < -Math.PI) aa += 2 * Math.PI; st.a0 = aa; st.ph = 0; } }
      var mo = st.mol, showH = hs.value;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, nm = info.ok ? info.nom : "—";
      var brute = "C_{" + mo.cnt.C + "}H_{" + mo.cnt.H + "}" + (mo.cnt.N ? "N" + (mo.cnt.N > 1 ? "_{" + mo.cnt.N + "}" : "") : "") + (mo.cnt.O ? "O" + (mo.cnt.O > 1 ? "_{" + mo.cnt.O + "}" : "") : "");
      var small = F.lab + (f === "alcane" ? " · aucun groupe caractéristique" : " · " + F.grp + " " + F.gf) + (mob ? "" : " · " + brute + " · M = " + S.fmt(mo.M, 1) + " g/mol");
      D.head(ctx, 10, 10, W - 20, ch, nm, small, {bs:mob ? 21 : 25, ss:mob ? 11.5 : 13});
      var cls = f === "alcool" ? (p === 1 || p === n ? "alcool primaire" : "alcool secondaire") : "";
      var rt = mob ? brute : cls;
      if (rt && D.tw(ctx, nm, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:F.col});
      /* ---- molécule ---- */
      var my = 10 + ch + 10, mh = mob ? 330 : 420; G.my = my; G.mh = mh;
      D.card(ctx, 10, my, W - 20, mh, {fill:"rgba(255,255,255,.92)"});
      var vis = mo.atoms.map(function(a2){ return showH || a2.el !== "H"; });
      var A2 = [], map = [], B2 = [];
      var rev = (f === "alcool" || f === "cetone" || f === "amine") && (n + 1 - p) < p, cnum = {};
      for (i = 1; i <= n; i++) cnum[mo.cI[i]] = String(rev ? n + 1 - i : i);
      mo.atoms.forEach(function(a2, ai){ if (!vis[ai]) return; map[ai] = A2.length; A2.push({el:a2.el, p:a2.p, lab:cnum[ai]}); });
      mo.bonds.forEach(function(b){ if (map[b.i] != null && map[b.j] != null) B2.push({i:map[b.i], j:map[b.j], o:b.o}); });
      var ext = M3.extent(mo.atoms), sc = Math.min((W - 44) / (2 * ext), (mh - 24) / (2 * ext * 0.72), 92), cx = W / 2, cy = my + mh / 2 + 4;
      st.sw = Math.min(1, st.sw + 0.08);
      var pr;
      ctx.save(); ctx.beginPath(); ctx.rect(10, my, W - 20, mh); ctx.clip();
      D.raw(ctx, function(){ pr = M3.draw(ctx, A2, B2, st.v, {sc:sc, cx:cx, cy:cy, night:dk, alpha:0.35 + 0.65 * st.sw}); });
      /* un seul anneau autour du groupe caractéristique */
      if (f !== "alcane"){ var gq = [], gcx = 0, gcy = 0, nHeavy = 0; mo.atoms.forEach(function(a2){ if (a2.g && a2.el !== "H") nHeavy++; }); mo.atoms.forEach(function(a2, ai){ if (a2.g && map[ai] != null && (a2.el !== "H" || nHeavy <= 1)){ gq.push(pr[map[ai]]); gcx += pr[map[ai]].x; gcy += pr[map[ai]].y; } });
        var triF = f === "aldehyde" || f === "acide" || f === "ester" || f === "amide";
        if (triF){ gq = []; mo.atoms.forEach(function(a2, ai){ if (a2.g && map[ai] != null) gq.push(pr[map[ai]]); }); var c1 = map[mo.cI[1]]; if (c1 != null){ gcx = pr[c1].x * gq.length; gcy = pr[c1].y * gq.length; } }
        if (gq.length){ gcx /= gq.length; gcy /= gq.length; var gr = 0; gq.forEach(function(q){ gr = Math.max(gr, Math.hypot(q.x - gcx, q.y - gcy) + q.r); });
          ctx.save(); ctx.strokeStyle = dk ? D.nhex(F.col) : F.col; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(gcx, gcy, Math.min(gr + (triF ? 6 : nHeavy <= 1 ? 7 : 12), mh * 0.45), 0, 6.2832); ctx.stroke(); ctx.restore(); } }
      ctx.restore();
      /* numéros des carbones (dans les boules) : sens qui donne le plus petit numéro au groupe */
      /* étiquette du groupe */
      if (f !== "alcane"){
        var gx = 0, gy = 0, gn = 0; mo.atoms.forEach(function(a2, ai){ if (a2.g && map[ai] != null && (a2.el !== "C")){ gx += pr[map[ai]].x; gy += pr[map[ai]].y; gn++; } });
        if (gn){ gx /= gn; gy /= gn;
          var lab = F.grp + " " + F.gf, lw = D.tagW(ctx, lab, {s:12}), tx = D.clamp(gx < W / 2 ? gx - 40 : gx + 40, 20 + lw / 2, W - 20 - lw / 2), ty = my + mh - 20;
          if (Math.abs(ty - gy) < 30) ty = Math.max(my + 22, gy - 46);
          D.line(ctx, [[gx, gy], [tx, ty]], F.col, 1.4, [3, 3]);
          D.tag(ctx, lab, tx, ty, {s:12, c:F.col}); }
      }
      if (st.hint) D.T(ctx, mob ? "↻ fais-la tourner" : "↻ fais tourner la molécule", W - 24, my + 16, {s:mob ? 11 : 12.5, w:700, c:D.MUT, a:"right"});
      /* ---- formule topologique et familles ---- */
      var by = my + mh + 10;
      G.chips = [];
      function chips(x, y, w, h, cols){
        var rows = Math.ceil(FAMK.length / cols), cw = (w - (cols - 1) * 8) / cols, chh = (h - (rows - 1) * 8) / rows;
        FAMK.forEach(function(kk, j){ var r = Math.floor(j / cols), cc = j % cols, xx = x + cc * (cw + 8) + (r === rows - 1 && FAMK.length % cols ? (cols - FAMK.length % cols) * (cw + 8) / 2 : 0), yy = y + r * (chh + 8), on = kk === f, Fk = FAM[kk];
          D.raw(ctx, function(){ D.rr(ctx, xx, yy, cw, chh, 9); ctx.fillStyle = on ? (dk ? D.rgba(D.nhex(Fk.col), 0.22) : D.rgba(Fk.col, 0.1)) : (dk ? "#1b2a42" : "#f4f6f9"); ctx.fill(); ctx.strokeStyle = on ? (dk ? D.nhex(Fk.col) : Fk.col) : (dk ? "rgba(150,180,230,.2)" : "rgba(15,27,45,.12)"); ctx.lineWidth = on ? 2 : 1; ctx.stroke(); });
          D.T(ctx, Fk.lab, xx + cw / 2, yy + chh * 0.36, {s:mob ? 11.5 : 12.5, w:800, c:on ? Fk.col : D.INK});
          D.T(ctx, Fk.gf, xx + cw / 2, yy + chh * 0.72, {s:11, w:700, c:on ? Fk.col : D.MUT});
          G.chips.push({x:xx, y:yy, w:cw, h:chh, k:kk}); });
      }
      if (!mob){
        var lw2 = Math.round((W - 20) * 0.46);
        D.card(ctx, 10, by, lw2, 104); D.card(ctx, 20 + lw2, by, W - 30 - lw2, 104);
        D.T(ctx, "formule topologique", 24, by + 15, {s:12, w:800, c:D.MUT, a:"left"});
        if (info.ok) skel(ctx, f, n, p, 10, by + 20, lw2, 78, F.col);
        chips(30 + lw2, by + 8, W - 50 - lw2, 88, 4);
      } else {
        D.card(ctx, 10, by, W - 20, 86);
        D.T(ctx, "formule topologique", 22, by + 14, {s:11, w:800, c:D.MUT, a:"left"});
        if (info.ok) skel(ctx, f, n, p, 10 + W * 0.1, by + 22, W - 20 - W * 0.1, 60, F.col);
        var cy2 = by + 86 + 10; D.card(ctx, 10, cy2, W - 20, 96);
        chips(16, cy2 + 6, W - 32, 84, 4);
      }
      /* ---- lectures ---- */
      ro.set(0, nm); ro.set(1, f === "alcane" ? "aucun" : F.grp + " " + F.gf);
      ro.set(2, "C<sub>" + mo.cnt.C + "</sub>H<sub>" + mo.cnt.H + "</sub>" + (mo.cnt.N ? "N" : "") + (mo.cnt.O ? "O" + (mo.cnt.O > 1 ? "<sub>" + mo.cnt.O + "</sub>" : "") : ""));
      ro.set(3, S.fmt(mo.M, 1) + " g/mol"); ro.set(4, f === "alcool" ? (p === 1 || p === n ? "primaire (C–OH lié à 1 seul C)" : "secondaire (C–OH lié à 2 C)") : "—");
      var why = f === "alcane" ? "Pas de groupe caractéristique : seulement des liaisons C–C et C–H. Nom en -ane." :
        f === "alcool" ? "Le groupe hydroxyle –OH est porté par le carbone " + Math.min(p, n + 1 - p) + " : on numérote la chaîne pour lui donner le plus petit numéro. Suffixe -ol." :
        f === "amine" ? "Le groupe amino –NH₂ est porté par le carbone " + Math.min(p, n + 1 - p) + " : on numérote la chaîne pour lui donner le plus petit numéro. Suffixe -amine." :
        f === "amide" ? "Le groupe amide –CONH₂ est en bout de chaîne : le carbone 1 porte =O et –NH₂. Suffixe -amide." :
        f === "ester" ? "Le groupe ester –COO– relie deux chaînes : la partie « acide » (" + n + " C, avec le C=O) donne « …-oate », la partie « alcool » (ici CH₃) donne « de méthyle »." :
        f === "aldehyde" ? "Le groupe carbonyle est en bout de chaîne : le carbone 1 porte le O (liaison double) et un H. Suffixe -al." :
        f === "cetone" ? "Le groupe carbonyle C=O est au milieu de la chaîne (carbone " + Math.min(p, n + 1 - p) + ", entre deux carbones). Suffixe -one." :
        "Le groupe carboxyle –COOH est en bout de chaîne : le carbone 1 porte =O et –OH. Nom : acide …-oïque.";
      nt.set((msg ? msg + " " : "") + why, msg ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.idle += dt;
      if (!st.drag && st.idle > 2.5){ st.ph += dt * 0.5; var ta = st.a0 + 0.4 * Math.sin(st.ph); st.v.a += (ta - st.v.a) * Math.min(1, dt * 1.5); st.v.b += (0.32 - st.v.b) * Math.min(1, dt * 0.8); }
      if (demo.on){ st.dt += dt; var j = Math.floor(st.dt / 4.5) % DEMO.length, d0 = DEMO[j];
        if (fam.value !== d0[0] || nn.value !== d0[1] || pp.value !== d0[2]){ fam.set(d0[0]); nn.set(d0[1]); pp.set(d0[2]); msg = ""; } }
      render();
    });
    lp.play();
  }
});

/* ---------- oxydation ménagée ---------- */
var ALC = [
  {nom: "éthanol", cl: "I", ald: "éthanal", cet: null, ac: "acide éthanoïque", f: "C<sub>2</sub>H<sub>6</sub>O"},
  {nom: "propan-1-ol", cl: "I", ald: "propanal", cet: null, ac: "acide propanoïque", f: "C<sub>3</sub>H<sub>8</sub>O"},
  {nom: "butan-1-ol", cl: "I", ald: "butanal", cet: null, ac: "acide butanoïque", f: "C<sub>4</sub>H<sub>10</sub>O"},
  {nom: "propan-2-ol", cl: "II", ald: null, cet: "propanone", ac: null, f: "C<sub>3</sub>H<sub>8</sub>O"},
  {nom: "butan-2-ol", cl: "II", ald: null, cet: "butanone", ac: null, f: "C<sub>4</sub>H<sub>10</sub>O"},
  {nom: "2-méthylpropan-2-ol", cl: "III", ald: null, cet: null, ac: null, f: "C<sub>4</sub>H<sub>10</sub>O"}
];
SFA.sim({
  id: "c6-c01-oxydation", ch: "c01", tag: "Classique",
  titre: "Oxydation ménagée d'un alcool",
  resume: "Primaire, secondaire ou tertiaire ? Défaut ou excès d'oxydant ? Regarde le ballon virer et le carbone perdre ses H.",
  but: "Choisis l'alcool, l'oxydant et les conditions, puis lance la réaction (ou fais glisser le curseur, ou la barre de composition) : suis la couleur du ballon, les espèces présentes et le nombre de H du carbone fonctionnel.",
  aRetenir: "Alcool primaire : aldéhyde (si on l'arrête, par exemple en le distillant) puis acide carboxylique (oxydant en excès, reflux). Alcool secondaire : cétone, et elle s'arrête là. Alcool tertiaire : pas d'oxydation ménagée. Le dichromate passe de l'orange (Cr₂O₇²⁻) au vert (Cr³⁺).",
  piege: "Un alcool secondaire ne donne jamais d'acide en oxydation ménagée, et un alcool tertiaire ne réagit pas du tout : pour qu'il y ait oxydation, le carbone qui porte le –OH doit porter au moins un H.",
  build: function(k, S){
    var c = k.canvas(500), P = S.draw.palette, H = window.C6;
    var ALC = [
      {nom: "éthanol", cl: "I", n: 2, p: 1, ald: "éthanal", cet: null, ac: "acide éthanoïque"},
      {nom: "propan-1-ol", cl: "I", n: 3, p: 1, ald: "propanal", cet: null, ac: "acide propanoïque"},
      {nom: "butan-1-ol", cl: "I", n: 4, p: 1, ald: "butanal", cet: null, ac: "acide butanoïque"},
      {nom: "propan-2-ol", cl: "II", n: 3, p: 2, ald: null, cet: "propanone", ac: null},
      {nom: "butan-2-ol", cl: "II", n: 4, p: 2, ald: null, cet: "butanone", ac: null},
      {nom: "2-méthylpropan-2-ol", cl: "III", n: 3, p: 2, ald: null, cet: null, ac: null, br: 1}
    ];
    var al = k.select("Alcool", ALC.map(function(a, i){ return [i, a.nom + " (" + a.cl + ")"]; }), 0);
    var ox = k.seg("Oxydant (en milieu acide)", [["cr", "Dichromate"], ["mn", "Permanganate"]], "cr");
    var cond = k.seg("Conditions", [["def", "Oxydant en défaut · distillation"], ["exc", "Oxydant en excès · reflux"]], "def");
    var av = k.slider("Avancement de la réaction", 0, 100, 1, 0, "%");
    var go = false, tt = 0;
    var anim = k.loop(function(dt, t){ tt = t; if (go){ var v = av.value + dt * 16; if (v >= 100){ v = 100; go = false; } av.set(v); } k.redraw(); if (!go && t > 0.2 && !run) anim.pause(); });
    var run = false;
    k.button("▶ Lancer la réaction", function(){ if (av.value >= 100) av.set(0); go = true; run = true; anim.play(); setTimeout(function(){ run = false; }, 100); }, true);
    k.button("↺ Recommencer", function(){ go = false; av.set(0); });
    var ro = k.readouts(["Produit présent", "Couleur du ballon", "Test à la liqueur de Fehling"]);
    var nt = k.note("", "ok");
    var geo = {};
    c.pointer(function(type, p){ if (type === "move" || type === "up") return; if (p.y > geo.by - 8 && p.y < geo.by + 30 && p.x > geo.bx - 6 && p.x < geo.bx + geo.bw + 6){ go = false; av.set(Math.round(Math.max(0, Math.min(1, (p.x - geo.bx) / geo.bw)) * 100)); k.redraw(); } });
    function mixa(c1, c2, t){ return [0, 1, 2].map(function(i){ return Math.round(c1[i] + (c2[i] - c1[i]) * t); }); }
    function card(x, y, w, h, form, name, a, A, nH, on){
      var ctx = c.ctx; ctx.save(); ctx.globalAlpha = 0.45 + 0.55 * a;
      S.draw.panel(c, x, y, w, h, {stroke: on ? P.green : "#e3e7ed", shadow: on});
      if (on){ ctx.strokeStyle = P.green; ctx.lineWidth = 2.2; S.draw.rrect(c, x, y, w, h, 9); ctx.stroke(); }
      ctx.restore();
      var dx = Math.min(34, (w - 56) / Math.max(1, A.n - 1));
      H.skel(c, {n: A.n, p: A.p, form: form, x: x + w / 2, y: y + h * 0.40, dx: dx, alpha: 0.35 + 0.65 * a, branch: A.br});
      S.draw.text(c, name, x + w / 2, y + h - 11, {size: 12, color: P.ink, weight: 800});
      if (nH != null) H.hcount(c, x + w - 34, y + 18, nH, on ? P.green : P.amber);
    }
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eaf0f6"});
      var A = ALC[al.value], t = av.value / 100, ctx = c.ctx, small = c.W < 560, cr = ox.value === "cr";
      var react = A.cl !== "III", exc = cond.value === "exc";
      /* composition : alcool / carbonylé / acide */
      var fa = 1, fc = 0, fz = 0;
      if (react){
        if (A.cl === "II" || !exc){ fa = 1 - t; fc = t; }
        else if (t < 0.5){ fa = 1 - 2 * t; fc = 2 * t; } else { fc = 2 - 2 * t; fz = 2 * t - 1; }
      }
      var carb = A.cl === "I" ? A.ald : A.cet, cur = fz > fc && fz > fa ? "ac" : fc > fa && fc >= fz ? "carb" : "alc";
      /* ---------- ballon ---------- */
      var sw = c.W, sh = 280;
      var c0 = cr ? [237, 128, 22] : [128, 24, 160], c1 = cr ? [64, 150, 96] : [244, 238, 240];
      var rt = react ? Math.min(1, t * 1.15) : 0, col = mixa(c0, c1, rt);
      var fw = 104, fh = 118, fx = sw * 0.30, fy = sh - 202;
      /* chauffe-ballon + flamme */
      S.draw.rrect(c, fx - 10, fy + fh + 6, fw + 20, 22, 5); ctx.fillStyle = "#56627a"; ctx.fill();
      if (go || (t > 0 && t < 1)){ for (var q = 0; q < 5; q++){ var fl = 6 + 5 * Math.sin(tt * 11 + q * 1.7); ctx.fillStyle = q % 2 ? "rgba(255,170,40,.9)" : "rgba(255,110,30,.85)"; ctx.beginPath(); ctx.ellipse(fx + 14 + q * (fw - 28) / 4, fy + fh + 6, 4.5, fl, 0, 0, 7); ctx.fill(); } }
      /* condenseur / distillation */
      var nx = fx + fw / 2, ny = fy + fh * 0.32 - 2;
      if (exc){
        S.draw.rrect(c, nx - 14, ny - 108, 28, 108, 5); ctx.fillStyle = "rgba(120,190,235,.35)"; ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
        S.draw.line(c, nx, ny - 100, nx, ny, "rgba(255,255,255,.8)", 5);
        S.draw.text(c, "réfrigérant à reflux", nx + 22, ny - 90, {size: 11, color: P.grey, align: "left"});
        S.draw.text(c, "↑ eau", nx - 20, ny - 58, {size: 10, color: P.teal, align: "right"});
        if (go) for (var d = 0; d < 3; d++){ var u = ((tt * 0.8 + d / 3) % 1); S.draw.dot(c, nx + Math.sin(d * 3) * 3, ny - 100 + u * 96, 2.6, "rgba(90,140,200,.8)"); }
      } else {
        var rx = Math.min(sw - 44, nx + 120);
        ctx.save(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 9; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(nx, ny); ctx.lineTo(nx, ny - 70); ctx.lineTo(rx, ny - 40); ctx.lineTo(rx, ny + 6); ctx.stroke();
        ctx.strokeStyle = "rgba(235,242,250,.95)"; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
        S.draw.text(c, "distillation", nx + 8, ny - 80, {size: 11, color: P.grey, align: "left"});
        /* éprouvette réceptrice : aldéhyde / cétone distillé */
        var rcol = react && fc > 0.02 ? [200, 215, 235] : [235, 240, 246];
        H.glass(c, "tube", rx - 15, ny + 4, 30, 78, {level: Math.min(0.9, 0.04 + fc * 0.7 * (react ? 1 : 0)), color: rcol, alpha: 0.7, shine: true});
        S.draw.text(c, "distillat", rx, ny + 96, {size: 11, color: P.grey});
        if (go && fc > 0.02 && fc < 0.98) S.draw.dot(c, rx, ny + 2 + ((tt * 2) % 1) * 16, 2.4, "rgba(90,140,200,.9)");
      }
      H.glass(c, "flask", fx, fy, fw, fh, {level: 0.62, color: col, alpha: 0.85, shine: true,
        inside: function(top){ if (go){ for (var b = 0; b < 9; b++){ var u = (tt * 0.7 + H.rnd(b, 1)) % 1; S.draw.dot(c, fx + 14 + H.rnd(b, 2) * (fw - 28) + Math.sin(tt * 4 + b) * 3, fy + fh - 8 - u * (fy + fh - top), 2 + H.rnd(b, 3) * 2, "rgba(255,255,255,.55)"); } } }});
      S.draw.label(c, (cr ? "Cr₂O₇²⁻" : "MnO₄⁻") + " + H⁺ + " + A.nom, 14, 18, {color: cr ? P.amber : P.violet, align: "left"});
      /* barre de composition (cliquable) */
      var bx = 22, bw = c.W - 44, by = sh - 22;
      geo.bx = bx; geo.bw = bw; geo.by = by;
      var segs = [[fa, P.amber, "alcool"], [fc, P.teal, A.cl === "II" ? "cétone" : "aldéhyde"], [fz, P.red, "acide"]], xx = bx;
      ctx.save(); S.draw.rrect(c, bx, by, bw, 16, 8); ctx.clip(); ctx.fillStyle = "#e3e7ed"; ctx.fillRect(bx, by, bw, 16);
      segs.forEach(function(sg){ ctx.fillStyle = sg[1]; ctx.fillRect(xx, by, bw * sg[0], 16); xx += bw * sg[0]; }); ctx.restore();
      var hx = bx + bw * t; S.draw.dot(c, hx, by + 8, 9, "#fff"); S.draw.dot(c, hx, by + 8, 6, P.acc);
      S.draw.text(c, "composition du ballon · glisse le point", bx, by - 10, {size: 11, color: P.grey, align: "left"});
      /* ---------- molécules ---------- */
      var mx = 10, my = sh + 6, mw = c.W - 20, gapx = 24, cw = (mw - 2 * gapx) / 3, chh = 130, y1 = my + 26;
      var xs = [mx, mx + cw + gapx, mx + 2 * (cw + gapx)], ym = y1 + chh / 2;
      S.draw.text(c, A.cl === "I" ? "Alcool primaire : le C–OH porte 2 H" : A.cl === "II" ? "Alcool secondaire : le C–OH porte 1 H" : "Alcool tertiaire : le C–OH ne porte aucun H", c.W / 2, my + 8, {size: 13, color: P.green, weight: 800});
      function ghost(x, txt){ var ctx2 = c.ctx; ctx2.save(); ctx2.setLineDash([5, 4]); ctx2.strokeStyle = "#c5ccd6"; ctx2.lineWidth = 1.5; S.draw.rrect(c, x, y1, cw, chh, 9); ctx2.stroke(); ctx2.restore(); S.draw.text(c, txt, x + cw / 2, y1 + chh / 2, {size: 12, color: P.grey}); }
      card(xs[0], y1, cw, chh, "ol", A.nom, fa, A, A.cl === "I" ? 2 : A.cl === "II" ? 1 : 0, cur === "alc");
      if (A.cl === "I"){
        S.draw.arrow(c, xs[0] + cw + 3, ym, xs[1] - 3, ym, P.ink, 2);
        card(xs[1], y1, cw, chh, "al", A.ald, fc, A, 1, cur === "carb");
        S.draw.arrow(c, xs[1] + cw + 3, ym, xs[2] - 3, ym, exc ? P.ink : "#c5ccd6", 2);
        card(xs[2], y1, cw, chh, "oic", A.ac, fz, A, 0, cur === "ac");
        S.draw.text(c, exc ? "Excès d'oxydant : l'aldéhyde s'oxyde à son tour en acide." : "L'aldéhyde est distillé au fur et à mesure : l'oxydation s'arrête là.", c.W / 2, y1 + chh + 18, {size: 12, color: P.amber, weight: 700});
      } else if (A.cl === "II"){
        S.draw.arrow(c, xs[0] + cw + 3, ym, xs[1] - 3, ym, P.ink, 2);
        card(xs[1], y1, cw, chh, "one", A.cet, fc, A, 0, cur === "carb");
        S.draw.text(c, "✕", xs[1] + cw + gapx / 2, ym, {size: 20, color: P.red});
        ghost(xs[2], "pas d'acide");
        S.draw.text(c, "Plus d'H sur le C=O : la cétone ne s'oxyde plus.", c.W / 2, y1 + chh + 18, {size: 12, color: P.amber, weight: 700});
      } else {
        S.draw.text(c, "✕", xs[1] + cw + gapx / 2 - cw / 2 - gapx / 2 + 6, ym, {size: 20, color: P.red});
        ghost(xs[1], "pas d'aldéhyde"); ghost(xs[2], "pas d'acide");
        S.draw.text(c, "Aucune oxydation ménagée : il n'y a pas de H à perdre sur le C–OH.", c.W / 2, y1 + chh + 18, {size: 12, color: P.red, weight: 700});
      }
      /* sorties */
      var colName = !react ? (cr ? "orange (inchangé)" : "violet (inchangé)") : (t < 0.08 ? (cr ? "orange" : "violet") : t > 0.88 ? (cr ? "vert (Cr³⁺)" : "incolore (Mn²⁺)") : "en transition");
      var wait = !react || t < 0.04;
      var shown = wait ? "aucun pour l'instant" : cur === "ac" ? A.ac : cur === "carb" ? carb : A.nom + " (reste)";
      ro.set(0, shown); ro.set(1, colName);
      ro.set(2, wait ? "—" : fc > 0.03 && A.cl === "I" ? "positif (précipité rouge brique)" : fz > 0.5 ? "négatif (acide : pas d'aldéhyde)" : A.cl === "II" ? "négatif (cétone)" : "—");
      nt.set(!react ? "Alcool tertiaire : le mélange garde la couleur de l'oxydant, rien ne se passe." : wait ? "Lance la réaction ou glisse le curseur d'avancement." : "À cet instant : alcool " + S.fmt(fa * 100, 0) + " % · " + (A.cl === "II" ? "cétone " : "aldéhyde ") + S.fmt(fc * 100, 0) + " %" + (A.cl === "I" ? " · acide " + S.fmt(fz * 100, 0) + " %." : "."), !react ? "warn" : "ok");
    });
  }
});

/* ---------- températures d'ébullition ---------- */
var TEB = {
  alcane: [-162, -89, -42, -1, 36, 69, 98, 126],
  ald: [-19, 20, 48, 75, 103, 131, 153, 171],
  alcool: [65, 78, 97, 118, 138, 157, 176, 195],
  acide: [101, 118, 141, 164, 186, 205, 223, 239]
};
SFA.sim({
  id: "c6-c01-ebullition", ch: "c01", tag: "Graphes",
  titre: "Températures d'ébullition : l'effet de la liaison hydrogène",
  resume: "Compare alcanes, aldéhydes, alcools et acides de même chaîne et vois l'état physique à la température choisie.",
  but: "Fais varier le nombre de carbones : à chaîne égale, qui bout le plus haut ? Règle ensuite une température pour savoir qui est gazeux ou liquide.",
  aRetenir: "À même longueur de chaîne : alcane < aldéhyde < alcool < acide. Les alcools et les acides forment des liaisons hydrogène entre molécules (–OH), ce qui demande plus d'énergie pour les séparer. Dans une famille, la T d'ébullition augmente avec la longueur de la chaîne.",
  piege: "Ce n'est pas la masse molaire seule qui décide : l'éthanol (46 g/mol) bout à 78 °C alors que le propane (44 g/mol) bout à −42 °C. Valeurs arrondies au degré, à pression atmosphérique, pour les composés à chaîne linéaire.",
  build: function(k, S){
    var c = k.canvas(340), P = S.draw.palette;
    var n = k.slider("Carbones dans la chaîne", 1, 8, 1, 3, "");
    var T = k.slider("Température du laboratoire", 20, 250, 5, 25, "°C");
    var tg = {alcane: k.toggle("Alcane", true), ald: k.toggle("Aldéhyde", true), alcool: k.toggle("Alcool", true), acide: k.toggle("Acide carboxylique", true)};
    var ro = k.readouts(["Alcane", "Aldéhyde", "Alcool", "Acide"]);
    var cols = {alcane: P.grey, ald: P.amber, alcool: P.acc, acide: P.red}, lab = {alcane: "Alcane", ald: "Aldéhyde", alcool: "Alcool", acide: "Acide"};
    k.draw(function(){
      c.clear();
      var ax = S.draw.axes(c, {x0: 0.5, x1: 8.5, y0: -180, y1: 260, stepX: 1, stepY: 50, xl: "n (carbones)", yl: "T éb (°C)"});
      S.draw.line(c, ax.L, ax.Y(T.value), ax.R, ax.Y(T.value), P.green, 1.6, [6, 4]);
      S.draw.text(c, "T lab = " + T.value + " °C", ax.L + 6, ax.Y(T.value) - 9, {size: 12, color: P.green, align: "left"});
      var key, i, ctx = c.ctx;
      for (key in TEB){
        if (!tg[key].value) continue;
        ctx.save(); ctx.strokeStyle = cols[key]; ctx.lineWidth = 2.2; ctx.beginPath();
        for (i = 0; i < 8; i++){ if (i === 0) ctx.moveTo(ax.X(i + 1), ax.Y(TEB[key][i])); else ctx.lineTo(ax.X(i + 1), ax.Y(TEB[key][i])); }
        ctx.stroke(); ctx.restore();
        for (i = 0; i < 8; i++) S.draw.dot(c, ax.X(i + 1), ax.Y(TEB[key][i]), i + 1 === n.value ? 6 : 3, cols[key]);
      }
      var idx = 0;
      for (key in TEB){
        var v = TEB[key][n.value - 1], gaz = T.value >= v;
        ro.set(idx++, tg[key].value ? S.fmt(v, 0) + " °C · " + (gaz ? "gaz" : "liquide") : "—");
      }
      S.draw.line(c, ax.X(n.value), ax.T, ax.X(n.value), ax.B, P.light, 1.2, [3, 3]);
    });
  }
});

/* ---------- éthylotest ---------- */
SFA.sim({
  id: "c6-c01-ethylotest", ch: "c01", tag: "Dans la vraie vie",
  titre: "L'éthylotest à tube : le dichromate vire au vert",
  resume: "Souffle dans le tube : l'orange du dichromate vire au vert d'autant plus loin que tu as soufflé d'éthanol.",
  but: "Règle la concentration d'éthanol de ton haleine et le volume du sac, puis presse « Souffler ». Tu peux aussi faire glisser le doigt sur le tube : jusqu'où faut-il que le vert aille pour dépasser le repère légal ?",
  aRetenir: "L'éthanol réduit le dichromate orange en Cr³⁺ vert : 3 CH₃CH₂OH + 2 Cr₂O₇²⁻ + 16 H⁺ → 3 CH₃COOH + 4 Cr³⁺ + 11 H₂O. La longueur verte est proportionnelle à la quantité d'éthanol soufflée (c × V), pas seulement à la concentration.",
  piege: "Si tu souffles un volume trop petit, le tube sous-estime. De plus, c'est un test de dépistage : en France, la limite est de 0,25 mg d'éthanol par litre d'air expiré (soit 0,5 g/L de sang : la loi compte 1 L de sang pour 2 000 L d'air, donc ×2 entre mg/L d'air et g/L de sang) et seule la mesure d'un appareil homologué fait foi.",
  build: function(k, S){
    var c = k.canvas(380), P = S.draw.palette, H = window.C6;
    var conc = k.slider("Éthanol dans l'air expiré", 0, 1, 0.01, 0.25, "mg/L");
    var vol = k.slider("Volume soufflé", 0.2, 1.5, 0.05, 1, "L");
    k.button("Souffler", function(){ shown = 0; anim.play(); }, true);
    k.button("Souffle limite (0,25 mg/L · 1 L)", function(){ conc.set(0.25); vol.set(1); shown = 0; anim.play(); });
    var ro = k.readouts(["n(éthanol) soufflé", "Cr₂O₇²⁻ consommé", "Partie verte", "Équiv. dans le sang"]);
    var nt = k.note("", "ok");
    var N0 = 0.0080, shown = 0, tgt = 0, tt = 0;
    var anim = k.loop(function(dt, t){ tt = t; var d = tgt - shown; if (Math.abs(d) < 0.002){ shown = tgt; } else shown += d * Math.min(1, dt * 2.6); k.redraw(); if (shown === tgt && t > 0){ anim.pause(); k.redraw(); } });
    var geo = {};
    c.pointer(function(type, p){
      if (type === "down" || type === "drag"){
        var f = Math.max(0, Math.min(1, (p.x - geo.x0) / geo.L));
        conc.set(Math.round(Math.min(1, f * N0 * 1.5 * 46 / vol.value) * 100) / 100); shown = f; k.redraw(); anim.play();
      }
    });
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eaf0f6"});
      var ctx = c.ctx, nEt = conc.value * vol.value / 46, nCr = nEt * 2 / 3, f = Math.min(1, nCr / N0);
      if (Math.abs(f - tgt) > 1e-9){ tgt = f; anim.play(); }
      var lim = Math.min(1, (0.25 / 46 * 2 / 3) / N0);
      var small = c.W < 520;
      var bagW = small ? 74 : 104, x0 = 26 + bagW + 30, x1 = c.W - 28, L = x1 - x0, y = Math.round(c.H * 0.38), h = small ? 46 : 54;
      geo.x0 = x0; geo.L = L;
      /* sac / ballon de soufflage : taille proportionnelle au volume */
      var s = 0.55 + 0.45 * vol.value / 1.5, bx = 26 + bagW / 2, by = y + h / 2, rx = bagW / 2 * s, ry = 62 * s;
      var g = ctx.createRadialGradient(bx - rx * 0.3, by - ry * 0.4, 4, bx, by, rx * 1.2); g.addColorStop(0, "#ffffff"); g.addColorStop(1, "#bcd0e6");
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 10; ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "#7f97b3"; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, 7); ctx.stroke();
      S.draw.text(c, S.fmt(vol.value, 2) + " L", bx, by - 4, {size: 15, color: P.acc});
      S.draw.text(c, "air expiré", bx, by + 14, {size: 11, color: P.grey});
      S.draw.line(c, bx + rx, by, x0 - 2, by, "#7f97b3", 6);
      /* tube : verre, orange, vert */
      ctx.save(); S.draw.rrect(c, x0, y, L, h, h / 2); ctx.clip();
      var go = ctx.createLinearGradient(0, y, 0, y + h); go.addColorStop(0, "#f7a64a"); go.addColorStop(.5, "#e8801a"); go.addColorStop(1, "#c8650f");
      ctx.fillStyle = go; ctx.fillRect(x0, y, L, h);
      var gg = ctx.createLinearGradient(0, y, 0, y + h); gg.addColorStop(0, "#6fc08e"); gg.addColorStop(.5, "#3c9a67"); gg.addColorStop(1, "#276f49");
      ctx.fillStyle = gg; ctx.fillRect(x0, y, L * shown, h);
      /* front de réaction : léger fondu */
      var fx = x0 + L * shown; var gf = ctx.createLinearGradient(fx - 10, 0, fx + 10, 0); gf.addColorStop(0, "rgba(60,154,103,0)"); gf.addColorStop(1, "rgba(232,128,26,0)");
      /* grains de gel de silice */
      for (var i = 0; i < 160; i++){ var gx = x0 + H.rnd(i, 1) * L, gy = y + H.rnd(i, 2) * h; ctx.fillStyle = "rgba(255,255,255," + (0.10 + H.rnd(i, 3) * 0.16).toFixed(2) + ")"; ctx.beginPath(); ctx.arc(gx, gy, 1.2 + H.rnd(i, 4) * 1.6, 0, 7); ctx.fill(); }
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x0, y + 5, L, 5);
      ctx.restore();
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2.4; S.draw.rrect(c, x0, y, L, h, h / 2); ctx.stroke();
      /* bulles d'air en mouvement pendant l'animation */
      if (anim.running){ for (i = 0; i < 7; i++){ var u = (tt * 0.9 + i / 7) % 1, px = x0 + 10 + u * Math.max(8, L * shown - 10); S.draw.dot(c, px, y + h / 2 + Math.sin(tt * 6 + i * 2) * h * 0.22, 2.6, "rgba(255,255,255,.9)"); } }
      /* repère légal */
      var lx = x0 + L * lim;
      S.draw.line(c, lx, y - 16, lx, y + h + 16, P.red, 2.6);
      S.draw.label(c, "limite légale", lx, y - 28, {color: P.red});
      S.draw.text(c, "0,25 mg/L pour 1 L soufflé", lx, y + h + 30, {size: 11, color: P.red});
      S.draw.text(c, "Tube à dichromate acidifié (modèle : 0,0080 mmol de Cr₂O₇²⁻)", c.W / 2, 22, {size: 13, color: P.ink});
      var over = f > lim + 1e-9;
      S.draw.display(c, S.fmt(conc.value * 2, 2) + " g/L", c.W - (small ? 70 : 92), c.H - 50, {w: small ? 116 : 140, h: 54, caption: "équiv. sang (×2)", color: over ? P.red : "#13233a", size: 20});
      S.draw.legend(c, [["#3c9a67", "vert : Cr³⁺ formé"], ["#e8801a", "orange : Cr₂O₇²⁻ restant"]], 14, c.H - 62, {});
      S.draw.text(c, "Glisse le doigt sur le tube", c.W / 2, 50, {size: 11, color: P.grey});
      ro.set(0, S.fmt(nEt, 4) + " mmol"); ro.set(1, S.fmt(nCr, 4) + " mmol"); ro.set(2, S.fmt(f * 100, 0) + " %"); ro.set(3, S.fmt(conc.value * 2, 2) + " g/L");
      if (f >= 1) nt.set("Tube saturé : tout le dichromate a réagi, on ne peut plus lire plus haut.", "warn");
      else if (over) nt.set("La zone verte dépasse le repère : dépistage positif (au-dessus de 0,25 mg/L pour 1 L soufflé).", "warn");
      else nt.set("La zone verte reste en deçà du repère.", "ok");
    });
  }
});
})();
