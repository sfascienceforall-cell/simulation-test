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
  M.tk = function(v, d){ return !v ? "0" : Math.abs(v) >= 1000 ? (v < 0 ? "−" : "") + M.th(Math.abs(v)) : M.nf(v, d); };
  M.dec = function(st){ return Math.max(0, -Math.floor(Math.log10(st) + 1e-9)); };
  M.axes = function(ctx, o){ var dk = D.dk(ctx), L = o.L, R = o.R, T = o.T, B = o.B, a = {L:L, R:R, T:T, B:B, x0:o.x0, x1:o.x1, y0:o.y0, y1:o.y1}, s = o.s || 13;
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    var sx = o.sx || M.step((o.x1 - o.x0) * (o.px || 44) / (R - L)), sy = o.sy || M.step((o.y1 - o.y0) * (o.py || 40) / (B - T)), xt = o.xt || M.ticks(o.x0, o.x1, sx).map(function(v){ return [v, M.tk(v, M.dec(sx))]; }), yt = o.yt || M.ticks(o.y0, o.y1, sy).map(function(v){ return [v, M.tk(v, M.dec(sy))]; });
    D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "#fbfcfe"; ctx.fillRect(L, T, R - L, B - T); ctx.strokeStyle = dk ? "rgba(130,160,210,.15)" : "rgba(19,35,58,.075)"; ctx.lineWidth = 1; ctx.beginPath(); xt.forEach(function(t){ var p = Math.round(a.X(t[0])) + 0.5; ctx.moveTo(p, T); ctx.lineTo(p, B); }); yt.forEach(function(t){ var p = Math.round(a.Y(t[0])) + 0.5; ctx.moveTo(L, p); ctx.lineTo(R, p); }); ctx.stroke();
      ctx.strokeStyle = dk ? "rgba(150,180,230,.25)" : "rgba(19,35,58,.18)"; ctx.strokeRect(L + 0.5, T + 0.5, R - L - 1, B - T - 1); });
    var ax = dk ? "#8a97aa" : "#7a8696"; D.raw(ctx, function(){ if (o.y0 < 0 && o.y1 > 0) D.line(ctx, [[L, a.Y(0)], [R, a.Y(0)]], ax, 1.6); var zx = o.zx || 0; if (o.x0 < zx && o.x1 > zx) D.line(ctx, [[a.X(zx), T], [a.X(zx), B]], ax, 1.6); });
    /* étiquettes : on en saute si elles se touchent, en gardant le zéro */
    var xe = o.xl ? R + 4 - D.tw(ctx, o.xl, s + 1, 800) - 6 : R + 14, last = -1e9, wm = 0; xt.forEach(function(t){ wm = Math.max(wm, D.tw(ctx, t[1] || "", s, 600)); }); var gp = xt.length > 1 ? a.X(xt[1][0]) - a.X(xt[0][0]) : 1e9, ke = Math.max(1, Math.ceil((wm + 9) / gp)), i0 = 0; xt.forEach(function(t, i){ if (t[0] === 0) i0 = i; });
    if (o.nx !== false) xt.forEach(function(t, i){ if (!t[1] || (i - i0) % ke) return; var w = D.tw(ctx, t[1], s, 600), x = a.X(t[0]); if (x - w / 2 < last + 6 || x + w / 2 > xe || x - w / 2 < 12) return; last = x + w / 2; D.T(ctx, t[1], x, B + 13, {s:s, w:600, c:t[2] || D.MUT}); });
    if (o.xl) D.T(ctx, o.xl, R + 4, B + 13, {s:s + 1, w:800, c:o.xc || D.INK, a:"right"});
    var ly = 1e9, ky = 1; if (o.ny !== false) yt.forEach(function(t){ if (!t[1]) return; var y = a.Y(t[0]); if (y > ly - s - 3 || (o.yl && y < T + 17)) return; ly = y; D.T(ctx, t[1], L - 6, y, {s:s, w:600, c:t[2] || D.MUT, a:"right"}); });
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
/* Mathématiques BA1 · chapitre 4 : intégrales */
/* 1 ---- Riemann ---- */
var R1 = {
  x2: {n: "f(x) = x² sur [0 ; 3]", f: function(x){ return x * x; }, a: 0, b: 3, I: 9, y1: 10},
  sin: {n: "f(x) = sin x sur [0 ; π]", f: Math.sin, a: 0, b: PI, I: 2, y1: 1.4},
  exp: {n: "f(x) = eˣ sur [0 ; 2]", f: Math.exp, a: 0, b: 2, I: Math.exp(2) - 1, y1: 8},
  inv: {n: "f(x) = 1/x sur [1 ; 5]", f: function(x){ return 1 / x; }, a: 1, b: 5, I: Math.log(5), y1: 1.3},
  sqrt: {n: "f(x) = √x sur [0 ; 4]", f: Math.sqrt, a: 0, b: 4, I: 16 / 3, y1: 2.5}
};
SFA.sim({
  id: "um-c04-riemann", ch: "c04", tag: "Sommes de Riemann",
  titre: "L'intégrale comme limite de sommes de rectangles",
  resume: "Coupe [a ; b] en n bandes et verse l'aire de chaque rectangle dans l'éprouvette : la somme se rapproche du trait « intégrale exacte ». Glisse le point d'échantillonnage et compare les vitesses de convergence.",
  but: "Choisis la fonction, la méthode et n. « Remplir » verse les rectangles un à un dans l'éprouvette de droite. Glisse un point noir à l'intérieur d'un rectangle : tu passes en mode « libre » (point ξ placé à la fraction θ de chaque bande). En bas, l'erreur en fonction de n (échelles log) : la pente révèle 1/n ou 1/n². Défi : en mode libre, trouve θ qui donne l'intégrale à 0,1 % près.",
  aRetenir: "∫<sub>a</sub><sup>b</sup> f(x) dx = lim<sub>n→∞</sub> Σ f(ξᵢ)Δx avec Δx = (b − a)/n et ξᵢ dans la i-ème bande. Pour une fonction croissante, la somme de gauche sous-estime et celle de droite surestime ; leur erreur décroît comme 1/n, celle du point milieu et des trapèzes comme 1/n² (droite deux fois plus pentue en échelle log).",
  piege: "L'intégrale est une aire algébrique : la partie sous l'axe Ox compte négativement. Une aire (positive) s'obtient avec ∫|f|. Et le θ « parfait » trouvé pour un n ne marche plus pour un autre n.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.9}); lay2(c, 0.9, 1.3);
    var fs = k.select("Fonction", [["x2", "x² sur [0 ; 3]"], ["sin", "sin x sur [0 ; π]"], ["exp", "eˣ sur [0 ; 2]"], ["inv", "1/x sur [1 ; 5]"], ["sqrt", "√x sur [0 ; 4]"]], "x2", function(){ won = false; });
    var md = k.seg("Méthode", [["g", "Gauche"], ["d", "Droite"], ["m", "Milieu"], ["t", "Trapèzes"], ["l", "Libre θ"]], "g"), n = k.slider("Nombre n de bandes", 1, 100, 1, 6, "");
    var th = 0.3, fill = {on: false, p: 1}, won = false;
    var lp = k.loop(function(dt){ fill.p += dt * Math.max(0.6, 6 / n.value) * 0.5; if (fill.p >= 1){ fill.p = 1; lp.pause(); } k.redraw(); });
    k.button("▶ Remplir l'éprouvette", function(){ fill.p = 0; lp.play(); }, true);
    var ro = k.readouts(["Somme Sₙ", "Intégrale exacte I", "Erreur Sₙ − I", "Erreur relative"]), nt = k.note("", "");
    function theta(m){ return m === "g" ? 0 : m === "d" ? 1 : m === "m" ? 0.5 : th; }
    function sum(T, m, N){ var h = (T.b - T.a) / N, s = 0; for (var i = 0; i < N; i++){ var x0 = T.a + i * h; s += m === "t" ? (T.f(x0) + T.f(x0 + h)) / 2 : T.f(x0 + theta(m) * h); } return s * h; }
    var G = null, grab = false; c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (!G) return; var T = R1[fs.value], N = n.value, h = (T.b - T.a) / N;
      if (t === "down"){ grab = false; var x = G.ix(p.x); if (x > T.a && x < T.b && p.y > G.T && p.y < G.B){ grab = true; md.set("l"); } }
      if ((t === "down" || t === "drag") && grab){ var x2 = G.ix(p.x), i = cl(Math.floor((x2 - T.a) / h), 0, N - 1); th = Math.round(cl((x2 - T.a - i * h) / h, 0, 1) * 1000) / 1000; md.set("l"); k.redraw(); }
      if (t === "up") grab = false;
    });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, T = R1[fs.value], N = n.value, h = (T.b - T.a) / N, m = md.value, H = c.H, h1 = Math.round(H * 0.62), gw = 64;
      var ax = axIn(c, {x: 0, y: 0, w: c.W - gw, h: h1}, {x0: T.a - (T.b - T.a) * 0.05, x1: T.b + (T.b - T.a) * 0.05, y0: -T.y1 * 0.06, y1: T.y1, xl: "x", yl: "y", t: 12, b: 26}); G = ax;
      var shown = Math.ceil(fill.p * N - 1e-9), part = 0, s = sum(T, m, N);
      for (var i = 0; i < N; i++){ var x0 = T.a + i * h, x1 = x0 + h, on = i < shown, y, ar;
        ctx.save(); ctx.globalAlpha = on ? 1 : 0.25; ctx.beginPath();
        if (m === "t"){ ctx.moveTo(ax.X(x0), ax.Y(0)); ctx.lineTo(ax.X(x0), ax.Y(T.f(x0))); ctx.lineTo(ax.X(x1), ax.Y(T.f(x1))); ctx.lineTo(ax.X(x1), ax.Y(0)); ctx.closePath(); ar = (T.f(x0) + T.f(x1)) / 2 * h; }
        else { y = T.f(x0 + theta(m) * h); ctx.rect(ax.X(x0), ax.Y(y), ax.X(x1) - ax.X(x0), ax.Y(0) - ax.Y(y)); ar = y * h; }
        ctx.fillStyle = i === shown - 1 && fill.p < 1 ? "rgba(224,122,31,.55)" : "rgba(194,106,12,.25)"; ctx.fill(); ctx.strokeStyle = P.amber; ctx.lineWidth = N > 40 ? 0.6 : 1.3; ctx.stroke(); ctx.restore();
        if (on) part += ar;
        if (m !== "t" && N <= 40){ var xs = x0 + theta(m) * h; D.dot(c, ax.X(xs), ax.Y(T.f(xs)), N > 20 ? 2.5 : 3.5, P.ink); D.line(c, ax.X(xs), ax.Y(0), ax.X(xs), ax.Y(T.f(xs)), "rgba(15,27,45,.25)", 1, [2, 3]); }
      }
      D.fn(c, ax, T.f, P.acc, 3);
      if (m === "l" && N <= 40){ var xh = T.a + th * h; hnd(c, ax.X(xh), ax.Y(T.f(xh)), P.ink, "θ = " + F(th, 2)); }
      /* éprouvette */
      var tx = c.W - gw + 18, tw = 26, tt = ax.T + 10, tb = ax.B, top = Math.max(T.I, s) * 1.2, lv = function(v){ return tb - v / top * (tb - tt); };
      ctx.save(); ctx.fillStyle = "rgba(194,106,12,.55)"; ctx.fillRect(tx, lv(Math.max(0, part)), tw, tb - lv(Math.max(0, part))); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx, tt - 6); ctx.lineTo(tx, tb); ctx.lineTo(tx + tw, tb); ctx.lineTo(tx + tw, tt - 6); ctx.stroke(); ctx.restore();
      D.line(c, tx - 6, lv(T.I), tx + tw + 6, lv(T.I), P.green, 2.4); D.text(c, "I", tx + tw + 9, lv(T.I), {size: 12, color: P.green, align: "left", math: true});
      D.text(c, "Sₙ", tx + tw / 2, tt - 14, {size: 11, color: P.amber, math: true});
      /* erreur relative en fonction de n (log-log) */
      var bb = {x: 0, y: h1, w: c.W, h: H - h1}, xt = [[0, "1"], [Math.log10(2), "2"], [Math.log10(5), "5"], [1, "10"], [Math.log10(20), "20"], [Math.log10(50), "50"], [2, "100"]], yt = [[0, "100 %"], [-2, "1 %"], [-4, "0,01 %"], [-6, "10⁻⁴ %"], [-8, ""]];
      var ax2 = axBox(c, bb, {x0: 0, x1: 2, y0: -8, y1: 0.3, xt: xt, yt: yt, l: 54, t: 22, b: 30, xb: true});
      D.text(c, "n (échelle log)", ax2.R, ax2.B + 22, {size: 10.5, color: "#2c3a4e", align: "right"});
      D.text(c, "Erreur relative |Sₙ − I| / I", 8, h1 + 8, {size: 10.5, color: "#5f6b7a", align: "left", weight: 700});
      var meths = [["g", P.blue, "gauche"], ["m", P.green, "milieu"], ["t", P.violet, "trapèzes"]]; if (m === "d" || m === "l") meths.push([m, P.amber, m === "d" ? "droite" : "libre"]);
      meths.forEach(function(q){ ctx.save(); ctx.beginPath(); ctx.rect(ax2.L, ax2.T, ax2.R - ax2.L, ax2.B - ax2.T); ctx.clip(); ctx.strokeStyle = q[1]; ctx.lineWidth = q[0] === m ? 3 : 1.6; ctx.globalAlpha = q[0] === m ? 1 : 0.55; ctx.beginPath(); var st = false; for (var j = 1; j <= 100; j++){ var e = Math.abs(sum(T, q[0], j) - T.I) / T.I, ly = Math.log10(Math.max(e, 1e-12)); st ? ctx.lineTo(ax2.X(Math.log10(j)), ax2.Y(ly)) : ctx.moveTo(ax2.X(Math.log10(j)), ax2.Y(ly)); st = true; } ctx.stroke(); ctx.restore(); });
      D.legend(c, meths.map(function(q){ return [q[1], q[2]]; }), ax2.L + 6, ax2.B - 6 - meths.length * 17 - 10, {});
      var er = Math.abs(s - T.I) / T.I; D.dot(c, ax2.X(Math.log10(N)), ax2.Y(Math.log10(Math.max(er, 1e-12))), 5.5, P.red);
      ro.set(0, F(s, 5)); ro.set(1, F(T.I, 5)); ro.set(2, S.sci(s - T.I)); ro.set(3, F(er * 100, 3) + " %");
      if (m === "l"){ if (er < 1e-3){ won = true; nt.set("Défi réussi : avec θ = " + F(th, 3) + " et n = " + N + ", Sₙ = " + F(s, 4) + " colle à I = " + F(T.I, 4) + " (erreur " + F(er * 100, 3) + " %). Le théorème des valeurs intermédiaires garantit qu'un tel θ existe entre la somme de gauche et celle de droite. Change n : ce θ ne marche plus exactement !", "ok"); }
        else nt.set("Défi : glisse le point noir dans sa bande (θ entre 0 et 1) jusqu'à ce que Sₙ égale I à 0,1 % près. Actuellement " + (s < T.I ? "trop petit : " : "trop grand : ") + F(er * 100, 2) + " %.", "warn"); }
      else nt.set(m === "g" || m === "d" ? (T.f(T.a) < T.f(T.b) ? (m === "g" ? "f croissante : la somme de gauche sous-estime l'aire ; erreur en 1/n (droite de pente −1 en bas)." : "f croissante : la somme de droite surestime l'aire ; erreur en 1/n.") : (m === "g" ? "f décroissante : la somme de gauche surestime l'aire." : "f décroissante : la somme de droite sous-estime l'aire.")) + " Glisse un point noir pour le mode libre (défi)." : "Le point milieu et les trapèzes compensent en partie les erreurs : leur courbe d'erreur descend deux fois plus vite (pente −2 : erreur en 1/n²).", "");
    });
  }
});

