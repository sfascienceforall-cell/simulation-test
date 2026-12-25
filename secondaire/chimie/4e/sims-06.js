/* Chimie 4e · chapitre 6 · Calculs stœchiométriques */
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
/* C4V : palette des éléments et entités dessinées (lot I, vague 6, 25/12/2026) ; même bloc dans sims-02, 03, 05 et 06, le premier chargé sert */
window.C4V = window.C4V || (function(){
  var X = {};
  /* une seule palette pour tout le lot : C anthracite, H gris clair, O rouge, N bleu, S ocre, Cu cuivre, métaux gris-bleu */
  X.COL = {H:"#d5dbe3", C:"#3b4656", N:"#2f56b3", O:"#d6392f", S:"#c9a227", Cu:"#c8743a", Ca:"#7f8fa6", Fe:"#7f8fa6", Al:"#7f8fa6", Mg:"#7f8fa6", Zn:"#7f8fa6", Pb:"#7f8fa6", Ba:"#7f8fa6", Na:"#8e5bd0", K:"#8e5bd0", Li:"#8e5bd0", Cl:"#3aa36b", F:"#3aa36b", Br:"#a0522d", I:"#6a3d9a", P:"#e08a1e", Au:"#d4a62a", Ag:"#b8c2cc", Mn:"#7f8fa6", Cr:"#7f8fa6"};
  /* réactif limitant : ambre foncé (le rouge reste à l'oxygène) */
  X.LIM = "#b45309";
  /* mode studio (fond nuit) : couleurs dessinées telles quelles, l'hydrogène reste clair et le carbone gris */
  X.NCOL = {H:"#dfe6ef", C:"#8a97aa", N:"#6f95e8", O:"#ff6b5e", Cl:"#5fd39a", S:"#f0cf55", Na:"#b48cf0", Ca:"#a9b8cc", Fe:"#a9b8cc", Al:"#a9b8cc", Mg:"#a9b8cc", Zn:"#a9b8cc", Cu:"#e59a62"};
  X.RAD = {H:0.62, C:0.9, N:0.9, O:0.9, Cl:1.08, S:1.05, Na:1.15, Mg:1.1, Ca:1.15, Fe:1.08, Al:1.05, Zn:1.05, Cu:1.05};
  var HEX = (function(){ var p = [], a = 1.75, i, j; for (i = -5; i <= 5; i++) for (j = -5; j <= 5; j++){ var x = a * (i + j / 2), y = a * j * Math.sqrt(3) / 2; p.push([x, y, Math.hypot(x, y), Math.atan2(y, x)]); } p.sort(function(u, v){ return u[2] - v[2] || u[3] - v[3]; }); return p; })();
  var HAND = {
    H2:[[-0.5, 0, "H"], [0.5, 0, "H"]], O2:[[-0.75, 0, "O"], [0.75, 0, "O"]], N2:[[-0.75, 0, "N"], [0.75, 0, "N"]], Cl2:[[-0.9, 0, "Cl"], [0.9, 0, "Cl"]],
    H2O:[[0, -0.15, "O"], [-0.8, 0.5, "H"], [0.8, 0.5, "H"]], CO2:[[-1.45, 0, "O"], [0, 0, "C"], [1.45, 0, "O"]], HCl:[[-0.45, 0, "Cl"], [0.85, 0, "H"]],
    NH3:[[0, -0.1, "N"], [-0.9, 0.55, "H"], [0.9, 0.55, "H"], [0, -1.05, "H"]], CH4:[[0, 0, "C"], [-0.95, -0.6, "H"], [0.95, -0.6, "H"], [-0.95, 0.6, "H"], [0.95, 0.6, "H"]],
    MgO:[[-0.8, 0, "Mg"], [0.95, 0, "O"]], CaO:[[-0.8, 0, "Ca"], [1, 0, "O"]], FeS:[[-0.85, 0, "Fe"], [1, 0, "S"]],
    C3H8:[[-1.55, 0.25, "C"], [0, -0.25, "C"], [1.55, 0.25, "C"], [-2.5, -0.35, "H"], [-1.9, 1.2, "H"], [-1.2, -0.7, "H"], [0, -1.3, "H"], [0.45, 0.65, "H"], [1.9, 1.2, "H"], [2.5, -0.35, "H"], [1.2, -0.7, "H"]]
  };
  /* liste d'atomes [dx, dy, élément] en unités du rayon de base */
  X.glyph = function(f){
    if (HAND[f]) return HAND[f];
    var c = C4.parse(f); if (!c) return [[0, 0, "C"]];
    var heavy = [], hs = [];
    Object.keys(c).forEach(function(e){ for (var i = 0; i < c[e]; i++) (e === "H" ? hs : heavy).push(e); });
    heavy.sort(function(a, b){ return (c[a] - c[b]) || (a < b ? -1 : 1); });
    return heavy.concat(hs).map(function(e, i){ var p = HEX[i]; return [p[0], p[1], e]; });
  };
  X.size = function(f){ var g = X.glyph(f), m = 0; g.forEach(function(a){ m = Math.max(m, Math.abs(a[0]) + (X.RAD[a[2]] || 1), Math.abs(a[1]) + (X.RAD[a[2]] || 1)); }); return m; };
  X.col = function(D, ctx, el){ var col = X.COL[el] || "#8a95a3"; return D.dk(ctx) ? X.NCOL[el] || col : col; };
  function balls(ctx, D, pts, r){
    var dk = D.dk(ctx);
    function one(p){ var rr = r * (X.RAD[p[2]] || 1) * (p[3] || 1); D.ball(ctx, p[0], p[1], rr, X.col(D, ctx, p[2])); if (p[2] === "H" && !dk){ ctx.strokeStyle = "rgba(19,35,58,.30)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(p[0], p[1], rr, 0, 6.2832); ctx.stroke(); } }
    if (dk) D.raw(ctx, function(){ pts.forEach(one); }); else pts.forEach(one);
  }
  X.draw = function(ctx, D, f, x, y, r, rot){
    var g = X.glyph(f), cs = Math.cos(rot || 0), sn = Math.sin(rot || 0);
    var pts = g.map(function(a){ return [x + (a[0] * cs - a[1] * sn) * r, y + (a[0] * sn + a[1] * cs) * r, a[2]]; });
    pts.sort(function(a, b){ return (a[2] === "H") - (b[2] === "H"); });
    balls(ctx, D, pts, r);
  };
  /* la même entité qui tourne en 3D autour d'un axe vertical (projection, profondeur) */
  X.draw3d = function(ctx, D, f, x, y, r, ang, tilt){
    var g = f === "NaCl" ? [[-0.95, 0, "Na", 0.62], [0.9, 0, "Cl", 1.18]] : X.glyph(f), ca = Math.cos(ang), sa = Math.sin(ang), ct = Math.cos(tilt || 0.35), st = Math.sin(tilt || 0.35), sz = X.size(f);
    var pts = g.map(function(a){ var px = a[0] * ca, pz = a[0] * sa, py = a[1]; var y2 = py * ct - pz * st, z2 = py * st + pz * ct; var k = (1 + 0.18 * z2 / sz) * (a[3] || 1); return [x + px * r * k / (a[3] || 1), y + y2 * r * k / (a[3] || 1), a[2], k, z2]; });
    pts.sort(function(a, b){ return a[4] - b[4]; });
    balls(ctx, D, pts, r);
  };
  /* formule pour LABC.T : indices en « _{n} » */
  X.f = function(t){ return String(t).replace(/[.•∙]/g, "·").replace(/([A-Za-z)])(\d+)/g, "$1_{$2}"); };
  X.term = function(co, f){ return (co > 1 ? co + " " : "") + X.f(f); };
  /* arrondi à n chiffres significatifs (pour calculer l'affichage à partir des valeurs affichées) */
  X.r3 = function(x, n){ return x === 0 ? 0 : Number(x.toPrecision(n || 3)); };
  X.rd = function(x, d){ var p = Math.pow(10, d); return Math.round(x * p + (x >= 0 ? 1e-9 : -1e-9)) / p; };
  X.fx = function(x, d){ return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", ","); };
  X.grp = function(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); };
  return X;
})();
SFA.sim({
  id:"c4-c06-guide", ch:"c06", tag:"Classique",
  titre:"Le calculateur guidé en 4 étapes",
  resume:"Choisis une réaction, une espèce connue et une espèce cherchée : les 4 étapes du calcul s'allument une à une, ou devine-les toi-même.",
  but:"Règle la masse de départ, puis clique sur « Étape suivante ». Active « Je devine d'abord » : tu dois taper le résultat de chaque étape avant qu'il s'affiche.",
  aRetenir:"Méthode : 1) masse → moles (n = m / M) ; 2) rapport des coefficients ; 3) moles de l'espèce cherchée ; 4) moles → masse (m = n · M), ou → volume de gaz (V = n · V_m).",
  piege:"On ne divise jamais directement les masses par les coefficients : il faut toujours passer par les moles.",
  build:function(k, S){
    var c = k.canvas(250), P = S.draw.palette;
    var keys = Object.keys(C4.REAC), st = {step:0, ok:0};
    var rx = k.select("Réaction", keys.map(function(x){ return [x, C4.REAC[x].nom]; }), "ch4", function(){ refill(); st.step = 0; });
    var gv = k.select("Espèce connue", [["0","—"]], "0", function(){ st.step = 0; });
    var wn = k.select("Espèce cherchée", [["0","—"]], "0", function(){ st.step = 0; });
    var m = k.slider("Masse de l'espèce connue", 0.1, 100, 0.1, 16, "g", function(){ st.step = 0; });
    var gs = k.toggle("Je devine d'abord (tape ta valeur)", false, function(){ st.step = 0; fb.set("", ""); });
    var gi = k.input("Ma valeur pour l'étape suivante", "", function(){}, "text");
    var out = k.note("", "ok", "stage");
    var fb = k.note("", "");
    function species(){ var e = C4.REAC[rx.value]; return e.r.concat(e.p); }
    function refill(){
      var sp = species();
      [gv, wn].forEach(function(sel, j){
        sel.el.innerHTML = "";
        sp.forEach(function(t, i){ var o = document.createElement("option"); o.value = i; o.textContent = (i < C4.REAC[rx.value].r.length ? "réactif " : "produit ") + C4.uni(t[1]); sel.el.appendChild(o); });
        sel.el.value = j === 0 ? 0 : sp.length - 1;
      });
    }
    refill();
    function vals(){
      var sp = species(), g = sp[+gv.value], w = sp[+wn.value];
      if (gv.value === wn.value) return null;
      var Mg = C4.M(g[1]), Mw = C4.M(w[1]), n = m.value / Mg, ratio = w[0] / g[0], nw = n * ratio, mw = nw * Mw;
      return {g:g, w:w, Mg:Mg, Mw:Mw, n:n, ratio:ratio, nw:nw, mw:mw, gas:C4.GAS[w[1]]};
    }
    k.button("Étape suivante ▶", function(){
      var v = vals(); if (!v) return;
      if (gs.value && st.step < 4){
        var want = [v.n, v.ratio, v.nw, v.mw][st.step], got = parseFloat(String(gi.value).replace(",", "."));
        if (!isFinite(got)){ fb.set("Tape ta valeur (un nombre) avant de continuer.", "warn"); return; }
        if (Math.abs(got - want) <= 0.02 * Math.abs(want) + 1e-9){ st.ok++; fb.set("✅ Exact : " + S.fmt(want, 4) + ". Étape suivante.", "ok"); gi.set(""); }
        else { fb.set("Pas tout à fait (tu as " + S.fmt(got, 4) + "). Indice : " + ["n = m / M, avec M = " + S.fmt(v.Mg, 1) + " g/mol.", "coefficient cherché / coefficient connu = " + v.w[0] + " / " + v.g[0] + ".", "n(cherchée) = n(connue) × rapport.", "m = n × M, avec M = " + S.fmt(v.Mw, 1) + " g/mol."][st.step], "warn"); return; }
      } else if (!gs.value) fb.set("", "");
      st.step = Math.min(5, st.step + 1);
    }, true);
    k.button("↺ Recommencer", function(){ st.step = 0; fb.set("", ""); });
    k.draw(function(){
      var v = vals(), W = c.W, ctx = c.ctx, narrow = W < 500;
      c.clear(); C4.bg(c);
      S.draw.text(c, C4.eqU(rx.value), W / 2, 18, {size:narrow ? 13.5 : 16, color:P.ink, math:true});
      if (!v){ out.set("Choisis deux espèces différentes.", "warn"); C4.t(c, "Choisis deux espèces différentes", W / 2, 120, {color:P.red, size:14}); return; }
      var f = C4.sub, U = C4.uni, g = U(v.g[1]), w = U(v.w[1]);
      var cards = [["m(" + g + ")", S.fmt(m.value, 2) + " g", P.acc], ["n(" + g + ")", S.fmt(v.n, 4) + " mol", P.acc], ["n(" + w + ")", S.fmt(v.nw, 4) + " mol", P.green], ["m(" + w + ")", v.gas ? S.fmt(v.mw, 2) + " g" : S.fmt(v.mw, 2) + " g", P.green]];
      var ops = ["÷ M = " + S.fmt(v.Mg, 1), "× " + v.w[0] + "/" + v.g[0], "× M = " + S.fmt(v.Mw, 1)];
      var cw = narrow ? (W - 110) / 2 : (W - 40 - 3 * 44) / 4, ch = narrow ? 64 : 84, pos = [];
      if (narrow){ pos = [[14, 44], [W - 14 - cw, 44], [14, 150], [W - 14 - cw, 150]]; }
      else { for (var i = 0; i < 4; i++) pos.push([20 + i * (cw + 44), 70]); }
      for (i = 0; i < 4; i++){
        var shown = st.step > i, act = st.step === i, p = pos[i];
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.10)"; ctx.shadowBlur = act ? 14 : 6; S.draw.rrect(c, p[0], p[1], cw, ch, 12); ctx.fillStyle = shown ? S.draw.tint(cards[i][2], .12) : "#fff"; ctx.fill(); ctx.restore();
        ctx.lineWidth = act ? 3 : 1.6; ctx.strokeStyle = shown ? cards[i][2] : (act ? P.amber : "#cfd7e1"); S.draw.rrect(c, p[0], p[1], cw, ch, 12); ctx.stroke();
        S.draw.text(c, cards[i][0], p[0] + cw / 2, p[1] + 20, {size:12.5, color:P.grey, math:true});
        S.draw.text(c, shown ? cards[i][1] : "?", p[0] + cw / 2, p[1] + ch - 24, {size:shown ? (narrow ? 14.5 : 15.5) : 22, color:shown ? cards[i][2] : "#b8c0cc", mono:shown});
        S.draw.dot(c, p[0] + 12, p[1] + 12, 8, shown ? cards[i][2] : "#cfd7e1"); S.draw.text(c, i + 1, p[0] + 12, p[1] + 12.5, {size:10.5, color:"#fff"});
      }
      for (i = 0; i < 3; i++){
        var a = pos[i], b = pos[i + 1], on = st.step > i;
        if (!narrow || i !== 1){ var x1 = a[0] + cw + 4, x2 = b[0] - 4, y = a[1] + ch / 2; if (narrow && false) y = y; S.draw.arrow(c, x1, y, x2, y, on ? P.mat : "#b8c0cc", 2.4); C4.t(c, ops[i], (x1 + x2) / 2, y - 14, {size:narrow ? 11 : 12, color:on ? P.mat : P.grey, weight:700}); }
        else { var xa = a[0] + cw / 2, ya = a[1] + ch + 4, yb = b[1] - 4; S.draw.arrow(c, xa, ya, b[0] + cw / 2, yb, on ? P.mat : "#b8c0cc", 2.4); C4.t(c, ops[i], W / 2, (ya + yb) / 2, {size:12, color:on ? P.mat : P.grey, weight:700, bg:"#fff"}); }
      }
      if (v.gas && st.step >= 4) S.draw.label(c, "ou V = n · V_m = " + S.fmt(v.nw * 24, 2) + " L (20 °C, 1 atm)", W / 2, narrow ? 236 : 160, {color:P.teal, size:12.5});
      var h = "<b>Équation :</b> " + C4.eq(rx.value) + "<br>";
      if (st.step >= 1) h += "<b>1.</b> n(" + C4.sub(v.g[1]) + ") = m / M = " + S.fmt(m.value, 2) + " / " + S.fmt(v.Mg, 1) + " = <b>" + S.fmt(v.n, 4) + " mol</b><br>";
      if (st.step >= 2) h += "<b>2.</b> Rapport des coefficients : " + v.w[0] + " pour " + v.g[0] + " → n(" + C4.sub(v.w[1]) + ") / n(" + C4.sub(v.g[1]) + ") = " + v.w[0] + " / " + v.g[0] + " = " + S.fmt(v.ratio, 3) + "<br>";
      if (st.step >= 3) h += "<b>3.</b> n(" + C4.sub(v.w[1]) + ") = " + S.fmt(v.n, 4) + " × " + S.fmt(v.ratio, 3) + " = <b>" + S.fmt(v.nw, 4) + " mol</b><br>";
      if (st.step >= 4) h += "<b>4.</b> m(" + C4.sub(v.w[1]) + ") = n · M = " + S.fmt(v.nw, 4) + " × " + S.fmt(v.Mw, 1) + " = <b>" + S.fmt(v.mw, 2) + " g</b>" + (v.gas ? " ; ou V = n · V<sub>m</sub> = " + S.fmt(v.nw, 4) + " × 24 = <b>" + S.fmt(v.nw * 24, 2) + " L</b> (20 °C, 1 atm)" : "") + "<br>";
      if (st.step >= 5) h += "<b>Réponse :</b> " + S.fmt(m.value, 2) + " g de " + C4.sub(v.g[1]) + " donnent / nécessitent " + S.fmt(v.mw, 2) + " g de " + C4.sub(v.w[1]) + ".";
      if (st.step === 0) h += "<i>Clique sur « Étape suivante ».</i>";
      out.set(h, "ok");
    });
  }
});

