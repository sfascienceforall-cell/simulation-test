/* Chimie BA1 · L06 · Gaz — simulations SFA originales */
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
/* CHU : atomes, ions et molécules dessinés, nombres et en-tête (lot CC, vague 7, 26/12/2026) ; même bloc dans sims-05, sims-L01 et sims-L06, le premier chargé sert */
window.CHU = window.CHU || (function(){
  var X = {}, D = window.LABC;
  X.COL = {H:"#d5dbe3", C:"#3b4656", N:"#2f56b3", O:"#d6392f", F:"#5aa34a", Cl:"#2f9e63", Br:"#a0522d", I:"#6a3d9a", S:"#c9a227", P:"#e08a1e", Li:"#c0628f", Na:"#8e5bd0", K:"#5b67c9", Cs:"#3f8fa8", Ca:"#7f8fa6", Al:"#7f8fa6", Fe:"#9a6a4f", Mg:"#7f8fa6", Cu:"#c8743a", Ag:"#aab4c0"};
  X.NCOL = {H:"#dfe6ef", C:"#8a97aa", N:"#6f95e8", O:"#ff6b5e", F:"#8fd37e", Cl:"#5fd39a", Br:"#d98a5e", I:"#b08be8", S:"#f0cf55", P:"#ffb454", Li:"#e79abc", Na:"#b48cf0", K:"#95a0f2", Cs:"#7cc6dc", Ca:"#a9b8cc", Al:"#a9b8cc", Fe:"#d19c7e", Mg:"#a9b8cc", Cu:"#e59a62", Ag:"#cfd8e2"};
  X.UP = "#c2610c"; X.DOWN = "#0f7a5c";   /* énergie à fournir / énergie libérée */
  X.col = function(ctx, el){ return (D.dk(ctx) ? X.NCOL : X.COL)[el] || "#8a95a3"; };
  /* horloge réelle : la démo garde son rythme même si l'affichage ralentit */
  X.rt = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* nombres : décimales fixes, virgule, vrai signe moins ; séparateur de milliers fin */
  X.rd = function(x, d){ var p = Math.pow(10, d || 0), v = Math.round(Math.abs(x) * p + 1e-7) / p; return x < 0 && v ? -v : v; };
  X.fx = function(x, d){ var v = X.rd(x, d), s = Math.abs(v).toFixed(d || 0).split("."); s[0] = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 ? "−" : "") + s.join(","); };
  X.sg = function(x, d){ return (X.rd(x, d) > 0 ? "+" : "") + X.fx(x, d); };
  var SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  X.sup = function(e){ return (e < 0 ? "⁻" : "") + String(Math.abs(e)).replace(/\d/g, function(q){ return SUP[+q]; }); };
  /* n chiffres significatifs ; notation scientifique hors de [0,01 ; 10 000[ */
  X.num = function(x, n){ if (!(x > 0)) return "0"; n = n || 2; var e = Math.floor(Math.log10(x) + 1e-12), m = X.rd(x / Math.pow(10, e), n - 1); if (m >= 10){ m /= 10; e++; } if (e >= -2 && e <= 3) return X.fx(m * Math.pow(10, e), Math.max(0, n - 1 - e)); return X.fx(m, n - 1) + "·10" + X.sup(e); };
  /* même chose à partir du logarithme décimal (très grandes constantes) */
  X.numL = function(lg, n){ var e = Math.floor(lg + 1e-12), m = X.rd(Math.pow(10, lg - e), (n || 2) - 1); if (m >= 10){ m /= 10; e++; } if (e >= -2 && e <= 3) return X.num(Math.pow(10, lg), n); return X.fx(m, (n || 2) - 1) + "·10" + X.sup(e); };
  /* taille de police qui fait tenir un texte */
  X.fit = function(ctx, t, s, w, min, max){ min = min || 11; while (s > min && D.tw(ctx, t, s, w || 800) > max) s -= 0.5; return s; };
  /* atome ou ion en volume ; o = {a, ch (signe écrit), lab, ring} */
  X.atom = function(ctx, x, y, r, el, o){ o = o || {}; if (r <= 0.3) return; var dk = D.dk(ctx), col = o.col || X.col(ctx, el);
    ctx.save(); if (o.a != null) ctx.globalAlpha = ctx.globalAlpha * D.clamp(o.a, 0, 1);
    D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); if (!dk && (el === "H" || el === "Ag" || o.edge)){ ctx.strokeStyle = "rgba(19,35,58,.32)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }
      var t = o.ch || o.lab; if (t){ var pale = el === "H" || el === "Ag"; D.T(ctx, t, x, y + 0.5, {s:o.s || Math.max(11, r * 0.95), w:800, c:pale || (dk && !o.lt) ? "#13233a" : "#ffffff"}); } });
    ctx.restore(); };
  /* électron : petite bille bleue cerclée, étiquetée si demandé */
  X.elec = function(ctx, x, y, r, lab){ D.raw(ctx, function(){ D.glow(ctx, x, y, r * 2.4, "#5aa0ff", 0.55); D.ball(ctx, x, y, r, "#1f6fe0"); }); if (lab) D.T(ctx, "e⁻", x, y - r - 9, {s:14, w:800, c:D.BLUE, halo:"rgba(255,255,255,.95)"}); };
  /* bâton de liaison (ordre 1, 2, 3) entre deux points */
  X.bond = function(ctx, x1, y1, x2, y2, o, w, a){ var dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, offs = o === 2 ? [-1, 1] : o === 3 ? [-1.7, 0, 1.7] : [0], lw = o === 3 ? w * 0.5 : o === 2 ? w * 0.6 : w, dk = D.dk(ctx);
    D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = ctx.globalAlpha * (a == null ? 1 : a); ctx.lineCap = "round"; offs.forEach(function(q){ var ox = nx * q * w * 0.72, oy = ny * q * w * 0.72; [[dk ? "#1d2737" : "rgba(40,48,60,.55)", lw + 1.6], [dk ? "#93a0b4" : "#8893a3", lw]].forEach(function(s){ ctx.strokeStyle = s[0]; ctx.lineWidth = s[1]; ctx.beginPath(); ctx.moveTo(x1 + ox, y1 + oy); ctx.lineTo(x2 + ox, y2 + oy); ctx.stroke(); }); }); ctx.restore(); }); };
  /* molécules compactes vues de face : [élément, x, y] en unités, rayon par élément */
  X.RAD = {H:0.30, C:0.40, N:0.40, O:0.40, F:0.38, Cl:0.48, S:0.48, Fe:0.52, Al:0.52, Mg:0.52, Ca:0.54, Cu:0.52, Ag:0.56, P:0.5};
  X.SHP = {H2:[["H", -0.24, 0], ["H", 0.24, 0]], O2:[["O", -0.31, 0], ["O", 0.31, 0]], N2:[["N", -0.31, 0], ["N", 0.31, 0]], H2O:[["O", 0, -0.12], ["H", -0.42, 0.22], ["H", 0.42, 0.22]],
    NH3:[["N", 0, 0.02], ["H", -0.48, 0.26], ["H", 0.48, 0.26], ["H", 0, -0.5]], NO:[["N", -0.31, 0], ["O", 0.31, 0]], CH4:[["C", 0, 0], ["H", -0.42, -0.36], ["H", 0.42, -0.36], ["H", -0.42, 0.36], ["H", 0.42, 0.36]], CO2:[["O", -0.62, 0], ["C", 0, 0], ["O", 0.62, 0]],
    C3H8:[["C", -0.62, 0.12], ["C", 0, -0.14], ["C", 0.62, 0.12], ["H", -1.08, -0.16], ["H", -0.74, 0.62], ["H", -0.46, -0.42], ["H", -0.2, -0.64], ["H", 0.14, 0.42], ["H", 0.46, -0.42], ["H", 0.74, 0.62], ["H", 1.08, -0.16]],
    HCl:[["Cl", 0.14, 0], ["H", -0.46, 0]], AlCl3:[["Al", 0, 0.02], ["Cl", 0, -0.76], ["Cl", -0.68, 0.42], ["Cl", 0.68, 0.42]], Fe2O3:[["Fe", -0.46, 0.3], ["Fe", 0.46, 0.3], ["O", -0.82, -0.3], ["O", 0, -0.36], ["O", 0.82, -0.3]],
    Fe:[["Fe", 0, 0]], Al:[["Al", 0, 0]], Cu:[["Cu", 0, 0]], Ag:[["Ag", 0, 0]], "Ag+":[["Ag", 0, 0]], "Cu2+":[["Cu", 0, 0]]};
  /* glucose (forme cyclique) : 5 C et 1 O dans l'anneau, CH2OH, 4 OH, H répartis autour */
  X.SHP.C6H12O6 = (function(){ var L = [], i, a, R = 0.72; for (i = 0; i < 6; i++){ a = (-30 + 60 * i) * Math.PI / 180; L.push([i === 0 ? "O" : "C", R * Math.cos(a), R * Math.sin(a)]); }
    [[2, 1, "O"], [3, 1, "O"], [4, 1, "O"], [1, 1, "O"], [5, 1, "C"]].forEach(function(q){ a = (-30 + 60 * q[0]) * Math.PI / 180; L.push([q[2], 1.36 * Math.cos(a), 1.36 * Math.sin(a)]); });
    var c6 = L[10], o6 = [c6[1] + 0.62, c6[2] - 0.2]; L.push(["O", o6[0], o6[1]]);
    [1, 2, 3, 4].forEach(function(q){ a = (-30 + 60 * q + 22) * Math.PI / 180; L.push(["H", 1.72 * Math.cos(a), 1.72 * Math.sin(a)]); }); L.push(["H", o6[0] + 0.42, o6[1] + 0.2]);
    [1, 2, 3, 4, 5].forEach(function(q){ a = (-30 + 60 * q - 26) * Math.PI / 180; L.push(["H", 1.02 * Math.cos(a), 1.02 * Math.sin(a)]); }); L.push(["H", c6[1] - 0.42, c6[2] - 0.2]); L.push(["H", c6[1] + 0.02, c6[2] - 0.52]); return L; })();
  X.CHG = {"Ag+":"+", "Cu2+":"2+"};
  X.box = function(f){ var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; X.SHP[f].forEach(function(a){ var r = X.RAD[a[0]]; x0 = Math.min(x0, a[1] - r); x1 = Math.max(x1, a[1] + r); y0 = Math.min(y0, a[2] - r); y1 = Math.max(y1, a[2] + r); }); return {w:x1 - x0, h:y1 - y0, cx:(x0 + x1) / 2, cy:(y0 + y1) / 2}; };
  X.mol = function(ctx, f, x, y, u, rot, a){ var cs = Math.cos(rot || 0), sn = Math.sin(rot || 0); X.SHP[f].map(function(q){ return q; }).sort(function(p, q){ return X.RAD[q[0]] - X.RAD[p[0]]; }).forEach(function(q){ X.atom(ctx, x + (q[1] * cs - q[2] * sn) * u, y + (q[1] * sn + q[2] * cs) * u, X.RAD[q[0]] * u, q[0], {a:a, ch:X.CHG[f], s:Math.max(11, u * 0.42)}); }); };
  /* formule pour LABC.T : H2O → H_{2}O ; les charges s'écrivent en exposant */
  X.f = function(f){ var c = {"Ag+":"Ag⁺", "Cu2+":"Cu²⁺"}[f]; return c || f.replace(/(\d+)/g, "_{$1}"); };
  X.h = function(f){ var c = {"Ag+":"Ag⁺", "Cu2+":"Cu²⁺"}[f]; return c || f.replace(/\d/g, function(d){ return "₀₁₂₃₄₅₆₇₈₉"[+d]; }); };
  /* première formulation qui tient à la taille mini (textes plus courts sur petit téléphone) */
  X.pick = function(ctx, L, s, w, max){ if (typeof L === "string") return L; for (var i = 0; i < L.length - 1; i++) if (D.tw(ctx, L[i], s, w || 800) <= max) return L[i]; return L[L.length - 1]; };
  /* carte du haut : grand nombre, phrase, pastille ; o = {big, bc, small, sc, chip, cc, h} */
  X.head = function(ctx, W, o){ var h = o.h || 74, x = 26, max = W - 52, cw = 0; D.card(ctx, 10, 10, W - 20, h);
    if (o.chip){ cw = D.tagW(ctx, o.chip, {s:o.cs || 14}); }
    var bs = X.fit(ctx, o.big, o.bs || 28, 800, 17, max - (cw ? cw + 12 : 0));
    if (cw && D.tw(ctx, o.big, bs, 800) + cw + 10 > max){ cw = 0; bs = X.fit(ctx, o.big, o.bs || 28, 800, 15, max); }
    D.T(ctx, o.big, x, 10 + h * 0.36, {s:bs, w:800, a:"left", c:o.bc || D.INK});
    if (cw) D.tag(ctx, o.chip, W - 24, 10 + h * 0.36, {s:o.cs || 14, a:"right", c:o.cc || D.MUT});
    if (o.small){ o.small = X.pick(ctx, o.small, 12, 700, max); var ss = X.fit(ctx, o.small, o.ss || 15, 700, 11, max); D.T(ctx, o.small, x, 10 + h * 0.75, {s:ss, w:700, a:"left", c:o.sc || D.MUT}); } return h; };
  /* rotation 3D : a autour de la verticale, b autour de l'horizontale */
  X.rot = function(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; };
  /* liseré des étiquettes : blanc, traduit en bleu nuit par la palette du mode studio */
  X.halo = function(){ return "rgba(255,255,255,.95)"; };
  X.rnd = function(seed){ var a = seed >>> 0; return function(){ a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  return X;
})();
(function(){
var R = 8.314, NA = 6.02214076e23;
var GAS = {
  H2:{n:"H₂", M:2.016, col:"#7aa7e0"}, He:{n:"He", M:4.003, col:"#e0a23c"}, H2O:{n:"H₂O (vapeur)", M:18.015, col:"#5aa9c9"},
  N2:{n:"N₂", M:28.014, col:"#2f5fb3"}, O2:{n:"O₂", M:31.998, col:"#c0392b"}, CO2:{n:"CO₂", M:44.009, col:"#3b4350"}
};
/* ---- aides 3D communes (projection en perspective douce, tri par profondeur) ---- */
function rot3(p, a, b){
  var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1];
  return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)];
}
function proj3(p, st, sc, cx, cy){
  var r = rot3(p, st.a, st.b), s = 1 / (1 - r[2] * 0.09);
  return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s};
}
function dragView(c, st){
  c.pointer(function(type, p){
    if (type === "down"){ st.lx = p.x; st.ly = p.y; st.drag = true; }
    if (type === "drag" && st.lx != null){ st.a += (p.x - st.lx) * 0.012; st.b = Math.max(-1.45, Math.min(1.45, st.b + (p.y - st.ly) * 0.012)); st.lx = p.x; st.ly = p.y; if (st.onview) st.onview(); }
    if (type === "up"){ st.lx = null; st.drag = false; }
  });
}
function shade(hex, f){
  var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); }
  return "rgb(" + q(r) + "," + q(g) + "," + q(b) + ")";
}
function ball(ctx, x, y, r, hex, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.05);
  g.addColorStop(0, shade(hex, 0.75)); g.addColorStop(0.45, hex); g.addColorStop(1, shade(hex, -0.45));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  ctx.restore();
}
function stick(ctx, x1, y1, x2, y2, w, col, alpha){
  ctx.save(); ctx.globalAlpha = alpha == null ? 1 : alpha; ctx.strokeStyle = col || "#5f6b7a"; ctx.lineWidth = w; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore();
}