(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 2 ---- théorème fondamental (refonte vague 7, 28/12/2026) : l'aire sous f se verse dans une cuve, le niveau trace F ; même échelle verticale : la hauteur de f est la pente de F ---- */
var FT = {
  cos:  {o:"cos x", n:"cos x", f:Math.cos, F:Math.sin, p:"sin x", x1:2 * Math.PI, y:[-1.3, 1.3], Y:[-1.45, 1.6], u:1, a0:Math.PI / 6, b0:Math.PI / 2, xt:[[0, "0"], [Math.PI / 2, "π/2"], [Math.PI, "π"], [3 * Math.PI / 2, "3π/2"], [2 * Math.PI, "2π"]]},
  quad: {o:"x² − 1", n:"x² − 1", f:function(x){ return x * x - 1; }, F:function(x){ return x * x * x / 3 - x; }, p:"x³/3 − x", x1:2.6, y:[-1.5, 6.2], Y:[-1.6, 4.6], u:2, a0:1, b0:2},
  gauss:{o:"e^(−x²)", n:"e^{−x²}", f:function(x){ return Math.exp(-x * x); }, F:null, p:null, x1:3, y:[-0.15, 1.2], Y:[-0.12, 1.15], u:0.5, a0:0.5, b0:1.5},
  arct: {o:"1/(1 + x²)", n:"1/(1 + x²)", f:function(x){ return 1 / (1 + x * x); }, F:Math.atan, p:"arctan x", x1:5, y:[-0.15, 1.2], Y:[-0.12, 1.6], u:0.5, a0:1, b0:3}
};
SFA.sim({
  id: "um-c04-theoreme-fondamental", ch: "c04", tag: "Théorème fondamental",
  titre: "Aire accumulée et pente : le théorème fondamental du calcul",
  resume: "L'aire sous f se verse dans une cuve : le niveau, c'est F(x). Chaque tranche f(x)·dx ajoutée fait monter F d'autant, donc la pente de F vaut f(x). Sous l'axe, l'aire compte en négatif et le niveau descend.",
  but: "Glisse x : l'aire de 0 à x remplit la cuve et F se trace. Compare la hauteur orange de f et la pente orange de F. Réduis dx : le quotient ΔF/dx s'approche de f(x). Puis choisis « De a à b » et glisse les deux bornes.",
  aRetenir: "Si F(x) = ∫<sub>a</sub><sup>x</sup> f(t) dt avec f continue, alors F′(x) = f(x) : F est une primitive de f. Conséquence : ∫<sub>a</sub><sup>b</sup> f = G(b) − G(a) pour n'importe quelle primitive G de f. Là où f > 0, F croît ; là où f < 0, F décroît.",
  piege: "Les primitives sont définies à une constante près : F(x) = x³/3 − x + C. Et certaines fonctions continues, comme e<sup>−x²</sup>, n'ont pas de primitive exprimable avec les fonctions usuelles : F existe quand même, c'est l'aire.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, drag:null, hd:null, run:false, fl:0}, G = {}, tick = M.clock(), TB = {}, PO = "#1a6fb0", NE = M.RD;
    var fs = k.select("Fonction f", Object.keys(FT).map(function(q){ return [q, FT[q].o]; }), "cos", function(){ stop(); init(); });
    var vu = k.seg("Vue", [["acc", "L'aire de 0 à x"], ["ab", "De a à b"]], "acc", stop);
    var sa = k.slider("Borne a", 0, 6.28, 0.01, 0.52, "", stop), saE = M.last(k), xs = k.slider("Position x", 0, 6.28, 0.01, 1.05, "", stop), xsE = M.last(k), sb = k.slider("Borne b", 0, 6.28, 0.01, 1.57, "", stop), sbE = M.last(k), dx = k.slider("Largeur dx de la dernière tranche", 0.02, 0.6, 0.01, 0.4, "", stop), dxE = M.last(k);
    k.button("Remplir de 0 à la fin", function(){ stop(); vu.set("acc"); xs.set(0); st.run = true; }, true);
    var demo = M.demo(k, [{d:18.4, f:acte1}, {d:9.6, f:acte2}], function(){ st.run = false; });
    var ro = k.readouts(["F(x) = ∫<sub>0</sub><sup>x</sup> f", "f(x)", "ΔF/dx (dernière tranche)", "Primitive"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; } }
    function init(){ var E = FT[fs.value]; [sa, xs, sb].forEach(function(s){ s.el.max = E.x1; }); sa.set(E.a0); sb.set(E.b0); xs.set(+(E.x1 * 0.4).toFixed(2)); dx.el.max = +(E.x1 / 10).toFixed(2); dx.set(E.x1 / 16); }
    /* F de la page : primitive exacte si elle existe, sinon intégrale numérique (Simpson, table) */
    function prim(q, x){ var E = FT[q]; if (E.F) return E.F(x); var n = 600, h = E.x1 / n, t = TB[q], i; if (!t){ t = [0]; for (i = 0; i < n; i++) t.push(t[i] + h / 6 * (E.f(i * h) + 4 * E.f((i + 0.5) * h) + E.f((i + 1) * h))); TB[q] = t; } i = Math.min(n - 1, Math.max(0, Math.floor(x / h))); var r = x - i * h; return t[i] + r / 6 * (E.f(i * h) + 4 * E.f(i * h + r / 2) + E.f(x)); }
    function pose(v, x, d){ if (fs.value !== "cos"){ fs.set("cos"); init(); } vu.set(v); if (v === "acc"){ xs.set(x); dx.set(d); } else { sa.set(x); sb.set(d); } }
    var P3 = Math.PI / 3;
    function acte1(t){ var x = M.keys(t, [[0, 0.02], [1.4, 0.3], [4, P3], [9.6, P3], [11.4, Math.PI / 2], [12.4, Math.PI / 2], [15.8, 2 * Math.PI]]), d = t < 5 ? 0.45 : t < 9 ? D.lerp(0.45, 0.02, D.ease(M.u(t, 5.2, 7.6))) : D.lerp(0.02, 0.3, M.e(t, 9.6, 10.4)); pose("acc", x, +d.toFixed(2)); st.pt = t > 7.9 && t < 9.6; st.sl = t > 4 && t < 9.6;
      st.hd = t < 1.4 ? [["À quelle vitesse l’aire grandit-elle ?"], ["l’aire sous f se verse dans la cuve : le niveau est F(x)", "l’aire se verse dans la cuve : c’est F(x)"]] : t > 4 && t < 7.9 ? "tr" : t >= 7.9 && t < 9.6 ? [["F′(π/3) = f(π/3) = ", {t:"0,5", c:M.AM}], ["la hauteur de f, c’est la pente de F"], null] : t >= 11.4 && t < 12.6 ? [["f = 0 : F est au plus haut"], ["pente nulle en x = π/2 ; F(π/2) = 1", "pente nulle en π/2 ; F(π/2) = 1"]] : t >= 12.6 && t < 15.6 && x < 4.6 ? [["f < 0 : F redescend"], ["sous l’axe, l’aire compte en négatif"], {t:"aire négative", c:M.RD}] : t >= 15.8 ? [["F′(x) = f(x)"], ["F est une primitive de f : ici F(x) = sin x"], {t:"pour tout x", c:M.GR}] : null; }
    function acte2(t){ var b = M.keys(t, [[0, Math.PI / 6 + 0.02], [0.8, 0.7], [4, Math.PI / 2], [9, Math.PI / 2]]); pose("ab", Math.PI / 6, b); st.pt = false; st.sl = false; st.hd = t < 1.4 ? [["Et l’aire de a à b ?"], ["a = π/6, b avance"]] : t > 4 ? [[{I:1, a:"a", b:"b"}, "cos x dx = 1 − 0,5 = ", {t:"0,5", c:M.AM}], ["F(b) − F(a) = sin(π/2) − sin(π/6)"], null] : null; }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var E = FT[fs.value], ab = vu.value === "ab", inn = p.x > a.L - 10 && p.x < a.R + 10 && p.y > a.T - 6 && p.y < G.b + 10; if (t === "move"){ c.cv.style.cursor = inn ? "ew-resize" : "default"; return; } if (t === "up"){ st.drag = null; return; } if (t === "down"){ if (!inn) return; stop(); st.drag = !ab ? "x" : Math.abs(a.X(sa.value) - p.x) <= Math.abs(a.X(sb.value) - p.x) ? "a" : "b"; } if (!st.drag) return;
      var x = D.clamp(a.ix(p.x), 0, E.x1), cr = (E.xt || []).map(function(z){ return z[0]; }); if (fs.value === "quad") cr = [0, 1, 2]; cr.forEach(function(z){ if (Math.abs(a.X(z) - a.X(x)) < 5) x = z; }); (st.drag === "x" ? xs : st.drag === "a" ? sa : sb).set(x); k.redraw(); });
    function nomx(E, x){ var r = null; if (fs.value === "cos") [[0, "0"], [1 / 6, "π/6"], [1 / 4, "π/4"], [1 / 3, "π/3"], [1 / 2, "π/2"], [2 / 3, "2π/3"], [1, "π"], [3 / 2, "3π/2"], [2, "2π"]].forEach(function(z){ if (Math.abs(x - z[0] * Math.PI) < 1e-9) r = z[1]; }); return r || M.n(x, 2); }
    function v4(v, d){ return M.n(v, d == null ? 2 : d); } function sg(v, d){ return M.ex(v, d == null ? 2 : d) ? " = " : " ≈ "; }
    function render(ctx, W){
      var q = fs.value, E = FT[q], ab = vu.value === "ab", HL = M.halo(ctx), dk = D.dk(ctx), hd = st.hd, i, xa = ab ? sa.value : 0, xb = ab ? sb.value : xs.value, Fx = function(x){ return prim(q, x); }, F1 = Fx(xa), F2 = Fx(xb), fx = E.f(xb), d = Math.min(dx.value, xb), dF = F2 - Fx(xb - d), tau = d > 1e-9 ? dF / d : fx, tr = !ab && d > 1e-9;
      M.show(saE, ab); M.show(sbE, ab); M.show(xsE, !ab); M.show(dxE, !ab);
      if (!hd) hd = ab ? [{alt:[[{I:1, a:"a", b:"b"}, "f(x) dx = F(b) − F(a)" + sg(F2 - F1), {t:v4(F2 - F1), c:M.AM}], [{I:1, a:"a", b:"b"}, "f(x) dx" + sg(F2 - F1), {t:v4(F2 - F1), c:M.AM}]]}, ["a = " + nomx(E, xa) + ", b = " + nomx(E, xb) + (xb < xa ? " : b < a, le signe change" : fx < 0 && E.f((xa + xb) / 2) < 0 ? " : sous l’axe, l’aire compte en négatif" : " : la variation du niveau entre a et b")]] : [["F(x)" + sg(F2), {t:v4(F2), c:F2 < -1e-9 ? NE : PO}], ["aire sous f de 0 à x = " + nomx(E, xb) + " ; débit f(x)" + sg(fx) + v4(fx), "de 0 à x = " + nomx(E, xb) + " ; f(x)" + sg(fx) + v4(fx)]];
      else if (hd === "tr") hd = [[{n:["ΔF"], d:["dx"]}, sg(tau, 3), {t:v4(tau, 3), c:M.AM}, "  →  f(x) = 0,5"], ["une tranche f(x)·dx de plus ; dx = " + M.n(d, 2), "tranche f(x)·dx ; dx = " + M.n(d, 2)]];
      var y0 = M.head(ctx, W, hd[0], hd[1], hd[2]), h1 = 238, L = 44, cu = W < 420 ? 62 : 76, R = W - 24 - cu, yc = y0 + h1 + 8; D.card(ctx, 10, y0, W - 20, h1); D.card(ctx, 10, yc, W - 20, H - 10 - yc);
      /* même nombre de pixels par unité sur les deux graphes */
      var T1 = y0 + 16, B1 = y0 + h1 - 26, T2 = yc + 18, B2 = H - 38, u = Math.min((B1 - T1) / (E.y[1] - E.y[0]), (B2 - T2) / (E.Y[1] - E.Y[0])), pd = E.x1 * 0.02, tk = E.xt || null, a = G.a = M.axes(ctx, {L:L, R:R, T:T1, B:B1, x0:-pd, x1:E.x1 + pd, y0:E.y[0], y1:E.y[0] + (B1 - T1) / u, sy:E.u, xt:tk, yl:" "}), b = M.axes(ctx, {L:L, R:R, T:T2, B:B2, x0:-pd, x1:E.x1 + pd, y0:E.Y[0], y1:E.Y[0] + (B2 - T2) / u, sy:E.u, xt:tk, xl:tk ? null : "x", yl:" "}); G.b = B2; if (tk) D.T(ctx, "x", R + 12, B2 + 1, {s:14, w:800});
      D.T(ctx, "f", L - 18, T1 + 9, {s:19, w:800, c:M.BL}); D.T(ctx, "F", L - 18, T2 + 9, {s:19, w:800, c:M.GR});
      var pos = dk ? "rgba(90,170,230,.34)" : "rgba(26,111,176,.24)", neg = dk ? "rgba(240,110,95,.34)" : "rgba(192,50,29,.22)", XA = a.X(xa), XB = a.X(xb), lo = Math.min(xa, xb), hi = Math.max(xa, xb), sgn = xb < xa ? -1 : 1;
      /* aire signée */
      D.raw(ctx, function(){ M.area(ctx, a, function(x){ return Math.max(0, E.f(x)); }, null, lo, hi, sgn > 0 ? pos : neg, 240); M.area(ctx, a, function(x){ return Math.min(0, E.f(x)); }, null, lo, hi, sgn > 0 ? neg : pos, 240); });
      function signes(){ var s0 = null, d0 = lo, N = 160, j; for (j = 0; j <= N; j++){ var x = lo + (hi - lo) * j / N, s = E.f(x) * sgn > 0; if (s0 === null) s0 = s; if (s !== s0 || j === N){ var w = a.X(x) - a.X(d0), m = (d0 + x) / 2, hm = Math.abs(a.Y(E.f(m)) - a.Y(0)); if (w > 40 && hm > 26) D.T(ctx, s0 ? "+" : "−", a.X(m), a.Y(E.f(m) * 0.45), {s:22, w:800, c:s0 ? PO : NE}); s0 = s; d0 = x; } } } signes();
      if (tr){ D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(255,190,110,.55)" : "rgba(224,138,30,.55)"; var g = a.X(xb - d), y = a.Y(fx), z = a.Y(0); ctx.fillRect(g, Math.min(y, z), XB - g, Math.abs(y - z)); }); }
      M.curve(ctx, a, E.f, [[-pd, E.x1 + pd]], M.BL, 4, {n:500});
      /* F : tracée jusqu'à x (entière en vue a, b) */
      M.curve(ctx, b, Fx, [[0, E.x1]], M.GR, 2.4, {al:ab || !demo.on ? 0.35 : 0, n:400}); M.curve(ctx, b, Fx, [ab ? [lo, hi] : [0, xb]], M.GR, 4.2, {n:400});
      /* ---- cuve et tuyau ---- */
      var qx = W - 22 - cu + 12, qw = cu - 14, cx = qx + qw / 2, Z0 = b.Y(0), N2 = b.Y(F2), N1 = b.Y(F1), eau = dk ? "rgba(90,150,210,.38)" : "rgba(150,190,226,.55)", eau2 = dk ? "rgba(90,170,230,.75)" : "rgba(26,111,176,.62)", bas = B2 + 4;
      D.raw(ctx, function(){ D.rr(ctx, qx, T2 - 4, qw, bas - T2 + 4, 7); ctx.fillStyle = dk ? "rgba(160,190,230,.08)" : "rgba(215,227,240,.38)"; ctx.fill(); ctx.save(); D.rr(ctx, qx + 2, T2 - 4, qw - 4, bas - T2 + 2, 6); ctx.clip(); ctx.fillStyle = eau; ctx.fillRect(qx, Math.max(Z0, N2) === N2 ? N2 : Z0, qw, bas); var rf = ab ? N1 : Z0; if (ab){ ctx.fillStyle = eau; ctx.fillRect(qx, Math.min(N1, Z0), qw, Math.max(0, Z0 - Math.min(N1, Z0))); }
        if (N2 < rf){ ctx.fillStyle = eau2; ctx.fillRect(qx, N2, qw, rf - N2); } else if (N2 > rf + 0.5){ ctx.fillStyle = dk ? "rgba(240,110,95,.22)" : "rgba(192,50,29,.13)"; ctx.fillRect(qx, rf, qw, N2 - rf); ctx.strokeStyle = dk ? "rgba(240,130,115,.55)" : "rgba(192,50,29,.5)"; ctx.lineWidth = 1.3; ctx.beginPath(); for (var h = rf - qw; h < N2 + qw; h += 9){ ctx.moveTo(qx, h + qw); ctx.lineTo(qx + qw, h); } ctx.save(); ctx.beginPath(); ctx.rect(qx, rf, qw, N2 - rf); ctx.clip(); ctx.beginPath(); for (h = rf - qw; h < N2 + qw; h += 9){ ctx.moveTo(qx, h + qw); ctx.lineTo(qx + qw, h); } ctx.stroke(); ctx.restore(); }
        if (tr && Math.abs(dF) > 1e-6){ var Np = b.Y(F2 - dF); ctx.fillStyle = dk ? "rgba(255,190,110,.75)" : "rgba(224,138,30,.7)"; ctx.fillRect(qx, Math.min(N2, Np), qw, Math.abs(N2 - Np)); }
        ctx.fillStyle = dk ? "rgba(230,240,255,.6)" : "rgba(255,255,255,.95)"; ctx.fillRect(qx, N2 - 0.8, qw, 1.8); ctx.fillStyle = D.lin(ctx, qx, 0, qx + qw, 0, [[0, "rgba(255,255,255,.28)"], [0.25, "rgba(255,255,255,0)"], [0.8, "rgba(255,255,255,0)"], [1, "rgba(255,255,255,.22)"]]); ctx.fillRect(qx, T2, qw, bas); ctx.restore();
        ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(qx, T2 - 8); ctx.lineTo(qx, bas - 7); ctx.quadraticCurveTo(qx, bas, qx + 7, bas); ctx.lineTo(qx + qw - 7, bas); ctx.quadraticCurveTo(qx + qw, bas, qx + qw, bas - 7); ctx.lineTo(qx + qw, T2 - 8); ctx.stroke(); });
      if (!ab){ /* débitmètre et tuyau : l'eau descend si f > 0, remonte si f < 0 */
        var my = T1 + 24, pw = 13, py0 = my + 21, py1 = T2 + 16; st.fl += (st.dt || 0) * fx * 46 * Math.min(1, E.x1 / 6.28) * (E.u === 2 ? 0.4 : 1); var fr = Math.min(1, Math.abs(fx) / (E.u === 2 ? 3 : 1));
        D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, cx - pw / 2, 0, cx + pw / 2, 0, dk ? [[0, "#33415a"], [0.5, "#4a5b78"], [1, "#2a3548"]] : [[0, "#c3cedb"], [0.45, "#f1f5f9"], [1, "#b3c0cf"]]); ctx.fillRect(cx - pw / 2, py0 - 4, pw, py1 - py0 + 4); ctx.save(); ctx.beginPath(); ctx.rect(cx - pw / 2 + 2, py0 - 4, pw - 4, py1 - py0 + 4); ctx.clip(); if (fr > 0.01){ ctx.fillStyle = fx > 0 ? (dk ? "rgba(90,170,230,.9)" : "rgba(26,111,176,.75)") : (dk ? "rgba(240,120,105,.85)" : "rgba(192,50,29,.6)"); var ww = (pw - 4) * Math.max(0.2, fr); ctx.fillRect(cx - ww / 2, py0 - 4, ww, py1 - py0 + 4); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2; ctx.lineCap = "round"; var sp = 17, of = ((st.fl % sp) + sp) % sp, s = fx > 0 ? 1 : -1; for (var yy = py0 - sp + of; yy < py1 + sp; yy += sp){ ctx.beginPath(); ctx.moveTo(cx - 3, yy - 2 * s); ctx.lineTo(cx, yy + 2 * s); ctx.lineTo(cx + 3, yy - 2 * s); ctx.stroke(); } } ctx.restore(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - pw / 2, py0 - 4); ctx.lineTo(cx - pw / 2, py1); ctx.moveTo(cx + pw / 2, py0 - 4); ctx.lineTo(cx + pw / 2, py1); ctx.stroke(); });
        if (fx > 0.02 * E.y[1] && N2 > py1) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(90,170,230,.75)" : "rgba(26,111,176,.55)"; var ww = (pw - 4) * Math.max(0.2, fr); ctx.fillRect(cx - ww / 2, py1, ww, N2 - py1); });
        if (fx < 0) D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(160,185,220,.35)" : "rgba(120,145,175,.35)"; ctx.fillRect(cx - pw / 2, py1, pw, Math.max(0, N2 + 14 - py1)); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(cx - pw / 2, py1); ctx.lineTo(cx - pw / 2, Math.max(py1, N2 + 14)); ctx.moveTo(cx + pw / 2, py1); ctx.lineTo(cx + pw / 2, Math.max(py1, N2 + 14)); ctx.stroke(); });
        D.box(ctx, qx - 5, my - 21, qw + 10, 44, "#e6eaf0", 8); D.T(ctx, "débit f(x)", cx, my - 11, {s:W < 420 ? 11.5 : 12.5, w:800, c:D.MUT}); D.lcd(ctx, qx, my - 2, qw, 20, v4(fx), 15); }
      M.dotline(ctx, qx, Z0, qx + qw, Z0, D.INK, 1.6, [5, 3]); D.T(ctx, ab ? "cuve" : "0", ab ? cx : qx + qw - 9, ab ? bas + 13 : Z0 - 9, {s:13, w:800, c:D.INK}); if (!ab) D.T(ctx, "F(x)", cx, bas + 13, {s:15, w:800, c:M.GR});
      /* niveau reporté */
      if (!ab) M.dotline(ctx, b.X(xb), N2, qx, N2, M.GR, 1.8, [5, 4]);
      if (ab){ [[xa, F1, "a"], [xb, F2, "b"]].forEach(function(z){ var X = a.X(z[0]); M.clip(ctx, a, function(){ D.line(ctx, [[X, a.T], [X, a.B]], D.MUT, 1.3, [4, 4]); }); D.line(ctx, [[X, T2], [X, b.Y(z[1])]], D.MUT, 1.1, [2, 4]); M.dotline(ctx, X, b.Y(z[1]), qx, b.Y(z[1]), M.GR, 1.8, [5, 4]); });
        var bx = R - 12; if (Math.abs(N2 - N1) > 8) D.arrow(ctx, bx, N1, bx, N2, M.AM, 4, 12); M.dot(ctx, b.X(xa), N1, M.GR, 6); M.dot(ctx, b.X(xb), N2, M.GR, 6.5);
        var tg = "F(b) − F(a)" + sg(F2 - F1) + v4(F2 - F1), wt = D.tw(ctx, tg, 16, 800), yt = D.clamp((N1 + N2) / 2, T2 + 12, B2 - 12); D.T(ctx, tg, bx - 12, yt, {s:16, w:800, c:M.AM, a:"right", halo:HL, hw:5});
        [[xa, F1, "F(a)"], [xb, F2, "F(b)"]].forEach(function(z, j){ var up = (j ? N2 <= N1 : N1 < N2), t0 = z[2] + sg(z[1]) + v4(z[1]), w0 = D.tw(ctx, t0, 14, 800); D.T(ctx, t0, D.clamp(b.X(z[0]) - 8, L + w0 + 4, R - 4), b.Y(z[1]) + (up ? -14 : 15), {s:14, w:800, c:M.GR, a:"right", halo:HL, hw:5}); });
        [[xa, "a", D.INK], [xb, "b", D.INK]].forEach(function(z){ if (demo.on) M.dot(ctx, a.X(z[0]), a.Y(0), z[2], 7); else M.grabIn(ctx, a, a.X(z[0]), a.Y(0), z[2], st.T, "h"); D.T(ctx, z[1], a.X(z[0]) + (z[1] === (xa <= xb ? "a" : "b") ? -15 : 15), a.Y(0) + (E.f(z[0]) >= 0 ? 15 : -14), {s:17, w:800, c:D.INK, halo:HL, hw:5}); }); }
      else { /* hauteur de f = pente de F */
        var Yf = a.Y(fx), Y0 = a.Y(0); D.line(ctx, [[XB, Y0], [XB, Yf]], M.AM, 5.5); M.dot(ctx, XB, Yf, M.AM, 6.5); var X2 = b.X(xb), ux = b.X(1) - b.X(0), lg = Math.min(78, (R - L) * 0.26), n = Math.hypot(ux, u * fx), vx = ux / n * lg, vy = -u * fx / n * lg; D.line(ctx, [[XB, Math.max(Y0, Yf)], [XB, N2]], D.MUT, 1.1, [2, 4]);
        M.clip(ctx, b, function(){ D.line(ctx, [[X2 - vx, N2 - vy], [X2 + vx, N2 + vy]], M.AM, 3.6); });
        var K1 = X2 + ux, hb = K1 < R - 4 ? 1 : -1; if (Math.abs(fx) * u > 7){ var xk = X2 + hb * ux, yk = N2 - hb * u * fx; M.clip(ctx, b, function(){ D.line(ctx, hb > 0 ? [[X2, N2], [xk, N2]] : [[X2, N2], [X2, yk]], M.AM, 1.8, [4, 3]); D.line(ctx, hb > 0 ? [[xk, N2], [xk, yk]] : [[X2, yk], [xk, yk]], M.AM, hb > 0 ? 5.5 : 1.8, hb > 0 ? null : [4, 3]); if (hb < 0) D.line(ctx, [[X2, N2], [X2, yk]], M.AM, 5.5); }); if (ux > 26) D.T(ctx, "1", (X2 + xk) / 2, (hb > 0 ? N2 : yk) + (fx > 0 ? 13 : -12) * 1, {s:14, w:800, c:M.AM, halo:HL}); }
        var gch = XB > (L + R) / 2 + 20, fv = "f(x)" + sg(fx) + v4(fx), wf = D.tw(ctx, fv, 16, 800), fy = Math.abs(Yf - Y0) > 24 ? (Yf + Y0) / 2 : Y0 + (fx >= 0 ? 16 : -16); if (gch ? XB - 12 - wf < L : XB + 12 + wf > R) gch = !gch; D.T(ctx, fv, XB + (gch ? -12 : 12), D.clamp(fy, T1 + 12, B1 - 12), {s:16, w:800, c:M.AM, a:gch ? "right" : "left", halo:HL, hw:5});
        var pt = "pente" + sg(fx) + v4(fx), wp = D.tw(ctx, pt, 16, 800), g2 = X2 > (L + R) / 2, px = g2 ? X2 - 12 : X2 + 14, haut = N2 - T2 > 44; if (g2 ? px - wp < L : px + wp > R) { g2 = !g2; px = g2 ? X2 - 12 : X2 + 14; } var pyy = fx > 0 ? (g2 ? N2 - 20 : (hb > 0 && ux > 30 ? N2 + 32 : N2 + 22)) : (g2 ? N2 + 22 : N2 - 22); if (pyy < T2 + 10) pyy = N2 + 24; D.T(ctx, pt, px, D.clamp(pyy, T2 + 11, B2 - 11), {s:16, w:800, c:M.AM, a:g2 ? "right" : "left", halo:HL, hw:5});
        M.dot(ctx, X2, N2, M.GR, 7); if (!demo.on) M.grabIn(ctx, a, XB, Y0, D.INK, st.T, "h"); }
      var nf = "f(x) = " + E.n; D.T(ctx, nf, q === "quad" ? L + 10 : R - 10, T1 + 14, {s:15, w:800, c:M.BL, a:q === "quad" ? "left" : "right", halo:HL});
      ro.set(0, (M.ex(ab ? F2 - F1 : F2, 4) ? "" : "≈ ") + v4(ab ? F2 - F1 : F2, 4)); ro.set(1, (M.ex(fx, 4) ? "" : "≈ ") + v4(fx, 4)); ro.set(2, ab ? "—" : (M.ex(tau, 4) ? "" : "≈ ") + v4(tau, 4)); ro.set(3, E.p ? "F(x) = " + E.p : "pas de formule usuelle");
      note(ab ? "La même différence s’obtient avec n’importe quelle primitive G : la constante C disparaît dans G(b) − G(a)." : (E.p ? "" : "e<sup>−x²</sup> n’a pas de primitive exprimable avec les fonctions usuelles, mais F existe : c’est l’aire. ") + "Les deux graphes ont la même échelle verticale : pour un pas de 1, la tangente à F monte exactement de la hauteur orange de f.", "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (st.run){ var E = FT[fs.value], v = xs.value + dt * E.x1 / 8; if (v >= E.x1){ v = E.x1; st.run = false; } xs.set(v); } paint(); }).play();
  }
});
})();

