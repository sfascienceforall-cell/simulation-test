/* Chapitre 2 · Équilibre statique et première loi de Newton */
/* ---- aides du lot F (13/12/2026) ---- */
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
/* PLF : petites aides du lot refonte-phys-f (forces, plans inclinés ; style « schéma 2D » et « labo épuré », 13/12/2026) ;
   elles s'appuient sur LABC ; même bloc dans chaque fichier, le premier chargé sert */
window.PLF = window.PLF || (function(){
  var D = window.LABC, X = {};
  X.g = 9.8;
  /* couleurs des forces, les mêmes dans les six simulations : P rouge, N bleu, frottement orange, traction violet, ΣF vert, vitesse bleu-vert */
  X.C = {P:"#c8372d", N:"#1a5fa8", f:"#d9771e", F:"#6d3fc0", S:"#0f7a5c", v:"#0e7490", ink:"#13233a", mut:"#5f6b7a", wedge:"#e3e8ef", wedgeEdge:"#8793a3"};
  /* nombre à d décimales fixes, virgule, signe − ; jamais « −0,0 » */
  X.fx = function(x, d){ d = d || 0; if (!isFinite(x)) return "—"; var s = Math.abs(x).toFixed(d), neg = x < 0 && +s !== 0; return (neg ? "−" : "") + s.replace(".", ","); };
  /* canevas avec palette de nuit (studio) ; hauteur = fd × largeur (ordinateur) ou fm × largeur (téléphone, largeur < 460 px) */
  X.canvas = function(k, fd, fm, map){ var c = k.canvas(400, {studio:true}); if (map) SFA.studioDark(c, map); D.adapt(c, function(w){ return Math.round(w * (w < 460 ? fm : fd)); }); return c; };
  /* flèche de force avec liseré clair (lisible sur un objet) ; lab = lettre posée près de la pointe, côté o.side (+1 / −1) */
  X.force = function(ctx, x0, y0, x1, y1, col, lab, o){
    o = o || {}; var L = Math.hypot(x1 - x0, y1 - y0); if (!(L >= 2)) return null;
    var w = o.w || 3.4, hs = o.hs || 11;
    if (o.halo !== false) D.arrow(ctx, x0, y0, x1, y1, "rgba(255,255,255,.92)", w + 3.5, hs + 2.5);
    D.arrow(ctx, x0, y0, x1, y1, col, w, hs, o.dash);
    if (!lab) return null;
    var ux = (x1 - x0) / L, uy = (y1 - y0) / L, sd = o.side || 0, gap = o.gap == null ? 12 : o.gap;
    var lx = x1 + ux * gap - uy * sd * (o.perp || 12), ly = y1 + uy * gap + ux * sd * (o.perp || 12);
    if (o.at != null){ lx = x0 + (x1 - x0) * o.at - uy * sd * (o.perp || 14); ly = y0 + (y1 - y0) * o.at + ux * sd * (o.perp || 14); }
    D.T(ctx, lab, lx, ly, {s:o.s || 14, w:800, c:col, halo:"#ffffff", hw:4});
    return [lx, ly];
  };
  /* lettre d'une force posée le long de la flèche (fraction at), décalée de perp px du côté side */
  X.label = function(ctx, x0, y0, x1, y1, col, lab, at, side, perp, size){ var L = Math.hypot(x1 - x0, y1 - y0); if (!(L >= 2)) return; var ux = (x1 - x0) / L, uy = (y1 - y0) / L;
    D.T(ctx, lab, x0 + (x1 - x0) * at - uy * side * perp, y0 + (y1 - y0) * at + ux * side * perp, {s:size || 14, w:800, c:col, halo:"#ffffff", hw:4}); };
  /* place libre pour une étiquette de largeur tw dans la bande [y0, y1] : segs = [[x0, y0, x1, y1], …] et boîtes [[xa, xb]] à éviter ;
     renvoie le bord gauche le plus proche de xPref (à droite d'abord), entre xmin et xmax */
  X.freeX = function(segs, boxes, y0, y1, xPref, tw, xmin, xmax, pad){
    pad = pad == null ? 12 : pad; var iv = (boxes || []).slice();
    segs.forEach(function(q){ var ya = Math.min(q[1], q[3]), yb = Math.max(q[1], q[3]); if (yb < y0 || ya > y1) return;
      function xat(y){ return Math.abs(q[3] - q[1]) < 1e-6 ? q[0] : q[0] + (q[2] - q[0]) * (y - q[1]) / (q[3] - q[1]); }
      var a = Math.abs(q[3] - q[1]) < 1e-6 ? Math.min(q[0], q[2]) : xat(Math.max(ya, y0)), b = Math.abs(q[3] - q[1]) < 1e-6 ? Math.max(q[0], q[2]) : xat(Math.min(yb, y1));
      iv.push([Math.min(a, b) - pad, Math.max(a, b) + pad]); });
    function ok(x){ if (x < xmin || x + tw > xmax) return false; for (var i = 0; i < iv.length; i++) if (x < iv[i][1] && x + tw > iv[i][0]) return false; return true; }
    if (ok(xPref)) return xPref;
    var cand = []; iv.forEach(function(v){ cand.push(v[1], v[0] - tw); }); cand.push(xmin, xmax - tw);
    cand = cand.filter(ok).sort(function(a, b){ return Math.abs(a - xPref) - Math.abs(b - xPref); });
    return cand.length ? cand[0] : null;   /* aucune place libre : à l'appelant de choisir une autre bande */
  };
  /* bloc ombré (centre cx, cy ; tourné de ang, en radians, sens du canevas) */
  X.block = function(ctx, cx, cy, w, h, ang, col, o){
    o = o || {}; ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang || 0);
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    D.rr(ctx, -w / 2, -h / 2, w, h, o.r == null ? 5 : o.r); ctx.fillStyle = D.lin(ctx, 0, -h / 2, 0, h / 2, [[0, D.shade(col, 0.28)], [1, D.shade(col, -0.18)]]); ctx.fill(); ctx.restore();
    D.rr(ctx, -w / 2 + 0.5, -h / 2 + 0.5, w - 1, h - 1, o.r == null ? 5 : o.r); ctx.strokeStyle = D.shade(col, -0.35); ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.28)"; D.rr(ctx, -w / 2 + 4, -h / 2 + 3, w - 8, Math.min(5, h * 0.18), 2); ctx.fill();
    if (o.label) D.T(ctx, o.label, 0, 1, {s:o.ls || 13, w:800, c:"#ffffff"});
    ctx.restore();
  };
  /* sol hachuré (trait épais, hachures en dessous) ; off fait défiler les hachures */
  X.ground = function(ctx, x0, x1, y, off, col){
    var o = ((off || 0) % 14 + 14) % 14; ctx.save(); ctx.strokeStyle = col || "#2b3646"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
    ctx.beginPath(); ctx.rect(x0, y, x1 - x0, 12); ctx.clip(); ctx.lineWidth = 1.3; ctx.beginPath(); for (var x = x0 - o; x < x1 + 14; x += 14){ ctx.moveTo(x, y); ctx.lineTo(x - 10, y + 10); } ctx.stroke(); ctx.restore();
  };
  /* arc d'angle (angles du canevas, en radians) */
  X.arc = function(ctx, x, y, r, a0, a1, col, w){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 1.8; ctx.beginPath(); ctx.arc(x, y, r, Math.min(a0, a1), Math.max(a0, a1)); ctx.stroke(); ctx.restore(); };
  /* poignées à attraper : list() renvoie [{x, y, r, cur, set(p), end()}] ; onGrab() est appelé à la prise */
  X.drag = function(c, list, onGrab){
    var act = null;
    function hit(p){ var L = list() || [], best = null, bd = 1e9; L.forEach(function(h){ var d = Math.hypot(p.x - h.x, p.y - h.y); if (d <= (h.r || 24) && d < bd){ bd = d; best = h; } }); return best; }
    c.pointer(function(type, p){
      if (type === "move"){ var h = hit(p); c.cv.style.cursor = h ? (h.cur || "grab") : "default"; return; }
      if (type === "down"){ act = hit(p); if (act){ if (onGrab) onGrab(act); act.set(p); } return; }
      if (type === "drag" && act){ act.set(p); return; }
      if (type === "up"){ if (act && act.end) act.end(); act = null; }
    });
  };
  /* anneau pointillé qui pulse : « tu peux attraper ici » */
  X.grip = function(ctx, x, y, col, t){ var r = 10 + Math.sin((t || 0) * 4) * 1.5; ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = col; ctx.setLineDash([4, 3]); ctx.stroke(); ctx.restore(); };
  /* repère de graphe dans (x, y, w, h) : renvoie {X, Y, L, R, T, B} ; o = {x0, x1, y0, y1, sx, sy, xl, yl, dx, dy} */
  X.plot = function(ctx, o){
    var L = o.x + (o.pl || 40), R = o.x + o.w - (o.pr || 12), T = o.y + (o.pt || 26), B = o.y + o.h - (o.pb || 22), i, v;
    var Xf = function(q){ return L + (q - o.x0) / (o.x1 - o.x0) * (R - L); }, Yf = function(q){ return B - (q - o.y0) / (o.y1 - o.y0) * (B - T); };
    ctx.save(); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(120,135,155,.18)"; ctx.beginPath();
    for (v = o.x0 + o.sx; v <= o.x1 + 1e-9; v += o.sx){ ctx.moveTo(Math.round(Xf(v)) + 0.5, T); ctx.lineTo(Math.round(Xf(v)) + 0.5, B); }
    for (v = o.y0 + o.sy; v <= o.y1 + 1e-9; v += o.sy){ ctx.moveTo(L, Math.round(Yf(v)) + 0.5); ctx.lineTo(R, Math.round(Yf(v)) + 0.5); }
    ctx.stroke(); ctx.strokeStyle = "#5b6576"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(L + 0.5, T - 6); ctx.lineTo(L + 0.5, B + 0.5); ctx.lineTo(R + 4, B + 0.5); ctx.stroke(); ctx.restore();
    for (v = o.x0, i = 0; v <= o.x1 + 1e-9; v += o.sx, i++) if (!o.xskip || i % o.xskip === 0) D.T(ctx, X.fx(v, o.dx || 0), Xf(v), B + 11, {s:11, w:700, c:D.MUT});
    for (v = o.y0; v <= o.y1 + 1e-9; v += o.sy) D.T(ctx, X.fx(v, o.dy || 0), L - 6, Yf(v), {s:11, w:700, c:D.MUT, a:"right"});
    if (o.yl) D.T(ctx, o.yl, L + 6, o.y + 12, {s:12, w:800, c:o.yc || D.INK, a:"left"});
    if (o.xl) D.T(ctx, o.xl, R, B - 10, {s:11, w:800, c:D.MUT, a:"right"});
    return {X:Xf, Y:Yf, L:L, R:R, T:T, B:B};
  };
  return X;
})();
SFA.sim({
  id: "p5-c02-palet", ch: "c02", tag: "Inertie",
  titre: "Le palet sur la glace : sans frottement, pas de force nécessaire",
  resume: "Un palet lancé sur la glace : chronophotographie et vecteurs vitesse, avec ou sans frottement.",
  but: "Un palet glisse sur la glace. Les points marquent sa position à intervalles de temps égaux, avec le vecteur vitesse en chacun. Sans frottement (μ = 0), que deviennent l'écart entre les points et la longueur des flèches ? Ajoute du frottement, change la vitesse de lancement (tire la flèche v) et la masse : la masse change-t-elle le ralentissement ?",
  aRetenir: "Principe d'inertie : un système soumis à des forces qui se compensent (ΣF = 0) est immobile ou en mouvement rectiligne uniforme (et réciproquement) : points équidistants, vecteurs vitesse identiques. Il n'y a besoin d'aucune force pour continuer à avancer. Avec frottement, ΣF = f est dirigée vers l'arrière et la vitesse baisse : a = −μ·g, quelle que soit la masse.",
  piege: "« Si ça avance, il y a une force dans le sens du mouvement » est faux. Le poids et la réaction de la glace se compensent ; c'est le frottement, opposé au mouvement, qui arrête le palet. Sans lui (et sans l'air), il continuerait indéfiniment en ligne droite.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 1.0, 1.55, {"#15191f":"#262e3a", "#3a414c":"#4b5668", "#101317":"#1d242e", "#4a525e":"#5d697c", "#2a3038":"#36404f"});   /* studio : le palet reste sombre */
    function stop(){ demo.stop(); }
    var mu = k.slider("Coefficient de frottement μ", 0, 0.15, 0.01, 0.05, "", function(){ stop(); launch(); });
    var v0 = k.slider("Vitesse de lancement v₀", 1, 8, 0.5, 4, "m/s", function(){ stop(); launch(); });
    var m = k.slider("Masse du palet", 0.2, 5, 0.1, 1, "kg", stop);
    var demo = D.demo(k, function(){ st.dn = 0; mu.set(0); v0.set(4); launch(); });
    k.button("Relancer le palet", function(){ launch(); }, true);
    var ro = k.readouts(["Temps écoulé", "Vitesse v", "Frottement f = μ·m·g", "Distance parcourue", "ΣF (sens du mouvement +)"]);
    var nt = k.note("", "");
    var st = {T:0, t:0, x:0, v:0, hold:0, run:null, hist:[], dn:0, touched:false}, G = {hx:0, hy:0, x0:0, pxm:1, vs:1};
    /* une « course » : paramètres figés au lancement, durée, distance, pas de la chronophotographie, vitesse de lecture */
    function launch(){
      /* la course précédente (terminée) reste en gris sur le graphe, et fixe des axes communs */
      if (st.run && st.t >= st.run.Te - 1e-9 && st.hist.length > 1) st.prev = {hist:st.hist.slice(), Te:st.run.Te, De:st.run.De, V:st.run.V, mu:st.run.mu};
      var g = X.g, a = mu.value * g, V = v0.value, Tstop = a > 0 ? V / a : Infinity, Te = Math.min(Tstop, a > 0 ? 10 : 6), De = a > 0 ? V * Te - 0.5 * a * Te * Te : V * Te;
      var steps = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2], dts = steps[steps.length - 1]; for (var i = 0; i < steps.length; i++) if (Te / steps[i] <= 12){ dts = steps[i]; break; }
      st.run = {mu:mu.value, a:a, V:V, Te:Te, Tstop:Tstop, capped:Tstop > Te + 1e-9, De:De, dts:dts, rate:D.clamp(Te / 4.5, 0.25, 2.5)};
      st.t = 0; st.x = 0; st.v = V; st.hold = 0; st.hist = [[0, V]];
    }
    function pos(t){ var r = st.run, tt = Math.min(t, r.Tstop); return r.V * tt - 0.5 * r.a * tt * tt; }
    function vel(t){ var r = st.run; return Math.max(0, r.V - r.a * Math.min(t, r.Tstop)); }
    X.drag(c, function(){ return [{x:G.hx, y:G.hy, r:26, cur:"ew-resize", set:function(p){ v0.set(Math.round(D.clamp((p.x - G.hx0) / G.vs, 1, 8) * 2) / 2); launch(); k.redraw(); }, end:function(){ st.freeze = null; launch(); }}]; },
      function(){ demo.stop(); st.touched = true; st.freeze = {Dv:G.Dv, dts:st.run.dts}; });   /* pendant le glisser, l'échelle reste figée : la flèche suit la souris */
    function nice(span){ var r = span / 6, p = Math.pow(10, Math.floor(Math.log10(r))), q = r / p; return (q < 1.5 ? 1 : q < 3.5 ? 2 : q < 7.5 ? 5 : 10) * p; }
    function render(){
      if (!st.run) launch();
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, r = st.run, g = X.g, i, pv = st.prev;
      var v = st.v, F = r.mu * m.value * g, moving = v > 1e-6;
      c.clear(); D.paper(ctx, W, H);
      /* ---- carte du haut : vitesse en grand, et l'encart zoomé sur la force de frottement ---- */
      var hh = mob ? 70 : 64, iw = mob ? 150 : 178; D.card(ctx, 10, 10, W - 20, hh);
      D.T(ctx, "v = " + X.fx(v, 2) + " m/s", 26, 10 + hh * 0.37, {s:mob ? 21 : 25, w:800, a:"left", c:C.v});
      D.T(ctx, r.capped && st.t >= r.Te - 1e-9 ? "chrono coupé à " + X.fx(r.Te, 0) + " s : le palet continue" : r.mu === 0 ? "ΣF = 0 : v ne change pas" : moving ? "v baisse de " + X.fx(r.a, 2) + " m/s par s" : "arrêté : ΣF = 0", 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:D.MUT});
      var ix = W - 20 - iw, iy = 16, ihh = hh - 12;
      ctx.save(); ctx.strokeStyle = "rgba(217,119,30,.55)"; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.2; D.rr(ctx, ix, iy, iw, ihh, 8); ctx.stroke(); ctx.restore();
      var zooms = [5, 10, 20, 50, 100, 200], Lf = mob ? 30 : 38, zm = 5; zooms.forEach(function(zz){ if (r.mu * Lf * zz <= iw - 70) zm = zz; });
      var pcx = ix + iw - 26, pcy = iy + ihh * 0.62;
      ctx.fillStyle = "#2a3038"; ctx.beginPath(); ctx.ellipse(pcx, pcy, 14, 5, 0, 0, 6.2832); ctx.fill(); ctx.fillRect(pcx - 14, pcy - 6, 28, 6); ctx.fillStyle = "#4a525e"; ctx.beginPath(); ctx.ellipse(pcx, pcy - 6, 14, 5, 0, 0, 6.2832); ctx.fill();
      if (moving && r.mu > 0){ X.force(ctx, pcx - 16, pcy - 2, pcx - 16 - r.mu * Lf * zm, pcy - 2, C.f, "", {w:4.4, hs:13}); D.T(ctx, "f = " + X.fx(F, 2) + " N", ix + 8, iy + 11, {s:12, w:800, a:"left", c:C.f}); D.T(ctx, "zoom ×" + zm, ix + iw - 8, iy + 11, {s:11, w:700, a:"right", c:D.MUT}); }
      else D.T(ctx, r.mu === 0 ? (mob ? "f = 0" : "f = 0 : rien ne freine") : (mob ? "f = 0" : "f = 0 (arrêté)"), ix + 8, iy + ihh / 2, {s:12, w:800, a:"left", c:r.mu === 0 ? C.S : D.MUT});
      /* ---- piste de glace vue de côté : échelle commune aux deux courses ---- */
      var sy0 = 10 + hh + 4, sh = mob ? 214 : 222, iceH = mob ? 40 : 46, yi = sy0 + sh - iceH - 30, xl = (mob ? 36 : 48) + 26, xr = W - 26;
      var Dv = st.freeze ? st.freeze.Dv : Math.max(r.De, pv ? pv.De : 0, demo.on ? 6 * r.V : 0, 0.5) * 1.04; G.Dv = Dv; var pxm = (xr - xl - (mob ? 50 : 70)) / Dv; G.pxm = pxm;
      ctx.fillStyle = D.lin(ctx, 0, yi, 0, yi + iceH, [[0, "#d7ecf8"], [1, "#b5d7ee"]]); ctx.fillRect(10, yi, W - 20, iceH);
      ctx.strokeStyle = "#7fb3d6"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(10, yi + 0.5); ctx.lineTo(W - 10, yi + 0.5); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1.2; ctx.beginPath(); for (i = 0; i < 9; i++){ var q = 10 + ((i * 97) % (W - 60)); ctx.moveTo(q, yi + iceH - 12 + (i % 3) * 3); ctx.lineTo(q + 30, yi + iceH - 12 + (i % 3) * 3); } ctx.stroke();
      /* règle graduée, posée dans la glace */
      var stp = nice(Dv);
      ctx.strokeStyle = "#4b6f8c"; ctx.lineWidth = 1; ctx.beginPath();
      for (var xm = 0; xm <= Dv + 1e-9; xm += stp){ ctx.moveTo(Math.round(xl + xm * pxm) + 0.5, yi); ctx.lineTo(Math.round(xl + xm * pxm) + 0.5, yi + 6); } ctx.stroke();
      var pxp = xl + st.x * pxm; for (xm = 0; xm <= Dv + 1e-9; xm += stp) if (Math.abs(xl + xm * pxm - pxp - 6) > 20) D.T(ctx, X.fx(xm, stp < 1 ? (stp < 0.1 ? 2 : 1) : 0) + (xm === 0 ? " m" : ""), xl + xm * pxm, yi + 17, {s:11, w:700, c:"#33566f"});
      /* chronophotographie : points à intervalles égaux, vecteur vitesse en chacun */
      var dts = st.freeze ? st.freeze.dts : r.dts, vy = sy0 + 34, vs = 0.8 * dts * pxm; G.vs = vs;
      for (var tk = 0, n = 0; tk <= st.t + 1e-9 && n < 400; tk = (++n) * dts){
        var px = xl + pos(tk) * pxm, vv = vel(tk); if (px > W + 20) break;
        ctx.fillStyle = C.v; ctx.beginPath(); ctx.arc(px, yi - 3, 3.4, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "rgba(14,116,144,.22)"; ctx.lineWidth = 1; ctx.setLineDash([2, 3]); ctx.beginPath(); ctx.moveTo(px, yi - 6); ctx.lineTo(px, vy); ctx.stroke(); ctx.setLineDash([]);
        if (vv * vs > 3) D.arrow(ctx, px, vy, px + vv * vs, vy, C.v, 2.6, 9);
        else { ctx.fillStyle = C.v; ctx.beginPath(); ctx.arc(px, vy, 2.6, 0, 6.2832); ctx.fill(); }
        if (r.De < 1e-9) break;
      }
      D.T(ctx, "vecteurs vitesse · Δt = " + X.fx(r.dts, r.dts < 0.1 ? 2 : r.dts < 1 ? (r.dts === 0.25 ? 2 : 1) : 0) + " s · t = " + X.fx(st.t, 1) + " s", xl, vy - 17, {s:12, w:700, a:"left", c:C.v});
      /* le palet (cylindre vu un peu de dessus), 1,6 fois plus grand */
      var cx = xl + st.x * pxm, pw = mob ? 72 : 96, ph = mob ? 20 : 26, ey = mob ? 8 : 11;
      D.shadow(ctx, cx, yi + 2, pw * 0.55, 5, 0.3);
      ctx.fillStyle = D.lin(ctx, cx - pw / 2, 0, cx + pw / 2, 0, [[0, "#15191f"], [0.45, "#3a414c"], [1, "#101317"]]);
      ctx.beginPath(); ctx.moveTo(cx - pw / 2, yi - ph); ctx.lineTo(cx - pw / 2, yi - 1); ctx.ellipse(cx, yi - 1, pw / 2, ey / 2, 0, Math.PI, 0, true); ctx.lineTo(cx + pw / 2, yi - ph); ctx.closePath(); ctx.fill();
      ctx.fillStyle = D.lin(ctx, 0, yi - ph - ey, 0, yi - ph + ey, [[0, "#4a525e"], [1, "#2a3038"]]); ctx.beginPath(); ctx.ellipse(cx, yi - ph, pw / 2, ey, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.ellipse(cx, yi - ph, pw / 2 - 5, ey - 3, 0, 0, 6.2832); ctx.stroke();
      /* forces sur le palet : P et N se compensent (P sort sous la glace) ; v devant le palet */
      var gy = yi - ph / 2, Lp = iceH + 30, inside = cx + pw / 2 + 30 < W;
      if (inside) X.force(ctx, cx + 6, gy, cx + 6, gy + Lp, C.P, "", {w:3.8, hs:12});
      if (inside) D.T(ctx, "P", cx + 18, gy + Lp - 6, {s:15, w:800, c:C.P, halo:"#ffffff", hw:4, a:"left"});
      if (inside) X.force(ctx, cx - 6, gy, cx - 6, gy - Lp, C.N, "N", {w:3.8, hs:12, side:1, perp:12, at:0.8, s:15});
      if (inside && moving && v * vs > 6 && cx + pw / 2 + v * vs + 24 < W){ X.force(ctx, cx + pw / 2 + 4, gy, cx + pw / 2 + 4 + v * vs, gy, C.v, "v", {w:4, hs:13, side:-1, perp:12, at:0.75, s:15}); }
      if (inside && moving && F > 0 && r.mu * Lp >= 5){ X.force(ctx, cx - pw / 2 - 2, yi - 4, cx - pw / 2 - 2 - r.mu * Lp, yi - 4, C.f, "", {w:3.6, hs:Math.min(9, r.mu * Lp)}); D.T(ctx, "f", cx - pw / 2 - 4 - r.mu * Lp / 2, yi - 18, {s:14, w:800, c:C.f, halo:"#ffffff", hw:4}); }
      /* poignée : la flèche v₀ du point de départ */
      G.hx0 = xl; G.hx = xl + r.V * vs; G.hy = vy;
      if (!demo.on && !st.touched) X.grip(ctx, G.hx, G.hy, C.v, st.T);
      /* ---- graphique v(t) : mêmes axes pour la course en cours et la précédente (en gris) ---- */
      var gy0 = sy0 + sh + 6, gh = H - gy0 - 10; D.card(ctx, 10, gy0, W - 20, gh);
      var Tm = Math.max(r.Te, pv ? pv.Te : 0), Vm = Math.max(r.V, pv ? pv.V : 0);
      var vmax = Math.max(2, Math.ceil(Vm * 1.15)), tst = Tm <= 1.2 ? 0.2 : Tm <= 3 ? 0.5 : Tm <= 6.5 ? 1 : 2;
      var pl = X.plot(ctx, {x:10, y:gy0, w:W - 20, h:gh, x0:0, x1:Math.ceil(Tm / tst - 1e-9) * tst, y0:0, y1:vmax, sx:tst, sy:vmax <= 4 ? 1 : 2, dx:tst < 1 ? 1 : 0, yl:"v (m/s)", yc:C.v, xl:"t (s)", pt:30});
      if (pv){ D.line(ctx, pv.hist.map(function(q){ return [pl.X(q[0]), pl.Y(q[1])]; }), "rgba(120,132,148,.55)", 3); var lq = pv.hist[Math.floor(pv.hist.length * 0.55)]; D.T(ctx, "μ = " + (pv.mu === 0 ? "0" : X.fx(pv.mu, 2)), pl.X(lq[0]) + 6, pl.Y(lq[1]) + (lq[1] > vmax * 0.5 ? 14 : -14), {s:11, w:800, c:"#6b7685", a:"left", halo:"#ffffff"}); }
      D.line(ctx, [[pl.X(0), pl.Y(r.V)], [pl.X(r.Te), pl.Y(vel(r.Te))]], "rgba(95,107,122,.6)", 1.4, [6, 4]);
      var pts = st.hist.map(function(q){ return [pl.X(q[0]), pl.Y(q[1])]; }); pts.push([pl.X(Math.min(st.t, r.Te)), pl.Y(vel(Math.min(st.t, r.Te)))]); D.line(ctx, pts, C.v, 3.4);
      D.ball(ctx, pl.X(Math.min(st.t, r.Te)), pl.Y(vel(Math.min(st.t, r.Te))), 6, C.v);
      var lect = r.rate > 1.05 ? "accéléré ×" + X.fx(r.rate, 1) : r.rate < 0.95 ? "ralenti ×" + X.fx(1 / r.rate, 1) : "temps réel";
      D.T(ctx, (r.mu === 0 ? "μ = 0 : pente nulle" : "μ = " + X.fx(r.mu, 2) + " : pente −μ·g = " + X.fx(-r.a, 2) + " m/s²") + (mob ? "" : " · " + lect), W - 24, gy0 + 13, {s:12, w:800, a:"right", c:r.mu === 0 ? C.S : C.f});
      /* lectures */
      ro.set(0, X.fx(st.t, 1) + " s"); ro.set(1, X.fx(v, 2) + " m/s"); ro.set(2, X.fx(moving ? F : 0, 2) + " N"); ro.set(3, X.fx(st.x, 2) + " m"); ro.set(4, moving && F > 0 ? X.fx(-F, 2) + " N" : "0 N");
      if (r.mu === 0) nt.set("μ = 0 : ΣF = 0, la vitesse reste " + X.fx(r.V, 1) + " m/s (le chrono s'arrête à 6 s, le palet continue). Les points sont équidistants et les flèches identiques : le palet continue tout seul, sans aucune force vers l'avant.", "ok");
      else nt.set("a = −μ·g = " + X.fx(-r.a, 2) + " m/s² ; arrêt après " + X.fx(r.V / r.a, 1) + " s et " + X.fx(r.V * r.V / (2 * r.a), 1) + " m" + (r.capped ? " (le chrono s'arrête à " + X.fx(r.Te, 0) + " s ; le palet continue au-delà du cadre)" : "") + ". Les points se resserrent. La masse change f = μ·m·g mais pas a.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt; var r = st.run;
      if (r){
        if (st.t < r.Te){ st.t = Math.min(r.Te, st.t + dt * r.rate); st.x = pos(st.t); st.v = vel(st.t); if (st.t - st.hist[st.hist.length - 1][0] >= r.Te / 120) st.hist.push([st.t, st.v]); }
        else { st.hold += dt; if (r.capped){ st.t += dt * r.rate; st.x = pos(st.t); st.v = vel(st.t); } if (st.hold > 1.6){ if (demo.on){ st.dn++; mu.set(st.dn % 2 ? 0 : 0.05); } launch(); } }
      }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c02-poutre", ch: "c02", tag: "Moments",
  titre: "La bascule : équilibre de rotation",
  resume: "Positions et masses → moments, et la poutre bascule ou reste en équilibre.",
  but: "Place deux masses sur une poutre légère (sa masse est négligée) posée sur un pivot. Trouve les positions pour lesquelles la poutre reste horizontale, puis déplace le pivot.",
  aRetenir: "Équilibre d'un solide : ΣF = 0 (le support compense le poids total) ET Σ des moments = 0. Moment = force × bras de levier : M = F·d.",
  piege: "L'équilibre ne dépend pas seulement des masses mais aussi des distances au pivot : une petite masse loin du pivot équilibre une grande masse proche.",
  build: function(k, S){
    var c = k.canvas(300);
    var m1 = k.slider("Masse 1 (bleue)", 1, 20, 1, 6, "kg");
    var x1 = k.slider("Position de la masse 1", 0, 10, 0.1, 2, "m");
    var m2 = k.slider("Masse 2 (rouge)", 1, 20, 1, 3, "kg");
    var x2 = k.slider("Position de la masse 2", 0, 10, 0.1, 8, "m");
    var xp = k.slider("Position du pivot", 2, 8, 0.1, 5, "m");
    k.button("Équilibrer avec la masse 2", function(){ var x = xp.value + m1.value * (xp.value - x1.value) / m2.value; if (x >= 0 && x <= 10) x2.set(Math.round(x * 10) / 10); });
    var ro = k.readouts(["Moment gauche (↺)", "Moment droit (↻)", "Σ moments", "Force du pivot"]);
    var nt = k.note("", ""), tilt = 0, G = {L: 0, ux: 0, py: 0, px: 0, a: [0, 0], b: [0, 0], p: [0, 0]};
    var lp = k.loop(function(dt){ var g = P5.g, net = m1.value * g * (x1.value - xp.value) + m2.value * g * (x2.value - xp.value), tgt = Math.abs(net) < 0.05 ? 0 : 0.22 * Math.tanh(net / 60); tilt += (tgt - tilt) * Math.min(1, dt * 5); k.redraw(); }); lp.play();
    /* manipulation directe : on glisse chaque masse le long de la poutre, et le pivot */
    P5x.drag(c, k, function(){ return [
      {x: G.a[0], y: G.a[1], r: 28, set: function(px){ x1.set(Math.round(P5.clamp((px - G.ux) / G.L * 10, 0, 10) * 10) / 10); }},
      {x: G.b[0], y: G.b[1], r: 28, set: function(px){ x2.set(Math.round(P5.clamp((px - G.ux) / G.L * 10, 0, 10) * 10) / 10); }},
      {x: G.p[0], y: G.p[1], r: 24, set: function(px){ xp.set(Math.round(P5.clamp((px - G.ux) / G.L * 10, 2, 8) * 10) / 10); }}]; });
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, g = P5.g; P5x.sky(c, "#f6f9fd", "#e8eff7");
      var mo1 = m1.value * g * (x1.value - xp.value), mo2 = m2.value * g * (x2.value - xp.value), net = mo1 + mo2, balanced = Math.abs(net) < 0.05;
      var L = c.W - 80, ux = 40, px = ux + xp.value / 10 * L, py = c.H - 96; G.L = L; G.ux = ux;
      P5x.ground(c, c.H - 38, {col: "#d9dee6"});
      /* pivot triangulaire */
      ctx.fillStyle = P5x.lin(ctx, 0, py, 0, py + 58, [[0, "#9aa6b6"], [1, "#6b7685"]]); ctx.beginPath(); ctx.moveTo(px, py + 4); ctx.lineTo(px - 26, c.H - 38); ctx.lineTo(px + 26, c.H - 38); ctx.closePath(); ctx.fill();
      ctx.save(); ctx.translate(px, py); ctx.rotate(tilt);
      ctx.fillStyle = P5x.lin(ctx, 0, -7, 0, 7, [[0, "#e6c48f"], [1, "#b8946a"]]); P5x.rr(ctx, ux - px - 8, -7, L + 16, 14, 4); ctx.fill(); ctx.strokeStyle = "#8a6c45"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "rgba(60,40,10,.35)"; for (var i = 0; i <= 10; i++) ctx.fillRect(ux - px + i / 10 * L - 0.75, -7, 1.5, i % 5 ? 4 : 7);
      function mass(xm, mm, col){ var X = ux + xm / 10 * L - px, w = 22 + mm * 1.3; P5x.box(c, X, -7, w, w, col, mm + " kg", {size: 11}); return [X, -7 - w / 2]; }
      var a = mass(x1.value, m1.value, pal.acc), b = mass(x2.value, m2.value, pal.red);
      /* repères de bras de levier */
      ctx.restore();
      var ca = Math.cos(tilt), sa = Math.sin(tilt);
      function toScreen(p){ return [px + p[0] * ca - p[1] * sa, py + p[0] * sa + p[1] * ca]; }
      G.a = toScreen(a); G.b = toScreen(b); G.p = [px, py + 36];
      S.draw.dot(c, px, py, 4, "#33405a");
      /* règle graduée au sol, bras de levier */
      for (i = 0; i <= 10; i++){ var gx = ux + i / 10 * L; S.draw.line(c, gx, c.H - 38, gx, c.H - 32, "#6b7685", 1.5); S.draw.text(c, i + "", gx, c.H - 20, {size: 11.5, color: "#6b7685"}); }
      S.draw.text(c, "position (m)", c.W - 10, c.H - 6, {align: "right", size: 11, color: "#6b7685"});
      [[x1.value, pal.acc], [x2.value, pal.red]].forEach(function(e, j){ var X1 = ux + e[0] / 10 * L, xa = Math.min(X1, px), xb = Math.max(X1, px); S.draw.line(c, xa, c.H - 46, xb, c.H - 46, e[1], 3); if (xb - xa > 30) P5x.tag(c, "d = " + S.fmt(Math.abs(e[0] - xp.value), 1) + " m", (xa + xb) / 2, c.H - 58 - j * 0, e[1], {size: 11}); });
      P5x.handle(c, G.a[0], G.a[1], pal.acc, 7); P5x.handle(c, G.b[0], G.b[1], pal.red, 7); P5x.handle(c, G.p[0], G.p[1], "#33405a", 6.5);
      P5x.hint(c, "Glisse les masses et le pivot", {y: 14, size: 12});
      if (balanced) P5x.banner(c, "Équilibre : Σ moments = 0", pal.green, 22); else P5x.banner(c, "La poutre bascule à " + (net > 0 ? "droite (↻)" : "gauche (↺)"), pal.red, 22);
      var N = (m1.value + m2.value) * g;
      ro.set(0, S.fmt(Math.abs(Math.min(mo1, 0)) + Math.abs(Math.min(mo2, 0)), 1) + " N·m");
      ro.set(1, S.fmt(Math.max(mo1, 0) + Math.max(mo2, 0), 1) + " N·m");
      ro.set(2, S.fmt(net, 1) + " N·m"); ro.set(3, S.fmt(N, 1) + " N");
      if (balanced) nt.set("Équilibre : les moments se compensent (Σ ≈ 0) et le pivot porte (m₁ + m₂)·g = " + S.fmt(N, 1) + " N.", "ok");
      else nt.set("La poutre bascule vers le " + (net > 0 ? "côté droit (sens horaire)" : "côté gauche (sens anti-horaire)") + " : les moments ne se compensent pas (Σ = " + S.fmt(net, 1) + " N·m). Même si ΣF = 0, elle tourne.", "warn");
    });
  }
});

