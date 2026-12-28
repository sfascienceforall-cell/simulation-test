/* aides de dessin (vague 7) */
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
/* MB35 : aides de dessin des chapitres 3, 4 et 5 de maths BA1 (vague 7, 28/12/2026) : textes avec vrais exposants, formules (fractions, racines, limites, intégrales), repère, courbes, démo ; même bloc dans les trois fichiers, le premier chargé sert */
window.MB35 = window.MB35 || (function(){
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
    if (it.t != null){ var q = it.k ? s * it.k : s, tw = D.tw(ctx, it.t, q, w); return {w:tw, u:q * 0.5, d:q * 0.42, f:function(x, y, c, h){ D.T(ctx, it.t, x, y, {s:q, w:w, a:"left", c:it.c || c, halo:h}); }}; }
    if (it.n){ var ss = Math.max(MIN, s * 0.8), A = M.lay(ctx, it.n, ss, w), B = M.lay(ctx, it.d, ss, w), W = Math.max(A.w, B.w) + s * 0.3, g = s * 0.14;
      return {w:W + s * 0.12, u:A.u + A.d + g, d:B.u + B.d + g, f:function(x, y, c, h){ A.f(x + s * 0.06 + (W - A.w) / 2, y - g - A.d, it.c || c, h); B.f(x + s * 0.06 + (W - B.w) / 2, y + g + B.u, it.c || c, h); if (h) D.raw(ctx, function(){ D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], h, 5); }); D.line(ctx, [[x + s * 0.06, y], [x + s * 0.06 + W, y]], it.c || c || D.INK, Math.max(1.4, s * 0.075)); }}; }
    if (it.r){ var R = M.lay(ctx, it.r, s, w), k = s * 0.5 + (it.i ? s * 0.12 : 0), tp = R.u + s * 0.1; return {w:k + R.w + s * 0.12, u:tp + s * 0.05, d:Math.max(R.d, s * 0.4), f:function(x, y, c, h){ var P = [[x + k - s * 0.46, y + s * 0.08], [x + k - s * 0.34, y - s * 0.02], [x + k - s * 0.2, y + s * 0.42], [x + k - s * 0.02, y - tp], [x + k + R.w + s * 0.08, y - tp]]; if (h) D.raw(ctx, function(){ D.line(ctx, P, h, 5); }); R.f(x + k + s * 0.02, y, it.c || c, h); D.line(ctx, P, it.c || c || D.INK, Math.max(1.4, s * 0.075)); if (it.i) D.T(ctx, it.i, x + s * 0.02, y - s * 0.3, {s:s * 0.58, w:w, a:"left", c:it.c || c}); }}; }
    if (it.l){ var sl = Math.max(MIN, s * 0.6), a = D.tw(ctx, "lim", s, w), b = D.tw(ctx, it.l, sl, w), z = Math.max(a, b); return {w:z + s * 0.3, u:s * 0.5, d:s * 0.42 + sl * 0.95, f:function(x, y, c, h){ D.T(ctx, "lim", x + z / 2, y, {s:s, w:w, c:it.c || c, halo:h}); D.T(ctx, it.l, x + z / 2, y + s * 0.42 + sl * 0.45, {s:sl, w:w, c:it.c || c, halo:h}); }}; }
    /* intégrale dessinée : {I:1, a:"a", b:"b"} (bornes facultatives) */
    if (it.I){ var sb = Math.max(12, s * 0.62), wb = Math.max(it.a != null ? D.tw(ctx, it.a, sb, w) : 0, it.b != null ? D.tw(ctx, it.b, sb, w) + s * 0.16 : 0), bn = it.a != null || it.b != null; return {w:s * 0.62 + wb + s * 0.12, u:s * (bn ? 0.92 : 0.8), d:s * (bn ? 0.92 : 0.8), f:function(x, y, c, h){ var X0 = x + s * 0.3, z = s * 0.82; function tr(col, lw){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X0 + s * 0.3, y - z * 0.86); ctx.bezierCurveTo(X0 + s * 0.24, y - z * 1.06, X0 + s * 0.08, y - z * 1.02, X0 + s * 0.05, y - z * 0.6); ctx.lineTo(X0 - s * 0.05, y + z * 0.6); ctx.bezierCurveTo(X0 - s * 0.08, y + z * 1.02, X0 - s * 0.24, y + z * 1.06, X0 - s * 0.3, y + z * 0.86); ctx.stroke(); ctx.restore(); }
      if (h) D.raw(ctx, function(){ tr(h, 6); }); tr(it.c || c || D.INK, Math.max(1.6, s * 0.1)); if (it.b != null) D.T(ctx, it.b, x + s * 0.66, y - s * 0.62, {s:sb, w:w, a:"left", c:it.bc || it.c || c, halo:h}); if (it.a != null) D.T(ctx, it.a, x + s * 0.48, y + s * 0.66, {s:sb, w:w, a:"left", c:it.ac || it.c || c, halo:h}); }}; }
    if (it.hl){ var H = M.lay(ctx, it.hl, s, w), p = s * 0.13; return {w:H.w + 2 * p, u:H.u + 3, d:H.d + 3, f:function(x, y, c){ var on = it.on; if (on){ D.raw(ctx, function(){ D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.fillStyle = D.rgba(it.c, D.dk(ctx) ? 0.55 : 0.16); ctx.fill(); }); ctx.strokeStyle = it.c; ctx.lineWidth = 1.6; D.rr(ctx, x, y - s * 0.66, H.w + 2 * p, s * 1.3, 5); ctx.stroke(); } H.f(x + p, y, D.dk(ctx) && on ? "#0f1b2d" : it.c); }}; }
    return {w:0, u:0, d:0, f:function(){}};
  }
  M.lay = function(ctx, L, s, w){ w = w || 800; var A = arr(L).map(function(it){ return atom(ctx, it, s, w); }), o = {w:0, u:0, d:0}; A.forEach(function(a){ o.w += a.w; o.u = Math.max(o.u, a.u); o.d = Math.max(o.d, a.d); }); o.f = function(x, y, c, h){ A.forEach(function(a){ a.f(x, y, c, h); x += a.w; }); }; return o; };
  /* o = {a, c, mw largeur maximale, halo, w} ; renvoie la mise en page (w, u, d) */
  M.F = function(ctx, L, x, y, s, o){ o = o || {}; var q = M.lay(ctx, L, s, o.w); while (o.mw && s > MIN && q.w > o.mw){ s -= 0.5; q = M.lay(ctx, L, s, o.w); } q.f(o.a === "left" ? x : o.a === "right" ? x - q.w : x - q.w / 2, y, o.c || D.INK, o.halo); q.s = s; return q; };
  /* ---- nombres ---- */
  M.nf = function(v, d){ var s = Math.abs(v).toFixed(d); return (v < 0 && +s !== 0 ? "−" : "") + s.replace(".", ","); };
  M.n = function(v, d){ var s = M.nf(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };   /* sans zéros inutiles */
  M.ex = function(v, d){ var r = +v.toFixed(d); return Math.abs(v - r) < (r ? Math.min(1e-9, 1e-3 * Math.pow(10, -d)) : 2e-15); };   /* 1,2·10⁻¹⁴ n’est pas 0 ; cos(π/2) calculé, si */    /* l'écriture à d décimales est-elle exacte ? */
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
  M.head = function(ctx, W, big, small, chip, o){ o = o || {}; var big0 = W >= 420, hh = big0 ? 82 : 74, fr = (big && big.alt ? big.alt[0] : big).some(function(z){ return z && (z.n || z.I); }), s0 = fr ? 22 : W < 420 ? 23 : 27, cs = W < 420 ? 12.5 : 13.5, cw = chip ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0, B = big && big.alt ? big.alt : [big], q, s, i;
    D.card(ctx, 10, 10, W - 20, hh);
    for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > 19 && q.w + cw > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w + cw <= W - 46) break; }
    if (q.w + cw > W - 46){ cw = 0; for (i = 0; i < B.length; i++){ s = s0; q = M.lay(ctx, B[i], s); while (s > (i < B.length - 1 ? 19 : 15) && q.w > W - 46){ s -= 0.5; q = M.lay(ctx, B[i], s); } if (q.w <= W - 46) break; } }   /* la pastille saute la première */
    q.f(23, 10 + hh * (big0 ? 0.375 : fr ? 0.35 : 0.37), o.c || D.INK); if (cw) D.tag(ctx, chip.t, W - 21, 10 + hh * 0.35, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    M.txt(ctx, small, 23, 10 + hh * 0.785, W < 420 ? 14 : 15.5, W - 46, {a:"left", w:700, c:o.sc || D.INK}); return 10 + hh + 8; };
  /* titres d'une démo : L = [[début, grand, petit, pastille], …] : le dernier titre commencé au temps t ; texte fixe, jamais de nombre qui défile */
  M.titre = function(t, L){ var h = null; L.forEach(function(z){ if (t >= z[0]) h = z[1] ? [z[1], z[2], z[3]] : null; }); return h; };
  /* obstacles d'un dessin (courbes, droites, points, textes déjà posés), pour qu'aucune étiquette ne tombe dessus */
  M.obs = function(){ var o = {S:[], B:[]};
    o.l = function(x0, y0, x1, y1, r){ o.S.push([x0, y0, x1, y1, r == null ? 2.5 : r]); return o; };
    o.c = function(a, f, x0, x1, r, n){ x0 = Math.max(x0, a.x0); x1 = Math.min(x1, a.x1); if (!(x1 > x0)) return o; n = n || 130; var i, X, Y, on = false, px, py; for (i = 0; i <= n; i++){ X = x0 + (x1 - x0) * i / n; Y = f(X); if (!isFinite(Y)){ on = false; continue; } X = a.X(X); Y = D.clamp(a.Y(Y), a.T - 60, a.B + 60); if (on && !((py < a.T - 8 && Y < a.T - 8) || (py > a.B + 8 && Y > a.B + 8))) o.l(px, py, X, Y, r); on = true; px = X; py = Y; } return o; };
    o.p = function(x, y, r){ o.B.push([x - r, y - r, x + r, y + r]); return o; }; o.b = function(b){ if (b) o.B.push(b); return o; }; return o; };
  function coupe(s, b){ var r = s[4], x0 = b[0] - r, y0 = b[1] - r, x1 = b[2] + r, y1 = b[3] + r, dx = s[2] - s[0], dy = s[3] - s[1], t0 = 0, t1 = 1, P = [-dx, dx, -dy, dy], Q = [s[0] - x0, x1 - s[0], s[1] - y0, y1 - s[1]], i, u; for (i = 0; i < 4; i++){ if (Math.abs(P[i]) < 1e-9){ if (Q[i] < 0) return 0; } else { u = Q[i] / P[i]; if (P[i] < 0) t0 = Math.max(t0, u); else t1 = Math.min(t1, u); if (t0 > t1) return 0; } } return (t1 - t0) * Math.hypot(dx, dy) + 0.5; }
  M.cout = function(b, o){ var c = 0; o.S.forEach(function(s){ c += coupe(s, b); }); o.B.forEach(function(z){ var ox = Math.min(b[2], z[2]) - Math.max(b[0], z[0]), oy = Math.min(b[3], z[3]) - Math.max(b[1], z[1]); if (ox > 0 && oy > 0) c += 8 + ox * oy / 4; }); return c; };
  /* étiquette posée à la première place libre ; C = [[x, y, alignement, texte?], …] de la meilleure à la moins bonne ; q.pt = [x, y] : point nommé, q.max : distance maximale à ce point, q.cote = −1 ou 1 : côté imposé (paires a et b) ; mem garde la place d'une image à l'autre ; a = cadre à respecter */
  M.lab = function(ctx, mem, key, t, C, o, a, q){ var s = q.s || 15, w = q.w || 800, best = null, bc = 1e9, i, k, z, tt, L, x0, b, c, ord = [], prev = mem[key]; for (i = 0; i < C.length; i++) ord.push(i); if (prev != null && prev < C.length) ord.unshift(prev);
    for (k = 0; k < ord.length; k++){ z = C[ord[k]]; tt = z[3] || t; L = D.tw(ctx, tt, s, w); x0 = z[2] === "left" ? z[0] : z[2] === "right" ? z[0] - L : z[0] - L / 2; if (q.glisse && a) x0 = D.clamp(x0, a.L + 5, a.R - 5 - L); b = [x0, z[1] - s * 0.46, x0 + L, z[1] + s * 0.4]; if (q.pt){ if (q.cote < 0 && b[2] > q.pt[0] || q.cote > 0 && b[0] < q.pt[0]) continue; if (q.max && Math.hypot(Math.max(b[0] - q.pt[0], 0, q.pt[0] - b[2]), Math.max(b[1] - q.pt[1], 0, q.pt[1] - b[3])) > q.max) continue; } c = M.cout(b, o); if (a) c += 40 * (Math.max(0, a.L + 3 - b[0]) + Math.max(0, b[2] - a.R + 3) + Math.max(0, a.T + 2 - b[1]) + Math.max(0, b[3] - a.B + 2)); if (c < bc - 1e-9){ bc = c; best = [tt, x0, z[1], b, ord[k]]; } if (c === 0) break; }
    if (!best || bc > 0 && q.seul) return null; mem[key] = best[4]; var ga = ctx.globalAlpha; if (q.al != null) ctx.globalAlpha = ga * q.al; if (!q.muet) D.T(ctx, best[0], best[1], best[2], {s:s, w:w, c:q.c, a:"left", halo:q.halo === undefined ? M.halo(ctx) : q.halo, hw:q.hw || 5}); ctx.globalAlpha = ga; var mg = q.marge || 0, m2 = q.mv || 0, bq = best[3]; o.B.push([bq[0] - mg, bq[1] - m2, bq[2] + mg, bq[3] + m2]); return bq; };
  /* places de repli : autour d'un point (de plus en plus loin), ou le long des bords et de l'axe vertical (abscisse xv à l'écran) */
  M.ring = function(X, Y, DX, DY){ var R = []; DY.forEach(function(v){ DX.forEach(function(u){ R.push([X + u, Y + v, u < 0 ? "right" : "left"]); }); }); return R; };
  M.coins = function(a, xv){ var R = []; [a.T + 16, a.B - 14, a.T + 38, a.B - 36, a.T + 60, a.B - 58].forEach(function(y){ R.push([a.L + 10, y, "left"], [a.R - 10, y, "right"]); if (xv > a.L + 20 && xv < a.R - 20) R.push([xv + 9, y, "left"], [xv - 9, y, "right"]); }); return R; };
  M.dotline = function(ctx, x0, y0, x1, y1, col, w, dash){ D.line(ctx, [[x0, y0], [x1, y1]], col, w || 1.6, dash || [5, 4]); };
  /* ---- repère : graduations hors du cadre (jamais sous une courbe), axes par l'origine s'ils sont visibles ---- */
  M.step = function(r){ var d = Math.pow(10, Math.floor(Math.log10(r) + 1e-9)), m = r / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  M.ticks = function(a, b, st){ var T = [], i = Math.ceil(a / st - 1e-6), n = 0; for (; i * st <= b + st * 1e-6 && n < 400; i++, n++) T.push(i ? +(i * st).toPrecision(12) : 0); return T; };
  M.tk = function(v, d){ return !v ? "0" : Math.abs(v) >= 1000 ? (v < 0 ? "−" : "") + M.th(Math.abs(v)) : M.nf(v, d); };
  M.dec = function(st){ return Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); };
  M.axes = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B, x0:o.x0, x1:o.x1, y0:o.y0, y1:o.y1}, s = o.s || 13;
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    var sx = o.sx || M.step((o.x1 - o.x0) * (o.px || 44) / (R - L)), sy = o.sy || M.step((o.y1 - o.y0) * (o.py || 40) / (B - T)), xt = o.xt || M.ticks(o.x0, o.x1, sx).map(function(v){ return [v, M.tk(v, M.dec(sx))]; }), yt = o.yt || M.ticks(o.y0, o.y1, sy).map(function(v){ return [v, M.tk(v, M.dec(sy))]; });
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "#fbfcfe"; ctx.fillRect(L, T, R - L, B - T); ctx.strokeStyle = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); xt.forEach(function(t){ var p = Math.round(a.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); }); yt.forEach(function(t){ var p = Math.round(a.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
      ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.18)"; ctx.strokeRect(L + 0.5, T + 0.5, R - L - 1, B - T - 1); });
    var ax = dk ? "#8a97aa" : "#7a8696"; D.raw(ctx, function(){ if (o.y0 < 0 && o.y1 > 0) D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], ax, 1.6); var zx = o.zx || 0; if (o.x0 < zx && o.x1 > zx) D.line(ctx, [[a.X(zx), T], [a.X(zx), B]], ax, 1.6); });
    /* étiquettes : on en saute si elles se touchent, en gardant le zéro */
    var xe = o.xl ? R + 4 - D.tw(ctx, o.xl, s + 1, 800) - 6 : R + 14, last = -1e9, wm = 0; xt.forEach(function(t){ wm = Math.max(wm, D.tw(ctx, t[1] || "", s, 600)); }); var gp = xt.length > 1 ? a.X(xt[1][0]) - a.X(xt[0][0]) : 1e9, ke = o.ke || Math.max(1, Math.ceil((wm + 9) / gp)), i0 = 0; xt.forEach(function(t, i){ if (t[0] === 0) i0 = i; });
    if (o.nx !== false) xt.forEach(function(t, i){ if (!t[1] || (i - i0) % ke) return; var w = D.tw(ctx, t[1], s, 600), x = a.X(t[0]); if (x - w / 2 < last + 6 || x + w / 2 > xe || x - w / 2 < 12) return; last = x + w / 2; D.T(ctx, t[1], x, B + 13, {s:s, w:600, c:t[2] || D.MUT}); });
    if (o.xl) D.T(ctx, o.xl, R + 4, B + 13, {s:s + 1, w:800, c:o.xc || D.INK, a:"right"});
    var ly = 1e9, ky = 1; if (o.ny !== false) yt.forEach(function(t){ if (!t[1]) return; var y = a.Y(t[0]); if (y > ly - s - 3 || (o.yl && y < T + 20)) return; ly = y; D.T(ctx, t[1], L - (o.tg || 6), y, {s:s, w:600, c:t[2] || D.MUT, a:"right"}); });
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
  /* jeton : pastille pleine avec une valeur */
  M.pillW = function(ctx, t, s){ return Math.max((s || 15) * 2, D.tw(ctx, t, s || 15, 800) + 18); };
  M.pill = function(ctx, t, x, y, col, s, al){ s = s || 15; var w = M.pillW(ctx, t, s), h = s * 1.85, dk = D.dk(ctx), q = dk ? D.nhex(col) : col; if (al != null && al <= 0.01) return w; ctx.save(); if (al != null) ctx.globalAlpha *= al; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.28)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 2; D.rr(ctx, x - w / 2, y - h / 2, w, h, h / 2); ctx.fillStyle = D.lin(ctx, 0, y - h / 2, 0, y + h / 2, [[0, D.shade(q, 0.18)], [1, D.shade(q, -0.08)]]); ctx.fill(); ctx.restore(); }); D.T(ctx, t, x, y + 0.5, {s:s, w:800, c:dk ? "#0d1421" : "#ffffff", raw:true}); ctx.restore(); return w; };
  /* coche ou croix dessinées */
  M.mark = function(ctx, x, y, r, ok, col){ col = col || (ok ? M.GR : M.RD); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); D.raw(ctx, function(){ var c = D.dk(ctx) ? "#0d1421" : "#ffffff"; if (ok) D.line(ctx, [[x - r * 0.45, y + r * 0.02], [x - r * 0.12, y + r * 0.38], [x + r * 0.48, y - r * 0.34]], c, r * 0.24); else { D.line(ctx, [[x - r * 0.36, y - r * 0.36], [x + r * 0.36, y + r * 0.36]], c, r * 0.24); D.line(ctx, [[x + r * 0.36, y - r * 0.36], [x - r * 0.36, y + r * 0.36]], c, r * 0.24); } }); };
  /* poignée dont l’anneau et les flèches restent dans le cadre du repère */
  M.grabIn = function(ctx, a, x, y, col, T, ax){ ctx.save(); ctx.beginPath(); ctx.rect(a.L, a.T, a.R - a.L, a.B - a.T); ctx.clip(); M.grab(ctx, x, y, col, T, ax); ctx.restore(); M.dot(ctx, x, y, col, 8); };
  /* aire entre y = f(x) et y = g(x) (0 par défaut), de x0 à x1 */
  M.area = function(ctx, a, f, g, x0, x1, fill, n){ if (!(x1 > x0)) return; n = n || Math.max(24, Math.round((a.X(x1) - a.X(x0)) / 2)); var i, x, H = a.B - a.T; function py(v){ return D.clamp(a.Y(v), a.T - 2 * H, a.B + 2 * H); } M.clip(ctx, a, function(){ ctx.fillStyle = fill; ctx.beginPath(); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), py(f(x))); } for (i = n; i >= 0; i--){ x = x0 + (x1 - x0) * i / n; ctx.lineTo(a.X(x), g ? py(g(x)) : a.Y(0)); } ctx.closePath(); ctx.fill(); }); };
  /* arrondis « vers zéro » : une borne annoncée est vraiment tenue */
  M.fl = function(v, d){ var q = Math.pow(10, d); return (v < 0 ? -1 : 1) * Math.floor(Math.abs(v) * q + 1e-9) / q; };
  M.near = function(p, x, y, r){ return Math.hypot(p.x - x, p.y - y) < (r || 24); };
  M.inBox = function(p, b, m){ m = m || 0; return !!b && p.x >= b[0] - m && p.x <= b[2] + m && p.y >= b[1] - m && p.y <= b[3] + m; };
  M.show = function(o, on){ var e = o && (o.el || o); while (e && !(e.classList && e.classList.contains("ctl"))) e = e.parentNode; if (e){ var v = on ? "" : "none"; if (e.style.display !== v) e.style.display = v; } };
  M.last = function(k){ return k.ctrl.lastElementChild; };
  M.range = function(s, a, b){ s.el.min = a; s.el.max = b; if (s.value < a || s.value > b) s.set(D.clamp(s.value, a, b)); else s.set(s.value); };
  return M;
})();
(function(){
var P = SFA.draw.palette, F = SFA.fmt, D = SFA.draw, PI = Math.PI;
function simpson(f, a, b, n){ n = n || 600; if (n % 2) n++; var h = (b - a) / n, s = f(a) + f(b); for (var i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
function dd(f, x, h){ h = h || 1e-5; return (f(x + h) - f(x - h)) / (2 * h); }
function cl(x, a, b){ return Math.max(a, Math.min(b, x)); }
function lab(c, s, x, y, col, size, al, bg){ D.text(c, s, x, y, {color: col || P.ink, size: size || 13, align: al || "center", math: true, weight: 600, bg: bg}); }
function pt(c, ax, x, y, col, r){ var ctx = c.ctx, X = ax.X(x), Y = ax.Y(y); ctx.beginPath(); ctx.arc(X, Y, (r || 5) + 2, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.beginPath(); ctx.arc(X, Y, r || 5, 0, 7); ctx.fillStyle = col; ctx.fill(); }
function vl(c, ax, x, col, dash, w){ D.line(c, ax.X(x), ax.T, ax.X(x), ax.B, col, w || 1.5, dash || [5, 4]); }
function hl(c, ax, y, col, dash, w){ D.line(c, ax.L, ax.Y(y), ax.R, ax.Y(y), col, w || 1.5, dash || [5, 4]); }
function curve(c, ax, fx, fy, t0, t1, col, w, dash, n){ var ctx = c.ctx; n = n || 500; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 2, ax.R - ax.L, ax.B - ax.T + 4); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; if (dash) ctx.setLineDash(dash); ctx.beginPath(); var st = false; for (var i = 0; i <= n; i++){ var t = t0 + (t1 - t0) * i / n, x = fx(t), y = fy(t); if (!isFinite(x) || !isFinite(y)){ st = false; continue; } if (!st){ ctx.moveTo(ax.X(x), ax.Y(y)); st = true; } else ctx.lineTo(ax.X(x), ax.Y(y)); } ctx.stroke(); ctx.restore(); }
function fillArea(c, ax, f, g, a, b, col){ var ctx = c.ctx, n = 240; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); ctx.fillStyle = col; ctx.beginPath(); for (var i = 0; i <= n; i++){ var x = a + (b - a) * i / n; ctx.lineTo(ax.X(x), ax.Y(f(x))); } for (i = n; i >= 0; i--){ x = a + (b - a) * i / n; ctx.lineTo(ax.X(x), ax.Y(g(x))); } ctx.closePath(); ctx.fill(); ctx.restore(); }
/* ---- aides de la refonte (novembre 2026) : dessin et graphe côte à côte (empilés sur téléphone), repère dans une boîte, poignées ---- */
function lay2(c, wide, tall){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? tall : wide; r0(); }; c.resize(); }
function split2(c, f, g){ var W = c.W, H = c.H; if (W < 560){ var h = Math.round(H * (g || f)); return [{x:0, y:0, w:W, h:h}, {x:0, y:h, w:W, h:H - h}]; } var w = Math.round(W * f); return [{x:0, y:0, w:w, h:H}, {x:w, y:0, w:W - w, h:H}]; }
function axIn(c, b, o){ var q = {}, key; for (key in o) q[key] = o[key]; q.l = b.x + (o.l || 46); q.r = c.W - b.x - b.w + (o.r || 14); q.t = b.y + (o.t || 16); q.b = c.H - b.y - b.h + (o.b || 34); return D.axes(c, q); }
function rnd(seed){ var s = seed >>> 0; return function(){ s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function hnd(c, x, y, col, txt){ if (!isFinite(x) || !isFinite(y)) return; var ctx = c.ctx; D.glow(c, x, y, 20, col, 0.3); ctx.save(); ctx.setLineDash([3, 3]); ctx.strokeStyle = col; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.stroke(); ctx.restore(); D.dot(c, x, y, 7, col); if (txt) D.text(c, txt, x + 15, y - 15, {size:10.5, color:col, align:"left", weight:700, halo:true}); }
function frame(c, b, title, col){ D.panel(c, b.x + 4, b.y + 4, b.w - 8, b.h - 8, {shadow:false, fill:"rgba(248,250,252,.9)", title:title, titleColor:col}); }
/* repère dans une boîte avec graduations choisies : o.xt / o.yt = [[valeur, "texte"], …] */
function axBox(c, b, o){
  var L = b.x + (o.l || 40), R = b.x + b.w - (o.r || 12), T = b.y + (o.t || 14), B = b.y + b.h - (o.b || 28), ctx = c.ctx;
  var ax = {x0: o.x0, x1: o.x1, y0: o.y0, y1: o.y1, L: L, R: R, T: T, B: B};
  ax.X = function(x){ return L + (x - o.x0) / (o.x1 - o.x0) * (R - L); }; ax.Y = function(y){ return B - (y - o.y0) / (o.y1 - o.y0) * (B - T); };
  ax.ix = function(px){ return o.x0 + (px - L) / (R - L) * (o.x1 - o.x0); }; ax.iy = function(py){ return o.y0 + (B - py) / (B - T) * (o.y1 - o.y0); };
  var y0p = (!o.xb && o.y0 <= 0 && o.y1 >= 0) ? ax.Y(0) : B, x0p = (o.x0 <= 0 && o.x1 >= 0) ? ax.X(0) : L;
  ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = "#eef1f5"; ctx.beginPath();
  (o.xt || []).forEach(function(t){ var p = Math.round(ax.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); });
  (o.yt || []).forEach(function(t){ var p = Math.round(ax.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
  ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.25; ctx.beginPath(); ctx.moveTo(L, y0p); ctx.lineTo(R, y0p); ctx.moveTo(x0p, T); ctx.lineTo(x0p, B); ctx.stroke();
  ctx.font = "600 10.5px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#7b8694"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  (o.xt || []).forEach(function(t){ if (t[1]) ctx.fillText(t[1], ax.X(t[0]), Math.min(B, y0p) + 5); });
  ctx.textAlign = "right"; ctx.textBaseline = "middle"; (o.yt || []).forEach(function(t){ if (t[1]) ctx.fillText(t[1], x0p - 5, ax.Y(t[0])); });
  ctx.font = "700 11px Mulish, system-ui, sans-serif"; ctx.fillStyle = "#2c3a4e";
  if (o.xl){ ctx.textAlign = "right"; ctx.textBaseline = "bottom"; ctx.fillText(o.xl, R, y0p - 4); }
  if (o.yl){ ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(o.yl, x0p + 6, T); }
  ctx.restore(); return ax;
}
/* Mathématiques BA1 · chapitre 3 : dérivées et applications */
(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 1 ---- sécante → tangente (refonte vague 7, 28/12/2026) : B glisse vers A, la sécante bascule, la loupe grossit d'autant ; |x| garde son coin ---- */
var TS = {
  x2:   {o:"x²", n:"x²", f:function(x){ return x * x; }, d:function(x){ return 2 * x; }, a:1, ar:[-1.2, 2], dom:[-1.5, 2.6], w:[-1.7, 2.8, -1.3, 7.1]},
  x3:   {o:"x³ − x", n:"x³ − x", f:function(x){ return x * x * x - x; }, d:function(x){ return 3 * x * x - 1; }, a:1, ar:[-1.4, 1.5], dom:[-1.6, 1.9], w:[-1.8, 2.1, -3.2, 5.4]},
  sin:  {o:"sin x", n:"sin x", f:Math.sin, d:Math.cos, a:0, ar:[-3, 3], dom:[-3.3, 3.3], w:[-3.5, 3.5, -1.7, 1.7]},
  exp:  {o:"eˣ", n:"eˣ", f:Math.exp, d:Math.exp, a:0, ar:[-2, 1.3], dom:[-2.6, 1.9], w:[-2.8, 2.1, -1.2, 7.2]},
  sqrt: {o:"√x", n:"√x", f:function(x){ return x < 0 ? NaN : Math.sqrt(x); }, d:function(x){ return x > 0 ? 0.5 / Math.sqrt(x) : NaN; }, a:1, ar:[0, 4], dom:[0, 4.8], w:[-0.6, 5, -0.6, 2.7]},
  abs:  {o:"|x| (le cas qui casse)", n:"|x|", f:Math.abs, d:function(x){ return x > 0 ? 1 : x < 0 ? -1 : NaN; }, a:0, ar:[-2, 2], dom:[-2.4, 2.4], w:[-2.6, 2.6, -0.9, 2.9], mid:1}
};
SFA.sim({
  id: "um-c03-tangente-secante", ch: "c03", tag: "Dérivée = pente de la tangente",
  titre: "De la sécante à la tangente : la dérivée comme limite",
  resume: "Un second point glisse vers le premier : la sécante bascule et devient la tangente, son taux Δy/Δx converge vers f′(a). Une loupe grossit en même temps : la courbe y devient une droite. Sauf pour |x| en 0.",
  but: "Glisse B vers A sur la courbe (ou règle l'écart h) et regarde la pente Δy/Δx. Fais-le par la droite, puis par la gauche : les deux limites doivent être égales. Ensuite, essaie |x| en 0.",
  aRetenir: "f′(a) = lim<sub>h→0</sub> [f(a + h) − f(a)]/h. La tangente en a a pour équation y = f(a) + f′(a)(x − a). f est dérivable en a si cette limite existe et est finie : les limites à gauche et à droite sont alors égales.",
  piege: "Continue ne veut pas dire dérivable : |x| est continue en 0 mais les pentes valent −1 à gauche et +1 à droite (point anguleux). Et √x en 0 a une tangente verticale : la pente tend vers +∞, donc pas de dérivée.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, drag:null, hd:null, run:false, seen:null, tan:0, lab:{}}, G = {}, tick = M.clock(), GA = [1.5, 1, 0.7, 0.45, 0.28, 0.16], CD = M.AM, CG = M.VI;
    var fs = k.select("Fonction", Object.keys(TS).map(function(q){ return [q, TS[q].o]; }), "x2", function(){ stop(); neuf(); });
    var sa = k.slider("Abscisse a du point A", -1.2, 2, 0.05, 1, "", function(){ stop(); raz(); });
    var sd = k.seg("Second point B", [["d", "à droite"], ["g", "à gauche"], ["2", "des deux côtés"]], "d", stop);
    var se = k.slider("Écart |h| = 10<sup>−e</sup>, avec e =", -0.2, 4, 0.05, -0.2, "", stop);
    k.button("Rapprocher B de A", function(){ stop(); if (se.value >= 3.9) se.set(-0.2); st.run = true; }, true);
    var demo = M.demo(k, [{d:16.4, f:acte1}, {d:9.6, f:acte2}], function(){ st.run = false; st.tan = 0; st.lab = {}; });
    var ro = k.readouts(["Écart h", "Pente à gauche (h < 0)", "Pente à droite (h > 0)", "f′(a)"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; } }
    function raz(){ st.seen = {g:9, d:9}; st.tan = 0; }
    function neuf(){ var E = TS[fs.value]; M.range(sa, E.ar[0], E.ar[1]); sa.set(E.a); se.set(-0.2); raz(); }
    raz();
    function pas(e){ return +Math.pow(10, -e).toPrecision(2); }
    function ecart(E, a, e, s){ var m = s > 0 ? E.dom[1] - a : a - E.dom[0], h = pas(e); return m < 0.02 ? null : h <= m ? h : Math.floor(m * 100 + 1e-9) / 100; }
    function dg(h){ return h >= 0.95 ? 2 : h >= 0.095 ? 3 : h >= 0.0095 ? 4 : 5; }
    function taux(E, a, h){ return (E.f(a + h) - E.f(a)) / h; }
    /* limites du taux à gauche et à droite */
    function lims(E, a){ if (fs.value === "abs" && Math.abs(a) < 1e-9) return [-1, 1]; if (fs.value === "sqrt" && a < 1e-9) return [NaN, Infinity]; var d = E.d(a); return [d, d]; }
    function pose(f, sd1, e){ if (fs.value !== f){ fs.set(f); var E = TS[f]; sa.el.min = E.ar[0]; sa.el.max = E.ar[1]; sa.set(E.a); raz(); } else if (Math.abs(sa.value - TS[f].a) > 1e-9){ sa.set(TS[f].a); raz(); } sd.set(sd1); se.set(e); }
    /* démo : B s'arrête sur h = 1, 0,1, 0,01, 0,001 ; chaque titre attend que B soit arrivé */
    function q2(n, d){ return {n:[n], d:[d]}; } var DD = q2("Δy", "Δx");
    var A1 = [[0, ["Quelle pente en un seul point ?"], ["il faut deux points : A et B"]], [1.5, [DD, " = ", q2("3", "1"), " = ", {t:"3", c:CD}], ["h = 1 : c’est la pente de la sécante", "h = 1 : pente de la sécante"]], [3.3, [DD, " = ", q2("0,21", "0,1"), " = ", {t:"2,1", c:CD}], ["h = 0,1 : B se rapproche, la sécante bascule", "h = 0,1 : la sécante bascule"]], [4.8, ["pente = ", {t:"2,01", c:CD}], ["h = 0,01 : B est presque sur A"]], [6, ["pente = ", {t:"2,001", c:CD}], ["h = 0,001 : dans la loupe, la courbe semble droite", "h = 0,001 : regarde la loupe"]],
      [7.3, ["À droite, la pente tend vers ", {t:"2", c:CD}], ["et si B arrive par la gauche ?"]], [8.7, [{t:"Par la gauche", c:CG}, " maintenant"], ["h < 0 : vers quelle pente ?"]], [11.2, ["f′(1) = ", {t:"2", c:M.GR}], ["même limite des deux côtés : la sécante tend vers la tangente", "même limite à gauche et à droite"], {t:"tangente", c:M.GR}], [13.8, [q2("(1 + h)² − 1", "h"), " = 2 + h → ", {t:"2", c:M.GR}], ["le calcul, pour tout h ≠ 0 : quand h → 0, il reste 2", "le calcul, pour tout h ≠ 0"]]];
    var A2 = [[0, ["Et la pente de |x| en 0 ?"], ["un point de chaque côté"]], [1.4, ["pentes : ", {t:"−1", c:CG}, " et ", {t:"1", c:CD}], ["la loupe va-t-elle effacer le coin ?"]], [5.2, [{t:"−1", c:CG}, " à gauche, ", {t:"1", c:CD}, " à droite"], ["au zoom, le coin reste un coin : pas dérivable en 0", "le coin reste un coin : pas dérivable"], {t:"pas dérivable", c:M.RD}]];
    function acte1(t){ var dr = t < 8.3; if (t < 0.1) raz(); pose("x2", dr ? "d" : "g", dr ? M.keys(t, [[0, -0.2], [1.5, 0], [2.7, 0], [3.3, 1], [4.2, 1], [4.8, 2], [5.4, 2], [6, 3]]) : M.keys(t, [[8.3, -0.2], [8.9, 0], [9.3, 0], [9.8, 1], [10.1, 1], [10.5, 2], [10.7, 2], [11.1, 3]])); st.vd = t >= 7.3; st.vg = st.pt = t >= 11.2; st.hd = M.titre(t, A1); }
    function acte2(t){ if (t < 0.1) raz(); pose("abs", "2", M.keys(t, [[0, -0.2], [1.4, 0], [1.9, 0], [5, 3]])); st.pt = false; st.vg = st.vd = t >= 5.2; st.hd = M.titre(t, A2); }
    c.ptr(function(t, p){ var a = G.a, E = TS[fs.value]; if (!a) return; if (st.drag){ if (t === "up"){ st.drag = null; return; } if (t !== "drag") return; var x = a.ix(p.x);
        if (st.drag === "A"){ var v = Math.round(D.clamp(x, E.ar[0], E.ar[1]) * 20) / 20; if (v !== sa.value){ sa.set(v); raz(); } }
        else { var s = st.drag === "B" ? 1 : -1, h = (x - sa.value) * s, m = 2.6 * (a.x1 - a.x0) / (a.R - a.L); se.set(D.clamp(-Math.log10(Math.max(h, m)), -0.2, 4)); } k.redraw(); return; }
      var L = [["A", G.A], ["B", G.B], ["C", G.C]].filter(function(z){ return z[1]; }).map(function(z){ return [z[0], Math.hypot(z[1][0] - p.x, z[1][1] - p.y) + (z[0] === "A" ? 6 : 0)]; }).sort(function(u, v){ return u[1] - v[1]; }), hit = L.length && L[0][1] < 34 ? L[0][0] : null;
      if (t === "move") c.cv.style.cursor = hit ? "ew-resize" : "default"; if (t === "down" && hit){ stop(); st.drag = hit; } });
    function render(ctx, W){
      var E = TS[fs.value], a0 = sa.value, HL = M.halo(ctx), dk = D.dk(ctx), sdv = sd.value, e = se.value, hd = st.hd, fa = E.f(a0), li = lims(E, a0), i;
      var P = []; if (sdv !== "g"){ var h1 = ecart(E, a0, e, 1); if (h1) P.push({s:1, h:h1, c:CD, k:"d", n:"B", l:li[1]}); } if (sdv !== "d"){ var h2 = ecart(E, a0, e, -1); if (h2) P.push({s:-1, h:h2, c:CG, k:"g", n:sdv === "2" ? "B′" : "B", l:li[0]}); }
      P.forEach(function(q){ q.x = a0 + q.s * q.h; q.y = E.f(q.x); q.m = (q.y - fa) / (q.s * q.h); st.seen[q.k] = Math.min(st.seen[q.k], q.h); });
      var rg = st.seen.g <= 0.00101 && (!demo.on || st.vg), rd = st.seen.d <= 0.00101 && (!demo.on || st.vd), der = isFinite(li[0]) && isFinite(li[1]) && Math.abs(li[0] - li[1]) < 1e-9, ok = der && rg && rd, brut = li[1];
      function ln(v){ return v === Infinity ? "+∞" : v === -Infinity ? "−∞" : isNaN(v) ? "—" : M.n(v, 4); } function lq(v){ return (isFinite(v) && !M.ex(v, 4) ? "≈ " : "") + ln(v); }
      var an = M.n(a0, 2), montre = ok && (demo.on ? st.pt : true) && P.every(function(q){ return q.h <= 0.00101; }); st.tan += ((montre ? 1 : 0) - st.tan) * Math.min(1, (st.dt || 0.02) * 5); if (!montre && st.tan < 0.02) st.tan = 0;
      function ap(q){ var k = dg(q.h), s = M.n(q.m, k); return (!M.ex(q.m, k) && (s.split(",")[1] || "").length < k ? "≈ " : "") + s; }   /* 0,99998 s’écrit « ≈ 1 », jamais « 1 » */
      if (!hd){
        if (!P.length) hd = [["Pas de point à gauche"], ["√x n’existe pas pour x < 0 : seule la droite compte", "√x n’existe pas pour x < 0"], {t:"x ≥ 0", c:M.AM}];
        else if (montre) hd = [["f′(" + an + ") " + (M.ex(brut, 4) ? "= " : "≈ "), {t:ln(brut), c:M.GR}], ["même limite à gauche et à droite : c’est la pente de la tangente", "même limite à gauche et à droite"], {t:"tangente", c:M.GR}];
        else if (P.every(function(q){ return q.h <= 0.00101; }) && !der && fs.value === "abs" && rg && rd) hd = [[{t:"−1", c:CG}, " à gauche, ", {t:"1", c:CD}, " à droite"], ["deux limites différentes : |x| n’est pas dérivable en 0", "|x| n’est pas dérivable en 0"], {t:"pas dérivable", c:M.RD}];
        else if (fs.value === "sqrt" && a0 < 1e-9 && rd) hd = [["La pente grandit sans limite"], ["tangente verticale : √x n’est pas dérivable en 0", "√x n’est pas dérivable en 0"], {t:"pas dérivable", c:M.RD}];
        else if (P.length === 2) hd = [[{t:ap(P[1]), c:CG}, " à gauche, ", {t:ap(P[0]), c:CD}, " à droite"], ["pentes des deux sécantes, |h| = " + M.n(P[0].h, 5)]];
        else { var q = P[0], dy = q.y - fa, dx = q.s * q.h, de = dg(q.h) + (!M.ex(q.m, dg(q.h)) && M.ex(q.m, dg(q.h) + 1) ? 1 : 0), mv = M.n(q.m, de), sm = M.ex(q.m, de) ? " = " : " ≈ ", pr = Math.max(2, Math.ceil(-Math.log10(q.h) - 1e-9) + 2), dxs = M.n(dx, 5), su = ["pente de la sécante qui passe par x = " + an + " et x = " + M.n(q.x, 5), "sécante par x = " + an + " et x = " + M.n(q.x, 5)], bon = false;
          /* Δy avec assez de décimales pour qu'on retrouve la pente en refaisant la division ; sous h = 0,01, la pente seule */
          for (; pr <= 8 && !bon; pr++) bon = M.n(+dy.toFixed(pr) / +dx.toFixed(5), de) === mv; pr--; [1, 2].forEach(function(k9){ if (!M.ex(dy, pr) && M.ex(dy, pr + k9)) pr += k9; }); var se9 = ["pente" + sm, {t:mv, c:q.c}], fc = [DD, sm, {t:mv, c:q.c}]; hd = q.h < 0.0095 ? [se9, su] : [{alt:bon ? [[DD, M.ex(dy, pr) ? " = " : " ≈ ", q2(M.n(dy, pr), dxs), sm, {t:mv, c:q.c}], fc] : [fc]}, su]; } }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), hg = 322; D.card(ctx, 10, y0, W - 20, hg);
      var w = E.w, a = G.a = M.axes(ctx, {L:46, R:W - 24, T:y0 + 14, B:y0 + hg - 28, x0:w[0], x1:w[1], y0:w[2], y1:w[3], xl:"x", yl:"y"}), sx = a.X(1) - a.X(0), sy = a.Y(0) - a.Y(1), XA = a.X(a0), YA = a.Y(fa);
      function droite(m, col, lw, al, dash){ M.clip(ctx, a, function(){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; var x0 = a.x0, x1 = a.x1; D.line(ctx, [[a.X(x0), a.Y(fa + m * (x0 - a0))], [a.X(x1), a.Y(fa + m * (x1 - a0))]], col, lw, dash); ctx.restore(); }); }
      /* traces des sécantes déjà dépassées */
      P.forEach(function(q){ GA.forEach(function(g, j){ if (g > q.h * 1.02 && g <= (q.s > 0 ? E.dom[1] - a0 : a0 - E.dom[0])) droite(taux(E, a0, q.s * g), q.c, 1.6, 0.13 + 0.03 * j); }); });
      M.curve(ctx, a, E.f, [[Math.max(a.x0, E.f(a.x0 + 1e-9) === E.f(a.x0 + 1e-9) ? a.x0 : 0), a.x1]], M.BL, E.mid ? 8 : 4, {n:700, al:E.mid ? 0.55 : 1});
      /* triangle Δx, Δy */
      P.forEach(function(q){ var X = a.X(q.x), Y = a.Y(q.y); if (Math.abs(X - XA) > 5){ M.clip(ctx, a, function(){ ctx.fillStyle = D.rgba(q.c, dk ? 0.24 : 0.13); ctx.beginPath(); ctx.moveTo(XA, YA); ctx.lineTo(X, YA); ctx.lineTo(X, Y); ctx.closePath(); ctx.fill(); D.line(ctx, [[XA, YA], [X, YA], [X, Y]], q.c, 1.8, [5, 4]); }); } droite(q.m, q.c, 3.4, 1 - 0.75 * st.tan); });
      if (st.tan > 0 && der) droite(li[1], M.GR, 3.8, st.tan);
      /* ---- loupe : même échelle x/y que le graphe, grossie pour que B reste visible ---- */
      var yc = y0 + hg + 8, hc = H - 10 - yc; D.card(ctx, 10, yc, W - 20, hc); var r = Math.min((hc - 16) / 2, W * 0.205), cx = 18 + r, cy = yc + hc / 2, Lm = 0; P.forEach(function(q){ Lm = Math.max(Lm, Math.hypot((q.x - a0) * sx, (q.y - fa) * sy)); }); var Z = Lm ? Math.max(1, 0.68 * r / Lm) : 1, rr = Math.max(9, r / Z);
      D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = dk ? "#101b2d" : "#fbfcfe"; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.restore(); });
      ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r - 1, 0, 7); ctx.clip();
      function lp(m, col, lw, al){ ctx.save(); ctx.globalAlpha *= al == null ? 1 : al; var u = r * 1.1, v = m * sy / sx, n = Math.hypot(1, v); D.line(ctx, [[cx - u / n, cy + u * v / n], [cx + u / n, cy - u * v / n]], col, lw); ctx.restore(); }
      P.forEach(function(q){ var X = cx + (q.x - a0) * sx * Z, Y = cy - (q.y - fa) * sy * Z; ctx.fillStyle = D.rgba(q.c, dk ? 0.22 : 0.12); ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(X, cy); ctx.lineTo(X, Y); ctx.closePath(); ctx.fill(); D.line(ctx, [[cx, cy], [X, cy], [X, Y]], q.c, 1.5, [4, 3]); });
      ctx.strokeStyle = M.BL; ctx.lineWidth = 7; ctx.lineJoin = "round"; ctx.globalAlpha = 0.42; ctx.beginPath(); var on = false; for (i = -60; i <= 60; i++){ var u = i / 60 * r, xx = a0 + u / (sx * Z), yy = E.f(xx); if (!isFinite(yy)){ on = false; continue; } var py = D.clamp(cy - (yy - fa) * sy * Z, cy - 4 * r, cy + 4 * r); if (on) ctx.lineTo(cx + u, py); else ctx.moveTo(cx + u, py); on = true; } ctx.stroke(); ctx.globalAlpha = 1;
      if (Z > 1 || Lm < r * 3) P.forEach(function(q){ lp(q.m, q.c, 2.6, 1 - 0.7 * st.tan); }); if (st.tan > 0 && der) lp(li[1], M.GR, 3, st.tan);
      P.forEach(function(q){ M.dot(ctx, cx + (q.x - a0) * sx * Z, cy - (q.y - fa) * sy * Z, q.c, 5.5); }); M.dot(ctx, cx, cy, M.RD, 6); ctx.restore();
      ctx.strokeStyle = D.INK; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); D.tag(ctx, "loupe × " + (Z < 9.95 ? M.nf(Z, 1).replace(",0", "") : M.th(+Z.toPrecision(2))), cx, cy + r - 9, {s:13, c:D.INK});
      ctx.save(); ctx.globalAlpha *= Z > 1.02 ? 0.85 : 0.35; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8; M.clip(ctx, a, function(){ ctx.beginPath(); ctx.arc(XA, YA, Math.max(rr, 15), 0, 7); ctx.stroke(); }); ctx.restore();
      /* points et étiquettes */
      G.A = [XA, YA]; G.B = G.C = null; P.forEach(function(q){ var X = a.X(q.x), Y = a.Y(q.y); G[q.s > 0 ? "B" : "C"] = [X, Y]; if (demo.on || st.run) M.dot(ctx, X, Y, q.c, 7.5); else M.grab(ctx, X, Y, q.c, st.T, "h"); });
      if (demo.on || P.some(function(q){ return Math.abs(a.X(q.x) - XA) < 40; })) M.dot(ctx, XA, YA, M.RD, 7.5); else M.grab(ctx, XA, YA, M.RD, st.T, "h");
      /* étiquettes : jamais sur la courbe, une sécante, un côté du triangle, un axe ou le cercle de la loupe */
      var ob = M.obs(), dt0 = a.X(0), lw0 = E.mid ? 5 : 3; ob.c(a, E.f, fs.value === "sqrt" ? 0 : a.x0, a.x1, lw0, 160).l(a.L, a.Y(0), a.R, a.Y(0), 1); if (a.x0 < 0) ob.l(dt0, a.T, dt0, a.B, 1);
      function od(m, r){ ob.c(a, function(x){ return fa + m * (x - a0); }, a.x0, a.x1, r, 24); } P.forEach(function(q){ od(q.m, 2.5); GA.forEach(function(g){ if (g > q.h * 1.02 && g <= (q.s > 0 ? E.dom[1] - a0 : a0 - E.dom[0])) od(taux(E, a0, q.s * g), 0.5); }); }); if (st.tan > 0 && der) od(li[1], 3);
      for (i = 0; i < 24; i++){ var q1 = i * Math.PI / 12, q3 = q1 + Math.PI / 12, r9 = Math.max(rr, 15); ob.l(XA + r9 * Math.cos(q1), YA + r9 * Math.sin(q1), XA + r9 * Math.cos(q3), YA + r9 * Math.sin(q3), 1); }
      ob.p(XA, YA, 10); P.forEach(function(q){ var X = a.X(q.x), Y = a.Y(q.y); ob.p(X, Y, 10); if (Math.abs(X - XA) > 5) ob.l(XA, YA, X, YA, 1).l(X, YA, X, Y, 1); });
      function tour(X, Y, s, v){ var R = []; [23, 30, 38].forEach(function(d){ v.forEach(function(z){ R.push([X + s * z[0] * d, Y + z[1] * d]); }); }); return R; }
      var haut = [[a.L + 10, a.T + 16, "left"], [a.R - 10, a.B - 15, "right"], [a.R - 10, a.T + 16, "right"], [a.L + 10, a.B - 15, "left"], [a.L + 10, a.T + 38, "left"], [a.R - 10, a.B - 37, "right"]]; if (E.mid || fs.value === "sqrt") haut.unshift([dt0 + 9, a.T + 17, "left"]); var bx = M.lab(ctx, st.lab, "nom", "f(x) = " + E.n, haut, ob, a, {s:15, c:M.BL, muet:fs.value === "sqrt"}); if (fs.value === "sqrt") M.F(ctx, ["f(x) = ", {r:["x"]}], bx[0], bx[3] - 6, 15, {a:"left", c:M.BL, halo:HL});
      if (st.tan > 0.5 && der){ var b0 = fa - li[1] * a0, exa = M.ex(li[1], 2) && M.ex(b0, 2), mm = M.n(li[1], 2), bb = M.n(b0, 2), ye = mm === "0" ? bb : (mm === "1" ? "" : mm === "−1" ? "−" : mm) + "x" + (bb === "0" ? "" : M.sgn(b0, 2)), yq = "y " + (exa ? "= " : "≈ ") + ye, C9 = []; ["tangente : " + yq, yq].forEach(function(s){ [[a.R - 10, a.B - 15, "right"], [a.L + 10, a.T + 38, "left"], [a.L + 10, a.T + 60, "left"], [a.R - 10, a.T + 16, "right"], [a.R - 10, a.B - 37, "right"], [a.L + 10, a.B - 15, "left"]].forEach(function(z){ C9.push(z.concat([s])); }); }); M.lab(ctx, st.lab, "tan", yq, C9, ob, a, {s:15, c:M.GR, al:M.e(st.tan, 0.5, 0.9)}); }
      P.forEach(function(q){ var X = a.X(q.x), Y = a.Y(q.y); if (Math.hypot(X - XA, Y - YA) > 40) M.lab(ctx, st.lab, q.n, q.n, tour(X, Y, q.s, [[-0.85, -0.6], [0.95, 0.45], [0, -1], [1, -0.3], [-1, 0.4], [0.6, 0.9]]), ob, a, {s:17, c:q.c}); });
      M.lab(ctx, st.lab, "A", "A", tour(XA, YA, P[0] && P[0].s < 0 ? -1 : 1, P.length === 2 && !der ? [[-0.5, 1.45], [-0.5, 1.25], [0.5, 1.45], [0, -1]] : [[-0.85, -0.65], [0.85, 0.75], [0, 1.1], [0, -1.1], [1, 0.3]]), ob, a, {s:17, c:M.RD});
      P.forEach(function(q){ var X = a.X(q.x), Y = a.Y(q.y), dn = q.y - fa >= 0 ? 1 : -1; if (Math.abs(X - XA) > 40) M.lab(ctx, st.lab, "dx" + q.s, "Δx", [[(X + XA) / 2, YA + 14 * dn], [(X + XA) / 2, YA + 17 * dn], [XA + (X - XA) * 0.68, YA + 14 * dn], [XA + (X - XA) * 0.68, YA + 18 * dn]], ob, a, {s:15, c:q.c, seul:true}); if (Math.abs(Y - YA) > 30) M.lab(ctx, st.lab, "dy" + q.s, "Δy", [[X + 17 * q.s, (Y + YA) / 2], [X + 17 * q.s, Y + (YA - Y) * 0.66], [X + 20 * q.s, Y + (YA - Y) * 0.8]], ob, a, {s:15, c:q.c, seul:true}); });
      /* ---- tableau : la pente pour h de plus en plus petit ---- */
      var tx = cx + r + 14, tw = W - 24 - tx, c0 = tx + tw * 0.13, c1 = tx + tw * 0.46, c2 = tx + tw * 0.82, th = yc + 20, rh = (hc - 68) / 4, cs = tw < 170 ? 14 : 16;
      M.txt(ctx, ["|h|"], c0, th, 15, tw * 0.28, {c:D.MUT}); var lg2 = D.tw(ctx, "à gauche", 15, 800) < tw * 0.33; D.T(ctx, lg2 ? "à gauche" : "gauche", c1, th, {s:15, w:800, c:CG}); D.T(ctx, lg2 ? "à droite" : "droite", c2, th, {s:15, w:800, c:CD});
      for (i = 0; i < 4; i++){ var g = Math.pow(10, -i), yy2 = th + 24 + rh * i; if (i % 2 === 0) D.raw(ctx, function(){ D.rr(ctx, tx - 2, yy2 - rh / 2, tw + 4, rh, 6); ctx.fillStyle = dk ? "rgba(150,180,230,.07)" : "rgba(19,35,58,.035)"; ctx.fill(); }); D.T(ctx, M.n(g, 3), c0, yy2, {s:cs - 1.5, w:700, c:D.MUT});
        [["g", -1, c1, CG], ["d", 1, c2, CD]].forEach(function(z){ var m = z[1] > 0 ? E.dom[1] - a0 : a0 - E.dom[0]; if (g > m + 1e-9 || st.seen[z[0]] > g * 1.001) { if (g > m + 1e-9 && st.seen[z[0]] < 9) D.T(ctx, "—", z[2], yy2, {s:cs, w:700, c:D.MUT}); return; } var tv = taux(E, a0, z[1] * g), nd = Math.min(dg(g), Math.abs(tv) >= 9.95 ? 2 : 9); var lw = tw * 0.36 - 5, s9 = cs; function tz(k){ var s = M.n(tv, k); return (!M.ex(tv, k) && (s.split(",")[1] || "").length < k ? "≈ " : "") + s; } while (nd > 2 && tv && nd + Math.floor(Math.log10(Math.abs(tv))) >= 3 && D.tw(ctx, tz(nd), cs, 800) > lw) nd--; while (s9 > 11.5 && D.tw(ctx, tz(nd), s9, 800) > lw) s9 -= 0.5; D.T(ctx, tz(nd), z[2], yy2, {s:s9, w:800, c:z[3]}); }); }
      var yl = yc + hc - 21, lc = !rg || !rd ? D.MUT : der ? M.GR : M.RD; D.raw(ctx, function(){ D.rr(ctx, tx - 2, yl - 14, tw + 4, 28, 7); ctx.fillStyle = D.rgba(lc === D.MUT ? "#5f6b7a" : dk ? D.nhex(lc) : lc, dk ? 0.2 : 0.1); ctx.fill(); }); M.txt(ctx, ["h → 0", "→ 0"], c0 + 2, yl, 14, tw * 0.27, {c:D.INK});
      [["g", c1, li[0], rg], ["d", c2, li[1], rd]].forEach(function(z){ var vide = z[0] === "g" && isNaN(li[0]) && !isFinite(li[1]); M.txt(ctx, [vide ? "—" : z[3] ? lq(z[2]) : "?", z[3] ? ln(z[2]) : "?"], z[1], yl, 17, tw * 0.35, {c:z[3] ? lc : D.MUT}); });
      /* lectures et note */
      function r5(v){ return (M.ex(v, 5) ? "" : "≈ ") + M.n(v, 5); } ro.set(0, P.length === 2 ? "±" + M.n(P[0].h, 5) : P.length ? M.n(P[0].s * P[0].h, 5) : "—"); ro.set(1, st.seen.g < 9 && P.some(function(q){ return q.s < 0; }) ? r5(P[P.length - 1].m) : "—"); ro.set(2, P.length && P[0].s > 0 ? r5(P[0].m) : "—"); ro.set(3, ok ? lq(li[1]) : !der && (rg || isNaN(li[0])) && rd ? "n’existe pas" : "?");
      note(!der && fs.value === "abs" ? "|x| en 0 : à gauche la courbe est la droite y = −x, à droite c’est y = x. Aucun zoom n’efface le coin : les deux pentes restent −1 et 1." : !der ? "√x en 0 : le taux vaut √h/h = 1/√h, il dépasse tout nombre quand h → 0. La courbe a une tangente verticale, mais f′(0) n’existe pas." : ok ? "Les deux limites sont égales : f est dérivable en a = " + an + ". Dans la loupe, la courbe et sa tangente ne se distinguent plus." : rd || rg ? "Une limite trouvée d’un côté ; vérifie l’autre côté avant de conclure que f′(" + an + ") existe." : "La pente de la sécante est le taux Δy/Δx = [f(a + h) − f(a)]/h. Rapproche B de A.", !der ? "warn" : ok ? "ok" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.2); st.T += dt; demo.step(dt); if (st.run){ var v = se.value + dt * 0.85; if (v >= 4){ v = 4; st.run = false; } se.set(v); } paint(); }).play();
  }
});
})();

