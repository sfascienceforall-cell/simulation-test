/* Chapitre 10 · Électrocinétique : lois de Kirchhoff et générateurs */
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
  id: "p5-c10-deux-mailles", ch: "c10", tag: "Classique",
  titre: "Circuit à deux mailles : lois des nœuds et des mailles",
  resume: "Deux générateurs, trois résistances → intensités calculées avec Kirchhoff.",
  but: "Règle les deux générateurs et les trois résistances. Observe les intensités I₁, I₂, I₃ et vérifie la loi des nœuds et celle des mailles. Défi : trouve des réglages pour lesquels I₂ = 0.",
  aRetenir: "Nœud : I₃ = I₁ + I₂ (ce qui entre = ce qui sort). Mailles (sens de parcours choisi) : E₁ − R₁·I₁ − R₃·I₃ = 0 et E₂ − R₂·I₂ − R₃·I₃ = 0. Un courant trouvé négatif signifie simplement que son sens réel est opposé au sens choisi (le générateur est alors récepteur).",
  piege: "La pile n'impose pas toujours son courant : il dépend du reste du circuit. Et oublier les signes dans la loi des mailles est l'erreur la plus fréquente : un élément parcouru dans le sens du courant (R·I) ou contre la f.é.m. compte négativement.",
  build: function(k, S){
    var c = k.canvas(290);
    var e1 = k.slider("f.é.m. E₁ (à gauche)", 0, 12, 0.5, 9, "V");
    var e2 = k.slider("f.é.m. E₂ (à droite)", 0, 12, 0.1, 6, "V");
    var r1 = k.slider("R₁", 1, 100, 1, 10, "Ω"), r2 = k.slider("R₂", 1, 100, 1, 20, "Ω"), r3 = k.slider("R₃ (au milieu)", 1, 100, 1, 30, "Ω");
    var ro = k.readouts(["I₁ (à travers E₁)", "I₂ (à travers E₂)", "I₃ = I₁ + I₂", "U₃ = R₃·I₃"]);
    var nt = k.note("", ""), eq = k.note("", "");
    function solve(){
      var D = r1.value * r2.value + r1.value * r3.value + r2.value * r3.value;
      var I1 = (e1.value * (r2.value + r3.value) - r3.value * e2.value) / D, I2 = (e2.value * (r1.value + r3.value) - r3.value * e1.value) / D;
      return {I1: I1, I2: I2, I3: I1 + I2, D: D};
    }
    var flow = 0, G = {};
    var lp = k.loop(function(dt){ flow += dt; k.redraw(); }); lp.play();
    /* manipulation directe : glisser verticalement une pile pour changer sa f.é.m. */
    P5x.drag(c, k, function(){ if (!G.L) return null; return [
      {x: G.L, y: G.by, r: 34, set: function(px, py){ e1.set(Math.round(P5.clamp((G.by + 60 - py) / 120 * 12, 0, 12) * 2) / 2); }},
      {x: G.R, y: G.by, r: 34, set: function(px, py){ e2.set(Math.round(P5.clamp((G.by + 60 - py) / 120 * 12, 0, 12) * 10) / 10); }}]; });
    k.draw(function(){
      c.clear(); var pal = S.draw.palette, ctx = c.ctx, s = solve();
      P5x.sky(c, "#f4f8fc", "#ffffff");
      var L = 104, M = c.W / 2, Rr = c.W - 104, T = 46, B = c.H - 46, mid = (T + B) / 2;
      G.L = L; G.R = Rr; G.by = T + 62;
      /* un fil : de (x1,y1) à (x2,y2) ; I > 0 = sens du tracé ; points mobiles */
      function wire(x1, y1, x2, y2, I){
        var col = Math.abs(I) < 0.002 ? "#aab4c2" : pal.green; S.draw.line(c, x1, y1, x2, y2, col, 3);
        if (Math.abs(I) < 0.002) return;
        var len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.floor(len / 26)), sp = Math.min(40, 8 + Math.abs(I) * 90), d = I > 0 ? 1 : -1;
        for (var q = 0; q < n; q++){ var t = (((q / n + d * flow * sp / len / 1) % 1) + 1) % 1; S.draw.dot(c, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 3.2, "#fff"); S.draw.dot(c, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, 2, pal.green); }
      }
      /* branche gauche (I1 monte), droite (I2 monte), milieu (I3 descend) */
      wire(L, B, L, T, s.I1); wire(Rr, B, Rr, T, s.I2); wire(M, T, M, B, s.I3);
      /* fils du haut (de gauche à droite via M : I1 pousse vers M ; I2 vers M) */
      wire(L, T, M, T, s.I1); wire(Rr, T, M, T, s.I2); wire(M, B, L, B, s.I1); wire(M, B, Rr, B, s.I2);
      function res(x, y, lab, v){ ctx.fillStyle = "#fff"; ctx.fillRect(x - 12, y - 24, 24, 48); P5x.coil(c, x, y - 24, x, y + 24, 5, 9, "#6b4a2a", 3);
        S.draw.label(c, (c.W < 440 ? "" : lab + " = ") + S.fmt(v, 0) + " Ω", x + (x > M + 5 ? 20 : x < M - 5 ? -20 : 20), y, {size: 12, color: "#6b4a2a", align: x < M - 5 ? "right" : "left"}); }
      function bat(x, y, lab, v){ ctx.fillStyle = "#fff"; ctx.fillRect(x - 18, y - 10, 36, 20);
        S.draw.line(c, x - 14, y - 4, x + 14, y - 4, pal.red, 5); S.draw.line(c, x - 7, y + 6, x + 7, y + 6, pal.acc, 5);
        S.draw.text(c, "+", x + 24, y - 6, {size: 14, color: pal.red}); S.draw.text(c, "−", x + 24, y + 8, {size: 14, color: pal.acc});
        P5x.handle(c, x, y, pal.red, 6, false);
        S.draw.label(c, (c.W < 440 ? "" : lab + " = ") + S.fmt(v, 1) + " V", x + (x < M ? -30 : 30), y, {size: 12, color: pal.red, align: x < M ? "right" : "left"}); }
      bat(L, G.by, "E₁", e1.value); res(L, B - 62, "R₁", r1.value);
      res(M, mid, "R₃", r3.value);
      bat(Rr, G.by, "E₂", e2.value); res(Rr, B - 62, "R₂", r2.value);
      function cur(x, y, I, lab, dirUp){ var d = (I >= 0 ? 1 : -1) * (dirUp ? -1 : 1), L2 = 16 + Math.min(Math.abs(I) * 40, 30); P5.vec(c, x + 38 * (x > M + 5 ? -1 : 1) * 0 + (x < M - 5 ? 36 : x > M + 5 ? -36 : 36), y - d * L2 / 2, x + (x < M - 5 ? 36 : x > M + 5 ? -36 : 36), y + d * L2 / 2, pal.violet, lab, {w: 2.6, dx: 12, dy: 0}); }
      cur(L, mid + 20, s.I1, "I₁", true); cur(Rr, mid + 20, s.I2, "I₂", true); cur(M, T + 40, s.I3, "I₃", false);
      P5x.hint(c, "Glisse une pile (haut/bas) : change sa f.é.m.", {x: 12, y: 14});
      ro.set(0, S.fmt(s.I1, 3) + " A"); ro.set(1, S.fmt(s.I2, 3) + " A"); ro.set(2, S.fmt(s.I3, 3) + " A"); ro.set(3, S.fmt(r3.value * s.I3, 2) + " V");
      var m1 = e1.value - r1.value * s.I1 - r3.value * s.I3, m2 = e2.value - r2.value * s.I2 - r3.value * s.I3;
      eq.set("Nœud : " + S.fmt(s.I1, 3) + " + " + S.fmt(s.I2, 3) + " = " + S.fmt(s.I3, 3) + " A.<br>Maille 1 : " + S.fmt(e1.value, 1) + " − " + S.fmt(r1.value, 0) + " × " + S.fmt(s.I1, 3) + " − " + S.fmt(r3.value, 0) + " × " + S.fmt(s.I3, 3) + " = " + S.fmt(Math.abs(m1) < 1e-9 ? 0 : m1, 3) + " V ✓<br>Maille 2 : " + S.fmt(e2.value, 1) + " − " + S.fmt(r2.value, 0) + " × " + S.fmt(s.I2, 3) + " − " + S.fmt(r3.value, 0) + " × " + S.fmt(s.I3, 3) + " = " + S.fmt(Math.abs(m2) < 1e-9 ? 0 : m2, 3) + " V ✓", "");
      var ok = Math.abs(s.I2) < 0.01;
      nt.set(ok ? "Défi réussi : I₂ ≈ 0. Le générateur 2 ne débite rien : sa f.é.m. est exactement la tension U₃ = R₃·I₃ = " + S.fmt(r3.value * s.I3, 2) + " V." : (s.I1 < 0 ? "I₁ < 0 : le générateur 1 est traversé en sens inverse (il se recharge)." : s.I2 < 0 ? "I₂ < 0 : le générateur 2 est traversé en sens inverse (il se recharge)." : "Défi : règle E₂, R₁, R₂ ou R₃ pour obtenir I₂ = 0."), ok ? "ok" : "");
    });
  }
});

