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

/* ---------- températures d'ébullition : molécules, interactions et thermomètre (refonte lot K2, v2 25/12/2026) ---------- */
var TEB = {
  alcane: [-162, -89, -42, -1, 36, 69, 98, 126],
  ald: [-19, 20, 48, 75, 103, 131, 153, 171],
  alcool: [65, 78, 97, 118, 138, 157, 176, 195],
  acide: [101, 118, 141, 164, 186, 205, 223, 239]
};
var EBK = ["alcane", "ald", "alcool", "acide"];
var EBF = {
  alcane:{lab:"alcane", up:"ALCANE", col:"#5f6b7a", it:"van der Waals seules"},
  ald:{lab:"aldéhyde", up:"ALDÉHYDE", col:"#b45309", it:"C=O polaire, pas de liaison H"},
  alcool:{lab:"alcool", up:"ALCOOL", col:"#1a5fa8", it:"liaisons hydrogène"},
  acide:{lab:"acide", up:"ACIDE", col:"#0f7a5c", it:"2 liaisons H par paire"}
};
function ebName(f, n){ var r = RAC[n] || ""; if (n === 8) r = "oct"; return f === "alcane" ? r + "ane" : f === "ald" ? r + "anal" : f === "alcool" ? (n <= 2 ? r + "anol" : r + "an-1-ol") : "acide " + r + "anoïque"; }
function ebMM(f, n){ return f === "alcane" ? 14 * n + 2 : f === "ald" ? 14 * n + 16 : f === "alcool" ? 14 * n + 18 : 14 * n + 32; }
function ebBrute(f, n){ var H = f === "alcane" || f === "alcool" ? 2 * n + 2 : 2 * n, O = f === "alcane" ? 0 : f === "acide" ? 2 : 1; return "C" + (n > 1 ? "_{" + n + "}" : "") + "H_{" + H + "}" + (O ? "O" + (O > 1 ? "_{2}" : "") : ""); }
/* une molécule à chaîne linéaire dans le plan xy : C1 à l'origine, chaîne vers +x, groupe sur C1 du côté −x */
function ebMol(f, n){
  var M3 = window.MOL3, A = [], B = [], dx = 1.258, dy = 0.888, k, g = {};
  function at(el, p){ A.push({el:el, p:p}); return A.length - 1; }
  function bd(i, j, o){ B.push({i:i, j:j, o:o || 1}); }
  function r2(v, a){ return [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a), v[2]]; }
  var P = [];
  for (k = 0; k <= n + 1; k++) P.push([(k - 1) * dx, (k % 2 ? 0 : dy), 0]);
  var cI = [null]; for (k = 1; k <= n; k++) cI.push(at("C", P[k]));
  for (k = 1; k < n; k++) bd(cI[k], cI[k + 1]);
  g.C1 = cI[1];
  for (k = 1; k <= n; k++){
    var e1 = M3.nrm(M3.sub(P[k - 1], P[k])), e2 = M3.nrm(M3.sub(P[k + 1], P[k])), tt = M3.tet2(e1, e2), slots = [];
    if (k === 1 && (f === "ald" || f === "acide")){
      var dO = r2(e2, 2.094), dX = r2(e2, -2.094);
      g.O = at("O", M3.add(P[1], M3.mul(dO, 1.22))); bd(cI[1], g.O, 2);
      if (f === "ald"){ var hc = at("H", M3.add(P[1], M3.mul(dX, 1.10))); bd(cI[1], hc); }
      else { var o2 = M3.add(P[1], M3.mul(dX, 1.34)); g.O2 = at("O", o2); bd(cI[1], g.O2);
        var u2 = M3.nrm(M3.sub(P[1], o2)), ha = r2(u2, 1.868), hb = r2(u2, -1.868), hd2 = ha[0] < hb[0] ? ha : hb; g.H = at("H", M3.add(o2, M3.mul(hd2, 0.96))); bd(g.O2, g.H); }
      if (n === 1){ var h1 = at("H", M3.add(P[1], M3.mul(e2, 1.09))); bd(cI[1], h1); }
      continue;
    }
    if (k === 1 && f === "alcool"){
      var op = M3.add(P[1], M3.mul(e1, 1.43)); g.O = at("O", op); bd(cI[1], g.O);
      var u = M3.nrm(M3.sub(P[1], op)), h_a = r2(u, 1.885), h_b = r2(u, -1.885), hd = h_a[1] < h_b[1] ? h_a : h_b; g.H = at("H", M3.add(op, M3.mul(hd, 0.96))); bd(g.O, g.H);
    } else if (k === 1) slots.push(e1);
    if (k === n) slots.push(e2);
    slots = slots.concat(tt);
    slots.forEach(function(s){ var h = at("H", M3.add(P[k], M3.mul(s, 1.09))); bd(cI[k], h); });
  }
  g.mid = cI[Math.max(1, Math.ceil(n / 2))]; g.end = cI[n];
  return {atoms:A, bonds:B, g:g};
}
/* liquide : 6 molécules sur deux colonnes, têtes face à face ; la colonne gauche est la molécule tournée de 180° autour d'un centre
   choisi pour que les groupes forment des liaisons H (alcool, acide) sans qu'aucun atome n'en chevauche un autre. */