(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 2 ---- f, f′, f″ (refonte vague 7, 28/12/2026) : la tangente roule sur f, sa pente trace f′ ; rubans de signes, cercle de courbure, extrema et inflexions reliés d'un étage à l'autre ---- */
var FP = (function(){ var P3 = PI23(), s3 = 1 / Math.sqrt(3); function PI23(){ return 2 * Math.PI / 3; }
  return {
  p3: {o:"x³ − 3x", nm:"m", n:"x³ − 3x", f:function(x){ return x * x * x - 3 * x; }, d:function(x){ return 3 * x * x - 3; }, s:function(x){ return 6 * x; }, r:[-2.15, 2.15], y:[[-3.7, 3.7], [-4.6, 11.4], [-14, 14]], st:[2, 5, 10],
       C:[[-1, "max", "−1", "2"], [0, "inf", "0", "0"], [1, "min", "1", "−2"]]},
  p4: {o:"x⁴ − 2x²", nm:"m", n:"x⁴ − 2x²", f:function(x){ return x * x * x * x - 2 * x * x; }, d:function(x){ return 4 * x * x * x - 4 * x; }, s:function(x){ return 12 * x * x - 4; }, r:[-1.68, 1.68], y:[[-1.7, 2.7], [-13.5, 13.5], [-7, 31]], st:[1, 5, 10],
       C:[[-1, "min", "−1", "−1"], [-s3, "inf", "−1/√3", "−5/9"], [0, "max", "0", "0"], [s3, "inf", "1/√3", "−5/9"], [1, "min", "1", "−1"]]},
  xe: {o:"x·e⁻ˣ", nm:"d", n:"x·e⁻ˣ", f:function(x){ return x * Math.exp(-x); }, d:function(x){ return (1 - x) * Math.exp(-x); }, s:function(x){ return (x - 2) * Math.exp(-x); }, r:[-0.4, 6], y:[[-0.65, 0.62], [-0.6, 2.2], [-3.8, 1.9]], st:[0.2, 1, 1],
       C:[[1, "max", "1", "1/e"], [2, "inf", "2", "2/e²"]]},
  sin: {o:"sin x + x/2", n:"sin x + x/2", f:function(x){ return Math.sin(x) + x / 2; }, d:function(x){ return Math.cos(x) + 0.5; }, s:function(x){ return -Math.sin(x); }, r:[-6, 6], y:[[-3.6, 3.6], [-0.9, 1.9], [-1.35, 1.35]], st:[1, 0.5, 0.5],
       C:[[-2 * P3, "max", "−4π/3", "−1,23"], [-Math.PI, "inf", "−π", "−π/2"], [-P3, "min", "−2π/3", "−1,91"], [0, "inf", "0", "0"], [P3, "max", "2π/3", "1,91"], [Math.PI, "inf", "π", "π/2"], [2 * P3, "min", "4π/3", "1,23"]]},
  c3: {o:"x³ (f′ = 0 sans extremum)", n:"x³", f:function(x){ return x * x * x; }, d:function(x){ return 3 * x * x; }, s:function(x){ return 6 * x; }, r:[-1.5, 1.5], y:[[-3.7, 3.7], [-1.2, 7.4], [-10, 10]], st:[2, 2, 5],
       C:[[0, "plat", "0", "0"]]}
}; })();
SFA.sim({
  id: "um-c03-f-fprime", ch: "c03", tag: "Étude de fonction",
  titre: "f, f′ et f″ : trois graphes, une seule histoire",
  resume: "Une tangente roule sur la courbe de f ; sa pente trace f′ juste en dessous. Là où f′ change de signe, f change de sens ; là où f″ change de signe, la courbe change de courbure.",
  but: "Fais rouler la tangente : glisse n'importe où sur les graphes. La hauteur du point orange sur f′ est la pente de la tangente. Repère où f′ s'annule, puis où f″ s'annule. Essaie x³ : f′ s'annule, mais il n'y a pas d'extremum.",
  aRetenir: "Sur un intervalle : f′ > 0 ⇒ f croissante ; f′ < 0 ⇒ f décroissante ; f″ > 0 ⇒ f convexe (« en U ») ; f″ < 0 ⇒ f concave. En un point : f′ s'annule en changeant de signe ⇒ extremum local ; f″ change de signe ⇒ point d'inflexion. Test : f′(a) = 0 et f″(a) > 0 ⇒ minimum local ; f′(a) = 0 et f″(a) < 0 ⇒ maximum local ; si f″(a) = 0, le test ne permet pas de conclure : regarde le signe de f′.",
  piege: "f′(a) = 0 ne suffit pas pour un extremum : x³ en 0 a une tangente horizontale sans extremum (f′ ne change pas de signe).",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, drag:false, hd:null, run:false, lab:{}}, G = {}, tick = M.clock();
    var fs = k.select("Fonction", Object.keys(FP).map(function(q){ return [q, FP[q].o]; }), "p3", function(){ stop(); var E = FP[fs.value]; M.range(xs, E.r[0], E.r[1]); xs.set(+(E.r[0] * 0.7).toFixed(2)); });
    var xs = k.slider("Abscisse x", -2.15, 2.15, 0.01, -2.15, "", stop);
    k.button("Faire rouler la tangente", function(){ stop(); if (xs.value > FP[fs.value].r[1] - 0.05) xs.set(FP[fs.value].r[0]); st.run = true; }, true);
    var demo = M.demo(k, [{d:18.4, f:acte1}, {d:9.4, f:acte2}], function(){ st.run = false; st.lab = {}; cb.set(false); et.set(true); });
    var cb = k.toggle("Cercle de courbure du tracé (option)", false, stop), et = k.toggle("Étage f″ (courbure)", true, stop);
    var ro = k.readouts(["f(x)", "f′(x) = pente", "f″(x)", "Comportement"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; } }
    function pose(f, x, all){ if (fs.value !== f){ fs.set(f); var E = FP[f]; xs.el.min = E.r[0]; xs.el.max = E.r[1]; } FP[f].C.forEach(function(q){ if (Math.abs(q[0] - x) < 0.004) x = q[0]; }); xs.set(x); st.all = all; }
    /* démo : la tangente s'arrête là où f′ = 0 et pose la question ; la réponse vient quand f′ a changé de signe (ou non) */
    var MX = {t:"extremum", c:M.RD}, MI = {t:"extremum", c:M.GR};
    var A1 = [[0, ["Où f change-t-elle de sens ?"], ["suis la pente de la tangente"]], [1.4, [{t:"f′ > 0", c:M.GR}, " : f croît"], ["la tangente monte, mais de moins en moins", "la tangente monte"]], [4, ["f′(−1) = ", {t:"0", c:M.AM}, " : extremum ?"], ["la tangente est horizontale"]], [5.7, [{t:"Maximum", c:M.RD}, " en x = −1"], ["f′ passe de + à − ; f(−1) = 2"], MX], [7.7, ["f″(0) = ", {t:"0", c:M.VI}, " : inflexion ?"], ["ici, la pente est la plus basse : −3"]], [9.4, [{t:"Inflexion", c:M.VI}, " en x = 0"], ["f″ passe de − à + : concave, puis convexe", "f″ passe de − à +"]], [11.1, ["f′(1) = ", {t:"0", c:M.AM}, " : extremum ?"], ["la tangente est de nouveau horizontale", "de nouveau une tangente horizontale"]], [12.7, [{t:"Minimum", c:M.GR}, " en x = 1"], ["f′ passe de − à + ; f(1) = −2"], MI], [15, ["max en ", {t:"−1", c:M.RD}, ", min en ", {t:"1", c:M.GR}], ["et une inflexion en 0, où f″ change de signe", "inflexion en 0"]]];
    var A2 = [[0, ["f′ = 0 suffit-il ?"], ["le cas de x³"]], [1.3, [{t:"f′ > 0", c:M.GR}, " : x³ croît"], ["la tangente se couche peu à peu"]], [3.5, ["f′(0) = ", {t:"0", c:M.AM}, " : extremum ?"], ["regarde le signe de f′ après 0"]], [6.8, [{t:"Ni maximum, ni minimum", c:M.RD}], ["inflexion à tangente horizontale : f′ reste positive", "inflexion à tangente horizontale"]]];
    function acte1(t){ pose("p3", M.keys(t, [[0, -2.15], [1.4, -1.85], [4, -1], [5.1, -1], [7.7, 0], [8.8, 0], [11.1, 1], [12.1, 1], [14.8, 2.15]]), false); st.fin = false; st.hd = M.titre(t, A1); }
    function acte2(t){ pose("c3", M.keys(t, [[0, -1.5], [1.3, -1.25], [3.5, 0], [4.8, 0], [6.8, 1.5]]), false); st.fin = t >= 6.8; st.hd = M.titre(t, A2); }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var inn = p.x > a.L - 14 && p.x < a.R + 14 && p.y > a.T - 6 && p.y < G.b + 20; if (t === "move"){ c.cv.style.cursor = inn ? "ew-resize" : "default"; return; } if (t === "down" && inn){ stop(); st.drag = true; } if (t === "up"){ st.drag = false; return; }
      if (st.drag){ var E = FP[fs.value], x = D.clamp(a.ix(p.x), E.r[0], E.r[1]); E.C.forEach(function(q){ if (Math.abs(a.X(q[0]) - a.X(x)) < 7) x = q[0]; }); xs.set(x); k.redraw(); } });
    function render(ctx, W){
      var E = FP[fs.value], x = xs.value, HL = M.halo(ctx), dk = D.dk(ctx), y = E.f(x), d = E.d(x), s = E.s(x), hd = st.hd, cr = null, i; E.C.forEach(function(q){ if (Math.abs(q[0] - x) < 1e-6) cr = q; });
      if (cr && (cr[1] === "max" || cr[1] === "min" || cr[1] === "plat")) d = 0; if (cr && (cr[1] === "inf" || cr[1] === "plat")) s = 0;
      var full = !demo.on, xt = cr ? cr[2] : M.n(x, 2), col = d > 1e-9 ? M.GR : d < -1e-9 ? M.RD : D.MUT, xa = cr || M.ex(x, 2);
      if (!hd){ var sens = d > 0 ? "f′ > 0 : f croît" : "f′ < 0 : f décroît", conv = s > 1e-9 ? "f″ > 0 : convexe" : "f″ < 0 : concave";
        if (cr && (cr[1] === "max" || cr[1] === "min")) hd = [["f′(" + xt + ") = ", {t:"0", c:M.AM}, " : ", {t:cr[1] === "max" ? "maximum" : "minimum", c:cr[1] === "max" ? M.RD : M.GR}], [(cr[1] === "max" ? "f′ passe de + à −" : "f′ passe de − à +") + " ; f(" + xt + ") " + (/,/.test(cr[3]) ? "≈ " : "= ") + cr[3], cr[1] === "max" ? "f′ passe de + à −" : "f′ passe de − à +"], {t:"extremum", c:cr[1] === "max" ? M.RD : M.GR}];
        else if (cr && cr[1] === "inf") hd = [["f″(" + xt + ") = ", {t:"0", c:M.VI}, " : inflexion"], ["f″ change de signe : la courbe change de courbure", "f″ change de signe"]];
        else if (cr) hd = [["f′(0) = ", {t:"0", c:M.AM}, ", sans extremum"], ["inflexion à tangente horizontale, ni max ni min", "inflexion à tangente horizontale"]];
        else hd = [["pente f′(" + xt + ") " + (M.ex(d, 2) && xa ? "= " : "≈ "), {t:M.n(d, 2) === "0" ? M.sg(d, 1) : M.n(d, 2), c:col}], [sens + " ; " + conv, sens]]; }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]); D.card(ctx, 10, y0, W - 20, H - 10 - y0);
      /* étages */
      var L = 46, R = W - 22, two = !et.value, T1 = y0 + 12, B1 = two ? y0 + 296 : y0 + 222, r1 = B1 + 5, T2 = r1 + 25, B2 = two ? H - 38 : T2 + 116, r2 = B2 + 5, T3 = r2 + 25, B3 = H - 38, pd = (E.r[1] - E.r[0]) * 0.035, X0 = E.r[0] - pd, X1 = E.r[1] + pd;
      function ax(T, B, j, last){ return M.axes(ctx, {L:L, R:R, T:T, B:B, x0:X0, x1:X1, y0:E.y[j][0], y1:E.y[j][1], sy:E.st[j], nx:last, xl:last ? "x" : null, yl:" ", px:fs.value === "sin" ? 40 : 50}); }
      var a = G.a = ax(T1, B1, 0, false), b = ax(T2, B2, 1, two), q3 = two ? null : ax(T3, B3, 2, true); G.b = two ? B2 : B3; var Xx = a.X(x), lim = full ? E.r[1] : x;
      /* liens verticaux des points remarquables */
      var mg = 0.13; function vu1(q){ return full || (q[1] === "plat" ? st.fin : x > q[0] + mg); } E.C.forEach(function(q){ if (!vu1(q)) return; var XX = a.X(q[0]), cc = q[1] === "max" ? M.RD : q[1] === "min" ? M.GR : q[1] === "inf" ? M.VI : M.AM, bas = q[1] === "inf" ? (two ? B2 : q3.Y(0)) : b.Y(0); var hy = a.Y(E.f(q[0])) + (q[1] === "min" && !(E.C.length > 3 && two) ? 29 : 0); if (hy < bas) D.line(ctx, [[XX, hy], [XX, bas]], cc, 1.6, [4, 4]); });
      D.line(ctx, [[Xx, a.Y(y)], [Xx, b.Y(d)]], D.MUT, 1.2, [2, 4]);
      /* f : verte où elle monte, rouge où elle descend, pointillé pâle au-delà */
      var N = 220, j; function morceaux(g){ var Z = [E.r[0]]; E.C.forEach(function(q){ if (g(q)) Z.push(q[0]); }); Z.push(E.r[1]); return Z; } var z1 = morceaux(function(q){ return q[1] === "max" || q[1] === "min"; }), z2 = morceaux(function(q){ return q[1] === "inf" || q[1] === "plat"; });
      for (i = 0; i + 1 < z1.length; i++){ var m1 = E.d((z1[i] + z1[i + 1]) / 2 + 0.011) > 0; if (z1[i] < lim) M.curve(ctx, a, E.f, [[z1[i], Math.min(lim, z1[i + 1])]], m1 ? M.GR : M.RD, 4.4, {n:N}); if (z1[i + 1] > lim) M.curve(ctx, a, E.f, [[Math.max(lim, z1[i]), z1[i + 1]]], D.MUT, 2.6, {n:N, al:0.45}); }
      function ruban(Z, yy, lb, g, c1, c2){ for (var i = 0; i + 1 < Z.length; i++){ if (Z[i] >= lim) break; var u = a.X(Z[i]), v = a.X(Math.min(lim, Z[i + 1])), pos = g((Z[i] + Z[i + 1]) / 2 + 0.011) > 0, cc = pos ? c1 : c2, wr = v - u, wt = a.X(Z[i + 1]) - u; D.raw(ctx, function(){ D.rr(ctx, u + 1, yy, Math.max(1, wr - 2), 19, 5); ctx.fillStyle = HL; ctx.fill(); ctx.fillStyle = D.rgba(dk ? D.nhex(cc) : cc, dk ? 0.26 : 0.16); ctx.fill(); }); if (wr < 17) continue; var tx = lb[pos ? 0 : 1], fit = ""; tx.forEach(function(q){ if (!fit && D.tw(ctx, q, 13.5, 800) < wt - 30) fit = q; }); D.T(ctx, pos ? "+" : "−", u + 7, yy + 9.5, {s:17, w:800, c:cc, a:"left"}); if (fit && D.tw(ctx, fit, 13.5, 800) + 27 < wr) D.T(ctx, fit, u + 23, yy + 10, {s:13.5, w:800, c:cc, a:"left"}); } }
      ruban(z1, r1, [["f′ > 0 : f croît", "f croît"], ["f′ < 0 : f décroît", "f décroît"]], E.d, M.GR, M.RD);
      /* f′ : aire verte ou rouge sous la courbe tracée */
      for (i = 0; i + 1 < z1.length; i++) if (z1[i] < lim) M.area(ctx, b, E.d, null, z1[i], Math.min(lim, z1[i + 1]), D.rgba(E.d((z1[i] + z1[i + 1]) / 2 + 0.011) > 0 ? M.GR : M.RD, dk ? 0.22 : 0.14)); M.curve(ctx, b, E.d, [[E.r[0], lim]], M.AM, 3.4, {n:400}); if (full) M.curve(ctx, b, E.d, [[lim, E.r[1]]], M.AM, 3.4);
      if (!two){ ruban(z2, r2, [["f″ > 0 : convexe", "convexe"], ["f″ < 0 : concave", "concave"]], E.s, "#0e7f96", M.VI); M.curve(ctx, q3, E.s, [[E.r[0], lim]], M.VI, 3.2, {n:400}); }
      /* cercle de courbure du tracé : du côté où la courbe tourne */
      var sx = a.X(1) - a.X(0), sy = a.Y(0) - a.Y(1), X1p = sx, Y1p = -sy * d, Y2p = -sy * s, Yy = a.Y(y);
      if (cb.value && Math.abs(Y2p) > 1e-6){ var kf = (X1p * X1p + Y1p * Y1p) / (X1p * Y2p), ccx = Xx - Y1p * kf, ccy = Yy + X1p * kf, Rc = Math.abs(kf) * Math.hypot(X1p, Y1p); var alc = D.clamp((300 - Rc) / 140, 0, 1); if (alc > 0) M.clip(ctx, a, function(){ ctx.globalAlpha *= alc; var cc = s > 0 ? "#0e7f96" : M.VI; ctx.fillStyle = D.rgba(cc, dk ? 0.16 : 0.09); ctx.beginPath(); ctx.arc(ccx, ccy, Rc, 0, 7); ctx.fill(); ctx.strokeStyle = cc; ctx.lineWidth = 1.6; ctx.setLineDash([6, 4]); ctx.stroke(); ctx.setLineDash([]); }); }
      /* la barre tangente */
      var lg = Math.min(96, (R - L) * 0.24), n = Math.hypot(sx, sy * d), ux = sx / n * lg, uy = -sy * d / n * lg; M.clip(ctx, a, function(){ D.line(ctx, [[Xx - ux * 1.35, Yy - uy * 1.35], [Xx + ux * 1.35, Yy + uy * 1.35]], M.AM, 1.4, [5, 5]); D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.35)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.line(ctx, [[Xx - ux, Yy - uy], [Xx + ux, Yy + uy]], dk ? "#f0a94e" : "#c9690f", 7); ctx.restore(); D.line(ctx, [[Xx - ux * 0.98, Yy - uy * 0.98 - 1.4], [Xx + ux * 0.98, Yy + uy * 0.98 - 1.4]], "rgba(255,225,180,.75)", 1.6); }); });
      /* la pente devient une hauteur sur f′, la pente de f′ une hauteur sur f″ */
      D.line(ctx, [[Xx, b.Y(0)], [Xx, b.Y(d)]], M.AM, 6); var vx = 0, vy = 0; if (!two){ var ds = Math.min(34, lg * 0.4), n2 = Math.hypot(sx, (b.Y(0) - b.Y(1)) * s); vx = sx / n2 * ds; vy = -(b.Y(0) - b.Y(1)) * s / n2 * ds; M.clip(ctx, b, function(){ D.line(ctx, [[Xx - vx, b.Y(d) - vy], [Xx + vx, b.Y(d) + vy]], M.VI, 3); }); D.line(ctx, [[Xx, q3.Y(0)], [Xx, q3.Y(s)]], M.VI, 6); M.dot(ctx, Xx, q3.Y(s), M.VI, 6.5); }
      M.dot(ctx, Xx, b.Y(d), M.AM, 7);
      /* points remarquables et leurs étiquettes */
      E.C.forEach(function(q){ if (!vu1(q)) return; var XX = a.X(q[0]), YY = a.Y(E.f(q[0])), cc = q[1] === "max" ? M.RD : q[1] === "min" ? M.GR : q[1] === "inf" ? M.VI : M.AM; M.dot(ctx, XX, YY, cc, 5.5); if (q[1] !== "inf") M.hole(ctx, XX, b.Y(0), cc, 5); else if (!two) M.hole(ctx, XX, q3.Y(0), cc, 5); });
      M.dot(ctx, Xx, Yy, D.INK, full ? 8 : 7);
      /* noms des étages */
      D.T(ctx, "f", L - 20, T1 + 10, {s:19, w:800, c:D.INK}); D.T(ctx, "f′", L - 20, T2 + 10, {s:19, w:800, c:M.AM}); if (!two) D.T(ctx, "f″", L - 20, T3 + 10, {s:19, w:800, c:M.VI});
      /* étiquettes de l'étage f : jamais sur la courbe, un axe ou un rappel ; celles que la barre traverse s'effacent le temps du passage */
      var ob = M.obs(); ob.c(a, E.f, E.r[0], E.r[1], 3, 170).l(a.L, a.Y(0), a.R, a.Y(0), 1).l(a.X(0), a.T, a.X(0), a.B, 1).l(Xx, Yy, Xx, a.B, 1); E.C.forEach(function(q){ if (vu1(q)) ob.l(a.X(q[0]), a.Y(E.f(q[0])) + (q[1] === "min" ? 29 : 0), a.X(q[0]), a.B, 1).p(a.X(q[0]), a.Y(E.f(q[0])), 9); }); ob.p(Xx, Yy, 10);
      function voile(z){ if (!z) return 0; var o2 = M.obs().l(Xx - ux * 1.35, Yy - uy * 1.35, Xx + ux * 1.35, Yy + uy * 1.35, 1), d1 = 13, i9; for (i9 = 0; i9 < 13; i9++) if (M.cout([z[0] - i9, z[1] - i9, z[2] + i9, z[3] + i9], o2) > 0){ d1 = i9; break; } o2 = M.obs().l(Xx - ux, Yy - uy, Xx + ux, Yy + uy, 5); for (i9 = 0; i9 < 13; i9++) if (M.cout([z[0] - i9, z[1] - i9, z[2] + i9, z[3] + i9], o2) > 0){ d1 = Math.min(d1, i9); break; } return D.ease((d1 - 2) / 6); }
      function etq(key, tx, C, s, cc, ga0){ var z = M.lab(ctx, st.lab, key, tx, C, ob, a, {s:s, c:cc, glisse:ga0, muet:true}); if (z){ var al = voile(z), wz = ctx.globalAlpha; if (al > 0.01){ ctx.globalAlpha = wz * al; D.T(ctx, tx, z[0], z[1] + s * 0.46, {s:s, w:800, c:cc, a:"left", halo:HL, hw:5}); ctx.globalAlpha = wz; } } }
      E.C.forEach(function(q){ if (!vu1(q)) return; var XX = a.X(q[0]), YY = a.Y(E.f(q[0])), mx = q[1] === "max", mn = q[1] === "min", cc = mx ? M.RD : mn ? M.GR : q[1] === "inf" ? M.VI : M.AM, co = E.C.length > 3; var tq = mx ? (co ? "max" : "max (" + q[2] + " ; " + q[3] + ")") : mn ? (co ? "min" : "min (" + q[2] + " ; " + q[3] + ")") : q[1] === "inf" ? (co ? "infl." : "inflexion") : "ni max ni min";
        etq("p" + q[0].toFixed(2), tq, mx ? [[XX, YY - 17], [XX - 4, YY - 17, "right"], [XX + 4, YY - 17, "left"], [XX, YY - 24]] : mn ? [[XX, YY + 18], [XX - 14, YY + 18], [XX + 14, YY + 18], [XX, YY + 21]] : [[XX + 12, YY - 15, "left"], [XX - 12, YY + 17, "right"], [XX + 12, YY + 17, "left"], [XX - 12, YY - 15, "right"], [XX + 16, YY + 26, "left"], [XX - 16, YY - 24, "right"]], mx || mn ? 15 : 14, cc, false); });
      etq("nom", "f(x) = " + E.n, (E.nm === "m" ? [[a.X(0) + 7, a.T + 15, "left"]] : E.nm === "d" ? [[a.R - 9, a.T + 15, "right"]] : []).concat([[a.L + 9, a.T + 15, "left"], [a.R - 9, a.B - 14, "right"], [a.R - 9, a.T + 15, "right"], [a.L + 9, a.B - 14, "left"], [a.X(0) + 9, a.B - 14, "left"]]), 15, D.INK, false);
      /* valeur de f′ : place fixe, en haut au centre du cadre f′ (sin x + x/2 : au-dessus du creux de f′) ; la pastille coupe l'axe et les rappels */
      var nd9 = E.y[1][1] - E.y[1][0] > 5 ? 1 : 2, nf9 = "f′(x)", sv = 15, wv = D.tw(ctx, "f′(x) ≈ −" + (nd9 === 1 ? "00,0" : "0,00"), 15, 800) + 18, xv = fs.value === "sin" ? b.X(Math.PI) : (b.L + b.R) / 2; if (fs.value === "sin" && wv / 2 > 1.9 * (b.X(1) - b.X(0))){ nf9 = "f′"; sv = 14; wv = D.tw(ctx, "f′ ≈ −0,00", 14, 800) + 10; } var yv = b.T + 15; D.raw(ctx, function(){ D.rr(ctx, xv - wv / 2, yv - 12, wv, 24, 12); ctx.fillStyle = dk ? D.N.tag : "rgba(255,255,255,.96)"; ctx.fill(); }); ctx.strokeStyle = D.rgba(M.AM, 0.45); ctx.lineWidth = 1.2; D.rr(ctx, xv - wv / 2, yv - 12, wv, 24, 12); ctx.stroke();
      D.T(ctx, nf9 + (M.ex(d, nd9) ? " = " + M.n(d, nd9) : " ≈ " + M.nf(d, nd9)), xv, yv + 0.5, {s:sv, w:800, c:M.AM});
      ro.set(0, (M.ex(y, 3) ? "" : "≈ ") + M.n(y, 3)); ro.set(1, (M.ex(d, 3) ? "" : "≈ ") + M.n(d, 3)); ro.set(2, (M.ex(s, 3) ? "" : "≈ ") + M.n(s, 3)); ro.set(3, cr ? (cr[1] === "max" ? "maximum local" : cr[1] === "min" ? "minimum local" : cr[1] === "inf" ? "point d’inflexion" : "tangente horizontale, pas d’extremum") : (d > 0 ? "croît" : "décroît") + ", " + (s > 0 ? "convexe" : "concave"));
      note(fs.value === "c3" ? "x³ : f′(x) = 3x² s’annule en 0 sans changer de signe. La tangente est horizontale, mais la fonction ne fait pas demi-tour." : "Un pas de 1 vers la droite le long de la barre orange fait monter de f′(x) : c’est la hauteur du point orange. " + (cb.value ? "Le cercle est celui du tracé à l’écran (il dépend des échelles) : au-dessus de la courbe si f″ > 0, en dessous si f″ < 0." : ""), fs.value === "c3" ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.T += dt; demo.step(dt); if (st.run){ var E = FP[fs.value], v = xs.value + dt * (E.r[1] - E.r[0]) / 9; if (v >= E.r[1]){ v = E.r[1]; st.run = false; } xs.set(v); } paint(); }).play();
  }
});
})();

