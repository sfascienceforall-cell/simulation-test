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
/* Mathématiques BA1 · chapitre 5 : équations différentielles */
function rk4(f, x, y, h){ var k1 = f(x, y), k2 = f(x + h / 2, y + h / 2 * k1), k3 = f(x + h / 2, y + h / 2 * k2), k4 = f(x + h, y + h * k3); return y + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4); }
function traj(f, x0, y0, x1, n, stop){ var pts = [[x0, y0]], h = (x1 - x0) / n, x = x0, y = y0; for (var i = 0; i < n; i++){ var yn = rk4(f, x, y, h); x += h; if (!isFinite(yn) || Math.abs(yn) > 1e3 || (stop && stop(x, yn))) break; y = yn; pts.push([x, y]); } return pts; }
function poly(c, ax, pts, col, w, dash){ var ctx = c.ctx; if (pts.length < 2) return; ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 2, ax.R - ax.L, ax.B - ax.T + 4); ctx.clip(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineJoin = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(p, i){ i ? ctx.lineTo(ax.X(p[0]), ax.Y(p[1])) : ctx.moveTo(ax.X(p[0]), ax.Y(p[1])); }); ctx.stroke(); ctx.restore(); }

/* 1 ---- champ de directions et méthode d'Euler ---- */
var E1 = {
  exp: {n: "y′ = y/2", f: function(x, y){ return y / 2; }, w: [-1, 5, -4, 8], ex: function(x0, y0){ return function(x){ return y0 * Math.exp((x - x0) / 2); }; }, form: "y = y₀·e^((x − x₀)/2)"},
  lin: {n: "y′ = x − y", f: function(x, y){ return x - y; }, w: [-1, 5, -3, 5], ex: function(x0, y0){ var C = (y0 - x0 + 1) * Math.exp(x0); return function(x){ return x - 1 + C * Math.exp(-x); }; }, form: "y = x − 1 + C·e^(−x)"},
  log: {n: "y′ = 0,8·y(1 − y/4)", f: function(x, y){ return 0.8 * y * (1 - y / 4); }, w: [0, 8, -1, 6], ex: function(x0, y0){ return function(x){ return y0 === 0 ? 0 : 4 / (1 + ((4 - y0) / y0) * Math.exp(-0.8 * (x - x0))); }; }, form: "logistique : y → 4"},
  xy: {n: "y′ = x·y", f: function(x, y){ return x * y; }, w: [-3, 3, -4, 4], ex: function(x0, y0){ return function(x){ return y0 * Math.exp((x * x - x0 * x0) / 2); }; }, form: "y = y₀·e^((x² − x₀²)/2)"},
  circ: {n: "y′ = −x/y", f: function(x, y){ return -x / y; }, w: [-5, 5, -4, 4], ex: null, form: "x² + y² = R² (cercles)"}
};
SFA.sim({
  id: "um-c05-champ-directions", ch: "c05", tag: "Champ de directions (EDO)",
  titre: "Le champ de directions : voir toutes les solutions d'un coup",
  resume: "Chaque petit segment donne la pente imposée par l'équation y′ = f(x, y). Clique pour lâcher une condition initiale et compare la solution exacte à la méthode d'Euler.",
  but: "Clique ou fais glisser le point de départ sur le graphe : la courbe bleue suit les segments. La ligne orange est la méthode d'Euler (tangentes successives de pas h) : diminue h et regarde-la se coller à la solution.",
  aRetenir: "Une équation différentielle y′ = f(x, y) fixe la pente en chaque point ; une solution est une courbe tangente au champ en tout point, et une condition initiale y(x₀) = y₀ en choisit une. Euler : yₙ₊₁ = yₙ + h·f(xₙ, yₙ) ; l'erreur globale est proportionnelle à h.",
  piege: "Euler accumule les erreurs : sur y′ = −x/y il quitte les cercles et spirale vers l'extérieur ; un pas trop grand donne un résultat qualitativement faux.",
  build: function(k, S){
    var c = k.canvas(400), st = {x0: 0, y0: 1, prog: 1e9};
    var eq = k.select("Équation", [["exp", "y′ = y/2"], ["lin", "y′ = x − y"], ["log", "y′ = 0,8·y(1 − y/4) (logistique)"], ["xy", "y′ = x·y"], ["circ", "y′ = −x/y"]], "lin", function(v){ var w = E1[v].w; st.x0 = v === "log" ? 0 : v === "circ" ? 0 : (w[0] + w[1]) / 2 - (w[1] - w[0]) * 0.25; st.y0 = v === "circ" ? 2.5 : v === "log" ? 0.6 : 1; st.prog = 1e9; });
    var hh = k.slider("Pas d'Euler h", 0.05, 1, 0.05, 0.5, ""), tg1 = k.toggle("Solution (Runge–Kutta précise)", true), tg2 = k.toggle("Méthode d'Euler", true), tg3 = k.toggle("Segments du champ", true);
    var ro = k.readouts(["Pente imposée f(x₀, y₀)", "Solution en x = fin", "Euler en x = fin", "Écart Euler − solution"]), nt = k.note("", "");
    var lp = k.loop(function(dt){ st.prog += dt * 6; k.redraw(); if (st.prog > 1000) lp.pause(); });
    k.button("Rejouer Euler pas à pas", function(){ st.prog = 0; lp.play(); }, true);
    c.pointer(function(t, p){ if ((t === "down" || t === "drag") && st.ax){ var w = E1[eq.value].w; st.x0 = cl(st.ax.ix(p.x), w[0], w[1] - 0.05); st.y0 = cl(st.ax.iy(p.y), w[2], w[3]); st.prog = 1e9; k.redraw(); } });
    k.draw(function(){
      c.clear(); var T = E1[eq.value], w = T.w, ctx = c.ctx, ax = D.axes(c, {x0: w[0], x1: w[1], y0: w[2], y1: w[3], xl: "x", yl: "y"}); st.ax = ax;
      var nx = Math.max(8, Math.round((ax.R - ax.L) / 30)), ny = Math.max(6, Math.round((ax.B - ax.T) / 30)), i, j;
      if (tg3.value){ ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip(); for (i = 0; i < nx; i++) for (j = 0; j < ny; j++){
        var x = w[0] + (i + 0.5) / nx * (w[1] - w[0]), y = w[2] + (j + 0.5) / ny * (w[3] - w[2]), s = T.f(x, y); if (!isFinite(s)) continue;
        var dyp = (ax.Y(y + s * 0.01) - ax.Y(y)) / (ax.X(x + 0.01) - ax.X(x)); var nrm = Math.sqrt(1 + dyp * dyp), L = 11, ux = L / nrm, uy = L * dyp / nrm, X = ax.X(x), Y = ax.Y(y);
        var g = Math.min(1, Math.abs(s) / 3); ctx.strokeStyle = "rgba(" + Math.round(60 + 120 * g) + "," + Math.round(110 - 40 * g) + "," + Math.round(170 - 110 * g) + ",.62)"; ctx.lineWidth = 1.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X - ux, Y - uy); ctx.lineTo(X + ux, Y + uy); ctx.stroke(); }
        ctx.restore(); }
      var stop = eq.value === "circ" ? function(x, y){ return Math.abs(y) < 0.05; } : null, nF = 300;
      var fw = traj(T.f, st.x0, st.y0, w[1], Math.max(10, Math.round(nF * (w[1] - st.x0) / (w[1] - w[0]))), stop), bw = traj(T.f, st.x0, st.y0, w[0], Math.max(10, Math.round(nF * (st.x0 - w[0]) / (w[1] - w[0]))), stop);
      if (eq.value === "circ"){ var R = Math.sqrt(st.x0 * st.x0 + st.y0 * st.y0), ci = []; for (i = 0; i <= 200; i++){ var th = (st.y0 >= 0 ? 0 : PI) + PI * i / 200; ci.push([R * Math.cos(th), R * Math.sin(th)]); } if (tg1.value) poly(c, ax, ci, "rgba(30,63,143,.35)", 7); }
      if (tg1.value){ poly(c, ax, bw, P.acc, 3.2); poly(c, ax, fw, P.acc, 3.2); }
      var n = Math.min(400, Math.floor((w[1] - st.x0) / hh.value + 1e-9)), ep = [[st.x0, st.y0]], xe = st.x0, ye = st.y0, nShow = Math.min(n, Math.floor(st.prog));
      for (i = 0; i < n; i++){ var sl = T.f(xe, ye); if (!isFinite(sl) || Math.abs(ye) > 1e3) { n = i; break; } ye += hh.value * sl; xe += hh.value; ep.push([xe, ye]); }
      var shown = ep.slice(0, nShow + 1);
      if (tg2.value){ poly(c, ax, shown, P.amber, 2.4); shown.forEach(function(p, q){ if (p[1] > w[2] - 5 && p[1] < w[3] + 5) pt(c, ax, p[0], p[1], P.amber, q === shown.length - 1 && nShow < n ? 5.5 : 3.6); }); }
      pt(c, ax, st.x0, st.y0, P.red, 6.5); lab(c, "(x₀ ; y₀)", ax.X(st.x0) + 10, ax.Y(st.y0) - 14, P.red, 12, "left");
      lab(c, T.n, ax.L + 8, ax.T + 14, P.ink, 15, "left"); lab(c, T.form, ax.L + 8, ax.T + 34, "#6b7380", 12, "left");
      var xf = ep[ep.length - 1][0], yE = ep[ep.length - 1][1], yR = st.y0, yS = NaN;
      var sub = traj(T.f, st.x0, st.y0, xf, 400, stop); if (sub.length && Math.abs(sub[sub.length - 1][0] - xf) < 1e-6) yS = sub[sub.length - 1][1];
      if (T.ex && isFinite(yS)){ var ye0 = T.ex(st.x0, st.y0)(xf); if (isFinite(ye0)) yS = ye0; }
      ro.set(0, F(T.f(st.x0, st.y0), 3)); ro.set(1, isFinite(yS) ? "x = " + F(xf, 2) + " : " + F(yS, 3) : "—"); ro.set(2, "x = " + F(xf, 2) + " : " + F(yE, 3)); ro.set(3, isFinite(yS) ? F(yE - yS, 3) : "—");
      if (eq.value === "circ") nt.set("Les solutions sont des demi-cercles : x² + y² = R² (car y dy = −x dx). Le champ est vertical sur l'axe Ox (pente infinie) : la solution s'arrête avant y = 0. Euler spirale vers l'extérieur.", "warn");
      else if (hh.value >= 0.8 && eq.value === "log") nt.set("Un pas h trop grand pour la logistique : Euler peut osciller autour de l'équilibre y = 4 sans converger. Diminue h.", "warn");
      else nt.set("Euler : " + n + " pas de h = " + F(hh.value, 2) + ". En divisant h par 2, l'écart final est à peu près divisé par 2 (erreur globale ∝ h).", "");
    });
  }
});

