/* Scène animée de la page chimie/configuration-electronique/ : simulation SFA originale (vague 7, 28/12/2026). Fichier assemblé : aides de dessin, données, scène. */
(function(){
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
var LABC = (function(){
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
/* aides communes de la vague 7 : nombres, textes, bandeau, graphe ; bloc privé de ce fichier */
var X = (function(){
  var X = {}, D = X.D = Object.create(LABC);
  /* textes : indices et exposants dessinés avec les vrais chiffres de la police, surélevés ou abaissés (« 10⁻³ », « SO₄²⁻ », « U_s », « R_{ch} », « 10^{2,8} ») ; les caractères Unicode ⁰⁴⁻ viennent d'une autre police et s'alignent mal */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {};
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /(→)|_\{([^}]*)\}|_([A-Za-z0-9]+)|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]);
      out.push(m[1] ? ["→", 3] : m[2] != null ? [m[2], 1] : m[3] != null ? [m[3], 1] : m[4] != null ? [m[4], 2] : m[5] != null ? [m[5].replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : UP.indexOf(c); }), 2] : [m[6].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (Object.keys(PC).length > 3000) PC = {}; return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ if (p[1] === 3){ v += s * 0.95; return; } ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle"; ctx.lineJoin = "round";
    /* « → » n'est pas dans la police : trait et pointe dessinés */
    function fleche(a, b, yy, st){ var h = s * 0.26, c0 = ctx.strokeStyle, l0 = ctx.lineWidth; ctx.lineCap = "round"; if (!st) ctx.strokeStyle = o.c || D.INK; ctx.lineWidth = s * 0.115 + (st ? l0 : 0); ctx.beginPath(); ctx.moveTo(a, yy); ctx.lineTo(b, yy); ctx.moveTo(b - h, yy - h); ctx.lineTo(b, yy); ctx.lineTo(b - h, yy + h); ctx.stroke(); ctx.strokeStyle = c0; ctx.lineWidth = l0; }
    function pass(st){ var xx = x0; P.forEach(function(p){ if (p[1] === 3){ fleche(xx + s * 0.06, xx + s * 0.86, y + s * 0.02, st); xx += s * 0.95; return; } var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
    if (o.halo) D.raw(ctx, function(){ ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; pass(1); }); ctx.fillStyle = o.c || D.INK; pass(0); ctx.restore(); return tw; };
  D.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, w = D.tagW(ctx, t, o), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, nk = D.dk(ctx) && !o.bg;
    D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = nk ? D.N.tag : o.bg || "rgba(255,255,255,.94)"; ctx.fill(); }); ctx.strokeStyle = nk && !o.stroke ? D.N.edge : o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke();
    D.T(ctx, t, x0 + 7, y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  D.tagW = function(ctx, t, o){ o = o || {}; return D.tw(ctx, t, o.s || 12, o.w || 800) + 14; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.mn = 11;   /* corps minimal en pixels logiques : 11 px réels à l'écran */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  X.u = function(t, a, b){ return D.clamp((t - a) / (b - a), 0, 1); };
  X.hs = function(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); };
  /* ---- nombres : d décimales (zéros gardés), n chiffres significatifs, puissances de dix ---- */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  X.th = function(n){ return String(n).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); };   /* 1 000 : espace fine */
  X.sup = function(n){ return String(n).replace("-", "⁻").replace(/\d/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹"[+d]; }); };
  X.rd = function(x, n){ return x === 0 ? 0 : +Number(x).toPrecision(n); };   /* valeur arrondie telle qu'affichée */
  X.ex = function(x){ return +Number(x).toExponential(12).split("e")[1]; };
  X.sci = function(x, n){ var p = Number(x).toExponential(n - 1).split("e"); return (p[0].charAt(0) === "-" ? "−" : "") + p[0].replace("-", "").replace(".", ",") + (+p[1] === 0 ? "" : "·10" + X.sup(+p[1])); };
  /* n chiffres significatifs : écriture décimale entre 0,01 et 10ⁿ, sinon puissance de dix */
  X.sg = function(x, n){ if (x === 0) return "0"; var r = X.rd(x, n), e = +Math.abs(r).toExponential().split("e")[1]; return e >= -2 && e < n ? X.fx(r, n - 1 - e) : X.sci(r, n); };
  /* rapport en clair : « 630 », « 4 300 », puis puissance de dix */
  X.fois = function(f){ return f < 9950 ? X.th(+f.toPrecision(2)) : X.sci(f, 2); };
  X.htm = function(s){ return String(s).replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, function(m, q){ return "10<sup>" + q.replace(/⁻/g, "−").replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, function(d){ return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(d); }) + "</sup>"; }); };
  /* plus petit nombre de chiffres (n0 à n1) pour lequel ok(n) est vrai : l'opération écrite redonne le résultat écrit */
  X.fit = function(ok, n0, n1){ for (var n = n0; n <= n1; n++) if (ok(n)) return n; return n1; };
  /* ---- textes ---- */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  X.fit2 = function(ctx, t, w, s){ while (s > 11 && D.tw(ctx, t, s, 800) > w) s -= 0.5; return s; };   /* corps qui tient dans la largeur */
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += D.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, halo){ var w = X.segW(ctx, P, s), x0 = a === "right" ? x - w : a === "center" ? x - w / 2 : x; P.forEach(function(p){ x0 += D.T(ctx, p[0], x0, y, {s:s, w:800, a:"left", c:p[1] || D.INK, halo:halo, hw:4.5}); }); return w; };
  X.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "rgba(255,255,255,.95)"; };   /* liseré à la couleur de la carte, clair ou nuit */
  /* bandeau du haut : grande valeur (segments colorés), phrase (de la plus longue à la plus courte), pastille à droite ; renvoie le y suivant */
  X.head = function(ctx, W, big, small, chip, o){ o = o || {};
    var mob = W < 420, hh = 72, s = mob ? 23 : 27; if (typeof big === "string") big = [[big]];
    D.card(ctx, 10, 10, W - 20, hh);
    var cs = mob ? 12 : 13, cw = chip && chip.t ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0;
    while (s > (o.mn || 15) && X.segW(ctx, big, s) + cw > W - 48) s -= 0.5;
    var bw = X.seg(ctx, big, 24, 10 + hh * 0.38, s, "left");
    if (cw && 24 + bw + cw < W - 18) D.tag(ctx, chip.t, W - 22, 10 + hh * 0.38, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    var ss = mob ? Math.max(13, X.mn * 1.09) : 14, sw = o.sw || 600; if (o.ss) ss = o.ss; var m2 = X.mn * 1.09, t = X.pick(ctx, small, Math.max(m2, ss - 2), sw, W - 46); while (ss > m2 && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(m2, ss - 0.5); while (ss > X.mn && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(X.mn, ss - 0.25);
    D.T(ctx, t, 24, 10 + hh * 0.76, {s:ss, w:sw, a:"left", c:o.sc || D.MUT});
    return 10 + hh + 8;
  };
  /* titre d'étape en haut d'une scène (deux lignes au plus) */
  X.step = function(ctx, t, x, y, mw, c, s){ s = s || 16; while (s > 14 && D.tw(ctx, t, s, 800) > mw) s -= 0.5; var L = [t];
    if (D.tw(ctx, t, s, 800) > mw){ var w = t.split(" "), l = ""; while (w.length > 1 && D.tw(ctx, (l + " " + w[0]).trim(), s, 800) <= mw) l = (l + " " + w.shift()).trim(); L = [l, w.join(" ")]; }
    L.forEach(function(q, j){ D.T(ctx, q, x, y + j * (s + 4), {s:s, w:800, a:"left", c:c || D.INK, halo:X.halo(ctx), hw:5}); }); return y + (L.length - 1) * (s + 4) + s / 2; };
  /* graphe dans une carte : quadrillage léger, axes, graduations [[v, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B};
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); };
    a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; ctx.lineWidth = 1;
    D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)"; (o.xt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(a.X(t[0]), T); ctx.lineTo(a.X(t[0]), B); ctx.stroke(); }); (o.yt || []).forEach(function(t){ ctx.beginPath(); ctx.moveTo(L, a.Y(t[0])); ctx.lineTo(R, a.Y(t[0])); ctx.stroke(); }); });
    (o.xt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], a.X(t[0]), B + 12, {s:Math.max(12, X.mn), w:600, c:D.MUT}); }); (o.yt || []).forEach(function(t){ if (t[1] != null) D.T(ctx, t[1], L - (o.gy || 7), a.Y(t[0]), {s:Math.max(12, X.mn), w:600, c:D.MUT, a:"right"}); });
    D.raw(ctx, function(){ D.line(ctx, [[L, T - 5], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); });
    if (o.yl) D.T(ctx, o.yl, o.ylx == null ? L - 26 : o.ylx, T - 16, {s:13, w:800, c:D.INK, a:"left"}); if (o.xl) D.T(ctx, o.xl, R, B + 27, {s:13, w:800, c:D.INK, a:"right"});
    return a; };
  X.clipFn = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L + 1, a.B - a.T + 3); ctx.clip(); fn(); ctx.restore(); };
  X.pts = function(a, f, x0, x1, n){ var P = []; for (var i = 0; i <= n; i++){ var x = x0 + (x1 - x0) * i / n; P.push([a.X(x), a.Y(f(x))]); } return P; };
  /* point du graphe : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  X.inBox = function(R, p, m){ m = m || 0; return R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  return X;
})();
var D = X.D;
/* ---- ions, électrons, atomes ---- */
function boule(ctx, x, y, r, col, t, ts, tc){ if (r <= 0.3) return; D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.32)"; ctx.lineWidth = 0.9; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); if (t) D.T(ctx, t, x, y + 0.5, {s:ts || 11, w:800, c:tc || "#ffffff"}); }); }
/* texte en segments [texte, couleur] qui rétrécit pour tenir dans mw ; centré en x (ou à gauche, a = "left") */
function segFit(ctx, P, x, y, s, mw, a, halo){ while (s > X.mn && X.segW(ctx, P, s) > mw) s = Math.max(X.mn, s - 0.5); X.seg(ctx, P, x, y, s, a || "center", halo); return s; }
function txt(ctx, L, x, y, s, mw, o){ var t = X.pick(ctx, L, Math.max(12, X.mn, s - 2.5), (o && o.w) || 800, mw); o = o || {}; while (s > X.mn && D.tw(ctx, t, s, o.w || 800) > mw) s = Math.max(X.mn, s - 0.5); o.s = s; o.w = o.w || 800; return D.T(ctx, t, x, y, o); }
/* arrondi « à la main » : la moitié s'éloigne de zéro, comme on arrondit sur papier (1,0825 → 1,083) */
function arr(v, d){ var q = Math.pow(10, d), r = Math.round(Math.abs(v) * q + 1e-6) / q; return v < 0 && r ? -r : r; }
/* ---- déroulement commun : temps de la réaction (st.t), démo en boucle, curseur d'avancement, lecture / pause ---- */
/* courbe de temps : K = [[t, f], …] → position f dans la suite d'images clés, adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
function win(t, a, b, c, d){ return Math.min(X.u(t, a, b), 1 - X.u(t, c, d)); }   /* apparaît entre a et b, s'efface entre c et d */
/* o = {fin() : durée utile, hold : pause finale, cas : [réglages de la démo], pose(cas), av : libellé du curseur, rejoue() : quitte un réglage libre avant de relire la scène} */
function banc(k, o){ var st = {t:0, dt:0, play:true, i:0, T:0}, tick = X.clock(), av, pB, demo;
  function stop(){ demo.stop(); }
  st.stop = stop; st.go = function(){ st.t = 0; st.play = true; st.tourne = 0; lab(); }; function lab(){ var l = st.play && st.t < o.fin() ? "Pause" : "Lecture"; if (pB.textContent !== l) pB.textContent = l; }
  st.mk = function(){ av = o.av === false ? {value:0, set:function(){}} : k.slider(o.av || "Avancement de la réaction", 0, 100, 1, 0, "%", function(v){ stop(); st.play = false; if (o.rejoue) o.rejoue(); st.t = v / 100 * o.fin(); lab(); }); st.av = av;
    pB = k.button("Pause", function(){ stop(); if (o.rejoue) o.rejoue(); if (st.t >= o.fin()){ st.t = 0; st.play = true; } else st.play = !st.play; lab(); }, true); demo = D.demo(k, function(){ st.i = 0; o.pose(o.cas[0]); st.go(); }); st.demo = demo; };
  st.run = function(){ k.loop(function(){ var d = tick(); st.T += d; st.dt = d; if (st.play){ st.t += d; if (demo.on && st.t > o.fin() + o.hold){ st.i = (st.i + 1) % o.cas.length; o.pose(o.cas[st.i]); st.t = 0; } if (!demo.on && st.t >= o.fin()){ st.t = o.fin(); st.play = false; } } var p = Math.min(100, st.t / o.fin() * 100); if (o.av !== false && (Math.abs(p - av.value) >= 0.6 || p === 100 && av.value !== 100)) av.set(p); lab(); k.redraw(); }).play(); };
  return st; }
/* tourner la vue en glissant, ou toucher : renvoie le gestionnaire ; tap(p) est appelé si le doigt n'a presque pas bougé */
function gestes(c, st, V, o){ var a = null, mv = 0; c.pointer(function(type, p){
    if (type === "move"){ c.cv.style.cursor = o.cur ? o.cur(p) : "grab"; return; }
    if (type === "down"){ st.stop(); a = p; mv = 0; st.zone = o.zone ? o.zone(p) : "vue"; if (st.zone !== "vue" && o.drag) o.drag(st.zone, p, true); }
    else if (type === "drag" && a){ mv += Math.hypot(p.x - a.x, p.y - a.y); if (st.zone === "vue"){ M.spin(V, p, a, o.lim); st.tourne = 1; } else if (o.drag) o.drag(st.zone, p, false); a = p; }
    else if (type === "up"){ if (a && mv < 5 && o.tap) o.tap(p, st.zone); a = null; st.zone = null; } }); }
/* graphe esquissé dans une carte : axes fléchés sans graduation (« allure ») */
function axesAllure(ctx, L, T, R, B, yl, xl){ var dk = D.dk(ctx), col = dk ? "#8a97aa" : "#5f6b7a"; D.raw(ctx, function(){ D.arrow(ctx, L, B, L, T, col, 1.5, 7); D.arrow(ctx, L, B, R, B, col, 1.5, 7); }); if (yl) D.T(ctx, yl, L + 8, T + 5, {s:13, w:700, c:D.MUT, a:"left"}); if (xl) D.T(ctx, xl, R, B + 12, {s:13, w:700, c:D.MUT, a:"right"}); }
function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
/* toile : hauteur logique H ; sous 335 px de large, on dessine pour 335 px et on réduit l'ensemble (pointeur ramené à la même échelle) */
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
/* scénario : étapes {d (durée), f (image clé visée), mv (durée du mouvement), w (attente avant de bouger)} */
function scen(L){ var t = 0; L.forEach(function(s){ s.t0 = t; t += s.d; s.t1 = t; }); L.T = t; L.at = function(t){ var i = 0; while (i < L.length - 1 && t >= L[i].t1) i++; var s = L[i], p = i ? L[i - 1].f : L.f0 || 0, w = s.w || 0, u = t - s.t0; return {i:i, s:s, u:u, f:s.f == null ? p : D.lerp(p, s.f, D.ease((u - w) / Math.min(s.mv || 9, s.d - w - 0.1)))}; }; var f = 0; L.forEach(function(s){ if (s.f == null) s.f = f; f = s.f; }); return L; }
/* bandeau : la plus longue version qui tient */
function tete(ctx, W, big, sm, col, chip, ss, fx){ var mob = W < 420, s = mob ? 21 : 25, mx = W - 50 - (chip && !mob ? D.tagW(ctx, chip.t, {s:13}) + 12 : 0); X.head(ctx, W, [[X.pick(ctx, big, s, 800, mx), col || D.INK]], sm, mob ? null : chip, {sw:700, sc:D.INK, ss:ss, fx:fx}); }
/* paragraphe : coupe aux espaces ; renvoie le y de la ligne suivante */
function para(ctx, t, x, y, mw, s, o){ var w = [], l = "", L = []; o = o || {}; String(t).replace(/ (?=[:;?!»])/g, "\u00a0").split(" ").forEach(function(q){ if (D.tw(ctx, q, s, o.w || 700) <= mw){ w.push(q); return; } q.replace(/-/g, "-\u0002").split("\u0002").forEach(function(z, i){ w.push(i ? "\u0001" + z : z); }); }); w.forEach(function(q){ var col = q.charAt(0) === "\u0001"; if (col) q = q.slice(1); var z = l ? l + (col ? "" : " ") + q : q; if (D.tw(ctx, z, s, o.w || 700) > mw && l){ L.push(l); l = q; } else l = z; }); L.push(l); L.forEach(function(q, i){ D.T(ctx, q, x, y + i * (s + 4), {s:s, w:o.w || 700, c:o.c || D.INK, a:o.a || "left", halo:o.halo}); }); return y + L.length * (s + 4); }
function melange(a, b, u){ return a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }); }
function rgbs(c, a){ return "rgba(" + c.join(",") + "," + (a == null ? 1 : a) + ")"; }
/* pastille ronde qui voyage (H⁺ bleu, e⁻ rouge) */
function grain(ctx, x, y, t, al){ var r = 10, plus = t === "H⁺"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = plus ? M.PLUS : M.MOINS; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); D.T(ctx, t, x, y + 0.5, {s:12, w:800, c:"#ffffff"}); ctx.restore(); }); }
/* caméra : cam(s, i, f0) dit, pour l'étape s, les atomes cités {A, fr (instants regardés), dir, face, up} ; l'angle est cherché une fois par étape, puis la vue y glisse ; au changement de cas elle y saute */
function camera(st, Q, q, V, i, cam){ Q.vu = Q.vu || []; function v(i){ if (Q.vu[i]) return Q.vu[i]; var s = Q.L[i], p = i ? v(i - 1) : null, f0 = i ? Q.L[i - 1].f : 0, o = cam(s, i, f0), fr = o && (o.fr || [D.lerp(f0, s.f, 0.5), s.f]); if (!o) return (Q.vu[i] = p || [0.3, 0.3]); if (o.fixe) return (Q.vu[i] = o.fixe); if (o.garde && p) return (Q.vu[i] = p); o.prev = p || o.prev; return (Q.vu[i] = M.vue(fr.map(function(f){ return f.length ? M.etat(q, f[0], f[1]) : M.etat(q, f); }), o.A, o)); }
  var w = v(i); if (!Q.pret){ Q.pret = 1; if (!st.tourne){ V.a = w[0]; V.b = w[1]; } st.cam = null; } if (st.tourne || st.zone) return; var e = Math.min(1, st.dt * 3.4); V.a += (w[0] + 0.05 * Math.sin(st.T * 0.7) - V.a) * e; V.b += (w[1] - V.b) * e; }