/* 3 ---- optimisation ---- */
SFA.sim({
  id: "um-c03-optimisation", ch: "c03", tag: "Optimisation",
  titre: "Optimiser : la boîte de volume maximal et la canette de surface minimale",
  resume: "Découpe les coins d'un carton 30 × 20 cm et plie-le en boîte ; ou dessine une canette de 33 cL. Glisse la découpe, observe la pente de la tangente, et trouve l'optimum à la main avant de le vérifier par f′ = 0.",
  but: "Boîte : glisse le coin rouge du carton pour choisir la taille x des carrés découpés, puis « Plier » pour voir la boîte. Canette : glisse le bord de la canette pour changer son rayon (la hauteur s'ajuste pour garder 330 cm³). Défi : trouve l'optimum à 1 cm³ (ou 0,5 cm²) près, en t'aidant de la pente de la tangente.",
  aRetenir: "Méthode : (1) exprimer la grandeur en fonction d'une seule variable ; (2) préciser le domaine ; (3) dériver et résoudre f′ = 0 ; (4) vérifier qu'il s'agit d'un max/min (signe de f′, ou f″) et comparer aux bords ; (5) conclure avec les unités. Boîte : V(x) = x(30 − 2x)(20 − 2x), x* = (25 − 5√7)/3 ≈ 3,92 cm. Canette : S(r) = 2πr² + 660/r, r* = (165/π)^(1/3) ≈ 3,74 cm et h = 2r.",
  piege: "Il faut aussi regarder les bords du domaine : un maximum peut être atteint à une extrémité. Ici V = 0 aux deux bords, donc le maximum est intérieur. Et la deuxième racine de V′ (≈ 12,74 cm) est hors du domaine ]0 ; 10[.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.66}); lay2(c, 0.66, 1.25);
    var sc = k.seg("Problème", [["box", "Boîte (carton 30 × 20 cm)"], ["can", "Canette 33 cL"]], "box", function(v){ setr(v); won = false; });
    var xv = k.slider("Variable", 0.1, 9.9, 0.01, 2, "cm");
    function setr(v){ if (v === "box"){ xv.el.min = 0.2; xv.el.max = 9.8; xv.set(2); } else { xv.el.min = 1.5; xv.el.max = 7; xv.set(2.2); } fold = 0; tgt = 0; }
    var fold = 0, tgt = 0, won = false, wins = 0, lp = k.loop(function(dt){ var d = tgt - fold; if (Math.abs(d) < 0.01){ fold = tgt; lp.pause(); } else fold += Math.sign(d) * Math.min(Math.abs(d), dt * 0.9); k.redraw(); });
    k.button("Plier / déplier la boîte", function(){ if (sc.value !== "box") return; tgt = tgt > 0.5 ? 0 : 1; lp.play(); }, true);
    var so = k.toggle("Montrer l'optimum théorique (f′ = 0)", false);
    var ro = k.readouts(["Variable", "Grandeur", "Pente de la tangente f′", "Écart à l'optimum"]), nt = k.note("", "");
    var Pj = null, G = null, grab = null; c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (t === "down"){ grab = null; if (Pj && Math.hypot(Pj.hx - p.x, Pj.hy - p.y) < 26) grab = "h"; else if (G && p.y > G.T && p.y < G.B && p.x > G.L && p.x < G.R) grab = "g"; if (grab === "h" && sc.value === "box" && fold > 0){ tgt = 0; lp.play(); } }
      if ((t === "down" || t === "drag") && grab){ var v;
        if (grab === "g") v = G.ix(p.x);
        else if (sc.value === "box"){ var q = Pj.inv(p.x, p.y); v = (q[0] + q[1]) / 2; }
        else v = (p.x - Pj.cx) / Pj.sk;
        xv.set(Math.round(cl(v, +xv.el.min, +xv.el.max) * 100) / 100); k.redraw(); }
      if (t === "up") grab = null;
      if (t === "move") c.cv.style.cursor = Pj && Math.hypot(Pj.hx - p.x, Pj.hy - p.y) < 26 ? "grab" : "default";
    });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, box = sc.value === "box", X = xv.value, bx = split2(c, 0.5, 0.5), q = bx[0];
      var f, df, xo, fo, rng0, ylo, yhi, ylab, unit;
      if (box){
        f = function(x){ return x * (30 - 2 * x) * (20 - 2 * x); }; df = function(x){ return 12 * x * x - 200 * x + 600; }; xo = (25 - 5 * Math.sqrt(7)) / 3; rng0 = [0, 10]; ylo = 0; yhi = 1300; ylab = "V (cm³)"; unit = "cm³";
        /* carton plié en perspective cavalière (axe de profondeur vers le haut à droite) */
        var th = fold * PI / 2, Lb = 30 - 2 * X, Wb = 20 - 2 * X, s = Math.min((q.w - 30) / 40, (q.h - 40) / (12 + 10 * fold + 1)), ox = q.x + 16 + (q.w - 32 - 40 * s) / 2, oy = q.y + q.h - 24;
        var P3 = function(x, y, z){ return [ox + s * (x + 0.45 * y), oy - s * (z + 0.6 * y)]; };
        Pj = {inv: function(px, py){ var y = (oy - py) / (0.6 * s), x = (px - ox) / s - 0.45 * y; return [x, y]; }};
        var cth = Math.cos(th), sth = Math.sin(th), card = "#d9b27a", edge = "#8a6233";
        function quad(pts, fill){ ctx.beginPath(); pts.forEach(function(p3, i){ var pp = P3(p3[0], p3[1], p3[2]); i ? ctx.lineTo(pp[0], pp[1]) : ctx.moveTo(pp[0], pp[1]); }); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = 1.3; ctx.stroke(); }
        var x0 = X, x1 = 30 - X, y0 = X, y1 = 20 - X;
        if (fold < 0.02){ [[0, 0], [x1, 0], [0, y1], [x1, y1]].forEach(function(o){ quad([[o[0], o[1], 0], [o[0] + X, o[1], 0], [o[0] + X, o[1] + X, 0], [o[0], o[1] + X, 0]], "rgba(192,50,29,.22)"); }); }
        quad([[x0, y1, 0], [x1, y1, 0], [x1, y1 + X * cth, X * sth], [x0, y1 + X * cth, X * sth]], "#c9a067");
        quad([[x0, y0, 0], [x0, y1, 0], [x0 - X * cth, y1, X * sth], [x0 - X * cth, y0, X * sth]], "#c39a60");
        quad([[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]], card);
        quad([[x1, y0, 0], [x1, y1, 0], [x1 + X * cth, y1, X * sth], [x1 + X * cth, y0, X * sth]], "#e2be8b");
        quad([[x0, y0, 0], [x1, y0, 0], [x1, y0 - X * cth, X * sth], [x0, y0 - X * cth, X * sth]], "#e8c897");
        if (fold < 0.02){ var a1 = P3(0, 0, 0), a2 = P3(30, 0, 0); D.text(c, "30 cm", (a1[0] + a2[0]) / 2, a1[1] + 12, {size: 10.5, color: edge}); var b2 = P3(0, 20, 0); D.text(c, "20 cm", (a1[0] + b2[0]) / 2 - 18, (a1[1] + b2[1]) / 2, {size: 10.5, color: edge}); }
        var hp = P3(X, X, X * sth); Pj.hx = hp[0]; Pj.hy = hp[1]; if (fold < 0.02) hnd(c, hp[0], hp[1], P.red, "x = " + F(X, 2) + " cm");
        else D.label(c, F(Lb, 1) + " × " + F(Wb, 1) + " × " + F(X, 1) + " cm", q.x + q.w / 2, q.y + 14, {color: edge});
      } else {
        var V0 = 330, r = X, h = V0 / (PI * r * r);
        f = function(rr){ return 2 * PI * rr * rr + 2 * V0 / rr; }; df = function(rr){ return 4 * PI * rr - 2 * V0 / (rr * rr); }; xo = Math.pow(V0 / (2 * PI), 1 / 3); rng0 = [1, 7.5]; ylo = 150; yhi = 700; ylab = "S (cm²)"; unit = "cm²";
        var sk = Math.min(30, (q.w - 120) / (2 * r), (q.h - 60) / (h + 0.6 * r)), cx = q.x + q.w / 2, rr = r * sk, hh = h * sk, top = q.y + (q.h - hh) / 2 + 6, ey = Math.max(4, rr * 0.25);
        Pj = {cx: cx, sk: sk, hx: cx + rr, hy: top + hh * 0.5};
        var gr = ctx.createLinearGradient(cx - rr, 0, cx + rr, 0); gr.addColorStop(0, "#9aa5b4"); gr.addColorStop(0.35, "#eef2f6"); gr.addColorStop(0.6, "#c7cfd9"); gr.addColorStop(1, "#7d8896");
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - rr, top); ctx.lineTo(cx - rr, top + hh); ctx.ellipse(cx, top + hh, rr, ey, 0, PI, 0, true); ctx.lineTo(cx + rr, top); ctx.closePath(); ctx.fillStyle = gr; ctx.fill();
        ctx.beginPath(); ctx.rect(cx - rr, top + hh * 0.3, 2 * rr, hh * 0.42); ctx.fillStyle = "rgba(192,50,29,.85)"; ctx.fill();
        ctx.beginPath(); ctx.ellipse(cx, top, rr, ey, 0, 0, 7); ctx.fillStyle = "#dfe5ec"; ctx.fill(); ctx.strokeStyle = "#6b7684"; ctx.lineWidth = 1.4; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx + rr * 0.3, top, rr * 0.18, ey * 0.35, 0, 0, 7); ctx.strokeStyle = "#8a95a3"; ctx.stroke(); ctx.restore();
        D.text(c, "33 cL", cx, top + hh * 0.51, {size: Math.max(10, Math.min(16, rr * 0.35)), color: "#fff", weight: 800});
        D.arrow(c, cx, top + hh + ey + 10, cx + rr, top + hh + ey + 10, P.red, 1.8); D.text(c, "r = " + F(r, 2) + " cm", cx + rr / 2, top + hh + ey + 22, {size: 10.5, color: P.red});
        D.line(c, cx - rr - 12, top, cx - rr - 12, top + hh, P.acc, 1.6); D.text(c, "h = " + F(h, 1), cx - rr - 16, top + hh / 2, {size: 10.5, color: P.acc, align: "right"});
        hnd(c, Pj.hx, Pj.hy, P.red, "");
      }
      /* graphe de la grandeur et tangente */
      var g = bx[1], ax = axIn(c, g, {x0: rng0[0], x1: rng0[1], y0: ylo, y1: yhi, xl: box ? "x (cm)" : "r (cm)", yl: ylab, l: 48, t: 12});
      G = ax; D.fn(c, ax, f, P.acc, 3);
      var fx = f(X), sl = df(X), w = (rng0[1] - rng0[0]) * 0.18; D.line(c, ax.X(X - w), ax.Y(fx - sl * w), ax.X(X + w), ax.Y(fx + sl * w), P.amber, 2.4);
      vl(c, ax, X, "#c2c9d3"); pt(c, ax, X, fx, P.red, 6);
      fo = f(xo); var gap = box ? fo - fx : fx - fo, tol = box ? 1 : 0.5, ok = gap < tol;
      if (ok || so.value){ pt(c, ax, xo, fo, P.green, 6); D.label(c, (box ? "max " : "min ") + F(fo, 1) + " " + unit, ax.X(xo), ax.Y(fo) + (box ? -16 : 18), {color: P.green}); }
      D.label(c, "pente f′ = " + F(sl, 1), ax.X(X + w), ax.Y(fx + sl * w) + (sl > 0 ? -12 : 12), {color: P.amber, size: 10.5});
      ro.set(0, (box ? "x = " : "r = ") + F(X, 2) + " cm"); ro.set(1, (box ? "V = " : "S = ") + F(fx, 1) + " " + unit); ro.set(2, F(sl, 2) + (box ? " cm³/cm" : " cm²/cm")); ro.set(3, ok || so.value ? F(gap, 2) + " " + unit : "?");
      if (ok){ if (!won){ won = true; wins++; } nt.set("Défi réussi : " + (box ? "V = " + F(fx, 1) + " cm³, à moins de 1 cm³ du maximum " + F(fo, 1) + " cm³ (x* = (25 − 5√7)/3 ≈ " + F(xo, 3) + " cm). La tangente y est presque horizontale : V′(x*) = 0." : "S = " + F(fx, 1) + " cm², à moins de 0,5 cm² du minimum " + F(fo, 1) + " cm² (r* ≈ " + F(xo, 3) + " cm, h = 2r* ≈ " + F(2 * xo, 2) + " cm : la canette optimale est aussi haute que large). La tangente y est horizontale."), "ok"); }
      else { won = false; nt.set("Défi : " + (box ? "trouve la découpe x qui donne le plus grand volume" : "trouve le rayon qui demande le moins de métal") + ", à " + (box ? "1 cm³" : "0,5 cm²") + " près. Indice : la pente de la tangente (orange) vaut " + F(sl, 1) + (sl > 0 ? (box ? " > 0 : augmente x." : " > 0 : diminue r.") : (box ? " < 0 : diminue x." : " < 0 : augmente r.")), ""); }
    });
    setr("box");
  }
});