var EBC = {};
function ebLayout(f, n){
  var key = f + n; if (EBC[key]) return EBC[key];
  var m = ebMol(f, n), A = m.atoms.slice(), NA = A.length, rows = [1, 0, -1], i, j;
  var minx = 1e9; A.forEach(function(a){ minx = Math.min(minx, a.p[0]); });
  function dist(p, q){ return Math.sqrt((p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]) + (p[2] - q[2]) * (p[2] - q[2])); }
  /* espacement des rangées : le plus petit sans chevauchement entre une molécule et sa voisine du dessous */
  function clashFree(P, Q){ for (var i2 = 0; i2 < P.length; i2++) for (var j2 = 0; j2 < Q.length; j2++){ var d = dist(P[i2].p, Q[j2].p), hh = P[i2].el === "H" && Q[j2].el === "H", lim = hh ? 2.0 : P[i2].el === "H" || Q[j2].el === "H" ? 2.4 : 3.3; if (d < lim) return false; } return true; }
  function minS(U, sx){ for (var s0 = 3.0; s0 < 8; s0 += 0.1){ var V = U.map(function(t){ return {el:t.el, p:[t.p[0] + sx, t.p[1] - s0, t.p[2]]}; }), V2 = U.map(function(t){ return {el:t.el, p:[t.p[0] - sx, t.p[1] - s0, t.p[2]]}; }); if (clashFree(U, V) && clashFree(U, V2)) return s0; } return 8; }
  var XS = [0, 0, 0], s, best;
  if (f === "acide"){
    /* dimère cyclique : le O= de la molécule gauche à 1,62 Å du H de la droite, dans le prolongement de O–H */
    var pH = A[m.g.H].p, pO2 = A[m.g.O2].p, pO = A[m.g.O].p, dh = [pH[0] - pO2[0], pH[1] - pO2[1]], dl = Math.hypot(dh[0], dh[1]), tgt = [pH[0] + dh[0] / dl * 1.62, pH[1] + dh[1] / dl * 1.62];
    var ccx = (tgt[0] + pO[0]) / 2, ccy = (tgt[1] + pO[1]) / 2;
    /* le dimère est tourné pour que son grand axe (bout de chaîne gauche → bout de chaîne droit) soit horizontal : rangées plus serrées */
    var pe = A[m.g.end].p, axx = pe[0] - (2 * ccx - pe[0]), axy = pe[1] - (2 * ccy - pe[1]), rotA = -Math.atan2(axy, axx), cr = Math.cos(rotA), sr = Math.sin(rotA);
    A = A.map(function(t){ var x0 = t.p[0] - ccx, y0 = t.p[1] - ccy; return {el:t.el, p:[ccx + x0 * cr - y0 * sr, ccy + x0 * sr + y0 * cr, t.p[2]]}; });
    minx = 1e9; A.forEach(function(t){ minx = Math.min(minx, t.p[0]); });
    var U = A.map(function(t){ return {el:t.el, p:[2 * ccx - t.p[0], 2 * ccy - t.p[1], t.p[2]]}; }).concat(A.map(function(t){ return {el:t.el, p:t.p.slice()}; }));
    var bs = null; [0, 1, 2, 3, 4, 5].forEach(function(sx){ var s1 = minS(U, sx), cost = 2 * s1 + sx * 0.35; if (!bs || cost < bs.c) bs = {c:cost, s:s1, sx:sx}; });
    s = bs.s + 0.45; XS = [-bs.sx / 2, bs.sx / 2, -bs.sx / 2]; best = {cx:ccx, cy:ccy, hb:6};
  } else s = minS(A.map(function(t){ return {el:t.el, p:t.p}; }), 0) + (f === "alcool" ? 0.45 : 0.5);
  function place(cx, cy){ var out = []; rows.forEach(function(r, ri){ out.push(A.map(function(a){ return [2 * cx - a.p[0] + XS[ri], 2 * cy - a.p[1] + r * s, a.p[2]]; })); out.push(A.map(function(a){ return [a.p[0] + XS[ri], a.p[1] + r * s, a.p[2]]; })); }); return out; }
  var Hb = f === "alcool" || f === "acide", SUB = []; for (i = 0; i < NA; i++) if (A[i].p[0] < minx + 5) SUB.push(i);
  if (!best) for (var cx = minx - 3.2; cx <= minx - 0.4; cx += 0.2) for (var cy = -2.2; cy <= 2.21; cy += 0.2){
    var P = place(cx, cy), sc = 0, hb = 0;
    for (var a = 0; a < 6; a += 2) for (var b = 1; b < 6; b += 2){ if (Math.abs((a >> 1) - (b >> 1)) > 1) continue;
      for (var i3 = 0; i3 < SUB.length; i3++) for (var j3 = 0; j3 < SUB.length; j3++){ i = SUB[i3]; j = SUB[j3]; var d2 = dist(P[a][i], P[b][j]), ei = A[i].el, ej = A[j].el;
        var isHB = Hb && ((i === m.g.H && (j === m.g.O)) || (j === m.g.H && i === m.g.O));
        if (isHB){ if (d2 >= 1.55 && d2 <= 2.3) hb++; else if (d2 < 1.55) sc += (1.55 - d2) * 40; continue; }
        var lim2 = ei === "H" && ej === "H" ? 2.0 : ei === "H" || ej === "H" ? 2.4 : 3.1; if (d2 < lim2) sc += (lim2 - d2) * 30; } }
    if (f === "ald"){ for (a = 0; a < 6; a += 2) for (b = 1; b < 6; b += 2){ var dd = Math.min(dist(P[a][m.g.O], P[b][m.g.C1]), dist(P[b][m.g.O], P[a][m.g.C1])); if (dd < 4.2) sc -= 1.5; } }
    sc += -hb * 8 + (minx - cx) * 2.2 + Math.abs(cy) * 0.3;
    if (!best || sc < best.s) best = {s:sc, cx:cx, cy:cy, hb:hb}; }
  var P0 = place(best.cx, best.cy), mols = [], links = [];
  /* centrage de l'amas */
  var cg = [0, 0, 0], nh = 0; P0.forEach(function(pp){ pp.forEach(function(p, ai){ if (A[ai].el !== "H"){ cg[0] += p[0]; cg[1] += p[1]; nh++; } }); }); cg = [cg[0] / nh, cg[1] / nh, 0];
  var bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
  P0.forEach(function(pp, mi){ var atoms = pp.map(function(p, ai){ var q = [p[0] - cg[0], p[1] - cg[1], p[2]]; bx0 = Math.min(bx0, q[0] - 0.4); bx1 = Math.max(bx1, q[0] + 0.4); by0 = Math.min(by0, q[1] - 0.4); by1 = Math.max(by1, q[1] + 0.4); return {el:A[ai].el, p:q}; });
    var c = [0, 0, 0], k2 = 0; atoms.forEach(function(t){ if (t.el !== "H"){ c[0] += t.p[0]; c[1] += t.p[1]; c[2] += t.p[2]; k2++; } }); c = c.map(function(v){ return v / k2; });
    mols.push({atoms:atoms, c:c, col:mi % 2, row:mi >> 1}); });
  /* liens : liaisons H (une seule par paire de molécules pour l'alcool), dipôles C=O, van der Waals */
  var seen = {};
  for (var a2 = 0; a2 < 6; a2++) for (var b2 = 0; b2 < 6; b2++){ if (a2 === b2) continue;
    if (Hb){ var dh = dist(mols[a2].atoms[m.g.H].p, mols[b2].atoms[m.g.O].p), pk = Math.min(a2, b2) + "_" + Math.max(a2, b2); if (dh < 2.5 && (f === "acide" || !seen[pk])){ seen[pk] = 1; links.push({a:[a2, m.g.H], b:[b2, m.g.O], k:"H"}); } }
    if (f === "ald" && a2 % 2 !== b2 % 2 && Math.abs((a2 >> 1) - (b2 >> 1)) <= 1){ var dd2 = dist(mols[a2].atoms[m.g.O].p, mols[b2].atoms[m.g.C1].p); if (dd2 < 4.4) links.push({a:[a2, m.g.O], b:[b2, m.g.C1], k:"D"}); } }
  for (i = 0; i < 6; i++){ if ((i >> 1) < 2) links.push({a:[i, m.g.mid], b:[i + 2, m.g.mid], k:"V"}); }
  if (f === "alcane") for (i = 0; i < 6; i += 2) links.push({a:[i, m.g.C1], b:[i + 1, m.g.C1], k:"V"});
  /* désordre du liquide : petite rotation (±15°) et décalage (±0,35 Å) par molécule, réduits tant qu'un contact est trop court ou qu'une liaison H casse */
  function rh(q, r){ var x = Math.sin((q + 1) * 91.7 + r * 47.3 + n * 13.1 + f.length * 7.7) * 43758.5453; return x - Math.floor(x); }
  var base0 = mols.map(function(mo){ return mo.atoms.map(function(t){ return t.p.slice(); }); });
  /* unité de désordre : la molécule, ou la rangée (paire liée par liaisons H) pour l'alcool et l'acide */
  function unitOf(mi){ return Hb ? mi >> 1 : mi; }
  function unitC(u){ var cc = [0, 0], k4 = 0; mols.forEach(function(mo, mi){ if (unitOf(mi) === u){ cc[0] += mo.c[0]; cc[1] += mo.c[1]; k4++; } }); return [cc[0] / k4, cc[1] / k4]; }
  function disTh(mi, kf){ var u = unitOf(mi); return (rh(u, 1) * 2 - 1) * (Hb ? 0.12 : 0.26) * kf; }
  function disorder(kf){ return mols.map(function(mo, mi){ var u = unitOf(mi), th = disTh(mi, kf), dx = (rh(u, 2) * 2 - 1) * 0.35 * kf, dy = (rh(u, 3) * 2 - 1) * 0.35 * kf, c = unitC(u), ct = Math.cos(th), sn = Math.sin(th);
    return base0[mi].map(function(p){ var x0 = p[0] - c[0], y0 = p[1] - c[1]; return [c[0] + x0 * ct - y0 * sn + dx, c[1] + x0 * sn + y0 * ct + dy, p[2]]; }); }); }
  function okDis(P){ for (var a3 = 0; a3 < 6; a3++) for (var b3 = a3 + 1; b3 < 6; b3++) for (var i3 = 0; i3 < NA; i3++) for (var j3 = 0; j3 < NA; j3++){ var d3 = dist(P[a3][i3], P[b3][j3]), e1 = A[i3].el, e2 = A[j3].el, hb3 = Hb && ((i3 === m.g.H && j3 === m.g.O) || (j3 === m.g.H && i3 === m.g.O));
      if (hb3){ if (d3 < 1.5) return false; continue; } var lim3 = e1 === "H" && e2 === "H" ? 1.85 : e1 === "H" || e2 === "H" ? 2.25 : Hb && e1 === "O" && e2 === "O" ? 2.4 : 2.95; if (d3 < lim3) return false; }
    return links.every(function(Lk){ return Lk.k !== "H" || dist(P[Lk.a[0]][Lk.a[1]], P[Lk.b[0]][Lk.b[1]]) < 2.6; }); }
  [1, 0.7, 0.45, 0.25, 0].some(function(kf){ var P = disorder(kf); if (kf === 0 || okDis(P)){ mols.forEach(function(mo, mi){ mo.cb = mo.c.slice(); mo.dth = disTh(mi, kf); mo.kf = kf; mo.atoms.forEach(function(t, ai){ t.p = P[mi][ai]; }); var cc = [0, 0, 0], k3 = 0; mo.atoms.forEach(function(t){ if (t.el !== "H"){ cc[0] += t.p[0]; cc[1] += t.p[1]; cc[2] += t.p[2]; k3++; } }); mo.c = cc.map(function(v){ return v / k3; }); }); return true; } return false; });
  /* gélule englobante d'une molécule (pour le gaz) : demi-longueur et rayon autour de l'axe de la chaîne */
  var hx = 0, hy = 0, rr = 0, c0 = mols[1].cb; base0[1].forEach(function(p){ hx = Math.max(hx, Math.abs(p[0] - c0[0]) + 0.4); hy = Math.max(hy, Math.abs(p[1] - c0[1]) + 0.4); rr = Math.max(rr, Math.hypot(p[1] - c0[1], p[2] - c0[2]) + 0.4); });
  mols.forEach(function(mo, mi){ mo.tpl = base0[mi].map(function(p){ return [p[0] - mo.cb[0], p[1] - mo.cb[1], p[2] - mo.cb[2]]; }); });
  var L = {mols:mols, bonds:m.bonds, links:links, g:m.g, w:bx1 - bx0, h:by1 - by0, hx:hx, hy:hy, ca:Math.max(0, hx - rr), cr:rr, hb:best.hb};
  EBC[key] = L; return L;
}
SFA.sim({
  id: "c6-c01-ebullition", ch: "c01", tag: "Classique",
  titre: "Températures d'ébullition : l'effet de la liaison hydrogène",
  resume: "Alcanes, aldéhydes, alcools et acides de même chaîne : vois les molécules et leurs interactions, et qui est liquide ou gazeux à la température choisie.",
  but: "Regarde les molécules de chaque famille et les interactions qui les tiennent ensemble (pointillés). Fais glisser le repère du thermomètre (ou le curseur) : à la température d'ébullition, le corps bout : des interactions se rompent, liquide et gaz coexistent. Au-dessus, toutes les molécules sont séparées : le corps est gazeux. Change le nombre de carbones, touche une famille pour la voir, fais tourner les molécules à la souris.",
  aRetenir: "À même longueur de chaîne : alcane < aldéhyde < alcool < acide carboxylique. Entre les molécules d'alcane, seules agissent des interactions de van der Waals, faibles. Le groupe C=O de l'aldéhyde est polaire : ces interactions sont plus fortes. Les alcools forment des liaisons hydrogène entre leurs groupes –OH, et les acides deux liaisons hydrogène par paire de molécules : il faut plus d'énergie pour séparer les molécules, la température d'ébullition est plus haute. Dans une famille, elle augmente avec la longueur de la chaîne (plus de contacts entre chaînes).",
  piege: "Ce n'est pas la masse molaire seule qui décide : l'éthanol (46 g/mol) bout à 78 °C alors que le propane (44 g/mol) bout à −42 °C. Un aldéhyde n'a pas de liaison hydrogène entre ses molécules : son atome H n'est pas lié à un O. Valeurs arrondies au degré, à pression atmosphérique, pour les composés à chaîne linéaire ; la disposition des six molécules est un modèle simplifié. La fusion n'est pas calculée : sous 20 °C, certains de ces corps sont solides (l'acide éthanoïque fond vers 17 °C), la simulation écrit alors « liquide ou solide ».",
  build: function(k, S){
    var D = LABC, M3 = MOL3, c = k.canvas(580, {studio:true});
    c.nightMap = {"rgba(200,210,230,.6)":"rgba(200,210,230,.6)", "rgba(200,210,230,.7)":"rgba(200,210,230,.7)", "#7fb2ff":"#7fb2ff", "#ffb35c":"#ffb35c"};   /* couleurs de nuit déjà choisies ici : ne pas les traduire une seconde fois */
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 400 + 10 + 112 + 10 : 10 + 64 + 10 + 350 + 10 + 112 + 10 + 64 + 10; });
    function stop(){ demo.stop(); }
    var fm = k.seg("Famille", [["alcane", "Alcane"], ["ald", "Aldéhyde"], ["alcool", "Alcool"], ["acide", "Acide"]], "alcool", stop);
    var nn = k.slider("Carbones dans la chaîne", 1, 8, 1, 3, "", stop);
    var T = k.slider("Température", -180, 250, 1, 25, "°C", stop);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["Alcane", "Aldéhyde", "Alcool", "Acide"]);
    var nt = k.note("", "");
    /* state : liq (liquide), boil (les interactions se rompent), gas (vol libre), cond (les molécules se regroupent), mix (T = Téb : places 0 et 1 en gaz, 2 à 5 liquides) */
    var st = {T:0, dt:0, eqT:0, part:false, v:{a:-0.3, b:0.25}, ph:0, drag:null, idle:9, key:"", L:null, state:"gas", br:1, zf:1, mz:1, stack:false, u:0, gt:9, B:[], mk:null, hint:true}, G = {}, SCN = {};
    c.pointer(function(type, pt){
      var onT = G.tx != null && pt.y > G.ly0 && pt.y < G.ly1 && Math.abs(pt.x - G.tx) < 16;
      var chip = G.chips && G.chips.filter(function(q){ return pt.x > q.x && pt.x < q.x + q.w && pt.y > q.y && pt.y < q.y + q.h; })[0];
      if (type === "move"){ c.cv.style.cursor = st.drag ? (st.drag.t ? "ew-resize" : "grabbing") : onT ? "ew-resize" : chip ? "pointer" : (pt.y > G.my && pt.y < G.my + G.mh ? "grab" : "default"); return; }
      if (type === "down"){
        if (chip){ stop(); fm.set(chip.k); render(); return; }
        if (onT){ stop(); st.drag = {t:true}; return; }
        if (pt.y > G.my && pt.y < G.my + G.mh){ stop(); st.drag = {x:pt.x, y:pt.y}; st.hint = false; }
      }
      if (type === "drag" && st.drag){
        if (st.drag.t){ T.set(Math.round(D.clamp(G.ix(pt.x), -180, 250))); render(); return; }
        st.v.a += (pt.x - st.drag.x) * 0.012; st.v.b = D.clamp(st.v.b + (pt.y - st.drag.y) * 0.012, -1.2, 1.2); st.drag.x = pt.x; st.drag.y = pt.y; st.idle = 0; render();
      }
      if (type === "up") st.drag = null;
    });
    function rnd(i, j){ var x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); }
    /* même échelle pour les quatre familles d'une longueur de chaîne donnée */
    function scaleFor(n, W, mh){ var key = n + "_" + W + "_" + mh; if (SCN[key]) return SCN[key]; var w = 0, h = 0; EBK.forEach(function(f){ var L = ebLayout(f, n); w = Math.max(w, L.w); h = Math.max(h, L.h); });
      return (SCN[key] = Math.min((W - 56) / w, (mh - 76) / h, 40)); }
    /* Toutes les positions sont celles de l'écran (x, y en Å, z vers l'élève), après rotation de la vue : l'amas du liquide tourne d'un bloc,
       les molécules du gaz tournent chacune sur elle-même ; les bords du cadre restent donc de vrais bords. */
    function vw3(p){ return M3.rot(p, st.v.a, st.v.b); }
    /* demi-axe d'une molécule inclinée de th, vu à l'écran */
    function axis(L, th){ return vw3([Math.cos(th) * L.ca, Math.sin(th) * L.ca, 0]); }
    var PK = 0.35;   /* perspective adoucie : avec celle de MOL3 (4 % par Å), le bout proche d'une chaîne de 8 C sortait du cadre */
    /* position de repos d'une molécule du liquide (léger frémissement lent) ; stretch : écartement pendant la rupture */
    function slotPose(L, s, stretch){ var mo = L.mols[s], k0 = stretch || 0, p = vw3([mo.c[0] + Math.sin(st.T * 0.9 + s * 1.7) * 0.07 + Math.sign(mo.c[0]) * k0, mo.c[1] * (1 + 0.08 * k0) + Math.cos(st.T * 0.8 + s * 2.3) * 0.07, mo.c[2]]);
      return {x:p[0], y:p[1], z:p[2], th:(mo.dth || 0) + Math.sin(st.T * 0.7 + s * 1.1) * 0.025, ph:0}; }
    function normA(a){ while (a > Math.PI) a -= 2 * Math.PI; while (a <= -Math.PI) a += 2 * Math.PI; return a; }
    /* changer de modèle de molécule (colonne gauche = droite tournée de 180°) sans changer l'image : th + π, ph → −ph */
    function retarget(b, s){ if ((b.s % 2) !== (s % 2)){ b.th += Math.PI; b.ph = -b.ph; } b.s = s; }
    /* gaz : les molécules partent du liquide, vers l'extérieur */
    function gasFromLiquid(L){ st.B = L.mols.map(function(mo, i){ var p = slotPose(L, i), dx = p.x, dy = p.y, dl = Math.hypot(dx, dy) || 1, a = Math.atan2(dy / dl, dx / dl) + (rnd(i, 4) - 0.5) * 0.9, sp = 7 + rnd(i, 5) * 3;
      return {s:i, x:p.x * 1.15, y:p.y * 1.15, z:p.z, vx:Math.cos(a) * sp, vy:Math.sin(a) * sp, th:p.th, w:(rnd(i, 6) - 0.5) * 1.6, ph:0, wp:(rnd(i, 7) - 0.5) * 2.4}; }); st.gt = 0; }
    function gasSpread(L){ var bx = G.box; st.B = L.mols.map(function(mo, i){ var gx = i % 2, gy = Math.floor(i / 2), a = rnd(i, 8) * 6.2832, sp = 7 + rnd(i, 5) * 3;
      return {s:i, x:bx ? bx[0] + (bx[1] - bx[0]) * (0.27 + 0.46 * gx) : 0, y:bx ? bx[3] - (bx[3] - bx[2]) * (0.18 + 0.32 * gy) : 0, z:0, vx:Math.cos(a) * sp, vy:Math.sin(a) * sp, th:(rnd(i, 9) - 0.5) * 1.2, w:(rnd(i, 6) - 0.5) * 1.6, ph:rnd(i, 10) * 6, wp:(rnd(i, 7) - 0.5) * 2.4}; }); st.gt = 9; }
    /* condensation : chaque molécule rejoint la place libre la plus proche (6 ! = 720 permutations) */
    function condStart(L){ var best = null, perm = [0, 1, 2, 3, 4, 5], P = st.B, SP = perm.map(function(s){ return slotPose(L, s); });
      function cost(pm){ var cst = 0; for (var i = 0; i < 6; i++){ var b = P[i], s = pm[i], p = SP[s], dth = normA(b.th + ((b.s % 2) !== (s % 2) ? Math.PI : 0)); cst += Math.hypot(b.x - p.x, b.y - p.y) + 2 * Math.abs(dth); } return cst; }
      (function per(k2){ if (k2 === 6){ var cs = cost(perm); if (!best || cs < best.c) best = {c:cs, p:perm.slice()}; return; } for (var i = k2; i < 6; i++){ var t = perm[k2]; perm[k2] = perm[i]; perm[i] = t; per(k2 + 1); t = perm[k2]; perm[k2] = perm[i]; perm[i] = t; } })(0);
      P.forEach(function(b, i){ retarget(b, best.p[i]); b.th = normA(b.th); b.ph = normA(b.ph); b.x0 = b.x; b.y0 = b.y; b.z0 = b.z || 0; b.th0 = b.th; b.ph0 = b.ph; }); st.u = 0; }
    /* segment–segment le plus proche (2D) */
    function segSeg(p1, q1, p2, q2){ var d1 = [q1[0] - p1[0], q1[1] - p1[1]], d2 = [q2[0] - p2[0], q2[1] - p2[1]], r = [p1[0] - p2[0], p1[1] - p2[1]], a = d1[0] * d1[0] + d1[1] * d1[1], e = d2[0] * d2[0] + d2[1] * d2[1], f = d2[0] * r[0] + d2[1] * r[1], s, t;
      if (a < 1e-9 && e < 1e-9){ s = 0; t = 0; } else if (a < 1e-9){ s = 0; t = D.clamp(f / e, 0, 1); } else { var cc = d1[0] * r[0] + d1[1] * r[1]; if (e < 1e-9){ t = 0; s = D.clamp(-cc / a, 0, 1); } else { var b = d1[0] * d2[0] + d1[1] * d2[1], den = a * e - b * b; s = den > 1e-9 ? D.clamp((b * f - cc * e) / den, 0, 1) : 0; t = (b * s + f) / e; if (t < 0){ t = 0; s = D.clamp(-cc / a, 0, 1); } else if (t > 1){ t = 1; s = D.clamp((b - cc) / a, 0, 1); } } }
      return [[p1[0] + d1[0] * s, p1[1] + d1[1] * s], [p2[0] + d2[0] * t, p2[1] + d2[1] * t]]; }
    function physics(dt){
      var L = st.L, bx = G.box; if (!L || !bx || !st.B.length) return;
      var ha = L.ca, rr = L.cr, gap = 1.0, ramp = D.clamp(st.gt / 0.8, 0, 1), it, i, j;
      st.B.forEach(function(b){ b.x += b.vx * dt; b.y += b.vy * dt; b.z = (b.z || 0) * Math.exp(-3 * dt); b.th += b.w * dt; b.ph += b.wp * dt; });
      for (it = 0; it < 3; it++){
        for (i = 0; i < 6; i++) for (j = i + 1; j < 6; j++){ var A = st.B[i], B = st.B[j], ua = axis(L, A.th), ub = axis(L, B.th);
          var cp = segSeg([A.x - ua[0], A.y - ua[1]], [A.x + ua[0], A.y + ua[1]], [B.x - ub[0], B.y - ub[1]], [B.x + ub[0], B.y + ub[1]]), dx = cp[0][0] - cp[1][0], dy = cp[0][1] - cp[1][1], d = Math.hypot(dx, dy), mD = (2 * rr + gap) * ramp;
          if (d < mD){ var nx = d > 1e-6 ? dx / d : 1, ny = d > 1e-6 ? dy / d : 0, push = Math.min(0.6, (mD - d) / 2); A.x += nx * push; A.y += ny * push; B.x -= nx * push; B.y -= ny * push;
            var rv = (A.vx - B.vx) * nx + (A.vy - B.vy) * ny; if (rv < 0){ A.vx -= rv * nx; A.vy -= rv * ny; B.vx += rv * nx; B.vy += rv * ny; A.w = -A.w; B.w = -B.w; } } }
        st.B.forEach(function(b){ var u3 = axis(L, b.th), ex = Math.abs(u3[0]) + rr, ey = Math.abs(u3[1]) + rr, q3 = 1 / (1 + 0.016 * (Math.abs(u3[2]) + Math.abs(b.z)));   /* q3 : marge de perspective */
          if (b.x - ex < bx[0] * q3){ b.x = bx[0] * q3 + ex; b.vx = Math.abs(b.vx); b.w = -b.w * 0.9; } if (b.x + ex > bx[1] * q3){ b.x = bx[1] * q3 - ex; b.vx = -Math.abs(b.vx); b.w = -b.w * 0.9; }
          if (b.y - ey < bx[2] * q3){ b.y = bx[2] * q3 + ey; b.vy = Math.abs(b.vy); b.w = -b.w * 0.9; } if (b.y + ey > bx[3] * q3){ b.y = bx[3] * q3 - ey; b.vy = -Math.abs(b.vy); b.w = -b.w * 0.9; } });
      }
      /* vitesse entretenue (agitation thermique) */
      st.B.forEach(function(b){ var sp = Math.hypot(b.vx, b.vy) || 1, tg = 8; b.vx *= 1 + (tg / sp - 1) * Math.min(1, dt * 0.8); b.vy *= 1 + (tg / sp - 1) * Math.min(1, dt * 0.8); b.w = D.clamp(b.w, -1.2, 1.2); });
    }
    /* pose courante écrite dans st.B (avant de changer d'état pendant un regroupement) */
    function settle(L){ var e = D.ease(st.u); st.B.forEach(function(b){ if (st.state === "mix" && b.s < 2) return; var tp = slotPose(L, b.s); b.x = D.lerp(b.x0, tp.x, e); b.y = D.lerp(b.y0, tp.y, e); b.z = D.lerp(b.z0 || 0, tp.z, e); b.th = D.lerp(b.th0, tp.th, e); b.ph = D.lerp(b.ph0, 0, e); }); }
    /* T = Téb : place nécessaire aux deux molécules qui volent, côte à côte ou l'une au-dessus de l'autre ; z : recul de la vue si le cadre est trop étroit */
    function mixFit(L, sc0, W, mh){ var top = 0, s; for (s = 2; s < 6; s++) top = Math.max(top, L.mols[s].c[1]); top += L.hy + 1;
      var sA = 0.94 * (W - 52) / (4 * (L.ca + L.cr) + 0.6), sB = 0.94 * (mh / 2 - 42) / (top + 4 * L.cr + 1.2); return {z:Math.min(1, Math.max(sA, sB) / sc0), stack:sA < sc0 && sB > sA}; }
    /* T = Téb : les deux molécules du haut volent au-dessus du liquide, presque à plat, sans se toucher */
    function physMix(dt){ var L = st.L, bx = G.box, yL = -1e9, s, F = st.B.filter(function(b){ return b.s < 2; }); if (!L || !bx || F.length < 2) return;
      for (s = 2; s < 6; s++) yL = Math.max(yL, slotPose(L, s).y); yL += L.hy + Math.abs(axis(L, 0)[1]) + 0.4;
      var room = (bx[3] * 0.96 - yL) / 2, tMax = 0.6; while (tMax > 0.04 && Math.max(Math.abs(axis(L, tMax)[1]), Math.abs(axis(L, -tMax)[1])) + L.cr > room) tMax -= 0.04;
      F.forEach(function(b){ var m = Math.round(b.th / Math.PI) * Math.PI, d = b.th - m; if (Math.abs(d) > tMax) b.th -= Math.sign(d) * Math.min(Math.abs(d) - tMax, 3 * dt); else { b.th += b.w * 0.4 * dt; if (Math.abs(b.th - m) > tMax) b.w = -Math.sign(d) * Math.abs(b.w); }
        b.x += b.vx * 0.6 * dt; b.y += b.vy * 0.4 * dt; b.z = (b.z || 0) * Math.exp(-3 * dt); b.ph += b.wp * dt; });
      /* un couloir pour chacune : côte à côte si le cadre est assez large, sinon l'une au-dessus de l'autre (choix qui ne dépend pas de la vue) */
      var A = F[0], B = F[1], stack = st.stack, up = A.y >= B.y ? A : B, lf = A.x <= B.x ? A : B;
      F.forEach(function(b){ var u3 = axis(L, b.th), q3 = 1 / (1 + 0.016 * Math.abs(u3[2])), hx = Math.abs(u3[0]) + L.cr, hy = Math.abs(u3[1]) + L.cr, top = bx[3] * q3, mid = (yL + top) / 2;
        var hi = (stack && b !== up ? mid : top) - hy, lo = (stack && b === up ? mid : yL) + hy, xl = (!stack && b !== lf ? 0.3 : bx[0] * q3) + hx, xr = (!stack && b === lf ? -0.3 : bx[1] * q3) - hx; if (lo > hi) lo = hi = (lo + hi) / 2; if (xl > xr) xl = xr = (xl + xr) / 2;
        if (b.x < xl){ b.x += Math.min(xl - b.x, 10 * dt); b.vx = Math.abs(b.vx); } else if (b.x > xr){ b.x -= Math.min(b.x - xr, 10 * dt); b.vx = -Math.abs(b.vx); }
        if (b.y < lo){ b.y += Math.min(lo - b.y, 10 * dt); b.vy = Math.abs(b.vy); } else if (b.y > hi){ b.y -= Math.min(b.y - hi, 10 * dt); b.vy = -Math.abs(b.vy); } }); }
    /* état d'un corps de température d'ébullition v à la température t */
    function phase(v, t){ return t < v ? (t < 20 ? "liquide ou solide" : "liquide") : t === v ? "bout (liquide + gaz)" : "gaz"; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, j;
      var f = fm.value, n = nn.value, F = EBF[f], Tl = T.value, te = TEB[f][n - 1], wantGas = Tl > te, atEb = Tl === te;
      var key = f + n; if (key !== st.key){ st.key = key; st.L = ebLayout(f, n); }
      var L = st.L;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = F.up + " · T_{éb} = " + S.fmt(te, 0) + " °C", nm = ebName(f, n);
      var small = nm + " · " + ebBrute(f, n) + " · M = " + ebMM(f, n) + " g/mol";
      var bs = mob ? 22 : 25; while (bs > 16 && D.tw(ctx, big, bs, 800) > W - 50) bs -= 1;
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:bs, ss:14, c:dk ? null : F.col});
      /* ---- molécules ---- */
      var my = 10 + ch + 10, mh = mob ? 400 : 350; G.my = my; G.mh = mh;
      D.card(ctx, 10, my, W - 20, mh, {fill:"rgba(255,255,255,.92)"});
      var sc0 = scaleFor(n, W, mh), mf = mixFit(L, sc0, W, mh), mz = st.state === "mix" ? mf.z : 1; st.stack = mf.stack; st.mz += (mz - st.mz) * 0.08;
      var sc = sc0 * st.zf * st.mz, cx = W / 2, cy = my + mh / 2 + 2;
      G.box = [-(W / 2 - 26) / sc, (W / 2 - 26) / sc, (cy - (my + mh - 34)) / sc, (cy - (my + 44)) / sc];
      if (!st.B.length) gasSpread(L);
      var A2 = [], B2 = [], base = [], liqDraw = st.state === "liq" || st.state === "boil";
      for (var mi = 0; mi < 6; mi++){
        var pose, tplS, bm = st.B[mi];
        if (liqDraw){ pose = slotPose(L, mi, st.part && mi > 1 ? 0 : st.br * 0.35); tplS = mi; }
        else if (st.state === "cond" || (st.state === "mix" && bm.s > 1)){ var b = bm, tp = slotPose(L, b.s), e = D.ease(st.u); pose = {x:D.lerp(b.x0, tp.x, e), y:D.lerp(b.y0, tp.y, e), z:D.lerp(b.z0 || 0, tp.z, e), th:D.lerp(b.th0, tp.th, e), ph:D.lerp(b.ph0, 0, e)}; tplS = b.s; }
        else { var b2 = st.B[mi]; pose = {x:b2.x, y:b2.y, z:b2.z || 0, th:b2.th, ph:b2.ph}; tplS = b2.s; }
        var tpl = L.mols[tplS].tpl, ca = Math.cos(pose.th), sa = Math.sin(pose.th), cs = Math.cos(pose.ph), ss = Math.sin(pose.ph);
        base.push(A2.length);
        tpl.forEach(function(r, ai){ var y1 = r[1] * cs - r[2] * ss, z1 = r[1] * ss + r[2] * cs, x2 = r[0] * ca - y1 * sa, y2 = r[0] * sa + y1 * ca; var q2 = vw3([x2, y2, z1]); A2.push({el:L.mols[0].atoms[ai].el, p:[pose.x + q2[0], pose.y + q2[1], (pose.z + q2[2]) * PK]}); });
        L.bonds.forEach(function(bd){ B2.push({i:bd.i + base[mi], j:bd.j + base[mi], o:bd.o}); });
      }
      var pr;
      ctx.save(); ctx.beginPath(); ctx.rect(10, my, W - 20, mh); ctx.clip();
      D.raw(ctx, function(){ pr = M3.draw(ctx, A2, B2, {a:0, b:0}, {sc:sc, cx:cx, cy:cy, night:dk}); });
      /* si l'élève tourne l'amas au point de le faire sortir du cadre, on recule un peu */
      var nd = 0; pr.forEach(function(o){ nd = Math.max(nd, (Math.abs(o.x - cx) + o.r) / (W / 2 - 16), (o.y > cy ? (o.y - cy + o.r) / (my + mh - 32 - cy) : (cy - o.y + o.r) / (cy - my - 40))); }); st.zf += (Math.min(1, st.zf / Math.max(0.2, nd)) - st.zf) * 0.3;
      /* interactions : elles s'étirent et s'effacent en 0,4 s à l'ébullition (liens entre places du liquide) */
      var isMix = st.state === "mix", inv = [0, 1, 2, 3, 4, 5]; if (isMix) st.B.forEach(function(b3, q3){ inv[b3.s] = q3; });
      function laS(s1, s2){ var low = s1 > 1 && s2 > 1; return isMix ? (low ? D.clamp((st.u - 0.75) / 0.25, 0, 1) : 0) : !liqDraw ? 0 : st.part && low ? 1 : 1 - st.br; }
      L.links.forEach(function(Lk){ var la = laS(Lk.a[0], Lk.b[0]); if (la <= 0.02) return;
        var p = pr[base[inv[Lk.a[0]]] + Lk.a[1]], q = pr[base[inv[Lk.b[0]]] + Lk.b[1]]; if (!p || !q) return;
        var dxl = q.x - p.x, dyl = q.y - p.y, l = Math.hypot(dxl, dyl) || 1, ux = dxl / l, uy = dyl / l, r0 = p.r + 2, r1 = q.r + 2;
        if (l < r0 + r1 + 3) return;
        var x0 = p.x + ux * r0, y0 = p.y + uy * r0, x1 = q.x - ux * r1, y1 = q.y - uy * r1;
        ctx.save(); ctx.globalAlpha = la * (Lk.k === "V" ? 0.8 : 1);
        if (Lk.k === "H") D.line(ctx, [[x0, y0], [x1, y1]], dk ? "#7fb2ff" : "#1a5fa8", 3, [5, 4]);
        else if (Lk.k === "D") D.line(ctx, [[x0, y0], [x1, y1]], dk ? "#ffb35c" : "#d97706", 2.4, [2, 4]);
        else D.line(ctx, [[x0, y0], [x1, y1]], dk ? "rgba(200,210,230,.6)" : "rgba(95,107,122,.65)", 1.6, [1.5, 4]);
        ctx.restore();
      });
      if (f === "ald"){ var hl = dk ? null : "rgba(255,255,255,.95)";
        L.mols.forEach(function(mo, k2){ var la = laS(k2, k2); if (la <= 0.3) return; var po = pr[base[inv[k2]] + L.g.O], pc = pr[base[inv[k2]] + L.g.C1]; ctx.save(); ctx.globalAlpha = la;
          D.T(ctx, "δ−", po.x + (mo.col ? -1 : 1) * (po.r + 9), po.y - po.r * 0.5, {s:12, w:800, c:D.RED, halo:hl, hw:3}); D.T(ctx, "δ+", pc.x, pc.y - pc.r - 9, {s:12, w:800, c:D.BLUE, halo:hl, hw:3}); ctx.restore(); }); }
      ctx.restore();
      /* badge d'état : mot et inégalité recalculés à chaque image depuis T et Téb */
      var word = atEb ? "BOUT (LIQUIDE + GAZ)" : wantGas ? (st.state === "gas" ? "GAZEUX" : "BOUT") : (st.state === "liq" && st.br < 0.02 ? (Tl < 20 ? "LIQUIDE OU SOLIDE" : "LIQUIDE") : "SE CONDENSE"), scol = wantGas || atEb ? D.ORANGE : D.BLUE, bw2 = D.tagW(ctx, word, {s:14});
      D.tag(ctx, word, 22 + bw2 / 2, my + 22, {s:14, c:scol, stroke:scol});
      var iq = atEb ? S.fmt(Tl, 0) + " °C = T_{éb}" : S.fmt(Tl, 0) + " °C " + (wantGas ? ">" : "<") + " T_{éb} = " + S.fmt(te, 0) + " °C", iqs = 13; while (iqs > 11 && 30 + bw2 + D.tw(ctx, iq, iqs, 700) > W - 18) iqs -= 0.5;
      D.T(ctx, iq, 30 + bw2, my + 22, {s:iqs, w:700, c:D.MUT, a:"left"});
      if (st.hint && !mob && 30 + bw2 + D.tw(ctx, iq, iqs, 700) + 100 < W - 24) D.T(ctx, "↻ fais tourner", W - 24, my + 22, {s:11, w:700, c:D.MUT, a:"right"});
      /* légende des pointillés */
      var lgY = my + mh - 16, items = [["V", "van der Waals"]];
      if (f === "alcool" || f === "acide") items.unshift(["H", f === "acide" ? "2 liaisons H par paire" : "liaison hydrogène"]);
      if (f === "ald") items.unshift(["D", "attraction entre C=O polaires"]);
      var lgW, lfs = 14.5; do { lfs -= 0.5; lgW = 16 * (items.length - 1); items.forEach(function(it){ lgW += 26 + D.tw(ctx, it[1], lfs, 800); }); } while (lgW > W - 48 && lfs > 11);
      var lx = W / 2 - lgW / 2;
      ctx.save(); ctx.globalAlpha = isMix || (liqDraw && st.part) ? 1 : liqDraw ? 0.4 + 0.6 * (1 - st.br) : 0.35;
      items.forEach(function(it){ if (it[0] === "H") D.line(ctx, [[lx, lgY], [lx + 20, lgY]], dk ? "#7fb2ff" : "#1a5fa8", 3, [5, 4]); else if (it[0] === "D") D.line(ctx, [[lx, lgY], [lx + 20, lgY]], dk ? "#ffb35c" : "#d97706", 2.4, [2, 4]); else D.line(ctx, [[lx, lgY], [lx + 20, lgY]], dk ? "rgba(200,210,230,.7)" : "rgba(95,107,122,.75)", 1.6, [1.5, 4]);
        lx += 26; lx += D.T(ctx, it[1], lx, lgY, {s:lfs, w:800, c:it[0] === "H" ? D.BLUE : it[0] === "D" ? "#b45309" : D.MUT, a:"left"}) + 16; });
      ctx.restore();
      /* ---- thermomètre ---- */
      var ly = my + mh + 10, lh = 112; D.card(ctx, 10, ly, W - 20, lh);
      var L0 = 30, R0 = W - 26, Tmin = -180, Tmax = 260, ay = ly + 72;
      function X(t){ return L0 + (t - Tmin) / (Tmax - Tmin) * (R0 - L0); }
      G.ix = function(x){ return Tmin + (x - L0) / (R0 - L0) * (Tmax - Tmin); }; G.ly0 = ly + 4; G.ly1 = ly + lh - 4;
      D.T(ctx, "T = " + S.fmt(Tl, 0) + " °C", 22, ly + 14, {s:14, w:800, c:D.RED, a:"left"});
      /* légende : point plein = liquide à cette température, creux = gaz */
      var lgx = W - 22 - D.tw(ctx, "gaz", 12, 700); D.T(ctx, "gaz", lgx, ly + 14, {s:12, w:700, c:D.MUT, a:"left"});
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#c9d3df" : "#5f6b7a"; ctx.lineWidth = 2; ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.beginPath(); ctx.arc(lgx - 9, ly + 14, 4.5, 0, 6.2832); ctx.fill(); ctx.stroke(); });
      var lqw = Tl < 20 ? "liquide ou solide" : "liquide", lqx = lgx - 22 - D.tw(ctx, lqw, 12, 700); D.T(ctx, lqw, lqx, ly + 14, {s:12, w:700, c:D.MUT, a:"left"});
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#c9d3df" : "#5f6b7a"; ctx.beginPath(); ctx.arc(lqx - 9, ly + 14, 4.5, 0, 6.2832); ctx.fill(); });
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, L0, 0, R0, 0, [[0, dk ? "#2b5f9e" : "#cfe1f6"], [0.45, dk ? "#3d4a5e" : "#eef1f5"], [1, dk ? "#9e4a2b" : "#f8dccb"]]); D.rr(ctx, L0 - 6, ay - 5, R0 - L0 + 12, 10, 5); ctx.fill(); });
      for (var tk = -150; tk <= 250; tk += 50){ D.line(ctx, [[X(tk), ay + 6], [X(tk), ay + (tk % 100 ? 9 : 12)]], dk ? "#8a97aa" : "#8a95a3", 1.2); if (tk % 100 === 0) D.T(ctx, (tk < 0 ? "−" : "") + Math.abs(tk), X(tk), ay + 23, {s:11, w:600, c:D.MUT}); }
      D.T(ctx, "°C", R0 + 4, ay + 23, {s:11, w:600, c:D.MUT, a:"right"});
      /* étiquettes sur deux rangées fixes (alcane et alcool en bas, aldéhyde et acide en haut), écartées d'au moins 8 px */
      G.chips = []; var mks = EBK.map(function(kk, q){ var t0 = st.mk ? st.mk[kk] : TEB[kk][n - 1], lab = EBF[kk].lab + " " + S.fmt(TEB[kk][n - 1], 0) + (mob ? "" : " °C"); return {k:kk, t:t0, row:q % 2 ? 0 : 1, lab:lab, w:D.tw(ctx, lab, 14, 800)}; });
      [0, 1].forEach(function(r){ var rowM = mks.filter(function(q){ return q.row === r; }); rowM.forEach(function(q){ q.lx = D.clamp(X(q.t), 14 + q.w / 2, W - 14 - q.w / 2); });
        if (rowM.length === 2){ var a3 = rowM[0], b3 = rowM[1], need = a3.w / 2 + b3.w / 2 + 8 - (b3.lx - a3.lx); if (need > 0){ a3.lx -= need / 2; b3.lx += need / 2; if (a3.lx < 14 + a3.w / 2){ b3.lx += 14 + a3.w / 2 - a3.lx; a3.lx = 14 + a3.w / 2; } if (b3.lx > W - 14 - b3.w / 2){ a3.lx -= b3.lx - (W - 14 - b3.w / 2); b3.lx = W - 14 - b3.w / 2; } } } });
      mks.forEach(function(mk){ var Fk = EBF[mk.k], x = X(mk.t), sel = mk.k === f, yl = ly + 32 + mk.row * 18, lq = TEB[mk.k][n - 1] > Tl;
        D.line(ctx, [[x, ay - 6], [x, yl + 7], [mk.lx, yl + 7]].filter(function(p0, q0){ return q0 < 2 || Math.abs(mk.lx - x) > 2; }), Fk.col, 1, sel ? null : [2, 2]);
        D.raw(ctx, function(){ var cc = dk ? D.nhex(Fk.col) : Fk.col; ctx.beginPath(); ctx.arc(x, ay, sel ? 6.5 : 5, 0, 6.2832); if (lq){ ctx.fillStyle = cc; ctx.fill(); ctx.strokeStyle = dk ? "#0b1422" : "#ffffff"; ctx.lineWidth = 1.5; ctx.stroke(); } else { ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = cc; ctx.lineWidth = 2.4; ctx.stroke(); } });
        D.T(ctx, mk.lab, mk.lx, yl, {s:14, w:sel ? 800 : 700, c:Fk.col}); G.chips.push({x:mk.lx - mk.w / 2 - 4, y:yl - 9, w:mk.w + 8, h:18, k:mk.k}); });
      var tx2 = X(Tl); G.tx = tx2;
      D.line(ctx, [[tx2, ay - 10], [tx2, ay + 10]], D.RED, 2.6);
      D.grip(ctx, tx2, ay, D.RED, 7);
      /* ---- familles (à toucher), sur ordinateur ---- */
      var cy0 = ly + lh + 10, chh = H - cy0 - 10;
      if (!mob){ var cw = (W - 20 - 24) / 4;
        EBK.forEach(function(kk, q){ var Fk = EBF[kk], x = 10 + q * (cw + 8), y = cy0, on = kk === f, tq = TEB[kk][n - 1];
          D.card(ctx, x, y, cw, chh, on && !dk ? {fill:D.rgba(Fk.col, 0.08)} : {});
          if (on) D.raw(ctx, function(){ D.rr(ctx, x + 1, y + 1, cw - 2, chh - 2, 11); ctx.strokeStyle = dk ? D.nhex(Fk.col) : Fk.col; ctx.lineWidth = 2; ctx.stroke(); });
          var ct = Fk.lab + " · " + S.fmt(tq, 0) + " °C", cts = 13; while (cts > 11 && D.tw(ctx, ct, cts, 800) > cw - 24) cts -= 0.5; D.T(ctx, ct, x + 12, y + chh * 0.36, {s:cts, w:800, c:Fk.col, a:"left"});
          var sub = Fk.it; if (D.tw(ctx, sub, 11, 700) > cw - 22) sub = kk === "ald" ? "pas de liaison H" : kk === "acide" ? "2 liaisons H" : kk === "alcane" ? "van der Waals" : sub;
          D.T(ctx, sub, x + 12, y + chh * 0.7, {s:11, w:700, c:D.MUT, a:"left"});
          G.chips.push({x:x, y:y, w:cw, h:chh, k:kk}); }); }
      /* ---- lectures ---- */
      EBK.forEach(function(kk, q){ var v = TEB[kk][n - 1]; ro.set(q, S.fmt(v, 0) + " °C · " + phase(v, Tl)); });
      var ord = EBK.map(function(kk){ return ebName(kk, n) + " " + S.fmt(TEB[kk][n - 1], 0) + " °C"; }).join(" < ");
      var why = f === "alcane" ? "Entre les chaînes d'alcane, seules des interactions de van der Waals, faibles : il faut peu d'énergie pour séparer les molécules." :
        f === "ald" ? "Le groupe C=O est polaire (δ+ sur C, δ− sur O) : les interactions de van der Waals sont plus fortes que pour l'alcane, mais il n'y a pas de liaison hydrogène (le H n'est pas lié à un O)." :
        f === "alcool" ? "Le H du groupe –OH, lié à un atome très électronégatif, forme une liaison hydrogène avec l'O d'une molécule voisine : les molécules se séparent plus difficilement." :
        "Deux molécules d'acide s'associent par deux liaisons hydrogène (O–H···O=C) : c'est la famille qui bout le plus haut.";
      nt.set("À " + n + " carbone" + (n > 1 ? "s" : "") + " : " + ord + ". " + why, "");
    }
    fm.set("alcane");
    k.draw(render);
    var lp = k.loop(function(dt){
      dt = Math.min(dt, 0.05); st.T += dt; st.idle += dt;
      if (!st.drag && st.idle > 2.5){ st.ph += dt * 0.4; st.v.a += (-0.3 + 0.4 * Math.sin(st.ph) - st.v.a) * Math.min(1, dt * 1.5); st.v.b += (0.25 - st.v.b) * Math.min(1, dt); }
      if (demo.on){ st.dt += dt; var cyc = st.dt % 40;
        if (cyc < 16){ var fam = EBK[Math.floor(cyc / 4)]; if (fm.value !== fam) fm.set(fam); if (nn.value !== 3) nn.set(3); if (T.value !== 25) T.set(25); }
        else if (cyc < 27){ if (fm.value !== "alcool") fm.set("alcool"); if (nn.value !== 3) nn.set(3); var u = D.clamp((cyc - 16.5) / 6, 0, 1); T.set(Math.round(25 + 135 * D.ease(u) - (cyc > 24.5 ? 135 * D.ease(D.clamp((cyc - 24.5) / 2.3, 0, 1)) : 0))); }
        else { if (fm.value !== "alcane") fm.set("alcane"); if (T.value !== 25) T.set(25); var n2 = Math.min(8, 1 + Math.floor((cyc - 27) / 1.5)); if (nn.value !== n2) nn.set(n2); } }
      var nv = nn.value; if (!st.mk){ st.mk = {}; EBK.forEach(function(kk){ st.mk[kk] = TEB[kk][nv - 1]; }); }
      EBK.forEach(function(kk){ st.mk[kk] += (TEB[kk][nv - 1] - st.mk[kk]) * Math.min(1, dt * 6); });
      var key = fm.value + nv; if (key !== st.key){ st.key = key; st.L = ebLayout(fm.value, nv); }
      var te1 = TEB[fm.value][nv - 1], wantGas = T.value > te1, wantLiq = T.value < te1; st.eqT = wantGas || wantLiq ? 0 : st.eqT + dt;
      var mix = st.eqT > 0.15;   /* T = Téb maintenue : un simple passage du curseur ou de la démo ne compte pas */
      function toGas(){ settle(st.L); st.gt = 0.4; st.state = "gas"; }
      function toCond(){ condStart(st.L); st.state = "cond"; }
      if (st.state === "liq"){ st.br = Math.max(0, st.br - dt / 0.4); if (wantGas || mix) st.state = "boil"; st.part = mix; }
      else if (st.state === "boil"){ if (wantLiq) st.state = "liq"; else { st.part = !wantGas && st.part; st.br = Math.min(1, st.br + dt / 0.4);
          if (st.br >= 1){ gasFromLiquid(st.L); if (st.part){ st.B.forEach(function(b){ var tp = slotPose(st.L, b.s); b.x0 = tp.x; b.y0 = tp.y; b.z0 = tp.z; b.th0 = tp.th; b.ph0 = 0; }); st.u = 1; st.state = "mix"; st.part = false; } else st.state = "gas"; } } }
      else if (st.state === "gas"){ st.gt += dt; physics(dt); if (wantLiq) toCond(); else if (mix){ condStart(st.L); st.state = "mix"; } }
      else if (st.state === "cond"){ st.u = Math.min(1, st.u + dt / 0.9);
        if (wantGas) toGas(); else if (mix){ settle(st.L); condStart(st.L); st.state = "mix"; }
        else if (st.u >= 1){ st.state = "liq"; st.br = 1; } }
      else if (st.state === "mix"){ st.u = Math.min(1, st.u + dt / 0.9); physMix(dt); if (wantGas) toGas(); else if (wantLiq){ settle(st.L); toCond(); } }
      render();
    });
    lp.play();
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
