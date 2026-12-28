/* Mathématiques BA1 · chapitre 2 : limites, continuité, asymptotes */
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
/* MA12 : aides de dessin des chapitres 1 et 2 de maths BA1 (vague 7, 28/12/2026) : textes avec vrais exposants, formules (fractions, racines, limites), repère, courbes, démo ; même bloc dans sims-01.js et sims-02.js, le premier chargé sert */
window.MA12 = window.MA12 || (function(){
  var M = {}, D = M.D = Object.create(window.LABC), PI = Math.PI, MIN = 12.5;
  M.BL = "#1f4b9e"; M.GR = "#24775a"; M.RD = "#c0321d"; M.AM = "#b45309"; M.VI = "#6236c4"; M.INK = D.INK; M.MUT = D.MUT;
  /* ---- textes : « x^{10} », « f_{0} », « eˣ » et « 10⁻³ » : exposants et indices dessinés avec les vrais chiffres de la police ---- */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.72], KY = [0, 0.27, -0.38], PC = {}, NC = 0;
  function up(s){ return s.replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : c === "ˣ" ? "x" : c === "ⁿ" ? "n" : UP.indexOf(c); }); }
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ˣⁿ]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 2] : m[3] != null ? [up(m[3]), 2] : [m[4].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++NC > 4000){ PC = {}; NC = 0; } return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width + (p[1] ? s * 0.03 : 0); }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 14, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width + (p[1] ? s * 0.03 : 0); }); }
    if (o.halo) D.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo; pass(1); }); if (o.raw) D.raw(ctx, function(){ ctx.fillStyle = o.c; pass(0); }); else { ctx.fillStyle = o.c || D.INK; pass(0); } ctx.restore(); return tw; };
  D.tagW = function(ctx, t, o){ o = o || {}; return D.tw(ctx, t, o.s || 13, o.w || 800) + 16; };
  D.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = D.tagW(ctx, t, o), h = s + 10, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, nk = D.dk(ctx) && !o.bg;
    D.raw(ctx, function(){ D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = nk ? D.N.tag : o.bg || "rgba(255,255,255,.95)"; ctx.fill(); }); ctx.strokeStyle = nk && !o.stroke ? D.N.edge : o.stroke || "rgba(15,27,45,.14)"; ctx.lineWidth = 1.2; D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke();
    D.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:o.w || 800, c:o.c || D.INK, a:"left"}); return w; };
  M.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "#ffffff"; };
  M.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (D.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte qui choisit sa version courte d'après la largeur mesurée, puis rétrécit ; renvoie sa largeur */
  M.txt = function(ctx, L, x, y, s, mw, o){ o = o || {}; var w = o.w || 800, t = M.pick(ctx, L, Math.max(MIN, s - 1.5), w, mw); while (s > MIN && D.tw(ctx, t, s, w) > mw) s -= 0.5; return D.T(ctx, t, x, y, {s:s, w:w, c:o.c, a:o.a, halo:o.halo, hw:o.hw}); };
  /* ---- formules : liste de « texte », {t, c} texte coloré, {n, d} fraction, {r, i} racine, {l} limite, {hl, c} encadré teinté ---- */
  function arr(L){ return Array.isArray(L) ? L : [L]; }
  function atom(ctx, it, s, w){
    if (typeof it === "string") it = {t:it};
    if (it.t != null){ var q = it.k ? s * it.k : s, tw = D.tw(ctx, it.t, q, w); return {w:tw, u:q * (/\^\{|[⁰¹²³⁴⁵⁶⁷⁸⁹ˣ]/.test(it.t) ? 0.62 : 0.5), d:q * 0.42, f:function(x, y, c, h){ D.T(ctx, it.t, x, y, {s:q, w:w, a:"left", c:it.c || c, halo:h}); }}; }
    if (it.n){ var ss = Math.max(MIN, s * 0.8), A = M.lay(ctx, it.n, ss, w), B = M.lay(ctx, it.d, ss, w), W = Math.max(A.w, B.w) + s * 0.3, g = s * 0.14;
      return {w:W + s * 0.12, u:A.u + A.d + g, d:B.u + B.d + g, f:function(x, y, c, h){ A.f(x + s * 0.06 + (W - A.w) / 2, y - g - A.d, it.c || c, h); B.f(x + s * 0.06 + (W - B.w) / 2, y + g + B.u, it.c || c, h); if (h) D.raw(ctx, function(){ D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], h, 5); }); D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], it.c || c || D.INK, Math.max(1.4, s * 0.075)); }}; }
    if (it.r){ var R = M.lay(ctx, it.r, s, w), k = s * 0.5 + (it.i ? s * 0.12 : 0), tp = R.u + s * 0.1; return {w:k + R.w + s * 0.12, u:tp + s * 0.05, d:Math.max(R.d, s * 0.4), f:function(x, y, c, h){ var P = [[x + k - s * 0.46, y + s * 0.08], [x + k - s * 0.34, y - s * 0.02], [x + k - s * 0.2, y + s * 0.42], [x + k - s * 0.02, y - tp], [x + k + R.w + s * 0.08, y - tp]]; if (h) D.raw(ctx, function(){ D.line(ctx, P, h, 5); }); R.f(x + k + s * 0.02, y, it.c || c, h); D.line(ctx, P, it.c || c || D.INK, Math.max(1.4, s * 0.075)); if (it.i) D.T(ctx, it.i, x + s * 0.02, y - s * 0.3, {s:s * 0.58, w:w, a:"left", c:it.c || c}); }}; }
    if (it.l){ var sl = Math.max(MIN, s * 0.6), a = D.tw(ctx, "lim", s, w), b = D.tw(ctx, it.l, sl, w), z = Math.max(a, b); return {w:z + s * 0.3, u:s * 0.5, d:s * 0.42 + sl * 0.95, f:function(x, y, c, h){ D.T(ctx, "lim", x + z / 2, y, {s:s, w:w, c:it.c || c, halo:h}); D.T(ctx, it.l, x + z / 2, y + s * 0.42 + sl * 0.45, {s:sl, w:w, c:it.c || c, halo:h}); }}; }
    if (it.hl){ var H = M.lay(ctx, it.hl, s, w), p = s * 0.13; return {w:H.w + 2 * p, u:H.u + 3, d:H.d + 3, f:function(x, y, c){ var on = it.on; if (on){ D.raw(ctx, function(){ D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.fillStyle = D.rgba(it.c, D.dk(ctx) ? 0.55 : 0.16); ctx.fill(); }); ctx.strokeStyle = it.c; ctx.lineWidth = 1.6; D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.stroke(); } H.f(x + p, y, D.dk(ctx) && on ? "#0f1b2d" : it.c); }}; }
    return {w:0, u:0, d:0, f:function(){}};
  }
  M.lay = function(ctx, L, s, w){ w = w || 800; var A = arr(L).map(function(it){ return atom(ctx, it, s, w); }), o = {w:0, u:0, d:0}; A.forEach(function(a){ o.w += a.w; o.u = Math.max(o.u, a.u); o.d = Math.max(o.d, a.d); }); o.f = function(x, y, c, h){ A.forEach(function(a){ a.f(x, y, c, h); x += a.w; }); }; return o; };
  /* o = {a, c, mw largeur maximale, halo, w} ; renvoie la mise en page (w, u, d) */
  M.F = function(ctx, L, x, y, s, o){ o = o || {}; var q = M.lay(ctx, L, s, o.w); while (o.mw && s > MIN && q.w > o.mw){ s -= 0.5; q = M.lay(ctx, L, s, o.w); } q.f(o.a === "left" ? x : o.a === "right" ? x - q.w : x - q.w / 2, y, o.c || D.INK, o.halo); q.s = s; return q; };
  /* ---- nombres ---- */
  M.nf = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  M.n = function(v, d){ var s = M.nf(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };   /* sans zéros inutiles */
  M.ex = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9; };   /* l'écriture à d décimales est-elle exacte ? */
  M.eq = function(v, d){ return M.ex(v, d) ? "=" : "≈"; };
  M.th = function(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); };
  M.sup = function(n){ return "^{" + String(n).replace("-", "−") + "}"; };
  M.sci = function(x, n){ if (!x) return "0"; var p = Number(x).toExponential(n - 1).split("e"), m = p[0].replace("-", "").replace(".", ","); return (x < 0 ? "−" : "") + (+p[1] === 0 ? m : m + "·10" + M.sup(+p[1])); };
  /* n chiffres significatifs : écriture décimale tant qu'elle reste lisible, puissance de dix sinon */
  M.sg = function(x, n, lo, hi){ if (!x) return "0"; var r = +Number(x).toPrecision(n), e = Math.floor(Math.log10(Math.abs(r)) + 1e-12); if (e < (lo == null ? -3 : lo) || e > (hi == null ? 5 : hi)) return M.sci(x, n); return e >= 4 ? M.th(r) : M.nf(r, Math.max(0, n - 1 - e)); };
  M.htm = function(s){ return String(s).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>"); };
  M.sgn = function(v, d){ return v < 0 ? " − " + M.n(-v, d) : " + " + M.n(v, d); };
  /* ---- temps ---- */
  M.u = function(t, a, b){ return D.clamp((t - a) / (b - a), 0, 1); };
  M.e = function(t, a, b){ return D.ease(M.u(t, a, b)); };
  M.keys = function(t, K){ for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
  M.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démo automatique : A = [{d: durée, f: function(t){ règle tout l'état d'après t }}, …], en boucle ; toute action de l'élève appelle stop() */
  M.demo = function(k, A, start){ var d = {on:true, i:0, t:0}; d.stop = function(){ d.on = false; };
    d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.i = 0; d.t = 0; if (start) start(); A[0].f(0); });
    d.step = function(dt){ if (!d.on) return; d.t += dt; if (d.t > A[d.i].d){ d.i = (d.i + 1) % A.length; d.t = 0; if (start) start(); } A[d.i].f(d.t); }; return d; };
  M.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  /* ---- canevas : sous 340 px, dessiné pour 340 px puis réduit (souris comprise) ---- */
  M.stage = function(k, H){ var c = k.canvas(H, {studio:true}); D.adapt(c, function(w){ return Math.round(H * Math.min(1, w / 340)); }); function s(){ return Math.min(1, c.W / 340); }
    c.go = function(fn){ var q = s(), ctx = c.ctx; c.clear(); ctx.save(); ctx.scale(q, q); D.bg(ctx, c.W / q, H, 24); fn(ctx, c.W / q, H); ctx.restore(); };
    c.ptr = function(fn){ c.pointer(function(t, p){ var q = s(); fn(t, {x:p.x / q, y:p.y / q}); }); }; return c; };
  /* bandeau du haut : grande réponse (formule), phrase, pastille ; renvoie le y suivant. big ou {alt:[…]} de la plus longue à la plus courte */
  M.head = function(ctx, W, big, small, chip, o){ o = o || {}; var hh = 74, fr = (big && big.alt ? big.alt[0] : big).some(function(z){ return z && z.n; }), s0 = fr ? 22 : W < 420 ? 23 : 27, cs = W < 420 ? 12.5 : 13.5, cw = chip ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0, B = big && big.alt ? big.alt : [big], q, s, i;
    D.card(ctx, 10, 10, W - 20, hh);
    for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > 19 && q.w + cw > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w + cw <= W - 46) break; }
    if (q.w + cw > W - 46){ cw = 0; s = s0; while (s > 15 && q.w > W - 46){ s -= 0.5; q = M.lay(ctx, B[B.length - 1], s); } }
    q.f(23, 10 + hh * 0.37, o.c || D.INK); if (cw) D.tag(ctx, chip.t, W - 21, 10 + hh * 0.35, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    M.txt(ctx, small, 23, 10 + hh * 0.77, W < 420 ? 14 : 15.5, W - 46, {a:"left", w:700, c:o.sc || D.INK}); return 10 + hh + 8; };
  M.dotline = function(ctx, x0, y0, x1, y1, col, w, dash){ D.line(ctx, [[x0, y0], [x1, y1]], col, w || 1.6, dash || [5, 4]); };
  /* ---- repère : graduations hors du cadre (jamais sous une courbe), axes par l'origine s'ils sont visibles ---- */
  M.step = function(r){ var d = Math.pow(10, Math.floor(Math.log10(r) + 1e-9)), m = r / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  M.ticks = function(a, b, st){ var T = [], i = Math.ceil(a / st - 1e-6), n = 0; for (; i * st <= b + st * 1e-6 && n < 400; i++, n++) T.push(i ? +(i * st).toPrecision(12) : 0); return T; };
  M.tk = function(v, d){ return Math.abs(v) >= 1000 ? (v < 0 ? "−" : "") + M.th(Math.abs(v)) : M.nf(v, d); };
  M.dec = function(st){ return Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); };
  M.axes = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B, x0:o.x0, x1:o.x1, y0:o.y0, y1:o.y1}, s = o.s || 13;
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    var sx = o.sx || M.step((o.x1 - o.x0) * (o.px || 44) / (R - L)), sy = o.sy || M.step((o.y1 - o.y0) * (o.py || 40) / (B - T)), xt = o.xt || M.ticks(o.x0, o.x1, sx).map(function(v){ return [v, M.tk(v, M.dec(sx))]; }), yt = o.yt || M.ticks(o.y0, o.y1, sy).map(function(v){ return [v, M.tk(v, M.dec(sy))]; });
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "#fbfcfe"; ctx.fillRect(L, T, R - L, B - T); ctx.strokeStyle = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); xt.forEach(function(t){ var p = Math.round(a.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); }); yt.forEach(function(t){ var p = Math.round(a.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
      ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.18)"; ctx.strokeRect(L + 0.5, T + 0.5, R - L - 1, B - T - 1); });
    var ax = dk ? "#8a97aa" : "#7a8696"; D.raw(ctx, function(){ if (o.y0 < 0 && o.y1 > 0) D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], ax, 1.6); if (o.x0 < 0 && o.x1 > 0) D.line(ctx, [[a.X(0), T], [a.X(0), B]], ax, 1.6); });
    /* étiquettes : on en saute si elles se touchent, en gardant le zéro */
    var xe = o.xl ? R + 4 - D.tw(ctx, o.xl, s + 1, 800) - 6 : R + 10, last = -1e9, wm = 0; xt.forEach(function(t){ wm = Math.max(wm, D.tw(ctx, t[1] || "", s, 600)); }); var gp = xt.length > 1 ? a.X(xt[1][0]) - a.X(xt[0][0]) : 1e9, ke = Math.max(1, Math.ceil((wm + 9) / gp)), i0 = 0; xt.forEach(function(t, i){ if (t[0] === 0) i0 = i; });
    if (o.nx !== false) xt.forEach(function(t, i){ if (!t[1] || (i - i0) % ke) return; var w = D.tw(ctx, t[1], s, 600), x = a.X(t[0]); if (x - w / 2 < last + 6 || x + w / 2 > xe || x - w / 2 < 12) return; last = x + w / 2; D.T(ctx, t[1], x, B + 13, {s:s, w:600, c:t[2] || D.MUT}); });
    if (o.xl) D.T(ctx, o.xl, R + 4, B + 13, {s:s + 1, w:800, c:o.xc || D.INK, a:"right"});
    var ly = 1e9, ky = 1; if (o.ny !== false) yt.forEach(function(t){ if (!t[1]) return; var y = a.Y(t[0]); if (y > ly - s - 3 || (o.yl && y < T + 21)) return; ly = y; D.T(ctx, t[1], L - 6, y, {s:s, w:600, c:t[2] || D.MUT, a:"right"}); });
    if (o.yl) D.T(ctx, o.yl, L - 6, T + 6, {s:s + 1, w:800, c:o.yc || D.INK, a:"right"}); return a; };
  M.clip = function(ctx, a, fn){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); fn(); ctx.restore(); };
  /* courbe y = f(x) sur des morceaux [[x0, x1], …] (un par intervalle de définition) ; mp(x, y) → point à dessiner, pour les transformations */
  M.curve = function(ctx, a, f, P, col, w, o){ o = o || {}; var H = a.B - a.T, n0 = o.n || Math.max(200, Math.round((a.R - a.L) * 1.3)); M.clip(ctx, a, function(){ ctx.strokeStyle = col; ctx.lineWidth = w || 3; ctx.lineJoin = "round"; ctx.lineCap = o.dash ? "butt" : "round"; if (o.dash) ctx.setLineDash(o.dash); if (o.al != null) ctx.globalAlpha *= o.al;
      P.forEach(function(q){ if (!(q[1] > q[0])) return; var st = false, i, x, y, z; ctx.beginPath(); for (i = 0; i <= n0; i++){ x = q[0] + (q[1] - q[0]) * i / n0; y = f(x); if (!isFinite(y)){ st = false; continue; } z = o.mp ? o.mp(x, y) : [x, y]; var px = a.X(z[0]), py = D.clamp(a.Y(z[1]), a.T - 3 * H, a.B + 3 * H); if (st) ctx.lineTo(px, py); else ctx.moveTo(px, py); st = true; } ctx.stroke(); }); }); };
  M.dot = function(ctx, x, y, col, r){ r = r || 6.5; D.raw(ctx, function(){ ctx.fillStyle = D.dk(ctx) ? "#0d1421" : "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r + 2.4, 0, 7); ctx.fill(); }); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  M.hole = function(ctx, x, y, col, r){ r = r || 6; D.raw(ctx, function(){ ctx.fillStyle = M.halo(ctx); ctx.beginPath(); ctx.arc(x, y, r + 1, 0, 7); ctx.fill(); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.stroke(); };
  /* poignée à attraper : point plein, anneau qui respire et flèches (h, v ou les deux) */
  M.grab = function(ctx, x, y, col, T, ax){ var r = 8, i, A = ax === "h" ? [0, PI] : ax === "v" ? [-PI / 2, PI / 2] : ax === "2" ? [0, PI / 2, PI, -PI / 2] : []; ctx.save(); ctx.globalAlpha *= 0.28 + 0.14 * Math.sin((T || 0) * 3); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r + 7, 0, 7); ctx.fill(); ctx.restore();
    A.forEach(function(g){ var q = r + 12, c = Math.cos(g), s = Math.sin(g); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x + c * (q + 6), y + s * (q + 6)); ctx.lineTo(x + c * q - s * 5, y + s * q + c * 5); ctx.lineTo(x + c * q + s * 5, y + s * q - c * 5); ctx.closePath(); ctx.fill(); }); M.dot(ctx, x, y, col, r); };
  /* poignée dont l’anneau et les flèches restent dans le cadre du repère */
  M.grabIn = function(ctx, a, x, y, col, T, ax){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); M.grab(ctx, x, y, col, T, ax); ctx.restore(); M.dot(ctx, x, y, col, 8); };
  /* jeton : pastille pleine avec une valeur */
  M.pillW = function(ctx, t, s){ return Math.max((s || 15) * 2, D.tw(ctx, t, s || 15, 800) + 18); };
  M.pill = function(ctx, t, x, y, col, s, al){ s = s || 15; var w = M.pillW(ctx, t, s), h = s * 1.85, dk = D.dk(ctx), q = dk ? D.nhex(col) : col; if (al != null && al <= 0.01) return w; ctx.save(); if (al != null) ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, D.shade(q, 0.18)], [1, D.shade(q, -0.08)]]); ctx.fill(); ctx.restore(); }); D.T(ctx, t, x, y + 0.5, {s:s, w:800, c:dk ? "#0d1421" : "#ffffff", raw:true}); ctx.restore(); return w; };
  /* coche ou croix dessinées */
  M.mark = function(ctx, x, y, r, ok, col){ col = col || (ok ? M.GR : M.RD); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); D.raw(ctx, function(){ var c = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[x - r * 0.45, y + r * 0.02], [x - r * 0.12, y + r * 0.38], [x + r * 0.48, y - r * 0.34]], c, r * 0.24); else { D.line(ctx, [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], c, r * 0.24); D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], c, r * 0.24); } }); };
  M.near = function(p, x, y, r){ return Math.hypot(p.x - x, p.y - y) < (r || 24); };
  M.inBox = function(p, b, m){ m = m || 0; return !!b && p.x >= b[0] - m && p.x <= b[2] + m && p.y >= b[1] - m && p.y <= b[3] + m; };
  M.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  M.last = function(k){ return k.ctrl.lastElementChild; };
  M.range = function(s, a, b){ s.el.min = a; s.el.max = b; if (s.value < a || s.value > b) s.set(D.clamp(s.value, a, b)); else s.set(s.value); };
  return M;
})();
(function(){
"use strict";
var M = window.MA12, D = M.D;
/* 1 ---- epsilon-delta (refonte vague 7, 28/12/2026) : un dialogue en trois temps, « tu choisis ε », « je réponds δ », « on teste tous les x » ; la vue zoome quand ε rétrécit ---- */
var EP = {
  quad: {o:"(x³ − x²)/(x − 1) en 1", a:1, L:1, f:function(x){ return x * x; }, trou:true, nt:"Pour x ≠ 1, f(x) = x² : la courbe monte plus vite à droite, c’est donc le côté droit qui impose δ. Le plus grand δ qui convient est √(1 + ε) − 1 (pour ε ≤ 1,5, il est plus petit que la distance disponible à gauche)."},
  trou: {o:"(x² − 1)/(x − 1) en 1", a:1, L:2, f:function(x){ return x + 1; }, trou:true, nt:"Pour x ≠ 1, f(x) = x + 1 : δ = ε convient toujours. f(1) n’existe pas, et pourtant la limite vaut 2."},
  sinc: {o:"sin x / x en 0", a:0, L:1, f:function(x){ return x ? Math.sin(x) / x : 1; }, trou:true, nt:"Limite remarquable : sin x / x tend vers 1 en 0, où la fonction n’est pas définie."},
  lin:  {o:"3x − 2 en 2", a:2, L:4, f:function(x){ return 3 * x - 2; }, nt:"|f(x) − 4| = 3·|x − 2| : δ = ε/3 convient toujours."},
  osc:  {o:"x·sin(1/x) en 0", a:0, L:0, pas:true, f:function(x){ return x ? x * Math.sin(1 / x) : 0; }, trou:true, nt:"La courbe oscille sans fin, mais |x·sin(1/x)| ≤ |x| : δ = ε convient toujours, la limite est 0."},
  saut: {o:"x/|x| en 0 (saut)", a:0, L:1, f:function(x){ return x < 0 ? -1 : 1; }, trou:true, saut:true, nt:"On teste L = 1. À gauche de 0, f(x) = −1 reste à la distance 2 de L. Avec une autre valeur de L, même échec dès que ε ≤ 1 : L devrait être à moins de 1 de −1 et à moins de 1 de 1."}
};
/* plus grand δ (≤ 1,5) tel que |f(x) − L| < ε pour 0 < |x − a| < δ : première sortie de la bande, affinée par dichotomie */
/* pour x·sin(1/x), |f(x)| ≤ |x| : on part de ε et on avance par centièmes d’oscillation */
var DM = {k:""};
function dMax(E, eps){ var key = E.o + eps; if (DM.k !== key) DM = {k:key, v:dMax0(E, eps)}; return DM.v; }
function dMax0(E, eps){ if (E.saut) return eps > 2 ? 1.5 : 0; var st = 0.0005, d, lo, hi, i, m; function out(q){ return Math.abs(E.f(E.a + q) - E.L) >= eps - 1e-12 || Math.abs(E.f(E.a - q) - E.L) >= eps - 1e-12; } for (d = E.pas ? eps : st; d < 1.5; d += st){ if (E.pas) st = Math.min(0.0005, 0.02 * d * d); if (out(d)){ lo = Math.max(0, d - st); hi = d; for (i = 0; i < 40; i++){ m = (lo + hi) / 2; if (out(m)) hi = m; else lo = m; } return hi; } } return 1.5; }
SFA.sim({
  id: "um-c02-epsilon-delta", ch: "c02", tag: "Définition de la limite",
  titre: "La limite comme un défi : pour tout ε, trouve un δ",
  resume: "Un dialogue en trois temps : tu choisis une tolérance ε, je réponds une distance δ, et on teste tous les x. Et un saut, où aucune réponse ne marche.",
  but: "Glisse un bord de la bande orange pour choisir ε (jusqu'où f(x) peut s'écarter de L), puis un bord de la bande bleue pour choisir δ. Le testeur parcourt tous les x de la bande bleue, sauf a : chaque f(x) doit tomber dans la bande orange.",
  aRetenir: "lim<sub>x→a</sub> f(x) = L signifie : ∀ε > 0, ∃δ > 0, 0 < |x − a| < δ ⇒ |f(x) − L| < ε. L'ordre compte : ε d'abord, δ ensuite, et δ dépend de ε. On exclut x = a : la valeur f(a), si elle existe, n'intervient pas.",
  piege: "Un δ qui convient pour un ε ne convient pas forcément pour un ε plus petit. Et pour montrer que L n'est pas la limite, il suffit d'un seul ε pour lequel aucun δ ne marche.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, sw:0, done:false, al:1, dl:1, v:null, drag:null, gen:0}, G = {}, tick = M.clock();
    var fs = k.select("Fonction et point a", Object.keys(EP).map(function(q){ return [q, EP[q].o]; }), "quad", function(){ stop(); relance(); });
    var es = k.slider("ε : tolérance sur f(x)", 0.01, 1.5, 0.01, 0.5, "", function(){ stop(); relance(); }), ds = k.slider("δ : distance à a", 0.001, 1.5, 0.001, 0.2, "", function(){ stop(); relance(); });
    k.button("Répondre le plus grand δ", function(){ stop(); rep(); relance(); }, true);
    k.button("Être deux fois plus exigeant (ε ÷ 2)", function(){ stop(); es.set(Math.max(0.01, Math.round(es.value * 50) / 100)); relance(); });
    var demo = M.demo(k, [{d:17.4, f:acte1}, {d:11.4, f:acte2}], function(){ st.v = null; });
    var ro = k.readouts(["a", "L", "Plus grand δ qui convient", "Verdict pour ce δ"]), note = M.note(k);
    function relance(){ st.sw = 0; st.done = false; st.gen = 0; }
    function stop(){ if (demo.on){ demo.stop(); st.hd = null; st.al = st.dl = 1; st.done = true; st.gen = 1; } }
    function best(){ return dMax(EP[fs.value], es.value); } function fl(d){ var p = d >= 0.1 ? 100 : 1000; return Math.max(0.001, Math.floor(d * p + 1e-6) / p); }
    function rep(){ ds.set(fl(best())); }
    function pose(f, e, d, sw, al, dl){ if (fs.value !== f){ fs.set(f); st.v = null; } es.set(e); ds.set(d); st.sw = sw; st.done = sw >= 1; st.ch = sw <= 0 && dl >= 1; st.al = al; st.dl = dl; }
    /* ---- démo : δ trop grand, δ qui convient, ε plus petit deux fois ; puis le saut ---- */
    function acte1(t){ var e = t < 8.6 ? 0.5 : t < 12.4 ? D.lerp(0.5, 0.1, M.e(t, 8.6, 9.4)) : D.lerp(0.1, 0.02, M.e(t, 12.4, 13)), d = t < 8.6 ? D.lerp(0.5, 0.22, M.e(t, 4.9, 5.7)) : t < 12.4 ? D.lerp(0.22, 0.048, M.e(t, 9.4, 10)) : D.lerp(0.048, 0.009, M.e(t, 13, 13.5));
      var sw = t < 4.9 ? M.u(t, 1.9, 3.6) : t < 5.7 ? 0 : t < 8.6 ? M.u(t, 5.7, 7.3) : t < 10 ? 0 : t < 12.4 ? M.u(t, 10, 11.2) : t < 13.5 ? 0 : M.u(t, 13.5, 14.7); pose("quad", t < 8.6 || t > 9.4 && t < 12.4 || t > 13 ? +e.toFixed(2) : e, d, sw, M.u(t, 0.05, 0.6), M.u(t, 1.3, 1.8));
      st.hd = t < 1.4 ? [["La limite en 1 vaut-elle 1 ?"], ["f(x) = (x³ − x²)/(x − 1), qui n’existe pas en x = 1", "f(x) = (x³ − x²)/(x − 1)"]] : t < 3.6 ? [["Essai : δ = ", {t:"0,5", c:M.BL}], ["tous les x à moins de 0,5 de 1 conviennent-ils ?", "tous ces x conviennent-ils ?"]] : t < 4.9 ? [[{t:"δ = 0,5 : trop grand", c:M.RD}], ["x = 1,4 donne f(x) = 1,96 : trop loin de 1"]] : t < 7.3 ? [["Je réduis : δ = ", {t:M.nf(ds.value, 2), c:M.BL}], ["on recommence le test"]] : t < 8.6 ? [[{t:"δ = 0,22 convient", c:M.GR}], ["tous les f(x) sont à moins de 0,5 de 1"]] : t < 11.2 ? [["Plus exigeant : ε = ", {t:M.nf(es.value, 2), c:M.AM}], t < 10 ? ["il faut une nouvelle réponse"] : ["je réponds δ = " + M.nf(ds.value, 3)]] : t < 12.4 ? [[{t:"δ = 0,048 convient", c:M.GR}], ["ε a diminué, δ aussi"]] : t < 14.7 ? [["Encore : ε = ", {t:M.nf(es.value, 2), c:M.AM}], t < 13.5 ? ["il faut une nouvelle réponse"] : ["je réponds δ = " + M.nf(ds.value, 3)]] : [["Pour tout ε, il y a un δ"], ["c’est cela, « la limite en 1 vaut 1 »"], {t:"lim = 1", c:M.GR}]; }
    function acte2(t){ var d = t < 4 ? 0.5 : t < 6 ? D.lerp(0.5, 0.1, M.e(t, 4, 4.4)) : t < 8 ? D.lerp(0.1, 0.01, M.e(t, 6, 6.4)) : D.lerp(0.01, 0.001, M.e(t, 8, 8.3)), sw = t < 4 ? M.u(t, 1.6, 2.8) : t < 4.4 ? 0 : t < 6 ? M.u(t, 4.4, 5.5) : t < 6.4 ? 0 : t < 8 ? M.u(t, 6.4, 7.4) : t < 8.3 ? 0 : M.u(t, 8.3, 9.1); pose("saut", 0.5, d, sw, M.u(t, 0.05, 0.5), M.u(t, 1, 1.5));
      st.hd = t < 1.4 ? [["x/|x| : limite 1 en 0 ?"], ["je choisis ε = 0,5"]] : t < 2.8 ? [["Essai : δ = ", {t:"0,5", c:M.BL}], ["on teste des deux côtés de 0"]] : t < 4 ? [[{t:"δ = 0,5 : échec", c:M.RD}], ["à gauche de 0, f(x) = −1"]] : t < 7.4 ? [["Et δ = ", {t:M.n(ds.value, 3), c:M.BL}, " ?"], ["à gauche, f(x) vaut toujours −1"]] : [[{t:"Aucun δ ne marche", c:M.RD}], ["même tout près de 0, −1 est à la distance 2 de 1"], {t:"1 n’est pas la limite", c:M.RD}]; }
    function pire(E, d){ var b = 0, xb = null, dc = Math.max(1, Math.ceil(-Math.log10(d) - 1e-9) + (d > 0.15 ? 0 : 1)); [dc, dc + 1].forEach(function(q){ if (xb !== null) return; var p = Math.pow(10, q); for (var i = -Math.ceil(d * p); i <= Math.ceil(d * p); i++){ var x = Math.round(E.a * p + i) / p, z = Math.abs(x - E.a); if (z < 1e-9 || z >= d - 1e-9) continue; var v = Math.abs(E.f(x) - E.L); if (v >= es.value - 1e-9 && v > b + 1e-9){ b = v; xb = x; } } dcu = q; }); return xb === null ? null : [xb, dcu]; } var dcu = 2;
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var E = EP[fs.value]; if (st.drag){ if (t === "up"){ st.drag = null; relance(); return; } if (t === "drag"){ if (st.drag === "e") es.set(Math.round(D.clamp(Math.abs(a.iy(p.y) - E.L), 0.01, 1.5) * 100) / 100); else { var v = D.clamp(Math.abs(a.ix(p.x) - E.a), 0.001, 1.5), q = v < 0.1 ? 1000 : 100; ds.set(Math.round(v * q) / q); } k.redraw(); } return; }
      var inn = p.x > a.L - 4 && p.x < a.R + 4 && p.y > a.T - 4 && p.y < a.B + 4, de = Math.min(Math.abs(p.y - a.Y(E.L + es.value)), Math.abs(p.y - a.Y(E.L - es.value))), dd = Math.min(Math.abs(p.x - a.X(E.a + ds.value)), Math.abs(p.x - a.X(E.a - ds.value))), hit = inn && Math.min(de, dd) < 20 ? (M.near(p, G.he[0], G.he[1], 22) ? "e" : M.near(p, G.hd[0], G.hd[1], 22) ? "d" : de < dd ? "e" : "d") : null;
      if (t === "move") c.cv.style.cursor = hit === "e" ? "ns-resize" : hit === "d" ? "ew-resize" : "default"; if (t === "down" && hit){ stop(); st.drag = hit; } });
    function vue(E){ var e = es.value, b = E.saut ? 0 : best(), d = ds.value; return {hx:D.clamp(Math.max(3.1 * b, 1.55 * d), 0.0015, 2.6), hy:E.saut ? Math.max(2.3, (0.85 + e) / 0.7) : 2.7 * e, yc:E.saut ? 0.15 : E.L}; }
    function render(ctx, W){
      var E = EP[fs.value], e = es.value, d = ds.value, dm = best(), ok = d <= dm + 1e-9, HL = M.halo(ctx), dk = D.dk(ctx), a0 = E.a, L0 = E.L, V = vue(E), i, bad = ok ? null : pire(E, d), de = 2, dd = d < 0.0995 ? 3 : 2, hd = st.hd, te = M.n(e, de), td = M.n(d, 3), done = st.done;
      if (!st.v) st.v = V; if (!st.drag){ var q = Math.min(1, st.dt * 9); ["hx", "hy"].forEach(function(z){ st.v[z] = Math.exp(D.lerp(Math.log(st.v[z]), Math.log(V[z]), q)); }); st.v.yc = V.yc; } V = st.v;
      if (!hd) hd = !done ? [["On teste δ = ", {t:td, c:M.BL}], ["chaque x à moins de " + td + " de " + a0 + ", sauf " + a0, "tous les x de la bande"]] : ok ? [[{t:"δ = " + td + " convient", c:M.GR}], ["si 0 < |x − " + a0 + "| < " + td + ", alors |f(x) − " + L0 + "| < " + te, "tous les f(x) à moins de " + te + " de " + L0]].map(function(z, j){ return j && a0 === 0 ? z.map(function(w){ return w.replace("|x − 0|", "|x|").replace("|f(x) − 0|", "|f(x)|"); }) : z; })
        : [E.saut ? [{t:"δ = " + td + " : échec", c:M.RD}] : [{t:"δ = " + td + " : trop grand", c:M.RD}], bad ? ["x = " + M.nf(bad[0], bad[1]) + " donne f(x) " + M.eq(E.f(bad[0]), bad[1] + 1) + " " + M.n(E.f(bad[0]), bad[1] + 1) + " : trop loin de " + L0, "f(" + M.nf(bad[0], bad[1]) + ") " + M.eq(E.f(bad[0]), bad[1] + 1) + " " + M.n(E.f(bad[0]), bad[1] + 1) + " : trop loin"] : ["près du bord, f(x) sort de la bande"]];
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- le graphe : bande ε, bande δ, testeur ---- */
      var hg = 344; D.card(ctx, 10, y0, W - 20, hg); var a = G.a = M.axes(ctx, {L:54, R:W - 24, T:y0 + 14, B:y0 + hg - 28, x0:a0 - V.hx, x1:a0 + V.hx, y0:V.yc - V.hy, y1:V.yc + V.hy, px:60, py:44, xl:"x"});
      function rgb(col, al){ return D.rgba(dk ? D.nhex(col) : col, al); }
      var yh = D.clamp(a.Y(L0 + e), a.T, a.B), yb = D.clamp(a.Y(L0 - e), a.T, a.B), xg = D.clamp(a.X(a0 - d), a.L, a.R), xd = D.clamp(a.X(a0 + d), a.L, a.R), xa = a.X(a0), yl = a.Y(L0);
      ctx.save(); ctx.globalAlpha = st.al; D.raw(ctx, function(){ ctx.fillStyle = rgb(M.AM, dk ? 0.20 : 0.15); ctx.fillRect(a.L, yh, a.R - a.L, yb - yh); }); D.line(ctx, [[a.L, yh], [a.R, yh]], M.AM, 2); D.line(ctx, [[a.L, yb], [a.R, yb]], M.AM, 2); ctx.restore();
      ctx.save(); ctx.globalAlpha = st.dl; D.raw(ctx, function(){ ctx.fillStyle = rgb(M.BL, dk ? 0.20 : 0.13); ctx.fillRect(xg, a.T, xd - xg, a.B - a.T); }); D.line(ctx, [[xg, a.T], [xg, a.B]], M.BL, 2); D.line(ctx, [[xd, a.T], [xd, a.B]], M.BL, 2); ctx.restore();
      M.dotline(ctx, a.L, yl, a.R, yl, D.MUT, 1.3, [3, 4]); M.dotline(ctx, xa, a.T, xa, a.B, D.MUT, 1.3, [3, 4]);
      var px = (a.x1 - a.x0) / (a.R - a.L), g0 = E.trou || E.saut ? px * 0.5 : 0, ink = dk ? "#aab6c8" : "#4a5a70"; M.curve(ctx, a, E.f, [[a.x0, a0 - g0], [a0 + g0, a.x1]], ink, 3, {n:900});
      /* partie testée : verte dans la bande, rouge dehors ; empreinte des x (en bas) et des f(x) (à gauche) */
      var N = 220, sw = done ? 1 : st.sw, xt = null; if (st.dl > 0.9 && sw > 0) M.clip(ctx, {L:a.L - 9, R:a.R, T:a.T, B:a.B + 8}, function(){ for (i = 0; i < N * sw; i++){ var x = a0 - d + 2 * d * (i + 0.5) / N; if (Math.abs(x - a0) < px * 2) continue; var y = E.f(x), g = Math.abs(y - L0) < e, X = a.X(x), Y = a.Y(y); xt = [x, y, g]; ctx.fillStyle = g ? M.GR : M.RD; if (Y > a.T - 2 && Y < a.B + 2){ ctx.beginPath(); ctx.arc(X, Y, 3, 0, 7); ctx.fill(); } ctx.fillRect(X - d / px / N - 0.4, a.B - 5, 2 * d / px / N + 0.8, 5); if (Y > a.T && Y < a.B) ctx.fillRect(a.L, Y - 1.2, 8, 2.4); } });
      if (st.dl > 0.9 && sw > 0){ var u = done ? 0.5 - 0.5 * Math.cos(st.T * 1.1) : sw, x2 = a0 - d + 2 * d * D.clamp(u, 0.004, 0.996); if (Math.abs(x2 - a0) > px * 3){ var y2 = E.f(x2), g2 = Math.abs(y2 - L0) < e, cg = g2 ? M.GR : M.RD, X2 = a.X(x2), Y2 = a.Y(y2); if (Y2 > a.T && Y2 < a.B){ D.line(ctx, [[X2, a.B], [X2, Y2]], cg, 2.2); D.arrow(ctx, X2, Y2, a.L + 9, Y2, cg, 2.2, 9); M.dot(ctx, X2, Y2, cg, 6.5); } else D.arrow(ctx, X2, a.B, X2, Y2 < a.T ? a.T + 3 : a.B - 3, cg, 2.2, 10); } }
      if (E.trou && !E.saut) M.hole(ctx, xa, yl, ink, 5.5); if (E.saut) [1, -1].forEach(function(v){ M.hole(ctx, xa, a.Y(v), ink, 5.5); });
      if (st.al > 0.6){ D.T(ctx, "L + ε", a.R - 30, yh - 11 < a.T + 8 ? yh + 12 : yh - 11, {s:15, w:800, c:M.AM, a:"right", halo:HL}); D.T(ctx, "L − ε", a.R - 30, yb + 12 > a.B - 8 ? yb - 11 : yb + 12, {s:15, w:800, c:M.AM, a:"right", halo:HL}); }
      if (st.dl > 0.6){ var wl = D.tw(ctx, "a − δ", 15, 800); D.T(ctx, "a − δ", Math.max(a.L + 12 + wl, xg - 6), a.T + 13, {s:15, w:800, c:M.BL, a:"right", halo:HL}); D.T(ctx, "a + δ", Math.min(a.R - 4 - wl, xd + 6), a.T + 13, {s:15, w:800, c:M.BL, a:"left", halo:HL}); }
      G.he = [a.R - 13, yh]; G.hd = [xd, a.B - 22]; if (!demo.on){ M.grab(ctx, G.he[0], G.he[1], M.AM, st.T, "v"); M.grab(ctx, G.hd[0], G.hd[1], M.BL, st.T, "h"); }
      /* ---- le dialogue ---- */
      var yd = y0 + hg + 8, hdg = H - 10 - yd, rh = hdg / 3; D.card(ctx, 10, yd, W - 20, hdg);
      function rang(j, col, L1, L2, al, mark){ var y = yd + j * rh; ctx.save(); ctx.globalAlpha = al; if (j){ ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(22, y); ctx.lineTo(W - 22, y); ctx.stroke(); } if (mark != null) M.mark(ctx, 37, y + rh / 2, 14, mark); else { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(37, y + rh / 2, 14, 0, 7); ctx.fill(); D.T(ctx, String(j + 1), 37, y + rh / 2 + 0.5, {s:16, w:800, c:dk ? "#0d1421" : "#ffffff", raw:true}); } M.txt(ctx, L1, 62, y + rh * 0.32, 16, W - 84, {a:"left", c:col}); M.txt(ctx, L2, 62, y + rh * 0.71, 14, W - 84, {a:"left", w:700, c:D.INK}); ctx.restore(); }
      function mo(v){ return M.n(v, 3); } rang(0, M.AM, ["Tu choisis ε = " + te], ["f(x) doit rester entre " + mo(L0 - e) + " et " + mo(L0 + e), "f(x) entre " + mo(L0 - e) + " et " + mo(L0 + e)], st.al);
      rang(1, M.BL, [(demo.on && st.ch ? "Je cherche un δ : " : "Je réponds δ = ") + (dd === 2 ? M.n(d, 2) : M.n(d, 3))], ["x entre " + mo(a0 - d) + " et " + mo(a0 + d) + ", mais x ≠ " + a0], st.dl);
      rang(2, done ? (ok ? M.GR : M.RD) : D.MUT, done ? (ok ? ["Tous les x testés conviennent"] : E.saut ? ["Tous les x < 0 sortent de la bande"] : ["Des x sortent de la bande"]) : ["On teste tous les x de la bande"], done ? (ok ? ["chaque f(x) tombe dans la bande orange"] : E.saut ? ["δ plus petit : même résultat"] : ["il faut un δ plus petit : au plus " + M.n(fl(dm), 3), "δ au plus " + M.n(fl(dm), 3)]) : ["f(x) tombe-t-il dans la bande orange ?"], demo.on && st.sw <= 0 ? 0 : 1, done ? ok : null);
      ro.set(0, String(a0)); ro.set(1, String(L0)); ro.set(2, E.saut ? "aucun" : dm >= 1.5 ? "plus de 1,5" : M.n(fl(dm), 3)); ro.set(3, done ? (ok ? "δ convient" : E.saut ? "aucun δ ne convient" : "δ trop grand") : "test en cours");
      note(E.nt, E.saut ? "warn" : "ok");
    }
    st.dt = 0.02; function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.2); st.T += dt; if (demo.on) demo.step(dt); else if (!st.drag && !st.done){ st.sw += dt / 1.7; if (st.sw >= 1){ st.sw = 1; st.done = true; } } else if (st.drag) st.done = true; paint(); }).play();
  }
});