SFA.sim({
  id: "p5-c02-train", ch: "c02", tag: "Référentiels",
  titre: "Le pendule dans un train qui accélère",
  resume: "Accélération du train → inclinaison du fil.",
  but: "Fais accélérer ou freiner le train (curseur, ou attrape la boule et déplace-la). Observe l'angle du fil, puis change la masse : l'angle change-t-il ? Les poignées suspendues au plafond penchent du même angle. Relève le défi pour retrouver l'accélération à partir de l'angle. Glisse ailleurs sur la scène pour tourner la vue.",
  aRetenir: "Vu du quai (référentiel galiléen), la boule accélère avec le train : T + P = m·a, d'où tan θ = a/g. L'angle ne dépend pas de la masse. La tension vaut T = m·√(g² + a²).",
  piege: "Dans le train, on dit « une force pousse la boule vers l'arrière » : c'est une force d'inertie, apparente, qui n'existe que dans un référentiel qui accélère. Dans un référentiel galiléen, aucune force ne pousse vers l'arrière.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.72});
    if (c.W < 470){ c.ratio = 0.8; c.resize(); }
    var a = k.slider("Accélération du train (+ : accélère, − : freine)", -6, 6, 0.1, 2, "m/s²");
    var m = k.slider("Masse de la boule", 0.1, 2, 0.1, 0.5, "kg");
    var seg = k.seg("Vue", [["quai", "Vue du quai"], ["train", "Vue du train"]], "quai");
    var ro = k.readouts(["Angle avec la verticale", "Tangente de l'angle (= a/g)", "Tension du fil", "Poids de la boule", "ΣF = m·a"]);
    var tg = [8, 18, 25], di = 0, nt = k.note("", "");
    k.button("Nouveau défi", function(){ di = (di + 1) % tg.length; });
    var L = 1.75, HL = [0.55, 0.55, 0.55, 0.55], hx = [-3.1, -1.9, 1.9, 3.1];
    var st = {th: Math.atan(a.value / P5.g), om: 0, sth: hx.map(function(){ return Math.atan(a.value / P5.g); }), som: hx.map(function(){ return 0; }), v: 22, x: 0, yaw: 0, pitch: 0.1};
    /* le fil se met en mouvement puis s'amortit vers l'angle d'équilibre : tan θ = a/g (même chose pour chaque poignée) */
    function pend(th, om, Lp, dt){ var g = P5.g, A = a.value, n = 4, h = dt / n; for (var i = 0; i < n; i++){ var al = (A * Math.cos(th) - g * Math.sin(th)) / Lp - 3.2 * om; om += al * h; th += om * h; } return [th, om]; }
    var lp = k.loop(function(dt){
      var r = pend(st.th, st.om, L, dt); st.th = r[0]; st.om = r[1];
      for (var j = 0; j < hx.length; j++){ r = pend(st.sth[j], st.som[j], HL[j], dt); st.sth[j] = r[0]; st.som[j] = r[1]; }
      /* défilement du paysage : la vitesse du train varie avec a (décor seulement : elle reste entre 6 et 40 m/s) */
      st.v += a.value * dt; if (st.v > 40) st.v = 6; if (st.v < 6) st.v = 40;
      st.x += st.v * dt; k.redraw();
    });
    lp.play();
    var PIV = [0, 3.38, -0.1], cam0 = null, drag = null;
    function bobAt(th){ return [PIV[0] - Math.sin(th) * L, PIV[1] - Math.cos(th) * L, PIV[2]]; }
    c.pointer(function(type, q){
      if (!cam0) return;
      if (type === "down"){ var b = cam0.p(bobAt(st.th)); drag = Math.hypot(b.x - q.x, b.y - q.y) < 36 ? {bob: true} : {x: q.x, y: q.y, yaw: st.yaw, pitch: st.pitch}; }
      else if (type === "drag" && drag){
        if (drag.bob){ var best = 0, bd = 1e9; for (var t = -0.55; t <= 0.55; t += 0.005){ var p = cam0.p(bobAt(t)), d = Math.hypot(p.x - q.x, p.y - q.y); if (d < bd){ bd = d; best = t; } } a.set(Math.round(P5.g * Math.tan(best) * 10) / 10); }
        else { st.yaw = Math.max(-1, Math.min(1, drag.yaw - (q.x - drag.x) * 0.008)); st.pitch = Math.max(0, Math.min(0.9, drag.pitch + (q.y - drag.y) * 0.006)); }
        k.redraw();
      } else if (type === "up") drag = null;
    });
    c.cv.style.touchAction = "none";
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, g = P5.g, A = a.value, eq = Math.atan(A / g), small = c.W < 470, i;
      var cam = {yaw: st.yaw, pitch: st.pitch, dist: small ? 11.5 : 12.5, target: [0, 2.0, 0], focal: Math.min(c.W * 1.5, c.H * 2.2), cx: c.W / 2, cy: c.H * 0.5};
      var C0 = new P5d.Cam(cam); cam0 = C0;
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, c.H, [[0, "#8ec3ec"], [0.6, "#d4e9f7"], [1, "#e8f2ea"]]); ctx.fillRect(0, 0, c.W, c.H);
      var hz = C0.p([0, 0, -3000]).y;
      /* collines lointaines (défilent lentement : parallaxe) */
      [[0.02, "#b9d7b0", 26, 90], [0.06, "#a3c99a", 18, 55]].forEach(function(Lh){
        ctx.fillStyle = Lh[1]; ctx.beginPath(); ctx.moveTo(0, hz + 2);
        for (var x = 0; x <= c.W + 10; x += 10){ var u = x + st.x * Lh[0] * 8; ctx.lineTo(x, hz - Lh[2] * (0.55 + 0.45 * Math.sin(u / Lh[3])) - 6 * Math.sin(u / 23)); }
        ctx.lineTo(c.W, hz + 2); ctx.fill(); });
      ctx.fillStyle = "#9cc58a"; ctx.fillRect(0, hz, c.W, c.H - hz);
      /* 1. sol, ballast, traverses et rails */
      var G = P5d.scene(c, cam), off = ((st.x % 0.8) + 0.8) % 0.8;
      G.poly([[-60, -0.02, -40], [60, -0.02, -40], [60, -0.02, 20], [-60, -0.02, 20]], "#9cc58a", {flat: true});
      G.poly([[-60, 0, -1.9], [60, 0, -1.9], [60, 0, 1.9], [-60, 0, 1.9]], "#a89f92", {flat: true});
      for (var x = -30 - off; x < 30; x += 0.8) G.poly([[x - 0.13, 0.01, -1.3], [x + 0.13, 0.01, -1.3], [x + 0.13, 0.01, 1.3], [x - 0.13, 0.01, 1.3]], "#6b5a4a", {flat: true});
      G.draw();
      var sc = P5d.scene(c, cam);
      [-0.72, 0.72].forEach(function(z){ sc.tube([-40, 0.08, z], [40, 0.08, z], 0.09, "#8a95a3", {plain: true, bias: 2}); });
      /* poteaux de caténaire et arbres (défilent) */
      var po = ((st.x % 24) + 24) % 24;
      for (x = -36 - po; x < 36; x += 24){ sc.tube([x, 0, -2.6], [x, 5.6, -2.6], 0.2, "#7d6a58"); sc.tube([x, 5.3, -2.6], [x, 5.3, 0.4], 0.12, "#7d6a58"); }
      sc.tube([-40, 5.0, 0], [40, 5.0, 0], 0.03, "#3b3328", {plain: true});
      var to = ((st.x % 17) + 17) % 17;
      for (x = -40 - to; x < 40; x += 17){ var tz = -7 - 3 * Math.abs(Math.sin(Math.floor((x + st.x) / 17) * 1.7)); sc.tube([x, 0, tz], [x, 1.8, tz], 0.4, "#7a5a3a"); sc.ball([x, 3.2, tz], 1.7, "#5d9c4f"); }
      /* wagons voisins (fermés) */
      [-11, 11].forEach(function(cx){
        sc.box([cx, 2.05, 0], [6.4, 1.35, 1.4], ["#1f4b9e", "#1f4b9e", "#1f4b9e", "#1f4b9e", "#d6dde6", null]);
        for (var w = -2; w <= 2; w++) sc.poly([[cx + w * 2.4 - 0.8, 2.35, 1.41], [cx + w * 2.4 + 0.8, 2.35, 1.41], [cx + w * 2.4 + 0.8, 3.0, 1.41], [cx + w * 2.4 - 0.8, 3.0, 1.41]], "#bfdcf2", {bias: -0.02});
      });
      /* wagon central, en coupe : paroi du fond, plancher, plafond, sièges, voyageurs */
      sc.poly([[-4.2, 0.7, -1.4], [4.2, 0.7, -1.4], [4.2, 3.4, -1.4], [-4.2, 3.4, -1.4]], "#eef2f7", {bias: 1});
      for (var w2 = -1; w2 <= 1; w2++) sc.poly([[w2 * 2.4 - 0.85, 1.75, -1.39], [w2 * 2.4 + 0.85, 1.75, -1.39], [w2 * 2.4 + 0.85, 2.75, -1.39], [w2 * 2.4 - 0.85, 2.75, -1.39]], "#a9d2ef", {bias: 0.9, stroke: "#8a95a3"});
      sc.box([0, 0.62, 0], [4.2, 0.1, 1.4], ["#1f4b9e", "#1f4b9e", "#1f4b9e", "#1f4b9e", "#b7a993", "#333"]);
      sc.box([0, 3.45, -0.1], [4.2, 0.06, 1.3], ["#d6dde6", "#d6dde6", "#d6dde6", "#d6dde6", "#c4ccd6", "#f4f6f8"]);
      sc.box([0, 3.6, 0], [4.2, 0.12, 1.45], ["#1f4b9e", "#1f4b9e", "#1f4b9e", "#1f4b9e", "#9aa6b6", null]);
      sc.box([0, 0.42, 1.38], [4.2, 0.28, 0.04], "#173a7c");
      sc.tube([-4.2, 0.7, 1.38], [-4.2, 3.55, 1.38], 0.12, "#173a7c"); sc.tube([4.2, 0.7, 1.38], [4.2, 3.55, 1.38], 0.12, "#173a7c");
      sc.tube([-4.1, 3.3, -0.1], [4.1, 3.3, -0.1], 0.05, "#c7ced8");
      var COL = ["#c43a7a", "#24775a", "#e07a1f", "#6236c4"];
      [-3.5, -2.3, 2.3, 3.5].forEach(function(sx, j){
        sc.box([sx, 1.0, -0.9], [0.55, 0.22, 0.45], ["#3b4a63", "#3b4a63", "#3b4a63", "#3b4a63", "#2f7fd1", null]);
        sc.box([sx + 0.5 * (j < 2 ? -1 : 1), 1.55, -0.9], [0.08, 0.55, 0.45], "#2f7fd1");
        P5d.person(sc, {at: [sx + 0.12 * (j < 2 ? -1 : 1), 0.72, -0.9], face: j < 2 ? Math.PI / 2 : -Math.PI / 2, h: 1.65, shirt: COL[j], pants: "#2c3a4e", hair: ["#3a2a1e", "#d9b26a", "#1f1a17", "#a0612b"][j], shadow: false,
          pose: {footL: [-0.08, 0, 0.3], footR: [0.08, 0, 0.3], kneeL: [-0.08, 0.27, 0.3], kneeR: [0.08, 0.27, 0.3], hipL: [-0.07, 0.29, 0.02], hipR: [0.07, 0.29, 0.02], shL: [-0.13, 0.6, -0.02], shR: [0.13, 0.6, -0.02], elL: [-0.15, 0.45, 0.06], elR: [0.15, 0.45, 0.06], haL: [-0.1, 0.38, 0.2], haR: [0.1, 0.38, 0.2], head: [0, 0.71, 0]}});
      });
      /* poignées suspendues : de petits pendules */
      hx.forEach(function(px, j){ var t = st.sth[j], top = [px, 3.3, 0.3], bot = [px - Math.sin(t) * HL[j], 3.3 - Math.cos(t) * HL[j], 0.3]; sc.tube(top, bot, 0.03, "#5f6b7a", {plain: true}); sc.ball(bot, 0.08, "#f4c542"); });
      /* le pendule étudié */
      var bob = bobAt(st.th), rb = 0.12 + m.value * 0.045;
      sc.box([PIV[0], PIV[1] + 0.05, PIV[2]], [0.18, 0.05, 0.08], "#8a95a3");
      var Vp = C0.p(PIV), Vv = C0.p([PIV[0], PIV[1] - L - 0.15, PIV[2]]);
      sc.add(-1e3, function(cx){ cx.save(); cx.strokeStyle = "rgba(15,27,45,.35)"; cx.lineWidth = 1.3; cx.setLineDash([4, 4]); cx.beginPath(); cx.moveTo(Vp.x, Vp.y); cx.lineTo(Vv.x, Vv.y); cx.stroke(); cx.restore(); });
      sc.tube(PIV, bob, 0.022, "#0f1b2d", {plain: true, bias: -0.5});
      sc.ball(bob, rb, pal.amber, {bias: -0.6});
      /* bogies et roues qui tournent */
      [-2.8, 2.8].forEach(function(bx){
        sc.box([bx, 0.48, 0.9], [1.2, 0.12, 0.08], "#2c3340");
        [-0.75, 0.75].forEach(function(dx){ var c0 = [bx + dx, 0.45, 1.0]; sc.tube(c0, [c0[0], c0[1], 1.1], 0.86, "#1f2329", {plain: true});
          var P0 = C0.p([c0[0], c0[1], 1.12]), rr = 0.36 * P0.s, an = -st.x / 0.43;
          sc.add(P0.d - 0.2, function(cx){ cx.save(); cx.strokeStyle = "#9aa6b6"; cx.lineWidth = 2; cx.beginPath(); for (var q = 0; q < 3; q++){ var aa = an + q * Math.PI / 3; cx.moveTo(P0.x - Math.cos(aa) * rr, P0.y - Math.sin(aa) * rr); cx.lineTo(P0.x + Math.cos(aa) * rr, P0.y + Math.sin(aa) * rr); } cx.stroke(); cx.restore(); });
        });
      });
      /* forces sur la boule (1 N ↔ 0,1 m) */
      var P = m.value * g, T = m.value * Math.sqrt(g * g + A * A), u = 0.95 / P;
      var dxu = (PIV[0] - bob[0]) / L, dyu = (PIV[1] - bob[1]) / L;
      sc.arrow(bob, [bob[0], bob[1] - P * u, bob[2]], pal.ink, "P", {w: 3.6});
      sc.arrow(bob, [bob[0] + dxu * T * u, bob[1] + dyu * T * u, bob[2]], pal.red, "T", {w: 3.6});
      if (Math.abs(A) > 0.05){
        if (seg.value === "quai") sc.arrow([bob[0], bob[1], bob[2] + 0.02], [bob[0] + m.value * A * u, bob[1], bob[2] + 0.02], pal.green, "m·a", {w: 3.6, dy: 14, size: 12});
        else sc.arrow([bob[0], bob[1], bob[2] + 0.02], [bob[0] - m.value * A * u, bob[1], bob[2] + 0.02], pal.violet, "−m·a", {w: 3.6, dy: 14, size: 12});
        sc.arrow([-1.1, 0.95, 1.2], [-1.1 + Math.max(-2.2, Math.min(2.2, A * 0.35)), 0.95, 1.2], pal.green, "a du train", {w: 4.4, size: 11.5});
      }
      sc.draw();
      /* angle θ */
      var Pp = C0.p(PIV), Pb = C0.p(bob), rA = Math.hypot(Pb.x - Pp.x, Pb.y - Pp.y) * 0.45, aV = Math.PI / 2, aB = Math.atan2(Pb.y - Pp.y, Pb.x - Pp.x);
      ctx.save(); ctx.strokeStyle = pal.ink; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(Pp.x, Pp.y, rA, Math.min(aV, aB), Math.max(aV, aB)); ctx.stroke(); ctx.restore();
      if (Math.abs(st.th) > 0.04) S.draw.text(c, "θ", Pp.x + Math.cos((aV + aB) / 2) * (rA + 12), Pp.y + Math.sin((aV + aB) / 2) * (rA + 12), {size: 14, color: pal.ink, math: true, italic: true});
      P5x.handle(c, Pb.x, Pb.y - rb * Pb.s - 8, pal.amber, 6);
      /* bandeau */
      var d = Math.abs(eq * 180 / Math.PI), ok = Math.abs(d - tg[di]) < 0.6;
      P5d.card(c, 10, 10, seg.value === "quai" ? "Vue du quai : T + P = m·a" : "Vue du train : T + P + (−m·a) = 0", [A > 0.05 ? "Le train accélère : le fil penche vers l'arrière" : A < -0.05 ? "Le train freine : le fil penche vers l'avant" : "Vitesse constante : le fil reste vertical", "tan θ = a/g = " + S.fmt(Math.abs(A / g), 3) + " → θ = " + S.fmt(d, 1) + " °"], seg.value === "quai" ? pal.green : pal.violet, {size: small ? 10.5 : 11.5});
      S.draw.label(c, "sens de marche →", c.W - 12, small ? c.H - 30 : 18, {align: "right", color: "#2c3a4e", size: 11.5});
      S.draw.text(c, small ? "Glisse : vue · attrape la boule" : "Attrape la boule pour régler a · glisse ailleurs pour tourner la vue", c.W - 10, c.H - 11, {align: "right", size: 10.5, color: "rgba(44,58,78,.75)", weight: 600});
      ro.set(0, S.fmt(d, 1) + " °" + (A > 0 ? " vers l'arrière" : A < 0 ? " vers l'avant" : "")); ro.set(1, S.fmt(Math.abs(A / g), 3));
      ro.set(2, S.fmt(T, 2) + " N"); ro.set(3, S.fmt(P, 2) + " N"); ro.set(4, S.fmt(m.value * A, 2) + " N");
      nt.set("<b>Défi " + (di + 1) + "/3.</b> Règle l'accélération pour que le fil fasse " + tg[di] + " ° avec la verticale. " + (ok ? "Réussi : a = g·tan θ = " + S.fmt(g * Math.tan(tg[di] * Math.PI / 180), 2) + " m/s² (calcule-le).": "Pas encore."), ok ? "ok" : "");
    });
  }
});