/* cadrage : tous les atomes visibles des images clés de l'étape tiennent dans R, sans à-coup ; l'image du moment est ramenée dans R2 si elle en sortait */
function boite(V, S, lim, B){ S.P.forEach(function(p, i){ if (S.al[i] <= lim) return; var r = M.rot(V.o ? M.sub(p, V.o) : p, V.a, V.b), s = 1 / (1 - r[2] * 0.022), h = M.EL[S.e[i]][1] * s; B[0] = Math.min(B[0], r[0] * s - h); B[1] = Math.min(B[1], r[1] * s - h); B[2] = Math.max(B[2], r[0] * s + h); B[3] = Math.max(B[3], r[1] * s + h); }); return B; }
function vise(B, R, max){ var sc = Math.min(max, (R[2] - R[0]) / (B[2] - B[0] + 0.05), (R[3] - R[1]) / (B[3] - B[1] + 0.05)); return {sc:sc, cx:(R[0] + R[2]) / 2 - (B[0] + B[2]) / 2 * sc, cy:(R[1] + R[3]) / 2 + (B[1] + B[3]) / 2 * sc}; }
function cadre(st, V, E, S, R, max, key){ var w = {a:V.a, b:V.b, o:V.o || [0, 0, 0]}, B = [9e9, 9e9, -9e9, -9e9], g = st.cam, e, N; E.forEach(function(s){ boite(w, s, 0.5, B); }); var t = vise(B, R, max); if (!g || st.camK !== key){ g = st.cam = t; st.camK = key; } else { e = Math.min(1, st.dt * 3.8); g.sc += (t.sc - g.sc) * e; g.cx += (t.cx - g.cx) * e; g.cy += (t.cy - g.cy) * e; }
  N = boite(w, S, 0.3, [9e9, 9e9, -9e9, -9e9]); g.sc = Math.min(g.sc, (R[2] - R[0] + 8) / (N[2] - N[0]), (R[3] - R[1] + 8) / (N[3] - N[1])); g.cx += Math.max(0, R[0] - 4 - (g.cx + N[0] * g.sc)) - Math.max(0, g.cx + N[2] * g.sc - R[2] - 4); g.cy += Math.max(0, R[1] - 4 - (g.cy - N[3] * g.sc)) - Math.max(0, g.cy - N[1] * g.sc - R[3] - 4); w.sc = g.sc; w.cx = g.cx; w.cy = g.cy; return w; }