(function(){
"use strict";
var M = window.MB35, D = M.D;
/* 2 ---- relaxation exponentielle (refonte vague 7, 28/12/2026) : un objet réel (café, condensateur, perfusion, noyaux, bactéries) et sa courbe ; l'écart perd 63 % à chaque τ, la tangente rejoint la limite τ plus loin ---- */
var RX = {
  cafe: {o:"Café qui refroidit (loi de Newton)", y:"T", u:"°C", tu:"min", t0:20, tr:[5, 40, 1], y0:90, yi:20, yr:[0, 100, 1], ir:[0, 60, 1], tm:100, ym:100, d:1, mu:[90, 60, 5], s:-1, li:"la pièce", sc:"cafe"},
  rc:   {o:"Condensateur qui se charge", y:"u", u:"V", tu:"s", t0:2, tr:[0.5, 4, 0.1], y0:0, yi:10, yr:[0, 12, 0.5], ir:[0, 12, 0.5], tm:10, ym:12.5, d:2, mu:[0, 5, 12], s:-1, li:"la source", sc:"rc"},
  per:  {o:"Perfusion continue (plateau)", y:"C", u:"mg/L", tu:"h", t0:4, tr:[1, 8, 0.1], y0:0, yi:10, yr:[0, 20, 0.5], ir:[0, 20, 0.5], tm:20, ym:20.5, d:2, mu:[0, 5, 18], s:-1, li:"le plateau", sc:"per"},
  eli:  {o:"Médicament éliminé (sans apport)", y:"C", u:"mg/L", tu:"h", t0:3, tr:[1, 8, 0.1], y0:16, yi:0, yr:[0, 20, 0.5], ir:null, tm:15, ym:20.5, d:2, mu:[16, 10, 4], s:-1, li:"zéro", sc:"per"},
  noy:  {o:"Noyaux radioactifs (phosphore 32)", y:"N", u:"%", tu:"j", t0:20.6, tr:[5, 40, 0.1], y0:100, yi:0, yr:[10, 100, 1], ir:null, tm:100, ym:105, d:1, mu:[100, 60, 30], s:-1, li:"zéro", sc:"noy"},
  bac:  {o:"Bactéries qui se multiplient (k > 0)", y:"N", u:"M/mL", tu:"min", t0:45, tr:[30, 90, 1], y0:2, yi:0, yr:[0, 5, 0.1], ir:null, tm:140, ym:48, d:1, mu:[2, 1, 3], s:1, li:"zéro", sc:"bac"}
};
SFA.sim({
  id: "um-c05-relaxation", ch: "c05", tag: "y′ = k(y − y∞)",
  titre: "Croissance, décroissance, refroidissement, perfusion : une seule équation",
  resume: "Un café refroidit, un condensateur se charge, une perfusion monte vers son plateau : la vitesse est toujours proportionnelle à l'écart qui reste. À chaque durée τ, l'écart perd 63 %.",
  but: "Lance le temps et regarde l'écart à la limite : il perd 63 % à chaque τ. Glisse le point de départ, la limite ou τ sur le graphe. La tangente rejoint toujours la limite une durée τ plus loin. Change d'objet : l'équation reste la même.",
  aRetenir: "y′ = k(y − y∞) a pour solution y(t) = y∞ + (y₀ − y∞)·e<sup>kt</sup>. Si k < 0, on pose τ = 1/|k| : y′ = −(y − y∞)/τ, et y tend vers y∞ (équilibre stable). Après τ, il reste 1/e ≈ 37 % de l'écart ; la demi-vie vaut τ·ln 2. Si k > 0, l'écart explose (temps de doublement ln 2/k) : y∞ est instable.",
  piege: "Une demi-vie n'est pas « la moitié de la durée de vie » : après 2 demi-vies il reste 1/4, pas 0. Pour le refroidissement, c'est l'écart T − T<sub>pièce</sub> qui décroît exponentiellement, pas T lui-même.",
  build: function(k, S){
    var H = 620, c = M.stage(k, H), st = {T:0, drag:null, hd:null, run:false, ph:0, lg:1, lab:{}}, G = {}, tick = M.clock(), OR = "#c4700c", VE = M.GR, BLU = M.BL;
    var fs = k.select("Objet", Object.keys(RX).map(function(q){ return [q, RX[q].o]; }), "cafe", function(){ stop(); init(); });
    var tt = k.slider("Instant t", 0, 100, 0.1, 0, "", stop), y0 = k.slider("Valeur de départ y<sub>0</sub>", 0, 100, 0.1, 90, "", stop), yi = k.slider("Limite y<sub>∞</sub>", 0, 60, 0.1, 20, "", stop), yiE = M.last(k), ta = k.slider("Constante de temps τ", 5, 40, 0.1, 20, "", stop);
    k.button("Lancer le temps", function(){ stop(); tt.set(0); st.run = true; }, true);
    var demo = M.demo(k, [{d:13.6, f:acte1}, {d:6.8, f:acte2}, {d:5.6, f:acte3}, {d:5.8, f:acte4}], function(){ st.run = false; st.lab = {}; });
    var vu = k.seg("Graphe", [["y", "y(t)"], ["phase", "y′ selon y"], ["ln", "semi-log"]], "y", stop), pl = k.toggle("Plusieurs départs", false, function(v){ stop(); pl.set(v); }), tg = k.toggle("Tangente", true, function(v){ stop(); tg.set(v); });
    var ro = k.readouts(["y(t)", "y′(t) = k(y − y<sub>∞</sub>)", "Constante de temps τ = 1/|k|", "Demi-vie ou doublement (τ·ln 2)"]), note = M.note(k);
    function stop(){ st.run = false; if (demo.on){ demo.stop(); st.hd = null; tg.set(true); pl.set(false); } }
    function rg(s, r){ s.el.min = r[0]; s.el.max = r[1]; s.el.step = r[2]; }
    function init(){ var E = RX[fs.value]; rg(tt, [0, E.tm, E.tm / 500]); rg(y0, E.yr); rg(yi, E.ir || [0, 1, 1]); rg(ta, E.tr); tt.set(0); y0.set(E.y0); yi.set(E.yi); ta.set(E.t0); }
    init();
    function pose(q, t, v, p, g){ if (fs.value !== q){ fs.set(q); init(); } var E = RX[q]; y0.set(E.y0); yi.set(E.yi); ta.set(E.t0); tt.set(t); vu.set(v || "y"); pl.set(!!p); tg.set(!!g); st.cache = null; }
    /* démo : 31,8 s ; chaque valeur est écrite quand la courbe est arrivée à τ, 2τ, 3τ */
    var A1 = [[0, ["Café à 90 °C : et dans 20 min ?"], ["la pièce est à 20 °C"]], [1.5, {alt:[["Plus l’écart est grand, plus ça va vite"], ["Grand écart : ça va vite"]]}, ["T′ est proportionnelle à l’écart T − 20"]], [3.8, ["Après τ = 20 min : ", {t:"45,8 °C", c:OR}], ["l’écart est passé de 70 à 25,8 °C : il a perdu 63 %", "écart : 70 → 25,8 °C, soit −63 %"]], [7, ["Après 2τ : ", {t:"29,5 °C", c:OR}], ["l’écart passe de 25,8 à 9,5 °C : encore −63 %", "écart : 25,8 → 9,5 °C, encore −63 %"]], [9.6, ["Après 3τ : ", {t:"23,5 °C", c:OR}], ["l’écart passe de 9,5 à 3,5 °C : toujours −63 %", "écart : 9,5 → 3,5 °C, toujours −63 %"]], [11.1, ["T tend vers ", {t:"20 °C", c:VE}], ["après 5τ, il reste moins de 1 % de l’écart de départ", "après 5τ, écart < 1 %"], {t:"limite", c:VE}]];
    var A2 = [[0, ["Au départ : ", {t:"−3,5 °C/min", c:M.AM}], ["et s’il gardait cette vitesse ?"]], [2.2, ["Au départ : ", {t:"−3,5 °C/min", c:M.AM}], ["il serait à 20 °C en τ = 20 min"]], [3.9, ["La tangente arrive ", {t:"τ plus loin", c:M.AM}], ["à chaque instant : elle coupe T = 20 °C à t + τ", "à chaque instant : limite atteinte à t + τ"]]];
    var A3 = [[0, ["Et si on part d’ailleurs ?"], ["départs à 90, 60 et 5 °C"]], [3.5, ["Même limite : ", {t:"20 °C", c:VE}], ["quel que soit le départ : l’équilibre est stable", "quel que soit le départ"], {t:"stable", c:VE}]];
    var A4 = [[0, ["Un condensateur : même équation"], ["charge vers 10 V, τ = RC = 2 s"]], [2.8, ["Après τ : ", {t:"6,32 V", c:OR}], ["63 % du chemin : il reste 37 % de l’écart", "63 % du chemin est fait"]]];
    function acte1(t){ var x = t < 3.8 ? D.clamp((t - 0.2) / 3.6, 0, 1) * 20 : M.keys(t, [[3.8, 20], [6, 20], [7, 40], [8.7, 40], [9.6, 60], [10.9, 60], [12.4, 100]]); pose("cafe", x, "y", false, false); st.plein = false; st.q37 = t >= 7; st.hd = M.titre(t, A1); }
    function acte2(t){ pose("cafe", D.lerp(0, 40, M.e(t, 3.9, 6)), "y", false, true); st.plein = true; st.lg = M.e(t, 0.4, 2.1); st.hd = M.titre(t, A2); }
    function acte3(t){ pose("cafe", D.clamp((t - 0.2) / 3.3, 0, 1) * 100, "y", true, false); st.plein = false; st.hd = M.titre(t, A3); }
    function acte4(t){ pose("rc", t >= 2.799 ? 2 : D.clamp((t - 0.2) / 2.6, 0, 1) * 2, "y", false, t > 3.5); st.lg = M.e(t, 3.5, 4.4); st.plein = false; st.hd = M.titre(t, A4); }
    function val(E, Y0, t){ return yi.value + (Y0 - yi.value) * Math.exp(E.s * t / ta.value); }
    c.ptr(function(t, p){ var a = G.a; if (!a) return; var E = RX[fs.value], v = vu.value, inn = p.x > a.L - 14 && p.x < a.R + 12 && p.y > a.T - 10 && p.y < a.B + 16, h = null; if (v === "y" && inn){ if (M.near(p, a.L, a.Y(y0.value), 24)) h = "y0"; else if (G.pt && M.near(p, G.pt[0], G.pt[1], 24)) h = "t"; else if (E.s < 0 && G.tau && M.near(p, G.tau[0], G.tau[1], 22)) h = "tau"; else if (E.ir && Math.abs(p.y - a.Y(yi.value)) < 13 && p.x > a.R - 90) h = "yi"; else h = "t"; } else if (inn) h = "t";
      if (t === "move"){ c.cv.style.cursor = h === "y0" || h === "yi" ? "ns-resize" : h ? "ew-resize" : "default"; return; } if (t === "up"){ st.drag = null; return; } if (t === "down"){ if (!h) return; stop(); st.drag = h; } if (!st.drag) return;
      var r = function(v, s, R){ return D.clamp(Math.round(v / R[2]) * R[2], R[0], R[1]); }; if (st.drag === "y0") y0.set(r(a.iy(p.y), 0, E.yr)); else if (st.drag === "yi") yi.set(r(a.iy(p.y), 0, E.ir)); else if (st.drag === "tau") ta.set(r(a.ix(p.x) - (st.plein0 || 0), 0, E.tr)); else if (v !== "phase") tt.set(D.clamp(a.ix(p.x), 0, E.tm)); else { var y = a.ix(p.x), e0 = y0.value - yi.value, e1 = y - yi.value; if (e0 && e1 / e0 > 0) tt.set(D.clamp(E.s * ta.value * Math.log(e1 / e0), 0, E.tm)); } k.redraw(); });
    /* ---- objets ---- */
    function lcd(ctx, x, y, w, t, nom){ D.box(ctx, x, y, w, 46, "#e6eaf0", 8); D.T(ctx, nom, x + w / 2, y + 11, {s:12.5, w:800, c:D.MUT}); D.lcd(ctx, x + 6, y + 20, w - 12, 21, t, t.length > 9 ? 13.5 : 15.5); }
    function cafe(ctx, x0, y0, w, h, y, E, fl){ var dk = D.dk(ctx), cx = x0 + w * 0.42, mw = Math.min(118, w * 0.56), yt = y0 + h * 0.40, yb = y0 + h - 16, rx = mw / 2, ry = 13, ec = (y - yi.value) / 70, i;
      D.shadow(ctx, cx + 4, yb + 6, mw * 0.85, 9, 0.28); D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, cx - mw * 0.8, 0, cx + mw * 0.8, 0, dk ? [[0, "#3d4a60"], [0.5, "#66758e"], [1, "#333f53"]] : [[0, "#dfe6ee"], [0.5, "#ffffff"], [1, "#ccd6e1"]]); ctx.beginPath(); ctx.ellipse(cx, yb + 1, mw * 0.76, 8, 0, 0, 7); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#8b9bb0"; ctx.lineWidth = 1.3; ctx.stroke();
        ctx.strokeStyle = dk ? "#66758e" : "#e7edf4"; ctx.lineWidth = 11; ctx.beginPath(); ctx.ellipse(cx + rx * 0.98, D.lerp(yt, yb, 0.42), 19, 21, 0, -1.5, 1.6); ctx.stroke(); ctx.strokeStyle = dk ? "#8a97aa" : "#8b9bb0"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(cx + rx * 0.98, D.lerp(yt, yb, 0.42), 24.5, 26.5, 0, -1.45, 1.55); ctx.stroke(); ctx.beginPath(); ctx.ellipse(cx + rx * 0.98, D.lerp(yt, yb, 0.42), 13.5, 15.5, 0, -1.2, 1.25); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - rx, yt); ctx.bezierCurveTo(cx - rx, yb - 22, cx - rx * 0.8, yb - 2, cx - rx * 0.5, yb - 2); ctx.lineTo(cx + rx * 0.5, yb - 2); ctx.bezierCurveTo(cx + rx * 0.8, yb - 2, cx + rx, yb - 22, cx + rx, yt); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx - rx, 0, cx + rx, 0, dk ? [[0, "#4b5a73"], [0.35, "#7e8da6"], [1, "#3a465b"]] : [[0, "#dbe3ec"], [0.32, "#ffffff"], [0.75, "#eaf0f6"], [1, "#c3cfdb"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#8b9bb0"; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = dk ? "#7e8da6" : "#f7fafc"; ctx.beginPath(); ctx.ellipse(cx, yt, rx, ry, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = D.rad(ctx, cx - rx * 0.3, yt, 2, rx, [[0, "#8a5a34"], [0.6, "#5a3519"], [1, "#3e2410"]]); ctx.beginPath(); ctx.ellipse(cx, yt + 2, rx - 7, ry - 4, 0, 0, 7); ctx.fill(); });
      /* sonde et vapeur */
      var va = D.clamp((y - 32) / 58, 0, 1); if (va > 0.02) D.raw(ctx, function(){ ctx.lineCap = "round"; for (i = x0 + 56 > cx - rx * 0.62 ? 1 : 0; i < 4; i++){ var sx = cx - rx * 0.62 + i * rx * 0.36, h2 = (yt - y0 - 14) * (0.55 + 0.45 * va); ctx.strokeStyle = dk ? "rgba(220,232,248," + (0.42 * va).toFixed(3) + ")" : "rgba(110,130,155," + (0.42 * va).toFixed(3) + ")"; ctx.lineWidth = 4.5; ctx.beginPath(); for (var j = 0; j <= 20; j++){ var f = j / 20, xx = sx + Math.sin(f * 5 + i * 1.7 - st.T * 2.2) * 5 * (0.3 + f), yy = yt - 6 - f * h2; if (j) ctx.lineTo(xx, yy); else ctx.moveTo(xx, yy); } ctx.stroke(); } });
      D.raw(ctx, function(){ D.line(ctx, [[cx + rx * 0.35, yt + 4], [cx + rx * 0.72, y0 + 52]], dk ? "#b9c6d8" : "#6d7c90", 4.5); }); lcd(ctx, x0 + w - 86, y0 + 6, 82, D.lcdt(y, E), "sonde");
      /* chaleur échangée avec la pièce : flèches d'autant plus longues que l'écart est grand */
      var L = Math.min(34, cx - rx - 4 - x0) * Math.min(1, Math.abs(ec)), dd = ec >= 0 ? 1 : -1, col = ec >= 0 ? "#d2691e" : "#1a6fb0"; if (L > 2.5) [0.3, 0.58, 0.86].forEach(function(f, i){ var yy = D.lerp(yt + 12, yb - 12, f - 0.12), xa = cx - rx - 5 + (i === 2 ? 8 : i === 1 ? 2 : 0); if (dd > 0) D.arrow(ctx, xa, yy, xa - L, yy, col, 4, 10); else D.arrow(ctx, xa - L, yy, xa, yy, col, 4, 10); }); if (L > 2.5) D.T(ctx, "chaleur", x0 + 2, yt - 23, {s:12.5, w:800, c:col, a:"left"}); }
    function rc(ctx, x0, y00, w, h, y, E){ var dk = D.dk(ctx), lg9 = w > 175, xl = x0 + (lg9 ? 26 : 19), dl = lg9 ? 17 : 13, xr = x0 + w - 44, yt = y00 + 62, yb = y00 + h - 22, wire = dk ? "#9fb0c8" : "#3c4a5e", cur = (yi.value - y) / 10, i, my = (yt + yb) / 2, R = ta.value / 1e-4 / 1000;
      D.line(ctx, [[xl, my - 9], [xl, yt], [xr, yt], [xr, my - 9]], wire, 3); D.line(ctx, [[xl, my + 9], [xl, yb], [xr, yb], [xr, my + 9]], wire, 3); st.fl = (st.fl || 0) + (st.dt || 0) * cur * 60;
      var P = [[xl, my - 9], [xl, yt], [xr, yt], [xr, my - 27]], Q = [[xr, my + 27], [xr, yb], [xl, yb], [xl, my + 9]], op = D.clamp(Math.abs(cur) * 3, 0, 1); if (op > 0.02) D.raw(ctx, function(){ var ga = ctx.globalAlpha; ctx.globalAlpha = ga * op; [P, Q].forEach(function(Z){ for (i = 0; i < 9; i++){ var f9 = ((i / 9 + st.fl / 260) % 1 + 1) % 1, q = D.along(Z, f9); ctx.globalAlpha = ga * op * D.clamp(Math.min(f9, 1 - f9) * 16, 0, 1); ctx.fillStyle = "#f2b61f"; ctx.beginPath(); ctx.arc(q[0], q[1], 4.2, 0, 7); ctx.fill(); ctx.strokeStyle = "rgba(120,80,0,.6)"; ctx.lineWidth = 1; ctx.stroke(); } }); ctx.globalAlpha = ga; });
      /* source */ D.line(ctx, [[xl - dl, my - 9], [xl + dl, my - 9]], D.INK, 3); D.line(ctx, [[xl - 9, my + 9], [xl + 9, my + 9]], D.INK, 6); D.T(ctx, "+", xl - (lg9 ? 16 : 12), my - 22, {s:16, w:800, c:M.RD}); D.T(ctx, M.n(yi.value, 1) + " V", xl + (lg9 ? 14 : 9), my + 26, {s:lg9 ? 14 : 13.5, w:800, a:"left", c:VE});
      /* fils du voltmètre, des deux côtés du condensateur */ var xv = x0 + w - 11, yn = my + 27; D.raw(ctx, function(){ D.line(ctx, [[xr, y00 + 46], [xr, yt]], dk ? "#ef8a7c" : "#c0321d", 2.4); D.line(ctx, [[xv, y00 + 46], [xv, yn], [xr, yn]], dk ? "#8fb4f0" : "#1f4b9e", 2.4); [[xr, yt, dk ? "#ef8a7c" : "#c0321d"], [xr, yn, dk ? "#8fb4f0" : "#1f4b9e"]].forEach(function(n0){ ctx.fillStyle = n0[2]; ctx.beginPath(); ctx.arc(n0[0], n0[1], 3.6, 0, 7); ctx.fill(); }); });
      /* résistance : anneaux de sa valeur (20 kΩ : rouge, noir, orange), puis or */ var rx = (xl + xr) / 2, Ro = Math.round(R * 10) * 100, ex9 = Math.floor(Math.log10(Ro) + 1e-9) - 1, dd9 = Math.round(Ro / Math.pow(10, ex9)), AN = ["#1d1d1d", "#7a4a1e", "#c8372d", "#e07b1e", "#e6c22a", "#2f8a4c", "#2a5fb0", "#7a3fa0", "#8a8f98", "#f4f4f4"]; D.box(ctx, rx - 27, yt - 10, 54, 20, "#e8d9b8", 5); D.raw(ctx, function(){ [[AN[Math.floor(dd9 / 10)], -17], [AN[dd9 % 10], -8], [AN[ex9], 1], ["#b8902a", 15]].forEach(function(b){ ctx.fillStyle = b[0]; ctx.fillRect(rx + b[1], yt - 9, 4.5, 18); }); }); D.T(ctx, (w > 175 ? "R = " : "") + M.n(R, 0) + " kΩ", lg9 ? rx : rx - 4, yt + 23, {s:14, w:800});
      /* condensateur : charges proportionnelles à u */ var pw = lg9 ? 28 : 21, n = 2 * Math.round(D.clamp(y / 12, 0, 1) * (w > 175 ? 3 : 2)); D.raw(ctx, function(){ [my - 9, my + 5].forEach(function(z){ ctx.fillStyle = D.lin(ctx, xr - pw, 0, xr + pw, 0, [[0, "#6f7f95"], [0.5, "#c4cfdc"], [1, "#5f6f85"]]); D.rr(ctx, xr - pw, z, 2 * pw, 5, 2); ctx.fill(); }); }); for (i = 0; i < n; i++){ var xx = xr + (i - (n - 1) / 2) * Math.min(13, (2 * pw - 6) / Math.max(1, n - 1)); D.T(ctx, "+", xx, my - 17, {s:12.5, w:800, c:M.RD}); D.T(ctx, "−", xx, my + 17, {s:12.5, w:800, c:BLU}); } D.T(ctx, w > 175 ? "C = 100 µF" : "100 µF", xr - pw - (lg9 ? 6 : 4), my + (lg9 ? 1 : 1.5), {s:lg9 ? 14 : 13, w:800, a:"right"}); lcd(ctx, x0 + w - 92, y00 + 2, 86, D.lcdt(y, E), "tension u"); }
    function hs(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
    function per(ctx, x0, y00, w, h, y, E){ var dk = D.dk(ctx), bx = x0 + 34, ap = E.ir ? yi.value / ta.value : 0, i, tx = x0 + 14, tw = w - 62, ty = y00 + (E.ir ? 96 : 58), th = h - (E.ir ? 112 : 74), ly = ty + 14;
      D.raw(ctx, function(){ if (E.ir){ D.line(ctx, [[bx - 26, y00 + 88], [bx - 26, y00 + 2], [bx, y00 + 2]], dk ? "#8a97aa" : "#7d8ba0", 3); D.rr(ctx, bx - 17, y00 + 6, 34, 46, 7); ctx.fillStyle = dk ? "rgba(160,190,230,.18)" : "rgba(215,228,242,.9)"; ctx.fill(); ctx.save(); D.rr(ctx, bx - 17, y00 + 6, 34, 46, 7); ctx.clip(); ctx.fillStyle = dk ? "rgba(90,170,230,.6)" : "rgba(26,111,176,.42)"; ctx.fillRect(bx - 17, y00 + 18, 34, 40); ctx.restore(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; D.rr(ctx, bx - 17, y00 + 6, 34, 46, 7); ctx.stroke(); D.line(ctx, [[bx, y00 + 52], [bx, ty + 4]], dk ? "rgba(90,170,230,.8)" : "rgba(26,111,176,.55)", 4); if (ap > 0) for (i = 0; i < 3; i++){ var f = (st.T * 0.9 + i / 3) % 1; ctx.fillStyle = "#1a6fb0"; ctx.beginPath(); ctx.arc(bx, D.lerp(y00 + 54, ty + 12, f), 3.4, 0, 7); ctx.fill(); } }
        D.rr(ctx, tx, ty, tw, th, 16); ctx.fillStyle = dk ? "rgba(200,80,80,.20)" : "rgba(214,84,74,.13)"; ctx.fill(); ctx.strokeStyle = dk ? "#d98a84" : "#b8544c"; ctx.lineWidth = 2.2; ctx.stroke(); var n = Math.round(D.clamp(y / 20, 0, 1) * 70); for (i = 0; i < n; i++){ var X = tx + 10 + hs(i, 1) * (tw - 20) + Math.sin(st.T * 1.3 + i) * 2.5, Y = ty + 10 + hs(i, 2) * (th - 20) + Math.cos(st.T * 1.1 + i * 2) * 2.5; ctx.fillStyle = dk ? "#7cc0f2" : "#1a6fb0"; ctx.beginPath(); ctx.arc(X, Y, 3.1, 0, 7); ctx.fill(); } });
      D.T(ctx, "sang", tx + tw / 2, ty + th / 2, {s:16, w:800, c:M.RD, halo:M.halo(ctx), hw:4}); var Le = 34 * Math.min(1.15, y / Math.max(4, E.yi || E.y0)), yy = ty + th / 2; if (Le > 3) D.arrow(ctx, tx + tw + 4, yy, tx + tw + 6 + Le, yy, OR, 4.5, 11); D.T(ctx, "éliminé", tx + tw + 23, yy + 19, {s:12.6, w:800, c:OR}); lcd(ctx, x0 + w - 104, y00 + 2, 98, D.lcdt(y, E), "concentration"); if (E.ir) D.T(ctx, "apport", bx + 22, y00 + 76, {s:13, w:800, c:"#1a6fb0", a:"left"}); }
    function noy(ctx, x0, y00, w, h, y){ var n = 100, col = 10, g = Math.min((w - 26) / 10.4, (h - 10) / 10.2), ox = x0 + 10 + g / 2, oy = y00 + 4 + g / 2, reste = Math.round(y), i, R = []; for (i = 0; i < n; i++) R.push([hs(i, 7), i]); R.sort(function(a, b){ return a[0] - b[0]; }); R.forEach(function(q, rg){ var i = q[1], vif = rg < reste, X = ox + (i % col) * g, Y = oy + Math.floor(i / col) * g; if (vif) D.ball(ctx, X, Y, g * 0.38, "#24775a"); else { ctx.fillStyle = "rgba(95,107,122,.22)"; ctx.beginPath(); ctx.arc(X, Y, g * 0.27, 0, 7); ctx.fill(); } }); }
    function bac(ctx, x0, y00, w, h, y, E){ var dk = D.dk(ctx), cx = x0 + w * 0.42, yb = y00 + h - 10, yt = y00 + 26, rw = Math.min(82, w * 0.4), i; D.shadow(ctx, cx, yb + 3, rw * 1.05, 7, 0.26); function fl(){ ctx.beginPath(); ctx.moveTo(cx - 14, yt); ctx.lineTo(cx - 14, yt + 34); ctx.lineTo(cx - rw, yb - 12); ctx.quadraticCurveTo(cx - rw - 2, yb, cx - rw + 12, yb); ctx.lineTo(cx + rw - 12, yb); ctx.quadraticCurveTo(cx + rw + 2, yb, cx + rw, yb - 12); ctx.lineTo(cx + 14, yt + 34); ctx.lineTo(cx + 14, yt); }
      D.raw(ctx, function(){ fl(); ctx.fillStyle = dk ? "rgba(160,190,230,.10)" : "rgba(222,232,243,.55)"; ctx.fill(); ctx.save(); fl(); ctx.clip(); var ly = yt + 62; ctx.fillStyle = dk ? "rgba(240,200,120,.28)" : "rgba(238,205,130,.55)"; ctx.fillRect(cx - rw - 4, ly, 2 * rw + 8, yb); var n = Math.min(300, Math.round(y * 6.5)); for (i = 0; i < n; i++){ var f = Math.sqrt(hs(i, 3)), Y = D.lerp(ly + 6, yb - 6, f), dm = D.lerp(14, rw, (Y - yt - 34) / (yb - yt - 34)) - 8, X = cx + (hs(i, 4) * 2 - 1) * dm, an = hs(i, 5) * 6.28 + st.T * 0.4; ctx.strokeStyle = dk ? "#a5dcb8" : "#24775a"; ctx.lineWidth = 3.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(X - Math.cos(an) * 3, Y - Math.sin(an) * 3); ctx.lineTo(X + Math.cos(an) * 3, Y + Math.sin(an) * 3); ctx.stroke(); } ctx.restore(); fl(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); }); lcd(ctx, x0 + w - 92, y00 + 2, 86, D.lcdt(y, E), "millions/mL"); }
    D.lcdt = function(y, E){ return M.nf(y, E.d) + (E.sc === "bac" ? "" : " " + E.u); };
    var OBJ = {cafe:cafe, rc:rc, per:per, noy:noy, bac:bac};
    function render(ctx, W){
      var q = fs.value, E = RX[q], t = tt.value, tau = ta.value, Y0 = y0.value, YI = yi.value, y = val(E, Y0, t), e0 = Y0 - YI, e = y - YI, dy = E.s * e / tau, HL = M.halo(ctx), dk = D.dk(ctx), hd = st.hd, i, v = vu.value, col = OR, U = " " + E.u, r = t / tau, mul = pl.value, dt = E.tm >= 50 ? 1 : 2; M.show(yiE, !!E.ir);
        function arrondi(v, d){ return M.nf(v + (v < 0 ? -1e-9 : 1e-9), d); }   /* 1,525 → 1,53, comme à la main */
    function n1(x, d){ return M.n(x, d == null ? E.d : d); } function na(x){ return M.ex(x, E.d) ? M.n(x, E.d) : M.nf(x, E.d); } function eq(x, d){ return M.ex(x, d == null ? E.d : d) ? " = " : " ≈ "; }
      if (!hd){ if (Math.abs(e0) < 1e-9) hd = [[E.y + " = " + n1(Y0) + U], ["départ = limite : rien ne bouge (solution constante)", "départ = limite : rien ne bouge"], {t:"équilibre", c:VE}]; else hd = [[E.y + eq(y), {t:na(y) + U, c:col}], ["t = " + n1(t, dt) + " " + E.tu + " ; écart" + (E.s > 0 ? " à l’équilibre 0" : E.yi || E.ir ? " à " + n1(YI) + U : "") + eq(Math.abs(e)) + na(Math.abs(e)) + (E.u === "%" ? "" : U) + " : " + (E.s < 0 ? (100 * Math.exp(-r) < 0.95 ? "moins de 1" : M.n(100 * Math.exp(-r), 0)) + " % du départ" : "× " + M.n(Math.exp(r), 2)), "t = " + n1(t, dt) + " " + E.tu + " ; écart" + eq(Math.abs(e)) + na(Math.abs(e)) + U]]; }
      var yh = M.head(ctx, W, hd[0], hd[1], hd[2]), h1 = 238, ys = yh + 8, hs1 = h1 - 58, wo = Math.round((W - 40) * 0.5); D.card(ctx, 10, yh, W - 20, h1); OBJ[E.sc](ctx, 16, ys, wo, hs1, y, E);
      /* ---- l'écart, à chaque τ ---- */
      var xr = 16 + wo + 14, wr = W - 24 - xr, rows = 4, rh = 29, yr = ys + 40, bx = xr + 26, pc = D.tw(ctx, E.s < 0 ? "100 %" : "× 20,1", 15, 800) + 6, bw = wr - 26 - pc, mxe = E.s < 0 ? 1 : Math.exp(3); M.txt(ctx, E.s > 0 ? ["écart à l’équilibre 0", "écart à 0"] : ["écart à la limite", "écart"], xr, ys + 8, 15, wr, {a:"left", c:D.INK}); var kk0 = Math.min(3, Math.floor(r + 1e-6));
      var fr = Math.exp(E.s * r); D.raw(ctx, function(){ D.rr(ctx, bx, ys + 20, bw, 9, 4); ctx.fillStyle = dk ? "rgba(150,180,230,.12)" : "rgba(19,35,58,.07)"; ctx.fill(); }); ctx.fillStyle = OR; D.rr(ctx, bx, ys + 20, Math.max(2, bw * Math.min(1, fr / mxe)), 9, 4); if (Math.abs(e0) > 1e-9) ctx.fill();
      for (i = 0; i < rows; i++){ var yy = yr + i * rh + rh / 2, vu1 = i <= r + 1e-6 && Math.abs(e0) > 1e-9, pf = Math.exp(E.s * i); D.T(ctx, i === 0 ? "0" : (i === 1 ? "" : i) + "τ", xr + 9, yy, {s:16, w:800, c:vu1 ? D.INK : D.MUT}); D.raw(ctx, function(){ D.rr(ctx, bx, yy - 10, bw, 20, 5); ctx.fillStyle = dk ? "rgba(150,180,230,.07)" : "rgba(19,35,58,.04)"; ctx.fill(); }); if (!vu1) continue; ctx.fillStyle = D.rgba(VE, dk ? 0.75 : 0.68); D.rr(ctx, bx, yy - 10, Math.max(3, bw * pf / mxe), 20, 5); ctx.fill(); D.T(ctx, E.s < 0 ? M.n(100 * pf, 0) + " %" : "× " + M.n(pf, 1), W - 24, yy, {s:15, w:800, c:VE, a:"right"});
        var tv = na(Math.abs(e0) * pf) + (E.u === "%" ? "" : U), wv = D.tw(ctx, tv, 13.5, 800), bl = bw * pf / mxe; var ded = bl > wv + 10; if (!ded && bl + 6 + wv > bw + 2){ tv = na(Math.abs(e0) * pf); wv = D.tw(ctx, tv, 13.5, 800); } if (ded || bl + 6 + wv <= bw + 3){ D.T(ctx, tv, ded ? bx + 6 : bx + bl + 6, yy + 0.5, {s:13.5, w:800, c:ded ? (dk ? "#0d1421" : "#ffffff") : D.INK, a:"left", raw:ded}); } }
      if (E.s < 0){ if (!demo.on || st.q37) M.txt(ctx, ["× 0,37 à chaque τ", "× 0,37 par τ"], xr, yr + rows * rh + 11, 14, wr, {a:"left", c:D.MUT, w:700}); } else M.txt(ctx, ["× 2,72 à chaque τ", "× 2,72 par τ"], xr, yr + rows * rh + 11, 14, wr, {a:"left", c:D.MUT, w:700});
      /* ---- l'équation, avec les nombres du moment ---- */
      var yq = yh + h1 - 25, sy = E.s < 0 ? "−" : "", num = Math.abs(YI) < 1e-9 ? E.y : E.y + " − " + n1(YI), dyT = M.nf(dy, Math.abs(dy) < 0.95 ? 2 : Math.abs(dy) < 9.95 ? 2 : 1); var de = E.d; while (de < E.d + 2 && arrondi(E.s * +e.toFixed(de) / +tau.toFixed(1), Math.abs(dy) < 9.95 ? 2 : 1) !== dyT) de++; var eT = M.ex(e, E.d) ? M.n(e, E.d) : M.nf(e, de); D.raw(ctx, function(){ D.rr(ctx, 17, yq - 21, W - 34, 41, 9); ctx.fillStyle = dk ? "rgba(150,180,230,.08)" : "rgba(19,35,58,.04)"; ctx.fill(); }); M.F(ctx, [E.y + "′ = " + sy, {n:[num], d:["τ"]}, (M.ex(e, E.d) ? " = " : " ≈ ") + sy, {n:[eT], d:[M.n(tau, 1)]}, M.ex(e, E.d) && M.ex(tau, 1) && M.ex(dy, Math.abs(dy) < 9.95 ? 2 : 1) ? " = " : " ≈ ", {t:(dy === 0 ? "0" : dyT) + " " + (E.u === "%" ? "%" : E.sc === "bac" ? "M/mL" : E.u) + "/" + E.tu, c:M.AM}], W / 2, yq, 18, {mw:W - 50});
      /* ---- graphe ---- */
      var yg = yh + h1 + 8, hg = H - 10 - yg; D.card(ctx, 10, yg, W - 20, hg); var L = E.sc === "per" ? 56 : 48, Rg = W - 24, T = yg + 14, B = H - 40, a; G.tau = G.pt = null; var ymx = E.ym; if (E.s > 0){ var mxv = val(E, Y0, E.tm); if (mul) E.mu.forEach(function(Y){ mxv = Math.max(mxv, val(E, Y, E.tm)); }); mxv = Math.max(1, mxv * 1.04); var p10 = Math.pow(10, Math.floor(Math.log10(mxv))); [1, 1.5, 2, 3, 4, 5, 6, 8, 10].some(function(z){ ymx = z * p10; return ymx >= mxv; }); if (st.drag === "y0" && st.fy) ymx = st.fy; else st.fy = ymx; }
      if (v === "y"){ var tk = [[0, "0"]], xq = 0, pxu = (Rg - L) / E.tm; for (i = 1; i * tau <= E.tm * 1.0001; i++) if (i === 1 || (i * tau - xq) * pxu > (xq === tau ? 50 : 36)){ xq = i * tau; tk.push([xq, (i === 1 ? "τ = " : "") + M.n(xq, 1)]); } if (tau * pxu < 34) tk.shift(); var ov = mul ? E.mu : []; a = G.a = M.axes(ctx, {L:L, R:Rg, T:T, B:B, x0:0, x1:E.tm, y0:0, y1:ymx, xt:tk, ke:1, tg:13, xl:"t (" + E.tu + ")", yl:" ", py:40}); D.T(ctx, E.y, L - 26, T + 7, {s:18, w:800, c:col}); if (E.sc !== "bac") D.T(ctx, E.u, L - (E.sc === "per" ? 24 : 26), T + 25, {s:12.5, w:700, c:D.MUT});
        for (i = 1; i <= 3; i++) if (i * tau < E.tm && i * tau <= t + 1e-6) M.dotline(ctx, a.X(i * tau), a.Y(val(E, Y0, i * tau)), a.X(i * tau), a.B, D.MUT, 1.4, [3, 3]);
        if (YI > 0 || E.s < 0) M.dotline(ctx, a.L, a.Y(YI), a.R, a.Y(YI), VE, 2.4, [8, 5]);
        var tend = demo.on && !st.plein ? t : E.tm, g = function(Y){ return function(x){ return val(E, Y, x); }; }; ov.forEach(function(Y, j){ if (Math.abs(Y - Y0) < 1e-9) return; if (!demo.on) M.curve(ctx, a, g(Y), [[0, E.tm]], j === 1 ? M.VI : BLU, 2, {al:0.35}); M.curve(ctx, a, g(Y), [[0, t]], j === 1 ? M.VI : BLU, 3); M.dot(ctx, a.X(t), a.Y(val(E, Y, t)), j === 1 ? M.VI : BLU, 5.5); M.dot(ctx, a.L, a.Y(Y), j === 1 ? M.VI : BLU, 5); }); if (ov.length) M.dot(ctx, a.L, a.Y(Y0), col, 5);
        if (tend > t) M.curve(ctx, a, g(Y0), [[t, tend]], col, 2.6, {al:0.4}); M.curve(ctx, a, g(Y0), [[0, t]], col, 4.4);
        /* écart restant (un seul départ : sinon la flèche passerait sous les autres points) */ if (!mul && Math.abs(a.Y(y) - a.Y(YI)) > 12 && !(tg.value && demo.on && t < 1e-6)){ var Xt = a.X(t); M.clip(ctx, a, function(){ D.arrow(ctx, Xt, a.Y(YI), Xt, a.Y(y) + (y > YI ? 8 : -8), VE, 3, 9); }); }
        /* tangente : elle coupe la limite à t + τ */ if (tg.value && E.s < 0 && Math.abs(e0) > 1e-9){ var lg = demo.on ? st.lg : 1, x2 = t + tau * lg * (lg >= 1 ? 1.12 : 1), Xi = a.X(t + tau); M.clip(ctx, a, function(){ D.line(ctx, [[a.X(t), a.Y(y)], [a.X(x2), a.Y(y + dy * (x2 - t))]], M.AM, 3.2, [9, 5]); }); if (lg >= 1 && t + tau <= E.tm){ var yo = y > YI ? 16 : -16; D.line(ctx, [[a.X(t), a.Y(YI) + yo * 0], [Xi, a.Y(YI)]], M.AM, 4); if (demo.on) M.dot(ctx, Xi, a.Y(YI), M.AM, 7); else M.grabIn(ctx, a, Xi, a.Y(YI), M.AM, st.T, "h"); G.tau = [Xi, a.Y(YI)]; st.plein0 = t; } }
        if (tg.value && E.s > 0 && Math.abs(e0) > 1e-9) M.clip(ctx, a, function(){ var x9 = t + 0.6 * tau; D.line(ctx, [[a.X(Math.max(0, t - 0.6 * tau)), a.Y(y + dy * (Math.max(0, t - 0.6 * tau) - t))], [a.X(x9), a.Y(y + dy * (x9 - t))]], M.AM, 3.2, [9, 5]); });
        if (!demo.on){ M.clip(ctx, a, function(){ M.grab(ctx, a.L, a.Y(Y0), col, st.T, "v"); }); M.dot(ctx, a.L, a.Y(Y0), col, 6); if (E.ir) { D.arrow(ctx, a.R - 5, a.Y(YI) - 5, a.R - 5, a.Y(YI) - 18, VE, 2.4, 8); if (a.Y(YI) + 18 < a.B) D.arrow(ctx, a.R - 5, a.Y(YI) + 5, a.R - 5, a.Y(YI) + 18, VE, 2.4, 8); } } M.dot(ctx, a.X(t), D.clamp(a.Y(y), a.T, a.B), col, 7.5); G.pt = [a.X(t), a.Y(y)];
        var ob = M.obs(), YL = a.Y(YI), pt9 = a.X(t); ob.c(a, g(Y0), 0, tend, 3, 160).p(pt9, D.clamp(a.Y(y), a.T, a.B), 10).p(a.L, a.Y(Y0), 9); if (YI > 0 || E.s < 0) ob.l(a.L, YL, a.R, YL, 1.5); ov.forEach(function(Y){ ob.c(a, g(Y), 0, demo.on ? t : E.tm, 2.5, 160).p(pt9, a.Y(val(E, Y, t)), 8).p(a.L, a.Y(Y), 8); }); if (!mul && Math.abs(e) > 1e-9) ob.l(pt9, YL, pt9, a.Y(y), 3);
        for (i = 1; i <= 3; i++) if (i * tau < E.tm && i * tau <= t + 1e-6) ob.l(a.X(i * tau), a.Y(val(E, Y0, i * tau)), a.X(i * tau), a.B, 1); if (tg.value && Math.abs(e0) > 1e-9){ var xa9 = E.s > 0 ? Math.max(0, t - 0.6 * tau) : t, xb9 = E.s > 0 ? t + 0.6 * tau : t + 1.12 * tau; ob.l(a.X(xa9), a.Y(y + dy * (xa9 - t)), a.X(xb9), a.Y(y + dy * (xb9 - t)), 2.5); }
        if (G.tau){ ob.p(G.tau[0], G.tau[1], 10); if (G.tau[0] - pt9 > 22) M.lab(ctx, st.lab, "tau", "τ", [[(pt9 + G.tau[0]) / 2, YL + 17], [(pt9 + G.tau[0]) / 2, YL - 16], [pt9 + (G.tau[0] - pt9) * 0.3, YL + 17], [pt9 + (G.tau[0] - pt9) * 0.7, YL - 16], [pt9 + (G.tau[0] - pt9) * 0.3, YL - 16], [pt9 + (G.tau[0] - pt9) * 0.7, YL + 17]], ob, a, {s:19, c:M.AM}); }
        if (YI > 0 || E.s < 0){ var rl = a.R - (demo.on || !E.ir ? 8 : 17), CL = []; [[rl, "right"], [a.L + (a.R - a.L) * 0.62, "center"], [a.L + 60, "left"], [a.L + (a.R - a.L) * 0.4, "center"]].forEach(function(z){ CL.push([z[0], YL + 15, z[1]], [z[0], YL - 14, z[1]]); }); if (e0 < 0 && !mul) CL.unshift([rl, YL - 14, "right"]); CL.push([rl, YL + 30, "right"], [rl, YL - 30, "right"]); M.lab(ctx, st.lab, "lim", E.y + "_{∞} = " + n1(YI) + U, CL, ob, a, {s:15, c:VE}); }
        if (demo.on && t < 1e-6 && !mul) M.lab(ctx, st.lab, "dep", n1(Y0) + U, [[a.L + 15, a.Y(Y0) - 1, "left"], [a.L + 15, a.Y(Y0) - 13, "left"], [a.L + 20, a.Y(Y0) - 6, "left"], [a.L + 30, a.Y(Y0) - 2, "left"], [a.L + 15, a.Y(Y0) + 16, "left"]], ob, a, {s:15, c:col}); }
      else if (v === "ln"){ var l0 = Math.abs(e0) > 1e-9 ? Math.log(Math.abs(e0)) : 0, f2 = function(x){ return l0 + E.s * x / tau; }, lo = Math.floor(Math.min(l0, f2(E.tm)) - 0.3), hi = Math.ceil(Math.max(l0, f2(E.tm)) + 0.3); a = G.a = M.axes(ctx, {L:L, R:Rg, T:T + 22, B:B, x0:0, x1:E.tm, y0:lo, y1:hi, xl:"t (" + E.tu + ")", py:36}); M.txt(ctx, ["ln|" + E.y + " − " + E.y + "_{∞}| : une droite de pente k = " + (E.s < 0 ? "−" : "") + "1/τ", "ln|" + E.y + " − " + E.y + "_{∞}| : pente k"], 24, T + 6, 15, W - 48, {a:"left", c:D.INK}); if (Math.abs(e0) > 1e-9){ M.curve(ctx, a, f2, [[0, E.tm]], VE, 2.6, {al:0.45}); M.curve(ctx, a, f2, [[0, t]], VE, 4.4); D.line(ctx, [[a.X(0), a.Y(f2(0))], [a.X(0), a.Y(f2(tau))], [a.X(tau), a.Y(f2(tau))]], M.AM, 2, [5, 4]); M.dot(ctx, a.X(t), a.Y(f2(t)), OR, 7.5); var ol = M.obs(), Yt = a.Y(f2(tau)), Ym = a.Y(f2(tau / 2)); ol.c(a, f2, 0, E.tm, 3, 60).l(a.L, a.Y(f2(0)), a.L, Yt, 1.5).l(a.L, Yt, a.X(tau), Yt, 1.5).p(a.X(t), a.Y(f2(t)), 10); if (lo < 0 && hi > 0) ol.l(a.L, a.Y(0), a.R, a.Y(0), 1);
        var s7 = E.s < 0 ? 1 : -1, Xm = a.X(tau / 2); M.lab(ctx, st.lab, "ltau", "τ", [[Xm, Yt + 14 * s7], [Xm, Yt - 13 * s7], [Xm, Yt + 26 * s7], [Xm - 14, Yt + 14 * s7], [Xm + 14, Yt + 14 * s7]], ol, a, {s:17, c:M.AM}); M.lab(ctx, st.lab, "lk", "k" + (M.ex(E.s / tau, 3) ? " = " : " ≈ ") + M.n(E.s / tau, 3) + " " + E.tu + "⁻¹", E.s < 0 ? [[a.R - 10, a.T + 18, "right"], [a.R - 10, a.T + 38, "right"]] : [[a.R - 10, a.B - 18, "right"], [a.R - 10, a.B - 38, "right"]], ol, a, {s:16, c:VE});
        M.lab(ctx, st.lab, "l1", E.s < 0 ? "−1" : "+1", [[a.L + 8, Ym + 4 * s7, "left"], [a.L + 8, Yt - 12 * s7, "left"], [a.L + 8, Yt + 13 * s7, "left"], [a.X(tau) + 10, Ym, "left"], [a.X(tau) + 10, Yt, "left"], [a.L + 8, Yt + 26 * s7, "left"], [a.X(tau) + 10, Yt + 14 * s7, "left"]], ol, a, {s:16, c:M.AM}); } }
      else { var y9 = ymx, dm = Math.max(Math.abs(YI), Math.abs(y9 - YI)) / tau * 1.12; a = G.a = M.axes(ctx, {L:L + 8, R:Rg, T:T + 22, B:B, x0:-0.04 * y9, x1:y9, y0:-dm, y1:dm, xl:E.y + " (" + E.u + ")", py:36}); M.txt(ctx, [E.y + "′ selon " + E.y + " : la droite " + E.y + "′ = " + (E.s < 0 ? "−(" : "(") + E.y + " − " + E.y + "_{∞})/τ", E.y + "′ selon " + E.y], 24, T + 6, 15, W - 48, {a:"left"}); M.curve(ctx, a, function(x){ return E.s * (x - YI) / tau; }, [[0, y9]], M.VI, 4); var X = a.X(y), Yq = a.Y(dy); D.line(ctx, [[X, a.Y(0)], [X, Yq]], M.AM, 5); if (Math.abs(dy) > dm * 0.03) D.arrow(ctx, X, a.Y(0), X + (dy > 0 ? 1 : -1) * 34, a.Y(0), OR, 4.5, 12); if (E.s < 0) M.dot(ctx, a.X(YI), a.Y(0), VE, 7); else M.hole(ctx, a.X(YI), a.Y(0), M.RD, 7); M.dot(ctx, X, Yq, OR, 7.5); var op = M.obs(), Xe = a.X(YI), Ye = a.Y(0), nq = E.s < 0 ? "équilibre stable" : "équilibre instable", CQ = []; op.c(a, function(x){ return E.s * (x - YI) / tau; }, 0, y9, 3.5, 40).l(a.L, Ye, a.R, Ye, 1).l(a.X(0), a.T, a.X(0), a.B, 1).l(X, Ye, X, Yq, 3.5).l(X, Ye, X + (dy > 0 ? 34 : -34), Ye, 6).p(X, Yq, 9).p(Xe, Ye, 9); [18, 26, 38, 52, 66].forEach(function(v9){ CQ.push([Xe + 12, Ye - v9, "left"], [Xe - 12, Ye + v9, "right"], [Xe + 12, Ye + v9, "left"], [Xe - 12, Ye - v9, "right"]); }); CQ.push([a.R - 10, a.T + 16, "right"], [a.L + 16, a.B - 16, "left"], [a.R - 10, a.B - 16, "right"], [a.X(0) + 10, a.T + 16, "left"], [a.X(0) + 10, a.B - 16, "left"]); M.lab(ctx, st.lab, "eq", nq, CQ, op, a, {s:15, c:E.s < 0 ? VE : M.RD}); }
      ro.set(0, (M.ex(y, 2) ? "" : "≈ ") + M.n(y, 2) + " " + (E.sc === "bac" ? "M/mL" : E.u)); ro.set(1, (M.ex(dy, 3) ? "" : "≈ ") + M.n(dy, 3)); ro.set(2, M.n(tau, 1) + " " + E.tu); ro.set(3, "≈ " + M.sg(tau * Math.LN2, 3) + " " + E.tu);
      note(E.s > 0 ? "k > 0 : l’écart est multiplié par e ≈ 2,72 à chaque τ et double toutes les " + M.sg(tau * Math.LN2, 3) + " min. Une vraie culture finit par ralentir : c’est le modèle logistique." : q === "cafe" ? "T′ = −(T − " + n1(YI) + ")/τ : modèle simplifié, la pièce garde la même température et le café est bien mélangé." : q === "rc" ? "τ = RC : ici C = 100 µF et R = τ/C. Le courant est proportionnel à ce qui manque, " + n1(YI) + " V − u." : q === "per" ? "C′ = R/V − kC = −k(C − C<sub>∞</sub>) avec C<sub>∞</sub> = R/(kV) : en partant de 0, 90 % du plateau après 2,3 τ. Médicament imaginaire, pas un conseil médical." : q === "eli" ? "Sans apport, C′ = −kC : plus la concentration est élevée, plus l’élimination est rapide. Médicament imaginaire, pas un conseil médical." : "On ne sait pas quel noyau va se désintégrer, mais la proportion qui reste suit N′ = −N/τ. Ici 100 noyaux représentent l’échantillon.", E.s > 0 ? "warn" : "");
    }
    function paint(){ c.go(render); } k.draw(paint);
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; demo.step(dt); if (st.run){ var E = RX[fs.value], v = tt.value + dt * E.tm / 11; if (v >= E.tm){ v = E.tm; st.run = false; } tt.set(v); } paint(); }).play();
  }
});
})();

