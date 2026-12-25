/* Chapitre 7 · Oxydoréduction : transferts d'électrons */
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
(function(){
function wrap(c, S, txt, x, y, maxW, opt){
  var ctx = c.ctx, size = opt.size || 13, words = String(txt).split(" "), line = "", lines = [], i;
  ctx.save(); ctx.font = (opt.weight || 700) + " " + size + "px " + (opt.math ? "'STIX Two Text', serif" : "Mulish, system-ui, sans-serif");
  for (i = 0; i < words.length; i++){ var t = line ? line + " " + words[i] : words[i]; if (ctx.measureText(t).width > maxW && line){ lines.push(line); line = words[i]; } else line = t; }
  lines.push(line); ctx.restore();
  lines.forEach(function(l, j){ S.draw.text(c, l, x, y + j * (size + 4), opt); });
  return lines.length;
}
/* métaux : E° du couple M^n+/M (V), masse molaire arrondie (g/mol) */
var MET = [
  {s: "Mg", E: -2.37, n: 2, M: 24, ion: "Mg²⁺", col: [160, 165, 170], ic: null},
  {s: "Al", E: -1.66, n: 3, M: 27, ion: "Al³⁺", col: [175, 180, 185], ic: null},
  {s: "Zn", E: -0.76, n: 2, M: 65, ion: "Zn²⁺", col: [150, 160, 170], ic: null},
  {s: "Fe", E: -0.44, n: 2, M: 56, ion: "Fe²⁺", col: [110, 115, 120], ic: [170, 205, 150]},
  {s: "Pb", E: -0.13, n: 2, M: 207, ion: "Pb²⁺", col: [95, 100, 110], ic: null},
  {s: "Cu", E: 0.34, n: 2, M: 63.5, ion: "Cu²⁺", col: [196, 106, 60], ic: [90, 150, 230]},
  {s: "Ag", E: 0.80, n: 1, M: 108, ion: "Ag⁺", col: [215, 220, 226], ic: null}
];
function gcd(a, b){ return b ? gcd(b, a % b) : a; }
function mixc(c1, c2, t){ return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(c1[i] + (c2[i] - c1[i]) * t); }).join(",") + ")"; }
SFA.sim({
  id: "c6-c07-plaque", ch: "c07", tag: "Classique",
  titre: "Une plaque de métal dans une solution de cations",
  resume: "Plonge un métal dans une solution d'ions : y a-t-il dépôt ? Prévois-le avec les potentiels standards.",
  but: "Choisis le métal de la plaque et le cation en solution. Fais avancer la réaction (50 mL de solution à 0,100 mol/L, curseur ou bouton « Animer ») et observe les ions, la couleur, le dépôt et la variation de masse de la plaque.",
  aRetenir: "La plaque (réducteur M₁) réagit avec le cation (oxydant M₂ⁿ⁺) si E°(M₂ⁿ⁺/M₂) > E°(M₁ⁿ⁺/M₁) : M₁ cède des électrons, M₂ se dépose. Exemples : Zn + Cu²⁺ → Zn²⁺ + Cu ; Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag. Les charges et les atomes doivent être équilibrés : le nombre d'électrons cédés égale le nombre d'électrons captés.",
  piege: "La plaque ne perd pas d'électrons « en plus » : le métal le moins noble (E° le plus bas) s'oxyde. Un métal plus noble ne réagit pas avec le cation d'un métal moins noble (Cu dans Zn²⁺ : rien). Attention : l'aluminium, protégé par sa couche d'oxyde, réagit en pratique très lentement malgré son E° très bas.",
  build: function(k, S){
    var c = k.canvas(430), P = S.draw.palette, H = window.C6, tt = 0, go = false;
    var pl = k.select("Plaque (réducteur)", MET.map(function(m, i){ return [i, m.s]; }), 2);
    var ca = k.select("Solution de cations (oxydant)", MET.map(function(m, i){ return [i, m.ion]; }), 5);
    var av = k.slider("Avancement (part du cation consommée)", 0, 100, 1, 0, "%");
    var lp = k.loop(function(dt, t){ tt = t; if (go){ var v = av.value + dt * 14; if (v >= 100){ v = 100; go = false; } av.set(v); } k.redraw(); });
    lp.play();
    k.button("▶ Animer", function(){ av.set(0); go = true; }, true); k.button("↺ Recommencer", function(){ go = false; av.set(0); });
    var ro = k.readouts(["Réaction ?", "E°(ox) − E°(red)", "Δm de la plaque", "Dépôt"]);
    var nt = k.note("", "ok");
    var IONC = {Mg: "#9fb0c8", Al: "#b9a7d8", Zn: "#7fa3b8", Fe: "#8fc27a", Pb: "#8a8f9c", Cu: "#3d82e0", Ag: "#c2cad4"};
    function metalGrad(x, y, w, h, col){ var g = c.ctx.createLinearGradient(x, 0, x + w, 0), b = "rgb(" + col.join(",") + ")"; g.addColorStop(0, H.shade ? H.shade("#" + col.map(function(v){ return ("0" + v.toString(16)).slice(-2); }).join(""), 0.25) : b); g.addColorStop(0.45, "rgb(" + col.map(function(v){ return Math.min(255, v + 40); }).join(",") + ")"); g.addColorStop(1, H.shade("#" + col.map(function(v){ return ("0" + v.toString(16)).slice(-2); }).join(""), -0.2)); return g; }
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var A = MET[pl.value], B = MET[ca.value], ok = B.E > A.E && A !== B, f = ok ? av.value / 100 : 0, ctx = c.ctx, i;
      var n1 = A.n, n2 = B.n, L = n1 * n2 / gcd(n1, n2), a = L / n1, b = L / n2;
      var nc = f * 5.0, dm = nc * B.M - nc * (n2 / n1) * A.M;
      var bx = 22, bw = c.W - 44, by = 70, bh = 290;
      var colLiq = B.ic ? mixc(B.ic, A.ic || [235, 240, 245], f) : mixc([235, 240, 245], A.ic || [235, 240, 245], f);
      var rgb = colLiq.match(/\d+/g).map(Number);
      H.glass(c, "beaker", bx, by, bw, bh, {level: 0.8, color: rgb, alpha: 0.82, shine: false});
      var lvTop = by + bh - (bh - 6) * 0.8, pw = 46, px = c.W / 2 - pw / 2, py = 30, ph = by + bh - 24 - py, wear = 1 - 0.28 * f * (ok ? 1 : 0);
      /* ions du cation (disparaissent) et de la plaque (apparaissent) */
      var NB = 26, nB = Math.round(NB * (1 - f)), nA = Math.round(NB * f * b / a * (n2 === n1 ? 1 : 1)), cb = IONC[B.s], ca2 = IONC[A.s];
      for (i = 0; i < NB; i++){
        var wp = H.wander(i, tt, 0.7), ix = bx + 14 + wp[0] * (bw - 28), iy = lvTop + 18 + wp[1] * (by + bh - lvTop - 36);
        if (Math.abs(ix - (px + pw / 2)) < pw / 2 + 12) ix += (ix < px + pw / 2 ? -1 : 1) * (pw / 2 + 12);
        if (i < nB){ H.ball(c, ix, iy, 10, cb, "", {}); S.draw.text(c, B.ion.replace(/[A-Za-z]/g, "").replace("²", "").replace("³", ""), ix, iy, {size: 11, color: "#fff", weight: 800}); }
        else if (i - nB < nA && ok){ H.ball(c, ix, iy, 10, ca2, "", {}); S.draw.text(c, A.ion.replace(/[A-Za-z]/g, "").replace("²", "").replace("³", ""), ix, iy, {size: 11, color: "#fff", weight: 800}); }
      }
      /* plaque */
      var ppx = px + pw * (1 - wear) / 2, ppw = pw * wear;
      ctx.save(); ctx.fillStyle = metalGrad(ppx, py, ppw, ph, A.col); S.draw.rrect(c, ppx, py, ppw, ph, 3); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1.4; ctx.stroke();
      if (f > 0){ var dcol = "rgb(" + B.col.join(",") + ")"; ctx.fillStyle = dcol;
        for (i = 0; i < 70; i++){ var yy = lvTop + 8 + H.rnd(i, 5) * (py + ph - lvTop - 16), th = (1.5 + 8 * f * (0.4 + H.rnd(i, 6))), hh = 6 + H.rnd(i, 7) * 10; ctx.fillRect(ppx - th, yy, th, hh); ctx.fillRect(ppx + ppw, yy, th, hh); } }
      ctx.restore();
      S.draw.line(c, c.W / 2, 12, c.W / 2, py, "#5b6e86", 2);
      S.draw.text(c, "plaque de " + A.s, c.W / 2 + 14, 16, {size: 12.5, color: P.ink, weight: 800, align: "left"});
      /* électrons dans la plaque */
      if (ok && f > 0 && f < 1){ for (i = 0; i < 4; i++){ var u = ((tt * 0.8 + i / 4) % 1); S.draw.dot(c, c.W / 2 + Math.sin(i * 2) * 6, py + ph - 20 - u * (ph - 90), 3.2, "#f4c542"); } }
      /* étiquettes */
      S.draw.label(c, "solution de " + B.ion, bx + 10, lvTop + 18, {color: P.acc, align: "left"});
      if (ok){ S.draw.label(c, "E°(" + B.ion + "/" + B.s + ") = " + S.fmt(B.E, 2) + " V", bx + bw - 10, lvTop + 18, {color: P.green, align: "right"});
        if (f > 0.02){ S.draw.label(c, A.s + " → " + A.ion + " + " + n1 + " e⁻", bx + 10, by + bh - 16, {color: P.red, align: "left"}); S.draw.label(c, B.ion + " + " + n2 + " e⁻ → " + B.s, bx + bw - 10, by + bh - 16, {color: P.green, align: "right"}); } }
      else if (A !== B){ S.draw.text(c, "✕ aucune réaction", c.W / 2, by - 12, {size: 14, color: P.red, weight: 800}); }
      ro.set(0, A === B ? "non (même métal)" : ok ? "oui" : "non"); ro.set(1, S.fmt(B.E - A.E, 2) + " V");
      ro.set(2, ok ? (dm >= 0 ? "+" : "") + S.fmt(dm, 0) + " mg" : "0"); ro.set(3, ok ? S.fmt(nc, 2) + " mmol de " + B.s : "aucun");
      if (A === B) nt.set("Même couple : aucune réaction.", "ok");
      else if (!ok) nt.set(A.s + " est plus noble que " + B.s + " (E° " + S.fmt(A.E, 2) + " V > " + S.fmt(B.E, 2) + " V) : le cation " + B.ion + " n'est pas réduit par " + A.s + ". Aucun dépôt.", "warn");
      else nt.set((a > 1 ? a + " " : "") + A.s + " + " + (b > 1 ? b + " " : "") + B.ion + " → " + (a > 1 ? a + " " : "") + A.ion + " + " + (b > 1 ? b + " " : "") + B.s + "  (" + L + " électron" + (L > 1 ? "s" : "") + " échangé" + (L > 1 ? "s" : "") + ")" + (A.s === "Al" ? ". Dans la réalité, la couche d'oxyde ralentit fortement la réaction." : "."), "ok");
    });
  }
});