/* 2 ---- limites latérales et continuité (refonte vague 7, 28/12/2026) : deux marcheurs s'approchent de a ; la vue zoome sur x, la courbe s'aplatit sur sa limite (ou pas) ---- */
var AP = {
  cont: {o:"x² en 1", n:"x²", a:1, f:function(x){ return x * x; }, L:[1, 1], fa:1, y:[-1.4, 3.4], fr:[-1, 3]},
  trou: {o:"(x² − 4)/(x − 2) en 2", n:"(x² − 4)/(x − 2)", a:2, f:function(x){ return x + 2; }, L:[4, 4], fa:1, y:[-0.4, 6.6], fr:[0, 6]},
  saut: {o:"|x|/x en 0", n:"|x|/x", a:0, f:function(x){ return x < 0 ? -1 : 1; }, L:[-1, 1], fa:null, y:[-2.4, 2.4], fr:[-2, 2]},
  inf:  {o:"1/(x − 1) en 1", n:"1/(x − 1)", a:1, f:function(x){ return 1 / (x - 1); }, L:[-Infinity, Infinity], fa:null, y:[-14, 14], fr:[-10, 10]},
  inf2: {o:"1/x² en 0", n:"1/x²", a:0, f:function(x){ return 1 / (x * x); }, L:[Infinity, Infinity], fa:null, y:[-4, 24], fr:[-2, 20]},
  osc:  {o:"sin(1/x) en 0", n:"sin(1/x)", a:0, f:function(x){ return Math.sin(1 / x); }, L:[NaN, NaN], fa:null, y:[-1.8, 1.8], fr:[-1.5, 1.5], osc:true}
};
SFA.sim({
  id: "um-c02-approche-continuite", ch: "c02", tag: "Limites latérales, continuité",
  titre: "Approcher un point des deux côtés : limites latérales et continuité",
  resume: "Deux points marchent sur la courbe vers a, l'un par la gauche, l'autre par la droite. Arrivent-ils à la même hauteur ? Et que vaut f(a) dans l'histoire ?",
  but: "Glisse le point bleu et le point violet vers x = a : la vue zoome à mesure que tu approches. Compare les deux hauteurs. Puis glisse le point orange, f(a), de haut en bas : la limite ne bouge pas, mais la continuité en dépend.",
  aRetenir: "La limite en a existe si et seulement si les limites à gauche et à droite existent et sont égales ; f(a) n'y intervient pas. f est continue en a si f(a) existe et lim<sub>x→a</sub> f(x) = f(a). Si la limite est un réel L et que f(a) n'existe pas ou diffère de L, poser f(a) = L rend f continue en a : c'est le prolongement par continuité.",
  piege: "« f(a) existe » ne suffit pas, et « la limite existe » non plus : il faut les deux et leur égalité. Un saut, une branche infinie ou une oscillation sans fin ne se réparent pas en choisissant f(a).",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, rows:0, w:2, drag:null, dt:0.02, rev:null}, G = {}, tick = M.clock();
    var fs = k.select("Fonction et point a", Object.keys(AP).map(function(q){ return [q, AP[q].o]; }), "trou", function(){ stop(); neuf(); });
    var eg = k.slider("À gauche : a − x = 10<sup>−e</sup>, e =", -0.2, 4, 0.05, 0.5, "", stop), ed = k.slider("À droite : x − a = 10<sup>−e</sup>, e =", -0.2, 4, 0.05, 0.5, "", stop);
    var df = k.toggle("Donner une valeur à f(a)", true, stop), va = k.slider("f(a)", 0, 6, 0.25, 1, "", stop), vaE = M.last(k);
    k.button("S'approcher des deux côtés", function(){ stop(); if (Math.min(eg.value, ed.value) >= 3.9){ eg.set(-0.2); ed.set(-0.2); } st.run = true; }, true);
    k.button("Poser f(a) = limite", function(){ stop(); var E = AP[fs.value]; if (isFinite(E.L[0]) && E.L[0] === E.L[1]){ df.set(true); va.set(E.L[0]); } });
    var demo = M.demo(k, [{d:16.4, f:acte1}, {d:8.6, f:acte2}, {d:9.4, f:acte3}], function(){ st.w = 2; st.run = false; });
    var ro = k.readouts(["f à gauche", "f à droite", "Limite en a", "f(a)"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; st.rev = null; } }
    function neuf(){ var E = AP[fs.value]; M.range(va, E.fr[0], E.fr[1]); df.set(E.fa !== null); va.set(E.fa === null ? 0 : E.fa); eg.set(0.5); ed.set(0.5); st.w = 2; }
    function pose(f, e, fa){ if (fs.value !== f){ fs.set(f); var E = AP[f]; va.el.min = E.fr[0]; va.el.max = E.fr[1]; st.w = 2; } eg.set(e); ed.set(e); df.set(fa !== null); if (fa !== null) va.set(fa); st.rev = e > 3.6; }
    function pas(e){ return +Math.pow(10, -e).toPrecision(2); }
    /* ---- démo : un trou qu'on peut boucher, un saut, une oscillation sans fin ---- */
    function dg(h){ return h >= 0.1 ? 2 : h >= 0.01 ? 3 : h >= 0.001 ? 4 : 5; }
    function duo(E, e){ var h = pas(e), d = dg(h); return [[{t:val(E, E.a - h, d), c:M.BL}, "  et  ", {t:val(E, E.a + h, d), c:M.VI}], ["x = " + M.n(E.a - h, 5) + " à gauche, x = " + M.n(E.a + h, 5) + " à droite", M.n(E.a - h, 5) + " et " + M.n(E.a + h, 5)]]; }
    function acte1(t){ var e = M.keys(t, [[0, -0.2], [1.5, -0.1], [3.6, 1], [5.2, 2], [6.7, 3], [8, 4]]), fa = t < 10.2 ? null : Math.round(10 * D.lerp(1, 4, M.e(t, 12.6, 14))) / 10; pose("trou", e, fa);
      st.hd = t < 1.5 ? [["(x² − 4)/(x − 2) en x = 2 ?"], ["0/0 : impossible de calculer f(2)"]] : t < 8 ? duo(AP.trou, e) : t < 10.2 ? [[{l:"x → 2"}, "f(x) = ", {t:"4", c:M.GR}], ["", ""], {t:"f(2) n’existe pas", c:M.AM}] : t < 12.6 ? [["f(2) = ", {t:"1", c:M.AM}, " ? La limite reste ", {t:"4", c:M.GR}], ["elle ignore la valeur en 2"], {t:"pas continue", c:M.RD}] : t < 14 ? [["Et si f(2) = ", {t:M.n(fa, 1), c:M.AM}, " ?"], ["on déplace seulement le point orange"]] : [["f(2) = ", {t:"4", c:M.GR}, " : f est continue en 2"], ["on a bouché le trou : prolongement par continuité", "prolongement par continuité"]]; }
    function acte2(t){ var e = M.keys(t, [[0, -0.2], [1.2, -0.1], [2.6, 1], [3.8, 2], [5.2, 4]]); pose("saut", e, null); st.hd = t < 1.2 ? [["|x|/x en x = 0 ?"], ["deux marcheurs, un de chaque côté"]] : t < 5.2 ? duo(AP.saut, e) : [["−1 à gauche, 1 à droite"], ["les deux limites diffèrent : pas de limite en 0", "pas de limite en 0"], {t:"saut", c:M.RD}]; }
    function acte3(t){ var e = M.keys(t, [[0, -0.2], [1.2, -0.1], [3, 1], [4.6, 2], [6, 3]]); pose("osc", e, null); st.rev = t > 6; st.hd = t < 1.2 ? [["sin(1/x) en x = 0 ?"], ["on s’approche encore"]] : t < 6 ? duo(AP.osc, e) : [["Aucune limite, même d’un côté"], ["f(x) oscille sans fin entre −1 et 1"], {t:"oscillation", c:M.RD}]; }
    function val(E, x, d){ var y = E.f(x), v = Math.abs(y); if (E.osc) return M.n(y, 3); if (v >= 1e5) return M.sci(y, 2).replace(/^(−?)1,0·/, "$1"); if (v >= 999.5) return (y < 0 ? "−" : "") + M.th(v); return M.n(y, v >= 100 ? 1 : v >= 10 ? 2 : d == null ? 4 : d); }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var E = AP[fs.value]; if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t === "drag"){ if (st.drag === "v") va.set(Math.round(D.clamp(a.iy(p.y), E.fr[0], E.fr[1]) * 4) / 4); else { var h = (a.ix(p.x) - E.a) * (st.drag === "g" ? -1 : 1); (st.drag === "g" ? eg : ed).set(D.clamp(-Math.log10(Math.max(h, (a.x1 - a.x0) / (a.R - a.L) * 3)), -0.2, 4)); } k.redraw(); } return; }
      var L = [["v", G.v], ["g", G.g], ["d", G.d]].filter(function(z){ return z[1]; }).map(function(z){ return [z[0], Math.hypot(z[1][0] - p.x, z[1][1] - p.y)]; }).sort(function(u, v){ return u[1] - v[1]; }), hit = L.length && L[0][1] < 30 ? L[0][0] : null, inn = p.x > a.L && p.x < a.R && p.y > a.T && p.y < a.B; if (!hit && inn){ if (Math.abs(p.x - G.g[0]) < 16) hit = "g"; else if (Math.abs(p.x - G.d[0]) < 16) hit = "d"; }
      if (t === "move") c.cv.style.cursor = hit === "v" ? "ns-resize" : hit ? "ew-resize" : "default"; if (t === "down" && hit){ stop(); st.drag = hit; } });
    function render(ctx, W){
      var E = AP[fs.value], a0 = E.a, h1 = pas(eg.value), h2 = pas(ed.value), hm = Math.max(h1, h2), HL = M.halo(ctx), dk = D.dk(ctx), L1 = E.L[0], L2 = E.L[1], lim = L1 === L2, fini = lim && isFinite(L1), fa = df.value ? va.value : null, rev = st.rev !== null ? st.rev : hm <= 0.0101, cont = fini && fa !== null && Math.abs(fa - L1) < 1e-9, hd = st.hd, i;
      function lt(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : isNaN(v) ? "aucune" : M.n(v, 2); }
      if (!hd){ var y1 = val(E, a0 - h1, dg(h1)), y2 = val(E, a0 + h2, dg(h2));
        if (!rev) hd = [[{t:y1, c:M.BL}, "  et  ", {t:y2, c:M.VI}], ["approche-toi encore de " + a0 + ", des deux côtés", "approche-toi encore de " + a0]];
        else if (E.osc) hd = [["Aucune limite, même d’un côté"], ["f(x) oscille sans fin entre −1 et 1"], {t:"pas continue", c:M.RD}];
        else if (!lim) hd = [[lt(L1) + " à gauche, " + lt(L2) + " à droite"], isFinite(L1) ? ["les deux limites diffèrent : pas de limite en " + a0, "pas de limite en " + a0] : ["la droite x = " + a0 + " est une asymptote verticale", "asymptote verticale x = " + a0], {t:"pas continue", c:M.RD}];
        else if (!fini) hd = [["f(x) tend vers +∞"], ["des deux côtés : asymptote verticale x = " + a0, "asymptote verticale x = " + a0], {t:"pas continue", c:M.RD}];
        else hd = cont ? [["Limite ", {t:lt(L1), c:M.GR}, " = f(" + a0 + ")"], ["f est continue en " + a0], {t:"continue", c:M.GR}] : fa === null ? [["Limite en " + a0 + " : ", {t:lt(L1), c:M.GR}], ["f(" + a0 + ") n’existe pas : on peut poser f(" + a0 + ") = " + lt(L1), "poser f(" + a0 + ") = " + lt(L1) + " bouche le trou"], {t:"pas définie", c:M.AM}] : [["Limite ", {t:lt(L1), c:M.GR}, ", mais f(" + a0 + ") = ", {t:M.n(fa, 2), c:M.AM}], ["la limite existe, elle n’est pas égale à f(" + a0 + ")", "limite ≠ f(" + a0 + ")"], {t:"pas continue", c:M.RD}]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- la courbe : zoom sur x seulement, hauteurs fixes ---- */
      var cib = Math.min(2, 2 * Math.pow(hm, 0.8)); if (!st.drag) st.w = Math.exp(D.lerp(Math.log(st.w), Math.log(cib), Math.min(1, st.dt * 9))); var w = st.w, hg = 338; D.card(ctx, 10, y0, W - 20, hg);
      var a = G.a = M.axes(ctx, {L:46, R:W - 24, T:y0 + 14, B:y0 + hg - 28, x0:a0 - w, x1:a0 + w, y0:E.y[0], y1:E.y[1], px:64, py:38, xl:"x"}), px = 2 * w / (a.R - a.L), xa = a.X(a0), ink = dk ? "#aab6c8" : "#4a5a70";
      M.dotline(ctx, xa, a.T, xa, a.B, D.MUT, 1.4, [4, 4]);
      if (rev && fini) M.dotline(ctx, a.L, a.Y(L1), a.R, a.Y(L1), M.GR, 2, [7, 5]);
      if (E.osc){ var xs = Math.sqrt(px * 2.2 / 6.2832), full = xs >= w; M.clip(ctx, a, function(){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(170,182,200,.34)" : "rgba(74,90,112,.34)"; var q = Math.min(xs, w); ctx.fillRect(a.X(a0 - q), a.Y(1), a.X(a0 + q) - a.X(a0 - q), a.Y(-1) - a.Y(1)); });
          if (!full) [-1, 1].forEach(function(s){ ctx.strokeStyle = ink; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); var u0 = 1 / w, u1 = 1 / xs, n = Math.min(4000, Math.ceil((u1 - u0) / 0.12) + 60); for (var j = 0; j <= n; j++){ var u = u0 + (u1 - u0) * j / n, X = a.X(s / u), Y = a.Y(Math.sin(s * u)); if (j) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.stroke(); }); }); }
      else M.curve(ctx, a, E.f, [[a.x0, a0 - px * 0.6], [a0 + px * 0.6, a.x1]], ink, 3.4, {n:700});
      if (fini) M.hole(ctx, xa, a.Y(L1), cont ? M.GR : ink, 7); else if (isFinite(L1)) [L1, L2].forEach(function(v){ M.hole(ctx, xa, a.Y(v), ink, 6); });
      /* les deux marcheurs et leur hauteur, lue sur le bord de leur côté */
      function marche(s, h, col, key){ var x = a0 + s * h, y = E.f(x), X = a.X(x), Y = a.Y(y), out = Y < a.T || Y > a.B, bx = s < 0 ? a.L : a.R; G[key] = [X, D.clamp(Y, a.T + 10, a.B - 10)];
        M.clip(ctx, a, function(){ D.line(ctx, [[X, a.B], [X, D.clamp(Y, a.T, a.B)]], col, 2, [5, 4]); if (!out) D.line(ctx, [[X, Y], [bx, Y]], col, 2, [5, 4]); });
        if (out) D.arrow(ctx, X, Y < a.T ? a.T + 34 : a.B - 34, X, Y < a.T ? a.T + 4 : a.B - 4, col, 3, 12); else if (demo.on || st.run) M.dot(ctx, X, Y, col, 7.5); else M.grabIn(ctx, a, X, Y, col, st.T, "h");
        G.lab.push([s, val(E, x, dg(h)), bx - s * 7, out ? (Y < a.T ? a.T + 52 : a.B - 18) : Y, col]); }
      G.lab = []; marche(-1, h1, M.BL, "g"); marche(1, h2, M.VI, "d");
      G.v = null; if (fa !== null){ G.v = [xa, D.clamp(a.Y(fa), a.T + 8, a.B - 8)]; if (demo.on) M.dot(ctx, xa, G.v[1], cont ? M.GR : M.AM, 7.5); else M.grabIn(ctx, a, xa, G.v[1], cont ? M.GR : M.AM, st.T, "v"); }
      G.lab.forEach(function(z){ var up = z[3] - 13 < a.T + 9 ? 14 : -13; if (E.osc && z[3] < a.Y(0)) up = -13; D.T(ctx, z[1], z[2], z[3] + up, {s:16, w:800, c:z[4], a:z[0] < 0 ? "left" : "right", halo:HL, hw:5}); });
      if (fa !== null){ var ty = "f(" + a0 + ") = " + M.n(fa, 2); D.T(ctx, ty, xa + (Math.abs(a.Y(fa) - a.Y(L2)) < 22 && !cont ? 20 : 20), a.Y(fa) + (cont ? 22 : a.Y(fa) + 26 > a.B ? -18 : 20), {s:15, w:800, c:cont ? M.GR : M.AM, a:"left", halo:HL, hw:5}); }
      M.txt(ctx, ["f(x) = " + E.n], a.L + 10, a.T + 15, 15, (a.R - a.L) * 0.44, {a:"left", c:ink, halo:HL}); var zo = 2 / w; if (zo > 1.3) D.T(ctx, "zoom sur x : × " + (zo < 9.5 ? M.nf(zo, 1) : M.th(+zo.toPrecision(2))), a.R - 8, a.T + 15, {s:13.5, w:700, c:D.MUT, a:"right", halo:HL});
      /* ---- les trois colonnes : à gauche, en a, à droite ---- */
      var yt = y0 + hg + 8, ht = H - 10 - yt; D.card(ctx, 10, yt, W - 20, ht); var cw = W * 0.245, cg = 18 + (W - 36 - cw) / 4, cd = W - cg, cs = (W - 36 - cw) / 2 - 10, mid = W / 2;
      D.raw(ctx, function(){ D.rr(ctx, mid - cw / 2, yt + 8, cw, ht - 16, 10); ctx.fillStyle = dk ? "rgba(150,180,230,.08)" : "rgba(19,35,58,.04)"; ctx.fill(); });
      M.txt(ctx, ["par la gauche"], cg, yt + 19, 15, cs, {c:M.BL}); M.txt(ctx, ["en x = " + a0], mid, yt + 19, 15, cw - 8, {c:cont ? M.GR : M.AM}); M.txt(ctx, ["par la droite"], cd, yt + 19, 15, cs, {c:M.VI});
      for (i = 1; i <= 3; i++){ var q = Math.pow(10, -i), yy = yt + 20 + i * 25; [[-1, h1, cg, M.BL], [1, h2, cd, M.VI]].forEach(function(z){ if (z[1] > q * 1.001) return; D.T(ctx, M.n(a0 + z[0] * q, 3) + "  →  " + val(E, a0 + z[0] * q, 3 + (E.osc ? 0 : 1)), z[2], yy, {s:D.clamp(cs / 9.2, 12.5, 14.5), w:700, c:D.INK}); }); }
      M.F(ctx, ["f(" + a0 + ")"], mid, yt + 58, 17, {c:D.INK, mw:cw - 8}); if (fa === null) { M.txt(ctx, ["n’existe pas"], mid, yt + 82, 14, cw - 6, {c:M.AM}); }
      var yp = yt + ht - 26; D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(150,180,230,.22)" : "rgba(19,35,58,.12)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(22, yp - 19); ctx.lineTo(W - 22, yp - 19); ctx.stroke(); });
      if (rev){ [[cg, L1, M.BL], [cd, L2, M.VI]].forEach(function(z){ M.txt(ctx, ["limite : " + lt(z[1])], z[0], yp, 16, cs, {c:fini ? M.GR : isNaN(z[1]) ? M.RD : z[2]}); }); if (fa !== null) [[0, L1], [0, L2]].forEach(function(z, j){ var xx = mid + (j ? 1 : -1) * (cw / 2 + 1), eg1 = fa !== null && Math.abs(z[1] - fa) < 1e-9; D.raw(ctx, function(){ ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.beginPath(); ctx.arc(xx, yp, 11, 0, 7); ctx.fill(); }); D.T(ctx, eg1 ? "=" : "≠", xx, yp, {s:20, w:800, c:eg1 ? M.GR : M.RD}); }); }
      else M.txt(ctx, ["limite ?"], cg, yp, 15, cs, {c:D.MUT}), M.txt(ctx, ["limite ?"], cd, yp, 15, cs, {c:D.MUT});
      M.txt(ctx, [fa === null ? "—" : M.n(fa, 2)], mid, yp, 18, cw - 26, {c:cont ? M.GR : M.AM});
      ro.set(0, M.htm(val(E, a0 - h1, dg(h1)))); ro.set(1, M.htm(val(E, a0 + h2, dg(h2)))); ro.set(2, E.osc || !lim ? "n’existe pas" : lt(L1)); ro.set(3, fa === null ? "non définie" : M.n(fa, 2)); M.show(vaE, df.value);
      note(fini ? (cont ? "f(" + a0 + ") = " + lt(L1) + " est la seule valeur qui rend f continue en " + a0 + (fs.value === "trou" ? " : c’est le prolongement par continuité. Pour x ≠ 2, (x² − 4)/(x − 2) = x + 2." : ".") : fa === null ? "La limite existe même si f n’est pas définie en " + a0 + " : dans 0 < |x − a|, on exclut toujours x = a." : "Change f(" + a0 + ") : la limite ne bouge pas. Discontinuité éliminable : il suffit de poser f(" + a0 + ") = " + lt(L1) + ".")
        : E.osc ? "Aussi près qu’on soit de 0, f(x) reprend toutes les valeurs de [−1 ; 1]. Aucun choix de f(0) ne rend f continue en 0." : !lim && isFinite(L1) ? "Aucune valeur de f(0) ne rend f continue en 0" + (fa === 1 ? " ; avec f(0) = 1, f est continue à droite seulement." : fa === -1 ? " ; avec f(0) = −1, f est continue à gauche seulement." : ".") : "Limite infinie : f(x) dépasse n’importe quel réel quand x est assez près de " + a0 + (lim ? "." : ", vers le haut à droite, vers le bas à gauche.") + " Aucune valeur de f(" + a0 + ") ne rend f continue en " + a0 + ".", cont ? "ok" : fini && fa === null ? "" : "warn");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.2); st.T += dt; demo.step(dt); if (st.run){ var v = Math.min(eg.value, ed.value); if (v < 4){ eg.set(Math.min(4, Math.max(eg.value, v + dt * 0.75))); ed.set(Math.min(4, Math.max(ed.value, v + dt * 0.75))); } else st.run = false; } paint(); }).play();
  }
});

