/* Chapitre 1 · Structure électronique et schéma de Lewis */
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
/* ---- aides graphiques communes à tout le cours (chargées avec le chapitre 1 sur chaque page) ---- */
C5.shade = function(col, k){   /* k > 0 : éclaircit ; k < 0 : fonce */
  var m = /^#([0-9a-f]{6})$/i.exec(col), r, g, b, t = k > 0 ? 255 : 0, a = Math.abs(k);
  if (m){ r = parseInt(m[1].slice(0, 2), 16); g = parseInt(m[1].slice(2, 4), 16); b = parseInt(m[1].slice(4, 6), 16); }
  else if ((m = /rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(col))){ r = +m[1]; g = +m[2]; b = +m[3]; }
  else return col;
  return "rgb(" + Math.round(r + (t - r) * a) + "," + Math.round(g + (t - g) * a) + "," + Math.round(b + (t - b) * a) + ")";
};
C5.CPK = {H: "#f4f6fa", C: "#59636f", N: "#4f7be0", O: "#e8594a", F: "#86d06f", Cl: "#3fb878", S: "#e8c63a", P: "#f09a3a", B: "#eba98a", Be: "#a8d86a", X: "#f3c987", A: "#bfe0cf", Na: "#9b7be6", Xe: "#8fd3e0", Br: "#b5523b", I: "#8a5cc4"};
/* sphère ombrée avec étiquette facultative */
C5.atom = function(c, x, y, r, col, label, tcol){
  var S = window.SFA, ctx = c.ctx;
  if (!(r > 0) || !isFinite(x) || !isFinite(y)) return;
  ctx.save();
  var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r);
  g.addColorStop(0, C5.shade(col, 0.6)); g.addColorStop(0.55, col); g.addColorStop(1, C5.shade(col, -0.2));
  ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = "rgba(15,27,45,.38)"; ctx.lineWidth = r > 5 ? 1.1 : 0.7; ctx.stroke();
  ctx.restore();
  if (label) S.draw.text(c, label, x, y, {size: r > 14 ? 14 : 12, color: tcol || "#0f1b2d"});
};
C5.rng = function(seed){ var s = seed; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; };
C5.rot = function(v, yaw, pitch){
  var x1 = v[0] * Math.cos(yaw) + v[2] * Math.sin(yaw), z1 = -v[0] * Math.sin(yaw) + v[2] * Math.cos(yaw);
  var y2 = v[1] * Math.cos(pitch) - z1 * Math.sin(pitch), z2 = v[1] * Math.sin(pitch) + z1 * Math.cos(pitch);
  return [x1, y2, z2];
};
C5.drag3d = function(c, st){   /* le pointeur fait tourner la molécule ; st = {yaw, pitch} */
  var last = null;
  c.pointer(function(type, p){
    if (type === "down"){ last = p; st.dragging = true; }
    else if (type === "drag" && last){ st.yaw += (p.x - last.x) * 0.012; st.pitch = Math.max(-1.4, Math.min(1.4, st.pitch + (p.y - last.y) * 0.012)); last = p; st.dirty = true; }
    else if (type === "up"){ last = null; st.dragging = false; }
  });
};
/* projection perspective : renvoie [x, y, échelle] */
C5.proj = function(v, cx, cy, R, persp){ var s = 1 / (1 - (persp == null ? 0.12 : persp) * v[2]); return [cx + R * v[0] * s, cy - R * v[1] * s, s]; };
/* fond de scène doux (paillasse) : dégradé léger */
C5.bench = function(c, y){
  var ctx = c.ctx, g = ctx.createLinearGradient(0, y, 0, c.H); g.addColorStop(0, "#e9edf3"); g.addColorStop(1, "#f6f8fb");
  ctx.save(); ctx.fillStyle = g; ctx.fillRect(0, y, c.W, c.H - y); ctx.fillStyle = "#d3dae4"; ctx.fillRect(0, y, c.W, 2); ctx.restore();
};
/* bécher : contour de verre + liquide (niveau 0..1) ; renvoie {x, y, w, h, top} */
C5.beaker = function(c, x, y, w, h, fill, level, opt){
  opt = opt || {}; var ctx = c.ctx, S = window.SFA, top = y + h * (1 - level);
  ctx.save();
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (opt.taper || 0), y + h); ctx.lineTo(x + w - (opt.taper || 0), y + h); ctx.lineTo(x + w, y); ctx.closePath();
  ctx.fillStyle = "rgba(230,240,250,.35)"; ctx.fill(); ctx.clip();
  if (level > 0){ var g = ctx.createLinearGradient(0, top, 0, y + h); g.addColorStop(0, C5.shade(fill, 0.25)); g.addColorStop(1, fill); ctx.fillStyle = g; ctx.fillRect(x - 2, top, w + 4, y + h - top + 2);
    ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(x - 2, top, w + 4, 2); }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = "#51627a"; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x - 3, y); ctx.lineTo(x, y); ctx.lineTo(x + (opt.taper || 0), y + h); ctx.lineTo(x + w - (opt.taper || 0), y + h); ctx.lineTo(x + w, y); ctx.lineTo(x + w + 3, y); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + 7, y + 8); ctx.lineTo(x + 7 + (opt.taper || 0) * 0.9, y + h - 10); ctx.stroke();
  ctx.restore();
  return {x: x, y: y, w: w, h: h, top: top};
};
/* flamme (goutte) : trace le chemin, à remplir ensuite */
C5.flame = function(ctx, cx, base, h, w, wob){
  ctx.beginPath(); ctx.moveTo(cx - w, base);
  ctx.bezierCurveTo(cx - w * 1.15, base - h * 0.4, cx - w * 0.45 + wob * 0.5, base - h * 0.78, cx + wob, base - h);
  ctx.bezierCurveTo(cx + w * 0.45 + wob * 0.5, base - h * 0.78, cx + w * 1.15, base - h * 0.4, cx + w, base); ctx.closePath();
};
/* thermomètre vertical : bulbe en bas, colonne rouge jusqu'à T (échelle Tmin..Tmax) */
C5.thermo = function(c, x, y, h, T, Tmin, Tmax, label){
  var ctx = c.ctx, f = Math.max(0, Math.min(1, (T - Tmin) / (Tmax - Tmin)));
  ctx.save(); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.strokeStyle = "#51627a"; ctx.lineWidth = 1.6;
  window.SFA.draw.rrect(c, x - 5, y, 10, h, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#d8402e"; ctx.fillRect(x - 2, y + h - 4 - f * (h - 12), 4, f * (h - 12) + 6);
  ctx.beginPath(); ctx.arc(x, y + h + 4, 8, 0, 2 * Math.PI); ctx.fillStyle = "#d8402e"; ctx.fill(); ctx.strokeStyle = "#51627a"; ctx.stroke();
  ctx.restore();
  if (label) window.SFA.draw.label(c, label, x + 14, y + h - f * (h - 12) - 2, {color: "#c0321d", size: 12, align: "left"});
};
/* enceinte de gaz : espèces [{n, mol:[[dx,dy,r,couleur],…], r}] ; les particules gardent leur identité quand n varie */
C5.gasbox = function(c, x, y, w, h, spec, t, opt){
  var ctx = c.ctx, S = window.SFA; opt = opt || {};
  ctx.save(); S.draw.rrect(c, x, y, w, h, 10); ctx.fillStyle = opt.fill || "#f6f9fc"; ctx.fill(); ctx.clip();
  spec.forEach(function(sp, si){
    var n = Math.round(sp.n), i;
    for (i = 0; i < n; i++){
      var r1 = (i * 0.6180339 + si * 0.37) % 1, r2 = (i * 0.7548776 + si * 0.21 + 0.3) % 1, ph = i * 1.7 + si * 2.3, a = t * (0.5 + (i % 3) * 0.2) + ph;
      var px = x + 14 + ((r1 + Math.sin(t * 0.6 + ph) * 0.05 + 1) % 1) * (w - 28), py = y + 14 + ((r2 + Math.cos(t * 0.5 + ph) * 0.05 + 1) % 1) * (h - 28), cs = Math.cos(a), sn = Math.sin(a);
      if (sp.mol) sp.mol.forEach(function(m){ C5.atom(c, px + m[0] * cs - m[1] * sn, py + m[0] * sn + m[1] * cs, m[2], m[3], ""); });
      else C5.atom(c, px, py, sp.r || 6, sp.col, "");
    }
  });
  ctx.restore(); ctx.save(); S.draw.rrect(c, x, y, w, h, 10); ctx.strokeStyle = "#51627a"; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
};
C5.rgb = function(nm){   /* longueur d'onde (nm) → couleur approximative */
  var r = 0, g = 0, b = 0, f;
  if (nm >= 380 && nm < 440){ r = -(nm - 440) / 60; b = 1; }
  else if (nm < 490){ g = (nm - 440) / 50; b = 1; }
  else if (nm < 510){ g = 1; b = -(nm - 510) / 20; }
  else if (nm < 580){ r = (nm - 510) / 70; g = 1; }
  else if (nm < 645){ r = 1; g = -(nm - 645) / 65; }
  else if (nm <= 780){ r = 1; }
  else return null;
  f = nm < 420 ? 0.3 + 0.7 * (nm - 380) / 40 : nm > 700 ? 0.3 + 0.7 * (780 - nm) / 80 : 1;
  return "rgb(" + Math.round(255 * r * f) + "," + Math.round(255 * g * f) + "," + Math.round(255 * b * f) + ")";
};
C5.SYM = ["H","He","Li","Be","B","C","N","O","F","Ne","Na","Mg","Al","Si","P","S","Cl","Ar","K","Ca","Sc","Ti","V","Cr","Mn","Fe","Co","Ni","Cu","Zn","Ga","Ge","As","Se","Br","Kr"];
C5.NOM = ["hydrogène","hélium","lithium","béryllium","bore","carbone","azote","oxygène","fluor","néon","sodium","magnésium","aluminium","silicium","phosphore","soufre","chlore","argon","potassium","calcium","scandium","titane","vanadium","chrome","manganèse","fer","cobalt","nickel","cuivre","zinc","gallium","germanium","arsenic","sélénium","brome","krypton"];

/* ---------- remplissage des sous-couches, électron par électron (refonte lot J, 25/12/2026 : schéma 2D animé) ---------- */
SFA.sim({
  id: "c5-c01-remplissage", ch: "c01", tag: "Classique",
  titre: "Remplir les sous-couches, électron par électron",
  resume: "Les électrons arrivent un par un dans les cases : 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p. Les couches de l'atome se remplissent et la configuration électronique s'écrit en grand.",
  but: "Regarde les électrons arriver un par un : chacun prend la place libre la plus basse en énergie, et l'atome se remplit couche après couche. Arrête la démo avec le curseur Z, ou clique sur une case pour la remplir (ou la vider). Relève la configuration, la période et le nombre d'électrons de valence.",
  aRetenir: "Ordre de remplissage : 1s 2s 2p 3s 3p 4s 3d 4p. Une case accueille au plus 2 électrons (de spins opposés, ↑↓) : une sous-couche s en accueille 2, p 6, d 10. Dans une sous-couche, les électrons occupent d'abord chacun une case, puis s'apparient. Les électrons de valence sont ceux de la couche de plus grand n ; la période est ce plus grand n.",
  piege: "La sous-couche 4s se remplit AVANT la 3d (règle de Klechkowski) : au moment du remplissage, elle est un peu plus basse en énergie. Le chrome (Z = 24) et le cuivre (Z = 29) sont des exceptions : 4s¹ 3d⁵ et 4s¹ 3d¹⁰.",
  build: function(k, S){
    var D = LABC, c = k.canvas(580, {studio:true});
    D.adapt(c, function(w){ return w < 420 ? 560 : 590; });
    var ORDER = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [3, 2], [4, 1]], LET = "spd", CAP = [2, 6, 10];
    var EN = [0, 1.55, 2.2, 3.35, 3.9, 4.85, 5.25, 5.9];   /* énergies schématiques (pas à l'échelle) : seul l'ordre compte */
    var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
    function sup(n){ return String(n).split("").map(function(d){ return SUP[+d]; }).join(""); }
    function fill(Z){ var left = Z, e = ORDER.map(function(o){ var v = Math.min(left, CAP[o[1]]); left -= v; return v; });
      if (Z === 24){ e[5] = 1; e[6] = 5; } if (Z === 29){ e[5] = 1; e[6] = 10; } return e; }
    function occ(e, i, j, s){ var nb = 2 * ORDER[i][1] + 1; return s ? e[i] > nb + j : e[i] > j; }
    function noble(Z){ return Z === 2 || Z === 10 || Z === 18 || Z === 36; }
    var zs = k.slider("Numéro atomique Z", 1, 36, 1, 1, "", function(v){ demo.stop(); setZ(v, v === st.Z + 1); });
    var demo = D.demo(k, function(){ setZ(1, true); st.hold = 0; });
    var ro = k.readouts(["Élément", "Configuration électronique", "Période", "Électrons de valence"]);
    var nt = k.note("", "");
    var st = {Z:1, pz:0, prev:fill(0), fly:0, hold:0, T:0}, G = {boxes:[]};
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    /* rythme de la démo : 0,6 s par électron en périodes 1 et 2, plus vite ensuite ; pauses aux gaz nobles, à 4s (Z = 19) et aux exceptions */
    function per(Z){ return Z <= 10 ? 0.6 : Z <= 18 ? 0.5 : 0.4; }
    function pause(Z){ return Z === 36 ? 2.5 : Z === 19 || Z === 24 ? 1.5 : noble(Z) || Z === 29 ? 1.0 : 0; }
    function setZ(z, anim){ z = D.clamp(Math.round(z), 1, 36); st.pz = anim ? z - 1 : z; st.prev = fill(st.pz); st.Z = z; st.fly = anim ? 0 : 1; st.hold = 0; zs.set(z); }
    c.pointer(function(type, p){
      var hit = null; G.boxes.forEach(function(b){ if (p.x >= b.x - 2 && p.x <= b.x + b.w + 2 && p.y >= b.y - 4 && p.y <= b.y + b.h + 4) hit = b; });
      if (type === "move"){ c.cv.style.cursor = hit ? "pointer" : "default"; return; }
      if (type !== "down" || !hit) return;
      demo.stop();
      var before = 0, q; for (q = 0; q < hit.i; q++) before += CAP[ORDER[q][1]];
      var nb = 2 * ORDER[hit.i][1] + 1, e = fill(st.Z)[hit.i], up = before + hit.j + 1, dn = before + nb + hit.j + 1;
      var tgt = e > nb + hit.j ? up - 1 : e > hit.j ? dn : up;
      tgt = D.clamp(tgt, 1, 36); setZ(tgt, tgt === st.Z + 1); render();
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, landed = st.fly >= 1, Zd = landed ? st.Z : Math.max(st.pz, 0), e = fill(st.Z), ed = fill(Zd), i, j, s;
      /* tout ce qui se lit (bandeau, tuile, atome, lectures) suit l'électron POSÉ : Zd */
      var nmax = 0; ORDER.forEach(function(o, q){ if (ed[q] > 0) nmax = Math.max(nmax, o[0]); });
      var val = 0; ORDER.forEach(function(o, q){ if (o[0] === nmax) val += ed[q]; });
      c.clear(); D.paper(ctx, W, H);
      /* ---- carte du haut : la configuration en grand, la tuile de l'élément à droite ---- */
      var hh = 74; D.card(ctx, 10, 10, W - 20, hh);
      var tw2 = 62, th = 58, tx = W - 20 - tw2, ty = 10 + (hh - th) / 2;
      if (Zd > 0){
        D.card(ctx, tx, ty, tw2, th, {r:8, fill:"#f3f6fa"});
        D.T(ctx, String(Zd), tx + 6, ty + 10, {s:11, w:700, a:"left", c:D.MUT});
        D.T(ctx, C5.SYM[Zd - 1], tx + tw2 / 2, ty + 31, {s:24, w:800, c:D.INK});
        var nm = C5.NOM[Zd - 1], nfs = 11; while (nfs > 11 && D.tw(ctx, nm, nfs, 700) > tw2 - 4) nfs -= 0.5;
        if (D.tw(ctx, nm, 11, 700) > tw2 + 10) nm = nm.slice(0, 7) + ".";
        D.T(ctx, nm, tx + tw2 / 2, ty + th - 10, {s:11, w:700, c:D.MUT});
      }
      var terms = []; ORDER.forEach(function(o, q){ if (ed[q] > 0) terms.push({t:o[0] + LET[o[1]] + sup(ed[q]), v:o[0] === nmax, nw:landed && st.hold < 0.6 && ed[q] !== fill(Math.max(0, st.Z - 1))[q] && st.Z === Zd}); });
      var fs = mob ? 23 : 27, gap = 0.32, room = W - 52 - tw2 - 8;
      function tw(f){ var w = 0; terms.forEach(function(tm){ w += D.tw(ctx, tm.t, f, 800); }); return w + (terms.length - 1) * f * gap; }
      while (fs > 13 && tw(fs) > room) fs -= 0.5;
      var x = 26; if (!terms.length) D.T(ctx, "aucun électron", x, 10 + hh * 0.4, {s:fs, w:800, a:"left", c:D.MUT});
      terms.forEach(function(tm){ x += D.T(ctx, tm.t, x, 10 + hh * 0.4, {s:fs, w:800, a:"left", c:tm.nw ? D.ORANGE : tm.v ? D.RED : D.INK}) + fs * gap; });
      var ss = mob ? 12 : 13, small = Zd ? "Z = " + Zd + " · période " + nmax + " · " + val + " électron" + (val > 1 ? "s" : "") + " de valence" : "les électrons arrivent un par un";
      if (D.tw(ctx, small, ss, 600) > room) small = "période " + nmax + " · " + val + " e⁻ de valence";
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* ---- carte principale : diagramme d'énergie des sous-couches ---- */
      var cy0 = 10 + hh + 10, chh = H - cy0 - 10, cx0 = 10, cw = W - 20; D.card(ctx, cx0, cy0, cw, chh);
      var bs = D.clamp((cw - 48 - 72 - 10) / 9, 20, 36), lg = 36, tot = 48 + bs + lg + 3 * bs + lg + 5 * bs + 10, shift = Math.max(0, (cw - tot) * 0.3);
      var gx = [cx0 + 48 + shift]; gx[1] = gx[0] + bs + lg; gx[2] = gx[1] + 3 * bs + lg;
      var yb = cy0 + chh - 30 - bs / 2, ky = (chh - 30 - bs / 2 - 26 - bs / 2) / EN[7];
      function rowY(q){ return yb - EN[q] * ky; }
      /* axe des énergies */
      var axX = cx0 + 16; D.arrow(ctx, axX, yb + bs / 2 + 4, axX, rowY(7) - bs / 2 - 6, D.MUT, 1.6, 8);
      ctx.save(); ctx.translate(axX - 1, (yb + rowY(5)) / 2); ctx.rotate(-Math.PI / 2); D.T(ctx, "énergie", 0, -8, {s:11, w:700, c:D.MUT}); ctx.restore();
      /* cases : les vides sont éclaircies */
      G.boxes = []; var pos = {}, blink = Zd === 19 ? 0.5 + 0.5 * Math.sin(st.T * 9) : 0;
      ORDER.forEach(function(o, q){
        var nb = 2 * o[1] + 1, y = rowY(q), x0 = gx[o[1]], vq = o[0] === nmax && ed[q] > 0, tgt = e[q] > ed[q];
        D.T(ctx, o[0] + LET[o[1]], x0 - 7, y, {s:mob ? 13 : 14, w:800, a:"right", c:vq ? D.RED : ed[q] > 0 || tgt ? D.INK : D.MUT});
        for (j = 0; j < nb; j++){
          var bx = x0 + j * bs, by = y - bs / 2, full = ed[q] > j;
          ctx.save(); if (!full && !tgt) ctx.globalAlpha = 0.5; D.rr(ctx, bx + 1, by, bs - 2, bs, 4); ctx.fillStyle = full ? (vq ? "#fbeceb" : "#e9f1fa") : "#ffffff"; ctx.fill();
          ctx.strokeStyle = vq ? "rgba(200,55,45,.6)" : full ? "rgba(26,95,168,.45)" : "#c9d1dc"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore();
          if (q === 5 && blink > 0){ ctx.save(); ctx.globalAlpha = blink; ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 3; D.rr(ctx, bx - 2, by - 3, bs + 4, bs + 6, 6); ctx.stroke(); ctx.restore(); }
          G.boxes.push({i:q, j:j, x:bx, y:by, w:bs, h:bs});
          pos[q + "-" + j + "-0"] = [bx + bs * 0.32, y]; pos[q + "-" + j + "-1"] = [bx + bs * 0.68, y];
        }
        if (ed[q] > 0) D.T(ctx, ed[q] + " e⁻", x0 + nb * bs / 2, y + bs / 2 + 9, {s:11, w:700, c:D.MUT});
      });
      /* flèches (électrons) en place ; l'électron qui arrive vole depuis le coin haut droit */
      var ent = [cx0 + cw - 24, cy0 + 26], fl = D.ease(st.fly), flying = [];
      function spin(x, y, sDn, col, a, sc){ var L = bs * 0.34 * (sc || 1); ctx.save(); ctx.globalAlpha = a; if (sDn) D.arrow(ctx, x, y - L, x, y + L, col, 2.4, Math.max(6, bs * 0.24)); else D.arrow(ctx, x, y + L, x, y - L, col, 2.4, Math.max(6, bs * 0.24)); ctx.restore(); }
      ORDER.forEach(function(o, q){ var nb = 2 * o[1] + 1, col = o[0] === nmax ? D.RED : D.BLUE;
        for (j = 0; j < nb; j++) for (s = 0; s < 2; s++){
          var now = occ(e, q, j, s), was = occ(st.prev, q, j, s), p = pos[q + "-" + j + "-" + s];
          if (now && (was || landed)) spin(p[0], p[1], s, col, 1);
          else if (now) flying.push([p, s, col]);
          else if (was && !landed) spin(p[0], p[1], s, col, 1 - fl);
        } });
      var waiting = demo.on && landed && st.Z < 36;
      if (!landed || waiting){
        D.T(ctx, "électron suivant", cx0 + cw - 10, ent[1] + 24, {s:11, w:700, a:"right", c:D.ORANGE});
        if (waiting){ D.glow(ctx, ent[0], ent[1], bs * 0.8, "#f2b61f", 0.45 + 0.15 * Math.sin(st.T * 6)); spin(ent[0], ent[1], 0, D.ORANGE, 1, 1.2); }
        flying.forEach(function(f){ var p = f[0], mx = (ent[0] + p[0]) / 2, my = Math.min(ent[1], p[1]) - 36;
          var u = fl, x1 = (1 - u) * (1 - u) * ent[0] + 2 * (1 - u) * u * mx + u * u * p[0], y1 = (1 - u) * (1 - u) * ent[1] + 2 * (1 - u) * u * my + u * u * p[1];
          D.glow(ctx, x1, y1, bs * 0.7, "#f2b61f", 0.55 * (1 - u * 0.6)); spin(x1, y1, f[1], u > 0.85 ? f[2] : D.ORANGE, 1, 1 + 0.25 * (1 - u)); });
      }
      /* étiquettes des moments clés : 4s avant 3d, exceptions Cr et Cu */
      if (Zd >= 19 && Zd <= 21) D.tag(ctx, "4s AVANT 3d", gx[0] + bs + 12, rowY(5), {s:14, a:"left", c:D.ORANGE});
      if (Zd === 24 || Zd === 29) D.tag(ctx, "exception : 4s¹ 3d" + (Zd === 24 ? "⁵" : "¹⁰"), gx[2] - 32, rowY(6), {s:mob ? 13 : 14, a:"right", c:D.RED});
      /* ---- l'atome : couches n = 1 à 4 ---- */
      var dTop = rowY(6) + bs / 2 + 26, dBot = cy0 + chh - 26, zL = gx[1] + 3 * bs + 6, zR = cx0 + cw - 8, acx = (zL + zR) / 2, R = Math.min((zR - zL) / 2, (dBot - dTop) / 2, 135), acy = dTop + (dBot - dTop) / 2;
      var shell = [0, 0, 0, 0, 0]; ORDER.forEach(function(o, q){ shell[o[0]] += ed[q]; });
      for (var n = 1; n <= 4; n++){ var rn = R * (0.3 + 0.233 * (n - 1)), on = shell[n] > 0;
        ctx.save(); ctx.strokeStyle = n === nmax ? "rgba(200,55,45,.55)" : on ? "rgba(26,95,168,.4)" : "rgba(95,107,122,.22)"; ctx.lineWidth = n === nmax ? 1.8 : 1.2; if (!on) ctx.setLineDash([3, 4]);
        ctx.beginPath(); ctx.arc(acx, acy, rn, 0, 6.2832); ctx.stroke(); ctx.restore();
        var ne = shell[n];
        for (j = 0; j < ne; j++){ var an = -Math.PI / 2 + j / ne * 6.2832 + st.T * 0.25 / n; D.ball(ctx, acx + Math.cos(an) * rn, acy + Math.sin(an) * rn, mob ? 3.6 : 4.3, n === nmax ? D.RED : D.BLUE); }
      }
      D.ball(ctx, acx, acy, Math.max(16, R * 0.18), "#e0a63a"); if (Zd > 0) D.raw(ctx, function(){ D.T(ctx, "+" + Zd, acx, acy + 0.5, {s:14, w:800, c:"#3a2a05"}); });
      if (Zd > 0){ var lab = "couche n = " + nmax + " : " + val + " e⁻ de valence", lw = D.tw(ctx, lab, 14, 800);
        D.T(ctx, lab, D.clamp(acx, cx0 + 10 + lw / 2, cx0 + cw - 10 - lw / 2), cy0 + chh - 14, {s:14, w:800, c:D.RED}); }
      /* ---- lectures ---- */
      if (Zd > 0){
        ro.set(0, C5.SYM[Zd - 1] + " · " + C5.NOM[Zd - 1] + " (Z = " + Zd + ")");
        ro.set(1, terms.map(function(tm){ return tm.t.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/, function(m){ return "<sup>" + m.split("").map(function(ch){ return SUP.indexOf(ch); }).join("") + "</sup>"; }); }).join(" "));
        ro.set(2, nmax); ro.set(3, val);
        if (Zd === 24 || Zd === 29) nt.set("<b>Exception.</b> Une sous-couche d à moitié pleine (d⁵) ou pleine (d¹⁰) est particulièrement stable : un électron passe de 4s vers 3d.", "warn");
        else if (Zd >= 19 && Zd <= 20) nt.set("La sous-couche 4s se remplit AVANT la 3d : c'est la règle de Klechkowski.", "warn");
        else if (noble(Zd)) nt.set("Gaz noble : sa couche de valence est saturée (" + (Zd === 2 ? "duet 1s²" : "octet s² p⁶") + "). Il est très peu réactif.", "ok");
        else nt.set("Chaque électron prend la place libre la plus basse en énergie. En rouge : la couche externe, qui porte les " + val + " électron" + (val > 1 ? "s" : "") + " de valence.", "");
      }
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = rt(); st.T += dt;
      if (st.fly < 1) st.fly = Math.min(1, st.fly + dt / (per(st.Z) * 0.7));
      else if (demo.on){ st.hold += dt; if (st.hold > per(st.Z) * 0.3 + pause(st.Z)) setZ(st.Z >= 36 ? 1 : st.Z + 1, true); }
      render();
    });
    lp.play();
  }
});