/* 3 ---- aire entre courbes ---- */
var C3 = {
  par: {n: "x² et x + 2", f: function(x){ return x * x; }, g: function(x){ return x + 2; }, x0: -2, x1: 3, y0: -1, y1: 6, a: -1, b: 2, ex: 4.5},
  rac: {n: "√x et x²", f: function(x){ return Math.sqrt(x); }, g: function(x){ return x * x; }, x0: -0.2, x1: 1.4, y0: -0.2, y1: 1.5, a: 0, b: 1, ex: 1 / 3},
  sc: {n: "sin x et cos x", f: Math.sin, g: Math.cos, x0: -0.3, x1: 6.5, y0: -1.4, y1: 1.4, a: PI / 4, b: 5 * PI / 4, ex: 2 * Math.SQRT2},
  cub: {n: "x et x³", f: function(x){ return x; }, g: function(x){ return x * x * x; }, x0: -1.6, x1: 1.6, y0: -1.8, y1: 1.8, a: -1, b: 1, ex: 0.5}
};
SFA.sim({
  id: "um-c04-aire-entre-courbes", ch: "c04", tag: "Aire entre deux courbes",
  titre: "Aire entre deux courbes : intégrale algébrique contre aire géométrique",
  resume: "Une tranche verticale balaie l'espace entre deux courbes : vert quand f est au-dessus, rouge sinon. Deux compteurs cumulent ∫(f − g) et ∫|f − g| ; glisse les bornes pour les faire diverger.",
  but: "Glisse les bornes a et b (poignées sur l'axe ; elles s'aimantent aux points d'intersection). « Balayer » fait défiler une tranche de hauteur f − g ; en bas, ses deux cumuls : l'intégrale algébrique (violet) et l'aire (noir). Défi 1 : place a et b sur deux intersections consécutives. Défi 2 : obtiens ∫(f − g) = 0 avec une aire d'au moins 0,5.",
  aRetenir: "Aire = ∫<sub>a</sub><sup>b</sup> |f(x) − g(x)| dx : on découpe aux points d'intersection (solutions de f = g) et on intègre « haut − bas » sur chaque morceau. Si f ≥ g sur [a ; b], l'aire est ∫(f − g). La tranche verticale de hauteur f(x) − g(x) et de largeur dx est l'élément d'aire.",
  piege: "∫(x − x³) dx sur [−1 ; 1] vaut 0 (les deux boucles se compensent) alors que l'aire vaut 1/2.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.9}); lay2(c, 0.9, 1.3);
    var DOM = {par: [-2, 3], rac: [0, 1.4], sc: [-0.3, 6.5], cub: [-1.6, 1.6]}, st = {a: -1, b: 2, sw: 1}, dfi = 0, wins = 0, won = false;
    var fs = k.select("Couple de courbes", [["par", "x² et x + 2"], ["rac", "√x et x²"], ["sc", "sin x et cos x"], ["cub", "x et x³"]], "par", function(v){ var T = C3[v]; st.a = T.a; st.b = T.b; st.sw = 1; won = false; });
    var lp = k.loop(function(dt){ st.sw += dt * 0.35; if (st.sw >= 1){ st.sw = 1; lp.pause(); } k.redraw(); });
    k.button("▶ Balayer de a à b", function(){ st.sw = 0; lp.play(); }, true);
    k.button("Défi suivant", function(){ dfi = dfi % 2 + 1; won = false; });
    var ro = k.readouts(["∫(f − g) (algébrique)", "Aire ∫|f − g|", "Intersections f = g", "Écart aire − intégrale"]), nt = k.note("", "");
    function inter(T, dom){ var out = [], N = 600, d = function(x){ return T.f(x) - T.g(x); }, p = d(dom[0]); if (Math.abs(p) < 1e-12) out.push(dom[0]); for (var i = 1; i <= N; i++){ var x = dom[0] + (dom[1] - dom[0]) * i / N, q = d(x); if (Math.abs(q) < 1e-12) out.push(x); else if (p * q < 0){ var lo = x - (dom[1] - dom[0]) / N, hi = x; for (var j = 0; j < 50; j++){ var mm = (lo + hi) / 2; if (d(lo) * d(mm) <= 0) hi = mm; else lo = mm; } out.push((lo + hi) / 2); } p = q; } return out.filter(function(v, i, a){ return !i || Math.abs(v - a[i - 1]) > 1e-6; }); }
    var G = null, grab = null; c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (!G) return; var T = C3[fs.value], dom = DOM[fs.value];
      if (t === "down"){ grab = null; var da = Math.abs(G.X(st.a) - p.x), db = Math.abs(G.X(st.b) - p.x); if (Math.min(da, db) < 22 && p.y > G.T && p.y < G.B) grab = da <= db ? "a" : "b"; }
      else if (t === "drag" && grab){ var x = cl(G.ix(p.x), dom[0], dom[1]); inter(T, dom).forEach(function(q){ if (Math.abs(G.X(q) - G.X(x)) < 10) x = q; }); st[grab] = x; st.sw = 1; k.redraw(); }
      else if (t === "up") grab = null;
      else if (t === "move") c.cv.style.cursor = (Math.abs(G.X(st.a) - p.x) < 22 || Math.abs(G.X(st.b) - p.x) < 22) ? "ew-resize" : "default";
    });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, T = C3[fs.value], dom = DOM[fs.value], A = Math.min(st.a, st.b), B = Math.max(st.a, st.b), H = c.H, h1 = Math.round(H * 0.6);
      var d = function(x){ return T.f(x) - T.g(x); }, xc = A + (B - A) * st.sw, its = inter(T, dom);
      var ax = axIn(c, {x: 0, y: 0, w: c.W, h: h1}, {x0: T.x0, x1: T.x1, y0: T.y0, y1: T.y1, xl: "x", yl: "y", t: 12, b: 26}); G = ax;
      var n = 300; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip();
      for (var i = 0; i < n; i++){ var x0 = A + (B - A) * i / n, x1 = A + (B - A) * (i + 1) / n, xm = (x0 + x1) / 2; if (xm > xc) break; ctx.fillStyle = d(xm) >= 0 ? "rgba(36,119,90,.30)" : "rgba(192,50,29,.28)"; ctx.beginPath(); ctx.moveTo(ax.X(x0), ax.Y(T.f(x0))); ctx.lineTo(ax.X(x1), ax.Y(T.f(x1))); ctx.lineTo(ax.X(x1), ax.Y(T.g(x1))); ctx.lineTo(ax.X(x0), ax.Y(T.g(x0))); ctx.closePath(); ctx.fill(); }
      ctx.restore();
      D.fn(c, ax, function(x){ return x < dom[0] - 1e-9 ? NaN : T.f(x); }, P.acc, 3); D.fn(c, ax, T.g, P.violet, 3);
      if (st.sw < 1){ var w = Math.max(4, (ax.X(B) - ax.X(A)) / 40), up = d(xc) >= 0; ctx.save(); ctx.fillStyle = up ? P.green : P.red; ctx.globalAlpha = 0.8; ctx.fillRect(ax.X(xc) - w / 2, ax.Y(Math.max(T.f(xc), T.g(xc))), w, Math.abs(ax.Y(T.f(xc)) - ax.Y(T.g(xc)))); ctx.restore(); D.label(c, "f − g = " + F(d(xc), 2), ax.X(xc), ax.Y(Math.max(T.f(xc), T.g(xc))) - 14, {color: up ? P.green : P.red, size: 10.5}); }
      its.forEach(function(q){ if (q >= T.x0 && q <= T.x1) D.dot(c, ax.X(q), ax.Y(T.f(q)), 4, P.ink); });
      hnd(c, ax.X(A), ax.Y(0), P.amber, "a"); hnd(c, ax.X(B), ax.Y(0), P.amber, "b");
      D.label(c, "f(x) = " + T.n.split(" et ")[0], ax.L + 8, ax.T + 10, {color: P.acc, align: "left", math: true, size: 12}); D.label(c, "g(x) = " + T.n.split(" et ")[1], ax.L + 8, ax.T + 30, {color: P.violet, align: "left", math: true, size: 12});
      /* cumuls I(x) et A(x) */
      var NN = 160, Ic = [0], Ac = [0], hx = (B - A) / NN; for (i = 0; i < NN; i++){ var xa = A + i * hx, xb = xa + hx, m1 = d(xa), m2 = d((xa + xb) / 2), m3 = d(xb); Ic.push(Ic[i] + hx * (m1 + 4 * m2 + m3) / 6); Ac.push(Ac[i] + hx * (Math.abs(m1) + 4 * Math.abs(m2) + Math.abs(m3)) / 6); }
      var alg = Ic[NN], geo = Ac[NN], top = Math.max(geo, Math.abs(alg), 0.2) * 1.15, lo = Math.min(0, Math.min.apply(null, Ic)) * 1.15 - top * 0.05;
      var ax2 = axIn(c, {x: 0, y: h1, w: c.W, h: H - h1}, {x0: T.x0, x1: T.x1, y0: lo, y1: top, xl: "x", t: 20, b: 24});
      D.text(c, "Cumuls depuis a : ∫(f − g) (violet) et aire ∫|f − g| (noir)", 8, h1 + 8, {size: 10.5, color: "#5f6b7a", align: "left", weight: 700});
      var upto = Math.round(NN * st.sw);
      [[Ic, P.violet], [Ac, P.ink]].forEach(function(pr){ ctx.save(); ctx.strokeStyle = pr[1]; ctx.lineWidth = 2.6; ctx.beginPath(); for (var j = 0; j <= upto; j++){ var X = ax2.X(A + j * hx), Y = ax2.Y(pr[0][j]); j ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore(); D.dot(c, ax2.X(A + upto * hx), ax2.Y(pr[0][upto]), 4.5, pr[1]); });
      ro.set(0, F(alg, 4)); ro.set(1, F(geo, 4)); ro.set(2, its.length ? its.map(function(q){ return F(q, 3); }).join(" ; ") : "aucune"); ro.set(3, F(geo - alg, 4));
      if (dfi === 1){ var ok1 = false; for (i = 0; i + 1 < its.length; i++) if (Math.abs(A - its[i]) < 1e-6 && Math.abs(B - its[i + 1]) < 1e-6) ok1 = true;
        if (ok1){ if (!won){ won = true; wins++; } nt.set("Défi 1 réussi : entre deux intersections consécutives, f − g garde un signe, donc l'aire vaut |∫(f − g)| = " + F(geo, 4) + (Math.abs(geo - T.ex) < 1e-3 ? " (valeur exacte " + F(T.ex, 4) + ")." : "."), "ok"); }
        else { won = false; nt.set("Défi 1 : glisse a puis b sur deux points d'intersection consécutifs (points noirs : les poignées s'y aimantent).", "warn"); } }
      else if (dfi === 2){ var ok2 = Math.abs(alg) < 0.01 && geo >= 0.5;
        if (ok2){ if (!won){ won = true; wins++; } nt.set("Défi 2 réussi : ∫(f − g) = " + F(alg, 3) + " mais l'aire vaut " + F(geo, 3) + ". Les parties vertes et rouges se compensent exactement.", "ok"); }
        else { won = false; nt.set("Défi 2 : obtiens ∫(f − g) = 0 (à 0,01 près) avec une aire d'au moins 0,5 : il faut que [a ; b] contienne une partie verte et une partie rouge de même aire. Actuellement ∫ = " + F(alg, 3) + ", aire = " + F(geo, 3) + "." + (fs.value === "rac" ? " (Impossible avec √x et x² dans cette fenêtre : la partie rouge est trop petite. Change de couple.)" : ""), "warn"); } }
      else nt.set(Math.abs(alg - geo) > 1e-3 ? "Attention : les deux signes se compensent partiellement. L'intégrale algébrique " + F(alg, 3) + " ne donne pas l'aire " + F(geo, 3) + ". Clique « Défi suivant »." : "f ≥ g (ou g ≥ f) partout sur [a ; b] : l'intégrale et l'aire coïncident (au signe près). Clique « Défi suivant ».", Math.abs(alg - geo) > 1e-3 ? "warn" : "ok");
    });
  }
});