SFA.sim({
  id:"c4-c06-methane", ch:"c06", tag:"Graphe",
  titre:"Combustion du méthane : proportionnalité",
  resume:"Allume le brûleur : le méthane brûle, le compteur tourne, et les masses d'O₂ consommé, de CO₂ et d'eau formés suivent trois droites. Réactifs et produits pèsent toujours autant.",
  but:"Choisis la masse de méthane à brûler (curseur ou point du graphe), puis allume le brûleur : la loupe montre la réaction molécule par molécule et les balances comparent réactifs et produits.",
  aRetenir:"CH₄ + 2 O₂ → CO₂ + 2 H₂O. En masse : 16 g de CH₄ réagissent avec 64 g de O₂ pour donner 44 g de CO₂ et 36 g d'eau. Toutes les masses sont proportionnelles à la masse de CH₄ : m(O₂) = 4 × m(CH₄) ; m(CO₂) = 2,75 × m(CH₄) ; m(H₂O) = 2,25 × m(CH₄). Et 16 + 64 = 44 + 36 : la masse se conserve (Lavoisier).",
  piege:"Les coefficients (1, 2, 1, 2) sont des rapports de moles, pas de masses : 1 g de CH₄ ne donne pas 1 g de CO₂. Et l'air ne contient que 21 % de dioxygène en volume : il faut environ 9,5 fois le volume de CH₄ en air.",
  build:function(k, S){
    var c = k.canvas(0, {ratio:.72}), g = k.canvas(200), P = S.draw.palette;
    var m = k.slider("Masse de CH₄ à brûler", 1, 200, 1, 16, "g", function(){ burn = null; });
    var ro = k.readouts(["n(CH₄)", "O₂ consommé", "Air nécessaire", "CO₂ formé", "H₂O formée"]);
    var nt = k.note("", "");
    var burn = null, tt = 0;
    var lp = k.loop(function(dt){ tt += dt; if (burn){ burn.p = Math.min(1, burn.p + dt / 3.2); } k.redraw(); });
    lp.play();
    k.button("Allumer le brûleur", function(){ burn = {p:0}; }, true);
    var gx = null;
    g.pointer(function(type, p){ if (!gx || (type !== "down" && type !== "drag")) return; m.set(Math.round(Math.max(1, Math.min(200, gx.ix(p.x))))); burn = null; k.redraw(); });
    function atom(ctx, x, y, r, col){ var gr = ctx.createRadialGradient(x - r * .35, y - r * .35, r * .1, x, y, r); gr.addColorStop(0, "rgba(255,255,255,.9)"); gr.addColorStop(.35, col); gr.addColorStop(1, col); ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }
    var CC = "#3b4656", OO = "#c23a2f", HH = "#e8ecf1";
    function mol(ctx, kind, x, y, s, a){
      ctx.save(); ctx.translate(x, y); ctx.rotate(a || 0);
      if (kind === "CH4"){ [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function(d){ atom(ctx, d[0] * s * .75, d[1] * s * .75, s * .5, HH); }); atom(ctx, 0, 0, s * .8, CC); }
      else if (kind === "O2"){ atom(ctx, -s * .5, 0, s * .7, OO); atom(ctx, s * .5, 0, s * .7, OO); }
      else if (kind === "CO2"){ atom(ctx, -s * 1.05, 0, s * .7, OO); atom(ctx, s * 1.05, 0, s * .7, OO); atom(ctx, 0, 0, s * .75, CC); }
      else { atom(ctx, -s * .6, s * .45, s * .45, HH); atom(ctx, s * .6, s * .45, s * .45, HH); atom(ctx, 0, 0, s * .72, OO); }
      ctx.restore();
    }
    k.draw(function(){
      var W = c.W, H = c.H, ctx = c.ctx, small = W < 420, x = m.value, f = burn ? burn.p : 0, xb = burn ? x * f : x, n = x / 16;
      C4.bg(c, H - 20);
      /* brûleur + casserole */
      var bx = small ? W * 0.26 : W * 0.2, by = H - 20, z = small ? 1 : 1.35;
      ctx.save(); ctx.translate(bx, by); ctx.scale(z, z); ctx.translate(-bx, -by);
      ctx.fillStyle = "#5f6b7a"; C4.rr(ctx, bx - 40, by - 22, 80, 22, 4); ctx.fill(); ctx.fillStyle = "#2c3a4e"; ctx.fillRect(bx - 22, by - 30, 44, 8);
      var on = burn && f < 1;
      if (on){ for (var j = -3; j <= 3; j++){ var fh = 18 + 6 * Math.sin(tt * 14 + j * 1.7), fx = bx + j * 6;
        var fg = ctx.createLinearGradient(0, by - 30 - fh, 0, by - 30); fg.addColorStop(0, "rgba(120,170,255,0)"); fg.addColorStop(0.6, "rgba(70,120,240,.75)"); fg.addColorStop(1, "rgba(40,80,220,.95)");
        ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(fx - 4, by - 30); ctx.quadraticCurveTo(fx, by - 30 - fh * 1.3, fx + 4, by - 30); ctx.fill(); } }
      ctx.fillStyle = "#8a95a3"; ctx.fillRect(bx - 50, by - 62, 100, 6); ctx.fillStyle = P5cGrad(ctx, by - 110, by - 62); C4.rr(ctx, bx - 44, by - 112, 88, 52, 6); ctx.fill();
      if (on) for (j = 0; j < 4; j++){ var sy = by - 118 - ((tt * 30 + j * 14) % 50); ctx.strokeStyle = "rgba(160,170,185," + (0.5 - ((tt * 30 + j * 14) % 50) / 110).toFixed(2) + ")"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx - 20 + j * 13, sy); ctx.quadraticCurveTo(bx - 14 + j * 13, sy - 8, bx - 20 + j * 13, sy - 16); ctx.stroke(); }
      ctx.restore();
      /* compteur de méthane brûlé */
      S.draw.display(c, S.fmt(xb, 1) + " g", bx, small ? 24 : 28, {w:small ? 98 : 116, h:36, size:15, caption:"CH₄ BRÛLÉ"});
      /* loupe : la réaction molécule par molécule (cycle) */
      var lr = small ? 54 : 86, lx = small ? W - lr - 10 : W * 0.52, ly = lr + (small ? 10 : 18), cyc = (tt % 2.4) / 2.4, s = lr * 0.14;
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.fillStyle = on ? "#fff7e8" : "#f7f9fc"; ctx.fill(); ctx.clip();
      if (on){
        var a = C4.ph(cyc, 0, 0.35), b = C4.ph(cyc, 0.45, 0.8), fade = 1 - C4.ph(cyc, 0.85, 1);
        ctx.globalAlpha = 1 - b;
        mol(ctx, "CH4", C4.lerp(lx - lr * 0.7, lx - s * 1.5, a), ly, s, 0); mol(ctx, "O2", C4.lerp(lx + lr * 0.6, lx + s * 1.6, a), C4.lerp(ly - lr * 0.5, ly - s * 1.6, a), s, 0.5); mol(ctx, "O2", C4.lerp(lx + lr * 0.6, lx + s * 1.6, a), C4.lerp(ly + lr * 0.5, ly + s * 1.6, a), s, -0.5);
        ctx.globalAlpha = b * fade;
        mol(ctx, "CO2", lx, C4.lerp(ly, ly - lr * 0.45, b), s, 0); mol(ctx, "H2O", C4.lerp(lx, lx - lr * 0.5, b), C4.lerp(ly, ly + lr * 0.45, b), s, 0); mol(ctx, "H2O", C4.lerp(lx, lx + lr * 0.5, b), C4.lerp(ly, ly + lr * 0.45, b), s, 0);
        ctx.globalAlpha = 1;
      } else { mol(ctx, "CH4", lx - lr * 0.4, ly, s, 0); mol(ctx, "O2", lx + lr * 0.35, ly - lr * 0.35, s, 0.5); mol(ctx, "O2", lx + lr * 0.35, ly + lr * 0.35, s, -0.5); }
      ctx.restore(); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); ctx.stroke();
      C4.t(c, "CH₄ + 2 O₂ → CO₂ + 2 H₂O", small ? bx + 10 : lx, small ? 58 : ly + lr + 14, {size:12, color:P.ink});
      /* balances : réactifs consommés / produits formés (barres empilées) */
      var bw = small ? 34 : 44, bh = H * (small ? 0.36 : 0.42), x0 = small ? W * 0.56 : W * 0.75, x1 = x0 + bw + (small ? 30 : 36), yb = H - 26, sc = bh / (5 * x * 1.08);
      [[x0, [[xb, "#3b4656", "CH₄"], [4 * xb, "#2f64c8", "O₂"]], "réactifs"], [x1, [[2.75 * xb, "#c0321d", "CO₂"], [2.25 * xb, "#24775a", "H₂O"]], "produits"]].forEach(function(col){
        var y = yb; col[1].forEach(function(seg){ var h = seg[0] * sc; ctx.fillStyle = seg[1]; ctx.fillRect(col[0], y - h, bw, h); if (h > 14) S.draw.text(c, seg[2], col[0] + bw / 2, y - h / 2, {size:10.5, color:"#fff"}); y -= h; });
        ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1; ctx.strokeRect(col[0], yb - bh, bw, bh);
        C4.t(c, col[2], col[0] + bw / 2, yb + 12, {size:11, color:"#2c3a4e"});
        C4.t(c, S.fmt(5 * xb, 0) + " g", col[0] + bw / 2, Math.max(yb - 5 * xb * sc - 10, yb - bh - 10), {size:11, color:"#2c3a4e"});
      });
      S.draw.text(c, "=", (x0 + bw + x1) / 2, yb - Math.min(bh, 5 * xb * sc) / 2, {size:18, color:P.green});
      /* graphe */
      g.clear();
      gx = S.draw.axes(g, {x0:0, x1:200, y0:0, y1:820, xl:"m(CH₄) en g", yl:"masse en g", l:48});
      [[4, "#2f64c8", "O₂ (×4)"], [2.75, "#c0321d", "CO₂ (×2,75)"], [2.25, "#24775a", "H₂O (×2,25)"]].forEach(function(L, i){
        S.draw.line(g, gx.X(0), gx.Y(0), gx.X(200), gx.Y(200 * L[0]), L[1], 2.6);
        C4.tag(g, L[2], gx.X(small ? 120 : 150) + (i - 1) * 4, gx.Y((small ? 120 : 150) * L[0]) + (i === 2 ? 14 : -12), L[1], 11.5);
        C4.ion(g, gx.X(xb), gx.Y(L[0] * xb), 6, L[1], "", {});
      });
      S.draw.line(g, gx.X(x), gx.Y(0), gx.X(x), gx.Y(820), "#b8c0cc", 1, [3, 3]);
      C4.tag(g, "glisse : choisis m(CH₄)", g.W - 10, 12, "#5f6b7a", 11, "right");
      ro.set(0, S.fmt(n, 3) + " mol"); ro.set(1, S.fmt(4 * x, 0) + " g (" + S.fmt(2 * n * 24, 1) + " L)"); ro.set(2, S.fmt(2 * n * 24 / 0.21, 0) + " L"); ro.set(3, S.fmt(2.75 * x, 1) + " g"); ro.set(4, S.fmt(2.25 * x, 1) + " g");
      nt.set("n(CH₄) = " + S.fmt(x, 0) + " / 16 = " + S.fmt(n, 3) + " mol → n(O₂) = 2n, n(CO₂) = n, n(H₂O) = 2n. Réactifs : " + S.fmt(5 * x, 0) + " g ; produits : " + S.fmt(5 * x, 0) + " g. Volumes à 20 °C et 1 atm (V<sub>m</sub> = 24 L/mol), eau supposée liquide, air à 21 % de O₂.", "");
    });
    function P5cGrad(ctx, y0, y1){ var gg = ctx.createLinearGradient(0, y0, 0, y1); gg.addColorStop(0, "#c9d1dc"); gg.addColorStop(1, "#8a95a3"); return gg; }
  }
});

