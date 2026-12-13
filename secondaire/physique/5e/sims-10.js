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
  resume: "Deux générateurs, trois résistances : les courants circulent, la loi des nœuds et les deux lois des mailles s'écrivent en direct avec les valeurs.",
  but: "Les points orange montrent le courant réel dans chaque branche (vitesse proportionnelle à l'intensité). Les flèches fines I₁, I₂, I₃ montrent le sens choisi pour les calculs (I₁ et I₂ vers le haut, I₃ vers le bas) ; quand une intensité est négative, une petite flèche rouge « réel » indique le sens réel. Regarde le nœud N : ce qui y entre ressort. Suis ensuite chaque maille : la somme des tensions y est nulle. Glisse une pile vers le haut ou le bas pour changer sa f.é.m., ou touche une maille pour la mettre en évidence. Défi : trouve des réglages pour lesquels I₂ = 0.",
  aRetenir: "Loi des nœuds : la somme des intensités qui arrivent à un nœud est égale à la somme de celles qui en partent (ici I₁ + I₂ = I₃). Loi des mailles (sens de parcours choisi) : E₁ − R₁·I₁ − R₃·I₃ = 0 et E₂ − R₂·I₂ − R₃·I₃ = 0. Un courant trouvé négatif signifie simplement que son sens réel est opposé au sens choisi (le générateur concerné reçoit alors de l'énergie).",
  piege: "Une pile n'impose pas son courant : il dépend de tout le circuit. Et dans la loi des mailles, attention aux signes : en parcourant la maille, une résistance traversée dans le sens choisi pour son courant compte −R·I, un générateur traversé du − vers le + compte +E.",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(700, Math.round(w * 1.6)) : Math.round(w * 0.95); });
    function stop(){ demo.stop(); }
    /* en-tête : 2 lignes + message à droite si tout tient (pire cas mesuré), sinon message en 3e ligne */
    function hdrThree(ctx, W, bigs, subs, msgs){ if (W < 460) return true; var a = 0, m = 0; bigs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 24, 800)); }); subs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 13, 600)); }); msgs.forEach(function(t){ m = Math.max(m, D.tw(ctx, t, 15, 800)); }); return 16 + a + 32 + m + 16 > W - 20; }
    function hdrDraw(ctx, W, three, big, sub, msg, o){ o = o || {};
      if (!three){ D.head(ctx, 10, 10, W - 20, 60, big, sub, {bs:24, ss:13, c:o.bc, sc:o.sc}); if (msg) D.T(ctx, msg, W - 26, 40, {s:o.ms || 14, w:800, a:"right", c:o.mc || D.BLUE}); return 60; }
      var mob = W < 460; D.card(ctx, 10, 10, W - 20, 84); D.T(ctx, big, 26, 35, {s:mob ? 22 : 24, w:800, a:"left", c:o.bc || D.INK}); D.T(ctx, sub, 26, 60, {s:mob ? 12 : 13, w:600, a:"left", c:o.sc || D.MUT}); if (msg) D.T(ctx, msg, 26, 80, {s:mob ? 12 : 13, w:800, a:"left", c:o.mc || D.BLUE}); return 84; }
    var e1 = k.slider("f.é.m. E₁ (à gauche)", 0, 12, 0.5, 9, "V", stop);
    var e2 = k.slider("f.é.m. E₂ (à droite)", 0, 12, 0.1, 6, "V", stop);
    var r1 = k.slider("R₁", 1, 100, 1, 10, "Ω", stop), r2 = k.slider("R₂", 1, 100, 1, 20, "Ω", stop), r3 = k.slider("R₃ (au milieu)", 1, 100, 1, 30, "Ω", stop);
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["I₁ (à travers E₁)", "I₂ (à travers E₂)", "I₃ = I₁ + I₂", "U₃ = R₃·I₃"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, f:[0, 0, 0], drag:null, focus:0, touched:false}, G = null;
    function solve(){
      var a = r1.value, b = r2.value, cc = r3.value, Dt = a * b + a * cc + b * cc;
      var I1 = (e1.value * (b + cc) - cc * e2.value) / Dt, I2 = (e2.value * (a + cc) - cc * e1.value) / Dt;
      return {I1:I1, I2:I2, I3:I1 + I2};
    }
    function fA(v){ return S.fmt(Math.abs(v) < 5e-4 ? 0 : v, 3); }
    function fV(v){ return S.fmt(Math.abs(v) < 5e-3 ? 0 : v, 2); }
    function pV(v){ return v < -5e-3 ? "(" + fV(v) + ")" : fV(v); }
    function inR(p, q){ return q && p.x >= q[0] && p.x <= q[0] + q[2] && p.y >= q[1] && p.y <= q[1] + q[3]; }
    c.pointer(function(type, p){
      if (!G) return;
      var hit = inR(p, G.b1) ? "b1" : inR(p, G.b2) ? "b2" : inR(p, G.m1) ? "m1" : inR(p, G.m2) ? "m2" : null;
      if (type === "move"){ c.cv.style.cursor = hit === "b1" || hit === "b2" ? "ns-resize" : hit ? "pointer" : "default"; return; }
      if (type === "down"){ demo.stop(); st.touched = true;
        if (hit === "b1" || hit === "b2"){ st.drag = hit; st.y0 = p.y; st.v0 = hit === "b1" ? e1.value : e2.value; }
        else if (hit){ st.focus = hit === "m1" ? 2 : 3; st.pin = true; k.redraw(); } }
      if (type === "drag" && st.drag){ var v = D.clamp(st.v0 + (st.y0 - p.y) * 0.06, 0, 12); if (st.drag === "b1") e1.set(Math.round(v * 2) / 2); else e2.set(Math.round(v * 10) / 10); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    function gapFill(x, y, w, h){ var ctx = c.ctx; if (D.dk(ctx)) D.raw(ctx, function(){ ctx.fillStyle = D.N.card; ctx.fillRect(x, y, w, h); }); else { ctx.fillStyle = "#ffffff"; ctx.fillRect(x, y, w, h); } }
    var CN = "#0f7a5c", C1 = "#1a5fa8", C2 = "#6236c4";
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, s = solve(), i, fsz = mob ? 13 : 12;
      var E1 = e1.value, E2 = e2.value, R1 = r1.value, R2 = r2.value, R3 = r3.value, U1 = R1 * s.I1, U2 = R2 * s.I2, U3 = R3 * s.I3, ok = Math.abs(s.I2) < 0.0025 && Math.abs(s.I1) > 0.005;
      c.clear(); D.bg(ctx, W, H, 24);
      /* carte du haut */
      var foc = st.focus, th = hdrThree(ctx, W, ["I₃ = 12,000 A"], ["I₁ < 0 : le courant réel traverse E₁ dans l'autre sens", "I₂ ≈ 0 : le générateur 2 ne débite rien (E₂ = U₃)"], ["maille 1"]), mob = th;
      var sm = ok ? (mob ? "I₂ ≈ 0 : E₂ ne débite rien" : "I₂ ≈ 0 : le générateur 2 ne débite rien (E₂ = U₃)") : s.I2 < 0 ? (mob ? "I₂ < 0 : courant réel inversé dans E₂" : "I₂ < 0 : le courant réel traverse E₂ dans l'autre sens") : s.I1 < 0 ? (mob ? "I₁ < 0 : courant réel inversé dans E₁" : "I₁ < 0 : le courant réel traverse E₁ dans l'autre sens") : "loi des nœuds en N : I₁ + I₂ = I₃";
      var ch = hdrDraw(ctx, W, th, "I₃ = " + fA(s.I3) + " A", sm, foc === 1 ? "nœud N" : foc === 2 ? "maille 1" : foc === 3 ? "maille 2" : "", {ms:15, sc:ok ? D.GREEN : s.I2 < -5e-4 || s.I1 < -5e-4 ? D.RED : D.MUT, mc:foc === 1 ? CN : foc === 2 ? C1 : C2});
      mob = W < 460;
      /* zones */
      var eh = mob ? 196 : 112, cx0 = 10, cy0 = 10 + ch + 10, cw = W - 20, chh = H - cy0 - 10 - eh - 10, ex0 = 10, ey0 = cy0 + chh + 10;
      D.card(ctx, cx0, cy0, cw, chh, {fill:"rgba(255,255,255,.94)"});
      var xL = cx0 + Math.max(40, cw * 0.13), xM = cx0 + cw * 0.5, xR = cx0 + cw - Math.max(40, cw * 0.13), yT = cy0 + 36, yB = cy0 + chh - 28, hh = yB - yT;
      var yE = yT + hh * 0.24, yRr = yT + hh * 0.79, yR3 = yT + hh * 0.5;
      /* maille mise en évidence */
      function loopBox(x0, x1, col, cw0){ ctx.save(); D.rr(ctx, x0 + 17, yT + 18, x1 - x0 - 34, hh - 36, 14); ctx.fillStyle = D.rgba(col, 0.07); ctx.fill(); ctx.setLineDash([6, 5]); ctx.strokeStyle = D.rgba(col, 0.55); ctx.lineWidth = 1.5; ctx.stroke(); ctx.restore();
        /* flèche circulaire du sens de parcours */
        var mx = (x0 + x1) / 2, my = yR3, rr = Math.min(22, (x1 - x0) * 0.13), a0 = cw0 ? -2.4 : -0.74, a1 = cw0 ? 1.9 : -3.88 + 0.06, n = 24; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 2.2; ctx.beginPath();
        for (var j = 0; j <= n; j++){ var a = a0 + (a1 - a0) * j / n; if (j) ctx.lineTo(mx + rr * Math.cos(a), my + rr * Math.sin(a)); else ctx.moveTo(mx + rr * Math.cos(a), my + rr * Math.sin(a)); } ctx.stroke(); ctx.restore();
        var ae = a1, tx = -Math.sin(ae) * (cw0 ? 1 : -1), ty = Math.cos(ae) * (cw0 ? 1 : -1), hx = mx + rr * Math.cos(ae), hy = my + rr * Math.sin(ae);
        D.arrow(ctx, hx - tx * 8, hy - ty * 8, hx + tx * 4, hy + ty * 4, col, 2.2, 10); }
      if (foc === 2) loopBox(xL, xM, C1, true);
      if (foc === 3) loopBox(xM, xR, C2, false);
      /* fils ; liseré rouge sur une branche dont le courant est inversé */
      var wc = "#3a4656";
      [[xL, s.I1], [xR, s.I2]].forEach(function(b){ if (b[1] < -5e-4) D.line(ctx, [[b[0], yT + 6], [b[0], yB - 6]], "rgba(200,55,45,.22)", 10); });
      D.line(ctx, [[xL, yT], [xR, yT]], wc, 2.6); D.line(ctx, [[xL, yB], [xR, yB]], wc, 2.6);
      [xL, xM, xR].forEach(function(x){ D.line(ctx, [[x, yT], [x, yB]], wc, 2.6); });
      /* courant réel : grains équidistants, vitesse ∝ I (même densité partout : ce qui entre au nœud en ressort) */
      var paths = [[[xM, yB], [xL, yB], [xL, yT], [xM, yT]], [[xM, yB], [xR, yB], [xR, yT], [xM, yT]], [[xM, yT], [xM, yB]]], Is = [s.I1, s.I2, s.I3], gap = 34;
      paths.forEach(function(pts, pi){ var L = 0; for (var j = 1; j < pts.length; j++) L += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
        if (Math.abs(Is[pi]) < 2e-5) return; var n = Math.max(1, Math.round(L / gap)), sp = L / n;
        for (var q = 0; q < n; q++){ var d = ((q * sp + st.f[pi]) % L + L) % L; var pp = D.along(pts, d / L); ctx.fillStyle = D.ORANGE; ctx.beginPath(); ctx.arc(pp[0], pp[1], 2.3, 0, 6.2832); ctx.fill(); } });
      /* composants */
      function battery(x, y, E, lab, side){ gapFill(x - 20, y - 12, 40, 24);
        ctx.fillStyle = D.lin(ctx, x - 18, 0, x + 18, 0, [[0, "#b8c0ca"], [0.5, "#eef1f5"], [1, "#9aa4b0"]]); D.rr(ctx, x - 18, y - 9, 36, 5, 2); ctx.fill(); ctx.strokeStyle = D.RED; ctx.lineWidth = 1.4; D.rr(ctx, x - 18, y - 9, 36, 5, 2); ctx.stroke();
        ctx.fillStyle = D.lin(ctx, x - 10, 0, x + 10, 0, [[0, "#2c3646"], [0.5, "#5d6a7d"], [1, "#222a36"]]); D.rr(ctx, x - 10, y + 3, 20, 7, 2); ctx.fill();
        D.T(ctx, "+", x + side * 26, y - 9, {s:13, w:800, c:D.RED}); D.T(ctx, "−", x + side * 26, y + 8, {s:13, w:800, c:D.MUT});
        var t = lab + " = " + S.fmt(E, 1) + " V"; D.T(ctx, t, x - side * 27, y, {s:fsz, w:800, a:side > 0 ? "right" : "left", c:"#a3271f", halo:"#ffffff"});
        if (!mob && !demo.on && !st.touched) D.T(ctx, "↕", x + side * 40, y, {s:14, w:800, c:D.MUT}); }
      function resistor(x, y, R, lab, U, side, col, ul){ gapFill(x - 9, y - 24, 18, 48); ctx.strokeStyle = D.INK; ctx.lineWidth = 2; ctx.strokeRect(x - 8, y - 23, 16, 46);
        var a = side > 0 ? "left" : "right", xx = x + side * (lab === "R₃" ? 14 : 27);
        D.T(ctx, lab + " = " + S.fmt(R, 0) + " Ω", xx, y - fsz / 2 - 2, {s:fsz, w:800, a:a, c:D.INK, halo:"#ffffff"});
        D.T(ctx, ul + " = " + fV(U) + " V", xx, y + fsz + 3, {s:fsz, w:800, a:a, c:U < -5e-3 ? D.RED : "#9a5a0e", halo:"#ffffff"}); }
      battery(xL, yE, E1, "E₁", -1); battery(xR, yE, E2, "E₂", 1);
      resistor(xL, yRr, R1, "R₁", U1, 1, foc === 2 ? C1 : null, "U₁"); resistor(xR, yRr, R2, "R₂", U2, -1, foc === 3 ? C2 : null, "U₂"); resistor(xM, yR3, R3, "R₃", U3, foc === 3 ? -1 : 1, foc >= 2 ? (foc === 2 ? C1 : C2) : null, "U₃");
      G = {b1:[xL - 30, yE - 22, 60, 44], b2:[xR - 30, yE - 22, 60, 44], m1:[xL + 12, yT + 12, xM - xL - 24, hh - 24], m2:[xM + 12, yT + 12, xR - xM - 24, hh - 24]};
      /* flèches du sens choisi pour I₁, I₂ (vers le haut) et I₃ (vers le bas) */
      /* flèche fine du sens choisi ; si l'intensité est négative, petite flèche rouge « réel » en dessous, dans l'autre sens */
      function curArrow(x, y, up, lab, side, col, I){ var rev = I < -5e-4, d = up ? -1 : 1, y1 = rev ? y - 14 : y;
        D.arrow(ctx, x, y1 - d * 9, x, y1 + d * 9, col, 2.2, 10); D.T(ctx, lab, x + side * 17, y1, {s:13, w:800, c:rev ? D.RED : col, halo:"#ffffff"});
        if (rev){ var y2 = y + 16; D.arrow(ctx, x, y2 + d * 9, x, y2 - d * 9, D.RED, 2.6, 10); D.T(ctx, "réel", x + side * 9, y2, {s:fsz, w:800, a:side > 0 ? "left" : "right", c:D.RED, halo:"#ffffff"}); } }
      var yI = (yE + yRr) / 2 + 2;
      curArrow(xL, yI, true, "I₁", -1, foc === 1 ? CN : D.INK, s.I1); curArrow(xR, yI, true, "I₂", 1, foc === 1 ? CN : D.INK, s.I2); curArrow(xM, yT + (yR3 - 24 - yT) / 2 + 2, false, "I₃", 1, foc === 1 ? CN : D.INK, s.I3);
      /* nœuds */
      [[xM, yT, "N"], [xM, yB, "N′"]].forEach(function(q, qi){ if (foc === 1 && !qi){ ctx.fillStyle = D.rgba(CN, 0.16); ctx.beginPath(); ctx.arc(q[0], q[1], 15 + 3 * Math.sin(st.T * 4), 0, 6.2832); ctx.fill(); }
        D.ball(ctx, q[0], q[1], 5, qi ? "#3a4656" : (foc === 1 ? CN : "#3a4656")); D.T(ctx, q[2], q[0] + 13, q[1] + (qi ? 12 : -12), {s:13, w:800, c:foc === 1 && !qi ? CN : D.INK}); });
      if (!mob && !demo.on && !st.touched) D.T(ctx, "glisse une pile ↕ · touche une maille", cx0 + cw - 10, cy0 + 14, {s:11, w:700, a:"right", c:D.MUT});
      /* ---- équations ---- */
      D.card(ctx, ex0, ey0, W - 20, eh);
      var rows = [
        [CN, "nœud N", "I₁ + I₂ = I₃", (s.I1 < -5e-4 ? "(" + fA(s.I1) + ")" : fA(s.I1)) + " + " + (s.I2 < -5e-4 ? "(" + fA(s.I2) + ")" : fA(s.I2)) + " = " + fA(s.I3) + " A", 1],
        [C1, "maille 1", "E₁ − R₁·I₁ − R₃·I₃ = 0", S.fmt(E1, 1) + " − " + pV(U1) + " − " + pV(U3) + " = 0 V", 2],
        [C2, "maille 2", "E₂ − R₂·I₂ − R₃·I₃ = 0", S.fmt(E2, 1) + " − " + pV(U2) + " − " + pV(U3) + " = 0 V", 3]];
      var rh = (eh - 16) / 3, x0 = ex0 + 14;
      rows.forEach(function(rw, ri){ var y = ey0 + 8 + rh * ri, on = foc === rw[4];
        if (on){ ctx.fillStyle = D.rgba(rw[0], 0.09); D.rr(ctx, ex0 + 6, y + 2, W - 32, rh - 4, 8); ctx.fill(); }
        ctx.fillStyle = rw[0]; ctx.beginPath(); ctx.arc(x0 + 4, y + (mob ? rh / 2 - 10 : rh / 2), 4, 0, 6.2832); ctx.fill();
        if (mob){ D.T(ctx, rw[1] + " : " + rw[2], x0 + 14, y + rh / 2 - 10, {s:13, w:800, a:"left", c:rw[0]}); D.T(ctx, rw[3], x0 + 14, y + rh / 2 + 11, {s:13, w:700, a:"left", c:D.INK}); }
        else { D.T(ctx, rw[1], x0 + 14, y + rh / 2, {s:12, w:800, a:"left", c:rw[0]}); D.T(ctx, rw[2], x0 + 80, y + rh / 2, {s:12, w:800, a:"left", c:D.INK}); D.T(ctx, rw[3], ex0 + W - 34, y + rh / 2, {s:12, w:700, a:"right", c:D.INK}); } });
      /* lectures */
      ro.set(0, fA(s.I1) + " A"); ro.set(1, fA(s.I2) + " A"); ro.set(2, fA(s.I3) + " A"); ro.set(3, fV(U3) + " V");
      nt.set(ok ? "Défi réussi : I₂ ≈ 0. Le générateur 2 ne débite rien : sa f.é.m. est égale à la tension U₃ = R₃·I₃ = " + fV(U3) + " V." : (s.I1 < 0 ? "I₁ < 0 : le courant réel traverse le générateur 1 du + vers le − (il reçoit de l'énergie)." : s.I2 < 0 ? "I₂ < 0 : le courant réel traverse le générateur 2 du + vers le − (il reçoit de l'énergie). La petite flèche rouge « réel » montre ce sens réel, opposé à la flèche I₂ du sens choisi (vers le haut)." : "Défi : règle E₂, R₁, R₂ ou R₃ pour obtenir I₂ = 0 (pour ces résistances, il faut E₂ = R₃·E₁/(R₁ + R₃) = " + fV(R3 * E1 / (R1 + R3)) + " V)."), ok ? "ok" : "");
    }
    k.draw(render);
    /* démonstration : E₂ varie lentement (I₂ change de signe vers 6,75 V) ; on montre tour à tour le nœud, la maille 1, la maille 2 */
    var lp = k.loop(function(dt){
      st.T += dt; dt = Math.min(dt, 0.05);
      if (demo.on){ st.dt += dt; var cy = st.dt % 18; st.focus = cy < 6 ? 1 : cy < 12 ? 2 : 3; st.pin = false;
        e2.set(Math.round((6.4 + 1.6 * Math.sin(2 * Math.PI * st.dt / 18 - 0.25)) * 10) / 10); }
      else if (!st.pin) st.focus = 0;
      var s = solve(); var km = Math.min(150, 70 / Math.max(1e-9, Math.abs(s.I1), Math.abs(s.I2), Math.abs(s.I3))); [s.I1, s.I2, s.I3].forEach(function(I, j){ st.f[j] += I * km * dt; });   /* même échelle de vitesse partout : le débit visible se conserve au nœud */
      render();
    });
    lp.play();
  }
});