/* 3 ---- logistique avec prélèvement ---- */
SFA.sim({
  id: "um-c05-logistique", ch: "c05", tag: "Modèle logistique",
  titre: "Croissance logistique et prélèvement : équilibres, stabilité, effondrement",
  resume: "Un lac, des poissons, un bateau de pêche : y′ = r·y(1 − y/K) − h. Pilote le prélèvement en direct, regarde la population réagir et lis les équilibres sur la parabole y′(y). Pêche le plus possible sans vider le lac.",
  but: "« Nouvelle saison » lance 40 unités de temps : les poissons (1 poisson dessiné ≈ 2 individus) se reproduisent, le bateau en prélève h par unité de temps. Change h pendant la saison ; glisse le point rouge du diagramme du bas pour repeupler ou vider le lac d'un coup. Défi : pêche au moins 90 % du maximum soutenable (rK/4 × 40) en gardant au moins K/4 poissons à la fin.",
  aRetenir: "Sans prélèvement : équilibres 0 (instable) et K (stable) ; la croissance est maximale pour y = K/2 (point d'inflexion), avec y′ = rK/4. Avec prélèvement h : équilibres y = (K/2)(1 ± √(1 − 4h/(rK))) ; ils fusionnent et disparaissent si h > rK/4 (rendement maximal soutenable, atteint en maintenant y = K/2).",
  piege: "Le prélèvement maximal « rentable » rK/4 est aussi le bord de l'effondrement : une population ramenée sous l'équilibre instable ne se rétablit plus, même si l'on arrête de la surexploiter seulement un peu trop tard. Modèle simplifié (pas d'âge, pas d'aléa).",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 1.15}); lay2(c, 1.15, 1.6);
    var r = k.slider("Taux de croissance r", 0.2, 2, 0.05, 1, "1/u.t."), K = k.slider("Capacité du lac K", 20, 100, 5, 100, "poissons"), y0 = k.slider("Population au départ y₀", 0, 150, 1, 15, ""), h = k.slider("Prélèvement h (en direct)", 0, 40, 0.5, 0, "/u.t.");
    var sim = {t: 0, y: 15, cat: 0, hist: [[0, 15]], dead: false}, won = false, wins = 0, TS = 40;
    function season(){ sim.t = 0; sim.y = y0.value; sim.cat = 0; sim.hist = [[0, sim.y]]; sim.dead = sim.y <= 0; won = false; }
    function f(y){ return r.value * y * (1 - y / K.value) - h.value; }
    var lp = k.loop(function(dt){ if (sim.t >= TS){ lp.pause(); return; } var dts = Math.min(dt * 2, TS - sim.t), n = 6, hs = dts / n;
      for (var i = 0; i < n; i++){ if (sim.y <= 0){ sim.y = 0; sim.dead = true; break; } var k1 = f(sim.y), k2 = f(sim.y + hs / 2 * k1), k3 = f(sim.y + hs / 2 * k2), k4 = f(sim.y + hs * k3); var take = Math.min(h.value * hs, Math.max(0, sim.y)); sim.cat += take; sim.y += hs / 6 * (k1 + 2 * k2 + 2 * k3 + k4); if (sim.y < 0) sim.y = 0; }
      sim.t += dts; sim.hist.push([sim.t, sim.y]); k.redraw(); });
    k.button("▶ Nouvelle saison (40 u.t.)", function(){ season(); lp.play(); }, true);
    k.button("Pause / reprendre", function(){ if (sim.t >= TS) return; lp.running ? lp.pause() : lp.play(); });
    var ro = k.readouts(["Équilibre stable", "Équilibre instable", "Prélèvement critique rK/4", "Prises cumulées"]), nt = k.note("", "");
    var R = rnd(3), fish = []; for (var i = 0; i < 80; i++) fish.push({x: R(), y: R(), v: 0.3 + 0.5 * R(), ph: R() * 6.283, s: 0.8 + 0.4 * R()});
    var PH = null, grab = false; c.cv.style.touchAction = "none";
    c.pointer(function(t, p){
      if (!PH) return;
      if (t === "down") grab = Math.hypot(PH.X(sim.y) - p.x, PH.Y(f(sim.y)) - p.y) < 26 || (p.y > PH.T && p.y < PH.B + 20 && Math.abs(PH.X(sim.y) - p.x) < 26);
      else if (t === "drag" && grab){ sim.y = Math.round(cl(PH.ix(p.x), 0, 150)); sim.dead = sim.y <= 0; sim.hist.push([sim.t, sim.y]); k.redraw(); }
      else if (t === "up") grab = false;
    });
    function drawFish(ctx, x, y, s, dir, col){ ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s); ctx.beginPath(); ctx.ellipse(0, 0, 8, 3.6, 0, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(-12, -4); ctx.lineTo(-12, 4); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.arc(4.5, -0.8, 0.9, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.restore(); }
    k.draw(function(){
      c.clear(); var ctx = c.ctx, W = c.W, H = c.H, Rr = r.value, KK = K.value, Hh = h.value, Hc = Rr * KK / 4, h1 = Math.round(H * 0.34), h2 = Math.round(H * 0.68), now = performance.now() / 1000;
      var D2 = Hh <= Hc ? Math.sqrt(1 - 4 * Hh / (Rr * KK)) : NaN, ys = Hh <= Hc ? KK / 2 * (1 + D2) : NaN, yu = Hh <= Hc ? KK / 2 * (1 - D2) : NaN;
      /* --- le lac --- */
      var lx = 12, lw = W - 24, wy = 40, lh = h1 - wy - 10;
      var sky = ctx.createLinearGradient(0, 0, 0, wy); sky.addColorStop(0, "#eaf3fb"); sky.addColorStop(1, "#d6e8f5"); ctx.fillStyle = sky; ctx.fillRect(lx, 4, lw, wy - 4);
      var wg = ctx.createLinearGradient(0, wy, 0, wy + lh); wg.addColorStop(0, "#5fa8d3"); wg.addColorStop(1, "#1e5f8c"); ctx.save(); D.rrect(c, lx, wy, lw, lh, 0); ctx.beginPath(); ctx.moveTo(lx, wy); ctx.lineTo(lx + lw, wy); ctx.quadraticCurveTo(lx + lw, wy + lh, lx + lw / 2, wy + lh); ctx.quadraticCurveTo(lx, wy + lh, lx, wy); ctx.fillStyle = wg; ctx.fill(); ctx.clip();
      var nf = Math.min(80, Math.round(sim.y / 2));
      for (i = 0; i < nf; i++){ var q = fish[i], dir = Math.sin(now * q.v * 0.5 + q.ph) > 0 ? 1 : -1, xx = lx + 20 + ((q.x + 0.08 * Math.sin(now * q.v * 0.5 + q.ph)) % 1) * (lw - 40), yy = wy + 12 + q.y * (lh - 30) * (0.6 + 0.4 * Math.sin(q.x * 3.1)); drawFish(ctx, xx, yy, q.s, dir, i % 3 ? "#f2b84b" : "#e88a3a"); }
      ctx.restore();
      var bxp = lx + lw * 0.72 + Math.sin(now * 0.6) * 6, byp = wy; ctx.save(); ctx.fillStyle = "#8a4b2a"; ctx.beginPath(); ctx.moveTo(bxp - 30, byp - 8); ctx.lineTo(bxp + 30, byp - 8); ctx.lineTo(bxp + 20, byp + 4); ctx.lineTo(bxp - 20, byp + 4); ctx.closePath(); ctx.fill(); ctx.fillStyle = "#f4f1ea"; ctx.fillRect(bxp - 8, byp - 22, 14, 14); ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(bxp + 22, byp - 8); ctx.lineTo(bxp + 40, byp - 26); ctx.stroke();
      if (Hh > 0){ ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(bxp + 40, byp - 26); ctx.lineTo(bxp + 44, wy + Math.min(lh - 10, 18 + Hh * 1.4)); ctx.stroke(); ctx.setLineDash([]); D.dot(c, bxp + 44, wy + Math.min(lh - 10, 18 + Hh * 1.4), 3, "#c0321d"); } ctx.restore();
      D.label(c, "pêche h = " + F(Hh, 1) + " / u.t.", bxp, 12, {color: "#8a4b2a", size: 10.5});
      D.display(c, F(sim.y, 0), lx + 52, 26, {w: 84, h: 40, caption: "POISSONS", size: 15});
      D.label(c, "t = " + F(sim.t, 1) + " / " + TS, lx + 120, 22, {color: P.acc, align: "left", size: 10.5});
      /* --- évolution y(t) --- */
      var ymax = Math.max(KK * 1.5, 20, y0.value * 1.05), ax = axIn(c, {x: 0, y: h1, w: W, h: h2 - h1}, {x0: 0, x1: TS, y0: 0, y1: ymax, xl: "t (u.t.)", yl: "y", t: 14, b: 24});
      if (isFinite(ys)){ hl(c, ax, ys, P.green, [6, 4], 1.4); D.label(c, "stable " + F(ys, 1), ax.R - 4, ax.Y(ys) - 10, {color: P.green, size: 10, align: "right"}); if (Hh > 0){ hl(c, ax, yu, P.red, [4, 4], 1.4); D.label(c, "instable " + F(yu, 1), ax.R - 4, ax.Y(yu) + 11, {color: P.red, size: 10, align: "right"}); } }
      hl(c, ax, KK / 4, "rgba(98,54,196,.4)", [2, 4], 1.2);
      var pr = [[sim.t, sim.y]], yp = sim.y; for (i = 0; i < 120 && pr[pr.length - 1][0] < TS; i++){ var hs = (TS - sim.t) / 120; var a1 = f(yp), a2 = f(yp + hs / 2 * a1), a3 = f(yp + hs / 2 * a2), a4 = f(yp + hs * a3); yp = Math.max(0, yp + hs / 6 * (a1 + 2 * a2 + 2 * a3 + a4)); pr.push([pr[pr.length - 1][0] + hs, yp]); if (yp <= 0) break; }
      poly(c, ax, pr, "rgba(31,75,158,.35)", 2, [5, 4]); poly(c, ax, sim.hist, P.acc, 3.2); D.dot(c, ax.X(sim.t), ax.Y(sim.y), 6, P.red);
      /* --- diagramme de phase --- */
      var yb = Math.max(KK * 1.5, 20), fmax = Math.max(Rr * KK / 4, 1), ax2 = axIn(c, {x: 0, y: h2, w: W, h: H - h2}, {x0: 0, x1: yb, y0: -fmax * 1.6 - Hh * 0.3, y1: fmax * 1.3, xl: "y", yl: "y′", t: 14, b: 24, l: 50}); PH = ax2;
      D.fn(c, ax2, function(y){ return Rr * y * (1 - y / KK) - Hh; }, P.violet, 3); if (Hh > 0) D.fn(c, ax2, function(y){ return Rr * y * (1 - y / KK); }, "rgba(98,54,196,.28)", 1.8, [5, 4]);
      var cur = f(sim.y), dir2 = cur > 0.05 ? 1 : cur < -0.05 ? -1 : 0; if (dir2) D.arrow(c, ax2.X(sim.y), ax2.Y(0), ax2.X(sim.y) + dir2 * 30, ax2.Y(0), P.red, 2.6);
      if (isFinite(ys)){ D.dot(c, ax2.X(ys), ax2.Y(0), 6.5, P.green); if (Hh > 0){ ctx.save(); ctx.beginPath(); ctx.arc(ax2.X(yu), ax2.Y(0), 6.5, 0, 7); ctx.fillStyle = "#fff"; ctx.fill(); ctx.strokeStyle = P.red; ctx.lineWidth = 2.6; ctx.stroke(); ctx.restore(); } }
      hnd(c, ax2.X(sim.y), ax2.Y(cur), P.red, "glisse : y");
      D.label(c, "y′ = r·y(1 − y/K) − h", ax2.R - 6, ax2.T + 8, {color: P.violet, align: "right", size: 11, math: true});
      var best = Hc * TS, ok = sim.t >= TS - 1e-9 && sim.cat >= 0.9 * best && sim.y >= KK / 4;
      ro.set(0, isFinite(ys) ? F(ys, 1) : "aucun"); ro.set(1, isFinite(yu) ? (Hh === 0 ? "0" : F(yu, 1)) : "aucun"); ro.set(2, F(Hc, 2) + " /u.t."); ro.set(3, F(sim.cat, 0) + " (max " + F(best, 0) + ")");
      if (ok){ if (!won){ won = true; wins++; } nt.set("Défi réussi : " + F(sim.cat, 0) + " poissons pêchés (" + F(sim.cat / best * 100, 0) + " % du maximum soutenable) et " + F(sim.y, 0) + " poissons restants. La clé : laisser la population atteindre K/2 = " + F(KK / 2, 0) + " puis prélever h ≈ rK/4.", "ok"); }
      else if (Hh > Hc) nt.set("h > rK/4 = " + F(Hc, 2) + " : plus aucun équilibre, y′ < 0 pour tout y. Le lac se vide en temps fini si tu ne réduis pas la pêche.", "warn");
      else if (sim.dead) nt.set("Le lac est vide : la population est passée sous l'équilibre instable. Relance une saison.", "warn");
      else if (sim.t >= TS) nt.set("Saison finie : " + F(sim.cat, 0) + " poissons pêchés sur " + F(best, 0) + " possibles" + (sim.y < KK / 4 ? ", mais il reste moins de K/4 poissons." : ".") + " Défi : au moins 90 % en gardant y ≥ K/4 = " + F(KK / 4, 0) + ".", "warn");
      else nt.set("Défi : pêche au moins " + F(0.9 * best, 0) + " poissons en 40 u.t. et garde au moins K/4 = " + F(KK / 4, 0) + " poissons à la fin (ligne violette pointillée). Le pointillé bleu prévoit l'avenir avec le h actuel.", "");
    });
    season(); lp.play();
  }
});

