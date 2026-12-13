/* Chapitre 9 · Électrolyse et applications industrielles */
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
(function(){
var F = 96500, VM = 24;   /* F arrondie (C/mol) ; Vm ≈ 24 L/mol à 20 °C, 1 atm */
function bubbles(c, k, x0, x1, ytop, ybot, rate, col, t){
  var n = Math.round(rate), i;
  for (i = 0; i < n; i++){
    var ph = (t * (0.6 + (i % 5) * 0.12) + i * 0.37) % 1, x = x0 + (x1 - x0) * (((i * 7919) % 100) / 100), y = ybot - (ybot - ytop) * ph;
    c.ctx.beginPath(); c.ctx.arc(x + Math.sin(ph * 9 + i) * 3, y, 2.6, 0, 7); c.ctx.fillStyle = col; c.ctx.fill();
  }
}
/* ---------- électrolyse : aides de dessin communes (générateur, fils, électrons) (refonte lot K, 13/12/2026) ---------- */
var EL = (function(){
  var X = {};
  X.shine = function(ctx, D, pts){ if (D.dk(ctx)) D.raw(ctx, function(){ D.line(ctx, pts, "rgba(220,235,255,.16)", 3); }); else D.line(ctx, pts, "rgba(255,255,255,.85)", 3); };
  /* générateur de laboratoire : écran tension + écran intensité, bouton rotatif ; renvoie les bornes et le bouton */
  X.gen = function(ctx, D, x, y, w, h, U, I, frac, mob){
    D.box(ctx, x, y, w, h, "#e6eaf0", 10);
    D.T(ctx, "générateur", x + 12, y + 13, {s:11, w:800, c:D.MUT, a:"left"});
    var lw = Math.min(78, (w - 70) / 2), ly = y + 22;
    D.lcd(ctx, x + 10, ly, lw, 26, S_fmt(U, 1) + " V", 14);
    D.lcd(ctx, x + 16 + lw, ly, lw, 26, S_fmt(I, 2) + " A", 14, "#ffd27a");
    var kx = x + w - 26, ky = y + h / 2 + 2, kr = Math.min(17, h * 0.26);
    D.shadow(ctx, kx, ky + kr * 0.9, kr, 4, 0.25);
    ctx.fillStyle = D.rad(ctx, kx - kr * 0.3, ky - kr * 0.35, 1, kr * 1.1, [[0, "#ffffff"], [0.5, "#c9d0d9"], [1, "#7d8796"]]); ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.2832); ctx.fill();
    ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
    var an = -2.4 + 4.8 * frac; D.line(ctx, [[kx + Math.cos(an - 1.5708) * kr * 0.35, ky + Math.sin(an - 1.5708) * kr * 0.35], [kx + Math.cos(an - 1.5708) * kr * 0.85, ky + Math.sin(an - 1.5708) * kr * 0.85]], "#13233a", 2.4);
    /* bornes : − à gauche (noire), + à droite (rouge) */
    var by = y + h - 12, bm = x + 22, bp = x + 22 + Math.min(70, w * 0.4);
    [[bm, "#2b333d", "−"], [bp, "#c8372d", "+"]].forEach(function(q){ ctx.fillStyle = D.rad(ctx, q[0] - 2, by - 2, 0.5, 7, [[0, D.shade(q[1], 0.5)], [1, q[1]]]); ctx.beginPath(); ctx.arc(q[0], by, 6, 0, 6.2832); ctx.fill(); D.T(ctx, q[2], q[0] + 13, by, {s:13, w:800, c:q[1]}); });
    return {m:[bm, by], p:[bp, by], k:[kx, ky, kr]};
  };
  function S_fmt(v, d){ return Math.abs(v).toFixed(d).replace(".", ","); }   /* décimales fixes : « 3,0 V », « 0,60 A » */
  X.fmt = S_fmt;
  /* fil (polyligne) et électrons qui le parcourent : sens = sens de parcours des électrons (de pts[0] vers la fin) */
  X.wire = function(ctx, D, pts, col){ D.line(ctx, pts, "rgba(19,35,58,.25)", 4.2); D.line(ctx, pts, col, 2.6); };
  X.electrons = function(ctx, D, pts, phase, nE, dk){
    for (var i = 0; i < nE; i++){ var q = D.along(pts, (phase + i / nE) % 1); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffd27a" : "#f2b61f"; ctx.strokeStyle = dk ? "#0d1420" : "#7a5a00"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(q[0], q[1], 3.3, 0, 6.2832); ctx.fill(); ctx.stroke(); }); }
  };
  return X;
})();
SFA.sim({
  id: "c6-c09-eau", ch: "c09", tag: "Classique",
  titre: "L'électrolyse de l'eau : deux fois plus de H₂ que de O₂",
  resume: "Un générateur force l'électrolyse de l'eau : des bulles montent sur chaque électrode et les deux éprouvettes se remplissent de gaz, deux fois plus vite du côté du dihydrogène.",
  but: "Observe les bulles et les volumes qui montent dans les éprouvettes graduées : V(H₂) reste le double de V(O₂). Tourne le bouton du générateur (ou le curseur) : sous 1,8 V, rien ne passe. Règle la durée de l'expérience : chaque essai repart d'éprouvettes pleines d'eau.",
  aRetenir: "Électrolyse = transformation forcée par un générateur. Cathode (reliée au pôle −) : 2 H₂O(l) + 2 e⁻ → H₂(g) + 2 HO⁻(aq) (réduction). Anode (reliée au pôle +) : 2 H₂O(l) → O₂(g) + 4 H⁺(aq) + 4 e⁻ (oxydation). Bilan : 2 H₂O(l) → 2 H₂(g) + O₂(g). Quantité d'électrons : n(e⁻) = I·Δt / F ; n(H₂) = n(e⁻)/2 et n(O₂) = n(e⁻)/4, donc V(H₂) = 2 V(O₂).",
  piege: "L'anode est reliée au pôle + et c'est le siège d'une oxydation ; la cathode est reliée au pôle − et c'est le siège d'une réduction. Les électrons circulent dans les fils (de l'anode vers le pôle +, du pôle − vers la cathode), jamais dans la solution, où ce sont les ions qui se déplacent. L'eau pure conduit très mal : on ajoute du sulfate de sodium. Modèle simplifié : seuil de 1,8 V (1,23 V en théorie, plus les surtensions), cellule de 2 Ω, F = 96 500 C/mol, V<sub>m</sub> = 24 L/mol.",
  build: function(k, S){
    var D = LABC, c = k.canvas(600, {studio:true}), F = 96500, VM = 24, CAP = 12;
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 360 + 10 + 150 + 10 : 10 + 64 + 10 + 390 + 10 + 156 + 10; });
    function stop(){ demo.stop(); }
    var U = k.slider("Tension appliquée", 0, 6, 0.1, 3, "V", function(){ stop(); restart(); });
    var T = k.slider("Durée de l'expérience", 10, 300, 10, 120, "s", function(){ stop(); restart(); });
    var demo = D.demo(k, function(){ restart(); });
    var ro = k.readouts(["Intensité I", "n(e⁻) au bout de la durée", "V(H₂) à la cathode", "V(O₂) à l'anode"]);
    var nt = k.note("", "");
    var st = {T:0, t:0, ph:"run", hold:0, ep:0, drag:false, hint:true}, G = {};
    var RUN = 9;   /* durée réelle d'un essai complet (s) */
    function restart(){ st.t = 0; st.ph = "run"; st.hold = 0; }
    function cur(u){ return u > 1.8 ? (u - 1.8) / 2.0 : 0; }
    c.pointer(function(type, pt){
      var kn = G.knob, on = kn && Math.hypot(pt.x - kn[0], pt.y - kn[1]) < kn[2] + 10;
      if (type === "move"){ c.cv.style.cursor = on ? "grab" : "default"; return; }
      if (type === "down" && on){ st.drag = true; st.hint = false; stop(); }
      if ((type === "down" || type === "drag") && st.drag){
        var an = Math.atan2(pt.y - kn[1], pt.x - kn[0]) + 1.5708; if (an > Math.PI) an -= 2 * Math.PI;
        var fr = D.clamp((an + 2.4) / 4.8, 0, 1), v = Math.round(fr * 60) / 10; if (v !== U.value){ U.set(v); restart(); } render(); }
      if (type === "up") st.drag = false;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i;
      var I = cur(U.value), tE = Math.min(st.t, T.value), ne = I * tE / F, vh = ne / 2 * VM * 1000, vo = ne / 4 * VM * 1000;
      var neF = I * T.value / F, vhF = neF / 2 * VM * 1000, voF = neF / 4 * VM * 1000;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = I > 0 ? "H_2 : " + S.fmt(vh, 1) + " mL · O_2 : " + S.fmt(vo, 1) + " mL" : "aucun gaz : U ≤ 1,8 V";
      var small = I > 0 ? "t = " + EL.fmt(tE, 1) + " s · I = " + EL.fmt(I, 2) + " A · n(e⁻) = I·t/F = " + S.fmt(ne * 1000, 3) + " mmol" : "la tension est trop faible : aucun courant ne passe";
      if (vh > CAP) small = "éprouvette pleine : le gaz en trop s'échappe";
      if (mob && I > 0 && vh <= CAP) small = "t = " + EL.fmt(tE, 1) + " s · n(e⁻) = I·t/F = " + S.fmt(ne * 1000, 3) + " mmol";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 19 : 24, ss:mob ? 11.5 : 13});
      if (I > 0 && D.tw(ctx, big, mob ? 19 : 24, 800) + D.tw(ctx, "rapport 2 : 1", 13, 800) + 70 < W && D.tw(ctx, small, 13, 600) + 150 < W) D.T(ctx, "rapport 2 : 1", W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:D.GREEN});
      /* ---- scène ---- */
      var sy = 10 + ch + 10, sh = mob ? 360 : 390; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var gw = Math.min(250, W - 60), gh = 74, gx = W / 2 - gw / 2, gy = sy + 12;
      var tw = mob ? 46 : 54, tH = mob ? 168 : 182, gap = Math.min(mob ? 150 : 200, W * 0.42), xc = W / 2 - gap / 2, xa = W / 2 + gap / 2;
      var tankT = sy + sh - 164, tankB = sy + sh - 48, tankL = W / 2 - gap / 2 - tw / 2 - 34, tankR = W / 2 + gap / 2 + tw / 2 + 34, lvl = tankT + 18;
      var tubeTop = tankB - 18 - tH, tubeBot = tankB - 18;
      /* cuve : verre + solution */
      D.shadow(ctx, W / 2, tankB + 6, (tankR - tankL) / 2 + 6, 6, 0.2);
      ctx.fillStyle = D.lin(ctx, 0, lvl, 0, tankB, [[0, "rgba(150,195,235,.38)"], [1, "rgba(110,165,220,.5)"]]); ctx.fillRect(tankL + 2, lvl, tankR - tankL - 4, tankB - lvl - 2);
      /* éprouvettes : eau puis gaz en haut */
      function tube(x, v, lab, col){
        var gasH = D.clamp(v / CAP, 0, 1) * (tH - 14), top = tubeTop, r = tw / 2;
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - r, tubeBot); ctx.lineTo(x - r, top + r); ctx.arc(x, top + r, r, Math.PI, 0); ctx.lineTo(x + r, tubeBot); ctx.closePath(); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, top, 0, tubeBot, [[0, "rgba(150,195,235,.55)"], [1, "rgba(120,175,228,.6)"]]); ctx.fillRect(x - r, top, tw, tubeBot - top);
        var gy2 = top + 4 + gasH;
        ctx.fillStyle = dk ? "rgba(20,30,48,.9)" : "rgba(250,252,255,.96)"; ctx.fillRect(x - r, top, tw, gy2 - top);
        ctx.fillStyle = "rgba(255,255,255,.7)"; ctx.fillRect(x - r, gy2 - 1, tw, 2);
        ctx.restore();
        /* verre */
        ctx.beginPath(); ctx.moveTo(x - r, tubeBot); ctx.lineTo(x - r, top + r); ctx.arc(x, top + r, r, Math.PI, 0); ctx.lineTo(x + r, tubeBot); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
        EL.shine(ctx, D, [[x - r + 6, top + r + 6], [x - r + 6, tubeBot - 20]]);
        /* graduations (lecture du volume de gaz depuis le haut) */
        for (var m = 0; m <= CAP; m += 1){ var yy = top + 4 + m / CAP * (tH - 14), L2 = m % 2 === 0 ? 10 : 5; D.line(ctx, [[x + r - L2, yy], [x + r, yy]], "rgba(19,35,58,.45)", 1); if (m % 2 === 0 && m > 0 && m < CAP && (!mob || m % 4 === 0)) D.T(ctx, String(m), x + r + 5, yy, {s:11, w:700, c:D.MUT, a:"left"}); }
        return gy2;
      }
      var gyH = tube(xc, vh, "H₂", D.BLUE), gyO = tube(xa, vo, "O₂", D.RED);
      /* électrodes (traversent le fond de la cuve) */
      [[xc, gyH], [xa, gyO]].forEach(function(q){ ctx.fillStyle = D.lin(ctx, q[0] - 4, 0, q[0] + 4, 0, [[0, "#3c4652"], [0.5, "#8d97a3"], [1, "#2e3640"]]); ctx.fillRect(q[0] - 3.5, tubeBot - 70, 7, tankB - tubeBot + 70); });
      /* bulles : deux fois plus du côté H₂ */
      if (I > 0 && st.ph === "run" && st.t < T.value){
        [[xc, gyH, 2], [xa, gyO, 1]].forEach(function(q){ var nb = Math.round((4 + I * 6) * q[2]);
          for (i = 0; i < nb; i++){ var u = (st.T * (0.8 + 0.3 * ((i * 37) % 7) / 7) + i / nb) % 1, y0 = tubeBot - 66, yb = y0 - u * (y0 - q[1] - 4), xb = q[0] - tw * 0.12 + Math.sin(i * 2.3 + st.T * 3) * (tw * 0.22) * ((i % 3) / 3 + 0.4);
            if (yb > q[1] + 3){ ctx.strokeStyle = dk ? "rgba(220,235,255,.7)" : "rgba(40,70,110,.55)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(xb, yb, 2.2 + (i % 3) * 0.6, 0, 6.2832); ctx.stroke(); } } });
      }
      /* bord de la cuve */
      ctx.beginPath(); ctx.moveTo(tankL, tankT); ctx.lineTo(tankL, tankB - 8); ctx.quadraticCurveTo(tankL, tankB, tankL + 8, tankB); ctx.lineTo(tankR - 8, tankB); ctx.quadraticCurveTo(tankR, tankB, tankR, tankB - 8); ctx.lineTo(tankR, tankT); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2.2; ctx.stroke();
      EL.shine(ctx, D, [[tankL + 7, tankT + 12], [tankL + 7, tankB - 14]]);
      D.T(ctx, mob ? "eau + Na₂SO₄" : "eau + sulfate de sodium", W / 2, tankB - 14, {s:11, w:700, c:D.MUT});
      /* générateur et fils */
      var g = EL.gen(ctx, D, gx, gy, gw, gh, U.value, I, U.value / 6, mob); G.knob = g.k;
      var wy = tankB + 12, wl = tankL - 16, wr = tankR + 16;
      var wM = [g.m, [g.m[0], g.m[1] + 18], [wl, g.m[1] + 18], [wl, wy], [xc, wy], [xc, tankB]];     /* pôle − → cathode (sens des électrons) */
      var wP = [[xa, tankB], [xa, wy], [wr, wy], [wr, g.p[1] + 18], [g.p[0], g.p[1] + 18], g.p];      /* anode → pôle + */
      EL.wire(ctx, D, wM, "#2b333d"); EL.wire(ctx, D, wP, "#c8372d");
      if (I > 0 && st.ph === "run" && st.t < T.value){ st.ep += 0; var ph = (st.T * (0.05 + I * 0.08)) % 1; EL.electrons(ctx, D, wM, ph, 9, dk); EL.electrons(ctx, D, wP, ph, 9, dk); }
      if (!mob || W > 380){ D.tag(ctx, "e⁻", wl, wy - 34, {s:11, c:"#a87b00"}); D.tag(ctx, "e⁻", wr, wy - 34, {s:11, c:"#a87b00"}); }
      /* étiquettes */
      D.T(ctx, "H_2", xc, tubeTop - 12, {s:15, w:800, c:D.BLUE}); D.T(ctx, "O_2", xa, tubeTop - 12, {s:15, w:800, c:D.RED});
      var lh = mob ? ["cathode (−)", "anode (+)"] : ["cathode (pôle −)", "anode (pôle +)"];
      D.tag(ctx, lh[0], xc, wy + 17, {s:11, c:D.BLUE}); D.tag(ctx, lh[1], xa, wy + 17, {s:11, c:D.RED});
      if (vh > 0.05) D.tag(ctx, S.fmt(Math.min(vh, CAP), 1) + " mL", xc - tw / 2 - 8, gyH, {s:11, c:D.BLUE, a:"right"});
      if (vo > 0.05) D.tag(ctx, S.fmt(Math.min(vo, CAP), 1) + " mL", xa - tw / 2 - 8, gyO, {s:11, c:D.RED, a:"right"});
      if (vh > CAP) D.tag(ctx, "pleine", xc, tubeTop + 4 + 5 / CAP * (tH - 14), {s:11, c:D.RED});
      if (vo > CAP) D.tag(ctx, "pleine", xa, tubeTop + 4 + 5 / CAP * (tH - 14), {s:11, c:D.RED});
      if (st.hint) D.T(ctx, "↻ tourne le bouton", gx + gw - 6, gy + gh - 7, {s:11, w:700, c:D.MUT, a:"right"});
      /* ---- bas : demi-équations et entités ---- */
      var by = sy + sh + 10, bh = H - by - 10; D.card(ctx, 10, by, W - 20, bh);
      function fitT(t, x, y, sz, col){ var f0 = sz; while (f0 > 11 && D.tw(ctx, t, f0, 800) > W - 2 * x) f0 -= 0.5; D.T(ctx, t, x, y, {s:f0, w:800, c:col, a:"left"}); }
      var cyc = (st.T * 0.35) % 1, k4 = I > 0 ? Math.floor(cyc * 5) : 0;   /* 4 électrons → 2 H₂ + 1 O₂ */
      if (!mob){
        fitT("cathode : 2 H_{2}O(l) + 2 e⁻ → H_2(g) + 2 HO⁻(aq)", 24, by + 20, 13, D.BLUE);
        fitT("anode : 2 H_{2}O(l) → O_2(g) + 4 H⁺(aq) + 4 e⁻", 24, by + 44, 13, D.RED);
        fitT("bilan : 2 H_{2}O(l) → 2 H_2(g) + O_2(g)", 24, by + 70, 13, D.INK);
        entities(24, by + 80, W - 48, bh - 84);
      } else {
        fitT("cathode : 2 H_{2}O(l) + 2 e⁻ → H_2(g) + 2 HO⁻(aq)", 22, by + 18, 12, D.BLUE);
        fitT("anode : 2 H_{2}O(l) → O_2(g) + 4 H⁺(aq) + 4 e⁻", 22, by + 40, 12, D.RED);
        fitT("bilan : 2 H_{2}O(l) → 2 H_2(g) + O_2(g)", 22, by + 62, 12, D.INK);
        entities(22, by + 74, W - 44, bh - 78);
      }
      function entities(x, y, w, h){
        /* 4 électrons échangés : 2 molécules de H₂ à la cathode, 1 de O₂ à l'anode (taille ×1,5) */
        var cy = y + h / 2 - 6, on = I > 0, k = 1.5, ex = x + 4;
        D.T(ctx, "4 e⁻", ex, cy, {s:17, w:800, c:"#a87b00", a:"left"});
        for (i = 0; i < 4; i++){ var lit = on && i < k4; D.raw(ctx, function(){ ctx.fillStyle = lit ? (dk ? "#ffd27a" : "#f2b61f") : (dk ? "#2a3446" : "#e3e7ed"); ctx.strokeStyle = lit ? (dk ? "#0d1420" : "#7a5a00") : "rgba(0,0,0,0)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(ex + 50 + i * 15, cy, 6, 0, 6.2832); ctx.fill(); ctx.stroke(); }); }
        D.T(ctx, "→", ex + 118, cy, {s:17, w:800, c:D.MUT});
        var done = on && k4 >= 4, ax = ex + 140, al = done ? 1 : 0.28;
        function mol(xx, el){ var dkc = el === "H" ? "#e9edf3" : "#ff6b5e", lc = el === "H" ? "#eef1f5" : "#d63a2f", r = (el === "H" ? 5.5 : 7) * k; ctx.save(); ctx.globalAlpha = al;
          if (dk) D.raw(ctx, function(){ D.ball(ctx, xx, cy, r, dkc); D.ball(ctx, xx + r * 1.4, cy, r, dkc); }); else { D.ball(ctx, xx, cy, r, lc); D.ball(ctx, xx + r * 1.4, cy, r, lc); } ctx.restore(); return r * 2.4; }
        var w1 = mol(ax, "H"); mol(ax + w1 + 6, "H"); D.T(ctx, "+", ax + 2 * w1 + 18, cy, {s:17, w:800, c:D.MUT}); mol(ax + 2 * w1 + 34, "O");
        D.T(ctx, "2 H_2", ax + w1 + 3, cy + 24, {s:13, w:800, c:D.BLUE}); D.T(ctx, "1 O_2", ax + 2 * w1 + 34 + 12, cy + 24, {s:13, w:800, c:D.RED});
      }
      /* lectures */
      ro.set(0, EL.fmt(I, 2) + " A"); ro.set(1, S.fmt(neF * 1000, 3) + " mmol"); ro.set(2, S.fmt(vhF, 1) + " mL"); ro.set(3, S.fmt(voF, 1) + " mL");
      nt.set(U.value <= 1.8 ? "Tension insuffisante (≤ 1,8 V) : l'électrolyse ne démarre pas, I = 0 et aucun gaz ne se forme."
        : T.value === 0 ? "Durée nulle : règle la durée de l'expérience pour voir les gaz se former."
        : "En " + S.fmt(T.value, 0) + " s à " + EL.fmt(I, 2) + " A : Q = I·Δt = " + S.fmt(I * T.value, 0) + " C, n(e⁻) = " + S.fmt(neF * 1000, 3) + " mmol, V(H₂) = " + S.fmt(vhF, 1) + " mL et V(O₂) = " + S.fmt(voF, 1) + " mL : deux fois plus de H₂." + (vhF > CAP ? " L'éprouvette de H₂ (12 mL)" + (voF > CAP ? " et celle de O₂ débordent" : " déborde") + " : le gaz en trop s'échappe." : ""), U.value <= 1.8 || vhF > CAP ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.ph === "run"){ st.t += dt * Math.max(10, T.value) / RUN; if (st.t >= T.value){ st.t = T.value; st.ph = "hold"; st.hold = 0; } }
      else { st.hold += dt; if (st.hold > 3.5) restart(); }
      render();
    });
    lp.play();
  }
});

var MET = [
  {s: "Cu", ion: "Cu²⁺", z: 2, M: 63.5, rho: 8.96, nom: "cuivre"},
  {s: "Ag", ion: "Ag⁺", z: 1, M: 108, rho: 10.5, nom: "argent"},
  {s: "Ni", ion: "Ni²⁺", z: 2, M: 59, rho: 8.9, nom: "nickel"},
  {s: "Zn", ion: "Zn²⁺", z: 2, M: 65, rho: 7.1, nom: "zinc"},
  {s: "Au", ion: "[Au(CN)₂]⁻ (or(I) complexé)", z: 1, M: 197, rho: 19.3, nom: "or"}
];
/* ---------- cuivrage : la pièce se couvre de métal, loi de Faraday (refonte lot K, 13/12/2026) ---------- */
var FARC = {
  Cu:{q:"2+", dep:"#c8743a", ion:"#2f7fd1", sol:[0.36, 0.6, 0.9, 0.5]}, Ag:{q:"+", dep:"#c9d0d8", ion:"#e3e7ed", sol:[0.9, 0.93, 0.96, 0.35]},
  Ni:{q:"2+", dep:"#a3a9a8", ion:"#4fa86a", sol:[0.55, 0.82, 0.6, 0.5]}, Zn:{q:"2+", dep:"#a7b1bb", ion:"#d5dbe3", sol:[0.9, 0.93, 0.96, 0.35]},
  Au:{q:"−", dep:"#d4a62a", ion:"#f1d27a", sol:[0.95, 0.93, 0.82, 0.35]}
};
SFA.sim({
  id: "c6-c09-faraday", ch: "c09", tag: "Dans la vraie vie",
  titre: "Cuivrage et loi de Faraday : quelle épaisseur déposer ?",
  resume: "Une médaille en acier, reliée au pôle − d'un générateur, plonge dans une solution d'ions cuivre(II) : elle se couvre de cuivre. La masse déposée suit la loi de Faraday, m = M·I·Δt/(z·F), et l'épaisseur vaut m/(ρ·S).",
  but: "Regarde la médaille changer de couleur pendant que la masse de cuivre déposée monte, en ligne droite avec le temps. Dans la loupe, chaque ion Cu²⁺ capte deux électrons et rejoint la couche. Tourne le bouton du générateur (intensité), règle la durée, la surface et le rendement, change de métal.",
  aRetenir: "Électrolyse à anode soluble : à la cathode (pièce, pôle −), Cu²⁺(aq) + 2 e⁻ → Cu(s) ; à l'anode (plaque de cuivre, pôle +), Cu(s) → Cu²⁺(aq) + 2 e⁻. Charge Q = I·Δt ; quantité d'électrons n(e⁻) = Q/F ; n(métal) = n(e⁻)/z, avec z le nombre d'électrons captés par ion. Donc m = M·I·Δt/(z·F) (× rendement). Épaisseur e = m/(ρ·S). La masse déposée est proportionnelle à I et à Δt.",
  piege: "Δt se met en secondes dans Q = I·Δt (30 min = 1 800 s). À charge égale, la masse déposée dépend de M et de z : l'argent (z = 1, M = 108 g/mol) dépose 3,4 fois plus de masse que le cuivre (z = 2, M = 63,5 g/mol). Sans générateur, une pièce en acier plongée dans une solution de Cu²⁺ se couvre seule de cuivre (le fer réduit les ions Cu²⁺, voir la simulation d'oxydoréduction du chapitre 7), mais ce dépôt n'adhère pas : c'est pourquoi on fait une électrolyse. L'or est déposé à partir de l'ion complexe [Au(CN)₂]⁻ (or(I) complexé). Le rendement n'est jamais tout à fait 100 % : une partie des électrons sert à d'autres réactions (dégagement de H₂). Avec une anode du même métal, la concentration en ions reste constante. Valeurs : F = 96 500 C/mol, ρ en g/cm³ ; le temps montré est accéléré.",
  build: function(k, S){
    var D = LABC, c = k.canvas(600, {studio:true}), RUN = 10;
    D.adapt(c, function(w){ return w < 520 ? 10 + 64 + 10 + 340 + 10 + 150 + 10 : 10 + 64 + 10 + 330 + 10 + 170 + 10; });
    function stop(){ demo.stop(); }
    var me = k.select("Métal déposé", MET.map(function(m, i){ return [i, m.nom + " (" + m.ion.split(" ")[0] + ")"]; }), 0, function(){ stop(); restart(); });
    var I = k.slider("Intensité", 0.1, 5, 0.1, 1, "A", function(){ stop(); restart(); });
    var T = k.slider("Durée", 1, 120, 1, 30, "min", function(){ stop(); restart(); });
    var Sf = k.slider("Surface de l'objet", 10, 200, 5, 50, "cm²", function(){ stop(); restart(); });
    var eta = k.slider("Rendement faradique", 50, 100, 5, 100, "%", function(){ stop(); restart(); });
    var demo = D.demo(k, function(){ restart(); });
    var ro = k.readouts(["Charge Q = I·Δt", "m déposée", "Épaisseur e", "Temps pour 20 µm"]);
    var nt = k.note("", "");
    var st = {T:0, t:0, ph:"run", hold:0, drag:false, hint:true}, G = {};
    function restart(){ st.t = 0; st.ph = "run"; st.hold = 0; }
    function f(v, d){ return v.toFixed(d).replace(".", ","); }
    function sf(v, n){ if (v === 0) return "0"; var d = Math.max(0, n - 1 - Math.floor(Math.log10(Math.abs(v)))); return v.toFixed(Math.min(6, d)).replace(".", ","); }
    function fm(v){ return v >= 1 ? f(v, 2) : sf(v, 3); }
    function fe(v){ return v >= 10 ? f(v, 1) : sf(v, 3); }
    function dur(tmin){ var sec = Math.round(tmin * 60), mm = Math.floor(sec / 60), ss = sec % 60; return mm >= 100 ? mm + " min" : mm + " min " + (ss < 10 ? "0" : "") + ss + " s"; }
    function gi(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    c.pointer(function(type, pt){
      var kn = G.knob, on = kn && Math.hypot(pt.x - kn[0], pt.y - kn[1]) < kn[2] + 10;
      if (type === "move"){ c.cv.style.cursor = on ? "grab" : "default"; return; }
      if (type === "down" && on){ st.drag = true; st.hint = false; stop(); }
      if ((type === "down" || type === "drag") && st.drag){
        var an = Math.atan2(pt.y - kn[1], pt.x - kn[0]) + 1.5708; if (an > Math.PI) an -= 2 * Math.PI;
        var v = Math.round((0.1 + D.clamp((an + 2.4) / 4.8, 0, 1) * 4.9) * 10) / 10; if (v !== I.value){ I.set(v); restart(); } render(); }
      if (type === "up") st.drag = false;
    });
    function mass(m, tmin){ return eta.value / 100 * m.M * I.value * tmin * 60 / (m.z * F); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, dk = D.dk(ctx), i, m = MET[+me.value], col = FARC[m.s];
      var tm = Math.min(st.t, T.value), ms = mass(m, tm), msF = mass(m, T.value), e = ms / (m.rho * Sf.value) * 1e4, eF = msF / (m.rho * Sf.value) * 1e4;
      var Q = I.value * tm * 60, QF = I.value * T.value * 60, t20 = 20e-4 * m.rho * Sf.value * m.z * F / (m.M * I.value * eta.value / 100) / 60;
      var running = st.ph === "run";
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var ch = 64, big = "m = " + fm(ms) + " g de " + m.nom;
      var small = "m = M·I·Δt/(z·F) = " + S.fmt(m.M, 1) + " × " + f(I.value, 1) + " × " + gi(tm * 60) + " / (" + m.z + " × 96 500)" + (eta.value < 100 ? " × " + f(eta.value / 100, 2) : "");
      if (D.tw(ctx, small, 13, 600) > W - 50) small = "Δt = " + dur(tm) + " = " + gi(tm * 60) + " s · Q = " + gi(Q) + " C";
      D.head(ctx, 10, 10, W - 20, ch, big, small, {bs:mob ? 20 : 24, ss:mob ? 11.5 : 13});
      var rt = "e = " + fe(e) + " µm";
      if (D.tw(ctx, big, mob ? 20 : 24, 800) + D.tw(ctx, rt, 13, 800) + 70 < W) D.T(ctx, rt, W - 26, 10 + ch * 0.38, {s:13, w:800, a:"right", c:D.ORANGE});
      /* ---- scène ---- */
      var sy = 10 + ch + 10, sh = mob ? 340 : 330; D.card(ctx, 10, sy, W - 20, sh, {fill:"rgba(255,255,255,.9)"});
      var gw = Math.min(230, W - 60), gh = 70, gx = W / 2 - gw / 2, gy = sy + 12;
      var bw = Math.min(300, (W - 20) * 0.7), bh = Math.min(170, sh - gh - 56), bx = W / 2 - bw / 2, by = sy + sh - 18 - bh, ly = by + bh * 0.22;
      /* générateur : intensité et chronomètre */
      D.box(ctx, gx, gy, gw, gh, "#e6eaf0", 10);
      D.T(ctx, "générateur", gx + 12, gy + 13, {s:11, w:800, c:D.MUT, a:"left"});
      var lw = Math.min(78, (gw - 74) / 2);
      D.lcd(ctx, gx + 10, gy + 22, lw, 26, f(I.value, 2) + " A", 14, "#ffd27a"); D.lcd(ctx, gx + 16 + lw, gy + 22, lw, 26, dur(tm), dur(tm).length > 10 ? 11 : dur(tm).length > 9 ? 12 : 14);
      var kx = gx + gw - 26, ky = gy + gh / 2 + 2, kr = Math.min(16, gh * 0.24); G.knob = [kx, ky, kr];
      D.shadow(ctx, kx, ky + kr * 0.9, kr, 4, 0.25);
      ctx.fillStyle = D.rad(ctx, kx - kr * 0.3, ky - kr * 0.35, 1, kr * 1.1, [[0, "#ffffff"], [0.5, "#c9d0d9"], [1, "#7d8796"]]); ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
      var an = -2.4 + 4.8 * (I.value - 0.1) / 4.9; D.line(ctx, [[kx + Math.cos(an - 1.5708) * kr * 0.35, ky + Math.sin(an - 1.5708) * kr * 0.35], [kx + Math.cos(an - 1.5708) * kr * 0.85, ky + Math.sin(an - 1.5708) * kr * 0.85]], "#13233a", 2.4);
      if (st.hint) D.T(ctx, "↻ intensité", gx + gw - 6, gy + gh - 7, {s:11, w:700, c:D.MUT, a:"right"});
      var tby = gy + gh - 12, tm1 = gx + 22, tp1 = gx + 22 + Math.min(70, gw * 0.36);
      [[tm1, "#2b333d", "−"], [tp1, "#c8372d", "+"]].forEach(function(q){ ctx.fillStyle = D.rad(ctx, q[0] - 2, tby - 2, 0.5, 7, [[0, D.shade(q[1], 0.5)], [1, q[1]]]); ctx.beginPath(); ctx.arc(q[0], tby, 6, 0, 6.2832); ctx.fill(); D.T(ctx, q[2], q[0] + 12, tby, {s:13, w:800, c:q[1]}); });
      /* bécher et solution */
      var sc = col.sol, solCol = "rgba(" + Math.round(sc[0] * 255) + "," + Math.round(sc[1] * 255) + "," + Math.round(sc[2] * 255) + "," + sc[3] + ")";
      D.shadow(ctx, bx + bw / 2, by + bh + 3, bw * 0.55, 5, 0.22);
      ctx.save(); D.rr(ctx, bx + 1, by, bw - 2, bh - 1, 8); ctx.clip();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.06)"; ctx.fillRect(bx, by, bw, bh); }); else { ctx.fillStyle = "rgba(248,251,254,.55)"; ctx.fillRect(bx, by, bw, bh); }
      ctx.fillStyle = solCol; ctx.fillRect(bx, ly, bw, by + bh - ly); ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(bx, ly - 0.5, bw, 1.5);
      /* ions qui migrent vers la pièce (cathode) */
      var mcx = bx + bw * 0.3, mcy = ly + (by + bh - ly) * 0.48, mR = Math.min(40, bw * 0.15, (by + bh - ly) * 0.36), axp = bx + bw * 0.76;
      if (running) for (i = 0; i < 9; i++){ var u = (st.T * (0.18 + I.value * 0.06) + i / 9) % 1, ix = D.lerp(axp - 10, mcx + mR + 6, u), iy = mcy + Math.sin(i * 2.1) * (by + bh - ly) * 0.32 * (1 - u * 0.6); D.ball(ctx, ix, iy, 3.4, col.ion); }
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(bx - 6, by - 3); ctx.quadraticCurveTo(bx, by - 1, bx, by + 6); ctx.lineTo(bx, by + bh - 8); ctx.quadraticCurveTo(bx, by + bh, bx + 8, by + bh); ctx.lineTo(bx + bw - 8, by + bh); ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 8); ctx.lineTo(bx + bw, by);
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); EL.shine(ctx, D, [[bx + bw - 9, by + 12], [bx + bw - 9, by + bh - 16]]);
      /* cathode : médaille en acier qui se couvre de métal */
      var cov = (ms > 0 && msF > 0 ? 0.45 + 0.55 * ms / msF : 0) * (1 - Math.exp(-eF / 1.2));
      EL.wire(ctx, D, [[mcx, by - 20], [mcx, mcy - mR]], "#2b333d");
      var raw1 = ctx._raw; ctx._raw = true;
      ctx.fillStyle = D.rad(ctx, mcx - mR * 0.35, mcy - mR * 0.4, mR * 0.1, mR * 1.1, [[0, "#e4e8ec"], [0.5, "#9aa3ad"], [1, "#5f6872"]]); ctx.beginPath(); ctx.arc(mcx, mcy, mR, 0, 6.2832); ctx.fill();
      if (cov > 0.005){ ctx.save(); ctx.globalAlpha = cov; ctx.fillStyle = D.rad(ctx, mcx - mR * 0.35, mcy - mR * 0.4, mR * 0.1, mR * 1.1, [[0, D.shade(col.dep, 0.45)], [0.5, col.dep], [1, D.shade(col.dep, -0.45)]]); ctx.beginPath(); ctx.arc(mcx, mcy, mR, 0, 6.2832); ctx.fill(); ctx.restore(); }
      ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(mcx, mcy, mR, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(mcx, mcy, mR * 0.72, 0, 6.2832); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(mcx, mcy, mR * 0.86, 3.6, 4.6); ctx.stroke();
      ctx._raw = raw1;
      /* anode : plaque du même métal */
      var aw2 = 16, ah = (by + bh - ly) * 0.68, ax2 = axp - aw2 / 2, ay2 = by - 20;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, ax2, 0, ax2 + aw2, 0, [[0, D.shade(col.dep, -0.3)], [0.4, D.shade(col.dep, 0.35)], [1, D.shade(col.dep, -0.35)]]); D.rr(ctx, ax2, ay2, aw2, ly - ay2 + ah, 2); ctx.fill(); }); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; ctx.stroke();
      /* fils : pôle − → pièce, plaque → pôle + ; électrons dans les fils */
      var wy0 = tby + 18, wM = [[tm1, tby], [tm1, wy0], [mcx, wy0], [mcx, by - 20]], wP = [[axp, ay2], [axp, wy0], [tp1, wy0], [tp1, tby]];
      EL.wire(ctx, D, wM, "#2b333d"); EL.wire(ctx, D, wP, "#c8372d");
      if (running){ var ph2 = (st.T * (0.05 + I.value * 0.04)) % 1; EL.electrons(ctx, D, wM, ph2, 4, dk); EL.electrons(ctx, D, wP, ph2, 4, dk); }
      /* étiquettes */
      var deM = (/^[aeiouy]/.test(m.nom) ? "d'" : "de ") + m.nom, lbs = mob ? ["cathode (−)", "anode (+)"] : ["cathode (pôle −) : la pièce", "anode (pôle +) : plaque " + deM];
      var ctx0 = Math.max(10 + D.tagW(ctx, lbs[0], {s:11}) / 2 + 4, mcx);
      D.tag(ctx, lbs[0], ctx0, by + bh - (mob ? 18 : 12), {s:11, c:D.BLUE}); if (mob) D.T(ctx, "la pièce", ctx0, by + bh + 9, {s:11, w:700, c:D.BLUE});
      var aW = D.tagW(ctx, lbs[1], {s:11}), cW = D.tagW(ctx, lbs[0], {s:11});
      if (mob) D.tag(ctx, lbs[1], Math.min(bx + bw - 6 - aW / 2, axp), by + bh - 18, {s:11, c:D.RED});
      else D.tag(ctx, lbs[1], Math.min(W - 14 - aW / 2, Math.max(axp, mcx + cW / 2 + aW / 2 + 12)), by + bh - 12, {s:11, c:D.RED});
      D.T(ctx, m.ion.split(" ")[0] + "(aq)", bx + bw * 0.53, ly + 14, {s:11, w:700, c:D.MUT});
      /* ---- bas : loupe sur la surface et graphe m(t) ---- */
      var yb = sy + sh + 10, zx, zy, zw, zh, qx, qy, qw, qh;
      zx = 10; zy = yb; zw = Math.round((W - 20) * (mob ? 0.46 : 0.44)); zh = H - yb - 10; qx = zx + zw + 8; qy = yb; qw = W - 10 - qx; qh = zh;
      D.card(ctx, zx, zy, zw, zh); D.card(ctx, qx, qy, qw, qh);
      /* loupe : coupe de la pièce, couche déposée, ions qui captent n électrons */
      D.T(ctx, "à la surface de la pièce", zx + 12, zy + 14, {s:11, w:800, c:D.MUT, a:"left"});
      var eqz = m.s === "Au" ? "[Au(CN)_2]⁻(aq) + e⁻ → Au(s) + 2 CN⁻(aq)" : m.ion.split(" ")[0] + "(aq) + " + (m.z > 1 ? m.z + " " : "") + "e⁻ → " + m.s + "(s)";
      if (D.tw(ctx, eqz, 11, 800) > zw - 24) eqz = m.s === "Au" ? "[Au(CN)_2]⁻ + e⁻ → Au + 2 CN⁻" : m.ion.split(" ")[0] + " + " + (m.z > 1 ? m.z + " " : "") + "e⁻ → " + m.s;
      var eqTop = D.tw(ctx, "à la surface de la pièce", 11, 800) + D.tw(ctx, eqz, 11, 800) + 40 < zw;
      var two = !eqTop && D.tw(ctx, eqz, 11, 800) > zw - 20, ep = eqz.split(" → ");
      if (two){ D.T(ctx, ep[0], zx + 10, zy + 30, {s:11, w:800, c:D.BLUE, a:"left"}); D.T(ctx, "→ " + ep[1], zx + 10, zy + 44, {s:11, w:800, c:D.BLUE, a:"left"}); }
      else D.T(ctx, eqz, eqTop ? zx + zw - 12 : zx + 12, eqTop ? zy + 14 : zy + 30, {s:11, w:800, c:D.BLUE, a:eqTop ? "right" : "left"});
      var sx0 = zx + 14, sTop = zy + (eqTop ? 26 : two ? 56 : 42), sBot = zy + zh - 22, sW = 26, layW = Math.min(zw * 0.28, e / 20 * 40);
      ctx.fillStyle = D.lin(ctx, sx0, 0, sx0 + sW, 0, [[0, "#6c757f"], [1, "#a3abb4"]]); ctx.fillRect(sx0, sTop, sW, sBot - sTop);
      if (layW > 0.3) D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, sx0 + sW, 0, sx0 + sW + layW, 0, [[0, D.shade(col.dep, -0.3)], [0.5, D.shade(col.dep, 0.25)], [1, D.shade(col.dep, -0.1)]]); ctx.fillRect(sx0 + sW, sTop, layW, sBot - sTop); });
      if (zw > 230) D.T(ctx, "acier", sx0 + sW / 2, sBot + 10, {s:11, w:700, c:D.MUT});
      var surf = sx0 + sW + layW;
      if (running){ var nI = 5; for (i = 0; i < nI; i++){ var uu = (st.T * 0.4 + i / nI) % 1, iy2 = sTop + 10 + (sBot - sTop - 20) * ((i * 3) % nI) / (nI - 1), ix2 = D.lerp(Math.min(zx + zw - 16, surf + 110), surf + 11, Math.min(1, uu / 0.6)), conv = D.clamp((uu - 0.6) / 0.25, 0, 1);
        var cc = conv > 0 ? col.dep : col.ion; D.ball(ctx, ix2, iy2, 9.5, cc); if (conv <= 0) D.T(ctx, col.q, ix2 + 11, iy2 - 10, {s:11, w:800, c:D.INK});
        for (var q = 0; q < m.z; q++){ var eu = D.clamp((uu - 0.45 - q * 0.06) / 0.15, 0, 1); if (eu > 0 && eu < 1) D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffd27a" : "#f2b61f"; ctx.strokeStyle = dk ? "#0d1420" : "#7a5a00"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(D.lerp(surf - 4, ix2 - 5, eu), iy2 + (q ? 5 : -5), 3, 0, 6.2832); ctx.fill(); ctx.stroke(); }); } } }
      var cl = (zw > 230 ? "couche : " : "") + fe(e) + " µm"; D.T(ctx, cl, zw > 230 ? Math.min(zx + zw - 14 - D.tw(ctx, cl, 11, 800) / 2, surf + 60) : zx + zw / 2, sBot + 10, {s:11, w:800, c:D.ORANGE});
      /* graphe m = f(t) */
      var gL = qx + 46, gR = qx + qw - 16, gT = qy + 24, gB = qy + qh - 30, xm = T.value, ym = Math.max(msF * 1.15, 1e-6);
      function X(v){ return gL + v / xm * (gR - gL); } function Y(v){ return gB - v / ym * (gB - gT); }
      var ny = 4, stepY = Math.pow(10, Math.floor(Math.log10(ym / ny))); [1, 2, 2.5, 5, 10].some(function(mm){ if (ym / (stepY * mm) <= 5){ stepY *= mm; return true; } return false; });
      var dY = 0; while (dY < 6 && Math.abs(stepY * Math.pow(10, dY) - Math.round(stepY * Math.pow(10, dY))) > 1e-6) dY++;
      ctx.strokeStyle = dk ? "rgba(130,160,210,.12)" : "rgba(19,35,58,.07)"; ctx.lineWidth = 1;
      for (var yv = 0; yv <= ym + 1e-9; yv += stepY){ ctx.beginPath(); ctx.moveTo(gL, Y(yv)); ctx.lineTo(gR, Y(yv)); ctx.stroke(); D.T(ctx, yv.toFixed(dY).replace(".", ","), gL - 6, Y(yv), {s:11, w:600, c:D.MUT, a:"right"}); }
      var sxp = [1, 2, 5, 10, 20, 30, 60].filter(function(v){ return xm / v <= (mob ? 4 : 5); })[0] || 60;
      for (var xv = 0; xv <= xm + 1e-9; xv += sxp){ if (X(xv) > gR - 30 && xv < xm - 1e-9 && false) continue; D.T(ctx, S.fmt(xv, 0), X(xv), gB + 10, {s:11, w:600, c:D.MUT}); }
      D.line(ctx, [[gL, gT - 4], [gL, gB], [gR, gB]], dk ? "#8a97aa" : "#5f6b7a", 1.4);
      D.T(ctx, "m (g)", gL + 6, gT - 6, {s:11, w:800, c:D.MUT, a:"left"}); D.T(ctx, "Δt (min)", gR, gB + 22, {s:11, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[X(0), Y(0)], [X(xm), Y(msF)]], D.rgba(col.dep, 0.35), 1.6, [5, 4]);
      D.line(ctx, [[X(0), Y(0)], [X(tm), Y(ms)]], D.shade(col.dep, -0.15), 3.2);
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(X(tm), Y(ms), 5.5, 0, 6.2832); ctx.fill(); ctx.strokeStyle = D.shade(col.dep, -0.2); ctx.lineWidth = 2.4; ctx.stroke();
      if (qw > 260) D.T(ctx, "m proportionnelle à Δt", gR - 4, gB - 12, {s:11, w:700, c:D.MUT, a:"right"});
      /* lectures */
      ro.set(0, gi(QF) + " C"); ro.set(1, fm(msF) + " g"); ro.set(2, fe(eF) + " µm"); ro.set(3, gi(t20) + " min");
      nt.set("n(e⁻) = Q/F = " + gi(QF) + " / 96 500 = " + sf(QF / F * 1000, 3) + " mmol ; n(" + m.s + ") = n(e⁻)/" + m.z + (eta.value < 100 ? " × " + f(eta.value / 100, 2) : "") + " = " + sf(QF / F / m.z * eta.value / 100 * 1000, 3) + " mmol ; m = n × M = " + fm(msF) + " g ; e = m/(ρ·S) = " + fe(eF) + " µm.", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (st.ph === "run"){ st.t += dt * T.value / RUN; if (st.t >= T.value){ st.t = T.value; st.ph = "hold"; st.hold = 0; } }
      else { st.hold += dt; if (st.hold > 3.5) restart(); }
      render();
    });
    lp.play();
  }
});