SFA.sim({
  id: "p5-c10-pile", ch: "c10", tag: "Générateur réel",
  titre: "La pile réelle : f.é.m., résistance interne, tension en charge",
  resume: "Une pile (E, r) alimente un rhéostat : on fait varier la charge, le voltmètre et l'ampèremètre donnent des points qui s'alignent sur la droite U = E − r·I.",
  but: "Le curseur du rhéostat se déplace : la résistance de charge R change, l'ampèremètre lit I, le voltmètre lit la tension U aux bornes de la pile. Chaque mesure s'ajoute sur le graphique U(I) : les points s'alignent. Lis E (ordonnée à l'origine) et r (pente). Glisse toi-même le curseur du rhéostat, ou le point du graphique. Quelle valeur de R donne la plus grande puissance dans la charge ?",
  aRetenir: "Caractéristique d'une pile : U = E − r·I. C'est une droite décroissante : son ordonnée à l'origine est la f.é.m. E (tension à vide, I = 0), sa pente est −r. Avec une résistance de charge R : I = E/(R + r). La puissance reçue par R, P = U·I, est maximale pour R = r, mais le rendement η = U/E = R/(R + r) n'est alors que de 50 %.",
  piege: "La « tension de la pile » marquée dessus (E) n'est mesurée qu'à vide. En charge, U < E, d'autant plus que I est grand : une partie de la puissance, r·I², est dissipée par effet Joule dans la pile. Et la puissance maximale n'est pas le meilleur rendement : pour un bon rendement, il faut R ≫ r.",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(680, Math.round(w * 1.62)) : Math.round(w * 0.92); });
    function stop(){ demo.stop(); }
    /* en-tête : 2 lignes + message à droite si tout tient (pire cas mesuré), sinon message en 3e ligne */
    function hdrThree(ctx, W, bigs, subs, msgs){ if (W < 460) return true; var a = 0, m = 0; bigs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 24, 800)); }); subs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 13, 600)); }); msgs.forEach(function(t){ m = Math.max(m, D.tw(ctx, t, 15, 800)); }); return 16 + a + 32 + m + 16 > W - 20; }
    function hdrDraw(ctx, W, three, big, sub, msg, o){ o = o || {};
      if (!three){ D.head(ctx, 10, 10, W - 20, 60, big, sub, {bs:24, ss:13, c:o.bc, sc:o.sc}); if (msg) D.T(ctx, msg, W - 26, 40, {s:o.ms || 14, w:800, a:"right", c:o.mc || D.BLUE}); return 60; }
      var mob = W < 460; D.card(ctx, 10, 10, W - 20, 84); D.T(ctx, big, 26, 35, {s:mob ? 22 : 24, w:800, a:"left", c:o.bc || D.INK}); D.T(ctx, sub, 26, 60, {s:mob ? 12 : 13, w:600, a:"left", c:o.sc || D.MUT}); if (msg) D.T(ctx, msg, 26, 80, {s:mob ? 12 : 13, w:800, a:"left", c:o.mc || D.BLUE}); return 84; }
    var E = k.slider("f.é.m. E", 1.5, 12, 0.5, 9, "V", function(){ stop(); st.pts = []; });
    var r = k.slider("Résistance interne r", 0.5, 5, 0.1, 2, "Ω", function(){ stop(); st.pts = []; });
    var R = k.slider("Résistance de charge R", 0.5, 50, 0.1, 6, "Ω", stop);
    k.button("R = r (puissance maximale)", function(){ stop(); R.set(Math.round(r.value * 10) / 10); });
    k.button("Presque à vide (R = 50 Ω)", function(){ stop(); R.set(50); });
    k.button("Presque en court-circuit (R = 0,5 Ω)", function(){ stop(); R.set(0.5); });
    var demo = D.demo(k, function(){ st.dt = 0; st.pts = []; });
    var ro = k.readouts(["Courant I = E/(R + r)", "Tension U = E − r·I", "Puissance dans R", "Rendement η = U/E", "Court-circuit E/r"]);
    var nt = k.note("", "");
    var st = {T:0, dt:0, flow:0, drag:null, pts:[], touched:false}, G = null;
    function inR(p, q){ return q && p.x >= q[0] && p.x <= q[0] + q[2] && p.y >= q[1] && p.y <= q[1] + q[3]; }
    function f2(v){ return S.fmt(v, 2); }
    function f3(v){ return S.fmt(v, v < 10 ? 3 : 2); }
    c.pointer(function(type, p){
      if (!G) return;
      var onRh = inR(p, G.rh), onG = inR(p, G.gr);
      if (type === "move"){ c.cv.style.cursor = onRh ? "ns-resize" : onG ? "grab" : "default"; return; }
      if (type === "down"){ st.drag = onRh ? "rh" : onG ? "gr" : null; if (st.drag){ demo.stop(); st.touched = true; } }
      if ((type === "down" || type === "drag") && st.drag === "rh"){ var u = D.clamp((p.y - G.rt) / (G.rb - G.rt), 0, 1); R.set(Math.round(D.clamp(0.5 + u * 49.5, 0.5, 50) * 10) / 10); k.redraw(); }
      if ((type === "down" || type === "drag") && st.drag === "gr"){ var I = D.clamp((p.x - G.gl) / (G.gr2 - G.gl) * G.Imax, E.value / (50 + r.value), E.value / (r.value + 0.5)); R.set(Math.round(D.clamp(E.value / I - r.value, 0.5, 50) * 10) / 10); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, i;
      var e = E.value, ri = r.value, Rv = R.value, I = e / (Rv + ri), U = e - ri * I, P = U * I, Pr = ri * I * I, Pt = e * I, eta = U / e, Icc = e / ri, Pm = e * e / (4 * ri);
      c.clear(); D.bg(ctx, W, H, 24);
      /* relevé de mesures : un point chaque fois que I a assez changé */
      st.pts.push([I, U, st.T]); while (st.pts.length && st.T - st.pts[0][2] > 1.6) st.pts.shift();
      /* carte du haut */
      var msgP = Math.abs(Rv - ri) < 0.15 * ri + 0.05 ? "R = r : puissance maximale" : Rv >= 45 ? "presque à vide : U ≈ E" : Rv < ri ? "forte intensité : U chute" : "", sub = "U = E − r·I = " + S.fmt(e, 1) + " − " + S.fmt(ri, 1) + " × " + f3(I) + " (I = " + f3(I) + " A)";
      var th = hdrThree(ctx, W, ["U = 11,96 V"], ["U = E − r·I = 10,5 − 0,5 × 10,500 (I = 10,500 A)"], ["R = r : puissance maximale", "presque à vide : U ≈ E", "forte intensité : U chute"]);
      var ch = hdrDraw(ctx, W, th, "U = " + f2(U) + " V", sub, msgP);
      /* zones */
      var cx0 = 10, cy0 = 10 + ch + 10, cw, chh, gx, gy, gw, gh, px, py, pw, ph = mob ? 78 : 72;
      if (mob){ cw = W - 20; chh = 224; gx = 10; gy = cy0 + chh + 10; gw = W - 20; gh = H - gy - 10 - ph - 10; }
      else { cw = Math.round((W - 30) * 0.54); chh = H - cy0 - 10 - ph - 10; gx = cx0 + cw + 10; gy = cy0; gw = W - gx - 10; gh = chh; }
      px = 10; py = H - 10 - ph; pw = W - 20;
      /* ---- montage ---- */
      D.card(ctx, cx0, cy0, cw, chh, {fill:"rgba(255,255,255,.92)"});
      var yT = cy0 + 34, yB = cy0 + chh - 24, xP = cx0 + Math.max(46, cw * 0.17), xV = cx0 + cw * 0.48, xR = cx0 + cw - Math.max(44, cw * 0.16), xA = (xP + xR) / 2 + cw * 0.08;
      var bw = 50, btop = yT + 30, bbot = yB - 22, wcol = "#3a4656", hot = "#b45309";
      /* fils */
      D.line(ctx, [[xP, btop - 8], [xP, yT], [xA - 33, yT]], hot, 2.4); D.line(ctx, [[xA + 33, yT], [xR, yT], [xR, yT + 16]], hot, 2.4);
      D.line(ctx, [[xP, bbot], [xP, yB], [xR, yB], [xR, yB - 14]], wcol, 2.4);
      D.line(ctx, [[xV, yT], [xV, (yT + yB) / 2 - 34]], hot, 2); D.line(ctx, [[xV, (yT + yB) / 2 + 34], [xV, yB]], wcol, 2);
      [[xV, yT], [xV, yB]].forEach(function(q){ ctx.fillStyle = wcol; ctx.beginPath(); ctx.arc(q[0], q[1], 3.2, 0, 6.2832); ctx.fill(); });
      var rt = yT + 30, rb = yB - 30, tw = 22, u = (Rv - 0.5) / 49.5, yc = rt + u * (rb - rt), Rheat = D.clamp(P / Math.max(Pm, 1e-6), 0, 1);
      /* courant : grains qui avancent (sens conventionnel, du + vers le circuit) */
      var loop = [[xP, btop - 8], [xP, yT], [xR, yT], [xR, rt - 6], [xR, yc], [xR + tw / 2 + 14, yc], [xR + tw / 2 + 14, rb + 18], [xR, rb + 18], [xR, yB], [xP, yB], [xP, bbot]];
      var skip = [[xA - 35, yT - 19, 70, 38], [xP - bw / 2 - 2, btop - 10, bw + 4, bbot - btop + 12], [xR - tw / 2 - 2, rt - 8, tw + 4, rb - rt + 16]];
      var nd = 11; for (i = 0; i < nd; i++){ var q = D.along(loop, (st.flow + i / nd) % 1); if (skip.some(function(b0){ return inR({x:q[0], y:q[1]}, b0); })) continue; ctx.fillStyle = D.ORANGE; ctx.beginPath(); ctx.arc(q[0], q[1], 3, 0, 6.2832); ctx.fill(); }
      /* pile : cylindre en volume ; chauffe avec r·I² */
      D.shadow(ctx, xP + 3, bbot + 6, bw * 0.62, 5, 0.25);
      var heat = D.clamp(Pr / Math.max(e * e / ri, 1e-6) * 2.2, 0, 1);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, xP - bw / 2, 0, xP + bw / 2, 0, [[0, "#1d2c44"], [0.35, "#3d5a86"], [0.55, "#5a78a6"], [1, "#16233a"]]); D.rr(ctx, xP - bw / 2, btop, bw, bbot - btop, 7); ctx.fill(); if (D.dk(ctx)){ ctx.strokeStyle = D.N.edge; ctx.lineWidth = 1; ctx.stroke(); } });
      ctx.fillStyle = D.lin(ctx, xP - bw / 2, 0, xP + bw / 2, 0, [[0, "#9a6a12"], [0.45, "#f0c45a"], [1, "#7a520c"]]); D.rr(ctx, xP - bw / 2, btop, bw, Math.min(26, (bbot - btop) * 0.22), 7); ctx.fill();
      ctx.fillStyle = D.lin(ctx, xP - 8, 0, xP + 8, 0, [[0, "#7d8692"], [0.5, "#e3e8ee"], [1, "#6a737e"]]); D.rr(ctx, xP - 8, btop - 8, 16, 9, 2); ctx.fill();
      if (heat > 0.03){ ctx.fillStyle = "rgba(230,80,40," + (0.32 * heat).toFixed(2) + ")"; D.rr(ctx, xP - bw / 2, btop, bw, bbot - btop, 7); ctx.fill(); }
      D.raw(ctx, function(){ var my = (btop + bbot) / 2 + 6; D.T(ctx, "+", xP, btop + 11, {s:13, w:800, c:"#3b2600"}); D.T(ctx, S.fmt(e, 1) + " V", xP, my - 8, {s:13, w:800, c:"#ffffff"}); D.T(ctx, "r = " + S.fmt(ri, 1) + " Ω", xP, my + 9, {s:11, w:700, c:"#d5e2f5"}); D.T(ctx, "−", xP, bbot - 9, {s:13, w:800, c:"#d5e2f5"}); });
      D.T(ctx, "pile (E, r)", xP, yB + 12, {s:11, w:800, c:D.MUT});
      /* ampèremètre */
      D.box(ctx, xA - 33, yT - 17, 66, 34, "#e9edf2", 7); D.lcd(ctx, xA - 28, yT - 12, 56, 18, I.toFixed(2).replace(".", ",") + " A", 12); D.T(ctx, "A", xA, yT + 26, {s:11, w:800, c:D.MUT});
      /* voltmètre aux bornes de la pile */
      var vw = 58, vh = 70, vx = xV - vw / 2, vy = (yT + yB) / 2 - vh / 2;
      D.box(ctx, vx, vy, vw, vh, "#e9edf2", 9);
      D.lcd(ctx, vx + 5, vy + 10, vw - 10, 22, U.toFixed(2).replace(".", ","), 12); D.T(ctx, "V", xV, vy + 44, {s:12, w:800, c:D.MUT});
      D.ball(ctx, xV - 9, vy + vh - 13, 3.8, "#c0321d"); D.ball(ctx, xV + 9, vy + vh - 13, 3.8, "#1b1f24");
      /* rhéostat : tube bobiné, curseur qui glisse ; R ∝ longueur utilisée */
      D.shadow(ctx, xR + 3, rb + 10, tw, 5, 0.22);
      D.raw(ctx, function(){ var dk = D.dk(ctx);
        ctx.fillStyle = D.lin(ctx, xR - tw / 2, 0, xR + tw / 2, 0, dk ? [[0, "#a8956e"], [0.45, "#e2d3ac"], [1, "#8c7852"]] : [[0, "#c9b48c"], [0.45, "#f2e6c8"], [1, "#a8926a"]]); D.rr(ctx, xR - tw / 2, rt - 6, tw, rb - rt + 12, 6); ctx.fill();
        ctx.fillStyle = "rgba(255,110,40," + (0.1 + 0.45 * Rheat).toFixed(2) + ")"; ctx.fillRect(xR - tw / 2, rt, tw, Math.max(0, yc - rt));
        ctx.strokeStyle = "rgba(110,80,40,.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (var yy = rt + 2; yy < rb; yy += 3.2){ ctx.moveTo(xR - tw / 2 + 1, yy); ctx.lineTo(xR + tw / 2 - 1, yy + 1.4); } ctx.stroke();
        ctx.fillStyle = dk ? "rgba(13,20,33,.35)" : "rgba(255,255,255,.35)"; ctx.fillRect(xR - tw / 2, Math.min(rb, yc), tw, Math.max(0, rb - yc)); });
      D.line(ctx, [[xR, rt - 14], [xR, rt - 6]], hot, 2.4); D.line(ctx, [[xR + tw / 2 + 14, yc], [xR + tw / 2 + 14, rb + 18], [xR, rb + 18], [xR, yB - 14]], hot, 2.4);
      ctx.fillStyle = D.lin(ctx, 0, yc - 7, 0, yc + 7, [[0, "#f0f3f6"], [1, "#a7b1bc"]]); D.rr(ctx, xR + tw / 2 + 1, yc - 7, 22, 14, 3); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.45)"; ctx.lineWidth = 1; ctx.stroke();
      ctx.fillStyle = "#3a4656"; ctx.beginPath(); ctx.moveTo(xR + tw / 2 + 1, yc); ctx.lineTo(xR + tw / 2 + 8, yc - 5); ctx.lineTo(xR + tw / 2 + 8, yc + 5); ctx.closePath(); ctx.fill();
      G = {rh:[xR - tw, rt - 14, tw * 2 + 30, rb - rt + 28], rt:rt, rb:rb};
      var rl = "R = " + S.fmt(Rv, 1) + " Ω";

      D.T(ctx, "rhéostat : " + rl, cx0 + cw - 10, yB + 13, {s:12, w:800, a:"right", c:"#8a4b0e"});
      if (!demo.on && !st.touched) D.T(ctx, "glisse le curseur ↕", cx0 + 10, cy0 + 13, {s:11, w:700, a:"left", c:D.MUT});
      /* ---- caractéristique U(I) ---- */
      D.card(ctx, gx, gy, gw, gh);
      var gl = gx + 40, gr2 = gx + gw - 16, gt = gy + 34, gb = gy + gh - 26, Imax = Icc * 1.04, Umax = e * 1.12;
      G.gr = [gx, gy, gw, gh]; G.gl = gl; G.gr2 = gr2; G.Imax = Imax;
      function GX(x){ return gl + x / Imax * (gr2 - gl); } function GY(v){ return gb - v / Umax * (gb - gt); }
      D.T(ctx, "caractéristique U (V) selon I (A)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      ctx.strokeStyle = "#edf0f4"; ctx.lineWidth = 1; ctx.beginPath(); for (i = 1; i <= 4; i++){ ctx.moveTo(GX(Icc * i / 4), gt); ctx.lineTo(GX(Icc * i / 4), gb); ctx.moveTo(gl, GY(e * i / 4)); ctx.lineTo(gr2, GY(e * i / 4)); } ctx.stroke();
      ctx.strokeStyle = D.LINE; ctx.beginPath(); ctx.moveTo(gl, gb + 0.5); ctx.lineTo(gr2, gb + 0.5); ctx.moveTo(gl - 0.5, gt - 4); ctx.lineTo(gl - 0.5, gb); ctx.stroke();
      D.T(ctx, "0", gl, gb + 11, {s:11, w:700, c:D.MUT}); D.T(ctx, S.fmt(Icc, Icc < 10 ? 2 : 1), GX(Icc), gb + 11, {s:11, w:700, c:D.MUT, a:"right"});
      D.T(ctx, S.fmt(e, 1), gl - 5, GY(e), {s:11, w:700, c:D.MUT, a:"right"}); D.T(ctx, "0", gl - 5, gb, {s:11, w:700, c:D.MUT, a:"right"});
      /* droite modèle (pointillés), points mesurés */
      D.line(ctx, [[GX(0), GY(e)], [GX(Icc), GY(0)]], D.BLUE, 1.6);
      /* court sillage du point de fonctionnement */
      ctx.lineCap = "round"; for (i = 1; i < st.pts.length; i++){ var qa = st.pts[i - 1], qb = st.pts[i], ag = (st.T - qb[2]) / 1.6; ctx.strokeStyle = "rgba(15,122,92," + (0.6 * (1 - ag)).toFixed(3) + ")"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(GX(qa[0]), GY(qa[1])); ctx.lineTo(GX(qb[0]), GY(qb[1])); ctx.stroke(); } ctx.lineCap = "butt";
      D.line(ctx, [[GX(I), gb], [GX(I), GY(U)], [gl, GY(U)]], "rgba(15,122,92,.5)", 1.2, [3, 3]);
      D.grip(ctx, GX(I), GY(U), D.GREEN, 6.5);
      D.tag(ctx, "E = " + S.fmt(e, 1) + " V (à vide)", gl + 6, GY(e) - 13 < gt - 6 ? GY(e) + 14 : GY(e) - 13, {s:11, a:"left", c:D.BLUE});
      var sl = "pente : −r = −" + S.fmt(ri, 1) + " Ω", slw = D.tagW(ctx, sl, {s:11}), ys = gt + (gb - gt) * 0.3;
      D.tag(ctx, sl, gr2 - slw / 2 - 2, ys, {s:11, c:D.BLUE});
      D.T(ctx, "I_{cc} = E/r = " + S.fmt(Icc, 2) + " A", gr2 - 4, ys + 22, {s:11, w:700, a:"right", c:D.MUT, halo:"#ffffff"});
      /* ---- bilan de puissance ---- */
      D.card(ctx, px, py, pw, ph);
      var bl = px + 14, br = px + pw - 14, by = py + ph - 40, bh = 18, sc = (br - bl) / Math.max(Pt, 1e-9);
      D.T(ctx, "puissance fournie E·I = " + S.fmt(Pt, 2) + " W", bl, py + 16, {s:12, w:800, a:"left", c:D.INK});
      if (!mob) D.T(ctx, "rendement η = U/E = " + S.fmt(100 * eta, 0) + " %", br, py + 16, {s:12, w:800, a:"right", c:D.GREEN});
      else D.T(ctx, "η = " + S.fmt(100 * eta, 0) + " %", br, py + 16, {s:12, w:800, a:"right", c:D.GREEN});
      ctx.fillStyle = "#edf0f4"; D.rr(ctx, bl, by, br - bl, bh, 4); ctx.fill();
      var wP = P * sc, wr = Pr * sc;
      ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, "#f2a64a"], [1, "#d27c16"]]); D.rr(ctx, bl, by, Math.max(2, wP), bh, 4); ctx.fill();
      ctx.fillStyle = D.lin(ctx, 0, by, 0, by + bh, [[0, "#9aa5b4"], [1, "#6f7b8c"]]); D.rr(ctx, bl + wP - (wP > 4 ? 4 : 0), by, Math.max(2, wr + (wP > 4 ? 4 : 0)), bh, 4); ctx.fill();
      var t1 = "dans R : " + S.fmt(P, 2) + " W", t2 = "perdue dans la pile r·I² : " + S.fmt(Pr, 2) + " W";
      if (mob) t2 = "dans la pile : " + S.fmt(Pr, 2) + " W";
      D.T(ctx, t1, bl, by + bh + 10, {s:11, w:800, a:"left", c:"#9a5a0e"}); D.T(ctx, t2, br, by + bh + 10, {s:11, w:800, a:"right", c:D.MUT});
      /* lectures */
      ro.set(0, f3(I) + " A"); ro.set(1, f2(U) + " V"); ro.set(2, f2(P) + " W"); ro.set(3, S.fmt(100 * eta, 0) + " %"); ro.set(4, S.fmt(Icc, 2) + " A");
      var nearMax = Math.abs(Rv - ri) < 0.15 * ri + 0.05;
      nt.set(nearMax ? "R ≈ r : puissance maximale dans la charge, P = E²/(4r) = " + S.fmt(Pm, 2) + " W, mais rendement de 50 % seulement : autant de puissance est perdue dans la pile." : Rv < ri ? "R < r : forte intensité, la pile chauffe et la tension s'effondre (U = " + f2(U) + " V pour E = " + S.fmt(e, 1) + " V)." : "R > r : U se rapproche de E, le rendement monte (" + S.fmt(100 * eta, 0) + " %), mais la puissance reçue par la charge baisse (" + f2(P) + " W, au maximum " + S.fmt(Pm, 2) + " W pour R = r).", nearMax ? "ok" : "");
    }
    k.draw(render);
    /* démonstration : depuis R = 6 Ω, le curseur du rhéostat monte à 50 Ω, descend à 0,5 Ω puis revient ; les mesures se placent sur la droite */
    var lp = k.loop(function(dt){
      st.T += dt; dt = Math.min(dt, 0.05);
      if (demo.on){ st.dt += dt; var cyc = st.dt % 16; if (cyc < dt * 1.5) st.pts = [];
        var l6 = Math.log(6), lo = Math.log(0.5), hi = Math.log(50), L;
        if (cyc < 1.2) L = l6; else if (cyc < 3.5) L = D.lerp(l6, hi, D.ease((cyc - 1.2) / 2.3)); else if (cyc < 4.3) L = hi; else if (cyc < 11) L = D.lerp(hi, lo, D.ease((cyc - 4.3) / 6.7)); else if (cyc < 12) L = lo; else L = D.lerp(lo, l6, D.ease((cyc - 12) / 3.5));
        R.set(Math.round(Math.exp(L) * 10) / 10); }
      var I = E.value / (R.value + r.value); st.flow += Math.min(1.6, 0.06 + I * 0.16) * dt;
      render();
    });
    lp.play();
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
  resume: "On règle la résistance variable jusqu'à ce que l'aiguille du microampèremètre à zéro central revienne au zéro : le pont est équilibré et R<sub>x</sub> = R₁·R<sub>v</sub>/R₂.",
  but: "Regarde l'aiguille du microampèremètre à zéro central, placé entre A et B, pendant que R<sub>v</sub> change : elle penche d'un côté, puis de l'autre, et s'arrête au zéro à l'équilibre. Glisse toi-même le curseur de R<sub>v</sub> (ou le point du graphique) jusqu'à U<sub>AB</sub> = 0, puis calcule R<sub>x</sub> = R₁·R<sub>v</sub>/R₂ et vérifie avec « Révéler ».",
  aRetenir: "Le pont, ce sont deux diviseurs de tension en parallèle. Il est équilibré (U<sub>AB</sub> = 0, aucun courant dans le microampèremètre) lorsque R₁/R₂ = R<sub>x</sub>/R<sub>v</sub>, donc R<sub>x</sub> = R₁·R<sub>v</sub>/R₂. L'équilibre ne dépend pas de la tension d'alimentation. Ici, U<sub>AB</sub> est la tension que lirait un voltmètre idéal branché entre A et B.",
  piege: "À l'équilibre, c'est le courant dans le microampèremètre qui est nul, pas les courants dans les branches. Et la formule R<sub>x</sub> = R₁·R<sub>v</sub>/R₂ suppose que R₁ est du même côté que R<sub>x</sub> (en haut), R₂ du même côté que R<sub>v</sub> (en bas). Enfin, la précision dépend de la sensibilité du microampèremètre : près de l'équilibre (R₂ = 1 000 Ω, R<sub>x</sub> = 470 Ω), 1 Ω d'écart sur R<sub>v</sub> ne change U<sub>AB</sub> que d'environ 5 mV ; un appareil peu sensible laisse une incertitude de quelques ohms.",
  build: function(k, S){
    var D = LABC, c = k.canvas(470, {studio:true});   /* palette de nuit en mode studio */
    D.adapt(c, function(w){ return w < 460 ? Math.min(660, Math.round(w * 1.5)) : Math.round(w * 0.9); });
    function stop(){ demo.stop(); }
    /* en-tête : 2 lignes + message à droite si tout tient (pire cas mesuré), sinon message en 3e ligne */
    function hdrThree(ctx, W, bigs, subs, msgs){ if (W < 460) return true; var a = 0, m = 0; bigs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 24, 800)); }); subs.forEach(function(t){ a = Math.max(a, D.tw(ctx, t, 13, 600)); }); msgs.forEach(function(t){ m = Math.max(m, D.tw(ctx, t, 15, 800)); }); return 16 + a + 32 + m + 16 > W - 20; }
    function hdrDraw(ctx, W, three, big, sub, msg, o){ o = o || {};
      if (!three){ D.head(ctx, 10, 10, W - 20, 60, big, sub, {bs:24, ss:13, c:o.bc, sc:o.sc}); if (msg) D.T(ctx, msg, W - 26, 40, {s:o.ms || 14, w:800, a:"right", c:o.mc || D.BLUE}); return 60; }
      var mob = W < 460; D.card(ctx, 10, 10, W - 20, 84); D.T(ctx, big, 26, 35, {s:mob ? 22 : 24, w:800, a:"left", c:o.bc || D.INK}); D.T(ctx, sub, 26, 60, {s:mob ? 12 : 13, w:600, a:"left", c:o.sc || D.MUT}); if (msg) D.T(ctx, msg, 26, 80, {s:mob ? 12 : 13, w:800, a:"left", c:o.mc || D.BLUE}); return 84; }
    var R2s = k.select("R₂ (R₁ = 1 000 Ω)", [[100, "100 Ω"], [1000, "1 000 Ω"], [10000, "10 000 Ω"]], 1000, stop);
    var rv = k.slider("Résistance variable R<sub>v</sub>", 1, 5000, 1, 1500, "Ω", stop);
    k.button("R<sub>v</sub> − 1 Ω", function(){ stop(); rv.set(rv.value - 1); });
    k.button("R<sub>v</sub> + 1 Ω", function(){ stop(); rv.set(rv.value + 1); });
    var inc = [470, 1200, 220, 3300], ii = 0, show = k.toggle("Révéler R<sub>x</sub>", false);
    k.button("Nouvelle résistance inconnue", function(){ stop(); ii = (ii + 1) % inc.length; });
    var demo = D.demo(k, function(){ st.dt = 0; });
    var ro = k.readouts(["U<sub>AB</sub> (voltmètre idéal)", "V<sub>A</sub>", "V<sub>B</sub>", "R<sub>x</sub> calculée si équilibre"]);
    var nt = k.note("", ""), UE = 10, R1 = 1000;
    var st = {T:0, dt:0, needle:0, f:[0, 0, 0], drag:null, touched:false}, G = null;
    function vals(){ var Rx = inc[ii], R2 = parseFloat(R2s.value), VA = UE * R2 / (R1 + R2), VB = UE * rv.value / (Rx + rv.value); return {Rx:Rx, R2:R2, VA:VA, VB:VB, dV:VA - VB}; }
    function inR(p, q){ return q && p.x >= q[0] && p.x <= q[0] + q[2] && p.y >= q[1] && p.y <= q[1] + q[3]; }
    function fR(v){ var n = Math.round(v), t = String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (n < 0 ? "−" : "") + t; }
    function fU(u){ return Math.abs(u) >= 0.9995 ? S.fmt(u, 2) + " V" : S.fmt(u * 1000, 0) + " mV"; }
    function proj(p){ var dx = G.Sx - G.Bx, dy = G.Sy - G.By; return D.clamp(((p.x - G.r0x) * dx + (p.y - G.r0y) * dy) / ((G.r1x - G.r0x) * dx + (G.r1y - G.r0y) * dy), 0, 1); }
    c.pointer(function(type, p){
      if (!G) return;
      var onH = Math.hypot(p.x - G.hx, p.y - G.hy) < 26, onG = inR(p, G.gr);
      if (type === "move"){ c.cv.style.cursor = onH ? "grab" : onG ? "ew-resize" : "default"; return; }
      if (type === "down"){ st.drag = onH ? "h" : onG ? "g" : null; if (st.drag){ demo.stop(); st.touched = true; } }
      if ((type === "down" || type === "drag") && st.drag === "h"){ rv.set(Math.round(1 + proj(p) * 4999)); k.redraw(); }
      if ((type === "down" || type === "drag") && st.drag === "g"){ rv.set(Math.round(D.clamp((p.x - G.gl) / (G.gr2 - G.gl) * (G.XM || 5000), 1, 5000))); k.redraw(); }
      if (type === "up") st.drag = null;
    });
    /* résistance couchée le long d'un segment */
    function resBody(ctx, p, q, L, edge, lab, side, txtCol, rings){
      var mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, an = Math.atan2(q[1] - p[1], q[0] - p[0]), th = 16;
      ctx.save(); ctx.translate(mx, my); ctx.rotate(an);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.15)"; ctx.shadowBlur = 4; ctx.shadowOffsetY = 1; ctx.fillStyle = D.lin(ctx, 0, -th / 2, 0, th / 2, [[0, "#f1e2bf"], [0.5, "#e0c891"], [1, "#bc9b60"]]); D.rr(ctx, -L / 2, -th / 2, L, th, th * 0.45); ctx.fill(); ctx.restore();
      rings.forEach(function(b){ ctx.fillStyle = b[0]; ctx.fillRect(-L / 2 + L * b[1] - 2, -th / 2 + 1, 4, th - 2); });
      if (edge){ ctx.strokeStyle = edge; ctx.lineWidth = 1.8; D.rr(ctx, -L / 2, -th / 2, L, th, th * 0.45); ctx.stroke(); }
      ctx.restore();
      if (lab){ var nx = Math.sin(an) * side, ny = -Math.cos(an) * side, tx = mx + nx * 40, ty = my + ny * 32;
        var w = D.tw(ctx, lab, 12, 800); tx = D.clamp(tx, G0.x0 + w / 2 + 4, G0.x1 - w / 2 - 4);
        D.T(ctx, lab, tx, ty, {s:12, w:800, c:txtCol || D.INK, halo:"#ffffff"}); }
    }
    var RING = {k1:[["#7b4a20", 0.24], ["#161616", 0.38], ["#d1342b", 0.52], ["#cda434", 0.8]], k01:[["#7b4a20", 0.24], ["#161616", 0.38], ["#7b4a20", 0.52], ["#cda434", 0.8]], k10:[["#7b4a20", 0.24], ["#161616", 0.38], ["#e8731a", 0.52], ["#cda434", 0.8]], x:[["#8a8f96", 0.3], ["#8a8f96", 0.5], ["#cda434", 0.8]]};
    var G0 = {};
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 460, v = vals(), bal = Math.abs(v.dV) < 0.005, i;
      c.clear(); D.bg(ctx, W, H, 24);
      var need = v.Rx * v.R2 / R1, imposs = need > 5000 || need < 1, Rcalc = R1 * rv.value / v.R2;
      /* carte du haut */
      var adv = bal ? "microampèremètre au zéro" : v.dV > 0 ? "V_A > V_B : augmente R_v" : "V_A < V_B : diminue R_v", sub = bal ? "pont équilibré : R_x = R₁·R_v/R₂ = " + fR(Rcalc) + " Ω" : "V_A = " + S.fmt(v.VA, 2) + " V · V_B = " + S.fmt(v.VB, 2) + " V";
      var th = hdrThree(ctx, W, ["U_{AB} = −999 mV", "U_{AB} = −9,99 V"], ["pont équilibré : R_x = R₁·R_v/R₂ = 10 000 Ω", "V_A = 9,09 V · V_B = 9,09 V"], ["microampèremètre au zéro", "V_A < V_B : diminue R_v"]);
      var ch = hdrDraw(ctx, W, th, "U_{AB} = " + fU(v.dV), sub, adv, {bc:bal ? D.GREEN : D.INK, sc:bal ? D.GREEN : D.MUT, mc:bal ? D.GREEN : th ? D.BLUE : D.MUT});
      /* zones */
      var gh = mob ? 150 : Math.max(118, Math.round(H * 0.25)), cx0 = 10, cy0 = 10 + ch + 10, cw = W - 20, chh = H - cy0 - 20 - gh;
      D.card(ctx, cx0, cy0, cw, chh, {fill:"rgba(255,255,255,.93)"});
      G0 = {x0:cx0, x1:cx0 + cw};
      var xg = cx0 + (mob ? 34 : 46), cx = cx0 + cw * (mob ? 0.6 : 0.57), dx = Math.min(cw * (mob ? 0.31 : 0.3), 190), dy = (chh - 56) / 2, cy = cy0 + chh / 2;
      var N = [cx, cy - dy], Sd = [cx, cy + dy], A = [cx - dx, cy], B = [cx + dx, cy], wc = "#3a4656";
      /* fils : générateur à gauche relié à N et S */
      D.line(ctx, [[N[0], N[1]], [xg, N[1]], [xg, cy - 40]], "#b45309", 2.4); D.line(ctx, [[xg, cy + 40], [xg, Sd[1]], [Sd[0], Sd[1]]], wc, 2.4);
      D.line(ctx, [N, A, Sd, B, N], wc, 2.4);
      var gr = Math.min(46, dx * 0.42, dy * 0.6);
      D.line(ctx, [A, [cx - gr, cy]], wc, 2.2); D.line(ctx, [[cx + gr, cy], B], wc, 2.2);
      /* courants : grains dans les branches ; dans le microampèremètre, proportionnels au courant qui le traverse */
      var Rg = 100, Rth = R1 * v.R2 / (R1 + v.R2) + v.Rx * rv.value / (v.Rx + rv.value), Ig = v.dV / (Rth + Rg), Il = UE / (R1 + v.R2), Ir = UE / (v.Rx + rv.value);
      [[[N, A, Sd], 0], [[N, B, Sd], 1], [[A, B], 2]].forEach(function(br){ var pts = br[0], L = 0; for (var j = 1; j < pts.length; j++) L += Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]);
        if (br[1] === 2 && Math.abs(Ig) < 2e-6) return; var n = Math.max(2, Math.round(L / 26)), sp = L / n;
        for (var q = 0; q < n; q++){ var d = ((q * sp + st.f[br[1]]) % L + L) % L, pp = D.along(pts, d / L); if (br[1] === 2 && Math.abs(pp[0] - cx) < gr + 3) continue; ctx.fillStyle = D.ORANGE; ctx.beginPath(); ctx.arc(pp[0], pp[1], 2.8, 0, 6.2832); ctx.fill(); } });
      st.cur = [Il, Ir, Ig];
      /* générateur */
      /* générateur de tension continue 10 V : borne + en haut (fil vers N), borne − en bas (fil vers S) */
      D.box(ctx, xg - 24, cy - 32, 48, 64, "#e9edf2", 8); D.lcd(ctx, xg - 19, cy - 14, 38, 20, "10 V", 11, "#ffb199"); D.T(ctx, "GÉN.", xg, cy + 17, {s:11, w:800, c:D.MUT});
      D.ball(ctx, xg, cy - 36, 5.5, "#c0321d"); D.ball(ctx, xg, cy + 36, 5.5, "#22262b");
      D.T(ctx, "+", xg + 13, cy - 38, {s:14, w:800, c:D.RED}); D.T(ctx, "−", xg + 13, cy + 38, {s:14, w:800, c:D.INK});
      D.T(ctx, "0 V", xg + 16, Sd[1] + 12, {s:11, w:800, c:D.MUT});
      /* résistances */
      var Lr = Math.min(56, Math.hypot(dx, dy) * 0.42);
      resBody(ctx, N, A, Lr, null, "R₁ = 1 000 Ω", -1, null, RING.k1); resBody(ctx, A, Sd, Lr, null, "R₂ = " + fR(v.R2) + " Ω", -1, null, v.R2 === 100 ? RING.k01 : v.R2 === 1000 ? RING.k1 : RING.k10);
      resBody(ctx, N, B, Lr, D.RED, "R_x = " + (show.value ? fR(v.Rx) + " Ω" : "?"), 1, D.RED, RING.x);
      /* R_v : rhéostat le long de B–S, avec curseur */
      var t0 = 0.18, t1 = 0.82, r0 = [B[0] + (Sd[0] - B[0]) * t0, B[1] + (Sd[1] - B[1]) * t0], r1 = [B[0] + (Sd[0] - B[0]) * t1, B[1] + (Sd[1] - B[1]) * t1], an = Math.atan2(Sd[1] - B[1], Sd[0] - B[0]), Lrv = Math.hypot(r1[0] - r0[0], r1[1] - r0[1]);
      ctx.save(); ctx.translate((r0[0] + r1[0]) / 2, (r0[1] + r1[1]) / 2); ctx.rotate(an);
      ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; ctx.fillStyle = D.lin(ctx, 0, -9, 0, 9, [[0, "#c9b48c"], [0.45, "#f2e6c8"], [1, "#a8926a"]]); D.rr(ctx, -Lrv / 2, -9, Lrv, 18, 6); ctx.fill(); ctx.restore();
      ctx.strokeStyle = "rgba(110,80,40,.55)"; ctx.lineWidth = 1; ctx.beginPath(); for (var xx = -Lrv / 2 + 3; xx < Lrv / 2 - 2; xx += 3.2){ ctx.moveTo(xx, -8); ctx.lineTo(xx + 1.4, 8); } ctx.stroke(); ctx.restore();
      var tt = (rv.value - 1) / 4999, hx = r0[0] + (r1[0] - r0[0]) * tt, hy = r0[1] + (r1[1] - r0[1]) * tt, nx = Math.sin(an), ny = -Math.cos(an);
      D.line(ctx, [[hx - nx * 16, hy - ny * 16], [hx, hy]], "#3a4656", 2.4); D.grip(ctx, hx - nx * 16, hy - ny * 16, D.ORANGE, 8);
      G = {hx:hx - nx * 16, hy:hy - ny * 16, Bx:B[0], By:B[1], Sx:Sd[0], Sy:Sd[1], r0x:r0[0], r0y:r0[1], r1x:r1[0], r1y:r1[1]};
      var rvl = "R_v = " + fR(rv.value) + " Ω", rw = D.tw(ctx, rvl, 12, 800), rlx = D.clamp((B[0] + Sd[0]) / 2 + 30, cx0 + rw / 2 + 4, cx0 + cw - rw / 2 - 6), rly = (B[1] + Sd[1]) / 2 + 30;
      D.T(ctx, rvl, rlx, Math.min(rly, cy0 + chh - 12), {s:12, w:800, c:"#9a5a0e", halo:"#ffffff"});
      /* nœuds */
      [[A, "A", -1], [B, "B", 1]].forEach(function(q){ D.ball(ctx, q[0][0], q[0][1], 5, "#13233a"); D.T(ctx, q[1], q[0][0] + q[2] * 14, q[0][1] - 13, {s:14, w:800, c:D.INK, halo:"#ffffff"}); });
      [N, Sd].forEach(function(q){ ctx.fillStyle = "#13233a"; ctx.beginPath(); ctx.arc(q[0], q[1], 3.5, 0, 6.2832); ctx.fill(); });
      /* microampèremètre : cadran à zéro central, aiguille amortie */
      D.shadow(ctx, cx + 2, cy + gr + 4, gr * 0.9, 5, 0.25);
      ctx.fillStyle = D.lin(ctx, 0, cy - gr, 0, cy + gr, [[0, "#f4f6f9"], [1, "#cfd6df"]]); ctx.beginPath(); ctx.arc(cx, cy, gr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = bal ? D.GREEN : "#5f6b7a"; ctx.lineWidth = bal ? 3 : 2; ctx.stroke();
      var fc = cy + gr * 0.42, fr = gr * 0.95;
      ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(cx, fc, fr * 0.98, Math.PI * 1.17, Math.PI * 1.83); ctx.lineTo(cx, fc); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#5f6b7a"; ctx.lineWidth = 1; for (var q = -5; q <= 5; q++){ var a = -Math.PI / 2 + q * 0.105, l = q === 0 ? 9 : q % 5 === 0 ? 7 : 4; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * (fr - 1), fc + Math.sin(a) * (fr - 1)); ctx.lineTo(cx + Math.cos(a) * (fr - 1 - l), fc + Math.sin(a) * (fr - 1 - l)); ctx.stroke(); }
      var na = -Math.PI / 2 + st.needle * 0.55; D.line(ctx, [[cx, fc], [cx + Math.cos(na) * (fr - 3), fc + Math.sin(na) * (fr - 3)]], D.RED, 2); D.ball(ctx, cx, fc, 3, "#3a4656");
      D.T(ctx, "µA", cx, cy + gr * 0.62, {s:12, w:800, c:D.MUT});
      /* graphique U_AB(R_v) */
      var gx = 10, gy = cy0 + chh + 10, gw = W - 20;
      D.card(ctx, gx, gy, gw, gh);
      var gl = gx + 44, gr2 = gx + gw - 16, gt = gy + 32, gb = gy + gh - 24, ym = (gt + gb) / 2, Ym = 10;
      G.gr = [gx, gy, gw, gh]; G.gl = gl; G.gr2 = gr2;
      var NX = [100, 150, 200, 300, 500, 1000, 1500, 2000, 3000, 5000], XM = 5000; if (!imposs){ for (var nk = 0; nk < NX.length && NX[nk] < 3 * need; nk++); XM = NX[Math.min(nk, NX.length - 1)]; } G.XM = XM;
      function GX(x){ return gl + Math.min(x, XM) / XM * (gr2 - gl); }
      var um = Math.max(Math.abs(v.VA - UE / (v.Rx + 1)), Math.abs(v.VA - UE * XM / (v.Rx + XM)), Math.abs(v.dV)); Ym = um <= 1 ? 1 : um <= 2 ? 2 : um <= 5 ? 5 : 10; function GY(u){ return ym - D.clamp(u, -Ym, Ym) / Ym * (gb - gt) / 2; }
      D.T(ctx, mob ? "U_{AB} (V, voltmètre idéal) selon R_v" : "U_{AB} (V) lue par un voltmètre idéal, selon R_v (Ω)", gx + 12, gy + 15, {s:12, w:800, a:"left", c:D.MUT});
      if (!mob && !demo.on && !st.touched) D.T(ctx, "glisse le point ou le curseur", gx + gw - 12, gy + 15, {s:11, w:700, a:"right", c:D.MUT});
      ctx.strokeStyle = D.LINE; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(gl, ym + 0.5); ctx.lineTo(gr2, ym + 0.5); ctx.moveTo(gl - 0.5, gt - 4); ctx.lineTo(gl - 0.5, gb); ctx.stroke();
      [0, 1, 2, 3, 4, 5].forEach(function(j){ var x = XM * j / 5; D.T(ctx, mob && j % 2 ? "" : fR(x), GX(x), gb + 11, {s:11, w:700, c:D.MUT, a:j === 5 ? "right" : j ? "center" : "left"}); });
      [[Ym, "+" + Ym], [0, "0"], [-Ym, "−" + Ym]].forEach(function(t){ D.T(ctx, t[1], gl - 5, GY(t[0]), {s:11, w:700, c:D.MUT, a:"right"}); });
      var cv = []; for (i = 0; i <= 120; i++){ var x = 1 + (XM - 1) * Math.pow(i / 120, 1.3); cv.push([GX(x), GY(v.VA - UE * x / (v.Rx + x))]); } D.line(ctx, cv, D.BLUE, 2.4);
      if (show.value && !imposs){ D.line(ctx, [[GX(need), gt], [GX(need), gb]], "rgba(15,122,92,.45)", 1.2, [4, 4]); var el = "équilibre : R_v = " + fR(need) + " Ω", ew = D.tw(ctx, el, 11, 800); D.T(ctx, el, D.clamp(GX(need) + 6, gl, gr2 - ew), gt + 2, {s:11, w:800, a:"left", c:D.GREEN, halo:"#ffffff"}); }
      D.line(ctx, [[GX(rv.value), ym], [GX(rv.value), GY(v.dV)]], "rgba(224,138,30,.5)", 1.2, [3, 3]);
      D.grip(ctx, GX(rv.value), GY(v.dV), bal ? D.GREEN : D.ORANGE, 6.5); if (rv.value > XM) D.T(ctx, "R_v > " + fR(XM) + " Ω →", gr2 - 12, GY(v.dV) - 16, {s:11, w:800, a:"right", c:"#9a5a0e", halo:"#ffffff"});
      /* lectures */
      ro.set(0, fU(v.dV)); ro.set(1, S.fmt(v.VA, 3) + " V"); ro.set(2, S.fmt(v.VB, 3) + " V"); ro.set(3, fR(Rcalc) + " Ω");
      nt.set(bal ? "Pont équilibré : V<sub>A</sub> = V<sub>B</sub>. R<sub>x</sub> = R₁·R<sub>v</sub>/R₂ = 1 000 × " + fR(rv.value) + " / " + fR(v.R2) + " = " + fR(Rcalc) + " Ω" + (show.value ? " (valeur réelle : " + fR(v.Rx) + " Ω)." : ". Touche « Révéler » pour comparer.") : "Tension du pont : " + fU(v.dV) + " : " + (v.dV > 0 ? "V<sub>A</sub> > V<sub>B</sub>, augmente R<sub>v</sub>." : "V<sub>A</sub> < V<sub>B</sub>, diminue R<sub>v</sub>.") + " Cherche U<sub>AB</sub> = 0 (boutons ± 1 Ω pour le réglage fin)." + (imposs ? " <b>Attention :</b> avec ce R₂, le pont ne peut pas être équilibré avec R<sub>v</sub> ≤ 5 000 Ω : choisis un autre R₂." : ""), bal ? "ok" : imposs ? "warn" : "");
    }
    k.draw(render);
    /* démonstration : recherche de l'équilibre par essais successifs, l'aiguille passe d'un côté à l'autre puis s'arrête au zéro */
    var lp = k.loop(function(dt){
      st.T += dt; dt = Math.min(dt, 0.05);
      if (demo.on){ st.dt += dt; var v0 = vals(), t = D.clamp(v0.Rx * v0.R2 / R1, 1, 5000), seq = [1500, t * 0.45, t * 2.2, t * 0.8, t * 1.25, t * 0.95, t], hold = 1.1, mv = 1.3, cyc = st.dt % (seq.length * (hold + mv) + 3);
        var ix = Math.floor(cyc / (hold + mv)), u = cyc - ix * (hold + mv), val;
        if (ix >= seq.length - 1){ val = seq[seq.length - 1]; } else { val = u < hold ? seq[ix] : D.lerp(seq[ix], seq[ix + 1], D.ease((u - hold) / mv)); }
        rv.set(Math.round(D.clamp(val, 1, 5000))); }
      var v = vals(), tgt = Math.tanh(v.dV / 0.6); st.needle += (tgt - st.needle) * Math.min(1, dt * 6);
      if (st.cur){ st.f[0] += D.clamp(st.cur[0] * 9000, 8, 70) * dt; st.f[1] += D.clamp(st.cur[1] * 9000, 8, 70) * dt; st.f[2] += D.clamp(st.cur[2] * 20000, -70, 70) * dt; }
      render();
    });
    lp.play();
  }
});