/* ---------- spectre d'émission de l'hydrogène : tube à décharge, niveaux, raies (refonte lot J, 25/12/2026 : labo épuré + schéma 2D) ---------- */
SFA.sim({
  id: "c5-c01-spectre", ch: "c01", tag: "Graphe",
  titre: "Spectre d'émission de l'hydrogène",
  resume: "Dans un tube à décharge, les atomes d'hydrogène excités par les chocs redescendent de niveau : chaque saut émet un photon d'énergie précise, donc une raie de couleur précise dans le spectre.",
  but: "Regarde l'électron monter depuis le niveau n = 1, le plus bas (choc dans le tube), puis redescendre : le photon émis part vers le spectre et y allume une raie. Choisis le niveau d'arrivée (série) puis le niveau de départ n<sub>i</sub> (curseur, ou clique sur un niveau du schéma). Lis l'énergie du photon et sa longueur d'onde.",
  aRetenir: "Les niveaux d'énergie de l'atome sont quantifiés : E(n) = −13,6 eV / n² pour l'hydrogène. Quand l'électron descend du niveau n<sub>i</sub> au niveau n<sub>f</sub>, l'atome émet un photon d'énergie ΔE = E(n<sub>i</sub>) − E(n<sub>f</sub>) = h·ν, de longueur d'onde λ = h·c / ΔE (λ en nm = 1 240 / ΔE en eV). Les raies de la série de Balmer (arrivée n = 2) sont dans le visible : 656, 486, 434 et 410 nm.",
  piege: "Il y a des raies et pas un arc-en-ciel continu : seules certaines différences d'énergie existent, parce que les niveaux sont quantifiés. Plus le saut est grand, plus le photon est énergétique et plus λ est petite (bleu, violet, puis ultraviolet). Et l'électron doit descendre : il faut n<sub>i</sub> > n<sub>f</sub> pour émettre.",
  build: function(k, S){
    var D = LABC, c = k.canvas(600, {studio:true});
    D.adapt(c, function(w){ return w < 420 ? 600 : 620; });
    var nf = k.seg("Niveau d'arrivée n<sub>f</sub>", [[1, "1 (UV)"], [2, "2 (visible)"], [3, "3 (IR)"]], 2, function(){ demo.stop(); var f = +nf.value; if (ni.value <= f) ni.set(f + 1); go(+ni.value, f); });
    var ni = k.slider("Niveau de départ n<sub>i</sub>", 2, 6, 1, 3, "", function(v){ demo.stop(); var f = +nf.value; if (v <= f){ nf.set(v - 1 >= 1 ? Math.min(3, v - 1) : 1); } go(+ni.value, +nf.value); });
    var demo = D.demo(k, function(){ st.lines = {}; st.shown = null; st.di = 0; var s0 = SEQ[0]; go(s0[0], s0[1]); });
    k.button("Effacer le spectre", function(){ demo.stop(); st.lines = {}; go(st.a, st.b); });
    var ro = k.readouts(["Énergie du photon ΔE", "Longueur d'onde λ", "Domaine", "Série"]);
    var nt = k.note("", "");
    var SEQ = [[3, 2], [4, 2], [5, 2], [6, 2], [2, 1], [4, 3]];
    function E(n){ return -13.6 / (n * n); }
    function lam(a, b){ return 1240 / (13.6 * (1 / (b * b) - 1 / (a * a))); }
    function dom(l){ return l < 380 ? "ultraviolet" : l > 780 ? "infrarouge" : "visible"; }
    function colName(l){ return l < 425 ? "violet" : l < 450 ? "bleu-violet" : l < 480 ? "bleu" : l < 500 ? "bleu-vert" : l < 565 ? "vert" : l < 590 ? "jaune" : l < 625 ? "orange" : "rouge"; }
    function serie(f){ return f === 1 ? "Lyman" : f === 2 ? "Balmer" : "Paschen"; }
    function f2(v){ return (v < 0 ? "−" : "") + Math.abs(v).toFixed(2).replace(".", ","); }
    function lcol(l){ return l < 380 || l > 780 ? "#9aa6b5" : C5.rgb(l); }   /* hors du visible : gris, aucune couleur */
    var st = {a:3, b:2, t:0, T:0, lines:{}, di:0, shown:null}, G = {};
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    function go(a, b){ st.a = a; st.b = b; st.t = 0; st.rep = false; ni.set(a); nf.set(b); }
    c.pointer(function(type, p){
      var near = null, bd = 12; if (G.lv) G.lv.forEach(function(l){ var d = Math.abs(l.y - p.y); if (d < bd && p.x > G.lx0 - 40 && p.x < G.lx1 + 70){ bd = d; near = l.n; } });
      if (type === "move"){ c.cv.style.cursor = near ? "pointer" : "default"; return; }
      if (type !== "down" || !near) return;
      demo.stop(); var f = +nf.value;
      if (near > f) go(near, f); else if (near <= 3){ go(st.a > near ? st.a : near + 1, near); }
    });
    /* abscisse dans le spectre : UV et IR comprimés, visible au large */
    function sx(l, x0, x1){ var w = x1 - x0, a = 0.17, b = 0.83;
      if (l < 380) return x0 + w * a * D.clamp((Math.log(l) - Math.log(88)) / (Math.log(380) - Math.log(88)), 0, 1);
      if (l <= 780) return x0 + w * (a + (b - a) * (l - 380) / 400);
      return x0 + w * (b + (1 - b) * D.clamp((Math.log(l) - Math.log(780)) / (Math.log(2000) - Math.log(780)), 0, 1)); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), a = st.a, b = st.b, ok = a > b, i;
      var L = ok ? lam(a, b) : 0, dE = ok ? 13.6 * (1 / (b * b) - 1 / (a * a)) : 0, t = st.t;
      var ph = {up:D.ease(D.clamp(t / 0.6, 0, 1)), dn:D.ease(D.clamp((t - 1.0) / 0.45, 0, 1)), fly:D.clamp((t - 1.0) / 1.2, 0, 1)};
      /* le bandeau décrit TOUJOURS la transition en cours ; λ reste « … » jusqu'à ce que sa raie s'allume */
      var lit = ok && (st.t >= 2.2 || st.rep), inv = L < 380 || L > 780;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var hh = 72; D.card(ctx, 10, 10, W - 20, hh);
      var big = !ok ? "pas d'émission" : lit ? "λ = " + S.fmt(L, 0) + " nm" : "λ = … nm", bs = mob ? 24 : 28;
      var bw = D.T(ctx, big, 26, 10 + hh * 0.4, {s:bs, w:800, a:"left", c:lit || !ok ? D.INK : D.MUT});
      if (ok){ var swx = 26 + bw + 18, swy = 10 + hh * 0.4;
        if (lit && !inv){ var swc = lcol(L); D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = swc; ctx.beginPath(); ctx.arc(swx, swy, 9, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }); }
        else if (lit){ ctx.save(); ctx.strokeStyle = "#9aa6b5"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(swx, swy, 8, 0, 6.2832); ctx.stroke(); ctx.restore(); D.T(ctx, "invisible", swx + 14, swy, {s:13, w:800, a:"left", c:D.MUT}); }
        var chip = "série de " + serie(b), endx = swx + (lit && inv ? 14 + D.tw(ctx, "invisible", 13, 800) : 12); if (endx + 16 + D.tagW(ctx, chip, {s:12}) < W - 24) D.tag(ctx, chip, W - 26, swy, {s:12, a:"right", c:D.BLUE}); }
      var small = !ok ? "n_i doit être plus grand que n_f" : "n = " + a + " → n = " + b + " · " + (lit ? "ΔE = " + f2(dE) + " eV · " + (L < 380 ? "ultraviolet (invisible)" : L > 780 ? "infrarouge (invisible)" : colName(L) + ", visible") : t < 1.0 ? "choc : l'électron monte de n = 1 à n = " + a : "l'électron redescend : un photon part");
      var ss = mob ? 12 : 13; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5;
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* ---- tube à décharge (rose-magenta, halo serré) ---- */
      var ty0 = 10 + hh + 10, th = mob ? 100 : 104, cx0 = 10, cw = W - 20; D.card(ctx, cx0, ty0, cw, th);
      var gw = mob ? 88 : 96, gx = cx0 + cw - gw - 12, gy = ty0 + 22, gh = 56;
      var tx0 = cx0 + 30, tx1 = gx - 30, tcy = ty0 + 56, tr = 13;
      var flash = ok && t > 1.0 && t < 1.8 ? 1 - (t - 1.0) / 0.8 : 0, gl = Math.min(1, 0.62 + 0.1 * Math.sin(st.T * 7) + 0.3 * flash);
      D.raw(ctx, function(){
        ctx.save(); ctx.shadowColor = "rgba(232,111,174," + (0.55 + 0.35 * flash) + ")"; ctx.shadowBlur = 12; D.rr(ctx, tx0 + 14, tcy - tr + 3, tx1 - tx0 - 28, 2 * tr - 6, tr - 3); ctx.fillStyle = "rgba(232,111,174," + gl.toFixed(3) + ")"; ctx.fill(); ctx.restore();
        ctx.save(); D.rr(ctx, tx0 + 14, tcy - tr + 3, tx1 - tx0 - 28, 2 * tr - 6, tr - 3); ctx.clip(); ctx.fillStyle = D.lin(ctx, 0, tcy - tr, 0, tcy + tr, [[0, "rgba(255,220,240,.0)"], [0.5, "rgba(255,225,242,.55)"], [1, "rgba(255,220,240,0)"]]); ctx.fillRect(tx0, tcy - tr, tx1 - tx0, 2 * tr); ctx.restore();
      });
      ctx.save(); D.rr(ctx, tx0, tcy - tr, tx1 - tx0, 2 * tr, tr); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.restore();
      D.line(ctx, [[tx0 + 18, tcy - tr + 4], [tx1 - 18, tcy - tr + 4]], dk ? "rgba(220,235,255,.18)" : "rgba(255,255,255,.95)", 2.2);
      [[tx0 + 7], [tx1 - 7]].forEach(function(e){ ctx.fillStyle = D.lin(ctx, e[0] - 4, 0, e[0] + 4, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); ctx.fillRect(e[0] - 3.5, tcy - 9, 7, 18); });
      D.line(ctx, [[tx0 + 7, tcy - 9], [tx0 + 7, ty0 + 14], [gx + 18, ty0 + 14], [gx + 18, gy]], "#c8372d", 2);
      D.line(ctx, [[tx1, tcy], [gx, tcy]], "#2b3442", 2);
      D.box(ctx, gx, gy, gw, gh, "#e9edf2", 8); D.lcd(ctx, gx + 8, gy + 8, gw - 16, 22, "5 kV", 13);
      D.T(ctx, "haute tension", gx + gw / 2, gy + gh - 12, {s:11, w:700, c:D.MUT});
      D.T(ctx, mob ? "tube à décharge (H₂)" : "tube à décharge : dihydrogène sous faible pression", tx0 + 18, ty0 + 29, {s:11, w:700, a:"left", c:D.MUT});
      var rx = (tx0 + tx1) / 2, ry = tcy + tr + 20;
      /* ---- spectre ---- */
      var sy0 = ty0 + th + 10, shh = 114; D.card(ctx, cx0, sy0, cw, shh);
      var x0 = cx0 + 16, x1 = cx0 + cw - 16, by = sy0 + 40, bh = 30;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, by, x1 - x0, bh, 4); ctx.fillStyle = "#0b0f17"; ctx.fill(); ctx.restore(); });
      var keys = Object.keys(st.lines);
      var labs = keys.map(function(kk){ return {l:st.lines[kk].l, x:sx(st.lines[kk].l, x0, x1), cur:ok && kk === a + "-" + b}; }).sort(function(p1, p2){ return p1.x - p2.x; }), lastX = [-1e9, -1e9], lfs = mob ? 11 : 12;
      labs.forEach(function(o){ var txt = S.fmt(o.l, 0), w = D.tagW(ctx, txt, {s:lfs}), xx = D.clamp(o.x, x0 + w / 2, x1 - w / 2), row = xx - w / 2 > lastX[0] + 2 ? 0 : xx - w / 2 > lastX[1] + 2 ? 1 : -1; o.row = row; o.txt = txt; o.tx = xx; o.w = w; if (row >= 0) lastX[row] = xx + w / 2; });
      /* la raie en cours garde toujours son étiquette, même si ses voisines prennent la place */
      labs.forEach(function(o){ if (!o.cur || o.row >= 0) return; o.row = 0; labs.forEach(function(q){ if (q !== o && q.row === 0 && Math.abs(q.tx - o.tx) < (q.w + o.w) / 2 + 2) q.row = -1; }); });
      labs.forEach(function(o){ if (o.row < 0) return; var yEnd = o.row === 1 ? by - 28 - lfs : by - 11 - lfs; ctx.save(); ctx.globalAlpha = 0.25; D.line(ctx, [[rx, ry], [D.lerp(rx, o.tx, (yEnd - ry) / Math.max(1, by - 11 - ry)), yEnd]], lcol(o.l), 1.4); ctx.restore(); });
      ctx.save(); ctx.fillStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.fillRect(rx - 13, ry - 3, 26, 5); ctx.restore();
      D.T(ctx, "réseau", rx + 19, ry, {s:11, w:700, a:"left", c:D.MUT});
      D.line(ctx, [[rx, tcy + tr], [rx, ry - 3]], dk ? "rgba(255,200,230,.5)" : "rgba(232,111,174,.55)", 2);
      D.raw(ctx, function(){
        for (i = b + 1; i <= 6; i++){ var lg = lam(i, b), xg = sx(lg, x0, x1); ctx.save(); ctx.globalAlpha = 0.22; ctx.strokeStyle = lcol(lg); ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(xg, by + 3); ctx.lineTo(xg, by + bh - 3); ctx.stroke(); ctx.restore(); }
        keys.forEach(function(kk){ var o = st.lines[kk], xx = sx(o.l, x0, x1), al = Math.min(1, o.age / 0.25), fl = Math.max(0, 1 - o.age / 0.7), col = lcol(o.l), inv = o.l < 380 || o.l > 780;
          ctx.save(); ctx.globalAlpha = al; if (!inv){ ctx.shadowColor = col; ctx.shadowBlur = 8 + 14 * fl; } ctx.strokeStyle = inv ? "rgba(255,255,255,.8)" : col; ctx.lineWidth = 2.8 + 2 * fl; if (inv) ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(xx, by + 2); ctx.lineTo(xx, by + bh - 2); ctx.stroke(); ctx.restore(); });
        if (!keys.length) D.T(ctx, "spectre d'émission", (x0 + x1) / 2, by + bh / 2, {s:11, w:700, c:"rgba(200,210,225,.6)"});
        [["UV", (x0 + sx(380, x0, x1)) / 2], ["IR", (sx(780, x0, x1) + x1) / 2]].forEach(function(z){ if (labs.some(function(o){ return Math.abs(o.x - z[1]) < 13; })) return; D.T(ctx, z[0], z[1], by + bh / 2, {s:11, w:800, c:"rgba(200,210,225,.55)"}); });
      });
      /* chaque raie allumée porte sa longueur d'onde (deux rangées si elles sont proches) */
      labs.forEach(function(o){ if (o.row < 0) return; D.tag(ctx, o.txt, o.tx, o.row ? by - 28 : by - 11, {s:lfs, c:o.cur ? D.INK : D.MUT}); if (o.row) D.line(ctx, [[o.x, by - 18], [o.x, by - 2]], "rgba(19,35,58,.25)", 1); });
      /* échelle des λ, avec « // » aux changements d'échelle */
      for (var lv = 380; lv < 780; lv += 4){ ctx.fillStyle = C5.rgb(lv + 2); ctx.fillRect(sx(lv, x0, x1), by + bh + 3, sx(lv + 4, x0, x1) - sx(lv, x0, x1) + 0.5, 5); }
      ctx.fillStyle = "rgba(95,107,122,.35)"; ctx.fillRect(x0, by + bh + 3, sx(380, x0, x1) - x0, 5); ctx.fillRect(sx(780, x0, x1), by + bh + 3, x1 - sx(780, x0, x1), 5);
      [380, 780].forEach(function(lb){ var xb = sx(lb, x0, x1); ctx.save(); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fillRect(xb - 4, by + bh + 1, 8, 9); ctx.restore(); D.line(ctx, [[xb - 5, by + bh + 10], [xb - 1, by + bh + 1]], D.MUT, 1.4); D.line(ctx, [[xb + 1, by + bh + 10], [xb + 5, by + bh + 1]], D.MUT, 1.4); });
      var ticks = mob ? [100, 380, 500, 600, 780, 1500] : [100, 200, 380, 450, 500, 550, 600, 650, 700, 780, 1000, 1500];
      ticks.forEach(function(tv){ var xt = sx(tv, x0, x1); D.T(ctx, String(tv), tv === 780 ? xt + 2 : xt, by + bh + 21, {s:11, w:700, a:tv === 780 ? "right" : "center", c:D.MUT}); });
      D.T(ctx, "λ (nm)", x1, by + bh + 34, {s:11, w:800, a:"right", c:D.INK});
      /* ---- niveaux d'énergie : à l'échelle de n = 2 à ∞, n = 1 sous une coupure ---- */
      var ly0 = sy0 + shh + 10, lh = H - ly0 - 10; D.card(ctx, cx0, ly0, cw, lh);
      var lx0 = cx0 + 64, lx1 = cx0 + cw - (mob ? 74 : 88), yInf = ly0 + 34, y2 = ly0 + lh - 62, y1 = ly0 + lh - 18; G.lx0 = lx0; G.lx1 = lx1;
      function Y(n){ return n === 0 ? yInf : n === 1 ? y1 : yInf + (-E(n)) / 3.4 * (y2 - yInf); }
      /* axe des énergies avec coupure */
      var axX = cx0 + 20; D.arrow(ctx, axX, y2 + 14, axX, yInf - 14, D.MUT, 1.5, 7); D.line(ctx, [[axX, y1 + 6], [axX, y2 + 24]], D.MUT, 1.5);
      D.line(ctx, [[axX - 6, y2 + 20], [axX + 6, y2 + 14]], D.MUT, 1.5); D.line(ctx, [[axX - 6, y2 + 28], [axX + 6, y2 + 22]], D.MUT, 1.5);
      ctx.save(); ctx.translate(axX - 9, (yInf + y2) / 2); ctx.rotate(-Math.PI / 2); D.T(ctx, "énergie (eV)", 0, 0, {s:11, w:700, c:D.MUT}); ctx.restore();
      if (!(ok && b === 1)) D.T(ctx, "coupure de l'axe", lx1, (y2 + y1) / 2, {s:11, w:700, a:"right", c:D.MUT});
      G.lv = []; var labL = {}, n, it2;
      for (n = 1; n <= 6; n++) labL[n] = Y(n);
      for (it2 = 0; it2 < 6; it2++) for (n = 2; n < 6; n++){ var g2 = labL[n] - labL[n + 1]; if (g2 < 13.5){ labL[n] += (13.5 - g2) / 2; labL[n + 1] -= (13.5 - g2) / 2; } }
      for (n = 1; n <= 6; n++){ var yy = Y(n), act = n === a || n === b; G.lv.push({n:n, y:yy});
        D.line(ctx, [[lx0, yy], [lx1, yy]], n === b ? D.GREEN : n === a ? D.INK : "#b4bfcc", act ? 2.6 : 1.6);
        var yl2 = labL[n];
        D.T(ctx, "n = " + n, lx0 - 8, yl2, {s:11, w:800, a:"right", c:act ? D.INK : D.MUT});
        D.T(ctx, f2(E(n)) + " eV", lx1 + 8, yl2, {s:11, w:700, a:"left", c:D.MUT}); }
      D.line(ctx, [[lx0, Y(0)], [lx1, Y(0)]], "#c9d1dc", 1.2, [4, 4]); D.T(ctx, "n → ∞ : 0 eV", lx0, Y(0) - 11, {s:11, w:700, a:"left", c:D.MUT});
      if (ok){
        var rX = sx(L, x0, x1), ax = D.clamp(rX - 60, lx0 + 104, Math.max(lx0 + 104, lx1 - 104)), side = rX >= ax ? 1 : -1, ya = Y(a), yb = Y(b), col = lcol(L), lc = (L < 380 || L > 780) ? (dk ? "#d6dcff" : "#6a5fb5") : col;
        var y0 = Y(1);   /* avant le choc, l'atome est dans son état de plus basse énergie, n = 1 (sous la coupure de l'axe) */
        if (t < 1.0){ var yu = D.lerp(y0, ya, ph.up); D.arrow(ctx, ax - 26, y0 - 4, ax - 26, Math.min(y0 - 6, yu + 2), "#9aa6b5", 1.6, 7, [4, 3]); if (t < 0.95 && ph.up > 0.1) D.tag(ctx, "choc : l'atome est excité", ax - 10, a === 2 ? (y0 + ya) / 2 : (y2 + ya) / 2, {s:11, a:"left", c:D.MUT}); }
        var ye = t < 1.0 ? D.lerp(y0, ya, ph.up) : D.lerp(ya, yb, ph.dn), xe = t < 1.0 ? ax - 26 : ax;
        /* studio : les teintes claires choisies ici (UV, IR) ne passent pas par la traduction de nuit */
        var paint = function(f){ if (dk && inv) D.raw(ctx, f); else f(); };
        if (t >= 1.0) paint(function(){ D.arrow(ctx, ax, ya + 4, ax, Math.max(ya + 6, ye), lc, 2.8, 9); });
        D.glow(ctx, xe, ye, 14, "#f2b61f", 0.5); D.ball(ctx, xe, ye, 6, "#f2b61f");
        /* photon : un seul trajet, du saut jusqu'à sa raie */
        if (t >= 1.0 && ph.fly < 1){
          var p0 = [ax + side * 30, (ya + yb) / 2], p1 = [sx(L, x0, x1), by + bh + 2], dx = p1[0] - p0[0], dy = p1[1] - p0[1], dl = Math.hypot(dx, dy), ux = dx / dl, uy = dy / dl, head = D.ease(ph.fly) * dl, tail = Math.max(0, head - 110), amp = 6, kk2 = 2 * Math.PI / D.clamp(L / 18, 16, 34);
          ctx.save(); paint(function(){ ctx.strokeStyle = lc; }); ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath();
          for (var s2 = tail; s2 <= head + 0.01; s2 += 1){ var fade = Math.min(1, (s2 - tail) / 14, (head - s2) / 8 + 0.3), wv = Math.sin(s2 * kk2 - st.T * 14) * amp * Math.max(0, fade), px = p0[0] + ux * s2 - uy * wv, py = p0[1] + uy * s2 + ux * wv; if (s2 === tail) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
          ctx.stroke(); ctx.restore();
          /* étiquette à côté du milieu de l'onde, du côté gauche du trajet, avec liseré */
          /* étiquette : le long de l'onde, du côté de la raie sinon de l'autre, jamais posée sur un niveau, un axe ou une étiquette */
          var pw = D.tw(ctx, "photon", 13, 800), put = false, fl = (head - tail) > 20 ? [1, -1] : [];
          fl.forEach(function(sg){ var nx = -uy, ny = ux; if (nx * side * sg < 0){ nx = -nx; ny = -ny; }
            for (var cand = head - 30; cand >= tail && !put; cand -= 4){ var lx2 = p0[0] + ux * cand + nx * 18 - (nx < 0 ? pw : 0), ly2 = p0[1] + uy * cand + ny * 18;
              if (ly2 < yInf + 10 || ly2 > y2 - 8 || lx2 + pw > lx1 + 4 || lx2 < lx0 + 2 || G.lv.some(function(l){ return Math.abs(l.y - ly2) < 10; })) continue;
              if (t >= 1.45 && Math.abs(ly2 - (ya + yb) / 2) < 22 && (side > 0 ? lx2 < ax : lx2 + pw > ax)) continue;
              if (Math.abs(lx2 + pw / 2 - ax) < pw / 2 + 5 && ly2 > ya - 8 && ly2 < yb + 8) continue;
              put = true; var W2 = function(){ D.T(ctx, "photon", lx2, ly2, {s:13, w:800, a:"left", c:dk ? "#e8eef8" : D.INK, halo:dk ? "rgba(22,36,58,.95)" : "rgba(255,255,255,.95)", hw:5}); }; if (dk) D.raw(ctx, W2); else W2(); } });
        }
        if (t >= 1.45) D.tag(ctx, "ΔE = " + f2(dE) + " eV", ax - side * 12, (ya + yb) / 2, {s:12, a:side > 0 ? "right" : "left", c:D.INK});
      }
      /* ---- lectures (valeurs affichées quand la raie s'allume) ---- */
      if (lit){ ro.set(0, f2(dE) + " eV"); ro.set(1, S.fmt(L, 0) + " nm"); ro.set(2, dom(L) + (L >= 380 && L <= 780 ? " (" + colName(L) + ")" : "")); ro.set(3, serie(b));
        nt.set("ΔE = 13,6 × (1/" + b + "² − 1/" + a + "²) = " + dE.toFixed(3).replace(".", ",") + " eV, puis λ = h·c/ΔE = 1 240 / " + dE.toFixed(3).replace(".", ",") + " = " + S.fmt(L, 0) + " nm. Une transition = une raie ; les traits pointillés du spectre sont les autres raies de la série de " + serie(b) + ".", ""); }
      else if (!ok){ ro.set(0, "—"); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—"); nt.set("Pas d'émission : n<sub>i</sub> doit être plus grand que n<sub>f</sub> (l'électron redescend).", "warn"); }
      else { ro.set(0, "…"); ro.set(1, "…"); ro.set(2, "…"); ro.set(3, serie(b)); nt.set("Transition n = " + a + " → n = " + b + " : un choc fait d'abord monter l'électron depuis n = 1, puis il redescend et le photon émis allume une raie dans le spectre.", ""); }
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = rt(); st.T += dt; var t0 = st.t; st.t += dt;
      if (st.a > st.b && t0 < 2.2 && st.t >= 2.2){ st.lines[st.a + "-" + st.b] = {l:lam(st.a, st.b), age:0}; }
      Object.keys(st.lines).forEach(function(kk){ st.lines[kk].age += dt; });
      if (st.t > 4.7){
        if (demo.on){ st.di++; if (st.di >= SEQ.length){ if (st.t > 6.0){ st.di = 0; st.lines = {}; st.shown = null; var s0 = SEQ[0]; go(s0[0], s0[1]); } else st.di--; } else { var s1 = SEQ[st.di]; go(s1[0], s1[1]); } }
        else { st.t = 0; st.rep = true; }
      }
      render();
    });
    lp.play();
  }
});