(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 4 ---- Newton (refonte vague 7, 28/12/2026) : point, tangente, axe, nouveau point ; la vue zoome à chaque pas ; les décimales justes sont calculées avec 70 chiffres (BigInt) ---- */
var GN = (function(){ if (typeof BigInt !== "function") return null; var B = BigInt, N = 70, S = B("1" + Array(N + 1).join("0")), z = B(0), u = B(1), d2 = B(2), X = {};
  X.n = function(a){ return Number(a) / 1e35 / 1e35; }; X.de = function(v, d){ return B(Math.round(v * Math.pow(10, d))) * S / B(Math.round(Math.pow(10, d))); };
  function mul(a, b){ return a * b / S; } function div(a, b){ return a * S / b; } function abs(a){ return a < z ? -a : a; } X.mul = mul; X.div = div;
  function racine(a){ if (a <= z) return z; var q = a * S, x = B(Math.floor(Math.sqrt(Number(q) / 1e140) * 1e15 + 1)) * (S / B("1000000000000000")), y; if (x <= z) x = S; for (var i = 0; i < 300; i++){ y = (x + q / x) / d2; if (abs(y - x) <= u) break; x = y; } return y; }
  function serie(x, t, k){ var s = t, x2 = mul(x, x); while (t !== z && k < 900){ t = -mul(t, x2) / B((k + 1) * (k + 2)); s += t; k += 2; } return s; }
  function atn(n){ var q = S / B(n), s = q, k = 1; while (q !== z){ q = -q / B(n * n); k += 2; s += q / B(k); } return s; } var P2 = B(8) * (B(4) * atn(5) - atn(239));   /* 2π */
  function tour(x){ var q = x / P2; x = x - q * P2; return x > P2 / d2 ? x - P2 : x < -P2 / d2 ? x + P2 : x; }   /* sans cela, la série donne n'importe quoi dès que x est grand */
  X.cos = function(x){ return serie(tour(x), S, 0); }; X.sin = function(x){ x = tour(x); return serie(x, x, 1); };
  function ath(y){ var s = y, p = y, y2 = mul(y, y), k = 1; while (p !== z && k < 2000){ p = mul(p, y2); k += 2; s += p / B(k); } return s; } var L2 = d2 * ath(S / B(3));
  X.ln = function(x){ var k = 0; while (x > S * B(3) / d2){ x = x / d2; k++; } while (x < S * B(3) / B(4)){ x = x * d2; k--; } return d2 * ath(div(x - S, x + S)) + B(k) * L2; };
  X.atan = function(x){ var h = 1, i; for (i = 0; i < 4; i++){ x = div(x, S + racine(S + mul(x, x))); h *= 2; } var s = x, p = x, x2 = mul(x, x), k = 1; while (p !== z && k < 2000){ p = -mul(p, x2); k += 2; s += p / B(k); } return s * B(h); };
  X.txt = function(a, d){ var s = String(abs(a)); while (s.length < N + 1) s = "0" + s; return (a < z ? "−" : "") + s.slice(0, s.length - N) + "," + s.slice(s.length - N, s.length - N + d); };
  X.S = S; X.B = B; X.abs = abs; return X; })();
var N4 = {
  sq2:  {o:"x² − 2 (racine √2)", n:"x² − 2", r:"√2", f:function(x){ return x * x - 2; }, d:function(x){ return 2 * x; }, s:function(){ return 2; }, F:function(x){ return GN.mul(x, x) - GN.B(2) * GN.S; }, G:function(x){ return GN.B(2) * x; }, x0:2, xr:[0.3, 3], w:[0.2, 3.1, -3, 7.8]},
  ln:   {o:"ln x − 1 (racine e)", n:"ln x − 1", r:"e", f:function(x){ return x > 0 ? Math.log(x) - 1 : NaN; }, d:function(x){ return 1 / x; }, s:function(x){ return -1 / (x * x); }, F:function(x){ return GN.ln(x) - GN.S; }, G:function(x){ return GN.div(GN.S, x); }, x0:1, xr:[0.3, 4.8], w:[-0.3, 5, -2.8, 1]},
  cosx: {o:"cos x − x", n:"cos x − x", r:"x*", f:function(x){ return Math.cos(x) - x; }, d:function(x){ return -Math.sin(x) - 1; }, s:function(x){ return -Math.cos(x); }, F:function(x){ return GN.cos(x) - x; }, G:function(x){ return -GN.sin(x) - GN.S; }, x0:1.5, xr:[-1, 3], w:[-1.3, 3.2, -4.4, 2.6], g:0.739},
  cub:  {o:"x³ − 2x + 2 (tourne en rond)", n:"x³ − 2x + 2", r:"x*", f:function(x){ return x * x * x - 2 * x + 2; }, d:function(x){ return 3 * x * x - 2; }, s:function(x){ return 6 * x; }, F:function(x){ return GN.mul(GN.mul(x, x), x) - GN.B(2) * x + GN.B(2) * GN.S; }, G:function(x){ return GN.B(3) * GN.mul(x, x) - GN.B(2) * GN.S; }, x0:0, xr:[-2.3, 2], w:[-2.4, 2.2, -4.6, 7.4], g:-1.8},
  atan: {o:"arctan x (départ trop loin)", n:"arctan x", r:"0", f:Math.atan, d:function(x){ return 1 / (1 + x * x); }, s:function(x){ return -2 * x / Math.pow(1 + x * x, 2); }, F:function(x){ return GN.atan(x); }, G:function(x){ return GN.div(GN.S, GN.S + GN.mul(x, x)); }, x0:1.5, xr:[-3, 3], w:[-3.4, 3.4, -1.9, 1.9], by:1}
};
SFA.sim({
  id: "um-c03-newton", ch: "c03", tag: "Méthode de Newton",
  titre: "Méthode de Newton : suivre la tangente jusqu'à l'axe",
  resume: "On part de x₀, on monte jusqu'à la courbe, on redescend le long de la tangente jusqu'à l'axe : voilà x₁, et on recommence. Le nombre de décimales justes double à peu près à chaque pas. Avec un mauvais départ, la méthode tourne en rond ou s'enfuit.",
  but: "Glisse x₀ sur l'axe, puis avance pas à pas : la vue zoome à chaque fois sur le nouveau point. En bas, les décimales justes sont en vert. Avec x³ − 2x + 2, cherche un départ qui ne tourne pas en rond ; avec arctan x, cherche à partir d'où la méthode s'enfuit.",
  aRetenir: "x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>) : c'est l'abscisse où la tangente en x<sub>n</sub> coupe l'axe Ox. Si la racine est simple et le départ assez proche, la convergence est quadratique : l'erreur est à peu près élevée au carré à chaque pas, le nombre de décimales justes double environ.",
  piege: "Si f′(x<sub>n</sub>) ≈ 0, la tangente est presque horizontale et le pas est énorme. La méthode peut aussi osciller (0 → 1 → 0 pour x³ − 2x + 2) ou diverger (arctan x, dès que |x₀| dépasse environ 1,39).",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, n:0, ph:0, auto:0, drag:false, hd:null, lab:{}}, G = {}, tick = M.clock(), RAC = {}, IT = {}, MAXN = 12;
    var fs = k.select("Fonction", Object.keys(N4).map(function(q){ return [q, N4[q].o]; }), "sq2", function(){ stop(); var E = N4[fs.value]; M.range(x0, E.xr[0], E.xr[1]); x0.set(E.x0); zero(); });
    var x0 = k.slider("Point de départ x<sub>0</sub>", 0.3, 3, 0.01, 2, "", function(){ stop(); zero(); });
    k.button("Pas suivant", function(){ stop(); if (st.ph === 0) st.auto = 1; }, true); k.button("6 pas", function(){ stop(); st.auto = 6; }); k.button("Repartir de x₀", function(){ stop(); zero(); });
    var demo = M.demo(k, [{d:13, f:acte1}, {d:9.4, f:acte2}, {d:9, f:acte3}], function(){ st.auto = 0; st.lab = {}; });
    var ro = k.readouts(["Pas n", "x<sub>n</sub>", "f(x<sub>n</sub>)", "Décimales justes"]), note = M.note(k);
    function zero(){ st.n = 0; st.ph = 0; st.auto = 0; }
    function stop(){ if (demo.on){ demo.stop(); st.hd = null; if (st.ph > 0) st.auto = Math.max(st.auto, 1); } }
    /* racine exacte (70 chiffres) et suite des itérés */
    function racine(q){ if (RAC[q] !== undefined) return RAC[q]; var E = N4[q], x, i; if (q === "atan") return (RAC[q] = GN.B(0)); x = GN.de(q === "sq2" ? 1.4142 : q === "ln" ? 2.7183 : E.g, 4); for (i = 0; i < 9; i++) x = x - GN.div(E.F(x), E.G(x)); return (RAC[q] = x); }
    function suite(){ var q = fs.value, v = Math.round(x0.value * 100), key = q + v; if (IT.key === key) return IT; var E = N4[q], L = [], x, i; IT = {key:key, L:L, fin:"", err:false};
      if (!GN){ /* navigateur sans BigInt : nombres ordinaires, 14 décimales au plus */ var r9 = IT.r = q === "atan" ? 0 : q === "sq2" ? 1.4142 : q === "ln" ? 2.7183 : E.g; for (i = 0; i < 9; i++) r9 -= E.f(r9) / E.d(r9); IT.r = r9; x = v / 100; for (i = 0; i <= MAXN; i++){ var t9 = M.nf(x, 14), er = Math.abs(x - r9), d9 = er < 1e-14 ? 14 : Math.max(0, Math.floor(-Math.log10(er) - 0.3)); L.push({x:x, f:E.f(x), d:E.d(x), t:t9, dec:d9, j:d9 ? t9.indexOf(",") + 1 + d9 : 0}); if (d9 >= 14){ IT.fin = "ok"; break; } if (Math.abs(x) > 1e5){ IT.fin = "loin"; break; } if (Math.abs(E.d(x)) < 1e-12){ IT.fin = "plat"; break; } x = x - E.f(x) / E.d(x); } }
      else { var r = racine(q), rt = GN.txt(r, 68); IT.r = GN.n(r); x = GN.de(v / 100, 2); for (i = 0; i <= MAXN; i++){ var fx = E.F(x), gx = E.G(x), t = GN.txt(x, 68), j = 0; if (q === "atan"){ t = GN.txt(x, 68); var tt = t.replace("−", ""), r0 = rt.replace("−", ""); while (j < tt.length && tt[j] === r0[j]) j++; } else while (j < t.length && t[j] === rt[j]) j++;
          var vir = t.indexOf(","), dec = Math.max(0, j - vir - 1); if (q === "atan") dec = Math.max(0, j - 2); if (j <= vir && !(q === "atan" && j > 1)) dec = 0; L.push({x:GN.n(x), f:GN.n(fx), d:GN.n(gx), t:t, j:j > vir ? j + (q === "atan" && x < GN.B(0) ? 1 : 0) : 0, dec:dec, b:x}); if (dec >= (q === "atan" ? 20 : 30)){ IT.fin = "ok"; break; }   /* le pas suivant dépasserait les 68 décimales écrites */
           if (Math.abs(GN.n(x)) > 1e5){ IT.fin = "loin"; break; } if (GN.abs(gx) < GN.S / GN.B(1000000000000)){ IT.fin = "plat"; break; } x = x - GN.div(fx, gx); } }
      for (i = 0; i + 1 < L.length; i++) L[i].dx = GN ? GN.n(L[i + 1].b - L[i].b) : L[i + 1].x - L[i].x; L.forEach(function(z){ z.e = Math.abs(z.x - IT.r); }); if (!IT.fin) IT.fin = L[L.length - 1].dec >= 8 ? "ok" : "non"; return IT; }
    function pose(f, x, n, ph){ if (fs.value !== f){ fs.set(f); var E = N4[f]; x0.el.min = E.xr[0]; x0.el.max = E.xr[1]; } x0.set(x); st.n = n; st.ph = ph; }
    /* S = instants où commence chaque pas (le dernier : fin du dernier pas) */
    function pas(t, S){ var i = S.length - 1; if (t < S[0]) return [0, 0]; if (t >= S[i]) return [i, 0]; while (t < S[i]) i--; return [i, Math.min(0.9999, (t - S[i]) / (S[i + 1] - S[i]))]; }
    var S1 = [0.3, 2.3, 4.3, 6.3, 8.3, 10.3], S2 = [0.4, 2.4, 4.4, 6.4, 7.5, 8.6], S3 = [0.4, 1.7, 3, 4.3, 5.6, 6.9];
    function acte1(t){ var q = pas(t, S1); pose("sq2", 2, q[0], q[1]); st.hd = q[0] === 0 && !sorti(q[1]) ? [["Combien vaut ", {r:["2"]}, " ?"], ["on cherche où x² − 2 = 0"]] : null; }
    function acte2(t){ var q = pas(t, S2), n = q[0] + (sorti(q[1]) ? 1 : 0); pose("cub", 0, q[0], q[1]); st.hd = n === 0 ? [["Et avec un mauvais départ ?"], ["f(x) = x³ − 2x + 2, x₀ = 0"]] : n < 3 ? null : [["0 → 1 → 0 → 1 → …"], ["la méthode tourne en rond, la racine est ailleurs", "la méthode tourne en rond"], {t:"cycle", c:M.RD}]; }
    function acte3(t){ var q = pas(t, S3), n = q[0] + (sorti(q[1]) ? 1 : 0); pose("atan", 1.5, q[0], q[1]); st.hd = n === 0 ? [["Et si on part trop loin ?"], ["arctan x, départ x₀ = 1,5"]] : n === 5 ? [["x₅ ≈ ", {t:"−1 575", c:M.RD}, " : on s’enfuit"], ["chaque tangente envoie plus loin que la précédente", "chaque pas envoie plus loin"], {t:"diverge", c:M.RD}] : null; }
    function sorti(p){ return p >= 0.72; }   /* le nouveau point est posé sur l'axe */
    /* fenêtre du pas n, en décalages par rapport à x_n */
    function fen(E, L, n){ var z = L[n], w = E.w, tw = w[1] - w[0]; if (z.dx === undefined) return n ? decale(fen(E, L, n - 1), -L[n - 1].dx) : [w[0] - z.x, w[1] - z.x, w[2], w[3]]; var lo = Math.min(0, z.dx), hi = Math.max(0, z.dx), sp = hi - lo, q, ins = z.x + lo > w[0] + 0.02 * tw && z.x + hi < w[1] - 0.02 * tw;
      if (ins && sp > 0.2 * tw) q = [w[0] - z.x, w[1] - z.x]; else if (ins || sp < 0.2 * tw) q = [lo - 0.36 * sp, hi + 0.36 * sp]; else { lo = Math.min(lo, w[0] - z.x); hi = Math.max(hi, w[1] - z.x); q = [lo - 0.06 * (hi - lo), hi + 0.06 * (hi - lo)]; }
      if (E.by && sp > 0.2 * tw) return [q[0], q[1], w[2], w[3]]; var A = Math.abs(z.f), s = z.f >= 0 ? 1 : -1, ya = -0.42 * A, yb = 1.28 * A; if (ins && sp > 0.2 * tw && z.f > w[2] * 0.85 && z.f < w[3] * 0.85) return [q[0], q[1], w[2], w[3]]; return s > 0 ? [q[0], q[1], ya, yb] : [q[0], q[1], -yb, -ya]; }
    function decale(q, d){ return [q[0] + d, q[1] + d, q[2], q[3]]; }
    function melange(p, q, u){ if (u <= 0) return p; if (u >= 1) return q; var wp = p[1] - p[0], wq = q[1] - q[0], hp = p[3] - p[2], hq = q[3] - q[2], w = Math.exp(D.lerp(Math.log(wp), Math.log(wq), u)), h = Math.exp(D.lerp(Math.log(hp), Math.log(hq), u)), kx = Math.abs(wp - wq) < 1e-12 * wp ? u : (wp - w) / (wp - wq), ky = Math.abs(hp - hq) < 1e-12 * hp ? u : (hp - h) / (hp - hq), x = D.lerp(p[0], q[0], kx), y = D.lerp(p[2], q[2], ky); return [x, x + w, y, y + h]; }
    c.ptr(function(t, p){ var a = G.a; if (!a || !G.p0) return; var hit = M.near(p, G.p0[0], G.p0[1], 30); if (t === "move") c.cv.style.cursor = hit ? "ew-resize" : "default"; if (t === "down" && hit){ stop(); zero(); st.drag = true; } if (t === "up") st.drag = false; if (t === "drag" && st.drag){ var E = N4[fs.value]; x0.set(Math.round(D.clamp(E.w[0] + (p.x - a.L) / (a.R - a.L) * (E.w[1] - E.w[0]), E.xr[0], E.xr[1]) * 100) / 100); zero(); k.redraw(); } });
    function IX(n){ return "x" + String(n).replace(/\d/g, function(d){ return "₀₁₂₃₄₅₆₇₈₉"[+d]; }); }
    function v3(v){ var u = Math.abs(v); return u >= 1e7 ? M.sci(v, 3) : u >= 1000 ? (v < 0 ? "−" : "") + M.th(u) : M.n(v, u >= 100 ? 0 : u >= 10 ? 1 : 2); }   /* trois chiffres : même écriture dans le titre et dans le tableau */
    function vx(v){ return Math.abs(v) >= 1e7 ? M.sci(v, 3) : Math.abs(v) >= 1000 ? (v < 0 ? "−" : "") + M.th(Math.abs(v)) : M.n(v, Math.abs(v) >= 100 ? 1 : 4); }
    function render(ctx, W){
      var E = N4[fs.value], I = suite(), L = I.L, n = Math.min(st.n, L.length - 1), ph = n >= L.length - 1 ? 0 : st.ph, HL = M.halo(ctx), dk = D.dk(ctx), z = L[n], vus = n + (sorti(ph) ? 1 : 0), cur = L[vus], hd = st.hd, i, conv = I.fin === "ok";
      if (!hd){ var q = L[vus], p = L[vus - 1];
        if (vus === 0) hd = [["x₀ = " + M.n(q.x, 2)], ["départ : monte jusqu’à la courbe, suis la tangente", "monte, puis suis la tangente"]];
        else if (q.dec >= 20){ var al = []; if (E.r === "0") al.push([IX(vus) + " ≈ ", {t:M.sci(q.x, 2), c:M.GR}]); else [24, 20, 16, 13, 10].forEach(function(m){ al.push([E.r === "√2" ? {r:["2"]} : E.r, " = ", {t:q.t.slice(0, q.t.indexOf(",") + 1 + Math.min(m, q.dec)) + "…", c:M.GR}]); }); hd = [{alt:al}, [vus + " pas : " + q.dec + " décimales justes, environ " + (E.r === "0" ? "trois" : "deux") + " fois plus à chaque pas", vus + " pas : " + q.dec + " décimales justes"]]; }
        else if (I.fin === "loin"){ var sg3 = M.ex(q.x, Math.abs(q.x) >= 10 ? 1 : 2) ? " = " : " ≈ ", fuit = true; for (i = 1; i <= vus; i++) if (L[i].e <= L[i - 1].e) fuit = false; hd = [[IX(vus) + sg3, {t:v3(q.x), c:M.RD}], [(fuit ? "on s’éloigne : " : "") + "distance à la racine " + v3(q.e) + ", avant " + v3(p.e), "distance à la racine : " + v3(q.e)], Math.abs(q.x) > 6 * (E.w[1] - E.w[0]) ? {t:fs.value === "atan" ? "diverge" : "très loin", c:M.RD} : null]; }
        else if (vus >= 3 && !conv && Math.abs(q.x - L[vus - 2].x) < 1e-6) hd = [[vx(p.x) + " → " + vx(q.x) + " → " + vx(p.x) + " → …"], ["la méthode tourne en rond"], {t:"cycle", c:M.RD}];
        else if (q.dec >= 4) hd = [{alt:[14, 10, 7].map(function(m){ var jj = Math.min(q.t.length, q.t.indexOf(",") + 1 + Math.min(m, q.dec + 3)), v = Math.min(q.j, jj); return [IX(vus) + " = ", {t:q.t.slice(0, v), c:M.GR}, {t:q.t.slice(v, jj) + "…", c:D.MUT}]; })}, ["déjà " + q.dec + " décimales justes"]];
        else { function exact(z, d){ return GN ? z.b % (GN.S / GN.B(Math.pow(10, d))) === GN.B(0) : M.ex(z.x, d); } var ex = exact(q, 4), nu = M.n(p.f, 4), r4 = function(v){ return +v.toFixed(4); }, juste = Math.abs(r4(r4(p.x) - r4(p.f) / (Math.abs(p.d) < 0.1 ? +p.d.toPrecision(3) : r4(p.d))) - r4(q.x)) < (Math.abs(q.x) >= 1000 ? 0.5 : Math.abs(q.x) >= 100 ? 0.05 : 1e-9), de = Math.abs(p.d) < 0.1 && !M.ex(p.d, 4) ? M.sg(p.d, 3, -5) : M.n(p.d, 4), xx = M.ex(p.x, 4) ? "" : "≈ "; hd = [{alt:[juste ? [IX(vus) + (M.ex(p.x, 4) && M.ex(p.f, 4) && M.ex(p.d, 4) ? " = " : " ≈ ") + vx(p.x) + " − ", {n:[M.ex(p.f, 4) ? M.n(p.f, 4) : nu], d:[de.charAt(0) === "−" ? "(" + de + ")" : de]}, (ex ? " = " : " ≈ "), {t:vx(q.x), c:M.AM}] : [IX(vus) + (ex ? " = " : " ≈ "), {t:vx(q.x), c:M.AM}], [IX(vus) + (ex ? " = " : " ≈ "), {t:vx(q.x), c:M.AM}]]}, [IX(vus) + " = " + IX(vus - 1) + " − f(" + IX(vus - 1) + ")/f′(" + IX(vus - 1) + ") : là où la tangente coupe l’axe", "là où la tangente coupe l’axe"]]; } }
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), hg = 306; D.card(ctx, 10, y0, W - 20, hg);
      /* ---- le rebond ---- */
      var idle = [E.w[0] - z.x, E.w[1] - z.x, E.w[2], E.w[3]], w1 = fen(E, L, n), w0 = n ? decale(fen(E, L, n - 1), -L[n - 1].dx) : idle, w = melange(w0, w1, D.ease(ph / 0.22)), wd = w[1] - w[0], T0 = y0 + 14, B0 = y0 + hg - 30, st0 = M.step(wd * 72 / (W - 78)), tk = [];
      if (wd > 2e-3) M.ticks(w[0] + z.x, w[1] + z.x, st0).forEach(function(v){ tk.push([v - z.x, M.tk(v, M.dec(st0))]); }); else for (i = 1; i < 6; i++) tk.push([w[0] + wd * i / 6, ""]);
      var a = G.a = M.axes(ctx, {L:54, R:W - 24, T:T0, B:B0, x0:w[0], x1:w[1], y0:w[2], y1:w[3], xt:tk, xl:"x", yl:"y", zx:-z.x, ny:w[3] - w[2] > 0.1 && w[3] - w[2] < 2e4, px:60, py:44}), Y00 = a.Y(0), fin = wd < 1e-4 * (E.w[1] - E.w[0]);
      var g = fin ? function(u){ return z.f + z.d * u + E.s(z.x) / 2 * u * u; } : function(u){ return E.f(z.x + u); };
      /* pas précédents, en pâle */
      var off = 0; for (i = n - 1; i >= 0; i--){ off -= L[i].dx; if (Math.abs(off) > 50 * wd) break; var XA = a.X(off), YA = a.Y(L[i].f), XB = a.X(off + L[i].dx); M.clip(ctx, a, function(){ ctx.save(); ctx.globalAlpha *= i === n - 1 ? 0.55 : 0.28; D.line(ctx, [[XA, Y00], [XA, YA]], M.VI, 1.6, [4, 4]); D.line(ctx, [[XA, YA], [XB, Y00]], M.AM, 2.2); ctx.restore(); }); }
      M.curve(ctx, a, g, [[w[0], w[1]]], M.BL, 4.2, {n:600});
      var zo = (E.w[1] - E.w[0]) / wd, ob = M.obs(), xv0 = a.X(-z.x); ob.c(a, g, w[0], w[1], 3, 220).l(a.L, Y00, a.R, Y00, 1); if (xv0 > a.L && xv0 < a.R) ob.l(xv0, a.T, xv0, a.B, 1);
      off = 0; for (i = n - 1; i >= Math.max(0, n - 6); i--){ off -= L[i].dx; if (Math.abs(off) > 50 * wd) break; if (i > n - 3) ob.c(a, (function(u0, q){ return function(u){ return q.f + q.d * (u - u0); }; })(off, L[i]), Math.min(off, off + L[i].dx), Math.max(off, off + L[i].dx), 1, 30).l(a.X(off), Y00, a.X(off), D.clamp(a.Y(L[i].f), a.T, a.B), 1); }
      if (z.dx !== undefined) ob.l(a.X(0), Y00, a.X(0), D.clamp(a.Y(z.f), a.T, a.B), 2).l(a.X(0) - (a.X(z.dx) - a.X(0)) * 0.14, a.Y(z.f * 1.14), a.X(z.dx) + (a.X(z.dx) - a.X(0)) * 0.12, a.Y(-z.f * 0.12), 2.5);
      /* plus de graduations quand le zoom est trop fort : une barre d'échelle les remplace */
      if (wd <= 2e-3){ var ba = M.step(wd * 0.3); if (ba > wd * 0.3) ba = M.step(wd * 0.12); var bx = a.L + 6, bw = ba / wd * (a.R - a.L), by = a.B + 13; D.line(ctx, [[bx, by - 5], [bx, by + 5]], D.MUT, 1.8); D.line(ctx, [[bx, by], [bx + bw, by]], D.MUT, 1.8); D.line(ctx, [[bx + bw, by - 5], [bx + bw, by + 5]], D.MUT, 1.8); D.T(ctx, M.sci(ba, 1).replace(/^1·/, ""), bx + bw + 9, by, {s:13.5, w:800, c:D.MUT, a:"left"}); }
      var X = a.X(0), Y = a.Y(z.f), lbl = []; G.p0 = null;
      if (z.dx !== undefined && ph > 0){ var XN = a.X(z.dx), u1 = D.ease((ph - 0.2) / 0.16), u2 = D.ease((ph - 0.36) / 0.34);
        if (u1 > 0) M.clip(ctx, a, function(){ D.line(ctx, [[X, Y00], [X, D.lerp(Y00, Y, u1)]], M.VI, 3, u1 < 1 ? null : [6, 4]); });
        if (u2 > 0){ M.clip(ctx, a, function(){ var e = 0.14; D.line(ctx, [[X - (XN - X) * e, Y - (Y00 - Y) * e], [D.lerp(X, XN, u2 * 1.0), D.lerp(Y, Y00, u2)]], M.AM, 3.8); if (u2 >= 1) D.line(ctx, [[XN, Y00], [XN + (XN - X) * 0.12, Y00 + (Y00 - Y) * 0.12]], M.AM, 1.6, [4, 4]); }); }
        if (u1 >= 1){ M.dot(ctx, X, D.clamp(Y, a.T + 4, a.B - 4), M.VI, 6.5); if (Y > a.T + 14 && Y < a.B - 14) lbl.push(["f(" + IX(n) + ")", M.VI, 15, [[X - 12, Y - 12, "right"], [X + 12, Y - 12, "left"], [X + 13, Y + 5, "left"], [X + 13, Y + 8, "left"], [X + 12, Y + 13, "left"], [X - 12, Y + 13, "right"], [X + 14, Y + 26, "left"], [X - 14, Y + 26, "right"], [X + 14, Y - 26, "left"], [X - 14, Y - 26, "right"]].concat(M.ring(X, Y, [26, -26, 40, -40], [0, -18, 18, -38, 38]))]); }
        if (u2 > 0 && u2 < 1) M.dot(ctx, D.lerp(X, XN, u2), D.lerp(Y, Y00, u2), M.AM, 7.5); else if (u1 > 0 && u1 < 1) M.dot(ctx, X, D.lerp(Y00, Y, u1), M.VI, 7.5);
        if (sorti(ph)){ var pu = 1 + 0.6 * Math.max(0, 1 - (ph - 0.72) / 0.12); M.dot(ctx, XN, Y00, M.AM, 7.5 * pu); ob.p(XN, Y00, 9); lbl.push([IX(n + 1), M.AM, 18, null, XN]); } }
      lbl.push([IX(n), M.RD, 18, null, X]); if (n === 0 && ph === 0 && !demo.on){ M.grabIn(ctx, a, X, Y00, M.RD, st.T, "h"); G.p0 = [X, Y00]; } else M.dot(ctx, X, Y00, M.RD, 7.5);
      if (!conv){ var rx = a.X(I.r - z.x); if (rx > a.L + 6 && rx < a.R - 6){ M.hole(ctx, rx, Y00, M.GR, 5.5); ob.p(rx, Y00, 8); lbl.push([(M.ex(I.r, 2) ? "racine " : "racine ≈ ") + M.n(I.r, 2), M.GR, W < 420 ? 13.5 : 14, (function(L9){ var tc9 = (M.ex(I.r, 2) ? "" : "≈ ") + M.n(I.r, 2); return L9.concat(L9.map(function(z){ return z.concat([tc9]); })); })([[rx + 4, Y00 + 21, "left"], [rx - 4, Y00 + 21, "right"], [rx + 4, Y00 - 20, "left"], [rx - 4, Y00 - 20, "right"], [rx + 12, Y00 + 40, "left"], [rx - 12, Y00 + 40, "right"], [rx + 12, Y00 - 40, "left"], [rx - 12, Y00 - 40, "right"], [rx + 12, Y00 + 60, "left"], [rx - 12, Y00 - 60, "right"], [rx - 30, Y00 + 21, "right"], [rx + 30, Y00 - 20, "left"]])]); } }
      if (n > 0){ var o0 = 0; for (i = 0; i < n; i++) o0 -= L[i].dx; var X00 = a.X(o0); if (X00 > a.L + 4 && X00 < a.R - 4){ ctx.fillStyle = D.rgba(M.RD, 0.5); ctx.beginPath(); ctx.arc(X00, Y00, 4.5, 0, 7); ctx.fill(); if (Math.abs(X00 - X) > 26) lbl.push(["x₀", D.MUT, 16, null, X00]); } }
      function autour(xx, bas){ var s9 = bas ? 1 : -1; return [[xx, Y00 + 21 * s9], [xx + 13, Y00 + 21 * s9], [xx - 13, Y00 + 21 * s9], [xx, Y00 - 21 * s9], [xx + 15, Y00 - 20 * s9], [xx - 15, Y00 - 20 * s9], [xx + 22, Y00 + 24 * s9], [xx - 22, Y00 + 24 * s9], [xx, Y00 + 34 * s9]]; }
      ob.p(X, Y00, 9); lbl.forEach(function(v, j){ if (v[2] === 18) v[3] = autour(v[4], z.f >= 0); }); lbl.sort(function(u, v){ return (v[2] === 18) - (u[2] === 18); });
      lbl.forEach(function(v){ M.lab(ctx, st.lab, v[0].charAt(0) === "x" ? (v[2] === 16 ? "x00" : v[1]) : v[0].slice(0, 2), v[0], v[3] || autour(v[4], z.f >= 0), ob, a, {s:v[2], c:v[1], seul:v[2] === 16}); });
      M.lab(ctx, st.lab, "nom", "f(x) = " + E.n, [[a.L + 10, a.T + 16, "left"], [a.R - 10, a.T + 16, "right"], [a.R - 10, a.B - 36, "right"], [a.L + 10, a.B - 14, "left"], [a.L + 10, a.T + 38, "left"]].concat(M.coins(a, xv0)), ob, a, {s:15, c:M.BL});
      if (zo > 1.4 || zo < 0.7){ var zt = zo > 1 ? "zoom × " + (zo < 9.5 ? M.nf(zo, 1) : zo < 1e7 ? M.th(+zo.toPrecision(2)) : M.sci(zo, 2)) : "vue " + (1 / zo < 10 ? M.nf(1 / zo, 1) : M.th(+(1 / zo).toPrecision(2))) + " fois plus large", ym9 = (Y00 + a.B) / 2; M.lab(ctx, st.lab, "zoom", zt, [[a.R - 10, a.B - 14, "right"], [a.L + 10, a.B - 14, "left"], [a.L + 10, ym9, "left"], [a.R - 10, ym9, "right"], [a.L + 10, ym9 + 14, "left"], [a.R - 10, ym9 + 14, "right"], [a.L + 10, a.T + 40, "left"], [a.R - 10, a.T + 40, "right"]].concat(M.coins(a, xv0)), ob, a, {s:14, w:700, c:D.MUT}); }
      /* ---- les décimales ---- */
      var yc = y0 + hg + 8, hc = H - 10 - yc; D.card(ctx, 10, yc, W - 20, hc); var nl = 6, d0 = Math.max(0, vus - nl + 1), rh = (hc - 38) / nl, xs = 24, xv = xs + 34, xd = W - 24, fs1 = W < 420 ? 14.5 : 16, cw = 0; ctx.save(); ctx.font = D.font(fs1, 800); for (i = 0; i < 10; i++) cw = Math.max(cw, ctx.measureText(String(i)).width); var cv = ctx.measureText(",").width; ctx.restore();
      var ti = conv ? (W < 420 ? "justes" : "décimales justes") : (W < 420 ? "distance" : "distance à la racine"); D.T(ctx, ti, xd, yc + 17, {s:14, w:800, c:conv ? M.GR : M.RD, a:"right"}); M.txt(ctx, ["valeurs successives de x"], xs, yc + 17, 14, xd - xs - D.tw(ctx, ti, 14, 800) - 12, {a:"left", c:D.MUT, w:700});
      for (i = 0; i < nl; i++){ var m = d0 + i, yy = yc + 34 + rh * i + rh / 2 - 2; if (m > vus){ if (i % 2 === 0) bande(yy); if (m <= 5) D.T(ctx, IX(m), xs, yy, {s:16, w:700, c:"#a3adba", a:"left"}); continue; } if (i % 2 === 0) bande(yy); var R0 = L[m], nd = conv ? String(R0.dec) : v3(R0.e), wd1 = D.tw(ctx, nd, 18, 800) + 14, avail = xd - wd1 - xv - 12; D.T(ctx, IX(m), xs, yy, {s:16, w:800, c:m === vus ? M.AM : D.INK, a:"left"}); if (!conv){ D.T(ctx, v3(R0.x), xv, yy, {s:fs1 + 1, w:800, c:M.RD, a:"left"}); D.T(ctx, nd, xd, yy, {s:17, w:800, c:D.INK, a:"right"}); continue; }
        var t0 = R0.t, vir = t0.indexOf(","), long = m === 0 ? M.n(R0.x, 2) : null, lt = long !== null ? long : t0.slice(0, vir + 1 + Math.min(66, Math.max(4, R0.dec + 3))), xx1 = xv, vert = R0.dec > 0 || R0.j > vir ? R0.j : 0, ch, cut = false; if (m > 0){ var ne = lt.replace(/0+$/, ""); if (/^0*$/.test(t0.slice(lt.length > ne.length ? ne.length : lt.length))) { lt = ne.replace(/,$/, ""); cut = true; } if (vir > 6){ lt = vx(R0.x); cut = true; } } else cut = true;
        for (var h = 0; h < lt.length; h++){ ch = lt.charAt(h); var cwi = ch === "," ? cv : ch === "−" ? cw * 0.95 : ch === "\u202f" ? cw * 0.4 : cw; if (xx1 + cwi > xv + avail - (cut && h === lt.length - 1 ? 0 : 14)){ cut = false; break; } D.T(ctx, ch, xx1 + cwi / 2, yy, {s:fs1, w:800, c:h < vert ? M.GR : "#8a95a3"}); xx1 += cwi; } if (!cut) D.T(ctx, "…", xx1 + 7, yy, {s:fs1, w:800, c:h < vert ? M.GR : "#8a95a3"});
        D.T(ctx, nd, xd, yy, {s:18, w:800, c:R0.dec > 0 ? M.GR : D.MUT, a:"right"}); }
      function bande(yy){ D.raw(ctx, function(){ D.rr(ctx, 17, yy - rh / 2 + 1, W - 34, rh - 1, 6); ctx.fillStyle = dk ? "rgba(150,180,230,.07)" : "rgba(19,35,58,.035)"; ctx.fill(); }); }
      ro.set(0, String(vus)); ro.set(1, vus && (Math.abs(cur.x) > 1000 || !M.ex(cur.x, 5)) ? M.htm("≈\u00a0" + (Math.abs(cur.x) > 1000 ? vx(cur.x) : Math.abs(cur.x) < 1e-3 ? M.sci(cur.x, 3) : M.nf(cur.x, 5))) : M.n(cur.x, 5)); ro.set(2, !cur.f ? "0" : Math.abs(cur.f) >= 1e-6 && Math.abs(cur.f) < 1e6 && M.ex(cur.f, 6) ? M.n(cur.f, 6) : M.htm("≈ " + M.sg(cur.f, 3))); ro.set(3, String(cur.dec));
      var rcn = (M.ex(I.r, 2) ? "" : "≈ ") + M.n(I.r, 2); note(I.fin === "loin" ? (fs.value === "atan" ? "Les tangentes sont de plus en plus plates : chaque pas envoie plus loin." : "Une tangente trop plate envoie très loin : le calcul s’arrête au-delà de 100 000.") + " Rapproche x₀ de la racine (" + rcn + ")." : I.fin === "plat" ? "La tangente est horizontale : elle ne coupe pas l’axe, la méthode s’arrête." : !conv ? "Départ x₀ = " + M.n(x0.value, 2) + " : pas de convergence en " + MAXN + " pas. Glisse x₀ plus près de la racine (" + rcn + ")." : fs.value === "atan" ? "Avec ce départ, la méthode converge, et même très vite : ici f″(0) = 0, l’erreur est de l’ordre du cube de la précédente. Au-delà de |x₀| ≈ 1,39, elle s’enfuit." : fs.value === "cub" ? "Avec ce départ, la méthode converge. Cherche où elle cesse de converger." : "Vue de près, la courbe se confond avec sa tangente : c’est pour cela que l’erreur du pas suivant est de l’ordre du carré de l’erreur précédente.", conv ? "" : "warn");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.T += dt; demo.step(dt); if (!demo.on && st.auto > 0){ var N = suite().L.length - 1; if (st.n >= N){ st.auto = 0; st.ph = 0; } else { st.ph += Math.min(dt, 0.1) / 1.7; if (st.ph >= 1){ st.n++; st.ph = 0; st.auto--; } } } paint(); }).play();
  }
});
})();

