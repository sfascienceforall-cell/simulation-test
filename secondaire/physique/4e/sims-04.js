/* Physique 4e · chapitre 4 · Énergie cinétique et potentielle */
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
var G = 9.8;
var NODES = [[0,30],[28,0],[58,20],[78,4],[100,30]];
function seg(x){ for (var i = 0; i < NODES.length - 1; i++) if (x <= NODES[i + 1][0]) return i; return NODES.length - 2; }
function trY(x){ var i = seg(x), a = NODES[i], b = NODES[i + 1]; return a[1] + (b[1] - a[1]) * (1 - Math.cos(Math.PI * (x - a[0]) / (b[0] - a[0]))) / 2; }
function trD(x){ var i = seg(x), a = NODES[i], b = NODES[i + 1]; return (b[1] - a[1]) / 2 * Math.sin(Math.PI * (x - a[0]) / (b[0] - a[0])) * Math.PI / (b[0] - a[0]); }
function agm(a, b){ for (var i = 0; i < 30; i++){ var t = (a + b) / 2; b = Math.sqrt(a * b); a = t; } return a; }

SFA.sim({
  id:"p4-c04-montagnes-russes", ch:"c04", tag:"Classique",
  titre:"Montagnes russes : barres Ec, Ep, Em",
  resume:"Un chariot sans frottement : l'énergie passe de potentielle à cinétique et inversement.",
  but:"Glisse la ligne verte (hauteur de départ) ou attrape le wagon pour le lâcher de plus haut ou de plus bas. Le chariot est lâché sans vitesse. Regarde les barres. Déplace aussi le niveau de référence de E<sub>p</sub>.",
  aRetenir:"Sans frottement, E<sub>m</sub> = E<sub>c</sub> + E<sub>p</sub> reste constante : E<sub>c</sub> = ½·m·v², E<sub>p</sub> = m·g·h. Le chariot ne peut jamais dépasser sa hauteur de départ. Sa vitesse ne dépend pas de sa masse.",
  piege:"E<sub>p</sub> dépend du niveau choisi pour h = 0 : changer de référence change E<sub>p</sub> (et E<sub>m</sub>), mais jamais E<sub>c</sub> ni les échanges d'énergie. Si la hauteur de départ est inférieure à celle d'une bosse, le chariot ne la franchit pas.",
  build:function(k,S){
    var c = PX.canvas(k, 0.64, 0.95), b = k.canvas(120), st = {x:0, u:0, t:0}, Gr = {};
    var H0, m, ref;
    function reset(){ var h = H0 ? H0.value : 24; st.x = 28 / Math.PI * Math.acos(Math.max(-1, 1 - (30 - h) / 15)); st.u = 0; }
    H0 = k.slider("Hauteur de départ", 5, 29, 1, 24, "m", function(){ reset(); lp.play(); });
    m = k.slider("Masse du chariot (avec passagers)", 100, 800, 50, 400, "kg");
    ref = k.slider("Niveau de référence (E<sub>p</sub> = 0) à", 0, 10, 1, 0, "m");
    var ro = k.readouts(["Hauteur h", "Vitesse v", "Ec", "Ep (rapportée au niveau choisi)"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){
      var n = Math.ceil(dt / 0.004), d = dt / n, i;
      st.t += dt;
      for (i = 0; i < n; i++){
        var yd = trD(st.x), q = Math.sqrt(1 + yd * yd);
        st.u += -G * yd / q * d; st.x += st.u / q * d;
        if (st.x < 0){ st.x = 0; st.u = Math.abs(st.u); } if (st.x > 100){ st.x = 100; st.u = -Math.abs(st.u); }
      }
      k.redraw();
    });
    k.button("▶ / ❚❚", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    k.button("↺ Relâcher", function(){ reset(); lp.play(); });
    reset(); lp.play();
    function setH(px, py){ H0.set(Math.max(5, Math.min(29, Math.round((Gr.gnd - py) / Gr.sc)))); reset(); lp.play(); }
    PX.drag(k, c, function(){ return [{x:Gr.x, y:Gr.y, r:14, set:setH}, {x:Gr.wx, y:Gr.wy, r:22, set:setH}]; });
    /* wagon : (0, 0) = point de contact sur le rail, x vers l'avant ; v = vitesse (bras levés quand ça va vite) */
    function wagon(ctx, Lw, v, t){
      var wr = Lw * 0.085, hb = Lw * 0.36, yb0 = -wr * 1.6, yt0 = yb0 - hb;
      /* passagers (derrière la carrosserie) */
      [[-0.2, "#2f7fd1", "#3b2a1c"], [0.16, "#e0a91a", "#c26a0c"]].forEach(function(p, j){
        var px = p[0] * Lw, hy = yt0 - Lw * 0.2, up = Math.min(1, Math.max(0, (v - 7) / 6)), wave = Math.sin(t * 9 + j * 2) * 0.25 * up;
        ctx.fillStyle = p[1]; PX.rr(ctx, px - Lw * 0.075, yt0 - Lw * 0.13, Lw * 0.15, Lw * 0.2, Lw * 0.05); ctx.fill();
        ctx.strokeStyle = p[1]; ctx.lineWidth = Lw * 0.045; ctx.lineCap = "round";
        [-1, 1].forEach(function(sg){ var ax = px + sg * Lw * 0.06, ay = yt0 - Lw * 0.1, ang = -Math.PI / 2 + sg * (0.35 + wave) * up + (1 - up) * sg * 1.2;
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + Math.cos(ang) * Lw * 0.15, ay + Math.sin(ang) * Lw * 0.15); ctx.stroke();
          ctx.fillStyle = "#f0c9a0"; ctx.beginPath(); ctx.arc(ax + Math.cos(ang) * Lw * 0.16, ay + Math.sin(ang) * Lw * 0.16, Lw * 0.028, 0, 6.2832); ctx.fill(); });
        ctx.fillStyle = "#f0c9a0"; ctx.beginPath(); ctx.arc(px, hy, Lw * 0.068, 0, 6.2832); ctx.fill();
        ctx.fillStyle = p[2]; ctx.beginPath(); ctx.arc(px - Lw * 0.008, hy - Lw * 0.018, Lw * 0.07, Math.PI * 1.02, Math.PI * 1.98); ctx.fill();
        if (j === 1){ ctx.beginPath(); ctx.moveTo(px - Lw * 0.06, hy - Lw * 0.02); ctx.quadraticCurveTo(px - Lw * 0.13 - up * Lw * 0.06, hy + Lw * 0.02, px - Lw * 0.1, hy + Lw * 0.07); ctx.lineWidth = Lw * 0.03; ctx.strokeStyle = p[2]; ctx.stroke(); }
        ctx.fillStyle = "#3b2a1c"; ctx.beginPath(); ctx.arc(px + Lw * 0.03, hy - Lw * 0.005, Lw * 0.009, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#3b2a1c"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(px + Lw * 0.03, hy + Lw * 0.02, Lw * 0.02 + up * Lw * 0.01, 0.2, Math.PI - 0.2); ctx.stroke();
      });
      /* barre de sécurité */
      ctx.strokeStyle = "#e3e7ed"; ctx.lineWidth = Lw * 0.03; ctx.beginPath(); ctx.moveTo(-Lw * 0.36, yt0 - Lw * 0.04); ctx.lineTo(Lw * 0.3, yt0 - Lw * 0.04); ctx.stroke();
      /* carrosserie */
      ctx.beginPath(); ctx.moveTo(-Lw * 0.48, yb0); ctx.lineTo(Lw * 0.36, yb0); ctx.quadraticCurveTo(Lw * 0.52, yb0, Lw * 0.5, yt0 + hb * 0.25);
      ctx.quadraticCurveTo(Lw * 0.47, yt0 - hb * 0.05, Lw * 0.34, yt0); ctx.lineTo(-Lw * 0.42, yt0); ctx.quadraticCurveTo(-Lw * 0.5, yt0, -Lw * 0.5, yt0 + hb * 0.25); ctx.lineTo(-Lw * 0.5, yb0 - 2); ctx.closePath();
      var gb = ctx.createLinearGradient(0, yt0, 0, yb0); gb.addColorStop(0, "#f05a44"); gb.addColorStop(0.55, "#c0321d"); gb.addColorStop(1, "#7f1d10");
      ctx.fillStyle = gb; ctx.fill(); ctx.strokeStyle = "#5c140a"; ctx.lineWidth = 1.2; ctx.stroke();
      ctx.fillStyle = "#f4c542"; ctx.fillRect(-Lw * 0.48, yt0 + hb * 0.42, Lw * 0.95, hb * 0.14);
      ctx.fillStyle = "rgba(255,255,255,.35)"; PX.rr(ctx, -Lw * 0.4, yt0 + hb * 0.1, Lw * 0.7, hb * 0.16, hb * 0.08); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(Lw * 0.44, yt0 + hb * 0.62, Lw * 0.035, 0, 6.2832); ctx.fill();
      /* bogies et roues */
      ctx.fillStyle = "#3c4756"; ctx.fillRect(-Lw * 0.42, yb0 - 1, Lw * 0.84, wr * 0.8);
      [-0.3, 0.3].forEach(function(q){ var wx = q * Lw, ga = st.x * 2.1;
        ctx.fillStyle = "#1c2433"; ctx.beginPath(); ctx.arc(wx, -wr, wr, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#aab4c3"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(wx - Math.cos(ga) * wr * 0.7, -wr - Math.sin(ga) * wr * 0.7); ctx.lineTo(wx + Math.cos(ga) * wr * 0.7, -wr + Math.sin(ga) * wr * 0.7); ctx.stroke();
        ctx.fillStyle = "#aab4c3"; ctx.beginPath(); ctx.arc(wx, -wr, wr * 0.3, 0, 6.2832); ctx.fill(); });
    }
    k.draw(function(){
      var P = SFA.draw.palette, M = m.value, R = ref.value, Hh = H0.value, y = trY(st.x), ph = PX.phone(c);
      var pad = 12, gnd = c.H - 26, Lw = Math.max(56, Math.min(100, c.W * 0.16)), sc = (gnd - Lw * 0.8 - 8) / 30, RX = function(x){ return pad + x / 100 * (c.W - 2 * pad); }, RY = function(h){ return gnd - h * sc; };
      var ctx = c.ctx, x, i;
      c.clear();
      /* ciel, soleil, nuages qui dérivent, collines, parc */
      PX.bg(c, "#8fc3ee", "#e6f2fb");
      S.draw.glow(c, c.W * 0.86, c.H * 0.16, 60, "#ffd75e", 0.6); ctx.fillStyle = "#ffe07a"; ctx.beginPath(); ctx.arc(c.W * 0.86, c.H * 0.16, 16, 0, 6.2832); ctx.fill();
      [[0.1, 0.12, 1], [0.45, 0.07, 0.8], [0.7, 0.2, 1.1]].forEach(function(q, j){ var xx = ((q[0] * c.W + st.t * (6 + j * 3)) % (c.W + 120)) - 60; PX.cloud(c, xx, q[1] * c.H + 10, q[2] * (ph ? 0.75 : 1), 0.9); });
      ctx.fillStyle = "#b9d9a5"; ctx.beginPath(); ctx.moveTo(0, gnd); for (x = 0; x <= c.W; x += 10) ctx.lineTo(x, gnd - 30 - 22 * Math.sin(x / c.W * 5.5 + 1) - 10 * Math.sin(x / c.W * 13)); ctx.lineTo(c.W, gnd); ctx.closePath(); ctx.fill();
      for (i = 0; i < 7; i++){ var tx = (i + 0.4) / 7 * c.W + (i % 2) * 14, th = 18 + (i * 7) % 12; ctx.fillStyle = "#6d4c2f"; ctx.fillRect(tx - 2, gnd - th * 0.6, 4, th * 0.6); ctx.fillStyle = i % 2 ? "#4f9a5d" : "#3f8a50"; ctx.beginPath(); ctx.arc(tx, gnd - th * 0.75, th * 0.42, 0, 6.2832); ctx.fill(); }
      PX.ground(c, gnd + 4, "#7fb069", c.H - gnd - 4);
      /* piliers et entretoises */
      var pil = []; for (x = 3; x <= 97; x += ph ? 9.4 : 6.25) pil.push([RX(x), RY(trY(x)) + 7]);
      ctx.strokeStyle = "#9aa5b4"; ctx.lineWidth = 1.2;
      for (i = 0; i + 1 < pil.length; i++){ var a = pil[i], bq = pil[i + 1], lo = gnd + 4; if (lo - Math.max(a[1], bq[1]) > 20){ ctx.beginPath(); ctx.moveTo(a[0], a[1] + 6); ctx.lineTo(bq[0], lo - 2); ctx.moveTo(bq[0], bq[1] + 6); ctx.lineTo(a[0], lo - 2); ctx.stroke(); } }
      pil.forEach(function(p){ if (gnd + 4 - p[1] < 4) return; ctx.fillStyle = PX.lin(c, p[0] - 3, 0, p[0] + 3, 0, [[0, "#c9d1dc"], [1, "#7d8899"]]); ctx.fillRect(p[0] - 3, p[1], 6, gnd + 4 - p[1]); ctx.fillStyle = "#5f6b7a"; ctx.fillRect(p[0] - 5, gnd + 1, 10, 4); });
      /* rails : poutre, traverses, rail */
      var pts = []; for (x = 0; x <= 100.001; x += 0.25) pts.push([RX(x), RY(trY(x))]);
      ctx.lineJoin = "round"; ctx.lineCap = "round";
      ctx.beginPath(); pts.forEach(function(p, j){ j ? ctx.lineTo(p[0], p[1] + 6) : ctx.moveTo(p[0], p[1] + 6); }); ctx.strokeStyle = "#8a1f12"; ctx.lineWidth = 7; ctx.stroke(); ctx.strokeStyle = "#c0321d"; ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 2;
      for (j = 0; j < pts.length; j += 4){ var p0 = pts[Math.max(0, j - 1)], p1 = pts[Math.min(pts.length - 1, j + 1)], an = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]); ctx.beginPath(); ctx.moveTo(pts[j][0] + Math.sin(an) * 1, pts[j][1] - Math.cos(an) * 1); ctx.lineTo(pts[j][0] - Math.sin(an) * 7, pts[j][1] + Math.cos(an) * 7); ctx.stroke(); }
      var j;
      ctx.beginPath(); pts.forEach(function(p, jj){ jj ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.strokeStyle = "#3c4756"; ctx.lineWidth = 3.4; ctx.stroke(); ctx.strokeStyle = "#dfe5ec"; ctx.lineWidth = 1.2; ctx.stroke();
      /* lignes : hauteur de départ et niveau de référence */
      S.draw.line(c, pad, RY(Hh), c.W - pad, RY(Hh), P.green, 1.5, [6, 4]); Gr.x = c.W - 40; Gr.y = RY(Hh); Gr.gnd = gnd; Gr.sc = sc; PX.grip(c, Gr.x, Gr.y, P.green, null, 7); P4.label(c, "hauteur de départ", c.W - 16, RY(Hh) - 9, P.green, "right");
      S.draw.line(c, pad, RY(R), c.W - pad, RY(R), P.violet, 1.5, [2, 4]); P4.label(c, "Ep = 0", 18, RY(R) - 9, P.violet, "left");
      /* wagon : roues avant et arrière posées sur le rail */
      var cum = [0]; for (j = 1; j < pts.length; j++) cum.push(cum[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
      function at(s){ s = Math.max(0, Math.min(cum[cum.length - 1], s)); var lo2 = 0, hi2 = cum.length - 1; while (hi2 - lo2 > 1){ var md = (lo2 + hi2) >> 1; if (cum[md] < s) lo2 = md; else hi2 = md; } var u = (s - cum[lo2]) / Math.max(1e-9, cum[hi2] - cum[lo2]); return [pts[lo2][0] + (pts[hi2][0] - pts[lo2][0]) * u, pts[lo2][1] + (pts[hi2][1] - pts[lo2][1]) * u]; }
      var fi = st.x / 0.25, i0 = Math.min(pts.length - 2, Math.floor(fi)), s0 = cum[i0] + (cum[i0 + 1] - cum[i0]) * (fi - i0);
      var pb = at(s0 - Lw * 0.3), pf = at(s0 + Lw * 0.3), ang = Math.atan2(pf[1] - pb[1], pf[0] - pb[0]), cx = (pb[0] + pf[0]) / 2, cy = (pb[1] + pf[1]) / 2;
      var Ep = M * G * (y - R), Ec = Math.max(0, M * G * (Hh - y)), Em = M * G * (Hh - R), v = Math.sqrt(2 * Ec / M);
      if (v > 6){ ctx.save(); ctx.strokeStyle = "rgba(255,255,255," + Math.min(0.8, (v - 6) / 12) + ")"; ctx.lineWidth = 2; var dir = st.u >= 0 ? -1 : 1;
        for (j = 0; j < 4; j++){ var oy = -Lw * (0.12 + j * 0.09), sx = cx + dir * Lw * 0.55 * Math.cos(ang) - oy * Math.sin(ang), sy = cy + dir * Lw * 0.55 * Math.sin(ang) + oy * Math.cos(ang), ln = Lw * (0.25 + 0.03 * v) * (0.6 + 0.4 * Math.sin(st.t * 20 + j));
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + dir * ln * Math.cos(ang), sy + dir * ln * Math.sin(ang)); ctx.stroke(); } ctx.restore(); }
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); wagon(ctx, Lw, v, st.t); ctx.restore();
      Gr.wx = cx + Math.sin(ang) * Lw * 0.3; Gr.wy = cy - Math.cos(ang) * Lw * 0.3;
      S.draw.label(c, S.fmt(v * 3.6, 0) + " km/h", cx + Math.sin(ang) * Lw * 1.05 + Math.cos(ang) * Lw * 0.55, cy - Math.cos(ang) * Lw * 1.05 + Math.sin(ang) * Lw * 0.55, {color:P.ink, size:11});
      var big = Math.max(M * G * 30, 1);
      P4.bars(b, [{n:"Ep", v:Ep / 1000, col:P.green}, {n:"Ec", v:Ec / 1000, col:P.red}, {n:"Em", v:Em / 1000, col:P.acc}], {lo:-M * G * 10 / 1000, hi:big / 1000, unit:"kJ", fmt:function(q){ return S.fmt(q, 1); }});
      ro.set(0, S.fmt(y, 1) + " m"); ro.set(1, S.fmt(v, 1) + " m/s = " + S.fmt(v * 3.6, 0) + " km/h"); ro.set(2, S.fmt(Ec / 1000, 1) + " kJ"); ro.set(3, S.fmt(Ep / 1000, 1) + " kJ");
      nt.set(Hh < 20 ? "Départ à " + Hh + " m : la 2e bosse (20 m) est trop haute, le chariot fait des allers-retours dans la 1re vallée." : Hh <= 20.5 ? "Départ à 20 m : le chariot arrive tout juste au sommet de la bosse." : "Départ à " + Hh + " m : le chariot franchit la 2e bosse (20 m) et ressort avec de la vitesse.", Hh < 20 ? "warn" : "");
    });
  }
});

SFA.sim({
  id:"p4-c04-pendule", ch:"c04", tag:"Animation",
  titre:"Le pendule : Ec et Ep qui s'échangent",
  resume:"Amplitude, longueur et masse : qu'est-ce qui change la vitesse en bas ?",
  but:"Attrape la boule et écarte-la (amplitude), choisis la longueur du fil et la masse. Compare la vitesse au point bas avec la formule.",
  aRetenir:"Au point bas, E<sub>p</sub> est minimale et E<sub>c</sub> maximale : v = √(2·g·L·(1 − cos θ₀)). Cette vitesse ne dépend pas de la masse. À l'amplitude maximale, v = 0 et E<sub>p</sub> est maximale.",
  piege:"« Un pendule plus lourd va plus vite » : faux, la masse s'élimine dans ½·m·v² = m·g·h. La période, pour de petites amplitudes, ne dépend ni de la masse ni de l'amplitude (T ≈ 2π·√(L/g)).",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.85, 1.12), st = {th:0, w:0, trail:[], hint:true}, geo = {};
    var th0, L, m;
    function reset(){ st.th = (th0 ? th0.value : 40) * Math.PI / 180; st.w = 0; st.trail = []; }
    th0 = k.slider("Amplitude θ₀", 5, 80, 5, 40, "°", function(){ st.hint = false; reset(); });
    L = k.slider("Longueur du fil L", 0.5, 3, 0.1, 1.5, "m", reset);
    m = k.slider("Masse de la boule", 0.1, 2, 0.1, 0.5, "kg");
    var ro = k.readouts(["v au point bas (formule)", "v maintenant", "Période T (valeur exacte)", "T ≈ 2π√(L/g)"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ var n = Math.ceil(dt / 0.004), d = dt / n, i, g = G / L.value; for (i = 0; i < n; i++){ st.w += -g * Math.sin(st.th) * d; st.th += st.w * d; } st.trail.push([st.th, 0]); if (st.trail.length > 16) st.trail.shift(); k.redraw(); });
    k.button("▶ / ❚❚", function(){ if (lp.running) lp.pause(); else lp.play(); }, true);
    k.button("↺ Relâcher", function(){ reset(); lp.play(); });
    reset(); lp.play();
    PX.drag(k, c, function(){ return [{x:geo.bx, y:geo.by, r:geo.r + 6, set:function(px, py){ st.hint = false; lp.pause(); var a = Math.atan2(px - geo.px, py - geo.py); a = Math.max(-1.4, Math.min(1.4, a)); var deg = Math.max(5, Math.min(80, Math.round(Math.abs(a) * 180 / Math.PI / 5) * 5)); th0.set(deg); st.th = Math.sign(a || 1) * deg * Math.PI / 180; st.w = 0; st.trail = []; }}]; }, function(){ lp.play(); });
    k.draw(function(){
      var Lm = L.value, M = m.value, T0 = th0.value * Math.PI / 180, th = st.th, ph = PX.phone(c);
      var pw = c.W * (ph ? 0.3 : 0.3), aw = c.W - pw, px = aw / 2, py = 34;
      var pxm = Math.min(110, (c.H - 80) / Lm, (aw / 2 - 22) / (Lm * Math.sin(Math.max(0.3, T0)))), r = Lm * pxm, br = 9 + M * 6;
      var bx = px + r * Math.sin(th), by = py + r * Math.cos(th);
      geo.bx = bx; geo.by = by; geo.px = px; geo.py = py; geo.r = br;
      c.clear(); var ctx = c.ctx;
      PX.bg(c, "#f4f6fa", "#e6ebf3");
      ctx.fillStyle = "#6b7787"; ctx.fillRect(px - 70, py - 12, 140, 10);
      ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.5; for (var i = -64; i <= 64; i += 12){ ctx.beginPath(); ctx.moveTo(px + i, py - 12); ctx.lineTo(px + i - 6, py - 20); ctx.stroke(); }
      /* position la plus basse, amplitude, trace */
      S.draw.line(c, px, py, px, py + r + br + 8, "#c9d1dc", 1.4, [4, 4]);
      ctx.save(); ctx.strokeStyle = P.green; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.arc(px, py, r, Math.PI / 2 - T0, Math.PI / 2 + T0); ctx.stroke(); ctx.restore();
      S.draw.line(c, px - r * Math.sin(T0) - 14, py + r * Math.cos(T0), px + r * Math.sin(T0) + 14, py + r * Math.cos(T0), "rgba(36,119,90,.35)", 1, [2, 4]);
      st.trail.forEach(function(q, j){ var a = q[0]; ctx.fillStyle = "rgba(192,50,29," + (0.04 + 0.025 * j) + ")"; ctx.beginPath(); ctx.arc(px + r * Math.sin(a), py + r * Math.cos(a), br * 0.8, 0, 6.2832); ctx.fill(); });
      var Em = M * G * Lm * (1 - Math.cos(T0)), Ep = M * G * Lm * (1 - Math.cos(th)), Ec = Math.max(0, Em - Ep), v = Math.sqrt(2 * Ec / M), f = Em > 0 ? Ec / Em : 0;
      S.draw.line(c, px, py, bx, by, "#46515f", 2.2);
      ctx.beginPath(); ctx.arc(px, py, 4, 0, 6.2832); ctx.fillStyle = "#13233a"; ctx.fill();
      PX.ball(c, bx, by, br, "rgb(" + Math.round(192 - 156 * (1 - f)) + "," + Math.round(50 + 70 * (1 - f)) + "," + Math.round(29 + 61 * (1 - f)) + ")", {shadowY:py + r + br + 8, shadowA:0.12 + 0.1 * f});
      PX.dimh = null;
      var hh = Lm * (1 - Math.cos(th));
      PX.dim(c, px - r * Math.sin(T0) - 14, py + r, px - r * Math.sin(T0) - 14, py + r - hh * pxm, "h = " + S.fmt(hh, 2) + " m", P.green, [-8, 0]);
      if (v > 0.05){ var dir = st.w >= 0 ? 1 : -1; S.draw.arrow(c, bx, by, bx + dir * Math.cos(th) * Math.min(90, 8 + v * 11), by - dir * Math.sin(th) * Math.min(90, 8 + v * 11), P.amber, 3.2); }
      if (st.hint) PX.grip(c, bx, by, P.red, "attrape", br);
      S.draw.label(c, "L = " + S.fmt(Lm, 1) + " m", px + 8, py + r / 2, {color:P.grey, size:11, align:"left"});
      /* réservoirs d'énergie */
      var tx = aw + 6, tw = pw - 10, ty0 = 40, ty1 = c.H - 38, bw = tw / 3 - 6, cols = [["Ep", Ep, P.green], ["Ec", Ec, P.red], ["Em", Em, P.acc]];
      S.draw.panel(c, tx - 4, 6, tw + 4, c.H - 12, {title:"Énergie", shadow:false});
      cols.forEach(function(q, j){ var x = tx + j * (bw + 6) + 2, hgt = Em > 0 ? (ty1 - ty0) * q[1] / Em : 0;
        ctx.fillStyle = "#eef1f5"; PX.rr(ctx, x, ty0, bw, ty1 - ty0, 5); ctx.fill();
        ctx.save(); PX.rr(ctx, x, ty0, bw, ty1 - ty0, 5); ctx.clip(); ctx.fillStyle = q[2]; ctx.fillRect(x, ty1 - hgt, bw, hgt); ctx.restore();
        S.draw.label(c, q[0], x + bw / 2, ty1 + 12, {color:q[2], size:11.5});
        S.draw.label(c, S.fmt(q[1], 1), x + bw / 2, ty0 - 10 + 0, {color:q[2], size:ph ? 10 : 11, fill:"rgba(255,255,255,.0)"}); });
      var vb = Math.sqrt(2 * G * Lm * (1 - Math.cos(T0))), T = 2 * Math.PI * Math.sqrt(Lm / G), Tex = T / agm(1, Math.cos(T0 / 2));
      ro.set(0, S.fmt(vb, 2) + " m/s"); ro.set(1, S.fmt(v, 2) + " m/s"); ro.set(2, S.fmt(Tex, 2) + " s"); ro.set(3, S.fmt(T, 2) + " s");
      nt.set("La masse (" + S.fmt(M, 1) + " kg) n'intervient pas dans v ni dans T. Plus l'amplitude est grande, plus T exacte s'écarte de la formule des petits angles (" + S.fmt((Tex / T - 1) * 100, 1) + " % ici).", "");
    });
  }
});