/* ---------- schéma de Lewis : atome, ion, molécule construite doublet par doublet (refonte lot J, 25/12/2026 : schéma 2D animé) ---------- */
SFA.sim({
  id: "c5-c01-lewis", ch: "c01", tag: "Classique",
  titre: "Le schéma de Lewis d'un atome et d'un ion",
  resume: "Chaque atome arrive avec ses électrons de valence : les électrons célibataires s'apparient en doublets liants, les autres restent en doublets non liants. Onze molécules et ions construits sous tes yeux, et le schéma de Lewis de chaque atome de H à Ar.",
  but: "Regarde la molécule se construire : chaque atome apporte ses électrons de valence (points = électrons célibataires, traits = doublets), deux électrons célibataires forment un doublet liant, et chaque atome finit entouré de 8 électrons (2 pour H). Tire un atome à la souris pour casser la liaison. Passe en mode « atome ou ion » pour le schéma d'un atome seul et de ses ions.",
  aRetenir: "Nombre d'électrons de valence = électrons de la couche externe (1 pour H, 4 pour C, 5 pour N, 6 pour O, 7 pour Cl). Dans un schéma de Lewis, un doublet (liant entre deux atomes, non liant sur un atome) est un trait, un électron célibataire est un point. Nombre total de doublets = (somme des électrons de valence − charge) / 2. Chaque atome obtient la structure du gaz noble le plus proche : 8 électrons autour de lui (règle de l'octet), 2 pour H (règle du duet). Les électrons célibataires d'un atome indiquent combien de liaisons il forme : 1 pour H et Cl, 2 pour O, 3 pour N, 4 pour C.",
  piege: "Un doublet liant compte pour les DEUX atomes qu'il relie : c'est en partageant qu'on complète son octet. Na⁺ a perdu son électron de la couche n = 3, qui est donc vide ; par convention, on ne dessine pas les 8 électrons de la couche n = 2 (structure du néon) : on écrit Na⁺ sans point ni trait. Un anion en a gagné : Cl⁻ porte 4 doublets. Dans H₃O⁺ et NH₄⁺, l'ion H⁺ n'apporte aucun électron (lacune électronique) : c'est un doublet non liant de O ou de N qui devient liant.",
  build: function(k, S){
    var D = LABC, c = k.canvas(500, {studio:true});
    D.adapt(c, function(w){ return w < 420 ? 460 : 500; });
    var EC = {H:"#5f6b7a", He:"#0e7490", Li:"#6d4fc4", Be:"#2f8a5b", B:"#b0662f", C:"#2b3442", N:"#1a5fa8", O:"#c8372d", F:"#3d8f2a", Ne:"#0e7490", Na:"#6d4fc4", Mg:"#2f8a5b", Al:"#8a6a3a", Si:"#4b5563", P:"#c26a0c", S:"#a07c00", Cl:"#0f7a5c", Ar:"#0e7490"};
    var VAL = {H:1, C:4, N:5, O:6, Cl:7};
    /* molécules : atomes [symbole, x, y] (unité = une liaison), liaisons [i, j, ordre, dative ?], doublets non liants (angles en degrés, 0 = droite, 90 = bas) */
    var MOL = [
      {f:"H₂O", nom:"eau", at:[["O", 0, 0], ["H", -0.766, 0.643], ["H", 0.766, 0.643]], b:[[0, 1, 1], [0, 2, 1]], lp:{0:[-140, -40]}},
      {f:"NH₃", nom:"ammoniac", at:[["N", 0, 0], ["H", -1, 0], ["H", 1, 0], ["H", 0, 1]], b:[[0, 1, 1], [0, 2, 1], [0, 3, 1]], lp:{0:[-90]}},
      {f:"CH₄", nom:"méthane", at:[["C", 0, 0], ["H", -1, 0], ["H", 1, 0], ["H", 0, -1], ["H", 0, 1]], b:[[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], lp:{}},
      {f:"CO₂", nom:"dioxyde de carbone", at:[["C", 0, 0], ["O", -1.1, 0], ["O", 1.1, 0]], b:[[0, 1, 2], [0, 2, 2]], lp:{1:[135, 225], 2:[-45, 45]}},
      {f:"N₂", nom:"diazote", at:[["N", -0.6, 0], ["N", 0.6, 0]], b:[[0, 1, 3]], lp:{0:[180], 1:[0]}},
      {f:"HCl", nom:"chlorure d'hydrogène", at:[["Cl", 0.5, 0], ["H", -0.5, 0]], b:[[0, 1, 1]], lp:{0:[-90, 0, 90]}},
      {f:"O₂", nom:"dioxygène", at:[["O", -0.6, 0], ["O", 0.6, 0]], b:[[0, 1, 2]], lp:{0:[135, 225], 1:[-45, 45]}},
      {f:"H₂", nom:"dihydrogène", at:[["H", -0.5, 0], ["H", 0.5, 0]], b:[[0, 1, 1]], lp:{}},
      {f:"HO⁻", nom:"ion hydroxyde", at:[["O", 0.5, 0], ["H", -0.5, 0]], b:[[0, 1, 1]], lp:{0:[-90, 0, 90]}, q:-1, qa:0, ex:2},
      {f:"H₃O⁺", nom:"ion oxonium", at:[["O", 0, 0], ["H", -1, 0], ["H", 1, 0], ["H", 0, 1]], b:[[0, 1, 1], [0, 2, 1], [0, 3, 1, 1]], lp:{0:[-90]}, q:1, qa:0},
      {f:"NH₄⁺", nom:"ion ammonium", at:[["N", 0, 0], ["H", -1, 0], ["H", 1, 0], ["H", 0, -1], ["H", 0, 1]], b:[[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1, 1]], lp:{}, q:1, qa:0}
    ];
    MOL.forEach(function(m){
      var tot = 0; m.at.forEach(function(a){ tot += VAL[a[0]]; }); tot -= (m.q || 0); m.tot = tot; m.nb = 0; m.b.forEach(function(b){ m.nb += b[2]; }); m.nl = 0; for (var q in m.lp) m.nl += m.lp[q].length;
      m.sum = m.at.map(function(a){ return VAL[a[0]]; }).join(" + ") + (m.q ? (m.q > 0 ? " − 1 (charge +)" : " + 1 (charge −)") : "") + " = " + tot;
    });
    var mode = k.seg("Représenter", [["mol", "une molécule ou un ion"], ["at", "un atome ou un ion simple"]], "mol", function(){ demo.stop(); vis(); start(); });
    var ms = k.select("Molécule", MOL.map(function(m, i){ return [i, m.f + " · " + m.nom]; }), 0, function(){ demo.stop(); start(); });
    var opts = []; for (var z = 1; z <= 18; z++) opts.push([z, z + " · " + C5.SYM[z - 1] + " " + C5.NOM[z - 1]]);
    var el = k.select("Élément", opts, 8, function(){ demo.stop(); q.set(0); start(); });
    var q = k.slider("Charge de l'ion", -3, 3, 1, 0, "", function(){ demo.stop(); start(); });
    var demo = D.demo(k, function(){ st.di = 0; go(0); });
    k.button("↺ Reconstruire", function(){ demo.stop(); start(); });
    var ro = k.readouts(["Électrons de valence", "Doublets liants", "Doublets non liants", "Électrons célibataires"]);
    var nt = k.note("", "");
    function vis(){ var m = mode.value === "mol"; ms.el.parentNode.style.display = m ? "" : "none"; el.el.parentNode.style.display = m ? "none" : ""; q.el.parentNode.style.display = m ? "none" : ""; }
    vis();
    var st = {t:0, T:0, drag:null, back:null, ion:null, di:0}, G = {};
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    function start(){ st.t = 0; st.drag = null; st.back = null; st.ion = null; }
    /* boucle de la démo : H₂O, NH₃, CH₄, puis un atome qui devient ion (Cl → Cl⁻, Na → Na⁺), puis les autres entités */
    var SEQ = [0, 1, 2, "Cl", "Na", 3, 4, 5, 6, 7, 8, 9, 10];
    function go(i){ var it = SEQ[i]; start();
      if (typeof it === "number"){ mode.set("mol"); ms.set(it); }
      else { mode.set("at"); el.set(it === "Cl" ? 17 : 11); q.set(0); st.ion = {kind:it === "Cl" ? "gain" : "loss", done:false}; }
      vis(); }
    function ang(d){ return d * Math.PI / 180; }
    function mixc(a, b, u){ var A = D.hex(a), B = D.hex(b); return "rgb(" + [0, 1, 2].map(function(i){ return Math.round(A[i] + (B[i] - A[i]) * u); }).join(",") + ")"; }
    c.pointer(function(type, p){
      if (mode.value === "at"){
        var on = G.pills && G.pills.filter(function(b){ return p.x > b.x && p.x < b.x + b.w && p.y > b.y - 14 && p.y < b.y + 14; })[0];
        if (type === "move"){ c.cv.style.cursor = on ? "pointer" : "default"; return; }
        if (type === "down" && on){ demo.stop(); q.set(D.clamp(q.value + on.d, -3, 3)); start(); render(); }
        return;
      }
      var hit = -1; if (G.apos) G.apos.forEach(function(a, i){ if (Math.hypot(p.x - a[0], p.y - a[1]) < G.u * 0.42) hit = i; });
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : hit >= 0 && st.t > 3.5 ? "grab" : "default"; return; }
      if (type === "down" && hit >= 0 && st.t > 3.5){ demo.stop(); st.t = Math.max(st.t, 5); st.drag = {i:hit, x0:p.x, y0:p.y, dx:0, dy:0}; st.back = null; }
      else if (type === "drag" && st.drag){ st.drag.dx = p.x - st.drag.x0; st.drag.dy = p.y - st.drag.y0; render(); }
      else if (type === "up" && st.drag){ st.back = {i:st.drag.i, dx:st.drag.dx, dy:st.drag.dy, t:0}; st.drag = null; }
    });
    /* électron célibataire et doublet */
    function dot(ctx, x, y, col, r, a){ ctx.save(); ctx.globalAlpha = a == null ? 1 : a; D.ball(ctx, x, y, r, col); ctx.restore(); }
    function bar(ctx, x, y, th, L, col, w, a){ var cx = Math.cos(th + Math.PI / 2) * L / 2, cy = Math.sin(th + Math.PI / 2) * L / 2; ctx.save(); ctx.globalAlpha = a == null ? 1 : a; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x - cx, y - cy); ctx.lineTo(x + cx, y + cy); ctx.stroke(); ctx.restore(); }
    function seg(ctx, a, b, col, w, al){ ctx.save(); ctx.globalAlpha = al == null ? 1 : al; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420;
      c.clear(); D.paper(ctx, W, H);
      var hh = 72, cy0 = 10 + hh + 10, chh = H - cy0 - 10, cx0 = 10, cw = W - 20;
      if (mode.value === "at") return renderAtom(ctx, W, H, mob, hh, cx0, cy0, cw, chh);
      var m = MOL[+ms.value], t = st.t, i;
      /* ---- en-tête ---- */
      D.card(ctx, 10, 10, W - 20, hh);
      var big = m.f + " : " + m.nb + " liant" + (m.nb > 1 ? "s" : "") + " · " + m.nl + " non liant" + (m.nl > 1 ? "s" : ""), fs = mob ? 22 : 26;
      while (fs > 14 && D.tw(ctx, big, fs, 800) > W - 50) fs -= 0.5;
      var xh = 26 + D.T(ctx, m.f + " : ", 26, 10 + hh * 0.4, {s:fs, w:800, a:"left"});
      xh += D.T(ctx, m.nb + " liant" + (m.nb > 1 ? "s" : ""), xh, 10 + hh * 0.4, {s:fs, w:800, a:"left", c:D.BLUE});
      xh += D.T(ctx, " · ", xh, 10 + hh * 0.4, {s:fs, w:800, a:"left", c:D.MUT});
      D.T(ctx, m.nl + " non liant" + (m.nl > 1 ? "s" : ""), xh, 10 + hh * 0.4, {s:fs, w:800, a:"left", c:D.ORANGE});
      var dbl = m.tot / 2 + " doublet" + (m.tot > 2 ? "s" : ""), small = m.sum + " électrons de valence → " + dbl, ss = mob ? 12 : 13;
      if (D.tw(ctx, small, ss, 600) > W - 50) small = m.sum + " e⁻ → " + dbl;
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* ---- scène : cadrage sur les positions FINALES ---- */
      D.card(ctx, cx0, cy0, cw, chh);
      var cxm = 0, cym = 0; m.at.forEach(function(a){ cxm += a[1]; cym += a[2]; }); cxm /= m.at.length; cym /= m.at.length;
      var off = m.at.length > 2 ? [m.at[0][1], m.at[0][2]] : [cxm, cym], MG = 0.66;
      var fpos = m.at.map(function(a){ return [a[1] - off[0], a[2] - off[1]]; }), bx0 = 1e9, bx1 = -1e9, by0 = 1e9, by1 = -1e9;
      fpos.forEach(function(f){ bx0 = Math.min(bx0, f[0]); bx1 = Math.max(bx1, f[0]); by0 = Math.min(by0, f[1]); by1 = Math.max(by1, f[1]); });
      var u = Math.min((cw - 20) / (bx1 - bx0 + 2 * MG), (chh - 64) / (by1 - by0 + 2 * MG), 190); G.u = u;
      var ocx = cx0 + cw / 2 - (bx0 + bx1) / 2 * u, ocy = cy0 + 30 + (chh - 60) / 2 - (by0 + by1) / 2 * u;
      var fsz = D.clamp(u * 0.32, 24, 60), de = fsz * 0.86, bl = fsz * 0.62, bw = Math.max(3.4, fsz * 0.1), dr = Math.max(3.4, fsz * 0.1);
      /* écartement de départ, limité pour rester dans le cadre */
      var EXP = 0.45; fpos.forEach(function(f){ var d = Math.hypot(f[0], f[1]); if (d < 0.01) return; var ux = f[0] / d, uy = f[1] / d, x = ocx + f[0] * u, y = ocy + f[1] * u, lim = 9;
        if (ux > 0.01) lim = Math.min(lim, (cx0 + cw - fsz * 1.2 - x) / (ux * u)); if (ux < -0.01) lim = Math.min(lim, (x - cx0 - fsz * 1.2) / (-ux * u));
        if (uy > 0.01) lim = Math.min(lim, (cy0 + chh - 34 - fsz * 1.05 - y) / (uy * u)); if (uy < -0.01) lim = Math.min(lim, (y - cy0 - 34 - fsz * 1.05) / (-uy * u));
        EXP = Math.min(EXP, Math.max(0.12, lim)); });
      /* phases : apparition 0,3 s, appariement 1 → 3,5 s (2,5 s), étape 3 : couleurs et octets */
      var pA = D.ease(D.clamp(t / 0.3, 0, 1)), pM = D.ease(D.clamp((t - 1.0) / 2.0, 0, 1)), pL = D.clamp((t - 2.9) / 0.6, 0, 1), pC = D.clamp((t - 3.5) / 0.4, 0, 1), pO = t - 3.5;
      var BOND = mixc("#2b3442", D.BLUE, pC);
      var apos = m.at.map(function(a, ia){
        var fx = fpos[ia][0], fy = fpos[ia][1], d = Math.hypot(fx, fy), sx = d > 0.01 ? fx / d : 0, sy = d > 0.01 ? fy / d : 0;
        var x = ocx + (fx + sx * EXP * (1 - pM)) * u, y = ocy + (fy + sy * EXP * (1 - pM)) * u;
        if (st.drag && st.drag.i === ia){ x = D.clamp(x + st.drag.dx, cx0 + fsz * 0.7, cx0 + cw - fsz * 0.9); y = D.clamp(y + st.drag.dy, cy0 + 34 + fsz * 0.5, cy0 + chh - fsz * 0.6); }
        if (st.back && st.back.i === ia){ var bb = 1 - D.ease(st.back.t / 0.45); x += st.back.dx * bb; y += st.back.dy * bb; }
        return [x, y]; });
      G.apos = apos;
      /* liaisons */
      var anyBroken = false, ionBroken = false;
      m.b.forEach(function(b){
        var A = apos[b[0]], B = apos[b[1]], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, px = -uy, py = ux;
        var broken = L > u * 1.75, ca = EC[m.at[b[0]][0]], cb = EC[m.at[b[1]][0]], n = b[2], sp = Math.max(8, fsz * 0.22);
        if (broken){ anyBroken = true; if (m.q > 0) ionBroken = true; }
        var dat = b[3] || (m.q > 0 && broken);   /* une fois formées, les liaisons de H₃O⁺ (ou de NH₄⁺) sont équivalentes : c'est toujours H⁺ qui part */
        var offs = n === 1 ? [0] : n === 2 ? [-sp / 2, sp / 2] : [-sp, 0, sp], mergeA = broken ? 0 : pL;
        var a0 = [A[0] + ux * fsz * 0.55, A[1] + uy * fsz * 0.55], b0 = [B[0] - ux * fsz * 0.55, B[1] - uy * fsz * 0.55];
        if (dat){   /* liaison dative : le doublet vient de l'atome central, H⁺ apporte une lacune */
          var dp = [A[0] + ux * de, A[1] + uy * de];
          if (mergeA < 1){ var mx = D.lerp(dp[0], (a0[0] + b0[0]) / 2, broken ? 0 : pM), my = D.lerp(dp[1], (a0[1] + b0[1]) / 2, broken ? 0 : pM); bar(ctx, mx, my, Math.atan2(uy, ux), bl, broken && pC > 0.5 ? D.ORANGE : ca, bw, (1 - mergeA) * pA); }
          if (mergeA > 0) seg(ctx, a0, b0, BOND, bw, mergeA);
          if (mergeA < 1){ var lx = B[0] - ux * de, ly = B[1] - uy * de; ctx.save(); ctx.globalAlpha = (1 - mergeA) * pA; ctx.translate(lx, ly); ctx.rotate(Math.atan2(uy, ux)); ctx.strokeStyle = cb; ctx.lineWidth = 1.8; ctx.setLineDash([3, 2]); D.rr(ctx, -4, -bl / 2, 8, bl, 2); ctx.stroke(); ctx.restore();
            if (t < 3.2 || broken) { var lr = lx + bl * 0.5 + 6 + D.tw(ctx, "lacune", 12, 700) < cx0 + cw - 6; D.T(ctx, "lacune", lr ? lx + bl * 0.5 + 6 : lx - bl * 0.5 - 6, ly, {s:12, w:700, a:lr ? "left" : "right", c:D.MUT}); } }
          return;
        }
        offs.forEach(function(o){
          var ea = [A[0] + ux * de + px * o, A[1] + uy * de + py * o], eb = [B[0] - ux * de + px * o, B[1] - uy * de + py * o];
          var fa = [D.lerp(a0[0], b0[0], 0.4) + px * o, D.lerp(a0[1], b0[1], 0.4) + py * o], fb = [D.lerp(a0[0], b0[0], 0.6) + px * o, D.lerp(a0[1], b0[1], 0.6) + py * o];
          var w = broken ? 0 : pM, xa = D.lerp(ea[0], fa[0], w), ya = D.lerp(ea[1], fa[1], w), xb = D.lerp(eb[0], fb[0], w), yb = D.lerp(eb[1], fb[1], w);
          if (mergeA < 1){ dot(ctx, xa, ya, ca, dr, (1 - mergeA) * pA); dot(ctx, xb, yb, cb, dr, (1 - mergeA) * pA); }
          if (mergeA > 0) seg(ctx, [a0[0] + px * o, a0[1] + py * o], [b0[0] + px * o, b0[1] + py * o], BOND, bw, mergeA);
        });
      });
      if (anyBroken && st.drag){ var bt = ionBroken ? "liaison rompue : " + m.at[0][0] + " garde le doublet, H⁺ part sans électron" : "liaison rompue : chaque atome reprend son électron"; if (D.tagW(ctx, bt, {s:12}) > cw - 16) bt = ionBroken ? m.at[0][0] + " garde le doublet, H⁺ part sans électron" : "chaque atome reprend son électron"; D.tag(ctx, bt, cx0 + cw / 2, cy0 + 18, {s:12, c:D.RED}); }
      /* atomes et doublets non liants */
      m.at.forEach(function(a, ia){
        var P = apos[ia], col = EC[a[0]], lps = m.lp[ia] || [];
        ctx.save(); ctx.globalAlpha = pA; D.T(ctx, a[0], P[0], P[1] + 1, {s:fsz, w:800, c:D.INK});
        var far = Math.hypot(P[0] - apos[0][0], P[1] - apos[0][1]) > u * 1.75; if ((pL < 1 && m.b.some(function(b){ return b[3] && b[1] === ia; })) || (m.q > 0 && ia > 0 && far)) D.T(ctx, "+", P[0] + fsz * 0.42, P[1] - fsz * 0.4, {s:fsz * 0.5, w:800, c:D.RED});
        ctx.restore();
        lps.forEach(function(dg, k2){ var th = ang(dg), x = P[0] + Math.cos(th) * de, y = P[1] + Math.sin(th) * de;
          if (m.ex === k2 && ia === (m.qa || 0) && t < 1.0){   /* électron gagné par l'anion : il arrive et complète ce doublet */
            var u2 = D.ease(D.clamp((t - 0.2) / 0.8, 0, 1)), sx2 = cx0 + cw - 30, sy2 = cy0 + 24, ox = Math.cos(th + Math.PI / 2) * bl * 0.3, oy = Math.sin(th + Math.PI / 2) * bl * 0.3;
            dot(ctx, x - ox, y - oy, col, dr, pA); dot(ctx, D.lerp(sx2, x + ox, u2), D.lerp(sy2, y + oy, u2), D.ORANGE, dr + 1, 1);
            if (u2 < 0.7) D.T(ctx, "+1 e⁻", D.lerp(sx2, x + ox, u2) - 8, D.lerp(sy2, y + oy, u2) - 15, {s:13, w:800, c:D.ORANGE});
          } else bar(ctx, x, y, th, bl, mixc(col, D.ORANGE, pC), bw, pA);
        });
      });
      /* charge de l'ion */
      if (m.q && t > 3.4 && !ionBroken){ var Pq = apos[m.qa || 0], qx = Pq[0] + fsz * 0.64, qy = Pq[1] - fsz * 0.64, qr = Math.max(9, fsz * 0.2);
        ctx.save(); ctx.globalAlpha = D.clamp((t - 3.4) / 0.4, 0, 1); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(qx, qy, qr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.INK; ctx.lineWidth = 1.6; ctx.stroke();
        D.T(ctx, m.q > 0 ? "+" : "−", qx, qy + 0.5, {s:qr * 1.5, w:800, c:D.INK}); ctx.restore(); }
      /* étape 3 : un cercle par atome, qui reste affiché ; étiquette décollée du cercle */
      if (pO > 0 && !st.drag){
        m.at.forEach(function(a, ia){ var a2 = D.clamp((pO - ia * 0.18) / 0.3, 0, 1); if (a2 <= 0) return; var P = apos[ia], rr = de + (a[0] === "H" ? 5 : 11);
          ctx.save(); ctx.globalAlpha = a2 * 0.9; ctx.strokeStyle = a[0] === "H" ? "rgba(95,107,122,.75)" : "rgba(15,122,92,.85)"; ctx.lineWidth = 1.8; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(P[0], P[1], rr, 0, 6.2832); ctx.stroke(); ctx.restore();
          var used = (m.lp[ia] || []).map(ang); m.b.forEach(function(b){ if (b[0] === ia || b[1] === ia){ var o2 = apos[b[0] === ia ? b[1] : b[0]]; used.push(Math.atan2(o2[1] - P[1], o2[0] - P[0])); } });
          var oa = Math.hypot(P[0] - ocx, P[1] - ocy) > 4 ? Math.atan2(P[1] - ocy, P[0] - ocx) : null;
          var best = -Math.PI / 4, bd = -9; for (var cA = 0; cA < 8; cA++){ var aa = -Math.PI / 4 - cA * Math.PI / 4, md = 9; used.forEach(function(uu){ var dd = Math.abs(Math.atan2(Math.sin(aa - uu), Math.cos(aa - uu))); md = Math.min(md, dd); }); if (oa !== null) md += 0.3 * Math.cos(aa - oa); if (md > bd + 0.01){ bd = md; best = aa; } }
          var tl = a[0] === "H" ? "2 e⁻" : "8 e⁻", tw = D.tagW(ctx, tl, {s:14}), tx = P[0] + Math.cos(best) * (rr + 14 + tw / 2), ty = P[1] + Math.sin(best) * (rr + 14 + 12);
          ctx.save(); ctx.globalAlpha = a2; D.tag(ctx, tl, D.clamp(tx, cx0 + tw / 2 + 4, cx0 + cw - tw / 2 - 4), D.clamp(ty, cy0 + 16, cy0 + chh - 16), {s:14, c:a[0] === "H" ? D.MUT : D.GREEN}); ctx.restore(); });
      }
      /* légende */
      var lgY = cy0 + chh - 16;
      if (!st.drag){ var lx0 = cx0 + 16, lc = pC > 0.5;
        dot(ctx, lx0 + 4, lgY, D.MUT, 3.6); lx0 += 14 + D.T(ctx, "électron célibataire", lx0 + 14, lgY, {s:11, w:700, a:"left", c:D.MUT}) + 16;
        if (lc){ seg(ctx, [lx0, lgY], [lx0 + 16, lgY], D.BLUE, 3.4); lx0 += 22 + D.T(ctx, "liant", lx0 + 22, lgY, {s:11, w:800, a:"left", c:D.BLUE}) + 14; bar(ctx, lx0 + 4, lgY, 0, 13, D.ORANGE, 3.4); lx0 += 12 + D.T(ctx, "non liant", lx0 + 12, lgY, {s:11, w:800, a:"left", c:D.ORANGE}) + 14; }
        else { bar(ctx, lx0 + 6, lgY, 0, 13, D.MUT, 3); lx0 += 14 + D.T(ctx, "doublet", lx0 + 14, lgY, {s:11, w:700, a:"left", c:D.MUT}) + 16; }
        var hint = "↔ tire un atome"; if (lx0 + D.tw(ctx, hint, 11, 700) + 10 < cx0 + cw - 12 && t > 3.5) D.T(ctx, hint, cx0 + cw - 14, lgY, {s:11, w:700, a:"right", c:D.MUT}); }
      /* étape */
      var stp = t < 1.0 ? "1. chaque atome apporte ses électrons de valence" : t < 3.5 ? "2. les électrons célibataires s'apparient : doublets liants" : "3. chaque atome est entouré de 8 électrons (H : 2)";
      if (D.tw(ctx, stp, 13, 800) > cw - 30) stp = t < 1.0 ? "1. électrons de valence" : t < 3.5 ? "2. appariement : doublets liants" : "3. octet (H : duet)";
      if (!(anyBroken && st.drag)) D.T(ctx, stp, cx0 + 16, cy0 + 18, {s:13, w:800, a:"left", c:t < 1.0 ? D.MUT : t < 3.5 ? D.INK : D.GREEN});
      ro.set(0, m.sum); ro.set(1, m.nb); ro.set(2, m.nl); ro.set(3, 0);
      nt.set(m.f + " (" + m.nom + ") : " + m.tot + " électrons de valence, soit " + m.tot / 2 + " doublet" + (m.tot > 2 ? "s" : "") + " : " + m.nb + " liant" + (m.nb > 1 ? "s" : "") + " et " + m.nl + " non liant" + (m.nl > 1 ? "s" : "") + "." + (m.q > 0 ? " L'ion H⁺ n'a aucun électron (lacune) : un doublet non liant de " + m.at[0][0] + " devient liant, et la charge + se place sur " + m.at[0][0] + "." : m.q < 0 ? " L'électron gagné complète un doublet de O : la charge − se place sur O." : "") + " Chaque doublet liant compte pour les deux atomes qu'il relie.", "ok");
    }
    function sideCounts(n, duet){ var cnt = [0, 0, 0, 0], j; if (duet) cnt[1] = n; else for (j = 0; j < n; j++) cnt[j % 4]++; return cnt; }
    function renderAtom(ctx, W, H, mob, hh, cx0, cy0, cw, chh){
      var Z = parseInt(el.value, 10), ch = q.value, sy = C5.SYM[Z - 1], col = EC[sy] || D.INK;
      var v = Z <= 2 ? Z : Z <= 10 ? Z - 2 : Z - 10, per = Z <= 2 ? 1 : Z <= 10 ? 2 : 3, vi = v - ch, tot = Z - ch, duet = per === 1;
      var bad = vi < 0 || (duet && vi > 2) || vi > 8 || (tot === 0 && Z > 1), cat = !bad && vi === 0 && ch > 0;
      var iso = tot === 2 ? "He" : tot === 10 ? "Ne" : tot === 18 ? "Ar" : "";
      var inn = per === 2 ? 2 : 8;   /* électrons de la couche juste en dessous (complète) */
      var shown = cat ? 0 : vi, j, cnt = sideCounts(shown, duet);
      var pairs = 0, unp = 0; cnt.forEach(function(n){ if (n === 2) pairs++; else if (n === 1) unp++; });
      var nsh = Math.min(shown, Math.floor(st.t / 0.22)), cnt2 = sideCounts(nsh, duet);
      var qs = ch ? (Math.abs(ch) > 1 ? Math.abs(ch) : "") + (ch > 0 ? "+" : "−") : "", qsu = ch ? (Math.abs(ch) > 1 ? C5.sup(Math.abs(ch)) : "") + (ch > 0 ? "⁺" : "⁻") : "";
      /* en-tête */
      D.card(ctx, 10, 10, W - 20, hh);
      var big = bad ? sy + qsu + " : ion impossible" : cat ? sy + qsu + " : couche n = " + per + " vide" : sy + qsu + " : " + vi + " électron" + (vi > 1 ? "s" : "") + " de valence";
      if (cat && Z === 1) big = "H⁺ : aucun électron";
      var fs = mob ? 22 : 26; while (fs > 14 && D.tw(ctx, big, fs, 800) > W - 50) fs -= 0.5;
      D.T(ctx, big, 26, 10 + hh * 0.4, {s:fs, w:800, a:"left", c:bad ? D.RED : D.INK});
      var small = bad ? "on ne retire (ou n'ajoute) pas autant d'électrons" : cat && Z === 1 ? "une case vide : une lacune électronique, qui peut accepter un doublet" : cat ? "structure de " + iso + " · les " + inn + " électrons de la couche n = " + (per - 1) + " ne sont pas dessinés" : pairs + " doublet" + (pairs > 1 ? "s" : "") + " non liant" + (pairs > 1 ? "s" : "") + " · " + unp + " électron" + (unp > 1 ? "s" : "") + " célibataire" + (unp > 1 ? "s" : "") + (ch === 0 && unp > 0 && v >= 4 ? " → " + unp + " liaison" + (unp > 1 ? "s" : "") : "") + (ch !== 0 && iso ? " · structure de " + iso : "");
      var ss = mob ? 12 : 13; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5; if (D.tw(ctx, small, ss, 600) > W - 50 && cat) small = Z === 1 ? "case vide : une lacune électronique" : "structure électronique de " + iso;
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* scène */
      D.card(ctx, cx0, cy0, cw, chh);
      var tx = cx0 + 14, ty = cy0 + 14; D.card(ctx, tx, ty, 72, 70, {r:8, fill:"#f3f6fa"});
      D.T(ctx, String(Z), tx + 8, ty + 12, {s:11, w:700, a:"left", c:D.MUT}); D.T(ctx, sy, tx + 36, ty + 37, {s:26, w:800, c:col}); D.T(ctx, C5.NOM[Z - 1], tx + 36, ty + 58, {s:11, w:700, c:D.MUT});
      var lines = ["période " + per, "couche externe n = " + per, v + " électron" + (v > 1 ? "s" : "") + " de valence (neutre)"];
      lines.forEach(function(l, i2){ D.T(ctx, l, tx + 84, ty + 14 + i2 * 19, {s:12, w:700, a:"left", c:i2 === 2 ? D.INK : D.MUT}); });
      var acx = cx0 + cw / 2, acy = cy0 + chh * 0.55, fsz = Math.min(100, cw * 0.21, chh * 0.25), de = fsz * 0.78, bl = fsz * 0.55, bw = Math.max(4, fsz * 0.08), dr = Math.max(4.5, fsz * 0.075);
      var pulse = 1 + 0.03 * Math.sin(st.T * 2.2);
      ctx.save(); ctx.translate(acx, acy); ctx.scale(pulse, pulse); D.glow(ctx, 0, 0, fsz * 1.3, cat || bad ? "#c9d1dc" : col, 0.12); ctx.restore();
      D.T(ctx, sy, acx, acy + 2, {s:fsz, w:800, c:D.INK});
      var SIDES = [[0, -1], [1, 0], [0, 1], [-1, 0]];
      function spos(si, k2, n){ var sd = SIDES[si], ex = sy.length > 1 && sd[1] === 0 ? fsz * 0.28 : 0, x = acx + sd[0] * (de + ex), y = acy + sd[1] * de, o = n === 2 ? (k2 ? 1 : -1) * bl * 0.3 : 0; return [x + (sd[0] === 0 ? o : 0), y + (sd[1] === 0 ? o : 0)]; }
      if (!bad) SIDES.forEach(function(sd, si){ var n = cnt2[si]; if (!n) return; var th = Math.atan2(sd[1], sd[0]), p0 = spos(si, 0, 1);
        if (n === 2) bar(ctx, p0[0], p0[1], th, bl, col, bw); else dot(ctx, p0[0], p0[1], col, dr); });
      /* démo : un électron arrive (anion) ou s'en va (cation) */
      if (st.ion && st.t >= 2.4 && !st.ion.done){ var u2 = D.ease(D.clamp((st.t - 2.4) / 1.0, 0, 1)), far = [cx0 + cw - 34, cy0 + 26], si2 = -1;
        if (st.ion.kind === "gain"){ var c3 = sideCounts(vi + 1, duet); for (j = 0; j < 4; j++) if (c3[j] !== cnt[j]) si2 = j; }
        else { for (j = 0; j < 4; j++) if (cnt[j] === 1) si2 = j; }
        if (si2 >= 0){ var pp = spos(si2, 0, 1), a0 = st.ion.kind === "gain" ? far : pp, a1 = st.ion.kind === "gain" ? [pp[0] + (SIDES[si2][0] === 0 ? bl * 0.3 : 0), pp[1] + (SIDES[si2][1] === 0 ? bl * 0.3 : 0)] : far;
          var ex2 = D.lerp(a0[0], a1[0], u2), ey2 = D.lerp(a0[1], a1[1], u2) - Math.sin(u2 * Math.PI) * 30;
          D.glow(ctx, ex2, ey2, 16, "#f2b61f", 0.5); dot(ctx, ex2, ey2, D.ORANGE, dr + 1);
          D.T(ctx, st.ion.kind === "gain" ? "+1 e⁻ gagné" : "−1 e⁻ perdu", ex2 + (st.ion.kind === "gain" ? -14 : -14), ey2 - 18, {s:13, w:800, a:"right", c:D.ORANGE}); } }
      if (ch){ var qr = fsz * 0.19, qx = acx + D.tw(ctx, sy, fsz, 800) / 2 + qr + 2, qy = acy - fsz * (duet ? 0.68 : 0.5), qc = ch > 0 ? D.RED : D.BLUE;
        ctx.save(); ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(qx, qy, qr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = qc; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
        D.T(ctx, (Math.abs(ch) > 1 ? Math.abs(ch) : "") + (ch > 0 ? "+" : "−"), qx, qy + 1, {s:qr * (Math.abs(ch) > 1 ? 1.05 : 1.5), w:800, c:qc}); }
      if (bad) D.tag(ctx, "ion impossible", acx, acy + fsz * 1.2, {s:13, c:D.RED});
      else if (cat && Z === 1){ ctx.save(); ctx.strokeStyle = D.MUT; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); D.rr(ctx, acx + de - 6, acy - bl / 2, 12, bl, 3); ctx.stroke(); ctx.restore(); D.tag(ctx, "lacune électronique", acx, acy + fsz * 1.15, {s:13, c:D.MUT}); }
      else if (cat){ var ct = "par convention, on ne dessine pas les " + inn + " électrons de n = " + (per - 1), cs = 12; if (D.tagW(ctx, ct, {s:cs}) > cw - 16) cs = 11; if (D.tagW(ctx, ct, {s:cs}) > cw - 16) ct = "les " + inn + " électrons de n = " + (per - 1) + " : pas dessinés"; D.tag(ctx, ct, acx, acy + fsz * 1.15, {s:cs, c:D.MUT}); }
      else if (iso && ch !== 0) D.tag(ctx, vi + " électrons : structure de " + iso, acx, acy + fsz * 1.2, {s:13, c:D.GREEN});
      /* pastilles : retirer / ajouter un électron */
      var py = cy0 + chh - 24, pw = 96; G.pills = [{x:acx - pw - 8, y:py, w:pw, d:1, t:"− 1 e⁻"}, {x:acx + 8, y:py, w:pw, d:-1, t:"+ 1 e⁻"}];
      G.pills.forEach(function(b){ ctx.save(); D.rr(ctx, b.x, b.y - 13, b.w, 26, 13); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = b.d > 0 ? D.RED : D.BLUE; ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore(); D.T(ctx, b.t, b.x + b.w / 2, b.y, {s:13, w:800, c:b.d > 0 ? D.RED : D.BLUE}); });
      D.T(ctx, "retire ou ajoute un électron", acx, py - 24, {s:11, w:700, c:D.MUT});
      ro.set(0, bad ? "—" : cat ? (Z === 1 ? "0" : "0 (couche n = " + per + " vide)") : vi); ro.set(1, "—"); ro.set(2, bad ? "—" : pairs); ro.set(3, bad ? "—" : unp);
      if (bad) nt.set("Cet ion n'existe pas dans la pratique : on ne peut pas retirer ou ajouter autant d'électrons à la couche de valence.", "warn");
      else if (ch === 0){
        if (Z === 2 || Z === 10 || Z === 18) nt.set("Gaz noble : couche de valence saturée (" + (Z === 2 ? "duet" : "octet") + "), aucune liaison à former.", "ok");
        else if (Z === 5) nt.set("Le bore a 3 électrons célibataires : il forme 3 liaisons covalentes, mais il ne complète PAS son octet. Il reste entouré de 6 électrons, avec une case vide (lacune électronique) qui peut accepter un doublet non liant.", "warn");
        else if ([3, 4, 11, 12, 13].indexOf(Z) >= 0) nt.set("Atome d'un métal : il atteint plus facilement la structure d'un gaz noble en PERDANT ses " + v + " électron" + (v > 1 ? "s" : "") + " de valence (il devient un cation). Clique sur « − 1 e⁻ ».", "");
        else nt.set("Atome neutre : un point par côté, puis on apparie. Ses " + unp + " électron" + (unp > 1 ? "s" : "") + " célibataire" + (unp > 1 ? "s" : "") + " lui permet" + (unp > 1 ? "tent" : "") + " de former " + unp + " liaison" + (unp > 1 ? "s" : "") + " covalente" + (unp > 1 ? "s" : "") + " pour compléter son " + (duet ? "duet" : "octet") + ".", "");
      }
      else if (cat && Z === 1) nt.set("H⁺ a perdu son seul électron : il ne lui reste qu'une case vide (lacune électronique). Il se lie en acceptant un doublet non liant d'une autre entité (H₂O → H₃O⁺, NH₃ → NH₄⁺).", "ok");
      else if (Z === 5 && ch === 3) nt.set("B³⁺ aurait la structure du gaz noble He, mais on ne le rencontre pas : arracher 3 électrons à un atome aussi petit demande trop d'énergie. Le bore forme des liaisons covalentes, pas un ion.", "warn");
      else nt.set("Ion " + (ch > 0 ? "positif (cation)" : "négatif (anion)") + " : " + tot + " électrons au total." + (iso ? " Même structure électronique que le gaz noble " + iso + " : ion stable." + (cat ? " La couche n = " + per + " est vide ; par convention on ne dessine pas les " + inn + " électrons de la couche n = " + (per - 1) + "." : "") : " Ce n'est pas la structure d'un gaz noble : l'ion est peu probable."), iso ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = rt(); st.t += dt; st.T += dt;
      if (st.back){ st.back.t += dt; if (st.back.t > 0.45) st.back = null; }
      if (st.ion && !st.ion.done && st.t >= 3.4){ st.ion.done = true; q.set(st.ion.kind === "gain" ? -1 : 1); }
      if (demo.on){ var it = SEQ[st.di], len = typeof it === "number" ? 6.5 : 6; if (st.t > len){ st.di = (st.di + 1) % SEQ.length; go(st.di); } }
      render();
    });
    go(0);
    lp.play();
  }
});