/* images clés d'une étape : du départ à l'arrivée, puis l'arrivée seule */
function cles(q, f0, f1, u, d){ var a = u > 0.55 * d ? Math.ceil(f1) : Math.floor(f0), L = [], i, n = q.F.length - 1; for (i = a; i <= Math.ceil(f1); i++) L.push(M.etat(q, Math.min(n, i))); return L; }
/* étiquette posée à l'endroit le plus dégagé : C = places proposées (centres) ; évite les atomes, les étiquettes déjà posées (occ) et le bord de R ; la place est gardée tant qu'elle convient */
function pose(ctx, t, C, pr, R, occ, o, mem, key){ var w = D.tagW(ctx, t, o) / 2, h = (o.s + 9) / 2, best = null; C.forEach(function(p, n){ var x = D.clamp(p[0], R[0] + w, R[2] - w), y = D.clamp(p[1], R[1] + h, R[3] - h), bad = n * (o.pw || 0.4) + Math.hypot(x - p[0], y - p[1]) * 0.08 - (mem && mem[key] === n ? o.st || 3 : 0); pr.forEach(function(a){ if (a.al < 0.3) return; var d = a.r + 3 - Math.hypot(Math.max(0, Math.abs(x - a.x) - w), Math.max(0, Math.abs(y - a.y) - h)); if (d > 0) bad += 2 + d; }); occ.forEach(function(b){ if (Math.abs(x - b[0]) < w + b[2] + 3 && Math.abs(y - b[1]) < h + b[3] + 2) bad += 60; }); if (!best || bad < best[0]) best = [bad, n, x, y]; }); if (mem) mem[key] = best[1]; occ.push([best[2], best[3], w, h]); D.tag(ctx, t, best[2], best[3], o); return best; }
/* chevrons qui glissent le long d'une liaison p → r : déplacement de densité électronique ; at = intensité */
function glisse(ctx, p, r, T, at){ var dk = D.dk(ctx), an = Math.atan2(r.y - p.y, r.x - p.x), dd = Math.hypot(r.x - p.x, r.y - p.y); D.raw(ctx, function(){ for (var j = 0; j < 2; j++){ var u = (T * 0.7 + j / 2) % 1, d0 = dd * (0.28 + 0.44 * u); ctx.save(); ctx.globalAlpha *= Math.sin(Math.PI * u) * (0.35 + 0.65 * at); ctx.translate(p.x + Math.cos(an) * d0, p.y + Math.sin(an) * d0); ctx.rotate(an); ctx.fillStyle = dk ? "#ff8b80" : D.RED; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-5, -6); ctx.lineTo(-2, 0); ctx.lineTo(-5, 6); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore(); } }); }
/* halo diffus autour d'un point (densité électronique, charge) */
function nuage(ctx, x, y, r, c, a){ ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = D.rad(ctx, x, y, 0, r, [[0, D.rgba(c, 0.85)], [0.55, D.rgba(c, 0.38)], [1, D.rgba(c, 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); }
/* étiquette en deux couleurs : P = [[texte, couleur], …], centrée en x */
function tagSeg(ctx, P, x, y, s, st){ var w = X.segW(ctx, P, s) + 16, h = s + 10; D.raw(ctx, function(){ D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.dk(ctx) ? D.N.tag : "rgba(255,255,255,.95)"; ctx.fill(); }); ctx.strokeStyle = st || "rgba(15,27,45,.25)"; ctx.lineWidth = 1; D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.stroke(); X.seg(ctx, P, x, y + 0.5, s, "center"); return w; }
/* la boule H qui quitte la molécule devient elle-même H⁺ : blanche cerclée, puis bleue ; w = 0 → 1 */
function devientH(ctx, x, y, r, w, col, al){ var u = D.ease(X.u(w, 0.05, 0.4)), R = D.lerp(r, 10.5, D.ease(X.u(w, 0, 0.5))); D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.fillStyle = D.rgba(col, 0.35 * (1 - u)); ctx.beginPath(); ctx.arc(x, y, R + 6, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.rgba(col, 1 - u); ctx.lineWidth = 2; ctx.stroke(); M.ball(ctx, x, y, R, D.rgb([0, 1, 2].map(function(i){ return D.lerp(D.hex("#eef1f5")[i], D.hex(M.PLUS)[i], u) / 255; }))); D.T(ctx, u > 0.5 ? "H⁺" : "H", x, y + 0.5, {s:12.5, w:800, c:u > 0.5 ? "#ffffff" : "#13233a"}); ctx.restore(); }); }
/* lectures à côté du canevas : « — » tant que la scène n'a pas montré la réponse ; V = [[montré ?, texte], …], N = [montré ?, note, question, genre] */
function lectures(st, ro, nt, V, N){ var k = V.map(function(v){ return v[0] ? v[1] : "—"; }), n = N[0] ? N[1] : N[2], c = k.join("|") + "|" + n; if (st.lu === c) return; st.lu = c; k.forEach(function(v, i){ ro.set(i, v); }); nt.set(n, N[0] ? N[3] || "" : ""); }
/* rangée de pastilles d'état : ✓ vert (1), ✗ rouge (−1), en attente (0) ; largeurs selon le texte ; symboles dessinés ; Q = [[texte, état, entouré ?], …] */
function puces(ctx, xa, xb, y, h, Q){ var dk = D.dk(ctx), nr = xb - xa < 360, s = nr ? Math.max(X.mn, 12.4) : 15, r = nr ? 6.2 : 7.5, g = nr ? 4 : 5, tw = Q.map(function(q){ return D.tw(ctx, q[0], s, 800); }), tot = tw.reduce(function(a, b){ return a + b; }, 0), sup = (xb - xa - tot - 4 * (Q.length - 1)) / Q.length, x = xa; if (sup < 2 * r + g + 6){ r = 5; g = 3; }
  Q.forEach(function(q, j){ var w = tw[j] + sup, et = q[1], c = et > 0 ? D.GREEN : et < 0 ? D.RED : D.MUT, cs = dk && et ? SFA.night(c, "f") : c, x0 = x + (sup - 2 * r - g) / 2 + r, m = y + h / 2, z = r / 7.5; D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, h / 2); ctx.fillStyle = et ? D.rgba(cs, dk ? 0.2 : 0.11) : dk ? "rgba(255,255,255,.06)" : "#eef2f7"; ctx.fill(); if (q[2]){ ctx.strokeStyle = cs; ctx.lineWidth = 2; ctx.stroke(); }
      ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round"; if (!et){ ctx.strokeStyle = dk ? "#7f8da3" : "#98a4b4"; ctx.beginPath(); ctx.arc(x0, m, r - 1.2, 0, 6.2832); ctx.stroke(); } else { ctx.fillStyle = cs; ctx.beginPath(); ctx.arc(x0, m, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = dk ? "#0f1a2b" : "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); if (et > 0){ ctx.moveTo(x0 - 3.4 * z, m + 0.2); ctx.lineTo(x0 - 0.9 * z, m + 2.9 * z); ctx.lineTo(x0 + 3.6 * z, m - 2.8 * z); } else { ctx.moveTo(x0 - 2.7 * z, m - 2.7 * z); ctx.lineTo(x0 + 2.7 * z, m + 2.7 * z); ctx.moveTo(x0 + 2.7 * z, m - 2.7 * z); ctx.lineTo(x0 - 2.7 * z, m + 2.7 * z); } ctx.stroke(); } });
    D.T(ctx, q[0], x0 + r + g, m + 0.5, {s:s, w:800, a:"left", c:et ? c : D.MUT}); x += w + 4; }); }
/* lobes d'une orbitale p portée par l'atome en p, normale n ; w = {al, col, vide, k (taille)} */
function lobesDe(ctx, ex, v, p, n, w){ var al = w.al == null ? 1 : w.al, k = w.k || 1; if (al < 0.02) return; var t1 = M.nrm(M.cross(n, Math.abs(n[0]) < 0.9 ? [1, 0, 0] : [0, 0, 1])), t2 = M.cross(n, t1); [1, -1].forEach(function(s){ var E = M.ell(v, M.add(p, M.mul(n, (0.2 + 0.6 * k) * s)), [M.mul(n, 0.6 * k), M.mul(t1, 0.33 * k), M.mul(t2, 0.33 * k)]); ex.push({z:E.z + 0.02 * s, f:function(){ ctx.globalAlpha = al; M.lobe(ctx, E, w.col, 0.85, w.vide ? "vide" : ""); }}); }); }
/* électrons (points rouges ; gris s'ils ne comptent pas) à côté du point p */
function points(ctx, ex, v, p, nb, al, gris){ if (al < 0.03) return; var q = M.pr(v, p); ex.push({z:q.z + 0.6, f:function(){ ctx.globalAlpha = al; for (var j = 0; j < nb; j++){ ctx.fillStyle = gris ? "#7a8797" : M.MOINS; ctx.beginPath(); ctx.arc(q.x + (nb > 1 ? (j ? 5.5 : -5.5) : 0), q.y, 4.4, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.4; ctx.stroke(); } }}); }
/* état dessinable à partir d'une molécule fixe : or = ordres des liaisons au départ et à l'arrivée [[i, j, o0, o1], …], u = avancement, ch = charges */
function fige(m, P, or, u, ch, orb){ var A = {b:(or || m.b).map(function(b){ return [b[0], b[1], b[2]]; }), ch:ch || {}, orb:orb || {}, al:null, C:[]}; return {q:m, P:P || m.P, A:A, B:A, u:u || 0, i:0, b:or || m.b.map(function(b){ return [b[0], b[1], b[2], b[2]]; }), e:m.e, ca:0}; }
/* flèche des électrons entre deux repères : g = [départ, arrivée], chacun un atome (numéro) ou une liaison [i, j] (son milieu) ; elle s'arrondit du côté le plus dégagé, choix gardé dans mem[key] */
function arcE(ctx, pr, g, tr, al, R, mem, key){ if (al < 0.03 || tr <= 0) return; function pos(z){ return z.length ? {x:(pr[z[0]].x + pr[z[1]].x) / 2, y:(pr[z[0]].y + pr[z[1]].y) / 2, r:3, l:[pr[z[0]], pr[z[1]]]} : pr[z]; } var A = pos(g[0]), B = pos(g[1]), dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, best = null;
  [1, -1, 1.7, -1.7].forEach(function(s, n){ var nx = -dy / L * (s < 0 ? -1 : 1), ny = dx / L * (s < 0 ? -1 : 1), h = Math.max(20, L * 0.62) * Math.abs(s), a = {x:A.x + nx * (A.r + 1), y:A.y + ny * (A.r + 1)}, b = {x:B.x + nx * (B.r + 3), y:B.y + ny * (B.r + 3)}, C = [a, {x:a.x + nx * h, y:a.y + ny * h}, {x:b.x + nx * h, y:b.y + ny * h}, b], sc = n * 1.5, t; for (t = 0.15; t < 0.9; t += 0.1){ var u = 1 - t, x = u * u * u * a.x + 3 * u * u * t * C[1].x + 3 * u * t * t * C[2].x + t * t * t * b.x, y = u * u * u * a.y + 3 * u * u * t * C[1].y + 3 * u * t * t * C[2].y + t * t * t * b.y; pr.forEach(function(q){ if (q.al < 0.3) return; sc += Math.max(0, q.r + 5 - Math.hypot(q.x - x, q.y - y)); }); if (R) sc += Math.max(0, R[0] - x, x - R[2], R[1] - y, y - R[3]) * 2; } if (mem && mem[key] === n) sc -= 25; if (!best || sc < best[0]) best = [sc, n, C]; }); if (mem) mem[key] = best[1]; M.trace(ctx, best[2], tr, al); }
/* profil d'énergie : K = [[x, E], …] relié par demi-cosinus */
function profil(K, x){ var i = 0; while (i < K.length - 2 && x > K[i + 1][0]) i++; var t = D.clamp((x - K[i][0]) / (K[i + 1][0] - K[i][0]), 0, 1); return K[i][1] + (K[i + 1][1] - K[i][1]) * (1 - Math.cos(Math.PI * t)) / 2; }
/* ---- éléments : symboles, noms, règle de Klechkowski ; couleurs des blocs, les mêmes que dans le tableau de la page ---- */
var SY = ["", "H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne", "Na", "Mg", "Al", "Si", "P", "S", "Cl", "Ar", "K", "Ca", "Sc", "Ti", "V", "Cr", "Mn", "Fe", "Co", "Ni", "Cu", "Zn", "Ga", "Ge", "As", "Se", "Br", "Kr", "Rb", "Sr"];
SY[49] = "In"; SY[50] = "Sn"; SY[51] = "Sb"; SY[52] = "Te"; SY[53] = "I";
var NO = ["", "hydrogène", "hélium", "lithium", "béryllium", "bore", "carbone", "azote", "oxygène", "fluor", "néon", "sodium", "magnésium", "aluminium", "silicium", "phosphore", "soufre", "chlore", "argon", "potassium", "calcium", "scandium", "titane", "vanadium", "chrome", "manganèse", "fer", "cobalt", "nickel", "cuivre", "zinc", "gallium", "germanium", "arsenic", "sélénium", "brome", "krypton", "rubidium", "strontium"];
NO[49] = "indium"; NO[50] = "étain"; NO[51] = "antimoine"; NO[52] = "tellure"; NO[53] = "iode";
var LL = "spd", BL = {s:["#fde3c8", "#c2600f"], p:["#d6ecdc", "#0f7a5c"], d:["#d9e5f8", "#1a5fa8"]};
/* sous-couches rangées par n + l croissant, puis n croissant */
var ORD = (function(){ var a = [], n, l; for (n = 1; n <= 5; n++) for (l = 0; l < Math.min(n, 3); l++) a.push([n, l]); a.sort(function(x, y){ return x[0] + x[1] - y[0] - y[1] || x[0] - y[0]; }); return a.map(function(q){ return {k:q[0] + LL[q[1]], n:q[0], l:q[1], m:2 * q[1] + 1}; }); })(), SC = {}; ORD.forEach(function(o, i){ o.i = i; SC[o.k] = o; });
function klech(N){ var c = {}; ORD.forEach(function(o){ if (N > 0){ var m = Math.min(N, 2 * o.m); c[o.k] = m; N -= m; } }); return c; }
/* configuration réelle : Cr et Cu s'écartent de la règle */
function reel(Z){ var c = klech(Z); if (Z === 24) c["4s"] = 1, c["3d"] = 5; if (Z === 29) c["4s"] = 1, c["3d"] = 10; return c; }
/* un cation perd d'abord les électrons de la couche n la plus grande, p avant s */
function perd(c){ var b = null; ORD.forEach(function(o){ if (c[o.k] > 0 && (!b || o.n > b.n || o.n === b.n && o.l > b.l)) b = o; }); return b && b.k; }
function conf(Z, q){ if (q < 0) return klech(Z - q); var c = reel(Z), i, k; for (i = 0; i < q; i++){ k = perd(c); if (k) c[k]--; } return c; }
var GN = [[2, "He"], [10, "Ne"], [18, "Ar"], [36, "Kr"]];
/* écriture abrégée : [[texte, bloc ou null], …], ordre de remplissage */
function abrege(c){ var N = 0, i, g = null, core = {}, out = []; ORD.forEach(function(o){ N += c[o.k] || 0; }); for (i = GN.length - 1; i >= 0 && !g; i--) if (GN[i][0] < N){ var h = klech(GN[i][0]), ok = true; for (var k in h) if (c[k] !== h[k]) ok = false; if (ok){ g = GN[i]; core = h; } }
  if (g) out.push(["[" + g[1] + "]", null]); ORD.forEach(function(o){ if (c[o.k] > 0 && !core[o.k]) out.push([o.k + X.sup(c[o.k]), LL[o.l]]); }); return out; }
function seuls(c){ var n = 0; ORD.forEach(function(o){ var v = c[o.k] || 0; n += Math.min(v, o.m) - Math.max(0, v - o.m); }); return n; }
/* place dans le tableau : période, groupe, bloc */
function place(Z){ var c = klech(Z), per = 0, last = null, s; ORD.forEach(function(o){ if (c[o.k]){ per = Math.max(per, o.n); last = o; } }); s = c[per + "s"] || 0; return {p:per, b:LL[last.l], g:Z === 2 ? 18 : last.l === 0 ? s : last.l === 1 ? 12 + c[last.k] : s + c[last.k]}; }
function chg(q){ return q === 0 ? "" : (Math.abs(q) > 1 ? X.sup(Math.abs(q)) : "") + (q > 0 ? "⁺" : "⁻"); }
/* ---------- configuration électronique : chaque électron part de la case du tableau et rejoint sa sous-couche ---------- */
/* ions usuels de chaque élément (charges) */
var IONS = {3:[1], 4:[2], 7:[-3], 8:[-2], 9:[-1], 11:[1], 12:[2], 13:[3], 16:[-2], 17:[-1], 19:[1], 20:[2], 21:[3], 22:[2, 4], 23:[2, 3], 24:[2, 3], 25:[2], 26:[2, 3], 27:[2], 28:[2], 29:[1, 2], 30:[2], 31:[3], 34:[-2], 35:[-1]};
/* déroulement écrit : E = électrons qui bougent {t, d (durée du vol), k (add, mv, rem), s (sous-couche), j (case), u (spin ±1), v (vers), Z}, G = messages {t, sm, big, Z, q} */
function Deroule(c0, Z0){ var o = {E:[], G:[], t:0, c:{}, c0:{}, Z:Z0 || 0, Z0:Z0 || 0}, k; for (k in c0) o.c[k] = o.c0[k] = c0[k];
  function box(s, v){ var m = SC[s].m; return v <= m ? [v - 1, 1] : [v - m - 1, -1]; }
  o.add = function(s, dt, d){ var v = (o.c[s] || 0) + 1, b = box(s, v); o.E.push({t:o.t, d:d || 0.42, k:"add", s:s, j:b[0], u:b[1], Z:o.Z}); o.c[s] = v; o.t += dt; };
  o.rem = function(s, dt){ var b = box(s, o.c[s]); o.E.push({t:o.t, d:0.7, k:"rem", s:s, j:b[0], u:b[1], Z:o.Z}); o.c[s]--; o.t += dt; };
  o.mv = function(s, v, dt){ var a = box(s, o.c[s]), b; o.c[s]--; o.c[v] = (o.c[v] || 0) + 1; b = box(v, o.c[v]); o.E.push({t:o.t, d:0.75, k:"mv", s:s, j:a[0], u:a[1], v:v, j2:b[0], u2:b[1], Z:o.Z}); o.t += dt; };
  /* élément suivant : l'électron de la règle de Klechkowski, sans l'exception éventuelle */
  o.suiv = function(dt, d){ var a, b, s = null; o.Z++; a = o.c; b = klech(o.Z); ORD.forEach(function(q){ if (!s && (b[q.k] || 0) > (a[q.k] || 0)) s = q.k; }); o.G.length && (o.maj = 1); o.add(s, dt, d); };
  o.dit = function(sm, big, col){ o.G.push({t:o.t, sm:sm, big:big, col:col}); };
  o.fin = function(d){ o.t += d; o.T = o.t; return o; }; return o; }
/* état à l'instant T : cases remplies, électrons en vol, couches ; Z = élément affiché, n = électrons posés ou en route */
function etatA(o, T){ var B = {}, fl = [], c = {}, w2 = {}, Z = o.Z0, neuf = {}, reste = 0; for (var k0 in o.c0) w2[k0] = o.c0[k0]; function cell(s){ return B[s] || (B[s] = SC[s].l === 0 ? [[0, 0]] : Array.apply(null, Array(SC[s].m)).map(function(){ return [0, 0]; })); }
  ORD.forEach(function(q){ var v = o.c0[q.k] || 0, i, b = cell(q.k); c[q.k] = v; for (i = 0; i < v; i++) b[i < q.m ? i : i - q.m][i < q.m ? 0 : 1] = 1; });
  o.E.forEach(function(e){ if (e.k === "add" && T < e.t + e.d) reste++; if (e.t > T) return; var f = (T - e.t) / e.d, w = e.u > 0 ? 0 : 1; if (f >= 1){ Z = e.Z; if (e.k === "add") w2[e.s] = (w2[e.s] || 0) + 1; else { w2[e.s]--; if (e.k === "mv") w2[e.v] = (w2[e.v] || 0) + 1; } } if (e.k !== "add") cell(e.s)[e.j][w] = 0; if (e.k === "add"){ if (f >= 1){ cell(e.s)[e.j][w] = 1; c[e.s]++; neuf[e.s + e.j + w] = T - e.t - e.d; } else fl.push([e, f]); } else if (e.k === "mv"){ c[e.s]--; if (f >= 1){ cell(e.v)[e.j2][e.u2 > 0 ? 0 : 1] = 1; c[e.v]++; neuf[e.v + e.j2 + (e.u2 > 0 ? 0 : 1)] = T - e.t - e.d; } else fl.push([e, f]); } else { c[e.s]--; if (f < 1) fl.push([e, f]); } });
  var g = null; o.G.forEach(function(m){ if (m.t <= T) g = m; }); return {B:B, fl:fl, c:c, w:w2, reste:reste, Z:Z, g:g, neuf:neuf, nm:o.G.indexOf(g)}; }
/* la démo : de l'hydrogène au cuivre, avec un détour par Fe²⁺ ; dit(phrase, titre fixe, cases de valeurs) : sans titre fixe, le titre est la configuration de l'élément déjà complet */
function demoCE(){ var o = Deroule({}, 0), i; function a(t){ o.t = t; o.suiv(0); } function dit(t, sm, fix, ro){ o.G.push({t:t, sm:sm, fix:fix, ro:ro}); }
  dit(0, ["un électron de plus à chaque case du tableau", "un électron de plus à chaque case"], ["Où va chaque électron ?"]); a(0.2); dit(1.25, ["le premier électron va dans 1s"]); a(1.95); dit(2.37, ["Pauli : 2 électrons par case, de spins opposés", "Pauli : 2 par case, spins opposés"]);
  dit(4.15, ["1s est pleine : on passe à la suivante"], ["Li → C : 2s, puis 2p"], ["2s, puis 2p", "de 0 à 2", "période 2"]); a(4.15); a(4.5); a(4.85); a(5.2); a(5.7); dit(6.12, ["Hund : une case chacun, spins parallèles"]); a(7.7); dit(8.12, ["plus de case vide : l’électron s’apparie"]);
  dit(9.75, ["une sous-couche pleine, puis la suivante"], ["F → K : 2p, 3s, 3p, 4s"], ["2p, 3s, 3p, 4s", "de 0 à 3", "périodes 2 à 4"]); for (i = 0; i < 11; i++) a(9.75 + 0.14 * i); a(11.35); dit(11.77, ["4s avant 3d : 4 + 0 < 3 + 2 (règle de Klechkowski)", "4s avant 3d : 4 + 0 < 3 + 2"]);
  dit(13.6, ["une case chacun, comme en 2p (Hund)"], ["Sc → V : 3d se remplit"], ["4s² 3d¹ à 3d³", "de 1 à 3", "période 4, bloc d"]); a(13.6); a(13.85); a(14.1); a(14.35); dit(14.77, ["la règle prévoit [Ar] 4s² 3d⁴…"]); o.t = 15.75; o.mv("4s", "3d", 0); dit(16.5, ["exception : 3d à moitié pleine, plus stable", "exception : 3d à moitié pleine"]);
  a(18.0); dit(18.42, ["5 électrons célibataires dans 3d"]); a(19.05); dit(19.47, ["4 électrons célibataires dans 3d"]); o.q0 = 21.1; dit(21.1, ["pour faire l’ion, les 4s partent les premiers", "les 4s partent les premiers"], ["Fe → Fe²⁺"], ["[Ar] 4s² 3d⁶", 4, "période 4, groupe 8"]); o.t = 21.1; o.rem("4s", 0.4); o.rem("4s", 0); dit(22.2, ["il reste les six électrons 3d"]);
  o.q1 = 23.8; dit(23.8, ["on reprend l’atome, et on continue"], ["Fe → Ni : 3d se remplit"], ["4s² 3d⁶ à 3d⁸", "de 4 à 2", "période 4, bloc d"]); o.t = 23.8; o.add("4s", 0.1); o.add("4s", 0); a(24.15); a(24.4); a(24.65); dit(25.07, ["la règle prévoit [Ar] 4s² 3d⁹…"]); o.t = 26.0; o.mv("4s", "3d", 0); dit(26.75, ["exception : 3d pleine, plus stable"]); o.t = 28.6; return o.fin(0); }
/* un élément ou un ion choisi : on part du gaz noble qui précède */
function libreCE(Z, q){ var N = q < 0 ? Z - q : Z, core = 0, o, K = klech(N), pl = place(Z); GN.forEach(function(g){ if (g[0] < Z) core = g[0]; }); o = Deroule(klech(core), Z); o.lib = 1; o.t = 0.15; o.G.push({t:0, sm:[core ? "on part de [" + SY[core] + "], " + core + " électrons déjà placés" : "Pauli : 2 électrons par case, de spins opposés", core ? "[" + SY[core] + "] : " + core + " électrons déjà placés" : "Pauli : 2 par case, spins opposés"]}); if (core) o.t = 1.05;
  ORD.forEach(function(s){ var v = (K[s.k] || 0) - (o.c[s.k] || 0), a, b, i, dt; if (v <= 0) return; a = Math.min(v, s.m); b = v - a; if (s.l === 0){ if (core) o.dit([s.k + " : 2 électrons au plus, de spins opposés", s.k + " : 2 électrons au plus"]); dt = Math.max(0.4, 1.15 / v); for (i = 0; i < v; i++) o.add(s.k, dt); return; }
    o.dit([s.k + (a > 1 ? " : une case chacun, spins parallèles (Hund)" : " : le premier électron, seul dans sa case"), s.k + (a > 1 ? " : une case chacun (Hund)" : " : un électron")]); dt = Math.max(0.3, 1.15 / a); for (i = 0; i < a; i++) o.add(s.k, dt); if (b){ o.dit([s.k + " : plus de case vide, on apparie (Pauli)", s.k + " : on apparie (Pauli)"]); dt = Math.max(0.3, 1.15 / b); for (i = 0; i < b; i++) o.add(s.k, dt); } });
  if (Z === 24 || Z === 29){ o.t += 0.2; o.dit([Z === 24 ? "exception : 3d à moitié pleine, plus stable" : "exception : 3d pleine, plus stable"]); o.mv("4s", "3d", 1.5); }
  if (q > 0){ o.t += 0.2; o.q0 = o.t; for (var i = 0, prev = null; i < q; i++){ var k = perd(o.c); if (k !== prev){ if (i) o.t = Math.max(o.t, o.G[o.G.length - 1].t + 1.1); o.dit([prev ? "puis un électron de " + k : k + " : la couche la plus externe part d’abord", prev ? "puis un électron de " + k : k + " part en premier"]); prev = k; } o.rem(k, 0.5); } o.t = Math.max(o.t, o.G[o.G.length - 1].t + 1.2); }
  o.t += 0.35; o.res = o.t; var u = seuls(o.c); o.dit([(u ? u + " électron" + (u > 1 ? "s" : "") + " célibataire" + (u > 1 ? "s" : "") : "aucun électron célibataire") + (q ? "" : " ; période " + pl.p + ", groupe " + pl.g), u ? u + " célibataire" + (u > 1 ? "s" : "") + (q ? "" : " ; groupe " + pl.g) : "aucun électron célibataire"]); return o.fin(1.2); }

SFA.sim({
  id:"configuration-electronique", ch:"x", titre:"Configuration électronique et nombres quantiques", resume:"",
  but:"Regarde les électrons quitter une case du tableau périodique et rejoindre leur sous-couche, un par un. Touche un élément, ou glisse sur le tableau ; choisis un ion ; touche une case quantique pour lire n, l et mℓ.",
  build:function(k, S){
    var c = toile(k, 610), Q = null, DEM = demoCE(), cur = {Z:26, q:0}, G = {cel:[], ion:[], box:[]}, sel = null, RED = D.RED, ANG = [[], [], [], [], []];
    var st = banc(k, {av:false, fin:function(){ return Q ? Q.T : 10; }, hold:0.05, cas:[0], pose:function(){ Q = DEM; sel = null; st.lu = null; }, rejoue:function(){ if (st.t >= Q.T && Q !== DEM) sel = null; }});
    var zS = k.slider("Numéro atomique Z", 1, 36, 1, 26, "", function(v){ choisir(v, 0); });
    var ex = k.seg("Exemples", [["24,0", "Cr"], ["29,0", "Cu"], ["26,2", "Fe²⁺"], ["26,3", "Fe³⁺"], ["8,0", "O"], ["17,-1", "Cl⁻"]].map(function(z){ return [z[0], z[1].replace(/([²³]?)([⁺⁻])/, function(a, b, d){ return "<sup>" + (b === "²" ? "2" : b === "³" ? "3" : "") + (d === "⁺" ? "+" : "−") + "</sup>"; })]; }), "", function(v){ var z = v.split(","); zS.set(+z[0]); choisir(+z[0], +z[1]); });
    st.mk();
    var ro = k.readouts(["Configuration", "Électrons célibataires", "Place de l’élément"]), nt = k.note("", ""); k.note("<b>À toi :</b> touche un élément, un ion ou une case quantique. Les cercles comptent les électrons de chaque couche n = 1, 2, 3 et 4 : c’est un schéma, pas des trajectoires. La hauteur des cases suit l’ordre de remplissage de Klechkowski, une règle empirique. Pour Z &gt; 36, utilise l’outil ci-dessous.", "");
    function choisir(Z, q){ st.stop(); cur = {Z:Z, q:q}; Q = libreCE(Z, q); Q.cur = cur; sel = null; st.lu = null; st.go(); ex.set(Z + "," + q); }
    function sous(p){ var r = null; G.cel.forEach(function(b){ if (X.inBox(b.b, p)) r = b.Z; }); return r; }
    var gl = null; c.pointer(function(ty, p){ var z = sous(p), io = G.ion.filter(function(b){ return X.inBox(b.b, p, 3); })[0], bx = G.box.filter(function(b){ return X.inBox(b.b, p, 1); })[0];
      if (ty === "move"){ c.cv.style.cursor = z || io || bx ? "pointer" : "default"; return; }
      if (ty === "down"){ gl = null; if (io) choisir(io.Z, io.q); else if (z){ gl = z; zS.set(z); choisir(z, 0); } else if (bx){ st.stop(); sel = sel && sel.s === bx.s && sel.j === bx.j ? null : bx; } }
      else if (ty === "drag" && gl && z && z !== gl){ gl = z; zS.set(z); choisir(z, 0); } else if (ty === "up") gl = null; });
    /* flèche de spin */
    function fleche(ctx, x, y, h, u, col, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = col; ctx.lineWidth = 2.3; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x, y + h / 2 * u); ctx.lineTo(x, y - h / 2 * u); ctx.moveTo(x - 3.4, y - h / 2 * u + 4.4 * u); ctx.lineTo(x, y - h / 2 * u); ctx.lineTo(x + 3.4, y - h / 2 * u + 4.4 * u); ctx.stroke(); ctx.restore(); }); }
    function elec(ctx, x, y, r, col, al){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); ctx.restore(); }); }
    function bez(a, b, e, u){ var v = 1 - u; return [v * v * a[0] + 2 * u * v * b[0] + u * u * e[0], v * v * a[1] + 2 * u * v * b[1] + u * u * e[1]]; }
    k.draw(render); DEM && (Q = DEM); st.run();
    function render(){ if (!Q) return; c.debut(); var ctx = c.ctx, W = c.W, dk = D.dk(ctx), z = etatA(Q, st.t), mob = W < 420, hl = X.halo(ctx), i, nc = function(h){ return dk ? SFA.night(h, "f") : h; }, enc = dk ? "#e8eef8" : "#13233a", rge = dk ? "#ff8b80" : RED;
      var Z = Q.lib ? cur.Z : Math.max(1, z.Z), ne = 0, q, fini = Q.lib && st.t >= Q.res, ionD = !Q.lib && st.t >= Q.q0 && st.t < Q.q1; for (i in z.w) ne += z.w[i]; q = Q.lib && z.reste ? Math.min(0, cur.q) : z.Z ? Z - ne : 0;
      if (!Q.lib && zS.value !== Z){ zS.set(Z); ex.set(""); }
      /* ---- titre : la configuration s'écrit au rythme des électrons ---- */
      var A = abrege(z.w), nom = maj(NO[Z]) + ", " + SY[Z] + chg(q) + " : ", crt = SY[Z] + chg(q) + " : ", s0 = mob ? 22 : 27, seg = A.map(function(a, j){ return [(j ? " " : "") + a[0], a[1] ? BL[a[1]][1] : D.MUT]; }), mx = W - 50, big; if (!seg.length) seg = [["…", D.MUT]]; else if (Q.lib && z.reste) seg.push([" …", D.MUT]);
      big = [[!mob && X.segW(ctx, [[nom]].concat(seg), s0) <= mx - 4 ? nom : crt, D.INK]].concat(seg); if (z.g && z.g.fix) big = [[z.g.fix[0], D.INK]];
      /* tant que l'exception n'a pas eu lieu, la configuration de la règle s'écrit avec un point d'interrogation */
      if (!(z.g && z.g.fix) && (Z === 24 || Z === 29) && ne === Z && z.w["4s"] === 2) big = [[SY[Z] + " : " + A.map(function(a){ return a[0]; }).join(" ") + " ?", "#c2600f"]];
      X.head(ctx, W, big, z.g ? z.g.sm : [""], null, {sw:700, sc:D.INK});
      /* ---- géométrie des cases ---- */
      var y0 = 90, y1 = 400, xa = 38, dispo = W - 20 - xa, gp = mob ? 9 : W > 640 ? 34 : 16, lb = 23, b = Math.min(35, Math.floor((dispo - 3 * lb - 2 * gp) / 9)), h = Math.min(33, b + 6), larg = 3 * lb + 2 * gp + 9 * b, x0 = xa + Math.max(0, (dispo - larg) / 2) * (W > 640 ? 1 : 0.5), yb = y1 - 25, pas = (yb - (y0 + 27)) / 7, NIV = [0, 1.2, 2.05, 3.1, 4, 5, 6, 7], CX = [x0, x0 + lb + b + gp, x0 + 2 * lb + 4 * b + 2 * gp];
      D.card(ctx, 10, y0, W - 20, y1 - y0); G.box = [];
      var P = {}; ORD.slice(0, 8).forEach(function(o, n){ var x = CX[o.l] + lb, y = yb - pas * NIV[n]; P[o.k] = {x:x, y:y, w:o.m * b, l:CX[o.l]}; });
      /* axe : ordre de remplissage */
      D.raw(ctx, function(){ D.arrow(ctx, 30, y1 - 10, 30, y0 + 12, dk ? "#6f7f97" : "#8a95a3", 1.6, 8); }); ctx.save(); ctx.translate(20.5, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); D.T(ctx, "ordre de remplissage", 0, 0, {s:Math.max(12, X.mn), w:700, c:D.MUT}); ctx.restore();
      /* chemin de Klechkowski, d'une sous-couche à la suivante */
      D.raw(ctx, function(){ for (i = 0; i < 7; i++){ var o = ORD[i], w = ORD[i + 1], a = P[o.k], e = P[w.k], on = z.c[w.k] > 0 || z.fl.some(function(f){ return f[0].s === w.k; }), col = on ? (dk ? "#7f93b5" : "#7d8da3") : dk ? "#33445f" : "#d5dce6", pa, pe; if (o.l === w.l){ pa = [a.x + a.w / 2, a.y - h / 2 - 2]; pe = [e.x + e.w / 2, e.y + h / 2 + 3]; } else if (w.l > o.l){ pa = [a.x + a.w + 3, a.y - 3]; pe = [e.l - 3, e.y + 3]; } else { pa = [a.l - 2, a.y - 5]; pe = [e.x + e.w + 4, e.y + 5]; } D.arrow(ctx, pa[0], pa[1], pe[0], pe[1], col, 1.8, 7, on ? null : [4, 4]); } });
      /* cases quantiques */
      ORD.slice(0, 8).forEach(function(o){ var p = P[o.k], v = z.c[o.k] || 0, co = BL[LL[o.l]], pl0 = v >= 2 * o.m, act = v > 0 || z.fl.some(function(f){ return f[0].s === o.k || f[0].v === o.k; }), cn = nc(co[1]); D.T(ctx, o.k, p.l + lb - 5, p.y + 0.5, {s:15, w:800, a:"right", c:act ? co[1] : D.MUT});
        for (var j = 0; j < o.m; j++){ var bx = p.x + j * b, cc = z.B[o.k][j]; D.raw(ctx, function(){ ctx.fillStyle = act ? (dk ? D.rgba(cn, pl0 ? 0.3 : 0.16) : D.lin(ctx, 0, p.y - h / 2, 0, p.y + h / 2, [[0, "#ffffff"], [1, D.rgba(co[0], pl0 ? 1 : 0.55)]])) : dk ? "rgba(255,255,255,.03)" : "#fbfcfd"; ctx.fillRect(bx, p.y - h / 2, b, h); ctx.strokeStyle = act ? cn : dk ? "#3a4a64" : "#c3ccd8"; ctx.lineWidth = act ? 1.8 : 1.2; ctx.strokeRect(bx, p.y - h / 2, b, h);
            [0, 1].forEach(function(w){ if (!cc[w]) return; var ne = z.neuf[o.k + j + w], e = ne != null && ne < 0.5 ? 1 - ne / 0.5 : 0, ax = bx + b / 2 + (w ? 1 : -1) * Math.min(5, b * 0.18); if (e > 0) D.glow(ctx, ax, p.y, b * 0.75, "#f4c542", 0.75 * e); fleche(ctx, ax, p.y, h * 0.58 * (1 + 0.25 * e), w ? -1 : 1, w ? rge : enc, 1); }); });
          G.box.push({s:o.k, j:j, n:o.n, l:o.l, b:[bx, p.y - h / 2, bx + b, p.y + h / 2]}); }
        if (sel && sel.s === o.k) D.raw(ctx, function(){ ctx.strokeStyle = "#e0a100"; ctx.lineWidth = 3; ctx.strokeRect(p.x + sel.j * b, p.y - h / 2, b, h); }); });
      /* ---- l'atome : une couche par valeur de n ---- */
      var xd = P["3d"].l, yh = P["3d"].y + h / 2, R = Math.min((W - 14 - xd) / 2 - 4, (y1 - yh - 16) / 2, 104), ax = W > 640 ? xd + lb + P["3d"].w / 2 : D.clamp((xd + W - 12) / 2, 0, W - 16 - R), ay = (yh + y1) / 2 + 2, nm = 1, NC = [0, 0, 0, 0, 0], el = [[], [], [], [], []], rn = function(n){ return R * (0.3 + 0.2333 * (n - 1)) - 3; };
      ORD.forEach(function(o){ var v = z.c[o.k] || 0; for (i = 0; i < v; i++) if (o.n < 5) el[o.n].push(LL[o.l]); }); for (i = 1; i < 5; i++) if (el[i].length) nm = i; ctx.save();
      D.raw(ctx, function(){ ctx.fillStyle = D.rad(ctx, ax, ay, 0, R + 2, dk ? [[0, "rgba(120,160,230,.26)"], [1, "rgba(120,160,230,.03)"]] : [[0, "rgba(190,212,240,.75)"], [1, "rgba(228,237,248,.18)"]]); ctx.beginPath(); ctx.arc(ax, ay, rn(nm) + 5, 0, 6.2832); ctx.fill(); for (i = 1; i <= 4; i++){ var pl1 = el[i].length > 0; ctx.strokeStyle = pl1 ? (dk ? "#5d7294" : "#a9b9cd") : dk ? "#25344c" : "#e6ebf2"; ctx.lineWidth = pl1 ? 1.5 : 1; ctx.setLineDash(pl1 ? [] : [3, 4]); ctx.beginPath(); ctx.arc(ax, ay, rn(i), 0, 6.2832); ctx.stroke(); } ctx.setLineDash([]);
        var rr = R < 74 ? 3 : 3.9; for (i = 1; i <= 4; i++) ANG[i].length = Math.min(ANG[i].length, el[i].length); for (i = 1; i <= 4; i++) el[i].forEach(function(t, j){ var t0 = j / el[i].length * 6.2832 - 1.57 + 0.45 * (i - 1), V0 = ANG[i], a = V0[j] = V0[j] == null ? t0 : V0[j] + (t0 - V0[j]) * Math.min(1, st.dt * 7); elec(ctx, ax + rn(i) * Math.cos(a), ay + rn(i) * Math.sin(a), rr, nc(BL[t][1]), 1); }); var r0 = R * 0.3 - 11; r0 = D.clamp(r0, 11, 15); M0(ctx, ax, ay, r0); D.T(ctx, "+" + Z, ax, ay + 0.5, {s:r0 > 13 ? 13 : 11, w:800, c:"#ffffff"}); }); ctx.restore();
      D.T(ctx, "couches (schéma)", ax - (W > 640 ? 58 : R * 0.42 + 8), y1 - 13, {s:Math.max(12, X.mn), w:700, c:D.MUT, a:"right"});
      /* étiquette de la couche externe pendant l'ionisation */
      if (z.fl.some(function(f){ return f[0].k === "rem"; })){ var nn = 0; z.fl.forEach(function(f){ if (f[0].k === "rem") nn = SC[f[0].s].n; }); D.T(ctx, "n = " + nn, Math.min(ax + rn(nn) * 0.72 + 4, W - 24 - D.tw(ctx, "n = 4", 14, 800)), ay - rn(nn) * 0.72 - 8, {s:14, w:800, c:D.RED, halo:hl, a:"left"}); }
      /* ---- le tableau périodique, périodes 1 à 4 ---- */
      var by = 408, tx = 18, tw = W - 36, cw = tw / 18, ty = by + 44, ch = 35; D.card(ctx, 10, by, W - 20, 602 - by); G.cel = []; G.ion = [];
      var ts = mob ? X.mn : 13.5; function lar(){ return Math.max(D.tw(ctx, "Mn", ts, 700), D.tw(ctx, "Ge", ts, 700)); } if (lar() > cw - 0.6) ts = 9 / c.z; var tient = lar() <= cw - 0.4;
      function cel(e){ var p = place(e); return [tx + (p.g - 1) * cw, ty + (p.p - 1) * ch, p.b]; } var zc = Q.lib ? cur.Z : Z;
      var pc = cel(zc), cw2 = Math.max(cw * 1.14, 27), chh = ch * 1.16, px = D.clamp(pc[0] + cw / 2, 14 + cw2 / 2, W - 14 - cw2 / 2), py = pc[1] + ch / 2, cc2 = nc(BL[pc[2]][1]); for (i = 1; i <= 36; i++) (function(e){ var p = cel(e), co = BL[p[2]], ok = e <= zc, r = [p[0] + 0.8, p[1] + 0.8, cw - 1.6, ch - 1.6]; D.raw(ctx, function(){ D.rr(ctx, r[0], r[1], r[2], r[3], 4); ctx.fillStyle = ok ? (dk ? D.rgba(nc(co[1]), 0.34) : co[0]) : dk ? "rgba(255,255,255,.05)" : "#f1f4f8"; ctx.fill(); }); if (tient && (e === zc || Math.abs(p[1] - pc[1]) > 1 || Math.abs(p[0] + cw / 2 - px) >= cw2 / 2 + D.tw(ctx, SY[e], ts, 700) / 2) && e !== zc) D.T(ctx, SY[e], p[0] + cw / 2, p[1] + ch / 2 + 0.5, {s:ts, w:700, c:ok ? co[1] : D.MUT}); G.cel.push({Z:e, b:[p[0], p[1], p[0] + cw, p[1] + ch]}); })(i);
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; D.rr(ctx, px - cw2 / 2, py - chh / 2, cw2, chh, 6); ctx.fillStyle = cc2; ctx.fill(); ctx.restore(); ctx.strokeStyle = dk ? "#0f1a2b" : "#ffffff"; ctx.lineWidth = 2; D.rr(ctx, px - cw2 / 2, py - chh / 2, cw2, chh, 6); ctx.stroke(); D.T(ctx, SY[zc], px, py - 5, {s:16, w:800, c:dk ? "#0f1a2b" : "#ffffff"}); D.T(ctx, String(zc), px, py + 12, {s:Math.max(11.5, X.mn), w:800, c:dk ? "#0f1a2b" : "#ffffff"}); });
      /* ---- électrons en vol : dans la carte du bas ils passent derrière les étiquettes, au-dessus ils passent devant tout ---- */
      function vols(haut){ ctx.save(); ctx.beginPath(); if (haut) ctx.rect(0, 0, W, by); else ctx.rect(0, by, W, 610 - by); ctx.clip();
      z.fl.forEach(function(f){ var e = f[0], u = D.ease(f[1]), a, m, bb, p = P[e.s], col = nc(BL[LL[SC[e.s].l]][1]), A0; if (e.k === "add"){ A0 = Q.lib ? [px, py - 18] : (function(){ var q0 = cel(e.Z); return [q0[0] + cw / 2, q0[1] + ch / 2]; })(); bb = [p.x + (e.j + 0.5) * b, p.y]; m = [bb[0] * 0.75 + A0[0] * 0.25, Math.max(bb[1] + 40, (A0[1] + bb[1]) / 2 + 30)]; } else if (e.k === "mv"){ var p2 = P[e.v]; A0 = [p.x + (e.j + 0.5) * b, p.y]; bb = [p2.x + (e.j2 + 0.5) * b, p2.y]; m = [(A0[0] + bb[0]) / 2, Math.min(A0[1], bb[1]) - 40]; col = nc("#c2600f"); } else { A0 = [p.x + (e.j + 0.5) * b, p.y]; bb = [Math.max(48, A0[0] - 6), y0 + (mob ? 60 : 26)]; m = [A0[0] - 14, (A0[1] + bb[1]) / 2]; }
        /* colonnes 1 et 2 : la case est sous le nom de l'élément ; l'électron sort par la gauche (He : par la droite), passe entre les deux cartes et entre dans la case par le dessous */
        var he = e.k === "add" && e.Z === 2, gau = he || e.k === "add" && A0[0] < tx + 2 * cw, xc = he ? A0[0] - 14 : 9, traj = function(v){ if (!gau) return bez(A0, m, bb, v); if (v < 0.45){ var q = bez(A0, he ? [A0[0] + 6, 412] : [-4, 452], [xc, 404], v / 0.45); return [Math.max(8.5, q[0]), q[1]]; } v = (v - 0.45) / 0.55; var w = 1 - v, c0 = w * w * w, c1 = 3 * w * w * v, c2 = 3 * w * v * v, c3 = v * v * v; return [he ? D.lerp(xc, bb[0], 1 - w * w) : c0 * 9 + (1 - c0) * bb[0], c0 * 404 + c1 * 408 + c2 * 400 + c3 * bb[1]]; };
        for (var g = 4; g >= 0; g--){ a = traj(Math.max(0, u - g * 0.05)); elec(ctx, a[0], a[1], g ? 4.4 - 0.7 * g : 7.5, e.k === "rem" ? rge : col, (g ? 0.35 : 1) * (e.k === "rem" ? 1 - X.u(f[1], 0.75, 1) : 1)); } if (haut && e.k === "rem") D.T(ctx, "e⁻", a[0] + 12, a[1] - 2, {s:15, w:800, c:D.RED, a:"left", halo:hl});
        if (e.k === "rem"){ var ae = 0.45 + 0.5 * e.j + (e.u > 0 ? 0.5 : 0), rr2 = D.lerp(rn(SC[e.s].n), R * 1.12, u); elec(ctx, ax + rr2 * Math.cos(ae), ay + rr2 * Math.sin(ae), 4.6, rge, 1 - X.u(f[1], 0.7, 1)); } }); ctx.restore(); }
      vols(0);
      /* légende des blocs, dans le creux du tableau ; le bloc en cours est plein */
      var gx = tx + 7 * cw, gy = ty + ch * 1.5, bw = Math.min(64, (cw * 10 - 8) / 3 - 5); ["s", "d", "p"].forEach(function(t, j){ var on = t === pc[2], x = gx + (j - 1) * (bw + 5), co = nc(BL[t][1]); D.raw(ctx, function(){ D.rr(ctx, x - bw / 2, gy - 13, bw, 26, 7); ctx.fillStyle = on ? co : dk ? D.rgba(co, 0.18) : BL[t][0]; ctx.fill(); D.T(ctx, "bloc " + t, x, gy + 0.5, {s:mob ? 13 : 14, w:800, c:on ? (dk ? "#0f1a2b" : "#ffffff") : co}); }); });
      /* place de l'élément et ions, au-dessus du tableau */
      var hy = by + 22, L = Q.lib || ionD ? [0].concat(IONS[zc] || []) : [], tot = 0, wi = []; if (L.length > 1){ L.forEach(function(v){ var w = D.tagW(ctx, SY[zc] + chg(v), {s:14}) + 4; wi.push(w); tot += w + 5; }); var xx = W - 20 - tot + 5; L.forEach(function(v, j){ var on = v === (Q.lib ? cur.q : q), t = SY[zc] + chg(v), wv = wi[j]; D.raw(ctx, function(){ D.rr(ctx, xx, hy - 13, wv, 26, 13); ctx.fillStyle = on ? cc2 : dk ? "rgba(255,255,255,.07)" : "#eef2f7"; ctx.fill(); }); D.raw(ctx, function(){ D.T(ctx, t, xx + wv / 2, hy + 0.5, {s:14, w:800, c:on ? (dk ? "#0f1a2b" : "#ffffff") : dk ? "#e8eef8" : "#13233a"}); }); G.ion.push({Z:zc, q:v, b:[xx, hy - 13, xx + wv, hy + 13]}); xx += wv + 5; }); }
      var g1 = place(zc), tl = X.pick(ctx, [maj(NO[zc]) + " : période " + g1.p + ", groupe " + g1.g, mob ? maj(NO[zc]) + " : groupe " + g1.g : "période " + g1.p + ", groupe " + g1.g, "période " + g1.p + ", groupe " + g1.g, "groupe " + g1.g], 14, 700, W - 44 - tot); D.T(ctx, tl, 22, hy + 0.5, {s:14, w:700, a:"left", c:D.INK});
      vols(1);
      /* case touchée : ses nombres quantiques */
      if (sel){ var ps = P[sel.s], t = X.pick(ctx, ["n = " + sel.n + ", l = " + sel.l + ", m_{ℓ} = " + (sel.j - sel.l > 0 ? "+" : sel.j - sel.l < 0 ? "−" : "") + Math.abs(sel.j - sel.l)], 14, 800, 300), wt = D.tagW(ctx, t, {s:14}) / 2, xs = D.clamp(ps.x + (sel.j + 0.5) * b, 16 + wt, W - 16 - wt), ys = ps.y + h / 2 + 15; if (ys > y1 - 12) ys = ps.y - h / 2 - 15; D.tag(ctx, t, xs, ys, {s:14, c:"#7a4b00", stroke:"#e0a100"}); }
      c.fin();
      if (!Q.lib){ var gg = z.g, au = !(gg && gg.fix) && z.Z, pg = place(Z); lectures(st, ro, nt, [[au || gg && gg.ro, au ? hc(A) : gg && gg.ro ? ex2(gg.ro[0]) : ""], [au || gg && gg.ro, au ? seuls(z.w) : gg && gg.ro ? gg.ro[1] : ""], [au || gg && gg.ro, au ? "période " + pg.p + ", groupe " + pg.g : gg && gg.ro ? gg.ro[2] : ""]], [false, "", "Chaque élément a un électron de plus que le précédent. Suis-le : dans quelle sous-couche va-t-il, et pourquoi ?", ""]); return; }
      var cf = conf(cur.Z, cur.q), un = seuls(cf), lib = Q.lib && (fini || st.t >= Q.T), pr = place(cur.Z);
      lectures(st, ro, nt, [[lib, hc(abrege(cf))], [lib, un], [lib, "période " + pr.p + ", groupe " + pr.g]], [lib, Q.lib ? note(cur.Z, cur.q, cf, un) : "", "Chaque élément a un électron de plus que le précédent. Suis-le : dans quelle sous-couche va-t-il, et pourquoi ?", "ok"]); }
    function ex2(t){ return String(t).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, function(d){ return "<sup>" + d.replace(/./g, function(e){ return "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(e); }) + "</sup>"; }); }
    function hc(A){ return ex2(A.map(function(a){ return a[0]; }).join(" ")); }
    function M0(ctx, x, y, r){ D.ball(ctx, x, y, r, "#c8372d"); ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }
    function note(Z, q, cf, un){ var n = "<b>" + maj(NO[Z]) + "</b>, Z = " + Z + " : ", N = q ? Z - q : Z; if (q) n = "<b>Ion " + SY[Z] + "<sup>" + (Math.abs(q) > 1 ? Math.abs(q) : "") + (q > 0 ? "+" : "−") + "</sup></b> : " + Z + " protons, " + N + " électrons. ";
      if (q > 0 && place(Z).b === "d") return n + "Les électrons 4s partent avant les 3d, car ils sont sur la couche la plus externe (n = 4). On retire donc les électrons dans un autre ordre que celui du remplissage.";
      if (q) return n + (GN.some(function(g){ return g[0] === N; }) ? "Il a autant d’électrons que le gaz noble " + GN.filter(function(g){ return g[0] === N; })[0][1] + (N === 2 ? " : sa couche n = 1 est pleine." : ", avec un octet externe s<sup>2</sup> p<sup>6</sup>.") : "Les électrons de la couche la plus externe partent d’abord.");
      if (Z === 24) return n + "la règle de Klechkowski prévoit 4s<sup>2</sup> 3d<sup>4</sup>. L’expérience donne 4s<sup>1</sup> 3d<sup>5</sup> : une sous-couche 3d à moitié pleine est plus stable (explication usuelle, simplifiée).";
      if (Z === 29) return n + "la règle de Klechkowski prévoit 4s<sup>2</sup> 3d<sup>9</sup>. L’expérience donne 4s<sup>1</sup> 3d<sup>10</sup> : une sous-couche 3d pleine est plus stable (explication usuelle, simplifiée).";
      var p = place(Z); return n + "le dernier électron placé va dans une sous-couche " + p.b + ", l’élément est donc dans le bloc " + p.b + ". " + (un ? "Il reste " + un + " électron" + (un > 1 ? "s" : "") + " célibataire" + (un > 1 ? "s" : "") + "." : "Tous les électrons sont appariés."); }
  }
});
})();
