/* Chapitre 3 · Géométrie des molécules et solides cristallins */
/* LABC : aides de dessin du style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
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
C5.rot = function(v, yaw, pitch){
  var x1 = v[0] * Math.cos(yaw) + v[2] * Math.sin(yaw), z1 = -v[0] * Math.sin(yaw) + v[2] * Math.cos(yaw);
  var y2 = v[1] * Math.cos(pitch) - z1 * Math.sin(pitch), z2 = v[1] * Math.sin(pitch) + z1 * Math.cos(pitch);
  return [x1, y2, z2];
};
C5.drag3d = function(c, st){   /* le pointeur fait tourner la molécule ; st = {yaw, pitch} */
  var last = null;
  c.pointer(function(type, p){
    if (type === "down"){ last = p; }
    else if (type === "drag" && last){ st.yaw += (p.x - last.x) * 0.012; st.pitch = Math.max(-1.4, Math.min(1.4, st.pitch + (p.y - last.y) * 0.012)); last = p; st.dirty = true; }
    else if (type === "up"){ last = null; }
  });
};

SFA.sim({
  id: "c5-c03-vsepr", ch: "c03", tag: "Classique",
  titre: "VSEPR : la forme vient des doublets qui se repoussent",
  resume: "Doublets liants et non liants autour de l'atome central → forme 3D et angles.",
  but: "Choisis le nombre de doublets liants et non liants. Fais tourner la molécule en glissant le doigt ou la souris. Retrouve H₂O (2 liants, 2 non liants), NH₃, CH₄, CO₂…",
  aRetenir: "On compte les doublets autour de l'atome central (liants + non liants) : 2 → linéaire (180°), 3 → triangle (120°), 4 → tétraèdre (109,5°), 5 → bipyramide trigonale, 6 → octaèdre (90°). Les doublets non liants occupent de la place mais ne sont pas « vus » dans le nom de la forme.",
  piege: "Le schéma de Lewis est plat : la molécule, elle, est en 3D. Et la forme de H₂O (coudée) n'est PAS celle des doublets (tétraèdre) : on nomme la forme d'après les atomes seulement. Les doublets non liants repoussent un peu plus fort : les vrais angles (107° pour NH₃, 104,5° pour H₂O) sont un peu plus petits que 109,5°.",
  build: function(k, S){
    var pal = S.draw.palette, st = {yaw: 0.6, pitch: 0.35};
    var TET = [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(function(v){ return v.map(function(x){ return x / Math.sqrt(3); }); });
    var DIR = {2: [[1,0,0],[-1,0,0]], 3: [[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]], 4: TET,
      5: [[0,0,1],[0,0,-1],[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]], 6: [[0,0,1],[0,0,-1],[1,0,0],[-1,0,0],[0,1,0],[0,-1,0]]};
    var TAB = {
      "2,0": ["linéaire", "180°", "CO₂, BeCl₂"], "3,0": ["triangulaire plane", "120°", "BF₃"], "2,1": ["coudée", "≈ 120° (SO₂ : 119°)", "SO₂"],
      "4,0": ["tétraédrique", "109,5°", "CH₄"], "3,1": ["pyramidale à base triangulaire", "≈ 107° (NH₃)", "NH₃"], "2,2": ["coudée", "≈ 104,5° (H₂O)", "H₂O"],
      "5,0": ["bipyramide trigonale", "90° et 120°", "PCl₅"], "4,1": ["en bascule", "< 90° et < 120°", "SF₄"], "3,2": ["en T", "≈ 90°", "ClF₃"], "2,3": ["linéaire", "180°", "XeF₂"],
      "6,0": ["octaédrique", "90°", "SF₆"], "5,1": ["pyramide à base carrée", "≈ 90°", "BrF₅"], "4,2": ["plane carrée", "90°", "XeF₄"]
    };
    var MOLS = [["2,0", "CO₂ (2 liants, 0 non liant)"], ["3,0", "BF₃"], ["4,0", "CH₄"], ["3,1", "NH₃"], ["2,2", "H₂O"], ["2,1", "SO₂"], ["5,0", "PCl₅"], ["4,1", "SF₄"], ["6,0", "SF₆"], ["4,2", "XeF₄"]];
    var NOMS = {"2,0": "CO₂", "3,0": "BF₃", "4,0": "CH₄", "3,1": "NH₃", "2,2": "H₂O", "2,1": "SO₂", "5,0": "PCl₅", "4,1": "SF₄", "6,0": "SF₆", "4,2": "XeF₄"};
    var c = k.canvas(340);
    var b = k.slider("Doublets liants (atomes liés)", 2, 6, 1, 2, "");
    var l = k.slider("Doublets non liants", 0, 3, 1, 2, "");
    var pick = k.select("Ou choisis une molécule connue", MOLS, "2,2", function(v){ var q = v.split(","); b.set(+q[0]); l.set(+q[1]); });
    var poly = k.toggle("Montrer le polyèdre des doublets", true);
    var auto = k.toggle("Rotation automatique", true);
    var ro = k.readouts(["Doublets autour de A", "Forme de la molécule", "Angles idéaux", "Exemple"]);
    var nt = k.note("", "");
    var dnn = k.note("Appuie sur « Défi suivant » : construis la molécule demandée avec les curseurs.", ""), keys = Object.keys(NOMS), di = -1;
    k.button("Défi suivant", function(){ di = (di + 1) % keys.length; }, true);
    C5.drag3d(c, st);
    var lp = k.loop(function(dt){ if (auto.value && !st.dragging) st.yaw += dt * 0.5; k.redraw(); }); lp.play();
    k.draw(function(){
      var nb = b.value, nl = l.value, tot = nb + nl, key = nb + "," + nl; c.clear();
      var info = TAB[key], ctx = c.ctx, cx = c.W / 2, cy = c.H / 2 - 4;
      if (di >= 0){ var tg = keys[di].split(","); var good = (+tg[0] === nb && +tg[1] === nl); dnn.set("<b>Défi.</b> Construis " + NOMS[keys[di]] + " : " + tg[0] + " doublets liants et " + tg[1] + " non liant(s)." + (good ? " ✔ Réussi : " + info[0] + "." : ""), good ? "ok" : ""); }
      if (!info){
        S.draw.text(c, "Combinaison non traitée", cx, cy - 10, {size: 16, color: pal.red});
        S.draw.text(c, tot > 6 ? "plus de 6 doublets autour de A" : "elle ne figure pas au programme", cx, cy + 14, {size: 13, color: pal.grey});
        ro.set(0, tot); ro.set(1, "—"); ro.set(2, "—"); ro.set(3, "—");
        nt.set(tot > 6 ? "Plus de 6 doublets autour de l'atome central : non traité à ce niveau." : "Cette combinaison n'est pas courante : elle ne figure pas dans le programme.", "warn"); return;
      }
      var dirs = DIR[tot], R = Math.min(118, c.H / 2 - 40), items = [], i, j;
      /* en bipyramide, les doublets non liants vont à l'équateur ; sinon les premiers de la liste */
      var order = [], idx = tot === 5 ? [2, 3, 4, 0, 1] : dirs.map(function(_, q){ return q; });
      for (i = 0; i < tot; i++) order.push(idx[i]);
      for (i = 0; i < tot; i++){ var v = C5.rot(dirs[order[i]], st.yaw, st.pitch); items.push({v: v, lone: i < nl}); }
      var P = function(v, f){ var s = 1 / (1 - 0.1 * v[2]); return [cx + R * f * v[0] * s, cy - R * f * v[1] * s, s]; };
      /* polyèdre des doublets */
      if (poly.value && tot >= 3){
        var md = 9; for (i = 0; i < tot; i++) for (j = i + 1; j < tot; j++){ var q1 = items[i].v, q2 = items[j].v; md = Math.min(md, Math.hypot(q1[0] - q2[0], q1[1] - q2[1], q1[2] - q2[2])); }
        ctx.save(); ctx.strokeStyle = "rgba(95,107,122,.45)"; ctx.lineWidth = 1.2; ctx.setLineDash([4, 4]);
        for (i = 0; i < tot; i++) for (j = i + 1; j < tot; j++){ var u1 = items[i].v, u2 = items[j].v; if (Math.hypot(u1[0] - u2[0], u1[1] - u2[1], u1[2] - u2[2]) < md * 1.2){ var p1 = P(u1, 1), p2 = P(u2, 1); ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke(); } }
        ctx.restore();
      }
      var all = items.map(function(it){ return it; }); all.push({v: [0, 0, 0], center: true});
      all.sort(function(p, q){ return p.v[2] - q.v[2]; });
      all.forEach(function(it){
        if (it.center){ S.draw.glow(c, cx, cy, 34, "#8fd3b8", 0.35); C5.atom(c, cx, cy, 20, C5.CPK.A, "A"); return; }
        var p = P(it.v, 1), ang = Math.atan2(p[1] - cy, p[0] - cx);
        if (it.lone){
          var q = P(it.v, 0.58), g = ctx.createRadialGradient(q[0], q[1], 2, q[0], q[1], 30 * q[2]);
          ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(ang);
          g.addColorStop(0, "rgba(255,176,170,.95)"); g.addColorStop(1, "rgba(232,89,74,.28)");
          ctx.translate(-q[0], -q[1]); ctx.translate(q[0], q[1]);
          var gg = ctx.createRadialGradient(0, 0, 1, 0, 0, 30 * q[2]); gg.addColorStop(0, "rgba(255,190,184,.95)"); gg.addColorStop(1, "rgba(232,89,74,.3)");
          ctx.fillStyle = gg; ctx.strokeStyle = "rgba(192,50,29,.7)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.ellipse(0, 0, 30 * q[2], 16 * q[2], 0, 0, 2 * Math.PI); ctx.fill(); ctx.stroke(); ctx.restore();
          S.draw.dot(c, q[0] - 6 * Math.cos(ang), q[1] - 6 * Math.sin(ang), 2.8, pal.red); S.draw.dot(c, q[0] + 6 * Math.cos(ang), q[1] + 6 * Math.sin(ang), 2.8, pal.red);
        } else {
          S.draw.line(c, cx, cy, p[0], p[1], "#2c3a4e", 4.2 * p[2]); S.draw.line(c, cx, cy, p[0], p[1], "#dfe7f1", 1.3);
          C5.atom(c, p[0], p[1], 14 * p[2], C5.CPK.X, "X");
        }
      });
      S.draw.legend(c, [[pal.ink, "liaison A–X"], [pal.red, "doublet non liant"]], 8, c.H - 48);
      S.draw.text(c, "glisse pour tourner", c.W - 10, c.H - 12, {size: 11.5, color: pal.grey, align: "right"});
      S.draw.label(c, info[0], cx, 20, {color: pal.acc, size: 14});
      ro.set(0, tot + " (" + nb + " liants + " + nl + " non liants)"); ro.set(1, info[0]); ro.set(2, info[1]); ro.set(3, info[2]);
      nt.set(nl > 0 ? "Les " + nl + " doublet(s) non liant(s) occupent de l'espace (lobes roses) mais on ne les compte pas dans le nom : la forme est celle des atomes X autour de A." : "Aucun doublet non liant : la forme est celle des doublets.", "");
    });
  }
});

/* rendu 3D « en volume » (sphères ombrées, liaisons en cylindre) pour la polarité et la glace */
C5.hexRGB = function(h){ h = String(h); if (/^#[0-9a-f]{3}$/i.test(h)) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h); return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [150, 150, 150]; };
C5.mix = function(h, f){ var r = C5.hexRGB(h); return "rgb(" + r.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
C5.ball3 = function(ctx, x, y, r, hex, a){
  if (!(r > 0)) return; ctx.save(); if (a != null) ctx.globalAlpha = a;
  var g = ctx.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.06, x, y, r * 1.04);
  g.addColorStop(0, C5.mix(hex, 0.8)); g.addColorStop(0.45, hex); g.addColorStop(1, C5.mix(hex, -0.48));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
};
C5.stick3 = function(ctx, x1, y1, x2, y2, w, c1, c2){   /* liaison : deux demi-cylindres aux couleurs des atomes */
  var mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy) || 1, nx = -dy / l * w / 2, ny = dx / l * w / 2;
  [[x1, y1, mx, my, c1], [mx, my, x2, y2, c2]].forEach(function(q){
    var g = ctx.createLinearGradient(q[0] + nx, q[1] + ny, q[0] - nx, q[1] - ny); g.addColorStop(0, C5.mix(q[4], -0.35)); g.addColorStop(0.35, C5.mix(q[4], 0.45)); g.addColorStop(1, C5.mix(q[4], -0.45));
    ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(q[0], q[1]); ctx.lineTo(q[2], q[3]); ctx.stroke(); ctx.restore();
  });
};
C5.sym3 = function(ctx, t, x, y, size){ ctx.save(); ctx.font = "800 " + Math.round(size) + "px Mulish, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineWidth = 3; ctx.lineJoin = "round"; ctx.strokeStyle = "rgba(15,27,45,.55)"; ctx.strokeText(t, x, y); ctx.fillStyle = "#fff"; ctx.fillText(t, x, y); ctx.restore(); };
C5.cvF = C5.cvF || function(k, fn){
  var c = k.canvas(0, {ratio: 0.6});
  Object.defineProperty(c, "ratio", {get: function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return fn(w) / w; }, configurable: true});
  c.resize(); return c;
};

SFA.sim({
  id: "c5-c03-polarite", ch: "c03", tag: "3D",
  titre: "Polarité globale : somme de vecteurs",
  resume: "Chaque liaison a un dipôle ; la molécule est polaire seulement si la somme n'est pas nulle.",
  but: "Choisis une molécule et fais-la tourner en la glissant à la souris ou au doigt. Le nuage coloré montre où sont les électrons (bleu = δ⁻, rouge = δ⁺). Affiche les dipôles de liaison puis la résultante, puis charge les plaques : la molécule polaire s'oriente, l'apolaire non. Compare CO₂ et H₂O, CH₄ et CH₃Cl.",
  aRetenir: "Une molécule est polaire si la somme vectorielle de ses dipôles de liaison n'est pas nulle. Il faut donc ΔEN ≠ 0 ET une géométrie qui ne compense pas les dipôles. CO₂, BF₃, CCl₄ : liaisons polaires, molécule apolaire (CH₄ : liaisons à peine polaires, ΔEN = 0,4, et molécule apolaire).",
  piege: "« Liaison polaire » ne veut pas dire « molécule polaire ». Remplacer un seul atome dans une molécule symétrique casse la symétrie : CH₄ est apolaire, CH₃Cl est polaire. Ici le dipôle est représenté par ΔEN (unités arbitraires), pas par un vrai moment dipolaire en debye.",
  build: function(k, S){
    var pal = S.draw.palette, EN = C5.EN, st = {yaw: 0.5, pitch: 0.3, drag: false, lx: 0, ly: 0};
    var TET = [[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]].map(function(v){ return v.map(function(x){ return x / Math.sqrt(3); }); });
    function bent(th){ var h = th * Math.PI / 360; return [[Math.cos(h), Math.sin(h), 0], [Math.cos(h), -Math.sin(h), 0]]; }
    function pyr(th){ var s = 2 / Math.sqrt(3) * Math.sin(th * Math.PI / 360), ca = Math.sqrt(1 - s * s), o = []; for (var i = 0; i < 3; i++){ var a = i * 2 * Math.PI / 3; o.push([s * Math.cos(a), s * Math.sin(a), -ca]); } return o; }
    var TRI = [[1,0,0],[-0.5,0.866,0],[-0.5,-0.866,0]];
    function M(name, cen, lig, dirs){ return {name: name, cen: cen, lig: lig, dirs: dirs}; }
    var MOL = {
      CO2: M("CO₂", "C", ["O", "O"], [[1,0,0],[-1,0,0]]),
      H2O: M("H₂O", "O", ["H", "H"], bent(104.5)),
      NH3: M("NH₃", "N", ["H", "H", "H"], pyr(107)),
      BF3: M("BF₃", "B", ["F", "F", "F"], TRI),
      SO2: M("SO₂", "S", ["O", "O"], bent(119)),
      CH4: M("CH₄", "C", ["H", "H", "H", "H"], TET),
      CCl4: M("CCl₄", "C", ["Cl", "Cl", "Cl", "Cl"], TET),
      CH3Cl: M("CH₃Cl", "C", ["H", "H", "H", "Cl"], TET),
      CHCl3: M("CHCl₃", "C", ["H", "Cl", "Cl", "Cl"], TET)
    };
    var COL = {H: "#eef1f6", C: "#59636f", N: "#4f7be0", O: "#e8594a", F: "#86d06f", Cl: "#3fb878", S: "#e8c63a", B: "#eba98a"};
    var RAD = {H: 0.55, C: 0.78, N: 0.76, O: 0.76, F: 0.72, Cl: 0.92, S: 0.95, B: 0.8};
    var c = C5.cvF(k, function(w){ return Math.round(w * (w < 460 ? 1.06 : 0.74)); });
    var sel = k.select("Molécule", Object.keys(MOL).map(function(x){ return [x, MOL[x].name]; }), "H2O");
    var showC = k.toggle("Montrer le nuage de charge", true);
    var showB = k.toggle("Montrer les dipôles de liaison", true), showN = k.toggle("Montrer la résultante", true);
    var field = k.toggle("Placer la molécule entre deux plaques chargées", false);
    k.button("⚡ Charger / décharger les plaques", function(){ field.set(!field.value); }, true);
    var ro = k.readouts(["Liaisons polaires ?", "Résultante", "Molécule"]);
    var nt = k.note("", "");
    var al = {f: 0}, T = 0;
    c.pointer(function(type, p){
      if (type === "down"){ st.drag = true; st.lx = p.x; st.ly = p.y; }
      else if (type === "drag" && st.drag){ st.yaw += (p.x - st.lx) * 0.012; st.pitch = Math.max(-1.4, Math.min(1.4, st.pitch + (p.y - st.ly) * 0.012)); st.lx = p.x; st.ly = p.y; }
      else if (type === "up") st.drag = false;
    });
    var lp = k.loop(function(dt, t){ T = t; al.f += ((field.value ? 1 : 0) - al.f) * Math.min(1, dt * 2.2); if (!st.drag && al.f < 0.02) st.yaw += dt * 0.35; k.redraw(); }); lp.play();
    function cross(a, b){ return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
    function rodr(v, ax, ang){ var cs = Math.cos(ang), sn = Math.sin(ang), cr = cross(ax, v), dt = ax[0] * v[0] + ax[1] * v[1] + ax[2] * v[2]; return [v[0] * cs + cr[0] * sn + ax[0] * dt * (1 - cs), v[1] * cs + cr[1] * sn + ax[1] * dt * (1 - cs), v[2] * cs + cr[2] * sn + ax[2] * dt * (1 - cs)]; }
    function plate(x, y, w, h, sgn, f){   /* plaque métallique en perspective ; sgn = +1 (plaque +) ou −1 */
      var ctx = c.ctx, d = w * 0.55, col = sgn > 0 ? [192, 50, 29] : [47, 127, 209];
      ctx.save();
      ctx.fillStyle = "rgba(40,55,80,.12)"; ctx.beginPath(); ctx.ellipse(x + w / 2, y + h + 4, w * 1.2, 4, 0, 0, 6.2832); ctx.fill();
      var g = ctx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, "#c3ccd8"); g.addColorStop(0.5, "#eef2f7"); g.addColorStop(1, "#aab5c3");
      ctx.fillStyle = g; S.draw.rrect(c, x, y, w, h, 3); ctx.fill(); ctx.strokeStyle = "#7d8ea3"; ctx.lineWidth = 1; ctx.stroke();
      if (f > 0.01){
        ctx.fillStyle = "rgba(" + col.join(",") + "," + (0.28 * f) + ")"; S.draw.rrect(c, x, y, w, h, 3); ctx.fill();
        ctx.font = "800 " + Math.round(w * 0.75) + "px Mulish, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillStyle = "rgba(" + col.join(",") + "," + f + ")";
        for (var i = 0; i < 6; i++) ctx.fillText(sgn > 0 ? "+" : "−", x + w / 2, y + h * (i + 0.5) / 6);
        S.draw.glow(c, x + w / 2, y + h / 2, h * 0.45, sgn > 0 ? "#c0321d" : "#2f7fd1", 0.18 * f);
      }
      ctx.restore();
    }
    k.draw(function(){
      var m = MOL[sel.value], W = c.W, H = c.H, ctx = c.ctx, net = [0, 0, 0], items = [], anyPolar = false, f = al.f;
      c.clear();
      /* décor : studio clair, sol en perspective */
      var bg = ctx.createRadialGradient(W / 2, H * 0.42, 10, W / 2, H * 0.5, Math.max(W, H) * 0.75); bg.addColorStop(0, "#fbfcfe"); bg.addColorStop(1, "#dfe6f0");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      var yF = H * 0.8; ctx.fillStyle = "rgba(160,175,195,.18)"; ctx.fillRect(0, yF, W, H - yF);
      ctx.strokeStyle = "rgba(120,135,160,.18)"; ctx.lineWidth = 1; for (var gx = -6; gx <= 6; gx++){ ctx.beginPath(); ctx.moveTo(W / 2 + gx * W * 0.06, yF); ctx.lineTo(W / 2 + gx * W * 0.16, H); ctx.stroke(); }
      for (var gy = 0; gy < 4; gy++){ var yy = yF + (H - yF) * Math.pow(gy / 3, 1.6); ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke(); }
      /* plaques, fils et générateur */
      var pw = Math.max(14, W * 0.035), ph = H * 0.66, py = H * 0.1, xl = 10, xr = W - 10 - pw;
      ctx.save(); ctx.strokeStyle = "#4a5568"; ctx.lineWidth = 2.5; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(xl + pw / 2, py + ph); ctx.lineTo(xl + pw / 2, H - 16); ctx.lineTo(W / 2 - 34, H - 16); ctx.moveTo(xr + pw / 2, py + ph); ctx.lineTo(xr + pw / 2, H - 16); ctx.lineTo(W / 2 + 34, H - 16); ctx.stroke();
      var bgr = ctx.createLinearGradient(0, H - 30, 0, H - 2); bgr.addColorStop(0, "#5b6678"); bgr.addColorStop(0.5, "#2b3445"); bgr.addColorStop(1, "#1b2230");
      ctx.fillStyle = bgr; S.draw.rrect(c, W / 2 - 36, H - 29, 72, 26, 6); ctx.fill();
      ctx.fillStyle = field.value ? "#7be08f" : "#6b7787"; ctx.beginPath(); ctx.arc(W / 2 - 22, H - 16, 3.5, 0, 6.2832); ctx.fill();
      ctx.font = "800 10px Mulish, sans-serif"; ctx.fillStyle = "#e8eef6"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(field.value ? "ON  − | +" : "OFF − | +", W / 2 + 6, H - 16); ctx.restore();
      plate(xl, py, pw, ph, -1, f); plate(xr, py, pw, ph, 1, f);
      /* lignes de champ : de la plaque + vers la plaque − */
      if (f > 0.02){ ctx.save(); ctx.strokeStyle = "rgba(98,54,196," + (0.22 * f) + ")"; ctx.lineWidth = 1.5; ctx.setLineDash([10, 8]); ctx.lineDashOffset = T * 30;
        for (var fl = 0; fl < 6; fl++){ var yl = py + ph * (fl + 0.5) / 6; ctx.beginPath(); ctx.moveTo(xr - 4, yl); ctx.lineTo(xl + pw + 4, yl); ctx.stroke(); } ctx.restore(); }
      m.dirs.forEach(function(u, i){
        var d = EN[m.lig[i]] - EN[m.cen]; if (Math.abs(d) >= 0.5) anyPolar = true;
        net[0] += d * u[0]; net[1] += d * u[1]; net[2] += d * u[2];
        items.push({u: u, d: d, lab: m.lig[i]});
      });
      var mag = Math.hypot(net[0], net[1], net[2]); if (mag < 0.02) mag = 0;
      var axv = [0, 0, 0], angA = 0, nvn = null;
      if (mag > 0){ nvn = [net[0] / mag, net[1] / mag, net[2] / mag]; axv = cross(nvn, [1, 0, 0]); var sl = Math.hypot(axv[0], axv[1], axv[2]); angA = Math.acos(Math.max(-1, Math.min(1, nvn[0]))); if (sl < 1e-6){ axv = [0, 1, 0]; if (nvn[0] < 0) angA = Math.PI; } else axv = [axv[0] / sl, axv[1] / sl, axv[2] / sl]; }
      /* dans le champ : la molécule polaire tourne pour aligner sa résultante (vers δ⁻) sur la plaque + ; agitation thermique légère */
      var rotM = function(u){
        var w = u;
        if (f > 0.001){
          if (mag > 0){ w = rodr(u, axv, angA * f); w = rodr(w, [0, 0, 1], 0.12 * Math.sin(T * 2.1) * f); w = rodr(w, [1, 0, 0], T * 0.9 * f); }
          else w = rodr(u, [1, 0, 0], T * 2.2 * f);
        }
        return C5.rot(w, st.yaw * (1 - f), st.pitch * (1 - f));
      };
      var cx = W / 2, cy = H * 0.44, R = Math.min(W * 0.255, H * 0.3), rA = R * 0.36;
      var P3 = function(v, s){ var k3 = 1 / (1 - 0.13 * v[2]); return [cx + R * s * v[0] * k3, cy - R * s * v[1] * k3, k3]; };
      items.forEach(function(it){ it.v = rotM(it.u); it.p = P3(it.v, 1); it.r = rA * RAD[it.lab] * it.p[2]; it.q = -it.d; });
      var qc = items.reduce(function(q, w){ return q + w.d; }, 0), rc = rA * RAD[m.cen];
      /* ombre portée au sol */
      ctx.save(); ctx.fillStyle = "rgba(40,55,80,.13)"; ctx.beginPath(); ctx.ellipse(cx, yF + (H - yF) * 0.35, R * 1.15, R * 0.16, 0, 0, 6.2832); ctx.fill(); ctx.restore();
      /* nuage de charge : enveloppe des atomes, teintée selon la charge partielle (bleu δ⁻, rouge δ⁺) */
      if (showC.value){
        var blobs = items.map(function(it){ return [it.p[0], it.p[1], it.r * 1.9, it.q]; }); blobs.push([cx, cy, rc * 1.9, qc]);
        ctx.save(); ctx.beginPath(); blobs.forEach(function(b){ ctx.moveTo(b[0] + b[2], b[1]); ctx.arc(b[0], b[1], b[2], 0, 6.2832); });
        ctx.fillStyle = "rgba(235,240,250,.55)"; ctx.fill(); ctx.clip();
        blobs.forEach(function(b){ var a = Math.min(0.62, Math.abs(b[3]) * 0.55), col = b[3] < 0 ? "47,127,209" : "214,64,46"; if (a < 0.04) return;
          var g = ctx.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2] * 1.25); g.addColorStop(0, "rgba(" + col + "," + a + ")"); g.addColorStop(1, "rgba(" + col + ",0)"); ctx.fillStyle = g; ctx.fillRect(b[0] - b[2] * 1.3, b[1] - b[2] * 1.3, b[2] * 2.6, b[2] * 2.6); });
        ctx.restore();
        ctx.save(); ctx.beginPath(); blobs.forEach(function(b){ ctx.moveTo(b[0] + b[2], b[1]); ctx.arc(b[0], b[1], b[2], 0, 6.2832); }); ctx.strokeStyle = "rgba(255,255,255,.0)"; ctx.restore();
      }
      /* atomes et liaisons, du fond vers l'avant */
      var all = items.slice(); all.push({center: true, v: [0, 0, 0]}); all.sort(function(p, q){ return p.v[2] - q.v[2]; });
      all.forEach(function(it){
        if (it.center){ C5.ball3(ctx, cx, cy, rc, COL[m.cen]); C5.sym3(ctx, m.cen, cx, cy, Math.max(12, rc * 0.62));
          if (Math.abs(qc) >= 0.5) S.draw.label(c, qc < 0 ? "δ⁻" : "δ⁺", cx - rc * 0.9, cy - rc * 1.05, {color: qc < 0 ? pal.acc : pal.red, size: 13}); return; }
        var p = it.p, ux = p[0] - cx, uy = p[1] - cy, ul = Math.hypot(ux, uy) || 1;
        if (it.v[2] < 0){ C5.ball3(ctx, p[0], p[1], it.r, COL[it.lab]); C5.stick3(ctx, cx, cy, p[0] - ux / ul * it.r * 0.5, p[1] - uy / ul * it.r * 0.5, rA * 0.34 * p[2], COL[m.cen], COL[it.lab]); }
        else { C5.stick3(ctx, cx + ux / ul * rc * 0.6, cy + uy / ul * rc * 0.6, p[0], p[1], rA * 0.34 * p[2], COL[m.cen], COL[it.lab]); C5.ball3(ctx, p[0], p[1], it.r, COL[it.lab]); }
        C5.sym3(ctx, it.lab, p[0], p[1], Math.max(10, it.r * 0.7));
        if (Math.abs(it.d) >= 0.5) S.draw.label(c, it.d > 0 ? "δ⁻" : "δ⁺", p[0] + it.r * 0.95, p[1] - it.r * 1.05, {color: it.d > 0 ? pal.acc : pal.red, size: 12});
        if (showB.value && Math.abs(it.d) >= 0.3){
          var a = P3(it.v, it.d > 0 ? 0.28 : 0.74), z = P3(it.v, it.d > 0 ? 0.74 : 0.28), nx = -(z[1] - a[1]), ny = z[0] - a[0], nl2 = Math.hypot(nx, ny) || 1, off = rA * 0.55;
          S.draw.arrow(c, a[0] + nx / nl2 * off, a[1] + ny / nl2 * off, z[0] + nx / nl2 * off, z[1] + ny / nl2 * off, "#2f7fd1", 2.8);
        }
      });
      if (showN.value && mag > 0){
        var nv = rotM([nvn[0], nvn[1], nvn[2]]), L = R * (0.55 + mag * 0.35);
        S.draw.arrow(c, cx - nv[0] * L * 0.35, cy + nv[1] * L * 0.35, cx + nv[0] * L, cy - nv[1] * L, pal.red, 5);
        S.draw.label(c, "résultante", cx + nv[0] * L, cy - nv[1] * L - 18, {color: pal.red, size: 12});
      } else if (showN.value) S.draw.label(c, "résultante nulle", cx, cy + R * 1.45, {color: pal.green, size: 13});
      S.draw.text(c, m.name, xl + pw + 14, 18, {size: 18, align: "left", color: pal.ink, weight: 800});
      S.draw.text(c, mag ? "polaire" : "apolaire", xl + pw + 14, 38, {size: 12.5, align: "left", color: mag ? pal.red : pal.green});
      var lg = [["#2f7fd1", "dipôle de liaison (vers δ⁻)"], [pal.red, "résultante"]];
      S.draw.legend(c, lg, xr - 8, 8, {align: "right"});
      if (showC.value && W >= 400){ var lx = xr - 8 - 170, lyy = 50; ctx.save(); var gg = ctx.createLinearGradient(lx, 0, lx + 120, 0); gg.addColorStop(0, "rgba(47,127,209,.75)"); gg.addColorStop(0.5, "rgba(235,240,250,.9)"); gg.addColorStop(1, "rgba(214,64,46,.75)"); ctx.fillStyle = gg; S.draw.rrect(c, lx + 25, lyy, 120, 10, 5); ctx.fill(); ctx.restore();
        S.draw.text(c, "δ⁻", lx + 14, lyy + 5, {size: 11, color: pal.acc}); S.draw.text(c, "δ⁺", lx + 158, lyy + 5, {size: 11, color: pal.red}); S.draw.text(c, "nuage de charge", lx + 85, lyy + 20, {size: 10.5, color: pal.grey, weight: 700}); }
      S.draw.text(c, f < 0.5 ? "glisse pour tourner la molécule" : mag > 0 ? "le côté δ⁻ se tourne vers la plaque +" : "aucune orientation privilégiée", W / 2, py + ph + 14, {size: 11.5, color: pal.grey, halo: true});
      ro.set(0, anyPolar ? "oui" : "non (ΔEN < 0,5)"); ro.set(1, mag ? S.fmt(mag, 1) + " (unités ΔEN)" : "nulle"); ro.set(2, mag ? "polaire" : "apolaire");
      nt.set((mag ? "Les dipôles ne se compensent pas : un côté est δ⁻, l'autre δ⁺." : (anyPolar ? "Les liaisons sont polaires, mais la symétrie annule la somme : molécule apolaire." : "Presque aucune différence d'électronégativité : molécule apolaire.")) + (field.value ? (mag ? " Dans le champ, le côté δ⁻ se tourne vers la plaque +." : " Dans le champ, rien ne la fait s'orienter : elle tourne librement.") : ""), mag ? "" : "ok");
    });
  }
});