/* ---------- 1. Loi des gaz parfaits : piston 3D ---------- */
SFA.sim({
  id:"uc-L06-piston-3d", ch:"L06", tag:"Gaz",
  titre:"Loi des gaz parfaits : un piston en 3D",
  resume:"Un cylindre à piston, des particules en 3D et la loi PV = nRT : change V, T ou n et lis la pression.",
  but:"Choisis si le piston est bloqué (le volume est imposé, on lit P) ou libre (la pression extérieure est imposée, le piston se déplace et on lit V). Fais varier n et T : les particules vont plus vite, plus nombreuses ou plus à l'étroit, et la courbe P(V) montre où tu te trouves. Glisse sur le cylindre pour le tourner.",
  aRetenir:"PV = nRT avec R = 8,314 J·mol⁻¹·K⁻¹ ; avec V en L et T en K, P = n·8,314·T / V s'obtient directement en kPa. Boyle : P·V constant à T et n fixés. Charles : V/T constant à P et n fixés. Gay-Lussac : P/T constant à V et n fixés. Avogadro : V/n constant à T et P fixés. T toujours en kelvin.",
  piege:"La température se met en kelvin (T = θ + 273,15) : doubler 25 °C ne double pas T. Et la pression d'un gaz parfait ne dépend pas de sa nature : à n, V et T égaux, He et CO₂ exercent la même pression. Au-delà de quelques bars, le gaz réel s'écarte du modèle parfait.",
  build:function(k, S){
    var c = k.canvas(330), g = k.canvas(190);
    var P = S.draw.palette;
    var st = {a:0.55, b:0.5, H:null, parts:[], flash:0, tprev:null};
    dragView(c, st); st.onview = function(){ k.redraw(); };
    var VMAX = 20, HMAX = 2.9, RC = 0.65;
    var mode = k.seg("Piston", [["bloque","Bloqué (V imposé)"],["libre","Libre (P imposée)"]], "bloque", function(){ k.redraw(); });
    var gs = k.select("Gaz", Object.keys(GAS).map(function(q){ return [q, GAS[q].n]; }), "N2");
    var nS = k.slider("Quantité de gaz n", 0.2, 1, 0.05, 0.5, "mol");
    var tS = k.slider("Température T", 200, 600, 5, 300, "K");
    var vS = k.slider("Volume V (piston bloqué)", 0.5, 20, 0.5, 5, "L");
    var pS = k.slider("Pression extérieure (piston libre)", 250, 1000, 10, 500, "kPa");
    var ro = k.readouts(["Pression P", "Volume V", "Température", "Nombre de particules", "Vitesse quadratique v<sub>rms</sub>", "P·V / (n·T)"]);
    var nt = k.note("", "ok");
    function state(){
      var n = nS.value, T = tS.value, V, Pk;
      if (mode.value === "bloque"){ V = vS.value; Pk = n * R * T / V; }
      else { Pk = pS.value; V = n * R * T / Pk; }
      return {n:n, T:T, V:V, P:Pk};
    }
    function seed(){
      var N = 50; st.parts = [];
      for (var i = 0; i < N; i++){
        var gx = gauss(), gy = gauss(), gz = gauss(), r = Math.sqrt(Math.random()), th = Math.random() * 6.283;
        st.parts.push({x:r * Math.cos(th) * RC * 0.85, y:Math.random() * 1.0 + 0.05, z:r * Math.sin(th) * RC * 0.85, gx:gx, gy:gy, gz:gz});
      }
    }
    function gauss(){ var u = Math.random() || 1e-9, v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); }
    seed();
    var lp = k.loop(function(dt){
      var s = state(), N = Math.max(1, Math.round(s.n * 50)), target = Math.max(0.1, HMAX * Math.min(s.V, VMAX) / VMAX);
      if (st.H == null) st.H = target;
      var dH = target - st.H; st.H += Math.sign(dH) * Math.min(Math.abs(dH), 1.6 * dt);
      var sp = 0.95 * Math.sqrt(s.T / 300);
      st.flash = Math.max(0, st.flash - dt * 4);
      for (var i = 0; i < st.parts.length; i++){
        var p = st.parts[i]; p.on = i < N; if (!p.on) continue;
        p.x += p.gx * sp * dt; p.y += p.gy * sp * dt; p.z += p.gz * sp * dt;
        var rr = Math.hypot(p.x, p.z);
        if (rr > RC - 0.07){ var nx = p.x / rr, nz = p.z / rr, dot = p.gx * nx + p.gz * nz; if (dot > 0){ p.gx -= 2 * dot * nx; p.gz -= 2 * dot * nz; } p.x = nx * (RC - 0.07); p.z = nz * (RC - 0.07); }
        if (p.y < 0.07){ p.y = 0.07; p.gy = Math.abs(p.gy); }
        if (p.y > st.H - 0.07){ p.y = st.H - 0.07; if (p.gy > 0){ p.gy = -p.gy; st.flash = 1; } }
      }
      k.redraw();
    });
    lp.play();
    k.draw(function(){
      var ctx = c.ctx, W = c.W, H = c.H, s = state(), gas = GAS[gs.value];
      vS.el.closest(".ctl").style.display = mode.value === "bloque" ? "" : "none";
      pS.el.closest(".ctl").style.display = mode.value === "libre" ? "" : "none";
      c.clear();
      var Hc = st.H == null ? 1 : st.H, sc = Math.min(W * 0.4, H * 0.3), cx = W * 0.5, cy = H * 0.5, y0 = -HMAX / 2;
      function pt(x, y, z){ return proj3([x, y + y0, z], st, sc, cx, cy); }
      /* cylindre : anneaux bas et haut, génératrices */
      var NR = 36, ringB = [], ringT = [], i;
      for (i = 0; i < NR; i++){ var an = i / NR * 6.2832; ringB.push(pt(RC * Math.cos(an), 0, RC * Math.sin(an))); ringT.push(pt(RC * Math.cos(an), Hc, RC * Math.sin(an))); }
      ctx.save();
      ctx.fillStyle = "rgba(30,63,143,.05)"; ctx.beginPath(); ringB.forEach(function(q, j){ j ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.lineWidth = 2; ctx.stroke();
      ctx.strokeStyle = "rgba(15,27,45,.28)"; ctx.lineWidth = 1.2;
      for (i = 0; i < NR; i += 3){ ctx.beginPath(); ctx.moveTo(ringB[i].x, ringB[i].y); ctx.lineTo(ringT[i].x, ringT[i].y); ctx.stroke(); }
      ctx.restore();
      /* règle de volume sur le côté */
      var rx = W * 0.5 - sc * 1.55;
      var pb = pt(0, 0, 0), top = proj3([0, y0 + HMAX, 0], st, sc, cx, cy);
      /* particules triées par profondeur */
      var N = Math.max(1, Math.round(s.n * 50)), items = [];
      st.parts.forEach(function(p){ if (!p.on) return; var q = pt(p.x, p.y, p.z); q.p = p; items.push(q); });
      items.sort(function(a, b){ return a.z - b.z; });
      items.forEach(function(q){ ball(ctx, q.x, q.y, 6.5 * q.s, gas.col, 1); });
      /* piston : disque translucide, tige, masses */
      ctx.save();
      ctx.fillStyle = "rgba(95,107,122,.30)";
      ctx.beginPath(); ringT.forEach(function(q, j){ j ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#3b4350"; ctx.lineWidth = 2.5; ctx.stroke(); ctx.restore();
      var tc = pt(0, Hc, 0), nw = mode.value === "libre" ? Math.max(1, Math.round(s.P / 250)) : 0, rodTop = proj3([0, y0 + Hc + 0.55 + nw * 0.0, 0], st, sc, cx, cy);
      var ctop = proj3([0, y0 + Hc + 0.42, 0], st, sc, cx, cy);
      stick(ctx, tc.x, tc.y, ctop.x, ctop.y, 5, "#3b4350");
      if (mode.value === "libre"){
        for (i = 0; i < nw; i++){ var wy = proj3([0, y0 + Hc + 0.1 + i * 0.12, 0], st, sc, cx, cy); ctx.fillStyle = "#6b7a8c"; ctx.fillRect(wy.x - 26, wy.y - 7, 52, 7); ctx.strokeStyle = "#2c3a4e"; ctx.lineWidth = 1; ctx.strokeRect(wy.x - 26, wy.y - 7, 52, 7); }
      } else {
        S.draw.text(c, "piston bloqué", ctop.x + 12, ctop.y - 12, {size:10.5, color:P.grey, align:"left"});
      }
      /* repère de volume : anneau fantôme à 20 L et étiquette V au niveau du piston */
      var ghost = [];
      for (i = 0; i < NR; i++){ var an2 = i / NR * 6.2832; ghost.push(pt(RC * Math.cos(an2), HMAX, RC * Math.sin(an2))); }
      ctx.save(); ctx.setLineDash([4, 5]); ctx.strokeStyle = "rgba(95,107,122,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ghost.forEach(function(q, j){ j ? ctx.lineTo(q.x, q.y) : ctx.moveTo(q.x, q.y); }); ctx.closePath(); ctx.stroke(); ctx.restore();
      S.draw.text(c, "20 L", ghost[0].x + 8, ghost[0].y - 2, {size:10, color:P.grey, align:"left", weight:600});
      S.draw.text(c, "V = " + S.fmt(s.V, 1) + " L", tc.x + RC * sc * 1.15, tc.y, {size:12, color:P.red, align:"left"});
      S.draw.text(c, "Glisse pour tourner · 1 particule dessinée ≈ 0,02 mol", W / 2, H - 8, {size:10, color:P.grey, weight:600});
      /* manomètre : barre logarithmique */
      var gx = 12, gy1 = 28, gy2 = H - 36, lg = function(p){ return Math.max(0, Math.min(1, (Math.log10(Math.max(p, 10)) - 1) / 3.2)); };
      ctx.fillStyle = "#eef2f7"; ctx.fillRect(gx, gy1, 14, gy2 - gy1);
      var fh = (gy2 - gy1) * lg(s.P); ctx.fillStyle = s.P > 1000 ? P.red : P.acc; ctx.fillRect(gx, gy2 - fh, 14, fh);
      [10, 100, 1000, 10000].forEach(function(v){ var yy = gy2 - (gy2 - gy1) * lg(v); S.draw.line(c, gx + 14, yy, gx + 19, yy, "#8a95a3", 1); S.draw.text(c, S.fmt(v, 0), gx + 22, yy, {size:9, color:P.grey, align:"left", weight:600}); });
      S.draw.text(c, "P (kPa, échelle log)", gx - 6, 14, {size:10, color:P.grey, align:"left"});
      S.draw.text(c, S.fmt(s.P, s.P < 100 ? 1 : 0) + " kPa", gx + 20, gy2 + 14, {size:11.5, color:s.P > 1000 ? P.red : P.acc});
      /* graphique P(V) */
      g.clear(); var gc = g.ctx;
      var ymax = s.P * 1.8 < 600 ? 600 : (s.P * 1.8 < 1500 ? 1500 : 4000);
      var ax = S.draw.axes(g, {x0:0, x1:VMAX, y0:0, y1:ymax, xl:"V (L)", yl:"P (kPa)", l:52, b:30});
      [[tS.value * 0.6, "#9fb0c8", "0,6 T"], [tS.value * 1.5, "#e7b7ab", "1,5 T"], [tS.value, P.acc, "T"]].forEach(function(q, j){
        var Tq = Math.min(q[0], 900); S.draw.fn(g, ax, function(v){ return s.n * R * Tq / v; }, q[1], j === 2 ? 2.8 : 1.6, j === 2 ? null : [5, 4]);
      });
      var px = ax.X(Math.min(s.V, VMAX)), py = ax.Y(Math.min(s.P, ymax));
      S.draw.dot(g, px, py, 7, P.red);
      S.draw.text(g, "isotherme T = " + S.fmt(s.T, 0) + " K, n = " + S.fmt(s.n, 2) + " mol", ax.R - 6, ax.T + 10, {size:10.5, color:P.acc, align:"right"});
      /* lectures */
      ro.set(0, S.fmt(s.P, s.P < 100 ? 1 : 0) + " kPa = " + S.fmt(s.P / 101.325, 2) + " atm");
      ro.set(1, S.fmt(s.V, 2) + " L");
      ro.set(2, S.fmt(s.T, 0) + " K = " + S.fmt(s.T - 273.15, 0) + " °C");
      ro.set(3, S.sci(s.n * NA, 2));
      ro.set(4, S.fmt(Math.sqrt(3 * R * s.T / (gas.M / 1000)), 0) + " m/s");
      ro.set(5, S.fmt(s.P * s.V / (s.n * s.T), 3) + " = R");
      var warns = [];
      if (s.V > VMAX + 1e-9) warns.push("Le volume dépasse l'échelle du dessin (" + S.fmt(s.V, 1) + " L).");
      if (s.V < 2.4 * 0.1 / HMAX * VMAX * 0 + 0.0) warns.push("");
      if (s.P > 1000) warns.push("P > 10 bar : un gaz réel s'écarte déjà du modèle parfait (forces intermoléculaires, volume propre).");
      nt.set((mode.value === "bloque" ? "Piston bloqué : P = nRT/V = " + S.fmt(s.n, 2) + " × 8,314 × " + S.fmt(s.T, 0) + " / " + S.fmt(s.V, 1) + " = <b>" + S.fmt(s.P, 1) + " kPa</b>." : "Piston libre : le piston s'arrête quand la pression du gaz égale la pression extérieure : V = nRT/P = <b>" + S.fmt(s.V, 2) + " L</b>.") + " Chaque particule frappe la paroi d'autant plus fort et plus souvent que T est élevée et V petit." + (warns.filter(Boolean).length ? "<br>" + warns.filter(Boolean).join(" ") : ""), s.P > 1000 || s.V > VMAX ? "warn" : "ok");
    });
  }
});

/* ---------- 2. Distribution de Maxwell–Boltzmann (refonte vague 7, 26/12/2026 : un gaz de molécules qui se choquent, l'histogramme des vitesses rejoint la courbe) ---------- */
function maxw(M, T){   /* densité f(v) des vitesses (s/m), M en kg/mol */
  var a = M / (2 * Math.PI * R * T), b = M / (2 * R * T);
  return function(v){ return 4 * Math.PI * Math.pow(a, 1.5) * v * v * Math.exp(-b * v * v); };
}
function fracAbove(M, T, v0){
  var f = maxw(M, T), vmax = 9 * Math.sqrt(3 * R * T / M), N = 3000, h = (vmax - v0) / N, s = 0;
  if (v0 >= vmax) return 0;
  for (var i = 0; i <= N; i++){ var w = i === 0 || i === N ? 1 : (i % 2 ? 4 : 2); s += w * f(v0 + i * h); }
  return Math.min(1, s * h / 3);
}
SFA.sim({
  id:"uc-L06-maxwell-boltzmann", ch:"L06", tag:"Gaz",
  titre:"Distribution de Maxwell–Boltzmann des vitesses",
  resume:"Des molécules lancées à la même vitesse se choquent : l'histogramme des vitesses s'étale et rejoint la courbe de Maxwell–Boltzmann. Change T, le gaz, et place un seuil.",
  but:"Regarde les molécules se choquer : leur couleur donne leur vitesse, et l'histogramme les compte. Règle la température, choisis le gaz, compare avec un second gaz. Fais tourner la boîte à la souris, touche le graphe pour placer un seuil (en vitesse, ou en énergie avec le réglage) : l'aire rouge est la fraction de molécules au-dessus.",
  aRetenir:"f(v) = 4π (M/2πRT)<sup>3/2</sup> v² e<sup>−Mv²/2RT</sup>. v<sub>mp</sub> = √(2RT/M) < v<sub>moy</sub> = √(8RT/πM) < v<sub>q</sub> = √(3RT/M) (vitesse quadratique moyenne, notée aussi v<sub>rms</sub>). Plus T augmente, plus la courbe s'étale et s'abaisse (l'aire reste égale à 1) ; plus M augmente, plus la courbe se resserre vers les faibles vitesses. La queue à haute énergie explique pourquoi la vitesse d'une réaction croît vite avec T.",
  piege:"La vitesse la plus probable n'est pas la vitesse moyenne ni la vitesse quadratique moyenne : v<sub>mp</sub> < v<sub>moy</sub> < v<sub>q</sub> (rapports 1 : 1,128 : 1,225). Attention aussi : M se met en kg/mol (et non g/mol) dans ces formules avec R = 8,314 J·mol⁻¹·K⁻¹. La boîte montre 120 molécules, agrandies et ralenties : l'histogramme compte aussi d'autres jeux de molécules, non dessinés, et fait la moyenne dans le temps : il fluctue un peu autour de la courbe.",
  build:function(k, S){
    var D = LABC, Q = CHU, c = k.canvas(620, {studio:true});
    D.adapt(c, function(w){ return w < 400 ? 606 : 620; });
    var g1 = k.select("Gaz dans la boîte", Object.keys(GAS).map(function(q){ return [q, GAS[q].n + " (M = " + S.fmt(GAS[q].M, 1) + " g/mol)"]; }), "N2", function(){ halt(); rescale(); });
    var g2 = k.select("Second gaz (courbe seule)", [["none", "aucun"]].concat(Object.keys(GAS).map(function(q){ return [q, GAS[q].n]; })), "none", function(){ halt(); });
    var tS = k.slider("Température T", 100, 1000, 10, 300, "K", function(){ halt(); rescale(); });
    var tm = k.seg("Seuil", [["n", "Aucun"], ["v", "Vitesse v₀"], ["e", "Énergie E<sub>a</sub>"]], "n", function(){ halt(); });
    var v0 = k.slider("Vitesse seuil v₀", 0, 4000, 10, 800, "m/s", function(){ halt(); });
    var ea = k.slider("Énergie seuil E<sub>a</sub> (par mole)", 0, 30, 0.5, 10, "kJ/mol", function(){ halt(); });
    k.button("▶ Relancer à vitesse égale", function(){ halt(); st.free = 0; mono(); st.mono = 1.4; }, true);
    var demo = D.demo(k, function(){ st.di = 0; begin(); });
    var ro = k.readouts(["v<sub>mp</sub> (la plus probable)", "v<sub>moy</sub> (moyenne)", "v<sub>q</sub> (quadratique)", "Fraction au-dessus du seuil", "Fraction, second gaz", "Seuil en vitesse"]);
    var nt = k.note("", "");
    var N = 120, HB = [1.45, 0.86, 0.72], DC = 0.2, F = 0.8 / 476;   /* demi-dimensions de la boîte, distance de choc, échelle : 476 m/s ↔ 0,8 unité/s */
    var st = {T:0, t:0, di:0, ya:0.42, yb:0.24, drag:null, mono:2.6, free:0, Tk:300, vx:1800, yp:2, chg:0}, G = {}, PT = [], SETS = [], H = [], rt = Q.rt(), acc = 0, acc2 = 0, smp = 0, NS = 14;   /* NS jeux de 120 molécules : un seul est dessiné, tous sont comptés */
    /* démo : 1. départ à vitesse égale, chocs, courbe, trois vitesses ; 2. T × 2 avec un seuil ; 3. He comparé à N2 */
    var SEQ = [{g:"N2", b:"none", T:300, m:"n", ax:600, d:15}, {g:"N2", b:"none", T:300, T2:600, m:"v", d:12}, {g:"He", b:"N2", T:300, m:"n", d:11}];
    function halt(){ demo.stop(); if (st.mono > 0) st.mono = 0; }
    function M1(){ return GAS[g1.value].M / 1000; }
    function begin(){ var q = SEQ[st.di]; g1.set(q.g); g2.set(q.b); tS.set(q.T); tm.set(q.m); v0.set(800); st.t = 0; if (st.di === 0){ mono(); st.mono = 2.6; } else rescale(); }
    function gauss(r){ var u = r() || 1e-9, v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(6.2832 * v); }
    function clearH(){ H = []; for (var i = 0; i < 260; i++) H.push(0); st.w = 0; st.age = 0; }
    /* T ou le gaz change : les vitesses sont multipliées par f, les classes de l'histogramme aussi (on ne repart pas de zéro) */
    function stretch(f){ var o = [], i; for (i = 0; i < H.length; i++) o.push(0); H.forEach(function(n, b){ if (!n) return; var a = b * f, z = (b + 1) * f; for (var j = Math.floor(a); j < z && j < o.length; j++) o[j] += n * (Math.min(z, j + 1) - Math.max(a, j)) / (z - a); }); H = o; }
    /* toutes les molécules à la même vitesse (v_q, donc la bonne énergie), dans des directions au hasard */
    function mono(){ var vq = Math.sqrt(3 * R * tS.value / M1()); SETS = []; for (var s = 0; s < NS; s++) SETS.push(monoSet(Q.rnd(11 + s * 7), vq)); PT = SETS[0]; st.Tk = tS.value; clearH(); sample(0.05); }
    function monoSet(r, vq){ var P = []; for (var i = 0; i < N; i++){ var x = gauss(r), y = gauss(r), z = gauss(r), l = Math.hypot(x, y, z) || 1, ix = i % 8, iy = Math.floor(i / 8) % 5, iz = Math.floor(i / 40); P.push({p:[(ix - 3.5) * 0.36 + (r() - 0.5) * 0.12, (iy - 2) * 0.34 + (r() - 0.5) * 0.1, (iz - 1) * 0.42 + (r() - 0.5) * 0.12], v:[x / l * vq, y / l * vq, z / l * vq]}); } return P; }
    /* change de gaz ou de température : on garde les directions et les rapports de vitesses, l'énergie suit T */
    function rescale(){ var f = 1; SETS.forEach(function(P, s){ var e = 0; P.forEach(function(q){ e += q.v[0] * q.v[0] + q.v[1] * q.v[1] + q.v[2] * q.v[2]; }); var g = Math.sqrt(3 * R * tS.value / M1() / (e / N)); if (!s) f = g; P.forEach(function(q){ q.v[0] *= g; q.v[1] *= g; q.v[2] *= g; }); }); if (Math.abs(f - 1) > 1e-6) stretch(f); st.Tk = tS.value; st.chg = 0; st.age = Math.max(st.age, Math.min(4, st.mix || 0)); }
    /* un pas de temps : déplacement, parois, chocs élastiques entre sphères (3D) */
    function stepSim(PT, dt, hit){ var i, j, a; for (i = 0; i < N; i++){ var q = PT[i]; for (a = 0; a < 3; a++){ q.p[a] += q.v[a] * F * dt; var lim = HB[a] - 0.08; if (q.p[a] > lim){ q.p[a] = lim; q.v[a] = -Math.abs(q.v[a]); } else if (q.p[a] < -lim){ q.p[a] = -lim; q.v[a] = Math.abs(q.v[a]); } } }
      if (hit) for (i = 0; i < N; i++){ var A = PT[i]; for (j = i + 1; j < N; j++){ var B = PT[j], dx = B.p[0] - A.p[0]; if (dx > DC || dx < -DC) continue; var dy = B.p[1] - A.p[1]; if (dy > DC || dy < -DC) continue; var dz = B.p[2] - A.p[2], d2 = dx * dx + dy * dy + dz * dz; if (d2 >= DC * DC || d2 < 1e-9) continue; var d = Math.sqrt(d2), nx = dx / d, ny = dy / d, nz = dz / d, rv = (B.v[0] - A.v[0]) * nx + (B.v[1] - A.v[1]) * ny + (B.v[2] - A.v[2]) * nz; if (rv >= 0) continue; A.v[0] += rv * nx; A.v[1] += rv * ny; A.v[2] += rv * nz; B.v[0] -= rv * nx; B.v[1] -= rv * ny; B.v[2] -= rv * nz; } } }
    /* histogramme : moyenne dans le temps, classes de 50 m/s */
    var BW = 50;
    function sample(dt){ var i; st.age += dt; var tau = Math.min(8, Math.max(0.35, st.age * 0.35)), f = Math.exp(-dt / tau); for (i = 0; i < H.length; i++) H[i] *= f; st.w = st.w * f + N * NS; SETS.forEach(function(P){ P.forEach(function(q){ var v = Math.hypot(q.v[0], q.v[1], q.v[2]), b = Math.floor(v / BW); if (b < H.length) H[b]++; }); }); }
    /* échelle de couleurs en m/s, la même pour tous les gaz et toutes les températures */
    function col(v){ var u = D.clamp(v, 0, 5000), S0 = [[0, [38, 92, 200]], [290, [30, 146, 176]], [500, [70, 164, 96]], [820, [228, 162, 30]], [1500, [224, 98, 34]], [2800, [196, 34, 44]], [5000, [98, 14, 44]]], i = 0; while (i < S0.length - 2 && u > S0[i + 1][0]) i++; var f = (u - S0[i][0]) / (S0[i + 1][0] - S0[i][0]); return "rgb(" + [0, 1, 2].map(function(z){ return Math.round(D.lerp(S0[i][1][z], S0[i + 1][1][z], f)); }).join(",") + ")"; }
    function vthr(m){ return tm.value === "v" ? v0.value : tm.value === "e" ? Math.sqrt(2 * ea.value * 1000 / (m || M1())) : null; }
    c.pointer(function(type, p){
      var g = G.g, b = G.b, inB = b && p.y > b[1] && p.y < b[1] + b[3], inG = g && p.x > g.l - 6 && p.x < g.r + 10 && p.y > g.t - 30 && p.y < g.b + 16;
      if (type === "move"){ c.cv.style.cursor = inB ? "grab" : inG ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (inB){ st.drag = {k:"r", x:p.x, y:p.y}; } else if (inG){ halt(); if (tm.value === "n") tm.set("v"); st.drag = {k:"s"}; } }
      if ((type === "down" || type === "drag") && st.drag){ if (st.drag.k === "r"){ st.ya += (p.x - st.drag.x) * 0.01; st.yb = D.clamp(st.yb + (p.y - st.drag.y) * 0.01, -1.2, 1.2); st.drag.x = p.x; st.drag.y = p.y; } else { var v = D.clamp(g.iv(p.x), 0, st.vx); if (tm.value === "v") v0.set(Math.round(v / 10) * 10); else ea.set(Math.round(M1() * v * v / 2000 * 2) / 2); k.redraw(); } }
      if (type === "up") st.drag = null;
    });
    /* ---- la boîte en perspective ---- */
    function box(ctx, x, y, w, h, thr){
      var dk = D.dk(ctx), cx = x + w / 2, cy = y + (h - 24) / 2 + 1, sa = Math.abs(Math.sin(st.ya)), ca = Math.abs(Math.cos(st.ya)), sb = Math.abs(Math.sin(st.yb)), cb = Math.cos(st.yb), EY = (HB[1] * cb + (HB[0] * sa + HB[2] * ca) * sb) * 1.14, EX = (HB[0] * ca + HB[2] * sa) * 1.12, sc = Math.min((w - 24) / 2 / Math.max(EX, 1.72), (h - 36) / 2 / Math.max(EY, 1.24)), V = [], i;
      function P(p){ var r = Q.rot(p, st.ya, st.yb), s = 1 / (1 - r[2] * 0.09); return [cx + r[0] * sc * s, cy - r[1] * sc * s, r[2], s]; }
      for (i = 0; i < 8; i++) V.push(P([(i & 1 ? 1 : -1) * HB[0], (i & 2 ? 1 : -1) * HB[1], (i & 4 ? 1 : -1) * HB[2]]));
      var FC = [[0, 1, 3, 2, [0, 0, -1]], [4, 5, 7, 6, [0, 0, 1]], [0, 1, 5, 4, [0, -1, 0]], [2, 3, 7, 6, [0, 1, 0]], [0, 2, 6, 4, [-1, 0, 0]], [1, 3, 7, 5, [1, 0, 0]]], back = [], front = [];
      FC.forEach(function(f){ (Q.rot(f[4], st.ya, st.yb)[2] > 0 ? front : back).push(f); });
      ctx.save(); D.rr(ctx, x + 1, y + 1, w - 2, h - 2, 11); ctx.clip();
      back.forEach(function(f){ ctx.beginPath(); [0, 1, 2, 3].forEach(function(z){ var q = V[f[z]]; if (z) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "rgba(130,165,225,.10)" : f[4][1] ? "rgba(120,150,190,.20)" : "rgba(140,170,210,.11)"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.40)" : "rgba(90,115,150,.45)"; ctx.lineWidth = 1.4; ctx.stroke(); });
      var it = PT.map(function(q){ var a = P(q.p), v = Math.hypot(q.v[0], q.v[1], q.v[2]), kt = F * Math.min(0.11, 0.24 / Math.max(1e-6, v * F)), t = P([q.p[0] - q.v[0] * kt, q.p[1] - q.v[1] * kt, q.p[2] - q.v[2] * kt]); return {a:a, t:t, v:v}; }); it.sort(function(a, b){ return a.a[2] - b.a[2]; });
      var r0 = Math.max(4.2, sc * 0.062);
      D.raw(ctx, function(){ it.forEach(function(q){ var cl = col(q.v), r = r0 * q.a[3]; ctx.strokeStyle = D.rgba(cl, dk ? 0.6 : 0.38); ctx.lineWidth = r * 1.1; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(q.t[0], q.t[1]); ctx.lineTo(q.a[0], q.a[1]); ctx.stroke(); D.ball(ctx, q.a[0], q.a[1], r, dk ? D.shade(cl, 0.25) : cl); if (thr != null && q.v >= thr){ ctx.strokeStyle = dk ? "#ff9a9a" : "#c8372d"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(q.a[0], q.a[1], r + 3, 0, 6.2832); ctx.stroke(); } }); });
      front.forEach(function(f){ ctx.beginPath(); [0, 1, 2, 3].forEach(function(z){ var q = V[f[z]]; if (z) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.strokeStyle = dk ? "rgba(170,200,245,.6)" : "rgba(70,95,130,.6)"; ctx.lineWidth = 1.7; ctx.stroke(); });
      ctx.restore();
    }
    function nice(sp, n){ var q = sp / n, p = Math.pow(10, Math.floor(Math.log10(q))), m = q / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    function pc(x){ var p = x * 100; return p >= 10 ? Q.fx(p, 0) + " %" : p >= 0.095 ? Q.fx(p, 1) + " %" : p > 0 ? (p < 1e-30 ? "≈ 0 %" : Q.num(p, 2) + " %") : "0 %"; }
    /* échelle des vitesses : selon le gaz le plus léger et T ; figée tant que T bouge */
    function axisT(){ var q = demo.on ? SEQ[st.di] : null, T = Math.max(450, q ? q.ax || q.T2 || q.T : tS.value), m = Math.min(M1(), g2.value === "none" ? 9 : GAS[g2.value].M / 1000), v = 2.9 * Math.sqrt(2 * R * T / m), s = v > 3000 ? 500 : 200, Ty = q ? q.T : Math.min(tS.value, 300), my = Math.max(M1(), g2.value === "none" ? 0 : GAS[g2.value].M / 1000); return {v:Math.ceil(v / s) * s, y:0.8302 / Math.sqrt(2 * R * Ty / my) * 1000}; }
    function render(){
      var ctx = c.ctx, W = c.W, HH = c.H, ph = W < 400, dk = D.dk(ctx), T = Math.round(tS.value), A = GAS[g1.value], B = g2.value === "none" || g2.value === g1.value ? null : GAS[g2.value], m = M1(), f1 = maxw(m, T), vmp = Math.sqrt(2 * R * T / m), vav = Math.sqrt(8 * R * T / (Math.PI * m)), vq = Math.sqrt(3 * R * T / m), thr = vthr(), i, hal = Q.halo(ctx);
      var P1 = demo.on && st.di === 0, tt = st.t, showC = P1 ? D.clamp((tt - 6.2) / 1.6, 0, 1) : st.mono > 0 ? 0 : 1, mk = P1 ? [tt > 8.4, tt > 9.5, tt > 10.6] : [st.mono <= 0, st.mono <= 0, st.mono <= 0], frA = thr == null ? null : fracAbove(m, T, thr), thB = B && thr != null ? vthr(B.M / 1000) : null, frB = thB == null ? null : fracAbove(B.M / 1000, T, thB), gas = A.n.replace(" (vapeur)", "");
      v0.el.parentNode.style.display = tm.value === "v" ? "" : "none"; ea.el.parentNode.style.display = tm.value === "e" ? "" : "none";
      c.clear(); D.bg(ctx, W, HH, 24);
      var o = {h:ph ? 70 : 76, ss:15.5, chip:gas + " · " + T + " K", cc:D.INK, cs:ph ? 14 : 15};
      if (st.mono > 0){ o.big = "toutes à " + Q.fx(vq, 0) + " m/s"; o.small = ["même vitesse au départ : et après les chocs ?", "et après les chocs ?"]; o.sc = D.INK; }
      else if (P1 && !mk[1]){ o.big = !mk[0] ? "les vitesses se répartissent" : "v_{mp} = " + Q.fx(vmp, 0) + " m/s"; o.bs = mk[0] ? 28 : 24; o.small = !showC ? "chaque choc change la vitesse des deux molécules" : !mk[0] ? ["l'histogramme rejoint la courbe de Maxwell–Boltzmann", "l'histogramme rejoint la courbe théorique"] : "la vitesse la plus probable : le sommet de la courbe"; }
      else if (thr != null){ o.big = pc(frA) + " dépassent " + (tm.value === "e" ? S.fmt(ea.value, 1) + " kJ/mol" : Q.fx(thr, 0) + " m/s"); o.bs = 26; o.bc = D.RED; o.small = demo.on && st.di === 1 ? (T === 300 ? ["peu de molécules très rapides. Et si T double ?", "et si T double ?"] : (T === 600 ? ["T × 2 : bien plus de molécules rapides, v_{moy} = " + Q.fx(vav, 0) + " m/s", "T × 2 : v_{moy} = " + Q.fx(vav, 0) + " m/s"] : ["on chauffe : plus de molécules rapides, v_{moy} = " + Q.fx(vav, 0) + " m/s", "on chauffe : v_{moy} = " + Q.fx(vav, 0) + " m/s"])) : B && tm.value === "e" ? ["même T, même E_{a} : même fraction, quel que soit le gaz", "même fraction, quel que soit le gaz"] : B ? ["pour " + B.n.replace(" (vapeur)", "") + " à la même T : " + pc(frB) + " dépassent " + Q.fx(thr, 0) + " m/s", "pour " + B.n.replace(" (vapeur)", "") + " : " + pc(frB)] : ["seuil : " + (tm.value === "e" ? "E_{a} = " + S.fmt(ea.value, 1) + " kJ/mol, soit v₀ = " : "v₀ = ") + Q.fx(thr, 0) + " m/s · v_{moy} = " + Q.fx(vav, 0) + " m/s", "seuil : v₀ = " + Q.fx(thr, 0) + " m/s"]; }
      else { o.big = "v_{moy} = " + Q.fx(vav, 0) + " m/s"; o.small = B ? B.n.replace(" (vapeur)", "") + " à la même T : v_{moy} = " + Q.fx(Math.sqrt(8 * R * T / (Math.PI * B.M / 1000)), 0) + " m/s" : "v_{mp} = " + Q.fx(vmp, 0) + " · v_{moy} = " + Q.fx(vav, 0) + (P1 && !mk[2] ? "" : " · v_{q} = " + Q.fx(vq, 0)) + " m/s"; }
      Q.head(ctx, W, o);
      var y1 = 20 + o.h, h1 = ph ? 244 : 256, y2 = y1 + h1 + 10, h2 = HH - y2 - 10; D.card(ctx, 10, y1, W - 20, h1); D.card(ctx, 10, y2, W - 20, h2); G.b = [10, y1, W - 20, h1];
      box(ctx, 10, y1, W - 20, h1, thr);
      D.T(ctx, "couleur = vitesse", 24, y1 + h1 - 14, {s:13, w:700, a:"left", c:D.MUT, halo:hal}); D.T(ctx, "↻ tourne la boîte", W - 24, y1 + h1 - 14, {s:12, w:700, a:"right", c:D.MUT, halo:hal});
      /* ---- histogramme et courbe ---- */
      var l = 24 + 34, r = W - 34, t = y2 + 58, b = y2 + h2 - 36, vx = st.vx, yp = st.yp * 1.16; G.g = {l:l, r:r, t:t, b:b, iv:function(px){ return (px - l) / (r - l) * vx; }};
      function X(v){ return l + v / vx * (r - l); } function Y(f){ return b - f / yp * (b - t); }
      D.T(ctx, "f(v)  (10⁻³ s/m)", 24, y2 + 16, {s:13, w:800, a:"left"}); D.T(ctx, "v (m/s)", r, b + 26, {s:13, w:800, a:"right"});
      var sx = nice(vx, ph ? 4 : 6), sy = nice(yp, 4), q; for (q = 0; q <= yp * 1.001; q += sy) if (q){ D.line(ctx, [[l, Y(q)], [r, Y(q)]], D.rgba(D.INK, 0.07), 1); D.T(ctx, S.fmt(q, 2), l - 6, Y(q), {s:12, w:700, a:"right", c:D.MUT}); }
      for (q = 0; q <= vx * 1.0001; q += sx) D.T(ctx, Q.fx(q, 0), X(q), b + 12, {s:12, w:700, c:D.MUT});
      /* classes de 50 m/s, regroupées pour les gaz rapides */
      var grp = Math.max(1, Math.round(vmp / 400)), bw = grp * BW; ctx.save(); ctx.beginPath(); ctx.rect(l, t - 2, r - l, b - t + 2); ctx.clip();
      if (st.w > 0) for (i = 0; i * bw < vx; i++){ var n = 0, j; for (j = 0; j < grp; j++) n += H[i * grp + j] || 0; var dens = n / st.w / bw * 1000, y0 = Y(dens), xa = X(i * bw), xb = X((i + 1) * bw), cl = col((i + 0.5) * bw); if (dens <= 0) continue; D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.shade(cl, 0.2) : cl, 0.72); ctx.fillRect(xa + 0.8, y0, xb - xa - 1.6, b - y0); }); }
      function curve(f, u){ var P = []; for (i = 0; i <= 160 * u; i++){ var v = vx * i / 160; P.push([X(v), Y(f(v) * 1000)]); } return P; }
      if (thr != null && thr < vx && st.mono <= 0){ var AR = [[X(thr), b]]; for (i = 0; i <= 80; i++){ var vv = thr + (vx - thr) * i / 80; AR.push([X(vv), Y(f1(vv) * 1000)]); } AR.push([X(vx), b]); ctx.beginPath(); AR.forEach(function(p, z){ if (z) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fillStyle = dk ? "rgba(255,122,122,.35)" : "rgba(200,55,45,.30)"; ctx.fill(); }
      if (T !== 300 && showC >= 1) D.line(ctx, curve(maxw(m, 300), 1), D.rgba(D.INK, 0.45), 2, [6, 5]);
      if (B) D.line(ctx, curve(maxw(B.M / 1000, T), 1), "#b4650a", 3); if (showC > 0) D.line(ctx, curve(f1, showC), D.INK, 3.2);
      ctx.restore();
      D.line(ctx, [[l, t - 4], [l, b], [r, b]], D.rgba(D.INK, 0.45), 1.4);
      /* trois vitesses : traits verticaux, étiquettes étagées à droite */
      var fz = ph ? 13.5 : 14.5, LB = [[vmp, "v_{mp} = " + Q.fx(vmp, 0), "#7a3fc0"], [vav, "v_{moy} = " + Q.fx(vav, 0), D.BLUE], [vq, "v_{q} = " + Q.fx(vq, 0), D.GREEN]], tight = X(vmp) - 5 - D.tw(ctx, "v_{mp} = " + Q.fx(vmp, 0), fz, 800) < 24, rowY = tight ? [y2 + 36, y2 + 52, y2 + 68] : [y2 + 38, y2 + 38, y2 + 56];
      LB.forEach(function(e, z){ if (!mk[z] || e[0] > vx) return; var px = X(e[0]), left = z === 0 && !tight; D.line(ctx, [[px, b], [px, rowY[z] + (left ? 8 : 0)]], e[2], 2, [5, 4]); D.T(ctx, e[1], left ? px + 2 : px + 6, rowY[z] - (left ? 1 : 0), {s:fz, w:800, a:left ? "right" : "left", c:e[2], halo:hal}); });
      /* noms des courbes */
      if (B){ var nb = B.n.replace(" (vapeur)", ""), xr = r, wb = D.tw(ctx, nb, 15, 800), wg = D.tw(ctx, gas, 15, 800); D.T(ctx, nb, xr, y2 + 16, {s:15, w:800, a:"right", c:"#b4650a"}); D.line(ctx, [[xr - wb - 26, y2 + 16], [xr - wb - 7, y2 + 16]], "#b4650a", 3.4); xr -= wb + 42; D.T(ctx, gas, xr, y2 + 16, {s:15, w:800, a:"right"}); D.line(ctx, [[xr - wg - 26, y2 + 16], [xr - wg - 7, y2 + 16]], D.INK, 3.4); xr -= wg + 42; }
      if (T !== 300 && showC >= 1){ var v3 = Math.sqrt(600 * R / m), kx = T > 300 ? 0.76 : 1.5, x3 = X(v3 * kx) + (T > 300 ? -5 : 6), w3 = D.tw(ctx, "300 K", 13, 800);
        /* nom de la courbe à 300 K : à côté d'elle, sinon dans la légende (deux gaz) ou au-dessus de son sommet */
        if (T > 300 && x3 - w3 < l + 3 && B && xr - 26 - w3 > 34 + D.tw(ctx, "f(v)  (10⁻³ s/m)", 13, 800)){ D.T(ctx, "300 K", xr, y2 + 16, {s:13, w:800, a:"right", c:D.MUT}); D.line(ctx, [[xr - w3 - 25, y2 + 16], [xr - w3 - 6, y2 + 16]], D.rgba(D.INK, 0.45), 2, [6, 5]); }
        else if (T > 300 && x3 - w3 < l + 3) D.T(ctx, "300 K", Math.max(X(v3), l + 4 + w3 / 2), Y(maxw(m, 300)(v3) * 1000) - 11, {s:13, w:800, c:D.MUT, halo:hal});
        else D.T(ctx, "300 K", x3, Y(maxw(m, 300)(v3 * kx) * 1000), {s:13, w:800, a:T > 300 ? "right" : "left", c:D.MUT, halo:hal}); }
      if (thr != null && thr <= vx && st.mono <= 0){ D.line(ctx, [[X(thr), t + 36], [X(thr), b]], D.RED, 2.4); if (thB != null && tm.value === "e" && thB <= vx) D.line(ctx, [[X(thB), t + 36], [X(thB), b]], "#b4650a", 2.4, [7, 4]); D.grip(ctx, X(thr), t + 36, D.RED, 8); var tx = "seuil " + Q.fx(thr, 0) + " m/s", wt = D.tw(ctx, tx, 14, 800), tl = X(thr) + 14 + wt < r, lx = X(thr) + (tl ? 14 : -14), cut = false;
        /* l'étiquette ne se pose jamais sur une courbe : si le seuil est sous le pic, elle va à droite, dans la partie vide */
        for (i = 0; i <= 12; i++){ var vl = G.g.iv(lx + (tl ? 1 : -1) * wt * i / 12); [f1, B ? maxw(B.M / 1000, T) : f1, T !== 300 ? maxw(m, 300) : f1].forEach(function(f){ if (vl > 0 && Y(f(vl) * 1000) < t + 48) cut = true; }); }
        LB.forEach(function(e, z){ if (mk[z] && e[0] <= vx && X(e[0]) > lx - (tl ? 4 : wt + 4) && X(e[0]) < lx + (tl ? wt + 4 : 4)) cut = true; });
        if (cut){ lx = r; tl = false; } D.T(ctx, tx, lx, t + 37, {s:14, w:800, a:tl ? "left" : "right", c:D.RED, halo:hal}); }
      if (st.mono > 0){ /* barre de départ bien plus haute que l'échelle : marque de coupure et valeur vraie */
        var b0 = (Math.floor(vq / bw) + 0.5) * bw, xm = X(b0), hb = (X(bw) - X(0)) / 2 + 5; [0, 6].forEach(function(z){ D.line(ctx, [[xm - hb, t + 27 + z], [xm - hb / 3, t + 20 + z], [xm + hb / 3, t + 27 + z], [xm + hb, t + 20 + z]], "#ffffff", 3); }); D.T(ctx, "f = " + S.fmt(1000 / bw, 0), xm, t - 13, {s:15, w:800, halo:hal}); D.T(ctx, "toutes à " + Q.fx(vq, 0) + " m/s", X(vq) + 18, t + 18, {s:15, w:800, a:"left"}); }
      else if (thr == null && !B && !P1) D.T(ctx, "touche le graphe : seuil", r, y2 + 16, {s:12, w:700, a:"right", c:D.MUT});
      /* lectures */
      ro.set(0, Q.fx(vmp, 0) + " m/s"); ro.set(1, Q.fx(vav, 0) + " m/s"); ro.set(2, Q.fx(vq, 0) + " m/s"); ro.set(3, thr == null ? "choisis un seuil" : pc(frA)); ro.set(4, frB == null ? "—" : pc(frB)); ro.set(5, thr == null ? "—" : Q.fx(thr, 0) + " m/s");
      var ex = ""; if (tm.value === "e") ex = " E<sub>a</sub>/RT = " + S.fmt(ea.value, 1) + "·10³/(8,314 × " + T + ") = " + S.fmt(ea.value * 1000 / (R * T), 2) + " : la fraction de molécules assez énergiques croît très vite quand ce rapport diminue (facteur e<sup>−E<sub>a</sub>/RT</sup>).";
      nt.set("v<sub>moy</sub> = √(8RT/πM) = √(8 × 8,314 × " + T + " / (π × " + S.fmt(A.M / 1000, 6) + ")) = " + Q.fx(vav, 0) + " m/s. " + (thr == null ? "L'aire sous la courbe vaut 1 : la courbe donne la répartition des vitesses, pas le nombre de molécules." : "Fraction de molécules de " + gas + " au-dessus du seuil : <b>" + pc(frA) + "</b>." + (B ? " Pour " + B.n + " : " + pc(frB) + (tm.value === "e" ? ". Même température et même énergie seuil : la fraction est la même quel que soit le gaz (v₀ change, pas ½Mv₀²)." : ".") : "") + ex + (thr > vx ? " Le seuil sort de l'échelle du graphe." : "")), "ok");
    }
    mono(); (function(){ var a = axisT(); st.vx = a.v; st.yp = a.y; })();
    k.draw(render);
    var lp = k.loop(function(){ var dt = rt(), n, i; st.T += dt; if (!st.drag) st.ya += Math.sin(st.T * 0.25) * dt * 0.03;
      if (demo.on){ st.t += dt; var q = SEQ[st.di]; if (q.T2){ var T = D.lerp(q.T, q.T2, D.ease((st.t - 2.4) / 2.4)); T = Math.round(T / 10) * 10; if (T !== tS.value){ tS.set(T); rescale(); } } if (st.t > q.d){ st.di = (st.di + 1) % SEQ.length; begin(); } }
      st.mix = st.mono > 0 ? 0 : (st.mix || 0) + dt;   /* temps écoulé depuis le début des chocs */
      if (st.mono > 0){ st.mono -= dt; if (st.mono <= 0) st.age = 0; }
      st.chg += dt; if (demo.on || st.chg > 0.45){ var a = axisT(), z = 1 - Math.exp(-dt * 5); st.vx = Math.abs(a.v - st.vx) < 2 ? a.v : st.vx + (a.v - st.vx) * z; st.yp = Math.abs(a.y - st.yp) < 0.004 ? a.y : st.yp + (a.y - st.yp) * z; }
      acc = Math.min(acc + dt, 0.1); while (acc >= 1 / 90){ stepSim(PT, 1 / 90, st.mono <= 0); acc -= 1 / 90; smp += 1 / 90; if (smp >= 0.07){ sample(smp); smp = 0; } }
      acc2 = Math.min(acc2 + dt, 0.12); while (acc2 >= 1 / 30){ for (n = 1; n < SETS.length; n++) stepSim(SETS[n], 1 / 30, st.mono <= 0); acc2 -= 1 / 30; }
      render(); });
    lp.play();
  }
});
})();