/* 4 ---- volumes de révolution (3D) ---- */
var S4 = {
  cone: {n: "Cône : f(x) = x sur [0 ; 3]", f: function(x){ return x; }, a: 0, b: 3, V: 9 * PI, nm: "cône", fm: "π∫₀³ x² dx = 9π"},
  sph: {n: "Sphère de rayon 3 : f(x) = √(9 − x²)", f: function(x){ return Math.sqrt(Math.max(0, 9 - x * x)); }, a: -3, b: 3, V: 36 * PI, nm: "sphère", fm: "π∫₋₃³ (9 − x²) dx = 36π = 4πr³/3"},
  par: {n: "Paraboloïde : f(x) = √x sur [0 ; 4]", f: function(x){ return Math.sqrt(x); }, a: 0, b: 4, V: 8 * PI, nm: "paraboloïde", fm: "π∫₀⁴ x dx = 8π"},
  vase: {n: "Vase : f(x) = 1 + 0,6·sin(1,5x) sur [0 ; 4]", f: function(x){ return 1 + 0.6 * Math.sin(1.5 * x); }, a: 0, b: 4, V: null, nm: "vase", fm: "π∫₀⁴ f(x)² dx (intégrale numérique)"}
};
SFA.sim({
  id: "um-c04-volumes-revolution", ch: "c04", tag: "Volumes de révolution (3D)",
  titre: "Volume d'un solide de révolution : empiler des disques",
  resume: "Fais tourner la courbe autour de l'axe Ox : le solide est une pile de disques d'aire πf(x)². Tourne la vue à la souris et fais varier le nombre de disques.",
  but: "Fais glisser la souris sur la vue 3D pour tourner. Choisis le solide, déplace le disque orange et augmente le nombre de disques empilés : le volume approché converge vers π∫f².",
  aRetenir: "V = π ∫<sub>a</sub><sup>b</sup> [f(x)]² dx (méthode des disques). Cône de rayon r et hauteur h : V = πr²h/3. Sphère : V = 4πr³/3. Chaque tranche d'épaisseur dx est un disque de volume πf(x)²dx.",
  piege: "On élève f au carré, pas la primitive : π(∫f)² ≠ π∫f². Et le résultat est en unités de longueur au cube (cm³).",
  build: function(k, S){
    var c = k.canvas(330), c2 = k.canvas(150), st = {az: 0.62, el: 0.38, drag: false, lx: 0, ly: 0}, MAT = [30, 63, 143];
    (function(){ var r0 = c.resize; c.resize = function(){ c.ratio = (c.cv.parentNode && c.cv.parentNode.clientWidth < 560) ? 0.95 : 0.66; r0(); }; c.resize(); })();
    var fs = k.select("Solide", [["cone", "Cône"], ["sph", "Sphère"], ["par", "Paraboloïde"], ["vase", "Vase"]], "cone", function(v){ var T = S4[v]; sx.el.min = T.a; sx.el.max = T.b; sx.set((T.a + T.b) / 2 + (T.b - T.a) * 0.15); });
    var sx = k.slider("Position du disque x", 0, 4, 0.01, 1.5, ""), nd = k.slider("Nombre de disques empilés", 1, 40, 1, 8, ""), show = k.toggle("Afficher la pile de disques", true), cut = k.toggle("Vue en coupe (demi-solide)", false);
    var ro = k.readouts(["Rayon f(x)", "Aire du disque πf(x)²", "Volume exact", "Volume de la pile", "Erreur de la pile"]), nt = k.note("", "ok");
    var lp = k.loop(function(dt){ if (!st.drag) st.az += dt * 0.2; k.redraw(); }); lp.play();
    k.button("Défi : erreur < 1 %", function(){ nd.set(1); show.set(true); lp.pause(); }, false);
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "grab";
    c.pointer(function(t, p){ if (t === "down"){ st.drag = true; st.lx = p.x; st.ly = p.y; lp.pause(); } else if (t === "drag"){ st.az += (p.x - st.lx) * 0.012; st.el = cl(st.el + (p.y - st.ly) * 0.01, -1.2, 1.2); st.lx = p.x; st.ly = p.y; k.redraw(); } else if (t === "up"){ st.drag = false; } });
    function proj(x, y, z, cx, cy, s){ var ca = Math.cos(st.az), sa = Math.sin(st.az), ce = Math.cos(st.el), se = Math.sin(st.el), X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + s * X, cy - s * (z * ce + Y * se), Y * ce - z * se]; }
    function shade(nx, ny, nz){ var ca = Math.cos(st.az), sa = Math.sin(st.az), ce = Math.cos(st.el), se = Math.sin(st.el), Xn = nx * ca - ny * sa, Yn = nx * sa + ny * ca, tw = nz * se - Yn * ce, up = nz * ce + Yn * se; var v = 0.42 + 0.34 * Math.abs(tw) + 0.2 * up - 0.1 * Xn; return cl(v, 0.12, 1); }
    k.draw(function(){
      c.clear(); c2.clear(); var T = S4[fs.value], ctx = c.ctx, a = T.a, b = T.b, mid = (a + b) / 2, rmax = 0, i, j; for (i = 0; i <= 60; i++) rmax = Math.max(rmax, T.f(a + (b - a) * i / 60));
      var s = Math.min(c.W * 0.86 / (b - a + 0.6), c.H * 0.9 / (2 * rmax + 0.4)), cx = c.W / 2, cy = c.H / 2 + 6, X0 = mid;
      var X = sx.value, n = nd.value, h = (b - a) / n;
      function ring(x, r, col, w, fill, th0, th1){ th0 = th0 == null ? 0 : th0; th1 = th1 == null ? 2 * PI : th1; ctx.beginPath(); for (var q = 0; q <= 56; q++){ var th = th0 + (th1 - th0) * q / 56, p = proj(x - X0, r * Math.cos(th), r * Math.sin(th), cx, cy, s); q ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); } if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (col){ ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); } }
      var a0 = proj(a - X0 - 0.5, 0, 0, cx, cy, s), a1 = proj(b - X0 + 0.7, 0, 0, cx, cy, s); D.line(c, a0[0], a0[1], a1[0], a1[1], "#9aa5b4", 1.4, [4, 4]); D.text(c, "x", a1[0] + 9, a1[1], {size:13, color:P.grey, math:true});
      /* surface : facettes triées de l'arrière vers l'avant */
      var NX = 40, NT = 36, quads = [], th0 = cut.value ? PI : 0, th1 = 2 * PI;
      for (i = 0; i < NX; i++){ var xa = a + (b - a) * i / NX, xb = a + (b - a) * (i + 1) / NX, fa = T.f(xa), fb = T.f(xb), fm = (fa + fb) / 2, dfx = (fb - fa) / (xb - xa);
        for (j = 0; j < NT; j++){ var t0 = th0 + (th1 - th0) * j / NT, t1 = th0 + (th1 - th0) * (j + 1) / NT, tm = (t0 + t1) / 2;
          var p1 = proj(xa - X0, fa * Math.cos(t0), fa * Math.sin(t0), cx, cy, s), p2 = proj(xb - X0, fb * Math.cos(t0), fb * Math.sin(t0), cx, cy, s), p3 = proj(xb - X0, fb * Math.cos(t1), fb * Math.sin(t1), cx, cy, s), p4 = proj(xa - X0, fa * Math.cos(t1), fa * Math.sin(t1), cx, cy, s);
          var nl = Math.hypot(dfx, 1), sh = shade(-dfx / nl, Math.cos(tm) / nl, Math.sin(tm) / nl);
          quads.push({p:[p1, p2, p3, p4], d:(p1[2] + p2[2] + p3[2] + p4[2]) / 4, sh:sh}); } }
      quads.sort(function(u, v){ return v.d - u.d; });
      if (cut.value){ /* plan de coupe z = 0 : profil plein */
        ctx.beginPath(); for (i = 0; i <= 40; i++){ var xq = a + (b - a) * i / 40, pq = proj(xq - X0, T.f(xq), 0, cx, cy, s); i ? ctx.lineTo(pq[0], pq[1]) : ctx.moveTo(pq[0], pq[1]); } for (i = 40; i >= 0; i--){ var xq2 = a + (b - a) * i / 40, pq2 = proj(xq2 - X0, -T.f(xq2), 0, cx, cy, s); ctx.lineTo(pq2[0], pq2[1]); } ctx.closePath(); ctx.fillStyle = "rgba(244,197,66,.35)"; ctx.fill(); ctx.strokeStyle = "rgba(194,106,12,.8)"; ctx.lineWidth = 1.4; ctx.stroke(); }
      quads.forEach(function(q){ var v = q.sh, r = Math.round(205 - (205 - MAT[0]) * (1 - v) * 1.05), g = Math.round(220 - (220 - MAT[1]) * (1 - v) * 1.05), bl = Math.round(248 - (248 - MAT[2]) * (1 - v) * 1.05), col = "rgba(" + r + "," + g + "," + bl + ",.94)"; ctx.beginPath(); ctx.moveTo(q.p[0][0], q.p[0][1]); for (var m = 1; m < 4; m++) ctx.lineTo(q.p[m][0], q.p[m][1]); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 0.6; ctx.stroke(); });
      if (cut.value){ ctx.beginPath(); for (i = 0; i <= 40; i++){ var xr = a + (b - a) * i / 40, pr2 = proj(xr - X0, T.f(xr), 0, cx, cy, s); i ? ctx.lineTo(pr2[0], pr2[1]) : ctx.moveTo(pr2[0], pr2[1]); } ctx.strokeStyle = "rgba(194,106,12,.9)"; ctx.lineWidth = 2; ctx.stroke(); }
      if (show.value){ for (i = 0; i < n; i++){ var xl = a + i * h, r = T.f(xl + h / 2); ring(xl, r, "rgba(194,106,12,.85)", 1.3, null, th0, th1); ring(xl + h, r, "rgba(194,106,12,.85)", 1.3, i === n - 1 ? "rgba(244,197,66,.28)" : null, th0, th1); } }
      ring(X, T.f(X), P.red, 2.8, "rgba(192,50,29,.28)", th0, th1); var pr = proj(X - X0, 0, 0, cx, cy, s); D.dot(c, pr[0], pr[1], 4, P.red);
      D.label(c, T.nm, 10, 10, {color:P.mat, align:"left", base:"top", size:13}); D.text(c, "glisse pour tourner", c.W - 10, c.H - 12, {size:10.5, color:P.grey, align:"right"});
      /* profil et rectangles des disques */
      var ax = D.axes(c2, {x0: a - 0.2, x1: b + 0.2, y0: -rmax * 1.2, y1: rmax * 1.2, hideZero: false, yl: "profil", t: 6, b: 24});
      if (show.value){ for (i = 0; i < n; i++){ var xl2 = a + i * h, rm = T.f(xl2 + h / 2); c2.ctx.fillStyle = "rgba(244,197,66,.32)"; c2.ctx.fillRect(ax.X(xl2), ax.Y(rm), ax.X(xl2 + h) - ax.X(xl2), ax.Y(-rm) - ax.Y(rm)); c2.ctx.strokeStyle = "rgba(194,106,12,.7)"; c2.ctx.lineWidth = 1; c2.ctx.strokeRect(ax.X(xl2), ax.Y(rm), ax.X(xl2 + h) - ax.X(xl2), ax.Y(-rm) - ax.Y(rm)); } }
      D.fn(c2, ax, T.f, P.acc, 2.8); D.fn(c2, ax, function(x){ return -T.f(x); }, "rgba(31,75,158,.4)", 1.8, [4, 3]); vl(c2, ax, X, P.red, [4, 3], 1.8);
      var Vex = T.V === null ? PI * simpson(function(x){ var v = T.f(x); return v * v; }, a, b, 600) : T.V, Vs = 0; for (i = 0; i < n; i++){ var rr = T.f(a + (i + 0.5) * h); Vs += PI * rr * rr * h; }
      var err = Math.abs(Vs - Vex) / Vex * 100;
      ro.set(0, F(T.f(X), 3)); ro.set(1, F(PI * T.f(X) * T.f(X), 3)); ro.set(2, F(Vex, 3) + " (" + (T.V === null ? "num." : "exact") + ")"); ro.set(3, show.value ? F(Vs, 3) + " (n = " + n + ")" : "—"); ro.set(4, show.value ? F(err, 2) + " %" : "—");
      nt.set(show.value ? (err < 1 ? "Erreur " + F(err, 2) + " % avec n = " + n + " disques : objectif atteint (moins de 1 %). Plus n est grand, plus la pile épouse le solide." : "Avec n = " + n + " disques l'erreur est " + F(err, 1) + " %. Défi : trouve le plus petit n qui donne moins de 1 %.") : "Active « Afficher la pile de disques » pour comparer la pile au volume exact.", show.value && err < 1 ? "ok" : "");
    });
  }
});