/* ---------- cinq solides en 3D : structure → propriétés (refonte lot J, 25/12/2026 : cristal 3D qu'on fait tourner) ---------- */
(function(){
  /* structures en unités de « distance entre voisins » ; chaque atome : {p:[x,y,z], e:espèce} ; liaisons : [i, j] */
  function cen(at){ var c = [0, 0, 0]; at.forEach(function(a){ c[0] += a.p[0]; c[1] += a.p[1]; c[2] += a.p[2]; }); c = c.map(function(v){ return v / at.length; }); at.forEach(function(a){ a.p = [a.p[0] - c[0], a.p[1] - c[1], a.p[2] - c[2]]; }); return at; }
  function near(at, d, tol){ var b = [], i, j; for (i = 0; i < at.length; i++) for (j = i + 1; j < at.length; j++){ var dx = at[i].p[0] - at[j].p[0], dy = at[i].p[1] - at[j].p[1], dz = at[i].p[2] - at[j].p[2]; if (Math.abs(Math.sqrt(dx * dx + dy * dy + dz * dz) - d) < tol) b.push([i, j]); } return b; }
  function nacl(){ var at = [], i, j, k; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++) at.push({p:[i, j, k], e:(i + j + k) % 2 ? "Cl" : "Na"}); cen(at); return {at:at, b:near(at, 1, 0.01)}; }
  function cu(){ var at = [], s = Math.SQRT2 / 2, i, j, k; for (i = 0; i <= 4; i++) for (j = 0; j <= 4; j++) for (k = 0; k <= 4; k++) if ((i + j + k) % 2 === 0) at.push({p:[i * s, j * s, k * s], e:"Cu"}); cen(at); return {at:at, b:[]}; }
  function i2(){ var at = [], b = [], i, j, k; for (i = 0; i < 3; i++) for (j = 0; j < 3; j++) for (k = 0; k < 3; k++){ var c = [i * 1.75, j * 1.55, k * 1.75], a = (j % 2 ? 0.7 : -0.7) + (k % 2 ? 0.25 : 0), dx = Math.cos(a) * 0.36, dz = Math.sin(a) * 0.36;
      at.push({p:[c[0] - dx, c[1], c[2] - dz], e:"I", m:at.length >> 1}); at.push({p:[c[0] + dx, c[1], c[2] + dz], e:"I", m:at.length >> 1}); b.push([at.length - 2, at.length - 1]); } cen(at); return {at:at, b:b}; }
  function diamant(){ var a = 4 / Math.sqrt(3), at = [], i, j, k, q, B = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0], [0.25, 0.25, 0.25], [0.25, 0.75, 0.75], [0.75, 0.25, 0.75], [0.75, 0.75, 0.25]];
    for (i = -1; i <= 2; i++) for (j = -1; j <= 2; j++) for (k = -1; k <= 2; k++) for (q = 0; q < B.length; q++){ var p = [(i + B[q][0]) * a - a, (j + B[q][1]) * a - a, (k + B[q][2]) * a - a]; if (Math.hypot(p[0] + 0.3, p[1] + 0.3, p[2] + 0.3) < 2.45) at.push({p:p, e:"C"}); }
    cen(at); return {at:at, b:near(at, 1, 0.02)}; }
  function graphite(){ var at = [], L, i, j, s3 = Math.sqrt(3);
    for (L = 0; L < 3; L++) for (i = -4; i <= 4; i++) for (j = -4; j <= 4; j++) [[0, 0], [0, 1]].forEach(function(bs){ var x = i * s3 + j * s3 / 2, z = j * 1.5 + bs[1] + (L % 2 ? 1 : 0); if (Math.hypot(x, z - 0.5) < 2.75) at.push({p:[x, (L - 1) * 2.36, z], e:"C", L:L}); });
    cen(at); return {at:at, b:near(at, 1, 0.02).filter(function(b){ return at[b[0]].L === at[b[1]].L; })}; }
  var STR = {NaCl:nacl(), Cu:cu(), I2:i2(), C:diamant(), G:graphite()};
  Object.keys(STR).forEach(function(kk){ var mx = [0, 0, 0]; STR[kk].at.forEach(function(a){ for (var q = 0; q < 3; q++) mx[q] = Math.max(mx[q], Math.abs(a.p[q])); }); STR[kk].mx = mx; });
  Object.keys(STR).forEach(function(kk){ var R = 0; STR[kk].at.forEach(function(a, i){ R = Math.max(R, Math.hypot(a.p[0], a.p[1], a.p[2])); a.h = [Math.sin(i * 12.9898) * 43758.5453 % 1, Math.sin(i * 78.233) * 12345.678 % 1, Math.sin(i * 39.425) * 24634.634 % 1].map(function(v){ return Math.abs(v) * 6.2832; }); }); STR[kk].R = R; });
  var COL = {Na:"#8a5cd6", Cl:"#2fa84f", Cu:"#c8743a", I:"#7b3fa8", C:"#3b4452"}, RAD = {Na:0.16, Cl:0.27, Cu:0.27, I:0.3, C:0.2};
