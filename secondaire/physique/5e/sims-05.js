/* Chapitre 5 · Frottements, plan incliné et projectiles */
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
  id: "p5-c05-incline-frott", ch: "c05", tag: "Classique",
  titre: "Plan incliné avec frottement : glisse ou ne glisse pas ?",
  resume: "On incline peu à peu une planche : le bloc tient, puis décroche quand tan α dépasse μs.",
  but: "Une planche articulée est relevée par un support élévateur. Augmente doucement l'angle α (curseur, ou tire le bout de la planche) : à quel angle le bloc se met-il à glisser ? Compare avec tan α = μ<sub>s</sub> sur le rapporteur et sur le graphique. Change la masse : l'angle limite change-t-il ? Pour aller plus loin : le modèle du frottement solide (μ<sub>s</sub>, μ<sub>c</sub>) dépasse le programme de Première.",
  aRetenir: "Le bloc reste immobile tant que tan α ≤ μ<sub>s</sub> : le frottement statique vaut alors exactement P·sin α. Au-delà, il glisse avec a = g·(sin α − μ<sub>c</sub>·cos α). L'angle limite vérifie tan α<sub>lim</sub> = μ<sub>s</sub> : il ne dépend pas de la masse. La réaction normale vaut N = m·g·cos α (pas m·g).",
  piege: "Le frottement n'est pas toujours μ·N : au repos, il vaut exactement ce qu'il faut pour équilibrer (au plus μ<sub>s</sub>·N). Le frottement maximal ne dépend pas de l'aire de contact ; l'angle limite ne dépend pas de la masse.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 1.1, 1.62, {"#c99a5e":"#6e5133", "#a9773f":"#563d24"});
    function stop(){ demo.stop(); }
    var al = k.slider("Angle α du plan", 0, 60, 1, 25, "°", stop);
    var ms = k.slider("Coefficient statique μ<sub>s</sub>", 0.1, 1, 0.05, 0.5, "", stop);
    var mk = k.slider("Coefficient cinétique μ<sub>c</sub>", 0.05, 1, 0.05, 0.3, "", stop);
    var m = k.slider("Masse du bloc", 1, 10, 0.5, 4, "kg", stop);
    var demo = D.demo(k, function(){ st.dt = 0; st.ph = 0; st.s = 0; st.v = 0; al.set(8); });
    k.button("Remettre le bloc en haut", function(){ st.s = 0; st.v = 0; st.wait = 0; });
    var ro = k.readouts(["Réaction normale N", "Frottement f", "Composante parallèle du poids", "Accélération", "Angle limite (tan α = μ<sub>s</sub>)"]);
    var nt = k.note("", "");
    /* st.s : distance glissée (m) sur la planche de 1,2 m ; le bloc part à 1,0 m de l'articulation */
    var LP = 1.2, S0 = 0.9, SLOW = 1 / 2.5, st = {T:0, dt:0, ph:0, s:0, v:0, wait:0, touched:false}, G = {hx:0, hy:0, ex:0, ey:0, smax:0.8};
    function sol(){
      var A = al.value * Math.PI / 180, g = X.g, mkE = Math.min(mk.value, ms.value), N = m.value * g * Math.cos(A), Pp = m.value * g * Math.sin(A);
      var lim = Math.tan(A) > ms.value + 1e-9, moving = st.v > 1e-9 || (lim && st.s < G.smax - 1e-9);
      var butee = lim && !moving, a = moving ? g * (Math.sin(A) - mkE * Math.cos(A)) : 0, f = moving ? mkE * N : butee ? ms.value * N : Pp;
      return {N:N, Pp:Pp, lim:lim, moving:moving, butee:butee, a:a, f:f, mkE:mkE, alim:Math.atan(ms.value) * 180 / Math.PI};
    }
    X.drag(c, function(){ return [{x:G.ex, y:G.ey, r:28, cur:"ns-resize", set:function(p){ al.set(Math.round(D.clamp(Math.atan2(G.hy - p.y, Math.max(1, p.x - G.hx)) * 180 / Math.PI, 0, 60))); k.redraw(); }}]; }, function(){ demo.stop(); st.touched = true; });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, s = sol(), A = al.value * Math.PI / 180, P = m.value * X.g, i;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut ---- */
      var hh = mob ? 66 : 60; D.card(ctx, 10, 10, W - 20, hh);
      var big = s.moving ? (s.a >= 0 ? "il glisse : a = " : "il ralentit : a = ") + X.fx(s.a, 2) + " m/s²" : s.butee ? "retenu par la butée" : "immobile : f = P∥ = " + X.fx(s.f, 1) + " N";
      D.T(ctx, big, 26, 10 + hh * 0.38, {s:mob ? 19 : 23, w:800, a:"left", c:s.moving ? C.S : D.INK});
      if (s.butee) D.T(ctx, "f au plus μs·N : la butée fournit le reste", 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:"#9a4a08"}); else D.T(ctx, "tan α = " + X.fx(Math.tan(A), 2) + (s.lim ? " > " : " ≤ ") + "μs = " + X.fx(ms.value, 2) + (s.moving ? " · ralenti ×2,5" : mob ? "" : " · seuil : α lim = " + X.fx(s.alim, 1) + "°"), 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:s.lim ? "#9a4a08" : D.MUT});
      var hal = "α = " + X.fx(al.value, 0) + "°"; if (26 + D.tw(ctx, big, mob ? 19 : 23, 800) + 16 < W - 26 - D.tw(ctx, hal, 15, 800)) D.T(ctx, hal, W - 26, 10 + hh * 0.38, {s:15, w:800, a:"right", c:"#b45309"});
      /* ---- banc : table, articulation, planche, support élévateur (vue resserrée : la planche remplit le cadre) ---- */
      var gh = mob ? 190 : 166, sy0 = 10 + hh + 8, sy1 = H - gh - 18, Lp = mob ? 86 : 110, hx = mob ? 30 : 40, hy = sy1 - (Lp - 34);
      var bw = mob ? 66 : 84, bh = mob ? 42 : 52, Lpx = Math.min(W - hx - 44, (hy - sy0 - bh - 18) / Math.sin(Math.max(A, 30 * Math.PI / 180))), ux = Math.cos(A), uy = -Math.sin(A), nx = uy, ny = -ux, pth = 13;
      var pxm = Lpx / LP; G.smax = Math.max(0.05, S0 - (bw / 2 + 16) / pxm);
      G.hx = hx; G.hy = hy; G.ex = hx + ux * Lpx; G.ey = hy + uy * Lpx;
      /* table de labo : plateau et pieds */
      ctx.fillStyle = "#aab4c1"; ctx.fillRect(28, hy + 18, 8, sy1 - hy - 14); ctx.fillRect(W - 36, hy + 18, 8, sy1 - hy - 14);
      ctx.fillStyle = D.lin(ctx, 0, hy + 6, 0, hy + 18, [[0, "#d9dfe7"], [1, "#c3cbd6"]]); ctx.fillRect(12, hy + 6, W - 24, 12); ctx.strokeStyle = "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.strokeRect(12.5, hy + 6.5, W - 25, 11);
      /* support élévateur (ciseaux) sous le bout de la planche */
      var jx = hx + ux * Lpx * 0.95, jt = hy + uy * Lpx * 0.95 + pth / Math.max(0.5, ux), jb = hy + 6, jw = mob ? 38 : 46, jh = Math.max(0, jb - jt - 8);
      D.box(ctx, jx - jw / 2 - 4, jb - 6, jw + 8, 6, "#8d98a6", 2);
      if (jh > 4){ ctx.strokeStyle = "#5b6576"; ctx.lineWidth = 3; ctx.lineCap = "round"; var nseg = Math.max(1, Math.round(jh / 34)), hs = jh / nseg; ctx.beginPath(); for (i = 0; i < nseg; i++){ var y0 = jb - 6 - i * hs, y1 = y0 - hs; ctx.moveTo(jx - jw / 2 + 4, y0); ctx.lineTo(jx + jw / 2 - 4, y1); ctx.moveTo(jx + jw / 2 - 4, y0); ctx.lineTo(jx - jw / 2 + 4, y1); } ctx.stroke(); ctx.lineCap = "butt"; }
      D.box(ctx, jx - jw / 2, jt - 2, jw, 6, "#8d98a6", 2);
      /* angle : un arc et sa valeur, rien d'autre ; repère orange de l'angle limite */
      var rr = bw + (mob ? 30 : 40);
      X.arc(ctx, hx, hy, rr, -A, 0, "#b45309", 2.4);
      var la = -s.alim * Math.PI / 180, nearLim = Math.abs(al.value - s.alim) < 1.6 || s.lim;
      if (s.alim <= 60){ ctx.strokeStyle = "#d9771e"; ctx.lineWidth = nearLim ? 3 : 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.moveTo(hx + Math.cos(la) * (rr - 14), hy + Math.sin(la) * (rr - 14)); ctx.lineTo(hx + Math.cos(la) * (rr + 14), hy + Math.sin(la) * (rr + 14)); ctx.stroke(); ctx.setLineDash([]); }
      /* planche (bois) et butée */
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-A);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3; D.rr(ctx, -6, 0, Lpx + 6, pth, 3); ctx.fillStyle = D.lin(ctx, 0, 0, 0, pth, [[0, "#c99a5e"], [1, "#a9773f"]]); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "rgba(110,75,35,.35)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 0; i < 6; i++){ var gx0 = 20 + i * Lpx / 6; ctx.moveTo(gx0, 3 + (i % 2) * 5); ctx.lineTo(gx0 + Lpx / 9, 3 + (i % 2) * 5); } ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 4, 0, 16, 0, [[0, "#4a5566"], [1, "#2f3846"]]); D.rr(ctx, 4, -22, 12, 22, 2); ctx.fill();
      ctx.restore();
      ctx.fillStyle = "#3a4656"; ctx.beginPath(); ctx.arc(hx, hy + 2, 6, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#c9d1dc"; ctx.beginPath(); ctx.arc(hx, hy + 2, 2.2, 0, 6.2832); ctx.fill();
      /* bloc en bois clair, posé à plat sur la face supérieure de la planche */
      var sp = (S0 - Math.min(st.s, G.smax)) * pxm, cx0 = hx + ux * sp, cy0 = hy + uy * sp, cx = cx0 + nx * bh / 2, cy = cy0 + ny * bh / 2;
      X.block(ctx, cx, cy, bw, bh, -A, "#dcbb8e", {r:3});
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(-A); ctx.strokeStyle = "rgba(140,98,50,.35)"; ctx.lineWidth = 1.1; ctx.beginPath();
      for (i = 0; i < 3; i++){ var yy = -bh / 2 + bh * (i + 1) / 4; ctx.moveTo(-bw / 2 + 6, yy); ctx.bezierCurveTo(-bw / 6, yy - 3, bw / 6, yy + 3, bw / 2 - 6, yy); } ctx.stroke(); ctx.restore();
      /* forces : P de longueur fixe, N et f à la même échelle, partant du milieu de la face de contact ; seulement des lettres */
      var sc = Lp / P, SEGX = [];
      X.force(ctx, cx, cy, cx, cy + Lp, C.P, "P", {w:4.2, hs:13, side:-1, perp:13, at:0.86, s:16});
      X.force(ctx, cx0, cy0, cx0 + nx * s.N * sc, cy0 + ny * s.N * sc, C.N, "N", {w:4.2, hs:13, gap:13, s:16});
      if (s.f > 0.01) SEGX.push([cx0, cy0, cx0 + ux * s.f * sc, cy0 + uy * s.f * sc]); if (s.f > 0.01) X.force(ctx, cx0 - nx * 4, cy0 - ny * 4, cx0 - nx * 4 + ux * s.f * sc, cy0 - ny * 4 + uy * s.f * sc, C.f, "f", {w:5, hs:15, side:(Math.abs(cx0 + ux * s.f * sc + Math.sin(A) * 15 - jx) < jw / 2 + 16 ? -1 : 1), perp:15, at:1, s:17});
      if (s.moving && Math.abs(s.a) > 0.01){ var net = m.value * s.a, kz = 1; while (Math.abs(net) * sc * kz < 50 && kz < 1000) kz *= 2; var Ln = net * sc * kz, tx = cx - ux * Ln, ty = cy - uy * Ln;
        SEGX.push([cx, cy, tx, ty]); X.force(ctx, cx, cy, tx, ty, C.S, "", {w:5, hs:15});
        var lt = "ΣF = " + X.fx(Math.abs(net), 1) + " N", fs = mob ? 14 : 15, tw = D.tw(ctx, lt, fs, 800), lx = cx + nx * (bh / 2 + 22) - ux * bw * 0.38, ly = cy + ny * (bh / 2 + 22) - uy * bw * 0.38, al2 = "right";
        if (lx - tw < 12){ lx = cx + nx * (bh / 2 + 22) + ux * bw * 0.3; ly = cy + ny * (bh / 2 + 22) + uy * bw * 0.3; al2 = "left"; }
        D.T(ctx, lt, lx, ly, {s:fs, w:800, c:C.S, a:al2, halo:"#ffffff", hw:4});
        if (kz > 1) D.T(ctx, "flèche ×" + kz, lx, ly + 16, {s:11, w:700, c:C.S, a:al2, halo:"#ffffff"}); }
      if (s.butee){ var Rb = s.Pp - s.f, kb = 1; while (Rb * sc * kb < 40 && kb < 512) kb *= 2;
        if (Rb > 1e-6){ var Lb = Rb * sc * kb, rb0x = cx + nx * bh * 0.25, rb0y = cy + ny * bh * 0.25, rx1 = rb0x + ux * Lb, ry1 = rb0y + uy * Lb; X.force(ctx, rb0x, rb0y, rx1, ry1, "#5b6576", "", {w:4.4, hs:13}); SEGX.push([rb0x, rb0y, rx1, ry1]);
          D.T(ctx, "R_{butée}", rx1 + nx * 16 + ux * 6, ry1 + ny * 16 + uy * 6, {s:15, w:800, c:"#3a4656", a:"left", halo:"#ffffff", hw:4});
          if (kb > 1) D.T(ctx, "flèche ×" + kb, rx1 + nx * 16 + ux * 6, ry1 + ny * 16 + uy * 6 + 15, {s:11, w:700, c:"#3a4656", a:"left", halo:"#ffffff"}); } }

      /* étiquette α = … : sous la planche, au bout de l'arc, déplacée si une flèche passe là */
      var alab = "α = " + X.fx(al.value, 0) + "°", atw = D.tw(ctx, alab, 16, 800), segsA = [[cx, cy, cx, cy + Lp + 16], [cx0, cy0, cx0 + nx * s.N * sc, cy0 + ny * s.N * sc - 16]].concat(SEGX), boxA = [[jx - jw / 2 - 8, jx + jw / 2 + 8], [cx + 6, cx + 32]];
      /* bandes candidates : sous la planche au bout de l'arc, au-dessus de la planche le long de l'arc, sous le plateau ; sinon α reste lisible dans l'en-tête */
      var aly = hy - 11, alx = A > 0.12 ? X.freeX(segsA, boxA, aly - 11, aly + 11, hx + rr + 8, atw, hx + 21 / Math.tan(A) + 6, W - 12, 10) : null;
      if (alx == null){ var px2 = hx + ux * (rr + 10) + nx * 18, py2 = hy + uy * (rr + 10) + ny * 18; alx = X.freeX(segsA, boxA, py2 - 11, py2 + 11, px2, atw, px2 - 30, px2 + atw + 30, 10); if (alx != null) aly = py2 + (alx - px2) * Math.tan(-A); }
      if (alx == null){ aly = hy + 36; alx = X.freeX(segsA, [[22, 42], [W - 42, W - 22]], aly - 11, aly + 11, hx + rr - atw / 2, atw, 46, W - 46, 10); }
      if (alx != null) D.T(ctx, alab, alx, aly, {s:16, w:800, a:"left", c:"#b45309", halo:"#ffffff", hw:4});
      ctx.fillStyle = D.INK; ctx.beginPath(); ctx.arc(cx, cy, 3, 0, 6.2832); ctx.fill();
      if (!demo.on && !st.touched) X.grip(ctx, G.ex, G.ey, "#b45309", st.T);
      /* ---- graphique : frottement selon α ---- */
      var gy0 = H - gh - 10; D.card(ctx, 10, gy0, W - 20, gh);
      var ymax = P <= 10 ? Math.ceil(P / 2) * 2 : P <= 50 ? Math.ceil(P / 10) * 10 : Math.ceil(P / 20) * 20, ys = ymax <= 10 ? 2 : ymax <= 50 ? 10 : 20;
      var pl = X.plot(ctx, {x:10, y:gy0, w:W - 20, h:gh, x0:0, x1:60, y0:0, y1:ymax, sx:10, sy:ys, yl:"forces (N)", xl:"α (°)", pt:30, pl:40});
      function curve(fn, col, w, dash){ var pts = []; for (var q = 0; q <= 120; q++){ var x = q / 2, r = x * Math.PI / 180; pts.push([pl.X(x), pl.Y(Math.min(fn(r), ymax * 1.02))]); } D.line(ctx, pts, col, w, dash); }
      var Mg = P, a0 = s.alim;
      curve(function(r){ return Mg * Math.sin(r); }, "rgba(200,55,45,.7)", 1.6, [5, 4]);
      curve(function(r){ return ms.value * Mg * Math.cos(r); }, "rgba(217,119,30,.75)", 1.6, [2, 3]);
      curve(function(r){ return Math.tan(r) > ms.value ? s.mkE * Mg * Math.cos(r) : Mg * Math.sin(r); }, C.f, 3);
      if (a0 <= 60){ var hl = nearLim; D.line(ctx, [[pl.X(a0), pl.B], [pl.X(a0), pl.T]], hl ? "rgba(217,119,30,.9)" : "rgba(95,107,122,.6)", hl ? 2 : 1.2, [4, 4]);
        D.tag(ctx, "α lim = " + X.fx(a0, 1) + "°", pl.X(a0) + (a0 > 40 ? -6 : 6), pl.T + 4, {s:hl ? 13 : 11, a:a0 > 40 ? "right" : "left", c:hl ? "#ffffff" : D.MUT, bg:hl ? "#d9771e" : undefined});
        if (hl){ var y1 = pl.Y(Math.min(ymax, Mg * Math.sin(a0 * Math.PI / 180))), y2 = pl.Y(s.mkE * Mg * Math.cos(a0 * Math.PI / 180)); D.line(ctx, [[pl.X(a0), y1], [pl.X(a0), y2]], C.f, 5);
          var pr = 9 + 3 * Math.sin(st.T * 6); ctx.strokeStyle = "rgba(217,119,30,.7)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pl.X(a0), y1, pr, 0, 6.2832); ctx.stroke();
          D.T(ctx, "décrochage", pl.X(a0) + (a0 > 40 ? -14 : 14), (y1 + y2) / 2, {s:12, w:800, a:a0 > 40 ? "right" : "left", c:"#9a4a08", halo:"#ffffff"}); } }
      D.T(ctx, "P∥", pl.X(58), pl.Y(Math.min(ymax, Mg * Math.sin(58 * Math.PI / 180))) - 10, {s:12, w:800, a:"right", c:C.P, halo:"#ffffff"});
      D.T(ctx, "μs·N", pl.X(4), pl.Y(Math.min(ymax, ms.value * Mg)) + (ms.value * Mg > ymax * 0.8 ? 12 : -10), {s:12, w:800, a:"left", c:"#b05f12", halo:"#ffffff"});
      D.T(ctx, "f", pl.X(Math.min(57, a0 + 7)), pl.Y(s.mkE * Mg * Math.cos(Math.min(57, a0 + 7) * Math.PI / 180)) + 12, {s:13, w:800, c:C.f, halo:"#ffffff"});
      D.ball(ctx, pl.X(al.value), pl.Y(s.f), 5.5, s.moving ? C.S : C.f);
      /* lectures */
      ro.set(0, X.fx(s.N, 1) + " N"); ro.set(1, X.fx(s.f, 1) + " N" + (s.moving ? " (glissement)" : s.butee ? " (au plus μs·N)" : " (statique)")); ro.set(2, X.fx(s.Pp, 1) + " N");
      ro.set(3, X.fx(s.a, 2) + " m/s²"); ro.set(4, X.fx(s.alim, 1) + " °");
      if (mk.value > ms.value) nt.set("On a pris μc = μs : en pratique, μc ≤ μs.", "warn");
      else if (s.moving) nt.set((s.lim ? "tan α = " + X.fx(Math.tan(A), 2) + " > μs = " + X.fx(ms.value, 2) + " : le bloc glisse. " : "tan α = " + X.fx(Math.tan(A), 2) + " ≤ μs, mais le bloc glisse déjà : seul μc compte. ") + (s.a > 0.005 ? "Il accélère (tan α > μc) : " : s.a < -0.005 ? "Il ralentit (tan α < μc) : " : "Vitesse constante (tan α = μc) : ") + "a = g·(sin α − μc·cos α) = " + X.fx(s.a, 2) + " m/s², et f = μc·N = " + X.fx(s.f, 1) + " N.", "");
      else if (s.butee) nt.set("tan α = " + X.fx(Math.tan(A), 2) + " > μs = " + X.fx(ms.value, 2) + " : le bloc a glissé jusqu'à la butée. Le frottement vaut au plus μs·N = " + X.fx(s.f, 1) + " N ; la butée fournit le reste : R<sub>butée</sub> = P∥ − f = " + X.fx(s.Pp - s.f, 1) + " N.", "");
      else nt.set("tan α = " + X.fx(Math.tan(A), 2) + " ≤ μs = " + X.fx(ms.value, 2) + " : équilibre. Le frottement statique compense exactement P∥ : f = " + X.fx(s.f, 1) + " N (au plus μs·N = " + X.fx(ms.value * s.N, 1) + " N).", "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){
        st.dt += dt;
        if (st.ph === 0){ if (al.value < 60 && Math.tan(al.value * Math.PI / 180) <= ms.value + 1e-9) { st.acc = (st.acc || 0) + dt; if (st.acc >= 0.18){ st.acc = 0; al.set(Math.min(60, Math.round(al.value) + 1)); } } else st.ph = 1; }
        else if (st.ph === 1 && st.s >= G.smax - 1e-9){ st.wait += dt; if (st.wait > 1.0){ st.ph = 2; st.wait = 0; st.p2 = 0; st.a2 = al.value; } }
        else if (st.ph === 2){ st.p2 += dt; al.set(D.lerp(st.a2, 8, D.ease(st.p2 / 1.2))); if (st.p2 >= 1.2){ st.ph = 0; st.s = 0; st.v = 0; al.set(8); } }
      }
      var s = sol();
      if (s.moving && st.s < G.smax){ var h = dt * SLOW; st.v = Math.max(0, st.v + s.a * h); if (st.v <= 0 && !s.lim) st.v = 0; st.s = Math.min(G.smax, st.s + st.v * h); if (st.s >= G.smax) st.v = 0; }
      if (!demo.on && st.s >= G.smax - 1e-9){ st.wait += dt; if (st.wait > 1){ st.wait = 0; st.s = 0; st.v = 0; } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c05-tir", ch: "c05", tag: "Projectile",
  titre: "Tir oblique : x(t) uniforme, y(t) uniformément accéléré",
  resume: "Angle, vitesse, hauteur → trajectoire, portée, flèche. Atteins la cible.",
  but: "Règle l'angle et la vitesse, puis tire. Atteins la cible (à ± 2 m). Essaie deux angles complémentaires (par exemple 30° et 60°) : que remarques-tu sur la portée ? Regarde les deux petits graphes de vitesse.",
  aRetenir: "Sans frottement : v<sub>x</sub> = v₀·cos α reste constante ; v<sub>y</sub> = v₀·sin α − g·t varie linéairement. Portée (départ au sol) R = v₀²·sin(2α)/g, maximale à 45°. Flèche H = v₀²·sin²α/(2g).",
  piege: "À une vitesse de départ donnée, α et 90° − α donnent la même portée (si le départ est au sol), mais pas la même flèche ni la même durée. Au sommet, v<sub>y</sub> = 0 mais v<sub>x</sub> ≠ 0 : la vitesse n'est pas nulle.",
  build: function(k, S){
    var c = k.canvas(300), gr = k.canvas(150);
    var al = k.slider("Angle de tir", 5, 85, 1, 45, "°");
    var v0 = k.slider("Vitesse initiale", 5, 40, 1, 25, "m/s");
    var h0 = k.slider("Hauteur de départ", 0, 20, 1, 0, "m");
    var cp = k.toggle("Montrer l'angle complémentaire (90° − α)", false);
    var ro = k.readouts(["Portée", "Flèche (hauteur max)", "Durée du vol", "Vitesse à l'arrivée", "vₓ (constante)"]);
    var cibles = [25, 45, 70, 100], ci = 0, nt = k.note("", ""), wins = 0, tries = 0, counted = true;
    k.button("Nouvelle cible", function(){ ci = (ci + 1) % cibles.length; tt = 0; counted = true; });
    var tt = 0, lp = k.loop(function(dt){ tt += dt; var T = calc(al.value).T; if (!counted && tt >= T){ counted = true; tries++; if (Math.abs(calc(al.value).R - cibles[ci]) <= 2) wins++; } if (tt > T + 0.3) lp.pause(); k.redraw(); });
    k.button("Tirer", function(){ tt = 0; counted = false; lp.play(); }, true);
    function calc(a){
      var A = a * Math.PI / 180, g = P5.g, vy = v0.value * Math.sin(A), vx = v0.value * Math.cos(A), H = h0.value;
      var T = (vy + Math.sqrt(vy * vy + 2 * g * H)) / g;
      return {vx: vx, vy: vy, T: T, R: vx * T, Hm: H + vy * vy / (2 * g), vend: Math.sqrt(v0.value * v0.value + 2 * g * H)};
    }
    function nice(x){ var p = Math.pow(10, Math.floor(Math.log10(x))), m = x / p; return (m <= 1.5 ? 1 : m <= 3.5 ? 2 : m <= 7.5 ? 5 : 10) * p; }
    var G = {x: 0, y: 0, ox: 0, oy: 0, kv: 4};
    /* manipulation directe : on tire la pointe du vecteur vitesse de départ (angle et vitesse) */
    P5x.drag(c, k, function(){ return [{x: G.x, y: G.y, r: 34, set: function(px, py){ var dx = px - G.ox, dy = G.oy - py; if (dx < 4) dx = 4; al.set(Math.round(P5.clamp(Math.atan2(dy, dx) * 180 / Math.PI, 5, 85))); v0.set(Math.round(P5.clamp(Math.hypot(dx, dy) / G.kv, 5, 40))); }}]; });
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, g = P5.g, r = calc(al.value), r2 = calc(90 - al.value);
      P5x.sky(c, "#e9f3fc", "#f7fbff");
      var xm = Math.max(r.R, cp.value ? r2.R : 0, cibles[ci], 20) * 1.1, ym = Math.max(r.Hm, cp.value ? r2.Hm : 0, 8) * 1.15;
      var L = 40, B = 34, u = Math.min((c.W - L - 16) / xm, (c.H - B - 16) / ym);
      function X(x){ return L + x * u; } function Y(y){ return c.H - B - y * u; }
      var step = nice(xm / 6);
      ctx.fillStyle = "#cfe6cf"; ctx.fillRect(0, c.H - B, c.W, B); ctx.fillStyle = "#8fbf93"; ctx.fillRect(0, c.H - B, c.W, 3);
      ctx.fillStyle = "#5f6b7a"; ctx.font = "600 11.5px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (var gx = 0; gx <= xm; gx += step){ S.draw.line(c, X(gx), c.H - B, X(gx), c.H - B + 5, pal.grey, 1.2); ctx.fillText(S.fmt(gx, 0), X(gx), c.H - B + 8); }
      S.draw.text(c, "x (m)", c.W - 12, c.H - 9, {size: 11.5, color: pal.grey, align: "right"});
      if (h0.value > 0){ ctx.fillStyle = P5x.lin(ctx, 0, Y(h0.value), 0, c.H - B, [[0, "#b9a07c"], [1, "#8d7655"]]); ctx.fillRect(L - 18, Y(h0.value), 18, h0.value * u); }
      function path(rr, col, dash, tmax){
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.6; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath();
        for (var i = 0; i <= 120; i++){ var t = Math.min(rr.T, tmax == null ? rr.T : tmax) * i / 120, x = rr.vx * t, y = h0.value + rr.vy * t - 0.5 * g * t * t; if (i === 0) ctx.moveTo(X(x), Y(y)); else ctx.lineTo(X(x), Y(Math.max(y, 0))); }
        ctx.stroke(); ctx.restore();
      }
      path(r, "rgba(31,75,158,.28)", [6, 5]); if (cp.value) path(r2, pal.red, [6, 4]);
      if (tt > 0) path(r, pal.acc, null, tt);
      /* cible : disque tricolore posé au sol */
      var D = cibles[ci], tw = Math.max(5, 4 * u), okHit = Math.abs(r.R - D) <= 2;
      ctx.fillStyle = "rgba(46,107,85,.22)"; ctx.fillRect(X(D - 2), c.H - B - 9, X(D + 2) - X(D - 2), 9);
      [[1, "#c0321d"], [0.66, "#fff"], [0.33, "#c0321d"]].forEach(function(e){ ctx.fillStyle = e[1]; ctx.beginPath(); ctx.ellipse(X(D), c.H - B - 2, Math.max(6, 2.8 * u) * e[0], 6 * e[0], 0, 0, 7); ctx.fill(); });
      P5x.tag(c, "cible " + D + " m", X(D), c.H - B - 34, pal.green, {size: 11.5});
      /* canon / vecteur vitesse de départ */
      var kv = Math.min(4, 90 / Math.max(v0.value, 1) + 1.2) , ox = X(0), oy = Y(h0.value), A = al.value * Math.PI / 180, len = v0.value * 3.2;
      G.kv = 3.2; G.ox = ox; G.oy = oy; G.x = ox + len * Math.cos(A); G.y = oy - len * Math.sin(A);
      P5.vec(c, ox, oy, G.x, G.y, pal.amber, "", {w: 3});
      P5x.handle(c, G.x, G.y, pal.amber, 7.5);
      ctx.save(); ctx.translate(ox, oy); ctx.rotate(-A); ctx.fillStyle = "#4b5868"; P5x.rr(ctx, -4, -5, 24, 10, 3); ctx.fill(); ctx.restore(); S.draw.dot(c, ox, oy, 6, "#33405a");
      P5x.tag(c, S.fmt(al.value, 0) + " ° · " + S.fmt(v0.value, 0) + " m/s", ox + 14, Math.max(24, oy + 16), "#8a5200", {align: "left", size: 11});
      /* balle */
      var t = Math.min(tt, r.T), bx = r.vx * t, by = h0.value + r.vy * t - 0.5 * g * t * t;
      if (tt > 0){ P5x.ball(c, X(bx), Y(Math.max(by, 0)) - 0, 7, pal.amber);
        if (tt < r.T){ P5.vec(c, X(bx), Y(by), X(bx) + r.vx * 2.2, Y(by), pal.green, "", {w: 2.2}); P5.vec(c, X(bx), Y(by), X(bx), Y(by) - (r.vy - g * t) * 2.2, pal.red, "", {w: 2.2}); } }
      P5x.hint(c, "Tire la pointe orange : angle et vitesse · " + wins + " touché(s) sur " + tries, {y: 14, size: 11.5});
      if (tt >= r.T && tt > 0) P5x.banner(c, okHit ? "Touché !" : "Portée " + S.fmt(r.R, 1) + " m : " + (r.R < D ? "trop court" : "trop long"), okHit ? pal.green : pal.red, 38);
      /* graphe vitesses */
      gr.clear();
      var vm = Math.max(v0.value, Math.abs(r.vy - g * r.T), 10) * 1.05, ax = S.draw.axes(gr, {x0: 0, x1: Math.max(r.T, 1), y0: -vm, y1: vm, xl: "t (s)", yl: "v (m/s)", l: 46});
      S.draw.line(gr, ax.X(0), ax.Y(r.vx), ax.X(r.T), ax.Y(r.vx), pal.green, 2.8);
      S.draw.line(gr, ax.X(0), ax.Y(r.vy), ax.X(r.T), ax.Y(r.vy - g * r.T), pal.red, 2.8);
      P5x.tag(gr, "vₓ constante", ax.X(r.T) - 6, ax.Y(r.vx) - 12, pal.green, {size: 11, align: "right"}); P5x.tag(gr, "v_y diminue de g chaque seconde", ax.X(r.T) - 6, ax.Y(r.vy - g * r.T) + 14, pal.red, {size: 11, align: "right"});
      if (tt > 0) S.draw.dot(gr, ax.X(t), ax.Y(r.vy - g * t), 5, pal.red);
      ro.set(0, S.fmt(r.R, 1) + " m"); ro.set(1, S.fmt(r.Hm, 1) + " m"); ro.set(2, S.fmt(r.T, 2) + " s"); ro.set(3, S.fmt(r.vend, 1) + " m/s"); ro.set(4, S.fmt(r.vx, 1) + " m/s");
      nt.set("<b>Cible à " + D + " m.</b> " + (okHit ? "Touché : portée " + S.fmt(r.R, 1) + " m. Y a-t-il un second angle qui marche aussi ?" : "Portée actuelle : " + S.fmt(r.R, 1) + " m (" + (r.R < D ? "trop court" : "trop long") + ")."), okHit ? "ok" : "");
    });
  }
});