/* 4 ---- oscillateur libre : m x'' + c x' + k x = 0 ---- */
function osc(m, cc, kk, x0, v0){
  var D0 = cc * cc - 4 * m * kk;
  if (Math.abs(D0) < 1e-9){ var l = -cc / (2 * m); return {reg: "crit", l1: l, l2: l, f: function(t){ return Math.exp(l * t) * (x0 + (v0 - l * x0) * t); }, d: function(t){ return Math.exp(l * t) * (l * (x0 + (v0 - l * x0) * t) + (v0 - l * x0)); }}; }
  if (D0 < 0){ var al = -cc / (2 * m), w = Math.sqrt(-D0) / (2 * m), B = (v0 - al * x0) / w; return {reg: "sous", al: al, w: w, re: al, im: w, f: function(t){ return Math.exp(al * t) * (x0 * Math.cos(w * t) + B * Math.sin(w * t)); }, d: function(t){ return Math.exp(al * t) * ((al * x0 + w * B) * Math.cos(w * t) + (al * B - w * x0) * Math.sin(w * t)); }}; }
  var s = Math.sqrt(D0), l1 = (-cc + s) / (2 * m), l2 = (-cc - s) / (2 * m), A = (v0 - l2 * x0) / (l1 - l2), Bq = x0 - A;
  return {reg: "sur", l1: l1, l2: l2, f: function(t){ return A * Math.exp(l1 * t) + Bq * Math.exp(l2 * t); }, d: function(t){ return A * l1 * Math.exp(l1 * t) + Bq * l2 * Math.exp(l2 * t); }};
}
function springDraw(c, x0px, xm, y, w, col){ var ctx = c.ctx, n = 12, len = xm - x0px; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0px, y); ctx.lineTo(x0px + len * 0.1, y); for (var i = 0; i < n; i++){ var xx = x0px + len * (0.1 + 0.8 * (i + 0.5) / n); ctx.lineTo(xx, y + (i % 2 ? 1 : -1) * w); } ctx.lineTo(x0px + len * 0.9, y); ctx.lineTo(xm, y); ctx.stroke(); ctx.restore(); }
SFA.sim({
  id: "um-c05-oscillateur", ch: "c05", tag: "EDO linéaire d'ordre 2",
  titre: "Masse-ressort amorti : les racines de l'équation caractéristique décident de tout",
  resume: "m x″ + c x′ + k x = 0. Tire la masse et lâche-la : selon le signe de c² − 4mk, elle oscille, revient au plus vite ou se traîne. Les racines de l'équation caractéristique bougent dans le plan complexe. Défi : règle l'amortisseur.",
  but: "Glisse la masse (bloc bleu) pour l'écarter, puis lâche-la : la courbe x(t) se trace. Règle m, c, k ou clique un régime prêt à l'emploi ; en bas, les racines λ de mλ² + cλ + k = 0 bougent dans le plan complexe. Défi « amortisseur » : la masse doit rester dans la bande ± 5 % de x₀ avant 3 s, sans dépasser l'équilibre de plus de 5 %.",
  aRetenir: "Équation caractéristique mλ² + cλ + k = 0, Δ = c² − 4mk. Δ < 0 : x = e^(αt)(A cos ωt + B sin ωt), α = −c/2m, ω = √(4mk − c²)/2m ; Δ = 0 : x = (A + Bt)e^(λt) ; Δ > 0 : x = A e^(λ₁t) + B e^(λ₂t). Si c > 0, toutes les solutions tendent vers 0 (les racines ont une partie réelle < 0).",
  piege: "L'amortissement critique n'est pas « le plus fort » : c'est le plus rapide retour à l'équilibre sans dépassement. Au-delà (sur-amorti), le retour est plus lent à cause de la racine la plus proche de 0.",
  build: function(k, S){
    var c = k.canvas(250), c0 = k.canvas(96), c3 = k.canvas(190), st = {t: 0};
    var m = k.slider("Masse m", 0.2, 3, 0.05, 1, "kg"), cc = k.slider("Frottement c", 0, 8, 0.05, 0.8, "kg/s"), kk = k.slider("Raideur k", 0.5, 12, 0.1, 4, "N/m"), x0 = k.slider("Position initiale x₀", -1, 1, 0.05, 1, "m"), v0 = k.slider("Vitesse initiale v₀", -3, 3, 0.1, 0, "m/s");
    var ro = k.readouts(["Δ = c² − 4mk", "Racines λ", "Régime", "Rapport ζ = c/(2√(mk))"]), nt = k.note("", "");
    k.seg("Régime prêt à l'emploi", [["n", "Sans frottement"], ["s", "Sous-amorti"], ["c", "Critique"], ["o", "Sur-amorti"]], "s", function(v){ m.set(1); kk.set(4); x0.set(1); v0.set(0); cc.set(v === "n" ? 0 : v === "s" ? 0.8 : v === "c" ? 4 : 7); st.t = 0; });
    var TT = 12, lp = k.loop(function(dt){ if (!st.hold) st.t += dt; if (st.t > TT + 1) st.t = 0; k.redraw(); }); lp.play();
    k.button("Relancer", function(){ st.t = 0; }, true);
    var dfi = k.toggle("Défi amortisseur : stable à ± 5 % avant 3 s, dépassement < 5 %", false), wins = 0, won = false;
    c0.cv.style.touchAction = "none"; c0.cv.style.cursor = "grab";
    c0.pointer(function(t, p){ if (!st.sc) return; if (t === "down"){ st.hold = Math.abs(p.x - st.xm) < 40; if (st.hold){ st.t = 0; v0.set(0); } } if ((t === "down" || t === "drag") && st.hold){ x0.set(Math.round(cl((p.x - st.x0px) / st.sc, -1, 1) * 20) / 20); st.t = 0; k.redraw(); } if (t === "up"){ st.hold = false; st.t = 0; } });
    k.draw(function(){
      c.clear(); c0.clear(); c3.clear(); var M = m.value, C = cc.value, Kk = kk.value, X0 = x0.value, V0 = v0.value, o = osc(M, C, Kk, X0, V0), t = Math.min(st.t, TT), ctx = c.ctx;
      var amp = Math.max(Math.abs(X0), Math.sqrt(X0 * X0 + V0 * V0 * M / Kk), 0.2) * 1.2, ax = D.axes(c, {x0: 0, x1: TT, y0: -amp, y1: amp, xl: "t (s)", yl: "x (m)"});
      if (o.reg === "sous" && C > 0){ var env = Math.sqrt(X0 * X0 + Math.pow((V0 - o.al * X0) / o.w, 2)); D.fn(c, ax, function(s){ return env * Math.exp(o.al * s); }, "rgba(192,50,29,.5)", 1.8, [5, 4]); D.fn(c, ax, function(s){ return -env * Math.exp(o.al * s); }, "rgba(192,50,29,.5)", 1.8, [5, 4]); }
      D.fn(c, ax, o.f, P.acc, 3.2); pt(c, ax, t, o.f(t), P.red, 6.5); vl(c, ax, t, "#b6bfcc", [3, 4], 1.2);
      // masse-ressort
      var W0 = c0.W, Y0 = c0.H / 2, sc = (W0 - 110) / 2 / Math.max(amp, 0.5) * 0.9, xm = W0 / 2 + 20 + o.f(t) * sc, c0x = c0.ctx; st.sc = sc; st.x0px = W0 / 2 + 20; st.xm = xm;
      if (dfi.value){ var band = 0.05 * Math.abs(X0), ts = 0, ov = 0; for (var q = 0; q <= 600; q++){ var tq = TT * q / 600, xq = o.f(tq); if (Math.abs(xq) > band) ts = tq; ov = Math.max(ov, -xq * Math.sign(X0 || 1)); } ov = Math.abs(X0) > 1e-9 ? ov / Math.abs(X0) : 0;
        c.ctx.save(); c.ctx.fillStyle = "rgba(36,119,90,.12)"; c.ctx.fillRect(ax.L, ax.Y(band), ax.R - ax.L, ax.Y(-band) - ax.Y(band)); c.ctx.restore(); vl(c, ax, 3, P.amber, [5, 4], 1.6); D.label(c, "3 s", ax.X(3) + 4, ax.T + 10, {color: P.amber, size: 10.5, align: "left"}); if (ts > 0) D.dot(c, ax.X(ts), ax.Y(o.f(ts)), 5, P.green); st.ts = ts; st.ov = ov; }
      c0x.fillStyle = "#e3e7ed"; c0x.fillRect(0, Y0 + 24, W0, 4); c0x.fillStyle = "#6b7380"; c0x.fillRect(14, Y0 - 28, 8, 56); springDraw(c0, 22, xm - 20, Y0, 11, P.teal);
      c0x.fillStyle = P.acc; c0x.beginPath(); c0x.roundRect ? c0x.roundRect(xm - 20, Y0 - 20, 40, 40, 6) : c0x.rect(xm - 20, Y0 - 20, 40, 40); c0x.fill(); D.line(c0, W0 / 2 + 20, Y0 - 30, W0 / 2 + 20, Y0 + 30, "#9aa5b4", 1.2, [3, 3]); lab(c0, "x = 0", W0 / 2 + 20, Y0 - 38, "#6b7380", 11);
      // plan complexe des racines
      var roots = o.reg === "sous" ? [[o.re, o.im], [o.re, -o.im]] : [[o.l1, 0], [o.l2, 0]], Rm = Math.max(1.5, Math.abs(o.re || 0) * 1.4, Math.abs(o.l1 || 0) * 1.2, Math.abs(o.l2 || 0) * 1.2, o.im ? o.im * 1.4 : 0), ax3 = D.axes(c3, {x0: -Rm * 1.05, x1: Rm * 0.35, y0: -Rm * 0.75, y1: Rm * 0.75, xl: "Re λ", yl: "Im λ", l: 50});
      c3.ctx.fillStyle = "rgba(36,119,90,.07)"; c3.ctx.fillRect(ax3.L, ax3.T, ax3.X(0) - ax3.L, ax3.B - ax3.T); lab(c3, "Re λ < 0 : amortissement", ax3.L + 8, ax3.T + 12, P.green, 11, "left");
      roots.forEach(function(q){ pt(c3, ax3, q[0], q[1], P.red, 6.5); }); if (o.reg === "sous"){ D.line(c3, ax3.X(o.re), ax3.Y(o.im), ax3.X(o.re), ax3.Y(-o.im), "rgba(192,50,29,.4)", 1.4, [4, 3]); }
      lab(c3, o.reg === "sous" ? "λ = " + F(o.re, 2) + " ± " + F(o.im, 2) + " i" : "λ = " + F(o.l1, 2) + (o.reg === "crit" ? " (double)" : " ; " + F(o.l2, 2)), ax3.R - 6, ax3.B - 10, P.red, 12, "right");
      var Dl = C * C - 4 * M * Kk; ro.set(0, F(Dl, 2)); ro.set(1, o.reg === "sous" ? F(o.re, 2) + " ± " + F(o.im, 2) + " i" : F(o.l1, 2) + " ; " + F(o.l2, 2)); ro.set(2, C === 0 ? "oscillations libres" : o.reg === "sous" ? "sous-amorti" : o.reg === "crit" ? "critique" : "sur-amorti"); ro.set(3, F(C / (2 * Math.sqrt(M * Kk)), 3));
      if (dfi.value && Math.abs(X0) > 1e-9){ var okd = st.ts < 3 && st.ov < 0.05; if (okd && !won){ won = true; wins++; } if (!okd) won = false;
        nt.set(okd ? "Défi réussi : la masse reste à ± 5 % de l'équilibre après " + F(st.ts, 2) + " s, avec " + F(st.ov * 100, 1) + " % de dépassement. ζ = c/(2√(mk)) = " + F(C / (2 * Math.sqrt(M * Kk)), 2) + " : un amortisseur bien réglé est proche du régime critique (ζ ≈ 0,7 à 1)." : "Défi : stabilisation à ± 5 % en " + F(st.ts, 2) + " s (objectif < 3 s), dépassement " + F(st.ov * 100, 1) + " % (objectif < 5 %). " + (st.ov >= 0.05 ? "Trop d'oscillations : augmente c." : "Trop lent : diminue c (ou raidis k)."), okd ? "ok" : "warn"); return; }
      if (dfi.value){ nt.set("Défi : écarte d'abord la masse (x₀ ≠ 0).", "warn"); return; }
      nt.set(C === 0 ? "Sans frottement : racines imaginaires pures ±iω₀, ω₀ = √(k/m) = " + F(Math.sqrt(Kk / M), 2) + " rad/s ; période " + F(2 * PI / Math.sqrt(Kk / M), 2) + " s, amplitude constante." : o.reg === "sous" ? "Pseudo-période " + F(2 * PI / o.w, 2) + " s ; l'amplitude est multipliée par e^(−c/2m) = " + F(Math.exp(o.al), 3) + " par seconde (enveloppe rouge pointillée)." : o.reg === "crit" ? "Amortissement critique : retour à l'équilibre le plus rapide sans oscillation." : "Sur-amorti : deux exponentielles décroissantes ; la plus lente (λ = " + F(Math.max(o.l1, o.l2), 3) + ") domine à long terme.", "");
    });
  }
});