/* 3 ---- croissances comparées (refonte vague 7, 28/12/2026) : une course dont la piste s'allonge sans arrêt ; tout est calculé en log₁₀, donc sans débordement ---- */
SFA.sim({
  id: "um-c02-croissances-comparees", ch: "c02", tag: "Croissances comparées",
  titre: "eˣ contre xⁿ : l'exponentielle finit toujours par gagner",
  resume: "Une course entre ln x, xⁿ et eˣ sur une piste qui s'allonge avec x. x¹⁰ prend des milliards d'avance… puis eˣ repasse devant, pour toujours.",
  but: "Lance la course ou glisse la ligne x sur le graphe. La piste s'adapte au premier : regarde l'autre reculer. Change n, puis passe au quotient : il finit par fondre vers 0. Essaie aussi ln x contre une petite puissance.",
  aRetenir: "Pour tout p > 0 : lim<sub>x→+∞</sub> xᵖ/eˣ = 0 et lim<sub>x→+∞</sub> (ln x)/xᵖ = 0. Ordre de croissance en +∞ : ln x ≪ xᵖ ≪ eˣ. Ces limites lèvent les formes indéterminées ∞/∞ et 0·∞.",
  piege: "Une limite en +∞ ne dit rien des valeurs « raisonnables » : x¹⁰ dépasse eˣ de x ≈ 1,12 à x ≈ 35,8. Après, eˣ reste devant pour toujours.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), LN = Math.LN10, st = {T:0, hd:null, run:false, drag:false}, G = {}, tick = M.clock();
    var du = k.select("Course", [["exp", "xⁿ contre eˣ"], ["ln", "ln x contre xⁿ"]], "exp", function(v){ stop(); if (v === "ln" && ns.value > 1) ns.set(0.5); if (v === "exp" && ns.value < 1) ns.set(5); cadre(); });
    var ns = k.slider("Puissance n", 0.25, 20, 0.25, 5, "", function(){ stop(); cadre(); });
    var xs = k.slider("x", 1, 50, 0.1, 8, "", stop), xsE = M.last(k), ls = k.slider("log<sub>10</sub> x (x va de 1 à 10<sup>6</sup>)", 0, 6, 0.01, 1, "", stop), lsE = M.last(k);
    var vu = k.seg("Graphe", [["val", "les deux valeurs (échelle log)"], ["quo", "le quotient"]], "val", function(){ stop(); cadre(); });
    k.button("Lancer la course", function(){ stop(); xs.set(1); ls.set(0); st.run = true; }, true);
    var demo = M.demo(k, [{d:17.2, f:acte1}, {d:9.8, f:acte2}, {d:9.8, f:acte3}], function(){ st.run = false; });
    var ro = k.readouts(["Dernier dépassement", "eˣ", "xⁿ", "ln x"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; } }
    /* dépassements : x = n ln x (eˣ contre xⁿ) ou n u = ln u avec u = ln x (ln x contre xⁿ) : même équation, une solution de chaque côté de e */
    function rac(f, a, b){ for (var i = 0; i < 80; i++){ var m = (a + b) / 2; if ((f(m) > 0) === (f(a) > 0)) a = m; else b = m; } return (a + b) / 2; }
    function crois(d, n){ if (d === "exp"){ if (n <= Math.E) return null; var g = function(x){ return x - n * Math.log(x); }; return [rac(g, 1, Math.E), rac(g, Math.E, 400)]; } if (n >= 1 / Math.E) return null; var h = function(u){ return n * u - Math.log(u); }; return [Math.exp(rac(h, 1, Math.E)), Math.exp(rac(h, Math.E, 400))]; }
    function fen(){ var n = ns.value, z = crois("exp", n); return vu.value === "quo" ? Math.min(120, Math.ceil((n + 6 * Math.sqrt(n) + 4) / 5) * 5) : z ? Math.min(120, Math.max(10, Math.ceil(1.3 * z[1] / 5) * 5)) : 10; }
    function cadre(){ var X = fen(); if (+xs.el.max !== X) M.range(xs, 1, X); }
    function nom(n){ return n === 1 ? "x" : n === 0.5 ? "√x" : "x^{" + M.n(n, 2) + "}"; }
    function pose(d, n, v, x){ if (du.value !== d) du.set(d); ns.set(n); if (vu.value !== v) vu.set(v); if (d === "exp"){ xs.el.max = fen(); xs.set(x < 3 ? Math.round(x * 100) / 100 : Math.round(x * 10) / 10); } else ls.set(x); }
    /* valeur donnée par son log₁₀ */
    function ecr(l, s){ s = s || 2; if (l === -Infinity) return "0"; if (l < 3.999){ var v = Math.pow(10, l); return v >= 100 ? M.th(v) : v >= 10 ? M.n(v, 1) : v >= 0.095 ? M.n(v, 2) : M.sg(v, 2); } var e = Math.floor(l + 1e-9), m = +Math.pow(10, l - e).toPrecision(s); if (m >= 10){ m /= 10; e++; } if (l < 5.999) return M.th(+(m * Math.pow(10, e)).toPrecision(s)); return (Math.abs(l - Math.round(l)) < 1e-9 ? "" : M.nf(m, 1) + "·") + "10^{" + (e > 9999 ? M.th(e) : e) + "}"; }
    function xe(x){ return M.nf(x, x < 3 && !M.ex(x, 1) ? 2 : 1); }
    function qt(v){ return v < 1e-300 ? "0" : M.sg(v, 3, -4); }
    function fois(l){ var f = Math.pow(10, l); return l < 0.996 ? M.nf(+f.toPrecision(2), 1) : l < 5.99 ? M.th(+f.toPrecision(2)) : ecr(l); }
    /* ---- démo : x¹⁰ contre eˣ ; le quotient x³/eˣ ; ln x contre √x ---- */
    function acte1(t){ var x = M.keys(t, [[0, 1], [1.4, 1.02], [2.6, 1.2], [3.8, 2.4], [6, 10], [8.6, 30], [10.4, 36.2], [12, 40], [13.6, 50]]), z = crois("exp", 10); pose("exp", 10, "val", x); x = xs.value; var r = 10 * Math.log10(x) - x / LN;
      st.hd = x < z[0] ? [["x^{10} ou e^{x} : qui gagne ?"], ["x avance, et chacun court"]] : t < 3.3 ? [[{t:"x^{10} passe devant !", c:M.RD}], ["à x ≈ 1,12"]] : x < z[1] ? [["x^{10} = ", {t:fois(r), c:M.RD}, " fois e^{x}"], r > 2 ? ["e^{x} semble hors course"] : ["mais e^{x} revient"], {t:"x = " + xe(x), c:D.INK}] : t < 11.6 ? [[{t:"x ≈ 35,8 : e^{x} repasse devant", c:M.BL}], ["il était 450 000 fois plus petit vers x = 10", "450 000 fois plus petit vers x = 10"]] : t < 14.2 ? [["e^{x} = ", {t:fois(-r), c:M.BL}, " fois x^{10}"], ["et l’avance grandit sans fin"], {t:"x = " + xe(x), c:D.INK}] : [["e^{x} gagne, pour toujours"], ["plus aucun dépassement : le quotient tend vers 0", "le quotient tend vers 0"]]; }
    function acte2(t){ var x = M.keys(t, [[0, 1], [1.2, 1], [3.2, 3], [7, 20]]); pose("exp", 3, "quo", x); x = xs.value; st.hd = t < 1.2 ? [[{n:["x^{3}"], d:["e^{x}"]}, " quand x → +∞ ?"], ["∞/∞ : forme indéterminée"]] : t < 7 ? [[{n:["x^{3}"], d:["e^{x}"]}, " = " + qt(x * x * x * Math.exp(-x))], x < 3 ? ["le quotient monte d’abord"] : ["puis il fond : e^{x} l’emporte"], {t:"x = " + xe(x), c:D.INK}] : [[{n:["x^{3}"], d:["e^{x}"]}, " tend vers 0"], ["même chose avec n’importe quelle puissance", "vrai pour toute puissance"]]; }
    function acte3(t){ var l = M.keys(t, [[0, 0.05], [1.2, 0.1], [6.8, 6]]); pose("ln", 0.5, "quo", l); var x = +Math.pow(10, ls.value).toPrecision(2); st.hd = t < 1.2 ? [["Et ln x contre ", {r:["x"]}, " ?"], ["x ira jusqu’à un million"]] : t < 6.8 ? [[{n:["ln x"], d:[{r:["x"]}]}, " = " + qt(Math.log(x) / Math.sqrt(x))], ["x est multiplié par 10 à chaque graduation"], {t:"x = " + ecr(Math.log10(x)), c:D.INK}] : [[{n:["ln x"], d:[{r:["x"]}]}, " tend vers 0"], ["ln x est battu par toute puissance x^{p}, p > 0", "ln x est battu par toute puissance"]]; }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var inn = p.x > a.L - 12 && p.x < a.R + 12 && p.y > a.T && p.y < a.B; if (t === "move") c.cv.style.cursor = inn ? "ew-resize" : "default"; if (t === "down" && inn){ stop(); st.drag = true; } if (t === "up") st.drag = false; if (st.drag && t !== "up"){ var v = a.ix(p.x); if (du.value === "exp") xs.set(Math.round(v * 10) / 10); else ls.set(v); k.redraw(); } });
    function render(ctx, W){
      var ex = du.value === "exp", n = ns.value, lx = ex ? Math.log10(xs.value) : ls.value, x = ex ? xs.value : +Math.pow(10, lx).toPrecision(2), HL = M.halo(ctx), dk = D.dk(ctx), quo = (lx = Math.log10(x), vu.value === "quo"), NX = nom(n), z = crois(du.value, n), i;
      var fE = function(q){ return q / LN; }, fP = function(q){ return n * Math.log10(q); }, fL = function(q){ var u = Math.log(q); return u > 0 ? Math.log10(u) : -Infinity; }, vE = fE(x), vP = n * lx, vL = fL(x);
      var A = ex ? {n:NX, f:fP, v:vP, c:M.RD} : {n:"ln x", f:fL, v:vL, c:M.GR}, B = ex ? {n:"e^{x}", f:fE, v:vE, c:M.BL} : {n:NX, f:fP, v:vP, c:M.RD}, r = A.v - B.v, dev = r > 0 ? A : B, hd = st.hd, xt = ex ? xe(x) : ecr(lx), par = Math.abs(n - 1) < 1e-9 ? "" : "";
      if (!hd){ var der = !z || x > z[1], bal = z && x < z[0]; hd = [[dev.n + " = ", {t:fois(Math.abs(r)), c:dev.c}, " fois " + (dev === A ? B.n : A.n)], der ? [B.n + " reste devant pour toujours", "plus aucun dépassement"] : bal ? ["mais " + A.n + " va passer devant"] : ["mais " + B.n + " repassera devant à x ≈ " + (ex ? M.nf(z[1], 1) : M.th(+z[1].toPrecision(3))), B.n + " repassera devant"], {t:"x = " + xt, c:D.INK}]; if (r === -Infinity) hd[0] = ["ln 1 = 0 : ln x part de zéro"]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- la course : positions proportionnelles aux valeurs, la piste s'adapte au premier ---- */
      var hc = 190, xL = 24, xR = W - 24, len = xR - xL; D.card(ctx, 10, y0, W - 20, hc); var lM = Math.max(A.v, B.v) - Math.log10(0.86), yb0 = y0 + 14, lh = 50;
      D.raw(ctx, function(){ for (var e = Math.floor(lM) - 1; e <= Math.floor(lM); e++) for (var q = 1; q < 10; q++){ var p = Math.pow(10, Math.log10(q) + e - lM); if (p > 1 || p * len < 9) continue; var al = D.clamp((Math.pow(10, e - lM) * len - 3) / 16, 0, 1) * (q === 1 ? 1 : 0.45); ctx.strokeStyle = dk ? "rgba(150,180,230," + (0.42 * al).toFixed(3) + ")" : "rgba(19,35,58," + (0.24 * al).toFixed(3) + ")"; ctx.lineWidth = q === 1 ? 1.6 : 1; ctx.beginPath(); ctx.moveTo(xL + p * len, yb0); ctx.lineTo(xL + p * len, yb0 + 3 * lh - 2); ctx.stroke(); } });
      [["e^{x}", vE, M.BL], [NX, vP, M.RD], ["ln x", vL, M.GR]].forEach(function(z1, j){ var y = yb0 + j * lh, hors = !ex && j === 0, p = Math.min(1, Math.pow(10, z1[1] - lM)), X = xL + 12 + p * (len - 12), col = z1[2], lead = !hors && z1[1] === Math.max(A.v, B.v);
        ctx.save(); if (hors) ctx.globalAlpha = 0.45; D.raw(ctx, function(){ D.rr(ctx, xL, y + 21, len, 22, 11); ctx.fillStyle = dk ? "rgba(150,180,230,.08)" : "rgba(19,35,58,.05)"; ctx.fill(); });
        if (!hors){ D.raw(ctx, function(){ D.rr(ctx, xL, y + 21, X - xL + 11, 22, 11); var cc = dk ? D.nhex(col) : col; ctx.fillStyle = D.lin(ctx, xL, 0, X + 11, 0, [[0, D.rgba(cc, 0.18)], [1, D.rgba(cc, 0.55)]]); ctx.fill(); }); M.dot(ctx, X, y + 32, col, 10); }
        else D.arrow(ctx, xR - 60, y + 32, xR - 12, y + 32, col, 3, 12);
        var tw = D.T(ctx, z1[0] + " = " + ecr(z1[1]), xL + 2, y + 9, {s:16, w:800, c:col, a:"left", halo:HL}); ctx.restore(); if (hors) D.T(ctx, "bien trop loin devant", xR - 2, y + 9, {s:14, w:700, c:D.MUT, a:"right", halo:HL}); else if (lead) D.T(ctx, "en tête", xR - 2, y + 9, {s:15, w:800, c:col, a:"right", halo:HL}); });
      M.txt(ctx, ["la piste entière mesure " + ecr(lM) + " : elle s’allonge avec x", "piste : 0 à " + ecr(lM)], xL + 2, y0 + hc - 14, 14, len - 4, {a:"left", w:700, c:D.MUT});
      /* ---- le graphe : deux valeurs en échelle log, ou quotient en échelle ordinaire ---- */
      var gy = y0 + hc + 8; D.card(ctx, 10, gy, W - 20, H - 10 - gy); var X1 = fen(), a, o = {s:14, L:58, R:W - 26, T:gy + 38, B:H - 10 - 26}, tit;
      var xx = ex ? {x0:-0.03 * X1, x1:X1, px:44} : {x0:-0.2, x1:6.1, xt:[0, 1, 2, 3, 4, 5, 6].map(function(q){ return [q, q === 0 ? "1" : q === 1 ? "10" : "10^{" + q + "}"]; })}; o.x0 = xx.x0; o.x1 = xx.x1; o.px = xx.px; o.xt = xx.xt; o.xl = "x";
      function fnm(t){ return t === "√x" ? {r:["x"]} : t; } function gx(q){ return ex ? q : Math.pow(10, q); }
      if (!quo){ var mx = Math.max(A.f(gx(o.x1)), B.f(gx(o.x1)), 1), sy = M.step(mx / 4.2); if (sy < 1) sy = 1; o.y0 = -0.06 * mx; o.y1 = mx * 1.06; o.yt = M.ticks(0, o.y1, sy).map(function(q){ return [q, q === 0 ? "1" : q === 1 ? "10" : "10^{" + q + "}"]; }); tit = ["les deux valeurs, échelle verticale log", "échelle verticale log"]; }
      else { var qm = ex ? Math.pow(10, n * Math.log10(n) - n / LN) : 1 / (n * Math.E), at = ex ? n : Math.exp(1 / n); if (at < 1){ qm = Math.pow(10, fP(1) - fE(1)); } o.y0 = -0.055 * qm; o.y1 = qm * 1.12; var sq = M.step(o.y1 / 3.6), lq = Math.floor(Math.log10(sq) + 1e-9); o.yt = M.ticks(0, o.y1, sq).map(function(q){ return [q, q === 0 ? "0" : o.y1 >= 1e4 || sq < 0.00099 ? M.n(q / Math.pow(10, Math.floor(Math.log10(o.y1))), 1) : M.nf(q, Math.max(0, -lq))]; }); var ey = o.y1 >= 1e4 || sq < 0.00099 ? Math.floor(Math.log10(o.y1)) : 0; tit = ["quotient  ", {n:[fnm(A.n)], d:[fnm(B.n)]}, ey ? "  en 10^{" + String(ey).replace("-", "−") + "}" : ""]; }
      a = G.a = M.axes(ctx, o); if (quo) M.F(ctx, tit, 24, gy + 20, 16, {a:"left", c:M.VI, mw:W * 0.7}); else M.txt(ctx, tit, 24, gy + 19, 15, W - 60, {a:"left", c:D.INK}); var cur = ex ? x : lx, X = a.X(cur);
      function trace(f, col, from){ if (!demo.on) M.curve(ctx, a, f, [[from, o.x1]], col, 2.4, {al:0.26, n:500}); M.curve(ctx, a, f, [[from, cur]], col, 4, {n:500}); }
      var f0 = ex ? 1 : 0.0005, Q9 = 0;
      if (!quo){ trace(function(q){ return A.f(gx(q)); }, A.c, f0); trace(function(q){ return B.f(gx(q)); }, B.c, f0); M.dotline(ctx, X, a.T, X, a.B, D.MUT, 1.6, [5, 4]);
        if (z) z.forEach(function(q, j){ var u = ex ? q : Math.log10(q); if (u > o.x1 || q > x) return; var Xq = a.X(u), Yq = a.Y(B.f(q)); ctx.strokeStyle = M.AM; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(Xq, Yq, 11, 0, 7); ctx.stroke(); if (j || X > Xq + 74) D.T(ctx, "x ≈ " + (ex ? M.nf(q, j ? 1 : 2) : M.sg(q, 3)), Xq + (j ? 0 : 16), Yq + (j ? 26 : 15), {s:15, w:800, c:M.AM, a:j ? "center" : "left", halo:HL}); });
        [A, B].forEach(function(q){ var Y = a.Y(q.v); if (isFinite(Y)) M.dot(ctx, X, D.clamp(Y, a.T, a.B), q.c, 6.5); });
        var yA = a.Y(A.v), yB = a.Y(B.v), hautA = r > 0, pr = Math.abs(yA - yB) < 26, rt = X > a.R - 62; [[A, yA, hautA], [B, yB, !hautA]].forEach(function(q){ if (!isFinite(q[1])) return; M.F(ctx, [fnm(q[0].n)], X + (rt ? -15 : 15), D.clamp(q[1] + (pr ? (q[2] ? -15 : 15) : 0), a.T + 13, a.B - 12), 18, {c:q[0].c, a:rt ? "right" : "left", halo:HL}); }); }
      else { var qf = function(q){ var w = gx(q), l = A.f(w) - B.f(w); return l < -300 ? 0 : Math.pow(10, l); }, Q = Q9 = qf(cur); M.clip(ctx, a, function(){ ctx.beginPath(); ctx.moveTo(a.X(f0), a.B); for (i = 0; i <= 160; i++){ var q = f0 + (cur - f0) * i / 160; ctx.lineTo(a.X(q), a.Y(qf(q))); } ctx.lineTo(X, a.B); ctx.closePath(); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.nhex(M.VI) : M.VI, 0.13); ctx.fill(); }); }); trace(qf, M.VI, f0); M.dotline(ctx, X, a.T, X, a.B, D.MUT, 1.6, [5, 4]); M.dot(ctx, X, a.Y(Q), M.VI, 7); var tq = qt(Q), lft = X > (a.L + a.R) / 2; D.T(ctx, tq, X + (lft ? -13 : 13), D.clamp(a.Y(Q) - 16, a.T + 12, a.B - 14), {s:16, w:800, c:M.VI, a:lft ? "right" : "left", halo:HL}); }
      if (!demo.on) { var yp = quo ? a.Y(Q9) : Math.min(a.Y(A.v), a.Y(B.v)); ctx.save(); ctx.beginPath(); ctx.rect(14, a.T - 10, W - 28, a.B - a.T + 10); ctx.clip(); M.grab(ctx, X, yp < a.T + 62 ? a.B - 24 : a.T + 13, D.INK, st.T, "h"); ctx.restore(); };
      /* ---- lectures ---- */
      ro.set(0, z ? "x ≈ " + (ex ? M.nf(z[1], 2) : M.th(+z[1].toPrecision(4))) : "aucun"); ro.set(1, M.htm(ecr(vE))); ro.set(2, M.htm(ecr(vP))); ro.set(3, M.htm(ecr(vL))); M.show(xsE, ex); M.show(lsE, !ex);
      note(ex ? (z ? "Deux dépassements : x ≈ " + M.nf(z[0], 2) + ", puis x ≈ " + M.nf(z[1], 2) + ". Après x = n, le quotient xⁿ/eˣ ne fait plus que diminuer. Augmente n : le dernier dépassement recule, mais il existe toujours." : "Pour n < e ≈ 2,72, eˣ > xⁿ pour tout x ≥ 1 : pas de dépassement. Le quotient tend quand même vers 0, et c’est cela qui compte.")
        : z ? "Même histoire qu’entre xⁿ et eˣ : ln x dépasse xⁿ de x ≈ " + M.nf(z[0], 2) + " à x ≈ " + M.th(+z[1].toPrecision(4)) + ", puis plus jamais." : "Pour n > 1/e ≈ 0,37, ln x < xⁿ pour tout x ≥ 1. Le quotient (ln x)/xⁿ monte jusqu’à x = e<sup>1/n</sup>, puis descend vers 0, parfois très lentement.", "");
    }
    cadre(); function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.T += dt; demo.step(dt); if (st.run){ if (du.value === "exp"){ var X = +xs.el.max; xs.set(Math.min(X, xs.value + dt * X / 10)); if (xs.value >= X) st.run = false; } else { ls.set(Math.min(6, ls.value + dt * 0.65)); if (ls.value >= 6) st.run = false; } } paint(); }).play();
  }
});