/* ---------- c4-c06-chaux : le four à chaux, CaCO₃ → CaO + CO₂ (refonte lot I, vague 6, v2 du 25/12/2026) ---------- */
SFA.sim({
  id:"c4-c06-chaux", ch:"c06", tag:"Pureté",
  titre:"Produire de la chaux : calcaire pur ou impur",
  resume:"Dans le four à chaux, le calcaire chauffé se décompose : CaCO₃ → CaO + CO₂. Le CO₂ part par la cheminée, la chaux vive tombe sur une bascule. Les impuretés du calcaire ne réagissent pas : elles restent dans le solide obtenu.",
  but:"Regarde la pierre quitter sa bascule, monter sur le tapis, chauffer dans le four et tomber en chaux vive sur l'autre bascule pendant que le CO₂ s'échappe : à chaque instant, pierre restante + solide obtenu + CO₂ = masse de départ. Règle la masse de pierre (curseur, ou glisse le tas vers le haut ou le bas) et sa pureté en CaCO₃. Le dernier curseur donne la masse de pierre à cuire pour obtenir une masse de CaO choisie.",
  aRetenir:"Masse de CaCO₃ pur = pureté × masse de pierre. n(CaO) = n(CaCO₃) = m / 100 ; m(CaO) = n · 56 ; m(CO₂) = n · 44. Avec 1 tonne de CaCO₃ pur : 560 kg de CaO et 440 kg de CO₂.",
  piege:"Les impuretés (supposées inertes) ne réagissent pas : elles restent dans le solide final. 1 t de pierre à 80 % ne donne pas 560 kg de CaO, mais 448 kg. Et la bascule sous le four pèse CaO + impuretés, pas seulement la chaux. Le CO₂ compté ici vient seulement du calcaire : celui du combustible qui chauffe le four n'est pas compté.",
  build:function(k, S){
    var D = LABC, V = C4V, grp = V.grp;
    var c = k.canvas(580, {studio:true});
    D.adapt(c, function(w){ return 90 + 346 + 10 + (w < 520 ? 150 : 132) + 10; });
    function stop(){ demo.stop(); }
    var m = k.slider("Masse de pierre", 100, 2000, 50, 1000, "kg", function(){ stop(); st.b = 1; });
    var p = k.slider("Pureté en CaCO₃", 60, 100, 1, 85, "%", function(){ stop(); st.b = 1; });
    var obj = k.slider("Objectif : masse de CaO voulue", 50, 1000, 10, 100, "kg", function(){ stop(); });
    var demo = D.demo(k, function(){ st.di = 0; p.set(85); m.set(1000); st.b = 0; st.hold = 0; });
    var ro = k.readouts(["CaCO₃ pur", "CaO obtenu", "CO₂ libéré", "Pierre pour l'objectif"]);
    var nt = k.note("", "");
    var PUR = [85, 100, 70], LIME = ["#d8ccb2", "#c9bb9c", "#e3d9c4"], IMP = ["#8b7d6b", "#76695a"];
    var st = {T:0, b:0, hold:0, di:0, drag:null, hint:true}, G = {};
    var rs = C4.rnd(23), ST = []; for (var i = 0; i < 90; i++) ST.push({u:rs(), s:rs(), r:0.7 + rs() * 0.5, q:rs(), a:rs() * 6.28, t:Math.floor(rs() * 3), sh:[0, 1, 2, 3, 4, 5, 6].map(function(){ return 0.72 + rs() * 0.4; })});
    /* masses affichées à l'instant b, arrondies au kg ; le solide est la différence, pour que restant + solide + CO₂ = masse de départ */
    function dec1(x){ var s = S.fmt(x, 1).split(","); return s[0].replace(/\B(?=(\d{3})+(?!\d))/g, " ") + (s[1] ? "," + s[1] : ""); }
    /* dans le bilan, chaque masse affichée est un entier, et elles s'additionnent toujours exactement : CaO = solide − impuretés */
    function vals(){ var mi = m.value, pr = p.value / 100, mp = mi * pr, imp = mi - mp, nk = mp / 100, b = st.b;
      /* arrondis au kg répartis par la méthode du plus fort reste : CaO + impuretés + CO₂ = masse de pierre, exactement */
      var ex = [nk * 56, imp, nk * 44], fl = ex.map(function(x){ return Math.floor(x + 1e-9); }), left = mi - fl[0] - fl[1] - fl[2], ord = [0, 1, 2].sort(function(i, j){ return (ex[j] - fl[j]) - (ex[i] - fl[i]); });
      for (var q = 0; q < left; q++) fl[ord[q]]++;
      var cao = fl[0], impD = fl[1], co2 = fl[2], rem, co2b, solid, caob;
      if (b >= 1){ rem = 0; co2b = co2; solid = cao + impD; caob = cao; }
      else { rem = Math.round(mi * (1 - b)); co2b = Math.round(nk * 44 * b); solid = mi - rem - co2b; caob = solid - Math.round(imp * b); }
      return {mi:mi, pr:pr, mp:V.rd(mp, 1), caoX:V.rd(nk * 56, 1), co2X:V.rd(nk * 44, 1), imp:impD, nk:nk, cao:cao, co2:co2, rem:rem, co2b:co2b, solid:solid, caob:caob, need:Math.round(obj.value * 100 / 56 / pr)}; }
    c.pointer(function(type, pt){
      var g = G.g; if (!g) return;
      var onPile = pt.x > g.px0 - 6 && pt.x < g.px1 + 6 && pt.y > g.gy - 80 && pt.y < g.gy + 8, onKiln = Math.abs(pt.x - g.kx) < g.wt / 2 && pt.y > g.kTop && pt.y < g.kBot;
      if (type === "move"){ c.cv.style.cursor = st.drag ? "ns-resize" : onPile ? "ns-resize" : onKiln ? "pointer" : "default"; return; }
      if (type === "down" && onPile){ stop(); st.hint = false; st.drag = {y:pt.y, m:m.value}; st.b = 0; }
      else if (type === "down" && onKiln){ stop(); st.hint = false; st.b = 0; st.hold = 0; }
      if (type === "drag" && st.drag){ m.set(D.clamp(Math.round((st.drag.m - (pt.y - st.drag.y) * 12) / 50) * 50, 100, 2000)); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* pierre : polygone irrégulier, 2 à 3 teintes */
    function stone(ctx, x, y, r, s0, imp, ov){ var col = ov || (imp ? IMP[s0.t % 2] : LIME[s0.t]); ctx.save(); ctx.translate(x, y); ctx.rotate(s0.a);
      ctx.fillStyle = D.lin(ctx, -r, -r, r, r, [[0, D.shade(col, 0.18)], [1, D.shade(col, -0.18)]]); ctx.beginPath();
      for (var j = 0; j < 7; j++){ var an = j / 7 * 6.2832, rr = r * s0.sh[j]; if (j) ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr * 0.85); else ctx.moveTo(Math.cos(an) * rr, Math.sin(an) * rr * 0.85); }
      ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(60,45,30,.25)"; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore(); }
    function flame(ctx, x, y, h, dir){ var f = 1 + 0.12 * Math.sin(st.T * 17 + x) + 0.06 * Math.sin(st.T * 29); ctx.save(); ctx.translate(x, y); ctx.scale(dir, 1);
      ctx.fillStyle = D.lin(ctx, 0, 0, h * f, 0, [[0, "rgba(255,255,255,.98)"], [0.35, "rgba(255,240,170,.95)"], [0.75, "rgba(255,205,90,.6)"], [1, "rgba(255,220,120,0)"]]); ctx.beginPath(); ctx.moveTo(0, -7); ctx.quadraticCurveTo(h * 0.6 * f, -9, h * f, 0); ctx.quadraticCurveTo(h * 0.6 * f, 9, 0, 7); ctx.closePath(); ctx.fill(); ctx.restore(); }
    /* bascule au sol : plateau, colonne, afficheur */
    function bascule(ctx, x0, x1, gy, colX, headX, headY, hw, txt, dk){
      D.shadow(ctx, (x0 + x1) / 2, gy + 2, (x1 - x0) * 0.55, 3, 0.2);
      ctx.fillStyle = D.lin(ctx, 0, gy - 10, 0, gy, [[0, "#d7dde4"], [1, "#9aa4b1"]]); D.rr(ctx, x0, gy - 10, x1 - x0, 10, 2); ctx.fill();
      ctx.fillStyle = "#c3cad3"; ctx.fillRect(x0 + 2, gy - 12, x1 - x0 - 4, 3);
      ctx.fillStyle = D.lin(ctx, colX - 3, 0, colX + 3, 0, [[0, "#7d8796"], [0.5, "#c8d0da"], [1, "#6c7684"]]); ctx.fillRect(colX - 3, headY + 26, 6, gy - 10 - headY - 26);
      D.box(ctx, headX, headY, hw, 30, "#dfe4ea", 5); var ls = 15; while (ls > 12 && D.tw(ctx, txt, ls, 800) > hw - 8 - 15) ls -= 0.5; D.lcd(ctx, headX + 4, headY + 4, hw - 8, 22, txt, ls);
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), v = vals(), j;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : le CaO formé compte avec la bascule ---- */
      var hh = 70; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "CaO formé : " + grp(v.caob) + " kg", 26, 36, {s:mob ? 23 : 26, w:800, c:D.INK, a:"left"});
      D.T(ctx, mob ? grp(v.mi) + " kg de pierre à " + p.value + " % de CaCO₃" : grp(v.mi) + " kg de pierre à " + p.value + " % → " + dec1(v.mp) + " kg de CaCO₃ chauffés", 26, 62, {s:13, w:600, c:D.MUT, a:"left"});
      if (st.b >= 1 && !mob) D.tag(ctx, "attendu : " + grp(v.cao) + " kg", W - 24, 36, {s:14, c:D.GREEN, a:"right"});
      /* ---- scène ---- */
      var sy = 90, sh = 346; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.92)"});
      var gy = sy + sh - 24, wt = Math.max(96, W * 0.22), kx = Math.min(W - 118 - wt / 2, W * 0.6), kTop = sy + 98, kBot = gy - 76, lin = 11;
      G.g = {kx:kx, wt:wt, kTop:kTop, kBot:kBot, gy:gy};
      ctx.fillStyle = dk ? "rgba(120,150,190,.10)" : D.lin(ctx, 0, gy, 0, sy + sh, [[0, "#e4e8ee"], [1, "#d5dbe3"]]); ctx.fillRect(11, gy, W - 22, sy + sh - gy - 1);
      D.line(ctx, [[11, gy], [W - 11, gy]], dk ? "rgba(160,190,230,.25)" : "#c3cbd6", 1.2);
      D.T(ctx, "CaCO_{3} → CaO + CO_{2}", 24, sy + 18, {s:14, w:800, c:D.INK, a:"left"});
      var kL = kx - wt / 2, kR = kx + wt / 2;
      /* cheminée et hotte */
      var chW = wt * 0.3, chTop = sy + 40;
      ctx.fillStyle = D.lin(ctx, kx - chW / 2, 0, kx + chW / 2, 0, [[0, "#6c7684"], [0.5, "#b9c1cc"], [1, "#5d6775"]]); ctx.fillRect(kx - chW / 2, chTop, chW, kTop - chTop);
      ctx.fillStyle = D.lin(ctx, kL, 0, kR, 0, [[0, "#7d8796"], [0.5, "#c8d0da"], [1, "#6c7684"]]); ctx.beginPath(); ctx.moveTo(kx - chW / 2 - 4, kTop - 18); ctx.lineTo(kx + chW / 2 + 4, kTop - 18); ctx.lineTo(kR + 6, kTop + 1); ctx.lineTo(kL - 6, kTop + 1); ctx.closePath(); ctx.fill();
      /* coque d'acier et garnissage réfractaire en terre cuite mate, joints fins */
      ctx.fillStyle = D.lin(ctx, kL - 6, 0, kR + 6, 0, [[0, "#7d8796"], [0.5, "#c3cbd5"], [1, "#6c7684"]]); ctx.fillRect(kL - 6, kTop, wt + 12, kBot - kTop);
      ctx.fillStyle = dk ? "#9a5a45" : "#b97556"; ctx.fillRect(kL, kTop + 3, wt, kBot - kTop - 6);
      ctx.strokeStyle = dk ? "rgba(40,20,12,.35)" : "rgba(110,55,35,.35)"; ctx.lineWidth = 0.8; ctx.beginPath();
      for (var yy = kTop + 10, row = 0; yy < kBot - 4; yy += 8, row++){ ctx.moveTo(kL, yy); ctx.lineTo(kL + lin, yy); ctx.moveTo(kR - lin, yy); ctx.lineTo(kR, yy); var off = row % 2 ? 0 : lin / 2; ctx.moveTo(kL + off + 2, yy - 8); ctx.lineTo(kL + off + 2, yy); ctx.moveTo(kR - off - 2, yy - 8); ctx.lineTo(kR - off - 2, yy); }
      ctx.stroke();
      /* intérieur : le lit de pierres descend, chauffe et devient chaux */
      var iT = kTop + 6, iB = kBot - 6, hz0 = 0.42, hz1 = 0.72, iL = kL + lin, iR = kR - lin;
      ctx.save(); ctx.beginPath(); ctx.rect(iL, iT, iR - iL, iB - iT); ctx.clip();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, iT, 0, iB, [[0, "#3b3530"], [hz0, "#5a3524"], [(hz0 + hz1) / 2, "#a8461c"], [hz1, "#6a3a24"], [1, "#3e3833"]]); ctx.fillRect(iL, iT, iR - iL, iB - iT); });
      var sr = Math.max(5.5, (iR - iL) / 8), ncol = Math.max(3, Math.floor((iR - iL - 4) / (2 * sr))), nrow = Math.ceil((iB - iT) / (1.75 * sr)) + 1, spd = st.b < 1 || demo.on ? 0.045 : 0.015;
      for (var rI = 0; rI < nrow; rI++) for (var cI = 0; cI < ncol; cI++){ var s0 = ST[(rI * ncol + cI) % ST.length], ff = ((rI + (s0.s - 0.5) * 0.3) / nrow + st.T * spd) % 1, y = iT + ff * (iB - iT), x = iL + sr * 0.7 + D.clamp((cI + 0.5 + (rI % 2 ? 0.35 : -0.15) + (s0.u - 0.5) * 0.3) / ncol, 0, 1) * (iR - iL - 1.4 * sr), imp = s0.q > v.pr;
        var hot = ff > hz0 && ff < hz1, burnt = ff >= hz1;
        D.raw(ctx, function(){ stone(ctx, x, y, sr * (0.8 + 0.25 * s0.r), s0, imp, imp || ff < hz0 ? null : hot ? ["#e9a173", "#f0b27e", "#e59c6a"][s0.t] : ["#f6f3ec", "#ece8de", "#faf8f3"][s0.t]); }); }
      D.raw(ctx, function(){ D.glow(ctx, kx, iT + (hz0 + hz1) / 2 * (iB - iT), wt * 0.7, "#ff9a3c", 0.3); });
      for (j = 0; j < 7; j++){ var u = (st.T * 0.22 + j / 7) % 1, y2 = iT + (hz0 + 0.1) * (iB - iT) * (1 - u), x2 = kx + Math.sin(j * 2.3 + st.T) * wt * 0.25; V.draw(ctx, D, "CO2", x2, y2, mob ? 3.8 : 4.4, j + st.T * 0.6); }
      ctx.restore();
      /* brûleurs : flammes blanc-jaune */
      var bY = iT + (hz0 + hz1) / 2 * (iB - iT);
      [-1, 1].forEach(function(sd){ var ex = sd < 0 ? kL - 6 : kR + 6; ctx.fillStyle = "#4b5563"; ctx.fillRect(sd < 0 ? ex - 16 : ex, bY - 6, 16, 12); flame(ctx, sd < 0 ? kL + 2 : kR - 2, bY, -sd * Math.min(26, wt * 0.24), 1); });
      /* étiquette de température, hors du four, avec trait de rappel */
      var tzT = "≈ 900 °C", tzX = kR + 26, tzW = D.tagW(ctx, tzT, {s:13});
      D.line(ctx, [[kR - lin - 4, bY - 16], [tzX - 2, bY - 34]], D.rgba("#b4541a", 0.8), 1.4);
      D.tag(ctx, tzT, tzX + tzW / 2, bY - 34, {s:13, c:"#b4541a"});
      /* CO₂ qui sort par la cheminée */
      for (j = 0; j < 6; j++){ var u2 = (st.T * 0.3 + j / 6) % 1, cx2 = kx + u2 * u2 * 60 + Math.sin(j * 1.7 + st.T) * 5, cy2 = chTop - u2 * 22 + 6; if (cy2 > sy + 6){ ctx.save(); ctx.globalAlpha = (1 - u2) * 0.9; V.draw(ctx, D, "CO2", cx2, cy2, mob ? 3.8 : 4.4, j + st.T * 0.4); ctx.restore(); } }
      var co2T = "CO_2 : " + grp(v.co2b) + " kg", ctw = D.tagW(ctx, co2T, {s:15});
      D.tag(ctx, co2T, Math.min(W - 22 - ctw / 2, kx + chW / 2 + 52 + ctw / 2), chTop + 30, {s:15, c:"#0e7f96"});
      /* pieds, trémie de sortie, bascule de la chaux */
      ctx.fillStyle = "#5d6775"; ctx.fillRect(kL - 2, kBot, 7, gy - 12 - kBot); ctx.fillRect(kR - 5, kBot, 7, gy - 12 - kBot);
      ctx.fillStyle = "#7d8796"; ctx.beginPath(); ctx.moveTo(kx - wt * 0.3, kBot); ctx.lineTo(kx + wt * 0.3, kBot); ctx.lineTo(kx + 10, kBot + 14); ctx.lineTo(kx - 10, kBot + 14); ctx.closePath(); ctx.fill();
      /* les deux bascules : colonne au bout du plateau, afficheur dessus, même hauteur */
      var headY = gy - 96, hwO = D.clamp(W - 20 - (kR + 10), 76, 98), headXO = kR + 10, scX0 = kL + 10, scX1 = headXO + hwO - 4, colXO = scX1 - 5;
      bascule(ctx, scX0, scX1, gy, colXO, headXO, headY, hwO, grp(v.solid) + " kg", dk); var headYO = headY;
      if (mob || D.tw(ctx, "CaO + impuretés", 13, 800) > hwO){ D.T(ctx, "CaO +", headXO + hwO / 2, headYO - 26, {s:13, w:800, c:D.MUT}); D.T(ctx, "impuretés", headXO + hwO / 2, headYO - 11, {s:13, w:800, c:D.MUT}); }
      else D.T(ctx, "CaO + impuretés", headXO + hwO, headYO - 11, {s:13, w:800, c:D.MUT, a:"right"});
      var outM = v.solid, pileH = 4 + 36 * Math.cbrt(outM / 2000), pileW = 2 * (kx - scX0 - 3) * (0.5 + 0.5 * Math.cbrt(outM / 2000)), pcx = kx, pY = gy - 12;
      if (outM > 0) D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, pY - pileH, 0, pY, [[0, "#ffffff"], [1, "#d9dde2"]]); ctx.beginPath(); ctx.moveTo(pcx - pileW / 2, pY); ctx.quadraticCurveTo(pcx - pileW * 0.15, pY - pileH * 1.2, pcx, pY - pileH); ctx.quadraticCurveTo(pcx + pileW * 0.18, pY - pileH * 1.15, pcx + pileW / 2, pY); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.2)"; ctx.lineWidth = 1; ctx.stroke();
        var ri = C4.rnd(9); ctx.fillStyle = IMP[0]; for (var q = 0; q < Math.round(30 * (1 - v.pr) * Math.min(1, outM / 300)); q++){ var uu = ri() * 2 - 1, px = pcx + uu * pileW * 0.42, py = pY - 2 - ri() * pileH * (1 - Math.abs(uu)) * 0.85; ctx.beginPath(); ctx.arc(px, py, 1.7, 0, 6.2832); ctx.fill(); } });
      if (st.b > 0 && st.b < 1) D.raw(ctx, function(){ for (var q = 0; q < 5; q++){ var fu = (st.T * 1.6 + q / 5) % 1; ctx.fillStyle = "#f6f4ee"; ctx.beginPath(); ctx.arc(kx + Math.sin(q * 3) * 3, kBot + 14 + fu * (pY - pileH - kBot - 14), 2.2, 0, 6.2832); ctx.fill(); } });
      /* bascule de la pierre : le tas diminue ; pureté en grand près de l'afficheur */
      var hwI = mob ? 80 : 96, px0 = 20, px1 = Math.max(px0 + hwI + 4, Math.min(kL - 56, px0 + 126)), headYI = headY;
      G.g.px0 = px0; G.g.px1 = px1;
      bascule(ctx, px0, px1, gy, px0 + 5, px0, headYI, hwI, grp(v.rem) + " kg", dk);
      /* tapis très incliné (téléphone) : libellés empilés, pour que les pierres ne passent pas dessus */
      var tapisX = px1 - 2 + (kL - px1 - 6) * D.clamp((gy - 30 - (headYI - 11)) / (gy - 44 - kTop), 0, 1) - 14;
      if (px0 + Math.max(D.tw(ctx, "pierre restante", 13, 800), D.tw(ctx, "pureté 100 %", mob ? 15 : 16, 800)) > tapisX){
        D.T(ctx, "pureté", px0, headYI - 66, {s:14, w:800, c:"#a85f0a", a:"left"}); D.T(ctx, p.value + " %", px0, headYI - 47, {s:17, w:800, c:"#a85f0a", a:"left"});
        D.T(ctx, "pierre", px0, headYI - 26, {s:13, w:800, c:D.MUT, a:"left"}); D.T(ctx, "restante", px0, headYI - 11, {s:13, w:800, c:D.MUT, a:"left"});
      } else { D.T(ctx, "pureté " + p.value + " %", px0, headYI - 30, {s:mob ? 15 : 16, w:800, c:"#a85f0a", a:"left"}); D.T(ctx, "pierre restante", px0, headYI - 11, {s:13, w:800, c:D.MUT, a:"left"}); }
      var left = v.rem, ph = 6 + 44 * Math.cbrt(left / 2000), pw = (px1 - px0 - 12) * (0.45 + 0.55 * Math.cbrt(left / 2000)), pcx2 = (px0 + 12 + px1) / 2;
      /* tas empilé : rangées décalées, une pierre n'est posée que si la rangée du dessous la porte ; il fond par les bords */
      if (left > 0){ var rs0 = 5.4, dx = rs0 * 1.5, dy = rs0 * 1.3, sk = [];
        for (var rk = 0; rk * dy + 2 * rs0 <= Math.max(ph, 2 * rs0); rk++){ var hw2 = Math.max(0, (pw / 2 - rs0 * 1.15) * (1 - rk * dy / Math.max(ph, 1)));
          for (var q3 = -14; q3 <= 14; q3++){ var ux = (q3 + (rk % 2 ? 0.5 : 0)) * dx; if (Math.abs(ux) <= hw2) sk.push([ux, rk, (q3 + 14) * 5 + rk * 7]); } }
        sk.sort(function(a, b){ return b[1] - a[1]; }).forEach(function(q){ var s1 = ST[q[2] % ST.length], jx = (s1.u - 0.5) * 1.6, jy = (s1.s - 0.5) * 1.2; D.raw(ctx, function(){ stone(ctx, pcx2 + q[0] + jx, gy - 12 - rs0 * 0.8 - q[1] * dy + jy, rs0 * (0.92 + 0.18 * s1.r), s1, s1.q > v.pr); }); }); }
      /* tapis élévateur : rails, rouleaux, deux chevalets, pierres posées dessus */
      var c0x = px1 - 2, c0y = gy - 30, c1x = kL - 8, c1y = kTop + 14, L2 = Math.hypot(c1x - c0x, c1y - c0y), ux2 = (c1x - c0x) / L2, uy2 = (c1y - c0y) / L2, nx = uy2, ny = -ux2;
      [[0.3, 1], [0.75, 1]].forEach(function(t){ var tx = c0x + (c1x - c0x) * t[0], ty = c0y + (c1y - c0y) * t[0]; D.line(ctx, [[tx - 9, gy - 1], [tx, ty + 4], [tx + 9, gy - 1]], dk ? "#8696ad" : "#5d6775", 2.4); });
      D.line(ctx, [[c0x, c0y + 4], [c1x, c1y + 4]], dk ? "#8696ad" : "#4b5563", 3);
      D.line(ctx, [[c0x, c0y - 1], [c1x, c1y - 1]], dk ? "#5d6b80" : "#6b7584", 2);
      for (j = 0; j <= Math.floor(L2 / 16); j++){ var rx2 = c0x + ux2 * j * 16, ry2 = c0y + uy2 * j * 16 + 1.5; ctx.fillStyle = dk ? "#9fb2cc" : "#9aa4b1"; ctx.beginPath(); ctx.arc(rx2, ry2, 2.2, 0, 6.2832); ctx.fill(); }
      ctx.fillStyle = "#5d6775"; ctx.fillRect(c1x - 2, c1y - 6, kL - c1x + 2, 10);
      if (st.b < 1 || demo.on) for (j = 0; j < 8; j++){ var cu = (st.T * 0.22 + j / 8) % 1, s2 = ST[(j * 7) % ST.length], imp3 = s2.q > v.pr; (function(cu, s2, imp3){ D.raw(ctx, function(){ stone(ctx, c0x + ux2 * cu * L2 + nx * 5, c0y + uy2 * cu * L2 + ny * 5, 4.4, s2, imp3); }); })(cu, s2, imp3); }
      if (st.hint && !demo.on) D.T(ctx, "↕ glisse le tas", px0, gy + 12, {s:13, w:700, c:D.MUT, a:"left"});
      /* ---- bilan de masse ---- */
      var y3 = sy + sh + 10, h3 = H - y3 - 10; D.card(ctx, 10, y3, W - 20, h3);
      D.T(ctx, "bilan : pierre = CaO + impuretés + CO₂", 24, y3 + 17, {s:13, w:800, c:D.MUT, a:"left"});
      var x0 = 24, bw = W - 48, by = y3 + 28, bh = 14, seg = [[v.cao, "CaO", "#24775a"], [v.imp, "impuretés", "#8a8172"], [v.co2, "CO₂", "#0e7f96"]], acc = 0;
      ctx.save(); D.rr(ctx, x0, by, bw, bh, 7); ctx.clip(); seg.forEach(function(s2){ var w2 = s2[0] / v.mi * bw; ctx.fillStyle = s2[2]; ctx.fillRect(x0 + acc, by, w2 + 0.5, bh); acc += w2; }); ctx.restore();
      var items = seg.map(function(s2){ return [s2[1] + " " + grp(s2[0]) + " kg", s2[2]]; }), totW = items.reduce(function(a2, it){ return a2 + D.tw(ctx, it[0], 14, 800) + 30; }, 0), ly = by + bh + 16, lx2 = x0;
      items.forEach(function(it, q){ var w3 = D.tw(ctx, it[0], 14, 800) + 18; if (totW > bw && lx2 + w3 > x0 + bw){ lx2 = x0; ly += 19; } ctx.fillStyle = it[1]; D.rr(ctx, lx2, ly - 6, 12, 12, 3); ctx.fill(); D.T(ctx, it[0], lx2 + 17, ly, {s:14, w:800, c:D.INK, a:"left"}); lx2 += w3 + 12; });
      var oy = ly + 22, ol2 = "pierre = " + grp(obj.value) + " × 100/56 ÷ " + V.fx(v.pr, 2) + " = " + grp(v.need) + " kg", fs = 14;
      while (fs > 12.5 && D.tw(ctx, ol2, fs, 800) > W - 48) fs -= 0.5;
      D.T(ctx, "objectif : " + grp(obj.value) + " kg de CaO", 24, oy, {s:14, w:800, c:D.BLUE, a:"left"});
      D.T(ctx, ol2, 24, oy + 19, {s:fs, w:800, c:D.BLUE, a:"left"});
      D.T(ctx, "à cet instant : " + grp(v.rem) + " + " + grp(v.solid) + " + " + grp(v.co2b) + " = " + grp(v.mi) + " kg", 24, oy + 38, {s:13, w:700, c:D.MUT, a:"left"});
      /* lectures */
      ro.set(0, S.fmt(v.mp, 1) + " kg"); ro.set(1, S.fmt(v.caoX, 1) + " kg"); ro.set(2, S.fmt(v.co2X, 1) + " kg"); ro.set(3, S.fmt(v.need, 0) + " kg");
      nt.set("Impuretés supposées inertes. 56 = M(CaO) ; 100 = M(CaCO₃) ; 44 = M(CO₂) en g/mol. m(CaCO₃) = " + V.fx(v.pr, 2) + " × " + S.fmt(v.mi, 0) + " = " + S.fmt(v.mp, 1) + " kg ; n(CaCO₃) = " + S.fmt(v.mp, 1) + " kg / 100 g/mol = " + S.fmt(v.mp / 100, 3) + " kmol, donc m(CaO) = " + S.fmt(v.mp / 100, 3) + " × 56 ≈ " + S.fmt(v.caoX, 1) + " kg et m(CO₂) ≈ " + S.fmt(v.co2X, 1) + " kg (masses arrondies au kg dans le bilan). « Pierre pour l'objectif » = m(CaO) × 100/56 ÷ pureté.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.b < 1) st.b = Math.min(1, st.b + dt / 6.5);
      else if (demo.on){ st.hold += dt; if (st.hold > 2.6){ st.hold = 0; st.di = (st.di + 1) % PUR.length; p.set(PUR[st.di]); st.b = 0; } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"c4-c06-fuite", ch:"c06", tag:"Sécurité",
  titre:"Neutraliser une fuite d'acide",
  resume:"Combien de base faut-il pour neutraliser un acide répandu ? Une quantité exacte, ni trop, ni trop peu : l'indicateur te le dit.",
  but:"Règle la base versée, en pourcentage de la quantité exacte, et suis la couleur de la flaque. La masse de base nécessaire se calcule en trois étapes : n(acide) → rapport des coefficients → masse.",
  aRetenir:"On neutralise quand n(H⁺ apportés) = n(H⁺ captés). Le calcul passe par les moles : n(base) = n(acide) × (rapport des coefficients). Les masses à utiliser sont différentes selon la base choisie.",
  piege:"Avec le bicarbonate (NaHCO₃), du CO₂ se dégage et mousse : on verse lentement. Un excès de base laisse une solution basique, elle aussi dangereuse. Dans la réalité, suivre les consignes de sécurité du laboratoire.",
  build:function(k, S){
    var c = k.canvas(340), P = S.draw.palette;
    var A = [["HCl",1,"HCl",36.5],["H2SO4",2,"H₂SO₄",98],["HNO3",1,"HNO₃",63]];
    var B = [["NaOH",1,"NaOH","Na",1,0],["Ca(OH)2",2,"Ca(OH)₂","Ca",2,0],["NaHCO3",1,"NaHCO₃","Na",1,1]];
    var a = k.select("Acide répandu", A.map(function(x, i){ return [i, x[2]]; }), 1);
    var b = k.select("Base de neutralisation", B.map(function(x, i){ return [i, x[2]]; }), 0);
    var m = k.slider("Masse d'acide pur répandu", 0.1, 20, 0.1, 4.9, "kg");
    var v = k.slider("Base versée (en % de la quantité exacte)", 0, 150, 5, 50, "%");
    var ro = k.readouts(["n(acide)", "Base nécessaire", "Base versée", "État"]);
    var nt = k.note("", "");
    var rd = C4.rnd(6), Bu = []; for (var i = 0; i < 14; i++) Bu.push([rd(), rd()]);
    function model(){
      var ac = A[+a.value], ba = B[+b.value], n = ac[1], mm = ba[1], g = C4.gcd(n, mm), xa = mm / g, yb = n / g;
      var nA = m.value * 1000 / ac[3], nB = nA * yb / xa, mB = nB * C4.M(ba[0]) / 1000;
      var salt = C4.salt(C4.CAT.filter(function(i){ return i.s === ba[3] && i.q === ba[4]; })[0], C4.AN.filter(function(i){ return i.s === (ac[0] === "HCl" ? "Cl" : ac[0] === "H2SO4" ? "SO4" : "NO3"); })[0]).f;
      return {ac:ac, ba:ba, n:n, xa:xa, yb:yb, nA:nA, nB:nB, mB:mB, salt:salt};
    }
    k.draw(function(){
      var d = model(), W = c.W, ctx = c.ctx;
      var target = d.mB * v.value / 100;
      var f = d.mB > 0 ? target / d.mB : 0, shown = f;
      var state = shown < 0.98 ? 0 : shown > 1.02 ? 2 : 1;
      C4.bg(c, 250);
      var eqs = (d.xa > 1 ? d.xa + " " : "") + C4.uni(d.ac[0]) + " + " + (d.yb > 1 ? d.yb + " " : "") + C4.uni(d.ba[0]) + " → " + C4.uni(d.salt) + " + " + d.xa * d.n + " H₂O" + (d.ba[5] ? " + " + d.xa * d.n + " CO₂" : "");
      S.draw.text(c, eqs, W / 2, 18, {size:W < 480 ? 13.5 : 16, color:P.ink, math:true});
      /* indicateur universel */
      var ix = W * 0.1, iw = W * 0.8, iy = 52, gr = ctx.createLinearGradient(ix, 0, ix + iw, 0);
      [[0, "#d8362a"], [.22, "#ee8a2c"], [.38, "#f2cf3a"], [.5, "#4cae5a"], [.68, "#2f86c9"], [.85, "#5b4bc4"], [1, "#7b2f9e"]].forEach(function(q){ gr.addColorStop(q[0], q[1]); });
      ctx.fillStyle = gr; S.draw.rrect(c, ix, iy, iw, 14, 7); ctx.fill();
      var pos = shown <= 1 ? .06 + .44 * Math.pow(shown, 1.6) : .5 + Math.min(.44, (shown - 1) * 1.1);
      var mx = ix + iw * pos; ctx.fillStyle = P.ink; ctx.beginPath(); ctx.moveTo(mx, iy + 16); ctx.lineTo(mx - 6, iy + 26); ctx.lineTo(mx + 6, iy + 26); ctx.closePath(); ctx.fill();
      C4.t(c, "acide", ix + 22, iy - 10, {size:11.5, color:P.red}); C4.t(c, "neutre", ix + iw * .5, iy - 10, {size:11.5, color:P.green}); C4.t(c, "basique", ix + iw - 24, iy - 10, {size:11.5, color:P.violet});
      var col = state === 0 ? C4.mix("#d8362a", "#4cae5a", Math.min(1, shown * .95)) : state === 1 ? "#4cae5a" : C4.mix("#2f86c9", "#7b2f9e", Math.min(1, (shown - 1) * 1.4));
      /* flaque */
      var rx = Math.min(W * 0.3, 54 + 62 * Math.sqrt(d.nA / 220)), fx = W * 0.3, fy = 234;
      ctx.save(); ctx.beginPath(); ctx.ellipse(fx, fy, rx, 20, 0, 0, 7); ctx.fillStyle = S.draw.tint(col.indexOf("#") === 0 ? col : "#4cae5a", .55); if (col.indexOf("rgb") === 0) ctx.fillStyle = col.replace("rgb", "rgba").replace(")", ",.6)"); ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
      if (d.ba[5] && shown > 0 && shown < 1.3) for (var i = 0; i < 12; i++) S.draw.dot(c, fx - rx * .7 + Bu[i][0] * rx * 1.4, fy - 6 - ((Date.now() / 30 + i * 21) % 30) - Bu[i][1] * 8, 3 + Bu[i][1] * 2, "rgba(255,255,255,.9)");
      S.draw.label(c, state === 0 ? "milieu acide" : state === 1 ? "neutre" : "milieu basique", fx, fy + 32, {color:state === 1 ? P.green : state === 0 ? P.red : P.violet, size:13});
      /* panneau danger */
      ctx.fillStyle = P.amber; ctx.beginPath(); ctx.moveTo(fx, 112); ctx.lineTo(fx - 22, 150); ctx.lineTo(fx + 22, 150); ctx.closePath(); ctx.fill(); S.draw.text(c, "!", fx, 138, {size:18, color:"#fff"});
      /* seau de base qui verse */
      var tilt = (v.value > 0 ? 1 : 0) * 0.62, bx = W * 0.74, by = 138;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-tilt);
      ctx.beginPath(); ctx.moveTo(-34, -30); ctx.lineTo(34, -30); ctx.lineTo(26, 40); ctx.lineTo(-26, 40); ctx.closePath(); ctx.fillStyle = "#e6ecf3"; ctx.fill(); ctx.strokeStyle = "#6b7889"; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = P.acc; ctx.fillRect(-30, -10, 58, 14); ctx.restore();
      S.draw.text(c, C4.uni(d.ba[0]), bx, by + 5, {size:12.5, color:"#fff"});
      if (tilt > .1){ var th = -tilt, p0 = [bx + (-34) * Math.cos(th) - (-30) * Math.sin(th), by + (-34) * Math.sin(th) + (-30) * Math.cos(th)], p2 = [fx + rx * .45, fy - 4], p1 = [p0[0] - 30, p0[1] + 10]; ctx.save(); ctx.strokeStyle = S.draw.tint(P.acc, .7); ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); for (var t = 0; t <= 1; t += .05){ var q = C4.bez(p0, p1, p2, t); t ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); ctx.restore(); }
      /* barres de moles */
      var nHb = d.nA * d.n, nOH = shown * nHb;
      C4.t(c, "H⁺ à neutraliser", 12, 290, {align:"left", size:11.5, color:P.red}); C4.t(c, "OH⁻ / base versée", 12, 310, {align:"left", size:11.5, color:P.acc});
      ctx.fillStyle = "#e4e9f0"; ctx.fillRect(W * .46, 285, W * .5, 10); ctx.fillRect(W * .46, 305, W * .5, 10);
      ctx.fillStyle = P.red; ctx.fillRect(W * .46, 285, W * .5 * Math.max(0, 1 - Math.min(1, shown)), 10); ctx.fillStyle = state === 2 ? P.violet : P.acc; ctx.fillRect(W * .46, 305, W * .5 * Math.min(1, shown), 10);
      var mDone = d.mB * shown;
      ro.set(0, S.fmt(d.nA, 1) + " mol"); ro.set(1, S.fmt(d.mB, 2) + " kg"); ro.set(2, S.fmt(mDone, 2) + " kg"); ro.set(3, ["acide restant", "neutralisé", "base en excès"][state]);
      nt.set(state === 1 ? "✅ Neutralisation exacte : tout l'acide a réagi, il ne reste ni acide ni base." : state === 0 ? "Il reste " + S.fmt(d.nA * (1 - f), 1) + " mol d'acide non neutralisé." : "Excès de base : " + S.fmt(d.nB * (f - 1), 1) + " mol de base en trop. Mieux vaut doser que verser trop.", state === 1 ? "ok" : "warn");
    });
    k.loop(function(){ if (!B_anim()) return; k.redraw(); }).play();
    function B_anim(){ return b.value === "2"; }
  }
});