/* 5 ---- oscillateur forcé et résonance (3D) ---- */
SFA.sim({
  id: "um-c05-resonance", ch: "c05", tag: "Résonance (3D)",
  titre: "Oscillateur forcé : la résonance, de la courbe de réponse à la spirale en 3D",
  resume: "x″ + 2ζω₀x′ + ω₀²x = cos ωt. Balaye la fréquence excitatrice ω, vois l'amplitude exploser près de ω₀ et regarde la trajectoire (x, v, t) s'enrouler vers une ellipse. Tourne la vue 3D à la souris.",
  but: "Règle la fréquence ω de la force et l'amortissement ζ (ω₀ = 2 rad/s). En haut : courbe de résonance A(ω) avec le point de fonctionnement. Au milieu : x(t) à partir du repos (régime transitoire puis permanent). En bas : la trajectoire dans l'espace (x, v/ω₀, t) — fais-la tourner en la tirant.",
  aRetenir: "Solution = transitoire (qui meurt, e^(−ζω₀t)) + régime permanent x_p = A cos(ωt − φ) avec A = 1/√((ω₀² − ω²)² + (2ζω₀ω)²). Pic de résonance en ω_r = ω₀√(1 − 2ζ²) (si ζ < 1/√2) ; plus ζ est petit, plus le pic est haut (A ≈ 1/(2ζω₀²)). Sans frottement, A → ∞ : l'énergie s'accumule à chaque cycle.",
  piege: "La fréquence de résonance n'est pas exactement ω₀ dès qu'il y a du frottement (ω_r < ω₀), et au démarrage la réponse oscille de façon irrégulière (battements) avant de se stabiliser.",
  build: function(k, S){
    var c0 = k.canvas(96), c = k.canvas(220), c2 = k.canvas(190), c3 = k.canvas(320), st = {t: 0, az: 0.7, el: 0.45, drag: false, lx: 0, ly: 0};
    var w0 = 2, wv = k.slider("Fréquence de la force ω", 0.2, 5, 0.01, 1.6, "rad/s"), zt = k.slider("Amortissement ζ", 0.03, 0.9, 0.01, 0.12, "");
    var ro = k.readouts(["Amplitude permanente A(ω)", "Amplification A(ω)/A(0)", "Déphasage φ", "Fréquence de résonance ω_r"]), nt = k.note("", "");
    var TT = 40, lp = k.loop(function(dt){ st.t += dt * 2; if (st.t > TT) st.t = 0; k.redraw(); }); lp.play();
    k.button("Relancer depuis le repos", function(){ st.t = 0; }, true);
    c.cv.style.touchAction = "none"; c.cv.style.cursor = "ew-resize";
    c.pointer(function(t, p){ if (t === "down" || t === "drag"){ var X0 = 46, X1 = c.W - 16; wv.set(Math.round(cl(0.2 + (p.x - X0) / (X1 - X0) * 4.8, 0.2, 5) * 100) / 100); k.redraw(); } });
    c3.pointer(function(t, p){ if (t === "down"){ st.drag = true; st.lx = p.x; st.ly = p.y; } else if (t === "drag"){ st.az += (p.x - st.lx) * 0.012; st.el = cl(st.el + (p.y - st.ly) * 0.01, -1.3, 1.3); st.lx = p.x; st.ly = p.y; } else if (t === "up") st.drag = false; });
    function sol(w, z){
      var A = 1 / Math.sqrt(Math.pow(w0 * w0 - w * w, 2) + Math.pow(2 * z * w0 * w, 2)), ph = Math.atan2(2 * z * w0 * w, w0 * w0 - w * w), wd = w0 * Math.sqrt(1 - z * z), a = z * w0;
      var xp0 = A * Math.cos(ph), vp0 = A * w * Math.sin(ph), C1 = -xp0, C2 = (-vp0 + a * C1) / wd;
      return {A: A, ph: ph, x: function(t){ var e = Math.exp(-a * t); return A * Math.cos(w * t - ph) + e * (C1 * Math.cos(wd * t) + C2 * Math.sin(wd * t)); }, v: function(t){ var e = Math.exp(-a * t); return -A * w * Math.sin(w * t - ph) + e * ((-a * C1 + wd * C2) * Math.cos(wd * t) + (-a * C2 - wd * C1) * Math.sin(wd * t)); }};
    }
    function pj(x, y, z, cx, cy, s){ var ca = Math.cos(st.az), sa = Math.sin(st.az), ce = Math.cos(st.el), se = Math.sin(st.el), X = x * ca - y * sa, Y = x * sa + y * ca; return [cx + s * X, cy - s * (z * ce + Y * se)]; }
    k.draw(function(){
      c.clear(); c2.clear(); c3.clear(); c0.clear(); var Z = zt.value, Wv = wv.value, s = sol(Wv, Z), t = Math.min(st.t, TT), i;
      var Am = function(w){ return 1 / Math.sqrt(Math.pow(w0 * w0 - w * w, 2) + Math.pow(2 * Z * w0 * w, 2)); }, Ar = 0.25; for (i = 0; i <= 500; i++) Ar = Math.max(Ar, Am(0.2 + 4.8 * i / 500));
      var ax = D.axes(c, {x0: 0, x1: 5, y0: 0, y1: Ar * 1.12, xl: "ω (rad/s)", yl: "A(ω)"}); D.fn(c, ax, Am, P.violet, 3.2); vl(c, ax, w0, "#9aa5b4", [4, 4], 1.2); lab(c, "ω₀", ax.X(w0), ax.B + 14, "#6b7380", 12); D.label(c, "glisse le point rouge", ax.R - 6, ax.T + 4, {color:P.red, align:"right", base:"top", size:10.5});
      pt(c, ax, Wv, s.A, P.red, 6.5); var wr = Z < Math.SQRT1_2 ? w0 * Math.sqrt(1 - 2 * Z * Z) : 0; if (wr > 0) { pt(c, ax, wr, Am(wr), P.amber, 4.5); }
      var Rt = 0.2; for (i = 0; i <= 400; i++){ var tq = TT * i / 400; Rt = Math.max(Rt, Math.abs(s.x(tq)), Math.abs(s.v(tq)) / w0); } Rt *= 1.1; var ax2 = D.axes(c2, {x0: 0, x1: TT, y0: -Rt, y1: Rt, xl: "t (s)", yl: "x(t)"}), N = 700, pts = [], f1 = [];
      for (i = 0; i <= N; i++){ var tt = TT * i / N; pts.push([tt, s.x(tt)]); } poly(c2, ax2, pts, P.acc, 2.4);
      D.fn(c2, ax2, function(u){ return 0.0 * u; }, "#9aa5b4", 1, [3, 3]); var fa = Math.min(Rt * 0.5, 0.5); D.fn(c2, ax2, function(u){ return fa * Math.cos(Wv * u); }, "rgba(194,106,12,.35)", 1.4);
      pt(c2, ax2, t, s.x(t), P.red, 6); vl(c2, ax2, t, "#b6bfcc", [3, 4], 1.2); lab(c2, "force (orange)", ax2.R - 6, ax2.T + 12, P.amber, 11, "right");
      // masse-ressort
      var W0 = c0.W, Y0 = c0.H / 2, sc = (W0 - 140) / 2 / Rt, xm = W0 / 2 + 30 + s.x(t) * sc, c0x = c0.ctx; c0x.fillStyle = "#6b7380"; c0x.fillRect(14, Y0 - 24, 8, 48); springDraw(c0, 22, xm - 18, Y0, 9, P.teal); c0x.fillStyle = P.acc; c0x.fillRect(xm - 18, Y0 - 18, 36, 36); D.line(c0, W0 / 2 + 30, Y0 - 26, W0 / 2 + 30, Y0 + 26, "#9aa5b4", 1.2, [3, 3]);
      var fq = Math.cos(Wv * t) * 46; if (Math.abs(fq) > 4) D.arrow(c0, xm + (fq > 0 ? 22 : -22), Y0 - 30, xm + (fq > 0 ? 22 : -22) + fq, Y0 - 30, P.amber, 3); D.label(c0, "force excitatrice", W0 - 12, 16, {color:P.amber, align:"right", size:10.5});
      // 3D
      var cx3 = c3.W / 2, cy3 = c3.H / 2 + 8, vs = w0, R = Rt, sc3 = Math.min(c3.W * 0.34, c3.H * 0.42) / R, zh = c3.H * 0.30 / 1, ctx3 = c3.ctx;
      function P3(x, y, tz){ return pj(x, y, (tz / TT - 0.5) * 1.5 * R, cx3, cy3, sc3); }
      var corners = [[-R, -R], [R, -R], [R, R], [-R, R]];
      ctx3.save(); ctx3.strokeStyle = "rgba(138,149,163,.55)"; ctx3.lineWidth = 1.2;
      [0, TT].forEach(function(tz){ ctx3.beginPath(); corners.forEach(function(q, ii){ var p = P3(q[0], q[1], tz); ii ? ctx3.lineTo(p[0], p[1]) : ctx3.moveTo(p[0], p[1]); }); ctx3.closePath(); ctx3.fillStyle = tz === 0 ? "rgba(30,63,143,.05)" : "rgba(0,0,0,0)"; ctx3.fill(); ctx3.stroke(); });
      corners.forEach(function(q){ var a = P3(q[0], q[1], 0), b = P3(q[0], q[1], TT); ctx3.beginPath(); ctx3.moveTo(a[0], a[1]); ctx3.lineTo(b[0], b[1]); ctx3.stroke(); }); ctx3.restore();
      var a0 = P3(-R, 0, 0), a1 = P3(R, 0, 0), b0 = P3(0, -R, 0), b1 = P3(0, R, 0); D.line(c3, a0[0], a0[1], a1[0], a1[1], "#9aa5b4", 1.2); D.line(c3, b0[0], b0[1], b1[0], b1[1], "#9aa5b4", 1.2); lab(c3, "x", a1[0] + 8, a1[1], "#6b7380", 12); lab(c3, "v/ω₀", b1[0] + 4, b1[1] - 8, "#6b7380", 12);
      var tl = P3(R, R, TT); lab(c3, "t", tl[0] + 10, tl[1], "#6b7380", 12);
      var M = 420, last = null, ctx = c3.ctx; ctx.save(); ctx.lineCap = "round"; ctx.lineWidth = 2.4;
      for (i = 0; i <= M; i++){ var tj = t * i / M, pp = P3(s.x(tj), s.v(tj) / vs, tj), ps = P3(s.x(tj), s.v(tj) / vs, 0); if (last){ ctx.strokeStyle = "hsl(" + (220 - 170 * tj / TT) + ",70%,45%)"; ctx.beginPath(); ctx.moveTo(last[0], last[1]); ctx.lineTo(pp[0], pp[1]); ctx.stroke(); ctx.strokeStyle = "rgba(15,27,45,.12)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(last[2], last[3]); ctx.lineTo(ps[0], ps[1]); ctx.stroke(); ctx.lineWidth = 2.4; } last = [pp[0], pp[1], ps[0], ps[1]]; }
      ctx.restore(); if (last) pt(c3, {X: function(v){ return v; }, Y: function(v){ return v; }}, last[0], last[1], P.red, 5.5);
      lab(c3, "Projection au sol : portrait de phase (x, v/ω₀)", 10, 14, "#6b7380", 11, "left");
      ro.set(0, F(s.A, 3)); ro.set(1, F(s.A / Am(0), 2) + " ×"); ro.set(2, F(s.ph * 180 / PI, 1) + "°"); ro.set(3, wr > 0 ? F(wr, 3) + " rad/s" : "pas de pic");
      nt.set(Z < 0.06 && Math.abs(Wv - w0) < 0.15 ? "Quasi-résonance (amortissement très faible) : l'amplitude permanente atteint " + F(s.A, 2) + " — mais il faut beaucoup de temps pour y arriver à partir du repos." : "Régime permanent : amplitude " + F(s.A, 3) + " (amplification maximale possible ≈ " + F(1 / (2 * Z * Math.sqrt(Math.max(1e-6, 1 - Z * Z))), 1) + " ×), déphasage " + F(s.ph * 180 / PI, 0) + "° (0° bien sous ω₀, 90° à ω₀, 180° bien au-dessus). Le transitoire décroît en e^(−" + F(Z * w0, 2) + "·t).", "");
    });
  }
});
})();