/* 5 ---- AUC pharmacocinétique + valeur moyenne ---- */
SFA.sim({
  id: "um-c04-auc-pharmaco", ch: "c04", tag: "Aire sous la courbe, valeur moyenne",
  titre: "Aire sous la courbe de concentration (AUC) et concentration moyenne",
  resume: "Un comprimé se dissout dans l'intestin, le médicament passe dans le sang puis est éliminé par les reins. La courbe de concentration se trace en direct ; l'aire sous la courbe mesure l'exposition, le rectangle de même aire donne la moyenne.",
  but: "Lance la prise : les points du schéma représentent le médicament (1 point ≈ 10 mg) dans l'intestin, le sang et l'urine. Glisse le curseur de temps ou l'horizon T directement sur le graphe. Défi : règle la dose et les constantes pour atteindre l'exposition ou la moyenne demandée.",
  aRetenir: "C(t) = [D·kₐ/(V(kₐ − kₑ))]·(e<sup>−kₑt</sup> − e<sup>−kₐt</sup>). AUC(0 → T) = ∫₀ᵀ C dt ; AUC(0 → ∞) = D/(V·kₑ) = D/Cl (clairance Cl = V·kₑ). Valeur moyenne de C sur [0 ; T] : (1/T) ∫₀ᵀ C(t) dt = AUC/T : le rectangle de hauteur moyenne a la même aire que la courbe. Intégrale impropre : ∫₀^∞ e<sup>−kt</sup> dt = 1/k.",
  piege: "L'AUC dépend de la dose et de la clairance, pas de la vitesse d'absorption : changer kₐ modifie le pic mais pas D/(V·kₑ). Modèle simplifié à un compartiment, absorption complète (biodisponibilité 100 %).",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.95}); lay2(c, 0.95, 1.4);
    var Dd = k.slider("Dose D", 100, 1000, 50, 500, "mg"), ka = k.slider("Absorption kₐ", 0.3, 3, 0.1, 1.2, "h⁻¹"), ke = k.slider("Élimination kₑ", 0.05, 0.6, 0.01, 0.2, "h⁻¹"), V = k.slider("Volume de distribution V", 20, 80, 5, 40, "L"), T = k.slider("Horizon T", 1, 24, 0.5, 12, "h");
    var mv = k.toggle("Montrer le rectangle de valeur moyenne", true);
    var tn = 0, lp = k.loop(function(dt){ tn += dt * 2.2; if (tn >= 24){ tn = 24; lp.pause(); } k.redraw(); });
    k.button("▶ Prendre le comprimé", function(){ tn = 0; lp.play(); }, true);
    var TG = [["auc", 100, 0, "AUC(0 → ∞) = 100 mg·h/L (± 2)"], ["moy", 5, 12, "concentration moyenne 5 mg/L sur [0 ; 12 h] (± 0,1)"], ["auc", 50, 0, "AUC(0 → ∞) = 50 mg·h/L avec un pic sous 6 mg/L"]], ti = -1, won = false, wins = 0;
    k.button("Défi suivant", function(){ ti = (ti + 1) % TG.length; won = false; if (TG[ti][2]) T.set(TG[ti][2]); });
    var ro = k.readouts(["C max (à t max)", "AUC(0 → T)", "AUC(0 → ∞) = D/(V·kₑ)", "Moyenne sur [0 ; T]"]), nt = k.note("", ""); lp.play();
    var R = rnd(5), dots = []; for (var i = 0; i < 100; i++) dots.push([R(), R(), R() * 6.283]);
    var G = null, grab = null; c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (!G) return;
      if (t === "down"){ grab = null; if (p.y > G.T - 10 && p.y < G.B + 10){ grab = Math.abs(G.X(T.value) - p.x) < 14 ? "T" : "t"; lp.pause(); } }
      if ((t === "down" || t === "drag") && grab){ var x = cl(G.ix(p.x), 0, 24); if (grab === "T") T.set(Math.max(1, Math.round(x * 2) / 2)); else tn = x; k.redraw(); }
      if (t === "up") grab = null;
    });
    k.draw(function(){
      c.clear(); var ctx = c.ctx, d = Dd.value, a = ka.value, e = ke.value, v = V.value, TT = T.value; if (Math.abs(a - e) < 0.03) a = e + 0.03;
      var A = d * a / (v * (a - e)), C = function(t){ return t < 0 ? 0 : A * (Math.exp(-e * t) - Math.exp(-a * t)); }, tm = Math.log(a / e) / (a - e), Cm = C(tm);
      var auc = A * ((1 - Math.exp(-e * TT)) / e - (1 - Math.exp(-a * TT)) / a), aucInf = d / (v * e), moy = auc / TT;
      var H = c.H, h1 = Math.round(H * 0.42), W = c.W, t = tn;
      var gut = d * Math.exp(-a * t), blood = v * C(t), out = Math.max(0, d - gut - blood);
      /* --- schéma : intestin → sang → reins / urine --- */
      var bw = Math.min(150, (W - 60) / 3), gy = 30, bh = h1 - 64, xs = [14, (W - bw) / 2, W - bw - 14];
      var boxes = [["INTESTIN", "#f1d9b5", "#b07a3c", gut], ["SANG (V = " + F(v, 0) + " L)", "#f6d0cc", "#b42318", blood], ["URINE (éliminé)", "#f4ecbf", "#9a7d12", out]];
      boxes.forEach(function(bx, j){ var x = xs[j]; D.panel(c, x, gy, bw, bh, {fill: bx[1], stroke: bx[2], radius: 14, shadow: true}); D.text(c, bx[0], x + bw / 2, gy - 10, {size: 10, color: bx[2], weight: 800});
        var nd = Math.min(100, Math.round(bx[3] / 10)), cols = j === 1 ? "#8d1b10" : j === 0 ? "#6236c4" : "#6236c4";
        for (var q = 0; q < nd; q++){ var p = dots[q], jx = Math.sin(t * 3 + p[2] + j) * 2.5, jy = Math.cos(t * 2.3 + p[2] * 1.7) * 2.5; D.dot(c, x + 10 + p[0] * (bw - 20) + jx, gy + 12 + p[1] * (bh - 24) + jy, 2.6, cols); }
        D.text(c, F(bx[3], 0) + " mg", x + bw / 2, gy + bh + 12, {size: 11, color: bx[2], weight: 800}); });
      if (gut > 5){ var px = xs[0] + bw * 0.25, py = gy + bh * 0.3, sz = 6 + 10 * gut / d; ctx.save(); ctx.translate(px, py); ctx.rotate(-0.5); D.rrect(c, -sz, -sz * 0.45, 2 * sz, 0.9 * sz, sz * 0.45); ctx.fillStyle = "#ffffff"; ctx.fill(); ctx.strokeStyle = "#6236c4"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.restore(); }
      var fl1 = a * gut, fl2 = e * blood;
      D.arrow(c, xs[0] + bw + 4, gy + bh / 2, xs[1] - 4, gy + bh / 2, "#6236c4", 1.5 + Math.min(5, fl1 / 60)); D.text(c, "kₐ", (xs[0] + bw + xs[1]) / 2, gy + bh / 2 - 12, {size: 12, color: "#6236c4", math: true, halo: true});
      D.arrow(c, xs[1] + bw + 4, gy + bh / 2, xs[2] - 4, gy + bh / 2, "#9a7d12", 1.5 + Math.min(5, fl2 / 60)); D.text(c, "kₑ (reins)", (xs[1] + bw + xs[2]) / 2, gy + bh / 2 - 12, {size: 11, color: "#9a7d12", halo: true});
      D.display(c, F(C(t), 2), xs[1] + bw / 2, gy + bh / 2, {w: Math.min(92, bw - 16), h: 40, caption: "C (mg/L)", size: 15});
      /* --- courbe de concentration --- */
      var ax = axIn(c, {x: 0, y: h1, w: W, h: H - h1}, {x0: 0, x1: 24, y0: 0, y1: Math.max(10, Math.ceil(Cm * 1.3)), stepX: 2, xl: "t (h)", yl: "C (mg/L)", t: 16}); G = ax;
      if (mv.value){ ctx.save(); ctx.fillStyle = "rgba(194,106,12,.14)"; ctx.fillRect(ax.X(0), ax.Y(moy), ax.X(TT) - ax.X(0), ax.Y(0) - ax.Y(moy)); ctx.restore(); hl(c, ax, moy, P.amber, [6, 4], 1.6); D.label(c, "moyenne " + F(moy, 2) + " mg/L", ax.X(TT) + (TT > 16 ? -6 : 6), ax.Y(moy) - 11, {color: P.amber, size: 10.5, align: TT > 16 ? "right" : "left"}); }
      fillArea(c, ax, C, function(){ return 0; }, 0, Math.min(TT, t), "rgba(31,75,158,.28)");
      D.fn(c, ax, function(x){ return x <= t ? C(x) : NaN; }, P.acc, 3.2); D.fn(c, ax, function(x){ return x >= t ? C(x) : NaN; }, "rgba(31,75,158,.3)", 2, [4, 4]);
      if (ti >= 0 && TG[ti][0] === "auc" && TG[ti][1] === 50) hl(c, ax, 6, P.red, [3, 3], 1.4);
      vl(c, ax, TT, "#8a95a3", [4, 4], 1.4); hnd(c, ax.X(TT), ax.T + 8, P.ink, "T"); pt(c, ax, tm, Cm, P.red, 4.5);
      D.dot(c, ax.X(t), ax.Y(C(t)), 6, P.red); D.line(c, ax.X(t), ax.B, ax.X(t), ax.Y(C(t)), "rgba(192,50,29,.4)", 1.2, [3, 3]);
      ro.set(0, F(Cm, 2) + " mg/L (t = " + F(tm, 1) + " h)"); ro.set(1, F(auc, 1) + " mg·h/L"); ro.set(2, F(aucInf, 1) + " mg·h/L"); ro.set(3, F(moy, 2) + " mg/L");
      if (ti >= 0){ var g = TG[ti], ok = g[0] === "auc" ? Math.abs(aucInf - g[1]) <= 2 && (g[1] !== 50 || Cm < 6) : Math.abs(TT - g[2]) < 1e-9 && Math.abs(moy - g[1]) <= 0.1;
        if (ok){ if (!won){ won = true; wins++; } nt.set("Défi réussi (" + wins + ") : " + g[3] + ". " + (g[0] === "auc" ? "AUC(0 → ∞) = D/(V·kₑ) = " + F(d, 0) + "/(" + F(v, 0) + " × " + F(e, 2) + ") = " + F(aucInf, 1) + " mg·h/L." : "Moyenne = AUC(0 → 12)/12 = " + F(auc, 1) + "/12 = " + F(moy, 2) + " mg/L."), "ok"); }
        else { won = false; nt.set("Défi : " + g[3] + ". " + (g[0] === "auc" ? (g[1] === 50 ? "Indice : kₐ ne change pas l'AUC mais abaisse le pic." : "Indice : AUC(0 → ∞) = D/(V·kₑ) ; kₐ n'y joue aucun rôle.") : "Garde T = 12 h ; la moyenne vaut AUC(0 → 12)/12."), "warn"); } }
      else nt.set("À l'horizon T = " + F(TT, 1) + " h, " + F(auc / aucInf * 100, 1) + " % de l'exposition totale est intégrée. Le rectangle orange (hauteur = moyenne) a la même aire que la zone bleue sous la courbe. Clique « Défi suivant ».", "");
    });
  }
});
})();