SFA.sim({
  id: "p5-c10-pile", ch: "c10", tag: "Générateur réel",
  titre: "La pile réelle : f.é.m., résistance interne, tension en charge",
  resume: "Résistance de charge → tension aux bornes, rendement et puissance.",
  but: "Une pile réelle (E, r) alimente une résistance R. Fais varier R : que devient la tension aux bornes ? Trouve la valeur de R qui donne la plus grande puissance dans la charge, et le rendement correspondant.",
  aRetenir: "U = E − r·I : la tension aux bornes baisse quand le courant augmente. I = E/(R + r), rendement η = R/(R + r). La puissance transmise à la charge P = U·I est maximale pour R = r, mais le rendement n'est alors que de 50 %.",
  piege: "La « tension de la pile » (E) n'est mesurée que à vide. En charge, U < E. Et la puissance maximale n'est pas le meilleur rendement : pour un bon rendement, il faut R ≫ r.",
  build: function(k, S){
    var c = k.canvas(200), gr = k.canvas(190), g2 = k.canvas(170);
    var E = k.slider("f.é.m. E", 1.5, 12, 0.5, 9, "V");
    var r = k.slider("Résistance interne r", 0.1, 5, 0.1, 2, "Ω");
    var R = k.slider("Résistance de charge R", 0.1, 50, 0.1, 6, "Ω");
    k.button("R = r (puissance maximale)", function(){ R.set(Math.round(r.value * 10) / 10); });
    k.button("Pile à vide (R très grande)", function(){ R.set(50); });
    k.button("Court-circuit (R petite)", function(){ R.set(0.1); });
    var ro = k.readouts(["Courant I = E/(R + r)", "Tension U = E − r·I", "Puissance dans R", "Rendement", "Court-circuit E/r"]);
    var nt = k.note("", ""), flow = 0, gxu = null, gxp = null;
    var lp = k.loop(function(dt){ var I = E.value / (R.value + r.value); flow += Math.min(I / 4, 3) * 80 * dt; k.redraw(); }); lp.play();
    /* manipulation directe : on glisse le point de fonctionnement sur la droite U(I) (fixe R) ou sur la courbe P(R) */
    P5x.drag(gr, k, function(){ if (!gxu) return null; var I = E.value / (R.value + r.value); return [{x: gxu.X(I), y: gxu.Y(E.value - r.value * I), r: 34, set: function(px){ var i = P5.clamp(gxu.ix(px), E.value / 52, E.value / (r.value + 0.1)); R.set(Math.round(P5.clamp(E.value / i - r.value, 0.1, 50) * 10) / 10); }}]; });
    P5x.drag(g2, k, function(){ if (!gxp) return null; var I = E.value / (R.value + r.value); return [{x: gxp.X(R.value), y: gxp.Y(I * I * R.value), r: 34, set: function(px){ R.set(Math.round(P5.clamp(gxp.ix(px), 0.1, 50) * 10) / 10); }}]; });
    function polyAt(pts, s){ var L = 0, seg = []; for (var i = 0; i < pts.length - 1; i++){ var l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); seg.push(l); L += l; } s = ((s % L) + L) % L; for (i = 0; i < seg.length; i++){ if (s <= seg[i]){ var f = s / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f]; } s -= seg[i]; } return pts[0]; }
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx;
      var Ic = E.value / r.value, I = E.value / (R.value + r.value), U = E.value - r.value * I, P = U * I, eta = R.value / (R.value + r.value), Pm = E.value * E.value / (4 * r.value);
      /* ---- circuit ---- */
      P5x.sky(c, "#f7fafd", "#edf2f8");
      var W = c.W, sx = Math.min(1, W / 440), lx = 74 * sx + 4, rx = lx + 210 * sx, mid = (lx + rx) / 2, T = 32, B = c.H - 24, ym = (T + B) / 2, wire = "#5b6676";
      S.draw.line(c, lx, T, rx, T, wire, 3); S.draw.line(c, lx, B, rx, B, wire, 3); S.draw.line(c, lx, T, lx, ym - 44, wire, 3); S.draw.line(c, lx, ym + 52, lx, B, wire, 3); S.draw.line(c, rx, T, rx, ym - 36, wire, 3); S.draw.line(c, rx, ym + 36, rx, B, wire, 3);
      /* pile réelle : cadre pointillé, f.é.m. et résistance interne en série */
      ctx.save(); ctx.setLineDash([5, 4]); ctx.strokeStyle = "#8a95a3"; ctx.lineWidth = 1.5; P5x.rr(ctx, lx - 34, ym - 52, 68, 112, 12); ctx.stroke(); ctx.restore();
      var heatR = Math.min(1, r.value * I * I / 40); ctx.fillStyle = S.draw.tint("#e0431f", 0.25 * heatR * 3); P5x.rr(ctx, lx - 34, ym - 52, 68, 112, 12); ctx.fill();
      S.draw.line(c, lx - 15, ym - 40, lx + 15, ym - 40, pal.red, 4); S.draw.line(c, lx - 8, ym - 30, lx + 8, ym - 30, "#33405a", 4); S.draw.line(c, lx, ym - 30, lx, ym - 14, wire, 3);
      S.draw.text(c, "+", lx + 22, ym - 44, {size: 13, color: pal.red}); S.draw.text(c, "E", lx - 24, ym - 36, {size: 13, math: true, italic: true, color: pal.red});
      P5x.coil(c, lx, ym - 14, lx, ym + 44, 4, 8, "#33405a", 2.6); S.draw.text(c, "r", lx - 24, ym + 15, {size: 13, math: true, italic: true});
      P5x.tag(c, "pile réelle", lx, ym + 76 > B - 6 ? B - 6 : ym + 76, "#4b5868", {size: 10.5, fill: "rgba(255,255,255,.9)"});
      /* résistance de charge qui chauffe avec la puissance */
      var heat = Math.min(1, P / Math.max(Pm, 1e-6)); ctx.fillStyle = S.draw.tint("#ff7a2f", 0.1 + 0.55 * heat); P5x.rr(ctx, rx - 16, ym - 36, 32, 72, 8); ctx.fill();
      P5x.coil(c, rx, ym - 36, rx, ym + 36, 5, 9, "#33405a", 2.6); S.draw.text(c, "R", rx + 26, ym, {size: 13, math: true, italic: true});
      /* ampèremètre (en série) et voltmètre (aux bornes) */
      ctx.fillStyle = "#fff"; ctx.strokeStyle = "#33405a"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(mid, T, 14, 0, 7); ctx.fill(); ctx.stroke(); S.draw.text(c, "A", mid, T, {size: 13, color: pal.acc});
      S.draw.line(c, mid, T, mid, ym - 16 + 0, "rgba(0,0,0,0)", 1); S.draw.line(c, mid, T + 0, mid, T, wire, 3);
      S.draw.line(c, mid, T, mid, ym - 15, wire, 2); S.draw.line(c, mid, ym + 15, mid, B, wire, 2);
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(mid, ym, 15, 0, 7); ctx.fill(); ctx.stroke(); S.draw.text(c, "V", mid, ym, {size: 13, color: pal.green});
      S.draw.dot(c, mid, T, 0.1, wire);
      /* courant : points qui avancent (sens conventionnel, du + vers le circuit externe) */
      var loop = [[lx, ym - 44], [lx, T], [rx, T], [rx, B], [lx, B], [lx, ym + 52]], L = 0; for (var q = 0; q < loop.length - 1; q++) L += Math.hypot(loop[q + 1][0] - loop[q][0], loop[q + 1][1] - loop[q][1]);
      var nd = Math.round(L / 22); for (var i = 0; i < nd; i++){ var p = polyAt(loop, flow + i * L / nd); S.draw.dot(c, p[0], p[1], 3, "rgba(224,122,31," + Math.min(1, 0.35 + I / 3).toFixed(2) + ")"); }
      var dx = Math.min(W - 54, rx + 90 * sx + 40);
      S.draw.display(c, S.fmt(U, 2), dx, 54, {w: 84, h: 46, caption: "U (V)"}); S.draw.display(c, S.fmt(I, 3), dx, 122, {w: 84, h: 46, caption: "I (A)"});
      P5x.hint(c, "Modifie R : la résistance chauffe, la pile aussi", {x: 8, y: 12, size: 11});
      /* ---- U(I) ---- */
      gr.clear(); g2.clear();
      gxu = S.draw.axes(gr, {x0: 0, x1: Ic, y0: 0, y1: E.value * 1.1, xl: "I (A)", yl: "U (V)", l: 46});
      S.draw.line(gr, gxu.X(0), gxu.Y(E.value), gxu.X(Ic), gxu.Y(0), pal.acc, 3);
      S.draw.line(gr, gxu.X(0), gxu.Y(0), gxu.X(Math.min(Ic, E.value * 1.1 / R.value)), gxu.Y(Math.min(E.value * 1.1, Ic * R.value)), pal.red, 2, [6, 4]);
      S.draw.line(gr, gxu.X(I), gxu.Y(0), gxu.X(I), gxu.Y(U), "rgba(36,119,90,.45)", 1.3, [3, 3]); S.draw.line(gr, gxu.X(0), gxu.Y(U), gxu.X(I), gxu.Y(U), "rgba(36,119,90,.45)", 1.3, [3, 3]);
      P5x.handle(gr, gxu.X(I), gxu.Y(U), pal.green, 8);
      P5x.tag(gr, "pile : U = E − r·I", gxu.X(Ic * 0.97), gxu.Y(E.value * 0.5), pal.acc, {size: 11, align: "right"}); P5x.tag(gr, "charge : U = R·I", gxu.X(Ic * 0.97), gxu.Y(E.value * 0.2), pal.red, {size: 11, align: "right"});
      P5x.hint(gr, "Glisse le point : tu changes R", {x: gr.W - 8, y: 10, align: "right", size: 11});
      /* ---- P(R) et rendement ---- */
      gxp = S.draw.axes(g2, {x0: 0, x1: 50, y0: 0, y1: Pm * 1.12, xl: "R (Ω)", yl: "P (W)", l: 50, stepX: 10});
      S.draw.area(g2, gxp, function(x){ var i = E.value / (x + r.value); return i * i * x; }, 0, 50, pal.red, 0.08);
      S.draw.fn(g2, gxp, function(x){ var i = E.value / (x + r.value); return i * i * x; }, pal.red, 3);
      S.draw.line(g2, gxp.X(r.value), gxp.Y(0), gxp.X(r.value), gxp.Y(Pm), pal.grey, 1.2, [4, 4]); P5x.tag(g2, "R = r", gxp.X(r.value) + 8, gxp.Y(Pm) + 10, "#4b5868", {align: "left", size: 11});
      var g = g2.ctx; g.strokeStyle = pal.amber; g.lineWidth = 2.2; g.setLineDash([5, 4]); g.beginPath();
      for (i = 0; i <= 100; i++){ var x = 50 * i / 100, ee = x / (x + r.value); if (i === 0) g.moveTo(gxp.X(x), gxp.Y(ee * Pm * 1.12)); else g.lineTo(gxp.X(x), gxp.Y(ee * Pm * 1.12)); } g.stroke(); g.setLineDash([]);
      P5x.tag(g2, "rendement R/(R+r), échelle 0 → 100 %", g2.W - 8, 12, "#8a5200", {align: "right", size: 10.5});
      P5x.handle(g2, gxp.X(R.value), gxp.Y(P), pal.green, 8);
      ro.set(0, S.fmt(I, 3) + " A"); ro.set(1, S.fmt(U, 2) + " V"); ro.set(2, S.fmt(P, 2) + " W"); ro.set(3, S.fmt(100 * eta, 0) + " %"); ro.set(4, S.fmt(Ic, 1) + " A");
      var nearMax = Math.abs(R.value - r.value) < 0.15 * r.value + 0.05;
      nt.set(nearMax ? "R ≈ r : puissance maximale " + S.fmt(Pm, 2) + " W, mais rendement de 50 % seulement (autant de puissance perdue dans la pile)." : (R.value < r.value ? "R < r : forte intensité, la pile chauffe, la tension s'effondre (U = " + S.fmt(U, 2) + " V)." : "R > r : U est plus proche de E, le rendement monte (" + S.fmt(100 * eta, 0) + " %), mais la puissance utile baisse."), nearMax ? "ok" : "");
    });
  }
});


