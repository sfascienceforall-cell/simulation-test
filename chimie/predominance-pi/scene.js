/* SFA · scène animée de la page chimie/predominance-pi/ : simulation originale (vague 7, 28/12/2026). Fichier assemblé : ne pas éditer à la main. */
(function(){
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; bloc privé de ce fichier */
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
/* aides de dessin (vague 7, décembre 2026) : nombres, bandeau, verrerie, loupe, graphe ; bloc privé de ce fichier */
var X = (function(){
  var X = {}, D = X.D = Object.create(LABC);
  /* textes : indices et exposants dessinés avec les vrais chiffres de la police, surélevés ou abaissés (« 10⁻³ », « SO₄²⁻ », « U_s », « R_{ch} », « 10^{2,8} ») ; les caractères Unicode ⁰⁴⁻ viennent d'une autre police et s'alignent mal */
  var UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", DN = "₀₁₂₃₄₅₆₇₈₉", KS = [1, 0.72, 0.74], KY = [0, 0.27, -0.36], PC = {};
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)|\^\{([^}]*)\}|([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+)|([₀₁₂₃₄₅₆₇₈₉]+)/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]);
      out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 1] : m[3] != null ? [m[3], 2] : m[4] != null ? [m[4].replace(/./g, function(c){ return c === "⁻" ? "−" : c === "⁺" ? "+" : UP.indexOf(c); }), 2] : [m[5].replace(/./g, function(c){ return DN.indexOf(c); }), 1]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (Object.keys(PC).length > 3000) PC = {}; return (PC[t] = out); }
  D.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = D.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width; }); ctx.font = f0; return v; };
  D.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = D.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = D.font(s * KS[p[1]], w); if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width; }); }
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
  /* écarte des entités pour qu'aucune n'en touche une autre : E = [{x, y, c:[[dx, dy, r, …], …] (disques), m (mobilité, 0 = fixe), g (groupe : pas de répulsion entre soi)}], gap = écart minimal, box(e) ramène dans le cadre */
  X.sep = function(E, gap, n, box){ var i, j, it, mv, a, b, p, q, P, best, nx, ny, d, ux, uy, wa;
    E.forEach(function(e){ e.R = 0; e.c.forEach(function(z){ e.R = Math.max(e.R, Math.hypot(z[0], z[1]) + z[2]); }); });
    for (it = 0; it < n; it++){ mv = 0;
      for (i = 0; i < E.length; i++) for (j = i + 1; j < E.length; j++){ a = E[i]; b = E[j]; if ((!a.m && !b.m) || (a.g != null && a.g === b.g)) continue; ux = b.x - a.x; uy = b.y - a.y; d = a.R + b.R + gap; if (ux > d || ux < -d || uy > d || uy < -d) continue;
        best = 0; for (p = 0; p < a.c.length; p++) for (q = 0; q < b.c.length; q++){ P = b.c[q]; var ex = ux + P[0] - a.c[p][0], ey = uy + P[1] - a.c[p][1], dd = Math.sqrt(ex * ex + ey * ey), pen = a.c[p][2] + P[2] + gap - dd; if (pen > best){ best = pen; if (dd < 1e-3){ ex = Math.cos(i + 2 * j); ey = Math.sin(i + 2 * j); dd = 1; } nx = ex / dd; ny = ey / dd; } }
        if (best > 0){ mv = Math.max(mv, best); wa = a.m / (a.m + b.m); a.x -= nx * best * wa; a.y -= ny * best * wa; b.x += nx * best * (1 - wa); b.y += ny * best * (1 - wa); } }
      if (box) E.forEach(function(e){ if (e.m) box(e); });
      if (mv < 0.04) break; }
    return E; };
  X.inDisk = function(x, y, r){ return function(e){ for (var k = 0; k < 2; k++) e.c.forEach(function(z){ var dx = e.x + z[0] - x, dy = e.y + z[1] - y, d = Math.hypot(dx, dy), o = d + z[2] - r; if (o > 0){ e.x -= dx / d * o; e.y -= dy / d * o; } }); }; };
  X.inRect = function(x0, y0, x1, y1){ return function(e){ var a = 0, b = 0, c = 0, d = 0; e.c.forEach(function(z){ a = Math.max(a, x0 - (e.x + z[0] - z[2])); b = Math.max(b, e.x + z[0] + z[2] - x1); c = Math.max(c, y0 - (e.y + z[1] - z[2])); d = Math.max(d, e.y + z[1] + z[2] - y1); }); e.x += a - b; e.y += c - d; }; };
  X.halo = function(ctx){ return D.dk(ctx) ? D.N.card : "rgba(255,255,255,.95)"; };   /* liseré à la couleur de la carte, clair ou nuit */
  /* bandeau du haut : grande valeur (segments colorés), phrase (de la plus longue à la plus courte), pastille à droite ; renvoie le y suivant */
  X.head = function(ctx, W, big, small, chip, o){ o = o || {};
    var mob = W < 420, hh = 72, s = mob ? 23 : 27; if (typeof big === "string") big = [[big]];
    D.card(ctx, 10, 10, W - 20, hh);
    var cs = mob ? 12 : 13, cw = chip && chip.t ? D.tagW(ctx, chip.t, {s:cs}) + 10 : 0;
    while (s > (o.mn || 15) && X.segW(ctx, big, s) + cw > W - 48) s -= 0.5;
    var bw = X.seg(ctx, big, 24, 10 + hh * 0.38, s, "left");
    if (cw && 24 + bw + cw < W - 18) D.tag(ctx, chip.t, W - 22, 10 + hh * 0.38, {s:cs, a:"right", c:chip.c, stroke:chip.c});
    var ss = mob ? 13 : 14, sw = o.sw || 600; if (o.ss) ss = o.ss; var t = X.pick(ctx, small, o.fx ? ss : Math.max(X.mn, ss - 2), sw, W - 46); while (ss > X.mn && D.tw(ctx, t, ss, sw) > W - 46) ss = Math.max(X.mn, ss - 0.5);
    D.T(ctx, t, 24, 10 + hh * 0.76, {s:ss, w:sw, a:"left", c:o.sc || D.MUT});
    return 10 + hh + 8;
  };
  /* titre d'étape en haut d'une scène (deux lignes au plus) */
  X.step = function(ctx, t, x, y, mw, c, s){ s = s || 16; while (s > 14 && D.tw(ctx, t, s, 800) > mw) s -= 0.5; var L = [t];
    if (D.tw(ctx, t, s, 800) > mw){ var w = t.split(" "), l = ""; while (w.length > 1 && D.tw(ctx, (l + " " + w[0]).trim(), s, 800) <= mw) l = (l + " " + w.shift()).trim(); L = [l, w.join(" ")]; }
    L.forEach(function(q, j){ D.T(ctx, q, x, y + j * (s + 4), {s:s, w:800, a:"left", c:c || D.INK, halo:X.halo(ctx), hw:5}); }); return y + (L.length - 1) * (s + 4) + s / 2; };
  /* ---- verrerie ---- */
  X.LIQ = function(dk, a){ a = a == null ? 1 : a; return dk ? "rgba(90,140,200," + (0.30 * a).toFixed(3) + ")" : "rgba(196,221,243," + (0.75 * a).toFixed(3) + ")"; };
  X.bench = function(ctx, x0, x1, y){ D.raw(ctx, function(){ D.line(ctx, [[x0, y], [x1, y]], D.dk(ctx) ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.18)", 1.5); }); };
  /* burette : corps gradué (liquide jusqu'à la fraction lv), robinet, pointe ; (x, y1) = bas de la pointe */
  X.burette = function(ctx, x, y0, y1, lv, col, open){
    var dk = D.dk(ctx), yb = y1 - 26, w = 15, yl = D.lerp(yb, y0 + 4, lv);
    D.raw(ctx, function(){
      ctx.fillStyle = D.lin(ctx, x - w / 2, 0, x + w / 2, 0, dk ? [[0, "rgba(170,200,240,.16)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.16)"]] : [[0, "rgba(206,220,236,.7)"], [0.5, "rgba(252,253,255,.75)"], [1, "rgba(206,220,236,.7)"]]); ctx.fillRect(x - w / 2, y0, w, yb - y0);
      ctx.fillStyle = col; ctx.fillRect(x - w / 2 + 1, yl, w - 2, yb - yl); ctx.fillRect(x - 1.6, yb, 3.2, 22);
      ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.lineTo(x - w / 2, yb - 4); ctx.lineTo(x - 2.4, yb + 3); ctx.lineTo(x - 2.4, y1 - 4); ctx.lineTo(x - 1.2, y1); ctx.lineTo(x + 1.2, y1); ctx.lineTo(x + 2.4, y1 - 4); ctx.lineTo(x + 2.4, yb + 3); ctx.lineTo(x + w / 2, yb - 4); ctx.lineTo(x + w / 2, y0); ctx.stroke();
      ctx.lineWidth = 1; ctx.strokeStyle = dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.4)"; for (var g = 0, y = y0 + 7; y < yb - 6; y += 6, g++){ ctx.beginPath(); ctx.moveTo(x - w / 2 + 1, y); ctx.lineTo(x - w / 2 + (g % 5 ? 4 : 8), y); ctx.stroke(); }
      /* robinet */
      ctx.save(); ctx.translate(x, yb + 9); ctx.fillStyle = D.lin(ctx, 0, -4, 0, 4, [[0, "#5f8fc8"], [1, "#2c5d96"]]); D.rr(ctx, -6.5, -4, 13, 8, 2.5); ctx.fill(); ctx.rotate(open ? Math.PI / 2 : 0); D.rr(ctx, -11, -2.2, 22, 4.4, 2.2); ctx.fillStyle = dk ? "#9db8dc" : "#1f4b86"; ctx.fill(); ctx.restore();
    });
  };
  /* gouttes qui tombent de (x, y0) à la surface y1 */
  X.drops = function(ctx, x, y0, y1, t, col, n){ if (y1 - y0 < 6) return; D.raw(ctx, function(){ ctx.fillStyle = col; for (var i = 0; i < (n || 2); i++){ var f = (t * 2.1 + i / (n || 2)) % 1, y = y0 + (y1 - y0) * f * f; ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.quadraticCurveTo(x + 3.2, y, x, y + 2.8); ctx.quadraticCurveTo(x - 3.2, y, x, y - 5); ctx.fill(); } }); };
  /* loupe : disque clair cerclé, dessin fn découpé dedans ; pointillés tangents vers le point observé « from », arrêtés au bord du récipient (stop = x de la paroi, ou [cx, cy, r] pour un ballon) */
  X.lens = function(ctx, x, y, r, fn, from, stop){ var dk = D.dk(ctx);
    if (from){ var dx = from[0] - x, dy = from[1] - y, L = Math.hypot(dx, dy), a = Math.atan2(dy, dx), b = Math.acos(Math.min(1, r / L));
      [-1, 1].forEach(function(s){ var px = x + r * Math.cos(a + s * b), py = y + r * Math.sin(a + s * b), u = 1; if (typeof stop === "function"){ for (u = 0; u < 1; u += 0.01) if (stop(D.lerp(px, from[0], u), D.lerp(py, from[1], u))) break; } else if (stop && stop.length){ for (u = 0; u < 1; u += 0.01) if (Math.hypot(D.lerp(px, from[0], u) - stop[0], D.lerp(py, from[1], u) - stop[1]) < stop[2]) break; } else if (stop != null) u = D.clamp((stop - px) / (from[0] - px), 0, 1);
        D.line(ctx, [[px, py], [D.lerp(px, from[0], u), D.lerp(py, from[1], u)]], dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.38)", 1.3, [4, 4]); });
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(200,215,235,.75)" : "rgba(19,35,58,.7)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(from[0], from[1], 5.5, 0, 6.2832); ctx.stroke(); }); }
    ctx.save(); D.raw(ctx, function(){ ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = dk ? "#1b3350" : "#e3effa"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r - 1, 0, 6.2832); ctx.clip(); fn(); ctx.restore();
    D.raw(ctx, function(){ ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); };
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
/* toile : hauteur logique H ; sous 335 px de large, on dessine pour 335 px et on réduit l'ensemble (pointeur ramené à la même échelle) */
function toile(k, H){ var c = k.canvas(H, {studio:true}), o = {cv:c.cv, ctx:c.ctx, z:1, H:H, get W(){ return Math.max(335, c.W); }}; D.adapt(c, function(w){ return w < 335 ? Math.round(H * w / 335) : H; });
  o.debut = function(){ o.z = c.W < 335 ? c.W / 335 : 1; X.mn = 11 / o.z + 0.05; c.clear(); c.ctx.save(); c.ctx.scale(o.z, o.z); D.bg(c.ctx, o.W, H, 24); }; o.fin = function(){ c.ctx.restore(); };
  o.pointer = function(fn){ c.pointer(function(t, p){ fn(t, {x:p.x / o.z, y:p.y / o.z}); }); }; return o; }
/* position dans une suite d'instants : K = [[t, v], …], adoucie à chaque segment */
function tf(K, t){ if (t <= K[0][0]) return K[0][1]; for (var i = 1; i < K.length; i++) if (t < K[i][0]) return D.lerp(K[i - 1][1], K[i][1], D.ease((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; }
/* texte qui suit la démo : L = [[t0, texte], …] → dernier texte commencé */
function dit(L, t){ var r = L[0][1]; L.forEach(function(q){ if (t >= q[0]) r = q[1]; }); return r; }
function mixc(a, b, u){ a = D.hex(a); b = D.hex(b); return "rgb(" + a.map(function(v, i){ return Math.round(v + (b[i] - v) * D.clamp(u, 0, 1)); }).join(",") + ")"; }
/* couleur de texte : version claire ou version nuit */
function tc(ctx, a, b){ return D.dk(ctx) ? b : a; }
/* dessine fn dans les couleurs exactes du canevas, avec une opacité */
function al(ctx, a, fn){ if (a <= 0.01) return; ctx.save(); ctx.globalAlpha *= Math.min(1, a); fn(); ctx.restore(); }
/* gaine de verre : dégradé horizontal clair, contour */
function verre(ctx, x, y, w, h, r){ var dk = D.dk(ctx); D.raw(ctx, function(){ D.rr(ctx, x, y, w, h, r); ctx.fillStyle = D.lin(ctx, x, 0, x + w, 0, dk ? [[0, "rgba(170,200,240,.18)"], [0.5, "rgba(170,200,240,.05)"], [1, "rgba(170,200,240,.18)"]] : [[0, "rgba(206,220,236,.75)"], [0.5, "rgba(252,253,255,.7)"], [1, "rgba(206,220,236,.75)"]]); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.8; ctx.stroke(); }); }
/* corps minimal garanti partout : 11 px réels, même quand la scène est réduite sur un téléphone étroit ; D.T0 = sans minimum (lettres des atomes) */
var DT = D.T; D.tw0 = D.tw; D.T0 = function(ctx, t, x, y, o){ var w = D.tw, r; D.tw = D.tw0; r = DT(ctx, t, x, y, o); D.tw = w; return r; }; D.tw = function(ctx, t, s, w){ return D.tw0(ctx, t, Math.max(s, X.mn), w); }; D.T = function(ctx, t, x, y, o){ if (o && (o.s || 13) < X.mn){ var q = {}, i; for (i in o) q[i] = o[i]; q.s = X.mn; o = q; } return D.T0(ctx, t, x, y, o); };
/* les anciennes pages posent leurs classes sur tous les boutons au chargement : on rend aux boutons à choix de la scène leur style et leur état ; L = [réglages k.seg] */
function propre(L){ /* la page repeint les curseurs toutes les 150 ms (retard visible pendant la démo) : ceux de la scène sont peints par le moteur seul */
  [].forEach.call(document.querySelectorAll("#scene input[type=range]"), function(r){ Object.defineProperty(r, "_sv", {configurable:true, get:function(){ return r.value + "|" + r.min + "|" + r.max; }, set:function(){}}); });
  function f(){ [].forEach.call(document.querySelectorAll("#scene .seg button"), function(b){ b.classList.remove("btn", "sfa-n"); }); L.forEach(function(q){ q.set(q.value); }); } if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function(){ setTimeout(f, 0); }); else f(); }
/* géométries des acides aminés L, forme la plus protonée (champ de forces MMFF94), en centièmes d’ångström ; g = groupes qui perdent un H⁺, dans l’ordre des pKa */
var AA0 = {gly:{e:"N C C O O H H H H H H", p:[-143,-23,0,-19,62,0,105,-25,0,102,-147,0,220,45,0,-143,-86,82,-229,32,0,-143,-86,-82,-23,123,-90,-23,123,90,294,-20,0], b:[0,1,1,1,2,1,2,3,2,2,4,1,0,5,1,0,6,1,0,7,1,1,8,1,1,9,1,4,10,1], g:[["c",2,4,3,10],["n",0,5]]},
  ala:{e:"N C C C O O H H H H H H H H", p:[-122,-95,1,-13,1,-42,-44,137,17,122,-52,4,136,-159,62,226,26,-28,-100,-190,-32,-215,-68,-34,-125,-102,104,-16,2,-152,-144,171,-13,-40,135,126,28,212,-17,308,-18,5], b:[0,1,1,1,2,1,1,3,1,3,4,2,3,5,1,0,6,1,0,7,1,0,8,1,1,9,1,2,10,1,2,11,1,2,12,1,5,13,1], g:[["c",3,5,4,13],["n",0,6]]},
  asp:{e:"N C C C O O C O O H H H H H H H H", p:[-59,-139,-12,-44,3,39,72,73,-31,200,2,3,205,-116,32,308,80,-6,-173,82,20,-187,202,31,-277,2,-11,-78,-142,-113,-139,-184,34,27,-194,7,-26,-7,147,79,177,3,60,73,-140,387,27,15,-355,63,-18], b:[0,1,1,1,2,1,2,3,1,3,4,2,3,5,1,1,6,1,6,7,2,6,8,1,0,9,1,0,10,1,0,11,1,1,12,1,2,13,1,2,14,1,5,15,1,8,16,1], g:[["c",6,8,7,16],["c",3,5,4,15],["n",0,9]]},
  lys:{e:"N C C C C C N C O O H H H H H H H H H H H H H H H H", p:[-255,-134,-24,-215,-3,40,-81,46,-18,42,-36,26,172,32,-20,297,-42,28,419,30,-15,-326,101,20,-316,221,35,-443,43,-15,-205,-216,11,-248,-131,-127,-356,-148,-5,-208,-24,147,-87,48,-128,-66,150,14,42,-45,135,36,-137,-15,173,37,-130,175,135,17,301,-47,138,303,-143,-13,426,38,-118,504,-18,17,423,126,23,-508,117,-21], b:[0,1,1,1,2,1,2,3,1,3,4,1,4,5,1,5,6,1,1,7,1,7,8,2,7,9,1,0,10,1,0,11,1,0,12,1,1,13,1,2,14,1,2,15,1,3,16,1,3,17,1,4,18,1,4,19,1,5,20,1,5,21,1,6,22,1,6,23,1,6,24,1,9,25,1], g:[["c",7,9,8,25],["n",0,10],["n",6,22]]}};
/* ---- molécule 3D en boules et bâtons, dessinée à la main sur le canevas 2D ---- */
var M3 = (function(){
  var M = {}, EL = {C:["#5a6577", 0.40], H:["#eef1f5", 0.26], O:["#d63a2f", 0.40], N:["#3566c4", 0.40]}, NC = {C:"#8794a9", N:"#5b8df0"};
  function sub(a, b){ return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; } function add(a, b){ return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; } function mul(a, s){ return [a[0] * s, a[1] * s, a[2] * s]; }
  function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; } function len(a){ return Math.hypot(a[0], a[1], a[2]); } function nrm(a){ return mul(a, 1 / (len(a) || 1)); }
  M.de = function(g){ var m = {e:g.e.split(" "), P:[], b:[], g:g.g, n:[]}, i; for (i = 0; i < m.e.length; i++){ m.P.push([g.p[3 * i] / 100, g.p[3 * i + 1] / 100, g.p[3 * i + 2] / 100]); m.n.push([]); } for (i = 0; i < g.b.length; i += 3){ m.b.push([g.b[i], g.b[i + 1], g.b[i + 2]]); m.n[g.b[i]].push(g.b[i + 1]); m.n[g.b[i + 1]].push(g.b[i]); } return m; };
  function rot(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a); return [x, p[1] * Math.cos(b) - z * Math.sin(b), p[1] * Math.sin(b) + z * Math.cos(b)]; }
  M.pr = function(V, p){ var r = rot(p, V.a, V.b), s = 1 / (1 - r[2] * 0.022); return {x:V.cx + r[0] * V.sc * s, y:V.cy - r[1] * V.sc * s, z:r[2], s:s}; };
  function ball(ctx, x, y, r, col){ ctx.fillStyle = D.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.08, [[0, D.shade(col, 0.62)], [0.42, col], [1, D.shade(col, -0.42)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.28)"; ctx.lineWidth = 0.8; ctx.stroke(); }
  function stick(ctx, x0, y0, x1, y1, w, col, dash){ var dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy); if (L < 0.5) return; var nx = -dy / L * w / 2, ny = dx / L * w / 2, k = nx + ny < 0 ? 1 : -1, g = ctx.createLinearGradient(x0 + nx * k, y0 + ny * k, x0 - nx * k, y0 - ny * k); g.addColorStop(0, D.shade(col, -0.12)); g.addColorStop(0.3, D.shade(col, 0.5)); g.addColorStop(0.65, col); g.addColorStop(1, D.shade(col, -0.45)); ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = "butt"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); if (dash) ctx.setLineDash([]); }
  /* m : molécule ; V : {a, b, sc (px/Å), cx, cy} ; u[j] = part de H⁺ parti du groupe j (0 lié, 1 parti) ; renvoie les atomes projetés */
  M.draw = function(ctx, V, m, u){
    var dk = D.dk(ctx), pr = m.P.map(function(p, i){ var q = M.pr(V, p); q.r = EL[m.e[i]][1] * V.sc * q.s; q.al = 1; q.i = i; return q; }), L = [], col = dk ? "#9aa7bb" : "#9aa4b2", bo = {}, hg = {};
    m.g.forEach(function(g, j){ var h = g[g.length - 1]; hg[h] = j; if (g[0] === "c"){ bo[g[1] + "," + g[2]] = bo[g[2] + "," + g[1]] = [1, u[j]]; bo[g[1] + "," + g[3]] = bo[g[3] + "," + g[1]] = [2, u[j]]; } });
    m.b.forEach(function(b){ var i = b[0], j = b[1], h = hg[i] != null ? i : hg[j] != null ? j : -1, w = h >= 0 ? 1 - u[hg[h]] : 1; if (w < 0.6 && h >= 0) return;
      var p = m.P[i], q = m.P[j], dir = nrm(sub(q, p)), s = add(p, mul(dir, EL[m.e[i]][1] * 0.8)), e = sub(q, mul(dir, EL[m.e[j]][1] * 0.8)), o = bo[i + "," + j], of = [0, 0, 0], K = [[0, 1, 0]];
      if (o){ var cc = m.e[i] === "C" ? i : j, N = m.n[cc], n = nrm(cross(sub(m.P[N[1]], m.P[N[0]]), sub(m.P[N[2]], m.P[N[0]]))); of = mul(nrm(cross(dir, n)), 0.13); var un = o[1]; K = o[0] === 2 ? [[1, 1, 0], [-1, 1, un > 0.5]] : un > 0.5 ? [[1, 1, 0], [-1, (un - 0.5) * 2, 1]] : [[0, 1, 0]]; }
      K.forEach(function(k){ var a = M.pr(V, add(s, mul(of, k[0]))), c = M.pr(V, add(e, mul(of, k[0]))); L.push({z:(a.z + c.z) / 2 - 0.02, f:function(){ ctx.globalAlpha = k[1]; stick(ctx, a.x, a.y, c.x, c.y, V.sc * (K.length > 1 ? 0.125 : 0.17) * (a.s + c.s) / 2, col, k[2] ? [Math.max(2.5, V.sc * 0.13), Math.max(2, V.sc * 0.09)] : null); ctx.globalAlpha = 1; }}); }); });
    pr.forEach(function(q, i){ if (hg[i] != null && u[hg[i]] > 0.03){ q.al = 0; return; } var e = m.e[i]; L.push({z:q.z, f:function(){ ball(ctx, q.x, q.y, q.r, dk && NC[e] || EL[e][0]); if (e === "O" || e === "N" || hg[i] != null){ var s = Math.min(15, q.r * 1.15); if (s >= 8) D.T0(ctx, e, q.x, q.y + 0.5, {s:s, w:800, c:e === "H" ? "#13233a" : "#ffffff"}); } }}); });
    var g0 = ctx.globalAlpha; D.raw(ctx, function(){ L.sort(function(a, b){ return a.z - b.z; }).forEach(function(q){ q.f(); }); }); ctx.globalAlpha = g0; return pr; };
  /* demi-largeur et demi-hauteur de la molécule pour cette vue (Å) */
  M.ext = function(m, V){ var x0 = 9e9, x1 = -9e9, y0 = 9e9, y1 = -9e9; m.P.forEach(function(p, i){ var r = rot(p, V.a, V.b), s = 1 / (1 - r[2] * 0.022), h = EL[m.e[i]][1] * s; x0 = Math.min(x0, r[0] * s - h); x1 = Math.max(x1, r[0] * s + h); y0 = Math.min(y0, r[1] * s - h); y1 = Math.max(y1, r[1] * s + h); }); return [x0, x1, y0, y1]; };
  M.ball = ball; return M;
})();
/* étiquette d'un groupe : a = atome, m = centre de la molécule ; on essaie des places tout autour (grille de 9 px) et on garde la plus proche de l'atome, côté extérieur, qui ne touche ni atome ni H⁺ en route (ob), ni étiquette déjà posée (occ), ni bord de R.
   Elle suit l'atome ; si sa place devient gênée, elle s'efface et reparaît à la nouvelle. Trait de rappel si elle est loin. */
var GRI = []; (function(){ for (var i = -13; i <= 13; i++) for (var j = -11; j <= 11; j++) if (Math.hypot(i, j) > 2) GRI.push([i * 9, j * 9]); })();
function pose(ctx, t, a, m, ob, R, occ, o, mem, key, dt){ var w = D.tagW(ctx, t, o) / 2, h = (Math.max(o.s, X.mn) + 9) / 2, best = null, q = mem[key], ux = a.x - m[0], uy = a.y - m[1], ul = Math.hypot(ux, uy) || 1;
  function cout(dx, dy, lim){ var x = a.x + dx, y = a.y + dy, d = Math.hypot(dx, dy), g, i, b, e0 = Math.hypot(Math.max(0, Math.abs(dx) - w), Math.max(0, Math.abs(dy) - h)) - a.r, bad = Math.max(0, e0) * 0.16 + (e0 > 26 ? 4 : 0) + (1 - (dx * ux + dy * uy) / (d * ul)) * 3.5; if (x < R[0] + w || x > R[2] - w || y < R[1] + h || y > R[3] - h) return 1e3;
    for (i = 0; i < occ.length; i++){ b = occ[i]; if (Math.abs(x - b[0]) < w + b[2] + 4 && Math.abs(y - b[1]) < h + b[3] + 3) bad += 90; }
    for (i = 0; i < ob.length && bad < lim; i++){ b = ob[i]; if (b.al < 0.3) continue; g = Math.hypot(Math.max(0, Math.abs(x - b.x) - w), Math.max(0, Math.abs(y - b.y) - h)) - b.r; if (g < 2.5) bad += 20 + (2.5 - g) * 4; else if (g < 7) bad += (7 - g) * 0.7; } return bad; }
  var c0 = q ? cout(q[0], q[1], 1e4) - 5 : 1e9, lim = c0; best = q ? [q[0], q[1]] : null; if (c0 > 0) GRI.forEach(function(p){ var c = cout(p[0], p[1], lim); if (c < lim){ lim = c; best = p; } }); if (!best) best = [ux / ul * 50, uy / ul * 40];
  if (!q || q[0] !== best[0] || q[1] !== best[1]) q = mem[key] = [best[0], best[1], q ? 0 : 1]; q[2] = Math.min(1, q[2] + dt / 0.22); var x = D.clamp(a.x + q[0], R[0] + w, R[2] - w), y = D.clamp(a.y + q[1], R[1] + h, R[3] - h), al0 = ctx.globalAlpha; occ.push([x, y, w, h]);
  ctx.globalAlpha = al0 * q[2]; var ex = Math.max(0, Math.abs(x - a.x) - w), ey = Math.max(0, Math.abs(y - a.y) - h), ed = Math.hypot(ex, ey); if (ed > a.r + 26){ var sx = x > a.x ? 1 : -1, sy = y > a.y ? 1 : -1, bx = a.x + sx * ex, by = a.y + sy * ey, k = (a.r + 2) / ed; D.line(ctx, [[a.x + sx * ex * k, a.y + sy * ey * k], [bx, by]], o.c, 1.3); } D.tag(ctx, t, x, y, o); ctx.globalAlpha = al0; }
/* ---------- Acide aminé entre deux électrodes : il perd ses H⁺ un par un quand le pH monte ; au pI, il ne migre plus ---------- */
/* pKa : ceux de la page (glycine, alanine) et de l'électrophorèse du cours (acide aspartique, lysine) ; z0 = charge de la forme la plus protonée ; s = noms courts des formes */
var AC = {gly:{n:"glycine", ne:"la glycine", a:"Gly", pK:[2.34, 9.60], z0:1, s:["Gly⁺", "Gly±", "Gly⁻"], v:0.42, sc:36}, ala:{n:"alanine", ne:"l’alanine", a:"Ala", pK:[2.35, 9.87], z0:1, s:["Ala⁺", "Ala±", "Ala⁻"], v:0.38, sc:33},
  asp:{n:"acide aspartique", ne:"l’acide aspartique", a:"Asp", pK:[1.88, 3.65, 9.60], z0:1, s:["Asp⁺", "Asp±", "Asp⁻", "Asp²⁻"], v:0.32, sc:27}, lys:{n:"lysine", ne:"la lysine", a:"Lys", pK:[2.18, 8.95, 10.53], z0:2, s:["Lys²⁺", "Lys⁺", "Lys±", "Lys⁻"], v:0.215, sc:22.5}};
var CF = ["#185fa5", "#1D9E75", "#BA7517", "#a32d2d"], CN = ["#6aa8ff", "#3ecf9a", "#f4c542", "#ff7a7a"], VI = "#5a3fa0";
Object.keys(AC).forEach(function(q){ var a = AC[q]; a.m = M3.de(AA0[q]); a.z = a.z0; a.pI = (a.pK[a.z0 - 1] + a.pK[a.z0]) / 2; });
/* part de chaque forme : même calcul que l'outil de la page (constantes successives) */
function parts10(pH, pK){ var l = [0], a = 0, s = 0; pK.forEach(function(p){ a += pH - p; l.push(a); }); var m = Math.max.apply(null, l), t = l.map(function(v){ var e = Math.pow(10, v - m); s += e; return e; }); return t.map(function(e){ return e / s; }); }
function charge(A, pH){ var q = 0; parts10(pH, A.pK).forEach(function(f, i){ q += f * (A.z0 - i); }); return q; }
function sgq(q, d){ var v = arr(q, d); return (v > 0 ? "+" : "") + X.fx(v, d); }

SFA.sim({
  id:"predominance-pi", ch:"x", titre:"Espèces majoritaires et point isoélectrique", resume:"",
  but:"Un acide aminé est placé entre deux électrodes. Fais monter le pH (curseur, ou glisse sur le graphe) : il perd ses H⁺ un par un, sa charge passe de positive à négative. Au point isoélectrique (pI), sa charge moyenne est nulle : il ne migre plus. Glisse sur la molécule pour la tourner.",
  build:function(k, S){
    var c = toile(k, 610), mode = k.note("<b>À toi :</b> fais monter le pH, au curseur ou sur le graphe. Glisse sur la molécule pour la tourner.", ""), aa = k.select("Acide aminé", [["gly", "glycine"], ["ala", "alanine"], ["asp", "acide aspartique"], ["lys", "lysine"]], "gly", function(v){ stop(); neuf(v); });
    var pH = k.slider("pH", 0, 14, 0.01, 1, "", stop);
    k.button("Aller au pI", function(){ stop(); st.but = AC[aa.value].pI; }, true);
    var demo = D.demo(k, function(){ st.t = 0; st.cas = null; });
    var ro = k.readouts(["Charge moyenne", "Forme majoritaire", "pI", "Migration"]), nt = k.note("", "");
    var st = {t:0, T:0, dt:0, x:0.9, u:[0, 0, 0], V:{a:0.35, b:0.25}, tr:0, mx:0, mem:{}, fu:[], tg:[], but:null, drag:null, cas:null, vu:false}, G = {}, tick = X.clock();
    function stop(){ demo.stop(); st.but = null; st.mx = 14; st.vu = true; }
    function neuf(v){ st.fu = []; st.u = [0, 0, 0].map(function(z, j){ return AC[v].pK[j] != null && pH.value > AC[v].pK[j] ? 1 : 0; }); st.mem = {}; st.V = {a:0.35, b:0.25}; st.tr = 0; }
    /* démo : la glycine, puis la lysine (chaîne latérale ionisable) */
    var P1 = [[0, 1], [1.6, 1], [3.8, 3.4], [4.4, 3.4], [6.7, 5.97], [9.2, 5.97], [10.8, 7.5], [12.4, 11.6], [14.1, 11.6]], P2 = [[0, 1], [1.2, 1], [3.6, 5.6], [4.2, 5.6], [6.9, 9.74], [11.2, 9.74], [13.4, 12.8], [15.6, 12.8]], T1 = 14.1, TD = T1 + 15.6;
    function drive(t){ var a = t < T1, q = a ? "gly" : "lys"; if (st.cas !== q){ st.cas = q; aa.set(q); pH.set(1); neuf(q); st.x = 0.92; st.mx = 0; st.vu = false; } pH.set(tf(a ? P1 : P2, a ? t : t - T1)); st.mx = Math.max(st.mx, pH.value); if (Math.abs(pH.value - AC[q].pI) < 0.02) st.vu = true; }
    c.pointer(function(type, p){ var g = X.inBox(G.p, p, 12), m = X.inBox(G.cuve, p, 0); if (type === "move"){ c.cv.style.cursor = g ? "ew-resize" : m ? "grab" : "default"; return; }
      if (type === "down" && (g || m)){ stop(); st.drag = g ? "g" : "m"; st.a = p; } if (st.drag === "g" && type !== "up") pH.set(D.clamp(Math.round(G.ax.ix(p.x) * 100) / 100, 0, 14)); if (st.drag === "m" && type === "drag"){ st.V.a += (p.x - st.a.x) * 0.012; st.V.b = D.clamp(st.V.b + (p.y - st.a.y) * 0.012, -1.4, 1.4); st.a = p; st.tr = 1; } if (type === "up") st.drag = null; });
    function render(){
      c.debut(); var ctx = c.ctx, W = c.W, mob = W < 420, dk = D.dk(ctx), A = AC[aa.value], t = st.t, on = demo.on, h = pH.value, F = parts10(h, A.pK), q = charge(A, h), iso = Math.abs(h - A.pI) < 0.02, im = 0, i, dt = st.dt, CL = dk ? CN : CF, n = A.pK.length, PO = tc(ctx, "#1a5fa8", "#7fb2ff"), NE = tc(ctx, "#c8372d", "#ff8a7e"), VC = tc(ctx, VI, "#b69cff");
      F.forEach(function(f, j){ if (f > F[im]) im = j; }); var nul = Math.abs(q) < 0.02 && Math.abs(charge(A, h + 0.4)) < 0.05 && Math.abs(charge(A, h - 0.4)) < 0.05, qc = nul || iso ? VC : q > 0 ? PO : NE;
      A.pK.forEach(function(p, j){ st.u[j] = D.clamp(st.u[j] + (h > p ? 1 : -1) * dt / 0.9, 0, 1); }); st.x = D.clamp(st.x - (iso ? 0 : q) * A.v * dt, -1, 1); var bord = Math.abs(st.x) > 0.995 && (q > 0) === (st.x < 0);
      /* ---- bandeau ---- */
      var qt = q > 0.005 || q < -0.005 ? sgq(q, 2) : iso && st.vu ? "0,00" : "≈ 0", pt = "pH " + X.fx(arr(h, 2), 2), big, sm, k0 = A.pK[A.z0 - 1], k1 = A.pK[A.z0];
      if (iso && st.vu){ big = [["pI = "], [X.fx(arr(A.pI, 2), 2), VC]]; sm = ["pI = ½ (" + X.fx(k0, 2) + " + " + X.fx(k1, 2) + ") : les deux pKa autour de " + A.s[A.z0], "pI = ½ (" + X.fx(k0, 2) + " + " + X.fx(k1, 2) + "), les pKa autour de " + A.s[A.z0], "pI = ½ (" + X.fx(k0, 2) + " + " + X.fx(k1, 2) + ")"]; }
      else { big = [[mob ? "charge : " : "charge moyenne : "], [qt, qc]]; sm = nul ? ["presque nulle : la molécule ne migre presque pas", "presque nulle : presque pas de migration"] : q > 0 ? ["positive : la molécule va vers la cathode (−)", "positive : elle va vers la cathode (−)"] : ["négative : la molécule va vers l’anode (+)", "négative : elle va vers l’anode (+)"]; }
      var sy = X.head(ctx, W, big, sm, {t:iso && st.vu ? "charge moyenne nulle" : pt, c:iso && st.vu ? VC : tc(ctx, "#0F6E56", "#3ecf9a")}, {sw:700, sc:D.INK});
      /* ---- cuve ---- */
      var sh = 304, x0 = 24, x1 = W - 24, y0 = sy + 62, y1 = sy + 234; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var gp = Math.round(st.u.reduce(function(a, b){ return a + b; }, 0) * 100) / 100, t2 = t - T1, msg = on ? (t < T1 ? dit([[0, "À quel pH la glycine ne migre-t-elle plus ?"], [1.6, "On fait monter le pH"], [2.7, "COOH perd son H⁺"], [4.4, "Zwitterion : une charge + et une charge −"], [6.7, "pH = pI : elle ne migre plus"], [9.3, "Le pH monte encore : NH₃⁺ perd son H⁺"], [12.4, "Charge négative : elle repart vers l’anode"]], t) : dit([[0, "La lysine a trois groupes : charge +2"], [1.9, "Premier H⁺ perdu : COOH"], [4.2, "Deuxième H⁺ : un des deux NH₃⁺"], [6.9, "pH = pI : la lysine ne migre plus"], [11.3, "Troisième H⁺ : charge négative"]], t2)) : iso ? "pH = pI : charge moyenne nulle, pas de migration" : A.n.charAt(0).toUpperCase() + A.n.slice(1) + " à " + pt + " : surtout " + A.s[im];
      txt(ctx, [msg, msg.replace("charge moyenne nulle, ", "")], 24, sy + 19, mob ? 15 : 17, W - 48, {a:"left"});
      /* générateur et fils */
      var gw = 104, gx = W / 2 - gw / 2, gyy = sy + 33; D.raw(ctx, function(){ ctx.lineWidth = 2.2; ctx.lineJoin = "round"; [[x0 + 17, gx, dk ? "#8fb8ff" : "#1a5fa8"], [x1 - 17, gx + gw, dk ? "#ff9a90" : "#c8372d"]].forEach(function(w){ ctx.strokeStyle = w[2]; ctx.beginPath(); ctx.moveTo(w[1], gyy + 11); ctx.lineTo(w[0], gyy + 11); ctx.lineTo(w[0], y0 + 12); ctx.stroke(); }); }); D.box(ctx, gx, gyy, gw, 22, "#e6eaf0", 6); D.T(ctx, "−", gx + 10, gyy + 11, {s:16, w:800, c:PO}); D.T(ctx, "+", gx + gw - 10, gyy + 11, {s:16, w:800, c:NE}); D.T(ctx, "générateur", W / 2, gyy + 11.5, {s:12, w:700, c:D.MUT});
      G.cuve = [x0, y0, x1, y1]; D.shadow(ctx, W / 2, y1 + 5, (x1 - x0) * 0.5, 6, 0.2);
      D.raw(ctx, function(){ D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 8); ctx.fillStyle = D.lin(ctx, 0, y0, 0, y1, dk ? [[0, "rgba(160,190,230,.05)"], [0.09, "rgba(160,190,230,.05)"], [0.1, "rgba(70,120,190,.20)"], [1, "rgba(60,105,170,.30)"]] : [[0, "rgba(250,252,255,.6)"], [0.09, "rgba(250,252,255,.6)"], [0.1, "rgba(214,232,248,.85)"], [1, "rgba(196,221,243,.95)"]]); ctx.fill(); ctx.fillStyle = dk ? "rgba(230,240,255,.3)" : "#ffffff"; ctx.fillRect(x0 + 2, y0 + (y1 - y0) * 0.1, x1 - x0 - 4, 1.6); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2; D.rr(ctx, x0, y0, x1 - x0, y1 - y0, 8); ctx.stroke();
        [[x0 + 10, "#1a5fa8", "−"], [x1 - 24, "#c8372d", "+"]].forEach(function(e){ ctx.fillStyle = D.lin(ctx, e[0], 0, e[0] + 14, 0, dk ? [[0, "#4a566a"], [0.4, "#8d9bb1"], [1, "#3b4658"]] : [[0, "#8f9bab"], [0.4, "#e6ebf1"], [1, "#77859a"]]); D.rr(ctx, e[0], y0 + 8, 14, y1 - y0 - 22, 3); ctx.fill(); ctx.fillStyle = e[1]; ctx.beginPath(); ctx.arc(e[0] + 7, (y0 + y1) / 2, 11, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); ctx.lineWidth = 2.6; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(e[0] + 2.4, (y0 + y1) / 2); ctx.lineTo(e[0] + 11.6, (y0 + y1) / 2); if (e[2] === "+"){ ctx.moveTo(e[0] + 7, (y0 + y1) / 2 - 4.6); ctx.lineTo(e[0] + 7, (y0 + y1) / 2 + 4.6); } ctx.stroke(); }); });
      D.T(ctx, "cathode", x0 + 4, y1 + 14, {s:13, w:800, c:PO, a:"left"}); D.T(ctx, "anode", x1 - 4, y1 + 14, {s:13, w:800, c:NE, a:"right"});
      /* ---- molécule ---- */
      var V = {a:st.V.a + (st.tr ? 0 : 0.28 * Math.sin(st.T * 0.55)), b:st.V.b + (st.tr ? 0 : 0.06 * Math.sin(st.T * 0.8)), sc:A.sc * (mob ? 0.70 : D.clamp((x1 - x0) / 424, 1, 1.25))}, E = M3.ext(A.m, V), hv = V.sc = Math.min(V.sc, (y1 - y0 - 64) / (E[3] - E[2])), hw = (E[1] - E[0]) / 2 * V.sc, mid = (x0 + x1) / 2, ran = Math.max(6, (x1 - x0) / 2 - 34 - hw - (mob ? 6 : 14)); V.cx = mid + st.x * ran - (E[0] + E[1]) / 2 * V.sc; V.cy = (y0 + y1) / 2 - 3 + (E[2] + E[3]) / 2 * V.sc; st.ran = ran;
      var pr = M3.draw(ctx, V, A.m, st.u), occ = [], R = [x0 + 30, y0 + 5, x1 - 30, y1 - 5], cx = mid + st.x * ran, cy = (y0 + y1) / 2;
      /* flèche de la force, sous la molécule */
      var fl = Math.min(2, Math.abs(q)) * (mob ? 30 : 42), fy = y1 - 13; if (Math.abs(q) > 0.04 && !iso){ var sg = q > 0 ? -1 : 1, lbw = D.tw(ctx, "force électrique", 13, 800), len = fl + 12, fx = sg < 0 ? D.clamp(cx, x0 + 34 + len, x1 - 42 - lbw) : D.clamp(cx, x0 + 42 + lbw, x1 - 34 - len); D.raw(ctx, function(){ D.arrow(ctx, fx, fy, fx + sg * (fl + 12), fy, q > 0 ? PO : NE, 4, 12); }); var tx = sg < 0 ? fx + 8 : fx - 8 - lbw; D.T(ctx, "force électrique", tx, fy, {s:13, w:800, c:q > 0 ? PO : NE, a:"left", halo:dk ? "#1a2a42" : "rgba(214,232,248,.95)"}), occ.push([tx + lbw / 2, fy, lbw / 2, 8]); occ.push([fx + sg * fl / 2, fy, fl / 2 + 10, 8]); }
      else if (iso || nul){ var ti = iso ? "immobile" : "presque immobile"; D.tag(ctx, ti, cx, fy, {s:13, c:VC, stroke:VC}); occ.push([cx, fy, 52, 11]); }
      /* H⁺ en route, puis noms et charges des groupes (ils l'évitent), et le H⁺ dessiné en dernier */
      var ob = pr.slice(), HP = []; A.m.g.forEach(function(g, j){ var hh = pr[g[g.length - 1]]; if (st.u[j] <= 0.03) ob.push({x:hh.x, y:hh.y, r:Math.max(10.5, hh.r + 1), al:1}); }); A.m.g.forEach(function(g, j){ var u = st.u[j]; if (u <= 0.03 || u >= 0.98){ st.fu[j] = null; return; } var hh = pr[g[g.length - 1]], base = g[0] === "n" ? pr[g[1]] : pr[g[2]], dx = hh.x - base.x, dy = hh.y - base.y, dd = Math.hypot(dx, dy) || 1, r = Math.max(9.5, hh.r), ps = D.clamp(base.r + r + 11 - dd, 6, 20), sx = hh.x + dx / dd * ps, sy2 = hh.y + dy / dd * ps, w = X.u(u, 0.02, 0.05); if (!st.fu[j]) st.fu[j] = fuite({x:sx, y:sy2}, dx / dd, dy / dd, r); [0, 0.25, 0.5, 0.75, 1].forEach(function(e){ ob.push({x:sx + st.fu[j][0] * e, y:sy2 + st.fu[j][1] * e, r:r + 1, al:1}); }); var e = D.ease(u); HP.push([D.lerp(hh.x, sx, w) + st.fu[j][0] * e, D.lerp(hh.y, sy2, w) + st.fu[j][1] * e, r, u]); });
      A.m.g.forEach(function(g, j){ var pa = st.u[j] > 0.5, lab = g[0] === "c" ? (pa ? "COO⁻" : "COOH") : (pa ? "NH₂" : "NH₃⁺"), col = g[0] === "c" ? (pa ? NE : D.MUT) : (pa ? D.MUT : PO); pose(ctx, lab, pr[g[1]], [cx, cy], ob, R, occ, {s:mob ? 13 : 14.5, w:800, c:col, stroke:col}, st.mem, aa.value + j, dt); });
      st.tg = occ.slice();
      HP.forEach(function(q){ var hx = q[0], hy = q[1], r = q[2]; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 1 - X.u(q[3], 0.75, 0.98); ctx.fillStyle = "rgba(26,95,168,.22)"; ctx.beginPath(); ctx.arc(hx, hy, r + 6, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#1a5fa8"; ctx.beginPath(); ctx.arc(hx, hy, r + 1, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6; ctx.stroke(); D.T0(ctx, "H⁺", hx, hy + 0.5, {s:12.5, w:800, c:"#ffffff"}); ctx.restore(); }); });
      /* chemin du H⁺ qui part : la direction qui croise le moins d’étiquettes et d’atomes ; gardée pendant tout le trajet */
      function fuite(h0, ux, uy, r){ var best = null; for (var zl = 0; zl < 48; zl++){ var z = zl % 16, an = Math.atan2(uy, ux) + (z % 2 ? 1 : -1) * Math.ceil(z / 2) * Math.PI / 8, L = [40, 25, 13][zl >> 4], vx = Math.cos(an) * L, vy = Math.sin(an) * L, co = z * 0.6 + (zl >> 4) * 4; for (var q = 1; q <= 5; q++){ var x = h0.x + vx * q / 5, y = h0.y + vy * q / 5; (st.tg || []).forEach(function(b){ var ov = Math.min(b[2] + r + 5 - Math.abs(x - b[0]), b[3] + r + 5 - Math.abs(y - b[1])); if (ov > 0) co += ov > 4 ? 30 + ov : ov * 2; }); if (q > 1) pr.forEach(function(p){ if (p.al < 0.3) return; var ov = p.r + r - Math.hypot(x - p.x, y - p.y); if (ov > -7) co += (ov + 7) * 1.5; }); var hb = Math.max(y0 + 22 + r - y, y - (y1 - r - 4), x0 + 40 + r - x, x - (x1 - 40 - r)); if (hb > 0) co += 6 + hb * 2; } if (!best || co < best[0]) best = [co, vx, vy]; } return [best[1], best[2]]; }
      /* répartition de 100 molécules */
      var bx = x0, bw = x1 - x0, byy = y1 + 28, xx = bx, tt = "sur 100 molécules :"; D.T(ctx, mob ? "" : tt, W / 2, y1 + 14, {s:12.5, w:700, c:D.MUT});
      D.raw(ctx, function(){ D.rr(ctx, bx, byy, bw, 30, 7); ctx.save(); ctx.clip(); F.forEach(function(f, j){ ctx.fillStyle = D.rgba(CL[j], dk ? 0.42 : 0.24); ctx.fillRect(xx, byy, bw * f + 0.5, 30); if (f > 0.004){ ctx.fillStyle = CL[j]; ctx.fillRect(xx, byy + 26, bw * f, 4); } xx += bw * f; }); ctx.restore(); }); xx = bx; F.forEach(function(f, j){ var w = bw * f, l = X.pick(ctx, [(f > 0.995 ? "≈ 100 " : X.fx(arr(100 * f, 0), 0) + " ") + (mob ? "% " : "") + A.s[j], A.s[j]], 15, 800, w - 10); if (D.tw(ctx, l, 15, 800) < w - 8) D.T(ctx, l, xx + w / 2, byy + 13.5, {s:15, w:800, c:CL[j]}); xx += w; });
      /* ---- charge moyenne en fonction du pH ---- */
      var gy = sy + sh + 8, gh = c.H - gy - 10, zm = A.z0, zn = A.z0 - n, yt = []; D.card(ctx, 10, gy, W - 20, gh); for (i = zn; i <= zm; i++) yt.push([i, i > 0 ? "+" + i : i < 0 ? "−" + (-i) : "0"]);
      var a = X.plot(ctx, {L:49, gy:11, R:W - 26, T:gy + 32, B:gy + gh - 52, x0:0, x1:14, y0:zn - 0.12, y1:zm + 0.12, xt:[0, 2, 4, 6, 8, 10, 12, 14].map(function(v){ return [v, v === 14 ? "pH" : String(v)]; }), yt:yt, yl:"charge moyenne", ylx:22}); G.ax = a; G.p = [a.L, a.T, a.R, gy + gh - 8];
      D.line(ctx, [[a.L, a.Y(0)], [a.R, a.Y(0)]], dk ? "rgba(200,210,230,.5)" : "rgba(19,35,58,.4)", 1.3);
      var top = Math.max(st.mx, 0), fz = function(x){ return charge(A, x); };
      A.pK.forEach(function(p, j){ if (top < p) return; D.line(ctx, [[a.X(p), a.T], [a.X(p), a.B]], dk ? "rgba(200,215,235,.4)" : "rgba(19,35,58,.3)", 1.2, [3, 4]); });
      X.clipFn(ctx, a, function(){ if (top > 0.05) D.line(ctx, X.pts(a, fz, 0, Math.min(14, top), 160), VC, 3); });
      /* bande de prédominance sous l'axe */
      var by = a.B + 24, eg = [0].concat(A.pK, [14]); D.raw(ctx, function(){ A.s.forEach(function(s, j){ var xa = a.X(eg[j]), xb = a.X(Math.min(eg[j + 1], top)); if (xb <= xa) return; ctx.fillStyle = D.rgba(CL[j], dk ? 0.42 : 0.24); ctx.fillRect(xa, by, xb - xa, 21); ctx.fillStyle = CL[j]; ctx.fillRect(xa, by + 18, xb - xa, 3); }); ctx.strokeStyle = dk ? "#5d6b80" : "#c8ccd0"; ctx.lineWidth = 1; ctx.strokeRect(a.L, by, a.R - a.L, 21); });
      A.s.forEach(function(s, j){ var xa = a.X(eg[j]), xb = a.X(eg[j + 1]), sw = D.tw(ctx, s, 14, 800); if (sw > xb - xa - 6 || a.X(top) < Math.min(xb, (xa + xb + sw) / 2 + 3)) return; D.T(ctx, s, (xa + xb) / 2, by + 9.5, {s:14, w:800, c:CL[j]}); });
      if (st.vu && top >= A.pI - 0.01) D.line(ctx, [[a.X(A.pI), a.Y(0) - 16], [a.X(A.pI), a.B]], VC, 1.8, [4, 3]);
      A.pK.forEach(function(p, j){ if (top < p) return; var l = "pKa" + "₁₂₃".charAt(j) + " " + X.fx(p, 2), w = D.tw(ctx, l, 13, 700), r = j === n - 1 && n > 2 && a.X(p) + w + 6 < a.R + 8 || a.X(p) - w - 6 < a.L + 30, yl = j === 0 ? a.B - 11 : n > 2 && j === 1 ? a.B - (a.X(p) - w - 10 < a.X(A.pK[0]) + w + 8 ? 29 : 11) : a.T + 9; if (n > 2 && aa.value === "asp") yl = j === 1 ? a.T + 9 : j === 0 ? a.B - 11 : a.T + 9; var sl = n === 2 && j === 0 && a.X(A.pI) - a.X(p) - w < 12 ? 12 : 13; D.T(ctx, l, a.X(p) + (r || j === 0 || (aa.value === "asp" && j === 1) ? 5 : -5), yl, {s:sl, w:700, c:D.MUT, a:r || j === 0 || (aa.value === "asp" && j === 1) ? "left" : "right", halo:X.halo(ctx)}); });
      if (st.vu && top >= A.pI - 0.01){ if (!iso) X.dot(ctx, a.X(A.pI), a.Y(0), VC, 4.5); D.T(ctx, "pI " + X.fx(arr(A.pI, 2), 2), a.X(A.pI) + 8, a.Y(0) - 13, {s:15, w:800, c:VC, a:"left", halo:X.halo(ctx)}); }
      X.dot(ctx, a.X(h), a.Y(q), qc, 7);
      c.fin();
      ro.set(0, qt); ro.set(1, A.s[im] + " (" + (F[im] > 0.9995 ? "≈ 100" : X.fx(arr(100 * F[im], 1), 1)) + " %)"); ro.set(2, st.vu ? X.fx(arr(A.pI, 2), 2) : "—"); ro.set(3, iso ? "aucune" : nul ? "presque nulle" : q > 0 ? "vers la cathode (−)" : "vers l’anode (+)");
      nt.set((iso ? "Au pI, c’est la charge moyenne qui est nulle. La forme " + A.s[A.z0] + " porte autant de charges + que de charges −, et il reste autant de " + A.s[A.z0 - 1] + " que de " + A.s[A.z0 + 1] + "." : "À chaque pKa, un groupe perd son H⁺ : le pKa est le pH où il l’a perdu une fois sur deux.") + (n > 2 ? " Trois pKa : on prend les deux qui encadrent la forme de charge nulle (" + X.fx(k0, 2) + " et " + X.fx(k1, 2) + ")" + (A.z0 === 1 ? " : ici, ce sont les deux premiers." : " : ici, pas les deux premiers.") : "") + " <i>La molécule montre la forme majoritaire ; les H⁺ s’échangent très vite avec l’eau et la vitesse suit la charge moyenne. Molécule et cuve ne sont pas à la même échelle.</i>", iso ? "ok" : "");
    }
    propre([]); k.draw(render); demo.on = true;
    k.loop(function(){ var dt = tick(); st.dt = Math.min(dt, 0.1); st.T += dt; if (demo.on){ st.t += dt; if (st.t > TD){ st.t = 0; st.cas = null; } drive(st.t); } else if (st.but != null){ var d = st.but - pH.value; if (Math.abs(d) < 0.02){ pH.set(st.but); st.but = null; } else pH.set(pH.value + D.clamp(d, -st.dt * 3, st.dt * 3)); } render(); }).play();
  }
});
})();