/* ---------- équilibreur de demi-équations ---------- */
var CP = [
  {nom: "MnO₄⁻ / Mn²⁺", ox: "MnO₄⁻", rd: "Mn²⁺", a: 1, h: 8, n: 5, b: 1, w: 4, E: 1.51, at: {ox: {Mn: 1, O: 4}, rd: {Mn: 1}, q: [-1, 2]}},
  {nom: "Cr₂O₇²⁻ / Cr³⁺", ox: "Cr₂O₇²⁻", rd: "Cr³⁺", a: 1, h: 14, n: 6, b: 2, w: 7, E: 1.33, at: {ox: {Cr: 2, O: 7}, rd: {Cr: 1}, q: [-2, 3]}},
  {nom: "H₂O₂ / H₂O", ox: "H₂O₂", rd: "H₂O", a: 1, h: 2, n: 2, b: 2, w: 0, E: 1.78, at: {ox: {H: 2, O: 2}, rd: {H: 2, O: 1}, q: [0, 0]}},
  {nom: "O₂ / H₂O", ox: "O₂", rd: "H₂O", a: 1, h: 4, n: 4, b: 2, w: 0, E: 1.23, at: {ox: {O: 2}, rd: {H: 2, O: 1}, q: [0, 0]}},
  {nom: "Cl₂ / Cl⁻", ox: "Cl₂", rd: "Cl⁻", a: 1, h: 0, n: 2, b: 2, w: 0, E: 1.36, at: {ox: {Cl: 2}, rd: {Cl: 1}, q: [0, -1]}},
  {nom: "Ag⁺ / Ag", ox: "Ag⁺", rd: "Ag", a: 1, h: 0, n: 1, b: 1, w: 0, E: 0.80, at: {ox: {Ag: 1}, rd: {Ag: 1}, q: [1, 0]}},
  {nom: "Fe³⁺ / Fe²⁺", ox: "Fe³⁺", rd: "Fe²⁺", a: 1, h: 0, n: 1, b: 1, w: 0, E: 0.77, at: {ox: {Fe: 1}, rd: {Fe: 1}, q: [3, 2]}},
  {nom: "I₂ / I⁻", ox: "I₂", rd: "I⁻", a: 1, h: 0, n: 2, b: 2, w: 0, E: 0.54, at: {ox: {I: 2}, rd: {I: 1}, q: [0, -1]}},
  {nom: "Cu²⁺ / Cu", ox: "Cu²⁺", rd: "Cu", a: 1, h: 0, n: 2, b: 1, w: 0, E: 0.34, at: {ox: {Cu: 1}, rd: {Cu: 1}, q: [2, 0]}},
  {nom: "Sn⁴⁺ / Sn²⁺", ox: "Sn⁴⁺", rd: "Sn²⁺", a: 1, h: 0, n: 2, b: 1, w: 0, E: 0.15, at: {ox: {Sn: 1}, rd: {Sn: 1}, q: [4, 2]}},
  {nom: "S₄O₆²⁻ / S₂O₃²⁻", ox: "S₄O₆²⁻", rd: "S₂O₃²⁻", a: 1, h: 0, n: 2, b: 2, w: 0, E: 0.08, at: {ox: {S: 4, O: 6}, rd: {S: 2, O: 3}, q: [-2, -2]}},
  {nom: "Fe²⁺ / Fe", ox: "Fe²⁺", rd: "Fe", a: 1, h: 0, n: 2, b: 1, w: 0, E: -0.44, at: {ox: {Fe: 1}, rd: {Fe: 1}, q: [2, 0]}},
  {nom: "Zn²⁺ / Zn", ox: "Zn²⁺", rd: "Zn", a: 1, h: 0, n: 2, b: 1, w: 0, E: -0.76, at: {ox: {Zn: 1}, rd: {Zn: 1}, q: [2, 0]}}
];
function term(co, sp){ return (co === 1 ? "" : co + " ") + sp; }
function side(items){ return items.filter(function(x){ return x[0] > 0; }).map(function(x){ return term(x[0], x[1]); }).join(" + "); }
/* équation globale pour deux couples (hi réduit, lo oxydé) et facteurs f1, f2 */
function globale(hi, lo, f1, f2){
  function add(map, sp, k){ map[sp] = (map[sp] || 0) + k; }
  var left = {}, right = {};
  add(left, hi.ox, hi.a * f1); add(left, "H⁺", hi.h * f1); add(right, hi.rd, hi.b * f1); add(right, "H₂O", hi.w * f1);
  add(left, lo.rd, lo.b * f2); add(left, "H₂O", lo.w * f2); add(right, lo.ox, lo.a * f2); add(right, "H⁺", lo.h * f2);
  ["H⁺", "H₂O"].forEach(function(sp){
    var l = left[sp] || 0, r = right[sp] || 0, d = Math.min(l, r); left[sp] = l - d; right[sp] = r - d;
  });
  /* espèces identiques des deux côtés (cas H₂O/H₂O non concerné ici) */
  Object.keys(left).forEach(function(sp){ if (right[sp] !== undefined && sp !== "H⁺" && sp !== "H₂O"){ var d = Math.min(left[sp], right[sp]); left[sp] -= d; right[sp] -= d; } });
  function fmtSide(m){ return Object.keys(m).filter(function(sp){ return m[sp] > 0; }).map(function(sp){ return term(m[sp], sp); }).join(" + "); }
  return fmtSide(left) + " → " + fmtSide(right);
}
/* ---------- oxydoréduction : métal dans une solution d'ions, électrons transférés (refonte lot K, 13/12/2026) ---------- */
var RDX = [
  {nom:"Zn + Cu²⁺ : lame de zinc dans le sulfate de cuivre", mode:"metal", plate:"zinc", sol:"sulfate de cuivre",
   red:{s:"Zn", ion:"Zn²⁺", a:"Zn", p:"Zn²⁺", n:2, f:1, E:-0.76, mc:"#9aa6b2", ic:"#c9d0d9", q:"2+"}, ox:{s:"Cu", ion:"Cu²⁺", a:"Cu²⁺", p:"Cu", n:2, f:1, E:0.34, mc:"#c8743a", ic:"#2f7fd1", q:"2+"},
   c0:[0.16, 0.45, 0.86, 0.72], c1:[0.85, 0.9, 0.95, 0.35],
   o:["Zn(s) = Zn²⁺(aq) + 2 e⁻", "Zn = Zn²⁺ + 2 e⁻"], r:["Cu²⁺(aq) + 2 e⁻ = Cu(s)", "Cu²⁺ + 2 e⁻ = Cu"], b:["Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)", "Zn + Cu²⁺ → Zn²⁺ + Cu"]},
  {nom:"Fe + Cu²⁺ : lame de fer dans le sulfate de cuivre", mode:"metal", plate:"fer", sol:"sulfate de cuivre",
   red:{s:"Fe", ion:"Fe²⁺", a:"Fe", p:"Fe²⁺", n:2, f:1, E:-0.44, mc:"#7c7068", ic:"#8cc084", q:"2+"}, ox:{s:"Cu", ion:"Cu²⁺", a:"Cu²⁺", p:"Cu", n:2, f:1, E:0.34, mc:"#c8743a", ic:"#2f7fd1", q:"2+"},
   c0:[0.16, 0.45, 0.86, 0.72], c1:[0.7, 0.85, 0.66, 0.45],
   o:["Fe(s) = Fe²⁺(aq) + 2 e⁻", "Fe = Fe²⁺ + 2 e⁻"], r:["Cu²⁺(aq) + 2 e⁻ = Cu(s)", "Cu²⁺ + 2 e⁻ = Cu"], b:["Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s)", "Fe + Cu²⁺ → Fe²⁺ + Cu"]},
  {nom:"Al + Cu²⁺ : lame d'aluminium dans le chlorure de cuivre(II)", mode:"metal", plate:"aluminium", sol:"chlorure de cuivre(II)",
   red:{s:"Al", ion:"Al³⁺", a:"Al", p:"Al³⁺", n:3, f:2, E:-1.66, mc:"#b9c2cc", ic:"#dfe4ea", q:"3+"}, ox:{s:"Cu", ion:"Cu²⁺", a:"Cu²⁺", p:"Cu", n:2, f:3, E:0.34, mc:"#c8743a", ic:"#2f7fd1", q:"2+"},
   c0:[0.16, 0.45, 0.86, 0.72], c1:[0.85, 0.9, 0.95, 0.35],
   o:["Al(s) = Al³⁺(aq) + 3 e⁻", "Al = Al³⁺ + 3 e⁻"], r:["Cu²⁺(aq) + 2 e⁻ = Cu(s)", "Cu²⁺ + 2 e⁻ = Cu"], b:["2 Al(s) + 3 Cu²⁺(aq) → 2 Al³⁺(aq) + 3 Cu(s)", "2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu"]},
  {nom:"Cu + Ag⁺ : lame de cuivre dans le nitrate d'argent", mode:"metal", plate:"cuivre", sol:"nitrate d'argent",
   red:{s:"Cu", ion:"Cu²⁺", a:"Cu", p:"Cu²⁺", n:2, f:1, E:0.34, mc:"#c8743a", ic:"#2f7fd1", q:"2+"}, ox:{s:"Ag", ion:"Ag⁺", a:"Ag⁺", p:"Ag", n:1, f:2, E:0.80, mc:"#c3cad3", ic:"#eef1f5", q:"+"},
   c0:[0.9, 0.93, 0.96, 0.3], c1:[0.22, 0.5, 0.88, 0.62],
   o:["Cu(s) = Cu²⁺(aq) + 2 e⁻", "Cu = Cu²⁺ + 2 e⁻"], r:["Ag⁺(aq) + e⁻ = Ag(s)", "Ag⁺ + e⁻ = Ag"], b:["Cu(s) + 2 Ag⁺(aq) → Cu²⁺(aq) + 2 Ag(s)", "Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag"]},
  {nom:"MnO₄⁻ + Fe²⁺ : permanganate versé dans une solution d'ions fer(II)", mode:"sol", sol:"ions fer(II) en milieu acide",
   red:{s:"Fe²⁺", ion:"Fe³⁺", a:"Fe²⁺", p:"Fe³⁺", n:1, f:5, E:0.77, mc:"#8cc084", ic:"#e0a63a", q:""}, ox:{s:"MnO₄⁻", ion:"Mn²⁺", a:"MnO₄⁻", p:"Mn²⁺", n:5, f:1, E:1.51, mc:"#8e3fa8", ic:"#e8a6c8", q:""},
   c0:[0.78, 0.9, 0.72, 0.5], c1:[0.96, 0.88, 0.62, 0.5],
   o:["Fe²⁺(aq) = Fe³⁺(aq) + e⁻", "Fe²⁺ = Fe³⁺ + e⁻"], r:["MnO_4⁻(aq) + 8 H⁺(aq) + 5 e⁻ = Mn²⁺(aq) + 4 H_{2}O(l)", "MnO_4⁻ + 8 H⁺ + 5 e⁻ = Mn²⁺ + 4 H_{2}O"],
   b:["MnO_4⁻(aq) + 8 H⁺(aq) + 5 Fe²⁺(aq) → Mn²⁺(aq) + 4 H_{2}O(l) + 5 Fe³⁺(aq)", "MnO_4⁻ + 8 H⁺ + 5 Fe²⁺ → Mn²⁺ + 4 H_{2}O + 5 Fe³⁺"]}
];
var RDXD = (function(){
  var X = {};
  X.shine = function(ctx, D, pts){ if (D.dk(ctx)) D.raw(ctx, function(){ D.line(ctx, pts, "rgba(220,235,255,.16)", 3); }); else D.line(ctx, pts, "rgba(255,255,255,.85)", 3); };
  X.NC = {"#d63a2f":"#ff6b5e", "#eef1f5":"#e9edf3"};
  X.atom = function(ctx, D, x, y, r, col){ if (D.dk(ctx)) D.raw(ctx, function(){ D.ball(ctx, x, y, r, X.NC[col] || col); }); else D.ball(ctx, x, y, r, col); };
  /* équation : les termes « n e⁻ » en orange ; renvoie la largeur */
  X.eq = function(ctx, D, t, x, y, s, col, a){
    var parts = String(t).split(/((?:\d+ )?e⁻)/), w = 0; parts.forEach(function(p){ w += D.tw(ctx, p, s, 800); });
    var x0 = a === "center" ? x - w / 2 : x;
    parts.forEach(function(p){ if (!p) return; var e = /e⁻$/.test(p); x0 += D.T(ctx, p, x0, y, {s:s, w:800, c:e ? D.ORANGE : col || D.INK, a:"left"}); });
    return w;
  };
  X.eqW = function(ctx, D, t, s){ var w = 0; String(t).split(/((?:\d+ )?e⁻)/).forEach(function(p){ w += D.tw(ctx, p, s, 800); }); return w; };
  return X;
})();
SFA.sim({
  id: "c6-c07-demi-equations", ch: "c07", tag: "Exploration",
  titre: "Équilibrer une équation d'oxydoréduction",
  resume: "Une lame de zinc plongée dans une solution bleue d'ions cuivre(II) se couvre de cuivre : à l'échelle des entités, chaque atome de zinc cède deux électrons à un ion Cu²⁺. Les demi-équations, multipliées pour égaliser les électrons, donnent l'équation de la réaction.",
  but: "Regarde la réaction avancer : la lame se couvre de métal (ou le permanganate se décolore) et la solution change de couleur. Dans la loupe, compte les électrons qui passent du réducteur à l'oxydant : il faut autant d'électrons cédés que captés, d'où les facteurs × 2, × 3 ou × 5. Fais avancer ou arrête la réaction à la souris : sors la lame de la solution, ou écarte le compte-gouttes du bécher. Change de réaction pour voir d'autres facteurs.",
  aRetenir: "Une oxydoréduction est un transfert d'électrons du réducteur d'un couple vers l'oxydant d'un autre couple. Méthode : on écrit chaque demi-équation avec le signe « = » (Ox + n e⁻ = Red, avec H⁺ et H₂O en milieu acide si besoin ; on l'écrit dans le sens où elle se produit), et l'équation de la réaction avec « → », on les multiplie pour que les électrons cédés égalent les électrons captés, on les additionne : les électrons disparaissent de l'équation. On vérifie les éléments ET les charges.",
  piege: "Les électrons n'apparaissent jamais dans l'équation de la réaction : ils sont tous transférés. Équilibrer seulement les atomes ne suffit pas : les charges doivent être égales des deux côtés (Al + Cu²⁺ → Al³⁺ + Cu est faux). Le réducteur est oxydé (il cède des électrons), l'oxydant est réduit (il les capte). L'aluminium est en pratique protégé par une fine couche d'alumine : on le plonge dans du chlorure de cuivre(II), dont les ions chlorure attaquent cette couche. Pour aller plus loin (hors programme) : la réaction a lieu entre l'oxydant le plus fort (potentiel standard E° le plus grand) et le réducteur le plus fort.",
  build: function(k, S){
    var D = LABC, RD = RDXD, c = k.canvas(600, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 250 + 10 + 220 + 10 + 112 + 10 : 10 + 64 + 10 + 290 + 10 + 240 + 10 + 112 + 10; });
    function stop(){ demo.stop(); }
    var rx = k.select("Réaction", RDX.map(function(r, i){ return [i, r.nom]; }), 0, function(){ stop(); reset(); });
    var demo = D.demo(k, function(){ reset(); st.lift = 0; });
    var ro = k.readouts(["Oxydant (réduit)", "Réducteur (oxydé)", "Électrons échangés"]);
    var nt = k.note("", "");
    var st = {T:0, cyc:0, cov:0, hold:0, lift:0, px:0.5, drag:null, hint:true, drops:[]}, G = {};
    function reset(){ st.cyc = 0; st.cov = 0; st.hold = 0; st.drops = []; }
    function active(){ var r = RDX[+rx.value]; return r.mode === "metal" ? st.lift < 0.35 : st.px > 0.12 && st.px < 0.88; }
    c.pointer(function(type, pt){
      var r = RDX[+rx.value], g = G.grab, on = g && pt.x > g.x - 10 && pt.x < g.x + g.w + 10 && pt.y > g.y - 10 && pt.y < g.y + g.h + 10;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : on ? "grab" : "default"; return; }
      if (type === "down" && on){ stop(); st.drag = {x:pt.x, y:pt.y, l:st.lift, p:st.px}; st.hint = false; }
      if (type === "drag" && st.drag){
        if (r.mode === "metal") st.lift = D.clamp(st.drag.l - (pt.y - st.drag.y) / G.liftR, 0, 1);
        else st.px = D.clamp(st.drag.p + (pt.x - st.drag.x) / G.pxR, 0, 1);
        render(); }
      if (type === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, j, r = RDX[+rx.value], R = r.red, O = r.ox, N = R.n * R.f, act = active();
      var u = Math.min(st.cyc, 0.9999);   /* phase de l'unique cycle de la boucle */
      var ph = {app:D.ease(D.clamp(u / 0.2, 0, 1)), tr:D.clamp((u - 0.22) / 0.4, 0, 1), cv:D.ease(D.clamp((u - 0.64) / 0.2, 0, 1))};
      var nTr = Math.min(N, Math.floor(ph.tr * N + 1e-6));
      st.cov = act || st.cov > 0 ? D.clamp(st.hold > 0 ? 1 : ph.tr * 0.85 + ph.cv * 0.15, 0, 1) : 0;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = N + " électrons échangés";
      function fm(t){ return t.replace("MnO₄⁻", "MnO_4⁻"); }
      var who = (R.f > 1 ? R.f + " " : "") + R.a + " cède" + (R.f > 1 ? "nt " : " ") + N + " e⁻ à " + (O.f > 1 ? O.f + " " : "") + fm(O.a);
      var small = who + " · oxydant : " + fm(O.a) + ", réducteur : " + R.a;
      if (D.tw(ctx, small, 13, 600) > W - 50) small = who;
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 21 : 25, ss:mob ? 11.5 : 13});
      var rt = r.mode === "metal" ? "dépôt de " + (O.s === "Ag" ? "argent" : "cuivre") : "décoloration du permanganate";
      if (D.tw(ctx, big, mob ? 21 : 25, 800) + D.tw(ctx, rt, 13, 800) + 70 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:D.BLUE});
      /* ---- scène macroscopique ---- */
      var sy = 10 + ch + 10, sh = mob ? 250 : 290;
      D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var mw = W - 20, bw = Math.min(250, mw * 0.5), bh = Math.min(bw * 0.78, sh - 84), bx = 10 + mw / 2 - bw / 2, by = sy + sh - 22 - bh;
      var cc = [0, 1, 2, 3].map(function(q){ return D.lerp(r.c0[q], r.c1[q], st.cov); });
      var solCol = "rgba(" + Math.round(cc[0] * 255) + "," + Math.round(cc[1] * 255) + "," + Math.round(cc[2] * 255) + "," + cc[3] + ")";
      var lvl = 0.66, ly = by + bh - bh * lvl; G.ly = ly;
      /* bécher */
      D.shadow(ctx, bx + bw / 2, by + bh + 3, bw * 0.55, 5, 0.22);
      ctx.save(); D.rr(ctx, bx + 1, by, bw - 2, bh - 1, 7); ctx.clip();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.06)"; ctx.fillRect(bx, by, bw, bh); }); else { ctx.fillStyle = "rgba(248,251,254,.55)"; ctx.fillRect(bx, by, bw, bh); }
      ctx.fillStyle = solCol; ctx.fillRect(bx, ly, bw, by + bh - ly); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(bx, ly - 0.5, bw, 1.5);
      /* gouttes de permanganate qui se décolorent */
      st.drops.forEach(function(d){ var a = D.clamp(1 - d.t / 0.9, 0, 1); if (d.y > ly && a > 0){ ctx.save(); ctx.globalAlpha = a * 0.75; ctx.fillStyle = "#8e3fa8"; ctx.beginPath(); ctx.ellipse(d.x, d.y, 5 + d.t * 16, 3 + d.t * 10, 0, 0, 6.2832); ctx.fill(); ctx.restore(); } });
      ctx.restore();
      var zoomPt;
      if (r.mode === "metal"){
        /* lame métallique tenue par une pince ; on la sort en la tirant vers le haut */
        var pw = Math.max(18, bw * 0.16), plH = bh * 0.92, liftMax = plH * 0.75, plX = bx + bw * 0.42 - pw / 2, plY = by - 26 - st.lift * liftMax; G.liftR = liftMax;
        var dipBot = plY + plH, depY = plY + plH - ((by - 26 + plH) - ly);
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, plX, 0, plX + pw, 0, [[0, D.shade(R.mc, -0.15)], [0.45, D.shade(R.mc, 0.35)], [1, D.shade(R.mc, -0.25)]]); D.rr(ctx, plX, plY, pw, plH, 2); ctx.fill(); });
        if (st.cov > 0.02){
          ctx.save(); var raw0 = ctx._raw; ctx._raw = true; ctx.beginPath(); ctx.rect(plX - 3, depY, pw + 6, plH); ctx.clip();
          ctx.globalAlpha = Math.min(1, st.cov * 1.6); ctx.fillStyle = D.lin(ctx, plX, 0, plX + pw, 0, [[0, D.shade(O.mc, -0.25)], [0.5, D.shade(O.mc, 0.15)], [1, D.shade(O.mc, -0.3)]]);
          D.rr(ctx, plX - 1.5, depY, pw + 3, plY + plH - depY + 1.5, 2); ctx.fill();
          for (i = 0; i < 22; i++){ var gx = plX - 1 + ((i * 37) % 13) / 13 * (pw + 2), gy = depY + ((i * 53) % 29) / 29 * (plY + plH - depY); ctx.fillStyle = D.shade(O.mc, -0.35); ctx.beginPath(); ctx.arc(gx, gy, 1.4 + (i % 3) * 0.5, 0, 6.2832); ctx.fill(); }
          ctx._raw = raw0; ctx.restore();
        }
        ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; D.rr(ctx, plX, plY, pw, plH, 2); ctx.stroke();
        /* pince et tige */
        ctx.fillStyle = D.lin(ctx, 0, plY - 14, 0, plY + 6, [[0, "#9aa3ae"], [1, "#5f6b7a"]]); D.rr(ctx, plX - 4, plY - 12, pw + 8, 16, 3); ctx.fill();
        ctx.fillStyle = D.lin(ctx, plX + pw / 2 - 2, 0, plX + pw / 2 + 2, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(plX + pw / 2 - 2, sy + 8, 4, plY - 12 - sy - 8);
        G.grab = {x:plX - 4, y:plY - 12, w:pw + 8, h:plH + 12};
        zoomPt = [plX + pw, Math.min(dipBot - 14, ly + (dipBot - ly) * 0.5)];
        var plLab = "lame de " + r.plate, labX = plX + pw + 10;
        if (dipBot > ly + 6) D.T(ctx, plLab, plX - 8, Math.max(sy + 20, plY + 10), {s:11, w:800, c:D.INK, a:"right"});
        else D.T(ctx, plLab, plX - 8, plY + plH * 0.5, {s:11, w:800, c:D.INK, a:"right"});
        if (!act) D.tag(ctx, "lame sortie : plus de réaction", bx + bw / 2, by + bh - 16, {s:11, c:D.RED});
        else if (st.hint) D.T(ctx, "↕ tire la lame", plX + pw + 8, plY - 4, {s:11, w:700, c:D.MUT, a:"left"});
      } else {
        /* compte-gouttes de permanganate au-dessus du bécher */
        var pxr = bw + 60; G.pxR = pxr; var tx = bx - 30 + st.px * pxr, tTop = sy + 12, tBot = by - 6;
        ctx.fillStyle = D.lin(ctx, 0, tTop, 0, tTop + 26, [[0, "#d0453a"], [1, "#8a2a22"]]); D.rr(ctx, tx - 8, tTop, 16, 26, 7); ctx.fill();
        ctx.fillStyle = dk ? "rgba(160,190,230,.12)" : "rgba(240,246,252,.9)"; ctx.beginPath(); ctx.moveTo(tx - 5, tTop + 24); ctx.lineTo(tx + 5, tTop + 24); ctx.lineTo(tx + 2, tBot); ctx.lineTo(tx - 2, tBot); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = "rgba(142,63,168,.85)"; ctx.beginPath(); ctx.moveTo(tx - 4, tTop + 40); ctx.lineTo(tx + 4, tTop + 40); ctx.lineTo(tx + 1.6, tBot - 1); ctx.lineTo(tx - 1.6, tBot - 1); ctx.closePath(); ctx.fill();
        st.drops.forEach(function(d){ if (d.y <= ly){ ctx.fillStyle = "#8e3fa8"; ctx.beginPath(); ctx.ellipse(d.x, d.y, 2.6, 3.4, 0, 0, 6.2832); ctx.fill(); } });
        G.grab = {x:tx - 10, y:tTop, w:20, h:tBot - tTop}; G.drip = [tx, tBot];
        zoomPt = [bx + bw * 0.7, ly + (by + bh - ly) * 0.5];
        D.T(ctx, "permanganate", Math.min(tx + 14, 10 + mw - 8 - D.tw(ctx, "permanganate", 11, 800)), tTop + 10, {s:11, w:800, c:"#8e3fa8", a:"left"});
        if (!act) D.tag(ctx, "hors du bécher : plus de réaction", bx + bw / 2, by + bh - 16, {s:11, c:D.RED});
        else if (st.hint){ var hn = tx + 14 + D.tw(ctx, "↔ déplace le compte-gouttes", 11, 700) < 10 + mw - 6 ? "↔ déplace le compte-gouttes" : "↔ déplace-le"; D.T(ctx, hn, tx + 14, tTop + 26, {s:11, w:700, c:D.MUT, a:"left"}); }
      }
      /* contour du bécher */
      ctx.beginPath(); ctx.moveTo(bx - 6, by - 3); ctx.quadraticCurveTo(bx, by - 1, bx, by + 6); ctx.lineTo(bx, by + bh - 8); ctx.quadraticCurveTo(bx, by + bh, bx + 8, by + bh); ctx.lineTo(bx + bw - 8, by + bh); ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 8); ctx.lineTo(bx + bw, by);
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); RD.shine(ctx, D, [[bx + bw - 9, by + 12], [bx + bw - 9, by + bh - 16]]);
      if (bx + bw + 12 + D.tw(ctx, r.sol, 11, 700) < W - 14) D.T(ctx, r.sol, bx + bw + 12, by + bh - 8, {s:11, w:700, c:D.MUT, a:"left"});
      else D.T(ctx, r.sol, bx + bw / 2, by + bh + 12 > sy + sh - 4 ? by + bh - 8 : by + bh + 11, {s:11, w:700, c:D.MUT});
      /* ---- loupe : entités ---- */
      var zx, zy, zw, zh;
      zx = 10; zy = sy + sh + 10; zw = W - 20; zh = mob ? 220 : 240; D.card(ctx, zx, zy, zw, zh);
      D.line(ctx, [[zoomPt[0], zoomPt[1] + 7], [zoomPt[0], r.mode === "sol" ? by + bh : sy + sh - 2]], "rgba(19,35,58,.3)", 1.2, [4, 3]);
      ctx.save(); ctx.beginPath(); ctx.arc(zoomPt[0], zoomPt[1], 7, 0, 6.2832); ctx.strokeStyle = D.BLUE; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
      D.T(ctx, "à l'échelle des entités", zx + 12, zy + 14, {s:11, w:800, c:D.MUT, a:"left"});
      var col2 = r.mode === "metal" && zw > 440, ew2 = col2 ? zw * 0.58 : zw;
      if (!col2) D.T(ctx, "e⁻ transférés : " + (act ? nTr : 0) + " / " + N, zx + zw - 12, zy + 14, {s:11, w:800, c:D.ORANGE, a:"right"});
      entities(zx, zy + 22, ew2, zh - 22, act);
      if (col2){
        var cx3 = zx + ew2 + 6, cw3 = zw - ew2 - 18, ty0 = zy + zh * 0.28, f5 = 14;
        while (f5 > 11 && Math.max(RD.eqW(ctx, D, r.o[1], f5), RD.eqW(ctx, D, r.r[1], f5)) + 40 > cw3) f5 -= 0.5;
        D.tag(ctx, "× " + R.f, cx3 + 15, ty0, {s:12, c:D.BLUE}); RD.eq(ctx, D, r.o[1], cx3 + 36, ty0, f5, D.BLUE);
        D.tag(ctx, "× " + O.f, cx3 + 15, ty0 + 30, {s:12, c:D.RED}); RD.eq(ctx, D, r.r[1], cx3 + 36, ty0 + 30, f5, D.RED);
        D.T(ctx, "e⁻ transférés", cx3 + cw3 / 2 + 6, ty0 + 68, {s:mob ? 11 : 12.5, w:800, c:D.MUT});
        D.T(ctx, (act ? nTr : 0) + " / " + N, cx3 + cw3 / 2 + 6, ty0 + 96, {s:mob ? 22 : 26, w:800, c:D.ORANGE});
      }
      /* ---- demi-équations ---- */
      var ey = zy + zh + 10, eh = H - ey - 10; D.card(ctx, 10, ey, W - 20, eh);
      var lines = [["oxydation", r.o, R.f, D.BLUE, "cédés"], ["réduction", r.r, O.f, D.RED, "captés"]];
      var x0 = 22, x1 = W - 22, fs0 = 13, pillW = 34;
      lines.forEach(function(L, q){
        var yy = ey + 20 + q * 27, avail = x1 - (x0 + pillW + 8), t = L[1][0], fs = fs0, tag = (L[2] * (q ? O.n : R.n)) + " e⁻ " + L[4];
        var tagW = D.tw(ctx, tag, 11, 800) + 12;
        while (fs > 11 && RD.eqW(ctx, D, t, fs) > avail - tagW) fs -= 0.5;
        var showTag = RD.eqW(ctx, D, t, fs) <= avail - tagW;
        if (!showTag){ fs = fs0; while (fs > 11 && RD.eqW(ctx, D, t, fs) > avail) fs -= 0.5; if (RD.eqW(ctx, D, t, fs) > avail){ t = L[1][1]; fs = fs0; while (fs > 11 && RD.eqW(ctx, D, t, fs) > avail) fs -= 0.5; } }
        D.tag(ctx, "× " + L[2], x0 + pillW / 2, yy, {s:12, c:L[3]});
        RD.eq(ctx, D, t, x0 + pillW + 8, yy, fs, L[3]);
        if (showTag) D.T(ctx, tag, x1, yy, {s:11, w:800, c:D.ORANGE, a:"right"});
      });
      var yb = ey + 20 + 2 * 27 + 4; D.line(ctx, [[x0, yb - 15], [x1, yb - 15]], "rgba(19,35,58,.15)", 1);
      var bt = r.b[0], bfs = 13; while (bfs > 11 && D.tw(ctx, "bilan : " + bt, bfs, 800) > x1 - x0) bfs -= 0.5;
      if (D.tw(ctx, "bilan : " + bt, bfs, 800) > x1 - x0){ bt = r.b[1]; bfs = 13; while (bfs > 11 && D.tw(ctx, "bilan : " + bt, bfs, 800) > x1 - x0) bfs -= 0.5; }
      D.T(ctx, "bilan : " + bt, x0, yb + 4, {s:bfs, w:800, c:D.INK, a:"left"});
      /* lectures */
      function f2(v){ return (v < 0 ? "−" : "") + Math.abs(v).toFixed(2).replace(".", ","); }
      ro.set(0, O.a + " → " + O.p); ro.set(1, R.a + " → " + R.p); ro.set(2, "cédés : " + R.f + " × " + R.n + " = " + N + " ; captés : " + O.f + " × " + O.n + " = " + N);
      nt.set("Électrons cédés : " + R.f + " " + R.a + " × " + R.n + " e⁻ = " + N + " ; électrons captés : " + O.f + " " + O.a + " × " + O.n + " e⁻ = " + N + ". On additionne les demi-équations multipliées : les " + N + " électrons disparaissent du bilan. Charges du bilan : à gauche comme à droite, la somme est la même.", "ok");
      /* ---- dessin des entités ---- */
      function ion(x, y, rr, col, ring, q, a){ ctx.save(); ctx.globalAlpha = a == null ? 1 : a; RD.atom(ctx, D, x, y, rr, col); if (ring){ ctx.strokeStyle = ring; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, rr + 3, 0, 6.2832); ctx.stroke(); } if (q) D.T(ctx, q, x + rr + 7, y - rr - 2, {s:12, w:800, c:D.INK}); ctx.restore(); }
      function elec(x, y, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = al == null ? 1 : al; ctx.fillStyle = dk ? "rgba(255,210,122,.28)" : "rgba(242,182,31,.25)"; ctx.beginPath(); ctx.arc(x, y, 8.5, 0, 6.2832); ctx.fill();
        ctx.fillStyle = dk ? "#ffd27a" : "#f2b61f"; ctx.strokeStyle = dk ? "#0d1420" : "#7a5a00"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, 5, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }); }
      function mix(a, b, t){ var A = D.hex(a), B = D.hex(b); return "#" + [0, 1, 2].map(function(q){ var v = Math.round(A[q] + (B[q] - A[q]) * t); return (v < 16 ? "0" : "") + v.toString(16); }).join(""); }
      function entities(x, y, w, h, on){
        var U = on ? ph : {app:0, tr:0, cv:0}, nt2 = on ? nTr : 0, rr = Math.max(9, Math.min(19, h / 10.5, w / 18));
        if (r.mode === "metal"){
          var rows = Math.max(4, Math.floor((h - 44) / (2 * rr))), y0 = y + (h - 30 - rows * 2 * rr) / 2 + rr, fx = x + 16 + 3 * rr, mid = Math.floor(rows / 2);
          function dRow(i2){ return R.f === 1 ? mid : i2 === 0 ? mid - 1 : mid + 1; }
          function aRow(i2){ return O.f === 1 ? mid : O.f === 2 ? (i2 === 0 ? mid - 1 : mid + 1) : mid - 2 + i2 * 2; }
          var dIdx = []; for (i = 0; i < R.f; i++) dIdx.push(dRow(i));
          /* réseau métallique : deux colonnes, la colonne avant porte les atomes qui vont céder des électrons */
          for (j = 0; j < rows; j++){ ion(fx - 2 * rr, y0 + j * 2 * rr, rr, R.mc); if (dIdx.indexOf(j) < 0) ion(fx, y0 + j * 2 * rr, rr, R.mc); }
          D.T(ctx, R.s + " (métal)", fx - rr, y + h - 18, {s:11, w:800, c:D.MUT});
          var aPos = [], dPos = [];
          for (i = 0; i < O.f; i++){ var sx = x + w - 22 - rr - (i % 2) * rr * 1.2, sy2 = y0 + aRow(i) * 2 * rr + Math.sin(st.T * 1.3 + i) * 3 * (1 - U.app), tx2 = fx + 2 * rr + 2, ty = y0 + aRow(i) * 2 * rr;
            var px = D.lerp(sx, tx2 + rr * 0.6, U.app), py = D.lerp(sy2, ty, U.app); if (U.cv > 0){ px = D.lerp(tx2 + rr * 0.6, tx2, U.cv); } aPos.push([px, py]); }
          for (i = 0; i < R.f; i++){ var dy0 = y0 + dIdx[i] * 2 * rr, ddx = fx + U.cv * (w * 0.45) , ddy = dy0 + U.cv * (i ? 1 : -1) * rr * 0.8 - U.cv * rr; dPos.push([ddx, ddy]); }
          /* oxydants qui arrivent, puis se déposent en métal */
          aPos.forEach(function(p, i2){ var got = Math.max(0, Math.min(O.n, nt2 - i2 * O.n)); var col = U.cv > 0 ? mix(O.ic, O.mc, U.cv) : O.ic;
            ion(p[0], p[1], rr, col, U.cv < 0.5 ? D.RED : null, U.cv < 0.5 ? O.q : ""); for (var e2 = 0; e2 < got && U.cv < 0.3; e2++) elec(p[0] - rr * 0.2 + e2 * 7 - (got - 1) * 3.5, p[1] + rr + 5); });
          /* réducteurs qui cèdent leurs électrons, puis partent en solution */
          dPos.forEach(function(p, i2){ var col = U.cv > 0 ? mix(R.mc, R.ic, U.cv) : R.mc; ion(p[0], p[1], rr, col, U.cv < 0.5 ? D.BLUE : null, U.cv > 0.5 ? R.q : "");
            var left = on ? Math.max(0, Math.min(R.n, (i2 + 1) * R.n - nt2 - (U.tr > 0 && U.tr < 1 && Math.floor(U.tr * N) < N && Math.floor(Math.floor(U.tr * N) / R.n) === i2 ? 1 : 0))) : R.n;
            if (U.cv < 0.05) for (var e4 = 0; e4 < left; e4++) elec(p[0] + rr * 0.55 + (e4 % 2) * 2, p[1] - rr * 0.35 + e4 * 9 - (left - 1) * 4.5); });
          /* électrons en vol */
          if (on && U.tr > 0 && U.tr < 1){ var kf = U.tr * N, kk = Math.floor(kf), fr = kf - kk; if (kk < N){ var a0 = dPos[Math.floor(kk / R.n)], a1 = aPos[Math.floor(kk / O.n)], tr; for (tr = 5; tr >= 0; tr--){ var f3 = fr - tr * 0.05; if (f3 < 0) continue; var ex = D.lerp(a0[0], a1[0], f3), ey2 = D.lerp(a0[1], a1[1], f3) - Math.sin(f3 * Math.PI) * rr * 1.6; elec(ex, ey2, tr ? 0.5 - tr * 0.08 : 1); } } }
          /* étiquettes */
          var labA = U.cv > 0.5 ? O.s + " déposé" : O.ion, labD = U.cv > 0.5 ? R.ion + " en solution" : "", lp = aPos[aPos.length - 1];
          D.T(ctx, labA, Math.min(x + w - 10 - D.tw(ctx, labA, 11, 800) / 2, Math.max(lp[0] + 30, fx + 2 * rr + 40)), Math.min(y + h - 6, lp[1] + rr + 16), {s:11, w:800, c:U.cv > 0.5 ? D.shade(O.mc, -0.3) : D.BLUE});
          if (labD) D.T(ctx, labD, Math.min(x + w - 10 - D.tw(ctx, labD, 11, 800) / 2, Math.max(x + 10 + D.tw(ctx, labD, 11, 800) / 2, dPos[0][0])), Math.min(y + h - 8, dPos[dPos.length - 1][1] + rr + 16), {s:11, w:800, c:D.MUT});
        } else {
          /* 5 Fe²⁺ à gauche, MnO₄⁻ et 8 H⁺ à droite */
          var cx2 = x + w * 0.66, cy2 = y + h * 0.48, fxl = x + 24 + rr, gap = (h - 30) / 5, dl = [];
          for (i = 0; i < 5; i++){ var yy2 = y + 8 + gap * (i + 0.5) + Math.sin(st.T + i) * 2; dl.push([fxl + Math.sin(st.T * 0.7 + i * 1.3) * 3, yy2]);
            ion(dl[i][0], dl[i][1], rr * 0.68, U.cv > 0 ? mix(R.mc, R.ic, U.cv) : R.mc, U.cv < 0.5 ? D.BLUE : null, ""); D.T(ctx, U.cv > 0.5 ? "3+" : "2+", dl[i][0] + rr * 0.68 + 7, dl[i][1], {s:11, w:800, c:D.INK, a:"left"}); }
          D.T(ctx, U.cv > 0.5 ? "5 Fe³⁺" : "5 Fe²⁺", fxl, y + h - 6, {s:11, w:800, c:D.MUT});
          /* MnO₄⁻ → Mn²⁺ + 4 H₂O */
          var d0 = rr * 1.5, oxs = [[0, -1], [0.95, 0.35], [-0.95, 0.35], [0, 0.95]];
          oxs.forEach(function(v, q){ var ox2 = cx2 + v[0] * d0 * (1 + U.cv * 1.2), oy2 = cy2 + v[1] * d0 * (1 + U.cv * 1.2); if (U.cv < 0.5) D.line(ctx, [[cx2, cy2], [ox2, oy2]], dk ? "#8a97aa" : "#7d8796", 2.4);
            RD.atom(ctx, D, ox2, oy2, rr * 0.62, "#d63a2f");
            for (var hh = 0; hh < 2; hh++){ var hk = q * 2 + hh, ang = hk / 8 * 6.2832 + st.T * 0.3 * (1 - U.app), hx0 = cx2 + Math.cos(ang) * d0 * 2.4, hy0 = cy2 + Math.sin(ang) * d0 * 2.1, hx1 = ox2 + (hh ? 1 : -1) * rr * 0.6, hy1 = oy2 + rr * 0.45;
              RD.atom(ctx, D, D.lerp(hx0, hx1, U.cv), D.lerp(hy0, hy1, U.cv), rr * 0.38, "#eef1f5"); if (U.cv < 0.5) D.T(ctx, "+", D.lerp(hx0, hx1, U.cv) + rr * 0.5, D.lerp(hy0, hy1, U.cv) - rr * 0.4, {s:11, w:800, c:D.INK}); } });
          RD.atom(ctx, D, cx2, cy2, rr * 0.85, U.cv > 0 ? mix(O.mc, O.ic, U.cv) : O.mc);
          D.T(ctx, U.cv > 0.5 ? "Mn²⁺ + 4 H₂O" : "MnO₄⁻ + 8 H⁺", cx2, y + h - 6, {s:11, w:800, c:D.MUT});
          if (on && U.tr > 0 && U.tr < 1){ var kf2 = U.tr * 5, k2 = Math.floor(kf2), fr2 = kf2 - k2; if (k2 < 5){ var p0 = dl[k2]; for (var tr2 = 5; tr2 >= 0; tr2--){ var f4 = fr2 - tr2 * 0.05; if (f4 < 0) continue; elec(D.lerp(p0[0], cx2, f4), D.lerp(p0[1], cy2, f4) - Math.sin(f4 * Math.PI) * 14, tr2 ? 0.5 - tr2 * 0.08 : 1); } } }
          for (var e3 = 0; e3 < nt2 && U.cv < 0.3; e3++) elec(cx2 - 14 + e3 * 7, cy2 - d0 - rr * 0.9 - 8);
        }
      }
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; var r = RDX[+rx.value], act = active();
      if (act){
        if (st.hold > 0){ st.hold += dt; if (st.hold > 2.5){ if (demo.on){ rx.set((+rx.value + 1) % RDX.length); } reset(); } }
        else { st.cyc = Math.min(1, st.cyc + dt / 6.5); if (st.cyc >= 1) st.hold = 0.001; } }
      if (r.mode === "sol" && act && G.drip && st.hold === 0){ st.dripT = (st.dripT || 0) + dt; if (st.dripT > 0.7){ st.dripT = 0; st.drops.push({x:G.drip[0], y:G.drip[1], v:0, t:0}); } }
      st.drops.forEach(function(d){ d.v += 600 * dt; d.y += d.v * dt; if (d.y > (G.ly || 1e9)) d.t += dt; });
      st.drops = st.drops.filter(function(d){ return d.t < 1; });
      render();
    });
    lp.play();
  }
});