var ELE = [
  {nom: "NaCl fondu (≈ 800 °C)", cat: "Na⁺ + e⁻ → Na (liquide)", an: "2 Cl⁻ → Cl₂ + 2 e⁻", cp: {n: "Na", z: 1, M: 23, type: "l", col: "#c9ced4"}, ap: {n: "Cl₂", z: 2, M: 71, type: "g", col: "rgba(170,200,60,.8)"}, bil: "2 NaCl → 2 Na + Cl₂", obs: "Sodium liquide à la cathode, dichlore jaune-vert à l'anode. Le sodium ne peut pas être obtenu en solution aqueuse : il réagirait violemment avec l'eau."},
  {nom: "NaCl en solution aqueuse concentrée", cat: "2 H₂O + 2 e⁻ → H₂ + 2 OH⁻", an: "2 Cl⁻ → Cl₂ + 2 e⁻", cp: {n: "H₂", z: 2, M: 2, type: "g", col: "rgba(40,60,90,.75)"}, ap: {n: "Cl₂", z: 2, M: 71, type: "g", col: "rgba(170,200,60,.8)"}, bil: "2 Cl⁻ + 2 H₂O → Cl₂ + H₂ + 2 OH⁻", obs: "H₂ à la cathode, Cl₂ à l'anode. Il se forme des ions OH⁻ : la phénolphtaléine devient rose près de la cathode (soude). C'est le procédé chlore-soude industriel."},
  {nom: "CuCl₂ en solution aqueuse", cat: "Cu²⁺ + 2 e⁻ → Cu (solide)", an: "2 Cl⁻ → Cl₂ + 2 e⁻", cp: {n: "Cu", z: 2, M: 63.5, type: "s", col: "#c46a3c"}, ap: {n: "Cl₂", z: 2, M: 71, type: "g", col: "rgba(170,200,60,.8)"}, bil: "Cu²⁺ + 2 Cl⁻ → Cu + Cl₂", obs: "Dépôt rouge-orangé de cuivre à la cathode, dichlore à l'anode. Le cuivre est plus facile à réduire que l'eau."},
  {nom: "KI en solution aqueuse", cat: "2 H₂O + 2 e⁻ → H₂ + 2 OH⁻", an: "2 I⁻ → I₂ + 2 e⁻", cp: {n: "H₂", z: 2, M: 2, type: "g", col: "rgba(40,60,90,.75)"}, ap: {n: "I₂", z: 2, M: 254, type: "s", col: "#7a4a1a"}, bil: "2 I⁻ + 2 H₂O → I₂ + H₂ + 2 OH⁻", obs: "H₂ à la cathode (milieu basique, phénolphtaléine rose), diiode brun à l'anode (bleu-noir avec de l'empois d'amidon)."},
  {nom: "H₂SO₄ dilué", cat: "2 H⁺ + 2 e⁻ → H₂", an: "2 H₂O → O₂ + 4 H⁺ + 4 e⁻", cp: {n: "H₂", z: 2, M: 2, type: "g", col: "rgba(40,60,90,.75)"}, ap: {n: "O₂", z: 4, M: 32, type: "g", col: "rgba(180,35,24,.6)"}, bil: "2 H₂O → 2 H₂ + O₂", obs: "H₂ à la cathode, O₂ à l'anode : c'est l'électrolyse de l'eau, rendue possible par les ions de l'acide."},
  {nom: "Na₂SO₄ en solution aqueuse", cat: "2 H₂O + 2 e⁻ → H₂ + 2 OH⁻", an: "2 H₂O → O₂ + 4 H⁺ + 4 e⁻", cp: {n: "H₂", z: 2, M: 2, type: "g", col: "rgba(40,60,90,.75)"}, ap: {n: "O₂", z: 4, M: 32, type: "g", col: "rgba(180,35,24,.6)"}, bil: "2 H₂O → 2 H₂ + O₂", obs: "H₂ à la cathode et O₂ à l'anode : Na⁺ et SO₄²⁻ ne réagissent pas (ions spectateurs). Avec du bleu de bromothymol : bleu (basique) à la cathode, jaune (acide) à l'anode."}
];
SFA.sim({
  id: "c6-c09-electrolytes", ch: "c09", tag: "Classique",
  titre: "Quels produits à la cathode et à l'anode ?",
  resume: "NaCl fondu, NaCl en solution, CuCl₂, KI… : choisis l'électrolyte et lis les produits et les quantités formées.",
  but: "Choisis l'électrolyte, puis règle l'intensité et la durée. Les ions migrent vers les électrodes ; les bulles et dépôts montrent les produits ; les quantités viennent de la loi de Faraday.",
  aRetenir: "La cathode (−) réduit l'espèce la plus facile à réduire, l'anode (+) oxyde l'espèce la plus facile à oxyder. En solution aqueuse, l'eau peut aussi réagir : Na⁺ et K⁺ ne sont jamais réduits, l'eau l'est à leur place (H₂ + OH⁻). Dans le sel fondu, il n'y a pas d'eau : Na⁺ est réduit en sodium.",
  piege: "NaCl fondu et NaCl en solution ne donnent pas les mêmes produits à la cathode : Na liquide dans le fondu, H₂ dans l'eau. Ne confonds pas non plus avec une pile : ici le générateur impose la réaction. Vm ≈ 24 L/mol (20 °C) ; masses molaires arrondies.",
  build: function(k, S){
    var c = k.canvas(440), P = S.draw.palette, H = window.C6, tt = 0;
    var el = k.select("Électrolyte", ELE.map(function(e, i){ return [i, e.nom]; }), 1);
    var I = k.slider("Intensité", 0.1, 2, 0.1, 1, "A");
    var T = k.slider("Durée", 0, 600, 10, 300, "s");
    var ro = k.readouts(["Cathode (−)", "Anode (+)", "Bilan"]);
    var nt = k.note("", "ok");
    var lp = k.loop(function(dt, t){ tt = t; k.redraw(); }); lp.play();
    var CAT = ["Na⁺", "Na⁺", "Cu²⁺", "K⁺", "H⁺", "Na⁺"], ANI = ["Cl⁻", "Cl⁻", "Cl⁻", "I⁻", "SO₄²⁻", "SO₄²⁻"], LIQ = [[240, 160, 70], [214, 232, 246], [120, 200, 190], [225, 235, 245], [220, 235, 246], [220, 235, 246]];
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#fbfcfd", bottom: "#eef2f7"});
      var ei = +el.value, e = ELE[ei], ctx = c.ctx, ne = I.value * T.value / F, i;
      var bx = 24, bw = c.W - 48, by = 96, bh = 232, lvl = 0.78, top = by + bh - (bh - 6) * lvl, xc = bx + bw * 0.27, xa = bx + bw * 0.73;
      /* générateur */
      S.draw.panel(c, c.W / 2 - 62, 8, 124, 40, {shadow: true});
      S.draw.text(c, "−", c.W / 2 - 46, 28, {size: 22, color: P.acc, weight: 800}); S.draw.text(c, "+", c.W / 2 + 46, 28, {size: 22, color: P.red, weight: 800});
      S.draw.text(c, "générateur", c.W / 2, 22, {size: 11, color: P.grey}); S.draw.text(c, S.fmt(I.value, 1) + " A", c.W / 2, 37, {size: 12, color: P.ink, weight: 800});
      S.draw.line(c, c.W / 2 - 62, 28, xc, 28, "#2c3a4e", 2.4); S.draw.line(c, xc, 28, xc, by - 20, "#2c3a4e", 2.4); S.draw.line(c, c.W / 2 + 62, 28, xa, 28, "#2c3a4e", 2.4); S.draw.line(c, xa, 28, xa, by - 20, "#2c3a4e", 2.4);
      for (i = 0; i < 4; i++){ var u = (tt * 0.5 + i / 4) % 1; S.draw.dot(c, xc + (c.W / 2 - 62 - xc) * (1 - u), 28, 2.6, "#f4c542"); }
      H.glass(c, "beaker", bx, by, bw, bh, {level: lvl, color: LIQ[ei], alpha: ei === 0 ? 0.55 : 0.5, shine: true});
      /* électrodes de graphite */
      [xc, xa].forEach(function(x){ var g = ctx.createLinearGradient(x - 8, 0, x + 8, 0); g.addColorStop(0, "#2c3440"); g.addColorStop(0.5, "#5b6676"); g.addColorStop(1, "#2c3440"); ctx.fillStyle = g; S.draw.rrect(c, x - 8, by - 24, 16, bh - 52, 3); ctx.fill(); });
      /* ions qui migrent */
      var nIon = 9;
      for (i = 0; i < nIon; i++){
        var u1 = (tt * 0.14 + i / nIon) % 1, yy = top + 16 + H.rnd(i, 3) * (by + bh - top - 40);
        var xcat = bx + 12 + (xc - 14 - bx - 12) * 0 + (xc + 4 - (bx + 16)) * 0; var xs = xc + 12 + (xa - xc - 24) * (1 - u1), xs2 = xc + 12 + (xa - xc - 24) * u1;
        /* cations : de l'anode vers la cathode ; anions : de la cathode vers l'anode */
        H.ball(c, xs, yy, 7.5, P.blue, "", {}); S.draw.text(c, "+", xs, yy, {size: 11, color: "#fff", weight: 800});
        var yy2 = top + 16 + H.rnd(i + 20, 3) * (by + bh - top - 40);
        H.ball(c, xs2, yy2, 7.5, P.red, "", {}); S.draw.text(c, "−", xs2, yy2, {size: 11, color: "#fff", weight: 800});
      }
      S.draw.label(c, CAT[ei] + " → cathode", xc + 14, top + 12, {color: P.blue, size: 10.5, align: "left"}); S.draw.label(c, ANI[ei] + " → anode", xa - 14, top + 32, {color: P.red, size: 10.5, align: "right"});
      var rate = Math.min(14, 2 + I.value * 6);
      if (e.cp.type === "g") bubbles(c, k, xc - 22, xc + 22, top + 30, by + bh - 40, rate * (e.cp.z === 2 ? 1 : 0.6), e.cp.col, tt);
      else if (T.value > 0){ var th = Math.min(11, 2 + ne * 700); ctx.fillStyle = e.cp.col; ctx.fillRect(xc - 8 - th, by + 30, th, bh - 100); ctx.fillRect(xc + 8, by + 30, th, bh - 100); }
      if (e.ap.type === "g") bubbles(c, k, xa - 22, xa + 22, top + 30, by + bh - 40, rate * (e.ap.z === 4 ? 0.5 : 1), e.ap.col, tt);
      else if (T.value > 0){ S.draw.glow(c, xa, by + bh - 70, 56, "#7a4a1a", Math.min(0.7, 0.2 + ne * 200)); }
      S.draw.text(c, "cathode (−)", xc, by + bh + 16, {size: 13, color: P.acc, weight: 800}); S.draw.text(c, "anode (+)", xa, by + bh + 16, {size: 13, color: P.red, weight: 800});
      S.draw.text(c, e.cat, xc, by + bh + 38, {size: 12.5, color: P.acc, math: true}); S.draw.text(c, e.an, xa, by + bh + 38, {size: 12.5, color: P.red, math: true});
      function qty(p){ var n = ne / p.z; return p.type === "g" ? S.fmt(n * VM * 1000, 1) + " mL de " + p.n : S.fmt(n * p.M, 3) + " g de " + p.n; }
      ro.set(0, qty(e.cp)); ro.set(1, qty(e.ap)); ro.set(2, e.bil);
      nt.set(e.obs, "ok");
    });
  }
});