(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 5 ---- Taylor (refonte vague 7, 28/12/2026) : le polynôme épouse la courbe degré après degré ; dessous, la zone d'accord (écart < 0,01) de chaque degré, alignée sur x ; mur en x = ±1 quand le rayon vaut 1 ---- */
function fac(n){ var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
function alt(j){ return j % 2 ? -1 : 1; }
var TY = {
  sin:  {o:"sin x", n:"sin x", f:Math.sin, c:function(j){ return j % 2 ? alt((j - 1) / 2) / fac(j) : 0; }, d:function(j){ return j + "!"; }, w:[-7, 7, -2.7, 2.7], R:0, n0:3},
  cos:  {o:"cos x", n:"cos x", f:Math.cos, c:function(j){ return j % 2 ? 0 : alt(j / 2) / fac(j); }, d:function(j){ return j + "!"; }, w:[-7, 7, -2.7, 2.7], R:0, n0:2},
  exp:  {o:"eˣ", n:"eˣ", f:Math.exp, c:function(j){ return 1 / fac(j); }, d:function(j){ return j + "!"; }, w:[-5, 3.4, -4, 16], R:0, n0:2},
  ln:   {o:"ln(1 + x) : bloqué à 1", n:"ln(1 + x)", f:function(x){ return x > -1 ? Math.log(1 + x) : NaN; }, c:function(j){ return j ? -alt(j) / j : 0; }, d:function(j){ return String(j); }, w:[-1.6, 2.4, -3, 2.6], R:1, n0:3, dom:-1},
  geo:  {o:"1/(1 − x) : bloqué à 1", n:"1/(1 − x)", f:function(x){ return Math.abs(1 - x) < 1e-9 ? NaN : 1 / (1 - x); }, c:function(){ return 1; }, d:function(){ return "1"; }, w:[-2.2, 2.2, -4.5, 6.5], R:1, n0:3, pole:1},
  atan: {o:"arctan x : bloqué à 1", n:"arctan x", f:Math.atan, c:function(j){ return j % 2 ? alt((j - 1) / 2) / j : 0; }, d:function(j){ return String(j); }, w:[-2.6, 2.6, -2.1, 2.1], R:1, n0:3}
};
SFA.sim({
  id: "um-c03-taylor", ch: "c03", tag: "Polynômes de Taylor",
  titre: "Polynôme de Taylor : approcher une fonction par des polynômes de plus en plus longs",
  resume: "On ajoute les termes un par un : le polynôme épouse la courbe autour de 0, puis de plus en plus loin. En dessous, la zone où l'écart reste sous 0,01 s'élargit à chaque degré. Mais pour ln(1 + x) ou 1/(1 − x), elle bute sur x = 1.",
  but: "Augmente le degré n et regarde la zone d'accord s'élargir. Glisse le trait vertical pour lire l'écart entre f(x) et Tₙ(x) au point x de ton choix. Puis choisis ln(1 + x) : au-delà de x = 1, ajouter des termes finit par éloigner Tₙ(x) de f(x).",
  aRetenir: "T<sub>n</sub>(x) = Σ f<sup>(k)</sup>(0) xᵏ/k! (k de 0 à n). Pour x proche de 0, f(x) ≈ T<sub>n</sub>(x) avec une erreur de l'ordre de xⁿ⁺¹. Ordre 1 : f(x) ≈ f(0) + f′(0)x, c'est la tangente. Exemples : sin x ≈ x − x³/6 ; eˣ ≈ 1 + x + x²/2 ; ln(1 + x) ≈ x − x²/2.",
  piege: "Tₙ(x) ne tend pas toujours vers f(x) quand n grandit : pour ln(1 + x), 1/(1 − x) et arctan x, la série diverge dès que |x| > 1 (rayon de convergence R = 1). Au-delà, ajouter des termes finit par éloigner Tₙ(x) de f(x).",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), NM = 15, st = {T:0, drag:false, hd:null, nv:3, aff:1, tour:0, run:false, lab:{}}, G = {}, tick = M.clock(), ZC = {};
    var fs = k.select("Fonction", Object.keys(TY).map(function(q){ return [q, TY[q].o]; }), "sin", function(){ stop(); init(); });
    var sn = k.slider("Degré n", 0, NM, 1, 1, "", stop), xs = k.slider("Point x où lire l'écart", -6.8, 6.8, 0.05, 2, "", stop);
    k.button("Ajouter un terme", function(){ stop(); var E = TY[fs.value], n = Math.round(sn.value) + 1; while (n < NM && !E.c(n)) n++; sn.set(n > NM || !E.c(n) ? (E.c(0) ? 0 : 1) : n); }, true);
    k.button("Tous les degrés", function(){ stop(); sn.set(TY[fs.value].c(0) ? 0 : 1); st.nv = sn.value; st.run = true; st.tour = 0; });
    var demo = M.demo(k, [{d:14, f:acte1}, {d:14.2, f:acte2}], function(){ st.run = false; st.lab = {}; });
    var ro = k.readouts(["T<sub>n</sub>(x)", "f(x)", "Écart |f(x) − T<sub>n</sub>(x)|", "Zone où l'écart < 0,01"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; sn.set(Math.round(sn.value)); } }
    function init(){ var E = TY[fs.value]; M.range(xs, +(E.w[0] + 0.05 * (E.w[1] - E.w[0]) / 4.4).toFixed(1), +(E.w[1] - 0.05 * (E.w[1] - E.w[0]) / 4.4).toFixed(1)); if (E.dom != null) M.range(xs, -0.95, E.w[1] - 0.1); xs.set(E.R ? 1.5 : 2); sn.set(E.n0); st.nv = E.n0; }
    init();
    function T(E, n, x, part){ var s = 0, p = 1, j; for (j = 0; j <= n; j++){ s += E.c(j) * p; p *= x; } if (part) { var m = n + 1; s += part * E.c(m) * p; } return s; }
    /* valeur du polynôme en cours de déformation : nv = 3,4 veut dire T₃ + 0,4 × (terme suivant) */
    function Tv(E, nv, x){ var n = Math.floor(nv + 1e-9), u = nv - n; if (u < 1e-6) return T(E, n, x); if (!E.c(n + 1)){ return T(E, n, x); } return T(E, n, x, D.ease(u)); }
    /* plus grand intervalle autour de 0 où |f − Tn| < 0,01, dans la fenêtre */
    function zone(q, n){ var key = q + n; if (ZC[key]) return ZC[key]; var E = TY[q], z = [0, 0, false, false]; [-1, 1].forEach(function(s, i){ var lim = s < 0 ? E.w[0] : E.w[1], h = (lim) / 1400, x = 0, a, b, m, j; function ok(v){ var y = Math.abs(E.f(v) - T(E, n, v)); return isFinite(y) && y < 0.01; } for (j = 1; j <= 1400; j++){ if (!ok(h * j)) break; x = h * j; } if (j > 1400){ z[i] = lim; z[i + 2] = true; } else { a = x; b = h * j; for (j = 0; j < 40; j++){ m = (a + b) / 2; if (ok(m)) a = m; else b = m; } z[i] = a; } }); return (ZC[key] = z); }
    function pose(f, nv, x){ if (fs.value !== f){ fs.set(f); init(); } sn.set(nv); st.nv = nv; xs.set(x); }
    /* démo : S = [[degré, instant d'arrivée], …] ; la courbe se déforme pendant les dm secondes qui précèdent, puis titre, formule, écart et barre changent ensemble */
    function etape(t, S, dm){ var i = 0; while (i + 1 < S.length && t >= S[i + 1][1]) i++; var a = S[i][0], z = S[i + 1]; st.aff = a; if (!z || t < z[1] - dm) return a; return D.lerp(a, z[0], (t - z[1] + dm) / dm) - 1e-6; }
    function acte1(t){ var S = [[1, 0], [3, 3.3], [5, 4.9], [7, 6.5], [9, 7.8], [11, 9.1], [13, 10.4]], nv = etape(t, S, 0.6), a = st.aff; if (nv > a + 1e-3) nv = a + 1 + (nv - a) / 2; pose("sin", nv, t < 9.8 ? D.lerp(1.2, 3, D.ease(t / 1.3)) : D.lerp(3, 4.5, M.e(t, 9.8, 10.4))); st.hd = t < 1.5 ? [["Un polynôme peut-il imiter sin x ?"], ["d’abord la tangente en 0"]] : null; }
    function acte2(t){ pose("ln", etape(t, [[1, 0], [2, 2], [6, 4.4], [10, 6.8], [15, 9.3]], t < 2 ? 0.6 : 0.9), 1.5); st.hd = M.titre(t, [[0, ["Même recette pour ln(1 + x) ?"], ["on ajoute x, −x²/2, x³/3…"]], [4.4, ["Après x = 1, l’écart grandit"], ["on lit l’écart en x = 1,5, degré après degré", "écart lu en x = 1,5"]], [10.8, ["ln(1 + x) : bloqué à x = 1"], ["en x = 1,5 : écart 0,54 avec T₂, mais 17,0 avec T₁₅", "écart 0,54 avec T₂, 17,0 avec T₁₅"], {t:"R = 1", c:M.RD}]]); }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var inn = p.x > a.L - 10 && p.x < a.R + 10 && p.y > a.T - 6 && p.y < G.b + 6; if (t === "move"){ c.cv.style.cursor = inn ? "ew-resize" : "default"; return; } if (t === "up"){ st.drag = false; return; } if (t === "down" && inn){ stop(); st.drag = true; } if (st.drag){ xs.set(D.clamp(Math.round(a.ix(p.x) * 20) / 20, +xs.el.min, +xs.el.max)); k.redraw(); } });
    /* formule : au plus trois derniers termes, le nouveau en orange */
    function terme(E, j, prem, col){ var v = E.c(j), neg = v < 0, s = (prem ? (neg ? "−" : "") : (neg ? " − " : " + ")), d = E.d(j), o; if (j === 0) return [{t:s + "1", c:col}]; var num = j === 1 ? "x" : "x" + M.sup(j); if (j === 1 || d === "1") return [{t:s + num, c:col}]; o = [{t:s, c:col}, {n:[num], d:[d], c:col}]; return s ? o : [o[1]]; }
    function formule(E, n, mx){ var J = [], j; for (j = 0; j <= n; j++) if (E.c(j)) J.push(j); if (!J.length) return ["0"]; var out = [], tete = J.length <= mx ? J : J.slice(0, mx - 1), q = J[J.length - 1]; tete.forEach(function(j, i){ out = out.concat(terme(E, j, i === 0, j === q ? M.AM : null)); }); if (J.length > mx){ out.push(" + … "); out = out.concat(terme(E, q, false, M.AM)); if (out.length > 1 && E.c(q) > 0 || true) out[out.length - (E.d(q) === "1" ? 1 : 2)].t = (E.c(q) < 0 ? " − " : " + "); if (E.d(q) === "1") out[out.length - 1].t = " + x" + M.sup(q); } return out; }
    function IX(n){ return "T" + String(n).replace(/\d/g, function(d){ return "₀₁₂₃₄₅₆₇₈₉"[+d]; }); }
    function bor(z){ var a = -M.fl(z[0], 1), b = M.fl(z[1], 1); return [a, b]; }
    function render(ctx, W){
      var q = fs.value, E = TY[q], nv = st.nv, n = Math.floor(nv + 1e-9), x = xs.value, HL = M.halo(ctx), dk = D.dk(ctx), hd = st.hd, i, w = E.w; if (demo.on) n = st.aff; while (n > 0 && !E.c(n)) n--; var pose1 = Math.abs(nv - (demo.on ? st.aff : Math.round(nv))) < 1e-3;
      var z = zone(q, n), fx = E.f(x), tx = T(E, n, x), ec = Math.abs(fx - tx), txv = Tv(E, nv, x), hors = E.R && Math.abs(x) > 1, dd = Math.min(-z[0], z[1]) < 1 ? 2 : 1, za = M.fl(z[0], dd), zb = M.fl(z[1], dd);
      function lz(){ return "de " + (z[2] ? "moins de " + M.n(w[0], 1) : M.nf(za, dd)) + " à " + (z[3] ? "plus de " + M.n(w[1], 1) : M.nf(zb, dd)); } function pe(v){ return v === 0 ? "0" : v < 0.0095 ? M.sg(v, 1, -4) : v < 0.95 ? M.sg(v, 2) : v < 9950 ? M.sg(v, 3, -3, 3) : M.sci(v, 2); }
      if (!hd) hd = [{alt:[[{t:IX(n), c:M.AM}, " colle à " + E.n + (z[2] && z[3] ? " partout ici" : " " + lz())], [{t:IX(n), c:M.AM}, (z[2] && z[3] ? " : partout ici" : " : " + lz())]]}, isFinite(fx) ? ["zone verte : écart inférieur à 0,01"] : ["en x = " + M.n(x, 2) + ", " + E.n + " n’existe pas"]];
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), hg = 318; D.card(ctx, 10, y0, W - 20, hg);
      /* formule du polynôme */
      /* et, au bout de la ligne, l'écart lu au point x (écrit quand la courbe est arrivée) */
      if (pose1) st.Le = isFinite(fx) ? ["en x = " + M.n(x, 2) + " : écart " + pe(ec), "écart " + pe(ec)] : []; var Le = pose1 || demo.on ? st.Le || [] : [], LR = Le.length ? Le : isFinite(fx) ? ["en x = " + M.n(x, 2) + " : écart " + pe(ec), "écart " + pe(ec)] : [], F0, rs = 0, mx;   /* dans la démo, l’écart du degré affiché reste écrit jusqu’au degré suivant */
      for (i = 0; i < 2; i++){ rs = (LR.length ? D.tw(ctx, LR[i], 15, 800) : 0) + 14; for (mx = 5; mx >= 3; mx--){ F0 = [{t:IX(n), c:M.AM}, "(x) = "].concat(formule(E, n, mx)); if (M.lay(ctx, F0, 18).w <= W - 46 - rs || (i && mx === 3)) break; } if (mx >= 3) break; }
      ctx.save(); if (!pose1) ctx.globalAlpha *= 0.38; M.F(ctx, F0, 24, y0 + 26, 18, {a:"left", mw:W - 46 - rs}); ctx.restore(); if (Le.length) D.T(ctx, Le[Math.min(i, 1)], W - 22, y0 + 26, {s:15, w:800, c:M.RD, a:"right"});
      var L = 44, R = W - 24, pxt = q === "sin" || q === "cos" ? 50 : 56, sxt = M.step((w[1] - w[0]) * pxt / (R - L)), xt9 = E.R ? M.ticks(w[0], w[1], sxt).map(function(v){ return [v, Math.abs(v - 1) < 1e-9 ? "" : M.tk(v, M.dec(sxt))]; }) : null, a = G.a = M.axes(ctx, {L:L, R:R, T:y0 + 52, B:y0 + hg - 26, x0:w[0], x1:w[1], y0:w[2], y1:w[3], xl:"x", yl:"y", xt:xt9, px:pxt}), XX = a.X(x);
      /* ---- zones d'accord, même axe des x ---- */
      var yc = y0 + hg + 8, hc = H - 10 - yc; D.card(ctx, 10, yc, W - 20, hc); var T2 = yc + 32, B2 = H - 17, rh = (B2 - T2) / (NM + 1); G.b = B2;
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "#fbfcfe"; ctx.fillRect(L, T2, R - L, B2 - T2); ctx.strokeStyle = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i <= NM + 1; i++){ var yy = Math.round(T2 + i * rh) + 0.5; ctx.moveTo(L, yy); ctx.lineTo(R, yy); } ctx.stroke(); });
      if (E.R){ var u0 = a.X(-1), u1 = a.X(1); [[a.T, a.B], [T2, B2]].forEach(function(v){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,120,100,.10)" : "rgba(192,50,29,.055)"; ctx.fillRect(L, v[0], u0 - L, v[1] - v[0]); ctx.fillRect(u1, v[0], R - u1, v[1] - v[0]); }); M.dotline(ctx, u0, v[0], u0, v[1], M.RD, 1.8, [6, 4]); M.dotline(ctx, u1, v[0], u1, v[1], M.RD, 1.8, [6, 4]); }); }
      var lim = Math.min(NM, demo.on ? st.aff : Math.floor(nv + 1e-3)); for (i = 0; i <= lim; i++){ var zi = zone(q, i), cur = i === lim, yy = T2 + i * rh, xa = a.X(zi[0]), xb = a.X(zi[1]); D.raw(ctx, function(){ var g = dk ? D.nhex(M.GR) : M.GR; ctx.fillStyle = cur ? g : D.rgba(g, dk ? 0.5 : 0.42); D.rr(ctx, xa, yy + 1, Math.max(2, xb - xa), rh - 1.5, 2.5); ctx.fill(); }); }
      [0, 3, 6, 9, 12, 15].forEach(function(i){ if (Math.abs(i - lim) < 2) return; D.T(ctx, String(i), L - 7, T2 + (i + 0.5) * rh, {s:12.5, w:600, c:D.MUT, a:"right"}); }); D.T(ctx, String(lim), L - 6, T2 + (lim + 0.5) * rh, {s:15, w:800, c:M.GR, a:"right"}); 
      /* ---- courbes ---- */
      var zc = zone(q, lim), gx0 = a.X(zc[0]), gx1 = a.X(zc[1]); D.raw(ctx, function(){ ctx.fillStyle = D.rgba(dk ? D.nhex(M.GR) : M.GR, dk ? 0.18 : 0.11); ctx.fillRect(gx0, a.T, gx1 - gx0, a.B - a.T); }); [gx0, gx1].forEach(function(g){ if (g > a.L + 1 && g < a.R - 1){ D.line(ctx, [[g, a.T], [g, a.B]], D.rgba(M.GR, 0.22), 1); if (lim > 0) D.line(ctx, [[g, T2], [g, T2 + lim * rh]], D.rgba(M.GR, 0.55), 1.3, [3, 3]); } });
      M.txt(ctx, ["zone d’accord (écart < 0,01) selon le degré n", "accord à 0,01 près, selon n"], L, yc + 17, 14.5, W - 26 - L, {a:"left", c:M.GR, halo:HL, hw:6}); D.T(ctx, "n", L - 7, yc + 17, {s:15, w:800, c:D.INK, a:"right"});
      if (E.dom != null) M.dotline(ctx, a.X(-1), a.T, a.X(-1), a.B, D.MUT, 1, [2, 3]);
      M.curve(ctx, a, E.f, E.pole ? [[w[0], 0.999], [1.001, w[1]]] : [[E.dom != null ? E.dom + 1e-6 : w[0], w[1]]], M.BL, 7, {al:0.5, n:700}); M.curve(ctx, a, function(v){ return Tv(E, nv, v); }, [[w[0], w[1]]], M.AM, 3.4, {n:700});
      /* écart au point x */
      var Yf = a.Y(fx), Yt = a.Y(txv), dans = Yt > a.T && Yt < a.B, Yc = D.clamp(Yt, a.T, a.B), fin = isFinite(fx), Yh = [a.Y(0), Yc].concat(fin ? [D.clamp(Yf, a.T, a.B)] : []), Ya = Math.min.apply(null, Yh), Yb = Math.max.apply(null, Yh); D.line(ctx, [[XX, Ya], [XX, Yb]], D.MUT, 1.2, [3, 4]); if (fin){ M.clip(ctx, a, function(){ D.line(ctx, [[XX, Yf], [XX, Yc]], M.RD, 5); }); if (dans) M.dot(ctx, XX, Yt, M.AM, 5.5); else if (!(Yt <= a.T && Yf <= a.T || Yt >= a.B && Yf >= a.B)) D.arrow(ctx, XX, D.clamp(D.lerp(Yc, Yf, 0.35), a.T, a.B), XX, Yt < a.T ? a.T + 3 : a.B - 3, M.RD, 4, 13); M.dot(ctx, XX, D.clamp(Yf, a.T + 3, a.B - 3), M.BL, 6); }
      if (!demo.on){ var yh0 = a.Y(0); [-1, 1].forEach(function(s){ ctx.fillStyle = D.INK; ctx.beginPath(); ctx.moveTo(XX + s * 18, yh0); ctx.lineTo(XX + s * 11, yh0 - 5); ctx.lineTo(XX + s * 11, yh0 + 5); ctx.closePath(); if (XX + s * 18 < a.R && XX + s * 18 > a.L) ctx.fill(); }); M.dot(ctx, XX, yh0, D.INK, 4.5); if (fin && dans) M.dot(ctx, XX, Yt, M.AM, 5.5); if (fin) M.dot(ctx, XX, D.clamp(Yf, a.T + 3, a.B - 3), M.BL, 6); }
      /* noms : à côté des courbes, jamais dessus */
      var ob = M.obs(), Y00 = a.Y(0), fT = function(v){ return Tv(E, nv, v); }; ob.l(a.L, Y00, a.R, Y00, 1).l(a.X(0), a.T, a.X(0), a.B, 1).l(XX, Ya, XX, Yb, 1).p(XX, D.clamp(Yf, a.T, a.B), 9); ob.c(a, E.f, E.dom != null ? E.dom + 1e-6 : w[0], E.pole ? 0.999 : w[1], 4.5, 200); if (E.pole) ob.c(a, E.f, 1.001, w[1], 4.5, 100); ob.c(a, fT, w[0], w[1], 2.5, 200); if (E.R) ob.l(a.X(-1), a.T, a.X(-1), a.B, 1.5).l(a.X(1), a.T, a.X(1), a.B, 1.5); if (fin) ob.l(XX, D.clamp(Yf, a.T, a.B), XX, Yc, 3);
      var sn8 = W < 400 ? 14.5 : 16, C8 = q === "sin" ? [[a.X(-1.35), a.Y(0.62)], [a.X(-1.35), a.Y(0.95)]] : q === "ln" ? [[a.X(0) + 8, a.Y(-0.5), "left"], [a.X(0) + 8, a.Y(-0.9), "left"]] : q === "exp" ? [[a.L + 10, a.T + 16, "left"]] : q === "cos" ? [[a.X(3.14), a.Y(0.6)], [a.X(-3.14), a.Y(0.6)], [a.X(3.14), a.Y(1.6)]] : q === "geo" ? [[a.X(0) + 8, a.Y(-1), "left"]] : [[a.X(0) + 8, a.Y(-0.5), "left"]];
      M.lab(ctx, st.lab, "nom" + q, E.n, C8.concat([[a.R - 10, a.T + 16, "right"], [a.L + 10, a.T + 16, "left"], [a.R - 10, a.B - 16, "right"], [a.L + 10, a.B - 16, "left"], [a.L + 10, Y00 - 40, "left"], [a.R - 10, Y00 + 40, "right"]]), ob, a, {s:sn8, c:M.BL});
      if (E.R) D.T(ctx, "x = 1", a.X(1), a.B + 13, {s:14, w:800, c:M.RD});   /* place fixe : sous la ligne rouge, à la place de la graduation 1 */
      ro.set(0, M.htm(Math.abs(tx) >= 1e4 ? M.sci(tx, 3) : (M.ex(tx, 5) ? "" : "≈ ") + M.n(tx, 5))); ro.set(1, fin ? (M.ex(fx, 5) ? "" : "≈ ") + M.n(fx, 5) : "non défini"); ro.set(2, fin ? M.htm(ec < 1e-15 ? "0" : M.sg(ec, 3)) : "—"); ro.set(3, "[" + (z[2] ? "≤ " : "") + M.nf(za, dd) + " ; " + (z[3] ? "≥ " : "") + M.nf(zb, dd) + "]");
      note(E.R ? (hors ? "|x| > 1 : la série diverge. Ajouter des termes finit par éloigner Tₙ(x) de " + E.n + "." : "Pour |x| < 1, Tₙ(x) tend vers " + E.n + ". La zone d’accord s’élargit de plus en plus lentement et ne franchit pas durablement " + (q === "ln" ? "x = 1" : "|x| = 1") + ".") + (q === "ln" ? " Pourtant la courbe de ln(1 + x) n’a rien de particulier en x = 1." : q === "atan" ? " Pourtant arctan x n’a rien de particulier en ±1." : "") : (demo.on ? st.aff : Math.round(sn.value)) === 1 ? "Degré 1 : c’est la tangente en 0, la droite qui approche le mieux f près de 0." : "Pour " + E.n + ", la zone d’accord s’élargit sans limite : quel que soit x, Tₙ(x) finit par tendre vers f(x).", E.R && hors ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.T += dt; demo.step(dt);
      if (!demo.on){ var E = TY[fs.value], g = Math.round(sn.value); if (st.run){ st.tour += dt; if (Math.abs(st.nv - g) < 1e-6 && st.tour > 0.9){ st.tour = 0; var m = g + 1; while (m <= NM && !E.c(m)) m++; if (m <= NM) sn.set(m); else st.run = false; } } var v = Math.min(dt, 0.1) * 2.6 * Math.max(1, Math.abs(g - st.nv)); st.nv = st.nv < g ? Math.min(g, st.nv + v) : Math.max(g, st.nv - v); }
      paint(); }).play();
  }
});
})();
})();