/* 4 ---- asymptotes (refonte vague 7, 28/12/2026) : la vue recule de 10 en 10, la courbe se confond avec ses droites, un pied à coulisse mesure l'écart qui reste ---- */
var AS = {
  obl:  {o:"fraction : asymptote oblique", p:[1, 0, 5, 1]},
  hor:  {o:"fraction : asymptote horizontale", p:[0, 2, 4, 1]},
  trou: {o:"fraction qui se simplifie : un trou", p:[1, 0, -1, 1]},
  sinc: {o:"sin x / x : la courbe coupe son asymptote", f:function(x){ return x ? Math.sin(x) / x : 1; }, m:0, q:0},
  rac:  {o:"x + √x : piège, pas d’asymptote", f:function(x){ return x < 0 ? NaN : x + Math.sqrt(x); }, m:1, q:0}
};
SFA.sim({
  id: "um-c02-asymptotes", ch: "c02", tag: "Asymptotes",
  titre: "Asymptotes verticale, horizontale, oblique d'une fraction rationnelle",
  resume: "Recule de 10 en 10 : la courbe se confond avec une droite. Le pied à coulisse mesure l'écart qui reste : il fond vers 0, sans s'annuler. Et un cas piège où l'œil se trompe.",
  but: "Glisse le point rouge le long de la courbe, ou choisis où il part : vers +∞, vers −∞ ou vers le pôle s. La vue recule avec lui et le pied à coulisse mesure l'écart entre la courbe et la droite. Glisse aussi la droite verticale x = s.",
  aRetenir: "(ax² + bx + c)/(x − s) = ax + (b + as) + R/(x − s), avec R = as² + bs + c (division euclidienne). La droite y = ax + (b + as) est asymptote parce que l'écart R/(x − s) tend vers 0 en ±∞ : oblique si a ≠ 0, horizontale y = b si a = 0. La droite x = s est asymptote verticale si R ≠ 0 ; si R = 0, la fraction se simplifie et il reste un trou.",
  piege: "« De loin, ça se confond » ne prouve rien : x + √x se confond avec y = x à l'œil, mais l'écart √x grandit. C'est l'écart qui doit tendre vers 0. Et une courbe peut couper son asymptote (sin x / x coupe y = 0 une infinité de fois).",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, hd:null, run:false, drag:null, v:null, dt:0.02, ti:-1, rt:0}, G = {}, tick = M.clock();
    var ex = k.select("Courbe", Object.keys(AS).map(function(q){ return [q, AS[q].o]; }), "obl", function(v){ stop(); st.ti = -1; charge(v); go(); });
    var md = k.seg("Le point part vers", [["p", "+∞"], ["m", "−∞"], ["d", "s, par la droite"], ["g", "s, par la gauche"]], "p", function(){ stop(); go(); }), mdE = M.last(k);
    var es = k.slider("Éloignement e : |x| = 10<sup>e</sup>, ou |x − s| = 10<sup>−e</sup>", 0.6, 3, 0.01, 0.6, "", stop);
    var as = k.slider("a", -2, 2, 0.5, 1, "", regle), asE = M.last(k), bs = k.slider("b", -4, 4, 0.5, 0, "", regle), bsE = M.last(k), cs = k.slider("c", -6, 6, 0.5, 5, "", regle), csE = M.last(k), ss = k.slider("s (pôle)", -3, 3, 0.5, 1, "", regle), ssE = M.last(k);
    k.button("▶ Partir", function(){ stop(); go(); }, true);
    var TG = [[2, 1, 3], [-1, 2, -1], [1, 0, 2], [-2, -1, 0], [3, 0.5, 1]];
    k.button("Asymptotes imposées", function(){ stop(); st.ti = (st.ti + 1) % TG.length; ex.set("obl"); md.set("p"); es.set(0.6); });
    var demo = M.demo(k, [{d:11.6, f:acte1}, {d:8.8, f:acte2}, {d:9.8, f:acte3}], function(){ st.run = false; st.ti = -1; st.v = null; });
    var ro = k.readouts(["Asymptote verticale", "En ±∞", "Écart mesuré", "Reste R = as² + bs + c"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; } } function regle(){ stop(); if (AS[ex.value].f) ex.set("obl"); }
    function go(){ es.set(0.6); st.run = true; }
    function charge(v){ var p = AS[v].p; if (p){ as.set(p[0]); bs.set(p[1]); cs.set(p[2]); ss.set(p[3]); } else md.set("p"); }
    function pose(v, m, e){ if (ex.value !== v){ ex.set(v); } charge(v); if (md.value !== m) md.set(m); es.set(e); }
    /* modèle courant */
    function mod(){ var E = AS[ex.value]; if (E.f) return {f:E.f, m:E.m, p:E.q, R:null, s:null, x:+Math.pow(10, es.value).toPrecision(3), sinc:ex.value === "sinc", rac:ex.value === "rac"}; var A = as.value, B = bs.value, C = cs.value, s = ss.value, R = A * s * s + B * s + C, q = md.value, h = +Math.pow(10, -es.value).toPrecision(2), X = +Math.pow(10, es.value).toPrecision(3), p = B + A * s;
      return {A:A, B:B, C:C, s:s, R:R, m:A, p:p, trou:Math.abs(R) < 1e-9, x:q === "p" ? X : q === "m" ? -X : q === "d" ? s + h : s - h, vert:q === "d" || q === "g", h:h, f:function(x){ return A * x + p + R / (x - s); }}; }
    function lin(m, p){ return (m === 0 ? M.n(p, 1) : (m === 1 ? "x" : m === -1 ? "−x" : M.n(m, 1) + "x") + (Math.abs(p) < 1e-9 ? "" : M.sgn(p, 1))); }
    function sx(v){ var z = Math.abs(v); return (v < 0 ? "−" : "") + (z >= 100 ? M.th(z) : M.n(z, z < 10 ? 2 : 1)); }
    function ec(v){ return M.sg(Math.abs(v), 2, -5); }
    /* ---- démo : oblique, verticale, puis le piège x + √x ---- */
    function acte1(t){ var e = M.keys(t, [[0, 0.6], [1.5, 0.62], [4, 1], [6.2, 2], [8.4, 3]]); pose("obl", "p", e); var m = mod(); st.hd = t < 1.5 ? [["Où va la courbe en +∞ ?"], ["on suit le point rouge et on recule"]] : t < 8.6 ? [["écart = ", {t:ec(m.R / (m.x - m.s)), c:M.RD}], ["entre la courbe et la droite y = x + 1", "avec la droite y = x + 1"], {t:"x = " + sx(m.x), c:D.INK}] : [[{t:"y = x + 1", c:M.GR}, " : asymptote"], ["l’écart tend vers 0 : de loin, on ne voit que des droites", "l’écart tend vers 0"]]; }
    function acte2(t){ var e = M.keys(t, [[0, 0.6], [1.3, 0.62], [3, 1], [4.6, 2], [6.2, 3]]); pose("obl", "d", e); var m = mod(); st.hd = t < 1.3 ? [["Et près de x = 1 ?"], ["le dénominateur x − 1 tend vers 0"]] : t < 6.4 ? [["f(", M.n(m.x, 5) + ") ≈ ", {t:M.th(m.f(m.x)), c:M.RD}], ["la courbe monte et se colle à la droite x = 1", "elle se colle à x = 1"]] : [[{t:"x = 1", c:M.AM}, " : asymptote verticale"], ["f(x) dépasse tout réel quand x → 1, x > 1", "f(x) → +∞ quand x → 1, x > 1"]]; }
    function acte3(t){ var e = M.keys(t, [[0, 0.6], [1.4, 0.62], [3, 1], [4.8, 2], [6.6, 3]]); pose("rac", "p", e); var m = mod(); st.hd = t < 1.4 ? [["x + √x : asymptote y = x ?"], ["de loin, on dirait bien"]] : t < 6.8 ? [["écart = ", {t:ec(Math.sqrt(m.x)), c:M.RD}], ["à l’œil la courbe rejoint y = x, mais l’écart grandit", "mais l’écart grandit"], {t:"x = " + sx(m.x), c:D.INK}] : [[{t:"Pas d’asymptote", c:M.RD}], ["l’écart √x tend vers +∞, pas vers 0"], {t:"piège", c:M.RD}]; }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t === "drag"){ var X = a.ix(p.x), m0 = mod(); if (st.drag === "s") ss.set(Math.round(D.clamp(X, -3, 3) * 2) / 2); else if (m0.vert){ var ff = a.iy(p.y), q = Math.abs(m0.R / (ff - m0.m * m0.s - m0.p || 1e-9)); es.set(D.clamp(-Math.log10(D.clamp(q, 1e-3, 0.3)), 0.6, 3)); } else es.set(D.clamp(Math.log10(Math.max(1, Math.abs(X))), 0.6, 3)); k.redraw(); } return; }
      var hit = M.near(p, G.pt[0], G.pt[1], 28) ? "x" : G.xs != null && Math.abs(p.x - G.xs) < 14 && p.y > a.T && p.y < a.B ? "s" : null; if (t === "move") c.cv.style.cursor = hit === "x" ? "grab" : hit ? "ew-resize" : "default"; if (t === "down" && hit){ stop(); st.drag = hit; } });
    function render(ctx, W){
      var m = mod(), HL = M.halo(ctx), dk = D.dk(ctx), x = m.x, fx = m.f(x), gap = m.trou && !m.vert ? 0 : m.sinc ? Math.sin(x) / x : m.rac ? Math.sqrt(x) : m.vert ? x - m.s : m.R / (x - m.s), hd = st.hd, i, dr = "y = " + lin(m.m, m.p), typ = m.m === 0 ? "horizontale" : "oblique", tg = st.ti >= 0 ? TG[st.ti] : null, gagne = tg && !m.trou && m.A != null && Math.abs(m.s - tg[0]) < 1e-9 && Math.abs(m.m - tg[1]) < 1e-9 && Math.abs(m.p - tg[2]) < 1e-9;
      if (!hd){ var loin = es.value > 2.4; hd = tg ? (gagne ? [[{t:"Réussi", c:M.GR}, " : les asymptotes imposées"], ["x = " + M.n(tg[0], 1) + " et y = " + lin(tg[1], tg[2])]] : [["Vise x = " + M.n(tg[0], 1) + " et y = " + lin(tg[1], tg[2])], ["règle s, puis a, puis b ; c ne doit pas annuler R", "règle s, puis a, puis b"]])
        : m.trou ? (m.vert ? [["f(x) tend vers ", {t:M.n(m.m * m.s + m.p, 2), c:M.GR}], ["un trou en x = " + M.n(m.s, 1) + ", pas d’asymptote verticale", "un trou, pas d’asymptote"], {t:"R = 0", c:M.AM}] : [["f(x) = " + lin(m.m, m.p) + ", sauf en " + M.n(m.s, 1)], ["la fraction se simplifie : l’écart est nul", "la fraction se simplifie"], {t:"R = 0", c:M.AM}])
        : m.vert ? [["f(" + M.n(x, 5) + ") ≈ ", {t:(fx < 0 ? "−" : "") + M.th(Math.abs(fx)), c:M.RD}], ["distance à la droite x = " + M.n(m.s, 1) + " : " + ec(gap), "distance à x = " + M.n(m.s, 1) + " : " + ec(gap)], loin ? {t:"asymptote verticale", c:M.GR} : null]
        : m.rac ? [["écart = ", {t:ec(gap), c:M.RD}], ["l’écart √x grandit : y = x n’est pas asymptote", "l’écart grandit : pas d’asymptote"], {t:"x = " + sx(x), c:D.INK}]
        : [["écart = ", {t:(gap < 0 ? "−" : "") + ec(gap), c:M.RD}], [loin ? dr + " : asymptote " + typ : "la courbe est " + (gap > 0 ? "au-dessus" : "en dessous") + " de " + dr, dr], {t:"x = " + sx(x), c:D.INK}]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- la formule : droite + écart ---- */
      var hg = 350; D.card(ctx, 10, y0, W - 20, hg); var yf = y0 + 25, CE1 = M.GR, L1;
      function poly(){ var t = "", Q = [[m.A, "x²"], [m.B, "x"], [m.C, ""]]; Q.forEach(function(q){ if (!q[0]) return; var z = Math.abs(q[0]), n = (z === 1 && q[1] ? "" : M.n(z, 1)) + q[1]; t += t ? (q[0] < 0 ? " − " : " + ") + n : (q[0] < 0 ? "−" : "") + n; }); return t || "0"; }
      if (m.sinc) L1 = [["f(x) = ", {n:["sin x"], d:["x"]}, " = ", {t:"0", c:CE1}, " + ", {n:["sin x"], d:["x"], c:M.RD}]]; else if (m.rac) L1 = [["f(x) = ", {t:"x", c:CE1}, " + ", {r:["x"], c:M.RD}]];
      else { var ds = m.s === 0 ? "x" : "x" + M.sgn(-m.s, 1), fin2 = m.trou ? [{t:lin(m.m, m.p), c:CE1}, "  si x ≠ " + M.n(m.s, 1)] : [{t:lin(m.m, m.p), c:CE1}, m.R < 0 ? " − " : " + ", {n:[M.n(Math.abs(m.R), 2)], d:[ds], c:M.RD}]; L1 = [["f(x) = ", {n:[poly()], d:[ds]}, " = "].concat(fin2), ["f(x) = "].concat(fin2)]; }
      for (i = 0; i < L1.length; i++) if (i === L1.length - 1 || M.lay(ctx, L1[i], 16).w <= W - 44) { M.F(ctx, L1[i], W / 2, yf, 18, {mw:W - 44}); break; }
      /* ---- la vue qui recule ---- */
      var b0 = Math.max(Math.abs(m.m), 0.6) * 1.0, Zx, Zy, xc = 0; if (m.vert){ Zx = 5; xc = m.s; Zy = m.trou ? 7 : Math.max(9, Math.abs(fx) / 0.78); } else { Zx = Math.max(8, Math.abs(x) / 0.74); Zy = m.sinc ? 1.35 : m.m === 0 ? Math.abs(m.p) + 7 : Math.max(Zx * b0 + Math.abs(m.p), Math.abs(fx) / 0.84); }
      if (!st.v || st.v.k !== ex.value + m.vert) st.v = {x:Zx, y:Zy, c:xc, k:ex.value + m.vert}; if (!st.drag){ var q = Math.min(1, st.dt * 13); st.v.x = Math.exp(D.lerp(Math.log(st.v.x), Math.log(Zx), q)); st.v.y = Math.exp(D.lerp(Math.log(st.v.y), Math.log(Zy), q)); st.v.c = xc; } var V = st.v;
      var a = G.a = M.axes(ctx, {L:60, R:W - 24, T:y0 + 50, B:y0 + hg - 26, x0:V.c - V.x, x1:V.c + V.x, y0:-V.y * (m.sinc ? 0.55 : 1), y1:V.y, px:62, py:44, xl:"x", yl:"y"}), px = 2 * V.x / (a.R - a.L);
      if (tg){ var oc = M.VI; M.clip(ctx, a, function(){ ctx.save(); ctx.globalAlpha = 0.5; D.line(ctx, [[a.X(tg[0]), a.T], [a.X(tg[0]), a.B]], oc, 7); D.line(ctx, [[a.X(a.x0), a.Y(tg[1] * a.x0 + tg[2])], [a.X(a.x1), a.Y(tg[1] * a.x1 + tg[2])]], oc, 7); ctx.restore(); }); }
      function droite(xa, ya, xb, yb, col){ M.clip(ctx, a, function(){ ctx.save(); ctx.globalAlpha = 0.34; D.line(ctx, [[a.X(xa), a.Y(ya)], [a.X(xb), a.Y(yb)]], col, 9); ctx.restore(); D.line(ctx, [[a.X(xa), a.Y(ya)], [a.X(xb), a.Y(yb)]], col, 1.6, [7, 5]); }); }
      droite(a.x0, m.m * a.x0 + m.p, a.x1, m.m * a.x1 + m.p, m.rac ? D.MUT : M.GR); G.xs = null; if (m.s !== null){ G.xs = a.X(m.s); if (!m.trou) droite(m.s, a.y0, m.s, a.y1, M.AM); }
      if (m.s === null) M.curve(ctx, a, m.f, [[m.rac ? 0 : a.x0, a.x1]], M.BL, 3, {n:1100}); else if (m.trou) M.curve(ctx, a, m.f, [[a.x0, a.x1]], M.BL, 3);
      else [-1, 1].forEach(function(s){ var mx = s > 0 ? a.x1 - m.s : m.s - a.x0; if (mx <= 0) return; var d0 = Math.min(mx / 2, Math.abs(m.R) / (2.4 * V.y + 40)); M.clip(ctx, a, function(){ ctx.strokeStyle = M.BL; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.beginPath(); for (var j = 0; j <= 420; j++){ var z = m.s + s * d0 * Math.pow(mx / d0, j / 420), Y = D.clamp(a.Y(m.f(z)), a.T - 600, a.B + 600); if (j) ctx.lineTo(a.X(z), Y); else ctx.moveTo(a.X(z), Y); } ctx.stroke(); }); });
      if (m.trou) M.hole(ctx, a.X(m.s), a.Y(m.m * m.s + m.p), M.BL, 6);
      var X = a.X(x), Y = a.Y(fx), Xa = m.vert ? a.X(m.s) : X, Ya = m.vert ? Y : a.Y(m.m * x + m.p); G.pt = [D.clamp(X, a.L, a.R), D.clamp(Y, a.T, a.B)];
      M.clip(ctx, a, function(){ if (!m.trou) D.line(ctx, [[X, Y], [Xa, Ya]], M.RD, 3); }); if (demo.on || st.run) M.dot(ctx, G.pt[0], G.pt[1], M.RD, 7.5); else M.grab(ctx, G.pt[0], G.pt[1], M.RD, st.T, m.vert ? "v" : "h");
      if (!m.vert){ var td = m.rac ? "y = x" : m.sinc ? "y = 0" : dr, wt = D.tw(ctx, td, 16, 800), haut = m.m === 0 ? (m.R !== null && m.R < 0) : m.m > 0 ? !(m.R < 0) : m.R < 0, fr = m.m > 0 ? 0.24 : m.m < 0 ? 0.70 : 0.08, xt = a.x0 + (a.x1 - a.x0) * fr, Xt = a.X(xt), Yt = a.Y(m.m * xt + m.p), gau = (m.m > 0) === haut;
        if (m.m === 0) D.T(ctx, td, a.L + 12, D.clamp(Yt + (haut ? -22 : 22), a.T + 12, a.B - 12), {s:16, w:800, c:M.GR, a:"left", halo:HL, hw:5}); else D.T(ctx, td, gau ? Math.max(a.L + 6 + wt, Xt - 14) : Math.min(a.R - 6 - wt, Xt + 14), D.clamp(Yt, a.T + 14, a.B - 14), {s:16, w:800, c:m.rac ? D.MUT : M.GR, a:gau ? "right" : "left", halo:HL, hw:5}); }
      if (m.s !== null && !m.trou) { var tv = "x = " + M.n(m.s, 1), wv = D.tw(ctx, tv, 16, 800), Xv = a.X(m.s), pris = G.pt[1] > a.B - 46 && G.pt[0] > Xv - 6 && G.pt[0] < Xv + wv + 34, dr2 = !pris && Xv + 14 + wv < a.R; D.T(ctx, tv, dr2 ? Xv + 10 : Xv - 10, a.B - 14, {s:16, w:800, c:M.AM, a:dr2 ? "left" : "right", halo:HL, hw:5}); }
      /* ---- le pied à coulisse : mors vert = la droite, mors bleu = la courbe ---- */
      var yc = y0 + hg + 8, hc = H - 10 - yc; D.card(ctx, 10, yc, W - 20, hc); var bx = 30, bw = W * 0.5 - 38, U = 4, u = (bw - 46) / U, gp = Math.abs(gap), sat = gp > U, gx = bx + 12 + Math.min(gp, U) * u, yb = yc + 63, jh = 48, cj = m.vert ? M.AM : m.rac ? D.MUT : M.GR;
      M.txt(ctx, m.vert ? ["écart x − " + (m.s < 0 ? "(" + M.n(m.s, 1) + ")" : M.n(m.s, 1)), "écart"] : ["écart mesuré", "écart"], bx - 6, yc + 18, 14.5, W * 0.5 - 14 - Math.min(104, W * 0.25) - 24, {a:"left", c:D.INK});
      D.box(ctx, bx - 6, yb - 11, bw + 8, 20, "#dfe4ea", 4); D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(220,230,245,.6)" : "rgba(19,35,58,.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= U * 10; i++){ var xx = bx + 12 + i * u / 10; if (u < 26 && i % 2) continue; ctx.moveTo(xx, yb + 9); ctx.lineTo(xx, yb + (i % 10 ? i % 5 ? 4 : 1 : -4)); } ctx.stroke(); }); for (i = 0; i <= U; i++) D.T(ctx, String(i), bx + 12 + i * u, yb - 20, {s:12.5, w:700, c:D.MUT});
      function mors(xm, s, col){ D.raw(ctx, function(){ var cc = dk ? D.nhex(col) : col; ctx.beginPath(); ctx.moveTo(xm, yb + 8); ctx.lineTo(xm, yb + 8 + jh); ctx.lineTo(xm - s * 6, yb + 4 + jh); ctx.lineTo(xm - s * 15, yb + 28); ctx.lineTo(xm - s * 15, yb + 8); ctx.closePath(); ctx.fillStyle = D.lin(ctx, xm - s * 15, 0, xm, 0, [[0, D.shade(cc, 0.42)], [1, cc]]); ctx.fill(); ctx.strokeStyle = D.shade(cc, -0.3); ctx.lineWidth = 1; ctx.stroke(); }); }
      if (gx - bx - 12 > 3) D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.nhex(M.RD) : M.RD, 0.16); ctx.fillRect(bx + 12, yb + 10, gx - bx - 12, jh - 4); }); mors(bx + 12, 1, cj); mors(gx, -1, M.BL); if (gx - bx - 12 > 26) { var ya2 = yb + (sat ? 26 : 32); D.arrow(ctx, (bx + 12 + gx) / 2, ya2, gx - 2, ya2, M.RD, 2, 8); D.arrow(ctx, (bx + 12 + gx) / 2, ya2, bx + 14, ya2, M.RD, 2, 8); }
      if (sat) M.txt(ctx, ["plus grand que l’échelle", "hors échelle"], (bx + 12 + gx) / 2, yb + 46, 13, gx - bx - 20, {c:M.RD}); D.T(ctx, "droite", bx - 4, yb + jh + 20, {s:13.5, w:800, c:cj, a:"left"}); var wc = D.tw(ctx, "courbe", 13.5, 800); D.T(ctx, "courbe", D.clamp(gx + 2, bx + 52, bx + bw + 4 - wc), yb + jh + 20, {s:13.5, w:800, c:M.BL, a:"left"});
      var lw = Math.min(104, W * 0.25), lx = Math.min(gx + 4, bx + bw + 2 - lw); D.lcd(ctx, W * 0.5 - 6 - lw, yc + 7, lw, 24, m.trou && !m.vert ? "0" : ec(gap), 15, sat ? "#ff9a8a" : null);
      /* relevés de 10 en 10 */
      var tx = W * 0.5 + 12, tw = W - 24 - tx; M.txt(ctx, m.vert ? ["x", "x"] : ["à x ="], tx, yc + 20, 14, tw * 0.5, {a:"left", w:700, c:D.MUT}); D.T(ctx, m.vert ? "f(x)" : "écart", W - 24, yc + 20, {s:14, w:700, c:D.MUT, a:"right"});
      for (i = 1; i <= 3; i++){ var yy = yc + 20 + i * 27, e10 = Math.pow(10, i); if (es.value < i - 0.004) continue; var sg = md.value === "m" ? -1 : 1, x3 = m.vert ? m.s + (md.value === "d" ? 1 : -1) / e10 : sg * e10, g3 = m.trou ? (m.vert ? m.f(x3) : 0) : m.vert ? m.f(x3) : m.sinc ? Math.sin(x3) / x3 : m.rac ? Math.sqrt(x3) : m.R / (x3 - m.s); D.T(ctx, m.vert ? M.n(x3, 4) : (x3 < 0 ? "−" : "") + M.th(Math.abs(x3)), tx, yy, {s:15, w:800, a:"left"}); D.T(ctx, m.vert ? (g3 < 0 ? "−" : "") + (Math.abs(g3) < 100 ? M.n(Math.abs(g3), m.trou ? 3 : 1) : M.th(Math.abs(g3))) : m.trou ? "0" : (g3 < 0 ? "−" : "") + ec(g3), W - 24, yy, {s:15, w:800, c:M.RD, a:"right"}); }
      if (es.value >= 2.996) M.txt(ctx, m.trou ? m.vert ? ["f(x) reste tout près de " + M.n(m.m * m.s + m.p, 2), "f(x) → " + M.n(m.m * m.s + m.p, 2)] : ["écart nul"] : m.vert ? ["10 fois plus près : f(x) × 10", "f(x) × 10 à chaque pas"] : m.rac ? ["l’écart grandit : × 3,2 environ", "l’écart grandit"] : m.sinc ? ["l’écart tend vers 0"] : ["x × 10 : écart ÷ 10 environ", "écart ÷ 10 à chaque pas"], (tx + W - 24) / 2, yc + 134, 14, tw, {c:m.rac ? M.RD : m.vert ? M.AM : M.GR});
      ro.set(0, m.s === null ? "aucune" : m.trou ? "aucune (trou en x = " + M.n(m.s, 1) + ")" : "x = " + M.n(m.s, 1)); ro.set(1, m.rac ? "aucune asymptote" : m.sinc ? "horizontale y = 0" : typ + " " + dr); ro.set(2, m.trou && !m.vert ? "0" : (gap < 0 ? "−" : "") + M.htm(ec(gap))); ro.set(3, m.R === null ? "—" : M.n(m.R, 2)); [asE, bsE, csE, ssE, mdE].forEach(function(z){ M.show(z, m.s !== null); });
      note(m.rac ? "f(x)/x tend vers 1, comme pour une asymptote de pente 1. Mais f(x) − x = √x tend vers +∞ : aucune droite y = x + p ne convient. L’œil ne voit que l’écart relatif, √x/x, qui lui tend vers 0." : m.sinc ? "|sin x / x| ≤ 1/|x| : l’écart à y = 0 tend vers 0, et la courbe coupe pourtant cette droite chaque fois que x = kπ (k entier non nul)." : m.trou ? "Le numérateur s’annule en x = " + M.n(m.s, 1) + " : on simplifie par x − s. Pour x ≠ s, la courbe est exactement la droite." : tg && !gagne ? "s place l’asymptote verticale, a donne la pente, puis b + as l’ordonnée à l’origine. Si R = 0, l’asymptote verticale disparaît." : "L’écart vaut " + M.n(m.R, 2) + "/(x − s) : il tend vers 0 en ±∞" + (m.m === 0 ? "" : ", donc la droite " + dr + " est asymptote des deux côtés") + ". La courbe est " + (m.R > 0 ? "au-dessus de la droite pour x > s, en dessous pour x < s." : "en dessous de la droite pour x > s, au-dessus pour x < s."), m.rac || m.trou ? "warn" : "ok");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.2); st.T += dt; demo.step(dt); if (st.run){ es.set(Math.min(3, es.value + dt * 0.42)); if (es.value >= 3) st.run = false; } paint(); }).play();
  }
});