var ANO = [
  {s: "Zn", z: 2, M: 65, eta: 0.9, E: -0.76, nom: "zinc"},
  {s: "Al", z: 3, M: 27, eta: 0.85, E: -1.66, nom: "aluminium (alliage)"},
  {s: "Mg", z: 2, M: 24, eta: 0.5, E: -2.37, nom: "magnésium"}
];
SFA.sim({
  id: "c6-c09-anode", ch: "c09", tag: "Original",
  titre: "Anode sacrificielle : combien de temps protège-t-elle une coque ?",
  resume: "Un bloc de métal moins noble que le fer se consomme à la place de la coque : calcule sa durée de vie.",
  but: "Choisis le métal et la masse du bloc, règle le courant de protection, puis fais passer les années (curseur ou bouton « Animer ») : quand le bloc est épuisé, la coque n'est plus protégée et rouille.",
  aRetenir: "Le métal sacrificiel (E° plus bas que le fer) s'oxyde : M → Mⁿ⁺ + n e⁻, et fournit les électrons qui empêchent le fer de s'oxyder (protection cathodique). Durée de protection : t = η·m·z·F/(M·I). À courant égal, c'est la capacité par gramme (z/M) qui compte : Al > Mg > Zn en théorie.",
  piege: "La capacité théorique n'est pas la capacité réelle : une partie du métal sacrificiel se corrode sans fournir de courant utile. Rendements typiques (ordres de grandeur, selon l'alliage) : Zn ≈ 90 %, Al ≈ 85 %, Mg ≈ 50 %. Un métal plus noble que le fer (cuivre) aggraverait la corrosion au lieu de la freiner.",
  build: function(k, S){
    var c = k.canvas(470), P = S.draw.palette, H = window.C6, tt = 0, go = false;
    var me = k.seg("Métal du bloc", ANO.map(function(a, i){ return [i, a.s]; }), "0");
    var ms = k.slider("Masse du bloc", 1, 50, 1, 20, "kg");
    var I = k.slider("Courant de protection moyen", 0.1, 5, 0.1, 1, "A");
    var re = k.toggle("Rendements réalistes (sinon 100 %)", true);
    var an = k.slider("Temps écoulé", 0, 10, 0.1, 1, "ans");
    var lp = k.loop(function(dt, t){ tt = t; if (go){ var v = an.value + dt * 0.9; if (v >= 10){ v = 10; go = false; } an.set(v); } k.redraw(); }); lp.play();
    k.button("▶ Faire passer les années", function(){ an.set(0); go = true; }, true);
    var ro = k.readouts(["Durée de protection", "Bloc restant", "Coque"]);
    var nt = k.note("", "ok");
    function dur(a){ return (re.value ? a.eta : 1) * ms.value * 1000 / a.M * a.z * F / I.value / (365.25 * 86400); }
    k.draw(function(){
      c.clear(); H.bg(c, {top: "#f4f9fd", bottom: "#eef2f7"});
      var a = ANO[me.value], d = dur(a), ctx = c.ctx, rem = Math.max(0, 1 - an.value / d), i;
      /* scène : coque + eau + bloc */
      var wy = 62, sh = 200, rustT = rem > 0 ? 0 : Math.min(1, (an.value - d) / 2.5 + 0.15);
      ctx.save(); S.draw.rrect(c, 10, 8, c.W - 20, sh - 8, 12); ctx.clip();
      var gw = ctx.createLinearGradient(0, wy, 0, sh); gw.addColorStop(0, "#9fd0f2"); gw.addColorStop(1, "#4f95cf"); ctx.fillStyle = gw; ctx.fillRect(10, wy, c.W - 20, sh);
      ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i <= 40; i++){ var wx = 10 + (c.W - 20) * i / 40, wyy = wy + 3 + Math.sin(i * 0.9 + tt * 2) * 2.4; i ? ctx.lineTo(wx, wyy) : ctx.moveTo(wx, wyy); } ctx.stroke();
      /* coque : plaque d'acier (devient rouille) */
      var hullG = ctx.createLinearGradient(0, 14, 0, wy); hullG.addColorStop(0, rustT > 0 ? "#b0643a" : "#8e9aab"); hullG.addColorStop(1, rustT > 0 ? "#80401f" : "#5f6c7e");
      ctx.fillStyle = "#6b7684"; ctx.fillRect(10, 14, c.W - 20, wy - 14); ctx.fillStyle = hullG; ctx.fillRect(10, 14, c.W - 20, wy - 14);
      if (rustT > 0){ ctx.fillStyle = "rgba(150,64,18," + (0.35 + 0.5 * rustT).toFixed(2) + ")"; for (i = 0; i < 26; i++){ ctx.beginPath(); ctx.arc(14 + H.rnd(i, 1) * (c.W - 28), 16 + H.rnd(i, 2) * (wy - 20), 4 + H.rnd(i, 3) * 10 * rustT, 0, 7); ctx.fill(); } }
      for (i = 0; i < 12; i++) S.draw.dot(c, 24 + i * (c.W - 48) / 11, 22, 2.2, "rgba(255,255,255,.35)");
      S.draw.text(c, "coque en acier", 20, 36, {size: 12, color: "#fff", align: "left", weight: 800});
      /* ions du métal sacrificiel qui partent dans l'eau */
      var bxm = c.W / 2, bw = 30 + 70 * Math.sqrt(rem), bh = 8 + 48 * Math.sqrt(rem);
      if (rem > 0){
        for (i = 0; i < 8; i++){ var u = (tt * 0.3 + i / 8) % 1, ix = bxm + (H.rnd(i, 5) - 0.5) * (bw + 120) * u, iy = wy + bh + 10 + u * 70; S.draw.dot(c, ix, iy, 3.4, "rgba(255,255,255," + (0.9 - u * 0.8).toFixed(2) + ")"); }
        var ag = ctx.createLinearGradient(0, wy, 0, wy + bh); ag.addColorStop(0, "#dfe4ea"); ag.addColorStop(1, "#8793a3");
        ctx.beginPath(); ctx.moveTo(bxm - bw / 2, wy); ctx.lineTo(bxm + bw / 2, wy); ctx.lineTo(bxm + bw / 2 - 8, wy + bh); ctx.lineTo(bxm - bw / 2 + 8, wy + bh); ctx.closePath(); ctx.fillStyle = ag; ctx.fill(); ctx.strokeStyle = "rgba(15,27,45,.5)"; ctx.lineWidth = 1.6; ctx.stroke();
        S.draw.text(c, a.s, bxm, wy + bh / 2 + 1, {size: Math.max(11, 9 + bh / 4), color: P.ink, weight: 800});
        for (i = 0; i < 4; i++){ var v = (tt * 0.8 + i / 4) % 1; S.draw.dot(c, bxm - 70 * (v < .5 ? v * 2 : 0) - 0, 0, 0, "#fff"); }
        for (i = 0; i < 5; i++){ var e = (tt * 0.6 + i / 5) % 1; S.draw.dot(c, bxm + (e - 0.5) * (c.W * 0.62), wy - 12, 3, "#f4c542"); }
        S.draw.label(c, "e⁻ vers la coque", c.W - 24, wy - 12, {color: P.amber, size: 10.5, align: "right"});
      }
      ctx.restore();
      S.draw.text(c, rem > 0 ? "coque protégée" : "bloc épuisé : le fer s'oxyde", c.W / 2, sh - 10, {size: 12, color: rem > 0 ? "#0f3f63" : "#fff", weight: 800, bg: rem > 0 ? "rgba(255,255,255,.55)" : "rgba(192,50,29,.85)"});
      /* graphe de décharge */
      var ax = S.draw.axes(c, {x0: 0, x1: 10, y0: 0, y1: 100, stepX: 1, stepY: 20, xl: "ans", yl: "bloc restant (%)", t: sh + 18, b: 34});
      var cl = [P.violet, P.acc, P.amber];
      ANO.forEach(function(q, j){ var dd = dur(q); S.draw.fn(c, ax, function(x){ return Math.max(0, 100 * (1 - x / dd)); }, cl[j], j === +me.value ? 3.6 : 1.6); });
      S.draw.legend(c, ANO.map(function(q, j){ return [cl[j], q.s + " : " + S.fmt(dur(q), 1) + " ans"]; }), ax.R - 6, ax.T + 4, {align: "right"});
      S.draw.dot(c, ax.X(an.value), ax.Y(rem * 100), 6.5, P.red);
      ro.set(0, S.fmt(d, 1) + " ans"); ro.set(1, S.fmt(rem * 100, 0) + " %"); ro.set(2, rem > 0 ? "protégée" : "non protégée : corrosion du fer");
      nt.set(rem > 0 ? "Le bloc se consomme (" + a.s + " → " + a.s + (a.z > 1 ? "<sup>" + a.z + "+</sup>" : "<sup>+</sup>") + " + " + a.z + " e⁻) et protège la coque." : "Bloc épuisé après " + S.fmt(d, 1) + " ans : il faut le remplacer avant, sinon le fer s'oxyde.", rem > 0 ? "ok" : "warn");
    });
  }
});
})();