/* ---------- nombres d'oxydation ---------- */
var ESP = [
  {f: "MnO₄⁻", q: -1, at: [["Mn", 1, null], ["O", 4, -2]], rep: 7},
  {f: "Cr₂O₇²⁻", q: -2, at: [["Cr", 2, null], ["O", 7, -2]], rep: 6},
  {f: "H₂SO₄", q: 0, at: [["H", 2, 1], ["S", 1, null], ["O", 4, -2]], rep: 6},
  {f: "ClO₄⁻", q: -1, at: [["Cl", 1, null], ["O", 4, -2]], rep: 7},
  {f: "HNO₃", q: 0, at: [["H", 1, 1], ["N", 1, null], ["O", 3, -2]], rep: 5},
  {f: "NH₃", q: 0, at: [["N", 1, null], ["H", 3, 1]], rep: -3},
  {f: "CO₂", q: 0, at: [["C", 1, null], ["O", 2, -2]], rep: 4},
  {f: "CH₄", q: 0, at: [["C", 1, null], ["H", 4, 1]], rep: -4},
  {f: "Fe₂O₃", q: 0, at: [["Fe", 2, null], ["O", 3, -2]], rep: 3},
  {f: "H₂O₂", q: 0, at: [["H", 2, 1], ["O", 2, null]], rep: -1},
  {f: "NaH", q: 0, at: [["Na", 1, 1], ["H", 1, null]], rep: -1},
  {f: "S₄O₆²⁻", q: -2, at: [["S", 4, null], ["O", 6, -2]], rep: 2.5, moy: true},
  {f: "CH₃CH₂OH (éthanol)", q: 0, at: [["C", 2, null], ["H", 6, 1], ["O", 1, -2]], rep: -2, moy: true},
  {f: "CH₃CHO (éthanal)", q: 0, at: [["C", 2, null], ["H", 4, 1], ["O", 1, -2]], rep: -1, moy: true},
  {f: "CH₃COOH (acide éthanoïque)", q: 0, at: [["C", 2, null], ["H", 4, 1], ["O", 2, -2]], rep: 0, moy: true},
  {f: "Cl₂", q: 0, at: [["Cl", 2, null]], rep: 0}
];
/* structures 3D des espèces (boules et bâtons, moteur MOL3) : distances en Å, géométries simplifiées */
var NOXG = (function(){
  var X = {}, SQ = 1 / Math.sqrt(3), T = [[SQ, SQ, SQ], [SQ, -SQ, -SQ], [-SQ, SQ, -SQ], [-SQ, -SQ, SQ]];
  function M(){ return window.MOL3; }
  function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; } function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function nrm(a){ var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; } function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  function tet3(u){ var e1 = nrm(cross(u, Math.abs(u[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0])), e2 = cross(u, e1), out = [];
    [0, 2.094, 4.189].forEach(function(ph){ out.push(add(mul(u, -1 / 3), mul(add(mul(e1, Math.cos(ph)), mul(e2, Math.sin(ph))), Math.sqrt(8) / 3))); }); return out; }
  function rotA(v, k, a){ var c = Math.cos(a), s = Math.sin(a), kv = cross(k, v), kd = k[0] * v[0] + k[1] * v[1] + k[2] * v[2]; return add(add(mul(v, c), mul(kv, s)), mul(k, kd * (1 - c))); }
  var COL = {Mn:"#8e3fa8", Cr:"#2f9aa0", Fe:"#b06a3a"}, RAD = {Mn:0.5, Cr:0.5, Fe:0.46};
  function mk(){ var A = [], B = []; return {A:A, B:B, at:function(el, p){ A.push({el:el, p:p, col:COL[el], r:RAD[el]}); return A.length - 1; }, bd:function(i, j, o, a){ B.push({i:i, j:j, o:o || 1, a:a}); }}; }
  function fin(m){ var c = [0, 0, 0], n = 0; m.A.forEach(function(a){ if (a.el !== "H"){ c = add(c, a.p); n++; } }); c = mul(c, 1 / Math.max(1, n)); m.A.forEach(function(a){ a.p = sub(a.p, c); }); return {atoms:m.A, bonds:m.B}; }
  function oxoTet(el, d){ var m = mk(), c0 = m.at(el, [0, 0, 0]); T.forEach(function(t, i){ var o = m.at("O", mul(t, d)); m.bd(c0, o, i < 3 ? 2 : 1); }); return fin(m); }
  function chainC2(kind){ /* éthanol, éthanal, acide éthanoïque */
    var m = mk(), c1 = m.at("C", [0, 0, 0]), u = [1, 0, 0], p2 = mul(u, 1.52), c2 = m.at("C", p2); m.bd(c1, c2);
    tet3(u).forEach(function(t){ var h = m.at("H", mul(t, 1.09)); m.bd(c1, h); });
    var back = nrm(sub([0, 0, 0], p2));
    if (kind === "ol"){ var d = tet3(back), o = m.at("O", add(p2, mul(d[0], 1.43))); m.bd(c2, o); [d[1], d[2]].forEach(function(t){ var h = m.at("H", add(p2, mul(t, 1.09))); m.bd(c2, h); });
      var op = m.A[o].p, wv = nrm(sub(p2, op)), c1d = rotA(wv, [0, 0, 1], 1.91), c2d = rotA(wv, [0, 0, 1], -1.91), dh = Math.hypot.apply(null, add(op, c1d)) > Math.hypot.apply(null, add(op, c2d)) ? c1d : c2d, ho = m.at("H", add(op, mul(dh, 0.96))); m.bd(o, ho); }
    else { var n = [0, 0, 1], dO = rotA(back, n, 2.094), dX = rotA(back, n, -2.094), o1 = m.at("O", add(p2, mul(dO, 1.21))); m.bd(c2, o1, 2);
      if (kind === "al"){ var h2 = m.at("H", add(p2, mul(dX, 1.10))); m.bd(c2, h2); }
      else { var op2 = add(p2, mul(dX, 1.34)), o2 = m.at("O", op2); m.bd(c2, o2); var dh2 = rotA(nrm(sub(p2, op2)), n, -1.85), h3 = m.at("H", add(op2, mul(dh2, 0.97))); m.bd(o2, h3); } }
    return fin(m); }
  X.build = function(f){
    var m, i;
    if (f === "MnO₄⁻") return oxoTet("Mn", 1.6);
    if (f === "ClO₄⁻") return oxoTet("Cl", 1.45);
    if (f === "Cr₂O₇²⁻"){ m = mk(); var ob = m.at("O", [0, 0, 0]); [[-1.59, -0.81, 0], [1.59, -0.81, 0]].forEach(function(p){ var cr = m.at("Cr", p); m.bd(cr, ob); tet3(nrm(sub([0, 0, 0], p))).forEach(function(d, j){ var o = m.at("O", add(p, mul(d, 1.62))); m.bd(cr, o, j < 2 ? 2 : 1); }); }); return fin(m); }
    if (f === "H₂SO₄"){ m = mk(); var s0 = m.at("S", [0, 0, 0]); T.forEach(function(t, j){ var o = m.at("O", mul(t, j < 2 ? 1.43 : 1.57)); m.bd(s0, o, j < 2 ? 2 : 1); if (j >= 2){ var op = mul(t, 1.57), h = m.at("H", add(op, mul(tet3(nrm(mul(t, -1)))[0], 0.97))); m.bd(o, h); } }); return fin(m); }
    if (f === "HNO₃"){ m = mk(); var n0 = m.at("N", [0, 0, 0]), o1 = m.at("O", [0, 1.21, 0]), o2 = m.at("O", [1.21 * Math.cos(3.665), 1.21 * Math.sin(3.665), 0]), p3 = [1.40 * Math.cos(-0.524), 1.40 * Math.sin(-0.524), 0], o3 = m.at("O", p3), h = m.at("H", add(p3, [0.97 * Math.cos(0.84), 0.97 * Math.sin(0.84), 0]));
      m.bd(n0, o1, 2); m.bd(n0, o2); m.bd(n0, o3); m.bd(o3, h); return fin(m); }
    if (f === "NH₃"){ m = mk(); var nn = m.at("N", [0, 0, 0]); [T[1], T[2], T[3]].forEach(function(t){ var h = m.at("H", mul(t, 1.01)); m.bd(nn, h); }); return fin(m); }
    if (f === "CO₂"){ m = mk(); var cc = m.at("C", [0, 0, 0]); [-1, 1].forEach(function(sg){ var o = m.at("O", [sg * 1.16, 0, 0]); m.bd(cc, o, 2); }); return fin(m); }
    if (f === "CH₄"){ m = mk(); var c4 = m.at("C", [0, 0, 0]); T.forEach(function(t){ var h = m.at("H", mul(t, 1.09)); m.bd(c4, h); }); return fin(m); }
    if (f === "Fe₂O₃"){ m = mk(); var f1 = m.at("Fe", [-1.05, 0, 0]), f2 = m.at("Fe", [1.05, 0, 0]); [[0, 1.3, 0.35], [0, -1.3, 0.35], [0, 0, -1.35]].forEach(function(p){ var o = m.at("O", p); m.bd(f1, o, 1, 0.35); m.bd(f2, o, 1, 0.35); }); return fin(m); }
    if (f === "H₂O₂"){ m = mk(); var a1 = m.at("O", [-0.735, 0, 0]), a2 = m.at("O", [0.735, 0, 0]), h1 = m.at("H", add([-0.735, 0, 0], mul([-0.087, 0.996, 0], 0.97))), h2 = m.at("H", add([0.735, 0, 0], mul([0.087, 0.996 * Math.cos(1.94), 0.996 * Math.sin(1.94)], 0.97)));
      m.bd(a1, a2); m.bd(a1, h1); m.bd(a2, h2); return fin(m); }
    if (f === "NaH"){ m = mk(); var na = m.at("Na", [-1.0, 0, 0]), hh = m.at("H", [1.0, 0, 0]); m.A[hh].r = 0.36; m.bd(na, hh, 1, 0.35); return fin(m); }
    if (f === "S₄O₆²⁻"){ m = mk(); var P2 = [-1.025, 0, 0], P3 = [1.025, 0, 0], P1 = add(P2, mul([-0.242, 0.97, 0], 2.05)), P4 = add(P3, mul(nrm([0.242, -0.75, 0.62]), 2.05));
      var s1 = m.at("S", P1), s2 = m.at("S", P2), s3 = m.at("S", P3), s4 = m.at("S", P4); m.bd(s1, s2); m.bd(s2, s3); m.bd(s3, s4);
      [[s1, P1, P2], [s4, P4, P3]].forEach(function(q){ tet3(nrm(sub(q[2], q[1]))).forEach(function(d, j){ var o = m.at("O", add(q[1], mul(d, 1.45))); m.bd(q[0], o, j < 2 ? 2 : 1); }); }); return fin(m); }
    if (f === "CH₃CH₂OH (éthanol)") return chainC2("ol");
    if (f === "CH₃CHO (éthanal)") return chainC2("al");
    if (f === "CH₃COOH (acide éthanoïque)") return chainC2("oic");
    if (f === "Cl₂"){ m = mk(); var l1 = m.at("Cl", [-1.0, 0, 0]), l2 = m.at("Cl", [1.0, 0, 0]); m.bd(l1, l2); return fin(m); }
    return fin(mk());
  };
  return X;
})();
SFA.sim({
  id: "c6-c07-nombre-oxydation", ch: "c07", tag: "Classique",
  titre: "Trouver un nombre d'oxydation : la somme égale la charge",
  resume: "L'espèce en 3D, les nombres d'oxydation connus et une balance : le n.o. inconnu change jusqu'à ce que la somme des n.o. égale la charge de l'espèce.",
  but: "Fais tourner l'espèce à la souris. Le n.o. de l'atome cerclé change pas à pas ; la balance compare la somme des n.o. (à gauche) à la charge de l'espèce (à droite) et se met à l'équilibre quand elles sont égales : l'équation donne alors la valeur. Règle-le toi-même : clique sur la moitié haute de l'atome cerclé (+1) ou basse (−1), ou utilise le curseur. Regarde la série éthanol → éthanal → acide éthanoïque.",
  aRetenir: "Règles : somme des n.o. = charge de l'espèce ; O = −2 (sauf peroxydes : −1) ; H = +1 (sauf hydrures métalliques : −1) ; corps simple : 0. Une oxydation fait augmenter le n.o., une réduction le fait diminuer. Pour la série éthanol → éthanal → acide éthanoïque, le n.o. moyen du carbone passe de −2 à −1 puis à 0 : deux oxydations successives.",
  piege: "Le n.o. n'est pas la charge réelle : dans CO₂, le carbone n'a pas une charge de +4. Un n.o. moyen peut être fractionnaire (S₄O₆²⁻ : +2,5) ; il décrit alors une moyenne sur les atomes du même élément. Fe₂O₃ et NaH sont des solides ioniques : on en montre un motif. Notion utile pour équilibrer les équations ; elle n'est pas au programme de Terminale en France.",
  build: function(k, S){
    var D = LABC, M3 = MOL3, c = k.canvas(574, {studio:true});
    c.nightMap = {"#e8eef8":"#e8eef8"};   /* couleurs de nuit déjà choisies ici : ne pas les traduire une seconde fois */
    D.adapt(c, function(w){ return 10 + 64 + 10 + 330 + 10 + 170 + 10; });
    function stop(){ demo.stop(); }
    var es = k.select("Espèce", ESP.map(function(e, i){ return [i, e.f]; }), 0, function(){ stop(); g.set(0); });
    var g = k.slider("n.o. de l'atome cerclé", -4, 8, 0.5, 0, "", stop);
    k.button("n.o. −1", function(){ stop(); g.set(g.value - 1); render(); }); k.button("n.o. +1", function(){ stop(); g.set(g.value + 1); render(); });
    var demo = D.demo(k, function(){ st.di = 0; es.set(NDEMO[0]); g.set(0); st.hold = 0; });
    var ro = k.readouts(["Σ des n.o.", "Charge de l'espèce", "Équilibre"]);
    var nt = k.note("", "");
    var NDEMO = [0, 12, 13, 14, 2, 1, 5, 6, 7, 9, 3, 4, 8, 10, 11, 15];
    var st = {T:0, step:0, hold:0, di:0, th:0, v:{a:-0.5, b:0.35}, ph:0, drag:null, idle:9, key:-1, mol:null, hint:true}, G = {};
    function sg(v){ return v === 0 ? "0" : (v > 0 ? "+" : "−") + S.fmt(Math.abs(v), 1); }
    function par(v){ return v === 0 ? "0" : "(" + sg(v) + ")"; }
    c.pointer(function(type, pt){
      var u = G.u, on = u && Math.hypot(pt.x - u[0], pt.y - u[1]) < u[2] + 10;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : on ? "pointer" : (pt.y > G.my && pt.y < G.my + G.mh ? "grab" : "default"); return; }
      if (type === "down"){ if (on){ stop(); st.hint = false; g.set(g.value + (pt.y < u[1] ? 1 : -1)); render(); return; }
        if (pt.y > G.my && pt.y < G.my + G.mh){ stop(); st.drag = {x:pt.x, y:pt.y}; } }
      if (type === "drag" && st.drag){ st.v.a += (pt.x - st.drag.x) * 0.012; st.v.b = D.clamp(st.v.b + (pt.y - st.drag.y) * 0.012, -1.3, 1.3); st.drag.x = pt.x; st.drag.y = pt.y; st.idle = 0; render(); }
      if (type === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, ei = +es.value, e = ESP[ei], x = g.value;
      if (st.key !== ei){ st.key = ei; st.mol = NOXG.build(e.f); var chain = /CH₃/.test(e.f); st.v0 = chain ? {a:0.5, b:-0.3, amp:0.16} : {a:e.f === "NaH" ? 2.64 : -0.5, b:0.35, amp:0.45};
        /* encombrement projeté sur les vues de la démo : la molécule remplit le panneau, quelle que soit sa forme */
        var mx = 0.5, my2 = 0.5; [-1, 0, 1].forEach(function(sg2){ st.mol.atoms.forEach(function(a3){ var r3 = M3.rot(a3.p, st.v0.a + sg2 * st.v0.amp, st.v0.b), rad = (a3.r || M3.RAD[a3.el] || 0.4) * 0.9; mx = Math.max(mx, Math.abs(r3[0]) + rad); my2 = Math.max(my2, Math.abs(r3[1]) + rad); }); });
        st.ext2 = [mx * 1.05, my2 * 1.05]; if (!st.drag){ st.v.a = st.v0.a; st.v.b = st.v0.b; st.ph = 0; } }
      var tot = 0, known = 0, unk = null; e.at.forEach(function(a){ if (a[2] === null){ unk = a; tot += a[1] * x; } else { tot += a[1] * a[2]; known += a[1] * a[2]; } });
      var ok = Math.abs(tot - e.q) < 1e-9, nm = e.f.split(" (")[0];
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = "n.o.(" + unk[0] + ") = " + (ok ? sg(x) : "?"), small = nm + " · charge de l'espèce : " + sg(e.q) + (e.moy ? " · n.o. moyen" : "");
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 23 : 26, ss:14, c:ok ? D.GREEN : null});
      var rt = ok ? "Σ = charge = " + sg(e.q) : "Σ = " + sg(tot) + (tot < e.q ? " < " : " > ") + sg(e.q);
      D.tag(ctx, rt, W - 24 - D.tagW(ctx, rt, {s:14}) / 2, 10 + ch * 0.36, {s:14, c:ok ? D.GREEN : D.ORANGE});
      /* ---- espèce en 3D ---- */
      var my = 10 + ch + 10, mh = 330, mol = st.mol; G.my = my; G.mh = mh - 70;
      D.card(ctx, 10, my, W - 20, mh, {fill:"rgba(255,255,255,.92)"});
      var ext = M3.extent(mol.atoms), mzh = mh - 86, PW = mob ? 82 : 120, ex2 = st.ext2 || [ext, ext], sc = Math.min((W - 20 - 2 * PW - 16) / (2 * ex2[0]), (mzh - 30) / (2 * ex2[1]), 80), cx = W / 2, cy = my + 18 + mzh / 2;
      var A2 = mol.atoms.map(function(a){ return {el:a.el, p:a.p, col:a.col, r:a.r, lab:a.el === "H" ? null : a.el}; }), pr;
      ctx.save(); ctx.beginPath(); ctx.rect(10, my, W - 20, mzh + 18); ctx.clip();
      D.raw(ctx, function(){ pr = M3.draw(ctx, A2, mol.bonds, st.v, {sc:sc, cx:cx, cy:cy, night:dk}); });
      ctx.restore();
      /* atomes de n.o. inconnu : filet fin à 8 px ; une étiquette par élément */
      var uIdx = [], kn = {}; A2.forEach(function(a, ai){ if (a.el === unk[0]) uIdx.push(ai); else if (!kn[a.el] || pr[ai].x > pr[kn[a.el]].x) kn[a.el] = ai; });
      var UC = ok ? D.GREEN : "#b07800";
      var RC = ok ? (dk ? "#4fd0a0" : "#0f7a5c") : (dk ? "#f0c060" : "#b07800");
      var bonded2 = uIdx.length === 2 && mol.bonds.some(function(b){ return (b.i === uIdx[0] && b.j === uIdx[1]) || (b.i === uIdx[1] && b.j === uIdx[0]); });
      if (bonded2){ var q1 = pr[uIdx[0]], q2 = pr[uIdx[1]], Rr = Math.max(q1.r, q2.r) + 8, Lr = Math.hypot(q2.x - q1.x, q2.y - q1.y), an = Math.atan2(q2.y - q1.y, q2.x - q1.x);
        D.raw(ctx, function(){ ctx.save(); ctx.translate((q1.x + q2.x) / 2, (q1.y + q2.y) / 2); ctx.rotate(an); ctx.strokeStyle = RC; ctx.lineWidth = 1; D.rr(ctx, -Lr / 2 - Rr, -Rr, Lr + 2 * Rr, 2 * Rr, Rr); ctx.stroke(); ctx.restore(); }); }
      else uIdx.forEach(function(ai){ var q = pr[ai]; D.raw(ctx, function(){ ctx.strokeStyle = RC; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q.x, q.y, q.r + 8, 0, 6.2832); ctx.stroke(); }); });
      var u0 = uIdx.slice().sort(function(a, b){ return pr[a].y - pr[b].y; })[0], qu = pr[u0]; G.u = [qu.x, qu.y, qu.r + 8];
      /* pastilles fixées à l'écran : atome cherché à gauche, éléments connus à droite, rangés selon la hauteur de l'atome visé.
         Hauteur de la pastille et atome visé sont cherchés une fois par espèce, sur toute la rotation de la démo, pour que le trait
         ne traverse aucun autre atome ; si l'élève tourne la molécule et qu'un trait en rencontre un, on cherche de nouveau. */
      var PS = [{el:unk[0], left:true, txt:(uIdx.length > 1 && !mob ? unk[0] + " : " : "") + "x = " + sg(x), col:UC, big:true}];
      Object.keys(kn).forEach(function(el){ var v = e.at.filter(function(z){ return z[0] === el; })[0][2]; PS.push({el:el, left:false, txt:el + (mob ? " " : " : ") + sg(v), col:v > 0 ? D.RED : v < 0 ? D.BLUE : D.MUT}); });
      PS.forEach(function(q){ q.s = mob ? (q.big ? 14 : 13) : (q.big ? 15 : 14); q.w = D.tw(ctx, q.txt, q.s, 800) + 16; q.x = q.left ? 18 + q.w : W - 18 - q.w; });
      function posAt(va, vb){ return A2.map(function(a3){ var o = M3.proj(a3.p, {a:va, b:vb}, sc, cx, cy); return {x:o.x, y:o.y, r:Math.max(a3.el === "H" ? 3.2 : 5, (a3.r || M3.RAD[a3.el] || 0.4) * sc * 0.9 * o.s)}; }); }
      /* bout du trait : bord de l'atome (+ 2 px), ou filet de l'atome cherché */
      function endOf(P, ai, x0, y0, left){ var q = P[ai], dx = x0 - q.x, dy = y0 - q.y, l = Math.hypot(dx, dy) || 1, d = q.r + (left ? 8 : 2);
        if (left && bonded2){ var o = P[uIdx[0] === ai ? uIdx[1] : uIdx[0]], R2 = Math.max(q.r, o.r) + 8, ex3 = q.x - o.x, ey3 = q.y - o.y, el3 = Math.hypot(ex3, ey3) || 1, along = (dx * ex3 + dy * ey3) / (l * el3); d = along >= 0 ? R2 : Math.min(R2 / Math.max(0.05, Math.sqrt(1 - along * along)), l); }
        return [q.x + dx / l * d, q.y + dy / l * d]; }
      /* nombre d'atomes rencontrés par le trait (3 px de marge) */
      function hits(P, ai, x0, y0, left){ var E = endOf(P, ai, x0, y0, left), ux = E[0] - x0, uy = E[1] - y0, L2 = ux * ux + uy * uy || 1, k3 = 0;
        P.forEach(function(q, bi){ if (bi === ai || (left && bonded2 && uIdx.indexOf(bi) >= 0)) return; var u = D.clamp(((q.x - x0) * ux + (q.y - y0) * uy) / L2, 0, 1); if (Math.hypot(x0 + ux * u - q.x, y0 + uy * u - q.y) < q.r + 3) k3++; }); return k3; }
      function search(views){ var Ps = views.map(function(v){ return posAt(v[0], v[1]); }), nV = Ps.length, y0 = my + 44, y1 = my + mzh + 2, out = [];
        var opts = PS.map(function(q){ var o = []; A2.forEach(function(a3, ai){ if (a3.el !== q.el) return; var my3 = 0; Ps.forEach(function(P){ my3 += P[ai].y / nV; });
          for (var g3 = 0; g3 <= 12; g3++){ var yy = y0 + (y1 - y0) * g3 / 12, k4 = 0, len = 0; Ps.forEach(function(P){ k4 += hits(P, ai, q.x, yy, q.left); len += Math.hypot(P[ai].x - q.x, P[ai].y - yy) / nV; }); o.push({ai:ai, y:yy, ym:my3, c:k4 * 1000 + len + 0.6 * Math.abs(yy - my3) + 0.15 * Math.abs(yy - cy)}); } }); return o.sort(function(a4, b4){ return a4.c - b4.c; }); });
        out.push(opts[0][0]);
        if (opts.length === 2) out.push(opts[1][0]);
        if (opts.length === 3){ var best = null; opts[1].slice(0, 60).forEach(function(p1){ opts[2].slice(0, 60).forEach(function(p2){ if (Math.abs(p1.y - p2.y) < 32 || (p1.y - p2.y) * (p1.ym - p2.ym) < 0) return;
            var c3 = p1.c + p2.c + (Math.abs(p1.ym - p2.ym) < 14 ? 40 : 0); if (!best || c3 < best.c) best = {c:c3, a:p1, b:p2}; }); }); if (best) out.push(best.a, best.b); else out.push(opts[1][0], opts[2][0]); }
        return out; }
      var pk3 = ei + "_" + W + "_" + mzh;
      if (st.pk3 !== pk3 || (st.man && !st.drag && st.idle > 6)){ var neu = st.pk3 !== pk3; st.pk3 = pk3; st.man = false; var vs = []; for (i = -3; i <= 3; i++) vs.push([st.v0.a + st.v0.amp * i / 3, st.v0.b]); st.pl = search(vs); if (neu || !st.py) st.py = st.pl.map(function(q){ return q.y; }); }
      else if (st.drag || st.idle < 6){ var P0 = posAt(st.v.a, st.v.b), bad = st.pl.some(function(q, qi){ return hits(P0, q.ai, PS[qi].x, q.y, PS[qi].left) > 0; }) || (st.pl.length === 3 && (st.pl[1].y - st.pl[2].y) * (P0[st.pl[1].ai].y - P0[st.pl[2].ai].y) < 0); if (bad){ st.pl = search([[st.v.a, st.v.b]]); st.man = true; } }
      PS.forEach(function(q, qi){ var pl = st.pl[qi]; st.py[qi] += (pl.y - st.py[qi]) * 0.2; var yy = Math.abs(pl.y - st.py[qi]) < 0.5 ? pl.y : st.py[qi], hh = q.s + 9, tx = q.left ? 18 : W - 18 - q.w, E = endOf(pr, pl.ai, q.x, yy, q.left);
        D.line(ctx, [[q.x, yy], E], q.col, 1);
        D.raw(ctx, function(){ D.rr(ctx, tx, yy - hh / 2, q.w, hh, hh / 2); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? D.nhex(q.col) : q.col; ctx.lineWidth = 1; ctx.stroke(); });
        D.T(ctx, q.txt, tx + q.w / 2, yy + 0.5, {s:q.s, w:800, c:q.col}); });
      if (st.hint) D.T(ctx, mob ? "↻ fais-la tourner" : "↻ fais tourner · clic sur l'atome cerclé : +1 en haut, −1 en bas", W - 24, my + 14, {s:11, w:700, c:D.MUT, a:"right"});
      /* équation, au bas du panneau */
      var ey = my + mzh + 22; D.line(ctx, [[24, ey - 4], [W - 24, ey - 4]], dk ? "rgba(150,180,230,.2)" : "rgba(19,35,58,.1)", 1);
      var terms = e.at.map(function(a){ return a[2] === null ? (a[1] > 1 ? a[1] + " x" : "x") : (a[1] > 1 ? a[1] + " × " : "") + par(a[2]); });
      var eq = terms.join(" + ") + " = " + sg(e.q), efs = mob ? 16 : 18; while (efs > 12 && D.tw(ctx, eq, efs, 800) > W - 50) efs -= 0.5;
      D.T(ctx, eq, W / 2, ey + 16, {s:efs, w:800, c:D.INK});
      var sol = unk[1] === 1 ? "x = " + sg(e.q) + " − " + par(known) + " = " + sg(e.rep) : "x = (" + sg(e.q) + " − " + par(known) + ") / " + unk[1] + " = " + sg(e.rep) + (e.moy ? " (moyen)" : "");
      var sfs = mob ? 16 : 17; while (sfs > 12 && D.tw(ctx, sol, sfs, 800) > W - 50) sfs -= 0.5;
      ctx.save(); ctx.globalAlpha = ok ? 1 : 0.3; D.T(ctx, ok ? sol : "x = ?", W / 2, ey + 42, {s:sfs, w:800, c:ok ? D.GREEN : D.MUT}); ctx.restore();
      /* ---- balance ---- */
      var by0 = my + mh + 10, bh0 = H - by0 - 10; D.card(ctx, 10, by0, W - 20, bh0, {fill:"rgba(255,255,255,.92)"});
      var fx = W / 2, fy = by0 + 40, arm = Math.min(150, (W - 20) * 0.31), th = st.th, ca = Math.cos(th), sa = Math.sin(th);
      var Lx = fx - arm * ca, Ly = fy + arm * sa, Rx = fx + arm * ca, Ry = fy - arm * sa;
      D.shadow(ctx, fx, by0 + bh0 - 9, 46, 4, 0.18);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, fx - 6, 0, fx + 6, 0, dk ? [[0, "#2c3849"], [0.5, "#5d6b80"], [1, "#19212e"]] : [[0, "#9aa3ae"], [0.5, "#e2e6ec"], [1, "#7d8796"]]); ctx.fillRect(fx - 4, fy, 8, by0 + bh0 - 18 - fy);
        ctx.fillStyle = D.lin(ctx, 0, by0 + bh0 - 22, 0, by0 + bh0 - 12, dk ? [[0, "#3a4658"], [1, "#19212e"]] : [[0, "#d5dbe3"], [1, "#9aa3ae"]]); D.rr(ctx, fx - 40, by0 + bh0 - 22, 80, 10, 4); ctx.fill();
        ctx.strokeStyle = dk ? "#8a97aa" : "#8a95a3"; ctx.lineWidth = 1.2; for (var q2 = -3; q2 <= 3; q2++){ var an = q2 * 0.08; ctx.beginPath(); ctx.moveTo(fx + Math.sin(an) * 22, fy - Math.cos(an) * 22); ctx.lineTo(fx + Math.sin(an) * (q2 ? 27 : 30), fy - Math.cos(an) * (q2 ? 27 : 30)); ctx.stroke(); } });
      D.line(ctx, [[fx, fy], [fx - Math.sin(th) * 22, fy - Math.cos(th) * 22]], ok ? D.GREEN : D.ORANGE, 2.2);
      D.raw(ctx, function(){ ctx.save(); ctx.translate(fx, fy); ctx.rotate(-th); ctx.fillStyle = D.lin(ctx, 0, -5, 0, 5, dk ? [[0, "#5d6b80"], [1, "#2c3849"]] : [[0, "#e9edf2"], [1, "#8a95a3"]]); D.rr(ctx, -arm - 6, -4, 2 * arm + 12, 8, 4); ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
        ctx.fillStyle = dk ? "#e8eef8" : "#13233a"; ctx.beginPath(); ctx.moveTo(fx, fy - 7); ctx.lineTo(fx - 7, fy + 6); ctx.lineTo(fx + 7, fy + 6); ctx.closePath(); ctx.fill(); });
      /* plateaux : cordons longs, masse métallique gravée posée sur le plateau */
      function pan(px, py, lab, val, col){ var pw = Math.min(110, arm * 0.9), drop = 62, ty = py + drop;
        D.line(ctx, [[px, py], [px - pw / 2 + 6, ty]], dk ? "#8a97aa" : "#8a95a3", 1); D.line(ctx, [[px, py], [px + pw / 2 - 6, ty]], dk ? "#8a97aa" : "#8a95a3", 1);
        var mw = Math.max(54, D.tw(ctx, val, 17, 800) + 22), mhh = 26;
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, px - mw / 2, 0, px + mw / 2, 0, dk ? [[0, "#3a4658"], [0.5, "#7d889a"], [1, "#2c3849"]] : [[0, "#9aa3ae"], [0.45, "#eef1f5"], [1, "#7d8796"]]);
          ctx.beginPath(); ctx.moveTo(px - mw / 2 + 5, ty - mhh); ctx.lineTo(px + mw / 2 - 5, ty - mhh); ctx.lineTo(px + mw / 2, ty - 1); ctx.lineTo(px - mw / 2, ty - 1); ctx.closePath(); ctx.fill(); ctx.strokeStyle = dk ? "rgba(0,0,0,.4)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); });
        D.T(ctx, val, px, ty - mhh / 2 - 0.5, {s:17, w:800, c:col});
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, ty, 0, ty + 7, dk ? [[0, "#5d6b80"], [1, "#2c3849"]] : [[0, "#e9edf2"], [1, "#9aa3ae"]]); ctx.beginPath(); ctx.moveTo(px - pw / 2, ty); ctx.lineTo(px + pw / 2, ty); ctx.quadraticCurveTo(px + pw / 2 - 6, ty + 8, px + pw / 2 - 14, ty + 8); ctx.lineTo(px - pw / 2 + 14, ty + 8); ctx.quadraticCurveTo(px - pw / 2 + 6, ty + 8, px - pw / 2, ty); ctx.fill(); });
        D.T(ctx, lab, px, ty + 21, {s:mob ? 12 : 13, w:800, c:D.MUT}); }
      pan(Lx, Ly, "somme des n.o.", sg(tot), ok ? D.GREEN : D.ORANGE);
      pan(Rx, Ry, "charge de l'espèce", sg(e.q), D.INK);
      /* ---- lectures ---- */
      ro.set(0, S.fmt(tot, 1)); ro.set(1, S.fmt(e.q, 0)); ro.set(2, ok ? "oui : Σ = charge" : tot < e.q ? "non : Σ trop basse, augmente le n.o." : "non : Σ trop haute, diminue le n.o.");
      nt.set(ok ? "Σ des n.o. = charge (" + sg(e.q) + ") : le n.o. de " + unk[0] + " dans " + nm + " vaut " + sg(e.rep) + (e.moy ? " (n.o. moyen sur les " + unk[1] + " atomes)." : ".") : "Équation : " + eq + ". Il faut " + (unk[1] > 1 ? unk[1] + " x" : "x") + " = " + sg(e.q) + " − " + par(known) + ".", ok ? "ok" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; st.idle += dt;
      if (!st.drag && st.idle > 2.5){ var v0 = st.v0 || {a:-0.5, b:0.35, amp:0.45}; st.ph += dt * 0.4; st.v.a += (v0.a + v0.amp * Math.sin(st.ph) - st.v.a) * Math.min(1, dt * 1.5); st.v.b += (v0.b - st.v.b) * Math.min(1, dt); }
      var e = ESP[+es.value], tot = 0; e.at.forEach(function(a){ tot += a[1] * (a[2] === null ? g.value : a[2]); });
      var ok = Math.abs(tot - e.q) < 1e-9;
      if (demo.on){
        if (ok){ st.hold += dt; if (st.hold > 5.2){ st.hold = 0; st.di = (st.di + 1) % NDEMO.length; es.set(NDEMO[st.di]); g.set(0); } }
        else { st.step += dt; if (st.step > 0.5){ st.step = 0; var d = e.rep - g.value; g.set(g.value + (Math.abs(d) >= 1 ? Math.sign(d) : d)); } }
      }
      var tg = D.clamp((tot - e.q) * 0.035, -0.2, 0.2);
      st.th += (tg - st.th) * Math.min(1, dt * 4);
      render();
    });
    lp.play();
  }
});