/* 5 ---- valeurs intermédiaires (refonte vague 7, 28/12/2026) : traverser 0 sans le sauter, puis enfermer l'instant par dichotomie ; et un compte en banque qui saute ---- */
var TV = {
  temp: {o:"température d'un matin (continue)", n:"T(t)", f:function(t){ return 0.5 + 3.5 * Math.sin(Math.PI * (t - 10) / 8); }, a:6, b:14, v:[5.4, 14.6], y:[-4.4, 5.2], cont:true, u:"°C", h:true, qui:"T"},
  solde: {o:"solde d'un compte, virement à 11 h 18 (saut)", n:"S(t)", f:function(t){ return t < 11.3 ? -20 : 50; }, a:8, b:16, v:[7.4, 16.6], y:[-38, 66], cont:false, u:"€", h:true, saut:11.3, qui:"S"},
  cosx: {o:"cos x − x", n:"cos x − x", f:function(x){ return Math.cos(x) - x; }, a:0, b:1, v:[-0.4, 1.5], y:[-1.7, 1.6], cont:true, u:"f"},
  cub:  {o:"x³ − 2x − 5", n:"x³ − 2x − 5", f:function(x){ return x * x * x - 2 * x - 5; }, a:2, b:3, v:[1.2, 3.4], y:[-9, 19], cont:true, u:"f"},
  expo: {o:"eˣ + x − 3", n:"eˣ + x − 3", f:function(x){ return Math.exp(x) + x - 3; }, a:0, b:2, v:[-0.5, 2.4], y:[-4, 8], cont:true, u:"f"},
  inv:  {o:"1/x sur [−1 ; 2] (non continue en 0)", n:"1/x", f:function(x){ return x ? 1 / x : NaN; }, a:-1, b:2, v:[-1.6, 2.4], y:[-6, 6], cont:false, u:"f", pole:0}
};
SFA.sim({
  id: "um-c02-valeurs-intermediaires", ch: "c02", tag: "Théorème des valeurs intermédiaires",
  titre: "Théorème des valeurs intermédiaires : la dichotomie qui piège une racine",
  resume: "−3 °C à 6 h, +4 °C à 14 h : il a forcément fait 0 °C. À quelle heure ? On coupe l'intervalle en deux, encore et encore. Et un compte en banque, lui, peut passer de −20 € à +50 € sans jamais valoir 0 €.",
  but: "Regarde la courbe traverser la ligne 0, puis coupe l'intervalle en deux : clique toi-même sur la moitié où le signe change. Avant de couper, tu peux glisser les bornes a et b. Essaie ensuite une fonction qui saute.",
  aRetenir: "Si f est continue sur [a ; b] et si f(a)·f(b) < 0, alors f s'annule au moins une fois dans ]a ; b[. Dichotomie : on garde la moitié où le signe change ; après n étapes, l'intervalle mesure (b − a)/2ⁿ. Pour une largeur d'au plus ε, il faut n ≥ log₂((b − a)/ε).",
  piege: "Sans continuité, le théorème ne dit rien : 1/x change de signe entre −1 et 2 mais ne s'annule jamais. Et il garantit au moins une racine, pas une seule ; f(a)·f(b) > 0 ne prouve pas non plus qu'il n'y en a pas.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), NM = 24, st = {T:0, hd:null, a:6, b:14, N:0, Nt:0, tr:null, err:0, bad:0, zo:0, v:null, drag:null, dt:0.02}, G = {}, tick = M.clock(), IV = {k:""};
    var fs = k.select("Situation ou fonction", Object.keys(TV).map(function(q){ return [q, TV[q].o]; }), "temp", function(){ stop(); neuf(); });
    var az = k.toggle("Zoomer sur l'intervalle", true, function(){ stop(); });
    k.button("Couper en deux", function(){ stop(); if (ok()) st.Nt = Math.min(NM, Math.max(Math.ceil(st.N - 1e-9), st.Nt) + 1); }, true);
    k.button("Encore 10 étapes", function(){ stop(); if (ok()) st.Nt = Math.min(NM, Math.max(Math.ceil(st.N - 1e-9), st.Nt) + 10); }); k.button("Recommencer", function(){ stop(); neuf(); });
    var demo = M.demo(k, [{d:18, f:acte1}, {d:13, f:acte2}], function(){ st.v = null; });
    var ro = k.readouts(["Intervalle", "Largeur (b − a)/2ⁿ", "Signes en a, m, b", "Étapes · erreurs"]), note = M.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.hd = null; st.tr = null; st.zo = 1; st.N = st.Nt = Math.floor(st.N + 0.5); } }
    function neuf(){ var E = TV[fs.value]; st.a = E.a; st.b = E.b; st.N = st.Nt = 0; st.err = 0; st.bad = 0; st.v = null; st.tr = null; }
    function ok(){ var E = TV[fs.value]; return E.f(st.a) * E.f(st.b) < 0; }
    /* intervalles emboîtés, recalculés à partir des bornes de départ */
    function ivs(){ var key = fs.value + st.a + "|" + st.b; if (IV.k === key) return IV.L; var E = TV[fs.value], a = st.a, b = st.b, L = [[a, b]], i, m, fa = E.f(a), fm; for (i = 0; i < NM + 1; i++){ m = (a + b) / 2; fm = E.f(m); if (fm === 0){ a = b = m; } else if (isNaN(fm) || fa * fm < 0) b = m; else { a = m; } L.push([a, b]); } IV = {k:key, L:L}; return L; }
    function pose(f, tr, N, zo){ if (fs.value !== f){ fs.set(f); } var E = TV[f]; st.a = E.a; st.b = E.b; st.tr = tr; st.N = st.Nt = N; st.zo = zo; st.err = 0; }
    function hm(t, sec){ if (sec){ var s0 = Math.round(t * 3600), h0 = Math.floor(s0 / 3600), m0 = Math.floor(s0 / 60) % 60; return h0 + " h " + (m0 < 10 ? "0" : "") + m0 + (s0 % 60 ? " min " + (s0 % 60) + " s" : ""); } var m = Math.round(t * 60), h = Math.floor(m / 60); m -= h * 60; return h + " h" + (m ? " " + (m < 10 ? "0" : "") + m : ""); }
    function ms(t){ var s0 = Math.round(t * 3600), q = s0 % 60; return Math.floor(s0 / 60) % 60 + " min " + (q < 10 ? "0" : "") + q; }
    function duree(w){ return w >= 1 - 1e-9 ? M.n(w, 2) + " h" : w * 60 >= 3 ? M.n(w * 60, 2) + " min" : (w * 3600 >= 100 ? M.n(w * 3600, 1) : M.sg(w * 3600, 2)) + " s"; }
    /* ---- démo : la température passe par 0, on trouve l'heure ; le solde saute ---- */
    function acte1(t){ var N = t >= 13.4 ? 5 + 7 * M.u(t, 13.4, 15.6) : lin1(t, [6.4, 7.7, 9, 10.2, 11.3], 1); pose("temp", t < 4.8 ? D.lerp(6, 14, M.e(t, 1.3, 4.6)) : null, N, M.e(t, 12.7, 13.6)); var L = ivs()[Math.floor(N + 0.45)];
      st.hd = t < 1.3 ? [["−3 °C à 6 h, +4 °C à 14 h"], ["a-t-il forcément fait 0 °C entre les deux ?"]] : t < 4.6 ? [["T = ", {t:M.nf(TV.temp.f(st.tr), 1) + " °C", c:TV.temp.f(st.tr) < 0 ? M.BL : M.AM}], ["à " + hm(st.tr) + " ; la température ne fait pas de saut", "à " + hm(st.tr)]] : t < 6.4 ? [[{t:"Oui, forcément", c:M.GR}], ["T est continue : elle ne peut pas sauter par-dessus 0", "T est continue : pas de saut par-dessus 0"]] : t < 11.75 ? [["Entre " + hm(L[0]) + " et " + hm(L[1])], ["on garde la moitié où le signe change"], {t:"n = " + Math.floor(N + 0.45), c:M.VI}] : t < 13.4 ? [["Entre 9 h 30 et 9 h 45"], ["5 étapes : 8 h/2^{5} = 15 min"], {t:"n = 5", c:M.VI}] : t < 15.8 ? [["On continue…"], ["chaque étape divise la largeur par 2"], {t:"n = " + Math.floor(N + 0.45), c:M.VI}] : [["0 °C à ", {t:"9 h 38", c:M.GR}], ["12 étapes : à 7 secondes près"], {t:"n = 12", c:M.VI}]; }
    function lin1(t, S1, d){ for (var i = 0; i < S1.length; i++) if (t < S1[i] + d) return i + M.u(t, S1[i], S1[i] + d); return S1.length; }
    function acte2(t){ var N = lin1(t, [6.6, 7.8, 9, 10.1], 0.95); pose("solde", t < 4.6 ? D.lerp(8, 16, M.u(t, 1.3, 4.4)) : null, N, 0); var L = ivs()[Math.floor(N + 0.45)];
      st.hd = t < 1.3 ? [["−20 € à 8 h, +50 € à 16 h"], ["le compte a-t-il valu 0 € à un moment ?"]] : t < 4.4 ? [["solde : ", {t:(st.tr < 11.3 ? "−20" : "+50") + " €", c:st.tr < 11.3 ? M.BL : M.AM}], [st.tr < 11.3 ? "à " + hm(st.tr) : "un virement de 70 € vient d’arriver"]] : t < 6.6 ? [[{t:"Non, jamais 0 €", c:M.RD}], ["le solde saute de −20 à 50 : pas continu", "il saute de −20 à 50"]] : t < 11.7 ? [["Entre " + hm(L[0]) + " et " + hm(L[1])], ["couper en deux trouve l’heure du saut…"], {t:"n = " + Math.floor(N + 0.45), c:M.VI}] : [[{t:"Un saut, pas une racine", c:M.RD}], ["sans continuité, le théorème ne dit rien"]]; }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var E = TV[fs.value], n = Math.floor(st.N + 1e-6), libre = !demo.on && st.N === n && st.Nt === n;
      if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t === "drag"){ var v = E.h ? Math.round(a.ix(p.x) * 4) / 4 : Math.round(a.ix(p.x) * 20) / 20, m = E.h ? 0.25 : 0.05; if (st.drag === "a") st.a = D.clamp(v, Math.ceil(E.v[0] / m) * m, st.b - m); else st.b = D.clamp(v, st.a + m, Math.floor(E.v[1] / m) * m); st.a = +st.a.toFixed(4); st.b = +st.b.toFixed(4); if (E.pole === st.a) st.a -= m; if (E.pole === st.b) st.b += m; k.redraw(); } return; }
      var inn = p.x > a.L && p.x < a.R && p.y > a.T && p.y < a.B, L = ivs()[n], hit = null; if (n === 0 && inn){ var da = Math.abs(p.x - a.X(L[0])), db = Math.abs(p.x - a.X(L[1])); if (Math.min(da, db) < 16) hit = da < db ? "a" : "b"; } if (!hit && inn && p.x > a.X(L[0]) && p.x < a.X(L[1])) hit = "m";
      if (t === "move"){ c.cv.style.cursor = hit === "m" ? "pointer" : hit ? "ew-resize" : "default"; return; } if (t !== "down" || !hit) return; if (demo.on){ stop(); return; } if (hit !== "m"){ st.drag = hit; return; }
      if (!libre || !ok() || n >= NM) return; var g = a.ix(p.x) < (L[0] + L[1]) / 2, N1 = ivs()[n + 1], bon = N1[0] === L[0]; if (g === bon){ st.N = n + 0.5; st.Nt = n + 1; st.bad = 0; } else { st.err++; st.bad = 2.6; } k.redraw(); });
    function render(ctx, W){
      var E = TV[fs.value], HL = M.halo(ctx), dk = D.dk(ctx), n = Math.floor(st.N + 1e-6), ph = st.N - n < 1e-5 ? 0 : st.N - n, nv = Math.min(NM, Math.floor(st.N + 0.45)), L = ivs(), I0 = L[n], I1 = L[Math.min(n + 1, NM)], fa = E.f(st.a), fb = E.f(st.b), opp = fa * fb < 0, sh = D.ease(M.u(ph, 0.55, 1)), A = D.lerp(I0[0], I1[0], ph ? sh : 0), B = D.lerp(I0[1], I1[1], ph ? sh : 0), m = (I0[0] + I0[1]) / 2, fm = E.f(m), w = I0[1] - I0[0], hd = st.hd, i, W0 = st.b - st.a;
      function bo(v, d, s){ var p = Math.pow(10, d); return M.n((s < 0 ? Math.floor(v * p + 1e-7) : Math.ceil(v * p - 1e-7)) / p, d); } var dg = E.h ? 2 : D.clamp(Math.ceil(-Math.log10(w || 1e-9)) + 1, 1, 9);
      function borne(v, s){ return E.h ? (w >= 0.2499 ? hm(v) : (s < 0 ? hm(Math.floor(v * 3600) / 3600, true) : hm(Math.ceil(v * 3600) / 3600, true))) : bo(v, dg, s); } function larg(z){ return E.h ? duree(z) : M.ex(z, 3) ? M.n(z, 3) : M.sg(z, 3, -4); }
      function sg(v){ return isNaN(v) ? "?" : v > 0 ? "+" : v < 0 ? "−" : "0"; } function cs(v){ return v > 0 ? M.AM : M.BL; }
      if (!hd){ var za = E.h ? hm(st.a) : M.n(st.a, 2), zb = E.h ? hm(st.b) : M.n(st.b, 2); if (st.bad > 0) hd = [[{t:"Pas cette moitié", c:M.RD}], ["le signe y est le même aux deux bouts", "même signe aux deux bouts"]]; else if (!opp) hd = [["Même signe en a et en b"], ["le théorème ne dit rien : déplace a ou b", "déplace a ou b"], {t:"f(a)·f(b) > 0", c:M.RD}]; else if (!E.cont) hd = n < 3 ? [[E.saut ? "Signes opposés, mais un saut" : "Signes opposés, sans continuité"], ["pas continue : le théorème ne s’applique pas", "pas continue : rien n’est garanti"], {t:"non continue", c:M.RD}] : [[{t:E.saut ? "Un saut, pas une racine" : "Pas de racine en 0", c:M.RD}], E.h ? ["elle se resserre sur 11 h 18, où S(t) saute de −20 à 50", "S(t) saute de −20 à 50 à 11 h 18"] : ["f(0) n’existe pas, et f n’est jamais nulle", "f n’est jamais nulle"], {t:"n = " + n, c:M.VI}];
        else hd = n === 0 ? [["Une racine entre " + za + " et " + zb], ["continue, et signes opposés : elle passe par 0"], {t:"n = 0", c:M.VI}] : [{alt:[["Racine entre " + borne(I0[0], -1) + " et " + borne(I0[1], 1)], [E.h ? (Math.floor(I0[0] * 60) === Math.floor(I0[1] * 60) ? hm(Math.floor(I0[0] * 60) / 60) + ", entre " + Math.floor(I0[0] * 3600) % 60 + " s et " + Math.ceil(I0[1] * 3600) % 60 + " s" : "≈ " + hm(m)) : "≈ " + M.nf(m, Math.max(1, dg - 1))]]}, ["largeur : (b − a)/2^{" + n + "} = " + larg(W0 / Math.pow(2, n)), "largeur : " + larg(W0 / Math.pow(2, n))], {t:"n = " + n, c:M.VI}]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]);
      /* ---- la scène : colonne graduée à gauche, courbe à droite, même échelle verticale ---- */
      var hg = 348; D.card(ctx, 10, y0, W - 20, hg); var vx0 = E.v[0], vx1 = E.v[1], vy0 = E.y[0], vy1 = E.y[1], z = demo.on ? st.zo : az.value ? 1 : 0;
      if (z > 0 && n + ph > 0.5){ var ww = Math.max(1e-7, B - A), c0 = (A + B) / 2, hw = Math.min((vx1 - vx0) / 2, 1.75 * ww), hv = Math.exp(D.lerp(Math.log((vx1 - vx0) / 2), Math.log(hw), z)), cv = D.lerp((vx0 + vx1) / 2, c0, D.clamp(z * (1 - (hw / ((vx1 - vx0) / 2)) * (hw / ((vx1 - vx0) / 2))), 0, 1)); vx0 = cv - hv; vx1 = cv + hv; if (E.cont){ var l = 1e9, hi = -1e9; for (i = 0; i <= 40; i++){ var q = E.f(vx0 + (vx1 - vx0) * i / 40); l = Math.min(l, q); hi = Math.max(hi, q); } l = Math.min(l, 0); hi = Math.max(hi, 0); var pd = (hi - l) * 0.14; var yy0 = Math.max(E.y[0], l - pd), yy1 = Math.min(E.y[1], hi + pd), zz = D.clamp((n + ph) * 0.7, 0, 1) * z; vy0 = D.lerp(vy0, yy0, zz); vy1 = D.lerp(vy1, yy1, zz); } else if (E.pole != null){ var ym = Math.max(6, 1.5 / Math.min(Math.abs(A || 1e-9), Math.abs(B || 1e-9))); vy0 = -ym; vy1 = ym; } }
      if (!st.v || st.v.k !== fs.value) st.v = {k:fs.value, a:vx0, b:vx1, c:vy0, d:vy1}; if (!st.drag){ var qs = demo.on ? 1 : Math.min(1, st.dt * 8); st.v.a += (vx0 - st.v.a) * qs; st.v.b += (vx1 - st.v.b) * qs; st.v.c += (vy0 - st.v.c) * qs; st.v.d += (vy1 - st.v.d) * qs; }
      var gj = 38, o = {L:gj + 62, R:W - 24, T:y0 + 40, B:y0 + hg - 28, x0:st.v.a, x1:st.v.b, y0:st.v.c, y1:st.v.d, px:58, py:40}; if (E.h){ var pas = [2, 1, 0.5, 0.25, 1 / 12, 1 / 60, 1 / 240, 1 / 720, 1 / 3600].filter(function(q){ return (o.R - o.L) * q / (o.x1 - o.x0) >= 46; }), ps = pas.length ? pas[pas.length - 1] : 2; o.xt = M.ticks(o.x0, o.x1, ps).map(function(q){ return [q, ps < 1 / 60 - 1e-9 ? ms(q) : hm(q)]; }); } else o.xl = "x";
      var sy = M.step((o.y1 - o.y0) * 40 / (o.B - o.T)); o.yt = M.ticks(o.y0, o.y1, sy).map(function(q){ return [q, q === 0 ? "0" : M.dec(sy) > 3 ? M.sci(q, 1).replace(/^(−?)1·/, "$1") : M.tk(q, M.dec(sy)), q === 0 ? M.GR : null]; }); var a = G.a = M.axes(ctx, o), yz = D.clamp(a.Y(0), a.T, a.B);
      M.txt(ctx, [E.h ? (fs.value === "temp" ? "température T(t)" : "solde S(t)") : "f(x) = " + E.n], a.L, y0 + 20, 15.5, a.R - a.L, {a:"left", c:D.INK});
      function cl(v){ return D.clamp(v, a.L, a.R); }
      /* intervalle courant : bande violette ; moitiés écartées grisées */
      D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.nhex(M.VI) : M.VI, dk ? 0.18 : 0.11); if (st.tr === null) ctx.fillRect(cl(a.X(A)), a.T, Math.max(1.5, cl(a.X(B)) - cl(a.X(A))), a.B - a.T); });
      D.line(ctx, [[a.L, yz], [a.R, yz]], M.GR, 3);
      var tr = st.tr, xf = tr === null ? a.x1 : tr, ink = dk ? "#aab6c8" : "#4a5a70", P = E.pole != null ? [[a.x0, E.pole - (a.x1 - a.x0) * 1e-4], [E.pole + (a.x1 - a.x0) * 1e-4, xf]] : E.saut ? [[a.x0, Math.min(E.saut - 1e-9, xf)], [E.saut, xf]] : [[tr === null ? a.x0 : st.a, xf]]; if (tr !== null && E.saut) P[0][0] = st.a;
      function trace(col, wd, P1){ M.curve(ctx, a, E.f, P1, col, wd, {n:600}); } trace(st.tr === null ? ink : M.INK, 3.6, P);
      if (E.saut && xf >= E.saut){ D.line(ctx, [[a.X(E.saut), a.Y(-20)], [a.X(E.saut), a.Y(50)]], M.RD, 2, [4, 5]); M.hole(ctx, a.X(E.saut), a.Y(-20), ink, 5.5); M.dot(ctx, a.X(E.saut), a.Y(50), ink, 5); }
      /* le marcheur et la colonne : même hauteur */
      var xm = tr !== null ? tr : D.lerp(st.a, st.b, 0.5 - 0.5 * Math.cos(st.T * 0.7)); if (tr === null && (demo.on || n > 0)) xm = ph > 0.02 && ph < 0.98 ? m : D.lerp(I0[0], I0[1], 0.5 - 0.5 * Math.cos(st.T * 1.1)); if (E.pole != null && Math.abs(xm - E.pole) < 1e-9) xm += 1e-6;
      var vm = E.f(xm), Ym = D.clamp(a.Y(vm), a.T, a.B), cm = cs(vm), gx = 32, gw = 15; if (a.X(xm) > a.L - 2 && a.X(xm) < a.R + 2){ M.dotline(ctx, a.L, Ym, a.X(xm), Ym, cm, 1.8, [3, 4]); M.dot(ctx, a.X(xm), Ym, tr !== null ? cm : D.MUT, tr !== null ? 8 : 5); } ctx.fillStyle = cm; ctx.beginPath(); ctx.moveTo(gx + gw / 2 + 5, Ym); ctx.lineTo(gx + gw / 2 + 13, Ym - 5); ctx.lineTo(gx + gw / 2 + 13, Ym + 5); ctx.closePath(); ctx.fill();
      D.raw(ctx, function(){ D.rr(ctx, gx - gw / 2 - 4, a.T - 7, gw + 8, a.B - a.T + 14, 11); ctx.fillStyle = dk ? "#1b2a40" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); D.rr(ctx, gx - gw / 2, a.T - 3, gw, a.B - a.T + 6, 7); ctx.fillStyle = dk ? "rgba(150,180,230,.10)" : "rgba(19,35,58,.05)"; ctx.fill(); });
      D.raw(ctx, function(){ var cc = dk ? D.nhex(cm) : cm, t = Math.min(yz, Ym), h = Math.abs(yz - Ym); ctx.save(); D.rr(ctx, gx - gw / 2, a.T - 3, gw, a.B - a.T + 6, 7); ctx.clip(); ctx.fillStyle = D.lin(ctx, gx - gw / 2, 0, gx + gw / 2, 0, [[0, D.shade(cc, -0.12)], [0.35, D.shade(cc, 0.3)], [1, D.shade(cc, -0.18)]]); ctx.fillRect(gx - gw / 2, t, gw, h); ctx.restore(); });
      D.line(ctx, [[gx - gw / 2 - 7, yz], [gx + gw / 2 + 7, yz]], M.GR, 3); D.T(ctx, E.h ? E.u : "f(x)", gx, y0 + 20, {s:15, w:800, c:D.INK});
      /* bornes et milieu, avec leur signe */
      function sgb(x, y, v, col){ ctx.save(); D.raw(ctx, function(){ ctx.fillStyle = HL; ctx.beginPath(); ctx.arc(x, y, 11, 0, 7); ctx.fill(); }); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 9, 0, 7); ctx.fill(); D.raw(ctx, function(){ var w = dk ? "#0d1421" : "#ffffff"; D.line(ctx, [[x - 4.5, y], [x + 4.5, y]], w, 2.4); if (v > 0) D.line(ctx, [[x, y - 4.5], [x, y + 4.5]], w, 2.4); }); ctx.restore(); }
      function borneD(x, v, t, col, gx){ var X = a.X(x), Y = D.clamp(a.Y(v), a.T + 6, a.B - 6); if (X < a.L - 1 || X > a.R + 1) return; D.line(ctx, [[X, yz], [X, Y]], col, 2, [4, 4]); M.dot(ctx, X, Y, col, 7); var up = v > 0, dab = Math.max(0, 40 - (a.X(B) - a.X(A))) / 2, xs = X + gx * 17; if (xs > a.R - 12 || xs < a.L + 12) xs = X - gx * 17; sgb(xs, D.clamp(Y + (up ? -13 : 13), a.T + 12, a.B - 12), v, col); D.T(ctx, t, D.clamp(X + (st.tr === null ? gx * dab : 0), a.L + 8, a.R - 8), yz + (up ? 1 : -1) * (!demo.on && n === 0 && ph === 0 ? 27 : 16), {s:16, w:800, c:M.VI, halo:HL, hw:5}); }
      if (tr === null || tr > st.a){ var A9 = tr === null ? A : st.a; borneD(A9, E.f(A9), "a", cs(fa), -1); } if (tr === null) borneD(B, E.f(B), "b", cs(fb), 1);
      if (tr === null && opp && ph > 0.02 && ph < 0.98){ var am = Math.min(M.u(ph, 0.02, 0.2), 1 - M.u(ph, 0.8, 0.98)); ctx.save(); ctx.globalAlpha = am; D.line(ctx, [[a.X(m), a.T], [a.X(m), a.B]], M.VI, 2, [6, 4]); if (isFinite(fm)){ var Xm = a.X(m), Xb = Xm + 24 > a.R ? Xm - 13 : Xm + 13; M.dot(ctx, Xm, D.clamp(a.Y(fm), a.T + 6, a.B - 6), cs(fm), 7); D.T(ctx, "m", Xb + (Xb > Xm ? -26 : 26), a.T + 15, {s:16, w:800, c:M.VI, halo:HL, hw:5}); sgb(Xb, a.T + 15, fm, cs(fm)); } ctx.restore(); }
      if (!demo.on && n === 0 && ph === 0) [A, B].forEach(function(x){ M.grabIn(ctx, a, a.X(x), yz, M.VI, st.T, "h"); });
      if (!demo.on && opp && ph === 0 && n > 0 && n < NM && a.X(B) - a.X(A) > 60) { D.line(ctx, [[a.X(m), a.T], [a.X(m), a.B]], M.VI, 1.6, [3, 5]); }
      if (!demo.on && opp && ph === 0 && n < NM && a.X(B) - a.X(A) > 118) [[(A + m) / 2, "cette moitié ?"], [(m + B) / 2, "ou celle-ci ?"]].forEach(function(q){ var ws = (a.X(B) - a.X(A)) / 2 - 8; if (D.tw(ctx, q[1], 13, 700) < ws) D.T(ctx, q[1], a.X(q[0]), a.B - 13, {s:13, w:700, c:M.VI, halo:HL}); });
      if (st.bad > 0) M.clip(ctx, a, function(){ D.raw(ctx, function(){ ctx.fillStyle = D.rgba(M.RD, 0.14 * Math.min(1, st.bad)); ctx.fillRect(a.L, a.T, a.R - a.L, a.B - a.T); }); });
      /* ---- le ruban des intervalles emboîtés, à l'échelle de départ ---- */
      var yr = y0 + hg + 8, hr = H - 10 - yr; D.card(ctx, 10, yr, W - 20, hr); var x0r = 74, wr = W - 24 - 82 - x0r, nr = 6, rh = 21, i0 = Math.max(0, nv - nr + 1);
      M.txt(ctx, ["intervalles emboîtés"], 24, yr + 17, 14.5, W * 0.5, {a:"left", c:D.INK}); M.txt(ctx, ["largeur (b − a)/2^{n}", "largeur"], W - 24, yr + 17, 14.5, W * 0.42, {a:"right", c:D.INK});
      if (st.tr === null && opp) for (i = i0; i <= nv; i++){ var y = yr + 38 + (i - i0) * rh, Q = L[i], last = i === nv, xa = x0r + (Q[0] - st.a) / W0 * wr, xb = x0r + (Q[1] - st.a) / W0 * wr; D.T(ctx, "n = " + i, 24, y, {s:14, w:last ? 800 : 600, c:last ? M.VI : D.MUT, a:"left"}); D.raw(ctx, function(){ D.rr(ctx, x0r, y - 5, wr, 10, 5); ctx.fillStyle = dk ? "rgba(150,180,230,.08)" : "rgba(19,35,58,.05)"; ctx.fill(); }); ctx.save(); ctx.globalAlpha = last ? 1 : 0.42; ctx.fillStyle = M.VI; var wb = Math.max(4, xb - xa); D.rr(ctx, Math.min(xa, x0r + wr - wb), y - 5, wb, 10, Math.min(5, wb / 2)); ctx.fill(); ctx.restore(); D.T(ctx, larg(W0 / Math.pow(2, i)), W - 24, y, {s:14, w:last ? 800 : 600, c:last ? D.INK : D.MUT, a:"right"}); }
      else M.txt(ctx, [opp ? "on coupera l’intervalle en deux" : "il faut deux signes opposés pour commencer", "deux signes opposés d’abord"], W / 2, yr + 80, 15, W - 60, {w:700, c:D.MUT});
      /* ---- lectures ---- */
      ro.set(0, st.tr !== null ? "—" : "[" + borne(I0[0], -1) + " ; " + borne(I0[1], 1) + "]"); ro.set(1, st.tr !== null ? "—" : M.htm(larg(w))); ro.set(2, st.tr !== null ? "—" : sg(E.f(I0[0])) + " | " + sg(fm) + " | " + sg(E.f(I0[1]))); ro.set(3, n + " · " + st.err);
      var need = Math.ceil(Math.log(W0 / 1e-3) / Math.LN2 - 1e-9); note(!opp ? "Les deux bornes ont le même signe : il peut y avoir zéro, une ou plusieurs racines, le théorème ne permet pas de le dire. Glisse a ou b." : !E.cont ? (E.pole != null ? "1/x n’est pas définie en 0, donc pas continue sur [a ; b]. La dichotomie se resserre autour de 0, où |f(x)| devient énorme : ce n’est pas une racine." : "S n’est pas continue à 11 h 18 : elle passe de −20 € à 50 € d’un coup. La dichotomie repère le changement de signe, pas un zéro.") : (fs.value === "temp" ? "Ce matin-là, T est strictement croissante : elle ne vaut 0 °C qu’une seule fois. " : "Ici f est strictement monotone entre les bornes de départ : la racine est unique. ") + (E.h ? "Pour une largeur d’une minute au plus : 2ⁿ ≥ 60 × " + M.n(W0, 2) + ", donc n = " + Math.ceil(Math.log(60 * W0) / Math.LN2 - 1e-9) + " étapes." : "Pour une largeur d’au plus 0,001 : n = " + need + " étapes."), !opp || !E.cont ? "warn" : "ok");
    }
    neuf(); function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.2); st.T += dt; if (demo.on) demo.step(dt); else { if (st.bad > 0) st.bad = Math.max(0, st.bad - dt); if (st.N < st.Nt){ var v = st.Nt - st.N > 1.2 ? 3.2 : 0.95; st.N = Math.min(st.Nt, st.N + dt * v); } } paint(); }).play();
  }
});
})();
