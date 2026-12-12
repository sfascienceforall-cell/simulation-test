/* Physique 4e · chapitre 10 · Lentilles, œil et couleurs */
(function(){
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
SFA.sim({
  id:"p4-c10-banc-optique", ch:"c10", tag:"Classique",
  titre:"Banc d'optique : l'image par une lentille convergente",
  resume:"Déplace l'objet et change la focale : image réelle ou virtuelle, renversée ou droite, agrandie ou réduite.",
  but:"Glisse l'objet (flèche rouge) le long de l'axe, ou utilise les curseurs. Les trois rayons particuliers construisent l'image. Essaie de cacher la moitié de la lentille. (Échelle verticale agrandie 4,5 fois.)",
  aRetenir:"Trois rayons particuliers : parallèle à l'axe → passe par le foyer image F′ ; passant par le centre → non dévié ; passant par le foyer objet F → ressort parallèle. Relation de conjugaison : 1/f = 1/p + 1/q ; grandissement γ = −q/p. Objet au-delà de F : image réelle renversée ; entre F et la lentille : image virtuelle, droite, agrandie (loupe).",
  piege:"L'image ne se forme pas « sur la lentille » mais à la distance q. Cacher la moitié de la lentille ne coupe pas la moitié de l'image : l'image reste entière, mais moins lumineuse. Et si on retire l'écran, l'image réelle existe toujours dans l'air (on ne la voit que si on la reçoit sur un écran ou dans l'œil).",
  build:function(k,S){
    var c = PX.canvas(k, 0.62, 0.85), st = {drag:false, hint:true};
    var f = k.slider("Distance focale f", 5, 30, 1, 12, "cm");
    var p = k.slider("Distance objet – lentille p", 3, 85, 1, 30, "cm");
    var h = k.slider("Hauteur de l'objet", 1, 6, 1, 3, "cm");
    var mk = k.toggle("Cacher la moitié haute de la lentille", false);
    var ro = k.readouts(["Distance image q", "Grandissement γ", "Nature de l'image", "Vergence C = 1/f", "Luminosité de l'image"]);
    var nt = k.note("", "");
    var XR = 90, sx, sy, X, Y, cy;
    function setup(){ sx = (c.W - 20) / (2 * XR); sy = sx * 4.5; cy = c.H / 2; X = function(x){ return c.W / 2 + x * sx; }; Y = function(y){ return cy - y * sy; }; }
    c.pointer(function(type, pt){ setup(); if (type === "down"){ st.drag = Math.abs(pt.x - X(-p.value)) < 40; } if ((type === "down" || type === "drag") && st.drag){ st.hint = false; var v = Math.round(-(pt.x - c.W / 2) / sx); v = Math.max(3, Math.min(85, v)); p.set(v); k.redraw(); } if (type === "up") st.drag = false; });
    k.draw(function(){
      setup(); var P = SFA.draw.palette, F = f.value, Pp = p.value, H = h.value, ctx = c.ctx, masked = mk.value;
      var none = Math.abs(Pp - F) < 1e-9, q = none ? Infinity : F * Pp / (Pp - F), gam = none ? NaN : -q / Pp, Hi = gam * H, real = q > 0;
      var Hl = (c.H / 2 - 8) / sy;
      c.clear(); PX.bg(c, "#f4f7fb", "#e2e9f3"); ctx.save(); ctx.beginPath(); ctx.rect(0, 0, c.W, c.H); ctx.clip();
      S.draw.line(c, 0, cy, c.W, cy, "#c9d1dc", 1.5);
      for (var t = -80; t <= 80; t += 20){ S.draw.line(c, X(t), cy - 4, X(t), cy + 4, "#8a95a3", 1); if (t) P4.label(c, String(t), X(t), cy + 14, "#8a95a3"); }
      [-F, F].forEach(function(xf, i){ S.draw.dot(c, X(xf), cy, 4, P.violet); P4.label(c, i ? "F′" : "F", X(xf), cy - 12, P.violet); });
      ctx.fillStyle = "rgba(120,170,230,.28)"; ctx.strokeStyle = "#13233a"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(0), Y(Hl)); ctx.quadraticCurveTo(X(0) + 13, cy, X(0), Y(-Hl)); ctx.quadraticCurveTo(X(0) - 13, cy, X(0), Y(Hl)); ctx.closePath(); ctx.fill(); ctx.stroke();
      SFA.draw.arrow(c, X(0), Y(Hl - 2), X(0), Y(Hl), "#13233a", 3); SFA.draw.arrow(c, X(0), Y(-Hl + 2), X(0), Y(-Hl), "#13233a", 3);
      if (masked){ ctx.fillStyle = "rgba(95,107,122,.35)"; ctx.fillRect(X(0) - 6, Y(Hl), 12, cy - Y(Hl)); }
      var T = [-Pp, H], rayCol = ["rgba(180,83,9,.95)", "rgba(46,107,85,.95)", "rgba(30,63,143,.95)"];
      function seg(x1, y1, x2, y2, col, dash, w){ S.draw.line(c, X(x1), Y(y1), X(x2), Y(y2), col, w || 2, dash); }
      function ext(x1, y1, x2, y2, L){ var dx = x2 - x1, dy = y2 - y1; return [x2 + dx * L, y2 + dy * L]; }
      function lensRay(yl, col, w){
        /* rayon issu du sommet de l'objet qui traverse la lentille à la hauteur yl */
        seg(T[0], T[1], 0, yl, col, null, w);
        if (none){ var s2 = (yl - T[1]) / (0 - T[0]); seg(0, yl, XR, yl + s2 * XR, col, null, w); }
        else if (real){ var far = Math.max(1, (XR + 5) / q); seg(0, yl, q * far, yl + (Hi - yl) * far, col, null, w); }
        else { var dx = 0 - q, dy = yl - Hi; seg(0, yl, dx * 4, yl + dy * 4, col, null, w); seg(0, yl, q, Hi, col, [4, 4], 1.2); }
      }
      if (!masked){
        /* rayon 1 : parallèle puis par F' ; rayon 2 : par le centre ; rayon 3 : par F puis parallèle */
        seg(T[0], T[1], 0, H, rayCol[0]); seg(0, H, XR, H - H * XR / F, rayCol[0]);
        if (!real && !none) seg(0, H, q, Hi, rayCol[0], [4, 4], 1.2);
        var sl2 = H / (-Pp); seg(T[0], T[1], XR, sl2 * XR, rayCol[1]);
        if (!real && !none) seg(0, 0, q, Hi, rayCol[1], [4, 4], 1.2);
        if (!none){ var y3 = -H * F / (Pp - F); if (Math.abs(y3) < Hl){ seg(T[0], T[1], 0, y3, rayCol[2]); seg(0, y3, XR, y3, rayCol[2]); if (!real) seg(0, y3, q, Hi, rayCol[2], [4, 4], 1.2); } }
      } else {
        [-0.9, -0.65, -0.4, -0.15].forEach(function(r){ lensRay(r * Math.min(Hl, 14), "rgba(30,63,143,.9)", 1.8); });
        seg(T[0], T[1], 0, 0, "rgba(46,107,85,.95)");
        if (!none) seg(0, 0, real ? q * Math.max(1, (XR + 5) / q) : q * -4, real ? Hi * Math.max(1, (XR + 5) / q) : Hi * -4, "rgba(46,107,85,.95)", null);
      }
      if (!none && real && Math.abs(q) <= XR){ ctx.fillStyle = "rgba(255,255,255,.85)"; ctx.strokeStyle = "#a3adba"; ctx.lineWidth = 1.2; ctx.fillRect(X(q) - 3, Y(Hl * 0.9), 6, 2 * Hl * 0.9 * sy); ctx.strokeRect(X(q) - 3, Y(Hl * 0.9), 6, 2 * Hl * 0.9 * sy); P4.label(c, "écran", X(q), Y(Hl * 0.9) - 10, "#5f6b7a"); }
      SFA.draw.arrow(c, X(-Pp), Y(0), X(-Pp), Y(H), P.red, 4); PX.grip(c, X(-Pp), Y(H), P.red, st.hint ? "glisse l'objet" : null, 6);
      if (!none && Math.abs(q) <= XR){ if (real) SFA.draw.arrow(c, X(q), Y(0), X(q), Y(Hi), P.acc, 4); else { ctx.save(); ctx.setLineDash([5, 4]); SFA.draw.arrow(c, X(q), Y(0), X(q), Y(Hi), "rgba(30,63,143,.6)", 3); ctx.restore(); } }
      ctx.restore();
      ro.set(0, none ? "à l'infini" : (real ? S.fmt(q, 1) + " cm" : S.fmt(q, 1) + " cm (côté objet)")); ro.set(1, none ? "—" : S.fmt(gam, 2)); ro.set(3, S.fmt(100 / F, 1) + " δ");
      ro.set(2, none ? "pas d'image (rayons parallèles)" : (real ? "réelle, renversée" : "virtuelle, droite") + (Math.abs(gam) > 1.005 ? ", agrandie" : Math.abs(gam) < 0.995 ? ", réduite" : ", même taille"));
      ro.set(4, masked ? "50 %" : "100 %");
      nt.set(none ? "p = f : l'objet est au foyer, les rayons ressortent parallèles : l'image est « à l'infini »." : Math.abs(q) > XR ? "L'image est trop loin pour tenir dans le schéma (q = " + S.fmt(q, 0) + " cm)." : masked ? "Moitié de la lentille cachée : l'image est TOUJOURS complète, mais deux fois moins lumineuse (moins de rayons)." : "1/f = 1/p + 1/q : 1/" + F + " = 1/" + Pp + " + 1/" + S.fmt(q, 1) + (real ? "." : " (q négatif : image virtuelle, située du même côté que l'objet)."), "");
    });
  }
});

var EYE = {normal:{d:20.0, n:"Œil normal"}, myope:{d:21.5, n:"Œil myope (trop long)"}, hyper:{d:18.5, n:"Œil hypermétrope (trop court)"}};
SFA.sim({
  id:"p4-c10-oeil-lunettes", ch:"c10", tag:"Santé",
  titre:"L'œil et ses lunettes : myopie et hypermétropie",
  resume:"Le cristallin accommode, mais un œil trop long ou trop court ne forme pas l'image sur la rétine sans lunettes.",
  but:"Choisis un type d'œil, la distance de l'objet et la vergence des lunettes (en dioptries) : glisse aussi les lunettes vers le haut ou le bas. L'image doit se former exactement sur la rétine pour être nette : regarde le point de convergence et la lettre vue par la personne. (Échelle verticale agrandie.)",
  aRetenir:"L'œil est une lentille convergente (cristallin) qui forme l'image sur la rétine ; il accommode en augmentant sa vergence pour voir de près. Myopie : image en avant de la rétine, corrigée par une lentille DIVERGENTE (vergence négative). Hypermétropie : image en arrière, corrigée par une lentille CONVERGENTE. Vergence C = 1/f (en dioptries δ).",
  piege:"Une lentille divergente rend le faisceau plus divergent : elle recule l'image, utile pour le myope (image trop avant). Les lunettes ne « grossissent » pas l'œil : elles changent la vergence totale. (Modèle d'œil réduit simplifié : lentille unique de 50 δ au repos et rétine à 20 mm (l'œil réel fait ≈ 60 δ pour ≈ 17 mm), pupille de 6 mm.)",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.55, 0.85), st = {hint:true}, geo = {};
    var EYE = {normal:{d:20.0, n:"Œil normal"}, myope:{d:21.5, n:"Œil myope (trop long)"}, hyper:{d:18.5, n:"Œil hypermétrope (trop court)"}};
    var ty = k.seg("Œil", [["normal","Normal"],["myope","Myope"],["hyper","Hypermétrope"]], "myope");
    var ac = k.seg("Accommodation", [[8,"Jeune (8 δ)"],[1,"Presbyte (1 δ)"]], 8);
    var inf = k.toggle("Objet très lointain (∞)", true);
    var dp = k.slider("Distance de l'objet (si non lointain)", 0.1, 5, 0.05, 1, "m");
    var cc = k.slider("Lunettes : vergence C", -6, 6, 0.25, 0, "δ", function(){ st.hint = false; });
    var ro = k.readouts(["Image sur la rétine ?", "Accommodation utilisée", "Verre pour voir net à l'infini", "Plage de vision nette"]);
    var nt = k.note("", "");
    PX.drag(k, c, function(){ return geo.gx == null ? [] : [{x:geo.gx, y:geo.gy, r:16, set:function(px, py){ st.hint = false; cc.set(Math.max(-6, Math.min(6, Math.round((geo.cy - py) / 38 * 6 * 4) / 4))); }}]; });
    function blurLetter(g, ch, x, y, size, blur, col){
      var ctx = g.ctx, n = blur < 0.4 ? 1 : 12, i;
      ctx.save(); ctx.font = "800 " + size + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = col; ctx.globalAlpha = n === 1 ? 1 : 1 / Math.sqrt(n) * 0.75;
      for (i = 0; i < n; i++){ var an = i / n * 6.2832; ctx.fillText(ch, x + Math.cos(an) * blur, y + Math.sin(an) * blur); if (n > 1 && i % 3 === 0) ctx.fillText(ch, x + Math.cos(an) * blur * 0.5, y + Math.sin(an) * blur * 0.5); }
      ctx.restore();
    }
    k.draw(function(){
      var ctx = c.ctx, E = EYE[ty.value], d = E.d / 1000, Am = +ac.value, C0 = 50, Cc = cc.value, invP = inf.value ? 0 : 1 / dp.value, ph = PX.phone(c);
      var need = invP + 1 / d - C0 - Cc, a = Math.max(0, Math.min(Am, need)), Ceff = C0 + a + Cc, V = Ceff - invP;
      var sharp = Math.abs(a - need) <= 0.25, qmm = V > 1e-3 ? 1000 / V : Infinity;
      /* géométrie : x en mm depuis le cristallin, échelle sc px/mm ; échelle verticale sv exagérée */
      var sc = Math.min((c.W * (ph ? 0.5 : 0.46)) / 26, (c.H - 40) / 26), sv = Math.min(sc * 1.7, (c.H / 2 - 16) / (11.5 * 0.82)), xL = c.W - (E.d + 4.5) * sc - 16, cy = c.H / 2 + 4;
      var X = function(mm){ return xL + mm * sc; }, retX = X(E.d), pup = 3 * sv;
      geo.cy = cy;
      c.clear(); PX.bg(c, "#eef3fa", "#dfe7f2");
      /* globe oculaire */
      var ex = X((E.d - 4.5) / 2), rx = (E.d + 4.5) / 2 * sc + 2, ry = 11.5 * sv * 0.82;
      var gr = ctx.createRadialGradient(ex, cy, 4, ex, cy, rx); gr.addColorStop(0, "#fffdf5"); gr.addColorStop(1, "#f1e3d1");
      ctx.fillStyle = gr; ctx.beginPath(); ctx.ellipse(ex, cy, rx, ry, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "#8a7e72"; ctx.lineWidth = 2; ctx.stroke();
      /* rétine */
      ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 5; ctx.lineCap = "round"; ctx.beginPath(); ctx.ellipse(ex, cy, rx - 2, ry - 2, 0, -1.0, 1.0); ctx.stroke();
      S.draw.label(c, "rétine", retX + 4, cy + ry * 0.78 + 8, {color:P.red, size:PX.fs(c, 11.5), align:"center"});
      /* cornée + pupille / iris */
      ctx.fillStyle = "rgba(180,220,255,.55)"; ctx.beginPath(); ctx.ellipse(X(-3.8), cy, 5 * sc * 0.55, ry * 0.62, 0, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(60,90,130,.6)"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#6a8a5a"; ctx.fillRect(xL - 2, cy - ry * 0.72, 4, ry * 0.72 - pup); ctx.fillRect(xL - 2, cy + pup, 4, ry * 0.72 - pup);
      /* cristallin : s'épaissit avec l'accommodation */
      var lw = (1.6 + a * 0.22) * sc;
      ctx.fillStyle = "rgba(255,214,120,.85)"; ctx.strokeStyle = "#a9741a"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.ellipse(xL, cy, Math.max(3, lw), pup * 1.02, 0, 0, 6.2832); ctx.fill(); ctx.stroke();
      S.draw.label(c, "cristallin", xL, cy - ry - 8, {color:"#a9741a", size:PX.fs(c, 11.5)});
      /* lunettes */
      var xg = Math.max(34, xL - (ph ? 70 : 96)), gy = cy - 50;
      geo.gx = xg; geo.gy = gy;
      if (Math.abs(Cc) > 0.01){
        var th = 2 + Math.abs(Cc) * 1.5, hh = 38;
        ctx.fillStyle = "rgba(14,127,150,.22)"; ctx.strokeStyle = P.teal; ctx.lineWidth = 2; ctx.beginPath();
        if (Cc > 0){ ctx.moveTo(xg, cy - hh); ctx.quadraticCurveTo(xg + th * 2, cy, xg, cy + hh); ctx.quadraticCurveTo(xg - th * 2, cy, xg, cy - hh); }
        else { ctx.moveTo(xg - th, cy - hh); ctx.lineTo(xg + th, cy - hh); ctx.quadraticCurveTo(xg - th * 0.2, cy, xg + th, cy + hh); ctx.lineTo(xg - th, cy + hh); ctx.quadraticCurveTo(xg + th * 0.2, cy, xg - th, cy - hh); }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        S.draw.label(c, "lunettes " + S.fmt(Cc, 2) + " δ", xg, cy + hh + 14, {color:P.teal, size:PX.fs(c, 11.5)});
      } else S.draw.line(c, xg, cy - 38, xg, cy + 38, "rgba(14,127,150,.35)", 2, [3, 4]);
      PX.grip(c, xg, gy, P.teal, st.hint ? "glisse les lunettes" : null, 7);
      /* rayons */
      var x0 = 8, Lobj = xg - x0;
      [-1, 1].forEach(function(sg){
        var hObj = inf.value ? pup : pup * (1 + Lobj / Math.max(1, Math.min(dp.value * 1000 * sc, 1e5)) * 0.0), yStart = inf.value ? sg * pup : sg * pup * (0.25 + 0.75 * Math.min(1, 0.4 / dp.value));
        S.draw.line(c, x0, cy + yStart, xL, cy + sg * pup, P.amber, 2);
        var xEnd = isFinite(qmm) ? Math.min(c.W - 4, retX + 26, xL + qmm * sc) : retX + 20;
        var yAt = function(x){ return cy + sg * pup * (1 - (x - xL) / (isFinite(qmm) ? qmm * sc : 1e9)); };
        S.draw.line(c, xL, cy + sg * pup, xEnd, yAt(xEnd), sharp ? P.green : P.red, 2);
      });
      var fx = isFinite(qmm) ? xL + qmm * sc : null;
      if (fx != null && fx < c.W - 6) S.draw.dot(c, fx, cy, 4.5, sharp ? P.green : P.red);
      var blur = Math.min(40, Math.abs(a - need) * 6);
      if (!sharp){ ctx.fillStyle = "rgba(192,50,29,.35)"; ctx.beginPath(); ctx.ellipse(retX, cy, 3 + blur * 0.3, 3 + blur, 0, 0, 6.2832); ctx.fill(); }
      else S.draw.glow(c, retX, cy, 16, P.green, 0.8);
      S.draw.label(c, inf.value ? "objet à l'infini : rayons parallèles" : "objet à " + S.fmt(dp.value, 2) + " m : rayons divergents", x0 + 4, 14, {color:P.amber, align:"left", size:PX.fs(c, 11.5)});
      /* vue du patient */
      var bw = ph ? 62 : 74, bx = x0 + 4, by = c.H - bw - 8;
      S.draw.panel(c, bx, by, bw, bw, {fill:"#fff", stroke:sharp ? P.green : P.red, shadow:false});
      blurLetter(c, "E", bx + bw / 2, by + bw / 2 - 2, bw * 0.62, sharp ? 0 : Math.min(9, Math.abs(a - need) * 1.7 + 1), "#0f1b2d");
      S.draw.label(c, sharp ? "net" : "flou", bx + bw / 2, by - 10, {color:sharp ? P.green : P.red, size:11});
      var cinf = 1 / d - C0, far = C0 + Cc - 1 / d, near = Am + C0 + Cc - 1 / d;
      var farTxt = far > 1e-9 ? S.fmt(100 / far, 0) + " cm" : "∞", nearTxt = near > 1e-9 ? S.fmt(100 / near, 0) + " cm" : "∞";
      ro.set(0, sharp ? "NETTE" : (need < 0 ? "floue : image devant la rétine" : "floue : image derrière la rétine")); ro.set(1, S.fmt(a, 2) + " δ (max " + Am + ")"); ro.set(2, S.fmt(cinf, 2) + " δ"); ro.set(3, near < -1e-9 ? "aucune (même à l'infini, image derrière la rétine)" : near < 1e-9 ? "à l'infini seulement" : "de " + nearTxt + " à " + farTxt);
      nt.set(E.n + ". " + (sharp ? "L'image se forme sur la rétine : vision nette." : need < 0 ? "Le cristallin ne peut pas se « relâcher » davantage : trop convergent pour cet œil. Essaie une lentille divergente (C < 0)." : "Le cristallin ne peut pas accommoder assez : manque de convergence. Essaie une lentille convergente (C > 0)."), sharp ? "" : "warn");
    });
  }
});

var OBJ = [["rouge",[1,0,0]],["vert",[0,1,0]],["bleu",[0,0,1]],["jaune",[1,1,0]],["cyan",[0,1,1]],["magenta",[1,0,1]],["blanc",[1,1,1]]];
SFA.sim({
  id:"p4-c10-couleurs", ch:"c10", tag:"Couleurs",
  titre:"Mélanger les couleurs : lumières, pigments et objets éclairés",
  resume:"Trois lumières rouge, verte et bleue se superposent sur un écran noir (synthèse additive), des pigments cyan, magenta et jaune se superposent sur une feuille blanche (synthèse soustractive), un objet ne renvoie que certaines lumières.",
  but:"Choisis le mode. Lumières : règle les sources R, V, B, glisse les taches de lumière sur l'écran noir, touche une pastille R, V ou B pour allumer ou éteindre. Pigments : règle les quantités de cyan, magenta et jaune sur la feuille blanche. Objet éclairé : suis les rayons ; l'objet renvoie (pointillés) les lumières qu'il diffuse et absorbe les autres. Choisis la couleur de l'objet (ou touche-le) et la lumière qui l'éclaire. Essaie les défis.",
  aRetenir:"Lumières (additif) : rouge + vert = jaune, vert + bleu = cyan, rouge + bleu = magenta, R + V + B = blanc. Pigments et filtres (soustractif) : cyan + jaune = vert, magenta + jaune = rouge, cyan + magenta = bleu, C + M + J ≈ noir. Un objet n'a la couleur que de la lumière qu'il renvoie (diffuse).",
  piege:"Ne mélange pas les deux synthèses : le jaune est « rouge + vert » en lumière mais c'est une couleur primaire en peinture. Un objet rouge n'est pas « rouge » sous une lumière verte : il paraît noir, car il n'a aucune lumière rouge à renvoyer. (Modèle idéal : trois couleurs pures, pigments et objets parfaits ; un vrai mélange C + M + J donne plutôt un brun très foncé.)",
  build:function(k,S){
    var D = LABC, c = k.canvas(460, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(580, Math.round(w * 1.3)) : Math.round(w * 0.86); });
    function stop(){ demo.stop(); }
    var md = k.seg("Mode", [["add","Lumières (additif)"],["sub","Pigments (soustractif)"],["obj","Objet éclairé"]], "add", stop);
    var a = k.slider("Rouge (R) / Cyan (C)", 0, 100, 5, 100, "%", stop);
    var b = k.slider("Vert (V) / Magenta (M)", 0, 100, 5, 100, "%", stop);
    var d = k.slider("Bleu (B) / Jaune (J)", 0, 100, 5, 0, "%", stop);
    var ob = k.select("Couleur de l'objet (mode « Objet éclairé »)", OBJ.map(function(o){ return [o[0], o[0]]; }), "rouge", stop);
    var defi = k.select("Défi", [["0","Aucun"],["j","Obtenir du jaune en lumières"],["w","Obtenir du blanc en lumières"],["v","Obtenir du vert avec des pigments"],["k","Obtenir du noir avec des pigments"],["n","Faire paraître un objet rouge noir (mode objet)"]], "0", stop);
    var demo = D.demo(k, function(){ st.di = -1; st.dt = 99; });
    var ro = k.readouts(["Résultat au centre"]);
    var nt = k.note("", "");
    var st = {T:0, di:-1, dt:99, from:null, to:null, drag:null, pos:[[0.5, 0.37], [0.38, 0.62], [0.62, 0.62]], hint:true}, G = null;
    var SEQ = [["add", 100, 100, 0], ["add", 100, 100, 100], ["add", 0, 100, 100], ["add", 100, 0, 100], ["sub", 100, 0, 100], ["sub", 100, 100, 100], ["sub", 0, 100, 100], ["obj", 100, 100, 100, "rouge"], ["obj", 0, 100, 0, "rouge"], ["obj", 100, 100, 0, "vert"]];
    var PURE = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], PIG = [[0, 1, 1], [1, 0, 1], [1, 1, 0]];
    function NAME(v){ var q = v.map(function(x){ return x > 0.9 ? 1 : x < 0.1 ? 0 : -1; });
      if (q.indexOf(-1) < 0) return ["noir", "rouge", "vert", "jaune", "bleu", "magenta", "cyan", "blanc"][q[0] + 2 * q[1] + 4 * q[2]];
      if (Math.abs(v[0] - v[1]) < 0.06 && Math.abs(v[1] - v[2]) < 0.06) return "gris";
      return "nuance intermédiaire"; }
    function FEM(n){ return {blanc:"blanche", vert:"verte", bleu:"bleue", gris:"grise", noir:"noire", "nuance intermédiaire":"mélangée"}[n] || n; }
    function objCol(){ return OBJ.filter(function(q){ return q[0] === ob.value; })[0][1]; }
    function resOf(){ var A = a.value / 100, B = b.value / 100, Dd = d.value / 100, m = md.value;
      if (m === "add") return [A, B, Dd]; if (m === "sub") return [1 - A, 1 - B, 1 - Dd];
      var o = objCol(); return [A * o[0], B * o[1], Dd * o[2]]; }
    c.pointer(function(type, p){
      if (!G) return;
      if (type === "move"){ var hit = G.hit(p); c.cv.style.cursor = hit ? (hit.k === "disk" ? "grab" : "pointer") : "default"; return; }
      if (type === "down"){ var h = G.hit(p); if (!h) return; demo.stop(); st.hint = false;
        if (h.k === "src"){ var sl = [a, b, d][h.i]; sl.set(sl.value > 0 ? 0 : 100); k.redraw(); }
        else if (h.k === "obj"){ var ix = OBJ.map(function(o){ return o[0]; }).indexOf(ob.value); ob.set(OBJ[(ix + 1) % OBJ.length][0]); k.redraw(); }
        else st.drag = h; return; }
      if (type === "drag" && st.drag && st.drag.k === "disk"){ st.pos[st.drag.i] = [D.clamp((p.x - G.px) / G.pw, 0.15, 0.85), D.clamp((p.y - G.py) / G.ph, 0.18, 0.82)]; render(); }
      if (type === "up") st.drag = null;
    });
    /* étiquette d'une zone de recouvrement, si elle existe vraiment */
    function inside(x, y, g){ return Math.hypot(x - g[0], y - g[1]) < g[2]; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, m = md.value, A = a.value / 100, B = b.value / 100, Dd = d.value / 100, amt = [A, B, Dd], res = resOf(), i;
      var ch = mob ? 64 : 60, top = 10 + ch + 10, px = 14, pw = W - 28, py = top + (mob ? 34 : 34), ph = H - py - (mob ? 30 : 28);
      G = {px:px, py:py, pw:pw, ph:ph, src:[], disk:[], obj:null, hit:function(p){ var j;
        for (j = 0; j < this.src.length; j++) if (Math.hypot(p.x - this.src[j][0], p.y - this.src[j][1]) < 18) return {k:"src", i:j};
        if (this.obj && Math.hypot(p.x - this.obj[0], p.y - this.obj[1]) < this.obj[2] + 8) return {k:"obj"};
        for (j = this.disk.length - 1; j >= 0; j--) if (Math.hypot(p.x - this.disk[j][0], p.y - this.disk[j][1]) < this.disk[j][2] * 0.85) return {k:"disk", i:j};
        return null; }};
      c.clear(); D.paper(ctx, W, H);
      /* pastilles R V B (ou C M J) au-dessus de la zone : touche pour allumer ou éteindre */
      var lab3 = m === "sub" ? ["C", "M", "J"] : ["R", "V", "B"], colS = m === "sub" ? ["#00a3d1", "#d4148a", "#e8c400"] : ["#e0281e", "#1f9e3a", "#2457d6"];
      var srcY = top + 14;
      lab3.forEach(function(t, j){ var x = W / 2 - 12 + (j - 1) * 76, on = amt[j] > 0.01;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = on ? colS[j] : "#ffffff"; ctx.beginPath(); ctx.arc(x, srcY, 14, 0, 6.2832); ctx.fill(); ctx.restore();
        ctx.strokeStyle = colS[j]; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, srcY, 14, 0, 6.2832); ctx.stroke();
        D.T(ctx, t, x, srcY + 0.5, {s:13, w:800, c:on ? "#ffffff" : colS[j]}); D.T(ctx, Math.round(amt[j] * 100) + " %", x + 20, srcY, {s:11, w:700, c:D.MUT, a:"left"});
        G.src.push([x, srcY]); });
      if (m === "add" || m === "sub"){
        /* l'écran (noir) ou la feuille (blanche) ; en studio, couleurs physiques posées telles quelles (sans traduction de nuit) */
        var raw0 = ctx._raw, dkS = D.dk(ctx); if (dkS) ctx._raw = true;
        ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; D.rr(ctx, px, py, pw, ph, 10); ctx.fillStyle = m === "add" ? "#11151c" : "#fdfcf8"; ctx.fill(); ctx.restore();
        if (dkS){ D.rr(ctx, px + 0.5, py + 0.5, pw - 1, ph - 1, 10); ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); }
        ctx.save(); D.rr(ctx, px, py, pw, ph, 10); ctx.clip();
        var R = Math.min(pw, ph) * 0.27;
        ctx.globalCompositeOperation = m === "add" ? "lighter" : "multiply";
        st.pos.forEach(function(q, j){ var dx = px + q[0] * pw, dy = py + q[1] * ph; G.disk.push([dx, dy, R]);
          var v = m === "add" ? PURE[j].map(function(x){ return x * amt[j]; }) : PIG[j].map(function(x){ return 1 - (1 - x) * amt[j]; });
          if (m === "add" && amt[j] < 0.01) return;
          ctx.fillStyle = D.rad(ctx, dx, dy, R - 2.5, R, [[0, D.rgb(v)], [1, m === "add" ? "rgba(0,0,0,1)" : "rgba(255,255,255,1)"]]); ctx.beginPath(); ctx.arc(dx, dy, R, 0, 6.2832); ctx.fill(); });
        ctx.restore();
        /* contour des taches éteintes */
        G.disk.forEach(function(g, j){ if (amt[j] < 0.01){ ctx.save(); ctx.setLineDash([5, 5]); ctx.strokeStyle = m === "add" ? "rgba(220,226,235,.35)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(g[0], g[1], g[2], 0, 6.2832); ctx.stroke(); ctx.restore(); } });
        /* noms des zones : chaque couleur seule, puis les recouvrements réels */
        var gc = [0, 0]; G.disk.forEach(function(g){ gc[0] += g[0] / 3; gc[1] += g[1] / 3; });
        function zoneCol(x, y){ var v = m === "add" ? [0, 0, 0] : [1, 1, 1]; G.disk.forEach(function(g, j){ if (!inside(x, y, g)) return; if (m === "add") for (var q = 0; q < 3; q++) v[q] += PURE[j][q] * amt[j]; else for (var r = 0; r < 3; r++) v[r] *= 1 - (1 - PIG[j][r]) * amt[j]; }); return v.map(function(x){ return Math.min(1, x); }); }
        var spots = [];
        G.disk.forEach(function(g){ var ux = g[0] - gc[0], uy = g[1] - gc[1], ul = Math.hypot(ux, uy) || 1; spots.push([g[0] + ux / ul * g[2] * 0.55, g[1] + uy / ul * g[2] * 0.55]); });
        [[0, 1], [1, 2], [0, 2]].forEach(function(pr){ var g1 = G.disk[pr[0]], g2 = G.disk[pr[1]], mx = (g1[0] + g2[0]) / 2, my = (g1[1] + g2[1]) / 2, ux = mx - gc[0], uy = my - gc[1], ul = Math.hypot(ux, uy) || 1; spots.push([mx + ux / ul * R * 0.28, my + uy / ul * R * 0.28]); });
        spots.push(gc);
        var need = [[0], [1], [2], [0, 1], [1, 2], [0, 2], [0, 1, 2]], used = {};
        spots.forEach(function(sp, si){ if (need[si].some(function(j){ return amt[j] < 0.05; })) return; var nIn = G.disk.filter(function(g){ return inside(sp[0], sp[1], g); }).length; if (!nIn) return; var v = zoneCol(sp[0], sp[1]), nm = NAME(v); if (nm === "nuance intermédiaire") return;
          if (m === "add" && nm === "noir") return; if (m === "sub" && nm === "blanc") return; if (used[nm]) return; used[nm] = 1;
          var lum = 0.3 * v[0] + 0.59 * v[1] + 0.11 * v[2]; D.T(ctx, nm, sp[0], sp[1], lum > 0.5 ? {s:12, w:800, c:"#0f1b2d"} : {s:12, w:800, c:"#ffffff", halo:"rgba(0,0,0,.35)", hw:3}); });
        ctx._raw = raw0;
        D.T(ctx, m === "add" ? "écran dans le noir" : "feuille blanche éclairée en lumière blanche", px + 10, py + ph + 13, {s:11, w:700, c:D.MUT, a:"left"});
      } else {
        /* objet éclairé : rayons incidents (traits pleins) et lumière renvoyée (pointillés) vers l'œil */
        var oc = objCol(), ox = px + pw * 0.52, oy = py + ph * 0.6, orad = Math.min(pw * 0.2, ph * 0.21), ex = px + pw - 30, ey = py + ph * 0.16;
        var see = [A * oc[0], B * oc[1], Dd * oc[2]];
        /* lampes à gauche */
        var lampX = px + 28;
        [0, 1, 2].forEach(function(j){ var ly = py + ph * (0.14 + j * 0.16), on = amt[j] > 0.01, col = colS[j];
          D.box(ctx, lampX - 22, ly - 14, 38, 28, on ? "#e9edf2" : "#f4f6f8", 6); ctx.fillStyle = on ? col : "#c8cfd8"; D.rr(ctx, lampX + 11, ly - 11, 6, 22, 2); ctx.fill(); D.T(ctx, lab3[j], lampX - 4, ly + 0.5, {s:13, w:800, c:on ? col : "#9aa4b2"});
          if (!on) return;
          var tx = ox - orad * 0.72, ty = oy - orad * 0.55 + (j - 1) * orad * 0.35, ph2 = (st.T * 0.6 + j * 0.3) % 1;
          ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * amt[j]; D.arrow(ctx, lampX + 18, ly, tx, ty, col, 2.8, 11); ctx.restore();
          var qx = lampX + 18 + (tx - lampX - 18) * ph2, qy = ly + (ty - ly) * ph2; D.glow(ctx, qx, qy, 7, col, 0.8);
          if (oc[j] > 0.5){ var rx = ex - 10, ry = ey + (j - 1) * 8, ph3 = (st.T * 0.6 + j * 0.3 + 0.5) % 1; ctx.save(); ctx.globalAlpha = 0.35 + 0.65 * amt[j]; D.arrow(ctx, tx + 4, ty, rx, ry, col, 2.6, 10, [8, 5]); ctx.restore(); D.glow(ctx, tx + (rx - tx) * ph3, ty + (ry - ty) * ph3, 6, col, 0.7); }
          else { ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(tx - 4, ty - 4); ctx.lineTo(tx + 4, ty + 4); ctx.moveTo(tx + 4, ty - 4); ctx.lineTo(tx - 4, ty + 4); ctx.stroke(); }
        });
        /* l'objet : sa couleur = lumière reçue × ce qu'il renvoie */
        D.shadow(ctx, ox + 5, oy + orad * 1.05, orad * 1.1, orad * 0.22, 0.3);
        var base = see.map(function(x){ return 0.05 + 0.85 * x; }), raw1 = ctx._raw; if (D.dk(ctx)) ctx._raw = true;   /* couleur physique de l'objet : telle quelle en studio */
        ctx.fillStyle = D.rad(ctx, ox - orad * 0.35, oy - orad * 0.4, orad * 0.05, orad * 1.05, [[0, D.rgb(base.map(function(x){ return x + 0.18; }))], [0.4, D.rgb(base)], [1, D.rgb(base.map(function(x){ return x * 0.45; }))]]);
        ctx.beginPath(); ctx.arc(ox, oy, orad, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); ctx._raw = raw1;
        G.obj = [ox, oy, orad];
        D.T(ctx, "objet " + ob.value, ox, oy + orad + 16, {s:12, w:800, c:D.INK});
        D.T(ctx, "(couleur en lumière blanche)", ox, oy + orad + 31, {s:11, w:600, c:D.MUT});
        /* œil */
        ctx.save(); ctx.translate(ex, ey); ctx.rotate(Math.atan2(oy - ey, ox - ex)); ctx.fillStyle = "#fff"; ctx.strokeStyle = D.INK; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-13, 0); ctx.quadraticCurveTo(0, -11, 13, 0); ctx.quadraticCurveTo(0, 11, -13, 0); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(-4, 0, 4.5, 0, 6.2832); ctx.fill(); ctx.restore();
        D.T(ctx, "œil", ex, ey - 20, {s:12, w:800, c:D.INK});
        /* légende des tracés */
        var ly2 = py + ph + 12; D.line(ctx, [[px + 4, ly2], [px + 24, ly2]], D.INK, 2.2); var w1 = D.T(ctx, "lumière reçue", px + 29, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        D.line(ctx, [[px + 44 + w1, ly2], [px + 64 + w1, ly2]], D.INK, 2.2, [6, 4]); var w2 = D.T(ctx, "renvoyée (diffusée)", px + 69 + w1, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        if (!mob) D.T(ctx, "× absorbée", px + 90 + w1 + w2, ly2, {s:11, w:700, c:D.MUT, a:"left"});
        if (st.hint && !demo.on) D.tag(ctx, "touche l'objet : autre couleur", ox, py + 12, {s:12, c:D.MUT});
      }
      /* carte : la couleur obtenue, en grand */
      var nm = NAME(res), parts = m === "add" ? ["rouge", "vert", "bleu"].filter(function(t, j){ return amt[j] > 0.05; }) : m === "sub" ? ["cyan", "magenta", "jaune"].filter(function(t, j){ return amt[j] > 0.05; }) : null;
      var sub2 = m === "obj" ? (A + B + Dd < 0.03 ? "objet " + ob.value + " dans le noir" : "objet " + ob.value + " sous lumière " + FEM(NAME([A, B, Dd]))) : (parts.length ? parts.join(" + ") : (m === "add" ? "sources éteintes" : "feuille blanche")) + (m === "sub" ? " (pigments)" : " (lumières)");
      D.card(ctx, 10, 10, W - 20, ch);
      var sw = 38, raw2 = ctx._raw; if (D.dk(ctx)) ctx._raw = true;   /* pastille : la couleur obtenue, telle quelle en studio */
      ctx.beginPath(); ctx.arc(22 + sw / 2, 10 + ch / 2, sw / 2, 0, 6.2832); ctx.fillStyle = D.rgb(res); ctx.fill(); ctx._raw = raw2; ctx.strokeStyle = "#9aa4b2"; ctx.lineWidth = 1; ctx.stroke();
      D.T(ctx, (m === "obj" ? "on voit : " : "") + nm, 22 + sw + 12, 10 + ch * 0.38, {s:mob ? 20 : 22, w:800, a:"left"});
      D.T(ctx, sub2, 22 + sw + 12, 10 + ch * 0.74, {s:12, w:600, a:"left", c:D.MUT});
      if (!mob) D.T(ctx, m === "add" ? "synthèse additive" : m === "sub" ? "synthèse soustractive" : "lumière diffusée", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:m === "add" ? D.BLUE : m === "sub" ? "#a3206e" : D.GREEN});
      if (st.hint && !demo.on && m !== "obj") D.tag(ctx, m === "sub" ? "glisse les taches de pigment" : "glisse les taches · touche R, V ou B", W / 2, py + ph - 14, {s:12, c:D.MUT});
      ro.set(0, '<span style="display:inline-block;width:18px;height:18px;vertical-align:middle;border:1px solid #8a95a3;background:' + D.rgb(res) + '"></span> ' + nm + '<br><span style="font-size:12px;font-weight:600;color:#5f6b7a">' + (m === "add" ? "lumière" : "lumière renvoyée") + " : R " + Math.round(res[0] * 100) + " % · V " + Math.round(res[1] * 100) + " % · B " + Math.round(res[2] * 100) + " %</span>");
      var df = defi.value, msg = "", ok = false;
      if (df === "j"){ ok = m === "add" && A > 0.95 && B > 0.95 && Dd < 0.05; msg = "Défi jaune (lumières) : il faut R et V à fond, B à 0. " + (ok ? "Réussi !" : "Pas encore. Passe en mode additif."); }
      else if (df === "w"){ ok = m === "add" && A > 0.95 && B > 0.95 && Dd > 0.95; msg = "Défi blanc (lumières) : R + V + B à fond. " + (ok ? "Réussi !" : "Pas encore."); }
      else if (df === "v"){ ok = m === "sub" && A > 0.95 && B < 0.05 && Dd > 0.95; msg = "Défi vert (pigments) : cyan + jaune, sans magenta. " + (ok ? "Réussi !" : "Pas encore. Passe en mode soustractif."); }
      else if (df === "k"){ ok = m === "sub" && A > 0.95 && B > 0.95 && Dd > 0.95; msg = "Défi noir (pigments) : C + M + J à fond. " + (ok ? "Réussi ! (en vrai on obtient plutôt un brun foncé : les pigments ne sont pas idéaux)" : "Pas encore."); }
      else if (df === "n"){ ok = m === "obj" && ob.value === "rouge" && A < 0.05 && (B > 0.5 || Dd > 0.5); msg = "Défi : objet rouge qui paraît noir : éclaire-le sans lumière rouge (R = 0), avec du vert ou du bleu. " + (ok ? "Réussi !" : "Pas encore."); }
      else msg = m === "add" ? "Lumières : plus on ajoute de lumière, plus c'est clair. Les trois à fond donnent du blanc." : m === "sub" ? "Pigments : chaque couche absorbe une partie de la lumière blanche. Plus on en ajoute, plus c'est sombre." : "Un objet renvoie seulement les couleurs qu'il contient : couleur vue = lumière reçue × couleur de l'objet.";
      nt.set(msg, df !== "0" && !ok ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt;
        if (st.dt > 3.4){ st.dt = 0; st.di = (st.di + 1) % SEQ.length; var q = SEQ[st.di]; st.from = [a.value, b.value, d.value]; if (md.value !== q[0]){ md.set(q[0]); st.from = q.slice(1, 4); } if (q[4]) ob.set(q[4]); st.to = q.slice(1, 4); }
        if (st.to){ var u = D.ease(st.dt / 0.8); a.set(Math.round(D.lerp(st.from[0], st.to[0], u))); b.set(Math.round(D.lerp(st.from[1], st.to[1], u))); d.set(Math.round(D.lerp(st.from[2], st.to[2], u))); }
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c10-sthenope-lentille", ch:"c10", tag:"Comparaison",
  titre:"Sténopé ou lentille : netteté et lumière",
  resume:"Un trou d'épingle est net mais sombre ; une lentille est lumineuse mais n'est nette qu'à la bonne distance.",
  but:"Règle le diamètre du sténopé, l'ouverture de la lentille (f = 50 mm) et la distance de mise au point, puis déplace l'objet (curseur ou clic sur le graphique). Compare les deux images obtenues sur le capteur.",
  aRetenir:"Sténopé : un point de l'objet donne une tache de diamètre ≈ celui du trou, à toute distance (netteté partout, mais très peu de lumière). Lentille : un point donne un point sur le capteur, mais seulement pour la distance de mise au point ; ailleurs, tache de flou. Plus l'ouverture est grande, plus il y a de lumière et moins la profondeur de champ est grande.",
  piege:"Un grand trou de sténopé donne une image floue, pas plus lumineuse « utilement ». Et une lentille grande ouverte n'est nette que dans une plage étroite de distances (faible profondeur de champ). (Optique géométrique : la diffraction est négligée.)",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.5, 0.72), g1 = PX.canvas(k, 0.48, 0.66), f = 50, A0 = {};
    var A = k.slider("Ouverture de la lentille", 2, 25, 1, 12, "mm");
    var a = k.slider("Diamètre du sténopé", 0.1, 3, 0.1, 1, "mm");
    var p0 = k.slider("Mise au point de la lentille", 0.5, 10, 0.5, 2, "m");
    var po = k.slider("Distance de l'objet", 0.3, 10, 0.1, 5, "m");
    var ro = k.readouts(["Flou du sténopé", "Flou de la lentille", "Lumière lentille / sténopé", "Lentille nette (< 0,15 mm) de… à…"]);
    var nt = k.note("", "");
    g1.pointer(function(type, p){ if (type === "up" || type === "move" || !A0.ax) return; po.set(Math.max(0.3, Math.min(10, Math.round(A0.ax.ix(p.x) * 10) / 10))); k.redraw(); });
    var hasF = (function(){ try { return "filter" in document.createElement("canvas").getContext("2d"); } catch (e){ return false; } })();
    var off = document.createElement("canvas");
    function pattern(w, h){
      off.width = w; off.height = h; var o = off.getContext("2d");
      o.fillStyle = "#101826"; o.fillRect(0, 0, w, h);
      o.fillStyle = "#ffe9a8"; o.font = "800 " + Math.round(h * 0.42) + "px Mulish, Arial, sans-serif"; o.textAlign = "center"; o.textBaseline = "middle"; o.fillText("SFA", w / 2, h * 0.38);
      o.fillStyle = "#e0562f"; o.fillRect(w * 0.12, h * 0.68, w * 0.18, h * 0.08); o.fillStyle = "#3ec28f"; o.fillRect(w * 0.41, h * 0.68, w * 0.18, h * 0.08); o.fillStyle = "#5aa0ff"; o.fillRect(w * 0.70, h * 0.68, w * 0.18, h * 0.08);
      o.strokeStyle = "#cfd8e6"; o.lineWidth = 1.5; for (var i = 0; i < 9; i++){ o.beginPath(); o.moveTo(w * (0.12 + i * 0.095), h * 0.84); o.lineTo(w * (0.12 + i * 0.095), h * (i % 2 ? 0.9 : 0.94)); o.stroke(); }
    }
    function blurImg(x, y, w, h, sigma, bright){
      var ctx = c.ctx; ctx.save(); ctx.beginPath(); PX.rr(ctx, x, y, w, h, 8); ctx.clip();
      ctx.fillStyle = "#0b111c"; ctx.fillRect(x, y, w, h);
      pattern(Math.round(w), Math.round(h)); ctx.globalAlpha = bright;
      if (hasF){ ctx.filter = "blur(" + sigma.toFixed(2) + "px)"; ctx.drawImage(off, x, y, w, h); ctx.filter = "none"; }
      else { var n = sigma < 0.6 ? 1 : 12; for (var i = 0; i < n; i++){ var an = i / n * 6.2832; ctx.globalAlpha = bright / (n > 1 ? n / 2.2 : 1); ctx.drawImage(off, x + Math.cos(an) * sigma * 1.5, y + Math.sin(an) * sigma * 1.5, w, h); } }
      ctx.restore(); ctx.save(); ctx.strokeStyle = "#13233a"; ctx.lineWidth = 3; PX.rr(ctx, x, y, w, h, 8); ctx.stroke(); ctx.restore();
    }
    k.draw(function(){
      var d = 1 / (1 / f - 1 / (p0.value * 1000)), Ap = A.value, ap = a.value;
      var lens = function(pm){ var q = 1 / (1 / f - 1 / (pm * 1000)); return Ap * Math.abs(d - q) / q; };
      var pin = function(pm){ return ap * (1 + d / (pm * 1000)); };
      var bp = pin(po.value), bl = lens(po.value), ph = PX.phone(c), pw = (c.W - 36) / 2, phh = Math.min(c.H - 66, pw * 0.72), pxmm = pw / 9;
      c.clear(); PX.bg(c, "#f4f6fa", "#e6ebf3");
      var rel = Math.pow(ap / Ap, 2), brP = Math.min(1, 0.2 + 0.8 * Math.pow(Math.min(1, rel), 0.3));
      [[12, "Sténopé", bp, brP, P.red, "lumière : × " + S.fmt(Math.min(1, rel), 3).replace(/0+$/, "")], [24 + pw, "Lentille", bl, 1, P.acc, "lumière : × 1"]].forEach(function(q, j){
        var x = j ? 24 + pw : 12;
        blurImg(x, 28, pw, phh, q[2] * pxmm / 2.4, q[3]);
        S.draw.label(c, q[1], x + pw / 2, 14, {color:q[4], size:PX.fs(c, 12.5)});
        var sharp = q[2] <= 0.15;
        S.draw.label(c, "tache " + S.fmt(q[2], 2) + " mm : " + (sharp ? "net" : q[2] < 0.5 ? "un peu flou" : "flou"), x + pw / 2, 28 + phh + 16, {color:sharp ? P.green : P.red, size:PX.fs(c, 11)});
        S.draw.label(c, q[5], x + pw / 2, 28 + phh + 36, {color:q[4], size:PX.fs(c, 11)});
      });
      var ymax = Math.max(1.6 * ap, 1);
      g1.clear(); var ax = S.draw.axes(g1, {x0:0.3, x1:10, y0:0, y1:ymax, xl:"distance de l'objet (m)", yl:"flou (mm)", stepX:1}); A0.ax = ax;
      S.draw.fn(g1, ax, pin, P.red, 3); S.draw.fn(g1, ax, lens, P.acc, 3);
      S.draw.line(g1, ax.L, ax.Y(0.15), ax.R, ax.Y(0.15), P.green, 1.5, [5, 4]); S.draw.label(g1, "0,15 mm : net", ax.X(3.4), ax.Y(0.15) - 12, {color:P.green, align:"left", size:11});
      S.draw.label(g1, "sténopé", ax.X(9.8), ax.Y(pin(9.8)) - 12, {color:P.red, align:"right", size:11.5}); S.draw.label(g1, "lentille", ax.X(0.9), ax.Y(Math.min(ymax * 0.9, lens(0.9))) + 14, {color:P.acc, align:"left", size:11.5});
      S.draw.line(g1, ax.X(po.value), ax.B, ax.X(po.value), ax.T, "#b8c0cc", 1.2, [3, 3]); S.draw.dot(g1, ax.X(po.value), ax.Y(Math.min(ymax, bp)), 5.5, P.red); S.draw.dot(g1, ax.X(po.value), ax.Y(Math.min(ymax, bl)), 5.5, P.acc);
      S.draw.line(g1, ax.X(p0.value), ax.B, ax.X(p0.value), ax.B - 12, P.acc, 3); S.draw.label(g1, "mise au point", ax.X(p0.value), ax.B - 24, {color:P.acc, size:10.5});
      var lo = null, hi = null; for (var pm = 0.3; pm <= 10.001; pm += 0.05){ if (lens(pm) <= 0.15){ if (lo === null) lo = pm; hi = pm; } }
      ro.set(0, S.fmt(bp, 2) + " mm"); ro.set(1, S.fmt(bl, 2) + " mm"); ro.set(2, "× " + S.fmt(Math.pow(Ap / ap, 2), 0)); ro.set(3, lo === null ? "nulle part" : S.fmt(lo, 1) + " m à " + (hi >= 9.95 ? "∞" : S.fmt(hi, 1) + " m"));
      nt.set("Objet à " + S.fmt(po.value, 1) + " m : sténopé → tache de " + S.fmt(bp, 2) + " mm ; lentille → tache de " + S.fmt(bl, 2) + " mm. La lentille capte " + S.fmt(Math.pow(Ap / ap, 2), 0) + " fois plus de lumière que ce sténopé." + (rel < 0.5 ? " (Image du sténopé éclaircie sur l'écran pour rester visible.)" : ""), "");
    });
  }
});
})();