/* ---------- rouille ---------- */
/* refonte 21/11/2026 : vrai clou couché dans un bécher, taches de rouille qui apparaissent, zoom 3D sur le réseau du fer */
function shadeF(hex,f){ var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex); if(!m) return hex; var v=[1,2,3].map(function(i){ var x=parseInt(m[i],16); x=f<0?x*(1+f):x+(255-x)*f; return Math.max(0,Math.min(255,Math.round(x))); }); return "rgb("+v.join(",")+")"; }
function ballF(g,x,y,r,hex,al){ if(!(r>0)||!isFinite(x)||!isFinite(y)) return; g.save(); if(al!=null) g.globalAlpha=al; var gr=g.createRadialGradient(x-r*.38,y-r*.42,r*.05,x,y,r*1.05); gr.addColorStop(0,shadeF(hex,.75)); gr.addColorStop(.45,hex); gr.addColorStop(1,shadeF(hex,-.45)); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,6.2832); g.fill(); g.restore(); }
function rot3F(p,a,b){ var x=p[0]*Math.cos(a)+p[2]*Math.sin(a), z=-p[0]*Math.sin(a)+p[2]*Math.cos(a), y=p[1]; return [x,y*Math.cos(b)-z*Math.sin(b),y*Math.sin(b)+z*Math.cos(b)]; }
function proj3F(p,st,sc,cx,cy){ var r=rot3F(p,st.a,st.b), s=1/(1-r[2]*0.1); return {x:cx+r[0]*sc*s, y:cy-r[1]*sc*s, z:r[2], s:s}; }
/* réseau cubique centré du fer (3 × 3 × 2 mailles) ; surf = atome de la face du dessus, au contact de l'eau */
var FE3 = (function(){ var A = [], i, j, k2;
  for (i = 0; i <= 3; i++) for (j = 0; j <= 2; j++) for (k2 = 0; k2 <= 3; k2++) A.push([i-1.5, j-1, k2-1.5]);
  for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) for (k2 = 0; k2 < 3; k2++) A.push([i-1, j-0.5, k2-1]);
  return A.map(function(p, n){ return {p:p, surf:p[1] >= 0.99, th:((n*0.618)%1)*0.8+0.05}; }); })();