SFA.sim({
  id: "p5-c05-blocs", ch: "c05", tag: "Course",
  titre: "Course de blocs sur une pente : quel matériau gagne ?",
  resume: "Trois blocs de matériaux différents sur la même rampe : qui démarre, qui arrive le premier ?",
  but: "Trois blocs sont lâchés en même temps sur une rampe de 3 m, chacun sur son couloir. Choisis le couple de matériaux de chaque bloc et règle l'angle (curseur, ou tire le haut de la rampe). Certains ne démarrent pas ! Teste aussi la face étroite du bloc 1 : change-t-elle quelque chose ? Pour aller plus loin : le modèle du frottement solide (μ<sub>s</sub>, μ<sub>c</sub>) dépasse le programme de Première.",
  aRetenir: "Un bloc glisse seulement si tan α > μ<sub>s</sub> ; alors a = g·(sin α − μ<sub>c</sub>·cos α) et le temps de descente vaut t = √(2L/a). Plus μ<sub>c</sub> est petit, plus a est grand. La masse et la surface de contact ne comptent pas dans le modèle du frottement sec.",
  piege: "Un bloc qui ne démarre pas n'est pas « sans force » : le frottement statique équilibre P∥. Et le coefficient dépend du couple de matériaux (pas d'un seul) ; les valeurs données ici sont des ordres de grandeur arrondis.",
  build: function(k, S){
    var D = LABC, X = PLF, C = X.C, c = X.canvas(k, 0.98, 1.5);
    var mats = [["rub", "Caoutchouc sur béton (μs 1,0 ; μc 0,8)"], ["bois", "Bois sur bois (μs 0,5 ; μc 0,3)"], ["acier", "Acier sur acier sec (μs 0,7 ; μc 0,5)"], ["tef", "Téflon sur acier (μs 0,05 ; μc 0,04)"], ["glace", "Acier sur glace (μs 0,03 ; μc 0,02)"]];
    var val = {rub:[1.0, 0.8], bois:[0.5, 0.3], acier:[0.7, 0.5], tef:[0.05, 0.04], glace:[0.03, 0.02]};
    var nom = {rub:"Caoutchouc / béton", bois:"Bois / bois", acier:"Acier / acier", tef:"Téflon / acier", glace:"Acier / glace"};
    var tex = {rub:"#2d3138", bois:"#b98a52", acier:"#9aa4b1", tef:"#e9edf1", glace:"#a8c8de"};
    function stop(){ demo.stop(); }
    var al = k.slider("Angle de la pente", 5, 50, 1, 30, "°", function(){ stop(); race(); });
    var s1 = k.select("Bloc 1 (bleu)", mats, "bois", function(){ stop(); race(); }), s2 = k.select("Bloc 2 (rouge)", mats, "tef", function(){ stop(); race(); }), s3 = k.select("Bloc 3 (vert)", mats, "rub", function(){ stop(); race(); });
    var etr = k.toggle("Bloc 1 posé sur sa face étroite (surface ÷ 4)", false, stop);
    var demo = D.demo(k, function(){ st.ri = 0; al.set(30); race(); });
    k.button("Départ !", function(){ race(); }, true);
    var ro = k.readouts(["Bloc 1", "Bloc 2", "Bloc 3"]);
    var nt = k.note("", "");
    var LM = 3, SLOWX = 2, COL = ["#1a5fa8", "#c8372d", "#0f7a5c"], NAMES = ["bleu", "rouge", "vert"];
    var st = {T:0, t:0, hold:0, ri:0, touched:false}, G = {ax:0, ay:0, hx:0, hy:0};
    function race(){ st.t = 0; st.hold = 0; }
    function res(sel){ var A = al.value * Math.PI / 180, g = X.g, v = val[sel.value], slide = Math.tan(A) > v[0] + 1e-12, a = slide ? g * (Math.sin(A) - v[1] * Math.cos(A)) : 0; return {slide:slide, a:a, T:slide ? Math.sqrt(2 * LM / a) : Infinity, v:v, key:sel.value}; }
    X.drag(c, function(){ return [{x:G.hx, y:G.hy, r:28, cur:"ns-resize", set:function(p){ al.set(Math.round(D.clamp(Math.atan2(G.ay - p.y, Math.max(1, p.x - G.ax)) * 180 / Math.PI, 5, 50))); race(); k.redraw(); }}]; }, function(){ demo.stop(); st.touched = true; });
    function poly(ctx, pts, fill, stroke){ ctx.beginPath(); pts.forEach(function(p, i){ if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); if (fill){ ctx.fillStyle = fill; ctx.fill(); } if (stroke){ ctx.strokeStyle = stroke; ctx.lineWidth = 1.2; ctx.lineJoin = "round"; ctx.stroke(); } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, A = al.value * Math.PI / 180, R = [res(s1), res(s2), res(s3)], i;
      c.clear(); D.bg(ctx, W, H, 24);
      var order = [0, 1, 2].filter(function(j){ return R[j].slide; }).sort(function(p, q){ return R[p].T - R[q].T; });
      /* ---- carte du haut ---- */
      var hh = mob ? 66 : 60; D.card(ctx, 10, 10, W - 20, hh);
      var fin = order.length && st.t >= R[order[0]].T;
      D.T(ctx, fin ? "1er : bloc " + NAMES[order[0]] + " en " + X.fx(R[order[0]].T, 2) + " s" : order.length ? "t = " + X.fx(st.t, 2) + " s" : "aucun bloc ne glisse", 26, 10 + hh * 0.38, {s:mob ? 20 : 23, w:800, a:"left", c:fin ? COL[order[0]] : D.INK});
      D.T(ctx, "rampes de 3 m à " + X.fx(al.value, 0) + "° · tan α = " + X.fx(Math.tan(A), 2) + " · ralenti ×" + SLOWX, 26, 10 + hh * 0.76, {s:12, w:600, a:"left", c:D.MUT});
      if (fin && !mob) D.T(ctx, "t = " + X.fx(st.t, 2) + " s", W - 26, 10 + hh * 0.38, {s:14, w:800, a:"right", c:D.INK});
      /* ---- trois rampes identiques, vues de profil, décalées vers le haut : une par bloc ---- */
      var cardH = mob ? 82 : 70, sy0 = 10 + hh + 12, sy1 = H - cardH - 22, dy = mob ? 50 : 62, dx = mob ? 10 : 14, LS = 3.6, mx = 16;
      var Lpx = Math.min((W - 2 * mx - 2 * dx - 10) / Math.cos(A), (sy1 - sy0 - 2 * dy - 36) / Math.sin(A)), Lx = Lpx * Math.cos(A), Hh = Lpx * Math.sin(A), pxm = Lpx / LS;
      var ax = (W - Lx - 2 * dx) / 2, ay = sy1 - 4, u = [Math.cos(A), -Math.sin(A)], n = [-Math.sin(A), -Math.cos(A)];
      G.ax = ax; G.ay = ay; G.hx = ax + Lx; G.hy = ay - Hh;
      function P2(k, sv, h){ return [ax + k * dx + u[0] * sv * pxm + n[0] * h, ay - k * dy + u[1] * sv * pxm + n[1] * h]; }
      var sStart = 3.3, sEnd = sStart - LM, bl = 0.36 * pxm, bhh = mob ? 24 : 28;
      var TAGS = [];
      for (i = 2; i >= 0; i--){
        var k0 = [ax + i * dx, ay - i * dy], k1 = [k0[0] + Lx, k0[1]], k2 = [k0[0] + Lx, k0[1] - Hh], sh = 0.06 * i;
        if (i === 0) D.shadow(ctx, k0[0] + Lx * 0.55, ay + 5, Lx * 0.6, 8, 0.2);
        if (D.dk(ctx)){ var c0 = ["#2c3646", "#263040", "#212a38"][i]; D.raw(ctx, function(){ poly(ctx, [k0, k1, k2], D.lin(ctx, 0, k2[1], 0, k0[1], [[0, c0], [1, "#151c27"]]), "rgba(150,180,230,.3)"); }); }
        else poly(ctx, [k0, k1, k2], D.lin(ctx, 0, k2[1], 0, k0[1], [[0, D.shade("#dfe5ec", sh)], [1, D.shade("#c4ccd8", sh)]]), "rgba(19,35,58,.45)");
        D.line(ctx, [k0, k2], D.shade(COL[i], 0.15), 3);
        /* départ et arrivée (damier) sur la pente */
        var fa = P2(i, sEnd - 0.2, 0); for (var q = 0; q < 4; q++){ var s0 = sEnd - 0.26 + 0.06 * (q % 2), hq = 5 * Math.floor(q / 2); poly(ctx, [P2(i, s0, hq), P2(i, s0 + 0.06, hq), P2(i, s0 + 0.06, hq + 5), P2(i, s0, hq + 5)], "#26303d"); }
        D.line(ctx, [P2(i, sStart + 0.2, 0), P2(i, sStart + 0.2, 12)], "rgba(19,35,58,.5)", 2);
        /* bloc, posé à plat dans son couloir */
        var r = R[i], dist = r.slide ? Math.min(0.5 * r.a * st.t * st.t, LM) : 0, sc = sStart - dist, nar = i === 0 && etr.value, blv = nar ? bl * 0.55 : bl, bhv = nar ? bhh * 1.8 : bhh;
        var ctr = P2(i, sc, bhv / 2);
        D.shadow(ctx, ctr[0] - n[0] * bhv / 2, ctr[1] - n[1] * bhv / 2 + 2, blv * 0.55, 3, 0.22);
        X.block(ctx, ctr[0], ctr[1], blv, bhv, -A, COL[i], {r:3});
        var sm0 = P2(i, sc - blv / pxm / 2, 0), sm1 = P2(i, sc + blv / pxm / 2, 0); D.line(ctx, [sm0, sm1], tex[r.key], 4);
        D.T(ctx, "" + (i + 1), ctr[0], ctr[1], {s:12, w:800, c:"#ffffff"});
        if (r.slide && st.t >= r.T){ var tp = P2(i, sc + blv / pxm / 2 + 0.14, bhv * 0.5); TAGS.push([X.fx(r.T, 2) + " s", tp[0], tp[1], {s:12, c:COL[i], a:"left"}]); }
        else if (!r.slide){ var tq = P2(i, sc, bhv + 15); TAGS.push(["immobile", tq[0], tq[1], {s:11, c:D.MUT}]); }
      }
      TAGS.forEach(function(q){ D.tag(ctx, q[0], q[1], q[2], q[3]); });
      if (!demo.on && !st.touched) X.grip(ctx, G.hx, G.hy, D.INK, st.T);
      X.arc(ctx, ax, ay, 42, -A, 0, "#b45309", 2); D.T(ctx, "α", ax + 52 * Math.cos(A / 2) + 4, ay - 52 * Math.sin(A / 2), {s:14, w:800, c:"#b45309", halo:"#ffffff"});
      /* ---- classement en gros : 1er / 2e / 3e ---- */
      var ky = H - cardH - 10, cw = (W - 20) / 3; D.card(ctx, 10, ky, W - 20, cardH);
      var ranks = order.concat([0, 1, 2].filter(function(j){ return !R[j].slide; }));
      ranks.forEach(function(j, p){ var x0 = 10 + p * cw + (mob ? 10 : 12), r = R[j], done = r.slide && st.t >= r.T;
        if (!r.slide){ D.T(ctx, (j + 1) + " · immobile", x0, ky + 22, {s:mob ? 14 : 18, w:800, a:"left", c:COL[j]}); }
        else { D.T(ctx, p === 0 ? "1er" : (p + 1) + "e", x0, ky + 22, {s:mob ? 18 : 22, w:800, a:"left", c:COL[j]});
          var tt = done ? X.fx(r.T, 2) + " s" : "…";
          if (mob) D.T(ctx, tt, x0, ky + 45, {s:15, w:800, a:"left", c:D.INK}); else D.T(ctx, tt, x0 + 52, ky + 22, {s:16, w:800, a:"left", c:D.INK}); }
        D.T(ctx, (j + 1) + " · " + (mob ? nom[r.key].split(" / ")[0] : nom[r.key]), x0, ky + (mob ? 66 : 48), {s:11, w:700, a:"left", c:D.MUT}); });
      for (var j0 = 0; j0 < 3; j0++) ro.set(j0, R[j0].slide ? "t = " + X.fx(R[j0].T, 2) + " s (a = " + X.fx(R[j0].a, 2) + " m/s²)" : "ne démarre pas");
      nt.set(!order.length ? "Aucun bloc ne glisse : tan α = " + X.fx(Math.tan(A), 2) + " est inférieur ou égal à tous les μs. Augmente l'angle." : "Gagnant sur 3 m : bloc " + NAMES[order[0]] + " en " + X.fx(R[order[0]].T, 2) + " s. Seuil : un bloc glisse si tan α = " + X.fx(Math.tan(A), 2) + " dépasse son μs." + (etr.value ? " Le bloc 1 sur sa face étroite a exactement le même temps." : ""), !order.length ? "warn" : "");
    }
    k.draw(render);
    var ANG = [30, 50, 20];
    var lp = k.loop(function(dt){
      st.T += dt; var R = [res(s1), res(s2), res(s3)], tend = 0, any = false;
      R.forEach(function(r){ if (r.slide){ any = true; tend = Math.max(tend, r.T); } });
      if (!any) tend = 2.5; tend = Math.min(tend, 8);
      if (st.t < tend) st.t = Math.min(tend, st.t + dt / SLOWX);
      else { st.hold += dt; if (st.hold > 2.2){ if (demo.on){ st.ri = (st.ri + 1) % ANG.length; al.set(ANG[st.ri]); } race(); } }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c05-golf", ch: "c05", tag: "Réaliste",
  titre: "Balle de golf : trajectoire idéale et trajectoire avec l'air",
  resume: "Active la résistance de l'air et compare à la parabole du vide.",
  but: "Frappe une balle de golf. Compare la parabole idéale (pointillés) à la trajectoire avec résistance de l'air (trait plein). Trouve l'angle qui donne la plus grande portée dans chaque cas.",
  aRetenir: "Sans frottement, la portée maximale s'obtient à 45° et la trajectoire est une parabole symétrique. Avec la résistance de l'air, la portée est nettement plus petite, la trajectoire est dissymétrique (descente plus raide) et l'angle optimal est inférieur à 45°.",
  piege: "Les formules du tir oblique (portée = v₀²·sin 2α/g) sont des modèles du vide : à 65 m/s, une balle de golf perd souvent 40 à 60 % de sa portée à cause de l'air. Ce modèle ne contient pas la rotation de la balle (backspin), qui la fait voler plus loin dans la réalité.",
  build: function(k, S){
    var c = k.canvas(290);
    var v0 = k.slider("Vitesse initiale", 20, 80, 1, 65, "m/s");
    var al = k.slider("Angle de tir", 5, 80, 1, 20, "°");
    var air = k.toggle("Résistance de l'air (trajectoire réelle)", true);
    var ro = k.readouts(["Portée idéale (vide)", "Portée avec l'air", "Flèche avec l'air", "Durée avec l'air", "Angle optimal avec l'air", "Perte de portée"]);
    var nt = k.note("", ""), tt = 0, G = {x: 0, y: 0, ox: 0, oy: 0};
    var lp = k.loop(function(dt){ tt += dt * 1.6; if (tt > 12) lp.pause(); k.redraw(); });
    k.button("Frapper la balle", function(){ tt = 0; lp.play(); }, true);
    var KD = 0.5 * 1.2 * 0.25 * 1.432e-3 / 0.0459;
    function fly(V, aDeg, kd){
      var a = aDeg * Math.PI / 180, x = 0, y = 0, vx = V * Math.cos(a), vy = V * Math.sin(a), dt = 0.01, t = 0, pts = [[0, 0, 0]], hm = 0, g = P5.g;
      function f(s){ var v = Math.hypot(s[2], s[3]); return [s[2], s[3], -kd * v * s[2], -g - kd * v * s[3]]; }
      var s = [x, y, vx, vy];
      for (var i = 0; i < 4000; i++){
        var k1 = f(s), s2 = s.map(function(z, j){ return z + k1[j] * dt / 2; }), k2 = f(s2), s3 = s.map(function(z, j){ return z + k2[j] * dt / 2; }), k3 = f(s3), s4 = s.map(function(z, j){ return z + k3[j] * dt; }), k4 = f(s4);
        var n = s.map(function(z, j){ return z + dt / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]); });
        t += dt; if (n[1] < 0){ var fr = s[1] / (s[1] - n[1]); pts.push([s[0] + (n[0] - s[0]) * fr, 0, t - dt + dt * fr]); return {pts: pts, R: s[0] + (n[0] - s[0]) * fr, H: hm, T: t - dt + dt * fr}; }
        s = n; hm = Math.max(hm, s[1]); if (i % 5 === 0) pts.push([s[0], s[1], t]);
      }
      return {pts: pts, R: s[0], H: hm, T: t};
    }
    /* manipulation directe : on tire la pointe du vecteur de frappe (angle et vitesse) */
    P5x.drag(c, k, function(){ return [{x: G.x, y: G.y, r: 34, set: function(px, py){ var dx = Math.max(4, px - G.ox), dy = G.oy - py; al.set(Math.round(P5.clamp(Math.atan2(dy, dx) * 180 / Math.PI, 5, 80))); v0.set(Math.round(P5.clamp(Math.hypot(dx, dy) / 1.1, 20, 80))); tt = 0; lp.play(); }}]; });
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx;
      var vac = fly(v0.value, al.value, 0), real = fly(v0.value, al.value, KD);
      P5x.sky(c, "#d9ecfb", "#f3f9ff");
      var xm = Math.max(vac.R, 30) * 1.05, ym = Math.max(vac.H, 10) * 1.15, L = 40, B = 38, u = Math.min((c.W - L - 14) / xm, (c.H - B - 14) / ym);
      function X(x){ return L + x * u; } function Y(y){ return c.H - B - y * u; }
      /* nuages et fairway */
      ctx.fillStyle = "rgba(255,255,255,.8)"; [[0.2, 0.18, 22], [0.62, 0.1, 30], [0.85, 0.26, 18]].forEach(function(q){ ctx.beginPath(); ctx.ellipse(c.W * q[0], c.H * q[1] + 10, q[2] * 1.8, q[2] * 0.6, 0, 0, 7); ctx.fill(); });
      ctx.fillStyle = P5x.lin(ctx, 0, c.H - B, 0, c.H, [[0, "#7fc98b"], [1, "#4da560"]]); ctx.fillRect(0, c.H - B, c.W, B);
      var st = xm > 300 ? 100 : xm > 150 ? 50 : 25;
      ctx.fillStyle = "#fff"; ctx.font = "700 11.5px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "top";
      for (var gx = 0; gx <= xm; gx += st){ S.draw.line(c, X(gx), c.H - B, X(gx), c.H - B + 6, "rgba(255,255,255,.8)", 1.5); ctx.fillText(S.fmt(gx, 0), X(gx), c.H - B + 10); }
      S.draw.text(c, "x (m)", c.W - 12, c.H - 8, {align: "right", size: 11.5, color: "#fff"});
      function draw(pts, col, dash, tmax){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); var first = true; pts.forEach(function(p){ if (tmax != null && p[2] > tmax) return; if (first){ ctx.moveTo(X(p[0]), Y(p[1])); first = false; } else ctx.lineTo(X(p[0]), Y(p[1])); }); ctx.stroke(); ctx.restore(); }
      draw(vac.pts, "rgba(90,100,115,.7)", [7, 5]); if (air.value) draw(real.pts, "rgba(31,75,158,.3)", [2, 5]);
      P5x.tag(c, "idéale (vide)", X(vac.R / 2), Y(vac.H) - 14, "#4b5868", {size: 11});
      if (air.value) P5x.tag(c, "avec l'air", X(real.R) - 10, Y(real.H * 0.42), pal.acc, {size: 11, align: "right"});
      /* balle animée sur la trajectoire choisie */
      var tr = air.value ? real : vac;
      if (tt > 0){ draw(tr.pts, air.value ? pal.acc : "#4b5868", null, tt);
        var q = tr.pts[0]; for (var i = 0; i < tr.pts.length; i++){ if (tr.pts[i][2] <= tt) q = tr.pts[i]; else break; }
        var q2 = tt >= tr.T ? tr.pts[tr.pts.length - 1] : q; P5x.ball(c, X(q2[0]), Y(q2[1]) - 4, 4.5, "#fff"); }
      /* club : vecteur de frappe */
      var A = al.value * Math.PI / 180, len = v0.value * 1.1; G.ox = X(0); G.oy = Y(0); G.x = G.ox + len * Math.cos(A); G.y = G.oy - len * Math.sin(A);
      P5.vec(c, G.ox, G.oy - 2, G.x, G.y, "#e07a1f", "", {w: 3}); P5x.handle(c, G.x, G.y, "#e07a1f", 7.5); S.draw.dot(c, G.ox, G.oy - 2, 4.5, "#fff");
      P5x.tag(c, S.fmt(al.value, 0) + " ° · " + S.fmt(v0.value, 0) + " m/s", G.ox + 12, G.oy - 24 < 24 ? G.oy + 18 : G.oy + 18, "#8a5200", {align: "left", size: 11, fill: "rgba(255,255,255,.9)"});
      P5x.hint(c, "Tire la pointe orange · hauteur affichée " + S.fmt(ym, 0) + " m", {y: 14, size: 11.5, color: "#4b5868"});
      var best = 5, bR = 0; for (var a = 5; a <= 60; a += 1){ var rr = fly(v0.value, a, KD).R; if (rr > bR){ bR = rr; best = a; } }
      ro.set(0, S.fmt(vac.R, 1) + " m"); ro.set(1, air.value ? S.fmt(real.R, 1) + " m" : "—"); ro.set(2, air.value ? S.fmt(real.H, 1) + " m" : "—"); ro.set(3, air.value ? S.fmt(real.T, 2) + " s" : "—");
      ro.set(4, air.value ? S.fmt(best, 0) + " ° (idéal : 45 °)" : "45 °"); ro.set(5, air.value ? S.fmt(100 * (1 - real.R / vac.R), 0) + " %" : "—");
      if (air.value) nt.set("Avec l'air : portée " + S.fmt(real.R, 0) + " m au lieu de " + S.fmt(vac.R, 0) + " m. Modèle simplifié : force de traînée F = k·v² (Cd constant = 0,25), sans portance due à la rotation.", "");
      else nt.set("Sans frottement : parabole parfaite, portée v₀²·sin(2α)/g = " + S.fmt(vac.R, 1) + " m. Active la résistance de l'air pour voir la trajectoire réelle (simplifiée).", "ok");
    });
  }
});