SFA.sim({
  id: "c5-c01-flamme", ch: "c01", tag: "Pour aller plus loin",
  titre: "Test de flamme : quel métal brûle de cette couleur ?",
  resume: "Chaque métal colore la flamme : le lien avec les niveaux d'énergie, et un sel mystère à identifier.",
  but: "Passe un sel dans la flamme. Lis la longueur d'onde dominante et l'énergie du photon. Puis passe en mode « Mystère » et identifie le métal à sa couleur.",
  aRetenir: "Dans la flamme, les électrons du métal sont excités puis retombent en émettant des photons dont l'énergie ΔE = 1240 / λ est propre à chaque élément. La couleur est une signature du métal, pas du chlorure.",
  piege: "Modèle simplifié : on affiche une seule longueur d'onde « dominante », arrondie, alors qu'une flamme est un mélange de raies (le jaune du sodium masque facilement les autres couleurs). Pour Li et Na, c'est bien la raie atomique principale ; pour Ca, Ba et Cu, la couleur vient surtout de bandes de petites molécules formées dans la flamme (CaOH, BaOH, CuCl) ; pour K, la raie la plus intense (766 nm) est à la limite du visible, d'où une flamme lilas pâle, souvent observée à travers un verre bleu de cobalt. Et c'est bien le métal, pas l'anion, qui colore.",
  build: function(k, S){
    var pal = S.draw.palette;
    var M = {
      Li: {n: "lithium (LiCl)", l: 671, d: "rouge carmin", col: "#e0214a"},
      Na: {n: "sodium (NaCl)", l: 589, d: "jaune-orangé", col: "#ffb81c"},
      K: {n: "potassium (KCl)", l: 766, d: "violet / lilas (rouge 766 nm à peine visible + faible raie violette 404 nm)", col: "#b07ae6"},
      Ca: {n: "calcium (CaCl₂)", l: 622, d: "orange-rouge brique", col: "#e8541e"},
      Ba: {n: "baryum (BaCl₂)", l: 524, d: "vert pomme", col: "#8fd24a"},
      Cu: {n: "cuivre (CuCl₂)", l: 520, d: "vert-bleu", col: "#2fc7a0"}
    };
    var keys = Object.keys(M), seg2 = keys.map(function(x){ return [x, x]; });
    var c = k.canvas(390);
    var mode = k.seg("Mode", [["obs", "Observer"], ["mys", "Mystère"]], "obs");
    var sel = k.seg("Métal du sel (glisse la spatule dans la flamme)", seg2, "Na");
    var amount = k.slider("Quantité de sel sur la spatule", 0.2, 1, 0.1, 0.7, "");
    var guess = k.seg("Ma réponse (mode Mystère)", seg2, "Li");
    var mys = "Ca", verdict = "", score = 0, tries = 0;
    var sp = {x: 0, y: 0, hold: true, drag: false, inten: 0, init: false};
    k.toggle("Spatule maintenue dans la flamme", true, function(v){ sp.hold = v; });
    k.button("Nouveau sel mystère", function(){ mys = keys[Math.floor(Math.random() * keys.length)]; verdict = ""; mode.set("mys"); }, false);
    k.button("Vérifier ma réponse", function(){ if (mode.value !== "mys") return; tries++; verdict = guess.value === mys ? "ok" : "warn"; if (verdict === "ok") score++; }, true);
    var ro = k.readouts(["Raie principale", "Énergie du photon ΔE", "Couleur"]);
    var nt = k.note("", "");
    var wide = function(){ return c.W >= 440; };
    function geo(){ var cx = wide() ? c.W * 0.3 : c.W / 2, base = c.H - 108; return {cx: cx, base: base, tx: cx + 4, ty: base - 108}; }
    c.pointer(function(type, p){
      var g = geo();
      if (type === "down"){ sp.drag = true; sp.x = p.x; sp.y = p.y; }
      else if (type === "drag" && sp.drag){ sp.x = p.x; sp.y = p.y; }
      else if (type === "up"){ sp.drag = false; sp.hold = Math.hypot(p.x - g.tx, p.y - g.ty) < 80; }
    });
    var T = 0;
    var lp = k.loop(function(dt, t){
      T = t; var g = geo();
      if (!sp.init){ sp.x = g.cx + 90; sp.y = g.base - 20; sp.init = true; }
      if (!sp.drag){ var tx = sp.hold ? g.tx : g.cx + 110, ty = sp.hold ? g.ty : g.base - 40; sp.x += (tx - sp.x) * Math.min(1, dt * 6); sp.y += (ty - sp.y) * Math.min(1, dt * 6); }
      var near = Math.max(0, 1 - Math.hypot(sp.x - g.tx, sp.y - g.ty) / 85);
      sp.inten += (near * amount.value - sp.inten) * Math.min(1, dt * 3.5);
      k.redraw();
    });
    lp.play();
    var flame = C5.flame;
    k.draw(function(){
      var m = mode.value === "mys" ? mys : sel.value, d = M[m], ctx = c.ctx, g = geo(), I = sp.inten;
      c.clear(); C5.bench(c, g.base + 46);
      var cx = g.cx, base = g.base, wob = Math.sin(T * 7) * 3 + Math.sin(T * 13 + 1) * 1.5, H = 170 + Math.sin(T * 9) * 5;
      /* lueur de la flamme sur la paillasse */
      S.draw.glow(c, cx, base - 60, 150, I > 0.05 ? d.col : "#6b8cff", 0.12 + 0.28 * I);
      /* bec Bunsen */
      var gr = ctx.createLinearGradient(cx - 12, 0, cx + 12, 0); gr.addColorStop(0, "#8e9aab"); gr.addColorStop(0.45, "#e1e7ef"); gr.addColorStop(1, "#7b8798");
      ctx.fillStyle = gr; ctx.fillRect(cx - 11, base, 22, 56);
      ctx.fillStyle = "#4a5568"; ctx.fillRect(cx - 14, base + 22, 28, 12); ctx.fillStyle = "#1f2937"; ctx.fillRect(cx - 5, base + 25, 10, 6);
      S.draw.rrect(c, cx - 30, base + 52, 60, 10, 4); ctx.fillStyle = "#3a4558"; ctx.fill();
      /* flamme : bleue au départ, teintée par le métal */
      var oc = I > 0.04 ? d.col : "#7b9bff";
      var go = ctx.createLinearGradient(0, base, 0, base - H);
      go.addColorStop(0, "rgba(90,120,255,.55)"); go.addColorStop(0.35, S.draw.tint(oc, 0.25 + 0.55 * I)); go.addColorStop(1, S.draw.tint(oc, 0.05 + 0.5 * I));
      ctx.save(); ctx.fillStyle = go; flame(ctx, cx, base, H, 24, wob); ctx.fill();
      ctx.fillStyle = S.draw.tint(oc, 0.2 + 0.45 * I); flame(ctx, cx, base, H * 0.7, 15, wob * 0.7); ctx.fill();
      ctx.fillStyle = "rgba(60,90,255,.75)"; flame(ctx, cx, base, H * 0.3, 7, wob * 0.3); ctx.fill(); ctx.restore();
      /* étincelles colorées */
      var rnd = C5.rng(7);
      for (var i = 0; i < 16 && I > 0.1; i++){
        var ph = (T * (0.35 + rnd() * 0.4) + rnd() * 3) % 1, sx = cx + (rnd() - 0.5) * 30 + Math.sin(T * 3 + i) * 8 * ph, sy = base - 20 - ph * (H + 20);
        S.draw.glow(c, sx, sy, 7, d.col, (1 - ph) * 0.9 * I);
      }
      /* spatule : tige + coupelle de sel */
      ctx.save(); ctx.strokeStyle = "#6b7686"; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(sp.x + 92, sp.y + 43); ctx.lineTo(sp.x + 6, sp.y + 4); ctx.stroke();
      ctx.fillStyle = "#c8d0db"; ctx.beginPath(); ctx.ellipse(sp.x, sp.y, 11, 6, -0.3, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = "#7b8798"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(sp.x - 1, sp.y - 2, 7 * (0.5 + amount.value * 0.5), 3, -0.3, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
      S.draw.text(c, sp.drag ? "relâche dans la flamme" : sp.hold ? "" : "glisse la spatule dans la flamme", sp.x + 20, sp.y + 24, {size: 12, color: pal.grey, align: "left"});
      S.draw.text(c, mode.value === "mys" ? "Sel mystère" : d.n, 12, 16, {size: 14, align: "left"});
      if (mode.value === "mys") S.draw.text(c, "score : " + score + " / " + tries, c.W - 12, 16, {size: 12, align: "right", color: pal.grey});
      /* diagramme d'énergie : excitation puis retour avec photon */
      var hidden = mode.value === "mys" && !verdict, dE = 1240 / d.l;
      if (wide()){
        var X0 = c.W * 0.6, X1 = c.W - 22, yE = 60, yG = g.base - 20, midx = (X0 + X1) / 2;
        S.draw.panel(c, X0 - 18, 34, X1 - X0 + 36, yG - 34 + 56, {title: "Dans la flamme", shadow: false});
        S.draw.line(c, X0, yG, X1, yG, pal.ink, 3); S.draw.line(c, X0, yE + 22, X1, yE + 22, pal.ink, 3);
        S.draw.text(c, "état excité", X1, yE + 8, {size: 12, align: "right", color: pal.grey}); S.draw.text(c, "état de base", X1, yG + 14, {size: 12, align: "right", color: pal.grey});
        S.draw.arrow(c, X0 + 24, yG - 4, X0 + 24, yE + 28, pal.grey, 2.5); S.draw.text(c, "chaleur", X0 + 24, (yG + yE) / 2, {size: 12, color: pal.grey, align: "left", bg: "rgba(255,255,255,.9)", base: "middle"});
        var px = X0 + 62; S.draw.dot(c, px, yE + 22 + (I > 0.1 ? 0 : 0), 6, d.col);
        var ctx2 = c.ctx, ph = (T * 1.4) % 1;
        ctx2.save(); ctx2.strokeStyle = hidden ? pal.grey : d.col; ctx2.lineWidth = 3.2; ctx2.lineCap = "round"; ctx2.beginPath();
        for (var s = 0; s <= 60; s++){ var u = s / 60, yy = yE + 28 + u * (yG - yE - 34), xx = px + Math.sin(u * 22 - T * 12) * 7 * (0.35 + 0.65 * Math.min(1, u * 3)); s ? ctx2.lineTo(xx, yy) : ctx2.moveTo(xx, yy); }
        ctx2.stroke(); ctx2.restore();
        S.draw.arrow(c, px + 30, yE + 40, px + 30, yG - 6, hidden ? pal.grey : d.col, 2);
        S.draw.label(c, hidden ? "ΔE = ?   λ = ?" : "ΔE = " + S.fmt(dE, 2) + " eV · λ = " + d.l + " nm", midx, yG + 34, {color: hidden ? pal.grey : pal.ink, size: 11});
      }
      /* spectre visible + repère */
      var sx0 = 16, sx1 = c.W - 16, sy = c.H - 34, X = function(l){ return sx0 + (l - 380) / 400 * (sx1 - sx0); };
      for (var l = 380; l < 780; l += 4){ ctx.fillStyle = C5.rgb(l); ctx.fillRect(X(l), sy, X(l + 4) - X(l) + 1, 16); }
      ctx.strokeStyle = "rgba(15,27,45,.35)"; ctx.strokeRect(sx0, sy, sx1 - sx0, 16);
      [400, 500, 600, 700].forEach(function(v){ S.draw.text(c, v + "", X(v), sy + 27, {size: 11, color: pal.grey}); });
      S.draw.text(c, "nm", sx1, sy - 10, {size: 11, color: pal.grey, align: "right"});
      if (!hidden){ var mx = X(Math.min(d.l, 780)); ctx.fillStyle = pal.ink; ctx.beginPath(); ctx.moveTo(mx, sy - 2); ctx.lineTo(mx - 6, sy - 12); ctx.lineTo(mx + 6, sy - 12); ctx.closePath(); ctx.fill(); }
      if (hidden){ ro.set(0, "?"); ro.set(1, "?"); ro.set(2, d.d.split(" (")[0]); nt.set("Plonge la spatule, observe la flamme, choisis le métal puis « Vérifier ma réponse ». Indice : compare avec la couleur de chaque sel en mode Observer.", ""); }
      else {
        ro.set(0, d.l + " nm"); ro.set(1, S.fmt(dE, 2) + " eV"); ro.set(2, d.d);
        if (mode.value === "mys") nt.set(verdict === "ok" ? "Bravo : c'est " + M[mys].n + ", λ = " + M[mys].l + " nm." : "Ce n'est pas " + M[guess.value].n + ". Compare avec la couleur de sa fiche en mode « Observer ».", verdict);
        else if (I < 0.15) nt.set("La flamme du bec est bleue. Glisse la spatule dans la flamme pour y chauffer le sel.", "");
        else if (m === "K") nt.set("Potassium : la raie principale (766 nm, " + S.fmt(dE, 2) + " eV) est dans le rouge extrême, que l'œil voit mal ; la teinte lilas vient du mélange avec la faible raie violette à 404 nm (3,07 eV). On l'observe à travers un verre de cobalt pour masquer le jaune du sodium.", "warn");
        else nt.set("Plus l'énergie du photon est grande, plus on va vers le violet : " + S.fmt(dE, 2) + " eV ↔ " + d.l + " nm." + (m === "Ca" || m === "Ba" || m === "Cu" ? " (Ici, longueur d'onde d'une bande moléculaire dans la flamme, pas d'une raie de l'atome seul.)" : ""), "");
      }
    });
  }
});