SFA.sim({
  id: "p5-c10-diviseur", ch: "c10", tag: "Diviseur de tension",
  titre: "Le pont diviseur de tension (potentiomètre) et l'effet de la charge",
  resume: "Un générateur, un potentiomètre à curseur, un voltmètre et une résistance de charge : déplace le curseur et lis la tension de sortie, avec et sans charge.",
  but: "Un potentiomètre de résistance totale R<sub>tot</sub> est alimenté sous U<sub>e</sub>. Glisse son curseur le long de la piste : il partage R<sub>tot</sub> en R₁ (vers le +) et R₂ (vers le 0 V). Le voltmètre lit la tension de sortie U<sub>s</sub> aux bornes de R₂. Branche ensuite la charge R<sub>ch</sub> (touche son interrupteur) : U<sub>s</sub> change-t-elle ? Quelle règle de choix pour R<sub>ch</sub> ?",
  aRetenir: "Sans charge : U<sub>s</sub> = U<sub>e</sub>·R₂/(R₁ + R₂) : la tension se partage proportionnellement aux résistances. Avec une charge R<sub>ch</sub> en parallèle avec R₂, R₂ est remplacée par R₂·R<sub>ch</sub>/(R₂ + R<sub>ch</sub>) et U<sub>s</sub> baisse. Règle : R<sub>ch</sub> ≥ 10·R₂ pour que l'erreur reste inférieure à environ 10 %.",
  piege: "Le diviseur ne « fixe » la tension de sortie que si rien ne la charge : brancher un appareil de faible résistance fait chuter U<sub>s</sub>. C'est aussi pourquoi un voltmètre doit avoir une résistance très grande (ici, on le suppose idéal).",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    S.studioDark(c, {"#2e3640":"#1d2633", "#e9ecef":"#e9ecef"});   /* studio : face du voltmètre sombre, inscription claire */
    D.adapt(c, function(w){ return w < 460 ? Math.min(620, Math.round(w * 1.42)) : Math.round(w * 0.84); });
    function stop(){ demo.stop(); }
    var ue = k.slider("Tension d'entrée U<sub>e</sub>", 1, 12, 0.5, 9, "V", stop);
    var rt = k.slider("Résistance totale R<sub>tot</sub>", 1, 100, 1, 10, "kΩ", stop);
    var al = k.slider("Position du curseur (fraction de R<sub>tot</sub> en bas)", 0, 1, 0.01, 0.5, "", stop);
    var ld = k.toggle("Brancher une charge", true, stop);
    var rc = k.slider("Résistance de charge R<sub>ch</sub>", 1, 100, 1, 10, "kΩ", stop);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["R₁ (haut)", "R₂ (bas)", "U<sub>s</sub> sans charge", "U<sub>s</sub> avec charge", "Écart"]);
    var nt = k.note("", ""), st = {T:0, dt:0, drag:null, touched:false}, G = null;
    function us(a, withLoad){ var R2 = a * rt.value, R1 = (1 - a) * rt.value; if (withLoad && R2 > 0) R2 = R2 * rc.value / (R2 + rc.value); if (R1 + R2 === 0) return 0; return ue.value * R2 / (R1 + R2); }
    function inR(p, r){ return r && p.x >= r[0] && p.x <= r[0] + r[2] && p.y >= r[1] && p.y <= r[1] + r[3]; }
    c.pointer(function(type, p){
      if (!G) return;
      var onT = inR(p, G.trk), onI = inR(p, G.gr), onK = inR(p, G.sw);
      if (type === "move"){ c.cv.style.cursor = onT ? "ns-resize" : onI ? "ew-resize" : onK ? "pointer" : "default"; return; }
      if (type === "down"){ if (onT){ st.drag = "trk"; st.touched = true; demo.stop(); } else if (onI){ st.drag = "gr"; demo.stop(); } else if (onK){ demo.stop(); ld.set(!ld.value); k.redraw(); return; } }
      if ((type === "down" || type === "drag") && st.drag === "trk"){ al.set(Math.round(D.clamp((G.y0 - p.y) / (G.y0 - G.y1), 0, 1) * 100) / 100); k.redraw(); }
      if ((type === "down" || type === "drag") && st.drag === "gr"){ al.set(Math.round(D.clamp((p.x - G.gl) / (G.gr2 - G.gl), 0, 1) * 100) / 100); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    function bands(v){ /* code couleur d'une résistance (kΩ → Ω) */
      var C = ["#1a1a1a", "#7a4a1f", "#c0321d", "#e8731a", "#f2c200", "#2c9a3a", "#2a5bd7", "#7d3fb8", "#8a8f96", "#f4f4f4"], ohm = Math.round(v * 1000), e = Math.floor(Math.log10(ohm)) - 1, d2 = Math.round(ohm / Math.pow(10, e)); if (d2 >= 100){ d2 = Math.round(d2 / 10); e++; }
      return [C[Math.floor(d2 / 10)], C[d2 % 10], C[Math.max(0, e)], "#c8a24a"]; }
    function wire(ctx, pts, col){ D.line(ctx, pts, col || "#3a4656", 2.4); }
    function f2(v){ return v.toFixed(2).replace(".", ","); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, a = al.value, R1 = (1 - a) * rt.value, R2 = a * rt.value, Us0 = us(a, false), Us1 = us(a, true), Us = ld.value ? Us1 : Us0, dropP = Us0 > 0 ? 100 * (Us0 - Us1) / Us0 : 0, i;
      c.clear(); D.bg(ctx, W, H, 24);
      /* carte du haut */
      var ch = mob ? 62 : 60;
      D.head(ctx, 10, 10, W - 20, ch, "U_s = " + f2(Us) + " V", ld.value ? "sans charge : " + f2(Us0) + " V · chute de " + S.fmt(dropP, 0) + " %" : "U_s = U_e·R₂/(R₁ + R₂)", {bs:mob ? 22 : 24, sc:ld.value && dropP >= 10 ? "#b42318" : D.MUT});
      if (!mob) D.T(ctx, ld.value ? "charge branchée" : "sans charge", W - 26, 10 + ch / 2, {s:14, w:800, a:"right", c:ld.value ? "#9a4a08" : D.MUT});
      /* zones */
      var cx0 = 10, cy0 = 10 + ch + 10, cw, chh, gx, gy, gw, gh;
      if (mob){ cw = W - 20; chh = 236; gx = 10; gy = cy0 + chh + 10; gw = W - 20; gh = H - gy - 10; }
      else { cw = Math.round(W * 0.62); chh = H - cy0 - 10; gx = cx0 + cw + 10; gy = cy0; gw = W - gx - 10; gh = chh; }
      D.card(ctx, cx0, cy0, cw, chh, {fill:"rgba(255,255,255,.9)"});
      var yT = cy0 + 34, yB = cy0 + chh - 24, xG = cx0 + 34, xP = cx0 + cw * 0.43, xO = cx0 + cw * 0.56, xV = cx0 + cw * 0.685, xR = cx0 + cw - 74, yOut = cy0 + 20;
      var t0 = yT + 14, t1 = yB - 14, yc = t1 - a * (t1 - t0);   /* curseur : a = fraction en bas */
      var Ic = "#3a4656";
      /* fils */
      wire(ctx, [[xG, (yT + yB) / 2 - 40], [xG, yT], [xP, yT], [xP, t0]]);
      wire(ctx, [[xG, (yT + yB) / 2 + 40], [xG, yB], [xR, yB], [xR, yB - 28]]);
      wire(ctx, [[xP, t1], [xP, yB]]);
      wire(ctx, [[xP + 18, yc], [xO, yc], [xO, yOut], [xR, yOut], [xR, yOut + 12]], "#b45309");
      wire(ctx, [[xV, yOut], [xV, (yT + yB) / 2 - 32]], "#b45309"); wire(ctx, [[xV, (yT + yB) / 2 + 60], [xV, yB]]);
      [[xO, yOut], [xV, yOut], [xV, yB], [xP, yB]].forEach(function(q){ ctx.fillStyle = Ic; ctx.beginPath(); ctx.arc(q[0], q[1], 3.2, 0, 6.2832); ctx.fill(); });
      /* générateur */
      var gbw = 46, gbh = 80, gbx = xG - gbw / 2, gby = (yT + yB) / 2 - gbh / 2;
      D.box(ctx, gbx, gby, gbw, gbh, "#e9edf2", 8); D.lcd(ctx, gbx + 5, gby + 10, gbw - 10, 22, ue.value.toFixed(1).replace(".", ","), 13, "#ffb199");
      D.T(ctx, "V", xG, gby + 42, {s:11, w:800, c:D.MUT}); D.ball(ctx, xG - 9, gby + gbh - 14, 5, "#c0321d"); D.ball(ctx, xG + 9, gby + gbh - 14, 5, "#22262b");
      D.T(ctx, "+", xG + 10, yT - 9, {s:12, w:800, c:"#c0321d"}); D.T(ctx, "0 V", xG + 14, yB + 12, {s:11, w:800, c:D.MUT});
      /* potentiomètre : piste bobinée, partie R₁ (haut, rouge) et R₂ (bas, bleue) */
      var tw = 20;
      D.shadow(ctx, xP + 4, t1 + 6, tw, 5, 0.25);
      ctx.fillStyle = D.lin(ctx, xP - tw / 2, 0, xP + tw / 2, 0, [[0, "#c9b48c"], [0.45, "#f2e6c8"], [1, "#a8926a"]]); D.rr(ctx, xP - tw / 2, t0 - 4, tw, t1 - t0 + 8, 5); ctx.fill();
      ctx.fillStyle = "rgba(200,55,45,.22)"; ctx.fillRect(xP - tw / 2, t0, tw, yc - t0); ctx.fillStyle = "rgba(26,95,168,.22)"; ctx.fillRect(xP - tw / 2, yc, tw, t1 - yc);
      ctx.strokeStyle = "rgba(110,80,40,.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (var yy = t0 + 2; yy < t1; yy += 3.2){ ctx.moveTo(xP - tw / 2 + 1, yy); ctx.lineTo(xP + tw / 2 - 1, yy + 1.4); } ctx.stroke();
      /* curseur */
      ctx.fillStyle = D.lin(ctx, 0, yc - 7, 0, yc + 7, [[0, "#f0f3f6"], [1, "#a7b1bc"]]); D.rr(ctx, xP + tw / 2 + 2, yc - 7, 20, 14, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.45)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#3a4656"; ctx.beginPath(); ctx.moveTo(xP + tw / 2 + 2, yc); ctx.lineTo(xP + tw / 2 + 9, yc - 5); ctx.lineTo(xP + tw / 2 + 9, yc + 5); ctx.closePath(); ctx.fill();
      G = {trk:[xP - tw, t0 - 10, tw * 2 + 30, t1 - t0 + 20], y0:t1, y1:t0};
      /* étiquettes R₁ et R₂ à gauche de la piste */
      if (yc - t0 > 14) D.T(ctx, "R₁ = " + S.fmt(R1, 1) + " kΩ", xP - tw / 2 - 8, (t0 + yc) / 2, {s:12, w:800, c:"#a33a24", a:"right", halo:"#ffffff"});
      if (t1 - yc > 14) D.T(ctx, "R₂ = " + S.fmt(R2, 1) + " kΩ", xP - tw / 2 - 8, (yc + t1) / 2, {s:12, w:800, c:D.BLUE, a:"right", halo:"#ffffff"});
      /* voltmètre */
      var vw = 54, vh = 92, vx = xV - vw / 2, vy = (yT + yB) / 2 - vh / 2 + 14;
      D.box(ctx, vx, vy, vw, vh, "#f2d24a", 10); D.rr(ctx, vx + 5, vy + 6, vw - 10, vh - 12, 6); ctx.fillStyle = "#2e3640"; ctx.fill();
      D.lcd(ctx, vx + 7, vy + 14, vw - 14, 26, f2(Us), 13);
      D.T(ctx, "V", xV, vy + 52, {s:13, w:800, c:"#e9ecef"});
      D.ball(ctx, xV - 10, vy + vh - 18, 4.5, "#c0321d"); D.ball(ctx, xV + 10, vy + vh - 18, 4.5, "#1b1f24");
      /* résistance de charge, avec son interrupteur */
      var ky0 = yOut + 12, ky1 = ky0 + 22, on = ld.value;
      ctx.fillStyle = Ic; ctx.beginPath(); ctx.arc(xR, ky0, 3, 0, 6.2832); ctx.arc(xR, ky1, 3, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = D.INK; ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xR, ky1); ctx.lineTo(on ? xR : xR - 13, on ? ky0 : ky0 + 4); ctx.stroke(); ctx.lineCap = "butt";
      G.sw = [xR - 22, ky0 - 8, 34, ky1 - ky0 + 16];
      var rb0 = ky1 + 10, rb1 = yB - 28;
      wire(ctx, [[xR, ky1], [xR, rb0]], on ? "#b45309" : Ic);
      var rh = rb1 - rb0, rwid = 14;
      ctx.fillStyle = D.lin(ctx, xR - rwid / 2, 0, xR + rwid / 2, 0, [[0, "#b9a27a"], [0.45, "#ecdcb6"], [1, "#9a845e"]]); D.rr(ctx, xR - rwid / 2, rb0, rwid, rh, 6); ctx.fill();
      bands(rc.value).forEach(function(col, j){ ctx.fillStyle = col; ctx.fillRect(xR - rwid / 2, rb0 + rh * (0.18 + j * 0.15 + (j === 3 ? 0.1 : 0)), rwid, rh * 0.08); });
      if (!on){ ctx.fillStyle = "rgba(255,255,255,.45)"; D.rr(ctx, xR - rwid / 2, rb0, rwid, rh, 6); ctx.fill(); }
      var lyR = rb0 + rh * 0.3;
      D.T(ctx, "R_{ch}", xR + 12, lyR, {s:12, w:800, a:"left", c:on ? D.INK : D.MUT});
      D.T(ctx, S.fmt(rc.value, 0) + " kΩ", xR + 12, lyR + 16, {s:12, w:800, a:"left", c:on ? D.INK : D.MUT});
      D.T(ctx, on ? "branchée" : "débranchée", xR + 12, lyR + 32, {s:11, w:700, a:"left", c:on ? "#9a4a08" : D.MUT});
      D.T(ctx, on ? "fermé" : "ouvert", xR + 12, (ky0 + ky1) / 2, {s:11, w:700, a:"left", c:D.MUT});
      /* courant : grains sur la piste et dans la charge */
      var I = rt.value > 0 ? ue.value / (R1 + (on && R2 > 0 ? R2 * rc.value / (R2 + rc.value) : R2) || 1) : 0, sp = Math.min(2, 0.15 + I * 0.25);
      for (i = 0; i < 4; i++){ var f = (st.T * sp * 0.25 + i / 4) % 1, q = D.along([[xG, (yT + yB) / 2 - 40], [xG, yT], [xP, yT], [xP, yB], [xG, yB], [xG, (yT + yB) / 2 + 40]], f); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(q[0], q[1], 2.6, 0, 6.2832); ctx.fill(); }
      if (on && Us1 > 0.01){ var Ich = Us1 / rc.value; for (i = 0; i < 3; i++){ var f2b = (st.T * (0.1 + Ich * 0.3) + i / 3) % 1, q2 = D.along([[xO, yOut], [xR, yOut], [xR, yB]], f2b); ctx.fillStyle = "#e08a1e"; ctx.beginPath(); ctx.arc(q2[0], q2[1], 2.6, 0, 6.2832); ctx.fill(); } }
      if (!demo.on && !st.touched) D.tag(ctx, "glisse le curseur", xP, yc - 24 > t0 ? yc - 24 : yc + 24, {s:11, c:D.MUT});
      /* graphique U_s selon la position du curseur */
      D.card(ctx, gx, gy, gw, gh);
      var gl = gx + 34, gr2 = gx + gw - 14, gt = gy + 34, gb = gy + gh - 24; G.gr = [gx, gy, gw, gh]; G.gl = gl; G.gr2 = gr2;
      function GX(x){ return gl + x * (gr2 - gl); } function GY(v){ return gb - v / (ue.value * 1.05) * (gb - gt); }
      D.T(ctx, mob ? "U_s (V) selon la position du curseur" : "U_s (V) selon la position", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = "#edf0f4"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 1; i <= 4; i++){ ctx.moveTo(GX(i / 4), gt); ctx.lineTo(GX(i / 4), gb); } ctx.stroke();
      if (ld.value){ ctx.fillStyle = "rgba(200,55,45,.14)"; ctx.beginPath(); ctx.moveTo(GX(0), GY(0)); for (i = 0; i <= 50; i++) ctx.lineTo(GX(i / 50), GY(us(i / 50, false))); for (i = 50; i >= 0; i--) ctx.lineTo(GX(i / 50), GY(us(i / 50, true))); ctx.closePath(); ctx.fill(); }
      D.line(ctx, [[GX(0), GY(0)], [GX(1), GY(ue.value)]], "#5f6b7a", 2, [5, 4]);
      if (ld.value){ var cv = []; for (i = 0; i <= 50; i++) cv.push([GX(i / 50), GY(us(i / 50, true))]); D.line(ctx, cv, D.RED, 2.6); }
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gl, gb + 0.5); ctx.lineTo(gr2, gb + 0.5); ctx.moveTo(gl - 0.5, gt - 4); ctx.lineTo(gl - 0.5, gb); ctx.stroke();
      D.T(ctx, "0", gl, gb + 11, {s:11, w:700, c:D.MUT}); D.T(ctx, "1", gr2, gb + 11, {s:11, w:700, c:D.MUT}); D.T(ctx, "position", (gl + gr2) / 2, gb + 11, {s:11, w:700, c:D.MUT});
      D.T(ctx, S.fmt(ue.value, 1), gl - 5, GY(ue.value), {s:11, w:700, c:D.MUT, a:"right"}); D.T(ctx, "0", gl - 5, gb, {s:11, w:700, c:D.MUT, a:"right"});
      D.T(ctx, "sans charge", GX(0.06), GY(ue.value * 0.95), {s:11, w:800, c:D.MUT, a:"left"});
      if (ld.value){ var xa = Math.min(GX(0.55), gr2 - D.tw(ctx, "avec charge", 11, 800) - 2); var ya = GY(us((xa - gl) / (gr2 - gl), true)) + 16; if (ya > gb - 8) ya = GY(us(Math.min(1, (xa - gl) / (gr2 - gl) + 0.15), true)) - 10; if (ya > gb - 8) ya = gb - 12; D.T(ctx, "avec charge", xa, ya, {s:11, w:800, c:D.RED, a:"left", halo:"#ffffff"}); }
      D.line(ctx, [[GX(a), gb], [GX(a), GY(Us)]], "rgba(15,122,92,.5)", 1.2, [3, 3]);
      D.glow(ctx, GX(a), GY(Us), 11, "#0f7a5c", 0.35); D.ball(ctx, GX(a), GY(Us), 5.5, D.GREEN);
      ro.set(0, S.fmt(R1, 1) + " kΩ"); ro.set(1, S.fmt(R2, 1) + " kΩ"); ro.set(2, S.fmt(Us0, 2) + " V"); ro.set(3, ld.value ? S.fmt(Us1, 2) + " V" : "—"); ro.set(4, ld.value && Us0 > 0 ? S.fmt(100 * (Us0 - Us1) / Us0, 0) + " %" : "—");
      nt.set(ld.value ? (R2 > 0 && rc.value >= 10 * R2 ? "R<sub>ch</sub> ≥ 10·R₂ : l'erreur reste faible (" + S.fmt(100 * (Us0 - Us1) / Math.max(Us0, 1e-9), 0) + " %)." : "R<sub>ch</sub> = " + S.fmt(rc.value, 0) + " kΩ est inférieure à 10·R₂ = " + S.fmt(10 * R2, 0) + " kΩ : la charge fait chuter la tension de sortie (écart " + S.fmt(100 * (Us0 - Us1) / Math.max(Us0, 1e-9), 0) + " %).") : "Sans charge : U<sub>s</sub> = U<sub>e</sub>·R₂/(R₁ + R₂) = " + S.fmt(Us0, 2) + " V, proportionnelle à la position du curseur.", ld.value && R2 > 0 && rc.value < 10 * R2 ? "warn" : "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){
      st.T += dt;
      if (demo.on){ st.dt += dt; var cyc = st.dt % 18;
        /* 0–9 s : le curseur se déplace avec la charge ; puis sans charge */
        al.set(Math.round(D.clamp(0.5 + 0.4 * Math.sin(2 * Math.PI * cyc / 9), 0, 1) * 100) / 100);
        var want = cyc < 9; if (ld.value !== want) ld.set(want); }
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c10-wheatstone", ch: "c10", tag: "Défi",
  titre: "Le pont de Wheatstone : mesurer une résistance inconnue",
  resume: "Règle la résistance variable jusqu'à l'équilibre du pont, puis calcule R<sub>x</sub>.",
  but: "Une résistance inconnue R<sub>x</sub> est placée dans un pont. Règle la résistance variable R<sub>v</sub> jusqu'à ce que la tension du pont soit nulle (galvanomètre au zéro). Calcule alors R<sub>x</sub> = R₁·R<sub>v</sub>/R₂, puis vérifie avec « Révéler ».",
  aRetenir: "Deux diviseurs de tension en parallèle. Le pont est équilibré (U<sub>AB</sub> = 0, aucun courant dans le galvanomètre) lorsque R₁/R₂ = R<sub>x</sub>/R<sub>v</sub>, donc R<sub>x</sub> = R₁·R<sub>v</sub>/R₂. L'équilibre ne dépend pas de la tension d'alimentation.",
  piege: "À l'équilibre, c'est la tension (et donc le courant) dans le galvanomètre qui est nulle, pas les courants dans les branches. Et la formule R<sub>x</sub> = R₁·R<sub>v</sub>/R₂ suppose que R₁ est du même côté que R<sub>x</sub> (en haut), R₂ du même côté que R<sub>v</sub> (en bas).",
  build: function(k, S){
    var c = k.canvas(270), gr = k.canvas(180);
    var R2s = k.select("R₂ (R₁ = 1 000 Ω)", [[100, "100 Ω"], [1000, "1 000 Ω"], [10000, "10 000 Ω"]], 1000);
    var rv = k.slider("Résistance variable R<sub>v</sub>", 1, 5000, 1, 1500, "Ω");
    k.button("Rv − 1 Ω", function(){ rv.set(rv.value - 1); });
    k.button("Rv + 1 Ω", function(){ rv.set(rv.value + 1); });
    var inc = [470, 1200, 220, 3300], ii = 0, show = k.toggle("Révéler R_x", false);
    k.button("Nouvelle résistance inconnue", function(){ ii = (ii + 1) % inc.length; });
    var ro = k.readouts(["Tension du pont U_AB", "V_A", "V_B", "R_x calculée si équilibre"]);
    var nt = k.note("", ""), UE = 10, R1 = 1000, needle = 0, geo = null, gx = null;
    var lp = k.loop(function(dt){ var Rx = inc[ii], R2 = parseFloat(R2s.value), dV = UE * R2 / (R1 + R2) - UE * rv.value / (Rx + rv.value), tgt = P5.clamp(dV / 2, -1, 1) * 1.0; needle += (tgt - needle) * Math.min(1, dt * 7); k.redraw(); }); lp.play();
    /* manipulation directe : on glisse le curseur de Rv le long de la résistance, ou le point du graphe */
    P5x.drag(c, k, function(){ return geo ? [{x: geo.hx, y: geo.hy, r: 36, set: function(px, py){ var t = P5.clamp(((px - geo.Bx) * (geo.Sx - geo.Bx) + (py - geo.By) * (geo.Sy - geo.By)) / (Math.pow(geo.Sx - geo.Bx, 2) + Math.pow(geo.Sy - geo.By, 2)), 0, 1); rv.set(Math.round(5000 * (1 - t))); }}] : null; });
    P5x.drag(gr, k, function(){ if (!gx) return null; var Rx = inc[ii], R2 = parseFloat(R2s.value), VA = UE * R2 / (R1 + R2); return [{x: gx.X(rv.value), y: gx.Y(P5.clamp(VA - UE * rv.value / (Rx + rv.value), -UE * 0.6, UE * 0.6)), r: 34, set: function(px){ rv.set(Math.round(P5.clamp(gx.ix(px), 1, 5000))); }}]; });
    k.draw(function(){
      var pal = S.draw.palette, ctx = c.ctx, Rx = inc[ii], R2 = parseFloat(R2s.value);
      var VA = UE * R2 / (R1 + R2), VB = UE * rv.value / (Rx + rv.value), dV = VA - VB, bal = Math.abs(dV) < 0.02;
      P5x.sky(c, "#f7fafd", "#edf2f8");
      var cx = c.W / 2 - 10, cy = c.H / 2 + 2, dx = Math.min(c.W / 2 - 100, 140), dy = 90, wire = "#5b6676";
      var N = [cx, cy - dy], S2 = [cx, cy + dy], A = [cx - dx, cy], B = [cx + dx, cy];
      /* générateur à droite, relié à N et S */
      var gxr = Math.min(c.W - 26, B[0] + 64);
      S.draw.line(c, N[0], N[1], gxr, N[1], wire, 3); S.draw.line(c, S2[0], S2[1], gxr, S2[1], wire, 3); S.draw.line(c, gxr, N[1], gxr, cy - 14, wire, 3); S.draw.line(c, gxr, cy + 18, gxr, S2[1], wire, 3);
      S.draw.line(c, gxr - 13, cy - 14, gxr + 13, cy - 14, pal.red, 4); S.draw.line(c, gxr - 7, cy - 5, gxr + 7, cy - 5, "#33405a", 4); S.draw.line(c, gxr, cy - 5, gxr, cy + 18, wire, 3);
      P5x.tag(c, "10 V", gxr - 4, cy + 34, pal.red, {size: 11});
      /* résistances : en boîtes colorées selon la valeur */
      function res(p, q, lab, val, col, side){
        var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
        S.draw.line(c, p[0], p[1], q[0], q[1], wire, 3);
        ctx.save(); ctx.translate(mx, my); ctx.rotate(ang); ctx.fillStyle = S.draw.tint(col, 0.18); P5x.rr(ctx, -24, -9, 48, 18, 5); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore();
        P5x.tag(c, lab + " = " + val, mx + side * 6, my - 22 * (side > 0 ? 1 : 1) * 0 + (side > 0 ? -22 : 22) * 0 + (lab === "R₁" || lab === "Rx" ? -24 : 24), "#33405a", {size: 11, align: side > 0 ? "left" : "right", fill: "rgba(255,255,255,.9)"});
      }
      res(N, A, "R₁", "1 000 Ω", pal.acc, -1); res(N, B, "Rx", show.value ? S.fmt(Rx, 0) + " Ω" : "?", pal.red, 1); res(A, S2, "R₂", S.fmt(R2, 0) + " Ω", pal.acc, -1); res(B, S2, "Rv", S.fmt(rv.value, 0) + " Ω", pal.amber, 1);
      /* curseur de Rv : poignée sur la résistance */
      var Bx = B[0], By = B[1], Sx = S2[0], Sy = S2[1], t = 1 - rv.value / 5000; geo = {Bx: Bx, By: By, Sx: Sx, Sy: Sy, hx: Bx + (Sx - Bx) * (1 - rv.value / 5000), hy: By + (Sy - By) * (1 - rv.value / 5000)};
      P5x.handle(c, geo.hx, geo.hy, pal.amber, 7.5);
      /* pont : galvanomètre */
      S.draw.line(c, A[0], A[1], B[0], B[1], wire, 3); S.draw.dot(c, A[0], A[1], 5, "#13233a"); S.draw.dot(c, B[0], B[1], 5, "#13233a");
      S.draw.text(c, "A", A[0] - 13, A[1], {size: 14}); S.draw.text(c, "B", B[0] + 13, B[1], {size: 14});
      if (bal) S.draw.glow(c, cx, cy, 52, "#46d68e", 0.6);
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, 30, 0, 7); ctx.fill(); ctx.strokeStyle = bal ? pal.green : "#33405a"; ctx.lineWidth = 3; ctx.stroke();
      ctx.strokeStyle = "#cbd3de"; ctx.lineWidth = 1; for (var q = -4; q <= 4; q++){ var an = q * 0.2; ctx.beginPath(); ctx.moveTo(cx + Math.sin(an) * 22, cy + 12 - Math.cos(an) * 22); ctx.lineTo(cx + Math.sin(an) * 26, cy + 12 - Math.cos(an) * 26); ctx.stroke(); }
      var an2 = needle * 0.9; S.draw.line(c, cx, cy + 12, cx + Math.sin(an2) * 25, cy + 12 - Math.cos(an2) * 25, pal.red, 2.6); S.draw.dot(c, cx, cy + 12, 2.5, "#33405a"); S.draw.text(c, "G", cx, cy - 15, {size: 12, color: "#4b5868"});
      P5x.tag(c, "+10 V", N[0] + 8, N[1] - 14, pal.red, {align: "left", size: 11}); P5x.tag(c, "0 V", S2[0] + 8, S2[1] + 14, pal.acc, {align: "left", size: 11});
      S.draw.display(c, S.fmt(dV * 1000, 0), 62, 36, {w: 90, h: 46, caption: "U_AB (mV)", color: bal ? "#13693f" : "#13233a"});
      P5x.hint(c, bal ? "Pont équilibré : le galvanomètre est au zéro" : "Glisse le curseur orange de Rv", {x: c.W - 8, y: 12, align: "right", size: 11, color: bal ? pal.green : "#6b7685"});
      /* graphe U_AB(Rv) */
      gr.clear();
      gx = S.draw.axes(gr, {x0: 0, x1: 5000, y0: -UE * 0.6, y1: UE * 0.6, xl: "Rv (Ω)", yl: "U_AB (V)", l: 46, stepX: 1000});
      var need = Rx * R2 / R1;
      if (need >= 1 && need <= 5000){ S.draw.line(gr, gx.X(need), gx.Y(-UE * 0.6), gx.X(need), gx.Y(UE * 0.6), "rgba(36,119,90,.35)", 1.3, [4, 4]); if (show.value) P5x.tag(gr, "équilibre : Rv = " + S.fmt(need, 0) + " Ω", gx.X(need) + 6, gx.Y(UE * 0.45), pal.green, {align: "left", size: 11}); }
      S.draw.fn(gr, gx, function(x){ return VA - UE * x / (Rx + x); }, pal.acc, 3);
      P5x.handle(gr, gx.X(rv.value), gx.Y(P5.clamp(dV, -UE * 0.6, UE * 0.6)), bal ? pal.green : pal.red, 8);
      var imposs = need > 5000 || need < 1;
      ro.set(0, S.fmt(dV * 1000, 0) + " mV"); ro.set(1, S.fmt(VA, 3) + " V"); ro.set(2, S.fmt(VB, 3) + " V"); ro.set(3, S.fmt(R1 * rv.value / R2, 0) + " Ω");
      nt.set(bal ? "Pont équilibré : V_A = V_B. R_x = R₁·R_v/R₂ = 1000 × " + S.fmt(rv.value, 0) + "/" + S.fmt(R2, 0) + " = " + S.fmt(R1 * rv.value / R2, 0) + " Ω" + (show.value ? " (valeur réelle : " + S.fmt(Rx, 0) + " Ω)." : ". Clique sur « Révéler » pour comparer.") : "Tension du pont : " + S.fmt(dV * 1000, 0) + " mV : " + (dV > 0 ? "V_A > V_B, augmente R_v." : "V_A < V_B, diminue R_v.") + " Cherche U_AB = 0 (boutons ± 1 Ω pour le réglage fin)." + (imposs ? " <b>Attention :</b> avec ce R₂, le pont ne peut pas être équilibré avec R_v ≤ 5 000 Ω : choisis un autre R₂." : ""), bal ? "ok" : imposs ? "warn" : "");
    });
  }
});