SFA.sim({
  id: "c5-c03-solides", ch: "c03", tag: "Comparaison",
  titre: "Cinq solides, cinq structures, cinq comportements",
  resume: "NaCl, cuivre, diiode, diamant, graphite : fais tourner chaque cristal en 3D, chauffe-le, frappe-le, branche une pile. La structure explique les propriétés.",
  but: "Fais tourner le cristal à la souris et regarde comment les particules sont rangées. Puis chauffe-le (curseur), frappe-le au marteau ou branche une pile, et compare les cinq solides : qui se casse, qui se déforme, qui fond facilement, qui conduit.",
  aRetenir: "Ionique (NaCl) : ions + et − alternés, dur et cassant, fusion élevée, conduit seulement fondu ou dissous. Métallique (Cu) : cations dans un « nuage » d'électrons mobiles, malléable, conduit toujours. Moléculaire (I₂) : molécules tenues par des interactions faibles, mou, fusion basse. Covalent (diamant) : chaque atome lié à 4 voisins, très dur, fusion très élevée ; le graphite, en couches, est mou et conducteur.",
  piege: "Diamant et graphite sont tous deux du carbone pur : c'est l'arrangement des atomes qui change tout. Ne confonds pas « liaison covalente forte » (dans la molécule I₂ ou dans le réseau du diamant) et « interactions faibles » entre les molécules : quand I₂ fond, on ne casse pas les liaisons I–I. Les températures de fusion sont arrondies (≈ 3 500 °C pour le carbone, hors de portée du curseur).",
  build: function(k, S){
    var D = LABC, c = k.canvas(560, {studio:true});
    D.adapt(c, function(w){ return w < 420 ? 520 : 560; });
    var DAT = {
      NaCl: {n:"Chlorure de sodium NaCl", court:"NaCl", type:"ionique", mp:801, bp:1465, dur:"dur mais cassant", cs:"non", cf:"oui (fondu ou dissous)", sol:"soluble dans l'eau",
             mart:"Le cristal se casse net : en glissant d'un rang, des ions de même signe se retrouvent face à face et se repoussent.", pile:"Pas de courant : les ions sont bloqués dans le réseau.", leg:[["Na", "Na⁺"], ["Cl", "Cl⁻"]]},
      Cu: {n:"Cuivre Cu", court:"Cu", type:"métallique", mp:1085, bp:2562, dur:"malléable, ductile", cs:"oui", cf:"oui", sol:"insoluble",
           mart:"Le métal se déforme sans se casser : les couches de cations glissent dans le nuage d'électrons, qui les tient toujours.", pile:"Courant : les électrons libres se déplacent vers la borne +.", leg:[["Cu", "cation de cuivre"], ["e", "électron libre"]]},
      I2: {n:"Diiode I₂", court:"I₂", type:"moléculaire", mp:114, bp:184, dur:"mou, friable", cs:"non", cf:"non", sol:"très peu soluble dans l'eau",
           mart:"Il s'émiette : seules des interactions faibles tiennent les molécules entre elles.", pile:"Pas de courant : aucune particule chargée mobile.", leg:[["I", "molécule I₂"]]},
      C: {n:"Diamant C", court:"diamant", type:"covalent (réseau 3D)", mp:3500, bp:99999, dur:"le plus dur des matériaux naturels", cs:"non", cf:"—", sol:"insoluble",
          mart:"Rien ne bouge : chaque atome est lié à 4 voisins par des liaisons covalentes fortes.", pile:"Pas de courant : tous les électrons de valence sont engagés dans les liaisons.", leg:[["C", "C, lié à 4 voisins"]]},
      G: {n:"Graphite C", court:"graphite", type:"covalent (couches)", mp:3500, bp:99999, dur:"mou (il marque le papier)", cs:"oui, dans les couches", cf:"—", sol:"insoluble",
          mart:"La couche du dessus glisse : entre les couches, il n'y a que des interactions faibles. C'est pourquoi le graphite écrit.", pile:"Courant : un électron par atome est mobile dans chaque couche.", leg:[["C", "C, lié à 3 voisins"]]}
    };
    var sel = k.select("Solide", Object.keys(DAT).map(function(x){ return [x, DAT[x].n]; }), "NaCl", function(){ demo.stop(); st.hit = st.T; });
    var T = k.slider("Température", 0, 2000, 10, 20, "°C", function(){ demo.stop(); st.heatT = st.T; });
    var act = k.seg("Action", [["rien", "Observer"], ["marteau", "Frapper"], ["pile", "Brancher une pile"]], "rien", function(v){ demo.stop(); if (v === "marteau") st.hit = st.T; });
    var demo = D.demo(k, function(){ st.dt = 0; st.step = -1; st.idle = 9; });
    var ro = k.readouts(["Type de solide", "État à cette température", "Dureté", "Fusion", "Conduit (solide)", "Conduit (fondu)"]);
    var nt = k.note("", "");
    var REST = {yaw:0.436, pitch:0.26}, st = {yaw:REST.yaw, pitch:REST.pitch, T:0, hit:-9, dt:0, step:-1, drag:null, idle:9, el:[], heatT:-9}, i;
    var rt = (function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; })();
    for (i = 0; i < 46; i++) st.el.push({p:[Math.sin(i * 3.1) * 1.6, Math.cos(i * 1.7) * 1.6, Math.sin(i * 2.3 + 1) * 1.6], v:[Math.sin(i), Math.cos(i * 1.3), Math.sin(i * 0.7)]});
    /* démo, 6 s par solide : NaCl frappé, cuivre frappé puis branché, diiode chauffé, diamant frappé, graphite frappé puis branché */
    var STEPS = [[0, "NaCl", 20, "rien"], [1.0, null, null, "marteau"], [6, "Cu", 20, "rien"], [7, null, null, "marteau"], [9.5, null, null, "pile"], [12, "I2", 20, "rien"], [12.8, null, "chauffe", null], [18, "C", 20, "rien"], [19, null, null, "marteau"], [24, "G", 20, "rien"], [25, null, null, "marteau"], [27.5, null, null, "pile"], [30, "fin"]];
    c.pointer(function(type, p){
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : "grab"; return; }
      if (type === "down"){ st.drag = {x:p.x, y:p.y}; demo.stop(); }
      else if (type === "drag" && st.drag){ st.yaw += (p.x - st.drag.x) * 0.011; st.pitch = D.clamp(st.pitch + (p.y - st.drag.y) * 0.011, -1.3, 1.3); st.drag = {x:p.x, y:p.y}; st.idle = 0; render(); }
      else if (type === "up") st.drag = null;
    });
    function rot(p){ var a = st.yaw, b = st.pitch, x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1]; return [x, y * Math.cos(b) - z * Math.sin(b), y * Math.sin(b) + z * Math.cos(b)]; }
    /* direction du monde qui apparaît « vers la droite » à l'écran */
    function screenRight(){ return [Math.cos(st.yaw), 0, Math.sin(st.yaw)]; }
    function stateOf(d, t){ return t < d.mp ? "solide" : t < d.bp ? "liquide" : "gaz"; }
    function nice(v){ var e = Math.pow(10, Math.floor(Math.log10(v))), f = v / e; return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * e; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 420, dk = D.dk(ctx), key = sel.value, d = DAT[key], s = STR[key], t = T.value, state = stateOf(d, t), big3 = d.mp >= 3500;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- en-tête ---- */
      var hh = 72; D.card(ctx, 10, 10, W - 20, hh);
      var bigT = d.court + " · solide " + d.type.replace(" (réseau 3D)", "").replace(" (couches)", " en couches"), bs = mob ? 22 : 26;
      while (bs > 15 && D.tw(ctx, bigT, bs, 800) > W - 60 - (mob ? 0 : 120)) bs -= 0.5;
      D.T(ctx, bigT, 26, 10 + hh * 0.4, {s:bs, w:800, a:"left"});
      var chip = state + " à " + S.fmt(t, 0) + " °C", chc = state === "solide" ? D.BLUE : state === "liquide" ? D.ORANGE : D.RED;
      if (26 + D.tw(ctx, bigT, bs, 800) + 24 + D.tagW(ctx, chip, {s:12}) < W - 24) D.tag(ctx, chip, W - 26, 10 + hh * 0.4, {s:12, a:"right", c:chc});
      var small = (big3 ? "fusion vers 3 500 °C" : "fusion à " + d.mp + " °C") + " · " + d.dur + " · conduit : " + (d.cs.indexOf("oui") === 0 ? "oui" : d.cf.indexOf("oui") === 0 ? "fondu seulement" : "non");
      var ss = mob ? 12 : 13; while (ss > 11 && D.tw(ctx, small, ss, 600) > W - 50) ss -= 0.5; if (D.tw(ctx, small, ss, 600) > W - 50) small = (big3 ? "fusion ≈ 3 500 °C" : "fusion " + d.mp + " °C") + " · " + d.dur;
      D.T(ctx, small, 26, 10 + hh * 0.77, {s:ss, w:600, a:"left", c:D.MUT});
      /* ---- scène 3D ---- */
      var cy0 = 10 + hh + 10, chh = H - cy0 - 10, cx0 = 10, cw = W - 20; D.card(ctx, cx0, cy0, cw, chh, {fill:"rgba(255,255,255,.92)"});
      var showTh = t !== 20, thW = showTh ? (act.value === "pile" ? 76 : mob ? 50 : 66) : 8, ax0 = cx0 + 8, ax1 = cx0 + cw - thW - 6, ay0 = cy0 + 30, ay1 = cy0 + chh - (act.value === "marteau" ? 58 : 34);
      var pile = act.value === "pile", ham = act.value === "marteau";
      var hs = ham ? st.T - st.hit : 99, hp = D.ease(D.clamp((hs - 0.5) / 1.0, 0, 1)), pr = D.clamp((hs - 1.5) / 0.4, 0, 1), sep = D.ease(D.clamp((hs - 2.3) / 0.7, 0, 1));
      /* cadrage : boîte de l'image projetée (vue actuelle), avec la place du glissement ; lissé pour éviter les à-coups */
      var bxa = 1e9, bxb = -1e9, bya = 1e9, byb = -1e9; s.at.forEach(function(a){ var r0 = rot(a.p), m0 = RAD[a.e] * 1.15; bxa = Math.min(bxa, r0[0] - m0); bxb = Math.max(bxb, r0[0] + m0); bya = Math.min(bya, r0[1] - m0); byb = Math.max(byb, r0[1] + m0); });
      var hpR = ham ? D.ease(D.clamp((st.T - st.hit - 0.5) / 1.0, 0, 1)) : 0; if (ham && (key === "NaCl" || key === "Cu" || key === "G")){ bxb += (key === "Cu" ? 1.45 : key === "G" ? 1.75 : 1.05) * hpR; if (key === "NaCl") byb += 0.95 * D.ease(D.clamp((st.T - st.hit - 2.3) / 0.7, 0, 1)); }
      var availH = ay1 - ay0 - (pile ? 44 : 0), scT = Math.min((ax1 - ax0) / (bxb - bxa), availH / (byb - bya)) * 0.94;
      var fit = st.fit && st.fitKey === key + act.value.charAt(0) ? st.fit : {sc:scT, cx:(bxa + bxb) / 2, cy:(bya + byb) / 2}; st.fitKey = key + act.value.charAt(0); fit.sc += (scT - fit.sc) * 0.18; fit.cx += ((bxa + bxb) / 2 - fit.cx) * 0.18; fit.cy += ((bya + byb) / 2 - fit.cy) * 0.18; st.fit = fit;
      var sc = fit.sc, ccx = (ax0 + ax1) / 2 - fit.cx * sc, ccy = ay0 + (pile ? 44 : 0) + availH / 2 + fit.cy * sc;
      var tk = (t + 273) / ((big3 ? 3800 : d.mp) + 273), amp = state === "solide" ? 0.03 + 0.08 * tk : 0, liq = state === "liquide", gas = state === "gaz";
      var drift = pile && (key === "Cu" || key === "G" || (key === "NaCl" && liq)), sr = screenRight();
      /* face avant : celle dont la normale regarde le plus vers nous (pour les signes + et −) */
      var front = null, fz = -9; [[0, 1], [0, -1], [1, 1], [1, -1], [2, 1], [2, -1]].forEach(function(f){ var nv = [0, 0, 0]; nv[f[0]] = f[1]; var z = rot(nv)[2]; if (z > fz){ fz = z; front = f; } });
      var pts = s.at.map(function(a, ia){
        var p = a.p.slice(), h = a.h, w = st.T * 9;
        if (state === "solide"){ p[0] += amp * Math.sin(w + h[0]); p[1] += amp * Math.sin(w * 1.1 + h[1]); p[2] += amp * Math.sin(w * 0.9 + h[2]); }
        else if (gas && key === "NaCl"){ /* vapeur de NaCl : paires Na⁺Cl⁻ neutres (deux indices qui se suivent sont toujours de signes contraires) */
          var a0 = s.at[ia - ia % 2], w3 = st.T * 0.9, an = st.T * 0.8 + a0.h[0] * 2; for (var q3 = 0; q3 < 3; q3++) p[q3] = a0.p[q3] * (q3 === 1 ? 1.5 : 1.7) + 1.6 * Math.sin(w3 * [1, 1.2, 0.8][q3] + a0.h[q3] * 3);
          if (ia % 2){ p[0] += 0.44 * Math.cos(an); p[1] += 0.44 * Math.sin(an) * 0.9; p[2] += 0.44 * Math.sin(an) * 0.43; } }
        else { var A = gas ? 1.6 : 0.5, w2 = st.T * (gas ? 0.9 : 0.6), hm = key === "I2" ? s.at[2 * a.m].h : h, pc = key === "I2" ? [(s.at[2 * a.m].p[0] + s.at[2 * a.m + 1].p[0]) / 2, (s.at[2 * a.m].p[1] + s.at[2 * a.m + 1].p[1]) / 2, (s.at[2 * a.m].p[2] + s.at[2 * a.m + 1].p[2]) / 2] : p, g2 = gas ? 0.7 : 0;
          /* le diiode garde ses molécules intactes : on déplace la molécule entière */
          p[0] += pc[0] * g2 + A * Math.sin(w2 + hm[0] * 3); p[1] += pc[1] * (gas ? 0.5 : -0.15) - (liq ? 0.35 : 0) + A * Math.sin(w2 * 1.2 + hm[1] * 3); p[2] += pc[2] * g2 + A * Math.sin(w2 * 0.8 + hm[2] * 3); }
        if (ham && state === "solide"){ var top = a.p[1] > 0.01 || (key === "G" && a.L === 2);
          if (key === "NaCl" && top){ p[0] += hp; p[1] += sep * 0.9; }
          else if (key === "Cu" && top){ p[0] += hp * Math.SQRT2; }
          else if (key === "G" && a.L === 2){ p[0] += hp * 1.73; }
          else if (key === "I2" && a.p[1] > -0.5){ var mi = a.m || 0, cr = D.clamp((hs - 0.6) / 0.8, 0, 1); p[0] += cr * 0.9 * Math.sin(mi * 2.1); p[1] -= cr * (a.p[1] + 1.6) * 0.45; p[2] += cr * 0.9 * Math.cos(mi * 1.3); }
          else if (key === "C"){ p[0] += Math.sin(hs * 60) * 0.03 * Math.max(0, 1 - Math.abs(hs - 0.5) * 2); } }
        if (drift && key === "NaCl"){ var sg = a.e === "Na" ? -1 : 1, mv = ((st.T * 0.35 * sg + h[0]) % 1 + 1) % 1; p[0] += sr[0] * (mv - 0.5) * 0.8; p[2] += sr[2] * (mv - 0.5) * 0.8; }
        var r = rot(p), sp = 1 / (1 - 0.055 * r[2]), onF = front && Math.abs(a.p[front[0]] - front[1] * s.mx[front[0]]) < 0.01;
        return {x:ccx + r[0] * sc * sp, y:ccy - r[1] * sc * sp, z:r[2], s:sp, e:a.e, f:onF, top:a.p[1] > 0.01, mid:Math.abs(a.p[1]) < 0.01, p0:a.p}; });
      var items = [], bondCol = dk ? "#5d6a80" : "#9aa6b5";
      if (state === "solide" || key === "I2") s.b.forEach(function(b){ var P = pts[b[0]], Q = pts[b[1]]; if (!P || !Q) return;
        if (key === "NaCl" && ham && hp > 0.02 && (s.at[b[0]].p[1] > 0.01) !== (s.at[b[1]].p[1] > 0.01)) return;
        items.push({z:Math.min(P.z, Q.z) - 0.01, f:function(){ ctx.save(); ctx.strokeStyle = key === "NaCl" ? (dk ? "rgba(150,170,200,.55)" : "rgba(80,95,115,.55)") : bondCol; ctx.lineWidth = key === "NaCl" ? 1.6 : Math.max(2, sc * 0.09); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(P.x, P.y); ctx.lineTo(Q.x, Q.y); ctx.stroke(); ctx.restore(); }}); });
      pts.forEach(function(P, ip){ if (gas && key === "NaCl" && ip === pts.length - 1 && pts.length % 2) return;   /* l'ion resté sans partenaire n'est pas dessiné */
        var r = Math.max(2.5, RAD[P.e] * sc * P.s); items.push({z:P.z, f:function(){ var fog = D.clamp(0.55 + 0.45 * (P.z / (s.R + 0.5) + 1) / 2, 0.45, 1); ctx.save(); ctx.globalAlpha = gas ? fog * 0.85 : fog; D.ball(ctx, P.x, P.y, r, COL[P.e]); ctx.restore();
        if (r >= 10.5 && ((key === "NaCl" && P.f && state === "solide") || key === "Cu")) D.raw(ctx, function(){ D.T(ctx, P.e === "Cl" ? "−" : "+", P.x, P.y + 0.5, {s:Math.max(11, Math.min(16, r * 1.05)), w:800, c:"rgba(255,255,255,.95)"}); }); }}); });
      /* électrons libres du cuivre (et du graphite branché) */
      if (key === "Cu" || (key === "G" && pile)){
        st.el.forEach(function(e2, ie){ var p = e2.p.slice();
          if (key === "G"){ var L = ie % 3; p[1] = (L - 1) * 2.36 + 0.02; var mv = (((st.T * (drift ? 0.25 : 0.04)) + ie * 0.137) % 1); p[0] = sr[0] * (mv - 0.5) * 4.6 + Math.sin(ie * 2.3) * 1.2 * sr[2]; p[2] = sr[2] * (mv - 0.5) * 4.6 - Math.sin(ie * 2.3) * 1.2 * sr[0]; }
          else if (drift){ var mv2 = (((st.T * 0.22) + ie * 0.0217) % 1); p = [sr[0] * (mv2 - 0.5) * 2.7 + e2.v[0] * 1.2 * sr[2], e2.v[1] * 1.25, sr[2] * (mv2 - 0.5) * 2.7 - e2.v[0] * 1.2 * sr[0]]; }
          else { p = [Math.sin(st.T * 0.9 + ie * 1.7) * 1.3, Math.sin(st.T * 0.7 + ie * 2.9) * 1.3, Math.cos(st.T * 0.8 + ie * 1.1) * 1.3]; }
          var r = rot(p), sp = 1 / (1 - 0.055 * r[2]), x = ccx + r[0] * sc * sp, y = ccy - r[1] * sc * sp;
          items.push({z:r[2] + 0.6, f:function(){ D.raw(ctx, function(){ ctx.save(); ctx.fillStyle = dk ? "#ffd27a" : "#f6c12e"; ctx.strokeStyle = dk ? "#0d1420" : "#5a4100"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(x, y, 2.3, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }); }}); });
      }
      ctx.save(); D.rr(ctx, cx0 + 1, cy0 + 1, cw - 2, chh - 2, 12); ctx.clip(); items.sort(function(a, b){ return a.z - b.z; }).forEach(function(it){ it.f(); }); ctx.restore();
      /* NaCl frappé : ions de même signe face à face, en rouge, qui se repoussent */
      if (ham && state === "solide" && key === "NaCl" && pr > 0){
        pts.forEach(function(P){ if (!P.top || !P.f) return; var below = pts.filter(function(Q){ return Q.mid && Q.f && Math.abs(Q.p0[0] - (P.p0[0] + 1)) < 0.01 && Math.abs(Q.p0[2] - P.p0[2]) < 0.01; })[0]; if (!below || below.e !== P.e) return;
          var r1 = RAD[P.e] * sc * P.s + 4, r2 = RAD[below.e] * sc * below.s + 4;
          ctx.save(); ctx.globalAlpha = pr; ctx.strokeStyle = D.RED; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.arc(P.x, P.y, r1, 0, 6.2832); ctx.stroke(); ctx.beginPath(); ctx.arc(below.x, below.y, r2, 0, 6.2832); ctx.stroke();
          D.arrow(ctx, P.x, P.y - r1 - 2, P.x, P.y - r1 - 17, D.RED, 2.4, 7); D.arrow(ctx, below.x, below.y + r2 + 2, below.x, below.y + r2 + 17, D.RED, 2.4, 7); ctx.restore(); });
      }
      /* marteau : tête en acier, il frappe la moitié du haut par la gauche */
      if (ham && hs < 1.6){ var hx = Math.max(cx0 + 56, ccx + (bxa - 0.1) * sc - 6), hy = Math.max(cy0 + 108, ccy - sc * 0.45), sw = hs < 0.5 ? -0.9 + 0.9 * D.ease(hs / 0.5) : -(hs - 0.5) * 0.7, al = hs > 1.1 ? Math.max(0, 1 - (hs - 1.1) / 0.5) : 1;
        ctx.save(); ctx.globalAlpha = al; ctx.translate(hx - 18, hy - 70); ctx.rotate(sw);
        ctx.fillStyle = D.lin(ctx, -5, 0, 5, 0, [[0, "#a77a48"], [0.5, "#d8b07c"], [1, "#7f5730"]]); D.rr(ctx, -5, 0, 10, 70, 4); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, 52, 0, 94, [[0, "#eef1f5"], [0.3, "#c3cad3"], [0.7, "#8a939e"], [1, "#5d6672"]]); D.rr(ctx, -14, 58, 32, 34, 4); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,.75)"; ctx.fillRect(-11, 61, 26, 4); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; D.rr(ctx, -14, 58, 32, 34, 4); ctx.stroke(); ctx.restore();
        if (hs > 0.45 && hs < 0.8){ var bx = hx + 4, byy = hy; ctx.save(); ctx.strokeStyle = D.ORANGE; ctx.lineWidth = 2.2; for (i = 0; i < 6; i++){ var aa = i / 6 * 6.2832; ctx.beginPath(); ctx.moveTo(bx + Math.cos(aa) * 8, byy + Math.sin(aa) * 8); ctx.lineTo(bx + Math.cos(aa) * 18, byy + Math.sin(aa) * 18); ctx.stroke(); } ctx.restore(); } }
      var msg = "";
      if (ham) msg = state !== "solide" ? "ce n'est plus un solide : rien à frapper" : key === "NaCl" ? (sep > 0.1 ? "même signe face à face : le cristal se casse" : pr > 0 ? "+ face à + , − face à − : ils se repoussent" : "un rang d'ions glisse…") : key === "Cu" ? "les couches glissent : le métal se déforme" : key === "G" ? "la couche du dessus glisse" : key === "I2" ? "il s'émiette" : "rien ne bouge : le diamant est très dur";
      if (msg && hs > 0.7){ var my3 = cy0 + chh - 40, mx3 = (ax0 + ax1) / 2;
        if (key === "NaCl" && state === "solide" && sep > 0.6){ var ty = [], by2 = []; pts.forEach(function(P){ if (!P.f) return; if (P.top) ty.push(P.y + RAD[P.e] * sc * P.s); else if (P.mid) by2.push(P.y - RAD[P.e] * sc * P.s); });
          if (ty.length && by2.length){ my3 = (Math.max.apply(null, ty) + Math.min.apply(null, by2)) / 2; var xs3 = pts.filter(function(P){ return P.f; }).map(function(P){ return P.x; }); mx3 = (Math.min.apply(null, xs3) + Math.max.apply(null, xs3)) / 2; } }
        var mw3 = D.tagW(ctx, msg, {s:13}); D.tag(ctx, msg, D.clamp(mx3, cx0 + 8 + mw3 / 2, cx0 + cw - 8 - mw3 / 2), my3, {s:13, c:key === "C" || key === "Cu" || key === "G" ? D.GREEN : D.RED}); }
      /* pile : électrodes, fils, symbole de pile, lampe ; électrons qui avancent */
      var on = pile && (key === "Cu" || key === "G" || (key === "NaCl" && liq));
      if (pile){ var ex0 = ax0 + 8, ex1 = ax1 - 8, ey0 = ccy - sc * 1.15, ey1 = ccy + sc * 1.15, ly = ay0 + 4, wc = dk ? "#8a97aa" : "#5b6e86";
        [[ex0, "−", "#2b3442"], [ex1, "+", D.RED]].forEach(function(e3){ ctx.fillStyle = D.lin(ctx, e3[0] - 5, 0, e3[0] + 5, 0, [[0, "#7d8796"], [0.5, "#e2e6ec"], [1, "#6c7682"]]); D.rr(ctx, e3[0] - 5, ey0, 10, ey1 - ey0, 2); ctx.fill(); D.T(ctx, e3[1], e3[0], ey1 + 14, {s:16, w:800, c:e3[2]}); });
        var bxp = ex0 + (ex1 - ex0) * 0.3, lxp = ex0 + (ex1 - ex0) * 0.68, lr = 20;
        D.line(ctx, [[ex0, ey0], [ex0, ly], [bxp - 6, ly]], wc, 2); D.line(ctx, [[bxp + 6, ly], [lxp - lr, ly]], wc, 2); D.line(ctx, [[lxp + lr, ly], [ex1, ly], [ex1, ey0]], wc, 2);
        /* symbole de pile : grand trait (+) à droite, petit trait épais (−) à gauche */
        D.line(ctx, [[bxp - 5, ly - 8], [bxp - 5, ly + 8]], D.INK, 4.5); D.line(ctx, [[bxp + 5, ly - 15], [bxp + 5, ly + 15]], D.INK, 2.2);
        D.T(ctx, "pile", bxp, ly + 26, {s:12, w:800, c:D.MUT});
        /* lampe */
        if (on){ ctx.save(); D.rr(ctx, cx0 + 1, cy0 + 1, cw - 2, chh - 2, 12); ctx.clip(); D.glow(ctx, lxp, ly, 58, "#ffd34d", 0.75 + 0.1 * Math.sin(st.T * 5)); ctx.restore(); }
        D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(lxp, ly, lr, 0, 6.2832); ctx.fillStyle = on ? D.rad(ctx, lxp - 5, ly - 6, 2, lr, [[0, "#fffbe6"], [0.6, "#ffe27a"], [1, "#f2b61f"]]) : (dk ? "rgba(160,190,230,.12)" : "rgba(240,244,248,.95)"); ctx.fill(); ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 1.6; ctx.stroke();
          ctx.strokeStyle = on ? "#b86b00" : (dk ? "#8a97aa" : "#7d8796"); ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(lxp - lr * 0.7, ly + lr * 0.3); for (var zz = 0; zz <= 6; zz++) ctx.lineTo(lxp - lr * 0.5 + zz * lr / 6, ly + (zz % 2 ? -1 : 1) * lr * 0.22); ctx.lineTo(lxp + lr * 0.7, ly + lr * 0.3); ctx.stroke(); ctx.restore(); });
        if (on){ var path = [[ex1, ey0], [ex1, ly], [lxp + lr, ly], [lxp - lr, ly], [bxp + 6, ly], [bxp - 6, ly], [ex0, ly], [ex0, ey0]], plen = 0; for (i = 1; i < path.length; i++) plen += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]);
          for (i = 0; i < 12; i++){ var fp = ((st.T * 0.12 + i / 12) % 1), q2 = D.along(path, fp); D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffd27a" : "#f2b61f"; ctx.strokeStyle = dk ? "#0d1420" : "#7a5a00"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(q2[0], q2[1], 3.4, 0, 6.2832); ctx.fill(); ctx.stroke(); }); } }
        /* étiquette de la lampe : version courte si elle devait toucher « pile » ou le fil de droite */
        var lt = on ? "la lampe brille : le courant passe" : "lampe éteinte : pas de courant", lw = D.tagW(ctx, lt, {s:13}), pr2 = bxp + D.tw(ctx, "pile", 12, 800) / 2 + 6;
        if (lxp - lw / 2 < pr2 || lxp + lw / 2 > ex1 - 6){ lt = on ? "le courant passe" : "pas de courant"; lw = D.tagW(ctx, lt, {s:13}); }
        D.tag(ctx, lt, D.clamp(lxp, pr2 + lw / 2, Math.max(pr2 + lw / 2, ex1 - 6 - lw / 2)), ly + lr + 18, {s:13, c:on ? D.GREEN : D.MUT}); }
      /* thermomètre : seulement pendant le chauffage, échelle adaptée */
      if (showTh){ var tmax = Math.min(2000, nice(Math.max(t * 1.3, big3 ? 200 : d.mp * 1.2, 100))), tx = cx0 + cw - 20, tT = ay0 + 18, tB = ay1 - 8, f = D.clamp(t / tmax, 0, 1), fm = d.mp / tmax;
        ctx.save(); D.rr(ctx, tx - 5, tT - 2, 10, tB - tT + 4, 5); ctx.fillStyle = dk ? "#1b2638" : "#eef1f5"; ctx.fill(); ctx.strokeStyle = "#9aa6b5"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
        ctx.fillStyle = D.RED; ctx.fillRect(tx - 4, tB - 4 - f * (tB - tT - 10), 8, f * (tB - tT - 10) + 6); D.ball(ctx, tx, tB + 6, 9, D.RED);
        D.T(ctx, "0", tx - 10, tB - 4, {s:11, w:700, a:"right", c:D.MUT}); D.T(ctx, String(tmax), tx - 10, tT + 6, {s:11, w:700, a:"right", c:D.MUT});
        if (fm <= 1){ var ym = tB - 4 - fm * (tB - tT - 10); D.line(ctx, [[tx - 9, ym], [tx + 9, ym]], D.ORANGE, 2.2); D.T(ctx, "fusion", tx - 11, ym - 8, {s:11, w:800, a:"right", c:D.ORANGE}); D.T(ctx, d.mp + " °C", tx - 11, ym + 6, {s:11, w:700, a:"right", c:D.ORANGE}); }
        else { D.T(ctx, "fusion", tx - 11, tT + 22, {s:11, w:800, a:"right", c:D.ORANGE}); D.T(ctx, "≈ 3 500", tx - 11, tT + 36, {s:11, w:700, a:"right", c:D.ORANGE}); }
        D.T(ctx, S.fmt(t, 0) + " °C", tx + 10, tT - 12, {s:13, w:800, a:"right", c:D.RED}); }
      /* légende et aide */
      var lx2 = cx0 + 14, lyy = cy0 + chh - 16;
      d.leg.forEach(function(lg){ if (lg[0] === "e") D.raw(ctx, function(){ ctx.fillStyle = dk ? "#ffd27a" : "#f2b61f"; ctx.beginPath(); ctx.arc(lx2 + 5, lyy, 3.5, 0, 6.2832); ctx.fill(); }); else D.ball(ctx, lx2 + 5, lyy, 6, COL[lg[0]]); lx2 += 16 + D.T(ctx, lg[1], lx2 + 15, lyy, {s:12, w:700, a:"left", c:D.MUT}) + 12; });
      if (lx2 + 140 < cx0 + cw - 14) D.T(ctx, "↻ fais tourner le cristal", cx0 + cw - 14, lyy, {s:11, w:700, a:"right", c:D.MUT});
      if (!pile) D.T(ctx, state === "solide" ? (key === "NaCl" ? "ions rangés en cubes, + et − alternés" : key === "Cu" ? "cations rangés, électrons libres entre eux" : key === "I2" ? "molécules I₂ rangées, liens faibles entre elles" : key === "C" ? "chaque atome lié à 4 voisins (tétraèdre)" : "couches d'hexagones empilées") : state === "liquide" ? "liquide : les particules ont quitté leurs places" : "gaz : les particules sont dispersées", cx0 + 14, cy0 + 16, {s:12, w:800, a:"left", c:state === "solide" ? D.INK : D.ORANGE});
      /* lectures */
      ro.set(0, d.type); ro.set(1, big3 ? "solide (jusqu'à ≈ 3 500 °C)" : state); ro.set(2, d.dur); ro.set(3, big3 ? "≈ 3 500 °C" : d.mp + " °C"); ro.set(4, d.cs); ro.set(5, d.cf);
      var res = act.value === "marteau" ? (state === "solide" ? d.mart : "À cette température ce n'est plus un solide : rien à frapper.") : act.value === "pile" ? (key === "NaCl" && liq ? "Fondu : les ions sont libres de se déplacer (Na⁺ vers −, Cl⁻ vers +), le courant passe." : key === "NaCl" && gas ? "À l'état gazeux, les ions restent groupés en petites entités neutres (NaCl), très éloignées les unes des autres : la lampe reste éteinte." : d.pile) : "";
      nt.set(res || (state === "solide" ? "Chauffe pour voir la fusion : la température de fusion dépend des forces qui retiennent les particules entre elles." : "Les particules ont quitté leurs positions fixes : on a vaincu les forces qui tenaient le solide."), "");
    }
    k.draw(render);
    var lp = k.loop(function(){
      var dt = rt(); st.T += dt; st.idle += dt;
      /* vue : de face pendant le coup de marteau, sinon légère oscillation autour de la vue de repos */
      if (!st.drag && st.idle > 3){ var tg = act.value === "marteau" ? {yaw:0.23, pitch:0.1} : {yaw:REST.yaw + 0.22 * Math.sin(st.T * 0.45), pitch:REST.pitch}, kk = 1 - Math.pow(0.02, dt);
        st.yaw += (tg.yaw - st.yaw) * kk; st.pitch += (tg.pitch - st.pitch) * kk; }
      if (demo.on){ st.dt += dt;
        for (var q = st.step + 1; q < STEPS.length && st.dt >= STEPS[q][0]; q++){ var sp = STEPS[q]; st.step = q;
          if (sp[1] === "fin"){ st.dt = 0; st.step = -1; break; }
          if (sp[1]) sel.set(sp[1]); if (typeof sp[2] === "number") T.set(sp[2]); if (sp[2] === "chauffe") st.heatT = st.T; if (sp[3]){ act.set(sp[3]); if (sp[3] === "marteau") st.hit = st.T; } }
        if (st.step >= 0 && STEPS[st.step][2] === "chauffe") T.set(Math.round(D.clamp(20 + (st.dt - 12.8) / 3.5 * 130, 20, 150) / 10) * 10);
      }
      render();
    });
    lp.play();
  }
});
})();