SFA.sim({
  id: "c6-c07-rouille", ch: "c07", tag: "Original",
  titre: "La rouille d'un clou : eau, air, sel, contact",
  resume: "Quelles conditions font rouiller le fer ? Un vrai clou dans un bécher : seul, dans l'eau salée, au contact du cuivre, du zinc ou du magnésium. La rouille apparaît au fil des jours.",
  but: "Active ou non l'eau, l'oxygène, le sel, puis choisis un métal au contact. Fais passer les jours : les taches de rouille apparaissent et la rouille se dépose au fond (indice qualitatif). En bleu, le fer s'oxyde (indicateur ferroxyle) ; en rose, les ions OH⁻ se forment. En haut à droite, glisse pour faire tourner le réseau d'atomes de fer.",
  aRetenir: "Il faut du fer, de l'eau et du dioxygène : à l'anode, Fe → Fe²⁺ + 2 e⁻ ; à la cathode, O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻. Le sel rend la solution plus conductrice et accélère la corrosion. Au contact d'un métal moins noble (zinc), c'est ce métal qui s'oxyde à la place du fer, qui est protégé ; au contact d'un métal plus noble (cuivre), le fer est sacrifié et rouille plus vite.",
  piege: "Modèle qualitatif : l'indice de corrosion n'est pas une mesure, seulement un classement relatif (0 à 10). L'eau seule sans dioxygène (eau bouillie sous huile) ne fait pas rouiller le fer, et l'air sec non plus.",
  build: function(k, S){
    var c = k.canvas(0, {ratio:0.95}), P = S.draw.palette, H = window.C6, tt = 0, go = false, view = {a:0.6, b:0.45, drag:false}, box3 = null;
    Object.defineProperty(c, "ratio", {get:function(){ var w = c.cv.parentNode ? c.cv.parentNode.clientWidth : 600; return w < 460 ? 1.3 : 0.95; }, configurable:true}); c.resize();
    var tw = k.toggle("Eau liquide", true), to = k.toggle("Dioxygène (air dissous)", true), ts = k.toggle("Sel (NaCl)", false);
    var ct = k.seg("Métal au contact du clou", [["0", "Aucun"], ["cu", "Cuivre"], ["zn", "Zinc"], ["mg", "Magnésium"]], "0");
    var jr = k.slider("Durée", 0, 60, 1, 20, "jours");
    var lp = k.loop(function(dt, t){ tt = t; if (go){ var v = jr.value+dt*9; if (v >= 60){ v = 60; go = false; } jr.set(v); } if (!view.drag) view.a += dt*0.35; k.redraw(); }); lp.play();
    k.button("▶ Faire passer les jours", function(){ jr.set(0); go = true; }, true);
    var ro = k.readouts(["Indice de corrosion (0–10)", "Quantité de rouille", "Qui s'oxyde ?"]);
    var nt = k.note("", "ok");
    c.pointer(function(type, p){
      if (type === "down" && box3 && p.x > box3.x && p.x < box3.x+box3.w && p.y > box3.y && p.y < box3.y+box3.h){ view.drag = true; view.lx = p.x; view.ly = p.y; }
      else if (type === "drag" && view.drag){ view.a += (p.x-view.lx)*0.012; view.b = Math.max(-1.2, Math.min(1.3, view.b+(p.y-view.ly)*0.012)); view.lx = p.x; view.ly = p.y; }
      else if (type === "up") view.drag = false;
    });
    /* taches de rouille : position le long du clou (u), côté (v), seuil d'apparition ; plus nombreuses près de la tête et de la pointe */
    var SP = []; (function(){ for (var i = 0; i < 46; i++){ var r1 = H.rnd(i, 7), u = i%3 === 0 ? r1*0.18 : i%3 === 1 ? 0.82+r1*0.18 : r1; SP.push({u:u, v:H.rnd(i, 8)*2-1, th:H.rnd(i, 9)*0.75, s:0.6+H.rnd(i, 10)*0.9, k:i}); } })();
    function blob(ctx, x, y, r, seed){ ctx.beginPath(); for (var j = 0; j <= 8; j++){ var a = j/8*6.2832, rr = r*(0.7+0.45*H.rnd(seed, j)); j ? ctx.lineTo(x+Math.cos(a)*rr, y+Math.sin(a)*rr*0.8) : ctx.moveTo(x+Math.cos(a)*rr, y+Math.sin(a)*rr*0.8); } ctx.closePath(); }
    k.draw(function(){
      var W = c.W, Hc = c.H, ctx = c.ctx, ph1 = W < 460, i;
      c.clear();
      /* modèle (inchangé) */
      var idx = 0, ox = "le fer (Fe → Fe²⁺)", wet = tw.value, air = to.value;
      if (wet && air){
        idx = 2+(ts.value ? 4 : 0);
        if (ct.value === "cu") idx = Math.min(10, idx*1.6);
        if (ct.value === "zn" || ct.value === "mg"){ idx = 0.1; ox = ct.value === "zn" ? "le zinc (Zn → Zn²⁺) : le fer est protégé" : "le magnésium (Mg → Mg²⁺) : le fer est protégé"; }
      } else ox = "rien : il manque eau ou dioxygène";
      var rust = (wet && air) ? 1-Math.exp(-idx*jr.value/30) : 0, prot = ct.value === "zn" || ct.value === "mg", corr = wet && air && !prot;
      /* décor : mur carrelé + paillasse */
      var benchY = Hc*0.9, gw = ctx.createLinearGradient(0, 0, 0, benchY); gw.addColorStop(0, "#f1f4f8"); gw.addColorStop(1, "#dfe6ee"); ctx.fillStyle = gw; ctx.fillRect(0, 0, W, benchY);
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 1; for (var yy = 20; yy < benchY; yy += 28){ ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); } for (var xx = 14; xx < W; xx += 36){ ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx, benchY); ctx.stroke(); } ctx.restore();
      var gbn = ctx.createLinearGradient(0, benchY, 0, Hc); gbn.addColorStop(0, "#4a5566"); gbn.addColorStop(1, "#2b323d"); ctx.fillStyle = gbn; ctx.fillRect(0, benchY, W, Hc-benchY);
      /* bécher */
      var bx = W*0.06, bw = W*0.88, by = Hc*(ph1 ? 0.44 : 0.42), bh = benchY-by-2, lvl = 0.8, top = by+bh-(bh-6)*lvl;
      var wcol = rust > 0.05 && corr ? [Math.round(214-15*rust), Math.round(230-30*rust), Math.round(244-60*rust)] : ts.value ? [200, 225, 240] : [214, 232, 246];
      ctx.save(); ctx.fillStyle = "rgba(15,27,45,.25)"; ctx.beginPath(); ctx.ellipse(bx+bw/2, benchY, bw*0.52, 5, 0, 0, 6.2832); ctx.fill(); ctx.restore();
      if (wet) H.glass(c, "beaker", bx, by, bw, bh, {level:lvl, color:wcol, alpha:0.55, shine:true});
      else H.glass(c, "beaker", bx, by, bw, bh, {level:0, shine:true});
      /* couche d'huile quand il n'y a pas de dioxygène (eau bouillie sous huile) */
      if (wet && !air){ ctx.save(); var go2 = ctx.createLinearGradient(0, top-10, 0, top+4); go2.addColorStop(0, "rgba(232,190,60,.75)"); go2.addColorStop(1, "rgba(214,160,30,.85)"); ctx.fillStyle = go2; ctx.fillRect(bx+1, top-10, bw-2, 12); ctx.restore(); S.draw.label(c, "eau bouillie + huile (pas d'O₂)", bx+bw/2, top-22, {color:"#8a5a00", size:11}); }
      /* clou couché au fond */
      var nl = bw*0.72, nx0 = bx+bw*0.12, ny = by+bh-30, nr = Math.max(9, Math.min(15, bw*0.03)), hx = nx0, tipx = nx0+nl;
      /* dépôt de rouille au fond */
      if (corr && rust > 0.08){ ctx.save(); ctx.fillStyle = "rgba(150,64,18,"+Math.min(0.85, rust).toFixed(2)+")"; for (i = 0; i < 24; i++){ var sx0 = bx+12+H.rnd(i, 21)*(bw-24); if (H.rnd(i, 22) > rust+0.15) continue; blob(ctx, sx0, by+bh-4, 3+H.rnd(i, 23)*6*rust, i+90); ctx.fill(); } ctx.restore(); }
      /* halos de l'indicateur ferroxyle */
      if (corr){ var ia = Math.min(1, idx/8)*Math.min(1, 0.25+jr.value/25);
        S.draw.glow(c, hx+6, ny, 50, "#2f5fd0", 0.5*ia); S.draw.glow(c, tipx, ny, 50, "#2f5fd0", 0.55*ia);
        for (i = 1; i <= 3; i++) S.draw.glow(c, nx0+nl*i/4, ny-6, 46, "#e0509c", 0.3*ia);
        if (ia > 0.1){ S.draw.label(c, "Fe²⁺ (bleu)", tipx-8, ny-62, {color:"#2f5fd0", size:11, align:"right"}); S.draw.label(c, "OH⁻ (rose)", nx0+nl*0.76, ny-38, {color:"#c43a7a", size:11}); } }
      if (prot && wet && air){ for (i = 1; i <= 3; i++) S.draw.glow(c, nx0+nl*i/4, ny-4, 46, "#e0509c", 0.32); }
      ctx.save();
      /* tige (dégradé cylindrique), stries sous la tête, pointe, tête */
      var gn = ctx.createLinearGradient(0, ny-nr, 0, ny+nr); gn.addColorStop(0, "#8d97a3"); gn.addColorStop(0.35, "#eef1f4"); gn.addColorStop(0.6, "#aab3bd"); gn.addColorStop(1, "#5d6772");
      function shank(){ ctx.beginPath(); ctx.moveTo(hx+4, ny-nr*0.62); ctx.lineTo(tipx-nr*2.4, ny-nr*0.62); ctx.lineTo(tipx, ny+nr*0.05); ctx.lineTo(tipx-nr*2.4, ny+nr*0.62); ctx.lineTo(hx+4, ny+nr*0.62); ctx.closePath(); }
      shank(); ctx.fillStyle = gn; ctx.fill();
      ctx.save(); shank(); ctx.clip();
      ctx.strokeStyle = "rgba(60,68,80,.45)"; ctx.lineWidth = 1; for (i = 0; i < 7; i++){ ctx.beginPath(); ctx.moveTo(hx+10+i*4, ny-nr*0.62); ctx.lineTo(hx+6+i*4, ny+nr*0.62); ctx.stroke(); }
      if (rust > 0){ ctx.fillStyle = "rgba(140,60,20,"+(0.55*rust).toFixed(2)+")"; ctx.fillRect(hx, ny-nr, nl, nr*2); }
      SP.forEach(function(sp){ var a = Math.max(0, Math.min(1, (rust-sp.th)/0.2)); if (a <= 0) return; var x = hx+8+sp.u*(nl-14), y = ny+sp.v*nr*0.45, r = nr*sp.s*(0.35+0.65*a); ctx.fillStyle = "rgba("+(150+H.rnd(sp.k, 3)*40|0)+","+(62+H.rnd(sp.k, 4)*30|0)+",18,"+(0.85*a).toFixed(2)+")"; blob(ctx, x, y, r, sp.k); ctx.fill(); if (a > 0.6){ ctx.fillStyle = "rgba(95,38,10,.45)"; blob(ctx, x+r*0.15, y+r*0.1, r*0.45, sp.k+50); ctx.fill(); } });
      ctx.restore();
      shank(); ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.lineWidth = 1.2; ctx.stroke();
      var gh = ctx.createLinearGradient(hx-4, 0, hx+5, 0); gh.addColorStop(0, "#7b8592"); gh.addColorStop(0.5, "#e6eaee"); gh.addColorStop(1, "#8d97a3");
      ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(hx, ny, 5, nr*1.7, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      if (rust > 0.2){ ctx.fillStyle = "rgba(140,60,20,"+(0.7*rust).toFixed(2)+")"; ctx.beginPath(); ctx.ellipse(hx, ny, 5, nr*1.7, 0, 0, 6.2832); ctx.fill(); }
      ctx.restore();
      S.draw.label(c, "clou en fer", hx-4, ny-nr*1.7-30, {size:11, color:"#4b586a", align:"left"});
      /* métal au contact : fil de cuivre enroulé ou ruban de zinc / magnésium */
      if (ct.value !== "0"){
        var mx = nx0+nl*0.42, cw = nl*0.16;
        if (ct.value === "cu"){ ctx.save(); ctx.lineWidth = 2.6; ctx.lineCap = "round"; for (i = 0; i < 9; i++){ var x1 = mx+i*cw/9; ctx.strokeStyle = "#8a4a22"; ctx.beginPath(); ctx.moveTo(x1+cw/18, ny-nr*0.72); ctx.lineTo(x1, ny+nr*0.72); ctx.stroke(); ctx.strokeStyle = "#e09060"; ctx.beginPath(); ctx.moveTo(x1, ny+nr*0.72); ctx.lineTo(x1+cw/9, ny-nr*0.72); ctx.stroke(); } ctx.restore(); }
        else {
          var dep = 1-Math.exp(-jr.value/40), base = ct.value === "zn" ? "#9aa5b1" : "#c7ccd2", gz = ctx.createLinearGradient(0, ny-nr, 0, ny+nr); gz.addColorStop(0, shadeF(base, -0.2)); gz.addColorStop(0.4, shadeF(base, 0.5)); gz.addColorStop(1, shadeF(base, -0.35));
          var th2 = nr*(1.05-0.25*(wet && air ? dep : 0)); ctx.save(); ctx.fillStyle = gz; S.draw.rrect(c, mx, ny-th2, cw, th2*2, 3); ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.45)"; ctx.lineWidth = 1; ctx.stroke();
          if (wet && air){ ctx.fillStyle = "rgba(255,255,255,"+(0.75*dep).toFixed(2)+")"; for (i = 0; i < 12; i++){ blob(ctx, mx+3+H.rnd(i, 31)*(cw-6), ny+(H.rnd(i, 32)-0.5)*th2*1.6, 2+H.rnd(i, 33)*3*dep, i+200); ctx.fill(); } }
          ctx.restore();
          if (wet && air && ct.value === "mg") for (i = 0; i < 6; i++){ var v2 = (tt*0.45+i/6)%1; ctx.strokeStyle = "rgba(255,255,255,"+(0.9*(1-v2)).toFixed(2)+")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(mx+cw*(0.2+0.12*i), ny-th2-v2*(ny-th2-top-6), 2.2, 0, 6.2832); ctx.stroke(); }
          if (wet && air){ for (i = 0; i < 5; i++){ var w2 = (tt*0.6+i/5)%1, ex = mx-w2*(mx-hx-20); S.draw.dot(c, ex, ny+nr*0.1, 2.6, "#f4c542"); } S.draw.label(c, "e⁻ → fer", (hx+mx)/2+12, ny-nr-16, {color:P.amber, size:10.5}); }
        }
        S.draw.label(c, {cu:"fil de Cu", zn:"ruban de Zn", mg:"ruban de Mg"}[ct.value], mx+cw/2, ny-nr-16, {color:P.ink, size:10.5});
      }
      /* particules dans l'eau : O₂ dissous, ions du sel, flocons de rouille qui tombent */
      if (wet){
        if (air) for (i = 0; i < 14; i++){ var p = H.wander(i, tt, 0.6), ox2 = bx+14+p[0]*(bw-28), oy = top+12+p[1]*(ny-nr*2-top-24); ballF(ctx, ox2-4, oy, 4.2, "#d9382b"); ballF(ctx, ox2+4, oy, 4.2, "#d9382b"); }
        if (ts.value) for (i = 0; i < 14; i++){ var q = H.wander(50+i, tt, 0.5), sx = bx+14+q[0]*(bw-28), sy = top+12+q[1]*(by+bh-top-24); ballF(ctx, sx, sy, i%2 ? 3.6 : 4.4, i%2 ? "#8a5cd6" : "#3aa860"); }
        if (corr && rust > 0.1) for (i = 0; i < Math.round(10*rust); i++){ var u2 = (tt*0.18+H.rnd(i, 41))%1; blob(ctx, nx0+H.rnd(i, 42)*nl, ny+nr+u2*(by+bh-ny-nr-6), 2.2, i+300); ctx.fillStyle = "rgba(150,64,18,"+(0.8*(1-u2*0.5)).toFixed(2)+")"; ctx.fill(); }
      }
      S.draw.label(c, wet ? (air ? "eau aérée" : "eau sans O₂") + (ts.value ? " + sel" : "") : "air sec, sans eau", bx+12, by+14, {color:P.acc, align:"left", size:11});
      /* calendrier (jours) + légende */
      S.draw.display(c, "J "+Math.round(jr.value), 16+(ph1 ? 38 : 48), 30, {w:ph1 ? 76 : 96, h:ph1 ? 36 : 42, caption:"JOURS ÉCOULÉS", size:ph1 ? 15 : 18});
      S.draw.legend(c, [["#d9382b", "O₂ dissous"]].concat(ts.value ? [["#8a5cd6", "Na⁺ / Cl⁻"]] : []).concat(corr && rust > 0.05 ? [["#96401a", "rouille Fe₂O₃·nH₂O"]] : []), 12, ph1 ? 58 : 62, {});
      /* zoom 3D : réseau cubique centré du fer, la surface s'oxyde */
      var iw = Math.min(ph1 ? 170 : 210, W*0.46), ih = Math.min(by-16, iw*0.92), ix = W-iw-10, iy = 8; box3 = {x:ix, y:iy, w:iw, h:ih};
      S.draw.panel(c, ix, iy, iw, ih, {title:"À l'échelle des atomes", fill:"rgba(20,28,40,.94)", stroke:"#2c3a4e", titleColor:"#c9d3df"});
      var sc3 = Math.min(iw, ih)*0.14, cx3 = ix+iw/2, cy3 = iy+ih*0.58, items = [];
      FE3.forEach(function(a2){ var pp = proj3F(a2.p, view, sc3, cx3, cy3), gone = corr && a2.surf && rust > a2.th; items.push({x:pp.x, y:pp.y, z:pp.z, r:sc3*0.27*pp.s, col:gone ? "#b5531c" : "#9aa3ad", al:gone ? 0.9 : 1});
        if (gone && a2.th < rust-0.05){ var ph3 = (tt*0.35+a2.th*3)%1, up = proj3F([a2.p[0], a2.p[1]+0.4+ph3*1.4, a2.p[2]], view, sc3, cx3, cy3); items.push({x:up.x, y:up.y, z:up.z, r:sc3*0.2*up.s, col:"#3f7fe0", al:1-ph3, ion:true}); } });
      if (wet && air) for (i = 0; i < 4; i++){ var w3 = H.wander(70+i, tt, 0.5), cp = [(w3[0]-0.5)*3, 1.6+w3[1]*0.8, (H.rnd(i, 5)-0.5)*3], ax3 = [Math.cos(tt+i)*0.2, 0, Math.sin(tt+i)*0.2], q1 = proj3F([cp[0]+ax3[0], cp[1], cp[2]+ax3[2]], view, sc3, cx3, cy3), q2 = proj3F([cp[0]-ax3[0], cp[1], cp[2]-ax3[2]], view, sc3, cx3, cy3); items.push({x:q1.x, y:q1.y, z:q1.z, r:sc3*0.17*q1.s, col:"#e0453a", al:1}); items.push({x:q2.x, y:q2.y, z:q2.z, r:sc3*0.17*q2.s, col:"#e0453a", al:1}); }
      ctx.save(); ctx.beginPath(); ctx.rect(ix+2, iy+22, iw-4, ih-24); ctx.clip();
      items.sort(function(a, b){ return a.z-b.z; }).forEach(function(it){ ballF(ctx, it.x, it.y, it.r, it.col, it.al); });
      ctx.restore();
      S.draw.text(c, prot && wet && air ? "fer protégé : "+(ct.value === "zn" ? "Zn" : "Mg")+" s'oxyde à sa place" : corr ? "surface : Fe → Fe²⁺ (bleu) + 2 e⁻" : "pas de réaction", cx3, iy+ih-11, {size:ph1 ? 9.5 : 10.5, color:"#dfe7f2", weight:700});
      S.draw.text(c, "↻", ix+iw-12, iy+12, {size:12, color:"#c9d3df"});
      ro.set(0, S.fmt(idx, 1)); ro.set(1, S.fmt(rust*100, 0)+" %"); ro.set(2, ox);
      nt.set((idx === 0 && !(wet && air) ? "Sans eau liquide ou sans dioxygène : pas de corrosion." : prot ? "Protection cathodique : le métal moins noble est consommé, le clou reste intact." : ct.value === "cu" ? "Le fer est moins noble que le cuivre : il s'oxyde plus vite au contact du cuivre." : ts.value ? "L'eau salée conduit mieux : la corrosion est nettement plus rapide." : "Eau aérée : corrosion lente.")+"<br>Anode : Fe → Fe²⁺ + 2 e⁻ · cathode : O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻ · bilan : 2 Fe + O₂ + 2 H₂O → 2 Fe(OH)₂, puis oxydation en rouille (Fe₂O₃·nH₂O).", "ok");
    });
  }
});
})();