SFA.sim({
  id: "p5-c02-nappe", ch: "c02", tag: "Pour aller plus loin",
  titre: "Le tour de la nappe : inertie en action",
  resume: "Tire la nappe d'un coup sec : le verre, presque immobile, reste sur la table. Tire doucement : il part avec la nappe.",
  but: "Règle l'accélération A de la traction puis « Tirer la nappe ! » : la scène se rejoue au ralenti, avec les forces sur le verre et les positions x(t) du verre et de la nappe. Défi : réussis le tour avec un verre déplacé de moins de 5 cm.",
  aRetenir: "Le verre n'est entraîné que par le frottement de la nappe, une force limitée (μ₁·m·g) qui ne lui donne au plus qu'une accélération μ₁·g. Si on tire plus vite que ça, la nappe glisse sous le verre ; plus A est grand, plus ce glissement est bref et plus le verre reste en place : D = μ₁·g·d·(1 + μ₁/μ₂) / (A − μ₁·g).",
  piege: "Ce n'est pas « il n'y a pas de force sur le verre » : il y a bien du frottement, vers l'avant. L'inertie signifie qu'une force limitée, agissant très peu de temps, ne change presque pas la vitesse du verre.",
  build: function(k, S){
    var c = k.canvas(0, {ratio: 0.56}), g2 = k.canvas(190);
    var A = k.slider("Accélération de la nappe A", 1, 200, 1, 20, "m/s²");
    var mu1 = k.slider("Frottement verre/nappe μ₁", 0.1, 0.8, 0.05, 0.4, "");
    var gv = k.seg("Graphe", [["xt", "Positions x(t)"], ["DA", "Déplacement D(A)"]], "DA");
    var ro = k.readouts(["Accélération max du verre μ₁·g", "Durée du glissement", "Déplacement D du verre", "Résultat"]);
    var nt = k.note("", "");
    var MU2 = 0.3, d0 = 0.20, w0 = 0.35, g = P5.g, edge = d0 + w0;
    var fr = null, tp = 0, scale = 1, tries = 0, wins = 0, defiOk = 0;
    /* intégration pas à pas (dt = 1 ms) ; frames : [t, x nappe, x verre, chute, v verre] */
    function run(){
      var a1 = A.value, m1 = mu1.value, xe = 0, ve = 0, xg = d0, vg = 0, t = 0, dt = 0.0005, out = [], fall = 0, yg = 0, vy = 0, tslip = 0, guard = 0;
      while (guard++ < 80000){
        var slip = a1 > m1 * g, under = xe < xg, ag;
        if (fall) ag = 0; else if (under) ag = slip ? m1 * g : a1; else ag = vg > 0 ? -MU2 * g : 0;
        if (under && !fall) tslip = t;
        if (!fall){ vg = Math.max(0, vg + ag * dt); if (!under && vg === 0){ out.push([t, xe, xg, yg, vg]); break; } xg += vg * dt; }
        ve += a1 * dt; xe += ve * dt; t += dt;
        if (xg > edge && !fall) fall = 1;
        if (fall){ vy += g * dt; yg += vy * dt; xg += vg * dt; if (yg > 0.62){ out.push([t, xe, xg, yg, vg]); break; } }
        if (guard % 10 === 0) out.push([t, xe, xg, yg, vg]);
      }
      fr = {frames: out, fell: !!fall, shift: xg - d0, A: a1, mu: m1, tslip: tslip, T: out[out.length - 1][0]};
      tp = 0; scale = Math.max(1, Math.min(400, 2.5 / fr.T)); tries++; gv.set("xt"); if (!fall) wins++;
      if (!fall && fr.shift < 0.05) defiOk++;
      lp.play();
    }
    var lp = k.loop(function(dt){ if (!fr){ lp.pause(); return; } tp += dt / scale; k.redraw(); if (tp > fr.T + 0.6 / scale) lp.pause(); });
    k.button("Tirer la nappe !", run, true);
    function frameAt(t){ var F = fr.frames, i = 0; while (i < F.length - 1 && F[i][0] < t) i++; return F[i]; }
    function Dcm(a, m1){ return a > m1 * g ? m1 * g * d0 * (1 + m1 / MU2) / (a - m1 * g) * 100 : Infinity; }
    var gx = null;
    P5x.drag(g2, k, function(){ return gx && gv.value === "DA" ? [{x: gx.X(A.value), y: gx.Y(Math.min(Dcm(A.value, mu1.value), 40)), r: 34, set: function(px){ A.set(Math.round(P5.clamp(gx.ix(px), 1, 200))); }}] : null; });
    function glass(ctx, x, y, s, tilt){
      ctx.save(); ctx.translate(x, y); ctx.rotate(tilt || 0);
      var w = 30 * s, h = 50 * s;
      ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(w / 2, -h); ctx.lineTo(w / 2 - 5 * s, 0); ctx.lineTo(-w / 2 + 5 * s, 0); ctx.closePath();
      ctx.fillStyle = "rgba(205,228,247,.55)"; ctx.fill();
      ctx.save(); ctx.clip(); ctx.fillStyle = "rgba(70,150,225,.6)"; ctx.fillRect(-w, -h * 0.62, 2 * w, h); ctx.restore();
      ctx.strokeStyle = "#3f7fbf"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + 5 * s, 0); ctx.lineTo(w / 2 - 5 * s, 0); ctx.lineTo(w / 2, -h); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(-w / 2 + 5 * s, -h + 5 * s, 3 * s, h * 0.68);
      ctx.restore();
    }
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, W = c.W, H = c.H, a1 = A.value, m1 = mu1.value, s = Math.max(0.75, Math.min(1.2, W / 480));
      if (fr && (fr.A !== a1 || fr.mu !== m1)){ fr = null; lp.pause(); tp = 0; }
      var floor = H - 16, ty = H * 0.45, X0 = 18, sx = (W - 36) / 0.95, X = function(x){ return X0 + (x + 0.18) * sx; };
      var st = fr ? frameAt(tp) : [0, 0, d0, 0, 0], xe = st[1], xg = st[2], yg = st[3], onCloth = xe < xg, sliding = fr && onCloth && a1 > m1 * g;
      /* salle */
      ctx.fillStyle = P5x.lin(ctx, 0, 0, 0, H, [[0, "#f6efe4"], [1, "#eadfcd"]]); ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(160,120,80,.10)"; for (var b = 0; b < W; b += 46) ctx.fillRect(b, 0, 2, floor);
      P5x.ground(c, floor, {col: "#cdb592"});
      /* table */
      var tx0 = X(-0.15), tx1 = X(edge);
      ctx.fillStyle = P5x.lin(ctx, 0, ty, 0, ty + 14, [[0, "#c79d6a"], [1, "#9d7448"]]); P5x.rr(ctx, tx0, ty, tx1 - tx0, 13, 3); ctx.fill();
      ctx.fillStyle = "#8a6440"; ctx.fillRect(tx0 + 10, ty + 13, 10, floor - ty - 13); ctx.fillRect(tx1 - 20, ty + 13, 10, floor - ty - 13);
      /* nappe : de son bout arrière (xe) jusqu'au bord, puis pend et est tirée par les mains */
      var cl = Math.max(X(xe), tx0), hx = tx1, drop = Math.min(floor - ty - 30, 60 + 0), pull = Math.max(0, (xe) * sx);
      if (cl < hx){ ctx.fillStyle = "#d9534f"; ctx.fillRect(cl, ty - 4, hx - cl, 5); ctx.fillStyle = "rgba(255,255,255,.7)"; for (var q = cl + 3; q < hx - 4; q += 12) ctx.fillRect(q, ty - 3, 6, 3); }
      var handX = Math.min(W - 18, tx1 + 30 + pull), handY = ty + 30;
      ctx.fillStyle = "#c9443f"; ctx.beginPath(); ctx.moveTo(Math.max(cl, hx - 1), ty - 4); ctx.lineTo(hx + 4, ty + 1); ctx.quadraticCurveTo(hx + 12, handY - 4, handX - 6, handY - 6); ctx.lineTo(handX - 6, handY + 6); ctx.quadraticCurveTo(hx + 4, handY + 10, hx, ty + 6); ctx.closePath(); ctx.fill();
      /* mains */
      ctx.fillStyle = "#f0c8a0"; ctx.strokeStyle = "#c79a74"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(handX, handY, 9, 7, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#3f5f9f"; ctx.fillRect(handX + 7, handY - 6, Math.max(0, W - handX), 12);
      P5.vec(c, Math.min(handX + 12, W - 60), handY - 22, Math.min(handX + 12, W - 60) + 18 + Math.min(1, a1 / 200) * 34, handY - 22, pal.red, "", {w: 3});
      P5x.tag(c, "A = " + S.fmt(a1, 0) + " m/s²", Math.min(handX + 6, W - 64), handY - 40, pal.red, {size: 11.5});
      S.draw.line(c, tx1, ty - 70 * s, tx1, ty - 6, "rgba(15,27,45,.35)", 1.3, [4, 4]);
      P5x.tag(c, "bord", tx1, ty - 76 * s, "#4b5868", {size: 11});
      /* chronophotographie du verre (fantômes) */
      if (fr){ for (var f = 1; f <= 5; f++){ var sf = frameAt(tp * f / 6); if (sf[3] > 0.01) continue; ctx.globalAlpha = 0.14; glass(ctx, X(sf[2]), (sf[1] < sf[2] ? ty - 4 : ty), s); } ctx.globalAlpha = 1; }
      /* verre */
      var surf = onCloth ? ty - 4 : ty, fell = fr && fr.fell && yg > 0.01, gyy = surf + yg * (floor - surf) / 0.62;
      if (fell && yg > 0.6){
        ctx.fillStyle = "rgba(120,170,225,.85)"; for (var e = 0; e < 10; e++){ var an = e * 0.65; ctx.beginPath(); ctx.arc(X(xg) + Math.cos(an) * (8 + e * 3), floor - 3 - Math.abs(Math.sin(an)) * 5, 2.4, 0, 7); ctx.fill(); }
        ctx.fillStyle = "rgba(70,150,225,.35)"; ctx.beginPath(); ctx.ellipse(X(xg), floor + 1, 34, 4, 0, 0, 7); ctx.fill();
        P5x.banner(c, "Le verre tombe et se brise !", pal.red, 20);
      } else {
        glass(ctx, X(xg), gyy, s, fell ? Math.min(1.2, yg * 3) : 0);
        var gc = X(xg), gm = gyy - 25 * s;
        if (fr && !fell && (sliding || st[4] > 0.005)){
          /* forces sur le verre : poids, réaction, frottement */
          P5.vec(c, gc, gm, gc, gm + 30, pal.ink, "P", {w: 2, size: 11});
          P5.vec(c, gc, gyy, gc, gyy - 52 * s - 26, pal.green, "N", {w: 2, size: 11, dx: 8});
          var fdir = sliding ? 1 : -1, fl = 14 + (sliding ? m1 : MU2) * 40;
          P5.vec(c, gc, gyy - 2, gc + fdir * fl, gyy - 2, pal.amber, "f", {w: 2.6, size: 11});
        }
      }
      if (fr && !fell && tp >= fr.T) P5x.banner(c, "Réussi : le verre a glissé de " + S.fmt(fr.shift * 100, 1) + " cm", pal.green, 20);
      if (!fr) P5x.hint(c, "Règle A puis « Tirer la nappe ! » · réussites : " + wins + "/" + tries, {y: 16, size: 11.5});
      else P5x.hint(c, "Ralenti ×" + S.fmt(scale, 0) + " · t = " + S.fmt(Math.min(tp, fr.T) * 1000, 0) + " ms", {y: 16, size: 11.5});
      /* graphes */
      g2.clear();
      var slip = a1 > m1 * g, D = Dcm(a1, m1);
      if (gv.value === "DA"){
        gx = S.draw.axes(g2, {x0: 0, x1: 200, y0: 0, y1: 40, xl: "A (m/s²)", yl: "D (cm)", stepX: 50, stepY: 10, l: 46});
        S.draw.area(g2, gx, function(){ return 40; }, 0, 200, pal.red, 0.07, w0 * 100);
        S.draw.line(g2, gx.X(0), gx.Y(w0 * 100), gx.X(200), gx.Y(w0 * 100), pal.red, 1.6, [6, 4]);
        P5x.tag(g2, "au-dessus de 35 cm : il tombe", gx.X(196), gx.Y(w0 * 100) + 13, pal.red, {align: "right", size: 11});
        S.draw.line(g2, gx.X(0), gx.Y(5), gx.X(200), gx.Y(5), pal.green, 1.4, [3, 3]);
        P5x.tag(g2, "défi : moins de 5 cm", gx.X(196), gx.Y(5) - 11, pal.green, {align: "right", size: 11});
        S.draw.fn(g2, gx, function(x){ var d = Dcm(x, m1); return isFinite(d) ? d : 1e4; }, pal.acc, 2.8);
        P5x.handle(g2, gx.X(a1), slip ? gx.Y(Math.min(D, 40)) : gx.Y(40), slip && D <= 5 ? pal.green : slip && D <= 35 ? pal.amber : pal.red, 7);
        P5x.hint(g2, "Glisse le point pour régler A", {x: g2.W - 10, y: 12, align: "right", size: 11});
      } else {
        gx = null;
        var Tm = fr ? fr.T : 0.4, ax = S.draw.axes(g2, {x0: 0, x1: Tm * 1000, y0: 0, y1: 1.0, xl: "t (ms)", yl: "x (m)", stepY: 0.25, l: 46});
        S.draw.line(g2, ax.X(0), ax.Y(edge), ax.X(Tm * 1000), ax.Y(edge), pal.red, 1.4, [6, 4]); P5x.tag(g2, "bord de la table", ax.X(Tm * 1000) - 4, ax.Y(edge) - 11, pal.red, {align: "right", size: 11});
        if (fr){
          var F = fr.frames, cx2 = g2.ctx;
          [[1, "#d9534f", "nappe (bout arrière)", d0 * 0], [2, pal.acc, "verre", 0]].forEach(function(sr){
            cx2.strokeStyle = sr[1]; cx2.lineWidth = 2.6; cx2.beginPath(); var st0 = true;
            for (var i = 0; i < F.length && F[i][0] <= tp; i++){ var yv = Math.min(F[i][sr[0]] + (sr[0] === 1 ? d0 * 0 : 0), 1.0); if (st0){ cx2.moveTo(ax.X(F[i][0] * 1000), ax.Y(yv)); st0 = false; } else cx2.lineTo(ax.X(F[i][0] * 1000), ax.Y(yv)); }
            cx2.stroke();
          });
          if (fr.tslip > 0) { S.draw.line(g2, ax.X(fr.tslip * 1000), ax.Y(0), ax.X(fr.tslip * 1000), ax.Y(1), pal.amber, 1.2, [3, 3]); P5x.tag(g2, "fin du glissement", ax.X(fr.tslip * 1000) + 4, ax.T + 10, "#8a5200", {align: "left", size: 11}); }
          S.draw.legend(g2, [["#d9534f", "nappe"], [pal.acc, "verre"]], 52, ax.T + 22, {});
        } else P5x.hint(g2, "Tire la nappe : les courbes se tracent en même temps que la scène", {x: g2.W / 2, y: g2.H / 2 - 10, align: "center", size: 11.5});
      }
      ro.set(0, S.fmt(m1 * g, 2) + " m/s²");
      ro.set(1, slip ? S.fmt(Math.sqrt(2 * d0 / (a1 - m1 * g)) * 1000, 0) + " ms" : "pas de glissement");
      ro.set(2, slip ? (D > 99 ? "> 99 cm" : S.fmt(D, 1) + " cm") : "il suit la nappe");
      ro.set(3, fr ? (fr.fell ? "tombe" : "reste (" + S.fmt(fr.shift * 100, 1) + " cm)") : "—");
      var dok = slip && D < 5;
      if (!slip) nt.set("A ≤ μ₁·g = " + S.fmt(m1 * g, 2) + " m/s² : le frottement suffit à entraîner le verre avec la nappe, sans glissement : il part avec elle et tombe.", "warn");
      else nt.set("<b>Défi</b> : verre déplacé de moins de 5 cm. Prévision : D = " + (D > 99 ? "plus de 99" : S.fmt(D, 1)) + " cm " + (D > w0 * 100 ? "> 35 cm : il atteint le bord et tombe." : dok ? "< 5 cm : défi réussi si tu tires !" : "< 35 cm : il reste sur la table, mais il glisse encore trop.") + (defiOk ? " · Défi réussi " + defiOk + " fois." : ""), D > w0 * 100 ? "warn" : dok ? "ok" : "");
    });
  }
});