SFA.sim({
  id:"p4-c04-ec-vitesse", ch:"c04", tag:"Piège",
  titre:"Doubler la vitesse : l'énergie cinétique ×4",
  resume:"Deux voitures de même masse roulent côte à côte, l'une deux fois plus vite : son énergie cinétique est quatre fois plus grande.",
  but:"Les deux voitures roulent sur deux voies. La courbe E<sub>c</sub>(v) se trace pendant que la voiture 2 accélère, et les barres comparent les énergies. Glisse les points 1 et 2 sur la courbe ou règle la masse et les deux vitesses. Regarde le rapport des énergies et la hauteur d'où il faudrait tomber pour avoir la même énergie.",
  aRetenir:"E<sub>c</sub> = ½·m·v² : proportionnelle à m, mais au CARRÉ de v. Vitesse ×2 → énergie ×4 ; vitesse ×3 → énergie ×9. Une vitesse v équivaut à une chute libre de hauteur h = v²/(2g).",
  piege:"Passer de 50 à 100 km/h ne double pas l'énergie du choc, elle est multipliée par 4. Il faut aussi convertir les km/h en m/s avant de calculer en joules (÷ 3,6).",
  build:function(k,S){
    var D = LABC, c = k.canvas(460, {studio:true}), G = 9.8;   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? 10 + 62 + 10 + 152 + 10 + 212 + 10 + 150 + 10 : 10 + 60 + 10 + 176 + 10 + 236 + 10; });
    function stop(){ demo.stop(); }
    function fitR(a, as, b, bs2, lab){ var x = c.ctx; return Math.max(D.tw(x, a, as, 800), D.tw(x, b, bs2, 600)) + D.tw(x, lab, 13, 800) + 80 < c.W; }   /* étiquette de droite de l'en-tête : seulement si elle a la place */
    var m = k.slider("Masse du véhicule", 500, 2000, 100, 1000, "kg", stop);
    var v1 = k.slider("Vitesse 1", 10, 130, 5, 50, "km/h", stop);
    var v2 = k.slider("Vitesse 2", 10, 130, 5, 100, "km/h", stop);
    var demo = D.demo(k, function(){ st.di = 0; st.dt = 0; st.from = null; v1.set(50); v2.set(50); race(); });
    var ro = k.readouts(["E<sub>c</sub> à la vitesse 1", "E<sub>c</sub> à la vitesse 2", "Rapport E<sub>c2</sub> / E<sub>c1</sub>", "Chute équivalente (vitesse 2)"]);
    var nt = k.note("", "");
    var st = {T:0, x1:0, x2:0, rt:0, hold:0, di:0, dt:0, from:null, drag:null, hint:true}, Gq = null;
    /* démo : 50/50, puis v2 → 100 (× 4), puis 40/120 (× 9) ; [v1, v2, durée de l'étape] */
    var SEQ = [[50, 50, 1.8], [50, 100, 4.8], [40, 120, 4.8]], C1 = "#0f7a5c", C2 = "#c8372d";
    function race(){ st.x1 = 0; st.x2 = 0; st.rt = 0; st.hold = 0; }
    v1.set(50); v2.set(50);
    function Ec(v){ return 0.5 * m.value * Math.pow(v / 3.6, 2) / 1000; }   /* kJ, v en km/h */
    c.pointer(function(type, p){
      if (!Gq) return;
      var inG = p.x >= Gq.L - 10 && p.x <= Gq.R + 10 && p.y >= Gq.T - 10 && p.y <= Gq.B + 10;
      if (type === "move"){ c.cv.style.cursor = inG ? "ew-resize" : "default"; return; }
      if (type === "down" && inG){ demo.stop(); st.hint = false; var vv = (p.x - Gq.L) / (Gq.R - Gq.L) * 140; st.drag = Math.abs(vv - v1.value) <= Math.abs(vv - v2.value) ? v1 : v2; }
      if ((type === "down" || type === "drag") && st.drag){ var v = Math.round(D.clamp((p.x - Gq.L) / (Gq.R - Gq.L) * 140, 10, 130) / 5) * 5; st.drag.set(v); render(); }
      if (type === "up") st.drag = null;
    });
    /* voiture schématique vue de profil : carrosserie, vitres, roues qui tournent */
    function car(ctx, x, y, L, col, rot){
      var h = L * 0.26, wr = L * 0.11;
      D.shadow(ctx, x, y + 3, L * 0.58, 5, 0.3);
      ctx.save(); ctx.translate(x, y);
      ctx.beginPath(); ctx.moveTo(-L / 2, -wr * 0.6); ctx.lineTo(-L / 2, -h * 0.95); ctx.quadraticCurveTo(-L / 2, -h * 1.1, -L * 0.4, -h * 1.12);
      ctx.lineTo(-L * 0.24, -h * 1.15); ctx.lineTo(-L * 0.1, -h * 1.85); ctx.lineTo(L * 0.18, -h * 1.85); ctx.lineTo(L * 0.32, -h * 1.15); ctx.lineTo(L * 0.44, -h * 1.05);
      ctx.quadraticCurveTo(L / 2, -h, L / 2, -h * 0.6); ctx.lineTo(L / 2, -wr * 0.6); ctx.closePath();
      ctx.fillStyle = D.lin(ctx, 0, -h * 1.9, 0, 0, [[0, D.shade(col, 0.35)], [0.5, col], [1, D.shade(col, -0.25)]]); ctx.fill();
      ctx.strokeStyle = D.shade(col, -0.45); ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = D.lin(ctx, 0, -h * 1.75, 0, -h * 1.15, [[0, "#f2f8fd"], [1, "#b9cfe2"]]); ctx.beginPath(); ctx.moveTo(-L * 0.2, -h * 1.17); ctx.lineTo(-L * 0.085, -h * 1.72); ctx.lineTo(L * 0.02, -h * 1.72); ctx.lineTo(L * 0.02, -h * 1.17); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(L * 0.06, -h * 1.17); ctx.lineTo(L * 0.06, -h * 1.72); ctx.lineTo(L * 0.165, -h * 1.72); ctx.lineTo(L * 0.27, -h * 1.17); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = D.shade(col, -0.35); ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(L * 0.04, -h * 1.12); ctx.lineTo(L * 0.04, -wr * 0.9); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.fillRect(-L * 0.44, -h * 1.02, L * 0.86, 2);
      ctx.fillStyle = "#ffe9a8"; ctx.fillRect(L / 2 - 4, -h * 0.9, 3, h * 0.22); ctx.fillStyle = "#c8372d"; ctx.fillRect(-L / 2 + 1, -h * 0.9, 3, h * 0.2);
      [-L * 0.3, L * 0.3].forEach(function(wx){ ctx.fillStyle = "#232a33"; ctx.beginPath(); ctx.arc(wx, -wr * 0.1, wr, 0, 6.2832); ctx.fill();
        ctx.fillStyle = "#aeb8c4"; ctx.beginPath(); ctx.arc(wx, -wr * 0.1, wr * 0.48, 0, 6.2832); ctx.fill();
        ctx.strokeStyle = "#5c6672"; ctx.lineWidth = 1.6; ctx.beginPath(); for (var q = 0; q < 3; q++){ var a = rot + q * 2.094; ctx.moveTo(wx, -wr * 0.1); ctx.lineTo(wx + Math.cos(a) * wr * 0.46, -wr * 0.1 + Math.sin(a) * wr * 0.46); } ctx.stroke(); });
      ctx.restore();
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, i, M = m.value, a = v1.value, b = v2.value, e1 = Ec(a), e2 = Ec(b), rat = e2 / e1, rv = b / a;
      c.clear(); D.bg(ctx, W, H, 24);
      var ch = mob ? 62 : 60, ty = 10 + ch + 10, th = mob ? 152 : 176, gx, gy, gw, gh, bx, by, bw, bh;
      if (mob){ gx = 10; gy = ty + th + 10; gw = W - 20; gh = 212; bx = 10; by = gy + gh + 10; bw = W - 20; bh = H - by - 10; }
      else { gy = ty + th + 10; gh = H - gy - 10; gx = 10; gw = Math.round((W - 30) * 0.58); bx = gx + gw + 10; by = gy; bw = W - bx - 10; bh = gh; }
      function E1(x){ return S.fmt(x, 1) + " kJ"; }
      /* ---- piste : les deux voitures partent ensemble de la gauche ---- */
      D.card(ctx, 10, ty, W - 20, th);
      var tgw = D.tagW(ctx, "130 km/h", {s:12}), lx0 = 40, lx1 = W - 26 - tgw, lh = (th - 20) / 2, L = (mob ? 76 : 108) + (mob ? 14 : 22) * (M - 500) / 1500;
      [[a, st.x1, C1, "1"], [b, st.x2, C2, "2"]].forEach(function(q, j){
        var y0 = ty + 10 + j * lh, yr = y0 + lh - 10;
        ctx.fillStyle = D.lin(ctx, 0, y0 + 4, 0, yr + 4, [[0, "#eef1f5"], [1, "#dfe5ec"]]); D.rr(ctx, lx0, y0 + 4, lx1 - lx0, yr - y0 + 2, 6); ctx.fill();
        ctx.strokeStyle = "rgba(95,107,122,.35)"; ctx.lineWidth = 1; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(lx0 + 6, yr + 2.5); ctx.lineTo(lx1 - 6, yr + 2.5); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = "rgba(19,35,58,.5)"; ctx.fillRect(lx1 - 10, y0 + 8, 3, yr - y0 - 4);
        D.ball(ctx, 22, (y0 + yr) / 2 + 2, 11, q[2]); D.T(ctx, q[3], 22, (y0 + yr) / 2 + 2.5, {s:13, w:800, c:"#ffffff"});
        var xc = lx0 + 8 + L / 2 + q[1] * (lx1 - 16 - L - lx0 - 8), moving = q[1] < 1 && st.hold === 0;
        if (moving){ var nl = Math.max(1, Math.round(q[0] / 30)); ctx.strokeStyle = D.rgba(q[2], 0.35); ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); for (i = 0; i < nl; i++){ var yy = yr - 10 - i * 7, ll = 8 + q[0] * 0.16, x0l = Math.max(lx0 + 4, xc - L / 2 - 6 - ll); if (xc - L / 2 - 6 > x0l + 2){ ctx.moveTo(xc - L / 2 - 6, yy); ctx.lineTo(x0l, yy); } } ctx.stroke(); ctx.lineCap = "butt"; }
        car(ctx, xc, yr - 1, L, q[2], q[1] * (lx1 - lx0) / (L * 0.11));
        D.tag(ctx, S.fmt(q[0], 0) + " km/h", W - 18, (y0 + yr) / 2 + 2, {s:12, c:q[2], a:"right"});
      });
      /* ---- courbe E_c(v) ---- */
      D.card(ctx, gx, gy, gw, gh);
      var top = Ec(130) * 1.08, Lg = gx + 50, Rg = gx + gw - 16, Tg = gy + 34, Bg = gy + gh - 30;
      Gq = {L:Lg, R:Rg, T:Tg, B:Bg};
      function XX(v){ return Lg + v / 140 * (Rg - Lg); } function YY(e){ return Bg - e / top * (Bg - Tg); }
      D.T(ctx, "énergie cinétique E_c (kJ) selon la vitesse", gx + 12, gy + 15, {s:mob ? 11 : 12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = "rgba(120,135,160,.16)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 20; i <= 140; i += 20){ ctx.moveTo(Math.round(XX(i)) + 0.5, Tg); ctx.lineTo(Math.round(XX(i)) + 0.5, Bg); } ctx.stroke();
      ctx.strokeStyle = D.LINE; ctx.beginPath(); ctx.moveTo(Lg, Bg + 0.5); ctx.lineTo(Rg, Bg + 0.5); ctx.moveTo(Lg - 0.5, Tg - 4); ctx.lineTo(Lg - 0.5, Bg); ctx.stroke();
      for (i = 0; i <= 140; i += (mob ? 40 : 20)) D.T(ctx, String(i), XX(i), Bg + 11, {s:11, w:700, c:D.MUT});
      D.T(ctx, "v (km/h)", Rg, Bg + 23, {s:11, w:700, c:D.MUT, a:"right"});
      var stepE = top > 1500 ? 500 : top > 600 ? 200 : 100;
      for (var e = 0; e <= top; e += stepE) D.T(ctx, S.fmt(e, 0), Lg - 6, YY(e), {s:11, w:700, c:D.MUT, a:"right"});
      var full = [], done = [], vmax = Math.max(a, b); for (i = 0; i <= 70; i++){ var vv = i * 2; full.push([XX(vv), YY(Ec(vv))]); if (vv <= vmax) done.push([XX(vv), YY(Ec(vv))]); } done.push([XX(vmax), YY(Ec(vmax))]);
      D.line(ctx, full, "rgba(26,95,168,.25)", 2); D.line(ctx, done, D.BLUE, 3);
      var vl = Math.min(140, top / e1 * a); D.line(ctx, [[XX(0), YY(0)], [XX(vl), YY(e1 * vl / a)]], "rgba(95,107,122,.75)", 1.4, [5, 4]);
      /* légende de la droite en pointillés, dans un coin libre du graphique */
      /* légende courte en haut à gauche : la courbe n'y monte jamais (E_c faible aux petites vitesses) */
      var lgt = "si proportionnelle à v", lgx = Lg + 10, lgy = Tg + 26; D.line(ctx, [[lgx, lgy], [lgx + 18, lgy]], "rgba(95,107,122,.85)", 1.4, [5, 4]); D.T(ctx, lgt, lgx + 24, lgy, {s:11, w:700, c:D.MUT, a:"left", halo:"#ffffff"});
      [[a, e1, C1], [b, e2, C2]].forEach(function(q){ D.line(ctx, [[XX(q[0]), Bg], [XX(q[0]), YY(q[1])], [Lg, YY(q[1])]], D.rgba(q[2], 0.6), 1.3, [3, 3]); });
      /* point 2 d'abord ; si v1 = v2, le point 1 (plus petit) reste visible au centre */
      var same = Math.abs(a - b) < 2.5;
      [[b, e2, C2, "2", 7, same ? 12 : -12], [a, e1, C1, "1", same ? 4.5 : 7, -12]].forEach(function(q){ D.grip(ctx, XX(q[0]), YY(q[1]), q[2], q[4]); D.T(ctx, q[3], XX(q[0]) + q[5], YY(q[1]) - 11, {s:12, w:800, c:q[2], halo:"#ffffff"}); });
      if (Math.abs(rv - 2) < 0.01) D.T(ctx, "v × 2 → E_c × 4", Lg + 10, Tg + 6, {s:13, w:800, a:"left", c:D.BLUE});
      else if (Math.abs(rv - 3) < 0.01) D.T(ctx, "v × 3 → E_c × 9", Lg + 10, Tg + 6, {s:13, w:800, a:"left", c:D.BLUE});
      /* ---- comparaison : la grande barre découpée en « parts » de la petite ---- */
      D.card(ctx, bx, by, bw, bh);
      D.T(ctx, "comparaison des énergies", bx + 12, by + 15, {s:mob ? 11 : 12, w:800, a:"left", c:D.MUT});
      var big = Math.max(e1, e2), small = Math.min(e1, e2), nrat = big / small, x0b = bx + 44, x1b = bx + bw - 14, bh2 = mob ? 22 : 30;
      var rows = mob ? [by + 28, by + 74] : [by + 38, by + 38 + bh2 + 40];
      [[e1, C1, "1"], [e2, C2, "2"]].forEach(function(q, j){
        var yy = rows[j], wbar = (x1b - x0b) * q[0] / big;
        D.ball(ctx, bx + 24, yy + bh2 / 2, 10, q[1]); D.T(ctx, q[2], bx + 24, yy + bh2 / 2 + 0.5, {s:12, w:800, c:"#ffffff"});
        ctx.fillStyle = "rgba(95,107,122,.1)"; D.rr(ctx, x0b, yy, x1b - x0b, bh2, 5); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, yy, 0, yy + bh2, [[0, D.shade(q[1], 0.15)], [1, D.shade(q[1], -0.12)]]); D.rr(ctx, x0b, yy, Math.max(2, wbar), bh2, 5); ctx.fill();
        if (q[0] === big && nrat > 1.05 && nrat <= 16){ ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2; ctx.beginPath(); for (var s2 = 1; s2 < nrat - 0.02; s2++){ var xs = x0b + (x1b - x0b) * small * s2 / big; ctx.moveTo(xs, yy + 2); ctx.lineTo(xs, yy + bh2 - 2); } ctx.stroke(); }
        D.T(ctx, "E_c" + q[2] + " = " + E1(q[0]), x0b, yy + bh2 + 12, {s:12, w:800, c:q[1], a:"left"});
      });
      var fv1 = a, fv2 = b; if (demo.on && st.from){ fv1 = SEQ[st.di][0]; fv2 = SEQ[st.di][1]; } var frat = Math.pow(fv2 / fv1, 2);
      var relTxt = frat >= 1 ? "E_c2 = " + S.fmt(frat, frat < 10 ? 2 : 1) + " × E_c1" : "E_c1 = " + S.fmt(1 / frat, 2) + " × E_c2";
      var ybig = mob ? by + bh - 13 : rows[1] + bh2 + 50;
      D.T(ctx, relTxt, x0b, ybig, {s:mob ? 15 : 18, w:800, c:D.INK, a:"left"});
      if (!mob){ var hh = Math.pow(b / 3.6, 2) / (2 * G); D.T(ctx, "voiture 2 ≈ chute de " + S.fmt(hh, 1) + " m", bx + 12, by + bh - 14, {s:11, w:700, c:D.MUT, a:"left"}); }
      if (st.hint && !demo.on) D.T(ctx, "glisse les points 1 et 2", Rg - 2, Bg - 10, {s:11, w:700, a:"right", c:D.MUT, halo:"#ffffff"});
      /* ---- carte du haut : pendant une transition de la démo, elle annonce déjà la valeur d'arrivée ---- */
      var hv1 = a, hv2 = b; if (demo.on && st.from){ hv1 = SEQ[st.di][0]; hv2 = SEQ[st.di][1]; }
      var hrat = Math.pow(hv2 / hv1, 2), hrv = hv2 / hv1, hRat = S.fmt(hrat, hrat < 10 ? 2 : 1), hRv = S.fmt(hrv, 2), sqTxt = Math.abs(hrv - Math.round(hrv)) < 1e-9 ? hRv + "²" : "(" + hRv + ")²";
      D.head(ctx, 10, 10, W - 20, ch, "E_c × " + hRat, (mob ? "v × " + hRv + " → E_c × " + hRat : "v × " + hRv + " → E_c × " + hRat + " = " + sqTxt + "  ·  E_c = ½·m·v²"), {bs:mob ? 22 : 24});
      if (!mob && fitR("E_c × " + hRat, 24, "v × " + hRv + " → E_c × " + hRat + " = " + sqTxt + "  ·  E_c = ½·m·v²", 13, "même masse : seul v change")) D.T(ctx, "même masse : seul v change", W - 26, 10 + ch / 2, {s:13, w:800, a:"right", c:D.BLUE});
      var h2 = Math.pow(b / 3.6, 2) / (2 * G);
      ro.set(0, E1(e1)); ro.set(1, E1(e2)); ro.set(2, "× " + S.fmt(rat, 2)); ro.set(3, S.fmt(h2, 1) + " m");
      nt.set("v<sub>1</sub> = " + S.fmt(a, 0) + " km/h = " + S.fmt(a / 3.6, 2) + " m/s ; E<sub>c1</sub> = ½ × " + S.fmt(M, 0) + " × " + S.fmt(a / 3.6, 2) + "² = " + S.fmt(Math.round(e1 * 1000), 0).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") + " J = " + E1(e1) + ". Rapport des vitesses : " + S.fmt(rv, 2) + " ; rapport des énergies : " + S.fmt(rat, 2) + " = (" + S.fmt(rv, 2) + ")². La masse n'intervient pas dans ce rapport.", "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt;
        if (st.dt > SEQ[st.di][2]){ st.dt = 0; st.from = [v1.value, v2.value]; st.di = (st.di + 1) % SEQ.length; race(); }
        if (st.from){ var u = D.ease(st.dt / 1.4), q = SEQ[st.di]; v1.set(Math.round(D.lerp(st.from[0], q[0], u))); v2.set(Math.round(D.lerp(st.from[1], q[1], u))); if (u >= 1) st.from = null; }
      }
      /* course : 100 km/h traverse la piste en 2,2 s ; quand les deux sont arrivées (ou après 7 s), elles repartent ensemble */
      if (st.hold > 0){ st.hold += dt; if (st.hold > 0.8) race(); }
      else { st.rt += dt; st.x1 = Math.min(1, st.x1 + v1.value / 100 / 2.2 * dt); st.x2 = Math.min(1, st.x2 + v2.value / 100 / 2.2 * dt); if ((st.x1 >= 1 && st.x2 >= 1) || st.rt > 7) st.hold = 0.001; }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id:"p4-c04-lancer-energie", ch:"c04", tag:"Graphes",
  titre:"Une balle lancée : Ec et Ep selon la hauteur",
  resume:"Les deux énergies en fonction de la hauteur : l'une monte exactement comme l'autre descend.",
  but:"Choisis la vitesse de lancer et la masse. Fais monter la balle (attrape-la, curseur ou animation) et regarde les réservoirs d'énergie et les trois courbes E(h).",
  aRetenir:"Ep = m·g·h est une droite croissante ; Ec = Em − Ep est une droite décroissante ; Em est constante. Elles se croisent à mi-hauteur de la montée. Au sommet : Ec = 0 et Ep = Em.",
  piege:"Au sommet, l'énergie n'a pas disparu : toute l'énergie cinétique est devenue potentielle. La vitesse est nulle, pas l'énergie totale. (Sans frottement de l'air.)",
  build:function(k,S){
    var P = S.draw.palette, c = PX.canvas(k, 0.7, 1.0), g1 = PX.canvas(k, 0.5, 0.7), st = {t:0, hint:true}, geo = {}, A = {};
    var v0 = k.slider("Vitesse de lancer", 5, 30, 1, 20, "m/s");
    var m = k.slider("Masse de la balle", 0.1, 2, 0.1, 0.5, "kg");
    var fr = k.slider("Position de la balle (0 % = sol, 100 % = sommet)", 0, 100, 1, 50, "%", function(val){ st.t = (1 - Math.sqrt(1 - val / 100)) * v0.value / G; st.up = true; });
    var ro = k.readouts(["Hauteur h", "Ec", "Ep", "Em = Ec + Ep"]);
    var nt = k.note("", "");
    var lp = k.loop(function(dt){ var tv = 2 * v0.value / G; st.t += dt; if (st.t >= tv){ st.t = tv; lp.pause(); } var hm = v0.value * v0.value / (2 * G), hh = v0.value * st.t - 0.5 * G * st.t * st.t; fr.set(Math.round(100 * hh / hm)); st.up = st.t < v0.value / G; k.redraw(); });
    k.button("▶ Lancer (monte puis redescend)", function(){ st.t = 0; st.hint = false; lp.play(); }, true);
    k.button("❚❚ Pause", function(){ lp.pause(); });
    st.t = (1 - Math.sqrt(0.5)) * 20 / G; st.up = true;
    function setH(h){ var hm = v0.value * v0.value / (2 * G), f = Math.max(0, Math.min(100, Math.round(100 * h / hm))); fr.set(f); st.t = (1 - Math.sqrt(1 - f / 100)) * v0.value / G; }
    PX.drag(k, c, function(){ return [{x:geo.bx, y:geo.by, r:12, set:function(px, py){ st.hint = false; lp.pause(); setH((geo.gnd - py) / geo.scl); }}]; });
    g1.pointer(function(type, p){ if (type === "up" || type === "move" || !A.ax) return; lp.pause(); st.hint = false; setH(Math.max(0, A.ax.ix(p.x))); k.redraw(); });
    k.draw(function(){
      var M = m.value, V0 = v0.value, hm = V0 * V0 / (2 * G), Em = 0.5 * M * V0 * V0, h = fr.value / 100 * hm, ph = PX.phone(c);
      var Ep = M * G * h, Ec = Math.max(0, Em - Ep), v = Math.sqrt(2 * Ec / M);
      var yTop = 30, gnd = c.H - 30, scl = (gnd - yTop) / (hm * 1.05), bx = c.W * 0.2, by = gnd - h * scl;
      geo.bx = bx; geo.by = by - 9; geo.gnd = gnd; geo.scl = scl;
      c.clear(); var ctx = c.ctx;
      PX.bg(c, "#d4e6f8", "#f0f6fc"); PX.ground(c, gnd, "#8fb87a", 30);
      var Y = PX.vruler(c, 34, gnd, yTop, 0, hm * 1.05, P4.nice(hm / 5), "m");
      S.draw.line(c, 38, Y(hm), c.W * 0.4, Y(hm), P.green, 1.4, [5, 4]); S.draw.label(c, "sommet " + S.fmt(hm, 1) + " m", c.W * 0.3, Y(hm) - 12, {color:P.green, size:11});
      S.draw.line(c, 38, Y(hm / 2), c.W * 0.4, Y(hm / 2), "rgba(95,107,122,.5)", 1.2, [2, 4]); S.draw.label(c, "mi-hauteur", c.W * 0.3, Y(hm / 2) - 11, {color:P.grey, size:10.5});
      ctx.save(); ctx.strokeStyle = "rgba(95,107,122,.35)"; ctx.setLineDash([3, 5]); ctx.beginPath(); ctx.moveTo(bx, gnd); ctx.lineTo(bx, by); ctx.stroke(); ctx.restore();
      PX.ball(c, bx, by - 9, 9 + M * 3, "rgb(" + Math.round(36 + 156 * (Ec / Em)) + "," + Math.round(119 - 69 * (Ec / Em)) + "," + Math.round(90 - 61 * (Ec / Em)) + ")", {shadowY:gnd + 3, shadowA:0.2});
      if (v > 0.1) S.draw.arrow(c, bx + 24, by - 9, bx + 24, by - 9 - (st.up ? 1 : -1) * Math.min(60, 6 + v * 1.8), P.amber, 3);
      if (st.hint) PX.grip(c, bx, by - 9, P.red, "attrape-moi", 8);
      /* réservoirs */
      var tx0 = c.W * 0.46, bw = (c.W - tx0 - 14) / 3 - 8;
      [["Ep", Ep, P.green], ["Ec", Ec, P.red], ["Em", Ec + Ep, P.acc]].forEach(function(q, j){ var x = tx0 + j * (bw + 8), hg = (gnd - yTop) * q[1] / Em;
        ctx.fillStyle = "rgba(255,255,255,.7)"; PX.rr(ctx, x, yTop, bw, gnd - yTop, 6); ctx.fill(); ctx.strokeStyle = "#d3d9e2"; ctx.lineWidth = 1; ctx.stroke();
        ctx.save(); PX.rr(ctx, x, yTop, bw, gnd - yTop, 6); ctx.clip(); ctx.fillStyle = PX.lin(c, 0, gnd - hg, 0, gnd, [[0, q[2]], [1, PX.shade(q[2], -0.2)]]); ctx.fillRect(x, gnd - hg, bw, hg); ctx.restore();
        S.draw.label(c, q[0], x + bw / 2, gnd + 15, {color:q[2], size:12});
        S.draw.label(c, S.fmt(q[1], 1) + " J", x + bw / 2, yTop + 14 > gnd - hg - 10 ? gnd - hg + 14 : gnd - hg - 12, {color:q[2], size:ph ? 10 : 11}); });
      /* graphique E(h) */
      g1.clear(); var ax = S.draw.axes(g1, {x0:0, x1:hm, y0:0, y1:Em * 1.12, xl:"h (m)", yl:"énergie (J)"}); A.ax = ax;
      S.draw.line(g1, ax.X(0), ax.Y(Em), ax.X(hm), ax.Y(Em), P.acc, 3); S.draw.line(g1, ax.X(0), ax.Y(0), ax.X(hm), ax.Y(Em), P.green, 3); S.draw.line(g1, ax.X(0), ax.Y(Em), ax.X(hm), ax.Y(0), P.red, 3);
      S.draw.label(g1, "Em", ax.X(hm * 0.4), ax.Y(Em) - 13, {color:P.acc}); S.draw.label(g1, "Ep", ax.X(hm * 0.9), ax.Y(Em * 0.82) + 12, {color:P.green}); S.draw.label(g1, "Ec", ax.X(hm * 0.1), ax.Y(Em * 0.82) - 12, {color:P.red});
      S.draw.dot(g1, ax.X(hm / 2), ax.Y(Em / 2), 5, "#8a95a3"); S.draw.label(g1, "Ec = Ep", ax.X(hm / 2) + 36, ax.Y(Em / 2) + 20, {color:P.grey, size:11});
      S.draw.line(g1, ax.X(h), ax.B, ax.X(h), ax.T, "#b8c0cc", 1, [3, 3]); S.draw.dot(g1, ax.X(h), ax.Y(Ep), 6, P.green); S.draw.dot(g1, ax.X(h), ax.Y(Ec), 6, P.red);
      ro.set(0, S.fmt(h, 1) + " m (h max = " + S.fmt(hm, 1) + ")"); ro.set(1, S.fmt(Ec, 1) + " J"); ro.set(2, S.fmt(Ep, 1) + " J"); ro.set(3, S.fmt(Ec + Ep, 1) + " J");
      nt.set(fr.value >= 100 ? "Sommet : v = 0, Ec = 0, Ep = Em." : fr.value === 0 ? "Au sol (h = 0) : Ep = 0, toute l'énergie est cinétique : v = " + S.fmt(V0, 0) + " m/s." : "Ec = Ep quand h = h max / 2 = " + S.fmt(hm / 2, 1) + " m.", "");
    });
  }
});
})();