SFA.sim({
  id: "c5-c03-glace", ch: "c03", tag: "Pour aller plus loin",
  titre: "Pourquoi la glace flotte-t-elle ?",
  resume: "Densité de l'eau liquide selon T, densité de la glace : combien dépasse du verre ?",
  but: "Plonge un glaçon dans de l'eau douce, de l'eau de mer ou de l'éthanol, à la température de ton choix. Attrape le glaçon et enfonce-le : il remonte. Lis la part immergée, puis passe à la vue moléculaire en 3D (glisse pour la tourner) : réseau ouvert de la glace contre eau liquide plus compacte.",
  aRetenir: "Un corps flotte si sa masse volumique est plus petite que celle du liquide. Part immergée = ρ(glaçon) / ρ(liquide). La glace (0,917 g/cm³) est moins dense que l'eau liquide (≈ 1,000 g/cm³) : ses liaisons hydrogène forment un réseau ouvert en hexagones. L'eau liquide est la plus dense à 4 °C.",
  piege: "Presque tous les solides coulent dans leur propre liquide : l'eau est une exception. Dans l'éthanol (0,79 g/cm³) un glaçon coulerait. Ce modèle suppose que le glaçon n'a pas le temps de fondre. Les valeurs sont celles de tables, arrondies.",
  build: function(k, S){
    var pal = S.draw.palette, RHO_ICE = 0.917;
    var TT = [0, 4, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], RR = [0.99984, 0.99997, 0.99970, 0.99821, 0.99565, 0.99222, 0.98803, 0.98320, 0.97778, 0.97182, 0.96535, 0.95835];
    function rhoW(t){ for (var i = 0; i < TT.length - 1; i++) if (t <= TT[i + 1]) return RR[i] + (RR[i + 1] - RR[i]) * (t - TT[i]) / (TT[i + 1] - TT[i]); return RR[RR.length - 1]; }
    var c = C5.cvF(k, function(w){ return Math.round(w * (w < 460 ? 0.98 : 0.64)); }), g = C5.cvF(k, function(w){ return w < 460 ? Math.round(w * 0.78) : 240; });
    var cube = {y: null, v: 0, drag: false, target: 0, wl: 0, sz: 66, cx: 0, by: 0, by2: 0, bh: 0, off: 0};
    var liq = k.seg("Liquide", [["eau", "Eau pure"], ["mer", "Eau de mer"], ["eth", "Éthanol"]], "eau");
    var T = k.slider("Température du liquide", 0, 100, 1, 4, "°C");
    var mol = k.toggle("Vue moléculaire 3D à la place du graphe", false);
    k.button("🧊 Lâcher un glaçon", function(){ cube.y = cube.by - cube.sz * 0.9; cube.v = 0; }, true);
    var ro = k.readouts(["Masse volumique du liquide", "Masse volumique de la glace", "Part immergée", "Verdict"]);
    var nt = k.note("", "");
    var tm = 0, vw = {yaw: 0.3, pitch: 1.12, drag: false, lx: 0, ly: 0};
    /* eau de mer (35 g/kg) : 1,0247 g/cm³ à 20 °C, même dilatation que l'eau pure ; éthanol : 0,789 à 20 °C, −0,00085 g/cm³ par °C */
    c.pointer(function(type, p){
      if (type === "down" && Math.abs(p.x - cube.cx) < cube.sz && p.y > cube.y - cube.sz * 0.4 && p.y < cube.y + cube.sz + 12){ cube.drag = true; cube.off = p.y - cube.y; cube.v = 0; }
      else if (type === "drag" && cube.drag){ cube.y = Math.max(cube.by - 10, Math.min(cube.by + cube.bh - cube.sz - 3, p.y - cube.off)); cube.v = 0; }
      else if (type === "up") cube.drag = false;
    });
    g.pointer(function(type, p){
      if (type === "down"){ vw.drag = true; vw.lx = p.x; vw.ly = p.y; }
      else if (type === "drag" && vw.drag){ vw.yaw += (p.x - vw.lx) * 0.012; vw.pitch = Math.max(-1.5, Math.min(1.5, vw.pitch + (p.y - vw.ly) * 0.012)); vw.lx = p.x; vw.ly = p.y; }
      else if (type === "up") vw.drag = false;
    });
    k.loop(function(dt, t){ tm = t; if (!vw.drag) vw.yaw += dt * 0.3;
      if (cube.y != null && !cube.drag){ var a = (cube.target - cube.y) * 45 - cube.v * 5.5; cube.v += a * dt; cube.y += cube.v * dt; if (cube.y > cube.by + cube.bh - cube.sz - 3){ cube.y = cube.by + cube.bh - cube.sz - 3; cube.v = 0; } } k.redraw(); }).play();
    function rho(){ return liq.value === "eau" ? rhoW(T.value) : liq.value === "mer" ? 1.0247 * rhoW(T.value) / rhoW(20) : 0.789 - 0.00085 * (T.value - 20); }
    /* ---------- structures 3D (Å) : glace hexagonale Ih et eau liquide dans le même volume ---------- */
    var rng = (function(s){ return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; })(23);
    var BOX = 9, HY = 2.55, ICE = [], LIQ = [];
    (function(){
      var A = 4.52, Cc = 7.36, u = 3 / 8, basis = [[1/3, 2/3, 0], [2/3, 1/3, 0.5], [1/3, 2/3, u], [2/3, 1/3, 0.5 + u]], O = [], i, j, kk, b;
      for (i = -5; i <= 5; i++) for (j = -5; j <= 5; j++) for (kk = -1; kk <= 1; kk++) for (b = 0; b < 4; b++){
        var f = basis[b], x = (i + f[0]) * A - (j + f[1]) * A * 0.5, z = (j + f[1]) * A * Math.sqrt(3) / 2, y = (kk + f[2]) * Cc;
        O.push([x, y, z]);
      }
      /* deux couches plissées complètes (y de 3/8 c à c), centrées */
      O = O.filter(function(p){ return p[1] > 2.5 && p[1] < 7.6; });
      var cxm = 0, czm = 0; O.forEach(function(p){ cxm += p[0]; czm += p[2]; }); cxm /= O.length; czm /= O.length;
      O = O.map(function(p){ return [p[0] - cxm, p[1] - 5.06, p[2] - czm]; }).filter(function(p){ return Math.hypot(p[0], p[2]) < BOX; });
      var nh = O.map(function(){ return 0; }), E = [];
      for (i = 0; i < O.length; i++) for (j = i + 1; j < O.length; j++){ var d = Math.hypot(O[i][0] - O[j][0], O[i][1] - O[j][1], O[i][2] - O[j][2]); if (d < 3.0) E.push([i, j]); }
      E.sort(function(){ return rng() - 0.5; });
      var H = [];
      E.forEach(function(e){ var from = nh[e[0]] < nh[e[1]] ? e[0] : nh[e[1]] < nh[e[0]] ? e[1] : (rng() < 0.5 ? e[0] : e[1]), to = from === e[0] ? e[1] : e[0];
        if (nh[from] >= 2){ var sw = from; from = to; to = sw; } if (nh[from] >= 2) return; nh[from]++;
        var p = O[from], q = O[to], d = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]); H.push([p[0] + (q[0] - p[0]) / d * 0.96, p[1] + (q[1] - p[1]) / d * 0.96, p[2] + (q[2] - p[2]) / d * 0.96, from, to]); });
      ICE = {O: O, H: H, E: E};
      /* liquide : 9 % de molécules en plus dans le même volume (ρ = 1,000 contre 0,917), placées au hasard sans recouvrement */
      var N = Math.round(O.length * 1.09), L = [], tries = 0;
      while (L.length < N && tries < 40000){ tries++; var q = [(rng() * 2 - 1) * BOX, (rng() * 2 - 1) * HY, (rng() * 2 - 1) * BOX]; if (Math.hypot(q[0], q[2]) > BOX) continue;
        var ok = true; for (var m = 0; m < L.length; m++){ if (Math.hypot(L[m][0] - q[0], L[m][1] - q[1], L[m][2] - q[2]) < 2.55){ ok = false; break; } } if (ok) L.push(q); }
      var LH = [], LE = [];
      L.forEach(function(p, ii){ var th = rng() * 6.2832, ph = Math.acos(rng() * 2 - 1), d1 = [Math.sin(ph) * Math.cos(th), Math.cos(ph), Math.sin(ph) * Math.sin(th)];
        var tmp = [d1[1], -d1[0], 0.3], tl = Math.hypot(tmp[0], tmp[1], tmp[2]); tmp = [tmp[0] / tl, tmp[1] / tl, tmp[2] / tl];
        var ca = Math.cos(1.824), sa = Math.sin(1.824), d2 = [d1[0] * ca + tmp[0] * sa, d1[1] * ca + tmp[1] * sa, d1[2] * ca + tmp[2] * sa];
        LH.push([p[0] + d1[0] * 0.96, p[1] + d1[1] * 0.96, p[2] + d1[2] * 0.96, ii]); LH.push([p[0] + d2[0] * 0.96, p[1] + d2[1] * 0.96, p[2] + d2[2] * 0.96, ii]); });
      for (i = 0; i < L.length; i++) for (j = i + 1; j < L.length; j++){ if (Math.hypot(L[i][0] - L[j][0], L[i][1] - L[j][1], L[i][2] - L[j][2]) < 2.95 && rng() < 0.7) LE.push([i, j]); }
      LIQ = {O: L, H: LH, E: LE};
    })();
    function drawLattice(S3, cx, cy, sc, jig){
      var ctx = g.ctx, it = [], pr = function(p, ji){ var q = p; if (ji) q = [p[0] + Math.sin(tm * 3 + ji * 1.7) * 0.18, p[1] + Math.cos(tm * 2.6 + ji * 2.3) * 0.18, p[2] + Math.sin(tm * 2.2 + ji) * 0.18]; var r = C5.rot(q, vw.yaw, vw.pitch), s = 1 / (1 - r[2] * 0.035); return [cx + r[0] * sc * s, cy - r[1] * sc * s, r[2], s]; };
      var PO = S3.O.map(function(p, i){ return pr(p, jig ? i + 1 : 0); });
      S3.E.forEach(function(e){ var a = PO[e[0]], b = PO[e[1]]; it.push({z: (a[2] + b[2]) / 2 - 0.5, f: function(){ ctx.save(); ctx.strokeStyle = "rgba(31,75,158,.7)"; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); ctx.restore(); }}); });
      S3.H.forEach(function(h){ var oi = h.length > 4 ? h[3] : h[3], o = PO[oi], dx = h[0] - S3.O[oi][0], dy = h[1] - S3.O[oi][1], dz = h[2] - S3.O[oi][2];
        var r = C5.rot([dx, dy, dz], vw.yaw, vw.pitch), hp = [o[0] + r[0] * sc * o[3], o[1] - r[1] * sc * o[3], o[2] + r[2]];
        it.push({z: hp[2], f: function(){ ctx.save(); ctx.strokeStyle = "#c9d1dc"; ctx.lineWidth = sc * 0.22 * o[3]; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(o[0], o[1]); ctx.lineTo(hp[0], hp[1]); ctx.stroke(); ctx.restore(); C5.ball3(ctx, hp[0], hp[1], sc * 0.27 * o[3], "#f1f4f8"); }}); });
      PO.forEach(function(p){ it.push({z: p[2], f: function(){ C5.ball3(ctx, p[0], p[1], sc * 0.42 * p[3], "#e8594a"); }}); });
      it.sort(function(a, b){ return a.z - b.z; }); it.forEach(function(q){ q.f(); });
    }
    k.draw(function(){
      var r = rho(), f = RHO_ICE / r, ctx = c.ctx, W = c.W, H = c.H; c.clear(); g.clear();
      /* ---------- décor : cuisine, table en bois ---------- */
      ctx.fillStyle = "#eef3f8"; ctx.fillRect(0, 0, W, H);
      var tile = Math.max(26, W / 14), yTab = H * 0.86;
      ctx.strokeStyle = "rgba(160,175,195,.35)"; ctx.lineWidth = 1; for (var tx = 0; tx < W; tx += tile){ ctx.beginPath(); ctx.moveTo(tx + 0.5, 0); ctx.lineTo(tx + 0.5, yTab); ctx.stroke(); } for (var ty = 0; ty < yTab; ty += tile){ ctx.beginPath(); ctx.moveTo(0, ty + 0.5); ctx.lineTo(W, ty + 0.5); ctx.stroke(); }
      var wg = ctx.createLinearGradient(0, yTab, 0, H); wg.addColorStop(0, "#c89a6a"); wg.addColorStop(1, "#a87a4c"); ctx.fillStyle = wg; ctx.fillRect(0, yTab, W, H - yTab);
      ctx.fillStyle = "rgba(255,255,255,.25)"; ctx.fillRect(0, yTab, W, 2); ctx.strokeStyle = "rgba(110,70,35,.25)"; for (var wl2 = 0; wl2 < 3; wl2++){ ctx.beginPath(); ctx.moveTo(0, yTab + 8 + wl2 * 9); ctx.bezierCurveTo(W * 0.3, yTab + 4 + wl2 * 9, W * 0.6, yTab + 13 + wl2 * 9, W, yTab + 7 + wl2 * 9); ctx.stroke(); }
      /* ---------- verre ---------- */
      var phn = W < 460, bw = phn ? W * 0.48 : Math.min(250, W * 0.5), bh = yTab - H * 0.1 - 10, bx = phn ? W * 0.08 : (W - bw) / 2, by = H * 0.1, sz = Math.round(bw * 0.4), cxm = bx + bw / 2, tap = bw * 0.06, er = 9;
      var liqCol = liq.value === "eth" ? [214, 228, 246] : liq.value === "mer" ? [120, 190, 225] : [150, 205, 240];
      var level = 0.62, wl = by + bh * (1 - level), bot = by + bh - 12;
      cube.target = f < 1 ? wl - sz * (1 - f) : bot - sz - 3; cube.wl = wl; cube.sz = sz; cube.cx = cxm; cube.by = by; cube.bh = bh - 12;
      if (cube.y == null) cube.y = by - sz * 0.9;
      var xAt = function(y){ return tap * (y - by) / bh; };
      ctx.save(); ctx.fillStyle = "rgba(40,30,20,.18)"; ctx.beginPath(); ctx.ellipse(cxm + 8, yTab + 6, bw * 0.55, 8, 0, 0, 6.2832); ctx.fill(); ctx.restore();
      function glassPath(){ ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + tap, by + bh); ctx.lineTo(bx + bw - tap, by + bh); ctx.lineTo(bx + bw, by); ctx.closePath(); }
      ctx.save(); glassPath(); ctx.fillStyle = "rgba(225,236,248,.45)"; ctx.fill(); ctx.clip();
      /* liquide (derrière le glaçon) */
      var lg = ctx.createLinearGradient(0, wl, 0, bot); lg.addColorStop(0, "rgba(" + liqCol.join(",") + ",.55)"); lg.addColorStop(1, "rgba(" + liqCol.map(function(v){ return Math.round(v * 0.82); }).join(",") + ",.75)");
      ctx.fillStyle = lg; ctx.fillRect(bx, wl, bw, bot - wl);
      /* bulles qui montent lentement */
      for (var bb = 0; bb < 9; bb++){ var ph = (tm * 0.12 + bb * 0.137) % 1, bxp = bx + 18 + ((bb * 0.618) % 1) * (bw - 36), byp = bot - 6 - ph * (bot - wl - 12); ctx.beginPath(); ctx.arc(bxp + Math.sin(ph * 12 + bb) * 2, byp, 1.4 + (bb % 3), 0, 6.2832); ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 1; ctx.stroke(); }
      ctx.restore();
      /* glaçon en volume : face avant, dessus, côté ; cœur blanc laiteux, fissures, bulles d'air */
      var cyc = cube.y, amp = Math.min(1, Math.abs(cube.v) / 60), dx = sz * 0.26, dy = -sz * 0.2;
      function iceCube(ox){
        var x0 = cxm - sz / 2 + ox - dx / 2, y0 = cyc, x1 = x0 + sz, y1 = y0 + sz;
        ctx.save(); ctx.lineJoin = "round"; ctx.lineWidth = sz * 0.1;
        ctx.fillStyle = "rgba(205,228,246,.92)"; ctx.strokeStyle = ctx.fillStyle; ctx.beginPath(); ctx.moveTo(x1, y0); ctx.lineTo(x1 + dx, y0 + dy); ctx.lineTo(x1 + dx, y1 + dy); ctx.lineTo(x1, y1); ctx.closePath(); ctx.stroke(); ctx.fill();
        ctx.fillStyle = "rgba(246,252,255,.97)"; ctx.strokeStyle = ctx.fillStyle; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + dx, y0 + dy); ctx.lineTo(x1 + dx, y0 + dy); ctx.lineTo(x1, y0); ctx.closePath(); ctx.stroke(); ctx.fill();
        var fg = ctx.createLinearGradient(x0, y0, x1, y1); fg.addColorStop(0, "rgba(236,247,255,.96)"); fg.addColorStop(1, "rgba(190,220,244,.93)");
        ctx.fillStyle = fg; S.draw.rrect(c, x0, y0, sz, sz, sz * 0.12); ctx.fill();
        var cg = ctx.createRadialGradient(x0 + sz * 0.55, y0 + sz * 0.5, 2, x0 + sz * 0.55, y0 + sz * 0.5, sz * 0.42); cg.addColorStop(0, "rgba(255,255,255,.85)"); cg.addColorStop(1, "rgba(255,255,255,0)"); ctx.fillStyle = cg; ctx.fillRect(x0, y0, sz, sz);
        ctx.strokeStyle = "rgba(255,255,255,.9)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(x0 + sz * 0.3, y0 + sz * 0.25); ctx.lineTo(x0 + sz * 0.48, y0 + sz * 0.45); ctx.lineTo(x0 + sz * 0.44, y0 + sz * 0.7); ctx.moveTo(x0 + sz * 0.48, y0 + sz * 0.45); ctx.lineTo(x0 + sz * 0.72, y0 + sz * 0.5); ctx.stroke();
        [[0.25, 0.7, 2.2], [0.7, 0.28, 1.6], [0.62, 0.78, 1.8], [0.82, 0.62, 1.2]].forEach(function(q){ ctx.beginPath(); ctx.arc(x0 + sz * q[0], y0 + sz * q[1], q[2], 0, 6.2832); ctx.strokeStyle = "rgba(120,170,215,.6)"; ctx.stroke(); });
        ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0 + sz * 0.1, y0 + sz * 0.16); ctx.lineTo(x0 + sz * 0.1, y0 + sz * 0.72); ctx.moveTo(x0 + sz * 0.2, y0 + sz * 0.07); ctx.lineTo(x0 + sz * 0.75, y0 + sz * 0.07); ctx.stroke();
        ctx.strokeStyle = "rgba(70,125,185,.8)"; ctx.lineWidth = 1.4; S.draw.rrect(c, x0, y0, sz, sz, sz * 0.12); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x1, y0 + sz * 0.1); ctx.lineTo(x1 + dx, y0 + dy + sz * 0.06); ctx.lineTo(x1 + dx, y1 + dy - sz * 0.06); ctx.stroke();
        ctx.restore();
      }
      /* partie émergée telle quelle ; partie immergée vue à travers le liquide (légèrement décalée : réfraction) */
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, wl); ctx.clip(); iceCube(0); ctx.restore();
      ctx.save(); glassPath(); ctx.clip(); ctx.beginPath(); ctx.rect(0, wl, W, H); ctx.clip(); iceCube(2.5);
      ctx.fillStyle = "rgba(" + liqCol.join(",") + ",.2)"; ctx.fillRect(bx, wl, bw, bot - wl); ctx.restore();
      /* surface du liquide, ondulations autour du glaçon */
      ctx.save(); glassPath(); ctx.clip();
      ctx.fillStyle = "rgba(255,255,255,.35)"; ctx.beginPath(); ctx.ellipse(cxm, wl, bw / 2 - xAt(wl), er, 0, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 1.4; for (var rp = 0; rp < 2; rp++){ var ph2 = (tm * 0.5 + rp * 0.5) % 1; ctx.globalAlpha = (1 - ph2) * (0.4 + amp); ctx.beginPath(); ctx.ellipse(cxm, wl + 1, sz * 0.62 + ph2 * bw * 0.3, 3 + ph2 * 4, 0, 0, 6.2832); ctx.stroke(); }
      ctx.restore();
      /* verre : bords, fond épais, reflets, buée */
      ctx.save(); ctx.strokeStyle = "rgba(81,98,122,.75)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx + tap, by + bh); ctx.moveTo(bx + bw, by); ctx.lineTo(bx + bw - tap, by + bh); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(cxm, by, bw / 2, er, 0, 0, 6.2832); ctx.stroke();
      ctx.fillStyle = "rgba(200,215,232,.7)"; ctx.beginPath(); ctx.ellipse(cxm, by + bh, bw / 2 - tap, er * 0.8, 0, 0, 3.1416); ctx.lineTo(bx + tap + 4, bot); ctx.lineTo(bx + bw - tap - 4, bot); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(bx + 12, by + 16); ctx.lineTo(bx + 12 + tap * 0.8, by + bh - 20); ctx.stroke(); ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(bx + 22, by + 20); ctx.lineTo(bx + 22 + tap * 0.7, by + bh * 0.45); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.55)"; for (var dd = 0; dd < 22; dd++){ var qx = bx + 8 + ((dd * 0.7548 + 0.1) % 1) * (bw - 16), qy = wl + 6 + ((dd * 0.5698 + 0.3) % 1) * (bot - wl - 12); ctx.beginPath(); ctx.ellipse(qx, qy, 1.4, 2, 0, 0, 6.2832); ctx.fill(); }
      ctx.restore();
      S.draw.line(c, bx + xAt(wl) + 2, wl, bx + bw - xAt(wl) - 2, wl, "rgba(31,75,158,.5)", 1.2, [5, 4]);
      /* cotes : partie émergée / immergée */
      var rx = bx + bw + 14, cb = Math.min(cyc + sz, bot);
      if (f < 1 && cyc < wl - 2){
        S.draw.line(c, rx, cyc, rx, wl, pal.red, 2); S.draw.line(c, rx - 4, cyc, rx + 4, cyc, pal.red, 2); S.draw.line(c, rx - 4, wl, rx + 4, wl, pal.red, 2);
        S.draw.label(c, S.fmt((1 - f) * 100, 1) + " % dépasse", Math.min(rx + 8, W - 100), (cyc + wl) / 2, {color: pal.red, align: "left", size: 12});
      }
      if (cb > wl + 2){ var top2 = Math.max(cyc, wl);
        S.draw.line(c, rx, top2 + 2, rx, cb, pal.acc, 2); S.draw.line(c, rx - 4, cb, rx + 4, cb, pal.acc, 2);
        S.draw.label(c, (f < 1 ? S.fmt(f * 100, 1) : "100") + " % immergée", Math.min(rx + 8, W - 108), (top2 + cb) / 2 + 4, {color: pal.acc, align: "left", size: 12}); }
      var lnm = liq.value === "eth" ? "éthanol" : liq.value === "mer" ? "eau de mer" : "eau";
      if (phn){ S.draw.label(c, lnm, rx + 4, bot - 34, {color: pal.acc, align: "left", size: 11.5}); S.draw.label(c, "glace : 0,917 g/cm³", rx + 4, bot - 10, {color: "#2c5d94", align: "left", size: 11}); }
      else { S.draw.label(c, lnm, bx - 12, wl + 22, {color: pal.acc, align: "right", size: 12}); S.draw.label(c, "glace 0,917 g/cm³", bx - 12, Math.max(18, cyc + 8), {color: "#2c5d94", align: "right", size: 11.5}); }
      S.draw.text(c, phn ? "enfonce le glaçon : il remonte" : "attrape le glaçon et enfonce-le : il remonte", W / 2, H - 12, {size: 11.5, color: "#fff", halo: "rgba(110,70,35,.6)"});
      if (f >= 1) S.draw.label(c, "il coule", cxm, bot - sz - 16, {color: pal.red, size: 13});
      if (mol.value){
        var gw = g.W / 2, sc = Math.min(gw * 0.05, g.H * 0.058);
        var bgg = g.ctx.createLinearGradient(0, 0, 0, g.H); bgg.addColorStop(0, "#f5f8fc"); bgg.addColorStop(1, "#e3e9f2"); g.ctx.fillStyle = bgg; g.ctx.fillRect(0, 0, g.W, g.H);
        g.ctx.fillStyle = "#d0d9e5"; g.ctx.fillRect(gw - 0.5, 10, 1, g.H - 20);
        drawLattice(ICE, gw / 2, g.H / 2 + 6, sc, false); drawLattice(LIQ, gw + gw / 2, g.H / 2 + 6, sc, true);
        S.draw.text(g, "Glace : réseau ouvert (hexagones)", gw / 2, 13, {size: 12, halo: true}); S.draw.text(g, "Eau liquide : plus compacte", gw + gw / 2, 13, {size: 12, halo: true});
        S.draw.text(g, ICE.O.length + " molécules dans ce volume", gw / 2, g.H - 12, {size: 11, color: pal.grey, halo: true}); S.draw.text(g, LIQ.O.length + " molécules dans le même volume", gw + gw / 2, g.H - 12, {size: 11, color: pal.grey, halo: true});
        S.draw.text(g, "- - - liaison hydrogène · glisse pour tourner", g.W / 2, g.H - 30, {size: 10.5, color: pal.acc, halo: true});
      } else {
        var ax = S.draw.axes(g, {x0: 0, x1: 100, y0: 0.95, y1: 1.002, xl: "T (°C)", stepX: 10, stepY: 0.01, l: 52, t: 26});
        S.draw.fn(g, ax, rhoW, pal.acc, 2.6);
        S.draw.text(g, "ρ de l'eau liquide (g/cm³)", 8, 10, {size: 12, align: "left", color: pal.grey});
        S.draw.dot(g, ax.X(4), ax.Y(rhoW(4)), 5, pal.green); S.draw.text(g, "maximum à 4 °C", ax.X(4) + 8, ax.Y(rhoW(4)) + 16, {size: 12, color: pal.green, align: "left"});
        if (liq.value === "eau") S.draw.dot(g, ax.X(T.value), ax.Y(rhoW(T.value)), 7, pal.red);
        S.draw.text(g, "glace : 0,917", g.W - 8, 10, {size: 12, color: pal.grey, align: "right"});
      }
      ro.set(0, S.fmt(r, liq.value === "eau" ? 5 : 3) + " g/cm³"); ro.set(1, "0,917 g/cm³"); ro.set(2, f < 1 ? S.fmt(f * 100, 1) + " %" : "100 % (coule)"); ro.set(3, f < 1 ? "flotte" : "coule");
      if (liq.value === "eth" && T.value > 78) nt.set("L'éthanol bout à 78 °C : au-delà, ce n'est plus un liquide et le calcul n'a plus de sens.", "warn");
      else nt.set(f >= 1 ? "Dans l'éthanol, moins dense que la glace, le glaçon coule : un solide qui coule dans son liquide, comme presque tous les solides." : liq.value === "mer" ? "L'eau de mer est plus dense : le glaçon s'enfonce moins (les icebergs de glace d'eau douce flottent très bien)." : T.value === 4 ? "À 4 °C l'eau liquide est à sa masse volumique maximale." : "La part immergée dépend de ρ(glace) / ρ(eau).", "");
    });
  }
});
